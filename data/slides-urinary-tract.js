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
              Q("Pyelonephritis is an infection of which part of the urinary tract?", "Upper tract (kidney)", ["Lower tract (bladder)", "Urethra only", "Prostate only"], "The upper urinary tract is the kidneys and ureters, and the lower tract is the bladder and urethra. Pyelonephritis means infection of the renal pelvis and kidney tissue, so it is an upper tract infection. Cystitis is the bladder (lower tract) version."),
              Q("Urethritis is usually caused by what?", "A sexually transmitted infection", ["E. coli from the bowel", "Kidney stones", "Catheters only"], "The deck labels urethritis as an STI, because the urethra is infected directly during sex by organisms such as gonorrhea and chlamydia. Bowel bacteria cause cystitis by climbing past the urethra into the bladder. Stones and catheters are not the usual cause.")
            ]
          }),
          S(3, "The spectrum of UTI", {
            pic: "<ul><li>Arrow from asymptomatic bacteriuria → uncomplicated UTI → pyelonephritis/complicated UTI → urosepsis.</li></ul>",
            why: "<p>Asymptomatic bacteriuria usually needs <b>no treatment</b>, unless the patient is <b>pregnant</b> or about to have a <b>urologic procedure</b>.</p>",
            q: [
              Q("What is the most severe end of the UTI spectrum?", "Urosepsis", ["Pyelonephritis", "Cystitis", "Asymptomatic bacteriuria"], "The UTI spectrum runs from asymptomatic bacteriuria to simple cystitis, then pyelonephritis or complicated UTI, then urosepsis. Urosepsis is the end where infection has spread into the blood and triggered a body-wide response, so it can cause shock and death. Pyelonephritis is serious but still mostly confined to the kidney."),
              Q("When is asymptomatic bacteriuria treated?", "Pregnancy or before a urologic procedure", ["Always", "In all women over 65", "In anyone with a catheter"], "Bacteria in the urine without symptoms usually cause no harm, and treating them only breeds resistance. Two groups are the exception: pregnant women, whose bacteriuria often turns into pyelonephritis and harms the pregnancy, and patients about to have a urologic procedure, where bacteria can be pushed into the blood. Catheter patients and older women are not routinely treated.")
            ]
          }),
          S(4, "Pathophysiology", {
            why: "<p>A UTI is an infection along the urinary tract that <b>produces symptoms</b>. Most come from <b>rectal or perineal flora</b> climbing up the urethra.</p>",
            q: [
              Q("How do most UTIs start?", "Perineal or rectal flora ascend through the urethra", ["Bloodstream spread", "Kidney stones", "Lymphatic spread"], "Most UTIs start when bacteria from the rectum or perineum colonize the area around the urethra and then climb up it into the bladder. That ascending route is why a short female urethra close to the anus raises risk. Spread through the blood or lymph is rare."),
              Q("What separates a UTI from bacteriuria alone?", "Clinical symptoms", ["The bacterial species", "Urine color", "The patient's age"], "A UTI by definition is an infection that produces clinical symptoms. Bacteria in the urine without symptoms is asymptomatic bacteriuria, which is usually left alone. The organism or the patient's age does not decide it, the symptoms do.")
            ]
          }),
          S(5, "Epidemiology", {
            why: "<p>Young women outnumber men <b>35:1</b> (short urethra, standard teaching). Risk: frequent sex (3×/week or more), new partner, <b>diaphragm and spermicide</b>. The gap narrows to <b>2:1 by age 66</b> from prostate enlargement and instrumentation in older men.</p>",
            q: [
              Q("What is the female-to-male UTI ratio in young adults?", "35:1", ["2:1", "10:1", "1:1"], "The deck gives a 35:1 female-to-male ratio in young adults. Women have a short urethra that opens near the vagina and anus, so bowel bacteria have only a short way to climb to the bladder. Young men have a long urethra and antibacterial prostatic fluid, so they rarely get UTIs."),
              Q("Which contraceptive method raises UTI risk?", "Diaphragm and spermicide", ["Oral contraceptive pills", "Vasectomy", "Copper IUD"], "A diaphragm presses on the urethra and can keep the bladder from emptying fully, and spermicide kills the protective vaginal lactobacilli. That lets bowel bacteria like Escherichia coli colonize the vaginal opening and climb into the bladder. Pills, IUDs and vasectomy do not change the local flora this way."),
              Q("Why does the gender gap shrink to 2:1 by age 66?", "Prostatic hypertrophy and instrumentation in men", ["Women stop getting UTIs", "Estrogen rises", "Men drink less water"], "In older men, prostate enlargement blocks outflow so urine sits in the bladder, and men get more catheters and urologic procedures. Both let bacteria in and help them grow. That raises men's UTI rate until the gap shrinks to about 2:1.")
            ]
          }),
          S(6, "Patient risk factors", {
            why: "<p>Female sex, <b>diabetes</b>, postmenopausal changes, <b>impaired emptying</b> (neurogenic bladder, uterine prolapse, BPH), incontinence, <b>obstruction</b> (stone, big prostate), <b>pregnancy</b>.</p>",
            q: [
              Q("Which condition raises UTI risk by impairing bladder emptying?", "Neurogenic bladder", ["Hypertension", "Asthma", "Hypothyroidism"], "A neurogenic bladder does not empty fully, so residual urine sits in the bladder. Bacteria that get in are not flushed out and can multiply. That is why impaired emptying is a major UTI risk factor."),
              Q("Which metabolic disease is a UTI risk factor?", "Diabetes mellitus", ["Hyperlipidemia", "Gout", "Osteoporosis"], "Diabetes impairs white cell function, and glucose in the urine feeds bacteria. Long-standing diabetes can also cause neuropathy that keeps the bladder from emptying. Together these raise UTI risk.")
            ]
          }),
          S(7, "Causative pathogens", {
            pic: "<ul><li>Drawing of a flagellated rod bacterium.</li></ul>",
            why: "<p><b>E. coli</b> is the most common, about <b>75%</b>. Others: Staphylococcus, Klebsiella, Proteus, Enterobacter, Pseudomonas.</p>",
            q: [
              Q("What is the most common cause of UTI?", "E. coli", ["Klebsiella", "Proteus", "Pseudomonas"], "Escherichia coli lives in the bowel and has fimbriae that stick to the urinary lining, so it is well placed to climb from the perineum into the bladder. That is why it causes about 75% of UTIs. Klebsiella, Proteus and Pseudomonas are less common causes, more often in complicated cases."),
              Q("About what share of UTIs does E. coli cause?", "75%", ["25%", "50%", "95%"], "The deck gives about 75% of UTIs as Escherichia coli. It dominates because it is the most common gram-negative bowel organism and has adhesins that grip the bladder lining. The rest are split among Klebsiella, Proteus, staph and others.")
            ]
          }),
          S(8, "Asymptomatic bacteriuria", {
            why: "<p><b>&gt;10<sup>5</sup> CFU/mL</b> on culture <b>without symptoms</b>. Prevalence: 10% of pregnant women, 40% of men (as on the slide), 50% of women in nursing homes, <b>100% with a catheter &gt;1 month</b>.</p>",
            q: [
              Q("What defines asymptomatic bacteriuria?", "Over 10^5 CFU/mL with no symptoms", ["Any bacteria with dysuria", "Over 10^3 CFU/mL with fever", "Pyuria with symptoms"], "Asymptomatic bacteriuria means a culture count at UTI levels (at least 100,000 CFU/mL) in someone with no symptoms. The bacteria are there but not causing disease. Dysuria or fever would make it a UTI instead."),
              Q("What share of patients with a catheter over 1 month have bacteriuria?", "100%", ["10%", "40%", "50%"], "A catheter is a foreign surface that bypasses the urethra and lets bacteria grow as a biofilm on it. After about a month, essentially every catheterized patient has bacteria in the urine. That is why bacteriuria alone in a catheter patient is not treated without symptoms."),
              Q("What share of women in nursing homes have asymptomatic bacteriuria?", "50%", ["10%", "100%", "5%"], "About half of women in nursing homes have bacteria in their urine without symptoms, because of incomplete emptying, incontinence and frailty. This is so common that a positive culture alone means little. Treating it does not help and only drives resistance.")
            ]
          }),
          S(9, "Who to screen and treat", {
            pic: "<ul><li>Photo of a pregnant woman.</li></ul>",
            why: "<p>Screen and treat asymptomatic bacteriuria only in <b>1 pregnant women</b> and <b>2 patients before invasive urologic procedures</b>.</p>",
            q: [
              Q("A man is scheduled for a TURP. Should he be screened for asymptomatic bacteriuria?", "Yes, before an invasive urologic procedure", ["No, never in men", "Only if febrile", "Only after surgery"], "Before an invasive urologic procedure like a TURP, bacteria in the urine can be pushed into the bloodstream through the cut tissue, causing sepsis. That is why screening and treating asymptomatic bacteriuria is recommended before such procedures. It is one of only two groups screened, along with pregnant women."),
              Q("A healthy nonpregnant woman has bacteria on a routine culture and no symptoms. What do you do?", "No treatment", ["Treat 3 days", "Treat 7 days", "Admit for IV antibiotics"], "A healthy nonpregnant woman with bacteria but no symptoms has asymptomatic bacteriuria. Treating it does not prevent later infection and only selects for resistant bacteria. It is treated only in pregnancy or before a urologic procedure.")
            ]
          })
        ],
        review: [
          Q("A 25-year-old woman who recently started using a diaphragm has dysuria. Which factor raised her risk?", "Diaphragm and spermicide use", ["Her age alone", "Oral contraceptives", "Showering"], "Diaphragm and spermicide use is a behavioral UTI risk. The diaphragm can block full bladder emptying and spermicide kills the protective lactobacilli, so bowel bacteria take over near the urethra. Starting one recently fits her new UTI."),
          Q("A nursing home resident with a long-term catheter has a positive culture and no symptoms. What do you do?", "Nothing, don't treat", ["Ciprofloxacin (Cipro) 7 days", "Admit for IV ceftriaxone", "Change to a suprapubic catheter"], "Long-term catheters are almost always colonized, so a positive culture without symptoms is expected. Treating it does not clear the biofilm on the catheter and only breeds resistant bacteria. So without symptoms, nothing is done."),
          Q("A woman at 12 weeks' pregnancy has 10^5 E. coli on screening culture and feels fine. What do you do?", "Treat with a pregnancy-safe antibiotic", ["Observe", "Repeat culture at delivery", "Treat only if symptoms appear"], "In pregnancy, hormones relax the ureters and the uterus compresses them, so bacteriuria often climbs to pyelonephritis, which can cause preterm labor. That is why pregnant women are screened and treated even without symptoms. A pregnancy-safe antibiotic is used.")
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
              Q("An uncomplicated UTI is confined to what?", "The bladder", ["The kidney", "The prostate", "The bloodstream"], "An uncomplicated UTI is a symptomatic infection limited to the bladder in someone without systemic signs. Once infection reaches the kidney, prostate or blood, it is complicated. That is why fever and flank pain change the category."),
              Q("Can a man have an uncomplicated UTI by this definition?", "Yes, if afebrile with no systemic signs", ["No, men are always complicated", "Only under age 18", "Only with a catheter"], "The deck defines uncomplicated UTI as a bladder infection in afebrile women or men without systemic symptoms or flank pain. So a man can have one if he has only bladder symptoms. Male sex alone does not make it complicated by this definition, although men still get a culture.")
            ]
          }),
          S(12, "Uncomplicated UTI symptoms", {
            why: "<p><b>Dysuria, frequency, urgency, hesitancy, suprapubic pain</b>, ± gross hematuria. Fever is uncommon. <b>Vaginal discharge or irritation</b> points to vaginitis, cervicitis or PID instead. No fever, chills, rigors, flank pain or CVA tenderness.</p>",
            q: [
              Q("A woman with dysuria also has vaginal discharge. What should you think of?", "Vaginitis, cervicitis or PID", ["Simple cystitis only", "Pyelonephritis", "Kidney stone"], "Dysuria with vaginal discharge suggests the burning comes from inflamed vaginal or cervical tissue, not the bladder. Vaginitis, cervicitis or pelvic inflammatory disease should be considered and a pelvic exam done. Simple cystitis does not cause discharge."),
              Q("Which symptom fits simple cystitis?", "Suprapubic pain", ["Flank pain", "Rigors", "Fever of 102°F"], "Simple cystitis is inflammation of the bladder, which sits just above the pubic bone, so it causes suprapubic pain plus dysuria, urgency and frequency. Flank pain, rigors and high fever mean the infection has spread to the kidney or blood.")
            ]
          }),
          S(13, "Clues that it's a UTI", {
            pic: "<ul><li>Cartoon ghost detective with a magnifying glass.</li></ul>",
            why: "<p>More likely UTI with several irritative symptoms, fever or back pain. <b>Dysuria best predicts a positive culture.</b> No vaginal discharge or irritation.</p>",
            q: [
              Q("Which symptom most reliably predicts a culture-positive UTI?", "Dysuria", ["Urgency", "Hematuria", "Back pain"], "The deck says dysuria is the symptom that most reliably predicts a positive culture. Burning on urination comes from inflamed urethral and bladder lining. Urgency, hematuria and back pain can come from many other causes."),
              Q("Which finding makes UTI less likely?", "Vaginal discharge", ["Dysuria", "Frequency", "Urgency"], "Vaginal discharge points to a vaginal or cervical infection rather than the bladder. Its presence makes UTI less likely. Dysuria, frequency and urgency are the symptoms that make UTI more likely.")
            ]
          }),
          S(14, "Section: complicated UTI", {
            why: "<p>Infection extending beyond the bladder.</p>"
          }),
          S(15, "Complicated UTI definition", {
            why: "<p>Symptomatic infection that <b>extends beyond the bladder</b>, ≥100,000 CFU. Higher risk of <b>treatment failure or recurrence</b>.</p>",
            q: [
              Q("Why does complicated UTI matter?", "Higher risk of treatment failure or recurrence", ["It never needs antibiotics", "It is always viral", "It only occurs in children"], "A complicated UTI has spread beyond the bladder or occurs in a high-risk patient. These infections are more likely to fail treatment or come back, so they need culture, broader antibiotics and longer courses. They still need antibiotics and are not viral.")
            ]
          }),
          S(16, "Signs of a complicated UTI", {
            why: "<p>Any of: <b>systemic symptoms</b> (fever, chills, rigors, marked fatigue or malaise), <b>flank pain or CVA tenderness</b>, <b>nausea and vomiting</b>, <b>pelvic or perineal pain in males</b>.</p>",
            q: [
              Q("A man with dysuria has perineal pain. Simple or complicated?", "Complicated", ["Simple", "Asymptomatic bacteriuria", "Not a UTI"], "In a man, perineal or pelvic pain with dysuria suggests the infection has spread into the prostate. Prostate involvement makes the UTI complicated. Simple cystitis stays in the bladder and causes suprapubic pain."),
              Q("Which symptom makes a UTI complicated?", "Rigors", ["Urgency", "Frequency", "Hesitancy"], "Rigors are shaking chills that come with bacteria or toxins in the blood, a systemic sign. Systemic symptoms mean the infection has spread beyond the bladder, so the UTI is complicated. Urgency, frequency and hesitancy are local bladder symptoms.")
            ]
          }),
          S(17, "Risk factors for complicated UTI", {
            why: "<p><b>Neonates</b>, <b>pregnancy</b>, abnormal urinary tract anatomy or function (prolapsed bladder, spinal cord injury), <b>nursing home</b>, resistance or atypical pathogens, <b>immunosuppression</b>, <b>recent GU instrumentation</b>.</p>",
            q: [
              Q("Which history raises risk for a complicated UTI?", "Recent GU instrumentation", ["Recent dental cleaning", "Recent flu shot", "Recent vacation"], "Instrumentation such as a catheter or cystoscopy pushes bacteria past the urethra and can injure the lining. That raises the chance of an infection that spreads or involves resistant organisms. So recent GU instrumentation is a listed risk for complicated UTI."),
              Q("Which neurologic condition raises complicated UTI risk?", "Spinal cord injury", ["Migraine", "Bell palsy", "Essential tremor"], "A spinal cord injury interrupts the nerves that control the bladder, so it does not empty properly. Retained urine and frequent catheterization let bacteria grow. That abnormal function is a listed risk for complicated UTI.")
            ]
          }),
          S(18, "Pyelonephritis", {
            why: "<p>Complicated UTI of the <b>renal parenchyma or pelvis</b>. <b>95% ascending</b> from cystitis, <b>5% hematogenous</b>. Flank pain, fever/chills/rigors, dysuria/urgency/frequency, tachycardia, N/V, positive UA and culture.</p>",
            q: [
              Q("How does most pyelonephritis develop?", "Upward spread of cystitis", ["Hematogenous spread", "Lymphatic spread", "Direct trauma"], "About 95% of pyelonephritis comes from bladder infection climbing up the ureters into the kidney. Only about 5% arrives through the bloodstream. That is why pyelonephritis is usually preceded by cystitis symptoms."),
              Q("What share of pyelonephritis comes from the bloodstream?", "5%", ["50%", "95%", "25%"], "The deck says only about 5% of pyelonephritis comes from bacteria seeding the kidney through the blood. The other 95% ascends from the bladder. Hematogenous cases are often staph from a distant source.")
            ]
          }),
          S(19, "Pyelonephritis exam and tests", {
            why: "<p><b>CVA tenderness</b>, fever, tachycardia, abdominal tenderness beyond the suprapubic area; pelvic exam may be needed to rule out <b>PID</b>. Tests: UA and culture (100,000 CFU), CBC, BUN, Cr, GFR, pregnancy test.</p>",
            q: [
              Q("Which exam finding points to pyelonephritis?", "Costovertebral angle tenderness", ["Suprapubic tenderness only", "Vaginal discharge", "Testicular swelling"], "The costovertebral angle lies directly over the kidney, so tapping it hurts when the kidney is inflamed. That tenderness localizes the infection to the upper tract. Suprapubic tenderness alone points to the bladder."),
              Q("Why might a woman with suspected pyelonephritis need a pelvic exam?", "To rule out PID", ["To check for stones", "To collect a clean catch", "To check the prostate"], "Pelvic inflammatory disease can cause fever, lower abdominal pain and dysuria, so it can mimic upper UTI in women. A pelvic exam checks for cervical motion tenderness and discharge to rule it out. Missing PID changes the treatment."),
              Q("Which lab is checked in a woman of childbearing age with pyelonephritis?", "Pregnancy test", ["PSA", "TSH", "Lipid panel"], "Pregnancy changes both risk and treatment. Pregnant women with pyelonephritis are usually admitted, and many antibiotics such as fluoroquinolones are avoided. So a pregnancy test is checked in any woman of childbearing age.")
            ]
          }),
          S(20, "Outpatient pyelonephritis", {
            pic: "<ul><li>Capsules; excerpt: per the ACR 2022 guideline, initial imaging is not recommended for uncomplicated pyelonephritis; most improve within 72 hours and 95% within 48 hours of proper antibiotics. Imaging is for obstruction, abscess, necrotic infection or an unclear diagnosis.</li></ul>",
            why: "<p>Routine pyelonephritis can be treated <b>outpatient</b> if the patient tolerates oral drugs; <b>95% respond within 48 h</b>. No routine imaging; close follow-up.</p>",
            q: [
              Q("What share of pyelonephritis patients respond within 48 hours?", "95%", ["50%", "25%", "75%"], "The right antibiotic usually controls pyelonephritis within 48 hours, and about 95% of patients improve by then. If they do not, something else may be going on, such as an abscess, obstruction or resistant organism. That is the trigger for imaging."),
              Q("Does routine pyelonephritis need imaging?", "No", ["Yes, always CT", "Yes, always ultrasound", "Only in women"], "Most pyelonephritis improves quickly on antibiotics, so routine imaging adds nothing. Imaging is saved for patients who do not improve in 48-72 hours, have severe illness or may have a complication like obstruction or abscess.")
            ]
          }),
          S(21, "Complications of pyelonephritis", {
            why: "<p>Missed cystitis rarely causes harm; missed pyelonephritis can lead to <b>urosepsis</b>. Also <b>acute bacterial nephritis</b>, <b>renal abscess</b>, <b>emphysematous pyelonephritis</b>. About <b>1-3%</b> die.</p>",
            q: [
              Q("Which complication of pyelonephritis involves gas in the kidney?", "Emphysematous pyelonephritis", ["Renal abscess", "Hydronephrosis", "Interstitial cystitis"], "Emphysematous pyelonephritis is a severe infection where gas-forming bacteria produce gas inside the kidney tissue. It is mostly seen in diabetics and shows up as gas on CT. It can be fatal and often needs drainage or surgery (standard teaching)."),
              Q("About what share of patients with acute pyelonephritis die?", "1-3%", ["10-20%", "Under 0.01%", "30%"], "The deck gives a 1-3% death rate for acute pyelonephritis. Most patients recover with antibiotics, but some develop urosepsis, abscess or other complications. That is why missed pyelonephritis is dangerous."),
              Q("Why is missing pyelonephritis worse than missing cystitis?", "It can progress to urosepsis", ["It always causes stones", "It spreads to the lungs", "It causes bladder cancer"], "Cystitis stays in the bladder lining, which has little access to the blood. The kidney is very vascular, so infection there can seed the blood and cause urosepsis. That is why missing pyelonephritis is much more dangerous.")
            ]
          }),
          S(22, "Urosepsis", {
            why: "<p>Temp <b>&gt;100.4°F or &lt;96.8°F</b>, HR <b>&gt;90</b>, RR <b>&gt;20</b>, leukocytosis. <b>Severe</b>: hypotension, organ dysfunction, lactic acidosis, oliguria, acute AMS.</p>",
            q: [
              Q("Which heart rate is a sepsis criterion?", "Over 90", ["Over 60", "Over 120", "Under 50"], "A heart rate over 90 is one of the systemic inflammatory response criteria used for sepsis. Inflammation and fever drive the heart rate up. With a UTI source, it points to urosepsis."),
              Q("Which low temperature counts toward urosepsis?", "Below 96.8°F", ["Below 99°F", "Below 94°F", "Below 98.6°F"], "Sepsis can cause hypothermia as well as fever. A temperature below 96.8°F counts as a sepsis sign. It often means a worse response, especially in elderly patients."),
              Q("Which finding makes urosepsis severe?", "Hypotension", ["Dysuria", "Frequency", "Temp 100.6°F alone"], "Hypotension means infection is causing poor perfusion of the organs. That makes urosepsis severe and dangerous. Dysuria and frequency are local symptoms, and a mild fever alone is not severe.")
            ]
          }),
          S(23, "Simple versus complicated recap", {
            why: "<p><b>Simple cystitis</b>: confined to the bladder; dysuria, frequency, urgency, suprapubic pain. <b>Complicated</b>: beyond the bladder; fever <b>&gt;99.9°F</b>, chills, rigors, fatigue, flank pain, CVA tenderness, pelvic or perineal pain in males; cystitis symptoms may or may not be present.</p>",
            q: [
              Q("Above what temperature does the recap call a UTI complicated?", "99.9°F", ["101.5°F", "103°F", "98.6°F"], "The deck's recap uses a temperature above 99.9°F as a sign of complicated UTI. Fever means the infection is causing a systemic response, so it is not confined to the bladder. Simple cystitis usually causes no fever."),
              Q("Must cystitis symptoms be present in a complicated UTI?", "No, they may or may not be", ["Yes, always", "Only in men", "Only in children"], "Complicated UTI can occur without typical bladder symptoms, especially pyelonephritis spread from the blood or in elderly patients. Fever, flank pain or confusion may be the only clues. So cystitis symptoms are not required.")
            ]
          }),
          S(24, "Simple or complicated? (class exercise)", {
            html: "<ul><li>Identify each as a characteristic of a simple or a complicated UTI:</li><li>Diabetic patient, no fever: <b>simple</b></li><li>CVA tenderness: <b>complicated</b></li><li>Spread to the prostate: <b>complicated</b></li><li>Fever and chills: <b>complicated</b></li><li>Male with no systemic symptoms: <b>simple</b></li><li>Geriatric patient with no systemic symptoms: <b>simple</b></li></ul><p class=\"ss-note\">The deck leaves the answers for class; these follow the deck's own definition (complicated = spread beyond the bladder).</p>",
            why: "<p>The current definition depends on <b>where the infection is</b>, not on who the patient is. A diabetic, a man or an older adult without systemic signs has a simple UTI.</p>",
            q: [
              Q("A diabetic woman has dysuria and no fever. Simple or complicated?", "Simple", ["Complicated", "Asymptomatic bacteriuria", "Urosepsis"], "A complicated UTI is defined by spread beyond the bladder or systemic signs. Diabetes is a risk factor, but this woman has only bladder symptoms and no fever. By the class exercise, that is a simple UTI."),
              Q("A 78-year-old with dysuria and no systemic symptoms. Simple or complicated?", "Simple", ["Complicated", "Urosepsis", "Pyelonephritis"], "Age alone does not make a UTI complicated. A 78-year-old with only dysuria and no systemic symptoms has an infection confined to the bladder. That is simple cystitis.")
            ]
          }),
          S(25, "Who is higher risk? (class exercise)", {
            html: "<ul><li>Which of the following patients is at a higher risk to have a complicated UTI?</li><li>A. 22 y/o F with dysuria and chlamydia 1 month ago</li><li><b>B. 61 y/o M with prostate cancer and recent urologic procedure, indwelling catheter in place</b> ← answer</li><li>C. 49 y/o perimenopausal F with dysuria. PMHx atrophic vaginitis and hx of UTI 2 months ago, resolved with initial ABX.</li></ul><p class=\"ss-note\">The deck leaves the answer for class; B fits the deck's risk factors (recent instrumentation, catheter).</p>",
            why: "<p>Recent GU instrumentation and an indwelling catheter are listed risk factors for complicated UTI.</p>",
            q: [
              Q("Which patient has the highest risk of complicated UTI?", "61-year-old man with a recent urologic procedure and a catheter", ["22-year-old woman with past chlamydia", "49-year-old woman with a UTI 2 months ago", "30-year-old woman with dysuria only"], "Recent urologic procedures and indwelling catheters bring bacteria into the urinary tract and often involve resistant organisms. That makes this man the highest risk for complicated UTI. Past chlamydia or an old UTI does not raise risk as much.")
            ]
          })
        ],
        review: [
          Q("A 30-year-old woman has dysuria, urgency and suprapubic pain, temp 98.8°F, no flank pain. What is it?", "Simple cystitis", ["Pyelonephritis", "Urosepsis", "Asymptomatic bacteriuria"], "Dysuria, urgency and suprapubic pain place the infection in the bladder. With a normal temperature and no flank pain, there is no sign of spread. That is simple cystitis."),
          Q("A woman has dysuria, fever 102°F, right CVA tenderness and vomiting. What is it?", "Pyelonephritis (complicated UTI)", ["Simple cystitis", "Vaginitis", "Asymptomatic bacteriuria"], "High fever, CVA tenderness and vomiting mean the infection has reached the kidney and is causing systemic illness. That is pyelonephritis, a complicated UTI. Simple cystitis does not cause high fever or flank pain."),
          Q("A man with pyelonephritis has BP 82/50, confusion and low urine output. What is it?", "Severe urosepsis", ["Simple cystitis", "Uncomplicated pyelonephritis", "Prostatitis only"], "Hypotension, confusion and low urine output mean the infection is causing organ hypoperfusion. In a patient with pyelonephritis, that is severe urosepsis. It needs urgent IV fluids and antibiotics."),
          Q("A diabetic with pyelonephritis isn't improving and has gas in the kidney on CT. What is it?", "Emphysematous pyelonephritis", ["Renal cyst", "Hydronephrosis only", "Simple cystitis"], "Gas inside the kidney on CT in a diabetic who is not improving is emphysematous pyelonephritis. Gas-forming bacteria thrive in high-glucose tissue. This is a dangerous complication that often needs drainage or surgery.")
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
              Q("Which urine test is the gold standard for diagnosing a UTI?", "Urine culture", ["Dipstick", "Microscopic UA", "Gram stain"], "Urine culture grows the bacteria and counts them, which proves infection and identifies the organism and its sensitivities. That is why it is the gold standard. Dipstick and microscopy are quick but only suggest infection."),
              Q("How long do urine culture results take?", "24-72 hours", ["5 minutes", "1 week", "2 hours"], "A culture needs time for bacteria to grow on media and then be identified and tested against antibiotics. That takes 24-72 hours. That is why treatment usually starts before results."),
              Q("Which urine test is done in the office?", "Dipstick", ["Culture", "Microscopic UA", "Cytology"], "A dipstick is a strip dipped in fresh urine that changes color within minutes. It can be done in the office for a quick read. Culture and microscopic UA are sent to the lab.")
            ]
          }),
          S(28, "Collecting a specimen", {
            html: "<ul><li>Dipstick testing is performed on a fresh urine specimen and is quick and easy to perform</li><li>The clean catch urine specimen<ul><li>Collection of a midstream urine</li><li>Specimen should be sent to lab within 2 hours, otherwise requires refrigeration</li><li>If the sample is properly collected, it should contain no or few epithelial cells</li></ul></li><li>Should urine be collected for culture before or after abx are started? <b>Before</b> (slide 60: obtain culture before antibiotics whenever possible)</li></ul>",
            why: "<p><b>Midstream clean catch</b>; to the lab within <b>2 hours</b> or refrigerate. Many <b>epithelial cells</b> = contaminated. Collect culture <b>before antibiotics</b>.</p>",
            q: [
              Q("Within how long must a urine sample reach the lab before it needs refrigeration?", "2 hours", ["24 hours", "6 hours", "15 minutes"], "Bacteria keep multiplying in warm urine, which falsely raises the colony count. Sending the sample within 2 hours, or refrigerating it, keeps the count accurate. Waiting longer can make contamination look like infection."),
              Q("Many epithelial cells on a urine sample mean what?", "The sample is contaminated", ["Severe infection", "Kidney damage", "Bladder cancer"], "Squamous epithelial cells come from the skin and vaginal opening, not the bladder. Many of them mean the urine touched those surfaces on the way out. The sample is contaminated and the result is unreliable."),
              Q("Should a urine culture be collected before or after antibiotics start?", "Before", ["After", "It doesn't matter", "Only after 3 days of antibiotics"], "Antibiotics can kill bacteria in the urine within hours, so a culture taken after they start may not grow the organism. Collecting it first gives a true result and sensitivities. That matters most when the first drug fails.")
            ]
          }),
          S(29, "Catheter specimens", {
            pic: "<ul><li>Drawing of a straight catheter draining the bladder.</li></ul>",
            html: "<ul><li>A specimen collected by catheterization is indicated in the following scenarios:<ul><li>Cannot void spontaneously</li><li>Too ill</li><li>Immobilized</li><li>Extremely obese</li><li>Infants and young kids</li></ul></li><li>Avoid unnecessary catheterization because of the risk of <b>infection</b>.</li></ul><p class=\"ss-note\">The blank is left for class; infection is the answer from the catheter slides.</p>",
            why: "<p>Cath when the patient can't void, is too ill, immobilized, extremely obese, or a young child. Avoid unneeded caths because they cause <b>infection</b>.</p>",
            q: [
              Q("Which patient needs a catheterized urine sample?", "An immobilized patient who can't void", ["A healthy woman with dysuria", "A man with urethritis", "A teen who can give a clean catch"], "A catheter sample is used when a clean catch is impossible, such as in a patient who cannot void, is immobilized or too ill. A healthy woman or teen can give a clean catch. Catheterizing when not needed adds infection risk."),
              Q("Why avoid unnecessary catheterization?", "Risk of infection", ["Risk of kidney stones", "Risk of hypertension", "Risk of dehydration"], "Passing a catheter pushes bacteria from the urethra into the bladder. Each unnecessary catheterization adds infection risk. So catheters are used only when needed.")
            ]
          }),
          S(30, "Urine dipstick", {
            why: "<p>Positive <b>nitrite or leukocyte esterase</b> supports UTI. LE = enzyme from WBCs (pyuria). Nitrite = bacteria. <b>Both together</b> are highly predictive. Hematuria is less specific.</p>",
            q: [
              Q("Leukocyte esterase on a dipstick reflects what?", "Pyuria (white cells)", ["Bacteria", "Red cells", "Protein"], "Leukocyte esterase is an enzyme released by white blood cells. A positive test means white cells are in the urine (pyuria), a sign of inflammation. It does not detect bacteria directly."),
              Q("Which dipstick combination is highly predictive of UTI?", "Positive nitrite and leukocyte esterase", ["Positive blood and protein", "Positive glucose and ketones", "Positive urobilinogen"], "Leukocyte esterase shows white cells are present, and nitrite shows gram-negative bacteria are converting nitrate. Together, they mean both inflammation and bacteria are present. That combination is highly predictive of UTI.")
            ]
          }),
          S(31, "Nitrites", {
            why: "<p>Positive nitrite: <b>specificity &gt;90%</b>; bacteria that convert nitrate to nitrite include <b>E. coli, Klebsiella, Enterobacter</b>. Negative nitrite doesn't rule out UTI: <b>sensitivity about 50%</b>.</p>",
            q: [
              Q("What is the specificity of a positive urine nitrite?", "Over 90%", ["About 50%", "About 20%", "100%"], "Nitrite only appears when bacteria convert dietary nitrate, so a positive result rarely occurs without infection. That gives it specificity over 90%. A positive nitrite strongly supports UTI."),
              Q("Why doesn't a negative nitrite rule out UTI?", "Sensitivity is only about 50%", ["Nitrite is never positive", "It only detects viruses", "Specificity is low"], "Nitrite is positive only if the bacteria can convert nitrate and the urine has sat in the bladder long enough. Many UTIs miss one of these, so sensitivity is about 50%. A negative nitrite does not rule out UTI."),
              Q("Which bacterium converts nitrate to nitrite?", "Klebsiella", ["Enterococcus", "Staphylococcus", "Acinetobacter"], "Gram-negative enteric bacteria such as Escherichia coli, Klebsiella and Enterobacter have the enzyme that reduces nitrate to nitrite. That is why they make the nitrite test positive. Enterococcus, staph and Acinetobacter do not.")
            ]
          }),
          S(32, "Nitrite-negative bacteria", {
            pic: "<ul><li>Micrograph of rod-shaped bacteria.</li></ul>",
            why: "<p>Don't convert nitrate to nitrite: <b>Acinetobacter, Enterococcus, Pseudomonas, Staphylococcus</b>.</p>",
            q: [
              Q("Which organism causes a nitrite-negative UTI?", "Enterococcus", ["E. coli", "Klebsiella", "Enterobacter"], "Enterococcus lacks the enzyme that converts nitrate to nitrite. So a UTI caused by it gives a negative nitrite test even when infection is present. Escherichia coli, Klebsiella and Enterobacter are nitrite-positive."),
              Q("A patient with clear UTI symptoms has LE positive, nitrite negative. Which organism could explain this?", "Staphylococcus", ["E. coli always", "Proteus always", "No organism, it's not a UTI"], "Staphylococcus does not convert nitrate to nitrite, so it gives a nitrite-negative UTI. Leukocyte esterase is still positive because white cells respond to the infection. That combination fits a staph UTI.")
            ]
          }),
          S(33, "Normal dipstick", {
            why: "<p>Clear to turbid, pale or dark yellow, SG <b>1.020-1.025</b> (as on the slide), pH <b>5.0-8.0</b>; blood, protein, glucose, LE, nitrite, urobilinogen and leukocytes all <b>negative</b>.</p>",
            q: [
              Q("What urine pH range is listed as normal?", "5.0-8.0", ["7.35-7.45", "3.0-4.0", "8.5-9.5"], "Urine pH varies widely with diet and acid-base balance, and the deck lists 5.0-8.0 as normal. That is because the kidney adjusts acid excretion. 7.35-7.45 is blood pH, not urine."),
              Q("Which dipstick finding is normally negative?", "Glucose", ["Color", "pH", "Specific gravity"], "Normally, all filtered glucose is reabsorbed in the proximal tubule, so urine glucose is negative. Glucose appears only when blood sugar is high enough to exceed that capacity. Color, pH and specific gravity always have a value.")
            ]
          }),
          S(34, "Abnormal dipstick in UTI", {
            why: "<p>Cloudy or turbid; <b>LE positive, nitrite positive, leukocytes positive</b>; blood positive or negative. Protein, glucose and urobilinogen stay negative.</p>",
            q: [
              Q("In UTI, what is the urine blood result?", "Positive or negative", ["Always positive", "Always negative", "Strongly positive with clots"], "UTI inflames the bladder lining, which can bleed, but not always. So blood on the dipstick may be positive or negative. Its absence does not rule out UTI.")
            ]
          }),
          S(35, "Microscopic urinalysis", {
            why: "<p>Sent out; counts cells, crystals, bacteria, casts (\"complete urinalysis\"). <b>0-5 WBC/HPF</b> (no pyuria) suggests another diagnosis. <b>&gt;5 WBC/HPF</b> in a symptomatic patient suggests infection.</p>",
            q: [
              Q("How many WBCs per HPF suggest infection in a symptomatic patient?", "More than 5", ["More than 50", "More than 1", "Zero"], "More than 5 white cells per high-power field means pyuria. In a symptomatic patient, that suggests infection. Fewer suggests another cause."),
              Q("A symptomatic patient has 0-2 WBC/HPF. What does it suggest?", "Another diagnosis", ["Definite UTI", "Pyelonephritis", "Urosepsis"], "Infection almost always brings white cells into the urine. With 0-2 white cells per high-power field, a UTI is unlikely. Another diagnosis should be considered.")
            ]
          }),
          S(36, "Bacteriuria on microscopy", {
            why: "<p>Reported as few, moderate or many. Any bacteria <b>correlates well with culture</b>. False positives from <b>vaginal or fecal contamination</b>.</p>",
            q: [
              Q("What causes false-positive bacteria on microscopy?", "Vaginal or fecal contamination", ["Antibiotics", "Dehydration", "Kidney stones"], "Vaginal or fecal bacteria can get into the sample during collection. Under the microscope, they look like infection. That is why a clean catch is important.")
            ]
          }),
          S(37, "Bringing it together", {
            why: "<p><b>No single history item</b> rules UTI in or out; cystitis symptoms alone are weak predictors. Accuracy improves by <b>combining history, dipstick and UA</b>.</p>",
            q: [
              Q("What gives the best diagnostic accuracy for UTI?", "History plus dipstick plus UA together", ["History alone", "Dipstick alone", "Urine color alone"], "No single symptom or test reliably rules UTI in or out. Combining history, dipstick and microscopic UA improves accuracy. That is how the diagnosis is made.")
            ]
          })
        ],
        review: [
          Q("A woman with dysuria has dipstick LE positive and nitrite negative. What is the best reading?", "UTI still possible; nitrite has low sensitivity", ["UTI ruled out", "Must be pyelonephritis", "Must be contamination"], "Leukocyte esterase shows white cells, which supports infection. Nitrite has only about 50% sensitivity, so a negative result does not rule out UTI. With symptoms, UTI is still possible."),
          Q("A urine sample sat on the counter for 5 hours. What is the problem?", "Bacteria may overgrow and falsely raise counts", ["Nothing", "Nitrites disappear", "The pH drops to 2"], "Bacteria multiply in urine left at room temperature. After 5 hours, the count can rise falsely and make contamination look like infection. Samples should go to the lab within 2 hours or be refrigerated."),
          Q("A UA shows many squamous epithelial cells and few bacteria. What do you do?", "Repeat a proper clean catch", ["Treat for 7 days", "Order a CT", "Admit"], "Many squamous epithelial cells mean the sample is contaminated with skin or vaginal flora. The result is unreliable. A proper clean catch should be repeated before deciding."),
          Q("A catheterized patient's urine grows Pseudomonas but the nitrite was negative. Why?", "Pseudomonas doesn't convert nitrate to nitrite", ["The lab erred", "Pseudomonas isn't a urine pathogen", "Catheters destroy nitrite"], "Pseudomonas lacks the enzyme that converts nitrate to nitrite. So a Pseudomonas UTI gives a negative nitrite even though infection is present. The lab did not make a mistake.")
        ]
      },
      {
        id: "lo4", label: "LO 10-11", title: "Culture, resistance, imaging and look-alikes",
        objective: "Recognize the indications for ordering a urine culture and sensitivity. List indications and use of imaging modalities in the diagnosis of urinary tract infection.",
        slides: [
          S(38, "Culture diagnosis", {
            why: "<p>UTI = <b>≥10<sup>5</sup> CFU/mL plus symptoms</b>.</p>",
            q: [
              Q("What culture count, with symptoms, defines a UTI?", "10^5 CFU/mL or more", ["10^2 CFU/mL", "Any growth", "10^8 CFU/mL only"], "A culture count of at least 100,000 CFU/mL plus symptoms defines UTI. That high count separates true infection from small amounts of contamination. Without symptoms, the same count is asymptomatic bacteriuria.")
            ]
          }),
          S(39, "When a culture isn't needed", {
            why: "<p>No culture needed for <b>typical cystitis</b> with positive LE and nitrite; most respond to empiric therapy.</p>",
            q: [
              Q("A healthy woman has typical cystitis symptoms and a dipstick positive for LE and nitrite. Is a culture needed?", "No", ["Yes, always", "Only a blood culture", "Only if she's over 30"], "Typical cystitis symptoms plus positive leukocyte esterase and nitrite in a healthy woman are enough to diagnose uncomplicated UTI. The usual organisms are predictable, so treatment is started empirically. A culture is not needed.")
            ]
          }),
          S(40, "Indications for culture and sensitivity", {
            why: "<p><b>Complicated UTI</b>, <b>all pregnant women</b>, <b>adult males</b>, <b>relapse or reinfection</b> (always culture recurrent UTI: new bug = reinfection, same bug = relapse from incomplete treatment), <b>septic</b> patients.</p>",
            q: [
              Q("Which patient with dysuria always needs a urine culture?", "An adult man", ["A healthy young woman", "A woman with her first UTI", "A teen girl with typical cystitis"], "In men, UTIs are less common and more often involve the prostate or structural problems. A culture is always ordered to identify the organism and its sensitivities. Healthy young women with typical cystitis do not need one."),
              Q("A recurrent UTI grows a different organism than last time. What is it?", "Reinfection", ["Relapse", "Contamination", "Resistance"], "Reinfection is a new infection after the old one cleared. A different organism on culture shows it is a new infection, not a failure to clear the old one. Relapse would be the same organism."),
              Q("A recurrent UTI grows the same organism soon after treatment. What is it?", "Relapse from incomplete treatment", ["Reinfection", "Asymptomatic bacteriuria", "Colonization only"], "Relapse means the same organism returns soon after treatment, so it was never fully cleared. This suggests incomplete treatment, resistance or a hidden source such as the prostate or a stone. A different organism would be reinfection.")
            ]
          }),
          S(41, "Reading a culture report", {
            pic: "<ul><li>Lab report: Result 1 E. coli, greater than 100,000 CFU/mL (starred); Result 2 Klebsiella pneumoniae, 50,000-100,000 CFU/mL. Susceptibility panel: the E. coli is resistant to cefazolin, cefepime, ceftriaxone, cefuroxime and cephalothin and susceptible to amoxicillin-clavulanate, ampicillin, ciprofloxacin, ertapenem, gentamicin, imipenem, levofloxacin, nitrofurantoin, piperacillin, tetracycline, tobramycin and TMP-SMX. The Klebsiella is resistant to amoxicillin-clavulanate and ampicillin and susceptible to the rest.</li></ul>",
            why: "<p>The organism over <b>100,000 CFU</b> is the one that counts. Pick a drug marked <b>S</b> (susceptible), ideally the narrowest; avoid anything marked <b>R</b>.</p>",
            q: [
              Q("On this report, which organism meets the UTI count?", "E. coli over 100,000 CFU/mL", ["Klebsiella at 50,000-100,000", "Both equally", "Neither"], "A UTI needs at least 100,000 CFU/mL of an organism plus symptoms. Only the Escherichia coli on this report is over that count. The Klebsiella at 50,000-100,000 is below the cutoff, so it is more likely contamination or a minor colonizer."),
              Q("The E. coli is resistant to the cephalosporins and susceptible to nitrofurantoin. Which oral drug fits a simple cystitis?", "Nitrofurantoin (Macrobid)", ["Cephalexin (Keflex)", "Cefuroxime (Ceftin)", "Ceftriaxone (Rocephin)"], "When a culture is back, the best drug is one the organism is susceptible to and that is as narrow as possible. This Escherichia coli is resistant to cephalosporins, so cephalexin, cefuroxime and ceftriaxone would fail. Nitrofurantoin is susceptible, narrow and concentrates in the bladder, so it fits simple cystitis.")
            ]
          }),
          S(42, "Multidrug resistance risk", {
            why: "<p>MDR = not susceptible to ≥1 agent in <b>≥3 classes</b>. Suspect it with, in the <b>last 3 months</b>: an inpatient stay, a prior MDR gram-negative or FQ-resistant Pseudomonas isolate, or use of a <b>fluoroquinolone, TMP-SMX or broad beta-lactam</b> (3rd-gen cephalosporin).</p>",
            q: [
              Q("How is multidrug resistance defined?", "Nonsusceptible to at least one agent in 3 or more classes", ["Resistant to one drug", "Resistant to penicillin only", "Any gram-negative organism"], "Multidrug resistance means the organism is not susceptible to at least one drug in three or more antibiotic classes. That definition matters because it limits oral choices and may need broader IV drugs. Resistance to one drug or one class does not qualify."),
              Q("Over what look-back window do MDR risk factors count?", "The last 3 months", ["The last 3 years", "The last week", "Lifetime"], "Resistance risk depends on recent exposure, so the deck counts risk factors from the last 3 months. Recent antibiotics, hospital stays or travel select for resistant bacteria that may still be in the gut. Exposures from years ago matter much less.")
            ]
          }),
          S(43, "When to image", {
            why: "<p>No imaging for healthy patients with cystitis or pyelonephritis. Consider at presentation for <b>sepsis</b>, suspected <b>stone or obstruction</b>, <b>GFR ≤40</b>, or complicating host factors (<b>DM, pregnancy, immunocompromise, febrile male</b>).</p>",
            q: [
              Q("Below what GFR is imaging considered at presentation?", "40", ["90", "60", "15"], "Poor kidney function (GFR of 40 or less) makes complications more dangerous and suggests an underlying problem such as obstruction. The deck lists it as a reason to consider imaging at presentation. Healthy patients with normal function do not need imaging."),
              Q("Which patient with pyelonephritis should get imaging right away?", "One with suspected kidney stone", ["A healthy 24-year-old", "One with dysuria only", "One who improved in 24 hours"], "A kidney stone can block the ureter, and an infected, obstructed kidney can become septic quickly because the pus cannot drain. That needs urgent imaging and often decompression. A healthy young patient or one who is improving does not need imaging.")
            ]
          }),
          S(44, "Imaging when treatment fails", {
            pic: "<ul><li>CT of the abdomen showing a stone in the left kidney (arrow).</li></ul>",
            why: "<p>Image anyone not responding to proper broad-spectrum antibiotics within <b>72 hours</b> (persistent fever or leukocytosis).</p>",
            q: [
              Q("After how long without improvement on proper antibiotics should a UTI patient be imaged?", "72 hours", ["12 hours", "1 week", "2 weeks"], "The right antibiotic usually improves a UTI within 48-72 hours. If a patient is not better by 72 hours, something such as an abscess, obstruction or resistant organism is likely. Imaging is then needed to find it.")
            ]
          }),
          S(45, "Types of imaging", {
            why: "<p><b>Ultrasound</b>: obstruction, retention, hydronephrosis. <b>CT abdomen/pelvis</b>: preferred for stones, masses, infection; <b>with contrast</b> for abscess, gas, parenchyma; <b>non-contrast</b> best for stones.</p>",
            q: [
              Q("Which CT is best for a suspected renal abscess?", "CT with contrast", ["Non-contrast CT", "Plain x-ray", "MRI of the spine"], "IV contrast makes healthy kidney tissue light up, so an abscess shows as a dark area with an enhancing rim. That makes contrast CT best for abscess and parenchymal infection. A non-contrast CT is used for stones."),
              Q("Which CT is best for kidney stones?", "Non-contrast CT", ["CT with contrast", "CT angiogram", "Bone scan"], "Kidney stones are dense and show up clearly without contrast. Contrast can actually hide a stone by brightening the surrounding urine. So a non-contrast CT is best for stones."),
              Q("Which imaging looks for hydronephrosis or retention without radiation?", "Ultrasound", ["CT with contrast", "Nuclear scan", "Fluoroscopy"], "Ultrasound uses sound waves, not radiation, and shows fluid well. It can show a dilated kidney (hydronephrosis) and urine left in the bladder. That makes it the first choice for obstruction and retention.")
            ]
          }),
          S(46, "Hydronephrosis and bladder ultrasound", {
            pic: "<ul><li>Drawing of hydronephrosis: obstruction in the ureter with backed-up urine and a swollen kidney beside a normal kidney. Photo of a bladder ultrasound probe on the lower abdomen.</li></ul>",
            why: "<p><b>Hydronephrosis</b> = kidney swelling from blocked drainage. <b>Bladder ultrasound</b> diagnoses retention (pre- and post-void residual).</p>",
            q: [
              Q("How is urinary retention measured at the bedside?", "Bladder ultrasound before and after voiding", ["Urine dipstick", "CT with contrast", "Serum creatinine"], "A bladder scan measures the urine volume before and after voiding. The volume left after voiding (post-void residual) shows how well the bladder empties. A high residual means retention.")
            ]
          }),
          S(47, "If it's not a UTI", {
            why: "<p><b>Young women</b>: vaginitis, STI, interstitial cystitis. <b>Older women</b>: GU syndrome of menopause. <b>Younger men</b>: urethritis (STI). <b>Older men</b>: prostatitis, BPH. Less common: bladder stones or foreign bodies, pelvic floor pain, pelvic congestion, medications.</p>",
            q: [
              Q("A 22-year-old man has dysuria and discharge. What is most likely?", "Urethritis from an STI", ["BPH", "Prostate cancer", "Simple cystitis"], "In a young sexually active man, dysuria with discharge usually comes from urethritis caused by an STI such as gonorrhea or chlamydia. BPH and prostate cancer affect older men. Simple cystitis is uncommon in young men and does not cause discharge."),
              Q("An older woman has recurrent culture-negative dysuria. What should you consider?", "GU syndrome of menopause", ["Testicular torsion", "Urethritis from gonorrhea always", "Pyelonephritis"], "After menopause, low estrogen thins the vaginal and urethral tissue (genitourinary syndrome of menopause). That can cause dysuria and urgency even without infection, which explains recurrent negative cultures. Topical estrogen can help.")
            ]
          })
        ],
        review: [
          Q("A pregnant woman has dysuria with a positive dipstick. Do you send a culture?", "Yes, all pregnant women get a culture", ["No, treat empirically", "Only if febrile", "Only after delivery"], "All pregnant women with UTI symptoms get a culture. Untreated or undertreated UTI in pregnancy can cause pyelonephritis and preterm birth, and drug choices are limited. Knowing the organism and its sensitivities is essential."),
          Q("A man with pyelonephritis still has fever and WBC 18 after 3 days of IV ceftriaxone (Rocephin). What next?", "CT with contrast to look for abscess or obstruction", ["Stop antibiotics", "Discharge home", "Repeat dipstick only"], "Ongoing fever and high WBC after 3 days of the right IV antibiotic mean the treatment is failing. The most likely reasons are an abscess or obstruction that antibiotics cannot clear. A contrast CT finds both."),
          Q("A woman had ciprofloxacin (Cipro) 6 weeks ago and now has another UTI. Why care?", "She is at risk for a multidrug-resistant organism", ["Cipro prevents future UTIs", "It means she has a stone", "It means she is pregnant"], "Recent antibiotic use, especially a fluoroquinolone in the last 3 months, selects for resistant bacteria. Her new infection is more likely to be multidrug resistant. That should guide drug choice and favor sending a culture.")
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
              Q("How long is nitrofurantoin (Macrobid) given for cystitis in women?", "5 days", ["3 days", "1 dose", "14 days"], "Nitrofurantoin concentrates in bladder urine and kills bacteria there. For cystitis in women, the course is 5 days. A single dose is fosfomycin, and 14 days is for complicated infection."),
              Q("How long is TMP-SMX (Bactrim DS) given for cystitis in women?", "3 days", ["5 days", "7 days", "Single dose"], "TMP-SMX is potent against common UTI organisms, so 3 days is enough for cystitis in women. Nitrofurantoin needs 5 days. Longer courses are for men or complicated UTI."),
              Q("Below what creatinine clearance should nitrofurantoin (Macrobid) be avoided?", "60 mL/min", ["30 mL/min", "90 mL/min", "15 mL/min"], "Nitrofurantoin works only if the kidneys concentrate it in the urine. When creatinine clearance is under 60, too little reaches the urine and more stays in the blood, raising toxicity. So it is avoided below that level."),
              Q("Which first-line drug is a single dose?", "Fosfomycin (Monurol)", ["Nitrofurantoin (Macrobid)", "TMP-SMX (Bactrim DS)", "Cephalexin (Keflex)"], "Fosfomycin is given as one powder dose. It reaches high levels in bladder urine for days. That convenience makes it a first-line choice."),
              Q("Above what local resistance rate should TMP-SMX (Bactrim DS) be avoided?", "20%", ["5%", "50%", "80%"], "Empiric therapy should work most of the time. If more than 20% of local Escherichia coli are resistant to TMP-SMX, the chance of failure is too high. Another first-line drug is chosen instead.")
            ]
          }),
          S(51, "Second-line beta-lactams", {
            why: "<p><b>Amoxicillin-clavulanate (Augmentin)</b> 3-7 days, <b>cefadroxil (Duricef)</b> 5-7 days, <b>cephalexin (Keflex)</b> 5-7 days. For allergy to first-line drugs; generally <b>less effective</b>; usable with lower kidney function (dose-adjust if GFR &lt;30).</p>",
            q: [
              Q("Which is a second-line oral cephalosporin for cystitis?", "Cephalexin (Keflex)", ["Ceftriaxone (Rocephin)", "Cefepime (Maxipime)", "Ciprofloxacin (Cipro)"], "Oral first-generation cephalosporins like cephalexin are second-line for cystitis. Ceftriaxone and cefepime are IV drugs for serious infections. Ciprofloxacin is a fluoroquinolone, not a beta-lactam."),
              Q("What is the main drawback of beta-lactams for cystitis?", "Generally less effective", ["Can't be used in kidney disease", "Single dose only", "Cause tendon rupture"], "Beta-lactams clear bacteria from the bladder less reliably than first-line drugs, so cure rates are lower. That is why they are second line. They can be used in kidney disease with adjustment."),
              Q("Below what GFR do the second-line beta-lactams need a dose adjustment?", "30", ["60", "90", "10"], "Beta-lactams are cleared by the kidneys. When GFR falls below 30, they build up, so the dose must be lowered. Above that, standard dosing works.")
            ]
          }),
          S(52, "Third-line fluoroquinolones", {
            why: "<p><b>Ciprofloxacin (Cipro)</b> and <b>levofloxacin (Levaquin)</b>, <b>3 days</b>; second line if severe beta-lactam allergy. Very effective, but <b>rising resistance</b> and severe effects: <b>tendon rupture, peripheral neuropathy, QT prolongation</b>.</p>",
            q: [
              Q("Which severe side effect is linked to ciprofloxacin (Cipro)?", "Tendon rupture", ["Orange urine", "Pulmonary fibrosis", "Hyperkalemia"], "Fluoroquinolones can damage tendons, leading to tendinitis or rupture, especially in older adults, people on steroids and athletes. This is a boxed warning. Orange urine is phenazopyridine, and hyperkalemia is TMP-SMX."),
              Q("How long are fluoroquinolones given for uncomplicated cystitis?", "3 days", ["7 days", "14 days", "Single dose"], "Fluoroquinolones are very potent, so 3 days is enough for uncomplicated cystitis. Longer courses add side effects. Pyelonephritis gets 5-7 days."),
              Q("When do fluoroquinolones move up to second line for cystitis?", "Severe beta-lactam allergy", ["Pregnancy", "Age under 18", "CrCl under 60"], "Fluoroquinolones are third line because of serious side effects and resistance. With a severe beta-lactam allergy, the beta-lactams are not an option. Fluoroquinolones then become second line.")
            ]
          }),
          S(53, "Adjunctive treatment: phenazopyridine", {
            why: "<p><b>More fluids and frequent voiding</b>. <b>Phenazopyridine (Pyridium; OTC AZO)</b>: local bladder anesthetic for dysuria, <b>2-day</b> course. Turns <b>urine and tears orange</b>. Rare (&lt;1%): <b>AKI, hemolytic anemia, methemoglobinemia</b>. Makes the <b>dipstick unreliable</b>.</p>",
            q: [
              Q("How long is phenazopyridine (Pyridium) used?", "2 days", ["2 weeks", "1 month", "Single dose"], "Phenazopyridine only numbs the urinary lining. Once antibiotics start working, symptoms ease within a couple of days. So it is used for about 2 days."),
              Q("Which rare adverse effect does phenazopyridine (Pyridium) cause?", "Methemoglobinemia", ["Tendon rupture", "Pulmonary fibrosis", "QT prolongation"], "Phenazopyridine can oxidize hemoglobin, turning it into methemoglobin, which cannot carry oxygen. It can also cause hemolysis, especially in G6PD deficiency. These are rare but serious risks."),
              Q("Why should a dipstick be done before starting phenazopyridine (Pyridium)?", "It makes dipstick results unreliable", ["It sterilizes the urine", "It turns urine clear", "It raises nitrites"], "Phenazopyridine turns urine orange-red. That dye interferes with the color changes on a dipstick. A dipstick should be done before starting it."),
              Q("Does phenazopyridine (Pyridium) treat the infection?", "No, it only numbs the bladder", ["Yes, it kills bacteria", "Yes, it replaces antibiotics", "Only for E. coli"], "Phenazopyridine is a local anesthetic for the urinary lining. It relieves burning but does nothing to the bacteria. Antibiotics are still needed.")
            ]
          }),
          S(54, "This is not bloody urine", {
            pic: "<ul><li>Box of AZO Urinary Pain Relief (phenazopyridine hydrochloride 99.5 mg); a cup of bright orange-red urine labeled \"This is not bloody urine!\"</li></ul>",
            why: "<p>Phenazopyridine makes urine bright orange-red; warn patients so they don't think it is blood.</p>",
            q: [
              Q("A patient on AZO calls worried about red-orange urine. What do you tell her?", "It's the medicine's dye, not blood", ["Go to the ER for hematuria", "Stop all antibiotics", "It means pyelonephritis"], "Phenazopyridine (AZO) contains a dye that turns urine bright orange-red. That color is from the medicine, not blood. She can keep taking her antibiotics.")
            ]
          }),
          S(55, "Complicated UTI and pyelonephritis drugs", {
            why: "<p><b>Ciprofloxacin (Cipro)</b> or <b>levofloxacin (Levaquin)</b>: <b>5-7 days</b> if mild, <b>14 days</b> if severe (sepsis, abscess). <b>Culture all complicated UTIs</b>; start the drug while waiting.</p>",
            q: [
              Q("How long is a fluoroquinolone given for mild pyelonephritis?", "5-7 days", ["3 days", "14 days", "Single dose"], "Fluoroquinolones reach high levels in kidney tissue. For mild pyelonephritis, 5-7 days is enough. Three days is only for bladder infections."),
              Q("How long is treatment for complicated UTI with an abscess?", "14 days", ["3 days", "5 days", "1 dose"], "An abscess has walled-off pus that antibiotics penetrate poorly. A longer course, about 14 days, is needed to clear it. Short courses are only for simple infections."),
              Q("Before starting outpatient treatment for complicated UTI, what must you send?", "A urine culture", ["A PSA", "A CT", "A blood smear"], "Complicated UTI is more likely to involve resistant or unusual organisms. A culture before starting antibiotics identifies the organism and its sensitivities. Then treatment can be adjusted.")
            ]
          })
        ],
        review: [
          Q("A healthy 28-year-old woman has cystitis; local TMP-SMX resistance is 30%. Which drug?", "Nitrofurantoin (Macrobid) 5 days", ["TMP-SMX (Bactrim DS) 3 days", "Ciprofloxacin (Cipro) 14 days", "Ceftriaxone (Rocephin) IV"], "Local TMP-SMX resistance over 20% means too high a chance of failure. Nitrofurantoin for 5 days is first line and works against most cystitis organisms. Ciprofloxacin and ceftriaxone are for more serious infections."),
          Q("A woman with cystitis has CrCl 45 and a sulfa allergy. Which drug?", "Cephalexin (Keflex)", ["Nitrofurantoin (Macrobid)", "TMP-SMX (Bactrim DS)", "Gentamicin"], "Nitrofurantoin needs creatinine clearance of at least 60, and TMP-SMX contains a sulfa drug. Cephalexin is a second-line oral cephalosporin with neither problem. It is the best choice here."),
          Q("A woman with dysuria also has low-grade fever and mild flank ache. Why not fosfomycin (Monurol)?", "Concern for early pyelonephritis", ["It's too cheap", "It causes tendon rupture", "It must be given IV"], "Low-grade fever and flank ache suggest early pyelonephritis. Fosfomycin and nitrofurantoin concentrate in bladder urine but do not reach kidney tissue well. A drug that reaches the kidney is needed."),
          Q("A man on spironolactone (Aldactone) with K 5.4 has cystitis. Which first-line drug do you avoid?", "TMP-SMX (Bactrim DS)", ["Nitrofurantoin (Macrobid)", "Fosfomycin (Monurol)", "Cephalexin (Keflex)"], "Trimethoprim blocks sodium channels in the collecting duct, much like amiloride, so less potassium is secreted. With spironolactone and K 5.4, that can cause dangerous hyperkalemia. Nitrofurantoin, fosfomycin or cephalexin are safer here."),
          Q("A 45-year-old runner with severe penicillin anaphylaxis has cystitis and can't take first-line drugs. What remains, and what do you warn about?", "Ciprofloxacin (Cipro); tendon rupture", ["Augmentin; rash", "Keflex; diarrhea", "Fosfomycin; orange urine"], "With severe penicillin anaphylaxis, beta-lactams are avoided, so ciprofloxacin is the remaining choice. Fluoroquinolones can cause tendon rupture, especially in athletes. He should be warned about tendon pain.")
        ]
      },
      {
        id: "lo6", label: "LO 12, 14", title: "Outpatient, inpatient and rules of thumb",
        objective: "Recall the recommended treatment and disposition of cystitis, asymptomatic bacteriuria, complicated UTI, and pyelonephritis. Recall the indications for hospitalization of patients diagnosed with cystitis, complicated UTI, pyelonephritis, and urosepsis.",
        slides: [
          S(56, "Outpatient treatment", {
            why: "<p>Healthy and tolerating oral intake → outpatient. Return for <b>more pain, fever, vomiting, or symptoms after 72 h</b> of antibiotics; then consider another diagnosis and imaging.</p>",
            q: [
              Q("Which patient with pyelonephritis can be treated outpatient?", "Healthy and tolerating oral intake", ["Vomiting everything", "Hypotensive", "Pregnant"], "Outpatient treatment works when the patient is otherwise healthy, can keep down oral antibiotics and fluids and is not septic. Vomiting, hypotension or pregnancy all need admission. Tolerating oral intake is the key."),
              Q("When should an outpatient UTI patient return?", "Symptoms persist after 72 hours of antibiotics", ["After 24 hours no matter what", "Only at 2 weeks", "Never"], "Most UTIs improve within 48-72 hours on the right antibiotic. If symptoms persist past 72 hours, the drug may be wrong or there may be a complication. The patient needs to be seen again.")
            ]
          }),
          S(57, "Admission criteria", {
            why: "<p>Admit for <b>intractable vomiting</b>, <b>urosepsis</b> or sepsis, <b>concomitant kidney stone</b>, <b>failed outpatient therapy</b>, <b>pregnant patient with pyelonephritis</b>. Decision rests on age, host factors and response.</p>",
            q: [
              Q("Which patient with pyelonephritis needs admission?", "A pregnant woman", ["A healthy 25-year-old tolerating pills", "A man with mild flank pain eating well", "A woman improving at 48 hours"], "Pyelonephritis in pregnancy can cause sepsis and preterm labor. Pregnant women are admitted for IV antibiotics and monitoring. The other patients can be treated as outpatients."),
              Q("Which stone-related finding requires admission in pyelonephritis?", "A concomitant kidney stone", ["A stone history 10 years ago", "A family history of stones", "Hematuria alone"], "A stone blocking the ureter traps infected urine. That can quickly lead to sepsis because the pus cannot drain. A current stone with pyelonephritis needs admission and often drainage.")
            ]
          }),
          S(58, "Inpatient treatment", {
            why: "<p>For pyelonephritis and urosepsis give <b>empiric IV broad gram-negative coverage</b> while awaiting blood and urine cultures: <b>3rd-gen cephalosporins</b> (ceftriaxone, Rocephin), <b>fluoroquinolones</b>, <b>aminoglycosides</b> (gentamicin). Plus analgesics, antiemetics, IV fluids.</p>",
            q: [
              Q("Which IV antibiotic class is a standard empiric choice for inpatient pyelonephritis?", "Third-generation cephalosporin", ["First-generation cephalosporin", "Macrolide", "Tetracycline"], "Inpatient pyelonephritis is usually caused by gram-negative bacteria. Third-generation cephalosporins like ceftriaxone cover them well. First-generation cephalosporins, macrolides and tetracyclines are not good enough."),
              Q("Which cultures are drawn before IV antibiotics in urosepsis?", "Blood and urine cultures", ["Throat culture", "Stool culture", "Sputum only"], "Blood and urine cultures identify the organism and its sensitivities. Drawing them before antibiotics prevents false negatives. That lets treatment be narrowed later.")
            ]
          }),
          S(59, "Poor prognosis factors", {
            why: "<p>Advanced age or disability, <b>stones or obstruction</b>, recent instrumentation, <b>diabetes</b>, chronic nephropathy, <b>sickle cell anemia</b>, cancer, <b>immunocompromise</b> (chemo, HIV/AIDS).</p>",
            q: [
              Q("Which blood disorder predicts a worse outcome in hospitalized UTI?", "Sickle cell anemia", ["Iron deficiency", "Thalassemia trait", "Polycythemia"], "Sickle cell disease damages the renal medulla and weakens immune defenses. That makes kidney infections more severe and harder to clear. It is listed as a poor-prognosis factor.")
            ]
          }),
          S(60, "Rules of thumb (1)", {
            why: "<p><b>De-escalate</b> to a narrower drug once the culture shows sensitivity. Get culture <b>before antibiotics</b>. Check <b>kidney function</b> (low → avoid Macrobid). Review the <b>last C&amp;S</b>, especially with recurrent UTI.</p>",
            q: [
              Q("The culture shows sensitivity to a narrower drug than the one started. What do you do?", "De-escalate to the narrower drug", ["Keep the broad drug", "Add a second drug", "Stop all antibiotics"], "When the culture shows a narrower drug will work, switching to it limits resistance and side effects. This is called de-escalation. Keeping the broad drug adds risk without benefit."),
              Q("A recurrent UTI patient comes in. Where is a good starting point for choosing a drug?", "Her last culture and sensitivity", ["The cheapest drug", "Whatever she took last time no matter what", "A random fluoroquinolone"], "Past culture results show which organisms she tends to get and what they are sensitive to. That makes her last culture a good guide for choosing a drug. Random or cheapest choices risk failure.")
            ]
          }),
          S(61, "Rules of thumb (2)", {
            why: "<p>Early pyelonephritis → <b>no nitrofurantoin or fosfomycin</b>. Complicated UTI and pyelonephritis use the <b>same drugs</b>, which are the 3rd-line cystitis drugs at a longer duration. <b>Obese</b> patients may need higher doses (Cipro, Bactrim, Keflex).</p>",
            q: [
              Q("Which two drugs should not be used if early pyelonephritis is suspected?", "Nitrofurantoin and fosfomycin", ["Ciprofloxacin and levofloxacin", "Ceftriaxone and gentamicin", "Cephalexin and Augmentin"], "Nitrofurantoin and fosfomycin concentrate in bladder urine but reach poor levels in kidney tissue. In early pyelonephritis, they may not clear the infection. Drugs that reach the kidney are needed."),
              Q("Which patients may need higher antibiotic doses?", "Obese patients", ["Children under 5", "Patients with CKD", "Pregnant women in the first trimester"], "Larger body size spreads the drug over more volume, lowering its level in the blood and tissues. Obese patients may need higher doses. Children and patients with CKD may need lower doses.")
            ]
          })
        ],
        review: [
          Q("A 30-year-old with pyelonephritis is vomiting everything despite antiemetics. What is the disposition?", "Admit for IV antibiotics", ["Discharge on oral cipro", "Discharge on fosfomycin", "Observe without antibiotics"], "Intractable vomiting means she cannot keep down oral antibiotics or fluids. Admission for IV antibiotics is needed. Discharge on oral drugs would fail."),
          Q("A septic man with pyelonephritis is admitted. What do you start after cultures?", "IV ceftriaxone (Rocephin)", ["Oral nitrofurantoin (Macrobid)", "Oral fosfomycin (Monurol)", "Phenazopyridine (Pyridium) alone"], "A septic patient with pyelonephritis needs broad IV gram-negative coverage right away. Ceftriaxone is a standard choice. Oral drugs and phenazopyridine are not enough."),
          Q("Day 3 of IV ceftriaxone: the culture grows E. coli susceptible to TMP-SMX and the patient is better. What next?", "Switch to oral TMP-SMX (Bactrim DS)", ["Add vancomycin", "Continue IV for 6 weeks", "Stop all antibiotics"], "The culture shows Escherichia coli susceptible to TMP-SMX and the patient is improving. Switching to oral TMP-SMX narrows treatment and allows discharge. Vancomycin or 6 weeks of IV therapy are not needed.")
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
              Q("Which hygiene habit raises recurrent UTI risk?", "Wiping back to front", ["Wiping front to back", "Showering", "Voiding after sex"], "Wiping back to front drags bowel bacteria toward the urethra. That raises recurrent UTI risk. Wiping front to back keeps them away."),
              Q("Which bowel problem is a recurrent UTI risk?", "Chronic constipation", ["Hemorrhoids", "Lactose intolerance", "Appendicitis history"], "Chronic constipation and diarrhea both increase bowel bacteria near the perineum. Constipation can also press on the bladder and keep it from emptying. That raises recurrent UTI risk.")
            ]
          }),
          S(64, "Prevention habits", {
            why: "<p>Women: <b>wipe front to back</b>, <b>void after sex</b>. Children: <b>no bubble baths</b>. Everyone: <b>1.5 L water/day</b>. Cranberry, probiotics and vitamin C have <b>mixed evidence</b>.</p>",
            q: [
              Q("How much daily water intake does the slide recommend to prevent UTI?", "1.5 liters", ["500 mL", "4 liters", "8 liters"], "Drinking about 1.5 liters of water a day increases urine flow. More frequent voiding flushes bacteria out before they can grow. That helps prevent UTIs."),
              Q("What is the evidence for cranberry to prevent UTI?", "Mixed", ["Strong, first line", "None at all", "Proven harmful"], "Some studies suggest cranberry helps, but others do not. The deck calls the evidence mixed. It is not a first-line prevention."),
              Q("What should children avoid to prevent UTIs?", "Bubble baths", ["Showers", "Drinking water", "Cotton underwear"], "Bubble bath soaps can irritate the urethra in children. That irritation can lead to UTIs. Avoiding bubble baths is a simple prevention.")
            ]
          }),
          S(65, "Defining recurrent UTI", {
            why: "<p><b>≥2 infections in 6 months</b> or <b>≥3 in a year</b>. Prevent if it interferes with life. Antibiotic prophylaxis works but risks side effects and <b>resistance</b>.</p>",
            q: [
              Q("How is recurrent UTI defined?", "2 in 6 months or 3 in a year", ["1 in a year", "2 in a lifetime", "5 in 6 months"], "Recurrent UTI is defined as 2 infections in 6 months or 3 in a year. That threshold separates bad luck from a pattern needing prevention. One or two over a long time does not count."),
              Q("What is the main downside of antibiotic prophylaxis?", "Side effects and resistance", ["It never works", "It causes stones", "It requires IV access"], "Long-term antibiotics can cause side effects such as diarrhea, allergic reactions and yeast infections. They also select for resistant bacteria. That is the main downside of prophylaxis.")
            ]
          }),
          S(66, "Suppressive antibiotics", {
            why: "<p><b>Continuous</b> daily or <b>postcoital</b> dosing (if UTIs follow sex). Low-dose <b>nitrofurantoin (Macrobid/Macrodantin)</b>, <b>TMP-SMX (Bactrim)</b>, <b>cephalexin (Keflex)</b>.</p>",
            q: [
              Q("A woman's UTIs only follow intercourse. Which prophylaxis schedule fits?", "Postcoital dosing", ["Continuous IV", "Monthly injection", "No prophylaxis possible"], "If UTIs only follow sex, a single low dose after intercourse prevents them. That limits antibiotic exposure compared with daily dosing. IV or monthly injections are not used."),
              Q("Which drugs are used at low dose for UTI prophylaxis?", "Nitrofurantoin, TMP-SMX or cephalexin", ["Ciprofloxacin and levofloxacin", "Ceftriaxone and gentamicin", "Fosfomycin and pivmecillinam"], "Low-dose nitrofurantoin, TMP-SMX or cephalexin are used for prophylaxis. They are effective and generally safe for long-term use. Fluoroquinolones and IV drugs are saved for active infections.")
            ]
          }),
          S(67, "Methenamine hippurate", {
            why: "<p><b>Methenamine hippurate (Hiprex)</b>: urinary antiseptic, turns into <b>formaldehyde</b> in urine. Well tolerated, reduces cystitis, <b>no antibiotic resistance</b>. Reassess any prophylaxis at <b>3-6 months</b>.</p>",
            q: [
              Q("How does methenamine hippurate (Hiprex) kill bacteria?", "It becomes formaldehyde in the urine", ["It blocks folate", "It breaks the cell wall", "It blocks DNA gyrase"], "Methenamine is converted to formaldehyde in acidic urine. Formaldehyde kills bacteria in the bladder. It does not work like antibiotics on folate, cell walls or DNA."),
              Q("What is the main advantage of methenamine (Hiprex) over antibiotic prophylaxis?", "It doesn't cause antibiotic resistance", ["It is IV only", "It treats pyelonephritis", "It turns urine orange"], "Methenamine is an antiseptic, not an antibiotic, so bacteria do not develop resistance to it. That makes it useful for long-term prevention. It does not treat pyelonephritis."),
              Q("When should UTI prophylaxis be reassessed?", "At 3-6 months", ["At 1 week", "At 5 years", "Never"], "Prophylaxis should be reviewed after 3-6 months to see if it is still needed and working. That limits unnecessary antibiotic use. Never reassessing leads to overuse.")
            ]
          }),
          S(68, "Vaginal estrogen", {
            pic: "<ul><li>Vaginal speculum; tube of Premarin (conjugated estrogens) vaginal cream.</li></ul>",
            why: "<p>Postmenopausal: pelvic exam for <b>atrophic vaginitis</b> (dryness, painful sex). <b>Topical vaginal estrogen</b> (Premarin vaginal cream) relieves urgency and frequency and <b>reduces recurrent UTIs</b> from GU syndrome of menopause.</p>",
            q: [
              Q("A postmenopausal woman with vaginal dryness has recurrent UTIs. Which non-antibiotic option helps?", "Topical vaginal estrogen (Premarin cream)", ["Oral ciprofloxacin (Cipro) daily", "Phenazopyridine (Pyridium) daily", "Testosterone"], "Low estrogen after menopause thins the vaginal and urethral tissue and changes the vaginal flora. Topical estrogen restores the tissue and protective lactobacilli. That reduces recurrent UTIs without antibiotics."),
              Q("What symptoms suggest atrophic vaginitis?", "Vaginal dryness and painful intercourse", ["Fever and flank pain", "Discharge and itching only", "Hematuria and weight loss"], "Atrophic vaginitis comes from low estrogen after menopause. Thin, dry tissue causes vaginal dryness and painful intercourse. Fever and flank pain suggest infection, not atrophy.")
            ]
          }),
          S(69, "When to refer to urology", {
            why: "<p>Anatomic abnormality (obstruction), UTI with <b>high post-void residual</b>, painful bladder syndrome, recurrent UTI with <b>neurologic abnormality</b> (spinal cord injury). Send all cultures, antibiotic courses and imaging.</p>",
            q: [
              Q("Which patient with recurrent UTI should be referred to urology?", "One with a high post-void residual", ["One who drinks little water", "One who wipes back to front", "One with a single UTI"], "A high post-void residual means the bladder does not empty fully. That suggests obstruction or a neurologic problem that needs specialist evaluation. Low water intake or poor wiping habits do not need urology."),
              Q("What should go with a urology referral?", "All cultures, prior antibiotics and imaging", ["Only the last dipstick", "Nothing", "Only the patient's insurance"], "The urologist needs to see past cultures, antibiotics and imaging to understand the pattern. That avoids repeating tests and helps find the cause. Sending only a dipstick is not enough.")
            ]
          }),
          S(70, "Urogynecology versus urology", {
            pic: "<ul><li>Venn diagram: <b>urogynecology</b> (\"pelvic floor doctor\", females only: pelvic floor disorders, incontinence, prolapse, chronic pelvic pain), <b>general gynecology</b> (females only), <b>urology</b> (sees males and females: urinary tract, kidney, bladder).</li></ul>",
            why: "<p><b>Urogynecology</b> treats women's pelvic floor problems; <b>urology</b> treats men and women.</p>",
            q: [
              Q("Which specialist is the \"pelvic floor doctor\" for women?", "Urogynecologist", ["Nephrologist", "Gastroenterologist", "Endocrinologist"], "A urogynecologist specializes in female pelvic floor problems such as prolapse and incontinence. They are called the pelvic floor doctor. They see only women."),
              Q("Which specialty sees both men and women for urinary tract problems?", "Urology", ["Urogynecology", "General gynecology", "Obstetrics"], "Urology treats urinary tract problems in both men and women. Urogynecology sees only women. Gynecology and obstetrics focus on reproductive organs.")
            ]
          }),
          S(71, "The spectrum again", {
            pic: "<ul><li>Arrow low to high acuity: asymptomatic bacteriuria (most need no treatment) → simple UTI (treat, culture not required) → complicated UTI (broader coverage, higher risk, culture required; fever, chills, systemic symptoms) → urosepsis (very ill, hospitalization needed).</li></ul>",
            why: "<p>Treatment and culture needs rise along the spectrum: none → treat without culture → broader drugs with culture → hospital.</p>",
            q: [
              Q("Along the spectrum, at which stage does a culture become required?", "Complicated UTI", ["Simple UTI", "Asymptomatic bacteriuria", "Never"], "Complicated UTI is more likely to involve resistant or unusual organisms. A culture is required to guide treatment. Simple UTI is treated empirically without one."),
              Q("Which stage of the spectrum requires hospitalization?", "Urosepsis", ["Simple UTI", "Asymptomatic bacteriuria", "Uncomplicated cystitis"], "Urosepsis means the infection has spread to the blood and is causing a body-wide response. These patients need IV antibiotics and close monitoring in the hospital. Simple UTIs are treated at home.")
            ]
          })
        ],
        review: [
          Q("A 35-year-old woman has had 3 UTIs this year, each after sex. What is a good plan?", "Postcoital low-dose nitrofurantoin (Macrobid)", ["Daily ciprofloxacin (Cipro) for life", "Phenazopyridine (Pyridium) after sex", "No plan; this isn't recurrent"], "Three UTIs in a year, each after sex, fits recurrent UTI linked to intercourse. Low-dose nitrofurantoin after sex prevents them with little antibiotic exposure. Daily ciprofloxacin for life is unsafe."),
          Q("A woman with recurrent UTIs wants to avoid antibiotics. Which drug do you offer?", "Methenamine hippurate (Hiprex)", ["Fosfomycin (Monurol)", "Levofloxacin (Levaquin)", "Cefadroxil (Duricef)"], "Methenamine is an antiseptic that becomes formaldehyde in the urine. It prevents UTIs without causing antibiotic resistance. The other drugs are antibiotics."),
          Q("A man with a spinal cord injury has his fourth UTI this year. What do you do?", "Refer to urology with all cultures and imaging", ["Keep treating each one alone", "Start cranberry only", "Order a PSA only"], "Recurrent UTIs in a man with a spinal cord injury suggest a structural or neurologic cause. Urology should evaluate with all past cultures and imaging. Treating each infection alone misses the cause.")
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
              Q("Should asymptomatic catheter patients be screened for bacteriuria?", "No", ["Yes, monthly", "Yes, weekly", "Only men"], "Almost every long-term catheter patient has bacteria in the urine. Treating it without symptoms does not improve outcomes and breeds resistance. So screening is not done.")
            ]
          }),
          S(74, "Preventing catheter UTI", {
            why: "<p><b>Avoid unneeded catheters</b>, use <b>sterile technique</b>, <b>remove as soon as possible</b>.</p>",
            q: [
              Q("What is the best way to prevent catheter-associated UTI?", "Avoid unnecessary catheters and remove them early", ["Daily antibiotics", "Change the catheter daily", "Bladder irrigation every shift"], "The catheter itself is the main risk for CAUTI. Avoiding unnecessary catheters and removing them as early as possible prevents infection. Daily antibiotics or frequent changes do not.")
            ]
          }),
          S(75, "Symptomatic catheter UTI", {
            why: "<p>New or worse <b>fever</b>, <b>rigors</b>, <b>altered mental status</b>, malaise or lethargy without another cause, flank pain or CVA tenderness, acute hematuria, pelvic discomfort; dysuria, frequency or suprapubic pain after the catheter is removed.</p>",
            q: [
              Q("A nursing home patient with a chronic catheter has new confusion and fever, no other source. What is likely?", "Symptomatic catheter-associated UTI", ["Asymptomatic bacteriuria", "Dementia progression only", "Dehydration only"], "In a catheter patient, new fever and confusion without another source suggest a symptomatic catheter-associated UTI. These are listed diagnostic criteria. Bacteriuria alone would not cause them."),
              Q("Why are dysuria and urgency hard to use for CAUTI while the catheter is in?", "The catheter bypasses normal voiding", ["They are always present", "They mean pyelonephritis", "They mean a stone"], "A catheter drains urine continuously, so the patient does not void normally. Dysuria and urgency cannot be judged while it is in. They count only after removal.")
            ]
          }),
          S(76, "Why pregnancy raises UTI risk", {
            why: "<p><b>Progesterone</b> relaxes urinary smooth muscle → ureteral dilation and stasis. The <b>growing uterus</b> compresses the bladder → stasis, incomplete emptying. Normal pregnancy <b>glycosuria</b> feeds bacteria.</p>",
            q: [
              Q("Which hormone causes ureteral dilation in pregnancy?", "Progesterone", ["Estrogen", "hCG", "Oxytocin"], "Progesterone relaxes smooth muscle, including in the ureters. That causes dilation and slows urine flow. Stagnant urine lets bacteria grow."),
              Q("Why does glucose in urine raise UTI risk in pregnancy?", "It feeds bacterial growth", ["It acidifies urine", "It kills normal flora", "It blocks the ureter"], "In pregnancy, more glucose spills into the urine. Glucose feeds bacteria. That raises UTI risk.")
            ]
          }),
          S(77, "Asymptomatic bacteriuria in pregnancy", {
            pic: "<ul><li>Photo of a pregnant woman in pain.</li></ul>",
            why: "<p>Same rate as nonpregnant women, but untreated <b>up to 40%</b> get a symptomatic UTI and <b>30%</b> of those get pyelonephritis. Pyelonephritis → <b>low birth weight, preterm birth, preeclampsia, infant death</b>.</p>",
            q: [
              Q("Untreated in pregnancy, up to what share of asymptomatic bacteriuria becomes symptomatic?", "40%", ["5%", "10%", "90%"], "Untreated asymptomatic bacteriuria in pregnancy often climbs to symptomatic UTI because the urinary tract is dilated and slow. The deck says up to 40% will become symptomatic. That is why pregnant women are screened and treated."),
              Q("Which pregnancy complication is linked to pyelonephritis?", "Preterm birth", ["Gestational diabetes", "Placenta previa", "Twin pregnancy"], "Pyelonephritis in pregnancy causes inflammation and fever. That can trigger preterm labor and low birth weight. It is not linked to diabetes, previa or twins.")
            ]
          }),
          S(78, "Screening in pregnancy", {
            why: "<p>ACOG and IDSA: screen <b>all pregnant women at least once in early pregnancy</b> with urine C&amp;S. ≥10<sup>5</sup> CFU without symptoms → <b>treat</b>. Most common: <b>E. coli</b>.</p>",
            q: [
              Q("When should pregnant women be screened for bacteriuria?", "At least once in early pregnancy", ["Only at delivery", "Only if symptomatic", "Never"], "Asymptomatic bacteriuria in pregnancy often leads to pyelonephritis. ACOG and IDSA recommend screening at least once early in pregnancy. Waiting for symptoms or delivery misses the chance to prevent it."),
              Q("Which test screens pregnant women for asymptomatic bacteriuria?", "Urine culture and sensitivity", ["Dipstick only", "Blood culture", "Pelvic ultrasound"], "A urine culture with sensitivities shows both the organism and which drugs work. It is the screening test for asymptomatic bacteriuria in pregnancy. A dipstick is not reliable enough.")
            ]
          }),
          S(79, "Antibiotics in pregnancy", {
            pic: "<ul><li>Drawing of a pregnant woman; a cartoon holding a STOP sign.</li></ul>",
            why: "<p>Preferred: <b>cephalexin (Keflex)</b>, <b>nitrofurantoin (Macrobid)</b>, <b>amoxicillin (Amoxil)</b>. <b>TMP-SMX (Bactrim)</b> only if no other option, and <b>avoid in the 1st trimester</b>. Avoid <b>fluoroquinolones and tetracyclines</b>.</p>",
            q: [
              Q("Which antibiotic class is avoided in pregnancy for UTI?", "Fluoroquinolones", ["Cephalosporins", "Penicillins", "Nitrofurans"], "Fluoroquinolones can affect fetal cartilage development. They are avoided in pregnancy. Cephalosporins, penicillins and nitrofurantoin are safer."),
              Q("When in pregnancy is TMP-SMX (Bactrim) especially avoided?", "First trimester", ["Third trimester only", "Never avoided", "Only postpartum"], "Trimethoprim blocks folate, which the fetus needs early in development. Using it in the first trimester raises the risk of neural tube defects. It is especially avoided then."),
              Q("Which is a preferred UTI antibiotic in pregnancy?", "Cephalexin (Keflex)", ["Ciprofloxacin (Cipro)", "Doxycycline (Vibramycin)", "Levofloxacin (Levaquin)"], "Cephalexin is safe in pregnancy and covers common UTI organisms. It is a preferred choice. Fluoroquinolones and tetracyclines are avoided.")
            ]
          }),
          S(80, "Pyelonephritis in pregnancy", {
            why: "<p><b>Admit</b> and give IV antibiotics: <b>3rd-gen cephalosporin</b> (ceftriaxone, Rocephin). Continue IV until <b>afebrile ≥48 h</b> and CVA tenderness gone, then oral and discharge. <b>Test-of-cure culture 1-2 weeks</b> after therapy.</p>",
            q: [
              Q("What IV antibiotic is preferred for pyelonephritis in pregnancy?", "A third-generation cephalosporin like ceftriaxone (Rocephin)", ["Ciprofloxacin (Cipro)", "Gentamicin alone", "Doxycycline"], "Third-generation cephalosporins like ceftriaxone cover the gram-negative bacteria that cause pyelonephritis and are safe in pregnancy. Ciprofloxacin is avoided because of fetal cartilage concerns. Gentamicin alone carries fetal ear and kidney toxicity, and doxycycline affects fetal bones and teeth."),
              Q("How long must a pregnant patient be afebrile before switching to oral antibiotics?", "48 hours", ["12 hours", "1 week", "2 weeks"], "A pregnant patient stays on IV antibiotics until she has been afebrile for 48 hours, which shows the kidney infection is controlled. Switching too early risks relapse, and pyelonephritis in pregnancy can trigger preterm labor. Then oral antibiotics finish the course."),
              Q("When is a test-of-cure culture done after pregnancy pyelonephritis?", "1-2 weeks after therapy", ["The next day", "At delivery only", "Never"], "Pyelonephritis in pregnancy can relapse, and leftover bacteriuria can cause another kidney infection. A test-of-cure culture 1-2 weeks after therapy confirms the urine is clear. If bacteria remain, she needs more treatment or suppression.")
            ]
          }),
          S(81, "UTI in older adults", {
            why: "<p>Common, especially with <b>frailty or dementia</b>. Atypical: <b>confusion, functional decline</b>; <b>fever is uncommon</b>. High rates of asymptomatic bacteriuria make the <b>dipstick alone unreliable</b>.</p>",
            q: [
              Q("How does UTI often present in older adults?", "Confusion or functional decline", ["High fever always", "Flank pain always", "Rash"], "Older adults often do not mount a typical fever or report dysuria, especially with dementia. A UTI may show up only as new confusion, falls or functional decline. That is why the diagnosis is harder in this group."),
              Q("Why is a dipstick alone unreliable in older adults?", "Asymptomatic bacteriuria is very common", ["Older adults don't make urine", "Nitrites are always negative", "The dipstick expires"], "Many older adults, especially in nursing homes, carry bacteria and white cells in their urine without infection. A positive dipstick is therefore common and does not prove a UTI. It must be matched with real symptoms before treating.")
            ]
          }),
          S(82, "Antibiotics in older adults", {
            why: "<p>Choices limited by <b>lower kidney function</b>. Higher risk of side effects: <b>C. difficile</b>, and <b>AKI and hyperkalemia with TMP-SMX</b>.</p>",
            q: [
              Q("Which side effects of TMP-SMX (Bactrim) are a concern in older adults?", "AKI and hyperkalemia", ["Tendon rupture and QT", "Orange urine", "Pulmonary fibrosis"], "Trimethoprim blocks sodium channels in the collecting duct, which lowers potassium excretion, and it blocks creatinine secretion. Older adults often have reduced kidney function and take ACE inhibitors or other drugs that raise potassium. That combination makes AKI and hyperkalemia a real risk."),
              Q("Which bowel infection risk rises with antibiotics in older adults?", "C. difficile", ["H. pylori", "Giardia", "Salmonella"], "Antibiotics kill normal gut bacteria, which lets Clostridioides difficile overgrow and release toxins. Older adults, especially in hospitals and nursing homes, are at highest risk. That is one reason to avoid unnecessary antibiotics in this group.")
            ]
          }),
          S(83, "UTI in children", {
            pic: "<ul><li>Photo of a clinician examining a young child's abdomen.</li></ul>",
            why: "<p>Since vaccines, UTI is the <b>most common bacterial infection in young children</b>. AAP: with no other focal finding, consider <b>UTI first</b> in a febrile young child. (Notes: non-toilet-trained children usually need catheterization; bags are prone to contamination.)</p>",
            q: [
              Q("What is the most common bacterial infection in young children since vaccines?", "UTI", ["Bacterial meningitis", "Pneumococcal bacteremia", "Epiglottitis"], "Vaccines against Haemophilus influenzae type b and pneumococcus greatly reduced meningitis and bacteremia in children. With those gone, UTI became the most common serious bacterial infection in young children. That is why UTI is high on the list for a febrile child."),
              Q("A febrile 1-year-old has no source on exam. What infection should you look for first?", "UTI", ["Otitis media only", "Strep throat", "Appendicitis"], "The AAP says that when a young child has a fever and no other focus, UTI should be the main bacterial infection considered. Infants cannot report urinary symptoms, so it is easy to miss. Urine should be tested.")
            ]
          }),
          S(84, "Children: symptoms and collection", {
            why: "<p><b>Infants</b>: fever, irritability, poor feeding, failure to thrive. <b>School age</b>: fever, vomiting, flank pain. Collect by <b>suprapubic aspiration</b> (infants) or <b>catheter</b> until a clean catch is possible. <b>No bag specimens.</b></p>",
            q: [
              Q("Which urine collection method should not be used in young children?", "Bag collection", ["Catheterization", "Suprapubic aspiration", "Clean catch in older kids"], "A bag taped over the perineum collects urine that has touched the skin, so it is often contaminated. A false-positive culture leads to unneeded antibiotics and imaging. Catheterization or suprapubic aspiration gives a clean sample."),
              Q("How does UTI often present in infants?", "Fever, irritability and poor feeding", ["Dysuria and frequency", "Flank pain", "Hematuria"], "Infants cannot describe burning or urgency. Their UTI shows up as nonspecific signs such as fever, irritability and poor feeding. That is why urine is checked in a febrile infant without another source.")
            ]
          }),
          S(85, "Children 5 and under", {
            why: "<p>Evaluate within <b>72 h</b>; shorter antibiotic courses; <b>renal/bladder ultrasound after the first febrile UTI</b>; refer abnormal anatomy to urology/nephrology; treat <b>bowel/bladder dysfunction</b>, especially constipation.</p>",
            q: [
              Q("What imaging follows a first febrile UTI in a child 5 or under?", "Renal and bladder ultrasound", ["CT with contrast", "MRI", "No imaging"], "A first febrile UTI in a young child may come from an anatomic problem such as obstruction or reflux. A renal and bladder ultrasound looks for these without radiation. Finding them early helps protect the kidneys."),
              Q("Which bowel problem should be treated in children with UTI?", "Constipation", ["Diarrhea", "Reflux", "Colic"], "Constipation lets a full rectum press on the bladder, keeping it from emptying, and brings bowel bacteria close to the urethra. This bowel and bladder dysfunction drives recurrent UTIs in children. Treating constipation lowers recurrence.")
            ]
          }),
          S(86, "Vesicoureteral reflux", {
            pic: "<ul><li>Reflux grades I-V, from a slightly filled ureter to a massively dilated, tortuous ureter and kidney.</li></ul>",
            why: "<p>Up to <b>40%</b> of children with UTI have <b>VUR</b>: congenital backward flow of urine from bladder to kidneys during voiding. <b>Lower threshold to image</b> children.</p>",
            q: [
              Q("Up to what share of children with UTI also have vesicoureteral reflux?", "40%", ["5%", "90%", "1%"], "Up to 40% of children with a UTI also have vesicoureteral reflux. Reflux carries bladder bacteria up to the kidneys, which turns cystitis into pyelonephritis and can scar the kidneys. That is why children are evaluated after a febrile UTI."),
              Q("What is vesicoureteral reflux?", "Urine flowing back from bladder to kidneys during voiding", ["A kidney stone", "A urethral stricture", "An infection of the prostate"], "In vesicoureteral reflux, the valve where the ureter enters the bladder does not close properly. During voiding, bladder pressure pushes urine back up toward the kidneys. It is usually congenital and often improves with growth.")
            ]
          })
        ],
        review: [
          Q("A pregnant woman at 8 weeks has asymptomatic E. coli bacteriuria. Which drug?", "Cephalexin (Keflex)", ["TMP-SMX (Bactrim DS)", "Ciprofloxacin (Cipro)", "No treatment"], "Bacteriuria in pregnancy is treated, but the drug must be safe for the fetus. TMP-SMX blocks folate in the first trimester, and fluoroquinolones are avoided throughout. Cephalexin is safe and covers Escherichia coli."),
          Q("A woman at 28 weeks has fever, CVA tenderness and vomiting. What do you do?", "Admit for IV ceftriaxone (Rocephin)", ["Outpatient oral cipro", "Outpatient nitrofurantoin", "Fosfomycin single dose"], "Fever, CVA tenderness and vomiting at 28 weeks are pyelonephritis, which can lead to sepsis and preterm labor. Pregnant women with pyelonephritis are admitted for IV ceftriaxone. Ciprofloxacin is avoided, and nitrofurantoin and fosfomycin do not reach the kidney."),
          Q("An 88-year-old with dementia is more confused; dipstick is positive but she has no fever or urinary symptoms. What now?", "Look for other causes before blaming the urine", ["Treat for UTI immediately", "Admit for urosepsis", "Start daily prophylaxis"], "Bacteria and white cells are often present in older adults' urine without infection. Without fever or urinary symptoms, a positive dipstick does not explain her confusion. Other causes such as dehydration, medications or other infections should be looked for first."),
          Q("A 6-month-old has fever and poor feeding; urine by catheter shows infection. What imaging follows treatment?", "Renal and bladder ultrasound", ["CT abdomen", "No imaging", "MRI brain"], "An infant's first febrile UTI may be caused by obstruction or reflux. A renal and bladder ultrasound after treatment looks for anatomic problems without radiation. CT and MRI are not needed.")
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
              Q("How many RBCs per HPF define microscopic hematuria?", "3 or more", ["1 or more", "10 or more", "50 or more"], "Microscopic hematuria is defined as 3 or more red cells per high-power field on a properly collected sample. This cutoff separates real bleeding from the few cells normally seen. One cell can be normal."),
              Q("A dipstick shows blood but the urine looks normal. What kind of hematuria and how is it confirmed?", "Microscopic; confirm by microscopic UA", ["Gross; confirm by CT", "Gross; confirm by culture", "None; dipsticks are always right"], "Blood seen only on a dipstick, with normal-looking urine, is microscopic hematuria. The dipstick can be positive from myoglobin or free hemoglobin without red cells. A microscopic UA confirms that actual red cells are present.")
            ]
          }),
          S(89, "Pathophysiology", {
            why: "<p>Any infection, inflammation or injury from kidney to urethra. <b>UTI is the most common cause</b>. <b>Stones</b> cause sudden severe flank pain and hematuria. The biggest concern is <b>malignancy</b>.</p>",
            q: [
              Q("What is the most common cause of hematuria?", "UTI", ["Bladder cancer", "Kidney stones", "Trauma"], "UTIs inflame the bladder lining, which can bleed. Because UTIs are so common, they are the most common cause of hematuria. Cancer is less common but more important to rule out."),
              Q("What is the biggest concern with hematuria?", "Malignancy", ["Dehydration", "Anemia", "Hypertension"], "Hematuria can be the first sign of bladder or kidney cancer, especially in older smokers. Missing it could delay treatment. That is why hematuria needs a workup even when another cause seems likely.")
            ]
          }),
          S(90, "Major causes", {
            why: "<p><b>Cancer, infection, stones, BPH</b>, renal parenchymal lesions, <b>trauma</b>, benign idiopathic hematuria.</p>",
            q: [
              Q("Which prostate condition causes hematuria in older men?", "Benign prostatic hyperplasia", ["Prostatic calcification only", "Low testosterone", "Erectile dysfunction"], "BPH causes enlarged, fragile prostate vessels that can bleed into the urine. It is a common cause of hematuria in older men. Low testosterone and erectile dysfunction do not cause bleeding.")
            ]
          }),
          S(91, "Red flags for urothelial cancer", {
            why: "<p><b>Smoking</b> (past or current), older age (<b>≥60 women, ≥40 men</b>), <b>male</b>, family history of bladder cancer, <b>pelvic radiation</b>, <b>chemical or dye exposure</b>. <b>Painless hematuria after 50</b> raises risk of kidney, prostate and bladder cancer.</p>",
            q: [
              Q("What is the biggest lifestyle risk for urothelial cancer?", "Smoking", ["Alcohol", "Caffeine", "Sedentary lifestyle"], "Chemicals from tobacco smoke are filtered into the urine and sit in contact with the bladder lining. Over time, they cause cancerous changes. Smoking is the biggest lifestyle risk for urothelial cancer."),
              Q("At what age does hematuria raise urothelial cancer risk in men?", "40 or older", ["60 or older", "20 or older", "80 or older"], "Men develop urothelial cancer earlier and more often than women. The deck sets the risk age at 40 or older for men and 60 or older for women. That is why age changes how hematuria is worked up."),
              Q("Which job exposure raises bladder cancer risk?", "Chemicals or dyes", ["Sunlight", "Loud noise", "Cold"], "Some industrial chemicals and dyes (aromatic amines) are filtered into the urine and damage the bladder lining. Workers exposed to them have higher bladder cancer risk. Sunlight and noise do not.")
            ]
          }),
          S(92, "History", {
            why: "<p>Ask about color, number of episodes, <b>clots</b>. Colicky flank pain → <b>stone</b>. Dysuria ± fever → <b>culture</b>. Recent URI + low GFR, proteinuria or casts → <b>glomerulonephritis</b>. B symptoms → <b>malignancy</b>.</p>",
            q: [
              Q("Hematuria after a recent URI with proteinuria and casts suggests what?", "Glomerulonephritis", ["Kidney stone", "Simple cystitis", "BPH"], "Hematuria with proteinuria and casts after an upper respiratory infection suggests inflamed glomeruli. That fits glomerulonephritis, such as post-infectious GN or IgA nephropathy. Stones and cystitis do not cause casts."),
              Q("Hematuria with weight loss and night sweats should make you think of what?", "Malignancy", ["Kidney stone", "Exercise", "Menstruation"], "Weight loss and night sweats are systemic symptoms seen with cancer. Combined with hematuria, they suggest a urinary tract malignancy. Stones or exercise would not cause them.")
            ]
          }),
          S(93, "Transient causes", {
            why: "<p>Recent <b>menstruation</b>, <b>vigorous exercise</b>, sexual activity, recent <b>instrumentation</b> (Foley). If present, <b>repeat microscopic UA in 2-6 weeks</b>.</p>",
            q: [
              Q("A runner has hematuria after a marathon. What do you do?", "Repeat microscopic UA in 2-6 weeks", ["CT urogram now", "Cystoscopy now", "Start antibiotics"], "Intense exercise can cause hematuria from bladder wall trauma or changes in kidney blood flow. This usually clears on its own. A repeat microscopic UA in 2-6 weeks confirms it has resolved before any invasive workup."),
              Q("Which is a transient cause of hematuria?", "Recent menstruation", ["Smoking", "Pelvic radiation", "Dye exposure"], "Menstrual blood can contaminate a urine sample. That gives a false-positive result. The UA should be repeated after the period.")
            ]
          }),
          S(94, "Physical exam", {
            pic: "<ul><li>Photos: petechiae on an arm, a swollen edematous foot, an abdominal exam.</li></ul>",
            why: "<p>HTN + edema → <b>nephrotic syndrome</b>. Fever &gt;101°F → pyelonephritis or prostatitis. Palpable kidney → <b>tumor or hydronephrosis</b>; palpable bladder → obstruction or retention; abdominal mass → <b>AAA</b>. Petechiae or rash → <b>coagulopathy, vasculitis</b>.</p>",
            q: [
              Q("Hematuria with petechiae suggests what?", "Coagulopathy or vasculitis", ["Kidney stone", "BPH", "Simple cystitis"], "Petechiae are tiny skin bleeds from low platelets, clotting problems or inflamed vessels. With hematuria, they suggest the bleeding has a systemic cause such as coagulopathy or vasculitis. Stones or BPH would not cause skin bleeding."),
              Q("A palpable kidney in a patient with hematuria suggests what?", "Tumor or hydronephrosis", ["Simple cystitis", "Urethritis", "Exercise hematuria"], "A kidney large enough to feel suggests a mass or swelling. That could be a tumor or a kidney distended by obstruction (hydronephrosis). Simple cystitis or urethritis would not enlarge the kidney."),
              Q("Hematuria with hypertension and leg edema suggests what?", "Nephrotic syndrome", ["Prostatitis", "Kidney stone", "Bladder cancer"], "The deck links hypertension and leg edema with hematuria to nephrotic syndrome. Protein loss lowers albumin, letting fluid leak into the tissues, and kidney disease raises blood pressure. Prostatitis, stones and bladder cancer do not cause edema.")
            ]
          }),
          S(95, "Lab workup", {
            why: "<p>Dipstick blood (≥1+) → <b>confirm by microscopic UA</b> (gold standard). <b>BMP</b> for kidney function, <b>PT/PTT</b> if on anticoagulants, <b>CBC</b> for anemia or leukocytosis.</p>",
            q: [
              Q("What is the gold standard test to confirm hematuria?", "Microscopic urinalysis", ["Dipstick", "CT urogram", "Urine culture"], "A dipstick can be positive from myoglobin or free hemoglobin without red cells. Microscopic urinalysis counts actual red cells. That is why it is the gold standard to confirm hematuria."),
              Q("Which lab is added for a patient with hematuria on warfarin?", "PT/PTT", ["Lipase", "TSH", "A1c"], "Warfarin raises bleeding risk. PT/PTT checks whether anticoagulation is too high. But anticoagulation alone should not be blamed for hematuria without a workup.")
            ]
          }),
          S(96, "Imaging and cystoscopy by risk", {
            why: "<p>Upper tract by <b>imaging</b>, lower tract by <b>cystoscopy</b>. <b>Low risk</b>: repeat UA in <b>6 months</b>. <b>Intermediate</b>: kidney and bladder <b>ultrasound</b>. <b>High</b>: <b>CT urography</b>. Cystoscopy for intermediate and high risk.</p>",
            q: [
              Q("Which imaging is used for a high-risk hematuria patient?", "CT urography", ["Ultrasound only", "Repeat UA in 6 months", "Plain x-ray"], "High-risk patients have a real chance of urothelial cancer anywhere from the kidneys to the bladder. CT urography shows the kidneys, ureters and bladder lining in detail. Ultrasound or repeat UA could miss a tumor."),
              Q("A low-risk patient has microscopic hematuria. What is the plan?", "Repeat UA in 6 months", ["CT urography", "Cystoscopy", "Biopsy"], "Low-risk patients have a small chance of cancer. A repeat UA in 6 months checks whether the hematuria persists. Invasive tests are not needed unless it does."),
              Q("Which risk groups get cystoscopy?", "Intermediate and high risk", ["Low risk only", "Everyone", "No one"], "Intermediate- and high-risk patients have enough cancer risk to need a direct look at the bladder lining. Cystoscopy is the best way to find bladder tumors. Low-risk patients usually do not need it.")
            ]
          }),
          S(97, "Cystoscopy", {
            pic: "<ul><li>Drawings of a cystoscope passed through the urethra into the bladder in a female and through the prostate in a male.</li></ul>",
            why: "<p>Done by <b>urology</b> to see the bladder and urethra and rule out cancer or lesions in intermediate- and high-risk patients.</p>",
            q: [
              Q("Who performs cystoscopy for hematuria?", "Urologist", ["Nephrologist", "Radiologist", "Primary care PA"], "Cystoscopy passes a camera through the urethra into the bladder. It is done by a urologist, who can also biopsy anything abnormal. Nephrologists and radiologists do not perform it.")
            ]
          }),
          S(98, "Hematuria differential by age and history", {
            why: "<p>UTI any age. Stone &gt;20 y, sudden flank pain. BPH men &gt;40. Cancer rises &gt;60 women, &gt;40 men, smokers. Trauma. <b>GN common in childhood</b>. Anticoagulation side effect &gt;50. Exercise (resolves in <b>72 h</b>). <b>Beets, rhubarb, food dyes</b> turn urine red-brown without real bleeding.</p>",
            q: [
              Q("Red urine after eating beets with a negative microscopic UA means what?", "No true hematuria; food pigment", ["Bladder cancer", "Glomerulonephritis", "Kidney stone"], "Beets contain pigments that color urine red. If the microscopic UA shows no red cells, the color is not blood. No further workup is needed."),
              Q("Exercise-related hematuria should resolve within how long?", "72 hours", ["2 weeks", "6 months", "1 hour"], "Exercise-related hematuria comes from bladder trauma or changes in kidney blood flow during exertion. It should clear within 72 hours. If it persists, another cause should be looked for."),
              Q("In which age group is glomerulonephritis a common cause of hematuria?", "Childhood", ["Over 60", "Over 80", "Pregnancy only"], "Glomerulonephritis, such as post-streptococcal GN and IgA nephropathy, is a common cause of hematuria in children. The deck's table lists it as a childhood cause. Cancer is far more common in older adults.")
            ]
          }),
          S(99, "Management", {
            why: "<p>Treat the cause. After a UTI, <b>repeat microscopic UA once it clears</b>. Stable patients can be managed outpatient. <b>Any gross hematuria in an adult needs prompt urology evaluation</b> (cancer risk &gt;10%).</p>",
            q: [
              Q("An adult has gross hematuria. What is required?", "Prompt urology evaluation", ["Reassurance", "Repeat UA in a year", "Antibiotics only"], "Gross hematuria in an adult has more than a 10% chance of being caused by cancer. It needs a prompt urology evaluation with imaging and cystoscopy. Reassurance or antibiotics alone would miss cancer."),
              Q("After treating a UTI with hematuria, what follow-up is needed?", "Repeat microscopic UA after the infection clears", ["None", "CT in every patient", "Cystoscopy in every patient"], "Hematuria during a UTI may be from the infection, but it could also be from cancer or a stone. A repeat microscopic UA after the infection clears shows whether the blood is gone. If it persists, it needs a workup.")
            ]
          }),
          S(100, "Rules of thumb", {
            why: "<p>Always confirm with <b>microscopic UA</b>; culture if UTI symptoms or LE/nitrite positive. Keep <b>cancer</b> on the list, especially <b>painless hematuria over 50 in a smoker</b>.</p>",
            q: [
              Q("A 62-year-old smoker has painless gross hematuria. What should you suspect?", "Bladder cancer", ["Simple cystitis", "Exercise hematuria", "Beet ingestion"], "Painless gross hematuria in an older smoker is bladder cancer until proven otherwise. Smoking chemicals in the urine damage the bladder lining. Cystitis usually causes pain, and exercise or beets would not fit.")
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
          Q("A 55-year-old man who smoked for 30 years has 8 RBC/HPF on two UAs, no infection. Which workup?", "CT urography and cystoscopy", ["Repeat UA in a year only", "Reassurance", "Antibiotics"], "A 55-year-old man who smoked for 30 years and has persistent microscopic hematuria is high risk for urothelial cancer. He needs CT urography to look at the upper tract and cystoscopy to look at the bladder. Waiting or reassurance could miss cancer."),
          Q("A 30-year-old woman had blood on dipstick during her period. What next?", "Repeat microscopic UA in 2-6 weeks", ["CT urography", "Cystoscopy", "Renal biopsy"], "Menstrual blood can contaminate a urine sample. The deck says to repeat a microscopic UA in 2-6 weeks after transient causes. Invasive testing is not needed yet."),
          Q("A woman has sudden severe colicky flank pain and hematuria. Which imaging?", "Non-contrast CT", ["CT with contrast", "Cystoscopy", "Pelvic MRI"], "Sudden severe colicky flank pain with hematuria suggests a kidney stone. A non-contrast CT shows stones clearly. Contrast can hide a stone."),
          Q("A 7-year-old has cola-colored urine 2 weeks after strep throat. What is likely?", "Post-infectious glomerulonephritis", ["Bladder cancer", "Kidney stone", "BPH"], "Cola-colored urine 2 weeks after strep throat fits post-infectious glomerulonephritis. Immune complexes from the infection inflame the glomeruli. Bladder cancer, stones and BPH do not fit a child after strep.")
        ]
      }
    ]
  });
})();
