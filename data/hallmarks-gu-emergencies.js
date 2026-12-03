/* Hallmarks: GU Emergencies (Marriott). Source: source-material/text/gu-emergencies.md. Every condition the 11 LOs name,
   with its hallmark findings. No doses or statistics. Only APPEND hallmarks; never rename an id. */
(function () {
  "use strict";
  var C = window.Hallmarks.C;
  window.Hallmarks.lecture("gu-emergencies", "GU Emergencies", [

    /* ---------------- scrotal pain */
    C("hm-em-testicular-torsion", "Testicular torsion", "The testis twists on its spermatic cord and loses its blood supply.",
      "Teen + sudden one-sided testicular pain + vomiting + no cremasteric reflex = torsion: ultrasound and urology NOW.", [
        ["cause", "Lower pole poorly fixed to the tunica vaginalis", "A loosely anchored testis can spin on its cord."],
        ["story", "Sudden unilateral testicular pain with nausea and vomiting", "Abrupt ischemia causes sudden pain and GI symptoms."],
        ["exam", "Absent cremasteric reflex", "This is the classic torsion pearl."],
        ["buzz", "Bell clapper deformity: horizontal testis", "The free-hanging testis lies horizontally."],
        ["who", "Bimodal: infants and teens (average 16-18)", "Torsion peaks in infancy and adolescence."],
        ["timing", "Infarcts within about 6 hours", "Time is testis."],
        ["tx", "Emergent urology for orchiopexy; manual detorsion while waiting", "Detorse and fix the testis before it infarcts."]
      ], { g: "scrotal" }),

    C("hm-em-appendix-torsion", "Torsion of the testicular appendix", "A vestigial appendage on the upper testis twists and necroses.",
      "Boy 10-16 + gradual upper-pole pain + blue dot = appendix torsion: rest and analgesics.", [
        ["exam", "Blue dot sign", "The necrotic appendage shows through the skin; it is pathognomonic."],
        ["exam", "Firm, tender nodule at the upper pole early on", "The twisted appendage is a small nodule."],
        ["story", "Pain that builds more gradually than testicular torsion", "Only a tiny appendage is ischemic."],
        ["tx", "Analgesics and rest; it calcifies in 1-2 weeks", "Surgery is often unnecessary."]
      ], { g: "scrotal" }),

    C("hm-em-epididymitis", "Epididymitis", "Infection or inflammation of the epididymis.",
      "Scrotal pain over hours + tender epididymis + Prehn sign + pyuria = epididymitis (still ultrasound for torsion).", [
        ["buzz", "Most common cause of scrotal pain in adults", "The deck names epididymitis first."],
        ["exam", "Prehn sign: pain relief when the scrotum is elevated", "Elevation eases inflammatory pain."],
        ["story", "Pain building over hours after instrumentation or a UTI", "Bacteria ascend from the urinary tract."],
        ["exam", "Tender, indurated epididymis felt separately from the testis early on", "The epididymis is the inflamed part."],
        ["danger", "Testicular tumors are most often misdiagnosed as it", "Recheck an epididymitis that doesn't settle."],
        ["tx", "Febrile or septic: admit for IV antibiotics", "Systemic infection needs IV therapy."]
      ], { g: "scrotal", x: ["hm-em-orchitis"] }),

    C("hm-em-orchitis", "Orchitis", "Infection or inflammation of one or both testes.",
      "Testicular swelling days after parotid swelling = mumps orchitis; boggy epididymis = bacterial.", [
        ["cause", "Mumps: 4-7 days after parotitis", "The virus reaches the testis after the parotid."],
        ["exam", "Large, boggy, tender epididymis points to a bacterial cause", "Bacterial orchitis usually comes with epididymitis."],
        ["sx", "Scrotal pain and edema with malaise, headache, myalgias and fever", "Orchitis is often a systemic illness."],
        ["tx", "Scrotal elevation, analgesics, antibiotics by age", "Support the scrotum and treat the likely bugs."]
      ], { g: "scrotal", x: ["hm-em-epididymitis"] }),

    C("hm-em-scrotal-abscess", "Scrotal abscess", "A pus collection in the scrotal wall or inside the scrotum.",
      "Fluctuant red scrotal swelling in a well, afebrile man = abscess: I&D + oral antibiotic.", [
        ["cause", "Bacterial epididymitis or infected hair follicles", "These are the two common sources."],
        ["exam", "Induration that becomes a fluctuant mass, usually without fever", "Pus softens the area while the patient stays well."],
        ["tx", "Incision and drainage, then Bactrim, doxycycline or clindamycin", "Drain the pus and cover skin flora."],
        ["danger", "Can progress to Fournier's gangrene if untreated", "Early treatment prevents necrotizing infection."]
      ], { g: "scrotal" }),

    C("hm-em-fourniers", "Fournier's gangrene", "Necrotizing fasciitis of the perineum and scrotum.",
      "Diabetic or catheter patient + septic + pain out of proportion + crepitus = Fournier's: IV antibiotics and debridement.", [
        ["exam", "Crepitus with tense edema and bullae", "Gas-forming anaerobes crackle under necrotic skin."],
        ["buzz", "Pain out of proportion to the exam in an ill patient", "The fascia dies before the skin shows it."],
        ["who", "Diabetics, long-term Foleys, urethral trauma, immunocompromised, IV drug users", "These are the listed risk groups."],
        ["tx", "IV carbapenem or Zosyn + vancomycin + clindamycin, and surgical debridement", "Mixed aerobic and anaerobic infection needs broad cover and surgery."],
        ["img", "CT abdomen and pelvis with IV contrast", "CT shows how far the infection has spread."]
      ], { g: "scrotal" }),

    /* ---------------- prostate and urethra */
    C("hm-em-prostatitis", "Acute bacterial prostatitis", "Bacterial infection of the prostate gland.",
      "Older man + fever + perineal pain + tender boggy prostate = prostatitis, even with a clean UA.", [
        ["exam", "Tender, boggy prostate", "The inflamed gland is swollen and soft."],
        ["cause", "E. coli most often", "Gut gram-negatives ascend the urethra."],
        ["avoid", "Vigorous DRE or prostate massage", "It hurts and can spread infection."],
        ["test", "Urinalysis and culture may both be negative", "It is a clinical diagnosis."],
        ["tx", "Septic: admit and give IV piperacillin-tazobactam (Zosyn)", "Septic prostatitis needs IV coverage."]
      ], { g: "uti" }),

    C("hm-em-urethritis", "Urethritis", "Infection of the urethra, usually sexually transmitted.",
      "Young man + dysuria + urethral discharge = urethritis: ceftriaxone + doxycycline.", [
        ["sx", "Dysuria with urethral discharge in a man", "Discharge points to the urethra, not the bladder."],
        ["cause", "Gonorrhea and chlamydia, often together", "These STIs cause most cases."],
        ["ua", "Low-grade pyuria with no bacteria in a woman suggests chlamydia", "Chlamydia doesn't show on a Gram stain urinalysis."],
        ["tx", "Ceftriaxone IM plus doxycycline", "It covers both gonorrhea and chlamydia."],
        ["danger", "Treatment failure means reinfection or superinfection", "A new or different organism explains failure."]
      ], { g: "uti" }),

    /* ---------------- foreskin */
    C("hm-em-paraphimosis", "Paraphimosis", "A retracted foreskin trapped behind the glans.",
      "Swollen glans + tight band behind it + soft shaft = paraphimosis: reduce now.", [
        ["exam", "Constricting band behind the glans with a flaccid shaft", "Only the glans and band are swollen."],
        ["danger", "Necrosis and autoamputation", "The band leads to venous then arterial occlusion."],
        ["tx", "Squeeze the glans, reduce; incise the band if arterial compromise", "Less edema lets it slide; incision relieves the band."],
        ["cause", "Foreskin left retracted, for example after a Foley or forced retraction", "The foreskin was not pulled back forward."]
      ], { g: "penis" }),

    C("hm-em-phimosis", "Phimosis", "A foreskin that can't be retracted over the glans.",
      "Tight foreskin + painful erections or retention in a boy over 5 = phimosis: steroid cream and circumcision.", [
        ["who", "Normal up to age 4-5", "Incomplete retraction is physiologic in young boys."],
        ["sx", "Painful erection, dysuria and urinary retention", "The tight foreskin blocks and pulls."],
        ["tx", "Topical betamethasone, stretching, circumcision", "A steroid loosens it; circumcision cures it."],
        ["avoid", "Forcibly retracting the foreskin", "It can cause paraphimosis."]
      ], { g: "penis" }),

    C("hm-em-balanitis", "Balanitis / balanoposthitis", "Inflammation of the glans (and foreskin).",
      "Itchy red glans with exudate = balanitis; candida in an adult = check for diabetes.", [
        ["cause", "Poor hygiene most often", "Smegma and moisture under the foreskin irritate the glans."],
        ["sx", "Itchy small red lesions with a thick purulent exudate", "This is the inflamed glans."],
        ["test", "KOH swab showing hyphae", "It confirms candida."],
        ["danger", "Candida may reveal undiagnosed immunosuppression", "Diabetes or HIV lets yeast thrive."],
        ["tx", "Warm soaks plus clotrimazole, bacitracin or hydrocortisone by cause", "Treatment follows the cause."]
      ], { g: "penis" }),

    /* ---------------- painless scrotal swellings */
    C("hm-em-hydrocele", "Hydrocele", "Fluid between the layers of the tunica vaginalis.",
      "Painless soft scrotal swelling that glows with a light = hydrocele.", [
        ["exam", "Painless, soft, fluid-filled and transilluminates", "Clear fluid transmits light."],
        ["cause", "Patent processus vaginalis (communicating)", "Peritoneal fluid flows into the scrotum."],
        ["timing", "Newborn hydroceles usually resolve by the first birthday", "Management under one year is supportive."],
        ["danger", "May be reactive to a testicular tumor", "Some tumors cause a reactive hydrocele."],
        ["tx", "Repair a communicating hydrocele that persists past age 1", "It won't close on its own after then."]
      ], { g: "lumps" }),

    C("hm-em-varicocele", "Varicocele", "Dilated pampiniform plexus veins.",
      "Left bag of worms, fuller standing, gone lying down = varicocele; right-sided = check the IVC.", [
        ["exam", "Bag of worms", "Dilated veins feel like worms."],
        ["sx", "Fullness standing or with Valsalva, relieved lying down", "Gravity fills the faulty veins."],
        ["cause", "Defective vein valves, usually on the left", "Valve failure lets the veins dilate."],
        ["danger", "Decreased fertility", "Pooled blood harms sperm production."],
        ["img", "Right-sided or bilateral: evaluate for IVC obstruction", "The right gonadal vein drains straight into the IVC."],
        ["tx", "Ligation or embolization in young men with a smaller testis", "Treatment protects fertility."]
      ], { g: "lumps" }),

    C("hm-em-spermatocele", "Spermatocele", "A cyst over 2 cm at the head of the epididymis.",
      "Soft round mass above and separate from the testis = spermatocele; doesn't affect fertility.", [
        ["cutoff", "Over 2 cm (2 cm or less is an epididymal cyst)", "Size separates the two."],
        ["exam", "Soft round mass at the epididymal head, separate from the testis", "It sits above the testis."],
        ["buzz", "Does not affect fertility", "The deck says so directly."],
        ["tx", "Urology; excise only for discomfort", "Removal is for symptoms."]
      ], { g: "lumps" }),

    C("hm-em-scrotal-edema", "Scrotal edema", "Swelling of the scrotal skin from interstitial fluid.",
      "Taut, pitting, painless scrotum in heart failure or nephrotic syndrome = scrotal edema.", [
        ["cause", "Heart failure or nephrotic syndrome", "Systemic fluid overload pools in loose scrotal tissue."],
        ["exam", "Taut scrotal skin with pitting edema", "Interstitial fluid pits."],
        ["tx", "Treat the cause and elevate the scrotum", "Elevation drains the fluid."]
      ], { g: "lumps" }),

    /* ---------------- constriction and trauma */
    C("hm-em-hair-tourniquet", "Hair tourniquet", "A hair or thread wrapped tightly around the penis.",
      "Inconsolable infant + swollen, dusky penis beyond a groove = hair tourniquet: release now.", [
        ["who", "Inconsolable preverbal infant", "Babies can only cry."],
        ["exam", "Edema and discoloration beyond a thin groove; hair may be buried", "Swelling can hide the hair."],
        ["danger", "Arterial compromise and autoamputation", "Venous constriction progresses to arterial."],
        ["tx", "Immediate release of the constriction; Nair can dissolve hair", "Releasing it restores circulation."]
      ], { g: "trauma" }),

    C("hm-em-zipper", "Zipper injury", "Foreskin caught in a zipper.",
      "Child with foreskin caught in a zipper = cut the median bar, then check he can void.", [
        ["tx", "Cut the zipper's median bar", "That lets the zipper teeth separate."],
        ["test", "Confirm the urethra is patent and the child can void", "Swelling or injury can block flow."],
        ["who", "Boys: one of the most common genital injuries", "Loose foreskin catches as the zipper opens."]
      ], { g: "trauma" }),

    C("hm-em-penile-fracture", "Penile fracture", "A tear of the tunica albuginea of the corpora cavernosa.",
      "Snap during sex + swollen, bruised, bent penis = penile fracture: emergent repair.", [
        ["story", "Snapping sound during intercourse", "The tunica tears audibly."],
        ["exam", "Swollen, ecchymotic, angulated shaft", "Bleeding and the tear bend the penis."],
        ["tx", "Emergent surgical repair by urology", "The tear must be closed."],
        ["test", "Retrograde urethrogram if he can't urinate", "Exclude urethral injury."]
      ], { g: "trauma" }),

    C("hm-em-urethral-rupture", "Urethral rupture", "A torn urethra from blunt or penetrating trauma.",
      "Pelvic fracture or straddle + blood at the meatus = urethral injury: RUG first, no Foley.", [
        ["exam", "Blood at the urethral meatus", "A torn urethra bleeds at the opening."],
        ["exam", "Boggy, high-riding prostate in posterior injury", "A hematoma pushes the prostate up."],
        ["avoid", "Foley catheter before a retrograde urethrogram", "It can complete a partial tear."],
        ["tx", "Suprapubic catheter; urology and trauma consults", "Bypass the torn urethra."],
        ["cause", "Posterior: pelvic fracture; anterior: straddle injury or direct blow", "Mechanism predicts the site."]
      ], { g: "trauma" }),

    C("hm-em-straddle", "Straddle injury", "Blunt perineal trauma from falling astride an object.",
      "Fall on a bike bar + perineal bruising = straddle injury: careful exam, pelvic X-ray, ice and rest.", [
        ["cause", "Bicycle, playground equipment or toilet seat", "Falling astride crushes the perineum."],
        ["img", "Pelvic radiographs", "Look for a pelvic fracture."],
        ["danger", "Swelling hides lacerations and can cause urinary retention", "A careful exam is needed."],
        ["tx", "Cold packs, elevation, rest, analgesics; catheter if unable to void", "Most are treated conservatively."]
      ], { g: "trauma" }),

    /* ---------------- other */
    C("hm-em-priapism", "Priapism", "An erection of 4 hours or more unrelated to desire.",
      "Painful erection over 4 hours in sickle cell or after ED drugs = priapism: aspirate + phenylephrine.", [
        ["cutoff", "Erection lasting 4 hours or more", "That defines priapism."],
        ["cause", "Sickle cell disease, leukemia, ED therapies, trauma", "These are the listed causes."],
        ["tx", "Aspiration of the corpus cavernosum with alpha agonist injection", "Draining blood and constricting vessels ends it."],
        ["danger", "Impotence is a frequent complication", "Prolonged engorgement damages erectile tissue."]
      ], { g: "other" }),

    C("hm-em-hematospermia", "Hematospermia", "Blood in the ejaculate.",
      "Blood in semen after sex = usually benign; persistent = look for prostate cancer.", [
        ["cause", "Urethral trauma during intercourse most often", "Minor trauma is the usual cause."],
        ["danger", "Persistent episodes need a prostate cancer work-up", "Cancer must be excluded."],
        ["test", "Urinalysis, urine culture and an STI panel", "Look for infection first."],
        ["tx", "Treat infection and refer to urology", "It is generally benign."]
      ], { g: "other" }),

    C("hm-em-acute-retention", "Acute urinary retention", "Sudden, painful inability to pass urine.",
      "Elderly man with BPH, suprapubic pain or confusion, bladder scan 300 mL or more = catheterize first.", [
        ["cause", "Benign prostatic hypertrophy most often", "The enlarged prostate blocks the outlet."],
        ["sx", "Painful, agitated; confusion in the elderly", "Acute distention hurts (chronic retention typically doesn't)."],
        ["test", "Bladder scan 300 mL or more", "That confirms retention in the deck."],
        ["tx", "Prompt urinary catheter, then UA, culture and BMP", "Drain first, then look for cause and kidney injury."],
        ["cause", "Drugs: alpha agonists, anticholinergics, antihistamines", "They tighten the outlet or weaken the detrusor."]
      ], { g: "other" }),

    C("hm-em-constrictive-device", "Constrictive device", "A ring or band stuck on the penis.",
      "Ring stuck on the penis + dusky skin = remove it now and call urology.", [
        ["danger", "Vascular compromise with skin ulceration and necrosis", "The ring cuts off blood flow."],
        ["sx", "Edema, pain, ulceration, priapism and urinary retention", "Trapped blood and swelling follow."],
        ["tx", "Removal and urology consult", "Removal restores blood flow."]
      ], { g: "other" }),

    C("hm-em-urethral-fb", "Urethral foreign body", "An object inserted into the urethra.",
      "Object in the urethra = X-ray, antibiotics, endoscopic removal and a RUG.", [
        ["danger", "Urethral rupture, UTI and retention", "The object injures and infects."],
        ["tx", "Endoscopic removal by urology", "This limits further damage."],
        ["test", "Retrograde urethrogram to look for rupture", "It shows a tear."],
        ["cause", "Psychogenic, sexual experimentation or intoxication", "A psychiatric referral may be needed."]
      ], { g: "other" }),

    C("hm-em-genital-piercing", "Genital piercing complications", "Problems from a piercing of the genitals.",
      "Infected genital piercing = remove it and treat the infection.", [
        ["danger", "Infections including hepatitis B, C and D", "Unsterile piercing spreads bloodborne virus."],
        ["danger", "Paraphimosis and urethral rupture", "Swelling and tearing around the piercing."],
        ["tx", "Remove it and treat the underlying infection", "The deck's plan."]
      ], { g: "other" }),

    /* ---------------- hernias */
    C("hm-em-indirect-hernia", "Indirect inguinal hernia", "A hernia through the internal ring down the inguinal canal.",
      "Groin bulge that reaches the fingertip and the scrotum = indirect hernia.", [
        ["buzz", "Most common inguinal hernia", "Indirect hernias lead at all ages."],
        ["exam", "Bulges down the canal and touches the fingertip", "It follows the inguinal canal."],
        ["exam", "Often courses into the scrotum", "It follows the path of the testis."],
        ["cause", "Starts near the internal inguinal ring", "That is where the canal begins."]
      ], { g: "hernia" }),

    C("hm-em-direct-hernia", "Direct inguinal hernia", "A hernia straight through the floor near the external ring.",
      "Man over 40 with a bulge on the side of the finger that stays out of the scrotum = direct hernia.", [
        ["who", "Men over 40", "The canal floor weakens with age."],
        ["exam", "Bulges forward; felt with the side of the finger", "It pushes straight out."],
        ["exam", "Rarely enters the scrotum", "It doesn't follow the canal."],
        ["cause", "Starts near the external inguinal ring", "It pushes through the floor."]
      ], { g: "hernia" }),

    C("hm-em-femoral-hernia", "Femoral hernia", "A hernia below the inguinal ligament.",
      "Woman with a bulge below the inguinal ligament and an empty canal = femoral hernia.", [
        ["who", "Women more than men; least common", "The femoral canal is wider in women (standard teaching)."],
        ["exam", "Below the inguinal ligament with an empty inguinal canal", "It exits under the ligament."],
        ["exam", "Never into the scrotum", "It is outside the inguinal canal."]
      ], { g: "hernia" }),

    C("hm-em-strangulated-hernia", "Incarcerated / strangulated hernia", "A hernia that can't be reduced, with or without lost blood flow.",
      "Firm, painful, irreducible hernia with vomiting = incarcerated or strangulated: emergent surgery.", [
        ["exam", "Firm, painful and non-reducible", "The contents are stuck."],
        ["sx", "Bowel obstruction symptoms and a toxic appearance", "Strangulation cuts off blood flow."],
        ["img", "Ultrasound to check the blood supply of the contents", "It shows whether tissue is ischemic."],
        ["tx", "Emergent surgery", "These are true surgical emergencies."]
      ], { g: "hernia" })
  ], {});
}());
