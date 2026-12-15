(function(P){
  const lesson=P.atlas("aki",[
    [["acute-tubular-necrosis",2,"Tubular injury","Muddy brown casts"],["rhabdomyolysis",2,"Muscle breakdown","Myoglobin casts"]],
    [["tumor-lysis-syndrome",2,"Tumor lysis","Urate crystals"],["myeloma-kidney",2,"Myeloma","Light chain casts"]]
  ]);
  lesson("acute-kidney-injury","Nephron · compare sites",[
    ["Normal","Follow the flow","Blood enters from the left. The glomerular tuft filters plasma. Blue drops represent filtrate moving down the tan tubule."],
    ["Prerenal","Too little blood arrives","Low effective arterial volume drops filtration pressure. Intact tubules conserve sodium and water. Prolonged ischemia can damage them."],
    ["Intrinsic","The kidney itself is hurt","Here injured tubular cells obstruct the lumen. Glomerular, interstitial and vascular disease can also cause intrinsic AKI."],
    ["Postrenal","Pressure backs up","An outflow obstruction raises pressure upstream and opposes filtration. Think bilateral obstruction or obstruction of a solitary functioning kidney."]],
    "A rapid creatinine rise or falling urine output prompts evaluation. Restore perfusion when depleted, remove nephrotoxins or relieve obstruction according to cause.",
    "Why can an intact filter produce less filtrate?","Pressure can fall on the blood side or rise on the urine side. Both reduce net filtration pressure.");
  lesson("acute-tubular-necrosis","Tubular epithelium · ischemic example",[
    ["Perfusion","Tubular pumps need ATP","The red vessel supplies oxygen. The orange cells lining the tubule spend energy reclaiming filtered solutes."],
    ["Injury","The lining loses its grip","Prolonged hypoperfusion depletes ATP. Cells swell and detach. Aminoglycosides can injure tubular cells directly."],
    ["Casts","Debris packs the lumen","Dead cells and protein form muddy brown granular casts. Obstruction and leakage of filtrate through damaged epithelium reduce effective filtration."],
    ["Repair","Flow can recover before concentration","Surviving cells repopulate the lining. A polyuric phase can cause volume and electrolyte loss while transport recovers."]],
    "Correct the insult and monitor fluid and electrolytes. NSAIDs commonly reduce renal perfusion. Consider competing causes when AKI follows contrast exposure.",
    "What urine finding supports tubular injury over uncomplicated prerenal AKI?","Muddy brown casts or tubular epithelial cells. Prerenal sediment is often bland.");
  lesson("rhabdomyolysis","Skeletal muscle → renal tubule",[
    ["Muscle","Pigment starts inside muscle","Muscle fibers contain myoglobin and potassium. Crush injury, extreme exertion or prolonged compression can damage their membranes."],
    ["Release","Myoglobin reaches the filtrate","Damaged fibers release myoglobin, potassium and creatine kinase. Filtered pigment may turn urine tea-colored. Hyperkalemia can become dangerous early."],
    ["Pigment","Concentrated pigment injures tubules","Myoglobin promotes oxidative injury and can form obstructing casts, particularly with low flow and acidic urine."],
    ["Support","Restore flow and dilute pigment","When appropriate, early isotonic fluids support perfusion and reduce pigment concentration. Established injury can take longer to resolve."]],
    "Follow CK, potassium, kidney function and volume status. Avoid indiscriminate fluid loading in oliguric or overloaded patients.",
    "Why can the dipstick show blood with hardly any red cells?","The heme reaction also detects myoglobin. Muscle injury and a high CK support this explanation.");
  lesson("tumor-lysis-syndrome","Tumor breakdown → renal tubule",[
    ["Cell burden","A large store of intracellular solutes","Rapidly dividing tumors can release a major solute load, often after effective cancer therapy."],
    ["Lysis","Potassium and phosphate spill out","Nucleic acids break down to uric acid. Released phosphate binds calcium, so serum calcium can fall."],
    ["Crystals","Uric acid precipitates","The amber crystals show one route to obstruction. Calcium phosphate can also precipitate. Falling GFR further impairs solute clearance."],
    ["Protection","Prevent further precipitation","Hydration when appropriate supports flow. Allopurinol prevents new uric acid formation. Rasburicase breaks down existing uric acid."]],
    "Rapid potassium elevation can cause fatal arrhythmia. Monitor closely and treat urgently. Rasburicase is contraindicated in G6PD deficiency.",
    "Which of the four characteristic lab changes goes down?","Calcium falls. Potassium, phosphate and uric acid rise.");
  lesson("myeloma-kidney","Plasma cell → distal nephron",[
    ["Clone","A plasma cell clone overproduces protein","The purple cell represents a malignant clone. It produces excess free immunoglobulin light chains."],
    ["Overflow","Light chains escape reclamation","Filtered light chains overwhelm proximal tubular uptake and reach the distal nephron."],
    ["Binding","Protein forms a cast","Light chains bind uromodulin, the green strand. Firm casts obstruct distal tubules and promote local inflammation."],
    ["Control","Reduce the incoming protein load","Prompt clone-directed therapy reduces new light chain production. Kidney recovery depends on the extent of established damage."]],
    "Check serum free light chains and monoclonal protein studies. Correct volume depletion and hypercalcemia when present. Seek urgent hematology and nephrology input.",
    "Why can total urine protein be high with a weak dipstick?","Routine dipsticks mainly detect albumin and may miss free light chains.");
})(Pathophys);
