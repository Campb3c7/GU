#!/usr/bin/env node
/* Builds data/exam-review2-acid-base.js: Exam review 2 for Acid-Base, MATH ONLY, in Lark's application style
   (Anna, 2026-12-14; files in project files gu/applications/acid-base-lark/). Each case is a short story + ABG/BMP,
   asked step by step like his example questions: acidosis or alkalosis, metabolic or respiratory, compensation,
   anion gap, delta-delta, osmolar gap, final answer.
   Lark's rules (his equation sheet): AG = Na − (Cl + HCO3), normal 12; delta-delta = (AG − 12)/(24 − HCO3):
   1-2 pure AGMA, >2 added metabolic alkalosis, <1 added NAGMA; osm = 2Na + glucose/18 + BUN/2.8, gap >10 abnormal;
   Winters pCO2 = 1.5 × HCO3 + 8 ± 2; metabolic alkalosis pCO2 = 40 + 0.7 × (HCO3 − 24) ± 2; respiratory acidosis
   HCO3 +1 (acute) / +4 (chronic) per 10 pCO2; respiratory alkalosis HCO3 −2 (acute) / −4 (chronic) per 10 pCO2;
   all ± 2. Chronic = no acute symptoms and pH near normal. pH comes from Henderson-Hasselbalch.
   Part 1 = Lark's own 10 practice cases (answers from his key). Part 2 = generated cases from a fixed seed.
   Question ids are progress keys: never change PART2_CASES or the seed; to add more, add a new part at the END
   (its own seed) and regenerate. Run: node scripts/build-exam-review2-acid-base.cjs && node scripts/validate-exam-review2.cjs */
"use strict";
const fs = require("fs"), path = require("path");

function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
let R = rng(1);
const ri = (a, b) => a + Math.floor(R() * (b - a + 1));
const pick = (a) => a[Math.floor(R() * a.length)];
const shuffle = (a) => { const c = a.slice(); for (let i = c.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [c[i], c[j]] = [c[j], c[i]]; } return c; };
const ph = (h, c) => 6.1 + Math.log10(h / (0.03 * c));
const f2 = (x) => x.toFixed(2), f1 = (x) => (Math.round(x * 10) / 10).toFixed(1).replace(/\.0$/, "");
const out = [];
const Q = (sub, prompt, answer, wrong, why) => {
  wrong = wrong.map(String).filter((w, i, a) => w !== String(answer) && a.indexOf(w) === i).slice(0, 3);
  if (wrong.length < 3) throw new Error("not enough wrong choices: " + prompt);
  out.push({ sub, kind: "Math", prompt, answer: String(answer), wrong, why });
};
const nearNums = (ans, step, fmt) => { const s = [ans - 2 * step, ans - step, ans + step, ans + 2 * step].filter((x) => x > 0); return shuffle(s).slice(0, 3).map(fmt); };

const FINAL = {
  agma: "Pure AGMA with appropriate respiratory compensation",
  agmaAlk: "AGMA with a concomitant metabolic alkalosis",
  agmaNag: "AGMA with a concomitant NAGMA",
  agmaRAc: "AGMA with a concomitant respiratory acidosis",
  agmaRAl: "AGMA with a concomitant respiratory alkalosis",
  nagma: "NAGMA with appropriate respiratory compensation",
  malk: "Metabolic alkalosis with appropriate respiratory compensation",
  malkRAc: "Metabolic alkalosis with a concomitant respiratory acidosis",
  malkRAl: "Metabolic alkalosis with a concomitant respiratory alkalosis",
  racA: "Acute respiratory acidosis with appropriate compensation",
  racC: "Chronic respiratory acidosis with appropriate compensation",
  racMalk: "Respiratory acidosis with a concomitant metabolic alkalosis",
  racMac: "Respiratory acidosis with a concomitant metabolic acidosis",
  ralA: "Acute respiratory alkalosis with appropriate compensation",
  ralC: "Chronic respiratory alkalosis with appropriate compensation",
  ralMac: "Respiratory alkalosis with a concomitant metabolic acidosis",
  ralMalk: "Respiratory alkalosis with a concomitant metabolic alkalosis"
};
const FAMILY = {
  agma: ["agma", "agmaAlk", "agmaNag", "agmaRAc", "agmaRAl", "nagma"], agmaAlk: ["agma", "agmaAlk", "agmaNag", "agmaRAc", "malk"],
  agmaNag: ["agma", "agmaAlk", "agmaNag", "nagma"], agmaRAc: ["agma", "agmaRAc", "agmaRAl", "racMac", "agmaAlk"],
  agmaRAl: ["agma", "agmaRAc", "agmaRAl", "ralMac", "agmaAlk"], nagma: ["nagma", "agma", "agmaNag", "agmaRAl"],
  malk: ["malk", "malkRAc", "malkRAl", "racC"], malkRAc: ["malk", "malkRAc", "malkRAl", "racMalk"], malkRAl: ["malk", "malkRAc", "malkRAl", "ralMalk"],
  racA: ["racA", "racC", "racMalk", "racMac"], racC: ["racA", "racC", "racMalk", "malk"], racMalk: ["racA", "racC", "racMalk", "racMac"],
  racMac: ["racA", "racC", "racMalk", "racMac", "agmaRAc"], ralA: ["ralA", "ralC", "ralMac", "ralMalk"], ralC: ["ralA", "ralC", "ralMac", "nagma"],
  ralMac: ["ralA", "ralC", "ralMac", "ralMalk", "agmaRAl"], ralMalk: ["ralA", "ralC", "ralMac", "ralMalk"]
};
function finalQ(sub, stem, key, why) {
  const w = shuffle(FAMILY[key].filter((k) => k !== key)).slice(0, 3).map((k) => FINAL[k]);
  Q(sub, stem + " What is the final acid-base diagnosis?", FINAL[key], w, why);
}
const PRIMARY = ["Metabolic acidosis", "Metabolic alkalosis", "Respiratory acidosis", "Respiratory alkalosis"];
function primaryQ(stem, p, prim, h, c) {
  const acid = /acidosis/.test(prim), met = /Metabolic/.test(prim);
  Q("o7-5", stem + " Acidosis or alkalosis, and metabolic or respiratory?", prim, PRIMARY.filter((x) => x !== prim),
    "pH " + f2(p) + " is " + (p < 7.4 ? "below" : "above") + " 7.40, so the process is an " + (acid ? "acidosis" : "alkalosis") + ". " +
    (met ? "HCO3 " + h + " moved in the same direction as the pH, so it is metabolic; the pCO2 of " + c + " is the lungs' response."
      : "pCO2 " + c + " moved opposite to the pH, so it is respiratory; the HCO3 of " + h + " is the kidneys' response."));
}

