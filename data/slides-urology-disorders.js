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
              Q("Which bladder muscle contracts to empty the bladder?", "The detrusor", ["The trigone", "The external sphincter", "The urogenital diaphragm"], "The detrusor is the smooth muscle that makes up the bladder wall; when it contracts (parasympathetic signal) it raises bladder pressure and pushes urine out. The trigone is a sensory area on the bladder floor, and the external sphincter and urogenital diaphragm hold urine in rather than push it out."),
              Q("In a man, which gland surrounds the urethra just below the bladder?", "The prostate", ["The bulbourethral gland", "The seminal vesicle", "The epididymis"], "The prostate wraps around the first part of the urethra right below the bladder neck. That position is why an enlarged prostate squeezes the urethra and causes obstruction and overflow. The bulbourethral glands sit lower, and the seminal vesicles and epididymis aren't around the urethra.")
            ]
          }),
          S(3, "Incontinence: definition and impact", {
            why: "<p><b>Involuntary leakage of urine.</b> Common and <b>undertreated</b>: patients stay quiet from embarrassment, not knowing treatment exists, or fear of surgery. It hurts quality of life, sexual function and health, and burdens caregivers. So <b>ask</b>.</p>",
            q: [
              Q("What is urinary incontinence?", "Involuntary leakage of urine", ["Inability to void", "Painful urination", "Waking at night to void"], "Incontinence means urine escapes when the person didn't intend it to. Being unable to void is retention, painful urination is dysuria, and waking to void is nocturia, which are different problems."),
              Q("Why is incontinence undertreated?", "Patients are embarrassed, don't know treatment exists or fear surgery", ["It is always untreatable", "It only affects children", "Providers can't diagnose it"], "Many patients never mention leaking because they're embarrassed, think it's a normal part of aging, don't know it can be treated, or fear surgery. That's why clinicians should ask about it directly. It's very treatable.")
            ]
          }),
          S(4, "Incontinence: epidemiology", {
            why: "<p>Very common in pregnancy and climbs with age. Leakage <b>worsened over time with weight gain and the transition into menopause</b>. <b>Men are half as likely to seek help</b>, and it carries a bigger emotional and social impact for them. (The percentages aren't in the LOs.)</p>",
            q: [
              Q("Which two factors were linked to worsening leakage over time in women?", "Weight gain and transition into menopause", ["Exercise and weight loss", "Caffeine cessation and smoking cessation", "Cesarean delivery and nulliparity"], "In the Nurses' Health Study, leakage got worse in women who gained weight (more pressure on the bladder and pelvic floor) and who went through menopause (less estrogen to support the urethra and vaginal tissues)."),
              Q("How do men compare with women in seeking help for incontinence?", "Men are about half as likely to seek help", ["Men seek help twice as often", "Men and women seek help equally", "Men always seek help right away"], "Men are about half as likely as women to seek help for incontinence, so it's easy to miss unless you ask. That under-reporting is part of why it's undertreated.")
            ]
          }),
          S(5, "Female risk factors", {
            why: "<p><b>Age</b>, <b>obesity</b> (about triple the odds), <b>parity</b>, <b>vaginal delivery</b> (stress type), <b>family history</b> (urgency type), possibly non-Hispanic white race, plus smoking, caffeine, constipation, diabetes, stroke, depression, GU syndrome of menopause, HRT, GU surgery, dementia and radiation.</p>",
            q: [
              Q("Which mode of delivery raises the risk of stress incontinence?", "Vaginal delivery", ["Cesarean delivery", "Water birth", "Induced labor only"], "Vaginal delivery stretches and can injure the pelvic floor muscles, nerves and the tissues that support the urethra. Without that support, the urethra moves down with coughing and leaks, which is stress incontinence. Cesarean delivery avoids that trauma."),
              Q("A family history especially raises the risk of which type in women?", "Urgency incontinence", ["Stress incontinence", "Overflow incontinence", "Functional incontinence"], "Urgency incontinence (an overactive detrusor) tends to run in families, so a family history especially raises that risk. Stress incontinence is driven more by childbirth and obesity."),
              Q("Which body habitus nearly triples the odds of incontinence?", "Obesity", ["Low BMI", "Tall stature", "Short stature"], "Extra abdominal weight constantly pushes down on the bladder and pelvic floor, raising bladder pressure and weakening support, so obesity nearly triples the odds of incontinence. Weight loss is part of treatment.")
            ]
          }),
          S(6, "Male risk factors", {
            why: "<p>Age, obesity, <b>prostate disease</b>, UTIs, physical limitations, <b>neurologic disease</b>, constipation, depression, HTN, diabetes, sleep apnea. Two cause <b>stress</b> incontinence specifically: <b>previous prostate surgery</b> and <b>pelvic trauma</b> (both injure the sphincter).</p>",
            q: [
              Q("Which two male risk factors are tied to stress incontinence?", "Previous prostate surgery and pelvic trauma", ["Sleep apnea and hypertension", "Diabetes and depression", "UTIs and constipation"], "Prostate surgery (TURP or radical prostatectomy) and pelvic trauma can damage the urethral sphincter, so the outlet can't stay closed when abdominal pressure rises. That's stress incontinence in men."),
              Q("Which sleep disorder is on the male incontinence risk list?", "Sleep apnea", ["Narcolepsy", "Insomnia only", "Restless legs only"], "Sleep apnea is on the male risk list; it's linked to nocturia because the pressure swings of obstructed breathing increase nighttime urine production (standard teaching for the mechanism). Narcolepsy, insomnia and restless legs aren't listed.")
            ]
          }),
          S(7, "Etiology: the main types", {
            why: "<p>Continence needs two things: <b>intact micturition physiology</b> (lower urinary tract, pelvis, nerves) and the <b>functional ability to toilet yourself</b>. Main types: <b>stress, urgency, overflow, mixed</b>. The notes add a 5th: <b>functional</b> incontinence, where the bladder works but a disability keeps the person from reaching the toilet in time.</p>",
            q: [
              Q("What two things does continence depend on?", "Intact micturition physiology and the functional ability to toilet oneself", ["A normal PSA and a normal UA", "Normal kidneys and normal ureters", "Estrogen and testosterone"], "Staying dry needs a working bladder and outlet with intact nerves, plus the ability to get to the toilet in time (mobility, dexterity, cognition). A perfect bladder still leaks if a patient can't get up and reach the bathroom."),
              Q("What is functional incontinence?", "The bladder works but the person physically can't reach the toilet in time", ["Leakage from detrusor overactivity", "Leakage from a fistula", "Leakage only with coughing"], "In functional incontinence, the bladder and urethra work normally, but a physical or cognitive problem (like arthritis, a walker or dementia) keeps the person from getting to the toilet in time. The other choices are bladder or outlet problems.")
            ]
          }),
          S(8, "Stress incontinence", {
            why: "<p>Leakage with <b>rising intra-abdominal pressure</b> (exertion, sneeze, cough, laugh) <b>without a bladder contraction</b>. Most common type in <b>younger women</b> (peak 45-49). Mechanisms: <b>urethral hypermobility</b> and <b>intrinsic sphincteric deficiency</b>; causes: childbirth, obesity, chronic cough, hormone changes. In men: poor sphincter function, and <b>prostate surgery (TURP, radical prostatectomy) is the most common cause</b>.</p>",
            q: [
              Q("What happens to the bladder during a stress leak?", "It does not contract; abdominal pressure overcomes the urethra", ["It contracts involuntarily", "It is overdistended", "It is infected"], "In stress incontinence the bladder stays quiet. A cough, sneeze or laugh raises abdominal pressure above what a weak urethra or sphincter can hold, so urine is pushed out. Bladder spasms are urgency, and an overfull bladder is overflow."),
              Q("Which two mechanisms cause female stress incontinence?", "Urethral hypermobility and intrinsic sphincteric deficiency", ["Detrusor overactivity and inflammation", "Detrusor underactivity and fibrosis", "Bladder stones and tumors"], "In women, stress leaks happen either because the urethra loses its support and drops with pressure (urethral hypermobility) or because the sphincter itself is weak (intrinsic sphincteric deficiency). Detrusor problems cause urgency or overflow instead."),
              Q("What is the most common cause of stress incontinence in men?", "Prostate surgery", ["BPH", "Prostatitis", "Diabetes"], "In men, the most common cause of stress incontinence is prostate surgery (radical prostatectomy or TURP), which can injure the urethral sphincter. BPH typically causes obstruction and overflow, not stress leakage.")
            ]
          }),
          S(9, "Urgency incontinence: mechanism", {
            why: "<p>An <b>urge immediately before or with leakage</b>: the bladder squeezes at the wrong time, no matter how full. Linked to <b>uninhibited contractions = detrusor overactivity</b>, from a defect in <b>afferent sensory signaling</b> (bladder → spinal cord/brain), central processing, and/or the detrusor itself. The mechanism is poorly understood.</p>",
            q: [
              Q("What is the hallmark of urgency incontinence?", "An urge immediately before or with the leak", ["Leakage only with coughing", "Continuous dribbling", "Leakage only when lying down"], "In urgency incontinence the patient feels a sudden, strong need to void and then leaks before or as they reach the toilet. Leaking only with coughing is stress, and continuous dribbling suggests overflow."),
              Q("What detrusor problem underlies urgency incontinence?", "Detrusor overactivity (uninhibited contractions)", ["Detrusor underactivity", "Detrusor fibrosis", "Normal detrusor with a weak sphincter"], "Urgency incontinence comes from detrusor overactivity: the bladder muscle contracts at the wrong times, often regardless of how full it is. An underactive detrusor causes retention and overflow instead."),
              Q("What do afferent neurons carry from the bladder?", "Sensory signals to the spinal cord and brain", ["Motor signals to the detrusor", "Hormones to the kidney", "Signals to the external sphincter"], "Afferent nerves carry sensory information toward the central nervous system, so bladder afferents send the \"I'm filling\" signal to the spinal cord and brain. Motor (efferent) signals go the other way, to the detrusor.")
            ]
          }),
          S(10, "Urgency incontinence: who and causes", {
            pic: "<ul><li>Cartoon of two people rushing to bathroom doors; drawing comparing stress (relaxed pelvic floor, increased abdominal pressure) with urge (bladder oversensitivity from infection, neurological disorders).</li></ul>",
            why: "<p><b>More common in older women.</b> Causes: <b>neurologic disorders</b>, <b>bladder inflammation</b> (such as infection), bladder abnormalities, an altered bladder microbiome, or <b>idiopathic</b>.</p>",
            q: [
              Q("Urgency incontinence is more common in which group?", "Older women", ["Younger women", "Teen boys", "Pregnant women only"], "Detrusor overactivity becomes more common with age, so urgency incontinence is typical of older women. Younger women more often have stress incontinence."),
              Q("Which cause of urgency incontinence should you rule out with a UA?", "Bladder inflammation from infection", ["Urethral hypermobility", "BPH", "Pelvic trauma"], "Infection inflames the bladder lining, which makes the bladder irritable and contract early, mimicking urgency incontinence. A urinalysis is a quick way to find and treat that reversible cause first.")
            ]
          }),
          S(11, "Overactive bladder", {
            why: "<p><b>OAB</b> = urgency, <b>with or without</b> incontinence, often with <b>nocturia and frequency</b>. \"Urgency incontinence\" and \"OAB with incontinence\" are used interchangeably and treated largely the same; later treatments differ, but by then a specialist is in charge.</p>",
            q: [
              Q("What defines overactive bladder?", "Urgency with or without incontinence, often with frequency and nocturia", ["Leakage only with coughing", "A high post-void residual", "Painless hematuria"], "Overactive bladder is a syndrome built around urgency: a sudden need to void, with or without leaking, usually with frequency and nocturia. Leakage with coughing is stress incontinence, and a high PVR suggests retention."),
              Q("How is OAB with incontinence treated compared with urgency incontinence?", "Largely the same", ["With surgery only", "With antibiotics", "With a pessary"], "Overactive bladder with incontinence and urgency incontinence are essentially the same problem (detrusor overactivity), so they're treated the same way: behavioral therapy first, then medications. Surgery, antibiotics and pessaries treat other things.")
            ]
          }),
          S(12, "Overflow incontinence: presentation", {
            why: "<p>From <b>impaired detrusor contractility and/or bladder outlet obstruction</b>: the bladder never empties. <b>Men</b>: classically <b>nocturnal enuresis</b> (pelvic floor relaxes at night over a very full bladder). <b>Women</b>: <b>continuous leakage or dribbling</b>. Also weak/intermittent stream, hesitancy, frequency, nocturia. A very full bladder can leak with a cough or set off small contractions, mimicking stress or urgency.</p>",
            q: [
              Q("What is the classic overflow presentation in men?", "Nocturnal enuresis", ["Leakage with sneezing", "Leakage after a sudden urge", "Painful urination"], "In men with overflow, the bladder is chronically overfull. At night the pelvic floor relaxes, and the overfull bladder spills, causing bedwetting (nocturnal enuresis). Sneeze leaks are stress, and urge leaks are detrusor overactivity."),
              Q("What is the typical overflow presentation in women?", "Continuous leakage or dribbling with incomplete emptying", ["Leakage only with exercise", "Leakage only with urgency", "No leakage at all"], "In women with overflow, the bladder never empties completely, so it's always near capacity and urine dribbles out continuously. That's different from stress (with exertion) or urgency (after a sudden need)."),
              Q("How can overflow mimic stress or urgency incontinence?", "A very full bladder leaks with a cough or triggers small contractions", ["It never can", "It always causes a fever", "It relaxes the sphincter permanently"], "An overfull bladder sits at its limit, so a cough can push urine out (mimicking stress), and stretched muscle can fire small contractions (mimicking urgency). That's why checking a post-void residual matters before treating.")
            ]
          }),
          S(13, "Overflow: detrusor underactivity", {
            why: "<p>The pump is weak: <b>age</b>, impaired urothelial sensation, smooth muscle <b>damage/fibrosis</b>, <b>low estrogen</b>, <b>peripheral neuropathy (diabetes, B12 deficiency, alcoholism)</b>, and <b>spinal cord disease</b> hitting the detrusor efferent nerves (<b>MS, spinal stenosis</b>). Leaks come <b>without warning</b>, often with <b>position changes</b>.</p>",
            q: [
              Q("Which neuropathies cause detrusor underactivity?", "Diabetes, B12 deficiency and alcoholism", ["Guillain-Barre, lupus and gout", "Carpal tunnel and sciatica", "Migraine and epilepsy"], "Diabetes, B12 deficiency and alcoholism all cause peripheral neuropathy, which damages the nerves that sense fullness and trigger detrusor contraction. The bladder becomes weak and overfills."),
              Q("Which spinal conditions cause detrusor underactivity?", "Multiple sclerosis and spinal stenosis", ["Scoliosis and kyphosis", "Whiplash and spondylosis", "Osteoporosis and Paget's"], "Multiple sclerosis and spinal stenosis can damage the spinal cord pathways (detrusor efferent nerves) that tell the bladder to contract, so it can't empty properly."),
              Q("When do leaks from detrusor underactivity often happen?", "With no warning, often with changes in position", ["Only after a strong urge", "Only during coughing", "Only during sleep in women"], "With an underactive detrusor, the bladder fills silently without a strong urge, so leaks come without warning, often when the patient changes position and the pressure shifts. A strong urge is the urgency picture.")
            ]
          }),
          S(14, "Overflow: bladder outlet obstruction", {
            why: "<p>The pipe is squeezed, usually by <b>external compression</b>: <b>fibroids, advanced prolapse</b>, <b>overcorrection</b> of the urethra by prior pelvic floor surgery, <b>tumors, BPH, urethral stricture</b>, uterine incarceration. Clues: <b>intermittent or slow stream, hesitancy, incomplete emptying</b>; <b>women strain</b> to void.</p>",
            q: [
              Q("How do most causes of bladder outlet obstruction work?", "External compression of the urethra", ["Detrusor fibrosis", "Spinal cord damage", "Sensory loss"], "Most outlet obstruction comes from something squeezing the urethra from outside, like fibroids, an advanced prolapse, a tumor or an enlarged prostate. Detrusor fibrosis and nerve damage cause underactivity instead."),
              Q("Which prior surgery can cause outlet obstruction in women?", "Pelvic floor surgery that overcorrected the urethra", ["Cholecystectomy", "Appendectomy", "Thyroidectomy"], "A pelvic floor (anti-incontinence) repair that pulls the urethra up too tightly can kink it and obstruct outflow. Gallbladder, appendix or thyroid surgery don't affect the urethra."),
              Q("What do women with outlet obstruction often need to do to void?", "Strain", ["Lie flat", "Drink more fluid", "Stand up"], "When something blocks the urethra, the bladder's own push isn't enough, so women add abdominal pressure by straining to force urine past the obstruction. Lying down or drinking more won't help.")
            ]
          }),
          S(15, "Picture: types of incontinence", {
            pic: "<ul><li>Urinary incontinence in men: normal; stress (e.g. after prostate gland removed); urge (e.g. overactive bladder); overflow (blocked urethra e.g. in BPH).</li><li>Some common types: overflow (urethral blockage, bladder unable to empty properly), stress (relaxed pelvic floor, increased abdominal pressure), urge (bladder oversensitivity from infection, neurological disorders).</li></ul>",
            why: "<p>One picture per type: <b>stress</b> = pressure from above pushes urine past a weak outlet (after prostate removal); <b>urge</b> = an oversensitive bladder squeezes on its own (infection, nerves); <b>overflow</b> = a blocked urethra (BPH) or weak bladder keeps it full until it spills.</p>",
            q: [
              Q("In the picture, which male incontinence type follows prostate gland removal?", "Stress incontinence", ["Urge incontinence", "Overflow incontinence", "Functional incontinence"], "Removing the prostate can damage the urethral sphincter, so pressure from coughing or lifting pushes urine out: stress incontinence. Urge and overflow come from the bladder or a blocked outlet."),
              Q("In the picture, which type comes from a blocked urethra in BPH?", "Overflow incontinence", ["Stress incontinence", "Urge incontinence", "Mixed incontinence"], "An enlarged prostate (BPH) blocks the urethra, so the bladder can't empty, overfills and spills: overflow incontinence. Stress incontinence follows prostate surgery instead.")
            ]
          }),
          S(16, "Incontinence in a nutshell", {
            why: "<p>Memorize this slide: <b>Stress</b> = leakage with ↑ abdominal pressure from <b>urethral or sphincter dysfunction</b>. <b>Urge</b> = <b>detrusor overactivity</b>. <b>Overflow</b> = <b>detrusor underactivity and/or bladder outlet obstruction</b>.</p>",
            q: [
              Q("Which structure fails in stress incontinence?", "The urethra or sphincter", ["The detrusor (too active)", "The detrusor (too weak)", "The ureter"], "Stress incontinence is an outlet failure: the urethra or its sphincter can't hold against rising abdominal pressure. The detrusor is normal. An overactive detrusor causes urge, and a weak one causes overflow."),
              Q("Which type is due to detrusor overactivity?", "Urge incontinence", ["Stress incontinence", "Overflow incontinence", "Functional incontinence"], "Urge incontinence comes from detrusor overactivity: the bladder contracts involuntarily, creating sudden urgency and leakage. Stress is a weak outlet, and overflow is a weak detrusor or blocked outlet."),
              Q("Which type is due to detrusor underactivity and/or outlet obstruction?", "Overflow incontinence", ["Urge incontinence", "Stress incontinence", "Mixed incontinence"], "Overflow happens when the bladder can't empty, either because the detrusor is too weak to push (underactivity) or because the outlet is blocked (obstruction). The bladder overfills and spills.")
            ]
          }),
          S(17, "Mixed incontinence", {
            pic: "<ul><li>Drawing of mixed incontinence: a bladder showing both stress (pressure from above) and urge (detrusor contraction) leakage.</li></ul>",
            why: "<p>Both <b>stress</b> and <b>urgency</b> symptoms: leaks with cough, laugh or exercise <b>and</b> after sudden urges, while sleeping, after a small drink, or when <b>touching or hearing running water</b>.</p>",
            q: [
              Q("What is mixed incontinence?", "Symptoms of both stress and urgency incontinence", ["Stress plus overflow", "Urgency plus functional", "Leakage of urine and stool"], "Mixed incontinence means a patient has both stress leaks (with coughing or exertion) and urgency leaks (after a sudden urge). Treatment usually targets whichever bothers her most first."),
              Q("Which trigger signals the urgency part of mixed incontinence?", "Hearing or touching running water", ["Coughing", "Lifting", "Laughing"], "Hearing or touching running water is a classic trigger for detrusor contractions, so leaking then signals the urgency component. Coughing, lifting and laughing raise abdominal pressure, which is the stress component.")
            ]
          })
        ],
        review: [
          Q("A 47-year-old mother of three leaks when she sneezes; no urge. Which type, and what fails?", "Stress: the urethra or sphincter", ["Urge: the detrusor", "Overflow: the detrusor", "Functional: mobility"], "Leaking with a sneeze and no urge means abdominal pressure is overcoming a weak outlet, so it's stress incontinence from urethral or sphincter dysfunction, likely from childbirth. The detrusor isn't contracting."),
          Q("A 79-year-old diabetic man with BPH wets the bed and dribbles all day. Which type?", "Overflow incontinence", ["Stress incontinence", "Urge incontinence", "Functional incontinence"], "A man with BPH and diabetes has both a blocked outlet and a likely weak, neuropathic bladder. The bladder stays overfull, so it spills at night (bedwetting) and dribbles all day: overflow incontinence."),
          Q("A 72-year-old woman leaks after a sudden urge on the way to the bathroom. Which mechanism?", "Detrusor overactivity", ["Urethral hypermobility", "Detrusor underactivity", "Outlet obstruction"], "Leaking after a sudden urge on the way to the bathroom is urgency incontinence, caused by detrusor overactivity (uninhibited contractions), which is common in older women. Urethral hypermobility causes stress leaks.")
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
              Q("Which screening question points to stress incontinence?", "Do you ever leak urine when you cough, laugh, or exercise?", ["Do you ever leak urine on the way to the bathroom?", "Do you wake up at night to urinate?", "Does it burn when you urinate?"], "Leaking with coughing, laughing or exercise means abdominal pressure is overcoming the outlet, which is stress incontinence. Leaking on the way to the bathroom points to urgency."),
              Q("Which screening question points to urgency incontinence?", "Do you ever leak urine on the way to the bathroom?", ["Do you ever leak urine when you cough?", "Do you ever leak when you laugh?", "Do you ever leak when you exercise?"], "Leaking before reaching the toilet means a strong urge came first and the bladder contracted too soon, which is urgency incontinence. Coughing, laughing and exercise point to stress.")
            ]
          }),
          S(19, "History", {
            why: "<p><b>Classify the type</b>, then hunt for systemic causes: UTI, lifelong vs sudden onset, pelvic pain or hematuria without UTI, gait change or new leg weakness, neuro symptoms, advanced prolapse, bowel and sexual function. Also <b>medications</b>, prostate history, <b>alcohol and caffeine</b>, a <b>voiding diary</b>, and the impact on quality of life.</p>",
            q: [
              Q("Which history tool records the timing and volume of voids and leaks?", "A voiding diary", ["An IPSS score", "A PHQ-9", "A pain diary"], "A voiding diary records when and how much the patient drinks, voids and leaks over a few days. It shows the pattern (stress, urgency, nocturnal polyuria) and fluid habits like late-night caffeine. IPSS is for BPH symptoms, and PHQ-9 screens for depression."),
              Q("Which new symptoms in an incontinent patient suggest a neurologic cause?", "Gait change or new leg weakness", ["Hot flashes", "Dry eyes", "Heartburn"], "New gait changes or leg weakness suggest a spinal cord or brain problem (like cord compression or MS) that's also affecting the bladder's nerves. That needs a neurologic workup rather than simple incontinence treatment.")
            ]
          }),
          S(20, "Drugs and the bladder: allergy, analgesic, anticholinergic", {
            why: "<p>Voiding needs the <b>detrusor to contract while the sphincter relaxes</b>; raising internal sphincter tone narrows the opening (slide notes). <b>1st-gen antihistamines</b> (diphenhydramine, hydroxyzine) ↓ contractility. <b>Decongestants</b> (pseudoephedrine, phenylephrine) ↑ sphincter tone. <b>Opioids</b> ↓ fullness sensation and ↑ sphincter tone. <b>Benzodiazepines</b> relax muscle → ↓ contractility → retention. <b>Antimuscarinics</b> ↓ contractility.</p>",
            q: [
              Q("How do decongestants like pseudoephedrine affect the bladder?", "They increase sphincter tone", ["They decrease detrusor contractility", "They increase urine production", "They decrease sphincter tone"], "Decongestants like pseudoephedrine stimulate alpha receptors at the bladder neck, tightening the sphincter. In a man with an enlarged prostate this can cause retention."),
              Q("How do opioids affect bladder function?", "They decrease the sensation of fullness and increase sphincter tone", ["They increase detrusor contractility", "They cause polyuria", "They relax the sphincter"], "Opioids dull the sensation of fullness, so the patient doesn't feel the need to void, and they increase sphincter tone. Together this leads to retention and overflow."),
              Q("How do benzodiazepines cause urinary retention?", "Their muscle-relaxant effect decreases detrusor contractility", ["They tighten the sphincter via alpha receptors", "They cause polyuria", "They block beta-3 receptors"], "Benzodiazepines relax muscles, including the detrusor, so the bladder can't contract as strongly and empties poorly. They don't act on alpha receptors or increase urine production.")
            ]
          }),
          S(21, "Drugs and the bladder: cardiology, psych, other", {
            why: "<p><b>ACE inhibitors</b> ↓ contractility (and cause cough). <b>Alpha agonists</b> ↑ sphincter tone. <b>Alpha-1 blockers</b> (tamsulosin) ↓ sphincter tone. <b>Antiarrhythmics</b> ↓ contractility. <b>Diuretics</b> ↑ urine production and contractility. <b>TCAs</b> (amitriptyline) ↓ contractility; <b>SNRIs</b> (duloxetine (Cymbalta)) ↑ sphincter tone. Others: skeletal muscle relaxants, estrogens, the beta-3 agonist.</p>",
            q: [
              Q("How does tamsulosin (Flomax) affect the bladder outlet?", "Decreases sphincter tone", ["Increases sphincter tone", "Increases detrusor contractility", "Decreases urine production"], "Tamsulosin blocks alpha-1 receptors in the bladder neck and prostate, relaxing the smooth muscle and lowering outlet resistance. That's why it improves flow in BPH (and can worsen stress leaks in women)."),
              Q("How does duloxetine (Cymbalta) affect the bladder?", "Increases sphincter tone", ["Decreases sphincter tone", "Decreases urine production", "Increases detrusor contractility"], "Duloxetine boosts serotonin and norepinephrine at the sacral cord nucleus that drives the urethral sphincter, increasing sphincter tone, which is why it's used for stress incontinence in some countries (standard teaching for the mechanism)."),
              Q("How do diuretics affect bladder function?", "Increase urine production and contractility", ["Decrease contractility", "Increase sphincter tone", "Decrease sensation"], "Diuretics make the kidneys produce more urine quickly, so the bladder fills faster and contracts more often, causing frequency and urgency. Timing doses away from outings or bedtime can help.")
            ]
          }),
          S(22, "UpToDate chart: drugs and bladder function", {
            pic: "<ul><li>Effect of selected medicines and other agents on bladder function (UpToDate). Allergy: first-generation H1 antagonists (brompheniramine, chlorpheniramine, clemastine, cyproheptadine, dimenhydrinate, diphenhydramine, hydroxyzine) - decreased contractility via anticholinergic effect; decongestants (pseudoephedrine, phenylephrine) - increased urethral sphincter tone.</li><li>Analgesic and sedative: benzodiazepines (chlordiazepoxide, clonazepam, temazepam, triazolam) - impaired micturition via muscle relaxant effect; opioids (codeine, meperidine, morphine, oxycodone) - decreased sensation of fullness and increased urethral sphincter tone.</li><li>Anticholinergic: antimuscarinics (darifenacin, fesoterodine, oxybutynin, solifenacin, tolterodine, trospium), spasmolytics (dicyclomine, hyoscyamine, glycopyrrolate, methscopolamine, propantheline, scopolamine) and antiparkinson anticholinergics (benztropine, trihexyphenidyl) - decreased contractility via anticholinergic effect.</li><li>Cardiology: ACE inhibitors (enalapril, lisinopril, ramipril) - decreased contractility, chronic coughing; alpha agonists (midodrine, phenylephrine, vasopressors) - increased urethral sphincter tone; alpha-1 blockers (alfuzosin, doxazosin, prazosin, silodosin, tamsulosin, terazosin) - decreased urethral sphincter tone; antiarrhythmic (disopyramide, flecainide) - decreased contractility via local anesthetic effect on bladder mucosa or anticholinergic effect; diuretics - increased urine production, contractility, or rate of emptying.</li><li>Psychotropic: SNRIs (duloxetine, reboxetine) - increased urethral sphincter tone; tricyclic antidepressants (amitriptyline, clomipramine, desipramine, doxepin, imipramine, nortriptyline) - decreased contractility via anticholinergic effect; antipsychotics (first-generation chlorpromazine, fluphenazine, methotrimeprazine; second-generation clozapine, olanzapine, risperidone) - mixed effects.</li><li>Other: skeletal muscle relaxants (orphenadrine, tizanidine, cyclobenzaprine, baclofen, methocarbamol) - decreased contractility via anticholinergic effect; estrogens (oral, hormone replacement therapy) - increased urinary incontinence; beta-3 agonist (mirabegron) - decreased contractility via beta-3 adrenergic effect; alcohol - decreased contractility; caffeine - increased contractility or rate of emptying.</li></ul>",
            why: "<p>LO 10 asks for this chart. Sort by mechanism: <b>↓ contractility</b> (antihistamines, benzos, antimuscarinics, spasmolytics, antiparkinson anticholinergics, ACE inhibitors, antiarrhythmics, TCAs, muscle relaxants, mirabegron, alcohol), <b>↑ sphincter tone</b> (decongestants, opioids, alpha agonists, SNRIs), <b>↓ sphincter tone</b> (alpha-1 blockers), <b>↑ urine/contractions</b> (diuretics, caffeine), <b>↑ incontinence</b> (oral estrogens).</p>",
            q: [
              Q("According to the chart, how do oral estrogens (HRT) affect continence?", "They increase urinary incontinence", ["They cause retention", "They cure stress incontinence", "They have no effect"], "Oral estrogens (systemic hormone therapy) were actually linked to more urinary incontinence, not less. Only vaginal (local) estrogen helps by restoring urethral and vaginal tissue in postmenopausal women."),
              Q("How do antiarrhythmics like disopyramide affect the bladder?", "Decrease contractility", ["Increase sphincter tone", "Decrease sphincter tone", "Increase urine output"], "Antiarrhythmics like disopyramide have anticholinergic effects that weaken detrusor contraction, so they can cause retention."),
              Q("How does caffeine affect the bladder?", "Increases contractility or rate of emptying", ["Decreases contractility", "Increases sphincter tone", "Has no effect"], "Caffeine is a bladder irritant and mild diuretic, so it increases contractility and how fast the bladder fills and empties. Cutting back is a standard behavioral step for urgency."),
              Q("Which antiparkinson drugs on the chart decrease bladder contractility?", "Benztropine and trihexyphenidyl", ["Levodopa and carbidopa", "Pramipexole and ropinirole", "Selegiline and rasagiline"], "Benztropine and trihexyphenidyl are anticholinergic drugs; blocking acetylcholine weakens detrusor contraction and can cause retention. Levodopa and dopamine agonists aren't anticholinergic.")
            ]
          })
        ],
        review: [
          Q("A 75-year-old man with BPH takes diphenhydramine to sleep and pseudoephedrine for a cold, then can't void. Which two mechanisms add up?", "Weaker detrusor plus a tighter sphincter", ["Polyuria plus a relaxed sphincter", "Detrusor overactivity plus polyuria", "Sphincter relaxation plus sensory loss"], "Diphenhydramine is anticholinergic, so it weakens the detrusor, and pseudoephedrine stimulates alpha receptors and tightens the bladder outlet. A man with BPH already has a narrowed outlet, so the two together push him into retention."),
          Q("Which drug on the chart LOWERS sphincter tone?", "An alpha-1 blocker such as terazosin (Hytrin)", ["Pseudoephedrine (Sudafed)", "Duloxetine (Cymbalta)", "Oxycodone"], "Alpha-1 blockers like terazosin relax the smooth muscle of the bladder neck and prostate, lowering sphincter tone and easing flow. Pseudoephedrine and duloxetine increase tone, and opioids also tighten the outlet."),
          Q("A woman with stress leaks starts lisinopril and develops a cough. Why do her leaks worsen?", "The cough raises abdominal pressure", ["Lisinopril tightens the sphincter", "Lisinopril causes polyuria", "Lisinopril causes overflow"], "ACE inhibitors like lisinopril cause a dry cough in some patients. Every cough raises abdominal pressure, so a woman with stress incontinence leaks more. The drug isn't acting on her bladder directly.")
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
              Q("Which three exam systems get special focus in incontinence?", "GU, abdominal and neurologic", ["Cardiac, pulmonary and skin", "HEENT, thyroid and lymph", "Musculoskeletal, skin and eyes"], "The causes of incontinence live in the GU tract (prostate, prolapse, urethra), the abdomen (a distended bladder, masses) and the nervous system (cord or nerve damage), so those exams are the focus."),
              Q("What does the DRE assess in a man with incontinence?", "Sphincter tone, prostate, rectal masses and fecal impaction", ["Testicular size", "Cremasteric reflex", "Inguinal nodes only"], "The DRE checks anal sphincter tone (low tone suggests sacral nerve damage), prostate size and texture, rectal masses and fecal impaction, which can press on the bladder and cause overflow."),
              Q("What should be checked in an uncircumcised man with incontinence?", "Phimosis, hypospadias and balanitis", ["Varicocele", "Hydrocele", "Gynecomastia"], "Phimosis (tight foreskin), hypospadias (misplaced urethral opening) and balanitis (inflamed glans) can all distort the urinary stream or cause dribbling and irritation, so they're checked in uncircumcised men.")
            ]
          }),
          S(24, "Physical exam: women and the pelvic exam", {
            why: "<p>Not every woman needs a <b>pelvic exam before behavioral or medical therapy</b>: skip it if you can tell <b>stress from urgency</b> and there is <b>no systemic or pelvic pathology</b>. Do it for <b>atypical symptoms, diagnostic uncertainty or failed initial treatment</b>, looking at <b>pelvic floor integrity, vaginal atrophy, pelvic masses and prolapse beyond the hymen</b>. A detailed neuro exam only with <b>sudden or new neuro symptoms</b>.</p>",
            q: [
              Q("When can a woman with incontinence start therapy without a pelvic exam?", "When stress vs urgency is clear and there's no evidence of pelvic pathology", ["Never", "Only after age 70", "Only if she has never been pregnant"], "If the history clearly shows stress or urgency incontinence and nothing suggests pelvic pathology, behavioral or medical therapy can start first. A pelvic exam is needed when symptoms are atypical, the diagnosis is unclear or treatment fails."),
              Q("Which three situations call for a pelvic exam in incontinence?", "Atypical symptoms, diagnostic uncertainty, failure of initial treatment", ["Age over 40, obesity, smoking", "Any leakage at all", "Only after a hysterectomy"], "A pelvic exam is needed when symptoms don't fit a typical pattern, the type of incontinence is unclear, or first-line treatment hasn't worked, because those situations raise the chance of prolapse or other pelvic pathology."),
              Q("Which prolapse finding on pelvic exam matters?", "Prolapse beyond the hymen", ["Any prolapse above the cervix", "A normal vaginal vault", "A retroverted uterus"], "Prolapse that extends past the hymen is advanced and can kink the urethra, causing obstruction or masking stress incontinence. It changes the diagnosis and usually needs referral."),
              Q("When does a woman with incontinence need a detailed neurologic exam?", "Sudden or new-onset neurologic symptoms", ["At every visit", "Only if she is diabetic", "Never"], "New or sudden neurologic symptoms raise concern for spinal cord or brain disease affecting bladder control, so a detailed neurologic exam is needed. It isn't required at every visit.")
            ]
          }),
          S(25, "Work-up: labs", {
            pic: "<ul><li>Table: patient urine dipstick results (glucose, protein, ketones, nitrite, leukocytes negative; specific gravity 1.015; pH 7.5; blood trace; clear yellow; urobilinogen 1).</li></ul>",
            why: "<p><b>Urinalysis for everyone</b>; <b>culture</b> if the screen suggests UTI or hematuria. Renal function is <b>not routine</b>: only if retention with <b>hydronephrosis</b> is a concern or it hasn't been checked recently. <b>Cytology</b> for bladder cancer concern or risk factors. <b>PSA</b> for men.</p>",
            q: [
              Q("Which lab test should every incontinent patient have?", "Urinalysis", ["Serum creatinine", "Urine cytology", "Urodynamics"], "A urinalysis is cheap and quick and screens for infection, blood (possible stones or cancer) and glucose (diabetes causing polyuria), all reversible or important causes. Creatinine, cytology and urodynamics are only for specific situations."),
              Q("When is renal function checked in an incontinence work-up?", "If retention with hydronephrosis is a concern or it hasn't been checked recently", ["Always", "Never", "Only in women"], "Incontinence itself doesn't hurt the kidneys, so creatinine isn't routine. It matters when retention may be backing urine up into the kidneys (hydronephrosis), or simply if it hasn't been checked recently."),
              Q("Which urine test is added for bladder cancer risk?", "Urine cytology", ["Urine sodium", "Urine osmolality", "Urine eosinophils"], "Urine cytology looks for malignant cells shed from the bladder lining, so it's added when there's blood in the urine or risk factors like smoking. The other urine tests answer sodium, concentration or interstitial nephritis questions.")
            ]
          }),
          S(26, "Work-up: bladder stress test and PVR", {
            why: "<p><b>Bladder stress test</b> confirms stress incontinence: standing, comfortably full bladder, <b>cough or Valsalva</b>, watch the urethra for leakage. <b>Post-void residual (PVR)</b> = urine left after voiding; <b>not required in women</b>, but helpful if the diagnosis is unclear, initial therapy fails, or retention/overflow is suspected.</p>",
            q: [
              Q("Which bedside test confirms stress incontinence?", "Bladder stress test", ["Post-void residual", "Q-tip test", "Uroflowmetry"], "In a bladder stress test, a cough or Valsalva on a comfortably full bladder reproduces the leak in front of the examiner, confirming stress incontinence. A PVR measures emptying, and the Q-tip test measures urethral mobility."),
              Q("How is a bladder stress test done?", "Standing with a comfortably full bladder, cough or Valsalva while watching the urethra", ["Supine after emptying the bladder", "Under anesthesia with a cystoscope", "By timing the urine stream"], "The patient stands with a comfortably full bladder and coughs or bears down while the examiner watches the urethra. Leakage at the moment of pressure (and no delayed leak) confirms stress incontinence. Testing with an empty bladder wouldn't show it."),
              Q("When is a PVR helpful in a woman with incontinence?", "Unclear diagnosis, failed initial therapy, or suspected retention/overflow", ["Always before any treatment", "Never", "Only if she is pregnant"], "A PVR isn't required for every woman, but it helps when the type is unclear, when first treatment fails, or when retention and overflow are suspected, because a high residual changes the diagnosis and makes antimuscarinics risky.")
            ]
          }),
          S(27, "Specialist tests", {
            why: "<p>Usually ordered by the specialist: <b>urodynamics</b> (not routine at first; measures nerve and muscle function, pressures and flow), <b>cystoscopy</b> (urologist), <b>Q-tip test</b> for urethral mobility (notes: an angle <b>over 30°</b> with strain = <b>hypermobility</b>), and <b>urine flow rate</b> only for men with moderate-severe voiding symptoms.</p>",
            q: [
              Q("Is urodynamic testing routine in the initial incontinence evaluation?", "No", ["Yes, for everyone", "Yes, for all women", "Yes, for all men over 50"], "Urodynamics measures bladder pressures, flow and sphincter function, but most incontinence can be diagnosed from the history, exam, UA and PVR. It's reserved for specialists in complicated or unclear cases."),
              Q("What Q-tip angle with strain indicates urethral hypermobility?", "More than 30 degrees", ["More than 5 degrees", "Exactly 90 degrees", "Less than 10 degrees"], "In the Q-tip test, a cotton swab in the urethra swings upward when the patient strains if the urethra isn't well supported. A swing of more than 30 degrees indicates urethral hypermobility, a cause of stress incontinence."),
              Q("Who gets a urine flow rate test?", "Men with moderate to severe voiding symptoms", ["All women", "Everyone with stress leaks", "Children only"], "Uroflowmetry measures how strong the urine stream is, which mainly helps assess obstruction (like BPH) in men with moderate to severe voiding symptoms. It isn't a routine test for women or stress leaks.")
            ]
          }),
          S(28, "Early referral: men", {
            why: "<p>Refer men with <b>complicated</b> incontinence: prior <b>pelvic radiation or surgery</b>, <b>pelvic pain without infection</b>, severe resistant incontinence, severe LUTS, <b>recurrent urologic infections</b>, <b>neurologic disease</b>, <b>abnormal prostate exam</b>, <b>hematuria without infection (x2-3)</b>, <b>elevated PSA</b>.</p>",
            q: [
              Q("Which PSA finding means early referral of an incontinent man?", "Elevated PSA", ["A PSA of 1.0", "A stable normal PSA", "No PSA on file"], "An elevated PSA raises concern for prostate cancer, which makes the incontinence \"complicated,\" so the man should be referred early. A normal, stable PSA doesn't require referral by itself."),
              Q("Which pain finding in a man with incontinence means referral?", "Pelvic pain without infection", ["Pain only during a treated UTI", "Knee pain", "Headache"], "Pelvic pain without an infection to explain it suggests something more serious (like a tumor or chronic pelvic pathology), making it complicated incontinence that warrants early referral. Pain during a treated UTI has an explanation.")
            ]
          }),
          S(29, "Early referral: women (1)", {
            why: "<p>Refer women with <b>pelvic or abdominal pain without UTI</b>; <b>recurrent culture-proven UTIs</b> (3 or more a year, or 2 or more in 6 months); <b>hematuria</b> with malignancy risk factors and no UTI (x2-3); <b>lifelong incontinence</b>, suspected <b>vesicovaginal fistula</b> or <b>urethral diverticula</b>; abnormal exam (<b>pelvic mass, prolapse beyond the hymen</b>) or new neuro findings.</p>",
            q: [
              Q("What counts as recurrent UTIs for referral of an incontinent woman?", "3 or more a year, or 2 or more in 6 months, culture proven", ["1 a year", "2 in a lifetime", "Any 1 with fever"], "The deck defines recurrent UTIs as 3 or more culture-proven infections a year, or 2 or more in 6 months. At that point an underlying structural problem needs to be excluded, so the patient is referred."),
              Q("Which structural problem means referral of an incontinent woman?", "Suspected vesicovaginal fistula or urethral diverticula", ["Mild urgency only", "Stress leaks with sneezing only", "Nocturia once nightly"], "A vesicovaginal fistula (a hole between bladder and vagina) or a urethral diverticulum (an outpouching) are structural problems that cause leakage and need surgical evaluation, so they're early-referral reasons. Uncomplicated urgency or stress leaks are managed in primary care.")
            ]
          }),
          S(30, "Early referral: women (2)", {
            why: "<p>Also refer for <b>diagnostic uncertainty</b>, prior <b>pelvic reconstructive surgery or radiation</b>, a <b>persistently elevated PVR</b> after treating possible causes (medications, stool impaction), and <b>suspected overflow</b>, especially with <b>neurologic disease or diabetes</b>.</p>",
            q: [
              Q("When is an elevated PVR a reason to refer an incontinent woman?", "When it persists after treating causes like medications or stool impaction", ["After a single mildly high reading", "Never", "Only if it is under 50 mL"], "A single mildly high residual may be due to something fixable, like an anticholinergic drug or constipation. If the PVR stays high after those are treated, she has true retention that needs a specialist."),
              Q("Suspected overflow is especially a referral reason with which conditions?", "Neurologic conditions or diabetes", ["Hypertension or asthma", "GERD or migraine", "Hypothyroidism or anemia"], "Neurologic disease and diabetes can damage the nerves that make the detrusor contract, so overflow in these patients may reflect a neurogenic bladder that needs specialist evaluation.")
            ]
          })
        ],
        review: [
          Q("A 49-year-old with clear stress leaks, normal UA and no red flags asks if she needs a pelvic exam before Kegels. Answer?", "No, she can start conservative therapy", ["Yes, plus urodynamics", "Yes, plus cystoscopy", "Yes, plus CT"], "Clear stress symptoms with a normal UA and no red flags can be treated conservatively without a pelvic exam first. Urodynamics, cystoscopy and imaging aren't needed for uncomplicated stress incontinence."),
          Q("A 63-year-old woman with incontinence has a pelvic mass on exam. Plan?", "Refer to a specialist", ["Start oxybutynin", "Kegels only", "Recheck in a year"], "A pelvic mass is an abnormal exam finding that could be causing her symptoms (by pressing on the bladder) or could be a tumor, so she needs early referral. Starting medications or exercises would ignore it."),
          Q("A 70-year-old man with incontinence had prostate radiation 2 years ago. Plan?", "Early urology referral", ["Pessary", "Mirabegron and recheck in a year", "Bladder training only"], "Prior pelvic radiation damages bladder and urethral tissue and makes incontinence \"complicated,\" so the man should be referred early to urology. Pessaries are for women.")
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
              Q("Which nonpharmacologic therapy is especially helpful for women with urgency incontinence?", "Bladder training", ["Pessary", "Weight cones only", "Indwelling catheter"], "Bladder training (timed voiding, gradually stretching the interval and suppressing urges) retrains an overactive detrusor, so it's especially helpful for urgency incontinence. Pessaries support stress leaks, and catheters are a last resort."),
              Q("Which hormone treatment is part of nonpharmacologic incontinence care in menopausal women?", "Topical (vaginal) estrogen", ["Oral estrogen", "Testosterone injections", "Oral progesterone"], "After menopause, low estrogen thins the urethral and vaginal tissues. Topical vaginal estrogen restores that tissue and helps continence. Oral (systemic) estrogen actually worsens incontinence."),
              Q("Why treat constipation in an incontinent patient?", "Stool in the rectum worsens bladder function and can cause overflow", ["It lowers PSA", "It treats stress leaks directly", "It prevents prostate cancer"], "A rectum full of stool presses on the bladder and urethra, irritating the bladder and blocking outflow, which can cause urgency and even overflow. Treating constipation removes that pressure.")
            ]
          }),
          S(32, "Kegel exercises", {
            pic: "<ul><li>Illustrated Kegel sequence lying down with knees bent: tense the pelvic floor, squeeze both areas and lift, hold the squeeze 5 seconds, relax 5 seconds, repeat; drawing of the pelvic floor muscles (levator ani: pubococcygeus, iliococcygeus).</li></ul>",
            why: "<p>Kegels help <b>both stress and urgency</b>, <b>especially stress</b>. Regimen: <b>3 sets of 8-12 contractions held 8-10 seconds, 3 times a day</b>, every day for <b>at least 15-20 weeks</b>. A strong pelvic floor gives the urethra a <b>backboard</b> to compress against and <b>reflexively inhibits detrusor contractions</b>.</p>",
            q: [
              Q("Kegel exercises help most for which type?", "Stress incontinence", ["Overflow incontinence", "Functional incontinence", "Fistula leakage"], "Kegels strengthen the pelvic floor muscles that support and close the urethra, so they help most when the outlet is weak, which is stress incontinence. They don't help overflow (a bladder emptying problem) or fistulas."),
              Q("How do Kegels help urgency incontinence?", "They reflexively inhibit detrusor contractions", ["They block M3 receptors", "They relax the sphincter", "They increase bladder capacity by stretching"], "Squeezing the pelvic floor triggers a reflex that inhibits detrusor contractions, so a patient who feels an urge can contract her pelvic floor to calm the bladder until she reaches the toilet."),
              Q("How long should a patient keep doing Kegels before judging the result?", "At least 15-20 weeks", ["3 days", "2 weeks", "1 year minimum before any benefit"], "Strengthening muscles takes time, so Kegels should be done daily for at least 15-20 weeks before deciding whether they've worked. Judging after days or a couple of weeks gives up too early.")
            ]
          }),
          S(33, "Pessaries", {
            pic: "<ul><li>Pictures of several ring and support pessaries and one placed in the vagina supporting the bladder neck.</li></ul>",
            why: "<p>The <b>pessary</b> is the <b>most common support device</b> for women with <b>stress</b> incontinence, with or without pelvic floor exercises. It is used even more for prolapse (women's health). About half are still satisfied at a year.</p>",
            q: [
              Q("What is the most common support device for women with stress incontinence?", "A pessary", ["An artificial urinary sphincter", "A condom catheter", "A suprapubic catheter"], "A pessary is a device inserted into the vagina that supports the bladder neck and urethra, helping them close under pressure. It's the most common support device for stress incontinence. Artificial sphincters are mainly for men."),
              Q("A pessary is used more commonly for which other problem?", "Pelvic organ prolapse", ["Overactive bladder", "Interstitial cystitis", "Urethral stricture"], "Pessaries are more often used to hold prolapsed pelvic organs (bladder, uterus, rectum) back in place. Overactive bladder and strictures aren't treated with them.")
            ]
          }),
          S(34, "Picture: prolapse types", {
            pic: "<ul><li>Normal anatomy (uterus, bladder, urethra, vagina, cervix, rectum) and three prolapse types: bladder prolapse (cystocele), back passage prolapse (rectocele), womb/uterine prolapse.</li></ul>",
            why: "<p>A <b>cystocele</b> (bladder drops into the vagina), <b>rectocele</b> (rectum bulges into the vagina) and <b>uterine prolapse</b>. Advanced prolapse can <b>kink the urethra</b> and cause <b>retention and overflow</b>, which is why prolapse beyond the hymen means referral.</p>",
            q: [
              Q("What is a cystocele?", "The bladder prolapsing into the vagina", ["The rectum bulging into the vagina", "The uterus dropping into the vagina", "A urethral diverticulum"], "A cystocele is the bladder bulging down into the front wall of the vagina (\"cysto\" = bladder). A rectocele is the rectum, and uterine prolapse is the uterus."),
              Q("How can advanced prolapse cause overflow incontinence?", "It kinks the urethra and obstructs emptying", ["It makes the detrusor overactive", "It relaxes the sphincter", "It causes polyuria"], "When the bladder or uterus prolapses far enough, it can bend the urethra like a kinked hose, blocking outflow. The bladder can't empty, so it overfills and leaks: overflow incontinence.")
            ]
          }),
          S(35, "Stress incontinence: drugs", {
            why: "<p><b>No drug is FDA approved</b> for stress incontinence. <b>Duloxetine (Cymbalta)</b> (raises sphincter tone) isn't routine because of side effects: consider it in a woman with <b>depression and some stress incontinence</b>. <b>Alpha-adrenergic agonists</b> are <b>no longer recommended</b> (little help, many side effects).</p>",
            q: [
              Q("How many drugs are FDA approved for stress incontinence?", "None", ["One: duloxetine", "Two: oxybutynin and mirabegron", "Three"], "No drug is FDA-approved for stress incontinence, so the options (like duloxetine) are off-label. Stress leaks are treated mainly with pelvic floor exercises, devices and surgery. Oxybutynin and mirabegron are for urgency."),
              Q("Which patient is the best candidate for duloxetine (Cymbalta) for stress incontinence?", "A woman with depression and some stress incontinence", ["Any woman with urgency", "A man with BPH", "A woman with overflow"], "Duloxetine raises urethral sphincter tone, but its side effects keep it from routine use. It makes most sense in a woman who also has depression, since it treats both. It isn't for urgency, BPH or overflow."),
              Q("Why are alpha-adrenergic agonists no longer recommended for stress incontinence?", "They help only mildly and have many adverse effects", ["They cause retention in every patient", "They are too expensive", "They are only for men"], "Alpha agonists tighten the bladder neck, but the benefit is small and side effects like high blood pressure and palpitations are common, so they're no longer recommended. Risk outweighs benefit.")
            ]
          }),
          S(36, "Stress incontinence procedures: men", {
            why: "<p><b>Transurethral bulking agents</b>: mild leaks, poor surgical candidates or those avoiding surgery; injections thicken the urethral wall, last about a year, need repeating. <b>Perineal sling</b>: mild-moderate leaks or <b>limited manual dexterity</b>; synthetic mesh compresses the urethra. <b>Artificial urinary sphincter</b>: <b>severe leaks or prior pelvic radiation</b>; three silicone parts: <b>cuff, balloon reservoir, pump</b>.</p>",
            q: [
              Q("Which male stress incontinence option suits severe leakage or prior pelvic radiation?", "Artificial urinary sphincter", ["Perineal sling", "Bulking agent", "Kegels alone"], "An artificial urinary sphincter is the most effective option for severe male stress incontinence and works even in radiated tissue, where slings and bulking often fail. A sling suits milder leaks."),
              Q("Which male option suits a man with limited manual dexterity?", "Perineal sling", ["Artificial urinary sphincter", "Self-catheterization", "Condom catheter alone"], "An artificial sphincter requires squeezing a scrotal pump to urinate, which needs good hand function. A perineal sling has no pump, so it's the better choice for a man with limited dexterity."),
              Q("What are the three parts of an artificial urinary sphincter?", "Cuff, balloon reservoir and pump", ["Stent, balloon and valve", "Sling, anchor and mesh", "Catheter, bag and valve"], "An artificial urinary sphincter has a fluid-filled cuff around the urethra, a balloon reservoir in the abdomen that keeps the cuff pressurized, and a pump in the scrotum that moves fluid out of the cuff to open it."),
              Q("Which male option suits mild leaks in a man who wants to avoid surgery?", "Transurethral bulking agent", ["Artificial urinary sphincter", "Radical prostatectomy", "Open prostatectomy"], "Bulking agents are injected around the urethra through a scope to help it close, so they avoid a real operation. They suit mild leaks or men who aren't surgical candidates, though they need repeat injections.")
            ]
          }),
          S(37, "Picture: artificial sphincter and perineal sling", {
            pic: "<ul><li>Drawing of an artificial urinary sphincter with its cuff around the urethra, a balloon in the abdomen and a pump in the scrotum; drawing of a perineal sling under the urethra fixed to the pubic bone.</li></ul>",
            why: "<p>Notes: squeezing the <b>scrotal pump</b> moves fluid from the urethral cuff to the balloon, so the <b>cuff opens for about 3 minutes</b> to urinate, then <b>closes automatically</b>. The <b>perineal sling</b> compresses the urethra with one perineal incision, fixed to the pelvic bone, with virtually no risk of bladder injury.</p>",
            q: [
              Q("Where is the pump of an artificial urinary sphincter?", "In the scrotum", ["In the abdomen", "In the thigh", "In the bladder"], "The pump sits in the scrotum, where the man can squeeze it to move fluid from the urethral cuff into the abdominal balloon, opening the urethra to urinate."),
              Q("What happens to the AUS cuff after it opens to void?", "It closes automatically after about 3 minutes", ["It stays open until squeezed again", "It must be closed by a doctor", "It deflates permanently"], "After the man pumps fluid out of the cuff, it refills automatically from the balloon within about 3 minutes, closing the urethra again so he stays dry without doing anything.")
            ]
          }),
          S(38, "Stress incontinence surgery: women", {
            why: "<p>Surgical evaluation if initial treatment and/or pessary don't help enough, or she wants <b>faster, definitive</b> treatment and accepts the risks. <b>Delay until childbearing is complete.</b> <b>Mid-urethral sling</b> (minimally invasive) beats conservative therapy. <b>Bladder neck sling</b>: only if MUS is contraindicated or failed (falling out of favor). <b>Bulking agents</b>: can't tolerate or wants to defer surgery, or recurrent leaks after a prior procedure.</p>",
            q: [
              Q("Which surgery is the standard minimally invasive option for female stress incontinence?", "Mid-urethral sling", ["Bladder neck sling", "Artificial urinary sphincter", "Augmentation cystoplasty"], "The mid-urethral sling places a strip of mesh under the middle of the urethra through small incisions, giving it support to close against when pressure rises. It's minimally invasive and more successful than conservative care."),
              Q("When is a bladder neck sling used in women?", "When a mid-urethral sling is contraindicated or failed", ["As first-line surgery", "For urgency incontinence", "For overflow incontinence"], "A bladder neck (pubovaginal) sling is a more invasive, older operation used when a mid-urethral sling can't be done or has failed. It's falling out of favor and isn't for urgency or overflow."),
              Q("Why delay stress incontinence surgery in some women?", "Childbearing should be complete first", ["It works better after age 70", "Pessaries must be used for 10 years first", "Insurance rules"], "Pregnancy and vaginal delivery stretch the pelvic floor and can undo a repair, so surgery is usually delayed until a woman is done having children.")
            ]
          }),
          S(39, "Picture: TVT, TOT and bulking", {
            pic: "<ul><li>Pelvis drawings of a retropubic mid-urethral sling (TVT) and a transobturator sling (TOT), mesh under the urethra; drawing of a bulking agent injected around the urethra beside the sphincter.</li></ul>",
            why: "<p>Notes: the <b>hammock theory</b>: the pubocervical fascia is a hammock that gives the proximal urethra a <b>backboard</b> to compress against when abdominal pressure rises. The <b>tension-free vaginal tape (TVT)</b> rebuilds that support at the <b>mid-urethra</b>. Bulking agents bulk up the urethral walls.</p>",
            q: [
              Q("What theory explains how a mid-urethral sling works?", "The hammock theory: support gives the urethra a backboard to compress against", ["The gate theory of pain", "The two-hit theory", "The Starling hypothesis"], "The hammock theory says the tissue under the urethra acts like a hammock; when abdominal pressure rises, the urethra is squeezed against it and closes. A mid-urethral sling rebuilds that backboard, restoring continence."),
              Q("What are the two mid-urethral sling routes shown?", "Retropubic (TVT) and transobturator (TOT)", ["Suprapubic and perineal", "Laparoscopic and robotic only", "Abdominal and inguinal"], "The mesh can be passed behind the pubic bone (retropubic, TVT) or out through the obturator foramen toward the thigh (transobturator, TOT). Both place support under the mid-urethra.")
            ]
          })
        ],
        review: [
          Q("A 44-year-old with stress incontinence failed Kegels and a pessary, has finished having children and wants a durable fix. Best option?", "Mid-urethral sling", ["Bladder neck sling first", "Duloxetine for life", "Indwelling catheter"], "She has stress incontinence that failed conservative treatment, is done having children and wants a durable fix, so a mid-urethral sling is the surgery of choice. A bladder neck sling is a backup, and duloxetine is only modestly effective."),
          Q("A 70-year-old man with severe post-prostatectomy leakage had pelvic radiation. Best device?", "Artificial urinary sphincter", ["Perineal sling", "Pessary", "Condom catheter only"], "Severe post-prostatectomy leaks plus radiated tissue are where slings tend to fail. An artificial urinary sphincter works best in that setting. Pessaries are for women."),
          Q("A woman with stress leaks and major depression declines surgery. Which drug could help both?", "Duloxetine (Cymbalta)", ["Oxybutynin (Ditropan)", "Pseudoephedrine (Sudafed)", "Mirabegron (Myrbetriq)"], "Duloxetine increases urethral sphincter tone and is an antidepressant, so it can help both her stress leaks and depression without surgery. Oxybutynin and mirabegron treat urgency, and pseudoephedrine isn't recommended.")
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
              Q("What is first-line treatment for urgency incontinence?", "Behavioral therapy", ["Antimuscarinics", "Botox", "Sacral neuromodulation"], "Behavioral therapy (bladder training, pelvic floor training, fluid management) comes first for urgency incontinence because it works and has no side effects. Medicines are second line, and Botox or neuromodulation come later."),
              Q("What is second-line treatment for urgency incontinence?", "Oral antimuscarinics or beta-3 agonists", ["Mid-urethral sling", "Duloxetine", "Indwelling catheter"], "When behavioral therapy isn't enough, the next step is a drug that calms the detrusor: an antimuscarinic or a beta-3 agonist like mirabegron. Slings and duloxetine are for stress incontinence."),
              Q("Why must a patient getting intradetrusor Botox be willing to self-catheterize?", "Botox can weaken the bladder enough to cause retention", ["Botox causes polyuria", "Botox requires daily bladder washes", "Botox causes stress incontinence"], "Botox paralyzes part of the detrusor, and sometimes it weakens it so much the bladder can't empty. Patients must be willing to self-catheterize in case that retention happens."),
              Q("What is the last-resort option for urgency incontinence?", "Indwelling catheter", ["Bladder training", "Mirabegron", "Tibial nerve stimulation"], "When every other treatment has failed or isn't possible, an indwelling catheter is the last resort. It carries infection and other risks, so it isn't used early.")
            ]
          }),
          S(41, "Antimuscarinics for OAB: names and forms", {
            pic: "<table class=\"ss-table\"><tr><td>Drug</td><td>Brand name</td><td>Available generic?</td><td>Dosage forms</td></tr><tr><td>Oxybutynin</td><td>Ditropan</td><td>Yes</td><td>Oral/XR, gel, transdermal</td></tr><tr><td>Tolterodine</td><td>Detrol</td><td>Yes</td><td>Oral/XR</td></tr><tr><td>Trospium</td><td>Sanctura</td><td>Yes</td><td>Oral/XR</td></tr><tr><td>Fesoterodine</td><td>Toviaz</td><td>No</td><td>Oral/XR</td></tr><tr><td>Darifenacin</td><td>Enablex</td><td>Yes</td><td>Oral/XR</td></tr><tr><td>Solifenacin</td><td>Vesicare</td><td>No</td><td>Oral</td></tr></table><p>XR = extended release (Wells, Pharmacotherapy 9/E, 2014).</p>",
            why: "<p>Learn brand ⇄ generic both ways: <b>oxybutynin = Ditropan</b> (the only one with a <b>gel and patch</b>), <b>tolterodine = Detrol</b>, <b>trospium = Sanctura</b>, <b>fesoterodine = Toviaz</b>, <b>darifenacin = Enablex</b>, <b>solifenacin = Vesicare</b>. (The generic column is from 2014.)</p>",
            q: [
              Q("Which antimuscarinic comes as an oral tablet, a gel and a transdermal patch?", "Oxybutynin (Ditropan)", ["Solifenacin (Vesicare)", "Trospium (Sanctura)", "Darifenacin (Enablex)"], "Oxybutynin (Ditropan) comes in more forms than any other antimuscarinic: oral (immediate and extended release), a topical gel and a transdermal patch. The patch and gel cause less dry mouth."),
              Q("What is the generic name of Toviaz?", "Fesoterodine", ["Tolterodine", "Trospium", "Darifenacin"], "Toviaz is fesoterodine. Detrol is tolterodine, Sanctura is trospium and Enablex is darifenacin."),
              Q("What is the generic name of Sanctura?", "Trospium", ["Solifenacin", "Oxybutynin", "Fesoterodine"], "Sanctura is trospium. Vesicare is solifenacin, Ditropan is oxybutynin and Toviaz is fesoterodine."),
              Q("What is the generic name of Enablex?", "Darifenacin", ["Tolterodine", "Fesoterodine", "Solifenacin"], "Enablex is darifenacin. Detrol is tolterodine, Toviaz is fesoterodine and Vesicare is solifenacin.")
            ]
          }),
          S(42, "Antimuscarinics: mechanism and side effects", {
            why: "<p><b>MOA</b>: block ACh at <b>M3</b> → <b>detrusor relaxes</b> and the <b>internal urethral sphincter contracts</b>. <b>Adverse effects</b> = the anticholinergic toxidrome: <b>mad as a hatter</b> (altered mental status), <b>blind as a bat</b> (mydriasis), <b>red as a beet</b> (flushing), <b>hot as a hare</b> (dry skin), <b>dry as a bone</b> (dry mouth).</p>",
            q: [
              Q("Which receptor do bladder antimuscarinics block?", "M3 muscarinic receptors", ["Beta-3 receptors", "Alpha-1 receptors", "Nicotinic receptors"], "Acetylcholine from the pelvic nerve acts on M3 muscarinic receptors to make the detrusor contract. Blocking M3 quiets the overactive bladder. Beta-3 is mirabegron's target, alpha-1 is the bladder neck, and nicotinic receptors are on the external sphincter."),
              Q("What do antimuscarinics do to the internal urethral sphincter?", "Cause it to contract", ["Cause it to relax", "Paralyze it", "Nothing"], "Acetylcholine normally relaxes the internal sphincter during voiding. Blocking muscarinic receptors removes that signal, so the sphincter stays contracted, which helps continence but can contribute to retention."),
              Q("Which side effect matches 'blind as a bat'?", "Mydriasis", ["Dry mouth", "Flushing", "Confusion"], "Anticholinergics block the muscle that constricts the pupil, so the pupils dilate (mydriasis) and near focus is lost: \"blind as a bat.\" Dry mouth is \"dry as a bone,\" flushing is \"red as a beet,\" and confusion is \"mad as a hatter.\"")
            ]
          }),
          S(43, "Picture: bladder receptors", {
            pic: "<ul><li>Diagram: pelvic nerve (parasympathetic, involuntary) releases ACh onto M3 receptors on the detrusor (+ constriction). Hypogastric nerve (sympathetic, involuntary) releases NA onto beta-2/3 receptors on the detrusor (- relaxation) and onto alpha-1 receptors (+) at the internal sphincter and prostate; M3 receptors (-) at the internal sphincter. Pudendal nerve (voluntary) releases ACh onto nicotinic receptors (+) on the external sphincter (skeletal muscle).</li></ul>",
            why: "<p>The map for every bladder drug: <b>M3</b> on the detrusor = squeeze (block it → antimuscarinics); <b>beta-3</b> on the detrusor = relax (stimulate it → mirabegron); <b>alpha-1</b> at the bladder neck and prostate = tighten (block it → tamsulosin); <b>nicotinic</b> on the external sphincter = voluntary hold (pudendal nerve). <b>Parasympathetic = pee; sympathetic = store.</b></p>",
            q: [
              Q("Which nerve carries parasympathetic signals that make the detrusor contract?", "Pelvic nerve", ["Pudendal nerve", "Hypogastric nerve", "Obturator nerve"], "The pelvic nerve carries parasympathetic fibers from S2-S4 that release acetylcholine onto M3 receptors, making the detrusor contract. The hypogastric nerve is sympathetic, and the pudendal nerve controls the external sphincter."),
              Q("Which receptor on the detrusor relaxes it when stimulated by norepinephrine?", "Beta-2/3", ["Alpha-1", "M3", "Nicotinic"], "Sympathetic norepinephrine acts on beta-2/3 receptors in the detrusor to relax it during filling. Mirabegron mimics this. Alpha-1 receptors tighten the bladder neck, and M3 causes contraction."),
              Q("Which nerve and receptor control the external sphincter?", "Pudendal nerve, nicotinic receptors", ["Pelvic nerve, M3 receptors", "Hypogastric nerve, beta-3 receptors", "Vagus nerve, alpha-2 receptors"], "The external sphincter is skeletal muscle under voluntary control, supplied by the pudendal nerve, which releases acetylcholine onto nicotinic receptors. Muscarinic and adrenergic receptors control the smooth muscle parts.")
            ]
          }),
          S(44, "Oxybutynin side effects and antimuscarinic contraindications", {
            why: "<p><b>Oral oxybutynin</b>: <b>dry mouth</b> leads, then dizziness, drowsiness, constipation, nausea. <b>Transdermal</b>: <b>application-site itching</b>, much less dry mouth; the patch is <b>OTC</b> (Oxytrol). <b>Contraindications</b>: <b>uncontrolled tachyarrhythmias, myasthenia gravis, gastric retention, narrow-angle glaucoma</b>. Long-term potent antimuscarinics ↑ <b>dementia and Alzheimer's</b> risk.</p>",
            q: [
              Q("Which oxybutynin form causes much less dry mouth?", "Transdermal patch", ["Immediate-release tablet", "Extended-release tablet", "Liquid"], "When swallowed, oxybutynin is converted in the liver to a metabolite that causes much of the dry mouth. The patch delivers it through the skin, bypassing that first pass, so dry mouth is much less common."),
              Q("Which four conditions contraindicate antimuscarinics?", "Uncontrolled tachyarrhythmias, myasthenia gravis, gastric retention, narrow-angle glaucoma", ["Hypertension, diabetes, asthma, gout", "Hypothyroidism, anemia, CKD stage 2, GERD", "Migraine, eczema, acne, obesity"], "Anticholinergics speed the heart (worsening tachyarrhythmias), weaken neuromuscular transmission (myasthenia gravis), slow stomach emptying (gastric retention) and dilate pupils, which can trigger angle closure (narrow-angle glaucoma)."),
              Q("What long-term risk comes with potent antimuscarinics?", "Dementia and Alzheimer's disease", ["Bladder cancer", "Kidney stones", "Osteoporosis"], "Long-term use of strong anticholinergic drugs is linked to cognitive decline and a higher risk of dementia, including Alzheimer's, especially in older adults. That's a reason to prefer mirabegron in older patients."),
              Q("Which oxybutynin product can be bought over the counter?", "Oxytrol patch", ["Ditropan XL", "Oxybutynin gel", "Oxybutynin syrup"], "The oxybutynin patch (Oxytrol for Women) is available over the counter. The tablets and gel require a prescription.")
            ]
          }),
          S(45, "Antimuscarinic differences: QT, liver and kidney", {
            why: "<p><b>Solifenacin (Vesicare) and tolterodine (Detrol)</b> modestly <b>prolong the QT</b>. Several need dose changes: <b>hepatic</b> (darifenacin, fesoterodine, solifenacin, tolterodine: lower dose in moderate, avoid in severe) and <b>renal</b> (fesoterodine, solifenacin, tolterodine, <b>trospium</b>: lower dose, some avoided in severe). Watch side effects when other <b>strong anticholinergics</b> are on board.</p>",
            q: [
              Q("Which two antimuscarinics modestly prolong QT?", "Solifenacin (Vesicare) and tolterodine (Detrol)", ["Oxybutynin and trospium", "Darifenacin and fesoterodine", "Trospium and darifenacin"], "Solifenacin (Vesicare) and tolterodine (Detrol) can modestly prolong the QT interval, so be careful in patients with QT risk or on other QT-prolonging drugs."),
              Q("Which antimuscarinic is listed only under renal (not hepatic) adjustment?", "Trospium (Sanctura)", ["Darifenacin (Enablex)", "Oxybutynin (Ditropan)", "Mirabegron (Myrbetriq)"], "Trospium is mostly cleared unchanged by the kidneys rather than metabolized by the liver, so its dose is adjusted for kidney function, not liver function (standard teaching)."),
              Q("Why monitor a patient on an antimuscarinic who takes other anticholinergic drugs?", "Side effects add up", ["They cancel each other out", "Blood pressure falls", "Potassium rises"], "Anticholinergic effects from different drugs (antihistamines, tricyclics, antimuscarinics) add up, increasing dry mouth, constipation, retention and confusion, so the combined burden needs monitoring.")
            ]
          }),
          S(46, "Mirabegron (Myrbetriq) and follow-up", {
            why: "<p><b>Beta-3 agonist</b> → <b>detrusor relaxation</b>. Daily tablet, no generic (per the deck). Adverse effect: <b>hypertension</b>. Follow up in <b>4-6 weeks</b> and <b>check for urinary retention</b>. Full effect takes <b>4-12 weeks</b>: don't declare failure early. Real failure or side effects → try another antimuscarinic or beta-3; <b>combination</b> is also an option.</p>",
            q: [
              Q("What is mirabegron's mechanism?", "Beta-3 agonist that relaxes the detrusor", ["M3 antagonist", "Alpha-1 antagonist", "Cholinergic agonist"], "Mirabegron stimulates beta-3 receptors in the detrusor, mimicking the sympathetic signal that relaxes the bladder during filling. That increases capacity and reduces urgency without blocking acetylcholine."),
              Q("What is mirabegron's key adverse effect?", "Hypertension", ["Dry mouth", "Hypotension", "QT prolongation"], "Mirabegron is a beta agonist, so it can raise blood pressure (in about 10% of patients). Check blood pressure and avoid it in uncontrolled hypertension. Dry mouth and QT prolongation belong to the antimuscarinics."),
              Q("When should an OAB patient on a new drug be followed up, and what is checked?", "4-6 weeks, checking for urinary retention", ["1 year, checking PSA", "1 week, checking potassium", "Only if symptoms worsen"], "Both antimuscarinics and mirabegron relax the detrusor, which can cause retention, especially in older patients or men. Follow-up at 4-6 weeks checks for retention and side effects."),
              Q("How long can OAB drugs take to reach full effect?", "4-12 weeks", ["1-2 days", "6-12 months", "2 years"], "OAB drugs can take 4-12 weeks to reach their full effect, so patients shouldn't be labeled failures too early. If they truly fail or have side effects, switching drugs is reasonable.")
            ]
          }),
          S(47, "Picture: where the drugs act", {
            pic: "<ul><li>The same receptor diagram as slide 43 (pelvic nerve ACh → M3 on the detrusor; hypogastric NA → beta-2/3 on the detrusor and alpha-1 at the internal sphincter and prostate; pudendal ACh → nicotinic on the external sphincter), shown here with the urgency incontinence drugs.</li></ul>",
            why: "<p>Two ways to quiet an overactive detrusor: <b>block M3</b> (antimuscarinics: take away the squeeze signal) or <b>stimulate beta-3</b> (mirabegron: add a relax signal). Mirabegron skips the anticholinergic side effects, which makes it the better pick for glaucoma, dementia risk or constipation (standard teaching).</p>",
            q: [
              Q("What are the two drug strategies for an overactive detrusor?", "Block M3 or stimulate beta-3", ["Block alpha-1 or block 5-alpha reductase", "Stimulate M3 or block beta-3", "Block nicotinic or stimulate alpha-1"], "An overactive detrusor can be calmed by blocking the M3 receptors that tell it to contract (antimuscarinics) or by stimulating the beta-3 receptors that tell it to relax (mirabegron)."),
              Q("Why might mirabegron be chosen over an antimuscarinic in an older patient with memory problems?", "It has no anticholinergic effects", ["It is cheaper", "It works faster", "It lowers blood pressure"], "Antimuscarinics block acetylcholine in the brain too and are linked to confusion and dementia, a real concern in an older patient with memory problems. Mirabegron works through beta-3 receptors and has no anticholinergic effects.")
            ]
          }),
          S(48, "Procedures for refractory urgency", {
            why: "<p>When behavioral therapy and drugs fail: <b>electrical stimulation</b> (percutaneous <b>tibial nerve</b> stimulation, <b>sacral neuromodulation</b>), <b>Botox</b> injections via cystoscopy, <b>augmentation cystoplasty</b>, urinary diversion, suprapubic catheter. <b>REFER.</b></p>",
            q: [
              Q("Which nerve is stimulated percutaneously for refractory urgency incontinence?", "The tibial nerve", ["The femoral nerve", "The ulnar nerve", "The pudendal nerve via the skin of the penis"], "Percutaneous tibial nerve stimulation sends gentle electrical pulses through a needle near the ankle; the tibial nerve shares sacral roots with the bladder, so this modulates the bladder reflexes and calms urgency."),
              Q("How is Botox delivered for urgency incontinence?", "Injected into the detrusor via cystoscopy", ["Injected into the thigh muscle", "Taken by mouth", "Applied as a patch"], "For refractory urgency, a urologist injects Botox directly into the detrusor muscle through a cystoscope. It weakens the overactive muscle for several months.")
            ]
          })
        ],
        review: [
          Q("A 74-year-old with OAB has narrow-angle glaucoma. Which drug?", "Mirabegron (Myrbetriq)", ["Oxybutynin (Ditropan)", "Tolterodine (Detrol)", "Solifenacin (Vesicare)"], "Antimuscarinics dilate the pupils and can trigger an attack of narrow-angle glaucoma, so they're contraindicated. Mirabegron is a beta-3 agonist without anticholinergic effects, so it's the safe choice."),
          Q("A woman on oxybutynin tablets quits because of dry mouth. Best switch within the same drug?", "Oxybutynin transdermal patch", ["Higher-dose tablets", "Oxybutynin with pseudoephedrine", "No treatment"], "Swallowed oxybutynin is converted in the liver to a metabolite that drives most of the dry mouth. The transdermal patch delivers the same drug through the skin, skipping that first pass, so dry mouth is much less common. Raising the tablet dose would make it worse."),
          Q("A 66-year-old with OAB and poorly controlled hypertension. Which drug should be avoided?", "Mirabegron (Myrbetriq)", ["Trospium (Sanctura)", "Oxybutynin patch", "Fesoterodine (Toviaz)"], "Mirabegron is a beta-3 agonist that can raise blood pressure, so it should be avoided in poorly controlled hypertension. The antimuscarinics (trospium, oxybutynin, fesoterodine) don't raise blood pressure.")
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
              Q("What is the treatment approach to overflow from bladder outlet obstruction?", "Refer to a specialist to find and treat the obstruction", ["Start oxybutynin", "Kegels only", "Duloxetine"], "In outlet obstruction the problem is a physical blockage (like BPH, stricture or prolapse), so the fix is to find and treat that obstruction, which needs a specialist. Oxybutynin would weaken the detrusor further and worsen retention."),
              Q("What should be addressed first in overflow from detrusor underactivity?", "Reversible causes such as medications and constipation", ["Nothing, it is untreatable", "Start mirabegron", "Mid-urethral sling"], "Medications (like anticholinergics or opioids) and constipation can weaken emptying and are fixable. Removing them may restore emptying before anything else is needed. Mirabegron and slings would worsen retention."),
              Q("Which catheter strategy is an option for detrusor underactivity?", "Clean intermittent catheterization", ["Condom catheter only", "Nephrostomy", "Ureteral stent"], "When the detrusor can't empty the bladder, clean intermittent catheterization drains it on a schedule, preventing overdistension, overflow and infection. Condom catheters only collect leakage, and stents and nephrostomies drain the kidney, not the bladder.")
            ]
          }),
          S(50, "Mixed incontinence: treatment", {
            why: "<p>Start with <b>lifestyle changes, pelvic floor exercises and bladder training</b>. For drugs, treat the <b>dominant</b> part: <b>urgency-dominant → like urgency</b>; <b>stress-dominant → like stress</b>. If drugs fail, a <b>mid-urethral sling</b> is still possible, but <b>success rates are lower</b>.</p>",
            q: [
              Q("How is urgency-dominant mixed incontinence treated with drugs?", "Like urgency incontinence", ["Like overflow", "With surgery only", "With antibiotics"], "In mixed incontinence you treat whichever component bothers the patient more. If urgency dominates, it's treated like pure urgency incontinence with behavioral therapy and then antimuscarinics or beta-3 agonists."),
              Q("What happens to sling success rates in mixed incontinence?", "They tend to be lower", ["They are higher than in pure stress", "They are identical", "Slings are never allowed"], "A sling fixes the stress component but does nothing for the overactive detrusor, so urgency symptoms can persist after surgery. That's why success rates are lower in mixed incontinence than in pure stress.")
            ]
          })
        ],
        review: [
          Q("A 77-year-old woman with overflow from detrusor underactivity is on amitriptyline and is constipated. First steps?", "Stop or change the anticholinergic and treat constipation, then refer", ["Start oxybutynin", "Mid-urethral sling", "Start mirabegron"], "Amitriptyline is anticholinergic and weakens the detrusor, and constipation presses on the bladder outlet. Both are reversible causes of poor emptying, so fix them first and then refer. Oxybutynin or mirabegron would worsen retention."),
          Q("A 56-year-old leaks with coughing and also with urges; coughing leaks bother her most. Drug-free first plan?", "Pelvic floor exercises, bladder training and lifestyle changes", ["Antimuscarinic first", "Indwelling catheter", "Bladder neck sling first"], "Mixed incontinence starts with conservative treatment that helps both parts: pelvic floor exercises (for stress and urge), bladder training (for urge) and lifestyle changes. Drugs or surgery come only if these fail."),
          Q("A man with overflow from BPH obstruction. What does the deck advise?", "Refer to treat the obstruction", ["Start oxybutynin", "Kegels", "Duloxetine"], "BPH is a physical blockage of the urethra, so overflow from it needs specialist treatment of the obstruction. Oxybutynin would weaken the bladder further, and Kegels and duloxetine target stress leaks.")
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
              Q("Which neurogenic bladder type is high volume, low pressure, with minimal contractions?", "Flaccid", ["Spastic", "Overactive", "Normal"], "A flaccid bladder has lost its nerve supply to contract, so it fills to high volumes at low pressure and barely squeezes. That's typical of lower motor neuron injury (sacral cord, cauda equina)."),
              Q("Which neurogenic bladder type is normal or low volume, high pressure, with involuntary contractions?", "Spastic", ["Flaccid", "Atonic", "Hypotonic"], "A spastic bladder has an intact sacral reflex but lost control from the brain, so it contracts involuntarily at small volumes and high pressures. That's typical of upper motor neuron injury above the sacral cord."),
              Q("Which three categories of cause produce neurogenic bladder?", "Spinal cord or CNS disease, trauma, pelvic surgery sequelae", ["BPH, fibroids, prolapse", "UTI, stones, tumors", "Caffeine, alcohol, diuretics"], "Neurogenic bladder comes from damage to the nerves that control the bladder: spinal cord or brain disease (MS, stroke, spina bifida), trauma, or nerve injury after pelvic surgery. BPH and fibroids are mechanical causes.")
            ]
          }),
          S(53, "Neurogenic bladder: history", {
            why: "<p>Ask about the <b>neurologic disorder</b>, prior GU conditions, <b>surgeries</b>, voiding history, urinary complaints and <b>medications</b>.</p>",
            q: [
              Q("Which history item is unique to the neurogenic bladder interview?", "The underlying neurologic disorder", ["Number of sexual partners", "Family history of BPH", "Diet history only"], "The neurologic diagnosis (like MS, spinal cord injury or diabetes) explains whether the bladder will be spastic or flaccid, so it's the key history item in neurogenic bladder.")
            ]
          }),
          S(54, "Neurogenic bladder: symptoms", {
            why: "<p><b>Recurrent UTIs</b>, <b>leakage</b>, <b>overactive bladder</b>, <b>frequency</b>, <b>retention</b>, <b>underactive bladder</b>, and <b>loss of the feeling that the bladder is full</b>. Over- and underactive symptoms can both appear.</p>",
            q: [
              Q("Which sensory symptom is typical of neurogenic bladder?", "Loss of the feeling that the bladder is full", ["Burning with urination", "Flank pain", "Testicular pain"], "Damaged sensory nerves can no longer report fullness, so the patient doesn't feel the bladder filling. That leads to overdistension, retention and overflow without warning."),
              Q("Why are recurrent UTIs common in neurogenic bladder?", "Retained urine and catheters let bacteria grow", ["The prostate is infected", "Antibodies are low", "The urethra is too short"], "Retained urine is a culture medium, and many neurogenic patients use catheters that introduce bacteria. Both raise UTI risk (standard teaching).")
            ]
          }),
          S(55, "Spinal cord injury patterns", {
            why: "<p>Not required in detail. <b>Detrusor hyperactivity</b> → reflex emptying → smaller bladder over time. <b>Sphincter hyperactivity</b> → incomplete emptying. <b>Detrusor sphincter dyssynergia</b>: contraction against a <b>closed sphincter</b> → high pressure and <b>vesicoureteral reflux</b>. <b>Flaccidity</b>: lower motor neuron injury (<b>cauda equina, conus medullaris</b>) or acute <b>spinal shock</b> → chronic retention with overflow.</p>",
            q: [
              Q("What is detrusor sphincter dyssynergia?", "The bladder contracts against a closed sphincter", ["The sphincter is always open", "The bladder never contracts", "The prostate blocks the urethra"], "Normally the sphincter relaxes when the detrusor contracts. In detrusor sphincter dyssynergia, a spinal cord injury breaks that coordination, so the bladder squeezes against a closed sphincter, raising pressure and leaving urine behind."),
              Q("Which injuries produce a flaccid bladder?", "Cauda equina or conus medullaris injury, or acute spinal shock", ["Frontal lobe stroke", "Cervical disc bulge without cord injury", "Peripheral facial palsy"], "Injury to the cauda equina or conus medullaris damages the sacral reflex arc (lower motor neuron), so the detrusor can't contract and the bladder becomes flaccid. Acute spinal shock does the same temporarily."),
              Q("What can detrusor sphincter dyssynergia lead to?", "High bladder pressures and vesicoureteral reflux", ["Stress incontinence", "Polyuria", "Prostate enlargement"], "When the detrusor contracts against a closed sphincter, bladder pressure rises very high. That pressure can push urine back up the ureters (vesicoureteral reflux) and damage the kidneys.")
            ]
          }),
          S(56, "Neurogenic bladder: physical exam", {
            why: "<p><b>GU/pelvic exam</b> plus a <b>neurologic exam</b>: mental status, reflexes, strength, sensation, spinal levels, cognition, coordination. Spinal cord injury: extent of injury, <b>rectal sensation</b>, <b>rectal tone</b>, and the <b>bulbocavernosus reflex</b>.</p>",
            q: [
              Q("Which reflex is tested in spinal cord injury patients with neurogenic bladder?", "Bulbocavernosus reflex", ["Cremasteric reflex", "Babinski only", "Corneal reflex"], "The bulbocavernosus reflex (squeezing the glans or clitoris makes the anal sphincter contract) runs through S2-S4, the same sacral segments that control the bladder. Its presence tests that reflex arc."),
              Q("Which rectal findings are checked in spinal cord injury?", "Rectal sensation and rectal tone", ["Prostate size only", "Hemorrhoids", "Stool guaiac only"], "Rectal sensation and anal sphincter tone reflect the sacral nerves (S2-S4), which also control the bladder, so they help show the level and completeness of a spinal injury.")
            ]
          }),
          S(57, "Neurogenic bladder: work-up", {
            why: "<p><b>Neuro work-up</b> depends on the cause: if new, start it or <b>refer to neurology</b>. <b>Bladder work-up</b>: <b>UA and culture</b>, <b>urine cytology</b>, <b>kidney function (creatinine, BUN)</b>, <b>post-void residual</b> and <b>cystoscopy</b>. A urologist may add <b>urodynamics</b>.</p>",
            q: [
              Q("Which labs are part of the bladder work-up for neurogenic bladder?", "UA, urine culture, urine cytology, creatinine and BUN", ["PSA and testosterone", "TSH and cortisol", "Lipids and A1c only"], "The bladder work-up screens for infection (UA, culture), bladder cancer (cytology, since long-term catheter users are at higher risk) and kidney damage from high pressures or retention (creatinine, BUN)."),
              Q("Which two tests assess emptying and the bladder lining in neurogenic bladder?", "Post-void residual and cystoscopy", ["Bladder stress test and Q-tip", "Uroflow and PSA", "CT and MRI only"], "A post-void residual shows how well the bladder empties, and cystoscopy lets the urologist look at the bladder lining for stones, tumors or damage."),
              Q("What do you do for new-onset neurogenic bladder symptoms without a known cause?", "Start a neuro work-up or refer to neurology", ["Nothing", "Start oxybutynin only", "Order a PSA only"], "Neurogenic bladder symptoms with no known cause may be the first sign of a neurologic disease (like MS or cord compression), so a neuro work-up or neurology referral is needed to find it.")
            ]
          }),
          S(58, "Neurogenic bladder: first-line treatment", {
            why: "<p><b>Absorbent products</b> and <b>catheters</b>: <b>indwelling Foley</b> = the <b>mainstay</b> for bladder dysfunction; <b>suprapubic</b> = spinal cord injury with a malfunctioning bladder; <b>intermittent</b> = preferred in <b>younger patients</b> who are physically and mentally able to self-cath.</p>",
            q: [
              Q("Which catheter does the deck call the mainstay of bladder dysfunction treatment?", "Indwelling Foley", ["Condom catheter", "Ureteral stent", "Nephrostomy tube"], "The deck lists the indwelling Foley as the mainstay of treatment for bladder dysfunction, since it reliably drains the bladder. Condom catheters only collect, and stents and nephrostomies drain the kidneys."),
              Q("Which catheter is preferred for younger, capable patients?", "Intermittent self-catheterization", ["Indwelling Foley", "Suprapubic catheter", "Nephrostomy"], "Clean intermittent self-catheterization empties the bladder on a schedule without leaving a catheter in, lowering infection risk. It's preferred for younger patients who are physically and mentally able to do it."),
              Q("Which catheter suits spinal cord injury with a malfunctioning bladder?", "Suprapubic", ["Condom", "Ureteral", "Intermittent only"], "A suprapubic catheter goes through the lower abdomen into the bladder and is a good long-term option for spinal cord injury patients who can't empty, avoiding urethral damage from a long-term Foley.")
            ]
          }),
          S(59, "Neurogenic bladder: surgical care", {
            why: "<p>Depends on whether the problem behaves like <b>stress</b> or <b>urge</b> incontinence: periurethral <b>bulking</b>, <b>slings</b>, <b>artificial urinary sphincter</b> (stress-like), <b>sacral neuromodulation</b>, <b>Botox</b>, <b>bladder augmentation</b> (urge-like).</p>",
            q: [
              Q("What decides which surgery a neurogenic bladder gets?", "Whether it behaves like stress or urge incontinence", ["The patient's age only", "The PSA", "The serum sodium"], "If the neurogenic bladder leaks because the outlet is weak (stress-like), outlet procedures help (bulking, slings, artificial sphincter). If it leaks because the bladder is overactive (urge-like), bladder procedures help (neuromodulation, Botox, augmentation)."),
              Q("Which surgery enlarges a small, high-pressure bladder?", "Bladder augmentation", ["Mid-urethral sling", "Periurethral bulking", "Artificial sphincter"], "Bladder augmentation uses a piece of bowel to enlarge the bladder, increasing capacity and lowering pressure, which protects the kidneys in a small, spastic bladder. Slings, bulking and sphincters treat the outlet.")
            ]
          }),
          S(60, "Neurogenic bladder: medications", {
            why: "<p><b>Anticholinergics</b> ↓ bladder tone and contractions → less frequency and leakage. <b>Alpha-adrenergic agonists</b> ↑ storage when the sphincter is pathologically relaxed. <b>Cholinergics (bethanechol (Urecholine))</b> help a <b>hypotonic</b> bladder empty. <b>Alpha-blockers</b> relax the sphincter, lowering pressures. <b>TCAs</b> off label (notes: raise NE and serotonin, plus anticholinergic and muscle-relaxant effects).</p>",
            q: [
              Q("Which drug helps a hypotonic neurogenic bladder empty?", "Bethanechol (Urecholine)", ["Oxybutynin (Ditropan)", "Pseudoephedrine (Sudafed)", "Mirabegron (Myrbetriq)"], "Bethanechol is a cholinergic agonist that stimulates muscarinic receptors, helping a weak (hypotonic) detrusor contract and empty. Oxybutynin, pseudoephedrine and mirabegron would all make emptying worse."),
              Q("Which drug class increases storage when the sphincter is pathologically relaxed?", "Alpha-adrenergic agonists", ["Alpha-blockers", "Cholinergics", "Diuretics"], "Alpha agonists tighten the smooth muscle of the bladder neck, increasing outlet resistance and helping the bladder store urine when the sphincter is abnormally relaxed. Alpha blockers do the opposite."),
              Q("Why are alpha-blockers used in some neurogenic bladders?", "They relax the sphincter and lower bladder pressure during contraction", ["They make the detrusor stronger", "They reduce urine production", "They treat infection"], "Alpha-blockers relax the bladder neck and internal sphincter, lowering outlet resistance. That lets the bladder empty at lower pressure, which protects the kidneys from back-pressure."),
              Q("Which antidepressant class is used off label for bladder dysfunction?", "Tricyclic antidepressants", ["SSRIs", "MAO inhibitors", "Lithium"], "Tricyclics like imipramine have anticholinergic effects that relax the detrusor and alpha effects that tighten the outlet, so they're used off-label for bladder dysfunction. SSRIs and MAOIs don't have this bladder effect.")
            ]
          }),
          S(61, "Picture: receptor map for neurogenic bladder drugs", {
            pic: "<ul><li>The bladder receptor diagram again: pelvic nerve ACh → M3 (+) on the detrusor; hypogastric NA → beta-2/3 (-) on the detrusor and alpha-1 (+) at the internal sphincter and prostate; pudendal ACh → nicotinic (+) on the external sphincter.</li></ul>",
            why: "<p>Put each neurogenic bladder drug on the map: <b>anticholinergic</b> blocks M3 (calms a spastic bladder); <b>bethanechol</b> stimulates M3 (wakes a flaccid bladder); <b>alpha agonist</b> tightens alpha-1 at the outlet (stores more); <b>alpha-blocker</b> loosens it (empties at lower pressure).</p>",
            q: [
              Q("Which receptor does bethanechol stimulate?", "Muscarinic (M3) receptors on the detrusor", ["Alpha-1 receptors", "Beta-3 receptors", "Nicotinic receptors"], "Bethanechol mimics acetylcholine at the M3 muscarinic receptors on the detrusor, making it contract and helping a flaccid bladder empty."),
              Q("A spastic neurogenic bladder needs which receptor blocked?", "M3", ["Beta-3", "Alpha-2", "Nicotinic"], "In a spastic bladder, involuntary contractions come from acetylcholine acting on M3 receptors. Blocking M3 with an anticholinergic quiets those contractions.")
            ]
          })
        ],
        review: [
          Q("A 30-year-old with a cauda equina injury has a large, low-pressure bladder and dribbles. Type and best drainage if he can self-cath?", "Flaccid bladder; clean intermittent self-catheterization", ["Spastic bladder; oxybutynin", "Flaccid bladder; alpha agonist alone", "Spastic bladder; indwelling Foley only"], "A cauda equina injury damages the lower motor neurons, so the bladder is flaccid: big, low-pressure and can't contract, so it overflows. If he can self-catheterize, clean intermittent catheterization is the best way to drain it."),
          Q("A 45-year-old with MS has small frequent voids and reflex leaks. Which drug?", "An anticholinergic such as oxybutynin (Ditropan)", ["Bethanechol (Urecholine)", "Alpha agonist", "Finasteride (Proscar)"], "MS often causes an upper motor neuron (spastic) bladder that contracts involuntarily at small volumes. An anticholinergic like oxybutynin blocks M3 to calm those contractions. Bethanechol would make it worse."),
          Q("Which tests make up the neurogenic bladder bladder work-up?", "UA, culture, cytology, BUN/creatinine, PVR, cystoscopy", ["PSA, testosterone, LH", "Bladder stress test and Q-tip only", "Chest X-ray and ECG"], "The bladder work-up looks for infection (UA, culture), cancer (cytology), kidney damage (BUN, creatinine), emptying (PVR) and the bladder lining (cystoscopy). PSA and hormone labs don't evaluate neurogenic bladder.")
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
              Q("What are the two major functions of the prostate?", "Secrete and propel ejaculate fluid, and protect secretions with antibacterial effects", ["Produce sperm and testosterone", "Store urine and make renin", "Make LH and FSH"], "The prostate secretes and pushes out part of the ejaculate, and its fluid (rich in protein, enzymes and zinc) protects sperm with antibacterial effects. It doesn't make sperm, testosterone or renin."),
              Q("Which mineral in prostatic fluid contributes to its antibacterial effect?", "Zinc", ["Iron", "Calcium", "Iodine"], "Prostatic fluid is rich in zinc, which has antibacterial effects that help protect the urinary and reproductive tract.")
            ]
          }),
          S(64, "Three prostate tissues and their drug targets", {
            why: "<p><b>Epithelial</b>: makes secretions, growth driven by testosterone and DHT; targeted by <b>5-ARIs</b> and alpha-1 blockers. <b>Stroma</b>: fibrous smooth muscle <b>full of alpha-1 receptors</b>; NE → contraction → poor emptying; targeted by <b>alpha-1 blockers</b>. <b>Capsule</b>: thin connective tissue; targeted by alpha-1 blockers. In BPH <b>stroma : epithelium ≈ 5 : 1</b>.</p>",
            q: [
              Q("Which prostate tissue is full of alpha-1 receptors?", "Stroma", ["Epithelium", "Seminal vesicles", "Urethral mucosa"], "The stroma is fibromuscular smooth muscle packed with alpha-1 receptors. Norepinephrine makes it contract and squeeze the urethra, which is why alpha-1 blockers relieve BPH symptoms."),
              Q("Which tissue's growth is driven by testosterone and DHT and targeted by 5-ARIs?", "Epithelial tissue", ["Capsule only", "Stroma only", "Urethral lining"], "The epithelial (glandular) tissue grows under testosterone and DHT. 5-alpha reductase inhibitors block DHT production, so this tissue shrinks over months."),
              Q("What is the stromal to epithelial ratio in BPH?", "About 5:1", ["About 1:5", "About 1:1", "About 1:10"], "BPH nodules are mostly stroma, at a stromal-to-epithelial ratio of about 5:1. That's why alpha-1 blockers (which relax stroma) work so well and quickly."),
              Q("What does norepinephrine do to the prostatic stroma?", "Contracts it, which decreases bladder emptying", ["Relaxes it", "Shrinks it", "Has no effect"], "Norepinephrine acts on alpha-1 receptors in the stromal smooth muscle, making it contract and squeeze the urethra, so bladder emptying decreases. Alpha blockers block that.")
            ]
          }),
          S(65, "BPH epidemiology", {
            why: "<p>A normal young adult prostate weighs about <b>20 g</b>; it usually grows after <b>50</b>, and BPH becomes more common with every decade (autopsy data). Age is the dominant risk factor. (Exact prevalence numbers aren't in the LOs.)</p>",
            q: [
              Q("About how much does a normal young adult prostate weigh?", "20 g", ["5 g", "60 g", "100 g"], "A normal young adult prostate weighs about 20 g, roughly walnut size. It usually starts enlarging after age 50."),
              Q("After about what age does the prostate usually start to grow?", "50", ["20", "30", "80"], "The prostate usually stays about the same size until around age 50, then starts growing, which is why BPH symptoms become common in older men.")
            ]
          }),
          S(66, "Nonmodifiable risk factors", {
            why: "<p><b>Race</b>: Black men have larger prostates and more moderate-severe LUTS; <b>Asian men are less likely</b> to have BPH. <b>Family history</b>: ↑ BPH with family history of <b>bladder cancer</b>; <b>no association</b> with family history of <b>prostate cancer</b>. <b>Genetics</b>: earlier-onset BPH in families with BPH. <b>Prostatitis</b> ↑ BPH risk.</p>",
            q: [
              Q("Which race is less likely to have BPH?", "Asian men", ["Black men", "White men", "Hispanic men"], "The deck notes Asian men are less likely than white and Black men to have BPH. Black men tend to have larger prostates and more LUTS."),
              Q("Which family history is associated with BPH?", "Bladder cancer", ["Prostate cancer", "Lung cancer", "Pancreatic cancer"], "A family history of bladder cancer is associated with higher BPH risk, but surprisingly a family history of prostate cancer is not."),
              Q("Which prostate condition raises BPH risk?", "Prostatitis", ["Prostate abscess drained in childhood", "Hydrocele", "Varicocele"], "Prostatitis (prostate inflammation) has been linked to a higher risk of BPH in a population study. Hydroceles and varicoceles are testicular problems unrelated to the prostate.")
            ]
          }),
          S(67, "Modifiable risk factors", {
            why: "<p>↑ risk: <b>obesity, metabolic syndrome, impaired fasting glucose, diabetes</b> (faster growth, bigger glands), <b>coffee/caffeine</b>, <b>alcohol</b> (also interferes with BPH drugs), <b>high PSA</b>, <b>beta blockers</b>, <b>heavy smoking</b>. ↓ risk: <b>exercise</b>.</p>",
            q: [
              Q("Which modifiable factor lowers BPH risk?", "Exercise", ["Caffeine", "Beta blockers", "Heavy smoking"], "Regular exercise lowers the risk of BPH and LUTS. Caffeine, beta blockers and smoking are on the list of factors that raise risk."),
              Q("Which medication class is linked to increased BPH risk?", "Beta blockers", ["Alpha blockers", "ACE inhibitors", "Statins"], "The deck lists beta blockers among factors linked to increased BPH risk. Alpha blockers treat BPH, and ACE inhibitors and statins aren't listed."),
              Q("What extra problem does alcohol cause in BPH?", "It can interfere with BPH medications", ["It shrinks the prostate", "It cures LUTS", "It lowers PSA by half"], "Alcohol increases BPH and LUTS risk and can also interfere with BPH medications (adding to the dizziness of alpha blockers, for example). It doesn't shrink the prostate.")
            ]
          }),
          S(68, "Conditions that make LUTS worse", {
            why: "<p><b>Cardiovascular risk factors</b>: alpha-adrenergic fibers drive both HTN and BPH symptoms; heart disease and HTN mean worse LUTS. <b>Heart failure</b>: <b>BNP</b> and edema raise urine output, especially <b>at night</b>. <b>Neurologic conditions</b> worsen and confuse the picture. <b>Diabetes</b>: ↓ sensation, ↓ contractility, incomplete emptying, plus glucose <b>osmotic diuresis</b>.</p>",
            q: [
              Q("Why does heart failure worsen nocturia in BPH?", "BNP and mobilized edema raise urine output at night", ["It enlarges the prostate", "It blocks alpha receptors", "It causes stricture"], "In heart failure, fluid pools in the legs during the day. Lying down at night lets it return to the circulation, and BNP released by the stretched heart increases urine production, so the man wakes to urinate more."),
              Q("Name two ways diabetes worsens LUTS.", "Weaker bladder sensation and contractility, and osmotic diuresis", ["Prostate cancer and stricture", "Stress leaks and prolapse", "Hypercalcemia and stones only"], "Diabetes damages the bladder's nerves (weaker sensation and contraction) and high glucose pulls water into the urine (osmotic diuresis), so the man has both poor emptying and more urine."),
              Q("What links hypertension and BPH symptoms?", "Alpha-adrenergic activity drives both", ["Both are caused by beta-3 receptors", "Both are caused by low DHT", "There is no link"], "The alpha-adrenergic system raises blood pressure and also tightens the prostate and bladder neck. Overactivity of this system contributes to both hypertension and LUTS, which is why alpha blockers can help both.")
            ]
          }),
          S(69, "BPH histology: the transitional zone", {
            pic: "<ul><li>Normal and enlarged prostate drawings compressing the urethra; sagittal and coronal zone diagrams: central zone (CZ), transition zone (TZ) around the urethra, peripheral zone (PZ) toward the rectum, anterior fibromuscular stroma (AFS), ejaculatory duct.</li></ul>",
            why: "<p><b>BPH develops primarily in the transitional zone</b>, the cuff right around the urethra, so even modest growth narrows it. The peripheral zone lies against the rectum (where cancer usually starts and DRE can feel it, standard teaching).</p>",
            q: [
              Q("In which prostate zone does BPH mainly develop?", "Transitional zone", ["Peripheral zone", "Central zone", "Anterior fibromuscular stroma"], "BPH develops in the transition zone, the part of the prostate that wraps around the urethra. Prostate cancer usually starts in the peripheral zone."),
              Q("Why does transitional zone growth cause urinary symptoms?", "That zone wraps around the urethra", ["It touches the ureters", "It is next to the kidney", "It produces urine"], "The transition zone surrounds the urethra, so when it grows, it squeezes the urethra like a fist, causing obstructive urinary symptoms. It isn't near the ureters or kidneys.")
            ]
          }),
          S(70, "BPH histology and pathophysiology", {
            why: "<p>Normal: glandular epithelium in ducts, wrapped by <b>sympathetically innervated fibromuscular stroma</b>. BPH nodules are <b>mostly stroma</b>. Sequence: <b>nodules enlarge → normal tissue compressed → duct lumens blur → thick smooth-muscle capsule forms → the gland partially obstructs the urethra</b>.</p>",
            q: [
              Q("What are BPH nodules made of mostly?", "Stromal components", ["Malignant epithelium", "Fat", "Calcium"], "BPH nodules are made mainly of stroma (fibromuscular tissue), not cancer cells. That's why alpha blockers, which relax the stroma, work well."),
              Q("What is the end result of the BPH nodule sequence?", "Partial obstruction of the urethra", ["Ureteral stones", "Prostate cancer", "Bladder cancer"], "As nodules grow, they compress normal prostate tissue and a thick smooth-muscle capsule forms, and the end result is partial obstruction of the urethra, causing voiding symptoms."),
              Q("What innervates the prostatic stroma?", "The sympathetic nervous system", ["The parasympathetic pelvic nerve only", "The pudendal nerve", "The vagus nerve"], "The prostatic stroma is innervated by sympathetic nerves; norepinephrine acts on alpha-1 receptors to contract it. That's the target of alpha-blockers.")
            ]
          }),
          S(71, "BPH pathogenesis: hormones, age and Leydig cells", {
            why: "<p>Testosterone, <b>DHT</b> and estrogen play a role but are <b>not sufficient</b>. <b>Age and Leydig cells are essential</b>. <b>DHT increases cell proliferation</b>; <b>5-alpha reductase converts testosterone to DHT</b>.</p>",
            q: [
              Q("Which two things are essential for BPH to develop?", "Age and Leydig cells", ["Estrogen and smoking", "Diabetes and obesity", "Prostatitis and caffeine"], "Hormones contribute but aren't enough on their own. BPH requires aging and functioning Leydig cells (testes making testosterone). Men castrated before puberty don't develop BPH."),
              Q("Which enzyme converts testosterone to DHT?", "5-alpha reductase", ["Aromatase", "21-hydroxylase", "Carbonic anhydrase"], "5-alpha reductase converts testosterone into DHT, the more potent androgen that drives prostate growth. Finasteride and dutasteride block it. Aromatase makes estrogen."),
              Q("What does DHT do in the prostate?", "Increases cell proliferation", ["Causes apoptosis", "Relaxes smooth muscle", "Lowers PSA"], "DHT binds androgen receptors in the prostate and stimulates cell proliferation, making the gland grow. That's why lowering DHT shrinks the prostate.")
            ]
          }),
          S(72, "Picture: BPH pathogenesis pathway", {
            pic: "<ul><li>Testosterone enters stromal cells, where 5-alpha reductase type 2 converts it to DHT; DHT binds the androgen receptor in the nucleus and makes growth factors. In epithelial cells, testosterone and DHT also bind the androgen receptor and make growth factors. DHT is also produced peripherally by type 1 and type 2 5-alpha reductase.</li></ul>",
            why: "<p>The <b>stromal cell</b> makes DHT with <b>type 2</b> 5-alpha reductase; DHT drives <b>growth factors</b> in stroma and epithelium. Peripheral DHT comes from types 1 and 2. That's why <b>finasteride</b> (type 2 only) and <b>dutasteride</b> (types 1 and 2) both shrink the prostate.</p>",
            q: [
              Q("Which 5-alpha reductase type works in the prostatic stromal cell?", "Type 2", ["Type 1 only", "Type 3", "None"], "Inside prostatic stromal cells, testosterone is converted to DHT by 5-alpha reductase type 2, the type finasteride blocks. Dutasteride blocks both type 1 and type 2."),
              Q("What does DHT binding to the androgen receptor produce?", "Growth factors", ["PSA only", "Estrogen", "Renin"], "DHT binding to the androgen receptor turns on genes that make growth factors, which drive the prostatic cells to proliferate.")
            ]
          })
        ],
        review: [
          Q("Why does an alpha-blocker help BPH within days while finasteride takes months?", "BPH is mostly smooth-muscle stroma that relaxes right away; shrinking the gland takes months", ["Finasteride is absorbed slowly", "Alpha-blockers shrink the gland faster", "Finasteride only works at night"], "Most of the BPH gland is smooth-muscle stroma, so an alpha-blocker relaxes it and opens the urethra within days. Finasteride works by shrinking the gland, which takes months of lowered DHT."),
          Q("A 60-year-old exercises daily, has no diabetes, and drinks no coffee or alcohol. Which BPH risk factor can't he change?", "His age", ["His exercise", "His caffeine intake", "His alcohol intake"], "Exercise, caffeine and alcohol are modifiable risk factors he's already controlling. Age is the one risk factor nobody can change, and BPH grows more common with it."),
          Q("A man's father had prostate cancer. Does that raise his BPH risk?", "No, there is no association", ["Yes, strongly", "Only if he is Asian", "Only after 80"], "The deck notes there's no association between a family history of prostate cancer and BPH. Only a family history of bladder cancer is linked.")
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
              Q("How well does prostate size match BPH symptoms?", "Poorly", ["Exactly", "Only on ultrasound", "Only in young men"], "Prostate size and symptoms don't correlate well: a large gland may cause no symptoms, while a small one pressing on the urethra can cause a lot. Symptoms, not size, guide treatment."),
              Q("Can a man have BPH without symptoms?", "Yes, many are completely asymptomatic", ["No, never", "Only before age 40", "Only with prostate cancer"], "BPH is a microscopic diagnosis that becomes very common with age, but many men with it never have urinary symptoms. Treatment is only for bothersome symptoms or complications.")
            ]
          }),
          S(74, "LUTS: storage vs voiding", {
            why: "<p><b>Storage (irritative)</b>: daytime frequency, <b>nocturia</b>, <b>urgency</b>, incontinence. <b>Voiding (obstructive)</b>: <b>slow</b> stream, splitting/spraying, <b>intermittent</b> stream, <b>hesitancy</b>, <b>straining</b>, <b>terminal dribbling</b>. Notes: telling them apart guides testing and treatment.</p>",
            q: [
              Q("Which LUTS are storage (irritative)?", "Frequency, nocturia, urgency, incontinence", ["Hesitancy, straining, weak stream", "Spraying and terminal dribbling", "Intermittency and straining"], "Storage (irritative) symptoms happen while the bladder is filling: frequency, nocturia, urgency and incontinence. Hesitancy, straining and weak stream are voiding symptoms."),
              Q("Which LUTS are voiding (obstructive)?", "Slow stream, hesitancy, straining, terminal dribbling", ["Frequency, urgency, nocturia", "Dysuria and fever", "Flank pain"], "Voiding (obstructive) symptoms happen while trying to empty past a blockage: slow stream, hesitancy, straining, intermittency and terminal dribbling."),
              Q("Why distinguish storage from voiding symptoms?", "It guides testing and treatment", ["It predicts PSA", "It decides the prostate size", "It isn't useful"], "Storage symptoms point to an irritable bladder and may respond to bladder-calming drugs, while voiding symptoms point to obstruction and respond to alpha-blockers. Sorting them guides testing and treatment.")
            ]
          }),
          S(75, "International Prostate Symptom Score (IPSS)", {
            pic: "<ul><li>AUA symptom score / IPSS: 7 questions about the past month, each scored 0 (not at all) to 5 (almost always): incomplete emptying, urinating again within 2 hours (frequency), stopping and starting (intermittency), difficulty postponing (urgency), weak stream, pushing or straining, and nocturia (0 to 5 or more times).</li><li>Total: 0-7 mild, 8-19 moderate, 20-35 severe.</li><li>Quality of life due to urinary symptoms: delighted (0) to terrible (6).</li></ul>",
            why: "<p>Know the cutoffs: <b>0-7 mild, 8-19 moderate, 20-35 severe</b>. They drive treatment: alpha-blocker for mild-moderate, <b>combination for 20 or more</b>, and <b>referral over 20</b>.</p>",
            q: [
              Q("What IPSS total is mild?", "0-7", ["8-19", "20-35", "36-40"], "An IPSS of 0-7 means mild symptoms, often managed with watchful waiting and lifestyle changes."),
              Q("What IPSS total is moderate?", "8-19", ["0-7", "20-35", "5-10"], "An IPSS of 8-19 means moderate symptoms, where medication is often considered."),
              Q("What IPSS total is severe?", "20-35", ["8-19", "0-7", "15-20"], "An IPSS of 20-35 means severe symptoms, where medication and possibly referral for procedures are considered."),
              Q("How many symptom questions does the IPSS have?", "7", ["3", "10", "20"], "The IPSS has 7 symptom questions, each scored 0 to 5, for a maximum of 35 points, plus a separate quality-of-life question.")
            ]
          }),
          S(76, "Atypical presentation, progression, complications", {
            why: "<p><b>Hematuria</b> (micro or gross) can occur in BPH, <b>but still work it up</b>: older men also get prostate and <b>bladder cancer</b>. LUTS prevalence rises with age and varies over time. <b>Untreated BPH</b> → <b>acute urinary retention, recurrent UTIs, hydronephrosis, renal failure</b>.</p>",
            q: [
              Q("A man with known BPH has hematuria. What should you do?", "Work it up anyway", ["Blame BPH and stop", "Start finasteride only", "Ignore it"], "Hematuria has many causes in an older man, including bladder and prostate cancer, and BPH is common enough that it can coexist with them by chance. Blaming the prostate without a work-up risks missing a cancer that presents the same way. So the presence of BPH never ends the hematuria evaluation."),
              Q("Which complications can untreated BPH cause?", "Acute retention, recurrent UTIs, hydronephrosis, renal failure", ["Testicular atrophy and gynecomastia", "Stress incontinence only", "Prostate cancer"], "An enlarged prostate narrows the urethra, so the bladder must push against resistance and may not empty fully. Stagnant residual urine breeds infection, and if the obstruction is complete or long-standing, pressure backs up into the ureters and kidneys, causing hydronephrosis and renal failure. Testicular changes and cancer are not consequences of BPH.")
            ]
          }),
          S(77, "BPH history", {
            why: "<p>Ask about <b>urethral trauma, infection or instrumentation</b> (stricture), <b>gross hematuria</b>, <b>neurologic disease</b>, <b>smoking</b>, and drugs that <b>weaken the detrusor (anticholinergics)</b> or <b>raise outflow resistance (sympathomimetics</b>, notes: epinephrine, pseudoephedrine). Nocturia or polyuria → a <b>voiding record</b> of frequency and volume.</p>",
            q: [
              Q("Which drug group raises outflow resistance in BPH?", "Sympathomimetics such as pseudoephedrine", ["Anticholinergics", "Diuretics", "Alpha-blockers"], "The prostate stroma and bladder neck are full of alpha-1 receptors, so a sympathomimetic like pseudoephedrine contracts that smooth muscle and squeezes the urethra shut. Anticholinergics also worsen BPH, but by weakening the detrusor (the push), not by raising outflow resistance (the outlet). Alpha-blockers do the opposite and relax the outlet."),
              Q("Which history clue points to urethral stricture instead of BPH?", "Prior urethral trauma, infection or instrumentation", ["Family history of BPH", "Age over 60", "Nocturia"], "Trauma, infection or instrumentation of the urethra heals with scar tissue that narrows the channel, producing a weak stream just like BPH. Asking about these events is how you catch a stricture, which needs a different treatment than prostate-directed drugs. Age and nocturia are expected in BPH and don't point elsewhere."),
              Q("What tool helps evaluate nocturia or polyuria in BPH?", "A voiding record of frequency and volume", ["A PSA", "A cystoscopy", "A CT scan"], "Nocturia can come from making too much urine (polyuria, for example from diabetes or evening fluids) or from a bladder that can't hold much because of obstruction. A voiding diary of times and volumes separates the two: large volumes point to polyuria, frequent small volumes point to the bladder or prostate. PSA, cystoscopy and CT don't measure urine output.")
            ]
          }),
          S(78, "Digital rectal exam", {
            pic: "<ul><li>Drawing of a digital rectal exam with the finger palpating the prostate through the rectal wall.</li></ul>",
            why: "<p>Normal: <b>walnut-sized, firm, nontender</b>. <b>Exquisitely tender → prostatitis.</b> <b>Asymmetry or nodules → suspect cancer.</b> BPH: <b>larger than normal and symmetric</b>, but not reliable enough to diagnose alone. Check <b>rectal tone</b>: decreased tone or <b>absent perineal sensation → neurologic cause</b> → neuro exam.</p>",
            q: [
              Q("What does a normal prostate feel like on DRE?", "Walnut-sized, firm and nontender", ["Hard and nodular", "Boggy and very tender", "Absent"], "The healthy prostate is about the size of a walnut and feels firm and smooth, like the tip of your nose, without tenderness. Knowing the normal is what lets you recognize abnormal findings: hard nodules suggest cancer, a boggy tender gland suggests prostatitis."),
              Q("What does an exquisitely tender prostate suggest?", "Prostatitis", ["BPH", "Prostate cancer", "Normal aging"], "Acute bacterial infection inflames and swells the gland, so pressing on it during the DRE is exquisitely painful. BPH enlarges the gland without inflammation, and early cancer is usually painless, so marked tenderness points to prostatitis."),
              Q("What do asymmetry or nodules on DRE suggest?", "Malignancy", ["BPH", "Prostatitis", "Normal prostate"], "Prostate cancer usually arises in the peripheral zone, which lies right against the rectum, and grows as a focal hard lump that distorts the gland's symmetry. BPH, by contrast, enlarges the gland evenly and stays smooth. Any asymmetry or nodule therefore raises suspicion for malignancy."),
              Q("What does decreased rectal tone or absent perineal sensation suggest?", "A neurologic cause of the urinary symptoms", ["BPH", "Prostatitis", "Normal aging"], "Voiding depends on intact sacral nerves (S2-S4), which also supply anal sphincter tone and perineal sensation. If those are reduced, the urinary symptoms may come from a neurogenic bladder rather than a large prostate. That finding shifts the work-up toward a neurologic cause.")
            ]
          }),
          S(79, "Picture: male rectal anatomy and exam", {
            pic: "<ul><li>Sagittal drawing of the male pelvis showing the prostate in front of the rectum, the bladder above it, and the examining finger in the rectum.</li></ul>",
            why: "<p>The prostate sits directly <b>in front of the rectum</b>, so the <b>posterior</b> surface is what the finger feels. That is why peripheral-zone cancers are often palpable, while central growth is felt only as overall enlargement (standard teaching).</p>",
            q: [
              Q("Which surface of the prostate does the DRE feel?", "The posterior surface", ["The anterior surface", "The superior surface only", "The internal transitional zone directly"], "The prostate sits directly in front of the rectum, so a finger in the rectum presses through the anterior rectal wall onto the gland's back (posterior) surface. That surface is mostly peripheral zone, which is why cancers there can often be felt. The anterior surface and the inner transition zone can't be reached directly.")
            ]
          }),
          S(80, "DRE technique and diagnosis", {
            why: "<p>Feel <b>two firm lobes with a central furrow (median sulcus)</b>; sweep the index finger <b>superiorly across the top</b> and <b>laterally across each lobe</b> for nodules, softness, induration or tenderness. Diagnosis = irritative and/or obstructive symptoms <b>plus exam</b>; <b>no biopsy</b> is needed to diagnose BPH.</p>",
            q: [
              Q("What is the median sulcus?", "The furrow between the two lateral prostate lobes", ["A nodule in the peripheral zone", "The bladder neck", "The verumontanum"], "The two lateral lobes of the prostate are separated by a shallow groove in the midline called the median sulcus, which you feel as a furrow on DRE. As BPH enlarges the lobes, they bulge and fill in that groove, so losing the sulcus is a sign of a large gland."),
              Q("Is a prostate biopsy needed to diagnose BPH?", "No", ["Yes, always", "Only for glands over 30 g", "Only if IPSS is over 7"], "BPH is a clinical diagnosis made from typical symptoms, a smooth symmetric enlarged gland on exam and a basic work-up. Biopsy is only for suspected cancer, such as a nodule or concerning PSA. Gland size and IPSS guide treatment, not whether a biopsy is needed.")
            ]
          }),
          S(81, "Estimating prostate size on DRE", {
            pic: "<ul><li>Drawings A-F of the finger on a growing prostate: A normal (grade I, about 20 g); B grade I/II, 30 g; C grade II, 40 g; D grade II/III, about 50 g; E grade III, loss of the median sulcus, about 60 g; F grade IV, 80 g or more, loss of the median sulcus, unable to reach the upper limit.</li></ul>",
            why: "<p>The two landmarks: <b>losing the median sulcus</b> (grade III, about 60 g) and <b>not reaching the top</b> of the gland (grade IV, 80 g or more). Size matters for drug choice: <b>5-ARIs work best above 50-60 g</b>.</p>",
            q: [
              Q("At which grade is the median sulcus lost?", "Grade III (about 60 g)", ["Grade I (about 20 g)", "Grade I/II (about 30 g)", "Grade II (about 40 g)"], "As the lateral lobes enlarge, they gradually fill in the median sulcus until it can no longer be felt. In the deck's grading, that happens at grade III, around 60 g. Smaller grades still have a palpable sulcus."),
              Q("What defines a grade IV prostate on DRE?", "80 g or more; the examiner can't reach the upper limit", ["Walnut size", "A single nodule", "Exquisite tenderness"], "In grade IV the prostate is so large (about 80 g or more) that the examining finger can't reach its upper border. Walnut size is normal, a single nodule suggests cancer, and tenderness suggests prostatitis, so none of those define grade IV.")
            ]
          }),
          S(82, "Picture: prostatitis, BPH and cancer", {
            pic: "<ul><li>Cartoon \"The abnormal prostate\": prostatitis (acute symptoms of urinary infection, obstructive symptoms, perineal or suprapubic pain); benign prostatic hyperplasia (most common benign tumor in men, obstructive or irritative voiding symptoms, \"just one drop\"); prostate cancer (prostatic induration on DRE or elevation of PSA, typically asymptomatic).</li></ul>",
            why: "<p>Three prostates, three stories: <b>prostatitis</b> = infection symptoms and <b>perineal/suprapubic pain</b>; <b>BPH</b> = the most common benign tumor in men, <b>obstructive or irritative LUTS</b>; <b>cancer</b> = <b>induration on DRE or a high PSA</b>, usually <b>no symptoms</b>.</p>",
            q: [
              Q("How does prostate cancer typically present?", "Asymptomatic, found by induration on DRE or a high PSA", ["Fever and perineal pain", "Sudden severe LUTS", "Acute retention in most men"], "Early prostate cancer usually grows in the peripheral zone away from the urethra, so it rarely blocks urine flow or causes pain. It is typically found without symptoms, by a hard area on DRE or a rising PSA. Fever and perineal pain point to prostatitis, and prominent LUTS point to BPH."),
              Q("Which prostate problem causes perineal or suprapubic pain with infection symptoms?", "Prostatitis", ["BPH", "Prostate cancer", "Normal aging"], "Prostatitis is an infection of the gland, so it causes infection symptoms (fever, dysuria) plus pain referred to the perineum or above the pubis from the inflamed prostate. BPH and early prostate cancer enlarge the gland without inflammation, so they usually don't hurt.")
            ]
          }),
          S(83, "Diagnostic evaluation: labs", {
            why: "<p><b>Urinalysis</b> for everyone (culture only with other evidence of UTI). <b>PSA: shared decision</b> with the patient. Consider <b>serum creatinine</b> only when renal impairment is suspected: a high creatinine may mean <b>outlet obstruction</b> or kidney disease and <b>raises surgical risk</b>; if elevated, order a <b>GU ultrasound</b>.</p>",
            q: [
              Q("When is a urine culture needed in a BPH work-up?", "Only with other evidence of UTI", ["Always", "Never", "Only before surgery"], "A urinalysis screens for infection and blood in every BPH work-up. If it shows no signs of infection, a culture adds nothing, so it is only sent when there is other evidence of a UTI, such as pyuria, nitrites or symptoms."),
              Q("How is the decision to check PSA in BPH made?", "Shared decision with the patient", ["Never checked", "Always without discussion", "Only by the urologist"], "PSA can detect prostate cancer early, but it also rises from BPH and inflammation, leading to false alarms, biopsies and overtreatment. Because the test has real benefits and real harms, the deck says the decision to check it is shared with the patient after discussing those trade-offs."),
              Q("What test follows an elevated creatinine in a BPH patient?", "Genitourinary ultrasound", ["Prostate biopsy", "Bone scan", "Cystoscopy first"], "A high creatinine in a man with BPH raises concern that obstruction has backed urine up into the kidneys. A renal and bladder ultrasound shows hydronephrosis and a full bladder, confirming obstructive kidney injury, without radiation or contrast. Biopsy, bone scan and cystoscopy don't look at the kidneys.")
            ]
          }),
          S(84, "Diagnostic evaluation: PSA", {
            html: "<ul><li>BPH Diagnostic Evaluation</li><li>Serum PSA (Prostate Specific Antigen)<ul><li>Screen for prostate cancer in men with BPH between the ages of 50 and 69 years after shared decision-making.<ul><li>Most helpful when analyzed year to year</li><li>Strong consideration for referral if PSA doubles in one year.</li></ul></li><li>Be aware of pitfalls associated with PSA:<ul><li>High PSA values can occur in BPH. Check free PSA in men with BPH because it has a higher correlation with prostate volume than total PSA.</li><li>Pts with prostate cancer can have normal PSA results.</li><li>PSA should be checked prior to initiation of 5ARIs due to medication ability to decrease prostate size.</li></ul></li></ul></li></ul>",
            why: "<p>PSA is a <b>trend</b> test: compare <b>year to year</b>, and a PSA that <b>doubles in a year</b> means referral. Pitfalls: <b>BPH raises PSA</b> (free PSA tracks volume better), <b>cancer can have a normal PSA</b>, and <b>5-ARIs lower PSA</b>, so get a baseline first.</p>",
            q: [
              Q("In which age range does the deck screen men with BPH for prostate cancer, after shared decision-making?", "50-69", ["30-39", "40-45", "Over 85 only"], "The deck follows the usual screening window of 50 to 69 years, after a shared decision, because this is where finding prostate cancer early is most likely to help. Younger men rarely have it, and in the very old the harms of screening usually outweigh the benefit."),
              Q("Which PSA change strongly suggests referral?", "Doubling within one year", ["A drop on finasteride", "A stable value for 5 years", "A rise of 0.1 in a year"], "PSA is most informative as a trend, and BPH raises it only slowly as the gland grows. A PSA that doubles within one year is rising much faster than benign growth would explain, which suggests cancer and is a strong reason to refer. A drop on finasteride is expected, and tiny rises are not concerning."),
              Q("Why check PSA before starting a 5-ARI?", "5-ARIs lower PSA, so a baseline is needed", ["5-ARIs raise PSA", "PSA predicts 5-ARI side effects", "It is required for insurance"], "5-ARIs shrink prostate tissue and cut PSA roughly in half. Without a pre-treatment value, a later PSA would look falsely reassuring and could hide a cancer. A baseline lets you double the on-treatment value and still follow the true trend."),
              Q("Which PSA measure correlates better with prostate volume in BPH?", "Free PSA", ["Total PSA", "PSA velocity alone", "PSA density in the urine"], "Cancer cells release PSA that is mostly bound to proteins, while benign prostate tissue releases relatively more free PSA. So in a man with BPH, free PSA tracks the volume of benign tissue better, and a low free fraction raises cancer concern. Total PSA alone can't tell benign enlargement from cancer.")
            ]
          }),
          S(85, "Picture: a BPH patient's labs", {
            pic: "<ul><li>Urine dipstick table (all negative except trace blood; pH 7.5, specific gravity 1.015); fasting basic metabolic profile (BUN 6, creatinine 0.5, eGFR over 60, sodium 135, potassium 3.8, glucose 79); PSA by age 50-59: 3.0, 3.5, 2.8, 3.3, 3.6, 3.7, 4.7 (a short-term repeat showed 3.7), 4.7, 4.6, 4.9 ng/mL (reference 0.0-4.0).</li></ul>",
            why: "<p>Read PSA as a <b>trend</b>: this man drifts slowly from 3.0 to 4.9 over ten years, a gradual BPH-type rise, and one high value fell on <b>repeat</b>. Normal creatinine means no ultrasound is needed for the kidneys.</p>",
            q: [
              Q("A man's PSA slowly drifts from 3.0 to 4.9 over 10 years; one spike fell on repeat. How should it be read?", "As a slow trend, re-checked and discussed rather than one value", ["As cancer: biopsy today", "As meaningless", "As proof of prostatitis"], "PSA naturally drifts upward as BPH enlarges the gland, and single readings can spike from things like infection or recent ejaculation and then fall on repeat. That is why the deck reads PSA year to year as a trend and confirms odd values before acting. A slow drift without doubling calls for discussion and follow-up, not an immediate biopsy.")
            ]
          }),
          S(86, "Initial tests: PVR and uroflowmetry", {
            why: "<p><b>PVR</b> = urine left after voiding. <b>Uroflowmetry</b> = speed, strength, volume and pattern of the stream. Both check for <b>urinary retention</b> and rule out other voiding disorders.</p>",
            q: [
              Q("What does uroflowmetry measure?", "Speed, strength, volume and pattern of the urine stream", ["Urine left after voiding", "Bladder pressure during filling", "Prostate size"], "Uroflowmetry has the patient void into a special device that records how fast urine flows, how much comes out and the shape of the stream over time. A low, flat, prolonged curve suggests obstruction or a weak bladder. Leftover urine is the PVR, and bladder pressure needs a pressure-flow study."),
              Q("What do PVR and uroflowmetry look for in BPH?", "Urinary retention or other voiding disorders", ["Prostate cancer", "Kidney stones", "UTI"], "Both tests ask how well the bladder empties: PVR measures what's left behind, and uroflowmetry measures the strength of the stream. Together they detect urinary retention and point to other voiding disorders, which affects treatment. They don't diagnose cancer, stones or infection.")
            ]
          }),
          S(87, "Additional tests (not initial)", {
            why: "<p><b>Urine cytology</b>: bladder cancer screen for <b>smokers</b> or worsening/non-responding symptoms. <b>Pressure-flow study</b>: bladder pressure with flow, for worsening symptoms. <b>GU ultrasound</b>: rule out obstruction with <b>renal dysfunction or UTI</b>. <b>Urethrocystoscopy</b>: <b>stricture, bladder stones, bladder cancer</b>; consider with a history suggesting stricture or <b>bladder neck contracture</b>. Others: prostate ultrasound, max flow rate, urodynamics.</p>",
            q: [
              Q("Which BPH patient should get urine cytology?", "A smoker, or one whose symptoms worsen or don't respond", ["Every man at the first visit", "Men under 40 only", "Nobody"], "Urine cytology looks for cancer cells shed from the bladder lining. Smoking is the biggest risk factor for bladder cancer, and LUTS that worsen or don't respond to BPH treatment may actually be coming from a bladder tumor. It isn't part of the routine first visit."),
              Q("Which test finds urethral stricture, bladder stones and bladder cancer?", "Urethrocystoscopy", ["Uroflowmetry", "PSA", "IPSS"], "Urethrocystoscopy passes a scope through the urethra into the bladder, so it directly shows a narrowed urethra, stones sitting in the bladder and bladder tumors. Uroflowmetry only measures flow, and PSA and IPSS are blood and symptom tools that can't see inside."),
              Q("When is a GU ultrasound added in BPH?", "With renal dysfunction or a UTI, to rule out obstruction", ["In every man", "Only before a PSA", "Never"], "Renal dysfunction or a UTI in a man with BPH raises concern that obstruction is backing urine up or causing stasis. Ultrasound shows hydronephrosis and residual urine safely, so it is added in those situations rather than for every patient.")
            ]
          }),
          S(88, "Case: a rising PSA", {
            why: "<p>A 73-year-old with BPH: PSA 5-6 for years, then <b>7.12 → 16.4 within a year</b> (more than doubled), and the DRE now shows a large gland with <b>asymmetry and 2 possible nodules</b>. Next step: <b>refer to urology</b> for a prostate cancer evaluation (biopsy), even though prior testing 6 years ago was normal.</p>",
            q: [
              Q("A 73-year-old's PSA rose from 7.1 to 16.4 in a year and his prostate is asymmetric with nodules. Next step?", "Refer to urology for a cancer work-up", ["Start finasteride and recheck in a year", "Reassure because past testing was normal", "Start tamsulosin only"], "A PSA that more than doubles in a year plus an asymmetric, nodular prostate are both features of cancer, not benign growth. Together they need urology referral for a cancer work-up such as biopsy. Finasteride would lower the PSA and hide the trend, and tamsulosin only treats symptoms."),
              Q("Why doesn't his normal urology work-up 6 years ago reassure you?", "New nodules and a doubled PSA are new findings", ["Old tests are always wrong", "PSA never changes", "BPH explains everything"], "A normal work-up six years ago only tells you what was true then. Since then the PSA has doubled and the exam has changed to an asymmetric, nodular gland, which are new findings that need a new evaluation. Prostate cancer can develop after an earlier negative work-up.")
            ]
          }),
          S(89, "Differential diagnosis of BPH", {
            why: "<p><b>Urethral stricture</b> (voiding symptoms, recurrent UTIs, prior instrumentation or trauma). <b>Bladder neck contracture</b> (scarring after urologic surgery or prostate radiation). <b>Prostate cancer</b> (usually silent). <b>UTI/acute prostatitis</b> (dysuria, pelvic pain, frequency; culture). <b>Neurogenic bladder</b> (chronic neuro disease such as MS). With hematuria: <b>bladder stones</b> (painless hematuria + incomplete emptying) or <b>bladder cancer</b> (painless hematuria, smoker).</p>",
            q: [
              Q("Which BPH look-alike follows prior urologic surgery or prostate radiation?", "Bladder neck contracture", ["Urethral stricture from a straddle injury", "Prostatitis", "Neurogenic bladder"], "Surgery or radiation at the bladder neck heals with scar tissue that contracts and narrows the outlet, causing voiding symptoms that mimic BPH. A urethral stricture is also a scar, but it comes from urethral trauma, infection or instrumentation rather than prostate treatment. Prostatitis and neurogenic bladder have different histories."),
              Q("A BPH patient has painless hematuria and incomplete emptying. Which diagnosis fits?", "Bladder calculi", ["Acute prostatitis", "Urethral stricture", "Testicular torsion"], "When a large prostate keeps the bladder from emptying, the leftover urine stagnates and its minerals crystallize into bladder stones. Stones irritate the bladder lining and cause bleeding, so painless hematuria with incomplete emptying fits. Prostatitis is painful, and stricture and torsion don't cause stones."),
              Q("How do you separate a UTI or acute prostatitis from BPH?", "Urine culture", ["PSA", "IPSS", "Uroflowmetry"], "UTI and acute prostatitis can cause frequency, urgency and weak stream just like BPH, but they are infections. A urine culture proves infection and identifies the organism to treat. PSA, IPSS and uroflowmetry can be abnormal in both conditions, so they don't separate them."),
              Q("A smoker with BPH has painless gross hematuria. Which diagnosis must be excluded?", "Bladder cancer", ["Prostatitis", "Kidney stone only", "Epididymitis"], "Smoking is the leading risk factor for bladder cancer, and painless gross hematuria is its classic presentation. Even in a man with BPH, that combination must be worked up (cystoscopy and imaging) before blaming the prostate. Prostatitis and epididymitis are painful.")
            ]
          })
        ],
        review: [
          Q("A 64-year-old has nocturia, weak stream, straining; DRE smooth, symmetric, enlarged; UA normal; IPSS 14. What is the diagnosis and next step?", "Moderate BPH; lifestyle changes plus an alpha-1 blocker", ["Prostate cancer; biopsy", "Prostatitis; antibiotics", "Severe BPH; TURP now"], "Nocturia, weak stream and straining with a smooth, symmetric, enlarged gland and a clean urinalysis are classic BPH, and an IPSS of 14 falls in the moderate range (8-19). Moderate symptoms are treated with lifestyle changes plus an alpha-1 blocker. A benign exam argues against cancer, a normal UA against prostatitis, and surgery is not first line."),
          Q("A man with LUTS has decreased rectal tone and absent perineal sensation. Next?", "Full neurologic exam", ["Finasteride", "Reassurance", "Urine cytology only"], "Reduced anal tone and lost perineal sensation mean the sacral nerves that control the bladder may be damaged, so the LUTS could be neurogenic rather than from the prostate. A full neurologic exam looks for the cause, such as a spinal cord or cauda equina problem. Treating it as BPH would miss that."),
          Q("Which tests are the initial BPH work-up?", "UA, shared-decision PSA, PVR and uroflowmetry", ["CT, MRI and cystoscopy", "Biopsy and bone scan", "Cytology and pressure-flow study"], "The initial work-up is a urinalysis, a PSA after shared decision-making, and the bladder-emptying tests PVR and uroflowmetry. Imaging, cystoscopy, cytology, pressure-flow studies and biopsy are saved for specific findings such as hematuria, smoking, renal dysfunction or failure of treatment.")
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
              Q("What is first-line treatment for BPH?", "Behavioral and lifestyle changes", ["Tamsulosin", "Finasteride", "TURP"], "Many men with BPH have mild symptoms that improve with simple changes like limiting evening fluids, cutting caffeine and alcohol, and double voiding. These carry no side effects, so the deck calls them first line, used before or alongside drugs. Drugs and surgery are added when symptoms still bother the patient."),
              Q("What is double voiding?", "Voiding, waiting briefly, then voiding again to empty more completely", ["Voiding twice as often", "Drinking double fluids", "Using two catheters"], "After the first void, waiting a short moment and trying again lets the bladder contract once more and push out urine left behind. This lowers the residual volume, which means less frequency and less infection risk. It isn't about voiding more often or drinking more.")
            ]
          }),
          S(91, "Medications that cause LUTS", {
            why: "<p><b>Alpha-1 agonists</b> (midodrine, pseudoephedrine, ephedrine, phenylephrine, oral and nasal) contract prostate muscle. <b>Anticholinergics</b> (antihistamines, TCAs, phenothiazines) weaken the detrusor and prevent emptying. <b>Diuretics</b> (HCTZ, furosemide, spironolactone) and <b>AChE inhibitors (donepezil (Aricept))</b> cause polyuria that feels like frequency. <b>Alcohol</b>: polyuria, frequency, urgency.</p>",
            q: [
              Q("How do alpha-1 agonists such as pseudoephedrine worsen BPH?", "They contract prostate smooth muscle", ["They weaken the detrusor", "They cause polyuria", "They enlarge the gland"], "Pseudoephedrine and similar drugs stimulate alpha-1 receptors in the prostate and bladder neck, contracting the smooth muscle that surrounds the urethra. That tightens the outlet so men with BPH strain more and can even go into acute retention. Weakening the detrusor is how anticholinergics worsen BPH."),
              Q("Which dementia drug can cause urinary frequency?", "Donepezil (Aricept)", ["Memantine only", "Haloperidol", "Lorazepam"], "Donepezil inhibits acetylcholinesterase, raising acetylcholine levels throughout the body, including at the M3 receptors that make the detrusor contract. A more active bladder muscle causes urinary frequency and urgency. This is the opposite of the anticholinergic effect of drugs like phenothiazines."),
              Q("How do phenothiazines worsen BPH symptoms?", "Anticholinergic effects decrease detrusor contractility", ["They contract the prostate", "They cause polyuria", "They lower PSA"], "Phenothiazines have anticholinergic effects, blocking the M3 receptors that drive detrusor contraction. A weaker bladder squeeze can't push urine past an enlarged prostate, so emptying gets worse and retention can follow. They don't contract the prostate or change PSA.")
            ]
          }),
          S(92, "Picture: where BPH drugs act", {
            pic: "<ul><li>The bladder receptor diagram: hypogastric (sympathetic) NA → alpha-1 (+) at the internal sphincter and prostate; beta-2/3 (-) on the detrusor; pelvic (parasympathetic) ACh → M3 (+) on the detrusor; pudendal ACh → nicotinic (+) on the external sphincter.</li></ul>",
            why: "<p>BPH drugs on the map: <b>alpha-1 blockers</b> relax the alpha-1 receptors at the bladder neck and prostate; <b>anticholinergics</b> block M3 for irritative symptoms; decongestants hit alpha-1 the other way and cause retention.</p>",
            q: [
              Q("Which receptors at the bladder neck and prostate do BPH alpha-blockers block?", "Alpha-1", ["Beta-3", "M3", "Nicotinic"], "Alpha-1 receptors sit on the smooth muscle of the bladder neck and prostate and keep the outlet tight when stimulated by sympathetic nerves. Blocking them relaxes that muscle and opens the urethra. Beta-3 and M3 act on the detrusor, and nicotinic receptors are on the external sphincter.")
            ]
          }),
          S(93, "Who needs drug treatment", {
            why: "<p>Balance symptom severity against drug side effects. <b>Unless bladder outlet obstruction has developed, BPH needs drugs only when symptoms significantly affect quality of life.</b> Many men stabilize or improve without therapy.</p>",
            q: [
              Q("When does BPH without outlet obstruction need drug therapy?", "When symptoms significantly affect quality of life", ["Always at diagnosis", "When the prostate exceeds 20 g", "Only after age 80"], "Without bladder outlet obstruction, BPH is mainly a quality-of-life problem, and many men's symptoms stabilize or improve on their own. Drugs have side effects, so they are started when symptoms are bothersome enough to justify them. Gland size and age alone don't decide."),
              Q("What happens to many untreated men with BPH symptoms over time?", "Symptoms stabilize or improve", ["All develop cancer", "All need surgery", "All go into retention"], "BPH symptoms fluctuate, and studies show that many untreated men stay stable or even improve over time. That is why watchful waiting with lifestyle changes is reasonable for mild symptoms. Only a minority progress to retention or surgery, and BPH does not turn into cancer.")
            ]
          }),
          S(94, "Alpha-1 blockers: who and how", {
            why: "<p><b>Initial treatment for mild (IPSS under 8) to moderate (8-19)</b> symptoms; <b>immediate benefit</b>; the <b>most commonly prescribed</b> BPH drug. <b>MOA</b>: block alpha-1 in stroma → relax the <b>bladder neck, prostate capsule and prostatic urethra</b>. 2nd generation: <b>terazosin (Hytrin), doxazosin (Cardura)</b>. 3rd generation: <b>tamsulosin (Flomax), alfuzosin (Uroxatral), silodosin (Rapaflo)</b>. <b>Prazosin (Minipress): not recommended.</b></p>",
            q: [
              Q("Which BPH drug class is the most commonly prescribed?", "Alpha-1 blockers", ["5-ARIs", "PDE-5 inhibitors", "Anticholinergics"], "Alpha-1 blockers relax the prostate and bladder neck, so they relieve symptoms within days and work regardless of prostate size. That fast, reliable benefit makes them the usual first drug for mild to moderate BPH. 5-ARIs work slowly and only in larger glands."),
              Q("What is the brand name of alfuzosin?", "Uroxatral", ["Rapaflo", "Cardura", "Hytrin"], "Alfuzosin is sold as Uroxatral, a uroselective alpha-1 blocker. Rapaflo is silodosin, and Cardura and Hytrin are the older non-uroselective doxazosin and terazosin."),
              Q("What is the brand name of silodosin?", "Rapaflo", ["Uroxatral", "Flomax", "Minipress"], "Silodosin is sold as Rapaflo, the most alpha-1A selective blocker. Uroxatral is alfuzosin, Flomax is tamsulosin, and Minipress is prazosin."),
              Q("What is the brand name of doxazosin?", "Cardura", ["Hytrin", "Minipress", "Flomax"], "Doxazosin is sold as Cardura, a second-generation non-uroselective alpha-1 blocker that also lowers blood pressure. Hytrin is terazosin, Minipress is prazosin, and Flomax is tamsulosin.")
            ]
          }),
          S(95, "Picture: with and without an alpha-1 blocker", {
            pic: "<ul><li>Medscape drawing: with an alpha-1 blocker, the peripheral blood vessel is relaxed and the bladder neck and prostate are relaxed (wide urethra); without, the vessel and the prostate are constricted (narrow urethra).</li></ul>",
            why: "<p>The same drug relaxes <b>two</b> places: the <b>prostate/bladder neck</b> (urine flows) and <b>peripheral blood vessels</b> (blood pressure falls). The vessel effect is the source of <b>orthostatic hypotension</b>, worst with non-uroselective drugs.</p>",
            q: [
              Q("Why do alpha-1 blockers cause orthostatic hypotension?", "They also relax peripheral blood vessels", ["They cause dehydration", "They block beta-1 in the heart", "They lower sodium"], "Alpha-1 receptors on arteriole smooth muscle keep vessels constricted, especially when standing up. Blocking them dilates the vessels, so blood pools in the legs and blood pressure drops on standing. Alpha-blockers don't act on beta-1 receptors or cause dehydration.")
            ]
          }),
          S(96, "Alpha-blocker generations", {
            why: "<p><b>1st gen (phenoxybenzamine, phentolamine)</b> also block <b>alpha-2</b> → tachycardia, arrhythmias → <b>not used for BPH</b>. <b>2nd gen (terazosin, doxazosin)</b> are <b>non-uroselective</b>: block alpha-1B in arterioles → lower BP, <b>first-dose syncope</b>, orthostasis, dizziness. Improve tolerance with <b>slow titration and bedtime dosing</b>. <b>Don't use one alpha-1 blocker as monotherapy for both HTN and BPH.</b></p>",
            q: [
              Q("Why are 1st-generation alpha-blockers not used for BPH?", "They also block alpha-2, causing tachycardia and arrhythmias", ["They are too uroselective", "They shrink the prostate", "They lower PSA"], "First-generation drugs like phenoxybenzamine and phentolamine block alpha-2 as well as alpha-1 receptors. Alpha-2 normally acts as a brake on norepinephrine release, so blocking it floods the heart with norepinephrine, causing tachycardia and arrhythmias. That risk makes them unsuitable for a chronic condition like BPH."),
              Q("Which side effect is classic after the first dose of terazosin or doxazosin?", "Syncope", ["Priapism", "Dry cough", "Hyperkalemia"], "Terazosin and doxazosin block alpha-1B receptors on blood vessels, and the very first dose can drop blood pressure sharply before the body adapts. This first-dose hypotension can cause fainting, which is why these drugs are started low and taken at bedtime. Priapism and cough are not typical effects."),
              Q("How do you limit orthostasis with 2nd-generation alpha-blockers?", "Slow titration over several weeks and bedtime dosing", ["Morning dosing at full strength", "Adding a diuretic", "Taking with a PDE-5 inhibitor"], "Starting at a low dose and increasing over weeks lets the body adjust to the vasodilation, and taking the dose at bedtime means the blood pressure drop happens while lying down. Both reduce orthostatic dizziness and falls. Diuretics and PDE-5 inhibitors would lower pressure further."),
              Q("Should one alpha-1 blocker alone treat both hypertension and BPH?", "No", ["Yes, always", "Only doxazosin", "Only in Black men"], "An alpha-blocker alone controls blood pressure less well than standard antihypertensives, and the dose that suits the prostate may not suit the blood pressure. So the deck advises not to rely on one alpha-blocker to treat both; hypertension should get its own proper therapy.")
            ]
          }),
          S(97, "3rd-generation (uroselective) alpha-blockers", {
            why: "<p><b>Tamsulosin, alfuzosin, silodosin</b> are <b>uroselective</b>: they favor <b>alpha-1A</b> receptors (most of the receptors in the prostate, prostatic urethra and bladder neck) → <b>less hypotension</b>, and can be taken <b>any time of day</b>. Alpha-blockers are <b>more effective than 5-ARIs</b> short and long term, and <b>all have similar efficacy</b>.</p>",
            q: [
              Q("Which alpha-1 receptor subtype do uroselective blockers favor?", "Alpha-1A", ["Alpha-1B", "Alpha-2", "Beta-3"], "About 70-75% of the alpha-1 receptors in the prostate, prostatic urethra and bladder neck are the alpha-1A subtype, while blood vessels rely more on alpha-1B. Uroselective drugs favor alpha-1A, so they relax the outlet with less blood pressure drop. Alpha-2 and beta-3 are different receptors."),
              Q("How do alpha-blockers compare with 5-ARIs for symptom relief?", "Alpha-blockers are more effective short and long term", ["5-ARIs are more effective", "They are identical", "Neither helps"], "Alpha-blockers relax the outlet within days, while 5-ARIs take months to shrink the gland and help mainly large prostates. Head-to-head, alpha-blockers relieve symptoms better both short and long term, which is why they are usually started first. 5-ARIs add value by slowing progression in large glands."),
              Q("How do the different alpha-blockers compare in efficacy for BPH?", "All have similar efficacy", ["Tamsulosin is twice as effective", "Doxazosin is useless", "Prazosin is best"], "All alpha-1 blockers relax the same prostate smooth muscle, so their symptom relief is about the same. Where they differ is side effects, especially how much they lower blood pressure (the uroselective ones less). Choice is therefore based on tolerability and the patient's other conditions.")
            ]
          }),
          S(98, "Alpha-blocker side effects", {
            why: "<p><b>Hypotension (orthostasis), dizziness, syncope</b>, more with 2nd generation. <b>Interaction with PDE-5 inhibitors</b> (Cialis, Levitra). <b>Ejaculatory dysfunction</b>. Headache, <b>nasal congestion</b>, flu-like symptoms. <b>Floppy iris syndrome</b>.</p>",
            q: [
              Q("Which eye problem is linked to alpha-blockers?", "Floppy iris syndrome", ["Acute angle-closure glaucoma", "Cataracts", "Retinal detachment"], "Alpha-blockers relax the iris dilator muscle, so during cataract surgery the iris becomes floppy, billows and constricts, which makes the operation harder and riskier. Patients planning eye surgery should tell their ophthalmologist they take one, especially tamsulosin."),
              Q("Which drug class interacts with alpha-blockers to lower blood pressure further?", "PDE-5 inhibitors", ["5-ARIs", "Antimuscarinics", "Antibiotics"], "PDE-5 inhibitors like tadalafil and vardenafil dilate blood vessels through nitric oxide, and alpha-blockers dilate them by blocking alpha-1. Together their effects add up and can cause significant hypotension and fainting. 5-ARIs and antimuscarinics don't dilate vessels."),
              Q("Which sexual side effect is linked to alpha-blockers?", "Ejaculatory dysfunction", ["Priapism", "Gynecomastia", "Testicular atrophy"], "The seminal vesicles, vas deferens and bladder neck use alpha-1 receptors to push semen forward during ejaculation. Blocking them reduces or abolishes ejaculation (or sends it backward), especially with the highly selective silodosin. Gynecomastia and reduced libido come from 5-ARIs instead.")
            ]
          }),
          S(99, "Picture: alpha-blocker half-lives and doses", {
            pic: "<ul><li>Table of half-life and usual daily dose: prazosin 2-3 h (twice daily); terazosin 12 h (at bedtime); doxazosin IR 22 h and ER 15-19 h (once daily); alfuzosin 10 h (once daily); tamsulosin 9-15 h (once daily); silodosin 13 h (with a meal).</li></ul>",
            why: "<p>The useful takeaway (doses aren't in the LOs): <b>prazosin's short half-life</b> means multiple daily doses, one reason it isn't recommended; <b>terazosin</b> is a bedtime drug; the others are once daily.</p>",
            q: [
              Q("Which alpha-blocker has the shortest half-life and needs dosing more than once a day?", "Prazosin (Minipress)", ["Doxazosin (Cardura)", "Tamsulosin (Flomax)", "Silodosin (Rapaflo)"], "Prazosin has a half-life of only 2-3 hours, so its effect wears off quickly and it must be taken more than once a day. The others last 9-22 hours and are given once daily. Frequent dosing plus more blood pressure effects are why prazosin isn't preferred for BPH.")
            ]
          }),
          S(100, "5-ARIs: who and how", {
            why: "<p><b>Finasteride and dutasteride.</b> Options for men who <b>don't tolerate alpha-blockers</b>, <b>don't have mainly irritative symptoms</b>, <b>don't have ED</b>, or <b>fail to get relief on an alpha-blocker</b>. Up to <b>6 months</b> to help; <b>more effective in prostates over 50-60 g</b>. <b>MOA</b>: shrink the gland by <b>blocking testosterone → DHT</b>. Long-term ↓ prostate volume and need for surgery.</p>",
            q: [
              Q("How long can it take for a 5-ARI to improve symptoms?", "Up to 6 months", ["1 day", "1 week", "5 years"], "5-ARIs work by slowly shrinking the prostate as DHT levels fall, and tissue shrinkage takes months. Symptom improvement may take up to 6 months, so patients need to be told not to stop early. This is unlike alpha-blockers, which help in days."),
              Q("Above what prostate size are 5-ARIs most effective?", "50-60 g", ["10 g", "20 g", "200 g only"], "5-ARIs help by shrinking glandular tissue, so the benefit is largest when there is a lot of enlarged tissue to shrink. In men with prostates around 50-60 g or larger they reduce symptoms and progression; in small glands they do little."),
              Q("Which BPH patient is a poor 5-ARI candidate?", "A man with erectile dysfunction", ["A man with a 70 g prostate", "A man who can't tolerate alpha-blockers", "A man who failed an alpha-blocker"], "Lowering DHT can reduce libido and cause erectile and ejaculatory dysfunction. A man who already has ED is likely to get worse, so the deck lists concomitant ED as a reason to avoid a 5-ARI. The other three describe men who are good 5-ARI candidates."),
              Q("What is the 5-ARI mechanism?", "Decreasing conversion of testosterone to DHT", ["Blocking alpha-1 receptors", "Blocking M3 receptors", "Blocking PDE-5"], "5-alpha reductase converts testosterone into DHT, the hormone that drives prostate growth. Blocking that enzyme lowers DHT, so the glandular tissue slowly shrinks. Blocking alpha-1, M3 or PDE-5 are the mechanisms of other drug classes.")
            ]
          }),
          S(101, "Finasteride vs dutasteride", {
            pic: "<ul><li>The same testosterone → DHT pathway picture as slide 72 (stromal type 2 5-alpha reductase; peripheral types 1 and 2).</li></ul>",
            why: "<p><b>Finasteride (Proscar)</b>: <b>selective, competitive type II</b> inhibitor; lowers prostate DHT 80-90% and serum DHT about 70%. <b>Dutasteride (Avodart)</b>: <b>nonselective type I and II</b> inhibitor; lowers serum DHT about 90%, <b>more quickly</b> than finasteride.</p>",
            q: [
              Q("Which 5-ARI blocks only type II 5-alpha reductase?", "Finasteride (Proscar)", ["Dutasteride (Avodart)", "Tamsulosin (Flomax)", "Tadalafil (Cialis)"], "Finasteride (Proscar) selectively and competitively blocks only the type II isoenzyme, the main form in the prostate. Dutasteride blocks both types, while tamsulosin and tadalafil work on receptors and PDE-5, not the enzyme."),
              Q("Which 5-ARI blocks types I and II and lowers DHT more quickly?", "Dutasteride (Avodart)", ["Finasteride (Proscar)", "Alfuzosin (Uroxatral)", "Silodosin (Rapaflo)"], "Dutasteride (Avodart) blocks both type I and type II 5-alpha reductase, so it lowers serum DHT further (about 90%) and faster than finasteride. Finasteride blocks only type II, and alfuzosin and silodosin are alpha-blockers.")
            ]
          }),
          S(102, "5-ARI outcomes", {
            why: "<p>In a head-to-head study (EPICS), finasteride and dutasteride were <b>similarly effective</b> for volume, flow and symptom score. 5-ARIs shrink the prostate about <b>25%</b> and cut PSA about <b>50%</b>. They <b>slow disease progression</b> (alpha-blockers don't) but give <b>less symptom relief</b> than alpha-blockers.</p>",
            q: [
              Q("How do finasteride and dutasteride compare in effectiveness?", "Similar", ["Dutasteride is twice as effective", "Finasteride is useless", "Only finasteride works"], "The EPICS trial compared them head to head for a year and found similar reductions in prostate volume and symptoms and similar improvement in flow. Although dutasteride lowers DHT more, that didn't translate into better clinical results, so either can be used."),
              Q("Which BPH drug class slows disease progression?", "5-ARIs", ["Alpha-blockers", "PDE-5 inhibitors", "Anticholinergics"], "By shrinking the prostate, 5-ARIs reduce the long-term risk of acute urinary retention and need for surgery, which changes the course of the disease. Alpha-blockers only relax smooth muscle, so they relieve symptoms without stopping the gland from growing."),
              Q("By about how much do 5-ARIs lower PSA?", "About 50%", ["About 10%", "About 90%", "They raise it"], "Because 5-ARIs shrink prostate tissue, PSA falls to about half after several months of therapy. To interpret a PSA in a man on a 5-ARI, double the value. A PSA that rises while on the drug is suspicious for cancer.")
            ]
          }),
          S(103, "5-ARI pearls", {
            why: "<p>Equally effective for size, symptoms and flow; long-lasting. Long term: ↓ <b>prostatectomy and acute retention</b>. <b>Finasteride may suppress gross hematuria</b> from BPH. <b>No titration</b>. <b>Continue indefinitely</b>: stopping lets the prostate regrow and symptoms return. Pearl: finasteride 1 mg = <b>Propecia</b> for male pattern baldness.</p>",
            q: [
              Q("How long should a 5-ARI be continued?", "Indefinitely", ["6 months", "1 year then stop", "Until symptoms improve"], "The prostate shrinks only as long as DHT stays suppressed. When a 5-ARI is stopped, DHT returns and the gland regrows, bringing symptoms back, so therapy continues indefinitely. Their benefits on retention and surgery come from long-term use."),
              Q("Which BPH symptom can finasteride suppress?", "Gross hematuria", ["Nocturia caused by heart failure", "Urgency from UTI", "Pain from prostatitis"], "BPH tissue can grow fragile, new blood vessels that bleed and cause gross hematuria. Finasteride lowers DHT, which shrinks that tissue and reduces the vascular growth that drives the bleeding. It doesn't treat heart failure, UTIs or prostatitis pain."),
              Q("What is Propecia?", "Finasteride for male pattern baldness", ["Dutasteride for BPH", "Tamsulosin for stones", "Tadalafil for ED"], "Propecia is finasteride at a lower dose used for male pattern baldness, since DHT also drives hair follicle loss on the scalp. It's the same drug as Proscar, just marketed for a different use. That matters because it lowers PSA too."),
              Q("Do 5-ARIs need dose titration?", "No", ["Yes, over 6 weeks", "Yes, bedtime titration", "Only dutasteride"], "5-ARIs act on hormones, not on blood vessel tone, so they don't drop blood pressure and can be started at the full dose. Titration over weeks is needed for the second-generation alpha-blockers because of first-dose hypotension, not for finasteride or dutasteride.")
            ]
          }),
          S(104, "5-ARI adverse effects", {
            why: "<p>Similar for both drugs. <b>Finasteride may increase high-grade prostate cancer</b>: monitor with <b>yearly DRE and PSA</b>, remembering PSA is lowered. Case reports of <b>male breast cancer</b> (finasteride). <b>Decreased libido</b>, ejaculatory or erectile dysfunction. ↑ <b>depression and self-harm</b> (no ↑ suicide). <b>Pregnancy Category X</b>. <b>Caution in hepatic impairment</b>.</p>",
            q: [
              Q("Which prostate cancer concern is linked to finasteride?", "Increased high-grade prostate cancer", ["Increased low-grade cancer only", "Guaranteed cancer prevention", "Testicular cancer"], "In prevention trials, men on finasteride had fewer prostate cancers overall but a higher rate of high-grade cancers among those found. Because 5-ARIs also halve PSA, they could hide a dangerous cancer, so these men need yearly DRE and PSA, interpreting PSA with the drug's effect in mind."),
              Q("What is the pregnancy category of 5-ARIs?", "Category X", ["Category A", "Category B", "Category C"], "DHT is needed for normal development of male external genitalia in a fetus. 5-ARIs block DHT, so exposure in pregnancy can cause genital abnormalities in a male fetus, making them Category X. Pregnant women shouldn't even handle crushed or broken tablets."),
              Q("In which organ impairment are 5-ARIs used with caution?", "Hepatic impairment", ["Renal impairment", "Pulmonary disease", "Thyroid disease"], "Finasteride and dutasteride are broken down by the liver, so liver impairment can raise their levels and prolong their effects. That is why the deck says to use caution in hepatic impairment, while no adjustment is needed for kidney disease."),
              Q("Which mood effects are linked to 5-ARIs?", "Depression and self-harm, without more suicide", ["Mania", "Psychosis", "None"], "DHT and related neurosteroids affect mood, and the deck lists depression and self-harm as reported effects of 5-ARIs, though without a rise in completed suicide. Patients should be asked about mood when they start these drugs. Mania and psychosis are not on the list.")
            ]
          }),
          S(105, "Picture: 5-ARI half-lives", {
            pic: "<table class=\"ss-table\"><tr><td>Drug</td><td>Half life</td><td>Usual daily dose</td><td>Renal/hepatic adjustments</td></tr><tr><td>Finasteride (Proscar)</td><td>6 hours</td><td>5 mg daily</td><td>Use caution with hepatic impairment</td></tr><tr><td>Dutasteride (Avodart)</td><td>5 weeks</td><td>0.5 mg daily</td><td>Use caution with hepatic impairment</td></tr></table>",
            why: "<p>The takeaways: both are once daily and need <b>hepatic caution</b>; dutasteride's <b>very long half-life (weeks)</b> means effects (and Category X risk) linger after stopping (standard teaching). Doses aren't in the LOs.</p>",
            q: [
              Q("Which 5-ARI has a half-life measured in weeks?", "Dutasteride (Avodart)", ["Finasteride (Proscar)", "Tamsulosin (Flomax)", "Terazosin (Hytrin)"], "Dutasteride has a half-life of about 5 weeks, so it stays in the body for months after the last dose. That means side effects and Category X risk persist long after stopping, and men shouldn't donate blood during that time. Finasteride's half-life is only about 6 hours.")
            ]
          }),
          S(106, "Alpha-1 blockers vs 5-ARIs", {
            pic: "<table class=\"ss-table\"><tr><td></td><td>Alpha-1 adrenergic antagonists</td><td>5-alpha reductase inhibitors</td></tr><tr><td>Relaxes prostatic smooth muscle</td><td>Yes</td><td>No</td></tr><tr><td>Decreases prostate size</td><td>No</td><td>Yes</td></tr><tr><td>Halts disease progression</td><td>No</td><td>Yes</td></tr><tr><td>Peak onset</td><td>1-6 weeks</td><td>6-12 months</td></tr><tr><td>Efficacy</td><td>++</td><td>++ (if enlarged prostate)</td></tr><tr><td>Dosing frequency</td><td>1-3 times per day, depending on agent</td><td>Once daily</td></tr><tr><td>Decreases PSA</td><td>No</td><td>Yes</td></tr><tr><td>Sexual dysfunction adverse effects</td><td>+</td><td>++</td></tr><tr><td>Cardiovascular adverse effects</td><td>Yes</td><td>No</td></tr></table>",
            why: "<p>The whole BPH drug comparison on one slide: alpha-blockers <b>relax</b>, work in <b>weeks</b>, and cause <b>cardiovascular</b> effects; 5-ARIs <b>shrink</b>, <b>halt progression</b>, take <b>months</b>, <b>lower PSA</b> and cause <b>more sexual</b> effects.</p>",
            q: [
              Q("What is the peak onset of a 5-ARI?", "6-12 months", ["1-6 weeks", "1 day", "2 years"], "5-ARIs work by shrinking the prostate as DHT falls, which is a slow change in tissue size. Peak benefit therefore takes 6-12 months. This is why patients need to be told to keep taking them even if they don't feel better at first."),
              Q("What is the peak onset of an alpha-1 blocker?", "1-6 weeks", ["6-12 months", "1 year", "Immediately after surgery only"], "Alpha-1 blockers relax smooth muscle that is already there, so they start working within days and reach their full effect in 1-6 weeks. That quick onset is a big reason they are usually started first. 5-ARIs take 6-12 months."),
              Q("Which class has more sexual side effects?", "5-ARIs", ["Alpha-1 blockers", "They are equal", "Neither has any"], "By lowering DHT, 5-ARIs reduce libido and cause erectile and ejaculatory dysfunction, rated ++ in the comparison table. Alpha-blockers mainly cause ejaculatory problems and are rated +. So a man worried about sexual function may tolerate an alpha-blocker better."),
              Q("Which class causes cardiovascular side effects?", "Alpha-1 blockers", ["5-ARIs", "Both", "Neither"], "Alpha-1 blockers also block receptors on blood vessels, causing vasodilation, orthostatic hypotension, dizziness and syncope. 5-ARIs act on a hormone-converting enzyme and have no direct effect on blood pressure.")
            ]
          }),
          S(107, "PDE-5 inhibitors for BPH", {
            why: "<p>In men with <b>mild-moderate BPH plus erectile dysfunction</b>, a PDE-5 inhibitor is a reasonable <b>alternative to an alpha-blocker</b> as first therapy. <b>Tadalafil (Cialis)</b> is <b>FDA approved for BPH</b>; off label: sildenafil (Viagra), avanafil (Stendra), vardenafil (Staxyn, Levitra).</p>",
            q: [
              Q("Which PDE-5 inhibitor is FDA approved for BPH?", "Tadalafil (Cialis)", ["Sildenafil (Viagra)", "Avanafil (Stendra)", "Vardenafil (Levitra)"], "Tadalafil (Cialis) is the only PDE-5 inhibitor FDA approved for BPH, because its long action works as a daily drug for urinary symptoms. It relaxes smooth muscle in the prostate and bladder neck through nitric oxide. Sildenafil and vardenafil are used off label."),
              Q("Which BPH patient is a good fit for a PDE-5 inhibitor first?", "Mild-moderate BPH with erectile dysfunction", ["Severe BPH with retention", "BPH with nitrate use", "BPH with a 150 g gland"], "Tadalafil relaxes smooth muscle in both the prostate and the penis, so a man with mild-moderate LUTS and ED gets both problems treated with one drug. It's not enough for severe obstruction or a huge gland, and it can't be used with nitrates because of dangerous hypotension.")
            ]
          }),
          S(108, "Anticholinergics for BPH", {
            why: "<p>For men with <b>low post-void residual</b> and <b>mainly irritative</b> symptoms: an alternative first drug, but more often <b>added</b> to an alpha-blocker. Options: <b>oxybutynin (Ditropan, Oxytrol)</b>, <b>fesoterodine (Toviaz)</b>, <b>darifenacin (Enablex)</b>, <b>tolterodine (Detrol, Detrol LA)</b>, <b>solifenacin (Vesicare)</b>, <b>trospium (Sanctura)</b>.</p>",
            q: [
              Q("Which BPH patient can take an anticholinergic?", "Low PVR with mainly irritative symptoms", ["High PVR with retention", "Mainly obstructive symptoms", "Acute retention"], "Anticholinergics calm an overactive detrusor, which helps urgency and frequency (irritative symptoms). But they also weaken the bladder's push, so if the man already leaves a lot of urine behind, they can tip him into retention. They're safe only when the PVR is low."),
              Q("How are anticholinergics most often used in BPH?", "Added to an existing alpha-blocker", ["As the only drug for retention", "Instead of surgery", "With a decongestant"], "Most men with BPH have obstruction, so they start on an alpha-blocker. When storage symptoms like urgency persist and the PVR is low, an anticholinergic is added to calm the bladder. Using one alone for retention would make retention worse.")
            ]
          }),
          S(109, "Combination therapy", {
            why: "<p><b>Alpha-blocker + 5-ARI</b>: <b>severe symptoms (IPSS 20 or more)</b> and/or <b>inadequate response to maximal alpha-blocker</b>. <b>Tadalafil + 5-ARI</b>: selected men with BPH and ED. <b>Alpha-blocker + anticholinergic</b>: <b>low PVR</b> with irritative symptoms that persist on an alpha-blocker; if anticholinergic alone fails, add an alpha-blocker.</p>",
            q: [
              Q("Which combination suits severe BPH (IPSS 20 or more)?", "Alpha-1 blocker + 5-ARI", ["Alpha-blocker + decongestant", "Two alpha-blockers", "5-ARI + diuretic"], "Severe symptoms (IPSS 20 or more) usually mean a large, obstructing gland. An alpha-blocker gives quick relief by relaxing the outlet, and a 5-ARI shrinks the gland over months and slows progression. Combining them attacks both the dynamic and the static parts of the obstruction."),
              Q("Which combination suits persistent irritative symptoms on an alpha-blocker with a low PVR?", "Alpha-blocker + anticholinergic", ["Alpha-blocker + pseudoephedrine", "5-ARI + diuretic", "Tadalafil + nitrate"], "If an alpha-blocker has opened the outlet but urgency and frequency persist, the remaining problem is an overactive bladder. Adding an anticholinergic calms the detrusor, and a low PVR shows that weakening the bladder's push is safe. Decongestants would tighten the outlet."),
              Q("Which combination may be used in selected men with BPH and ED?", "Tadalafil + 5-ARI", ["Sildenafil + doxazosin at full doses", "Finasteride + testosterone", "Tamsulosin + nitroglycerin"], "Tadalafil treats both ED and LUTS by relaxing smooth muscle, and a 5-ARI shrinks a large gland and slows progression. Together they cover the symptoms and the disease in selected men with BPH and ED. Nitrates and full-dose alpha-blocker combinations risk hypotension.")
            ]
          })
        ],
        review: [
          Q("A 72-year-old with IPSS 22 and a 75 g prostate. Best drug therapy?", "Alpha-1 blocker + 5-ARI", ["5-ARI alone", "Anticholinergic alone", "PDE-5 inhibitor alone"], "An IPSS of 22 is severe, and a 75 g prostate is large enough for a 5-ARI to shrink it. The combination of an alpha-1 blocker (fast relief) and a 5-ARI (shrinks the gland and slows progression) fits both features. Monotherapy with any one drug would undertreat him."),
          Q("A 63-year-old with moderate LUTS and ED wants one drug. Which?", "Tadalafil (Cialis)", ["Finasteride (Proscar)", "Terazosin (Hytrin)", "Oxybutynin (Ditropan)"], "Tadalafil (Cialis) is FDA approved for BPH and also treats ED, so one drug covers both of his problems. Finasteride can worsen ED, terazosin doesn't treat ED, and oxybutynin is for storage symptoms rather than obstruction."),
          Q("A man on finasteride has a PSA of 2.4. How do you read it?", "About 4.8, because 5-ARIs halve PSA", ["2.4, normal", "1.2", "Ignore PSA on finasteride"], "5-ARIs lower PSA by about half after several months of therapy. To compare with normal reference values, the measured PSA is doubled, so 2.4 reads like about 4.8. Ignoring the drug's effect would make the value look falsely reassuring and could miss a cancer."),
          Q("A 70-year-old fainted after his first dose of doxazosin. How should it have been started?", "Low dose at bedtime with slow titration", ["Full dose in the morning", "With tadalafil", "With a diuretic"], "Doxazosin is a non-uroselective alpha-blocker that dilates blood vessels, and the first dose can drop blood pressure sharply. Starting at a low dose at bedtime and increasing slowly lets the body adapt while the patient is lying down. Adding tadalafil or a diuretic would lower pressure further.")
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
              Q("When should a man starting a BPH drug be re-evaluated?", "Within 6 months", ["In 5 years", "Only if retention occurs", "Within 24 hours"], "Most BPH drugs show their effect, or their side effects, within months, and 5-ARIs need up to 6 months to work. A visit within 6 months checks whether symptoms improved and whether side effects like orthostasis or sexual dysfunction are a problem, so therapy can be adjusted."),
              Q("How long should patients be followed after a BPH procedure?", "At least 1 year", ["1 week", "1 month", "Not at all"], "Problems after a BPH procedure, such as stricture, incontinence or return of symptoms, can appear weeks to months later. Following for at least a year with symptom scores (and PVR or flow if needed) catches these and shows whether retreatment is required.")
            ]
          }),
          S(111, "When to refer to urology", {
            pic: "<ul><li>Photo of a hand writing the word UROLOGY.</li></ul>",
            why: "<p>Refer: <b>outlet obstruction with upper tract injury</b> (<b>hydronephrosis, renal insufficiency</b>) or <b>lower tract injury</b> (<b>retention, recurrent infection, bladder decompensation</b>); symptoms with <b>autonomic or severe peripheral neuropathy</b>; symptoms after <b>invasive urethral or prostate treatment</b>; men <b>under 45</b>; <b>abnormal prostate exam</b>; <b>hematuria without infection (x2-3)</b>; <b>incontinence</b>; <b>severe symptoms (IPSS over 20)</b>.</p>",
            q: [
              Q("Which age is a reason to refer a man with LUTS?", "Under 45", ["Over 60", "Over 70", "Any age over 50"], "BPH is a disease of aging men, so LUTS in a man under 45 are unlikely to be from the prostate. They suggest something else, such as a stricture, neurologic disease or infection, which needs a urologist's evaluation. Older age is expected in BPH."),
              Q("Which upper tract injuries from BPH need urology?", "Hydronephrosis and renal insufficiency", ["A simple renal cyst", "A normal ultrasound", "Mild proteinuria only"], "When an obstructing prostate backs urine up into the kidneys, it causes hydronephrosis and loss of kidney function. That means the obstruction is now damaging organs, not just causing symptoms, so urology needs to relieve it. A simple cyst or normal ultrasound isn't a BPH injury."),
              Q("Which lower tract injuries from BPH need urology?", "Urinary retention, recurrent infection, bladder decompensation", ["Mild nocturia", "Occasional urgency", "A weak stream only"], "Retention, repeated infections and a decompensated (worn-out) bladder show that the obstruction is harming the bladder itself. These are complications that usually need procedures, so they are referred to urology. Mild nocturia, urgency or a weak stream are simple symptoms that can be managed in primary care."),
              Q("Which IPSS score is a referral reason?", "Over 20", ["Under 8", "8-12", "Over 2"], "An IPSS over 20 means severe symptoms that often won't be controlled by medication alone and may need a procedure. That is why it's a referral reason. Scores under 8 are mild, and 8-19 are moderate and usually treated with medication first.")
            ]
          }),
          S(112, "Indications for surgery", {
            pic: "<ul><li>Drawings of prostate anatomy (seminal vesicle, central zone, pre-prostatic sphincter, periurethral stroma, transition zone, peripheral zone, verumontanum, external sphincter, anterior fibromuscular stroma) and an enlarged median lobe.</li></ul>",
            why: "<p>Consider surgery for <b>persistent or progressive symptoms despite combination therapy for 12-24 months</b>. Indications: <b>moderate-severe chronic obstruction</b> hurting quality of life; <b>acute retention refractory to medical therapy</b>; <b>renal insufficiency from BPH</b> (surgery is the <b>treatment of choice</b>); a <b>median lobe</b> (preferentially surgical).</p>",
            q: [
              Q("After how long on combination therapy should persistent symptoms lead to surgery?", "12-24 months", ["2 weeks", "10 years", "3 days"], "The deck says to consider surgery when symptoms persist or progress despite 12-24 months of combination therapy. That gives the drugs, especially the slow 5-ARI, enough time to work before concluding they've failed."),
              Q("What is the treatment of choice for renal insufficiency from BPH?", "Surgery", ["Finasteride", "Tamsulosin", "Observation"], "Renal insufficiency from BPH means the outlet obstruction is backing urine up and damaging the kidneys. Drugs relieve symptoms only partly and slowly, so surgery that removes the obstruction is the treatment of choice to protect kidney function."),
              Q("Which prostate configuration should preferentially be treated surgically?", "Median lobe", ["Small symmetric gland", "Peripheral nodule", "Calcified gland"], "A median (middle) lobe grows up into the bladder neck and acts like a ball valve, blocking the outlet each time the man tries to void. Alpha-blockers and 5-ARIs don't fix that mechanical problem well, so these glands are preferably treated surgically.")
            ]
          }),
          S(113, "TURP: the gold standard", {
            pic: "<ul><li>UpToDate drawing of TURP: a resectoscope with a diathermy loop in the prostatic urethra, irrigation fluid in and out; strips of prostatic adenoma are resected under direct vision and evacuated, and bleeding is controlled with electrocautery.</li></ul>",
            why: "<p><b>Transurethral resection of the prostate (TURP) = gold standard.</b> Notes: <b>monopolar</b> TURP passes electrocautery through a wire loop; <b>bipolar</b> keeps the current in the loop and has <b>fewer side effects</b> (less bleeding, fewer transfusions, less continuous bladder irrigation).</p>",
            q: [
              Q("What is the gold standard BPH surgery?", "TURP", ["Open prostatectomy", "Prostatic urethral lift", "TUMT"], "TURP removes the obstructing tissue from the inside through the urethra and has the longest record of durable symptom relief, so it's the standard all other procedures are compared to. Open prostatectomy is more invasive, and newer minimally invasive options are less durable."),
              Q("Why is bipolar TURP preferred over monopolar?", "Fewer side effects: less bleeding, transfusion and irrigation", ["It needs no anesthesia", "It removes the whole prostate", "It never causes retrograde ejaculation"], "In bipolar TURP the electric current stays between two electrodes on the instrument, so saline can be used for irrigation and less current passes through the body. That causes less bleeding, fewer transfusions and avoids the fluid absorption problems of monopolar TURP.")
            ]
          }),
          S(114, "Educating the TURP patient", {
            why: "<p><b>Antibiotic prophylaxis</b> (ciprofloxacin (Cipro) or TMP-SMX (Bactrim)); manage <b>antithrombotics</b> (bridge or short stop); explain complications; fast from the night before; <b>catheter 24-48 hours</b>; admission usually <b>2-3 days</b>; up to <b>6 weeks</b> off work or strenuous activity; <b>no sex for 4-6 weeks</b>.</p>",
            q: [
              Q("Which antibiotics are used as TURP prophylaxis?", "Ciprofloxacin (Cipro) or TMP-SMX (Bactrim)", ["Vancomycin or linezolid", "Azithromycin or doxycycline", "Metronidazole or clindamycin"], "The most likely pathogens after a urologic procedure are gram-negative urinary organisms, and ciprofloxacin and TMP-SMX cover them well and concentrate in urine and prostate. The other pairs target skin, respiratory or anaerobic organisms rather than the urinary tract."),
              Q("How long does the catheter usually stay after TURP?", "24-48 hours", ["2 weeks", "6 weeks", "No catheter is used"], "After TURP, the raw prostatic bed bleeds and swells, so a catheter drains the bladder and lets clots be irrigated out for the first 24-48 hours. Once bleeding settles and the urethra is healing, it's removed and the man voids on his own."),
              Q("How long should a man avoid sex after TURP?", "4-6 weeks", ["1 day", "6 months", "No limit"], "The resected area in the prostate is a raw wound, and sex raises pressure and blood flow there, which can restart bleeding. Waiting 4-6 weeks lets it heal. This is part of the deck's TURP patient education.")
            ]
          }),
          S(115, "TURP complications", {
            why: "<p><b>Bleeding</b>; <b>post-prostatectomy (TURP) syndrome</b> (avoided with bipolar TURP); <b>sexual dysfunction (ED and retrograde ejaculation)</b>; <b>urethral stricture</b>; <b>urinary incontinence</b>. <b>Retrograde ejaculation</b> is the common one: about 3 of every 4 men after TURP or open prostatectomy.</p>",
            q: [
              Q("What is the most common complication of TURP?", "Retrograde ejaculation", ["Death", "Urethral stricture", "Permanent incontinence"], "TURP removes tissue at the bladder neck, which normally closes during ejaculation to send semen forward. With the neck open, semen goes backward into the bladder, giving retrograde ejaculation in about 75% of men. Death, strictures and permanent incontinence are much less common."),
              Q("Which TURP complication is avoided with bipolar TURP?", "Post-TURP syndrome", ["Retrograde ejaculation", "Urethral stricture", "Bleeding entirely"], "Post-TURP syndrome is caused by absorbing large amounts of hypotonic irrigation fluid during monopolar TURP, causing hyponatremia and fluid overload. Bipolar TURP can use normal saline, which avoids this, though it doesn't prevent retrograde ejaculation or all bleeding."),
              Q("Which late TURP complication narrows the urethra?", "Urethral stricture", ["Retrograde ejaculation", "Post-TURP syndrome", "Floppy iris syndrome"], "Passing large instruments through the urethra can injure its lining, which heals with scar tissue. Over weeks to months that scar contracts and narrows the urethra, causing a weak stream again. Retrograde ejaculation and post-TURP syndrome are different complications.")
            ]
          }),
          S(116, "Prostatic ablative therapies", {
            why: "<p><b>TUVP</b> (vaporization; electrodes improve hemostasis), <b>TUIP</b> (incision through the bladder neck and adenoma, <b>no tissue removed</b>, helps preserve <b>antegrade ejaculation</b>), <b>PVP</b> (laser vaporization), <b>laser enucleation</b>, <b>robot-assisted waterjet ablation</b> (spares vessels and capsule). <b>No longer recommended: TUMT</b> (microwave) and <b>TUNA</b> (needle ablation).</p>",
            q: [
              Q("Which two ablative therapies are no longer recommended?", "TUMT and TUNA", ["TURP and TUIP", "PVP and laser enucleation", "Waterjet ablation and TUVP"], "Transurethral microwave therapy and needle ablation were dropped because their results were less durable and many men needed retreatment. Newer ablative and minimally invasive procedures replaced them. TURP and TUIP are still recommended."),
              Q("Which procedure cuts the bladder neck without removing tissue and helps preserve antegrade ejaculation?", "TUIP", ["TURP", "Open prostatectomy", "PVP"], "TUIP makes one or two cuts through the bladder neck and prostate to let the outlet spring open, without removing tissue. Because the bladder neck isn't resected, ejaculation is more often preserved, which suits men with smaller glands. TURP and PVP remove or vaporize tissue."),
              Q("Which ablative therapy uses a laser to vaporize tissue?", "Photoselective vaporization of the prostate (PVP)", ["TUIP", "TUNA", "Prostatic urethral lift"], "Photoselective vaporization uses high-energy laser light absorbed by hemoglobin to heat and vaporize prostate tissue while sealing vessels, so bleeding is low. TUIP is an incision, TUNA uses radiofrequency needles, and the urethral lift uses implants.")
            ]
          }),
          S(117, "Minimally invasive surgical techniques (MIST)", {
            pic: "<ul><li>UroLift before-and-after picture: the prostatic lobes held apart by implants so the urethra is open.</li></ul>",
            why: "<p><b>Prostatic urethral lift</b> (anchors open the urethra), <b>temporary implanted prostatic devices</b> (stent removed in 5-7 days), <b>water vapor thermal therapy</b> (office, minimal anesthesia), <b>prostate artery embolization</b>, <b>drug-coated balloon</b> (new). Pros: <b>shorter recovery, lower erectile/ejaculatory risk</b>. Cons: <b>many develop acute retention right after</b>; relief and retreatment rates vary.</p>",
            q: [
              Q("What is the main advantage of MIST over TURP?", "Shorter recovery and lower risk of erectile or ejaculatory problems", ["More durable relief", "No risk of retention", "Better for huge glands"], "Minimally invasive techniques destroy or move less tissue than TURP, so recovery is faster and there's less risk to erections and ejaculation. The trade-off is that relief may be less durable and they're less suited to very large glands."),
              Q("What is a common early problem after MIST?", "Acute urinary retention right after the procedure", ["Post-TURP syndrome", "Retrograde ejaculation in every man", "Bladder cancer"], "These techniques cause swelling and inflammation of the prostate in the first days, which can temporarily block the urethra. That's why many men develop acute retention right after the procedure and may need a catheter for a short time."),
              Q("How does a prostatic urethral lift work?", "Anchors pull the lobes apart to open the urethra", ["It vaporizes tissue with a laser", "It removes the prostate", "It blocks the prostate artery"], "A prostatic urethral lift places small implants that pull the lateral lobes apart and anchor them to the capsule, holding the urethra open mechanically. Nothing is cut or burned, which helps preserve ejaculation. Lasers vaporize, TURP removes tissue, and embolization blocks the artery.")
            ]
          }),
          S(118, "Open prostatectomy", {
            why: "<p>One incision, usually <b>lower abdominal</b>, to remove prostate tissue: for a <b>severely enlarged</b> prostate or <b>complex cases</b> where less invasive options aren't ideal. Side effects: <b>incontinence, ED, retrograde ejaculation</b>, surgical risks (bleeding, clots, infection), larger incision, longer recovery.</p>",
            q: [
              Q("When is open prostatectomy chosen?", "Severely enlarged prostate or complex cases", ["Mild symptoms", "First-line for every man", "Prostatitis"], "When the gland is very large, removing it through the urethra would take too long and be risky. An open incision through the lower abdomen lets the surgeon remove the bulk of the tissue directly. It's also used in complex cases where minimally invasive options aren't ideal."),
              Q("Which drawbacks does open prostatectomy have compared with TURP?", "Larger incision and longer recovery", ["No sexual side effects", "No bleeding risk", "Shorter hospital stay"], "Open prostatectomy requires an abdominal incision, so it's more invasive than TURP, with a longer hospital stay and recovery. It also carries the usual surgical risks, plus incontinence, ED and retrograde ejaculation.")
            ]
          })
        ],
        review: [
          Q("A 68-year-old has severe LUTS after 20 months of tamsulosin plus dutasteride. Next step?", "Refer for surgery", ["Add a decongestant", "Stop all treatment", "Third drug indefinitely"], "He's had severe symptoms despite 20 months of maximal combination therapy, which is within the 12-24 month window the deck uses to define drug failure. The next step is surgical referral. A decongestant would worsen obstruction, and stopping treatment won't help."),
          Q("A 61-year-old who failed drugs wants surgery but must protect ejaculation and return to work quickly; 40 g prostate. Option?", "Minimally invasive therapy such as a prostatic urethral lift", ["Open prostatectomy", "TURP", "TUMT"], "Minimally invasive therapies such as a prostatic urethral lift spare the bladder neck, so ejaculation is preserved more often, and recovery is short. His 40 g gland is a suitable size. TURP and open prostatectomy commonly cause retrograde ejaculation and need longer recovery, and TUMT is no longer recommended."),
          Q("After TURP a man notices dry orgasms. What is it?", "Retrograde ejaculation", ["Post-TURP syndrome", "Urethral stricture", "Infection"], "After TURP the bladder neck can't close during ejaculation, so semen goes backward into the bladder and orgasm is dry. This retrograde ejaculation is the most common TURP complication and isn't dangerous. Post-TURP syndrome is a fluid and sodium problem during surgery."),
          Q("A 74-year-old with BPH has new hydronephrosis and a rising creatinine. What does the deck call the treatment of choice?", "Surgery", ["Finasteride", "Fluids", "Alpha-blocker alone"], "New hydronephrosis with rising creatinine means the obstruction is damaging his kidneys. Relieving it is urgent, and drugs act too slowly and too weakly, so the deck calls surgery the treatment of choice for renal insufficiency from BPH.")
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
              Q("How is incomplete emptying measured?", "Post-void residual", ["Serum creatinine", "PSA", "Urine osmolality"], "The post-void residual is the volume left in the bladder right after voiding, measured with a bladder scan or catheter. It directly shows how well the bladder empties. Creatinine, PSA and urine osmolality don't measure bladder emptying."),
              Q("What are the two common causes of CUR?", "Detrusor underactivity and obstruction", ["Detrusor overactivity and UTI", "Stress leaks and prolapse", "Polyuria and diuretics"], "Emptying needs a bladder that squeezes and an outlet that opens. CUR comes from a weak bladder (detrusor underactivity) or a blocked outlet (obstruction), or both. Overactivity and stress leaks cause incontinence, not retention."),
              Q("How does CUR differ from acute retention in onset?", "It develops gradually", ["It develops suddenly", "It only follows surgery", "It only follows anesthesia"], "CUR builds up slowly as the bladder gradually fails to empty, so it develops over time and is often painless. Acute retention happens suddenly and hurts, often triggered by surgery, anesthesia or drugs.")
            ]
          }),
          S(121, "CUR: PVR definitions", {
            why: "<p><b>AUA</b>: CUR = <b>PVR over 300 mL persisting at least 6 months, documented on 2 or more occasions</b> (though no single value fits everyone). PVR: <b>normal 50-100 mL</b>, <b>over 200 mL abnormal</b>, <b>100-200 mL needs clinical correlation</b>.</p>",
            q: [
              Q("What is the AUA definition of chronic urinary retention?", "PVR over 300 mL for at least 6 months on 2 or more occasions", ["PVR over 50 mL once", "PVR over 100 mL for 1 week", "Any inability to void"], "The AUA defines CUR as a PVR over 300 mL that persists for at least 6 months on two or more measurements. Requiring a high volume, time and repeat measurements avoids labeling someone based on one bad reading. A single PVR over 50 or any inability to void doesn't meet the definition."),
              Q("What is a normal PVR?", "50-100 mL", ["Over 200 mL", "300-500 mL", "Over 1 liter"], "A healthy bladder empties almost completely, leaving only about 50-100 mL behind. Volumes above this mean the bladder isn't emptying fully. Over 200 mL is clearly abnormal."),
              Q("What PVR is clearly abnormal?", "Over 200 mL", ["50 mL", "75 mL", "100 mL"], "In the deck's cutoffs, a PVR over 200 mL is clearly abnormal and means the bladder retains a significant volume. Lower values up to 100 mL are normal, and 100-200 mL is a gray zone."),
              Q("What does a PVR between 100 and 200 mL require?", "Clinical correlation", ["Immediate catheter", "Surgery", "Nothing ever"], "A PVR between 100 and 200 mL might be normal for one person and a sign of trouble for another. So the deck says to interpret it in context, looking at symptoms, infections and kidney function, and repeat it. It doesn't automatically mean catheterization or surgery.")
            ]
          }),
          S(122, "CUR: pathophysiology", {
            pic: "<ul><li>UpToDate drawing of the central and peripheral nervous system in the filling and voiding phases: input from the cerebrum and pontine micturition center; hypogastric nerve (T10-L2) to the detrusor and bladder neck; pelvic nerve and pudendal nerve (S2-S4) to the bladder and external sphincter.</li></ul>",
            why: "<p>Normal voiding = <b>coordinated urethral and pelvic floor relaxation, then bladder contraction</b>. The <b>pontine micturition center</b> triggers the reflex → the <b>external sphincter and pelvic floor relax</b> → urethral pressure drops → the <b>detrusor contracts</b>. CUR is a failure anywhere along that path.</p>",
            q: [
              Q("Where is the voiding reflex triggered?", "The pontine micturition center", ["The cerebellum", "The medulla's respiratory center", "The hypothalamus"], "The pontine micturition center in the brainstem coordinates voiding: it relaxes the sphincter and pelvic floor and then triggers the detrusor to contract. Damage along this pathway causes retention or incontinence. The cerebellum and hypothalamus don't run this reflex."),
              Q("What must happen before the detrusor contracts in normal voiding?", "The sphincter and pelvic floor relax and urethral pressure drops", ["The ureters close", "The prostate contracts", "The bladder fills to 1 liter"], "For urine to flow, the outlet must open first, so the external sphincter and pelvic floor relax and urethral pressure falls. Then the detrusor contracts and pushes urine out. If the detrusor squeezed against a closed outlet, pressure would rise without emptying.")
            ]
          }),
          S(123, "Risk factors: detrusor underactivity", {
            why: "<p><b>Aging</b> (strength, flow, sensation fall; PVR itself not correlated with age), <b>diabetes</b>, <b>neurologic disorders</b> (lesion site sets the pattern: <b>MS, spinal cord injury, diabetic autonomic neuropathy, disc herniation/compression</b>), and <b>anticholinergic medications</b>: antihistamines, TCAs, antispasmodics, antiparkinsonian drugs, antipsychotics, vertigo drugs, bronchodilators, <b>overactive bladder drugs</b>.</p>",
            q: [
              Q("Which medication property is the main drug cause of detrusor underactivity?", "Anticholinergic effects", ["Beta-agonist effects", "Antiplatelet effects", "Statin effects"], "Anticholinergic drugs block the M3 receptors that make the detrusor contract. A weaker bladder squeeze leaves urine behind, causing retention. Beta-agonists relax the bladder too, but anticholinergic effects are the main drug cause on the deck's list."),
              Q("Which neurologic conditions cause CUR through detrusor underactivity?", "MS, spinal cord injury, diabetic autonomic neuropathy, disc herniation", ["Migraine, epilepsy, narcolepsy", "Bell's palsy and trigeminal neuralgia", "Essential tremor"], "MS, spinal cord injury, diabetic autonomic neuropathy and disc herniation all disrupt the nerves that tell the bladder to contract. The bladder then squeezes weakly or not at all, causing retention. Migraine, epilepsy and tremor don't affect bladder innervation this way."),
              Q("Which vertigo and breathing drugs are on the CUR risk list?", "Anticholinergic vertigo drugs and bronchodilators", ["Beta-blockers and nitrates", "Statins and aspirin", "Insulin and metformin"], "Many vertigo drugs (such as meclizine) and inhaled bronchodilators (such as ipratropium and tiotropium) have anticholinergic effects. Blocking acetylcholine weakens the detrusor and causes retention. Beta-blockers, statins and diabetes drugs don't weaken the detrusor this way.")
            ]
          }),
          S(124, "Risk factors: anatomic obstruction", {
            why: "<p><b>Bladder outlet obstruction (men more than women).</b> Anatomic = ↑ urethral pressure or resistance: <b>urethral distortion</b> (pelvic organ prolapse, BPH kinking), <b>external compression</b> (fibroids, BPH, <b>constipation</b>, malignancy), <b>intrinsic lesions</b> (strictures, diverticula, caruncles).</p>",
            q: [
              Q("Which sex has more bladder outlet obstruction?", "Men", ["Women", "Equal", "Children only"], "Men have a prostate wrapped around the urethra, and BPH is very common with aging, so outlet obstruction is much more common in men. Women can still get obstruction from prolapse, fibroids or urethral lesions, but less often."),
              Q("Which bowel problem can compress the urethra and cause CUR?", "Constipation", ["Diarrhea", "Hemorrhoids", "Irritable bowel without constipation"], "A rectum full of stool sits right behind the bladder and urethra and presses on them, narrowing the outlet. That external compression can cause incomplete emptying and retention, especially in the elderly. Treating constipation can relieve it."),
              Q("Which is an intrinsic urethral lesion causing obstruction?", "Urethral caruncle, diverticulum or stricture", ["Fibroids", "Prolapse", "Constipation"], "Caruncles, diverticula and strictures are lesions of the urethra itself that narrow its channel. Fibroids and constipation compress from outside, and prolapse distorts or kinks the urethra.")
            ]
          }),
          S(125, "Risk factors: functional obstruction", {
            why: "<p><b>Functional</b> obstruction = abnormal periurethral muscle contraction or <b>failure to relax</b> the urethra, pelvic floor or bladder neck; it <b>requires urodynamics</b> to diagnose: <b>dysfunctional voiding, detrusor sphincter dyssynergia, Fowler's syndrome, bladder neck obstruction</b>.</p>",
            q: [
              Q("Which test is required to diagnose functional obstruction?", "Urodynamics", ["CT", "Urinalysis", "PSA"], "Functional obstruction means the outlet doesn't relax when it should, even though there's no physical blockage. Only urodynamics, which measures bladder pressure, flow and sphincter activity during voiding, can show that failure to relax. CT, urinalysis and PSA don't measure function."),
              Q("Which is a functional cause of outlet obstruction?", "Fowler's syndrome", ["BPH", "Fibroids", "Urethral stricture"], "In Fowler's syndrome, usually in young women, the urethral sphincter fails to relax during voiding, causing retention without any structural blockage. BPH, fibroids and strictures physically narrow the outlet, so they are anatomic causes.")
            ]
          }),
          S(126, "Picture: CUR from a urethral diverticulum", {
            pic: "<ul><li>Drawing of a female urethral diverticulum below the bladder (uterus, rectum, vagina, urethra labeled) and an X-ray with an arrow at the diverticulum.</li></ul>",
            why: "<p>A <b>urethral diverticulum</b> is an outpouching of the urethra: one of the <b>intrinsic</b> lesions that can obstruct emptying in women.</p>",
            q: [
              Q("A urethral diverticulum is which kind of obstruction?", "Intrinsic urethral lesion", ["External compression", "Functional obstruction", "Detrusor underactivity"], "A urethral diverticulum is an outpouching of the urethra's own wall, so it's an intrinsic urethral lesion. It can fill with urine and distort the channel, causing obstruction. External compression comes from outside structures, and functional obstruction is a failure to relax.")
            ]
          }),
          S(127, "Picture: CUR from BPH and urethral stricture", {
            pic: "<ul><li>Retrograde urethrogram showing a narrowed urethra (arrows); drawings of a normal prostate vs benign prostatic hyperplasia squeezing the urethra; drawing of a urethral stricture slowing the flow of urine.</li></ul>",
            why: "<p>Two male causes side by side: <b>BPH</b> squeezes the prostatic urethra from outside; a <b>stricture</b> narrows the urethra from scar inside. Both raise outflow resistance and can lead to CUR.</p>",
            q: [
              Q("How does a urethral stricture cause retention?", "Scar narrows the urethra from inside", ["It compresses the urethra from outside", "It weakens the detrusor", "It causes polyuria"], "A urethral stricture is scar tissue in the urethral wall that narrows the channel from inside. The bladder then has to push urine through a tight tube and may not empty fully. BPH, in contrast, compresses the urethra from outside.")
            ]
          }),
          S(128, "CUR: clinical presentation", {
            why: "<p>Partial or slow voiding, or unable to void. <b>Usually NOT painful</b> (unlike acute retention). Sensation: <b>incomplete emptying</b>, <b>reduced urge</b>. Stream: <b>slow or intermittent</b>. Voiding: <b>hesitancy, straining</b>, needing to <b>splint</b> (reduce a vaginal bulge). With minimal detrusor function: <b>overflow incontinence</b>.</p>",
            q: [
              Q("Is chronic urinary retention usually painful?", "No", ["Yes, severely", "Only at night", "Only in men"], "Because CUR develops slowly, the bladder stretches gradually and sensation often decreases, so it usually doesn't hurt. Acute retention happens suddenly and causes severe suprapubic pain. Painless retention can go unnoticed until complications appear."),
              Q("What does splinting mean in CUR?", "Reducing a vaginal bulge to start the stream", ["Pressing on the bladder to stop leaks", "Lying down to void", "Holding the breath"], "A vaginal prolapse can kink the urethra and block urine flow. Splinting means the woman pushes the bulge back into place with her fingers to straighten the urethra so the stream can start. It's a clue that prolapse is the cause of her retention."),
              Q("Which incontinence type appears in CUR with minimal detrusor function?", "Overflow incontinence", ["Stress incontinence", "Urgency incontinence", "Functional incontinence"], "When the detrusor barely contracts, the bladder fills until its pressure exceeds the outlet's and urine dribbles out. That's overflow incontinence, constant leaking from an overfull bladder. Stress and urgency incontinence have other mechanisms.")
            ]
          }),
          S(129, "CUR: complications", {
            why: "<p><b>Infection</b> (stagnant urine) and <b>elevated bladder pressures</b>. Both can cause <b>upper-tract injury</b> and <b>impaired renal function</b>.</p>",
            q: [
              Q("What two complications of CUR lead to upper-tract injury?", "Infection and elevated bladder pressure", ["Stones and cancer", "Stress leaks and prolapse", "Hypertension and gout"], "Stagnant urine allows bacteria to grow, and a chronically full bladder has high pressures that push back up into the ureters. Both can injure the kidneys and reduce their function over time. Stones and cancer aren't the main complications on the deck."),
              Q("Why does CUR cause infection?", "Retained, stagnant urine", ["Low estrogen", "Prostate cancer", "Diuretic use"], "When urine sits in the bladder instead of being emptied, bacteria have time to multiply. Normal voiding flushes them out regularly, so retention removes a key defense against UTI.")
            ]
          }),
          S(130, "CUR: diagnosis", {
            pic: "<ul><li>Ultrasound bladder scan image measuring a distended bladder.</li></ul>",
            why: "<p>Confirm an <b>elevated PVR</b>: collect within <b>10 minutes</b> of voiding; <b>repeat an abnormal test</b> (a single one isn't reliable). <b>Bladder scan</b>: less invasive, more comfortable, <b>less accurate in obesity</b>. Add <b>UA and culture</b> (rule out UTI), <b>renal ultrasound</b> if upper-tract back-up is a concern, and a <b>pelvic/GU exam plus focused neuro exam</b>.</p>",
            q: [
              Q("Within how long after voiding should a PVR be measured?", "10 minutes", ["1 hour", "6 hours", "24 hours"], "The kidneys keep making urine, so if you wait too long after the patient voids, new urine fills the bladder and the PVR looks falsely high. Measuring within 10 minutes captures the true residual."),
              Q("Why repeat an abnormal PVR?", "A single test is not highly reliable", ["To screen for cancer", "To check the PSA", "Because the first is always wrong"], "A single PVR can be thrown off by timing, an anxious or unusual void, or measurement error. That's why an abnormal result is repeated before diagnosing retention. It doesn't screen for cancer."),
              Q("When is a bladder scan less accurate?", "In obese patients", ["In thin patients", "In women", "In the morning"], "A bladder scanner uses ultrasound through the abdominal wall, and extra tissue in obese patients weakens the signal and distorts the estimate. In those patients a catheter measurement may be more accurate."),
              Q("When is a renal ultrasound added in CUR?", "When upper-tract back-up of urine is a concern", ["Always first", "Never", "Only to measure the prostate"], "If there's concern that a full, high-pressure bladder is backing urine up toward the kidneys, a renal ultrasound shows hydronephrosis. It isn't needed in everyone, only when upper-tract injury is a concern, such as rising creatinine or infections.")
            ]
          }),
          S(131, "CUR: next steps", {
            why: "<p><b>Office</b>: treat suspected causes you can (UTI, a <b>pessary</b> for prolapse), then likely <b>refer to urology</b>. <b>ER/inpatient</b>: treat the acute need, then refer or consult urology. Urology may order <b>urodynamics</b>, <b>cystourethroscopy</b>, video urodynamics, pelvic floor EMG (less reliable for periurethral muscle).</p>",
            q: [
              Q("What can the office provider do for CUR from prolapse before referral?", "Place a pessary", ["Start oxybutynin", "Order a PSA", "Prescribe a diuretic"], "A pessary supports a prolapsed vaginal wall and straightens the urethra, which can relieve the obstruction causing her retention. Oxybutynin would weaken the bladder and worsen retention, and a PSA and diuretics don't apply."),
              Q("What is the usual office plan after treating a found cause of CUR?", "Refer to urology", ["Discharge from care", "Start a decongestant", "Repeat PVR in 5 years"], "The office provider treats what they can find, like a UTI or prolapse, but CUR usually needs specialized testing such as urodynamics and ongoing management. That's why the usual plan is referral to urology.")
            ]
          }),
          S(132, "CUR: two things to treat", {
            why: "<p>Every CUR plan treats <b>two things</b>: the <b>urinary retention</b> itself and the <b>etiology</b> causing it.</p>",
            q: [
              Q("What are the two things to treat in CUR?", "The retention and its cause", ["The pain and the fever", "The PSA and the prostate", "Only the cause"], "CUR has a consequence and a cause. The retained urine itself must be drained to protect the bladder and kidneys, and the reason the bladder won't empty (obstruction or a weak detrusor) must be found and treated so the problem doesn't keep coming back. Treating only one leaves the patient at risk.")
            ]
          }),
          S(133, "Treating the retention", {
            why: "<p><b>Can't void at all</b> → <b>catheterize</b>: indwelling, clean intermittent self-catheterization, or suprapubic. <b>Incomplete emptying</b> → <b>CISC</b>: reduces detrusor injury and keeps high pressure off the upper tract; requires adequate <b>cognition and mobility</b>. <b>Observation</b> is possible with <b>low filling pressures and no upper-tract injury</b> on imaging.</p>",
            q: [
              Q("What is done for a patient with CUR who is completely unable to void?", "Bladder catheterization", ["Observation", "Bethanechol alone", "Kegels"], "A patient who can't void at all has a bladder that keeps filling, which raises pressure, risks infection and can injure the kidneys. The only way to empty it is a catheter, either indwelling, intermittent or suprapubic. Observation or exercises can't drain a full bladder, and bethanechol alone is unreliable."),
              Q("What does clean intermittent self-catheterization require of the patient?", "Adequate cognition and mobility", ["A PSA under 4", "Age under 40", "A normal creatinine"], "Clean intermittent self-catheterization means the patient passes a catheter into their own bladder several times a day. That requires the cognition to remember and follow the steps and the hand function and mobility to do it. PSA, age and creatinine don't decide whether someone can self-catheterize."),
              Q("Which CUR patients can be observed?", "Low filling pressures and no upper-tract injury on imaging", ["High pressures and hydronephrosis", "Rising creatinine", "Recurrent UTIs"], "The danger of CUR is high bladder pressure and stagnant urine damaging the kidneys. If filling pressures are low and imaging shows healthy upper tracts, the retention isn't causing harm yet, so watchful follow-up is reasonable. Hydronephrosis, rising creatinine or recurrent UTIs show harm and need drainage.")
            ]
          }),
          S(134, "Treating detrusor underactivity", {
            why: "<p><b>No universally effective treatment.</b> Usually <b>CISC</b> if mobile and cognitively able. <b>Urology</b> may consider <b>sacral neuromodulation</b> or an intraurethral valve-pump. <b>Ineffective: medications and increased abdominal pressure</b> (straining).</p>",
            q: [
              Q("Which treatments does the deck call ineffective for detrusor underactivity?", "Medications and increasing abdominal pressure", ["Clean intermittent catheterization", "Sacral neuromodulation", "Urology referral"], "No drug reliably makes a weak detrusor contract, and straining to raise abdominal pressure (Credé or Valsalva voiding) can push urine up toward the kidneys. The deck says both are ineffective. Instead, these patients self-catheterize, and urology may try sacral neuromodulation."),
              Q("Which procedure might urology try for detrusor underactivity?", "Sacral neuromodulation", ["TURP", "Mid-urethral sling", "Bladder neck sling"], "Sacral neuromodulation stimulates the sacral nerves that control the bladder and can restore voiding in some people with an underactive detrusor. TURP and slings treat the outlet, which isn't the problem when the bladder muscle itself is weak.")
            ]
          }),
          S(135, "Treating obstruction", {
            why: "<p><b>Anatomic</b> obstruction (prolapse, urethral stricture, mass or tumor, foreign body): retention <b>usually resolves once the obstruction is corrected</b>, particularly in <b>women with adequate detrusor function</b>.</p>",
            q: [
              Q("What usually happens to retention after an anatomic obstruction is corrected?", "It resolves, especially with good detrusor function", ["It always persists", "It turns into stress incontinence", "It requires lifelong catheters"], "If retention comes from a physical blockage such as a prolapse, stricture or mass, removing it lets urine flow again. As long as the detrusor still contracts well, the bladder can then empty on its own. A bladder that has been weakened by long obstruction may recover less."),
              Q("Which is an anatomic cause of obstruction listed for treatment?", "A urethral foreign body", ["Diabetic neuropathy", "Multiple sclerosis", "Anticholinergic drugs"], "A foreign body in the urethra physically blocks it, so it is an anatomic obstruction, like a stricture, mass or prolapse. Diabetic neuropathy, MS and anticholinergic drugs cause retention by weakening the detrusor, not by blocking the outlet.")
            ]
          }),
          S(136, "The end", {
            why: "<p>Tie it together: <b>stress</b> = outlet, <b>urge</b> = overactive detrusor, <b>overflow/CUR</b> = weak detrusor or blocked outlet. <b>BPH</b> is the big male outlet problem: lifestyle → <b>alpha-blocker</b> → add <b>5-ARI</b> (big, severe) or <b>anticholinergic</b> (irritative, low PVR) → <b>TURP</b> or MIST.</p>"
          })
        ],
        review: [
          Q("An 80-year-old man has a slow stream, no pain, and PVRs of 350 and 410 mL six months apart. Diagnosis?", "Chronic urinary retention", ["Acute urinary retention", "Stress incontinence", "Overactive bladder"], "His PVRs are both over 300 mL, measured on two occasions six months apart, and the retention is painless with a slow stream. That meets the AUA definition of chronic urinary retention. Acute retention is sudden and painful, and stress incontinence and overactive bladder don't cause high residuals."),
          Q("A 42-year-old with MS and CUR (PVR 500 mL) has good hands and cognition. Best treatment of the retention?", "Clean intermittent self-catheterization", ["Bethanechol alone", "Observation", "Oxybutynin"], "MS has left her bladder unable to empty, and a PVR of 500 mL puts the kidneys and bladder at risk. Because she has good hand function and cognition, clean intermittent self-catheterization drains the bladder regularly and is the preferred approach. Bethanechol is unreliable, observation leaves her at risk, and oxybutynin would worsen retention."),
          Q("A woman with CUR has 4 UTIs a year and new hydronephrosis. Which complications are these?", "Infection and high-pressure upper-tract injury", ["Stress incontinence and prolapse", "Bladder cancer and stones", "Polyuria and hyponatremia"], "Retained urine stagnates and lets bacteria grow, explaining her repeated UTIs. A chronically full bladder also generates high pressure that pushes back up toward the kidneys, causing hydronephrosis. These are the two complications of CUR that threaten the upper tracts."),
          Q("A woman with CUR from a large prolapse is seen in the office. First step?", "Pessary, then refer to urology", ["Oxybutynin", "Mid-urethral sling", "Observation only"], "Her retention comes from a prolapse kinking the urethra, which a pessary can support and straighten right in the office. After treating that cause, she is referred to urology for further evaluation. Oxybutynin would worsen retention, and a sling treats stress incontinence, not prolapse.")
        ]
      }
    ]
  });
})();
