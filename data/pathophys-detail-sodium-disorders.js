(function(P){
const lesson=P.atlas("sodium-disorders",[
  [["hypovolemia",2,"Low volume","Underfilled vessels"],["hypervolemia",2,"High volume","Interstitial edema"]],
  [["hyponatremia",3,"Hypotonic plasma","Brain cells swell"],["hypernatremia",2,"Hypertonic plasma","Brain cells shrink"]],
  [["siadh",2,"SIADH","Water retained"],["cerebral-salt-wasting",2,"Salt wasting","Volume depleted"]]
]);
const circulating=["Baseline","Separate volume from concentration","Gold represents sodium and blue represents water. Total body sodium strongly influences extracellular volume. The sodium concentration depends on the balance between solute and water."];
lesson("hypovolemia","Circulation · salt and water loss",[circulating,
  ["Loss","Salt and water leave the circulation","Vomiting, diarrhea or diuresis can reduce extracellular volume. Fluid sequestered outside the circulation can also leave vessels underfilled."],
  ["Defense","Filling pressure falls","Less venous return reduces stroke volume. Sympathetic activation raises heart rate. RAAS conserves sodium and ADH retains water. Look for orthostasis, low neck veins and scant urine."],
  ["Refill","Restore effective circulation","For significant nonhemorrhagic volume depletion, isotonic crystalloid can restore perfusion. Reassess pressure, urine output and ongoing losses. Hemorrhage requires bleeding control and appropriate blood replacement."]],
  "Treat the source. Urine sodium is often low with extrarenal loss because functioning kidneys avidly conserve sodium. Diuretics can obscure this pattern.",
  "Must the serum sodium be low?","No. Volume depletion can coexist with low, normal or high serum sodium, depending on the relative losses and replacement.");
lesson("hypervolemia","Circulation · fluid entering tissue",[circulating,
  ["Retention","Total extracellular volume expands","The kidneys retain sodium and water. In heart failure, poor forward flow can activate salt-retaining pathways even when total body fluid is already excessive."],
  ["Edema","Fluid moves out of capillaries","Raised hydrostatic pressure favors fluid movement into tissue. Blue water collects above the pink cells. Dependent pitting edema, weight gain and pulmonary congestion may follow."],
  ["Diuresis","Salt and water leave through urine","An effective loop diuretic increases urinary sodium loss and water follows. Fluid can return from the interstitium as vascular pressures fall."]],
  "Treatment depends on the underlying heart, liver or kidney disorder. Monitor weight, symptoms, electrolytes and renal function. Severe pulmonary edema is urgent.",
  "How can edema and hyponatremia coexist?","Total sodium increases, but retained water increases even more, diluting the plasma.");
const cell=["Baseline","Water moves toward higher effective tonicity","The purple neuron sits in extracellular fluid. Gold represents the relative concentration of sodium outside it. Blue particles trace water movement."];
lesson("hyponatremia","Brain cell · compare tonicities",[cell,
  ["Hypertonic","Glucose can pull water out","In severe hyperglycemia, green glucose increases extracellular tonicity. Water leaves cells and dilutes extracellular sodium. The cell can shrink despite a low measured sodium."],
  ["Isotonic","An apparent low value can be misleading","With marked lipids or proteins, an indirect measurement can report pseudohyponatremia. True plasma water sodium and tonicity remain normal, so cell size stays stable."],
  ["Hypotonic","Water enters the brain cell","In true hypotonic hyponatremia, rapid swelling can cause confusion, seizures or coma. Then assess volume. GI losses may deplete it, SIADH often looks euvolemic, and heart failure may cause edema."]],
  "Severe neurologic symptoms require emergency monitored hypertonic saline. For other cases, identify the driver and control the correction rate to prevent osmotic demyelination.",
  "Which low sodium pattern directly risks cerebral swelling?","Hypotonic hyponatremia, particularly when the fall is acute. Check tonicity before interpreting volume status.");
lesson("hypernatremia","Brain cell · free water deficit",[cell,
  ["Water deficit","Water loss exceeds salt loss","Poor access to water, fever or large dilute urine losses can leave sodium more concentrated. Less commonly, a sodium load raises tonicity."],
  ["Shrinkage","The cell loses water","Water shifts toward hypertonic plasma. Shrinking brain cells can produce irritability, weakness or altered consciousness. During sustained hypernatremia, brain cells gain osmolytes to recover volume."],
  ["Replace","Water returns as tonicity falls","Replace free water and address ongoing losses. With chronic adaptation, an excessively rapid decrease in tonicity risks cerebral swelling."]],
  "If circulation is unstable, restore perfusion first with isotonic fluid. Tailor water replacement to duration and ongoing losses, with serial sodium monitoring.",
  "Why might a patient with diabetes insipidus have normal sodium?","Intact thirst and unrestricted access to water may fully replace the large urinary losses.");
const duct="Collecting duct · urine above, blood below";
lesson("siadh",duct,[
  ["Baseline","ADH controls water permeability","Violet ADH signals the duct cells to insert green aquaporin-2 channels on their urine-facing side. Blue water can then return toward blood."],
  ["Excess ADH","The water signal stays on","Despite low plasma osmolality, ADH activity persists. The duct stays water-permeable and urine remains inappropriately concentrated."],
  ["Dilution","Water retention lowers serum sodium","Relative sodium concentration falls. Mild volume expansion encourages sodium excretion, explaining why patients usually lack obvious edema despite retaining water."],
  ["Recovery","The inappropriate stimulus resolves","When the cause is removed, fewer water channels remain at the surface. More dilute urine may appear. Watch for a brisk water diuresis and overly rapid correction."]],
  "Confirm hypotonicity and exclude mimics such as adrenal insufficiency. Address the cause and often restrict fluid in stable cases. Severe neurologic symptoms require emergency treatment.",
  "Why can urine sodium be high if blood sodium is low?","Retained water dilutes plasma and modest volume expansion promotes natriuresis. Urine is often concentrated with urine sodium above 30 mmol/L given normal intake.");
lesson("cerebral-salt-wasting","After CNS injury · urinary losses",[circulating,
  ["Salt loss","The kidneys lose excess sodium","Following a CNS insult, inappropriate natriuresis can cause substantial urinary salt loss. Gold sodium appears with blue water below the kidney. The mechanism remains debated."],
  ["Depletion","Water follows sodium out","Extracellular volume contracts. Volume-driven ADH release can compound hyponatremia. A negative fluid balance, high urine output and volume depletion support the diagnosis."],
  ["Replace","Restore salt and volume","Careful sodium and fluid replacement aims to restore perfusion and correct hyponatremia. Ongoing losses and the sodium trend guide treatment."]],
  "Differentiate from SIADH before restricting fluid. Both may have concentrated urine and high urine sodium. Volume assessment is difficult and this diagnosis is uncommon.",
  "Which finding most strongly argues against uncomplicated SIADH?","Convincing volume depletion with ongoing renal salt loss, especially after a CNS injury.");
lesson("osmotic-demyelination-syndrome","Brain · supporting cell and myelin",[
  ["Chronic low Na⁺","The brain adapts to a hypotonic environment","Purple particles represent intracellular osmoles. The supporting cell below the axon gradually adjusts to ongoing hyponatremia."],
  ["Adaptation","Losing osmoles limits swelling","Over time, brain cells export solutes and water follows. Cell volume approaches normal despite low plasma tonicity. Rebuilding that solute pool takes time."],
  ["Rapid rise","Water exits before solutes return","An abrupt rise in serum sodium draws water out of adapted cells. Severe shrinkage can injure the cells that support myelin."],
  ["Delayed injury","Myelin breaks down","The exposed gold axon shows loss of insulation. After initial improvement, dysarthria, dysphagia or weakness can appear days later. The pons is a classic site."]],
  "Prevention is critical. Monitor sodium and urine output closely during correction. Malnutrition, alcohol use disorder, hypokalemia and advanced liver disease increase risk. Overcorrection calls for urgent specialist management.",
  "Why is a rapid rise especially hazardous after prolonged hyponatremia?","Adapted cells have already discarded osmoles. They cannot immediately replace them to keep water inside.");
lesson("diabetes-insipidus",duct,[
  ["ADH effect","A working kidney responds to ADH","Violet ADH activates V2 receptors and promotes insertion of green water channels. Blue water can leave the urine and return to the circulation."],
  ["Central","The signal is missing","Too little ADH reaches the kidney. Without adequate channels the duct loses free water as large volumes of dilute urine."],
  ["Nephrogenic","The signal arrives but the kidney resists","Violet ADH is present, yet the channels fail to respond appropriately. Lithium, hypercalcemia and hypokalemia can cause this pattern."],
  ["Central treatment","Desmopressin replaces the signal","Return to the central example. Desmopressin recruits water channels, urine concentrates and urine volume falls. Complete nephrogenic DI shows little response."]],
  "Ensure access to water. Monitor sodium on desmopressin. For nephrogenic DI address the cause and consider specialist-directed low-solute intake, thiazides or amiloride for lithium-associated disease.",
  "What distinguishes DI from SIADH at the duct?","DI fails to conserve water and produces dilute urine. SIADH retains water and produces inappropriately concentrated urine.");
})(Pathophys);
