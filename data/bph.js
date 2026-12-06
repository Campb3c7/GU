/* Benign Prostatic Hyperplasia (Palmer, "Urologic Conditions with Pharm", Mon 12/7; part of the Urology Disorders class).
   Learn/Test/Apply, one section per syllabus objective, from the deck (source-material/text/urology-disorders.md,
   slides 62-118). Anything not on the slides is marked "(standard teaching)". No doses or prevalence statistics are
   tested (no LO asks); IPSS cutoffs, prostate-size cutoffs and time-to-effect are, because the LOs ask which drug to choose.
   Brand + generic names for drugs. Objective ids are progress keys: never rename. Only append questions. */
(function () {
  "use strict";
  function q(prompt, answer, wrong, why, card) {
    var o = { prompt: prompt, choices: [answer].concat(wrong), correct: 0, explanation: why };
    if (card != null) o.card = card;
    return o;
  }
  var AB = "<table><tr><th>Generation</th><th>Drugs</th><th>Selectivity</th><th>Pearls</th></tr>" +
    "<tr><td>1st</td><td>Phenoxybenzamine, phentolamine</td><td>Also block <b>alpha-2</b></td><td>Tachycardia, arrhythmias: <b>not used</b> for BPH</td></tr>" +
    "<tr><td>2nd</td><td><b>Terazosin (Hytrin)</b>, <b>doxazosin (Cardura)</b></td><td>Non-uroselective (alpha-1B in arterioles too)</td><td>Lower BP: <b>first-dose syncope</b>, orthostasis, dizziness → <b>slow titration, bedtime dosing</b></td></tr>" +
    "<tr><td>3rd</td><td><b>Tamsulosin (Flomax)</b>, <b>alfuzosin (Uroxatral)</b>, <b>silodosin (Rapaflo)</b></td><td><b>Uroselective</b> (alpha-1A, most prostate receptors)</td><td>Less hypotension; any time of day</td></tr>" +
    "<tr><td>-</td><td>Prazosin (Minipress)</td><td>-</td><td><b>Not recommended</b> for BPH</td></tr></table>";
  var CMP = "<table><tr><th></th><th>Alpha-1 blockers</th><th>5-ARIs</th></tr>" +
    "<tr><th>Relaxes prostate smooth muscle</th><td>Yes</td><td>No</td></tr><tr><th>Shrinks the prostate</th><td>No</td><td>Yes (about 25%)</td></tr>" +
    "<tr><th>Halts progression</th><td>No</td><td>Yes</td></tr><tr><th>Peak onset</th><td><b>1-6 weeks</b> (immediate benefit)</td><td><b>6-12 months</b> (up to 6 months to help)</td></tr>" +
    "<tr><th>Efficacy</th><td>++ (more symptom relief)</td><td>++ only if enlarged (over 50-60 g)</td></tr><tr><th>Lowers PSA</th><td>No</td><td>Yes (about half)</td></tr>" +
    "<tr><th>Sexual side effects</th><td>+</td><td>++</td></tr><tr><th>Cardiovascular side effects</th><td>Yes</td><td>No</td></tr></table>";

  window.GU_OBJECTIVES = window.GU_OBJECTIVES || {};
  window.GU_OBJECTIVES["bph"] = [
    /* ------------------------------------------------------------ 1 */
    {
      id: "01-describe-the-pathophysiology-and-recall-the",
      title: "1. Pathophysiology and the essential factors for BPH",
      description: "Describe the pathophysiology and recall the essential factors for the development of BPH.",
      cards: [
        { title: "The normal prostate", highYield: true, html:
          "<ul><li>Sits just <b>below the bladder</b> and <b>surrounds the urethra</b></li>" +
          "<li>Jobs: <b>secretes and propels ejaculate fluid</b>, and <b>protects secretions</b> with antibacterial effects (protein, enzymes, zinc) that nourish and protect sperm</li>" +
          "<li>Normal adult size about 20 g (walnut); usually grows after 50</li></ul>" },
        { title: "Three tissues, three drug targets", highYield: true, html:
          "<table><tr><th>Tissue</th><th>What it is</th><th>Drug target</th></tr>" +
          "<tr><td><b>Epithelial</b></td><td>Makes secretions; growth driven by <b>androgens</b> (testosterone, DHT)</td><td><b>5-ARIs</b> and alpha-1 blockers</td></tr>" +
          "<tr><td><b>Stroma</b></td><td>Fibrous <b>smooth muscle full of alpha-1 receptors</b>: NE → squeeze → poor emptying</td><td><b>Alpha-1 blockers</b></td></tr>" +
          "<tr><td><b>Capsule</b></td><td>Thin connective tissue around the gland</td><td>Alpha-1 blockers</td></tr></table>" +
          "<p>In BPH the <b>stroma : epithelium ratio is about 5 : 1</b>, which is why alpha-blockers work so well.</p>" },
        { title: "Where and how it grows", highYield: true, html:
          "<ul><li>BPH starts in the <b>transitional zone</b> (around the urethra)</li><li>The <b>hyperplastic nodules are mostly stromal</b></li></ul>" +
          "<p>Nodules enlarge → <b>compress</b> normal prostate tissue → duct lumens blur → a <b>thick smooth-muscle capsule</b> forms → the enlarging gland <b>partially obstructs the urethra</b>.</p>" +
          "<div class=\"box-hy\"><span class=\"lbl\">Contrast</span>Prostate cancer usually arises in the <b>peripheral zone</b>, which is why DRE finds cancer nodules (standard teaching).</div>" },
        { title: "Essential factors: age + Leydig cells (testes)", highYield: true, html:
          "<ul><li>Testosterone, <b>DHT</b> and estrogen play a role, but they are <b>not sufficient</b> to cause BPH</li>" +
          "<li><b>Age and Leydig cells are essential</b> (no testes, no BPH)</li>" +
          "<li><b>5-alpha reductase</b> converts testosterone to <b>DHT</b>; DHT <b>increases cell proliferation</b> (type 2 in prostate stroma; DHT also made peripherally by types 1 and 2)</li></ul>" +
          "<div class=\"box-mnemonic\"><span class=\"lbl\">Hook</span>BPH needs <b>time and testes</b>.</div>" }
      ],
      test: [
        q("Where does BPH primarily develop?", "The transitional zone", ["The peripheral zone", "The central zone", "The anterior fibromuscular stroma"], "The transitional zone surrounds the urethra, so growth there obstructs.", 2),
        q("What are BPH nodules mainly made of?", "Stromal components", ["Epithelial cancer cells", "Fat", "Calcified stones"], "BPH is mostly a stromal smooth-muscle overgrowth.", 2),
        q("Which two factors are essential for BPH to develop?", "Age and Leydig cells", ["Estrogen and obesity", "Smoking and caffeine", "Infection and trauma"], "Without aging testes making androgens, BPH doesn't develop.", 3),
        q("What does 5-alpha reductase do?", "Converts testosterone to DHT", ["Converts DHT to estrogen", "Breaks down PSA", "Converts cortisol to cortisone"], "DHT is the potent androgen that drives prostate growth.", 3),
        q("What does DHT do in the prostate?", "Increases cell proliferation", ["Relaxes the stroma", "Lowers PSA", "Causes apoptosis"], "DHT stimulates growth factors and proliferation.", 3),
        q("Which prostate tissue is full of alpha-1 receptors?", "The stroma", ["The epithelium", "The seminal vesicles", "The urethral mucosa"], "Stromal smooth muscle contracts with norepinephrine.", 1),
        q("Which prostate tissue is the target of 5-alpha reductase inhibitors?", "Epithelial tissue", ["The capsule only", "Stroma only", "The bladder neck"], "Androgen-driven epithelial growth is blocked by 5-ARIs.", 1),
        q("What is the stromal to epithelial ratio in BPH?", "About 5 to 1", ["About 1 to 5", "About 1 to 1", "About 10 to 1 epithelial"], "BPH is stroma-heavy.", 1),
        q("Are testosterone, DHT and estrogen enough on their own to cause BPH?", "No, they play a role but are not sufficient", ["Yes, any one is enough", "Only estrogen is enough", "Only DHT is enough"], "Age and Leydig cells are also essential.", 3),
        q("What happens as BPH nodules enlarge?", "Normal tissue is compressed and the urethra is partially obstructed", ["The prostate becomes soft and atrophies", "The bladder shrinks", "The ureters dilate first"], "Growth around the urethra narrows it.", 2),
        q("What are the two main functions of the prostate?", "Secrete and propel ejaculate fluid, and protect secretions with antibacterial effects", ["Store sperm and make testosterone", "Filter urine and make renin", "Make sperm and absorb fluid"], "Prostatic fluid nourishes and protects sperm.", 0)
      ],
      apply: [
        q("A man had both testes removed at 30 for cancer. At 75, how likely is BPH?", "Unlikely, because Leydig cells are essential", ["Very likely, age alone causes it", "Certain, estrogen drives it", "Same as any man"], "Without testicular androgens BPH doesn't develop.", 3),
        q("Why does an alpha-1 blocker help a man with BPH so quickly?", "BPH tissue is mostly stromal smooth muscle full of alpha-1 receptors", ["It shrinks the epithelium", "It lowers DHT", "It kills prostate cells"], "Relaxing the stroma opens the urethra right away.", 1),
        q("Why does BPH cause urinary symptoms even though it is benign?", "It grows in the transitional zone around the urethra", ["It always spreads to the bladder", "It grows in the peripheral zone", "It invades the ureters"], "Location next to the urethra causes obstruction.", 2),
        q("Why does finasteride shrink the prostate?", "It blocks 5-alpha reductase so less DHT drives growth", ["It blocks alpha-1 receptors", "It blocks testosterone production in the testes", "It destroys stromal cells"], "Less DHT means less proliferation.", 3)
      ]
    },

    /* ------------------------------------------------------------ 2 */
    {
      id: "02-recall-the-risk-factors-that-increase",
      title: "2. Risk factors that raise and lower BPH risk",
      description: "Recall the risk factors that increase and decrease the risk of developing BPH.",
      cards: [
        { title: "Nonmodifiable", highYield: true, html:
          "<ul><li><b>Age</b>: grows after 50; prevalence climbs with every decade</li>" +
          "<li><b>Race</b>: <b>Black men</b> have larger prostates and more moderate-severe LUTS; <b>Asian men are less likely</b> to have BPH</li>" +
          "<li><b>Family history</b>: ↑ BPH with family history of <b>bladder cancer</b>; <b>NO association</b> with family history of <b>prostate cancer</b></li>" +
          "<li><b>Genetics</b>: families with BPH get earlier-onset BPH</li><li><b>Prostatitis</b>: linked to ↑ BPH</li></ul>" },
        { title: "Modifiable", highYield: true, html:
          "<table><tr><th>↑ Risk</th><th>↓ Risk</th></tr>" +
          "<tr><td><b>Obesity, metabolic syndrome</b>, impaired fasting glucose, <b>diabetes</b> (faster growth, larger glands)<br><b>Coffee/caffeine</b><br><b>Alcohol</b> (also interferes with BPH drugs)<br><b>High PSA</b>, <b>beta blockers</b>, <b>heavy smoking</b></td>" +
          "<td><b>Exercise</b></td></tr></table>" },
        { title: "Conditions that make LUTS worse", highYield: true, html:
          "<ul><li><b>Cardiovascular risk factors</b>: alpha-adrenergic fibers drive both hypertension and BPH; heart disease and HTN mean worse LUTS</li>" +
          "<li><b>Heart failure</b>: <b>BNP</b> release plus edema → more urine, especially at <b>night</b></li>" +
          "<li><b>Neurologic conditions</b>: worsen and confuse the picture</li>" +
          "<li><b>Diabetes</b>: ↓ bladder sensation, ↓ detrusor contractility, incomplete emptying, and <b>glucose osmotic diuresis</b> → polyuria</li></ul>" }
      ],
      test: [
        q("Which race has larger prostates and more moderate-severe LUTS?", "Black men", ["Asian men", "Hispanic men", "White men only"], "The deck reports larger prostates and worse LUTS in Black men.", 0),
        q("Which group is less likely to have BPH?", "Asian men", ["Black men", "White men", "Men with metabolic syndrome"], "Asian men have the lowest BPH rates in the deck.", 0),
        q("Which family history is linked to increased BPH risk?", "Bladder cancer", ["Prostate cancer", "Colon cancer", "Breast cancer"], "The deck ties BPH to a family history of bladder cancer.", 0),
        q("What is the relationship between BPH and a family history of prostate cancer?", "No association", ["Strong positive association", "Protective", "Only in Asian men"], "The deck says there is no association.", 0),
        q("Which infection-related condition increases BPH risk?", "Prostatitis", ["Epididymitis", "Urethritis", "Orchitis"], "A longitudinal study linked prostatitis to BPH.", 0),
        q("Which modifiable factor decreases BPH risk?", "Exercise", ["Coffee", "Alcohol", "Beta blockers"], "Exercise is the deck's protective factor.", 1),
        q("Which medication class increases BPH risk per the deck?", "Beta blockers", ["Alpha blockers", "Statins", "ACE inhibitors"], "Beta blockers are listed with high PSA and heavy smoking.", 1),
        q("Which metabolic conditions increase LUTS/BPH progression?", "Obesity, metabolic syndrome and diabetes", ["Hypothyroidism and anemia", "Low cholesterol and low BMI", "Gout and psoriasis"], "They are linked to faster prostate growth.", 1),
        q("Besides raising risk, how does alcohol affect BPH?", "It can interfere with BPH medications", ["It shrinks the prostate", "It lowers PSA", "It relaxes the stroma permanently"], "The deck notes alcohol interferes with BPH drugs.", 1),
        q("Why does heart failure worsen nighttime BPH symptoms?", "BNP release and edema increase urine production at night", ["Heart failure enlarges the prostate", "Heart failure blocks alpha receptors", "Heart failure causes urethral stricture"], "Fluid mobilized at night means more nocturia.", 2),
        q("How does diabetes worsen LUTS?", "Less bladder sensation and contractility plus glucose osmotic diuresis", ["It shrinks the bladder", "It causes prostate cancer", "It tightens the external sphincter"], "Diabetes weakens the bladder and makes more urine.", 2)
      ],
      apply: [
        q("A 58-year-old Black man with obesity and diabetes drinks 4 coffees a day. Which of his factors raise BPH risk?", "Race, obesity, diabetes and caffeine", ["Only his age", "None of them", "Only caffeine"], "All four are listed as raising risk or progression.", 0),
        q("A 62-year-old asks what he can do to lower his BPH risk. Best advice from the deck?", "Exercise regularly", ["Drink more coffee", "Start a beta blocker", "Drink alcohol nightly"], "Exercise is the protective factor.", 1),
        q("A 70-year-old with BPH and new heart failure now gets up 5 times a night. Why?", "Heart failure raises nighttime urine output through BNP and edema", ["His prostate doubled overnight", "He developed prostate cancer", "Heart failure causes stress incontinence"], "Mobilized edema fluid and BNP cause nocturia.", 2),
        q("A 55-year-old's father had prostate cancer and his brother has bladder cancer. Which family history raises his BPH risk?", "His brother's bladder cancer", ["His father's prostate cancer", "Both equally", "Neither"], "BPH is linked to family bladder cancer, not prostate cancer.", 0)
      ]
    },

    /* ------------------------------------------------------------ 3 */
    {
      id: "03-recognize-the-clinical-manifestations-and-physical",
      title: "3. Presentation, exam, work-up and diagnosis of BPH",
      description: "Recognize the clinical manifestations and physical exam findings of BPH, and formulate a workup (labs/imaging), diagnosis, and treatment plan when given a clinical vignette.",
      cards: [
        { title: "LUTS: storage vs voiding", highYield: true, html:
          "<table><tr><th>Storage (irritative)</th><th>Voiding (obstructive)</th></tr>" +
          "<tr><td>Daytime <b>frequency</b><br><b>Nocturia</b><br><b>Urgency</b><br>Incontinence</td>" +
          "<td><b>Slow</b> stream, splitting or spraying<br><b>Intermittent</b> stream<br><b>Hesitancy</b>, <b>straining</b><br><b>Terminal dribbling</b></td></tr></table>" +
          "<p>Telling them apart guides testing and treatment (irritative-dominant men may need an anticholinergic). Many men with BPH are <b>asymptomatic</b>; gland size and symptoms <b>correlate poorly</b>.</p>" },
        { title: "IPSS (AUA symptom score)", highYield: true, html:
          "<p>7 questions scored 0-5: incomplete emptying, frequency, intermittency, urgency, weak stream, straining, nocturia; plus a quality-of-life question.</p>" +
          "<table><tr><th>Score</th><th>Severity</th><th>Usual first drug</th></tr><tr><td><b>0-7</b></td><td>Mild</td><td>Alpha-1 blocker if bothersome</td></tr>" +
          "<tr><td><b>8-19</b></td><td>Moderate</td><td>Alpha-1 blocker</td></tr><tr><td><b>20-35</b></td><td>Severe</td><td>Alpha-1 blocker + 5-ARI; refer (over 20)</td></tr></table>" },
        { title: "History and DRE", highYield: true, html:
          "<ul><li>History: urethral trauma, infection or instrumentation (stricture), gross hematuria, neuro disease, smoking, drugs that weaken the detrusor (<b>anticholinergics</b>) or tighten the outlet (<b>sympathomimetics</b> such as pseudoephedrine), nocturia/polyuria → <b>voiding diary</b></li>" +
          "<li><b>DRE</b>: normal = walnut, firm, nontender, two lobes with a <b>median sulcus</b>. <b>BPH = enlarged, symmetric, smooth</b></li>" +
          "<li><b>Exquisitely tender</b> → prostatitis. <b>Asymmetry or nodules</b> → suspect cancer</li>" +
          "<li>Check <b>rectal tone</b>: ↓ tone or absent perineal sensation → neurologic cause → neuro exam</li>" +
          "<li>Size grades: I normal (~20 g) ... III loses the median sulcus (~60 g) ... IV can't reach the top (80 g or more)</li>" +
          "<li><b>No biopsy</b> needed to diagnose BPH: symptoms + exam</li></ul>" },
        { title: "Work-up", highYield: true, html:
          "<table><tr><th>Test</th><th>When</th></tr><tr><td><b>Urinalysis</b></td><td>Everyone (culture only if UTI suspected)</td></tr>" +
          "<tr><td><b>PSA</b></td><td><b>Shared decision</b>; screening ages 50-69; check <b>before starting a 5-ARI</b>; strongly consider referral if it <b>doubles in a year</b></td></tr>" +
          "<tr><td>Serum creatinine</td><td>Only if renal impairment suspected; if high → <b>GU ultrasound</b></td></tr>" +
          "<tr><td><b>PVR</b> and <b>uroflowmetry</b></td><td>Initial tests: look for retention and other voiding disorders</td></tr>" +
          "<tr><td>Urine cytology</td><td>Smokers, or worsening/non-responding symptoms (bladder cancer)</td></tr>" +
          "<tr><td>Pressure-flow study</td><td>Worsening symptoms</td></tr><tr><td>GU ultrasound</td><td>Renal dysfunction or UTI (rule out obstruction)</td></tr>" +
          "<tr><td>Urethrocystoscopy</td><td>History suggesting stricture or bladder neck contracture; finds stricture, bladder stones, cancer</td></tr></table>" +
          "<p>PSA pitfalls: BPH itself raises PSA (free PSA tracks prostate volume better); cancer can have a normal PSA; 5-ARIs lower PSA.</p>" },
        { title: "Differential and complications", highYield: true, html:
          "<ul><li><b>Urethral stricture</b>: prior instrumentation/trauma, recurrent UTIs</li><li><b>Bladder neck contracture</b>: prior urologic surgery or prostate radiation</li>" +
          "<li><b>Prostate cancer</b>: usually asymptomatic; nodules, rising PSA</li><li><b>UTI / acute prostatitis</b>: irritative symptoms, dysuria, pain → culture</li>" +
          "<li><b>Neurogenic bladder</b>: chronic neuro disease (MS)</li><li>BPH + <b>hematuria</b>: <b>bladder stones</b> (painless hematuria with incomplete emptying) or <b>bladder cancer</b> (painless hematuria, smoker): hematuria still needs a work-up</li></ul>" +
          "<p><b>Untreated BPH</b> → acute urinary retention, recurrent UTIs, <b>hydronephrosis</b>, <b>renal failure</b>.</p>" }
      ],
      test: [
        q("Which symptoms are storage (irritative) LUTS?", "Frequency, nocturia, urgency", ["Hesitancy, straining, weak stream", "Terminal dribbling and spraying", "Intermittent stream and straining"], "Storage symptoms come from an irritable filling bladder.", 0),
        q("Which symptoms are voiding (obstructive) LUTS?", "Hesitancy, weak stream, straining, terminal dribbling", ["Frequency, urgency, nocturia", "Dysuria and fever", "Hematuria and flank pain"], "Voiding symptoms come from pushing against obstruction.", 0),
        q("How well does prostate size predict BPH symptoms?", "Poorly", ["Perfectly", "Only in men over 80", "Only on ultrasound"], "Some large glands cause no symptoms and vice versa.", 0),
        q("What IPSS score range is moderate?", "8-19", ["0-7", "20-35", "36-50"], "IPSS 8-19 is moderate.", 1),
        q("What IPSS score range is severe?", "20-35", ["8-19", "0-7", "10-15"], "IPSS 20 or more is severe.", 1),
        q("How does BPH feel on DRE?", "Enlarged, smooth and symmetric", ["Hard with a nodule on one side", "Exquisitely tender and boggy", "Small and atrophic"], "Benign growth is uniform.", 2),
        q("What does asymmetry or a nodule on DRE suggest?", "Prostate cancer", ["BPH", "Prostatitis", "Normal aging"], "Cancer causes focal hard areas.", 2),
        q("What does an exquisitely tender prostate suggest?", "Prostatitis", ["BPH", "Prostate cancer", "Normal prostate"], "Inflammation makes the gland very tender.", 2),
        q("What does decreased rectal sphincter tone in a man with LUTS suggest?", "A neurologic cause", ["BPH", "Prostate cancer", "A UTI"], "Poor tone points to nerve damage, so examine the nervous system.", 2),
        q("Is a prostate biopsy needed to diagnose BPH?", "No", ["Yes, always", "Only if the gland is over 30 g", "Only in Black men"], "BPH is diagnosed by symptoms and exam.", 2),
        q("Which two initial tests look for retention or other voiding disorders in BPH?", "Post-void residual and uroflowmetry", ["Cystoscopy and CT", "Urine cytology and biopsy", "Pressure-flow study and MRI"], "They measure emptying and stream.", 3),
        q("When is serum creatinine checked in BPH?", "Only when renal impairment is suspected", ["In every man at every visit", "Never", "Only before a PSA"], "Creatinine isn't routine unless kidneys may be affected.", 3),
        q("What do you order if a BPH patient's creatinine is high?", "Genitourinary ultrasound", ["Prostate biopsy", "Bone scan", "Testicular ultrasound"], "Ultrasound looks for hydronephrosis from obstruction.", 3),
        q("When should PSA be checked relative to starting a 5-ARI?", "Before starting it", ["Only after 1 year on it", "Never on a 5-ARI", "Only if the man is over 80"], "5-ARIs lower PSA, so get a baseline first.", 3),
        q("Which PSA trend strongly suggests referral?", "PSA doubling within one year", ["A stable PSA of 2", "A PSA that falls on finasteride", "A PSA of 1.5 at age 60"], "Rapid rise suggests cancer.", 3),
        q("Which test is useful for a man whose history suggests urethral stricture?", "Urethrocystoscopy", ["Uroflow alone", "Urine cytology", "Renal scan"], "It shows strictures, stones and tumors directly.", 3),
        q("What do painless hematuria and incomplete bladder emptying suggest in a BPH patient?", "Bladder stones", ["Bladder cancer only", "Prostatitis", "Urethral stricture"], "Stagnant urine forms stones that bleed.", 4),
        q("Which BPH differential has a history of prior urologic surgery or prostate radiation?", "Bladder neck contracture", ["Urethral stricture from a straddle injury", "Prostatitis", "Neurogenic bladder"], "Scarring at the bladder neck follows surgery or radiation.", 4),
        q("Which complications can untreated BPH cause?", "Acute retention, recurrent UTIs, hydronephrosis, renal failure", ["Prostate cancer and testicular atrophy", "Stress incontinence only", "Hypercalcemia"], "Obstruction backs up into the bladder and kidneys.", 4)
      ],
      apply: [
        q("A 66-year-old has nocturia, weak stream, hesitancy and terminal dribbling. DRE shows a smooth, symmetric, enlarged prostate. UA is normal. IPSS is 12. Diagnosis and first drug?", "Moderate BPH: an alpha-1 blocker", ["Severe BPH: TURP", "Prostate cancer: biopsy", "Prostatitis: antibiotics"], "Moderate symptoms with a benign exam start with an alpha-1 blocker.", 1),
        q("A 73-year-old with BPH, HTN and DM has a PSA that rose from 7.1 to 16.4 in a year and an asymmetric prostate with 2 nodules. Next step?", "Refer to urology for a cancer work-up (biopsy)", ["Start tamsulosin and recheck in a year", "Start finasteride to lower the PSA", "Repeat PSA in 5 years"], "A doubling PSA and nodules suggest prostate cancer.", 3),
        q("A 68-year-old with BPH has gross painless hematuria and smokes 2 packs a day. What should you do?", "Work up the hematuria (cytology, cystoscopy referral)", ["Blame BPH and reassure", "Start an alpha-blocker only", "Order a PSA only"], "BPH can bleed, but bladder cancer must be excluded.", 4),
        q("A 60-year-old with LUTS has a history of a straddle injury and recurrent UTIs. Which diagnosis should be excluded?", "Urethral stricture", ["Bladder neck contracture from radiation", "Prostatitis", "Testicular torsion"], "Trauma and recurrent UTIs suggest a stricture.", 4),
        q("A 70-year-old with BPH has a creatinine of 2.4 (was 1.0). Next test?", "Genitourinary (renal) ultrasound", ["Prostate biopsy", "Urine cytology only", "Bone scan"], "Look for hydronephrosis from obstruction.", 3),
        q("A 64-year-old with LUTS has a tender, warm prostate, fever and dysuria. Best next step?", "Urine culture: think acute prostatitis", ["Start finasteride", "IPSS and alpha-blocker", "TURP"], "Irritative symptoms with tenderness suggest infection.", 4),
        q("A 69-year-old with BPH symptoms has poor rectal tone and absent perineal sensation. What next?", "A full neurologic exam", ["Start tamsulosin and stop there", "Prostate biopsy", "TURP"], "These findings suggest a neurologic cause.", 2),
        q("A 62-year-old with BPH started cetirizine-D (with pseudoephedrine) and now strains much more. What history piece explains it?", "A sympathomimetic increasing outflow resistance", ["An anticholinergic increasing contractility", "A diuretic decreasing output", "An alpha-blocker effect"], "Sympathomimetics tighten the prostate and bladder neck.", 2)
      ]
    },

    /* ------------------------------------------------------------ 4 */
    {
      id: "04-discriminate-the-differences-between-when-to",
      title: "4. Treat in primary care or refer to urology?",
      description: "Discriminate the differences between when to treat a BPH case and refer the case to urology.",
      cards: [
        { title: "Treat in primary care", highYield: true, html:
          "<ul><li><b>Behavioral and lifestyle changes first</b> (before or alongside drugs): avoid fluids before bed or outings, cut caffeine and alcohol, <b>double voiding</b>, avoid drugs that worsen symptoms (diuretics, retention drugs)</li>" +
          "<li>Drugs only if symptoms <b>significantly affect quality of life</b> (unless bladder outlet obstruction has developed). Many men stabilize or improve without treatment</li>" +
          "<li>Mild-moderate symptoms: alpha-1 blocker; add/switch per the medication rules</li>" +
          "<li><b>Re-evaluate within 6 months</b> of starting a drug (response and side effects)</li></ul>" },
        { title: "Refer to urology", highYield: true, html:
          "<ul><li><b>Bladder outlet obstruction</b> with injury:<ul><li>Upper tract: <b>hydronephrosis</b>, <b>renal insufficiency</b></li>" +
          "<li>Lower tract: <b>urinary retention</b>, <b>recurrent infection</b>, <b>bladder decompensation</b></li></ul></li>" +
          "<li>Symptoms with <b>autonomic or severe peripheral neuropathy</b></li><li>Symptoms after <b>invasive treatment of the urethra or prostate</b></li>" +
          "<li>Men <b>under 45</b></li><li><b>Abnormal prostate exam</b></li><li><b>Hematuria without infection</b> (x2-3)</li><li><b>Incontinence</b></li>" +
          "<li><b>Severe symptoms (IPSS over 20)</b></li><li>PSA <b>doubling in a year</b></li></ul>" +
          "<div class=\"box-mnemonic\"><span class=\"lbl\">Hook</span>Refer the <b>young</b>, the <b>bloody</b>, the <b>lumpy</b>, the <b>leaky</b>, the <b>severe</b>, the <b>blocked</b> and the <b>already operated</b>.</div>" }
      ],
      test: [
        q("What is first-line BPH treatment?", "Behavioral and lifestyle changes", ["TURP", "Finasteride", "Tadalafil"], "The deck stresses lifestyle first.", 0),
        q("Which behavioral tip helps BPH patients empty better?", "Double voiding", ["Drinking more fluid at bedtime", "Adding a decongestant", "Holding urine as long as possible"], "Voiding twice empties the bladder more completely.", 0),
        q("When does BPH need drug therapy if there is no outlet obstruction?", "When symptoms significantly affect quality of life", ["As soon as BPH is diagnosed", "Whenever the prostate is over 20 g", "Only after age 80"], "Many men stabilize without treatment.", 0),
        q("When should a man started on a BPH drug be re-evaluated?", "Within 6 months", ["In 5 years", "Only if he goes into retention", "Within 48 hours"], "Check response and side effects within 6 months.", 0),
        q("Which age is a reason to refer a man with LUTS to urology?", "Under 45", ["Over 65", "50-60", "Any age over 50"], "BPH symptoms in young men suggest another cause.", 1),
        q("Which IPSS score is a reason to refer?", "Over 20 (severe)", ["Under 8", "8-12", "Any score over 5"], "Severe symptoms go to urology.", 1),
        q("Which upper tract findings in BPH mean referral?", "Hydronephrosis or renal insufficiency", ["Normal ultrasound", "A small simple renal cyst", "Normal creatinine"], "Obstruction damaging the kidneys needs urology.", 1),
        q("Which lower tract findings in BPH mean referral?", "Retention, recurrent infection, bladder decompensation", ["Mild nocturia once a night", "Occasional urgency", "Mild hesitancy"], "These show the bladder is being harmed.", 1),
        q("Which neurologic history means a man with LUTS should be referred?", "Autonomic or severe peripheral neuropathy", ["Migraines", "Bell's palsy years ago", "Carpal tunnel"], "Neuropathy can cause a neurogenic bladder.", 1),
        q("Which hematuria finding means BPH referral?", "Hematuria without infection on 2-3 checks", ["Hematuria only during a treated UTI", "None, hematuria is always from BPH", "One trace after a marathon only"], "Unexplained hematuria needs a cancer work-up.", 1)
      ],
      apply: [
        q("A 41-year-old has weak stream and hesitancy. DRE is normal. Next step?", "Refer to urology because he is under 45", ["Start tamsulosin and stop there", "Reassure", "Finasteride"], "LUTS in a young man needs urology.", 1),
        q("A 67-year-old with IPSS 24 and a 70 g prostate. What is right?", "Refer to urology and start combination therapy", ["Lifestyle only", "Reassure and recheck in 2 years", "Finasteride alone with no follow-up"], "Severe symptoms mean referral; combination is the drug choice.", 1),
        q("A 70-year-old with BPH has bilateral hydronephrosis on ultrasound. Plan?", "Refer to urology", ["Increase fluids", "Start mirabegron", "Recheck in a year"], "Upper tract injury from obstruction needs urology.", 1),
        q("A 63-year-old with mild bothersome nocturia (IPSS 6) drinks 3 beers each evening. First step?", "Lifestyle changes: less evening fluid and alcohol", ["TURP", "Finasteride + tamsulosin", "Urology referral"], "Mild symptoms start with behavior changes.", 0),
        q("A 65-year-old had a TURP 3 years ago and now has recurrent LUTS. What should you do?", "Refer to urology", ["Start an alpha-blocker and stop there", "Reassure", "Order a testicular ultrasound"], "Symptoms after invasive prostate treatment go to urology.", 1),
        q("A 69-year-old with BPH has had 3 UTIs this year and a PVR of 350 mL. Plan?", "Refer to urology", ["More cranberry juice", "Antibiotics only", "Start oxybutynin"], "Recurrent infection and retention are lower tract injury.", 1),
        q("A 60-year-old with moderate BPH symptoms had tamsulosin started 4 months ago. When should he be seen?", "Now, within 6 months of starting, to check response and side effects", ["Only in 2 years", "Only if retention occurs", "Never again"], "Re-evaluate within 6 months of a new drug.", 0)
      ]
    },

    /* ------------------------------------------------------------ 5 */
    {
      id: "05-choose-the-proper-medication-both-single",
      title: "5. Choosing the BPH drug (single and combination)",
      description: "Choose the proper medication (both single and combination therapy) for BPH management.",
      cards: [
        { title: "Single drugs: who gets what", highYield: true, html:
          "<table><tr><th>Patient</th><th>Drug</th></tr>" +
          "<tr><td><b>Mild (IPSS under 8) to moderate (8-19)</b> symptoms</td><td><b>Alpha-1 blocker</b>: initial treatment, immediate benefit, most prescribed</td></tr>" +
          "<tr><td>Can't tolerate alpha-blockers, not mainly irritative, <b>no ED</b>, or failed alpha-blocker; <b>large prostate (over 50-60 g)</b></td><td><b>5-ARI</b>: finasteride (Proscar), dutasteride (Avodart); up to 6 months to work</td></tr>" +
          "<tr><td><b>Mild-moderate BPH + erectile dysfunction</b></td><td><b>PDE-5 inhibitor</b>: <b>tadalafil (Cialis)</b> is FDA approved for BPH (sildenafil (Viagra), avanafil (Stendra), vardenafil (Levitra, Staxyn) off label)</td></tr>" +
          "<tr><td><b>Low PVR + mainly irritative</b> symptoms</td><td><b>Anticholinergic</b> (oxybutynin (Ditropan), tolterodine (Detrol), solifenacin (Vesicare)...), usually added to an alpha-blocker</td></tr></table>" },
        { title: "Combinations", highYield: true, html:
          "<table><tr><th>Combination</th><th>When</th></tr>" +
          "<tr><td><b>Alpha-1 blocker + 5-ARI</b></td><td><b>Severe</b> symptoms (<b>IPSS 20 or more</b>) and/or no adequate response to <b>maximal alpha-blocker</b></td></tr>" +
          "<tr><td><b>Tadalafil + 5-ARI</b></td><td>Selected men with BPH and ED</td></tr>" +
          "<tr><td><b>Alpha-1 blocker + anticholinergic</b></td><td><b>Low PVR</b> with irritative symptoms that persist on an alpha-blocker; or persistent symptoms on anticholinergic alone (add the alpha-blocker)</td></tr></table>" +
          "<div class=\"box-hy\"><span class=\"lbl\">Ladder</span>Lifestyle → alpha-blocker → add 5-ARI (big gland, severe) or anticholinergic (irritative, low PVR) → surgery if still bad after 12-24 months of combination.</div>" }
      ],
      test: [
        q("What is the initial drug for mild to moderate BPH symptoms?", "Alpha-1 blocker", ["5-alpha reductase inhibitor", "Anticholinergic", "PDE-5 inhibitor"], "Alpha-blockers give immediate relief.", 0),
        q("Which is the most commonly prescribed BPH drug class?", "Alpha-1 blockers", ["5-ARIs", "PDE-5 inhibitors", "Anticholinergics"], "Fast relief makes them first choice.", 0),
        q("Which BPH patients do best with a 5-ARI?", "Men with larger prostates (over 50-60 g)", ["Men with tiny prostates", "Men with ED", "Men with mainly irritative symptoms"], "5-ARIs work by shrinking an enlarged gland.", 0),
        q("Why might a 5-ARI be avoided in a man with ED?", "5-ARIs worsen sexual function", ["5-ARIs cause hypotension", "5-ARIs block PDE-5", "5-ARIs raise PSA"], "Decreased libido and ED are 5-ARI side effects.", 0),
        q("Which PDE-5 inhibitor is FDA approved for BPH?", "Tadalafil (Cialis)", ["Sildenafil (Viagra)", "Vardenafil (Levitra)", "Avanafil (Stendra)"], "Only tadalafil carries the BPH approval.", 0),
        q("Which BPH patient is a good fit for an anticholinergic?", "A man with low PVR and mainly irritative symptoms", ["A man in urinary retention", "A man with a PVR of 400 mL", "A man with only weak stream"], "Anticholinergics treat storage symptoms if emptying is fine.", 0),
        q("Which IPSS score calls for alpha-blocker plus 5-ARI?", "20 or more", ["Under 8", "8-12", "Any score"], "Severe symptoms get combination therapy.", 1),
        q("When else is alpha-blocker plus 5-ARI used?", "When maximal alpha-blocker monotherapy isn't enough", ["As first treatment for mild symptoms", "When the PVR is high and irritative symptoms persist", "Only after TURP"], "Add the 5-ARI after alpha-blocker failure.", 1),
        q("Which combination suits a man whose urgency persists on tamsulosin and whose PVR is low?", "Alpha-blocker + anticholinergic", ["Alpha-blocker + decongestant", "5-ARI + diuretic", "Two alpha-blockers"], "Add an anticholinergic for persistent irritative symptoms.", 1),
        q("Which combination may be used in selected men with BPH and ED?", "Tadalafil + 5-ARI", ["Sildenafil + tamsulosin at full dose", "Doxazosin + nitrate", "Finasteride + testosterone"], "Tadalafil treats both problems and pairs with a 5-ARI.", 1)
      ],
      apply: [
        q("A 61-year-old with IPSS 11 and a 35 g prostate. Which drug first?", "Tamsulosin (Flomax)", ["Finasteride (Proscar)", "Oxybutynin (Ditropan)", "TURP"], "Moderate symptoms start with an alpha-blocker.", 0),
        q("A 64-year-old with moderate BPH symptoms also has ED and wants one pill. Which drug?", "Tadalafil (Cialis)", ["Finasteride (Proscar)", "Doxazosin (Cardura)", "Oxybutynin (Ditropan)"], "Tadalafil is approved for BPH and treats ED.", 0),
        q("A 71-year-old with IPSS 23 and an 80 g prostate. Best drug regimen?", "Alpha-1 blocker + 5-ARI", ["Alpha-blocker alone", "5-ARI alone", "Anticholinergic alone"], "Severe symptoms with a large gland need combination.", 1),
        q("A 66-year-old on maximal tamsulosin still has bothersome obstructive symptoms; prostate is 65 g. Next drug step?", "Add a 5-ARI such as dutasteride (Avodart)", ["Add pseudoephedrine", "Add a second alpha-blocker", "Stop all drugs"], "Inadequate response to a maximal alpha-blocker → add a 5-ARI.", 1),
        q("A 63-year-old on tamsulosin still has urgency and frequency; his PVR is 40 mL. Next step?", "Add an anticholinergic such as solifenacin (Vesicare)", ["Add finasteride", "Increase fluids", "TURP now"], "Low PVR with persistent irritative symptoms → add an anticholinergic.", 1),
        q("A 70-year-old developed severe dizziness on doxazosin and doesn't want to retry an alpha-blocker. His prostate is 70 g and symptoms are mainly obstructive. Option?", "Finasteride (Proscar)", ["Oxybutynin (Ditropan)", "Terazosin (Hytrin)", "Pseudoephedrine"], "5-ARIs suit men who can't tolerate alpha-blockers with large glands.", 0),
        q("A 68-year-old has a PVR of 350 mL and wants an anticholinergic for frequency. What is the concern?", "It could worsen retention because his PVR is high", ["It will raise his PSA", "It causes priapism", "It is too weak"], "Anticholinergics are for men with low PVR.", 0)
      ]
    },

    /* ------------------------------------------------------------ 6 */
    {
      id: "06-recognize-the-method-of-action-pertinent",
      title: "6. Alpha-1 blockers and 5-ARIs: mechanism, facts, side effects, contraindications",
      description: "Recognize the method of action, pertinent facts, adverse effects, and contraindications for alpha-1 blockers and 5-alpha reductase inhibitors",
      cards: [
        { title: "Alpha-1 blockers", highYield: true, html:
          "<p><b>MOA</b>: block alpha-1 receptors in the <b>stroma</b> → <b>relax the bladder neck, prostate capsule and prostatic urethra</b>. Immediate benefit; more effective than 5-ARIs short and long term; all have similar efficacy.</p>" + AB +
          "<p><b>Do not</b> use one alpha-1 blocker as monotherapy for <b>both HTN and BPH</b>.</p>" },
        { title: "Alpha-1 blocker side effects", highYield: true, html:
          "<ul><li><b>Orthostatic hypotension, dizziness, syncope</b> (more with 2nd generation)</li>" +
          "<li>Interaction with <b>PDE-5 inhibitors</b> (Cialis, Levitra): additive hypotension</li>" +
          "<li><b>Ejaculatory dysfunction</b> (retrograde ejaculation, standard teaching)</li><li>Headache, <b>nasal congestion</b>, flu-like symptoms</li>" +
          "<li><b>Floppy iris syndrome</b>: tell the eye surgeon before cataract surgery (standard teaching)</li></ul>" },
        { title: "5-alpha reductase inhibitors", highYield: true, html:
          "<p><b>MOA</b>: block conversion of <b>testosterone to DHT</b> → the prostate <b>shrinks</b> (about 25%).</p>" +
          "<ul><li><b>Finasteride (Proscar)</b>: <b>selective</b> type II inhibitor</li><li><b>Dutasteride (Avodart)</b>: <b>type I and II</b>, lowers DHT more quickly</li>" +
          "<li>Equally effective; <b>no titration</b>; up to <b>6 months</b> to help; best for glands over 50-60 g</li>" +
          "<li>The only class that <b>slows progression</b>: long term ↓ prostate volume, ↓ need for surgery, ↓ acute retention</li>" +
          "<li><b>Continue indefinitely</b>: stopping lets the prostate regrow and symptoms return</li>" +
          "<li>Finasteride may suppress <b>gross hematuria</b> from BPH</li><li>Pearl: finasteride 1 mg = <b>Propecia</b> for male pattern baldness</li></ul>" },
        { title: "5-ARI side effects and cautions", highYield: true, html:
          "<ul><li><b>Lowers PSA by about half</b>: get a baseline first; monitor with yearly DRE and PSA</li>" +
          "<li>Finasteride may increase <b>high-grade prostate cancer</b>; case reports of <b>male breast cancer</b></li>" +
          "<li><b>Decreased libido</b>, ejaculatory and erectile dysfunction</li><li>↑ <b>depression and self-harm</b> (no ↑ suicide)</li>" +
          "<li><b>Pregnancy Category X</b>: women who are or may become pregnant should not handle crushed tablets (standard teaching)</li>" +
          "<li><b>Caution in hepatic impairment</b></li></ul>" },
        { title: "Side by side", highYield: true, html: CMP }
      ],
      test: [
        q("How do alpha-1 blockers relieve BPH symptoms?", "They relax the bladder neck, prostate capsule and prostatic urethra", ["They shrink the prostate", "They lower DHT", "They strengthen the detrusor"], "Blocking stromal alpha-1 receptors opens the outlet.", 0),
        q("Which alpha-1 blockers are uroselective (3rd generation)?", "Tamsulosin, alfuzosin, silodosin", ["Terazosin, doxazosin, prazosin", "Phenoxybenzamine, phentolamine", "Finasteride, dutasteride"], "They favor the prostate's alpha-1A receptors.", 0),
        q("Which alpha-1 blockers are non-uroselective (2nd generation)?", "Terazosin (Hytrin) and doxazosin (Cardura)", ["Tamsulosin (Flomax) and silodosin (Rapaflo)", "Alfuzosin (Uroxatral) only", "Finasteride (Proscar)"], "They block alpha-1B in arterioles too.", 0),
        q("Why aren't phenoxybenzamine and phentolamine used for BPH?", "They also block alpha-2, causing tachycardia and arrhythmias", ["They are too uroselective", "They shrink the prostate too fast", "They raise PSA"], "Alpha-2 blockade causes reflex tachycardia.", 0),
        q("Which alpha-blocker does the deck say is not recommended for BPH?", "Prazosin (Minipress)", ["Tamsulosin (Flomax)", "Doxazosin (Cardura)", "Alfuzosin (Uroxatral)"], "Prazosin is listed as not recommended.", 0),
        q("How do you reduce first-dose syncope with terazosin or doxazosin?", "Slow titration over weeks and bedtime dosing", ["Give the full dose in the morning", "Give with a PDE-5 inhibitor", "Give with a diuretic"], "Gradual dosing at night limits orthostasis.", 0),
        q("Which rule about BPH and hypertension does the deck give?", "Don't use an alpha-1 blocker as monotherapy for both HTN and BPH", ["Always use one alpha-blocker for both", "Never treat HTN in BPH patients", "Use a 5-ARI for blood pressure"], "Alpha-blockers aren't adequate single antihypertensives.", 0),
        q("Which eye complication is linked to alpha-1 blockers?", "Floppy iris syndrome", ["Angle-closure glaucoma", "Retinal detachment", "Optic neuritis"], "It complicates cataract surgery.", 1),
        q("Which drug interaction matters with alpha-1 blockers?", "PDE-5 inhibitors (additive hypotension)", ["Antibiotics", "Statins", "Proton pump inhibitors"], "Both lower blood pressure.", 1),
        q("Which side effects are common with alpha-1 blockers besides hypotension?", "Ejaculatory dysfunction, headache, nasal congestion, flu-like symptoms", ["Gynecomastia and low PSA", "Hyperkalemia and cough", "Dry mouth and constipation"], "These are the deck's listed alpha-blocker effects.", 1),
        q("How does finasteride differ from dutasteride?", "Finasteride is type II selective; dutasteride blocks types I and II", ["Finasteride blocks alpha-1; dutasteride blocks 5-AR", "Dutasteride is type II only", "They are identical in mechanism"], "Dutasteride is the dual inhibitor.", 2),
        q("Which BPH drug class slows disease progression?", "5-alpha reductase inhibitors", ["Alpha-1 blockers", "Anticholinergics", "PDE-5 inhibitors"], "Shrinking the gland changes the disease course.", 4),
        q("How long can a 5-ARI take to improve symptoms?", "Up to 6 months", ["1 day", "1 week", "5 years"], "Shrinking the gland takes months.", 2),
        q("How much do 5-ARIs lower PSA?", "About 50%", ["About 5%", "Not at all", "They double it"], "That's why a baseline PSA is checked first.", 3),
        q("How long should a 5-ARI be continued?", "Indefinitely", ["3 months", "1 year then stop", "Only until symptoms improve"], "Stopping lets the prostate regrow.", 2),
        q("Which cancer risk is linked to finasteride?", "High-grade prostate cancer", ["Testicular cancer", "Bladder cancer", "Colon cancer"], "Finasteride may raise high-grade prostate cancer incidence.", 3),
        q("What is the pregnancy category of 5-ARIs?", "Category X", ["Category A", "Category B", "Category C"], "They can feminize a male fetus.", 3),
        q("Which organ impairment needs caution with 5-ARIs?", "The liver", ["The kidney", "The lung", "The thyroid"], "They are hepatically metabolized.", 3),
        q("Which mood effect is linked to 5-ARIs?", "Increased depression and self-harm, without increased suicide", ["Mania", "Psychosis", "No mood effects"], "The deck lists depression and self-harm.", 3),
        q("Which brand of finasteride is used for male pattern baldness?", "Propecia", ["Proscar", "Avodart", "Flomax"], "Propecia is the 1 mg baldness product.", 2),
        q("What is the peak onset of alpha-1 blockers versus 5-ARIs?", "1-6 weeks vs 6-12 months", ["6-12 months vs 1-6 weeks", "Same day for both", "1 year for both"], "Alpha-blockers work fast; 5-ARIs slowly.", 4),
        q("Which class causes cardiovascular side effects?", "Alpha-1 blockers", ["5-ARIs", "Both equally", "Neither"], "Alpha-blockade lowers blood pressure.", 4)
      ],
      apply: [
        q("A 70-year-old with BPH and orthostatic dizziness on standing. Which alpha-blocker is the better choice?", "Tamsulosin (Flomax)", ["Terazosin (Hytrin)", "Doxazosin (Cardura)", "Prazosin (Minipress)"], "Uroselective agents cause less hypotension.", 0),
        q("A man on doxazosin passed out the first night he took it. What was the likely cause?", "First-dose syncope from a non-uroselective alpha-blocker", ["A seizure", "Hypoglycemia", "Floppy iris syndrome"], "2nd-generation agents drop blood pressure.", 0),
        q("A 68-year-old on tamsulosin is scheduled for cataract surgery. What should the eye surgeon know?", "He is at risk of floppy iris syndrome", ["He needs extra anticoagulation", "He will have a high PSA", "He can't have anesthesia"], "Alpha-blockers cause intraoperative floppy iris.", 1),
        q("A man on finasteride has a PSA of 2.0. What does that mean?", "It is lowered by about half, so the true value is about double", ["It is normal and needs nothing", "It means he has no prostate cancer", "It means the drug failed"], "5-ARIs halve PSA.", 3),
        q("A 66-year-old stopped dutasteride after a year because he felt better. What will likely happen?", "The prostate will regrow and symptoms return", ["The benefit is permanent", "He will develop prostate cancer", "His PSA will fall further"], "5-ARIs must be continued indefinitely.", 2),
        q("A man on finasteride asks if his pregnant wife can handle the tablets. Advice?", "No: 5-ARIs are Category X and can harm a male fetus", ["Yes, it is harmless", "Only if she wears gloves on even days", "Only in the third trimester"], "Avoid exposure in pregnancy.", 3),
        q("A 74-year-old on tadalafil for ED is started on doxazosin. What is the concern?", "Additive hypotension", ["Priapism", "Hyperkalemia", "Retention"], "Alpha-blockers interact with PDE-5 inhibitors.", 1),
        q("A man on finasteride for 6 months says his libido is down and he has trouble with erections. Why?", "5-ARIs cause decreased libido and sexual dysfunction", ["He has prostate cancer", "Finasteride causes hypotension", "This is unrelated"], "Sexual side effects are greater with 5-ARIs.", 3)
      ]
    },

    /* ------------------------------------------------------------ 7 */
    {
      id: "07-recall-the-gold-standard-surgical-treatment",
      title: "7. TURP: the gold standard and its complications",
      description: "Recall the gold standard surgical treatment for BPH and the risks/complications associated with the surgery.",
      cards: [
        { title: "TURP = gold standard", highYield: true, html:
          "<p><b>Transurethral resection of the prostate (TURP)</b> is the <b>gold standard</b> BPH surgery: a resectoscope with a wire loop shaves the adenoma from inside the urethra.</p>" +
          "<ul><li><b>Monopolar</b>: electrocautery through a loop</li><li><b>Bipolar</b>: current stays in the loop → <b>less bleeding, fewer transfusions, less continuous irrigation</b>, and it <b>avoids post-TURP syndrome</b></li></ul>" },
        { title: "Complications", highYield: true, html:
          "<ul><li><b>Bleeding</b></li><li><b>Post-prostatectomy (TURP) syndrome</b>: avoided with bipolar TURP (irrigation fluid absorbed → hyponatremia, standard teaching)</li>" +
          "<li><b>Sexual dysfunction</b>: ED and <b>retrograde ejaculation</b> (the most common: about 3 in 4 men after TURP or open prostatectomy)</li>" +
          "<li><b>Urethral stricture</b></li><li><b>Urinary incontinence</b></li></ul>" +
          "<div class=\"box-mnemonic\"><span class=\"lbl\">Hook</span>After TURP things go <b>backward</b>: retrograde ejaculation is the classic complication.</div>" },
        { title: "Educating the TURP patient", html:
          "<ul><li><b>Antimicrobial prophylaxis</b>: ciprofloxacin (Cipro) or TMP-SMX (Bactrim)</li><li><b>Antithrombotic management</b> (bridge or short stop)</li>" +
          "<li>Fast from the night before; <b>catheter for 24-48 h</b>; admission usually 2-3 days</li><li>Up to <b>6 weeks</b> off work or strenuous activity; <b>no sex for 4-6 weeks</b></li>" +
          "<li>Follow for at least <b>1 year</b> after any BPH procedure (symptom scores, adverse events, optional PVR/uroflow)</li></ul>" }
      ],
      test: [
        q("What is the gold standard surgical treatment for BPH?", "Transurethral resection of the prostate (TURP)", ["Open prostatectomy", "Prostatic urethral lift", "Transurethral microwave therapy"], "TURP is the deck's gold standard.", 0),
        q("Which TURP technique avoids post-TURP syndrome?", "Bipolar TURP", ["Monopolar TURP", "Open prostatectomy", "TUNA"], "Bipolar keeps current in the loop and uses safer irrigation.", 0),
        q("What other advantages does bipolar TURP have?", "Less bleeding, fewer transfusions, less continuous irrigation", ["No anesthesia needed", "No catheter needed", "No retrograde ejaculation"], "Containing the current reduces complications.", 0),
        q("What is the most common complication of TURP?", "Retrograde ejaculation", ["Urethral stricture", "Death", "Impotence in every man"], "It happens in about three quarters of men.", 1),
        q("Which complications follow TURP?", "Bleeding, TURP syndrome, ED, retrograde ejaculation, stricture, incontinence", ["Hypercalcemia and gout", "Pneumothorax and stroke", "Testicular torsion"], "These are the deck's listed risks.", 1),
        q("Which antibiotics are given as TURP prophylaxis per the deck?", "Ciprofloxacin (Cipro) or TMP-SMX (Bactrim)", ["Vancomycin or linezolid", "Doxycycline or azithromycin", "Nitrofurantoin or fosfomycin"], "These cover urinary organisms.", 2),
        q("How long does the catheter usually stay after TURP?", "24-48 hours", ["2 weeks", "No catheter", "6 weeks"], "Short catheterization lets the prostatic bed settle.", 2),
        q("How long should sex be avoided after TURP?", "4-6 weeks", ["1 day", "1 year", "No restriction"], "The resected area needs time to heal.", 2),
        q("How long should patients be followed after a BPH procedure?", "At least 1 year", ["1 week", "1 month", "No follow-up"], "Track symptoms and adverse events for a year.", 2)
      ],
      apply: [
        q("A 72-year-old asks what to expect sexually after TURP. Which is most likely?", "Retrograde ejaculation (dry orgasm)", ["Priapism", "Penile curvature", "Testicular atrophy"], "Retrograde ejaculation is the classic TURP effect.", 1),
        q("During a monopolar TURP, the patient becomes confused and his sodium falls to 120. What happened?", "Post-TURP syndrome from absorbed irrigation fluid", ["A stroke from aspirin", "Hyperkalemia", "Sepsis"], "Absorbed hypotonic irrigant causes hyponatremia (standard teaching).", 1),
        q("A man on warfarin is booked for TURP. What must be planned?", "Antithrombotic management (bridging or short cessation)", ["Nothing", "Double his warfarin", "Cancel surgery forever"], "Bleeding is a major TURP risk.", 2),
        q("Months after TURP a man has a progressively weaker stream. What complication should be suspected?", "Urethral stricture", ["BPH recurrence the next day", "Prostatitis", "Retrograde ejaculation"], "Instrumentation can scar the urethra.", 1)
      ]
    },

    /* ------------------------------------------------------------ 8 */
    {
      id: "08-recall-the-indications-for-surgical-intervention",
      title: "8. When to operate, and minimally invasive vs invasive",
      description: "Recall the indications for surgical intervention of BPH and be able to distinguish between when to use minimally invasive vs. invasive surgical treatment.",
      cards: [
        { title: "Indications for surgery", highYield: true, html:
          "<ul><li><b>Persistent or progressive symptoms despite combination therapy for 12-24 months</b></li>" +
          "<li><b>Moderate-severe chronic outlet obstruction</b> symptoms hurting quality of life</li>" +
          "<li><b>Acute urinary retention refractory</b> to medical therapy</li>" +
          "<li><b>Renal insufficiency from BPH</b> (retention or obstruction on urodynamics): surgery is the <b>treatment of choice</b></li>" +
          "<li><b>Median lobe</b> configuration: preferentially treated surgically</li></ul>" },
        { title: "Invasive options", highYield: true, html:
          "<ul><li><b>TURP</b> (gold standard)</li><li><b>Ablative</b>: transurethral vaporization (TUVP), <b>transurethral incision (TUIP)</b> (cuts the bladder neck without removing tissue: helps preserve antegrade ejaculation), photoselective laser vaporization (PVP), laser enucleation, robot-assisted <b>waterjet ablation</b></li>" +
          "<li><b>No longer recommended</b>: transurethral microwave therapy (<b>TUMT</b>) and transurethral needle ablation (<b>TUNA</b>)</li>" +
          "<li><b>Open prostatectomy</b>: abdominal incision for a <b>severely enlarged</b> prostate or <b>complex</b> cases; risks incontinence, ED, retrograde ejaculation, bleeding, clots, infection, longer recovery</li></ul>" },
        { title: "Minimally invasive (MIST)", highYield: true, html:
          "<ul><li><b>Prostatic urethral lift</b> (UroLift: anchors pull the lobes open)</li><li><b>Temporary implanted prostatic devices</b> (stent removed in 5-7 days)</li>" +
          "<li><b>Water vapor thermal therapy</b> (office, minimal anesthesia)</li><li><b>Prostate artery embolization</b></li><li>Intraprostatic <b>drug-coated balloon</b> (new)</li></ul>" +
          "<table><tr><th>MIST</th><th>Invasive (TURP, open)</th></tr>" +
          "<tr><td>Shorter recovery, <b>lower risk of erectile/ejaculatory problems</b></td><td>More durable relief; more sexual side effects</td></tr>" +
          "<tr><td><b>Many develop acute retention right after</b>; relief and retreatment rates vary</td><td>Needed for very large glands, median lobe, renal insufficiency, complex cases</td></tr></table>" +
          "<div class=\"box-hy\"><span class=\"lbl\">Choose</span>Wants to protect ejaculation and recover fast, average gland → <b>MIST</b>. Huge gland or complex → <b>open</b>. Everyone else needing surgery → <b>TURP</b>.</div>" }
      ],
      test: [
        q("After how long on combination therapy should persistent BPH symptoms prompt surgery?", "12-24 months", ["2 weeks", "10 years", "3 days"], "The deck sets 12-24 months of combination therapy.", 0),
        q("What is the treatment of choice for renal insufficiency caused by BPH?", "Surgery", ["Finasteride", "Tamsulosin", "Watchful waiting"], "Relieving obstruction protects the kidneys.", 0),
        q("Which acute presentation is a surgical indication?", "Acute urinary retention refractory to medical therapy", ["A single episode of nocturia", "Mild hesitancy", "A PSA of 3"], "Retention that won't resolve needs surgery.", 0),
        q("Which prostate configuration should preferentially be treated surgically?", "Median lobe", ["Small symmetric gland", "Peripheral zone nodule", "Calcified gland"], "A median lobe acts like a ball valve.", 0),
        q("Which two procedures are no longer recommended?", "TUMT and TUNA", ["TURP and TUIP", "PVP and laser enucleation", "Urethral lift and PAE"], "Microwave and needle ablation were dropped.", 1),
        q("Which procedure incises the bladder neck without removing tissue and helps preserve antegrade ejaculation?", "TUIP", ["TURP", "Open prostatectomy", "PVP"], "An incision opens the outlet without resection.", 1),
        q("When is open prostatectomy used?", "Severely enlarged prostate or complex cases", ["Mild symptoms", "First-line for every man", "Only for prostatitis"], "Very large glands are removed through an incision.", 1),
        q("Which is a minimally invasive surgical technique (MIST)?", "Prostatic urethral lift", ["TURP", "Open prostatectomy", "Laser enucleation"], "The lift uses anchors without removing tissue.", 2),
        q("What is a main advantage of MIST?", "Shorter recovery and lower risk of erectile or ejaculatory problems", ["Best long-term durability", "No postoperative retention", "Works best for huge glands"], "Less tissue destruction spares sexual function.", 2),
        q("What common early problem follows MIST?", "Acute urinary retention in the immediate postoperative period", ["Retrograde ejaculation in every man", "Hyponatremia", "Prostate cancer"], "Swelling after the procedure blocks the outlet briefly.", 2),
        q("Which MIST can be done in the office with minimal anesthesia?", "Water vapor thermal therapy", ["Open prostatectomy", "Robotic waterjet ablation", "Laser enucleation"], "Water vapor creates no wide thermal gradient.", 2)
      ],
      apply: [
        q("A 69-year-old has had severe LUTS despite 18 months of tamsulosin plus finasteride. Next step?", "Refer for surgical management", ["Add a third drug indefinitely", "Stop all drugs", "Add pseudoephedrine"], "Failure after 12-24 months of combination therapy means surgery.", 0),
        q("A 74-year-old with BPH has a rising creatinine with bilateral hydronephrosis from obstruction. Best treatment?", "Surgery (such as TURP)", ["Finasteride alone", "More fluids", "Mirabegron"], "Surgery is the treatment of choice for renal insufficiency from BPH.", 0),
        q("A 62-year-old with a 45 g prostate failed medical therapy, wants surgery but strongly wants to preserve ejaculation and get back to work fast. Best fit?", "A minimally invasive option such as prostatic urethral lift", ["Open prostatectomy", "TURP", "TUNA"], "MIST protects ejaculation and shortens recovery.", 2),
        q("A 70-year-old with a 150 g prostate needs surgery. Which approach?", "Open prostatectomy", ["Prostatic urethral lift", "TUMT", "Finasteride only"], "Severely enlarged glands are removed openly.", 1),
        q("A 66-year-old has had 3 episodes of acute retention despite tamsulosin and finasteride. What is indicated?", "Surgical intervention", ["Lifelong Foley without evaluation", "Higher fluid intake", "Stopping medications"], "Refractory retention is a surgical indication.", 0),
        q("A man is told after his urethral lift that he may not be able to void for a day or two. Why?", "Acute retention is common right after MIST", ["The lift always fails", "He has developed a stricture", "He has TURP syndrome"], "Early postoperative retention is a known MIST issue.", 2)
      ]
    }
  ];
})();
