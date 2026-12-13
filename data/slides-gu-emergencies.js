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
              Q("Which pair of scrotal emergencies does LO 1 ask you to compare?", "Testicular torsion and torsion of the testicular appendix", ["Hydrocele and varicocele", "Orchitis and epididymitis", "Phimosis and paraphimosis"], "LO 1 pairs testicular torsion with torsion of the testicular appendix because both cause acute scrotal pain from a twist. The difference is what twists: the whole spermatic cord, which strangles the testis's blood supply, or a tiny functionless remnant. One is a surgical emergency and the other usually settles with pain control, so telling them apart matters.")
            ]
          }),
          S(3, "Section: Testicular torsion", {
            why: "<p>The one scrotal emergency where <b>time = testis</b>.</p>"
          }),
          S(4, "Torsion: pathophysiology", {
            why: "<p>The lower pole of the testis is <b>poorly fixed to the tunica vaginalis</b>, so the testis can spin on the spermatic cord. The twist first blocks <b>venous outflow</b>, then <b>arterial inflow</b>, and the testis becomes ischemic. It can follow an inciting event or happen spontaneously.</p>",
            q: [
              Q("What anatomic defect lets a testis twist?", "Inadequate fixation of the lower pole to the tunica vaginalis", ["A patent processus vaginalis", "Incompetent spermatic vein valves", "A tear in the tunica albuginea"], "Normally the lower pole of the testis is anchored to the tunica vaginalis, which keeps it from spinning. When that attachment is inadequate, the testis hangs free inside the tunica like a bell clapper and can rotate on its cord. A patent processus vaginalis causes hernias and hydroceles, not torsion."),
              Q("How does torsion injure the testis?", "Venous outflow obstruction and reduced arterial inflow cause ischemia", ["Bacteria spread up the vas deferens", "Peritoneal fluid compresses the testis", "Sperm leak into the interstitium"], "The spermatic cord carries the testicular artery and veins. Twisting it first squeezes the thin-walled veins, so blood backs up and the testis swells, and then arterial inflow falls. The result is ischemia, and without blood flow the testis dies within hours."),
              Q("Does testicular torsion need a trigger?", "No, it can happen after an inciting event or spontaneously", ["Yes, always after trauma", "Yes, always after exercise", "Yes, always after sex"], "Torsion can follow an inciting event such as trauma or exercise, but it often happens with no trigger at all, including during sleep. The deck says it can occur either way. So a missing trigger never argues against torsion.")
            ]
          }),
          S(5, "Picture: testicular torsion", {
            pic: "<ul><li>Two drawings: the normal scrotal contents with the tunica vaginalis, epididymis and spermatic cord labeled (the lower pole attachment circled), and a testis twisted on its cord (twisted spermatic cord, testis in horizontal plane).</li></ul>",
            why: "<p>Normally the lower pole is anchored. When it isn't, the testis hangs free like a clapper in a bell, which is why the classic exam finding is a <b>horizontal lie</b>.</p>",
            q: [
              Q("What does the twisted structure in torsion consist of?", "The spermatic cord", ["The urethra", "The vas deferens alone", "The inguinal ligament"], "The testis hangs from the spermatic cord, which carries its artery, veins and the vas deferens. In torsion, the testis rotates and twists that cord. That is why blood flow is cut off.")
            ]
          }),
          S(6, "Torsion: clinical features", {
            why: "<p>A <b>teenager (16-18 on average)</b> with <b>sudden, one-sided testicular pain</b>, scrotal swelling and erythema, often <b>abdominal pain, nausea and vomiting</b>. The <b>bell clapper deformity</b>: the affected testis lies <b>horizontally</b>.</p>",
            q: [
              Q("How does the pain of testicular torsion start?", "Suddenly, on one side", ["Gradually over days", "Bilaterally and dull", "Only with urination"], "When the cord twists, the blood supply is cut off at once, so pain starts suddenly and on one side. Gradual pain over days fits epididymitis or other inflammatory causes. Bilateral dull pain is not typical of torsion."),
              Q("What is the bell clapper deformity?", "The affected testicle lies in a horizontal plane", ["A testis that transilluminates", "A blue dot at the upper pole", "A bag of worms above the testis"], "The bell clapper deformity is a testis that is not anchored at its lower pole, so it hangs horizontally, like the clapper in a bell. That free-hanging position is what lets it twist. On exam, the affected testis lies horizontally and often rides high."),
              Q("Which symptoms often come with torsion besides scrotal pain?", "Abdominal pain, nausea and vomiting", ["Fever and dysuria", "Urethral discharge", "Parotid swelling"], "The testis develops near the kidneys and shares nerve pathways with the abdomen. Ischemic pain is felt in the lower abdomen and triggers nausea and vomiting. Fever and dysuria point to infection instead.")
            ]
          }),
          S(7, "Torsion: clinical pearls", {
            why: "<p><b>Absent cremasteric reflex</b> is the key exam pearl. Many patients had <b>earlier milder episodes that resolved</b> (twist-untwist). Half happen <b>during sleep</b>. The pain can be only <b>abdominal or inguinal</b>, so always examine the scrotum. Ages are <b>bimodal: infancy and adolescence</b>.</p>",
            q: [
              Q("Which reflex is classically absent in testicular torsion?", "Cremasteric reflex", ["Bulbocavernosus reflex", "Patellar reflex", "Anal wink"], "Stroking the inner thigh normally makes the cremaster muscle pull the testis up. In torsion, the twisted cord disrupts this reflex, so it is usually absent on the affected side. A present cremasteric reflex makes torsion less likely."),
              Q("A 15-year-old has had two brief episodes of testicular pain that went away on their own. Why does that matter?", "Prior self-resolving episodes suggest intermittent torsion", ["It rules torsion out", "It points to a varicocele", "It suggests mumps"], "Brief episodes of testicular pain that go away on their own suggest the testis is twisting and then untwisting. That is intermittent torsion, and it means the testis is at risk of a full torsion. He needs a urology evaluation, not reassurance."),
              Q("A teen has lower abdominal pain only. Why examine his testes?", "Torsion can present with abdominal or inguinal pain without scrotal pain", ["To check for hernia only", "Abdominal pain is never testicular", "To check the cremaster for fun"], "Torsion pain is often felt in the lower abdomen or groin because the testis shares nerve supply with those areas. A teen may complain only of abdominal pain. Skipping the scrotal exam can miss a torsion and lose the testis."),
              Q("At what ages does testicular torsion peak?", "Infancy and adolescence", ["Middle age and old age", "Only in the elderly", "Only in toddlers"], "Torsion peaks in newborns and in adolescence, a bimodal pattern. The adolescent peak comes with rapid testicular growth, which makes a poorly anchored testis more likely to twist. It is uncommon in older men.")
            ]
          }),
          S(8, "Torsion: differential", {
            why: "<p>Everything else that makes a scrotum hurt or swell: epididymitis, appendix torsion, trauma, orchitis, hydrocele, spermatocele, varicocele, hernia and tumor. Torsion is the one you can't afford to miss.</p>",
            q: [
              Q("Which is on the differential for testicular torsion?", "Acute epididymitis", ["Paraphimosis", "Hematospermia", "Balanitis"], "Acute epididymitis also causes scrotal pain and swelling, so it is the main mimic of torsion. The two are separated by onset, the cremasteric reflex, urinalysis and ultrasound with Doppler. Paraphimosis and balanitis involve the penis, not the scrotum.")
            ]
          }),
          S(9, "Torsion: ER treatment and disposition", {
            why: "<p><b>Immediately</b>: testicular <b>ultrasound</b> and <b>emergent urology consult</b>. Surgery is <b>orchiopexy</b> (detorse and fix the cord) or <b>orchiectomy</b> (remove an infarcted testis). <b>While waiting</b>, within the first 3 hours, try manual detorsion (<b>\"open book\"</b>): if the pain eases, keep going (up to 3 rotations); if it gets worse, turn the other way. The testis <b>infarcts within about 6 hours</b>.</p>",
            q: [
              Q("What two things happen immediately for suspected testicular torsion?", "Testicular ultrasound and emergent urology consult", ["Antibiotics and discharge", "CT abdomen and observation", "Ice packs and NSAIDs only"], "Torsion cuts off blood to the testis, and the testis can die within about 6 hours. A testicular ultrasound with Doppler confirms the loss of blood flow, and urology must be called at once to operate. Antibiotics or observation would waste the time the testis has left."),
              Q("What is an orchiopexy?", "Detorsing the testis and fixing the cord to prevent another torsion", ["Removing the testis", "Draining a hydrocele", "Ligating the pampiniform plexus"], "An orchiopexy untwists the testis and stitches it to the scrotal wall so it cannot twist again. It is usually done on both sides, because the same anatomic defect is often present on the other side. Removing the testis is an orchiectomy."),
              Q("When is an orchiectomy done for torsion?", "When the testicle has infarcted", ["Always, in every torsion", "When the cremasteric reflex is present", "When pain resolves"], "If blood flow has been cut off too long, the testis infarcts and cannot recover. A dead testis is removed (orchiectomy) because it can become infected and may affect the other testis. A viable testis is untwisted and fixed instead."),
              Q("During manual detorsion, what tells you you're turning the right way?", "The pain decreases", ["The pain increases", "The scrotum transilluminates", "A blue dot appears"], "Manual detorsion is done while waiting for surgery. Untwisting in the right direction restores blood flow, so pain eases. If pain gets worse, the testis is being twisted further and should be turned the other way."),
              Q("Within about how long does a torsed testis infarct?", "6 hours", ["6 days", "6 weeks", "30 minutes"], "The testis can tolerate only a few hours without blood flow. After about 6 hours, the chance of saving it drops sharply. That is why torsion needs surgery as fast as possible.")
            ]
          }),
          S(10, "Section: Torsion of the testicular appendix", {
            why: "<p>The look-alike that usually doesn't need surgery.</p>"
          }),
          S(11, "Appendix torsion: pathophysiology", {
            why: "<p>The <b>appendix testis</b> is a small <b>vestigial (embryologic) remnant</b> on the <b>anterosuperior</b> testis. It has no function, but its stalk can twist, causing <b>inflammation and necrosis</b> of the appendage only.</p>",
            q: [
              Q("What twists in torsion of the testicular appendix?", "A small vestigial remnant on the anterosuperior testis", ["The whole spermatic cord", "The epididymal head cyst", "The pampiniform plexus"], "The appendix testis is a small vestigial remnant on the upper front of the testis. It has no function but hangs on a thin stalk that can twist. Only that appendage twists, not the testis."),
              Q("What happens to the twisted appendage?", "It becomes inflamed and necrotic", ["It turns into a hydrocele", "It becomes cancerous", "It heals into a varicocele"], "When the appendage twists, its blood supply is cut off. It becomes inflamed and then dies (necrosis). The testis itself is not affected.")
            ]
          }),
          S(12, "Picture: torsion of the testicular appendix", {
            pic: "<ul><li>Drawing of a testicle with a small twisted appendage at its upper pole (labeled \"twisted testicular appendage\" and \"testicle\").</li></ul>",
            why: "<p>The twisted nub sits at the <b>top</b> of the testis, which is where you feel the tender nodule and see the blue dot.</p>",
            q: [
              Q("Where on the testis is the twisted appendage found?", "At the upper pole (anterosuperior)", ["At the lower pole", "Inside the testis", "In the inguinal canal"], "The appendix testis sits on the upper, front part of the testis (anterosuperior). That is where the tender nodule and blue dot are found. Torsion of the whole testis affects the entire organ.")
            ]
          }),
          S(13, "Appendix torsion: clinical features", {
            why: "<p><b>Boys 10-16</b>, pain that comes on <b>more gradually</b> than testicular torsion. Early: a <b>firm, tender nodule</b> at the upper pole. Later: the whole scrotum swells. A <b>reactive hydrocele</b> that transilluminates is common.</p>",
            q: [
              Q("How does the pain of appendix torsion compare with testicular torsion?", "It comes on more gradually", ["It is always more sudden", "It is always painless", "It is always bilateral"], "Appendix torsion involves a tiny structure, so pain builds slowly as it becomes inflamed. Testicular torsion cuts off the whole testis's blood supply at once, causing sudden pain. That difference helps separate them."),
              Q("What is the early exam finding in torsion of the testicular appendix?", "A firm, tender nodule", ["A bag of worms", "A horizontal testis", "Crepitus"], "Early in appendix torsion, the dead appendage can be felt as a small, firm, tender nodule at the upper pole. Later, swelling spreads across the scrotum and hides it. A bag of worms is a varicocele."),
              Q("Which age group most often gets torsion of the testicular appendix?", "Boys 10-16 years old", ["Men over 50", "Newborns only", "Men 30-40"], "Torsion of the testicular appendix is most common in boys 10-16 years old. The appendage may enlarge with hormonal changes before puberty, making it more likely to twist. It is uncommon in adults.")
            ]
          }),
          S(14, "Appendix torsion: the blue dot sign", {
            pic: "<ul><li>Photo of a scrotum with a small bluish spot at the upper pole (arrow).</li></ul>",
            why: "<p>The <b>blue dot sign</b> is <b>pathognomonic</b>: stretching the skin over the necrotic nodule (or transilluminating) shows a blue-black dot at the upper pole.</p>",
            q: [
              Q("What sign is pathognomonic for torsion of the testicular appendix?", "Blue dot sign", ["Prehn sign", "Bell clapper deformity", "Bag of worms"], "The blue dot sign is the dead, darkened appendage seen through the thin scrotal skin. It is pathognomonic for torsion of the testicular appendix. The Prehn sign and bell clapper deformity belong to other conditions."),
              Q("How is the blue dot best seen?", "By stretching the skin over the nodule or with transillumination", ["With a urine dipstick", "By lifting the scrotum", "With a cremasteric reflex test"], "Stretching the scrotal skin over the nodule or shining a light through it makes the dark appendage stand out. That reveals the blue dot. A urine test or reflex test does not.")
            ]
          }),
          S(15, "Appendix torsion: differential", {
            why: "<p>The same list as torsion: testicular torsion first, then epididymitis, orchitis, hydrocele, hernia and tumor.</p>",
            q: [
              Q("What is the most important diagnosis to exclude in suspected appendix torsion?", "Testicular torsion", ["Varicocele", "Spermatocele", "Scrotal edema"], "Testicular torsion threatens the testis and needs surgery within hours, while appendix torsion is harmless. Because they can look alike, testicular torsion must be ruled out first. Missing it could cost the testis.")
            ]
          }),
          S(16, "Appendix torsion: ER treatment", {
            why: "<p><b>Ultrasound</b> and an <b>urgent</b> (not emergent) urology consult. Necrotic appendages can be excised if found, but <b>surgery is often unnecessary</b>: <b>analgesics and rest</b>, and the appendage <b>calcifies in 1-2 weeks</b>.</p>",
            q: [
              Q("What is the usual treatment for torsion of the testicular appendix?", "Analgesics and rest", ["Emergent orchiectomy", "IV antibiotics", "Manual detorsion"], "The appendage has no function, so its death does not harm the testis. Pain control and rest let it settle on its own. Surgery is not always needed."),
              Q("What happens to the twisted appendage without surgery?", "It calcifies in 1-2 weeks", ["It always becomes infected", "It turns into a tumor", "It causes infertility"], "Without surgery, the dead appendage shrinks and calcifies over 1-2 weeks. The pain then goes away. It does not cause infection or infertility."),
              Q("How urgent is the urology consult for appendix torsion compared with testicular torsion?", "Urgent, not emergent", ["Emergent, same as torsion", "Never needed", "Only after 6 months"], "In appendix torsion, the testis itself is not at risk. So urology is consulted urgently, but not as an emergency. Testicular torsion needs emergent surgery.")
            ]
          })
        ],
        review: [
          Q("Teen with sudden testicular pain, vomiting, a high-riding horizontal testis and no cremasteric reflex. What is it?", "Testicular torsion", ["Torsion of the testicular appendix", "Epididymitis", "Hydrocele"], "Sudden pain, vomiting, a high-riding horizontal testis and absent cremasteric reflex are the classic signs of testicular torsion. The cord has twisted and cut off the blood supply. Appendix torsion would be gradual with a blue dot."),
          Q("12-year-old with gradual upper-pole pain, a tender nodule and a blue dot. What is it?", "Torsion of the testicular appendix", ["Testicular torsion", "Varicocele", "Spermatocele"], "Gradual pain at the upper pole, a tender nodule and a blue dot are the classic signs of appendix torsion. The blue dot is the dead appendage seen through the skin. Testicular torsion would cause sudden, more severe pain."),
          Q("Which treatment matches torsion of the testicular appendix rather than testicular torsion?", "Analgesics and rest while it calcifies", ["Emergent orchiopexy", "Manual detorsion", "Orchiectomy"], "Appendix torsion is managed with pain control and rest while the appendage calcifies. The testis is not at risk, so surgery is not usually needed. Orchiopexy and detorsion are for testicular torsion.")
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
              Q("What is the most common source of a scrotal abscess?", "Bacterial epididymitis", ["Testicular torsion", "Varicocele", "Hydrocele"], "Bacterial epididymitis can spread into the scrotum and form an abscess. It is the most common source. Torsion and hydroceles do not cause abscesses."),
              Q("Which bacteria come from the skin in a scrotal abscess?", "Staph or strep", ["Gonorrhea or chlamydia", "Pseudomonas only", "Candida"], "Staph and strep live on the skin. They enter through hair follicles or small breaks and cause a superficial scrotal abscess. Gonorrhea and chlamydia cause epididymitis, not skin abscesses."),
              Q("Besides epididymitis, what else commonly causes a scrotal abscess?", "Infected hair follicles", ["Mumps", "Sickle cell disease", "Spinal cord injury"], "Infected hair follicles (folliculitis) can become an abscess in the scrotal skin. That is the other common cause besides epididymitis. Mumps and sickle cell disease do not.")
            ]
          }),
          S(19, "Picture: scrotal abscess", {
            pic: "<ul><li>Photo of a red, swollen scrotum with a dark, indurated area; a Foley catheter is in place.</li></ul>",
            why: "<p>A red, indurated, then fluctuant area on the scrotal wall.</p>"
          }),
          S(20, "Scrotal abscess: clinical features", {
            why: "<p><b>Induration that becomes a fluctuant mass</b>, <b>progressive pain</b>, surrounding <b>erythema</b>, and usually <b>no fever</b>.</p>",
            q: [
              Q("What does a scrotal abscess feel like as it matures?", "Induration that becomes a fluctuant mass", ["A bag of worms", "A firm painless nodule in the testis", "Crepitus"], "As an abscess forms, the area first becomes hard (induration). As pus collects, it softens into a fluctuant mass that can be drained. A bag of worms is a varicocele."),
              Q("Is fever usually present with a scrotal abscess?", "No, fever is usually absent", ["Yes, always high fever", "Only with sepsis every time", "Only in children"], "A simple scrotal abscess is a local infection. It usually does not cause fever. Fever and toxicity suggest a more serious infection like Fournier's gangrene.")
            ]
          }),
          S(21, "Scrotal abscess: clinical pearl", {
            why: "<p><b>Treat early</b>: an untreated scrotal abscess can become <b>Fournier's gangrene</b>.</p>",
            q: [
              Q("Why treat a scrotal abscess early?", "To prevent Fournier's gangrene", ["To prevent varicocele", "To prevent priapism", "To prevent phimosis"], "An untreated scrotal abscess can spread into the deeper tissue. That can become Fournier's gangrene, a life-threatening necrotizing infection. Treating early prevents that.")
            ]
          }),
          S(22, "Scrotal abscess: differential", {
            why: "<p>Fournier's gangrene, cellulitis, edema from heart failure, lymphatic obstruction, allergic reaction, epididymo-orchitis and torsion.</p>",
            q: [
              Q("Which life-threatening condition is on the differential for a scrotal abscess?", "Fournier's gangrene", ["Hematospermia", "Spermatocele", "Balanitis"], "Fournier's gangrene can start like a simple abscess but quickly spreads and becomes life-threatening. It must be distinguished from a scrotal abscess. Spermatocele and balanitis are not dangerous.")
            ]
          }),
          S(23, "Scrotal abscess: ER treatment", {
            why: "<p><b>Local anesthesia + incision and drainage</b>, then oral antibiotics (choose one): <b>Bactrim</b>, <b>doxycycline</b> or <b>clindamycin</b> (skin-flora coverage, including MRSA). <b>Immunocompromised</b>: IV antibiotics and admission. Home: <b>sitz baths</b> and wound care.</p>",
            q: [
              Q("What is the main ER treatment for a scrotal abscess?", "Incision and drainage under local anesthesia", ["Orchiectomy", "Manual detorsion", "Scrotal elevation only"], "Pus in an abscess is walled off, so antibiotics alone cannot reach it. Incision and drainage under local anesthesia removes the pus. That is the main treatment."),
              Q("Which oral antibiotic is one of the deck's choices after draining a scrotal abscess?", "Doxycycline", ["Nitrofurantoin", "Fosfomycin", "Phenazopyridine"], "After draining a scrotal abscess, antibiotics that cover skin flora are given. Doxycycline, TMP-SMX or clindamycin work against staph and strep, including MRSA. Nitrofurantoin and fosfomycin only work in the bladder."),
              Q("An immunocompromised patient has a scrotal abscess. How does management change?", "IV antibiotics and hospitalization", ["Oral antibiotics only", "No antibiotics needed", "Sitz baths alone"], "Immunocompromised patients cannot fight infection well, so a scrotal abscess can spread quickly. They need IV antibiotics and hospital monitoring. Oral antibiotics alone are not enough."),
              Q("What home care follows I&D of a scrotal abscess?", "Sitz baths and wound care", ["Scrotal ice for a month", "Strict bed rest", "Hair removal cream"], "Warm sitz baths help the wound drain and heal after incision. Wound care keeps it clean. Ice or bed rest are not needed.")
            ]
          }),
          S(24, "Section: Fournier's gangrene", {
            why: "<p>A surgical emergency hiding behind \"scrotal pain\".</p>"
          }),
          S(25, "Fournier's: pathophysiology", {
            why: "<p><b>Necrotizing fasciitis of the perineum and scrotum</b>, a <b>mixed aerobic and anaerobic</b> infection, more common in males. Highest risk: <b>diabetics</b>, <b>long-term Foley catheters</b>, <b>urethral trauma</b>, <b>immunocompromised</b>, <b>IV drug users</b>.</p>",
            q: [
              Q("What is Fournier's gangrene?", "Necrotizing fasciitis of the perineum and scrotum", ["A twisted spermatic cord", "Dilated scrotal veins", "A fluid-filled epididymal cyst"], "Fournier's gangrene is necrotizing fasciitis of the perineum and scrotum. Bacteria spread along the fascia and kill tissue. It is a life-threatening emergency."),
              Q("What kind of organisms cause Fournier's gangrene?", "Mixed aerobic and anaerobic bacteria", ["Only gonorrhea", "Only viruses", "Only candida"], "Fournier's is caused by a mix of aerobic and anaerobic bacteria from the skin, bowel and urinary tract. Together they spread quickly and produce gas. That is why antibiotics must cover both."),
              Q("Which patient is at greatest risk of Fournier's gangrene?", "A diabetic with a long-standing indwelling Foley", ["A healthy 20-year-old runner", "A newborn with a hydrocele", "A teen with a varicocele"], "Diabetes weakens immune defenses and blood flow, and long-term catheters bring bacteria into the tissue. Both are listed risk factors for Fournier's gangrene. Healthy young men are at low risk.")
            ]
          }),
          S(26, "Pictures: Fournier's gangrene", {
            pic: "<ul><li>Two photos: red, swollen perineum and scrotum; and a scrotum with black, necrotic skin.</li></ul>",
            why: "<p>Redness and swelling early, then <b>dark necrotic skin</b> as the fascia dies underneath.</p>"
          }),
          S(27, "Fournier's: clinical features", {
            why: "<p>Starts as <b>severe abdominal pain that spreads to the perineum or scrotum</b>, with <b>fever, tachycardia, hypotension</b>, <b>tense scrotal edema</b>, <b>blisters/bullae</b> and <b>crepitus</b> (gas in the tissue).</p>",
            q: [
              Q("Which exam finding points to Fournier's gangrene rather than a simple abscess?", "Crepitus", ["Fluctuance with no fever", "A blue dot", "Transillumination"], "Crepitus means gas in the tissue, made by anaerobic bacteria. It points to Fournier's gangrene. A simple abscess does not produce gas."),
              Q("Where does the pain of Fournier's gangrene usually start?", "Severe abdominal pain that spreads to the perineum or scrotum", ["At the tip of the penis", "In the flank", "In the lower back only"], "Fournier's gangrene often begins as severe abdominal pain. As the infection spreads along the fascia, the pain moves into the perineum or scrotum. That pattern helps recognize it."),
              Q("Which vital signs fit Fournier's gangrene?", "Fever, tachycardia and hypotension", ["Normal vitals", "Bradycardia and hypertension", "Hypothermia with normal BP only"], "Fournier's gangrene causes sepsis as bacteria and toxins enter the blood. That leads to fever, tachycardia and hypotension. Normal vitals would not fit.")
            ]
          }),
          S(28, "Fournier's: clinical pearls", {
            why: "<p><b>Acutely ill + pain out of proportion to the exam = suspect Fournier's.</b> It takes a high index of suspicion; rarely, the necrosis is even <b>painless</b>.</p>",
            q: [
              Q("A diabetic looks toxic and has perineal pain far worse than the exam suggests. What should you suspect?", "Fournier's gangrene", ["Scrotal edema", "Spermatocele", "Hydrocele"], "In necrotizing infections, the damage is under the skin, so the surface can look mild while the patient is very sick. Pain far worse than the exam suggests is a classic warning sign. In a toxic diabetic, Fournier's gangrene must be suspected."),
              Q("Can Fournier's gangrene be painless?", "Rarely, yes", ["Never", "Always", "Only in women"], "Rarely, the infection destroys nerves and the area becomes painless. That can delay diagnosis. Painless necrosis is still Fournier's gangrene.")
            ]
          }),
          S(29, "Fournier's: differential", {
            why: "<p>Cellulitis, superficial scrotal abscess, heart-failure edema, lymphatic obstruction, allergic reaction, epididymo-orchitis, torsion.</p>",
            q: [
              Q("Which is on the differential for Fournier's gangrene?", "Cellulitis", ["Priapism", "Penile fracture", "Hematospermia"], "Early Fournier's can look like simple cellulitis, with redness and swelling. That is why it is on the differential. Priapism and penile fracture are different emergencies.")
            ]
          }),
          S(30, "Fournier's: ER treatment", {
            why: "<p><b>Early suspicion</b>, then <b>early IV antibiotics</b> covering aerobes and anaerobes: an <b>IV carbapenem OR Zosyn + vancomycin + clindamycin</b>, and <b>early surgical consult</b> for <b>drainage and debridement</b>. Meanwhile: <b>aggressive IV fluids</b>; CBC, CMP, lactate, blood cultures, UA and culture; <b>CT abdomen/pelvis with IV contrast</b>. Consider <b>hyperbaric oxygen</b>.</p>",
            q: [
              Q("What is the definitive treatment of Fournier's gangrene?", "Surgical drainage and debridement with IV antibiotics", ["Oral antibiotics at home", "Scrotal elevation and NSAIDs", "Topical antifungal cream"], "Fournier's gangrene kills tissue that antibiotics cannot reach. Surgical drainage and debridement remove the dead tissue, while IV antibiotics treat the infection. Oral antibiotics at home are not enough."),
              Q("Which IV regimen fits Fournier's gangrene?", "Piperacillin-tazobactam (Zosyn) plus vancomycin plus clindamycin", ["Oral nitrofurantoin", "Ceftriaxone IM once", "Topical bacitracin"], "Fournier's is a mixed aerobic and anaerobic infection. Piperacillin-tazobactam plus vancomycin plus clindamycin covers gram-negatives, MRSA and anaerobes, and clindamycin also blocks toxin production. A carbapenem is the alternative."),
              Q("Which imaging is ordered while waiting for surgery in Fournier's?", "CT abdomen and pelvis with IV contrast", ["Plain scrotal X-ray only", "Bladder scan", "Retrograde urethrogram"], "CT with IV contrast shows how far the gas and infection have spread. That helps the surgeon plan debridement. A plain X-ray or bladder scan cannot show it."),
              Q("Which adjunct therapy may be considered for Fournier's gangrene?", "Hyperbaric oxygen", ["Ice packs", "Manual detorsion", "Sitz baths alone"], "Hyperbaric oxygen raises oxygen levels in tissue, which harms anaerobic bacteria and helps healing. The deck lists it as an adjunct option. It does not replace surgery.")
            ]
          })
        ],
        review: [
          Q("Fluctuant, red, painful scrotal swelling in a well, afebrile man. What is the treatment?", "I&D plus an oral antibiotic", ["Emergent debridement in the OR", "Orchiopexy", "Observation only"], "A fluctuant, red, painful scrotal swelling in a well, afebrile man is a simple scrotal abscess. Incision and drainage plus an oral antibiotic is the treatment. Debridement in the OR is for Fournier's."),
          Q("Septic diabetic with tense scrotal edema, bullae and crepitus. What is it?", "Fournier's gangrene", ["Scrotal abscess", "Scrotal edema from heart failure", "Epididymitis"], "Tense scrotal edema, bullae, crepitus and sepsis in a diabetic are the classic signs of Fournier's gangrene. Crepitus means gas in the tissue. A simple abscess would not cause sepsis or crepitus."),
          Q("What is the key difference in antibiotic route between scrotal abscess and Fournier's?", "Oral for a simple abscess, broad IV for Fournier's", ["IV for both always", "Oral for both", "None for either"], "A simple scrotal abscess is drained and treated with oral antibiotics. Fournier's gangrene is a septic emergency that needs broad IV antibiotics and surgery. That is the key difference.")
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
              Q("A 24-year-old has orchitis. Which organisms are most likely?", "Gonorrhea or chlamydia", ["E. coli or pseudomonas", "Mumps only", "Candida"], "In men 35 or younger, orchitis is usually caused by sexually transmitted organisms. Gonorrhea and chlamydia travel up the urethra to the epididymis and testis. Escherichia coli and Pseudomonas are more common in older men."),
              Q("A 60-year-old has orchitis. Which organisms are most likely?", "E. coli or pseudomonas", ["Gonorrhea or chlamydia", "Trichomonas", "HSV"], "In men over 35, orchitis is usually caused by urinary tract organisms. Escherichia coli and Pseudomonas come from bladder infections or obstruction. Gonorrhea and chlamydia are more common in younger men."),
              Q("Which viral cause of orchitis comes with parotitis?", "Mumps", ["HSV", "HPV", "HIV"], "Mumps virus can infect the testis after causing parotitis. Mumps orchitis follows parotid swelling. HSV, HPV and HIV do not.")
            ]
          }),
          S(33, "Picture: orchitis", {
            pic: "<ul><li>Drawing of an enlarged, inflamed testis inside the scrotum.</li></ul>",
            why: "<p>The testis itself is swollen and tender (versus epididymitis, where the epididymis behind the testis is the tender part).</p>"
          }),
          S(34, "Orchitis: clinical features", {
            why: "<p>Variable onset, mild to severe <b>scrotal pain and edema</b>, <b>unilateral most of the time</b>, with constitutional symptoms (malaise, headache, myalgias, fever). <b>Mumps orchitis comes 4-7 days after the parotid symptoms.</b></p>",
            q: [
              Q("When does mumps orchitis appear?", "4-7 days after the parotid symptoms", ["Before any parotid swelling, always", "Months after mumps", "At the same moment as the fever starts, always"], "Mumps orchitis usually appears 4-7 days after the parotid symptoms. The virus spreads to the testis after the initial infection. That timing helps make the diagnosis."),
              Q("Which constitutional symptoms come with orchitis?", "Malaise, headache, myalgias and fever", ["Urethral discharge and dysuria only", "Painless swelling only", "Bloody ejaculate"], "Orchitis is often part of a systemic infection. Malaise, headache, muscle aches and fever are common. Urethral discharge alone points to urethritis.")
            ]
          }),
          S(35, "Orchitis: clinical pearls", {
            why: "<p><b>Ultrasound</b> separates the causes (and excludes torsion). A <b>large, boggy, tender epididymis</b> points to <b>bacterial</b> infection (epididymo-orchitis). <b>Parotid swelling before or with it</b> points to <b>viral (mumps)</b>.</p>",
            q: [
              Q("What finding supports a bacterial cause of orchitis?", "A large, boggy, tender epididymis", ["Preceding parotid swelling", "A blue dot sign", "A bag of worms"], "Bacterial orchitis usually spreads from the epididymis. A large, boggy, tender epididymis supports a bacterial cause. Parotid swelling points to mumps."),
              Q("What is orchitis with epididymitis called?", "Epididymo-orchitis", ["Balanoposthitis", "Prostatitis", "Funiculitis"], "Orchitis often occurs together with epididymitis because infection spreads between them. That combination is called epididymo-orchitis. Balanoposthitis involves the penis."),
              Q("Which test helps tell apart the causes of an acutely painful testis?", "Testicular ultrasound", ["Urine dipstick only", "Plain abdominal X-ray", "Bladder scan"], "Testicular ultrasound with Doppler shows blood flow and the testis's structure. It separates orchitis (increased flow) from torsion (absent flow) and tumors. A dipstick or X-ray cannot.")
            ]
          }),
          S(36, "Orchitis: differential", {
            why: "<p>Torsion, epididymitis, appendix torsion, and <b>testicular cancer</b> (which can come with a reactive hydrocele).</p>",
            q: [
              Q("Which malignancy is on the differential for orchitis?", "Testicular cancer", ["Prostate cancer", "Bladder cancer", "Renal cell carcinoma"], "A testicular tumor can cause a reactive hydrocele and pain that mimics orchitis. It must be ruled out. Prostate and bladder cancer do not present this way.")
            ]
          }),
          S(37, "Orchitis: ER treatment", {
            why: "<p>Scrotal <b>elevation</b> (support), analgesics, antibiotics by age: <b>35 or under, treat like an STI</b> (<b>ceftriaxone IM once + doxycycline</b>); <b>over 35, treat like a UTI</b> (<b>levofloxacin</b> or <b>Bactrim DS</b>). Home: cold packs, rest, elevation, analgesics, finish the antibiotics.</p>",
            q: [
              Q("A 28-year-old has bacterial orchitis. How should he be treated?", "Like an STI: ceftriaxone plus doxycycline", ["Like a UTI: levofloxacin alone", "Nitrofurantoin", "No antibiotics"], "In men 35 or younger, bacterial orchitis is usually from an STI. Ceftriaxone covers gonorrhea and doxycycline covers chlamydia. Levofloxacin alone misses gonorrhea resistance."),
              Q("A 58-year-old has bacterial orchitis. How should he be treated?", "Like a UTI: levofloxacin or Bactrim", ["Ceftriaxone plus doxycycline", "Clotrimazole cream", "Hyperbaric oxygen"], "In men over 35, bacterial orchitis is usually from urinary organisms. Levofloxacin or TMP-SMX covers Escherichia coli and other gram-negatives. STI coverage is not the main need."),
              Q("Which supportive measure is part of orchitis care?", "Scrotal elevation", ["Forced foreskin retraction", "Bladder irrigation", "Warm compresses on the parotid"], "Supporting the scrotum reduces tension on the inflamed testis and eases pain. It is part of supportive care. The other options do not apply.")
            ]
          }),
          S(38, "Section: Epididymitis", {
            why: "<p>The most common cause of scrotal pain in adults, and the main torsion mimic.</p>"
          }),
          S(39, "Epididymitis: pathophysiology", {
            why: "<p>Inflammation or infection of the <b>epididymis</b>, the <b>most common cause of scrotal pain in adults</b>. Same age rule: <b>35 or under = gonorrhea/chlamydia</b>; <b>over 35 = E. coli/pseudomonas</b>. Can also be traumatic or autoimmune.</p>",
            q: [
              Q("What is the most common cause of scrotal pain in adults?", "Epididymitis", ["Testicular torsion", "Varicocele", "Fournier's gangrene"], "The deck names epididymitis as the most common cause of scrotal pain in adults. Infection of the epididymis is far more common than torsion in adults. Torsion is more common in teens."),
              Q("Which pathogens cause epididymitis in a 30-year-old?", "Gonorrhea or chlamydia", ["E. coli or pseudomonas", "Staph only", "Mumps"], "In men 35 or younger, epididymitis is usually from an STI. Gonorrhea and chlamydia climb the urethra and vas deferens to the epididymis. Escherichia coli is more common in older men.")
            ]
          }),
          S(40, "Picture: epididymitis", {
            pic: "<ul><li>Drawing of the testis with a swollen, red epididymis along its back.</li></ul>",
            why: "<p>The swollen epididymis sits <b>behind</b> the testis, and early on can be felt separately from it.</p>"
          }),
          S(41, "Epididymitis: clinical features", {
            why: "<p>Onset over <b>hours</b> (slower than torsion). Pain refers to the <b>ipsilateral inguinal canal and lower abdomen</b>. History of recent <b>instrumentation or UTI</b>. Early: a <b>tender, indurated epididymis felt separately</b> from the testis; later: whole-scrotum swelling. <b>UA: WBCs, pyuria, bacteriuria</b>. Fever, sometimes sepsis.</p>",
            q: [
              Q("How quickly does epididymitis pain develop?", "Over hours", ["Instantly, in seconds", "Over months", "Only after sleep"], "Epididymitis is an infection, so inflammation builds over hours. Torsion causes sudden pain because blood flow is cut off at once. That difference in onset helps tell them apart."),
              Q("Early in epididymitis, what can be felt on exam?", "A tender, indurated epididymis separate from the testis", ["A horizontal testis", "A bag of worms", "A nodule with a blue dot"], "Early in epididymitis, the swollen, tender epididymis can be felt separately from the testis. Later, swelling spreads and the two blend together. A horizontal testis suggests torsion."),
              Q("What does the urinalysis usually show in epididymitis?", "WBCs, pyuria and bacteriuria", ["Glucose and ketones", "Red cell casts", "Normal in every case"], "Epididymitis is often caused by bacteria from the urinary tract or an STI. The urinalysis usually shows white cells, pyuria and bacteria. Red cell casts point to kidney disease.")
            ]
          }),
          S(42, "Epididymitis: clinical pearls", {
            why: "<p><b>Prehn sign</b>: pain relief when the scrotum is <b>elevated</b> while lying flat. Still get an <b>ultrasound first to exclude torsion</b>. Check older men for <b>urinary retention</b>. A <b>normal UA doesn't exclude it</b>. <b>Testicular tumors are most often misdiagnosed as epididymitis.</b> Referred pain can mimic appendicitis or diverticulitis, and stone pain can refer to the testicle.</p>",
            q: [
              Q("What is the Prehn sign?", "Pain relief when the scrotum is elevated while lying flat", ["Pain with walking", "A blue dot at the upper pole", "Loss of the cremasteric reflex"], "Lifting the scrotum while the patient lies flat takes tension off the inflamed epididymis, so pain eases. That is the Prehn sign. It favors epididymitis over torsion."),
              Q("A man with suspected epididymitis has a positive Prehn sign. What must still be done first?", "Testicular ultrasound to exclude torsion", ["Discharge on antibiotics without imaging", "A retrograde urethrogram", "Hyperbaric oxygen"], "The Prehn sign is not reliable enough to rule out torsion. A testicular ultrasound must be done first to make sure blood flow is normal. Missing torsion could cost the testis."),
              Q("Which diagnosis is most often mislabeled as epididymitis?", "Testicular tumor", ["Varicocele", "Hydrocele", "Phimosis"], "A testicular tumor can cause pain and swelling that looks like epididymitis. The deck warns that tumors are most often misdiagnosed as epididymitis. That is why persistent symptoms need follow-up."),
              Q("A man's urinalysis is clean. Does that rule out epididymitis?", "No, a normal UA doesn't exclude it", ["Yes, always", "Only if he is over 35", "Only if he is febrile"], "Not every case of epididymitis shows white cells or bacteria in the urine. A normal urinalysis does not rule it out. The diagnosis is made clinically with ultrasound.")
            ]
          }),
          S(43, "Epididymitis: differential", {
            why: "<p>Torsion, appendix torsion, orchitis, testicular cancer.</p>",
            q: [
              Q("Which is on the epididymitis differential?", "Torsion of the testicular appendix", ["Paraphimosis", "Priapism", "Straddle injury"], "Torsion of the testicular appendix causes scrotal pain and swelling that can look like epididymitis. That is why it is on the differential. Paraphimosis, priapism and straddle injuries involve the penis or perineum, not the scrotal contents.")
            ]
          }),
          S(44, "Epididymitis: ER treatment", {
            why: "<p>Same antibiotics as orchitis by age (<b>35 or under: ceftriaxone + doxycycline</b>; <b>over 35: levofloxacin or Bactrim</b>). <b>Febrile or septic → consider admission for IV antibiotics.</b> Treatment can last <b>1-3 months</b>.</p>",
            q: [
              Q("A febrile, septic man has epididymitis. What is the disposition?", "Consider hospitalization for IV antibiotics", ["Discharge with no antibiotics", "Orchiectomy", "Manual detorsion"], "Fever and septic signs mean the infection has spread beyond the epididymis into the blood. Oral antibiotics at home are not enough, so the patient should be considered for admission and IV antibiotics. Orchiectomy and detorsion are for other problems."),
              Q("How long can treatment for epididymitis last?", "1-3 months", ["One dose only", "24 hours", "Lifelong"], "The epididymis is a long coiled tube where inflammation settles slowly, so swelling and pain can last weeks. The deck says treatment and recovery may take 1-3 months. A single dose or 24 hours would not clear it.")
            ]
          })
        ],
        review: [
          Q("A 22-year-old has scrotal pain building over hours, a tender epididymis and pain relief on elevation. Ultrasound shows normal flow. Treatment?", "Ceftriaxone plus doxycycline", ["Levofloxacin alone", "Emergent orchiopexy", "Analgesics only"], "Pain building over hours, a tender epididymis, relief with elevation and normal flow on ultrasound fit epididymitis in a young man. At 22, the likely cause is gonorrhea or chlamydia. Ceftriaxone covers gonorrhea and doxycycline covers chlamydia."),
          Q("A 65-year-old with BPH has epididymitis after a cystoscopy. What else should you check?", "Urinary retention", ["Mumps titers", "A blue dot", "Sperm count"], "In older men, epididymitis often comes from urinary organisms that reach the epididymis because urine backs up. BPH and instrumentation raise that risk. Checking for retention finds the obstruction that caused the infection."),
          Q("Which history favors mumps orchitis over bacterial orchitis?", "Parotid swelling a few days before", ["A tender boggy epididymis", "Recent catheterization", "Urethral discharge"], "Mumps orchitis follows the viral parotitis by a few days. Parotid swelling before testicular swelling points to mumps. A tender boggy epididymis, catheterization or discharge point to bacterial causes.")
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
              Q("What is the most common organism in acute bacterial prostatitis?", "E. coli", ["Chlamydia", "Staph aureus", "Candida"], "Acute bacterial prostatitis usually comes from urinary bacteria that reflux into the prostate ducts. Escherichia coli, the most common urinary pathogen, is the most common cause. Chlamydia, staph and candida are much less common."),
              Q("Which is a risk factor for acute prostatitis?", "An indwelling urethral catheter", ["A varicocele", "A spermatocele", "Mumps vaccination"], "An indwelling catheter brings bacteria into the urethra and bladder, from where they can enter the prostate. That raises the risk of acute prostatitis. Varicoceles and spermatoceles do not.")
            ]
          }),
          S(47, "Picture: prostatitis", {
            pic: "<ul><li>Drawing of a normal prostate next to an inflamed, red, swollen prostate (\"Normal\" and \"Prostatitis\").</li></ul>",
            why: "<p>The inflamed gland is swollen, hot and boggy, which is why it is so tender on exam.</p>"
          }),
          S(48, "Prostatitis: clinical features", {
            why: "<p><b>Low back, perineal, suprapubic or genital pain</b>, <b>obstructive voiding symptoms</b>, frequency or dysuria, <b>pain with ejaculation</b>, fever/chills, rectal sphincter spasm, and a <b>tender, boggy prostate</b>.</p>",
            q: [
              Q("What does the prostate feel like in acute prostatitis?", "Tender and boggy", ["Hard and nodular", "Small and nontender", "Absent"], "Acute infection fills the prostate with inflammatory fluid, so it feels swollen, soft (boggy) and very tender. A hard nodular prostate suggests cancer. A small nontender gland is normal."),
              Q("Which symptom is typical of acute prostatitis?", "Perineal pain with ejaculation", ["Painless scrotal swelling", "A bag of worms", "Bloody ejaculate only"], "The prostate contracts during ejaculation, which squeezes the inflamed gland and causes perineal pain. That is a typical symptom of acute prostatitis. Painless scrotal swelling points to a hydrocele.")
            ]
          }),
          S(49, "Prostatitis: clinical pearls", {
            why: "<p>A <b>clinical diagnosis</b>: UA and culture <b>may both be negative</b>. <b>Vigorous DRE or prostate massage is contraindicated</b> (pain and risk of spreading infection). In high-risk patients (35 or under, or older with high-risk sex), send <b>STI tests</b> (urethral swab or first-void urine for gonorrhea and chlamydia).</p>",
            q: [
              Q("Why is vigorous prostate massage avoided in acute prostatitis?", "It is painful and can spread infection", ["It causes priapism", "It ruptures the urethra", "It makes the culture falsely positive"], "Vigorous massage of an acutely infected prostate is very painful. It can also push bacteria into the bloodstream and cause sepsis. That is why it is contraindicated."),
              Q("The urinalysis and culture are negative in a febrile man with a tender boggy prostate. What now?", "Treat it clinically as prostatitis", ["Rule out prostatitis", "Repeat a vigorous prostate massage", "Discharge without treatment"], "In acute prostatitis, bacteria may stay in the prostate and not show up in the urine. The deck says urinalysis and culture may both be negative. The diagnosis is clinical, so a febrile man with a tender boggy prostate is treated."),
              Q("Which test should a 30-year-old with prostatitis get?", "Gonorrhea and chlamydia testing", ["PSA", "Semen analysis", "Retrograde urethrogram"], "In younger men, prostatitis may be caused by sexually transmitted organisms. A 30-year-old should be tested for gonorrhea and chlamydia. PSA is not useful here.")
            ]
          }),
          S(50, "Prostatitis: differential", {
            why: "<p>Cystitis, BPH and overactive bladder.</p>",
            q: [
              Q("Which is on the differential for acute prostatitis?", "Benign prostatic hyperplasia", ["Testicular torsion", "Penile fracture", "Hair tourniquet"], "BPH also causes obstructive voiding symptoms like a weak stream and hesitancy. That is why it is on the differential for acute prostatitis. Testicular torsion and penile fracture do not cause these symptoms.")
            ]
          }),
          S(51, "Prostatitis: ER treatment and disposition", {
            why: "<p>Same age split (<b>35 or under: ceftriaxone + doxycycline</b>; <b>over 35: levofloxacin or Bactrim</b>), but a <b>longer course</b> than orchitis or epididymitis. <b>Most are outpatients</b>, with PCP recheck at <b>2 weeks</b> and <b>urology follow-up</b> to ensure eradication. <b>Septic vitals → admit and give IV piperacillin-tazobactam (Zosyn).</b></p>",
            q: [
              Q("Where are most patients with acute prostatitis treated?", "As outpatients", ["In the ICU", "In the OR", "In a psychiatric unit"], "Most patients with acute prostatitis are stable enough to take oral antibiotics. The deck says most can be treated as outpatients. ICU care is only for sepsis."),
              Q("A man with prostatitis has septic vital signs. What do you give?", "IV piperacillin-tazobactam (Zosyn) and admit", ["Oral nitrofurantoin and discharge", "Topical clotrimazole", "Phenylephrine"], "Septic vital signs mean the infection has spread to the blood. The patient needs admission and broad IV antibiotics like piperacillin-tazobactam. Oral drugs or topical treatments are not enough."),
              Q("When should a man with prostatitis see his PCP again?", "In about 2 weeks", ["In 1 year", "Never", "In 1 day only"], "A recheck in about 2 weeks shows whether the infection is improving. That decides whether antibiotics should continue. Waiting a year would miss a relapse."),
              Q("Why does a discharged prostatitis patient need urology follow-up?", "To ensure the infection is eradicated and manage relapse", ["To place a suprapubic tube", "To check sperm count", "To do a circumcision"], "Prostatitis can relapse or become chronic because bacteria hide in the prostate. Urology follow-up confirms the infection is cleared and manages any relapse. Circumcision and suprapubic tubes are not related.")
            ]
          }),
          S(52, "Section: Urethritis", {
            why: "<p>Discharge + dysuria in a young man = STI until proven otherwise.</p>"
          }),
          S(53, "Urethritis: pathophysiology", {
            why: "<p>Inflammation or infection of the <b>urethra</b>, usually <b>sexually transmitted</b>: <b>gonorrhea or chlamydia</b> (often both together); rarely mycoplasma, HSV or trichomonas. Most common in <b>young, sexually active men</b>.</p>",
            q: [
              Q("Which organisms usually cause urethritis?", "Gonorrhea and chlamydia, often together", ["E. coli and klebsiella", "Staph and strep", "Candida and tinea"], "Urethritis is usually caused by sexually transmitted organisms, mainly gonorrhea and chlamydia, which often occur together. That is why both are treated. Escherichia coli causes cystitis instead."),
              Q("Which is a rare cause of urethritis?", "Trichomonas", ["E. coli", "Pseudomonas", "Mumps"], "The deck lists mycoplasma, HSV and trichomonas as rarer causes of urethritis. Trichomonas is a parasite spread by sex. Escherichia coli and Pseudomonas cause UTIs, not urethritis.")
            ]
          }),
          S(54, "Picture: urethritis", {
            pic: "<ul><li>Drawing of the bladder and urethra with the urethra highlighted as inflamed.</li></ul>",
            why: "<p>The inflammation is in the tube, not the bladder, which is why discharge (not just dysuria) is the clue in men.</p>"
          }),
          S(55, "Urethritis: clinical features", {
            why: "<p>In <b>men</b>, <b>dysuria with urethral discharge</b> = urethritis. In <b>women</b>, it looks like cystitis (dysuria) but usually comes with <b>vaginal discharge or irritation</b>. Suspect <b>chlamydia</b> with vaginal discharge, a partner with urethritis, cervicitis on exam, or <b>low-grade pyuria with no bacteria</b> on UA.</p>",
            q: [
              Q("In a man, what does dysuria with a urethral discharge mean?", "Urethritis", ["Cystitis", "Kidney stone", "BPH"], "In men, dysuria plus a urethral discharge means the urethra itself is infected. That is urethritis, usually from an STI. Cystitis does not cause discharge."),
              Q("A woman has dysuria, pyuria, no bacteria on UA, and a partner with urethritis. What should you suspect?", "Chlamydia", ["E. coli cystitis", "Candida", "Kidney stones"], "Chlamydia infects the urethra and causes pyuria, but the bacteria live inside cells and do not show on a standard UA. A partner with urethritis makes an STI likely. Escherichia coli cystitis would usually show bacteria."),
              Q("How does urethritis in women differ from cystitis?", "It usually comes with vaginal discharge or irritation", ["It never causes dysuria", "It always causes fever", "It causes a bag of worms"], "In women, urethritis causes dysuria like cystitis but usually also vaginal discharge or irritation, because the STI also infects the cervix. That helps tell it apart. Cystitis does not cause discharge.")
            ]
          }),
          S(56, "Urethritis: clinical pearls", {
            why: "<p>UTIs are <b>uncommon in healthy young men</b>, so a man with urinary symptoms: <b>35 or under → most likely urethritis</b>; <b>over 35 → most likely prostatitis</b>.</p>",
            q: [
              Q("A healthy 25-year-old man has dysuria. Which diagnosis is most likely?", "Urethritis", ["Prostatitis", "Simple cystitis", "Pyelonephritis"], "UTIs are uncommon in healthy young men because of their long urethra and prostatic defenses. Dysuria in a 25-year-old man is most likely urethritis from an STI. Prostatitis is more common over 35."),
              Q("A 50-year-old man has dysuria and fever. Which diagnosis is most likely?", "Prostatitis", ["Urethritis", "Phimosis", "Spermatocele"], "In men over 35, dysuria with fever is most likely prostatitis. Urinary bacteria reach the prostate more easily in older men. Urethritis is more common in younger men.")
            ]
          }),
          S(57, "Urethritis: differential", {
            why: "<p>Cystitis, epididymitis, prostatitis, chemical irritation, excessive masturbation.</p>",
            q: [
              Q("Which non-infectious cause is on the urethritis differential?", "Chemical irritation", ["Testicular torsion", "Varicocele", "Hernia"], "Soaps, spermicides and other chemicals can irritate the urethra and cause urethritis symptoms without infection. That is why chemical irritation is on the differential. Torsion and varicocele do not affect the urethra.")
            ]
          }),
          S(58, "Urethritis: ER treatment", {
            why: "<p>Diagnose clinically from the <b>sexual history and symptoms</b>; UA (pyuria, bacteriuria); <b>urethral or vaginal swab</b> for chlamydia and gonorrhea. Treat with <b>ceftriaxone IM once + doxycycline</b> (covers both). <b>Failure to respond = reinfection or superinfection.</b></p>",
            q: [
              Q("What treatment covers both gonorrhea and chlamydia urethritis?", "Ceftriaxone plus doxycycline", ["Levofloxacin alone", "Nitrofurantoin", "Clindamycin alone"], "Gonorrhea and chlamydia often occur together. Ceftriaxone covers gonorrhea and doxycycline covers chlamydia. Levofloxacin alone misses resistant gonorrhea."),
              Q("A man treated for urethritis still has symptoms. What does the deck say this suggests?", "Reinfection or superinfection", ["Testicular torsion", "Treatment always works, so it is psychogenic", "Prostate cancer"], "If symptoms persist after treatment, the patient may have been reinfected by an untreated partner or have another organism. The deck says this suggests reinfection or superinfection. Partners must also be treated."),
              Q("Which test confirms the cause of urethritis?", "Urethral or vaginal swab for chlamydia and gonorrhea", ["Testicular ultrasound", "CT abdomen", "Bladder scan"], "A urethral or vaginal swab tests directly for gonorrhea and chlamydia. That confirms the cause. Ultrasound and CT do not detect STIs.")
            ]
          })
        ],
        review: [
          Q("A 45-year-old has fever, perineal pain and a tender boggy prostate; UA is normal. Which antibiotic fits?", "Levofloxacin", ["Ceftriaxone plus doxycycline", "Clotrimazole", "No antibiotic"], "In men over 35, prostatitis is usually from urinary organisms. Levofloxacin covers them and penetrates the prostate. A normal UA does not rule out prostatitis."),
          Q("A 20-year-old has dysuria and urethral discharge. Treatment?", "Ceftriaxone plus doxycycline", ["Levofloxacin", "Bactrim", "Phenazopyridine alone"], "Dysuria and urethral discharge in a young man is urethritis, usually from gonorrhea and chlamydia. Ceftriaxone plus doxycycline covers both. Levofloxacin and Bactrim do not reliably cover gonorrhea."),
          Q("Which of the four infections in LO 3 has the most common cause of adult scrotal pain?", "Epididymitis", ["Urethritis", "Prostatitis", "Orchitis"], "The deck names epididymitis as the most common cause of scrotal pain in adults. It is far more common than orchitis or prostatitis. Urethritis does not cause scrotal pain.")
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
              Q("In paraphimosis, where is the foreskin?", "Retracted behind the glans and stuck there", ["Stuck forward over the glans", "Missing after circumcision", "Wrapped by a hair"], "In paraphimosis, the foreskin has been pulled back behind the glans and cannot be returned. It forms a tight band that traps the glans. Phimosis is a foreskin stuck forward.")
            ]
          }),
          S(61, "Paraphimosis: pathophysiology", {
            why: "<p>A <b>retracted foreskin trapped behind the glans that can't be reduced</b> (uncircumcised or partly circumcised). Untreated: <b>edema and venous engorgement</b> of the glans → <b>arterial occlusion and necrosis</b>.</p>",
            q: [
              Q("What is paraphimosis?", "A retracted foreskin trapped behind the glans that cannot be reduced", ["Inability to retract the foreskin", "Inflammation of the glans only", "A hair wrapped around the penis"], "Paraphimosis is a retracted foreskin that is trapped behind the glans and cannot be reduced. The tight ring squeezes the glans. Phimosis is the inability to retract the foreskin."),
              Q("What is the danger of untreated paraphimosis?", "Venous engorgement leading to arterial occlusion and necrosis", ["Infertility from varicocele", "Kidney stones", "Testicular torsion"], "The tight band first blocks venous outflow, so the glans swells. As swelling increases, arterial inflow is cut off. Without treatment, the glans can die.")
            ]
          }),
          S(62, "Paraphimosis: clinical features", {
            why: "<p>Pain, edema, erythema and a <b>constricting band just behind the head</b>; the <b>shaft is flaccid and normal</b> (which separates it from priapism).</p>",
            q: [
              Q("What does the penile shaft look like in paraphimosis?", "Flaccid and unaffected", ["Rigidly erect", "Angulated and bruised", "Black and necrotic"], "In paraphimosis, only the glans and the tight band of foreskin are swollen. The penile shaft is flaccid and normal. A rigid shaft would suggest priapism."),
              Q("What is the key exam finding in paraphimosis?", "A restricting band of tissue just behind the glans", ["A blue dot", "A bag of worms", "Blood at the meatus"], "The trapped foreskin forms a tight, swollen ring just behind the glans. That restricting band is the key exam finding. A blue dot or bag of worms belongs to scrotal conditions.")
            ]
          }),
          S(63, "Paraphimosis: clinical pearl", {
            why: "<p><b>Emergent reduction</b>, or the glans can necrose and <b>autoamputate</b>.</p>",
            q: [
              Q("Why is paraphimosis an emergency?", "Without emergent reduction it can cause necrosis and autoamputation", ["It spreads cancer", "It causes kidney failure in hours", "It always causes sepsis"], "The band of foreskin strangles the glans, cutting off its blood supply. Without emergent reduction, the glans can become necrotic and autoamputate. That is why it is an emergency.")
            ]
          }),
          S(64, "Paraphimosis: differential", {
            why: "<p>Phimosis, balanitis, <b>hair tourniquet</b>, contact dermatitis, urticaria.</p>",
            q: [
              Q("Which is on the differential for paraphimosis?", "Hair tourniquet", ["Varicocele", "Prostatitis", "Spermatocele"], "A hair tourniquet is a hair wrapped tightly around the penis, creating a constricting band like paraphimosis. That is why it is on the differential. Varicocele and prostatitis do not cause a band.")
            ]
          }),
          S(65, "Paraphimosis: ER treatment", {
            why: "<p>Analgesics and an <b>emergent urology consult</b> for reduction, then <b>circumcision</b> referral once reduced. If there is <b>arterial compromise</b> and no urologist is available, the <b>ER provider incises the band</b>: first <b>squeeze the glans firmly for 5 minutes</b> to shrink the swelling and try to reduce; then local anesthetic and a <b>vertical incision</b> of the constricting band.</p>",
            q: [
              Q("What is the first maneuver to reduce paraphimosis?", "Squeeze the glans firmly to reduce swelling, then pull the foreskin forward", ["Retract the foreskin further", "Apply topical steroids for 6 weeks", "Inject phenylephrine"], "Firmly squeezing the glans pushes the edema out, making it smaller. Then the foreskin can be pulled forward over it. Retracting the foreskin further would make it worse."),
              Q("Paraphimosis with arterial compromise and no urologist available. What does the ER provider do?", "Incise the constricting band vertically under local anesthesia", ["Wait for urology no matter what", "Discharge with steroid cream", "Place a Foley and wait"], "If arterial blood flow is compromised and no urologist is available, waiting could cost the glans. The ER provider should make a vertical incision in the constricting band under local anesthesia. That releases the pressure and restores blood flow."),
              Q("After a paraphimosis is reduced, what referral follows?", "Urology for circumcision", ["Psychiatry", "Cardiology", "Dermatology for biopsy"], "Paraphimosis can recur if the foreskin remains. Circumcision removes the foreskin and prevents recurrence. That is why urology referral follows.")
            ]
          }),
          S(66, "Picture: phimosis", {
            pic: "<ul><li>Photo of a penis whose foreskin is tight over the glans with a small opening.</li></ul>",
            why: "<p>The foreskin stays <b>forward over the glans</b> with a pinhole opening.</p>"
          }),
          S(67, "Phimosis: pathophysiology", {
            why: "<p><b>Inability to retract the foreskin</b> back over the glans, from <b>congenital adhesions</b>, <b>infection (poor hygiene)</b> or inflammation. Usually <b>young boys under 6</b>.</p>",
            q: [
              Q("What is phimosis?", "Inability to retract the foreskin over the glans", ["A retracted foreskin stuck behind the glans", "Inflammation of the glans", "A curved erection"], "Phimosis is when the foreskin cannot be pulled back over the glans. It is the opposite of paraphimosis, where the foreskin is stuck behind. It may be congenital or from scarring."),
              Q("Which is a cause of phimosis?", "Infection from poor hygiene", ["Sickle cell disease", "Pelvic fracture", "Varicocele"], "Infection from poor hygiene can scar the foreskin opening, making it tight. Congenital adhesions and inflammation are other causes. Sickle cell disease and varicocele do not.")
            ]
          }),
          S(68, "Phimosis: clinical features", {
            why: "<p>Can't retract the foreskin, <b>irritation or bleeding</b> from the preputial opening, dysuria, <b>painful erection</b>, and <b>urinary retention</b>.</p>",
            q: [
              Q("Which complication of phimosis may need emergency care?", "Urinary retention", ["Testicular infarction", "Hematospermia", "Varicocele"], "A tight foreskin opening can block urine flow. That can cause urinary retention, which may need emergency care. Testicular infarction and varicocele are unrelated.")
            ]
          }),
          S(69, "Phimosis: clinical pearls", {
            why: "<p>Not being able to fully retract the foreskin is <b>normal up to age 4-5</b>. <b>Forcing it back can cause paraphimosis</b>, a true emergency.</p>",
            q: [
              Q("A 3-year-old's foreskin won't fully retract and he has no symptoms. What is this?", "Normal for his age", ["An emergency needing incision", "Paraphimosis", "Fournier's gangrene"], "It is normal for boys up to 4-5 years old to be unable to fully retract the foreskin. The foreskin naturally loosens with age. No treatment is needed without symptoms."),
              Q("What can happen if a parent forcibly retracts a tight foreskin?", "Paraphimosis", ["Varicocele", "Hydrocele", "Priapism"], "Forcing a tight foreskin back can trap it behind the glans. That causes paraphimosis, a true emergency. Parents should never forcibly retract it.")
            ]
          }),
          S(70, "Phimosis: differential", {
            why: "<p>Paraphimosis, balanitis, hair tourniquet.</p>",
            q: [
              Q("Which is on the phimosis differential?", "Balanitis", ["Spermatocele", "Epididymitis", "Urethral rupture"], "Balanitis inflames the glans and foreskin, which can make retraction difficult and mimic phimosis. Repeated balanitis can also cause scarring and phimosis. Spermatoceles and epididymitis are scrotal.")
            ]
          }),
          S(71, "Phimosis: treatment", {
            why: "<p>Treat any <b>infection</b> (UTI or STI antibiotics), <b>stretching exercises</b> of the prepuce, <b>topical steroid</b> (<b>betamethasone</b> cream for weeks), and <b>urology referral for circumcision</b>.</p>",
            q: [
              Q("Which topical drug is used for phimosis?", "Betamethasone cream", ["Clotrimazole cream", "Bacitracin", "Nair"], "Betamethasone is a topical steroid that thins and softens the tight foreskin. That makes it easier to retract with stretching. Clotrimazole treats yeast, not tightness."),
              Q("What is the definitive treatment of phimosis?", "Circumcision by a urologist", ["Incising the band in the ER", "Orchiopexy", "Suprapubic catheter"], "Circumcision removes the foreskin entirely. That solves phimosis for good. Incising a band is for paraphimosis.")
            ]
          }),
          S(72, "Section: Balanitis and balanoposthitis", {
            why: "<p>Inflammation of the head, the foreskin, or both.</p>"
          }),
          S(73, "Balanitis: definitions", {
            why: "<p><b>Balanitis</b> = glans only. <b>Posthitis</b> = foreskin only. <b>Balanoposthitis</b> = both.</p>",
            q: [
              Q("What is balanoposthitis?", "Inflammation of both the glans and foreskin", ["Inflammation of the glans only", "Inflammation of the foreskin only", "A trapped retracted foreskin"], "Balano means glans and posth means foreskin. Balanoposthitis is inflammation of both. Balanitis is the glans only."),
              Q("What is posthitis?", "Inflammation isolated to the foreskin", ["Inflammation of the prostate", "Inflammation of the glans only", "Inflammation of the epididymis"], "Posthitis is inflammation isolated to the foreskin (prepuce). Balanitis involves the glans only. Balanoposthitis involves both.")
            ]
          }),
          S(74, "Balanitis: causes", {
            why: "<p>Tracks with <b>circumcision rates</b> (more common in uncircumcised men). <b>Poor hygiene is the most common cause</b>, but <b>over-washing with soaps</b> can also inflame it. Others: <b>contact dermatitis</b> (soaps, detergents, perfumes), <b>candida</b> (elderly or immunosuppressed), and <b>STIs</b> in teens and young adults.</p>",
            q: [
              Q("What is the most common cause of balanitis?", "Poor hygiene", ["Sickle cell disease", "Trauma", "Varicocele"], "Poor hygiene lets smegma, sweat and bacteria build up under the foreskin. That irritates the glans and causes balanitis. Trauma and sickle cell disease are not common causes."),
              Q("Candida balanitis is most common in which patients?", "The elderly or immunosuppressed", ["Healthy teens", "Newborns only", "Runners"], "Candida is a yeast that grows when immunity is low. Elderly and immunosuppressed patients are most at risk for candidal balanitis. Healthy teens rarely get it."),
              Q("Can too much washing cause balanitis?", "Yes, aggressive soap use can trigger inflammation", ["No, only poor hygiene can", "Only in women", "Only with antibiotics"], "Aggressive washing with soaps can strip the skin and cause irritation. The deck lists overaggressive hygiene as a trigger for balanitis. Both too little and too much washing can cause it.")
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
              Q("Which finding is typical of balanitis?", "Itchy small red lesions with a thick purulent exudate", ["A horizontal testis", "Crepitus and bullae", "A bag of worms"], "Balanitis causes itchy, small red lesions on the glans with a thick purulent discharge. That is the typical picture. A horizontal testis and crepitus belong to other conditions."),
              Q("Why can balanitis cause urinary retention?", "The patient avoids urinating because it hurts", ["The urethra ruptures", "The prostate swells", "The bladder is paralyzed"], "Balanitis makes urination painful. The patient may hold urine to avoid the pain. That can lead to urinary retention.")
            ]
          }),
          S(78, "Balanitis: clinical pearls", {
            why: "<p>Don't force the foreskin back in young boys (<b>paraphimosis</b>). A <b>warm bath</b> helps a child urinate if there's no obstruction. <b>Candida balanitis can be the first sign of undiagnosed immunosuppression (diabetes, HIV).</b></p>",
            q: [
              Q("A man has recurrent candidal balanitis. What should you look for?", "An undiagnosed immunosuppressive disease such as diabetes", ["A varicocele", "Testicular torsion", "A kidney stone"], "Candida grows when the immune system is weak or blood sugar is high. Recurrent candidal balanitis may be a sign of undiagnosed diabetes or other immunosuppression. That should be checked."),
              Q("A child with balanitis won't urinate because it stings. What simple measure helps?", "Sitting in a warm bath", ["Retracting the foreskin forcefully", "Ice packs on the penis", "Immediate suprapubic tube"], "Sitting in warm water relaxes the child and dilutes the urine, so urination hurts less. That helps him void when there is no obstruction. Forcing the foreskin back could cause paraphimosis.")
            ]
          }),
          S(79, "Balanitis: differential", {
            why: "<p>Psoriasis or eczema, carcinoma, reactive arthritis, fixed drug eruption, phimosis or paraphimosis.</p>",
            q: [
              Q("Which is on the balanitis differential?", "Fixed drug eruption", ["Testicular torsion", "Varicocele", "Inguinal hernia"], "A fixed drug eruption is a skin reaction to a medication that recurs in the same spot, often the glans. It can look like balanitis. Testicular torsion and varicocele are scrotal.")
            ]
          }),
          S(80, "Balanitis: diagnosis", {
            why: "<p>Usually <b>clinical</b>. <b>Don't retract the prepuce</b> (paraphimosis). Ask about <b>immunosuppression (DM, HIV)</b>, check for <b>inguinal nodes</b>, <b>KOH swab</b> for candida (hyphae), <b>UA and culture</b> for UTI, <b>urethral swab</b> for STIs.</p>",
            q: [
              Q("Which test looks for candida in balanitis?", "KOH swab for hyphae", ["Retrograde urethrogram", "Scrotal ultrasound", "Blood culture"], "A KOH swab dissolves skin cells so yeast hyphae can be seen under the microscope. That confirms candida. Imaging and blood cultures do not."),
              Q("Which history matters most in balanitis?", "Immunosuppression such as diabetes or HIV", ["Recent bicycle accident", "Sickle cell disease", "Mumps exposure"], "Immunosuppression from diabetes or HIV makes candida balanitis more likely. Asking about it guides diagnosis and treatment. Recent trauma or mumps are not relevant.")
            ]
          }),
          S(81, "Balanitis: treatment", {
            why: "<p><b>Warm soaks</b> twice a day plus treatment by cause: <b>candida → clotrimazole or miconazole cream</b>; <b>bacterial (cellulitis) → topical bacitracin</b> (oral or IV if severe); <b>contact dermatitis → hydrocortisone cream and avoid the irritant</b>. Teach hygiene, <b>mini straight cath</b> for retention, urology consult.</p>",
            q: [
              Q("Which treatment fits candidal balanitis?", "Clotrimazole or miconazole cream", ["Bacitracin ointment", "Hydrocortisone only", "Ceftriaxone IM"], "Candidal balanitis is a yeast infection. Topical azoles like clotrimazole or miconazole kill yeast. Bacitracin treats bacteria."),
              Q("Which treatment fits balanitis from a new detergent?", "Hydrocortisone cream and avoiding the irritant", ["Clotrimazole cream", "IV vancomycin", "Circumcision today"], "Balanitis from a new detergent is contact dermatitis, an irritant or allergic reaction. Hydrocortisone cream calms the inflammation, and avoiding the irritant removes the cause. Antifungals or antibiotics are not needed."),
              Q("Which treatment fits bacterial balanitis with mild cellulitis?", "Topical bacitracin", ["Topical miconazole", "Topical betamethasone", "Phenylephrine injection"], "Bacterial balanitis with mild cellulitis is treated with a topical antibiotic like bacitracin. Severe cases need oral or IV antibiotics. Antifungals and steroids do not treat bacteria."),
              Q("A child with balanitis is in urinary retention. What does the deck suggest?", "Mini straight catheterization", ["Forced foreskin retraction", "Suprapubic tube in every case", "Watchful waiting for days"], "A child with balanitis may be in retention because urinating hurts. A small straight catheter drains the bladder and relieves retention. Forcing the foreskin back could cause paraphimosis.")
            ]
          })
        ],
        review: [
          Q("Foreskin stuck behind a swollen glans with a flaccid shaft. What is it?", "Paraphimosis", ["Phimosis", "Priapism", "Balanitis"], "A foreskin stuck behind a swollen glans with a flaccid shaft is paraphimosis. The tight band strangles the glans. Phimosis is a foreskin stuck forward."),
          Q("Which of the three foreskin problems is a true emergency?", "Paraphimosis", ["Phimosis in a 3-year-old", "Mild balanitis", "Posthitis"], "Paraphimosis can cut off blood flow and cause necrosis and autoamputation of the glans. That makes it a true emergency. Phimosis in a toddler and mild balanitis are not."),
          Q("An 8-year-old can't retract a scarred foreskin and has painful erections and dribbling. Plan?", "Topical steroid, stretching and urology for circumcision", ["Squeeze and incise the band in the ER", "Clotrimazole only", "Observation, it's normal"], "In an older child with scarred phimosis causing painful erections and dribbling, the foreskin is pathologically tight. Topical steroid and stretching help, and urology referral for circumcision gives a definitive fix. Incising a band is for paraphimosis.")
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
              Q("Where does the fluid collect in a hydrocele?", "Between the layers of the tunica vaginalis", ["Inside the epididymal head", "In the pampiniform plexus", "Inside the testis"], "A hydrocele is fluid that collects between the two layers of the tunica vaginalis around the testis. That is why it surrounds the testis and transilluminates. A spermatocele is a cyst in the epididymal head."),
              Q("What causes a communicating hydrocele?", "Failure of the processus vaginalis to close", ["Incompetent spermatic vein valves", "Infected hair follicles", "A twisted appendix testis"], "The processus vaginalis normally closes after the testis descends. If it stays open, peritoneal fluid can flow into the scrotum, creating a communicating hydrocele. Faulty vein valves cause varicoceles."),
              Q("Where does the fluid come from in a non-communicating hydrocele?", "The mesothelial lining of the tunica vaginalis", ["The peritoneal cavity", "The bladder", "The spermatic veins"], "In a non-communicating hydrocele, the processus vaginalis is closed, so fluid cannot come from the abdomen. The mesothelial lining of the tunica vaginalis produces the fluid. It is often a reaction to inflammation or injury.")
            ]
          }),
          S(84, "Pictures: hydrocele", {
            pic: "<ul><li>Photo of an infant's swollen scrotum, and the same scrotum glowing red when a light is shone through it (transillumination).</li></ul>",
            why: "<p>Light passes through fluid, so a hydrocele <b>transilluminates</b>.</p>",
            q: [
              Q("What happens when light is shone through a hydrocele?", "It transilluminates (glows)", ["It stays dark", "A blue dot appears", "It shows a bag of worms"], "Clear fluid lets light pass through. Shining a light on a hydrocele makes it glow. A solid mass would stay dark.")
            ]
          }),
          S(85, "Communicating vs noncommunicating hydrocele", {
            pic: "<ul><li>Two drawings: a communicating hydrocele with an open (patent) processus vaginalis connecting the abdomen to the fluid around the testis, and a noncommunicating hydrocele with the processus closed (nonpatent).</li></ul>",
            why: "<p>Open channel (patent processus) = communicating; closed channel = noncommunicating.</p>",
            q: [
              Q("A hydrocele that connects to the abdomen has what kind of processus vaginalis?", "Patent (open)", ["Nonpatent (closed)", "Absent", "Twisted"], "A communicating hydrocele has a patent (open) processus vaginalis, connecting the scrotum to the abdomen. Fluid can move back and forth. A closed processus means a non-communicating hydrocele.")
            ]
          }),
          S(86, "Hydrocele: clinical features", {
            why: "<p>Develops <b>gradually</b>, <b>painless</b>, a <b>soft, fluid-filled scrotum</b> that <b>transilluminates</b>.</p>",
            q: [
              Q("Which description fits a hydrocele?", "Gradual, painless, soft scrotal swelling that transilluminates", ["Sudden painful swelling with a horizontal testis", "Bag of worms that shrinks lying down", "Crepitus with bullae"], "A hydrocele is fluid that builds up slowly, so it is usually painless and soft, and it transilluminates. Sudden painful swelling suggests torsion. A bag of worms is a varicocele.")
            ]
          }),
          S(87, "Hydrocele: clinical pearls", {
            why: "<p>Communicating hydroceles are often <b>asymptomatic</b>. Some <b>testicular tumors have a reactive hydrocele</b>, so a hydrocele in an adult needs the testis checked.</p>",
            q: [
              Q("Why get an ultrasound for a new hydrocele in an adult man?", "Testicular tumors can have a reactive hydrocele", ["To look for a varicocele only", "To check bladder volume", "To check for priapism"], "About 10% of testicular tumors cause a reactive hydrocele. The fluid can hide the tumor on exam. Ultrasound looks through the fluid to check the testis.")
            ]
          }),
          S(88, "Hydrocele: differential", {
            why: "<p>Epididymitis, orchitis, testicular tumor, trauma, hernia, CHF, lymphedema.</p>",
            q: [
              Q("Which systemic condition is on the hydrocele differential?", "CHF", ["Sickle cell disease", "Leukemia", "Mumps"], "Congestive heart failure causes fluid overload, which can collect in the scrotum. That can look like a hydrocele. Sickle cell disease and leukemia are not on the list.")
            ]
          }),
          S(89, "Hydrocele: treatment", {
            why: "<p>Look for the <b>underlying cause</b> (reactive hydroceles resolve when it's treated); <b>ultrasound</b> shows what the mass is. <b>Under 1 year: supportive</b>, since newborn hydroceles usually <b>resolve by the first birthday</b>. Urology for <b>surgical repair</b> of <b>communicating hydroceles persisting past age 1</b> and <b>symptomatic or skin-compromising idiopathic hydroceles</b>.</p>",
            q: [
              Q("How is a hydrocele in a 4-month-old managed?", "Supportively; most resolve by the first birthday", ["Emergent surgery", "Antibiotics", "Needle aspiration in the ER"], "Most infant hydroceles come from fluid left after the processus vaginalis closes, and the fluid is slowly absorbed. They usually resolve by the first birthday. Surgery is not needed unless they persist."),
              Q("Which hydrocele needs surgical repair?", "A communicating hydrocele still present after age 1", ["Any newborn hydrocele", "A reactive hydrocele with epididymitis", "A hydrocele that transilluminates"], "A communicating hydrocele that persists after age 1 means the processus vaginalis will not close on its own. Fluid can keep flowing and a hernia can develop. Surgery closes the opening."),
              Q("What happens to a reactive hydrocele once its cause is treated?", "It usually resolves", ["It always needs surgery", "It turns into a varicocele", "It becomes a spermatocele"], "A reactive hydrocele is caused by an underlying condition like epididymitis or a tumor. Once the cause is treated, the fluid stops forming and is absorbed. It does not need surgery.")
            ]
          }),
          S(90, "Section: Varicocele", {
            why: "<p>A bag of worms that hurts fertility.</p>"
          }),
          S(91, "Varicocele: pathophysiology", {
            why: "<p><b>Dilated pampiniform plexus</b> from <b>defective vein valves</b>. Usually <b>left-sided</b>, first appears at <b>puberty</b>, may grow, and <b>decreases fertility</b>.</p>",
            q: [
              Q("What is a varicocele?", "Dilated pampiniform plexus veins from faulty valves", ["Fluid in the tunica vaginalis", "A cyst of the epididymal head", "A twisted testis"], "A varicocele is dilated veins of the pampiniform plexus around the testis. Faulty valves let blood pool and stretch the veins. Fluid in the tunica vaginalis is a hydrocele."),
              Q("Which side is a varicocele usually on?", "Left", ["Right", "Always both", "It varies equally"], "The left testicular vein drains into the left renal vein at a right angle, which raises pressure. The right drains straight into the vena cava. That is why varicoceles are usually on the left."),
              Q("Which long-term problem does a varicocele cause?", "Decreased fertility", ["Testicular cancer", "Kidney failure", "Priapism"], "Pooled warm blood around the testis raises its temperature. Sperm production needs a cooler temperature, so fertility decreases. Varicoceles do not cause cancer or kidney failure.")
            ]
          }),
          S(92, "Picture: varicocele", {
            pic: "<ul><li>Drawing of the testis with a tangle of dilated blue veins above it; the varicocele, vas deferens, epididymis and testis are labeled.</li></ul>",
            why: "<p>The tangle of veins sits <b>above the testis</b> along the cord.</p>"
          }),
          S(93, "Varicocele: clinical features", {
            why: "<p>May be asymptomatic, or a <b>dull, aching</b> pain and <b>fullness when standing or with Valsalva</b> that is <b>relieved lying down</b>.</p>",
            q: [
              Q("When does a varicocele feel worse?", "Standing or with Valsalva, better lying down", ["Lying flat, better standing", "Only during sleep", "Only after urination"], "The faulty valves let blood pool when gravity pulls it down, so standing or straining (Valsalva) fills the veins more. Lying down lets them drain, so the swelling and ache improve. That positional change is classic for a varicocele.")
            ]
          }),
          S(94, "Varicocele: clinical pearls", {
            why: "<p>\"<b>Bag of worms</b>\". A <b>right-sided or bilateral</b> varicocele needs evaluation for <b>IVC obstruction</b>, because the <b>right gonadal vein drains directly into the IVC</b>. Decreased fertility.</p>",
            q: [
              Q("How is a varicocele classically described on exam?", "A bag of worms", ["A blue dot", "A boggy prostate", "A snapping sound"], "The dilated, twisting veins of the pampiniform plexus feel like a bag of worms above the testis. That classic description identifies a varicocele. A blue dot is appendix torsion."),
              Q("A new right-sided varicocele should prompt evaluation for what?", "Inferior vena cava obstruction", ["Testicular torsion", "Mumps", "Urethral rupture"], "The right gonadal vein drains straight into the inferior vena cava at an angle that rarely causes backup. A new right-sided varicocele suggests something is blocking the IVC, such as a tumor or clot. That needs evaluation."),
              Q("Why does a right-sided varicocele raise concern?", "The right gonadal vein empties directly into the IVC", ["The right testis has no veins", "Right varicoceles are always cancer", "It means torsion"], "Because the right gonadal vein empties directly into the IVC, a right-sided varicocele means pressure is backing up from the IVC. That can come from a tumor or thrombosis. Left-sided varicoceles are common and usually harmless.")
            ]
          }),
          S(95, "Varicocele: differential", {
            why: "<p>Epididymitis, orchitis, testicular tumor, hernia, hydrocele.</p>",
            q: [
              Q("Which is on the varicocele differential?", "Inguinal hernia", ["Paraphimosis", "Penile fracture", "Prostatitis"], "An inguinal hernia also makes a mass above the testis that gets bigger with straining. That is why it is on the varicocele differential. Paraphimosis and penile fracture involve the penis.")
            ]
          }),
          S(96, "Varicocele: treatment", {
            why: "<p><b>Adolescents and young men</b>, especially with a <b>smaller testis on that side</b>: <b>surgical ligation or venous embolization</b>. An <b>older man who has finished his family</b> with mild discomfort: <b>scrotal support and NSAIDs</b>.</p>",
            q: [
              Q("A 17-year-old has a varicocele and a smaller left testis. What is indicated?", "Surgical ligation or venous embolization", ["Scrotal support only", "Antibiotics", "Needle aspiration"], "A varicocele in a young man with a smaller testis on the same side means it is harming testicular growth and future fertility. Surgical ligation or embolization stops the pooling. Scrotal support alone does not protect fertility."),
              Q("A 60-year-old who has finished his family has mild varicocele discomfort. Plan?", "Scrotal support and NSAIDs", ["Emergent ligation", "Orchiectomy", "IV antibiotics"], "In an older man who does not want more children, fertility is not a concern. Mild discomfort can be managed with scrotal support and NSAIDs. Surgery is not needed.")
            ]
          }),
          S(97, "Section: Epididymal cyst / spermatocele", {
            why: "<p>A harmless cyst on the head of the epididymis.</p>"
          }),
          S(98, "Spermatocele: pathophysiology", {
            why: "<p>A <b>fluid-filled cyst of the epididymal head (caput)</b> that may contain <b>nonviable sperm</b>. <b>2 cm or less = epididymal cyst; over 2 cm = spermatocele.</b></p>",
            q: [
              Q("What separates an epididymal cyst from a spermatocele?", "Size: over 2 cm is a spermatocele", ["Location in the testis", "Presence of pain", "Whether it transilluminates"], "Both are fluid cysts in the epididymal head, and the deck uses size to separate them. A cyst 2 cm or smaller is an epididymal cyst, and over 2 cm is a spermatocele. Both transilluminate and are usually painless."),
              Q("Where does a spermatocele arise?", "The head of the epididymis", ["Inside the testis", "The pampiniform plexus", "The inguinal canal"], "A spermatocele is a fluid-filled cyst in the head (caput) of the epididymis. It sits above and separate from the testis. That is why it can be felt apart from the testis.")
            ]
          }),
          S(99, "Picture: spermatocele", {
            pic: "<ul><li>Drawing of a testis with a round cyst above it at the head of the epididymis (spermatocele, epididymis, ductus deferens, testicles labeled).</li></ul>",
            why: "<p>The cyst sits <b>above and separate from the testis</b>.</p>"
          }),
          S(100, "Spermatocele: clinical features", {
            why: "<p>Usually <b>asymptomatic</b>; a <b>soft, round mass in the epididymal head, distinct from the testis</b>.</p>",
            q: [
              Q("How does a spermatocele feel on exam?", "A soft, round mass in the epididymal head, separate from the testis", ["A hard mass within the testis", "A bag of worms", "A tender boggy prostate"], "A spermatocele is a soft, round cyst in the epididymal head, separate from the testis. That separation is the key finding. A hard mass in the testis suggests a tumor.")
            ]
          }),
          S(101, "Spermatocele: clinical pearls", {
            why: "<p>A <b>firm</b> mass needs ultrasound for <b>epididymal cystadenoma</b>. <b>Testicular tumors are within the testis and don't transilluminate.</b> Spermatoceles <b>don't affect fertility</b>.</p>",
            q: [
              Q("Which feature points to a testicular tumor rather than a spermatocele?", "A mass within the testis that does not transilluminate", ["A soft mass above the testis", "A mass that transilluminates", "A mass under 2 cm"], "Testicular tumors are solid masses within the testis, so light does not pass through them. A spermatocele is a fluid cyst above the testis that transilluminates. That difference is key."),
              Q("Does a spermatocele affect fertility?", "No", ["Yes, always", "Only on the left", "Only if over 2 cm"], "A spermatocele is a cyst in the epididymis that does not block sperm flow. The deck says it does not affect fertility. Varicoceles can."),
              Q("A spermatocele feels firm. What should you order?", "Ultrasound to rule out epididymal cystadenoma", ["Nothing", "Urine culture only", "CT head"], "A spermatocele should be soft. A firm epididymal mass could be an epididymal cystadenoma or another tumor. Ultrasound shows whether it is a cyst or solid.")
            ]
          }),
          S(102, "Spermatocele: differential", {
            why: "<p>Epididymal cystadenoma, epididymitis, orchitis, tumor, hernia, hydrocele, varicocele.</p>",
            q: [
              Q("Which benign tumor is on the spermatocele differential?", "Epididymal cystadenoma", ["Seminoma", "Renal cell carcinoma", "Lipoma of the cord only"], "An epididymal cystadenoma is a benign tumor of the epididymis that can feel like a firm spermatocele. That is why it is on the differential. Seminoma is a malignant testicular tumor.")
            ]
          }),
          S(103, "Spermatocele: treatment", {
            why: "<p><b>Urology referral</b>; <b>surgical excision</b> only to relieve discomfort.</p>",
            q: [
              Q("When is a spermatocele removed?", "When it causes discomfort", ["Always, because it is cancer", "Never", "Only in children"], "Spermatoceles are benign and do not affect fertility. They are removed only when they cause discomfort. Most are left alone.")
            ]
          }),
          S(104, "Section: Scrotal edema", {
            why: "<p>The skin itself is swollen, usually from a body-wide fluid problem.</p>"
          }),
          S(105, "Scrotal edema: pathophysiology", {
            why: "<p>Swelling from <b>expanded interstitial fluid</b>, usually from <b>heart failure or nephrotic syndrome</b>.</p>",
            q: [
              Q("Which conditions usually cause scrotal edema?", "Heart failure or nephrotic syndrome", ["Mumps or gonorrhea", "Torsion or trauma", "Sickle cell or leukemia"], "Heart failure and nephrotic syndrome cause body-wide fluid overload. The loose scrotal tissue fills with fluid easily. That causes scrotal edema.")
            ]
          }),
          S(106, "Picture: scrotal edema", {
            pic: "<ul><li>Drawing of a markedly swollen scrotum and penis.</li></ul>",
            why: "<p>The whole scrotal wall is puffy, not just one structure inside.</p>"
          }),
          S(107, "Scrotal edema: clinical features", {
            why: "<p>Usually <b>painless</b> (may feel <b>tight</b>); the skin is <b>taut with pitting edema</b>.</p>",
            q: [
              Q("What does scrotal edema look like?", "Taut scrotal skin with pitting edema", ["A bag of worms", "A blue dot", "A fluctuant red abscess"], "Scrotal edema is fluid in the scrotal tissue, so the skin becomes tight and pits when pressed. That is the typical picture. A bag of worms is a varicocele.")
            ]
          }),
          S(108, "Scrotal edema: clinical pearl", {
            why: "<p>Get an <b>ultrasound</b> to check the testes underneath.</p>",
            q: [
              Q("What test checks for testicular problems hidden by scrotal edema?", "Scrotal ultrasound", ["Retrograde urethrogram", "KOH swab", "Bladder scan"], "Scrotal swelling can hide a testicular problem like a tumor or torsion. Ultrasound looks through the swelling to check the testes. That is why it is done.")
            ]
          }),
          S(109, "Scrotal edema: differential", {
            why: "<p>CHF, lymphedema, hydrocele, allergic reaction, anasarca.</p>",
            q: [
              Q("Which is on the scrotal edema differential?", "Anasarca", ["Priapism", "Urethritis", "Spermatocele"], "Anasarca is body-wide edema from severe fluid overload. It includes the scrotum. That is why it is on the differential.")
            ]
          }),
          S(110, "Scrotal edema: treatment", {
            why: "<p>Treat the <b>underlying cause</b> and <b>elevate the scrotum</b>.</p>",
            q: [
              Q("How is scrotal edema treated?", "Treat the underlying cause and elevate the scrotum", ["Emergent surgery", "Antibiotics for 3 months", "Manual detorsion"], "Scrotal edema comes from a systemic cause like heart failure or nephrotic syndrome. Treating the cause removes the extra fluid, and elevating the scrotum helps it drain. Surgery is not needed.")
            ]
          })
        ],
        review: [
          Q("Painless scrotal swelling in a baby that glows with a penlight. What is it?", "Hydrocele", ["Varicocele", "Spermatocele", "Testicular tumor"], "A hydrocele is fluid around the testis, so it is painless and glows when light shines through it. That is classic in babies. A tumor would not transilluminate."),
          Q("Left-sided bag of worms that disappears lying down. What is it?", "Varicocele", ["Hydrocele", "Spermatocele", "Inguinal hernia"], "A varicocele is dilated veins that fill when upright and drain when lying down. A left-sided bag of worms that disappears lying down is classic. A hydrocele does not change with position."),
          Q("Soft round mass above and separate from the testis, over 2 cm. What is it?", "Spermatocele", ["Epididymal cyst", "Hydrocele", "Seminoma"], "A spermatocele is a cyst in the epididymal head over 2 cm, separate from the testis. That fits this mass. A smaller cyst is an epididymal cyst."),
          Q("Which of these four swellings decreases fertility?", "Varicocele", ["Spermatocele", "Scrotal edema", "Communicating hydrocele"], "Varicoceles warm the testis with pooled blood and decrease sperm production. Spermatoceles and hydroceles do not affect fertility. That is the key difference.")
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
              Q("What is the sequence of injury in a penile hair tourniquet?", "Venous constriction, then edema, then arterial compromise and autoamputation", ["Infection, then abscess, then sepsis", "Arterial spasm, then priapism", "Urethral tear, then extravasation"], "A hair wrapped around the penis first blocks venous outflow, so the tissue beyond it swells. As swelling increases, arterial inflow is cut off. Without release, the tissue can die and autoamputate."),
              Q("Who most often gets a penile hair tourniquet?", "Young children", ["Elderly men", "Teen athletes", "Men with BPH"], "Loose hairs from caregivers can wrap around an infant's penis, toes or fingers. Young children cannot remove them or explain the pain. That is why they are most affected.")
            ]
          }),
          S(113, "Picture: hair tourniquet", {
            pic: "<ul><li>Photo of a swollen, discolored penis distal to a thin constricting line.</li></ul>",
            why: "<p>The swelling sits <b>beyond a thin groove</b>; the hair itself is often buried and invisible.</p>"
          }),
          S(114, "Hair tourniquet: clinical features", {
            why: "<p><b>Inconsolable irritability</b> in a preverbal infant (or pain in an older child), <b>edema</b>, <b>discoloration</b>, rarely ischemia and necrosis.</p>",
            q: [
              Q("How does a hair tourniquet typically present in a 4-month-old?", "Inconsolable irritability", ["Painless swelling", "Fever and parotitis", "Urethral discharge"], "Preverbal infants cannot say where it hurts. A hair tourniquet causes pain that shows as inconsolable crying. That is why infants should be fully undressed and examined."),
              Q("Which exam finding is expected with a penile hair tourniquet?", "Edema and discoloration beyond the band", ["A bag of worms", "A blue dot", "Crepitus"], "The hair blocks venous outflow, so the tissue beyond it swells and turns a dusky color. Edema and discoloration beyond the band are expected. A bag of worms is a varicocele.")
            ]
          }),
          S(115, "Hair tourniquet: clinical pearls", {
            why: "<p><b>Edema can hide the hair</b> and bury it under the skin; <b>pressure or cold packs</b> shrink the swelling so you can see it. <b>Always undress an inconsolable infant and check for a tourniquet.</b></p>",
            q: [
              Q("What should you always do with an inconsolable infant?", "Remove all clothing and check for a hair tourniquet", ["Give acetaminophen and discharge", "Order a head CT first", "Check a urine culture only"], "A hair tourniquet is easy to miss under clothing or a diaper. An inconsolable infant should be fully undressed and checked. Missing it could lead to tissue loss."),
              Q("Swelling is hiding the hair in a tourniquet. What helps you see it?", "Pressure or cold packs to reduce the swelling", ["Warm soaks for a day", "Topical steroid", "Forced foreskin retraction"], "Swelling can bury the hair under the skin. Applying pressure or cold packs reduces the swelling, making the hair easier to see. Warm soaks would increase swelling.")
            ]
          }),
          S(116, "Hair tourniquet: differential", {
            why: "<p>Trauma, insect bites or stings, allergic reaction, contact dermatitis, abscess, balanitis, paraphimosis.</p>",
            q: [
              Q("Which foreskin problem is on the hair tourniquet differential?", "Paraphimosis", ["Spermatocele", "Varicocele", "Hydrocele"], "Paraphimosis also causes a constricting band with swelling beyond it. That is why it is on the hair tourniquet differential. Spermatoceles and hydroceles are scrotal.")
            ]
          }),
          S(117, "Hair tourniquet: ER treatment", {
            why: "<p><b>Urology consult</b>, and meanwhile <b>release the constriction immediately</b> (relieves pain, restores blood flow) without injuring what's underneath. A <b>depilatory (Nair)</b> can dissolve the hair but may burn.</p>",
            q: [
              Q("What is the immediate treatment of a hair tourniquet?", "Release the constriction right away", ["Wait for swelling to go down over days", "Antibiotics alone", "Circumcision"], "The hair is strangling the tissue, so it must be released right away. That restores blood flow and relieves pain. Waiting risks necrosis."),
              Q("Which product can dissolve a hair tourniquet?", "A depilatory such as Nair", ["Clotrimazole cream", "Betamethasone cream", "Bacitracin"], "Depilatory creams like Nair dissolve hair. They can free a hair tourniquet, though they may burn the skin. Clotrimazole and steroid creams do not dissolve hair."),
              Q("What must you avoid while cutting a hair tourniquet free?", "Injuring the underlying structures", ["Touching the hair", "Using light", "Calling urology"], "The hair can be buried deep near the urethra and blood vessels. Cutting carelessly can injure those structures. That is why care is needed.")
            ]
          }),
          S(118, "Section: Zipper injuries", {
            why: "<p>Skin caught in a zipper: get the zipper apart, then make sure he can pee.</p>"
          }),
          S(119, "Zipper injury: pathophysiology", {
            why: "<p>Uncommon; usually the <b>penis</b>: <b>uncircumcised foreskin</b> or redundant ventral skin of a circumcised penis caught in the teeth as the zipper is <b>opened downward</b>. May be self-inflicted.</p>",
            q: [
              Q("What tissue is usually caught in a penile zipper injury?", "The foreskin", ["The scrotal testis", "The urethral meatus only", "The glans corpus"], "Loose foreskin or redundant penile skin can get caught in the zipper teeth. That is the tissue usually trapped. The testis is in the scrotum.")
            ]
          }),
          S(120, "Pictures: penile zipper injuries", {
            pic: "<ul><li>Photos of foreskin caught in a zipper, the zipper's median bar being cut, and the freed skin.</li></ul>",
            why: "<p>Cutting the <b>median bar</b> (the slider's bridge) lets the zipper fall apart.</p>"
          }),
          S(121, "Zipper injury: clinical features", {
            why: "<p>Usually <b>children</b>: pain, edema, ecchymosis.</p>",
            q: [
              Q("Who usually gets penile zipper injuries?", "Children", ["Elderly men", "Men with BPH", "Newborn girls"], "Zipper injuries usually happen in children who dress themselves quickly. The deck says they are usually seen in children. Older men rarely get them.")
            ]
          }),
          S(122, "Zipper injury: clinical pearls", {
            why: "<p>One of the <b>most common genital injuries in boys</b>. After removal, make sure the <b>urethra is patent and the child can void</b>.</p>",
            q: [
              Q("What must you check after freeing a zipper injury?", "That the urethra is patent and the child can void", ["Testicular blood flow on Doppler", "Sperm count", "Serum PSA"], "Swelling or trauma from a zipper can damage or block the urethra. After freeing the skin, the child should be able to urinate. That confirms the urethra is patent.")
            ]
          }),
          S(123, "Zipper injury: differential", {
            why: "<p>Trauma, <b>abuse</b>, self-inflicted injury, allergic reactions.</p>",
            q: [
              Q("Which possibility must be considered with a child's genital zipper injury?", "Abuse", ["Mumps", "Varicocele", "Torsion"], "Genital injuries in children can result from abuse. The deck lists abuse on the differential. It must be considered.")
            ]
          }),
          S(124, "Zipper injury: ER treatment", {
            why: "<p>Free the skin with <b>minimal trauma and pain</b>: reach the <b>median bar</b> of the zipper (cutting it lets the zipper come apart). A <b>penile block</b> eases removal but may not be needed in a calm, cooperative child. Refer to urology.</p>",
            q: [
              Q("Which part of the zipper do you go after to free trapped skin?", "The median bar", ["The pull tab", "The fabric tape", "The bottom stop"], "The median bar holds the zipper's two sides together. Cutting it lets the zipper fall apart and frees the skin. That is the best approach."),
              Q("When might a penile block be skipped for a zipper injury?", "When the child is cooperative and pain isn't getting worse", ["Never", "When the child is screaming", "When the urethra is torn"], "A penile block numbs the area but adds a needle stick. If the child is calm and the pain is not getting worse, it may not be needed. The deck says it can be skipped then.")
            ]
          })
        ],
        review: [
          Q("A crying 3-month-old has a swollen, dusky penis with a thin groove. What is it and what's first?", "Hair tourniquet; release the constriction now", ["Paraphimosis; steroid cream", "Balanitis; clotrimazole", "Zipper injury; penile block"], "A thin groove with swelling and dusky color in a crying infant is a hair tourniquet. The hair must be removed immediately to restore blood flow. Steroid cream or antifungals do not help."),
          Q("What is the shared final check after both a hair tourniquet and a zipper injury?", "Circulation and the child's ability to void", ["Sperm count", "Serum creatinine", "Testicular Doppler"], "Both hair tourniquets and zipper injuries can damage the urethra or blood supply. After treatment, circulation and the ability to void must be checked. That confirms no lasting damage.")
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
              Q("What tears in a penile fracture?", "The tunica albuginea of the corpora cavernosa", ["The urethra only", "The suspensory ligament", "The dorsal vein only"], "A penile fracture is a tear in the tunica albuginea, the tough covering of the corpora cavernosa. The erect penis is rigid and the tunica is stretched thin. Bending it can tear it."),
              Q("When does a penile fracture most commonly occur?", "During sexual intercourse or masturbation", ["During sleep", "During urination", "When flaccid after a fall"], "During an erection, the tunica albuginea is stretched thin and rigid. Sudden bending during sex or masturbation can tear it. A flaccid penis is rarely injured this way."),
              Q("Where is the tunica albuginea weakest?", "The ventral portion", ["The dorsal portion", "The glans", "The base only"], "The ventral (underside) portion of the tunica albuginea is the thinnest. That is where it is weakest and most likely to tear. The dorsal side is thicker.")
            ]
          }),
          S(127, "Pictures: penile fracture", {
            pic: "<ul><li>Cross-section drawing of the penis showing the corpora cavernosa wrapped in tunica albuginea, and a photo of a swollen, purple, bent penis (\"eggplant\" look).</li></ul>",
            why: "<p>The torn tunica lets blood spread under the skin, giving a swollen, bruised, bent penis.</p>"
          }),
          S(128, "Penile fracture: clinical features", {
            why: "<p>Trauma during sex, a <b>sudden \"snapping\" sound</b>, pain, deformity, change in sensation; the shaft is <b>swollen, ecchymotic and angulated</b> at the fracture site.</p>",
            q: [
              Q("What does the patient classically report with a penile fracture?", "A sudden snapping sound", ["A gradual ache over days", "A painless erection for 6 hours", "Blood in the ejaculate only"], "When the tunica albuginea tears, it makes an audible snapping sound. That is the classic history. A painless erection for hours is priapism."),
              Q("What does the penis look like after a fracture?", "Swollen, bruised and angulated", ["Normal with a blue dot", "Rigid and pale", "Shrunken with discharge"], "Blood leaks from the torn corpora, so the penis swells and bruises. The tear also makes it bend at the fracture site. That gives the classic eggplant deformity.")
            ]
          }),
          S(129, "Penile fracture: clinical pearls", {
            why: "<p>Patients may <b>make up or cut short their story</b>. <b>Penile implants</b> can break the same way.</p>",
            q: [
              Q("Why should you not rely fully on the history in a suspected penile fracture?", "Patients may concoct or truncate their stories", ["The history is always accurate", "Patients are usually unconscious", "History never matters in trauma"], "Patients are often embarrassed and may make up or leave out details. The history may not be reliable. The exam is more important."),
              Q("Which device can be injured in the same way as a penile fracture?", "A penile implant", ["A Foley catheter", "A suprapubic tube", "A ureteral stent"], "Penile implants are inside the corpora and can be damaged by the same bending forces. The deck says they are subject to similar injury. Foley catheters and stents are not.")
            ]
          }),
          S(130, "Penile fracture: differential", {
            why: "<p>Penile trauma without fracture, <b>urethral injury</b>, Peyronie's disease, priapism, foreign bodies.</p>",
            q: [
              Q("Which injury must be considered alongside a penile fracture?", "Urethral injury", ["Varicocele", "Spermatocele", "Orchitis"], "A penile fracture can also tear the urethra, which runs alongside the corpora. Urethral injury must be considered. Varicoceles and orchitis are scrotal.")
            ]
          }),
          S(131, "Penile fracture: ER treatment", {
            why: "<p><b>Clinical diagnosis</b>; imaging can show the tunica disruption. If he <b>can't urinate</b>, a <b>retrograde urethrogram</b> excludes urethral injury. Treatment: <b>emergent surgical repair by urology</b>.</p>",
            q: [
              Q("A man with a penile fracture can't urinate. Which test is next?", "Retrograde urethrogram", ["Foley placement", "Bladder scan only", "KOH swab"], "Inability to urinate after a penile fracture suggests the urethra is torn. A retrograde urethrogram shows a tear before any catheter is placed. A Foley could worsen it."),
              Q("What is the treatment of a penile fracture?", "Emergent surgical repair by urology", ["Ice and NSAIDs at home", "Phenylephrine injection", "Observation for 2 weeks"], "A torn tunica albuginea must be repaired surgically to prevent permanent curvature and erectile dysfunction. That is why urology repairs it emergently. Ice and observation lead to poor outcomes."),
              Q("How is a penile fracture usually diagnosed?", "Clinically", ["Only by MRI", "Only by biopsy", "Only by semen analysis"], "The snap, swelling, bruising and bending of the penis make the diagnosis clinically. Imaging is usually not needed. MRI or biopsy are not required.")
            ]
          }),
          S(132, "Section: Urethral rupture", {
            why: "<p>Blood at the meatus = no Foley.</p>"
          }),
          S(133, "Urethral rupture: pathophysiology", {
            why: "<p>From <b>blunt or penetrating trauma</b>. <b>Anterior</b> urethral injuries: <b>direct blows, straddle injuries, instrumentation</b> (or late local infection/sepsis). <b>Posterior</b> urethral injuries: <b>pelvic fractures</b> (MVAs, crush injuries).</p>",
            q: [
              Q("Which injury causes a posterior urethral rupture?", "Pelvic fracture", ["Straddle injury", "Instrumentation", "Zipper injury"], "The posterior urethra runs through the pelvis and prostate. A pelvic fracture can shear it. Straddle injuries and instrumentation injure the anterior urethra."),
              Q("Which mechanism causes an anterior urethral injury?", "A straddle injury", ["A pelvic fracture from a crush", "Testicular torsion", "Mumps"], "A straddle injury drives the perineum into a hard object, crushing the anterior urethra against the pubic bone. That is a common mechanism. Pelvic fractures injure the posterior urethra.")
            ]
          }),
          S(134, "Picture: urethral rupture", {
            pic: "<ul><li>Photo of blood at the urethral meatus.</li></ul>",
            why: "<p>The classic picture: <b>blood at the meatus</b>.</p>"
          }),
          S(135, "Urethral rupture: clinical features", {
            why: "<p><b>Blood at the urethral meatus</b>, <b>can't void</b> (especially posterior), perineal bruising. Posterior: a <b>boggy, \"free-floating\" (high-riding) prostate that can't be felt</b> because a retroperitoneal hematoma lies between rectum and prostate.</p>",
            q: [
              Q("What is the classic sign of urethral rupture?", "Blood at the urethral meatus", ["A blue dot", "A bag of worms", "A horizontal testis"], "When the urethra is torn, blood leaks out of the meatus. That is the classic sign. A blue dot is appendix torsion."),
              Q("What does the rectal exam show in a posterior urethral injury?", "A boggy, free-floating prostate that can't be palpated", ["A hard nodular prostate", "A tender small prostate", "A normal prostate"], "In a posterior urethral injury, blood collects around the prostate and lifts it away from its normal position. On rectal exam, it feels boggy, high or cannot be felt. A hard nodular prostate suggests cancer.")
            ]
          }),
          S(136, "Urethral rupture: clinical pearls", {
            why: "<p><b>Foley catheters are contraindicated in suspected urethral injury until a retrograde urethrogram is done.</b> Anterior tears can swell the scrotum; posterior injuries often come with <b>intra-abdominal injury</b>.</p>",
            q: [
              Q("A trauma patient has blood at the meatus. What must NOT happen before a retrograde urethrogram?", "Foley catheter placement", ["Pelvic X-ray", "Calling urology", "Pain control"], "Passing a Foley catheter through a torn urethra can turn a partial tear into a complete one. A retrograde urethrogram must be done first to check the urethra. Other steps like X-rays and pain control are fine."),
              Q("Posterior urethral injuries are frequently associated with what?", "Intra-abdominal injury", ["Mumps", "Phimosis", "Varicocele"], "The force needed to break the pelvis is large enough to injure abdominal organs too. Posterior urethral injuries are frequently associated with intra-abdominal injury. That must be looked for.")
            ]
          }),
          S(137, "Urethral rupture: differential", {
            why: "<p>Bladder rupture, kidney rupture, penile fracture, urethritis.</p>",
            q: [
              Q("Which injury is on the urethral rupture differential?", "Bladder rupture", ["Varicocele", "Spermatocele", "Balanitis"], "Pelvic trauma that tears the urethra can also rupture the bladder. Both cause blood in the urine and inability to void. That is why bladder rupture is on the differential.")
            ]
          }),
          S(138, "Urethral rupture: ER treatment", {
            why: "<p><b>Consult urology and trauma.</b> <b>Retrograde urethrogram first</b>; drain the bladder with a <b>suprapubic catheter, not a Foley</b>.</p>",
            q: [
              Q("What is the first test in suspected urethral rupture?", "Retrograde urethrogram", ["Foley catheter trial", "Scrotal ultrasound", "Urine culture"], "A retrograde urethrogram injects contrast into the urethra to see if it leaks. That shows whether the urethra is torn before any catheter is placed. A Foley trial could worsen a tear."),
              Q("How is the bladder drained when the urethra is ruptured?", "Suprapubic catheter", ["Foley catheter", "Condom catheter", "Coudé catheter blindly"], "A suprapubic catheter goes through the abdominal wall directly into the bladder. That drains urine without passing through the torn urethra. A Foley would go through the tear.")
            ]
          }),
          S(139, "Section: Straddle injuries", {
            why: "<p>A fall onto a bar: think perineum, urethra and pelvis.</p>"
          }),
          S(140, "Straddle injury: pathophysiology", {
            why: "<p><b>Blunt trauma</b>: <b>bicycles, playground equipment, a toilet seat</b>.</p>",
            q: [
              Q("Which is a typical mechanism of a straddle injury?", "Falling onto a bicycle bar", ["A pelvic crush injury in a car", "Sexual intercourse", "A zipper"], "A straddle injury happens when the perineum strikes a hard object, like a bicycle bar or playground equipment. That compresses the soft tissue and urethra against the pubic bone. A pelvic crush injury is a different mechanism.")
            ]
          }),
          S(141, "Pictures: straddle injuries", {
            pic: "<ul><li>Photos of perineal bruising, swelling and hematoma after straddle injuries.</li></ul>",
            why: "<p>Bruising and hematoma of the perineum or scrotum.</p>"
          }),
          S(142, "Straddle injury: clinical features", {
            why: "<p>Pain, edema, ecchymosis and <b>hematoma of the perineum or scrotum</b>; swelling can cause <b>dysuria and urinary retention</b>; the scrotum can be contused or crushed.</p>",
            q: [
              Q("Why can a straddle injury cause urinary retention?", "Perineal swelling compresses the urethra", ["It causes a kidney stone", "It twists the testis", "It inflames the prostate"], "Swelling in the perineum after a straddle injury can press on the urethra. That can block urine flow and cause retention. It does not cause stones or torsion.")
            ]
          }),
          S(143, "Straddle injury: clinical pearls", {
            why: "<p><b>Perineal lacerations can hide under swelling</b> without a careful exam. Get <b>pelvic X-rays</b> for perineal injuries.</p>",
            q: [
              Q("Which imaging should be obtained in a perineal straddle injury?", "Pelvic radiographs", ["Head CT", "Echocardiogram", "Scrotal Doppler only"], "A straddle injury can also break the pelvic bones. Pelvic radiographs check for fractures. Head CT and echocardiograms are not relevant."),
              Q("Why examine a swollen perineum carefully after a straddle injury?", "Lacerations can be hidden by the swelling", ["To feel for a blue dot", "To check the cremasteric reflex", "To look for a bag of worms"], "Swelling and bruising can hide a perineal laceration. Careful examination finds lacerations that may need repair. Missing them can lead to infection.")
            ]
          }),
          S(144, "Straddle injury: differential", {
            why: "<p>Bladder rupture, kidney rupture, penile fracture, <b>urethral rupture</b>.</p>",
            q: [
              Q("Which injury must be excluded after a straddle injury?", "Urethral rupture", ["Varicocele", "Hydrocele", "Prostatitis"], "Straddle injuries can crush the anterior urethra against the pubic bone. Urethral rupture must be excluded. Varicoceles and hydroceles are not caused by trauma.")
            ]
          }),
          S(145, "Straddle injury: treatment", {
            why: "<p><b>Cold packs, elevation, rest, analgesics</b>; <b>catheterization if he can't void</b> (after urethral injury is excluded).</p>",
            q: [
              Q("What is the treatment of an uncomplicated straddle injury?", "Cold packs, elevation, rest and analgesics", ["Emergent surgery", "IV antibiotics", "Retrograde urethrogram in every case"], "Most straddle injuries are bruises and swelling without serious damage. Cold packs, elevation, rest and analgesics are enough. Surgery is not needed."),
              Q("A child with a straddle injury can't void. What does the deck list?", "Catheterization", ["Phenylephrine injection", "Discharge home", "Hyperbaric oxygen"], "If perineal swelling blocks the urethra, the child cannot void. Catheterization drains the bladder. The deck lists it for children who cannot void.")
            ]
          })
        ],
        review: [
          Q("Snap during sex, swollen bent purple penis. Treatment?", "Emergent surgical repair", ["Ice and rest", "Aspiration with phenylephrine", "Foley and discharge"], "A snap during sex followed by a swollen, bent, purple penis is a penile fracture. The torn tunica albuginea needs emergent surgical repair. Ice and rest lead to poor outcomes."),
          Q("Pelvic fracture, blood at the meatus, high-riding prostate. Next step?", "Retrograde urethrogram, then suprapubic catheter", ["Foley catheter", "Coudé catheter", "Scrotal ultrasound"], "Pelvic fracture, blood at the meatus and a high-riding prostate mean a posterior urethral rupture. A retrograde urethrogram confirms it, then a suprapubic catheter drains the bladder. A Foley could worsen the tear."),
          Q("Girl fell on a bike bar: vulvar bruising and swelling, voiding fine. Plan?", "Cold packs, elevation, rest and analgesics after a careful exam", ["Suprapubic tube", "Emergent surgery", "IV antibiotics"], "A girl with vulvar bruising and swelling who can still void has an uncomplicated straddle injury. After a careful exam to rule out lacerations, she is treated with cold packs, elevation, rest and analgesics. Surgery is not needed.")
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
              Q("How long must an erection last to be priapism?", "At least 4 hours", ["At least 30 minutes", "At least 24 hours", "At least 1 week"], "The deck defines priapism as an erection lasting at least 4 hours that is not related to sexual desire. After that long, blood in the corpora starts to clot and damage tissue. Shorter erections are not priapism."),
              Q("Which blood disorder is a classic cause of priapism?", "Sickle cell disease", ["Hemophilia A", "Iron deficiency anemia", "Polycythemia from altitude"], "In sickle cell disease, sickled red cells get stuck in the narrow spaces of the corpora cavernosa. That blocks blood from draining and causes priapism. Hemophilia and iron deficiency do not."),
              Q("Which structures are engorged in priapism?", "The corpora cavernosa", ["The epididymis", "The pampiniform plexus", "The tunica vaginalis"], "Priapism is engorgement of the corpora cavernosa, the erectile tissue of the penis. Blood stays trapped there. The epididymis and tunica vaginalis are scrotal.")
            ]
          }),
          S(148, "Picture: priapism", {
            pic: "<ul><li>Drawings of the penis and its cross-section showing the corpora cavernosa engorged with blood (flaccid vs erect).</li></ul>",
            why: "<p>The two corpora cavernosa fill and stay filled.</p>"
          }),
          S(149, "Priapism: clinical features", {
            why: "<p>A <b>persistent, painful erection</b>. Get a detailed history: <b>medications, sickle cell, leukemia, procedures, trauma, infection, drug use</b>. Patients often come <b>hours to days</b> after it starts.</p>",
            q: [
              Q("What history matters most in priapism?", "Medications, sickle cell disease, leukemia, procedures, trauma and drugs", ["Mumps exposure", "Recent bicycle ride only", "Family history of varicocele"], "Priapism can be caused by medications, sickle cell disease, leukemia, procedures, trauma or drugs. Knowing the cause guides treatment and prevention. Mumps exposure is not relevant.")
            ]
          }),
          S(150, "Priapism: clinical pearls", {
            why: "<p><b>Impotence is a frequent complication</b>, whatever the duration or treatment success. <b>Urinary retention</b> often comes with it.</p>",
            q: [
              Q("What is a frequent long-term complication of priapism?", "Impotence", ["Infertility from varicocele", "Hydrocele", "Kidney stones"], "Prolonged engorgement damages the erectile tissue and leads to scarring. That often causes impotence afterward. It is a frequent complication even with treatment."),
              Q("Which urinary problem often accompanies priapism?", "Urinary retention", ["Urinary incontinence", "Hematuria from stones", "Polyuria"], "A rigid penis can compress the urethra. That often causes urinary retention with priapism. The deck notes it often comes with it.")
            ]
          }),
          S(151, "Priapism: differential", {
            why: "<p>Penile fracture, urethral rupture, urinary retention.</p>",
            q: [
              Q("Which is on the priapism differential?", "Penile fracture", ["Hydrocele", "Orchitis", "Phimosis in a toddler"], "A penile fracture also causes a swollen, painful penis. That is why it is on the priapism differential. Hydroceles and orchitis are scrotal.")
            ]
          }),
          S(152, "Priapism: ER treatment", {
            why: "<p><b>Consult urology</b>. <b>Ice packs</b> (often fail). <b>Aspirate the corpus cavernosum and inject an alpha agonist</b>: <b>terbutaline, pseudoephedrine, phenylephrine or epinephrine</b> (they constrict the vessels so blood drains). <b>Shunt surgery</b> if these fail.</p>",
            q: [
              Q("What is the key ER procedure for priapism?", "Aspiration of the corpus cavernosum with alpha agonist injection", ["Manual detorsion", "Retrograde urethrogram", "Incision of the foreskin band"], "Aspirating blood from the corpus cavernosum drains the trapped blood. Injecting an alpha agonist constricts the vessels so blood cannot refill. That ends the erection."),
              Q("Which drug is injected for priapism?", "Phenylephrine", ["Sildenafil", "Alprostadil", "Ceftriaxone"], "Phenylephrine is an alpha agonist, so it contracts the smooth muscle of the arteries feeding the corpora and lets blood drain. That ends the erection after aspiration. Sildenafil and alprostadil cause erections, so they would make it worse."),
              Q("What is done if aspiration and alpha agonists fail for priapism?", "Shunt surgery", ["Ice packs alone", "Discharge home", "Circumcision"], "If aspiration and alpha agonists fail, blood stays trapped and the tissue keeps getting damaged. A surgical shunt creates a new path for blood to drain from the corpora. Ice or discharge would lose the erectile tissue."),
              Q("How well do ice packs work for priapism?", "They are frequently unsuccessful", ["They always work", "They are contraindicated", "They cure sickle cell priapism"], "Cold can constrict vessels a little, but it rarely reverses trapped blood in the corpora. The deck says ice packs are frequently unsuccessful. Aspiration is the real treatment.")
            ]
          }),
          S(153, "Section: Hematospermia", {
            why: "<p>Scary for the patient, usually benign.</p>"
          }),
          S(154, "Hematospermia: pathophysiology", {
            why: "<p><b>Blood in the ejaculate</b> (gross or blood-tinged). Causes anxiety. <b>Most often from urethral trauma during sex</b>; also recent <b>urologic procedures, STIs, or cancer</b>.</p>",
            q: [
              Q("What is the most common cause of hematospermia?", "Trauma to the urethra during sexual intercourse", ["Prostate cancer", "Sickle cell disease", "Testicular torsion"], "Most hematospermia comes from minor trauma to the urethra or prostate during sex, which breaks small vessels. It is usually harmless and goes away. Cancer is a concern only when it keeps recurring."),
              Q("What is hematospermia?", "Blood in the ejaculate", ["Blood in the urine", "Blood at the meatus after trauma", "Bruising of the scrotum"], "Hemato means blood and sperm refers to the ejaculate. Hematospermia is blood in the semen. Blood in the urine is hematuria.")
            ]
          }),
          S(155, "Picture: hematospermia", {
            pic: "<ul><li>Microscope-style image of many red blood cells.</li></ul>",
            why: "<p>Red cells in the semen.</p>"
          }),
          S(156, "Hematospermia: clinical features", {
            why: "<p>Ask about <b>recent procedures, cancer, and anticoagulants</b>. Bloody ejaculate, maybe dysuria or urethral discharge (infection).</p>",
            q: [
              Q("Which medication history matters in hematospermia?", "Anticoagulant use", ["Inhaled steroids", "Antihistamines", "Statins"], "Anticoagulants make small vessels bleed more easily during sex. That can cause hematospermia. Inhaled steroids and statins do not.")
            ]
          }),
          S(157, "Hematospermia: clinical pearls", {
            why: "<p>Most men come in after the <b>second episode</b>. <b>Persistent episodes → thorough evaluation for cancer, especially prostate cancer.</b></p>",
            q: [
              Q("A man has had blood in his semen repeatedly for months. What evaluation is needed?", "A thorough evaluation for cancer, especially prostate", ["Reassurance only", "Testicular detorsion", "Hair tourniquet check"], "A single episode is usually benign, but blood that keeps coming back can be a sign of prostate cancer or another lesion. The deck says persistent hematospermia needs a thorough cancer evaluation. Reassurance alone would miss it."),
              Q("When do most men seek care for hematospermia?", "After the second episode", ["After the first drop always", "Never", "After ten episodes"], "The first episode is often ignored, and men usually come in after it happens again. The deck says most seek care after the second episode. That is when anxiety rises.")
            ]
          }),
          S(158, "Hematospermia: differential", {
            why: "<p>Penile fracture, urethral rupture, urethritis, UTI, STI, <b>prostate cancer</b>.</p>",
            q: [
              Q("Which cancer is on the hematospermia differential?", "Prostate cancer", ["Kidney cancer", "Testicular seminoma only", "Penile melanoma"], "Prostate cancer can bleed into the seminal fluid. It is on the hematospermia differential, especially in older men or persistent cases. Kidney cancer causes hematuria instead.")
            ]
          }),
          S(159, "Hematospermia: ER work-up and treatment", {
            why: "<p><b>UA and culture</b>, <b>STI panel</b>. Generally <b>benign</b>: treat any infection and <b>refer to urology</b> (semen analysis, cystoscopy, contrast studies, transrectal ultrasound, biopsies).</p>",
            q: [
              Q("Which ER tests are ordered for hematospermia?", "Urinalysis, urine culture and an STI panel", ["CT head and lumbar puncture", "Retrograde urethrogram only", "Scrotal Doppler only"], "Hematospermia is often caused by infection of the urethra, prostate or seminal vesicles. A urinalysis, urine culture and STI panel look for those infections. CT head and lumbar puncture are not relevant."),
              Q("How is hematospermia generally viewed?", "As a benign condition, with urology referral", ["As a surgical emergency", "As a sign of torsion", "As always cancer"], "Most hematospermia is benign and goes away on its own. Any infection is treated, and the patient is referred to urology for further evaluation if needed. It is not an emergency.")
            ]
          })
        ],
        review: [
          Q("Man with sickle cell disease, painful erection for 6 hours. ER treatment?", "Urology consult and aspiration with an alpha agonist injection", ["Sildenafil", "Ice and discharge", "Circumcision"], "In sickle cell disease, sickled cells trap blood in the corpora, causing painful priapism. After 6 hours, the tissue is being damaged, so urology is consulted and blood is aspirated with an alpha agonist injection. Sildenafil would worsen it."),
          Q("Healthy 30-year-old, one episode of blood-tinged semen after vigorous sex, normal UA. Plan?", "Reassure, treat any infection and refer to urology", ["Emergent cystoscopy", "Admit for transfusion", "Start anticoagulation"], "A single episode of blood-tinged semen after vigorous sex in a healthy young man is usually from minor trauma. With a normal UA, he can be reassured, any infection treated and urology referral given. Emergent tests are not needed.")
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
              Q("What is the most common cause of acute urinary retention?", "Benign prostatic hypertrophy (BPH)", ["Multiple sclerosis", "Anxiety", "Kidney stones"], "BPH enlarges the prostate around the urethra, narrowing the outlet. A sudden trigger can then completely block urine flow. That makes BPH the most common cause of acute retention."),
              Q("Who most commonly gets acute urinary retention?", "Elderly men with BPH", ["Young women", "Newborn girls", "Teen athletes"], "The prostate grows with age, so elderly men with BPH have narrowed outlets. A trigger like a decongestant can tip them into retention. Young women rarely get it.")
            ]
          }),
          S(162, "Picture: urinary retention", {
            pic: "<ul><li>Two drawings: normal flow through a normal prostate, and restricted flow through an enlarged prostate squeezing the urethra (bladder, urethra, pelvic floor muscles labeled).</li></ul>",
            why: "<p>An enlarged prostate squeezes the urethra so the bladder can't empty.</p>"
          }),
          S(163, "Retention: causes", {
            why: "<p>Broad categories: <b>Obstructive</b> (prostate hypertrophy most common, stricture, bladder stones, urethral foreign body, clots after prostate/bladder surgery, extra-urinary: pelvic or rectal abscess, <b>fecal impaction</b>, pelvic mass, AAA); <b>Operative</b> (<b>epidural anesthesia</b>); <b>Neurogenic</b> (MS, <b>cauda equina</b>, spinal cancer, Parkinson's); <b>Traumatic</b> (urethral rupture, spinal cord or bladder injury); <b>Psychogenic</b> (anxiety); <b>Infection</b> (cystitis, HSV, abscess); <b>Childhood</b> (<b>posterior urethral valves</b>, urethral atresia); <b>Pharmacologic</b>.</p>",
            q: [
              Q("Which category does fecal impaction fall into as a cause of retention?", "Obstructive (extra-urinary)", ["Neurogenic", "Psychogenic", "Pharmacologic"], "A rectum full of hard stool presses on the bladder neck and urethra from outside. That blocks urine flow mechanically. It is an extra-urinary obstructive cause."),
              Q("Cauda equina syndrome causes urinary retention by which mechanism?", "Neurogenic", ["Obstructive", "Infectious", "Psychogenic"], "Cauda equina syndrome compresses the nerve roots that control the bladder. Without those signals, the bladder cannot contract and empty. That is a neurogenic cause."),
              Q("Which is a childhood cause of urinary retention?", "Posterior urethral valves", ["BPH", "Epidural anesthesia", "Prostatitis"], "Posterior urethral valves are congenital flaps of tissue in the posterior urethra of boys. They block urine flow and can cause retention. BPH occurs in older men."),
              Q("Retention after surgery with an epidural falls into which category?", "Operative", ["Traumatic", "Childhood", "Infection"], "Epidural anesthesia blocks the nerves that control bladder emptying. After surgery, patients can develop retention. The deck lists it as an operative cause.")
            ]
          }),
          S(164, "Retention: pharmacologic causes", {
            why: "<p><b>Alpha agonists</b> (ephedrine, <b>pseudoephedrine</b>, phenylephrine) tighten the bladder neck; <b>beta agonists</b> (isoproterenol, metaproterenol, terbutaline) relax the detrusor; plus <b>antidepressants, antiarrhythmics, anticholinergics</b>, Parkinson's drugs, anticoagulants (clots), hormonal agents, <b>antipsychotics, antihistamines</b>, antihypertensives, muscle relaxants and <b>ecstasy</b>.</p>",
            q: [
              Q("A man with BPH takes a cold medicine and can't urinate. Which drug is the likely culprit?", "Pseudoephedrine", ["Acetaminophen", "Guaifenesin", "Saline nasal spray"], "Pseudoephedrine is an alpha agonist found in many cold medicines. It contracts the smooth muscle of the bladder neck and prostate. In a man with BPH, that can completely block urine flow."),
              Q("Which drug class is a classic cause of urinary retention?", "Anticholinergics", ["Loop diuretics", "PPIs", "Statins"], "Anticholinergics block acetylcholine, which normally makes the detrusor contract. A weak detrusor cannot push urine out. That makes them a classic cause of retention."),
              Q("Why do alpha agonists cause retention?", "They tighten the smooth muscle of the bladder neck and prostate", ["They make more urine", "They cause stones", "They relax the urethra"], "Alpha receptors in the bladder neck and prostate contract smooth muscle. Alpha agonists tighten the outlet and block urine flow. That is why they cause retention.")
            ]
          }),
          S(165, "Retention: clinical features", {
            why: "<p>Can't pass urine, <b>agitated and writhing in pain</b>, lower abdominal or suprapubic pain, and in the elderly a <b>change in mental status</b>. History and exam point to the cause.</p>",
            q: [
              Q("How might acute urinary retention present in an elderly patient?", "A change in mental status", ["A blue dot", "A painless bag of worms", "Bloody ejaculate"], "In elderly patients, pain and distress from a full bladder can show up as confusion or agitation. A change in mental status may be the main sign. That is why a bladder scan is useful."),
              Q("How does a patient with acute retention look?", "Agitated and writhing in pain", ["Calm and painless", "Sleeping comfortably", "Unable to feel the abdomen"], "A suddenly distended bladder is very painful. Patients with acute retention are agitated and writhing in pain. Chronic retention is usually painless.")
            ]
          }),
          S(166, "Retention: clinical pearls", {
            why: "<p><b>Chronic retention is typically painless; acute retention is painful.</b> <b>Relieve the pain with a catheter first</b>, then take the detailed history and exam.</p>",
            q: [
              Q("What separates acute from chronic urinary retention?", "Acute is painful; chronic is typically painless", ["Acute is painless; chronic is painful", "Both are always painless", "Only chronic has a full bladder"], "In acute retention, the bladder stretches suddenly, which is very painful. In chronic retention, it stretches slowly, so the patient feels little pain. That difference helps tell them apart."),
              Q("What comes first in acute urinary retention: the detailed history or the catheter?", "The catheter, then the history and exam", ["The full history first", "Imaging first", "Urology appointment first"], "A full bladder causes severe pain and can damage the kidneys. The catheter goes in first to relieve that. Then a detailed history and exam find the cause.")
            ]
          }),
          S(167, "Retention: differential", {
            why: "<p>BPH, UTI, STI, testicular torsion, urethritis.</p>",
            q: [
              Q("Which is on the acute retention differential?", "UTI", ["Varicocele", "Spermatocele", "Hydrocele"], "A UTI can cause bladder inflammation and swelling that leads to retention. It is on the differential. Varicoceles and hydroceles do not affect voiding.")
            ]
          }),
          S(168, "Retention: ER treatment and disposition", {
            why: "<p><b>Bladder scan: 300 mL or more</b> confirms retention. <b>Prompt urinary catheter</b>, discharge with a <b>leg bag</b>, teach catheter care, <b>urology in 3-7 days</b> for removal. After it's in: <b>UA and culture</b>, and a <b>BMP</b> for electrolytes or renal insufficiency.</p>",
            q: [
              Q("What bladder scan volume supports urinary retention in the deck?", "300 mL or more", ["50 mL or more", "100 mL or more", "1000 mL or more only"], "The deck uses a post-void bladder scan of 300 mL or more to support urinary retention. A normal bladder empties almost completely. That volume shows it is not emptying."),
              Q("What is the ER treatment of acute urinary retention?", "Prompt urinary catheter placement", ["Oral fluids and observation", "Phenylephrine injection", "Emergent cystectomy"], "The bladder must be drained right away to relieve pain and protect the kidneys. A urinary catheter does that. Observation or other treatments do not."),
              Q("Why order a BMP after catheterizing acute retention?", "To look for electrolyte problems or renal insufficiency", ["To check sperm count", "To find a hernia", "To measure PSA"], "Retained urine can back up into the kidneys and cause renal insufficiency and electrolyte problems. A BMP checks creatinine and electrolytes. That shows whether the kidneys were affected."),
              Q("When does the patient follow up with urology after discharge with a catheter?", "In 3-7 days, for catheter removal", ["In 6 months", "Never", "Same day only"], "The catheter is usually left in for a few days to let the bladder recover. The deck says urology follow-up in 3-7 days for catheter removal. Waiting longer risks infection.")
            ]
          }),
          S(169, "Picture: urethral Foley catheter", {
            pic: "<ul><li>Labeled Foley: size (French scale and millimeters), balloon, bladder opening, urine drainage port, balloon port (volume of fluid recommended to inflate the balloon marked).</li></ul>",
            why: "<p>The balloon holds the catheter in the bladder; the balloon port is marked with its inflation volume.</p>",
            q: [
              Q("What keeps a Foley catheter in the bladder?", "An inflated balloon", ["A stitch", "Adhesive glue", "A coiled tip"], "A Foley catheter has a small balloon near its tip that is filled with water after insertion. The balloon sits against the bladder neck and keeps the catheter from slipping out. That is how it stays in place.")
            ]
          }),
          S(170, "Picture: 3-way Foley catheter", {
            pic: "<ul><li>Photo of a 3-way Foley catheter with three ports.</li></ul>",
            why: "<p>The third port allows <b>bladder irrigation</b> (for example clots after prostate or bladder surgery causing retention).</p>",
            q: [
              Q("What does the third port of a 3-way Foley allow?", "Bladder irrigation", ["Blood pressure measurement", "Sperm collection", "Drug injection into the corpora"], "A 3-way Foley has an extra port for bladder irrigation. Fluid can flow in and out to flush clots, such as after prostate or bladder surgery. That clears clots that block drainage.")
            ]
          }),
          S(171, "Picture: suprapubic catheter", {
            pic: "<ul><li>Drawing of a catheter passed through the lower abdominal wall above the symphysis pubis into the bladder, draining to a collection bag.</li></ul>",
            why: "<p>A suprapubic catheter <b>bypasses the urethra</b> (for example after urethral rupture).</p>",
            q: [
              Q("When is a suprapubic catheter chosen over a urethral Foley?", "When the urethra is injured", ["For every case of retention", "For a hydrocele", "For epididymitis"], "A suprapubic catheter goes through the abdominal wall directly into the bladder. It is chosen when the urethra is injured, so the catheter does not pass through the tear. Most retention is treated with a Foley.")
            ]
          })
        ],
        review: [
          Q("80-year-old with BPH, confused, suprapubic fullness, bladder scan 900 mL. First step?", "Place a urinary catheter", ["CT head", "Start tamsulosin and wait", "Psychiatry consult"], "A confused elderly man with BPH, suprapubic fullness and a 900 mL bladder has acute retention. The bladder must be drained right away with a catheter. The confusion often clears once the bladder is emptied."),
          Q("A man develops retention after starting an antihistamine for allergies. What is the category of cause?", "Pharmacologic", ["Neurogenic", "Traumatic", "Childhood"], "Many antihistamines have anticholinergic effects that weaken detrusor contraction. That can cause retention, especially in men with BPH. It is a pharmacologic cause."),
          Q("Which disposition fits most patients after catheterization for acute retention?", "Home with a leg bag and urology follow-up in 3-7 days", ["Admit to ICU", "Remove the catheter before discharge always", "No follow-up"], "Most patients do well after catheterization and can go home. They leave with a leg bag and follow up with urology in 3-7 days for catheter removal. Admission is not usually needed.")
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
              Q("What are the three categories of GU foreign bodies?", "Genital piercings, constrictive devices and urethral foreign bodies", ["Stones, stents and catheters", "Hernias, cysts and tumors", "Pills, powders and creams"], "The deck groups GU foreign bodies into three categories: genital piercings, constrictive devices and urethral foreign bodies. Each has its own complications. Stones and stents are not foreign bodies in this sense."),
              Q("Why do patients with GU foreign bodies often come in late?", "Embarrassment", ["They have no symptoms ever", "They are always unconscious", "Clinics refuse them"], "Patients are often embarrassed about how the foreign body got there. They may delay care until symptoms become severe. That is why they come in late.")
            ]
          }),
          S(174, "Genital piercings", {
            why: "<p>Done for fashion, culture or sexual practice. Features: edema, bleeding, erythema, pain, dysuria, rash. <b>Complications: infection</b> (UTI, cellulitis, abscess, <b>hepatitis B, C, D</b>, sepsis), <b>urethral rupture</b>, skin tear, contact dermatitis, <b>paraphimosis</b>. Treatment: <b>remove it and treat the infection</b>.</p>",
            q: [
              Q("Which bloodborne infections are listed as complications of genital piercings?", "Hepatitis B, C and D", ["Mumps", "Malaria", "Tetanus only"], "Piercing with unsterile equipment can transmit bloodborne viruses. Hepatitis B, C and D are listed complications. Mumps and malaria are not spread this way."),
              Q("Which foreskin emergency can a genital piercing cause?", "Paraphimosis", ["Phimosis in infancy", "Varicocele", "Hydrocele"], "Swelling around a genital piercing can trap the foreskin behind the glans. That causes paraphimosis. Phimosis and varicocele are not related."),
              Q("What is the treatment of an infected genital piercing?", "Remove it and treat the infection", ["Leave it and watch", "Circumcision", "Orchiopexy"], "An infected piercing is a foreign body holding bacteria. It is removed and the infection treated with antibiotics. Leaving it in would let the infection persist.")
            ]
          }),
          S(175, "Constrictive devices", {
            why: "<p>Sexual experimentation or intoxication. Features: edema, pain, bleeding, ecchymosis, ulceration, <b>priapism</b>. <b>Complications: vascular compromise</b> (skin ulceration, <b>tissue necrosis</b>), decreased sensation, <b>urinary retention</b>. Treatment: <b>removal and urology consult</b>.</p>",
            q: [
              Q("What is the main complication of a penile constriction ring?", "Vascular compromise with tissue necrosis", ["Hepatitis", "Kidney stones", "Varicocele"], "A tight ring around the penis blocks blood flow. That can lead to vascular compromise and tissue necrosis. Hepatitis and kidney stones are not related."),
              Q("Which erectile complication can a constrictive device cause?", "Priapism", ["Peyronie's disease", "Hematospermia", "Phimosis"], "A constriction ring traps blood in the penis, like a tourniquet. That can cause priapism. Peyronie's disease and phimosis are not caused by rings."),
              Q("What is the treatment for a stuck penile ring?", "Removal and urology consult", ["Oral antibiotics only", "Ice packs and discharge", "Topical steroid"], "A stuck ring must be removed to restore blood flow before tissue dies. Urology is consulted to help with removal. Antibiotics or ice do not solve the problem.")
            ]
          }),
          S(176, "Urethral foreign bodies", {
            why: "<p>Psychogenic, sexual experimentation, intoxication. Features: bleeding, pain, dysuria, retention. <b>Complications: UTIs, urethral rupture, urinary retention.</b> Treatment: <b>X-rays</b>, UA and culture, <b>antibiotics</b>, urology for <b>endoscopic removal</b>, <b>retrograde urethrogram</b> to check for rupture, and <b>psychiatric referral</b>.</p>",
            q: [
              Q("How is a urethral foreign body usually removed?", "Endoscopically by urology", ["By pulling it out blindly in triage", "By surgery on the kidney", "It always passes on its own"], "A urethral foreign body can tear the urethra if pulled out blindly. Urology removes it endoscopically under direct vision. That limits damage."),
              Q("After removing a urethral foreign body, which test checks for rupture?", "Retrograde urethrogram", ["Scrotal ultrasound", "KOH swab", "Semen analysis"], "A foreign body can tear the urethra. A retrograde urethrogram shows a leak if the urethra is ruptured. Ultrasound and KOH swabs do not."),
              Q("Which referral may be part of managing a urethral foreign body?", "Psychiatric referral", ["Cardiology", "Orthopedics", "Dermatology"], "Some urethral foreign bodies are inserted because of psychiatric conditions. The deck lists psychiatric referral as part of management. Cardiology and orthopedics are not relevant."),
              Q("Which complication is listed for urethral foreign bodies?", "Urethral rupture", ["Testicular torsion", "Hydrocele", "Varicocele"], "Objects in the urethra can tear its lining. Urethral rupture is a listed complication. Torsion and hydrocele are not.")
            ]
          })
        ],
        review: [
          Q("Man with a metal ring stuck on his penis for 8 hours, dusky swollen skin. Plan?", "Remove the ring now and consult urology", ["Ice and recheck tomorrow", "Antibiotics only", "Retrograde urethrogram only"], "A metal ring on the penis for 8 hours with dusky, swollen skin means blood flow is compromised. The ring must be removed right away and urology consulted. Waiting risks necrosis."),
          Q("Which complication is shared by all three GU foreign body categories?", "Infection or urethral damage leading to urinary problems", ["Testicular torsion", "Hydrocele", "Hernia"], "All three categories can lead to infection or damage to the urethra. Piercings and urethral objects can tear the urethra, and rings can cause retention. Torsion and hernia are not shared complications.")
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
              Q("What is a hernia?", "Protrusion of an organ through the wall that normally contains it", ["A fluid collection around the testis", "A dilated vein", "An infected gland"], "A hernia is an organ or part of an organ pushing through the wall that normally holds it. In the groin, bowel or fat pushes through the abdominal wall. A fluid collection around the testis is a hydrocele."),
              Q("Hernias are classified by which two features?", "Anatomic location and status", ["Color and size", "Age and sex only", "Pain and fever"], "Hernias are classified by where they occur (inguinal, femoral, ventral) and their status (reducible, incarcerated, strangulated). These guide treatment. Color and size are not used.")
            ]
          }),
          S(179, "Hernia classifications", {
            why: "<p><b>Location</b>: <b>inguinal</b> (most: direct, indirect, femoral), ventral, incisional (post-op), umbilical (congenital). <b>Status</b>: <b>reducible</b> (soft, pushes back), <b>incarcerated</b> (firm, painful, won't reduce: <b>surgical emergency</b>), <b>strangulated</b> (incarceration + impaired blood flow: <b>bowel obstruction, toxic appearance</b>: <b>surgical emergency</b>).</p>",
            q: [
              Q("What is an incarcerated hernia?", "A firm, painful hernia that can't be reduced", ["A soft hernia that pushes back easily", "A hernia after surgery", "A hernia present since birth"], "An incarcerated hernia is stuck and cannot be pushed back. It is firm and painful. A reducible hernia can be pushed back easily."),
              Q("What turns an incarcerated hernia into a strangulated one?", "Impaired blood flow to the trapped tissue", ["Reducing it", "A cough", "Wearing a truss"], "An incarcerated hernia becomes strangulated when the trapped tissue loses its blood supply. The tissue then starts to die. That is a surgical emergency."),
              Q("Which hernia status is NOT a surgical emergency?", "Reducible", ["Incarcerated", "Strangulated", "Strangulated with obstruction"], "A reducible hernia can be pushed back and has normal blood supply. It can be repaired with planned surgery. Incarcerated and strangulated hernias need emergency care.")
            ]
          }),
          S(180, "Inguinal hernias: anatomy", {
            html: "<ul><li>Drawing of the right and left groin showing the inguinal canal, internal and external inguinal rings, inguinal ligament, femoral artery and vein, and three labeled paths: course and presentation of a femoral hernia (below the ligament), a direct inguinal hernia, and an indirect inguinal hernia (down the canal into the scrotum).</li></ul>",
            why: "<p>The <b>inguinal ligament</b> is the dividing line: direct and indirect hernias are <b>above</b> it, femoral hernias are <b>below</b> it.</p>",
            q: [
              Q("Which landmark separates femoral hernias from inguinal hernias?", "The inguinal ligament", ["The umbilicus", "The pubic symphysis", "The iliac crest"], "Femoral hernias pass below the inguinal ligament, and inguinal hernias pass above it. The ligament is the landmark that separates them. That helps identify the type on exam.")
            ]
          }),
          S(181, "Direct inguinal hernias", {
            why: "<p><b>Men over 40</b>. Above the inguinal ligament near the <b>external</b> ring, <b>rarely into the scrotum</b>. It <b>bulges forward</b>, so it is <b>not felt from within the canal</b>; you may feel it with the <b>side of the finger</b>.</p>",
            q: [
              Q("Who typically gets a direct inguinal hernia?", "Men over 40", ["Newborns", "Women more than men", "Teens only"], "Direct inguinal hernias come from a weak abdominal floor that develops with age. They typically occur in men over 40. Indirect hernias occur at all ages."),
              Q("On exam, where is a direct hernia felt?", "Against the side of the finger, bulging forward", ["At the fingertip down the canal", "Below the inguinal ligament", "In the scrotum"], "A direct hernia pushes straight forward through the weak floor of the canal. It is felt against the side of the examining finger. An indirect hernia hits the fingertip."),
              Q("Does a direct inguinal hernia usually go into the scrotum?", "Rarely", ["Always", "Usually", "Only in women"], "A direct hernia bulges straight out through the abdominal floor. It rarely travels down into the scrotum. Indirect hernias often do.")
            ]
          }),
          S(182, "Indirect inguinal hernias", {
            why: "<p>The <b>most common inguinal hernia</b>, <b>all ages</b>. Above the ligament near the <b>internal</b> ring, <b>often into the scrotum</b>; it <b>comes down the canal and touches the fingertip</b>.</p>",
            q: [
              Q("Which is the most common inguinal hernia?", "Indirect", ["Direct", "Femoral", "Umbilical"], "Indirect inguinal hernias are the most common type, making up about two thirds. They pass through the internal ring, which may remain open from birth. They occur at all ages."),
              Q("On exam, where does an indirect hernia touch the examining finger?", "The fingertip, coming down the canal", ["The side of the finger", "Nowhere, the canal is empty", "Only below the ligament"], "An indirect hernia travels down the inguinal canal from the internal ring. It hits the fingertip when the finger is placed in the canal. A direct hernia hits the side of the finger."),
              Q("Near which ring does an indirect hernia start?", "The internal inguinal ring", ["The external inguinal ring", "The femoral ring", "The umbilical ring"], "An indirect hernia enters the inguinal canal through the internal inguinal ring. It follows the path the testis took during development. A direct hernia comes through the floor near the external ring.")
            ]
          }),
          S(183, "Femoral hernias", {
            why: "<p><b>Least common</b>, <b>women more than men</b>, <b>below the inguinal ligament</b>, <b>never into the scrotum</b>; the <b>inguinal canal is empty</b> on exam.</p>",
            q: [
              Q("Which hernia is more common in women than men?", "Femoral", ["Direct", "Indirect", "None of them"], "Femoral hernias are more common in women because they have a wider pelvis and femoral canal. That is the only groin hernia more common in women. Inguinal hernias are more common in men."),
              Q("Where is a femoral hernia found?", "Below the inguinal ligament", ["Above the ligament at the internal ring", "In the scrotum", "At the umbilicus"], "A femoral hernia passes through the femoral canal below the inguinal ligament. That is how it is distinguished from inguinal hernias. It does not go into the scrotum."),
              Q("What does the inguinal canal exam show with a femoral hernia?", "An empty canal", ["A bulge at the fingertip", "A bulge at the side of the finger", "A bag of worms"], "A femoral hernia lies below the inguinal ligament, not in the inguinal canal. When the canal is examined, it is empty. That helps identify a femoral hernia.")
            ]
          }),
          S(184, "Inguinal hernias: picture review", {
            html: "<ul><li>The same groin drawing as before: indirect inguinal hernia coursing down the canal toward the scrotum, direct inguinal hernia bulging through the floor near the external ring, and femoral hernia below the inguinal ligament next to the femoral vessels.</li></ul>",
            why: "<p>Indirect: <b>down the canal</b>. Direct: <b>straight out</b>. Femoral: <b>below the ligament</b>.</p>",
            q: [
              Q("Which hernia most often courses into the scrotum?", "Indirect inguinal", ["Direct inguinal", "Femoral", "Umbilical"], "An indirect hernia follows the inguinal canal, the same path the testis took, so it often reaches the scrotum. Direct and femoral hernias rarely do. That is a key difference.")
            ]
          }),
          S(185, "Hernias: clinical features", {
            why: "<p>From <b>groin heaviness or dull discomfort</b> (reducible) to <b>severe groin pain</b> (incarcerated or strangulated). Worse with <b>increased intra-abdominal pressure</b>. Strangulation brings <b>bowel obstruction symptoms</b>: nausea, vomiting, systemic illness.</p>",
            q: [
              Q("What makes a hernia bulge and ache more?", "Increased intra-abdominal pressure", ["Lying flat", "Cold weather", "Urinating"], "Coughing, straining or lifting raise intra-abdominal pressure. That pushes abdominal contents into the hernia, making it bulge and ache more. Lying flat reduces it."),
              Q("Groin hernia with vomiting, distension and a toxic look suggests what?", "Strangulation with bowel obstruction", ["A reducible hernia", "A hydrocele", "A varicocele"], "Vomiting, distension and a toxic look with a groin hernia mean the bowel is trapped, blocked and losing blood supply. That is strangulation with obstruction. A reducible hernia would not cause systemic symptoms.")
            ]
          }),
          S(186, "Hernias: differential", {
            why: "<p>Lymphoma (nodes), hydrocele, varicocele, <b>femoral aneurysm</b>.</p>",
            q: [
              Q("Which vascular condition is on the groin hernia differential?", "Femoral aneurysm", ["Varicose veins of the leg", "DVT", "Raynaud's"], "A femoral aneurysm is a pulsatile groin mass that can look like a hernia. That is why it is on the differential. DVT and Raynaud's do not cause a groin mass.")
            ]
          }),
          S(187, "Hernias: ER treatment", {
            why: "<p><b>Ultrasound</b> to see the herniated tissue and its <b>blood supply</b>. <b>Reducible</b>: reduce and discharge for observation or elective surgery. <b>Incarcerated or strangulated</b>: true emergencies, <b>emergent surgery</b>.</p>",
            q: [
              Q("Which test evaluates a hernia and the blood supply of its contents?", "Ultrasound", ["Retrograde urethrogram", "KOH swab", "Bladder scan"], "Ultrasound shows what is inside the hernia and whether it has blood flow. That helps decide if it is strangulated. Other tests do not show this."),
              Q("What is the ER plan for a reducible inguinal hernia?", "Reduce it and discharge for observation or elective surgery", ["Emergent surgery tonight", "IV antibiotics", "Leave it unreduced"], "A reducible hernia is not an emergency. It is pushed back, and the patient is discharged for observation or planned surgery. Emergent surgery is not needed."),
              Q("What is the ER plan for a strangulated hernia?", "Emergent surgery", ["Reduce and discharge", "Truss and follow-up", "Observation for a week"], "A strangulated hernia has lost its blood supply, so the trapped tissue is dying. Emergent surgery is needed to save it. Reducing or waiting would be dangerous.")
            ]
          })
        ],
        review: [
          Q("75-year-old man, groin bulge that hits the side of the finger and doesn't enter the scrotum. Which hernia?", "Direct inguinal", ["Indirect inguinal", "Femoral", "Umbilical"], "In a 75-year-old man, a groin bulge that hits the side of the finger and does not go into the scrotum is a direct hernia. It comes from a weak floor that develops with age. An indirect hernia would hit the fingertip and may enter the scrotum."),
          Q("Woman with a bulge below the inguinal ligament and an empty canal. Which hernia?", "Femoral", ["Indirect inguinal", "Direct inguinal", "Incisional"], "A bulge below the inguinal ligament with an empty canal in a woman is a femoral hernia. Femoral hernias are more common in women. Inguinal hernias are above the ligament."),
          Q("Firm, tender, irreducible groin hernia with vomiting. Plan?", "Emergent surgery", ["Reduce forcefully and discharge", "Ultrasound and outpatient follow-up", "Antibiotics only"], "A firm, tender, irreducible hernia with vomiting is incarcerated and possibly strangulated. That needs emergent surgery. Forcing it back or waiting could cause bowel death.")
        ]
      }
    ]
  });
})();
