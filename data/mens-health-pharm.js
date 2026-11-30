/* Men's Health & Pharmacology (Palmer, Mon 11/30). Learn/Test/Apply by objective block, from the deck
   (source-material/text/mens-health-pharm.md). Anything not on the slides is marked "(standard teaching)".
   Every drug is named by brand AND generic. q(prompt, answer, [3 wrong], why, card) puts the answer first; app.js shuffles.
   Objective ids are progress keys: never rename. Only append questions. */
(function () {
  "use strict";
  function q(prompt, answer, wrong, why, card) {
    var o = { prompt: prompt, choices: [answer].concat(wrong), correct: 0, explanation: why };
    if (card != null) o.card = card;
    return o;
  }
  window.GU_OBJECTIVES = window.GU_OBJECTIVES || {};
  window.GU_OBJECTIVES["mens-health-pharm"] = [
    /* ------------------------------------------------------------ 1 */
    {
      id: "01-hypogonadism-basics",
      title: "1. Hypogonadism: background, symptoms and age of onset",
      description: "Identify the background, pathophysiology, risk factors, clinical features, and symptoms of hypogonadism and how to differentiate between prepubertal and post-puberty onset.",
      cards: [
        { title: "What hypogonadism is", highYield: true, html:
          "<p>A decrease in one or both testicular functions: <b>sperm production</b> and <b>testosterone production</b>.</p>" +
          "<table><tr><th></th><th>Primary</th><th>Secondary</th></tr>" +
          "<tr><th>Where</th><td><b>Testes</b></td><td><b>Hypothalamus, pituitary stalk or pituitary</b></td></tr>" +
          "<tr><th>T / sperm</th><td>↓</td><td>↓</td></tr><tr><th>LH / FSH</th><td><b>↑</b> (hypergonadotropic)</td><td><b>normal or ↓</b> (hypogonadotropic)</td></tr></table>" +
          "<div class=\"callout\">Axis: GnRH → LH (Leydig → testosterone) + FSH (Sertoli → sperm); testosterone and inhibin B feed back to turn them down.</div>" },
        { title: "Risk factors and symptoms", html:
          "<p><b>Risk factors</b>: obesity, type 2 DM, meds affecting testosterone, stress, undescended testes, testicular harm (trauma, infection, radiation, tumors of testis/pituitary/hypothalamus, chemo), chronic infection or inflammation.</p>" +
          "<table><tr><th>More specific</th><td>Low libido, fewer morning erections, loss of body hair, low BMD, gynecomastia, small testes</td></tr>" +
          "<tr><th>Less specific</th><td>Fatigue, depression, anemia, low muscle strength, more fat</td></tr></table>" +
          "<p><b>Hot flashes</b> only when deficiency is severe and the fall is rapid.</p>" },
        { title: "Prepubertal versus adult onset", highYield: true, html:
          "<table><tr><th></th><th>Prepubertal onset</th><th>Adult (post-pubertal) onset</th></tr>" +
          "<tr><td>Picture</td><td>Fails to start or finish puberty; looks <b>younger than his age</b>; parents bring him in</td><td>↓ <b>energy and libido within days to weeks</b>; ED, low mood; may present with <b>infertility</b></td></tr>" +
          "<tr><td>Body</td><td><b>Small penis and testes</b>, no secondary sex traits, <b>voice doesn't deepen</b>, <b>eunuchoid proportions</b>, gynecomastia</td><td>Hair, muscle, bone fall over <b>years</b>; <b>soft atrophic testes</b>; <b>phallus does NOT shrink</b>; gynecomastia</td></tr></table>" +
          "<p><b>Eunuchoid</b>: lower segment &gt; upper by <b>&gt;2 cm</b>, arm span &gt; height by <b>&gt;5 cm</b> (late epiphyseal closure; persists after treatment). Gynecomastia is more likely in <b>primary</b> (high LH/FSH → testicular aromatase → more estradiol). A normal adult exam does <b>not</b> rule it out: test symptomatic men.</p>" }
      ],
      test: [
        q("Primary hypogonadism is disease of the:", "Testes", ["Pituitary", "Hypothalamus", "Adrenal glands"], "Primary means the testes themselves fail.", 0),
        q("In primary hypogonadism, LH and FSH are:", "High", ["Low", "Normal or low", "Undetectable"], "Without testosterone feedback the pituitary pushes harder.", 0),
        q("Which symptom of hypogonadism is more specific?", "Decreased morning erections", ["Fatigue", "Depression", "Anemia"], "Fewer morning erections is a more specific sign.", 1),
        q("When do hot flashes occur in men with hypogonadism?", "When deficiency is severe and rapid", ["Always", "Never", "Only in boys"], "Hot flashes need a severe, rapid fall.", 1),
        q("Eunuchoid proportions mean onset was:", "Before puberty", ["After age 50", "After puberty", "During infancy only with no later effect"], "They come from late epiphyseal closure before puberty.", 2),
        q("What is the arm span criterion for eunuchoid proportions?", "More than 5 cm longer than height", ["More than 2 cm shorter than height", "Equal to height", "More than 20 cm longer"], "Arm span over height by more than 5 cm.", 2),
        q("In adult-onset hypogonadism, what happens to the phallus?", "It does not decrease in size", ["It shrinks", "It grows", "It curves"], "After puberty the phallus doesn't shrink.", 2),
        q("Which falls within days to weeks of adult-onset deficiency?", "Energy and libido", ["Bone density", "Pubic hair", "Muscle mass"], "Energy and libido drop quickly; the others take years.", 2),
        q("Which is a hypogonadism risk factor?", "Type 2 diabetes", ["Regular exercise", "Low-salt diet", "Vasectomy"], "Obesity and type 2 DM are listed.", 1)
      ],
      apply: [
        q("A 17-year-old looks 13, has a high-pitched voice, small testes and long arms. When did his deficiency start?", "Before puberty", ["After puberty", "In the last month", "It is normal variation"], "No voice change, small genitals and long limbs mean prepubertal onset.", 2),
        q("A 45-year-old has had low libido and fatigue for 6 weeks. His hair and muscle look normal. What next?", "Check morning testosterone despite the normal exam", ["Reassure; normal exam rules it out", "Start testosterone now", "Order a pituitary MRI first"], "Symptomatic men need labs even with a normal exam.", 2),
        q("A man with hypogonadism develops breast tissue. Which type is more likely and why?", "Primary, because high LH/FSH boost testicular aromatase", ["Secondary, because LH is low", "Secondary, because prolactin is low", "Neither causes gynecomastia"], "Supranormal gonadotropins increase estradiol in primary.", 2),
        q("A man is seen for infertility and has low testosterone. Which onset fits?", "Adult onset (adults may present with infertility)", ["Prepubertal onset only", "Delayed puberty", "Normal aging"], "Adults may present with infertility.", 2)
      ]
    },
    /* ------------------------------------------------------------ 2 */
    {
      id: "02-causes-of-hypogonadism",
      title: "2. Causes of primary and secondary hypogonadism",
      description: "Recognize the acquired disease etiologies of primary hypogonadism, and the bolded congenital abnormalities that cause primary hypogonadism. Recall the most common congenital cause of secondary hypogonadism and recognize the acquired diseases that can cause secondary hypogonadism.",
      cards: [
        { title: "Primary hypogonadism causes", highYield: true, html:
          "<p><b>Bolded congenital (know these 4)</b>: <b>Klinefelter (XXY)</b>, <b>Turner / other chromosomal</b>, <b>cryptorchidism</b>, <b>varicocele</b>. Others: FSH/LH receptor mutations, androgen synthesis defects, myotonic dystrophy.</p>" +
          "<p><b>Acquired</b>: infections (<b>mumps orchitis</b>, HIV), <b>radiation</b>, drugs (<b>glucocorticoids, ketoconazole</b>, alkylating chemo, suramin), toxins, <b>trauma</b>, orchiectomy, <b>torsion</b>, autoimmune, chronic disease (<b>cirrhosis, CKD</b>, HIV), malnutrition.</p>" +
          "<div class=\"callout\">Memory for bolded congenital: <b>\"Kids Teach Crypto Vibes\"</b> = Klinefelter, Turner, Cryptorchidism, Varicocele (standard teaching).</div>" },
        { title: "Secondary hypogonadism causes", highYield: true, html:
          "<p><b>Congenital (rare)</b>: <b>MCC = constitutional delay of growth and puberty (CDGP)</b>; isolated GnRH deficiency (diagnosis of exclusion; with anosmia = <b>Kallmann</b>); Prader-Willi, Laurence-Moon-Biedl.</p>" +
          "<table><tr><th>Tumors</th><td>Pituitary adenoma, craniopharyngioma, germinoma, meningioma, glioma, mets (breast, lung, prostate)</td></tr>" +
          "<tr><th>Functional</th><td>Chronic or acute illness, malnutrition, <b>hyperprolactinemia</b>, hypothyroidism, DM, <b>Cushing</b>, anorexia/bulimia, <b>post-androgen abuse</b>, drugs: <b>opioids, anabolic steroids, glucocorticoids, marijuana</b></td></tr>" +
          "<tr><th>Infiltrative</th><td><b>Hemochromatosis</b>, granulomatous disease, histiocytosis</td></tr>" +
          "<tr><th>Other</th><td>Head trauma, pituitary apoplexy</td></tr></table>" }
      ],
      test: [
        q("Which is a bolded congenital cause of primary hypogonadism?", "Cryptorchidism", ["Kallmann syndrome", "Craniopharyngioma", "Hemochromatosis"], "Cryptorchidism is bolded on the primary list.", 0),
        q("Which infection causes primary hypogonadism?", "Mumps orchitis", ["Strep throat", "Hepatitis A", "Lyme disease"], "Mumps damages the testis.", 0),
        q("Which drug causes primary hypogonadism?", "Ketoconazole", ["Metformin", "Atorvastatin", "Amlodipine"], "Ketoconazole is a listed drug cause.", 0),
        q("What is the most common congenital cause of secondary hypogonadism?", "Constitutional delay of growth and puberty", ["Klinefelter syndrome", "Kallmann syndrome", "Turner syndrome"], "CDGP is the MCC.", 1),
        q("Which infiltrative disease causes secondary hypogonadism?", "Hemochromatosis", ["Amyloidosis of the testis", "Mumps", "Varicocele"], "Iron deposits in the pituitary.", 1),
        q("Which drug causes secondary hypogonadism?", "Opioids", ["Ketoconazole", "Alkylating agents", "Suramin"], "Opioids suppress gonadotropins; the others hit the testis.", 1),
        q("Which hormone excess causes functional secondary hypogonadism?", "Prolactin", ["Testosterone", "Insulin", "Aldosterone"], "Hyperprolactinemia suppresses GnRH and LH (standard teaching).", 1),
        q("Kallmann syndrome is GnRH deficiency with:", "Anosmia", ["Deafness", "Blindness", "Polydactyly"], "Kallmann syndrome includes anosmia.", 1)
      ],
      apply: [
        q("A bodybuilder stopped anabolic steroids 3 months ago and has low testosterone with low LH. Diagnosis?", "Secondary hypogonadism from post-androgen abuse", ["Primary hypogonadism", "Klinefelter syndrome", "Normal recovery"], "Androgen abuse suppresses the pituitary.", 1),
        q("A man with bronze skin, diabetes and liver disease has low testosterone and low LH. Which cause fits?", "Hemochromatosis", ["Mumps orchitis", "Klinefelter syndrome", "Varicocele"], "Iron infiltration of the pituitary causes secondary hypogonadism.", 1),
        q("A man had chemotherapy with alkylating agents for lymphoma and now has high LH and FSH. Cause?", "Primary hypogonadism from chemotherapy", ["Secondary from a pituitary tumor", "Constitutional delay", "Hyperprolactinemia"], "Alkylating agents damage the testis directly.", 0),
        q("A tall teen with small firm testes, gynecomastia and high FSH/LH. Most likely?", "Klinefelter syndrome", ["Kallmann syndrome", "Constitutional delay", "Prolactinoma"], "Klinefelter is the bolded congenital primary cause.", 0),
        q("A 15-year-old with delayed puberty cannot smell and has low LH. Diagnosis?", "Kallmann syndrome", ["Klinefelter syndrome", "Mumps orchitis", "Varicocele"], "GnRH deficiency with anosmia is Kallmann syndrome.", 1)
      ]
    },
    /* ------------------------------------------------------------ 3 */
    {
      id: "03-labs-and-workup",
      title: "3. Labs, classification and workup",
      description: "Classify primary and secondary hypogonadism based on lab results; this includes being able to recall the given normal total testosterone range. Given a clinical vignette, recognize hypogonadism, construct a proper workup, and implement an appropriate treatment plan.",
      cards: [
        { title: "Who to test", html:
          "<ul><li>Sellar disease (pituitary adenoma)</li><li>Prolonged high-dose glucocorticoids, sustained-release opioids</li><li>HIV weight loss</li><li>ESRD / hemodialysis</li><li>Moderate-severe COPD</li><li>Infertility</li><li>Osteoporosis or low-trauma fracture in a young man</li><li>Type 2 DM</li></ul>" },
        { title: "Testosterone labs: the rules", highYield: true, html:
          "<table><tr><th>Total T</th><td>Usually enough (with LH/FSH). Draw <b>8-10 AM</b>, confirm <b>twice</b>. <b>Normal ≈ 300-800 ng/dL.</b></td></tr>" +
          "<tr><th>Free T</th><td>Only if SHBG may be off: <b>obesity ↓ SHBG</b>, <b>aging ↑ SHBG</b>. Analog method misleading; <b>equilibrium dialysis</b> is accurate.</td></tr>" +
          "<tr><th>LH, FSH</th><td>After 2 low T. <b>Normal ≈ 1-8 mIU/mL</b>.</td></tr></table>" +
          "<table><tr><th></th><th>T / sperm</th><th>LH / FSH</th></tr><tr><td>Primary</td><td>↓</td><td><b>↑</b></td></tr><tr><td>Secondary</td><td>↓</td><td><b>≤ normal</b></td></tr><tr><td>Tubule damage only</td><td>T normal, sperm ↓</td><td>FSH ↑, LH normal</td></tr></table>" +
          "<p>Prevalence of deficiency: 20% &gt;60, 30% &gt;70, 50% &gt;80. Evaluate symptomatic older men the same way. Don't test during acute illness.</p>" },
        { title: "Next steps after classifying", highYield: true, html:
          "<table><tr><th>Primary</th><td><b>Karyotype</b> if no acquired cause (Klinefelter)</td></tr>" +
          "<tr><th>Secondary</th><td><b>8 AM cortisol, prolactin, free T4</b>, iron/transferrin (hemochromatosis). <b>MRI always</b> if other pituitary hormones abnormal, visual field defect or neuro signs; also by T threshold (&lt;40 y with T &lt;250; &gt;60 y with T &lt;150)</td></tr>" +
          "<tr><th>Semen analysis</th><td>For infertility: &lt;5 million/ejaculate can be either type; mildly low count with very poor motility → primary or sperm function defect</td></tr></table>" }
      ],
      test: [
        q("What is the normal adult male total testosterone range taught?", "About 300-800 ng/dL", ["About 50-150 ng/dL", "About 1,000-2,000 ng/dL", "About 3-8 ng/dL"], "The lecture gives 300-800 ng/dL.", 1),
        q("When should testosterone be drawn?", "8-10 AM", ["After 6 PM", "At noon", "Any time"], "Morning draws catch the daily peak.", 1),
        q("What is the normal range for LH and FSH?", "About 1-8 mIU/mL", ["About 20-50 mIU/mL", "About 300-800 mIU/mL", "Under 0.1 mIU/mL"], "Both are about 1-8 mIU/mL.", 1),
        q("Which method gives accurate free testosterone?", "Equilibrium dialysis", ["Analog immunoassay", "Saliva test", "Urine test"], "Equilibrium dialysis is accurate.", 1),
        q("Obesity changes SHBG how?", "Decreases it", ["Increases it", "No change", "Doubles it"], "Moderate obesity lowers SHBG.", 1),
        q("Primary hypogonadism without an acquired cause needs which test?", "Karyotype", ["MRI", "Prolactin", "Cortisol"], "Karyotype looks for Klinefelter.", 2),
        q("Which labs screen other pituitary hormones in secondary hypogonadism?", "8 AM cortisol, prolactin, free T4", ["PSA, CBC, CMP", "LH, FSH, estradiol", "Karyotype, semen analysis"], "These check the rest of the pituitary.", 2),
        q("Normal testosterone and LH with high FSH and low sperm means:", "Seminiferous tubule damage", ["Leydig cell failure", "Secondary hypogonadism", "Normal"], "Only the sperm side is failing.", 1),
        q("Which patient is a candidate for testosterone testing?", "A man on maintenance hemodialysis", ["A man with a cold", "A healthy marathon runner", "A man with a sprained wrist"], "ESRD on dialysis is on the testing list.", 0)
      ],
      apply: [
        q("A 50-year-old has 8 AM testosterone 190 and 210 ng/dL, LH 28 and FSH 35 mIU/mL, no history of mumps, chemo or trauma. Next step?", "Karyotype", ["Pituitary MRI", "Prolactin only", "Repeat testosterone in 1 year"], "Primary without an acquired cause gets a karyotype.", 2),
        q("A 34-year-old has 8 AM testosterone 160 and 170 ng/dL, LH 1.5 mIU/mL. Next step?", "Prolactin, 8 AM cortisol, free T4, iron studies and pituitary MRI", ["Karyotype", "Semen analysis only", "Start AndroGel without further workup"], "Young man with secondary and T under 250 needs pituitary labs and MRI.", 2),
        q("A 70-year-old has low libido and anemia with total testosterone 320 ng/dL. Why might free testosterone help?", "Aging raises SHBG, so free testosterone may be low despite normal total", ["Aging lowers SHBG", "Free testosterone is never useful", "Total testosterone is always accurate in older men"], "Higher SHBG with age lowers free testosterone.", 1),
        q("A man is hospitalized with pneumonia and has low testosterone. What do you do?", "Recheck after he recovers; acute illness causes transient low levels", ["Start testosterone now", "Order karyotype", "Order MRI now"], "Acute illness causes a temporary functional drop.", 2),
        q("A 4 PM testosterone is 290 ng/dL in a man with fatigue. What next?", "Repeat at 8-10 AM", ["Diagnose hypogonadism", "Start Aveed", "Order MRI"], "Afternoon values run low; draw in the morning and confirm twice.", 1)
      ]
    },
    /* ------------------------------------------------------------ 4 */
    {
      id: "04-testosterone-treatment",
      title: "4. Testosterone treatment options, risks and contraindications",
      description: "Describe the different testosterone deficiency treatment options (name and type, no dosages), correct order of therapy, contraindications, risks/adverse effects, advantages, and disadvantages associated with testosterone supplementation.",
      cards: [
        { title: "Principles and how testosterone acts", html:
          "<ul><li>Only for the <b>truly hypogonadal</b>; goal = <b>normal range</b> (no benefit above). Age-related decline &gt;60 without pituitary disease: benefit <b>uncertain</b>.</li><li>Acts 3 ways: directly on the androgen receptor; as <b>DHT</b> via <b>5-alpha reductase</b> (binds more avidly); as <b>estradiol</b> via <b>aromatase</b>.</li><li>Good: secondary sex traits, ↑ libido, strength, fat-free mass, bone. Within 3-6 months: fat-free mass, prostate volume, RBCs, energy, sexual function; <b>bone takes 24 months</b>. Mood/cognition: not proven.</li><li><b>Schedule III</b>; <b>pregnancy category X</b>; oral not used (poor bioavailability, hepatotoxic).</li></ul>" },
        { title: "Products: brand, type, site", highYield: true, html:
          "<table><tr><th>Brand</th><th>Type</th><th>Key points</th></tr>" +
          "<tr><td><b>AndroGel</b> 1%, 1.62%</td><td>Gel (<b>1st line</b>)</td><td>Arms and shoulders; normal within 1 month</td></tr>" +
          "<tr><td><b>Testim</b> 1%</td><td>Gel</td><td>Upper arms/shoulders; <b>musk odor</b></td></tr>" +
          "<tr><td><b>Fortesta</b> 2%</td><td>Gel</td><td><b>Front and inner thighs</b></td></tr>" +
          "<tr><td><b>Axiron</b> 2%</td><td>Solution</td><td><b>Axillae</b>; not on genitals</td></tr>" +
          "<tr><td><b>Androderm</b></td><td>Patch</td><td>Arm/torso; <b>severe rash in up to 1/3</b> (steroids or switch)</td></tr>" +
          "<tr><td>Testosterone <b>cypionate</b> (Depo-Testosterone) / <b>enanthate</b> (standard teaching for brands)</td><td>IM, long-acting</td><td>Every 1-3 weeks; <b>level swings</b> → mood/energy/libido changes; most often covered by insurance</td></tr>" +
          "<tr><td>Testosterone <b>undecanoate</b> = <b>Aveed</b></td><td>IM, extra-long</td><td>Buttocks only; then every 10 weeks; <b>POME and anaphylaxis</b> → <b>REMS</b></td></tr>" +
          "<tr><td><b>Striant SR</b></td><td>Buccal</td><td>Gum irritation, bitter taste; <b>no longer in US</b></td></tr>" +
          "<tr><td><b>Testopel</b></td><td>SC pellets</td><td>Trocar, every 3-6 months; extrusion, infection, fibrosis; not routine</td></tr>" +
          "<tr><td><b>Natesto</b></td><td>Nasal gel</td><td>TID; <b>minimal transfer</b>; rhinorrhea, epistaxis; poor for sinus/allergy</td></tr></table>" +
          "<div class=\"callout\">Order: <b>gels first</b>; injections are cheaper/covered; pellets not routine. Fertility wanted → <b>hCG</b>, not testosterone. Delayed puberty → refer; <b>IM enanthate or cypionate</b>.</div>" },
        { title: "Transfer, adverse effects and contraindications", highYield: true, html:
          "<p><b>Gel transfer</b>: wash hands, let dry, keep site dry 4-5 h, keep kids and women off contaminated clothing; <b>boxed warning</b> after kids developed genital enlargement (did not reverse), early pubic hair, advanced bone age, aggression.</p>" +
          "<table><tr><th>Adverse effects</th><td><b>Acne, BPH, sleep apnea, erythrocytosis</b>; sodium retention (weight gain, HTN, edema); gynecomastia (aromatization); lipids neutral (↓ total and HDL); <b>VTE</b>; CV risk uncertain</td></tr>" +
          "<tr><th>Contraindications</th><td><b>Prostate cancer</b> (nodule or PSA &gt;4, &gt;3 if high risk → urology); <b>breast cancer</b>; <b>severe LUTS</b> (PVR first); <b>Hct &gt;50%</b> (check first); <b>severe untreated OSA</b>; <b>uncontrolled HF</b></td></tr></table>" +
          "<p><b>hCG</b> (Novarel, Pregnyl, standard teaching): not an androgen; acts like LH; raises testosterone AND sperm. Exogenous testosterone ↓ LH → ↓ intratesticular T → ↓ sperm.</p>" }
      ],
      test: [
        q("Which form of testosterone is first line?", "Topical gel", ["IM injection", "Pellet", "Oral"], "Gels are technically first line.", 1),
        q("Fortesta is applied to the:", "Front and inner thighs", ["Axillae", "Shoulders", "Nostrils"], "Fortesta goes on the thighs.", 1),
        q("Axiron is applied to the:", "Axillae", ["Thighs", "Upper arms", "Scrotum"], "Axiron solution is for the underarms.", 1),
        q("Which gel has a musk-like odor?", "Testim", ["AndroGel", "Fortesta", "Axiron"], "Testim is noted for musk odor.", 1),
        q("The brand name of testosterone undecanoate is:", "Aveed", ["Androderm", "Natesto", "Testopel"], "Aveed is testosterone undecanoate.", 1),
        q("Androderm is a:", "Transdermal patch", ["Nasal gel", "Pellet", "Buccal tablet"], "Androderm is the testosterone patch.", 1),
        q("Natesto is a:", "Nasal gel", ["Patch", "Pellet", "IM injection"], "Natesto is intranasal testosterone.", 1),
        q("Testopel is a:", "Subcutaneous pellet", ["Buccal tablet", "Axillary solution", "Patch"], "Testopel pellets are implanted with a trocar.", 1),
        q("Which testosterone product has rare pulmonary oil microembolism?", "Testosterone undecanoate (Aveed)", ["AndroGel", "Androderm", "Natesto"], "POME and anaphylaxis are linked to Aveed.", 1),
        q("Why is oral testosterone not used?", "Poor bioavailability and hepatotoxicity", ["Too expensive", "Causes acne only", "Not absorbed by men"], "Oral testosterone is poorly bioavailable and hepatotoxic.", 0),
        q("What is testosterone's controlled substance schedule?", "Schedule III", ["Schedule I", "Schedule II", "Schedule V"], "Testosterone is Schedule III.", 0),
        q("Which hematocrit is a contraindication to testosterone?", "Above 50%", ["Above 40%", "Below 45%", "Above 35%"], "Erythrocytosis over 50% is a contraindication.", 2),
        q("Which is a contraindication to testosterone?", "Uncontrolled heart failure", ["Hypothyroidism", "Asthma", "Migraine"], "Sodium retention worsens heart failure.", 2),
        q("Testosterone causes gynecomastia by:", "Peripheral conversion to estrogen", ["Raising prolactin", "Blocking 5-alpha reductase", "Lowering cortisol"], "Aromatase makes estrogen in peripheral tissues.", 2),
        q("Which enzyme converts testosterone to DHT?", "5-alpha reductase", ["Aromatase", "PDE-5", "Adenylate cyclase"], "5-alpha reductase makes DHT.", 0),
        q("Which treatment preserves fertility in secondary hypogonadism?", "hCG", ["Testosterone cypionate", "AndroGel", "Testopel"], "hCG stimulates testosterone and sperm.", 2),
        q("How long until testosterone's full effect on bone density?", "24 months", ["1 month", "3 months", "6 months"], "Bone takes 24 months.", 0),
        q("What is a disadvantage of IM cypionate and enanthate?", "Fluctuating levels causing mood and libido swings", ["Daily application", "Child transfer", "Severe rash"], "Peaks and troughs between shots cause swings.", 1)
      ],
      apply: [
        q("A 28-year-old with secondary hypogonadism and his wife want a baby next year. What should he use?", "hCG through a fertility specialist", ["AndroGel", "Testosterone cypionate", "Aveed"], "Testosterone would suppress sperm; hCG drives both.", 2),
        q("A man on AndroGel has a toddler who is developing pubic hair. What is the likely cause?", "Secondary exposure to testosterone gel", ["Precocious puberty from a tumor", "Normal development", "Adrenal hyperplasia only"], "Gel transfer to children led to the boxed warning.", 2),
        q("A man with PSA 5.2 ng/mL wants testosterone. What should happen first?", "Urology referral before any testosterone", ["Start testosterone and recheck PSA in a year", "Start Testopel pellets", "Start low-dose gel"], "PSA over 4 requires urologic consultation first.", 2),
        q("A man with Hct 52% asks for testosterone. What is correct?", "It is contraindicated with hematocrit over 50%", ["Start the gel and recheck Hct in 2 years", "Use Aveed instead", "Hct is irrelevant"], "Erythrocytosis over 50% is a contraindication.", 2),
        q("A man with severe LUTS wants testosterone. Which test comes first?", "Post-void residual (possibly urine flow rate)", ["Karyotype", "Semen analysis", "Pituitary MRI"], "Severe LUTS is a contraindication; get a PVR first.", 2),
        q("A man on testosterone injections every 2 weeks feels great for days then irritable before the next shot. Why?", "IM esters cause level peaks and troughs", ["Pulmonary oil microembolism", "Skin rash", "Hepatotoxicity"], "Fluctuating levels cause mood and energy swings.", 1),
        q("A man on Androderm gets a severe rash at the patch site. Best next step?", "Treat with steroids or switch to a gel", ["Move the patch to the scrotum", "Switch to oral testosterone", "Increase the patch dose"], "Patch rash responds to steroids; a gel is an alternative.", 1),
        q("A man wants testosterone with the least chance of exposing his kids. Which product fits?", "Natesto (nasal gel)", ["AndroGel", "Testim", "Axiron"], "Nasal testosterone has minimal transfer risk.", 1)
      ]
    },
    /* ------------------------------------------------------------ 5 */
    {
      id: "05-testosterone-follow-up",
      title: "5. Follow-up testing on testosterone",
      description: "Recall the appropriate follow-up testing required in patients receiving testosterone supplementation.",
      cards: [
        { title: "Follow-up schedule", highYield: true, html:
          "<table><tr><th>Test</th><th>When</th></tr>" +
          "<tr><td>Serum testosterone</td><td><b>2-3 months</b> after start or dose change; then <b>every 6-12 months</b></td></tr>" +
          "<tr><td>Gel timing</td><td>Levels vary: <b>2 levels</b> before changing a dose</td></tr>" +
          "<tr><td>Patch timing</td><td>Any time; peak <b>6-8 h</b> after applying</td></tr>" +
          "<tr><td>Long-acting IM timing</td><td><b>Midway</b> between injections; target <b>500-600 ng/dL</b>; if higher, lower the dose</td></tr>" +
          "<tr><td>LH (primary hypogonadism)</td><td>Normalization shows adequate dosing</td></tr>" +
          "<tr><td><b>Hematocrit</b></td><td><b>3-6 months</b> after starting</td></tr>" +
          "<tr><td><b>PSA + prostate exam</b></td><td><b>3 months and 1 year</b></td></tr>" +
          "<tr><td>Bone density</td><td><b>Every 2 years</b>, PRN</td></tr>" +
          "<tr><td>Cardiovascular risk</td><td>Monitor</td></tr></table>" +
          "<div class=\"callout\">Memory: <b>\"3s\"</b>: testosterone at 2-3 mo, PSA at 3 mo (and 1 yr), Hct at 3-6 mo (standard teaching).</div>" }
      ],
      test: [
        q("When is testosterone first rechecked after starting therapy?", "2-3 months", ["1 week", "1 year", "5 years"], "Recheck 2-3 months after starting.", 0),
        q("When is hematocrit checked after starting testosterone?", "3-6 months", ["1 week", "5 years", "Only before starting"], "Hct at 3-6 months.", 0),
        q("When are PSA and DRE repeated on testosterone?", "3 months and 1 year", ["Monthly", "Every 5 years", "Never"], "PSA and prostate exam at 3 months and 1 year.", 0),
        q("How often is bone density reassessed?", "Every 2 years", ["Every month", "Every 10 years", "Never"], "Bone density every 2 years PRN.", 0),
        q("When are levels checked on long-acting IM testosterone?", "Midway between injections", ["The morning of the injection", "Immediately after injection", "Never"], "Measure midway between injections.", 0),
        q("What midway level is targeted on long-acting IM testosterone?", "500-600 ng/dL", ["100-200 ng/dL", "900-1,000 ng/dL", "50 ng/dL"], "Mid-normal 500-600 ng/dL.", 0)
      ],
      apply: [
        q("A man on testosterone cypionate has a midway level of 920 ng/dL. What should you do?", "Lower the dose", ["Raise the dose", "No change", "Switch to Aveed at a higher dose"], "If higher than mid-normal, lower the dosage.", 0),
        q("Three months into AndroGel, which labs are due?", "Testosterone level, PSA with prostate exam, and hematocrit", ["Karyotype and MRI", "Semen analysis only", "Bone density only"], "Testosterone at 2-3 months, PSA at 3 months, Hct at 3-6 months.", 0),
        q("A man with primary hypogonadism on testosterone has a high LH still. What does this suggest?", "The testosterone dose may be inadequate", ["The dose is too high", "He has secondary hypogonadism", "The result is irrelevant"], "In primary hypogonadism LH normalizing shows adequate dosing.", 0),
        q("A man's hematocrit rises to 55% on testosterone. Which adverse effect is this?", "Erythrocytosis", ["Gynecomastia", "Sleep apnea", "Acne"], "Testosterone stimulates red cell production.", 0)
      ]
    },
    /* ------------------------------------------------------------ 6 */
    {
      id: "06-erection-physiology-ed-risk",
      title: "6. Erection physiology and ED risk factors",
      description: "Recall the risk factors and physiology for erectile dysfunction.",
      cards: [
        { title: "How an erection happens", highYield: true, html:
          "<p>Needs <b>vascular, neurologic, hormonal and psychological</b> systems.</p>" +
          "<table><tr><th>Psychogenic</th><td>Sight/sound → brain → <b>T11-L2</b> → pelvis; more common young</td></tr><tr><th>Reflex</th><td>Touch → <b>S2-S4</b> arc; more common in mature years</td></tr><tr><th>Nocturnal</th><td><b>3-4/night, only REM</b>, lifelong; fade after urination</td></tr></table>" +
          "<p><b>Pathway 1</b>: ACh → ↑ <b>NO</b> → ↑ <b>guanylate cyclase</b> → GTP→<b>cGMP</b> → ↓ Ca → smooth muscle relaxes → erection (<b>PDE-5 inhibitors</b> work here).<br><b>Pathway 2</b>: ACh or <b>PGE</b> → ↑ <b>adenylate cyclase</b> → ATP→<b>cAMP</b> → ↓ Ca → erection (<b>alprostadil</b> works here).</p>" +
          "<p>Must-haves: <b>arterial inflow</b> (oxygen) and <b>nitric oxide synthase</b>. Blood from the <b>hypogastric arteries</b> fills the corpora; rising pressure blocks <b>emissary vein</b> outflow.</p>" },
        { title: "ED risk factors and drug causes", highYield: true, html:
          "<p><b>ED</b> = consistent or recurrent inability to get/keep an erection sufficient for intercourse; <b>52% of men 40-70</b>; most common male sexual problem.</p>" +
          "<p>↑ risk: age, obesity, smoking, alcohol, sedentary, DM, HTN, dyslipidemia, CVD, OSA, treated prostate cancer; drugs: <b>SSRIs, spironolactone, clonidine, methyldopa, thiazides, ketoconazole, cimetidine</b>. ↓ risk: exercise, regular sex, healthy weight.</p>" +
          "<table><tr><th>Drug class</th><th>How</th></tr><tr><td>Anticholinergics (antihistamines, TCAs, phenothiazines, anti-Parkinson)</td><td>Anticholinergic</td></tr><tr><td>Dopamine antagonists</td><td>↑ prolactin → ↓ testosterone → ↓ libido</td></tr><tr><td>Estrogens, antiandrogens</td><td>↓ libido</td></tr><tr><td>CNS depressants</td><td>Blunt psychogenic stimuli</td></tr><tr><td><b>Diuretics, antihypertensives</b></td><td><b>↓ arteriolar flow to corpora</b></td></tr><tr><td>Misc</td><td>5-ARIs, lithium, gemfibrozil, interferon, MAOIs</td></tr></table>" }
      ],
      test: [
        q("Psychogenic erections relay through which cord levels?", "T11-L2", ["S2-S4", "C5-C7", "L4-S1"], "Psychogenic signals use T11-L2.", 0),
        q("Reflex erections use which cord levels?", "S2-S4", ["T11-L2", "C3-C5", "T1-T4"], "Reflex arc is S2-S4.", 0),
        q("Nocturnal erections occur during:", "REM sleep only", ["Non-REM only", "Wakefulness", "Any stage"], "They occur only in REM.", 0),
        q("Nitric oxide activates:", "Guanylate cyclase", ["Adenylate cyclase", "PDE-5", "Aromatase"], "NO raises guanylate cyclase activity.", 0),
        q("Alprostadil works through:", "Adenylate cyclase and cAMP", ["Guanylate cyclase and cGMP", "Nitric oxide release", "Testosterone"], "Alprostadil raises cAMP.", 0),
        q("What is the prevalence of ED in men 40-70?", "52%", ["10%", "25%", "80%"], "52% in the Massachusetts study.", 1),
        q("How do dopamine antagonists cause ED?", "Raise prolactin, lowering testosterone", ["Reduce arterial flow", "Block nitric oxide", "Cause anticholinergic effects"], "Prolactin suppresses testosterone.", 1),
        q("Which diuretic is a listed ED risk factor?", "Spironolactone", ["Furosemide is the only one", "Acetazolamide", "Mannitol"], "Spironolactone and thiazides are listed.", 1),
        q("Which factor lowers ED risk?", "Exercise", ["Smoking", "Obesity", "Watching TV"], "Exercise, regular sex and healthy weight lower risk.", 1)
      ],
      apply: [
        q("A man with poorly controlled diabetes has ED. Which part of the erection pathway is most affected?", "Nitric oxide production by the endothelium and nerves", ["Adenylate cyclase", "Testosterone receptor", "PGE1 receptor"], "Diabetes impairs the NO pathway, which is why alprostadil can still work.", 0),
        q("A man started on hydrochlorothiazide develops ED. Mechanism?", "Reduced arteriolar flow to the corpora", ["Raised prolactin", "Anticholinergic effect", "PDE-5 inhibition"], "Diuretics and antihypertensives reduce flow to the corpora.", 1),
        q("A man on cimetidine for reflux develops ED. What is a reasonable step?", "Consider changing the cimetidine since it is a listed cause", ["Add a nitrate", "Start testosterone", "Ignore it"], "Cimetidine is on the ED medication list; remove reversible causes.", 1),
        q("A man has erections with touch but not with visual stimuli after a thoracic cord injury. Why?", "The S2-S4 reflex arc is intact but the brain-to-T11-L2 path is cut", ["Low testosterone", "Venous leak", "PDE-5 excess"], "Reflex erections need only the sacral arc (standard teaching).", 0)
      ]
    },
    /* ------------------------------------------------------------ 7 */
    {
      id: "07-libido-and-ejaculatory-disorders",
      title: "7. Low libido, premature ejaculation and ejaculatory dysfunction",
      description: "Recall the definitions and common causes of decreased libido, premature ejaculation, and ejaculatory dysfunction and be able to summarize the treatment plan for each.",
      cards: [
        { title: "Definitions and causes", highYield: true, html:
          "<table><tr><th>Decreased libido</th><td>↑ with age; often with other sexual problems. Causes: <b>SSRIs</b>, anti-androgens, <b>5-ARIs</b>, <b>opioids</b>; alcohol, drugs; <b>depression</b>, relationship problems; fatigue; <b>low testosterone</b></td></tr>" +
          "<tr><th>Premature ejaculation</th><td>Always/nearly always within <b>~1 minute</b> of penetration (lifelong or a new bothersome change) + <b>can't delay</b> + <b>negative consequences</b> (distress, avoidance). Usually <b>no testing</b>.</td></tr>" +
          "<tr><th>Ejaculatory dysfunction</th><td>Delayed ejaculation → anejaculation; <b>retrograde ejaculation</b>: low volume + azoospermia + normal FSH/LH/T → <b>sperm in post-ejaculatory urine</b> proves it (none = obstruction or impaired spermatogenesis)</td></tr></table>" },
        { title: "Treatment plans", highYield: true, html:
          "<table><tr><th>Low libido</th><td>Psychotherapy; <b>testosterone</b> if low T; treat ED/PE/Peyronie; SSRI → lower dose or switch to <b>bupropion (Wellbutrin)</b> or <b>mirtazapine (Remeron)</b>; opioids → weigh pros/cons; 5-ARI for BPH → try alternative; couples counseling; alcohol → rehab</td></tr>" +
          "<tr><th>Premature ejaculation</th><td><b>SSRIs: paroxetine (Paxil) 1st line</b>; <b>lidocaine-prilocaine spray</b> to glans 5 min before; psychotherapy if psychogenic/relationship; add <b>PDE-5 inhibitor</b> if coexisting ED</td></tr></table>" }
      ],
      test: [
        q("Which SSRI is first line for premature ejaculation?", "Paroxetine (Paxil)", ["Bupropion (Wellbutrin)", "Mirtazapine (Remeron)", "Trazodone (Desyrel)"], "Paroxetine is first line.", 1),
        q("Premature ejaculation occurs within about:", "1 minute of penetration", ["10 minutes", "30 minutes", "5 seconds only"], "The definition uses about one minute.", 0),
        q("What proves retrograde ejaculation?", "Sperm in post-ejaculatory urine", ["High FSH", "Low PSA", "Abnormal Doppler"], "Urinary sperm after ejaculation proves RE.", 0),
        q("Which antidepressant is less likely to cause sexual dysfunction?", "Bupropion (Wellbutrin)", ["Paroxetine (Paxil)", "Sertraline (Zoloft)", "Fluoxetine (Prozac)"], "Bupropion and mirtazapine are less likely to.", 1),
        q("Where is lidocaine-prilocaine spray applied for PE?", "The glans, 5 minutes before intercourse", ["The scrotum nightly", "Orally", "The urethra"], "Topical to the glans five minutes before.", 1),
        q("Which drug class for BPH can lower libido?", "5-alpha reductase inhibitors", ["Alpha blockers only", "PDE-5 inhibitors", "Anticholinergics only"], "5-ARIs are listed causes of low libido.", 0),
        q("Mirtazapine's brand name is:", "Remeron", ["Wellbutrin", "Paxil", "Celexa"], "Mirtazapine is Remeron.", 1)
      ],
      apply: [
        q("A man with PE also has ED. What can be added?", "A PDE-5 inhibitor", ["Testosterone undecanoate", "A penile prosthesis", "Finasteride"], "PDE-5 inhibitors help PE when ED coexists.", 1),
        q("A man on paroxetine for anxiety complains of low libido. What is a reasonable change?", "Lower the dose or switch to bupropion (Wellbutrin)", ["Add a second SSRI", "Start finasteride", "Add testosterone without labs"], "Lowering the SSRI or switching to bupropion helps.", 1),
        q("A man being evaluated for infertility has very low semen volume, no sperm, normal hormones and sperm in his urine after ejaculation. Diagnosis?", "Retrograde ejaculation", ["Primary hypogonadism", "Premature ejaculation", "Obstructive azoospermia"], "Post-ejaculatory urinary sperm proves RE.", 0),
        q("A man ejaculates within 30 seconds every time, can't delay it and avoids intimacy. What testing does he need?", "Usually none", ["Karyotype", "Pituitary MRI", "Duplex Doppler"], "PE usually requires no testing.", 0),
        q("A man with low libido drinks heavily every day. Which treatment fits?", "Alcohol rehabilitation", ["Testosterone pellets", "Sildenafil", "Paroxetine"], "Alcoholism causing low libido is treated with rehab.", 1)
      ]
    },
    /* ------------------------------------------------------------ 8 */
    {
      id: "08-ed-cause-and-workup",
      title: "8. ED: finding the cause and the workup",
      description: "Given a clinical vignette, analyze the history and clinical clues to give a most likely cause of erectile dysfunction. Recognize an erectile dysfunction patient case, order the appropriate workup, and construct a treatment plan based on history, symptoms, and physical exam findings.",
      cards: [
        { title: "Clues to the cause", highYield: true, html:
          "<table><tr><th>Clue</th><th>Think</th></tr>" +
          "<tr><td>Spontaneous or morning erections present; sudden onset; new partner/stress</td><td><b>Psychogenic</b></td></tr>" +
          "<tr><td>Complete loss of nocturnal erections; gradual; smoker, DM, HTN, lipids, claudication, femoral bruit</td><td><b>Vascular</b> (or neurologic)</td></tr>" +
          "<tr><td>Gets but can't keep</td><td><b>Anxiety or venous leak</b></td></tr>" +
          "<tr><td>MS, Parkinson, stroke, cord injury, radical prostatectomy</td><td><b>Neurologic</b></td></tr>" +
          "<tr><td>Low libido, small testes, gynecomastia, visual field defect</td><td><b>Hormonal</b> (low T, prolactinoma)</td></tr>" +
          "<tr><td>Curvature, plaque, fracture</td><td><b>Local penile</b> (Peyronie)</td></tr>" +
          "<tr><td>New SSRI, thiazide, spironolactone, clonidine, antipsychotic</td><td><b>Drug induced</b></td></tr></table>" +
          "<p>Most ED is <b>mixed</b> organic + psychogenic.</p>" },
        { title: "Workup", highYield: true, html:
          "<ul><li><b>History</b>: libido, sexual history (IIEF; 22-25 = no ED, 1-7 = severe), speed of onset, risk factors, relationship, reversible causes, nocturnal erections</li>" +
          "<li><b>Exam</b>: femoral/peripheral pulses and bruits; Peyronie plaques; hypogonadism signs; <b>cremasteric reflex (T11-L2)</b>; <b>visual fields</b></li>" +
          "<li><b>Labs</b>: fasting glucose/A1c, CBC, CMP, TSH, lipids, <b>total testosterone</b></li>" +
          "<li><b>NPT</b>: psychogenic = normal; organic = impaired; hypogonadal = erections without rigidity</li>" +
          "<li><b>Duplex Doppler</b> (refer): peak systolic velocity = arterial; end diastolic = venous leak; also for trauma, priapism, Peyronie, PDE-5 failure</li>" +
          "<li><b>Heart first</b>: ED predicts CV events. <b>High risk → cardiology</b>; <b>intermediate → exercise stress test</b> before ED therapy</li></ul>" }
      ],
      test: [
        q("Presence of spontaneous erections suggests which cause?", "Psychological", ["Vascular", "Neurologic", "Hormonal"], "Spontaneous erections make organic causes unlikely.", 0),
        q("Complete loss of nocturnal erections suggests:", "Neurologic or vascular disease", ["Performance anxiety", "Relationship stress", "Normal aging"], "Absent nocturnal erections point to organic disease.", 0),
        q("Nonsustained erections are most commonly from:", "Anxiety or venous leak", ["Arterial occlusion", "Hypothyroidism", "Peyronie disease"], "Can get but can't keep = anxiety or venous leak.", 0),
        q("In psychogenic ED, NPT is:", "Normal", ["Impaired", "Absent", "Painful"], "Psychogenic ED has normal NPT.", 1),
        q("The cremasteric reflex tests which erection center?", "T11-L2", ["S2-S4", "C5-C7", "L5-S1"], "It indexes the thoracolumbar center.", 1),
        q("Which lab is part of the ED workup?", "Total testosterone", ["Karyotype", "Serum amylase", "Blood culture"], "Testosterone assesses gonadal function.", 1),
        q("An intermediate cardiac risk man with ED needs what before ED therapy?", "Exercise stress test", ["Cardiology consult and cath", "Nothing", "Echo only"], "Intermediate risk gets a stress test.", 1),
        q("On the IIEF-5, a score of 23 means:", "No ED", ["Severe ED", "Moderate ED", "Mild to moderate ED"], "22-25 means no ED.", 1)
      ],
      apply: [
        q("A 26-year-old has sudden ED with his new girlfriend but wakes with firm erections. Most likely cause?", "Psychogenic", ["Vascular", "Neurologic", "Hypogonadism"], "Intact morning erections with sudden onset suggest psychogenic ED.", 0),
        q("A 64-year-old smoker with diabetes, hypertension and leg claudication has gradual ED and no morning erections. Most likely cause?", "Vascular", ["Psychogenic", "Peyronie disease", "Prolactinoma"], "Vascular risk factors and lost nocturnal erections point to vascular ED.", 0),
        q("A 42-year-old has ED, low libido, headaches and bitemporal vision loss. Most likely cause?", "Hormonal from a pituitary tumor", ["Vascular", "Psychogenic", "Venous leak"], "Visual field defects with low libido suggest a pituitary tumor.", 0),
        q("A man started on spironolactone 2 months ago now has ED. Most likely cause?", "Drug induced", ["Psychogenic", "Neurologic", "Peyronie disease"], "Spironolactone is a listed ED drug.", 0),
        q("A 60-year-old with ED, diabetes and smoking, no chest pain. What should happen before prescribing ED therapy?", "Cardiovascular risk stratification and screening", ["Nothing", "Testicular ultrasound", "Karyotype"], "ED predicts CV events, so screen first.", 1),
        q("A 50-year-old says his erection develops but fades quickly; Doppler shows a high end diastolic velocity. Cause?", "Venous leak", ["Arterial insufficiency", "Psychogenic only", "Hypogonadism"], "End diastolic velocity reflects venous leak.", 1)
      ]
    },
    /* ------------------------------------------------------------ 9 */
    {
      id: "09-ed-treatment-and-pde5",
      title: "9. ED treatment plan and PDE-5 inhibitors",
      description: "Recall the MOA, pharmacokinetics, patient education, adverse effects, and contraindications associated with PDE-5 inhibitors.",
      cards: [
        { title: "ED treatment ladder", highYield: true, html:
          "<ol><li><b>Find the cause</b> (meds, comorbidities); <b>treat risk factors</b>: weight loss, activity (gastric bypass in the right patient), <b>CPAP</b>, <b>stop smoking</b>, treat CVD, lipids, HTN, psych</li><li><b>1st line: PDE-5 inhibitors</b> (+ testosterone if low T and no contraindication). About 75% of treated men.</li><li><b>2nd line</b>: vacuum device, penile self-injection (alprostadil), intraurethral alprostadil (MUSE)</li><li><b>3rd line</b>: penile prosthesis or penile revascularization (no venous surgery)</li></ol>" },
        { title: "PDE-5 inhibitors: brand ⇄ generic", highYield: true, html:
          "<table><tr><th>Generic</th><th>Brand</th><th>Use</th><th>Onset / duration</th><th>Notes</th></tr>" +
          "<tr><td><b>Sildenafil</b></td><td><b>Viagra</b></td><td>1 h before; max 1/day</td><td>30 min / 4 h; t½ 3.7 h</td><td><b>Food slows</b>; <b>PDE-6 → blue vision</b></td></tr>" +
          "<tr><td><b>Vardenafil</b></td><td><b>Levitra</b>; <b>Staxyn</b> (dissolves on tongue)</td><td>1 h before; max 1/day</td><td>30-60 min / 4-6 h</td><td>Minimal PDE-6</td></tr>" +
          "<tr><td><b>Tadalafil</b></td><td><b>Cialis</b></td><td>Before sex OR <b>low dose daily</b></td><td>45 min / <b>24-36 h</b>; t½ 18 h</td><td><b>PDE-11 → myalgia</b>; food OK</td></tr>" +
          "<tr><td><b>Avanafil</b></td><td><b>Stendra</b></td><td><b>30 min</b> before</td><td>30-45 min / 4-5 h</td><td>Food OK</td></tr></table>" +
          "<p><b>MOA</b>: nonhydrolyzable cGMP analogs; block PDE-5 from breaking down cGMP → cGMP stays up → erection. Need <b>sexual stimulation</b>.</p>" },
        { title: "PDE-5: side effects, teaching, interactions", highYield: true, html:
          "<ul><li><b>Headache, flushing</b> (vasodilation); <b>hypotension</b> (BP ↓ 8-10 mmHg ~4 h); <b>PDE-6</b> (retina) → blurred vision, <b>cyanopsia</b> (sildenafil); <b>PDE-11</b> (muscle) → <b>myalgia</b> (tadalafil)</li>" +
          "<li>Teach: <b>sexual stimulation needed</b>, try <b>5-8 doses</b> before calling it a failure, avoid excess alcohol, treat DM/HTN/lipids. All roughly equal; sildenafil 63-82% response; effective up to 5 years.</li>" +
          "<li>If response fades: switch PDE-5, higher dose (sildenafil 200 mg), or add alprostadil.</li>" +
          "<li><b>NITRATES = CONTRAINDICATED</b>: hold nitrates <b>24 h</b> after a PDE-5 (<b>48 h after tadalafil</b>); use <b>CCB or beta blocker</b> for angina. Caution with antihypertensives.</li></ul>" }
      ],
      test: [
        q("What is first-line medical therapy for ED?", "PDE-5 inhibitors", ["Penile prosthesis", "Alprostadil injection", "Vacuum device"], "PDE-5 inhibitors are first line.", 0),
        q("Viagra is:", "Sildenafil", ["Tadalafil", "Vardenafil", "Avanafil"], "Viagra = sildenafil.", 1),
        q("Cialis is:", "Tadalafil", ["Sildenafil", "Vardenafil", "Avanafil"], "Cialis = tadalafil.", 1),
        q("Levitra is:", "Vardenafil", ["Avanafil", "Tadalafil", "Sildenafil"], "Levitra = vardenafil.", 1),
        q("Stendra is:", "Avanafil", ["Vardenafil", "Sildenafil", "Tadalafil"], "Stendra = avanafil.", 1),
        q("Staxyn is an orally dissolving form of:", "Vardenafil", ["Sildenafil", "Tadalafil", "Avanafil"], "Staxyn = vardenafil ODT.", 1),
        q("Which PDE-5 inhibitor lasts 24-36 hours?", "Tadalafil (Cialis)", ["Sildenafil (Viagra)", "Vardenafil (Levitra)", "Avanafil (Stendra)"], "Tadalafil has an 18-hour half-life.", 1),
        q("Which PDE-5 inhibitor most causes cyanopsia?", "Sildenafil (Viagra)", ["Tadalafil (Cialis)", "Avanafil (Stendra)", "Vardenafil (Levitra)"], "Sildenafil inhibits retinal PDE-6.", 2),
        q("Which PDE-5 inhibitor most causes myalgia?", "Tadalafil (Cialis)", ["Sildenafil (Viagra)", "Vardenafil (Levitra)", "Avanafil (Stendra)"], "Tadalafil inhibits PDE-11.", 2),
        q("How long are nitrates held after tadalafil?", "48 hours", ["24 hours", "4 hours", "1 week"], "Tadalafil requires a 48-hour hold.", 2),
        q("How long are nitrates held after sildenafil?", "24 hours", ["48 hours", "2 hours", "1 week"], "Hold nitrates 24 hours after most PDE-5s.", 2),
        q("How do PDE-5 inhibitors work?", "They prevent breakdown of cGMP", ["They increase cAMP", "They release nitric oxide", "They raise testosterone"], "They block PDE-5 from degrading cGMP.", 1),
        q("How many doses should be tried before calling a PDE-5 a failure?", "5-8", ["1", "2", "20"], "Try 5-8 doses.", 2),
        q("Which PDE-5 inhibitor is taken 30 minutes before sex?", "Avanafil (Stendra)", ["Sildenafil (Viagra)", "Vardenafil (Levitra)", "Tadalafil daily"], "Avanafil is taken 30 minutes before.", 1),
        q("Which angina drugs are preferred in men using PDE-5 inhibitors?", "Calcium channel blockers or beta blockers", ["Nitroglycerin", "Isosorbide mononitrate", "Ranolazine only"], "CCBs or beta blockers avoid the nitrate interaction.", 2)
      ],
      apply: [
        q("A man with stable angina uses sublingual nitroglycerin as needed and asks for Viagra. What do you say?", "PDE-5 inhibitors are contraindicated with nitrates", ["Fine, just separate them by 1 hour", "Fine at a low dose", "Fine if he takes it with food"], "Nitrates plus PDE-5 inhibitors cause dangerous hypotension.", 2),
        q("A man took Cialis 30 hours ago and now has chest pain. Can he get nitroglycerin?", "No, wait until 48 hours after tadalafil", ["Yes, 24 hours have passed", "Yes, any time", "Only if he is hypertensive"], "Tadalafil requires a 48-hour nitrate hold.", 2),
        q("A man says Viagra does not work; he takes it right after a big dinner. What do you advise?", "Take it before eating because food slows absorption", ["Double the dose with dinner", "Stop PDE-5 inhibitors", "Take it with grapefruit juice"], "Food decreases the rate of sildenafil absorption.", 1),
        q("A man wants an ED drug that lets him be spontaneous all weekend. Best choice?", "Tadalafil (Cialis)", ["Sildenafil (Viagra)", "Avanafil (Stendra)", "Vardenafil (Levitra)"], "Tadalafil lasts 24-36 hours or can be taken daily.", 1),
        q("A pilot on sildenafil complains of blue-tinged vision. Why?", "PDE-6 inhibition in the retina", ["PDE-11 inhibition", "Hypertension", "Nitrate interaction"], "Sildenafil inhibits retinal PDE-6.", 2),
        q("An obese smoker with untreated OSA and new ED, normal cardiac screen. Best first plan?", "Weight loss, smoking cessation, CPAP and a PDE-5 inhibitor", ["Penile prosthesis", "Alprostadil injection first", "Penile revascularization"], "Treat risk factors and start first-line PDE-5 therapy.", 0),
        q("A man tried sildenafil once without foreplay and says it failed. What next?", "Teach that stimulation is needed and try 5-8 doses", ["Move to a prosthesis", "Switch to nitrates", "Diagnose psychogenic ED"], "PDE-5s need stimulation and several tries.", 2)
      ]
    },
    /* ------------------------------------------------------------ 10 */
    {
      id: "10-other-ed-treatments",
      title: "10. Vacuum device, alprostadil, prostheses and revascularization",
      description: "Recall the other treatment options for erectile dysfunction including vacuum erection devices, alprostadil, penile prothesis, and penile revascularization. Identify the appropriate times for those treatments, as well as the advantages, and disadvantages to each.",
      cards: [
        { title: "Vacuum erection device", html:
          "<ul><li>Pump → negative pressure → blood into the corpora; <b>constriction band</b> keeps it in</li><li>Onset <b>3-20 min</b>; can combine with intraurethral alprostadil</li><li>Best in <b>stable relationships</b>; band pain/injury; penis can turn blue (battery pumps help)</li><li><b>Caution: sickle cell, anticoagulants</b></li></ul>" },
        { title: "Alprostadil: brand ⇄ route", highYield: true, html:
          "<p><b>Alprostadil = PGE1</b> → adenylyl cyclase → <b>↑ cAMP</b> → ↓ Ca → erection. <b>No nitric oxide needed</b> → works after <b>radical prostatectomy or in DM</b>.</p>" +
          "<table><tr><th></th><th>Intracavernosal</th><th>Intraurethral</th></tr>" +
          "<tr><th>Brand</th><td><b>Caverject, Edex</b></td><td><b>MUSE</b></td></tr>" +
          "<tr><th>How</th><td>0.5-inch 27-30 g needle, right angle into a <b>lateral</b> side of the <b>proximal third</b>; alternate sites; press 5 min. Max <b>1/day, 3/week</b></td><td><b>Void first</b>; 0.5-inch applicator into the urethra; 5-10 min before sex; max <b>2/day</b></td></tr>" +
          "<tr><th>Works</th><td><b>70-90%</b>, most effective drug therapy; 90% of sildenafil failures improved</td><td><b>43-65%</b></td></tr>" +
          "<tr><th>AEs</th><td><b>Penile pain</b> 10-44%, fibrosis/plaques 2-12%, <b>priapism</b>, bruising; 30-50% quit in a year</td><td><b>Urethral pain</b> 24-32%, <b>stricture</b>, trouble voiding</td></tr></table>" },
        { title: "Prostheses and revascularization", highYield: true, html:
          "<table><tr><th>Penile prosthesis</th><td>Most invasive; after failed oral/injectable; skilled urologist; also with curvature at reconstruction. <b>&gt;90% satisfaction (highest)</b>. Worst complication: <b>infection</b> (3%; 10% in DM, cord injury, prior implant); mechanical failure, scar; antimicrobial coating.</td></tr>" +
          "<tr><th>Malleable</th><td>2 bendable rods; rarely break; <b>always semi-erect</b>; destroys natural mechanism; &lt;10% of implants</td></tr>" +
          "<tr><th>Inflatable 2-piece</th><td>Cylinders + scrotal pump; fuller at rest; OK after <b>prior pelvic/inguinal surgery</b>; up to 96% success, &lt;5% failure at 5 y</td></tr>" +
          "<tr><th>Inflatable 3-piece</th><td>Cylinders + scrotal pump + <b>abdominal reservoir</b>; many options; <b>autoinflation</b> risk</td></tr>" +
          "<tr><th>Revascularization</th><td>Only <b>young, nonsmoking, healthy</b> men with <b>recent focal arterial</b> ED (6-7% qualify; 50-65% success); <b>inferior epigastric → dorsal penile artery</b>; usually avoided</td></tr></table>" }
      ],
      test: [
        q("Caverject and Edex are given by which route?", "Intracavernosal injection", ["Intraurethral pellet", "Oral tablet", "Nasal spray"], "Both are intracavernosal alprostadil.", 1),
        q("MUSE is alprostadil given by which route?", "Intraurethral", ["Intracavernosal", "Oral", "Transdermal"], "MUSE is the urethral system.", 1),
        q("Alprostadil is:", "Prostaglandin E1", ["A PDE-5 inhibitor", "A nitrate", "A testosterone ester"], "Alprostadil is PGE1.", 1),
        q("What is the most effective pharmacotherapy for ED?", "Intracavernosal alprostadil", ["Sildenafil", "Intraurethral alprostadil", "Testosterone"], "It is 70-90% effective.", 1),
        q("Which ED treatment has the highest satisfaction?", "Penile prosthesis", ["Vacuum device", "Sildenafil", "MUSE"], "Prostheses have over 90% satisfaction.", 2),
        q("The most serious complication of a penile prosthesis is:", "Infection", ["Priapism", "Cyanopsia", "Urethral stricture"], "Infection is the most serious.", 2),
        q("Which prosthesis can autoinflate?", "Three-piece inflatable", ["Two-piece inflatable", "Malleable", "None"], "Pressure on the abdominal reservoir can inflate it.", 2),
        q("Vacuum devices need caution in which patients?", "Sickle cell disease or anticoagulation", ["Hypertension", "Hypothyroidism", "Asthma"], "Those are listed precautions.", 0),
        q("Which intraurethral alprostadil adverse effect is notable?", "Urethral stricture", ["Peyronie plaque only", "Cyanopsia", "Myalgia"], "Urethral pain and stricture occur.", 1),
        q("The main cosmetic drawback of a malleable prosthesis is:", "Always semi-erect", ["Musk odor", "Autoinflation", "Blue discoloration"], "Malleable rods keep the penis semi-erect.", 2)
      ],
      apply: [
        q("After radical prostatectomy a man fails PDE-5 inhibitors. Which drug may still work?", "Alprostadil (Caverject, Edex or MUSE)", ["A higher dose of sildenafil only", "Testosterone undecanoate", "Paroxetine"], "Alprostadil does not need nitric oxide.", 1),
        q("A man on apixaban for AF wants a non-drug ED option. What caution applies to a vacuum device?", "Use caution because he is anticoagulated", ["It is perfectly safe", "It interacts with apixaban metabolism", "It is contraindicated in AF"], "Anticoagulation is a VED precaution.", 0),
        q("A man injects Caverject and has an erection for 5 hours. What is it?", "Priapism", ["Normal response", "Venous leak", "Peyronie disease"], "Priapism is an adverse effect of intracavernosal alprostadil.", 1),
        q("A man fails pills and injections, had prior pelvic surgery that prevents a reservoir, and wants a natural look at rest with easy deflation. Which implant?", "Two-piece inflatable", ["Three-piece inflatable", "Malleable", "Revascularization"], "The two-piece needs no separate reservoir.", 2),
        q("A 25-year-old nonsmoker developed ED after a pelvic straddle injury with a focal arterial blockage. Which surgery may suit him?", "Penile revascularization", ["Penile prosthesis first", "Venous ligation", "Vasectomy"], "Young healthy nonsmokers with focal arterial occlusion are candidates.", 2),
        q("A man using MUSE says it burns and he now has trouble voiding. Why?", "Intraurethral alprostadil causes urethral pain and stricture", ["Nitrate interaction", "PDE-6 inhibition", "Prosthesis infection"], "Urethral pain and stricture are intraurethral side effects.", 1),
        q("A diabetic man wants a penile prosthesis. What specific risk should you discuss?", "Higher infection risk (about 10%)", ["Cyanopsia", "Priapism", "Autoinflation in all implants"], "Infection rises to 10% in diabetes.", 2)
      ]
    }
  ];
})();
