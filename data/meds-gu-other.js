/*
  Medications: stone pain and prevention, acid-base drugs and antidotes, immunosuppressants,
  cancer drugs, and the cross-lecture "which drug when" guides (GU Medications tool).
  Source: kidney-stones slides 54-57, 60, 77, 80, 84; acid-base 50-51, 58-64, 94, 99;
  ckd-part-4 24; glomerular-disorders 23, 45, 62, 91, 94, 100, 108-114, 119, 126, 129;
  ckd-part-3 80; aki-part-2 12, 50-59, 69; gu-malignancy 12, 27, 29, 54, 67, 69; electrolytes 75.
  No doses or statistics tested (those LOs don't ask). Only append questions.
*/
(function () {
  "use strict";
  var H = window.DiseaseContent, M = window.MedContent;
  var Tbl = H.Tbl, HY = H.HY, Q = H.Q, L = H.L, Med = M.Med, Guide = M.Guide, ul = M.ul;
  var KS = ["Kidney Stones"], AB = ["Acid-Base"], GD = ["Glomerular Disorders"], MAL = ["GU Malignancy"];

  window.GU_MEDS_STONES = L("meds-stones", "Stone pain, nausea and prevention", [

    Med("med-nsaids", "NSAIDs (ketorolac (Toradol), ibuprofen (Motrin, Advil), naproxen (Aleve, Naprosyn))", "First line for renal colic when the kidneys allow; also a top cause of drug-induced kidney injury", ["Kidney Stones", "AKI Part II", "Glomerular Disorders"], {
      uses: ul(["<strong>Renal colic</strong>: NSAIDs are the <strong>mainstay</strong> and preferred first line when kidney function allows; relief within 30 minutes, fewer rescue doses and less vomiting than opioids.",
        "<strong>IV</strong> (ketorolac) works faster than IM or PO.", "Home prescription after an ED visit (with an oral opioid)."]),
      moa: "<p>Act <strong>directly on the ureter</strong> by <strong>inhibiting prostaglandin synthesis</strong>. In the kidney, blocking prostaglandins also blocks afferent arteriole vasodilation, which is why they hurt the GFR.</p>",
      avoid: ul(["<strong>Ketorolac</strong>: full dose only under 55 without diabetes, CKD or GI bleed; reduced dose at 60-65; <strong>avoid over 65 or in pregnancy</strong>.",
        "<strong>Pregnancy</strong>: no NSAIDs for stones.", "<strong>GFR under 30</strong>: use an opioid instead.", "Volume depletion, CKD, ACE inhibitor/ARB + diuretic (standard teaching for the \"triple whammy\" name)."]),
      se: ul(["<strong>Pre-renal AKI</strong> (blocked prostacyclin, so no afferent vasodilation).", "<strong>Acute interstitial nephritis</strong>, often after weeks to months of use, usually without the fever-rash-eosinophilia triad.",
        "Minimal change disease and membranous nephropathy.", "<strong>Analgesic nephropathy</strong> (chronic tubulointerstitial disease) with heavy long-term use.", "GI bleeding (standard teaching)."]),
      pearls: ul(["One drug class on the AKI nephrotoxin list, the AIN list and the glomerular disease list."]) +
        HY("Stones: NSAID first unless over 65, pregnant, GFR < 30, CKD, DM or GI bleed.")
    }, [
      Q("uses", "A 34-year-old with normal kidney function has left flank pain and a 4 mm ureteral stone. What is the first pain drug?", ["IV ketorolac (Toradol)", "IV morphine", "Oral oxycodone-acetaminophen (Percocet)", "IV ondansetron (Zofran) alone"], 0, "NSAIDs are first line for renal colic when kidney function allows, and IV works fastest."),
      Q("avoid", "A 71-year-old with a GFR of 50 has renal colic. Why not ketorolac (Toradol)?", ["Ketorolac is avoided over 65", "Ketorolac worsens the stone", "Ketorolac causes urinary retention", "Ketorolac doesn't reach the ureter"], 0, "The deck says to avoid ketorolac in patients over 65 or pregnant."),
      Q("moa", "How do NSAIDs relieve renal colic?", ["They block prostaglandins acting on the ureter", "They dissolve calcium oxalate crystals", "They relax the ureter through alpha-1 receptors", "They bind mu opioid receptors in the brain"], 0, "NSAIDs inhibit prostaglandin synthesis, acting directly on the ureter."),
      Q("se", "A 60-year-old on lisinopril and furosemide takes naproxen for a week and his creatinine doubles. Why?", ["NSAIDs block afferent arteriole vasodilation", "Naproxen is directly toxic to the glomerulus", "Naproxen causes a ureteral stone", "Naproxen raises the blood pressure"], 0, "NSAIDs block prostacyclin, so the afferent arteriole can't dilate and the GFR falls, a pre-renal injury."),
      Q("se", "A 45-year-old has taken omeprazole and ibuprofen daily for months and now has a rising creatinine, white cell casts and no rash. What is likely?", ["Drug-induced acute interstitial nephritis", "Post-streptococcal glomerulonephritis", "Contrast-induced ATN", "Prerenal azotemia from vomiting"], 0, "NSAIDs and PPIs cause AIN after weeks to months, usually without the classic allergic triad.")
    ]),

    Med("med-opioids", "Opioids for renal colic (morphine, hydromorphone (Dilaudid), oxycodone-acetaminophen (Percocet), hydrocodone-acetaminophen (Vicodin))", "Backup for stone pain: when NSAIDs are contraindicated, the GFR is under 30, NSAIDs fail, or the patient is pregnant", KS, {
      uses: ul(["Reserved for: <strong>contraindications to NSAIDs</strong>, <strong>severe kidney impairment (GFR &lt; 30)</strong>, or <strong>inadequate relief with NSAIDs</strong>.",
        "<strong>Pregnancy</strong>: narcotic pain control is used most.", "An oral opiate may be sent home with the NSAID prescription."]),
      moa: "<p>Bind mu opioid receptors in the brain and spinal cord to block pain (standard teaching).</p>",
      avoid: ul(["Respiratory depression risk; caution with other sedatives (standard teaching)."]),
      se: ul(["<strong>More vomiting</strong> than NSAIDs; more rescue doses needed.", "Sedation, constipation, dependence (standard teaching)."]),
      pearls: ul(["IV morphine or hydromorphone in the ED; oral oxycodone or hydrocodone combos at home."]) +
        HY("Opioids for stones: NSAID contraindicated, GFR < 30, NSAID failed, or pregnant.")
    }, [
      Q("uses", "A 29-year-old who is 24 weeks pregnant has a right ureteral stone and severe pain. Which pain drug class is used?", ["An opioid such as morphine", "Ketorolac (Toradol) IV", "Ibuprofen (Motrin) by mouth", "Naproxen (Aleve) by mouth"], 0, "NSAIDs are avoided in pregnancy, so narcotic pain control is used most."),
      Q("uses", "A 66-year-old with CKD 4 (GFR 22) has renal colic. What is the best pain choice?", ["Hydromorphone (Dilaudid) IV", "Ketorolac (Toradol) IV", "Ibuprofen (Motrin) by mouth", "Naproxen (Aleve) by mouth"], 0, "Opioids are reserved for severe kidney impairment with a GFR under 30, where NSAIDs are unsafe."),
      Q("se", "Why do NSAIDs beat opioids as first line for renal colic?", ["Fewer rescue doses and less vomiting", "Opioids dilate the ureter too much", "Opioids raise the risk of new stones", "NSAIDs also dissolve the stone"], 0, "Patients given NSAIDs needed fewer rescue doses and vomited less than those given opioids.")
    ]),

    Med("med-antiemetics", "Antiemetics for renal colic (ondansetron (Zofran), metoclopramide (Reglan))", "Nausea control in stones; metoclopramide is the only one studied in renal colic; both prolong the QT", KS, {
      uses: ul(["<strong>Ondansetron (Zofran)</strong>: commonly used.", "<strong>Metoclopramide (Reglan)</strong>: the <strong>only antiemetic specifically studied in renal colic</strong>; gave pain relief equal to narcotics while relieving nausea."]),
      moa: "<p>Metoclopramide <strong>blocks dopamine receptors in the CNS</strong> but is less sedating than similar drugs. Ondansetron blocks serotonin 5-HT3 receptors (standard teaching).</p>",
      avoid: ul(["<strong>QT prolongation</strong> with both: caution with other QT drugs."]),
      se: ul(["QT prolongation.", "Metoclopramide: restlessness and other movement side effects (standard teaching)."]),
      pearls: ul(["Antiemetics are part of the work-up and treatment plan for pyelonephritis too."]) +
        HY("Reglan: the one studied in renal colic, helps pain too. Both prolong QT.")
    }, [
      Q("uses", "Which antiemetic has been specifically studied in renal colic and also helped the pain?", ["Metoclopramide (Reglan)", "Ondansetron (Zofran)", "Promethazine (Phenergan)", "Prochlorperazine (Compazine)"], 0, "Metoclopramide is the only antiemetic studied in renal colic, with pain relief equal to narcotics."),
      Q("avoid", "A 50-year-old with renal colic is on levofloxacin and has a long QT. Why be careful with ondansetron (Zofran)?", ["It also prolongs the QT", "It lowers the seizure threshold", "It causes urinary retention", "It raises the potassium"], 0, "Both ondansetron and metoclopramide carry a QT prolongation risk."),
      Q("moa", "How does metoclopramide (Reglan) control nausea?", ["Blocks dopamine receptors in the CNS", "Blocks serotonin 5-HT3 receptors", "Blocks histamine H1 receptors", "Stimulates mu opioid receptors"], 0, "Metoclopramide is a central dopamine blocker, less sedating than others in its group.")
    ]),

    Med("med-k-citrate", "Potassium citrate (Urocit-K)", "Raises urine pH and citrate: first line for uric acid and cystine stones, and for calcium stones with low urine citrate", KS, {
      uses: ul(["<strong>Calcium stones with low urine citrate</strong>.", "<strong>First line for uric acid and cystine stones</strong> (raises urine pH so they dissolve)."]),
      moa: "<p>Citrate is metabolized to bicarbonate, which <strong>alkalinizes the urine</strong>; urine citrate binds calcium so it can't crystallize (standard teaching on the citrate mechanism).</p>",
      avoid: ul(["Hyperkalemia or advanced CKD (it is a potassium salt) (standard teaching)."]),
      se: ul(["GI upset; hyperkalemia (standard teaching)."]),
      pearls: ul(["Drug therapy is <strong>guided by stone type and the 24-hour urine</strong>.", "Uric acid stones form in <strong>acidic urine</strong> and are radiolucent."]) +
        HY("Uric acid or cystine stone → potassium citrate. Calcium stone + low citrate → potassium citrate.")
    }, [
      Q("uses", "A 55-year-old with gout keeps forming radiolucent stones; his urine pH is 5.0. What prevention drug is first line?", ["Potassium citrate (Urocit-K)", "Hydrochlorothiazide (Microzide)", "Tamsulosin (Flomax)", "Calcium carbonate (Tums)"], 0, "Potassium citrate raises urine pH and is first line for uric acid stones."),
      Q("uses", "A 40-year-old with recurrent calcium stones has a 24-hour urine showing low citrate and normal calcium. Which drug fits?", ["Potassium citrate (Urocit-K)", "Hydrochlorothiazide (Microzide)", "Allopurinol (Zyloprim)", "Furosemide (Lasix)"], 0, "Low urine citrate is treated with potassium citrate."),
      Q("moa", "A 22-year-old has recurrent cystine stones. Why does potassium citrate help?", ["It raises urine pH so cystine dissolves", "It binds cystine in the gut", "It lowers urine calcium", "It blocks uric acid production"], 0, "Cystine, like uric acid, is more soluble in alkaline urine, which potassium citrate creates.")
    ]),

    Med("med-allopurinol", "Allopurinol (Zyloprim)", "Lowers uric acid: calcium oxalate stones with high urine uric acid; a classic cause of AIN and drug vasculitis", ["Kidney Stones", "Glomerular Disorders", "AKI Part II"], {
      uses: ul(["<strong>Calcium oxalate stones with high urine uric acid</strong>.", "Gout and recurrent uric acid stones with high serum uric acid (standard teaching)."]),
      moa: "<p>Blocks <strong>xanthine oxidase</strong>, so the body makes less uric acid (standard teaching).</p>",
      avoid: ul(["A prior reaction: document allergies after AIN."]),
      se: ul(["<strong>Acute interstitial nephritis</strong> (on the AIN list with antibiotics, PPIs, NSAIDs, phenytoin, diuretics).", "<strong>Hypersensitivity vasculitis</strong> causing GN (with PTU, hydralazine, minocycline).", "Severe rash (standard teaching)."]),
      pearls: ul(["For recurrent uric acid stones also limit purines: beer, shellfish, red meat."]) +
        HY("Calcium oxalate + high urine uric acid → allopurinol. Watch for AIN.")
    }, [
      Q("uses", "A 48-year-old has recurrent calcium oxalate stones; the 24-hour urine shows high uric acid. Which drug?", ["Allopurinol (Zyloprim)", "Potassium chloride (K-Dur)", "Tamsulosin (Flomax)", "Acetazolamide (Diamox)"], 0, "Allopurinol is for calcium oxalate stones with high urine uric acid."),
      Q("se", "Ten days after starting allopurinol, a 62-year-old has fever, rash, eosinophilia and a rising creatinine. What happened?", ["Acute interstitial nephritis", "Uric acid stone obstruction", "Contrast-induced ATN", "Minimal change disease"], 0, "Allopurinol is a classic cause of drug-induced AIN, which appears 7-14 days after exposure."),
      Q("se", "A 58-year-old on allopurinol develops palpable purpura, hematuria and red cell casts. Which mechanism fits?", ["Drug hypersensitivity vasculitis", "Allopurinol crystals in the tubules", "Analgesic nephropathy", "Hypercalciuria from the drug"], 0, "Allopurinol is one of the most common drug culprits of hypersensitivity vasculitis causing GN.")
    ])
  ]);

  window.GU_MEDS_ACID_BASE = L("meds-acid-base", "Acid-base drugs and antidotes", [

    Med("med-bicarbonate", "Sodium bicarbonate (IV and tablets)", "Raises bicarbonate: CKD acidosis tablets, urine alkalinization in salicylate toxicity, hyperkalemia with acidosis; can cause alkalosis and low potassium", ["Acid-Base", "CKD Part IV", "Electrolytes"], {
      uses: ul(["<strong>CKD metabolic acidosis</strong>: oral sodium bicarbonate tablets with meals (the kidney can't excrete acid).",
        "<strong>Salicylate toxicity</strong>: IV infusion to <strong>alkalinize the urine to pH &gt; 7.5</strong> (with charcoal if early, hemodialysis if no improvement).",
        "<strong>Hyperkalemia</strong> when a metabolic acidosis is present (add-on, never alone)."]),
      moa: "<p>Bicarbonate <strong>binds and neutralizes acids</strong>; in the urine, a high pH traps salicylate so it is excreted (standard teaching on ion trapping).</p>",
      avoid: ul(["Alone for hyperkalemia.", "Metabolic alkalosis; volume overload from the sodium (standard teaching)."]),
      se: ul(["<strong>Hypokalemia</strong>: monitor potassium often during a bicarbonate infusion.", "<strong>Metabolic alkalosis</strong>: bicarbonate tablets are a cause of saline-unresponsive alkalosis (exogenous alkali)."]),
      pearls: ul(["Other exogenous alkali: calcium carbonate (milk-alkali syndrome) and citrate from massive transfusion."]) +
        HY("Bicarb: CKD acidosis, salicylate urine pH > 7.5, acidotic hyperK. Watch K.")
    }, [
      Q("uses", "A 70-year-old with CKD 4 has a serum bicarbonate of 17 and is otherwise stable. What is the usual long-term treatment?", ["Oral sodium bicarbonate tablets", "IV sodium bicarbonate drip", "Acetazolamide (Diamox)", "Normal saline infusions"], 0, "Worsening metabolic acidosis in CKD is treated with oral sodium bicarbonate tablets."),
      Q("uses", "A 35-year-old took a large aspirin overdose 6 hours ago; she has tinnitus and an anion gap acidosis. What raises her urine pH?", ["IV sodium bicarbonate infusion", "Oral potassium citrate (Urocit-K)", "Fomepizole (Antizol)", "Hydroxocobalamin (Cyanokit)"], 0, "Salicylate toxicity is treated by alkalinizing the urine above pH 7.5 with IV bicarbonate."),
      Q("se", "A patient on an IV bicarbonate drip for salicylate toxicity becomes weak with flat T waves. Which lab do you check?", ["Potassium", "Magnesium", "Phosphate", "Lipase"], 0, "Bicarbonate shifts potassium into cells, so potassium must be monitored often during the drip."),
      Q("se", "A 64-year-old takes extra sodium bicarbonate tablets and has a pH of 7.52 with a bicarbonate of 38. What kind of disorder?", ["Saline-unresponsive metabolic alkalosis", "Saline-responsive metabolic alkalosis", "Anion gap metabolic acidosis", "Acute respiratory alkalosis"], 0, "Exogenous alkali like bicarbonate tablets causes a saline-unresponsive metabolic alkalosis.")
    ]),

    Med("med-fomepizole", "Fomepizole (Antizol) or ethanol", "Antidote for methanol and ethylene glycol: blocks alcohol dehydrogenase so the toxic acids aren't made", AB, {
      uses: ul(["<strong>Methanol</strong> poisoning (vision loss, CNS depression, AGMA from formic acid).", "<strong>Ethylene glycol</strong> poisoning (antifreeze; oxalate crystals, hypocalcemia, AKI, AGMA from glycolic acid).", "Potentially <strong>hemodialysis</strong> as well."]),
      moa: "<p>Fomepizole and ethanol <strong>inhibit alcohol dehydrogenase</strong>: they compete with methanol and ethylene glycol for the enzyme that turns them into their toxic metabolites.</p>",
      avoid: ul(["Don't wait for gas chromatography (not readily available): a high osmolar gap with an AGMA is enough to treat (standard teaching on timing)."]),
      se: ul(["Ethanol causes intoxication and hypoglycemia; fomepizole is easier to give (standard teaching)."]),
      pearls: ul(["Osmolar gap = measured minus calculated osmolality; normal &lt; 10.", "Ethylene glycol: calcium oxalate crystals in the urine."]) +
        HY("Toxic alcohol + high osmolar gap → fomepizole (or ethanol) ± dialysis.")
    }, [
      Q("uses", "A 30-year-old drank windshield washer fluid; 12 hours later he has blurred \"snowfield\" vision and an anion gap acidosis. What is the antidote?", ["Fomepizole (Antizol)", "Hydroxocobalamin (Cyanokit)", "Sodium bicarbonate alone", "100% oxygen by mask"], 0, "Methanol poisoning is treated with fomepizole or ethanol, plus possible hemodialysis."),
      Q("moa", "How does fomepizole (Antizol) treat ethylene glycol poisoning?", ["It blocks alcohol dehydrogenase", "It binds oxalate in the urine", "It speeds glycolic acid excretion", "It neutralizes formic acid"], 0, "Fomepizole inhibits alcohol dehydrogenase so ethylene glycol isn't turned into its toxic acids."),
      Q("uses", "A 45-year-old drank antifreeze; the urine shows envelope-shaped crystals and the calcium is low. Which besides fomepizole may be needed?", ["Hemodialysis", "Potassium citrate (Urocit-K)", "Cinacalcet (Sensipar)", "Allopurinol (Zyloprim)"], 0, "Toxic alcohol poisoning is treated with fomepizole or ethanol and potentially hemodialysis.")
    ]),

    Med("med-hydroxocobalamin", "Hydroxocobalamin (Cyanokit)", "Cyanide antidote: its cobalt binds cyanide to make cyanocobalamin, which is urinated out", AB, {
      uses: ul(["<strong>Cyanide poisoning</strong>: house fires with burning plastics, nitroprusside; cellular hypoxia despite good oxygen delivery, lactic acidosis, AGMA."]),
      moa: "<p>Its <strong>cobalt ion binds cyanide</strong>, forming <strong>cyanocobalamin</strong> (vitamin B12), which is excreted safely in the urine.</p>",
      avoid: ul(["No major contraindication in a poisoned patient (standard teaching)."]),
      se: ul(["Red skin and red urine for days (standard teaching)."]),
      pearls: ul(["Cherry-red skin (also in CO) and bitter almond odor.", "<strong>Carbon monoxide</strong> is treated differently: <strong>100% oxygen</strong> by non-rebreather or high-flow nasal cannula, possibly hyperbaric oxygen."]) +
        HY("Cyanide → hydroxocobalamin. CO → 100% O2 (hyperbaric if severe).")
    }, [
      Q("uses", "A 40-year-old pulled from a house fire is confused with a lactate of 12 despite a normal oxygen saturation; cyanide is suspected. What is the antidote?", ["Hydroxocobalamin (Cyanokit)", "Fomepizole (Antizol)", "Sodium bicarbonate alone", "Naloxone (Narcan)"], 0, "Hydroxocobalamin binds cyanide and is the deck's treatment for cyanide poisoning."),
      Q("moa", "How does hydroxocobalamin (Cyanokit) remove cyanide?", ["Its cobalt binds cyanide to make B12", "It blocks alcohol dehydrogenase", "It displaces CO from hemoglobin", "It alkalinizes the urine"], 0, "The cobalt ion binds cyanide, forming cyanocobalamin that is urinated out."),
      Q("pearls", "A family is found confused in a house with a broken heater; CO-oximetry shows high carboxyhemoglobin. What is the treatment?", ["100% oxygen, hyperbaric if severe", "Hydroxocobalamin (Cyanokit)", "Fomepizole (Antizol)", "IV sodium bicarbonate"], 0, "Carbon monoxide poisoning is treated with 100% oxygen and possibly hyperbaric oxygen.")
    ]),

    Guide("guide-toxins", "Poisonings that cause an anion gap acidosis", "Toxin, clue and treatment from the Acid-Base lecture", AB, [
      H.S("table", "Toxin → clue → treatment", Tbl(["Toxin", "Clue", "Treatment"], [
        ["<strong>Salicylate</strong> (aspirin, wintergreen oil, Pepto-Bismol)", "Early respiratory alkalosis, then AGMA; tinnitus, fever, GI upset", "Charcoal if within 2 h; <strong>IV bicarbonate</strong> to urine pH &gt; 7.5 (watch K); <strong>dextrose</strong> for altered mental status; hemodialysis"],
        ["<strong>Methanol</strong> (washer fluid, bootleg alcohol)", "Vision loss, CNS depression, AGMA (formic acid)", "<strong>Fomepizole (Antizol)</strong> or ethanol; dialysis"],
        ["<strong>Ethylene glycol</strong> (antifreeze)", "Drunk-looking, oxalate crystals, hypocalcemia, AKI", "Same as methanol"],
        ["<strong>Propylene glycol</strong>", "IV lorazepam (Ativan), diazepam (Valium), phenytoin (Dilantin), etomidate, esmolol", "Recognize it as a MUDPILES/GOLDMARK cause (stop the infusion, standard teaching)"],
        ["<strong>Carbon monoxide</strong>", "Exhaust or heater; CO-oximetry", "<strong>100% oxygen</strong>, hyperbaric if needed"],
        ["<strong>Cyanide</strong>", "House fire plastics, nitroprusside; hypoxia with good O2 delivery", "<strong>Hydroxocobalamin (Cyanokit)</strong>"]
      ]))
    ], [
      Q("table", "A 52-year-old with salicylate toxicity is confused but has a normal serum glucose. What should still be given?", ["Dextrose", "Insulin", "Fomepizole (Antizol)", "Hydroxocobalamin (Cyanokit)"], 0, "Brain glucose can be low despite a normal serum glucose in salicylate toxicity, so dextrose is given empirically."),
      Q("table", "An ICU patient on a high-dose lorazepam (Ativan) drip develops an anion gap acidosis with a high osmolar gap. What is the likely cause?", ["Propylene glycol in the IV drug", "Methanol ingestion before admission", "Lactic acidosis from seizures", "Uremia from new kidney failure"], 0, "IV lorazepam, diazepam and phenytoin contain propylene glycol, a MUDPILES and GOLDMARK cause.")
    ])
  ]);

  window.GU_MEDS_IMMUNO = L("meds-immuno", "Steroids and immunosuppressants", [

    Med("med-steroids", "Corticosteroids (prednisone)", "Drug of choice for minimal change disease and primary FSGS; also anti-GBM, resistant IgA, non-improving AIN and retroperitoneal fibrosis", ["Glomerular Disorders", "AKI Part II"], {
      uses: ul(["<strong>Minimal change disease</strong>: prednisone is the <strong>drug of choice</strong>, continued for several weeks after remission; adults need longer courses and most relapse.",
        "<strong>Primary FSGS</strong>: high-dose steroids for 2-3 months then a long taper.", "<strong>IgA nephropathy</strong> with proteinuria resistant to maximal RAAS blockade and SGLT2 inhibition.",
        "<strong>Anti-GBM disease</strong>: prednisone + cyclophosphamide with plasmapheresis.", "<strong>Acute GN</strong> in general: immunosuppression with corticosteroids and cytotoxic agents for the underlying cause.",
        "<strong>Drug-induced AIN</strong>: only if the patient fails to improve after stopping the drug (high dose tapered over 4-6 weeks).", "<strong>Retroperitoneal fibrosis</strong> (primary, with tamoxifen and immunosuppressants; secondary, with treatment of the cause)."]),
      moa: "<p>Broadly suppress the immune and inflammatory response that injures the glomerulus or interstitium (standard teaching).</p>",
      avoid: ul(["<strong>Infection-related GN</strong> (e.g. post-strep): treatment is supportive; high-dose steroids for every patient is the wrong answer.", "Active infection (standard teaching)."]),
      se: ul(["Hyperglycemia, infection, bone loss, weight gain, mood change (standard teaching).", "About 10% of MCD patients become steroid resistant after 4-6 weeks."]),
      pearls: ul(["MCD: excellent steroid response; progression to ESRD is rare.", "AIN: stop the drug first; steroids only if no improvement."]) +
        HY("Prednisone first: MCD and primary FSGS. With cyclophosphamide: anti-GBM. AIN: stop the drug first.")
    }, [
      Q("uses", "A 6-year-old has sudden periorbital edema, 4+ protein and a bland sediment. What is the drug of choice?", ["Prednisone", "Cyclophosphamide (Cytoxan)", "Lisinopril (Zestril) alone", "Mycophenolate (CellCept)"], 0, "Minimal change disease is the most common nephrotic syndrome in children and prednisone is the drug of choice."),
      Q("uses", "A 55-year-old had AIN from a PPI; the PPI was stopped a week ago and her creatinine is still rising. What next?", ["A high-dose steroid trial with a taper", "Restart the PPI at a lower dose", "Cyclophosphamide (Cytoxan) monthly", "Kidney transplant evaluation"], 0, "If AIN doesn't improve after stopping the drug, a high-dose steroid trial tapered over 4-6 weeks may be tried."),
      Q("avoid", "A 9-year-old has cola-colored urine 2 weeks after strep throat, mild edema and high blood pressure. A student suggests high-dose steroids. Why not?", ["Post-strep GN treatment is supportive", "Steroids worsen the strep throat", "Steroids are only for adults", "Steroids cause more hematuria"], 0, "Infection-related GN is treated with antibiotics for any infection, salt and fluid restriction and BP control, not routine steroids."),
      Q("uses", "A 42-year-old with IgA nephropathy still has heavy proteinuria on maximal losartan and dapagliflozin. What may be added?", ["Prednisone", "Allopurinol (Zyloprim)", "Tamsulosin (Flomax)", "Hydrochlorothiazide (Microzide)"], 0, "IgA nephropathy resistant to maximal RAAS blockade and SGLT2 inhibition may benefit from corticosteroids.")
    ]),

    Med("med-cyclophosphamide", "Cyclophosphamide (Cytoxan) and azathioprine (Imuran)", "Cytotoxic, steroid-sparing agents: anti-GBM disease (with prednisone and plasmapheresis) and some IgA nephropathy", GD.concat(["GU Malignancy"]), {
      uses: ul(["<strong>Anti-GBM (Goodpasture) disease</strong>: <strong>prednisone and cyclophosphamide</strong> stop new antibodies while <strong>plasmapheresis</strong> removes circulating ones.",
        "<strong>IgA nephropathy</strong>: steroid-sparing option (cyclophosphamide, then azathioprine); individualize.", "Acute GN of many causes as the \"cytotoxic agent\"."]),
      moa: "<p>Cyclophosphamide is an alkylating agent that kills dividing lymphocytes; azathioprine blocks purine synthesis in lymphocytes (standard teaching).</p>",
      avoid: ul(["Pregnancy and active infection (standard teaching)."]),
      se: ul(["Bone marrow suppression and infection (standard teaching).", "Cyclophosphamide: hemorrhagic cystitis and <strong>bladder cancer</strong> risk (standard teaching that it is a bladder cancer risk factor)."]),
      pearls: ul(["Anti-GBM: plasmapheresis daily or every other day, usually 10-14 exchanges."]) +
        HY("Anti-GBM = plasmapheresis + prednisone + cyclophosphamide.")
    }, [
      Q("uses", "A 24-year-old has hemoptysis, red cell casts and linear IgG on biopsy. Besides plasmapheresis, which drugs?", ["Prednisone and cyclophosphamide (Cytoxan)", "Lisinopril (Zestril) and dapagliflozin (Farxiga)", "Ceftriaxone (Rocephin) and azithromycin", "Furosemide (Lasix) and spironolactone"], 0, "Anti-GBM disease is treated with plasmapheresis plus prednisone and cyclophosphamide."),
      Q("moa", "In anti-GBM disease, why add cyclophosphamide (Cytoxan) to plasmapheresis?", ["To stop new antibodies from forming", "To remove circulating antibodies", "To lower the blood pressure", "To treat the lung infection"], 0, "Plasmapheresis removes existing antibodies; immunosuppressants prevent new ones and control inflammation."),
      Q("se", "A 60-year-old treated with cyclophosphamide (Cytoxan) years ago now has painless gross hematuria. What should you worry about?", ["Bladder cancer", "Kidney stone", "Minimal change disease", "Prostatitis"], 0, "Cyclophosphamide exposure is a bladder cancer risk factor, so painless hematuria needs cystoscopy.")
    ]),

    Med("med-transplant-immuno", "Transplant immunosuppressants (cyclosporine (Sandimmune, Neoral), tacrolimus (Prograf), mycophenolate (CellCept))", "Prevent graft rejection; calcineurin inhibitors are dose-dependent nephrotoxins and waste magnesium", ["CKD Part III", "AKI Part II", "Glomerular Disorders", "Electrolytes"], {
      uses: ul(["<strong>Kidney transplant</strong>: success depends on preventing or halting graft rejection with cyclosporine, CellCept and similar drugs.", "Moderate/high-risk membranous nephropathy may add immunosuppression (standard teaching for the agents)."]),
      moa: "<p>Cyclosporine and tacrolimus <strong>inhibit calcineurin</strong>, blocking T-cell activation; mycophenolate blocks lymphocyte purine synthesis (standard teaching).</p>",
      avoid: ul(["Other nephrotoxins at the same time (standard teaching)."]),
      se: ul(["<strong>Cyclosporine nephrotoxicity</strong> (ATN): <strong>dose dependent</strong>, improves after stopping or reducing the dose; a biopsy may be needed to tell it from <strong>rejection</strong>.",
        "Cyclosporine and tacrolimus also cause <strong>chronic tubulointerstitial disease</strong>.", "<strong>Hypomagnesemia</strong> (cyclosporine).", "<strong>Higher malignancy risk</strong> in transplant patients; infection."]),
      pearls: ul(["Transplant contraindications: active infection, active malignancy, short life expectancy, active substance abuse."]) +
        HY("Rising creatinine on cyclosporine: toxicity (dose-dependent) or rejection; biopsy may be needed.")
    }, [
      Q("se", "A 50-year-old kidney transplant recipient on cyclosporine has a rising creatinine. Why might a biopsy be needed?", ["To tell drug toxicity from rejection", "To check for kidney stones", "To measure the cyclosporine level", "To stage his CKD"], 0, "Cyclosporine nephrotoxicity and rejection look alike, so a biopsy may be needed to separate them."),
      Q("se", "A transplant patient on cyclosporine has a magnesium of 1.1 and tremor. Why?", ["Cyclosporine causes hypomagnesemia", "Transplant kidneys can't absorb Mg", "Low Mg is a rejection sign", "Mycophenolate binds magnesium"], 0, "Cyclosporine is on the list of drugs that cause hypomagnesemia."),
      Q("se", "A 58-year-old 10 years after a kidney transplant develops several skin cancers. Why is he at higher risk?", ["Chronic immunosuppression", "Leftover uremic toxins", "The dialysis access site", "Erythropoietin therapy"], 0, "Transplant patients are immunosuppressed and have a higher risk of developing malignancy."),
      Q("moa", "How do cyclosporine and tacrolimus (Prograf) prevent rejection?", ["They inhibit calcineurin in T cells", "They block purine synthesis", "They kill dividing B cells directly", "They remove antibodies from plasma"], 0, "Calcineurin inhibitors block T-cell activation, which drives graft rejection.")
    ])
  ]);

  window.GU_MEDS_ONCOLOGY = L("meds-oncology", "GU cancer drugs", [

    Med("med-pembrolizumab", "Pembrolizumab (Keytruda) and other RCC systemic therapy (axitinib (Inlyta))", "Adjuvant immunotherapy for 1 year after nephrectomy in high-risk RCC; targeted and immunotherapy for metastatic RCC", MAL, {
      uses: ul(["<strong>Adjuvant pembrolizumab (Keytruda) for 1 year</strong> after nephrectomy when the risk of recurrence is high.",
        "<strong>Advanced/metastatic RCC</strong>: biopsy a metastatic site first, enroll in trials; systemic targeted therapy and immunotherapy (e.g. pembrolizumab with axitinib (Inlyta), standard teaching for the combo).",
        "Metastatic bladder cancer: chemotherapy and immunotherapy."]),
      moa: "<p>Pembrolizumab blocks <strong>PD-1</strong>, releasing the brakes on T cells so they attack the tumor; axitinib blocks VEGF receptors (standard teaching).</p>",
      avoid: ul(["Active autoimmune disease (standard teaching)."]),
      se: ul(["Immune-related inflammation of any organ: colitis, thyroiditis, pneumonitis, nephritis (standard teaching)."]),
      pearls: ul(["Localized RCC is surgical (radical or partial nephrectomy); drugs are adjuvant or for advanced disease."]) +
        HY("RCC after nephrectomy, high risk → Keytruda for 1 year.")
    }, [
      Q("uses", "A 61-year-old had a radical nephrectomy for RCC with a high risk of recurrence. Which adjuvant drug is given for 1 year?", ["Pembrolizumab (Keytruda)", "Leuprolide (Lupron)", "Cisplatin", "Finasteride (Proscar)"], 0, "Adjuvant pembrolizumab for 1 year is given to RCC patients at high risk of recurrence."),
      Q("uses", "A 66-year-old has RCC with new lung nodules. What comes before choosing systemic therapy?", ["Biopsy of a metastatic site", "Partial nephrectomy only", "Start ADT immediately", "Intravesical chemotherapy"], 0, "Advanced RCC needs tissue confirmation from a metastatic site before systemic therapy."),
      Q("moa", "How does pembrolizumab (Keytruda) fight cancer?", ["It blocks PD-1 so T cells attack the tumor", "It blocks testosterone production", "It cross-links tumor DNA", "It starves the tumor of folate"], 0, "Pembrolizumab is a PD-1 checkpoint inhibitor that unleashes T cells against the tumor.")
    ]),

    Med("med-adt", "Androgen deprivation therapy (leuprolide (Lupron, Eligard), orchiectomy)", "Lowers testosterone that feeds prostate cancer: with radiation for high-risk disease, primary treatment for metastatic disease", MAL, {
      uses: ul(["<strong>Localized high-risk prostate cancer</strong> (Gleason 8-10): <strong>with radiation</strong> (neoadjuvant ADT).", "<strong>Primary treatment for metastatic prostate cancer</strong>."]),
      moa: "<p><strong>Androgens feed prostate cancer</strong>, so lowering testosterone slows growth or shrinks the tumor. Done <strong>surgically (orchiectomy)</strong> or with drugs; leuprolide is a GnRH agonist that, given continuously, shuts down LH and testosterone (standard teaching).</p>",
      avoid: ul(["Low-intermediate risk localized disease: active surveillance or local therapy instead."]),
      se: ul(["Hot flashes, low libido, ED, bone loss, weight gain (standard teaching).", "Initial testosterone flare with GnRH agonists (standard teaching)."]),
      pearls: ul(["Gleason 7 or less, localized: shared decision on active surveillance, prostatectomy, brachytherapy or external beam radiation."]) +
        HY("Prostate cancer: high-risk → radiation + ADT; metastatic → ADT first.")
    }, [
      Q("uses", "A 72-year-old has prostate cancer with bone metastases. What is the primary treatment?", ["Androgen deprivation therapy", "Active surveillance", "Partial nephrectomy", "Tamsulosin (Flomax)"], 0, "ADT is the primary treatment for metastatic prostate cancer."),
      Q("uses", "A 65-year-old has localized Gleason 9 prostate cancer and chooses radiation. What is added?", ["Androgen deprivation therapy", "Intravesical chemotherapy", "Pembrolizumab (Keytruda)", "Nothing; radiation alone"], 0, "High-risk localized cancer treated with radiation gets ADT as well."),
      Q("moa", "Why does lowering testosterone treat prostate cancer?", ["Androgens feed prostate cancer growth", "Testosterone blocks chemotherapy", "Low testosterone shrinks the bladder", "Testosterone raises the PSA only"], 0, "Prostate cancer is fed by androgens, so lowering them slows or shrinks the tumor.")
    ]),

    Med("med-cisplatin", "Cisplatin and intravesical chemotherapy", "Cisplatin-based chemo for advanced testicular cancer and before cystectomy; one postoperative intravesical dose for every NMIBC", ["GU Malignancy", "AKI Part II", "Electrolytes"], {
      uses: ul(["<strong>Advanced testicular cancer</strong>: cisplatin-based combination chemotherapy is added.",
        "<strong>Muscle-invasive bladder cancer</strong>: neoadjuvant chemotherapy then radical cystectomy (gold standard).",
        "<strong>Non-muscle-invasive bladder cancer</strong>: every patient gets a <strong>single postoperative instillation of intravesical chemotherapy</strong>; risk group decides more intravesical therapy or cystectomy."]),
      moa: "<p>Cisplatin cross-links DNA so dividing cancer cells die (standard teaching). Intravesical chemo is placed in the bladder to treat the lining directly.</p>",
      avoid: ul(["Existing kidney disease (standard teaching)."]),
      se: ul(["<strong>Nephrotoxic</strong>: an anti-neoplastic exogenous cause of ATN.", "<strong>Hypomagnesemia</strong>.", "Ototoxicity, nausea, neuropathy (standard teaching)."]),
      pearls: ul(["Chemotherapy that lyses many cells causes <strong>tumor lysis syndrome</strong>: high potassium and phosphate."]) +
        HY("Cisplatin: testicular cancer; kidney injury and low Mg.")
    }, [
      Q("uses", "A 27-year-old has a nonseminoma with retroperitoneal nodes after orchiectomy. Which drug is the backbone of chemotherapy?", ["Cisplatin", "Leuprolide (Lupron)", "Pembrolizumab (Keytruda)", "Tamoxifen (Nolvadex)"], 0, "Advanced testicular cancer gets cisplatin-based combination chemotherapy."),
      Q("se", "A 30-year-old on cisplatin has a rising creatinine and a magnesium of 1.0. Why both?", ["Cisplatin injures tubules and wastes Mg", "Cisplatin causes a stone", "Cisplatin blocks vitamin D", "Cisplatin raises aldosterone"], 0, "Cisplatin is a nephrotoxic cause of ATN and is on the list of drugs causing hypomagnesemia."),
      Q("uses", "A 68-year-old just had a TURBT for non-muscle-invasive bladder cancer. What does every such patient receive?", ["One postop intravesical chemo dose", "Radical cystectomy within a week", "Androgen deprivation therapy", "Systemic immunotherapy for a year"], 0, "All NMIBC patients get a single postoperative instillation of intravesical chemotherapy.")
    ])
  ]);

  window.GU_MEDS_GUIDES = L("meds-guides", "Which drug when", [

    Guide("guide-nephrotoxins", "Drugs that hurt the kidney", "Which drug causes which kidney injury, from AKI, CKD and Glomerular Disorders", ["AKI Part II", "CKD Part IV", "Glomerular Disorders", "Electrolytes"], [
      H.S("map", "Drug → type of injury", Tbl(["Injury", "Drugs"], [
        ["<strong>Pre-renal</strong> (less flow)", "Diuretics of any type, ACE inhibitors and ARBs, NSAIDs (block prostacyclin)"],
        ["<strong>ATN</strong> (tubules)", "Aminoglycosides (5-10 days in, non-oliguric), iodinated contrast (24-96 h), cyclosporine (dose dependent), cisplatin, vancomycin; metformin is on the nephrotoxin list"],
        ["<strong>AIN</strong> (interstitium)", "Antibiotics (penicillins, cephalosporins, sulfa, fluoroquinolones, rifampin), PPIs, NSAIDs, allopurinol, phenytoin (Dilantin), diuretics, H2 blockers"],
        ["<strong>Glomerular</strong>", "NSAIDs (minimal change, membranous), captopril, gold, penicillamine (membranous); PTU, hydralazine, allopurinol, minocycline (hypersensitivity vasculitis)"],
        ["<strong>Chronic tubulointerstitial</strong>", "Analgesics in large amounts for years, lithium, cyclosporine, tacrolimus"],
        ["<strong>Skin and organ fibrosis (NSF)</strong>", "Gadolinium contrast with a low GFR"]
      ])),
      H.S("contrast", "Preventing contrast injury", HY("Lower contrast doses in high-risk patients; 0.45% saline 4-12 h before and 8-12 h after (care in heart failure); stop nephrotoxins 24-48 h before and after; N-acetylcysteine (Mucomyst) has inconsistent benefit.") +
        "<p>Risk factors: CKD stage 3+, diabetes, age over 65, volume depletion, large or repeated contrast doses. There is no effective treatment once it happens.</p>"),
      H.S("mg", "Drugs that lower magnesium", "<p>PPIs (omeprazole over a year), loop and thiazide diuretics, aminoglycosides, amphotericin B, cisplatin, cyclosporine.</p>")
    ], [
      Q("map", "A 72-year-old on day 7 of gentamicin has a slowly rising creatinine with normal urine output. What is the lesion?", ["Acute tubular necrosis", "Acute interstitial nephritis", "Pre-renal azotemia", "Post-renal obstruction"], 0, "Aminoglycosides cause a mild, non-oliguric ATN about 5-10 days into therapy."),
      Q("contrast", "A 68-year-old with diabetes and CKD 3b needs a contrast CT. What helps prevent kidney injury?", ["0.45% saline before and after", "A dose of furosemide (Lasix)", "Start metformin the day before", "High-dose ibuprofen (Motrin)"], 0, "Hydration with 0.45% saline before and after and stopping nephrotoxins are the prevention steps."),
      Q("map", "A patient with a GFR of 20 needs an MRI. Why avoid gadolinium?", ["It can cause nephrogenic systemic fibrosis", "It causes immediate ATN", "It triggers acute interstitial nephritis", "It causes a uric acid stone"], 0, "Gadolinium in low GFR causes nephrogenic systemic fibrosis, which has no known treatment."),
      Q("map", "Which drug class is a cause of pre-renal injury, AIN and glomerular disease?", ["NSAIDs", "Aminoglycosides", "Iodinated contrast", "Calcineurin inhibitors"], 0, "NSAIDs cause pre-renal AKI, AIN, minimal change disease and membranous nephropathy."),
      Q("mg", "A 70-year-old has taken omeprazole (Prilosec) for 3 years and now has a magnesium of 1.0. Why?", ["Long-term PPIs cause hypomagnesemia", "Omeprazole is a loop diuretic", "PPIs increase Mg intake", "His kidneys hold magnesium"], 0, "Chronic PPI use over a year is a listed cause of hypomagnesemia.")
    ]),

    Guide("guide-uti-which", "UTI: which antibiotic when", "First line, second line, pyelonephritis, pregnancy and prevention, from GU Infections", ["GU Infections"], [
      H.S("which", "Situation → drug", Tbl(["Situation", "Choice"], [
        ["Simple cystitis, first line", "<strong>Nitrofurantoin (Macrobid)</strong> if CrCl ≥ 60; <strong>TMP-SMX (Bactrim DS)</strong> if resistance &lt; 20% and not used in 3 months; <strong>fosfomycin (Monurol)</strong> single dose (MDR risk)"],
        ["Cystitis, second line", "Oral beta-lactams: amoxicillin-clavulanate (Augmentin), cephalexin (Keflex), cefadroxil (Duricef)"],
        ["Cystitis, third line", "Fluoroquinolones: ciprofloxacin (Cipro), levofloxacin (Levaquin)"],
        ["Outpatient pyelonephritis", "Fluoroquinolone (not nitrofurantoin or fosfomycin: no kidney levels)"],
        ["Admitted pyelo / urosepsis", "IV ceftriaxone (Rocephin)-type cephalosporin, fluoroquinolone or aminoglycoside; culture first, then narrow"],
        ["Pregnancy", "Nitrofurantoin, cephalexin, amoxicillin; no fluoroquinolones; TMP-SMX not in the first trimester; pyelo = IV 3rd-gen cephalosporin"],
        ["Prevention", "Methenamine (Hiprex), vaginal estrogen after menopause, low-dose or postcoital prophylaxis"],
        ["Symptom relief", "Phenazopyridine (Pyridium) for 2 days"]
      ]))
    ], [
      Q("which", "A 25-year-old with simple cystitis has a CrCl over 90 and no drug allergies; local Bactrim resistance is 30%. Best choice?", ["Nitrofurantoin (Macrobid)", "TMP-SMX (Bactrim DS)", "Ciprofloxacin (Cipro)", "IV ceftriaxone (Rocephin)"], 0, "With resistance over 20%, TMP-SMX is out, and nitrofurantoin is first line with good kidney function."),
      Q("which", "A 30-year-old has fever, flank pain and pyuria and can take pills. Why not nitrofurantoin?", ["It doesn't reach kidney tissue", "It is unsafe in young women", "It causes tendon rupture", "It raises the potassium"], 0, "Nitrofurantoin concentrates only in the bladder, so it can't treat pyelonephritis."),
      Q("which", "A 28-year-old at 10 weeks of pregnancy has asymptomatic bacteriuria. Which drug is a preferred choice?", ["Cephalexin (Keflex)", "Ciprofloxacin (Cipro)", "TMP-SMX (Bactrim DS)", "Levofloxacin (Levaquin)"], 0, "Cephalexin, amoxicillin and nitrofurantoin are preferred in pregnancy; TMP-SMX is avoided in the first trimester.")
    ])
  ]);
}());
