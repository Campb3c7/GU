#!/usr/bin/env node
/* Validates the Exam review data (data/review.js + data/review-*.js, in index.html order).
   Checks: lecture ids have coverage maps, LO numbers exist, 3 distinct wrong answers that differ from the answer,
   non-empty prompt/why, no repeated prompt within a lecture, patient steps complete.
   Prints per-lecture counts and warns when the right answer is much longer than every wrong one. */
const fs = require("fs"), vm = require("vm"), path = require("path");
const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const ctx = {}; ctx.window = ctx; ctx.console = console; vm.createContext(ctx);
const srcs = [...html.matchAll(/<script src="([^"?]+)/g)].map(m => m[1])
  .filter(s => s === "data/questions-hub.js" || /^data\/coverage-/.test(s) || s === "data/review.js" || /^data\/review-/.test(s));
if (!srcs.includes("data/questions-hub.js")) srcs.unshift("data/questions-hub.js");
for (const s of srcs) vm.runInContext(fs.readFileSync(path.join(root, s), "utf8"), ctx, { filename: s });
const onDisk = fs.readdirSync(path.join(root, "data")).filter(f => /^review-.*\.js$/.test(f)).map(f => "data/" + f);
let errors = 0, warns = 0;
const err = m => { errors++; console.error("ERROR " + m); };
const warn = m => { warns++; if (process.argv.includes("-v")) console.warn("warn  " + m); };
onDisk.forEach(f => { if (!srcs.includes(f)) err(f + " is not loaded in index.html"); });
const cov = {}; ctx.GU_QUESTIONS.lectures.forEach(L => cov[L.id] = L);
const reg = ctx.GU_REVIEW;
function checkQ(where, q, seen, L, needLo) {
  if (!q.prompt || !q.answer || !q.why) err(where + " missing prompt/answer/why");
  if (!Array.isArray(q.wrong) || q.wrong.length !== 3) err(where + " needs exactly 3 wrong answers");
  else {
    const all = [q.answer, ...q.wrong].map(x => String(x).trim().toLowerCase());
    if (new Set(all).size !== 4) err(where + " has a repeated choice");
    const maxW = Math.max(...q.wrong.map(w => String(w).length));
    if (String(q.answer).length > 1.8 * maxW + 10) warn(where + " answer much longer than the wrong ones: " + q.prompt.slice(0, 60));
  }
  const key = (q.prompt || "").trim().toLowerCase();
  if (seen.has(key)) err(where + " repeats a prompt: " + q.prompt.slice(0, 80)); seen.add(key);
  if (q.lo && L && !L.objectives.some(o => o.n === q.lo)) err(where + " tags LO " + q.lo + " which does not exist");
}
let grand = 0;
for (const id of reg.order) {
  const R = reg.lectures[id], L = cov[id];
  if (!L) { err("review lecture " + id + " has no coverage map"); continue; }
  const seen = new Set(); let n = 0;
  Object.keys(R.lo).forEach(k => {
    if (!L.objectives.some(o => o.n === +k)) err(id + " LO " + k + " does not exist");
    R.lo[k].forEach((q, i) => { checkQ(id + "|lo" + k + "|" + i, q, seen, L); n++; });
  });
  ["tx", "wu", "lhf"].forEach(s => R[s].forEach((q, i) => { checkQ(id + "|" + s + "|" + i, q, seen, L); n++; }));
  let steps = 0;
  R.pts.forEach((p, i) => {
    if (!p.title || !p.stem || !p.steps || p.steps.length < 3) err(id + "|pt|" + i + " needs title, stem and 3+ steps");
    (p.steps || []).forEach((s, j) => {
      if (!s.label) err(id + "|pt|" + i + "|" + j + " missing label");
      checkQ(id + "|pt|" + i + "|" + j, s, new Set(), L); steps++;
    });
  });
  const missing = L.objectives.filter(o => !(R.lo[o.n] || []).length).map(o => o.n);
  const per = L.objectives.map(o => (R.lo[o.n] || []).length);
  console.log(`${id}: ${n} questions (LO ${per.reduce((a, b) => a + b, 0)}, tx ${R.tx.length}, wu ${R.wu.length}, lhf ${R.lhf.length}), ${R.pts.length} patients / ${steps} steps` +
    (missing.length ? `; LOs with no questions: ${missing.join(", ")}` : "; every LO has questions") + `; per LO min ${Math.min(...per)} max ${Math.max(...per)}`);
  grand += n + steps;
}
console.log(`total ${grand} · ${errors} errors · ${warns} length warnings${warns && !process.argv.includes("-v") ? " (-v to list)" : ""}`);
process.exit(errors ? 1 : 0);
