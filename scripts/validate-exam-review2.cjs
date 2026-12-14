#!/usr/bin/env node
/* Validates Exam review 2 (data/exam-review2*.js): every question's sub-objective exists in its lecture's coverage map,
   kind is known, 3 distinct wrong answers, a 2-4 sentence why, prompt unique in the section and not copied from the
   other GU banks (Exam review, rounds/hub, patient cases). Warns when the answer is the longest choice by 1.6x or more,
   or the longest choice in over 40% of a lecture. -v lists the warnings. */
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.join(__dirname, ".."), verbose = process.argv.includes("-v");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const src = [...html.matchAll(/<script src="([^"?]+)(?:\?v=\d+)?"><\/script>/g)].map((m) => m[1]);
const want = (f) => /^data\/(questions-hub|coverage-|exam-review2|questions-|review|cases)/.test(f);
const ctx = { window: {} }; ctx.window.window = ctx.window; vm.createContext(ctx);
let errors = 0; const err = (m) => { errors += 1; console.error("✗ " + m); };
src.filter(want).forEach((f) => {
  if (!fs.existsSync(path.join(root, f))) return err("missing file " + f);
  const code = fs.readFileSync(path.join(root, f), "utf8").replace(/\b(QuestionsHub|ExamReview2|Cases|Review)\./g, "window.$1.");
  vm.runInContext(code, ctx, { filename: f });
});
const W = ctx.window;
// Prompts already used elsewhere on the site.
const other = new Set();
const add = (p) => p && other.add(String(p).trim().toLowerCase());
(W.GU_QUESTIONS?.batches || []).forEach((b) => b.list.forEach((q) => add(q.prompt)));
(W.GU_CASES?.lectures || []).forEach((l) => l.qs.forEach((q) => add(q.prompt)));
JSON.stringify(W.GU_REVIEW || {}, (k, v) => { if (k === "prompt" || k === "q") add(v); return v; });
const KINDS = new Set(["Case", "Next step", "Work-up", "Treatment", "Mechanism", "Fact", "Classify", "Complication", "Math"]);
const cov = {}; (W.GU_QUESTIONS?.lectures || []).forEach((l) => { cov[l.id] = new Set(); l.objectives.forEach((o) => o.subs.forEach((u) => cov[l.id].add("o" + o.n + "-" + u.n))); });
const seen = new Set(); let total = 0, warns = 0;
const sentences = (s) => String(s).replace(/\b(e\.g|i\.e|vs|Dr|approx)\./g, "$1").split(/[.!?](?:\s|$)/).filter((x) => x.trim()).length;
(W.GU_EXAM_REVIEW2?.raw || []).forEach((lec) => {
  if (!cov[lec.id]) return err(lec.id + ": no coverage map with that id");
  let longest = 0;
  lec.qs.forEach((q, i) => {
    total += 1;
    const at = lec.id + "|" + i + " " + String(q.prompt).slice(0, 60);
    if (!cov[lec.id].has(q.sub)) err(at + ": unknown sub-objective " + q.sub);
    if (!KINDS.has(q.kind)) err(at + ": unknown kind " + q.kind);
    if (!Array.isArray(q.wrong) || q.wrong.length !== 3) err(at + ": needs 3 wrong answers");
    else if (new Set([q.answer, ...q.wrong].map((x) => String(x).toLowerCase())).size !== 4) err(at + ": duplicate choices");
    const n = sentences(q.why); if (n < 2 || n > 4) err(at + ": why has " + n + " sentences (want 2-4)");
    const key = String(q.prompt).trim().toLowerCase();
    if (seen.has(key)) err(at + ": prompt repeated in Exam review 2"); seen.add(key);
    if (other.has(key)) err(at + ": prompt copied from another bank");
    const lens = (q.wrong || []).map((x) => String(x).length), al = String(q.answer).length, mx = Math.max(...lens);
    if (al > mx) longest += 1;
    if (al >= 1.6 * mx && al - mx > 12) { warns += 1; if (verbose) console.warn("! " + at + ": answer much longer than the wrong choices (" + al + " vs " + mx + ")"); }
  });
  const share = lec.qs.length ? longest / lec.qs.length : 0;
  if (share > 0.4) { warns += 1; console.warn("! " + lec.id + ": answer is the longest choice in " + Math.round(share * 100) + "% of questions"); }
  console.log("  " + lec.id + ": " + lec.qs.length + " questions, answer longest in " + Math.round(share * 100) + "%");
});
// Build must resolve every question to an LO.
const built = W.ExamReview2.build();
built.lectures.forEach((l) => l.qs.forEach((q, i) => { if (q.concept === "other") err(l.id + "|" + i + ": no LO"); }));
console.log((errors ? "✗ " : "✓ ") + total + " questions, " + errors + " errors, " + warns + " warnings" + (warns && !verbose ? " (-v to list)" : ""));
process.exit(errors ? 1 : 0);
