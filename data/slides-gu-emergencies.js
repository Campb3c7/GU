/* GU Emergencies (Marriott, Mon 12/7), slide by slide. Slide text: data/slide-text-gu-emergencies.js (generated from
   source-material/text/gu-emergencies.md). Pictures: images/emerg-slides/. 187 slides, blocks in slide order labeled by LO
   (LO 3 is split in two: orchitis/epididymitis, then prostatitis/urethritis). Every condition follows the deck's pattern:
   pathophysiology, clinical features, clinical pearls, differential, ER treatment and disposition.
   No doses or statistics are tested (no LO asks): drug CHOICES are (for example "under 35 = ceftriaxone + doxycycline").
   Question ids "gu-emergencies|s<slide>|<i>", "gu-emergencies|<lo>|r|<i>": only append. */
(function () {
  "use strict";
  var S = SlideStudy.S, Q = SlideStudy.Q;

  SlideStudy.lecture({
    id: "gu-emergencies",
    title: "GU Emergencies",
    short: "GU Emergencies",
    by: "Marriott",
    img: "images/emerg-slides/slide-{nnn}.webp",
    los: [
      /* ============================================================ LO 1 */
      {
        id: "lo1", label: "LO 1", title: "Testicular torsion and torsion of the testicular appendix",
        objective: "Compare and contrast the pathophysiology, clinical features, clinical pearls, and emergency treatment of testicular torsion and torsion of testicular appendix.",
        slides: [
          S(1, "Title: Genitourinary emergencies", {
            why: "<p>Every condition in this lecture is taught the same way: <b>pathophysiology → clinical features → clinical pearls → differential → ER treatment and disposition</b>. Learn each one in that order and the questions write themselves.</p>"
          }),
          S(2, "The list of GU emergencies", {
            why: "<p>Twenty-four problems: scrotal (torsion, appendix torsion, abscess, Fournier's, orchitis, epididymitis, hydrocele, varicocele, spermatocele, edema), prostate/urethra (prostatitis, urethritis), foreskin (paraphimosis, phimosis, balanitis), trauma (hair tourniquet, zipper, penile fracture, urethral rupture, straddle), plus priapism, hematospermia, acute retention, foreign bodies and hernias.</p>",
            q: [
              Q("Which pair of scrotal emergencies does LO 1 ask you to compare?", "Testicular torsion and torsion of the testicular appendix", ["Hydrocele and varicocele", "Orchitis and epididymitis", "Phimosis and paraphimosis"], "Both twist, but only testicular torsion threatens the testis.")
            ]
          }),
          S(3, "Section: Testicular torsion", {
            why: "<p>The one scrotal emergency where <b>time = testis</b>.</p>"
          }),
          S(4, "Torsion: pathophysiology", {
            why: "<p>The lower pole of the testis is <b>poorly fixed to the tunica vaginalis</b>, so the testis can spin on the spermatic cord. The twist first blocks <b>venous outflow</b>, then <b>arterial inflow</b>, and the testis becomes ischemic. It can follow an inciting event or happen spontaneously.</p>",
            q: [
              Q("What anatomic defect lets a testis twist?", "Inadequate fixation of the lower pole to the tunica vaginalis", ["A patent processus vaginalis", "Incompetent spermatic vein valves", "A tear in the tunica albuginea"], "A loosely anchored testis can rotate on its cord."),
              Q("How does torsion injure the testis?", "Venous outflow obstruction and reduced arterial inflow cause ischemia", ["Bacteria spread up the vas deferens", "Peritoneal fluid compresses the testis", "Sperm leak into the interstitium"], "Twisting the cord strangles its blood supply."),
              Q("Does testicular torsion need a trigger?", "No, it can happen after an inciting event or spontaneously", ["Yes, always after trauma", "Yes, always after exercise", "Yes, always after sex"], "The deck says it may follow an event or occur on its own.")
            ]
          }),
          S(5, "Picture: testicular torsion", {
            pic: "<ul><li>Two drawings: the normal scrotal contents with the tunica vaginalis, epididymis and spermatic cord labeled (the lower pole attachment circled), and a testis twisted on its cord (twisted spermatic cord, testis in horizontal plane).</li></ul>",
            why: "<p>Normally the lower pole is anchored. When it isn't, the testis hangs free like a clapper in a bell, which is why the classic exam finding is a <b>horizontal lie</b>.</p>",
            q: [
              Q("What does the twisted structure in torsion consist of?", "The spermatic cord", ["The urethra", "The vas deferens alone", "The inguinal ligament"], "The testis rotates on the cord that carries its vessels.")
            ]
          }),
          S(6, "Torsion: clinical features", {
            why: "<p>A <b>teenager (16-18 on average)</b> with <b>sudden, one-sided testicular pain</b>, scrotal swelling and erythema, often <b>abdominal pain, nausea and vomiting</b>. The <b>bell clapper deformity</b>: the affected testis lies <b>horizontally</b>.</p>",
            q: [
              Q("How does the pain of testicular torsion start?", "Suddenly, on one side", ["Gradually over days", "Bilaterally and dull", "Only with urination"], "Sudden unilateral pain is the classic onset."),
              Q("What is the bell clapper deformity?", "The affected testicle lies in a horizontal plane", ["A testis that transilluminates", "A blue dot at the upper pole", "A bag of worms above the testis"], "The poorly fixed testis rotates and sits horizontally."),
              Q("Which symptoms often come with torsion besides scrotal pain?", "Abdominal pain, nausea and vomiting", ["Fever and dysuria", "Urethral discharge", "Parotid swelling"], "Torsion often presents with GI symptoms.")
            ]
          }),
          S(7, "Torsion: clinical pearls", {
            why: "<p><b>Absent cremasteric reflex</b> is the key exam pearl. Many patients had <b>earlier milder episodes that resolved</b> (twist-untwist). Half happen <b>during sleep</b>. The pain can be only <b>abdominal or inguinal</b>, so always examine the scrotum. Ages are <b>bimodal: infancy and adolescence</b>.</p>",
            q: [
              Q("Which reflex is classically absent in testicular torsion?", "Cremasteric reflex", ["Bulbocavernosus reflex", "Patellar reflex", "Anal wink"], "Loss of the cremasteric reflex is the classic torsion pearl."),
              Q("A 15-year-old has had two brief episodes of testicular pain that went away on their own. Why does that matter?", "Prior self-resolving episodes suggest intermittent torsion", ["It rules torsion out", "It points to a varicocele", "It suggests mumps"], "Twisting and untwisting before a full torsion is a classic history."),
              Q("A teen has lower abdominal pain only. Why examine his testes?", "Torsion can present with abdominal or inguinal pain without scrotal pain", ["To check for hernia only", "Abdominal pain is never testicular", "To check the cremaster for fun"], "Missing a torsion because the scrotum wasn't examined is a classic error."),
              Q("At what ages does testicular torsion peak?", "Infancy and adolescence", ["Middle age and old age", "Only in the elderly", "Only in toddlers"], "The deck calls the age presentation bimodal.")
            ]
          }),
          S(8, "Torsion: differential", {
            why: "<p>Everything else that makes a scrotum hurt or swell: epididymitis, appendix torsion, trauma, orchitis, hydrocele, spermatocele, varicocele, hernia and tumor. Torsion is the one you can't afford to miss.</p>",
            q: [
              Q("Which is on the differential for testicular torsion?", "Acute epididymitis", ["Paraphimosis", "Hematospermia", "Balanitis"], "Epididymitis is the main mimic of torsion.")
            ]
          }),
          S(9, "Torsion: ER treatment and disposition", {
            why: "<p><b>Immediately</b>: testicular <b>ultrasound</b> and <b>emergent urology consult</b>. Surgery is <b>orchiopexy</b> (detorse and fix the cord) or <b>orchiectomy</b> (remove an infarcted testis). <b>While waiting</b>, within the first 3 hours, try manual detorsion (<b>\"open book\"</b>): if the pain eases, keep going (up to 3 rotations); if it gets worse, turn the other way. The testis <b>infarcts within about 6 hours</b>.</p>",
            q: [
              Q("What two things happen immediately for suspected testicular torsion?", "Testicular ultrasound and emergent urology consult", ["Antibiotics and discharge", "CT abdomen and observation", "Ice packs and NSAIDs only"], "Torsion needs imaging and a surgeon right away."),
              Q("What is an orchiopexy?", "Detorsing the testis and fixing the cord to prevent another torsion", ["Removing the testis", "Draining a hydrocele", "Ligating the pampiniform plexus"], "Orchiopexy fixes the testis in place."),
              Q("When is an orchiectomy done for torsion?", "When the testicle has infarcted", ["Always, in every torsion", "When the cremasteric reflex is present", "When pain resolves"], "A dead testis is removed."),
              Q("During manual detorsion, what tells you you're turning the right way?", "The pain decreases", ["The pain increases", "The scrotum transilluminates", "A blue dot appears"], "If pain increases, turn the opposite direction."),
              Q("Within about how long does a torsed testis infarct?", "6 hours", ["6 days", "6 weeks", "30 minutes"], "Time is testis: the deck gives about 6 hours.")
            ]
          }),
          S(10, "Section: Torsion of the testicular appendix", {
            why: "<p>The look-alike that usually doesn't need surgery.</p>"
          }),
          S(11, "Appendix torsion: pathophysiology", {
            why: "<p>The <b>appendix testis</b> is a small <b>vestigial (embryologic) remnant</b> on the <b>anterosuperior</b> testis. It has no function, but its stalk can twist, causing <b>inflammation and necrosis</b> of the appendage only.</p>",
            q: [
              Q("What twists in torsion of the testicular appendix?", "A small vestigial remnant on the anterosuperior testis", ["The whole spermatic cord", "The epididymal head cyst", "The pampiniform plexus"], "Only the embryologic appendage twists, not the testis."),
              Q("What happens to the twisted appendage?", "It becomes inflamed and necrotic", ["It turns into a hydrocele", "It becomes cancerous", "It heals into a varicocele"], "The appendage loses its blood supply and dies.")
            ]
          }),
          S(12, "Picture: torsion of the testicular appendix", {
            pic: "<ul><li>Drawing of a testicle with a small twisted appendage at its upper pole (labeled \"twisted testicular appendage\" and \"testicle\").</li></ul>",
            why: "<p>The twisted nub sits at the <b>top</b> of the testis, which is where you feel the tender nodule and see the blue dot.</p>",
            q: [
              Q("Where on the testis is the twisted appendage found?", "At the upper pole (anterosuperior)", ["At the lower pole", "Inside the testis", "In the inguinal canal"], "The appendix testis sits on the anterosuperior testis.")
            ]
          }),
          S(13, "Appendix torsion: clinical features", {
            why: "<p><b>Boys 10-16</b>, pain that comes on <b>more gradually</b> than testicular torsion. Early: a <b>firm, tender nodule</b> at the upper pole. Later: the whole scrotum swells. A <b>reactive hydrocele</b> that transilluminates is common.</p>",
            q: [
              Q("How does the pain of appendix torsion compare with testicular torsion?", "It comes on more gradually", ["It is always more sudden", "It is always painless", "It is always bilateral"], "Appendix torsion typically builds more slowly."),
              Q("What is the early exam finding in torsion of the testicular appendix?", "A firm, tender nodule", ["A bag of worms", "A horizontal testis", "Crepitus"], "Early on, the necrotic appendage is a small tender nodule."),
              Q("Which age group most often gets torsion of the testicular appendix?", "Boys 10-16 years old", ["Men over 50", "Newborns only", "Men 30-40"], "It is common among preteen and teenage boys.")
            ]
          }),
          S(14, "Appendix torsion: the blue dot sign", {
            pic: "<ul><li>Photo of a scrotum with a small bluish spot at the upper pole (arrow).</li></ul>",
            why: "<p>The <b>blue dot sign</b> is <b>pathognomonic</b>: stretching the skin over the necrotic nodule (or transilluminating) shows a blue-black dot at the upper pole.</p>",
            q: [
              Q("What sign is pathognomonic for torsion of the testicular appendix?", "Blue dot sign", ["Prehn sign", "Bell clapper deformity", "Bag of worms"], "The necrotic appendage shows through the skin as a blue dot."),
              Q("How is the blue dot best seen?", "By stretching the skin over the nodule or with transillumination", ["With a urine dipstick", "By lifting the scrotum", "With a cremasteric reflex test"], "Stretching the skin or shining a light reveals the dark nodule.")
            ]
          }),
          S(15, "Appendix torsion: differential", {
            why: "<p>The same list as torsion: testicular torsion first, then epididymitis, orchitis, hydrocele, hernia and tumor.</p>",
            q: [
              Q("What is the most important diagnosis to exclude in suspected appendix torsion?", "Testicular torsion", ["Varicocele", "Spermatocele", "Scrotal edema"], "Missing a true torsion costs the testis.")
            ]
          }),
          S(16, "Appendix torsion: ER treatment", {
            why: "<p><b>Ultrasound</b> and an <b>urgent</b> (not emergent) urology consult. Necrotic appendages can be excised if found, but <b>surgery is often unnecessary</b>: <b>analgesics and rest</b>, and the appendage <b>calcifies in 1-2 weeks</b>.</p>",
            q: [
              Q("What is the usual treatment for torsion of the testicular appendix?", "Analgesics and rest", ["Emergent orchiectomy", "IV antibiotics", "Manual detorsion"], "Surgery is not always needed; it settles on its own."),
              Q("What happens to the twisted appendage without surgery?", "It calcifies in 1-2 weeks", ["It always becomes infected", "It turns into a tumor", "It causes infertility"], "The deck says the appendage calcifies."),
              Q("How urgent is the urology consult for appendix torsion compared with testicular torsion?", "Urgent, not emergent", ["Emergent, same as torsion", "Never needed", "Only after 6 months"], "The testis itself isn't at risk.")
            ]
          })
        ],
        review: [
          Q("Teen with sudden testicular pain, vomiting, a high-riding horizontal testis and no cremasteric reflex. What is it?", "Testicular torsion", ["Torsion of the testicular appendix", "Epididymitis", "Hydrocele"], "Sudden pain, horizontal lie and absent cremasteric reflex are classic torsion."),
          Q("12-year-old with gradual upper-pole pain, a tender nodule and a blue dot. What is it?", "Torsion of the testicular appendix", ["Testicular torsion", "Varicocele", "Spermatocele"], "The blue dot sign is pathognomonic for appendix torsion."),
          Q("Which treatment matches torsion of the testicular appendix rather than testicular torsion?", "Analgesics and rest while it calcifies", ["Emergent orchiopexy", "Manual detorsion", "Orchiectomy"], "Appendix torsion is usually managed without surgery.")
        ]
      },

      /* ============================================================ LO 2 */
      {
        id: "lo2", label: "LO 2", title: "Scrotal abscess and Fournier's gangrene",
        objective: "Compare and contrast the pathophysiology, clinical features, clinical pearls, and emergency treatment of scrotal abscess and Fournier’s gangrene.",
        slides: [
          S(17, "Section: Scrotal abscess", {
            why: "<p>A local infection you drain, and treat early so it doesn't become Fournier's.</p>"
          }),
          S(18, "Scrotal abscess: pathophysiology", {
            why: "<p>Superficial or intrascrotal. Most often from <b>bacterial epididymitis</b>; also <b>infected hair follicles</b> or <b>extravasated infected urine</b>. Bugs: <b>staph or strep</b> from skin, or <b>gonorrhea, chlamydia, E. coli</b> from the urethra.</p>",
            q: [
              Q("What is the most common source of a scrotal abscess?", "Bacterial epididymitis", ["Testicular torsion", "Varicocele", "Hydrocele"], "Infection spreading from the epididymis is the top cause."),
              Q("Which bacteria come from the skin in a scrotal abscess?", "Staph or strep", ["Gonorrhea or chlamydia", "Pseudomonas only", "Candida"], "Skin flora reach the scrotum through hair follicles."),
              Q("Besides epididymitis, what else commonly causes a scrotal abscess?", "Infected hair follicles", ["Mumps", "Sickle cell disease", "Spinal cord injury"], "Folliculitis is the other common cause.")
            ]
          }),
          S(19, "Picture: scrotal abscess", {
            pic: "<ul><li>Photo of a red, swollen scrotum with a dark, indurated area; a Foley catheter is in place.</li></ul>",
            why: "<p>A red, indurated, then fluctuant area on the scrotal wall.</p>"
          }),
          S(20, "Scrotal abscess: clinical features", {
            why: "<p><b>Induration that becomes a fluctuant mass</b>, <b>progressive pain</b>, surrounding <b>erythema</b>, and usually <b>no fever</b>.</p>",
            q: [
              Q("What does a scrotal abscess feel like as it matures?", "Induration that becomes a fluctuant mass", ["A bag of worms", "A firm painless nodule in the testis", "Crepitus"], "An abscess softens as pus collects."),
              Q("Is fever usually present with a scrotal abscess?", "No, fever is usually absent", ["Yes, always high fever", "Only with sepsis every time", "Only in children"], "A local abscess usually doesn't cause fever.")
            ]
          }),
          S(21, "Scrotal abscess: clinical pearl", {
            why: "<p><b>Treat early</b>: an untreated scrotal abscess can become <b>Fournier's gangrene</b>.</p>",
            q: [
              Q("Why treat a scrotal abscess early?", "To prevent Fournier's gangrene", ["To prevent varicocele", "To prevent priapism", "To prevent phimosis"], "An abscess can spread into necrotizing fasciitis.")
            ]
          }),
          S(22, "Scrotal abscess: differential", {
            why: "<p>Fournier's gangrene, cellulitis, edema from heart failure, lymphatic obstruction, allergic reaction, epididymo-orchitis and torsion.</p>",
            q: [
              Q("Which life-threatening condition is on the differential for a scrotal abscess?", "Fournier's gangrene", ["Hematospermia", "Spermatocele", "Balanitis"], "Fournier's must be distinguished from a simple abscess.")
            ]
          }),
          S(23, "Scrotal abscess: ER treatment", {
            why: "<p><b>Local anesthesia + incision and drainage</b>, then oral antibiotics (choose one): <b>Bactrim</b>, <b>doxycycline</b> or <b>clindamycin</b> (skin-flora coverage, including MRSA). <b>Immunocompromised</b>: IV antibiotics and admission. Home: <b>sitz baths</b> and wound care.</p>",
            q: [
              Q("What is the main ER treatment for a scrotal abscess?", "Incision and drainage under local anesthesia", ["Orchiectomy", "Manual detorsion", "Scrotal elevation only"], "Pus needs drainage."),
              Q("Which oral antibiotic is one of the deck's choices after draining a scrotal abscess?", "Doxycycline", ["Nitrofurantoin", "Fosfomycin", "Phenazopyridine"], "Bactrim, doxycycline or clindamycin cover skin flora."),
              Q("An immunocompromised patient has a scrotal abscess. How does management change?", "IV antibiotics and hospitalization", ["Oral antibiotics only", "No antibiotics needed", "Sitz baths alone"], "Immunocompromised patients need close monitoring and IV therapy."),
              Q("What home care follows I&D of a scrotal abscess?", "Sitz baths and wound care", ["Scrotal ice for a month", "Strict bed rest", "Hair removal cream"], "Warm soaks help the wound drain and heal.")
            ]
          }),
          S(24, "Section: Fournier's gangrene", {
            why: "<p>A surgical emergency hiding behind \"scrotal pain\".</p>"
          }),
          S(25, "Fournier's: pathophysiology", {
            why: "<p><b>Necrotizing fasciitis of the perineum and scrotum</b>, a <b>mixed aerobic and anaerobic</b> infection, more common in males. Highest risk: <b>diabetics</b>, <b>long-term Foley catheters</b>, <b>urethral trauma</b>, <b>immunocompromised</b>, <b>IV drug users</b>.</p>",
            q: [
              Q("What is Fournier's gangrene?", "Necrotizing fasciitis of the perineum and scrotum", ["A twisted spermatic cord", "Dilated scrotal veins", "A fluid-filled epididymal cyst"], "Fournier's is a necrotizing soft tissue infection."),
              Q("What kind of organisms cause Fournier's gangrene?", "Mixed aerobic and anaerobic bacteria", ["Only gonorrhea", "Only viruses", "Only candida"], "It is a polymicrobial infection, so coverage must be broad."),
              Q("Which patient is at greatest risk of Fournier's gangrene?", "A diabetic with a long-standing indwelling Foley", ["A healthy 20-year-old runner", "A newborn with a hydrocele", "A teen with a varicocele"], "Diabetes and chronic catheters are listed risk factors.")
            ]
          }),
          S(26, "Pictures: Fournier's gangrene", {
            pic: "<ul><li>Two photos: red, swollen perineum and scrotum; and a scrotum with black, necrotic skin.</li></ul>",
            why: "<p>Redness and swelling early, then <b>dark necrotic skin</b> as the fascia dies underneath.</p>"
          }),
          S(27, "Fournier's: clinical features", {
            why: "<p>Starts as <b>severe abdominal pain that spreads to the perineum or scrotum</b>, with <b>fever, tachycardia, hypotension</b>, <b>tense scrotal edema</b>, <b>blisters/bullae</b> and <b>crepitus</b> (gas in the tissue).</p>",
            q: [
              Q("Which exam finding points to Fournier's gangrene rather than a simple abscess?", "Crepitus", ["Fluctuance with no fever", "A blue dot", "Transillumination"], "Crepitus means gas from anaerobic infection in the tissue."),
              Q("Where does the pain of Fournier's gangrene usually start?", "Severe abdominal pain that spreads to the perineum or scrotum", ["At the tip of the penis", "In the flank", "In the lower back only"], "The deck says it usually begins as abdominal pain."),
              Q("Which vital signs fit Fournier's gangrene?", "Fever, tachycardia and hypotension", ["Normal vitals", "Bradycardia and hypertension", "Hypothermia with normal BP only"], "It is a septic illness.")
            ]
          }),
          S(28, "Fournier's: clinical pearls", {
            why: "<p><b>Acutely ill + pain out of proportion to the exam = suspect Fournier's.</b> It takes a high index of suspicion; rarely, the necrosis is even <b>painless</b>.</p>",
            q: [
              Q("A diabetic looks toxic and has perineal pain far worse than the exam suggests. What should you suspect?", "Fournier's gangrene", ["Scrotal edema", "Spermatocele", "Hydrocele"], "Pain out of proportion in an ill patient is the classic Fournier's pearl."),
              Q("Can Fournier's gangrene be painless?", "Rarely, yes", ["Never", "Always", "Only in women"], "The deck notes painless necrosis on rare occasions.")
            ]
          }),
          S(29, "Fournier's: differential", {
            why: "<p>Cellulitis, superficial scrotal abscess, heart-failure edema, lymphatic obstruction, allergic reaction, epididymo-orchitis, torsion.</p>",
            q: [
              Q("Which is on the differential for Fournier's gangrene?", "Cellulitis", ["Priapism", "Penile fracture", "Hematospermia"], "Early Fournier's can look like simple cellulitis.")
            ]
          }),
          S(30, "Fournier's: ER treatment", {
            why: "<p><b>Early suspicion</b>, then <b>early IV antibiotics</b> covering aerobes and anaerobes: an <b>IV carbapenem OR Zosyn + vancomycin + clindamycin</b>, and <b>early surgical consult</b> for <b>drainage and debridement</b>. Meanwhile: <b>aggressive IV fluids</b>; CBC, CMP, lactate, blood cultures, UA and culture; <b>CT abdomen/pelvis with IV contrast</b>. Consider <b>hyperbaric oxygen</b>.</p>",
            q: [
              Q("What is the definitive treatment of Fournier's gangrene?", "Surgical drainage and debridement with IV antibiotics", ["Oral antibiotics at home", "Scrotal elevation and NSAIDs", "Topical antifungal cream"], "Dead tissue must be cut away while antibiotics treat the infection."),
              Q("Which IV regimen fits Fournier's gangrene?", "Piperacillin-tazobactam (Zosyn) plus vancomycin plus clindamycin", ["Oral nitrofurantoin", "Ceftriaxone IM once", "Topical bacitracin"], "Broad aerobic and anaerobic coverage is needed (a carbapenem is the alternative)."),
              Q("Which imaging is ordered while waiting for surgery in Fournier's?", "CT abdomen and pelvis with IV contrast", ["Plain scrotal X-ray only", "Bladder scan", "Retrograde urethrogram"], "CT shows the spread of gas and infection."),
              Q("Which adjunct therapy may be considered for Fournier's gangrene?", "Hyperbaric oxygen", ["Ice packs", "Manual detorsion", "Sitz baths alone"], "The deck lists hyperbaric oxygen as an option.")
            ]
          })
        ],
        review: [
          Q("Fluctuant, red, painful scrotal swelling in a well, afebrile man. What is the treatment?", "I&D plus an oral antibiotic", ["Emergent debridement in the OR", "Orchiopexy", "Observation only"], "A simple scrotal abscess is drained and treated with oral antibiotics."),
          Q("Septic diabetic with tense scrotal edema, bullae and crepitus. What is it?", "Fournier's gangrene", ["Scrotal abscess", "Scrotal edema from heart failure", "Epididymitis"], "Crepitus, bullae and sepsis mean necrotizing fasciitis."),
          Q("What is the key difference in antibiotic route between scrotal abscess and Fournier's?", "Oral for a simple abscess, broad IV for Fournier's", ["IV for both always", "Oral for both", "None for either"], "Fournier's is a septic emergency needing IV coverage.")
        ]
      },

      /* ============================================================ LO 3a */
      {
        id: "lo3a", label: "LO 3 (1 of 2)", title: "Orchitis and epididymitis",
        objective: "Recognize the pathogens, clinical features, clinical pearls, and emergency treatment/follow-up of orchitis, epididymitis, prostatitis, and urethritis.",
        slides: [
          S(31, "Section: Orchitis", {
            why: "<p>For orchitis, epididymitis and prostatitis, the age split drives everything: <b>35 and under = STI bugs</b>, <b>over 35 = UTI bugs</b>.</p>"
          }),
          S(32, "Orchitis: pathophysiology", {
            why: "<p>Inflammation or infection of one or both <b>testes</b>, usually infectious. <b>35 or younger: gonorrhea or chlamydia</b>. <b>Over 35: E. coli or pseudomonas</b>. Can also be trauma or autoimmune. Think <b>mumps</b> if there's an outbreak and <b>parotitis</b>.</p>",
            q: [
              Q("A 24-year-old has orchitis. Which organisms are most likely?", "Gonorrhea or chlamydia", ["E. coli or pseudomonas", "Mumps only", "Candida"], "Men 35 or younger get STI organisms."),
              Q("A 60-year-old has orchitis. Which organisms are most likely?", "E. coli or pseudomonas", ["Gonorrhea or chlamydia", "Trichomonas", "HSV"], "Men over 35 get urinary tract organisms."),
              Q("Which viral cause of orchitis comes with parotitis?", "Mumps", ["HSV", "HPV", "HIV"], "Mumps orchitis follows parotid swelling.")
            ]
          }),
          S(33, "Picture: orchitis", {
            pic: "<ul><li>Drawing of an enlarged, inflamed testis inside the scrotum.</li></ul>",
            why: "<p>The testis itself is swollen and tender (versus epididymitis, where the epididymis behind the testis is the tender part).</p>"
          }),
          S(34, "Orchitis: clinical features", {
            why: "<p>Variable onset, mild to severe <b>scrotal pain and edema</b>, <b>unilateral most of the time</b>, with constitutional symptoms (malaise, headache, myalgias, fever). <b>Mumps orchitis comes 4-7 days after the parotid symptoms.</b></p>",
            q: [
              Q("When does mumps orchitis appear?", "4-7 days after the parotid symptoms", ["Before any parotid swelling, always", "Months after mumps", "At the same moment as the fever starts, always"], "Testicular swelling follows parotitis by about 4-7 days."),
              Q("Which constitutional symptoms come with orchitis?", "Malaise, headache, myalgias and fever", ["Urethral discharge and dysuria only", "Painless swelling only", "Bloody ejaculate"], "Orchitis is often a systemic illness.")
            ]
          }),
          S(35, "Orchitis: clinical pearls", {
            why: "<p><b>Ultrasound</b> separates the causes (and excludes torsion). A <b>large, boggy, tender epididymis</b> points to <b>bacterial</b> infection (epididymo-orchitis). <b>Parotid swelling before or with it</b> points to <b>viral (mumps)</b>.</p>",
            q: [
              Q("What finding supports a bacterial cause of orchitis?", "A large, boggy, tender epididymis", ["Preceding parotid swelling", "A blue dot sign", "A bag of worms"], "Bacterial orchitis usually comes with epididymitis."),
              Q("What is orchitis with epididymitis called?", "Epididymo-orchitis", ["Balanoposthitis", "Prostatitis", "Funiculitis"], "The two often occur together."),
              Q("Which test helps tell apart the causes of an acutely painful testis?", "Testicular ultrasound", ["Urine dipstick only", "Plain abdominal X-ray", "Bladder scan"], "Ultrasound separates orchitis from torsion and other causes.")
            ]
          }),
          S(36, "Orchitis: differential", {
            why: "<p>Torsion, epididymitis, appendix torsion, and <b>testicular cancer</b> (which can come with a reactive hydrocele).</p>",
            q: [
              Q("Which malignancy is on the differential for orchitis?", "Testicular cancer", ["Prostate cancer", "Bladder cancer", "Renal cell carcinoma"], "A tumor with a reactive hydrocele can mimic orchitis.")
            ]
          }),
          S(37, "Orchitis: ER treatment", {
            why: "<p>Scrotal <b>elevation</b> (support), analgesics, antibiotics by age: <b>35 or under, treat like an STI</b> (<b>ceftriaxone IM once + doxycycline</b>); <b>over 35, treat like a UTI</b> (<b>levofloxacin</b> or <b>Bactrim DS</b>). Home: cold packs, rest, elevation, analgesics, finish the antibiotics.</p>",
            q: [
              Q("A 28-year-old has bacterial orchitis. How should he be treated?", "Like an STI: ceftriaxone plus doxycycline", ["Like a UTI: levofloxacin alone", "Nitrofurantoin", "No antibiotics"], "Men 35 or under get STI coverage."),
              Q("A 58-year-old has bacterial orchitis. How should he be treated?", "Like a UTI: levofloxacin or Bactrim", ["Ceftriaxone plus doxycycline", "Clotrimazole cream", "Hyperbaric oxygen"], "Men over 35 get coverage for urinary organisms."),
              Q("Which supportive measure is part of orchitis care?", "Scrotal elevation", ["Forced foreskin retraction", "Bladder irrigation", "Warm compresses on the parotid"], "Supporting the scrotum eases pain.")
            ]
          }),
          S(38, "Section: Epididymitis", {
            why: "<p>The most common cause of scrotal pain in adults, and the main torsion mimic.</p>"
          }),
          S(39, "Epididymitis: pathophysiology", {
            why: "<p>Inflammation or infection of the <b>epididymis</b>, the <b>most common cause of scrotal pain in adults</b>. Same age rule: <b>35 or under = gonorrhea/chlamydia</b>; <b>over 35 = E. coli/pseudomonas</b>. Can also be traumatic or autoimmune.</p>",
            q: [
              Q("What is the most common cause of scrotal pain in adults?", "Epididymitis", ["Testicular torsion", "Varicocele", "Fournier's gangrene"], "The deck names epididymitis as the most common cause."),
              Q("Which pathogens cause epididymitis in a 30-year-old?", "Gonorrhea or chlamydia", ["E. coli or pseudomonas", "Staph only", "Mumps"], "35 or younger means STI organisms.")
            ]
          }),
          S(40, "Picture: epididymitis", {
            pic: "<ul><li>Drawing of the testis with a swollen, red epididymis along its back.</li></ul>",
            why: "<p>The swollen epididymis sits <b>behind</b> the testis, and early on can be felt separately from it.</p>"
          }),
          S(41, "Epididymitis: clinical features", {
            why: "<p>Onset over <b>hours</b> (slower than torsion). Pain refers to the <b>ipsilateral inguinal canal and lower abdomen</b>. History of recent <b>instrumentation or UTI</b>. Early: a <b>tender, indurated epididymis felt separately</b> from the testis; later: whole-scrotum swelling. <b>UA: WBCs, pyuria, bacteriuria</b>. Fever, sometimes sepsis.</p>",
            q: [
              Q("How quickly does epididymitis pain develop?", "Over hours", ["Instantly, in seconds", "Over months", "Only after sleep"], "Epididymitis builds over hours, unlike the sudden pain of torsion."),
              Q("Early in epididymitis, what can be felt on exam?", "A tender, indurated epididymis separate from the testis", ["A horizontal testis", "A bag of worms", "A nodule with a blue dot"], "Early on the epididymis is distinct; later the whole scrotum swells."),
              Q("What does the urinalysis usually show in epididymitis?", "WBCs, pyuria and bacteriuria", ["Glucose and ketones", "Red cell casts", "Normal in every case"], "Infection shows in the urine.")
            ]
          }),
          S(42, "Epididymitis: clinical pearls", {
            why: "<p><b>Prehn sign</b>: pain relief when the scrotum is <b>elevated</b> while lying flat. Still get an <b>ultrasound first to exclude torsion</b>. Check older men for <b>urinary retention</b>. A <b>normal UA doesn't exclude it</b>. <b>Testicular tumors are most often misdiagnosed as epididymitis.</b> Referred pain can mimic appendicitis or diverticulitis, and stone pain can refer to the testicle.</p>",
            q: [
              Q("What is the Prehn sign?", "Pain relief when the scrotum is elevated while lying flat", ["Pain with walking", "A blue dot at the upper pole", "Loss of the cremasteric reflex"], "Elevation relieving pain favors epididymitis."),
              Q("A man with suspected epididymitis has a positive Prehn sign. What must still be done first?", "Testicular ultrasound to exclude torsion", ["Discharge on antibiotics without imaging", "A retrograde urethrogram", "Hyperbaric oxygen"], "Torsion must always be excluded with ultrasound."),
              Q("Which diagnosis is most often mislabeled as epididymitis?", "Testicular tumor", ["Varicocele", "Hydrocele", "Phimosis"], "The deck warns tumors are most frequently diagnosed as epididymitis."),
              Q("A man's urinalysis is clean. Does that rule out epididymitis?", "No, a normal UA doesn't exclude it", ["Yes, always", "Only if he is over 35", "Only if he is febrile"], "Absence of WBCs or bacteria does not exclude the diagnosis.")
            ]
          }),
          S(43, "Epididymitis: differential", {
            why: "<p>Torsion, appendix torsion, orchitis, testicular cancer.</p>",
            q: [
              Q("Which is on the epididymitis differential?", "Torsion of the testicular appendix", ["Paraphimosis", "Priapism", "Straddle injury"], "Scrotal pain causes are the main mimics.")
            ]
          }),
          S(44, "Epididymitis: ER treatment", {
            why: "<p>Same antibiotics as orchitis by age (<b>35 or under: ceftriaxone + doxycycline</b>; <b>over 35: levofloxacin or Bactrim</b>). <b>Febrile or septic → consider admission for IV antibiotics.</b> Treatment can last <b>1-3 months</b>.</p>",
            q: [
              Q("A febrile, septic man has epididymitis. What is the disposition?", "Consider hospitalization for IV antibiotics", ["Discharge with no antibiotics", "Orchiectomy", "Manual detorsion"], "Fever or sepsis calls for IV therapy."),
              Q("How long can treatment for epididymitis last?", "1-3 months", ["One dose only", "24 hours", "Lifelong"], "The deck says treatment may last months.")
            ]
          })
        ],
        review: [
          Q("A 22-year-old has scrotal pain building over hours, a tender epididymis and pain relief on elevation. Ultrasound shows normal flow. Treatment?", "Ceftriaxone plus doxycycline", ["Levofloxacin alone", "Emergent orchiopexy", "Analgesics only"], "Young-man epididymitis is treated as an STI."),
          Q("A 65-year-old with BPH has epididymitis after a cystoscopy. What else should you check?", "Urinary retention", ["Mumps titers", "A blue dot", "Sperm count"], "Older men with epididymitis should be evaluated for retention."),
          Q("Which history favors mumps orchitis over bacterial orchitis?", "Parotid swelling a few days before", ["A tender boggy epididymis", "Recent catheterization", "Urethral discharge"], "Parotitis before testicular swelling means mumps.")
        ]
      },

      /* ============================================================ LO 3b */
      {
        id: "lo3b", label: "LO 3 (2 of 2)", title: "Prostatitis and urethritis",
        objective: "Recognize the pathogens, clinical features, clinical pearls, and emergency treatment/follow-up of orchitis, epididymitis, prostatitis, and urethritis.",
        slides: [
          S(45, "Section: Prostatitis", {
            why: "<p>A clinical diagnosis: the urine can be clean.</p>"
          }),
          S(46, "Prostatitis: pathophysiology", {
            why: "<p>Bacterial inflammation of the prostate. <b>E. coli is most common</b>; also pseudomonas, klebsiella, Enterobacter, Serratia, staph. Risk factors: <b>lower urinary tract obstruction</b>, acute epididymitis or urethritis, <b>anal intercourse</b>, phimosis, intraprostatic ductal reflux, <b>indwelling catheter</b>.</p>",
            q: [
              Q("What is the most common organism in acute bacterial prostatitis?", "E. coli", ["Chlamydia", "Staph aureus", "Candida"], "Gut gram-negatives cause most cases, led by Escherichia coli."),
              Q("Which is a risk factor for acute prostatitis?", "An indwelling urethral catheter", ["A varicocele", "A spermatocele", "Mumps vaccination"], "Catheters carry bacteria into the urinary tract.")
            ]
          }),
          S(47, "Picture: prostatitis", {
            pic: "<ul><li>Drawing of a normal prostate next to an inflamed, red, swollen prostate (\"Normal\" and \"Prostatitis\").</li></ul>",
            why: "<p>The inflamed gland is swollen, hot and boggy, which is why it is so tender on exam.</p>"
          }),
          S(48, "Prostatitis: clinical features", {
            why: "<p><b>Low back, perineal, suprapubic or genital pain</b>, <b>obstructive voiding symptoms</b>, frequency or dysuria, <b>pain with ejaculation</b>, fever/chills, rectal sphincter spasm, and a <b>tender, boggy prostate</b>.</p>",
            q: [
              Q("What does the prostate feel like in acute prostatitis?", "Tender and boggy", ["Hard and nodular", "Small and nontender", "Absent"], "Inflammation makes the gland swollen and tender."),
              Q("Which symptom is typical of acute prostatitis?", "Perineal pain with ejaculation", ["Painless scrotal swelling", "A bag of worms", "Bloody ejaculate only"], "Ejaculation squeezes the inflamed gland.")
            ]
          }),
          S(49, "Prostatitis: clinical pearls", {
            why: "<p>A <b>clinical diagnosis</b>: UA and culture <b>may both be negative</b>. <b>Vigorous DRE or prostate massage is contraindicated</b> (pain and risk of spreading infection). In high-risk patients (35 or under, or older with high-risk sex), send <b>STI tests</b> (urethral swab or first-void urine for gonorrhea and chlamydia).</p>",
            q: [
              Q("Why is vigorous prostate massage avoided in acute prostatitis?", "It is painful and can spread infection", ["It causes priapism", "It ruptures the urethra", "It makes the culture falsely positive"], "The deck lists vigorous DRE as contraindicated."),
              Q("The urinalysis and culture are negative in a febrile man with a tender boggy prostate. What now?", "Treat it clinically as prostatitis", ["Rule out prostatitis", "Repeat a vigorous prostate massage", "Discharge without treatment"], "Prostatitis is a clinical diagnosis; urine tests may both be negative."),
              Q("Which test should a 30-year-old with prostatitis get?", "Gonorrhea and chlamydia testing", ["PSA", "Semen analysis", "Retrograde urethrogram"], "High-risk patients need STI diagnostics.")
            ]
          }),
          S(50, "Prostatitis: differential", {
            why: "<p>Cystitis, BPH and overactive bladder.</p>",
            q: [
              Q("Which is on the differential for acute prostatitis?", "Benign prostatic hyperplasia", ["Testicular torsion", "Penile fracture", "Hair tourniquet"], "BPH also causes obstructive voiding symptoms.")
            ]
          }),
          S(51, "Prostatitis: ER treatment and disposition", {
            why: "<p>Same age split (<b>35 or under: ceftriaxone + doxycycline</b>; <b>over 35: levofloxacin or Bactrim</b>), but a <b>longer course</b> than orchitis or epididymitis. <b>Most are outpatients</b>, with PCP recheck at <b>2 weeks</b> and <b>urology follow-up</b> to ensure eradication. <b>Septic vitals → admit and give IV piperacillin-tazobactam (Zosyn).</b></p>",
            q: [
              Q("Where are most patients with acute prostatitis treated?", "As outpatients", ["In the ICU", "In the OR", "In a psychiatric unit"], "The deck says most can go home."),
              Q("A man with prostatitis has septic vital signs. What do you give?", "IV piperacillin-tazobactam (Zosyn) and admit", ["Oral nitrofurantoin and discharge", "Topical clotrimazole", "Phenylephrine"], "Septic prostatitis needs IV broad coverage."),
              Q("When should a man with prostatitis see his PCP again?", "In about 2 weeks", ["In 1 year", "Never", "In 1 day only"], "Recheck at 2 weeks decides whether therapy continues."),
              Q("Why does a discharged prostatitis patient need urology follow-up?", "To ensure the infection is eradicated and manage relapse", ["To place a suprapubic tube", "To check sperm count", "To do a circumcision"], "Prostatitis can relapse.")
            ]
          }),
          S(52, "Section: Urethritis", {
            why: "<p>Discharge + dysuria in a young man = STI until proven otherwise.</p>"
          }),
          S(53, "Urethritis: pathophysiology", {
            why: "<p>Inflammation or infection of the <b>urethra</b>, usually <b>sexually transmitted</b>: <b>gonorrhea or chlamydia</b> (often both together); rarely mycoplasma, HSV or trichomonas. Most common in <b>young, sexually active men</b>.</p>",
            q: [
              Q("Which organisms usually cause urethritis?", "Gonorrhea and chlamydia, often together", ["E. coli and klebsiella", "Staph and strep", "Candida and tinea"], "Urethritis is usually an STI."),
              Q("Which is a rare cause of urethritis?", "Trichomonas", ["E. coli", "Pseudomonas", "Mumps"], "The deck lists mycoplasma, HSV and trichomonas as rarer causes.")
            ]
          }),
          S(54, "Picture: urethritis", {
            pic: "<ul><li>Drawing of the bladder and urethra with the urethra highlighted as inflamed.</li></ul>",
            why: "<p>The inflammation is in the tube, not the bladder, which is why discharge (not just dysuria) is the clue in men.</p>"
          }),
          S(55, "Urethritis: clinical features", {
            why: "<p>In <b>men</b>, <b>dysuria with urethral discharge</b> = urethritis. In <b>women</b>, it looks like cystitis (dysuria) but usually comes with <b>vaginal discharge or irritation</b>. Suspect <b>chlamydia</b> with vaginal discharge, a partner with urethritis, cervicitis on exam, or <b>low-grade pyuria with no bacteria</b> on UA.</p>",
            q: [
              Q("In a man, what does dysuria with a urethral discharge mean?", "Urethritis", ["Cystitis", "Kidney stone", "BPH"], "Discharge plus dysuria indicates urethritis in men."),
              Q("A woman has dysuria, pyuria, no bacteria on UA, and a partner with urethritis. What should you suspect?", "Chlamydia", ["E. coli cystitis", "Candida", "Kidney stones"], "Pyuria without bacteria and an infected partner suggest chlamydia."),
              Q("How does urethritis in women differ from cystitis?", "It usually comes with vaginal discharge or irritation", ["It never causes dysuria", "It always causes fever", "It causes a bag of worms"], "Dysuria plus vaginal symptoms points to urethritis.")
            ]
          }),
          S(56, "Urethritis: clinical pearls", {
            why: "<p>UTIs are <b>uncommon in healthy young men</b>, so a man with urinary symptoms: <b>35 or under → most likely urethritis</b>; <b>over 35 → most likely prostatitis</b>.</p>",
            q: [
              Q("A healthy 25-year-old man has dysuria. Which diagnosis is most likely?", "Urethritis", ["Prostatitis", "Simple cystitis", "Pyelonephritis"], "UTIs are uncommon in young men; think STI urethritis."),
              Q("A 50-year-old man has dysuria and fever. Which diagnosis is most likely?", "Prostatitis", ["Urethritis", "Phimosis", "Spermatocele"], "Over 35, think prostatitis.")
            ]
          }),
          S(57, "Urethritis: differential", {
            why: "<p>Cystitis, epididymitis, prostatitis, chemical irritation, excessive masturbation.</p>",
            q: [
              Q("Which non-infectious cause is on the urethritis differential?", "Chemical irritation", ["Testicular torsion", "Varicocele", "Hernia"], "Soaps or spermicides can irritate the urethra.")
            ]
          }),
          S(58, "Urethritis: ER treatment", {
            why: "<p>Diagnose clinically from the <b>sexual history and symptoms</b>; UA (pyuria, bacteriuria); <b>urethral or vaginal swab</b> for chlamydia and gonorrhea. Treat with <b>ceftriaxone IM once + doxycycline</b> (covers both). <b>Failure to respond = reinfection or superinfection.</b></p>",
            q: [
              Q("What treatment covers both gonorrhea and chlamydia urethritis?", "Ceftriaxone plus doxycycline", ["Levofloxacin alone", "Nitrofurantoin", "Clindamycin alone"], "Ceftriaxone covers gonorrhea; doxycycline covers chlamydia."),
              Q("A man treated for urethritis still has symptoms. What does the deck say this suggests?", "Reinfection or superinfection", ["Testicular torsion", "Treatment always works, so it is psychogenic", "Prostate cancer"], "Treatment failure means a new or other infection."),
              Q("Which test confirms the cause of urethritis?", "Urethral or vaginal swab for chlamydia and gonorrhea", ["Testicular ultrasound", "CT abdomen", "Bladder scan"], "A swab identifies the STI.")
            ]
          })
        ],
        review: [
          Q("A 45-year-old has fever, perineal pain and a tender boggy prostate; UA is normal. Which antibiotic fits?", "Levofloxacin", ["Ceftriaxone plus doxycycline", "Clotrimazole", "No antibiotic"], "Over 35, prostatitis is treated like a UTI even with a negative UA."),
          Q("A 20-year-old has dysuria and urethral discharge. Treatment?", "Ceftriaxone plus doxycycline", ["Levofloxacin", "Bactrim", "Phenazopyridine alone"], "Urethritis is treated for gonorrhea and chlamydia."),
          Q("Which of the four infections in LO 3 has the most common cause of adult scrotal pain?", "Epididymitis", ["Urethritis", "Prostatitis", "Orchitis"], "Epididymitis is the most common cause of scrotal pain in adults.")
        ]
      },

      /* ============================================================ LO 4 */
      {
        id: "lo4", label: "LO 4", title: "Paraphimosis, phimosis and balanitis/balanoposthitis",
        objective: "Compare and contrast the pathophysiology, clinical features, clinical pearls, and emergency treatment of paraphimosis, phimosis, and balanitis/balanoposthitis.",
        slides: [
          S(59, "Section: Paraphimosis and phimosis", {
            why: "<p><b>Phimosis</b>: foreskin won't go back. <b>Paraphimosis</b>: foreskin won't come forward (the emergency).</p>"
          }),
          S(60, "Picture: paraphimosis", {
            pic: "<ul><li>Photo of a swollen glans with a tight ring of retracted, edematous foreskin behind it.</li></ul>",
            why: "<p>The retracted foreskin is stuck <b>behind the glans</b> like a tight band; the glans swells in front of it.</p>",
            q: [
              Q("In paraphimosis, where is the foreskin?", "Retracted behind the glans and stuck there", ["Stuck forward over the glans", "Missing after circumcision", "Wrapped by a hair"], "Paraphimosis is a retracted foreskin that can't be reduced.")
            ]
          }),
          S(61, "Paraphimosis: pathophysiology", {
            why: "<p>A <b>retracted foreskin trapped behind the glans that can't be reduced</b> (uncircumcised or partly circumcised). Untreated: <b>edema and venous engorgement</b> of the glans → <b>arterial occlusion and necrosis</b>.</p>",
            q: [
              Q("What is paraphimosis?", "A retracted foreskin trapped behind the glans that cannot be reduced", ["Inability to retract the foreskin", "Inflammation of the glans only", "A hair wrapped around the penis"], "Para = the band is trapped behind the glans."),
              Q("What is the danger of untreated paraphimosis?", "Venous engorgement leading to arterial occlusion and necrosis", ["Infertility from varicocele", "Kidney stones", "Testicular torsion"], "The constricting band cuts off blood flow over time.")
            ]
          }),
          S(62, "Paraphimosis: clinical features", {
            why: "<p>Pain, edema, erythema and a <b>constricting band just behind the head</b>; the <b>shaft is flaccid and normal</b> (which separates it from priapism).</p>",
            q: [
              Q("What does the penile shaft look like in paraphimosis?", "Flaccid and unaffected", ["Rigidly erect", "Angulated and bruised", "Black and necrotic"], "Only the glans and band are swollen."),
              Q("What is the key exam finding in paraphimosis?", "A restricting band of tissue just behind the glans", ["A blue dot", "A bag of worms", "Blood at the meatus"], "The trapped foreskin forms a tight band.")
            ]
          }),
          S(63, "Paraphimosis: clinical pearl", {
            why: "<p><b>Emergent reduction</b>, or the glans can necrose and <b>autoamputate</b>.</p>",
            q: [
              Q("Why is paraphimosis an emergency?", "Without emergent reduction it can cause necrosis and autoamputation", ["It spreads cancer", "It causes kidney failure in hours", "It always causes sepsis"], "The band strangles the glans.")
            ]
          }),
          S(64, "Paraphimosis: differential", {
            why: "<p>Phimosis, balanitis, <b>hair tourniquet</b>, contact dermatitis, urticaria.</p>",
            q: [
              Q("Which is on the differential for paraphimosis?", "Hair tourniquet", ["Varicocele", "Prostatitis", "Spermatocele"], "Both cause a constricting band on the penis.")
            ]
          }),
          S(65, "Paraphimosis: ER treatment", {
            why: "<p>Analgesics and an <b>emergent urology consult</b> for reduction, then <b>circumcision</b> referral once reduced. If there is <b>arterial compromise</b> and no urologist is available, the <b>ER provider incises the band</b>: first <b>squeeze the glans firmly for 5 minutes</b> to shrink the swelling and try to reduce; then local anesthetic and a <b>vertical incision</b> of the constricting band.</p>",
            q: [
              Q("What is the first maneuver to reduce paraphimosis?", "Squeeze the glans firmly to reduce swelling, then pull the foreskin forward", ["Retract the foreskin further", "Apply topical steroids for 6 weeks", "Inject phenylephrine"], "Shrinking the edema lets the band slide back."),
              Q("Paraphimosis with arterial compromise and no urologist available. What does the ER provider do?", "Incise the constricting band vertically under local anesthesia", ["Wait for urology no matter what", "Discharge with steroid cream", "Place a Foley and wait"], "The deck says the ER provider should incise the band."),
              Q("After a paraphimosis is reduced, what referral follows?", "Urology for circumcision", ["Psychiatry", "Cardiology", "Dermatology for biopsy"], "Circumcision prevents a recurrence.")
            ]
          }),
          S(66, "Picture: phimosis", {
            pic: "<ul><li>Photo of a penis whose foreskin is tight over the glans with a small opening.</li></ul>",
            why: "<p>The foreskin stays <b>forward over the glans</b> with a pinhole opening.</p>"
          }),
          S(67, "Phimosis: pathophysiology", {
            why: "<p><b>Inability to retract the foreskin</b> back over the glans, from <b>congenital adhesions</b>, <b>infection (poor hygiene)</b> or inflammation. Usually <b>young boys under 6</b>.</p>",
            q: [
              Q("What is phimosis?", "Inability to retract the foreskin over the glans", ["A retracted foreskin stuck behind the glans", "Inflammation of the glans", "A curved erection"], "In phimosis the foreskin won't go back."),
              Q("Which is a cause of phimosis?", "Infection from poor hygiene", ["Sickle cell disease", "Pelvic fracture", "Varicocele"], "Congenital adhesions, infection or inflammation can cause it.")
            ]
          }),
          S(68, "Phimosis: clinical features", {
            why: "<p>Can't retract the foreskin, <b>irritation or bleeding</b> from the preputial opening, dysuria, <b>painful erection</b>, and <b>urinary retention</b>.</p>",
            q: [
              Q("Which complication of phimosis may need emergency care?", "Urinary retention", ["Testicular infarction", "Hematospermia", "Varicocele"], "A tight foreskin can block urine flow.")
            ]
          }),
          S(69, "Phimosis: clinical pearls", {
            why: "<p>Not being able to fully retract the foreskin is <b>normal up to age 4-5</b>. <b>Forcing it back can cause paraphimosis</b>, a true emergency.</p>",
            q: [
              Q("A 3-year-old's foreskin won't fully retract and he has no symptoms. What is this?", "Normal for his age", ["An emergency needing incision", "Paraphimosis", "Fournier's gangrene"], "Incomplete retraction is normal up to 4-5 years."),
              Q("What can happen if a parent forcibly retracts a tight foreskin?", "Paraphimosis", ["Varicocele", "Hydrocele", "Priapism"], "Forced retraction can trap the foreskin behind the glans.")
            ]
          }),
          S(70, "Phimosis: differential", {
            why: "<p>Paraphimosis, balanitis, hair tourniquet.</p>",
            q: [
              Q("Which is on the phimosis differential?", "Balanitis", ["Spermatocele", "Epididymitis", "Urethral rupture"], "Inflammation of the glans can mimic or cause phimosis.")
            ]
          }),
          S(71, "Phimosis: treatment", {
            why: "<p>Treat any <b>infection</b> (UTI or STI antibiotics), <b>stretching exercises</b> of the prepuce, <b>topical steroid</b> (<b>betamethasone</b> cream for weeks), and <b>urology referral for circumcision</b>.</p>",
            q: [
              Q("Which topical drug is used for phimosis?", "Betamethasone cream", ["Clotrimazole cream", "Bacitracin", "Nair"], "A topical steroid loosens the tight foreskin."),
              Q("What is the definitive treatment of phimosis?", "Circumcision by a urologist", ["Incising the band in the ER", "Orchiopexy", "Suprapubic catheter"], "Circumcision removes the problem.")
            ]
          }),
          S(72, "Section: Balanitis and balanoposthitis", {
            why: "<p>Inflammation of the head, the foreskin, or both.</p>"
          }),
          S(73, "Balanitis: definitions", {
            why: "<p><b>Balanitis</b> = glans only. <b>Posthitis</b> = foreskin only. <b>Balanoposthitis</b> = both.</p>",
            q: [
              Q("What is balanoposthitis?", "Inflammation of both the glans and foreskin", ["Inflammation of the glans only", "Inflammation of the foreskin only", "A trapped retracted foreskin"], "Balano = glans, posth = foreskin."),
              Q("What is posthitis?", "Inflammation isolated to the foreskin", ["Inflammation of the prostate", "Inflammation of the glans only", "Inflammation of the epididymis"], "Posthitis involves only the prepuce.")
            ]
          }),
          S(74, "Balanitis: causes", {
            why: "<p>Tracks with <b>circumcision rates</b> (more common in uncircumcised men). <b>Poor hygiene is the most common cause</b>, but <b>over-washing with soaps</b> can also inflame it. Others: <b>contact dermatitis</b> (soaps, detergents, perfumes), <b>candida</b> (elderly or immunosuppressed), and <b>STIs</b> in teens and young adults.</p>",
            q: [
              Q("What is the most common cause of balanitis?", "Poor hygiene", ["Sickle cell disease", "Trauma", "Varicocele"], "The deck names poor hygiene first."),
              Q("Candida balanitis is most common in which patients?", "The elderly or immunosuppressed", ["Healthy teens", "Newborns only", "Runners"], "Yeast takes hold when immunity is low."),
              Q("Can too much washing cause balanitis?", "Yes, aggressive soap use can trigger inflammation", ["No, only poor hygiene can", "Only in women", "Only with antibiotics"], "Overaggressive hygiene is a listed trigger.")
            ]
          }),
          S(75, "Picture: balanitis", {
            pic: "<ul><li>Photo of a red, inflamed glans penis.</li></ul>",
            why: "<p>Redness confined to the glans.</p>"
          }),
          S(76, "Pictures: balanoposthitis", {
            pic: "<ul><li>Two photos of a child's penis with a red, swollen foreskin and glans.</li></ul>",
            why: "<p>The foreskin and the glans are both red and swollen.</p>"
          }),
          S(77, "Balanitis: clinical features", {
            why: "<p>Evolves over <b>3-7 days</b>: pain, <b>itching with small red lesions</b> (may be ulcerated or scaly), <b>thick purulent exudate</b>, and sometimes <b>urinary retention</b> because the child avoids urinating.</p>",
            q: [
              Q("Which finding is typical of balanitis?", "Itchy small red lesions with a thick purulent exudate", ["A horizontal testis", "Crepitus and bullae", "A bag of worms"], "Balanitis is an inflamed, itchy, weepy glans."),
              Q("Why can balanitis cause urinary retention?", "The patient avoids urinating because it hurts", ["The urethra ruptures", "The prostate swells", "The bladder is paralyzed"], "Painful urination leads to holding urine.")
            ]
          }),
          S(78, "Balanitis: clinical pearls", {
            why: "<p>Don't force the foreskin back in young boys (<b>paraphimosis</b>). A <b>warm bath</b> helps a child urinate if there's no obstruction. <b>Candida balanitis can be the first sign of undiagnosed immunosuppression (diabetes, HIV).</b></p>",
            q: [
              Q("A man has recurrent candidal balanitis. What should you look for?", "An undiagnosed immunosuppressive disease such as diabetes", ["A varicocele", "Testicular torsion", "A kidney stone"], "Candida balanitis may signal undiagnosed immunosuppression."),
              Q("A child with balanitis won't urinate because it stings. What simple measure helps?", "Sitting in a warm bath", ["Retracting the foreskin forcefully", "Ice packs on the penis", "Immediate suprapubic tube"], "A warm bath helps him void when there's no obstruction.")
            ]
          }),
          S(79, "Balanitis: differential", {
            why: "<p>Psoriasis or eczema, carcinoma, reactive arthritis, fixed drug eruption, phimosis or paraphimosis.</p>",
            q: [
              Q("Which is on the balanitis differential?", "Fixed drug eruption", ["Testicular torsion", "Varicocele", "Inguinal hernia"], "Skin conditions on the glans mimic balanitis.")
            ]
          }),
          S(80, "Balanitis: diagnosis", {
            why: "<p>Usually <b>clinical</b>. <b>Don't retract the prepuce</b> (paraphimosis). Ask about <b>immunosuppression (DM, HIV)</b>, check for <b>inguinal nodes</b>, <b>KOH swab</b> for candida (hyphae), <b>UA and culture</b> for UTI, <b>urethral swab</b> for STIs.</p>",
            q: [
              Q("Which test looks for candida in balanitis?", "KOH swab for hyphae", ["Retrograde urethrogram", "Scrotal ultrasound", "Blood culture"], "KOH shows yeast hyphae."),
              Q("Which history matters most in balanitis?", "Immunosuppression such as diabetes or HIV", ["Recent bicycle accident", "Sickle cell disease", "Mumps exposure"], "Immunosuppression predisposes to candida.")
            ]
          }),
          S(81, "Balanitis: treatment", {
            why: "<p><b>Warm soaks</b> twice a day plus treatment by cause: <b>candida → clotrimazole or miconazole cream</b>; <b>bacterial (cellulitis) → topical bacitracin</b> (oral or IV if severe); <b>contact dermatitis → hydrocortisone cream and avoid the irritant</b>. Teach hygiene, <b>mini straight cath</b> for retention, urology consult.</p>",
            q: [
              Q("Which treatment fits candidal balanitis?", "Clotrimazole or miconazole cream", ["Bacitracin ointment", "Hydrocortisone only", "Ceftriaxone IM"], "Topical azoles treat yeast."),
              Q("Which treatment fits balanitis from a new detergent?", "Hydrocortisone cream and avoiding the irritant", ["Clotrimazole cream", "IV vancomycin", "Circumcision today"], "Contact dermatitis is treated with a mild steroid and removing the trigger."),
              Q("Which treatment fits bacterial balanitis with mild cellulitis?", "Topical bacitracin", ["Topical miconazole", "Topical betamethasone", "Phenylephrine injection"], "Bacitracin covers the bacterial infection; oral or IV if severe."),
              Q("A child with balanitis is in urinary retention. What does the deck suggest?", "Mini straight catheterization", ["Forced foreskin retraction", "Suprapubic tube in every case", "Watchful waiting for days"], "A small straight cath relieves retention.")
            ]
          })
        ],
        review: [
          Q("Foreskin stuck behind a swollen glans with a flaccid shaft. What is it?", "Paraphimosis", ["Phimosis", "Priapism", "Balanitis"], "A retracted, irreducible foreskin is paraphimosis."),
          Q("Which of the three foreskin problems is a true emergency?", "Paraphimosis", ["Phimosis in a 3-year-old", "Mild balanitis", "Posthitis"], "Paraphimosis can cause necrosis and autoamputation."),
          Q("An 8-year-old can't retract a scarred foreskin and has painful erections and dribbling. Plan?", "Topical steroid, stretching and urology for circumcision", ["Squeeze and incise the band in the ER", "Clotrimazole only", "Observation, it's normal"], "Phimosis in an older child gets steroid, stretching and circumcision referral.")
        ]
      },

      /* ============================================================ LO 5 */
      {
        id: "lo5", label: "LO 5", title: "Hydrocele, varicocele, spermatocele and scrotal edema",
        objective: "Compare and contrast the pathophysiology, clinical features, clinical pearls, and emergency treatment of a hydrocele, varicocele, spermatocele, and scrotal edema.",
        slides: [
          S(82, "Section: Hydrocele", {
            why: "<p>The four painless swellings: <b>hydrocele</b> (fluid around the testis), <b>varicocele</b> (veins), <b>spermatocele</b> (epididymal cyst), <b>scrotal edema</b> (skin).</p>"
          }),
          S(83, "Hydrocele: pathophysiology", {
            why: "<p><b>Peritoneal fluid between the parietal and visceral tunica vaginalis.</b> <b>Communicating</b>: the <b>processus vaginalis failed to close</b>, so peritoneal fluid flows down (common in <b>newborns</b>). <b>Non-communicating</b>: no peritoneal connection; the fluid comes from the <b>mesothelial lining of the tunica vaginalis</b>.</p>",
            q: [
              Q("Where does the fluid collect in a hydrocele?", "Between the layers of the tunica vaginalis", ["Inside the epididymal head", "In the pampiniform plexus", "Inside the testis"], "A hydrocele is fluid around the testis in the tunica vaginalis."),
              Q("What causes a communicating hydrocele?", "Failure of the processus vaginalis to close", ["Incompetent spermatic vein valves", "Infected hair follicles", "A twisted appendix testis"], "The open processus lets peritoneal fluid flow into the scrotum."),
              Q("Where does the fluid come from in a non-communicating hydrocele?", "The mesothelial lining of the tunica vaginalis", ["The peritoneal cavity", "The bladder", "The spermatic veins"], "No peritoneal connection means the tunica makes the fluid.")
            ]
          }),
          S(84, "Pictures: hydrocele", {
            pic: "<ul><li>Photo of an infant's swollen scrotum, and the same scrotum glowing red when a light is shone through it (transillumination).</li></ul>",
            why: "<p>Light passes through fluid, so a hydrocele <b>transilluminates</b>.</p>",
            q: [
              Q("What happens when light is shone through a hydrocele?", "It transilluminates (glows)", ["It stays dark", "A blue dot appears", "It shows a bag of worms"], "Clear fluid transmits light.")
            ]
          }),
          S(85, "Communicating vs noncommunicating hydrocele", {
            pic: "<ul><li>Two drawings: a communicating hydrocele with an open (patent) processus vaginalis connecting the abdomen to the fluid around the testis, and a noncommunicating hydrocele with the processus closed (nonpatent).</li></ul>",
            why: "<p>Open channel (patent processus) = communicating; closed channel = noncommunicating.</p>",
            q: [
              Q("A hydrocele that connects to the abdomen has what kind of processus vaginalis?", "Patent (open)", ["Nonpatent (closed)", "Absent", "Twisted"], "Communicating means the processus stays open.")
            ]
          }),
          S(86, "Hydrocele: clinical features", {
            why: "<p>Develops <b>gradually</b>, <b>painless</b>, a <b>soft, fluid-filled scrotum</b> that <b>transilluminates</b>.</p>",
            q: [
              Q("Which description fits a hydrocele?", "Gradual, painless, soft scrotal swelling that transilluminates", ["Sudden painful swelling with a horizontal testis", "Bag of worms that shrinks lying down", "Crepitus with bullae"], "Hydroceles are painless fluid collections.")
            ]
          }),
          S(87, "Hydrocele: clinical pearls", {
            why: "<p>Communicating hydroceles are often <b>asymptomatic</b>. Some <b>testicular tumors have a reactive hydrocele</b>, so a hydrocele in an adult needs the testis checked.</p>",
            q: [
              Q("Why get an ultrasound for a new hydrocele in an adult man?", "Testicular tumors can have a reactive hydrocele", ["To look for a varicocele only", "To check bladder volume", "To check for priapism"], "Fluid can hide a tumor underneath.")
            ]
          }),
          S(88, "Hydrocele: differential", {
            why: "<p>Epididymitis, orchitis, testicular tumor, trauma, hernia, CHF, lymphedema.</p>",
            q: [
              Q("Which systemic condition is on the hydrocele differential?", "CHF", ["Sickle cell disease", "Leukemia", "Mumps"], "Fluid overload can swell the scrotum.")
            ]
          }),
          S(89, "Hydrocele: treatment", {
            why: "<p>Look for the <b>underlying cause</b> (reactive hydroceles resolve when it's treated); <b>ultrasound</b> shows what the mass is. <b>Under 1 year: supportive</b>, since newborn hydroceles usually <b>resolve by the first birthday</b>. Urology for <b>surgical repair</b> of <b>communicating hydroceles persisting past age 1</b> and <b>symptomatic or skin-compromising idiopathic hydroceles</b>.</p>",
            q: [
              Q("How is a hydrocele in a 4-month-old managed?", "Supportively; most resolve by the first birthday", ["Emergent surgery", "Antibiotics", "Needle aspiration in the ER"], "Newborn hydroceles usually go away on their own."),
              Q("Which hydrocele needs surgical repair?", "A communicating hydrocele still present after age 1", ["Any newborn hydrocele", "A reactive hydrocele with epididymitis", "A hydrocele that transilluminates"], "Repair is for persistent communicating hydroceles past one year."),
              Q("What happens to a reactive hydrocele once its cause is treated?", "It usually resolves", ["It always needs surgery", "It turns into a varicocele", "It becomes a spermatocele"], "Treating the cause removes the stimulus for fluid.")
            ]
          }),
          S(90, "Section: Varicocele", {
            why: "<p>A bag of worms that hurts fertility.</p>"
          }),
          S(91, "Varicocele: pathophysiology", {
            why: "<p><b>Dilated pampiniform plexus</b> from <b>defective vein valves</b>. Usually <b>left-sided</b>, first appears at <b>puberty</b>, may grow, and <b>decreases fertility</b>.</p>",
            q: [
              Q("What is a varicocele?", "Dilated pampiniform plexus veins from faulty valves", ["Fluid in the tunica vaginalis", "A cyst of the epididymal head", "A twisted testis"], "Valve failure lets the spermatic veins dilate."),
              Q("Which side is a varicocele usually on?", "Left", ["Right", "Always both", "It varies equally"], "Varicoceles are generally left-sided."),
              Q("Which long-term problem does a varicocele cause?", "Decreased fertility", ["Testicular cancer", "Kidney failure", "Priapism"], "Warm pooled blood harms sperm production.")
            ]
          }),
          S(92, "Picture: varicocele", {
            pic: "<ul><li>Drawing of the testis with a tangle of dilated blue veins above it; the varicocele, vas deferens, epididymis and testis are labeled.</li></ul>",
            why: "<p>The tangle of veins sits <b>above the testis</b> along the cord.</p>"
          }),
          S(93, "Varicocele: clinical features", {
            why: "<p>May be asymptomatic, or a <b>dull, aching</b> pain and <b>fullness when standing or with Valsalva</b> that is <b>relieved lying down</b>.</p>",
            q: [
              Q("When does a varicocele feel worse?", "Standing or with Valsalva, better lying down", ["Lying flat, better standing", "Only during sleep", "Only after urination"], "Gravity and Valsalva fill the faulty veins.")
            ]
          }),
          S(94, "Varicocele: clinical pearls", {
            why: "<p>\"<b>Bag of worms</b>\". A <b>right-sided or bilateral</b> varicocele needs evaluation for <b>IVC obstruction</b>, because the <b>right gonadal vein drains directly into the IVC</b>. Decreased fertility.</p>",
            q: [
              Q("How is a varicocele classically described on exam?", "A bag of worms", ["A blue dot", "A boggy prostate", "A snapping sound"], "The dilated veins feel like worms."),
              Q("A new right-sided varicocele should prompt evaluation for what?", "Inferior vena cava obstruction", ["Testicular torsion", "Mumps", "Urethral rupture"], "The right gonadal vein drains straight into the IVC."),
              Q("Why does a right-sided varicocele raise concern?", "The right gonadal vein empties directly into the IVC", ["The right testis has no veins", "Right varicoceles are always cancer", "It means torsion"], "Obstruction in the IVC backs up the right gonadal vein.")
            ]
          }),
          S(95, "Varicocele: differential", {
            why: "<p>Epididymitis, orchitis, testicular tumor, hernia, hydrocele.</p>",
            q: [
              Q("Which is on the varicocele differential?", "Inguinal hernia", ["Paraphimosis", "Penile fracture", "Prostatitis"], "A hernia also makes a mass above the testis that grows with straining.")
            ]
          }),
          S(96, "Varicocele: treatment", {
            why: "<p><b>Adolescents and young men</b>, especially with a <b>smaller testis on that side</b>: <b>surgical ligation or venous embolization</b>. An <b>older man who has finished his family</b> with mild discomfort: <b>scrotal support and NSAIDs</b>.</p>",
            q: [
              Q("A 17-year-old has a varicocele and a smaller left testis. What is indicated?", "Surgical ligation or venous embolization", ["Scrotal support only", "Antibiotics", "Needle aspiration"], "Reduced testicular size in a young man means treat to protect fertility."),
              Q("A 60-year-old who has finished his family has mild varicocele discomfort. Plan?", "Scrotal support and NSAIDs", ["Emergent ligation", "Orchiectomy", "IV antibiotics"], "Conservative care suffices when fertility isn't a goal.")
            ]
          }),
          S(97, "Section: Epididymal cyst / spermatocele", {
            why: "<p>A harmless cyst on the head of the epididymis.</p>"
          }),
          S(98, "Spermatocele: pathophysiology", {
            why: "<p>A <b>fluid-filled cyst of the epididymal head (caput)</b> that may contain <b>nonviable sperm</b>. <b>2 cm or less = epididymal cyst; over 2 cm = spermatocele.</b></p>",
            q: [
              Q("What separates an epididymal cyst from a spermatocele?", "Size: over 2 cm is a spermatocele", ["Location in the testis", "Presence of pain", "Whether it transilluminates"], "The deck uses a 2 cm cutoff."),
              Q("Where does a spermatocele arise?", "The head of the epididymis", ["Inside the testis", "The pampiniform plexus", "The inguinal canal"], "It is a cyst of the caput epididymis.")
            ]
          }),
          S(99, "Picture: spermatocele", {
            pic: "<ul><li>Drawing of a testis with a round cyst above it at the head of the epididymis (spermatocele, epididymis, ductus deferens, testicles labeled).</li></ul>",
            why: "<p>The cyst sits <b>above and separate from the testis</b>.</p>"
          }),
          S(100, "Spermatocele: clinical features", {
            why: "<p>Usually <b>asymptomatic</b>; a <b>soft, round mass in the epididymal head, distinct from the testis</b>.</p>",
            q: [
              Q("How does a spermatocele feel on exam?", "A soft, round mass in the epididymal head, separate from the testis", ["A hard mass within the testis", "A bag of worms", "A tender boggy prostate"], "Being separate from the testis is the key.")
            ]
          }),
          S(101, "Spermatocele: clinical pearls", {
            why: "<p>A <b>firm</b> mass needs ultrasound for <b>epididymal cystadenoma</b>. <b>Testicular tumors are within the testis and don't transilluminate.</b> Spermatoceles <b>don't affect fertility</b>.</p>",
            q: [
              Q("Which feature points to a testicular tumor rather than a spermatocele?", "A mass within the testis that does not transilluminate", ["A soft mass above the testis", "A mass that transilluminates", "A mass under 2 cm"], "Tumors are inside the testis and solid."),
              Q("Does a spermatocele affect fertility?", "No", ["Yes, always", "Only on the left", "Only if over 2 cm"], "The deck says spermatoceles don't affect fertility."),
              Q("A spermatocele feels firm. What should you order?", "Ultrasound to rule out epididymal cystadenoma", ["Nothing", "Urine culture only", "CT head"], "A firm epididymal mass needs imaging.")
            ]
          }),
          S(102, "Spermatocele: differential", {
            why: "<p>Epididymal cystadenoma, epididymitis, orchitis, tumor, hernia, hydrocele, varicocele.</p>",
            q: [
              Q("Which benign tumor is on the spermatocele differential?", "Epididymal cystadenoma", ["Seminoma", "Renal cell carcinoma", "Lipoma of the cord only"], "A firm epididymal mass may be a cystadenoma.")
            ]
          }),
          S(103, "Spermatocele: treatment", {
            why: "<p><b>Urology referral</b>; <b>surgical excision</b> only to relieve discomfort.</p>",
            q: [
              Q("When is a spermatocele removed?", "When it causes discomfort", ["Always, because it is cancer", "Never", "Only in children"], "Excision is for symptom relief.")
            ]
          }),
          S(104, "Section: Scrotal edema", {
            why: "<p>The skin itself is swollen, usually from a body-wide fluid problem.</p>"
          }),
          S(105, "Scrotal edema: pathophysiology", {
            why: "<p>Swelling from <b>expanded interstitial fluid</b>, usually from <b>heart failure or nephrotic syndrome</b>.</p>",
            q: [
              Q("Which conditions usually cause scrotal edema?", "Heart failure or nephrotic syndrome", ["Mumps or gonorrhea", "Torsion or trauma", "Sickle cell or leukemia"], "Systemic fluid overload swells loose scrotal tissue.")
            ]
          }),
          S(106, "Picture: scrotal edema", {
            pic: "<ul><li>Drawing of a markedly swollen scrotum and penis.</li></ul>",
            why: "<p>The whole scrotal wall is puffy, not just one structure inside.</p>"
          }),
          S(107, "Scrotal edema: clinical features", {
            why: "<p>Usually <b>painless</b> (may feel <b>tight</b>); the skin is <b>taut with pitting edema</b>.</p>",
            q: [
              Q("What does scrotal edema look like?", "Taut scrotal skin with pitting edema", ["A bag of worms", "A blue dot", "A fluctuant red abscess"], "Interstitial fluid gives pitting skin.")
            ]
          }),
          S(108, "Scrotal edema: clinical pearl", {
            why: "<p>Get an <b>ultrasound</b> to check the testes underneath.</p>",
            q: [
              Q("What test checks for testicular problems hidden by scrotal edema?", "Scrotal ultrasound", ["Retrograde urethrogram", "KOH swab", "Bladder scan"], "Swelling can hide a testicular abnormality.")
            ]
          }),
          S(109, "Scrotal edema: differential", {
            why: "<p>CHF, lymphedema, hydrocele, allergic reaction, anasarca.</p>",
            q: [
              Q("Which is on the scrotal edema differential?", "Anasarca", ["Priapism", "Urethritis", "Spermatocele"], "Body-wide edema includes the scrotum.")
            ]
          }),
          S(110, "Scrotal edema: treatment", {
            why: "<p>Treat the <b>underlying cause</b> and <b>elevate the scrotum</b>.</p>",
            q: [
              Q("How is scrotal edema treated?", "Treat the underlying cause and elevate the scrotum", ["Emergent surgery", "Antibiotics for 3 months", "Manual detorsion"], "The swelling resolves as the cause is treated.")
            ]
          })
        ],
        review: [
          Q("Painless scrotal swelling in a baby that glows with a penlight. What is it?", "Hydrocele", ["Varicocele", "Spermatocele", "Testicular tumor"], "A transilluminating painless swelling is a hydrocele."),
          Q("Left-sided bag of worms that disappears lying down. What is it?", "Varicocele", ["Hydrocele", "Spermatocele", "Inguinal hernia"], "Dilated veins fill when upright and drain when lying."),
          Q("Soft round mass above and separate from the testis, over 2 cm. What is it?", "Spermatocele", ["Epididymal cyst", "Hydrocele", "Seminoma"], "Over 2 cm at the epididymal head is a spermatocele."),
          Q("Which of these four swellings decreases fertility?", "Varicocele", ["Spermatocele", "Scrotal edema", "Communicating hydrocele"], "Varicoceles decrease fertility; spermatoceles do not.")
        ]
      },

      /* ============================================================ LO 6 */
      {
        id: "lo6", label: "LO 6", title: "Hair tourniquet and zipper injury",
        objective: "Recall the clinical presentation and emergency treatment of hair tourniquet and zipper injury.",
        slides: [
          S(111, "Section: Hair tourniquet", {
            why: "<p>An inconsolable baby: undress him and look.</p>"
          }),
          S(112, "Hair tourniquet: pathophysiology", {
            why: "<p>A <b>hair or thread wrapped around the penis</b>, a <b>surgical emergency</b>: venous constriction → <b>edema</b> → <b>arterial compromise</b> → <b>autoamputation</b>. Most common in <b>young children</b>; <b>penile rings</b> can do the same.</p>",
            q: [
              Q("What is the sequence of injury in a penile hair tourniquet?", "Venous constriction, then edema, then arterial compromise and autoamputation", ["Infection, then abscess, then sepsis", "Arterial spasm, then priapism", "Urethral tear, then extravasation"], "The band first blocks veins, then arteries."),
              Q("Who most often gets a penile hair tourniquet?", "Young children", ["Elderly men", "Teen athletes", "Men with BPH"], "Loose hairs wrap around infants' penises.")
            ]
          }),
          S(113, "Picture: hair tourniquet", {
            pic: "<ul><li>Photo of a swollen, discolored penis distal to a thin constricting line.</li></ul>",
            why: "<p>The swelling sits <b>beyond a thin groove</b>; the hair itself is often buried and invisible.</p>"
          }),
          S(114, "Hair tourniquet: clinical features", {
            why: "<p><b>Inconsolable irritability</b> in a preverbal infant (or pain in an older child), <b>edema</b>, <b>discoloration</b>, rarely ischemia and necrosis.</p>",
            q: [
              Q("How does a hair tourniquet typically present in a 4-month-old?", "Inconsolable irritability", ["Painless swelling", "Fever and parotitis", "Urethral discharge"], "Preverbal infants can only cry."),
              Q("Which exam finding is expected with a penile hair tourniquet?", "Edema and discoloration beyond the band", ["A bag of worms", "A blue dot", "Crepitus"], "Blocked venous outflow causes swelling and color change.")
            ]
          }),
          S(115, "Hair tourniquet: clinical pearls", {
            why: "<p><b>Edema can hide the hair</b> and bury it under the skin; <b>pressure or cold packs</b> shrink the swelling so you can see it. <b>Always undress an inconsolable infant and check for a tourniquet.</b></p>",
            q: [
              Q("What should you always do with an inconsolable infant?", "Remove all clothing and check for a hair tourniquet", ["Give acetaminophen and discharge", "Order a head CT first", "Check a urine culture only"], "A hidden tourniquet is easy to miss."),
              Q("Swelling is hiding the hair in a tourniquet. What helps you see it?", "Pressure or cold packs to reduce the swelling", ["Warm soaks for a day", "Topical steroid", "Forced foreskin retraction"], "Less edema exposes the hair.")
            ]
          }),
          S(116, "Hair tourniquet: differential", {
            why: "<p>Trauma, insect bites or stings, allergic reaction, contact dermatitis, abscess, balanitis, paraphimosis.</p>",
            q: [
              Q("Which foreskin problem is on the hair tourniquet differential?", "Paraphimosis", ["Spermatocele", "Varicocele", "Hydrocele"], "Both form a constricting band with distal swelling.")
            ]
          }),
          S(117, "Hair tourniquet: ER treatment", {
            why: "<p><b>Urology consult</b>, and meanwhile <b>release the constriction immediately</b> (relieves pain, restores blood flow) without injuring what's underneath. A <b>depilatory (Nair)</b> can dissolve the hair but may burn.</p>",
            q: [
              Q("What is the immediate treatment of a hair tourniquet?", "Release the constriction right away", ["Wait for swelling to go down over days", "Antibiotics alone", "Circumcision"], "Releasing it restores circulation."),
              Q("Which product can dissolve a hair tourniquet?", "A depilatory such as Nair", ["Clotrimazole cream", "Betamethasone cream", "Bacitracin"], "Hair removal cream dissolves the hair, though it may burn."),
              Q("What must you avoid while cutting a hair tourniquet free?", "Injuring the underlying structures", ["Touching the hair", "Using light", "Calling urology"], "The hair is often buried deep near the urethra and vessels.")
            ]
          }),
          S(118, "Section: Zipper injuries", {
            why: "<p>Skin caught in a zipper: get the zipper apart, then make sure he can pee.</p>"
          }),
          S(119, "Zipper injury: pathophysiology", {
            why: "<p>Uncommon; usually the <b>penis</b>: <b>uncircumcised foreskin</b> or redundant ventral skin of a circumcised penis caught in the teeth as the zipper is <b>opened downward</b>. May be self-inflicted.</p>",
            q: [
              Q("What tissue is usually caught in a penile zipper injury?", "The foreskin", ["The scrotal testis", "The urethral meatus only", "The glans corpus"], "Loose foreskin catches in the zipper teeth.")
            ]
          }),
          S(120, "Pictures: penile zipper injuries", {
            pic: "<ul><li>Photos of foreskin caught in a zipper, the zipper's median bar being cut, and the freed skin.</li></ul>",
            why: "<p>Cutting the <b>median bar</b> (the slider's bridge) lets the zipper fall apart.</p>"
          }),
          S(121, "Zipper injury: clinical features", {
            why: "<p>Usually <b>children</b>: pain, edema, ecchymosis.</p>",
            q: [
              Q("Who usually gets penile zipper injuries?", "Children", ["Elderly men", "Men with BPH", "Newborn girls"], "The deck says they are usually seen in children.")
            ]
          }),
          S(122, "Zipper injury: clinical pearls", {
            why: "<p>One of the <b>most common genital injuries in boys</b>. After removal, make sure the <b>urethra is patent and the child can void</b>.</p>",
            q: [
              Q("What must you check after freeing a zipper injury?", "That the urethra is patent and the child can void", ["Testicular blood flow on Doppler", "Sperm count", "Serum PSA"], "Swelling or injury can block urine flow.")
            ]
          }),
          S(123, "Zipper injury: differential", {
            why: "<p>Trauma, <b>abuse</b>, self-inflicted injury, allergic reactions.</p>",
            q: [
              Q("Which possibility must be considered with a child's genital zipper injury?", "Abuse", ["Mumps", "Varicocele", "Torsion"], "Abuse is on the deck's differential.")
            ]
          }),
          S(124, "Zipper injury: ER treatment", {
            why: "<p>Free the skin with <b>minimal trauma and pain</b>: reach the <b>median bar</b> of the zipper (cutting it lets the zipper come apart). A <b>penile block</b> eases removal but may not be needed in a calm, cooperative child. Refer to urology.</p>",
            q: [
              Q("Which part of the zipper do you go after to free trapped skin?", "The median bar", ["The pull tab", "The fabric tape", "The bottom stop"], "Access to the median bar lets the zipper fall apart."),
              Q("When might a penile block be skipped for a zipper injury?", "When the child is cooperative and pain isn't getting worse", ["Never", "When the child is screaming", "When the urethra is torn"], "The deck says it may not be needed in a cooperative patient.")
            ]
          })
        ],
        review: [
          Q("A crying 3-month-old has a swollen, dusky penis with a thin groove. What is it and what's first?", "Hair tourniquet; release the constriction now", ["Paraphimosis; steroid cream", "Balanitis; clotrimazole", "Zipper injury; penile block"], "A groove with distal swelling in an infant is a hair tourniquet."),
          Q("What is the shared final check after both a hair tourniquet and a zipper injury?", "Circulation and the child's ability to void", ["Sperm count", "Serum creatinine", "Testicular Doppler"], "Both can injure the urethra or blood supply.")
        ]
      },

      /* ============================================================ LO 7 */
      {
        id: "lo7", label: "LO 7", title: "Penile fracture, urethral rupture and straddle injury",
        objective: "Compare and contrast the pathophysiology, clinical features, clinical pearls, and emergency treatment of a penile fracture, urethral rupture, and straddle injury.",
        slides: [
          S(125, "Section: Penile fracture", {
            why: "<p>A snap during sex: the surgeon fixes it.</p>"
          }),
          S(126, "Penile fracture: pathophysiology", {
            why: "<p>Usually during <b>intercourse or masturbation</b>: the erect penis stretches the fibers so they tear. It is a <b>tear of the tunica albuginea of the corpora cavernosa</b>, weakest <b>ventrally</b>.</p>",
            q: [
              Q("What tears in a penile fracture?", "The tunica albuginea of the corpora cavernosa", ["The urethra only", "The suspensory ligament", "The dorsal vein only"], "Penile fracture is a tunica albuginea rupture."),
              Q("When does a penile fracture most commonly occur?", "During sexual intercourse or masturbation", ["During sleep", "During urination", "When flaccid after a fall"], "The erect state stretches the tunica so it can tear."),
              Q("Where is the tunica albuginea weakest?", "The ventral portion", ["The dorsal portion", "The glans", "The base only"], "The deck says it is weakest ventrally.")
            ]
          }),
          S(127, "Pictures: penile fracture", {
            pic: "<ul><li>Cross-section drawing of the penis showing the corpora cavernosa wrapped in tunica albuginea, and a photo of a swollen, purple, bent penis (\"eggplant\" look).</li></ul>",
            why: "<p>The torn tunica lets blood spread under the skin, giving a swollen, bruised, bent penis.</p>"
          }),
          S(128, "Penile fracture: clinical features", {
            why: "<p>Trauma during sex, a <b>sudden \"snapping\" sound</b>, pain, deformity, change in sensation; the shaft is <b>swollen, ecchymotic and angulated</b> at the fracture site.</p>",
            q: [
              Q("What does the patient classically report with a penile fracture?", "A sudden snapping sound", ["A gradual ache over days", "A painless erection for 6 hours", "Blood in the ejaculate only"], "The tunica tears with an audible snap."),
              Q("What does the penis look like after a fracture?", "Swollen, bruised and angulated", ["Normal with a blue dot", "Rigid and pale", "Shrunken with discharge"], "Bleeding and the tear cause swelling and bending.")
            ]
          }),
          S(129, "Penile fracture: clinical pearls", {
            why: "<p>Patients may <b>make up or cut short their story</b>. <b>Penile implants</b> can break the same way.</p>",
            q: [
              Q("Why should you not rely fully on the history in a suspected penile fracture?", "Patients may concoct or truncate their stories", ["The history is always accurate", "Patients are usually unconscious", "History never matters in trauma"], "Embarrassment changes the story."),
              Q("Which device can be injured in the same way as a penile fracture?", "A penile implant", ["A Foley catheter", "A suprapubic tube", "A ureteral stent"], "Implants are subject to similar injury.")
            ]
          }),
          S(130, "Penile fracture: differential", {
            why: "<p>Penile trauma without fracture, <b>urethral injury</b>, Peyronie's disease, priapism, foreign bodies.</p>",
            q: [
              Q("Which injury must be considered alongside a penile fracture?", "Urethral injury", ["Varicocele", "Spermatocele", "Orchitis"], "A fracture can also tear the urethra.")
            ]
          }),
          S(131, "Penile fracture: ER treatment", {
            why: "<p><b>Clinical diagnosis</b>; imaging can show the tunica disruption. If he <b>can't urinate</b>, a <b>retrograde urethrogram</b> excludes urethral injury. Treatment: <b>emergent surgical repair by urology</b>.</p>",
            q: [
              Q("A man with a penile fracture can't urinate. Which test is next?", "Retrograde urethrogram", ["Foley placement", "Bladder scan only", "KOH swab"], "Inability to void raises concern for urethral injury."),
              Q("What is the treatment of a penile fracture?", "Emergent surgical repair by urology", ["Ice and NSAIDs at home", "Phenylephrine injection", "Observation for 2 weeks"], "The torn tunica must be repaired surgically."),
              Q("How is a penile fracture usually diagnosed?", "Clinically", ["Only by MRI", "Only by biopsy", "Only by semen analysis"], "The snap, swelling and deformity make the diagnosis.")
            ]
          }),
          S(132, "Section: Urethral rupture", {
            why: "<p>Blood at the meatus = no Foley.</p>"
          }),
          S(133, "Urethral rupture: pathophysiology", {
            why: "<p>From <b>blunt or penetrating trauma</b>. <b>Anterior</b> urethral injuries: <b>direct blows, straddle injuries, instrumentation</b> (or late local infection/sepsis). <b>Posterior</b> urethral injuries: <b>pelvic fractures</b> (MVAs, crush injuries).</p>",
            q: [
              Q("Which injury causes a posterior urethral rupture?", "Pelvic fracture", ["Straddle injury", "Instrumentation", "Zipper injury"], "Posterior urethral injuries come with pelvic fractures."),
              Q("Which mechanism causes an anterior urethral injury?", "A straddle injury", ["A pelvic fracture from a crush", "Testicular torsion", "Mumps"], "Direct blows, straddle injuries and instrumentation hit the anterior urethra.")
            ]
          }),
          S(134, "Picture: urethral rupture", {
            pic: "<ul><li>Photo of blood at the urethral meatus.</li></ul>",
            why: "<p>The classic picture: <b>blood at the meatus</b>.</p>"
          }),
          S(135, "Urethral rupture: clinical features", {
            why: "<p><b>Blood at the urethral meatus</b>, <b>can't void</b> (especially posterior), perineal bruising. Posterior: a <b>boggy, \"free-floating\" (high-riding) prostate that can't be felt</b> because a retroperitoneal hematoma lies between rectum and prostate.</p>",
            q: [
              Q("What is the classic sign of urethral rupture?", "Blood at the urethral meatus", ["A blue dot", "A bag of worms", "A horizontal testis"], "Bleeding from the meatus signals a torn urethra."),
              Q("What does the rectal exam show in a posterior urethral injury?", "A boggy, free-floating prostate that can't be palpated", ["A hard nodular prostate", "A tender small prostate", "A normal prostate"], "A hematoma separates the prostate from the rectum.")
            ]
          }),
          S(136, "Urethral rupture: clinical pearls", {
            why: "<p><b>Foley catheters are contraindicated in suspected urethral injury until a retrograde urethrogram is done.</b> Anterior tears can swell the scrotum; posterior injuries often come with <b>intra-abdominal injury</b>.</p>",
            q: [
              Q("A trauma patient has blood at the meatus. What must NOT happen before a retrograde urethrogram?", "Foley catheter placement", ["Pelvic X-ray", "Calling urology", "Pain control"], "A Foley can turn a partial tear into a complete one."),
              Q("Posterior urethral injuries are frequently associated with what?", "Intra-abdominal injury", ["Mumps", "Phimosis", "Varicocele"], "The force that breaks the pelvis injures abdominal organs too.")
            ]
          }),
          S(137, "Urethral rupture: differential", {
            why: "<p>Bladder rupture, kidney rupture, penile fracture, urethritis.</p>",
            q: [
              Q("Which injury is on the urethral rupture differential?", "Bladder rupture", ["Varicocele", "Spermatocele", "Balanitis"], "Pelvic trauma can rupture the bladder too.")
            ]
          }),
          S(138, "Urethral rupture: ER treatment", {
            why: "<p><b>Consult urology and trauma.</b> <b>Retrograde urethrogram first</b>; drain the bladder with a <b>suprapubic catheter, not a Foley</b>.</p>",
            q: [
              Q("What is the first test in suspected urethral rupture?", "Retrograde urethrogram", ["Foley catheter trial", "Scrotal ultrasound", "Urine culture"], "RUG shows whether the urethra is torn."),
              Q("How is the bladder drained when the urethra is ruptured?", "Suprapubic catheter", ["Foley catheter", "Condom catheter", "Coudé catheter blindly"], "A suprapubic tube bypasses the torn urethra.")
            ]
          }),
          S(139, "Section: Straddle injuries", {
            why: "<p>A fall onto a bar: think perineum, urethra and pelvis.</p>"
          }),
          S(140, "Straddle injury: pathophysiology", {
            why: "<p><b>Blunt trauma</b>: <b>bicycles, playground equipment, a toilet seat</b>.</p>",
            q: [
              Q("Which is a typical mechanism of a straddle injury?", "Falling onto a bicycle bar", ["A pelvic crush injury in a car", "Sexual intercourse", "A zipper"], "Bicycles, playground equipment and toilet seats are listed.")
            ]
          }),
          S(141, "Pictures: straddle injuries", {
            pic: "<ul><li>Photos of perineal bruising, swelling and hematoma after straddle injuries.</li></ul>",
            why: "<p>Bruising and hematoma of the perineum or scrotum.</p>"
          }),
          S(142, "Straddle injury: clinical features", {
            why: "<p>Pain, edema, ecchymosis and <b>hematoma of the perineum or scrotum</b>; swelling can cause <b>dysuria and urinary retention</b>; the scrotum can be contused or crushed.</p>",
            q: [
              Q("Why can a straddle injury cause urinary retention?", "Perineal swelling compresses the urethra", ["It causes a kidney stone", "It twists the testis", "It inflames the prostate"], "Swelling can block urine flow.")
            ]
          }),
          S(143, "Straddle injury: clinical pearls", {
            why: "<p><b>Perineal lacerations can hide under swelling</b> without a careful exam. Get <b>pelvic X-rays</b> for perineal injuries.</p>",
            q: [
              Q("Which imaging should be obtained in a perineal straddle injury?", "Pelvic radiographs", ["Head CT", "Echocardiogram", "Scrotal Doppler only"], "Pelvic films look for fractures."),
              Q("Why examine a swollen perineum carefully after a straddle injury?", "Lacerations can be hidden by the swelling", ["To feel for a blue dot", "To check the cremasteric reflex", "To look for a bag of worms"], "Swelling can obscure a laceration.")
            ]
          }),
          S(144, "Straddle injury: differential", {
            why: "<p>Bladder rupture, kidney rupture, penile fracture, <b>urethral rupture</b>.</p>",
            q: [
              Q("Which injury must be excluded after a straddle injury?", "Urethral rupture", ["Varicocele", "Hydrocele", "Prostatitis"], "Straddle injuries are a cause of anterior urethral injury.")
            ]
          }),
          S(145, "Straddle injury: treatment", {
            why: "<p><b>Cold packs, elevation, rest, analgesics</b>; <b>catheterization if he can't void</b> (after urethral injury is excluded).</p>",
            q: [
              Q("What is the treatment of an uncomplicated straddle injury?", "Cold packs, elevation, rest and analgesics", ["Emergent surgery", "IV antibiotics", "Retrograde urethrogram in every case"], "Most straddle injuries are managed conservatively."),
              Q("A child with a straddle injury can't void. What does the deck list?", "Catheterization", ["Phenylephrine injection", "Discharge home", "Hyperbaric oxygen"], "Catheterize if unable to void.")
            ]
          })
        ],
        review: [
          Q("Snap during sex, swollen bent purple penis. Treatment?", "Emergent surgical repair", ["Ice and rest", "Aspiration with phenylephrine", "Foley and discharge"], "Penile fracture needs urologic repair."),
          Q("Pelvic fracture, blood at the meatus, high-riding prostate. Next step?", "Retrograde urethrogram, then suprapubic catheter", ["Foley catheter", "Coudé catheter", "Scrotal ultrasound"], "Posterior urethral rupture: RUG first, no Foley."),
          Q("Girl fell on a bike bar: vulvar bruising and swelling, voiding fine. Plan?", "Cold packs, elevation, rest and analgesics after a careful exam", ["Suprapubic tube", "Emergent surgery", "IV antibiotics"], "Uncomplicated straddle injuries are treated conservatively.")
        ]
      },

      /* ============================================================ LO 8 */
      {
        id: "lo8", label: "LO 8", title: "Priapism and hematospermia",
        objective: "Recall the clinical presentation and emergency treatment of priapism and hematospermia.",
        slides: [
          S(146, "Section: Priapism", {
            why: "<p>An erection that won't stop: a urologic emergency.</p>"
          }),
          S(147, "Priapism: pathophysiology and causes", {
            why: "<p>An erection lasting <b>4 hours or more</b>, <b>not from sexual desire</b>. The <b>corpora cavernosa</b> are engorged (sometimes glans and corpus spongiosum too). Causes: <b>trauma</b> (spinal cord injury, urologic procedures), <b>ED therapies</b>, <b>sickle cell disease</b>, <b>leukemia</b>, other medications.</p>",
            q: [
              Q("How long must an erection last to be priapism?", "At least 4 hours", ["At least 30 minutes", "At least 24 hours", "At least 1 week"], "The deck defines priapism as 4 hours or more."),
              Q("Which blood disorder is a classic cause of priapism?", "Sickle cell disease", ["Hemophilia A", "Iron deficiency anemia", "Polycythemia from altitude"], "Sickled cells sludge in the corpora."),
              Q("Which structures are engorged in priapism?", "The corpora cavernosa", ["The epididymis", "The pampiniform plexus", "The tunica vaginalis"], "Priapism is engorgement of the corpora cavernosa.")
            ]
          }),
          S(148, "Picture: priapism", {
            pic: "<ul><li>Drawings of the penis and its cross-section showing the corpora cavernosa engorged with blood (flaccid vs erect).</li></ul>",
            why: "<p>The two corpora cavernosa fill and stay filled.</p>"
          }),
          S(149, "Priapism: clinical features", {
            why: "<p>A <b>persistent, painful erection</b>. Get a detailed history: <b>medications, sickle cell, leukemia, procedures, trauma, infection, drug use</b>. Patients often come <b>hours to days</b> after it starts.</p>",
            q: [
              Q("What history matters most in priapism?", "Medications, sickle cell disease, leukemia, procedures, trauma and drugs", ["Mumps exposure", "Recent bicycle ride only", "Family history of varicocele"], "The cause guides treatment and prevention.")
            ]
          }),
          S(150, "Priapism: clinical pearls", {
            why: "<p><b>Impotence is a frequent complication</b>, whatever the duration or treatment success. <b>Urinary retention</b> often comes with it.</p>",
            q: [
              Q("What is a frequent long-term complication of priapism?", "Impotence", ["Infertility from varicocele", "Hydrocele", "Kidney stones"], "Prolonged engorgement damages erectile tissue."),
              Q("Which urinary problem often accompanies priapism?", "Urinary retention", ["Urinary incontinence", "Hematuria from stones", "Polyuria"], "The deck notes retention often comes with it.")
            ]
          }),
          S(151, "Priapism: differential", {
            why: "<p>Penile fracture, urethral rupture, urinary retention.</p>",
            q: [
              Q("Which is on the priapism differential?", "Penile fracture", ["Hydrocele", "Orchitis", "Phimosis in a toddler"], "A swollen painful penis can be a fracture.")
            ]
          }),
          S(152, "Priapism: ER treatment", {
            why: "<p><b>Consult urology</b>. <b>Ice packs</b> (often fail). <b>Aspirate the corpus cavernosum and inject an alpha agonist</b>: <b>terbutaline, pseudoephedrine, phenylephrine or epinephrine</b> (they constrict the vessels so blood drains). <b>Shunt surgery</b> if these fail.</p>",
            q: [
              Q("What is the key ER procedure for priapism?", "Aspiration of the corpus cavernosum with alpha agonist injection", ["Manual detorsion", "Retrograde urethrogram", "Incision of the foreskin band"], "Draining blood and constricting vessels ends the erection."),
              Q("Which drug is injected for priapism?", "Phenylephrine", ["Sildenafil", "Alprostadil", "Ceftriaxone"], "An alpha agonist constricts the vessels."),
              Q("What is done if aspiration and alpha agonists fail for priapism?", "Shunt surgery", ["Ice packs alone", "Discharge home", "Circumcision"], "A surgical shunt drains the trapped blood."),
              Q("How well do ice packs work for priapism?", "They are frequently unsuccessful", ["They always work", "They are contraindicated", "They cure sickle cell priapism"], "The deck says ice is often unsuccessful.")
            ]
          }),
          S(153, "Section: Hematospermia", {
            why: "<p>Scary for the patient, usually benign.</p>"
          }),
          S(154, "Hematospermia: pathophysiology", {
            why: "<p><b>Blood in the ejaculate</b> (gross or blood-tinged). Causes anxiety. <b>Most often from urethral trauma during sex</b>; also recent <b>urologic procedures, STIs, or cancer</b>.</p>",
            q: [
              Q("What is the most common cause of hematospermia?", "Trauma to the urethra during sexual intercourse", ["Prostate cancer", "Sickle cell disease", "Testicular torsion"], "Minor urethral trauma is the usual cause."),
              Q("What is hematospermia?", "Blood in the ejaculate", ["Blood in the urine", "Blood at the meatus after trauma", "Bruising of the scrotum"], "Hemato = blood, sperm = ejaculate.")
            ]
          }),
          S(155, "Picture: hematospermia", {
            pic: "<ul><li>Microscope-style image of many red blood cells.</li></ul>",
            why: "<p>Red cells in the semen.</p>"
          }),
          S(156, "Hematospermia: clinical features", {
            why: "<p>Ask about <b>recent procedures, cancer, and anticoagulants</b>. Bloody ejaculate, maybe dysuria or urethral discharge (infection).</p>",
            q: [
              Q("Which medication history matters in hematospermia?", "Anticoagulant use", ["Inhaled steroids", "Antihistamines", "Statins"], "Anticoagulants make bleeding more likely.")
            ]
          }),
          S(157, "Hematospermia: clinical pearls", {
            why: "<p>Most men come in after the <b>second episode</b>. <b>Persistent episodes → thorough evaluation for cancer, especially prostate cancer.</b></p>",
            q: [
              Q("A man has had blood in his semen repeatedly for months. What evaluation is needed?", "A thorough evaluation for cancer, especially prostate", ["Reassurance only", "Testicular detorsion", "Hair tourniquet check"], "Persistent hematospermia needs a cancer work-up."),
              Q("When do most men seek care for hematospermia?", "After the second episode", ["After the first drop always", "Never", "After ten episodes"], "The deck says most come after the second episode.")
            ]
          }),
          S(158, "Hematospermia: differential", {
            why: "<p>Penile fracture, urethral rupture, urethritis, UTI, STI, <b>prostate cancer</b>.</p>",
            q: [
              Q("Which cancer is on the hematospermia differential?", "Prostate cancer", ["Kidney cancer", "Testicular seminoma only", "Penile melanoma"], "Prostate cancer can cause blood in the semen.")
            ]
          }),
          S(159, "Hematospermia: ER work-up and treatment", {
            why: "<p><b>UA and culture</b>, <b>STI panel</b>. Generally <b>benign</b>: treat any infection and <b>refer to urology</b> (semen analysis, cystoscopy, contrast studies, transrectal ultrasound, biopsies).</p>",
            q: [
              Q("Which ER tests are ordered for hematospermia?", "Urinalysis, urine culture and an STI panel", ["CT head and lumbar puncture", "Retrograde urethrogram only", "Scrotal Doppler only"], "The work-up looks for infection."),
              Q("How is hematospermia generally viewed?", "As a benign condition, with urology referral", ["As a surgical emergency", "As a sign of torsion", "As always cancer"], "Treat infection and refer for further work-up.")
            ]
          })
        ],
        review: [
          Q("Man with sickle cell disease, painful erection for 6 hours. ER treatment?", "Urology consult and aspiration with an alpha agonist injection", ["Sildenafil", "Ice and discharge", "Circumcision"], "Priapism is drained and treated with an alpha agonist."),
          Q("Healthy 30-year-old, one episode of blood-tinged semen after vigorous sex, normal UA. Plan?", "Reassure, treat any infection and refer to urology", ["Emergent cystoscopy", "Admit for transfusion", "Start anticoagulation"], "Hematospermia is usually benign.")
        ]
      },

      /* ============================================================ LO 9 */
      {
        id: "lo9", label: "LO 9", title: "Acute urinary retention",
        objective: "Recall the most common cause and broad categorical causes, clinical features, clinical pearls, and emergency treatment of acute urinary retention.",
        slides: [
          S(160, "Section: Acute urinary retention", {
            why: "<p>Can't pee and it hurts: drain first, then find out why.</p>"
          }),
          S(161, "Retention: pathophysiology", {
            why: "<p><b>Sudden inability to pass urine</b>, a common and <b>painful</b> emergency, <b>most common in elderly men with BPH</b>.</p>",
            q: [
              Q("What is the most common cause of acute urinary retention?", "Benign prostatic hypertrophy (BPH)", ["Multiple sclerosis", "Anxiety", "Kidney stones"], "Prostatic enlargement is the top cause."),
              Q("Who most commonly gets acute urinary retention?", "Elderly men with BPH", ["Young women", "Newborn girls", "Teen athletes"], "Age-related prostate growth narrows the outlet.")
            ]
          }),
          S(162, "Picture: urinary retention", {
            pic: "<ul><li>Two drawings: normal flow through a normal prostate, and restricted flow through an enlarged prostate squeezing the urethra (bladder, urethra, pelvic floor muscles labeled).</li></ul>",
            why: "<p>An enlarged prostate squeezes the urethra so the bladder can't empty.</p>"
          }),
          S(163, "Retention: causes", {
            why: "<p>Broad categories: <b>Obstructive</b> (prostate hypertrophy most common, stricture, bladder stones, urethral foreign body, clots after prostate/bladder surgery, extra-urinary: pelvic or rectal abscess, <b>fecal impaction</b>, pelvic mass, AAA); <b>Operative</b> (<b>epidural anesthesia</b>); <b>Neurogenic</b> (MS, <b>cauda equina</b>, spinal cancer, Parkinson's); <b>Traumatic</b> (urethral rupture, spinal cord or bladder injury); <b>Psychogenic</b> (anxiety); <b>Infection</b> (cystitis, HSV, abscess); <b>Childhood</b> (<b>posterior urethral valves</b>, urethral atresia); <b>Pharmacologic</b>.</p>",
            q: [
              Q("Which category does fecal impaction fall into as a cause of retention?", "Obstructive (extra-urinary)", ["Neurogenic", "Psychogenic", "Pharmacologic"], "Stool in the rectum compresses the outlet from outside."),
              Q("Cauda equina syndrome causes urinary retention by which mechanism?", "Neurogenic", ["Obstructive", "Infectious", "Psychogenic"], "Nerve injury stops the bladder from emptying."),
              Q("Which is a childhood cause of urinary retention?", "Posterior urethral valves", ["BPH", "Epidural anesthesia", "Prostatitis"], "Congenital valves block the urethra in boys."),
              Q("Retention after surgery with an epidural falls into which category?", "Operative", ["Traumatic", "Childhood", "Infection"], "The deck lists epidural anesthesia as operative.")
            ]
          }),
          S(164, "Retention: pharmacologic causes", {
            why: "<p><b>Alpha agonists</b> (ephedrine, <b>pseudoephedrine</b>, phenylephrine) tighten the bladder neck; <b>beta agonists</b> (isoproterenol, metaproterenol, terbutaline) relax the detrusor; plus <b>antidepressants, antiarrhythmics, anticholinergics</b>, Parkinson's drugs, anticoagulants (clots), hormonal agents, <b>antipsychotics, antihistamines</b>, antihypertensives, muscle relaxants and <b>ecstasy</b>.</p>",
            q: [
              Q("A man with BPH takes a cold medicine and can't urinate. Which drug is the likely culprit?", "Pseudoephedrine", ["Acetaminophen", "Guaifenesin", "Saline nasal spray"], "Alpha agonists tighten the bladder neck."),
              Q("Which drug class is a classic cause of urinary retention?", "Anticholinergics", ["Loop diuretics", "PPIs", "Statins"], "Anticholinergics weaken detrusor contraction."),
              Q("Why do alpha agonists cause retention?", "They tighten the smooth muscle of the bladder neck and prostate", ["They make more urine", "They cause stones", "They relax the urethra"], "Alpha stimulation contracts the outlet.")
            ]
          }),
          S(165, "Retention: clinical features", {
            why: "<p>Can't pass urine, <b>agitated and writhing in pain</b>, lower abdominal or suprapubic pain, and in the elderly a <b>change in mental status</b>. History and exam point to the cause.</p>",
            q: [
              Q("How might acute urinary retention present in an elderly patient?", "A change in mental status", ["A blue dot", "A painless bag of worms", "Bloody ejaculate"], "Confusion can be the main sign in the elderly."),
              Q("How does a patient with acute retention look?", "Agitated and writhing in pain", ["Calm and painless", "Sleeping comfortably", "Unable to feel the abdomen"], "A distended bladder is very painful.")
            ]
          }),
          S(166, "Retention: clinical pearls", {
            why: "<p><b>Chronic retention is typically painless; acute retention is painful.</b> <b>Relieve the pain with a catheter first</b>, then take the detailed history and exam.</p>",
            q: [
              Q("What separates acute from chronic urinary retention?", "Acute is painful; chronic is typically painless", ["Acute is painless; chronic is painful", "Both are always painless", "Only chronic has a full bladder"], "Sudden distention hurts; slow distention doesn't."),
              Q("What comes first in acute urinary retention: the detailed history or the catheter?", "The catheter, then the history and exam", ["The full history first", "Imaging first", "Urology appointment first"], "Relieve the discomfort, then find the cause.")
            ]
          }),
          S(167, "Retention: differential", {
            why: "<p>BPH, UTI, STI, testicular torsion, urethritis.</p>",
            q: [
              Q("Which is on the acute retention differential?", "UTI", ["Varicocele", "Spermatocele", "Hydrocele"], "Infection can cause or mimic retention.")
            ]
          }),
          S(168, "Retention: ER treatment and disposition", {
            why: "<p><b>Bladder scan: 300 mL or more</b> confirms retention. <b>Prompt urinary catheter</b>, discharge with a <b>leg bag</b>, teach catheter care, <b>urology in 3-7 days</b> for removal. After it's in: <b>UA and culture</b>, and a <b>BMP</b> for electrolytes or renal insufficiency.</p>",
            q: [
              Q("What bladder scan volume supports urinary retention in the deck?", "300 mL or more", ["50 mL or more", "100 mL or more", "1000 mL or more only"], "The deck uses 300 mL or more."),
              Q("What is the ER treatment of acute urinary retention?", "Prompt urinary catheter placement", ["Oral fluids and observation", "Phenylephrine injection", "Emergent cystectomy"], "Draining the bladder relieves the emergency."),
              Q("Why order a BMP after catheterizing acute retention?", "To look for electrolyte problems or renal insufficiency", ["To check sperm count", "To find a hernia", "To measure PSA"], "Back pressure can injure the kidneys."),
              Q("When does the patient follow up with urology after discharge with a catheter?", "In 3-7 days, for catheter removal", ["In 6 months", "Never", "Same day only"], "The deck says urology in 3-7 days.")
            ]
          }),
          S(169, "Picture: urethral Foley catheter", {
            pic: "<ul><li>Labeled Foley: size (French scale and millimeters), balloon, bladder opening, urine drainage port, balloon port (volume of fluid recommended to inflate the balloon marked).</li></ul>",
            why: "<p>The balloon holds the catheter in the bladder; the balloon port is marked with its inflation volume.</p>",
            q: [
              Q("What keeps a Foley catheter in the bladder?", "An inflated balloon", ["A stitch", "Adhesive glue", "A coiled tip"], "The balloon sits at the bladder neck.")
            ]
          }),
          S(170, "Picture: 3-way Foley catheter", {
            pic: "<ul><li>Photo of a 3-way Foley catheter with three ports.</li></ul>",
            why: "<p>The third port allows <b>bladder irrigation</b> (for example clots after prostate or bladder surgery causing retention).</p>",
            q: [
              Q("What does the third port of a 3-way Foley allow?", "Bladder irrigation", ["Blood pressure measurement", "Sperm collection", "Drug injection into the corpora"], "Irrigation flushes clots that cause obstruction.")
            ]
          }),
          S(171, "Picture: suprapubic catheter", {
            pic: "<ul><li>Drawing of a catheter passed through the lower abdominal wall above the symphysis pubis into the bladder, draining to a collection bag.</li></ul>",
            why: "<p>A suprapubic catheter <b>bypasses the urethra</b> (for example after urethral rupture).</p>",
            q: [
              Q("When is a suprapubic catheter chosen over a urethral Foley?", "When the urethra is injured", ["For every case of retention", "For a hydrocele", "For epididymitis"], "It bypasses a torn urethra.")
            ]
          })
        ],
        review: [
          Q("80-year-old with BPH, confused, suprapubic fullness, bladder scan 900 mL. First step?", "Place a urinary catheter", ["CT head", "Start tamsulosin and wait", "Psychiatry consult"], "Drain the bladder first, then look for the cause."),
          Q("A man develops retention after starting an antihistamine for allergies. What is the category of cause?", "Pharmacologic", ["Neurogenic", "Traumatic", "Childhood"], "Antihistamines have anticholinergic effects."),
          Q("Which disposition fits most patients after catheterization for acute retention?", "Home with a leg bag and urology follow-up in 3-7 days", ["Admit to ICU", "Remove the catheter before discharge always", "No follow-up"], "Most go home with the catheter and see urology.")
        ]
      },

      /* ============================================================ LO 10 */
      {
        id: "lo10", label: "LO 10", title: "GU foreign bodies",
        objective: "Recall the complications and emergency treatment associated with the various genitourinary foreign bodies.",
        slides: [
          S(172, "Section: GU foreign bodies", {
            why: "<p>Piercings, rings and objects in the urethra.</p>"
          }),
          S(173, "Foreign bodies: overview", {
            why: "<p>Any foreign body in or around the genitals or urinary tract. Patients <b>delay care from embarrassment</b> until it's symptomatic. <b>Three categories: genital piercings, constrictive devices, urethral foreign bodies.</b></p>",
            q: [
              Q("What are the three categories of GU foreign bodies?", "Genital piercings, constrictive devices and urethral foreign bodies", ["Stones, stents and catheters", "Hernias, cysts and tumors", "Pills, powders and creams"], "The deck lists these three."),
              Q("Why do patients with GU foreign bodies often come in late?", "Embarrassment", ["They have no symptoms ever", "They are always unconscious", "Clinics refuse them"], "Delay until symptoms force them in is common.")
            ]
          }),
          S(174, "Genital piercings", {
            why: "<p>Done for fashion, culture or sexual practice. Features: edema, bleeding, erythema, pain, dysuria, rash. <b>Complications: infection</b> (UTI, cellulitis, abscess, <b>hepatitis B, C, D</b>, sepsis), <b>urethral rupture</b>, skin tear, contact dermatitis, <b>paraphimosis</b>. Treatment: <b>remove it and treat the infection</b>.</p>",
            q: [
              Q("Which bloodborne infections are listed as complications of genital piercings?", "Hepatitis B, C and D", ["Mumps", "Malaria", "Tetanus only"], "Unsterile piercing can transmit hepatitis."),
              Q("Which foreskin emergency can a genital piercing cause?", "Paraphimosis", ["Phimosis in infancy", "Varicocele", "Hydrocele"], "Swelling around a piercing can trap the foreskin."),
              Q("What is the treatment of an infected genital piercing?", "Remove it and treat the infection", ["Leave it and watch", "Circumcision", "Orchiopexy"], "The deck lists removal plus treating infection.")
            ]
          }),
          S(175, "Constrictive devices", {
            why: "<p>Sexual experimentation or intoxication. Features: edema, pain, bleeding, ecchymosis, ulceration, <b>priapism</b>. <b>Complications: vascular compromise</b> (skin ulceration, <b>tissue necrosis</b>), decreased sensation, <b>urinary retention</b>. Treatment: <b>removal and urology consult</b>.</p>",
            q: [
              Q("What is the main complication of a penile constriction ring?", "Vascular compromise with tissue necrosis", ["Hepatitis", "Kidney stones", "Varicocele"], "A tight ring cuts off blood flow."),
              Q("Which erectile complication can a constrictive device cause?", "Priapism", ["Peyronie's disease", "Hematospermia", "Phimosis"], "The ring traps blood in the penis."),
              Q("What is the treatment for a stuck penile ring?", "Removal and urology consult", ["Oral antibiotics only", "Ice packs and discharge", "Topical steroid"], "Removal restores blood flow.")
            ]
          }),
          S(176, "Urethral foreign bodies", {
            why: "<p>Psychogenic, sexual experimentation, intoxication. Features: bleeding, pain, dysuria, retention. <b>Complications: UTIs, urethral rupture, urinary retention.</b> Treatment: <b>X-rays</b>, UA and culture, <b>antibiotics</b>, urology for <b>endoscopic removal</b>, <b>retrograde urethrogram</b> to check for rupture, and <b>psychiatric referral</b>.</p>",
            q: [
              Q("How is a urethral foreign body usually removed?", "Endoscopically by urology", ["By pulling it out blindly in triage", "By surgery on the kidney", "It always passes on its own"], "Endoscopic removal limits urethral damage."),
              Q("After removing a urethral foreign body, which test checks for rupture?", "Retrograde urethrogram", ["Scrotal ultrasound", "KOH swab", "Semen analysis"], "RUG shows a urethral tear."),
              Q("Which referral may be part of managing a urethral foreign body?", "Psychiatric referral", ["Cardiology", "Orthopedics", "Dermatology"], "Psychogenic causes are listed."),
              Q("Which complication is listed for urethral foreign bodies?", "Urethral rupture", ["Testicular torsion", "Hydrocele", "Varicocele"], "Objects can tear the urethra.")
            ]
          })
        ],
        review: [
          Q("Man with a metal ring stuck on his penis for 8 hours, dusky swollen skin. Plan?", "Remove the ring now and consult urology", ["Ice and recheck tomorrow", "Antibiotics only", "Retrograde urethrogram only"], "Constrictive devices cause vascular compromise and need removal."),
          Q("Which complication is shared by all three GU foreign body categories?", "Infection or urethral damage leading to urinary problems", ["Testicular torsion", "Hydrocele", "Hernia"], "Piercings and urethral objects can rupture the urethra; rings cause retention.")
        ]
      },

      /* ============================================================ LO 11 */
      {
        id: "lo11", label: "LO 11", title: "Inguinal hernias",
        objective: "Compare and contrast the pathophysiology of inguinal hernias and recall the clinical features and emergency treatment of inguinal hernias.",
        slides: [
          S(177, "Section: GU hernias", {
            why: "<p>Reducible = elective; incarcerated or strangulated = emergency.</p>"
          }),
          S(178, "Hernias: pathophysiology", {
            why: "<p>A <b>protrusion of an organ through the wall that normally contains it</b>. Classified by <b>anatomic location</b> and <b>status</b>.</p>",
            q: [
              Q("What is a hernia?", "Protrusion of an organ through the wall that normally contains it", ["A fluid collection around the testis", "A dilated vein", "An infected gland"], "That is the deck's definition."),
              Q("Hernias are classified by which two features?", "Anatomic location and status", ["Color and size", "Age and sex only", "Pain and fever"], "Location (inguinal, ventral...) and status (reducible, incarcerated, strangulated).")
            ]
          }),
          S(179, "Hernia classifications", {
            why: "<p><b>Location</b>: <b>inguinal</b> (most: direct, indirect, femoral), ventral, incisional (post-op), umbilical (congenital). <b>Status</b>: <b>reducible</b> (soft, pushes back), <b>incarcerated</b> (firm, painful, won't reduce: <b>surgical emergency</b>), <b>strangulated</b> (incarceration + impaired blood flow: <b>bowel obstruction, toxic appearance</b>: <b>surgical emergency</b>).</p>",
            q: [
              Q("What is an incarcerated hernia?", "A firm, painful hernia that can't be reduced", ["A soft hernia that pushes back easily", "A hernia after surgery", "A hernia present since birth"], "Incarcerated means stuck."),
              Q("What turns an incarcerated hernia into a strangulated one?", "Impaired blood flow to the trapped tissue", ["Reducing it", "A cough", "Wearing a truss"], "Strangulation is incarceration plus ischemia."),
              Q("Which hernia status is NOT a surgical emergency?", "Reducible", ["Incarcerated", "Strangulated", "Strangulated with obstruction"], "Reducible hernias can have planned surgery.")
            ]
          }),
          S(180, "Inguinal hernias: anatomy", {
            html: "<ul><li>Drawing of the right and left groin showing the inguinal canal, internal and external inguinal rings, inguinal ligament, femoral artery and vein, and three labeled paths: course and presentation of a femoral hernia (below the ligament), a direct inguinal hernia, and an indirect inguinal hernia (down the canal into the scrotum).</li></ul>",
            why: "<p>The <b>inguinal ligament</b> is the dividing line: direct and indirect hernias are <b>above</b> it, femoral hernias are <b>below</b> it.</p>",
            q: [
              Q("Which landmark separates femoral hernias from inguinal hernias?", "The inguinal ligament", ["The umbilicus", "The pubic symphysis", "The iliac crest"], "Femoral hernias lie below the inguinal ligament.")
            ]
          }),
          S(181, "Direct inguinal hernias", {
            why: "<p><b>Men over 40</b>. Above the inguinal ligament near the <b>external</b> ring, <b>rarely into the scrotum</b>. It <b>bulges forward</b>, so it is <b>not felt from within the canal</b>; you may feel it with the <b>side of the finger</b>.</p>",
            q: [
              Q("Who typically gets a direct inguinal hernia?", "Men over 40", ["Newborns", "Women more than men", "Teens only"], "Direct hernias come from a weakened floor with age."),
              Q("On exam, where is a direct hernia felt?", "Against the side of the finger, bulging forward", ["At the fingertip down the canal", "Below the inguinal ligament", "In the scrotum"], "Direct hernias push straight out through the floor."),
              Q("Does a direct inguinal hernia usually go into the scrotum?", "Rarely", ["Always", "Usually", "Only in women"], "It bulges anteriorly rather than down the canal.")
            ]
          }),
          S(182, "Indirect inguinal hernias", {
            why: "<p>The <b>most common inguinal hernia</b>, <b>all ages</b>. Above the ligament near the <b>internal</b> ring, <b>often into the scrotum</b>; it <b>comes down the canal and touches the fingertip</b>.</p>",
            q: [
              Q("Which is the most common inguinal hernia?", "Indirect", ["Direct", "Femoral", "Umbilical"], "Indirect hernias are the most common."),
              Q("On exam, where does an indirect hernia touch the examining finger?", "The fingertip, coming down the canal", ["The side of the finger", "Nowhere, the canal is empty", "Only below the ligament"], "It travels down the inguinal canal."),
              Q("Near which ring does an indirect hernia start?", "The internal inguinal ring", ["The external inguinal ring", "The femoral ring", "The umbilical ring"], "Indirect hernias enter at the internal ring.")
            ]
          }),
          S(183, "Femoral hernias", {
            why: "<p><b>Least common</b>, <b>women more than men</b>, <b>below the inguinal ligament</b>, <b>never into the scrotum</b>; the <b>inguinal canal is empty</b> on exam.</p>",
            q: [
              Q("Which hernia is more common in women than men?", "Femoral", ["Direct", "Indirect", "None of them"], "Femoral hernias are women > men."),
              Q("Where is a femoral hernia found?", "Below the inguinal ligament", ["Above the ligament at the internal ring", "In the scrotum", "At the umbilicus"], "Femoral hernias are under the ligament."),
              Q("What does the inguinal canal exam show with a femoral hernia?", "An empty canal", ["A bulge at the fingertip", "A bulge at the side of the finger", "A bag of worms"], "The hernia is below the canal.")
            ]
          }),
          S(184, "Inguinal hernias: picture review", {
            html: "<ul><li>The same groin drawing as before: indirect inguinal hernia coursing down the canal toward the scrotum, direct inguinal hernia bulging through the floor near the external ring, and femoral hernia below the inguinal ligament next to the femoral vessels.</li></ul>",
            why: "<p>Indirect: <b>down the canal</b>. Direct: <b>straight out</b>. Femoral: <b>below the ligament</b>.</p>",
            q: [
              Q("Which hernia most often courses into the scrotum?", "Indirect inguinal", ["Direct inguinal", "Femoral", "Umbilical"], "Indirect hernias follow the canal into the scrotum.")
            ]
          }),
          S(185, "Hernias: clinical features", {
            why: "<p>From <b>groin heaviness or dull discomfort</b> (reducible) to <b>severe groin pain</b> (incarcerated or strangulated). Worse with <b>increased intra-abdominal pressure</b>. Strangulation brings <b>bowel obstruction symptoms</b>: nausea, vomiting, systemic illness.</p>",
            q: [
              Q("What makes a hernia bulge and ache more?", "Increased intra-abdominal pressure", ["Lying flat", "Cold weather", "Urinating"], "Coughing and straining push contents out."),
              Q("Groin hernia with vomiting, distension and a toxic look suggests what?", "Strangulation with bowel obstruction", ["A reducible hernia", "A hydrocele", "A varicocele"], "Strangulated hernias cause obstruction and systemic symptoms.")
            ]
          }),
          S(186, "Hernias: differential", {
            why: "<p>Lymphoma (nodes), hydrocele, varicocele, <b>femoral aneurysm</b>.</p>",
            q: [
              Q("Which vascular condition is on the groin hernia differential?", "Femoral aneurysm", ["Varicose veins of the leg", "DVT", "Raynaud's"], "A pulsatile groin mass can be an aneurysm.")
            ]
          }),
          S(187, "Hernias: ER treatment", {
            why: "<p><b>Ultrasound</b> to see the herniated tissue and its <b>blood supply</b>. <b>Reducible</b>: reduce and discharge for observation or elective surgery. <b>Incarcerated or strangulated</b>: true emergencies, <b>emergent surgery</b>.</p>",
            q: [
              Q("Which test evaluates a hernia and the blood supply of its contents?", "Ultrasound", ["Retrograde urethrogram", "KOH swab", "Bladder scan"], "Ultrasound shows contents and blood flow."),
              Q("What is the ER plan for a reducible inguinal hernia?", "Reduce it and discharge for observation or elective surgery", ["Emergent surgery tonight", "IV antibiotics", "Leave it unreduced"], "Reducible hernias can wait for planned repair."),
              Q("What is the ER plan for a strangulated hernia?", "Emergent surgery", ["Reduce and discharge", "Truss and follow-up", "Observation for a week"], "Strangulation is a true emergency.")
            ]
          })
        ],
        review: [
          Q("75-year-old man, groin bulge that hits the side of the finger and doesn't enter the scrotum. Which hernia?", "Direct inguinal", ["Indirect inguinal", "Femoral", "Umbilical"], "Direct hernias bulge forward in older men."),
          Q("Woman with a bulge below the inguinal ligament and an empty canal. Which hernia?", "Femoral", ["Indirect inguinal", "Direct inguinal", "Incisional"], "Below the ligament with an empty canal is femoral."),
          Q("Firm, tender, irreducible groin hernia with vomiting. Plan?", "Emergent surgery", ["Reduce forcefully and discharge", "Ultrasound and outpatient follow-up", "Antibiotics only"], "Incarcerated or strangulated hernias need emergent surgery.")
        ]
      }
    ]
  });
})();
