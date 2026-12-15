(function(P){
const lesson=P.atlas("electrolytes",[
  [["hypokalemia",2,"Low K⁺","Flat T, prominent U"],["hyperkalemia",1,"High K⁺","Tall, narrow T"]],
  [["hypomagnesemia",2,"Low Mg²⁺","Renal potassium loss"],["hypermagnesemia",2,"High Mg²⁺","Weak reflexes"]],
  [["hypochloremia",2,"Gastric losses","Chloride falls, base rises"],["hyperchloremia",2,"Chloride load","Chloride rises, base falls"]],
  [["hypophosphatemia",2,"Low phosphate","Muscle energy failure"],["hyperphosphatemia",2,"High phosphate","Mineral deposition"]]
]);
const typical=["Baseline","Locate the T wave","The tall, narrow QRS marks ventricular activation. The rounded T wave that follows marks recovery. Violet particles represent extracellular potassium. These are illustrative ECG patterns."];
lesson("hypokalemia","Potassium · ventricular recovery",[typical,
  ["K⁺ falls","Repolarization changes","GI losses, diuretics or movement into cells can lower potassium. Reduced repolarizing currents delay ventricular recovery. The T wave flattens and the ST segment can sag."],
  ["U wave","A second bump becomes prominent","Look just after the small T for a positive U wave. The T and U waves can merge. Muscle weakness, ileus and ventricular arrhythmias can accompany severe depletion."],
  ["Replete","Recovery becomes more uniform","Treat ongoing losses and replenish potassium as appropriate. As the level normalizes, the U wave may shrink and the T wave regain height."]],
  "Check magnesium and renal function. Severe symptoms, marked depletion or ECG changes warrant urgent monitored treatment. Magnesium depletion can make potassium replacement ineffective.",
  "Which deflection can make the QT interval look unusually long?","A prominent U wave merging with the T can create an apparently prolonged QT that is actually a long QU interval.");
lesson("hyperkalemia","Potassium · conduction risk",[typical,
  ["Peaked T","More extracellular potassium changes recovery","Reduced renal excretion or a shift out of cells raises potassium. Tall, narrow, symmetric T waves may appear. A normal ECG cannot exclude dangerous hyperkalemia."],
  ["Wide QRS","Conduction can slow","Persistent depolarization inactivates sodium channels. P waves may disappear and the QRS can widen. The sequence varies and severe arrhythmias may occur without warning."],
  ["Protect","Calcium can stabilize the myocardium","The blue ring represents IV calcium. Watch the QRS narrow while the violet potassium load stays high. This is temporary protection in an emergency."],
  ["Lower K⁺","Shift potassium, then remove it","Insulin with glucose and a beta₂ agonist can shift K⁺ into cells. Definitive removal may require diuresis, a suitable binder or dialysis. Watch for rebound."]],
  "Severe hyperkalemia or concerning ECG changes need immediate monitored care. Recheck potassium and monitor glucose after insulin.",
  "After calcium the ECG improves. Is the excess potassium gone?","No. Calcium temporarily reduces electrical instability. Redistribution and removal address the potassium burden.");
lesson("hypomagnesemia","Distal nephron · urine above",[
  ["Baseline","Intracellular magnesium limits potassium loss","Purple magnesium restrains potassium movement through green ROMK channels in principal cells. The upper compartment is tubular fluid."],
  ["Mg²⁺ falls","A restraint on secretion is lost","GI loss, renal wasting or medications can deplete magnesium. Less intracellular magnesium lets gold potassium move into the tubular lumen, especially with high distal sodium delivery."],
  ["K⁺ loss","Potassium replacement may not hold","Ongoing urinary potassium loss can sustain hypokalemia. Magnesium deficiency also affects parathyroid hormone release and action, contributing to hypocalcemia."],
  ["Replete","Magnesium helps conserve potassium","Correcting magnesium restores inhibition of ROMK. Check and replace other deficient electrolytes as needed."]],
  "Tremor, hyperreflexia, tetany and torsades de pointes are important clues. Severe symptomatic deficiency requires monitored therapy. IV magnesium is used for torsades.",
  "Which hidden deficiency can explain persistently low K⁺ despite replacement?","Magnesium deficiency. A distal renal potassium leak may persist until magnesium is addressed.");
lesson("hypermagnesemia","Motor nerve → skeletal muscle",[
  ["Synapse","A signal crosses the neuromuscular junction","The upper nerve terminal releases gold acetylcholine into the cleft. Muscle fibers below respond by contracting."],
  ["Mg²⁺ rises","Transmission weakens","Excess violet magnesium opposes calcium-dependent transmitter release. Less acetylcholine reaches muscle. Look for diminished reflexes, often in renal impairment with added magnesium exposure."],
  ["Toxicity","Reflexes can disappear","The muscle bundles relax as the signal fades. Severe toxicity can cause flaccid weakness, respiratory failure, hypotension, bradycardia or heart block."],
  ["Support","Calcium can temporarily oppose toxicity","Blue calcium represents short-term antagonism of magnesium effects. Stop magnesium sources and support breathing and circulation. Removing excess magnesium addresses the cause."]],
  "Assess renal clearance and exposures such as magnesium-containing laxatives or infusions. Severe toxicity, especially in kidney failure, may require dialysis.",
  "A patient receiving magnesium loses deep tendon reflexes. Why?","Excess magnesium depresses neuromuscular transmission. This is a toxicity warning requiring immediate assessment.");
const cl=["Balance","Follow the two major measured anions","Green represents chloride and blue represents bicarbonate in plasma. Watch their opposing changes in this example. Particle counts are illustrative."];
lesson("hypochloremia","Stomach → plasma · vomiting example",[cl,
  ["Vomiting","Gastric acid carries chloride away","The stomach loses hydrogen and chloride through vomiting or gastric suction. The falling green count shows chloride depletion."],
  ["Alkalosis","The kidney holds on to base","Volume contraction increases proximal bicarbonate reclamation. A shortage of distal chloride also limits bicarbonate secretion through the chloride-bicarbonate exchanger pendrin."],
  ["Restore","Replace chloride when depleted","In chloride-responsive volume depletion, appropriate chloride and potassium replacement helps the kidney excrete excess bicarbonate. Treat ongoing gastric loss."]],
  "Low chloride can also reflect diuretic use or dilution. Assess volume, acid–base status and urine chloride before deciding on fluids.",
  "Why can alkalosis persist after vomiting stops?","Volume, chloride and potassium depletion may keep the kidneys from eliminating the accumulated bicarbonate.");
lesson("hyperchloremia","IV fluid → plasma · chloride load",[cl,
  ["Saline","Chloride delivery increases","A large load of 0.9% saline delivers proportionally more chloride than plasma contains. Green chloride accumulates relative to sodium."],
  ["Acidosis","Bicarbonate falls as chloride rises","The plasma strong ion difference falls. In this pattern extra chloride offsets the bicarbonate decrease, so the calculated anion gap stays near baseline."],
  ["Reassess","Limit unnecessary chloride loading","Reassess fluid needs. A balanced crystalloid may be appropriate if more resuscitation is needed. Functioning kidneys can excrete the excess over time."]],
  "Review recent fluids and water balance. Diarrhea and renal tubular acidosis can also produce hyperchloremic normal-gap acidosis through bicarbonate loss.",
  "What happens to the anion gap if chloride rises by the same amount bicarbonate falls, with sodium fixed?","Na⁺ − (Cl⁻ + HCO₃⁻) stays unchanged because the two measured anions still have the same sum.");
lesson("hypophosphatemia","Muscle · refeeding example",[
  ["Depleted stores","A blood level can hide total-body depletion","After prolonged poor intake, intracellular phosphate reserves may be low even with a near-normal blood value. Violet phosphate is needed for green ATP."],
  ["Refeeding","Insulin drives phosphate into cells","Carbohydrate feeding triggers insulin. Cells take up phosphate for glucose metabolism along with potassium and magnesium. Circulating phosphate can fall quickly."],
  ["ATP falls","Energy-demanding muscle weakens","With severe depletion, ATP production suffers. The muscle fibers relax. Diaphragm weakness can lead to respiratory failure. Hemolysis and rhabdomyolysis are other clues."],
  ["Restore","Careful repletion supports energy production","Monitored phosphate replacement and adjusted nutrition can restore cellular function. Correct accompanying deficiencies and track the response."]],
  "For patients at risk of refeeding syndrome, provide thiamine, introduce nutrition cautiously and follow phosphate, potassium, magnesium and fluid balance closely.",
  "Why can feeding a severely malnourished patient worsen muscle weakness?","An insulin-driven phosphate shift can expose depleted stores and compromise ATP-dependent functions.");
lesson("hyperphosphatemia","Kidney · calcium and phosphate",[
  ["Clearance","Kidneys regulate phosphate balance","Violet phosphate and cream calcium circulate above the kidney. Renal phosphate excretion normally adjusts to intake."],
  ["Retention","Phosphate excretion falls","Advanced kidney disease limits clearance. A sudden cellular release, as in tumor lysis, can also overwhelm excretion. Serum phosphate rises."],
  ["Binding","Calcium availability and tissue mineralization change","Acute phosphate excess can lower ionized calcium and provoke tetany. Over longer periods in CKD, disturbed mineral regulation promotes vascular calcification, shown along the wall."],
  ["Control","Reducing exposure limits further buildup","Treat the cause. When indicated in CKD, dietary changes and binders with meals reduce absorbed phosphate. Established mineral deposits may persist."]],
  "Interpret phosphate with calcium, kidney function and PTH. Severe acute elevations may require dialysis. In CKD, consider the total calcium load when choosing binders.",
  "Why take phosphate binders with meals?","They bind dietary phosphate in the gut before it can enter the bloodstream.");
})(Pathophys);