/* ---------------- Part 1: Lark's 10 practice cases (answers from his key) ---------------- */
const L = "Lark practice case ";
const c1 = L + "1: A 70-year-old man who binge drinks has 4 days of vomiting and epigastric pain and has not been eating. ABG pH 7.32, pCO2 40, HCO3 20. Na 134, K 3.1, Cl 80, glucose 86, BUN 52, Cr 1.4, measured osm 300.";
Q("o5-1", c1 + " What is the anion gap?", "34", ["22", "26", "12"], "AG = Na − (Cl + HCO3) = 134 − (80 + 20) = 34. That is well above 12, so this is an anion gap metabolic acidosis.");
Q("o7-6", c1 + " Is respiratory compensation adequate?", "Yes: Winters predicts 38, and 40 is within ± 2", ["No: the pCO2 should be 30, so there is a respiratory acidosis", "No: the pCO2 should be 46, so there is a respiratory alkalosis", "Compensation cannot be judged without a lactate"],
  "Winters: expected pCO2 = 1.5 × 20 + 8 = 38 (± 2, so 36-40). The measured 40 fits, so the lungs are compensating appropriately.");
Q("o5-16", c1 + " What is the delta-delta, and what does it mean?", "5.5: a concomitant metabolic alkalosis", ["1.5: a pure anion gap acidosis", "0.5: a concomitant NAGMA", "5.5: a concomitant NAGMA"],
  "Delta-delta = (34 − 12)/(24 − 20) = 22/4 = 5.5. Over 2 means the HCO3 is higher than the gap alone explains, so vomiting added a metabolic alkalosis.");
Q("o5-15", c1 + " What is the osmolar gap?", "About 9 (not elevated)", ["About 32 (toxic alcohol)", "About 18 (toxic alcohol)", "About 0 (normal)"],
  "Calculated osm = 2(134) + 86/18 + 52/2.8 = 268 + 4.8 + 18.6 ≈ 291. Gap = 300 − 291 ≈ 9, under 10, so no toxic alcohol is suggested.");
finalQ("o7-12", c1, "agmaAlk", "AGMA (gap 34) from alcoholic or starvation ketoacidosis with adequate respiratory compensation, plus a metabolic alkalosis from vomiting shown by a delta-delta of 5.5. Lark's key: AGMA with adequate compensation and concomitant metabolic alkalosis.");
const c2 = L + "2: A 26-year-old with type 1 diabetes has polyuria, vomiting, fever and left lower lobe pneumonia. ABG pH 7.15, pCO2 45, HCO3 15. Na 122, K 4.5, Cl 80, glucose 325, BUN 30, Cr 1.2. Urine ketones present.";
Q("o7-6", c2 + " Using Winters, what is the expected pCO2, and what does the measured 45 mean?", "30.5; the pCO2 is too high, so there is a respiratory acidosis", ["30.5; the pCO2 is too low, so there is a respiratory alkalosis", "45; compensation is appropriate", "38; compensation is appropriate"],
  "Winters: 1.5 × 15 + 8 = 30.5 (± 2). The measured 45 is far higher, so the lungs are not blowing off enough CO2: a concomitant respiratory acidosis, likely from the pneumonia.");
Q("o5-1", c2 + " What is the anion gap?", "27", ["12", "17", "42"], "AG = 122 − (80 + 15) = 27, above 12, so there is an anion gap metabolic acidosis from DKA (and possibly sepsis). Use the measured Na, not a glucose-corrected one, the way Lark's key does.");
Q("o5-16", c2 + " What is the delta-delta, and what does it mean?", "1.6: a pure anion gap acidosis", ["1.6: a concomitant metabolic alkalosis", "3.2: a concomitant metabolic alkalosis", "0.6: a concomitant NAGMA"],
  "Delta-delta = (27 − 12)/(24 − 15) = 15/9 ≈ 1.6. Between 1 and 2 means the fall in HCO3 matches the rise in the gap, so the AGMA is pure.");
