/*
  Medications: Urology Disorders drugs (GU Medications tool): bladder drugs for incontinence and
  neurogenic bladder, plus the BPH alpha-blockers. Tamsulosin, the 5-ARIs and the PDE-5 inhibitors live
  in their existing files with a Urology Disorders tag. Source: urology-disorders slides 20-22, 35, 40-48,
  60-61, 90-109. No doses (no LO asks for them). Only append questions.
*/
(function () {
  "use strict";
  var H = window.DiseaseContent, M = window.MedContent;
  var Tbl = H.Tbl, HY = H.HY, Mn = H.Mn, Q = H.Q, L = H.L, Med = M.Med, Guide = M.Guide, ul = M.ul;
  var UD = ["Urology Disorders"];

  window.GU_MEDS_BLADDER = L("meds-bladder", "Bladder drugs (incontinence and neurogenic bladder)", [

    Med("med-oxybutynin", "Oxybutynin (Ditropan, Ditropan XL; Oxytrol patch; gel)", "The original OAB antimuscarinic; oral tablet, gel and patch", UD, {
      uses: ul(["<strong>Urgency incontinence and overactive bladder</strong> after behavioral therapy (second line).", "Spastic neurogenic bladder: calms involuntary contractions."]),
      moa: "<p>Blocks <strong>muscarinic (M3) receptors</strong> on the detrusor, so involuntary contractions fall and the bladder stores more.</p>",
      avoid: ul(["Uncontrolled tachyarrhythmia, <strong>myasthenia gravis</strong>, <strong>gastric retention</strong>, <strong>narrow-angle glaucoma</strong>.", "Urinary retention or a high PVR.", "Older adults with memory problems: potent antimuscarinics are linked to <strong>dementia</strong>."]),
      se: ul(["Oral: <strong>dry mouth</strong> (very common), constipation, dizziness, drowsiness, nausea.", "Patch: <strong>application-site itching</strong>; much less dry mouth."]),
      pearls: ul(["The <strong>patch (Oxytrol)</strong> bypasses first-pass liver metabolism, so less dry mouth; it is <strong>available OTC</strong>.", "Follow up in 4-6 weeks for effect, side effects and retention; full effect can take 4-12 weeks."]) +
        Mn("Memory", "Antimuscarinic: dry as a bone, blind as a bat, red as a beet, mad as a hatter, full as a flask.") + HY("Oxybutynin = Oxytrol patch = less dry mouth, OTC.")
    }, [
      Q("se", "A 67-year-old woman on oral oxybutynin (Ditropan) quit because her mouth was always dry. Which form causes much less dry mouth?", ["The transdermal patch (Oxytrol)", "A higher oral dose", "An IV form", "A rectal suppository"], 0, "The patch avoids first-pass metabolism, so dry mouth is much less."),
      Q("avoid", "A 70-year-old with urgency leaks has narrow-angle glaucoma. Why avoid oxybutynin (Ditropan)?", ["Antimuscarinics can trigger angle closure", "It raises blood pressure", "It causes hyperkalemia", "It shrinks the prostate"], 0, "Pupil dilation from muscarinic blockade can close a narrow angle."),
      Q("se", "A woman using the Oxytrol patch has an itchy red square on her abdomen. What is it?", ["An application-site reaction", "Shingles", "A drug allergy needing epinephrine", "Contact with the reservoir fluid"], 0, "Local itching is the patch's most common side effect."),
      Q("pearls", "Which OAB antimuscarinic product can be bought over the counter?", ["Oxybutynin patch (Oxytrol)", "Solifenacin (Vesicare)", "Mirabegron (Myrbetriq)", "Darifenacin (Enablex)"], 0, "The oxybutynin patch is available OTC.")
    ]),

    Med("med-oab-antimuscarinics", "Other OAB antimuscarinics (tolterodine (Detrol), trospium (Sanctura), fesoterodine (Toviaz), darifenacin (Enablex), solifenacin (Vesicare))", "Newer antimuscarinics for overactive bladder; know QT and kidney differences", UD, {
      uses: ul(["Urgency incontinence and OAB, second line after bladder training.", "BPH with storage symptoms and a <strong>low PVR</strong>, added to an alpha-blocker."]),
      moa: "<p>Block <strong>M3</strong> on the detrusor; also relax the internal sphincter area less than they calm the detrusor.</p>",
      avoid: ul(["Same four contraindications as oxybutynin: uncontrolled tachyarrhythmia, myasthenia gravis, gastric retention, narrow-angle glaucoma.", "High PVR or retention."]),
      se: ul(["Dry mouth, constipation, blurred vision, confusion.", "<strong>Solifenacin and tolterodine modestly prolong QT</strong>."]) +
        Tbl(["Drug", "Brand", "Note"], [["Tolterodine", "Detrol, Detrol LA", "QT"], ["Trospium", "Sanctura", "adjust for kidneys only"], ["Fesoterodine", "Toviaz", "prodrug of tolterodine's active form (standard teaching)"], ["Darifenacin", "Enablex", "M3 selective (standard teaching)"], ["Solifenacin", "Vesicare", "QT"]]),
      pearls: ul(["Watch the total anticholinergic load: other anticholinergic drugs add up.", "If one fails or isn't tolerated, try another antimuscarinic or mirabegron; combination is an option."]) + HY("QT: Solifenacin and Tolterodine. Kidneys only: Trospium.")
    }, [
      Q("se", "A 68-year-old woman on sotalol with a long QT needs an OAB drug. Which two antimuscarinics should be avoided?", ["Solifenacin (Vesicare) and tolterodine (Detrol)", "Trospium (Sanctura) and darifenacin (Enablex)", "Fesoterodine (Toviaz) and trospium (Sanctura)", "Darifenacin (Enablex) and fesoterodine (Toviaz)"], 0, "Solifenacin and tolterodine modestly prolong the QT interval."),
      Q("pearls", "What is the generic name of Toviaz?", ["Fesoterodine", "Tolterodine", "Trospium", "Darifenacin"], 0, "Toviaz is fesoterodine."),
      Q("pearls", "What is the generic name of Enablex?", ["Darifenacin", "Solifenacin", "Fesoterodine", "Oxybutynin"], 0, "Enablex is darifenacin."),
      Q("avoid", "A man with myasthenia gravis has urgency incontinence. Is tolterodine (Detrol) a good choice?", ["No, antimuscarinics are contraindicated in myasthenia gravis", "Yes, it is the drug of choice", "Yes, if taken at night", "No, because it raises blood pressure"], 0, "Blocking acetylcholine worsens myasthenia gravis."),
      Q("uses", "A man on tamsulosin still has urgency and frequency with a PVR of 25 mL. Which drug can be added?", ["Solifenacin (Vesicare)", "Bethanechol (Urecholine)", "Pseudoephedrine", "Terazosin (Hytrin)"], 0, "An antimuscarinic can be added for storage symptoms when the PVR is low.")
    ]),

    Med("med-mirabegron", "Mirabegron (Myrbetriq)", "Beta-3 agonist for OAB without anticholinergic effects; watch blood pressure", UD, {
      uses: ul(["Urgency incontinence and OAB, second line (alternative to antimuscarinics).", "Good when antimuscarinics are contraindicated (glaucoma, myasthenia) or memory is a concern."]),
      moa: "<p>Stimulates <strong>beta-3 receptors</strong> on the detrusor, relaxing it during filling so the bladder holds more.</p>",
      avoid: ul(["<strong>Uncontrolled hypertension</strong>."]),
      se: ul(["<strong>Raised blood pressure</strong>, headache, UTI symptoms (standard teaching for the last two)."]),
      pearls: ul(["No anticholinergic side effects, so no dry mouth or dementia signal.", "Follow up in 4-6 weeks; full effect can take up to 12 weeks."]) + HY("Myrbetriq = beta-3 = relax the bladder; check BP.")
    }, [
      Q("avoid", "A 74-year-old with OAB has a blood pressure of 176/100 despite two drugs. Which OAB drug should be avoided?", ["Mirabegron (Myrbetriq)", "Trospium (Sanctura)", "Oxybutynin patch (Oxytrol)", "Fesoterodine (Toviaz)"], 0, "Mirabegron can raise blood pressure."),
      Q("moa", "How does mirabegron (Myrbetriq) help urgency incontinence?", ["Stimulates beta-3 receptors to relax the detrusor", "Blocks M3 receptors on the detrusor", "Blocks alpha-1 receptors at the bladder neck", "Raises urethral sphincter tone"], 0, "Beta-3 stimulation relaxes the bladder during filling."),
      Q("uses", "An 83-year-old with early dementia and urgency leaks failed bladder training. Which drug fits best?", ["Mirabegron (Myrbetriq)", "Oxybutynin (Ditropan)", "Tolterodine (Detrol)", "Darifenacin (Enablex)"], 0, "Mirabegron avoids the anticholinergic burden on memory.")
    ]),

    Med("med-botox-bladder", "OnabotulinumtoxinA (Botox) into the detrusor", "Urology procedure for refractory urgency incontinence", UD, {
      uses: ul(["<strong>Refractory urgency incontinence</strong> after behavior and drugs fail (third line, by urology).", "Neurogenic bladder with urge incontinence."]),
      moa: "<p>Blocks acetylcholine release at the nerve endings in the detrusor, so it contracts less (standard teaching). Injected into the bladder wall through a cystoscope.</p>",
      avoid: ul(["A patient <strong>unwilling or unable to self-catheterize</strong>.", "Active UTI (standard teaching)."]),
      se: ul(["<strong>Urinary retention</strong> needing self-catheterization.", "UTI (standard teaching)."]),
      pearls: ul(["Other third-line options: percutaneous tibial nerve stimulation (PTNS) and sacral neuromodulation.", "Last resort for urgency: indwelling catheter."]) + HY("Botox: must be willing to self-cath.")
    }, [
      Q("avoid", "A 70-year-old woman with refractory urgency leaks refuses to ever self-catheterize. Why is Botox a poor fit?", ["It can cause retention that needs self-catheterization", "It causes stress incontinence", "It must be taken daily", "It raises blood pressure"], 0, "A weakened detrusor may not empty after Botox."),
      Q("uses", "Where in the treatment ladder does intradetrusor Botox fit for urgency incontinence?", ["Third line, after behavior and drugs fail", "First line for everyone", "Before bladder training", "Only for stress incontinence"], 0, "Botox is a urology option for refractory cases."),
      Q("moa", "How is Botox given for urgency incontinence?", ["Injected into the detrusor through a cystoscope", "As a daily pill", "As a skin patch", "Injected into the thigh muscle"], 0, "It is injected into the bladder wall during cystoscopy.")
    ]),

    Med("med-bethanechol", "Bethanechol (Urecholine)", "Cholinergic agonist that helps a hypotonic bladder squeeze", UD, {
      uses: ul(["<strong>Flaccid (hypotonic) neurogenic bladder</strong>: may help complete emptying."]),
      moa: "<p>Stimulates <strong>muscarinic receptors</strong> on the detrusor, so it contracts.</p>",
      avoid: ul(["Outlet obstruction: squeezing against a blocked outlet raises pressure (standard teaching).", "Asthma, bradycardia, peptic ulcer (standard teaching)."]),
      se: ul(["Cholinergic effects: sweating, salivation, cramps, diarrhea, slow heart rate (standard teaching)."]),
      pearls: ul(["Drugs are generally <strong>ineffective for detrusor underactivity</strong> in chronic retention; catheterization is the mainstay."]) + HY("Bethanechol = Bladder squeeze (muscarinic agonist).")
    }, [
      Q("moa", "Which receptor does bethanechol (Urecholine) stimulate?", ["Muscarinic receptors on the detrusor", "Beta-3 receptors", "Alpha-1 receptors", "Nicotinic receptors at the sphincter"], 0, "Muscarinic stimulation makes the detrusor contract."),
      Q("uses", "A woman with a flaccid neurogenic bladder after a sacral injury has a high PVR. Which drug may help her empty?", ["Bethanechol (Urecholine)", "Oxybutynin (Ditropan)", "Mirabegron (Myrbetriq)", "Duloxetine (Cymbalta)"], 0, "Bethanechol helps a hypotonic bladder squeeze."),
      Q("se", "A man starting bethanechol has sweating, drooling and cramps. Why?", ["Cholinergic stimulation", "Alpha blockade", "Beta-3 stimulation", "An allergy to the dye"], 0, "Muscarinic agonists cause these cholinergic effects (standard teaching).")
    ]),

    Med("med-duloxetine-sui", "Duloxetine (Cymbalta) for stress incontinence", "Off-label SNRI option for stress leaks, best with coexisting depression", UD, {
      uses: ul(["<strong>Stress incontinence</strong> off label, best for a patient who also has <strong>depression</strong>. No drug is FDA approved for stress incontinence."]),
      moa: "<p>Blocks reuptake of serotonin and norepinephrine in the sacral cord (Onuf's nucleus), raising <strong>pudendal nerve</strong> tone to the external sphincter (standard teaching detail).</p>",
      avoid: ul(["Liver disease and heavy alcohol use; MAOIs (standard teaching)."]),
      se: ul(["Nausea, dry mouth, insomnia, dizziness (standard teaching)."]),
      pearls: ul(["Alpha-adrenergic agonists are <strong>no longer recommended</strong> for stress incontinence.", "First line is still pelvic floor training."]) + HY("SUI + depression = duloxetine (off label).")
    }, [
      Q("uses", "A 53-year-old woman with stress leaks and depression wants one pill for both. Which fits?", ["Duloxetine (Cymbalta)", "Oxybutynin (Ditropan)", "Mirabegron (Myrbetriq)", "Pseudoephedrine"], 0, "Duloxetine raises sphincter tone and treats depression."),
      Q("pearls", "Is duloxetine FDA approved for stress incontinence?", ["No, no drug is FDA approved for it", "Yes, it is the only approved drug", "Yes, with an alpha agonist", "Only in men"], 0, "Drug treatment of stress leaks is off label."),
      Q("moa", "How does duloxetine (Cymbalta) help stress incontinence?", ["Raises pudendal nerve tone to the external sphincter", "Relaxes the detrusor via beta-3", "Blocks M3 on the detrusor", "Shrinks the prostate"], 0, "More serotonin and norepinephrine in the sacral cord strengthens the sphincter.")
    ]),

    Med("med-alpha-blockers-bph", "Alpha-1 blockers for BPH (terazosin (Hytrin), doxazosin (Cardura), alfuzosin (Uroxatral), silodosin (Rapaflo); prazosin (Minipress) not recommended)", "Most prescribed BPH drugs; fast relief by relaxing prostate smooth muscle", UD, {
      uses: ul(["<strong>BPH with bothersome LUTS</strong>: the most commonly prescribed class.", "Neurogenic bladder with a tight outlet: relax the sphincter to lower pressure."]) +
        Tbl(["Generation", "Drugs", "Key point"], [["1st", "phenoxybenzamine, phentolamine", "also alpha-2: tachycardia, not used for BPH"], ["2nd", "terazosin (Hytrin), doxazosin (Cardura)", "non-uroselective: first-dose syncope"], ["3rd", "tamsulosin (Flomax), alfuzosin (Uroxatral), silodosin (Rapaflo)", "uroselective alpha-1A, any time of day"]]),
      moa: "<p>Block <strong>alpha-1 receptors</strong> in the prostate stroma, capsule and bladder neck, so the smooth muscle relaxes and the urethra opens (dynamic obstruction).</p>",
      avoid: ul(["Orthostatic hypotension; caution with <strong>PDE-5 inhibitors</strong> (additive hypotension).", "Planned <strong>cataract surgery</strong>: tell the surgeon (floppy iris)."]),
      se: ul(["<strong>Orthostatic hypotension</strong> and dizziness; <strong>first-dose syncope</strong> with terazosin and doxazosin.", "<strong>Intraoperative floppy iris syndrome</strong>.", "<strong>Ejaculatory dysfunction</strong> (retrograde or less volume)."]),
      pearls: ul(["2nd generation: start at <strong>bedtime</strong> and titrate slowly over weeks.", "All alpha-blockers have about the <strong>same efficacy</strong>; they relieve symptoms better and faster than 5-ARIs.", "Don't rely on one alpha-blocker to treat both hypertension and BPH.", "Prazosin's short half-life needs repeated dosing, so it isn't recommended."]) +
        Mn("Memory", "-osin = open the outlet. Terazosin and doxazosin: Take at night, Don't faint.") + HY("Alpha-blocker: days to work, orthostasis, floppy iris, ejaculation.")
    }, [
      Q("se", "A 69-year-old man takes his first dose of doxazosin (Cardura) in the morning and faints an hour later. What went wrong?", ["2nd-generation alpha-blockers should start at bedtime and be titrated", "He is allergic to doxazosin", "Doxazosin causes hypoglycemia", "He needed a higher dose"], 0, "First-dose syncope is classic with terazosin and doxazosin."),
      Q("pearls", "What is the brand name of alfuzosin?", ["Uroxatral", "Rapaflo", "Cardura", "Hytrin"], 0, "Alfuzosin is sold as Uroxatral."),
      Q("avoid", "A man on silodosin (Rapaflo) is scheduled for cataract surgery. What must the surgeon know?", ["He is at risk of floppy iris syndrome", "He needs his dose doubled", "He has glaucoma", "He is at risk of hyperkalemia"], 0, "Alpha-blockers cause intraoperative floppy iris syndrome."),
      Q("moa", "Why are 1st-generation alpha-blockers like phenoxybenzamine not used for BPH?", ["They also block alpha-2, causing tachycardia and arrhythmias", "They only work in women", "They shrink the prostate too much", "They cause hyperkalemia"], 0, "Alpha-2 blockade causes reflex tachycardia."),
      Q("uses", "A man with BPH has hypertension controlled on doxazosin (Cardura) alone. What is the recommended approach?", ["Treat the hypertension with its own drug", "Use doxazosin for both forever", "Stop all BP drugs", "Switch to prazosin for both"], 0, "One alpha-blocker shouldn't be relied on for both conditions.")
    ]),

    Guide("guide-oab-ladder", "Urgency incontinence and OAB: which treatment when", "The step ladder and how to pick between antimuscarinics and mirabegron", UD, [
      H.S("ladder", "The ladder", Tbl(["Step", "What"], [["1", "Behavior: bladder training, pelvic floor exercises, less caffeine, fluid timing"], ["2", "Drug: antimuscarinic OR mirabegron (Myrbetriq); follow up 4-6 weeks"], ["3", "Refer: intradetrusor Botox (must accept self-catheterization), PTNS, sacral neuromodulation"], ["4", "Last resort: indwelling catheter"]]) + HY("Behavior → drug → urology → catheter.")),
      H.S("pick", "Antimuscarinic or mirabegron?", Tbl(["Patient", "Choose"], [["Narrow-angle glaucoma, myasthenia, gastric retention, uncontrolled tachyarrhythmia", "Mirabegron"], ["Memory problems, frail elder", "Mirabegron"], ["Uncontrolled hypertension", "Antimuscarinic"], ["Long QT", "Avoid solifenacin and tolterodine"], ["Bothered by dry mouth on oral oxybutynin", "Oxybutynin patch"]]))
    ], [
      Q("ladder", "A woman with urgency leaks hasn't tried any treatment yet. What comes first?", ["Bladder training and pelvic floor exercises", "Solifenacin (Vesicare)", "Botox", "Sacral neuromodulation"], 0, "Behavior is first line."),
      Q("pick", "A woman with urgency leaks has both narrow-angle glaucoma and uncontrolled hypertension. What is the best plan?", ["Behavioral therapy and referral, since both drug classes are a problem", "Oxybutynin (Ditropan)", "Mirabegron (Myrbetriq)", "Tolterodine (Detrol)"], 0, "Glaucoma rules out antimuscarinics and uncontrolled hypertension rules out mirabegron."),
      Q("ladder", "After two OAB drugs fail, what is the next step?", ["Refer for Botox, PTNS or sacral neuromodulation", "Indwelling catheter right away", "A mid-urethral sling", "Stop all treatment"], 0, "Refractory urgency goes to urology for third-line options.")
    ]),

    Guide("guide-bph-which", "BPH: which drug when", "Matching the BPH drug or combination to the man in front of you", UD, [
      H.S("pick", "Pick the drug", Tbl(["Man", "Choose"], [["Bothersome LUTS, wants fast relief", "Alpha-1 blocker"], ["Prostate over 50-60 g, wants to slow progression", "5-ARI (finasteride (Proscar), dutasteride (Avodart))"], ["BPH plus ED", "Tadalafil (Cialis), FDA approved for BPH"], ["Severe (IPSS 20 or more), big gland", "Alpha-1 blocker + 5-ARI"], ["BPH + ED, big gland", "Tadalafil + 5-ARI"], ["Storage symptoms on an alpha-blocker, low PVR", "Add an anticholinergic"]]) + HY("Relax it fast (alpha), shrink it slow (5-ARI).")),
      H.S("compare", "Alpha-1 blockers and 5-ARIs side by side", Tbl(["", "Alpha-1 blocker", "5-ARI"], [["Peak onset", "Days to weeks", "Up to 6 months"], ["Prostate size", "No change", "Shrinks about a quarter"], ["PSA", "No change", "About halved"], ["Progression", "Not slowed", "Slowed"], ["Sexual side effects", "Ejaculatory problems", "More: libido, ED, ejaculation"], ["Cardiovascular", "Orthostasis", "None"]])),
      H.S("worse", "Drugs that worsen BPH symptoms", ul(["<strong>Alpha-1 agonists</strong> (pseudoephedrine, phenylephrine): tighten the outlet.", "<strong>Anticholinergics</strong> (antihistamines, TCAs, phenothiazines): weaken the detrusor.", "<strong>Diuretics</strong>, caffeine, alcohol: more urine.", "<strong>Cholinesterase inhibitors</strong> for dementia: frequency and urgency."]))
    ], [
      Q("pick", "A 62-year-old has moderate BPH symptoms and a 35 g prostate. He wants relief this month. Which drug fits?", ["An alpha-1 blocker", "A 5-ARI", "Bethanechol (Urecholine)", "Mirabegron alone"], 0, "Alpha-blockers work in days and suit a small gland."),
      Q("compare", "Which BPH drug class causes cardiovascular side effects like orthostasis?", ["Alpha-1 blockers", "5-ARIs", "Neither", "Both equally"], 0, "Alpha-1 blockade relaxes blood vessels."),
      Q("worse", "A man with BPH starts donepezil for dementia and now has more frequency. Why?", ["Cholinesterase inhibitors raise bladder contractions", "Donepezil tightens the prostate", "Donepezil causes diuresis", "Donepezil causes a UTI"], 0, "More acetylcholine drives detrusor activity."),
      Q("pick", "A 66-year-old with a 70 g prostate and ED wants a combination. Which pair fits?", ["Tadalafil (Cialis) plus a 5-ARI", "Sildenafil plus terazosin", "Oxybutynin plus bethanechol", "Two 5-ARIs"], 0, "Tadalafil treats ED and BPH while the 5-ARI shrinks the gland.")
    ])
  ]);
}());
