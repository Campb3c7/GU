/* UTI and Pyelonephritis (Raaf), slide by slide. Slide text: data/slide-text-urinary-tract.js (generated from
   source-material/text/urinary-tract.md, a copy of gu-infections.md). Pictures: images/uti-slides/.
   Every drug is named by generic AND brand. Question ids "urinary-tract|s<slide>|<i>", "urinary-tract|<lo>|r|<i>": only append. */
(function () {
  "use strict";
  var S = SlideStudy.S, Q = SlideStudy.Q;

  SlideStudy.lecture({
    id: "urinary-tract",
    title: "GU Infections (UTI)",
    short: "UTI",
    by: "Raaf",
    img: "images/uti-slides/slide-{nnn}.webp",
    los: [
      {
        id: "lo1", label: "LO 1-3", title: "Risk factors, pathogens and asymptomatic bacteriuria",
        objective: "Recall risk factors known to increase the likelihood of developing a UTI. Name the most common pathogen that has been found to cause UTIs. Recognize the definition of asymptomatic bacteriuria, and the populations who require screening and treatment for it.",
        slides: [
          S(1, "Title: UTI and pyelonephritis", {
            pic: "<ul><li>Photo of a hand holding a urine-cup badge reel.</li></ul>",
            why: "<p>The spectrum of UTI (asymptomatic bacteriuria to urosepsis), diagnosis, drugs (brand and generic), recurrent UTI, special populations, then hematuria.</p>"
          }),
          S(2, "Upper and lower urinary tract", {
            pic: "<ul><li>Diagram of kidneys, ureters, bladder, sphincter and urethra.</li></ul>",
            why: "<p><b>Upper</b> = kidneys and ureters → <b>pyelonephritis</b>. <b>Lower</b> = bladder and urethra → <b>cystitis</b>, urethritis (STI).</p>",
            q: [
              Q("Pyelonephritis is an infection of which part of the urinary tract?", "Upper tract (kidney)", ["Lower tract (bladder)", "Urethra only", "Prostate only"], "The upper tract is the kidneys and ureters."),
              Q("Urethritis is usually caused by what?", "A sexually transmitted infection", ["E. coli from the bowel", "Kidney stones", "Catheters only"], "The slide labels urethritis as STI.")
            ]
          }),
          S(3, "The spectrum of UTI", {
            pic: "<ul><li>Arrow from asymptomatic bacteriuria → uncomplicated UTI → pyelonephritis/complicated UTI → urosepsis.</li></ul>",
            why: "<p>Asymptomatic bacteriuria usually needs <b>no treatment</b>, unless the patient is <b>pregnant</b> or about to have a <b>urologic procedure</b>.</p>",
            q: [
              Q("What is the most severe end of the UTI spectrum?", "Urosepsis", ["Pyelonephritis", "Cystitis", "Asymptomatic bacteriuria"], "Urosepsis is the high-acuity end."),
              Q("When is asymptomatic bacteriuria treated?", "Pregnancy or before a urologic procedure", ["Always", "In all women over 65", "In anyone with a catheter"], "Only these two groups benefit.")
            ]
          }),
          S(4, "Pathophysiology", {
            why: "<p>A UTI is an infection along the urinary tract that <b>produces symptoms</b>. Most come from <b>rectal or perineal flora</b> climbing up the urethra.</p>",
            q: [
              Q("How do most UTIs start?", "Perineal or rectal flora ascend through the urethra", ["Bloodstream spread", "Kidney stones", "Lymphatic spread"], "Ascending infection is the usual route."),
              Q("What separates a UTI from bacteriuria alone?", "Clinical symptoms", ["The bacterial species", "Urine color", "The patient's age"], "UTI by definition produces symptoms.")
            ]
          }),
          S(5, "Epidemiology", {
            why: "<p>Young women outnumber men <b>35:1</b> (short urethra, standard teaching). Risk: frequent sex (3×/week or more), new partner, <b>diaphragm and spermicide</b>. The gap narrows to <b>2:1 by age 66</b> from prostate enlargement and instrumentation in older men.</p>",
            q: [
              Q("What is the female-to-male UTI ratio in young adults?", "35:1", ["2:1", "10:1", "1:1"], "Young women are far more affected."),
              Q("Which contraceptive method raises UTI risk?", "Diaphragm and spermicide", ["Oral contraceptive pills", "Vasectomy", "Copper IUD"], "The slide lists diaphragm and spermicide."),
              Q("Why does the gender gap shrink to 2:1 by age 66?", "Prostatic hypertrophy and instrumentation in men", ["Women stop getting UTIs", "Estrogen rises", "Men drink less water"], "BPH and catheters raise men's risk.")
            ]
          }),
          S(6, "Patient risk factors", {
            why: "<p>Female sex, <b>diabetes</b>, postmenopausal changes, <b>impaired emptying</b> (neurogenic bladder, uterine prolapse, BPH), incontinence, <b>obstruction</b> (stone, big prostate), <b>pregnancy</b>.</p>",
            q: [
              Q("Which condition raises UTI risk by impairing bladder emptying?", "Neurogenic bladder", ["Hypertension", "Asthma", "Hypothyroidism"], "Retained urine lets bacteria grow."),
              Q("Which metabolic disease is a UTI risk factor?", "Diabetes mellitus", ["Hyperlipidemia", "Gout", "Osteoporosis"], "Diabetes is on the list.")
            ]
          }),
          S(7, "Causative pathogens", {
            pic: "<ul><li>Drawing of a flagellated rod bacterium.</li></ul>",
            why: "<p><b>E. coli</b> is the most common, about <b>75%</b>. Others: Staphylococcus, Klebsiella, Proteus, Enterobacter, Pseudomonas.</p>",
            q: [
              Q("What is the most common cause of UTI?", "E. coli", ["Klebsiella", "Proteus", "Pseudomonas"], "About 75% of UTIs come from this one organism."),
              Q("About what share of UTIs does E. coli cause?", "75%", ["25%", "50%", "95%"], "The slide gives about 75%.")
            ]
          }),
          S(8, "Asymptomatic bacteriuria", {
            why: "<p><b>&gt;10<sup>5</sup> CFU/mL</b> on culture <b>without symptoms</b>. Prevalence: 10% of pregnant women, 40% of men (as on the slide), 50% of women in nursing homes, <b>100% with a catheter &gt;1 month</b>.</p>",
            q: [
              Q("What defines asymptomatic bacteriuria?", "Over 10^5 CFU/mL with no symptoms", ["Any bacteria with dysuria", "Over 10^3 CFU/mL with fever", "Pyuria with symptoms"], "Bacteria at UTI levels but no symptoms."),
              Q("What share of patients with a catheter over 1 month have bacteriuria?", "100%", ["10%", "40%", "50%"], "Long-term catheters are always colonized."),
              Q("What share of women in nursing homes have asymptomatic bacteriuria?", "50%", ["10%", "100%", "5%"], "The slide gives 50%.")
            ]
          }),
          S(9, "Who to screen and treat", {
            pic: "<ul><li>Photo of a pregnant woman.</li></ul>",
            why: "<p>Screen and treat asymptomatic bacteriuria only in <b>1 pregnant women</b> and <b>2 patients before invasive urologic procedures</b>.</p>",
            q: [
              Q("A man is scheduled for a TURP. Should he be screened for asymptomatic bacteriuria?", "Yes, before an invasive urologic procedure", ["No, never in men", "Only if febrile", "Only after surgery"], "Procedures are one of the two screening groups."),
              Q("A healthy nonpregnant woman has bacteria on a routine culture and no symptoms. What do you do?", "No treatment", ["Treat 3 days", "Treat 7 days", "Admit for IV antibiotics"], "Asymptomatic bacteriuria is not treated outside the two groups.")
            ]
          })
        ],
        review: [
          Q("A 25-year-old woman who recently started using a diaphragm has dysuria. Which factor raised her risk?", "Diaphragm and spermicide use", ["Her age alone", "Oral contraceptives", "Showering"], "Diaphragm and spermicide are behavioral risks."),
          Q("A nursing home resident with a long-term catheter has a positive culture and no symptoms. What do you do?", "Nothing, don't treat", ["Ciprofloxacin (Cipro) 7 days", "Admit for IV ceftriaxone", "Change to a suprapubic catheter"], "Catheter bacteriuria without symptoms is not treated."),
          Q("A woman at 12 weeks' pregnancy has 10^5 E. coli on screening culture and feels fine. What do you do?", "Treat with a pregnancy-safe antibiotic", ["Observe", "Repeat culture at delivery", "Treat only if symptoms appear"], "Pregnancy is one of the two treat groups.")
        ]
      },
      {
        id: "lo2", label: "LO 4-5, 13, 19", title: "Uncomplicated, complicated, pyelonephritis and urosepsis",
        objective: "Describe the differences between uncomplicated and complicated adult UTI. Describe the different signs and symptoms associated with upper tract and lower tract adult UTIs. Recognize the clinical features and treatment of urosepsis. Review the complications associated with pyelonephritis.",
        slides: [
          S(10, "Section: uncomplicated UTI", {
            why: "<p>Infection confined to the bladder.</p>"
          }),
          S(11, "Uncomplicated UTI definition", {
            why: "<p>Symptomatic bacterial infection <b>confined to the bladder</b> in <b>afebrile</b> women or men: no systemic symptoms, <b>no flank pain or CVA tenderness</b>, ≥100,000 CFU if a culture is sent.</p>",
            q: [
              Q("An uncomplicated UTI is confined to what?", "The bladder", ["The kidney", "The prostate", "The bloodstream"], "Anything beyond the bladder is complicated."),
              Q("Can a man have an uncomplicated UTI by this definition?", "Yes, if afebrile with no systemic signs", ["No, men are always complicated", "Only under age 18", "Only with a catheter"], "The slide includes afebrile women or men.")
            ]
          }),
          S(12, "Uncomplicated UTI symptoms", {
            why: "<p><b>Dysuria, frequency, urgency, hesitancy, suprapubic pain</b>, ± gross hematuria. Fever is uncommon. <b>Vaginal discharge or irritation</b> points to vaginitis, cervicitis or PID instead. No fever, chills, rigors, flank pain or CVA tenderness.</p>",
            q: [
              Q("A woman with dysuria also has vaginal discharge. What should you think of?", "Vaginitis, cervicitis or PID", ["Simple cystitis only", "Pyelonephritis", "Kidney stone"], "Discharge points away from cystitis."),
              Q("Which symptom fits simple cystitis?", "Suprapubic pain", ["Flank pain", "Rigors", "Fever of 102°F"], "Simple cystitis stays in the bladder.")
            ]
          }),
          S(13, "Clues that it's a UTI", {
            pic: "<ul><li>Cartoon ghost detective with a magnifying glass.</li></ul>",
            why: "<p>More likely UTI with several irritative symptoms, fever or back pain. <b>Dysuria best predicts a positive culture.</b> No vaginal discharge or irritation.</p>",
            q: [
              Q("Which symptom most reliably predicts a culture-positive UTI?", "Dysuria", ["Urgency", "Hematuria", "Back pain"], "The slide names dysuria."),
              Q("Which finding makes UTI less likely?", "Vaginal discharge", ["Dysuria", "Frequency", "Urgency"], "Discharge suggests a vaginal cause.")
            ]
          }),
          S(14, "Section: complicated UTI", {
            why: "<p>Infection extending beyond the bladder.</p>"
          }),
          S(15, "Complicated UTI definition", {
            why: "<p>Symptomatic infection that <b>extends beyond the bladder</b>, ≥100,000 CFU. Higher risk of <b>treatment failure or recurrence</b>.</p>",
            q: [
              Q("Why does complicated UTI matter?", "Higher risk of treatment failure or recurrence", ["It never needs antibiotics", "It is always viral", "It only occurs in children"], "The slide stresses failure and recurrence.")
            ]
          }),
          S(16, "Signs of a complicated UTI", {
            why: "<p>Any of: <b>systemic symptoms</b> (fever, chills, rigors, marked fatigue or malaise), <b>flank pain or CVA tenderness</b>, <b>nausea and vomiting</b>, <b>pelvic or perineal pain in males</b>.</p>",
            q: [
              Q("A man with dysuria has perineal pain. Simple or complicated?", "Complicated", ["Simple", "Asymptomatic bacteriuria", "Not a UTI"], "Pelvic or perineal pain in males suggests prostate spread."),
              Q("Which symptom makes a UTI complicated?", "Rigors", ["Urgency", "Frequency", "Hesitancy"], "Systemic symptoms mean spread beyond the bladder.")
            ]
          }),
          S(17, "Risk factors for complicated UTI", {
            why: "<p><b>Neonates</b>, <b>pregnancy</b>, abnormal urinary tract anatomy or function (prolapsed bladder, spinal cord injury), <b>nursing home</b>, resistance or atypical pathogens, <b>immunosuppression</b>, <b>recent GU instrumentation</b>.</p>",
            q: [
              Q("Which history raises risk for a complicated UTI?", "Recent GU instrumentation", ["Recent dental cleaning", "Recent flu shot", "Recent vacation"], "Instrumentation is a listed risk."),
              Q("Which neurologic condition raises complicated UTI risk?", "Spinal cord injury", ["Migraine", "Bell palsy", "Essential tremor"], "Abnormal bladder function is a risk.")
            ]
          }),
          S(18, "Pyelonephritis", {
            why: "<p>Complicated UTI of the <b>renal parenchyma or pelvis</b>. <b>95% ascending</b> from cystitis, <b>5% hematogenous</b>. Flank pain, fever/chills/rigors, dysuria/urgency/frequency, tachycardia, N/V, positive UA and culture.</p>",
            q: [
              Q("How does most pyelonephritis develop?", "Upward spread of cystitis", ["Hematogenous spread", "Lymphatic spread", "Direct trauma"], "95% ascends from the bladder."),
              Q("What share of pyelonephritis comes from the bloodstream?", "5%", ["50%", "95%", "25%"], "Hematogenous spread is uncommon.")
            ]
          }),
          S(19, "Pyelonephritis exam and tests", {
            why: "<p><b>CVA tenderness</b>, fever, tachycardia, abdominal tenderness beyond the suprapubic area; pelvic exam may be needed to rule out <b>PID</b>. Tests: UA and culture (100,000 CFU), CBC, BUN, Cr, GFR, pregnancy test.</p>",
            q: [
              Q("Which exam finding points to pyelonephritis?", "Costovertebral angle tenderness", ["Suprapubic tenderness only", "Vaginal discharge", "Testicular swelling"], "CVA tenderness localizes to the kidney."),
              Q("Why might a woman with suspected pyelonephritis need a pelvic exam?", "To rule out PID", ["To check for stones", "To collect a clean catch", "To check the prostate"], "PID can mimic upper UTI."),
              Q("Which lab is checked in a woman of childbearing age with pyelonephritis?", "Pregnancy test", ["PSA", "TSH", "Lipid panel"], "Pregnancy changes management and drug choice.")
            ]
          }),
          S(20, "Outpatient pyelonephritis", {
            pic: "<ul><li>Capsules; excerpt: per the ACR 2022 guideline, initial imaging is not recommended for uncomplicated pyelonephritis; most improve within 72 hours and 95% within 48 hours of proper antibiotics. Imaging is for obstruction, abscess, necrotic infection or an unclear diagnosis.</li></ul>",
            why: "<p>Routine pyelonephritis can be treated <b>outpatient</b> if the patient tolerates oral drugs; <b>95% respond within 48 h</b>. No routine imaging; close follow-up.</p>",
            q: [
              Q("What share of pyelonephritis patients respond within 48 hours?", "95%", ["50%", "25%", "75%"], "Most improve quickly on proper antibiotics."),
              Q("Does routine pyelonephritis need imaging?", "No", ["Yes, always CT", "Yes, always ultrasound", "Only in women"], "Imaging is for complications or no response.")
            ]
          }),
          S(21, "Complications of pyelonephritis", {
            why: "<p>Missed cystitis rarely causes harm; missed pyelonephritis can lead to <b>urosepsis</b>. Also <b>acute bacterial nephritis</b>, <b>renal abscess</b>, <b>emphysematous pyelonephritis</b>. About <b>1-3%</b> die.</p>",
            q: [
              Q("Which complication of pyelonephritis involves gas in the kidney?", "Emphysematous pyelonephritis", ["Renal abscess", "Hydronephrosis", "Interstitial cystitis"], "Gas-forming infection of the kidney (standard teaching)."),
              Q("About what share of patients with acute pyelonephritis die?", "1-3%", ["10-20%", "Under 0.01%", "30%"], "The slide gives 1 to 3%."),
              Q("Why is missing pyelonephritis worse than missing cystitis?", "It can progress to urosepsis", ["It always causes stones", "It spreads to the lungs", "It causes bladder cancer"], "Upper infection can become systemic.")
            ]
          }),
          S(22, "Urosepsis", {
            why: "<p>Temp <b>&gt;100.4°F or &lt;96.8°F</b>, HR <b>&gt;90</b>, RR <b>&gt;20</b>, leukocytosis. <b>Severe</b>: hypotension, organ dysfunction, lactic acidosis, oliguria, acute AMS.</p>",
            q: [
              Q("Which heart rate is a sepsis criterion?", "Over 90", ["Over 60", "Over 120", "Under 50"], "The slide lists HR above 90."),
              Q("Which low temperature counts toward urosepsis?", "Below 96.8°F", ["Below 99°F", "Below 94°F", "Below 98.6°F"], "Hypothermia is also a sepsis sign."),
              Q("Which finding makes urosepsis severe?", "Hypotension", ["Dysuria", "Frequency", "Temp 100.6°F alone"], "Organ hypoperfusion defines severe sepsis.")
            ]
          }),
          S(23, "Simple versus complicated recap", {
            why: "<p><b>Simple cystitis</b>: confined to the bladder; dysuria, frequency, urgency, suprapubic pain. <b>Complicated</b>: beyond the bladder; fever <b>&gt;99.9°F</b>, chills, rigors, fatigue, flank pain, CVA tenderness, pelvic or perineal pain in males; cystitis symptoms may or may not be present.</p>",
            q: [
              Q("Above what temperature does the recap call a UTI complicated?", "99.9°F", ["101.5°F", "103°F", "98.6°F"], "The recap table lists fever above 99.9°F."),
              Q("Must cystitis symptoms be present in a complicated UTI?", "No, they may or may not be", ["Yes, always", "Only in men", "Only in children"], "Pyelonephritis can present without dysuria.")
            ]
          }),
          S(24, "Simple or complicated? (class exercise)", {
            html: "<ul><li>Identify each as a characteristic of a simple or a complicated UTI:</li><li>Diabetic patient, no fever: <b>simple</b></li><li>CVA tenderness: <b>complicated</b></li><li>Spread to the prostate: <b>complicated</b></li><li>Fever and chills: <b>complicated</b></li><li>Male with no systemic symptoms: <b>simple</b></li><li>Geriatric patient with no systemic symptoms: <b>simple</b></li></ul><p class=\"ss-note\">The deck leaves the answers for class; these follow the deck's own definition (complicated = spread beyond the bladder).</p>",
            why: "<p>The current definition depends on <b>where the infection is</b>, not on who the patient is. A diabetic, a man or an older adult without systemic signs has a simple UTI.</p>",
            q: [
              Q("A diabetic woman has dysuria and no fever. Simple or complicated?", "Simple", ["Complicated", "Asymptomatic bacteriuria", "Urosepsis"], "No signs of spread beyond the bladder."),
              Q("A 78-year-old with dysuria and no systemic symptoms. Simple or complicated?", "Simple", ["Complicated", "Urosepsis", "Pyelonephritis"], "Age alone doesn't make it complicated.")
            ]
          }),
          S(25, "Who is higher risk? (class exercise)", {
            html: "<ul><li>Which of the following patients is at a higher risk to have a complicated UTI?</li><li>A. 22 y/o F with dysuria and chlamydia 1 month ago</li><li><b>B. 61 y/o M with prostate cancer and recent urologic procedure, indwelling catheter in place</b> ← answer</li><li>C. 49 y/o perimenopausal F with dysuria. PMHx atrophic vaginitis and hx of UTI 2 months ago, resolved with initial ABX.</li></ul><p class=\"ss-note\">The deck leaves the answer for class; B fits the deck's risk factors (recent instrumentation, catheter).</p>",
            why: "<p>Recent GU instrumentation and an indwelling catheter are listed risk factors for complicated UTI.</p>",
            q: [
              Q("Which patient has the highest risk of complicated UTI?", "61-year-old man with a recent urologic procedure and a catheter", ["22-year-old woman with past chlamydia", "49-year-old woman with a UTI 2 months ago", "30-year-old woman with dysuria only"], "Instrumentation and catheters raise risk.")
            ]
          })
        ],
        review: [
          Q("A 30-year-old woman has dysuria, urgency and suprapubic pain, temp 98.8°F, no flank pain. What is it?", "Simple cystitis", ["Pyelonephritis", "Urosepsis", "Asymptomatic bacteriuria"], "Bladder symptoms with no systemic signs."),
          Q("A woman has dysuria, fever 102°F, right CVA tenderness and vomiting. What is it?", "Pyelonephritis (complicated UTI)", ["Simple cystitis", "Vaginitis", "Asymptomatic bacteriuria"], "Fever and CVA tenderness mean upper tract."),
          Q("A man with pyelonephritis has BP 82/50, confusion and low urine output. What is it?", "Severe urosepsis", ["Simple cystitis", "Uncomplicated pyelonephritis", "Prostatitis only"], "Hypotension and organ dysfunction define severe sepsis."),
          Q("A diabetic with pyelonephritis isn't improving and has gas in the kidney on CT. What is it?", "Emphysematous pyelonephritis", ["Renal cyst", "Hydronephrosis only", "Simple cystitis"], "Gas in the kidney is a listed complication.")
        ]
      },
      {
        id: "lo3", label: "LO 6-9", title: "Urine tests: dipstick, microscopy and nitrites",
        objective: "Review the combination diagnostic tests (urine dipstick, microscopic urinalysis, urine culture) used to evaluate and diagnose a patient with a UTI. Consider the pros and cons of each of these diagnostic tests used for UTI. Recognize how patient history and a combination of diagnostic tests are utilized to make a clinical diagnosis of the various types of UTIs. Recall which pathogens cause a nitrite reaction in the urine.",
        slides: [
          S(26, "Section: diagnostic testing", {
            pic: "<ul><li>Photo of a dipstick being dipped in urine.</li></ul>",
            why: "<p>Dipstick, microscopic UA and culture.</p>"
          }),
          S(27, "Types of urine testing", {
            pic: "<ul><li><b>Urinalysis</b> (dipstick): performed in office; visual check for blood, pH, WBCs; immediate quick read, no confirmation of UTI or bacteria levels.</li><li><b>Urine culture</b>: gold standard for diagnosing a UTI; sent to a lab; results in 24-72 hours, including the bacteria type and levels.</li><li><b>Microscopic urinalysis</b>: sent out; centrifuged sediment under a microscope (RBCs 0-2/HPF, epithelial cells occasional, WBC casts none, RBC casts none, crystals few, bacteria present).</li></ul>",
            why: "<p><b>Dipstick</b> = in office, instant, no confirmation. <b>Culture</b> = <b>gold standard</b>, 24-72 h. <b>Microscopic UA</b> = sent out, counts cells, casts, crystals, bacteria.</p>",
            q: [
              Q("Which urine test is the gold standard for diagnosing a UTI?", "Urine culture", ["Dipstick", "Microscopic UA", "Gram stain"], "Culture identifies and counts the bacteria."),
              Q("How long do urine culture results take?", "24-72 hours", ["5 minutes", "1 week", "2 hours"], "Bacteria must grow on media."),
              Q("Which urine test is done in the office?", "Dipstick", ["Culture", "Microscopic UA", "Cytology"], "The dipstick gives an immediate read.")
            ]
          }),
          S(28, "Collecting a specimen", {
            html: "<ul><li>Dipstick testing is performed on a fresh urine specimen and is quick and easy to perform</li><li>The clean catch urine specimen<ul><li>Collection of a midstream urine</li><li>Specimen should be sent to lab within 2 hours, otherwise requires refrigeration</li><li>If the sample is properly collected, it should contain no or few epithelial cells</li></ul></li><li>Should urine be collected for culture before or after abx are started? <b>Before</b> (slide 60: obtain culture before antibiotics whenever possible)</li></ul>",
            why: "<p><b>Midstream clean catch</b>; to the lab within <b>2 hours</b> or refrigerate. Many <b>epithelial cells</b> = contaminated. Collect culture <b>before antibiotics</b>.</p>",
            q: [
              Q("Within how long must a urine sample reach the lab before it needs refrigeration?", "2 hours", ["24 hours", "6 hours", "15 minutes"], "Bacteria multiply in warm urine."),
              Q("Many epithelial cells on a urine sample mean what?", "The sample is contaminated", ["Severe infection", "Kidney damage", "Bladder cancer"], "A clean catch should have few epithelial cells."),
              Q("Should a urine culture be collected before or after antibiotics start?", "Before", ["After", "It doesn't matter", "Only after 3 days of antibiotics"], "Antibiotics can sterilize the culture.")
            ]
          }),
          S(29, "Catheter specimens", {
            pic: "<ul><li>Drawing of a straight catheter draining the bladder.</li></ul>",
            html: "<ul><li>A specimen collected by catheterization is indicated in the following scenarios:<ul><li>Cannot void spontaneously</li><li>Too ill</li><li>Immobilized</li><li>Extremely obese</li><li>Infants and young kids</li></ul></li><li>Avoid unnecessary catheterization because of the risk of <b>infection</b>.</li></ul><p class=\"ss-note\">The blank is left for class; infection is the answer from the catheter slides.</p>",
            why: "<p>Cath when the patient can't void, is too ill, immobilized, extremely obese, or a young child. Avoid unneeded caths because they cause <b>infection</b>.</p>",
            q: [
              Q("Which patient needs a catheterized urine sample?", "An immobilized patient who can't void", ["A healthy woman with dysuria", "A man with urethritis", "A teen who can give a clean catch"], "Cath when a clean catch isn't possible."),
              Q("Why avoid unnecessary catheterization?", "Risk of infection", ["Risk of kidney stones", "Risk of hypertension", "Risk of dehydration"], "Catheters introduce bacteria.")
            ]
          }),
          S(30, "Urine dipstick", {
            why: "<p>Positive <b>nitrite or leukocyte esterase</b> supports UTI. LE = enzyme from WBCs (pyuria). Nitrite = bacteria. <b>Both together</b> are highly predictive. Hematuria is less specific.</p>",
            q: [
              Q("Leukocyte esterase on a dipstick reflects what?", "Pyuria (white cells)", ["Bacteria", "Red cells", "Protein"], "LE is an enzyme from leukocytes."),
              Q("Which dipstick combination is highly predictive of UTI?", "Positive nitrite and leukocyte esterase", ["Positive blood and protein", "Positive glucose and ketones", "Positive urobilinogen"], "Both findings together strongly predict UTI.")
            ]
          }),
          S(31, "Nitrites", {
            why: "<p>Positive nitrite: <b>specificity &gt;90%</b>; bacteria that convert nitrate to nitrite include <b>E. coli, Klebsiella, Enterobacter</b>. Negative nitrite doesn't rule out UTI: <b>sensitivity about 50%</b>.</p>",
            q: [
              Q("What is the specificity of a positive urine nitrite?", "Over 90%", ["About 50%", "About 20%", "100%"], "A positive nitrite strongly supports UTI."),
              Q("Why doesn't a negative nitrite rule out UTI?", "Sensitivity is only about 50%", ["Nitrite is never positive", "It only detects viruses", "Specificity is low"], "Many infections are nitrite-negative."),
              Q("Which bacterium converts nitrate to nitrite?", "Klebsiella", ["Enterococcus", "Staphylococcus", "Acinetobacter"], "Gram-negative enterics like Klebsiella make nitrite.")
            ]
          }),
          S(32, "Nitrite-negative bacteria", {
            pic: "<ul><li>Micrograph of rod-shaped bacteria.</li></ul>",
            why: "<p>Don't convert nitrate to nitrite: <b>Acinetobacter, Enterococcus, Pseudomonas, Staphylococcus</b>.</p>",
            q: [
              Q("Which organism causes a nitrite-negative UTI?", "Enterococcus", ["E. coli", "Klebsiella", "Enterobacter"], "Enterococcus can't convert nitrate."),
              Q("A patient with clear UTI symptoms has LE positive, nitrite negative. Which organism could explain this?", "Staphylococcus", ["E. coli always", "Proteus always", "No organism, it's not a UTI"], "Staph doesn't make nitrite.")
            ]
          }),
          S(33, "Normal dipstick", {
            why: "<p>Clear to turbid, pale or dark yellow, SG <b>1.020-1.025</b> (as on the slide), pH <b>5.0-8.0</b>; blood, protein, glucose, LE, nitrite, urobilinogen and leukocytes all <b>negative</b>.</p>",
            q: [
              Q("What urine pH range is listed as normal?", "5.0-8.0", ["7.35-7.45", "3.0-4.0", "8.5-9.5"], "Urine pH varies widely."),
              Q("Which dipstick finding is normally negative?", "Glucose", ["Color", "pH", "Specific gravity"], "Glucose in urine is abnormal.")
            ]
          }),
          S(34, "Abnormal dipstick in UTI", {
            why: "<p>Cloudy or turbid; <b>LE positive, nitrite positive, leukocytes positive</b>; blood positive or negative. Protein, glucose and urobilinogen stay negative.</p>",
            q: [
              Q("In UTI, what is the urine blood result?", "Positive or negative", ["Always positive", "Always negative", "Strongly positive with clots"], "Hematuria may or may not occur.")
            ]
          }),
          S(35, "Microscopic urinalysis", {
            why: "<p>Sent out; counts cells, crystals, bacteria, casts (\"complete urinalysis\"). <b>0-5 WBC/HPF</b> (no pyuria) suggests another diagnosis. <b>&gt;5 WBC/HPF</b> in a symptomatic patient suggests infection.</p>",
            q: [
              Q("How many WBCs per HPF suggest infection in a symptomatic patient?", "More than 5", ["More than 50", "More than 1", "Zero"], "Pyuria above 5 per HPF suggests UTI."),
              Q("A symptomatic patient has 0-2 WBC/HPF. What does it suggest?", "Another diagnosis", ["Definite UTI", "Pyelonephritis", "Urosepsis"], "No pyuria argues against infection.")
            ]
          }),
          S(36, "Bacteriuria on microscopy", {
            why: "<p>Reported as few, moderate or many. Any bacteria <b>correlates well with culture</b>. False positives from <b>vaginal or fecal contamination</b>.</p>",
            q: [
              Q("What causes false-positive bacteria on microscopy?", "Vaginal or fecal contamination", ["Antibiotics", "Dehydration", "Kidney stones"], "Contaminating flora look like infection.")
            ]
          }),
          S(37, "Bringing it together", {
            why: "<p><b>No single history item</b> rules UTI in or out; cystitis symptoms alone are weak predictors. Accuracy improves by <b>combining history, dipstick and UA</b>.</p>",
            q: [
              Q("What gives the best diagnostic accuracy for UTI?", "History plus dipstick plus UA together", ["History alone", "Dipstick alone", "Urine color alone"], "Combining sources improves accuracy.")
            ]
          })
        ],
        review: [
          Q("A woman with dysuria has dipstick LE positive and nitrite negative. What is the best reading?", "UTI still possible; nitrite has low sensitivity", ["UTI ruled out", "Must be pyelonephritis", "Must be contamination"], "Negative nitrite doesn't exclude UTI."),
          Q("A urine sample sat on the counter for 5 hours. What is the problem?", "Bacteria may overgrow and falsely raise counts", ["Nothing", "Nitrites disappear", "The pH drops to 2"], "Samples go to the lab within 2 hours or are refrigerated."),
          Q("A UA shows many squamous epithelial cells and few bacteria. What do you do?", "Repeat a proper clean catch", ["Treat for 7 days", "Order a CT", "Admit"], "Epithelial cells mean contamination."),
          Q("A catheterized patient's urine grows Pseudomonas but the nitrite was negative. Why?", "Pseudomonas doesn't convert nitrate to nitrite", ["The lab erred", "Pseudomonas isn't a urine pathogen", "Catheters destroy nitrite"], "Pseudomonas is nitrite-negative.")
        ]
      },
      {
        id: "lo4", label: "LO 10-11", title: "Culture, resistance, imaging and look-alikes",
        objective: "Recognize the indications for ordering a urine culture and sensitivity. List indications and use of imaging modalities in the diagnosis of urinary tract infection.",
        slides: [
          S(38, "Culture diagnosis", {
            why: "<p>UTI = <b>≥10<sup>5</sup> CFU/mL plus symptoms</b>.</p>",
            q: [
              Q("What culture count, with symptoms, defines a UTI?", "10^5 CFU/mL or more", ["10^2 CFU/mL", "Any growth", "10^8 CFU/mL only"], "100,000 colonies plus symptoms.")
            ]
          }),
          S(39, "When a culture isn't needed", {
            why: "<p>No culture needed for <b>typical cystitis</b> with positive LE and nitrite; most respond to empiric therapy.</p>",
            q: [
              Q("A healthy woman has typical cystitis symptoms and a dipstick positive for LE and nitrite. Is a culture needed?", "No", ["Yes, always", "Only a blood culture", "Only if she's over 30"], "Uncomplicated cystitis is treated empirically.")
            ]
          }),
          S(40, "Indications for culture and sensitivity", {
            why: "<p><b>Complicated UTI</b>, <b>all pregnant women</b>, <b>adult males</b>, <b>relapse or reinfection</b> (always culture recurrent UTI: new bug = reinfection, same bug = relapse from incomplete treatment), <b>septic</b> patients.</p>",
            q: [
              Q("Which patient with dysuria always needs a urine culture?", "An adult man", ["A healthy young woman", "A woman with her first UTI", "A teen girl with typical cystitis"], "Adult males are on the culture list."),
              Q("A recurrent UTI grows a different organism than last time. What is it?", "Reinfection", ["Relapse", "Contamination", "Resistance"], "A new organism means reinfection."),
              Q("A recurrent UTI grows the same organism soon after treatment. What is it?", "Relapse from incomplete treatment", ["Reinfection", "Asymptomatic bacteriuria", "Colonization only"], "Same organism means relapse.")
            ]
          }),
          S(41, "Reading a culture report", {
            pic: "<ul><li>Lab report: Result 1 E. coli, greater than 100,000 CFU/mL (starred); Result 2 Klebsiella pneumoniae, 50,000-100,000 CFU/mL. Susceptibility panel: the E. coli is resistant to cefazolin, cefepime, ceftriaxone, cefuroxime and cephalothin and susceptible to amoxicillin-clavulanate, ampicillin, ciprofloxacin, ertapenem, gentamicin, imipenem, levofloxacin, nitrofurantoin, piperacillin, tetracycline, tobramycin and TMP-SMX. The Klebsiella is resistant to amoxicillin-clavulanate and ampicillin and susceptible to the rest.</li></ul>",
            why: "<p>The organism over <b>100,000 CFU</b> is the one that counts. Pick a drug marked <b>S</b> (susceptible), ideally the narrowest; avoid anything marked <b>R</b>.</p>",
            q: [
              Q("On this report, which organism meets the UTI count?", "E. coli over 100,000 CFU/mL", ["Klebsiella at 50,000-100,000", "Both equally", "Neither"], "Only the first organism is above 10^5."),
              Q("The E. coli is resistant to the cephalosporins and susceptible to nitrofurantoin. Which oral drug fits a simple cystitis?", "Nitrofurantoin (Macrobid)", ["Cephalexin (Keflex)", "Cefuroxime (Ceftin)", "Ceftriaxone (Rocephin)"], "Choose a susceptible, narrow drug.")
            ]
          }),
          S(42, "Multidrug resistance risk", {
            why: "<p>MDR = not susceptible to ≥1 agent in <b>≥3 classes</b>. Suspect it with, in the <b>last 3 months</b>: an inpatient stay, a prior MDR gram-negative or FQ-resistant Pseudomonas isolate, or use of a <b>fluoroquinolone, TMP-SMX or broad beta-lactam</b> (3rd-gen cephalosporin).</p>",
            q: [
              Q("How is multidrug resistance defined?", "Nonsusceptible to at least one agent in 3 or more classes", ["Resistant to one drug", "Resistant to penicillin only", "Any gram-negative organism"], "The slide gives at least 3 classes."),
              Q("Over what look-back window do MDR risk factors count?", "The last 3 months", ["The last 3 years", "The last week", "Lifetime"], "Recent exposures predict resistance.")
            ]
          }),
          S(43, "When to image", {
            why: "<p>No imaging for healthy patients with cystitis or pyelonephritis. Consider at presentation for <b>sepsis</b>, suspected <b>stone or obstruction</b>, <b>GFR ≤40</b>, or complicating host factors (<b>DM, pregnancy, immunocompromise, febrile male</b>).</p>",
            q: [
              Q("Below what GFR is imaging considered at presentation?", "40", ["90", "60", "15"], "The slide lists GFR 40 or less."),
              Q("Which patient with pyelonephritis should get imaging right away?", "One with suspected kidney stone", ["A healthy 24-year-old", "One with dysuria only", "One who improved in 24 hours"], "Obstruction needs imaging.")
            ]
          }),
          S(44, "Imaging when treatment fails", {
            pic: "<ul><li>CT of the abdomen showing a stone in the left kidney (arrow).</li></ul>",
            why: "<p>Image anyone not responding to proper broad-spectrum antibiotics within <b>72 hours</b> (persistent fever or leukocytosis).</p>",
            q: [
              Q("After how long without improvement on proper antibiotics should a UTI patient be imaged?", "72 hours", ["12 hours", "1 week", "2 weeks"], "Failure at 72 hours suggests a complication.")
            ]
          }),
          S(45, "Types of imaging", {
            why: "<p><b>Ultrasound</b>: obstruction, retention, hydronephrosis. <b>CT abdomen/pelvis</b>: preferred for stones, masses, infection; <b>with contrast</b> for abscess, gas, parenchyma; <b>non-contrast</b> best for stones.</p>",
            q: [
              Q("Which CT is best for a suspected renal abscess?", "CT with contrast", ["Non-contrast CT", "Plain x-ray", "MRI of the spine"], "Contrast shows abscess and parenchyma."),
              Q("Which CT is best for kidney stones?", "Non-contrast CT", ["CT with contrast", "CT angiogram", "Bone scan"], "Stones show without contrast."),
              Q("Which imaging looks for hydronephrosis or retention without radiation?", "Ultrasound", ["CT with contrast", "Nuclear scan", "Fluoroscopy"], "Ultrasound shows obstruction and residual urine.")
            ]
          }),
          S(46, "Hydronephrosis and bladder ultrasound", {
            pic: "<ul><li>Drawing of hydronephrosis: obstruction in the ureter with backed-up urine and a swollen kidney beside a normal kidney. Photo of a bladder ultrasound probe on the lower abdomen.</li></ul>",
            why: "<p><b>Hydronephrosis</b> = kidney swelling from blocked drainage. <b>Bladder ultrasound</b> diagnoses retention (pre- and post-void residual).</p>",
            q: [
              Q("How is urinary retention measured at the bedside?", "Bladder ultrasound before and after voiding", ["Urine dipstick", "CT with contrast", "Serum creatinine"], "Post-void residual shows retention.")
            ]
          }),
          S(47, "If it's not a UTI", {
            why: "<p><b>Young women</b>: vaginitis, STI, interstitial cystitis. <b>Older women</b>: GU syndrome of menopause. <b>Younger men</b>: urethritis (STI). <b>Older men</b>: prostatitis, BPH. Less common: bladder stones or foreign bodies, pelvic floor pain, pelvic congestion, medications.</p>",
            q: [
              Q("A 22-year-old man has dysuria and discharge. What is most likely?", "Urethritis from an STI", ["BPH", "Prostate cancer", "Simple cystitis"], "Young men with dysuria often have STIs."),
              Q("An older woman has recurrent culture-negative dysuria. What should you consider?", "GU syndrome of menopause", ["Testicular torsion", "Urethritis from gonorrhea always", "Pyelonephritis"], "Atrophic changes cause dysuria.")
            ]
          })
        ],
        review: [
          Q("A pregnant woman has dysuria with a positive dipstick. Do you send a culture?", "Yes, all pregnant women get a culture", ["No, treat empirically", "Only if febrile", "Only after delivery"], "Pregnancy is on the culture list."),
          Q("A man with pyelonephritis still has fever and WBC 18 after 3 days of IV ceftriaxone (Rocephin). What next?", "CT with contrast to look for abscess or obstruction", ["Stop antibiotics", "Discharge home", "Repeat dipstick only"], "Failure at 72 hours needs imaging."),
          Q("A woman had ciprofloxacin (Cipro) 6 weeks ago and now has another UTI. Why care?", "She is at risk for a multidrug-resistant organism", ["Cipro prevents future UTIs", "It means she has a stone", "It means she is pregnant"], "Recent FQ use is an MDR risk.")
        ]
      },
      {
        id: "lo5", label: "LO 15-18", title: "Antibiotics and adjunctive treatment",
        objective: "Recall the generic names, indications, contraindications and any special consideration of the various antibiotics used to treat patients with UTIs. Review the adjunctive treatments available to patients diagnosed with UTI. Recall the generic name, indication, adverse effects, contraindications, and special considerations for the adjunctive analgesic agents prescribed to treat dysuria.",
        slides: [
          S(48, "Section: treatment", {
            why: "<p>Drugs for uncomplicated and complicated UTI, adjuncts, outpatient versus inpatient, rules of thumb.</p>"
          }),
          S(49, "Pharmacology objectives", {
            why: "<p>Know each antibiotic's names, indications, contraindications and special points; adjuncts; prevention drugs and dosing; and the dysuria analgesic (phenazopyridine).</p>"
          }),
          S(50, "First-line for uncomplicated UTI", {
            why: "<p><b>Nitrofurantoin (Macrobid)</b>: women <b>5 days</b>, men 7. Avoid if early pyelonephritis, <b>CrCl &lt;60</b>, chronic lung disease. <b>TMP-SMX (Bactrim DS)</b>: women <b>3 days</b>, men 7. Avoid with <b>hyperkalemia</b>, local resistance <b>&gt;20%</b>, or use in the last 3 months. <b>Fosfomycin (Monurol)</b>: <b>single dose</b> powder, expensive; avoid if early pyelonephritis; reserve for MDR risk. <b>Pivmecillinam (Pivya)</b>: newer oral, less available in the US, helpful for MDR.</p>",
            q: [
              Q("How long is nitrofurantoin (Macrobid) given for cystitis in women?", "5 days", ["3 days", "1 dose", "14 days"], "Women take it for 5 days."),
              Q("How long is TMP-SMX (Bactrim DS) given for cystitis in women?", "3 days", ["5 days", "7 days", "Single dose"], "Women take it for 3 days."),
              Q("Below what creatinine clearance should nitrofurantoin (Macrobid) be avoided?", "60 mL/min", ["30 mL/min", "90 mL/min", "15 mL/min"], "The slide uses CrCl under 60."),
              Q("Which first-line drug is a single dose?", "Fosfomycin (Monurol)", ["Nitrofurantoin (Macrobid)", "TMP-SMX (Bactrim DS)", "Cephalexin (Keflex)"], "Fosfomycin is one powder dose."),
              Q("Above what local resistance rate should TMP-SMX (Bactrim DS) be avoided?", "20%", ["5%", "50%", "80%"], "The slide uses 20%.")
            ]
          }),
          S(51, "Second-line beta-lactams", {
            why: "<p><b>Amoxicillin-clavulanate (Augmentin)</b> 3-7 days, <b>cefadroxil (Duricef)</b> 5-7 days, <b>cephalexin (Keflex)</b> 5-7 days. For allergy to first-line drugs; generally <b>less effective</b>; usable with lower kidney function (dose-adjust if GFR &lt;30).</p>",
            q: [
              Q("Which is a second-line oral cephalosporin for cystitis?", "Cephalexin (Keflex)", ["Ceftriaxone (Rocephin)", "Cefepime (Maxipime)", "Ciprofloxacin (Cipro)"], "Cephalexin and cefadroxil are second line."),
              Q("What is the main drawback of beta-lactams for cystitis?", "Generally less effective", ["Can't be used in kidney disease", "Single dose only", "Cause tendon rupture"], "The slide says less effective."),
              Q("Below what GFR do the second-line beta-lactams need a dose adjustment?", "30", ["60", "90", "10"], "Adjust when GFR is under 30.")
            ]
          }),
          S(52, "Third-line fluoroquinolones", {
            why: "<p><b>Ciprofloxacin (Cipro)</b> and <b>levofloxacin (Levaquin)</b>, <b>3 days</b>; second line if severe beta-lactam allergy. Very effective, but <b>rising resistance</b> and severe effects: <b>tendon rupture, peripheral neuropathy, QT prolongation</b>.</p>",
            q: [
              Q("Which severe side effect is linked to ciprofloxacin (Cipro)?", "Tendon rupture", ["Orange urine", "Pulmonary fibrosis", "Hyperkalemia"], "Fluoroquinolones injure tendons."),
              Q("How long are fluoroquinolones given for uncomplicated cystitis?", "3 days", ["7 days", "14 days", "Single dose"], "The slide gives 3 days."),
              Q("When do fluoroquinolones move up to second line for cystitis?", "Severe beta-lactam allergy", ["Pregnancy", "Age under 18", "CrCl under 60"], "They replace the beta-lactams if allergic.")
            ]
          }),
          S(53, "Adjunctive treatment: phenazopyridine", {
            why: "<p><b>More fluids and frequent voiding</b>. <b>Phenazopyridine (Pyridium; OTC AZO)</b>: local bladder anesthetic for dysuria, <b>2-day</b> course. Turns <b>urine and tears orange</b>. Rare (&lt;1%): <b>AKI, hemolytic anemia, methemoglobinemia</b>. Makes the <b>dipstick unreliable</b>.</p>",
            q: [
              Q("How long is phenazopyridine (Pyridium) used?", "2 days", ["2 weeks", "1 month", "Single dose"], "It's a short symptom course."),
              Q("Which rare adverse effect does phenazopyridine (Pyridium) cause?", "Methemoglobinemia", ["Tendon rupture", "Pulmonary fibrosis", "QT prolongation"], "Hemolysis and methemoglobinemia are rare risks."),
              Q("Why should a dipstick be done before starting phenazopyridine (Pyridium)?", "It makes dipstick results unreliable", ["It sterilizes the urine", "It turns urine clear", "It raises nitrites"], "The orange dye interferes with color reads."),
              Q("Does phenazopyridine (Pyridium) treat the infection?", "No, it only numbs the bladder", ["Yes, it kills bacteria", "Yes, it replaces antibiotics", "Only for E. coli"], "It is a local anesthetic.")
            ]
          }),
          S(54, "This is not bloody urine", {
            pic: "<ul><li>Box of AZO Urinary Pain Relief (phenazopyridine hydrochloride 99.5 mg); a cup of bright orange-red urine labeled \"This is not bloody urine!\"</li></ul>",
            why: "<p>Phenazopyridine makes urine bright orange-red; warn patients so they don't think it is blood.</p>",
            q: [
              Q("A patient on AZO calls worried about red-orange urine. What do you tell her?", "It's the medicine's dye, not blood", ["Go to the ER for hematuria", "Stop all antibiotics", "It means pyelonephritis"], "Phenazopyridine discolors urine.")
            ]
          }),
          S(55, "Complicated UTI and pyelonephritis drugs", {
            why: "<p><b>Ciprofloxacin (Cipro)</b> or <b>levofloxacin (Levaquin)</b>: <b>5-7 days</b> if mild, <b>14 days</b> if severe (sepsis, abscess). <b>Culture all complicated UTIs</b>; start the drug while waiting.</p>",
            q: [
              Q("How long is a fluoroquinolone given for mild pyelonephritis?", "5-7 days", ["3 days", "14 days", "Single dose"], "Mild cases get 5 to 7 days."),
              Q("How long is treatment for complicated UTI with an abscess?", "14 days", ["3 days", "5 days", "1 dose"], "Severe infections get 14 days."),
              Q("Before starting outpatient treatment for complicated UTI, what must you send?", "A urine culture", ["A PSA", "A CT", "A blood smear"], "Culture is indicated for all complicated UTIs.")
            ]
          })
        ],
        review: [
          Q("A healthy 28-year-old woman has cystitis; local TMP-SMX resistance is 30%. Which drug?", "Nitrofurantoin (Macrobid) 5 days", ["TMP-SMX (Bactrim DS) 3 days", "Ciprofloxacin (Cipro) 14 days", "Ceftriaxone (Rocephin) IV"], "Resistance over 20% rules out TMP-SMX."),
          Q("A woman with cystitis has CrCl 45 and a sulfa allergy. Which drug?", "Cephalexin (Keflex)", ["Nitrofurantoin (Macrobid)", "TMP-SMX (Bactrim DS)", "Gentamicin"], "Nitrofurantoin needs CrCl 60 and she is sulfa allergic."),
          Q("A woman with dysuria also has low-grade fever and mild flank ache. Why not fosfomycin (Monurol)?", "Concern for early pyelonephritis", ["It's too cheap", "It causes tendon rupture", "It must be given IV"], "Fosfomycin and nitrofurantoin don't reach the kidney well."),
          Q("A man on spironolactone (Aldactone) with K 5.4 has cystitis. Which first-line drug do you avoid?", "TMP-SMX (Bactrim DS)", ["Nitrofurantoin (Macrobid)", "Fosfomycin (Monurol)", "Cephalexin (Keflex)"], "Trimethoprim raises potassium."),
          Q("A 45-year-old runner with severe penicillin anaphylaxis has cystitis and can't take first-line drugs. What remains, and what do you warn about?", "Ciprofloxacin (Cipro); tendon rupture", ["Augmentin; rash", "Keflex; diarrhea", "Fosfomycin; orange urine"], "FQs are next with severe beta-lactam allergy.")
        ]
      },
      {
        id: "lo6", label: "LO 12, 14", title: "Outpatient, inpatient and rules of thumb",
        objective: "Recall the recommended treatment and disposition of cystitis, asymptomatic bacteriuria, complicated UTI, and pyelonephritis. Recall the indications for hospitalization of patients diagnosed with cystitis, complicated UTI, pyelonephritis, and urosepsis.",
        slides: [
          S(56, "Outpatient treatment", {
            why: "<p>Healthy and tolerating oral intake → outpatient. Return for <b>more pain, fever, vomiting, or symptoms after 72 h</b> of antibiotics; then consider another diagnosis and imaging.</p>",
            q: [
              Q("Which patient with pyelonephritis can be treated outpatient?", "Healthy and tolerating oral intake", ["Vomiting everything", "Hypotensive", "Pregnant"], "Oral tolerance is the key."),
              Q("When should an outpatient UTI patient return?", "Symptoms persist after 72 hours of antibiotics", ["After 24 hours no matter what", "Only at 2 weeks", "Never"], "Persistent symptoms need re-evaluation.")
            ]
          }),
          S(57, "Admission criteria", {
            why: "<p>Admit for <b>intractable vomiting</b>, <b>urosepsis</b> or sepsis, <b>concomitant kidney stone</b>, <b>failed outpatient therapy</b>, <b>pregnant patient with pyelonephritis</b>. Decision rests on age, host factors and response.</p>",
            q: [
              Q("Which patient with pyelonephritis needs admission?", "A pregnant woman", ["A healthy 25-year-old tolerating pills", "A man with mild flank pain eating well", "A woman improving at 48 hours"], "Pregnant pyelonephritis is always admitted."),
              Q("Which stone-related finding requires admission in pyelonephritis?", "A concomitant kidney stone", ["A stone history 10 years ago", "A family history of stones", "Hematuria alone"], "Infected obstruction is dangerous.")
            ]
          }),
          S(58, "Inpatient treatment", {
            why: "<p>For pyelonephritis and urosepsis give <b>empiric IV broad gram-negative coverage</b> while awaiting blood and urine cultures: <b>3rd-gen cephalosporins</b> (ceftriaxone, Rocephin), <b>fluoroquinolones</b>, <b>aminoglycosides</b> (gentamicin). Plus analgesics, antiemetics, IV fluids.</p>",
            q: [
              Q("Which IV antibiotic class is a standard empiric choice for inpatient pyelonephritis?", "Third-generation cephalosporin", ["First-generation cephalosporin", "Macrolide", "Tetracycline"], "Ceftriaxone covers gram-negatives."),
              Q("Which cultures are drawn before IV antibiotics in urosepsis?", "Blood and urine cultures", ["Throat culture", "Stool culture", "Sputum only"], "Both guide later narrowing.")
            ]
          }),
          S(59, "Poor prognosis factors", {
            why: "<p>Advanced age or disability, <b>stones or obstruction</b>, recent instrumentation, <b>diabetes</b>, chronic nephropathy, <b>sickle cell anemia</b>, cancer, <b>immunocompromise</b> (chemo, HIV/AIDS).</p>",
            q: [
              Q("Which blood disorder predicts a worse outcome in hospitalized UTI?", "Sickle cell anemia", ["Iron deficiency", "Thalassemia trait", "Polycythemia"], "Sickle cell is on the list.")
            ]
          }),
          S(60, "Rules of thumb (1)", {
            why: "<p><b>De-escalate</b> to a narrower drug once the culture shows sensitivity. Get culture <b>before antibiotics</b>. Check <b>kidney function</b> (low → avoid Macrobid). Review the <b>last C&amp;S</b>, especially with recurrent UTI.</p>",
            q: [
              Q("The culture shows sensitivity to a narrower drug than the one started. What do you do?", "De-escalate to the narrower drug", ["Keep the broad drug", "Add a second drug", "Stop all antibiotics"], "Narrowing limits resistance."),
              Q("A recurrent UTI patient comes in. Where is a good starting point for choosing a drug?", "Her last culture and sensitivity", ["The cheapest drug", "Whatever she took last time no matter what", "A random fluoroquinolone"], "Past C&S predicts susceptibility.")
            ]
          }),
          S(61, "Rules of thumb (2)", {
            why: "<p>Early pyelonephritis → <b>no nitrofurantoin or fosfomycin</b>. Complicated UTI and pyelonephritis use the <b>same drugs</b>, which are the 3rd-line cystitis drugs at a longer duration. <b>Obese</b> patients may need higher doses (Cipro, Bactrim, Keflex).</p>",
            q: [
              Q("Which two drugs should not be used if early pyelonephritis is suspected?", "Nitrofurantoin and fosfomycin", ["Ciprofloxacin and levofloxacin", "Ceftriaxone and gentamicin", "Cephalexin and Augmentin"], "They don't reach kidney tissue well."),
              Q("Which patients may need higher antibiotic doses?", "Obese patients", ["Children under 5", "Patients with CKD", "Pregnant women in the first trimester"], "Larger volume lowers drug levels.")
            ]
          })
        ],
        review: [
          Q("A 30-year-old with pyelonephritis is vomiting everything despite antiemetics. What is the disposition?", "Admit for IV antibiotics", ["Discharge on oral cipro", "Discharge on fosfomycin", "Observe without antibiotics"], "Intractable vomiting is an admission criterion."),
          Q("A septic man with pyelonephritis is admitted. What do you start after cultures?", "IV ceftriaxone (Rocephin)", ["Oral nitrofurantoin (Macrobid)", "Oral fosfomycin (Monurol)", "Phenazopyridine (Pyridium) alone"], "Empiric IV gram-negative coverage."),
          Q("Day 3 of IV ceftriaxone: the culture grows E. coli susceptible to TMP-SMX and the patient is better. What next?", "Switch to oral TMP-SMX (Bactrim DS)", ["Add vancomycin", "Continue IV for 6 weeks", "Stop all antibiotics"], "De-escalate to a narrower oral drug.")
        ]
      },
      {
        id: "lo7", label: "LO 17", title: "Recurrent UTI and prevention",
        objective: "Recall the names, indications, and dosing schedules of medicines used for prevention of UTI.",
        slides: [
          S(62, "Section: recurrent UTI", {
            why: "<p>Risk factors, prevention habits, prophylaxis with or without antibiotics, and referral.</p>"
          }),
          S(63, "Risk factors for recurrence", {
            why: "<p>Chronic diarrhea or constipation, frequent sex, new or multiple partners, <b>low fluid intake</b>, diabetes, urethral or bladder diverticula, <b>baths instead of showers</b>, <b>wiping back to front</b>.</p>",
            q: [
              Q("Which hygiene habit raises recurrent UTI risk?", "Wiping back to front", ["Wiping front to back", "Showering", "Voiding after sex"], "Back-to-front brings bowel flora forward."),
              Q("Which bowel problem is a recurrent UTI risk?", "Chronic constipation", ["Hemorrhoids", "Lactose intolerance", "Appendicitis history"], "Chronic diarrhea or constipation is listed.")
            ]
          }),
          S(64, "Prevention habits", {
            why: "<p>Women: <b>wipe front to back</b>, <b>void after sex</b>. Children: <b>no bubble baths</b>. Everyone: <b>1.5 L water/day</b>. Cranberry, probiotics and vitamin C have <b>mixed evidence</b>.</p>",
            q: [
              Q("How much daily water intake does the slide recommend to prevent UTI?", "1.5 liters", ["500 mL", "4 liters", "8 liters"], "Higher urine flow flushes bacteria."),
              Q("What is the evidence for cranberry to prevent UTI?", "Mixed", ["Strong, first line", "None at all", "Proven harmful"], "The slide calls it mixed."),
              Q("What should children avoid to prevent UTIs?", "Bubble baths", ["Showers", "Drinking water", "Cotton underwear"], "Bubble baths irritate the urethra.")
            ]
          }),
          S(65, "Defining recurrent UTI", {
            why: "<p><b>≥2 infections in 6 months</b> or <b>≥3 in a year</b>. Prevent if it interferes with life. Antibiotic prophylaxis works but risks side effects and <b>resistance</b>.</p>",
            q: [
              Q("How is recurrent UTI defined?", "2 in 6 months or 3 in a year", ["1 in a year", "2 in a lifetime", "5 in 6 months"], "Those are the slide's thresholds."),
              Q("What is the main downside of antibiotic prophylaxis?", "Side effects and resistance", ["It never works", "It causes stones", "It requires IV access"], "Long antibiotic courses breed resistance.")
            ]
          }),
          S(66, "Suppressive antibiotics", {
            why: "<p><b>Continuous</b> daily or <b>postcoital</b> dosing (if UTIs follow sex). Low-dose <b>nitrofurantoin (Macrobid/Macrodantin)</b>, <b>TMP-SMX (Bactrim)</b>, <b>cephalexin (Keflex)</b>.</p>",
            q: [
              Q("A woman's UTIs only follow intercourse. Which prophylaxis schedule fits?", "Postcoital dosing", ["Continuous IV", "Monthly injection", "No prophylaxis possible"], "Dose only after sex."),
              Q("Which drugs are used at low dose for UTI prophylaxis?", "Nitrofurantoin, TMP-SMX or cephalexin", ["Ciprofloxacin and levofloxacin", "Ceftriaxone and gentamicin", "Fosfomycin and pivmecillinam"], "These three are listed.")
            ]
          }),
          S(67, "Methenamine hippurate", {
            why: "<p><b>Methenamine hippurate (Hiprex)</b>: urinary antiseptic, turns into <b>formaldehyde</b> in urine. Well tolerated, reduces cystitis, <b>no antibiotic resistance</b>. Reassess any prophylaxis at <b>3-6 months</b>.</p>",
            q: [
              Q("How does methenamine hippurate (Hiprex) kill bacteria?", "It becomes formaldehyde in the urine", ["It blocks folate", "It breaks the cell wall", "It blocks DNA gyrase"], "Formaldehyde is a urinary antiseptic."),
              Q("What is the main advantage of methenamine (Hiprex) over antibiotic prophylaxis?", "It doesn't cause antibiotic resistance", ["It is IV only", "It treats pyelonephritis", "It turns urine orange"], "It is an antiseptic, not an antibiotic."),
              Q("When should UTI prophylaxis be reassessed?", "At 3-6 months", ["At 1 week", "At 5 years", "Never"], "Check whether it is still working.")
            ]
          }),
          S(68, "Vaginal estrogen", {
            pic: "<ul><li>Vaginal speculum; tube of Premarin (conjugated estrogens) vaginal cream.</li></ul>",
            why: "<p>Postmenopausal: pelvic exam for <b>atrophic vaginitis</b> (dryness, painful sex). <b>Topical vaginal estrogen</b> (Premarin vaginal cream) relieves urgency and frequency and <b>reduces recurrent UTIs</b> from GU syndrome of menopause.</p>",
            q: [
              Q("A postmenopausal woman with vaginal dryness has recurrent UTIs. Which non-antibiotic option helps?", "Topical vaginal estrogen (Premarin cream)", ["Oral ciprofloxacin (Cipro) daily", "Phenazopyridine (Pyridium) daily", "Testosterone"], "Estrogen restores the vaginal and urethral tissue."),
              Q("What symptoms suggest atrophic vaginitis?", "Vaginal dryness and painful intercourse", ["Fever and flank pain", "Discharge and itching only", "Hematuria and weight loss"], "These are the listed signs.")
            ]
          }),
          S(69, "When to refer to urology", {
            why: "<p>Anatomic abnormality (obstruction), UTI with <b>high post-void residual</b>, painful bladder syndrome, recurrent UTI with <b>neurologic abnormality</b> (spinal cord injury). Send all cultures, antibiotic courses and imaging.</p>",
            q: [
              Q("Which patient with recurrent UTI should be referred to urology?", "One with a high post-void residual", ["One who drinks little water", "One who wipes back to front", "One with a single UTI"], "Retention suggests a structural or functional problem."),
              Q("What should go with a urology referral?", "All cultures, prior antibiotics and imaging", ["Only the last dipstick", "Nothing", "Only the patient's insurance"], "The specialist needs the full history.")
            ]
          }),
          S(70, "Urogynecology versus urology", {
            pic: "<ul><li>Venn diagram: <b>urogynecology</b> (\"pelvic floor doctor\", females only: pelvic floor disorders, incontinence, prolapse, chronic pelvic pain), <b>general gynecology</b> (females only), <b>urology</b> (sees males and females: urinary tract, kidney, bladder).</li></ul>",
            why: "<p><b>Urogynecology</b> treats women's pelvic floor problems; <b>urology</b> treats men and women.</p>",
            q: [
              Q("Which specialist is the \"pelvic floor doctor\" for women?", "Urogynecologist", ["Nephrologist", "Gastroenterologist", "Endocrinologist"], "Urogynecology handles pelvic floor disorders."),
              Q("Which specialty sees both men and women for urinary tract problems?", "Urology", ["Urogynecology", "General gynecology", "Obstetrics"], "Urology isn't sex-limited.")
            ]
          }),
          S(71, "The spectrum again", {
            pic: "<ul><li>Arrow low to high acuity: asymptomatic bacteriuria (most need no treatment) → simple UTI (treat, culture not required) → complicated UTI (broader coverage, higher risk, culture required; fever, chills, systemic symptoms) → urosepsis (very ill, hospitalization needed).</li></ul>",
            why: "<p>Treatment and culture needs rise along the spectrum: none → treat without culture → broader drugs with culture → hospital.</p>",
            q: [
              Q("Along the spectrum, at which stage does a culture become required?", "Complicated UTI", ["Simple UTI", "Asymptomatic bacteriuria", "Never"], "Complicated UTI needs a culture."),
              Q("Which stage of the spectrum requires hospitalization?", "Urosepsis", ["Simple UTI", "Asymptomatic bacteriuria", "Uncomplicated cystitis"], "Very ill patients are admitted.")
            ]
          })
        ],
        review: [
          Q("A 35-year-old woman has had 3 UTIs this year, each after sex. What is a good plan?", "Postcoital low-dose nitrofurantoin (Macrobid)", ["Daily ciprofloxacin (Cipro) for life", "Phenazopyridine (Pyridium) after sex", "No plan; this isn't recurrent"], "Postcoital prophylaxis fits sex-linked UTIs."),
          Q("A woman with recurrent UTIs wants to avoid antibiotics. Which drug do you offer?", "Methenamine hippurate (Hiprex)", ["Fosfomycin (Monurol)", "Levofloxacin (Levaquin)", "Cefadroxil (Duricef)"], "Methenamine is an antiseptic, not an antibiotic."),
          Q("A man with a spinal cord injury has his fourth UTI this year. What do you do?", "Refer to urology with all cultures and imaging", ["Keep treating each one alone", "Start cranberry only", "Order a PSA only"], "Recurrent UTI with a neurologic problem needs urology.")
        ]
      },
      {
        id: "lo8", label: "LO 20", title: "Catheters, pregnancy, older adults and children",
        objective: "Review how to diagnose and treat UTIs in populations with special health care needs, including patients with a chronic catheter and pregnant patients.",
        slides: [
          S(72, "Section: special populations", {
            why: "<p>Chronic catheter, pregnant women, geriatric patients, children.</p>"
          }),
          S(73, "Chronic catheter: asymptomatic bacteriuria", {
            why: "<p>Very common. <b>Don't screen or treat</b> catheter patients without symptoms; treating doesn't change outcomes.</p>",
            q: [
              Q("Should asymptomatic catheter patients be screened for bacteriuria?", "No", ["Yes, monthly", "Yes, weekly", "Only men"], "Treating it doesn't improve outcomes.")
            ]
          }),
          S(74, "Preventing catheter UTI", {
            why: "<p><b>Avoid unneeded catheters</b>, use <b>sterile technique</b>, <b>remove as soon as possible</b>.</p>",
            q: [
              Q("What is the best way to prevent catheter-associated UTI?", "Avoid unnecessary catheters and remove them early", ["Daily antibiotics", "Change the catheter daily", "Bladder irrigation every shift"], "No catheter, no CAUTI.")
            ]
          }),
          S(75, "Symptomatic catheter UTI", {
            why: "<p>New or worse <b>fever</b>, <b>rigors</b>, <b>altered mental status</b>, malaise or lethargy without another cause, flank pain or CVA tenderness, acute hematuria, pelvic discomfort; dysuria, frequency or suprapubic pain after the catheter is removed.</p>",
            q: [
              Q("A nursing home patient with a chronic catheter has new confusion and fever, no other source. What is likely?", "Symptomatic catheter-associated UTI", ["Asymptomatic bacteriuria", "Dementia progression only", "Dehydration only"], "Fever and AMS are CAUTI criteria."),
              Q("Why are dysuria and urgency hard to use for CAUTI while the catheter is in?", "The catheter bypasses normal voiding", ["They are always present", "They mean pyelonephritis", "They mean a stone"], "Those symptoms count after removal.")
            ]
          }),
          S(76, "Why pregnancy raises UTI risk", {
            why: "<p><b>Progesterone</b> relaxes urinary smooth muscle → ureteral dilation and stasis. The <b>growing uterus</b> compresses the bladder → stasis, incomplete emptying. Normal pregnancy <b>glycosuria</b> feeds bacteria.</p>",
            q: [
              Q("Which hormone causes ureteral dilation in pregnancy?", "Progesterone", ["Estrogen", "hCG", "Oxytocin"], "It relaxes urinary smooth muscle."),
              Q("Why does glucose in urine raise UTI risk in pregnancy?", "It feeds bacterial growth", ["It acidifies urine", "It kills normal flora", "It blocks the ureter"], "Glycosuria is normal in pregnancy.")
            ]
          }),
          S(77, "Asymptomatic bacteriuria in pregnancy", {
            pic: "<ul><li>Photo of a pregnant woman in pain.</li></ul>",
            why: "<p>Same rate as nonpregnant women, but untreated <b>up to 40%</b> get a symptomatic UTI and <b>30%</b> of those get pyelonephritis. Pyelonephritis → <b>low birth weight, preterm birth, preeclampsia, infant death</b>.</p>",
            q: [
              Q("Untreated in pregnancy, up to what share of asymptomatic bacteriuria becomes symptomatic?", "40%", ["5%", "10%", "90%"], "The slide gives up to 40%."),
              Q("Which pregnancy complication is linked to pyelonephritis?", "Preterm birth", ["Gestational diabetes", "Placenta previa", "Twin pregnancy"], "Pyelonephritis raises preterm birth and low birth weight.")
            ]
          }),
          S(78, "Screening in pregnancy", {
            why: "<p>ACOG and IDSA: screen <b>all pregnant women at least once in early pregnancy</b> with urine C&amp;S. ≥10<sup>5</sup> CFU without symptoms → <b>treat</b>. Most common: <b>E. coli</b>.</p>",
            q: [
              Q("When should pregnant women be screened for bacteriuria?", "At least once in early pregnancy", ["Only at delivery", "Only if symptomatic", "Never"], "ACOG and IDSA recommend early screening."),
              Q("Which test screens pregnant women for asymptomatic bacteriuria?", "Urine culture and sensitivity", ["Dipstick only", "Blood culture", "Pelvic ultrasound"], "The guideline uses urine C&S.")
            ]
          }),
          S(79, "Antibiotics in pregnancy", {
            pic: "<ul><li>Drawing of a pregnant woman; a cartoon holding a STOP sign.</li></ul>",
            why: "<p>Preferred: <b>cephalexin (Keflex)</b>, <b>nitrofurantoin (Macrobid)</b>, <b>amoxicillin (Amoxil)</b>. <b>TMP-SMX (Bactrim)</b> only if no other option, and <b>avoid in the 1st trimester</b>. Avoid <b>fluoroquinolones and tetracyclines</b>.</p>",
            q: [
              Q("Which antibiotic class is avoided in pregnancy for UTI?", "Fluoroquinolones", ["Cephalosporins", "Penicillins", "Nitrofurans"], "FQs and tetracyclines are avoided."),
              Q("When in pregnancy is TMP-SMX (Bactrim) especially avoided?", "First trimester", ["Third trimester only", "Never avoided", "Only postpartum"], "The slide says avoid in the 1st trimester."),
              Q("Which is a preferred UTI antibiotic in pregnancy?", "Cephalexin (Keflex)", ["Ciprofloxacin (Cipro)", "Doxycycline (Vibramycin)", "Levofloxacin (Levaquin)"], "Cephalexin is on the preferred list.")
            ]
          }),
          S(80, "Pyelonephritis in pregnancy", {
            why: "<p><b>Admit</b> and give IV antibiotics: <b>3rd-gen cephalosporin</b> (ceftriaxone, Rocephin). Continue IV until <b>afebrile ≥48 h</b> and CVA tenderness gone, then oral and discharge. <b>Test-of-cure culture 1-2 weeks</b> after therapy.</p>",
            q: [
              Q("What IV antibiotic is preferred for pyelonephritis in pregnancy?", "A third-generation cephalosporin like ceftriaxone (Rocephin)", ["Ciprofloxacin (Cipro)", "Gentamicin alone", "Doxycycline"], "The slide names 3rd-gen cephalosporins."),
              Q("How long must a pregnant patient be afebrile before switching to oral antibiotics?", "48 hours", ["12 hours", "1 week", "2 weeks"], "Continue IV until afebrile 48 hours."),
              Q("When is a test-of-cure culture done after pregnancy pyelonephritis?", "1-2 weeks after therapy", ["The next day", "At delivery only", "Never"], "It confirms the infection cleared.")
            ]
          }),
          S(81, "UTI in older adults", {
            why: "<p>Common, especially with <b>frailty or dementia</b>. Atypical: <b>confusion, functional decline</b>; <b>fever is uncommon</b>. High rates of asymptomatic bacteriuria make the <b>dipstick alone unreliable</b>.</p>",
            q: [
              Q("How does UTI often present in older adults?", "Confusion or functional decline", ["High fever always", "Flank pain always", "Rash"], "Atypical signs are common."),
              Q("Why is a dipstick alone unreliable in older adults?", "Asymptomatic bacteriuria is very common", ["Older adults don't make urine", "Nitrites are always negative", "The dipstick expires"], "Positive dipsticks are common without infection.")
            ]
          }),
          S(82, "Antibiotics in older adults", {
            why: "<p>Choices limited by <b>lower kidney function</b>. Higher risk of side effects: <b>C. difficile</b>, and <b>AKI and hyperkalemia with TMP-SMX</b>.</p>",
            q: [
              Q("Which side effects of TMP-SMX (Bactrim) are a concern in older adults?", "AKI and hyperkalemia", ["Tendon rupture and QT", "Orange urine", "Pulmonary fibrosis"], "Trimethoprim raises K and creatinine."),
              Q("Which bowel infection risk rises with antibiotics in older adults?", "C. difficile", ["H. pylori", "Giardia", "Salmonella"], "Antibiotics disrupt gut flora.")
            ]
          }),
          S(83, "UTI in children", {
            pic: "<ul><li>Photo of a clinician examining a young child's abdomen.</li></ul>",
            why: "<p>Since vaccines, UTI is the <b>most common bacterial infection in young children</b>. AAP: with no other focal finding, consider <b>UTI first</b> in a febrile young child. (Notes: non-toilet-trained children usually need catheterization; bags are prone to contamination.)</p>",
            q: [
              Q("What is the most common bacterial infection in young children since vaccines?", "UTI", ["Bacterial meningitis", "Pneumococcal bacteremia", "Epiglottitis"], "Vaccines cut the others."),
              Q("A febrile 1-year-old has no source on exam. What infection should you look for first?", "UTI", ["Otitis media only", "Strep throat", "Appendicitis"], "AAP says consider UTI first.")
            ]
          }),
          S(84, "Children: symptoms and collection", {
            why: "<p><b>Infants</b>: fever, irritability, poor feeding, failure to thrive. <b>School age</b>: fever, vomiting, flank pain. Collect by <b>suprapubic aspiration</b> (infants) or <b>catheter</b> until a clean catch is possible. <b>No bag specimens.</b></p>",
            q: [
              Q("Which urine collection method should not be used in young children?", "Bag collection", ["Catheterization", "Suprapubic aspiration", "Clean catch in older kids"], "Bags are often contaminated."),
              Q("How does UTI often present in infants?", "Fever, irritability and poor feeding", ["Dysuria and frequency", "Flank pain", "Hematuria"], "Infants can't describe urinary symptoms.")
            ]
          }),
          S(85, "Children 5 and under", {
            why: "<p>Evaluate within <b>72 h</b>; shorter antibiotic courses; <b>renal/bladder ultrasound after the first febrile UTI</b>; refer abnormal anatomy to urology/nephrology; treat <b>bowel/bladder dysfunction</b>, especially constipation.</p>",
            q: [
              Q("What imaging follows a first febrile UTI in a child 5 or under?", "Renal and bladder ultrasound", ["CT with contrast", "MRI", "No imaging"], "Ultrasound looks for anatomic problems."),
              Q("Which bowel problem should be treated in children with UTI?", "Constipation", ["Diarrhea", "Reflux", "Colic"], "Bowel and bladder dysfunction drives recurrence.")
            ]
          }),
          S(86, "Vesicoureteral reflux", {
            pic: "<ul><li>Reflux grades I-V, from a slightly filled ureter to a massively dilated, tortuous ureter and kidney.</li></ul>",
            why: "<p>Up to <b>40%</b> of children with UTI have <b>VUR</b>: congenital backward flow of urine from bladder to kidneys during voiding. <b>Lower threshold to image</b> children.</p>",
            q: [
              Q("Up to what share of children with UTI also have vesicoureteral reflux?", "40%", ["5%", "90%", "1%"], "The slide gives up to 40%."),
              Q("What is vesicoureteral reflux?", "Urine flowing back from bladder to kidneys during voiding", ["A kidney stone", "A urethral stricture", "An infection of the prostate"], "It is a congenital backflow.")
            ]
          })
        ],
        review: [
          Q("A pregnant woman at 8 weeks has asymptomatic E. coli bacteriuria. Which drug?", "Cephalexin (Keflex)", ["TMP-SMX (Bactrim DS)", "Ciprofloxacin (Cipro)", "No treatment"], "Bactrim is avoided in the first trimester and FQs always."),
          Q("A woman at 28 weeks has fever, CVA tenderness and vomiting. What do you do?", "Admit for IV ceftriaxone (Rocephin)", ["Outpatient oral cipro", "Outpatient nitrofurantoin", "Fosfomycin single dose"], "Pregnant pyelonephritis needs admission."),
          Q("An 88-year-old with dementia is more confused; dipstick is positive but she has no fever or urinary symptoms. What now?", "Look for other causes before blaming the urine", ["Treat for UTI immediately", "Admit for urosepsis", "Start daily prophylaxis"], "Bacteriuria is common and the dipstick unreliable in older adults."),
          Q("A 6-month-old has fever and poor feeding; urine by catheter shows infection. What imaging follows treatment?", "Renal and bladder ultrasound", ["CT abdomen", "No imaging", "MRI brain"], "Ultrasound after the first febrile UTI.")
        ]
      },
      {
        id: "lo9", label: "LO 21-23", title: "Hematuria",
        objective: "Consider the differential diagnoses of hematuria and recall the clinical features of the most common clinical presentations of hematuria. Recall the risk factors of hematuria in bladder cancer. Describe the process of work-up for hematuria and the proper treatment and follow-up indicated.",
        slides: [
          S(87, "Section: hematuria", {
            pic: "<ul><li>Gloved hand holding an orange urine cup.</li></ul>",
            why: "<p>Definitions, causes, red flags, history, exam, workup and follow-up.</p>"
          }),
          S(88, "Definitions", {
            html: "<ul><li>Gross hematuria – visible to the naked eye</li><li>Microscopic hematuria – a lab diagnosis seen on complete urinalysis<ul><li>Defined as ≥ 3 RBCs/high-power field on a properly collected and centrifuged urine sediment</li><li>Usually asymptomatic and often found incidentally</li><li>Repeat urinalysis at least once for confirmation</li></ul></li><li>A patient presents with UTI symptoms and no visible color changes to urine. Rapid UA dipstick is (-) leukocyte esterase (-) nitrites (+) blood.</li><li>Is this considered gross or microscopic hematuria, and how is this confirmed? <b>Microscopic; confirm with a microscopic urinalysis</b></li></ul><p class=\"ss-note\">The answer is left for class; this follows the deck's own definitions.</p>",
            why: "<p><b>Gross</b> = visible. <b>Microscopic</b> = <b>≥3 RBC/HPF</b> on a centrifuged sample; usually incidental; confirm with a repeat UA.</p>",
            q: [
              Q("How many RBCs per HPF define microscopic hematuria?", "3 or more", ["1 or more", "10 or more", "50 or more"], "The slide gives 3 per HPF."),
              Q("A dipstick shows blood but the urine looks normal. What kind of hematuria and how is it confirmed?", "Microscopic; confirm by microscopic UA", ["Gross; confirm by CT", "Gross; confirm by culture", "None; dipsticks are always right"], "Invisible blood is microscopic.")
            ]
          }),
          S(89, "Pathophysiology", {
            why: "<p>Any infection, inflammation or injury from kidney to urethra. <b>UTI is the most common cause</b>. <b>Stones</b> cause sudden severe flank pain and hematuria. The biggest concern is <b>malignancy</b>.</p>",
            q: [
              Q("What is the most common cause of hematuria?", "UTI", ["Bladder cancer", "Kidney stones", "Trauma"], "Infection is most common."),
              Q("What is the biggest concern with hematuria?", "Malignancy", ["Dehydration", "Anemia", "Hypertension"], "Cancer must be excluded.")
            ]
          }),
          S(90, "Major causes", {
            why: "<p><b>Cancer, infection, stones, BPH</b>, renal parenchymal lesions, <b>trauma</b>, benign idiopathic hematuria.</p>",
            q: [
              Q("Which prostate condition causes hematuria in older men?", "Benign prostatic hyperplasia", ["Prostatic calcification only", "Low testosterone", "Erectile dysfunction"], "BPH is a major cause.")
            ]
          }),
          S(91, "Red flags for urothelial cancer", {
            why: "<p><b>Smoking</b> (past or current), older age (<b>≥60 women, ≥40 men</b>), <b>male</b>, family history of bladder cancer, <b>pelvic radiation</b>, <b>chemical or dye exposure</b>. <b>Painless hematuria after 50</b> raises risk of kidney, prostate and bladder cancer.</p>",
            q: [
              Q("What is the biggest lifestyle risk for urothelial cancer?", "Smoking", ["Alcohol", "Caffeine", "Sedentary lifestyle"], "Smoking is the top listed risk."),
              Q("At what age does hematuria raise urothelial cancer risk in men?", "40 or older", ["60 or older", "20 or older", "80 or older"], "Men from 40, women from 60."),
              Q("Which job exposure raises bladder cancer risk?", "Chemicals or dyes", ["Sunlight", "Loud noise", "Cold"], "Occupational dye exposure is listed.")
            ]
          }),
          S(92, "History", {
            why: "<p>Ask about color, number of episodes, <b>clots</b>. Colicky flank pain → <b>stone</b>. Dysuria ± fever → <b>culture</b>. Recent URI + low GFR, proteinuria or casts → <b>glomerulonephritis</b>. B symptoms → <b>malignancy</b>.</p>",
            q: [
              Q("Hematuria after a recent URI with proteinuria and casts suggests what?", "Glomerulonephritis", ["Kidney stone", "Simple cystitis", "BPH"], "The slide links these to GN."),
              Q("Hematuria with weight loss and night sweats should make you think of what?", "Malignancy", ["Kidney stone", "Exercise", "Menstruation"], "B symptoms suggest cancer.")
            ]
          }),
          S(93, "Transient causes", {
            why: "<p>Recent <b>menstruation</b>, <b>vigorous exercise</b>, sexual activity, recent <b>instrumentation</b> (Foley). If present, <b>repeat microscopic UA in 2-6 weeks</b>.</p>",
            q: [
              Q("A runner has hematuria after a marathon. What do you do?", "Repeat microscopic UA in 2-6 weeks", ["CT urogram now", "Cystoscopy now", "Start antibiotics"], "Exercise causes transient hematuria."),
              Q("Which is a transient cause of hematuria?", "Recent menstruation", ["Smoking", "Pelvic radiation", "Dye exposure"], "Menstrual blood contaminates the sample.")
            ]
          }),
          S(94, "Physical exam", {
            pic: "<ul><li>Photos: petechiae on an arm, a swollen edematous foot, an abdominal exam.</li></ul>",
            why: "<p>HTN + edema → <b>nephrotic syndrome</b>. Fever &gt;101°F → pyelonephritis or prostatitis. Palpable kidney → <b>tumor or hydronephrosis</b>; palpable bladder → obstruction or retention; abdominal mass → <b>AAA</b>. Petechiae or rash → <b>coagulopathy, vasculitis</b>.</p>",
            q: [
              Q("Hematuria with petechiae suggests what?", "Coagulopathy or vasculitis", ["Kidney stone", "BPH", "Simple cystitis"], "Skin bleeding points to a systemic cause."),
              Q("A palpable kidney in a patient with hematuria suggests what?", "Tumor or hydronephrosis", ["Simple cystitis", "Urethritis", "Exercise hematuria"], "An enlarged kidney may be a mass or obstructed."),
              Q("Hematuria with hypertension and leg edema suggests what?", "Nephrotic syndrome", ["Prostatitis", "Kidney stone", "Bladder cancer"], "The slide links these findings.")
            ]
          }),
          S(95, "Lab workup", {
            why: "<p>Dipstick blood (≥1+) → <b>confirm by microscopic UA</b> (gold standard). <b>BMP</b> for kidney function, <b>PT/PTT</b> if on anticoagulants, <b>CBC</b> for anemia or leukocytosis.</p>",
            q: [
              Q("What is the gold standard test to confirm hematuria?", "Microscopic urinalysis", ["Dipstick", "CT urogram", "Urine culture"], "Microscopy counts the RBCs."),
              Q("Which lab is added for a patient with hematuria on warfarin?", "PT/PTT", ["Lipase", "TSH", "A1c"], "Check the anticoagulation level.")
            ]
          }),
          S(96, "Imaging and cystoscopy by risk", {
            why: "<p>Upper tract by <b>imaging</b>, lower tract by <b>cystoscopy</b>. <b>Low risk</b>: repeat UA in <b>6 months</b>. <b>Intermediate</b>: kidney and bladder <b>ultrasound</b>. <b>High</b>: <b>CT urography</b>. Cystoscopy for intermediate and high risk.</p>",
            q: [
              Q("Which imaging is used for a high-risk hematuria patient?", "CT urography", ["Ultrasound only", "Repeat UA in 6 months", "Plain x-ray"], "CT urography looks for urothelial tumors."),
              Q("A low-risk patient has microscopic hematuria. What is the plan?", "Repeat UA in 6 months", ["CT urography", "Cystoscopy", "Biopsy"], "Low risk gets repeat urinalysis."),
              Q("Which risk groups get cystoscopy?", "Intermediate and high risk", ["Low risk only", "Everyone", "No one"], "Cystoscopy looks at the bladder lining.")
            ]
          }),
          S(97, "Cystoscopy", {
            pic: "<ul><li>Drawings of a cystoscope passed through the urethra into the bladder in a female and through the prostate in a male.</li></ul>",
            why: "<p>Done by <b>urology</b> to see the bladder and urethra and rule out cancer or lesions in intermediate- and high-risk patients.</p>",
            q: [
              Q("Who performs cystoscopy for hematuria?", "Urologist", ["Nephrologist", "Radiologist", "Primary care PA"], "Urology does the procedure.")
            ]
          }),
          S(98, "Hematuria differential by age and history", {
            why: "<p>UTI any age. Stone &gt;20 y, sudden flank pain. BPH men &gt;40. Cancer rises &gt;60 women, &gt;40 men, smokers. Trauma. <b>GN common in childhood</b>. Anticoagulation side effect &gt;50. Exercise (resolves in <b>72 h</b>). <b>Beets, rhubarb, food dyes</b> turn urine red-brown without real bleeding.</p>",
            q: [
              Q("Red urine after eating beets with a negative microscopic UA means what?", "No true hematuria; food pigment", ["Bladder cancer", "Glomerulonephritis", "Kidney stone"], "Beets color urine without RBCs."),
              Q("Exercise-related hematuria should resolve within how long?", "72 hours", ["2 weeks", "6 months", "1 hour"], "The table gives 72 hours."),
              Q("In which age group is glomerulonephritis a common cause of hematuria?", "Childhood", ["Over 60", "Over 80", "Pregnancy only"], "The table lists GN as common in childhood.")
            ]
          }),
          S(99, "Management", {
            why: "<p>Treat the cause. After a UTI, <b>repeat microscopic UA once it clears</b>. Stable patients can be managed outpatient. <b>Any gross hematuria in an adult needs prompt urology evaluation</b> (cancer risk &gt;10%).</p>",
            q: [
              Q("An adult has gross hematuria. What is required?", "Prompt urology evaluation", ["Reassurance", "Repeat UA in a year", "Antibiotics only"], "Cancer risk is over 10%."),
              Q("After treating a UTI with hematuria, what follow-up is needed?", "Repeat microscopic UA after the infection clears", ["None", "CT in every patient", "Cystoscopy in every patient"], "Persistent blood needs workup.")
            ]
          }),
          S(100, "Rules of thumb", {
            why: "<p>Always confirm with <b>microscopic UA</b>; culture if UTI symptoms or LE/nitrite positive. Keep <b>cancer</b> on the list, especially <b>painless hematuria over 50 in a smoker</b>.</p>",
            q: [
              Q("A 62-year-old smoker has painless gross hematuria. What should you suspect?", "Bladder cancer", ["Simple cystitis", "Exercise hematuria", "Beet ingestion"], "Painless hematuria in an older smoker is cancer until proven otherwise.")
            ]
          }),
          S(101, "References", {
            why: "<p>Tintinalli, Harrison's, Eur Urol Focus 2024, Int J Urol 2022, StatPearls, IDSA complicated UTI guideline 2025.</p>"
          }),
          S(102, "References (continued)", {
            why: "<p>Source list continues.</p>"
          })
        ],
        review: [
          Q("A 55-year-old man who smoked for 30 years has 8 RBC/HPF on two UAs, no infection. Which workup?", "CT urography and cystoscopy", ["Repeat UA in a year only", "Reassurance", "Antibiotics"], "He is high risk."),
          Q("A 30-year-old woman had blood on dipstick during her period. What next?", "Repeat microscopic UA in 2-6 weeks", ["CT urography", "Cystoscopy", "Renal biopsy"], "Menstruation is a transient cause."),
          Q("A woman has sudden severe colicky flank pain and hematuria. Which imaging?", "Non-contrast CT", ["CT with contrast", "Cystoscopy", "Pelvic MRI"], "Non-contrast CT is best for stones."),
          Q("A 7-year-old has cola-colored urine 2 weeks after strep throat. What is likely?", "Post-infectious glomerulonephritis", ["Bladder cancer", "Kidney stone", "BPH"], "Recent infection plus hematuria suggests GN.")
        ]
      }
    ]
  });
})();
