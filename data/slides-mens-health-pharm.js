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
              Q("Male hypogonadism is a decrease in which testicular functions?", "Sperm production and/or testosterone production", ["Only sperm production", "Only estrogen production", "Only LH secretion"], "The testis does two separate jobs: the seminiferous tubules make sperm and the Leydig cells make testosterone. Hypogonadism means either job (or both) is failing, so a man can have low testosterone with normal sperm, low sperm with normal testosterone, or both low. Estrogen and LH are not testicular products in this sense, so they don't define it."),
              Q("Which cells make testosterone in the testis?", "Leydig cells", ["Sertoli cells", "Gonadotroph cells", "Spermatogonia"], "LH from the pituitary binds the Leydig cells in the testicular interstitium and drives them to make testosterone (standard teaching). Sertoli cells are the \"nurse\" cells inside the tubules that support sperm under FSH, gonadotrophs are pituitary cells that make LH/FSH, and spermatogonia are sperm precursors. Remember: L for LH and Leydig.")
            ]
          }),
          S(4, "Primary = testis disease; secondary = hypothalamus or pituitary", {
            pic: "<ul><li>UpToDate diagram of the hypothalamic-pituitary-testicular axis: GnRH from the hypothalamus stimulates pituitary gonadotroph cells to release LH and FSH; LH stimulates Leydig cells to make testosterone; FSH acts on Sertoli cells for spermatogenesis; testosterone feeds back negatively on the hypothalamus and pituitary; inhibin B from Sertoli cells inhibits FSH</li></ul>",
            why: "<p><b>Primary</b> = the testis itself is broken. <b>Secondary</b> = the testis is fine but the <b>hypothalamus or pituitary</b> isn't telling it to work. Testosterone normally feeds back to turn LH and FSH down, and inhibin B turns FSH down.</p>",
            q: [
              Q("Secondary hypogonadism comes from disease of which organs?", "The hypothalamus or pituitary", ["The testes", "The adrenal glands", "The prostate"], "\"Secondary\" means the testis itself is normal but it isn't being told to work. The command chain starts with GnRH from the hypothalamus and LH/FSH from the pituitary, so disease anywhere up there leaves the testis under-stimulated. Disease of the testis itself is primary, not secondary."),
              Q("Primary hypogonadism comes from disease of which organ?", "The testes", ["The pituitary", "The hypothalamus", "The thyroid"], "\"Primary\" means the problem is in the end organ, the testis, so it can't make sperm and/or testosterone even though the brain is signaling normally. The pituitary and hypothalamus are the causes of secondary hypogonadism, and the thyroid isn't part of the axis."),
              Q("On the axis diagram, which hormone from the Sertoli cells inhibits FSH?", "Inhibin B", ["Testosterone", "GnRH", "Prolactin"], "Sertoli cells make inhibin B, which feeds back on the pituitary to turn FSH down specifically. Testosterone also feeds back, but it comes from Leydig cells and mainly suppresses LH (and GnRH). That's why damage to the sperm-making tubules can raise FSH alone.")
            ]
          }),
          S(5, "Telling primary from secondary: LH and FSH", {
            why: "<p>Low testosterone (or sperm) in both. The <b>LH/FSH</b> tells you where the problem is. <b>Primary: LH/FSH HIGH</b> (the pituitary is shouting at a testis that can't answer). <b>Secondary: LH/FSH normal or LOW</b> (the pituitary isn't shouting). Memory: <b>Primary = Pituitary pushing (high)</b>.</p>",
            q: [
              Q("Low testosterone with HIGH LH and FSH means:", "Primary hypogonadism", ["Secondary hypogonadism", "Normal function", "Hyperprolactinemia only"], "Both types have low testosterone; the gonadotropins tell you where the break is. If the testis is failing, testosterone's negative feedback disappears and the healthy pituitary keeps pushing out more LH and FSH, so they rise. In secondary disease the pituitary is the broken part, so LH/FSH would be low or normal instead."),
              Q("Low testosterone with normal or LOW LH and FSH means:", "Secondary hypogonadism", ["Primary hypogonadism", "Klinefelter syndrome", "Testicular torsion"], "If testosterone is low, a healthy pituitary should be raising LH and FSH. LH/FSH that are low, or \"normal\" in the face of low testosterone, mean the hypothalamus or pituitary isn't responding, which is secondary hypogonadism. Klinefelter is a testicular (primary) cause and would show high LH/FSH."),
              Q("Which labs make the distinction between primary and secondary hypogonadism?", "LH and FSH", ["PSA and hematocrit", "TSH and free T4", "Estradiol and prolactin only"], "Testosterone and sperm count are low in both forms, so they confirm hypogonadism but can't localize it. LH and FSH reflect what the pituitary is doing: high means the testis is failing (primary), low or normal means the brain isn't driving it (secondary). PSA, hematocrit and thyroid tests answer different questions.")
            ]
          }),
          S(6, "Picture: normal, primary failure, secondary failure", {
            pic: "<ul><li>Normal: hypothalamus GnRH → pituitary → LH, FSH → normal gonads, normal gonadotropins</li><li>1° failure: small gonads, big LH and FSH arrows → gonadotropins HYPER ↑</li><li>2° failure: hypothalamus or pituitary crossed out → small LH and FSH → small gonads → gonadotropins HYPO ↓</li></ul>",
            html: "<ul><li><b>Speaker notes:</b> secondary hypogonadism can come from:</li><li>Disease or suppression of the hypothalamus, which impairs GnRH secretion</li><li>Disease of the pituitary stalk, which interferes with the ability of GnRH to reach the pituitary</li><li>Disease or suppression of the pituitary, which directly diminishes LH and FSH secretion</li></ul>",
            why: "<p>The picture is the whole lab rule: primary = small testes with <b>big</b> LH/FSH arrows (hypergonadotropic); secondary = crossed-out hypothalamus or pituitary with <b>small</b> arrows (hypogonadotropic). Three places secondary can break: hypothalamus, pituitary stalk, pituitary.</p>",
            q: [
              Q("Primary hypogonadism is also called:", "Hypergonadotropic hypogonadism", ["Hypogonadotropic hypogonadism", "Eugonadal hypogonadism", "Central hypogonadism"], "In primary failure the testis can't make testosterone or inhibin, so feedback is lost and LH and FSH climb to high levels, hence \"hypergonadotropic.\" Hypogonadotropic (central) hypogonadism is the secondary type, where the gonadotropins are low because the pituitary or hypothalamus is the problem."),
              Q("Which is NOT one of the three sites of secondary hypogonadism in the notes?", "The seminiferous tubules", ["The hypothalamus", "The pituitary stalk", "The pituitary"], "Secondary hypogonadism breaks the signal before it reaches the testis: at the hypothalamus (no GnRH), the pituitary stalk (GnRH can't reach the pituitary), or the pituitary (no LH/FSH). The seminiferous tubules are inside the testis, so damage there is primary hypogonadism.")
            ]
          })
        ],
        review: [
          Q("A man's testosterone is low and his LH is 22 mIU/mL (high). Where is the problem?", "In the testes (primary)", ["In the pituitary (secondary)", "In the hypothalamus (secondary)", "Nowhere; this is normal"], "An LH of 22 is high, so the pituitary is working hard. If testosterone is still low despite that strong signal, the testis can't respond, which places the problem in the testes (primary). A pituitary or hypothalamic problem would make LH low or normal, not high."),
          Q("A man's testosterone is low and his LH and FSH are low-normal. Where is the problem?", "Hypothalamus or pituitary (secondary)", ["Testes (primary)", "Prostate", "Adrenal"], "Low testosterone should make a normal pituitary raise LH and FSH. When they stay low-normal, the signal from above is inadequate, so the problem is in the hypothalamus or pituitary (secondary). A testicular cause would push LH and FSH high."),
          Q("Why are LH and FSH high in primary hypogonadism?", "Low testosterone removes negative feedback, so the pituitary keeps releasing them", ["The testes secrete LH", "A pituitary tumor always coexists", "High estrogen stimulates them"], "Testosterone (and inhibin B) normally put the brakes on GnRH, LH and FSH. When the testis fails, those brakes come off, so the intact pituitary keeps releasing more and more gonadotropins (standard teaching). The testes don't make LH, and no tumor or estrogen is needed to explain it.")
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
              Q("Which is a BOLDED congenital cause of primary hypogonadism?", "Klinefelter syndrome (XXY)", ["Kallmann syndrome", "Prader-Willi syndrome", "Constitutional delay of growth and puberty"], "Klinefelter syndrome (47,XXY) is a chromosomal disorder of the testis itself, so testosterone and sperm fall while LH and FSH rise: classic primary hypogonadism. Kallmann syndrome, Prader-Willi and constitutional delay are brain-level (secondary) causes with low gonadotropins."),
              Q("Which infection is a classic acquired cause of primary hypogonadism?", "Mumps orchitis", ["Strep pharyngitis", "Hepatitis A", "Influenza"], "Mumps can infect the testis (orchitis) after puberty, and the inflammation destroys seminiferous tubules and Leydig cells directly, so the testis fails: a primary cause. The other infections don't target the testis."),
              Q("Which drug on the slide can cause primary hypogonadism?", "Ketoconazole", ["Metformin", "Lisinopril", "Amoxicillin"], "Ketoconazole blocks the enzymes the testis uses to make steroids, including testosterone, so it directly lowers testicular output (primary). Glucocorticoids and some chemotherapy are on the same list. Metformin, lisinopril and amoxicillin don't impair testosterone synthesis."),
              Q("Which pair are both bolded congenital causes of primary hypogonadism?", "Cryptorchidism and varicocele", ["Hemochromatosis and pituitary adenoma", "Kallmann syndrome and craniopharyngioma", "Opioids and anabolic steroids"], "Both are problems located in the testis itself. An undescended testis sits at body temperature, which damages sperm production and Leydig function, and a varicocele warms the testis through pooled venous blood. Kallmann, pituitary adenoma, craniopharyngioma, opioids and anabolic steroids all act through the brain (secondary).")
            ]
          }),
          S(8, "Picture: causes of primary hypogonadism (UpToDate)", {
            pic: "<ul><li><b>Congenital:</b> Klinefelter syndrome; other chromosomal abnormalities; mutation in the FSH and LH receptor genes; cryptorchidism; disorders of androgen synthesis; myotonic dystrophy</li><li><b>Acquired:</b> infections, especially mumps; radiation; alkylating agents; suramin; ketoconazole; environmental toxins; trauma; testicular torsion; autoimmune damage; chronic systemic illnesses (hepatic cirrhosis, chronic renal failure, AIDS); idiopathic</li></ul>",
            why: "<p>The full table adds myotonic dystrophy, androgen-synthesis defects, alkylating agents and suramin. The common thread: <b>the testis itself</b> is damaged, so LH/FSH rise.</p>",
            q: [
              Q("Which chronic illnesses on the table cause primary hypogonadism?", "Hepatic cirrhosis, chronic renal failure and AIDS", ["Asthma, eczema and allergic rhinitis", "Hypertension and hyperlipidemia", "Migraine and epilepsy"], "Cirrhosis, chronic renal failure and AIDS are chronic systemic illnesses that can damage testicular function directly, which is why they appear on the primary list. Asthma, hypertension, migraine and similar conditions don't injure the testis."),
              Q("Which class of chemotherapy is listed as an acquired cause of primary hypogonadism?", "Alkylating agents", ["Monoclonal antibodies", "Taxanes only", "Aromatase inhibitors"], "Alkylating agents (like cyclophosphamide) damage rapidly dividing germ cells and can also injure Leydig cells, so the testis itself fails (primary). The other drug classes listed aren't known for testicular toxicity in this lecture.")
            ]
          }),
          S(9, "Secondary hypogonadism: congenital causes", {
            why: "<p>Congenital secondary causes are <b>rare</b>. The <b>most common (MCC)</b> is <b>constitutional delay of growth and puberty (CDGP)</b>, a late bloomer. <b>Isolated GnRH deficiency</b> is a diagnosis of exclusion (with anosmia = <b>Kallmann syndrome</b>, from the next slide's table).</p>",
            q: [
              Q("What is the most common congenital cause of secondary hypogonadism?", "Constitutional delay of growth and puberty", ["Klinefelter syndrome", "Kallmann syndrome", "Prader-Willi syndrome"], "Constitutional delay of growth and puberty is the most common congenital cause of secondary hypogonadism: a healthy \"late bloomer\" whose hypothalamic-pituitary axis simply switches on late. Klinefelter is primary, and Kallmann and Prader-Willi are real but rare congenital secondary causes."),
              Q("Isolated GnRH deficiency is described on the slide as:", "A diagnosis of exclusion", ["The most common cause", "A primary testicular cause", "Always acquired"], "Isolated GnRH deficiency looks just like constitutional delay early on (low LH/FSH, delayed puberty), so it can only be called once delay and other causes are excluded, typically if puberty still hasn't come by about 18 (standard teaching). It's congenital and secondary, not the most common cause."),
              Q("How common are congenital causes of secondary hypogonadism?", "Rare", ["The most common cause of all hypogonadism", "About half of cases", "Seen in all older men"], "Congenital secondary causes such as isolated GnRH deficiency and Kallmann syndrome are uncommon; most secondary hypogonadism in adults is acquired (obesity, drugs, illness, tumors). That's why the deck calls the congenital group rare.")
            ]
          }),
          S(10, "Picture: causes of secondary (hypogonadotropic) hypogonadism", {
            pic: "<ul><li><b>Acquired:</b> tumors (benign tumors and cysts; craniopharyngiomas; germinomas, meningiomas, gliomas, astrocytomas; metastatic tumors of breast, lung, prostate); \"functional\" gonadotropin deficiency (chronic systemic disease, acute illness, malnutrition, hypothyroidism, hyperprolactinemia, diabetes mellitus, Cushing's disease, anorexia nervosa, bulimia, post-androgen abuse, drugs: marijuana, opioids, anabolic steroids, glucocorticoids); infiltrative diseases (hemochromatosis, granulomatous diseases, histiocytosis); head trauma; pituitary apoplexy</li><li><b>Congenital:</b> isolated GnRH deficiency (without anosmia; Kallmann syndrome; with adrenal hypoplasia congenita); GnRH deficiency with intellectual disability/obesity (Laurence-Moon-Biedl syndrome, Prader-Willi syndrome); idiopathic multiple anterior pituitary hormone deficiencies; congenital malformations with craniofacial anomalies</li></ul>",
            why: "<p>Acquired secondary causes hit the brain side: <b>tumors</b> (pituitary, craniopharyngioma, mets), <b>functional</b> suppression (illness, malnutrition, <b>hyperprolactinemia</b>, hypothyroidism, DM, Cushing, eating disorders, <b>opioids, anabolic steroids, glucocorticoids, marijuana</b>), <b>infiltration</b> (<b>hemochromatosis</b>, granulomas), head trauma, apoplexy. Kallmann = GnRH deficiency + <b>anosmia</b>.</p>",
            q: [
              Q("Which drug class on the table causes secondary hypogonadism?", "Opioids", ["Loop diuretics", "Statins", "Proton pump inhibitors"], "Opioids suppress GnRH release from the hypothalamus, so LH and FSH fall and the healthy testis isn't stimulated: secondary (\"functional\") hypogonadism. It is common in men on chronic opioids. Loop diuretics, statins and PPIs don't suppress the axis."),
              Q("Which infiltrative disease causes secondary hypogonadism?", "Hemochromatosis", ["Mumps", "Klinefelter syndrome", "Varicocele"], "In hemochromatosis, iron deposits in the pituitary gonadotroph cells and damages them, so LH and FSH fall: secondary hypogonadism. Mumps, Klinefelter and varicocele all damage the testis directly, so they are primary."),
              Q("A man stops using anabolic steroids and now has low testosterone with low LH. Which cause is this?", "Post-androgen abuse (secondary)", ["Mumps orchitis (primary)", "Klinefelter syndrome (primary)", "Varicocele (primary)"], "Exogenous androgens strongly suppress LH and FSH through negative feedback. After stopping, the pituitary can stay suppressed for months, so testosterone is low and LH is low too, which is secondary (post-androgen abuse). The other choices are testicular (primary) causes and would give a high LH."),
              Q("GnRH deficiency with anosmia is:", "Kallmann syndrome", ["Klinefelter syndrome", "Turner syndrome", "Prader-Willi syndrome"], "In Kallmann syndrome the GnRH neurons fail to migrate from the olfactory area to the hypothalamus during development, so the patient has both GnRH deficiency (secondary hypogonadism) and absent smell (anosmia). Klinefelter is primary, and Turner is a female chromosomal disorder.")
            ]
          })
        ],
        review: [
          Q("A tall man with small firm testes, gynecomastia and high LH/FSH. Which congenital cause fits?", "Klinefelter syndrome (XXY)", ["Kallmann syndrome", "CDGP", "Pituitary adenoma"], "Tall stature, small firm testes, gynecomastia and HIGH LH/FSH all fit Klinefelter (XXY): the testis fails (primary, so gonadotropins rise), and the high gonadotropins plus late epiphyseal closure explain the gynecomastia and long limbs. Kallmann and CDGP would have low LH/FSH."),
          Q("A man on chronic high-dose opioids has low testosterone and low LH. How do you classify it?", "Secondary hypogonadism from drug suppression", ["Primary from testicular injury", "Normal aging", "Klinefelter syndrome"], "Opioids act on the hypothalamus and lower GnRH, so LH stays low even though testosterone is low; a low LH with low testosterone defines secondary hypogonadism. Testicular injury or Klinefelter would raise LH, and normal aging doesn't explain a clear drug-related low."),
          Q("A 15-year-old boy has delayed puberty, short stature like his father had, and low LH. What is the most common congenital secondary cause?", "Constitutional delay of growth and puberty", ["Klinefelter syndrome", "Varicocele", "Mumps orchitis"], "A boy with delayed puberty, low LH and a family history of being a late bloomer is the classic picture of constitutional delay of growth and puberty, the most common congenital secondary cause. Klinefelter, varicocele and mumps orchitis are primary causes with high LH/FSH."),
          Q("Which is a cause of PRIMARY, not secondary, hypogonadism?", "Testicular torsion", ["Hyperprolactinemia", "Pituitary apoplexy", "Hemochromatosis"], "Torsion twists the spermatic cord and cuts off blood to the testis, so the testis itself is injured (primary). Hyperprolactinemia, pituitary apoplexy and hemochromatosis all damage or suppress the pituitary-hypothalamic signal, which is secondary.")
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
              Q("Which metabolic conditions are listed as hypogonadism risk factors?", "Obesity and type 2 diabetes", ["Hypothyroidism and gout", "Hypertension and asthma", "Anemia and osteoarthritis"], "Obesity and type 2 diabetes lower testosterone: fat tissue converts testosterone to estradiol, and obesity and insulin resistance suppress the hypothalamic-pituitary signal (standard teaching). That's why they head the risk-factor list. The other pairs aren't listed risk factors."),
              Q("Which is a risk factor for hypogonadism on the slide?", "Undescended testicles", ["Regular exercise", "High-protein diet", "Circumcision"], "An undescended testis sits at core body temperature, which is too warm for normal sperm and testosterone production, so cryptorchidism is both a risk factor and a congenital primary cause. Exercise, diet and circumcision don't damage the testis.")
            ]
          }),
          S(12, "Symptoms: prepubertal versus adult", {
            why: "<p><b>Young/prepubertal</b>: looks <b>younger than his age</b>, fatigue, low muscle despite hard workouts, low energy. <b>Adults</b>: <b>low libido, ED</b>, depressed mood, less muscle, hair loss, testicular concerns, <b>gynecomastia</b>. <b>Hot flashes</b> only when hypogonadism is <b>severe and the fall is rapid</b>.</p>",
            q: [
              Q("When do hot flashes occur in male hypogonadism?", "Only when it is severe and testosterone falls rapidly", ["In every case", "Only in prepubertal boys", "Only with secondary hypogonadism"], "Hot flashes are a vasomotor response to a sudden, large drop in sex hormones, the same thing that happens in menopause. A slow or mild decline lets the body adapt, so hot flashes appear only when hypogonadism is severe and especially when testosterone falls quickly (for example after castration or androgen deprivation)."),
              Q("A prepubertal or young adult with hypogonadism typically appears:", "Younger than his chronologic age", ["Older than his age", "Taller with more muscle", "With early balding"], "Testosterone drives the puberty changes that make a boy look like a man: muscle, facial and body hair, voice deepening and genital growth. If deficiency starts before puberty, those changes never happen, so he looks younger than his age. Early balding and extra muscle are androgen effects, so they point the other way."),
              Q("Which symptom is typical of adult-onset hypogonadism?", "Decreased libido and ED", ["Failure of the voice to deepen", "Eunuchoid proportions", "Small phallus"], "After puberty, the man already has adult features, so lack of testosterone shows up as loss of function: decreased libido, ED, low mood, less muscle and hair loss. A voice that never deepened, eunuchoid proportions and a small phallus mean puberty never happened, which points to prepubertal onset.")
            ]
          }),
          S(13, "Specific versus nonspecific symptoms", {
            why: "<p><b>More specific</b> for androgen deficiency: <b>low libido, fewer morning erections, loss of body hair, low bone density, gynecomastia, small testes</b>. <b>Less specific</b>: fatigue, depression, anemia, weak muscles, more fat (lots of other causes).</p>",
            q: [
              Q("Which symptom is MORE specific for androgen deficiency?", "Decreased morning erections", ["Fatigue", "Depression", "Increased fat mass"], "Morning erections depend on testosterone, so losing them points specifically at androgen deficiency, along with low libido, loss of body hair, low bone density, gynecomastia and small testes. Fatigue, depression and gained fat have many causes, so they are less specific."),
              Q("Which finding is listed as LESS specific for androgen deficiency?", "Anemia", ["Small testes", "Gynecomastia", "Loss of body hair"], "Anemia does happen with low testosterone (testosterone stimulates red cell production), but so many other conditions cause anemia that it doesn't point specifically to hypogonadism. Small testes, gynecomastia and loss of body hair are more specific signs of androgen deficiency.")
            ]
          }),
          S(14, "Clinical features depend on age, severity and which function", {
            pic: "<ul><li>UpToDate table: signs and symptoms of adult male hypogonadism by prepubertal versus postpubertal onset and primary versus secondary</li><li>Low energy and low libido: + in all four groups</li><li>Small testes: + in prepubertal primary and secondary and postpubertal primary; ± in postpubertal secondary</li><li>Small phallus, eunuchoid proportions: + only with prepubertal onset; − with postpubertal onset</li><li>Decreased body/facial hair: + prepubertal; ± postpubertal</li><li>Gynecomastia: + prepubertal primary, ± prepubertal secondary, + postpubertal primary, − postpubertal secondary</li></ul>",
            why: "<p>Three things set the picture: <b>age at onset</b>, <b>how severe</b>, and <b>sperm, testosterone or both</b>. Rule from the table: <b>small phallus and eunuchoid proportions only happen if it started before puberty</b>; gynecomastia is a <b>primary</b> clue.</p>",
            q: [
              Q("Which findings on the table occur only with PREPUBERTAL onset?", "Small phallus and eunuchoid proportions", ["Low energy and low libido", "Small testes", "Gynecomastia"], "The penis and long bones grow under testosterone during puberty. If testosterone is missing then, the phallus stays small and the epiphyses close late, giving eunuchoid proportions. After puberty those structures are already formed, so these findings can't appear with adult onset, while low energy, libido, small testes and gynecomastia can occur in either."),
              Q("Clinical features of male hypogonadism depend on which three factors?", "Age of onset, severity, and whether one or both testicular functions are reduced", ["Height, weight and race", "PSA, hematocrit and BMI", "Diet, exercise and sleep"], "The picture depends on when testosterone was lost (before or after puberty), how severe the deficiency is, and whether sperm, testosterone or both are reduced. That's why a boy with Kallmann looks very different from a 50-year-old on opioids.")
            ]
          }),
          S(15, "Prepubertal onset: failure of puberty", {
            pic: "<ul><li>Tanner stages I-V of male genital development, with orchidometer testicular volumes (3, 4, 10, 16, 25 mL) and lengths</li></ul>",
            why: "<p>Deficiency starting in the first decade → <b>failure to start or finish puberty</b>. These boys are usually brought in by <b>parents</b> or found on screening exams. Tanner staging tracks it.</p>",
            q: [
              Q("Testosterone deficiency starting in the first decade of life results in:", "Failure to undergo or complete puberty", ["Gynecomastia only", "Infertility only in adulthood", "Normal puberty with later ED"], "Puberty is driven by rising testosterone. If deficiency starts any time in the first decade, before puberty, the boy never gets the signal to start or finish puberty. Gynecomastia and later ED are adult-pattern problems, not the main result of prepubertal onset."),
              Q("How are boys with prepubertal hypogonadism usually identified?", "Parents bring them in or it is found on screening exams", ["They present with ED", "They present with infertility", "They present with hot flashes"], "A child isn't going to complain of low libido or infertility; instead, parents notice he isn't developing like his peers, or delayed puberty is caught on routine screening exams (Tanner staging). ED, infertility and hot flashes are adult presentations.")
            ]
          }),
          S(16, "Adult onset: what changes and how fast", {
            pic: "<ul><li>Cartoon: man with optimal testosterone (sharper mind, confident, muscle, healthy libido, strong bones, energy) versus man with deficient testosterone (constant fatigue, depressed, increased fat tissue, increased risk of ED and low libido, osteoporosis, Alzheimer's)</li></ul>",
            why: "<p>After puberty: <b>energy and libido fall within days to weeks</b>, but <b>pubic hair, muscle mass and bone density take years</b> to drop (faster if profound). Adults may also present with <b>infertility</b>.</p>",
            q: [
              Q("In adult-onset hypogonadism, which symptoms appear within days to weeks?", "Decreased energy and libido", ["Loss of pubic hair", "Loss of bone density", "Loss of muscle mass"], "Libido and energy depend on current testosterone levels, so they drop within days to weeks once testosterone falls. Pubic hair, muscle and bone are slowly maintained tissues, so they take years to change unless the deficiency is profound."),
              Q("How long does it usually take for pubic hair, muscle mass and bone density to drop significantly in adult-onset hypogonadism?", "Several years", ["Days", "One month", "They never change"], "Hair follicles, muscle and bone change slowly, so in adult-onset deficiency they usually don't diminish significantly for several years. A profound deficiency can speed this up. That's why a normal exam doesn't rule out adult hypogonadism."),
              Q("Besides sexual symptoms, adults with hypogonadism may present with:", "Infertility", ["Failure of the voice to deepen", "Eunuchoid proportions", "Small phallus"], "In adults the testes may fail at sperm production as well as testosterone, so a man can present because he and his partner can't conceive. Failure of the voice to deepen, eunuchoid proportions and a small phallus can only happen if the deficiency began before puberty.")
            ]
          }),
          S(17, "Physical findings: before versus after puberty", {
            why: "<p>First ask: normal genitalia and sex characteristics? <b>Before puberty</b>: small penis and testes, no secondary sex traits, gynecomastia, <b>eunuchoid proportions</b>, <b>voice doesn't deepen</b>. <b>After puberty</b>: traits regress: hair loss, less muscle, <b>soft atrophic testes</b>, but the <b>phallus does not shrink</b>. <b>Gynecomastia is more likely in primary</b> (high LH/FSH push testicular aromatase → more estradiol).</p>",
            q: [
              Q("In post-pubertal hypogonadism, what happens to the size of the phallus?", "It does not decrease in size", ["It shrinks markedly", "It grows", "It becomes curved"], "The penis grows during puberty under testosterone, but once it's adult size it doesn't shrink when testosterone later falls. The testes, by contrast, can become soft and atrophic, because they are actively made of working tissue."),
              Q("Gynecomastia is more likely in which type of hypogonadism?", "Primary", ["Secondary", "Equally likely in both", "Neither"], "In primary hypogonadism, the high LH and FSH stimulate the testis's aromatase, which converts testosterone to estradiol, so the estradiol-to-testosterone ratio rises and breast tissue grows. In secondary disease LH/FSH are low, so this extra aromatase drive is missing."),
              Q("Why does primary hypogonadism cause gynecomastia?", "High FSH and LH stimulate testicular aromatase, raising estradiol relative to testosterone", ["Low prolactin", "High cortisol", "Low estradiol"], "Primary testicular failure removes feedback, so LH and FSH rise far above normal. That excess stimulation increases testicular aromatase, which turns more testosterone into estradiol. Breast tissue responds to the higher estradiol-to-testosterone ratio by growing."),
              Q("Which finding points to onset BEFORE puberty?", "Failure of the voice to deepen", ["Soft atrophic testes in a man with a normal penis", "Recent hair loss", "Recent decrease in libido"], "The voice deepens because testosterone enlarges the larynx during puberty. If it never deepened, puberty was never completed, so the deficiency must have started before puberty. Soft testes, hair loss and low libido are changes that happen when an adult loses testosterone.")
            ]
          }),
          S(18, "Pictures: bearded adult man and a young-looking man", {
            pic: "<ul><li>Two photos: an adult man with full beard (normal androgenization) and a young man flexing a thin arm (undervirilized, looks younger than his age)</li></ul>",
            why: "<p>Compare the full beard (normal androgen effect) with the boyish, thin-armed young man: prepubertal deficiency leaves a man looking younger than his age with little muscle despite exercise.</p>",
            q: [
              Q("A 20-year-old looks 14, has little facial hair and thin arms despite lifting weights. When did his deficiency most likely start?", "Before puberty", ["After age 40", "After puberty", "In the last month"], "Looking much younger than his age, with little facial hair and thin muscles despite lifting, means he never got the testosterone surge of puberty. That places onset before puberty. Adult onset would leave adult features in place and mainly cause low libido, fatigue and slow loss of hair and muscle.")
            ]
          }),
          S(19, "Picture: benefits of optimal testosterone", {
            pic: "<ul><li>Low testosterone: depressed, constant fatigue, increased risk of Alzheimer's disease, increased fat tissue, increased risk of ED and low libido, increased risk of osteoporosis</li><li>Optimal testosterone: sharper mind, confidence, happy, increased muscle mass, healthy heart, strong erections and healthy libido, strong bones, plenty of energy</li></ul>",
            why: "<p>The cartoon summarizes what testosterone does across the body: mood, energy, muscle, fat, bone, erections and libido. That's why deficiency causes so many vague symptoms.</p>",
            q: [
              Q("On the low testosterone cartoon, which bone risk is shown?", "Osteoporosis", ["Osteomyelitis", "Gout", "Paget disease"], "Testosterone (partly through conversion to estradiol) keeps bone strong, so deficiency lowers bone mineral density and raises osteoporosis risk. That's why low bone density is one of the more specific signs of androgen deficiency. Osteomyelitis, gout and Paget's disease aren't caused by low testosterone.")
            ]
          }),
          S(20, "Eunuchoid proportions", {
            why: "<p>Eunuchoid = deficiency <b>before puberty</b>, at any adult age. <b>Lower segment (floor to pubis) > upper segment (pubis to crown) by more than 2 cm</b>, and <b>arm span > height by more than 5 cm</b>. Why: no testosterone (and estradiol) means <b>epiphyses don't close</b>, so growth hormone keeps lengthening long bones. It <b>persists even after treatment</b>.</p>",
            q: [
              Q("Eunuchoid proportions mean the arm span exceeds height by more than:", "5 cm", ["1 cm", "2 cm", "10 cm"], "A normal man's arm span roughly equals his height. With prepubertal deficiency the arms keep growing because the epiphyses close late, so the span exceeds height by more than 5 cm. The 2 cm cutoff belongs to the lower-versus-upper body segment comparison."),
              Q("Eunuchoid proportions mean the lower body segment exceeds the upper segment by more than:", "2 cm", ["5 cm", "10 cm", "0.5 cm"], "Normally the upper segment (pubis to crown) and lower segment (floor to pubis) are about equal. Late epiphyseal closure lets the legs keep lengthening, so a lower segment more than 2 cm longer than the upper segment means prepubertal deficiency. The 5 cm cutoff is for arm span versus height."),
              Q("Why do eunuchoid proportions develop?", "Without testosterone and estradiol the epiphyses close late, so growth hormone keeps lengthening long bones", ["Excess testosterone speeds bone growth", "Growth hormone deficiency", "Excess cortisol"], "Estradiol, made from testosterone during puberty, is what closes the growth plates. Without testosterone (and so without estradiol), the epiphyses stay open longer while growth hormone keeps working, so the arms and legs grow extra long. Excess testosterone would close the plates early, not late."),
              Q("What happens to eunuchoid proportions after testosterone treatment?", "They persist", ["They fully reverse", "They reverse within a month", "They worsen"], "Once the long bones have grown and the plates finally close, that extra limb length is permanent. Testosterone can bring on other male features, but it can't shorten bones, so eunuchoid proportions persist after treatment.")
            ]
          }),
          S(21, "Picture: eunuchoidism and Kallmann syndrome", {
            pic: "<ul><li>Skeleton drawing: normal versus Kallmann syndrome, with longer humerus and femur</li><li>Normal: average height, arm span equal to height; Kallmann syndrome: above-average height, arm span greater than height</li><li>Photo of an undervirilized adolescent (eyes covered)</li></ul>",
            why: "<p>Kallmann syndrome (GnRH deficiency from birth) is the textbook eunuchoid patient: long arms and legs, span greater than height, little virilization.</p>",
            q: [
              Q("In the Kallmann syndrome drawing, how does arm span compare with height?", "Arm span is greater than height", ["Arm span equals height", "Arm span is less than height", "Height is greater by 10 cm"], "Kallmann syndrome means no GnRH from birth, so no testosterone or estradiol in puberty, so the growth plates close late and the arms and legs keep growing. The result is above-average height with an arm span greater than height, the eunuchoid pattern.")
            ]
          }),
          S(22, "A normal adult exam doesn't rule it out", {
            why: "<p>In adults, body hair and muscle can take <b>years</b> to regress, so a normal exam means little. <b>Symptomatic men get lab testing even with a normal exam.</b></p>",
            q: [
              Q("A man has low libido and fatigue but a normal exam. What does the deck recommend?", "Evaluate with lab testing anyway", ["Reassure; a normal exam rules it out", "Start testosterone without labs", "Order an MRI first"], "In adults, body hair and muscle can take years to regress, so a normal exam doesn't exclude hypogonadism. A man with symptoms like low libido and fatigue should get testosterone testing anyway. Treatment without labs would be wrong, and imaging comes only after labs suggest a central cause."),
              Q("Why is a normal exam less helpful in adult-onset hypogonadism?", "Secondary sex characteristics may not regress for years", ["Adults never have physical findings", "Adult testes enlarge", "Labs are unreliable in adults"], "Testosterone-dependent features like body hair and muscle mass decline slowly, often over years. An adult who recently lost testosterone may therefore look completely normal while already having symptoms, which is why labs, not the exam, make the diagnosis.")
            ]
          })
        ],
        review: [
          Q("A 35-year-old has had low libido for a month; his body hair and muscle look normal. Does the normal exam argue against hypogonadism?", "No, hair and muscle can take years to change, so check labs", ["Yes, normal hair rules it out", "Yes, it must be psychological", "No, but no labs are needed"], "Libido falls within weeks of low testosterone, but body hair and muscle take years to regress. A month of symptoms with a normal exam is exactly what early adult-onset hypogonadism looks like, so he still needs lab testing. Calling it psychological without testing would miss it."),
          Q("A 30-year-old has arm span 8 cm longer than his height and never had a deep voice. When did his hypogonadism start?", "Before puberty", ["In his twenties", "After age 50", "It cannot be dated"], "Arm span more than 5 cm longer than height (eunuchoid proportions) only happens if the growth plates stayed open through the teen years for lack of testosterone and estradiol. A voice that never deepened also means puberty was never completed. Both findings are permanent, so they date the onset to before puberty even in a 30-year-old."),
          Q("Which symptom is LEAST specific for androgen deficiency?", "Fatigue", ["Small testes", "Loss of body hair", "Decreased morning erections"], "Fatigue shows up in depression, anemia, thyroid disease, poor sleep and countless other conditions, so it says little about testosterone specifically. Small testes, loss of body hair and fewer morning erections are much more specific signs of androgen deficiency."),
          Q("A man with hypogonadism and new gynecomastia. Which type is more likely?", "Primary", ["Secondary", "Neither type causes gynecomastia", "Only constitutional delay"], "In primary hypogonadism LH and FSH run high, and that overstimulation raises testicular aromatase, so more testosterone is turned into estradiol. The higher estradiol-to-testosterone ratio makes breast tissue grow. Secondary hypogonadism lacks the high gonadotropins, so gynecomastia is less likely there.")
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
              Q("Which patient is on the list of candidates for testosterone testing?", "A young man with a low-trauma fracture", ["A healthy 25-year-old with acne", "A man with seasonal allergies", "A man with a sprained ankle from sports"], "Low testosterone weakens bone, so osteoporosis or a fracture from minimal trauma in a young man is a red flag that he may be hypogonadal and should be tested. Acne, allergies or a sports injury give no reason to suspect androgen deficiency."),
              Q("Which medications make a man a candidate for testing?", "Prolonged high-dose glucocorticoids and sustained-release opioids", ["Statins and aspirin", "ACE inhibitors and diuretics", "SSRIs and antihistamines"], "Prolonged high-dose glucocorticoids and sustained-release opioids both suppress the hypothalamic-pituitary-gonadal axis, so men on them commonly develop low testosterone and are candidates for testing. Statins, aspirin, ACE inhibitors, diuretics, SSRIs and antihistamines aren't on the list."),
              Q("Which kidney condition is on the testing list?", "End-stage renal disease on maintenance hemodialysis", ["Simple renal cyst", "Kidney stones", "Stage 1 CKD"], "End-stage renal disease on maintenance hemodialysis is a chronic systemic illness that impairs testicular function and the axis, so these men often have low testosterone and should be tested. A simple cyst, stones or stage 1 CKD don't carry that risk.")
            ]
          }),
          S(24, "Testosterone measurement options", {
            pic: "<ul><li>Drawing of testosterone in blood: free testosterone, testosterone bound to albumin, testosterone bound to SHBG</li><li>Free + albumin-bound = bioavailable; all three together = total testosterone</li></ul>",
            why: "<p>Testosterone travels three ways: <b>free</b>, loosely on <b>albumin</b>, tightly on <b>SHBG</b>. Free + albumin = <b>bioavailable</b>; all three = <b>total</b>. Most of the time <b>total testosterone with LH and FSH</b> is enough.</p>",
            q: [
              Q("Which testosterone measurement is usually sufficient for diagnosis when ordered with LH and FSH?", "Total testosterone", ["Free testosterone", "Bioavailable testosterone", "Salivary testosterone"], "Total testosterone, checked in the morning and paired with LH and FSH, both confirms the deficiency and tells you primary versus secondary, which is enough for most men. Free and bioavailable testosterone are reserved for cases where SHBG binding may be abnormal, and salivary testing isn't used."),
              Q("Bioavailable testosterone includes:", "Free testosterone plus albumin-bound testosterone", ["Only SHBG-bound testosterone", "Free plus SHBG-bound testosterone", "Only free testosterone"], "Testosterone bound tightly to SHBG can't get into tissues, but testosterone bound loosely to albumin can easily break off and act. So the usable (\"bioavailable\") pool is free plus albumin-bound testosterone; SHBG-bound testosterone is excluded.")
            ]
          }),
          S(25, "When to measure free testosterone: SHBG changes", {
            why: "<p>Measure free testosterone only when <b>SHBG binding</b> may be abnormal. Two common cases: <b>obesity (BMI 30-40) lowers SHBG</b> (total looks low but free may be fine) and <b>aging raises SHBG</b> (total looks OK but free may be low).</p>",
            q: [
              Q("What does moderate obesity do to SHBG?", "Decreases it", ["Increases it", "No change", "Makes it unmeasurable"], "Moderate obesity (BMI 30-40) lowers SHBG, the main carrier protein, so total testosterone can read low even when the free, active hormone is normal. That's why free testosterone is helpful in obese men with borderline totals."),
              Q("What does male aging do to SHBG?", "Increases it", ["Decreases it", "No effect", "Eliminates it"], "SHBG rises with age, so more testosterone is tightly bound and less is free. An older man's total testosterone can look acceptable while his free (active) testosterone is actually low, which is when free testosterone is worth measuring."),
              Q("When is free testosterone typically measured?", "When an SHBG binding abnormality is suspected", ["In every man with low libido", "Before every PSA", "Never"], "Total testosterone usually answers the question, but if SHBG is abnormal (obesity lowers it, aging raises it), total no longer reflects the active hormone. Free testosterone is checked in that situation, not routinely in every man.")
            ]
          }),
          S(26, "The older male: prevalence", {
            why: "<p>With age, <b>total</b> testosterone falls slightly but <b>free</b> falls more (because SHBG rises). Deficiency prevalence: <b>20% over 60, 30% over 70, 50% over 80</b>.</p>",
            q: [
              Q("About what percent of men over 80 have testosterone deficiency?", "50%", ["5%", "20%", "90%"], "Testosterone deficiency becomes more common with each decade: about 20% of men over 60, 30% over 70 and about half of men over 80. The rise tracks the age-related increase in SHBG and slow decline in testicular function."),
              Q("With age, which falls more?", "Free testosterone", ["Total testosterone", "SHBG", "LH"], "Aging raises SHBG, which binds more testosterone tightly. So total testosterone drops only a little, but the free fraction drops much more. That's why an older man can have a near-normal total with a low free testosterone.")
            ]
          }),
          S(27, "The older male: evaluate like younger men", {
            why: "<p>An older man with symptoms (low libido, low mood), findings (less body hair) or labs (<b>anemia, low BMD</b>) gets <b>the same workup as a younger man</b>.</p>",
            q: [
              Q("How should a symptomatic older man be evaluated for low testosterone?", "The same way as a younger symptomatic man", ["Not at all, since it is normal aging", "With free testosterone only", "With an MRI first"], "Age alone isn't a reason to dismiss symptoms. An older man with low libido, low mood, less body hair, anemia or low bone density should get the same workup as a younger man: morning total testosterone, repeated if low, then LH and FSH. MRI and free testosterone come later only if indicated.")
            ]
          }),
          S(28, "Total testosterone: how to draw it and the normal range", {
            why: "<p>Draw it <b>8-10 AM</b> (peak) and confirm low values <b>twice</b>. <b>Normal adult male total testosterone ≈ 300-800 ng/dL.</b> One clearly normal morning value = normal. Low, borderline or not matching the picture → repeat once or twice; still equivocal → consider free testosterone.</p>",
            q: [
              Q("What is the normal total testosterone range for adult men given in the lecture?", "About 300-800 ng/dL", ["About 100-200 ng/dL", "About 1,000-1,500 ng/dL", "About 30-80 ng/dL"], "Most labs put the adult male total testosterone range at roughly 300-800 ng/dL. A morning value well inside that range means production is normal; values below it, confirmed on repeat, support hypogonadism."),
              Q("At what time should total testosterone be drawn?", "Between 8 and 10 AM", ["At bedtime", "Any time of day", "Right after lunch"], "Testosterone follows a circadian rhythm, peaking in the early morning and falling through the afternoon. Drawing it between 8 and 10 AM catches the peak; an afternoon draw can look falsely low in a normal man."),
              Q("How many low morning values are needed to confirm hypogonadism?", "Two", ["One", "Five", "None if symptoms are present"], "Testosterone varies from day to day and can be lowered by illness, poor sleep or a late draw, so a single low value isn't enough. Two low morning values are needed to confirm hypogonadism before treating."),
              Q("If repeated total testosterone results are equivocal, what can be considered next?", "Free testosterone", ["Testicular biopsy", "Semen analysis only", "CT of the abdomen"], "If repeated morning totals are borderline or don't fit the clinical picture, the next question is whether SHBG binding is distorting the total. Free testosterone answers that. Biopsy and CT have no role here, and semen analysis is for infertility.")
            ]
          }),
          S(29, "Free testosterone: the method matters", {
            why: "<p>Most labs measure free testosterone by an <b>analog method</b>, which is <b>misleading</b>. The accurate method is <b>equilibrium dialysis</b>, done only in specialized endocrine labs (uncommon).</p>",
            q: [
              Q("Which free testosterone method is most accurate?", "Equilibrium dialysis", ["Analog method", "Salivary assay", "Urine assay"], "Equilibrium dialysis physically separates free testosterone from the bound forms before measuring it, so it is the accurate reference method. It's only done in specialized endocrine labs. The analog method used by most labs is unreliable."),
              Q("What is the problem with the analog method used by most labs?", "It gives misleading results", ["It is too expensive", "It needs a biopsy", "It only works in women"], "The analog immunoassay most labs use does not truly separate free from bound hormone, so its free testosterone results can be misleading, especially when SHBG is abnormal. Results from it should be interpreted cautiously when deciding on therapy.")
            ]
          }),
          S(30, "FSH and LH after two low testosterones", {
            why: "<p>After <b>two low</b> testosterones, check <b>LH and FSH</b> to tell primary from secondary. <b>Normal LH and FSH ≈ 1-8 mIU/mL.</b></p>",
            q: [
              Q("What is the approximate normal range for LH and FSH?", "1 to 8 mIU/mL", ["10 to 50 mIU/mL", "0.01 to 0.1 mIU/mL", "300 to 800 mIU/mL"], "In most labs, normal LH and FSH are about 1-8 mIU/mL. Values above that with low testosterone suggest testicular failure (primary); values in or below that range with low testosterone suggest a hypothalamic or pituitary cause (secondary)."),
              Q("When should LH and FSH be measured?", "After serum testosterone is low on two occasions", ["Before any testosterone level", "Only if PSA is high", "Only in children"], "First confirm the deficiency with two low morning testosterones; only then do LH and FSH matter, because their job is to locate the problem (primary versus secondary). Checking them first, or only with a high PSA, gets the order wrong.")
            ]
          }),
          S(31, "Tubule damage alone: high FSH, normal testosterone and LH", {
            why: "<p>Some primary hypogonadism damages only the <b>seminiferous tubules</b>: <b>low sperm + high FSH</b>, but <b>normal testosterone and LH</b> because the <b>Leydig cells still work</b>.</p>",
            q: [
              Q("Low sperm count, high FSH, normal testosterone and normal LH indicate:", "Seminiferous tubule damage with normal Leydig cell function", ["Secondary hypogonadism", "Leydig cell failure", "Normal testes"], "Sertoli cells in the tubules make sperm and inhibin B; when only the tubules are damaged, sperm and inhibin fall, so FSH rises. The Leydig cells are spared, so testosterone stays normal and LH has no reason to rise. That pattern is still primary (testicular) disease, just of one compartment."),
              Q("In isolated tubule damage, which hormone is high?", "FSH", ["LH", "Testosterone", "Prolactin"], "Damaged tubules make less inhibin B, the hormone that specifically suppresses FSH, so FSH climbs while LH stays normal. Testosterone remains normal because the Leydig cells still work, so LH isn't pushed up.")
            ]
          }),
          S(32, "Lab table: primary versus secondary", {
            why: "<p>The table to memorize: <b>Primary</b> = testosterone/sperm ↓, FSH/LH <b>↑</b>. <b>Secondary</b> = testosterone/sperm ↓, FSH/LH <b>≤ normal</b> (normal or low).</p>",
            q: [
              Q("Testosterone 180 ng/dL twice, LH 2 mIU/mL. How do you classify it?", "Secondary hypogonadism", ["Primary hypogonadism", "Normal", "Isolated tubule damage"], "A testosterone of 180 twice is clearly low, and an LH of 2 is within the 1-8 range. A normal pituitary should be raising LH in that situation, so \"normal\" LH is inappropriately low, pointing to a hypothalamic or pituitary cause: secondary hypogonadism."),
              Q("Testosterone 190 ng/dL twice, LH 25 mIU/mL, FSH 30 mIU/mL. How do you classify it?", "Primary hypogonadism", ["Secondary hypogonadism", "Normal", "Pituitary adenoma"], "Testosterone is low on two draws, and LH and FSH are both well above the 1-8 range. The pituitary is pushing hard but the testis can't respond, which is primary hypogonadism. A pituitary adenoma would cause low or normal gonadotropins.")
            ]
          }),
          S(33, "Picture: evaluation algorithm", {
            pic: "<ul><li>Clinical suspicion → 8-10 AM total T → normal = eugonadal; low → repeat 8-10 AM total T, draw LH, FSH</li><li>Low T, LH and FSH not elevated → secondary hypogonadism → PRL, T4, 8 AM cortisol, Fe, transferrin; imaging (MRI)</li><li>Low T, LH and FSH elevated → primary hypogonadism → karyotype</li><li>Footnotes: males with acute or subacute illness should not be assessed (transient functional secondary hypogonadism); iron and transferrin check for hemochromatosis; MRI depends on age and T: a man under 40 with T under 250 ng/dL warrants MRI, but a man over 60 needs T under 150 ng/dL; MRI also if other pituitary hormones are abnormal (high prolactin, low T4 or low morning cortisol)</li></ul>",
            why: "<p>The algorithm: <b>secondary → prolactin, T4, 8 AM cortisol, iron/transferrin, ± MRI</b>; <b>primary → karyotype</b>. Don't test during acute illness. MRI threshold: <b>under 40 with T &lt;250</b>, <b>over 60 with T &lt;150</b>, or any other pituitary abnormality.</p>",
            q: [
              Q("In secondary hypogonadism, why are iron and transferrin checked?", "To look for hemochromatosis", ["To look for anemia from blood loss", "To check liver function", "To rule out Klinefelter"], "Hemochromatosis deposits iron in the pituitary and is a treatable, often missed, cause of secondary hypogonadism. Iron and transferrin saturation screen for it. Klinefelter is checked with a karyotype in primary disease, not iron studies."),
              Q("Per the algorithm footnote, a man younger than 40 needs an MRI if total testosterone is below:", "250 ng/dL", ["800 ng/dL", "500 ng/dL", "50 ng/dL"], "Younger men are less likely to have age-related low testosterone, so a very low level points toward a structural cause. A man under 40 with testosterone under 250 ng/dL gets a pituitary MRI, while an older man needs a much lower value (under 150) before imaging."),
              Q("Why shouldn't you test for hypogonadism during an acute illness?", "Acute illness causes a transient functional secondary hypogonadism", ["Testosterone rises during illness", "LH cannot be measured", "Illness causes primary failure"], "Acute or subacute illness temporarily suppresses the hypothalamic-pituitary axis, causing a functional secondary hypogonadism that resolves with recovery. Testing during illness would label a normal man as hypogonadal, so wait until he's well.")
            ]
          }),
          S(34, "Semen analysis", {
            why: "<p>Done mainly for <b>infertility</b>: sperm count and motility. A <b>severely low count (&lt;5 million/ejaculate)</b> can be primary or secondary. A <b>mildly low count with markedly abnormal motility</b> points to a <b>sperm function problem or primary</b>, not secondary.</p>",
            q: [
              Q("A semen analysis is primarily checked in men being evaluated for:", "Infertility", ["ED", "Low libido", "BPH"], "Semen analysis measures sperm count and motility, which matters mainly when a couple can't conceive. ED, low libido and BPH are evaluated in other ways."),
              Q("A mildly low sperm count with markedly abnormal motility suggests:", "A sperm function abnormality or primary hypogonadism", ["Secondary hypogonadism", "Normal semen", "Retrograde ejaculation only"], "In secondary hypogonadism the sperm are basically normal but under-stimulated, so counts tend to fall without major motility problems. A mildly low count with markedly abnormal motility points instead to a defect in the testis or the sperm themselves, so primary hypogonadism or a sperm function abnormality."),
              Q("What sperm count is severely subnormal?", "Less than 5 million per ejaculate", ["Less than 500 million per ejaculate", "Less than 100 million per ejaculate", "Less than 1,000 per ejaculate only"], "A count under about 5 million sperm per ejaculate is severely low. It can occur in both primary and secondary hypogonadism, so on its own it doesn't localize the problem.")
            ]
          }),
          S(35, "Primary: karyotype", {
            pic: "<ul><li>Karyotypes: normal male, Edwards syndrome, Patau syndrome, Klinefelter syndrome (47,XXY)</li></ul>",
            why: "<p>Primary hypogonadism with <b>no known acquired cause</b> (no mumps, no chemo, no torsion) → <b>karyotype</b> to look for <b>Klinefelter (47,XXY)</b>.</p>",
            q: [
              Q("Which test is considered in primary hypogonadism without a known acquired cause?", "Karyotype", ["Pituitary MRI", "Prolactin", "8 AM cortisol"], "Primary hypogonadism with no obvious acquired cause (no mumps, chemo, radiation or torsion) is often Klinefelter syndrome, so a karyotype is checked. MRI, prolactin and cortisol belong to the workup of secondary hypogonadism."),
              Q("Which syndrome does a karyotype in primary hypogonadism look for?", "Klinefelter syndrome", ["Kallmann syndrome", "Cushing syndrome", "Prader-Willi syndrome"], "Klinefelter syndrome (47,XXY) is the most common congenital cause of primary hypogonadism and can be missed into adulthood, so a karyotype is used to look for the extra X. Kallmann and Prader-Willi are secondary causes, and Cushing syndrome isn't chromosomal.")
            ]
          }),
          S(36, "Secondary: pituitary testing and MRI", {
            why: "<p>Acquired secondary → check other pituitary hormones: <b>8 AM cortisol, prolactin, thyroxine (free T4)</b>. <b>Always MRI</b> if other pituitary hormones are abnormal, <b>visual field defects</b> or neurologic signs. With no other clues, a mass is more likely the <b>younger and healthier</b> the man and the <b>lower</b> the testosterone.</p>",
            q: [
              Q("Which labs check for other pituitary deficiencies in acquired secondary hypogonadism?", "8 AM cortisol, prolactin and free T4", ["PSA, hematocrit and lipids", "LH, FSH and karyotype", "CMP, CBC and urinalysis"], "A process that knocks out gonadotropins may also knock out other pituitary hormones, so you check the other axes: 8 AM cortisol (ACTH), prolactin (prolactinoma or stalk compression) and free T4 (TSH). LH, FSH and karyotype were already used to classify it."),
              Q("When should an MRI always be done in secondary hypogonadism?", "With other pituitary hormone abnormalities, visual field defects or neurologic signs", ["In every man over 70", "Never", "Only if LH is high"], "Other pituitary hormone problems, a visual field defect (the optic chiasm sits right above the pituitary) or other neurologic signs all suggest a mass in the sellar region, so an MRI is always done. A high LH would point to primary disease, where pituitary imaging isn't needed."),
              Q("Without other clues, a pituitary mass on MRI is more likely when:", "The man is younger and healthier with a lower testosterone", ["The man is older with many illnesses", "Testosterone is near normal", "LH is high"], "In an older man with many illnesses, low testosterone is usually functional (age, obesity, illness). A young, otherwise healthy man with a very low testosterone has no such explanation, so a structural cause like a pituitary tumor becomes more likely.")
            ]
          })
        ],
        review: [
          Q("A 32-year-old with fatigue has a 4 PM total testosterone of 260 ng/dL. What next?", "Repeat a total testosterone between 8 and 10 AM", ["Start testosterone gel", "Order an MRI", "Order a karyotype"], "Testosterone peaks in the morning, so a 4 PM value can be low even in a normal man. The level must be repeated between 8 and 10 AM and confirmed twice before diagnosing hypogonadism. Treating or imaging based on one afternoon value would be premature."),
          Q("Two morning testosterones are 210 and 230 ng/dL; LH and FSH are high. What test comes next?", "Karyotype if no acquired cause", ["Pituitary MRI", "Prolactin and cortisol", "Repeat LH next year"], "Two low morning values confirm the deficiency, and high LH and FSH place it in the testis (primary). If there's no acquired cause like mumps or chemotherapy, the next step is a karyotype for Klinefelter. MRI and pituitary labs are for secondary disease."),
          Q("Two morning testosterones are 140 and 150 ng/dL in a 35-year-old; LH is low; he has headaches and a visual field cut. What is next?", "Pituitary MRI and other pituitary hormones", ["Karyotype", "Testicular ultrasound only", "Start testosterone and recheck in a year"], "Very low testosterone with a low LH is secondary hypogonadism, and headaches with a visual field cut suggest a pituitary mass pressing on the optic chiasm. He needs a pituitary MRI and checks of the other pituitary hormones. A karyotype is for primary disease."),
          Q("A man with BMI 37 has a total testosterone of 280 ng/dL but no symptoms beyond fatigue. Why might free testosterone help?", "Obesity lowers SHBG, so total testosterone may look falsely low", ["Obesity raises SHBG", "Free testosterone is always normal", "Obesity raises LH"], "Obesity lowers SHBG, the main carrier protein, so less testosterone is bound and the total reads lower even if the free, active hormone is fine. Measuring free testosterone tells you whether he's truly deficient. Aging, not obesity, raises SHBG."),
          Q("Which value is within the normal total testosterone range taught?", "550 ng/dL", ["150 ng/dL", "1,200 ng/dL", "50 ng/dL"], "The normal adult male total testosterone range taught is about 300-800 ng/dL, so 550 falls comfortably inside it. 150 and 50 are clearly low, and 1,200 is above the normal range.")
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
              Q("What is the initial treatment to induce spermatogenesis in secondary hypogonadism?", "Human chorionic gonadotropin (hCG)", ["Testosterone gel (AndroGel)", "Testosterone cypionate", "Sildenafil (Viagra)"], "In secondary hypogonadism the testis is healthy but missing LH (and FSH). hCG acts like LH, stimulating the Leydig cells to make testosterone inside the testis, where it supports sperm production. Exogenous testosterone does the opposite: it suppresses LH and FSH and lowers sperm production."),
              Q("hCG has the biologic activity of which hormone?", "LH", ["FSH", "Prolactin", "GnRH"], "hCG is structurally similar to LH and binds the same receptor, so it mimics LH's action on the Leydig cells, but with a longer half-life in the circulation. That's why it can replace missing LH in secondary hypogonadism."),
              Q("Who manages fertility induction in secondary hypogonadism?", "A fertility specialist (refer)", ["The primary care PA alone", "A cardiologist", "The emergency department"], "Inducing sperm production takes months of gonadotropin therapy and monitoring, so these men are referred and managed by a fertility specialist rather than in primary care.")
            ]
          }),
          S(38, "Delayed puberty treatment", {
            why: "<p>Refer to <b>pediatric endocrinology</b> (or get supervising physician input). Most reliable approach: <b>IM testosterone esters</b>: <b>testosterone enanthate or cypionate</b>, started low monthly.</p>",
            q: [
              Q("What is the most reliable treatment for a boy with delayed puberty?", "Intramuscular testosterone esters (enanthate or cypionate)", ["Testosterone pellets", "Nasal testosterone (Natesto)", "Oral testosterone"], "IM testosterone esters (enanthate or cypionate) are the most reliable and well-tested way to start puberty in a boy with delayed puberty, given in low doses at first. Pellets, nasal gel and oral forms aren't the standard for this."),
              Q("In family practice, where should a boy with delayed puberty be referred?", "Pediatric endocrinology", ["Urology", "Cardiology", "Psychiatry"], "Delayed puberty needs evaluation for constitutional delay versus true hypogonadism and careful dosing to avoid closing the growth plates early, so a family practice clinician should refer to pediatric endocrinology.")
            ]
          }),
          S(39, "How testosterone works: three hormones in one", {
            why: "<p>Testosterone acts three ways: <b>(1) directly</b> on the androgen receptor; <b>(2) as DHT</b> via <b>5-alpha reductase</b> (binds the receptor more strongly); <b>(3) as estradiol</b> via <b>aromatase</b>. The aromatase path explains gynecomastia.</p>",
            q: [
              Q("Which enzyme converts testosterone to DHT?", "5-alpha reductase", ["Aromatase", "Adenylate cyclase", "Guanylate cyclase"], "5-alpha reductase converts testosterone into DHT, a stronger androgen that drives the prostate, external genitalia and hair follicles. Aromatase converts testosterone to estradiol instead. This is why 5-alpha reductase inhibitors shrink the prostate."),
              Q("Which enzyme converts testosterone to estradiol?", "Aromatase", ["5-alpha reductase", "PDE-5", "17-hydroxylase"], "Aromatase converts testosterone into estradiol, which is how testosterone acts as an estrogen in some tissues (like closing growth plates and causing gynecomastia). 5-alpha reductase makes DHT, and PDE-5 is the erectile enzyme."),
              Q("How does DHT compare with testosterone at the androgen receptor?", "DHT binds more avidly", ["DHT binds less avidly", "DHT does not bind", "They bind identically"], "DHT binds the androgen receptor more tightly than testosterone, making it the more potent androgen in tissues that contain 5-alpha reductase, such as the prostate. That's why blocking its production shrinks the prostate.")
            ]
          }),
          S(40, "Picture: testosterone and DHT in target cells", {
            pic: "<ul><li>Stromal cells: testosterone → 5α-reductase type 2 → DHT → androgen receptor → nucleus DNA → growth factors</li><li>Epithelial cells: testosterone directly binds the androgen receptor → nucleus → growth factors</li><li>DHT also produced peripherally by type 1 and type 2 5α-reductase</li></ul>",
            why: "<p>In prostate stromal cells testosterone is turned into DHT by <b>5α-reductase type 2</b>, which drives growth. That is why testosterone can enlarge the prostate and why 5α-reductase inhibitors shrink it (standard teaching).</p>",
            q: [
              Q("In the stromal cell picture, which enzyme makes DHT?", "5α-reductase type 2", ["Aromatase", "Type 1 phosphodiesterase", "Guanylate cyclase"], "In prostate stromal cells, 5α-reductase type 2 converts testosterone to DHT, which binds the androgen receptor and switches on growth factors. This explains why testosterone therapy can enlarge the prostate and why 5α-reductase inhibitors shrink it (standard teaching).")
            ]
          }),
          S(41, "General principles of testosterone use", {
            why: "<p>Give testosterone <b>only to a man who is truly hypogonadal</b>. The goal is to bring testosterone <b>into the normal range</b>. Treating the <b>age-related decline</b> in men over 60 without pituitary or hypothalamic disease is <b>uncertain</b>.</p>",
            q: [
              Q("What is the principal goal of testosterone therapy?", "Restore serum testosterone to the normal range", ["Raise testosterone above normal", "Increase sperm count", "Lower LH to zero"], "Testosterone therapy is meant to bring a truly deficient man back into the normal range, not above it. Going above normal adds side effects without benefit, and therapy actually lowers sperm counts by suppressing LH and FSH."),
              Q("Treating age-related testosterone decline in men over 60 without pituitary disease is:", "Of uncertain benefit", ["Always recommended", "Contraindicated", "First line for fatigue"], "Testosterone naturally declines in many men over 60, but without pituitary or hypothalamic disease it isn't clear that replacing it helps more than it harms. So its role in age-related decline is uncertain, not routinely recommended and not contraindicated either.")
            ]
          }),
          S(42, "Desirable and undesirable effects", {
            why: "<p><b>Good</b>: develops/maintains secondary sex traits, ↑ libido, strength, fat-free mass, bone density. <b>Bad (directly from testosterone)</b>: <b>acne, prostate disorders (BPH), sleep apnea, erythrocytosis</b>. Mnemonic: <b>\"A PSE\"</b> = Acne, Prostate, Sleep apnea, Erythrocytosis (standard teaching).</p>",
            q: [
              Q("Which is an undesirable effect directly related to testosterone?", "Erythrocytosis", ["Hypoglycemia", "Hyperkalemia", "Bradycardia"], "Testosterone stimulates red blood cell production, so it can push the hematocrit too high (erythrocytosis). The other direct side effects are acne, prostate growth and sleep apnea. Hypoglycemia, hyperkalemia and bradycardia aren't testosterone effects."),
              Q("Which is a desirable effect of testosterone therapy?", "Increased bone density", ["Increased sleep apnea", "Increased hematocrit", "Increased acne"], "Testosterone builds bone (partly via conversion to estradiol), so restoring it increases bone density, along with libido, strength and fat-free mass. Sleep apnea, a rising hematocrit and acne are its undesirable effects.")
            ]
          }),
          S(43, "Time course of effects", {
            why: "<p>Within <b>3-6 months</b>: fat-free mass, prostate volume, red cell production, energy and sexual function rise. <b>Bone density takes 24 months</b> for full effect. Mood and cognition benefits are <b>not convincingly shown</b>.</p>",
            q: [
              Q("How long until testosterone's full effect on bone mineral density?", "24 months", ["2 weeks", "3 months", "6 months"], "Bone remodels slowly, so even though muscle, energy and sexual function improve within 3-6 months, the full effect on bone mineral density takes about 24 months of therapy."),
              Q("Which effects of testosterone appear within 3 to 6 months?", "Fat-free mass, prostate volume, erythropoiesis, energy and sexual function", ["Full bone density", "Improved cognition", "Shrinking prostate"], "Tissues that respond quickly, such as muscle, prostate, bone marrow, energy and sexual function, change within the first 3-6 months. Bone density takes about 24 months, cognition benefits are unproven, and testosterone enlarges rather than shrinks the prostate."),
              Q("What does the deck say about testosterone's effects on mood and cognition?", "They have not been demonstrated convincingly", ["They are proven and dramatic", "They worsen in all men", "They appear in 1 week"], "It has been suggested that testosterone improves mood and cognition, but studies haven't shown this convincingly. So you shouldn't promise these benefits; the proven effects are libido, muscle, fat-free mass, bone and red cell mass.")
            ]
          }),
          S(44, "The ideal testosterone product", {
            why: "<p>The ideal product <b>mimics the circadian rhythm</b> (peak early morning, trough late afternoon), has <b>few side effects</b>, brings levels <b>to normal</b> (no benefit above normal), and is <b>affordable</b>. <b>Injectables</b> are more often covered by insurance, but <b>gels are still first line</b>.</p>",
            q: [
              Q("Which testosterone form is technically first line?", "Topical gels", ["IM injections", "Subcutaneous pellets", "Oral tablets"], "Topical gels are technically first line because they give steady, near-physiologic levels without injections. Injections are cheaper and more often covered by insurance, but that's a cost issue, not the first-line choice."),
              Q("Which form is more likely covered by insurance?", "Injectables", ["Gels", "Patches", "Nasal gel"], "Insurers more often cover injectable testosterone because it is cheaper than gels and patches. That's why many men end up on injections even though gels are technically first line."),
              Q("When does normal testosterone peak during the day?", "Early morning", ["Late afternoon", "Midnight", "Right after meals"], "Normal testosterone peaks in the early morning and falls to a trough in the late afternoon. That's why the ideal product mimics this rhythm and why levels are drawn between 8 and 10 AM.")
            ]
          }),
          S(45, "Dosage forms and the schedule", {
            why: "<p>Forms: <b>topical gels (1st line)</b>, transdermal patch, intranasal, IM injection, buccal (<b>no longer in US</b>), subcutaneous pellet. <b>Oral is not used</b> (poor bioavailability, <b>hepatotoxicity</b>). Testosterone is a <b>Schedule III</b> controlled substance.</p>",
            q: [
              Q("Why is oral testosterone not used?", "Poor bioavailability and hepatotoxicity", ["It causes hypoglycemia", "It is too strong", "It is only for women"], "Swallowed testosterone is largely destroyed by the liver on first pass, so little reaches the circulation (poor bioavailability), and older oral forms were hepatotoxic. That's why the oral route isn't used."),
              Q("What DEA schedule is testosterone?", "Schedule III", ["Schedule I", "Schedule II", "Not controlled"], "Testosterone is a Schedule III controlled substance because it can be abused (for example by athletes and bodybuilders). This means prescribing has controlled-substance rules."),
              Q("Which testosterone form is no longer available in the US?", "Buccal", ["Gel", "Patch", "IM injection"], "The buccal (gum-applied) testosterone form has been discontinued in the US. Gels (first line), patches, nasal gel, IM injections and subcutaneous pellets remain available.")
            ]
          }),
          S(46, "Inappropriate testosterone use", {
            why: "<p>Use has jumped in healthy middle-aged and older men, partly from <b>direct-to-consumer ads</b> for vague symptoms (low energy, low sex drive). Diagnosis requires <b>symptoms/signs</b> AND <b>consistently low 8-10 AM testosterone on two occasions</b>.</p>",
            q: [
              Q("What has driven inappropriate testosterone use, per the slide?", "Direct-to-consumer advertising for nonspecific symptoms", ["Insurance mandates", "New lab methods", "Better generic prices"], "Advertising aimed straight at consumers framed common, vague complaints like low energy and less interest in sex as \"low T,\" so many healthy middle-aged and older men started testosterone without true deficiency. That's why the diagnosis must rest on symptoms plus confirmed low levels."),
              Q("The diagnosis of testosterone deficiency requires symptoms plus:", "Consistently low 8-10 AM testosterone on two occasions", ["One random low level", "A low PSA", "A high hematocrit"], "Symptoms like fatigue and low sex drive are nonspecific, and testosterone varies by time of day and illness. So the diagnosis needs both consistent symptoms/signs and two separate low 8-10 AM testosterone levels. One random level can be falsely low, and PSA or hematocrit don't diagnose deficiency.")
            ]
          }),
          S(47, "Gel: AndroGel 1% and 1.62%", {
            pic: "<ul><li>Photos of AndroGel packets and AndroGel 1.62% pump bottle</li></ul>",
            why: "<p><b>AndroGel</b> (testosterone gel 1% packets or 1.62% pump) is the classic first-line gel. Levels normalize <b>within 1 month</b>. Best absorbed on the <b>arms and shoulders</b>.</p>",
            q: [
              Q("What is the brand name of the 1% and 1.62% testosterone gel on the slide?", "AndroGel", ["Testim", "Fortesta", "Axiron"], "AndroGel is the classic first-line testosterone gel, sold as 1% packets and a 1.62% pump bottle. Testim is the 1% gel with the musk odor, Fortesta is the 2% gel for the thighs, and Axiron is the 2% solution for the axillae."),
              Q("Where is AndroGel absorbed most effectively?", "Arms and shoulders", ["Front and inner thighs", "Axillae", "Scrotum"], "AndroGel is labeled for the arms and shoulders, where it absorbs best. Each topical product has its own site: Fortesta on the front and inner thighs, Axiron in the axillae, and none of them on the genitals."),
              Q("How soon does AndroGel bring testosterone to normal?", "Within 1 month", ["Within 1 day", "After 6 months", "After 2 years"], "Daily AndroGel gives steady absorption through the skin, so serum testosterone reaches the normal range within about a month. That's also why the first follow-up level is checked a couple of months in, once it has stabilized.")
            ]
          }),
          S(48, "Gel: Testim 1%", {
            pic: "<ul><li>Photo of Testim 1% (testosterone gel) box and tube, labeled CIII</li></ul>",
            why: "<p><b>Testim</b> (testosterone 1% gel in tubes): applied to the <b>upper arms and shoulders</b>; known for a <b>musk-like odor</b>.</p>",
            q: [
              Q("Which testosterone gel is known for a musk-like odor?", "Testim", ["AndroGel", "Fortesta", "Natesto"], "Testim is the 1% gel in tubes, and reports note it leaves a musk-like odor, a practical complaint that can push a man to switch products. AndroGel, Fortesta and Natesto aren't known for this."),
              Q("Where is Testim applied?", "Upper arms and shoulders", ["Axillae", "Inner thighs", "Nostrils"], "Testim, like AndroGel, is applied to the upper arms and shoulders. Axillae are for Axiron, inner thighs for Fortesta and nostrils for Natesto.")
            ]
          }),
          S(49, "Gel: Fortesta 2%; solution: Axiron 2%", {
            why: "<p>Each product has its own site. <b>Fortesta</b> (2% gel, metered pump) → <b>front and inner thighs</b>. <b>Axiron</b> (2% solution with applicator) → <b>axillae</b>; <b>never on the genitals</b>. Memory: <b>F</b>ortesta = <b>F</b>ront of thighs; <b>A</b>xiron = <b>A</b>xilla.</p>",
            q: [
              Q("Where is Fortesta 2% gel applied?", "Front and inner thighs", ["Axillae", "Upper arms", "Abdomen"], "Fortesta, the 2% metered-pump gel, is applied to the front and inner thighs. Memory hook: Fortesta = Front of the thighs. Axillae belong to Axiron and arms/shoulders to AndroGel and Testim."),
              Q("Where is Axiron 2% solution applied?", "Both axillae", ["Front of thighs", "Scrotum", "Upper back"], "Axiron is a 2% solution with an applicator that goes on both underarms (axillae). Memory hook: Axiron = Axilla. The thighs are Fortesta's site."),
              Q("Where should Axiron solution never be applied?", "The genitals", ["The axillae", "Clean dry skin", "The underarm with an applicator"], "Axiron is meant for the underarms only; it should never be put on the genitals. Applying it to clean, dry underarm skin with the applicator is the correct use.")
            ]
          }),
          S(50, "Patch: Androderm", {
            why: "<p><b>Androderm</b> (testosterone transdermal patch) on the <b>arm or torso</b>, nongenital skin. Normalizes levels in most men, but <b>up to one third stop because of severe rash</b>; the rash responds to <b>steroids</b>, or switch to a gel.</p>",
            q: [
              Q("What is the brand name of the testosterone transdermal patch?", "Androderm", ["AndroGel", "Testopel", "Aveed"], "Androderm is the testosterone patch, worn on the arm or torso (non-genital skin). AndroGel is a gel, Testopel is a pellet and Aveed is an extra-long-acting injection."),
              Q("Why do up to one third of men stop the Androderm patch?", "Severe skin rash", ["Musk odor", "Nosebleeds", "Pulmonary oil microembolism"], "The patch uses chemical enhancers to push testosterone through the skin, and those irritate the skin enough that as many as a third of men can't continue because of a severe rash. Musk odor is Testim, nosebleeds are Natesto, and pulmonary oil microembolism is Aveed."),
              Q("How is the Androderm rash managed?", "Topical steroids or switch to a gel", ["Antibiotics", "Increase the dose", "Apply to the scrotum instead"], "The patch rash is an irritant reaction that responds well to topical steroids, and if it persists the man can switch to a gel. It isn't an infection, a higher dose would make it worse, and the patch should never go on the scrotum.")
            ]
          }),
          S(51, "Preventing secondary exposure to gels", {
            why: "<p>Protect others: <b>wash hands</b> after applying, <b>no skin contact until dry</b>, keep the site <b>dry for 4-5 hours</b>, keep <b>children and women</b> away from contaminated clothing. Testosterone is <b>pregnancy category X</b>.</p>",
            q: [
              Q("How long should the gel site stay dry after application?", "About 4-5 hours", ["15 minutes", "24 hours", "1 week"], "Water can wash off gel that hasn't fully absorbed, lowering his dose and spreading the drug. Keeping the site dry for about 4-5 hours lets it absorb, which also reduces transfer to others."),
              Q("What pregnancy category is testosterone?", "Category X", ["Category A", "Category B", "Category C"], "Testosterone is pregnancy category X: exposure can masculinize a developing fetus, so women who are or may become pregnant must avoid contact with it, including gel transfer from a partner."),
              Q("Which step prevents transfer of testosterone gel to others?", "Wash hands thoroughly after application", ["Apply it at night only", "Apply it to the genitals", "Cover with plastic wrap overnight"], "Gel left on the hands transfers easily to partners and children. Washing hands thoroughly after applying, letting it dry and avoiding skin contact prevent secondary exposure. Applying to the genitals or under plastic wrap doesn't prevent transfer.")
            ]
          }),
          S(52, "FDA boxed warning for gels", {
            why: "<p>The FDA put a <b>boxed warning on all testosterone gels</b> after <b>children (9 months to 5 years)</b> were exposed: <b>penile or clitoral enlargement</b>, early pubic hair, advanced bone age, more libido and aggression. Most reversed after exposure stopped, <b>except genital enlargement</b>.</p>",
            q: [
              Q("Why do all testosterone gels carry a boxed warning?", "Secondary exposure in young children", ["Hepatotoxicity", "Pulmonary oil microembolism", "Severe rash"], "The FDA put a boxed warning on every testosterone gel after young children (9 months to 5 years) touched treated skin or clothing and developed genital enlargement, early pubic hair, advanced bone age and aggression. Hepatotoxicity is the oral form, POME is Aveed and rash is the patch."),
              Q("Which effect of secondary exposure in children did NOT reverse after exposure stopped?", "Penile or clitoral enlargement", ["Aggressive behavior", "Increased libido", "Premature pubic hair"], "Most effects in exposed children (aggression, libido, early pubic hair) faded once exposure stopped, but penile or clitoral enlargement didn't reverse. That permanent change is why preventing transfer matters so much.")
            ]
          }),
          S(53, "IM injections: cypionate and enanthate", {
            why: "<p><b>Testosterone cypionate</b> (Depo-Testosterone) and <b>testosterone enanthate</b> (Xyosted for the subcutaneous autoinjector; brands are standard teaching): esters stored in oil and released slowly. <b>Advantage</b>: no daily dosing, every <b>1-3 weeks</b>. <b>Disadvantage</b>: it's a shot, and <b>peaks and troughs</b> cause mood, energy and libido swings.</p>",
            q: [
              Q("Which two testosterone esters are the long-acting IM injections?", "Testosterone cypionate and testosterone enanthate", ["Testosterone undecanoate and propionate", "Methyltestosterone and fluoxymesterone", "Testopel and Natesto"], "Cypionate and enanthate are fatty-acid esters of testosterone in oil; injected into muscle, they're stored and released gradually over 1-3 weeks. Undecanoate is the extra-long-acting form (Aveed), and Testopel and Natesto aren't injections."),
              Q("What is a disadvantage of cypionate/enanthate injections?", "Fluctuating levels can cause mood, energy and libido swings", ["Daily dosing", "Transfer to children", "Severe skin rash"], "An injection gives a high peak soon after the shot and a low trough before the next one. Some men feel those swings as changes in mood, energy and libido. Daily dosing and transfer to children are gel problems, and rash is the patch."),
              Q("How often are cypionate/enanthate injections given?", "Every 1-3 weeks", ["Daily", "Every 10 weeks", "Every 6 months"], "Because the oil depot releases testosterone slowly, cypionate and enanthate can be given every 1-3 weeks, which frees the man from daily dosing. Every 10 weeks is Aveed."),
              Q("What is the brand name of testosterone cypionate injection (standard teaching)?", "Depo-Testosterone", ["Aveed", "Androderm", "Striant"], "Testosterone cypionate injection is sold as Depo-Testosterone (standard teaching). Aveed is testosterone undecanoate, Androderm is the patch, and Striant was the buccal tablet.")
            ]
          }),
          S(54, "Extra-long-acting IM: testosterone undecanoate (Aveed)", {
            why: "<p><b>Testosterone undecanoate (Aveed)</b>: injected <b>only into the buttocks</b>, second dose at 4 weeks, then <b>every 10 weeks</b>. Risks: rare <b>pulmonary oil microembolism (POME)</b> and <b>anaphylaxis</b>, so it's only through the <b>AVEED REMS</b> program.</p>",
            q: [
              Q("What is the brand name of extra-long-acting testosterone undecanoate?", "Aveed", ["Depo-Testosterone", "Testopel", "Natesto"], "Testosterone undecanoate is sold as Aveed, the extra-long-acting injection given into the buttocks every 10 weeks after loading. Depo-Testosterone is cypionate, Testopel is a pellet and Natesto is nasal."),
              Q("Which rare risks are linked to testosterone undecanoate injection?", "Pulmonary oil microembolism and anaphylaxis", ["Severe rash and musk odor", "Nosebleeds and rhinorrhea", "Gum irritation and bitter taste"], "Aveed is a large volume of oil, and rarely some of it gets into the bloodstream and lodges in the lungs (pulmonary oil microembolism), causing cough and shortness of breath; anaphylaxis can also happen. Rash and odor are topical problems, nosebleeds are nasal, and gum irritation was buccal."),
              Q("After the loading doses, how often is Aveed given?", "Every 10 weeks", ["Every week", "Every 3 days", "Every year"], "Undecanoate is released very slowly from its oil depot, so after the first dose and a second dose 4 weeks later it only needs to be given every 10 weeks."),
              Q("Why is Aveed only available through a restricted program?", "Risk of pulmonary oil microembolism and anaphylaxis (REMS)", ["It is a Schedule I drug", "It must be compounded", "It causes hepatotoxicity"], "Because of the rare but serious risks of pulmonary oil microembolism and anaphylaxis right after injection, Aveed is only available through a REMS (Risk Evaluation and Mitigation Strategy) program that requires observation after each dose. It is Schedule III, not Schedule I.")
            ]
          }),
          S(55, "Buccal: Striant SR", {
            pic: "<ul><li>Drawing of a buccal tablet placed on the gum above the upper incisors</li></ul>",
            why: "<p><b>Striant SR</b> (buccal testosterone): stuck to the gum above the upper incisors twice a day. Problems: <b>gum irritation and bitter taste</b>. <b>No longer available in the US.</b></p>",
            q: [
              Q("Which testosterone product is the buccal tablet?", "Striant SR", ["Testopel", "Natesto", "Axiron"], "Striant SR was the buccal tablet that stuck to the gum above the upper incisors and released testosterone through the cheek lining into the blood. It is no longer available in the US. Testopel is a pellet, Natesto is nasal and Axiron is a solution."),
              Q("What side effects are linked to the buccal tablet?", "Gum irritation and bitter taste", ["Severe rash", "Nosebleeds", "Pellet extrusion"], "Because the tablet sat against the gum all day, it commonly caused local gum irritation and a bitter taste. Rash belongs to the patch, nosebleeds to the nasal gel and extrusion to pellets.")
            ]
          }),
          S(56, "Pellets: Testopel", {
            pic: "<ul><li>Drawing of pellet insertion with a trocar into subcutaneous fat (layers: skin, fatty tissue, muscle) after local anesthetic</li></ul>",
            why: "<p><b>Testopel</b> (subcutaneous testosterone pellets): implanted with a <b>trocar</b> under local anesthesia into fat of the buttocks, lower abdomen or thigh, every <b>3-6 months</b>. Risks: <b>extrusion, infection, fibrosis</b>. <b>Not routinely recommended</b> (needs a procedure, less data).</p>",
            q: [
              Q("What is Testopel?", "Subcutaneous testosterone pellets", ["A nasal gel", "A buccal tablet", "A transdermal patch"], "Testopel is a set of testosterone pellets implanted under the skin (buttocks, lower abdomen or thigh) with a trocar every 3-6 months. It isn't a nasal gel, buccal tablet or patch."),
              Q("Which adverse events are linked to testosterone pellets?", "Pellet extrusion, infection and fibrosis", ["Musk odor and transfer", "POME and anaphylaxis", "Nasal scab and epistaxis"], "Because pellets are implanted through a small incision, they can work their way out (extrusion), get infected or cause local fibrosis. Musk odor and transfer belong to gels, POME to Aveed, and nasal problems to Natesto."),
              Q("Why are testosterone pellets not routinely recommended?", "They need a surgical procedure and have less study data", ["They are first line", "They are taken orally", "They cause hepatotoxicity"], "Pellets require a minor surgical procedure every few months, and there is less study data on them than on gels and injections, so they aren't a routine choice. Gels are first line, and pellets are neither oral nor hepatotoxic.")
            ]
          }),
          S(57, "Nasal gel: Natesto", {
            why: "<p><b>Natesto</b> (nasal testosterone gel): one pump in each nostril <b>three times daily</b>. <b>Advantage: minimal transfer</b> to partners or kids. <b>Disadvantages</b>: frequent dosing, poor fit for <b>allergy or sinus</b> patients. AEs: <b>rhinorrhea, epistaxis</b>, nasopharyngitis, sinusitis, nasal scab.</p>",
            q: [
              Q("What is the brand name of nasal testosterone gel?", "Natesto", ["Testim", "Striant", "Testopel"], "Natesto is the nasal testosterone gel given by metered pump into each nostril. Testim is a skin gel, Striant was buccal and Testopel is a pellet."),
              Q("What is the main advantage of nasal testosterone?", "Minimal risk of transfer to a partner or child", ["Once-weekly dosing", "Best for chronic sinusitis", "No need for monitoring"], "Because the gel goes inside the nose rather than on the skin, there's little chance of rubbing it onto a partner or child, a real advantage over skin gels. It needs dosing three times a day, isn't for chronic sinus disease, and still needs monitoring."),
              Q("Which adverse effect is typical of nasal testosterone?", "Epistaxis", ["Gum irritation", "Pellet extrusion", "Pulmonary oil microembolism"], "Placing gel in the nostrils irritates the nasal lining, causing rhinorrhea, nosebleeds (epistaxis), nasopharyngitis, sinusitis and scabs. Gum irritation was the buccal tablet, extrusion is pellets and POME is Aveed."),
              Q("How often is nasal testosterone dosed?", "Three times daily", ["Once weekly", "Every 10 weeks", "Once monthly"], "Nasal testosterone is absorbed and cleared quickly, so it must be given three times a day, its main disadvantage. Every 10 weeks is Aveed.")
            ]
          }),
          S(58, "hCG and the fertility warning", {
            why: "<p><b>hCG is not an androgen</b>: it makes the testes produce <b>both testosterone and sperm</b>, given SC/IM 2-3 times a week. Key teaching: <b>exogenous testosterone suppresses LH → lowers intratesticular testosterone → stops sperm</b>. Men who want children should get another treatment.</p>",
            q: [
              Q("Why should a man who wants to father children avoid exogenous testosterone?", "It suppresses LH, lowering intratesticular testosterone and spermatogenesis", ["It causes testicular cancer", "It raises FSH too much", "It damages the vas deferens"], "Exogenous testosterone feeds back on the pituitary and shuts down LH (and FSH). Without LH the testis stops making its own testosterone, and the very high testosterone level inside the testis that sperm production depends on falls, so sperm counts drop. A man who wants children should get another treatment, like hCG."),
              Q("Which therapy stimulates both testosterone and sperm production?", "hCG", ["Testosterone cypionate", "AndroGel", "Testopel"], "hCG acts like LH on the testis, so the testis makes its own testosterone, which keeps the high intratesticular level needed for sperm. Exogenous testosterone (cypionate, AndroGel, Testopel) raises blood levels but suppresses sperm production."),
              Q("Is hCG an androgen?", "No, it stimulates the testes to make testosterone", ["Yes, it is a testosterone ester", "Yes, it is DHT", "No, it is an estrogen"], "hCG is a gonadotropin, not an androgen: it acts like LH and stimulates the testis's own Leydig cells to make testosterone (and supports sperm production). It's neither a testosterone ester, DHT nor an estrogen.")
            ]
          }),
          S(59, "Adverse effects of testosterone replacement", {
            why: "<p><b>Sodium retention</b> (weight gain, worse HTN, edema). <b>Gynecomastia</b> (aromatized to estrogen). <b>Lipids</b>: overall neutral, lowers total and HDL. <b>VTE.</b> Cardiovascular risk: uncertain.</p>",
            q: [
              Q("Testosterone causes gynecomastia because:", "It is converted to estrogen in peripheral tissues", ["It lowers prolactin", "It raises cortisol", "It blocks aromatase"], "Peripheral tissues like fat contain aromatase, which turns some of the extra testosterone into estradiol. That estrogen stimulates breast tissue, causing gynecomastia. Testosterone doesn't work through prolactin or cortisol here."),
              Q("What does testosterone do to cholesterol overall?", "Neutral effect, lowering total and HDL cholesterol", ["Raises HDL a lot", "Raises LDL a lot", "Causes severe hypertriglyceridemia"], "Testosterone lowers total cholesterol but also lowers HDL, so the two effects roughly cancel and the overall lipid effect is called neutral. It doesn't raise HDL or cause large LDL or triglyceride increases."),
              Q("Sodium retention from testosterone can cause:", "Weight gain, worse hypertension and edema", ["Hyponatremia", "Dehydration", "Hypotension"], "Testosterone makes the kidneys hold on to sodium, and water follows. That extra fluid shows up as weight gain, edema and higher blood pressure, and it can worsen heart failure. It doesn't cause hyponatremia, dehydration or hypotension."),
              Q("Which clotting risk is listed for testosterone?", "Venous thromboembolism", ["Thrombocytopenia", "Hemophilia", "Disseminated intravascular coagulation"], "Testosterone is linked to venous thromboembolism (DVT/PE), partly because it raises red cell mass and blood viscosity. It doesn't cause thrombocytopenia, hemophilia or DIC.")
            ]
          }),
          S(60, "Contraindications to testosterone", {
            why: "<p>Six contraindications: <b>prostate cancer</b> (nodule or PSA &gt;4, or &gt;3 high-risk → urology), <b>breast cancer</b>, <b>severe LUTS</b> (get a post-void residual first), <b>erythrocytosis Hct &gt;50%</b> (get Hct first), <b>severe untreated sleep apnea</b>, <b>uncontrolled heart failure</b> (sodium retention).</p>",
            q: [
              Q("Which hematocrit is a contraindication to starting testosterone?", "Greater than 50%", ["Greater than 35%", "Less than 40%", "Greater than 42%"], "Testosterone stimulates red cell production, so a man who already has a hematocrit over 50% (erythrocytosis) would be pushed higher, raising clot and stroke risk. Hematocrit is checked before starting for this reason."),
              Q("A man on testosterone evaluation has a PSA of 4.6 ng/mL. What should you do?", "Refer for urologic consultation before therapy", ["Start testosterone and recheck in a year", "Ignore it", "Double the dose"], "Testosterone can stimulate prostate cancer, so a PSA over 4 (or over 3 in a high-risk man) or a nodule must be evaluated by urology before therapy. Starting testosterone first could feed an undiagnosed cancer."),
              Q("Which cancer is a contraindication to testosterone besides prostate cancer?", "Breast cancer", ["Basal cell carcinoma", "Thyroid cancer", "Colon polyps"], "Testosterone is partly converted to estradiol, and breast cancer can be hormone-driven, so breast cancer in a man is a contraindication along with prostate cancer. The other choices aren't hormone-sensitive cancers."),
              Q("Why must heart failure be controlled before testosterone?", "Testosterone retains sodium", ["Testosterone causes bradycardia", "Testosterone lowers blood pressure", "Testosterone causes hyperkalemia"], "Testosterone causes sodium and water retention, which would add fluid to a heart that already can't handle it and could tip uncontrolled heart failure into decompensation. It doesn't cause bradycardia, hypotension or hyperkalemia."),
              Q("Before starting testosterone in a man with severe LUTS, what test should be done first?", "Post-void residual", ["Karyotype", "Semen analysis", "Nocturnal penile tumescence"], "Testosterone can enlarge the prostate and worsen urinary obstruction. In a man with severe LUTS, a post-void residual (and maybe flow rate) shows how much he's already retaining before you add something that could make it worse.")
            ]
          })
        ],
        review: [
          Q("A 30-year-old with secondary hypogonadism wants children soon. What treatment fits?", "hCG under a fertility specialist", ["Testosterone cypionate (Depo-Testosterone)", "AndroGel", "Testopel pellets"], "Testosterone would suppress his LH and FSH and lower his sperm count, the opposite of what he wants. hCG acts like LH on his healthy testes, raising both testosterone and sperm production, and is managed by a fertility specialist."),
          Q("A man on AndroGel has a 3-year-old at home. Which advice matters most?", "Wash hands, let it dry, cover the site and keep children away from treated skin and clothes", ["Apply it to the scrotum to hide it", "Switch to oral testosterone", "Apply right before bathing"], "Testosterone gel can transfer from skin or clothing to a child and cause permanent genital enlargement, early puberty signs and advanced bone age, which is why gels carry a boxed warning. Washing hands, letting the gel dry and covering the site prevents that."),
          Q("A man wants testosterone but has untreated severe obstructive sleep apnea. What is correct?", "It is a contraindication until the apnea is treated", ["Start the gel; apnea doesn't matter", "Start Aveed instead", "Use a higher dose"], "Testosterone can worsen obstructive sleep apnea, so severe untreated apnea is a contraindication. Once the apnea is treated (for example with CPAP), therapy can be reconsidered. Switching products or doses doesn't remove the risk."),
          Q("A man on IM testosterone cypionate every 2 weeks complains of mood swings. Why?", "Fluctuating peaks and troughs between injections", ["Allergy to the oil", "Pulmonary oil microembolism", "Hepatotoxicity"], "An IM ester produces a high peak a few days after the shot and a low trough before the next. Some men feel these swings in mood, energy and libido. An allergy, POME or liver toxicity wouldn't present this way."),
          Q("Match the product to its site: Axiron.", "Axillae", ["Upper arms and shoulders", "Front and inner thighs", "Nostrils"], "Axiron is the 2% solution applied with an applicator to both axillae (Axiron = Axilla). Arms/shoulders are AndroGel and Testim, thighs are Fortesta, and nostrils are Natesto."),
          Q("Which testosterone product requires a REMS program?", "Aveed (testosterone undecanoate)", ["Androderm patch", "AndroGel", "Natesto"], "Aveed, the extra-long-acting undecanoate injection, carries rare risks of pulmonary oil microembolism and anaphylaxis right after injection, so it is only available through a REMS program. The patch, AndroGel and Natesto don't have this restriction.")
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
              Q("When should testosterone be checked after starting therapy or changing a dose?", "2-3 months", ["1 week", "1 year", "Only if symptoms worsen"], "It takes a few months on a stable dose for levels to settle and for effects and side effects to show, so testosterone is rechecked 2-3 months after starting or changing the dose. A week is too soon and a year too long."),
              Q("When is testosterone measured on long-acting IM injections?", "Midway between injections", ["Right before the next injection only", "The day of the injection", "Any time, it doesn't matter"], "With IM injections, levels spike after the shot and fall before the next, so a level drawn right after would be falsely high and one right before falsely low. Measuring midway gives the average exposure."),
              Q("What mid-normal target is given for long-acting IM testosterone measured midway?", "500-600 ng/dL", ["100-200 ng/dL", "900-1,200 ng/dL", "300 ng/dL exactly"], "Halfway between injections, testosterone should sit in the middle of the normal range, around 500-600 ng/dL. Much higher means the dose is too high; much lower means it's too low."),
              Q("How often is testosterone monitored once the dose is stable?", "Every 6-12 months", ["Every week", "Every 5 years", "Never"], "Once a man is on a stable dose, testosterone (and side effects) are checked every 6-12 months to keep levels normal and catch problems like erythrocytosis."),
              Q("Why are two testosterone levels recommended before changing a gel dose?", "Gel levels can vary substantially", ["Gel levels never change", "Gel lowers LH to zero", "Gel causes lab interference"], "Gel absorption varies from day to day depending on skin, application and timing, so one level may not reflect his usual exposure. Two levels are recommended before adjusting the dose.")
            ]
          }),
          S(62, "Follow-up testing list", {
            why: "<p>Primary hypogonadism: <b>LH normalizing</b> shows the dose is adequate. <b>Bone density every 2 years</b> (PRN). <b>PSA and prostate exam at 3 months and 1 year</b>. <b>Hematocrit at 3-6 months</b>. Monitor <b>cardiovascular risk</b>.</p>",
            q: [
              Q("When is hematocrit checked after starting testosterone?", "3-6 months", ["1 week", "2 years", "Only at baseline"], "Testosterone stimulates red cell production, and the hematocrit rise appears within the first few months, so it's checked 3-6 months after starting. A hematocrit over 50% is erythrocytosis and needs action."),
              Q("When are PSA and prostate exam done after starting testosterone?", "At 3 months and 1 year", ["Every month", "Only at 5 years", "Never on therapy"], "Testosterone can unmask or stimulate prostate cancer, so PSA and a prostate exam are repeated at 3 months and again at 1 year after starting, compared with baseline."),
              Q("How often is bone density reassessed on testosterone?", "Every 2 years, as needed", ["Every month", "Every 10 years", "Never"], "Bone responds slowly to testosterone (full effect takes about 2 years), so bone density is reassessed about every 2 years, as needed."),
              Q("In primary hypogonadism, which lab helps judge whether the testosterone dose is adequate?", "Normalization of serum LH", ["Prolactin", "FSH rising further", "Free T4"], "In primary hypogonadism LH is high because there's no testosterone feedback. If the replacement dose is adequate, testosterone feedback returns and LH falls back toward normal. So a normalizing LH shows the dose is enough.")
            ]
          }),
          S(63, "Section break (personal photo)", {
            pic: "<ul><li>Section break slide with a personal photo (not shown here)</li></ul>"
          })
        ],
        review: [
          Q("A man started AndroGel 10 weeks ago. Which set of follow-up checks is due around now?", "Testosterone level, PSA/prostate exam and hematocrit", ["Bone density and karyotype", "MRI and prolactin", "Semen analysis only"], "At about 10 weeks he is in the window for his first testosterone level (2-3 months), his PSA and prostate exam (3 months) and his hematocrit (3-6 months). Bone density is every 2 years, and karyotype, MRI and semen analysis aren't routine follow-up."),
          Q("A man on testosterone cypionate has a level of 950 ng/dL measured midway between injections. What should you do?", "Lower the dose", ["Raise the dose", "Keep the same dose", "Switch to a higher-dose gel"], "A midway level should be mid-normal, about 500-600 ng/dL. At 950 ng/dL he is above that, which adds side effects like erythrocytosis without benefit, so the dose should be lowered."),
          Q("A man's hematocrit rises to 54% on testosterone. Which adverse effect is this?", "Erythrocytosis", ["Gynecomastia", "Sleep apnea", "Hepatotoxicity"], "Testosterone stimulates erythropoiesis, and a hematocrit over 50% is erythrocytosis. That thickens the blood and raises clot risk, so the dose is lowered or therapy held.")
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
              Q("Normal male sexual function requires interactions among which systems?", "Vascular, neurologic, hormonal and psychological", ["Respiratory, renal, hepatic and GI", "Skeletal, muscular and dermatologic", "Immune and lymphatic only"], "An erection needs a desire or stimulus (psychological), nerve signals (neurologic), adequate testosterone (hormonal) and blood flow into the penis (vascular). A failure in any one can cause ED, which is why ED has so many causes.")
            ]
          }),
          S(66, "Types of erections: psychogenic, reflex, nocturnal", {
            why: "<p><b>Psychogenic</b> (sights, sounds): brain → <b>T11-L2</b> → pelvis; more common when young. <b>Reflex</b> (touch): <b>S2-S4</b> reflex arc; more common in mature years. <b>Nocturnal</b>: <b>3-4 per night, only in REM</b>, lifelong, often fade after urination.</p>",
            q: [
              Q("Psychogenic erections travel through which spinal levels?", "T11 to L2", ["S2 to S4", "C5 to C7", "L4 to S1"], "Psychogenic erections start in the brain from sights, sounds or thoughts, and the signal travels down the sympathetic thoracolumbar outflow at T11-L2 to the pelvic blood vessels. S2-S4 is the reflex (touch) pathway."),
              Q("Reflex erections from touch use which spinal roots?", "S2 to S4", ["T11 to L2", "C1 to C4", "T1 to T4"], "Reflex erections come from touching the genitals, which triggers a spinal reflex arc through the sacral roots S2-S4 (the parasympathetic \"point\" center). Thoracolumbar T11-L2 carries psychogenic signals."),
              Q("Nocturnal erections occur during which sleep stage?", "Only REM sleep", ["Only stage 1", "Only deep slow-wave sleep", "Any stage equally"], "Nocturnal erections happen during REM sleep, which is why they occur several times a night and are often present on waking. Their presence suggests the vascular and nerve pathways work, which helps separate psychogenic from organic ED."),
              Q("How many nocturnal erections occur per night?", "3-4", ["1", "10-12", "None after age 50"], "Healthy men have about 3-4 nocturnal erections a night, starting in early adolescence and continuing through life. They track REM cycles.")
            ]
          }),
          S(67, "Two chemical pathways: NO-cGMP and PGE-cAMP", {
            html: "<ul><li>Role of acetylcholine (ACh) and nitric oxide (NO) in erection production: two pathways</li><li>Sexual stimuli → ACh causes ↑ NO → NO ↑ guanylate cyclase activity → ↑ conversion of GTP to cGMP → ↓ Ca concentrations of smooth muscle → vasodilation of corpora sinuses and penile arteries → erection occurs<ul><li><b>Mechanism affected by PDE5 inhibitors</b></li></ul></li><li>Sexual stimuli → ACh OR prostaglandin E ↑ activity of adenyl cyclase → ↑ conversion of ATP to cAMP → ↓ Ca concentrations of smooth muscle → vasodilation of corpora sinuses and penile arteries → erection occurs<ul><li><b>Mechanism affected by alprostadil</b></li></ul></li><li>[picture: NO → guanylate cyclase → GTP → cGMP (broken down by PDE-5 to GMP) → ↓ Ca²⁺ → smooth muscle relaxation → penile erection]</li></ul>",
            why: "<p>Two roads to the same end (↓ calcium → smooth muscle relaxes): <b>NO → guanylate cyclase → cGMP</b> (PDE-5 breaks cGMP down; <b>PDE-5 inhibitors</b> work here), and <b>PGE → adenylate cyclase → cAMP</b> (<b>alprostadil</b> works here). Memory: <b>G</b>MP for <b>G</b>uanylate and Viagra; <b>A</b>MP for <b>A</b>denylate and <b>A</b>lprostadil.</p>",
            q: [
              Q("Nitric oxide increases which enzyme's activity?", "Guanylate cyclase", ["Adenylate cyclase", "Aromatase", "5-alpha reductase"], "Nitric oxide released from nerves and endothelium activates guanylate cyclase, which converts GTP to cGMP. cGMP lowers calcium in the smooth muscle so it relaxes and blood fills the corpora. Adenylate cyclase is the prostaglandin/cAMP pathway."),
              Q("Which second messenger does the PDE-5 inhibitor pathway raise?", "cGMP", ["cAMP", "IP3", "Calcium"], "PDE-5 normally breaks cGMP down. PDE-5 inhibitors block that, so cGMP from the nitric oxide pathway builds up and smooth muscle relaxation lasts longer. cAMP is the prostaglandin (alprostadil) pathway."),
              Q("Which drug acts through adenylate cyclase and cAMP?", "Alprostadil", ["Sildenafil (Viagra)", "Tadalafil (Cialis)", "Vardenafil (Levitra)"], "Alprostadil is prostaglandin E1. It activates adenylate cyclase, raising cAMP, which lowers smooth muscle calcium and relaxes the corpora. Because it works downstream of nitric oxide, it still works when the NO pathway is damaged, unlike sildenafil, tadalafil and vardenafil, which act on cGMP."),
              Q("What final change in smooth muscle causes vasodilation and erection in both pathways?", "Decreased intracellular calcium", ["Increased intracellular calcium", "Increased sodium", "Decreased potassium"], "Smooth muscle contracts when intracellular calcium is high. Both cGMP and cAMP lower calcium in the cavernous smooth muscle, so it relaxes, the sinusoids open and blood fills the corpora. More calcium would keep the penis flaccid.")
            ]
          }),
          S(68, "Physiology simplified", {
            why: "<p>One line: <b>stimulation → NO → ↑ cGMP → cavernous smooth muscle relaxes → more blood to the penis</b>.</p>",
            q: [
              Q("What is the simplified chain of erection?", "Stimulation → nitric oxide → more cGMP → cavernous smooth muscle relaxation → more penile blood flow", ["Stimulation → adrenaline → smooth muscle contraction → erection", "Testosterone → DHT → erection", "Stimulation → PDE-5 → more cGMP breakdown → erection"], "Sexual stimulation releases nitric oxide, which raises cGMP, which relaxes cavernous smooth muscle so blood rushes into the penis. Adrenaline and contraction cause detumescence, and PDE-5 breaks cGMP down, which ends an erection.")
            ]
          }),
          S(69, "Must-haves for an erection", {
            why: "<p>Two must-haves: <b>adequate arterial inflow</b> (oxygen to the corpora) and <b>enough nitric oxide synthase</b> to make NO. Blood flows from the <b>hypogastric arteries</b>, pressure rises in the corpora and <b>compresses the emissary veins</b> so blood can't leave (veno-occlusion).</p>",
            q: [
              Q("Which two things are MUST HAVES for erectile activity?", "Adequate arterial inflow and sufficient nitric oxide synthase", ["High testosterone and low prolactin", "Normal PSA and normal hematocrit", "Intact cremasteric reflex and REM sleep"], "An erection is a blood-filling event, so it needs good arterial inflow, and the trigger for opening the vessels is nitric oxide, so the tissue needs enough nitric oxide synthase to make it. Hormones and lab values support function but aren't the mechanical must-haves."),
              Q("What keeps blood in the penis during an erection?", "Rising intracavernosal pressure blocks venous outflow through the emissary veins", ["Contraction of the corpora", "A valve in the urethra", "Testosterone binding the veins"], "As arterial blood fills the cavernous spaces, pressure rises and squeezes the small emissary veins against the tough tunica albuginea, trapping blood inside. This veno-occlusive mechanism is why a \"venous leak\" causes erections that can't be maintained."),
              Q("From which arterial system does blood flow to the erectile chambers?", "The hypogastric (internal iliac) arterial system", ["The femoral artery", "The inferior mesenteric artery", "The renal artery"], "Penile blood comes from the internal pudendal arteries, branches of the hypogastric (internal iliac) system. Atherosclerosis in that system, often with other vascular disease, causes vasculogenic ED.")
            ]
          })
        ],
        review: [
          Q("A man with a T8 spinal cord injury still has erections when touched but not from visual stimuli. Why?", "Reflex erections use the intact S2-S4 arc while psychogenic ones need the T11-L2 pathway from the brain", ["He has a vascular cause", "Low testosterone", "PDE-5 deficiency"], "Psychogenic erections need signals from the brain to travel down the cord to T11-L2, which a T8 injury cuts off. Reflex erections only need the local sacral reflex arc at S2-S4, which sits below the injury and is still intact, so touch still works (standard teaching)."),
          Q("A diabetic has damaged endothelium and less nitric oxide. Which pathway is impaired?", "NO-guanylate cyclase-cGMP", ["PGE-adenylate cyclase-cAMP", "Aromatase", "5-alpha reductase"], "Diabetes damages endothelium and nerves, so less nitric oxide is released. With less NO, guanylate cyclase makes less cGMP and the smooth muscle doesn't relax well. This is also why PDE-5 inhibitors (which need some NO to work) are less effective in diabetics."),
          Q("A man says he wakes with firm erections but can't get one with his partner. What does this suggest?", "The vascular and neural pathways work, so a psychogenic cause is likely", ["Severe arterial disease", "Spinal cord injury", "Venous leak only"], "Morning and nocturnal erections show that the blood vessels, nerves and hormones can produce a full erection. If he can't get one only in sexual situations, the problem is psychological, such as performance anxiety (standard teaching). Arterial disease or cord injury would affect all erections.")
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
              Q("Which three ejaculatory disorders are listed?", "Premature ejaculation, delayed ejaculation and anejaculation", ["Priapism, Peyronie and phimosis", "Hematospermia, dysuria and urgency", "Retrograde flow, hydrocele and varicocele"], "The deck groups ejaculatory disorders as premature ejaculation, delayed ejaculation and anejaculation (no ejaculation). Priapism, Peyronie and phimosis are penile conditions, and hematospermia or hydrocele aren't ejaculatory timing disorders.")
            ]
          }),
          S(71, "Decreased libido and ejaculatory dysfunction", {
            why: "<p><b>Low libido</b> rises with age and often comes with other sexual problems. Causes: <b>meds (SSRIs, anti-androgens, 5-alpha reductase inhibitors, opioids)</b>, alcohol and drugs, <b>depression</b>, relationship problems, fatigue, <b>low testosterone</b>. SSRIs ↑ serotonin and ↓ dopamine, which dulls arousal. <b>Ejaculatory dysfunction</b> = delayed → anejaculation, plus <b>retrograde ejaculation</b>.</p>",
            q: [
              Q("Which medication class is a common cause of decreased libido?", "SSRIs", ["Statins", "ACE inhibitors", "Proton pump inhibitors"], "SSRIs raise serotonin, which dampens dopamine-driven desire and arousal, so low libido (and delayed ejaculation) are common side effects. Statins, ACE inhibitors and PPIs aren't on the libido list."),
              Q("How do SSRIs lower sexual arousal, per the notes?", "They raise serotonin, which can lower dopamine", ["They lower serotonin", "They raise testosterone", "They block nitric oxide directly"], "Dopamine drives sexual desire and arousal, and serotonin opposes it. SSRIs raise serotonin, which lowers dopamine signaling, so libido and arousal fall. They don't lower serotonin or raise testosterone."),
              Q("Which is included under ejaculatory dysfunction?", "Retrograde ejaculation", ["Priapism", "Peyronie disease", "Phimosis"], "Ejaculatory dysfunction covers the range from delayed ejaculation to anejaculation and retrograde ejaculation, where semen goes backward into the bladder. Priapism, Peyronie and phimosis are structural penile problems, not ejaculation disorders.")
            ]
          }),
          S(72, "Premature ejaculation: definition", {
            why: "<p>PE needs all three: (1) ejaculation <b>always or nearly always within about 1 minute</b> of penetration (lifelong or a new bothersome change), (2) <b>can't delay</b> it on all or nearly all penetrations, <b>AND</b> (3) <b>negative personal consequences</b> (distress, frustration, avoiding intimacy).</p>",
            q: [
              Q("Premature ejaculation is ejaculation within approximately how long of penetration?", "1 minute", ["5 minutes", "10 minutes", "30 seconds is not enough for the definition"], "Premature ejaculation is defined as ejaculation always or nearly always within about one minute of vaginal penetration, along with inability to delay it and distress. Longer times like 5 or 10 minutes don't meet the definition."),
              Q("Which element must be present for the diagnosis of premature ejaculation?", "Negative personal consequences such as distress or avoidance", ["A low testosterone", "An abnormal NPT test", "Low semen volume"], "Timing alone isn't enough; the definition requires negative consequences such as distress, frustration or avoiding intimacy. Testosterone, NPT testing and semen volume aren't part of the definition, and PE usually needs no testing.")
            ]
          })
        ],
        review: [
          Q("A 45-year-old on sertraline for depression reports low libido. Which cause fits best?", "SSRI side effect (plus possible depression)", ["Low PSA", "Peyronie disease", "Venous leak"], "SSRIs like sertraline raise serotonin and lower dopamine, which reduces libido, and depression itself also lowers desire. So the medication (and the underlying depression) is the best explanation. PSA, Peyronie disease and venous leak don't cause low libido."),
          Q("A man ejaculates within 2 minutes but feels fine about it and his partner is satisfied. Does he meet the definition of PE?", "No, the definition requires about 1 minute, inability to delay and distress", ["Yes, any ejaculation under 5 minutes is PE", "Yes, because it is consistent", "Only if testosterone is low"], "Premature ejaculation requires all three parts: ejaculation within about one minute, inability to delay it, and distress or other negative consequences. Two minutes with no bother to him or his partner doesn't meet the definition."),
          Q("A man on finasteride for BPH reports decreased libido. What is the likely cause?", "5-alpha reductase inhibitor side effect", ["Prostate cancer", "Low cortisol", "Venous leak"], "Finasteride is a 5-alpha reductase inhibitor; by lowering DHT it can decrease libido and cause sexual side effects. It's on the list of medications that lower libido. Prostate cancer, low cortisol and venous leak don't fit.")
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
              Q("What is the prevalence of ED in men aged 40-70?", "52%", ["5%", "20%", "90%"], "In the Massachusetts Male Aging Study, about half (52%) of men aged 40-70 had some degree of ED, rising with age. That's why ED is the most common male sexual problem."),
              Q("What is the most common sexual problem in men?", "Erectile dysfunction", ["Premature ejaculation", "Decreased libido", "Anejaculation"], "ED is the most common male sexual problem, affecting about half of men aged 40-70. Premature ejaculation, low libido and anejaculation are less common."),
              Q("Which wording matches the definition of ED?", "Consistent or recurrent inability to get or keep an erection sufficient for intercourse", ["A single failed erection", "Ejaculation within 1 minute", "Pain with erection"], "ED means a consistent or recurrent problem getting or keeping an erection firm and long enough for intercourse. A single failed erection doesn't count, ejaculation within a minute is PE, and pain with erection points to something like Peyronie.")
            ]
          }),
          S(74, "Picture: ED cartoon", {
            pic: "<ul><li>Joke image: \"Hey Bill, could you pose for a picture?\" \"Of course, Frank. What are you gonna use it for?\" over a stock photo on an Erectile Dysfunction: Taking Control pamphlet</li></ul>",
            why: "<p>A light break: stock models on ED pamphlets. The real point is that ED is common and patients may be embarrassed to bring it up, so ask.</p>"
          }),
          S(75, "ED risk factors", {
            why: "<p>Risk ↑: <b>age, obesity, smoking, alcohol, sedentary life</b>, comorbidities (<b>DM, HTN, dyslipidemia, CVD, OSA, treated prostate cancer</b>), meds (<b>SSRIs, spironolactone, clonidine, methyldopa, thiazides, ketoconazole, cimetidine</b>), maybe cycling. Risk ↓: <b>exercise, regular sex, healthy weight</b>.</p>",
            q: [
              Q("Which antihypertensives are listed as causes of ED?", "Thiazide diuretics, spironolactone and sympathetic blockers like clonidine", ["Amlodipine only", "No antihypertensives cause ED", "ACE inhibitors only"], "Thiazides, spironolactone and sympathetic blockers like clonidine and methyldopa are on the list. Lowering blood pressure reduces flow into the corpora, spironolactone has anti-androgen effects, and sympathetic blockers interfere with the nerve signals. Not every antihypertensive does this equally."),
              Q("Which factor DECREASES the risk of ED?", "Regular exercise", ["Smoking", "Watching TV", "Obesity"], "Exercise improves endothelial health, nitric oxide production and weight, all of which support erections, so it lowers ED risk, as do regular sexual activity and a healthy weight. Smoking, sitting and obesity damage blood vessels and raise risk."),
              Q("Which H2 blocker is listed as a cause of ED?", "Cimetidine", ["Famotidine", "Omeprazole", "Ranitidine is the only one"], "Cimetidine has anti-androgen effects (it blocks androgen receptors and raises prolactin), so it can cause ED and gynecomastia. Famotidine doesn't share this effect, and omeprazole is a PPI."),
              Q("Which sleep disorder is a comorbid risk factor for ED?", "Obstructive sleep apnea", ["Narcolepsy", "Insomnia only", "Restless legs"], "Obstructive sleep apnea lowers testosterone and damages blood vessels through repeated drops in oxygen, so it's a comorbid risk factor for ED. Narcolepsy, insomnia and restless legs aren't listed.")
            ]
          }),
          S(76, "Medication classes that cause ED", {
            pic: "<ul><li><b>Anticholinergics</b> (antihistamines, anti-Parkinson drugs, TCAs, phenothiazines): anticholinergic activity</li><li><b>Dopamine antagonists</b>: increase prolactin → inhibit testicular testosterone production → decreased libido</li><li><b>Estrogens, antiandrogens</b>: suppress testosterone-mediated stimulation of libido</li><li><b>CNS depressants</b>: suppress perception of psychogenic stimuli</li><li><b>Agents that decrease blood flow (diuretics, antihypertensive medications)</b> (in red): reduce arteriolar flow to the corpora</li><li><b>Miscellaneous</b>: 5α-reductase inhibitors, lithium, gemfibrozil, interferon, MAO inhibitors</li></ul>",
            why: "<p>Learn each drug class by <b>how</b> it causes ED: anticholinergics block ACh; <b>dopamine antagonists raise prolactin</b> → low testosterone; estrogens/antiandrogens cut libido; CNS depressants blunt psychogenic stimuli; <b>diuretics and antihypertensives reduce flow to the corpora</b> (highlighted in red).</p>",
            q: [
              Q("How do dopamine antagonists cause ED?", "They raise prolactin, which inhibits testicular testosterone and lowers libido", ["They block nitric oxide", "They reduce arterial flow", "They are anticholinergic"], "Dopamine normally suppresses prolactin. Blocking dopamine (for example with antipsychotics) raises prolactin, and high prolactin suppresses GnRH, so testicular testosterone falls and libido drops. They don't act on nitric oxide or arterial flow."),
              Q("How do diuretics and antihypertensives cause ED, per the table?", "They reduce arteriolar flow to the corpora", ["They raise prolactin", "They are anticholinergic", "They block 5-alpha reductase"], "Diuretics and antihypertensives lower the pressure pushing blood into the penis, so less blood reaches the corpora through the arterioles, causing ED. They don't work through prolactin, acetylcholine or 5-alpha reductase."),
              Q("Which drug class causes ED through anticholinergic activity?", "Tricyclic antidepressants", ["Thiazides", "Estrogens", "Opioids"], "Tricyclic antidepressants block acetylcholine, which helps trigger nitric oxide release in the penis, so they impair erections, as do antihistamines, anti-Parkinson drugs and phenothiazines. Thiazides reduce blood flow, estrogens suppress testosterone, and opioids depress the CNS.")
            ]
          }),
          S(77, "Etiologies of ED", {
            pic: "<ul><li><b>Vascular</b>: cardiovascular disease, hypertension, diabetes, hyperlipidemia, smoking, major surgery (radical prostatectomy) or radiotherapy (pelvis or retroperitoneum)</li><li><b>Neurologic</b>: spinal cord and brain injuries, Parkinson disease, Alzheimer disease, multiple sclerosis, stroke, major surgery (radical prostatectomy) or radiotherapy of the prostate</li><li><b>Local penile (cavernous) factors</b>: Peyronie disease, cavernous fibrosis, penile fracture</li><li><b>Hormonal</b>: hypogonadism, hyperprolactinemia, hyper- and hypothyroidism, hyper- and hypocortisolism</li><li><b>Drug induced</b>: antihypertensives, antidepressants, antipsychotics, antiandrogens, recreational drugs, alcohol</li><li><b>Psychogenic</b>: performance-related anxiety, traumatic past experiences, relationship problems, anxiety, depression, stress</li><li>ED is organic, psychogenic, or mixed; it usually develops from a mix of both</li></ul>",
            why: "<p>Six buckets: <b>vascular</b> (most common, standard teaching), <b>neurologic</b>, <b>local penile</b> (Peyronie, fracture), <b>hormonal</b> (low T, high prolactin, thyroid, cortisol), <b>drugs</b>, <b>psychogenic</b>. Most ED is <b>mixed</b> organic and psychogenic.</p>",
            q: [
              Q("Peyronie disease causes ED through which category?", "Local penile (cavernous) factors", ["Hormonal", "Neurologic", "Psychogenic"], "Peyronie disease forms fibrous plaques in the tunica of the penis itself, distorting it and impairing the veno-occlusive mechanism, so it's a local penile (cavernous) cause. It isn't hormonal, neurologic or psychogenic."),
              Q("Radical prostatectomy can cause ED through which two categories?", "Vascular and neurologic", ["Hormonal and psychogenic", "Drug and local penile", "Hormonal only"], "Radical prostatectomy can damage the cavernous nerves running beside the prostate (neurologic) and the arteries supplying the penis (vascular). That's why it appears under both categories."),
              Q("Hyperprolactinemia causes ED through which category?", "Hormonal", ["Vascular", "Local penile", "Neurologic"], "High prolactin suppresses GnRH, so LH and testosterone fall, lowering libido and erectile function. That makes it a hormonal cause, along with hypogonadism and thyroid or cortisol disorders."),
              Q("Most ED develops from:", "A mix of organic and psychogenic factors", ["Purely psychogenic causes", "Purely hormonal causes", "Only medications"], "Even when ED starts from a physical cause, the man often develops anxiety and relationship stress that make it worse, so most ED is a mix of organic and psychogenic factors. Treating only one side often isn't enough.")
            ]
          })
        ],
        review: [
          Q("A 62-year-old smoker with diabetes, hypertension and claudication has gradual ED and no morning erections. Most likely cause?", "Vascular", ["Psychogenic", "Hormonal from prolactinoma", "Local penile from fracture"], "Smoking, diabetes and hypertension damage arteries, and claudication proves he already has peripheral artery disease. Gradual ED with loss of morning erections means the hardware itself fails, which is vascular ED. Psychogenic ED keeps morning erections."),
          Q("A 28-year-old has sudden ED with a new partner but normal morning erections. Most likely cause?", "Psychogenic (performance anxiety)", ["Vascular", "Neurologic", "Hypogonadism"], "Sudden onset tied to a specific situation (a new partner) with normal morning erections means the nerves, vessels and hormones work. That points to psychogenic ED such as performance anxiety. Organic causes come on gradually and affect morning erections too."),
          Q("A man started on haloperidol develops low libido and ED. Which mechanism fits?", "Dopamine antagonism raising prolactin", ["Anticholinergic effect only", "Reduced arterial flow", "Peyronie plaque"], "Haloperidol blocks dopamine receptors. Since dopamine normally restrains prolactin, prolactin rises, which suppresses GnRH and testosterone and lowers libido and erections. That's the dopamine-antagonist mechanism."),
          Q("A man with multiple sclerosis develops ED. Which category is it?", "Neurologic", ["Vascular", "Local penile", "Drug induced"], "Multiple sclerosis damages the nerve pathways (brain and spinal cord) that carry erection signals, so it's a neurologic cause, alongside spinal cord injury, Parkinson disease and stroke.")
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
              Q("Which history item helps separate psychogenic from organic ED?", "Presence of nocturnal or morning erections", ["Hair color", "Handedness", "Blood type"], "Nocturnal or morning erections show that the vessels, nerves and hormones can produce an erection. If they're present, a psychogenic cause is likely; if they're absent, an organic (vascular or neurologic) cause is likely."),
              Q("Which history element is on the slide?", "Rapidity of onset of ED", ["Childhood vaccination record", "Family history of asthma", "Diet preference"], "How quickly ED began is a key clue: sudden onset suggests a psychogenic or situational cause, while gradual onset suggests an organic cause like vascular disease (standard teaching). That's why rapidity of onset is part of the ED history.")
            ]
          }),
          S(79, "Picture: evaluation of ED (European Association of Urology)", {
            pic: "<ul><li>Algorithm: patient with ED (self-reported) → medical and psychosexual history (use validated instruments, IIEF) → identify other medical problems, identify common causes of ED, identify reversible risk factors, assess psychosocial status → focused physical exam (penile deformities, prostatic disease, signs of hypogonadism, cardiovascular and neurologic status) → lab tests (glucose and lipid profiles if not assessed in the last 12 months; total testosterone, morning ×2; free testosterone if indicated)</li><li>Notes: patients may need fasting glucose or A1c and lipid profile if not recently assessed; hormonal tests include a morning total testosterone; the minimum testosterone to maintain an erection is low, and ED is usually a symptom of more severe hypogonadism; the correlation between testosterone and erectile function is poor at levels of 8 nmol/L (230 ng/dL) or more</li></ul>",
            why: "<p>The EAU algorithm: <b>history with a validated tool (IIEF)</b> → <b>focused exam</b> (penile deformity, prostate, hypogonadism signs, CV and neuro) → <b>labs</b> (glucose/A1c and lipids if not done in 12 months; morning total testosterone).</p>",
            q: [
              Q("Which validated questionnaire is used in the ED history?", "The IIEF (International Index of Erectile Function)", ["The PHQ-9", "The AUA symptom index only", "The CAGE questionnaire"], "The IIEF (International Index of Erectile Function) is a validated questionnaire that grades ED severity and tracks treatment response. PHQ-9 screens for depression, CAGE for alcohol, and the AUA index for urinary symptoms."),
              Q("In the ED algorithm, glucose and lipid profiles are checked if not done within:", "12 months", ["1 week", "5 years", "10 years"], "ED shares risk factors with heart disease, so the workup includes glucose and lipids to find diabetes and dyslipidemia, unless they were checked in the past 12 months.")
            ]
          }),
          S(80, "Picture: IIEF-5 questionnaire", {
            pic: "<ul><li>IIEF-5 (over the past six months), 5 questions scored 1-5: confidence to get and keep an erection; erections hard enough for penetration; ability to maintain after penetration; difficulty maintaining to completion; satisfaction with intercourse</li><li>Total score: 1-7 severe ED; 8-11 moderate; 12-16 mild-moderate; 17-21 mild; 22-25 no ED</li></ul>",
            why: "<p>The <b>IIEF-5</b> scores 5 questions out of 25 over the last 6 months. <b>22-25 = no ED</b>; <b>1-7 = severe</b>. It grades severity and tracks response to treatment.</p>",
            q: [
              Q("On the IIEF-5, which score range means no ED?", "22-25", ["1-7", "8-11", "12-16"], "The IIEF-5 has five questions scored 1-5, for a maximum of 25. A score of 22-25 means normal function (no ED). Lower scores mean worse ED: 17-21 mild, 12-16 mild-moderate, 8-11 moderate, 1-7 severe."),
              Q("On the IIEF-5, a score of 5 means:", "Severe ED", ["No ED", "Mild ED", "Mild to moderate ED"], "The IIEF-5 is scored out of 25, and lower is worse. A total of 1-7 means severe ED, so a score of 5 is severe. 22-25 is no ED.")
            ]
          }),
          S(81, "Erectile reserve: spontaneous and nocturnal erections", {
            why: "<p><b>Spontaneous erections present → think psychological</b>, vascular and neurologic causes unlikely. Ask about night or morning erections; if unclear, order <b>NPT testing</b>. <b>Complete loss of nocturnal erections → neurologic or vascular disease.</b> <b>Can get but can't keep</b> (nonsustained) → most often <b>anxiety or venous leak</b>.</p>",
            q: [
              Q("A man still has spontaneous erections. Which cause becomes more likely?", "Psychological", ["Vascular", "Neurologic", "Hormonal"], "Spontaneous erections prove the vascular and neurologic pathways can produce an erection. If he still has them but can't get one with sexual activity, the cause is most likely psychological."),
              Q("Complete loss of nocturnal erections suggests:", "Neurologic or vascular disease", ["Performance anxiety", "Relationship conflict", "Normal aging only"], "Nocturnal erections happen automatically during REM sleep regardless of anxiety or mood. If they're completely gone, the problem is physical: the nerves or blood supply can't produce an erection. Performance anxiety and relationship issues leave nocturnal erections intact."),
              Q("Nonsustained erections are most commonly due to:", "Anxiety or venous leak", ["Arterial occlusion only", "Hyperprolactinemia", "Peyronie disease"], "A man who can get an erection but can't keep it either has anxiety (adrenaline causes detumescence) or a venous leak, where the veno-occlusive mechanism fails and blood drains out. Arterial disease usually causes difficulty getting an erection at all.")
            ]
          }),
          S(82, "ED physical exam", {
            why: "<p>Check <b>femoral and peripheral pulses</b> (normal pulses + <b>femoral bruit</b> = possible pelvic arterial occlusion). Feel for <b>Peyronie plaques</b>. Look for <b>hypogonadism</b> (hair loss, gynecomastia, small testes). Test the <b>cremasteric reflex</b> (checks the <b>T11-L2</b> erection center). Check <b>visual fields</b> (pituitary tumor).</p>",
            q: [
              Q("The cremasteric reflex tests the integrity of which erection center?", "Thoracolumbar T11-L2", ["Sacral S2-S4", "Cervical C5-C7", "Lumbar L4-L5"], "The cremasteric reflex (stroke the inner thigh, the testis rises on that side) runs through the genitofemoral nerve at L1-L2, so it reflects the integrity of the thoracolumbar T11-L2 erection center. S2-S4 is checked by the bulbocavernosus reflex and perineal sensation (standard teaching)."),
              Q("Normal pulses but a femoral bruit in a man with ED suggests:", "Possible pelvic arterial occlusion", ["Venous leak", "Hypogonadism", "Psychogenic ED"], "A bruit is turbulent flow through a narrowed artery. Normal distal pulses with a femoral bruit suggest a narrowing in the pelvic (iliac) arteries that may be reducing penile blood flow. Venous leak, hypogonadism and psychogenic ED don't cause bruits."),
              Q("Why check visual fields in a man with ED?", "To look for a pituitary tumor causing hypogonadism", ["To check for diabetic retinopathy only", "To test for PDE-5 side effects", "To screen for glaucoma"], "A pituitary tumor can press on the optic chiasm (causing a visual field defect) and also suppress LH and testosterone, causing ED and low libido. Visual fields screen for that cause.")
            ]
          }),
          S(83, "ED labs", {
            why: "<p>Labs: <b>fasting glucose/A1c</b>, <b>CBC</b>, <b>CMP</b> (liver, kidney), <b>TSH</b>, <b>lipid panel</b> (cardiac risk), <b>total testosterone</b> (more hormone tests as in the hypogonadism workup).</p>",
            q: [
              Q("Which test is on the standard ED lab list?", "TSH", ["PSA only", "Urine drug screen only", "Karyotype"], "Thyroid disease (both hyper and hypo) can cause ED, so TSH is part of the standard ED labs along with glucose/A1c, CBC, CMP, lipids and testosterone. PSA, a drug screen or karyotype aren't routine ED labs."),
              Q("Why is a lipid panel ordered in ED?", "To assess cardiac risk factors", ["To diagnose Peyronie disease", "To measure testosterone", "To check for priapism"], "ED and cardiovascular disease share risk factors, and ED often precedes heart disease. A lipid panel identifies dyslipidemia as part of assessing his cardiac risk. It doesn't diagnose penile conditions or measure testosterone.")
            ]
          }),
          S(84, "Nocturnal penile tumescence testing", {
            why: "<p><b>NPT</b> = home device counting number, tumescence and rigidity of erections during sleep. Used to sort <b>psychogenic</b> (NPT <b>normal</b>) from <b>organic</b> (NPT <b>impaired</b>). Hypogonadal ED varies: nocturnal erections may occur but lack rigidity.</p>",
            q: [
              Q("In psychogenic ED, the NPT test is:", "Normal", ["Impaired", "Absent", "Unreadable"], "In psychogenic ED the nerves, vessels and hormones work, so automatic erections during sleep are normal. A normal NPT test therefore points to a psychogenic cause."),
              Q("What is NPT testing mainly used to distinguish?", "Psychogenic from organic ED", ["Primary from secondary hypogonadism", "Gonorrhea from chlamydia", "BPH from prostate cancer"], "NPT records erections during sleep. Psychogenic ED has normal sleep erections, while organic ED usually doesn't, so the test separates the two when the history is unclear."),
              Q("In organic ED, the NPT test is likely:", "Impaired", ["Normal", "Exaggerated", "Not useful"], "Organic ED (vascular or neurologic) damages the hardware of erection, so erections fail even during sleep. NPT results are therefore impaired, unlike psychogenic ED, where they're normal.")
            ]
          }),
          S(85, "Duplex Doppler and penile ultrasound", {
            why: "<p><b>Duplex Doppler</b> (or angiography) after an induced artificial erection: <b>peak systolic velocity</b> (arterial insufficiency) and <b>end diastolic velocity</b> (venous leak). Other ultrasound uses: <b>penile trauma, priapism, Peyronie, failed PDE-5</b>. <b>Refer</b>, since it's technically hard.</p>",
            q: [
              Q("On duplex Doppler, which measurement reflects arterial insufficiency?", "Peak systolic velocity", ["Hematocrit", "End-tidal CO2", "Postvoid residual"], "Arterial disease limits how fast blood can rush into the penis, so peak systolic velocity in the cavernous arteries is low. End-diastolic velocity, by contrast, reflects venous leak."),
              Q("Which is an indication for penile ultrasound besides ED workup?", "Lack of response to PDE-5 inhibitors", ["Routine yearly screening", "Low libido alone", "Premature ejaculation"], "Penile ultrasound is used when there's a specific question: trauma, priapism, Peyronie plaques, or ED that didn't respond to PDE-5 inhibitors (to look for arterial disease or venous leak). It isn't a routine screen or a test for libido or PE."),
              Q("What do you do before duplex Doppler imaging is performed?", "An artificial erection is induced", ["The patient fasts 24 hours", "The bladder is emptied by catheter", "Testosterone is given"], "Flow can only be measured meaningfully during an erection, so an artificial erection is first induced with an injected vasoactive drug (standard teaching). Then peak systolic and end-diastolic velocities are measured.")
            ]
          }),
          S(86, "Testing in PE and retrograde ejaculation", {
            why: "<p><b>PE: usually no testing.</b> <b>Retrograde ejaculation</b>: often found during infertility workup: <b>low semen volume, azoospermia, normal FSH/LH/testosterone</b> → <b>sperm in post-ejaculatory urine</b> proves RE. No sperm in the urine → obstructive azoospermia or impaired spermatogenesis.</p>",
            q: [
              Q("Which finding proves retrograde ejaculation?", "Sperm in a post-ejaculatory urine sample", ["High FSH", "Low testosterone", "Abnormal NPT"], "In retrograde ejaculation, semen goes backward into the bladder instead of out the urethra, so the ejaculate is low or absent but sperm show up in the urine afterward. Hormones are normal, so FSH and testosterone don't help, and NPT tests erections, not ejaculation."),
              Q("What testing does premature ejaculation usually need?", "None", ["Karyotype", "Duplex Doppler", "Pituitary MRI"], "Premature ejaculation is diagnosed from the history (timing, inability to delay, distress), so it usually needs no testing. Karyotype, Doppler and MRI answer other questions."),
              Q("A man with low semen volume, azoospermia and normal hormones has NO sperm in his post-ejaculatory urine. What does this suggest?", "Obstructive azoospermia or impaired spermatogenesis", ["Retrograde ejaculation", "Premature ejaculation", "Normal fertility"], "If no sperm appear in the urine after ejaculation, semen isn't going backward, so it isn't retrograde ejaculation. With normal hormones, the sperm are either blocked from getting out (obstructive azoospermia) or not being made properly (impaired spermatogenesis).")
            ]
          }),
          S(87, "ED and cardiovascular disease", {
            why: "<p>ED and CVD share risk factors, and <b>ED predicts later cardiac events</b>. Men with no obvious cause and no coronary symptoms should be <b>screened for CVD before sexual dysfunction treatment</b>. <b>High risk → cardiology</b> before therapy; <b>intermediate risk → exercise stress test</b> first.</p>",
            q: [
              Q("An intermediate cardiac risk man with ED should have what before ED therapy?", "An exercise stress test", ["No evaluation", "Cardiac catheterization", "Echocardiogram only"], "ED and coronary disease share risk factors, and sexual activity is physical exertion. An intermediate-risk man gets an exercise stress test to make sure his heart can handle it before ED treatment. Catheterization would be excessive and no evaluation too little."),
              Q("A high cardiac risk man with ED should have what before ED therapy?", "Cardiology evaluation", ["Exercise stress test only", "No evaluation", "Start sildenafil immediately"], "A high-risk man may have significant heart disease that makes sexual activity (and drugs like PDE-5 inhibitors) dangerous, so he needs a cardiology evaluation before starting ED therapy."),
              Q("Men with ED are at higher risk of what?", "Subsequent cardiovascular events", ["Kidney stones", "Testicular cancer", "Hypothyroidism"], "The penile arteries are small, so atherosclerosis often shows up there first. ED therefore often precedes heart attacks and strokes by a few years, which is why men with ED are at higher risk of later cardiovascular events.")
            ]
          }),
          S(88, "CAD risk factors", {
            why: "<p>CAD risk factors to screen: <b>high LDL, low HDL, high BP, family history, diabetes, smoking, obesity</b>, post-menopause in women, <b>age over 45 in men</b>.</p>",
            q: [
              Q("At what age does male sex become a CAD risk factor on the slide?", "Older than 45", ["Older than 25", "Older than 65", "Older than 80"], "Among the CAD risk factors listed, male sex counts once a man is older than 45 (and women after menopause). The other ages aren't the cutoff used.")
            ]
          })
        ],
        review: [
          Q("A 58-year-old with ED, no chest pain, but diabetes, hypertension and smoking. What should happen before starting ED therapy?", "Cardiac risk stratification and appropriate screening", ["Start tadalafil immediately", "Testicular biopsy", "Karyotype"], "ED shares risk factors with coronary disease, and his diabetes, hypertension and smoking make silent CAD likely. Before therapy he should be risk-stratified and screened as appropriate, since sexual activity and ED drugs put stress on the heart."),
          Q("A man with ED says he still wakes with erections. NPT testing is normal. What is the likely cause?", "Psychogenic", ["Vascular", "Neurologic", "Severe hypogonadism"], "Waking erections and a normal NPT test show his nerves, vessels and hormones can produce a full erection. That rules out vascular, neurologic and severe hormonal causes and points to a psychogenic cause."),
          Q("A 40-year-old has ED, low libido, headaches and a visual field defect. What workup is key?", "Testosterone, LH/FSH and prolactin, then pituitary MRI", ["NPT testing only", "Penile Doppler only", "Exercise stress test only"], "Low libido and ED suggest low testosterone, while headaches and a visual field defect suggest a pituitary tumor pressing on the optic chiasm. So check testosterone, LH/FSH and prolactin (prolactinoma), then get a pituitary MRI."),
          Q("A man can get an erection but loses it quickly. What are the most common causes?", "Anxiety or venous leak", ["Arterial occlusion only", "Spinal cord injury", "Hyperthyroidism"], "A man who can get an erection but can't keep it either has anxiety (adrenaline drives detumescence) or a venous leak, where the veno-occlusive mechanism fails and blood drains out. Arterial disease usually makes it hard to get an erection in the first place."),
          Q("Which lab panel fits an ED workup?", "Fasting glucose/A1c, CBC, CMP, TSH, lipids and total testosterone", ["PSA and karyotype only", "Urine culture and semen analysis only", "Troponin and BNP"], "ED shares risk factors with diabetes, heart disease, thyroid disease and hypogonadism, so the panel looks for each: glucose/A1c (diabetes), CBC and CMP (anemia, liver and kidney disease), TSH (thyroid), lipids (cardiac risk) and total testosterone (gonadal function). PSA, karyotype, cultures and cardiac enzymes don't answer those questions.")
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
              Q("Which antidepressants are less likely to cause sexual side effects?", "Bupropion (Wellbutrin) and mirtazapine (Remeron)", ["Paroxetine (Paxil) and sertraline (Zoloft)", "Fluoxetine (Prozac) and citalopram (Celexa)", "Amitriptyline (Elavil) and nortriptyline (Pamelor)"], "Bupropion works mainly on dopamine and norepinephrine rather than serotonin, and mirtazapine blocks some serotonin receptors, so neither dampens desire the way SSRIs do. Paroxetine, sertraline, fluoxetine, citalopram and the tricyclics commonly cause sexual side effects."),
              Q("What is the brand name of bupropion?", "Wellbutrin", ["Remeron", "Paxil", "Zoloft"], "Bupropion is sold as Wellbutrin. Remeron is mirtazapine, Paxil is paroxetine and Zoloft is sertraline."),
              Q("What is the brand name of mirtazapine?", "Remeron", ["Wellbutrin", "Desyrel", "Effexor"], "Mirtazapine is sold as Remeron. Wellbutrin is bupropion, Desyrel is trazodone and Effexor is venlafaxine."),
              Q("A man with low libido from low testosterone should be treated with:", "Testosterone replacement therapy", ["Bupropion", "Lidocaine-prilocaine spray", "A vacuum device"], "When low libido is caused by true testosterone deficiency, replacing testosterone fixes the cause. Bupropion is for SSRI-related low libido, lidocaine-prilocaine spray is for premature ejaculation and a vacuum device treats ED, not desire.")
            ]
          }),
          S(90, "Treating premature ejaculation", {
            why: "<p>Mainstays: <b>SSRIs</b>, <b>topical anesthetics</b>, <b>psychotherapy</b> (if psychogenic or relationship factors). <b>Paroxetine (Paxil) is first line</b> among SSRIs. <b>Lidocaine-prilocaine spray</b> on the glans <b>5 minutes before</b> sex improves latency, control and satisfaction. Add a <b>PDE-5 inhibitor</b> if he also has ED.</p>",
            q: [
              Q("Which SSRI is first line for premature ejaculation?", "Paroxetine (Paxil)", ["Bupropion (Wellbutrin)", "Mirtazapine (Remeron)", "Trazodone (Desyrel)"], "A common SSRI side effect is delayed ejaculation, which is exactly what helps in premature ejaculation. Paroxetine is the first-line SSRI for this. Bupropion and mirtazapine are chosen because they don't cause sexual side effects, and trazodone isn't used for PE."),
              Q("What is the brand name of paroxetine?", "Paxil", ["Prozac", "Zoloft", "Celexa"], "Paroxetine is sold as Paxil. Prozac is fluoxetine, Zoloft is sertraline and Celexa is citalopram."),
              Q("When is lidocaine-prilocaine spray applied for PE?", "To the glans 5 minutes before intercourse", ["Orally 1 hour before", "To the scrotum nightly", "Into the urethra"], "The spray numbs the glans, reducing sensitivity so ejaculation is delayed. It's applied to the glans about five minutes before intercourse so it has time to work. It isn't taken by mouth or put on the scrotum or into the urethra."),
              Q("When is a PDE-5 inhibitor used for premature ejaculation?", "When the patient also has coexisting ED", ["Always as first line", "Never", "Only with retrograde ejaculation"], "When a man has both PE and ED, he may rush to ejaculate out of fear of losing his erection. Treating the ED with a PDE-5 inhibitor can improve both. Without coexisting ED, SSRIs, topical anesthetics and therapy are the mainstays.")
            ]
          })
        ],
        review: [
          Q("A man with premature ejaculation and no ED wants a daily pill. Which is first line?", "Paroxetine (Paxil)", ["Sildenafil (Viagra)", "Testosterone gel (AndroGel)", "Alprostadil (Caverject)"], "Paroxetine, taken daily, delays ejaculation by raising serotonin and is the first-line SSRI for PE. Sildenafil is for coexisting ED, testosterone treats deficiency, and alprostadil is an ED injection."),
          Q("A man on fluoxetine for depression has low libido and wants to keep treating his depression. What is an option?", "Lower the SSRI dose or switch to bupropion (Wellbutrin)", ["Add paroxetine", "Stop all antidepressants", "Start finasteride"], "Lowering the SSRI dose may ease the side effect, or switching to bupropion (or mirtazapine) treats depression without much sexual dysfunction. Adding paroxetine would make it worse, stopping all treatment risks relapse, and finasteride lowers libido."),
          Q("A man with PE prefers not to take a daily pill. Which on-demand option is in the deck?", "Lidocaine-prilocaine spray to the glans before intercourse", ["Testosterone pellets", "A penile prosthesis", "Aveed injection"], "Lidocaine-prilocaine spray is used only when needed, applied to the glans about five minutes before intercourse to reduce sensitivity and delay ejaculation. The other choices are testosterone products or ED surgery.")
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
              Q("What is first-line medical therapy for ED?", "PDE-5 inhibitors", ["Penile prosthesis", "Intracavernosal alprostadil", "Vacuum device"], "PDE-5 inhibitors are first line because they work well, are easy to take as a pill and are well tolerated. Vacuum devices and alprostadil come second, and a prosthesis is reserved for when other treatments fail."),
              Q("Which options are second line after PDE-5 failure?", "Vacuum devices, penile self-injection and intraurethral alprostadil", ["Penile prosthesis and revascularization", "Testosterone pellets and hCG", "SSRIs and lidocaine spray"], "When pills fail or can't be used, the next step is the second-line group: vacuum devices, penile self-injection (intracavernosal alprostadil) and intraurethral alprostadil (MUSE). Surgery is third line, and hCG and SSRIs aren't ED treatments."),
              Q("Which options are third line for ED?", "Penile prosthesis or penile revascularization", ["PDE-5 inhibitors", "Vacuum devices", "Intraurethral alprostadil"], "Surgery is invasive and irreversible, so a penile prosthesis or revascularization is saved for men who haven't responded to first-line pills and second-line devices or injections.")
            ]
          }),
          S(92, "Picture: management of the patient with ED", {
            pic: "<ul><li>First-line therapies: oral ED therapies (PDE-5 inhibitors)</li><li>Second-line therapies: urethral suppository, injectable (alprostadil), vacuum pump</li><li>Third-line therapies: penile implant or corrective vascular surgery</li><li>Market research: about 75% of patients receiving ED treatment receive PDE-5 inhibitors; about 20% use second-line therapies; 6% or so undergo surgical management</li></ul>",
            why: "<p>The ladder in one picture: <b>pills → suppository/injection/pump → implant or vascular surgery</b>. About 75% of treated men are on PDE-5 inhibitors.</p>",
            q: [
              Q("About what percent of men treated for ED are on PDE-5 inhibitors?", "About 75%", ["About 6%", "About 20%", "About 99%"], "Because pills are easy and effective, about 75% of treated men use PDE-5 inhibitors, roughly 20% use second-line options and only about 6% need surgery.")
            ]
          }),
          S(93, "Lifestyle changes for ED", {
            why: "<p><b>Weight loss and more activity</b> (gastric bypass in the right patient may improve erections and testosterone), <b>CPAP for OSA</b>, <b>stop smoking</b>, treat cardiovascular disease.</p>",
            q: [
              Q("Which OSA treatment is a lifestyle step for ED?", "CPAP", ["Sildenafil", "Testosterone", "Uvulectomy as first line"], "Sleep apnea lowers testosterone and damages vessels with repeated low oxygen, so treating it with CPAP can improve erections. It's a lifestyle step that addresses a cause rather than just the symptom."),
              Q("Which surgery may improve erectile function and testosterone in the right obese patient?", "Gastric bypass", ["Vasectomy", "TURP", "Appendectomy"], "Obesity lowers testosterone and harms blood vessels, so major weight loss from gastric bypass can improve both testosterone and erectile function in the right patient. Vasectomy, TURP and appendectomy don't affect erections this way.")
            ]
          })
        ],
        review: [
          Q("A 55-year-old smoker with obesity and new ED, no nitrates, normal cardiac screen. What is the best initial plan?", "Lifestyle changes plus a PDE-5 inhibitor", ["Penile prosthesis", "Intracavernosal alprostadil first", "Penile revascularization"], "He has reversible risk factors (smoking, obesity), no nitrates and a normal cardiac screen. The plan is to treat the risk factors and start a first-line PDE-5 inhibitor. Injections, implants and vascular surgery come only after first-line therapy fails."),
          Q("A man's ED persists despite correct use of several PDE-5 inhibitors. What is next?", "A vacuum device, penile self-injection or intraurethral alprostadil", ["Penile prosthesis immediately", "Stop all treatment", "Higher testosterone above normal"], "Once PDE-5 inhibitors have failed despite correct use, the next tier is a vacuum device, penile self-injection or intraurethral alprostadil. A prosthesis is third line, and pushing testosterone above normal doesn't help."),
          Q("A man fails pills, injections, MUSE and a vacuum device. What remains?", "Penile prosthesis (or revascularization if he meets strict criteria)", ["Restart sildenafil at a lower dose", "Testosterone pellets", "SSRIs"], "He has failed first-line pills and every second-line option, so the remaining choice is third line: a penile prosthesis (or revascularization in carefully selected men). Going back to lower-dose pills, testosterone or SSRIs won't help.")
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
              Q("What is the mechanism of PDE-5 inhibitors?", "They decrease the breakdown (catabolism) of cGMP", ["They increase cAMP via adenylate cyclase", "They release nitric oxide directly", "They raise testosterone"], "PDE-5 normally breaks down cGMP and ends the erection. By resembling cGMP but resisting breakdown, these drugs occupy PDE-5 and block it, so cGMP stays high longer and smooth muscle stays relaxed. They don't raise cAMP, release NO or affect testosterone."),
              Q("Why are PDE-5 inhibitors first line for ED?", "Efficacy, ease of use and favorable side effect profile", ["They are the cheapest surgery", "They cure the underlying vascular disease", "They require no sexual stimulation"], "They are effective, easy to use (a pill) and generally well tolerated, so they come before devices, injections and surgery. They don't cure vascular disease, and they still need sexual stimulation to work."),
              Q("The slide describes PDE-5 inhibitors as which kind of molecule?", "Nonhydrolyzable analogs of cGMP", ["Prostaglandin E1 analogs", "Nitric oxide donors", "Testosterone esters"], "These drugs are built to look like cGMP but can't be broken down (non-hydrolyzable), so they sit in PDE-5's active site and block it. That raises cGMP. Alprostadil is the prostaglandin E1 analog.")
            ]
          }),
          S(95, "PDE-5 drugs: brand names and dosing", {
            pic: "<ul><li><b>Sildenafil</b> (Viagra): 25-100 mg 1 hour before intercourse; limit to one dose per day</li><li><b>Vardenafil</b> (Levitra): 5-20 mg 1 hour before intercourse; limit to one dose per day. (Staxyn): 10 mg tablet dissolved on the tongue 1 hour before intercourse; limit 1 dose per day</li><li><b>Tadalafil</b> (Cialis): 10-20 mg before intercourse OR 2.5-5 mg once daily; limit to one dose per day for both indications</li><li><b>Avanafil</b> (Stendra): 50-200 mg orally 30 min before intercourse</li></ul>",
            why: "<p>Brand ⇄ generic: <b>Viagra = sildenafil</b>, <b>Levitra = vardenafil</b> (<b>Staxyn</b> = vardenafil dissolving tablet), <b>Cialis = tadalafil</b> (the only one with a <b>daily</b> low-dose option), <b>Stendra = avanafil</b> (fastest, <b>30 min</b>). All: <b>one dose per day max</b>. Memory: <b>V</b>iagra/<b>S</b>ildenafil = \"<b>S</b>ee blue\", <b>C</b>ialis = \"<b>C</b>ontinuous\" (lasts 36 h).</p>",
            q: [
              Q("What is the generic name of Viagra?", "Sildenafil", ["Tadalafil", "Vardenafil", "Avanafil"], "Viagra is sildenafil. Cialis is tadalafil, Levitra is vardenafil and Stendra is avanafil."),
              Q("What is the generic name of Cialis?", "Tadalafil", ["Sildenafil", "Vardenafil", "Avanafil"], "Cialis is tadalafil, the long-acting PDE-5 inhibitor that can be taken daily. Viagra is sildenafil, Levitra is vardenafil and Stendra is avanafil."),
              Q("What is the generic name of Levitra?", "Vardenafil", ["Tadalafil", "Sildenafil", "Avanafil"], "Levitra is vardenafil (Staxyn is its dissolving tablet). Viagra is sildenafil, Cialis is tadalafil and Stendra is avanafil."),
              Q("What is the generic name of Stendra?", "Avanafil", ["Vardenafil", "Tadalafil", "Sildenafil"], "Stendra is avanafil, the PDE-5 inhibitor taken about 30 minutes before sex. Viagra is sildenafil, Cialis is tadalafil and Levitra is vardenafil."),
              Q("Which PDE-5 inhibitor is offered as a low-dose once-daily option?", "Tadalafil (Cialis)", ["Sildenafil (Viagra)", "Avanafil (Stendra)", "Vardenafil (Staxyn)"], "Tadalafil has a long half-life (about 18 hours), so a low daily dose keeps a steady level and lets the man have sex without timing a pill. The others are short-acting and taken before intercourse."),
              Q("Staxyn is an orally dissolving tablet of which drug?", "Vardenafil", ["Sildenafil", "Tadalafil", "Avanafil"], "Staxyn is vardenafil formulated as a tablet that dissolves on the tongue; Levitra is the swallowed form. It's taken about an hour before intercourse.")
            ]
          }),
          S(96, "PDE-5 adverse effects", {
            why: "<p>Well tolerated. From <b>vasodilation</b>: <b>headache, flushing</b>, <b>hypotension</b> (BP drops 8-10 mmHg for about 4 h). Off-target: <b>PDE-6 in rods and cones → blurred vision, cyanopsia (blue vision)</b>: worst with <b>sildenafil</b>. <b>PDE-11 in striated muscle → myalgia</b>: worst with <b>tadalafil</b>.</p>",
            q: [
              Q("Which PDE-5 inhibitor most often causes blue-tinged vision (cyanopsia)?", "Sildenafil (Viagra)", ["Tadalafil (Cialis)", "Avanafil (Stendra)", "Vardenafil (Levitra)"], "Sildenafil cross-inhibits PDE-6, the enzyme in retinal rods and cones, more than the others do. That alters color processing and can give a blue tint (cyanopsia) and blurred vision. Tadalafil's cross-reaction is with PDE-11 in muscle instead."),
              Q("Which PDE-5 inhibitor most often causes myalgia?", "Tadalafil (Cialis)", ["Sildenafil (Viagra)", "Vardenafil (Levitra)", "Avanafil (Stendra)"], "Tadalafil cross-inhibits PDE-11 in striated muscle, so it is the PDE-5 inhibitor most linked to back pain and myalgia. Sildenafil's off-target effect is PDE-6 in the retina."),
              Q("Visual side effects of PDE-5 inhibitors come from inhibiting which isoenzyme?", "PDE-6", ["PDE-11", "PDE-3", "PDE-4"], "PDE-6 lives in the rods and cones of the retina, so drugs that also inhibit it (mainly sildenafil) cause blurred vision and blue-tinged vision. PDE-11 is in striated muscle and causes myalgia."),
              Q("By about how much do PDE-5 inhibitors lower blood pressure?", "8-10 mmHg for about 4 hours", ["40-50 mmHg for a day", "1-2 mmHg briefly", "They raise blood pressure"], "PDE-5 inhibitors dilate blood vessels throughout the body, so they modestly lower blood pressure, about 8-10 mmHg, for around 4 hours. That's mild on its own but becomes dangerous combined with nitrates."),
              Q("Headache and flushing from PDE-5 inhibitors are caused by:", "Vasodilation", ["PDE-11 inhibition", "Hypertension", "Hepatotoxicity"], "PDE-5 is also in systemic blood vessels, so blocking it dilates vessels in the head and face, causing headache and flushing. PDE-11 inhibition causes myalgia, not flushing.")
            ]
          }),
          S(97, "Effectiveness and patient education", {
            why: "<p>Sildenafil improves erections in <b>63-82%</b> (dose related). All PDE-5s are about <b>equal in efficacy</b>. Teach: <b>sexual stimulation is needed</b>, try <b>5-8 doses before calling it a failure</b>, <b>avoid excess alcohol</b>, treat DM, HTN, lipids.</p>",
            q: [
              Q("How many doses should a patient try before declaring a PDE-5 inhibitor a failure?", "5-8 doses", ["1 dose", "2 doses", "20-30 doses"], "One failed attempt doesn't mean the drug doesn't work; nerves, anxiety, timing and food all affect response. Patients should try 5-8 doses, used correctly, before calling a PDE-5 inhibitor a failure."),
              Q("Which patient education point is needed for PDE-5 inhibitors to work?", "Sexual stimulation is required", ["Take on an empty stomach always", "Take with grapefruit juice", "Take nightly regardless of activity"], "PDE-5 inhibitors don't create an erection on their own: they only slow cGMP breakdown. Sexual stimulation is needed to release nitric oxide and start making cGMP in the first place. Without stimulation, there's no cGMP to preserve."),
              Q("How do the PDE-5 inhibitors compare in efficacy?", "About equal", ["Tadalafil is twice as effective", "Avanafil is the only effective one", "Sildenafil is ineffective"], "All PDE-5 inhibitors work the same way and appear about equally effective. They differ mainly in onset, duration, food effects and side effects, which is how you choose between them."),
              Q("Which should a patient avoid with PDE-5 inhibitors to help them work?", "Excess alcohol", ["Exercise", "Water", "Sleep"], "Heavy alcohol impairs erections and adds to the blood pressure drop from vasodilation, so patients should avoid excess alcohol to give the drug a fair chance. Exercise, water and sleep don't interfere.")
            ]
          }),
          S(98, "Duration and clinical debates", {
            why: "<p>Effective for <b>up to 5 years</b> but some men lose response. Debated fixes: <b>switch</b> to another PDE-5, <b>higher doses</b> (sildenafil 200 mg), or <b>sildenafil + alprostadil</b> combination (better results without more side effects).</p>",
            q: [
              Q("For how long have PDE-5 inhibitors been shown effective?", "Up to 5 years", ["Up to 1 month", "Up to 6 months", "Lifelong, proven over 30 years"], "Studies show PDE-5 inhibitors remain effective for up to about 5 years, though some men gradually lose response as their underlying disease progresses."),
              Q("Which combination can improve symptoms without additional adverse effects?", "Sildenafil with alprostadil", ["Sildenafil with nitroglycerin", "Tadalafil with isosorbide", "Sildenafil with testosterone undecanoate always"], "Sildenafil boosts the cGMP pathway, and alprostadil raises cAMP through a separate pathway, so combining them can improve response without extra side effects. Combining any PDE-5 inhibitor with a nitrate (nitroglycerin, isosorbide) is dangerous and contraindicated.")
            ]
          }),
          S(99, "Pharmacokinetics", {
            pic: "<ul><li>Sildenafil: inhibits PDE6 yes; PDE11 no; onset 30 min; duration 4 h; bioavailability 40%; food ↓ absorption yes; half-life 3.7 h</li><li>Vardenafil (Levitra/Staxyn): PDE6 minimal; PDE11 no; onset 30/60 min; duration 4-5/4-6 h; bioavailability 15/21-24%; food yes/no; half-life 4.4-4.8/4-6 h</li><li>Tadalafil: PDE6 no; PDE11 yes; onset 45 min; duration 24-36 h (in red); bioavailability N/A; food no; half-life 18 h</li><li>Avanafil: PDE6 minimal; PDE11 minimal; onset 30-45 min; duration 4-5 h; bioavailability 15%; food no; half-life 4-5 h</li></ul>",
            why: "<p>The standout: <b>tadalafil (Cialis) lasts 24-36 h</b> (half-life 18 h), so it is the \"weekend pill\" and why nitrates are held <b>48 h</b> for it. <b>Food slows sildenafil (Viagra)</b> (and Levitra), not tadalafil or avanafil. Sildenafil hits PDE-6, tadalafil hits PDE-11.</p>",
            q: [
              Q("What is the duration of action of tadalafil (Cialis)?", "24-36 hours", ["4 hours", "4-5 hours", "1 week"], "Tadalafil has a long half-life (about 18 hours), so one dose works for 24-36 hours, earning it the \"weekend pill\" nickname (standard teaching). Sildenafil and vardenafil last about 4-5 hours."),
              Q("What is the half-life of tadalafil?", "18 hours", ["3.7 hours", "4-5 hours", "72 hours"], "Tadalafil's half-life is about 18 hours, much longer than sildenafil's (about 3.7 hours). That long half-life explains its 24-36 hour duration, the daily-dose option and the longer nitrate hold."),
              Q("Which PDE-5 inhibitor's absorption is slowed by food?", "Sildenafil (Viagra)", ["Tadalafil (Cialis)", "Avanafil (Stendra)", "None of them"], "A heavy or fatty meal slows sildenafil absorption, delaying and weakening its effect. That's why it's best taken on an empty stomach. Tadalafil absorption isn't affected by food."),
              Q("What is the duration of action of sildenafil?", "About 4 hours", ["24-36 hours", "12 hours", "1 hour"], "Sildenafil has a short half-life (about 3.7 hours), so it works for about 4 hours. Tadalafil lasts 24-36 hours.")
            ]
          }),
          S(100, "Drug interactions: nitrates", {
            why: "<p><b>Nitrates + PDE-5 inhibitors = contraindicated</b> (both raise cGMP → severe hypotension). After a PDE-5 dose, <b>hold nitrates 24 h (48 h for tadalafil)</b>. For angina in these men use a <b>CCB or beta blocker</b>. Be careful with <b>antihypertensives</b> too. (1998: 69 deaths among 3.6 million sildenafil prescriptions, 12 possibly from nitrates.)</p>",
            q: [
              Q("Which drug class is absolutely contraindicated with PDE-5 inhibitors?", "Nitrates", ["Statins", "Beta blockers", "Calcium channel blockers"], "Nitrates are NO donors that raise cGMP, and PDE-5 inhibitors stop cGMP from being broken down. Together they cause massive vasodilation and can drop blood pressure to dangerous, even fatal, levels. Statins, beta blockers and CCBs don't have this interaction."),
              Q("How long should nitrates be held after a dose of sildenafil?", "24 hours", ["1 hour", "48 hours", "1 week"], "Sildenafil wears off within about a day, so nitrates are held for 24 hours after a dose to avoid stacking the two effects and causing severe hypotension. Tadalafil needs the longer 48-hour hold."),
              Q("How long should nitrates be held after a dose of tadalafil (Cialis)?", "48 hours", ["24 hours", "4 hours", "2 weeks"], "Tadalafil's half-life is about 18 hours and it lasts 24-36 hours, so it stays in the body much longer than other PDE-5 inhibitors. Nitrates must be held for 48 hours after it."),
              Q("Which angina drugs are recommended for men who use PDE-5 inhibitors?", "Calcium channel blockers or beta blockers", ["Nitroglycerin or isosorbide", "Ranolazine only", "Digoxin"], "Calcium channel blockers and beta blockers treat angina without raising cGMP, so they don't interact dangerously with PDE-5 inhibitors. Nitroglycerin and isosorbide are nitrates and would cause severe hypotension.")
            ]
          })
        ],
        review: [
          Q("A man took Cialis last night and now has chest pain in the ED. Can he get nitroglycerin?", "No, nitrates must be held 48 hours after tadalafil", ["Yes, immediately", "Yes, after 4 hours", "Yes, if BP is over 90"], "Tadalafil lasts 24-36 hours and has a long half-life, so it's still active the next day. Giving nitroglycerin could drop his blood pressure dangerously. Nitrates must be held for 48 hours after tadalafil, so other angina treatment is needed."),
          Q("A man on Viagra reports everything looks blue for a few hours. Why?", "Sildenafil inhibits PDE-6 in the retina", ["Sildenafil inhibits PDE-11", "He took it with food", "It is a sign of stroke"], "Sildenafil also inhibits PDE-6 in the retina's rods and cones, which changes color processing and gives a temporary blue tint (cyanopsia). It's expected and resolves as the drug wears off. PDE-11 causes muscle aches, not vision changes."),
          Q("A man says Viagra did not work the one time he took it after a heavy meal and without foreplay. What do you advise?", "Take it before eating, with sexual stimulation, and try 5-8 doses", ["It failed; switch to a prosthesis", "Double to 200 mg tonight", "Add nitroglycerin"], "Food slows sildenafil absorption, the drug needs sexual stimulation to start the NO-cGMP pathway, and one attempt isn't a fair trial. Take it on an empty stomach, with stimulation, and try 5-8 doses before calling it a failure."),
          Q("A couple wants spontaneity without timing a pill. Which option fits?", "Daily low-dose tadalafil (Cialis)", ["Sildenafil (Viagra) 1 hour before", "Avanafil (Stendra) 30 minutes before", "Intracavernosal alprostadil"], "Low-dose daily tadalafil keeps a steady level because of its long half-life, so the couple can be spontaneous without planning around a pill. Sildenafil and avanafil must be timed before sex, and injections are second line."),
          Q("A man on tadalafil complains of back and muscle aches. Why?", "Tadalafil inhibits PDE-11 in striated muscle", ["It inhibits PDE-6", "It causes hypokalemia", "It is a statin interaction"], "Tadalafil cross-inhibits PDE-11 in skeletal muscle, which causes back pain and myalgia. Sildenafil's cross-reaction is PDE-6 (vision). It isn't related to potassium or statins.")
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
              Q("How does a vacuum erection device produce an erection?", "Negative pressure draws blood into the corpora, then a constriction band holds it", ["It releases nitric oxide", "It raises cAMP", "It inserts a rod"], "The cylinder's negative pressure pulls blood into the corpora, and a constriction band at the base traps it so the penis stays rigid. It's purely mechanical, so it doesn't use nitric oxide or cAMP."),
              Q("What is the onset of action of a vacuum erection device?", "3-20 minutes", ["Instant", "1-2 hours", "24 hours"], "The vacuum fills the corpora within a few minutes, so onset is about 3-20 minutes."),
              Q("A vacuum device can be combined with which drug?", "Intraurethral alprostadil", ["Nitroglycerin", "Testosterone undecanoate", "Paroxetine only"], "Intraurethral alprostadil relaxes the cavernous smooth muscle, so blood flows in more easily when the vacuum pulls. The combination can work better than either alone. Nitroglycerin and testosterone undecanoate aren't combined with it.")
            ]
          }),
          S(102, "Picture: vacuum erection device", {
            pic: "<ul><li>Instruction drawings for applying the cylinder and pump, and a photo of a vacuum erection kit: cylinder, pump, lubricant and several constriction rings</li></ul>",
            why: "<p>The kit: a clear cylinder over the penis, a pump, lubricant, and constriction rings of several sizes that are slid onto the base once rigid.</p>",
            q: [
              Q("In the vacuum kit, what are the rings for?", "Constriction bands placed at the base to keep blood in", ["Measuring penile length", "Applying lubricant", "Holding alprostadil"], "After the vacuum fills the penis, a constriction ring is slid onto the base to block venous outflow and keep blood in. The kit includes several sizes so the band fits snugly.")
            ]
          }),
          S(103, "Vacuum device: disadvantages and precautions", {
            why: "<p>Works best in <b>stable relationships</b>. Problems: <b>pain or injury from the band</b>, penis can turn <b>blue</b> and hurt (battery pumps reduce over-vacuum). <b>Caution with sickle cell or anticoagulants.</b></p>",
            q: [
              Q("In which patients should a vacuum device be used with caution?", "Patients with sickle cell disease or on anticoagulants", ["Patients with hypertension", "Patients on statins", "Patients with asthma"], "The constriction band traps blood in the penis. In sickle cell disease that sluggish blood can sickle and cause priapism, and in anticoagulated men the suction and band can cause bleeding and bruising. Hypertension, statins and asthma aren't specific concerns."),
              Q("Vacuum devices work better in which men?", "Men in stable sexual relationships", ["Men with new partners", "Men under 25", "Men with Peyronie disease only"], "The device takes setup time and a partner's understanding and cooperation, so it works best in men in stable relationships. New partners may find it awkward."),
              Q("How can the risk of penile injury from too much vacuum be reduced?", "Use a battery-operated pump", ["Leave the band on overnight", "Use a smaller ring", "Pump faster"], "Battery-operated pumps limit how much vacuum is applied, which reduces the risk of over-suction causing pain, bruising and injury. Leaving the band on longer or pumping faster increases risk.")
            ]
          }),
          S(104, "Alprostadil: pathway diagram", {
            pic: "<ul><li>Diagram: nitric oxide → guanylate cyclase → GTP to cGMP (PDE5, blocked by PDE5 inhibitors like sildenafil, breaks cGMP to 5' GMP) → cGMP-specific protein kinase → decreased Ca²⁺ → cavernosal smooth muscle relaxation</li><li>Alprostadil → PGE-1 receptor → G protein → adenylyl cyclase → ATP to cAMP (PDE2, 3, 4 break cAMP to 5' AMP) → cAMP-specific protein kinase → decreased Ca²⁺</li></ul>",
            why: "<p>Two doors to the same room: sildenafil keeps <b>cGMP</b> high; alprostadil makes more <b>cAMP</b> through the <b>PGE-1 receptor</b>. Both lower calcium and relax cavernosal muscle.</p>",
            q: [
              Q("In the diagram, alprostadil acts on which receptor?", "PGE-1 receptor", ["Alpha-1 receptor", "Androgen receptor", "Muscarinic receptor"], "Alprostadil is prostaglandin E1. It binds the PGE-1 receptor, which through a G protein activates adenylyl cyclase to make cAMP. Alpha-1, androgen and muscarinic receptors aren't its targets.")
            ]
          }),
          S(105, "Alprostadil: mechanism", {
            why: "<p><b>Alprostadil = prostaglandin E1</b>: stimulates <b>adenylyl cyclase → ↑ cAMP</b> → ↓ calcium → vasodilation → erection. Key advantage: <b>doesn't need nitric oxide</b>, so it works when the NO pathway is broken (<b>diabetes, radical prostatectomy</b>).</p>",
            q: [
              Q("Alprostadil is a synthetic form of which molecule?", "Prostaglandin E1", ["Nitric oxide", "cGMP", "Testosterone"], "Alprostadil is synthetic prostaglandin E1. It acts on the PGE-1 receptor to raise cAMP and relax cavernous smooth muscle. It isn't nitric oxide, cGMP or testosterone."),
              Q("Why can alprostadil work in men with diabetes or after radical prostatectomy?", "It does not require nitric oxide", ["It raises testosterone", "It repairs nerves", "It blocks PDE-6"], "Diabetes and radical prostatectomy damage the nerves and endothelium that release nitric oxide. PDE-5 inhibitors need NO to work, but alprostadil acts through the cAMP pathway, so it bypasses the damaged NO step and can still produce an erection."),
              Q("Which second messenger does alprostadil increase?", "cAMP", ["cGMP", "IP3", "Calcium"], "Alprostadil stimulates adenylyl cyclase, which converts ATP to cAMP. cAMP lowers smooth muscle calcium and relaxes the corpora. cGMP is the nitric oxide and PDE-5 pathway.")
            ]
          }),
          S(106, "Alprostadil: brands and routes", {
            pic: "<ul><li><b>Caverject / Edex</b>: intracavernosal; slow physician titration usually to 10-20 mcg (max 60 mcg); no more than one injection per day and not more than three per week</li><li><b>MUSE (Medical Urethral System for Erection)</b>: intraurethral; 125-1000 mcg 5-10 minutes before sexual intercourse; no more than two doses per day</li></ul>",
            why: "<p>Brand ⇄ route: <b>Caverject and Edex = intracavernosal injection</b> (max <b>1/day, 3/week</b>). <b>MUSE = intraurethral pellet</b> (max <b>2/day</b>). Memory: MUSE goes in the <b>U</b>rethra.</p>",
            q: [
              Q("Which alprostadil brands are given by intracavernosal injection?", "Caverject and Edex", ["MUSE", "Viagra and Cialis", "Natesto and Testim"], "Caverject and Edex are alprostadil injected into the corpus cavernosum (intracavernosal). MUSE is the urethral form, and the others are pills or testosterone products."),
              Q("What is MUSE?", "Intraurethral alprostadil", ["Intracavernosal alprostadil", "A testosterone patch", "A vacuum device"], "MUSE (Medical Urethral System for Erection) is an alprostadil pellet placed in the urethra, where it absorbs into the surrounding erectile tissue. Memory: MUSE goes in the Urethra."),
              Q("How often may intracavernosal alprostadil be used?", "No more than once a day and three times a week", ["Up to three times a day", "Once a month only", "Unlimited"], "Intracavernosal injections are limited to no more than once a day and three times a week, to lower the risk of priapism, pain and scarring of the erectile tissue from repeated needle sticks."),
              Q("How many intraurethral alprostadil (MUSE) doses are allowed per day?", "No more than two", ["One", "Four", "Unlimited"], "Intraurethral alprostadil (MUSE) is limited to no more than two doses a day to reduce urethral pain and other side effects.")
            ]
          }),
          S(107, "Alprostadil: administration", {
            why: "<p><b>Intracavernosal</b>: 0.5-inch 27-30 gauge needle, aseptic, inject at <b>right angles into a lateral side of the proximal third</b> of the shaft, <b>alternate sites</b>, <b>press 5 minutes</b> after (avoid the dorsal vessels and ventral urethra, standard teaching). <b>Intraurethral</b>: <b>void first</b>, insert the 0.5-inch applicator into the urethra.</p>",
            q: [
              Q("Where on the penis is intracavernosal alprostadil injected?", "Lateral surface of the proximal third of the shaft", ["Dorsal midline near the glans", "Ventral midline over the urethra", "Into the glans"], "Injecting into the lateral side of the proximal third reaches the corpus cavernosum while avoiding the dorsal nerves and vessels on top and the urethra underneath. The glans isn't erectile tissue of the corpora cavernosa."),
              Q("What should the patient do before intraurethral alprostadil?", "Void the bladder completely", ["Drink a liter of water", "Apply a constriction band", "Take sildenafil"], "Voiding first moistens the urethra so the pellet dissolves and absorbs, and prevents the medication from being flushed out by urine right after insertion."),
              Q("How long should pressure be applied after an intracavernosal injection?", "5 minutes", ["10 seconds", "30 minutes", "No pressure needed"], "The corpora are very vascular, so firm pressure for about 5 minutes after the needle comes out prevents bleeding and bruising (hematoma)."),
              Q("Why should intracavernosal injection sites be alternated?", "To reduce plaque and fibrosis at injection sites", ["To speed onset", "To increase cAMP", "To prevent nitrate interactions"], "Repeated needle trauma in the same spot causes scarring (plaques and fibrosis) in the cavernous tissue, which can curve the penis like Peyronie disease. Rotating sites spreads the trauma out (standard teaching).")
            ]
          }),
          S(108, "Alprostadil: adverse effects", {
            why: "<p><b>Intracavernosal</b>: <b>penile pain (10-44%)</b> (maybe acidic pH), <b>plaques/fibrosis (2-12%)</b>, <b>priapism</b>, hematoma/bruising; <b>30-50% quit within a year</b>. <b>Intraurethral</b>: <b>urethral pain (24-32%)</b>, <b>urethral stricture</b> and trouble voiding.</p>",
            q: [
              Q("What is the most common adverse effect of intracavernosal alprostadil?", "Penile pain", ["Visual changes", "Myalgia", "Severe rash"], "Penile pain is the most common problem with intracavernosal alprostadil, affecting up to 44% of men and possibly linked to its acidic pH. Visual changes and myalgia are PDE-5 side effects, and rash is the testosterone patch."),
              Q("Which serious adverse effect can intracavernosal alprostadil cause?", "Priapism", ["Cyanopsia", "Pulmonary oil microembolism", "Hepatotoxicity"], "Alprostadil can relax the cavernous smooth muscle so strongly that the erection doesn't go away, a painful emergency called priapism. Cyanopsia is sildenafil, POME is Aveed, and hepatotoxicity was oral testosterone."),
              Q("Which adverse effects are specific to intraurethral alprostadil?", "Urethral pain and urethral stricture", ["Plaques and fibrosis", "Cyanopsia and myalgia", "Gynecomastia and acne"], "The urethral pellet sits inside the urethra, so it can cause urethral pain, and with repeated use urethral stricture with difficulty voiding. Plaques and fibrosis are injection effects, and the others belong to other drugs."),
              Q("About what fraction of patients voluntarily stop intracavernosal alprostadil within 1 year?", "30-50%", ["1-2%", "10%", "90%"], "Although injections are very effective, between 30% and 50% of men stop within a year because of pain, needle use and the hassle of injecting. This is why injections aren't first line.")
            ]
          }),
          S(109, "Alprostadil: effectiveness", {
            why: "<p><b>Intracavernosal: 70-90% effective</b>, the <b>most effective drug therapy for ED</b>, but not first line because it is a <b>shot</b>; helped <b>90% of sildenafil non-responders</b>. <b>Intraurethral: 43-65%</b>, much lower.</p>",
            q: [
              Q("What is the most effective pharmacotherapy for ED?", "Intracavernosal alprostadil", ["Sildenafil", "Intraurethral alprostadil", "Testosterone"], "Injecting alprostadil directly into the corpora delivers the drug exactly where it's needed and works even without nitric oxide, so it succeeds in about 70-90% of men, including most who failed sildenafil. That makes it the most effective drug for ED, even though it isn't first line."),
              Q("Why isn't intracavernosal alprostadil first line?", "It is an injection", ["It is the least effective", "It requires surgery", "It interacts with all antihypertensives"], "It works very well, but most men don't want to inject their penis, and it causes pain, bruising and occasional priapism. Pills are easier and safer, so injections are saved for after PDE-5 inhibitors fail."),
              Q("How effective is intraurethral alprostadil?", "43-65%", ["70-90%", "Over 95%", "Under 10%"], "The urethral pellet has to be absorbed through the urethral lining into the erectile tissue, so less drug reaches the corpora than with an injection. That's why MUSE works in only about 43-65% of men versus 70-90% for injections.")
            ]
          }),
          S(110, "Penile prostheses: who gets one", {
            why: "<p>The <b>most invasive</b> option, for men who <b>fail oral and injectable</b> treatment; placed by a <b>skilled urologist</b>. Men with <b>curvature (Peyronie) plus ED</b> can get one during reconstructive surgery. Implant choice is <b>personal</b> (function, cosmetic look).</p>",
            q: [
              Q("Who is a candidate for a penile prosthesis?", "A man who has not responded to oral or injectable treatments", ["Any man with new ED", "A man who has not tried PDE-5 inhibitors", "A man with premature ejaculation"], "A prosthesis requires surgery and permanently replaces the natural erectile mechanism, so it's reserved for men who have tried and failed pills and injectable (or other second-line) treatments."),
              Q("Which men can have a prosthesis placed at the time of reconstructive surgery?", "Men with curvature abnormalities and ED", ["Men with low libido only", "Men with retrograde ejaculation", "Men with hypospadias only"], "Men with penile curvature (like Peyronie disease) who also have ED, or significant ED risk factors, can have a prosthesis placed during the reconstructive surgery, fixing both problems in one operation. Low libido and ejaculatory disorders aren't treated with a prosthesis.")
            ]
          }),
          S(111, "Penile prostheses: types and complications", {
            pic: "<ul><li>Drawing of an inflatable implant; drawing of a malleable penile prosthesis flaccid and erect (corpus cavernosum, cylinders, urethra, scrotum, testicle)</li></ul>",
            why: "<p>Two types: <b>malleable</b> and <b>inflatable</b>. <b>Over 90% satisfaction</b>, the <b>highest of all ED treatments</b>. Most serious complication: <b>infection</b> (3%, <b>10% in DM, spinal cord injury or prior implants</b>); also mechanical failure and scar. <b>Antimicrobial-coated</b> implants help.</p>",
            q: [
              Q("Which ED treatment has the highest patient satisfaction?", "Penile prosthesis", ["Sildenafil", "Vacuum device", "Intraurethral alprostadil"], "A prosthesis gives a reliable, on-demand erection every time with no pills, injections or timing, so over 90% of men are satisfied, the highest of any ED treatment."),
              Q("What is the most serious complication of a penile prosthesis?", "Infection", ["Cyanopsia", "Priapism", "Hypotension"], "An infected prosthesis usually has to be removed, and the scarring makes later implants harder, so infection is the most serious complication. Cyanopsia and hypotension are PDE-5 effects, and priapism comes from injections."),
              Q("In which patients does prosthesis infection risk rise to about 10%?", "Diabetes, spinal cord injury or previous implants", ["Young healthy men", "Men on statins", "Men with low libido"], "Diabetes impairs healing and immunity, spinal cord injury brings reduced sensation and skin problems, and redo surgery means scar tissue and prior contamination, so infection risk rises from about 3% to about 10%. Antimicrobial-coated implants help lower it.")
            ]
          }),
          S(112, "Malleable prosthesis", {
            why: "<p><b>Two bendable rods</b> in the corpora; he bends it into position. <b>Pros</b>: rigid enough, <b>rarely breaks</b>. <b>Cons</b>: <b>always semi-erect</b> (cosmetic), needs surgery, <b>destroys the natural erectile mechanism</b>. Under 10% of prostheses.</p>",
            q: [
              Q("What is the main disadvantage of a malleable prosthesis?", "The penis stays semi-erect at all times", ["It breaks often", "It needs a scrotal pump", "It causes autoinflation"], "Malleable rods can't deflate, so the penis stays semi-rigid all the time, which is the main cosmetic drawback. Malleable devices rarely break and have no pump, so autoinflation isn't a problem."),
              Q("What is an advantage of a malleable prosthesis?", "It rarely breaks or malfunctions", ["It looks completely natural at rest", "No surgery is needed", "It keeps the natural erectile mechanism"], "Malleable rods have no pump, fluid or moving parts, so they rarely break. But they still need surgery, look semi-erect at rest and destroy the natural erectile tissue."),
              Q("What fraction of penile prostheses are malleable?", "Less than 10%", ["About 50%", "About 75%", "Over 90%"], "Because they stay semi-erect at all times, malleable prostheses are less popular; they make up under 10% of implants, while most men choose inflatable devices.")
            ]
          }),
          S(113, "Inflatable prostheses: two-piece and three-piece", {
            why: "<p><b>Two-piece</b>: cylinders + <b>scrotal pump</b>; fuller at rest; simpler; OK after <b>prior pelvic or inguinal surgery</b> (no separate reservoir); success up to 96%, failure &lt;5% over 5 years. <b>Three-piece</b>: cylinders + scrotal pump + <b>abdominal reservoir</b>; many options; risk of <b>autoinflation</b> if the reservoir is pressed.</p>",
            q: [
              Q("Which prosthesis can cause accidental autoinflation?", "Three-piece inflatable", ["Two-piece inflatable", "Malleable", "Vacuum device"], "In the three-piece device, fluid sits in a reservoir in the lower abdomen. Pressure on the abdomen can push fluid into the cylinders by accident, causing partial erections (autoinflation). The two-piece and malleable devices have no separate reservoir."),
              Q("Which prosthesis suits a man whose prior pelvic surgery prevents a separate reservoir?", "Two-piece inflatable", ["Three-piece inflatable", "Malleable only", "No prosthesis is possible"], "Prior pelvic or inguinal surgery can leave scar tissue where the three-piece reservoir would go. The two-piece device keeps its fluid in the cylinders and scrotal pump, with no separate reservoir, so it can still be placed."),
              Q("Where is the reservoir of a three-piece prosthesis placed?", "Beneath the fascia of the lower abdomen", ["In the scrotum", "In the glans", "In the thigh"], "In a three-piece inflatable device, the fluid reservoir sits beneath the fascia of the lower abdomen. The pump goes in the scrotum and the cylinders in the corpora.")
            ]
          }),
          S(114, "Penile revascularization", {
            why: "<p>Only for <b>young, nonsmoking, otherwise healthy</b> men with <b>recent ED from a focal arterial blockage</b> (only <b>6-7%</b> of vascular ED qualify; <b>50-65%</b> success). Technique: <b>inferior epigastric artery → dorsal penile artery</b>. Usually avoided (low success, long-term complications).</p>",
            q: [
              Q("Who is a candidate for penile revascularization?", "A young, nonsmoking, healthy man with recent ED from a focal arterial occlusion", ["An older diabetic smoker", "Any man with vascular ED", "A man with venous leak"], "Revascularization bypasses a blockage, so it only works when there's a single focal arterial occlusion in otherwise healthy vessels: typically a young nonsmoker with recent ED (often after pelvic trauma). Older diabetic smokers have diffuse disease, and venous surgery isn't done."),
              Q("Which arteries are joined in the most common penile revascularization?", "Inferior epigastric artery to dorsal penile artery", ["Femoral artery to cavernosal artery", "Internal iliac to deep dorsal vein", "Renal artery to penile artery"], "The most common technique joins the inferior epigastric artery to the dorsal penile artery (dorsal artery arterialization), routing new blood around the blockage into the penis. The other pairs aren't used."),
              Q("What percent of men with vascular ED are candidates for revascularization?", "6-7%", ["50%", "25%", "90%"], "Because of the strict criteria (young, nonsmoker, healthy, recent ED from a focal blockage), only about 6-7% of men with vascular ED qualify. Most have widespread vascular disease and multiple risk factors for failure.")
            ]
          }),
          S(115, "Thank you", {
            why: "<p>End of the deck. Quick recap: hypogonadism = labs (two 8-10 AM T, then LH/FSH), gels first, watch Hct/PSA; ED = treat causes, PDE-5 first (no nitrates), then VED/alprostadil, then prosthesis.</p>"
          })
        ],
        review: [
          Q("A diabetic man after radical prostatectomy does not respond to sildenafil. Which drug may still work and why?", "Alprostadil, because it does not need nitric oxide", ["Tadalafil, because it lasts longer", "Testosterone, because it raises NO", "Nitroglycerin, because it adds NO"], "Diabetes and prostatectomy damage the nerves and endothelium that make nitric oxide, so PDE-5 inhibitors have little cGMP to protect. Alprostadil acts through the cAMP pathway and doesn't need NO, so it can still work. Nitroglycerin with a PDE-5 inhibitor would be dangerous."),
          Q("A man on warfarin asks about a vacuum erection device. What should you say?", "Use caution because anticoagulation is a precaution", ["It is the preferred option for anticoagulated men", "It interacts with warfarin metabolism", "It is contraindicated only in women"], "The device's suction and constriction band can cause bruising and bleeding, which is more likely in a man on warfarin. It can still be used, but with caution and close attention to bruising."),
          Q("A man using Caverject reports an erection lasting 5 hours. What is happening?", "Priapism, an adverse effect of intracavernosal alprostadil", ["Normal response", "Peyronie disease", "Venous leak"], "An erection lasting more than 4 hours is priapism, a known risk of intracavernosal alprostadil when the smooth muscle relaxes too strongly. It's an emergency because trapped blood can damage the erectile tissue."),
          Q("A man with a three-piece inflatable prosthesis gets partial erections when he leans on his lower abdomen. Why?", "Autoinflation from compression of the abdominal reservoir", ["Infection", "Mechanical rod breakage", "Low testosterone"], "In a three-piece implant, fluid in the abdominal reservoir can be pushed into the cylinders when the abdomen is squeezed, causing an unintended partial erection (autoinflation). Infection would cause pain and fever, and there are no rods to break."),
          Q("Match the brand to its route: MUSE.", "Intraurethral alprostadil", ["Intracavernosal alprostadil", "Oral sildenafil", "Nasal testosterone"], "MUSE (Medical Urethral System for Erection) is an alprostadil pellet inserted into the urethra with an applicator. Caverject and Edex are the intracavernosal injections.")
        ]
      }
    ]
  });
})();
