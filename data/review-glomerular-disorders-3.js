/* Exam review · Glomerular Disorders (Perry) · Sections: treatment, work-up, quick facts, patients. */
(function () {
  "use strict";
  var Q = Review.Q, S = Review.S, P = Review.P, G = "glomerular-disorders";

  Review.add(G, "tx", [
    Q("PSGN with edema, BP 160/100 and oliguria. Plan?", "Supportive: salt/fluid restriction, IV loop diuretic, CCB or ACEI", ["High-dose prednisone and cyclophosphamide", "Plasmapheresis daily for 2 weeks", "Discharge; it resolves on its own"], "PSGN treatment is supportive; steroids have no benefit.", 7),
    Q("PSGN patient still has an active skin infection. What else?", "Culture and treat the infection with antibiotics", ["Withhold antibiotics to avoid AIN", "Give steroids to calm the immune response", "Start plasmapheresis"], "Treat any infection; cultures guide the choice.", 7),
    Q("IgA nephropathy, BP 142/90, protein 1.2 g/day. Start with?", "ACEI or ARB to max tolerated dose", ["Prednisone 1 mg/kg", "Cyclophosphamide", "No treatment until protein >3 g"], "RAAS blockade first, targeting protein <0.5 g/day and BP <130/80.", 7),
    Q("IgA nephropathy still at 0.9 g/day on max ARB. Next?", "Add an SGLT2 inhibitor", ["Stop the ARB", "Add a thiazide only", "Plasmapheresis"], "SGLT2i is added when goals aren't met; steroids come after.", 7),
    Q("IgA nephropathy protein persists on max ARB plus SGLT2i. Next?", "Prednisone or a steroid-sparing immunosuppressant", ["Double the SGLT2 inhibitor dose", "Plasmapheresis three times weekly", "Stop all medications and observe"], "Individualize between steroids and agents like cyclophosphamide then azathioprine.", 7),
    Q("IgA vasculitis in a child: purpura, knee pain, mild hematuria, normal protein and creatinine. Plan?", "Outpatient OTC pain control and follow-up", ["Admit for IV steroids", "Plasmapheresis", "Kidney biopsy before treatment"], "No significant renal disease means outpatient symptomatic care.", 7),
    Q("Goodpasture's with hemoptysis and Cr 5. Plan?", "Emergent nephrology; plasmapheresis plus prednisone and cyclophosphamide", ["Antibiotics for pneumonia and recheck", "ACEI and SGLT2i outpatient", "Wait for biopsy before any treatment"], "Treatment may begin before confirmation.", 7),
    Q("Child with new nephrotic syndrome and normal light microscopy. Treatment?", "Prednisone", ["Cyclophosphamide first", "Plasmapheresis", "ACEI alone"], "Minimal change disease: prednisone is the drug of choice.", 7),
    Q("Primary FSGS with nephrotic syndrome and falling GFR. Treatment?", "High-dose steroids with a long taper", ["Weight loss and ACEI only", "Plasmapheresis", "Antibiotics"], "Primary FSGS is best treated with steroids.", 7),
    Q("Secondary FSGS from obesity and diabetes. Treatment?", "Weight loss, ACEI or ARB, supportive nephrotic care", ["High-dose steroids for 2-3 months with a taper", "Cyclophosphamide plus prednisone for remission", "Plasmapheresis to clear the circulating factor"], "Secondary FSGS gets supportive care.", 7),
    Q("Low-risk membranous nephropathy. Treatment?", "ACEI/ARB, serial 24-h urine protein, BP and lipid goals", ["Immediate cyclophosphamide", "Plasmapheresis", "No treatment or follow-up"], "Immunosuppression is added only for moderate/high risk.", 7),
    Q("Nephrotic edema despite usual-dose furosemide. Why and what?", "Diuretic is protein-bound; use larger doses plus salt restriction", ["Stop diuretics; give IV albumin daily", "Switch to spironolactone alone", "Restrict protein instead"], "Low protein reduces diuretic delivery.", 7),
    Q("Nephrotic patient with LDL 220. Plan?", "Aggressive statin therapy", ["Diet alone", "Wait until remission", "Fibrates are contraindicated so nothing"], "Hyperlipidemia plus inflammation accelerates CAD.", 7),
    Q("Nephrotic patient with a DVT. Anticoagulation duration?", "At least 3-6 months, or until the syndrome is controlled if longer", ["2 weeks", "Only while in the hospital", "Not needed in nephrotic syndrome"], "Whichever is longer.", 6),
    Q("Membranous patient with renal vein thrombosis. Anticoagulation duration?", "Indefinite", ["3 months", "6 weeks", "Until pain resolves"], "Renal vein thrombosis means indefinite therapy.", 6),
    Q("Nephrotic patient: how do you prevent pneumococcal infection?", "Pneumococcal vaccination", ["Daily penicillin for life", "IVIG monthly", "Avoid all steroids"], "Urinary loss of immunoglobulins raises pneumococcal risk.", 6),
    Q("AIN from a cephalosporin, creatinine still rising a week after stopping it. Next?", "Trial of high-dose steroids with a taper; supportive care", ["Restart the antibiotic at a lower dose", "Plasmapheresis plus cyclophosphamide", "Cyclophosphamide alone for 6 months"], "Steroid trial when stopping the drug isn't enough.", 8),
    Q("Older man with BPH and hydronephrosis from retention. First step?", "Foley catheter to drain, then treat the cause", ["Ureteral stent placed at cystoscopy", "High-dose steroids to shrink the prostate", "Nephrectomy of the obstructed kidney"], "Relieve obstruction first.", 9),
    Q("Pelvic tumor obstructing a ureter. Relief?", "Ureteral stent placed at cystoscopy", ["Foley catheter only", "Steroids", "Increase fluids"], "The stent holds the ureter open.", 9),
    Q("Idiopathic retroperitoneal fibrosis. Treatment?", "Steroids, tamoxifen or immunosuppressants", ["Long-course antibiotics for infection", "Lithotripsy to break up the fibrous tissue", "Plasmapheresis to remove antibodies"], "Secondary disease: treat the cause plus steroids.", 9),
    Q("3-year-old with high-grade VUR and two febrile UTIs. Next?", "Family education and antibiotic prophylaxis (TMP-SMX, amoxicillin or nitrofurantoin)", ["Immediate ureteral reimplantation surgery, since every child needs it", "Ciprofloxacin every day for life, starting now without risk assessment", "No treatment; she will outgrow it, so no education or prophylaxis"], "Keep her infection-free; young children are managed conservatively.", 9),
    Q("ADPKD with fever, flank pain and leukocytosis. Treatment?", "Parenteral fluoroquinolone or TMP-SMX for two weeks", ["Oral amoxicillin for 3 days", "Cephalexin for 5 days", "Observation only"], "Use cyst-penetrating antibiotics.", 10),
    Q("ADPKD with BP 152/96. Plan?", "Aggressive BP control, avoiding diuretics", ["Diuretic as first-line", "No treatment until 180/110", "Salt loading"], "Aggressive control slows progression; RAAS activation drives the HTN.", 10),
    Q("Analgesic nephropathy. Treatment?", "Stop the analgesics and treat the cause", ["Switch to a combination with caffeine", "High-dose steroids", "Plasmapheresis"], "Identify and stop the cause.", 9)
  ]);

  Review.add(G, "wu", [
    Q("Hematuria, HTN, rising creatinine, no clear cause. First serologies?", "C3/C4, ANA/anti-dsDNA, ANCA, anti-GBM, HIV, hepatitis B/C", ["CBC, CMP and a lipid panel only", "Urine culture and CT", "Troponin and BNP"], "Then anti-PLA2R and SPEP/UPEP; biopsy usually needed.", 5),
    Q("Which single urine finding localizes bleeding to the glomerulus?", "RBC casts", ["WBC casts", "Hyaline casts", "Crystals"], "RBC casts are virtually pathognomonic for GN.", 2),
    Q("How do you quantify proteinuria to classify it?", "24-hour urine protein (or protein-to-creatinine ratio)", ["Dipstick color alone, read as 1+ to 4+", "Serum albumin alone, since it tracks protein loss", "Urine culture with a colony count"], "Classify as micro-, macro-, nephritic or nephrotic range.", 2),
    Q("Suspected PSGN: which labs support it?", "Low C3 and CH50, high streptozyme", ["High IgA, normal C3", "Positive anti-PLA2R", "Linear IgG on biopsy"], "Complement is consumed; strep antibodies are high.", 5),
    Q("Suspected IgA nephropathy: which test diagnoses it?", "Renal biopsy with mesangial IgA and C3", ["Serum IgA level above normal", "Streptozyme titer and low C3", "ANCA by ELISA for PR3 and MPO"], "Serum IgA is high in only half.", 5),
    Q("When do you biopsy IgA nephropathy?", "AKI or protein ≥0.5 g/day", ["Every patient", "Only children", "Never"], "It is sometimes benign, so biopsy is reserved.", 7),
    Q("Suspected anti-GBM disease: test of choice?", "Renal biopsy (linear IgG)", ["Serum anti-GBM alone", "Chest CT", "Bronchoscopy"], "Antibody accuracy varies, and ANCA disease mimics it.", 5),
    Q("Sputum in Goodpasture's shows what?", "Hemosiderin-laden macrophages", ["Gram-positive diplococci", "Eosinophils and Charcot-Leyden crystals", "Acid-fast bacilli"], "From alveolar hemorrhage.", 3),
    Q("Before a renal biopsy, what must be checked and held?", "Antiplatelets 5-10 days and NOACs 2-4 days", ["ACEI and statins for 1 day", "Insulin the morning of", "Nothing needs holding"], "Bleeding risk.", 7),
    Q("Idiopathic nephrotic syndrome in an adult: serologic work-up?", "ANA, complement, SPEP/UPEP, RPR, hepatitis B/C, cryoglobulins", ["Streptozyme and throat culture", "Anti-GBM and ANCA only", "Urine culture only"], "Then biopsy in almost all idiopathic cases.", 5),
    Q("Suspected membranous nephropathy: which blood test may avoid a biopsy?", "Anti-PLA2R antibody", ["ANCA", "Anti-GBM", "Serum IgA"], "Positive anti-PLA2R in the right picture diagnoses it.", 7),
    Q("New membranous nephropathy, age 62. Extra work-up?", "Age-appropriate cancer screening", ["Cerebral MRA for aneurysms", "VCUG for vesicoureteral reflux", "Whole-body bone scan for metastases"], "Lung and GI cancers can cause it.", 7),
    Q("Nephrotic patient with new flank pain, hematuria, rising creatinine. Think of?", "Renal vein thrombosis", ["Simple cyst", "Uncomplicated cystitis", "IgA nephropathy flare"], "High index of suspicion, especially in membranous.", 6),
    Q("Unexplained AKI with RBC casts. Next step?", "Urgent nephrology and expedited biopsy", ["Repeat creatinine in 3 months", "Renal ultrasound only", "Start ACEI and see PCP"], "It may be RPGN.", 4),
    Q("RPGN biopsy finding?", "Crescents in >50% of glomeruli", ["Foot-process effacement only", "Mesangial IgA only", "Normal biopsy"], "Necrosis suggests vasculitis.", 4),
    Q("Suspected drug AIN: what should you also evaluate?", "DRESS", ["Goodpasture's", "PSGN", "ADPKD"], "Same drugs and timing, systemic and potentially fatal.", 8),
    Q("Child with recurrent febrile UTIs: study for reflux?", "VCUG in selected patients", ["Renal biopsy", "Annual CT", "Cystoscopy in all"], "Contrast-filled bladder, then fluoroscopy during voiding.", 9),
    Q("Suspected retroperitoneal fibrosis: diagnostic tests?", "Contrast CT and CT-guided biopsy", ["Ultrasound and urine culture", "VCUG", "Anti-GBM"], "Imaging plus tissue.", 9),
    Q("Suspected ADPKD: diagnostic study of choice?", "Renal ultrasound", ["Renal biopsy", "MRA of the brain", "VCUG"], "CT also works.", 10),
    Q("Complex-looking renal cyst on ultrasound. Next?", "Further imaging and surgical exploration if suspicious", ["Ignore it", "Start antibiotics", "Biopsy all cysts by needle"], "Benign cysts get periodic re-imaging; suspicious ones get explored.", 10)
  ]);

  Review.add(G, "lhf", [
    Q("Microalbuminuria range?", "30-300 mg/day", ["Under 30 mg/day", "300-1000 mg/day", "1-3 g/day"], "A2 albuminuria.", 2),
    Q("Nephritic range proteinuria?", "1-3 g/day", ["Over 3 g/day", "30-300 mg/day", "Over 10 g/day"], "Nephrotic range is >3 g/day.", 2),
    Q("Most common acute GN worldwide?", "IgA nephropathy", ["PSGN", "Anti-GBM", "Lupus nephritis"], "Berger's disease.", 3),
    Q("Most common childhood systemic vasculitis?", "IgA vasculitis (HSP)", ["Kawasaki disease", "GPA", "Takayasu"], "Peak 5-7 years.", 3),
    Q("Most common cause of nephrotic syndrome in kids <10?", "Minimal change disease", ["FSGS", "Membranous", "PSGN"], "About 90%.", 3),
    Q("Leading nephrotic cause in non-diabetic adults?", "Membranous nephropathy", ["Minimal change", "FSGS", "IgA nephropathy"], "Peak 50-70.", 3),
    Q("GN most likely to present as RPGN?", "Anti-GBM", ["IgA nephropathy", "PSGN", "MCD"], "ANCA GN is the most common RPGN overall.", 4),
    Q("Linear IF pattern?", "Anti-GBM disease", ["PSGN", "IgA nephropathy", "GPA"], "Granular = immune complexes; none = pauci-immune.", 5),
    Q("Pauci-immune GN causes?", "GPA and EGPA", ["PSGN and IgA", "Anti-GBM", "SLE"], "ANCA vasculitis.", 5),
    Q("Normal complement GN?", "IgA nephropathy and anti-GBM", ["PSGN and lupus", "Cryoglobulinemia", "Endocarditis GN"], "PSGN and lupus consume complement.", 5),
    Q("Timing: hematuria within 1-3 days of URI?", "IgA nephropathy", ["PSGN", "Anti-GBM", "Membranous"], "PSGN is 1-4 weeks later.", 3),
    Q("Timing: GN 1-4 weeks after impetigo?", "PSGN", ["IgA nephropathy", "Minimal change", "AIN"], "Post-infectious latency.", 3),
    Q("Antibody in primary membranous?", "Anti-PLA2R", ["Anti-GBM", "ANCA", "Anti-dsDNA"], "Against the podocyte phospholipase A2 receptor.", 3),
    Q("Light microscopy normal, EM effacement?", "Minimal change disease", ["FSGS", "Membranous", "IgA nephropathy"], "Hence the name.", 3),
    Q("Nephrotic disease most associated with renal vein thrombosis?", "Membranous", ["Minimal change", "FSGS", "IgA nephropathy"], "Highest clot risk.", 6),
    Q("Albumin below which value makes clotting risk significant?", "2 g/dL", ["4 g/dL", "3.5 g/dL", "1 g/dL"], "Edema appears below 3.", 6),
    Q("Steroids in PSGN?", "No demonstrated benefit", ["First-line", "Only in children", "Only with oliguria"], "Supportive care.", 7),
    Q("Worst prognostic sign in IgA nephropathy?", "Protein >1 g/day", ["Gross hematuria", "Young age", "Normal C3"], "Heavy proteinuria.", 7),
    Q("IgA nephropathy goals?", "Protein <0.5 g/day, BP <130/80", ["Protein <3 g/day, BP <140/90", "Normal IgA", "No hematuria"], "Titrate ACEI/ARB.", 7),
    Q("Most common cause of AIN?", "Drugs", ["Infection", "Lupus", "Idiopathic"], "Antibiotics lead.", 8),
    Q("AIN drugs that rarely cause the allergic triad and start late?", "NSAIDs and PPIs", ["Beta-lactams", "Sulfa", "Quinolones"], "Weeks to months.", 8),
    Q("Chronic TI disease proteinuria?", "Under 2 g/day", ["Over 3 g/day", "Over 10 g/day", "None ever"], "Tubular protein.", 9),
    Q("Chronic TI disease potassium?", "High (aldosterone-resistant distal tubule)", ["Low (aldosterone excess in the tubule)", "Normal (the glomeruli compensate)", "Low (losses from chronic vomiting)"], "Plus hyperchloremic RTA.", 9),
    Q("Most VUR damage occurs before age?", "5", ["15", "1", "30"], "Childhood disorder.", 9),
    Q("Analgesic nephropathy lesion?", "Papillary necrosis", ["Crescents", "Cysts", "Linear IgG"], "Drug concentrated at the papillary tip.", 9),
    Q("ADPKD inheritance?", "Autosomal dominant", ["Autosomal recessive", "X-linked", "Mitochondrial"], "About half reach ESRD by 60.", 10),
    Q("ADPKD diagnostic study of choice?", "Ultrasound", ["Biopsy", "MRI brain", "VCUG"], "CT also works.", 10),
    Q("Antibiotics that penetrate cysts?", "Fluoroquinolones or TMP-SMX", ["Amoxicillin or cephalexin", "Nitrofurantoin", "Vancomycin"], "Two weeks, parenteral.", 10),
    Q("Avoid which BP drug class in ADPKD?", "Diuretics", ["ACE inhibitors", "ARBs", "CCBs"], "Per the lecture.", 10),
    Q("Most common renal mass?", "Simple cyst", ["RCC", "Angiomyolipoma", "Abscess"], "65-70% of masses.", 10)
  ]);

  Review.patient(G, P("Mr Red: rash, then dark urine", "A 33-year-old man had a weeping, honey-crusted rash on his chin 10 days ago after a trip to India and was given an antibiotic. Now: headaches, puffy eyelids for 3 days, very dark urine for 2 days, feverish.", [
    S("Diagnosis", "", "What was the original rash most likely?", "Impetigo", ["Contact dermatitis", "Herpes labialis", "Seborrheic dermatitis"], "A weeping, crusted facial rash is classic impetigo, a strep or staph skin infection."),
    S("Exam", "BP 160/100 at rest, facial puffiness. Dipstick 3+ protein and blood.", "Which syndrome fits?", "Nephritic syndrome", ["Nephrotic syndrome", "Uncomplicated cystitis", "Acute pyelonephritis"], "Abrupt hematuria, HTN and edema are nephritic."),
    S("Results", "BUN 58, Cr 4.7; UA 100-150 RBCs, numerous RBC casts. Complement low, ANA negative, hepatitis/HIV negative, streptozyme mildly high, protein 2.75 g/day.", "Most likely diagnosis?", "Post-infectious (post-streptococcal) GN", ["IgA nephropathy", "Anti-GBM disease", "Membranous nephropathy"], "GN weeks after a skin infection with low complement and strep antibodies."),
    S("Treatment", "", "Treatment plan?", "Supportive: salt/fluid restriction, IV loop diuretic, BP control, treat any infection", ["High-dose prednisone, then cyclophosphamide if creatinine keeps rising", "Plasmapheresis daily plus prednisone to remove circulating antibodies", "Start an SGLT2 inhibitor now and stop the antibiotic to avoid AIN"], "Supportive care; steroids don't help."),
    S("Disposition", "One week later he is no better.", "What now?", "Renal biopsy to rule out other causes", ["Continue and wait 6 months", "Discharge; it always resolves", "Start cyclophosphamide empirically"], "Biopsy if no improvement in about a week."),
    S("Prognosis", "", "What is his outlook as an adult?", "Higher risk of CKD than a child; about half recover fully", ["Always full recovery within a week", "Always ESRD", "Same as a child"], "Adults are more prone to CKD after PSGN.")
  ], 3));

  Review.patient(G, P("Mr Yellow: bloody urine with a cold", "A 35-year-old with alcohol use disorder and cirrhosis comes in with a 3-day bronchitis flare. Yesterday he began passing blood in his urine.", [
    S("Exam", "Fine crackles, bilateral flank pain, temp 99.8, BP 160/95.", "Which two diagnoses could the flank pain and fever mimic?", "UTI or a kidney stone", ["Appendicitis or cholecystitis", "AAA or aortic dissection", "Pancreatitis or ulcer"], "IgA nephropathy's capsule stretch and low fever mimic pyelonephritis or a stone."),
    S("Results", "BUN 77, Cr 5.1; UA frankly bloody, TNTC RBCs, 4+ protein; 24-h protein 1.8 g.", "Most likely diagnosis?", "IgA nephropathy", ["Post-streptococcal GN", "Minimal change disease", "Renal vein thrombosis"], "Hematuria within a day of a respiratory infection, plus cirrhosis, points to IgA nephropathy."),
    S("Work-up", "", "What complement level do you expect?", "Normal", ["Low C3 and CH50", "Low C4 only", "Unmeasurable"], "Complement is normal in IgA nephropathy."),
    S("Work-up", "", "Does he need a biopsy?", "Yes: he has AKI and protein ≥0.5 g/day", ["No: serum IgA confirms it", "No: biopsy is never done", "Only if hematuria lasts a year"], "AKI and significant protein are the biopsy triggers."),
    S("Treatment", "", "First therapy for his kidneys?", "ACEI or ARB titrated to max dose", ["Prednisone right away", "Plasmapheresis", "No therapy"], "RAAS blockade aiming for protein <0.5 g/day and BP <130/80."),
    S("Treatment", "Months later protein is still 1.1 g/day on max ARB.", "Next?", "Add an SGLT2 inhibitor, then steroids or immunosuppression if still not at goal", ["Stop the ARB and switch to a beta-blocker, then recheck in a year", "Start plasmapheresis three times a week until protein clears", "Refer for nephrectomy since medical therapy has failed"], "The stepwise IgA plan.")
  ], 7));

  Review.patient(G, P("Mr Purple: purple spots and belly pain", "A 12-year-old boy has 3 days of nausea, vomiting and black stools. Today his mother noticed 1-cm purplish-red spots on his legs.", [
    S("Exam", "Raised purpura on the lower legs and buttocks; swollen, tender knee.", "Which lab must you check to interpret the purpura?", "Platelet count", ["Serum IgE", "Lipase", "Blood alcohol"], "Purpura with normal platelets suggests vasculitis rather than a bleeding disorder."),
    S("Results", "Platelets normal. UA: red urine, TNTC RBCs, 4+ protein; 24-h protein 1.6 g.", "Diagnosis?", "IgA vasculitis (HSP)", ["Immune thrombocytopenia", "Meningococcemia", "Post-streptococcal GN"], "Purpura, arthritis, GI involvement and nephritis."),
    S("Complication", "", "Which GI complication worries you most in a child?", "Intussusception", ["Gallstones", "Hepatitis", "Appendicitis"], "IgA vasculitis can cause intussusception, bleeding or perforation."),
    S("Next step", "", "With 1.6 g/day protein, what next?", "Assess BP, eGFR and protein; arrange nephrology", ["Reassure; renal disease is always mild", "Treat as minimal change disease", "Stop follow-up when the rash fades"], "Significant renal involvement needs a specialist."),
    S("Prognosis", "", "What do you tell his mother?", "Most recover in weeks; a third recur, usually milder", ["He will need dialysis", "It never recurs", "Recurrence is always worse"], "Usually self-limited.")
  ], 3));

  Review.patient(G, P("Mr Green: coughing blood", "A 27-year-old man who smokes has had a URI for a week. This morning: worse dyspnea, hemoptysis and severe headache.", [
    S("Exam", "Ill-appearing; BP 170/96, coarse bilateral rales, 2-3+ pitting edema. CXR bilateral infiltrates; Hgb 10.5; Cr 4.7; UA 3+ protein.", "What syndrome is this?", "Pulmonary-renal syndrome", ["Community-acquired pneumonia", "Nephrotic syndrome", "Heart failure"], "Lung hemorrhage plus rapidly failing kidneys."),
    S("Diagnosis", "No fever, arthralgias or weight loss.", "Most likely cause?", "Anti-GBM disease (Goodpasture's)", ["ANCA vasculitis", "IgA nephropathy", "Post-streptococcal GN"], "Young male smoker after a URI, without constitutional symptoms."),
    S("Next step", "", "Initial response?", "Urgent nephrology; anti-GBM/ANCA testing and rapid treatment planning", ["Treat the URI and observe", "Wait for biopsy before calling nephrology", "Outpatient ACEI only"], "This is an emergency."),
    S("Work-up", "", "Test of choice to confirm?", "Renal biopsy showing linear IgG", ["Serum anti-GBM alone", "Sputum culture", "Bronchoscopy only"], "Antibody accuracy varies; ANCA disease looks the same."),
    S("Treatment", "", "Treatment?", "Plasmapheresis plus prednisone and cyclophosphamide", ["Prednisone alone, tapered over several weeks", "Broad-spectrum antibiotics for pneumonia", "ACE inhibitor and SGLT2 inhibitor outpatient"], "Remove antibodies and stop new ones."),
    S("Prognosis", "", "What predicts a worse outcome?", "Oliguria and creatinine over about 6-7", ["Being young", "Having hemoptysis", "A recent URI"], "Early diagnosis is essential.")
  ], 3));

  Review.patient(G, P("Puffy-eyed preschooler", "A 4-year-old boy has had puffy eyes in the morning and now swollen legs and belly over 2 weeks, after a cold. BP normal.", [
    S("Results", "UA 4+ protein, no RBCs or casts. Albumin 1.9, cholesterol 340.", "Syndrome?", "Nephrotic syndrome", ["Nephritic syndrome", "Acute pyelonephritis", "Chronic TI disease"], "Heavy protein, low albumin, edema, high lipids, bland sediment."),
    S("Diagnosis", "", "Most likely cause?", "Minimal change disease", ["Membranous nephropathy", "FSGS", "IgA nephropathy"], "MCD causes most nephrotic syndrome in young children."),
    S("Pathology", "", "If biopsied, what would show?", "Normal light microscopy; foot-process effacement on EM", ["Crescents in more than half of the glomeruli", "Linear IgG along the basement membrane", "Thick GBM with subepithelial deposits"], "Hence 'minimal change'."),
    S("Treatment", "", "Treatment?", "Prednisone", ["Cyclophosphamide", "Plasmapheresis", "ACEI alone"], "Drug of choice."),
    S("Prevention", "", "Which infection risk needs prevention?", "Pneumococcus; vaccinate", ["Candida; antifungals", "HSV; acyclovir", "Malaria; prophylaxis"], "Loss of immunoglobulins raises gram-positive infection risk.")
  ], 7));

  Review.patient(G, P("Nephrotic 60-year-old with flank pain", "A 60-year-old woman has 4 months of leg edema and foamy urine. She is not diabetic. BP and creatinine are normal.", [
    S("Results", "24-h protein 7 g, albumin 1.8, LDL high, UA protein only.", "Most likely cause?", "Membranous nephropathy", ["Minimal change disease", "IgA nephropathy", "PSGN"], "Leading nephrotic cause in non-diabetic adults; normal BP and GFR."),
    S("Work-up", "", "Which blood test may confirm it without biopsy?", "Anti-PLA2R antibody", ["Anti-GBM", "ANCA", "Streptozyme"], "Positive anti-PLA2R in a suggestive picture is diagnostic."),
    S("Work-up", "", "What screening does her age require?", "Age-appropriate cancer screening", ["Cerebral MRA for aneurysms", "VCUG for vesicoureteral reflux", "Whole-body bone scan for metastases"], "Secondary membranous can come from lung and GI cancers."),
    S("Complication", "Two weeks later: sudden right flank pain, hematuria, creatinine rising.", "What should you suspect?", "Renal vein thrombosis", ["Kidney stone only", "Cystitis", "Simple cyst rupture"], "Membranous has the highest clot risk, especially with albumin <2."),
    S("Treatment", "", "Anticoagulation plan?", "Indefinite anticoagulation", ["3 weeks", "None", "Only while hospitalized"], "Renal vein thrombosis means indefinite therapy."),
    S("Treatment", "", "Other nephrotic care?", "Salt restriction, higher-dose diuretics, statin, ACEI/ARB", ["High-salt diet, fluid loading and IV albumin daily", "Low-dose diuretic only; avoid statins in nephrotics", "Protein loading and no lipid therapy until remission"], "General nephrotic management.")
  ], 6));

  Review.patient(G, P("Rash after an antibiotic", "A 45-year-old man finished 10 days of a cephalosporin for cellulitis. Now he has fever, a diffuse rash and his creatinine has doubled.", [
    S("Diagnosis", "UA: WBCs and WBC casts, no bacteria. Eosinophils high.", "Most likely diagnosis?", "Acute interstitial nephritis from the antibiotic", ["Post-infectious GN", "Pyelonephritis", "Acute tubular necrosis from sepsis"], "Fever, rash, eosinophilia 7-14 days after a beta-lactam."),
    S("Work-up", "", "Which serious condition with the same drugs and timing must you look for?", "DRESS", ["Goodpasture's", "IgA vasculitis", "Retroperitoneal fibrosis"], "DRESS is systemic and can be fatal."),
    S("Treatment", "", "First step?", "Stop the cephalosporin and document the allergy", ["Switch to another cephalosporin", "Start plasmapheresis", "Start cyclophosphamide"], "Stopping the drug is usually enough."),
    S("Treatment", "A week later his creatinine is still rising.", "Next?", "Trial of high-dose steroids tapered over 4-6 weeks", ["Restart the antibiotic at a lower dose", "Nephrectomy of the more damaged kidney", "Nothing more; it always resolves alone"], "Plus supportive care including dialysis if needed."),
    S("Compare", "", "How would PPI-induced AIN have looked different?", "Weeks to months of use, and usually no fever, rash or eosinophilia", ["Onset within hours with a rash", "Always nephrotic syndrome", "Always low complement"], "Normal eosinophils don't exclude AIN.")
  ], 8));

  Review.patient(G, P("Big kidneys and a headache history", "A 38-year-old man has flank pain and episodes of red urine. His father was on dialysis. BP 154/98. Both kidneys are palpable.", [
    S("Work-up", "", "Diagnostic study of choice?", "Renal ultrasound", ["Renal biopsy", "VCUG", "Anti-PLA2R"], "Ultrasound shows multiple bilateral cysts."),
    S("Diagnosis", "Ultrasound: both kidneys enlarged with many cysts; cysts in the liver too.", "Diagnosis?", "Autosomal dominant PCKD", ["Simple renal cysts", "Acquired cystic disease of dialysis", "Medullary sponge kidney"], "Inherited, bilateral, with liver cysts."),
    S("Treatment", "", "How do you treat his BP?", "Aggressively, avoiding diuretics", ["Diuretic first", "Wait until 180/110", "Salt loading"], "Cyst ischemia activates RAAS; control slows ESRD."),
    S("Complication", "Later: fever 102, flank pain, WBC 16k.", "Treatment?", "Parenteral fluoroquinolone or TMP-SMX for two weeks", ["Oral amoxicillin 3 days", "Nitrofurantoin", "Observation"], "Cyst-penetrating antibiotics."),
    S("Screening", "His aunt died of a brain bleed at 45.", "What should you discuss?", "Cerebral aneurysm screening with MRA", ["Routine head CT every year", "Nothing until symptoms", "Renal angiography"], "Family history justifies screening."),
    S("Prognosis", "", "Which factors predict a worse course for him?", "Large kidneys, HTN, repeated bleeds, male sex", ["Female sex and small kidneys", "Normal BP", "Late diagnosis"], "Also African American ethnicity and repeated infections.")
  ], 10));
})();