finalQ("o7-12", c2, "agmaRAc", "Pure AGMA from DKA (delta-delta 1.6) with a pCO2 of 45 far above Winters' 30.5, so a concomitant respiratory acidosis from pneumonia. Lark picks metabolic acidosis as primary because the HCO3 drop is far more extreme than the pCO2 rise.");
const c3 = L + "3: A 50-year-old woman has diarrhea. ABG pH 7.5, pCO2 51, HCO3 40. Na 140, Cl 86, K 3.0, glucose 120, BUN 32, Cr 1.4.";
Q("o7-7", c3 + " What is the expected pCO2, and is compensation adequate?", "About 51; yes, adequate", ["About 40; no, added respiratory acidosis", "About 68; no, added respiratory alkalosis", "About 31; no, added respiratory acidosis"],
  "Metabolic alkalosis: expected pCO2 = 40 + 0.7 × (40 − 24) = 51.2 (± 2). The measured 51 matches, so respiratory compensation is appropriate.");
finalQ("o7-12", c3, "malk", "pH 7.5 with HCO3 40 and pCO2 51 all moving the same way is a metabolic alkalosis, and the pCO2 matches 40 + 0.7 × 16 = 51.2. So it is metabolic alkalosis with appropriate respiratory compensation.");
const c4 = L + "4: A patient with COPD has brain fog and shortness of breath. ABG pH 7.27, pCO2 60, HCO3 27.";
Q("o7-8", c4 + " What HCO3 would acute compensation predict?", "26", ["32", "28", "24"], "Acute respiratory acidosis: HCO3 rises 1 per 10 above 40. pCO2 is up 20, so 24 + 2 = 26, and the measured 27 fits within ± 2.");
finalQ("o7-12", c4, "racA", "pH 7.27 with pCO2 60 is a respiratory acidosis; acute compensation predicts HCO3 26 and the measured 27 fits. He is symptomatic with a clearly low pH, so it is acute.");
const c5 = L + "5: A man with long-standing COPD comes to clinic for a routine checkup and feels fine. ABG pH 7.33, pCO2 60, HCO3 32.";
Q("o7-8", c5 + " What HCO3 would chronic compensation predict?", "32", ["26", "28", "36"], "Chronic respiratory acidosis: HCO3 rises 4 per 10 above 40. pCO2 is up 20, so 24 + 8 = 32, matching the measured 32.");
Q("o7-8", c5 + " Why is this chronic rather than acute?", "He has no symptoms and the pH is near normal", ["His pCO2 is above 50, which defines chronic", "His HCO3 is high, so the cause is metabolic", "Any COPD patient is chronic, whatever the pH"],
  "Lark calls it chronic when the patient is asymptomatic and the pH is close to normal: the kidneys have had days to retain bicarbonate. The pCO2 of 60 is the same as in case 4, so the pCO2 alone cannot decide.");
finalQ("o7-12", c5, "racC", "Respiratory acidosis with HCO3 32 matching chronic compensation (24 + 4 × 2), in an asymptomatic COPD patient with a near-normal pH. Chronic CO2 retainers live with a high bicarbonate.");
const c6 = L + "6: A 30-year-old has one day of ascending paralysis after a diarrheal illness with vomiting. He is confused, short of breath and dry. ABG pH 7.2, pCO2 80, HCO3 32.";
Q("o7-8", c6 + " What HCO3 does acute compensation predict, and what does the measured 32 mean?", "28; HCO3 is too high, so a metabolic alkalosis is added", ["28; HCO3 fits, so compensation is appropriate", "40; HCO3 fits, so compensation is appropriate", "20; HCO3 is too low, so a metabolic acidosis is added"],
  "Acute: 24 + 1 × (80 − 40)/10 = 28. The measured 32 is clearly above that, so a metabolic alkalosis (volume depletion and vomiting) sits on top of the respiratory acidosis from Guillain-Barré weakness.");
finalQ("o7-12", c6, "racMalk", "Acute respiratory acidosis from neuromuscular weakness with an HCO3 of 32, above the acute prediction of 28. The extra bicarbonate is a concomitant metabolic alkalosis from vomiting and volume loss.");
const c7 = L + "7: A 34-year-old with Graves disease is sweaty, restless, agitated and short of breath. HR 110, RR 30. ABG pH 7.54, pCO2 25, HCO3 21.";
Q("o7-9", c7 + " What HCO3 does acute compensation predict?", "21", ["18", "24", "15"], "Acute respiratory alkalosis: HCO3 falls 2 per 10 below 40. pCO2 is down 15, so 24 − 3 = 21, exactly the measured value.");
finalQ("o7-12", c7, "ralA", "High pH with a low pCO2 is respiratory alkalosis, and HCO3 21 matches acute compensation. Thyrotoxicosis drives her breathing.");
const c8 = L + "8: An 18-year-old with HIV and IV drug use has fever, cough and bilateral infiltrates. RR 37, BP 88/42. ABG pH 7.42, pCO2 22, HCO3 16. Na 140, Cl 104. Lactate 6.";
Q("o7-9", c8 + " Acute compensation predicts what HCO3, and what does 16 mean?", "About 20; HCO3 is too low, so a metabolic acidosis is added", ["About 20; compensation is appropriate", "About 17; compensation is appropriate", "About 28; a metabolic alkalosis is added"],
  "Acute respiratory alkalosis: 24 − 2 × (40 − 22)/10 = 20.4. The measured 16 is well below that, so a metabolic acidosis is present too, even though the pH looks normal.");
