/* Hallmarks: GU Infections, UTI, pyelonephritis and hematuria (Raaf). Source: source-material/text/urinary-tract.md.
   Only APPEND hallmarks; never rename an id. */
(function () {
  "use strict";
  var C = window.Hallmarks.C;
  window.Hallmarks.lecture("urinary-tract", "GU Infections: UTI, pyelonephritis and hematuria", [

    C("hm-asb", "Asymptomatic bacteriuria", "Bacteria in the urine with no symptoms.",
      "≥ 10⁵ CFU and no symptoms = don't treat, unless pregnant or before a urologic procedure.", [
        ["cutoff", "≥ 10⁵ CFU/mL on culture without symptoms", "Without symptoms it is colonization, not infection."],
        ["tx", "Screen and treat only in pregnancy or before invasive urologic procedures", "Those are the two groups where it leads to harm."],
        ["who", "Nearly everyone with a catheter in over a month", "Catheters are colonized quickly; treating doesn't change outcomes."]
      ], { g: "spec" }),

    C("hm-cystitis", "Uncomplicated cystitis", "Bladder-only UTI in an afebrile patient.",
      "Dysuria + frequency + urgency, no fever or flank pain = simple cystitis: treat without a culture.", [
        ["sx", "Dysuria, frequency, urgency and suprapubic pain without fever", "The infection stays in the bladder wall."],
        ["sx", "Dysuria is the single best predictor", "Of the symptoms, dysuria most reliably predicts a positive culture."],
        ["dx", "Positive LE or nitrite with typical symptoms; culture not required", "Most respond to empiric therapy."],
        ["tx", "Nitrofurantoin (Macrobid), TMP-SMX (Bactrim DS) or fosfomycin", "These are first line for nonpregnant adults."]
      ], { g: "spec", x: ["hm-complicated-uti"] }),

    C("hm-complicated-uti", "Complicated UTI", "Infection that has spread beyond the bladder.",
      "UTI + fever, chills, flank pain, CVA tenderness or male pelvic pain = complicated: culture it.", [
        ["sx", "Fever, chills, rigors or new malaise with urinary symptoms", "Systemic signs mean the infection has spread past the bladder."],
        ["exam", "Pelvic or perineal pain in a man", "Suggests the prostate is involved."],
        ["who", "Pregnancy, abnormal urinary tract, catheter or recent instrumentation, immunosuppression", "These raise the risk of failure and spread."],
        ["dx", "Urine culture required", "Treatment failure and resistance are more likely."]
      ], { g: "spec", x: ["hm-pyelo"] }),

    C("hm-pyelo", "Pyelonephritis", "Infection of the renal pelvis and parenchyma.",
      "Fever + flank pain + CVA tenderness + N/V + positive UA = pyelonephritis.", [
        ["exam", "CVA tenderness with fever and tachycardia", "The infected kidney is tender behind it."],
        ["cause", "Ascending cystitis in about 95%", "Most spread up from the bladder; a few come from the blood."],
        ["tx", "Ciprofloxacin or levofloxacin outpatient; IV if admitted", "Nitrofurantoin and fosfomycin don't reach kidney tissue."],
        ["danger", "Urosepsis, renal abscess, emphysematous pyelonephritis", "A missed pyelo can deteriorate where a missed cystitis rarely does."]
      ], { g: "spec", x: ["hm-complicated-uti"] }),

    C("hm-urosepsis", "Urosepsis", "Sepsis from a urinary source.",
      "UTI + fever/hypothermia + HR > 90 + RR > 20 + high WBC = urosepsis: admit, IV antibiotics.", [
        ["sx", "Temp over 100.4 °F or under 96.8 °F with HR over 90 and RR over 20", "These are the SIRS criteria in the deck."],
        ["danger", "Hypotension, lactic acidosis, oliguria, altered mental status", "These mark severe urosepsis."],
        ["tx", "Admit for IV broad gram-negative coverage after blood and urine cultures", "Third-gen cephalosporin, fluoroquinolone or aminoglycoside."]
      ], { g: "spec" }),

    C("hm-ecoli", "E. coli UTI", "The most common cause of UTI.",
      "Most UTIs = E. coli from the patient's own gut flora.", [
        ["cause", "Rectal and perineal flora climbing the urethra", "Most UTIs start this way."],
        ["labs", "Nitrite-positive dipstick", "E. coli converts nitrate to nitrite."],
        ["buzz", "About 75% of all UTIs", "It is by far the most common pathogen."]
      ], { g: "bug" }),

    C("hm-nitrite-neg", "Nitrite-negative organisms", "Bacteria that can't convert nitrate to nitrite.",
      "Negative nitrite doesn't rule out UTI: Enterococcus, Staph, Pseudomonas, Acinetobacter.", [
        ["cause", "Enterococcus, Staphylococcus, Pseudomonas, Acinetobacter", "These don't make nitrite, so the dipstick nitrite stays negative."],
        ["test", "Nitrite has high specificity but low sensitivity", "A positive strongly supports UTI; a negative misses many."],
        ["dx", "Rely on leukocyte esterase, microscopy and culture", "Combining tests improves accuracy."]
      ], { g: "bug" }),

    C("hm-mdr", "Multidrug-resistant UTI", "Nonsusceptible to agents in 3 or more antibiotic classes.",
      "Recent hospital stay or recent FQ/TMP-SMX/broad β-lactam = think MDR.", [
        ["who", "Inpatient stay in the last 3 months", "Hospitals select for resistant organisms."],
        ["cause", "Recent fluoroquinolone, TMP-SMX or 3rd-gen cephalosporin", "Prior use selects resistant bacteria."],
        ["tx", "Pivmecillinam is a newer option if MDR is a concern", "The deck lists it for MDR concern."]
      ], { g: "bug" }),

    C("hm-cauti", "Catheter-associated UTI", "Symptomatic infection with a chronic catheter.",
      "Catheter + new fever, rigors or confusion = CAUTI; bacteria alone = leave it.", [
        ["sx", "New fever, rigors or altered mental status with no other cause", "Catheter patients often lack typical urinary symptoms."],
        ["tx", "Don't screen or treat asymptomatic bacteriuria with a catheter", "Treating it doesn't change outcomes."],
        ["avoid", "Unneeded catheters; remove them as soon as possible", "Prevention, not coated catheters or prophylaxis, lowers risk."]
      ], { g: "pop" }),

    C("hm-uti-pregnancy", "UTI in pregnancy", "Stasis from progesterone and a growing uterus.",
      "Pregnant + bacteriuria = treat (cephalexin, nitrofurantoin, amoxicillin); no FQs.", [
        ["cause", "Progesterone dilates the ureters and the uterus compresses the bladder", "Both cause urinary stasis."],
        ["dx", "Screen every pregnant woman with a culture early in pregnancy", "ACOG and IDSA recommend it."],
        ["avoid", "Fluoroquinolones and tetracyclines", "They are unsafe in pregnancy; TMP-SMX only if no option, not in the 1st trimester."],
        ["danger", "Pyelonephritis causing preterm birth or low birth weight", "Untreated bacteriuria often progresses to pyelo; pregnant pyelo is admitted."]
      ], { g: "pop" }),

    C("hm-uti-elderly", "UTI in older adults", "Atypical presentation in frail or demented patients.",
      "Elderly + new confusion, no fever = consider UTI, but bacteriuria is common.", [
        ["sx", "Confusion or functional decline instead of fever", "Older adults often lack classic signs."],
        ["test", "Dipstick alone is unreliable", "Asymptomatic bacteriuria is very common at this age."],
        ["danger", "C. diff, and AKI or hyperkalemia with TMP-SMX", "Older patients have more antibiotic side effects."]
      ], { g: "pop" }),

    C("hm-uti-child", "UTI in young children", "The most common bacterial infection in febrile young kids.",
      "Febrile infant with no source = UTI; collect by cath, never a bag.", [
        ["sx", "Fever, irritability and poor feeding in infants", "Infants can't localize symptoms."],
        ["dx", "Catheter or suprapubic sample, never a bag", "Bag specimens are contaminated."],
        ["img", "Renal and bladder ultrasound after the first febrile UTI", "Many children with UTI also have vesicoureteral reflux."]
      ], { g: "pop" }),

    C("hm-recurrent-uti", "Recurrent UTI", "Two or more in 6 months, or three or more in a year.",
      "≥ 2 in 6 mo or ≥ 3 in 1 yr: culture each, prevent with habits, prophylaxis or methenamine.", [
        ["cutoff", "≥ 2 infections in 6 months or ≥ 3 in a year", "This defines recurrent UTI."],
        ["tx", "Low-dose nitrofurantoin, TMP-SMX or cephalexin, continuous or after sex", "Antibiotic prophylaxis works but risks resistance."],
        ["tx", "Methenamine hippurate (Hiprex, standard teaching)", "It becomes formaldehyde in the urine and causes no resistance."],
        ["tx", "Vaginal estrogen in postmenopausal women", "It treats the genitourinary syndrome of menopause behind repeated UTIs."]
      ], { g: "spec" }),

    C("hm-phenazopyridine", "Phenazopyridine (Pyridium, AZO) use", "A urinary analgesic for dysuria.",
      "Orange urine after AZO is not blood.", [
        ["buzz", "Orange urine and tears", "The dye discolors body fluids."],
        ["test", "Makes dipstick results unreliable", "The color interferes with the pads."],
        ["danger", "Rare hemolytic anemia, methemoglobinemia or AKI", "These are the deck's rare adverse reactions."]
      ], { g: "drug" }),

    C("hm-nitrofurantoin-ci", "Nitrofurantoin contraindications", "When Macrobid is the wrong pick.",
      "CrCl < 60, chronic lung disease or possible pyelo = no nitrofurantoin.", [
        ["avoid", "CrCl under 60 mL/min", "Poor kidney function keeps the drug from reaching the urine and raises toxicity."],
        ["avoid", "Possible early pyelonephritis", "It doesn't reach therapeutic levels in kidney tissue."],
        ["avoid", "Chronic lung disease", "It can cause pulmonary toxicity."]
      ], { g: "drug" }),

    C("hm-fq-uti", "Fluoroquinolones for UTI", "Ciprofloxacin (Cipro) and levofloxacin (Levaquin).",
      "FQs: 3rd line for cystitis, first choice for outpatient pyelo; tendons and QT.", [
        ["tx", "Outpatient pyelonephritis and complicated UTI", "They reach kidney tissue well."],
        ["danger", "Tendon rupture, peripheral neuropathy and QT prolongation", "Serious adverse effects keep them third line for cystitis."],
        ["avoid", "Pregnancy", "Fluoroquinolones are avoided in pregnancy."]
      ], { g: "drug" }),

    C("hm-hematuria-cancer", "Hematuria from urothelial cancer", "Blood in the urine from a bladder or upper-tract tumor.",
      "Painless hematuria in an older smoker = cancer until proven otherwise: CT urogram + cystoscopy.", [
        ["sx", "Painless gross hematuria after 50", "Painless bleeding raises the risk of renal, prostate and bladder cancer."],
        ["who", "Smokers, older age, men, chemical/dye workers, pelvic radiation", "These are the urothelial cancer risk factors."],
        ["dx", "CT urography plus cystoscopy for high risk", "CT checks the upper tract; cystoscopy the bladder."],
        ["danger", "Any gross hematuria in an adult needs prompt urology", "The chance of cancer is over 10%."]
      ], { g: "heme" }),

    C("hm-transient-hematuria", "Transient hematuria", "Blood in the urine from a harmless short-lived cause.",
      "Recent menses, exercise, sex or a catheter: repeat the micro UA in 2-6 weeks.", [
        ["cause", "Menstruation, vigorous exercise, sex or recent catheterization", "These cause temporary blood in the urine."],
        ["dx", "Repeat microscopic UA in 2-6 weeks", "It should resolve if the cause was transient."],
        ["cutoff", "Microscopic hematuria = 3 or more RBC/HPF", "A positive dipstick must be confirmed by microscopy."]
      ], { g: "heme" })
  ], {});
}());
