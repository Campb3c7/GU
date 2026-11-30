/* Men's Health & Pharmacology (Palmer), slide by slide. Slide text: data/slide-text-mens-health-pharm.js (generated).
   Pictures: images/mens-slides/ (slide 63 is a personal photo and is blanked). Anything not on the slides is marked
   "(standard teaching)". Brand AND generic names are given for every drug (Anna must know both).
   Question ids "mens-health-pharm|s<slide>|<i>", "mens-health-pharm|<lo>|r|<i>": only append. */
(function () {
  "use strict";
  var S = SlideStudy.S, Q = SlideStudy.Q;

  SlideStudy.lecture({
    id: "mens-health-pharm",
    title: "Men's Health & Pharmacology",
    short: "Men's Health",
    by: "Palmer",
    img: "images/mens-slides/slide-{nnn}.webp",
    los: [
      /* ---------------------------------------------------------------- A */
      {
        id: "lo1", label: "LO 1", title: "Hypogonadism: what it is, primary versus secondary",
        objective: "Identify the background, pathophysiology, risk factors, clinical features, and symptoms of hypogonadism and how to differentiate between prepubertal and post-puberty onset.",
        slides: [
          S(1, "Title: Men's Health with Pharm", {
            why: "<p>Two halves: <b>hypogonadism</b> (low testosterone and/or sperm: causes, labs, testosterone products, follow-up) and <b>male sexual dysfunction</b> (libido, ejaculation, ED and its drugs and devices). Learn every drug by <b>brand AND generic</b>.</p>"
          }),
          S(2, "Section: Hypogonadism", {
            why: "<p>Section divider. Think of the hypothalamic-pituitary-testis axis as a chain: GnRH → LH/FSH → testis. Where the chain breaks decides primary versus secondary.</p>"
          }),
          S(3, "Hypogonadism background: the two testicular functions", {
            why: "<p>The testis has two jobs: <b>sperm</b> (seminiferous tubules, driven by FSH) and <b>testosterone</b> (Leydig cells, driven by LH) (standard teaching for the cell types). Hypogonadism is a drop in <b>one or both</b>.</p>",
            q: [
              Q("Male hypogonadism is a decrease in which testicular functions?", "Sperm production and/or testosterone production", ["Only sperm production", "Only estrogen production", "Only LH secretion"], "It is a fall in one or both major testicular functions: sperm and testosterone."),
              Q("Which cells make testosterone in the testis?", "Leydig cells", ["Sertoli cells", "Gonadotroph cells", "Spermatogonia"], "LH drives the Leydig cells to make testosterone (standard teaching).")
            ]
          }),
          S(4, "Primary = testis disease; secondary = hypothalamus or pituitary", {
            pic: "<ul><li>UpToDate diagram of the hypothalamic-pituitary-testicular axis: GnRH from the hypothalamus stimulates pituitary gonadotroph cells to release LH and FSH; LH stimulates Leydig cells to make testosterone; FSH acts on Sertoli cells for spermatogenesis; testosterone feeds back negatively on the hypothalamus and pituitary; inhibin B from Sertoli cells inhibits FSH</li></ul>",
            why: "<p><b>Primary</b> = the testis itself is broken. <b>Secondary</b> = the testis is fine but the <b>hypothalamus or pituitary</b> isn't telling it to work. Testosterone normally feeds back to turn LH and FSH down, and inhibin B turns FSH down.</p>",
            q: [
              Q("Secondary hypogonadism comes from disease of which organs?", "The hypothalamus or pituitary", ["The testes", "The adrenal glands", "The prostate"], "Secondary means the hypothalamus or pituitary fails to drive the testes."),
              Q("Primary hypogonadism comes from disease of which organ?", "The testes", ["The pituitary", "The hypothalamus", "The thyroid"], "Primary hypogonadism is disease of the testes themselves."),
              Q("On the axis diagram, which hormone from the Sertoli cells inhibits FSH?", "Inhibin B", ["Testosterone", "GnRH", "Prolactin"], "Inhibin B from Sertoli cells feeds back to inhibit FSH.")
            ]
          }),
          S(5, "Telling primary from secondary: LH and FSH", {
            why: "<p>Low testosterone (or sperm) in both. The <b>LH/FSH</b> tells you where the problem is. <b>Primary: LH/FSH HIGH</b> (the pituitary is shouting at a testis that can't answer). <b>Secondary: LH/FSH normal or LOW</b> (the pituitary isn't shouting). Memory: <b>Primary = Pituitary pushing (high)</b>.</p>",
            q: [
              Q("Low testosterone with HIGH LH and FSH means:", "Primary hypogonadism", ["Secondary hypogonadism", "Normal function", "Hyperprolactinemia only"], "High LH/FSH with low testosterone means the testis itself is failing."),
              Q("Low testosterone with normal or LOW LH and FSH means:", "Secondary hypogonadism", ["Primary hypogonadism", "Klinefelter syndrome", "Testicular torsion"], "Normal or low gonadotropins with low testosterone point to the hypothalamus or pituitary."),
              Q("Which labs make the distinction between primary and secondary hypogonadism?", "LH and FSH", ["PSA and hematocrit", "TSH and free T4", "Estradiol and prolactin only"], "Measuring LH and FSH separates primary from secondary.")
            ]
          }),
          S(6, "Picture: normal, primary failure, secondary failure", {
            pic: "<ul><li>Normal: hypothalamus GnRH → pituitary → LH, FSH → normal gonads, normal gonadotropins</li><li>1° failure: small gonads, big LH and FSH arrows → gonadotropins HYPER ↑</li><li>2° failure: hypothalamus or pituitary crossed out → small LH and FSH → small gonads → gonadotropins HYPO ↓</li></ul>",
            html: "<ul><li><b>Speaker notes:</b> secondary hypogonadism can come from:</li><li>Disease or suppression of the hypothalamus, which impairs GnRH secretion</li><li>Disease of the pituitary stalk, which interferes with the ability of GnRH to reach the pituitary</li><li>Disease or suppression of the pituitary, which directly diminishes LH and FSH secretion</li></ul>",
            why: "<p>The picture is the whole lab rule: primary = small testes with <b>big</b> LH/FSH arrows (hypergonadotropic); secondary = crossed-out hypothalamus or pituitary with <b>small</b> arrows (hypogonadotropic). Three places secondary can break: hypothalamus, pituitary stalk, pituitary.</p>",
            q: [
              Q("Primary hypogonadism is also called:", "Hypergonadotropic hypogonadism", ["Hypogonadotropic hypogonadism", "Eugonadal hypogonadism", "Central hypogonadism"], "In primary failure gonadotropins are high, so it is hypergonadotropic."),
              Q("Which is NOT one of the three sites of secondary hypogonadism in the notes?", "The seminiferous tubules", ["The hypothalamus", "The pituitary stalk", "The pituitary"], "Seminiferous tubules are in the testis, which would be primary.")
            ]
          })
        ],
        review: [
          Q("A man's testosterone is low and his LH is 22 mIU/mL (high). Where is the problem?", "In the testes (primary)", ["In the pituitary (secondary)", "In the hypothalamus (secondary)", "Nowhere; this is normal"], "High LH with low testosterone means the testis cannot respond."),
          Q("A man's testosterone is low and his LH and FSH are low-normal. Where is the problem?", "Hypothalamus or pituitary (secondary)", ["Testes (primary)", "Prostate", "Adrenal"], "Low or normal gonadotropins with low testosterone mean the brain is not driving the testes."),
          Q("Why are LH and FSH high in primary hypogonadism?", "Low testosterone removes negative feedback, so the pituitary keeps releasing them", ["The testes secrete LH", "A pituitary tumor always coexists", "High estrogen stimulates them"], "Without testosterone feedback the pituitary pushes harder (standard teaching).")
        ]
      },
      /* ---------------------------------------------------------------- B */
      {
        id: "lo2", label: "LO 2-3", title: "Causes of primary and secondary hypogonadism",
        objective: "Recognize the acquired disease etiologies of primary hypogonadism, and the bolded congenital abnormalities that cause primary hypogonadism. Recall the most common congenital cause of secondary hypogonadism and recognize the acquired diseases that can cause secondary hypogonadism.",
        slides: [
          S(7, "Primary hypogonadism etiologies", {
            why: "<p><b>Bolded congenital causes (know these): Klinefelter (XXY), Turner/other chromosomal, cryptorchidism, varicocele.</b> Acquired: anything that injures the testis: <b>mumps orchitis, HIV</b>, radiation, drugs (<b>glucocorticoids, ketoconazole</b>, chemo), toxins, trauma, orchiectomy, <b>torsion</b>, autoimmune, chronic disease (<b>cirrhosis, CKD</b>, HIV), malnutrition.</p>",
            q: [
              Q("Which is a BOLDED congenital cause of primary hypogonadism?", "Klinefelter syndrome (XXY)", ["Kallmann syndrome", "Prader-Willi syndrome", "Constitutional delay of growth and puberty"], "Klinefelter is a bolded congenital cause of primary hypogonadism; the others are secondary."),
              Q("Which infection is a classic acquired cause of primary hypogonadism?", "Mumps orchitis", ["Strep pharyngitis", "Hepatitis A", "Influenza"], "Mumps orchitis damages the testis directly."),
              Q("Which drug on the slide can cause primary hypogonadism?", "Ketoconazole", ["Metformin", "Lisinopril", "Amoxicillin"], "Ketoconazole (with glucocorticoids and some chemo) is listed as a drug cause."),
              Q("Which pair are both bolded congenital causes of primary hypogonadism?", "Cryptorchidism and varicocele", ["Hemochromatosis and pituitary adenoma", "Kallmann syndrome and craniopharyngioma", "Opioids and anabolic steroids"], "Cryptorchidism and varicocele are bolded on the primary list.")
            ]
          }),
          S(8, "Picture: causes of primary hypogonadism (UpToDate)", {
            pic: "<ul><li><b>Congenital:</b> Klinefelter syndrome; other chromosomal abnormalities; mutation in the FSH and LH receptor genes; cryptorchidism; disorders of androgen synthesis; myotonic dystrophy</li><li><b>Acquired:</b> infections, especially mumps; radiation; alkylating agents; suramin; ketoconazole; environmental toxins; trauma; testicular torsion; autoimmune damage; chronic systemic illnesses (hepatic cirrhosis, chronic renal failure, AIDS); idiopathic</li></ul>",
            why: "<p>The full table adds myotonic dystrophy, androgen-synthesis defects, alkylating agents and suramin. The common thread: <b>the testis itself</b> is damaged, so LH/FSH rise.</p>",
            q: [
              Q("Which chronic illnesses on the table cause primary hypogonadism?", "Hepatic cirrhosis, chronic renal failure and AIDS", ["Asthma, eczema and allergic rhinitis", "Hypertension and hyperlipidemia", "Migraine and epilepsy"], "The table lists cirrhosis, chronic renal failure and AIDS."),
              Q("Which class of chemotherapy is listed as an acquired cause of primary hypogonadism?", "Alkylating agents", ["Monoclonal antibodies", "Taxanes only", "Aromatase inhibitors"], "Alkylating agents damage the testis.")
            ]
          }),
          S(9, "Secondary hypogonadism: congenital causes", {
            why: "<p>Congenital secondary causes are <b>rare</b>. The <b>most common (MCC)</b> is <b>constitutional delay of growth and puberty (CDGP)</b>, a late bloomer. <b>Isolated GnRH deficiency</b> is a diagnosis of exclusion (with anosmia = <b>Kallmann syndrome</b>, from the next slide's table).</p>",
            q: [
              Q("What is the most common congenital cause of secondary hypogonadism?", "Constitutional delay of growth and puberty", ["Klinefelter syndrome", "Kallmann syndrome", "Prader-Willi syndrome"], "The slide marks CDGP as the most common cause."),
              Q("Isolated GnRH deficiency is described on the slide as:", "A diagnosis of exclusion", ["The most common cause", "A primary testicular cause", "Always acquired"], "The slide calls isolated GnRH deficiency a diagnosis of exclusion."),
              Q("How common are congenital causes of secondary hypogonadism?", "Rare", ["The most common cause of all hypogonadism", "About half of cases", "Seen in all older men"], "The slide says congenital secondary causes are rare.")
            ]
          }),
          S(10, "Picture: causes of secondary (hypogonadotropic) hypogonadism", {
            pic: "<ul><li><b>Acquired:</b> tumors (benign tumors and cysts; craniopharyngiomas; germinomas, meningiomas, gliomas, astrocytomas; metastatic tumors of breast, lung, prostate); \"functional\" gonadotropin deficiency (chronic systemic disease, acute illness, malnutrition, hypothyroidism, hyperprolactinemia, diabetes mellitus, Cushing's disease, anorexia nervosa, bulimia, post-androgen abuse, drugs: marijuana, opioids, anabolic steroids, glucocorticoids); infiltrative diseases (hemochromatosis, granulomatous diseases, histiocytosis); head trauma; pituitary apoplexy</li><li><b>Congenital:</b> isolated GnRH deficiency (without anosmia; Kallmann syndrome; with adrenal hypoplasia congenita); GnRH deficiency with intellectual disability/obesity (Laurence-Moon-Biedl syndrome, Prader-Willi syndrome); idiopathic multiple anterior pituitary hormone deficiencies; congenital malformations with craniofacial anomalies</li></ul>",
            why: "<p>Acquired secondary causes hit the brain side: <b>tumors</b> (pituitary, craniopharyngioma, mets), <b>functional</b> suppression (illness, malnutrition, <b>hyperprolactinemia</b>, hypothyroidism, DM, Cushing, eating disorders, <b>opioids, anabolic steroids, glucocorticoids, marijuana</b>), <b>infiltration</b> (<b>hemochromatosis</b>, granulomas), head trauma, apoplexy. Kallmann = GnRH deficiency + <b>anosmia</b>.</p>",
            q: [
              Q("Which drug class on the table causes secondary hypogonadism?", "Opioids", ["Loop diuretics", "Statins", "Proton pump inhibitors"], "Opioids suppress gonadotropins and cause secondary hypogonadism."),
              Q("Which infiltrative disease causes secondary hypogonadism?", "Hemochromatosis", ["Mumps", "Klinefelter syndrome", "Varicocele"], "Iron deposits in the pituitary in hemochromatosis."),
              Q("A man stops using anabolic steroids and now has low testosterone with low LH. Which cause is this?", "Post-androgen abuse (secondary)", ["Mumps orchitis (primary)", "Klinefelter syndrome (primary)", "Varicocele (primary)"], "Post-androgen abuse suppresses the pituitary and is on the secondary list."),
              Q("GnRH deficiency with anosmia is:", "Kallmann syndrome", ["Klinefelter syndrome", "Turner syndrome", "Prader-Willi syndrome"], "Kallmann syndrome is isolated GnRH deficiency with anosmia.")
            ]
          })
        ],
        review: [
          Q("A tall man with small firm testes, gynecomastia and high LH/FSH. Which congenital cause fits?", "Klinefelter syndrome (XXY)", ["Kallmann syndrome", "CDGP", "Pituitary adenoma"], "Klinefelter is the bolded congenital primary cause with high gonadotropins."),
          Q("A man on chronic high-dose opioids has low testosterone and low LH. How do you classify it?", "Secondary hypogonadism from drug suppression", ["Primary from testicular injury", "Normal aging", "Klinefelter syndrome"], "Opioids suppress the hypothalamus and pituitary, so gonadotropins are low."),
          Q("A 15-year-old boy has delayed puberty, short stature like his father had, and low LH. What is the most common congenital secondary cause?", "Constitutional delay of growth and puberty", ["Klinefelter syndrome", "Varicocele", "Mumps orchitis"], "CDGP is the most common congenital cause of secondary hypogonadism."),
          Q("Which is a cause of PRIMARY, not secondary, hypogonadism?", "Testicular torsion", ["Hyperprolactinemia", "Pituitary apoplexy", "Hemochromatosis"], "Torsion injures the testis itself.")
        ]
      },
      /* ---------------------------------------------------------------- C */
      {
        id: "lo1b", label: "LO 1", title: "Risk factors, symptoms and prepubertal versus adult onset",
        objective: "Identify the background, pathophysiology, risk factors, clinical features, and symptoms of hypogonadism and how to differentiate between prepubertal and post-puberty onset.",
        slides: [
          S(11, "Hypogonadism risk factors", {
            why: "<p>Risk factors: <b>obesity and type 2 DM</b>, medications that affect testosterone, stress, undescended testes, testicular harm (trauma, infection, radiation, tumors of testes, pituitary or hypothalamus; chemo), chronic infection or inflammation.</p>",
            q: [
              Q("Which metabolic conditions are listed as hypogonadism risk factors?", "Obesity and type 2 diabetes", ["Hypothyroidism and gout", "Hypertension and asthma", "Anemia and osteoarthritis"], "The slide lists obesity and type 2 DM first."),
              Q("Which is a risk factor for hypogonadism on the slide?", "Undescended testicles", ["Regular exercise", "High-protein diet", "Circumcision"], "Undescended testicles are a listed risk factor.")
            ]
          }),
          S(12, "Symptoms: prepubertal versus adult", {
            why: "<p><b>Young/prepubertal</b>: looks <b>younger than his age</b>, fatigue, low muscle despite hard workouts, low energy. <b>Adults</b>: <b>low libido, ED</b>, depressed mood, less muscle, hair loss, testicular concerns, <b>gynecomastia</b>. <b>Hot flashes</b> only when hypogonadism is <b>severe and the fall is rapid</b>.</p>",
            q: [
              Q("When do hot flashes occur in male hypogonadism?", "Only when it is severe and testosterone falls rapidly", ["In every case", "Only in prepubertal boys", "Only with secondary hypogonadism"], "Hot flashes happen only with severe, rapid-onset deficiency."),
              Q("A prepubertal or young adult with hypogonadism typically appears:", "Younger than his chronologic age", ["Older than his age", "Taller with more muscle", "With early balding"], "Prepubertal onset makes him look younger than his age."),
              Q("Which symptom is typical of adult-onset hypogonadism?", "Decreased libido and ED", ["Failure of the voice to deepen", "Eunuchoid proportions", "Small phallus"], "Adults present with low libido, ED, low mood, less muscle and hair loss.")
            ]
          }),
          S(13, "Specific versus nonspecific symptoms", {
            why: "<p><b>More specific</b> for androgen deficiency: <b>low libido, fewer morning erections, loss of body hair, low bone density, gynecomastia, small testes</b>. <b>Less specific</b>: fatigue, depression, anemia, weak muscles, more fat (lots of other causes).</p>",
            q: [
              Q("Which symptom is MORE specific for androgen deficiency?", "Decreased morning erections", ["Fatigue", "Depression", "Increased fat mass"], "Low libido, fewer morning erections, body hair loss, low BMD, gynecomastia and small testes are more specific."),
              Q("Which finding is listed as LESS specific for androgen deficiency?", "Anemia", ["Small testes", "Gynecomastia", "Loss of body hair"], "Fatigue, depression, anemia, weak muscles and increased fat are less specific.")
            ]
          }),
          S(14, "Clinical features depend on age, severity and which function", {
            pic: "<ul><li>UpToDate table: signs and symptoms of adult male hypogonadism by prepubertal versus postpubertal onset and primary versus secondary</li><li>Low energy and low libido: + in all four groups</li><li>Small testes: + in prepubertal primary and secondary and postpubertal primary; ± in postpubertal secondary</li><li>Small phallus, eunuchoid proportions: + only with prepubertal onset; − with postpubertal onset</li><li>Decreased body/facial hair: + prepubertal; ± postpubertal</li><li>Gynecomastia: + prepubertal primary, ± prepubertal secondary, + postpubertal primary, − postpubertal secondary</li></ul>",
            why: "<p>Three things set the picture: <b>age at onset</b>, <b>how severe</b>, and <b>sperm, testosterone or both</b>. Rule from the table: <b>small phallus and eunuchoid proportions only happen if it started before puberty</b>; gynecomastia is a <b>primary</b> clue.</p>",
            q: [
              Q("Which findings on the table occur only with PREPUBERTAL onset?", "Small phallus and eunuchoid proportions", ["Low energy and low libido", "Small testes", "Gynecomastia"], "A small phallus and eunuchoid proportions need onset before puberty."),
              Q("Clinical features of male hypogonadism depend on which three factors?", "Age of onset, severity, and whether one or both testicular functions are reduced", ["Height, weight and race", "PSA, hematocrit and BMI", "Diet, exercise and sleep"], "The slide names age of onset, severity and which functions are affected.")
            ]
          }),
          S(15, "Prepubertal onset: failure of puberty", {
            pic: "<ul><li>Tanner stages I-V of male genital development, with orchidometer testicular volumes (3, 4, 10, 16, 25 mL) and lengths</li></ul>",
            why: "<p>Deficiency starting in the first decade → <b>failure to start or finish puberty</b>. These boys are usually brought in by <b>parents</b> or found on screening exams. Tanner staging tracks it.</p>",
            q: [
              Q("Testosterone deficiency starting in the first decade of life results in:", "Failure to undergo or complete puberty", ["Gynecomastia only", "Infertility only in adulthood", "Normal puberty with later ED"], "Prepubertal onset means puberty fails or is incomplete."),
              Q("How are boys with prepubertal hypogonadism usually identified?", "Parents bring them in or it is found on screening exams", ["They present with ED", "They present with infertility", "They present with hot flashes"], "The slide says parents bring them in or screening finds it.")
            ]
          }),
          S(16, "Adult onset: what changes and how fast", {
            pic: "<ul><li>Cartoon: man with optimal testosterone (sharper mind, confident, muscle, healthy libido, strong bones, energy) versus man with deficient testosterone (constant fatigue, depressed, increased fat tissue, increased risk of ED and low libido, osteoporosis, Alzheimer's)</li></ul>",
            why: "<p>After puberty: <b>energy and libido fall within days to weeks</b>, but <b>pubic hair, muscle mass and bone density take years</b> to drop (faster if profound). Adults may also present with <b>infertility</b>.</p>",
            q: [
              Q("In adult-onset hypogonadism, which symptoms appear within days to weeks?", "Decreased energy and libido", ["Loss of pubic hair", "Loss of bone density", "Loss of muscle mass"], "Energy and libido drop fast; hair, muscle and bone take years."),
              Q("How long does it usually take for pubic hair, muscle mass and bone density to drop significantly in adult-onset hypogonadism?", "Several years", ["Days", "One month", "They never change"], "The slide says several years unless the deficiency is profound."),
              Q("Besides sexual symptoms, adults with hypogonadism may present with:", "Infertility", ["Failure of the voice to deepen", "Eunuchoid proportions", "Small phallus"], "Adults may present with infertility.")
            ]
          }),
          S(17, "Physical findings: before versus after puberty", {
            why: "<p>First ask: normal genitalia and sex characteristics? <b>Before puberty</b>: small penis and testes, no secondary sex traits, gynecomastia, <b>eunuchoid proportions</b>, <b>voice doesn't deepen</b>. <b>After puberty</b>: traits regress: hair loss, less muscle, <b>soft atrophic testes</b>, but the <b>phallus does not shrink</b>. <b>Gynecomastia is more likely in primary</b> (high LH/FSH push testicular aromatase → more estradiol).</p>",
            q: [
              Q("In post-pubertal hypogonadism, what happens to the size of the phallus?", "It does not decrease in size", ["It shrinks markedly", "It grows", "It becomes curved"], "After puberty the phallus doesn't decrease in size."),
              Q("Gynecomastia is more likely in which type of hypogonadism?", "Primary", ["Secondary", "Equally likely in both", "Neither"], "High FSH/LH in primary increase testicular aromatase and estradiol."),
              Q("Why does primary hypogonadism cause gynecomastia?", "High FSH and LH stimulate testicular aromatase, raising estradiol relative to testosterone", ["Low prolactin", "High cortisol", "Low estradiol"], "Supranormal FSH/LH boost testicular aromatase and estradiol secretion."),
              Q("Which finding points to onset BEFORE puberty?", "Failure of the voice to deepen", ["Soft atrophic testes in a man with a normal penis", "Recent hair loss", "Recent decrease in libido"], "A voice that never deepened means puberty was never completed.")
            ]
          }),
          S(18, "Pictures: bearded adult man and a young-looking man", {
            pic: "<ul><li>Two photos: an adult man with full beard (normal androgenization) and a young man flexing a thin arm (undervirilized, looks younger than his age)</li></ul>",
            why: "<p>Compare the full beard (normal androgen effect) with the boyish, thin-armed young man: prepubertal deficiency leaves a man looking younger than his age with little muscle despite exercise.</p>",
            q: [
              Q("A 20-year-old looks 14, has little facial hair and thin arms despite lifting weights. When did his deficiency most likely start?", "Before puberty", ["After age 40", "After puberty", "In the last month"], "Looking younger with low muscle despite exercise fits prepubertal onset.")
            ]
          }),
          S(19, "Picture: benefits of optimal testosterone", {
            pic: "<ul><li>Low testosterone: depressed, constant fatigue, increased risk of Alzheimer's disease, increased fat tissue, increased risk of ED and low libido, increased risk of osteoporosis</li><li>Optimal testosterone: sharper mind, confidence, happy, increased muscle mass, healthy heart, strong erections and healthy libido, strong bones, plenty of energy</li></ul>",
            why: "<p>The cartoon summarizes what testosterone does across the body: mood, energy, muscle, fat, bone, erections and libido. That's why deficiency causes so many vague symptoms.</p>",
            q: [
              Q("On the low testosterone cartoon, which bone risk is shown?", "Osteoporosis", ["Osteomyelitis", "Gout", "Paget disease"], "Low testosterone increases the risk of osteoporosis.")
            ]
          }),
          S(20, "Eunuchoid proportions", {
            why: "<p>Eunuchoid = deficiency <b>before puberty</b>, at any adult age. <b>Lower segment (floor to pubis) > upper segment (pubis to crown) by more than 2 cm</b>, and <b>arm span > height by more than 5 cm</b>. Why: no testosterone (and estradiol) means <b>epiphyses don't close</b>, so growth hormone keeps lengthening long bones. It <b>persists even after treatment</b>.</p>",
            q: [
              Q("Eunuchoid proportions mean the arm span exceeds height by more than:", "5 cm", ["1 cm", "2 cm", "10 cm"], "Arm span more than 5 cm longer than height defines eunuchoid proportions."),
              Q("Eunuchoid proportions mean the lower body segment exceeds the upper segment by more than:", "2 cm", ["5 cm", "10 cm", "0.5 cm"], "Lower segment more than 2 cm longer than upper segment."),
              Q("Why do eunuchoid proportions develop?", "Without testosterone and estradiol the epiphyses close late, so growth hormone keeps lengthening long bones", ["Excess testosterone speeds bone growth", "Growth hormone deficiency", "Excess cortisol"], "Delayed epiphyseal closure lets the long bones keep growing."),
              Q("What happens to eunuchoid proportions after testosterone treatment?", "They persist", ["They fully reverse", "They reverse within a month", "They worsen"], "The slide says the relationship persists even after treatment.")
            ]
          }),
          S(21, "Picture: eunuchoidism and Kallmann syndrome", {
            pic: "<ul><li>Skeleton drawing: normal versus Kallmann syndrome, with longer humerus and femur</li><li>Normal: average height, arm span equal to height; Kallmann syndrome: above-average height, arm span greater than height</li><li>Photo of an undervirilized adolescent (eyes covered)</li></ul>",
            why: "<p>Kallmann syndrome (GnRH deficiency from birth) is the textbook eunuchoid patient: long arms and legs, span greater than height, little virilization.</p>",
            q: [
              Q("In the Kallmann syndrome drawing, how does arm span compare with height?", "Arm span is greater than height", ["Arm span equals height", "Arm span is less than height", "Height is greater by 10 cm"], "Eunuchoid proportions give a span greater than height.")
            ]
          }),
          S(22, "A normal adult exam doesn't rule it out", {
            why: "<p>In adults, body hair and muscle can take <b>years</b> to regress, so a normal exam means little. <b>Symptomatic men get lab testing even with a normal exam.</b></p>",
            q: [
              Q("A man has low libido and fatigue but a normal exam. What does the deck recommend?", "Evaluate with lab testing anyway", ["Reassure; a normal exam rules it out", "Start testosterone without labs", "Order an MRI first"], "Symptomatic men need labs even without physical findings."),
              Q("Why is a normal exam less helpful in adult-onset hypogonadism?", "Secondary sex characteristics may not regress for years", ["Adults never have physical findings", "Adult testes enlarge", "Labs are unreliable in adults"], "Hair and muscle loss can lag years behind onset.")
            ]
          })
        ],
        review: [
          Q("A 35-year-old has had low libido for a month; his body hair and muscle look normal. Does the normal exam argue against hypogonadism?", "No, hair and muscle can take years to change, so check labs", ["Yes, normal hair rules it out", "Yes, it must be psychological", "No, but no labs are needed"], "Adult symptoms come before physical changes, so test anyway."),
          Q("A 30-year-old has arm span 8 cm longer than his height and never had a deep voice. When did his hypogonadism start?", "Before puberty", ["In his twenties", "After age 50", "It cannot be dated"], "Eunuchoid proportions and no voice change mean prepubertal onset."),
          Q("Which symptom is LEAST specific for androgen deficiency?", "Fatigue", ["Small testes", "Loss of body hair", "Decreased morning erections"], "Fatigue has many causes, so it is less specific."),
          Q("A man with hypogonadism and new gynecomastia. Which type is more likely?", "Primary", ["Secondary", "Neither type causes gynecomastia", "Only constitutional delay"], "Gynecomastia is more likely in primary hypogonadism.")
        ]
      },
      /* ---------------------------------------------------------------- D */
      {
        id: "lo4", label: "LO 4-5", title: "Who to test and how to read the labs",
        objective: "Classify primary and secondary hypogonadism based on lab results; this includes being able to recall the given normal total testosterone range. Given a clinical vignette, recognize hypogonadism, construct a proper workup.",
        slides: [
          S(23, "Candidates for testing", {
            why: "<p>Test men with: <b>sellar disease (pituitary adenoma)</b>, drugs that lower testosterone (<b>prolonged high-dose glucocorticoids, sustained-release opioids</b>), <b>HIV weight loss</b>, <b>ESRD/hemodialysis</b>, moderate-severe <b>COPD</b>, <b>infertility</b>, <b>osteoporosis or low-trauma fracture in a young man</b>, <b>type 2 DM</b>.</p>",
            q: [
              Q("Which patient is on the list of candidates for testosterone testing?", "A young man with a low-trauma fracture", ["A healthy 25-year-old with acne", "A man with seasonal allergies", "A man with a sprained ankle from sports"], "Osteoporosis or low-trauma fracture in a young man is a testing indication."),
              Q("Which medications make a man a candidate for testing?", "Prolonged high-dose glucocorticoids and sustained-release opioids", ["Statins and aspirin", "ACE inhibitors and diuretics", "SSRIs and antihistamines"], "Those two drug types affect testosterone production."),
              Q("Which kidney condition is on the testing list?", "End-stage renal disease on maintenance hemodialysis", ["Simple renal cyst", "Kidney stones", "Stage 1 CKD"], "ESRD and maintenance hemodialysis are listed.")
            ]
          }),
          S(24, "Testosterone measurement options", {
            pic: "<ul><li>Drawing of testosterone in blood: free testosterone, testosterone bound to albumin, testosterone bound to SHBG</li><li>Free + albumin-bound = bioavailable; all three together = total testosterone</li></ul>",
            why: "<p>Testosterone travels three ways: <b>free</b>, loosely on <b>albumin</b>, tightly on <b>SHBG</b>. Free + albumin = <b>bioavailable</b>; all three = <b>total</b>. Most of the time <b>total testosterone with LH and FSH</b> is enough.</p>",
            q: [
              Q("Which testosterone measurement is usually sufficient for diagnosis when ordered with LH and FSH?", "Total testosterone", ["Free testosterone", "Bioavailable testosterone", "Salivary testosterone"], "The slide says total testosterone usually suffices."),
              Q("Bioavailable testosterone includes:", "Free testosterone plus albumin-bound testosterone", ["Only SHBG-bound testosterone", "Free plus SHBG-bound testosterone", "Only free testosterone"], "The figure groups free and albumin-bound as bioavailable.")
            ]
          }),
          S(25, "When to measure free testosterone: SHBG changes", {
            why: "<p>Measure free testosterone only when <b>SHBG binding</b> may be abnormal. Two common cases: <b>obesity (BMI 30-40) lowers SHBG</b> (total looks low but free may be fine) and <b>aging raises SHBG</b> (total looks OK but free may be low).</p>",
            q: [
              Q("What does moderate obesity do to SHBG?", "Decreases it", ["Increases it", "No change", "Makes it unmeasurable"], "Moderate obesity (BMI 30-40) decreases SHBG."),
              Q("What does male aging do to SHBG?", "Increases it", ["Decreases it", "No effect", "Eliminates it"], "Aging increases SHBG."),
              Q("When is free testosterone typically measured?", "When an SHBG binding abnormality is suspected", ["In every man with low libido", "Before every PSA", "Never"], "Free T is measured when SHBG binding may be off.")
            ]
          }),
          S(26, "The older male: prevalence", {
            why: "<p>With age, <b>total</b> testosterone falls slightly but <b>free</b> falls more (because SHBG rises). Deficiency prevalence: <b>20% over 60, 30% over 70, 50% over 80</b>.</p>",
            q: [
              Q("About what percent of men over 80 have testosterone deficiency?", "50%", ["5%", "20%", "90%"], "The slide gives 20% over 60, 30% over 70 and 50% over 80."),
              Q("With age, which falls more?", "Free testosterone", ["Total testosterone", "SHBG", "LH"], "Free T falls more because SHBG rises with age.")
            ]
          }),
          S(27, "The older male: evaluate like younger men", {
            why: "<p>An older man with symptoms (low libido, low mood), findings (less body hair) or labs (<b>anemia, low BMD</b>) gets <b>the same workup as a younger man</b>.</p>",
            q: [
              Q("How should a symptomatic older man be evaluated for low testosterone?", "The same way as a younger symptomatic man", ["Not at all, since it is normal aging", "With free testosterone only", "With an MRI first"], "The slide says evaluate older symptomatic men the same way.")
            ]
          }),
          S(28, "Total testosterone: how to draw it and the normal range", {
            why: "<p>Draw it <b>8-10 AM</b> (peak) and confirm low values <b>twice</b>. <b>Normal adult male total testosterone ≈ 300-800 ng/dL.</b> One clearly normal morning value = normal. Low, borderline or not matching the picture → repeat once or twice; still equivocal → consider free testosterone.</p>",
            q: [
              Q("What is the normal total testosterone range for adult men given in the lecture?", "About 300-800 ng/dL", ["About 100-200 ng/dL", "About 1,000-1,500 ng/dL", "About 30-80 ng/dL"], "The lecture gives approximately 300-800 ng/dL."),
              Q("At what time should total testosterone be drawn?", "Between 8 and 10 AM", ["At bedtime", "Any time of day", "Right after lunch"], "Testosterone peaks in the morning, so draw it 8-10 AM."),
              Q("How many low morning values are needed to confirm hypogonadism?", "Two", ["One", "Five", "None if symptoms are present"], "Total testosterone must be drawn twice for confirmation."),
              Q("If repeated total testosterone results are equivocal, what can be considered next?", "Free testosterone", ["Testicular biopsy", "Semen analysis only", "CT of the abdomen"], "If results are equivocal, free testosterone can be considered.")
            ]
          }),
          S(29, "Free testosterone: the method matters", {
            why: "<p>Most labs measure free testosterone by an <b>analog method</b>, which is <b>misleading</b>. The accurate method is <b>equilibrium dialysis</b>, done only in specialized endocrine labs (uncommon).</p>",
            q: [
              Q("Which free testosterone method is most accurate?", "Equilibrium dialysis", ["Analog method", "Salivary assay", "Urine assay"], "Equilibrium dialysis is the accurate method."),
              Q("What is the problem with the analog method used by most labs?", "It gives misleading results", ["It is too expensive", "It needs a biopsy", "It only works in women"], "The analog method gives misleading information.")
            ]
          }),
          S(30, "FSH and LH after two low testosterones", {
            why: "<p>After <b>two low</b> testosterones, check <b>LH and FSH</b> to tell primary from secondary. <b>Normal LH and FSH ≈ 1-8 mIU/mL.</b></p>",
            q: [
              Q("What is the approximate normal range for LH and FSH?", "1 to 8 mIU/mL", ["10 to 50 mIU/mL", "0.01 to 0.1 mIU/mL", "300 to 800 mIU/mL"], "Both are about 1-8 mIU/mL in most labs."),
              Q("When should LH and FSH be measured?", "After serum testosterone is low on two occasions", ["Before any testosterone level", "Only if PSA is high", "Only in children"], "LH/FSH come after two low testosterones.")
            ]
          }),
          S(31, "Tubule damage alone: high FSH, normal testosterone and LH", {
            why: "<p>Some primary hypogonadism damages only the <b>seminiferous tubules</b>: <b>low sperm + high FSH</b>, but <b>normal testosterone and LH</b> because the <b>Leydig cells still work</b>.</p>",
            q: [
              Q("Low sperm count, high FSH, normal testosterone and normal LH indicate:", "Seminiferous tubule damage with normal Leydig cell function", ["Secondary hypogonadism", "Leydig cell failure", "Normal testes"], "Only the sperm side is damaged, so only FSH rises."),
              Q("In isolated tubule damage, which hormone is high?", "FSH", ["LH", "Testosterone", "Prolactin"], "FSH rises because sperm production fails while testosterone is normal.")
            ]
          }),
          S(32, "Lab table: primary versus secondary", {
            why: "<p>The table to memorize: <b>Primary</b> = testosterone/sperm ↓, FSH/LH <b>↑</b>. <b>Secondary</b> = testosterone/sperm ↓, FSH/LH <b>≤ normal</b> (normal or low).</p>",
            q: [
              Q("Testosterone 180 ng/dL twice, LH 2 mIU/mL. How do you classify it?", "Secondary hypogonadism", ["Primary hypogonadism", "Normal", "Isolated tubule damage"], "Low testosterone with a normal or low LH is secondary."),
              Q("Testosterone 190 ng/dL twice, LH 25 mIU/mL, FSH 30 mIU/mL. How do you classify it?", "Primary hypogonadism", ["Secondary hypogonadism", "Normal", "Pituitary adenoma"], "Low testosterone with high LH and FSH is primary.")
            ]
          }),
          S(33, "Picture: evaluation algorithm", {
            pic: "<ul><li>Clinical suspicion → 8-10 AM total T → normal = eugonadal; low → repeat 8-10 AM total T, draw LH, FSH</li><li>Low T, LH and FSH not elevated → secondary hypogonadism → PRL, T4, 8 AM cortisol, Fe, transferrin; imaging (MRI)</li><li>Low T, LH and FSH elevated → primary hypogonadism → karyotype</li><li>Footnotes: males with acute or subacute illness should not be assessed (transient functional secondary hypogonadism); iron and transferrin check for hemochromatosis; MRI depends on age and T: a man under 40 with T under 250 ng/dL warrants MRI, but a man over 60 needs T under 150 ng/dL; MRI also if other pituitary hormones are abnormal (high prolactin, low T4 or low morning cortisol)</li></ul>",
            why: "<p>The algorithm: <b>secondary → prolactin, T4, 8 AM cortisol, iron/transferrin, ± MRI</b>; <b>primary → karyotype</b>. Don't test during acute illness. MRI threshold: <b>under 40 with T &lt;250</b>, <b>over 60 with T &lt;150</b>, or any other pituitary abnormality.</p>",
            q: [
              Q("In secondary hypogonadism, why are iron and transferrin checked?", "To look for hemochromatosis", ["To look for anemia from blood loss", "To check liver function", "To rule out Klinefelter"], "Iron overload in the pituitary causes secondary hypogonadism."),
              Q("Per the algorithm footnote, a man younger than 40 needs an MRI if total testosterone is below:", "250 ng/dL", ["800 ng/dL", "500 ng/dL", "50 ng/dL"], "Under 40, T under 250 ng/dL warrants an MRI."),
              Q("Why shouldn't you test for hypogonadism during an acute illness?", "Acute illness causes a transient functional secondary hypogonadism", ["Testosterone rises during illness", "LH cannot be measured", "Illness causes primary failure"], "Acute or subacute illness gives a temporary functional drop.")
            ]
          }),
          S(34, "Semen analysis", {
            why: "<p>Done mainly for <b>infertility</b>: sperm count and motility. A <b>severely low count (&lt;5 million/ejaculate)</b> can be primary or secondary. A <b>mildly low count with markedly abnormal motility</b> points to a <b>sperm function problem or primary</b>, not secondary.</p>",
            q: [
              Q("A semen analysis is primarily checked in men being evaluated for:", "Infertility", ["ED", "Low libido", "BPH"], "It is mainly for infertility workups."),
              Q("A mildly low sperm count with markedly abnormal motility suggests:", "A sperm function abnormality or primary hypogonadism", ["Secondary hypogonadism", "Normal semen", "Retrograde ejaculation only"], "That pattern is much more likely primary or a sperm function defect."),
              Q("What sperm count is severely subnormal?", "Less than 5 million per ejaculate", ["Less than 500 million per ejaculate", "Less than 100 million per ejaculate", "Less than 1,000 per ejaculate only"], "Under 5 million per ejaculate is severely low.")
            ]
          }),
          S(35, "Primary: karyotype", {
            pic: "<ul><li>Karyotypes: normal male, Edwards syndrome, Patau syndrome, Klinefelter syndrome (47,XXY)</li></ul>",
            why: "<p>Primary hypogonadism with <b>no known acquired cause</b> (no mumps, no chemo, no torsion) → <b>karyotype</b> to look for <b>Klinefelter (47,XXY)</b>.</p>",
            q: [
              Q("Which test is considered in primary hypogonadism without a known acquired cause?", "Karyotype", ["Pituitary MRI", "Prolactin", "8 AM cortisol"], "A karyotype looks for Klinefelter syndrome."),
              Q("Which syndrome does a karyotype in primary hypogonadism look for?", "Klinefelter syndrome", ["Kallmann syndrome", "Cushing syndrome", "Prader-Willi syndrome"], "Klinefelter (XXY) is the target.")
            ]
          }),
          S(36, "Secondary: pituitary testing and MRI", {
            why: "<p>Acquired secondary → check other pituitary hormones: <b>8 AM cortisol, prolactin, thyroxine (free T4)</b>. <b>Always MRI</b> if other pituitary hormones are abnormal, <b>visual field defects</b> or neurologic signs. With no other clues, a mass is more likely the <b>younger and healthier</b> the man and the <b>lower</b> the testosterone.</p>",
            q: [
              Q("Which labs check for other pituitary deficiencies in acquired secondary hypogonadism?", "8 AM cortisol, prolactin and free T4", ["PSA, hematocrit and lipids", "LH, FSH and karyotype", "CMP, CBC and urinalysis"], "The slide lists 8 AM cortisol, prolactin and thyroxine."),
              Q("When should an MRI always be done in secondary hypogonadism?", "With other pituitary hormone abnormalities, visual field defects or neurologic signs", ["In every man over 70", "Never", "Only if LH is high"], "Those findings always warrant an MRI."),
              Q("Without other clues, a pituitary mass on MRI is more likely when:", "The man is younger and healthier with a lower testosterone", ["The man is older with many illnesses", "Testosterone is near normal", "LH is high"], "Younger, healthier men with very low T are more likely to have a mass.")
            ]
          })
        ],
        review: [
          Q("A 32-year-old with fatigue has a 4 PM total testosterone of 260 ng/dL. What next?", "Repeat a total testosterone between 8 and 10 AM", ["Start testosterone gel", "Order an MRI", "Order a karyotype"], "Testosterone must be drawn in the morning and confirmed twice."),
          Q("Two morning testosterones are 210 and 230 ng/dL; LH and FSH are high. What test comes next?", "Karyotype if no acquired cause", ["Pituitary MRI", "Prolactin and cortisol", "Repeat LH next year"], "Primary hypogonadism without an acquired cause gets a karyotype."),
          Q("Two morning testosterones are 140 and 150 ng/dL in a 35-year-old; LH is low; he has headaches and a visual field cut. What is next?", "Pituitary MRI and other pituitary hormones", ["Karyotype", "Testicular ultrasound only", "Start testosterone and recheck in a year"], "Secondary hypogonadism with visual field loss needs pituitary labs and MRI."),
          Q("A man with BMI 37 has a total testosterone of 280 ng/dL but no symptoms beyond fatigue. Why might free testosterone help?", "Obesity lowers SHBG, so total testosterone may look falsely low", ["Obesity raises SHBG", "Free testosterone is always normal", "Obesity raises LH"], "Low SHBG in obesity lowers total T while free T may be normal."),
          Q("Which value is within the normal total testosterone range taught?", "550 ng/dL", ["150 ng/dL", "1,200 ng/dL", "50 ng/dL"], "Normal is about 300-800 ng/dL.")
        ]
      },
      /* ---------------------------------------------------------------- E */
      {
        id: "lo6", label: "LO 5-6", title: "Treatment: fertility, delayed puberty and testosterone products",
        objective: "Describe the different testosterone deficiency treatment options (name and type, no dosages), correct order of therapy, contraindications, risks/adverse effects, advantages, and disadvantages associated with testosterone supplementation.",
        slides: [
          S(37, "Fertility in secondary hypogonadism: hCG", {
            why: "<p>Wants fertility + secondary hypogonadism → <b>refer to fertility specialist</b>. First treatment: <b>hCG</b> (human chorionic gonadotropin; brands Novarel, Pregnyl, standard teaching). It <b>acts like LH</b> with a longer half-life, telling the Leydig cells to make testosterone (which supports sperm).</p>",
            q: [
              Q("What is the initial treatment to induce spermatogenesis in secondary hypogonadism?", "Human chorionic gonadotropin (hCG)", ["Testosterone gel (AndroGel)", "Testosterone cypionate", "Sildenafil (Viagra)"], "hCG replaces LH and drives the testes."),
              Q("hCG has the biologic activity of which hormone?", "LH", ["FSH", "Prolactin", "GnRH"], "hCG acts like LH with a longer half-life."),
              Q("Who manages fertility induction in secondary hypogonadism?", "A fertility specialist (refer)", ["The primary care PA alone", "A cardiologist", "The emergency department"], "The slide says refer; it happens under a fertility specialist.")
            ]
          }),
          S(38, "Delayed puberty treatment", {
            why: "<p>Refer to <b>pediatric endocrinology</b> (or get supervising physician input). Most reliable approach: <b>IM testosterone esters</b>: <b>testosterone enanthate or cypionate</b>, started low monthly.</p>",
            q: [
              Q("What is the most reliable treatment for a boy with delayed puberty?", "Intramuscular testosterone esters (enanthate or cypionate)", ["Testosterone pellets", "Nasal testosterone (Natesto)", "Oral testosterone"], "The slide calls IM testosterone esters the most reliable."),
              Q("In family practice, where should a boy with delayed puberty be referred?", "Pediatric endocrinology", ["Urology", "Cardiology", "Psychiatry"], "Refer to a pediatric endocrinologist.")
            ]
          }),
          S(39, "How testosterone works: three hormones in one", {
            why: "<p>Testosterone acts three ways: <b>(1) directly</b> on the androgen receptor; <b>(2) as DHT</b> via <b>5-alpha reductase</b> (binds the receptor more strongly); <b>(3) as estradiol</b> via <b>aromatase</b>. The aromatase path explains gynecomastia.</p>",
            q: [
              Q("Which enzyme converts testosterone to DHT?", "5-alpha reductase", ["Aromatase", "Adenylate cyclase", "Guanylate cyclase"], "5-alpha reductase makes DHT."),
              Q("Which enzyme converts testosterone to estradiol?", "Aromatase", ["5-alpha reductase", "PDE-5", "17-hydroxylase"], "Aromatase converts testosterone to estradiol."),
              Q("How does DHT compare with testosterone at the androgen receptor?", "DHT binds more avidly", ["DHT binds less avidly", "DHT does not bind", "They bind identically"], "DHT binds the androgen receptor more strongly.")
            ]
          }),
          S(40, "Picture: testosterone and DHT in target cells", {
            pic: "<ul><li>Stromal cells: testosterone → 5α-reductase type 2 → DHT → androgen receptor → nucleus DNA → growth factors</li><li>Epithelial cells: testosterone directly binds the androgen receptor → nucleus → growth factors</li><li>DHT also produced peripherally by type 1 and type 2 5α-reductase</li></ul>",
            why: "<p>In prostate stromal cells testosterone is turned into DHT by <b>5α-reductase type 2</b>, which drives growth. That is why testosterone can enlarge the prostate and why 5α-reductase inhibitors shrink it (standard teaching).</p>",
            q: [
              Q("In the stromal cell picture, which enzyme makes DHT?", "5α-reductase type 2", ["Aromatase", "Type 1 phosphodiesterase", "Guanylate cyclase"], "Stromal cells use 5α-reductase type 2 to make DHT.")
            ]
          }),
          S(41, "General principles of testosterone use", {
            why: "<p>Give testosterone <b>only to a man who is truly hypogonadal</b>. The goal is to bring testosterone <b>into the normal range</b>. Treating the <b>age-related decline</b> in men over 60 without pituitary or hypothalamic disease is <b>uncertain</b>.</p>",
            q: [
              Q("What is the principal goal of testosterone therapy?", "Restore serum testosterone to the normal range", ["Raise testosterone above normal", "Increase sperm count", "Lower LH to zero"], "The goal is to restore testosterone to normal."),
              Q("Treating age-related testosterone decline in men over 60 without pituitary disease is:", "Of uncertain benefit", ["Always recommended", "Contraindicated", "First line for fatigue"], "The slide calls that role uncertain.")
            ]
          }),
          S(42, "Desirable and undesirable effects", {
            why: "<p><b>Good</b>: develops/maintains secondary sex traits, ↑ libido, strength, fat-free mass, bone density. <b>Bad (directly from testosterone)</b>: <b>acne, prostate disorders (BPH), sleep apnea, erythrocytosis</b>. Mnemonic: <b>\"A PSE\"</b> = Acne, Prostate, Sleep apnea, Erythrocytosis (standard teaching).</p>",
            q: [
              Q("Which is an undesirable effect directly related to testosterone?", "Erythrocytosis", ["Hypoglycemia", "Hyperkalemia", "Bradycardia"], "Acne, prostate disorders, sleep apnea and erythrocytosis are listed."),
              Q("Which is a desirable effect of testosterone therapy?", "Increased bone density", ["Increased sleep apnea", "Increased hematocrit", "Increased acne"], "Libido, strength, fat-free mass and bone density increase.")
            ]
          }),
          S(43, "Time course of effects", {
            why: "<p>Within <b>3-6 months</b>: fat-free mass, prostate volume, red cell production, energy and sexual function rise. <b>Bone density takes 24 months</b> for full effect. Mood and cognition benefits are <b>not convincingly shown</b>.</p>",
            q: [
              Q("How long until testosterone's full effect on bone mineral density?", "24 months", ["2 weeks", "3 months", "6 months"], "The full bone effect takes 24 months."),
              Q("Which effects of testosterone appear within 3 to 6 months?", "Fat-free mass, prostate volume, erythropoiesis, energy and sexual function", ["Full bone density", "Improved cognition", "Shrinking prostate"], "Those effects occurred within 3-6 months."),
              Q("What does the deck say about testosterone's effects on mood and cognition?", "They have not been demonstrated convincingly", ["They are proven and dramatic", "They worsen in all men", "They appear in 1 week"], "Mood and cognition benefits are not convincingly shown.")
            ]
          }),
          S(44, "The ideal testosterone product", {
            why: "<p>The ideal product <b>mimics the circadian rhythm</b> (peak early morning, trough late afternoon), has <b>few side effects</b>, brings levels <b>to normal</b> (no benefit above normal), and is <b>affordable</b>. <b>Injectables</b> are more often covered by insurance, but <b>gels are still first line</b>.</p>",
            q: [
              Q("Which testosterone form is technically first line?", "Topical gels", ["IM injections", "Subcutaneous pellets", "Oral tablets"], "Gels are first line, though injections are more often covered."),
              Q("Which form is more likely covered by insurance?", "Injectables", ["Gels", "Patches", "Nasal gel"], "Injectables are more often covered than gels and patches."),
              Q("When does normal testosterone peak during the day?", "Early morning", ["Late afternoon", "Midnight", "Right after meals"], "Testosterone peaks early morning and troughs late afternoon.")
            ]
          }),
          S(45, "Dosage forms and the schedule", {
            why: "<p>Forms: <b>topical gels (1st line)</b>, transdermal patch, intranasal, IM injection, buccal (<b>no longer in US</b>), subcutaneous pellet. <b>Oral is not used</b> (poor bioavailability, <b>hepatotoxicity</b>). Testosterone is a <b>Schedule III</b> controlled substance.</p>",
            q: [
              Q("Why is oral testosterone not used?", "Poor bioavailability and hepatotoxicity", ["It causes hypoglycemia", "It is too strong", "It is only for women"], "Oral testosterone has poor bioavailability and liver toxicity."),
              Q("What DEA schedule is testosterone?", "Schedule III", ["Schedule I", "Schedule II", "Not controlled"], "Testosterone is a Schedule III controlled substance."),
              Q("Which testosterone form is no longer available in the US?", "Buccal", ["Gel", "Patch", "IM injection"], "The buccal form is no longer available in the US.")
            ]
          }),
          S(46, "Inappropriate testosterone use", {
            why: "<p>Use has jumped in healthy middle-aged and older men, partly from <b>direct-to-consumer ads</b> for vague symptoms (low energy, low sex drive). Diagnosis requires <b>symptoms/signs</b> AND <b>consistently low 8-10 AM testosterone on two occasions</b>.</p>",
            q: [
              Q("What has driven inappropriate testosterone use, per the slide?", "Direct-to-consumer advertising for nonspecific symptoms", ["Insurance mandates", "New lab methods", "Better generic prices"], "Advertising for vague symptoms drove overuse."),
              Q("The diagnosis of testosterone deficiency requires symptoms plus:", "Consistently low 8-10 AM testosterone on two occasions", ["One random low level", "A low PSA", "A high hematocrit"], "Two low morning levels plus clinical findings are required.")
            ]
          }),
          S(47, "Gel: AndroGel 1% and 1.62%", {
            pic: "<ul><li>Photos of AndroGel packets and AndroGel 1.62% pump bottle</li></ul>",
            why: "<p><b>AndroGel</b> (testosterone gel 1% packets or 1.62% pump) is the classic first-line gel. Levels normalize <b>within 1 month</b>. Best absorbed on the <b>arms and shoulders</b>.</p>",
            q: [
              Q("What is the brand name of the 1% and 1.62% testosterone gel on the slide?", "AndroGel", ["Testim", "Fortesta", "Axiron"], "AndroGel comes as 1% packets and a 1.62% pump."),
              Q("Where is AndroGel absorbed most effectively?", "Arms and shoulders", ["Front and inner thighs", "Axillae", "Scrotum"], "Arms and shoulders give the best AndroGel absorption."),
              Q("How soon does AndroGel bring testosterone to normal?", "Within 1 month", ["Within 1 day", "After 6 months", "After 2 years"], "Normal concentrations are reached within 1 month.")
            ]
          }),
          S(48, "Gel: Testim 1%", {
            pic: "<ul><li>Photo of Testim 1% (testosterone gel) box and tube, labeled CIII</li></ul>",
            why: "<p><b>Testim</b> (testosterone 1% gel in tubes): applied to the <b>upper arms and shoulders</b>; known for a <b>musk-like odor</b>.</p>",
            q: [
              Q("Which testosterone gel is known for a musk-like odor?", "Testim", ["AndroGel", "Fortesta", "Natesto"], "Reports suggest Testim gives a musk-like odor."),
              Q("Where is Testim applied?", "Upper arms and shoulders", ["Axillae", "Inner thighs", "Nostrils"], "Testim goes on the upper arms and shoulders.")
            ]
          }),
          S(49, "Gel: Fortesta 2%; solution: Axiron 2%", {
            why: "<p>Each product has its own site. <b>Fortesta</b> (2% gel, metered pump) → <b>front and inner thighs</b>. <b>Axiron</b> (2% solution with applicator) → <b>axillae</b>; <b>never on the genitals</b>. Memory: <b>F</b>ortesta = <b>F</b>ront of thighs; <b>A</b>xiron = <b>A</b>xilla.</p>",
            q: [
              Q("Where is Fortesta 2% gel applied?", "Front and inner thighs", ["Axillae", "Upper arms", "Abdomen"], "Fortesta goes on the front and inner thighs."),
              Q("Where is Axiron 2% solution applied?", "Both axillae", ["Front of thighs", "Scrotum", "Upper back"], "Axiron is applied to the axillae."),
              Q("Where should Axiron solution never be applied?", "The genitals", ["The axillae", "Clean dry skin", "The underarm with an applicator"], "The slide says do not apply the solution to the genitals.")
            ]
          }),
          S(50, "Patch: Androderm", {
            why: "<p><b>Androderm</b> (testosterone transdermal patch) on the <b>arm or torso</b>, nongenital skin. Normalizes levels in most men, but <b>up to one third stop because of severe rash</b>; the rash responds to <b>steroids</b>, or switch to a gel.</p>",
            q: [
              Q("What is the brand name of the testosterone transdermal patch?", "Androderm", ["AndroGel", "Testopel", "Aveed"], "Androderm is the testosterone patch."),
              Q("Why do up to one third of men stop the Androderm patch?", "Severe skin rash", ["Musk odor", "Nosebleeds", "Pulmonary oil microembolism"], "Severe rash makes many stop the patch."),
              Q("How is the Androderm rash managed?", "Topical steroids or switch to a gel", ["Antibiotics", "Increase the dose", "Apply to the scrotum instead"], "The rash responds well to steroids; consider switching to gel.")
            ]
          }),
          S(51, "Preventing secondary exposure to gels", {
            why: "<p>Protect others: <b>wash hands</b> after applying, <b>no skin contact until dry</b>, keep the site <b>dry for 4-5 hours</b>, keep <b>children and women</b> away from contaminated clothing. Testosterone is <b>pregnancy category X</b>.</p>",
            q: [
              Q("How long should the gel site stay dry after application?", "About 4-5 hours", ["15 minutes", "24 hours", "1 week"], "Avoid getting the site wet for 4-5 hours."),
              Q("What pregnancy category is testosterone?", "Category X", ["Category A", "Category B", "Category C"], "Testosterone is pregnancy category X."),
              Q("Which step prevents transfer of testosterone gel to others?", "Wash hands thoroughly after application", ["Apply it at night only", "Apply it to the genitals", "Cover with plastic wrap overnight"], "Hand washing and letting it dry prevent transfer.")
            ]
          }),
          S(52, "FDA boxed warning for gels", {
            why: "<p>The FDA put a <b>boxed warning on all testosterone gels</b> after <b>children (9 months to 5 years)</b> were exposed: <b>penile or clitoral enlargement</b>, early pubic hair, advanced bone age, more libido and aggression. Most reversed after exposure stopped, <b>except genital enlargement</b>.</p>",
            q: [
              Q("Why do all testosterone gels carry a boxed warning?", "Secondary exposure in young children", ["Hepatotoxicity", "Pulmonary oil microembolism", "Severe rash"], "The warning followed reports of secondary exposure in children."),
              Q("Which effect of secondary exposure in children did NOT reverse after exposure stopped?", "Penile or clitoral enlargement", ["Aggressive behavior", "Increased libido", "Premature pubic hair"], "Most effects regressed except genital enlargement.")
            ]
          }),
          S(53, "IM injections: cypionate and enanthate", {
            why: "<p><b>Testosterone cypionate</b> (Depo-Testosterone) and <b>testosterone enanthate</b> (Xyosted for the subcutaneous autoinjector; brands are standard teaching): esters stored in oil and released slowly. <b>Advantage</b>: no daily dosing, every <b>1-3 weeks</b>. <b>Disadvantage</b>: it's a shot, and <b>peaks and troughs</b> cause mood, energy and libido swings.</p>",
            q: [
              Q("Which two testosterone esters are the long-acting IM injections?", "Testosterone cypionate and testosterone enanthate", ["Testosterone undecanoate and propionate", "Methyltestosterone and fluoxymesterone", "Testopel and Natesto"], "Cypionate and enanthate are the long-acting IM esters."),
              Q("What is a disadvantage of cypionate/enanthate injections?", "Fluctuating levels can cause mood, energy and libido swings", ["Daily dosing", "Transfer to children", "Severe skin rash"], "Peaks and troughs cause swings in some men."),
              Q("How often are cypionate/enanthate injections given?", "Every 1-3 weeks", ["Daily", "Every 10 weeks", "Every 6 months"], "They can be dosed every 1-3 weeks."),
              Q("What is the brand name of testosterone cypionate injection (standard teaching)?", "Depo-Testosterone", ["Aveed", "Androderm", "Striant"], "Testosterone cypionate is sold as Depo-Testosterone (standard teaching).")
            ]
          }),
          S(54, "Extra-long-acting IM: testosterone undecanoate (Aveed)", {
            why: "<p><b>Testosterone undecanoate (Aveed)</b>: injected <b>only into the buttocks</b>, second dose at 4 weeks, then <b>every 10 weeks</b>. Risks: rare <b>pulmonary oil microembolism (POME)</b> and <b>anaphylaxis</b>, so it's only through the <b>AVEED REMS</b> program.</p>",
            q: [
              Q("What is the brand name of extra-long-acting testosterone undecanoate?", "Aveed", ["Depo-Testosterone", "Testopel", "Natesto"], "Testosterone undecanoate is Aveed."),
              Q("Which rare risks are linked to testosterone undecanoate injection?", "Pulmonary oil microembolism and anaphylaxis", ["Severe rash and musk odor", "Nosebleeds and rhinorrhea", "Gum irritation and bitter taste"], "POME and anaphylaxis are the rare risks."),
              Q("After the loading doses, how often is Aveed given?", "Every 10 weeks", ["Every week", "Every 3 days", "Every year"], "After a second dose at 4 weeks it is given every 10 weeks."),
              Q("Why is Aveed only available through a restricted program?", "Risk of pulmonary oil microembolism and anaphylaxis (REMS)", ["It is a Schedule I drug", "It must be compounded", "It causes hepatotoxicity"], "The AVEED REMS manages POME and anaphylaxis risk.")
            ]
          }),
          S(55, "Buccal: Striant SR", {
            pic: "<ul><li>Drawing of a buccal tablet placed on the gum above the upper incisors</li></ul>",
            why: "<p><b>Striant SR</b> (buccal testosterone): stuck to the gum above the upper incisors twice a day. Problems: <b>gum irritation and bitter taste</b>. <b>No longer available in the US.</b></p>",
            q: [
              Q("Which testosterone product is the buccal tablet?", "Striant SR", ["Testopel", "Natesto", "Axiron"], "Striant SR is the buccal tablet."),
              Q("What side effects are linked to the buccal tablet?", "Gum irritation and bitter taste", ["Severe rash", "Nosebleeds", "Pellet extrusion"], "Striant caused gum irritation and a bitter taste.")
            ]
          }),
          S(56, "Pellets: Testopel", {
            pic: "<ul><li>Drawing of pellet insertion with a trocar into subcutaneous fat (layers: skin, fatty tissue, muscle) after local anesthetic</li></ul>",
            why: "<p><b>Testopel</b> (subcutaneous testosterone pellets): implanted with a <b>trocar</b> under local anesthesia into fat of the buttocks, lower abdomen or thigh, every <b>3-6 months</b>. Risks: <b>extrusion, infection, fibrosis</b>. <b>Not routinely recommended</b> (needs a procedure, less data).</p>",
            q: [
              Q("What is Testopel?", "Subcutaneous testosterone pellets", ["A nasal gel", "A buccal tablet", "A transdermal patch"], "Testopel is a subcutaneous pellet."),
              Q("Which adverse events are linked to testosterone pellets?", "Pellet extrusion, infection and fibrosis", ["Musk odor and transfer", "POME and anaphylaxis", "Nasal scab and epistaxis"], "Pellets can extrude, get infected or cause fibrosis."),
              Q("Why are testosterone pellets not routinely recommended?", "They need a surgical procedure and have less study data", ["They are first line", "They are taken orally", "They cause hepatotoxicity"], "The slide cites the surgery needed and less data.")
            ]
          }),
          S(57, "Nasal gel: Natesto", {
            why: "<p><b>Natesto</b> (nasal testosterone gel): one pump in each nostril <b>three times daily</b>. <b>Advantage: minimal transfer</b> to partners or kids. <b>Disadvantages</b>: frequent dosing, poor fit for <b>allergy or sinus</b> patients. AEs: <b>rhinorrhea, epistaxis</b>, nasopharyngitis, sinusitis, nasal scab.</p>",
            q: [
              Q("What is the brand name of nasal testosterone gel?", "Natesto", ["Testim", "Striant", "Testopel"], "Natesto is the intranasal testosterone gel."),
              Q("What is the main advantage of nasal testosterone?", "Minimal risk of transfer to a partner or child", ["Once-weekly dosing", "Best for chronic sinusitis", "No need for monitoring"], "The nasal route has minimal transfer risk."),
              Q("Which adverse effect is typical of nasal testosterone?", "Epistaxis", ["Gum irritation", "Pellet extrusion", "Pulmonary oil microembolism"], "Nasal testosterone causes rhinorrhea, epistaxis and nasal scabs."),
              Q("How often is nasal testosterone dosed?", "Three times daily", ["Once weekly", "Every 10 weeks", "Once monthly"], "It is two pumps three times a day.")
            ]
          }),
          S(58, "hCG and the fertility warning", {
            why: "<p><b>hCG is not an androgen</b>: it makes the testes produce <b>both testosterone and sperm</b>, given SC/IM 2-3 times a week. Key teaching: <b>exogenous testosterone suppresses LH → lowers intratesticular testosterone → stops sperm</b>. Men who want children should get another treatment.</p>",
            q: [
              Q("Why should a man who wants to father children avoid exogenous testosterone?", "It suppresses LH, lowering intratesticular testosterone and spermatogenesis", ["It causes testicular cancer", "It raises FSH too much", "It damages the vas deferens"], "Exogenous testosterone shuts down LH and sperm production."),
              Q("Which therapy stimulates both testosterone and sperm production?", "hCG", ["Testosterone cypionate", "AndroGel", "Testopel"], "hCG stimulates the testes to make both."),
              Q("Is hCG an androgen?", "No, it stimulates the testes to make testosterone", ["Yes, it is a testosterone ester", "Yes, it is DHT", "No, it is an estrogen"], "hCG is not an androgen; it acts like LH.")
            ]
          }),
          S(59, "Adverse effects of testosterone replacement", {
            why: "<p><b>Sodium retention</b> (weight gain, worse HTN, edema). <b>Gynecomastia</b> (aromatized to estrogen). <b>Lipids</b>: overall neutral, lowers total and HDL. <b>VTE.</b> Cardiovascular risk: uncertain.</p>",
            q: [
              Q("Testosterone causes gynecomastia because:", "It is converted to estrogen in peripheral tissues", ["It lowers prolactin", "It raises cortisol", "It blocks aromatase"], "Peripheral aromatization to estrogen causes gynecomastia."),
              Q("What does testosterone do to cholesterol overall?", "Neutral effect, lowering total and HDL cholesterol", ["Raises HDL a lot", "Raises LDL a lot", "Causes severe hypertriglyceridemia"], "The slide calls it neutral, lowering total and HDL."),
              Q("Sodium retention from testosterone can cause:", "Weight gain, worse hypertension and edema", ["Hyponatremia", "Dehydration", "Hypotension"], "Sodium retention leads to weight gain, HTN and edema."),
              Q("Which clotting risk is listed for testosterone?", "Venous thromboembolism", ["Thrombocytopenia", "Hemophilia", "Disseminated intravascular coagulation"], "VTE is a listed adverse effect.")
            ]
          }),
          S(60, "Contraindications to testosterone", {
            why: "<p>Six contraindications: <b>prostate cancer</b> (nodule or PSA &gt;4, or &gt;3 high-risk → urology), <b>breast cancer</b>, <b>severe LUTS</b> (get a post-void residual first), <b>erythrocytosis Hct &gt;50%</b> (get Hct first), <b>severe untreated sleep apnea</b>, <b>uncontrolled heart failure</b> (sodium retention).</p>",
            q: [
              Q("Which hematocrit is a contraindication to starting testosterone?", "Greater than 50%", ["Greater than 35%", "Less than 40%", "Greater than 42%"], "Erythrocytosis with Hct over 50% is a contraindication."),
              Q("A man on testosterone evaluation has a PSA of 4.6 ng/mL. What should you do?", "Refer for urologic consultation before therapy", ["Start testosterone and recheck in a year", "Ignore it", "Double the dose"], "A PSA over 4 (or 3 if high risk) needs urology referral."),
              Q("Which cancer is a contraindication to testosterone besides prostate cancer?", "Breast cancer", ["Basal cell carcinoma", "Thyroid cancer", "Colon polyps"], "Breast cancer is a listed contraindication."),
              Q("Why must heart failure be controlled before testosterone?", "Testosterone retains sodium", ["Testosterone causes bradycardia", "Testosterone lowers blood pressure", "Testosterone causes hyperkalemia"], "Sodium retention can worsen heart failure."),
              Q("Before starting testosterone in a man with severe LUTS, what test should be done first?", "Post-void residual", ["Karyotype", "Semen analysis", "Nocturnal penile tumescence"], "Get a post-void residual, possibly urine flow, first.")
            ]
          })
        ],
        review: [
          Q("A 30-year-old with secondary hypogonadism wants children soon. What treatment fits?", "hCG under a fertility specialist", ["Testosterone cypionate (Depo-Testosterone)", "AndroGel", "Testopel pellets"], "Exogenous testosterone suppresses sperm; hCG drives both testosterone and sperm."),
          Q("A man on AndroGel has a 3-year-old at home. Which advice matters most?", "Wash hands, let it dry, cover the site and keep children away from treated skin and clothes", ["Apply it to the scrotum to hide it", "Switch to oral testosterone", "Apply right before bathing"], "Secondary exposure in children led to a boxed warning."),
          Q("A man wants testosterone but has untreated severe obstructive sleep apnea. What is correct?", "It is a contraindication until the apnea is treated", ["Start the gel; apnea doesn't matter", "Start Aveed instead", "Use a higher dose"], "Severe untreated sleep apnea is a contraindication."),
          Q("A man on IM testosterone cypionate every 2 weeks complains of mood swings. Why?", "Fluctuating peaks and troughs between injections", ["Allergy to the oil", "Pulmonary oil microembolism", "Hepatotoxicity"], "IM esters cause level fluctuations that can change mood."),
          Q("Match the product to its site: Axiron.", "Axillae", ["Upper arms and shoulders", "Front and inner thighs", "Nostrils"], "Axiron solution is applied to the axillae."),
          Q("Which testosterone product requires a REMS program?", "Aveed (testosterone undecanoate)", ["Androderm patch", "AndroGel", "Natesto"], "Aveed is restricted because of POME and anaphylaxis.")
        ]
      },
      /* ---------------------------------------------------------------- F */
      {
        id: "lo7", label: "LO 7", title: "Follow-up testing on testosterone",
        objective: "Recall the appropriate follow-up testing required in patients receiving testosterone supplementation.",
        slides: [
          S(61, "Is the dose therapeutic? Testosterone levels", {
            why: "<p>Check testosterone <b>2-3 months</b> after starting or changing a dose, then <b>every 6-12 months</b> once stable. Timing by product: <b>gel</b> levels vary, so get <b>2 levels</b> before changing a dose; <b>patch</b> any time (peak <b>6-8 h</b> after applying); <b>long-acting IM</b> <b>midway between injections</b>, aiming for <b>mid-normal 500-600 ng/dL</b> (lower the dose if higher).</p>",
            q: [
              Q("When should testosterone be checked after starting therapy or changing a dose?", "2-3 months", ["1 week", "1 year", "Only if symptoms worsen"], "Check 2-3 months after starting or changing the dose."),
              Q("When is testosterone measured on long-acting IM injections?", "Midway between injections", ["Right before the next injection only", "The day of the injection", "Any time, it doesn't matter"], "Measure midway between injections."),
              Q("What mid-normal target is given for long-acting IM testosterone measured midway?", "500-600 ng/dL", ["100-200 ng/dL", "900-1,200 ng/dL", "300 ng/dL exactly"], "Midway levels should be mid-normal, 500-600 ng/dL."),
              Q("How often is testosterone monitored once the dose is stable?", "Every 6-12 months", ["Every week", "Every 5 years", "Never"], "Monitor every 6-12 months once stable."),
              Q("Why are two testosterone levels recommended before changing a gel dose?", "Gel levels can vary substantially", ["Gel levels never change", "Gel lowers LH to zero", "Gel causes lab interference"], "Concentrations on gel vary, so two levels are needed.")
            ]
          }),
          S(62, "Follow-up testing list", {
            why: "<p>Primary hypogonadism: <b>LH normalizing</b> shows the dose is adequate. <b>Bone density every 2 years</b> (PRN). <b>PSA and prostate exam at 3 months and 1 year</b>. <b>Hematocrit at 3-6 months</b>. Monitor <b>cardiovascular risk</b>.</p>",
            q: [
              Q("When is hematocrit checked after starting testosterone?", "3-6 months", ["1 week", "2 years", "Only at baseline"], "Check hematocrit 3-6 months after starting."),
              Q("When are PSA and prostate exam done after starting testosterone?", "At 3 months and 1 year", ["Every month", "Only at 5 years", "Never on therapy"], "PSA and DRE at 3 months and 1 year."),
              Q("How often is bone density reassessed on testosterone?", "Every 2 years, as needed", ["Every month", "Every 10 years", "Never"], "Reassess bone density every 2 years PRN."),
              Q("In primary hypogonadism, which lab helps judge whether the testosterone dose is adequate?", "Normalization of serum LH", ["Prolactin", "FSH rising further", "Free T4"], "Normal LH shows enough testosterone is feeding back.")
            ]
          }),
          S(63, "Section break (personal photo)", {
            pic: "<ul><li>Section break slide with a personal photo (not shown here)</li></ul>"
          })
        ],
        review: [
          Q("A man started AndroGel 10 weeks ago. Which set of follow-up checks is due around now?", "Testosterone level, PSA/prostate exam and hematocrit", ["Bone density and karyotype", "MRI and prolactin", "Semen analysis only"], "Testosterone at 2-3 months, PSA at 3 months and Hct at 3-6 months."),
          Q("A man on testosterone cypionate has a level of 950 ng/dL measured midway between injections. What should you do?", "Lower the dose", ["Raise the dose", "Keep the same dose", "Switch to a higher-dose gel"], "Midway levels should be 500-600; if higher, lower the dose."),
          Q("A man's hematocrit rises to 54% on testosterone. Which adverse effect is this?", "Erythrocytosis", ["Gynecomastia", "Sleep apnea", "Hepatotoxicity"], "Testosterone stimulates red cell production; Hct over 50% is erythrocytosis.")
        ]
      },
      /* ---------------------------------------------------------------- G */
      {
        id: "lo8", label: "LO 8", title: "Physiology of erection",
        objective: "Recall the risk factors and physiology for erectile dysfunction.",
        slides: [
          S(64, "Section: Male Sexual Dysfunction", {
            why: "<p>Section divider. ED makes sense once you know how an erection happens: nerves → nitric oxide → cGMP → smooth muscle relaxes → blood fills the corpora → veins get squeezed shut.</p>"
          }),
          S(65, "Four systems working together", {
            pic: "<ul><li>Wheel of ED causes around \"ED\": psychogenic, vasculogenic, endocrine, drugs, radiotherapy, surgical, chronic renal failure, diabetes, neurogenic, and others</li></ul>",
            why: "<p>Normal erections need <b>vascular, neurologic, hormonal and psychological</b> systems. Break any one and you get ED, which is why the causes wheel is so wide.</p>",
            q: [
              Q("Normal male sexual function requires interactions among which systems?", "Vascular, neurologic, hormonal and psychological", ["Respiratory, renal, hepatic and GI", "Skeletal, muscular and dermatologic", "Immune and lymphatic only"], "The slide names vascular, neurologic, hormonal and psychological.")
            ]
          }),
          S(66, "Types of erections: psychogenic, reflex, nocturnal", {
            why: "<p><b>Psychogenic</b> (sights, sounds): brain → <b>T11-L2</b> → pelvis; more common when young. <b>Reflex</b> (touch): <b>S2-S4</b> reflex arc; more common in mature years. <b>Nocturnal</b>: <b>3-4 per night, only in REM</b>, lifelong, often fade after urination.</p>",
            q: [
              Q("Psychogenic erections travel through which spinal levels?", "T11 to L2", ["S2 to S4", "C5 to C7", "L4 to S1"], "Psychogenic signals relay through T11-L2."),
              Q("Reflex erections from touch use which spinal roots?", "S2 to S4", ["T11 to L2", "C1 to C4", "T1 to T4"], "The reflex arc uses sacral roots S2-S4."),
              Q("Nocturnal erections occur during which sleep stage?", "Only REM sleep", ["Only stage 1", "Only deep slow-wave sleep", "Any stage equally"], "Nocturnal erections occur only during REM."),
              Q("How many nocturnal erections occur per night?", "3-4", ["1", "10-12", "None after age 50"], "The slide says 3-4 per night, persisting through life.")
            ]
          }),
          S(67, "Two chemical pathways: NO-cGMP and PGE-cAMP", {
            html: "<ul><li>Role of acetylcholine (ACh) and nitric oxide (NO) in erection production: two pathways</li><li>Sexual stimuli → ACh causes ↑ NO → NO ↑ guanylate cyclase activity → ↑ conversion of GTP to cGMP → ↓ Ca concentrations of smooth muscle → vasodilation of corpora sinuses and penile arteries → erection occurs<ul><li><b>Mechanism affected by PDE5 inhibitors</b></li></ul></li><li>Sexual stimuli → ACh OR prostaglandin E ↑ activity of adenyl cyclase → ↑ conversion of ATP to cAMP → ↓ Ca concentrations of smooth muscle → vasodilation of corpora sinuses and penile arteries → erection occurs<ul><li><b>Mechanism affected by alprostadil</b></li></ul></li><li>[picture: NO → guanylate cyclase → GTP → cGMP (broken down by PDE-5 to GMP) → ↓ Ca²⁺ → smooth muscle relaxation → penile erection]</li></ul>",
            why: "<p>Two roads to the same end (↓ calcium → smooth muscle relaxes): <b>NO → guanylate cyclase → cGMP</b> (PDE-5 breaks cGMP down; <b>PDE-5 inhibitors</b> work here), and <b>PGE → adenylate cyclase → cAMP</b> (<b>alprostadil</b> works here). Memory: <b>G</b>MP for <b>G</b>uanylate and Viagra; <b>A</b>MP for <b>A</b>denylate and <b>A</b>lprostadil.</p>",
            q: [
              Q("Nitric oxide increases which enzyme's activity?", "Guanylate cyclase", ["Adenylate cyclase", "Aromatase", "5-alpha reductase"], "NO activates guanylate cyclase to make cGMP."),
              Q("Which second messenger does the PDE-5 inhibitor pathway raise?", "cGMP", ["cAMP", "IP3", "Calcium"], "PDE-5 inhibitors act on the NO-cGMP pathway."),
              Q("Which drug acts through adenylate cyclase and cAMP?", "Alprostadil", ["Sildenafil (Viagra)", "Tadalafil (Cialis)", "Vardenafil (Levitra)"], "Alprostadil (PGE1) raises cAMP through adenylate cyclase."),
              Q("What final change in smooth muscle causes vasodilation and erection in both pathways?", "Decreased intracellular calcium", ["Increased intracellular calcium", "Increased sodium", "Decreased potassium"], "Both pathways lower smooth muscle calcium.")
            ]
          }),
          S(68, "Physiology simplified", {
            why: "<p>One line: <b>stimulation → NO → ↑ cGMP → cavernous smooth muscle relaxes → more blood to the penis</b>.</p>",
            q: [
              Q("What is the simplified chain of erection?", "Stimulation → nitric oxide → more cGMP → cavernous smooth muscle relaxation → more penile blood flow", ["Stimulation → adrenaline → smooth muscle contraction → erection", "Testosterone → DHT → erection", "Stimulation → PDE-5 → more cGMP breakdown → erection"], "NO raises cGMP, which relaxes cavernous smooth muscle.")
            ]
          }),
          S(69, "Must-haves for an erection", {
            why: "<p>Two must-haves: <b>adequate arterial inflow</b> (oxygen to the corpora) and <b>enough nitric oxide synthase</b> to make NO. Blood flows from the <b>hypogastric arteries</b>, pressure rises in the corpora and <b>compresses the emissary veins</b> so blood can't leave (veno-occlusion).</p>",
            q: [
              Q("Which two things are MUST HAVES for erectile activity?", "Adequate arterial inflow and sufficient nitric oxide synthase", ["High testosterone and low prolactin", "Normal PSA and normal hematocrit", "Intact cremasteric reflex and REM sleep"], "The slide lists arterial inflow and nitric oxide synthase."),
              Q("What keeps blood in the penis during an erection?", "Rising intracavernosal pressure blocks venous outflow through the emissary veins", ["Contraction of the corpora", "A valve in the urethra", "Testosterone binding the veins"], "Pressure in the corpora prevents venous outflow."),
              Q("From which arterial system does blood flow to the erectile chambers?", "The hypogastric (internal iliac) arterial system", ["The femoral artery", "The inferior mesenteric artery", "The renal artery"], "Normal erections need flow from the hypogastric arteries.")
            ]
          })
        ],
        review: [
          Q("A man with a T8 spinal cord injury still has erections when touched but not from visual stimuli. Why?", "Reflex erections use the intact S2-S4 arc while psychogenic ones need the T11-L2 pathway from the brain", ["He has a vascular cause", "Low testosterone", "PDE-5 deficiency"], "Touch triggers the sacral reflex; psychogenic signals can't get down the cord (standard teaching)."),
          Q("A diabetic has damaged endothelium and less nitric oxide. Which pathway is impaired?", "NO-guanylate cyclase-cGMP", ["PGE-adenylate cyclase-cAMP", "Aromatase", "5-alpha reductase"], "Less NO means less cGMP."),
          Q("A man says he wakes with firm erections but can't get one with his partner. What does this suggest?", "The vascular and neural pathways work, so a psychogenic cause is likely", ["Severe arterial disease", "Spinal cord injury", "Venous leak only"], "Intact REM erections show the hardware works (standard teaching).")
        ]
      },
      /* ---------------------------------------------------------------- H */
      {
        id: "lo9", label: "LO 9", title: "Libido, ejaculatory disorders and premature ejaculation",
        objective: "Recall the definitions and common causes of decreased libido, premature ejaculation, and ejaculatory dysfunction and be able to summarize the treatment plan for each.",
        slides: [
          S(70, "Types of male sexual dysfunction", {
            pic: "<ul><li>Stock photos of couples</li></ul>",
            why: "<p>Three groups: <b>decreased libido</b>, <b>ED</b>, <b>ejaculatory disorders</b> (premature, delayed, anejaculation).</p>",
            q: [
              Q("Which three ejaculatory disorders are listed?", "Premature ejaculation, delayed ejaculation and anejaculation", ["Priapism, Peyronie and phimosis", "Hematospermia, dysuria and urgency", "Retrograde flow, hydrocele and varicocele"], "The slide lists premature, delayed and anejaculation.")
            ]
          }),
          S(71, "Decreased libido and ejaculatory dysfunction", {
            why: "<p><b>Low libido</b> rises with age and often comes with other sexual problems. Causes: <b>meds (SSRIs, anti-androgens, 5-alpha reductase inhibitors, opioids)</b>, alcohol and drugs, <b>depression</b>, relationship problems, fatigue, <b>low testosterone</b>. SSRIs ↑ serotonin and ↓ dopamine, which dulls arousal. <b>Ejaculatory dysfunction</b> = delayed → anejaculation, plus <b>retrograde ejaculation</b>.</p>",
            q: [
              Q("Which medication class is a common cause of decreased libido?", "SSRIs", ["Statins", "ACE inhibitors", "Proton pump inhibitors"], "SSRIs, anti-androgens, 5-ARIs and opioids lower libido."),
              Q("How do SSRIs lower sexual arousal, per the notes?", "They raise serotonin, which can lower dopamine", ["They lower serotonin", "They raise testosterone", "They block nitric oxide directly"], "Higher serotonin can reduce dopamine and arousal."),
              Q("Which is included under ejaculatory dysfunction?", "Retrograde ejaculation", ["Priapism", "Peyronie disease", "Phimosis"], "EjD spans delayed ejaculation, anejaculation and retrograde ejaculation.")
            ]
          }),
          S(72, "Premature ejaculation: definition", {
            why: "<p>PE needs all three: (1) ejaculation <b>always or nearly always within about 1 minute</b> of penetration (lifelong or a new bothersome change), (2) <b>can't delay</b> it on all or nearly all penetrations, <b>AND</b> (3) <b>negative personal consequences</b> (distress, frustration, avoiding intimacy).</p>",
            q: [
              Q("Premature ejaculation is ejaculation within approximately how long of penetration?", "1 minute", ["5 minutes", "10 minutes", "30 seconds is not enough for the definition"], "The definition uses about one minute."),
              Q("Which element must be present for the diagnosis of premature ejaculation?", "Negative personal consequences such as distress or avoidance", ["A low testosterone", "An abnormal NPT test", "Low semen volume"], "The definition requires distress or other negative consequences.")
            ]
          })
        ],
        review: [
          Q("A 45-year-old on sertraline for depression reports low libido. Which cause fits best?", "SSRI side effect (plus possible depression)", ["Low PSA", "Peyronie disease", "Venous leak"], "SSRIs and depression both cause low libido."),
          Q("A man ejaculates within 2 minutes but feels fine about it and his partner is satisfied. Does he meet the definition of PE?", "No, the definition requires about 1 minute, inability to delay and distress", ["Yes, any ejaculation under 5 minutes is PE", "Yes, because it is consistent", "Only if testosterone is low"], "All three parts, including distress, are needed."),
          Q("A man on finasteride for BPH reports decreased libido. What is the likely cause?", "5-alpha reductase inhibitor side effect", ["Prostate cancer", "Low cortisol", "Venous leak"], "5-alpha reductase inhibitors are listed causes of low libido.")
        ]
      },
      /* ---------------------------------------------------------------- I */
      {
        id: "lo8b", label: "LO 8, 10", title: "ED: definition, risk factors and causes",
        objective: "Recall the risk factors for erectile dysfunction. Given a clinical vignette, analyze the history and clinical clues to give a most likely cause of erectile dysfunction.",
        slides: [
          S(73, "Erectile dysfunction: definition and prevalence", {
            pic: "<ul><li>Massachusetts Male Aging Study chart: prevalence of mild, moderate and severe ED rising with age from 40 to 70; overall 52% (17.2% mild, 25.2% moderate, 9.6% complete)</li></ul>",
            why: "<p>ED = <b>consistent or recurrent</b> inability to get or keep an erection firm and long enough for intercourse. <b>52% of men 40-70</b>. <b>ED is the most common male sexual problem.</b></p>",
            q: [
              Q("What is the prevalence of ED in men aged 40-70?", "52%", ["5%", "20%", "90%"], "The Massachusetts Male Aging Study found 52%."),
              Q("What is the most common sexual problem in men?", "Erectile dysfunction", ["Premature ejaculation", "Decreased libido", "Anejaculation"], "The slide says ED is the most common."),
              Q("Which wording matches the definition of ED?", "Consistent or recurrent inability to get or keep an erection sufficient for intercourse", ["A single failed erection", "Ejaculation within 1 minute", "Pain with erection"], "ED is consistent or recurrent inability to acquire or sustain an adequate erection.")
            ]
          }),
          S(74, "Picture: ED cartoon", {
            pic: "<ul><li>Joke image: \"Hey Bill, could you pose for a picture?\" \"Of course, Frank. What are you gonna use it for?\" over a stock photo on an Erectile Dysfunction: Taking Control pamphlet</li></ul>",
            why: "<p>A light break: stock models on ED pamphlets. The real point is that ED is common and patients may be embarrassed to bring it up, so ask.</p>"
          }),
          S(75, "ED risk factors", {
            why: "<p>Risk ↑: <b>age, obesity, smoking, alcohol, sedentary life</b>, comorbidities (<b>DM, HTN, dyslipidemia, CVD, OSA, treated prostate cancer</b>), meds (<b>SSRIs, spironolactone, clonidine, methyldopa, thiazides, ketoconazole, cimetidine</b>), maybe cycling. Risk ↓: <b>exercise, regular sex, healthy weight</b>.</p>",
            q: [
              Q("Which antihypertensives are listed as causes of ED?", "Thiazide diuretics, spironolactone and sympathetic blockers like clonidine", ["Amlodipine only", "No antihypertensives cause ED", "ACE inhibitors only"], "Thiazides, spironolactone, clonidine and methyldopa are listed."),
              Q("Which factor DECREASES the risk of ED?", "Regular exercise", ["Smoking", "Watching TV", "Obesity"], "Exercise, regular sex and a healthy weight lower risk."),
              Q("Which H2 blocker is listed as a cause of ED?", "Cimetidine", ["Famotidine", "Omeprazole", "Ranitidine is the only one"], "Cimetidine is on the list."),
              Q("Which sleep disorder is a comorbid risk factor for ED?", "Obstructive sleep apnea", ["Narcolepsy", "Insomnia only", "Restless legs"], "OSA is listed among comorbidities.")
            ]
          }),
          S(76, "Medication classes that cause ED", {
            pic: "<ul><li><b>Anticholinergics</b> (antihistamines, anti-Parkinson drugs, TCAs, phenothiazines): anticholinergic activity</li><li><b>Dopamine antagonists</b>: increase prolactin → inhibit testicular testosterone production → decreased libido</li><li><b>Estrogens, antiandrogens</b>: suppress testosterone-mediated stimulation of libido</li><li><b>CNS depressants</b>: suppress perception of psychogenic stimuli</li><li><b>Agents that decrease blood flow (diuretics, antihypertensive medications)</b> (in red): reduce arteriolar flow to the corpora</li><li><b>Miscellaneous</b>: 5α-reductase inhibitors, lithium, gemfibrozil, interferon, MAO inhibitors</li></ul>",
            why: "<p>Learn each drug class by <b>how</b> it causes ED: anticholinergics block ACh; <b>dopamine antagonists raise prolactin</b> → low testosterone; estrogens/antiandrogens cut libido; CNS depressants blunt psychogenic stimuli; <b>diuretics and antihypertensives reduce flow to the corpora</b> (highlighted in red).</p>",
            q: [
              Q("How do dopamine antagonists cause ED?", "They raise prolactin, which inhibits testicular testosterone and lowers libido", ["They block nitric oxide", "They reduce arterial flow", "They are anticholinergic"], "Dopamine antagonists increase prolactin and suppress testosterone."),
              Q("How do diuretics and antihypertensives cause ED, per the table?", "They reduce arteriolar flow to the corpora", ["They raise prolactin", "They are anticholinergic", "They block 5-alpha reductase"], "Lower pressure reduces arteriolar flow into the corpora."),
              Q("Which drug class causes ED through anticholinergic activity?", "Tricyclic antidepressants", ["Thiazides", "Estrogens", "Opioids"], "TCAs, antihistamines, anti-Parkinson drugs and phenothiazines are anticholinergic.")
            ]
          }),
          S(77, "Etiologies of ED", {
            pic: "<ul><li><b>Vascular</b>: cardiovascular disease, hypertension, diabetes, hyperlipidemia, smoking, major surgery (radical prostatectomy) or radiotherapy (pelvis or retroperitoneum)</li><li><b>Neurologic</b>: spinal cord and brain injuries, Parkinson disease, Alzheimer disease, multiple sclerosis, stroke, major surgery (radical prostatectomy) or radiotherapy of the prostate</li><li><b>Local penile (cavernous) factors</b>: Peyronie disease, cavernous fibrosis, penile fracture</li><li><b>Hormonal</b>: hypogonadism, hyperprolactinemia, hyper- and hypothyroidism, hyper- and hypocortisolism</li><li><b>Drug induced</b>: antihypertensives, antidepressants, antipsychotics, antiandrogens, recreational drugs, alcohol</li><li><b>Psychogenic</b>: performance-related anxiety, traumatic past experiences, relationship problems, anxiety, depression, stress</li><li>ED is organic, psychogenic, or mixed; it usually develops from a mix of both</li></ul>",
            why: "<p>Six buckets: <b>vascular</b> (most common, standard teaching), <b>neurologic</b>, <b>local penile</b> (Peyronie, fracture), <b>hormonal</b> (low T, high prolactin, thyroid, cortisol), <b>drugs</b>, <b>psychogenic</b>. Most ED is <b>mixed</b> organic and psychogenic.</p>",
            q: [
              Q("Peyronie disease causes ED through which category?", "Local penile (cavernous) factors", ["Hormonal", "Neurologic", "Psychogenic"], "Peyronie disease is a local penile factor."),
              Q("Radical prostatectomy can cause ED through which two categories?", "Vascular and neurologic", ["Hormonal and psychogenic", "Drug and local penile", "Hormonal only"], "Major pelvic surgery is listed under both vascular and neurologic."),
              Q("Hyperprolactinemia causes ED through which category?", "Hormonal", ["Vascular", "Local penile", "Neurologic"], "Hyperprolactinemia is a hormonal cause."),
              Q("Most ED develops from:", "A mix of organic and psychogenic factors", ["Purely psychogenic causes", "Purely hormonal causes", "Only medications"], "The table says ED usually develops from a mix.")
            ]
          })
        ],
        review: [
          Q("A 62-year-old smoker with diabetes, hypertension and claudication has gradual ED and no morning erections. Most likely cause?", "Vascular", ["Psychogenic", "Hormonal from prolactinoma", "Local penile from fracture"], "Atherosclerotic risk factors with gradual loss of all erections point to vascular ED."),
          Q("A 28-year-old has sudden ED with a new partner but normal morning erections. Most likely cause?", "Psychogenic (performance anxiety)", ["Vascular", "Neurologic", "Hypogonadism"], "Sudden onset with intact morning erections suggests psychogenic ED."),
          Q("A man started on haloperidol develops low libido and ED. Which mechanism fits?", "Dopamine antagonism raising prolactin", ["Anticholinergic effect only", "Reduced arterial flow", "Peyronie plaque"], "Dopamine antagonists raise prolactin and suppress testosterone."),
          Q("A man with multiple sclerosis develops ED. Which category is it?", "Neurologic", ["Vascular", "Local penile", "Drug induced"], "MS is a neurologic cause.")
        ]
      },
      /* ---------------------------------------------------------------- J */
      {
        id: "lo11", label: "LO 10-11", title: "ED evaluation: history, exam, labs, tests and the heart",
        objective: "Given a clinical vignette, analyze the history and clinical clues to give a most likely cause of erectile dysfunction. Recognize an erectile dysfunction patient case, order the appropriate workup.",
        slides: [
          S(78, "ED history", {
            pic: "<ul><li>Intimacy photo</li></ul>",
            why: "<p>History: <b>libido</b>, sexual history, <b>how fast it started</b>, risk factors and causes, relationship conflict, <b>reversible causes</b> (meds!), and <b>nocturnal/morning erections</b>. Sudden onset suggests psychogenic; gradual suggests organic (standard teaching).</p>",
            q: [
              Q("Which history item helps separate psychogenic from organic ED?", "Presence of nocturnal or morning erections", ["Hair color", "Handedness", "Blood type"], "Nocturnal erections show the organic pathways work."),
              Q("Which history element is on the slide?", "Rapidity of onset of ED", ["Childhood vaccination record", "Family history of asthma", "Diet preference"], "The slide lists rapidity of onset.")
            ]
          }),
          S(79, "Picture: evaluation of ED (European Association of Urology)", {
            pic: "<ul><li>Algorithm: patient with ED (self-reported) → medical and psychosexual history (use validated instruments, IIEF) → identify other medical problems, identify common causes of ED, identify reversible risk factors, assess psychosocial status → focused physical exam (penile deformities, prostatic disease, signs of hypogonadism, cardiovascular and neurologic status) → lab tests (glucose and lipid profiles if not assessed in the last 12 months; total testosterone, morning ×2; free testosterone if indicated)</li><li>Notes: patients may need fasting glucose or A1c and lipid profile if not recently assessed; hormonal tests include a morning total testosterone; the minimum testosterone to maintain an erection is low, and ED is usually a symptom of more severe hypogonadism; the correlation between testosterone and erectile function is poor at levels of 8 nmol/L (230 ng/dL) or more</li></ul>",
            why: "<p>The EAU algorithm: <b>history with a validated tool (IIEF)</b> → <b>focused exam</b> (penile deformity, prostate, hypogonadism signs, CV and neuro) → <b>labs</b> (glucose/A1c and lipids if not done in 12 months; morning total testosterone).</p>",
            q: [
              Q("Which validated questionnaire is used in the ED history?", "The IIEF (International Index of Erectile Function)", ["The PHQ-9", "The AUA symptom index only", "The CAGE questionnaire"], "The algorithm uses validated instruments such as the IIEF."),
              Q("In the ED algorithm, glucose and lipid profiles are checked if not done within:", "12 months", ["1 week", "5 years", "10 years"], "Check them if not assessed in the last 12 months.")
            ]
          }),
          S(80, "Picture: IIEF-5 questionnaire", {
            pic: "<ul><li>IIEF-5 (over the past six months), 5 questions scored 1-5: confidence to get and keep an erection; erections hard enough for penetration; ability to maintain after penetration; difficulty maintaining to completion; satisfaction with intercourse</li><li>Total score: 1-7 severe ED; 8-11 moderate; 12-16 mild-moderate; 17-21 mild; 22-25 no ED</li></ul>",
            why: "<p>The <b>IIEF-5</b> scores 5 questions out of 25 over the last 6 months. <b>22-25 = no ED</b>; <b>1-7 = severe</b>. It grades severity and tracks response to treatment.</p>",
            q: [
              Q("On the IIEF-5, which score range means no ED?", "22-25", ["1-7", "8-11", "12-16"], "A score of 22-25 indicates no ED."),
              Q("On the IIEF-5, a score of 5 means:", "Severe ED", ["No ED", "Mild ED", "Mild to moderate ED"], "Scores of 1-7 indicate severe ED.")
            ]
          }),
          S(81, "Erectile reserve: spontaneous and nocturnal erections", {
            why: "<p><b>Spontaneous erections present → think psychological</b>, vascular and neurologic causes unlikely. Ask about night or morning erections; if unclear, order <b>NPT testing</b>. <b>Complete loss of nocturnal erections → neurologic or vascular disease.</b> <b>Can get but can't keep</b> (nonsustained) → most often <b>anxiety or venous leak</b>.</p>",
            q: [
              Q("A man still has spontaneous erections. Which cause becomes more likely?", "Psychological", ["Vascular", "Neurologic", "Hormonal"], "Spontaneous erections make vascular and neurologic causes unlikely."),
              Q("Complete loss of nocturnal erections suggests:", "Neurologic or vascular disease", ["Performance anxiety", "Relationship conflict", "Normal aging only"], "Absent nocturnal erections occur in neurologic or vascular disease."),
              Q("Nonsustained erections are most commonly due to:", "Anxiety or venous leak", ["Arterial occlusion only", "Hyperprolactinemia", "Peyronie disease"], "Nonsustained erections are most often anxiety or venous leak.")
            ]
          }),
          S(82, "ED physical exam", {
            why: "<p>Check <b>femoral and peripheral pulses</b> (normal pulses + <b>femoral bruit</b> = possible pelvic arterial occlusion). Feel for <b>Peyronie plaques</b>. Look for <b>hypogonadism</b> (hair loss, gynecomastia, small testes). Test the <b>cremasteric reflex</b> (checks the <b>T11-L2</b> erection center). Check <b>visual fields</b> (pituitary tumor).</p>",
            q: [
              Q("The cremasteric reflex tests the integrity of which erection center?", "Thoracolumbar T11-L2", ["Sacral S2-S4", "Cervical C5-C7", "Lumbar L4-L5"], "It indexes the thoracolumbar erection center T11-L2."),
              Q("Normal pulses but a femoral bruit in a man with ED suggests:", "Possible pelvic arterial occlusion", ["Venous leak", "Hypogonadism", "Psychogenic ED"], "A femoral bruit implies pelvic blood flow obstruction."),
              Q("Why check visual fields in a man with ED?", "To look for a pituitary tumor causing hypogonadism", ["To check for diabetic retinopathy only", "To test for PDE-5 side effects", "To screen for glaucoma"], "Visual field defects occur in hypogonadal men with pituitary tumors.")
            ]
          }),
          S(83, "ED labs", {
            why: "<p>Labs: <b>fasting glucose/A1c</b>, <b>CBC</b>, <b>CMP</b> (liver, kidney), <b>TSH</b>, <b>lipid panel</b> (cardiac risk), <b>total testosterone</b> (more hormone tests as in the hypogonadism workup).</p>",
            q: [
              Q("Which test is on the standard ED lab list?", "TSH", ["PSA only", "Urine drug screen only", "Karyotype"], "The list includes glucose/A1c, CBC, CMP, TSH, lipids and testosterone."),
              Q("Why is a lipid panel ordered in ED?", "To assess cardiac risk factors", ["To diagnose Peyronie disease", "To measure testosterone", "To check for priapism"], "Lipids assess cardiac risk, which ED shares.")
            ]
          }),
          S(84, "Nocturnal penile tumescence testing", {
            why: "<p><b>NPT</b> = home device counting number, tumescence and rigidity of erections during sleep. Used to sort <b>psychogenic</b> (NPT <b>normal</b>) from <b>organic</b> (NPT <b>impaired</b>). Hypogonadal ED varies: nocturnal erections may occur but lack rigidity.</p>",
            q: [
              Q("In psychogenic ED, the NPT test is:", "Normal", ["Impaired", "Absent", "Unreadable"], "Psychogenic ED has normal nocturnal erections."),
              Q("What is NPT testing mainly used to distinguish?", "Psychogenic from organic ED", ["Primary from secondary hypogonadism", "Gonorrhea from chlamydia", "BPH from prostate cancer"], "NPT helps separate psychogenic from organic ED."),
              Q("In organic ED, the NPT test is likely:", "Impaired", ["Normal", "Exaggerated", "Not useful"], "Organic ED likely shows impaired NPT.")
            ]
          }),
          S(85, "Duplex Doppler and penile ultrasound", {
            why: "<p><b>Duplex Doppler</b> (or angiography) after an induced artificial erection: <b>peak systolic velocity</b> (arterial insufficiency) and <b>end diastolic velocity</b> (venous leak). Other ultrasound uses: <b>penile trauma, priapism, Peyronie, failed PDE-5</b>. <b>Refer</b>, since it's technically hard.</p>",
            q: [
              Q("On duplex Doppler, which measurement reflects arterial insufficiency?", "Peak systolic velocity", ["Hematocrit", "End-tidal CO2", "Postvoid residual"], "Peak systolic velocity assesses arterial inflow."),
              Q("Which is an indication for penile ultrasound besides ED workup?", "Lack of response to PDE-5 inhibitors", ["Routine yearly screening", "Low libido alone", "Premature ejaculation"], "Penile trauma, priapism, Peyronie and failed PDE-5 are listed."),
              Q("What do you do before duplex Doppler imaging is performed?", "An artificial erection is induced", ["The patient fasts 24 hours", "The bladder is emptied by catheter", "Testosterone is given"], "An artificial erection is induced, then velocities are measured.")
            ]
          }),
          S(86, "Testing in PE and retrograde ejaculation", {
            why: "<p><b>PE: usually no testing.</b> <b>Retrograde ejaculation</b>: often found during infertility workup: <b>low semen volume, azoospermia, normal FSH/LH/testosterone</b> → <b>sperm in post-ejaculatory urine</b> proves RE. No sperm in the urine → obstructive azoospermia or impaired spermatogenesis.</p>",
            q: [
              Q("Which finding proves retrograde ejaculation?", "Sperm in a post-ejaculatory urine sample", ["High FSH", "Low testosterone", "Abnormal NPT"], "Sperm in post-ejaculatory urine confirms RE."),
              Q("What testing does premature ejaculation usually need?", "None", ["Karyotype", "Duplex Doppler", "Pituitary MRI"], "PE usually requires no testing."),
              Q("A man with low semen volume, azoospermia and normal hormones has NO sperm in his post-ejaculatory urine. What does this suggest?", "Obstructive azoospermia or impaired spermatogenesis", ["Retrograde ejaculation", "Premature ejaculation", "Normal fertility"], "Without urinary sperm, think obstruction or impaired spermatogenesis.")
            ]
          }),
          S(87, "ED and cardiovascular disease", {
            why: "<p>ED and CVD share risk factors, and <b>ED predicts later cardiac events</b>. Men with no obvious cause and no coronary symptoms should be <b>screened for CVD before sexual dysfunction treatment</b>. <b>High risk → cardiology</b> before therapy; <b>intermediate risk → exercise stress test</b> first.</p>",
            q: [
              Q("An intermediate cardiac risk man with ED should have what before ED therapy?", "An exercise stress test", ["No evaluation", "Cardiac catheterization", "Echocardiogram only"], "Intermediate risk gets an exercise stress test first."),
              Q("A high cardiac risk man with ED should have what before ED therapy?", "Cardiology evaluation", ["Exercise stress test only", "No evaluation", "Start sildenafil immediately"], "High risk men see cardiology before ED therapy."),
              Q("Men with ED are at higher risk of what?", "Subsequent cardiovascular events", ["Kidney stones", "Testicular cancer", "Hypothyroidism"], "ED predicts later cardiovascular events.")
            ]
          }),
          S(88, "CAD risk factors", {
            why: "<p>CAD risk factors to screen: <b>high LDL, low HDL, high BP, family history, diabetes, smoking, obesity</b>, post-menopause in women, <b>age over 45 in men</b>.</p>",
            q: [
              Q("At what age does male sex become a CAD risk factor on the slide?", "Older than 45", ["Older than 25", "Older than 65", "Older than 80"], "The slide lists being older than 45 for men.")
            ]
          })
        ],
        review: [
          Q("A 58-year-old with ED, no chest pain, but diabetes, hypertension and smoking. What should happen before starting ED therapy?", "Cardiac risk stratification and appropriate screening", ["Start tadalafil immediately", "Testicular biopsy", "Karyotype"], "ED predicts CVD, so screen and risk stratify first."),
          Q("A man with ED says he still wakes with erections. NPT testing is normal. What is the likely cause?", "Psychogenic", ["Vascular", "Neurologic", "Severe hypogonadism"], "Normal NPT points to psychogenic ED."),
          Q("A 40-year-old has ED, low libido, headaches and a visual field defect. What workup is key?", "Testosterone, LH/FSH and prolactin, then pituitary MRI", ["NPT testing only", "Penile Doppler only", "Exercise stress test only"], "Visual field defects suggest a pituitary tumor with hypogonadism."),
          Q("A man can get an erection but loses it quickly. What are the most common causes?", "Anxiety or venous leak", ["Arterial occlusion only", "Spinal cord injury", "Hyperthyroidism"], "Nonsustained erections are most often anxiety or venous leak."),
          Q("Which lab panel fits an ED workup?", "Fasting glucose/A1c, CBC, CMP, TSH, lipids and total testosterone", ["PSA and karyotype only", "Urine culture and semen analysis only", "Troponin and BNP"], "That is the lab list from the deck.")
        ]
      },
      /* ---------------------------------------------------------------- K */
      {
        id: "lo9b", label: "LO 9", title: "Treating low libido and ejaculatory disorders",
        objective: "Recall the definitions and common causes of decreased libido, premature ejaculation, and ejaculatory dysfunction and be able to summarize the treatment plan for each.",
        slides: [
          S(89, "Treating decreased libido", {
            why: "<p>Treat the cause: <b>psychological → psychotherapy</b>; <b>low T → testosterone</b>; other sexual problems (ED, PE, Peyronie) → treat them; <b>SSRI</b> → lower the dose or switch to <b>bupropion (Wellbutrin)</b> or <b>mirtazapine (Remeron)</b>; <b>chronic opioids</b> → weigh pros and cons; <b>5-ARI for BPH</b> → maybe stop and try another; partner issues → counseling; <b>alcoholism → rehab</b>.</p>",
            q: [
              Q("Which antidepressants are less likely to cause sexual side effects?", "Bupropion (Wellbutrin) and mirtazapine (Remeron)", ["Paroxetine (Paxil) and sertraline (Zoloft)", "Fluoxetine (Prozac) and citalopram (Celexa)", "Amitriptyline (Elavil) and nortriptyline (Pamelor)"], "Bupropion and mirtazapine are less likely to cause problems."),
              Q("What is the brand name of bupropion?", "Wellbutrin", ["Remeron", "Paxil", "Zoloft"], "Bupropion is Wellbutrin."),
              Q("What is the brand name of mirtazapine?", "Remeron", ["Wellbutrin", "Desyrel", "Effexor"], "Mirtazapine is Remeron."),
              Q("A man with low libido from low testosterone should be treated with:", "Testosterone replacement therapy", ["Bupropion", "Lidocaine-prilocaine spray", "A vacuum device"], "Low testosterone is treated with replacement.")
            ]
          }),
          S(90, "Treating premature ejaculation", {
            why: "<p>Mainstays: <b>SSRIs</b>, <b>topical anesthetics</b>, <b>psychotherapy</b> (if psychogenic or relationship factors). <b>Paroxetine (Paxil) is first line</b> among SSRIs. <b>Lidocaine-prilocaine spray</b> on the glans <b>5 minutes before</b> sex improves latency, control and satisfaction. Add a <b>PDE-5 inhibitor</b> if he also has ED.</p>",
            q: [
              Q("Which SSRI is first line for premature ejaculation?", "Paroxetine (Paxil)", ["Bupropion (Wellbutrin)", "Mirtazapine (Remeron)", "Trazodone (Desyrel)"], "Paroxetine is first line for PE."),
              Q("What is the brand name of paroxetine?", "Paxil", ["Prozac", "Zoloft", "Celexa"], "Paroxetine is Paxil."),
              Q("When is lidocaine-prilocaine spray applied for PE?", "To the glans 5 minutes before intercourse", ["Orally 1 hour before", "To the scrotum nightly", "Into the urethra"], "It is applied to the glans five minutes before."),
              Q("When is a PDE-5 inhibitor used for premature ejaculation?", "When the patient also has coexisting ED", ["Always as first line", "Never", "Only with retrograde ejaculation"], "PDE-5 inhibitors help PE if ED coexists.")
            ]
          })
        ],
        review: [
          Q("A man with premature ejaculation and no ED wants a daily pill. Which is first line?", "Paroxetine (Paxil)", ["Sildenafil (Viagra)", "Testosterone gel (AndroGel)", "Alprostadil (Caverject)"], "Paroxetine is first-line SSRI therapy for PE."),
          Q("A man on fluoxetine for depression has low libido and wants to keep treating his depression. What is an option?", "Lower the SSRI dose or switch to bupropion (Wellbutrin)", ["Add paroxetine", "Stop all antidepressants", "Start finasteride"], "Bupropion and mirtazapine are less likely to cause sexual problems."),
          Q("A man with PE prefers not to take a daily pill. Which on-demand option is in the deck?", "Lidocaine-prilocaine spray to the glans before intercourse", ["Testosterone pellets", "A penile prosthesis", "Aveed injection"], "Topical anesthetic spray improves ejaculatory latency.")
        ]
      },
      /* ---------------------------------------------------------------- L */
      {
        id: "lo11b", label: "LO 11", title: "ED treatment plan: the step ladder",
        objective: "Recognize an erectile dysfunction patient case, order the appropriate workup, and construct a treatment plan based on history, symptoms, and physical exam findings.",
        slides: [
          S(91, "Overview of the ED treatment approach", {
            why: "<p>Steps: <b>find the cause</b> (meds, comorbidities) → <b>treat risk factors</b> (smoking, obesity, HTN, lipids, psych) → <b>PDE-5 inhibitors</b> (+ treat low T if no contraindication) → if PDE-5 fails: <b>vacuum device, penile self-injection, intraurethral alprostadil</b> → if those fail: <b>penile prosthesis</b> or <b>penile revascularization</b> (no venous surgery).</p>",
            q: [
              Q("What is first-line medical therapy for ED?", "PDE-5 inhibitors", ["Penile prosthesis", "Intracavernosal alprostadil", "Vacuum device"], "PDE-5 inhibitors are first-line medical therapy."),
              Q("Which options are second line after PDE-5 failure?", "Vacuum devices, penile self-injection and intraurethral alprostadil", ["Penile prosthesis and revascularization", "Testosterone pellets and hCG", "SSRIs and lidocaine spray"], "Those three are the second-line therapies."),
              Q("Which options are third line for ED?", "Penile prosthesis or penile revascularization", ["PDE-5 inhibitors", "Vacuum devices", "Intraurethral alprostadil"], "Surgery is reserved for failure of first and second line.")
            ]
          }),
          S(92, "Picture: management of the patient with ED", {
            pic: "<ul><li>First-line therapies: oral ED therapies (PDE-5 inhibitors)</li><li>Second-line therapies: urethral suppository, injectable (alprostadil), vacuum pump</li><li>Third-line therapies: penile implant or corrective vascular surgery</li><li>Market research: about 75% of patients receiving ED treatment receive PDE-5 inhibitors; about 20% use second-line therapies; 6% or so undergo surgical management</li></ul>",
            why: "<p>The ladder in one picture: <b>pills → suppository/injection/pump → implant or vascular surgery</b>. About 75% of treated men are on PDE-5 inhibitors.</p>",
            q: [
              Q("About what percent of men treated for ED are on PDE-5 inhibitors?", "About 75%", ["About 6%", "About 20%", "About 99%"], "Market research shows about 75% use PDE-5 inhibitors.")
            ]
          }),
          S(93, "Lifestyle changes for ED", {
            why: "<p><b>Weight loss and more activity</b> (gastric bypass in the right patient may improve erections and testosterone), <b>CPAP for OSA</b>, <b>stop smoking</b>, treat cardiovascular disease.</p>",
            q: [
              Q("Which OSA treatment is a lifestyle step for ED?", "CPAP", ["Sildenafil", "Testosterone", "Uvulectomy as first line"], "CPAP for OSA patients is listed."),
              Q("Which surgery may improve erectile function and testosterone in the right obese patient?", "Gastric bypass", ["Vasectomy", "TURP", "Appendectomy"], "The slide says gastric bypass may help in the right patient.")
            ]
          })
        ],
        review: [
          Q("A 55-year-old smoker with obesity and new ED, no nitrates, normal cardiac screen. What is the best initial plan?", "Lifestyle changes plus a PDE-5 inhibitor", ["Penile prosthesis", "Intracavernosal alprostadil first", "Penile revascularization"], "Treat risk factors and start first-line PDE-5 therapy."),
          Q("A man's ED persists despite correct use of several PDE-5 inhibitors. What is next?", "A vacuum device, penile self-injection or intraurethral alprostadil", ["Penile prosthesis immediately", "Stop all treatment", "Higher testosterone above normal"], "Second-line options follow PDE-5 failure."),
          Q("A man fails pills, injections, MUSE and a vacuum device. What remains?", "Penile prosthesis (or revascularization if he meets strict criteria)", ["Restart sildenafil at a lower dose", "Testosterone pellets", "SSRIs"], "Surgery is third line after first and second line fail.")
        ]
      },
      /* ---------------------------------------------------------------- M */
      {
        id: "lo12", label: "LO 12", title: "PDE-5 inhibitors",
        objective: "Recall the MOA, pharmacokinetics, patient education, adverse effects, and contraindications associated with PDE-5 inhibitors.",
        slides: [
          S(94, "PDE-5 inhibitors: first line and how they work", {
            pic: "<ul><li>Diagram: NO → guanylate cyclase → GTP → cGMP → (PDE-5 breaks it to GMP) → ↓ Ca²⁺ → smooth muscle relaxation → penile erection</li></ul>",
            why: "<p>First line for ED because they work, are easy and well tolerated. MOA (underlined on the slide): <b>nonhydrolyzable analog of cGMP</b>: they <b>block PDE-5 from breaking down cGMP</b>, so cGMP stays high and the erection holds. They <b>need sexual stimulation</b> to make NO in the first place.</p>",
            q: [
              Q("What is the mechanism of PDE-5 inhibitors?", "They decrease the breakdown (catabolism) of cGMP", ["They increase cAMP via adenylate cyclase", "They release nitric oxide directly", "They raise testosterone"], "As cGMP analogs they block PDE-5 from degrading cGMP."),
              Q("Why are PDE-5 inhibitors first line for ED?", "Efficacy, ease of use and favorable side effect profile", ["They are the cheapest surgery", "They cure the underlying vascular disease", "They require no sexual stimulation"], "The slide cites efficacy, ease of use and few side effects."),
              Q("The slide describes PDE-5 inhibitors as which kind of molecule?", "Nonhydrolyzable analogs of cGMP", ["Prostaglandin E1 analogs", "Nitric oxide donors", "Testosterone esters"], "They are nonhydrolyzable cGMP analogs.")
            ]
          }),
          S(95, "PDE-5 drugs: brand names and dosing", {
            pic: "<ul><li><b>Sildenafil</b> (Viagra): 25-100 mg 1 hour before intercourse; limit to one dose per day</li><li><b>Vardenafil</b> (Levitra): 5-20 mg 1 hour before intercourse; limit to one dose per day. (Staxyn): 10 mg tablet dissolved on the tongue 1 hour before intercourse; limit 1 dose per day</li><li><b>Tadalafil</b> (Cialis): 10-20 mg before intercourse OR 2.5-5 mg once daily; limit to one dose per day for both indications</li><li><b>Avanafil</b> (Stendra): 50-200 mg orally 30 min before intercourse</li></ul>",
            why: "<p>Brand ⇄ generic: <b>Viagra = sildenafil</b>, <b>Levitra = vardenafil</b> (<b>Staxyn</b> = vardenafil dissolving tablet), <b>Cialis = tadalafil</b> (the only one with a <b>daily</b> low-dose option), <b>Stendra = avanafil</b> (fastest, <b>30 min</b>). All: <b>one dose per day max</b>. Memory: <b>V</b>iagra/<b>S</b>ildenafil = \"<b>S</b>ee blue\", <b>C</b>ialis = \"<b>C</b>ontinuous\" (lasts 36 h).</p>",
            q: [
              Q("What is the generic name of Viagra?", "Sildenafil", ["Tadalafil", "Vardenafil", "Avanafil"], "Viagra is sildenafil."),
              Q("What is the generic name of Cialis?", "Tadalafil", ["Sildenafil", "Vardenafil", "Avanafil"], "Cialis is tadalafil."),
              Q("What is the generic name of Levitra?", "Vardenafil", ["Tadalafil", "Sildenafil", "Avanafil"], "Levitra is vardenafil."),
              Q("What is the generic name of Stendra?", "Avanafil", ["Vardenafil", "Tadalafil", "Sildenafil"], "Stendra is avanafil."),
              Q("Which PDE-5 inhibitor is offered as a low-dose once-daily option?", "Tadalafil (Cialis)", ["Sildenafil (Viagra)", "Avanafil (Stendra)", "Vardenafil (Staxyn)"], "Tadalafil can be taken 2.5-5 mg once daily."),
              Q("Staxyn is an orally dissolving tablet of which drug?", "Vardenafil", ["Sildenafil", "Tadalafil", "Avanafil"], "Staxyn is vardenafil dissolved on the tongue.")
            ]
          }),
          S(96, "PDE-5 adverse effects", {
            why: "<p>Well tolerated. From <b>vasodilation</b>: <b>headache, flushing</b>, <b>hypotension</b> (BP drops 8-10 mmHg for about 4 h). Off-target: <b>PDE-6 in rods and cones → blurred vision, cyanopsia (blue vision)</b>: worst with <b>sildenafil</b>. <b>PDE-11 in striated muscle → myalgia</b>: worst with <b>tadalafil</b>.</p>",
            q: [
              Q("Which PDE-5 inhibitor most often causes blue-tinged vision (cyanopsia)?", "Sildenafil (Viagra)", ["Tadalafil (Cialis)", "Avanafil (Stendra)", "Vardenafil (Levitra)"], "Sildenafil inhibits PDE-6 in the retina the most."),
              Q("Which PDE-5 inhibitor most often causes myalgia?", "Tadalafil (Cialis)", ["Sildenafil (Viagra)", "Vardenafil (Levitra)", "Avanafil (Stendra)"], "Tadalafil inhibits PDE-11 in striated muscle."),
              Q("Visual side effects of PDE-5 inhibitors come from inhibiting which isoenzyme?", "PDE-6", ["PDE-11", "PDE-3", "PDE-4"], "PDE-6 is in the rods and cones."),
              Q("By about how much do PDE-5 inhibitors lower blood pressure?", "8-10 mmHg for about 4 hours", ["40-50 mmHg for a day", "1-2 mmHg briefly", "They raise blood pressure"], "BP falls 8-10 mmHg for about 4 hours."),
              Q("Headache and flushing from PDE-5 inhibitors are caused by:", "Vasodilation", ["PDE-11 inhibition", "Hypertension", "Hepatotoxicity"], "Headache and flushing come from vasodilation.")
            ]
          }),
          S(97, "Effectiveness and patient education", {
            why: "<p>Sildenafil improves erections in <b>63-82%</b> (dose related). All PDE-5s are about <b>equal in efficacy</b>. Teach: <b>sexual stimulation is needed</b>, try <b>5-8 doses before calling it a failure</b>, <b>avoid excess alcohol</b>, treat DM, HTN, lipids.</p>",
            q: [
              Q("How many doses should a patient try before declaring a PDE-5 inhibitor a failure?", "5-8 doses", ["1 dose", "2 doses", "20-30 doses"], "Try 5-8 doses before calling it a failure."),
              Q("Which patient education point is needed for PDE-5 inhibitors to work?", "Sexual stimulation is required", ["Take on an empty stomach always", "Take with grapefruit juice", "Take nightly regardless of activity"], "They need stimulation to start the NO pathway."),
              Q("How do the PDE-5 inhibitors compare in efficacy?", "About equal", ["Tadalafil is twice as effective", "Avanafil is the only effective one", "Sildenafil is ineffective"], "The PDE-5s appear equal in efficacy."),
              Q("Which should a patient avoid with PDE-5 inhibitors to help them work?", "Excess alcohol", ["Exercise", "Water", "Sleep"], "Excess alcohol is listed in patient education.")
            ]
          }),
          S(98, "Duration and clinical debates", {
            why: "<p>Effective for <b>up to 5 years</b> but some men lose response. Debated fixes: <b>switch</b> to another PDE-5, <b>higher doses</b> (sildenafil 200 mg), or <b>sildenafil + alprostadil</b> combination (better results without more side effects).</p>",
            q: [
              Q("For how long have PDE-5 inhibitors been shown effective?", "Up to 5 years", ["Up to 1 month", "Up to 6 months", "Lifelong, proven over 30 years"], "They have been effective up to 5 years."),
              Q("Which combination can improve symptoms without additional adverse effects?", "Sildenafil with alprostadil", ["Sildenafil with nitroglycerin", "Tadalafil with isosorbide", "Sildenafil with testosterone undecanoate always"], "Combining sildenafil and alprostadil can help.")
            ]
          }),
          S(99, "Pharmacokinetics", {
            pic: "<ul><li>Sildenafil: inhibits PDE6 yes; PDE11 no; onset 30 min; duration 4 h; bioavailability 40%; food ↓ absorption yes; half-life 3.7 h</li><li>Vardenafil (Levitra/Staxyn): PDE6 minimal; PDE11 no; onset 30/60 min; duration 4-5/4-6 h; bioavailability 15/21-24%; food yes/no; half-life 4.4-4.8/4-6 h</li><li>Tadalafil: PDE6 no; PDE11 yes; onset 45 min; duration 24-36 h (in red); bioavailability N/A; food no; half-life 18 h</li><li>Avanafil: PDE6 minimal; PDE11 minimal; onset 30-45 min; duration 4-5 h; bioavailability 15%; food no; half-life 4-5 h</li></ul>",
            why: "<p>The standout: <b>tadalafil (Cialis) lasts 24-36 h</b> (half-life 18 h), so it is the \"weekend pill\" and why nitrates are held <b>48 h</b> for it. <b>Food slows sildenafil (Viagra)</b> (and Levitra), not tadalafil or avanafil. Sildenafil hits PDE-6, tadalafil hits PDE-11.</p>",
            q: [
              Q("What is the duration of action of tadalafil (Cialis)?", "24-36 hours", ["4 hours", "4-5 hours", "1 week"], "Tadalafil lasts 24-36 hours."),
              Q("What is the half-life of tadalafil?", "18 hours", ["3.7 hours", "4-5 hours", "72 hours"], "Tadalafil's half-life is 18 hours."),
              Q("Which PDE-5 inhibitor's absorption is slowed by food?", "Sildenafil (Viagra)", ["Tadalafil (Cialis)", "Avanafil (Stendra)", "None of them"], "Food decreases the rate of absorption of sildenafil."),
              Q("What is the duration of action of sildenafil?", "About 4 hours", ["24-36 hours", "12 hours", "1 hour"], "Sildenafil lasts about 4 hours.")
            ]
          }),
          S(100, "Drug interactions: nitrates", {
            why: "<p><b>Nitrates + PDE-5 inhibitors = contraindicated</b> (both raise cGMP → severe hypotension). After a PDE-5 dose, <b>hold nitrates 24 h (48 h for tadalafil)</b>. For angina in these men use a <b>CCB or beta blocker</b>. Be careful with <b>antihypertensives</b> too. (1998: 69 deaths among 3.6 million sildenafil prescriptions, 12 possibly from nitrates.)</p>",
            q: [
              Q("Which drug class is absolutely contraindicated with PDE-5 inhibitors?", "Nitrates", ["Statins", "Beta blockers", "Calcium channel blockers"], "Nitrates with PDE-5 inhibitors cause dangerous hypotension."),
              Q("How long should nitrates be held after a dose of sildenafil?", "24 hours", ["1 hour", "48 hours", "1 week"], "Hold nitrates 24 hours after most PDE-5 inhibitors."),
              Q("How long should nitrates be held after a dose of tadalafil (Cialis)?", "48 hours", ["24 hours", "4 hours", "2 weeks"], "Tadalafil's long half-life requires a 48-hour hold."),
              Q("Which angina drugs are recommended for men who use PDE-5 inhibitors?", "Calcium channel blockers or beta blockers", ["Nitroglycerin or isosorbide", "Ranolazine only", "Digoxin"], "CCBs or beta blockers avoid the nitrate interaction.")
            ]
          })
        ],
        review: [
          Q("A man took Cialis last night and now has chest pain in the ED. Can he get nitroglycerin?", "No, nitrates must be held 48 hours after tadalafil", ["Yes, immediately", "Yes, after 4 hours", "Yes, if BP is over 90"], "Tadalafil's long action means nitrates are held 48 hours."),
          Q("A man on Viagra reports everything looks blue for a few hours. Why?", "Sildenafil inhibits PDE-6 in the retina", ["Sildenafil inhibits PDE-11", "He took it with food", "It is a sign of stroke"], "PDE-6 inhibition causes cyanopsia, mostly with sildenafil."),
          Q("A man says Viagra did not work the one time he took it after a heavy meal and without foreplay. What do you advise?", "Take it before eating, with sexual stimulation, and try 5-8 doses", ["It failed; switch to a prosthesis", "Double to 200 mg tonight", "Add nitroglycerin"], "Food slows sildenafil, stimulation is needed and 5-8 tries are advised."),
          Q("A couple wants spontaneity without timing a pill. Which option fits?", "Daily low-dose tadalafil (Cialis)", ["Sildenafil (Viagra) 1 hour before", "Avanafil (Stendra) 30 minutes before", "Intracavernosal alprostadil"], "Tadalafil can be taken once daily."),
          Q("A man on tadalafil complains of back and muscle aches. Why?", "Tadalafil inhibits PDE-11 in striated muscle", ["It inhibits PDE-6", "It causes hypokalemia", "It is a statin interaction"], "Tadalafil is the biggest PDE-11 culprit.")
        ]
      },
      /* ---------------------------------------------------------------- N */
      {
        id: "lo13", label: "LO 13", title: "Other ED treatments: vacuum device, alprostadil, prostheses, revascularization",
        objective: "Recall the other treatment options for erectile dysfunction including vacuum erection devices, alprostadil, penile prothesis, and penile revascularization. Identify the appropriate times for those treatments, as well as the advantages, and disadvantages to each.",
        slides: [
          S(101, "Vacuum erection device: how it works", {
            why: "<p>A pump makes <b>negative pressure</b> that pulls blood into the corpora; a <b>constriction band</b> at the base keeps it in. Onset <b>3-20 minutes</b>. Can be <b>combined with intraurethral alprostadil</b>.</p>",
            q: [
              Q("How does a vacuum erection device produce an erection?", "Negative pressure draws blood into the corpora, then a constriction band holds it", ["It releases nitric oxide", "It raises cAMP", "It inserts a rod"], "Vacuum pulls blood in and the band keeps it there."),
              Q("What is the onset of action of a vacuum erection device?", "3-20 minutes", ["Instant", "1-2 hours", "24 hours"], "Onset is 3-20 minutes."),
              Q("A vacuum device can be combined with which drug?", "Intraurethral alprostadil", ["Nitroglycerin", "Testosterone undecanoate", "Paroxetine only"], "VEDs can be combined with intraurethral alprostadil.")
            ]
          }),
          S(102, "Picture: vacuum erection device", {
            pic: "<ul><li>Instruction drawings for applying the cylinder and pump, and a photo of a vacuum erection kit: cylinder, pump, lubricant and several constriction rings</li></ul>",
            why: "<p>The kit: a clear cylinder over the penis, a pump, lubricant, and constriction rings of several sizes that are slid onto the base once rigid.</p>",
            q: [
              Q("In the vacuum kit, what are the rings for?", "Constriction bands placed at the base to keep blood in", ["Measuring penile length", "Applying lubricant", "Holding alprostadil"], "The rings are the constriction bands.")
            ]
          }),
          S(103, "Vacuum device: disadvantages and precautions", {
            why: "<p>Works best in <b>stable relationships</b>. Problems: <b>pain or injury from the band</b>, penis can turn <b>blue</b> and hurt (battery pumps reduce over-vacuum). <b>Caution with sickle cell or anticoagulants.</b></p>",
            q: [
              Q("In which patients should a vacuum device be used with caution?", "Patients with sickle cell disease or on anticoagulants", ["Patients with hypertension", "Patients on statins", "Patients with asthma"], "Sickle cell and anticoagulation are listed precautions."),
              Q("Vacuum devices work better in which men?", "Men in stable sexual relationships", ["Men with new partners", "Men under 25", "Men with Peyronie disease only"], "VEDs work better in stable relationships."),
              Q("How can the risk of penile injury from too much vacuum be reduced?", "Use a battery-operated pump", ["Leave the band on overnight", "Use a smaller ring", "Pump faster"], "Battery pumps minimize excess vacuum.")
            ]
          }),
          S(104, "Alprostadil: pathway diagram", {
            pic: "<ul><li>Diagram: nitric oxide → guanylate cyclase → GTP to cGMP (PDE5, blocked by PDE5 inhibitors like sildenafil, breaks cGMP to 5' GMP) → cGMP-specific protein kinase → decreased Ca²⁺ → cavernosal smooth muscle relaxation</li><li>Alprostadil → PGE-1 receptor → G protein → adenylyl cyclase → ATP to cAMP (PDE2, 3, 4 break cAMP to 5' AMP) → cAMP-specific protein kinase → decreased Ca²⁺</li></ul>",
            why: "<p>Two doors to the same room: sildenafil keeps <b>cGMP</b> high; alprostadil makes more <b>cAMP</b> through the <b>PGE-1 receptor</b>. Both lower calcium and relax cavernosal muscle.</p>",
            q: [
              Q("In the diagram, alprostadil acts on which receptor?", "PGE-1 receptor", ["Alpha-1 receptor", "Androgen receptor", "Muscarinic receptor"], "Alprostadil binds the PGE-1 receptor to drive cAMP.")
            ]
          }),
          S(105, "Alprostadil: mechanism", {
            why: "<p><b>Alprostadil = prostaglandin E1</b>: stimulates <b>adenylyl cyclase → ↑ cAMP</b> → ↓ calcium → vasodilation → erection. Key advantage: <b>doesn't need nitric oxide</b>, so it works when the NO pathway is broken (<b>diabetes, radical prostatectomy</b>).</p>",
            q: [
              Q("Alprostadil is a synthetic form of which molecule?", "Prostaglandin E1", ["Nitric oxide", "cGMP", "Testosterone"], "Alprostadil is prostaglandin E1."),
              Q("Why can alprostadil work in men with diabetes or after radical prostatectomy?", "It does not require nitric oxide", ["It raises testosterone", "It repairs nerves", "It blocks PDE-6"], "Alprostadil bypasses the NO pathway."),
              Q("Which second messenger does alprostadil increase?", "cAMP", ["cGMP", "IP3", "Calcium"], "Alprostadil stimulates adenylyl cyclase and raises cAMP.")
            ]
          }),
          S(106, "Alprostadil: brands and routes", {
            pic: "<ul><li><b>Caverject / Edex</b>: intracavernosal; slow physician titration usually to 10-20 mcg (max 60 mcg); no more than one injection per day and not more than three per week</li><li><b>MUSE (Medical Urethral System for Erection)</b>: intraurethral; 125-1000 mcg 5-10 minutes before sexual intercourse; no more than two doses per day</li></ul>",
            why: "<p>Brand ⇄ route: <b>Caverject and Edex = intracavernosal injection</b> (max <b>1/day, 3/week</b>). <b>MUSE = intraurethral pellet</b> (max <b>2/day</b>). Memory: MUSE goes in the <b>U</b>rethra.</p>",
            q: [
              Q("Which alprostadil brands are given by intracavernosal injection?", "Caverject and Edex", ["MUSE", "Viagra and Cialis", "Natesto and Testim"], "Caverject and Edex are intracavernosal."),
              Q("What is MUSE?", "Intraurethral alprostadil", ["Intracavernosal alprostadil", "A testosterone patch", "A vacuum device"], "MUSE is the Medical Urethral System for Erection."),
              Q("How often may intracavernosal alprostadil be used?", "No more than once a day and three times a week", ["Up to three times a day", "Once a month only", "Unlimited"], "The limit is one injection per day and three per week."),
              Q("How many intraurethral alprostadil (MUSE) doses are allowed per day?", "No more than two", ["One", "Four", "Unlimited"], "MUSE is limited to two doses per day.")
            ]
          }),
          S(107, "Alprostadil: administration", {
            why: "<p><b>Intracavernosal</b>: 0.5-inch 27-30 gauge needle, aseptic, inject at <b>right angles into a lateral side of the proximal third</b> of the shaft, <b>alternate sites</b>, <b>press 5 minutes</b> after (avoid the dorsal vessels and ventral urethra, standard teaching). <b>Intraurethral</b>: <b>void first</b>, insert the 0.5-inch applicator into the urethra.</p>",
            q: [
              Q("Where on the penis is intracavernosal alprostadil injected?", "Lateral surface of the proximal third of the shaft", ["Dorsal midline near the glans", "Ventral midline over the urethra", "Into the glans"], "Inject at right angles into a lateral surface of the proximal third."),
              Q("What should the patient do before intraurethral alprostadil?", "Void the bladder completely", ["Drink a liter of water", "Apply a constriction band", "Take sildenafil"], "Void completely before intraurethral use."),
              Q("How long should pressure be applied after an intracavernosal injection?", "5 minutes", ["10 seconds", "30 minutes", "No pressure needed"], "Apply pressure for 5 minutes."),
              Q("Why should intracavernosal injection sites be alternated?", "To reduce plaque and fibrosis at injection sites", ["To speed onset", "To increase cAMP", "To prevent nitrate interactions"], "Alternating reduces fibrosis and plaques at the injection site (standard teaching).")
            ]
          }),
          S(108, "Alprostadil: adverse effects", {
            why: "<p><b>Intracavernosal</b>: <b>penile pain (10-44%)</b> (maybe acidic pH), <b>plaques/fibrosis (2-12%)</b>, <b>priapism</b>, hematoma/bruising; <b>30-50% quit within a year</b>. <b>Intraurethral</b>: <b>urethral pain (24-32%)</b>, <b>urethral stricture</b> and trouble voiding.</p>",
            q: [
              Q("What is the most common adverse effect of intracavernosal alprostadil?", "Penile pain", ["Visual changes", "Myalgia", "Severe rash"], "Penile pain occurs in 10-44%."),
              Q("Which serious adverse effect can intracavernosal alprostadil cause?", "Priapism", ["Cyanopsia", "Pulmonary oil microembolism", "Hepatotoxicity"], "Priapism is a listed adverse effect."),
              Q("Which adverse effects are specific to intraurethral alprostadil?", "Urethral pain and urethral stricture", ["Plaques and fibrosis", "Cyanopsia and myalgia", "Gynecomastia and acne"], "Intraurethral use causes urethral pain and strictures."),
              Q("About what fraction of patients voluntarily stop intracavernosal alprostadil within 1 year?", "30-50%", ["1-2%", "10%", "90%"], "30-50% discontinue within a year.")
            ]
          }),
          S(109, "Alprostadil: effectiveness", {
            why: "<p><b>Intracavernosal: 70-90% effective</b>, the <b>most effective drug therapy for ED</b>, but not first line because it is a <b>shot</b>; helped <b>90% of sildenafil non-responders</b>. <b>Intraurethral: 43-65%</b>, much lower.</p>",
            q: [
              Q("What is the most effective pharmacotherapy for ED?", "Intracavernosal alprostadil", ["Sildenafil", "Intraurethral alprostadil", "Testosterone"], "Intracavernosal alprostadil is 70-90% effective."),
              Q("Why isn't intracavernosal alprostadil first line?", "It is an injection", ["It is the least effective", "It requires surgery", "It interacts with all antihypertensives"], "It is not first line because it is injection therapy."),
              Q("How effective is intraurethral alprostadil?", "43-65%", ["70-90%", "Over 95%", "Under 10%"], "Intraurethral alprostadil is 43-65% effective.")
            ]
          }),
          S(110, "Penile prostheses: who gets one", {
            why: "<p>The <b>most invasive</b> option, for men who <b>fail oral and injectable</b> treatment; placed by a <b>skilled urologist</b>. Men with <b>curvature (Peyronie) plus ED</b> can get one during reconstructive surgery. Implant choice is <b>personal</b> (function, cosmetic look).</p>",
            q: [
              Q("Who is a candidate for a penile prosthesis?", "A man who has not responded to oral or injectable treatments", ["Any man with new ED", "A man who has not tried PDE-5 inhibitors", "A man with premature ejaculation"], "Prostheses are reserved for failure of oral and injectable therapy."),
              Q("Which men can have a prosthesis placed at the time of reconstructive surgery?", "Men with curvature abnormalities and ED", ["Men with low libido only", "Men with retrograde ejaculation", "Men with hypospadias only"], "Curvature with ED is an indication at reconstruction.")
            ]
          }),
          S(111, "Penile prostheses: types and complications", {
            pic: "<ul><li>Drawing of an inflatable implant; drawing of a malleable penile prosthesis flaccid and erect (corpus cavernosum, cylinders, urethra, scrotum, testicle)</li></ul>",
            why: "<p>Two types: <b>malleable</b> and <b>inflatable</b>. <b>Over 90% satisfaction</b>, the <b>highest of all ED treatments</b>. Most serious complication: <b>infection</b> (3%, <b>10% in DM, spinal cord injury or prior implants</b>); also mechanical failure and scar. <b>Antimicrobial-coated</b> implants help.</p>",
            q: [
              Q("Which ED treatment has the highest patient satisfaction?", "Penile prosthesis", ["Sildenafil", "Vacuum device", "Intraurethral alprostadil"], "Prostheses have over 90% satisfaction."),
              Q("What is the most serious complication of a penile prosthesis?", "Infection", ["Cyanopsia", "Priapism", "Hypotension"], "Infection is the most serious complication."),
              Q("In which patients does prosthesis infection risk rise to about 10%?", "Diabetes, spinal cord injury or previous implants", ["Young healthy men", "Men on statins", "Men with low libido"], "Infection rises to 10% in DM, spinal cord injury or prior implants.")
            ]
          }),
          S(112, "Malleable prosthesis", {
            why: "<p><b>Two bendable rods</b> in the corpora; he bends it into position. <b>Pros</b>: rigid enough, <b>rarely breaks</b>. <b>Cons</b>: <b>always semi-erect</b> (cosmetic), needs surgery, <b>destroys the natural erectile mechanism</b>. Under 10% of prostheses.</p>",
            q: [
              Q("What is the main disadvantage of a malleable prosthesis?", "The penis stays semi-erect at all times", ["It breaks often", "It needs a scrotal pump", "It causes autoinflation"], "Its cosmetic drawback is a permanently semi-erect penis."),
              Q("What is an advantage of a malleable prosthesis?", "It rarely breaks or malfunctions", ["It looks completely natural at rest", "No surgery is needed", "It keeps the natural erectile mechanism"], "Malleable rods rarely break."),
              Q("What fraction of penile prostheses are malleable?", "Less than 10%", ["About 50%", "About 75%", "Over 90%"], "Malleable prostheses make up under 10%.")
            ]
          }),
          S(113, "Inflatable prostheses: two-piece and three-piece", {
            why: "<p><b>Two-piece</b>: cylinders + <b>scrotal pump</b>; fuller at rest; simpler; OK after <b>prior pelvic or inguinal surgery</b> (no separate reservoir); success up to 96%, failure &lt;5% over 5 years. <b>Three-piece</b>: cylinders + scrotal pump + <b>abdominal reservoir</b>; many options; risk of <b>autoinflation</b> if the reservoir is pressed.</p>",
            q: [
              Q("Which prosthesis can cause accidental autoinflation?", "Three-piece inflatable", ["Two-piece inflatable", "Malleable", "Vacuum device"], "Pressure on the three-piece reservoir can cause partial unintended erections."),
              Q("Which prosthesis suits a man whose prior pelvic surgery prevents a separate reservoir?", "Two-piece inflatable", ["Three-piece inflatable", "Malleable only", "No prosthesis is possible"], "The two-piece needs no separate reservoir."),
              Q("Where is the reservoir of a three-piece prosthesis placed?", "Beneath the fascia of the lower abdomen", ["In the scrotum", "In the glans", "In the thigh"], "The reservoir sits beneath the lower abdominal fascia.")
            ]
          }),
          S(114, "Penile revascularization", {
            why: "<p>Only for <b>young, nonsmoking, otherwise healthy</b> men with <b>recent ED from a focal arterial blockage</b> (only <b>6-7%</b> of vascular ED qualify; <b>50-65%</b> success). Technique: <b>inferior epigastric artery → dorsal penile artery</b>. Usually avoided (low success, long-term complications).</p>",
            q: [
              Q("Who is a candidate for penile revascularization?", "A young, nonsmoking, healthy man with recent ED from a focal arterial occlusion", ["An older diabetic smoker", "Any man with vascular ED", "A man with venous leak"], "Only young healthy nonsmokers with focal arterial blockage qualify."),
              Q("Which arteries are joined in the most common penile revascularization?", "Inferior epigastric artery to dorsal penile artery", ["Femoral artery to cavernosal artery", "Internal iliac to deep dorsal vein", "Renal artery to penile artery"], "Dorsal artery arterialization uses the inferior epigastric artery."),
              Q("What percent of men with vascular ED are candidates for revascularization?", "6-7%", ["50%", "25%", "90%"], "Only 6-7% meet the strict criteria.")
            ]
          }),
          S(115, "Thank you", {
            why: "<p>End of the deck. Quick recap: hypogonadism = labs (two 8-10 AM T, then LH/FSH), gels first, watch Hct/PSA; ED = treat causes, PDE-5 first (no nitrates), then VED/alprostadil, then prosthesis.</p>"
          })
        ],
        review: [
          Q("A diabetic man after radical prostatectomy does not respond to sildenafil. Which drug may still work and why?", "Alprostadil, because it does not need nitric oxide", ["Tadalafil, because it lasts longer", "Testosterone, because it raises NO", "Nitroglycerin, because it adds NO"], "Alprostadil works through cAMP and bypasses the damaged NO pathway."),
          Q("A man on warfarin asks about a vacuum erection device. What should you say?", "Use caution because anticoagulation is a precaution", ["It is the preferred option for anticoagulated men", "It interacts with warfarin metabolism", "It is contraindicated only in women"], "Precautions apply in patients on anticoagulants or with sickle cell."),
          Q("A man using Caverject reports an erection lasting 5 hours. What is happening?", "Priapism, an adverse effect of intracavernosal alprostadil", ["Normal response", "Peyronie disease", "Venous leak"], "Priapism is a known adverse effect of injection therapy."),
          Q("A man with a three-piece inflatable prosthesis gets partial erections when he leans on his lower abdomen. Why?", "Autoinflation from compression of the abdominal reservoir", ["Infection", "Mechanical rod breakage", "Low testosterone"], "Compression of the reservoir can cause autoinflation."),
          Q("Match the brand to its route: MUSE.", "Intraurethral alprostadil", ["Intracavernosal alprostadil", "Oral sildenafil", "Nasal testosterone"], "MUSE is the intraurethral alprostadil pellet.")
        ]
      }
    ]
  });
})();
