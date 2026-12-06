/* Urology Disorders: "Urologic Conditions with Pharm" (Palmer, Mon 12/7), slide by slide. Slide text:
   data/slide-text-urology-disorders.js (generated from source-material/text/urology-disorders.md). Pictures: images/uro-slides/.
   136 slides covering four syllabus lectures (Incontinence, Neurogenic Bladder, BPH, Chronic Urinary Retention), so blocks
   run in slide order and are labeled by lecture and LO. Slide notes (functional incontinence, Q-tip angle, AUS, TURP types,
   TUIP) are taught in the "why" notes. No doses or prevalence statistics are tested (no LO asks); IPSS, PVR and prostate-size
   cutoffs are, because the LOs ask for drug choice and diagnosis.
   Question ids "urology-disorders|s<slide>|<i>", "urology-disorders|<lo>|r|<i>": only append. */
(function () {
  "use strict";
  var S = SlideStudy.S, Q = SlideStudy.Q;

  SlideStudy.lecture({
    id: "urology-disorders",
    title: "Urology Disorders",
    short: "Urology",
    by: "Palmer",
    img: "images/uro-slides/slide-{nnn}.webp",
    los: [
      /* ============================================================ Incontinence: types and causes */
      {
        id: "inc-types", label: "Incontinence LO 1, 7-8", title: "Incontinence: who leaks, and the four types",
        objective: "Incontinence LO 1: Recall and recognize the risk factors and most common causes of incontinence for both males and females. LO 7: Recognize the presenting symptoms for overflow incontinence. LO 8: Recall the conditions associated with detrusor underactivity and bladder outlet obstruction causing overflow incontinence.",
        slides: [
          S(1, "Title: Urologic conditions with pharm", {
            why: "<p>One deck, four syllabus lectures: <b>incontinence</b> (slides 3-50), <b>neurogenic bladder</b> (51-61), <b>BPH</b> (62-118) and <b>chronic urinary retention</b> (119-135). The drugs (antimuscarinics, mirabegron, alpha-blockers, 5-ARIs, PDE-5 inhibitors) are taught inside each one.</p>"
          }),
          S(2, "Normal bladder anatomy", {
            pic: "<ul><li>Female and male bladder drawings, labeled: ureter, detrusor, ureteral openings, trigone, urethra, urogenital diaphragm, external urethral orifice; in the male also the prostate, prostatic, membranous and spongy (penile) urethra, bulbourethral gland, internal and external urethral sphincters.</li></ul>",
            why: "<p>The pieces that matter for continence: the <b>detrusor</b> (squeezes to empty), the <b>internal sphincter</b> at the bladder neck (smooth muscle, involuntary) and the <b>external sphincter</b> in the urogenital diaphragm (skeletal muscle, voluntary). In men the <b>prostate</b> wraps the urethra right below the bladder, which is why BPH obstructs.</p>",
            q: [
              Q("Which bladder muscle contracts to empty the bladder?", "The detrusor", ["The trigone", "The external sphincter", "The urogenital diaphragm"], "The detrusor is the smooth muscle wall that squeezes urine out."),
              Q("In a man, which gland surrounds the urethra just below the bladder?", "The prostate", ["The bulbourethral gland", "The seminal vesicle", "The epididymis"], "Its position explains why prostate growth blocks the urethra.")
            ]
          }),
          S(3, "Incontinence: definition and impact", {
            why: "<p><b>Involuntary leakage of urine.</b> Common and <b>undertreated</b>: patients stay quiet from embarrassment, not knowing treatment exists, or fear of surgery. It hurts quality of life, sexual function and health, and burdens caregivers. So <b>ask</b>.</p>",
            q: [
              Q("What is urinary incontinence?", "Involuntary leakage of urine", ["Inability to void", "Painful urination", "Waking at night to void"], "Leakage the patient didn't choose defines incontinence."),
              Q("Why is incontinence undertreated?", "Patients are embarrassed, don't know treatment exists or fear surgery", ["It is always untreatable", "It only affects children", "Providers can't diagnose it"], "Many patients never bring it up, so clinicians need to ask.")
            ]
          }),
          S(4, "Incontinence: epidemiology", {
            why: "<p>Very common in pregnancy and climbs with age. Leakage <b>worsened over time with weight gain and the transition into menopause</b>. <b>Men are half as likely to seek help</b>, and it carries a bigger emotional and social impact for them. (The percentages aren't in the LOs.)</p>",
            q: [
              Q("Which two factors were linked to worsening leakage over time in women?", "Weight gain and transition into menopause", ["Exercise and weight loss", "Caffeine cessation and smoking cessation", "Cesarean delivery and nulliparity"], "More weight and less estrogen both weaken continence."),
              Q("How do men compare with women in seeking help for incontinence?", "Men are about half as likely to seek help", ["Men seek help twice as often", "Men and women seek help equally", "Men always seek help right away"], "Men under-report incontinence, so it is easy to miss.")
            ]
          }),
          S(5, "Female risk factors", {
            why: "<p><b>Age</b>, <b>obesity</b> (about triple the odds), <b>parity</b>, <b>vaginal delivery</b> (stress type), <b>family history</b> (urgency type), possibly non-Hispanic white race, plus smoking, caffeine, constipation, diabetes, stroke, depression, GU syndrome of menopause, HRT, GU surgery, dementia and radiation.</p>",
            q: [
              Q("Which mode of delivery raises the risk of stress incontinence?", "Vaginal delivery", ["Cesarean delivery", "Water birth", "Induced labor only"], "Vaginal birth stretches the pelvic floor and urethral supports."),
              Q("A family history especially raises the risk of which type in women?", "Urgency incontinence", ["Stress incontinence", "Overflow incontinence", "Functional incontinence"], "The deck ties family history to urgency."),
              Q("Which body habitus nearly triples the odds of incontinence?", "Obesity", ["Low BMI", "Tall stature", "Short stature"], "Extra weight raises pressure on the bladder and pelvic floor.")
            ]
          }),
          S(6, "Male risk factors", {
            why: "<p>Age, obesity, <b>prostate disease</b>, UTIs, physical limitations, <b>neurologic disease</b>, constipation, depression, HTN, diabetes, sleep apnea. Two cause <b>stress</b> incontinence specifically: <b>previous prostate surgery</b> and <b>pelvic trauma</b> (both injure the sphincter).</p>",
            q: [
              Q("Which two male risk factors are tied to stress incontinence?", "Previous prostate surgery and pelvic trauma", ["Sleep apnea and hypertension", "Diabetes and depression", "UTIs and constipation"], "Both damage the urethral sphincter."),
              Q("Which sleep disorder is on the male incontinence risk list?", "Sleep apnea", ["Narcolepsy", "Insomnia only", "Restless legs only"], "The deck lists sleep apnea among male risk factors.")
            ]
          }),
          S(7, "Etiology: the main types", {
            why: "<p>Continence needs two things: <b>intact micturition physiology</b> (lower urinary tract, pelvis, nerves) and the <b>functional ability to toilet yourself</b>. Main types: <b>stress, urgency, overflow, mixed</b>. The notes add a 5th: <b>functional</b> incontinence, where the bladder works but a disability keeps the person from reaching the toilet in time.</p>",
            q: [
              Q("What two things does continence depend on?", "Intact micturition physiology and the functional ability to toilet oneself", ["A normal PSA and a normal UA", "Normal kidneys and normal ureters", "Estrogen and testosterone"], "Even a perfect bladder leaks if the person can't get to the toilet."),
              Q("What is functional incontinence?", "The bladder works but the person physically can't reach the toilet in time", ["Leakage from detrusor overactivity", "Leakage from a fistula", "Leakage only with coughing"], "The slide notes describe it as a mobility problem.")
            ]
          }),
          S(8, "Stress incontinence", {
            why: "<p>Leakage with <b>rising intra-abdominal pressure</b> (exertion, sneeze, cough, laugh) <b>without a bladder contraction</b>. Most common type in <b>younger women</b> (peak 45-49). Mechanisms: <b>urethral hypermobility</b> and <b>intrinsic sphincteric deficiency</b>; causes: childbirth, obesity, chronic cough, hormone changes. In men: poor sphincter function, and <b>prostate surgery (TURP, radical prostatectomy) is the most common cause</b>.</p>",
            q: [
              Q("What happens to the bladder during a stress leak?", "It does not contract; abdominal pressure overcomes the urethra", ["It contracts involuntarily", "It is overdistended", "It is infected"], "Stress leaks are an outlet failure, not a bladder spasm."),
              Q("Which two mechanisms cause female stress incontinence?", "Urethral hypermobility and intrinsic sphincteric deficiency", ["Detrusor overactivity and inflammation", "Detrusor underactivity and fibrosis", "Bladder stones and tumors"], "The urethra loses support or its sphincter weakens."),
              Q("What is the most common cause of stress incontinence in men?", "Prostate surgery", ["BPH", "Prostatitis", "Diabetes"], "TURP and radical prostatectomy can injure the sphincter.")
            ]
          }),
          S(9, "Urgency incontinence: mechanism", {
            why: "<p>An <b>urge immediately before or with leakage</b>: the bladder squeezes at the wrong time, no matter how full. Linked to <b>uninhibited contractions = detrusor overactivity</b>, from a defect in <b>afferent sensory signaling</b> (bladder → spinal cord/brain), central processing, and/or the detrusor itself. The mechanism is poorly understood.</p>",
            q: [
              Q("What is the hallmark of urgency incontinence?", "An urge immediately before or with the leak", ["Leakage only with coughing", "Continuous dribbling", "Leakage only when lying down"], "The patient feels a sudden need to void, then leaks."),
              Q("What detrusor problem underlies urgency incontinence?", "Detrusor overactivity (uninhibited contractions)", ["Detrusor underactivity", "Detrusor fibrosis", "Normal detrusor with a weak sphincter"], "The bladder contracts when it shouldn't."),
              Q("What do afferent neurons carry from the bladder?", "Sensory signals to the spinal cord and brain", ["Motor signals to the detrusor", "Hormones to the kidney", "Signals to the external sphincter"], "Afferent means toward the CNS, as the slide notes explain.")
            ]
          }),
          S(10, "Urgency incontinence: who and causes", {
            pic: "<ul><li>Cartoon of two people rushing to bathroom doors; drawing comparing stress (relaxed pelvic floor, increased abdominal pressure) with urge (bladder oversensitivity from infection, neurological disorders).</li></ul>",
            why: "<p><b>More common in older women.</b> Causes: <b>neurologic disorders</b>, <b>bladder inflammation</b> (such as infection), bladder abnormalities, an altered bladder microbiome, or <b>idiopathic</b>.</p>",
            q: [
              Q("Urgency incontinence is more common in which group?", "Older women", ["Younger women", "Teen boys", "Pregnant women only"], "Detrusor overactivity rises with age."),
              Q("Which cause of urgency incontinence should you rule out with a UA?", "Bladder inflammation from infection", ["Urethral hypermobility", "BPH", "Pelvic trauma"], "A UTI irritates the bladder and causes urgency.")
            ]
          }),
          S(11, "Overactive bladder", {
            why: "<p><b>OAB</b> = urgency, <b>with or without</b> incontinence, often with <b>nocturia and frequency</b>. \"Urgency incontinence\" and \"OAB with incontinence\" are used interchangeably and treated largely the same; later treatments differ, but by then a specialist is in charge.</p>",
            q: [
              Q("What defines overactive bladder?", "Urgency with or without incontinence, often with frequency and nocturia", ["Leakage only with coughing", "A high post-void residual", "Painless hematuria"], "Urgency is the core symptom of OAB."),
              Q("How is OAB with incontinence treated compared with urgency incontinence?", "Largely the same", ["With surgery only", "With antibiotics", "With a pessary"], "The deck uses the two terms interchangeably.")
            ]
          }),
          S(12, "Overflow incontinence: presentation", {
            why: "<p>From <b>impaired detrusor contractility and/or bladder outlet obstruction</b>: the bladder never empties. <b>Men</b>: classically <b>nocturnal enuresis</b> (pelvic floor relaxes at night over a very full bladder). <b>Women</b>: <b>continuous leakage or dribbling</b>. Also weak/intermittent stream, hesitancy, frequency, nocturia. A very full bladder can leak with a cough or set off small contractions, mimicking stress or urgency.</p>",
            q: [
              Q("What is the classic overflow presentation in men?", "Nocturnal enuresis", ["Leakage with sneezing", "Leakage after a sudden urge", "Painful urination"], "At night the pelvic floor relaxes over an overfull bladder."),
              Q("What is the typical overflow presentation in women?", "Continuous leakage or dribbling with incomplete emptying", ["Leakage only with exercise", "Leakage only with urgency", "No leakage at all"], "A bladder that never empties dribbles."),
              Q("How can overflow mimic stress or urgency incontinence?", "A very full bladder leaks with a cough or triggers small contractions", ["It never can", "It always causes a fever", "It relaxes the sphincter permanently"], "Overdistension imitates the other types.")
            ]
          }),
          S(13, "Overflow: detrusor underactivity", {
            why: "<p>The pump is weak: <b>age</b>, impaired urothelial sensation, smooth muscle <b>damage/fibrosis</b>, <b>low estrogen</b>, <b>peripheral neuropathy (diabetes, B12 deficiency, alcoholism)</b>, and <b>spinal cord disease</b> hitting the detrusor efferent nerves (<b>MS, spinal stenosis</b>). Leaks come <b>without warning</b>, often with <b>position changes</b>.</p>",
            q: [
              Q("Which neuropathies cause detrusor underactivity?", "Diabetes, B12 deficiency and alcoholism", ["Guillain-Barre, lupus and gout", "Carpal tunnel and sciatica", "Migraine and epilepsy"], "Peripheral neuropathy cuts the bladder's motor and sensory supply."),
              Q("Which spinal conditions cause detrusor underactivity?", "Multiple sclerosis and spinal stenosis", ["Scoliosis and kyphosis", "Whiplash and spondylosis", "Osteoporosis and Paget's"], "They damage the spinal detrusor efferent nerves."),
              Q("When do leaks from detrusor underactivity often happen?", "With no warning, often with changes in position", ["Only after a strong urge", "Only during coughing", "Only during sleep in women"], "A silently full bladder spills when the patient moves.")
            ]
          }),
          S(14, "Overflow: bladder outlet obstruction", {
            why: "<p>The pipe is squeezed, usually by <b>external compression</b>: <b>fibroids, advanced prolapse</b>, <b>overcorrection</b> of the urethra by prior pelvic floor surgery, <b>tumors, BPH, urethral stricture</b>, uterine incarceration. Clues: <b>intermittent or slow stream, hesitancy, incomplete emptying</b>; <b>women strain</b> to void.</p>",
            q: [
              Q("How do most causes of bladder outlet obstruction work?", "External compression of the urethra", ["Detrusor fibrosis", "Spinal cord damage", "Sensory loss"], "Fibroids, prolapse and the prostate squeeze the urethra."),
              Q("Which prior surgery can cause outlet obstruction in women?", "Pelvic floor surgery that overcorrected the urethra", ["Cholecystectomy", "Appendectomy", "Thyroidectomy"], "An overtight repair kinks the urethra."),
              Q("What do women with outlet obstruction often need to do to void?", "Strain", ["Lie flat", "Drink more fluid", "Stand up"], "Straining pushes urine past the blockage.")
            ]
          }),
          S(15, "Picture: types of incontinence", {
            pic: "<ul><li>Urinary incontinence in men: normal; stress (e.g. after prostate gland removed); urge (e.g. overactive bladder); overflow (blocked urethra e.g. in BPH).</li><li>Some common types: overflow (urethral blockage, bladder unable to empty properly), stress (relaxed pelvic floor, increased abdominal pressure), urge (bladder oversensitivity from infection, neurological disorders).</li></ul>",
            why: "<p>One picture per type: <b>stress</b> = pressure from above pushes urine past a weak outlet (after prostate removal); <b>urge</b> = an oversensitive bladder squeezes on its own (infection, nerves); <b>overflow</b> = a blocked urethra (BPH) or weak bladder keeps it full until it spills.</p>",
            q: [
              Q("In the picture, which male incontinence type follows prostate gland removal?", "Stress incontinence", ["Urge incontinence", "Overflow incontinence", "Functional incontinence"], "Prostatectomy weakens the sphincter."),
              Q("In the picture, which type comes from a blocked urethra in BPH?", "Overflow incontinence", ["Stress incontinence", "Urge incontinence", "Mixed incontinence"], "Obstruction keeps the bladder full until it spills.")
            ]
          }),
          S(16, "Incontinence in a nutshell", {
            why: "<p>Memorize this slide: <b>Stress</b> = leakage with ↑ abdominal pressure from <b>urethral or sphincter dysfunction</b>. <b>Urge</b> = <b>detrusor overactivity</b>. <b>Overflow</b> = <b>detrusor underactivity and/or bladder outlet obstruction</b>.</p>",
            q: [
              Q("Which structure fails in stress incontinence?", "The urethra or sphincter", ["The detrusor (too active)", "The detrusor (too weak)", "The ureter"], "Stress leaks are an outlet problem."),
              Q("Which type is due to detrusor overactivity?", "Urge incontinence", ["Stress incontinence", "Overflow incontinence", "Functional incontinence"], "The bladder squeezes when it shouldn't."),
              Q("Which type is due to detrusor underactivity and/or outlet obstruction?", "Overflow incontinence", ["Urge incontinence", "Stress incontinence", "Mixed incontinence"], "The bladder can't empty, so it overfills.")
            ]
          }),
          S(17, "Mixed incontinence", {
            pic: "<ul><li>Drawing of mixed incontinence: a bladder showing both stress (pressure from above) and urge (detrusor contraction) leakage.</li></ul>",
            why: "<p>Both <b>stress</b> and <b>urgency</b> symptoms: leaks with cough, laugh or exercise <b>and</b> after sudden urges, while sleeping, after a small drink, or when <b>touching or hearing running water</b>.</p>",
            q: [
              Q("What is mixed incontinence?", "Symptoms of both stress and urgency incontinence", ["Stress plus overflow", "Urgency plus functional", "Leakage of urine and stool"], "Mixed means stress and urgency together."),
              Q("Which trigger signals the urgency part of mixed incontinence?", "Hearing or touching running water", ["Coughing", "Lifting", "Laughing"], "Water cues trigger detrusor contractions.")
            ]
          })
        ],
        review: [
          Q("A 47-year-old mother of three leaks when she sneezes; no urge. Which type, and what fails?", "Stress: the urethra or sphincter", ["Urge: the detrusor", "Overflow: the detrusor", "Functional: mobility"], "Leaks with abdominal pressure and no urge are stress incontinence."),
          Q("A 79-year-old diabetic man with BPH wets the bed and dribbles all day. Which type?", "Overflow incontinence", ["Stress incontinence", "Urge incontinence", "Functional incontinence"], "Bedwetting with dribbling in a man with BPH is overflow."),
          Q("A 72-year-old woman leaks after a sudden urge on the way to the bathroom. Which mechanism?", "Detrusor overactivity", ["Urethral hypermobility", "Detrusor underactivity", "Outlet obstruction"], "Urgency incontinence comes from uninhibited contractions.")
        ]
      },

      /* ============================================================ Incontinence: history and meds */
      {
        id: "inc-meds", label: "Incontinence LO 3, 10", title: "Screening, history and the medications that affect the bladder",
        objective: "Incontinence LO 3: List the most common medications associated with urinary retention and urinary leakage and how those incorporate into urologic condition management. LO 10: Recognize the different medications that can impact bladder function, per the PowerPoint listed medications which are based on provided UpToDate chart, and how they impact bladder function.",
        slides: [
          S(18, "Screening questions", {
            why: "<p>Three questions: <b>Do you ever leak when you don't want to?</b> <b>When you cough, laugh or exercise?</b> (points to stress) <b>On the way to the bathroom?</b> (points to urgency).</p>",
            q: [
              Q("Which screening question points to stress incontinence?", "Do you ever leak urine when you cough, laugh, or exercise?", ["Do you ever leak urine on the way to the bathroom?", "Do you wake up at night to urinate?", "Does it burn when you urinate?"], "Leaks with exertion are stress leaks."),
              Q("Which screening question points to urgency incontinence?", "Do you ever leak urine on the way to the bathroom?", ["Do you ever leak urine when you cough?", "Do you ever leak when you laugh?", "Do you ever leak when you exercise?"], "Leaking before reaching the toilet follows an urge.")
            ]
          }),
          S(19, "History", {
            why: "<p><b>Classify the type</b>, then hunt for systemic causes: UTI, lifelong vs sudden onset, pelvic pain or hematuria without UTI, gait change or new leg weakness, neuro symptoms, advanced prolapse, bowel and sexual function. Also <b>medications</b>, prostate history, <b>alcohol and caffeine</b>, a <b>voiding diary</b>, and the impact on quality of life.</p>",
            q: [
              Q("Which history tool records the timing and volume of voids and leaks?", "A voiding diary", ["An IPSS score", "A PHQ-9", "A pain diary"], "A diary shows patterns and fluid habits."),
              Q("Which new symptoms in an incontinent patient suggest a neurologic cause?", "Gait change or new leg weakness", ["Hot flashes", "Dry eyes", "Heartburn"], "New neuro deficits point to spinal or brain disease.")
            ]
          }),
          S(20, "Drugs and the bladder: allergy, analgesic, anticholinergic", {
            why: "<p>Voiding needs the <b>detrusor to contract while the sphincter relaxes</b>; raising internal sphincter tone narrows the opening (slide notes). <b>1st-gen antihistamines</b> (diphenhydramine, hydroxyzine) ↓ contractility. <b>Decongestants</b> (pseudoephedrine, phenylephrine) ↑ sphincter tone. <b>Opioids</b> ↓ fullness sensation and ↑ sphincter tone. <b>Benzodiazepines</b> relax muscle → ↓ contractility → retention. <b>Antimuscarinics</b> ↓ contractility.</p>",
            q: [
              Q("How do decongestants like pseudoephedrine affect the bladder?", "They increase sphincter tone", ["They decrease detrusor contractility", "They increase urine production", "They decrease sphincter tone"], "Alpha stimulation tightens the bladder outlet."),
              Q("How do opioids affect bladder function?", "They decrease the sensation of fullness and increase sphincter tone", ["They increase detrusor contractility", "They cause polyuria", "They relax the sphincter"], "The patient doesn't feel full and the outlet tightens."),
              Q("How do benzodiazepines cause urinary retention?", "Their muscle-relaxant effect decreases detrusor contractility", ["They tighten the sphincter via alpha receptors", "They cause polyuria", "They block beta-3 receptors"], "A relaxed detrusor empties poorly.")
            ]
          }),
          S(21, "Drugs and the bladder: cardiology, psych, other", {
            why: "<p><b>ACE inhibitors</b> ↓ contractility (and cause cough). <b>Alpha agonists</b> ↑ sphincter tone. <b>Alpha-1 blockers</b> (tamsulosin) ↓ sphincter tone. <b>Antiarrhythmics</b> ↓ contractility. <b>Diuretics</b> ↑ urine production and contractility. <b>TCAs</b> (amitriptyline) ↓ contractility; <b>SNRIs</b> (duloxetine (Cymbalta)) ↑ sphincter tone. Others: skeletal muscle relaxants, estrogens, the beta-3 agonist.</p>",
            q: [
              Q("How does tamsulosin (Flomax) affect the bladder outlet?", "Decreases sphincter tone", ["Increases sphincter tone", "Increases detrusor contractility", "Decreases urine production"], "Alpha-1 blockade relaxes the bladder neck."),
              Q("How does duloxetine (Cymbalta) affect the bladder?", "Increases sphincter tone", ["Decreases sphincter tone", "Decreases urine production", "Increases detrusor contractility"], "SNRIs boost the urethral sphincter."),
              Q("How do diuretics affect bladder function?", "Increase urine production and contractility", ["Decrease contractility", "Increase sphincter tone", "Decrease sensation"], "More urine faster brings frequency and urgency.")
            ]
          }),
          S(22, "UpToDate chart: drugs and bladder function", {
            pic: "<ul><li>Effect of selected medicines and other agents on bladder function (UpToDate). Allergy: first-generation H1 antagonists (brompheniramine, chlorpheniramine, clemastine, cyproheptadine, dimenhydrinate, diphenhydramine, hydroxyzine) - decreased contractility via anticholinergic effect; decongestants (pseudoephedrine, phenylephrine) - increased urethral sphincter tone.</li><li>Analgesic and sedative: benzodiazepines (chlordiazepoxide, clonazepam, temazepam, triazolam) - impaired micturition via muscle relaxant effect; opioids (codeine, meperidine, morphine, oxycodone) - decreased sensation of fullness and increased urethral sphincter tone.</li><li>Anticholinergic: antimuscarinics (darifenacin, fesoterodine, oxybutynin, solifenacin, tolterodine, trospium), spasmolytics (dicyclomine, hyoscyamine, glycopyrrolate, methscopolamine, propantheline, scopolamine) and antiparkinson anticholinergics (benztropine, trihexyphenidyl) - decreased contractility via anticholinergic effect.</li><li>Cardiology: ACE inhibitors (enalapril, lisinopril, ramipril) - decreased contractility, chronic coughing; alpha agonists (midodrine, phenylephrine, vasopressors) - increased urethral sphincter tone; alpha-1 blockers (alfuzosin, doxazosin, prazosin, silodosin, tamsulosin, terazosin) - decreased urethral sphincter tone; antiarrhythmic (disopyramide, flecainide) - decreased contractility via local anesthetic effect on bladder mucosa or anticholinergic effect; diuretics - increased urine production, contractility, or rate of emptying.</li><li>Psychotropic: SNRIs (duloxetine, reboxetine) - increased urethral sphincter tone; tricyclic antidepressants (amitriptyline, clomipramine, desipramine, doxepin, imipramine, nortriptyline) - decreased contractility via anticholinergic effect; antipsychotics (first-generation chlorpromazine, fluphenazine, methotrimeprazine; second-generation clozapine, olanzapine, risperidone) - mixed effects.</li><li>Other: skeletal muscle relaxants (orphenadrine, tizanidine, cyclobenzaprine, baclofen, methocarbamol) - decreased contractility via anticholinergic effect; estrogens (oral, hormone replacement therapy) - increased urinary incontinence; beta-3 agonist (mirabegron) - decreased contractility via beta-3 adrenergic effect; alcohol - decreased contractility; caffeine - increased contractility or rate of emptying.</li></ul>",
            why: "<p>LO 10 asks for this chart. Sort by mechanism: <b>↓ contractility</b> (antihistamines, benzos, antimuscarinics, spasmolytics, antiparkinson anticholinergics, ACE inhibitors, antiarrhythmics, TCAs, muscle relaxants, mirabegron, alcohol), <b>↑ sphincter tone</b> (decongestants, opioids, alpha agonists, SNRIs), <b>↓ sphincter tone</b> (alpha-1 blockers), <b>↑ urine/contractions</b> (diuretics, caffeine), <b>↑ incontinence</b> (oral estrogens).</p>",
            q: [
              Q("According to the chart, how do oral estrogens (HRT) affect continence?", "They increase urinary incontinence", ["They cause retention", "They cure stress incontinence", "They have no effect"], "Oral hormone therapy was linked to more leakage."),
              Q("How do antiarrhythmics like disopyramide affect the bladder?", "Decrease contractility", ["Increase sphincter tone", "Decrease sphincter tone", "Increase urine output"], "They have local anesthetic or anticholinergic effects on the bladder."),
              Q("How does caffeine affect the bladder?", "Increases contractility or rate of emptying", ["Decreases contractility", "Increases sphincter tone", "Has no effect"], "Caffeine makes the bladder busier."),
              Q("Which antiparkinson drugs on the chart decrease bladder contractility?", "Benztropine and trihexyphenidyl", ["Levodopa and carbidopa", "Pramipexole and ropinirole", "Selegiline and rasagiline"], "They are anticholinergic.")
            ]
          })
        ],
        review: [
          Q("A 75-year-old man with BPH takes diphenhydramine to sleep and pseudoephedrine for a cold, then can't void. Which two mechanisms add up?", "Weaker detrusor plus a tighter sphincter", ["Polyuria plus a relaxed sphincter", "Detrusor overactivity plus polyuria", "Sphincter relaxation plus sensory loss"], "The antihistamine weakens the pump and the decongestant tightens the outlet."),
          Q("Which drug on the chart LOWERS sphincter tone?", "An alpha-1 blocker such as terazosin (Hytrin)", ["Pseudoephedrine (Sudafed)", "Duloxetine (Cymbalta)", "Oxycodone"], "Alpha-1 blockade relaxes the outlet."),
          Q("A woman with stress leaks starts lisinopril and develops a cough. Why do her leaks worsen?", "The cough raises abdominal pressure", ["Lisinopril tightens the sphincter", "Lisinopril causes polyuria", "Lisinopril causes overflow"], "ACE-inhibitor cough triggers stress leaks.")
        ]
      },

      /* ============================================================ Incontinence: exam, work-up, referral */
      {
        id: "inc-workup", label: "Incontinence LO 2, 4-5", title: "Exam, pelvic exam, work-up and when to refer",
        objective: "Incontinence LO 2: Recognize the requirements and proper times to complete a pelvic exam on a female with incontinence. LO 4: Indicate an understanding of the reasons to refer an incontinent patient to a specialist. LO 5: Recognize the clinical manifestations and physical exam findings of incontinence and formulate a workup, diagnosis and treatment plan when given a clinical vignette.",
        slides: [
          S(23, "Physical exam: men", {
            why: "<p>Focus on <b>GU, abdominal and neuro</b> exams in both sexes. In men: uncircumcised → <b>phimosis, hypospadias, balanitis</b>; scrotal skin (infection, sebaceous cysts); palpate scrotal contents for <b>masses</b>; check for <b>inguinal hernia</b>; <b>DRE</b> for <b>sphincter tone</b>, the prostate, rectal masses and <b>fecal impaction</b>.</p>",
            q: [
              Q("Which three exam systems get special focus in incontinence?", "GU, abdominal and neurologic", ["Cardiac, pulmonary and skin", "HEENT, thyroid and lymph", "Musculoskeletal, skin and eyes"], "These systems contain the causes of leakage."),
              Q("What does the DRE assess in a man with incontinence?", "Sphincter tone, prostate, rectal masses and fecal impaction", ["Testicular size", "Cremasteric reflex", "Inguinal nodes only"], "Tone hints at nerve damage and impaction can cause overflow."),
              Q("What should be checked in an uncircumcised man with incontinence?", "Phimosis, hypospadias and balanitis", ["Varicocele", "Hydrocele", "Gynecomastia"], "Foreskin problems can affect voiding.")
            ]
          }),
          S(24, "Physical exam: women and the pelvic exam", {
            why: "<p>Not every woman needs a <b>pelvic exam before behavioral or medical therapy</b>: skip it if you can tell <b>stress from urgency</b> and there is <b>no systemic or pelvic pathology</b>. Do it for <b>atypical symptoms, diagnostic uncertainty or failed initial treatment</b>, looking at <b>pelvic floor integrity, vaginal atrophy, pelvic masses and prolapse beyond the hymen</b>. A detailed neuro exam only with <b>sudden or new neuro symptoms</b>.</p>",
            q: [
              Q("When can a woman with incontinence start therapy without a pelvic exam?", "When stress vs urgency is clear and there's no evidence of pelvic pathology", ["Never", "Only after age 70", "Only if she has never been pregnant"], "Typical, uncomplicated symptoms can be treated first."),
              Q("Which three situations call for a pelvic exam in incontinence?", "Atypical symptoms, diagnostic uncertainty, failure of initial treatment", ["Age over 40, obesity, smoking", "Any leakage at all", "Only after a hysterectomy"], "These are the deck's triggers."),
              Q("Which prolapse finding on pelvic exam matters?", "Prolapse beyond the hymen", ["Any prolapse above the cervix", "A normal vaginal vault", "A retroverted uterus"], "Advanced prolapse changes the diagnosis and referral."),
              Q("When does a woman with incontinence need a detailed neurologic exam?", "Sudden or new-onset neurologic symptoms", ["At every visit", "Only if she is diabetic", "Never"], "Neuro symptoms suggest a neurogenic bladder.")
            ]
          }),
          S(25, "Work-up: labs", {
            pic: "<ul><li>Table: patient urine dipstick results (glucose, protein, ketones, nitrite, leukocytes negative; specific gravity 1.015; pH 7.5; blood trace; clear yellow; urobilinogen 1).</li></ul>",
            why: "<p><b>Urinalysis for everyone</b>; <b>culture</b> if the screen suggests UTI or hematuria. Renal function is <b>not routine</b>: only if retention with <b>hydronephrosis</b> is a concern or it hasn't been checked recently. <b>Cytology</b> for bladder cancer concern or risk factors. <b>PSA</b> for men.</p>",
            q: [
              Q("Which lab test should every incontinent patient have?", "Urinalysis", ["Serum creatinine", "Urine cytology", "Urodynamics"], "A UA screens for infection, blood and glucose."),
              Q("When is renal function checked in an incontinence work-up?", "If retention with hydronephrosis is a concern or it hasn't been checked recently", ["Always", "Never", "Only in women"], "Kidneys matter only when back-pressure is possible."),
              Q("Which urine test is added for bladder cancer risk?", "Urine cytology", ["Urine sodium", "Urine osmolality", "Urine eosinophils"], "Cytology looks for malignant urothelial cells.")
            ]
          }),
          S(26, "Work-up: bladder stress test and PVR", {
            why: "<p><b>Bladder stress test</b> confirms stress incontinence: standing, comfortably full bladder, <b>cough or Valsalva</b>, watch the urethra for leakage. <b>Post-void residual (PVR)</b> = urine left after voiding; <b>not required in women</b>, but helpful if the diagnosis is unclear, initial therapy fails, or retention/overflow is suspected.</p>",
            q: [
              Q("Which bedside test confirms stress incontinence?", "Bladder stress test", ["Post-void residual", "Q-tip test", "Uroflowmetry"], "Leakage seen with a cough confirms stress leaks."),
              Q("How is a bladder stress test done?", "Standing with a comfortably full bladder, cough or Valsalva while watching the urethra", ["Supine after emptying the bladder", "Under anesthesia with a cystoscope", "By timing the urine stream"], "Raised pressure on a full bladder reproduces the leak."),
              Q("When is a PVR helpful in a woman with incontinence?", "Unclear diagnosis, failed initial therapy, or suspected retention/overflow", ["Always before any treatment", "Never", "Only if she is pregnant"], "PVR isn't required in women but helps in these cases.")
            ]
          }),
          S(27, "Specialist tests", {
            why: "<p>Usually ordered by the specialist: <b>urodynamics</b> (not routine at first; measures nerve and muscle function, pressures and flow), <b>cystoscopy</b> (urologist), <b>Q-tip test</b> for urethral mobility (notes: an angle <b>over 30°</b> with strain = <b>hypermobility</b>), and <b>urine flow rate</b> only for men with moderate-severe voiding symptoms.</p>",
            q: [
              Q("Is urodynamic testing routine in the initial incontinence evaluation?", "No", ["Yes, for everyone", "Yes, for all women", "Yes, for all men over 50"], "Urodynamics is a specialist test for selected cases."),
              Q("What Q-tip angle with strain indicates urethral hypermobility?", "More than 30 degrees", ["More than 5 degrees", "Exactly 90 degrees", "Less than 10 degrees"], "The slide notes give the 30-degree cutoff."),
              Q("Who gets a urine flow rate test?", "Men with moderate to severe voiding symptoms", ["All women", "Everyone with stress leaks", "Children only"], "Flow rate is only considered in that group.")
            ]
          }),
          S(28, "Early referral: men", {
            why: "<p>Refer men with <b>complicated</b> incontinence: prior <b>pelvic radiation or surgery</b>, <b>pelvic pain without infection</b>, severe resistant incontinence, severe LUTS, <b>recurrent urologic infections</b>, <b>neurologic disease</b>, <b>abnormal prostate exam</b>, <b>hematuria without infection (x2-3)</b>, <b>elevated PSA</b>.</p>",
            q: [
              Q("Which PSA finding means early referral of an incontinent man?", "Elevated PSA", ["A PSA of 1.0", "A stable normal PSA", "No PSA on file"], "Elevated PSA raises cancer concern."),
              Q("Which pain finding in a man with incontinence means referral?", "Pelvic pain without infection", ["Pain only during a treated UTI", "Knee pain", "Headache"], "Unexplained pelvic pain suggests complicated disease.")
            ]
          }),
          S(29, "Early referral: women (1)", {
            why: "<p>Refer women with <b>pelvic or abdominal pain without UTI</b>; <b>recurrent culture-proven UTIs</b> (3 or more a year, or 2 or more in 6 months); <b>hematuria</b> with malignancy risk factors and no UTI (x2-3); <b>lifelong incontinence</b>, suspected <b>vesicovaginal fistula</b> or <b>urethral diverticula</b>; abnormal exam (<b>pelvic mass, prolapse beyond the hymen</b>) or new neuro findings.</p>",
            q: [
              Q("What counts as recurrent UTIs for referral of an incontinent woman?", "3 or more a year, or 2 or more in 6 months, culture proven", ["1 a year", "2 in a lifetime", "Any 1 with fever"], "That is the deck's threshold."),
              Q("Which structural problem means referral of an incontinent woman?", "Suspected vesicovaginal fistula or urethral diverticula", ["Mild urgency only", "Stress leaks with sneezing only", "Nocturia once nightly"], "Structural lesions need surgical evaluation.")
            ]
          }),
          S(30, "Early referral: women (2)", {
            why: "<p>Also refer for <b>diagnostic uncertainty</b>, prior <b>pelvic reconstructive surgery or radiation</b>, a <b>persistently elevated PVR</b> after treating possible causes (medications, stool impaction), and <b>suspected overflow</b>, especially with <b>neurologic disease or diabetes</b>.</p>",
            q: [
              Q("When is an elevated PVR a reason to refer an incontinent woman?", "When it persists after treating causes like medications or stool impaction", ["After a single mildly high reading", "Never", "Only if it is under 50 mL"], "Retention that persists after fixing reversible causes needs a specialist."),
              Q("Suspected overflow is especially a referral reason with which conditions?", "Neurologic conditions or diabetes", ["Hypertension or asthma", "GERD or migraine", "Hypothyroidism or anemia"], "Both can damage bladder nerves.")
            ]
          })
        ],
        review: [
          Q("A 49-year-old with clear stress leaks, normal UA and no red flags asks if she needs a pelvic exam before Kegels. Answer?", "No, she can start conservative therapy", ["Yes, plus urodynamics", "Yes, plus cystoscopy", "Yes, plus CT"], "Typical stress symptoms without pathology can be treated first."),
          Q("A 63-year-old woman with incontinence has a pelvic mass on exam. Plan?", "Refer to a specialist", ["Start oxybutynin", "Kegels only", "Recheck in a year"], "An abnormal pelvic exam is an early-referral reason."),
          Q("A 70-year-old man with incontinence had prostate radiation 2 years ago. Plan?", "Early urology referral", ["Pessary", "Mirabegron and recheck in a year", "Bladder training only"], "Prior pelvic radiation makes it complicated incontinence.")
        ]
      },

      /* ============================================================ Incontinence: treatment and stress procedures */
      {
        id: "inc-stress", label: "Incontinence LO 5", title: "Nonpharmacologic treatment and stress incontinence treatment",
        objective: "Incontinence LO 5: Recognize the clinical manifestations and physical exam findings of incontinence and be able to formulate a workup (labs/imaging), diagnosis, and treatment plan when given a clinical vignette. This includes knowledge of when to refer.",
        slides: [
          S(31, "Nonpharmacologic therapies", {
            why: "<p>\"I don't want a medication\": <b>weight loss</b>; cut excess fluids and natural diuretics; <b>bladder training</b> (timed voiding, set intervals, controlling urgency: <b>helps urgency in women</b>); biofeedback; <b>pelvic floor exercises</b> (Kegels, PT, weighted cones, electrical stimulation); modify <b>medications</b>; treat <b>constipation</b>; stop smoking; <b>topical estrogen</b> in menopausal women; pads.</p>",
            q: [
              Q("Which nonpharmacologic therapy is especially helpful for women with urgency incontinence?", "Bladder training", ["Pessary", "Weight cones only", "Indwelling catheter"], "Timed voiding and urge control retrain the detrusor."),
              Q("Which hormone treatment is part of nonpharmacologic incontinence care in menopausal women?", "Topical (vaginal) estrogen", ["Oral estrogen", "Testosterone injections", "Oral progesterone"], "Topical estrogen restores atrophic tissue; oral estrogen worsens leakage."),
              Q("Why treat constipation in an incontinent patient?", "Stool in the rectum worsens bladder function and can cause overflow", ["It lowers PSA", "It treats stress leaks directly", "It prevents prostate cancer"], "Impaction presses on the bladder and urethra.")
            ]
          }),
          S(32, "Kegel exercises", {
            pic: "<ul><li>Illustrated Kegel sequence lying down with knees bent: tense the pelvic floor, squeeze both areas and lift, hold the squeeze 5 seconds, relax 5 seconds, repeat; drawing of the pelvic floor muscles (levator ani: pubococcygeus, iliococcygeus).</li></ul>",
            why: "<p>Kegels help <b>both stress and urgency</b>, <b>especially stress</b>. Regimen: <b>3 sets of 8-12 contractions held 8-10 seconds, 3 times a day</b>, every day for <b>at least 15-20 weeks</b>. A strong pelvic floor gives the urethra a <b>backboard</b> to compress against and <b>reflexively inhibits detrusor contractions</b>.</p>",
            q: [
              Q("Kegel exercises help most for which type?", "Stress incontinence", ["Overflow incontinence", "Functional incontinence", "Fistula leakage"], "They strengthen urethral support."),
              Q("How do Kegels help urgency incontinence?", "They reflexively inhibit detrusor contractions", ["They block M3 receptors", "They relax the sphincter", "They increase bladder capacity by stretching"], "Contracting the pelvic floor quiets the detrusor."),
              Q("How long should a patient keep doing Kegels before judging the result?", "At least 15-20 weeks", ["3 days", "2 weeks", "1 year minimum before any benefit"], "Muscle strengthening takes months.")
            ]
          }),
          S(33, "Pessaries", {
            pic: "<ul><li>Pictures of several ring and support pessaries and one placed in the vagina supporting the bladder neck.</li></ul>",
            why: "<p>The <b>pessary</b> is the <b>most common support device</b> for women with <b>stress</b> incontinence, with or without pelvic floor exercises. It is used even more for prolapse (women's health). About half are still satisfied at a year.</p>",
            q: [
              Q("What is the most common support device for women with stress incontinence?", "A pessary", ["An artificial urinary sphincter", "A condom catheter", "A suprapubic catheter"], "A pessary supports the bladder neck."),
              Q("A pessary is used more commonly for which other problem?", "Pelvic organ prolapse", ["Overactive bladder", "Interstitial cystitis", "Urethral stricture"], "It holds prolapsed organs in place.")
            ]
          }),
          S(34, "Picture: prolapse types", {
            pic: "<ul><li>Normal anatomy (uterus, bladder, urethra, vagina, cervix, rectum) and three prolapse types: bladder prolapse (cystocele), back passage prolapse (rectocele), womb/uterine prolapse.</li></ul>",
            why: "<p>A <b>cystocele</b> (bladder drops into the vagina), <b>rectocele</b> (rectum bulges into the vagina) and <b>uterine prolapse</b>. Advanced prolapse can <b>kink the urethra</b> and cause <b>retention and overflow</b>, which is why prolapse beyond the hymen means referral.</p>",
            q: [
              Q("What is a cystocele?", "The bladder prolapsing into the vagina", ["The rectum bulging into the vagina", "The uterus dropping into the vagina", "A urethral diverticulum"], "Cysto refers to the bladder."),
              Q("How can advanced prolapse cause overflow incontinence?", "It kinks the urethra and obstructs emptying", ["It makes the detrusor overactive", "It relaxes the sphincter", "It causes polyuria"], "Prolapse is a cause of outlet obstruction.")
            ]
          }),
          S(35, "Stress incontinence: drugs", {
            why: "<p><b>No drug is FDA approved</b> for stress incontinence. <b>Duloxetine (Cymbalta)</b> (raises sphincter tone) isn't routine because of side effects: consider it in a woman with <b>depression and some stress incontinence</b>. <b>Alpha-adrenergic agonists</b> are <b>no longer recommended</b> (little help, many side effects).</p>",
            q: [
              Q("How many drugs are FDA approved for stress incontinence?", "None", ["One: duloxetine", "Two: oxybutynin and mirabegron", "Three"], "Drug options for stress leaks are off label."),
              Q("Which patient is the best candidate for duloxetine (Cymbalta) for stress incontinence?", "A woman with depression and some stress incontinence", ["Any woman with urgency", "A man with BPH", "A woman with overflow"], "One drug treats both problems."),
              Q("Why are alpha-adrenergic agonists no longer recommended for stress incontinence?", "They help only mildly and have many adverse effects", ["They cause retention in every patient", "They are too expensive", "They are only for men"], "The risk outweighs the small benefit.")
            ]
          }),
          S(36, "Stress incontinence procedures: men", {
            why: "<p><b>Transurethral bulking agents</b>: mild leaks, poor surgical candidates or those avoiding surgery; injections thicken the urethral wall, last about a year, need repeating. <b>Perineal sling</b>: mild-moderate leaks or <b>limited manual dexterity</b>; synthetic mesh compresses the urethra. <b>Artificial urinary sphincter</b>: <b>severe leaks or prior pelvic radiation</b>; three silicone parts: <b>cuff, balloon reservoir, pump</b>.</p>",
            q: [
              Q("Which male stress incontinence option suits severe leakage or prior pelvic radiation?", "Artificial urinary sphincter", ["Perineal sling", "Bulking agent", "Kegels alone"], "The AUS works where tissue is damaged or leaks are severe."),
              Q("Which male option suits a man with limited manual dexterity?", "Perineal sling", ["Artificial urinary sphincter", "Self-catheterization", "Condom catheter alone"], "A sling has no pump to squeeze."),
              Q("What are the three parts of an artificial urinary sphincter?", "Cuff, balloon reservoir and pump", ["Stent, balloon and valve", "Sling, anchor and mesh", "Catheter, bag and valve"], "The pump moves fluid out of the cuff so the urethra opens."),
              Q("Which male option suits mild leaks in a man who wants to avoid surgery?", "Transurethral bulking agent", ["Artificial urinary sphincter", "Radical prostatectomy", "Open prostatectomy"], "Bulking is an injection, not an operation.")
            ]
          }),
          S(37, "Picture: artificial sphincter and perineal sling", {
            pic: "<ul><li>Drawing of an artificial urinary sphincter with its cuff around the urethra, a balloon in the abdomen and a pump in the scrotum; drawing of a perineal sling under the urethra fixed to the pubic bone.</li></ul>",
            why: "<p>Notes: squeezing the <b>scrotal pump</b> moves fluid from the urethral cuff to the balloon, so the <b>cuff opens for about 3 minutes</b> to urinate, then <b>closes automatically</b>. The <b>perineal sling</b> compresses the urethra with one perineal incision, fixed to the pelvic bone, with virtually no risk of bladder injury.</p>",
            q: [
              Q("Where is the pump of an artificial urinary sphincter?", "In the scrotum", ["In the abdomen", "In the thigh", "In the bladder"], "The man squeezes it to open the cuff."),
              Q("What happens to the AUS cuff after it opens to void?", "It closes automatically after about 3 minutes", ["It stays open until squeezed again", "It must be closed by a doctor", "It deflates permanently"], "Automatic closure restores continence.")
            ]
          }),
          S(38, "Stress incontinence surgery: women", {
            why: "<p>Surgical evaluation if initial treatment and/or pessary don't help enough, or she wants <b>faster, definitive</b> treatment and accepts the risks. <b>Delay until childbearing is complete.</b> <b>Mid-urethral sling</b> (minimally invasive) beats conservative therapy. <b>Bladder neck sling</b>: only if MUS is contraindicated or failed (falling out of favor). <b>Bulking agents</b>: can't tolerate or wants to defer surgery, or recurrent leaks after a prior procedure.</p>",
            q: [
              Q("Which surgery is the standard minimally invasive option for female stress incontinence?", "Mid-urethral sling", ["Bladder neck sling", "Artificial urinary sphincter", "Augmentation cystoplasty"], "It has higher success than conservative care."),
              Q("When is a bladder neck sling used in women?", "When a mid-urethral sling is contraindicated or failed", ["As first-line surgery", "For urgency incontinence", "For overflow incontinence"], "It is a backup and falling out of favor."),
              Q("Why delay stress incontinence surgery in some women?", "Childbearing should be complete first", ["It works better after age 70", "Pessaries must be used for 10 years first", "Insurance rules"], "Later deliveries can undo the repair.")
            ]
          }),
          S(39, "Picture: TVT, TOT and bulking", {
            pic: "<ul><li>Pelvis drawings of a retropubic mid-urethral sling (TVT) and a transobturator sling (TOT), mesh under the urethra; drawing of a bulking agent injected around the urethra beside the sphincter.</li></ul>",
            why: "<p>Notes: the <b>hammock theory</b>: the pubocervical fascia is a hammock that gives the proximal urethra a <b>backboard</b> to compress against when abdominal pressure rises. The <b>tension-free vaginal tape (TVT)</b> rebuilds that support at the <b>mid-urethra</b>. Bulking agents bulk up the urethral walls.</p>",
            q: [
              Q("What theory explains how a mid-urethral sling works?", "The hammock theory: support gives the urethra a backboard to compress against", ["The gate theory of pain", "The two-hit theory", "The Starling hypothesis"], "Rebuilding the hammock restores continence with straining."),
              Q("What are the two mid-urethral sling routes shown?", "Retropubic (TVT) and transobturator (TOT)", ["Suprapubic and perineal", "Laparoscopic and robotic only", "Abdominal and inguinal"], "Both place mesh under the mid-urethra.")
            ]
          })
        ],
        review: [
          Q("A 44-year-old with stress incontinence failed Kegels and a pessary, has finished having children and wants a durable fix. Best option?", "Mid-urethral sling", ["Bladder neck sling first", "Duloxetine for life", "Indwelling catheter"], "The mid-urethral sling is the surgery of choice."),
          Q("A 70-year-old man with severe post-prostatectomy leakage had pelvic radiation. Best device?", "Artificial urinary sphincter", ["Perineal sling", "Pessary", "Condom catheter only"], "AUS suits severe leaks and radiated tissue."),
          Q("A woman with stress leaks and major depression declines surgery. Which drug could help both?", "Duloxetine (Cymbalta)", ["Oxybutynin (Ditropan)", "Pseudoephedrine (Sudafed)", "Mirabegron (Myrbetriq)"], "Duloxetine raises sphincter tone and treats depression.")
        ]
      },

      /* ============================================================ Incontinence: urgency treatment and drugs */
      {
        id: "inc-urge", label: "Incontinence LO 6", title: "Urgency incontinence treatment: antimuscarinics and mirabegron",
        objective: "Incontinence LO 6: Recognize the method of action, adverse effects, and contraindications for anti-muscarinic and Mirabegron and be able to distinguish the differences between various anti-muscarinic effects.",
        slides: [
          S(40, "Urgency incontinence: the treatment ladder", {
            why: "<p><b>First line</b>: behavioral (bladder training, pelvic floor training, fluid management). <b>Second line</b>: oral <b>antimuscarinics or beta-3 agonists</b>, the mainstay of drug therapy; try other formulations (ER, patch, gel) and switch if one fails. <b>Third line = refer</b>: <b>intradetrusor Botox</b> (patient must be willing to self-cath), <b>peripheral tibial nerve stimulation</b>, <b>sacral neuromodulation</b>. <b>Last resort</b>: indwelling catheter.</p>",
            q: [
              Q("What is first-line treatment for urgency incontinence?", "Behavioral therapy", ["Antimuscarinics", "Botox", "Sacral neuromodulation"], "Bladder training and fluid changes come first."),
              Q("What is second-line treatment for urgency incontinence?", "Oral antimuscarinics or beta-3 agonists", ["Mid-urethral sling", "Duloxetine", "Indwelling catheter"], "These are the mainstay of drug therapy."),
              Q("Why must a patient getting intradetrusor Botox be willing to self-catheterize?", "Botox can weaken the bladder enough to cause retention", ["Botox causes polyuria", "Botox requires daily bladder washes", "Botox causes stress incontinence"], "A paralyzed detrusor may not empty."),
              Q("What is the last-resort option for urgency incontinence?", "Indwelling catheter", ["Bladder training", "Mirabegron", "Tibial nerve stimulation"], "A catheter is used only when all else fails.")
            ]
          }),
          S(41, "Antimuscarinics for OAB: names and forms", {
            pic: "<table class=\"ss-table\"><tr><td>Drug</td><td>Brand name</td><td>Available generic?</td><td>Dosage forms</td></tr><tr><td>Oxybutynin</td><td>Ditropan</td><td>Yes</td><td>Oral/XR, gel, transdermal</td></tr><tr><td>Tolterodine</td><td>Detrol</td><td>Yes</td><td>Oral/XR</td></tr><tr><td>Trospium</td><td>Sanctura</td><td>Yes</td><td>Oral/XR</td></tr><tr><td>Fesoterodine</td><td>Toviaz</td><td>No</td><td>Oral/XR</td></tr><tr><td>Darifenacin</td><td>Enablex</td><td>Yes</td><td>Oral/XR</td></tr><tr><td>Solifenacin</td><td>Vesicare</td><td>No</td><td>Oral</td></tr></table><p>XR = extended release (Wells, Pharmacotherapy 9/E, 2014).</p>",
            why: "<p>Learn brand ⇄ generic both ways: <b>oxybutynin = Ditropan</b> (the only one with a <b>gel and patch</b>), <b>tolterodine = Detrol</b>, <b>trospium = Sanctura</b>, <b>fesoterodine = Toviaz</b>, <b>darifenacin = Enablex</b>, <b>solifenacin = Vesicare</b>. (The generic column is from 2014.)</p>",
            q: [
              Q("Which antimuscarinic comes as an oral tablet, a gel and a transdermal patch?", "Oxybutynin (Ditropan)", ["Solifenacin (Vesicare)", "Trospium (Sanctura)", "Darifenacin (Enablex)"], "Oxybutynin has the most formulations."),
              Q("What is the generic name of Toviaz?", "Fesoterodine", ["Tolterodine", "Trospium", "Darifenacin"], "Toviaz = fesoterodine."),
              Q("What is the generic name of Sanctura?", "Trospium", ["Solifenacin", "Oxybutynin", "Fesoterodine"], "Sanctura = trospium."),
              Q("What is the generic name of Enablex?", "Darifenacin", ["Tolterodine", "Fesoterodine", "Solifenacin"], "Enablex = darifenacin.")
            ]
          }),
          S(42, "Antimuscarinics: mechanism and side effects", {
            why: "<p><b>MOA</b>: block ACh at <b>M3</b> → <b>detrusor relaxes</b> and the <b>internal urethral sphincter contracts</b>. <b>Adverse effects</b> = the anticholinergic toxidrome: <b>mad as a hatter</b> (altered mental status), <b>blind as a bat</b> (mydriasis), <b>red as a beet</b> (flushing), <b>hot as a hare</b> (dry skin), <b>dry as a bone</b> (dry mouth).</p>",
            q: [
              Q("Which receptor do bladder antimuscarinics block?", "M3 muscarinic receptors", ["Beta-3 receptors", "Alpha-1 receptors", "Nicotinic receptors"], "M3 drives detrusor contraction."),
              Q("What do antimuscarinics do to the internal urethral sphincter?", "Cause it to contract", ["Cause it to relax", "Paralyze it", "Nothing"], "Blocking M3 lets the sphincter tighten."),
              Q("Which side effect matches 'blind as a bat'?", "Mydriasis", ["Dry mouth", "Flushing", "Confusion"], "Pupils dilate and focus is lost.")
            ]
          }),
          S(43, "Picture: bladder receptors", {
            pic: "<ul><li>Diagram: pelvic nerve (parasympathetic, involuntary) releases ACh onto M3 receptors on the detrusor (+ constriction). Hypogastric nerve (sympathetic, involuntary) releases NA onto beta-2/3 receptors on the detrusor (- relaxation) and onto alpha-1 receptors (+) at the internal sphincter and prostate; M3 receptors (-) at the internal sphincter. Pudendal nerve (voluntary) releases ACh onto nicotinic receptors (+) on the external sphincter (skeletal muscle).</li></ul>",
            why: "<p>The map for every bladder drug: <b>M3</b> on the detrusor = squeeze (block it → antimuscarinics); <b>beta-3</b> on the detrusor = relax (stimulate it → mirabegron); <b>alpha-1</b> at the bladder neck and prostate = tighten (block it → tamsulosin); <b>nicotinic</b> on the external sphincter = voluntary hold (pudendal nerve). <b>Parasympathetic = pee; sympathetic = store.</b></p>",
            q: [
              Q("Which nerve carries parasympathetic signals that make the detrusor contract?", "Pelvic nerve", ["Pudendal nerve", "Hypogastric nerve", "Obturator nerve"], "Pelvic parasympathetics release ACh onto M3."),
              Q("Which receptor on the detrusor relaxes it when stimulated by norepinephrine?", "Beta-2/3", ["Alpha-1", "M3", "Nicotinic"], "Beta-3 stimulation is how mirabegron works."),
              Q("Which nerve and receptor control the external sphincter?", "Pudendal nerve, nicotinic receptors", ["Pelvic nerve, M3 receptors", "Hypogastric nerve, beta-3 receptors", "Vagus nerve, alpha-2 receptors"], "The external sphincter is voluntary skeletal muscle.")
            ]
          }),
          S(44, "Oxybutynin side effects and antimuscarinic contraindications", {
            why: "<p><b>Oral oxybutynin</b>: <b>dry mouth</b> leads, then dizziness, drowsiness, constipation, nausea. <b>Transdermal</b>: <b>application-site itching</b>, much less dry mouth; the patch is <b>OTC</b> (Oxytrol). <b>Contraindications</b>: <b>uncontrolled tachyarrhythmias, myasthenia gravis, gastric retention, narrow-angle glaucoma</b>. Long-term potent antimuscarinics ↑ <b>dementia and Alzheimer's</b> risk.</p>",
            q: [
              Q("Which oxybutynin form causes much less dry mouth?", "Transdermal patch", ["Immediate-release tablet", "Extended-release tablet", "Liquid"], "Skin delivery avoids first-pass metabolites."),
              Q("Which four conditions contraindicate antimuscarinics?", "Uncontrolled tachyarrhythmias, myasthenia gravis, gastric retention, narrow-angle glaucoma", ["Hypertension, diabetes, asthma, gout", "Hypothyroidism, anemia, CKD stage 2, GERD", "Migraine, eczema, acne, obesity"], "Anticholinergic effects worsen each of these."),
              Q("What long-term risk comes with potent antimuscarinics?", "Dementia and Alzheimer's disease", ["Bladder cancer", "Kidney stones", "Osteoporosis"], "Chronic anticholinergic load is linked to cognitive decline."),
              Q("Which oxybutynin product can be bought over the counter?", "Oxytrol patch", ["Ditropan XL", "Oxybutynin gel", "Oxybutynin syrup"], "The deck marks the patch as OTC.")
            ]
          }),
          S(45, "Antimuscarinic differences: QT, liver and kidney", {
            why: "<p><b>Solifenacin (Vesicare) and tolterodine (Detrol)</b> modestly <b>prolong the QT</b>. Several need dose changes: <b>hepatic</b> (darifenacin, fesoterodine, solifenacin, tolterodine: lower dose in moderate, avoid in severe) and <b>renal</b> (fesoterodine, solifenacin, tolterodine, <b>trospium</b>: lower dose, some avoided in severe). Watch side effects when other <b>strong anticholinergics</b> are on board.</p>",
            q: [
              Q("Which two antimuscarinics modestly prolong QT?", "Solifenacin (Vesicare) and tolterodine (Detrol)", ["Oxybutynin and trospium", "Darifenacin and fesoterodine", "Trospium and darifenacin"], "These two carry the QT caution."),
              Q("Which antimuscarinic is listed only under renal (not hepatic) adjustment?", "Trospium (Sanctura)", ["Darifenacin (Enablex)", "Oxybutynin (Ditropan)", "Mirabegron (Myrbetriq)"], "Trospium is cleared by the kidney (standard teaching)."),
              Q("Why monitor a patient on an antimuscarinic who takes other anticholinergic drugs?", "Side effects add up", ["They cancel each other out", "Blood pressure falls", "Potassium rises"], "Anticholinergic burden is cumulative.")
            ]
          }),
          S(46, "Mirabegron (Myrbetriq) and follow-up", {
            why: "<p><b>Beta-3 agonist</b> → <b>detrusor relaxation</b>. Daily tablet, no generic (per the deck). Adverse effect: <b>hypertension</b>. Follow up in <b>4-6 weeks</b> and <b>check for urinary retention</b>. Full effect takes <b>4-12 weeks</b>: don't declare failure early. Real failure or side effects → try another antimuscarinic or beta-3; <b>combination</b> is also an option.</p>",
            q: [
              Q("What is mirabegron's mechanism?", "Beta-3 agonist that relaxes the detrusor", ["M3 antagonist", "Alpha-1 antagonist", "Cholinergic agonist"], "Beta-3 stimulation relaxes the bladder during storage."),
              Q("What is mirabegron's key adverse effect?", "Hypertension", ["Dry mouth", "Hypotension", "QT prolongation"], "Beta stimulation can raise blood pressure."),
              Q("When should an OAB patient on a new drug be followed up, and what is checked?", "4-6 weeks, checking for urinary retention", ["1 year, checking PSA", "1 week, checking potassium", "Only if symptoms worsen"], "Early follow-up catches retention."),
              Q("How long can OAB drugs take to reach full effect?", "4-12 weeks", ["1-2 days", "6-12 months", "2 years"], "Don't call it a failure too soon.")
            ]
          }),
          S(47, "Picture: where the drugs act", {
            pic: "<ul><li>The same receptor diagram as slide 43 (pelvic nerve ACh → M3 on the detrusor; hypogastric NA → beta-2/3 on the detrusor and alpha-1 at the internal sphincter and prostate; pudendal ACh → nicotinic on the external sphincter), shown here with the urgency incontinence drugs.</li></ul>",
            why: "<p>Two ways to quiet an overactive detrusor: <b>block M3</b> (antimuscarinics: take away the squeeze signal) or <b>stimulate beta-3</b> (mirabegron: add a relax signal). Mirabegron skips the anticholinergic side effects, which makes it the better pick for glaucoma, dementia risk or constipation (standard teaching).</p>",
            q: [
              Q("What are the two drug strategies for an overactive detrusor?", "Block M3 or stimulate beta-3", ["Block alpha-1 or block 5-alpha reductase", "Stimulate M3 or block beta-3", "Block nicotinic or stimulate alpha-1"], "Remove the squeeze signal or add a relax signal."),
              Q("Why might mirabegron be chosen over an antimuscarinic in an older patient with memory problems?", "It has no anticholinergic effects", ["It is cheaper", "It works faster", "It lowers blood pressure"], "Antimuscarinics are linked to cognitive decline.")
            ]
          }),
          S(48, "Procedures for refractory urgency", {
            why: "<p>When behavioral therapy and drugs fail: <b>electrical stimulation</b> (percutaneous <b>tibial nerve</b> stimulation, <b>sacral neuromodulation</b>), <b>Botox</b> injections via cystoscopy, <b>augmentation cystoplasty</b>, urinary diversion, suprapubic catheter. <b>REFER.</b></p>",
            q: [
              Q("Which nerve is stimulated percutaneously for refractory urgency incontinence?", "The tibial nerve", ["The femoral nerve", "The ulnar nerve", "The pudendal nerve via the skin of the penis"], "Tibial nerve stimulation modulates sacral bladder reflexes."),
              Q("How is Botox delivered for urgency incontinence?", "Injected into the detrusor via cystoscopy", ["Injected into the thigh muscle", "Taken by mouth", "Applied as a patch"], "Intradetrusor injection weakens overactive muscle.")
            ]
          })
        ],
        review: [
          Q("A 74-year-old with OAB has narrow-angle glaucoma. Which drug?", "Mirabegron (Myrbetriq)", ["Oxybutynin (Ditropan)", "Tolterodine (Detrol)", "Solifenacin (Vesicare)"], "Antimuscarinics are contraindicated in narrow-angle glaucoma."),
          Q("A woman on oxybutynin tablets quits because of dry mouth. Best switch within the same drug?", "Oxybutynin transdermal patch", ["Higher-dose tablets", "Oxybutynin with pseudoephedrine", "No treatment"], "The patch causes much less dry mouth."),
          Q("A 66-year-old with OAB and poorly controlled hypertension. Which drug should be avoided?", "Mirabegron (Myrbetriq)", ["Trospium (Sanctura)", "Oxybutynin patch", "Fesoterodine (Toviaz)"], "Mirabegron can raise blood pressure.")
        ]
      },

      /* ============================================================ Incontinence: overflow and mixed treatment */
      {
        id: "inc-overflow", label: "Incontinence LO 7-9", title: "Treating overflow and mixed incontinence",
        objective: "Incontinence LO 7: Recognize the presenting symptoms for overflow incontinence and be able to order proper workup. LO 8: Recall the conditions associated with detrusor underactivity and bladder outlet obstruction causing overflow incontinence. LO 9: Given a clinical vignette, identify mixed incontinence and how best to treat the dominant symptoms.",
        slides: [
          S(49, "Overflow incontinence: treatment", {
            why: "<p><b>Outlet obstruction</b> → refer to find and treat the obstruction. <b>Detrusor underactivity</b> → treatment is limited: fix <b>reversible causes</b> (medications, constipation), then refer; <b>sacral nerve stimulation</b> (idiopathic or neurogenic) and <b>clean intermittent catheterization</b> are options. <b>Chronic retention</b> (for example after spinal cord injury) is usually managed by a specialist with CIC.</p>",
            q: [
              Q("What is the treatment approach to overflow from bladder outlet obstruction?", "Refer to a specialist to find and treat the obstruction", ["Start oxybutynin", "Kegels only", "Duloxetine"], "The blockage itself must be fixed."),
              Q("What should be addressed first in overflow from detrusor underactivity?", "Reversible causes such as medications and constipation", ["Nothing, it is untreatable", "Start mirabegron", "Mid-urethral sling"], "Removing a cause may restore emptying."),
              Q("Which catheter strategy is an option for detrusor underactivity?", "Clean intermittent catheterization", ["Condom catheter only", "Nephrostomy", "Ureteral stent"], "Regular drainage prevents overfilling.")
            ]
          }),
          S(50, "Mixed incontinence: treatment", {
            why: "<p>Start with <b>lifestyle changes, pelvic floor exercises and bladder training</b>. For drugs, treat the <b>dominant</b> part: <b>urgency-dominant → like urgency</b>; <b>stress-dominant → like stress</b>. If drugs fail, a <b>mid-urethral sling</b> is still possible, but <b>success rates are lower</b>.</p>",
            q: [
              Q("How is urgency-dominant mixed incontinence treated with drugs?", "Like urgency incontinence", ["Like overflow", "With surgery only", "With antibiotics"], "Target the dominant symptom."),
              Q("What happens to sling success rates in mixed incontinence?", "They tend to be lower", ["They are higher than in pure stress", "They are identical", "Slings are never allowed"], "The urgency component can persist after surgery.")
            ]
          })
        ],
        review: [
          Q("A 77-year-old woman with overflow from detrusor underactivity is on amitriptyline and is constipated. First steps?", "Stop or change the anticholinergic and treat constipation, then refer", ["Start oxybutynin", "Mid-urethral sling", "Start mirabegron"], "Fix reversible causes before referral."),
          Q("A 56-year-old leaks with coughing and also with urges; coughing leaks bother her most. Drug-free first plan?", "Pelvic floor exercises, bladder training and lifestyle changes", ["Antimuscarinic first", "Indwelling catheter", "Bladder neck sling first"], "Conservative therapy treats both parts first."),
          Q("A man with overflow from BPH obstruction. What does the deck advise?", "Refer to treat the obstruction", ["Start oxybutynin", "Kegels", "Duloxetine"], "Obstruction needs specialist treatment.")
        ]
      }
,

      /* ============================================================ Neurogenic bladder */
      {
        id: "nb", label: "Neurogenic bladder LO 1", title: "Neurogenic bladder: types, symptoms, work-up, first-line treatment",
        objective: "Neurogenic Bladder: Recognize the types and symptoms of neurogenic bladder, the indicated workup, and the first-line treatment of neurogenic bladder.",
        slides: [
          S(51, "Section: Neurogenic bladder", {
            why: "<p>The bladder itself is fine; its <b>wiring</b> is not. Everything here follows from whether the damage makes the detrusor <b>too active (spastic)</b> or <b>too quiet (flaccid)</b>.</p>"
          }),
          S(52, "Neurogenic bladder: definition and types", {
            why: "<p>Bladder dysfunction from <b>neurologic disorders</b>: <b>spinal cord or CNS</b> abnormalities, <b>trauma</b>, or <b>pelvic surgery</b> sequelae. <b>Flaccid</b> = <b>high volume, low pressure, minimal contractions</b>. <b>Spastic</b> = <b>normal/low volume, high pressure, involuntary contractions</b>. Notes: the brain gets fullness input through afferents and decides whether voiding is socially acceptable.</p>",
            q: [
              Q("Which neurogenic bladder type is high volume, low pressure, with minimal contractions?", "Flaccid", ["Spastic", "Overactive", "Normal"], "A flaccid bladder fills and won't squeeze."),
              Q("Which neurogenic bladder type is normal or low volume, high pressure, with involuntary contractions?", "Spastic", ["Flaccid", "Atonic", "Hypotonic"], "A spastic bladder squeezes on its own."),
              Q("Which three categories of cause produce neurogenic bladder?", "Spinal cord or CNS disease, trauma, pelvic surgery sequelae", ["BPH, fibroids, prolapse", "UTI, stones, tumors", "Caffeine, alcohol, diuretics"], "All three damage bladder innervation.")
            ]
          }),
          S(53, "Neurogenic bladder: history", {
            why: "<p>Ask about the <b>neurologic disorder</b>, prior GU conditions, <b>surgeries</b>, voiding history, urinary complaints and <b>medications</b>.</p>",
            q: [
              Q("Which history item is unique to the neurogenic bladder interview?", "The underlying neurologic disorder", ["Number of sexual partners", "Family history of BPH", "Diet history only"], "The neuro diagnosis explains the bladder pattern.")
            ]
          }),
          S(54, "Neurogenic bladder: symptoms", {
            why: "<p><b>Recurrent UTIs</b>, <b>leakage</b>, <b>overactive bladder</b>, <b>frequency</b>, <b>retention</b>, <b>underactive bladder</b>, and <b>loss of the feeling that the bladder is full</b>. Over- and underactive symptoms can both appear.</p>",
            q: [
              Q("Which sensory symptom is typical of neurogenic bladder?", "Loss of the feeling that the bladder is full", ["Burning with urination", "Flank pain", "Testicular pain"], "Damaged afferents stop reporting fullness."),
              Q("Why are recurrent UTIs common in neurogenic bladder?", "Retained urine and catheters let bacteria grow", ["The prostate is infected", "Antibodies are low", "The urethra is too short"], "Poor emptying leaves stagnant urine (standard teaching).")
            ]
          }),
          S(55, "Spinal cord injury patterns", {
            why: "<p>Not required in detail. <b>Detrusor hyperactivity</b> → reflex emptying → smaller bladder over time. <b>Sphincter hyperactivity</b> → incomplete emptying. <b>Detrusor sphincter dyssynergia</b>: contraction against a <b>closed sphincter</b> → high pressure and <b>vesicoureteral reflux</b>. <b>Flaccidity</b>: lower motor neuron injury (<b>cauda equina, conus medullaris</b>) or acute <b>spinal shock</b> → chronic retention with overflow.</p>",
            q: [
              Q("What is detrusor sphincter dyssynergia?", "The bladder contracts against a closed sphincter", ["The sphincter is always open", "The bladder never contracts", "The prostate blocks the urethra"], "Uncoordinated contraction raises pressure."),
              Q("Which injuries produce a flaccid bladder?", "Cauda equina or conus medullaris injury, or acute spinal shock", ["Frontal lobe stroke", "Cervical disc bulge without cord injury", "Peripheral facial palsy"], "Lower motor neuron damage removes the voiding reflex."),
              Q("What can detrusor sphincter dyssynergia lead to?", "High bladder pressures and vesicoureteral reflux", ["Stress incontinence", "Polyuria", "Prostate enlargement"], "Pressure pushes urine back up to the kidneys.")
            ]
          }),
          S(56, "Neurogenic bladder: physical exam", {
            why: "<p><b>GU/pelvic exam</b> plus a <b>neurologic exam</b>: mental status, reflexes, strength, sensation, spinal levels, cognition, coordination. Spinal cord injury: extent of injury, <b>rectal sensation</b>, <b>rectal tone</b>, and the <b>bulbocavernosus reflex</b>.</p>",
            q: [
              Q("Which reflex is tested in spinal cord injury patients with neurogenic bladder?", "Bulbocavernosus reflex", ["Cremasteric reflex", "Babinski only", "Corneal reflex"], "It tests the sacral reflex arc."),
              Q("Which rectal findings are checked in spinal cord injury?", "Rectal sensation and rectal tone", ["Prostate size only", "Hemorrhoids", "Stool guaiac only"], "They show sacral nerve function.")
            ]
          }),
          S(57, "Neurogenic bladder: work-up", {
            why: "<p><b>Neuro work-up</b> depends on the cause: if new, start it or <b>refer to neurology</b>. <b>Bladder work-up</b>: <b>UA and culture</b>, <b>urine cytology</b>, <b>kidney function (creatinine, BUN)</b>, <b>post-void residual</b> and <b>cystoscopy</b>. A urologist may add <b>urodynamics</b>.</p>",
            q: [
              Q("Which labs are part of the bladder work-up for neurogenic bladder?", "UA, urine culture, urine cytology, creatinine and BUN", ["PSA and testosterone", "TSH and cortisol", "Lipids and A1c only"], "They screen for infection, cancer and kidney damage."),
              Q("Which two tests assess emptying and the bladder lining in neurogenic bladder?", "Post-void residual and cystoscopy", ["Bladder stress test and Q-tip", "Uroflow and PSA", "CT and MRI only"], "PVR shows retention; cystoscopy shows the bladder."),
              Q("What do you do for new-onset neurogenic bladder symptoms without a known cause?", "Start a neuro work-up or refer to neurology", ["Nothing", "Start oxybutynin only", "Order a PSA only"], "The cause has to be found.")
            ]
          }),
          S(58, "Neurogenic bladder: first-line treatment", {
            why: "<p><b>Absorbent products</b> and <b>catheters</b>: <b>indwelling Foley</b> = the <b>mainstay</b> for bladder dysfunction; <b>suprapubic</b> = spinal cord injury with a malfunctioning bladder; <b>intermittent</b> = preferred in <b>younger patients</b> who are physically and mentally able to self-cath.</p>",
            q: [
              Q("Which catheter does the deck call the mainstay of bladder dysfunction treatment?", "Indwelling Foley", ["Condom catheter", "Ureteral stent", "Nephrostomy tube"], "The deck lists the indwelling Foley as the mainstay."),
              Q("Which catheter is preferred for younger, capable patients?", "Intermittent self-catheterization", ["Indwelling Foley", "Suprapubic catheter", "Nephrostomy"], "Self-cath avoids a permanent catheter."),
              Q("Which catheter suits spinal cord injury with a malfunctioning bladder?", "Suprapubic", ["Condom", "Ureteral", "Intermittent only"], "It is a long-term option for SCI.")
            ]
          }),
          S(59, "Neurogenic bladder: surgical care", {
            why: "<p>Depends on whether the problem behaves like <b>stress</b> or <b>urge</b> incontinence: periurethral <b>bulking</b>, <b>slings</b>, <b>artificial urinary sphincter</b> (stress-like), <b>sacral neuromodulation</b>, <b>Botox</b>, <b>bladder augmentation</b> (urge-like).</p>",
            q: [
              Q("What decides which surgery a neurogenic bladder gets?", "Whether it behaves like stress or urge incontinence", ["The patient's age only", "The PSA", "The serum sodium"], "Outlet procedures fix stress-like leaks; bladder procedures fix urge-like leaks."),
              Q("Which surgery enlarges a small, high-pressure bladder?", "Bladder augmentation", ["Mid-urethral sling", "Periurethral bulking", "Artificial sphincter"], "Augmentation adds capacity and lowers pressure.")
            ]
          }),
          S(60, "Neurogenic bladder: medications", {
            why: "<p><b>Anticholinergics</b> ↓ bladder tone and contractions → less frequency and leakage. <b>Alpha-adrenergic agonists</b> ↑ storage when the sphincter is pathologically relaxed. <b>Cholinergics (bethanechol (Urecholine))</b> help a <b>hypotonic</b> bladder empty. <b>Alpha-blockers</b> relax the sphincter, lowering pressures. <b>TCAs</b> off label (notes: raise NE and serotonin, plus anticholinergic and muscle-relaxant effects).</p>",
            q: [
              Q("Which drug helps a hypotonic neurogenic bladder empty?", "Bethanechol (Urecholine)", ["Oxybutynin (Ditropan)", "Pseudoephedrine (Sudafed)", "Mirabegron (Myrbetriq)"], "A cholinergic agonist stimulates the detrusor."),
              Q("Which drug class increases storage when the sphincter is pathologically relaxed?", "Alpha-adrenergic agonists", ["Alpha-blockers", "Cholinergics", "Diuretics"], "Alpha stimulation tightens the outlet."),
              Q("Why are alpha-blockers used in some neurogenic bladders?", "They relax the sphincter and lower bladder pressure during contraction", ["They make the detrusor stronger", "They reduce urine production", "They treat infection"], "Lower outlet resistance protects the kidneys."),
              Q("Which antidepressant class is used off label for bladder dysfunction?", "Tricyclic antidepressants", ["SSRIs", "MAO inhibitors", "Lithium"], "TCAs have anticholinergic and muscle-relaxant effects on the bladder.")
            ]
          }),
          S(61, "Picture: receptor map for neurogenic bladder drugs", {
            pic: "<ul><li>The bladder receptor diagram again: pelvic nerve ACh → M3 (+) on the detrusor; hypogastric NA → beta-2/3 (-) on the detrusor and alpha-1 (+) at the internal sphincter and prostate; pudendal ACh → nicotinic (+) on the external sphincter.</li></ul>",
            why: "<p>Put each neurogenic bladder drug on the map: <b>anticholinergic</b> blocks M3 (calms a spastic bladder); <b>bethanechol</b> stimulates M3 (wakes a flaccid bladder); <b>alpha agonist</b> tightens alpha-1 at the outlet (stores more); <b>alpha-blocker</b> loosens it (empties at lower pressure).</p>",
            q: [
              Q("Which receptor does bethanechol stimulate?", "Muscarinic (M3) receptors on the detrusor", ["Alpha-1 receptors", "Beta-3 receptors", "Nicotinic receptors"], "It mimics acetylcholine to make the detrusor contract."),
              Q("A spastic neurogenic bladder needs which receptor blocked?", "M3", ["Beta-3", "Alpha-2", "Nicotinic"], "Blocking M3 quiets involuntary contractions.")
            ]
          })
        ],
        review: [
          Q("A 30-year-old with a cauda equina injury has a large, low-pressure bladder and dribbles. Type and best drainage if he can self-cath?", "Flaccid bladder; clean intermittent self-catheterization", ["Spastic bladder; oxybutynin", "Flaccid bladder; alpha agonist alone", "Spastic bladder; indwelling Foley only"], "Lower motor neuron injury makes a flaccid bladder, and capable young patients self-cath."),
          Q("A 45-year-old with MS has small frequent voids and reflex leaks. Which drug?", "An anticholinergic such as oxybutynin (Ditropan)", ["Bethanechol (Urecholine)", "Alpha agonist", "Finasteride (Proscar)"], "Anticholinergics suppress involuntary contractions."),
          Q("Which tests make up the neurogenic bladder bladder work-up?", "UA, culture, cytology, BUN/creatinine, PVR, cystoscopy", ["PSA, testosterone, LH", "Bladder stress test and Q-tip only", "Chest X-ray and ECG"], "These are the deck's bladder evaluation.")
        ]
      },

      /* ============================================================ BPH: anatomy, risk, pathophysiology */
      {
        id: "bph-patho", label: "BPH LO 1-2", title: "BPH: prostate anatomy, risk factors and pathogenesis",
        objective: "BPH LO 1: Describe the pathophysiology and recall the essential factors for the development of BPH. LO 2: Recall the risk factors that increase and decrease the risk of developing BPH.",
        slides: [
          S(62, "Section: Benign prostatic hyperplasia", {
            why: "<p>BPH = the prostate's <b>transitional zone</b> grows (mostly <b>stroma</b>) and squeezes the urethra. The drugs follow the tissue: relax the <b>stroma</b> (alpha-blockers) or shrink the <b>gland</b> (5-ARIs).</p>"
          }),
          S(63, "Normal prostate anatomy and physiology", {
            pic: "<ul><li>Drawing of the prostate below the bladder surrounding the urethra, with the seminal vesicles and rectum behind it.</li></ul>",
            why: "<p>The prostate sits <b>just below the bladder and surrounds the urethra</b>. Two jobs: <b>secrete and propel ejaculate fluid</b>, and <b>protect secretions with antibacterial effects</b> (protein, enzymes, zinc and other minerals) that nourish and protect sperm.</p>",
            q: [
              Q("What are the two major functions of the prostate?", "Secrete and propel ejaculate fluid, and protect secretions with antibacterial effects", ["Produce sperm and testosterone", "Store urine and make renin", "Make LH and FSH"], "Prostatic fluid carries and protects sperm."),
              Q("Which mineral in prostatic fluid contributes to its antibacterial effect?", "Zinc", ["Iron", "Calcium", "Iodine"], "The deck lists zinc among the protective components.")
            ]
          }),
          S(64, "Three prostate tissues and their drug targets", {
            why: "<p><b>Epithelial</b>: makes secretions, growth driven by testosterone and DHT; targeted by <b>5-ARIs</b> and alpha-1 blockers. <b>Stroma</b>: fibrous smooth muscle <b>full of alpha-1 receptors</b>; NE → contraction → poor emptying; targeted by <b>alpha-1 blockers</b>. <b>Capsule</b>: thin connective tissue; targeted by alpha-1 blockers. In BPH <b>stroma : epithelium ≈ 5 : 1</b>.</p>",
            q: [
              Q("Which prostate tissue is full of alpha-1 receptors?", "Stroma", ["Epithelium", "Seminal vesicles", "Urethral mucosa"], "Stromal smooth muscle contracts to norepinephrine."),
              Q("Which tissue's growth is driven by testosterone and DHT and targeted by 5-ARIs?", "Epithelial tissue", ["Capsule only", "Stroma only", "Urethral lining"], "Blocking DHT slows epithelial growth."),
              Q("What is the stromal to epithelial ratio in BPH?", "About 5:1", ["About 1:5", "About 1:1", "About 1:10"], "BPH is mostly stroma."),
              Q("What does norepinephrine do to the prostatic stroma?", "Contracts it, which decreases bladder emptying", ["Relaxes it", "Shrinks it", "Has no effect"], "Alpha-1 stimulation squeezes the urethra.")
            ]
          }),
          S(65, "BPH epidemiology", {
            why: "<p>A normal young adult prostate weighs about <b>20 g</b>; it usually grows after <b>50</b>, and BPH becomes more common with every decade (autopsy data). Age is the dominant risk factor. (Exact prevalence numbers aren't in the LOs.)</p>",
            q: [
              Q("About how much does a normal young adult prostate weigh?", "20 g", ["5 g", "60 g", "100 g"], "A normal gland is walnut sized, about 20 g."),
              Q("After about what age does the prostate usually start to grow?", "50", ["20", "30", "80"], "Growth usually begins after 50.")
            ]
          }),
          S(66, "Nonmodifiable risk factors", {
            why: "<p><b>Race</b>: Black men have larger prostates and more moderate-severe LUTS; <b>Asian men are less likely</b> to have BPH. <b>Family history</b>: ↑ BPH with family history of <b>bladder cancer</b>; <b>no association</b> with family history of <b>prostate cancer</b>. <b>Genetics</b>: earlier-onset BPH in families with BPH. <b>Prostatitis</b> ↑ BPH risk.</p>",
            q: [
              Q("Which race is less likely to have BPH?", "Asian men", ["Black men", "White men", "Hispanic men"], "The deck lists Asian men as lowest risk."),
              Q("Which family history is associated with BPH?", "Bladder cancer", ["Prostate cancer", "Lung cancer", "Pancreatic cancer"], "Family bladder cancer is linked to BPH; prostate cancer is not."),
              Q("Which prostate condition raises BPH risk?", "Prostatitis", ["Prostate abscess drained in childhood", "Hydrocele", "Varicocele"], "A population study linked prostatitis to BPH.")
            ]
          }),
          S(67, "Modifiable risk factors", {
            why: "<p>↑ risk: <b>obesity, metabolic syndrome, impaired fasting glucose, diabetes</b> (faster growth, bigger glands), <b>coffee/caffeine</b>, <b>alcohol</b> (also interferes with BPH drugs), <b>high PSA</b>, <b>beta blockers</b>, <b>heavy smoking</b>. ↓ risk: <b>exercise</b>.</p>",
            q: [
              Q("Which modifiable factor lowers BPH risk?", "Exercise", ["Caffeine", "Beta blockers", "Heavy smoking"], "Exercise is protective."),
              Q("Which medication class is linked to increased BPH risk?", "Beta blockers", ["Alpha blockers", "ACE inhibitors", "Statins"], "The deck lists beta blockers with smoking and high PSA."),
              Q("What extra problem does alcohol cause in BPH?", "It can interfere with BPH medications", ["It shrinks the prostate", "It cures LUTS", "It lowers PSA by half"], "Alcohol both raises risk and interferes with treatment.")
            ]
          }),
          S(68, "Conditions that make LUTS worse", {
            why: "<p><b>Cardiovascular risk factors</b>: alpha-adrenergic fibers drive both HTN and BPH symptoms; heart disease and HTN mean worse LUTS. <b>Heart failure</b>: <b>BNP</b> and edema raise urine output, especially <b>at night</b>. <b>Neurologic conditions</b> worsen and confuse the picture. <b>Diabetes</b>: ↓ sensation, ↓ contractility, incomplete emptying, plus glucose <b>osmotic diuresis</b>.</p>",
            q: [
              Q("Why does heart failure worsen nocturia in BPH?", "BNP and mobilized edema raise urine output at night", ["It enlarges the prostate", "It blocks alpha receptors", "It causes stricture"], "Fluid returns to the circulation when lying down."),
              Q("Name two ways diabetes worsens LUTS.", "Weaker bladder sensation and contractility, and osmotic diuresis", ["Prostate cancer and stricture", "Stress leaks and prolapse", "Hypercalcemia and stones only"], "It harms the bladder and makes more urine."),
              Q("What links hypertension and BPH symptoms?", "Alpha-adrenergic activity drives both", ["Both are caused by beta-3 receptors", "Both are caused by low DHT", "There is no link"], "Autonomic overactivity is involved in LUTS.")
            ]
          }),
          S(69, "BPH histology: the transitional zone", {
            pic: "<ul><li>Normal and enlarged prostate drawings compressing the urethra; sagittal and coronal zone diagrams: central zone (CZ), transition zone (TZ) around the urethra, peripheral zone (PZ) toward the rectum, anterior fibromuscular stroma (AFS), ejaculatory duct.</li></ul>",
            why: "<p><b>BPH develops primarily in the transitional zone</b>, the cuff right around the urethra, so even modest growth narrows it. The peripheral zone lies against the rectum (where cancer usually starts and DRE can feel it, standard teaching).</p>",
            q: [
              Q("In which prostate zone does BPH mainly develop?", "Transitional zone", ["Peripheral zone", "Central zone", "Anterior fibromuscular stroma"], "The transitional zone surrounds the urethra."),
              Q("Why does transitional zone growth cause urinary symptoms?", "That zone wraps around the urethra", ["It touches the ureters", "It is next to the kidney", "It produces urine"], "Growth there squeezes the urethra.")
            ]
          }),
          S(70, "BPH histology and pathophysiology", {
            why: "<p>Normal: glandular epithelium in ducts, wrapped by <b>sympathetically innervated fibromuscular stroma</b>. BPH nodules are <b>mostly stroma</b>. Sequence: <b>nodules enlarge → normal tissue compressed → duct lumens blur → thick smooth-muscle capsule forms → the gland partially obstructs the urethra</b>.</p>",
            q: [
              Q("What are BPH nodules made of mostly?", "Stromal components", ["Malignant epithelium", "Fat", "Calcium"], "BPH is a stromal overgrowth."),
              Q("What is the end result of the BPH nodule sequence?", "Partial obstruction of the urethra", ["Ureteral stones", "Prostate cancer", "Bladder cancer"], "Enlarging nodules and a thick capsule narrow the urethra."),
              Q("What innervates the prostatic stroma?", "The sympathetic nervous system", ["The parasympathetic pelvic nerve only", "The pudendal nerve", "The vagus nerve"], "Sympathetic NE acts on stromal alpha-1 receptors.")
            ]
          }),
          S(71, "BPH pathogenesis: hormones, age and Leydig cells", {
            why: "<p>Testosterone, <b>DHT</b> and estrogen play a role but are <b>not sufficient</b>. <b>Age and Leydig cells are essential</b>. <b>DHT increases cell proliferation</b>; <b>5-alpha reductase converts testosterone to DHT</b>.</p>",
            q: [
              Q("Which two things are essential for BPH to develop?", "Age and Leydig cells", ["Estrogen and smoking", "Diabetes and obesity", "Prostatitis and caffeine"], "No aging testes, no BPH."),
              Q("Which enzyme converts testosterone to DHT?", "5-alpha reductase", ["Aromatase", "21-hydroxylase", "Carbonic anhydrase"], "Blocking it is how finasteride works."),
              Q("What does DHT do in the prostate?", "Increases cell proliferation", ["Causes apoptosis", "Relaxes smooth muscle", "Lowers PSA"], "DHT drives growth.")
            ]
          }),
          S(72, "Picture: BPH pathogenesis pathway", {
            pic: "<ul><li>Testosterone enters stromal cells, where 5-alpha reductase type 2 converts it to DHT; DHT binds the androgen receptor in the nucleus and makes growth factors. In epithelial cells, testosterone and DHT also bind the androgen receptor and make growth factors. DHT is also produced peripherally by type 1 and type 2 5-alpha reductase.</li></ul>",
            why: "<p>The <b>stromal cell</b> makes DHT with <b>type 2</b> 5-alpha reductase; DHT drives <b>growth factors</b> in stroma and epithelium. Peripheral DHT comes from types 1 and 2. That's why <b>finasteride</b> (type 2 only) and <b>dutasteride</b> (types 1 and 2) both shrink the prostate.</p>",
            q: [
              Q("Which 5-alpha reductase type works in the prostatic stromal cell?", "Type 2", ["Type 1 only", "Type 3", "None"], "Finasteride targets this type 2 enzyme."),
              Q("What does DHT binding to the androgen receptor produce?", "Growth factors", ["PSA only", "Estrogen", "Renin"], "Growth factors drive prostatic hyperplasia.")
            ]
          })
        ],
        review: [
          Q("Why does an alpha-blocker help BPH within days while finasteride takes months?", "BPH is mostly smooth-muscle stroma that relaxes right away; shrinking the gland takes months", ["Finasteride is absorbed slowly", "Alpha-blockers shrink the gland faster", "Finasteride only works at night"], "Relaxation is immediate; shrinkage is slow."),
          Q("A 60-year-old exercises daily, has no diabetes, and drinks no coffee or alcohol. Which BPH risk factor can't he change?", "His age", ["His exercise", "His caffeine intake", "His alcohol intake"], "Age is nonmodifiable."),
          Q("A man's father had prostate cancer. Does that raise his BPH risk?", "No, there is no association", ["Yes, strongly", "Only if he is Asian", "Only after 80"], "Only family bladder cancer is linked to BPH.")
        ]
      },

      /* ============================================================ BPH: presentation, exam, work-up */
      {
        id: "bph-dx", label: "BPH LO 3", title: "BPH: symptoms, IPSS, exam, work-up and differential",
        objective: "BPH LO 3: Recognize the clinical manifestations and physical exam findings of BPH, and formulate a workup (labs/imaging), diagnosis, and treatment plan when given a clinical vignette.",
        slides: [
          S(73, "Asymptomatic BPH", {
            why: "<p>BPH is a <b>histologic</b> diagnosis that grows more common with age, and <b>some men have no symptoms at all</b>. The <b>correlation between symptoms and prostate size is poor</b>.</p>",
            q: [
              Q("How well does prostate size match BPH symptoms?", "Poorly", ["Exactly", "Only on ultrasound", "Only in young men"], "Large glands can be silent and small ones troublesome."),
              Q("Can a man have BPH without symptoms?", "Yes, many are completely asymptomatic", ["No, never", "Only before age 40", "Only with prostate cancer"], "BPH is histologic and may cause no LUTS.")
            ]
          }),
          S(74, "LUTS: storage vs voiding", {
            why: "<p><b>Storage (irritative)</b>: daytime frequency, <b>nocturia</b>, <b>urgency</b>, incontinence. <b>Voiding (obstructive)</b>: <b>slow</b> stream, splitting/spraying, <b>intermittent</b> stream, <b>hesitancy</b>, <b>straining</b>, <b>terminal dribbling</b>. Notes: telling them apart guides testing and treatment.</p>",
            q: [
              Q("Which LUTS are storage (irritative)?", "Frequency, nocturia, urgency, incontinence", ["Hesitancy, straining, weak stream", "Spraying and terminal dribbling", "Intermittency and straining"], "Storage symptoms come from the filling phase."),
              Q("Which LUTS are voiding (obstructive)?", "Slow stream, hesitancy, straining, terminal dribbling", ["Frequency, urgency, nocturia", "Dysuria and fever", "Flank pain"], "Voiding symptoms come from pushing past obstruction."),
              Q("Why distinguish storage from voiding symptoms?", "It guides testing and treatment", ["It predicts PSA", "It decides the prostate size", "It isn't useful"], "Irritative symptoms may need an anticholinergic, obstructive ones an alpha-blocker.")
            ]
          }),
          S(75, "International Prostate Symptom Score (IPSS)", {
            pic: "<ul><li>AUA symptom score / IPSS: 7 questions about the past month, each scored 0 (not at all) to 5 (almost always): incomplete emptying, urinating again within 2 hours (frequency), stopping and starting (intermittency), difficulty postponing (urgency), weak stream, pushing or straining, and nocturia (0 to 5 or more times).</li><li>Total: 0-7 mild, 8-19 moderate, 20-35 severe.</li><li>Quality of life due to urinary symptoms: delighted (0) to terrible (6).</li></ul>",
            why: "<p>Know the cutoffs: <b>0-7 mild, 8-19 moderate, 20-35 severe</b>. They drive treatment: alpha-blocker for mild-moderate, <b>combination for 20 or more</b>, and <b>referral over 20</b>.</p>",
            q: [
              Q("What IPSS total is mild?", "0-7", ["8-19", "20-35", "36-40"], "0-7 is mild."),
              Q("What IPSS total is moderate?", "8-19", ["0-7", "20-35", "5-10"], "8-19 is moderate."),
              Q("What IPSS total is severe?", "20-35", ["8-19", "0-7", "15-20"], "20 and up is severe."),
              Q("How many symptom questions does the IPSS have?", "7", ["3", "10", "20"], "Seven questions scored 0-5 make a 35-point scale.")
            ]
          }),
          S(76, "Atypical presentation, progression, complications", {
            why: "<p><b>Hematuria</b> (micro or gross) can occur in BPH, <b>but still work it up</b>: older men also get prostate and <b>bladder cancer</b>. LUTS prevalence rises with age and varies over time. <b>Untreated BPH</b> → <b>acute urinary retention, recurrent UTIs, hydronephrosis, renal failure</b>.</p>",
            q: [
              Q("A man with known BPH has hematuria. What should you do?", "Work it up anyway", ["Blame BPH and stop", "Start finasteride only", "Ignore it"], "BPH shouldn't stop the hematuria evaluation."),
              Q("Which complications can untreated BPH cause?", "Acute retention, recurrent UTIs, hydronephrosis, renal failure", ["Testicular atrophy and gynecomastia", "Stress incontinence only", "Prostate cancer"], "Obstruction backs up into the bladder and kidneys.")
            ]
          }),
          S(77, "BPH history", {
            why: "<p>Ask about <b>urethral trauma, infection or instrumentation</b> (stricture), <b>gross hematuria</b>, <b>neurologic disease</b>, <b>smoking</b>, and drugs that <b>weaken the detrusor (anticholinergics)</b> or <b>raise outflow resistance (sympathomimetics</b>, notes: epinephrine, pseudoephedrine). Nocturia or polyuria → a <b>voiding record</b> of frequency and volume.</p>",
            q: [
              Q("Which drug group raises outflow resistance in BPH?", "Sympathomimetics such as pseudoephedrine", ["Anticholinergics", "Diuretics", "Alpha-blockers"], "Alpha stimulation tightens the prostate and bladder neck."),
              Q("Which history clue points to urethral stricture instead of BPH?", "Prior urethral trauma, infection or instrumentation", ["Family history of BPH", "Age over 60", "Nocturia"], "Scarring after injury narrows the urethra."),
              Q("What tool helps evaluate nocturia or polyuria in BPH?", "A voiding record of frequency and volume", ["A PSA", "A cystoscopy", "A CT scan"], "It separates high urine output from small frequent voids.")
            ]
          }),
          S(78, "Digital rectal exam", {
            pic: "<ul><li>Drawing of a digital rectal exam with the finger palpating the prostate through the rectal wall.</li></ul>",
            why: "<p>Normal: <b>walnut-sized, firm, nontender</b>. <b>Exquisitely tender → prostatitis.</b> <b>Asymmetry or nodules → suspect cancer.</b> BPH: <b>larger than normal and symmetric</b>, but not reliable enough to diagnose alone. Check <b>rectal tone</b>: decreased tone or <b>absent perineal sensation → neurologic cause</b> → neuro exam.</p>",
            q: [
              Q("What does a normal prostate feel like on DRE?", "Walnut-sized, firm and nontender", ["Hard and nodular", "Boggy and very tender", "Absent"], "That is the deck's normal description."),
              Q("What does an exquisitely tender prostate suggest?", "Prostatitis", ["BPH", "Prostate cancer", "Normal aging"], "Infection makes the gland very tender."),
              Q("What do asymmetry or nodules on DRE suggest?", "Malignancy", ["BPH", "Prostatitis", "Normal prostate"], "Cancer causes focal, hard areas."),
              Q("What does decreased rectal tone or absent perineal sensation suggest?", "A neurologic cause of the urinary symptoms", ["BPH", "Prostatitis", "Normal aging"], "Abnormal tone means checking the nervous system.")
            ]
          }),
          S(79, "Picture: male rectal anatomy and exam", {
            pic: "<ul><li>Sagittal drawing of the male pelvis showing the prostate in front of the rectum, the bladder above it, and the examining finger in the rectum.</li></ul>",
            why: "<p>The prostate sits directly <b>in front of the rectum</b>, so the <b>posterior</b> surface is what the finger feels. That is why peripheral-zone cancers are often palpable, while central growth is felt only as overall enlargement (standard teaching).</p>",
            q: [
              Q("Which surface of the prostate does the DRE feel?", "The posterior surface", ["The anterior surface", "The superior surface only", "The internal transitional zone directly"], "The finger presses through the anterior rectal wall onto the back of the prostate.")
            ]
          }),
          S(80, "DRE technique and diagnosis", {
            why: "<p>Feel <b>two firm lobes with a central furrow (median sulcus)</b>; sweep the index finger <b>superiorly across the top</b> and <b>laterally across each lobe</b> for nodules, softness, induration or tenderness. Diagnosis = irritative and/or obstructive symptoms <b>plus exam</b>; <b>no biopsy</b> is needed to diagnose BPH.</p>",
            q: [
              Q("What is the median sulcus?", "The furrow between the two lateral prostate lobes", ["A nodule in the peripheral zone", "The bladder neck", "The verumontanum"], "A palpable furrow separates the lobes."),
              Q("Is a prostate biopsy needed to diagnose BPH?", "No", ["Yes, always", "Only for glands over 30 g", "Only if IPSS is over 7"], "Symptoms plus exam make the diagnosis.")
            ]
          }),
          S(81, "Estimating prostate size on DRE", {
            pic: "<ul><li>Drawings A-F of the finger on a growing prostate: A normal (grade I, about 20 g); B grade I/II, 30 g; C grade II, 40 g; D grade II/III, about 50 g; E grade III, loss of the median sulcus, about 60 g; F grade IV, 80 g or more, loss of the median sulcus, unable to reach the upper limit.</li></ul>",
            why: "<p>The two landmarks: <b>losing the median sulcus</b> (grade III, about 60 g) and <b>not reaching the top</b> of the gland (grade IV, 80 g or more). Size matters for drug choice: <b>5-ARIs work best above 50-60 g</b>.</p>",
            q: [
              Q("At which grade is the median sulcus lost?", "Grade III (about 60 g)", ["Grade I (about 20 g)", "Grade I/II (about 30 g)", "Grade II (about 40 g)"], "Loss of the sulcus marks a large gland."),
              Q("What defines a grade IV prostate on DRE?", "80 g or more; the examiner can't reach the upper limit", ["Walnut size", "A single nodule", "Exquisite tenderness"], "The gland is too big to palpate fully.")
            ]
          }),
          S(82, "Picture: prostatitis, BPH and cancer", {
            pic: "<ul><li>Cartoon \"The abnormal prostate\": prostatitis (acute symptoms of urinary infection, obstructive symptoms, perineal or suprapubic pain); benign prostatic hyperplasia (most common benign tumor in men, obstructive or irritative voiding symptoms, \"just one drop\"); prostate cancer (prostatic induration on DRE or elevation of PSA, typically asymptomatic).</li></ul>",
            why: "<p>Three prostates, three stories: <b>prostatitis</b> = infection symptoms and <b>perineal/suprapubic pain</b>; <b>BPH</b> = the most common benign tumor in men, <b>obstructive or irritative LUTS</b>; <b>cancer</b> = <b>induration on DRE or a high PSA</b>, usually <b>no symptoms</b>.</p>",
            q: [
              Q("How does prostate cancer typically present?", "Asymptomatic, found by induration on DRE or a high PSA", ["Fever and perineal pain", "Sudden severe LUTS", "Acute retention in most men"], "Early prostate cancer is usually silent."),
              Q("Which prostate problem causes perineal or suprapubic pain with infection symptoms?", "Prostatitis", ["BPH", "Prostate cancer", "Normal aging"], "Inflammation hurts; BPH and early cancer usually don't.")
            ]
          }),
          S(83, "Diagnostic evaluation: labs", {
            why: "<p><b>Urinalysis</b> for everyone (culture only with other evidence of UTI). <b>PSA: shared decision</b> with the patient. Consider <b>serum creatinine</b> only when renal impairment is suspected: a high creatinine may mean <b>outlet obstruction</b> or kidney disease and <b>raises surgical risk</b>; if elevated, order a <b>GU ultrasound</b>.</p>",
            q: [
              Q("When is a urine culture needed in a BPH work-up?", "Only with other evidence of UTI", ["Always", "Never", "Only before surgery"], "A normal UA doesn't need a culture."),
              Q("How is the decision to check PSA in BPH made?", "Shared decision with the patient", ["Never checked", "Always without discussion", "Only by the urologist"], "PSA testing has benefits and harms to discuss."),
              Q("What test follows an elevated creatinine in a BPH patient?", "Genitourinary ultrasound", ["Prostate biopsy", "Bone scan", "Cystoscopy first"], "Ultrasound looks for hydronephrosis.")
            ]
          }),
          S(84, "Diagnostic evaluation: PSA", {
            html: "<ul><li>BPH Diagnostic Evaluation</li><li>Serum PSA (Prostate Specific Antigen)<ul><li>Screen for prostate cancer in men with BPH between the ages of 50 and 69 years after shared decision-making.<ul><li>Most helpful when analyzed year to year</li><li>Strong consideration for referral if PSA doubles in one year.</li></ul></li><li>Be aware of pitfalls associated with PSA:<ul><li>High PSA values can occur in BPH. Check free PSA in men with BPH because it has a higher correlation with prostate volume than total PSA.</li><li>Pts with prostate cancer can have normal PSA results.</li><li>PSA should be checked prior to initiation of 5ARIs due to medication ability to decrease prostate size.</li></ul></li></ul></li></ul>",
            why: "<p>PSA is a <b>trend</b> test: compare <b>year to year</b>, and a PSA that <b>doubles in a year</b> means referral. Pitfalls: <b>BPH raises PSA</b> (free PSA tracks volume better), <b>cancer can have a normal PSA</b>, and <b>5-ARIs lower PSA</b>, so get a baseline first.</p>",
            q: [
              Q("In which age range does the deck screen men with BPH for prostate cancer, after shared decision-making?", "50-69", ["30-39", "40-45", "Over 85 only"], "That is the deck's screening window."),
              Q("Which PSA change strongly suggests referral?", "Doubling within one year", ["A drop on finasteride", "A stable value for 5 years", "A rise of 0.1 in a year"], "Rapid rise suggests cancer."),
              Q("Why check PSA before starting a 5-ARI?", "5-ARIs lower PSA, so a baseline is needed", ["5-ARIs raise PSA", "PSA predicts 5-ARI side effects", "It is required for insurance"], "Without a baseline the lowered value misleads."),
              Q("Which PSA measure correlates better with prostate volume in BPH?", "Free PSA", ["Total PSA", "PSA velocity alone", "PSA density in the urine"], "The deck says to check free PSA in BPH.")
            ]
          }),
          S(85, "Picture: a BPH patient's labs", {
            pic: "<ul><li>Urine dipstick table (all negative except trace blood; pH 7.5, specific gravity 1.015); fasting basic metabolic profile (BUN 6, creatinine 0.5, eGFR over 60, sodium 135, potassium 3.8, glucose 79); PSA by age 50-59: 3.0, 3.5, 2.8, 3.3, 3.6, 3.7, 4.7 (a short-term repeat showed 3.7), 4.7, 4.6, 4.9 ng/mL (reference 0.0-4.0).</li></ul>",
            why: "<p>Read PSA as a <b>trend</b>: this man drifts slowly from 3.0 to 4.9 over ten years, a gradual BPH-type rise, and one high value fell on <b>repeat</b>. Normal creatinine means no ultrasound is needed for the kidneys.</p>",
            q: [
              Q("A man's PSA slowly drifts from 3.0 to 4.9 over 10 years; one spike fell on repeat. How should it be read?", "As a slow trend, re-checked and discussed rather than one value", ["As cancer: biopsy today", "As meaningless", "As proof of prostatitis"], "PSA is most helpful compared year to year.")
            ]
          }),
          S(86, "Initial tests: PVR and uroflowmetry", {
            why: "<p><b>PVR</b> = urine left after voiding. <b>Uroflowmetry</b> = speed, strength, volume and pattern of the stream. Both check for <b>urinary retention</b> and rule out other voiding disorders.</p>",
            q: [
              Q("What does uroflowmetry measure?", "Speed, strength, volume and pattern of the urine stream", ["Urine left after voiding", "Bladder pressure during filling", "Prostate size"], "It tracks the stream itself."),
              Q("What do PVR and uroflowmetry look for in BPH?", "Urinary retention or other voiding disorders", ["Prostate cancer", "Kidney stones", "UTI"], "They test how well the bladder empties.")
            ]
          }),
          S(87, "Additional tests (not initial)", {
            why: "<p><b>Urine cytology</b>: bladder cancer screen for <b>smokers</b> or worsening/non-responding symptoms. <b>Pressure-flow study</b>: bladder pressure with flow, for worsening symptoms. <b>GU ultrasound</b>: rule out obstruction with <b>renal dysfunction or UTI</b>. <b>Urethrocystoscopy</b>: <b>stricture, bladder stones, bladder cancer</b>; consider with a history suggesting stricture or <b>bladder neck contracture</b>. Others: prostate ultrasound, max flow rate, urodynamics.</p>",
            q: [
              Q("Which BPH patient should get urine cytology?", "A smoker, or one whose symptoms worsen or don't respond", ["Every man at the first visit", "Men under 40 only", "Nobody"], "Cytology screens for bladder cancer."),
              Q("Which test finds urethral stricture, bladder stones and bladder cancer?", "Urethrocystoscopy", ["Uroflowmetry", "PSA", "IPSS"], "It looks directly at the urethra and bladder."),
              Q("When is a GU ultrasound added in BPH?", "With renal dysfunction or a UTI, to rule out obstruction", ["In every man", "Only before a PSA", "Never"], "It checks for hydronephrosis.")
            ]
          }),
          S(88, "Case: a rising PSA", {
            why: "<p>A 73-year-old with BPH: PSA 5-6 for years, then <b>7.12 → 16.4 within a year</b> (more than doubled), and the DRE now shows a large gland with <b>asymmetry and 2 possible nodules</b>. Next step: <b>refer to urology</b> for a prostate cancer evaluation (biopsy), even though prior testing 6 years ago was normal.</p>",
            q: [
              Q("A 73-year-old's PSA rose from 7.1 to 16.4 in a year and his prostate is asymmetric with nodules. Next step?", "Refer to urology for a cancer work-up", ["Start finasteride and recheck in a year", "Reassure because past testing was normal", "Start tamsulosin only"], "A doubling PSA plus nodules suggests cancer."),
              Q("Why doesn't his normal urology work-up 6 years ago reassure you?", "New nodules and a doubled PSA are new findings", ["Old tests are always wrong", "PSA never changes", "BPH explains everything"], "Change over time is what matters.")
            ]
          }),
          S(89, "Differential diagnosis of BPH", {
            why: "<p><b>Urethral stricture</b> (voiding symptoms, recurrent UTIs, prior instrumentation or trauma). <b>Bladder neck contracture</b> (scarring after urologic surgery or prostate radiation). <b>Prostate cancer</b> (usually silent). <b>UTI/acute prostatitis</b> (dysuria, pelvic pain, frequency; culture). <b>Neurogenic bladder</b> (chronic neuro disease such as MS). With hematuria: <b>bladder stones</b> (painless hematuria + incomplete emptying) or <b>bladder cancer</b> (painless hematuria, smoker).</p>",
            q: [
              Q("Which BPH look-alike follows prior urologic surgery or prostate radiation?", "Bladder neck contracture", ["Urethral stricture from a straddle injury", "Prostatitis", "Neurogenic bladder"], "Scar at the bladder neck narrows the outlet."),
              Q("A BPH patient has painless hematuria and incomplete emptying. Which diagnosis fits?", "Bladder calculi", ["Acute prostatitis", "Urethral stricture", "Testicular torsion"], "Stagnant urine forms stones that bleed."),
              Q("How do you separate a UTI or acute prostatitis from BPH?", "Urine culture", ["PSA", "IPSS", "Uroflowmetry"], "Infection is proven by culture."),
              Q("A smoker with BPH has painless gross hematuria. Which diagnosis must be excluded?", "Bladder cancer", ["Prostatitis", "Kidney stone only", "Epididymitis"], "Smoking plus painless hematuria means bladder cancer until proven otherwise.")
            ]
          })
        ],
        review: [
          Q("A 64-year-old has nocturia, weak stream, straining; DRE smooth, symmetric, enlarged; UA normal; IPSS 14. What is the diagnosis and next step?", "Moderate BPH; lifestyle changes plus an alpha-1 blocker", ["Prostate cancer; biopsy", "Prostatitis; antibiotics", "Severe BPH; TURP now"], "Symptoms plus a benign exam diagnose BPH; moderate symptoms start an alpha-blocker."),
          Q("A man with LUTS has decreased rectal tone and absent perineal sensation. Next?", "Full neurologic exam", ["Finasteride", "Reassurance", "Urine cytology only"], "These findings suggest a neurologic cause."),
          Q("Which tests are the initial BPH work-up?", "UA, shared-decision PSA, PVR and uroflowmetry", ["CT, MRI and cystoscopy", "Biopsy and bone scan", "Cytology and pressure-flow study"], "The others are reserved for specific situations.")
        ]
      },

      /* ============================================================ BPH: medical treatment */
      {
        id: "bph-meds", label: "BPH LO 5-6", title: "BPH: lifestyle, drugs that worsen LUTS, and the drug choices",
        objective: "BPH LO 5: Choose the proper medication (both single and combination therapy) for BPH management. LO 6: Recognize the method of action, pertinent facts, adverse effects, and contraindications for alpha-1 blockers and 5-alpha reductase inhibitors.",
        slides: [
          S(90, "Behavioral and lifestyle treatment", {
            why: "<p><b>First line!</b> Before or alongside drugs: <b>avoid fluids before bed or going out</b>, <b>cut caffeine and alcohol</b> (mild diuretics), <b>double voiding</b>, and <b>avoid drugs that worsen symptoms</b> (diuretics, retention drugs). Monitor and advise.</p>",
            q: [
              Q("What is first-line treatment for BPH?", "Behavioral and lifestyle changes", ["Tamsulosin", "Finasteride", "TURP"], "The deck calls it first line."),
              Q("What is double voiding?", "Voiding, waiting briefly, then voiding again to empty more completely", ["Voiding twice as often", "Drinking double fluids", "Using two catheters"], "A second void empties residual urine.")
            ]
          }),
          S(91, "Medications that cause LUTS", {
            why: "<p><b>Alpha-1 agonists</b> (midodrine, pseudoephedrine, ephedrine, phenylephrine, oral and nasal) contract prostate muscle. <b>Anticholinergics</b> (antihistamines, TCAs, phenothiazines) weaken the detrusor and prevent emptying. <b>Diuretics</b> (HCTZ, furosemide, spironolactone) and <b>AChE inhibitors (donepezil (Aricept))</b> cause polyuria that feels like frequency. <b>Alcohol</b>: polyuria, frequency, urgency.</p>",
            q: [
              Q("How do alpha-1 agonists such as pseudoephedrine worsen BPH?", "They contract prostate smooth muscle", ["They weaken the detrusor", "They cause polyuria", "They enlarge the gland"], "Alpha-1 stimulation squeezes the urethra."),
              Q("Which dementia drug can cause urinary frequency?", "Donepezil (Aricept)", ["Memantine only", "Haloperidol", "Lorazepam"], "AChE inhibitors can produce polyuria and frequency."),
              Q("How do phenothiazines worsen BPH symptoms?", "Anticholinergic effects decrease detrusor contractility", ["They contract the prostate", "They cause polyuria", "They lower PSA"], "Weaker contractions prevent emptying.")
            ]
          }),
          S(92, "Picture: where BPH drugs act", {
            pic: "<ul><li>The bladder receptor diagram: hypogastric (sympathetic) NA → alpha-1 (+) at the internal sphincter and prostate; beta-2/3 (-) on the detrusor; pelvic (parasympathetic) ACh → M3 (+) on the detrusor; pudendal ACh → nicotinic (+) on the external sphincter.</li></ul>",
            why: "<p>BPH drugs on the map: <b>alpha-1 blockers</b> relax the alpha-1 receptors at the bladder neck and prostate; <b>anticholinergics</b> block M3 for irritative symptoms; decongestants hit alpha-1 the other way and cause retention.</p>",
            q: [
              Q("Which receptors at the bladder neck and prostate do BPH alpha-blockers block?", "Alpha-1", ["Beta-3", "M3", "Nicotinic"], "Blocking alpha-1 relaxes the outlet.")
            ]
          }),
          S(93, "Who needs drug treatment", {
            why: "<p>Balance symptom severity against drug side effects. <b>Unless bladder outlet obstruction has developed, BPH needs drugs only when symptoms significantly affect quality of life.</b> Many men stabilize or improve without therapy.</p>",
            q: [
              Q("When does BPH without outlet obstruction need drug therapy?", "When symptoms significantly affect quality of life", ["Always at diagnosis", "When the prostate exceeds 20 g", "Only after age 80"], "Many men improve without treatment."),
              Q("What happens to many untreated men with BPH symptoms over time?", "Symptoms stabilize or improve", ["All develop cancer", "All need surgery", "All go into retention"], "BPH symptoms often fluctuate.")
            ]
          }),
          S(94, "Alpha-1 blockers: who and how", {
            why: "<p><b>Initial treatment for mild (IPSS under 8) to moderate (8-19)</b> symptoms; <b>immediate benefit</b>; the <b>most commonly prescribed</b> BPH drug. <b>MOA</b>: block alpha-1 in stroma → relax the <b>bladder neck, prostate capsule and prostatic urethra</b>. 2nd generation: <b>terazosin (Hytrin), doxazosin (Cardura)</b>. 3rd generation: <b>tamsulosin (Flomax), alfuzosin (Uroxatral), silodosin (Rapaflo)</b>. <b>Prazosin (Minipress): not recommended.</b></p>",
            q: [
              Q("Which BPH drug class is the most commonly prescribed?", "Alpha-1 blockers", ["5-ARIs", "PDE-5 inhibitors", "Anticholinergics"], "They work fast and well."),
              Q("What is the brand name of alfuzosin?", "Uroxatral", ["Rapaflo", "Cardura", "Hytrin"], "Alfuzosin = Uroxatral."),
              Q("What is the brand name of silodosin?", "Rapaflo", ["Uroxatral", "Flomax", "Minipress"], "Silodosin = Rapaflo."),
              Q("What is the brand name of doxazosin?", "Cardura", ["Hytrin", "Minipress", "Flomax"], "Doxazosin = Cardura.")
            ]
          }),
          S(95, "Picture: with and without an alpha-1 blocker", {
            pic: "<ul><li>Medscape drawing: with an alpha-1 blocker, the peripheral blood vessel is relaxed and the bladder neck and prostate are relaxed (wide urethra); without, the vessel and the prostate are constricted (narrow urethra).</li></ul>",
            why: "<p>The same drug relaxes <b>two</b> places: the <b>prostate/bladder neck</b> (urine flows) and <b>peripheral blood vessels</b> (blood pressure falls). The vessel effect is the source of <b>orthostatic hypotension</b>, worst with non-uroselective drugs.</p>",
            q: [
              Q("Why do alpha-1 blockers cause orthostatic hypotension?", "They also relax peripheral blood vessels", ["They cause dehydration", "They block beta-1 in the heart", "They lower sodium"], "Vessel alpha-1 blockade drops blood pressure.")
            ]
          }),
          S(96, "Alpha-blocker generations", {
            why: "<p><b>1st gen (phenoxybenzamine, phentolamine)</b> also block <b>alpha-2</b> → tachycardia, arrhythmias → <b>not used for BPH</b>. <b>2nd gen (terazosin, doxazosin)</b> are <b>non-uroselective</b>: block alpha-1B in arterioles → lower BP, <b>first-dose syncope</b>, orthostasis, dizziness. Improve tolerance with <b>slow titration and bedtime dosing</b>. <b>Don't use one alpha-1 blocker as monotherapy for both HTN and BPH.</b></p>",
            q: [
              Q("Why are 1st-generation alpha-blockers not used for BPH?", "They also block alpha-2, causing tachycardia and arrhythmias", ["They are too uroselective", "They shrink the prostate", "They lower PSA"], "Alpha-2 blockade causes reflex tachycardia."),
              Q("Which side effect is classic after the first dose of terazosin or doxazosin?", "Syncope", ["Priapism", "Dry cough", "Hyperkalemia"], "First-dose hypotension can cause fainting."),
              Q("How do you limit orthostasis with 2nd-generation alpha-blockers?", "Slow titration over several weeks and bedtime dosing", ["Morning dosing at full strength", "Adding a diuretic", "Taking with a PDE-5 inhibitor"], "Gradual nighttime dosing is safer."),
              Q("Should one alpha-1 blocker alone treat both hypertension and BPH?", "No", ["Yes, always", "Only doxazosin", "Only in Black men"], "The deck advises against monotherapy for both.")
            ]
          }),
          S(97, "3rd-generation (uroselective) alpha-blockers", {
            why: "<p><b>Tamsulosin, alfuzosin, silodosin</b> are <b>uroselective</b>: they favor <b>alpha-1A</b> receptors (most of the receptors in the prostate, prostatic urethra and bladder neck) → <b>less hypotension</b>, and can be taken <b>any time of day</b>. Alpha-blockers are <b>more effective than 5-ARIs</b> short and long term, and <b>all have similar efficacy</b>.</p>",
            q: [
              Q("Which alpha-1 receptor subtype do uroselective blockers favor?", "Alpha-1A", ["Alpha-1B", "Alpha-2", "Beta-3"], "Alpha-1A dominates in the prostate."),
              Q("How do alpha-blockers compare with 5-ARIs for symptom relief?", "Alpha-blockers are more effective short and long term", ["5-ARIs are more effective", "They are identical", "Neither helps"], "Alpha-blockers give more symptom relief."),
              Q("How do the different alpha-blockers compare in efficacy for BPH?", "All have similar efficacy", ["Tamsulosin is twice as effective", "Doxazosin is useless", "Prazosin is best"], "They differ in side effects, not efficacy.")
            ]
          }),
          S(98, "Alpha-blocker side effects", {
            why: "<p><b>Hypotension (orthostasis), dizziness, syncope</b>, more with 2nd generation. <b>Interaction with PDE-5 inhibitors</b> (Cialis, Levitra). <b>Ejaculatory dysfunction</b>. Headache, <b>nasal congestion</b>, flu-like symptoms. <b>Floppy iris syndrome</b>.</p>",
            q: [
              Q("Which eye problem is linked to alpha-blockers?", "Floppy iris syndrome", ["Acute angle-closure glaucoma", "Cataracts", "Retinal detachment"], "It complicates cataract surgery."),
              Q("Which drug class interacts with alpha-blockers to lower blood pressure further?", "PDE-5 inhibitors", ["5-ARIs", "Antimuscarinics", "Antibiotics"], "Both cause vasodilation."),
              Q("Which sexual side effect is linked to alpha-blockers?", "Ejaculatory dysfunction", ["Priapism", "Gynecomastia", "Testicular atrophy"], "Alpha-blockade affects emission and ejaculation.")
            ]
          }),
          S(99, "Picture: alpha-blocker half-lives and doses", {
            pic: "<ul><li>Table of half-life and usual daily dose: prazosin 2-3 h (twice daily); terazosin 12 h (at bedtime); doxazosin IR 22 h and ER 15-19 h (once daily); alfuzosin 10 h (once daily); tamsulosin 9-15 h (once daily); silodosin 13 h (with a meal).</li></ul>",
            why: "<p>The useful takeaway (doses aren't in the LOs): <b>prazosin's short half-life</b> means multiple daily doses, one reason it isn't recommended; <b>terazosin</b> is a bedtime drug; the others are once daily.</p>",
            q: [
              Q("Which alpha-blocker has the shortest half-life and needs dosing more than once a day?", "Prazosin (Minipress)", ["Doxazosin (Cardura)", "Tamsulosin (Flomax)", "Silodosin (Rapaflo)"], "A 2-3 hour half-life needs repeated doses.")
            ]
          }),
          S(100, "5-ARIs: who and how", {
            why: "<p><b>Finasteride and dutasteride.</b> Options for men who <b>don't tolerate alpha-blockers</b>, <b>don't have mainly irritative symptoms</b>, <b>don't have ED</b>, or <b>fail to get relief on an alpha-blocker</b>. Up to <b>6 months</b> to help; <b>more effective in prostates over 50-60 g</b>. <b>MOA</b>: shrink the gland by <b>blocking testosterone → DHT</b>. Long-term ↓ prostate volume and need for surgery.</p>",
            q: [
              Q("How long can it take for a 5-ARI to improve symptoms?", "Up to 6 months", ["1 day", "1 week", "5 years"], "Shrinking the gland takes months."),
              Q("Above what prostate size are 5-ARIs most effective?", "50-60 g", ["10 g", "20 g", "200 g only"], "They work by shrinking an enlarged gland."),
              Q("Which BPH patient is a poor 5-ARI candidate?", "A man with erectile dysfunction", ["A man with a 70 g prostate", "A man who can't tolerate alpha-blockers", "A man who failed an alpha-blocker"], "5-ARIs worsen sexual function."),
              Q("What is the 5-ARI mechanism?", "Decreasing conversion of testosterone to DHT", ["Blocking alpha-1 receptors", "Blocking M3 receptors", "Blocking PDE-5"], "Less DHT shrinks the gland.")
            ]
          }),
          S(101, "Finasteride vs dutasteride", {
            pic: "<ul><li>The same testosterone → DHT pathway picture as slide 72 (stromal type 2 5-alpha reductase; peripheral types 1 and 2).</li></ul>",
            why: "<p><b>Finasteride (Proscar)</b>: <b>selective, competitive type II</b> inhibitor; lowers prostate DHT 80-90% and serum DHT about 70%. <b>Dutasteride (Avodart)</b>: <b>nonselective type I and II</b> inhibitor; lowers serum DHT about 90%, <b>more quickly</b> than finasteride.</p>",
            q: [
              Q("Which 5-ARI blocks only type II 5-alpha reductase?", "Finasteride (Proscar)", ["Dutasteride (Avodart)", "Tamsulosin (Flomax)", "Tadalafil (Cialis)"], "Finasteride is type II selective."),
              Q("Which 5-ARI blocks types I and II and lowers DHT more quickly?", "Dutasteride (Avodart)", ["Finasteride (Proscar)", "Alfuzosin (Uroxatral)", "Silodosin (Rapaflo)"], "Dutasteride is the dual inhibitor.")
            ]
          }),
          S(102, "5-ARI outcomes", {
            why: "<p>In a head-to-head study (EPICS), finasteride and dutasteride were <b>similarly effective</b> for volume, flow and symptom score. 5-ARIs shrink the prostate about <b>25%</b> and cut PSA about <b>50%</b>. They <b>slow disease progression</b> (alpha-blockers don't) but give <b>less symptom relief</b> than alpha-blockers.</p>",
            q: [
              Q("How do finasteride and dutasteride compare in effectiveness?", "Similar", ["Dutasteride is twice as effective", "Finasteride is useless", "Only finasteride works"], "EPICS found them similarly effective."),
              Q("Which BPH drug class slows disease progression?", "5-ARIs", ["Alpha-blockers", "PDE-5 inhibitors", "Anticholinergics"], "Shrinking the gland changes the course."),
              Q("By about how much do 5-ARIs lower PSA?", "About 50%", ["About 10%", "About 90%", "They raise it"], "Double the PSA of a man on a 5-ARI to interpret it.")
            ]
          }),
          S(103, "5-ARI pearls", {
            why: "<p>Equally effective for size, symptoms and flow; long-lasting. Long term: ↓ <b>prostatectomy and acute retention</b>. <b>Finasteride may suppress gross hematuria</b> from BPH. <b>No titration</b>. <b>Continue indefinitely</b>: stopping lets the prostate regrow and symptoms return. Pearl: finasteride 1 mg = <b>Propecia</b> for male pattern baldness.</p>",
            q: [
              Q("How long should a 5-ARI be continued?", "Indefinitely", ["6 months", "1 year then stop", "Until symptoms improve"], "Stopping lets the gland regrow."),
              Q("Which BPH symptom can finasteride suppress?", "Gross hematuria", ["Nocturia caused by heart failure", "Urgency from UTI", "Pain from prostatitis"], "Shrinking vascular prostate tissue reduces bleeding."),
              Q("What is Propecia?", "Finasteride for male pattern baldness", ["Dutasteride for BPH", "Tamsulosin for stones", "Tadalafil for ED"], "Same drug, lower dose, different use."),
              Q("Do 5-ARIs need dose titration?", "No", ["Yes, over 6 weeks", "Yes, bedtime titration", "Only dutasteride"], "Unlike 2nd-gen alpha-blockers, no titration is needed.")
            ]
          }),
          S(104, "5-ARI adverse effects", {
            why: "<p>Similar for both drugs. <b>Finasteride may increase high-grade prostate cancer</b>: monitor with <b>yearly DRE and PSA</b>, remembering PSA is lowered. Case reports of <b>male breast cancer</b> (finasteride). <b>Decreased libido</b>, ejaculatory or erectile dysfunction. ↑ <b>depression and self-harm</b> (no ↑ suicide). <b>Pregnancy Category X</b>. <b>Caution in hepatic impairment</b>.</p>",
            q: [
              Q("Which prostate cancer concern is linked to finasteride?", "Increased high-grade prostate cancer", ["Increased low-grade cancer only", "Guaranteed cancer prevention", "Testicular cancer"], "Monitor yearly with DRE and PSA."),
              Q("What is the pregnancy category of 5-ARIs?", "Category X", ["Category A", "Category B", "Category C"], "They can harm a male fetus."),
              Q("In which organ impairment are 5-ARIs used with caution?", "Hepatic impairment", ["Renal impairment", "Pulmonary disease", "Thyroid disease"], "They are cleared by the liver."),
              Q("Which mood effects are linked to 5-ARIs?", "Depression and self-harm, without more suicide", ["Mania", "Psychosis", "None"], "The deck lists depression and self-harm.")
            ]
          }),
          S(105, "Picture: 5-ARI half-lives", {
            pic: "<table class=\"ss-table\"><tr><td>Drug</td><td>Half life</td><td>Usual daily dose</td><td>Renal/hepatic adjustments</td></tr><tr><td>Finasteride (Proscar)</td><td>6 hours</td><td>5 mg daily</td><td>Use caution with hepatic impairment</td></tr><tr><td>Dutasteride (Avodart)</td><td>5 weeks</td><td>0.5 mg daily</td><td>Use caution with hepatic impairment</td></tr></table>",
            why: "<p>The takeaways: both are once daily and need <b>hepatic caution</b>; dutasteride's <b>very long half-life (weeks)</b> means effects (and Category X risk) linger after stopping (standard teaching). Doses aren't in the LOs.</p>",
            q: [
              Q("Which 5-ARI has a half-life measured in weeks?", "Dutasteride (Avodart)", ["Finasteride (Proscar)", "Tamsulosin (Flomax)", "Terazosin (Hytrin)"], "Dutasteride lingers for weeks.")
            ]
          }),
          S(106, "Alpha-1 blockers vs 5-ARIs", {
            pic: "<table class=\"ss-table\"><tr><td></td><td>Alpha-1 adrenergic antagonists</td><td>5-alpha reductase inhibitors</td></tr><tr><td>Relaxes prostatic smooth muscle</td><td>Yes</td><td>No</td></tr><tr><td>Decreases prostate size</td><td>No</td><td>Yes</td></tr><tr><td>Halts disease progression</td><td>No</td><td>Yes</td></tr><tr><td>Peak onset</td><td>1-6 weeks</td><td>6-12 months</td></tr><tr><td>Efficacy</td><td>++</td><td>++ (if enlarged prostate)</td></tr><tr><td>Dosing frequency</td><td>1-3 times per day, depending on agent</td><td>Once daily</td></tr><tr><td>Decreases PSA</td><td>No</td><td>Yes</td></tr><tr><td>Sexual dysfunction adverse effects</td><td>+</td><td>++</td></tr><tr><td>Cardiovascular adverse effects</td><td>Yes</td><td>No</td></tr></table>",
            why: "<p>The whole BPH drug comparison on one slide: alpha-blockers <b>relax</b>, work in <b>weeks</b>, and cause <b>cardiovascular</b> effects; 5-ARIs <b>shrink</b>, <b>halt progression</b>, take <b>months</b>, <b>lower PSA</b> and cause <b>more sexual</b> effects.</p>",
            q: [
              Q("What is the peak onset of a 5-ARI?", "6-12 months", ["1-6 weeks", "1 day", "2 years"], "Shrinkage is slow."),
              Q("What is the peak onset of an alpha-1 blocker?", "1-6 weeks", ["6-12 months", "1 year", "Immediately after surgery only"], "Relaxation is fast."),
              Q("Which class has more sexual side effects?", "5-ARIs", ["Alpha-1 blockers", "They are equal", "Neither has any"], "The table gives ++ for 5-ARIs and + for alpha-blockers."),
              Q("Which class causes cardiovascular side effects?", "Alpha-1 blockers", ["5-ARIs", "Both", "Neither"], "Vasodilation lowers blood pressure.")
            ]
          }),
          S(107, "PDE-5 inhibitors for BPH", {
            why: "<p>In men with <b>mild-moderate BPH plus erectile dysfunction</b>, a PDE-5 inhibitor is a reasonable <b>alternative to an alpha-blocker</b> as first therapy. <b>Tadalafil (Cialis)</b> is <b>FDA approved for BPH</b>; off label: sildenafil (Viagra), avanafil (Stendra), vardenafil (Staxyn, Levitra).</p>",
            q: [
              Q("Which PDE-5 inhibitor is FDA approved for BPH?", "Tadalafil (Cialis)", ["Sildenafil (Viagra)", "Avanafil (Stendra)", "Vardenafil (Levitra)"], "Only tadalafil holds the BPH approval."),
              Q("Which BPH patient is a good fit for a PDE-5 inhibitor first?", "Mild-moderate BPH with erectile dysfunction", ["Severe BPH with retention", "BPH with nitrate use", "BPH with a 150 g gland"], "One drug treats both conditions.")
            ]
          }),
          S(108, "Anticholinergics for BPH", {
            why: "<p>For men with <b>low post-void residual</b> and <b>mainly irritative</b> symptoms: an alternative first drug, but more often <b>added</b> to an alpha-blocker. Options: <b>oxybutynin (Ditropan, Oxytrol)</b>, <b>fesoterodine (Toviaz)</b>, <b>darifenacin (Enablex)</b>, <b>tolterodine (Detrol, Detrol LA)</b>, <b>solifenacin (Vesicare)</b>, <b>trospium (Sanctura)</b>.</p>",
            q: [
              Q("Which BPH patient can take an anticholinergic?", "Low PVR with mainly irritative symptoms", ["High PVR with retention", "Mainly obstructive symptoms", "Acute retention"], "Anticholinergics are safe only if the bladder empties."),
              Q("How are anticholinergics most often used in BPH?", "Added to an existing alpha-blocker", ["As the only drug for retention", "Instead of surgery", "With a decongestant"], "They treat persistent storage symptoms.")
            ]
          }),
          S(109, "Combination therapy", {
            why: "<p><b>Alpha-blocker + 5-ARI</b>: <b>severe symptoms (IPSS 20 or more)</b> and/or <b>inadequate response to maximal alpha-blocker</b>. <b>Tadalafil + 5-ARI</b>: selected men with BPH and ED. <b>Alpha-blocker + anticholinergic</b>: <b>low PVR</b> with irritative symptoms that persist on an alpha-blocker; if anticholinergic alone fails, add an alpha-blocker.</p>",
            q: [
              Q("Which combination suits severe BPH (IPSS 20 or more)?", "Alpha-1 blocker + 5-ARI", ["Alpha-blocker + decongestant", "Two alpha-blockers", "5-ARI + diuretic"], "Relax and shrink together."),
              Q("Which combination suits persistent irritative symptoms on an alpha-blocker with a low PVR?", "Alpha-blocker + anticholinergic", ["Alpha-blocker + pseudoephedrine", "5-ARI + diuretic", "Tadalafil + nitrate"], "Add an anticholinergic for storage symptoms."),
              Q("Which combination may be used in selected men with BPH and ED?", "Tadalafil + 5-ARI", ["Sildenafil + doxazosin at full doses", "Finasteride + testosterone", "Tamsulosin + nitroglycerin"], "Tadalafil covers ED and LUTS while the 5-ARI shrinks the gland.")
            ]
          })
        ],
        review: [
          Q("A 72-year-old with IPSS 22 and a 75 g prostate. Best drug therapy?", "Alpha-1 blocker + 5-ARI", ["5-ARI alone", "Anticholinergic alone", "PDE-5 inhibitor alone"], "Severe symptoms with a big gland need combination."),
          Q("A 63-year-old with moderate LUTS and ED wants one drug. Which?", "Tadalafil (Cialis)", ["Finasteride (Proscar)", "Terazosin (Hytrin)", "Oxybutynin (Ditropan)"], "Tadalafil is approved for BPH and treats ED."),
          Q("A man on finasteride has a PSA of 2.4. How do you read it?", "About 4.8, because 5-ARIs halve PSA", ["2.4, normal", "1.2", "Ignore PSA on finasteride"], "5-ARIs lower PSA by about half."),
          Q("A 70-year-old fainted after his first dose of doxazosin. How should it have been started?", "Low dose at bedtime with slow titration", ["Full dose in the morning", "With tadalafil", "With a diuretic"], "Bedtime dosing and titration prevent first-dose syncope.")
        ]
      },

      /* ============================================================ BPH: follow-up, referral, surgery */
      {
        id: "bph-surg", label: "BPH LO 4, 7-8", title: "BPH: follow-up, referral and surgery",
        objective: "BPH LO 4: Discriminate the differences between when to treat a BPH case and refer the case to urology. LO 7: Recall the gold standard surgical treatment for BPH and the risks/complications associated with the surgery. LO 8: Recall the indications for surgical intervention of BPH and be able to distinguish between when to use minimally invasive vs. invasive surgical treatment.",
        slides: [
          S(110, "BPH follow-up", {
            why: "<p>Re-evaluate <b>within 6 months</b> of starting a drug (response and side effects). After a BPH <b>procedure</b>, follow at least <b>1 year</b> with symptom scores, adverse event checks and optional PVR/uroflowmetry.</p>",
            q: [
              Q("When should a man starting a BPH drug be re-evaluated?", "Within 6 months", ["In 5 years", "Only if retention occurs", "Within 24 hours"], "Check response and side effects."),
              Q("How long should patients be followed after a BPH procedure?", "At least 1 year", ["1 week", "1 month", "Not at all"], "Late problems and retreatment need tracking.")
            ]
          }),
          S(111, "When to refer to urology", {
            pic: "<ul><li>Photo of a hand writing the word UROLOGY.</li></ul>",
            why: "<p>Refer: <b>outlet obstruction with upper tract injury</b> (<b>hydronephrosis, renal insufficiency</b>) or <b>lower tract injury</b> (<b>retention, recurrent infection, bladder decompensation</b>); symptoms with <b>autonomic or severe peripheral neuropathy</b>; symptoms after <b>invasive urethral or prostate treatment</b>; men <b>under 45</b>; <b>abnormal prostate exam</b>; <b>hematuria without infection (x2-3)</b>; <b>incontinence</b>; <b>severe symptoms (IPSS over 20)</b>.</p>",
            q: [
              Q("Which age is a reason to refer a man with LUTS?", "Under 45", ["Over 60", "Over 70", "Any age over 50"], "BPH-type symptoms in a young man suggest another cause."),
              Q("Which upper tract injuries from BPH need urology?", "Hydronephrosis and renal insufficiency", ["A simple renal cyst", "A normal ultrasound", "Mild proteinuria only"], "Obstruction is damaging the kidneys."),
              Q("Which lower tract injuries from BPH need urology?", "Urinary retention, recurrent infection, bladder decompensation", ["Mild nocturia", "Occasional urgency", "A weak stream only"], "These show the bladder is being harmed."),
              Q("Which IPSS score is a referral reason?", "Over 20", ["Under 8", "8-12", "Over 2"], "Severe symptoms go to urology.")
            ]
          }),
          S(112, "Indications for surgery", {
            pic: "<ul><li>Drawings of prostate anatomy (seminal vesicle, central zone, pre-prostatic sphincter, periurethral stroma, transition zone, peripheral zone, verumontanum, external sphincter, anterior fibromuscular stroma) and an enlarged median lobe.</li></ul>",
            why: "<p>Consider surgery for <b>persistent or progressive symptoms despite combination therapy for 12-24 months</b>. Indications: <b>moderate-severe chronic obstruction</b> hurting quality of life; <b>acute retention refractory to medical therapy</b>; <b>renal insufficiency from BPH</b> (surgery is the <b>treatment of choice</b>); a <b>median lobe</b> (preferentially surgical).</p>",
            q: [
              Q("After how long on combination therapy should persistent symptoms lead to surgery?", "12-24 months", ["2 weeks", "10 years", "3 days"], "The deck gives 12-24 months."),
              Q("What is the treatment of choice for renal insufficiency from BPH?", "Surgery", ["Finasteride", "Tamsulosin", "Observation"], "Relieving obstruction protects the kidneys."),
              Q("Which prostate configuration should preferentially be treated surgically?", "Median lobe", ["Small symmetric gland", "Peripheral nodule", "Calcified gland"], "A median lobe obstructs like a ball valve.")
            ]
          }),
          S(113, "TURP: the gold standard", {
            pic: "<ul><li>UpToDate drawing of TURP: a resectoscope with a diathermy loop in the prostatic urethra, irrigation fluid in and out; strips of prostatic adenoma are resected under direct vision and evacuated, and bleeding is controlled with electrocautery.</li></ul>",
            why: "<p><b>Transurethral resection of the prostate (TURP) = gold standard.</b> Notes: <b>monopolar</b> TURP passes electrocautery through a wire loop; <b>bipolar</b> keeps the current in the loop and has <b>fewer side effects</b> (less bleeding, fewer transfusions, less continuous bladder irrigation).</p>",
            q: [
              Q("What is the gold standard BPH surgery?", "TURP", ["Open prostatectomy", "Prostatic urethral lift", "TUMT"], "The deck names TURP the gold standard."),
              Q("Why is bipolar TURP preferred over monopolar?", "Fewer side effects: less bleeding, transfusion and irrigation", ["It needs no anesthesia", "It removes the whole prostate", "It never causes retrograde ejaculation"], "Containing the current reduces complications.")
            ]
          }),
          S(114, "Educating the TURP patient", {
            why: "<p><b>Antibiotic prophylaxis</b> (ciprofloxacin (Cipro) or TMP-SMX (Bactrim)); manage <b>antithrombotics</b> (bridge or short stop); explain complications; fast from the night before; <b>catheter 24-48 hours</b>; admission usually <b>2-3 days</b>; up to <b>6 weeks</b> off work or strenuous activity; <b>no sex for 4-6 weeks</b>.</p>",
            q: [
              Q("Which antibiotics are used as TURP prophylaxis?", "Ciprofloxacin (Cipro) or TMP-SMX (Bactrim)", ["Vancomycin or linezolid", "Azithromycin or doxycycline", "Metronidazole or clindamycin"], "They cover urinary pathogens."),
              Q("How long does the catheter usually stay after TURP?", "24-48 hours", ["2 weeks", "6 weeks", "No catheter is used"], "Short drainage while the prostatic bed settles."),
              Q("How long should a man avoid sex after TURP?", "4-6 weeks", ["1 day", "6 months", "No limit"], "The resection bed needs to heal.")
            ]
          }),
          S(115, "TURP complications", {
            why: "<p><b>Bleeding</b>; <b>post-prostatectomy (TURP) syndrome</b> (avoided with bipolar TURP); <b>sexual dysfunction (ED and retrograde ejaculation)</b>; <b>urethral stricture</b>; <b>urinary incontinence</b>. <b>Retrograde ejaculation</b> is the common one: about 3 of every 4 men after TURP or open prostatectomy.</p>",
            q: [
              Q("What is the most common complication of TURP?", "Retrograde ejaculation", ["Death", "Urethral stricture", "Permanent incontinence"], "It occurs in about three quarters of men."),
              Q("Which TURP complication is avoided with bipolar TURP?", "Post-TURP syndrome", ["Retrograde ejaculation", "Urethral stricture", "Bleeding entirely"], "Bipolar TURP uses safer irrigation."),
              Q("Which late TURP complication narrows the urethra?", "Urethral stricture", ["Retrograde ejaculation", "Post-TURP syndrome", "Floppy iris syndrome"], "Instrumentation can scar the urethra.")
            ]
          }),
          S(116, "Prostatic ablative therapies", {
            why: "<p><b>TUVP</b> (vaporization; electrodes improve hemostasis), <b>TUIP</b> (incision through the bladder neck and adenoma, <b>no tissue removed</b>, helps preserve <b>antegrade ejaculation</b>), <b>PVP</b> (laser vaporization), <b>laser enucleation</b>, <b>robot-assisted waterjet ablation</b> (spares vessels and capsule). <b>No longer recommended: TUMT</b> (microwave) and <b>TUNA</b> (needle ablation).</p>",
            q: [
              Q("Which two ablative therapies are no longer recommended?", "TUMT and TUNA", ["TURP and TUIP", "PVP and laser enucleation", "Waterjet ablation and TUVP"], "Microwave and needle ablation were dropped."),
              Q("Which procedure cuts the bladder neck without removing tissue and helps preserve antegrade ejaculation?", "TUIP", ["TURP", "Open prostatectomy", "PVP"], "An incision opens the outlet without resecting."),
              Q("Which ablative therapy uses a laser to vaporize tissue?", "Photoselective vaporization of the prostate (PVP)", ["TUIP", "TUNA", "Prostatic urethral lift"], "PVP uses laser energy.")
            ]
          }),
          S(117, "Minimally invasive surgical techniques (MIST)", {
            pic: "<ul><li>UroLift before-and-after picture: the prostatic lobes held apart by implants so the urethra is open.</li></ul>",
            why: "<p><b>Prostatic urethral lift</b> (anchors open the urethra), <b>temporary implanted prostatic devices</b> (stent removed in 5-7 days), <b>water vapor thermal therapy</b> (office, minimal anesthesia), <b>prostate artery embolization</b>, <b>drug-coated balloon</b> (new). Pros: <b>shorter recovery, lower erectile/ejaculatory risk</b>. Cons: <b>many develop acute retention right after</b>; relief and retreatment rates vary.</p>",
            q: [
              Q("What is the main advantage of MIST over TURP?", "Shorter recovery and lower risk of erectile or ejaculatory problems", ["More durable relief", "No risk of retention", "Better for huge glands"], "Less tissue destruction spares sexual function."),
              Q("What is a common early problem after MIST?", "Acute urinary retention right after the procedure", ["Post-TURP syndrome", "Retrograde ejaculation in every man", "Bladder cancer"], "Swelling briefly blocks the outlet."),
              Q("How does a prostatic urethral lift work?", "Anchors pull the lobes apart to open the urethra", ["It vaporizes tissue with a laser", "It removes the prostate", "It blocks the prostate artery"], "It mechanically holds the urethra open.")
            ]
          }),
          S(118, "Open prostatectomy", {
            why: "<p>One incision, usually <b>lower abdominal</b>, to remove prostate tissue: for a <b>severely enlarged</b> prostate or <b>complex cases</b> where less invasive options aren't ideal. Side effects: <b>incontinence, ED, retrograde ejaculation</b>, surgical risks (bleeding, clots, infection), larger incision, longer recovery.</p>",
            q: [
              Q("When is open prostatectomy chosen?", "Severely enlarged prostate or complex cases", ["Mild symptoms", "First-line for every man", "Prostatitis"], "Huge glands are removed through an incision."),
              Q("Which drawbacks does open prostatectomy have compared with TURP?", "Larger incision and longer recovery", ["No sexual side effects", "No bleeding risk", "Shorter hospital stay"], "Open surgery is more invasive.")
            ]
          })
        ],
        review: [
          Q("A 68-year-old has severe LUTS after 20 months of tamsulosin plus dutasteride. Next step?", "Refer for surgery", ["Add a decongestant", "Stop all treatment", "Third drug indefinitely"], "Failure after 12-24 months of combination therapy means surgery."),
          Q("A 61-year-old who failed drugs wants surgery but must protect ejaculation and return to work quickly; 40 g prostate. Option?", "Minimally invasive therapy such as a prostatic urethral lift", ["Open prostatectomy", "TURP", "TUMT"], "MIST spares ejaculation and recovers faster."),
          Q("After TURP a man notices dry orgasms. What is it?", "Retrograde ejaculation", ["Post-TURP syndrome", "Urethral stricture", "Infection"], "It is the most common TURP complication."),
          Q("A 74-year-old with BPH has new hydronephrosis and a rising creatinine. What does the deck call the treatment of choice?", "Surgery", ["Finasteride", "Fluids", "Alpha-blocker alone"], "Renal insufficiency from BPH is a surgical indication.")
        ]
      },

      /* ============================================================ Chronic urinary retention */
      {
        id: "cur", label: "Retention LO 1-3", title: "Chronic urinary retention: causes, diagnosis, treatment, complications",
        objective: "Chronic Urinary Retention LO 1: Recognize the factors that increase a patient's risk for developing chronic urinary retention. LO 2: Given a clinical vignette, identify chronic urinary retention based on clinical presentation and the general retention treatment plan. LO 3: Recall the potential complications associated with chronic urinary retention.",
        slides: [
          S(119, "Section: Chronic urinary retention", {
            why: "<p>Same two causes as overflow incontinence (<b>weak detrusor, blocked outlet</b>), but the focus is the <b>residual urine</b> itself and what it does to the bladder and kidneys over time.</p>"
          }),
          S(120, "CUR: definition", {
            why: "<p>Urine <b>accumulates</b> from <b>incomplete or inadequate emptying</b>; clinically relevant CUR is retention that would cause harm without treatment. Measured as the <b>post-void residual</b>. The two common causes: <b>detrusor underactivity</b> and <b>obstruction</b>. It is <b>gradual</b>, not acute or post-op retention.</p>",
            q: [
              Q("How is incomplete emptying measured?", "Post-void residual", ["Serum creatinine", "PSA", "Urine osmolality"], "PVR is the urine left after voiding."),
              Q("What are the two common causes of CUR?", "Detrusor underactivity and obstruction", ["Detrusor overactivity and UTI", "Stress leaks and prolapse", "Polyuria and diuretics"], "The pump is weak or the pipe is blocked."),
              Q("How does CUR differ from acute retention in onset?", "It develops gradually", ["It develops suddenly", "It only follows surgery", "It only follows anesthesia"], "CUR is a slow process.")
            ]
          }),
          S(121, "CUR: PVR definitions", {
            why: "<p><b>AUA</b>: CUR = <b>PVR over 300 mL persisting at least 6 months, documented on 2 or more occasions</b> (though no single value fits everyone). PVR: <b>normal 50-100 mL</b>, <b>over 200 mL abnormal</b>, <b>100-200 mL needs clinical correlation</b>.</p>",
            q: [
              Q("What is the AUA definition of chronic urinary retention?", "PVR over 300 mL for at least 6 months on 2 or more occasions", ["PVR over 50 mL once", "PVR over 100 mL for 1 week", "Any inability to void"], "A persistent high residual defines CUR."),
              Q("What is a normal PVR?", "50-100 mL", ["Over 200 mL", "300-500 mL", "Over 1 liter"], "A healthy bladder leaves little behind."),
              Q("What PVR is clearly abnormal?", "Over 200 mL", ["50 mL", "75 mL", "100 mL"], "Over 200 mL is abnormal."),
              Q("What does a PVR between 100 and 200 mL require?", "Clinical correlation", ["Immediate catheter", "Surgery", "Nothing ever"], "It is a gray zone.")
            ]
          }),
          S(122, "CUR: pathophysiology", {
            pic: "<ul><li>UpToDate drawing of the central and peripheral nervous system in the filling and voiding phases: input from the cerebrum and pontine micturition center; hypogastric nerve (T10-L2) to the detrusor and bladder neck; pelvic nerve and pudendal nerve (S2-S4) to the bladder and external sphincter.</li></ul>",
            why: "<p>Normal voiding = <b>coordinated urethral and pelvic floor relaxation, then bladder contraction</b>. The <b>pontine micturition center</b> triggers the reflex → the <b>external sphincter and pelvic floor relax</b> → urethral pressure drops → the <b>detrusor contracts</b>. CUR is a failure anywhere along that path.</p>",
            q: [
              Q("Where is the voiding reflex triggered?", "The pontine micturition center", ["The cerebellum", "The medulla's respiratory center", "The hypothalamus"], "The pons coordinates voiding."),
              Q("What must happen before the detrusor contracts in normal voiding?", "The sphincter and pelvic floor relax and urethral pressure drops", ["The ureters close", "The prostate contracts", "The bladder fills to 1 liter"], "Relaxation comes first, then contraction.")
            ]
          }),
          S(123, "Risk factors: detrusor underactivity", {
            why: "<p><b>Aging</b> (strength, flow, sensation fall; PVR itself not correlated with age), <b>diabetes</b>, <b>neurologic disorders</b> (lesion site sets the pattern: <b>MS, spinal cord injury, diabetic autonomic neuropathy, disc herniation/compression</b>), and <b>anticholinergic medications</b>: antihistamines, TCAs, antispasmodics, antiparkinsonian drugs, antipsychotics, vertigo drugs, bronchodilators, <b>overactive bladder drugs</b>.</p>",
            q: [
              Q("Which medication property is the main drug cause of detrusor underactivity?", "Anticholinergic effects", ["Beta-agonist effects", "Antiplatelet effects", "Statin effects"], "Anticholinergics weaken the detrusor."),
              Q("Which neurologic conditions cause CUR through detrusor underactivity?", "MS, spinal cord injury, diabetic autonomic neuropathy, disc herniation", ["Migraine, epilepsy, narcolepsy", "Bell's palsy and trigeminal neuralgia", "Essential tremor"], "Each disrupts bladder innervation."),
              Q("Which vertigo and breathing drugs are on the CUR risk list?", "Anticholinergic vertigo drugs and bronchodilators", ["Beta-blockers and nitrates", "Statins and aspirin", "Insulin and metformin"], "They carry anticholinergic effects.")
            ]
          }),
          S(124, "Risk factors: anatomic obstruction", {
            why: "<p><b>Bladder outlet obstruction (men more than women).</b> Anatomic = ↑ urethral pressure or resistance: <b>urethral distortion</b> (pelvic organ prolapse, BPH kinking), <b>external compression</b> (fibroids, BPH, <b>constipation</b>, malignancy), <b>intrinsic lesions</b> (strictures, diverticula, caruncles).</p>",
            q: [
              Q("Which sex has more bladder outlet obstruction?", "Men", ["Women", "Equal", "Children only"], "The prostate makes BOO more common in men."),
              Q("Which bowel problem can compress the urethra and cause CUR?", "Constipation", ["Diarrhea", "Hemorrhoids", "Irritable bowel without constipation"], "A full rectum presses on the urethra."),
              Q("Which is an intrinsic urethral lesion causing obstruction?", "Urethral caruncle, diverticulum or stricture", ["Fibroids", "Prolapse", "Constipation"], "These sit in the urethra itself.")
            ]
          }),
          S(125, "Risk factors: functional obstruction", {
            why: "<p><b>Functional</b> obstruction = abnormal periurethral muscle contraction or <b>failure to relax</b> the urethra, pelvic floor or bladder neck; it <b>requires urodynamics</b> to diagnose: <b>dysfunctional voiding, detrusor sphincter dyssynergia, Fowler's syndrome, bladder neck obstruction</b>.</p>",
            q: [
              Q("Which test is required to diagnose functional obstruction?", "Urodynamics", ["CT", "Urinalysis", "PSA"], "Only pressure-flow testing shows the failure to relax."),
              Q("Which is a functional cause of outlet obstruction?", "Fowler's syndrome", ["BPH", "Fibroids", "Urethral stricture"], "The urethral sphincter fails to relax.")
            ]
          }),
          S(126, "Picture: CUR from a urethral diverticulum", {
            pic: "<ul><li>Drawing of a female urethral diverticulum below the bladder (uterus, rectum, vagina, urethra labeled) and an X-ray with an arrow at the diverticulum.</li></ul>",
            why: "<p>A <b>urethral diverticulum</b> is an outpouching of the urethra: one of the <b>intrinsic</b> lesions that can obstruct emptying in women.</p>",
            q: [
              Q("A urethral diverticulum is which kind of obstruction?", "Intrinsic urethral lesion", ["External compression", "Functional obstruction", "Detrusor underactivity"], "It is part of the urethra itself.")
            ]
          }),
          S(127, "Picture: CUR from BPH and urethral stricture", {
            pic: "<ul><li>Retrograde urethrogram showing a narrowed urethra (arrows); drawings of a normal prostate vs benign prostatic hyperplasia squeezing the urethra; drawing of a urethral stricture slowing the flow of urine.</li></ul>",
            why: "<p>Two male causes side by side: <b>BPH</b> squeezes the prostatic urethra from outside; a <b>stricture</b> narrows the urethra from scar inside. Both raise outflow resistance and can lead to CUR.</p>",
            q: [
              Q("How does a urethral stricture cause retention?", "Scar narrows the urethra from inside", ["It compresses the urethra from outside", "It weakens the detrusor", "It causes polyuria"], "It is an intrinsic urethral lesion.")
            ]
          }),
          S(128, "CUR: clinical presentation", {
            why: "<p>Partial or slow voiding, or unable to void. <b>Usually NOT painful</b> (unlike acute retention). Sensation: <b>incomplete emptying</b>, <b>reduced urge</b>. Stream: <b>slow or intermittent</b>. Voiding: <b>hesitancy, straining</b>, needing to <b>splint</b> (reduce a vaginal bulge). With minimal detrusor function: <b>overflow incontinence</b>.</p>",
            q: [
              Q("Is chronic urinary retention usually painful?", "No", ["Yes, severely", "Only at night", "Only in men"], "Painless retention contrasts with acute retention."),
              Q("What does splinting mean in CUR?", "Reducing a vaginal bulge to start the stream", ["Pressing on the bladder to stop leaks", "Lying down to void", "Holding the breath"], "Lifting the prolapse unkinks the urethra."),
              Q("Which incontinence type appears in CUR with minimal detrusor function?", "Overflow incontinence", ["Stress incontinence", "Urgency incontinence", "Functional incontinence"], "A bladder that can't squeeze spills when full.")
            ]
          }),
          S(129, "CUR: complications", {
            why: "<p><b>Infection</b> (stagnant urine) and <b>elevated bladder pressures</b>. Both can cause <b>upper-tract injury</b> and <b>impaired renal function</b>.</p>",
            q: [
              Q("What two complications of CUR lead to upper-tract injury?", "Infection and elevated bladder pressure", ["Stones and cancer", "Stress leaks and prolapse", "Hypertension and gout"], "Both damage the kidneys over time."),
              Q("Why does CUR cause infection?", "Retained, stagnant urine", ["Low estrogen", "Prostate cancer", "Diuretic use"], "Urine that sits lets bacteria grow.")
            ]
          }),
          S(130, "CUR: diagnosis", {
            pic: "<ul><li>Ultrasound bladder scan image measuring a distended bladder.</li></ul>",
            why: "<p>Confirm an <b>elevated PVR</b>: collect within <b>10 minutes</b> of voiding; <b>repeat an abnormal test</b> (a single one isn't reliable). <b>Bladder scan</b>: less invasive, more comfortable, <b>less accurate in obesity</b>. Add <b>UA and culture</b> (rule out UTI), <b>renal ultrasound</b> if upper-tract back-up is a concern, and a <b>pelvic/GU exam plus focused neuro exam</b>.</p>",
            q: [
              Q("Within how long after voiding should a PVR be measured?", "10 minutes", ["1 hour", "6 hours", "24 hours"], "The bladder refills if you wait."),
              Q("Why repeat an abnormal PVR?", "A single test is not highly reliable", ["To screen for cancer", "To check the PSA", "Because the first is always wrong"], "Confirm before diagnosing."),
              Q("When is a bladder scan less accurate?", "In obese patients", ["In thin patients", "In women", "In the morning"], "Body habitus distorts the ultrasound."),
              Q("When is a renal ultrasound added in CUR?", "When upper-tract back-up of urine is a concern", ["Always first", "Never", "Only to measure the prostate"], "It looks for hydronephrosis.")
            ]
          }),
          S(131, "CUR: next steps", {
            why: "<p><b>Office</b>: treat suspected causes you can (UTI, a <b>pessary</b> for prolapse), then likely <b>refer to urology</b>. <b>ER/inpatient</b>: treat the acute need, then refer or consult urology. Urology may order <b>urodynamics</b>, <b>cystourethroscopy</b>, video urodynamics, pelvic floor EMG (less reliable for periurethral muscle).</p>",
            q: [
              Q("What can the office provider do for CUR from prolapse before referral?", "Place a pessary", ["Start oxybutynin", "Order a PSA", "Prescribe a diuretic"], "Supporting the prolapse can relieve obstruction."),
              Q("What is the usual office plan after treating a found cause of CUR?", "Refer to urology", ["Discharge from care", "Start a decongestant", "Repeat PVR in 5 years"], "Urology manages ongoing retention.")
            ]
          }),
          S(132, "CUR: two things to treat", {
            why: "<p>Every CUR plan treats <b>two things</b>: the <b>urinary retention</b> itself and the <b>etiology</b> causing it.</p>",
            q: [
              Q("What are the two things to treat in CUR?", "The retention and its cause", ["The pain and the fever", "The PSA and the prostate", "Only the cause"], "Drain the bladder and fix why it won't empty.")
            ]
          }),
          S(133, "Treating the retention", {
            why: "<p><b>Can't void at all</b> → <b>catheterize</b>: indwelling, clean intermittent self-catheterization, or suprapubic. <b>Incomplete emptying</b> → <b>CISC</b>: reduces detrusor injury and keeps high pressure off the upper tract; requires adequate <b>cognition and mobility</b>. <b>Observation</b> is possible with <b>low filling pressures and no upper-tract injury</b> on imaging.</p>",
            q: [
              Q("What is done for a patient with CUR who is completely unable to void?", "Bladder catheterization", ["Observation", "Bethanechol alone", "Kegels"], "Complete retention needs drainage."),
              Q("What does clean intermittent self-catheterization require of the patient?", "Adequate cognition and mobility", ["A PSA under 4", "Age under 40", "A normal creatinine"], "The patient must be able to self-cath."),
              Q("Which CUR patients can be observed?", "Low filling pressures and no upper-tract injury on imaging", ["High pressures and hydronephrosis", "Rising creatinine", "Recurrent UTIs"], "Safe pressures and healthy kidneys allow watching.")
            ]
          }),
          S(134, "Treating detrusor underactivity", {
            why: "<p><b>No universally effective treatment.</b> Usually <b>CISC</b> if mobile and cognitively able. <b>Urology</b> may consider <b>sacral neuromodulation</b> or an intraurethral valve-pump. <b>Ineffective: medications and increased abdominal pressure</b> (straining).</p>",
            q: [
              Q("Which treatments does the deck call ineffective for detrusor underactivity?", "Medications and increasing abdominal pressure", ["Clean intermittent catheterization", "Sacral neuromodulation", "Urology referral"], "No drug reliably makes a weak detrusor contract."),
              Q("Which procedure might urology try for detrusor underactivity?", "Sacral neuromodulation", ["TURP", "Mid-urethral sling", "Bladder neck sling"], "Neuromodulation can help some underactive bladders.")
            ]
          }),
          S(135, "Treating obstruction", {
            why: "<p><b>Anatomic</b> obstruction (prolapse, urethral stricture, mass or tumor, foreign body): retention <b>usually resolves once the obstruction is corrected</b>, particularly in <b>women with adequate detrusor function</b>.</p>",
            q: [
              Q("What usually happens to retention after an anatomic obstruction is corrected?", "It resolves, especially with good detrusor function", ["It always persists", "It turns into stress incontinence", "It requires lifelong catheters"], "Remove the blockage and the bladder empties."),
              Q("Which is an anatomic cause of obstruction listed for treatment?", "A urethral foreign body", ["Diabetic neuropathy", "Multiple sclerosis", "Anticholinergic drugs"], "Foreign bodies, strictures, masses and prolapse are anatomic.")
            ]
          }),
          S(136, "The end", {
            why: "<p>Tie it together: <b>stress</b> = outlet, <b>urge</b> = overactive detrusor, <b>overflow/CUR</b> = weak detrusor or blocked outlet. <b>BPH</b> is the big male outlet problem: lifestyle → <b>alpha-blocker</b> → add <b>5-ARI</b> (big, severe) or <b>anticholinergic</b> (irritative, low PVR) → <b>TURP</b> or MIST.</p>"
          })
        ],
        review: [
          Q("An 80-year-old man has a slow stream, no pain, and PVRs of 350 and 410 mL six months apart. Diagnosis?", "Chronic urinary retention", ["Acute urinary retention", "Stress incontinence", "Overactive bladder"], "A painless, persistent PVR over 300 mL is CUR."),
          Q("A 42-year-old with MS and CUR (PVR 500 mL) has good hands and cognition. Best treatment of the retention?", "Clean intermittent self-catheterization", ["Bethanechol alone", "Observation", "Oxybutynin"], "CISC protects the bladder and kidneys."),
          Q("A woman with CUR has 4 UTIs a year and new hydronephrosis. Which complications are these?", "Infection and high-pressure upper-tract injury", ["Stress incontinence and prolapse", "Bladder cancer and stones", "Polyuria and hyponatremia"], "Stagnant urine and pressure harm the kidneys."),
          Q("A woman with CUR from a large prolapse is seen in the office. First step?", "Pessary, then refer to urology", ["Oxybutynin", "Mid-urethral sling", "Observation only"], "Treat what you can, then refer.")
        ]
      }
    ]
  });
})();
