/*
  Medications: testosterone, hCG and sexual dysfunction drugs (GU Medications tool).
  Source: mens-health-pharm slides 37-62 (hypogonadism treatment), 76, 89-90,
  94-109 (ED and ejaculatory drugs). The lecture's LO says "name and type, no
  dosages", so no doses here. Only append questions.
*/
(function () {
  "use strict";
  var H = window.DiseaseContent, M = window.MedContent;
  var Tbl = H.Tbl, HY = H.HY, Mn = H.Mn, Q = H.Q, L = H.L, Med = M.Med, Guide = M.Guide, ul = M.ul;
  var MH = ["Men's Health & Pharmacology"];

  window.GU_MEDS_TESTOSTERONE = L("meds-testosterone", "Testosterone and hCG", [

    Med("med-testo-gel", "Testosterone gels and solution (AndroGel, Testim, Fortesta, Axiron)", "First-line testosterone replacement; the boxed warning is about transfer to children", MH, {
      uses: ul(["<strong>First-line</strong> testosterone replacement for a man who is truly hypogonadal: symptoms plus low 8-10 AM total testosterone on <strong>two</strong> occasions.",
        "Goal: bring serum testosterone back into the normal range."]) +
        Tbl(["Product", "Where it goes"], [
          ["<strong>AndroGel</strong> 1% packets, 1.62% pump", "Arms and shoulders (best absorption)"],
          ["<strong>Testim</strong> 1% tubes", "Upper arms and shoulders; musk-like odor"],
          ["<strong>Fortesta</strong> 2% pump", "Front and inner thighs"],
          ["<strong>Axiron</strong> 2% solution", "Armpits (axillae); never on the genitals"]
        ]),
      moa: "<p>Testosterone absorbed through the skin replaces what the testes no longer make. In target cells it acts as testosterone itself, as <strong>DHT</strong> (via 5-alpha reductase) and as <strong>estradiol</strong> (via aromatase): three hormones in one.</p>",
      avoid: ul(["<strong>Prostate or breast cancer</strong>; a prostate nodule or PSA &gt; 4 (&gt; 3 if high risk) needs urology first.", "<strong>Hematocrit &gt; 50%</strong>, severe untreated sleep apnea, uncontrolled heart failure, severe LUTS (check a post-void residual first).",
        "Men who want to be <strong>fertile</strong>: exogenous testosterone suppresses LH and sperm production.", "Pregnancy category X: keep away from women and children."]),
      se: ul(["Sodium retention: weight gain, edema, worse hypertension.", "<strong>Erythrocytosis</strong>, gynecomastia (aromatized to estrogen), lower HDL, venous thromboembolism.",
        "<strong>Secondary exposure</strong>: children touching treated skin or clothes developed genital enlargement, pubic hair, advanced bone age and aggression."]),
      pearls: ul(["<strong>FDA boxed warning</strong> on every gel: secondary exposure in children.", "Prevent transfer: wash hands, let the gel dry before skin contact, keep the site dry 4-5 hours, keep children and women away from treated clothing.",
        "Testosterone is a <strong>schedule III</strong> controlled substance; oral testosterone isn't used (poor bioavailability, liver toxicity).", "Gel levels vary, so get two levels before changing the dose."]) +
        HY("Gel = first line. Boxed warning = kids exposed to the gel. Wash, dry, cover.")
    }, [
      Q("pearls", "A 45-year-old using AndroGel has a 4-year-old son who is developing pubic hair. What happened?", ["Secondary exposure to the testosterone gel", "Early puberty unrelated to the gel", "A side effect of the father's PSA test", "The gel was applied to the wrong arm"], 0, "Children who touch treated skin or clothing absorb testosterone, which is the gels' boxed warning."),
      Q("uses", "A 52-year-old with fatigue has one low morning testosterone. Should he start AndroGel today?", ["No: confirm a second low 8-10 AM level first", "Yes: one low level is enough", "Yes: symptoms alone are enough", "No: gels are never first line"], 0, "Diagnosis needs symptoms plus two low early-morning total testosterone levels."),
      Q("uses", "A man prescribed Axiron asks where to apply it. What do you tell him?", ["To both armpits, never the genitals", "To the scrotum once a day", "To the inner thighs only", "Inside each nostril"], 0, "Axiron is a 2% solution applied to the axillae."),
      Q("avoid", "A 58-year-old with low testosterone and symptoms has a hematocrit of 53%. What about testosterone?", ["Don't start it: hematocrit over 50% is a contraindication", "Start it at a high dose", "Start it and recheck in 5 years", "Start it only as a patch"], 0, "Testosterone raises red cell mass, so erythrocytosis must be addressed first."),
      Q("avoid", "A 30-year-old with secondary hypogonadism wants to father a child soon. Why is testosterone gel a poor choice?", ["It suppresses LH and sperm production", "It causes prostate cancer", "It can't raise testosterone", "It only works in older men"], 0, "Exogenous testosterone shuts down LH, so intratesticular testosterone and spermatogenesis fall.")
    ]),

    Med("med-testo-patch", "Testosterone patch (Androderm)", "Daily skin patch on the arm or torso; rash makes many men quit", MH, {
      uses: ul(["Testosterone replacement in hypogonadal men who prefer a patch.", "Produces normal testosterone levels in most hypogonadal men."]),
      moa: "<p>Chemical enhancers move testosterone across <strong>non-genital skin</strong> (arm or torso) over 24 hours.</p>",
      avoid: ul(["Same contraindications as all testosterone: prostate or breast cancer, Hct &gt; 50%, untreated sleep apnea, uncontrolled HF, severe LUTS."]),
      se: ul(["<strong>Severe skin rash</strong>: up to a third of men can't continue it.", "Usual testosterone effects: edema, erythrocytosis, gynecomastia."]),
      pearls: ul(["The rash responds well to <strong>topical steroids</strong>; otherwise switch to a gel.", "Levels can be drawn any time, but peak 6-8 hours after the patch goes on."]) + HY("Androderm: patch, rash, switch to gel if it won't settle.")
    }, [
      Q("se", "A 50-year-old started Androderm and now has an itchy red rash under every patch. Which plan fits?", ["Treat with a topical steroid or switch to a gel", "Double the number of patches", "Move the patch to the scrotum", "Stop all testosterone forever"], 0, "Patch rash is common and responds to steroids; a gel is the alternative."),
      Q("pearls", "When do testosterone levels peak after an Androderm patch goes on?", ["6-8 hours after application", "Immediately on application", "1 week later", "Only after 3 months"], 0, "The patch can be checked any time, but its peak comes 6-8 hours after application."),
      Q("uses", "Where is Androderm worn?", ["On the arm or torso", "On the scrotum", "Inside the cheek", "In the nostril"], 0, "Androderm is designed for non-genital skin like the arm or torso.")
    ]),

    Med("med-testo-im", "Injected testosterone esters (cypionate, enanthate, undecanoate (Aveed))", "IM testosterone: no daily dosing but peaks and troughs; Aveed has a REMS for oil embolism", MH, {
      uses: ul(["<strong>Cypionate and enanthate</strong>: long-acting IM injections every 1-3 weeks; also the most reliable treatment for <strong>delayed puberty</strong>.",
        "<strong>Undecanoate (Aveed)</strong>: extra-long-acting IM injection into the buttock, then every 10 weeks."]),
      moa: "<p>Esterifying testosterone with a fatty acid stores it in the <strong>oil vehicle</strong> in muscle, so it is released slowly into the blood.</p>",
      avoid: ul(["Same contraindications as all testosterone.", "Aveed only through its restricted <strong>REMS program</strong>."]),
      se: ul(["<strong>Peaks and troughs</strong> in testosterone: mood swings and changes in energy and libido.", "Aveed: rare <strong>pulmonary oil microembolism (POME)</strong> and anaphylaxis."]),
      pearls: ul(["Advantage: freedom from daily dosing. Disadvantage: it's an injection, with fluctuating levels.", "Check the level <strong>midway between injections</strong>; aim for mid-normal (standard dose check). If higher, lower the dose."]) +
        HY("IM esters: every 1-3 weeks, mood swings from peaks. Aveed: every 10 weeks, POME, REMS.")
    }, [
      Q("se", "A 40-year-old on testosterone cypionate injections feels great for a few days after each shot, then irritable and tired. Why?", ["Peaks and troughs in testosterone levels", "He is allergic to the oil", "His dose is too low all the time", "He has pulmonary oil microembolism"], 0, "IM esters release unevenly, so levels swing between injections."),
      Q("se", "Right after a testosterone undecanoate (Aveed) injection, a man coughs and becomes short of breath. What should you suspect?", ["Pulmonary oil microembolism (POME)", "A simple panic attack", "Testosterone-induced asthma", "Secondary exposure"], 0, "Aveed carries a risk of POME and anaphylaxis, which is why it has a REMS."),
      Q("pearls", "When should a testosterone level be drawn in a man on long-acting IM injections?", ["Midway between injections", "Right after the injection", "The day before the next shot only", "Never; levels aren't checked"], 0, "A mid-interval level shows whether the dose is therapeutic."),
      Q("uses", "A pediatric endocrinologist treats a 15-year-old boy with delayed puberty. What is the most reliable, best-tested approach?", ["IM testosterone esters (enanthate or cypionate)", "Testosterone gel to the thighs", "Sildenafil (Viagra)", "Finasteride (Proscar)"], 0, "The deck names IM testosterone esters as the most reliable approach for delayed puberty.")
    ]),

    Med("med-testo-other", "Nasal gel (Natesto), pellets (Testopel) and buccal (Striant)", "Other testosterone forms: nasal three times a day, pellets under the skin, buccal no longer sold", MH, {
      uses: ul(["<strong>Natesto</strong>: nasal gel by metered pump, three times a day.", "<strong>Testopel</strong>: subcutaneous pellets implanted every 3-6 months.", "<strong>Striant SR</strong>: buccal tablet on the gum; <strong>no longer available in the US</strong>."]),
      moa: "<p>Testosterone absorbed through the nasal mucosa (Natesto), released slowly from fat (Testopel) or across the buccal mucosa (Striant).</p>",
      avoid: ul(["Same contraindications as all testosterone.", "Natesto: may not suit men with allergies or chronic nasal or sinus problems."]),
      se: ul(["Natesto: runny nose, nosebleeds, nasopharyngitis, sinusitis, nasal scabs.", "Testopel: pellet extrusion, infection, fibrosis.", "Striant: gum irritation and bitter taste."]),
      pearls: ul(["Natesto's big advantage: <strong>minimal risk of transfer</strong> to a partner or child; its drawback is frequent dosing.", "Testopel isn't routinely recommended: it needs a minor procedure and has less study data."]) + HY("Natesto = no transfer, but 3 times a day. Testopel = procedure. Striant = gone.")
    }, [
      Q("pearls", "A man with a toddler at home worries about AndroGel transfer. Which product avoids skin transfer?", ["Natesto nasal gel", "Testim gel", "Fortesta gel", "Axiron solution"], 0, "Nasal testosterone has minimal risk of transfer to a partner or child."),
      Q("se", "A man on Natesto has recurrent nosebleeds and scabs. What explains them?", ["Local nasal side effects of the gel", "Erythrocytosis from testosterone", "A pituitary tumor", "Hypertension from sodium retention"], 0, "Epistaxis, rhinorrhea and nasal scabs are Natesto's local adverse effects."),
      Q("se", "A man had Testopel placed and now has a pellet poking through the skin of his buttock. What is this?", ["Pellet extrusion", "Pulmonary oil microembolism", "Secondary exposure", "Gynecomastia"], 0, "Pellet extrusion, infection and fibrosis are Testopel's adverse events."),
      Q("uses", "A patient asks for Striant SR buccal tablets. What should you tell him?", ["It is no longer available in the US", "It is the first-line product", "It is a nasal spray", "It is a weekly injection"], 0, "Striant buccal testosterone is no longer sold in the US.")
    ]),

    Med("med-hcg", "Human chorionic gonadotropin (hCG)", "Acts like LH: makes the testes produce testosterone AND sperm, so it suits men who want fertility", MH, {
      uses: ul(["<strong>Secondary hypogonadism in a man who wants to be fertile</strong>: first step to induce spermatogenesis, under a fertility specialist.", "Raises both testosterone and sperm production."]),
      moa: "<p>hCG has the biologic activity of <strong>LH</strong> with a longer half-life: it stimulates the <strong>Leydig cells</strong> to make testosterone, keeping intratesticular testosterone high for sperm production.</p>",
      avoid: ul(["Primary hypogonadism: the testes themselves don't respond (standard teaching)."]),
      se: ul(["Injections (SC or IM) two to three times a week.", "Gynecomastia (standard teaching)."]),
      pearls: ul(["hCG is <strong>not an androgen</strong>: it makes the patient's own testes work.", "Counsel men of fertile age: exogenous testosterone suppresses LH and sperm; if they want children, hCG is the better path."]) + HY("Wants a baby + secondary hypogonadism = hCG, not testosterone.")
    }, [
      Q("uses", "A 28-year-old with Kallmann syndrome wants to start a family. Which treatment fits?", ["hCG injections under a fertility specialist", "Testosterone gel", "Testosterone undecanoate (Aveed)", "Finasteride (Proscar)"], 0, "hCG acts like LH, driving testosterone and sperm production in secondary hypogonadism."),
      Q("moa", "How does hCG raise testosterone?", ["It acts like LH on the Leydig cells", "It is converted to testosterone in the liver", "It blocks aromatase", "It blocks 5-alpha reductase"], 0, "hCG mimics LH with a longer half-life, stimulating Leydig cells."),
      Q("avoid", "Why does hCG fail in a man with primary testicular failure from mumps orchitis?", ["The testes can't respond to LH-like stimulation", "hCG is destroyed by the virus", "hCG only works in women", "His LH is already too low"], 0, "hCG works through the testes, so damaged testes can't respond.")
    ]),

    Guide("guide-testo", "Testosterone: who, which product, and follow-up", "Contraindications to check first and the follow-up schedule once on therapy", MH, [
      H.S("before", "Before starting", Tbl(["Check", "Why"], [
        ["Two low 8-10 AM total testosterones + symptoms", "Only treat true hypogonadism"],
        ["PSA and prostate exam", "PSA &gt; 4 (&gt; 3 high risk) or a nodule → urology first"],
        ["Hematocrit", "&gt; 50% = contraindicated"],
        ["Sleep apnea, heart failure, LUTS (post-void residual)", "Untreated sleep apnea, uncontrolled HF and severe LUTS are contraindications"],
        ["Fertility plans", "Wants children → hCG instead"]
      ])),
      H.S("which", "Which product", Tbl(["Product", "Key point"], [
        ["Gels (AndroGel, Testim, Fortesta) and Axiron solution", "<strong>First line</strong>; boxed warning for transfer to children"],
        ["Androderm patch", "Rash in up to a third"],
        ["Cypionate, enanthate IM", "Every 1-3 weeks; mood swings with peaks"],
        ["Aveed (undecanoate) IM", "Every 10 weeks; POME; REMS"],
        ["Natesto nasal", "No transfer; three times a day"],
        ["Testopel pellets", "Procedure; extrusion; not routine"]
      ])),
      H.S("follow", "Follow-up", ul(["Testosterone level <strong>2-3 months</strong> after starting or changing the dose, then every <strong>6-12 months</strong> once stable.",
        "<strong>Hematocrit</strong> at 3-6 months.", "<strong>PSA and prostate exam</strong> at 3 months and 1 year.", "Bone density every 2 years as needed; in primary hypogonadism, a normalized LH shows the dose is adequate; monitor cardiovascular risk."]) +
        HY("Testosterone follow-up: level 2-3 mo, Hct 3-6 mo, PSA 3 mo and 1 yr."))
    ], [
      Q("follow", "A 55-year-old started testosterone gel 3 months ago. Which pair of tests is due now?", ["Testosterone level and PSA with prostate exam", "Bone density and a renal ultrasound", "Semen analysis and karyotype", "Only a lipid panel"], 0, "Recheck the level at 2-3 months and PSA with a prostate exam at 3 months and 1 year."),
      Q("follow", "When should hematocrit be checked after starting testosterone?", ["At 3-6 months", "Only after 5 years", "Never", "Only if he has a headache"], 0, "Testosterone can cause erythrocytosis, so check Hct 3-6 months in."),
      Q("before", "A 60-year-old with symptoms of low testosterone has a PSA of 5.1. What comes first?", ["Urology referral before any testosterone", "Start Aveed now", "Start AndroGel and recheck PSA in a year", "Give hCG instead"], 0, "A PSA over 4 needs urologic evaluation before testosterone."),
      Q("follow", "In a man with primary hypogonadism on testosterone, which lab change shows the dose is adequate?", ["His LH returns to normal", "His FSH rises higher", "His PSA falls to zero", "His hematocrit rises above 55%"], 0, "In primary hypogonadism, normalization of LH shows adequate replacement.")
    ])
  ]);

  window.GU_MEDS_SEXUAL = L("meds-sexual", "Erectile and ejaculatory dysfunction", [

    Med("med-pde5", "PDE-5 inhibitors (sildenafil (Viagra), vardenafil (Levitra, Staxyn), tadalafil (Cialis), avanafil (Stendra))", "First-line ED drugs; never with nitrates", MH.concat(["Urology Disorders"]), {
      uses: ul(["<strong>First-line treatment of erectile dysfunction</strong>: effective, easy to use, few side effects; all four are about equally effective.",
        "Also helpful in <strong>premature ejaculation</strong> when ED coexists.", "Tadalafil (Cialis) is the only one with a <strong>daily low-dose</strong> option.", "<strong>Tadalafil</strong> is also FDA approved for <strong>BPH</strong>: a good first pick for a man with both (Urology Disorders)."]) +
        Tbl(["Drug", "Onset / duration", "Standout"], [
          ["Sildenafil (<strong>Viagra</strong>)", "30 min / 4 h", "PDE-6: blue vision; food slows it"],
          ["Vardenafil (<strong>Levitra</strong>; <strong>Staxyn</strong> dissolves on the tongue)", "30-60 min / 4-6 h", "Food slows Levitra"],
          ["Tadalafil (<strong>Cialis</strong>)", "45 min / <strong>24-36 h</strong>", "PDE-11: muscle aches; daily option"],
          ["Avanafil (<strong>Stendra</strong>)", "<strong>30 min</strong> (fastest) / 4-5 h", "Food doesn't matter"]
        ]),
      moa: "<p>PDE-5 normally breaks down <strong>cGMP</strong>. Blocking it keeps cGMP high in the corpora, so the nitric oxide signal from sexual stimulation relaxes smooth muscle longer → erection. <strong>They need sexual stimulation</strong> (NO release) to work.</p>",
      avoid: ul(["<strong>Nitrates</strong> (nitroglycerin, isosorbide): profound hypotension and deaths. Hold nitrates <strong>24 h</strong> after a PDE-5 inhibitor, <strong>48 h after tadalafil</strong>.", "Caution with antihypertensives (additive BP drop).", "Angina in a PDE-5 user: use a beta blocker or calcium channel blocker instead of nitrates."]),
      se: ul(["Headache and flushing (vasodilation).", "Hypotension: BP falls about 8-10 mmHg for about 4 hours.", "<strong>PDE-6</strong> (retina): blurred vision and blue-tinted vision (cyanopsia), mostly <strong>sildenafil</strong>.", "<strong>PDE-11</strong> (muscle): myalgia and back pain, mostly <strong>tadalafil</strong>."]),
      pearls: ul(["Teach: sexual stimulation is still needed; try <strong>5-8 doses</strong> before calling it a failure; avoid heavy alcohol; treat DM, HTN and lipids.", "One dose per day maximum for all.", "If response fades: switch PDE-5, higher dose, or combine sildenafil with alprostadil."]) +
        Mn("Memory", "Sildenafil = Sees blue. Cialis = Continuous (36 h, the weekend pill). Stendra = Speedy (30 min).") + HY("No PDE-5 with nitrates: 24 h, 48 h for tadalafil.")
    }, [
      Q("avoid", "A 66-year-old who took tadalafil (Cialis) last night has chest pain in the ED. When can he safely get nitroglycerin?", ["Not until 48 hours after the tadalafil", "Right away at a normal dose", "After 6 hours", "After 24 hours"], 0, "Tadalafil lasts 24-36 hours, so nitrates are held 48 hours after it."),
      Q("se", "A man notices everything looks blue-tinged after his ED pill. Which drug most likely?", ["Sildenafil (Viagra)", "Tadalafil (Cialis)", "Alprostadil (Caverject)", "Avanafil (Stendra)"], 0, "Sildenafil inhibits retinal PDE-6 most, causing cyanopsia."),
      Q("se", "A man on daily tadalafil (Cialis) has back pain and muscle aches. Why?", ["Tadalafil also inhibits PDE-11 in muscle", "Tadalafil causes kidney stones", "It is an allergic reaction", "It lowers testosterone"], 0, "Tadalafil is the PDE-11 culprit, causing myalgias."),
      Q("pearls", "A man says sildenafil failed after one try with no foreplay right after a heavy meal. What should you advise?", ["Use it with sexual stimulation, avoid big meals, try 5-8 doses", "Switch straight to a penile prosthesis", "Double the dose and take it daily", "Stop all ED treatment"], 0, "PDE-5s need stimulation, food slows sildenafil, and 5-8 tries are needed before calling failure."),
      Q("uses", "A man wants an ED pill that works for a whole weekend without timing it. Which fits?", ["Tadalafil (Cialis)", "Sildenafil (Viagra)", "Vardenafil (Levitra)", "Avanafil (Stendra)"], 0, "Tadalafil lasts 24-36 hours and also has a daily low-dose option."),
      Q("moa", "Why does a PDE-5 inhibitor do nothing without sexual stimulation?", ["It only preserves cGMP made after NO is released", "It needs testosterone to activate it", "It works only at night", "It blocks prostaglandin E1"], 0, "PDE-5 inhibitors slow cGMP breakdown, but stimulation must first release NO to make cGMP."),
      Q("uses", "A 63-year-old has moderate BPH symptoms and erectile dysfunction. Which PDE-5 inhibitor is FDA approved for BPH?", ["Tadalafil (Cialis)", "Sildenafil (Viagra)", "Vardenafil (Levitra)", "Avanafil (Stendra)"], 0, "Tadalafil carries the BPH approval and treats ED too.")
    ]),

    Med("med-alprostadil", "Alprostadil (Caverject, Edex, MUSE)", "Prostaglandin E1 injected into the penis or placed in the urethra; works without nitric oxide", MH.concat(["GU Emergencies"]), {
      uses: ul(["ED that fails or can't use PDE-5 inhibitors.", "<strong>Caverject and Edex</strong>: intracavernosal injection, the <strong>most effective</strong> drug for ED, but not first line because it's an injection.",
        "<strong>MUSE</strong>: intraurethral pellet, much less effective than injection."]),
      moa: "<p>Prostaglandin E1 activates adenylyl cyclase → more <strong>cAMP</strong> → less calcium in smooth muscle → the corpora and penile arteries dilate. It <strong>doesn't need nitric oxide</strong>, so it can work when the NO pathway is damaged (diabetes, after radical prostatectomy).</p>",
      avoid: ul(["Limits on frequency: Caverject/Edex no more than once a day and three times a week; MUSE no more than twice a day.", "Risk of priapism (standard caution)."]),
      se: ul(["Injection: <strong>penile pain</strong>, plaques and fibrosis at the site, <strong>priapism</strong>, hematoma and bruising; many stop within a year.", "Intraurethral: urethral pain, urethral stricture and trouble voiding."]),
      pearls: ul(["Injection technique: small needle, into one lateral side of the proximal third of the shaft at a right angle, alternate sides, press 5 minutes.", "MUSE: void first, then insert the applicator into the urethra.", "Most men who failed sildenafil improve with injected alprostadil."]) +
        Mn("Memory", "MUSE goes in the Urethra. Caverject goes in the Cavernosa.") + HY("Alprostadil = PGE1 → cAMP, no NO needed. Watch for priapism.")
    }, [
      Q("moa", "A 62-year-old had a radical prostatectomy that damaged his nerves; PDE-5 inhibitors failed. Why might alprostadil still work?", ["It raises cAMP without needing nitric oxide", "It replaces testosterone", "It repairs the cavernous nerves", "It blocks PDE-6"], 0, "Alprostadil acts through PGE1 and cAMP, bypassing the NO pathway."),
      Q("uses", "Which alprostadil product is placed in the urethra?", ["MUSE", "Caverject", "Edex", "Stendra"], 0, "MUSE is the intraurethral alprostadil pellet."),
      Q("se", "A man using Caverject has an erection lasting 5 hours. What is this?", ["Priapism, an emergency", "A normal response to the drug", "A sign he needs more drug", "Peyronie disease"], 0, "Priapism is a known risk of intracavernosal alprostadil."),
      Q("se", "After several months of injections, a man feels a firm plaque on the side of his penis. What caused it?", ["Fibrosis at the injection site", "A testicular tumor", "A urethral stricture", "Secondary testosterone exposure"], 0, "Plaques and fibrosis at the injection site are adverse effects of intracavernosal alprostadil."),
      Q("se", "A man using MUSE has burning in the urethra and now struggles to void. Why?", ["Intraurethral alprostadil can cause pain and stricture", "MUSE causes kidney stones", "MUSE raises the PSA", "MUSE causes priapism only"], 0, "Urethral pain and stricture are the intraurethral form's adverse effects."),
      Q("se", "A 58-year-old who injects Caverject for ED has a painful erection lasting 6 hours, and ice packs failed. What is the ED treatment with urology?", ["Corporal aspiration with phenylephrine", "Another Caverject dose", "Sildenafil (Viagra) by mouth", "Watchful waiting overnight"], 0, "Priapism from ED therapy is treated by aspirating the corpus cavernosum and injecting an alpha agonist.")
    ]),

    Med("med-pe-drugs", "Premature ejaculation drugs (paroxetine (Paxil), other SSRIs, lidocaine-prilocaine spray)", "SSRIs (paroxetine first) and topical anesthetics delay ejaculation", MH, {
      uses: ul(["<strong>Premature ejaculation</strong>: mainstays are <strong>SSRIs</strong>, <strong>topical anesthetics</strong> and psychotherapy when psychological or relationship factors play a part.",
        "<strong>Paroxetine (Paxil) is first line</strong>; other SSRIs such as sertraline (Zoloft) also work.", "Add a PDE-5 inhibitor if ED coexists."]),
      moa: "<p>SSRIs raise serotonin, which delays ejaculation. <strong>Lidocaine-prilocaine spray</strong> on the glans 5 minutes before intercourse reduces sensation, improving latency, control and satisfaction.</p>",
      avoid: ul(["The same SSRIs that treat PE <strong>lower libido</strong> in others.", "Usual SSRI cautions (standard teaching)."]),
      se: ul(["SSRIs: decreased libido, delayed ejaculation, nausea (standard teaching).", "Topical anesthetic: numbness (standard teaching)."]),
      pearls: ul(["When an SSRI is causing low libido or other sexual problems: try a lower dose or switch to <strong>bupropion (Wellbutrin)</strong> or <strong>mirtazapine (Remeron)</strong>, which are less likely to cause them."]) +
        HY("PE: paroxetine first; lidocaine-prilocaine spray 5 min before. SSRI killing libido → bupropion or mirtazapine.")
    }, [
      Q("uses", "A 30-year-old has lifelong premature ejaculation with no ED. Which drug is first line?", ["Paroxetine (Paxil)", "Sildenafil (Viagra)", "Testosterone gel", "Alprostadil (MUSE)"], 0, "SSRIs are the mainstay, and paroxetine is first line."),
      Q("pearls", "A 35-year-old on sertraline (Zoloft) for depression has lost interest in sex. Which antidepressant switch is less likely to do this?", ["Bupropion (Wellbutrin)", "Paroxetine (Paxil)", "Fluoxetine (Prozac)", "Citalopram (Celexa)"], 0, "Bupropion and mirtazapine are less likely to cause sexual side effects."),
      Q("uses", "How is lidocaine-prilocaine spray used for premature ejaculation?", ["On the glans 5 minutes before intercourse", "Swallowed an hour before", "Injected into the shaft", "Sprayed in the nose daily"], 0, "The topical spray is applied to the glans shortly before sex."),
      Q("uses", "A 50-year-old has both premature ejaculation and erectile dysfunction. What should be part of his treatment?", ["A PDE-5 inhibitor", "Finasteride (Proscar)", "Testosterone undecanoate (Aveed)", "Ketorolac (Toradol)"], 0, "PDE-5 inhibitors help PE when ED coexists.")
    ]),

    Guide("guide-ed", "ED: drugs that cause it and the treatment ladder", "Which drug classes cause ED, and how treatment steps up", MH, [
      H.S("cause", "Drugs that cause ED", Tbl(["Class", "How"], [
        ["Anticholinergics (antihistamines, TCAs, antiparkinson, phenothiazines)", "Anticholinergic activity"],
        ["Dopamine antagonists", "Raise prolactin → less testosterone → low libido"],
        ["Estrogens, antiandrogens", "Suppress testosterone-driven libido"],
        ["CNS depressants", "Blunt psychogenic stimuli"],
        ["<strong>Diuretics and antihypertensives</strong>", "Less arterial flow to the corpora"],
        ["Other: 5-alpha reductase inhibitors, lithium, gemfibrozil, interferon, MAOIs", "Various"]
      ])),
      H.S("ladder", "The ED ladder", ul(["Lifestyle changes and treating risk factors (DM, HTN, lipids, smoking, alcohol) for everyone.",
        "<strong>PDE-5 inhibitor</strong> first line (never with nitrates).", "Then a <strong>vacuum erection device</strong> or <strong>alprostadil</strong> (intracavernosal most effective; intraurethral MUSE).",
        "Then a <strong>penile prosthesis</strong>; revascularization only for select young men with an arterial injury (standard teaching)."]) + HY("Pill → pump or alprostadil → prosthesis."))
    ], [
      Q("cause", "A 58-year-old started a thiazide and a beta blocker for hypertension and now has ED. How do these drugs cause it?", ["They reduce arterial flow to the corpora", "They raise prolactin", "They are anticholinergic", "They block 5-alpha reductase"], 0, "Diuretics and antihypertensives reduce blood flow to the corpora."),
      Q("cause", "A man on an antipsychotic dopamine antagonist has low libido and ED. What is the mechanism?", ["High prolactin suppressing testosterone", "Low blood flow to the penis", "Damage to the cavernous nerves", "Excess nitric oxide"], 0, "Dopamine antagonists raise prolactin, which lowers testosterone and libido."),
      Q("ladder", "A 60-year-old's ED didn't respond to adequate trials of two PDE-5 inhibitors. What is the next step?", ["A vacuum device or alprostadil", "A penile prosthesis right away", "Testosterone in every case", "Nitroglycerin paste"], 0, "After PDE-5 failure, the next rung is a vacuum device or alprostadil, then a prosthesis.")
    ])
  ]);
}());
