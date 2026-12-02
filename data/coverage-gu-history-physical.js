/* Coverage map: GU History & Physical (Marriott). Objectives verbatim; sub-objectives = exam-testable points.
   Only append sub-objectives (ids are progress keys). */
(function () {
  "use strict";
  var O = QuestionsHub.O, U = QuestionsHub.U;
  QuestionsHub.lecture({
    id: "gu-history-physical", title: "GU History & Physical", short: "H&P", by: "Marriott",
    decks: { "": "gu-history-physical" },
    objectives: [
      O(1, "Recognize genitourinary anatomy, particularly focusing on the kidneys, bladder, male genitalia, and groin.", [
        U(1, "Kidneys are retroperitoneal; the CVA (12th rib + upper lumbar transverse processes) is where kidney tenderness is checked", "3-4"),
        U(2, "Pelvic cavity contents; bladder as a smooth-muscle reservoir", "5-6"),
        U(3, "Penis: one corpus spongiosum (urethra, meatus) and two corpora cavernosa; prepuce and smegma", "7"),
        U(4, "Testis coverings (tunica albuginea, tunica vaginalis), scrotum with dartos, epididymis on the posterolateral testis, vas deferens", "8"),
        U(5, "Prostate base (up, against the bladder) and apex (down); rectum and anal canal relations for the DRE", "9-11"),
        U(6, "Groin landmarks: inguinal ligament (ASIS to pubic tubercle), inguinal canal above it, femoral canal below it", "12-13")
      ]),
      O(2, "Describe appropriate historical details to elicit from a patient based on GU signs and symptoms.", [
        U(1, "The six common GU complaints: urinary symptoms, flank pain, penile discharge/lesions, groin pruritus, scrotal complaints, STIs", "16"),
        U(2, "Urinary symptom definitions: dysuria, urgency, frequency, hematuria, nocturia, polyuria, oliguria, incontinence, hesitancy/straining", "17-18"),
        U(3, "Where suprapubic vs prostatic (perineum, rectum) pain is felt", "17"),
        U(4, "What urinary symptoms suggest: suprapubic pain → bladder; dysuria/frequency/urgency → cystitis, urethritis, stones, prostatitis; nocturia/polyuria → DM or low ADH; oliguria → dehydration or kidney failure", "19"),
        U(5, "Incontinence types (stress, urge, overflow, functional, mixed); hesitancy and weak stream → BPH or stricture", "20"),
        U(6, "Kidney pain (dull, steady, capsule distention) vs ureteral colic (severe, colicky, radiates to the groin)", "21-22"),
        U(7, "Penile discharge: copious purulent yellow-green → gonorrhea; scant mucopurulent → chlamydia; disseminated gonorrhea (rash, tenosynovitis, arthritis)", "23-24"),
        U(8, "Penile lesions: chancre (syphilis), HSV, condylomata (HPV); nonhealing lesion → penile carcinoma", "24-26"),
        U(9, "Intense groin pruritus → scabies or pubic lice", "27-28"),
        U(10, "Scrotal complaints: ask unilateral/bilateral, tender, soft/firm; swelling causes vs testicular pain causes (epididymitis, orchitis)", "29-30"),
        U(11, "STI history: past STIs, risk behaviors, and asking which kinds of sex (anal, vaginal, oral)", "31-32"),
        U(12, "Associated symptoms to ask (fever, rash, joint pain, sore throat, conjunctivitis, anorectal symptoms)", "33"),
        U(13, "PMH/surgical/social/family history items: sexual practices, TURP, vasectomy, prostate cancer", "34"),
        U(14, "GU cancer screening: none for renal, bladder, penile, testicular; individualized PSA at 50-69 (USPSTF)", "35"),
        U(15, "STI screening: one-time HIV, hepatitis B, hepatitis C for all; at least yearly for MSM or high-risk", "36"),
        U(16, "Safe sex counseling: condoms, testing with new partners, HPV and hepatitis B vaccines, consent", "37")
      ]),
      O(3, "Describe appropriate patient positioning for all components of the GU exam and discuss techniques to minimize patient anxiety during a GU exam.", [
        U(1, "Easing anxiety: explain each step, offer a chaperone, stay professional if an erection occurs, respect refusal", "39"),
        U(2, "Standing patient with examiner seated for hernias and varicoceles; expose only the area being examined; gloves and drape", "40"),
        U(3, "Equipment: penlight, lubricant", "41"),
        U(4, "Order of the male exam: inspect, palpate, special techniques, anorectal inspection, DRE", "42"),
        U(5, "Anorectal positioning: left lateral with hips and knees flexed; females usually in lithotomy after the pelvic exam, lateral if rectal only", "79, 93-94")
      ]),
      O(4, "Compare and contrast normal and abnormal examination findings of the skin/hair, prepuce, glans, urethral meatus, penile shaft, scrotum, inguinal area, testes, epididymis, spermatic cord, vas deferens, perianal areas (including sacrococcygeal, anus, rectum, and sphincters), DRE, and prostate of the GU exam.", [
        U(1, "Penis inspection: skin, hair pattern, retract the prepuce (finds chancres and carcinoma), smegma is normal", "43"),
        U(2, "Glans and meatus: compress the glans to open the meatus; milk the shaft if discharge is reported but not seen", "44-45"),
        U(3, "Phimosis vs paraphimosis; balanitis vs balanoposthitis; excoriations → lice or scabies", "46-47"),
        U(4, "Hypospadias (ventral meatus) vs epispadias (dorsal); gonococcal vs nongonococcal discharge", "48-49"),
        U(5, "Scrotum inspection: lift to see both surfaces, contours, asymmetry; inguinal skin and nodes", "50"),
        U(6, "Abnormal scrotum: poorly developed side → cryptorchidism; swelling causes; erythema → fungal; epidermoid cysts", "51-54"),
        U(7, "Penile palpation and reducing the foreskin afterward", "55"),
        U(8, "Peyronie plaques (dorsal shaft), ventral induration → stricture or carcinoma, priapism", "56-57"),
        U(9, "Scrotal palpation technique (one- or two-handed)", "58-59"),
        U(10, "Normal testis (firm, smooth, nontender, deep visceral pain with pressure) and epididymis (posterior, nodular, cord-like)", "60"),
        U(11, "Spermatic cord and vas deferens: palpate to the external ring; vas feels stiff and tubular", "61-62"),
        U(12, "Abnormal palpation: tender swelling → epididymitis, orchitis, torsion, strangulated hernia; painless nodule → cancer; beaded vas → chronic infection; cord cyst → hydrocele of the cord", "63"),
        U(13, "Perianal inspection: normal pigmented skin; hemorrhoids, abscess, fistula, skin tags, condylomas, fissure, pruritus ani", "80-83"),
        U(14, "DRE technique: wait for the sphincter to relax, aim toward the umbilicus; if tenderness prevents entry, do not force", "84-86"),
        U(15, "Sphincter tone: tight with anxiety/inflammation/scarring; lax with S2-S4 lesions (warns of bladder involvement)", "87"),
        U(16, "Rectal wall palpation: irregular mass suspicious for cancer; bear down to bring a lesion into reach", "88"),
        U(17, "Normal prostate: rubbery, nontender, mobile, palpable median sulcus between two lateral lobes", "89-91"),
        U(18, "Female rectal exam: cervix, retroverted uterus or tampon felt through the anterior wall can mimic a mass", "94")
      ]),
      O(5, "Discuss transillumination of the scrotum, cremasteric reflex, groin hernia, and guaiac testing special techniques.", [
        U(1, "Transillumination: hydrocele glows red; varicocele and testicular tumor do not", "64-65"),
        U(2, "Cremasteric reflex: stroke the medial thigh, the testis rises; absent reflex suggests torsion", "66"),
        U(3, "Hernia exam: best with the patient standing and examiner seated; ask the patient to bear down or cough", "67, 69"),
        U(4, "Guaiac test: stool from the DRE on the card; blue = occult blood", "92")
      ]),
      O(6, "Compare and contrast the anatomy, inspection, and palpation of direct inguinal, indirect inguinal, and femoral hernias.", [
        U(1, "Course of each groin hernia relative to the inguinal ligament and canal", "68"),
        U(2, "Inspection: visible bulge; women often have no visible bulge; femoral hernia sits below the inguinal ligament, medial to the femoral artery", "69-70"),
        U(3, "Inguinal palpation technique: invaginate scrotal skin with the index finger up to the external ring", "71-72"),
        U(4, "Direct hernia: bulge near the external ring pushing against the side of the finger on cough", "73, 75"),
        U(5, "Indirect hernia: bulge sliding down the canal from the internal ring, tapping the fingertip", "74-75"),
        U(6, "Femoral hernia palpation: find the femoral pulse, move medially, have the patient cough", "76-77"),
        U(7, "Scrotal mass vs hernia: reduces when supine → indirect hernia; fingers fit above the mass → not a hernia", "78")
      ]),
      O(7, "Demonstrate appropriate recording of the GU exam in medical documentation.", [
        U(1, "Normal male genital write-up (circumcision status, no discharge/lesions, testes descended without masses, no hernias)", "96"),
        U(2, "Abnormal male genital write-up: describe a nodule by size, location, consistency, fixation, tenderness", "97"),
        U(3, "Normal anorectal and prostate write-up (sphincter tone, vault, prostate smooth with median sulcus, stool guaiac)", "98"),
        U(4, "Abnormal anorectal write-ups: exam not possible because of spasm; prostate nodule with obscured sulcus", "99-100")
      ])
    ]
  });
})();
