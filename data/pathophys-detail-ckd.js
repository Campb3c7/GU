(function(P){
  const lesson=P.atlas("ckd",[
    [["diabetic-kidney-disease",2,"Diabetes","Barrier leak and albuminuria"],["hypertensive-nephrosclerosis",1,"Hypertension","Narrowed small arteries"]],
    [["anemia-of-ckd",1,"Marrow","Less EPO"],["ckd-bone-and-mineral-disease",2,"Parathyroids","More PTH"]]
  ]);
  lesson("chronic-kidney-disease","Nephron reserve · months to years",[
    ["Reserve","Kidney damage can be silent","Each loop represents many nephrons. CKD requires abnormal kidney structure or function for at least three months. G1 and G2 require evidence of damage despite eGFR of 60 or more."],
    ["Adaptation","The remaining filters take on extra work","When some nephrons scar, others enlarge and hyperfilter. This can preserve overall filtration temporarily while raising pressure within surviving glomeruli."],
    ["Progression","More tissue is replaced by scar","G3a corresponds to eGFR 45–59, G3b to 30–44 and G4 to 15–29 mL/min/1.73 m². Albuminuria independently predicts risk. The loop count is schematic."],
    ["Failure","Little reserve remains","In G5, eGFR is below 15. Acid, potassium, waste and fluid can accumulate. The pace of decline varies and many patients never reach kidney failure."]],
    "Control blood pressure and diabetes, reduce albuminuria and avoid nephrotoxins. Discuss transplant or dialysis planning early. Symptoms and complications guide dialysis initiation.",
    "Can an eGFR of 82 still fit CKD?","Yes. Persistent albuminuria or another marker of kidney damage for at least three months qualifies.");
  lesson("diabetic-kidney-disease","Glomerulus · pressure and protein",[
    ["Baseline","The barrier keeps albumin in blood","The red arteriole feeds the capillary tuft. Filtrate enters the pale tubule to the right. Normally very little albumin appears in urine."],
    ["High flow","Glucose handling changes the pressure signal","More proximal sodium-glucose uptake sends less salt to the macula densa. The afferent arteriole dilates, increasing glomerular pressure and filtration early."],
    ["Leak","Albumin crosses a damaged barrier","Persistent metabolic and pressure injury damages podocytes and thickens basement membrane. Gold albumin appears in the filtrate. Some patients lose GFR without prominent albuminuria."],
    ["Scar","Mesangial matrix crowds the capillaries","Matrix expands and nodular scars may form. The filter loses surface area and GFR falls."]],
    "Track urine albumin-to-creatinine ratio and eGFR. SGLT2 inhibitors restore distal salt signaling. ACE inhibitors or ARBs reduce glomerular pressure in appropriate patients.",
    "Why can GFR be high early in diabetes?","Hyperfiltration increases the load per glomerulus before enough tissue is lost to lower total GFR.");
  lesson("hypertensive-nephrosclerosis","Arteriole · cross section",[
    ["Flow","Small arteries regulate blood delivery","Follow blood through the open arteriole toward the glomerulus."],
    ["Thickening","The wall encroaches on the lumen","Longstanding hypertension promotes arteriolar hyaline deposition and wall thickening. The amber layers narrow the path for blood."],
    ["Ischemia","Downstream tissue gets less oxygen","Chronically reduced perfusion injures glomeruli and tubules. Surviving nephrons take on additional work."],
    ["Scar","Loss of nephrons reinforces hypertension","Glomerulosclerosis and interstitial fibrosis reduce sodium excretion. Volume retention can further raise pressure."]],
    "Sustained blood pressure control helps slow progression. Consider other causes if kidney function declines rapidly or urine sediment is active.",
    "What urine pattern often accompanies slowly progressive hypertensive injury?","Relatively bland sediment and usually modest proteinuria. Neither is diagnostic alone.");
  lesson("uremia","Kidney · circulation · brain",[
    ["Clearance","Working kidneys clear many solutes","The gold particles represent a mixture of retained waste products. BUN is one measurable marker."],
    ["Retention","Solutes accumulate as filtration fails","Elevated nitrogenous waste is azotemia. Uremia means the patient develops a clinical syndrome, such as nausea, poor appetite or itching."],
    ["Symptoms","Toxic effects reach other organs","Brain dysfunction can cause confusion or asterixis. Peripheral neuropathy, pericarditis and platelet dysfunction with bleeding are other manifestations."],
    ["Dialysis","Removing solutes can relieve symptoms","Dialysis clears many retained substances and can improve encephalopathy. Different complications resolve at different rates."]],
    "Suspected uremic encephalopathy or pericarditis warrants urgent nephrology evaluation for dialysis.",
    "Does a high BUN alone establish uremia?","No. Look for clinical consequences attributable to kidney failure.");
  lesson("anemia-of-ckd","Kidney → marrow → circulation",[
    ["Signal","Erythropoietin tells marrow to make red cells","Oxygen-sensitive interstitial cells in the kidney release EPO, shown in green. It supports red cell precursors inside marrow."],
    ["Low EPO","Damaged kidneys send a weaker signal","The EPO response is inadequate for the degree of anemia. Inflammation and higher hepcidin also restrict available iron."],
    ["Anemia","Fewer cells carry oxygen","Marrow output falls. The remaining cells are often normal in size. Fatigue, pallor and exertional dyspnea can follow."],
    ["Support","Iron and stimulation can raise output","Correct iron deficiency. Selected patients benefit from an erythropoiesis-stimulating agent. The red cell count rises over time."]],
    "Check iron indices and look for bleeding or other causes. ESA use is individualized because excessive hemoglobin correction increases vascular risk.",
    "Why might an ESA produce a weak response?","The marrow needs available iron as well as a growth signal. High hepcidin can trap stored iron.");
  lesson("ckd-bone-and-mineral-disease","Kidney → parathyroids → bone",[
    ["Kidney","Less active vitamin D is made","Nephron loss and rising FGF23 reduce calcitriol production. Intestinal calcium absorption falls."],
    ["Retention","Phosphate becomes harder to excrete","Violet particles represent phosphate. Compensatory hormones can keep serum levels normal early. Later retention can further lower ionized calcium."],
    ["PTH","Parathyroid glands respond","The four gold glands enlarge with chronic stimulation. Low calcitriol, high phosphate and low calcium drive secondary hyperparathyroidism."],
    ["Bone","High turnover can weaken bone","Persistent PTH elevation accelerates remodeling. The thinning struts show one form of renal osteodystrophy. Low-turnover bone disease also occurs."]],
    "Follow calcium, phosphate and PTH trends together. Options include limiting excess dietary phosphate, binders with meals and selected PTH-directed therapies.",
    "Why is PTH high even when the problem began in the kidneys?","The glands are responding to altered mineral and vitamin D signals. That makes the hyperparathyroidism secondary.");
  lesson("nephrogenic-systemic-fibrosis","Skin · rare contrast complication",[
    ["Dermis","Flexible skin has a loose collagen network","The pale strands represent collagen in skin and underlying connective tissue."],
    ["Exposure","Poor clearance prolongs exposure","Severe renal dysfunction can delay elimination of certain gadolinium MRI contrast agents. Older high-risk agents account for most historical cases."],
    ["Fibrosis","Fibroblasts lay down excess collagen","In this rare complication, tissue deposition and inflammatory signaling are thought to activate fibroblasts. The strands become dense over weeks to months."],
    ["Plaques","The skin becomes thick and tethered","Firm symmetric plaques often begin on the limbs. Deeper fibrosis may limit joint motion and cause contractures."]],
    "Prevention matters. Modern group II agents have very low risk. Select contrast with radiology based on kidney function and imaging need. No reliably curative drug exists.",
    "What history helps connect new woody skin thickening to kidney failure?","Severe kidney dysfunction and prior exposure to a higher-risk gadolinium agent.");
  lesson("kidney-transplant-rejection","Graft · compare rejection patterns",[
    ["Graft","Donor tissue carries unfamiliar antigens","The recipient immune system can recognize donor antigens. These views compare three possible patterns of injury."],
    ["Hyperacute","Preformed antibodies attack immediately","Within minutes to hours, antibody binding can activate complement, injure endothelium and trigger thrombosis. Crossmatching helps prevent this rare event."],
    ["Acute","Immune injury develops in the graft","Purple cells illustrate T-cell infiltration and tubulitis. Antibodies can also damage microvessels. Acute rejection may occur early or later, especially with reduced immunosuppression."],
    ["Chronic","Scarring progressively limits perfusion","Over months to years, ongoing injury can cause intimal thickening, interstitial fibrosis and tubular atrophy. Function gradually declines."]],
    "A rising creatinine may be the first clue. Urgent transplant-team evaluation often includes biopsy. Therapy depends on the mechanism. Acute cellular rejection may respond to corticosteroids.",
    "What distinguishes hyperacute rejection from a new immune response?","Donor-reactive antibodies are already present when blood first reaches the graft.");
})(Pathophys);
