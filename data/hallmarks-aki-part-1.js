/* Hallmarks: AKI Part I (Gulczinski), renal physiology. Source: source-material/text/aki-part-1.md.
   Physiology lecture, so the "conditions" are the states and drugs the deck ties to each kidney job.
   No doses or statistics. Only APPEND hallmarks; never rename an id. */
(function () {
  "use strict";
  var C = window.Hallmarks.C;
  window.Hallmarks.lecture("aki-part-1", "AKI (Part I): renal physiology", [

    C("hm-ak1-afferent", "Afferent arteriole constriction", "Less blood enters the glomerulus, so GFR falls.",
      "Shock or NSAIDs → afferent squeezed → glomerular pressure ↓ → GFR ↓.", [
        ["cause", "Strong sympathetic tone in shock", "Sympathetic nerves constrict the arterioles."],
        ["cause", "NSAIDs removing the prostaglandins that hold it open", "Prostaglandins protect against vasoconstriction (standard teaching)."],
        ["labs", "Glomerular pressure ↓ then GFR ↓", "Less inflow means less filtration pressure."]
      ], { g: "flow" }),

    C("hm-ak1-efferent", "Efferent arteriole constriction", "Blood backs up in the glomerulus, so GFR rises.",
      "Angiotensin II squeezes the efferent to protect GFR; ACEi/ARB take that away.", [
        ["cause", "Angiotensin II", "It constricts the efferent arteriole to hold GFR up when perfusion is low."],
        ["labs", "Glomerular pressure ↑ then GFR ↑", "Outflow resistance raises the pressure upstream."],
        ["danger", "ACEi/ARB can drop GFR when perfusion is low", "They remove the efferent squeeze (standard teaching)."]
      ], { g: "flow" }),

    C("hm-ak1-autoreg-fail", "Loss of autoregulation (shock)", "MAP falls below the range the kidney can buffer.",
      "MAP below ~60 → perfusion and GFR fall steeply → set-up for pre-renal AKI.", [
        ["cutoff", "Flat renal flow between a MAP of about 60 and 160", "Local hormones hold flow constant in that range."],
        ["labs", "Below the range, perfusion pressure and GFR fall steeply", "Autoregulation can no longer compensate."],
        ["buzz", "The set-up for pre-renal AKI", "Part II builds on this."]
      ], { g: "flow" }),

    C("hm-ak1-raas", "RAAS activation", "The JG complex senses low flow and releases renin.",
      "Low GFR or low urine Na at the macula densa → renin → angiotensin II + aldosterone → BP ↑.", [
        ["cause", "JG complex senses low afferent stretch or low distal Na (macula densa senses Cl⁻)", "Both mean the kidney is under-perfused."],
        ["labs", "Renin → angiotensin II → vasoconstriction", "Angiotensin II raises pressure quickly."],
        ["labs", "Aldosterone → Na and water reabsorbed", "Retained volume raises BP durably."]
      ], { g: "flow" }),

    C("hm-ak1-prostaglandin", "Prostaglandin-dependent kidney", "Prostaglandins protect renal flow against vasoconstriction.",
      "Volume-depleted or HF patient + NSAID → flow and GFR crash → AKI.", [
        ["buzz", "Not major in normal flow, but protective under SNS or angiotensin II", "They dilate the afferent when constrictors are high."],
        ["who", "Volume depletion or heart failure", "These kidneys already rely on prostaglandins (standard teaching)."],
        ["danger", "NSAIDs block them → renal blood flow and GFR ↓ → AKI", "Removing the protection unmasks the vasoconstriction."]
      ], { g: "flow", x: ["hm-ak1-afferent"] }),

    C("hm-ak1-glycosuria", "Glycosuria in uncontrolled diabetes", "Filtered glucose exceeds the transport maximum.",
      "Serum glucose above ~160 → glucose spills into urine → osmotic diuresis.", [
        ["buzz", "Renal threshold: the plasma level at which glucose appears in urine", "The tubule's carriers are full, so the dam overflows."],
        ["cause", "Filtered glucose exceeds the transport maximum (Tm)", "Tm is set by the number of carrier proteins."],
        ["sx", "Osmotic diuresis", "Glucose drags water into the urine."],
        ["labs", "Supra-normal GFR (hyperfiltration)", "Less Na reaches the distal tubule, so the kidney raises GFR."]
      ], { g: "tubule" }),

    C("hm-ak1-loop", "Loop diuretics", "Block Na-K-2Cl in the thick ascending limb.",
      "Most powerful diuretic: furosemide (Lasix), torsemide (Demadex), bumetanide (Bumex).", [
        ["test", "Site: thick ascending limb (Na-K-2Cl)", "That segment reabsorbs heavy Na, K and Cl."],
        ["buzz", "The most powerful diuretics", "The thick ascending limb handles a large share of the salt load."],
        ["labs", "Thick ascending limb is the diluting segment", "It is impermeable to water, so blocking it stops free-water excretion."]
      ], { g: "tubule" }),

    C("hm-ak1-thiazide", "Thiazide diuretics", "Block NaCl in the early distal tubule.",
      "Diuretic acting on the early distal tubule = thiazide.", [
        ["test", "Site: early distal tubule (NaCl cotransporter)", "That segment reabsorbs about 5% of filtered Na."],
        ["labs", "Same segment reabsorbs Ca²⁺ under PTH", "The early distal tubule is where PTH acts on calcium."],
        ["buzz", "Weaker than loops", "Less sodium is left to block this far down the nephron."]
      ], { g: "tubule" }),

    C("hm-ak1-aldo-antag", "Aldosterone antagonists", "Block aldosterone in the late distal tubule and collecting duct.",
      "Spironolactone: less Na reabsorbed, less K secreted, so K can rise.", [
        ["test", "Site: late distal tubule and collecting duct principal cells", "That is where aldosterone acts."],
        ["tx", "Spironolactone is the classic", "It is the standard example (standard teaching)."],
        ["danger", "Potassium can rise", "Blocking aldosterone stops K⁺ secretion."]
      ], { g: "tubule" }),

    C("hm-ak1-proximal", "Proximal tubule", "The workhorse: about 65% of all reabsorption.",
      "Glucose, amino acids and most Na/HCO₃ come back here; drugs like penicillin are secreted here.", [
        ["labs", "Reabsorbs almost all glucose, amino acids and water-soluble vitamins", "Valuable solutes are reclaimed first."],
        ["test", "Secretes protein-bound drugs (penicillin, aspirin, morphine) and urate", "Protein-bound compounds aren't filtered, so they must be secreted."],
        ["buzz", "Na and water leave in equal proportion", "Water follows solute here."]
      ], { g: "tubule" }),

    C("hm-ak1-adh", "ADH (vasopressin) effect", "Inserts aquaporin-2 so the collecting duct reabsorbs water.",
      "High serum osm or low effective volume → ADH → small volume of concentrated urine.", [
        ["cause", "High serum osmolality or low effective circulating volume", "Brain osmoreceptors and volume sensors trigger release."],
        ["test", "Aquaporin-2 channels in the collecting duct", "They let free water be reabsorbed."],
        ["ua", "Small volume of concentrated urine", "Water is pulled back into the blood."]
      ], { g: "hormone" }),

    C("hm-ak1-no-adh", "Absent ADH", "Collecting duct stays water-tight.",
      "No ADH → large volume of dilute urine → polyuria and nocturia.", [
        ["ua", "Large volume of dilute urine", "Water can't be reabsorbed in the collecting duct."],
        ["sx", "Polyuria and nocturia", "Low ADH is one cause (H&P lecture)."],
        ["labs", "Serum osmolality rises", "Free water is lost (standard teaching)."]
      ], { g: "hormone", x: ["hm-ak1-adh"] }),

    C("hm-ak1-aldo", "Aldosterone effect", "Na⁺ in, K⁺ out at the end of the nephron.",
      "Aldosterone present → nearly Na-free urine and K secreted.", [
        ["ua", "Urine nearly sodium-free", "Almost all distal Na⁺ is reabsorbed."],
        ["labs", "K⁺ secreted into urine", "Na⁺ uptake drives K⁺ out."],
        ["danger", "Without it, K⁺ can rise", "Less K⁺ is secreted (standard teaching)."]
      ], { g: "hormone" }),

    C("hm-ak1-epo", "Low erythropoietin", "The failing kidney can't make EPO.",
      "CKD + normocytic anemia = low EPO: recombinant EPO.", [
        ["cause", "Tissue hypoxia normally triggers EPO (anemia, altitude, smoking, heart or lung disease)", "Low oxygen tells the kidney to boost RBC production."],
        ["labs", "Anemia of CKD", "Without EPO the marrow makes fewer RBCs."],
        ["tx", "Recombinant EPO", "It replaces the missing hormone."]
      ], { g: "endo" }),

    C("hm-ak1-vitd", "Failed vitamin D activation", "The kidney makes 1,25-dihydroxy vitamin D.",
      "ESRD + low calcium and weak bones = can't activate vitamin D: give calcitriol.", [
        ["test", "Skin/diet → liver 25-hydroxy → kidney 1,25-dihydroxy", "The kidney does the final activation."],
        ["labs", "Less GI calcium absorption", "Active vitamin D drives gut calcium uptake."],
        ["tx", "Calcitriol in ESRD", "It is already active, so the kidney isn't needed."]
      ], { g: "endo" }),

    C("hm-ak1-uremic-ammonia", "Nitrogen retention (BUN)", "Urea not excreted builds up.",
      "Kidney fails → BUN rises → encephalopathy, worse with prolonged acidosis.", [
        ["cause", "Protein → ammonia → liver makes urea → kidney excretes BUN", "Urea is the safer form of nitrogen waste."],
        ["danger", "Encephalopathy", "Retained nitrogen waste affects the brain."],
        ["labs", "Metabolic acidosis over 24-48 h speeds ammonia production", "Acidosis worsens the encephalopathy."]
      ], { g: "waste" }),

    C("hm-ak1-uric", "Excess uric acid", "Purine waste the proximal tubule handles.",
      "High cell turnover (malignancy, chemo) → uric acid ↑ → gout in blood, stones in urine.", [
        ["cause", "High cell turnover: malignancy, chemotherapy", "Dying cells release purines."],
        ["sx", "In blood: gout", "Urate crystals deposit in joints."],
        ["ua", "In urine: kidney stones", "Urate precipitates in the urinary tract."]
      ], { g: "waste" }),

    C("hm-ak1-acid", "Acid excretion", "Only the kidney can remove H⁺ from the body.",
      "Kidney failure → H⁺ builds up → metabolic acidosis, slow to correct.", [
        ["buzz", "Only the kidney truly removes H⁺", "Blood buffers and lungs only hold it temporarily."],
        ["test", "Urine buffers: bicarbonate, phosphate, ammonia", "They carry H⁺ out in urine."],
        ["timing", "HCO₃⁻ regenerated at a fixed daily rate, slow to change", "The kidney can't quickly ramp up."]
      ], { g: "waste" }),

    C("hm-ak1-creat-low", "Misleadingly low creatinine", "Creatinine depends on muscle mass and diet.",
      "Frail 89-year-old with a 'normal' creatinine may still have a low CrCl.", [
        ["who", "Frail elderly, vegetarians, malnourished or amputees", "Little muscle makes little creatinine."],
        ["test", "CrCl (Cockcroft-Gault) can be low with an OK eGFR", "Sally: eGFR 78, CrCl 48; drugs labeled by CrCl must use it."],
        ["buzz", "Lose half the nephrons ≠ half the GFR", "Remaining nephrons hyperfilter, so creatinine can look nearly normal."]
      ], { g: "measure" }),

    C("hm-ak1-creat-unreliable", "Creatinine out of steady state", "When creatinine can't be trusted.",
      "Rapidly changing function or dialysis = creatinine misleads.", [
        ["timing", "Rapid change in function", "Creatinine hasn't had time to accumulate or clear."],
        ["cause", "On dialysis", "Dialysis removes creatinine."],
        ["labs", "At steady state a rise almost always means GFR fell", "That is when creatinine tells the truth."],
        ["test", "CrCl overestimates true GFR", "The tubule secretes some creatinine, so CrCl is the upper limit of GFR."]
      ], { g: "measure", x: ["hm-ak1-creat-low"] })
  ], {});
}());