Q("o5-1", c8 + " What is the anion gap?", "20", ["12", "36", "8"], "AG = 140 − (104 + 16) = 20, above 12, so the added metabolic acidosis is an anion gap acidosis, here from lactate. A normal pH never rules out a gap, so always calculate it.");
Q("o5-16", c8 + " What is the delta-delta?", "1: a pure anion gap acidosis", ["2.5: a concomitant metabolic alkalosis", "0.5: a concomitant NAGMA", "1: a concomitant NAGMA"],
  "Delta-delta = (20 − 12)/(24 − 16) = 8/8 = 1. A value of 1-2 means the AGMA explains the whole fall in HCO3, with no hidden second metabolic process.");
finalQ("o7-12", c8, "ralMac", "Respiratory alkalosis from sepsis and pneumonia, with HCO3 16 far below the acute prediction of 20 and a gap of 20: a concomitant pure AGMA from lactic acidosis. A normal pH can hide two opposite disorders.");
const c9 = L + "9: A 55-year-old on chronic steroids has a day of vomiting, headache, neck stiffness and shortness of breath. ABG pH 7.63, pCO2 20, HCO3 30.";
Q("o7-9", c9 + " Acute compensation predicts what HCO3, and what does 30 mean?", "20; HCO3 is too high, so a metabolic alkalosis is added", ["20; HCO3 fits, so compensation is appropriate", "16; HCO3 fits, so compensation is appropriate", "30; HCO3 fits, so compensation is appropriate"],
  "Acute: 24 − 2 × (40 − 20)/10 = 20. The measured 30 is far above, so a metabolic alkalosis from vomiting is stacked on the respiratory alkalosis from meningitis.");
finalQ("o7-12", c9, "ralMalk", "pCO2 20 with a high pH is respiratory alkalosis (tachypnea from meningitis), and an HCO3 of 30 instead of the expected 20 adds a metabolic alkalosis from vomiting. Two alkaloses together explain the very high pH of 7.63.");
const c10 = L + "10: A 60-year-old with alcoholic cirrhosis comes to clinic for a checkup with no complaints. ABG pH 7.48, pCO2 28, HCO3 20.";
Q("o7-9", c10 + " Chronic compensation predicts what HCO3?", "About 19", ["About 22", "About 15", "About 24"], "Chronic respiratory alkalosis: HCO3 falls 4 per 10 below 40. pCO2 is down 12, so 24 − 4.8 = 19.2, and 20 fits within ± 2.");
finalQ("o7-12", c10, "ralC", "Respiratory alkalosis from cirrhosis, HCO3 20 matching chronic compensation, in an asymptomatic patient with a near-normal pH. Lark chooses chronic when there are no symptoms.");

