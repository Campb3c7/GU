/* Brain maps: Men's Health & Pharmacology (Palmer), 115 slides, 13 LOs. Facts are from the deck; anything else is marked
   "(standard teaching)". No dosages (the LOs say no dosages). Every drug named by brand AND generic.
   Map ids and box positions are progress keys: add boxes at the END of a kids list. */
(function () {
  "use strict";
  var N = BrainMaps.N;

  BrainMaps.lecture("gu-nephrology", {
    id: "mens-health-pharm",
    title: "Men's Health & Pharmacology",
    short: "Men's Health",
    by: "Palmer",
    slides: 115,
    maps: [

      /* ------------------------------------------------------------ whole lecture */
      {
        id: "big", title: "The whole lecture on one page", icon: "🧠", lo: ["All LOs"], layout: "tree",
        ask: "How do low testosterone and erectile dysfunction connect, and where does each drug act?",
        tree: N("Men's health in one story", { i: "♂️", d: "Two halves: the testis that fails (hypogonadism) and the erection that fails (sexual dysfunction). They meet because low testosterone lowers libido and can cause ED. Boxes with ↗ open their own map." }, [
          N("Hypogonadism", { i: "🧪", a: "half 1", col: "blue", go: "axis", d: "Less sperm and/or less testosterone, because the testis fails (primary) or its signal from the brain fails (secondary).", s: "3-6" }, [
            N("Where is the break?", { a: "first ask", go: "axis", k: "key", d: "LH/FSH tell you: high = testis is the problem; low or normal = brain is the problem.", s: "5, 32" }, [
              N("How it shows up", { a: "then", go: "presentation", d: "Depends on age at onset: before puberty = puberty never happens; after = libido and energy drop first.", s: "12-22" }, [
                N("Work it up", { a: "confirm with", go: "workup", l: ["8-10 AM total T × 2", "LH + FSH", "karyotype or pituitary tests"], s: "23-36" }, [
                  N("Treat it", { a: "then", go: "trt", l: ["testosterone gels 1st line", "hCG if fertility wanted"], s: "37-58" }, [
                    N("Watch for harm", { a: "and", go: "trt-safety", k: "bad", l: ["Hct", "PSA", "contraindications"], s: "59-62" })
                  ])
                ])
              ])
            ])
          ]),
          N("Male sexual dysfunction", { i: "💞", a: "half 2", col: "red", d: "Decreased libido, ED, and ejaculatory disorders.", s: "64-72" }, [
            N("How an erection works", { a: "start with", go: "erection", d: "Nerves → NO → cGMP → smooth muscle relaxes → blood fills the corpora and veins are squeezed shut.", s: "65-69" }, [
              N("Why it fails: ED causes", { a: "so ED comes from", go: "ed-causes", l: ["vascular", "neurologic", "hormonal", "drugs", "psychogenic", "local penile"], s: "73-77" }, [
                N("Find the cause", { a: "evaluate", go: "ed-workup", l: ["erectile reserve", "pulses", "labs", "CVD screen"], s: "78-88" }, [
                  N("Treatment ladder", { a: "then climb the", go: "ed-tx", l: ["PDE-5 inhibitors", "VED / alprostadil", "prosthesis"], s: "91-114" })
                ])
              ])
            ]),
            N("Libido + ejaculation", { a: "also", go: "libido", d: "Often caused by medications; PE treated with SSRIs, topical anesthetics, therapy.", s: "70-72, 89-90" })
          ]),
          N("The bridge", { i: "🌉", a: "they meet:", k: "key", d: "Low testosterone causes low libido and contributes to ED, so total testosterone is part of every ED workup, and treating low T is a step in the ED plan when there is no contraindication.", s: "12, 83, 91" })
        ])
      },

      /* ------------------------------------------------------------ LO 1 axis */
      {
        id: "axis", title: "The axis: primary vs secondary hypogonadism", icon: "🔁", lo: ["LO 1", "LO 4"], layout: "tree",
        ask: "Testosterone is low. Why does LH go UP in primary but stay low/normal in secondary?",
        tree: [
          N("Hypothalamus → GnRH", { i: "🧠", d: "GnRH tells the pituitary gonadotrophs to release LH and FSH.", s: "4" }, [
            N("Pituitary → LH + FSH", { a: "stimulates", s: "4" }, [
              N("Testis: two jobs", { a: "act on the", vs: true, d: "Hypogonadism = a drop in one or both jobs.", s: "3-4" }, [
                N("LH → Leydig cells → testosterone", { col: "blue", s: "4" }),
                N("FSH → seminiferous tubules → sperm", { col: "teal", d: "FSH with high intratesticular testosterone drives spermatogenesis (standard teaching).", s: "4" })
              ])
            ])
          ]),
          N("Testosterone feeds back: 'enough, slow down'", { i: "↩️", col: "gold", k: "key", d: "Normally testosterone (and inhibin from the tubules) tells the hypothalamus and pituitary to ease off LH and FSH (standard teaching). That feedback is the key to reading the labs.", s: "4, 6" }, [
            N("Break at the testis (PRIMARY)", { a: "if the", col: "red", d: "Testis can't respond → testosterone and/or sperm low → no brake on the brain.", s: "4-6" }, [
              N("LH + FSH HIGH", { k: "bad", a: "so the brain shouts:", d: "Hypergonadotropic hypogonadism. Gynecomastia is more likely in primary.", s: "5-6, 17, 32" })
            ]),
            N("Break at hypothalamus / stalk / pituitary (SECONDARY)", { a: "if the", col: "violet", d: "GnRH or LH/FSH is missing → the testis is never told to work.", s: "4-6" }, [
              N("LH + FSH LOW or inappropriately NORMAL", { k: "bad", a: "so the signal is", d: "Hypogonadotropic hypogonadism. 'Normal' LH with low T is still abnormal: it should be high.", s: "5-6, 32" })
            ]),
            N("Tubules only damaged", { a: "special pattern", col: "teal", d: "Low sperm count + high FSH, but normal testosterone and LH.", s: "31" }, [
              N("Seminiferous tubule damage with healthy Leydig cells", { k: "key", s: "31" })
            ])
          ])
        ]
      },

      /* ------------------------------------------------------------ LO 2-3 causes */
      {
        id: "causes", title: "Causes of primary and secondary hypogonadism", icon: "🧬", lo: ["LO 2", "LO 3"], layout: "spine",
        ask: "Which causes hit the testis, which hit the brain, and which is the most common congenital cause of each?",
        center: "What broke the axis?", centerI: "🧬", centerS: "7-10",
        centerD: "Sort every cause by WHERE it hits: the testis (primary) or the hypothalamus/pituitary (secondary), then congenital vs acquired.",
        branches: [
          N("Primary: congenital", { i: "🧬", col: "red", rail: true, s: "7-8" }, [
            N("Klinefelter syndrome (47,XXY)", { k: "key", d: "The classic congenital primary cause; karyotype confirms it.", s: "7, 35" }),
            N("Other chromosomal abnormalities", { s: "7" }),
            N("FSH / LH receptor gene mutations", { s: "7" }),
            N("Cryptorchidism", { s: "7" }),
            N("Varicocele", { s: "7" }),
            N("Disorders of androgen synthesis, myotonic dystrophy", { s: "8" })
          ]),
          N("Primary: acquired", { i: "💥", col: "orange", rail: true, s: "7" }, [
            N("Infection: mumps orchitis, HIV", { s: "7" }),
            N("Radiation, chemo, drugs (glucocorticoids, ketoconazole)", { s: "7" }),
            N("Trauma, torsion, orchiectomy", { s: "7" }),
            N("Autoimmune damage, toxins", { s: "7" }),
            N("Chronic disease: cirrhosis, CKD, HIV", { s: "7" })
          ]),
          N("Secondary: congenital (rare)", { i: "🧠", col: "violet", rail: true, s: "9-10" }, [
            N("Constitutional delay of growth and puberty", { k: "key", d: "The MOST COMMON congenital cause of secondary hypogonadism.", s: "9" }),
            N("Isolated GnRH deficiency (diagnosis of exclusion)", { d: "Includes Kallmann syndrome (GnRH deficiency with anosmia).", s: "9-10" }),
            N("Prader-Willi, Laurence-Moon-Biedl", { s: "10" })
          ]),
          N("Secondary: acquired", { i: "🧩", col: "blue", rail: true, s: "10" }, [
            N("Tumors: pituitary adenoma, craniopharyngioma, metastases", { s: "10, 23" }),
            N("'Functional': illness, malnutrition, obesity/DM, hypothyroid, high prolactin, Cushing, anorexia", { d: "Acute illness causes a TRANSIENT secondary pattern, so don't test during it.", s: "10, 33" }),
            N("Drugs: opioids, anabolic steroids, glucocorticoids, marijuana", { s: "10, 23" }),
            N("Infiltrative: hemochromatosis, granulomas", { d: "Why iron and transferrin are in the secondary workup.", s: "10, 33" }),
            N("Head trauma, pituitary apoplexy", { s: "10" })
          ]),
          N("Risk factors for low T", { i: "⚠️", col: "gray", l: ["obesity, T2DM", "testosterone-affecting meds", "stress", "undescended testes", "testis/pituitary trauma, infection, radiation, tumor, chemo", "chronic inflammatory disease"], s: "11" })
        ]
      },

      /* ------------------------------------------------------------ presentation */
      {
        id: "presentation", title: "How low testosterone shows up: before vs after puberty", icon: "📅", lo: ["LO 1"], layout: "tree",
        ask: "Why does a boy with low T never look like a man, while an adult mostly just loses libido?",
        tree: N("When did testosterone fall?", { i: "📅", d: "The features depend on age at onset, how severe the deficiency is, and whether one or both testis jobs fail.", s: "14" }, [
          N("Timing", { vs: true, a: "two pictures", s: "15-17" }, [
            N("BEFORE puberty", { col: "teal", d: "Any time in the first decade: puberty never happens or never finishes. Parents bring the child in, or a screening exam finds it.", s: "15" }, [
              N("Never virilized", { a: "so", rail: true, s: "12, 17" }, [
                N("Small penis + testes, no secondary sex traits", { s: "17" }),
                N("Voice doesn't deepen; looks younger than his age", { s: "12, 17" }),
                N("Gynecomastia", { s: "17" }),
                N("Eunuchoid proportions", { k: "key", d: "Without testosterone the growth plates don't close, so long bones keep growing (standard teaching): lower segment > upper by > 2 cm, arm span > height by > 5 cm.", s: "20-21" })
              ])
            ]),
            N("AFTER puberty", { col: "orange", d: "Already virilized, so what fades is slow: hair, muscle and bone take years; libido and energy drop in days to weeks.", s: "16-17" }, [
              N("Fast: libido + energy ↓ (days-weeks)", { a: "first", s: "16" }, [
                N("Slow: hair, muscle, bone density ↓ (years)", { a: "later", s: "16-17" }, [
                  N("Penis does NOT shrink; testes soft + atrophic", { k: "key", a: "on exam", s: "17" })
                ])
              ]),
              N("Normal adult exam does NOT rule it out", { k: "key", a: "so", d: "Regression takes years, so a symptomatic man needs labs even with a normal exam.", s: "22" })
            ])
          ]),
          N("Which symptoms point to androgen deficiency?", { a: "weigh them", vs: true, s: "13" }, [
            N("Specific", { col: "green", l: ["low libido", "fewer morning erections", "body hair loss", "low BMD", "gynecomastia", "small testes"], s: "13" }),
            N("Nonspecific", { col: "gray", l: ["fatigue", "depression", "anemia", "weak muscles", "more fat"], d: "Many conditions cause these, so they don't make the diagnosis alone.", s: "13" })
          ]),
          N("Hot flashes only if severe + rapid fall", { k: "key", s: "12" })
        ])
      },

      /* ------------------------------------------------------------ LO 4-5 workup */
      {
        id: "workup", title: "Working up hypogonadism", icon: "🔬", lo: ["LO 4", "LO 5"], layout: "tree",
        ask: "Walk the algorithm: which test first, when, how many times, and what next for primary vs secondary?",
        tree: N("Clinical suspicion", { i: "🤔", d: "Symptoms or candidates: sellar disease, long glucocorticoids or opioids, HIV weight loss, ESRD/dialysis, COPD, infertility, osteoporosis. Older men with symptoms are worked up the same way. Don't test during acute illness.", s: "23, 27, 33" }, [
          N("Total testosterone, 8-10 AM", { a: "order", k: "key", d: "Normal ≈ 300-800 ng/dL. Morning because levels peak then. One clearly normal value = normal production.", s: "28" }, [
            N("Low or borderline", { a: "if", s: "28" }, [
              N("Repeat it + draw LH and FSH", { a: "confirm (must be low twice)", d: "LH/FSH normal range ≈ 1-8 mIU/mL. Total T with LH and FSH is usually enough.", s: "24, 28, 30" }, [
                N("Read LH/FSH", { vs: true, a: "then", go: "axis", s: "32-33" }, [
                  N("HIGH → primary", { col: "red", s: "33" }, [
                    N("Karyotype", { a: "no acquired cause? get a", d: "Looks for Klinefelter (47,XXY).", s: "35" })
                  ]),
                  N("Low/normal → secondary", { col: "violet", s: "33" }, [
                    N("Check the rest of the pituitary", { a: "then", l: ["prolactin", "T4 / free T4", "8 AM cortisol", "iron + transferrin"], d: "Iron studies screen for hemochromatosis.", s: "33, 36" }, [
                      N("Pituitary MRI", { a: "if", d: "Always if other pituitary hormones are off, a visual field defect, or neuro signs. Also by age and T level: e.g. < 40 y with T < 250 ng/dL; > 60 y only if T < 150 ng/dL.", s: "33, 36" })
                    ])
                  ])
                ])
              ])
            ]),
            N("Equivocal? Free testosterone", { a: "if unclear", col: "teal", d: "Only when SHBG binding may be off; measure it by equilibrium dialysis (the common analog method misleads).", s: "25, 28-29" }, [
              N("SHBG ↓ in obesity · SHBG ↑ with aging", { k: "key", d: "Obesity lowers total T without lowering free T; aging lowers free T more than total.", s: "25-26" })
            ])
          ]),
          N("Semen analysis (infertility)", { a: "if fertility is the question", col: "gray", d: "Count + motility. Severely low count happens in either type; mildly low count with bad motility points to primary or a sperm-function problem.", s: "34" })
        ])
      },

      /* ------------------------------------------------------------ LO 5-6 TRT */
      {
        id: "trt", title: "Treating hypogonadism: products and choices", icon: "💊", lo: ["LO 5", "LO 6"], layout: "spine",
        ask: "Which product first, which for fertility, and what is the catch with each?",
        center: "Testosterone replacement", centerI: "💊", centerS: "39-45",
        centerD: "Only for a man who is truly hypogonadal; goal = normal range, no benefit above it. Testosterone is a Schedule III controlled substance. Oral is not used (poor bioavailability, liver toxicity).",
        branches: [
          N("How it works: 3 hormones in 1", { i: "🔀", col: "gold", rail: true, s: "39-40" }, [
            N("Binds the androgen receptor directly", { s: "39" }),
            N("5α-reductase → DHT (binds more tightly)", { s: "39-40" }),
            N("Aromatase → estradiol", { k: "key", d: "That is why testosterone can cause gynecomastia.", s: "39, 59" })
          ]),
          N("Gels: FIRST LINE", { i: "🧴", col: "green", d: "Normal levels in about a month. Injectables are more often covered by insurance, but gels are still first line.", s: "44-49" }, [
            N("Products + where", { a: "know", rail: true, s: "47-49" }, [
              N("AndroGel (testosterone 1%, 1.62%): arms + shoulders", { s: "47" }),
              N("Testim (testosterone 1%): arms + shoulders; musky odor", { s: "48" }),
              N("Fortesta (testosterone 2%): front + inner thighs", { s: "49" }),
              N("Axiron (testosterone 2% solution): axillae; never genitals", { s: "49" })
            ]),
            N("Risk: transfer to women + children", { a: "the catch", k: "bad", d: "FDA boxed warning: children exposed got genital enlargement, early pubic hair, advanced bone age. Pregnancy category X.", s: "51-52" }, [
              N("Wash hands, let it dry, keep site dry 4-5 h, cover it", { k: "good", a: "prevent by", s: "51" })
            ])
          ]),
          N("Patch: Androderm", { i: "🩹", col: "teal", d: "Arm or torso; non-genital skin. Skin irritation makes many stop (standard teaching).", s: "50" }),
          N("IM injections", { i: "💉", col: "blue", vs: true, s: "53-54" }, [
            N("Cypionate / enanthate", { a: "long-acting", d: "Ester in oil releases slowly: no daily dosing, but peaks and troughs → mood, energy, libido swings.", s: "53" }),
            N("Undecanoate (Aveed)", { a: "extra-long", k: "bad", d: "Buttock only; risk of pulmonary oil microembolism (POME) and anaphylaxis → REMS program only.", s: "54" })
          ]),
          N("Other forms", { i: "🧩", col: "violet", rail: true, s: "55-57" }, [
            N("Natesto nasal gel: no transfer risk, but dosed often; nasal irritation", { s: "57" }),
            N("Testopel pellets: surgery, extrusion, infection; not routine", { s: "56" }),
            N("Striant buccal: no longer sold in the US", { s: "55" })
          ]),
          N("Wants fertility? NOT testosterone", { i: "👶", col: "red", k: "key", d: "Exogenous testosterone suppresses LH → intratesticular testosterone falls → sperm production stops.", s: "58" }, [
            N("hCG (acts like LH)", { a: "use", k: "good", d: "Not an androgen: makes the testes produce testosterone AND sperm; first step for inducing spermatogenesis in secondary hypogonadism, under a fertility specialist.", s: "37, 58" })
          ]),
          N("Delayed puberty → peds endocrine; IM testosterone esters", { i: "🧒", col: "gray", s: "38" })
        ]
      },

      /* ------------------------------------------------------------ LO 6-7 safety */
      {
        id: "trt-safety", title: "Testosterone: harms, contraindications, follow-up", icon: "🛑", lo: ["LO 6", "LO 7"], layout: "spine",
        ask: "Why is each one a contraindication, and which follow-up test catches each harm?",
        center: "Testosterone side effects", centerI: "🛑", centerS: "42, 59-62",
        centerD: "Each harm comes from something testosterone does: grows the prostate, drives red cell production, retains sodium, converts to estrogen.",
        branches: [
          N("Drives red cell production", { i: "🩸", col: "red", s: "42, 59" }, [
            N("Erythrocytosis", { a: "so", k: "bad", s: "42" }, [
              N("Contraindicated if Hct > 50%", { a: "so", k: "key", s: "60" }, [
                N("Check Hct before, and 3-6 months after starting", { a: "follow-up", k: "good", s: "60, 62" })
              ])
            ])
          ]),
          N("Grows the prostate", { i: "🌰", col: "orange", s: "42" }, [
            N("BPH / LUTS; can feed prostate cancer", { a: "so", k: "bad", s: "42, 60" }, [
              N("Contraindicated: prostate cancer, severe LUTS", { a: "so", k: "key", d: "Nodule, PSA > 4 (or > 3 high risk) → urology first. With LUTS get a post-void residual first.", s: "60" }, [
                N("PSA + prostate exam at 3 months and 1 year", { a: "follow-up", k: "good", s: "62" })
              ])
            ])
          ]),
          N("Retains sodium", { i: "🧂", col: "blue", s: "59" }, [
            N("Edema, weight gain, worse HTN", { a: "so", k: "bad", s: "59" }, [
              N("Contraindicated: uncontrolled heart failure", { a: "so", k: "key", s: "60" })
            ])
          ]),
          N("Converts to estrogen", { i: "🔀", col: "pink", s: "59" }, [
            N("Gynecomastia", { a: "so", k: "bad", s: "59" }, [
              N("Contraindicated: breast cancer", { a: "and", k: "key", s: "60" })
            ])
          ]),
          N("Other harms", { i: "⚠️", col: "gray", rail: true, s: "42, 59-60" }, [
            N("Acne", { s: "42" }),
            N("Sleep apnea → contraindicated if severe + untreated", { s: "42, 60" }),
            N("VTE; lipids ↓ total + HDL (net neutral); CV risk unclear", { s: "59" })
          ]),
          N("Is the dose right?", { i: "🎯", col: "green", d: "Check T 2-3 months after starting or changing dose, then every 6-12 months.", s: "61-62" }, [
            N("When to draw it", { a: "depends on the product", rail: true, s: "61" }, [
              N("Gel: varies, so 2 levels before changing dose", { s: "61" }),
              N("Patch: any time (peak 6-8 h after applying)", { s: "61" }),
              N("Long-acting IM: midway between shots, aim mid-normal", { s: "61" })
            ]),
            N("Primary: LH normalizing also shows adequacy", { k: "key", s: "62" }),
            N("Bone density every 2 years PRN; watch CV risk", { s: "62" }),
            N("Effects: mass, prostate, RBCs, energy, sex in 3-6 months; bone takes longer", { s: "43" })
          ])
        ]
      },

      /* ------------------------------------------------------------ LO 8 erection physiology */
      {
        id: "erection", title: "How an erection happens (and where drugs act)", icon: "⚙️", lo: ["LO 8", "LO 12", "LO 13"], layout: "tree",
        ask: "Follow the signal from stimulus to rigid erection: where do PDE-5 inhibitors and alprostadil plug in?",
        tree: [
          N("A stimulus", { i: "💭", d: "Normal function needs vascular, neurologic, hormonal and psychological systems working together.", s: "65-66" }, [
            N("Three kinds of erection", { a: "comes in", rail: true, s: "66" }, [
              N("Psychogenic: sight/sound → T11-L2 → pelvic vessels", { d: "More common when young.", s: "66" }),
              N("Reflex: touch → sacral arc S2-S4", { d: "More common in mature years.", s: "66" }),
              N("Nocturnal: 3-4 per night, ONLY in REM", { k: "key", d: "Present even with psychogenic ED: the basis of NPT testing.", s: "66, 84" })
            ])
          ]),
          N("ACh released", { a: "nerves release", vs: true, s: "67",
            j: N("↓ Ca²⁺ in smooth muscle", { a: "both lower", k: "key", s: "67" }, [
              N("Cavernous sinuses + penile arteries dilate", { a: "so", s: "67-68" }, [
                N("Blood fills, pressure rises, emissary veins compressed", { a: "so", d: "Inflow up and outflow trapped = erection. Needs good arterial inflow and enough NO synthase.", s: "69" }, [
                  N("Erection", { k: "good", a: "=", s: "67" })
                ])
              ])
            ]) }, [
            N("Pathway 1: NO → cGMP", { col: "blue", d: "ACh → nitric oxide → guanylate cyclase → GTP to cGMP.", s: "67-68" }, [
              N("PDE-5 breaks down cGMP", { a: "normally", col: "red", s: "94" }, [
                N("PDE-5 inhibitors block that", { k: "good", a: "drug", d: "Sildenafil (Viagra), vardenafil (Levitra, Staxyn), tadalafil (Cialis), avanafil (Stendra): cGMP stays high. They need NO to work, so sexual stimulation is required.", s: "94-95, 97" })
              ])
            ]),
            N("Pathway 2: PGE → cAMP", { col: "orange", d: "ACh or prostaglandin E → adenylyl cyclase → ATP to cAMP.", s: "67" }, [
              N("Alprostadil (PGE1) drives this directly", { k: "good", a: "drug", d: "Caverject, Edex (injection), MUSE (urethral). Doesn't need NO, so it works when the NO pathway is damaged (diabetes, radical prostatectomy).", s: "104-106" })
            ])
          ])
        ]
      },

      /* ------------------------------------------------------------ LO 8, 10 ED causes */
      {
        id: "ed-causes", title: "ED: risk factors and causes", icon: "🧩", lo: ["LO 8", "LO 10"], layout: "spine",
        ask: "Given a story, which clue points to vascular, neurologic, hormonal, drug or psychogenic ED?",
        center: "Erectile dysfunction", centerI: "🧩", centerS: "73-77",
        centerD: "Consistent or recurrent inability to get or keep an erection firm and long enough for intercourse. The most common male sexual problem. Usually organic, psychogenic or a mix.",
        branches: [
          N("Vascular (inflow)", { i: "🫀", col: "red", l: ["CVD", "HTN", "DM", "hyperlipidemia", "smoking", "pelvic surgery/radiation"], d: "Same disease as coronary plaque, in penile arteries, so ED predicts heart events.", s: "77, 87" }, [
            N("Clue: weak pulses, femoral bruits, gradual onset, lost nocturnal erections", { k: "key", s: "81-82" })
          ]),
          N("Neurologic", { i: "⚡", col: "blue", l: ["spinal cord / brain injury", "Parkinson", "Alzheimer", "MS", "stroke", "radical prostatectomy"], s: "77" }, [
            N("Clue: absent cremasteric reflex (T11-L2 center)", { k: "key", s: "82" })
          ]),
          N("Hormonal", { i: "🧪", col: "violet", l: ["hypogonadism", "high prolactin", "thyroid high/low", "cortisol high/low"], s: "77" }, [
            N("Clue: low libido, small testes, gynecomastia, hair loss, visual field defect", { k: "key", s: "82" })
          ]),
          N("Drug-induced", { i: "💊", col: "orange", rail: true, s: "75-77" }, [
            N("Antihypertensives: thiazides, spironolactone, clonidine, methyldopa", { d: "Less arteriolar flow to the corpora.", s: "75-76" }),
            N("Antidepressants (SSRIs, TCAs), antipsychotics", { s: "75-77" }),
            N("Dopamine antagonists → prolactin ↑ → T ↓", { s: "76" }),
            N("Antiandrogens, 5α-reductase inhibitors, ketoconazole, cimetidine", { s: "75-76" }),
            N("Alcohol, recreational drugs, CNS depressants", { s: "76-77" })
          ]),
          N("Psychogenic", { i: "🧠", col: "teal", l: ["performance anxiety", "trauma", "relationship problems", "depression", "stress"], s: "77" }, [
            N("Clue: sudden onset, spontaneous + morning erections still present", { k: "key", d: "Morning erections mean the vessels and nerves work.", s: "81" })
          ]),
          N("Local penile", { i: "📍", col: "gray", l: ["Peyronie", "cavernous fibrosis", "penile fracture"], s: "77" }),
          N("Risk ↑ / risk ↓", { i: "⚖️", col: "gold", vs: true, s: "75" }, [
            N("Raises risk", { l: ["age", "obesity", "smoking", "alcohol", "sedentary", "DM, HTN, lipids, CVD, OSA", "treated prostate CA"], s: "75" }),
            N("Lowers risk", { col: "green", l: ["exercise", "regular sexual activity"], s: "75" })
          ])
        ]
      },

      /* ------------------------------------------------------------ LO 10-11 workup */
      {
        id: "ed-workup", title: "Evaluating ED", icon: "🔎", lo: ["LO 10", "LO 11"], layout: "tree",
        ask: "Which history clue separates psychogenic from organic ED, which labs do you order, and when does the heart come first?",
        tree: N("History", { i: "🗣️", d: "Libido, sexual history, how fast it started, risk factors, relationship conflict, reversible causes (meds). Use a validated tool like the IIEF-5.", s: "78-80" }, [
          N("Erectile reserve: spontaneous / morning erections?", { a: "key question", k: "key", vs: true, s: "81" }, [
            N("Present", { col: "teal", s: "81" }, [
              N("Psychogenic likely", { k: "key", d: "Vascular and neurologic causes become unlikely. Nonsustained erections: usually anxiety or venous leak.", s: "81" })
            ]),
            N("Completely lost", { col: "red", s: "81" }, [
              N("Neurologic or vascular disease", { k: "bad", s: "81" })
            ])
          ]),
          N("Exam", { a: "then", rail: true, s: "82" }, [
            N("Femoral + peripheral pulses, bruits → vascular", { s: "82" }),
            N("Penile plaques → Peyronie", { s: "82" }),
            N("Hair pattern, gynecomastia, small testes → hypogonadism", { s: "82" }),
            N("Cremasteric reflex → T11-L2 center intact?", { s: "82" }),
            N("Visual fields → pituitary tumor", { s: "82" })
          ]),
          N("Labs for everyone", { a: "order", l: ["fasting glucose + A1c", "CBC", "CMP", "TSH", "lipids", "total testosterone"], d: "They look for diabetes, kidney/liver disease, thyroid disease, cardiac risk and low T.", s: "83" }),
          N("Special tests (often via specialist)", { a: "if needed", rail: true, s: "84-85" }, [
            N("NPT testing: psychogenic vs organic", { d: "Normal NPT = psychogenic; impaired = organic; hypogonadal may show erections without enough rigidity.", s: "84" }),
            N("Duplex Doppler: arterial insufficiency vs venous leak", { d: "Also for trauma, priapism, Peyronie, or no response to PDE-5s.", s: "85" })
          ]),
          N("Screen the heart BEFORE treating", { a: "and", k: "bad", d: "ED shares CAD risk factors and predicts cardiac events. No obvious cause and no cardiac symptoms → risk-stratify: high risk → cardiology first; intermediate → exercise stress test.", s: "87-88" })
        ])
      },

      /* ------------------------------------------------------------ LO 11-13 treatment */
      {
        id: "ed-tx", title: "Treating ED: the ladder", icon: "🪜", lo: ["LO 11", "LO 12", "LO 13"], layout: "tree",
        ask: "What do you do first, what if PDE-5s fail, and what can never be combined with them?",
        tree: N("Find the cause + treat risk factors", { i: "🔧", d: "Change offending meds; stop smoking, lose weight, exercise, CPAP for OSA, treat CV disease. Treat low T if no contraindication.", s: "91, 93" }, [
          N("1st line: PDE-5 inhibitor", { a: "step 1", col: "green", k: "key", d: "Effective, easy, well tolerated. All about equally effective. Needs sexual stimulation; try 5-8 doses before calling it a failure; avoid heavy alcohol.", s: "94-97" }, [
            N("Know the four", { a: "drugs", rail: true, s: "95, 99" }, [
              N("Sildenafil (Viagra): ~4 h; food slows it; PDE-6 → blue vision", { s: "95-96, 99" }),
              N("Vardenafil (Levitra, Staxyn ODT)", { s: "95, 99" }),
              N("Tadalafil (Cialis): 24-36 h; also daily; PDE-11 → myalgia", { k: "key", s: "95-96, 99" }),
              N("Avanafil (Stendra): fastest", { s: "95, 99" })
            ]),
            N("Side effects", { a: "watch", l: ["headache, flushing", "BP ↓ 8-10 mmHg", "blurred / blue vision", "myalgia"], d: "All from vasodilation or hitting other PDE types.", s: "96" }),
            N("NEVER with nitrates", { a: "deadly combo", k: "bad", d: "Both raise cGMP → profound hypotension. Hold nitrates 24 h after (48 h after tadalafil); use a beta blocker or CCB for angina. Caution with antihypertensives.", s: "100" })
          ]),
          N("2nd line (PDE-5 fails)", { a: "step 2", col: "orange", s: "91-92" }, [
            N("Vacuum erection device", { rail: true, d: "Vacuum pulls blood in; a band traps it. Works in 3-20 min.", s: "101-103" }, [
              N("Best in stable relationships; band pain, blue penis", { s: "103" }),
              N("Caution: sickle cell, anticoagulants", { k: "bad", s: "103" })
            ]),
            N("Alprostadil", { rail: true, go: "erection", d: "PGE1 → cAMP; works without NO.", s: "104-109" }, [
              N("Intracavernosal (Caverject, Edex): most effective drug, but injections", { d: "Pain, fibrosis/plaques, hematoma, priapism; many quit within a year.", s: "106-109" }),
              N("Intraurethral (MUSE): less effective; urethral pain, stricture", { s: "106-109" })
            ])
          ]),
          N("3rd line: surgery", { a: "step 3", col: "violet", s: "110-114" }, [
            N("Penile prosthesis", { d: "Most invasive, highest satisfaction. Worst complication: infection (higher in DM, spinal injury, prior implant).", s: "110-111" }, [
              N("Malleable vs inflatable", { vs: true, a: "choose", s: "112-113" }, [
                N("Malleable rods", { d: "Rarely breaks, but always semi-erect.", s: "112" }),
                N("Inflatable (2- or 3-piece)", { d: "More natural; 3-piece has an abdominal reservoir (can auto-inflate).", s: "113" })
              ])
            ]),
            N("Penile revascularization", { d: "Only young, nonsmoking, healthy men with recent ED from a focal arterial block.", s: "114" })
          ])
        ])
      },

      /* ------------------------------------------------------------ LO 9 libido + ejaculation */
      {
        id: "libido", title: "Low libido and ejaculatory disorders", icon: "💬", lo: ["LO 9"], layout: "spine",
        ask: "What causes each, and what is the treatment for each cause?",
        center: "Libido + ejaculation problems", centerI: "💬", centerS: "70-72, 86, 89-90",
        centerD: "Decreased libido, premature ejaculation, delayed ejaculation and anejaculation. Treat the cause.",
        branches: [
          N("Decreased libido", { i: "📉", col: "violet", d: "Increases with age; often comes with other sexual disorders.", s: "71" }, [
            N("Cause → fix", { a: "match", rail: true, s: "71, 89" }, [
              N("SSRIs → lower dose or switch to bupropion (Wellbutrin) or mirtazapine (Remeron)", { s: "71, 89" }),
              N("Low testosterone → testosterone replacement", { s: "89" }),
              N("5α-reductase inhibitor for BPH → try stopping / another drug", { s: "71, 89" }),
              N("Chronic opioids (often low T too) → weigh pros/cons", { s: "71, 89" }),
              N("Depression, relationship problems → psychotherapy, couples counseling", { s: "71, 89" }),
              N("Alcohol → rehab", { s: "71, 89" }),
              N("ED, PE, Peyronie → treat it; libido may return", { s: "89" })
            ])
          ]),
          N("Premature ejaculation", { i: "⏱️", col: "orange", d: "Always or nearly always within ~1 minute of penetration (lifelong or a new bothersome change), can't delay it, AND it causes distress or avoidance.", s: "72" }, [
            N("Usually no testing", { a: "workup", s: "86" }),
            N("Treatment", { a: "mainstays", rail: true, s: "90" }, [
              N("SSRIs: paroxetine (Paxil) first line", { k: "key", s: "90" }),
              N("Lidocaine-prilocaine spray on the glans before sex", { s: "90" }),
              N("Psychotherapy if psychogenic / relationship factors", { s: "90" }),
              N("PDE-5 inhibitor if ED coexists", { s: "90" })
            ])
          ]),
          N("Ejaculatory dysfunction", { i: "🚫", col: "blue", d: "From delayed ejaculation to anejaculation.", s: "71" }, [
            N("Retrograde ejaculation?", { a: "if low volume + no sperm, normal hormones", s: "86" }, [
              N("Sperm in post-ejaculate urine = retrograde", { k: "key", vs: true, s: "86" }, [
                N("Yes → retrograde ejaculation", { s: "86" }),
                N("No → obstruction or impaired spermatogenesis", { s: "86" })
              ])
            ])
          ])
        ]
      }
    ]
  });
}());
