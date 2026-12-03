/* Hallmarks: GU Anatomy & Physiology (Palmer). Source: source-material/text/gu-anatomy-physiology.md.
   The deck's disease section (glomerular disease, pyelonephritis, stones) plus the clinical states its anatomy explains.
   Only APPEND hallmarks; never rename an id. */
(function () {
  "use strict";
  var C = window.Hallmarks.C;
  window.Hallmarks.lecture("gu-anatomy-physiology", "GU Anatomy & Physiology", [

    C("hm-ap-glom", "Glomerular disease", "The filter stops being selective.",
      "Blood or protein in the urine from a broken filter = glomerular disease.", [
        ["ua", "Blood and/or protein leak into the urine", "The barrier lets out what it should hold back."],
        ["cause", "Immunologic: anti-GBM antibodies or immune complexes lodged in the GBM", "Immune attack damages the barrier."],
        ["cause", "Non-immunologic: diabetes, hypertension, drugs or chemicals", "Metabolic, hemodynamic and toxic injury."],
        ["test", "The basement membrane sets permeability and keeps proteins out", "It is the layer that fails."]
      ], { g: "glom" }),

    C("hm-ap-nephritic", "Nephritic syndrome", "Inflammation of the glomerulus.",
      "Hematuria with RBC casts = nephritic (inflammation).", [
        ["ua", "RBCs and RBC casts in the urine", "Inflamed capillaries bleed into the tubule (standard teaching)."],
        ["cause", "Inflammation of the glomerulus", "Immune injury inflames the tuft."],
        ["buzz", "Details in the Glomerular Disorders lecture", "This lecture introduces the two patterns."]
      ], { g: "glom", x: ["hm-ap-glom"] }),

    C("hm-ap-nephrotic", "Nephrotic syndrome", "Podocyte and basement membrane damage.",
      "Heavy protein loss without much blood = nephrotic.", [
        ["ua", "Heavy proteinuria", "Damaged podocytes and BM let albumin through (standard teaching)."],
        ["cause", "Podocyte or basement membrane damage", "These layers hold back protein."],
        ["test", "Podocyte foot processes form the filtration slits", "Effacing them opens the barrier to protein."]
      ], { g: "glom", x: ["hm-ap-glom"] }),

    C("hm-ap-alport", "Alport syndrome", "Hereditary glomerular disease.",
      "Glomerular disease that runs in the family = Alport.", [
        ["cause", "Hereditary", "It is the deck's hereditary cause of glomerular disease."],
        ["test", "Type IV collagen in the basement membrane is abnormal (standard teaching)", "The BM collagen mesh is defective."],
        ["sx", "Hearing loss and eye problems (standard teaching)", "The same collagen is in the ear and eye."]
      ], { g: "glom" }),

    C("hm-ap-pyelo-ascend", "Ascending pyelonephritis", "Infection climbs from the bladder to the kidney.",
      "Reflux or flaccid bladder + E. coli climbing up = ascending pyelonephritis.", [
        ["cause", "Incompetent vesicoureteral valve", "It is the most common cause of ascending kidney infection."],
        ["cause", "Flaccid bladder from spinal cord injury or diabetic neuropathy", "Stagnant urine lets bacteria grow."],
        ["cause", "Gram-negatives: E. coli, Proteus, Klebsiella, Enterobacter, Pseudomonas", "Gut flora ascend the urethra."],
        ["buzz", "The most common route", "Most kidney infections come from below."]
      ], { g: "pyelo" }),

    C("hm-ap-pyelo-hemat", "Hematogenous pyelonephritis", "Infection seeded through the blood.",
      "Immunocompromised patient with septicemia or endocarditis + kidney infection = hematogenous spread.", [
        ["cause", "Septicemia or infective endocarditis", "Bacteria reach the kidney through its large blood flow."],
        ["who", "Usually immunocompromised", "Healthy kidneys usually clear blood-borne bacteria."],
        ["buzz", "The less common route", "Ascending infection is more common."]
      ], { g: "pyelo", x: ["hm-ap-pyelo-ascend"] }),

    C("hm-ap-vur", "Vesicoureteral reflux", "Urine flows back up the ureter.",
      "Failed one-way flap valve at the bladder → reflux → kidney infection.", [
        ["cause", "Ureter normally tunnels obliquely into the bladder wall", "Filling pressure squeezes the tunnel shut like a flap valve."],
        ["danger", "Leads to ascending pyelonephritis", "Infected bladder urine reaches the kidney."],
        ["test", "Ureter enters the inferior posterolateral bladder wall", "That oblique path is the valve."]
      ], { g: "pyelo" }),

    C("hm-ap-flaccid", "Flaccid (neurogenic) bladder", "Loss of the parasympathetic emptying signal.",
      "Spinal cord injury or diabetic neuropathy + bladder won't contract = flaccid bladder, infection risk.", [
        ["cause", "Lost sacral parasympathetic input", "Parasympathetic = pee: it contracts the detrusor."],
        ["who", "Spinal cord injury or diabetic neuropathy", "Both cut the sacral pathway."],
        ["danger", "A set-up for ascending infection", "Retained urine lets bacteria grow."]
      ], { g: "bladder" }),

    C("hm-ap-stones", "Nephrolithiasis", "Kidney stones.",
      "Concentrated urine + nidus + low inhibitors = stone; calcium oxalate is most common.", [
        ["cause", "A nidus, high concentration, parts that complex, too few inhibitors", "These are the recipe for a stone."],
        ["test", "Calcium oxalate is the most common type", "Calcium stones are most stones."],
        ["danger", "Lodge at the UPJ, the pelvic brim and the bladder entry", "These are the ureter's three narrow spots (standard teaching)."],
        ["who", "High stone parts, anatomic change, metabolic disease, diet, UTIs", "These are the deck's risk factors."]
      ], { g: "uri" }),

    C("hm-ap-female-uti", "Women's UTI risk", "Why women get more UTIs.",
      "Short (~4 cm) straight female urethra = more UTIs.", [
        ["test", "Female urethra about 4 cm, urine only", "A short path lets bacteria reach the bladder (standard teaching)."],
        ["test", "Opens in the vestibule in front of the vagina", "The opening sits near vaginal and perineal flora."],
        ["buzz", "Male urethra is long, with 4 segments", "Length protects men."]
      ], { g: "uri" }),

    C("hm-ap-shock-kidney", "Kidney in shock", "Sympathetic tone shuts down renal flow.",
      "Shock → afferent constricts → GFR and urine output crash = root of pre-renal AKI.", [
        ["cause", "Strong sympathetic tone constricts the afferent arteriole", "Both arterioles have sympathetic nerves."],
        ["sx", "Urine output falls dramatically", "The body protects brain and heart at the kidney's expense."],
        ["danger", "The root of pre-renal AKI", "Prolonged low flow injures the kidney (AKI lecture)."]
      ], { g: "func" }),

    C("hm-ap-kidney-fail", "Loss of kidney function", "Each of the kidney's seven jobs fails.",
      "Failing kidney = high K, acidosis, high BUN/Cr, bone disease and anemia.", [
        ["labs", "High K⁺ and acidosis", "The kidney can't balance electrolytes and pH (standard teaching)."],
        ["labs", "BUN and creatinine rise; drug doses must change", "Wastes and drugs aren't eliminated."],
        ["sx", "Bone disease from low active vitamin D and retained phosphate", "The kidney activates vitamin D."],
        ["labs", "Anemia from low erythropoietin", "The kidney makes EPO."]
      ], { g: "func" }),

    C("hm-ap-patent-pv", "Patent processus vaginalis", "The processus vaginalis fails to close.",
      "Open processus vaginalis → indirect hernia or hydrocele.", [
        ["cause", "Normally closes before birth to become the tunica vaginalis", "It surrounds the testis after closure."],
        ["danger", "Hernia or hydrocele if it stays open", "Bowel or fluid can follow the open channel (standard teaching)."],
        ["test", "The inguinal canal is a weak spot", "About 4 cm, oblique, above the medial inguinal ligament."]
      ], { g: "func" })
  ], {});
}());
