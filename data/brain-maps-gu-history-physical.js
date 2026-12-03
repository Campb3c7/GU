/* Brain maps: GU History & Physical (Marriott), 100 slides, 7 LOs. Facts are from the deck; anything else is marked
   "(standard teaching)". Map ids and box positions are progress keys: add boxes at the END of a kids list. */
(function () {
  "use strict";
  var N = BrainMaps.N;

  BrainMaps.lecture("gu-nephrology", {
    id: "gu-history-physical",
    title: "GU History & Physical",
    short: "H&P",
    by: "Marriott",
    slides: 100,
    maps: [

      /* ------------------------------------------------------------ whole lecture */
      {
        id: "big", title: "The whole lecture on one page", icon: "🧠", lo: ["All LOs"], layout: "tree",
        ask: "How does a symptom in the history steer what you look for on the exam, and how do you write it up?",
        tree: N("A GU visit in one story", { i: "🩺", d: "Anatomy tells you where to look, the history tells you what to suspect, the exam confirms it, the note records it. Boxes with ↗ open their own map." }, [
          N("Know the landmarks", { i: "🗺️", a: "first", l: ["CVA", "bladder", "penis, testes, prostate", "groin"], d: "The costovertebral angle for the kidney, the prostate through the rectal wall, and the inguinal ligament / canal / femoral canal in the groin.", s: "3-13" }, [
            N("Take the history", { i: "🗣️", a: "then", go: "symptoms", vs: true, d: "Use language the patient understands, stay composed, ask about each symptom family and STI risk.", s: "14-37" }, [
              N("Urinary + flank symptoms", { i: "💧", col: "blue", go: "symptoms", d: "Each symptom points to a short list of causes.", s: "17-22" }),
              N("Genital, groin, STI symptoms", { i: "🧬", col: "pink", go: "genital-hx", d: "Discharge, lesions, itching, scrotal swelling or pain, STI history and kinds of sex.", s: "23-37" })
            ]),
            N("Do the exam in order", { i: "🧤", a: "and", go: "exam-setup", d: "Chaperone, explain each step, gloves, drape, standing for hernias and varicoceles.", s: "39-42" }, [
              N("Penis → scrotum", { i: "🔍", go: "penis", d: "Inspect, then palpate; retract and then REDUCE the foreskin.", s: "43-63" }, [
                N("Special techniques", { i: "🔦", go: "scrotum", l: ["transilluminate", "cremasteric reflex", "hernia exam"], s: "64-78" }, [
                  N("Anorectal exam + DRE", { i: "🫱", go: "dre", d: "Left lateral position; sphincter tone, rectal wall, prostate, guaiac.", s: "79-94" }, [
                    N("Document it", { i: "📝", k: "good", go: "note", d: "Short, specific, every structure mentioned; abnormal findings with size, location and feel.", s: "95-100" })
                  ])
                ])
              ])
            ])
          ])
        ])
      },

      /* ------------------------------------------------------------ LO 1 anatomy */
      {
        id: "landmarks", title: "Exam landmarks: CVA, prostate, groin", icon: "🗺️", lo: ["LO 1"], layout: "spine",
        ask: "Where exactly do you tap for the kidney, feel the prostate, and find each groin opening?",
        center: "Where to put your hands", centerI: "🗺️", centerS: "3-13",
        centerD: "Each exam step depends on one landmark: the CVA for the kidneys, the anterior rectal wall for the prostate, the inguinal ligament for the groin.",
        branches: [
          N("Kidney → CVA", { i: "🫘", col: "blue", d: "Kidneys are retroperitoneal; ribs protect the upper poles.", s: "3-4" }, [
            N("CVA = 12th rib × upper lumbar transverse processes", { k: "key", a: "find the", s: "3-4" }, [
              N("Percuss / palpate here for kidney tenderness", { a: "so you", d: "CVA tenderness points to pyelonephritis or obstruction (standard teaching).", s: "3" })
            ])
          ]),
          N("Prostate → through the rectum", { i: "🌰", col: "orange", d: "Surrounds the urethra at the bladder outlet. Base = broad top under the bladder; apex = pointed bottom on the urogenital diaphragm.", s: "9, 11" }, [
            N("Felt on the anterior rectal wall", { a: "so on DRE it is", l: ["2 lateral lobes", "median sulcus between"], s: "11, 89" })
          ]),
          N("Groin → the inguinal ligament", { i: "📐", col: "green", d: "Runs from the ASIS to the pubic tubercle. Everything in the groin is named relative to it.", s: "12-13" }, [
            N("Above and parallel: inguinal canal", { a: "above it", d: "A tunnel for the vas deferens through the abdominal muscles, from the internal ring to the external ring.", s: "12-13" }),
            N("Below it: femoral canal", { a: "below it", d: "Medial to the femoral vein and artery: where femoral hernias come out.", s: "12-13, 70" })
          ]),
          N("Penis + scrotal contents", { i: "🧩", col: "violet", rail: true, s: "7-8, 10" }, [
            N("3 erectile columns: 1 spongiosum (urethra) + 2 cavernosa", { s: "7" }),
            N("Prepuce covers the glans if uncircumcised; smegma collects under it", { s: "7" }),
            N("Testis in tunica albuginea; tunica vaginalis around it", { s: "8" }),
            N("Epididymis on the posterolateral testis → vas deferens", { s: "8" })
          ])
        ]
      },

      /* ------------------------------------------------------------ LO 2 urinary symptoms */
      {
        id: "symptoms", title: "Urinary and flank symptoms → what they suggest", icon: "💧", lo: ["LO 2"], layout: "spine",
        ask: "A patient names a symptom: what do you think of first?",
        center: "Urinary symptoms", centerI: "💧", centerS: "16-22",
        centerD: "Define the symptom precisely (the patient's word may mean something else), then use it to narrow the cause.",
        branches: [
          N("Irritative: dysuria · frequency · urgency · hematuria", { i: "🔥", col: "red", d: "Dysuria = painful, often burning; urgency = intense immediate need; frequency = abnormally often; hematuria = gross or microscopic blood.", s: "17" }, [
            N("Something irritates the bladder or urethra", { a: "suggests", rail: true, s: "19" }, [
              N("Cystitis · urethritis", { s: "19" }),
              N("Bladder / urethral stones", { s: "19" }),
              N("Tumors", { s: "19" }),
              N("Prostatitis · vulvovaginitis", { s: "19" })
            ])
          ]),
          N("Suprapubic pain", { i: "⬇️", col: "orange", d: "Felt low in the abdomen or low back. Prostatic pain is felt in the perineum and rectum instead.", s: "17" }, [
            N("Bladder problem: infection or retention", { a: "suggests", s: "19" })
          ]),
          N("Too much urine: polyuria · nocturia", { i: "🌙", col: "blue", d: "Polyuria = big rise in 24-h volume; nocturia = waking at night to void.", s: "18" }, [
            N("Uncontrolled diabetes or low ADH", { a: "suggests", d: "Glucose drags water out, or without ADH the collecting duct can't hold water back.", s: "19" })
          ]),
          N("Too little urine: oliguria", { i: "🫗", col: "teal", s: "18" }, [
            N("Dehydration or kidney failure", { a: "suggests", s: "19" })
          ]),
          N("Obstructive: hesitancy · straining · weak stream", { i: "🚧", col: "violet", s: "18" }, [
            N("BPH or urethral stricture", { a: "suggests", s: "20" })
          ]),
          N("Incontinence: involuntary loss", { i: "💦", col: "gray", s: "18" }, [
            N("5 types", { a: "sort it into", l: ["stress", "urge", "overflow", "functional", "mixed"], s: "20" })
          ]),
          N("Flank pain (at/below the costal margin near the CVA)", { i: "⚡", col: "gold", vs: true, s: "21-22" }, [
            N("Kidney pain", { a: "dull, steady", col: "blue", d: "Visceral pain from stretching the renal capsule: dull, aching, steady.", s: "21" }, [
              N("Pyelonephritis", { k: "bad", s: "22" })
            ]),
            N("Ureteral colic", { a: "severe, colicky", col: "red", d: "Sudden stretch of the ureter and renal pelvis: severe waves radiating around the trunk to the lower abdomen and groin.", s: "21" }, [
              N("Stones or clots in the ureter", { k: "bad", d: "The slide says 'urethral'; in the flank it means ureteral.", s: "22" })
            ])
          ])
        ]
      },

      /* ------------------------------------------------------------ LO 2 genital + STI */
      {
        id: "genital-hx", title: "Genital, groin and STI history", icon: "🧬", lo: ["LO 2"], layout: "spine",
        ask: "What do you ask about discharge, lesions, itching and scrotal symptoms, and what does each answer point to?",
        center: "Genital symptoms", centerI: "🧬", centerS: "16, 23-37",
        centerD: "For each symptom, ask the details that separate the causes: color and amount, single vs grouped, unilateral vs bilateral, tender vs not, soft vs firm.",
        branches: [
          N("Penile discharge", { i: "💧", col: "orange", vs: true, d: "Ask about dripping or staining underwear; clarify amount and color.", s: "23-24" }, [
            N("Copious, thick, purulent yellow-green", { a: "if", s: "24" }, [
              N("Gonorrhea", { k: "bad", d: "Disseminated disease adds rash, tenosynovitis and monoarticular arthritis.", s: "24" })
            ]),
            N("Scant, mucopurulent", { a: "if", s: "24" }, [
              N("Chlamydia", { k: "bad", s: "24" })
            ])
          ]),
          N("Penile lesions", { i: "🔴", col: "red", rail: true, d: "Ask about sores or growths.", s: "23-26" }, [
            N("Single clean painless ulcer → syphilis chancre", { s: "24, 26" }),
            N("Grouped vesicles on a red base → HSV", { s: "25" }),
            N("Warty flesh-colored growths → HPV (condylomata)", { s: "25" }),
            N("Non-healing, fungating → penile carcinoma", { k: "bad", s: "24, 26" })
          ]),
          N("Groin itching", { i: "🐜", col: "green", d: "Ask whether the itch has made sores.", s: "27" }, [
            N("Intense → scabies or pubic lice", { a: "suggests", s: "28" })
          ]),
          N("Scrotal pain, swelling, lesions", { i: "🥚", col: "blue", go: "scrotum", d: "Clarify: one side or both? tender? soft or firm?", s: "29-30" }, [
            N("Swelling", { a: "if", l: ["orchitis (mumps)", "hydrocele", "varicocele", "scrotal edema", "testicular cancer"], s: "30" }),
            N("Testicular pain", { a: "if", l: ["epididymitis", "orchitis"], s: "30" })
          ]),
          N("STI history", { i: "🛡️", col: "violet", d: "Past STIs, prior genital symptoms, and risk: multiple partners, condomless sex, illicit drugs, prior STI.", s: "31-33" }, [
            N("Ask which kinds of sex: anal, vaginal, oral", { a: "because", k: "key", d: "STIs can involve any opening used for sex, so the exam and testing sites follow the answer.", s: "32" }),
            N("Associated symptoms", { a: "plus", l: ["fever, chills", "rash", "joint pain", "sore throat", "conjunctivitis", "anal symptoms"], s: "33" })
          ]),
          N("PMH, surgical, social, family", { i: "📋", col: "gray", l: ["sexual orientation + practices", "hysterectomy, TURP, prostatectomy, vasectomy", "kidney/bladder surgery", "prostate cancer"], s: "34" }),
          N("Screening", { i: "🔬", col: "gold", go: "screening", d: "Very little is routine: PSA is individualized; one-time HIV/HBV/HCV.", s: "35-37" })
        ]
      },

      /* ------------------------------------------------------------ screening */
      {
        id: "screening", title: "Who gets screened, and counseling", icon: "🔬", lo: ["LO 2"], layout: "tree",
        ask: "Which GU cancers and STIs are screened routinely, and what changes that?",
        tree: [
          N("GU cancer screening", { i: "🎗️", col: "orange", vs: true, s: "35" }, [
            N("Renal, bladder, penile, testicular", { a: "routine screening?", d: "No routine screening recommended.", s: "35" }, [
              N("No", { k: "key", s: "35" })
            ]),
            N("Prostate", { a: "routine screening?", d: "USPSTF: individualized PSA screening for men 50-69 (varies with risk).", s: "35" }, [
              N("Shared decision: PSA 50-69", { k: "key", s: "35" })
            ])
          ]),
          N("STI screening", { i: "🛡️", col: "violet", rail: true, s: "36" }, [
            N("No routine screening for chlamydia, gonorrhea, trich, HSV, syphilis", { s: "36" }),
            N("No risk factors → one-time HIV, hepatitis B and hepatitis C", { k: "key", s: "36" }),
            N("MSM or high-risk behavior → STI testing at least yearly", { k: "key", s: "36" })
          ]),
          N("Symptoms override screening", { i: "🚨", col: "red", d: "Gross hematuria, testicular mass, penile lesion, concerning urinary symptoms, urethral discharge, dysuria or genital ulcers prompt a full workup no matter the screening rules.", s: "35-36" }),
          N("Safe sex counseling for every sexually active patient", { i: "💬", col: "green", l: ["condoms", "testing with new/multiple partners", "HPV + hepatitis B vaccines", "consent, boundaries, safety"], s: "37" })
        ]
      },

      /* ------------------------------------------------------------ LO 3 */
      {
        id: "exam-setup", title: "Setting up the exam: comfort and position", icon: "🧤", lo: ["LO 3"], layout: "tree",
        ask: "How do you lower anxiety, and how is the patient positioned for each part?",
        tree: [
          N("Lower the anxiety", { i: "🤝", col: "green", rail: true, s: "39" }, [
            N("Explain each step before you do it", { s: "39" }),
            N("Have a chaperone / assistant", { s: "39" }),
            N("Erection? Stay composed, reassure it is normal, finish", { s: "39" }),
            N("Patient refuses? Respect it", { s: "39" })
          ]),
          N("Position for each part", { i: "🧍", col: "blue", d: "Expose only the area you are examining; gloves, gown and sheet.", s: "40" }, [
            N("Most of the exam: standing or lying", { s: "40" }, [
              N("Hernias + varicoceles: patient STANDING, you sitting on a stool", { k: "key", a: "but for", d: "Standing lets gravity and abdominal pressure show the bulge or the 'bag of worms' (standard teaching).", s: "40, 67" }, [
                N("Anorectal exam: LEFT LATERAL, hips and knees flexed", { k: "key", a: "then", s: "79" }, [
                  N("Female: lithotomy after the pelvic exam; lateral if only rectal", { a: "for women", s: "93-94" })
                ])
              ])
            ])
          ]),
          N("The male exam sequence", { i: "🔢", col: "gold", d: "Equipment: a penlight and lubricant.", s: "41-42" }, [
            N("Inspect penis + scrotum", { s: "42" }, [
              N("Palpate penis + scrotum", { s: "42" }, [
                N("Special techniques: transilluminate, cremasteric, hernias", { s: "42" }, [
                  N("Inspect anorectal region", { s: "42" }, [
                    N("Digital rectal exam", { s: "42" })
                  ])
                ])
              ])
            ])
          ]),
          N("Pediatric patient: also note sexual maturity", { i: "🧒", col: "gray", s: "40" })
        ]
      },

      /* ------------------------------------------------------------ LO 4 penis */
      {
        id: "penis", title: "Penis: normal vs abnormal", icon: "🔍", lo: ["LO 4"], layout: "spine",
        ask: "What do you look and feel for on the penis, and what does each abnormal finding mean?",
        center: "Penis exam", centerI: "🔍", centerS: "43-57",
        centerD: "Inspect skin and hair, prepuce, glans, meatus and shaft; then palpate the shaft and foreskin. Retract the foreskin, and always reduce it after.",
        branches: [
          N("Skin + hair", { i: "🧴", col: "green", d: "Lift the penis to see ventral, dorsal and base. Hair: none on the penis, scant on the scrotum, full in the pubic area.", s: "43" }, [
            N("Excoriations → pubic lice (or scabies)", { k: "bad", a: "abnormal", s: "46" })
          ]),
          N("Prepuce (foreskin)", { i: "🧥", col: "orange", d: "Retract it (or ask the patient to): essential to find chancres and carcinomas hiding under it.", s: "43" }, [
            N("Foreskin problems", { a: "abnormal", rail: true, s: "46-47" }, [
              N("Phimosis: can't retract over the glans", { s: "46-47" }),
              N("Paraphimosis: retracted and can't reduce → edema", { k: "bad", d: "Why you must reduce the foreskin before moving on.", s: "46-47, 55" }),
              N("Balanitis = glans inflamed; balanoposthitis = glans + prepuce", { s: "46" })
            ])
          ]),
          N("Glans + meatus", { i: "🎯", col: "red", d: "Look for ulcers, scars, nodules, inflammation. Squeeze the glans gently (index above, thumb below) to open the meatus. No discharge normally.", s: "44-45" }, [
            N("Meatus in the wrong place", { a: "abnormal", vs: true, s: "48-49" }, [
              N("Hypospadias: ventral (underside)", { s: "48-49" }),
              N("Epispadias: dorsal (top)", { s: "48" })
            ]),
            N("Discharge", { a: "abnormal", vs: true, s: "48" }, [
              N("Purulent, yellow → gonococcal urethritis", { s: "48" }),
              N("Scant white/clear → nongonococcal urethritis", { s: "48" })
            ])
          ]),
          N("Shaft on palpation", { i: "✋", col: "violet", d: "Between thumb and first two fingers; note induration or tenderness.", s: "55" }, [
            N("Abnormal feel", { a: "abnormal", rail: true, s: "56-57" }, [
              N("Dorsal plaque in the corpora → Peyronie disease", { s: "56-57" }),
              N("Ventral induration → urethral stricture or carcinoma", { s: "56" }),
              N("Erection without stimulation → priapism", { k: "bad", s: "56" })
            ])
          ])
        ]
      },

      /* ------------------------------------------------------------ LO 4-5 scrotum */
      {
        id: "scrotum", title: "Scrotum: findings and special techniques", icon: "🥚", lo: ["LO 4", "LO 5"], layout: "spine",
        ask: "Painful or painless? Glows or doesn't? Reflex present or absent? Each answer narrows the scrotal mass.",
        center: "Scrotal exam", centerI: "🥚", centerS: "50-66",
        centerD: "Inspect (lift the scrotum, compare sides), palpate each testis, epididymis and cord gently, then use the special techniques to sort out a swelling.",
        branches: [
          N("Normal feel", { i: "✅", col: "green", rail: true, s: "58-62" }, [
            N("Testis: firm not hard, descended, symmetric, nontender, no masses", { d: "Pressure normally causes deep visceral pain, so be gentle.", s: "60" }),
            N("Epididymis: posterior, nodular, cord-like", { s: "60" }),
            N("Vas: stiff tube, distinct from the cord's vessels", { d: "Feel from the epididymis up to the external ring.", s: "61" })
          ]),
          N("On inspection", { i: "👀", col: "blue", rail: true, s: "51-54" }, [
            N("Underdeveloped side → cryptorchidism", { s: "51-52" }),
            N("Red, swollen hemiscrotum → orchitis", { s: "53" }),
            N("Red + mild excoriation → fungal infection", { s: "51" }),
            N("White/yellow dome papules → epidermoid cysts", { s: "51, 54" })
          ]),
          N("Tender swelling", { i: "🔥", col: "red", d: "Painful scrotum = think urgent.", s: "63" }, [
            N("Causes", { a: "list", l: ["acute epididymitis", "acute orchitis", "testicular torsion", "strangulated hernia"], s: "63" }, [
              N("Cremasteric reflex", { a: "sort with the", k: "key", d: "Stroke the medial thigh: the testis on that side rises.", s: "66" }, [
                N("Absent → testicular torsion", { k: "bad", a: "if", s: "66" })
              ])
            ])
          ]),
          N("Painless lump", { i: "🎗️", col: "violet", s: "63" }, [
            N("Painless testicular nodule → testicular cancer", { k: "bad", a: "think", s: "63" })
          ]),
          N("Enlarged scrotum: transilluminate", { i: "🔦", col: "gold", vs: true, d: "Dark room, strong light behind the scrotum: cystic glows red, solid blocks the light.", s: "64-65" }, [
            N("Glows red", { col: "green", a: "cystic", s: "64-65" }, [
              N("Hydrocele", { k: "good", s: "64" })
            ]),
            N("Stays dark", { col: "red", a: "solid", s: "64-65" }, [
              N("Tumor or varicocele", { k: "bad", s: "64" })
            ])
          ]),
          N("Cord findings", { i: "🧵", col: "teal", rail: true, s: "63" }, [
            N("Thick or beaded vas → chronic infection", { s: "63" }),
            N("Cystic structure in the cord → hydrocele of the cord", { s: "63" })
          ])
        ]
      },

      /* ------------------------------------------------------------ LO 6 hernias */
      {
        id: "hernias", title: "Groin hernias: direct, indirect, femoral", icon: "🫸", lo: ["LO 6"], layout: "tree",
        ask: "Where does each hernia come out, where do you feel it, and how do you tell it from a scrotal mass?",
        tree: [
          N("Set-up", { i: "🪑", d: "Patient standing in front of you, you on a stool (supine works the same way). Look first: ask the patient to bear down and look for a bulge or asymmetry. Women often have no visible bulge.", s: "67, 69-70" }, [
            N("Finger up through the scrotum", { a: "to palpate", d: "Index fingertip at the lower scrotum, superficial to the testis, invaginate the loose skin up to the external ring beside the penis; patient coughs.", s: "71-72" }, [
              N("Which hernia?", { a: "the bulge tells you", k: "key" }, [
                N("Direct inguinal", { col: "blue", d: "Find the slit of the external ring just above and lateral to the pubic tubercle; feel the ring and its floor.", s: "73, 75" }, [
                  N("Bulge near the EXTERNAL ring, pushes against the side of your finger", { k: "key", d: "It comes straight through the weak floor, medially, just above the pubis.", s: "73, 75" })
                ]),
                N("Indirect inguinal", { col: "orange", d: "Follow the canal obliquely toward the internal ring.", s: "74-75" }, [
                  N("Bulge slides DOWN the canal and taps your fingertip, near the INTERNAL ring", { k: "key", d: "It follows the cord's own path, higher and more lateral, and can reach the scrotum.", s: "74-75" })
                ]),
                N("Femoral", { col: "violet", d: "Fingers on the anterior thigh: find the femoral pulse, move medially toward the pubic tubercle, patient coughs.", s: "76-77" }, [
                  N("Bulge BELOW the inguinal ligament, MEDIAL to the femoral artery", { k: "key", s: "70, 76-77" })
                ])
              ])
            ])
          ]),
          N("Mass in the scrotum: hernia or not?", { i: "❓", col: "red", d: "Have the patient lie down.", s: "78" }, [
            N("Disappears on its own (reducible)", { a: "if it", s: "78" }, [
              N("Likely indirect inguinal hernia", { k: "bad", s: "78" })
            ]),
            N("You can get your fingers ABOVE it", { a: "if", s: "78" }, [
              N("Probably not a hernia", { k: "good", d: "A true hernia runs up into the canal, so there is no 'top' you can feel.", s: "78" })
            ])
          ])
        ]
      },

      /* ------------------------------------------------------------ DRE */
      {
        id: "dre", title: "Anorectal exam, DRE and the prostate", icon: "🫱", lo: ["LO 4", "LO 5"], layout: "tree",
        ask: "Walk through the DRE: what do you check at each step, and what is normal vs worrying?",
        tree: N("Left lateral, hips + knees flexed; spread the buttocks", { i: "🛏️", d: "Good light, drape, gloves.", s: "79, 81" }, [
          N("Inspect perianal + sacrococcygeal skin", { a: "1", d: "Normal perianal skin is darker and coarser than the buttocks.", s: "80" }, [
            N("Abnormal", { a: "look for", rail: true, s: "82-83" }, [
              N("Hemorrhoids, skin tags, condylomas", { s: "82" }),
              N("Linear tear → fissure (hard stool, IBD, STI)", { s: "82-83" }),
              N("Tender fluctuant red mass → perianal abscess", { k: "bad", s: "82" }),
              N("Tract to the skin → anal fistula", { s: "83" }),
              N("Thick, fissured, excoriated skin → pruritus ani", { s: "82" })
            ])
          ]),
          N("Insert a lubricated finger", { a: "2", d: "Explain: pressure, not pain. Wait for the sphincter to relax, aim toward the umbilicus. Too tender to enter? Don't force: spread the anus and have the patient bear down.", s: "84-86" }, [
            N("Sphincter tone", { a: "3", d: "Resting tone = internal sphincter; squeeze = external sphincter. Should close snugly.", s: "87" }, [
              N("Tight → anxiety, inflammation, scarring · Lax → S2-S4 lesion", { k: "bad", s: "87" })
            ]),
            N("Sweep the rectal wall", { a: "4", d: "Clockwise for the right side, counterclockwise for the back and left.", s: "88" }, [
              N("Irregular-bordered mass → rectal cancer", { k: "bad", s: "88" })
            ]),
            N("Prostate on the anterior wall", { a: "5", k: "key", d: "Two lateral lobes with the median sulcus between; note size, shape, symmetry, mobility, consistency.", s: "89-91" }, [
              N("Normal: rubbery, nontender, not fixed, sulcus palpable", { k: "good", a: "normal", s: "90" }),
              N("Hard nodule, sulcus obscured", { k: "bad", a: "worrying", d: "That is the abnormal note on slide 100 (suspicious for cancer, standard teaching).", s: "100" })
            ]),
            N("Guaiac the stool on the glove", { a: "6", d: "Blue color = occult blood.", s: "92" })
          ]),
          N("Pitfall in women", { a: "remember", k: "key", d: "The cervix, a retroverted uterus or a tampon can be felt through the anterior rectal wall and mistaken for a mass.", s: "94" })
        ])
      },

      /* ------------------------------------------------------------ LO 7 note */
      {
        id: "note", title: "Writing the GU exam note", icon: "📝", lo: ["LO 7"], layout: "spine",
        ask: "What does a complete normal note say, and what details must an abnormal finding carry?",
        center: "Document every structure", centerI: "📝", centerS: "95-100",
        centerD: "Normal notes list each structure in order; abnormal notes add size, location, consistency, mobility and tenderness.",
        branches: [
          N("Normal male genitalia", { i: "✅", col: "green", rail: true, s: "96" }, [
            N("Circumcised (or not; prepuce retracts)", { s: "96-97" }),
            N("No penile discharge or lesions", { s: "96" }),
            N("No scrotal swelling or discoloration", { s: "96" }),
            N("Testes descended bilaterally, smooth, no masses", { s: "96" }),
            N("Epididymis nontender", { s: "96" }),
            N("No inguinal or femoral hernias", { s: "96" })
          ]),
          N("Normal anus / rectum / prostate", { i: "✅", col: "teal", rail: true, s: "98" }, [
            N("No perirectal lesions or fissures", { s: "98" }),
            N("External sphincter tone intact", { s: "98" }),
            N("Rectal vault without masses", { s: "98" }),
            N("Prostate smooth, symmetric, nontender, median sulcus palpable (female: cervix nontender)", { s: "98" }),
            N("Stool brown; no fecal blood", { s: "98" })
          ]),
          N("Abnormal finding: describe it fully", { i: "⚠️", col: "red", d: "Size × size, side and location, firmness, fixed or mobile, tender or not.", s: "97, 100" }, [
            N("'1 × 1 cm firm, fixed, nontender nodule, left lateral testicle'", { k: "case", s: "97" }),
            N("'Left lateral lobe 1 × 1 cm hard nodule near apex; median sulcus obscured'", { k: "case", s: "100" })
          ]),
          N("Couldn't finish? Say why", { i: "🚫", col: "orange", d: "e.g. sphincter spasm with marked inflammation and tenderness prevented examining the vault and prostate; record what you could see.", s: "99" })
        ]
      }
    ]
  });
}());
