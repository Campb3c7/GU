/* GU Tiers: Men's Health & Pharmacology (Palmer deck, 115 slides), all three tiers, story format.
   Facts follow source-material/text/mens-health-pharm.md; anything not on the slides is marked "(standard teaching)".
   The LOs say "no dosages": no doses here. Drugs are named by brand AND generic.
   Chunk ids are progress keys and question order is too: never rename a chunk, only append pages and questions. */
(function () {
  "use strict";
  var T = window.GU_TIERS;
  if (!T) return;
  function Q(prompt, answer, wrong, why) { return { prompt: prompt, answer: answer, wrong: wrong, why: why }; }
  function hy(x) { return '<div class="box-hy"><span class="lbl">Key idea</span>' + x + "</div>"; }
  function mn(x) { return '<div class="box-mnemonic"><span class="lbl">Memory hook</span>' + x + "</div>"; }
  function std(x) { return '<div class="box-fix"><span class="lbl">Standard teaching</span>' + x + "</div>"; }
  var D = "mens";

  /* =============================== TIER 1 · FOUNDATIONS =============================== */
  T.units["t1|mens-health-pharm"] = { chunks: [
    { id: "two-jobs", title: "The testis has two jobs", goal: "Hypogonadism = a drop in sperm and/or testosterone; primary = the testis fails, secondary = the hypothalamus or pituitary fails to signal it.",
      pages: [
        { title: "Two jobs, two signals", fig: { type: "axis" },
          html: "<p>The testis does two things: <strong>makes sperm</strong> and <strong>makes testosterone</strong>. Each job has its own signal from the pituitary: <strong>LH</strong> tells the <strong>Leydig cells</strong> to make testosterone, and <strong>FSH</strong> drives the <strong>seminiferous tubules</strong> to make sperm.</p><p><strong>Hypogonadism</strong> means one or both jobs have dropped.</p>" },
        { title: "Where can the chain break?", fig: { type: "vs", a: ["Primary hypogonadism", "bad", ["Disease of the TESTIS itself", "The signal arrives, the testis can't answer"]], b: ["Secondary hypogonadism", "blue", ["Disease of the HYPOTHALAMUS or PITUITARY", "The testis is fine but never gets told to work"]] },
          html: "<p>The chain runs hypothalamus (GnRH) → pituitary (LH, FSH) → testis. A break at the <strong>testis</strong> is <strong>primary</strong>. A break <strong>above</strong> it (hypothalamus, pituitary stalk or pituitary) is <strong>secondary</strong>.</p>" + mn("Primary = the PRIMARY organ (the testis) is broken. Secondary = the boss upstairs is broken.") },
        { title: "The brake that makes the labs work", fig: { type: "axis", brk: "primary" },
          html: "<p>Testosterone normally tells the brain \"enough, slow down\" (standard teaching). If the testis fails, that brake disappears and the pituitary shouts louder: <strong>LH and FSH go UP</strong>. That single fact is how you tell primary from secondary.</p>" }
      ],
      remember: ["Testis jobs: sperm (FSH → tubules) and testosterone (LH → Leydig cells).", "Primary = testis disease. Secondary = hypothalamus or pituitary disease.", "Primary failure removes the brake, so LH and FSH rise."],
      check: [
        Q("What does hypogonadism in a man mean?", "A drop in sperm production, testosterone production, or both", ["A rise in testosterone above normal", "Enlargement of the testes", "Any infection of the testis"], "The testis has two jobs, and hypogonadism is a loss of one or both."),
        Q("A pituitary tumor stops LH and FSH release. What type of hypogonadism is this?", "Secondary", ["Primary", "Tertiary testicular", "It is not hypogonadism"], "The break is above the testis, at the pituitary."),
        Q("Which cells make testosterone in response to LH?", "Leydig cells", ["Sertoli cells of the tubules", "Prostate cells", "Pituitary gonadotrophs"], "LH acts on Leydig cells, while FSH drives the tubules.")
      ],
      bank: [Q("Why do LH and FSH rise when the testis itself fails?", "Testosterone's feedback brake on the brain is lost", ["The pituitary has a tumor", "The kidneys stop clearing them", "Testosterone directly stimulates LH"], "With no testosterone signal coming back, the pituitary keeps pushing LH and FSH (standard teaching).")] },

    { id: "read-labs", title: "Reading the labs: primary or secondary?", goal: "Low testosterone/sperm + HIGH LH/FSH = primary; low testosterone/sperm + low or NORMAL LH/FSH = secondary. Normal adult total testosterone ≈ 300-800 ng/dL.",
      pages: [
        { title: "Know the normal range", fig: { type: "meter", label: "Total testosterone, adult man (8-10 AM)", max: 1000, value: 210, pin: "210", unit: "ng/dL", bands: [[300, "low", "bad"], [800, "normal 300-800", "good"], [1000, "high", "ok"]] },
          html: "<p>The deck's normal range for adult men is about <strong>300-800 ng/dL</strong> total testosterone. You must know this number. A man at 210 ng/dL is low; the next question is <em>why</em>.</p>" },
        { title: "Then ask the pituitary", fig: { type: "grid", cols: ["", "Testosterone + sperm count", "LH + FSH"], rows: [["Primary", "↓ low", "↑ HIGH"], ["Secondary", "↓ low", "low or NORMAL"]], hiCol: 2 },
          html: "<p>Draw <strong>LH and FSH</strong> once testosterone is low. In <strong>primary</strong> they are <strong>high</strong> (the pituitary is pushing hard on a dead testis). In <strong>secondary</strong> they are <strong>low or normal</strong>.</p>" + hy("A \"normal\" LH with a low testosterone is NOT reassuring. It should be high, so normal means the pituitary is failing: secondary.") },
        { title: "Two men, same low testosterone", fig: { type: "labs", title: "Two 8 AM results", rows: [["Mr. A: total testosterone", "180 ng/dL", "lo", "LH 22, FSH 30 mIU/mL (high)"], ["Mr. B: total testosterone", "190 ng/dL", "lo", "LH 3, FSH 4 mIU/mL (normal)"]] },
          html: "<p>Mr. A has <strong>primary</strong> hypogonadism: high LH/FSH. Mr. B has <strong>secondary</strong>: his LH/FSH sit in the normal range (about 1-8 mIU/mL) even though testosterone is low.</p>" }
      ],
      remember: ["Normal adult total testosterone ≈ 300-800 ng/dL.", "Primary: T low, LH/FSH HIGH.", "Secondary: T low, LH/FSH low OR normal."],
      check: [
        Q("Testosterone is low and LH and FSH are high. What is the classification?", "Primary hypogonadism", ["Secondary hypogonadism", "Normal aging only", "Testosterone excess"], "High gonadotropins mean the pituitary is pushing on a failing testis."),
        Q("Testosterone is low and LH is in the normal range. What does that suggest?", "Secondary hypogonadism", ["Primary hypogonadism", "A normal axis", "A lab error only"], "With low testosterone, LH should be high, so a normal LH means the pituitary is not responding."),
        Q("What is the approximate normal total testosterone range for adult men?", "300-800 ng/dL", ["30-80 ng/dL", "1,000-2,000 ng/dL", "100-200 ng/dL"], "The deck gives about 300-800 ng/dL.")
      ],
      bank: [Q("A 40-year-old has total testosterone 160 ng/dL twice, LH and FSH both low. Where is the problem?", "Hypothalamus or pituitary", ["The testis", "The prostate", "The adrenal gland"], "Low testosterone with low gonadotropins is secondary hypogonadism.")] },

    { id: "causes", title: "What breaks the testis, what breaks the brain", goal: "Primary: Klinefelter (XXY), cryptorchidism, varicocele, mumps orchitis, radiation/chemo, drugs, trauma/torsion, chronic disease. Secondary: constitutional delay of growth and puberty is the most common congenital cause; acquired = tumors, drugs (opioids, steroids), illness, obesity.",
      pages: [
        { title: "Meet Leo", fig: { type: "patient", icon: "🧑", name: "Leo, 17", line: "Tall, long arms, small firm testes, some breast tissue. LH and FSH are high.", chips: [["Testes", "small", "bad"], ["LH / FSH", "high", "bad"], ["Height", "tall", "ok"]] },
          html: "<p>High LH and FSH put Leo's problem in the testis: <strong>primary</strong>. The classic congenital primary cause is <strong>Klinefelter syndrome (47,XXY)</strong>, and a <strong>karyotype</strong> confirms it.</p>" },
        { title: "Primary causes: the testis is hit", fig: { type: "vs", a: ["Congenital", "bad", ["Klinefelter syndrome (XXY)", "Other chromosomal abnormalities", "FSH / LH receptor gene mutations", "Cryptorchidism", "Varicocele"]], b: ["Acquired", "ok", ["Mumps orchitis, HIV", "Radiation, chemo, drugs (glucocorticoids, ketoconazole)", "Trauma, torsion, orchiectomy", "Autoimmune damage, toxins", "Chronic disease: cirrhosis, CKD"]] },
          html: "<p>Everything on this list damages the testis directly, so LH and FSH climb.</p>" },
        { title: "Secondary causes: the signal is lost", fig: { type: "tiles", items: [["⏳", "Constitutional delay (CDGP)", "MOST COMMON congenital cause"], ["🧬", "Isolated GnRH deficiency", "diagnosis of exclusion"], ["🧠", "Pituitary tumor", "adenoma"], ["💊", "Drugs", "opioids, glucocorticoids, anabolic steroids"], ["⚖️", "Obesity, T2DM, illness", "'functional' suppression"]], hi: 0 },
          html: "<p>The <strong>most common congenital cause of secondary hypogonadism</strong> is <strong>constitutional delay of growth and puberty (CDGP)</strong>: the boy who is simply late. Congenital secondary causes are rare otherwise.</p>" + std("Kallmann syndrome is GnRH deficiency with a lost sense of smell.") }
      ],
      remember: ["Klinefelter (XXY) = classic congenital primary cause; karyotype confirms.", "Mumps orchitis, radiation, chemo, torsion, trauma = acquired primary.", "CDGP = most common congenital SECONDARY cause; opioids and steroids are acquired secondary."],
      check: [
        Q("What is the most common congenital cause of secondary hypogonadism?", "Constitutional delay of growth and puberty", ["Klinefelter syndrome", "Varicocele", "Mumps orchitis"], "CDGP is the boy who is late; the axis is quiet, so it is secondary."),
        Q("Which infection is a classic acquired cause of primary hypogonadism?", "Mumps orchitis", ["Strep pharyngitis", "Influenza", "Hepatitis A"], "Mumps inflames and damages the testis itself."),
        Q("Which of these causes PRIMARY hypogonadism?", "Cryptorchidism", ["A pituitary adenoma", "Chronic opioid use", "Constitutional delay of puberty"], "An undescended testis is damaged testis tissue, so the defect is in the testis.")
      ],
      bank: [Q("A man on long-term opioids has low testosterone with low LH. Which type is this?", "Secondary hypogonadism", ["Primary hypogonadism", "Klinefelter syndrome", "Normal for his age"], "Opioids suppress the hypothalamus and pituitary, so gonadotropins fall.")] },

    { id: "timing", title: "Before or after puberty changes the picture", goal: "Onset before puberty = puberty never happens or never finishes (small penis/testes, high voice, eunuchoid proportions); onset after puberty = libido and energy fall in days-weeks, while hair, muscle and bone fade over years and the penis does not shrink.",
      pages: [
        { title: "Before puberty: it never starts", fig: { type: "slide", deck: D, n: 21 },
          html: "<p>If testosterone is missing in the first decade, the boy <strong>fails to undergo or complete puberty</strong>: small penis and testes, no secondary sex traits, <strong>voice doesn't deepen</strong>, gynecomastia. Parents usually bring him in, or a screening exam finds it.</p>" },
        { title: "Long arms, long legs", fig: { type: "bars", items: [["Arm span minus height", 70, "> 5 cm", "bad"], ["Lower minus upper segment", 40, "> 2 cm", "bad"], ["Normal man", 3, "about equal", "good"]], note: "Eunuchoid proportions mean prepubertal onset, at any age." },
          html: "<p>Without testosterone (and estradiol) the growth plates don't close, so growth hormone keeps lengthening the long bones. These <strong>eunuchoid proportions</strong> in an adult tell you the problem started <strong>before puberty</strong>, and they persist even after treatment.</p>" },
        { title: "After puberty: fast and slow losses", fig: { type: "vs", a: ["Fast (days-weeks)", "bad", ["Libido ↓", "Energy ↓"]], b: ["Slow (years)", "ok", ["Body hair ↓", "Muscle mass ↓", "Bone density ↓", "Penis does NOT shrink; testes soft"]] },
          html: "<p>An adult man is already virilized, so what fades is slow. Libido and energy drop first. Because hair, muscle and bone take years to change, a <strong>normal exam does not rule it out</strong>: a man with symptoms still gets labs.</p>" }
      ],
      remember: ["Prepubertal onset: no or incomplete puberty, high voice, eunuchoid proportions.", "Adult onset: libido + energy drop fast; hair, muscle, bone fade over years; penis doesn't shrink.", "Normal adult exam does not rule out hypogonadism."],
      check: [
        Q("A 35-year-old has arm span 8 cm longer than his height. When did his hypogonadism begin?", "Before puberty", ["After age 30", "Only in the last month", "It tells you nothing about timing"], "Eunuchoid proportions come from open growth plates during puberty."),
        Q("Which symptom appears FIRST when testosterone falls after puberty?", "Decreased libido and energy", ["Loss of pubic hair", "Shrinking of the penis", "Loss of bone density"], "Libido and energy fall within days to weeks; hair, muscle and bone take years."),
        Q("A symptomatic 45-year-old has a completely normal genital exam. What next?", "Check morning testosterone anyway", ["Reassure him; hypogonadism is ruled out", "Start testosterone without labs", "Order a karyotype first"], "Regression takes years, so a normal exam doesn't exclude it.")
      ],
      bank: [Q("Which finding is NOT expected when hypogonadism starts after puberty?", "The penis shrinks", ["Libido falls", "Testes become soft", "Body hair thins over years"], "The phallus does not decrease in size once puberty is complete.")] },

    { id: "workup", title: "Working it up in order", goal: "Total testosterone drawn 8-10 AM, repeated to confirm; then LH + FSH; primary → karyotype (Klinefelter); secondary → other pituitary hormones ± MRI.",
      pages: [
        { title: "Meet Mr. Grant", fig: { type: "patient", icon: "👨", name: "Mr. Grant, 52", line: "Obese, type 2 diabetes. Low libido, fewer morning erections, tired.", chips: [["Libido", "low", "bad"], ["Morning erections", "fewer", "bad"], ["BMI", "36", "ok"]] },
          html: "<p>Type 2 diabetes and obesity are on the deck's list of men who should be tested. His symptoms are the specific ones (libido, morning erections), so he needs a workup.</p>" },
        { title: "The order of tests", fig: { type: "flow", vertical: true, steps: ["Total testosterone, 8-10 AM", "Low? Repeat it (2 low values confirm)", "LH + FSH", "HIGH → primary → karyotype", "Low/normal → secondary → prolactin, T4, 8 AM cortisol ± pituitary MRI"], hi: 0 },
          html: "<p>Draw at <strong>8-10 AM</strong>, when testosterone peaks. <strong>Two</strong> low values confirm. One clearly normal morning value means production is normal. Then LH and FSH sort primary from secondary, and each type has its own next step.</p>" + hy("Total testosterone + LH + FSH is enough for most diagnoses.") }
      ],
      remember: ["8-10 AM total testosterone, low twice to confirm.", "Then LH + FSH.", "Primary → karyotype. Secondary → other pituitary hormones, MRI when indicated."],
      check: [
        Q("When should total testosterone be drawn?", "8-10 AM", ["Any time of day", "Late evening", "Right after a workout"], "Testosterone peaks in the morning, so that is when the normal range applies."),
        Q("How many low testosterone values are needed to confirm hypogonadism?", "Two", ["One", "Five", "None if symptoms are classic"], "The deck says it must be drawn twice for confirmation."),
        Q("Primary hypogonadism with no known acquired cause. Which test comes next?", "Karyotype", ["Pituitary MRI", "Semen culture", "Testicular biopsy"], "A karyotype looks for Klinefelter syndrome.")
      ],
      bank: [Q("Low testosterone twice, low LH and FSH. Which tests come next?", "Prolactin, thyroxine and 8 AM cortisol", ["Karyotype only", "PSA and urinalysis", "Semen analysis only"], "Secondary hypogonadism is checked for other pituitary hormone deficits.")] },

    { id: "treat-t", title: "Treating low testosterone", goal: "Only for a truly hypogonadal man; goal = normal range. Gels are first line (AndroGel, Testim, Fortesta, Axiron); watch transfer to women and children. Wants fertility → not testosterone (it suppresses LH and sperm); hCG instead.",
      pages: [
        { title: "Gel is first line", fig: { type: "slide", deck: D, n: 47 },
          html: "<p>Treat only a man who is <strong>truly hypogonadal</strong> (symptoms + two low morning levels), and aim for the <strong>normal range</strong>; there is no benefit above it. <strong>Topical gels are first line</strong>: <strong>AndroGel</strong> (testosterone gel, arms and shoulders) reaches normal levels in about a month. Oral testosterone is not used (poor bioavailability, liver toxicity). Testosterone is a <strong>Schedule III</strong> controlled substance.</p>" },
        { title: "The gel's danger: other people", fig: { type: "tiles", items: [["🧼", "Wash hands", "after applying"], ["⏱️", "Let it dry", "before skin contact"], ["🚿", "Keep the site dry", "about 4-5 hours"], ["🧒", "Keep children + women away", "from treated skin and clothing"]] },
          html: "<p>Children exposed to a parent's gel developed <strong>genital enlargement, early pubic hair, advanced bone age</strong> and aggression, so all testosterone gels carry an FDA <strong>boxed warning</strong>. Testosterone is <strong>pregnancy category X</strong>.</p>" },
        { title: "Wants a baby? Not testosterone", fig: { type: "flow", steps: ["Exogenous testosterone", "LH suppressed", "Testosterone INSIDE the testis falls", "Sperm production stops"], hi: 3 },
          html: "<p>Outside testosterone switches off LH, so the testis stops making its own testosterone and sperm. A man who wants fertility gets <strong>hCG</strong> instead: it acts like LH and makes the testis produce <strong>both testosterone and sperm</strong>, under a fertility specialist.</p>" + std("hCG brands include Pregnyl and Novarel.") }
      ],
      remember: ["Treat only true hypogonadism; target the normal range.", "Gels first line; prevent transfer (boxed warning, category X).", "Fertility wanted → hCG, not testosterone."],
      check: [
        Q("Which testosterone form is first line?", "Topical gel such as AndroGel", ["Oral testosterone tablets", "Subcutaneous pellets", "Buccal tablets"], "The deck lists gels as first line; oral is not used."),
        Q("Why does testosterone gel carry a boxed warning?", "Secondary exposure virilized children", ["It causes liver failure", "It causes sudden deafness", "It is highly addictive"], "Children who touched treated skin developed genital enlargement and early pubic hair."),
        Q("A 30-year-old with secondary hypogonadism wants children soon. What is the better treatment?", "hCG", ["Testosterone cypionate", "AndroGel", "Testopel pellets"], "Exogenous testosterone shuts down sperm production; hCG makes the testis produce both.")
      ],
      bank: [Q("Why is oral testosterone not used?", "Poor bioavailability and liver toxicity", ["It is too strong", "It cannot be absorbed by men over 40", "It causes cyanopsia"], "The deck rules out oral testosterone for these two reasons.")] },

    { id: "erection", title: "How an erection happens", goal: "Stimulus → ACh → nitric oxide → cGMP → smooth muscle relaxes → blood fills the corpora and veins are compressed. A second path (PGE → cAMP) is where alprostadil acts.",
      pages: [
        { title: "Four systems at once", fig: { type: "slide", deck: D, n: 65 },
          html: "<p>Normal sexual function needs <strong>vascular, neurologic, hormonal and psychological</strong> systems working together. A failure in any one can cause ED.</p>" },
        { title: "The chemistry", fig: { type: "erect", hi: ["no", "cgmp", "relax"] },
          html: "<p>A stimulus releases <strong>acetylcholine</strong>, which releases <strong>nitric oxide</strong>. NO turns GTP into <strong>cGMP</strong>, calcium in the smooth muscle falls, and the sinuses and penile arteries relax.</p>" + hy("Simplified: stimulation → NO → more cGMP → smooth muscle relaxes → more blood to the penis.") },
        { title: "Trapping the blood", fig: { type: "erect", hi: ["fill", "erect"] },
          html: "<p>As blood rushes in, pressure in the cavernous spaces rises and <strong>squeezes the emissary veins shut</strong>, so blood stays in. Two things are a must: good <strong>arterial inflow</strong> and enough <strong>NO synthase</strong>.</p>" }
      ],
      remember: ["Vascular + neurologic + hormonal + psychological.", "ACh → NO → cGMP → Ca²⁺ falls → smooth muscle relaxes.", "Inflow up + venous outflow trapped = erection."],
      check: [
        Q("Which messenger does nitric oxide increase to cause an erection?", "cGMP", ["cAMP only", "Calcium", "Epinephrine"], "NO activates guanylate cyclase, which makes cGMP."),
        Q("What keeps blood inside the penis during an erection?", "Rising pressure compresses the emissary veins", ["The prostate squeezes the urethra", "Platelets clot the veins", "The bladder neck closes"], "High intracavernosal pressure blocks venous outflow."),
        Q("What happens to smooth muscle calcium during an erection?", "It falls, so the muscle relaxes", ["It rises, so the muscle contracts", "It does not change", "It moves into the blood"], "Lower calcium relaxes cavernous smooth muscle so blood can flow in.")
      ],
      bank: [Q("Which two things does the deck call a MUST for erections?", "Good arterial inflow and enough NO synthase", ["High prolactin and low cortisol", "A full bladder and low BP", "High estrogen and low FSH"], "Without inflow or NO, the cascade can't start.")] },

    { id: "ed-ladder", title: "ED and its treatment ladder", goal: "ED = consistent or recurrent inability to get or keep an erection firm enough for intercourse, the most common male sexual problem. Treat risk factors, then PDE-5 inhibitors first line; second line VED, alprostadil; third line surgery. NEVER PDE-5 with nitrates.",
      pages: [
        { title: "Meet Mr. Ortiz", fig: { type: "patient", icon: "👨‍🦳", name: "Mr. Ortiz, 61", line: "Diabetes, hypertension, smoker. Erections have slowly weakened over two years.", chips: [["DM", "yes", "bad"], ["Smoker", "yes", "bad"], ["Onset", "gradual", "ok"]] },
          html: "<p><strong>Erectile dysfunction</strong> is the consistent or recurrent inability to get or keep an erection firm and long enough for intercourse. It is the <strong>most common sexual problem in men</strong>. Mr. Ortiz's diabetes, hypertension and smoking all damage the vessels.</p>" },
        { title: "The ladder", fig: { type: "ladder", steps: [["Fix the cause", "meds, smoking, weight, exercise, CPAP, treat CV disease, treat low T", "good"], ["1st line: PDE-5 inhibitor", "sildenafil (Viagra), tadalafil (Cialis), vardenafil (Levitra), avanafil (Stendra)", "good"], ["2nd line", "vacuum device, alprostadil injection or urethral pellet", "ok"], ["3rd line", "penile prosthesis (or revascularization in a few)", "bad"]], hi: 1 },
          html: "<p>PDE-5 inhibitors are first line because they work, they are easy to use, and they are well tolerated.</p>" },
        { title: "The one rule you can't break", fig: { type: "erect", hi: ["pde5", "nitrate"] },
          html: "<p>PDE-5 inhibitors keep cGMP high. <strong>Nitrates also raise cGMP</strong>. Together they drop the blood pressure dangerously, so the combination is <strong>contraindicated</strong>. Hold nitrates <strong>24 h</strong> after a PDE-5 dose (<strong>48 h after tadalafil</strong>), and treat angina with a <strong>beta blocker or calcium channel blocker</strong>.</p>" }
      ],
      remember: ["ED = most common male sexual problem.", "Ladder: fix causes → PDE-5 → VED/alprostadil → prosthesis.", "PDE-5 + nitrates = contraindicated (hold 24 h, 48 h for tadalafil)."],
      check: [
        Q("What is first-line drug therapy for ED?", "A PDE-5 inhibitor such as sildenafil (Viagra)", ["Intracavernosal alprostadil (Caverject)", "A penile prosthesis", "Testosterone in every patient"], "PDE-5 inhibitors are effective, easy and well tolerated."),
        Q("A man takes isosorbide mononitrate for angina and asks for Cialis (tadalafil). What is the problem?", "Nitrates with PDE-5 inhibitors can cause severe hypotension", ["Tadalafil raises blood pressure", "Tadalafil cancels the nitrate", "There is no interaction"], "Both raise cGMP, so the blood pressure falls dangerously."),
        Q("PDE-5 inhibitors failed. What is a second-line option?", "Vacuum erection device or alprostadil", ["Penile prosthesis right away", "Oral testosterone", "Nitroglycerin paste"], "VEDs and alprostadil come before surgery.")
      ],
      bank: [Q("How long should nitrates be held after a dose of tadalafil (Cialis)?", "48 hours", ["4 hours", "24 hours", "1 week"], "Tadalafil lasts much longer than the others, so the hold is doubled.")] },

    { id: "libido-pe", title: "Low libido and premature ejaculation", goal: "Low libido: often meds (SSRIs, antiandrogens, 5α-reductase inhibitors, opioids), alcohol, depression, low T → treat the cause. Premature ejaculation: within about 1 minute, can't delay, causes distress → SSRIs (paroxetine first line), topical lidocaine-prilocaine, psychotherapy.",
      pages: [
        { title: "Low libido: look for the cause", fig: { type: "grid", cols: ["Cause", "Fix"], rows: [["SSRI", "Lower the dose or switch to bupropion (Wellbutrin) or mirtazapine (Remeron)"], ["Low testosterone", "Testosterone replacement"], ["5α-reductase inhibitor for BPH", "Try stopping or another drug"], ["Chronic opioids", "Weigh pros and cons with the patient"], ["Depression, relationship problems", "Psychotherapy, couples counseling"], ["Alcoholism", "Rehab"]], hiCol: 1 },
          html: "<p>Decreased libido becomes more common with age and often comes with other sexual disorders. Treat what is causing it.</p>" },
        { title: "Premature ejaculation", fig: { type: "tiles", items: [["⏱️", "Fast", "always or nearly always within about 1 minute"], ["🚫", "Can't delay it", "on all or nearly all attempts"], ["😣", "Distress", "bother, frustration, avoiding intimacy"]] },
          html: "<p>All three parts are needed. PE usually needs <strong>no testing</strong>.</p>" },
        { title: "Treating PE", fig: { type: "ladder", steps: [["SSRI", "paroxetine (Paxil) first line", "good"], ["Topical anesthetic", "lidocaine-prilocaine spray on the glans before sex", "good"], ["Psychotherapy", "when psychological or relationship factors", "ok"], ["PDE-5 inhibitor", "if ED coexists", "ok"]], hi: 0 },
          html: "<p>The side effect that makes SSRIs <em>cause</em> sexual dysfunction (delayed ejaculation) is exactly what helps in PE.</p>" + std("That link between SSRI side effects and PE treatment is standard teaching.") }
      ],
      remember: ["Low libido: meds (SSRIs, 5ARIs, opioids, antiandrogens), alcohol, depression, low T.", "PE: ~1 minute + can't delay + distress; no testing.", "PE treatment: paroxetine (Paxil) first line, lidocaine-prilocaine spray, therapy."],
      check: [
        Q("Which drug is first line for premature ejaculation?", "Paroxetine (Paxil)", ["Sildenafil (Viagra)", "Finasteride (Proscar)", "Testosterone gel"], "SSRIs delay ejaculation, and paroxetine is first line."),
        Q("A man on an SSRI has lost his libido. Which switch is less likely to cause sexual problems?", "Bupropion (Wellbutrin)", ["Paroxetine (Paxil)", "Sertraline (Zoloft) at a higher dose", "Spironolactone"], "Bupropion and mirtazapine are less likely to cause sexual side effects."),
        Q("Which is required for a diagnosis of premature ejaculation?", "Negative personal consequences such as distress", ["A low testosterone level", "An abnormal semen analysis", "An abnormal NPT test"], "The definition needs distress or avoidance, not lab tests.")
      ],
      bank: [Q("What testing does premature ejaculation usually need?", "None", ["NPT testing", "Penile duplex Doppler", "Karyotype"], "PE is a clinical diagnosis.")] }
  ] };

  /* =============================== TIER 2 · STANDARD DETAILS =============================== */
  T.units["t2|mens-health-pharm"] = { chunks: [
    { id: "symptoms", title: "Which symptoms really point to low T", goal: "Specific: low libido, fewer morning erections, body hair loss, low BMD, gynecomastia, small testes. Nonspecific: fatigue, depression, anemia, weak muscles, more fat. Hot flashes only when the fall is severe and fast. Gynecomastia is more likely in primary.",
      pages: [
        { title: "Specific vs nonspecific", fig: { type: "vs", a: ["Suggest androgen deficiency", "bad", ["Low libido", "Fewer morning erections", "Loss of body hair", "Low bone density", "Gynecomastia", "Small testes"]], b: ["Less specific", "mid", ["Fatigue", "Depression", "Anemia", "Reduced strength", "More body fat"]] },
          html: "<p>Lots of conditions cause fatigue or low mood, so those don't point to testosterone on their own. The left column does.</p>" },
        { title: "Why gynecomastia favors primary", fig: { type: "flow", steps: ["Testis fails", "LH + FSH very high", "Testicular aromatase driven", "More testosterone → estradiol", "Breast tissue grows"], hi: 4 },
          html: "<p>Gynecomastia is <strong>more likely in primary</strong> hypogonadism. The very high LH and FSH stimulate aromatase in the testis, so more testosterone is turned into estradiol.</p>" },
        { title: "Hot flashes: the rare one", fig: { type: "vs", a: ["Mild or slow fall", "ok", ["No hot flashes"]], b: ["Severe AND rapid fall", "bad", ["Hot flashes"]] },
          html: "<p>Hot flashes happen <strong>only</strong> when hypogonadism is <strong>severe</strong> and especially when the fall is <strong>rapid</strong>.</p>" }
      ],
      remember: ["Specific: libido, morning erections, body hair, BMD, gynecomastia, small testes.", "Gynecomastia more likely in primary (high LH/FSH → aromatase).", "Hot flashes only with a severe, rapid fall."],
      check: [
        Q("Which symptom is most specific for androgen deficiency?", "Fewer morning erections", ["Fatigue", "Depressed mood", "Increased body fat"], "Fatigue, mood and fat are nonspecific."),
        Q("Gynecomastia is more likely in which type of hypogonadism?", "Primary", ["Secondary", "Equally likely in both", "Neither"], "High LH and FSH drive testicular aromatase."),
        Q("When do hot flashes occur in male hypogonadism?", "When the deficiency is severe and the fall is rapid", ["In every case", "Only in secondary hypogonadism", "Only before puberty"], "The deck limits hot flashes to severe, rapid drops.")
      ],
      bank: [Q("Why are fatigue and depression weak clues to low testosterone?", "Many other conditions cause them", ["They never occur with low testosterone", "They only occur in women", "They indicate high testosterone"], "Nonspecific symptoms don't narrow the diagnosis.")] },

    { id: "candidates", title: "Who should be tested", goal: "Test men with sellar disease, long high-dose glucocorticoids or sustained-release opioids, HIV weight loss, ESRD/dialysis, moderate-severe COPD, infertility, osteoporosis or low-trauma fracture, type 2 DM. Risk factors: obesity, T2DM, meds, stress, undescended testes, testis/pituitary damage, chronic disease.",
      pages: [
        { title: "Candidates for testing", fig: { type: "tiles", items: [["🧠", "Sellar disease", "pituitary adenoma"], ["💊", "Glucocorticoids, opioids", "long-term, high-dose / sustained-release"], ["🦠", "HIV weight loss", ""], ["🩸", "ESRD, dialysis", ""], ["🫁", "Moderate-severe COPD", ""], ["👶", "Infertility", ""], ["🦴", "Osteoporosis, low-trauma fracture", "especially young men"], ["🍩", "Type 2 diabetes", ""]] },
          html: "<p>These men get tested even if they don't bring up symptoms, because the disease or drug commonly lowers testosterone.</p>" },
        { title: "The older man", fig: { type: "patient", icon: "👴", name: "Mr. Ames, 74", line: "Low libido, low mood, mild anemia, thinning body hair.", chips: [["Libido", "low", "bad"], ["Hgb", "low", "bad"], ["Age", "74", "ok"]] },
          html: "<p>Testosterone falls a little with age (free testosterone more than total). An older man with symptoms, signs (less body hair) or lab clues (anemia, low BMD) is worked up <strong>the same way as a younger man</strong>. Treating an age-related decline with no pituitary or hypothalamic disease is of <strong>uncertain</strong> benefit.</p>" }
      ],
      remember: ["Test: sellar disease, steroids/opioids, HIV wasting, ESRD, COPD, infertility, osteoporosis, T2DM.", "Older symptomatic men: same workup.", "Age-related decline alone: benefit of treating is uncertain."],
      check: [
        Q("Which patient should be tested for hypogonadism?", "A 30-year-old with a low-trauma fracture", ["A 30-year-old with seasonal allergies", "A 25-year-old marathon runner with no symptoms", "A 40-year-old after an ankle sprain"], "Osteoporosis or low-trauma fracture in a young man is on the testing list."),
        Q("Which medication class is a reason to test for low testosterone?", "Sustained-release opioids", ["Inhaled albuterol", "Topical antifungals", "Oral penicillin"], "Opioids suppress the axis."),
        Q("How is a 74-year-old with low libido and anemia evaluated?", "The same way as a younger symptomatic man", ["He is not evaluated; it's normal aging", "Start testosterone without labs", "Only a PSA is needed"], "The deck says older symptomatic men get the same workup.")
      ],
      bank: [Q("Which kidney condition is a reason to test for hypogonadism?", "End-stage renal disease on dialysis", ["A single simple renal cyst", "A kidney stone last year", "Mild hydronephrosis in pregnancy"], "ESRD and maintenance hemodialysis are on the candidate list.")] },

    { id: "free-t", title: "Total vs free testosterone and SHBG", goal: "Most testosterone rides on SHBG. Free testosterone only when SHBG may be off: obesity lowers SHBG, aging raises it. Measure free T by equilibrium dialysis; the common analog method misleads.",
      pages: [
        { title: "Testosterone rides a carrier", fig: { type: "vs", a: ["Obesity", "ok", ["SHBG ↓", "Total T looks LOW", "Free T may be normal"]], b: ["Aging", "blue", ["SHBG ↑", "Total T falls a little", "Free T falls MORE"]] },
          html: "<p>Most testosterone travels bound to <strong>sex hormone-binding globulin (SHBG)</strong>. If SHBG changes, the total level changes even when the active free hormone doesn't. The deck's two common situations: <strong>moderate obesity lowers SHBG</strong> and <strong>aging raises it</strong>.</p>" },
        { title: "When to order free T", fig: { type: "flow", steps: ["Total T equivocal", "Suspect SHBG problem (obesity, aging)", "Free T by EQUILIBRIUM DIALYSIS", "Analog method = misleading"], hi: 2 },
          html: "<p>Free testosterone is for equivocal results when SHBG binding may be abnormal. The accurate method, <strong>equilibrium dialysis</strong>, is done only in specialized endocrine labs; the common <strong>analog</strong> method gives misleading results.</p>" }
      ],
      remember: ["Obesity ↓ SHBG; aging ↑ SHBG.", "Free T only when total is equivocal and SHBG may be off.", "Equilibrium dialysis = accurate; analog = misleading."],
      check: [
        Q("How does moderate obesity affect SHBG?", "Decreases it", ["Increases it", "No effect", "Makes it undetectable"], "Lower SHBG lowers total testosterone without the same drop in free."),
        Q("Which method gives an accurate free testosterone?", "Equilibrium dialysis", ["Analog immunoassay", "Urine dipstick", "Saliva strip"], "The analog method is misleading."),
        Q("Why does free testosterone fall more than total with aging?", "SHBG rises with age", ["SHBG falls with age", "The liver stops making testosterone", "Estrogen falls"], "More SHBG binds more testosterone, leaving less free.")
      ],
      bank: [Q("When is free testosterone typically ordered?", "When total is equivocal and SHBG binding may be abnormal", ["In every man at every visit", "Instead of total testosterone first", "Only in children"], "Total testosterone is enough most of the time.")] },

    { id: "products", title: "Testosterone products: name, form, where", goal: "Gels: AndroGel (arms/shoulders), Testim (arms/shoulders, musky odor), Fortesta (thighs), Axiron solution (axillae, never genitals). Patch: Androderm (rash). IM: cypionate/enanthate (no daily dosing, but swings); undecanoate (Aveed: POME, anaphylaxis, REMS). Others: Natesto nasal, Testopel pellets, Striant buccal (gone).",
      pages: [
        { title: "Four gels, four places", fig: { type: "grid", cols: ["Brand", "What", "Where it goes"], rows: [["AndroGel", "testosterone gel 1%, 1.62%", "arms + shoulders"], ["Testim", "testosterone gel 1%", "upper arms + shoulders; musky odor"], ["Fortesta", "testosterone gel 2%", "front + inner thighs"], ["Axiron", "testosterone 2% solution", "axillae; never the genitals"]], hiCol: 2 },
          html: "<p>Each brand has its own spot. Absorption is most effective on the arms and shoulders for AndroGel.</p>" + mn("Fortesta goes on the thighs (\"Fort\" = strong legs). Axiron goes in the axilla (both start with Ax).") },
        { title: "Patch and shots", fig: { type: "vs", a: ["Androderm patch", "ok", ["Arm or torso, non-genital skin", "Rash makes many stop", "Rash: steroids or switch to gel"]], b: ["IM testosterone cypionate / enanthate", "blue", ["Slow release from oil", "No daily dosing", "Peaks + troughs → mood, energy, libido swings"]] },
          html: "<p>The ester in oil makes the shot long-acting. The price is a level that rises and falls between shots.</p>" + std("Testosterone cypionate is sold as Depo-Testosterone; testosterone enanthate as Xyosted.") },
        { title: "The extra-long shot", fig: { type: "slide", deck: D, n: 56 },
          html: "<p><strong>Testosterone undecanoate (Aveed)</strong> is an extra-long-acting shot into the buttock. It can cause <strong>pulmonary oil microembolism (POME)</strong> and <strong>anaphylaxis</strong>, so it is only given through a <strong>REMS</strong> program. <strong>Testopel</strong> (pictured) are pellets placed under the skin with a trocar: extrusion, infection and fibrosis; not routine because it needs surgery.</p>" }
      ],
      remember: ["AndroGel + Testim: arms/shoulders (Testim smells musky). Fortesta: thighs. Axiron: axillae.", "Androderm patch: rash.", "Cypionate/enanthate IM: swings. Aveed: POME + anaphylaxis, REMS."],
      check: [
        Q("Where is Axiron (testosterone solution) applied?", "The axillae", ["The inner thighs", "The scrotum", "The abdomen"], "Axiron is applied to both armpits, never the genitals."),
        Q("Which testosterone product requires a REMS program because of pulmonary oil microembolism?", "Testosterone undecanoate (Aveed)", ["AndroGel", "Androderm", "Natesto"], "POME and anaphylaxis risk restrict Aveed."),
        Q("What is the main drawback of IM testosterone cypionate?", "Level swings causing mood, energy or libido changes", ["Daily dosing", "Transfer to children by touch", "Severe nasal irritation"], "Levels peak after the shot and fall before the next.")
      ],
      bank: [Q("Which testosterone product often causes a severe rash?", "Androderm patch", ["Fortesta gel", "Testosterone cypionate", "Natesto"], "Up to a third of men stop the patch because of rash.")] },

    { id: "harms-ci", title: "Harms and contraindications", goal: "Testosterone drives RBCs (erythrocytosis; Hct > 50% = contraindication), grows the prostate (prostate cancer, severe LUTS; nodule or PSA > 4, > 3 high risk → urology), retains sodium (edema, HTN, uncontrolled HF), converts to estrogen (gynecomastia; breast cancer), worsens sleep apnea (severe untreated OSA). Also acne, VTE.",
      pages: [
        { title: "Every harm has a reason", fig: { type: "grid", cols: ["Testosterone does this", "So it causes", "So DON'T give it with"], rows: [["Drives red cells", "Erythrocytosis", "Hct > 50%"], ["Grows the prostate", "BPH, LUTS", "Prostate cancer, severe LUTS"], ["Retains sodium", "Edema, weight gain, HTN", "Uncontrolled heart failure"], ["Converts to estrogen", "Gynecomastia", "Breast cancer"], ["Worsens airway", "Sleep apnea", "Severe untreated OSA"]], hiCol: 2 },
          html: "<p>Learn the mechanism and the list writes itself. Also: <strong>acne</strong>, <strong>VTE</strong>, lipids (total and HDL fall, net neutral), and unclear cardiovascular risk.</p>" },
        { title: "Meet Mr. Patel", fig: { type: "labs", title: "Before starting testosterone", rows: [["Hematocrit", "53%", "hi", "contraindication (> 50%)"], ["PSA", "2.1 ng/mL", "ok", "fine"], ["Post-void residual", "40 mL", "ok", "no severe LUTS"]] },
          html: "<p>Mr. Patel's hematocrit is already above 50%, so testosterone is <strong>contraindicated</strong> for now. That is why you <strong>check hematocrit first</strong>, and in a man with urinary symptoms get a <strong>post-void residual</strong> first.</p>" },
        { title: "Prostate check before starting", fig: { type: "flow", steps: ["Prostate nodule on DRE?", "PSA > 4 ng/mL (or > 3 if high risk)?", "Yes to either → urology BEFORE testosterone"], hi: 2 },
          html: "<p>Testosterone can feed a prostate cancer, so a nodule or a high PSA sends the man to urology first.</p>" }
      ],
      remember: ["Contraindications: prostate cancer, breast cancer, severe LUTS, Hct > 50%, severe untreated OSA, uncontrolled HF.", "Nodule or PSA > 4 (> 3 high risk) → urology first.", "Check Hct and (with LUTS) PVR before starting."],
      check: [
        Q("Which hematocrit is a contraindication to starting testosterone?", "Above 50%", ["Above 30%", "Below 40%", "Below 35%"], "Testosterone drives red cell production, so erythrocytosis gets worse."),
        Q("Why is uncontrolled heart failure a contraindication to testosterone?", "Testosterone retains sodium", ["Testosterone causes bradycardia", "Testosterone blocks beta receptors", "Testosterone lowers hemoglobin"], "Sodium and fluid retention would worsen the failure."),
        Q("A man has a prostate nodule on exam. What comes before testosterone?", "Urology referral", ["Start gel and recheck in a year", "Start hCG instead", "Nothing; nodules don't matter"], "Testosterone can stimulate prostate cancer.")
      ],
      bank: [Q("Why can testosterone cause gynecomastia?", "Aromatase converts it to estradiol", ["It lowers prolactin", "It blocks androgen receptors", "It raises SHBG to zero"], "Peripheral conversion to estrogen grows breast tissue.")] },

    { id: "follow-up", title: "Follow-up on testosterone", goal: "Check testosterone 2-3 months after starting or a dose change, then every 6-12 months (gel: 2 levels before changing dose; patch: any time; IM: midway between shots, aim mid-normal). Hct 3-6 months after starting; PSA + DRE at 3 months and 1 year; BMD every 2 years PRN; LH normalizing in primary.",
      pages: [
        { title: "The follow-up calendar", fig: { type: "ladder", steps: [["2-3 months", "testosterone level; hematocrit (3-6 months); PSA + prostate exam (3 months)", "ok"], ["1 year", "PSA + prostate exam again", "ok"], ["Every 6-12 months", "testosterone level once the dose is stable", "good"], ["Every 2 years", "bone density, as needed", "blue"]] },
          html: "<p>Watch the level, the blood count, the prostate and the bones. In <strong>primary</strong> hypogonadism, <strong>LH coming back to normal</strong> also shows the dose is adequate.</p>" },
        { title: "When to draw the level", fig: { type: "tiles", items: [["🧴", "Gel", "varies a lot: 2 levels before changing the dose"], ["🩹", "Patch", "any time; peak 6-8 h after applying"], ["💉", "Long-acting IM", "midway between shots; aim for mid-normal"]] },
          html: "<p>Timing depends on the product. A level midway between IM shots above mid-normal means the dose is too high.</p>" }
      ],
      remember: ["T level 2-3 months after start/change, then every 6-12 months.", "Hct 3-6 months; PSA + DRE at 3 months and 1 year; BMD every 2 years.", "Gel: 2 levels; patch: any time; IM: midway."],
      check: [
        Q("When is hematocrit rechecked after starting testosterone?", "3-6 months", ["1 week", "5 years", "Never if the first was normal"], "Erythrocytosis develops over months."),
        Q("When should a level be drawn in a man on long-acting IM testosterone?", "Midway between injections", ["Right before the shot only", "One hour after the shot", "Any time; it doesn't matter"], "Midway shows the average level."),
        Q("When are PSA and a prostate exam repeated after starting testosterone?", "At 3 months and 1 year", ["Every week", "Only at 10 years", "Never"], "Testosterone can grow the prostate.")
      ],
      bank: [Q("In primary hypogonadism, what other lab shows the testosterone dose is adequate?", "LH returning to normal", ["Prolactin rising", "TSH falling", "FSH rising further"], "Enough testosterone restores the brake on LH.")] },

    { id: "ed-causes", title: "Why ED happens: causes and clues", goal: "Vascular (CVD, HTN, DM, lipids, smoking; gradual, weak pulses), neurologic (spinal cord, MS, prostatectomy; absent cremasteric reflex), hormonal (low T, prolactin, thyroid), drugs (thiazides, spironolactone, clonidine, methyldopa, SSRIs, ketoconazole, cimetidine), psychogenic (sudden, morning erections still present), local (Peyronie).",
      pages: [
        { title: "Six families", fig: { type: "tiles", items: [["🫀", "Vascular", "CVD, HTN, DM, lipids, smoking"], ["⚡", "Neurologic", "spinal cord injury, MS, stroke, prostatectomy"], ["🧪", "Hormonal", "low T, high prolactin, thyroid"], ["💊", "Drugs", "antihypertensives, SSRIs, others"], ["🧠", "Psychogenic", "anxiety, depression, relationship"], ["🍌", "Local penile", "Peyronie, fibrosis"]], hi: 0 },
          html: "<p>Most ED is organic, psychogenic or a mix. Vascular disease is the big one: the same plaque that hits the coronaries hits the penile arteries.</p>" },
        { title: "Drugs that cause ED", fig: { type: "slide", deck: D, n: 76 },
          html: "<p>The deck names <strong>SSRIs, spironolactone, sympathetic blockers (clonidine, methyldopa), thiazide diuretics, ketoconazole and cimetidine</strong>. Antihypertensives reduce arteriolar flow to the corpora; dopamine antagonists raise prolactin, which lowers testosterone.</p>" },
        { title: "Read the clues", fig: { type: "vs", a: ["Psychogenic", "blue", ["Sudden onset", "Morning / spontaneous erections still present", "Situational"]], b: ["Organic (vascular)", "bad", ["Gradual onset", "Nocturnal erections lost", "Weak pulses, femoral bruits", "Vascular risk factors"]] },
          html: "<p>Morning erections mean the vessels and nerves work, so the cause is likely psychological.</p>" }
      ],
      remember: ["Vascular is the most important family (shares CAD risk factors).", "Drugs: thiazides, spironolactone, clonidine, methyldopa, SSRIs, ketoconazole, cimetidine.", "Sudden + morning erections present = psychogenic; gradual + none = organic."],
      check: [
        Q("A 28-year-old has sudden ED with a new partner but normal morning erections. Most likely cause?", "Psychogenic", ["Vascular", "Neurologic", "Hypogonadism"], "Intact morning erections show working vessels and nerves."),
        Q("Which antihypertensive is listed as a cause of ED?", "Hydrochlorothiazide", ["Amlodipine", "Lisinopril", "Losartan"], "Thiazide diuretics are on the deck's list."),
        Q("A 64-year-old smoker with diabetes has slowly worsening ED and weak femoral pulses. Most likely cause?", "Vascular", ["Psychogenic", "Premature ejaculation", "Peyronie disease"], "Gradual onset with vascular risk factors points to arterial disease.")
      ],
      bank: [Q("How do dopamine antagonists cause ED?", "They raise prolactin, which lowers testosterone", ["They raise nitric oxide", "They block PDE-5", "They dilate penile arteries"], "High prolactin suppresses testicular testosterone production.")] },

    { id: "ed-eval", title: "Evaluating the man with ED", goal: "History incl. erectile reserve (spontaneous/morning erections) and reversible causes; exam: pulses/bruits, penile plaques, hair/gynecomastia/small testes, cremasteric reflex (T11-L2), visual fields; labs: fasting glucose/A1c, CBC, CMP, TSH, lipids, total testosterone. Screen CV risk before ED therapy.",
      pages: [
        { title: "The exam, piece by piece", fig: { type: "body", pins: [["eyes", "visual fields", "blue"], ["heart", "CV risk", "bad"], ["groinR", "femoral pulses, bruits", "bad"], ["genitals", "plaques, testes, reflex", "bad"], ["skin", "hair, gynecomastia", "blue"]] },
          html: "<p>Weak pulses or bruits suggest vascular ED. Plaques suggest Peyronie. Hair loss, gynecomastia or small testes suggest hypogonadism. The <strong>cremasteric reflex</strong> tests the thoracolumbar erection center (<strong>T11-L2</strong>): stroke the inner thigh, and the testis on that side should rise.</p>" },
        { title: "Labs for every man with ED", fig: { type: "labs", title: "Mr. Ortiz's ED panel", rows: [["Fasting glucose / A1c", "8.4%", "hi", "diabetes"], ["Lipid panel", "LDL 162", "hi", "cardiac risk"], ["Total testosterone (8 AM)", "410 ng/dL", "ok", "gonadal function"], ["TSH", "normal", "ok", ""], ["CBC, CMP", "normal", "ok", "kidney + liver"]] },
          html: "<p>The panel looks for diabetes, kidney and liver disease, thyroid disease, cardiac risk and low testosterone.</p>" },
        { title: "Screen the heart before treating", fig: { type: "ladder", steps: [["High risk", "cardiology evaluation BEFORE ED therapy", "bad"], ["Intermediate risk", "exercise stress test before ED therapy", "ok"], ["Low risk", "treat ED", "good"]], hi: 0 },
          html: "<p>ED shares risk factors with coronary disease and predicts later cardiac events. A man with no obvious cause of ED and no cardiac symptoms is risk-stratified before therapy.</p>" }
      ],
      remember: ["Erectile reserve: morning erections present → psychogenic likely.", "Exam: pulses/bruits, plaques, hypogonadal signs, cremasteric reflex (T11-L2), visual fields.", "Labs: glucose/A1c, CBC, CMP, TSH, lipids, testosterone. Risk-stratify the heart."],
      check: [
        Q("Which spinal level does the cremasteric reflex test?", "T11-L2", ["C5-C6", "S2-S4 only", "L4-L5"], "It reflects the thoracolumbar erection center."),
        Q("Which lab is part of every ED workup?", "Total testosterone", ["Serum amylase", "Blood culture", "Serum lipase"], "It checks gonadal function."),
        Q("An intermediate-risk man with ED and no cardiac symptoms wants treatment. What first?", "Exercise stress test", ["Start nitrates", "Penile prosthesis", "Nothing; ED is unrelated to the heart"], "Intermediate risk gets a stress test before ED therapy.")
      ],
      bank: [Q("Why check visual fields in a man with ED?", "A pituitary tumor can cause hypogonadism and field defects", ["PDE-5 inhibitors need normal vision", "Glaucoma causes ED", "To check for diabetic retinopathy only"], "Visual field defects point to a pituitary mass.")] },

    { id: "pde5", title: "The four PDE-5 inhibitors", goal: "MOA: block PDE-5 so cGMP stays high (needs sexual stimulation). Sildenafil (Viagra) ~4 h, food slows it, PDE-6 → blue vision; tadalafil (Cialis) 24-36 h, daily option, PDE-11 → myalgia; vardenafil (Levitra, Staxyn); avanafil (Stendra) fastest. All about equal. Side effects: headache, flushing, BP drop. Education: stimulation, try 5-8 doses, avoid excess alcohol.",
      pages: [
        { title: "How they work", fig: { type: "slide", deck: D, n: 94 },
          html: "<p>PDE-5 inhibitors block the enzyme that <strong>breaks down cGMP</strong>, so cGMP stays high and the erection lasts. They don't create NO, so <strong>sexual stimulation is still required</strong>.</p>" },
        { title: "Know the four", fig: { type: "grid", cols: ["Generic (brand)", "Stand-out fact"], rows: [["Sildenafil (Viagra)", "about 4 h; food slows it; PDE-6 → blurred/blue vision"], ["Tadalafil (Cialis)", "24-36 h; low-dose daily option; PDE-11 → myalgia"], ["Vardenafil (Levitra; Staxyn dissolving tablet)", "4-5 h"], ["Avanafil (Stendra)", "fastest onset"]], hiCol: 1 },
          html: "<p>All four are about <strong>equally effective</strong>.</p>" + mn("Sildenafil: \"See blue.\" Cialis: \"Continuous\" (lasts 36 h).") },
        { title: "Side effects and teaching", fig: { type: "vs", a: ["Side effects", "bad", ["Headache, flushing (vasodilation)", "BP falls about 8-10 mmHg", "Blue / blurred vision (PDE-6, sildenafil)", "Myalgia (PDE-11, tadalafil)"]], b: ["Teach the patient", "good", ["Sexual stimulation is needed", "Try 5-8 doses before calling it a failure", "Avoid excess alcohol", "Treat DM, HTN, lipids"]] },
          html: "<p>They are very well tolerated, so few men stop them for side effects.</p>" }
      ],
      remember: ["Block PDE-5 → cGMP stays high; needs stimulation.", "Sildenafil: food slows, blue vision. Tadalafil: 24-36 h, daily option, myalgia.", "Teach: stimulation, 5-8 tries, limit alcohol."],
      check: [
        Q("What is the generic name of Cialis?", "Tadalafil", ["Sildenafil", "Vardenafil", "Avanafil"], "Cialis is tadalafil, the long-acting one."),
        Q("Which PDE-5 inhibitor most often causes blue-tinged vision?", "Sildenafil (Viagra)", ["Tadalafil (Cialis)", "Avanafil (Stendra)", "Vardenafil (Levitra)"], "Sildenafil inhibits retinal PDE-6 the most."),
        Q("A man says Viagra 'didn't work' after one try with no foreplay. What do you teach?", "Stimulation is needed; try 5-8 doses before calling it a failure", ["Switch straight to a prosthesis", "Double the dose with nitrates", "It never works in men over 50"], "PDE-5 inhibitors amplify a stimulus; they don't create one.")
      ],
      bank: [Q("Which PDE-5 inhibitor lasts 24-36 hours?", "Tadalafil (Cialis)", ["Sildenafil (Viagra)", "Avanafil (Stendra)", "Vardenafil (Staxyn)"], "Tadalafil's long half-life gives the longest window.")] },

    { id: "second-line", title: "When pills fail: VED, alprostadil, surgery", goal: "VED: vacuum pulls blood in, band traps it (best in stable relationships; band pain; caution sickle cell, anticoagulants). Alprostadil (PGE1 → cAMP, works without NO): intracavernosal Caverject/Edex = most effective drug (pain, fibrosis, priapism); intraurethral MUSE less effective. Prosthesis: most invasive, highest satisfaction, infection worst.",
      pages: [
        { title: "Vacuum erection device", fig: { type: "slide", deck: D, n: 102 },
          html: "<p>A pump makes negative pressure that <strong>draws blood into the corpora</strong>, and a <strong>constriction band</strong> keeps it there. Works in minutes. It works best for men in <strong>stable relationships</strong>; the band can cause pain and a blue penis. Use caution with <strong>sickle cell disease</strong> or <strong>anticoagulants</strong>.</p>" },
        { title: "Alprostadil skips the NO step", fig: { type: "erect", hi: ["alprost", "camp"] },
          html: "<p><strong>Alprostadil</strong> is prostaglandin E1: it raises <strong>cAMP</strong> directly. It <strong>doesn't need nitric oxide</strong>, so it can work when the NO pathway is damaged, as in <strong>diabetes</strong> or after <strong>radical prostatectomy</strong>.</p>" },
        { title: "Two ways to give it", fig: { type: "vs", a: ["Intracavernosal (Caverject, Edex)", "good", ["Most effective drug for ED", "Not first line: it's an injection", "Pain, plaques/fibrosis, hematoma, priapism", "Many stop within a year"]], b: ["Intraurethral pellet (MUSE)", "ok", ["Much less effective", "Urethral pain", "Urethral stricture, trouble voiding"]] },
          html: "<p>The injection works best of any drug but most men would rather take a pill.</p>" },
        { title: "Last step: the prosthesis", fig: { type: "slide", deck: D, n: 111 },
          html: "<p>A <strong>penile prosthesis</strong> is the most invasive option, for men who don't respond to pills or injections, and has the <strong>highest satisfaction</strong> of all ED treatments. Its most serious complication is <strong>infection</strong> (more common with diabetes, spinal cord injury or a prior implant). Types: <strong>malleable</strong> or <strong>inflatable</strong>.</p>" }
      ],
      remember: ["VED: vacuum + band; caution sickle cell, anticoagulants.", "Alprostadil = PGE1 → cAMP, no NO needed. Caverject/Edex injection = most effective drug; MUSE less.", "Prosthesis: most invasive, highest satisfaction, infection worst."],
      check: [
        Q("Why can alprostadil work after a radical prostatectomy when PDE-5 inhibitors don't?", "It raises cAMP without needing nitric oxide", ["It is a stronger PDE-5 inhibitor", "It replaces testosterone", "It blocks nitrates"], "Alprostadil acts past the damaged NO pathway."),
        Q("Which ED drug therapy is the most effective?", "Intracavernosal alprostadil (Caverject)", ["Intraurethral alprostadil (MUSE)", "Sildenafil (Viagra)", "Testosterone gel"], "Injection alprostadil works best but isn't first line because it is an injection."),
        Q("Which patient needs caution with a vacuum erection device?", "A man on warfarin", ["A man with seasonal allergies", "A man with myopia", "A man on a statin"], "Anticoagulants and sickle cell disease are the deck's precautions.")
      ],
      bank: [Q("What is the most serious complication of a penile prosthesis?", "Infection", ["Cyanopsia", "Hyperkalemia", "Nasal bleeding"], "Infection is the most serious complication and is higher in diabetes.")] }
  ] };

  /* =============================== TIER 3 · THE WEEDS =============================== */
  T.units["t3|mens-health-pharm"] = { chunks: [
    { id: "tubules", title: "When only the tubules are damaged", goal: "Low sperm count + high FSH but normal testosterone and LH = seminiferous tubule damage with healthy Leydig cells. Semen analysis: count + motility; severely low count in either type; mildly low count with bad motility → primary or sperm-function problem.",
      pages: [
        { title: "Half a primary", fig: { type: "axis", brk: "tubule" },
          html: "<p>Some men with primary hypogonadism have a <strong>low sperm count and high FSH</strong>, but <strong>normal testosterone and LH</strong>. Only the <strong>seminiferous tubules</strong> are damaged; the <strong>Leydig cells</strong> still work.</p>" + std("Inhibin from the tubules normally restrains FSH, which is why FSH rises alone.") },
        { title: "Semen analysis", fig: { type: "vs", a: ["Severely low count", "mid", ["Primary OR secondary", "Doesn't sort the type"]], b: ["Mildly low count + poor motility", "bad", ["Points to PRIMARY", "or a sperm-function problem"]] },
          html: "<p>Semen analysis is mainly for men evaluated for <strong>infertility</strong>: sperm number and motility.</p>" }
      ],
      remember: ["Low sperm + high FSH + normal T + normal LH = tubule damage only.", "Severely low count: either type.", "Mildly low count with bad motility: primary or sperm function."],
      check: [
        Q("Low sperm count, high FSH, normal testosterone and normal LH. What is damaged?", "The seminiferous tubules only", ["The Leydig cells only", "The pituitary", "The hypothalamus"], "Leydig cells (LH, testosterone) are fine; the tubules (FSH, sperm) are not."),
        Q("Who mainly needs a semen analysis?", "Men being evaluated for infertility", ["Every man with ED", "Every man over 60", "Men with kidney stones"], "It measures count and motility for fertility."),
        Q("A mildly low sperm count with very poor motility points toward:", "Primary hypogonadism or a sperm-function problem", ["Secondary hypogonadism", "Normal fertility", "Retrograde ejaculation only"], "The deck says this pattern is much more likely primary.")
      ],
      bank: [Q("Why can a man with tubule damage have normal testosterone?", "His Leydig cells still respond to LH", ["Testosterone comes from the tubules", "The adrenal makes all testosterone", "FSH makes testosterone"], "Testosterone comes from Leydig cells, which are spared.")] },

    { id: "pituitary", title: "The secondary workup in detail", goal: "Acquired secondary → 8 AM cortisol, prolactin, thyroxine/free T4. MRI always if other pituitary hormones are abnormal, visual field defect or neuro signs; otherwise a mass is more likely the younger and healthier the man and the lower the testosterone.",
      pages: [
        { title: "Check the rest of the pituitary", fig: { type: "labs", title: "Mr. Kim, 38: secondary hypogonadism", rows: [["Prolactin", "high", "hi", "possible prolactinoma"], ["Free T4", "low", "lo", "another axis down"], ["8 AM cortisol", "normal", "ok", ""], ["Visual fields", "bitemporal loss", "crit", "→ MRI"]] },
          html: "<p>Acquired secondary hypogonadism gets <strong>8 AM cortisol, prolactin and thyroxine (or free T4)</strong>, because a pituitary problem rarely hits just one hormone.</p>" },
        { title: "When MRI is a must", fig: { type: "tiles", items: [["🧪", "Other pituitary hormones abnormal", "always MRI"], ["👁️", "Visual field defect", "always MRI"], ["⚡", "Other neuro findings", "always MRI"], ["📉", "Young, healthy, very low T", "mass more likely"]], hi: [0, 1, 2] },
          html: "<p>Without other clues, a mass on MRI is more likely the <strong>younger and healthier</strong> the man and the <strong>lower</strong> his testosterone.</p>" }
      ],
      remember: ["Secondary: prolactin, T4/free T4, 8 AM cortisol.", "MRI always with other hormone deficits, field defects or neuro signs.", "Mass more likely: younger, healthier, lower T."],
      check: [
        Q("Which tests are added for acquired secondary hypogonadism?", "Prolactin, thyroxine and 8 AM cortisol", ["Karyotype and semen culture", "PSA and urinalysis", "Lipase and amylase"], "The pituitary often loses more than one hormone."),
        Q("Which finding always calls for a pituitary MRI?", "A visual field defect", ["Mild fatigue alone", "A normal LH with normal testosterone", "A small varicocele"], "Field defects suggest a mass pressing on the optic chiasm."),
        Q("A mass on MRI is more likely in which man with secondary hypogonadism?", "A young, healthy man with very low testosterone", ["An older man with a mildly low level and obesity", "A man with high LH", "A man with Klinefelter syndrome"], "The deck says younger, healthier and lower T raise the odds.")
      ],
      bank: [Q("Why is the karyotype NOT the next test in secondary hypogonadism?", "Klinefelter causes primary, not secondary, hypogonadism", ["Karyotypes are never used in men", "It is the next test", "It only works in women"], "A karyotype is for primary hypogonadism without a known acquired cause.")] },

    { id: "t-acts", title: "Testosterone acts as three hormones", goal: "Testosterone binds the androgen receptor; 5α-reductase turns it into DHT (binds more tightly); aromatase turns it into estradiol. Fat-free mass, prostate volume, RBCs, energy and sexual function improve in 3-6 months; full bone effect takes 24 months.",
      pages: [
        { title: "One molecule, three messages", fig: { type: "slide", deck: D, n: 40 },
          html: "<p>Testosterone works (1) <strong>directly</strong> on the androgen receptor, (2) as <strong>DHT</strong> after <strong>5α-reductase</strong> in tissues that have it (DHT binds the receptor more avidly), and (3) as <strong>estradiol</strong> after <strong>aromatase</strong>.</p>" },
        { title: "How fast treatment works", fig: { type: "bars", items: [["Energy, sexual function", 15, "3-6 months", "good"], ["Fat-free mass, prostate, RBCs", 20, "3-6 months", "ok"], ["Bone mineral density", 100, "24 months", "blue"]], note: "Mood and cognition benefits have not been shown convincingly." },
          html: "<p>Most effects come in the first 3-6 months, which is also why hematocrit and PSA are checked early. Bone takes about two years.</p>" }
      ],
      remember: ["Testosterone: direct, → DHT (5α-reductase), → estradiol (aromatase).", "3-6 months: mass, prostate, RBCs, energy, sex.", "Bone: 24 months."],
      check: [
        Q("Which enzyme converts testosterone to DHT?", "5α-reductase", ["Aromatase", "PDE-5", "Adenylyl cyclase"], "5α-reductase makes DHT, which binds the receptor more tightly."),
        Q("How long until testosterone's full effect on bone density?", "About 24 months", ["1 week", "1 month", "It never helps bone"], "Bone changes slowly."),
        Q("Which benefit of testosterone therapy has NOT been shown convincingly?", "Better mood and cognition", ["More fat-free mass", "Higher libido", "Higher bone density"], "The deck says mood and cognition effects are unproven.")
      ],
      bank: [Q("Which enzyme turns testosterone into estradiol?", "Aromatase", ["5α-reductase", "Guanylate cyclase", "PDE-6"], "Aromatase is why testosterone can cause gynecomastia.")] },

    { id: "other-forms", title: "Less common forms and special cases", goal: "Natesto nasal gel (no transfer risk; frequent dosing; nasal irritation), Testopel pellets (trocar; extrusion, infection, fibrosis; not routine), Striant buccal (gone in the US). Delayed puberty → pediatric endocrinology, IM testosterone esters. Ideal product mimics the circadian rhythm with minimal side effects; injectables more often covered, gels still first line.",
      pages: [
        { title: "Nasal, pellet, buccal", fig: { type: "grid", cols: ["Product", "Plus", "Minus"], rows: [["Natesto (nasal testosterone gel)", "minimal transfer to partner or child", "dosed several times a day; rhinorrhea, nosebleed, sinusitis"], ["Testopel (subcutaneous pellets)", "lasts months", "needs a procedure; extrusion, infection, fibrosis; not routine"], ["Striant (buccal tablet)", "", "gum irritation, bitter taste; no longer sold in the US"]], hiCol: 2 },
          html: "<p>None of these are first line. Natesto is the pick when gel transfer is a real worry, but not for someone with chronic nasal problems.</p>" },
        { title: "The ideal product", fig: { type: "tiles", items: [["🌅", "Mimics the circadian rhythm", "peak early morning"], ["🙂", "Minimal side effects", ""], ["🎯", "Normal range", "no benefit above it"], ["💲", "Affordable", "injectables more often covered"]] },
          html: "<p>Insurance covers injectables more often than gels and patches, but <strong>gels are still first line</strong>.</p>" },
        { title: "The boy with delayed puberty", fig: { type: "patient", icon: "🧒", name: "Sam, 14", line: "No signs of puberty yet; shorter than classmates; parents worried.", chips: [["Puberty", "not started", "bad"], ["Likely", "CDGP", "ok"]] },
          html: "<p>Refer to <strong>pediatric endocrinology</strong> (or get your supervising physician if you're in peds). The most reliable treatment is <strong>IM testosterone esters</strong> (enanthate or cypionate).</p>" }
      ],
      remember: ["Natesto: no transfer, frequent dosing, nose side effects.", "Testopel: procedure, extrusion, infection; not routine. Striant: gone.", "Delayed puberty → peds endo; IM testosterone esters."],
      check: [
        Q("Which testosterone product has minimal risk of transfer to a partner or child?", "Natesto nasal gel", ["AndroGel", "Testim", "Fortesta"], "It goes in the nose, not on the skin."),
        Q("A 15-year-old has delayed puberty in a family practice. What is the best step?", "Refer to pediatric endocrinology", ["Start Aveed in clinic", "Start AndroGel and recheck in a year", "Order a penile duplex"], "The deck recommends referral."),
        Q("Which product is no longer available in the US?", "Striant buccal tablet", ["AndroGel", "Androderm", "Testosterone cypionate"], "Striant was discontinued.")
      ],
      bank: [Q("Why are Testopel pellets not routinely recommended?", "They need a procedure and have less study data", ["They cause blue vision", "They are oral and hepatotoxic", "They only last a day"], "Implanting pellets is surgical, with extrusion and infection risks.")] },

    { id: "ed-tests", title: "Special ED tests and retrograde ejaculation", goal: "NPT testing separates psychogenic (normal) from organic (impaired); hypogonadal may show erections without enough rigidity. Duplex Doppler (artificial erection; peak systolic and end diastolic velocity) finds arterial insufficiency or venous leak; also for trauma, priapism, Peyronie, PDE-5 failure. Retrograde ejaculation: low volume, sperm in post-ejaculate urine.",
      pages: [
        { title: "NPT: what happens at night", fig: { type: "grid", cols: ["Cause", "NPT result"], rows: [["Psychogenic", "normal nocturnal erections"], ["Organic (vascular, neurologic)", "impaired"], ["Hypogonadal", "erections may occur but lack rigidity"]], hiCol: 1 },
          html: "<p>Nocturnal erections happen 3-4 times a night, <strong>only in REM sleep</strong>, even when anxiety blocks erections during sex. A home <strong>nocturnal penile tumescence (NPT)</strong> device counts and measures them. Use it when the history can't tell psychogenic from organic.</p>" },
        { title: "Duplex Doppler", fig: { type: "vs", a: ["Low peak systolic velocity", "bad", ["Arterial insufficiency", "not enough inflow"]], b: ["High end diastolic velocity", "ok", ["Venous leak", "blood escapes"]] },
          html: "<p>An artificial erection is induced and blood velocities are measured. It is also used for penile trauma, priapism, Peyronie disease, or no response to PDE-5s. Refer for it; it is technically hard.</p>" + std("Which velocity points to which problem is standard teaching.") },
        { title: "Where did the semen go?", fig: { type: "flow", steps: ["Low semen volume, no sperm", "FSH, LH, T normal", "Sperm in post-ejaculate urine?", "Yes → retrograde ejaculation; No → obstruction or impaired spermatogenesis"], hi: 3 },
          html: "<p>Retrograde ejaculation often shows up in an infertility workup.</p>" }
      ],
      remember: ["NPT: normal = psychogenic, impaired = organic.", "Duplex Doppler: arterial insufficiency vs venous leak.", "Sperm in post-ejaculate urine = retrograde ejaculation."],
      check: [
        Q("A man with ED has a normal NPT study. What does that suggest?", "Psychogenic ED", ["Vascular ED", "Neurologic ED", "Venous leak"], "Normal nighttime erections mean the hardware works."),
        Q("Which test finds arterial insufficiency or venous leak?", "Penile duplex Doppler ultrasound", ["NPT testing", "Semen analysis", "Karyotype"], "Doppler measures blood velocity during an induced erection."),
        Q("Low semen volume, no sperm, normal hormones, and sperm in the post-ejaculate urine. Diagnosis?", "Retrograde ejaculation", ["Obstructive azoospermia", "Primary hypogonadism", "Premature ejaculation"], "Sperm went backward into the bladder.")
      ],
      bank: [Q("During which sleep stage do nocturnal erections occur?", "REM sleep only", ["Stage 1 only", "Deep slow-wave sleep only", "While awake"], "That is why NPT testing works overnight.")] },

    { id: "devices", title: "Prosthesis types, revascularization, alprostadil details", goal: "Malleable (two bendable rods; rarely breaks; always semi-erect; < 10%); inflatable 2-piece (cylinders + scrotal pump; fuller at rest; OK after pelvic/inguinal surgery) or 3-piece (adds abdominal reservoir; can auto-inflate). Revascularization only for young, nonsmoking, healthy men with recent focal arterial block. Intracavernosal injection: lateral shaft, proximal third, alternate sites, pressure 5 minutes; intraurethral: void first.",
      pages: [
        { title: "Malleable vs inflatable", fig: { type: "slide", deck: D, n: 113 },
          html: "<p><strong>Malleable</strong>: two bendable rods; rarely breaks, but the penis is <strong>always semi-erect</strong>, and the natural erectile mechanism is destroyed. <strong>Inflatable 2-piece</strong>: cylinders plus a scrotal pump; simpler, allowed after pelvic or inguinal surgery. <strong>3-piece</strong>: adds a reservoir under the abdominal fascia; pressing on it can cause <strong>auto-inflation</strong>.</p>" },
        { title: "Revascularization: rarely", fig: { type: "patient", icon: "🧑", name: "Ideal candidate", line: "Young, nonsmoker, otherwise healthy, recent ED from ONE focal arterial block.", chips: [["Age", "young", "good"], ["Smoker", "no", "good"], ["Block", "focal", "good"]] },
          html: "<p>Only a small group qualifies, so it is usually avoided. The common technique joins the <strong>inferior epigastric artery</strong> to the <strong>dorsal penile artery</strong>. Venous surgery is not done.</p>" },
        { title: "Giving alprostadil", fig: { type: "slide", deck: D, n: 107 },
          html: "<p><strong>Injection</strong>: aseptic, at a right angle into a <strong>lateral</strong> surface of the <strong>proximal third</strong> of the shaft, alternate sides, then press for <strong>5 minutes</strong>. <strong>Urethral</strong> (MUSE): <strong>empty the bladder first</strong>, then insert the applicator.</p>" }
      ],
      remember: ["Malleable: reliable, always semi-erect. Inflatable 2-piece: simpler. 3-piece: reservoir, auto-inflation.", "Revascularization: young, nonsmoking, healthy, focal block only.", "Inject lateral proximal third, alternate sides, press 5 min; void before MUSE."],
      check: [
        Q("What is the main disadvantage of a malleable prosthesis?", "The penis stays semi-erect all the time", ["It breaks often", "It needs an abdominal reservoir", "It auto-inflates"], "Rods can't deflate."),
        Q("Which prosthesis can auto-inflate when the abdomen is pressed?", "Three-piece inflatable", ["Malleable rods", "Two-piece inflatable", "Vacuum device"], "Its reservoir sits under the abdominal fascia."),
        Q("Where is intracavernosal alprostadil injected?", "A lateral surface of the proximal third of the shaft", ["The glans", "The dorsal midline vein", "The scrotum"], "Lateral injection avoids the dorsal vessels and nerves and the urethra.")
      ],
      bank: [Q("Who is a candidate for penile revascularization?", "A young nonsmoker with recent ED from a focal arterial block", ["Any diabetic over 60", "A man with venous leak", "Anyone who fails sildenafil"], "Success is reasonable only in that narrow group.")] },

    { id: "ed-cv", title: "ED as a warning sign for the heart", goal: "ED and CAD share risk factors (high LDL, low HDL, HTN, family history, DM, smoking, obesity, age > 45); men with ED are at higher risk of cardiac events, so screen before therapy: high risk → cardiology, intermediate → exercise stress test. Lifestyle: weight loss, exercise, CPAP, stop smoking.",
      pages: [
        { title: "Same plaque, smaller pipe", fig: { type: "flow", steps: ["Shared risk factors", "Atherosclerosis", "Small penile arteries narrow first", "ED", "Later: coronary events"], hi: 3 },
          html: "<p>Men who present with ED are at <strong>higher risk of later cardiovascular events</strong>.</p>" + std("Penile arteries are smaller than coronaries, so the same plaque causes symptoms there earlier.") },
        { title: "CAD risk factors to tally", fig: { type: "tiles", items: [["🧈", "High LDL, low HDL", ""], ["🩺", "Hypertension", ""], ["👪", "Family history", ""], ["🍬", "Diabetes", ""], ["🚬", "Smoking", ""], ["⚖️", "Obesity", ""], ["🎂", "Man over 45", ""]] },
          html: "<p>Count them, risk-stratify, and screen before starting ED therapy.</p>" },
        { title: "Lifestyle helps both", fig: { type: "tiles", items: [["🏃", "Weight loss, exercise", "gastric bypass in the right patient"], ["😴", "CPAP for OSA", ""], ["🚭", "Stop smoking", ""], ["❤️", "Treat CV disease", ""]] },
          html: "<p>Exercise, regular sexual activity and a healthy weight lower ED risk.</p>" }
      ],
      remember: ["ED predicts later cardiac events.", "High risk → cardiology first; intermediate → stress test.", "Lifestyle: weight, exercise, CPAP, no smoking."],
      check: [
        Q("Why screen a man with ED for heart disease?", "ED shares risk factors with CAD and predicts cardiac events", ["PDE-5 inhibitors cause MI in everyone", "ED is caused by arrhythmias", "Testosterone is made in the heart"], "Penile and coronary vessels share the same disease."),
        Q("A high-risk man with ED wants sildenafil. What first?", "Cardiology evaluation", ["Start sildenafil today", "Exercise stress test is never needed", "Penile prosthesis"], "High-risk men see cardiology before ED therapy."),
        Q("Which lifestyle change is listed for ED in a man with sleep apnea?", "CPAP", ["High-dose caffeine", "Bed rest", "Stopping all exercise"], "Treating OSA helps erectile function.")
      ],
      bank: [Q("Which factor lowers the risk of ED?", "Regular exercise", ["Smoking", "Sedentary TV watching", "Obesity"], "Exercise, regular sexual activity and healthy weight lower risk.")] }
  ] };
}());