/* ---------------- Part 2: generated cases (seed 1; never change) ---------------- */
R = rng(20261214);
const STORY = {
  dka: ["A 22-year-old with type 1 diabetes stopped insulin and has vomiting-free abdominal pain and deep rapid breathing. Glucose 480, urine ketones positive.", "A 35-year-old with type 1 diabetes has 2 days of polyuria and abdominal pain and breathes deeply. Glucose 520 with serum ketones."],
  lactic: ["A 68-year-old with septic shock from a urinary source has BP 78/40. Lactate 7.", "A 54-year-old after a prolonged seizure is drowsy. Lactate 9."],
  meth: ["A 40-year-old drank windshield washer fluid 18 hours ago and now has blurry 'snowfield' vision.", "A 28-year-old drank homemade liquor yesterday and now has vision loss and confusion."],
  eg: ["A 45-year-old was found confused next to an open jug of antifreeze. Urine shows calcium oxalate crystals.", "A 30-year-old acts drunk with no ethanol on the screen; calcium oxalate crystals are in the urine."],
  uremia: ["A 70-year-old with untreated stage 5 CKD has nausea, itching and confusion. BUN is very high."],
  diarrhea: ["A 33-year-old has 5 days of profuse watery diarrhea after a trip.", "A 60-year-old with a new high-output ileostomy feels weak and dizzy."],
  rta: ["A 29-year-old with Sjögren syndrome has recurrent kidney stones and a urine pH of 6.5 despite her acidosis."],
  vomit: ["A 25-year-old has vomited for 4 days with a stomach virus and looks dry.", "A 48-year-old with gastric outlet obstruction has vomited after every meal for a week."],
  diuretic: ["A 72-year-old on high-dose furosemide (Lasix) for heart failure feels weak; his urine chloride is high while on the drug."],
  opioid: ["A 24-year-old is found minimally responsive after injecting heroin. RR 6, pinpoint pupils.", "A 58-year-old given IV hydromorphone after surgery is very sleepy with a respiratory rate of 7."],
  copdc: ["A 69-year-old with severe COPD on home oxygen comes for a routine visit and feels at baseline.", "A 74-year-old with obesity hypoventilation comes to clinic feeling her usual self."],
  copda: ["A 66-year-old with COPD has 2 days of worsening dyspnea and is now drowsy and confused."],
  anxiety: ["A 23-year-old has a panic attack with tingling around her mouth and carpopedal spasm.", "A 30-year-old has a sudden pleuritic chest pain and tachypnea after a long flight; a PE is suspected."],
  pregnancy: ["A healthy 28-year-old at 32 weeks' pregnancy has a routine gas drawn and feels fine.", "A 57-year-old with cirrhosis comes to clinic feeling well."],
  salicylate: ["A 19-year-old took a bottle of aspirin 6 hours ago and has ringing in her ears and vomiting.", "An 80-year-old taking oil of wintergreen rubs and aspirin is confused, febrile and breathing fast."],
  sepsisRAl: ["A 71-year-old with pneumonia and sepsis is breathing 34 times a minute. Lactate 6."],
  vomitDka: ["A 19-year-old with type 1 diabetes has vomited for 3 days and has glucose 560 with ketones."],
  diarrheaLactic: ["A 64-year-old with severe infectious diarrhea is now hypotensive with a lactate of 6."],
  pneumoDka: ["A 50-year-old with type 2 diabetes on an SGLT2 inhibitor has ketoacidosis and is now drowsy after IV lorazepam (Ativan)."],
  malkOpi: ["A 62-year-old who has vomited for days is also very sedated after taking his oxycodone (Roxicodone) extra doses."],
  malkAnx: ["A 70-year-old on a thiazide with cirrhosis and vomiting is anxious and breathing fast."],
  racMac: ["A 45-year-old in cardiac arrest is being bagged after return of circulation. Lactate 8."]
};
function bmp(h, ag) { const na = ri(134, 142); return { na, cl: na - h - ag }; }
function metAcidCase(key, story, opts) {
  // opts: { h: [lo, hi], dd: target ratio or null (NAGMA), resp: 0 adequate | +1 resp acidosis | -1 resp alkalosis, osm: gap }
  let h, c, ag, p, tries = 0;
  do {
    h = ri(opts.h[0], opts.h[1]);
    const exp = 1.5 * h + 8;
    c = Math.round(opts.resp === 0 ? exp + ri(-1, 1) : opts.resp > 0 ? exp + ri(7, 12) : exp - ri(5, 7));
    ag = opts.dd == null ? ri(8, 12) : Math.round(12 + opts.dd * (24 - h));
    p = ph(h, c);
  } while ((p >= 7.4 || c < 12) && tries++ < 200);
  const b = bmp(h, ag), exp = 1.5 * h + 8;
  let stem = story + " ABG pH " + f2(p) + ", pCO2 " + c + ", HCO3 " + h + ". Na " + b.na + ", Cl " + b.cl;
  let glu = 0, bun = 0, meas = 0;
  if (opts.osm != null) { glu = ri(90, 140); bun = ri(12, 30); const calc = 2 * b.na + glu / 18 + bun / 2.8; meas = Math.round(calc + opts.osm); stem += ", glucose " + glu + ", BUN " + bun + ", measured osm " + meas; }
  stem += ".";
  const st = stem, dd = (ag - 12) / (24 - h);
  if (R() < 0.5) primaryQ(st, p, "Metabolic acidosis", h, c);
  Q("o5-1", st + " What is the anion gap?", String(ag), nearNums(ag, ag > 14 ? 6 : 4, String).concat([String(b.na - b.cl)]),
    "AG = Na − (Cl + HCO3) = " + b.na + " − (" + b.cl + " + " + h + ") = " + ag + ". " + (ag > 12 ? "Above 12, so this is an anion gap metabolic acidosis." : "12 or less, so this is a non-anion gap (hyperchloremic) metabolic acidosis."));
  const verdict = opts.resp === 0 ? "within ± 2, so compensation is appropriate" : opts.resp > 0 ? "higher, so a respiratory acidosis is added" : "lower, so a respiratory alkalosis is added";
  Q("o7-6", st + " Using Winters' formula, what is the expected pCO2, and what does the measured value mean?",
    f1(exp) + "; the measured " + c + " is " + verdict,
    [0, 1, -1].filter((r) => r !== opts.resp).map((r) => f1(exp) + "; the measured " + c + " is " + (r === 0 ? "within ± 2, so compensation is appropriate" : r > 0 ? "higher, so a respiratory acidosis is added" : "lower, so a respiratory alkalosis is added"))
      .concat([f1(exp + 6) + "; the measured " + c + " is within ± 2, so compensation is appropriate"]),
    "Winters: expected pCO2 = 1.5 × " + h + " + 8 = " + f1(exp) + " (± 2). The measured " + c + " is " + verdict + ".");
  if (ag > 12) {
    const kind = dd > 2 ? "a concomitant metabolic alkalosis" : dd < 1 ? "a concomitant NAGMA" : "a pure anion gap acidosis";
    const others = ["a concomitant metabolic alkalosis", "a concomitant NAGMA", "a pure anion gap acidosis"].filter((x) => x !== kind);
    Q("o5-16", st + " What is the delta-delta, and what does it mean?", f1(dd) + ": " + kind,
      [f1(dd) + ": " + others[0], f1(dd) + ": " + others[1], f1(dd > 2 ? dd / 3 : dd + 1.5) + ": " + kind],
      "Delta-delta = (" + ag + " − 12)/(24 − " + h + ") = " + (ag - 12) + "/" + (24 - h) + " = " + f1(dd) + ". " +
      (dd > 2 ? "Over 2 means the HCO3 is higher than the gap explains, so a metabolic alkalosis is hiding." : dd < 1 ? "Under 1 means the HCO3 fell more than the gap explains, so a NAGMA is also present." : "Between 1 and 2 means the gap accounts for the whole fall in HCO3: a pure AGMA."));
  }
  if (opts.osm != null) {
    const calc = 2 * b.na + glu / 18 + bun / 2.8, gap = meas - calc;
    Q("o5-15", st + " What is the osmolar gap?", "About " + Math.round(gap) + (gap > 10 ? " (elevated)" : " (not elevated)"),
      ["About " + Math.round(gap + 9) + (gap + 9 > 10 ? " (elevated)" : " (not elevated)"), "About " + Math.max(0, Math.round(gap - 9)) + (gap - 9 > 10 ? " (elevated)" : " (not elevated)"), "About " + Math.round(meas - 2 * b.na) + " (elevated)"],
      "Calculated osm = 2 × " + b.na + " + " + glu + "/18 + " + bun + "/2.8 ≈ " + Math.round(calc) + ". Gap = " + meas + " − " + Math.round(calc) + " ≈ " + Math.round(gap) + (gap > 10 ? ", above 10, which points to a toxic alcohol such as methanol or ethylene glycol." : ", 10 or less, so no toxic alcohol is suggested."));
  }
  finalQ("o7-12", st, key, "Low pH and low HCO3 make a metabolic acidosis with an anion gap of " + ag + (ag > 12 ? " (delta-delta " + f1(dd) + (dd > 2 ? ", above 2, so a metabolic alkalosis is hiding too" : dd < 1 ? ", below 1, so a NAGMA is mixed in" : ", between 1 and 2, so the gap acidosis is pure") + ")" : " (normal, so a NAGMA)") + ". Winters predicts " + f1(exp) + " and the pCO2 is " + c + ", " + verdict + ".");
}
function metAlkCase(key, story, resp) {
  let h, c, p, t = 0;
  do { h = ri(31, 42); const e = 40 + 0.7 * (h - 24); c = Math.round(resp === 0 ? e + ri(-1, 1) : resp > 0 ? e + ri(7, 12) : e - ri(8, 12)); p = ph(h, c); } while ((p <= 7.4) && t++ < 200);
  const e = 40 + 0.7 * (h - 24);
  const st = story + " ABG pH " + f2(p) + ", pCO2 " + c + ", HCO3 " + h + ".";
  const verdict = resp === 0 ? "within ± 2, so compensation is appropriate" : resp > 0 ? "higher, so a respiratory acidosis is added" : "lower, so a respiratory alkalosis is added";
  if (R() < 0.6) primaryQ(st, p, "Metabolic alkalosis", h, c);
  Q("o7-7", st + " What is the expected pCO2, and what does the measured value mean?", f1(e) + "; the measured " + c + " is " + verdict,
    [0, 1, -1].filter((r) => r !== resp).map((r) => f1(e) + "; the measured " + c + " is " + (r === 0 ? "within ± 2, so compensation is appropriate" : r > 0 ? "higher, so a respiratory acidosis is added" : "lower, so a respiratory alkalosis is added"))
      .concat([f1(1.5 * h + 8) + "; the measured " + c + " is within ± 2, so compensation is appropriate"]),
    "Metabolic alkalosis: expected pCO2 = 40 + 0.7 × (" + h + " − 24) = " + f1(e) + " (± 2). Winters is only for metabolic acidosis. The measured " + c + " is " + verdict + ".");
  finalQ("o7-12", st, key, "High pH with a high HCO3 is a metabolic alkalosis; expected pCO2 = 40 + 0.7 × " + (h - 24) + " = " + f1(e) + ". The measured " + c + " is " + verdict + ".");
}
function respAcidCase(key, story, mode) {
  // mode: "acute" | "chronic" | "malk" (acute story, HCO3 high) | "mac" (HCO3 below acute)
  let c, h, p, t = 0;
  do {
    c = ri(58, 82); const up = (c - 40) / 10;
    h = Math.round(mode === "acute" ? 24 + up + ri(-1, 1) : mode === "chronic" ? 24 + 4 * up + ri(-1, 1) : mode === "malk" ? 24 + up + ri(4, 6) : 24 + up - ri(5, 8));
    p = ph(h, c);
  } while ((p >= 7.4 || (mode === "chronic" && p < 7.3) || h < 10) && t++ < 300);
  const up = (c - 40) / 10, ea = 24 + up, ec = 24 + 4 * up;
  const st = story + " ABG pH " + f2(p) + ", pCO2 " + c + ", HCO3 " + h + ".";
  if (R() < 0.6) primaryQ(st, p, "Respiratory acidosis", h, c);
  if (mode === "chronic") Q("o7-8", st + " What HCO3 does chronic compensation predict?", f1(ec), [f1(ea), f1(ec + 4), f1(24)],
    "Chronic respiratory acidosis: HCO3 rises 4 per 10 above 40. pCO2 is up " + (c - 40) + ", so 24 + " + f1(4 * up) + " = " + f1(ec) + ", and the measured " + h + " fits within ± 2.");
  else Q("o7-8", st + " What HCO3 does acute compensation predict, and what does the measured value mean?",
    f1(ea) + "; the measured " + h + " is " + (mode === "acute" ? "within ± 2, so compensation is appropriate" : mode === "malk" ? "too high, so a metabolic alkalosis is added" : "too low, so a metabolic acidosis is added"),
    [f1(ea) + "; the measured " + h + " is " + (mode !== "acute" ? "within ± 2, so compensation is appropriate" : "too high, so a metabolic alkalosis is added"),
      f1(ec) + "; the measured " + h + " is within ± 2, so compensation is appropriate", f1(ea) + "; the measured " + h + " is " + (mode === "mac" ? "too high, so a metabolic alkalosis is added" : "too low, so a metabolic acidosis is added")],
    "Acute respiratory acidosis: HCO3 rises 1 per 10 above 40, so 24 + " + f1(up) + " = " + f1(ea) + " (± 2). The measured " + h + (mode === "acute" ? " fits." : mode === "malk" ? " is clearly higher, so a metabolic alkalosis sits on top." : " is lower than even acute compensation, so a metabolic acidosis is also present."));
  finalQ("o7-12", st, key, "pCO2 " + c + " with a low pH is a respiratory acidosis. Acute compensation predicts HCO3 " + f1(ea) + " and chronic " + f1(ec) + "; the measured " + h + " in this " + (mode === "chronic" ? "asymptomatic patient with a near-normal pH fits chronic." : "acutely ill patient " + (mode === "acute" ? "fits acute." : mode === "malk" ? "is too high, so a metabolic alkalosis is added." : "is too low, so a metabolic acidosis is added.")));
}
function respAlkCase(key, story, mode) {
  let c, h, p, t = 0;
  do {
    c = ri(18, 30); const dn = (40 - c) / 10;
    h = Math.round(mode === "acute" ? 24 - 2 * dn + ri(-1, 1) : mode === "chronic" ? 24 - 4 * dn + ri(-1, 1) : mode === "mac" ? 24 - 2 * dn - ri(5, 7) : 24 - 2 * dn + ri(5, 8));
    p = ph(h, c);
  } while ((p <= 7.4 || (mode === "chronic" && p > 7.5) || h < 8 || (mode === "chronic" && (40 - c) / 10 * 2 < 4)) && t++ < 300);
  const dn = (40 - c) / 10, ea = 24 - 2 * dn, ec = 24 - 4 * dn;
  const st = story + " ABG pH " + f2(p) + ", pCO2 " + c + ", HCO3 " + h + ".";
  if (R() < 0.6) primaryQ(st, p, "Respiratory alkalosis", h, c);
  if (mode === "chronic") Q("o7-9", st + " What HCO3 does chronic compensation predict?", f1(ec), [f1(ea), f1(ec - 4), f1(24)],
    "Chronic respiratory alkalosis: HCO3 falls 4 per 10 below 40. pCO2 is down " + (40 - c) + ", so 24 − " + f1(4 * dn) + " = " + f1(ec) + ", and the measured " + h + " fits within ± 2.");
  else Q("o7-9", st + " What HCO3 does acute compensation predict, and what does the measured value mean?",
    f1(ea) + "; the measured " + h + " is " + (mode === "acute" ? "within ± 2, so compensation is appropriate" : mode === "mac" ? "too low, so a metabolic acidosis is added" : "too high, so a metabolic alkalosis is added"),
    [f1(ea) + "; the measured " + h + " is " + (mode !== "acute" ? "within ± 2, so compensation is appropriate" : "too low, so a metabolic acidosis is added"),
      f1(ec) + "; the measured " + h + " is within ± 2, so compensation is appropriate", f1(ea) + "; the measured " + h + " is " + (mode === "malk" ? "too low, so a metabolic acidosis is added" : "too high, so a metabolic alkalosis is added")],
    "Acute respiratory alkalosis: HCO3 falls 2 per 10 below 40, so 24 − " + f1(2 * dn) + " = " + f1(ea) + " (± 2). The measured " + h + (mode === "acute" ? " fits." : mode === "mac" ? " is clearly lower, so a metabolic acidosis is also present." : " is clearly higher, so a metabolic alkalosis is also present."));
  finalQ("o7-12", st, key, "pCO2 " + c + " with a high pH is a respiratory alkalosis. Acute compensation predicts HCO3 " + f1(ea) + " and chronic " + f1(ec) + "; the measured " + h + (mode === "chronic" ? " in a patient with no acute illness fits chronic." : mode === "acute" ? " fits acute." : mode === "mac" ? " is too low, so a metabolic acidosis is added." : " is too high, so a metabolic alkalosis is added."));
}
const PART2_CASES = [
  () => metAcidCase("agma", STORY.dka[0], { h: [9, 14], dd: 1.4, resp: 0 }),
  () => metAcidCase("agma", STORY.lactic[0], { h: [12, 17], dd: 1.2, resp: 0 }),
  () => metAcidCase("agma", STORY.meth[0], { h: [10, 15], dd: 1.5, resp: 0, osm: 28 }),
  () => metAcidCase("agma", STORY.eg[0], { h: [9, 14], dd: 1.3, resp: 0, osm: 35 }),
  () => metAcidCase("agma", STORY.uremia[0], { h: [14, 18], dd: 1.1, resp: 0, osm: 4 }),
  () => metAcidCase("agmaAlk", STORY.vomitDka[0], { h: [15, 19], dd: 3, resp: 0 }),
  () => metAcidCase("agmaAlk", STORY.vomit[1] + " He also has alcoholic ketoacidosis.", { h: [16, 19], dd: 2.8, resp: 0 }),
  () => metAcidCase("agmaNag", STORY.diarrheaLactic[0], { h: [9, 13], dd: 0.5, resp: 0 }),
  () => metAcidCase("agmaNag", STORY.dka[1] + " She has also had 3 days of diarrhea.", { h: [8, 12], dd: 0.6, resp: 0 }),
  () => metAcidCase("agmaRAc", STORY.pneumoDka[0], { h: [11, 15], dd: 1.4, resp: 1 }),
  () => metAcidCase("agmaRAc", STORY.racMac[0], { h: [13, 17], dd: 1.3, resp: 1 }),
  () => metAcidCase("agmaRAl", STORY.salicylate[0], { h: [13, 17], dd: 1.5, resp: -1 }),
  () => metAcidCase("agmaRAl", STORY.salicylate[1], { h: [12, 16], dd: 1.3, resp: -1 }),
  () => metAcidCase("nagma", STORY.diarrhea[0], { h: [12, 17], dd: null, resp: 0 }),
  () => metAcidCase("nagma", STORY.diarrhea[1], { h: [13, 18], dd: null, resp: 0 }),
  () => metAcidCase("nagma", STORY.rta[0], { h: [14, 18], dd: null, resp: 0 }),
  () => metAcidCase("agma", STORY.lactic[1], { h: [11, 15], dd: 1.6, resp: 0 }),
  () => metAcidCase("agma", STORY.meth[1], { h: [9, 13], dd: 1.2, resp: 0, osm: 31 }),
  () => metAlkCase("malk", STORY.vomit[0], 0),
  () => metAlkCase("malk", STORY.diuretic[0], 0),
  () => metAlkCase("malk", STORY.vomit[1], 0),
  () => metAlkCase("malkRAc", STORY.malkOpi[0], 1),
  () => metAlkCase("malkRAl", STORY.malkAnx[0], -1),
  () => respAcidCase("racA", STORY.opioid[0], "acute"),
  () => respAcidCase("racA", STORY.opioid[1], "acute"),
  () => respAcidCase("racA", STORY.copda[0], "acute"),
  () => respAcidCase("racC", STORY.copdc[0], "chronic"),
  () => respAcidCase("racC", STORY.copdc[1], "chronic"),
  () => respAcidCase("racMalk", "A 52-year-old with myasthenia gravis in crisis has also vomited for 3 days and is weak and dry.", "malk"),
  () => respAcidCase("racMac", STORY.racMac[0].replace("45-year-old", "61-year-old"), "mac"),
  () => respAlkCase("ralA", STORY.anxiety[0], "acute"),
  () => respAlkCase("ralA", STORY.anxiety[1], "acute"),
  () => respAlkCase("ralC", STORY.pregnancy[0], "chronic"),
  () => respAlkCase("ralC", STORY.pregnancy[1], "chronic"),
  () => respAlkCase("ralMac", STORY.sepsisRAl[0], "mac"),
  () => respAlkCase("ralMac", "A 26-year-old who took many aspirin tablets is breathing very fast; her gap is wide.", "mac"),
  () => respAlkCase("ralMalk", "A 44-year-old with a head injury is hyperventilating and has also vomited repeatedly.", "malk"),
  () => metAcidCase("agma", STORY.dka[1], { h: [7, 11], dd: 1.7, resp: 0 }),
  () => metAcidCase("agma", STORY.eg[1], { h: [10, 14], dd: 1.4, resp: 0, osm: 26 }),
  () => metAcidCase("nagma", "A 36-year-old receiving large volumes of normal saline after surgery has a falling bicarbonate.", { h: [16, 19], dd: null, resp: 0 }),
  () => metAlkCase("malk", "A 39-year-old with bulimia has been inducing vomiting several times a day.", 0),
  () => respAcidCase("racA", "A 33-year-old drank heavily and took alprazolam (Xanax); she is hard to rouse with shallow breathing.", "acute"),
  () => respAlkCase("ralA", "A 50-year-old in severe pain from a kidney stone is breathing fast.", "acute")
];
PART2_CASES.forEach((f) => f());

const body = out.map((q) => "    Q(" + [q.sub, q.kind, q.prompt, q.answer].map((x) => JSON.stringify(x)).join(", ") + ",\n      " + JSON.stringify(q.wrong) + ",\n      " + JSON.stringify(q.why) + ")").join(",\n");
const file = "/* GENERATED by scripts/build-exam-review2-acid-base.cjs: do not hand-edit. Exam review 2, Acid-Base (Lark): math only,\n   in the style of his application example questions (part 1 = his 10 cases, part 2 = generated). Only APPEND parts. */\n(function () {\n  \"use strict\";\n  var Q = ExamReview2.Q;\n  ExamReview2.lecture(\"acid-base\", [\n" + body + "\n  ]);\n})();\n";
fs.writeFileSync(path.join(__dirname, "..", "data", "exam-review2-acid-base.js"), file);
console.log(out.length + " questions written");
