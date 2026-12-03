/* Hallmarks: CKD Part III (Gulczinski): CKD, dialysis, access, transplant. Source: source-material/text/ckd-part-3.md.
   No doses or statistics (CKD epidemiology is an LO, but quiz items here stay on recognition).
   Only APPEND hallmarks; never rename an id. */
(function () {
  "use strict";
  var C = window.Hallmarks.C;
  window.Hallmarks.lecture("ckd-part-3", "CKD (Part III)", [

    C("hm-ckd3-ckd", "Chronic kidney disease", "Kidney damage or low GFR for more than 3 months.",
      "Diabetic or hypertensive adult + low eGFR or albuminuria for > 3 months = CKD: stage it G + A.", [
        ["cutoff", "Damage or low GFR lasting more than 3 months", "Duration is what separates CKD from AKI."],
        ["cause", "Diabetes and hypertension in adults", "They are the two leading causes."],
        ["who", "In children: polycystic kidney disease and glomerulonephritis", "Pediatric CKD has different causes."],
        ["sx", "Silent for years; symptoms appear around G3b-G4", "Surviving nephrons compensate until late."],
        ["test", "Biopsy only when the cause is unclear", "Usually the cause is assumed from the history."]
      ], { g: "ckd" }),

    C("hm-ckd3-staging", "CKD staging (G and A)", "eGFR stage plus albuminuria stage.",
      "eGFR 55 + ACR 20 = G3aA1; risk climbs moving down OR right on the grid.", [
        ["cutoff", "G3a 45-59, G3b 30-44, G4 15-29, G5 under 15 or on dialysis", "Only G3 or higher is clinically significant."],
        ["cutoff", "A1 < 30, A2 30-300, A3 > 300 mg/g", "Staged by spot urine albumin:creatinine ratio."],
        ["buzz", "Albuminuria is the strongest predictor of progression", "Proteinuria tracks glomerular damage."],
        ["danger", "CKD is an independent cardiovascular risk factor", "Most CKD patients die of heart disease."]
      ], { g: "ckd", x: ["hm-ckd3-ckd"] }),

    C("hm-ckd3-hyperfiltration", "Hyperfiltration (why CKD progresses)", "Surviving nephrons overwork and scar.",
      "Lost nephrons → survivors hyperfilter → high glomerular pressure → sclerosis → more loss.", [
        ["cause", "Surviving nephrons filter harder", "They try to do the work of the lost ones."],
        ["labs", "Glomerular capillary pressure rises", "Higher pressure damages the capillary tufts."],
        ["buzz", "A vicious cycle: sclerosis kills more nephrons", "That is why established CKD almost always progresses."],
        ["tx", "ACEi/ARB dilate the efferent arteriole", "That lowers glomerular pressure and albumin leak (standard teaching)."]
      ], { g: "ckd" }),

    C("hm-ckd3-late", "Late CKD failure of function", "What the kidney can no longer keep up with.",
      "Late CKD + low HCO₃ + high K + edema + low Na = the kidney can't excrete.", [
        ["labs", "Metabolic acidosis", "Too little HCO₃⁻ made and too little acid excreted."],
        ["labs", "Hyperkalemia", "Not enough K⁺ is excreted."],
        ["exam", "Volume overload and edema", "Not enough Na and water are excreted."],
        ["labs", "Dilutional hyponatremia", "Sodium isn't lost; retained water dilutes it."],
        ["exam", "Uremic pericarditis with a friction rub", "A reason for urgent dialysis."]
      ], { g: "ckd" }),

    C("hm-ckd3-slow", "Slowing CKD progression", "The goals and targets that slow CKD.",
      "CKD + albuminuria: ACEi/ARB and SGLT-2, BP ≤ 130/80, A1c 7%, low Na/K/PO₄.", [
        ["tx", "A1 + HTN → ACEi or ARB; A1 + DM → SGLT-2 inhibitor", "The drug follows the cause of the albuminuria."],
        ["tx", "A2 or A3 → both ACEi/ARB and SGLT-2, regardless of cause", "Heavier albuminuria needs both protections."],
        ["cutoff", "BP ≤ 130/80 and A1c 7%", "These are the deck's targets."],
        ["avoid", "Look for reversible causes of a sudden drop: hypotension, obstruction, infection, nephrotoxins", "Rule these out before calling it progression."],
        ["timing", "Nephrology near GFR 40 (G3b); transplant referral under 30", "Early referral allows planning."]
      ], { g: "ckd" }),

    C("hm-ckd3-rrt", "Need for renal replacement therapy", "When to start dialysis or transplant.",
      "GFR 10-15, or acidosis, overload, K, encephalopathy or pericarditis that won't respond = start RRT.", [
        ["cutoff", "GFR 10-15, or higher with ESRD manifestations", "Often a shared decision."],
        ["labs", "Acidosis with pH under 7.1", "Severe acidosis that medicine can't correct."],
        ["labs", "K⁺ over 5.5 despite medical therapy", "Refractory hyperkalemia can kill."],
        ["sx", "Encephalopathy, uremic pericarditis or intractable GI symptoms", "These are uremic manifestations."],
        ["danger", "Most common sudden death in ESRD: hyperkalemia", "Often after a missed dialysis or diet lapse."]
      ], { g: "rrt" }),

    C("hm-ckd3-catheter", "Dialysis catheter", "A central venous catheter for hemodialysis.",
      "Needs HD today = catheter; main problem is infection.", [
        ["timing", "Placed within hours", "It is the only access usable right away."],
        ["danger", "Main complication: infection", "A line into a central vein lets skin bugs in."],
        ["test", "Tunneled IJ has a Dacron cuff that blocks skin bacteria", "But it is still short-term."],
        ["avoid", "Tunneled femoral is the last resort", "It can fall out and bleed."]
      ], { g: "access" }),

    C("hm-ckd3-graft", "AV graft", "Synthetic tube connecting an artery to a vein.",
      "PTFE tube, usable in weeks, but clots and gets infected more than a fistula.", [
        ["test", "Synthetic PTFE tube from artery to vein", "Blood skips the capillaries."],
        ["timing", "Usable within weeks", "Faster than a fistula, slower than a catheter."],
        ["danger", "More thrombosis, infection, steal and aneurysm than a fistula", "Synthetic material fails more often."],
        ["buzz", "Steal = distal ischemia from diverted flow", "Blood is shunted away from the hand."]
      ], { g: "access" }),

    C("hm-ckd3-fistula", "AV fistula", "A native vein sewn to an artery: the best HD access.",
      "Plan in G4: protect the arm, map veins, build the fistula distal first; needs ~100 days to mature.", [
        ["buzz", "Best access: lowest infection, cost and morbidity", "Native tissue lasts and resists infection."],
        ["timing", "Must mature about 100 days", "The vein needs time to thicken under arterial flow."],
        ["danger", "High primary failure", "Some never mature enough to use."],
        ["avoid", "No draws, IVs, PICCs or BPs in the planned arm", "Protecting the veins keeps the fistula possible."],
        ["test", "Go as distal as possible first", "Later accesses can move proximal, never distal."]
      ], { g: "access" }),

    C("hm-ckd3-hd", "Hemodialysis", "Blood is cleaned through an external dialyzer.",
      "3×/week, 4 h in-center + leg cramps and hypotension after = hemodialysis.", [
        ["test", "Diffusion with countercurrent dialysate, plus convection", "Opposite flow keeps the gradient along the whole filter."],
        ["timing", "In-center 3×/week for 4-5 hours", "It does 48-72 h of kidney work in about 4 h."],
        ["sx", "Leg cramps, hypotension and feeling 'wiped out' after", "Big fluid and electrolyte shifts."],
        ["cutoff", "Weight gained between sessions = fluid to remove (1 kg = 1 L)", "Patients weigh in to set fluid removal."],
        ["danger", "Shortest survival of the RRT options", "Transplant does much better."]
      ], { g: "rrt" }),

    C("hm-ckd3-pd", "Peritoneal dialysis", "The peritoneum is the filter; done at home.",
      "Frail or working patient at home + fill-dwell-drain with glucose dialysate = PD.", [
        ["test", "Fill, dwell, drain; glucose pulls water", "Higher glucose means more water removed."],
        ["buzz", "Keeps residual kidney function longer; gentle", "Best for frail patients or those needing little dialysis."],
        ["danger", "Glucose slowly wears out the membrane", "Eventually it stops working."],
        ["labs", "Large albumin loss", "Watch nutrition."],
        ["exam", "Hernias: umbilical, inguinal, catheter site", "Raised abdominal pressure from the dialysate."]
      ], { g: "rrt" }),

    C("hm-ckd3-pd-peritonitis", "PD peritonitis", "Infection of the peritoneum in a PD patient.",
      "PD patient + fever ± belly pain + cloudy effluent WBC > 100 = PD peritonitis.", [
        ["sx", "Fever ± abdominal pain", "The nurse samples the effluent."],
        ["cutoff", "Effluent WBC > 100/µL with > 50% neutrophils, or positive culture", "That is the diagnostic threshold."],
        ["tx", "Broad-spectrum antibiotics including Pseudomonas, then intraperitoneal antibiotics", "Plus an antifungal to prevent fungal peritonitis."],
        ["danger", "Most common reason to switch to hemodialysis", "Repeated infections damage the membrane."],
        ["avoid", "Mupirocin (Bactroban) at the exit site and good technique", "These prevent contamination."]
      ], { g: "rrt", x: ["hm-ckd3-pd"] }),

    C("hm-ckd3-transplant", "Kidney transplant", "The best renal replacement therapy.",
      "Best survival and cheapest long-term, but lifelong immunosuppression and kidneys last 5-20 years.", [
        ["buzz", "Best outcome of all RRT options", "Closest to having your own kidney."],
        ["timing", "Refer at GFR under 30; wait time starts under 20 or on dialysis", "These are the deck's thresholds."],
        ["avoid", "Active infection, active malignancy, short life expectancy, active substance abuse", "These are contraindications."],
        ["test", "New kidney in the lower pelvis on the iliac vessels", "Native kidneys usually stay; easy to biopsy."],
        ["danger", "Lifelong immunosuppression → infection and malignancy", "Cyclosporine and mycophenolate (CellCept) prevent rejection."]
      ], { g: "rrt" }),

    C("hm-ckd3-no-dialysis", "Choosing no dialysis", "A patient who needs RRT opts out.",
      "Capable patient declines dialysis = respect it: comfort care and hospice.", [
        ["test", "Can the patient appreciate the consequences?", "Capacity decides whether to respect the choice."],
        ["tx", "Comfort care: stop some meds and labs; hydration is fine", "The goal becomes comfort."],
        ["timing", "Death comes within days", "Hospice supports the patient and family."]
      ], { g: "rrt" })
  ], {});
}());
