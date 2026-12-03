/* Hallmarks: Men's Health & Pharmacology (Palmer). Source: source-material/text/mens-health-pharm.md.
   No dosages (the LOs say so). Drugs by brand AND generic. Only APPEND hallmarks; never rename an id. */
(function () {
  "use strict";
  var C = window.Hallmarks.C;
  window.Hallmarks.lecture("mens-health-pharm", "Men's Health & Pharmacology", [

    C("hm-mh-primary", "Primary hypogonadism", "The testis itself fails.",
      "Low testosterone + HIGH LH/FSH = the testis is broken: get a karyotype.", [
        ["labs", "Low testosterone with HIGH LH and FSH", "No testosterone feedback, so the pituitary pushes harder (hypergonadotropic)."],
        ["cause", "Klinefelter, cryptorchidism, mumps orchitis, chemo, radiation, torsion", "These damage the testis directly."],
        ["exam", "Gynecomastia is more likely", "High LH drives aromatization to estrogen (standard teaching)."],
        ["test", "Karyotype", "It looks for Klinefelter (47,XXY)."]
      ], { g: "hypo" }),

    C("hm-mh-secondary", "Secondary hypogonadism", "The hypothalamus or pituitary fails to signal the testis.",
      "Low testosterone + LOW or 'normal' LH/FSH = brain problem: check prolactin, TSH, cortisol, iron, ± MRI.", [
        ["labs", "Low testosterone with LOW or inappropriately normal LH/FSH", "A 'normal' LH with low T is abnormal: it should be high."],
        ["cause", "Pituitary adenoma, opioids, anabolic steroids, high prolactin, obesity, hemochromatosis", "These silence the GnRH-LH signal."],
        ["test", "Prolactin, free T4, 8 AM cortisol, iron and transferrin", "Check the rest of the pituitary and screen for hemochromatosis."],
        ["img", "Pituitary MRI if other hormones are off, a visual field defect or neuro signs", "These suggest a sellar mass."]
      ], { g: "hypo" }),

    C("hm-mh-klinefelter", "Klinefelter syndrome", "47,XXY: the classic congenital primary hypogonadism.",
      "Tall teen + small firm testes + gynecomastia + high LH/FSH = Klinefelter.", [
        ["test", "Karyotype 47,XXY", "An extra X chromosome confirms it."],
        ["buzz", "The classic congenital cause of primary hypogonadism", "It is the textbook testis failure from birth."],
        ["exam", "Small testes, gynecomastia, eunuchoid proportions", "Low testosterone before puberty gives these findings."]
      ], { g: "cause", x: ["hm-mh-primary"] }),

    C("hm-mh-kallmann", "Kallmann syndrome", "Isolated GnRH deficiency with anosmia.",
      "Delayed puberty + can't smell + low LH/FSH = Kallmann.", [
        ["exam", "Anosmia: can't smell", "GnRH neurons and smell neurons develop together."],
        ["labs", "Low LH and FSH (secondary pattern)", "There's no GnRH to stimulate the pituitary."],
        ["dx", "Isolated GnRH deficiency is a diagnosis of exclusion", "Other secondary causes must be ruled out first."]
      ], { g: "cause", x: ["hm-mh-secondary"] }),

    C("hm-mh-cdgp", "Constitutional delay of growth and puberty", "A late bloomer with a temporarily quiet axis.",
      "Healthy boy, late puberty, low LH/FSH = usually constitutional delay.", [
        ["buzz", "The most common congenital cause of secondary hypogonadism", "The axis switches on late but normally."],
        ["labs", "Low LH/FSH pattern", "It looks secondary until puberty starts."],
        ["tx", "Refer to pediatric endocrinology; IM testosterone esters", "That is the deck's plan for delayed puberty."]
      ], { g: "cause" }),

    C("hm-mh-prepubertal", "Hypogonadism before puberty", "Testosterone falls before virilization.",
      "Small penis + small testes + high voice + arm span > height = never virilized.", [
        ["exam", "Small penis and testes, no secondary sex traits, voice doesn't deepen", "Puberty never happens or never finishes."],
        ["exam", "Eunuchoid proportions: arm span > height, lower segment > upper", "Growth plates don't close without testosterone (standard teaching)."],
        ["story", "Parents bring the child in, or a screening exam finds it", "The child looks younger than his age."]
      ], { g: "show" }),

    C("hm-mh-postpubertal", "Hypogonadism after puberty", "Testosterone falls in an already virilized man.",
      "Adult man + low libido and energy + soft testes, but normal penis = adult-onset low T.", [
        ["sx", "Libido and energy fall within days to weeks", "These depend on current testosterone."],
        ["timing", "Hair, muscle and bone density fall over years", "Structural changes regress slowly."],
        ["exam", "Penis does NOT shrink; testes soft and atrophic", "Penile size was set at puberty."],
        ["avoid", "A normal adult exam doesn't rule it out", "Regression takes years, so check labs."]
      ], { g: "show", x: ["hm-mh-prepubertal"] }),

    C("hm-mh-workup", "Testing for low testosterone", "How to confirm hypogonadism.",
      "8-10 AM total T, repeat if low, then LH/FSH; never during acute illness.", [
        ["timing", "Total testosterone between 8 and 10 AM", "Levels peak in the morning."],
        ["test", "Repeat a low value and add LH and FSH", "Two lows confirm it; LH/FSH show where the break is."],
        ["avoid", "Don't test during acute illness", "Illness causes a transient secondary pattern."],
        ["test", "Free testosterone by equilibrium dialysis only when SHBG may be off", "Obesity lowers SHBG; aging raises it."]
      ], { g: "hypo" }),

    C("hm-mh-trt-harm", "Testosterone side effects", "Harms that follow from what testosterone does.",
      "On testosterone + high Hct, bigger prostate, edema, gynecomastia, acne, worse sleep apnea.", [
        ["labs", "Erythrocytosis: contraindicated if Hct > 50%", "Testosterone drives red cell production."],
        ["avoid", "Contraindicated in prostate cancer, breast cancer, uncontrolled HF, severe untreated OSA", "Each is worsened by testosterone's effects."],
        ["exam", "Gynecomastia", "Aromatase converts testosterone to estradiol."],
        ["timing", "Check Hct, PSA and prostate exam at 3 months and 1 year", "These catch the most important harms early."]
      ], { g: "trt" }),

    C("hm-mh-gel-transfer", "Testosterone gel transfer", "Gel rubs off onto women and children.",
      "Child with genital enlargement and early pubic hair + dad on AndroGel = gel transfer.", [
        ["danger", "FDA boxed warning: secondary exposure in children", "Children got genital enlargement, early pubic hair and advanced bone age."],
        ["avoid", "Wash hands, let it dry, cover the site, keep it dry 4-5 h", "These stop skin-to-skin transfer."],
        ["tx", "Gels (AndroGel, Testim, Fortesta, Axiron) are first line", "They give steady, normal levels."]
      ], { g: "trt" }),

    C("hm-mh-aveed", "Testosterone undecanoate (Aveed)", "Long-acting IM testosterone with special risks.",
      "Buttock injection + coughing/dyspnea right after = POME: REMS program only.", [
        ["danger", "Pulmonary oil microembolism (POME) and anaphylaxis", "Oil can reach the lungs after injection."],
        ["test", "REMS program only, buttock injection", "Those risks require a restricted program."],
        ["buzz", "Ester in oil releases slowly", "Fewer shots than daily gel."]
      ], { g: "trt" }),

    C("hm-mh-fertility", "Hypogonadal man who wants fertility", "Testosterone would stop sperm production.",
      "Wants a baby = NOT testosterone: hCG (acts like LH).", [
        ["avoid", "Exogenous testosterone suppresses LH and sperm production", "Intratesticular testosterone falls, so spermatogenesis stops."],
        ["tx", "hCG under a fertility specialist", "It acts like LH so the testes make testosterone AND sperm."],
        ["test", "Semen analysis: count and motility", "It measures the fertility problem."]
      ], { g: "trt" }),

    C("hm-mh-ed-vasc", "Vascular ED", "Atherosclerosis in the penile arteries.",
      "Smoker with diabetes + gradual ED + lost morning erections + weak pulses = vascular ED: screen the heart.", [
        ["cause", "CVD, HTN, diabetes, hyperlipidemia, smoking", "The same plaque that blocks coronaries blocks penile arteries."],
        ["exam", "Weak pulses, femoral bruits", "Peripheral vascular disease travels with it."],
        ["timing", "Gradual onset with lost nocturnal erections", "Inflow fails at all times, not just during stress."],
        ["danger", "Predicts cardiac events: screen the heart before treating", "ED shares CAD risk factors."]
      ], { g: "ed" }),

    C("hm-mh-ed-neuro", "Neurogenic ED", "Nerve damage interrupts the erection signal.",
      "ED after radical prostatectomy or with MS/spinal injury + absent cremasteric reflex = neurogenic.", [
        ["cause", "Spinal cord injury, MS, Parkinson, stroke, radical prostatectomy", "These cut the nerve pathway."],
        ["exam", "Absent cremasteric reflex", "It tests the T11-L2 center."],
        ["tx", "Alprostadil works when the NO pathway is damaged", "It raises cAMP directly, without nerves or NO."]
      ], { g: "ed" }),

    C("hm-mh-ed-psych", "Psychogenic ED", "Anxiety or stress with intact vessels and nerves.",
      "Sudden ED with a new partner but morning erections still present = psychogenic.", [
        ["timing", "Sudden onset", "Often tied to a specific event or relationship."],
        ["sx", "Spontaneous and morning erections still present", "Working vessels and nerves rule out organic causes."],
        ["test", "Normal nocturnal penile tumescence (NPT)", "REM erections persist with psychogenic ED."],
        ["tx", "Psychotherapy or couples counseling", "Treat the cause."]
      ], { g: "ed" }),

    C("hm-mh-ed-drug", "Drug-induced ED", "A medication causes the erection problem.",
      "New thiazide, spironolactone, SSRI or antipsychotic + ED = drug-induced.", [
        ["cause", "Thiazides, spironolactone, clonidine, methyldopa", "Less arteriolar flow to the corpora."],
        ["cause", "SSRIs, TCAs, antipsychotics", "These affect central sexual pathways."],
        ["labs", "Dopamine antagonists raise prolactin, lowering T", "Prolactin suppresses the gonadal axis."],
        ["tx", "Change the offending medicine", "Removing the cause is first step."]
      ], { g: "ed" }),

    C("hm-mh-pde5", "PDE-5 inhibitors", "First-line ED drugs that keep cGMP high.",
      "First-line ED: sildenafil (Viagra), vardenafil (Levitra), tadalafil (Cialis), avanafil (Stendra).", [
        ["test", "Block PDE-5 so cGMP stays high; need sexual stimulation", "They need NO released by stimulation to work."],
        ["sx", "Headache, flushing, blurred or blue vision, myalgia", "Vasodilation and cross-reaction with PDE-6 and PDE-11."],
        ["danger", "NEVER with nitrates: profound hypotension", "Both raise cGMP."],
        ["buzz", "Tadalafil (Cialis) lasts 24-36 h; sildenafil (Viagra) gives blue vision", "These are each drug's distinctive features."]
      ], { g: "edtx" }),

    C("hm-mh-alprostadil", "Alprostadil (PGE1)", "Second-line ED drug that raises cAMP directly.",
      "PDE-5 failed after prostatectomy = alprostadil: Caverject/Edex injection or MUSE.", [
        ["test", "PGE1 → cAMP, works without NO", "So it works when nerves or NO synthesis are damaged."],
        ["buzz", "Intracavernosal (Caverject, Edex) is the most effective drug", "Direct injection into the corpora."],
        ["danger", "Priapism, pain, fibrosis, hematoma", "Many patients quit within a year."],
        ["tx", "Intraurethral MUSE: less effective", "Urethral pain and stricture are its downsides."]
      ], { g: "edtx", x: ["hm-mh-pde5"] }),

    C("hm-mh-prosthesis", "Penile prosthesis", "Third-line surgical treatment for ED.",
      "Failed pills and injections = prosthesis: highest satisfaction, worst risk is infection.", [
        ["buzz", "Most invasive but highest satisfaction", "It is the last step on the ladder."],
        ["danger", "Worst complication: infection", "Higher in diabetes, spinal injury and prior implant."],
        ["test", "Malleable (always semi-erect) vs inflatable (more natural)", "The 3-piece has an abdominal reservoir."]
      ], { g: "edtx" }),

    C("hm-mh-pe", "Premature ejaculation", "Ejaculation within about a minute, causing distress.",
      "Ejaculates within ~1 minute, can't delay it, distressed = PE: paroxetine (Paxil).", [
        ["cutoff", "Within about 1 minute of penetration", "Plus inability to delay and distress."],
        ["tx", "SSRIs: paroxetine (Paxil) first line", "The SSRI side effect of delayed ejaculation becomes the treatment."],
        ["tx", "Lidocaine-prilocaine spray on the glans", "Topical anesthesia reduces sensation."],
        ["test", "Usually no testing", "The diagnosis is from history."]
      ], { g: "ejac" }),

    C("hm-mh-retrograde", "Retrograde ejaculation", "Semen goes backward into the bladder.",
      "Little or no ejaculate + sperm in post-ejaculate urine = retrograde ejaculation.", [
        ["ua", "Sperm in post-ejaculate urine", "Semen went into the bladder."],
        ["sx", "Little or no ejaculate", "The bladder neck doesn't close (standard teaching)."],
        ["dx", "No sperm in urine points to obstruction or impaired spermatogenesis", "That separates it from other anejaculation causes."]
      ], { g: "ejac" }),

    C("hm-mh-low-libido", "Decreased libido", "Low sexual desire, often from a medicine.",
      "On an SSRI with low desire = lower the dose or switch to bupropion (Wellbutrin) or mirtazapine (Remeron).", [
        ["cause", "SSRIs, low testosterone, 5α-reductase inhibitors, chronic opioids", "These are the deck's common causes."],
        ["tx", "Switch the SSRI to bupropion (Wellbutrin) or mirtazapine (Remeron)", "These have fewer sexual side effects."],
        ["buzz", "Increases with age and often travels with other sexual disorders", "Treating ED or PE may restore libido."]
      ], { g: "ejac" })
  ], {});
}());
