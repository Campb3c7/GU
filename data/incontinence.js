/* Incontinence (Palmer, "Urologic Conditions with Pharm", Mon 12/7; part of the Urology Disorders class).
   Learn/Test/Apply, one section per syllabus objective, from the deck (source-material/text/urology-disorders.md,
   slides 3-50). Anything not on the slides is marked "(standard teaching)". No doses or prevalence statistics are
   tested (no LO asks). Brand + generic names for drugs.
   q(prompt, answer, [3 wrong], why, card) builds a question with the answer first; app.js shuffles choices.
   Objective ids are progress keys: never rename. Only append questions. */
(function () {
  "use strict";
  function q(prompt, answer, wrong, why, card) {
    var o = { prompt: prompt, choices: [answer].concat(wrong), correct: 0, explanation: why };
    if (card != null) o.card = card;
    return o;
  }
  var TYPES = "<table><tr><th>Type</th><th>What fails</th><th>Leaks when</th></tr>" +
    "<tr><td><b>Stress</b></td><td>Urethra / sphincter (hypermobility, intrinsic sphincter deficiency)</td><td>Cough, sneeze, laugh, exertion: rising abdominal pressure, NO bladder contraction</td></tr>" +
    "<tr><td><b>Urgency</b></td><td>Detrusor <b>over</b>activity (uninhibited contractions)</td><td>Right after a sudden urge, often on the way to the bathroom</td></tr>" +
    "<tr><td><b>Overflow</b></td><td>Detrusor <b>under</b>activity and/or bladder outlet obstruction</td><td>Dribbling, continuous leak, bedwetting in men, leaks with position change</td></tr>" +
    "<tr><td><b>Mixed</b></td><td>Stress + urgency together</td><td>Both: cough AND sudden urges, running water, sleeping</td></tr>" +
    "<tr><td>Functional (notes)</td><td>Bladder fine; the body can't get to the toilet in time</td><td>Physical disability, slow mobility</td></tr></table>";
  var MEDS = "<table><tr><th>Drug</th><th>Effect on the bladder</th><th>Result</th></tr>" +
    "<tr><td>1st-generation antihistamines (diphenhydramine (Benadryl), hydroxyzine)</td><td>↓ detrusor contractility (anticholinergic)</td><td>Retention</td></tr>" +
    "<tr><td>Decongestants (pseudoephedrine (Sudafed), phenylephrine)</td><td>↑ sphincter tone (alpha agonist)</td><td>Retention</td></tr>" +
    "<tr><td>Opioids (codeine, oxycodone, morphine)</td><td>↓ sensation of fullness + ↑ sphincter tone</td><td>Retention</td></tr>" +
    "<tr><td>Benzodiazepines (temazepam, clonazepam, alprazolam)</td><td>Muscle relaxant: ↓ detrusor contractility</td><td>Retention</td></tr>" +
    "<tr><td>Antimuscarinics (oxybutynin, tolterodine, darifenacin, fesoterodine)</td><td>↓ detrusor contractility</td><td>Treat urgency; can cause retention</td></tr>" +
    "<tr><td>ACE inhibitors</td><td>↓ contractility; chronic cough</td><td>Cough worsens stress leaks</td></tr>" +
    "<tr><td>Alpha agonists</td><td>↑ sphincter tone</td><td>Retention</td></tr>" +
    "<tr><td>Alpha-1 blockers (tamsulosin (Flomax))</td><td>↓ sphincter tone</td><td>Leakage (helps BPH emptying)</td></tr>" +
    "<tr><td>Antiarrhythmics (disopyramide, flecainide)</td><td>↓ detrusor contractility</td><td>Retention</td></tr>" +
    "<tr><td>Diuretics</td><td>↑ urine production and contractility</td><td>Frequency, urgency leaks</td></tr>" +
    "<tr><td>TCAs (amitriptyline)</td><td>↓ detrusor contractility (anticholinergic)</td><td>Retention</td></tr>" +
    "<tr><td>SNRIs (duloxetine (Cymbalta))</td><td>↑ sphincter tone</td><td>Less stress leakage</td></tr>" +
    "<tr><td>Skeletal muscle relaxants</td><td>↓ contractility</td><td>Retention</td></tr>" +
    "<tr><td>Oral estrogens</td><td>↑ urinary incontinence</td><td>Leakage</td></tr>" +
    "<tr><td>Beta-3 agonist (mirabegron (Myrbetriq))</td><td>↓ contractility (detrusor relaxes)</td><td>Treat urgency</td></tr></table>" +
    "<p>Alcohol ↓ contractility; caffeine ↑ contractility and urine production (UpToDate chart on slide 22).</p>";

  window.GU_OBJECTIVES = window.GU_OBJECTIVES || {};
  window.GU_OBJECTIVES["incontinence"] = [
    /* ------------------------------------------------------------ 1 */
    {
      id: "01-be-able-to-recall-and-recognize",
      title: "1. Risk factors and the most common causes of incontinence",
      description: "Be able to recall and recognize the risk factors and most common causes of incontinence for both males and females.",
      cards: [
        { title: "The four main types (plus functional)", highYield: true, html:
          "<p><b>Urinary incontinence</b> = the involuntary leakage of urine. Common, undertreated: patients are embarrassed, don't know treatment exists, or fear surgery. Men are about half as likely as women to seek help.</p>" + TYPES +
          "<div class=\"box-hy\"><span class=\"lbl\">In a nutshell</span><b>Stress</b> = urethra/sphincter. <b>Urge</b> = detrusor too active. <b>Overflow</b> = detrusor too weak and/or outlet blocked.</div>" },
        { title: "Female risk factors", highYield: true, html:
          "<ul><li><b>Age</b>: prevalence and severity rise with age</li><li><b>Obesity</b>: nearly threefold odds</li>" +
          "<li><b>Parity</b>: more births, more incontinence and prolapse</li><li><b>Vaginal delivery</b>: more <b>stress</b> incontinence</li>" +
          "<li><b>Family history</b>: especially <b>urgency</b> incontinence</li><li>Race: some studies report more in non-Hispanic white women</li>" +
          "<li>Others: smoking, caffeine, constipation, diabetes, stroke, depression, GU syndrome of menopause, hormone replacement therapy, GU surgery, dementia, radiation</li></ul>" +
          "<p>Leakage gets worse with <b>weight gain</b> and the <b>transition into menopause</b>.</p>" },
        { title: "Male risk factors", highYield: true, html:
          "<ul><li>Age, obesity, <b>prostate disease</b>, history of UTIs, physical limitations, <b>neurologic disease</b></li>" +
          "<li>Constipation, depression, hypertension, diabetes, sleep apnea</li>" +
          "<li><b>Previous prostate surgery</b> and <b>pelvic trauma</b>: both cause <b>stress</b> incontinence</li></ul>" },
        { title: "Most common causes by type and patient", highYield: true, html:
          "<table><tr><th>Who</th><th>Most common / classic</th></tr>" +
          "<tr><td>Younger women (peak 45-49)</td><td><b>Stress</b>: urethral hypermobility, intrinsic sphincter deficiency; childbirth, obesity, chronic cough, hormone changes</td></tr>" +
          "<tr><td>Older women</td><td><b>Urgency</b>: neurologic disorders, bladder inflammation, bladder abnormalities, altered microbiome, idiopathic</td></tr>" +
          "<tr><td>Men with stress leaks</td><td><b>Prostate surgery</b> (TURP, radical prostatectomy) = the most common cause; poor sphincter function</td></tr>" +
          "<tr><td>Men with overflow</td><td>BPH (obstruction); classic presentation = <b>nocturnal enuresis</b></td></tr></table>" }
      ],
      test: [
        q("What is urinary incontinence?", "The involuntary leakage of urine", ["Inability to start a urine stream", "Waking at night to urinate", "Pain when the bladder fills"], "Incontinence means urine escapes without the patient choosing to void.", 0),
        q("Which type of incontinence is most common in younger women?", "Stress incontinence", ["Urgency incontinence", "Overflow incontinence", "Functional incontinence"], "Childbirth and pelvic floor weakness make stress leaks the leading type in younger women.", 3),
        q("Which type of incontinence is more common in older women?", "Urgency incontinence", ["Stress incontinence", "Overflow incontinence", "Total incontinence"], "Detrusor overactivity becomes more common with age.", 3),
        q("What is the most common cause of stress incontinence in men?", "Prostate surgery (TURP or radical prostatectomy)", ["BPH", "Diabetes", "Spinal stenosis"], "Prostate surgery can damage the urethral sphincter.", 3),
        q("Which obstetric factor raises the risk of stress incontinence?", "Vaginal delivery", ["Cesarean delivery", "Nulliparity", "Twin pregnancy alone"], "Vaginal birth stretches and injures the pelvic floor.", 1),
        q("A family history most strongly raises the risk of which incontinence type in women?", "Urgency incontinence", ["Stress incontinence", "Overflow incontinence", "Functional incontinence"], "The deck ties family history particularly to urgency incontinence.", 1),
        q("Which two factors made leakage worse over time in women?", "Weight gain and the transition into menopause", ["Exercise and weight loss", "Smoking cessation and low caffeine", "Cesarean delivery and nulliparity"], "Extra weight and falling estrogen both weaken continence.", 1),
        q("Which two male risk factors specifically cause stress incontinence?", "Previous prostate surgery and pelvic trauma", ["Diabetes and sleep apnea", "Constipation and depression", "Hypertension and UTIs"], "Both injure the urethral sphincter mechanism.", 2),
        q("What is functional incontinence?", "The bladder works but the patient can't physically reach the toilet in time", ["Leakage from a fistula", "Leakage only during sleep", "Leakage from detrusor overactivity"], "A mobility problem, not a bladder problem, causes the leak.", 0),
        q("Which mechanisms cause female stress incontinence?", "Urethral hypermobility and intrinsic sphincteric deficiency", ["Detrusor overactivity and bladder inflammation", "Detrusor underactivity and fibrosis", "Bladder outlet obstruction and fibroids"], "Stress leaks come from a weak urethral support or sphincter.", 3)
      ],
      apply: [
        q("A 46-year-old mother of four leaks urine when she coughs, sneezes or runs. She never feels an urge first. Which type of incontinence?", "Stress incontinence", ["Urgency incontinence", "Overflow incontinence", "Functional incontinence"], "Leakage with rising abdominal pressure and no urge is stress incontinence.", 0),
        q("A 74-year-old woman suddenly has to urinate and leaks before she reaches the bathroom several times a day. Which type?", "Urgency incontinence", ["Stress incontinence", "Overflow incontinence", "Mixed incontinence"], "A sudden urge followed by leakage is urgency incontinence.", 0),
        q("A 66-year-old man leaks when he lifts groceries, 4 months after a radical prostatectomy. Most likely cause?", "Sphincter damage from prostate surgery", ["Detrusor overactivity from a UTI", "Overflow from BPH", "Diabetic neuropathy"], "Prostate surgery is the most common cause of male stress incontinence.", 3),
        q("A 70-year-old man with BPH has started wetting the bed at night and dribbles during the day. Which type is most likely?", "Overflow incontinence", ["Stress incontinence", "Urgency incontinence", "Functional incontinence"], "Nocturnal enuresis is the classic male overflow presentation.", 3),
        q("An 82-year-old woman with severe knee arthritis leaks because she can't get to the bathroom fast enough; her bladder testing is normal. Which type?", "Functional incontinence", ["Stress incontinence", "Overflow incontinence", "Urgency incontinence"], "Her bladder works; her mobility causes the leak.", 0),
        q("A 52-year-old obese smoker with chronic bronchitis has worsening leakage with coughing fits. Which risk factors are driving it?", "Obesity and chronic cough raising abdominal pressure", ["Smoking-induced detrusor underactivity", "Bladder outlet obstruction", "Family history of urgency incontinence"], "Anything that raises abdominal pressure worsens stress leaks.", 1)
      ]
    },

    /* ------------------------------------------------------------ 2 */
    {
      id: "02-recognize-the-requirements-and-proper-times",
      title: "2. When a woman with incontinence needs a pelvic exam",
      description: "Recognize the requirements and proper times to complete a pelvic exam on a female with incontinence.",
      cards: [
        { title: "Not every woman needs a pelvic exam first", highYield: true, html:
          "<p>A pelvic exam is <b>not required before starting behavioral or medical therapy</b> when:</p>" +
          "<ul><li>You can clearly tell <b>stress from urgency</b> incontinence, AND</li><li>There is <b>no systemic or other evidence of pelvic pathology</b></li></ul>" +
          "<div class=\"box-hy\"><span class=\"lbl\">Do the pelvic exam when</span><b>Atypical symptoms</b>, <b>diagnostic uncertainty</b>, or <b>failure of initial treatment</b>.</div>" },
        { title: "What you look for on the pelvic exam", highYield: true, html:
          "<ul><li><b>Pelvic floor muscle integrity</b></li><li><b>Vaginal atrophy</b> (GU syndrome of menopause)</li>" +
          "<li><b>Pelvic masses</b> (fibroids, tumors that can obstruct)</li><li><b>Advanced pelvic organ prolapse beyond the hymen</b></li></ul>" +
          "<p>A <b>detailed neuro exam</b> is not needed in every woman: only with <b>sudden or new-onset neurologic symptoms</b>.</p>" +
          "<p>The overall exam still focuses on <b>GU, abdominal and neuro</b> systems, the same as in men.</p>" }
      ],
      test: [
        q("Does every woman with incontinence need a pelvic exam before behavioral or medical therapy starts?", "No, not if stress vs urgency is clear and there's no sign of pelvic pathology", ["Yes, always before any treatment", "Only if she is over 65", "Only if she has had children"], "Clear-cut stress or urgency symptoms can be treated first.", 0),
        q("Which situation calls for a pelvic exam in a woman with incontinence?", "Failure of initial treatment", ["Clear stress symptoms with no red flags", "A first visit for typical urgency", "A normal urinalysis"], "Treatment failure means the diagnosis needs a closer look.", 0),
        q("Which finding is the pelvic exam looking for?", "Pelvic organ prolapse beyond the hymen", ["Prostate nodules", "Testicular masses", "Inguinal lymph nodes only"], "Advanced prolapse can cause obstruction and changes treatment.", 1),
        q("When does a woman with incontinence need a detailed neurologic exam?", "When she has sudden or new-onset neurologic symptoms", ["Always at the first visit", "Only after age 70", "Never in primary care"], "Neuro symptoms point to a neurogenic cause.", 1),
        q("Which three situations should prompt a pelvic exam?", "Atypical symptoms, diagnostic uncertainty, failed initial treatment", ["Age over 50, obesity, smoking", "Any leakage, any parity, any age", "Normal UA, normal PVR, typical stress"], "These are the deck's three triggers.", 0),
        q("Why look for vaginal atrophy on pelvic exam?", "It contributes to incontinence and can be treated with topical estrogen", ["It proves stress incontinence", "It rules out a UTI", "It means she needs surgery"], "Low estrogen weakens tissue and is treatable.", 1)
      ],
      apply: [
        q("A 48-year-old leaks only with coughing and jumping, has no pelvic pain, hematuria or neuro symptoms. Before starting pelvic floor exercises, is a pelvic exam required?", "No, typical stress symptoms without red flags can be treated first", ["Yes, always", "Yes, plus urodynamics", "Yes, plus cystoscopy"], "Clear stress incontinence with no pathology signs can start therapy.", 0),
        q("A 67-year-old with urgency leakage did 3 months of bladder training and an antimuscarinic without improvement. Next exam step?", "A pelvic exam", ["Repeat the same plan for a year", "Start a second antimuscarinic without examining her", "Order a CT head"], "Failure of initial therapy triggers a pelvic exam.", 0),
        q("A 58-year-old reports leakage plus a vaginal bulge she can feel and a slow stream. What does the pelvic exam need to assess?", "Advanced pelvic organ prolapse", ["Prostate size", "Cremasteric reflex", "Hernia only"], "A bulge with obstructive symptoms suggests prolapse.", 1),
        q("A 44-year-old with new leg numbness and new urgency leakage over 2 weeks. Which exam is needed beyond the pelvic exam?", "A detailed neurologic exam", ["No further exam", "A breast exam", "A thyroid exam"], "New neurologic symptoms need a full neuro exam.", 1),
        q("A 55-year-old describes leakage that doesn't fit stress or urgency and has pelvic heaviness. What is the right approach?", "Pelvic exam because the symptoms are atypical", ["Start oxybutynin without examining", "Reassure and recheck in a year", "Start duloxetine"], "Atypical symptoms and uncertainty call for a pelvic exam.", 0)
      ]
    },

    /* ------------------------------------------------------------ 3 */
    {
      id: "03-list-the-most-common-medications-associated",
      title: "3. Medications that cause retention or leakage",
      description: "List the most common medications associated with urinary retention and urinary leakage and how those incorporate into urologic condition management.",
      cards: [
        { title: "The bladder needs two things to empty", highYield: true, html:
          "<p>The <b>detrusor contracts</b> while the <b>sphincter relaxes</b>. A drug causes <b>retention</b> by weakening the detrusor or tightening the sphincter, and <b>leakage</b> by loosening the sphincter or driving more urine and more contractions.</p>" +
          "<table><tr><th>Retention (can't empty)</th><th>Leakage</th></tr>" +
          "<tr><td>Anticholinergics: 1st-gen antihistamines, TCAs, antimuscarinics, antispasmodics, antiparkinsonian drugs, antipsychotics</td><td>Diuretics (↑ urine production)</td></tr>" +
          "<tr><td>Alpha agonists / decongestants: pseudoephedrine (Sudafed), phenylephrine, midodrine (↑ sphincter tone)</td><td>Alpha-1 blockers (↓ sphincter tone)</td></tr>" +
          "<tr><td>Opioids (↓ fullness sensation, ↑ sphincter tone)</td><td>ACE inhibitors (cough → stress leaks)</td></tr>" +
          "<tr><td>Benzodiazepines, skeletal muscle relaxants (↓ contractility)</td><td>Oral estrogens; caffeine; alcohol (polyuria)</td></tr></table>" },
        { title: "How it fits into management", highYield: true, html:
          "<ul><li>Every incontinence <b>history includes medications</b></li><li><b>Modify contributory medications</b> is part of nonpharmacologic treatment</li>" +
          "<li>Overflow from detrusor underactivity: fix <b>reversible causes</b> such as medications and constipation first, then refer</li>" +
          "<li>BPH: avoid drugs that worsen LUTS (diuretics, decongestants, anticholinergics)</li>" +
          "<li>Antimuscarinics: watch for more side effects when the patient takes <b>other strong anticholinergics</b></li></ul>" }
      ],
      test: [
        q("Why can diphenhydramine (Benadryl) cause urinary retention?", "Its anticholinergic effect weakens detrusor contraction", ["It tightens the external sphincter via nicotinic receptors", "It causes polyuria", "It relaxes the bladder neck"], "First-generation antihistamines block muscarinic receptors on the detrusor.", 0),
        q("How does pseudoephedrine (Sudafed) cause urinary retention?", "It raises sphincter tone through alpha receptors", ["It blocks detrusor muscarinic receptors", "It causes polyuria", "It numbs bladder sensation"], "Alpha stimulation tightens the bladder neck and prostate.", 0),
        q("How do opioids cause urinary retention?", "They reduce the sensation of fullness and raise sphincter tone", ["They cause polyuria", "They relax the sphincter", "They block alpha-1 receptors"], "The patient doesn't feel full and the outlet tightens.", 0),
        q("Which drug class can cause leakage by lowering sphincter tone?", "Alpha-1 blockers", ["Decongestants", "Opioids", "TCAs"], "Relaxing the bladder neck helps emptying but can let urine leak.", 0),
        q("How do diuretics worsen incontinence?", "They increase urine production and bladder contractility", ["They block the detrusor", "They tighten the sphincter", "They cause bladder outlet obstruction"], "More urine, faster, overwhelms a weak continence system.", 0),
        q("How can an ACE inhibitor worsen stress incontinence?", "Chronic cough raises abdominal pressure", ["It tightens the sphincter", "It causes polyuria", "It blocks M3 receptors"], "ACE-inhibitor cough triggers stress leaks.", 0),
        q("Which benzodiazepine effect leads to retention?", "Muscle relaxation that decreases detrusor contractility", ["Increased urine output", "Increased sphincter tone through alpha receptors", "Detrusor overactivity"], "A relaxed detrusor can't empty fully.", 0),
        q("In a patient with overflow from detrusor underactivity, what do you address before referring?", "Reversible causes such as medications and constipation", ["Nothing, refer right away", "Start an antimuscarinic", "Start a decongestant"], "Removing an offending drug may restore emptying.", 1)
      ],
      apply: [
        q("A 78-year-old man with BPH took an over-the-counter cold medicine and now can barely void. Which ingredient most likely caused it?", "Pseudoephedrine (Sudafed)", ["Acetaminophen", "Dextromethorphan", "Guaifenesin"], "Decongestants raise sphincter tone and tip BPH into retention.", 0),
        q("A 70-year-old started amitriptyline for neuropathic pain and now has a weak stream and a full feeling after voiding. Why?", "The TCA's anticholinergic effect weakens the detrusor", ["The TCA causes polyuria", "The TCA relaxes the sphincter", "The TCA causes a UTI"], "TCAs are anticholinergic and cause retention.", 0),
        q("A 69-year-old woman's urgency leaks got worse after starting furosemide (Lasix) in the morning. What is the mechanism?", "More urine production and bladder contractility", ["Sphincter relaxation", "Detrusor underactivity", "Outlet obstruction"], "Diuretics deliver more urine than the bladder can hold quietly.", 0),
        q("A post-op 60-year-old on a morphine PCA hasn't voided in 10 hours and has suprapubic fullness. Why?", "Opioids blunt fullness sensation and tighten the sphincter", ["Opioids cause polyuria", "Opioids cause detrusor overactivity", "Opioids relax the sphincter"], "Opioids are a classic cause of post-op retention.", 0),
        q("A woman on lisinopril (Zestril) with a dry cough now leaks with every coughing fit. What is a reasonable step?", "Consider switching the ACE inhibitor", ["Add pseudoephedrine", "Start an opioid cough suppressant", "Add a diuretic"], "Removing the cough trigger reduces stress leaks.", 1),
        q("An older man on oxybutynin for urgency is also taking diphenhydramine nightly for sleep. What is the concern?", "Additive anticholinergic effects such as retention and confusion", ["Low blood pressure from alpha blockade", "Hyperkalemia", "Serotonin syndrome"], "Stacked anticholinergics raise side effects and retention risk.", 1)
      ]
    },

    /* ------------------------------------------------------------ 4 */
    {
      id: "04-indicate-an-understanding-of-the-reasons",
      title: "4. When to refer an incontinent patient",
      description: "Indicate an understanding of the reasons to refer an incontinent patient to a specialist.",
      cards: [
        { title: "Early referral: men", highYield: true, html:
          "<ul><li><b>\"Complicated\"</b> urinary incontinence</li><li>Prior <b>pelvic radiation or surgery</b></li><li><b>Pelvic pain</b> without infection</li>" +
          "<li><b>Severe, resistant</b> incontinence; severe LUTS</li><li><b>Recurrent</b> urologic infections</li><li><b>Neurologic disease</b></li>" +
          "<li><b>Abnormal prostate exam</b></li><li><b>Hematuria without infection</b> (x2-3)</li><li><b>Elevated PSA</b></li></ul>" },
        { title: "Early referral: women", highYield: true, html:
          "<ul><li>Abdominal or <b>pelvic pain without UTI</b></li><li><b>Recurrent UTIs</b>: culture-proven ≥3 a year or ≥2 in 6 months</li>" +
          "<li>Gross or microscopic <b>hematuria</b> with malignancy risk factors and no UTI (x2-3)</li>" +
          "<li><b>Lifelong</b> incontinence, suspected <b>vesicovaginal fistula</b>, <b>urethral diverticula</b></li>" +
          "<li>Abnormal exam: <b>pelvic mass</b>, <b>prolapse beyond the hymen</b>, new neuro findings</li>" +
          "<li><b>Uncertain diagnosis</b>; prior <b>pelvic reconstructive surgery or radiation</b></li>" +
          "<li><b>Persistently elevated PVR</b> after treating causes (medications, stool impaction)</li>" +
          "<li><b>Suspected overflow</b>, especially with neurologic conditions or diabetes</li></ul>" +
          "<div class=\"box-mnemonic\"><span class=\"lbl\">Pattern</span>Pain, blood, infections, nerves, abnormal exam, past pelvic surgery/radiation, can't tell what it is, or it won't empty.</div>" },
        { title: "Treatments that mean the specialist takes over", html:
          "<ul><li>Urgency: <b>third line</b> (Botox into the detrusor, tibial nerve stimulation, sacral neuromodulation) = <b>refer</b></li>" +
          "<li>Overflow from <b>outlet obstruction</b>: refer to find and treat the obstruction</li><li>Detrusor underactivity: fix reversible causes, then refer</li>" +
          "<li>Stress incontinence that fails conservative care: surgical evaluation</li></ul>" }
      ],
      test: [
        q("Which history in a man with incontinence calls for early referral?", "Prior pelvic radiation", ["Mild urgency for 1 month", "Caffeine use", "Age 60"], "Prior radiation or surgery makes incontinence complicated.", 0),
        q("Which prostate finding means early referral of a man with incontinence?", "Abnormal prostate exam or elevated PSA", ["A smooth, symmetric, mildly enlarged prostate", "Normal rectal tone", "Absent fecal impaction"], "Both raise concern for cancer.", 0),
        q("How many culture-proven UTIs make a woman with incontinence a referral?", "3 or more a year, or 2 or more in 6 months", ["1 in a lifetime", "1 a year", "Any 1 with fever"], "That is the deck's definition of recurrent UTI.", 1),
        q("Which hematuria finding prompts referral of an incontinent woman?", "Hematuria with malignancy risk factors and no UTI, repeated", ["Hematuria during a documented UTI", "Hematuria during menses", "One trace dipstick after exercise"], "Unexplained hematuria needs a cancer work-up.", 1),
        q("Which lifelong or structural problem in a woman needs referral?", "Suspected vesicovaginal fistula", ["Urgency after coffee", "Leakage with sneezing", "Nocturia once a night"], "A fistula causes continuous leakage and needs surgery.", 1),
        q("When is an elevated PVR a referral reason in women?", "When it stays elevated after treating causes like medications or stool impaction", ["Any single PVR over 50 mL", "Only if she has no symptoms", "Never, PVR isn't used in women"], "Persistent retention after fixing reversible causes needs a specialist.", 1),
        q("Which urgency incontinence treatments mean referral?", "Intradetrusor Botox, tibial nerve stimulation, sacral neuromodulation", ["Bladder training and fluid management", "Oxybutynin and mirabegron", "Kegels and weight loss"], "Third-line therapies are done by specialists.", 2),
        q("Which neurologic situation means referral for incontinence?", "Neurologic disease or new neurologic findings", ["A normal neuro exam", "Headaches only", "Restless sleep"], "Neurogenic bladder needs specialist evaluation.", 0)
      ],
      apply: [
        q("A 64-year-old man with urgency leaks has a PSA of 9 and a hard nodule on DRE. Next step?", "Refer to urology", ["Start oxybutynin and recheck in a year", "Bladder training only", "Repeat PSA in 5 years"], "An abnormal prostate exam and high PSA need early referral.", 0),
        q("A 38-year-old woman has leaked urine constantly since a hysterectomy 2 months ago. What should you suspect and do?", "Vesicovaginal fistula: refer", ["Stress incontinence: Kegels", "Urgency incontinence: mirabegron", "UTI: antibiotics only"], "Continuous leakage after pelvic surgery suggests a fistula.", 1),
        q("A 59-year-old woman with incontinence has microscopic hematuria on two UAs without infection and smokes. Plan?", "Refer for hematuria evaluation", ["Start an antimuscarinic", "Ignore it", "Treat with antibiotics"], "Repeated hematuria with risk factors needs a cancer work-up.", 1),
        q("A 70-year-old diabetic woman dribbles constantly and has a PVR of 400 mL that persists after stopping her anticholinergic. Plan?", "Refer for suspected overflow incontinence", ["Start oxybutynin", "Mid-urethral sling", "Recheck in a year"], "Overflow with diabetes and persistent high PVR needs a specialist.", 1),
        q("A 72-year-old man had prostate radiation 3 years ago and now has leakage with pelvic pain and a negative culture. Next step?", "Early urology referral", ["Kegels alone", "Start mirabegron and recheck in a year", "Pessary"], "Prior radiation plus pelvic pain without infection is complicated incontinence.", 0),
        q("A woman with urgency incontinence failed behavioral therapy and two different oral agents. What comes next?", "Refer for third-line therapy such as Botox or neuromodulation", ["Indwelling catheter right away", "Stop all therapy", "Repeat the first agent"], "Third-line options are specialist procedures.", 2)
      ]
    },

    /* ------------------------------------------------------------ 5 */
    {
      id: "05-recognize-the-clinical-manifestations-and-physical",
      title: "5. Presentation, exam, work-up and treatment plan",
      description: "Recognize the clinical manifestations and physical exam findings of incontinence and be able to formulate a workup (labs/imaging), diagnosis, and treatment plan when given a clinical vignette. This includes knowledge of when to refer.",
      cards: [
        { title: "Screening and history", highYield: true, html:
          "<p>Three screening questions: <b>Do you ever leak when you don't want to?</b> ... <b>when you cough, laugh or exercise?</b> (stress) ... <b>on the way to the bathroom?</b> (urgency)</p>" +
          "<ul><li><b>Classify the type</b></li><li>Systemic symptoms: UTI, lifelong vs sudden onset, pelvic pain or hematuria without UTI, gait change or new leg weakness, neuro symptoms, prolapse, bowel and sexual function</li>" +
          "<li><b>Medications</b>, prostate disease, <b>alcohol and caffeine</b></li><li><b>Voiding diary</b>, impact on quality of life</li></ul>" },
        { title: "Physical exam", highYield: true, html:
          "<p>Same focus in men and women: <b>GU, abdominal and neuro</b>.</p>" +
          "<ul><li><b>Men</b>: uncircumcised → phimosis, hypospadias, balanitis; scrotal skin (infection, sebaceous cysts); palpate scrotal contents for masses; inguinal hernia; <b>DRE</b>: sphincter tone, prostate, rectal masses, <b>fecal impaction</b></li>" +
          "<li><b>Women</b>: pelvic exam when atypical, uncertain or failing treatment (pelvic floor, atrophy, masses, prolapse beyond the hymen)</li></ul>" },
        { title: "Work-up", highYield: true, html:
          "<table><tr><th>Test</th><th>Who</th></tr>" +
          "<tr><td><b>Urinalysis</b></td><td><b>Everyone</b></td></tr><tr><td>Urine culture</td><td>If UA/screen suggests UTI or hematuria</td></tr>" +
          "<tr><td>Renal function</td><td>Not routine: only if retention with hydronephrosis is a concern or not recently checked</td></tr>" +
          "<tr><td>Urine cytology</td><td>Risk factors or concern for bladder cancer</td></tr><tr><td>PSA</td><td>Men</td></tr>" +
          "<tr><td><b>Bladder stress test</b></td><td>Confirms stress incontinence: standing, comfortably full bladder, cough or Valsalva, watch the urethra leak</td></tr>" +
          "<tr><td><b>Post-void residual (PVR)</b></td><td>Not required in women; helpful when the diagnosis is unclear, treatment fails, or retention/overflow is suspected</td></tr>" +
          "<tr><td>Urodynamics, cystoscopy, Q-tip test, flow rate</td><td>Specialist tests, not routine at first. Q-tip angle over 30° with strain = urethral hypermobility. Flow rate only for men with moderate-severe voiding symptoms</td></tr></table>" },
        { title: "Treatment plan: start conservative", highYield: true, html:
          "<ul><li><b>Weight loss</b>; cut excess fluids and natural diuretics (caffeine, alcohol)</li><li><b>Bladder training</b> (timed voiding, lengthening intervals, controlling urgency): helps urgency</li>" +
          "<li><b>Pelvic floor exercises</b> (Kegels, PT, weighted cones, electrical stimulation), biofeedback</li>" +
          "<li>Modify medications, treat <b>constipation</b>, stop smoking, <b>topical estrogen</b> in menopausal women, pads</li></ul>" +
          "<p><b>Kegels</b> help both types, <b>especially stress</b>: 3 sets of 8-12 contractions held 8-10 s, 3 times a day, for at least 15-20 weeks. They give the urethra a <b>backboard</b> to compress against and <b>reflexively inhibit detrusor contractions</b>.</p>" },
        { title: "Stress incontinence beyond Kegels", highYield: true, html:
          "<ul><li><b>Pessary</b>: most common support device for stress incontinence (more often used for prolapse)</li>" +
          "<li><b>No FDA-approved drug</b>. <b>Duloxetine (Cymbalta)</b> raises sphincter tone: not routine because of side effects; consider in a woman with <b>depression plus</b> stress leaks. Alpha agonists: no longer recommended</li>" +
          "<li><b>Women</b>: surgery if conservative care and pessary fail or she wants faster definitive treatment; <b>delay until childbearing is complete</b>. <b>Mid-urethral sling</b> (TVT/TOT, minimally invasive) beats conservative care; bladder neck sling only if MUS fails or is contraindicated; <b>bulking agents</b> if she can't tolerate or wants to defer surgery</li>" +
          "<li><b>Men</b>: <b>bulking agents</b> (mild, poor surgical candidate; repeat about yearly), <b>perineal sling</b> (mild-moderate, limited manual dexterity), <b>artificial urinary sphincter</b> (severe or prior pelvic radiation; cuff + balloon + scrotal pump)</li></ul>" },
        { title: "Urgency incontinence ladder", highYield: true, html:
          "<ol><li><b>First line</b>: behavioral (bladder training, pelvic floor training, fluid management)</li>" +
          "<li><b>Second line</b>: oral <b>antimuscarinic</b> or <b>beta-3 agonist</b> (mirabegron (Myrbetriq)); try other formulations (ER, patch, gel); switch if one fails</li>" +
          "<li><b>Third line = refer</b>: <b>intradetrusor Botox</b> (must be willing to self-catheterize), <b>percutaneous tibial nerve stimulation</b>, <b>sacral neuromodulation</b></li>" +
          "<li><b>Last resort</b>: indwelling catheter (also augmentation cystoplasty, urinary diversion, suprapubic catheter)</li></ol>" +
          "<p>Overactive bladder (urgency ± leakage, frequency, nocturia) is treated the same way.</p>" }
      ],
      test: [
        q("Which test should every incontinent patient get?", "Urinalysis", ["Urodynamics", "Cystoscopy", "Renal ultrasound"], "A UA screens for infection, blood and glucose in everyone.", 2),
        q("When is renal function checked in an incontinence work-up?", "When retention with hydronephrosis is a concern or it hasn't been checked recently", ["In every patient at every visit", "Only in women", "Never"], "Renal function matters only if back-pressure could hurt the kidneys.", 2),
        q("What does a bladder stress test confirm?", "Stress incontinence", ["Urgency incontinence", "Overflow incontinence", "A urethral stricture"], "Leakage seen with a cough while standing confirms stress leaks.", 2),
        q("How is a bladder stress test performed?", "Standing with a comfortably full bladder, the patient coughs or bears down while the urethra is watched", ["Supine with an empty bladder after a catheter", "During cystoscopy under anesthesia", "By measuring urine flow rate"], "Raising abdominal pressure with a full bladder reproduces stress leaks.", 2),
        q("What does a positive Q-tip test show?", "Urethral hypermobility (angle over 30° with strain)", ["Detrusor overactivity", "Bladder outlet obstruction", "Urethral stricture"], "A swinging Q-tip means poor urethral support.", 2),
        q("Which urine test is added for bladder cancer risk factors?", "Urine cytology", ["Urine osmolality", "Urine sodium", "Urine eosinophils"], "Cytology screens for urothelial cancer.", 2),
        q("What does the male incontinence exam check on DRE besides the prostate?", "Sphincter tone, rectal masses and fecal impaction", ["Cremasteric reflex", "Testicular transillumination", "Inguinal lymph nodes only"], "Tone suggests neurologic causes and impaction can cause overflow.", 1),
        q("Kegel exercises help which incontinence type the most?", "Stress incontinence", ["Overflow incontinence", "Functional incontinence", "Incontinence from a fistula"], "A stronger pelvic floor supports the urethra.", 3),
        q("How do Kegel exercises reduce urgency leaks?", "They reflexively inhibit detrusor contractions", ["They relax the internal sphincter", "They increase urine production", "They block muscarinic receptors"], "Contracting the pelvic floor quiets the detrusor.", 3),
        q("Which behavioral therapy is especially helpful for women with urgency incontinence?", "Bladder training (timed voiding and urge control)", ["Pessary", "Mid-urethral sling", "Clean intermittent catheterization"], "Retraining the bladder lengthens the time between voids.", 3),
        q("Is there an FDA-approved drug for stress incontinence?", "No", ["Yes, duloxetine", "Yes, oxybutynin", "Yes, mirabegron"], "Duloxetine is used off-label only in selected women.", 4),
        q("Which stress incontinence surgery is minimally invasive and more successful than conservative care in women?", "Mid-urethral sling", ["Bladder neck sling", "Augmentation cystoplasty", "Urinary diversion"], "The mid-urethral sling is the standard surgery.", 4),
        q("When should stress incontinence surgery be delayed in women?", "Until childbearing is complete", ["Until after age 70", "Until a pessary has been used for 5 years", "Until urodynamics are normal"], "Future deliveries can undo the repair.", 4),
        q("Which stress incontinence option is better for a man with prior pelvic radiation or severe leakage?", "Artificial urinary sphincter", ["Perineal sling", "Bulking agent", "Pessary"], "The AUS works where tissue is radiated or leakage is severe.", 4),
        q("What is first-line treatment for urgency incontinence?", "Behavioral therapy", ["Oxybutynin", "Botox", "Indwelling catheter"], "Bladder training and fluid changes come before drugs.", 5),
        q("Which urgency treatment requires the patient to be willing to self-catheterize?", "Intradetrusor Botox", ["Mirabegron", "Bladder training", "Tibial nerve stimulation"], "Botox can weaken the bladder enough to cause retention.", 5),
        q("What is the last-resort treatment for urgency incontinence?", "Indwelling catheter", ["Sacral neuromodulation", "Oxybutynin patch", "Kegels"], "A catheter is used only when everything else fails.", 5)
      ],
      apply: [
        q("A 50-year-old woman leaks with sneezing and running. UA is normal. What is the best first treatment?", "Pelvic floor muscle (Kegel) exercises and lifestyle changes", ["Mid-urethral sling", "Oxybutynin", "Indwelling catheter"], "Conservative therapy comes first for stress incontinence.", 3),
        q("A 45-year-old with stress incontinence failed 4 months of Kegels and a pessary. She has finished having children and wants definitive treatment. Best option?", "Mid-urethral sling", ["Bladder neck sling first", "Oxybutynin", "Augmentation cystoplasty"], "The mid-urethral sling is the surgery of choice after failed conservative care.", 4),
        q("A 34-year-old with stress incontinence wants surgery but plans two more pregnancies. Advice?", "Delay surgery until childbearing is complete", ["Sling now", "Artificial sphincter now", "Bladder neck sling now"], "Delivery can undo a repair, so continue conservative care for now.", 4),
        q("A 51-year-old with major depression also has bothersome stress leaks despite Kegels and doesn't want surgery. Which drug could help both?", "Duloxetine (Cymbalta)", ["Oxybutynin (Ditropan)", "Mirabegron (Myrbetriq)", "Pseudoephedrine (Sudafed)"], "Duloxetine raises sphincter tone and treats depression.", 4),
        q("A 68-year-old man has mild stress leakage after prostatectomy, severe heart disease and wants to avoid surgery. Option?", "Transurethral bulking agent", ["Artificial urinary sphincter", "TURP", "Radical cystectomy"], "Bulking suits mild leakage in poor surgical candidates.", 4),
        q("A 71-year-old man with arthritic hands has moderate post-prostatectomy stress leakage. Which device suits him?", "Perineal sling", ["Artificial urinary sphincter", "Pessary", "Condom catheter only"], "The AUS pump needs manual dexterity; a sling doesn't.", 4),
        q("A 66-year-old has urgency leaks. She did 8 weeks of bladder training with little benefit. Next step?", "Start an antimuscarinic or a beta-3 agonist", ["Refer for Botox", "Indwelling catheter", "Mid-urethral sling"], "Medication is second line after behavioral therapy.", 5),
        q("A 60-year-old woman with leakage on the way to the bathroom has a UA with nitrites and leukocytes. First step?", "Send a urine culture and treat the UTI", ["Start oxybutynin", "Order urodynamics", "Refer for a sling"], "A UTI can cause urgency and must be treated first.", 2),
        q("A 75-year-old man with new incontinence has a hard stool mass on DRE. What should be done first?", "Treat the fecal impaction", ["Start oxybutynin", "Order cystoscopy", "Place an artificial sphincter"], "Impaction can cause overflow; treating it is part of the plan.", 1)
      ]
    },

    /* ------------------------------------------------------------ 6 */
    {
      id: "06-recognize-the-method-of-action-adverse",
      title: "6. Antimuscarinics and mirabegron",
      description: "Recognize the method of action, adverse effects, and contraindications for anti-muscarinic and Mirabegron and be able to distinguish the differences between various anti-muscarinic effects.",
      cards: [
        { title: "Bladder receptors (the slide 43 picture)", highYield: true, html:
          "<table><tr><th>Nerve</th><th>Transmitter → receptor</th><th>Effect</th></tr>" +
          "<tr><td>Pelvic (parasympathetic)</td><td>ACh → <b>M3</b> on the detrusor</td><td><b>Contracts</b> the detrusor (voiding)</td></tr>" +
          "<tr><td>Hypogastric (sympathetic)</td><td>NE → <b>beta-2/3</b> on the detrusor</td><td><b>Relaxes</b> the detrusor (storage)</td></tr>" +
          "<tr><td>Hypogastric (sympathetic)</td><td>NE → <b>alpha-1</b> on the internal sphincter and prostate</td><td><b>Contracts</b> the outlet (storage)</td></tr>" +
          "<tr><td>Pudendal (somatic, voluntary)</td><td>ACh → <b>nicotinic</b> on the external sphincter</td><td>Voluntary hold</td></tr></table>" +
          "<div class=\"box-mnemonic\"><span class=\"lbl\">Hook</span><b>Para</b>sympathetic makes you <b>pee</b>; <b>sym</b>pathetic helps you <b>store</b>.</div>" },
        { title: "Antimuscarinics: how they work and who can't take them", highYield: true, html:
          "<p><b>MOA</b>: block ACh at <b>M3</b> → <b>detrusor relaxes</b> and the <b>internal sphincter contracts</b>.</p>" +
          "<table><tr><th>Generic</th><th>Brand</th></tr><tr><td>Oxybutynin</td><td>Ditropan; Oxytrol (patch, OTC); gel</td></tr><tr><td>Tolterodine</td><td>Detrol, Detrol LA</td></tr>" +
          "<tr><td>Trospium</td><td>Sanctura</td></tr><tr><td>Fesoterodine</td><td>Toviaz</td></tr><tr><td>Darifenacin</td><td>Enablex</td></tr><tr><td>Solifenacin</td><td>Vesicare</td></tr></table>" +
          "<div class=\"box-hy\"><span class=\"lbl\">Contraindications</span><b>Uncontrolled tachyarrhythmias, myasthenia gravis, gastric retention, narrow-angle glaucoma</b>.</div>" },
        { title: "Antimuscarinic side effects", highYield: true, html:
          "<p>The anticholinergic toxidrome: <b>mad as a hatter</b> (altered mental status), <b>blind as a bat</b> (mydriasis), <b>red as a beet</b> (flushing), <b>hot as a hare</b> (dry skin), <b>dry as a bone</b> (dry mouth).</p>" +
          "<ul><li><b>Oral oxybutynin</b>: <b>dry mouth</b> is the most common; also dizziness, drowsiness, constipation, nausea</li>" +
          "<li><b>Transdermal oxybutynin</b>: <b>application-site itching</b>, much less dry mouth; patch is available <b>OTC</b> (Oxytrol)</li>" +
          "<li><b>Long-term</b> potent antimuscarinics: ↑ risk of <b>dementia and Alzheimer's</b></li>" +
          "<li><b>Solifenacin (Vesicare) and tolterodine (Detrol)</b>: modestly <b>prolong QT</b></li>" +
          "<li><b>Renal and hepatic</b> impairment: several need a lower dose or are avoided in severe impairment (trospium, tolterodine, solifenacin, fesoterodine, darifenacin)</li>" +
          "<li>Watch for more side effects with <b>other strong anticholinergics</b></li></ul>" },
        { title: "Mirabegron (Myrbetriq): the beta-3 agonist", highYield: true, html:
          "<ul><li><b>MOA</b>: stimulates <b>beta-3</b> receptors in the bladder → <b>detrusor relaxation</b></li>" +
          "<li>Daily tablet; no generic (per the deck)</li><li>Key adverse effect: <b>hypertension</b></li>" +
          "<li>No anticholinergic side effects (standard teaching)</li></ul>" +
          "<p><b>Follow-up for both classes</b>: recheck in <b>4-6 weeks</b> and <b>assess for urinary retention</b>. Full effect can take <b>4-12 weeks</b>: don't call it a failure too soon. True failure or side effects → try another antimuscarinic or beta-3 agonist; <b>combination</b> is also an option.</p>" }
      ],
      test: [
        q("How do antimuscarinics treat urgency incontinence?", "They block ACh at M3 receptors so the detrusor relaxes", ["They stimulate beta-3 receptors", "They block alpha-1 receptors in the prostate", "They block nicotinic receptors on the external sphincter"], "M3 blockade quiets uninhibited detrusor contractions.", 1),
        q("Besides relaxing the detrusor, what do antimuscarinics do to the internal urethral sphincter?", "Contract it", ["Relax it", "Paralyze it", "Nothing"], "Blocking M3 lets the sphincter tighten, which helps continence.", 0),
        q("What is mirabegron's mechanism?", "Beta-3 agonist that relaxes the detrusor", ["M3 antagonist", "Alpha-1 antagonist", "5-alpha reductase inhibitor"], "Beta-3 stimulation relaxes bladder muscle during storage.", 3),
        q("What is the key adverse effect of mirabegron (Myrbetriq)?", "Hypertension", ["Dry mouth", "QT prolongation", "Orthostatic hypotension"], "Beta stimulation can raise blood pressure.", 3),
        q("Which eye condition contraindicates antimuscarinics?", "Narrow-angle glaucoma", ["Cataracts", "Macular degeneration", "Open-angle glaucoma treated with drops"], "Mydriasis can close the angle and trigger acute glaucoma.", 1),
        q("Which neuromuscular disease contraindicates antimuscarinics?", "Myasthenia gravis", ["Parkinson's disease", "Multiple sclerosis", "Essential tremor"], "Anticholinergics worsen myasthenic weakness.", 1),
        q("Which GI problem contraindicates antimuscarinics?", "Gastric retention", ["GERD", "Diarrhea", "Hemorrhoids"], "They slow gut motility further.", 1),
        q("What is the most common side effect of oral oxybutynin?", "Dry mouth", ["Hypertension", "Diarrhea", "Cough"], "Xerostomia is the leading anticholinergic complaint.", 2),
        q("What is the main side effect of the oxybutynin patch?", "Application-site itching", ["Severe dry mouth", "Hypertension", "QT prolongation"], "The patch bypasses the liver, so dry mouth is less common.", 2),
        q("Which oxybutynin form is available over the counter?", "The transdermal patch (Oxytrol)", ["The extended-release tablet", "The gel", "The IV form"], "Oxytrol patches are sold OTC.", 2),
        q("Which two antimuscarinics modestly prolong the QT interval?", "Solifenacin (Vesicare) and tolterodine (Detrol)", ["Oxybutynin and trospium", "Darifenacin and fesoterodine", "Mirabegron and trospium"], "The deck flags these two for QT.", 2),
        q("What is the long-term risk of potent antimuscarinics in older adults?", "Dementia and Alzheimer's disease", ["Bladder cancer", "Kidney stones", "Osteoporosis"], "Long anticholinergic exposure is linked to cognitive decline.", 2),
        q("What is the brand name of tolterodine?", "Detrol", ["Ditropan", "Vesicare", "Toviaz"], "Tolterodine = Detrol (Detrol LA is extended release).", 1),
        q("What is the brand name of solifenacin?", "Vesicare", ["Enablex", "Sanctura", "Detrol"], "Solifenacin = Vesicare.", 1),
        q("What is the brand name of fesoterodine?", "Toviaz", ["Enablex", "Ditropan", "Myrbetriq"], "Fesoterodine = Toviaz.", 1),
        q("What is the brand name of darifenacin?", "Enablex", ["Sanctura", "Toviaz", "Vesicare"], "Darifenacin = Enablex.", 1),
        q("What is the brand name of trospium?", "Sanctura", ["Ditropan", "Detrol", "Enablex"], "Trospium = Sanctura.", 1),
        q("When should a patient started on an antimuscarinic or mirabegron be rechecked?", "In 4-6 weeks, checking for urinary retention", ["In 1 week, checking potassium", "In 6 months, checking PSA", "Only if symptoms worsen"], "Early follow-up catches retention and side effects.", 3),
        q("How long can these drugs take to reach full effect?", "4-12 weeks", ["1-2 days", "6-12 months", "1 year"], "Don't declare failure too early.", 3)
      ],
      apply: [
        q("A 72-year-old woman with urgency incontinence has narrow-angle glaucoma. Which drug is the better choice?", "Mirabegron (Myrbetriq)", ["Oxybutynin (Ditropan)", "Tolterodine (Detrol)", "Solifenacin (Vesicare)"], "Antimuscarinics are contraindicated in narrow-angle glaucoma.", 3),
        q("A 68-year-old with OAB has uncontrolled hypertension (175/100). Which drug should you avoid?", "Mirabegron (Myrbetriq)", ["Oxybutynin patch", "Trospium (Sanctura)", "Tolterodine (Detrol)"], "Hypertension is mirabegron's key adverse effect.", 3),
        q("An 80-year-old with mild cognitive impairment needs OAB treatment after failed bladder training. Which choice avoids worsening cognition?", "Mirabegron (Myrbetriq)", ["Oxybutynin (Ditropan)", "Diphenhydramine", "Amitriptyline"], "Antimuscarinics are linked to confusion and dementia.", 3),
        q("A woman on oral oxybutynin stopped it because of severe dry mouth. She liked the benefit. Which change helps most?", "Switch to the transdermal oxybutynin patch", ["Double the oral dose", "Add pseudoephedrine", "Stop all treatment"], "The patch causes much less dry mouth.", 2),
        q("A patient on oxybutynin is now confused, flushed, with dilated pupils, dry skin and a dry mouth. What is happening?", "Anticholinergic toxicity", ["Serotonin syndrome", "Hypoglycemia", "Opioid withdrawal"], "Mad, red, blind, hot and dry is the anticholinergic toxidrome.", 2),
        q("A 70-year-old with long QT on her ECG needs an antimuscarinic. Which two drugs should you avoid?", "Solifenacin (Vesicare) and tolterodine (Detrol)", ["Oxybutynin and trospium", "Mirabegron and oxybutynin", "Fesoterodine and darifenacin"], "These two modestly prolong QT.", 2),
        q("A patient with myasthenia gravis has urgency incontinence. Which drug class should she avoid?", "Antimuscarinics", ["Beta-3 agonists", "Topical estrogen", "Behavioral therapy"], "Anticholinergics worsen myasthenia.", 1),
        q("Two weeks into mirabegron, a woman says nothing has changed and wants to quit. Advice?", "Continue: full effect can take 4-12 weeks", ["Stop it, it failed", "Add an indwelling catheter", "Refer for Botox now"], "Don't declare failure before 4-12 weeks.", 3),
        q("A man started on tolterodine for urgency returns at 5 weeks with a weak stream and a PVR of 350 mL. What happened?", "Urinary retention from the antimuscarinic", ["Expected therapeutic effect", "A new UTI", "Mirabegron interaction"], "Follow-up checks for retention because the detrusor is weakened.", 3)
      ]
    },

    /* ------------------------------------------------------------ 7 */
    {
      id: "07-recognize-the-presenting-symptoms-for-overflow",
      title: "7. Overflow incontinence: symptoms and work-up",
      description: "Recognize the presenting symptoms for overflow incontinence and be able to order proper workup.",
      cards: [
        { title: "What overflow looks like", highYield: true, html:
          "<p>The bladder never empties, so it stays full and spills: <b>incomplete emptying</b> from a weak detrusor and/or a blocked outlet.</p>" +
          "<ul><li><b>Men</b>: classic = <b>nocturnal enuresis</b> (bedwetting) as the pelvic floor relaxes at night over a very full bladder</li>" +
          "<li><b>Women</b>: <b>continuous leakage or dribbling</b></li>" +
          "<li>Both: <b>weak or intermittent stream, hesitancy, frequency, nocturia</b>, feeling of incomplete emptying</li>" +
          "<li>A very full bladder can leak with a cough (looks like stress) or set off small contractions (looks like urgency)</li>" +
          "<li>Detrusor underactivity: leaks with <b>no warning</b>, often with <b>position changes</b></li>" +
          "<li>Obstruction: slow stream, hesitancy, incomplete emptying; <b>women strain</b> to void</li></ul>" },
        { title: "Work-up for suspected overflow", highYield: true, html:
          "<ul><li><b>Post-void residual (PVR)</b>: the key test. Normal 50-100 mL; over 200 mL abnormal; 100-200 mL needs clinical correlation (cutoffs from the chronic retention slides)</li>" +
          "<li><b>Urinalysis</b> (everyone), culture if infection suspected</li><li><b>Renal function</b>: retention can cause hydronephrosis</li>" +
          "<li>DRE/prostate and <b>PSA</b> in men; pelvic exam in women (prolapse, masses)</li>" +
          "<li>Neuro exam if neuropathy or spinal disease suspected</li>" +
          "<li><b>Refer</b>: suspected overflow, especially with neurologic disease or diabetes, is an early-referral reason</li></ul>" }
      ],
      test: [
        q("What is the classic presentation of overflow incontinence in men?", "Nocturnal enuresis (bedwetting)", ["Leakage with coughing", "Leakage after a sudden urge", "Leakage only during exercise"], "The pelvic floor relaxes at night over a very full bladder.", 0),
        q("What is the typical presentation of overflow incontinence in women?", "Continuous leakage or dribbling with incomplete emptying", ["Leakage only with sneezing", "Leakage only after a sudden urge", "No leakage, only pain"], "A constantly full bladder dribbles.", 0),
        q("Which stream symptoms go with overflow incontinence?", "Weak or intermittent stream and hesitancy", ["Strong stream with urgency", "Painful stream with fever", "Normal stream only at night"], "The bladder can't push urine out well.", 0),
        q("Which test is key when overflow incontinence is suspected?", "Post-void residual (PVR)", ["Bladder stress test", "Q-tip test", "Urine cytology"], "A high residual shows the bladder isn't emptying.", 1),
        q("Why can a very full bladder look like stress or urgency incontinence?", "It leaks with coughing or triggers small contractions", ["It always causes a UTI", "It relaxes the external sphincter permanently", "It causes polyuria"], "Overdistension mimics the other types.", 0),
        q("Why check renal function in suspected overflow?", "Retention can back up and cause hydronephrosis", ["To dose antimuscarinics", "To screen for diabetes", "To diagnose stress incontinence"], "Retained urine can damage the kidneys.", 1),
        q("Overflow from detrusor underactivity often leaks when?", "With no warning, often with position changes", ["Only with a sudden urge", "Only with coughing", "Only during sleep in women"], "The bladder fills silently and spills on movement.", 0)
      ],
      apply: [
        q("A 76-year-old diabetic woman dribbles all day, has to strain and feels she never empties. Which test confirms the problem?", "Post-void residual", ["Bladder stress test", "Q-tip test", "Urine cytology"], "Overflow is confirmed by a high PVR.", 1),
        q("A 72-year-old man with a weak stream and hesitancy has started wetting the bed. Which test and exam come first?", "PVR plus DRE and UA", ["Cystoscopy and urodynamics", "CT abdomen", "Q-tip test"], "Overflow work-up starts with residual volume, prostate exam and UA.", 1),
        q("A 68-year-old woman's PVR is 450 mL and she leaks constantly. What is the next step?", "Check renal function and refer", ["Start oxybutynin", "Mid-urethral sling", "Kegels only"], "High retention risks the kidneys and needs a specialist.", 1),
        q("A 74-year-old woman leaks with coughing, but she also dribbles all day and has a PVR of 380 mL. What should you call it?", "Overflow incontinence with stress-like leaks", ["Pure stress incontinence", "Pure urgency incontinence", "Functional incontinence"], "A very full bladder can leak with a cough.", 0),
        q("A woman with suspected overflow incontinence is about to be started on oxybutynin by a colleague. Why is that a problem?", "Antimuscarinics weaken the detrusor and worsen retention", ["Oxybutynin raises blood pressure", "Oxybutynin causes polyuria", "Oxybutynin is only for men"], "Overflow needs better emptying, not a weaker detrusor.", 0)
      ]
    },

    /* ------------------------------------------------------------ 8 */
    {
      id: "08-recall-the-conditions-associated-with-detrusor",
      title: "8. Detrusor underactivity vs bladder outlet obstruction",
      description: "Recall the conditions associated with detrusor underactivity and bladder outlet obstruction causing overflow incontinence.",
      cards: [
        { title: "Detrusor underactivity: a weak pump", highYield: true, html:
          "<ul><li><b>Aging</b>: contractility and efficiency fall with age</li><li>Impaired <b>urothelial sensory</b> function</li>" +
          "<li>Smooth muscle <b>damage, fibrosis</b></li><li><b>Low estrogen</b> state</li>" +
          "<li><b>Peripheral neuropathy</b>: <b>diabetes, B12 deficiency, alcoholism</b></li>" +
          "<li><b>Spinal cord</b> damage to detrusor efferent nerves: <b>multiple sclerosis, spinal stenosis</b></li>" +
          "<li>Drugs: anticholinergics (standard link from the meds slides)</li></ul>" },
        { title: "Bladder outlet obstruction: a blocked pipe", highYield: true, html:
          "<p>Usually <b>external compression of the urethra</b>:</p>" +
          "<ul><li><b>Fibroids</b>, <b>advanced pelvic organ prolapse</b>, uterine incarceration</li>" +
          "<li><b>Overcorrection</b> of the urethra from prior pelvic floor surgery</li><li><b>Tumors</b>, <b>BPH</b>, <b>urethral stricture</b></li></ul>" +
          "<p>Clues: intermittent or slow stream, <b>hesitancy</b>, incomplete emptying; women often <b>strain</b>.</p>" +
          "<div class=\"box-mnemonic\"><span class=\"lbl\">Hook</span>Underactivity = the <b>pump</b> fails (nerves, age, muscle). Obstruction = the <b>pipe</b> is squeezed (prostate, prolapse, fibroids, stricture, tumor).</div>" }
      ],
      test: [
        q("Which peripheral neuropathies cause detrusor underactivity?", "Diabetes, B12 deficiency, alcoholism", ["Lead, mercury, arsenic", "Lupus, scleroderma, RA", "Hypothyroidism, Cushing's, Addison's"], "Neuropathy cuts the nerve signal to the detrusor.", 0),
        q("Which spinal conditions cause detrusor underactivity?", "Multiple sclerosis and spinal stenosis", ["Scoliosis and kyphosis", "Spondylolisthesis and whiplash", "Osteoporosis and Paget's"], "They damage the spinal detrusor efferent nerves.", 0),
        q("Which hormonal state is linked to detrusor underactivity?", "Low estrogen", ["High testosterone", "High cortisol", "Low thyroid only"], "The deck lists low estrogen as a cause.", 0),
        q("How do most female causes of bladder outlet obstruction work?", "External compression of the urethra", ["Detrusor fibrosis", "Spinal cord damage", "Loss of bladder sensation"], "Fibroids and prolapse squeeze the urethra.", 1),
        q("Which surgical history can cause bladder outlet obstruction in women?", "Overcorrection of the urethra from prior pelvic floor surgery", ["Appendectomy", "Cholecystectomy", "C-section"], "An overtight repair kinks the urethra.", 1),
        q("Which condition is the classic male cause of obstructive overflow?", "BPH", ["Prostatitis", "Testicular torsion", "Varicocele"], "An enlarged prostate narrows the urethra.", 1),
        q("Which group causes overflow by a weak detrusor rather than a blockage?", "Aging, diabetic neuropathy and multiple sclerosis", ["BPH, fibroids and prolapse", "Urethral stricture and tumors", "Uterine incarceration and stricture"], "Those are pump problems, not pipe problems.", 1)
      ],
      apply: [
        q("A 63-year-old with 20 years of poorly controlled diabetes has a weak stream and a PVR of 400 mL; prostate is normal size. Likely mechanism?", "Detrusor underactivity from diabetic neuropathy", ["Bladder outlet obstruction from BPH", "Stress incontinence", "Detrusor overactivity"], "Neuropathy weakens the detrusor.", 0),
        q("A 48-year-old woman with a large uterine fibroid must strain to void and dribbles afterward. Mechanism?", "Bladder outlet obstruction from external compression", ["Detrusor underactivity", "Intrinsic sphincter deficiency", "Detrusor overactivity"], "Fibroids compress the urethra.", 1),
        q("A 56-year-old alcoholic with numb feet has overflow dribbling. Which mechanism?", "Detrusor underactivity from peripheral neuropathy", ["Urethral stricture", "Prolapse", "BPH"], "Alcoholic neuropathy weakens bladder emptying.", 0),
        q("A woman developed retention and overflow right after an anti-incontinence repair. Likely cause?", "Overcorrection of the urethra causing obstruction", ["Diabetic neuropathy", "Multiple sclerosis", "Low estrogen"], "An overtight repair obstructs the outlet.", 1),
        q("A 70-year-old man had urethral instrumentation years ago and now has a slow stream and overflow. Which obstruction?", "Urethral stricture", ["Fibroids", "Prolapse", "Uterine incarceration"], "Prior instrumentation scars the urethra.", 1)
      ]
    },

    /* ------------------------------------------------------------ 9 */
    {
      id: "09-given-a-clinical-vignette-identify-mixed",
      title: "9. Mixed incontinence: treat the dominant symptom",
      description: "Given a clinical vignette, identify mixed incontinence and how best to treat the dominant symptoms.",
      cards: [
        { title: "Recognize mixed incontinence", highYield: true, html:
          "<p>Symptoms of <b>both stress and urgency</b>: leaks with coughing, laughing or exercise <b>and</b> after sudden urges, while sleeping, after drinking a little water, or when touching or hearing running water.</p>" },
        { title: "Treat the dominant symptom", highYield: true, html:
          "<ol><li>Start with <b>lifestyle changes, pelvic floor exercises and bladder training</b> (they help both parts)</li>" +
          "<li>If medication is needed: <b>urgency-dominant</b> → treat like urgency (antimuscarinic or beta-3 agonist); <b>stress-dominant</b> → treat like stress</li>" +
          "<li>If pharmacotherapy fails: still a <b>surgical</b> candidate (<b>mid-urethral sling</b>), but success rates are <b>lower</b> than in pure stress</li></ol>" +
          "<div class=\"box-hy\"><span class=\"lbl\">Key</span>Ask which leak bothers her most and aim treatment there.</div>" }
      ],
      test: [
        q("What defines mixed incontinence?", "Symptoms of both stress and urgency incontinence", ["Stress and overflow together", "Urgency and functional together", "Leakage in both men and women"], "Mixed means stress plus urgency.", 0),
        q("Which trigger points to the urgency part of mixed incontinence?", "Hearing or touching running water", ["Coughing", "Lifting", "Jumping"], "Water cues set off detrusor contractions.", 0),
        q("What is the first step in treating mixed incontinence?", "Lifestyle changes, pelvic floor exercises and bladder training", ["Mid-urethral sling", "Oxybutynin right away", "Indwelling catheter"], "Conservative care helps both components.", 1),
        q("How is urgency-dominant mixed incontinence treated with drugs?", "Like pure urgency: antimuscarinic or beta-3 agonist", ["Like overflow: catheterization", "Like stress: sling first", "With duloxetine first"], "Treat the dominant symptom.", 1),
        q("How do surgical results in mixed incontinence compare with pure stress?", "Success rates are lower", ["They are higher", "They are identical", "Surgery is never done"], "The urgency part may persist after a sling.", 1)
      ],
      apply: [
        q("A 58-year-old leaks when she laughs and also has sudden urges with leakage on the way to the bathroom; the urges bother her most. Best drug step after behavioral therapy?", "An antimuscarinic or mirabegron", ["Mid-urethral sling first", "Duloxetine", "Clean intermittent catheterization"], "Urgency-dominant mixed is treated like urgency.", 1),
        q("A 52-year-old leaks with running and coughing several times a day and rarely with urges. Which approach targets her main problem?", "Treat like stress incontinence (Kegels, pessary, sling if needed)", ["Start oxybutynin", "Start mirabegron", "Indwelling catheter"], "Stress-dominant mixed is treated like stress.", 1),
        q("A woman leaks when she coughs and when she puts her key in the front door. What type is this?", "Mixed incontinence", ["Pure stress", "Pure urgency", "Overflow"], "Cough leaks plus cue-triggered urges is mixed.", 0),
        q("A woman with mixed incontinence failed behavioral therapy and two drugs and asks about a sling. What should she know?", "She can have one, but success is lower than in pure stress", ["Slings never work in mixed", "Success is better than in pure stress", "She needs a catheter instead"], "Mixed patients are surgical candidates with lower success.", 1)
      ]
    },

    /* ------------------------------------------------------------ 10 */
    {
      id: "10-recognize-the-different-medications-that-can",
      title: "10. How each listed drug affects the bladder (UpToDate chart)",
      description: "Recognize the different medications that can impact bladder function, per the PowerPoint listed medications which are based on provided UpToDate chart, and how they impact bladder function.",
      cards: [
        { title: "The chart, drug by drug", highYield: true, html: MEDS },
        { title: "Sort them by mechanism", highYield: true, html:
          "<table><tr><th>↓ Detrusor contractility</th><th>↑ Sphincter tone</th><th>↓ Sphincter tone</th><th>↑ Urine / contractions</th></tr>" +
          "<tr><td>1st-gen antihistamines, benzodiazepines, antimuscarinics, ACE inhibitors, antiarrhythmics, TCAs, skeletal muscle relaxants, beta-3 agonist, alcohol</td>" +
          "<td>Decongestants, opioids (plus ↓ fullness), alpha agonists, SNRIs (duloxetine)</td><td>Alpha-1 blockers</td><td>Diuretics, caffeine</td></tr></table>" +
          "<div class=\"box-mnemonic\"><span class=\"lbl\">Hook</span>Anything <b>anticholinergic</b> or <b>sedating</b> weakens the pump; anything that acts like <b>adrenaline</b> (decongestants) tightens the outlet.</div>" }
      ],
      test: [
        q("How do first-generation H1 blockers (diphenhydramine, hydroxyzine) affect the bladder?", "Decrease detrusor contractility", ["Increase sphincter tone", "Decrease sphincter tone", "Increase urine production"], "They are anticholinergic.", 0),
        q("How do decongestants (pseudoephedrine, phenylephrine) affect the bladder?", "Increase sphincter tone", ["Decrease detrusor contractility", "Decrease sphincter tone", "Increase urine production"], "Alpha stimulation tightens the outlet.", 0),
        q("Which two effects do opioids have on the bladder?", "Decrease fullness sensation and increase sphincter tone", ["Increase contractility and urine output", "Decrease sphincter tone and increase sensation", "Increase urine production only"], "Both effects favor retention.", 0),
        q("How do benzodiazepines (temazepam, clonazepam, alprazolam) affect the bladder?", "Muscle relaxation decreases detrusor contractility", ["They increase sphincter tone", "They increase urine output", "They decrease sphincter tone"], "Relaxed muscle empties poorly.", 0),
        q("How does duloxetine (Cymbalta), an SNRI, affect the bladder?", "Increases sphincter tone", ["Decreases detrusor contractility", "Decreases sphincter tone", "Increases urine production"], "That is why it can help stress incontinence.", 0),
        q("How do TCAs like amitriptyline affect the bladder?", "Decrease detrusor contractility", ["Increase sphincter tone", "Decrease sphincter tone", "Increase urine production"], "TCAs are anticholinergic.", 0),
        q("How does tamsulosin (Flomax) affect the bladder outlet?", "Decreases sphincter tone", ["Increases sphincter tone", "Increases detrusor contractility", "Decreases urine production"], "Alpha-1 blockade relaxes the bladder neck.", 0),
        q("How do diuretics affect bladder function?", "Increase urine production and contractility", ["Decrease detrusor contractility", "Increase sphincter tone", "Decrease sensation"], "More urine and more contractions mean frequency and urgency.", 0),
        q("Which cardiac drug class decreases detrusor contractility according to the chart?", "Antiarrhythmics (disopyramide, flecainide)", ["Alpha-1 blockers", "Diuretics", "Nitrates"], "Some antiarrhythmics are anticholinergic.", 0),
        q("How do oral estrogens affect continence?", "They increase urinary incontinence", ["They cure stress incontinence", "They cause retention", "They have no effect"], "Oral estrogen was linked to more incontinence (unlike topical vaginal estrogen).", 0),
        q("How does mirabegron affect the detrusor in the chart?", "Decreases contractility via beta-3 stimulation", ["Increases contractility", "Increases sphincter tone", "Decreases sphincter tone"], "Beta-3 agonism relaxes the detrusor.", 0),
        q("Which two everyday substances appear on the chart?", "Alcohol (↓ contractility) and caffeine (↑ contractility)", ["Sugar and salt", "Nicotine and chocolate", "Vitamin C and zinc"], "Both change how the bladder behaves.", 0)
      ],
      apply: [
        q("A man takes hydroxyzine for itching and now strains to void. What mechanism explains it?", "Anticholinergic decrease in detrusor contractility", ["Alpha-agonist sphincter tightening", "Polyuria", "Sphincter relaxation"], "Hydroxyzine is a first-generation antihistamine.", 0),
        q("A woman on alprazolam (Xanax) for anxiety develops retention. Why?", "Benzodiazepine muscle relaxation weakens the detrusor", ["It raises sphincter tone via alpha receptors", "It causes polyuria", "It numbs bladder sensation via opioid receptors"], "Benzodiazepines relax the detrusor.", 0),
        q("A man on flecainide for atrial fibrillation has a slow stream. Which mechanism from the chart applies?", "Antiarrhythmics decrease detrusor contractility", ["Antiarrhythmics raise sphincter tone", "Antiarrhythmics cause polyuria", "Antiarrhythmics relax the sphincter"], "The chart lists antiarrhythmics as reducing contractility.", 0),
        q("An older man takes cyclobenzaprine (Flexeril) for back spasm and can't fully empty. Why?", "Skeletal muscle relaxants decrease detrusor contractility", ["They increase urine output", "They relax the sphincter", "They cause bladder spasms"], "Muscle relaxants are on the retention list.", 0),
        q("A woman drinks four cups of coffee a day and has urgency. Which chart effect applies?", "Caffeine increases contractility and urine production", ["Caffeine decreases contractility", "Caffeine raises sphincter tone", "Caffeine has no bladder effect"], "Caffeine makes the bladder busier.", 0),
        q("A 70-year-old woman on oral hormone therapy has new leakage. What does the chart say?", "Oral estrogens increase urinary incontinence", ["Oral estrogens cause retention", "Oral estrogens cure urgency", "Oral estrogens have no effect"], "Oral estrogen is linked to more leakage.", 0)
      ]
    }
  ];
})();
