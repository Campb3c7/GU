/* Men's Health & Pharmacology Final test: one whole-deck test, new questions (not repeats of the slide questions),
   each tied to the slide it tests, every LO covered. F(slide, prompt, answer, [3 wrong], why).
   Ids "mens-health-pharm|final|<i>": only append. */
(function () {
  "use strict";
  var F = SlideStudy.F;
  SlideStudy.final("mens-health-pharm", [
    /* lo1: background */
    F(3, "Hypogonadism can involve a fall in sperm production, testosterone production, or:", "Both at once", ["Estrogen production only", "Prolactin production only", "Neither, only LH changes"], "It is a decrease in one or both of the two testicular functions."),
    F(5, "A man has a low sperm count, low testosterone and LH of 0.8 mIU/mL. Which type is it?", "Secondary hypogonadism", ["Primary hypogonadism", "Normal", "Tubule damage only"], "Low gonadotropins with low testosterone and sperm mean secondary."),
    F(6, "Disease of the pituitary stalk causes hypogonadism by:", "Stopping GnRH from reaching the pituitary", ["Destroying Leydig cells", "Blocking the androgen receptor", "Increasing SHBG"], "The stalk carries GnRH to the pituitary."),
    /* lo2: etiologies */
    F(7, "Which environmental or physical exposure is an acquired cause of primary hypogonadism?", "Radiation", ["Head trauma", "Pituitary apoplexy", "Hemochromatosis"], "Radiation injures the testis; the others are secondary causes."),
    F(7, "Which chromosomal disorder is bolded on the primary hypogonadism list besides Klinefelter?", "Turner syndrome (other chromosomal abnormalities)", ["Down syndrome", "Fragile X", "Edwards syndrome"], "Turner syndrome is the bolded other chromosomal abnormality."),
    F(10, "Which endocrine disorder causes functional secondary hypogonadism?", "Hyperprolactinemia", ["Klinefelter syndrome", "Mumps orchitis", "Varicocele"], "High prolactin suppresses gonadotropins."),
    F(10, "Which tumor near the sella can cause secondary hypogonadism?", "Craniopharyngioma", ["Seminoma of the testis", "Renal cell carcinoma", "Leydig cell tumor"], "Craniopharyngiomas are on the secondary tumor list."),
    /* lo1b: risk factors, symptoms, features */
    F(11, "Which is a risk factor for hypogonadism?", "Chemotherapy", ["Regular exercise", "High fluid intake", "Vasectomy"], "Chemotherapy is listed under testicular harm."),
    F(12, "A 55-year-old has decreased libido, low mood and hair loss. Which onset does this fit?", "Adult (post-pubertal) hypogonadism", ["Prepubertal hypogonadism", "Normal aging only", "Delayed puberty"], "Those symptoms are the adult presentation."),
    F(13, "Which finding is a MORE specific sign of androgen deficiency?", "Low bone mineral density", ["Fatigue", "Anemia", "Reduced muscle strength"], "Low BMD is on the more specific list."),
    F(17, "Before puberty, hypogonadism impairs growth of which structures?", "Penis and testicles", ["Thyroid and adrenal", "Kidneys and bladder", "Liver and spleen"], "Prepubertal deficiency impairs penile and testicular growth."),
    F(20, "A normal adult male's arm span compared with his height is:", "About equal", ["More than 5 cm longer", "More than 10 cm shorter", "Twice as long"], "Normal men have arm span about equal to height."),
    F(22, "Which statement about the adult exam is correct?", "Symptomatic men need lab testing even without physical findings", ["A normal exam rules out hypogonadism", "Only men with gynecomastia need labs", "Labs are only for prepubertal boys"], "Physical changes lag, so symptoms justify labs."),
    /* lo4: labs */
    F(23, "Which lung disease makes a man a candidate for testosterone testing?", "Moderate to severe COPD", ["Mild asthma", "Pneumonia last year", "Sarcoidosis only"], "Moderate to severe COPD is on the testing list."),
    F(25, "Which two situations most commonly call for a free testosterone?", "Obesity and male aging", ["Smoking and alcohol use", "Hypertension and diabetes", "Kidney stones and gout"], "Both change SHBG binding."),
    F(26, "About what percent of men over 70 have testosterone deficiency?", "30%", ["5%", "50%", "80%"], "The deck gives 30% over 70."),
    F(28, "A single 9 AM total testosterone is 610 ng/dL. What do you conclude?", "Testosterone production is normal", ["Repeat it twice", "Order free testosterone", "Start replacement"], "One clearly normal morning value means normal production."),
    F(30, "Testosterone is 200 ng/dL twice. What should be ordered next?", "LH and FSH", ["Karyotype", "Pituitary MRI", "Semen analysis"], "LH and FSH separate primary from secondary."),
    F(32, "Low testosterone with an FSH of 6 mIU/mL and LH of 4 mIU/mL indicates:", "Secondary hypogonadism", ["Primary hypogonadism", "Tubule-only damage", "Klinefelter syndrome"], "Normal gonadotropins with low testosterone are inappropriately normal, so secondary."),
    F(33, "Per the algorithm footnote, a man over 60 needs an MRI if total testosterone is below:", "150 ng/dL", ["250 ng/dL", "300 ng/dL", "800 ng/dL"], "Over 60 the threshold is under 150 ng/dL."),
    F(36, "Which secondary hypogonadism workup item looks for a pituitary mass?", "MRI", ["Karyotype", "Semen analysis", "NPT testing"], "MRI images the pituitary."),
    /* lo6: treatment */
    F(37, "Why is hCG used instead of LH in men with secondary hypogonadism seeking fertility?", "It has LH activity with a longer half-life", ["It is an androgen", "It blocks aromatase", "It is cheaper than testosterone"], "hCG mimics LH and lasts longer in the blood."),
    F(41, "Who should receive testosterone therapy?", "Only a man who is truly hypogonadal", ["Any man with fatigue", "All men over 60", "Athletes who want muscle"], "Give it only to truly hypogonadal men."),
    F(42, "Which effect of testosterone therapy may worsen urinary symptoms?", "Prostate growth (BPH)", ["Increased bone density", "Increased libido", "Increased fat-free mass"], "Prostate disorders such as BPH are an undesirable effect."),
    F(44, "Is there a benefit to raising testosterone above the normal range?", "No", ["Yes, for libido", "Yes, for bone", "Yes, in all older men"], "The ideal product returns levels to normal with no benefit above it."),
    F(47, "A man asks for a first-line testosterone gel in a pump bottle. Which brand fits?", "AndroGel 1.62%", ["Aveed", "Testopel", "Striant SR"], "AndroGel 1.62% comes in a pump bottle."),
    F(49, "Which testosterone product uses an applicator in the underarm?", "Axiron", ["Fortesta", "Testim", "AndroGel"], "Axiron solution is applied to the axillae with an applicator."),
    F(50, "A man on Androderm develops a severe rash. What should you do?", "Treat with steroids and consider switching to a gel", ["Double the patch dose", "Switch to oral testosterone", "Apply the patch to the scrotum"], "The rash responds to steroids; switching to gel is an option."),
    F(52, "Which effects did children show after secondary exposure to testosterone gel?", "Genital enlargement, early pubic hair, advanced bone age and aggression", ["Short stature and hypoglycemia", "Hair loss and weight loss", "Hearing loss and seizures"], "Those virilizing effects led to the boxed warning."),
    F(53, "How do testosterone esters given IM provide a long effect?", "They are stored in and slowly released from an oil vehicle", ["They are taken up by the liver", "They are bound to albumin permanently", "They inhibit aromatase"], "Esterification and the oil depot slow release."),
    F(54, "Where is testosterone undecanoate (Aveed) injected?", "Only into the buttocks", ["Into the thigh", "Subcutaneously in the abdomen", "Into the deltoid"], "Aveed is injected only into the buttocks."),
    F(56, "How often are Testopel pellets replaced?", "Every 3 to 6 months", ["Every week", "Every 10 weeks", "Every 5 years"], "Pellets are placed every three to six months."),
    F(57, "Which patient is a poor fit for nasal testosterone (Natesto)?", "A man with chronic sinus problems", ["A man with young children at home", "A man who wants minimal transfer risk", "A man with a gel rash"], "Allergies and chronic nasal or sinus problems limit tolerance."),
    F(59, "A man on testosterone gains weight with ankle edema and higher blood pressure. Which effect explains it?", "Sodium retention", ["Erythrocytosis", "Gynecomastia", "Hyperlipidemia"], "Testosterone retains sodium."),
    F(60, "Before starting testosterone, which lab must be checked to rule out a contraindication?", "Hematocrit", ["TSH", "Lipase", "Urinalysis"], "Get hematocrit first because erythrocytosis over 50% is a contraindication."),
    /* lo7: follow-up */
    F(61, "On a testosterone patch, when do peak levels occur?", "6-8 hours after application", ["Immediately", "24 hours after", "Midway between weekly doses"], "Patch peaks occur 6-8 hours after application."),
    F(62, "Which cardiovascular step is part of testosterone follow-up?", "Monitor cardiovascular risks", ["Yearly cardiac catheterization", "Stop all statins", "No cardiovascular follow-up"], "The slide lists monitoring cardiovascular risks."),
    F(62, "On which follow-up schedule are PSA and prostate exam repeated after starting testosterone?", "3 months and 1 year", ["Every week for 1 month", "Only at 5 years", "Never"], "PSA and prostate exam at 3 months and 1 year."),
    /* lo8: physiology */
    F(66, "Which type of erection is more common during a man's mature years?", "Reflex erections", ["Psychogenic erections", "Nocturnal erections only", "None"], "Reflex erections are more common in the mature years."),
    F(67, "In the erection pathway, what does acetylcholine cause first?", "Release of nitric oxide", ["Release of prostaglandin F2", "Contraction of smooth muscle", "Release of testosterone"], "ACh causes increased nitric oxide."),
    F(69, "What is the role of arterial inflow in erection?", "It supplies a constant source of intracavernosal oxygen", ["It drains blood from the penis", "It produces testosterone", "It closes the urethra"], "Adequate arterial inflow gives constant intracavernosal oxygen."),
    /* lo9: libido, PE, EjD */
    F(71, "Which substance use is a cause of decreased libido?", "Alcoholism", ["Caffeine", "Vitamin D", "Multivitamins"], "Alcoholism and recreational drugs lower libido."),
    F(72, "Premature ejaculation can be lifelong or:", "A new bothersome change in ejaculatory latency", ["Only after age 60", "Only with ED", "Only after prostate surgery"], "PE can be present from the first experience or a new bothersome change."),
    /* lo8b: ED risk and causes */
    F(73, "In the Massachusetts Male Aging Study chart, how does ED prevalence change with age?", "It rises with age", ["It falls with age", "It stays flat", "It peaks at 40"], "Prevalence of moderate and severe ED rises from 40 to 70."),
    F(75, "Which azole antifungal is listed as causing ED?", "Ketoconazole", ["Fluconazole", "Nystatin", "Terbinafine"], "Ketoconazole is on the ED medication list."),
    F(76, "How do CNS depressants cause ED?", "They suppress perception of psychogenic stimuli", ["They raise prolactin", "They reduce arteriolar flow", "They are 5-alpha reductase inhibitors"], "CNS depressants blunt perception of psychogenic stimuli."),
    F(77, "Penile fracture causes ED through which category?", "Local penile (cavernous) factors", ["Psychogenic", "Hormonal", "Drug induced"], "Penile fracture is a local cavernous factor."),
    /* lo11: evaluation */
    F(78, "Which part of the ED history looks for things you can fix?", "Determining reversible causes", ["Asking about childhood illnesses", "Measuring height", "Asking about handedness"], "The history includes determining reversible causes of ED."),
    F(81, "If the history of nocturnal erections is unhelpful, what test can be ordered?", "Nocturnal penile tumescence testing", ["Karyotype", "Pituitary MRI", "Semen analysis"], "NPT testing documents nocturnal erections."),
    F(82, "Which exam finding suggests a pituitary tumor in a man with ED?", "Visual field defect", ["Femoral bruit", "Peyronie plaque", "Absent cremasteric reflex"], "Visual field defects appear with pituitary tumors."),
    F(84, "In hypogonadal ED, NPT testing may show:", "Nocturnal erections that lack enough rigidity", ["Completely normal rigid erections every time", "No tumescence at all in every case", "Priapism"], "Hypogonadal ED may show erections without sufficient rigidity."),
    F(85, "On duplex Doppler, which measurement assesses venous leak?", "End diastolic velocity", ["Peak systolic velocity", "Resistive index of the kidney", "Ankle-brachial index"], "End diastolic velocity reflects venous leak."),
    F(87, "Why screen for cardiovascular disease before treating ED?", "ED and CVD share risk factors and ED predicts cardiac events", ["PDE-5 inhibitors cure heart disease", "ED is caused by arrhythmias", "Insurance requires it"], "ED is a warning sign for later cardiovascular events."),
    /* lo9b: treating libido and EjD */
    F(89, "A chronic opioid user has low libido and low testosterone. How does the deck handle it?", "Weigh the pros and cons with the patient and let him decide", ["Stop opioids immediately in all cases", "Add paroxetine", "Ignore it"], "For chronic opioid users, weigh pros and cons; it is the patient's decision."),
    F(90, "Which therapy is used for PE when psychogenic or relationship factors are present?", "Psychotherapy", ["Penile prosthesis", "Testosterone pellets", "Vacuum device"], "Psychotherapy is a mainstay when psychological or relationship factors exist."),
    /* lo11b: ED plan */
    F(91, "Which vascular surgery is NOT part of ED treatment per the deck?", "Venous surgery", ["Penile revascularization", "Penile prosthesis", "Dorsal artery arterialization"], "The deck says penile revascularization, no venous surgery."),
    F(93, "Which lifestyle step is listed for ED?", "Smoking cessation", ["Starting nitrates", "Taking more alcohol", "Reducing sleep"], "Smoking cessation is a lifestyle change for ED."),
    /* lo12: PDE-5 */
    F(95, "Which PDE-5 inhibitor works fastest, taken 30 minutes before intercourse?", "Avanafil (Stendra)", ["Tadalafil (Cialis)", "Sildenafil (Viagra)", "Vardenafil (Levitra)"], "Avanafil is taken 30 minutes before intercourse."),
    F(95, "What is the maximum dosing frequency for all PDE-5 inhibitors?", "Once per day", ["Twice per day", "Three times per day", "Every 4 hours as needed"], "Each is limited to one dose per day."),
    F(96, "Why do PDE-5 inhibitors have a low discontinuation rate?", "They are very well tolerated", ["They are cheap", "They are injected", "They work without stimulation"], "The slide says they are very well tolerated."),
    F(97, "What percent improvement in erections did sildenafil 25-100 mg show?", "63-82%", ["10-20%", "30-40%", "95-100%"], "Sildenafil improved erections by 63-82%."),
    F(98, "Which dose of sildenafil is debated as a higher-dose strategy?", "200 mg", ["25 mg", "50 mg", "1,000 mg"], "Higher doses such as sildenafil 200 mg are debated."),
    F(99, "Which PDE-5 inhibitor has the lowest bioavailability on the table?", "Avanafil (15%)", ["Sildenafil (40%)", "Tadalafil", "Vardenafil Staxyn (21-24%)"], "Avanafil's bioavailability is 15%."),
    F(100, "Besides nitrates, which drug group needs caution with PDE-5 inhibitors?", "Antihypertensive medications", ["Antibiotics", "Antihistamines", "Proton pump inhibitors"], "Antihypertensives are listed as an interaction."),
    /* lo13: other treatments */
    F(101, "What keeps arteriolar blood in and reduces venous outflow with a vacuum device?", "A constriction band", ["The vacuum cylinder", "Alprostadil", "A urethral pellet"], "The constriction band keeps blood in."),
    F(103, "Which complication can occur with a vacuum erection device?", "Pain or injury from the constriction band", ["Cyanopsia", "Pulmonary oil microembolism", "Gynecomastia"], "Constriction bands can cause pain or injury."),
    F(106, "What is the usual titrated dose range for intracavernosal alprostadil?", "10-20 mcg", ["125-1000 mcg", "50-200 mg", "750 mg"], "Physician titration is usually to 10-20 mcg."),
    F(107, "What needle is used for intracavernosal alprostadil?", "0.5 inch, 27-30 gauge", ["1.5 inch, 18 gauge", "2 inch, 22 gauge", "A trocar"], "A 0.5-inch 27-30 gauge needle is used."),
    F(108, "What might explain the penile pain from intracavernosal alprostadil?", "Its acidic pH", ["Nitrate interaction", "PDE-11 inhibition", "Constriction band"], "The slide suggests acidic pH."),
    F(109, "What happened to sildenafil non-responders given intracavernosal alprostadil?", "About 90% improved", ["None improved", "About 10% improved", "All developed priapism"], "60 of 67 (90%) improved."),
    F(110, "Who inserts a penile prosthesis?", "A skilled urologist", ["The primary care PA", "The patient at home", "A cardiologist"], "It requires a skilled urologist."),
    F(111, "What implant feature lowers prosthesis infection?", "Antimicrobial coating", ["Malleable rods", "A larger reservoir", "A scrotal pump"], "Antimicrobial-coated implants are listed."),
    F(112, "How is a malleable prosthesis used at the time of intercourse?", "The patient bends the penis into position", ["He squeezes a scrotal pump", "He uses a vacuum cylinder", "He injects alprostadil"], "The rods are bent into position."),
    F(113, "What is the reported mechanical failure rate of the two-piece inflatable over 5 years?", "Less than 5%", ["About 25%", "About 50%", "Over 90%"], "Mechanical failure was under 5% over five years."),
    F(114, "What success rate does penile revascularization reach in ideal candidates?", "50-65%", ["Over 95%", "About 10%", "100%"], "Success is 50-65% in strict candidates.")
  ]);
})();
