/* Hallmarks: GU History & Physical (Marriott). Source: source-material/text/gu-history-physical.md.
   Exam findings and what they point to. Only APPEND hallmarks; never rename an id. */
(function () {
  "use strict";
  var C = window.Hallmarks.C;
  window.Hallmarks.lecture("gu-history-physical", "GU History & Physical", [

    C("hm-hp-gonorrhea", "Gonococcal urethritis", "Gonorrhea infection of the urethra.",
      "Copious, thick, yellow-green penile discharge = gonorrhea.", [
        ["sx", "Copious, thick, purulent yellow-green discharge", "Gonorrhea makes a heavy purulent discharge."],
        ["danger", "Disseminated: rash, tenosynovitis, monoarticular arthritis", "It can spread through the blood."],
        ["exam", "Purulent yellow discharge when the glans is squeezed", "Gentle pressure opens the meatus to show it."]
      ], { g: "sti" }),

    C("hm-hp-chlamydia", "Chlamydia (nongonococcal urethritis)", "The common nongonococcal cause of urethritis.",
      "Scant, clear or white mucopurulent discharge = chlamydia / NGU.", [
        ["sx", "Scant mucopurulent discharge", "Chlamydia makes less discharge than gonorrhea."],
        ["exam", "Scant white or clear meatal discharge", "That points to nongonococcal urethritis."],
        ["test", "No routine screening without risk factors", "MSM or high-risk patients test at least yearly."]
      ], { g: "sti", x: ["hm-hp-gonorrhea"] }),

    C("hm-hp-chancre", "Syphilis chancre", "The primary lesion of syphilis.",
      "Single clean painless penile ulcer = syphilis chancre.", [
        ["exam", "Single, clean, PAINLESS ulcer", "The painless ulcer is the classic chancre."],
        ["avoid", "Retract the foreskin to look for it", "Chancres can hide under the prepuce."],
        ["buzz", "Genital ulcer prompts a full workup whatever the screening rules", "Symptoms override screening."]
      ], { g: "lesion" }),

    C("hm-hp-hsv", "Genital herpes (HSV)", "Herpes simplex lesions on the genitals.",
      "Grouped vesicles on a red base = HSV.", [
        ["exam", "Grouped vesicles on a red base", "That is the herpes pattern."],
        ["sx", "Painful lesions", "Unlike the painless chancre (standard teaching)."],
        ["test", "No routine screening", "HSV is not on the routine screening list."]
      ], { g: "lesion" }),

    C("hm-hp-hpv", "Condylomata (HPV)", "Genital warts from HPV.",
      "Warty, flesh-colored genital growths = HPV condylomata.", [
        ["exam", "Warty, flesh-colored growths", "That is how genital warts look."],
        ["tx", "HPV vaccine in safe sex counseling", "Vaccination prevents it."],
        ["exam", "Can also appear perianally", "Condylomas are listed in the anorectal exam findings."]
      ], { g: "lesion" }),

    C("hm-hp-penile-ca", "Penile carcinoma", "Cancer of the penis.",
      "Non-healing, fungating penile lesion = penile carcinoma.", [
        ["exam", "Non-healing, fungating lesion", "A lesion that doesn't heal is cancer until proven otherwise."],
        ["exam", "Ventral induration of the shaft", "It can mean carcinoma or a stricture."],
        ["avoid", "Retract the foreskin: carcinomas hide under it", "Missing the glans misses the cancer."]
      ], { g: "lesion" }),

    C("hm-hp-lice", "Pubic lice or scabies", "Infestation causing intense groin itching.",
      "Intense groin itching + excoriations = pubic lice or scabies.", [
        ["sx", "Intense groin itching", "The mites or lice cause it."],
        ["exam", "Excoriations on the penile skin or pubic area", "Scratching breaks the skin."],
        ["story", "Ask whether the itch has made sores", "It helps separate infestation from other rashes."]
      ], { g: "lesion" }),

    C("hm-hp-phimosis", "Phimosis", "A foreskin that won't retract.",
      "Can't pull the foreskin back over the glans = phimosis.", [
        ["exam", "Foreskin can't be retracted over the glans", "The opening is too tight."],
        ["danger", "Hides chancres and carcinomas under the prepuce", "You can't inspect the glans."],
        ["buzz", "Smegma collects under the foreskin", "Uncircumcised penis needs retraction to clean."]
      ], { g: "foreskin" }),

    C("hm-hp-paraphimosis", "Paraphimosis", "A retracted foreskin that can't be reduced.",
      "Foreskin stuck behind the glans + swelling = paraphimosis: always reduce after exam.", [
        ["exam", "Retracted foreskin that can't be returned, with edema", "The tight band swells the glans."],
        ["avoid", "Always reduce the foreskin after the exam", "Leaving it retracted causes paraphimosis."],
        ["danger", "Edema of the glans", "The swelling makes it harder to reduce."]
      ], { g: "foreskin", x: ["hm-hp-phimosis"] }),

    C("hm-hp-balanitis", "Balanitis", "Inflammation of the glans.",
      "Red, inflamed glans = balanitis; glans + foreskin = balanoposthitis.", [
        ["exam", "Inflamed glans", "That is the definition of balanitis."],
        ["exam", "Glans and prepuce both inflamed", "That is balanoposthitis."],
        ["who", "Uncircumcised penis", "The prepuce traps moisture and smegma (standard teaching)."]
      ], { g: "foreskin" }),

    C("hm-hp-hypospadias", "Hypospadias", "Urethral meatus on the underside.",
      "Meatus on the ventral (under) side = hypospadias; on top = epispadias.", [
        ["exam", "Meatus on the VENTRAL surface", "Hypo = under."],
        ["exam", "Epispadias is the dorsal opposite", "Epi = on top."],
        ["test", "Squeeze the glans gently to open the meatus", "That shows its position and any discharge."]
      ], { g: "penis" }),

    C("hm-hp-peyronie", "Peyronie disease", "Fibrous plaque in the corpora.",
      "Palpable dorsal plaque in the shaft ± curved erection = Peyronie.", [
        ["exam", "Dorsal plaque in the corpora on palpation", "Fibrous tissue forms in the tunica."],
        ["cause", "A local penile cause of ED", "The scarred corpora don't fill evenly."],
        ["test", "Palpate the shaft between thumb and two fingers", "That is how plaques and induration are found."]
      ], { g: "penis" }),

    C("hm-hp-priapism", "Priapism", "Prolonged erection without stimulation.",
      "Erection that persists without sexual stimulation = priapism.", [
        ["exam", "Erection without stimulation", "That defines priapism."],
        ["danger", "A urologic emergency (standard teaching)", "Trapped blood starves the corpora of oxygen."],
        ["test", "Duplex Doppler can evaluate it", "Doppler shows the blood flow pattern."]
      ], { g: "penis" }),

    C("hm-hp-torsion", "Testicular torsion", "The spermatic cord twists and cuts off blood flow.",
      "Sudden painful swollen testis + absent cremasteric reflex = torsion.", [
        ["exam", "Absent cremasteric reflex", "Stroking the medial thigh fails to raise the testis."],
        ["sx", "Tender scrotal swelling", "A painful scrotum is urgent."],
        ["danger", "A painful scrotum = think urgent", "Ischemia threatens the testis."]
      ], { g: "scrotum" }),

    C("hm-hp-epididymitis", "Acute epididymitis", "Inflammation of the epididymis.",
      "Tender posterior scrotal swelling with a present cremasteric reflex = think epididymitis.", [
        ["sx", "Testicular pain with a tender swelling", "The epididymis sits on the posterolateral testis."],
        ["buzz", "On the list for a tender scrotal swelling", "Along with orchitis, torsion and strangulated hernia."],
        ["exam", "Cremasteric reflex usually present (standard teaching)", "That helps separate it from torsion."]
      ], { g: "scrotum", x: ["hm-hp-torsion"] }),

    C("hm-hp-orchitis", "Orchitis", "Inflammation of the testis, classically mumps.",
      "Red, swollen hemiscrotum after mumps = orchitis.", [
        ["exam", "Red, swollen hemiscrotum", "The inflamed testis swells the skin over it."],
        ["cause", "Mumps", "The classic viral cause."],
        ["sx", "Testicular pain", "Inflammation stretches the tunica."]
      ], { g: "scrotum", x: ["hm-hp-epididymitis", "hm-hp-torsion"] }),

    C("hm-hp-hydrocele", "Hydrocele", "Fluid collection around the testis.",
      "Painless scrotal swelling that glows red with a penlight = hydrocele.", [
        ["exam", "Transilluminates: glows red", "Fluid lets light through; solid tissue blocks it."],
        ["sx", "Painless scrotal swelling", "Fluid stretches the scrotum without inflammation."],
        ["exam", "A cystic structure in the cord = hydrocele of the cord", "Fluid can collect along the cord too."]
      ], { g: "mass" }),

    C("hm-hp-varicocele", "Varicocele", "Dilated veins of the pampiniform plexus.",
      "'Bag of worms' felt with the patient standing, doesn't transilluminate = varicocele.", [
        ["exam", "'Bag of worms' felt in the scrotum", "Dilated veins feel like worms (standard teaching)."],
        ["test", "Examine with the patient STANDING", "Gravity fills the veins."],
        ["exam", "Stays dark on transillumination", "Blood-filled veins block light."],
        ["cause", "A congenital cause of primary hypogonadism", "It's listed in the Men's Health lecture too."]
      ], { g: "mass" }),

    C("hm-hp-testis-ca", "Testicular cancer", "A solid tumor of the testis.",
      "Painless, firm testicular nodule that doesn't transilluminate = testicular cancer.", [
        ["exam", "Painless testicular nodule", "Cancer is often painless."],
        ["exam", "Solid: blocks the light", "Tumor tissue doesn't transilluminate."],
        ["test", "No routine screening, but a mass gets a full workup", "Symptoms override screening rules."]
      ], { g: "mass" }),

    C("hm-hp-cryptorchid", "Cryptorchidism", "Undescended testis.",
      "Underdeveloped, empty hemiscrotum = cryptorchidism.", [
        ["exam", "Underdeveloped side of the scrotum", "The testis never descended into it."],
        ["cause", "Causes primary hypogonadism", "The undescended testis functions poorly."],
        ["who", "Note sexual maturity in pediatric patients", "Pediatric exams look for development."]
      ], { g: "mass" }),

    C("hm-hp-direct-hernia", "Direct inguinal hernia", "Bulge through the weak floor of the canal.",
      "Bulge near the EXTERNAL ring that pushes against the side of the finger = direct.", [
        ["exam", "Bulge near the external ring, pushing the side of your finger", "It comes straight through the floor, medially."],
        ["test", "Find the external ring slit just above and lateral to the pubic tubercle", "That is where the finger starts."],
        ["test", "Patient standing, examiner on a stool, patient coughs", "Abdominal pressure shows the bulge."]
      ], { g: "hernia" }),

    C("hm-hp-indirect-hernia", "Indirect inguinal hernia", "Bulge following the cord down the canal.",
      "Bulge that slides down the canal and taps the fingertip near the INTERNAL ring = indirect.", [
        ["exam", "Bulge taps your fingertip near the internal ring", "It follows the cord's path down the canal."],
        ["exam", "Can reach the scrotum; reducible when lying down", "A scrotal mass that disappears supine is likely indirect."],
        ["buzz", "Higher and more lateral than a direct hernia", "It starts at the internal ring."]
      ], { g: "hernia", x: ["hm-hp-direct-hernia"] }),

    C("hm-hp-femoral-hernia", "Femoral hernia", "Bulge through the femoral canal.",
      "Bulge BELOW the inguinal ligament, medial to the femoral artery = femoral hernia.", [
        ["exam", "Bulge below the inguinal ligament", "The femoral canal lies below it."],
        ["exam", "Medial to the femoral artery and vein", "Find the pulse, then move medially."],
        ["who", "Women often have no visible bulge", "So palpate carefully."]
      ], { g: "hernia" }),

    C("hm-hp-pyelo", "Pyelonephritis (on exam)", "Kidney infection found at the CVA.",
      "Fever + CVA tenderness + dull steady flank ache = pyelonephritis.", [
        ["exam", "CVA tenderness (12th rib × lumbar transverse processes)", "Percussing there jars the inflamed kidney."],
        ["sx", "Dull, aching, steady flank pain", "Visceral pain from a stretched renal capsule."],
        ["test", "Percuss the CVA as part of the exam", "Kidneys are retroperitoneal; ribs guard the upper poles."]
      ], { g: "uri" }),

    C("hm-hp-colic", "Ureteral colic", "Sudden stretch of the ureter by a stone or clot.",
      "Severe waves of flank pain radiating to the groin = ureteral stone.", [
        ["sx", "Severe waves radiating around the trunk to the groin", "Sudden stretch of the ureter and renal pelvis."],
        ["cause", "Stones or clots in the ureter", "They obstruct and stretch it."],
        ["buzz", "Colicky, unlike steady kidney pain", "Ureteral peristalsis against a block comes in waves."]
      ], { g: "uri", x: ["hm-hp-pyelo"] }),

    C("hm-hp-polyuria", "Polyuria and nocturia", "Too much urine, day or night.",
      "Big 24-h urine volume + waking to void = uncontrolled diabetes or low ADH.", [
        ["cause", "Uncontrolled diabetes", "Glucose drags water out."],
        ["cause", "Low ADH", "The collecting duct can't hold water back."],
        ["sx", "Waking at night to void", "That is nocturia."]
      ], { g: "uri" }),

    C("hm-hp-obstructive", "Obstructive voiding symptoms", "Trouble getting urine out.",
      "Older man with hesitancy, straining and weak stream = BPH or stricture.", [
        ["sx", "Hesitancy, straining, weak stream", "Something narrows the outlet."],
        ["cause", "BPH or urethral stricture", "The two classic causes."],
        ["exam", "Enlarged prostate on DRE", "BPH is felt through the rectal wall (standard teaching)."]
      ], { g: "uri" }),

    C("hm-hp-irritative", "Irritative voiding symptoms", "Something irritates the bladder or urethra.",
      "Dysuria, frequency, urgency ± hematuria = cystitis, urethritis, stones, tumor or prostatitis.", [
        ["sx", "Dysuria, frequency, urgency, hematuria", "These are the irritative symptoms."],
        ["cause", "Cystitis, urethritis, stones, tumors, prostatitis", "Each irritates the lining."],
        ["sx", "Prostatic pain felt in the perineum and rectum", "Bladder pain is suprapubic instead."]
      ], { g: "uri" }),

    C("hm-hp-prostate-nodule", "Suspicious prostate on DRE", "An abnormal prostate exam.",
      "Hard nodule with the median sulcus obscured = suspicious for cancer.", [
        ["exam", "Hard nodule, median sulcus obscured", "Normal prostate is rubbery with a palpable sulcus."],
        ["test", "Left lateral position, finger aimed at the umbilicus", "That is how the DRE is done."],
        ["avoid", "In women, cervix or tampon can mimic a mass", "They're felt through the anterior rectal wall."]
      ], { g: "rectal" }),

    C("hm-hp-perianal", "Perianal abscess", "A pus collection beside the anus.",
      "Tender, fluctuant, red mass by the anus = perianal abscess.", [
        ["exam", "Tender, fluctuant, red perianal mass", "Fluctuance means pus."],
        ["exam", "A tract to the skin means an anal fistula", "Abscesses can drain through a tract."],
        ["avoid", "Too tender to enter? Don't force the finger", "Spread the anus and have the patient bear down."]
      ], { g: "rectal" }),

    C("hm-hp-fissure", "Anal fissure", "A linear tear in the anal lining.",
      "Linear anal tear with painful stools = fissure.", [
        ["exam", "Linear tear at the anus", "That is how a fissure looks."],
        ["cause", "Hard stool, IBD or STI", "These are the deck's causes."],
        ["exam", "Tight sphincter tone from pain or inflammation", "Tight tone points to anxiety, inflammation or scarring."]
      ], { g: "rectal" })
  ], {});
}());
