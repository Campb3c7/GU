(function(P){
// Illustrative arterial blood gas pairs [PaCO2, HCO3]. The particle counts
// show relative direction only. The readout computes pH from the same pairs.
const gases={
  "metabolic-acidosis":[[40,24],[40,12],[26,12],[40,24]],
  "metabolic-alkalosis":[[40,24],[40,36],[48,36],[40,24]],
  "respiratory-acidosis":[[40,24],[60,26],[60,32],[40,24]],
  "respiratory-alkalosis":[[40,24],[20,20],[20,16],[40,24]],
  "salicylate-toxicity":[[40,24],[25,21],[20,13],[40,24]]
};
const lesson=P.atlas("acid-base",[
  [["methanol-poisoning",2,"Methanol","Visual injury from formate"],["ethylene-glycol-poisoning",2,"Ethylene glycol","Oxalate in tubules"]],
  [["carbon-monoxide-poisoning",1,"Carbon monoxide","Impaired oxygen carriage"],["cyanide-poisoning",1,"Cyanide","Impaired oxygen use"]]
]);
const normal=["Balance","Read the ratio","Gold represents dissolved CO₂ regulated by ventilation. Blue represents bicarbonate regulated by the kidneys. The sample pH follows their ratio. Scrub to see what changes first."];
const recovery=["Recovery","The trigger resolves","With effective treatment, the primary disturbance can resolve and compensation recedes. The timeline compresses time and shows one possible course."];
const sample="Lung and kidney · example ABG";
lesson("metabolic-acidosis",sample,[normal,
  ["HCO₃⁻ ↓","Buffer falls first","Added acid consumes bicarbonate and leaves unmeasured anions, widening the anion gap. Diarrhea instead loses bicarbonate directly, with chloride rising to keep the gap normal."],
  ["CO₂ ↓","Ventilation increases","Faster, deeper ventilation lowers CO₂ and brings pH partway back up. Winter’s formula predicts PaCO₂ ≈ 1.5 × HCO₃⁻ + 8, plus or minus 2."],recovery],
  "Calculate the gap as Na⁺ − (Cl⁻ + HCO₃⁻), considering albumin. Direct treatment toward the cause, such as insulin for DKA or restoring perfusion in shock.",
  "With bicarbonate 12, would a PaCO₂ of 40 be reassuring?","No. Expected PaCO₂ is 24–28 mmHg. A value of 40 suggests an additional respiratory acidosis.");
lesson("metabolic-alkalosis",sample,[normal,
  ["HCO₃⁻ ↑","Losing gastric acid leaves excess base","Vomiting removes HCl. Chloride and volume depletion make it difficult for the kidney to excrete the retained bicarbonate. Low potassium helps maintain alkalosis."],
  ["CO₂ ↑","Ventilation slows","Retained CO₂ lowers pH toward normal. For every 1 mEq/L rise in bicarbonate, expect PaCO₂ to rise about 0.7 mmHg. Oxygen needs limit this response."],recovery],
  "Low urine chloride often suggests a saline-responsive process. Replace chloride, volume and potassium when appropriate. Persistent high urine chloride with hypertension suggests mineralocorticoid excess.",
  "Why might saline alone fail in aldosterone excess?","Ongoing distal sodium uptake continues to favor hydrogen and potassium loss. Address the mineralocorticoid driver.");
lesson("respiratory-acidosis",sample,[normal,
  ["Acute","Hypoventilation traps CO₂","Reduced alveolar ventilation raises PaCO₂. CO₂ hydration generates H⁺ and bicarbonate. Acute buffering raises bicarbonate about 1 per 10 mmHg increase in CO₂."],
  ["Chronic","Renal acid excretion increases","Over days the kidneys conserve and generate more bicarbonate. Expect roughly 4 mEq/L above baseline for each 10 mmHg sustained PaCO₂ increase."],recovery],
  "Assess airway and ventilation urgently in acute deterioration. Treat the driver, such as opioid effect, obstructive lung disease or neuromuscular weakness.",
  "PaCO₂ 60 and bicarbonate 32. Acute or chronic compensation?","Chronic is more consistent. The 20 mmHg rise predicts bicarbonate near 32 chronically and 26 acutely.");
lesson("respiratory-alkalosis",sample,[normal,
  ["Acute","Hyperventilation removes CO₂","Alveolar ventilation exceeds CO₂ production. The fall in H⁺ raises pH. Acute buffering lowers bicarbonate by about 2 per 10 mmHg CO₂ decrease."],
  ["Chronic","The kidney lets more base go","Over days renal bicarbonate reclamation and net acid excretion fall. Expect about 4–5 mEq/L less bicarbonate per sustained 10 mmHg fall in CO₂."],recovery],
  "Evaluate hypoxemia, pulmonary embolism, sepsis, pregnancy or medication effects before attributing rapid breathing to anxiety.",
  "Why can an acute attack cause tingling around the mouth?","Higher pH increases calcium binding to albumin, temporarily lowering ionized calcium.");
lesson("diabetic-ketoacidosis","Adipose → liver → blood",[
  ["Stores","Insulin restrains fat breakdown","Fat cells on the left normally store triglyceride. Insulin limits the flow of free fatty acids to the liver."],
  ["Lipolysis","Low effective insulin releases fat","Counterregulatory hormones accelerate lipolysis. The liver converts incoming fatty acids to ketone bodies."],
  ["Acidosis","Ketone acids consume bicarbonate","Ketones accumulate in the vessel. Anion gap rises. Kussmaul breathing lowers CO₂. Glucosuria causes osmotic diuresis, volume loss and total-body potassium depletion."],
  ["Insulin","Ketone production slows","Fluids restore perfusion. Insulin suppresses lipolysis. Potassium moves into cells and can fall rapidly, so monitor and replace it appropriately during treatment."]],
  "Urgent monitored care is essential. Starvation and alcoholic ketoacidosis also involve low insulin signaling and may occur without marked hyperglycemia. Their treatment differs from DKA.",
  "Why can serum potassium start high despite a total-body deficit?","Insulin deficiency shifts potassium out of cells while urinary losses deplete overall stores.");
lesson("lactic-acidosis","Blood → mitochondrion · type A example",[
  ["Oxidation","Oxygen supports ATP production","Blue oxygen arrives from blood. Mitochondrial oxidation helps produce ATP, shown in green."],
  ["Low flow","Oxygen delivery can fall in shock","When delivery cannot meet demand, mitochondrial ATP production declines. Glycolysis becomes more important."],
  ["Lactate","Pyruvate is converted to lactate","The conversion regenerates NAD⁺ for glycolysis. Violet lactate accumulates when production outpaces clearance. A high anion gap acidosis can accompany the energy deficit."],
  ["Perfusion","Delivery and clearance can recover","Treating the shock source and restoring circulation can support oxidative metabolism and help clear lactate. Follow the clinical response and lactate trend."]],
  "Type B can occur without overt systemic hypoperfusion, including with drugs, liver dysfunction or thiamine deficiency. High lactate alone does not establish shock.",
  "Which organ normally clears much of the lactate load?","The liver, with an important contribution from the kidneys.");
lesson("renal-tubular-acidosis","Nephron · compare defects",[
  ["Normal","Reclaim base and excrete acid","The proximal tubule returns blue bicarbonate to blood. Distal hydrogen secretion helps acidify urine. Ammonium carries much of the acid load."],
  ["Type 1","Distal H⁺ secretion fails","Gold hydrogen stays on the blood side. Urine pH is inappropriately high, often above 5.5 despite acidosis. Hypokalemia, calcium phosphate stones and nephrocalcinosis are clues."],
  ["Type 2","Proximal bicarbonate escapes","Blue bicarbonate remains in the tubule. Urine becomes alkaline during bicarbonate wasting but can acidify below 5.5 after depletion. Consider Fanconi syndrome."],
  ["Type 4","Aldosterone effect falls","Violet potassium accumulates in blood. Hyperkalemia suppresses ammonium production, reducing net acid excretion. Urine pH can still be below 5.5."]],
  "All three typically produce normal-gap hyperchloremic acidosis. Types 1 and 2 often require alkali and potassium management. In type 4 address hyperkalemia and the aldosterone problem.",
  "Which type stands apart on serum potassium?","Type 4 usually raises potassium. Types 1 and 2 commonly lower it.");
const alcohol=["Exposure","Parent alcohol raises the osmolar gap","The blue molecules are an unmeasured osmole. Early after ingestion the anion gap can still be normal. Actual lab patterns vary with timing and co-ingestions."];
const block=["Treatment","Block toxic metabolism early","Fomepizole inhibits alcohol dehydrogenase, limiting formation of new toxic metabolites. Hemodialysis can remove alcohol and metabolites in severe poisoning. Existing injury may persist."];
lesson("methanol-poisoning","Toxic alcohol · visual pathway",[alcohol,
  ["Formate","Methanol is metabolized to formate","The osmolar gap can shrink as toxic metabolites accumulate. Formate impairs mitochondrial respiration and contributes to high-gap acidosis."],
  ["Vision","Retina and optic nerve are vulnerable","Formate toxicity can cause blurred or snowy vision and permanent visual loss. The pointer marks the optic nerve behind the eye."],block],
  "Suspected exposure needs emergency toxicology evaluation immediately. Folate therapy supports formate metabolism. Do not wait for visual changes.",
  "Why can the osmolar gap be small in a very sick patient?","Much of the parent methanol may already have been converted to formate.");
lesson("ethylene-glycol-poisoning","Toxic alcohol · renal injury",[alcohol,
  ["Acids","Glycolic acid drives acidosis","As ethylene glycol is metabolized, glycolate accumulates. Bicarbonate falls and the anion gap rises."],
  ["Oxalate","Oxalate binds calcium","Calcium oxalate crystals can injure and obstruct tubules. Acute kidney injury and hypocalcemia may follow. The crystals are enlarged for visibility."],block],
  "Seek emergency toxicology care immediately. Calcium oxalate crystals support the diagnosis, but their absence cannot exclude it.",
  "What separates this presentation from methanol toxicity?","Hypocalcemia and oxalate-associated kidney injury favor ethylene glycol. Visual symptoms suggest methanol.");
lesson("salicylate-toxicity",sample,[normal,
  ["Breathing","Respiratory drive rises","Direct stimulation of ventilation lowers CO₂. Early respiratory alkalosis can accompany tinnitus, vomiting and sweating."],
  ["Mixed","Organic acids accumulate too","Uncoupled oxidative phosphorylation increases heat and metabolic demand. The anion gap rises. Here bicarbonate is 13, yet PaCO₂ is much lower than predicted by Winter’s formula."],
  ["Clearance","Maintain alkalinity and remove salicylate","Monitored IV bicarbonate supports serum and urine alkalinization. Severe toxicity may require urgent dialysis. Deteriorating ventilation and falling pH are dangerous."]],
  "Emergency care includes serial levels, blood gases, glucose and potassium assessment. A near-normal pH may conceal two severe opposing disturbances.",
  "Why is PaCO₂ 20 with bicarbonate 13 a mixed picture?","Expected compensation is about 26–30 mmHg. A PaCO₂ of 20 indicates additional primary respiratory alkalosis.");
lesson("carbon-monoxide-poisoning","Hemoglobin · four binding sites",[
  ["O₂","Hemoglobin carries oxygen","Each pocket on this enlarged hemoglobin molecule can bind one blue oxygen molecule."],
  ["Binding","CO competes for the same heme sites","Gold carbon monoxide binds heme with far greater affinity than oxygen. Fewer sites remain available for oxygen transport."],
  ["Unloading","Remaining oxygen is held more tightly","The dissociation curve shifts left. Even the oxygen still bound is harder to deliver to tissue. Headache, confusion and cardiac ischemia can result."],
  ["Oxygen","High inspired oxygen accelerates clearance","Emergency oxygen therapy speeds CO dissociation. More sites become available for oxygen. Delayed neurologic complications can still occur."]],
  "Emergency evaluation and high-concentration oxygen are indicated. Co-oximetry measures carboxyhemoglobin. Specialists assess the need for hyperbaric treatment.",
  "Why can PaO₂ look normal?","PaO₂ measures dissolved oxygen. Hemoglobin carriage can be profoundly impaired even with a normal PaO₂ and misleading pulse oximetry.");
lesson("cyanide-poisoning","Mitochondrion · blocked oxygen use",[
  ["Respiration","Complex IV transfers electrons to oxygen","Oxygen in blue normally accepts electrons at the end of the respiratory chain. This supports the gradient needed to synthesize green ATP."],
  ["Block","Oxygen arrives but cannot be used","Cyanide inhibits cytochrome c oxidase at complex IV. Oxidative ATP production falls despite oxygen delivery."],
  ["Lactate","Severe cellular energy failure develops","Reliance on glycolysis rises and violet lactate can accumulate rapidly. Brain and heart dysfunction can cause altered consciousness and cardiovascular collapse."],
  ["Antidote","Binding free cyanide can restore respiration","Hydroxocobalamin binds cyanide. With prompt supportive treatment, oxygen utilization and ATP production may recover."]],
  "Suspected poisoning requires immediate emergency care. Severe lactic acidosis after enclosed-space smoke exposure raises concern. Carbon monoxide toxicity can coexist.",
  "How does the oxygen problem differ from carbon monoxide?","Cyanide blocks mitochondrial oxygen use. Carbon monoxide primarily impairs oxygen carriage and unloading.");
for(const [slug,pairs] of Object.entries(gases))window.GU_PATHOPHYS.details["acid-base|"+slug].gases=pairs;
})(Pathophys);
