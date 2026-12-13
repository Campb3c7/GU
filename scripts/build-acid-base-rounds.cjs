#!/usr/bin/env node
/* Builds data/questions-acid-base-rounds.js: Acid-Base "do the math" rounds (Anna, 2026-12-13: for Acid-Base she
   only needs the math: acidosis vs alkalosis, respiratory vs metabolic, compensation). Every number is computed
   from the lecture's rules (Henderson-Hasselbalch for pH, Winters, 0.7 rule, 1/4 per 10 and 2/4 per 10,
   anion gap with albumin correction, delta/delta, osmolar gap, urine anion gap).
   Each round has its own seed, so adding round N+1 never changes earlier rounds (question ids are progress keys).
   To add rounds: raise ROUNDS and run `node scripts/build-acid-base-rounds.cjs`. Never change the recipe of an
   existing round. */
"use strict";
const fs = require("fs");
const path = require("path");
const ROUNDS = 4;

function rng(seed) { let s = seed >>> 0; return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
let R = Math.random;
const ri = (a, b) => a + Math.floor(R() * (b - a + 1));
const pick = (a) => a[Math.floor(R() * a.length)];
const r0 = (x) => Math.round(x);
const ph = (hco3, pco2) => 6.1 + Math.log10(hco3 / (0.03 * pco2));
const f2 = (x) => x.toFixed(2);
function side(p) { return p < 7.35 ? "acidemia" : p > 7.45 ? "alkalemia" : p < 7.4 ? "within normal but on the acid side of 7.40, so the primary process is an acidosis" : "within normal but on the alkaline side of 7.40, so the primary process is an alkalosis"; }
const gas = (p, c, h) => "pH " + f2(p) + ", pCO2 " + c + ", HCO3 " + h;
function shuffleIn(ans, pool) { const w = pool.filter((x) => x !== ans); return w.slice(0, 3); }
function nums(ans, cands) { const out = []; cands.forEach((c) => { if (c !== ans && out.indexOf(c) < 0 && out.length < 3) out.push(c); }); return out.map(String); }

const PRIMARY = ["Metabolic acidosis", "Metabolic alkalosis", "Respiratory acidosis", "Respiratory alkalosis"];

/* ---- generators: each returns [subs, prompt, answer, wrong[3], why] ---- */
function primary() {
  const t = ri(0, 3);
  let h, c, p, why;
  if (t === 0) { h = ri(9, 18); c = r0(1.5 * h + 8) + ri(-1, 1); }
  if (t === 1) { h = ri(31, 40); c = r0(40 + 0.7 * (h - 24)) + ri(-1, 1); }
  if (t === 2) { c = ri(55, 80); h = r0(24 + (c - 40) / 10) + ri(0, 1); }
  if (t === 3) { c = ri(20, 30); h = r0(24 - 2 * (40 - c) / 10); }
  p = ph(h, c);
  const acid = p < 7.4;
  const name = PRIMARY[t];
  why = "Step 1: pH " + f2(p) + " is " + side(p) + ". Step 2: " +
    (t < 2 ? "HCO3 " + h + " moved the same direction as the pH (" + (t === 0 ? "down" : "up") + "), so the primary problem is metabolic; pCO2 " + c + " moved the same way as compensation."
      : "pCO2 " + c + " moved opposite to the pH (" + (t === 2 ? "up" : "down") + "), so the primary problem is respiratory; HCO3 " + h + " is the kidneys compensating.");
  return [["o7-5", "o3-1"], "A blood gas shows " + gas(p, c, h) + ". What is the primary disorder?", name, PRIMARY.filter((x) => x !== name), why];
}
function emia() {
  const p = pick([7.18, 7.22, 7.28, 7.31, 7.33, 7.47, 7.5, 7.53, 7.57, 7.61]);
  const ans = p < 7.35 ? "Acidemia" : "Alkalemia";
  const c = p < 7.35 ? pick([25, 58, 62]) : pick([28, 47, 49]);
  const h = r0(Math.pow(10, p - 6.1) * 0.03 * c);
  return [["o7-4", "o7-5"], "pH " + f2(p) + ", pCO2 " + c + ", HCO3 " + h + ". Is this acidemia or alkalemia, and is the pH in the panic range?",
    ans + (p < 7.2 || p > 7.6 ? ", panic value" : ", not a panic value"),
    [(ans === "Acidemia" ? "Alkalemia" : "Acidemia") + ", not a panic value", (ans === "Acidemia" ? "Alkalemia" : "Acidemia") + ", panic value", ans + (p < 7.2 || p > 7.6 ? ", not a panic value" : ", panic value")],
    "Normal pH is 7.35-7.45, so " + f2(p) + " is " + ans.toLowerCase() + ". Panic values are below 7.20 or above 7.60, so this one " + (p < 7.2 || p > 7.6 ? "is" : "is not") + " a panic value."];
}
const MAC = ["Appropriately compensated metabolic acidosis", "Metabolic acidosis plus respiratory acidosis", "Metabolic acidosis plus respiratory alkalosis", "Metabolic acidosis plus metabolic alkalosis"];
function winters() {
  const h = ri(8, 18), exp = 1.5 * h + 8, t = ri(0, 2);
  let c = t === 0 ? r0(exp) + ri(-1, 1) : t === 1 ? r0(exp) + ri(6, 12) : r0(exp) - ri(5, 7);
  if (c < 12) c = 12;
  const p = ph(h, c), ans = MAC[t];
  return [["o7-6"], "A patient with metabolic acidosis has " + gas(p, c, h) + ". Using Winters formula, what is going on?",
    ans, MAC.filter((x) => x !== ans),
    "Winters: expected pCO2 = 1.5 × " + h + " + 8 = " + exp.toFixed(1) + " (± 2, so " + (exp - 2).toFixed(1) + " to " + (exp + 2).toFixed(1) + "). The measured pCO2 is " + c + ", " +
    (t === 0 ? "inside that range, so the lungs are compensating appropriately." : t === 1 ? "higher than expected, so the lungs are not blowing off enough CO2: a second, respiratory acidosis." : "lower than expected, so the lungs are blowing off extra CO2: a second, respiratory alkalosis.")];
}
function wintersCalc() {
  const h = ri(6, 19), exp = 1.5 * h + 8;
  const ans = (exp - 2).toFixed(0) + "-" + (exp + 2).toFixed(0);
  const w = [(h + 15 - 2) + "-" + (h + 15 + 2), (1.5 * h).toFixed(0) + "-" + (1.5 * h + 4).toFixed(0), "38-42"];
  if (Math.abs(exp % 1) > 0) { /* half values: present rounded */ }
  return [["o7-6"], "A patient's HCO3 is " + h + " from DKA. What pCO2 range shows appropriate respiratory compensation?",
    ans, nums(ans, w.concat([(exp + 4).toFixed(0) + "-" + (exp + 8).toFixed(0)])),
    "Winters formula: expected pCO2 = 1.5 × HCO3 + 8 ± 2 = 1.5 × " + h + " + 8 = " + exp.toFixed(1) + ", so about " + ans + ". A pCO2 above that range would mean an added respiratory acidosis; below it, an added respiratory alkalosis."];
}
function metAlkComp() {
  const h = ri(30, 42), exp = 40 + 0.7 * (h - 24), t = ri(0, 2);
  let c = t === 0 ? r0(exp) + ri(-1, 1) : t === 1 ? r0(exp) + ri(6, 10) : r0(exp) - ri(6, 9);
  const p = ph(h, c);
  const A = ["Appropriately compensated metabolic alkalosis", "Metabolic alkalosis plus respiratory acidosis", "Metabolic alkalosis plus respiratory alkalosis", "Respiratory acidosis with renal compensation"];
  return [["o7-7"], "A patient who has been vomiting has " + gas(p, c, h) + ". What is the interpretation?", A[t], A.filter((x) => x !== A[t]),
    "pH " + f2(p) + " with a high HCO3 is a primary metabolic alkalosis. Expected pCO2 = 40 + 0.7 × (" + h + " − 24) = " + exp.toFixed(1) + " ± 2; the measured pCO2 of " + c + " is " +
    (t === 0 ? "in range, so compensation is appropriate." : t === 1 ? "higher than expected, so there is also a respiratory acidosis." : "lower than expected, so there is also a respiratory alkalosis.")];
}
function respAcid() {
  const c = ri(55, 80), d = (c - 40) / 10, t = ri(0, 3);
  let h = t === 0 ? r0(24 + d) : t === 1 ? r0(24 + 4 * d) : t === 2 ? r0(24 + d) - ri(5, 8) : r0(24 + 4 * d) + ri(5, 8);
  const p = ph(h, c);
  const A = ["Acute respiratory acidosis", "Chronic respiratory acidosis", "Respiratory acidosis plus metabolic acidosis", "Respiratory acidosis plus metabolic alkalosis"];
  return [["o7-8"], "A patient has " + gas(p, c, h) + ". What best describes it?", A[t], A.filter((x) => x !== A[t]),
    "High pCO2 with a low pH is a primary respiratory acidosis. pCO2 is up " + (c - 40) + ", so HCO3 should be about " + r0(24 + d) + " if acute (1 per 10) or about " + r0(24 + 4 * d) + " if chronic (4 per 10). The HCO3 of " + h + " " +
    (t === 0 ? "fits acute: the kidneys haven't had days to retain bicarbonate." : t === 1 ? "fits chronic: the kidneys have had days to retain bicarbonate, as in a COPD CO2 retainer." : t === 2 ? "is lower than even acute compensation, so there is also a metabolic acidosis." : "is higher than chronic compensation allows, so there is also a metabolic alkalosis.")];
}
function respAlk() {
  const c = ri(18, 30), d = (40 - c) / 10, t = ri(0, 1);
  const h = t === 0 ? r0(24 - 2 * d) : r0(24 - 4 * d);
  const p = ph(h, c);
  const A = ["Acute respiratory alkalosis", "Chronic respiratory alkalosis", "Metabolic acidosis with compensation", "Respiratory alkalosis plus metabolic alkalosis"];
  return [["o7-9"], "A patient has " + gas(p, c, h) + ". What best describes it?", A[t], A.filter((x) => x !== A[t]),
    "Low pCO2 with a high pH is a primary respiratory alkalosis. pCO2 is down " + (40 - c) + ", so HCO3 should fall about " + r0(2 * d) + " if acute (2 per 10) or about " + r0(4 * d) + " if chronic (4 per 10). The HCO3 of " + h + " fits " + (t === 0 ? "acute" : "chronic") + ". Metabolic acidosis is wrong because the pH is high."];
}
function agCalc() {
  const na = ri(132, 145), h = ri(8, 24), ag = ri(8, 28), cl = na - h - ag;
  const ans = String(ag);
  return [["o5-1"], "Na " + na + ", Cl " + cl + ", HCO3 " + h + ". What is the anion gap?", ans, nums(ag, [ag + 4, ag - 4, na - cl, ag + h, ag + 6]),
    "Anion gap = Na − (Cl + HCO3) = " + na + " − (" + cl + " + " + h + ") = " + ag + ". Normal is 8-12, so this gap is " + (ag > 12 ? "high, pointing to an AGMA (MUDPILES/GOLDMARK)." : "normal" + (h < 22 ? ", so a metabolic acidosis here would be non-anion gap (high chloride)." : "."))];
}
function agAlb() {
  const ag = ri(7, 11), alb = pick([1.6, 2.0, 2.4, 2.8]), corr = ag + 2.5 * (4 - alb);
  const ans = corr.toFixed(0);
  return [["o5-4"], "A septic patient has an anion gap of " + ag + " and albumin " + alb.toFixed(1) + " g/dL. What is the albumin-corrected anion gap?",
    ans, nums(ans, [String(ag), (ag - 2.5 * (4 - alb)).toFixed(0), (ag + 4 - alb).toFixed(0), (corr + 5).toFixed(0)]),
    "Albumin is the main unmeasured anion, so low albumin hides a high gap. Add 2.5 for each 1 g/dL below 4: " + ag + " + 2.5 × (4 − " + alb.toFixed(1) + ") = " + corr.toFixed(1) + (corr > 12 ? ", which is actually high, so look for lactate or another anion." : ".")];
}
const DD = ["AGMA plus a non-anion gap acidosis", "Pure anion gap metabolic acidosis", "AGMA plus a metabolic alkalosis", "Respiratory alkalosis only"];
function deltaDelta() {
  const t = ri(0, 2), h = ri(8, 16), dh = 24 - h;
  const ratio = t === 0 ? pick([0.4, 0.5, 0.6, 0.7]) : t === 1 ? pick([1.2, 1.4, 1.6, 1.8]) : pick([2.4, 2.8, 3.2]);
  const ag = r0(12 + ratio * dh);
  const real = (ag - 12) / dh;
  const tt = real < 1 ? 0 : real <= 2 ? 1 : 2;
  return [["o5-16"], "A patient has an anion gap of " + ag + " and HCO3 " + h + ". What does the delta/delta show?", DD[tt], DD.filter((x) => x !== DD[tt]),
    "Delta/delta = (AG − 12)/(24 − HCO3) = (" + ag + " − 12)/(24 − " + h + ") = " + real.toFixed(1) + ". " +
    (tt === 0 ? "Under 1 means bicarbonate fell more than the gap explains, so a non-anion gap acidosis is also present." : tt === 1 ? "Between 1 and 2 means the gap explains the fall in bicarbonate: a pure AGMA." : "Over 2 means bicarbonate is higher than the gap predicts, so a metabolic alkalosis (such as vomiting) is also present.")];
}
function osm() {
  const na = ri(134, 144), glu = pick([90, 108, 126, 144, 180]), bun = pick([14, 28, 42]), etoh = 0;
  const calc = Math.round(2 * na + glu / 18 + bun / 2.8);
  const gap = pick([2, 4, 6, 18, 24, 30, 36]);
  const meas = r0(calc + gap);
  const g = meas - calc;
  const ans = g.toFixed(0);
  return [["o5-15"], "Na " + na + ", glucose " + glu + ", BUN " + bun + ", measured osmolality " + meas + ". What is the osmolar gap?", ans,
    nums(ans, [(g + 10).toFixed(0), (meas - 2 * na).toFixed(0), (g + 8).toFixed(0), (meas - na - glu / 18 - bun / 2.8).toFixed(0), (g + 16).toFixed(0)].filter((x) => +x > 0)),
    "Calculated osm = 2 × " + na + " + " + glu + "/18 + " + bun + "/2.8 = " + calc.toFixed(0) + ". Gap = " + meas + " − " + calc.toFixed(0) + " = " + ans + (g > 10 ? ", above 10, which suggests a toxic alcohol (methanol, ethylene glycol) or glycol." : ", normal (10 or less).")];
}
function uag() {
  const t = ri(0, 1), una = ri(30, 60), uk = ri(15, 40);
  const ucl = t === 0 ? una + uk + ri(10, 30) : una + uk - ri(10, 25);
  const v = una + uk - ucl;
  const A = ["GI bicarbonate loss (diarrhea)", "Renal tubular acidosis", "Anion gap acidosis from ketones", "Respiratory acidosis"];
  return [["o5-14"], "A patient with a non-anion gap acidosis has urine Na " + una + ", K " + uk + ", Cl " + ucl + ". What is the likely cause?", A[t], A.filter((x) => x !== A[t]),
    "Urine anion gap = (Na + K) − Cl = (" + una + " + " + uk + ") − " + ucl + " = " + v + ". " + (v < 0 ? "Negative means the kidneys are excreting acid as ammonium chloride normally, so bicarbonate is being lost from the gut." : "Positive means the kidneys can't excrete acid (little ammonium), which points to an RTA.")];
}
/* Full clinical cases: [subs, story, values, answer] */
function caseQ() {
  const which = ri(0, 8);
  const A = {
    agmaC: "AGMA with appropriate respiratory compensation", nagmaC: "Non-anion gap metabolic acidosis, compensated",
    alkC: "Metabolic alkalosis with appropriate compensation", copd: "Chronic respiratory acidosis", acuteRA: "Acute respiratory acidosis",
    acuteRAlk: "Acute respiratory alkalosis", asa: "AGMA plus respiratory alkalosis", dkaVom: "AGMA plus metabolic alkalosis", agmaRA: "AGMA plus respiratory acidosis"
  };
  const all = Object.values(A);
  let story, ans, na = ri(134, 142), h, c, ag, cl, why;
  const others = (a, near) => near.filter((x) => x !== a).slice(0, 3);
  if (which === 0) { h = ri(6, 12); c = r0(1.5 * h + 8); ag = ri(22, 30); story = "A 19-year-old with type 1 diabetes has vomiting, abdominal pain and deep rapid breathing; glucose 520."; ans = A.agmaC; }
  if (which === 1) { h = ri(12, 17); c = r0(1.5 * h + 8); ag = ri(8, 11); story = "A 40-year-old has had profuse watery diarrhea for 4 days."; ans = A.nagmaC; }
  if (which === 2) { h = ri(32, 38); c = r0(40 + 0.7 * (h - 24)); ag = ri(9, 12); story = "A 30-year-old has vomited for 3 days and looks dry."; ans = A.alkC; }
  if (which === 3) { c = ri(58, 70); h = r0(24 + 4 * (c - 40) / 10); ag = ri(9, 12); story = "A 68-year-old with severe COPD is at his usual baseline in clinic."; ans = A.copd; }
  if (which === 4) { c = ri(58, 75); h = r0(24 + (c - 40) / 10); ag = ri(9, 12); story = "A 25-year-old is found minimally responsive with pinpoint pupils and a respiratory rate of 6."; ans = A.acuteRA; }
  if (which === 5) { c = ri(22, 28); h = r0(24 - 2 * (40 - c) / 10); ag = ri(9, 12); story = "A 22-year-old has a panic attack with tingling around her mouth and hands."; ans = A.acuteRAlk; }
  if (which === 6) { h = ri(12, 16); c = r0(1.5 * h + 8) - ri(6, 9); ag = ri(20, 26); story = "A 45-year-old took a bottle of aspirin; she has tinnitus and is breathing fast."; ans = A.asa; }
  if (which === 7) { h = ri(16, 20); ag = 12 + r0(pick([2.5, 3]) * (24 - h)); c = r0(1.5 * h + 8); story = "A 24-year-old with DKA has been vomiting for 3 days."; ans = A.dkaVom; }
  if (which === 8) { h = ri(10, 14); c = r0(1.5 * h + 8) + ri(8, 12); ag = ri(22, 28); story = "A man in DKA took several of his roommate's benzodiazepines and is breathing slowly."; ans = A.agmaRA; }
  cl = na - h - ag;
  const p = ph(h, c);
  const near = { agmaC: [A.nagmaC, A.asa, A.agmaRA, A.dkaVom], nagmaC: [A.agmaC, A.asa, A.dkaVom], alkC: [A.copd, A.dkaVom, A.acuteRAlk], copd: [A.acuteRA, A.alkC, A.agmaRA], acuteRA: [A.copd, A.agmaRA, A.alkC],
    acuteRAlk: [A.asa, A.alkC, A.nagmaC], asa: [A.agmaC, A.acuteRAlk, A.agmaRA], dkaVom: [A.agmaC, A.alkC, A.nagmaC], agmaRA: [A.agmaC, A.acuteRA, A.asa] };
  const key = Object.keys(A).find((k) => A[k] === ans);
  const exp = 1.5 * h + 8;
  why = "pH " + f2(p) + " is " + side(p) + ". Anion gap = " + na + " − (" + cl + " + " + h + ") = " + ag + ". ";
  if (key === "agmaC" || key === "nagmaC" || key === "asa" || key === "agmaRA") why += "Winters: 1.5 × " + h + " + 8 = " + exp.toFixed(1) + " ± 2; pCO2 " + c + (Math.abs(c - exp) <= 2 ? " fits, so compensation is appropriate." : c < exp ? " is lower, so there is also a respiratory alkalosis (salicylates stimulate breathing directly)." : " is higher, so there is also a respiratory acidosis (the sedative is suppressing breathing).");
  if (key === "dkaVom") why += "Delta/delta = (" + ag + " − 12)/(24 − " + h + ") = " + ((ag - 12) / (24 - h)).toFixed(1) + ", over 2, so vomiting added a metabolic alkalosis on top of the AGMA.";
  if (key === "alkC") why += "High HCO3 means metabolic alkalosis; expected pCO2 = 40 + 0.7 × (" + h + " − 24) = " + (40 + 0.7 * (h - 24)).toFixed(1) + ", and " + c + " fits.";
  if (key === "copd") why += "pCO2 up " + (c - 40) + " with HCO3 " + h + " fits chronic compensation (4 per 10), since his kidneys have had days to hold bicarbonate.";
  if (key === "acuteRA") why += "pCO2 up " + (c - 40) + " with HCO3 only " + h + " fits acute compensation (1 per 10): opioids suppressed breathing too recently for the kidneys to respond.";
  if (key === "acuteRAlk") why += "Low pCO2 from hyperventilation with HCO3 " + h + " fits acute compensation (2 per 10).";
  const wrong = others(ans, near[key]);
  return [["o7-12", "o7-11"], story + " " + gas(p, c, h) + "; Na " + na + ", Cl " + cl + ". What is the full interpretation?", ans, wrong, why];
}

/* Round recipe: 25 questions. */
const RECIPE = [primary, primary, primary, primary, primary, emia, winters, winters, winters, wintersCalc, metAlkComp, metAlkComp, respAcid, respAcid, respAlk, respAlk,
  agCalc, agCalc, agAlb, deltaDelta, deltaDelta, osm, uag, caseQ, caseQ];

let out = "/* GENERATED by scripts/build-acid-base-rounds.cjs (Acid-Base 'do the math' rounds, Anna 2026-12-13). Do not hand-edit.\n   Kind Math; every number computed from the lecture's rules. Ids are progress keys: only add rounds. */\n(function () {\n  \"use strict\";\n  var Q = QuestionsHub.Q;\n";
const seen = new Set();
for (let r = 1; r <= ROUNDS; r++) {
  R = rng(20261213 + r * 7919);
  const list = [];
  RECIPE.forEach((g) => {
    let q, tries = 0;
    do { q = g(); tries++; } while ((seen.has(q[1]) || new Set([q[2]].concat(q[3])).size !== 4 || q[3].length !== 3) && tries < 50);
    seen.add(q[1]); list.push(q);
  });
  // spread types: interleave deterministically
  const order = list.map((q, i) => [R(), q]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
  out += "  QuestionsHub.add(\"acid-base\", \"r" + r + "\", [\n" + order.map((q) =>
    "    Q(" + JSON.stringify(q[0]) + ", " + JSON.stringify(q[1]) + ",\n      " + JSON.stringify(q[2]) + ", " + JSON.stringify(q[3]) + ",\n      " + JSON.stringify(q[4]) + ", \"Math\")").join(",\n") + "\n  ]);\n";
}
out += "})();\n";
fs.writeFileSync(path.join(__dirname, "..", "data", "questions-acid-base-rounds.js"), out);
console.log("wrote " + ROUNDS + " rounds");
