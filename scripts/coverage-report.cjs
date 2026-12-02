#!/usr/bin/env node
/* Coverage report for the Questions hub.
   node scripts/coverage-report.cjs                 one line per lecture (sub-objectives, gaps, questions)
   node scripts/coverage-report.cjs <lecture id>    every sub-objective of that lecture with its question count,
                                                    gaps first, so a new batch targets the least-covered points.
   Add --all to list sub-objectives in objective order instead of gaps first. */
"use strict";
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..");
global.window = {};
require(path.join(root, "data/questions-hub.js"));
global.QuestionsHub = window.QuestionsHub;
fs.readdirSync(path.join(root, "data")).filter((f) => /^coverage-.+\.js$/.test(f)).sort().forEach((f) => require(path.join(root, "data", f)));
fs.readdirSync(path.join(root, "data")).filter((f) => /^questions-.+\.js$/.test(f) && f !== "questions-hub.js").sort().forEach((f) => require(path.join(root, "data", f)));
require(path.join(root, "data/lectures-index.js"));
const reg = window.GU_QUESTIONS;
const order = window.GU_LECTURE_LIST.map((x) => x.id);
reg.lectures.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
const count = {}, batches = {};
reg.batches.forEach((b) => {
  (batches[b.lecture] = batches[b.lecture] || []).push(b.batch + " (" + b.list.length + ")");
  b.list.forEach((q) => q.subs.forEach((s) => { const k = b.lecture + "|" + s; count[k] = (count[k] || 0) + 1; }));
});
const args = process.argv.slice(2);
const id = args.find((a) => !a.startsWith("--"));
if (!id) {
  console.log("lecture".padEnd(24) + "objs  subs  gaps  questions");
  reg.lectures.forEach((l) => {
    let s = 0, g = 0, q = 0;
    l.objectives.forEach((o) => o.subs.forEach((u) => { s++; const c = count[l.id + "|o" + o.n + "-" + u.n] || 0; if (!c) g++; }));
    reg.batches.filter((b) => b.lecture === l.id).forEach((b) => { q += b.list.length; });
    console.log(l.id.padEnd(24) + String(l.objectives.length).padStart(4) + String(s).padStart(6) + String(g).padStart(6) + String(q).padStart(11));
  });
  process.exit(0);
}
const l = reg.lectures.find((x) => x.id === id);
if (!l) { console.error("No coverage map for " + id + ". Lectures: " + reg.lectures.map((x) => x.id).join(", ")); process.exit(1); }
const rows = [];
l.objectives.forEach((o) => o.subs.forEach((u) => rows.push({ id: "o" + o.n + "-" + u.n, n: count[l.id + "|o" + o.n + "-" + u.n] || 0, text: u.text, slides: u.slides, obj: o.n })));
if (!args.includes("--all")) rows.sort((a, b) => a.n - b.n || a.obj - b.obj);
console.log(l.title + ": " + rows.length + " sub-objectives, " + rows.filter((r) => !r.n).length + " with no question. Batches: " + ((batches[l.id] || []).join(", ") || "none"));
rows.forEach((r) => console.log(String(r.n).padStart(3) + "  " + r.id.padEnd(7) + " " + r.text + (r.slides ? "  [slides " + r.slides + "]" : "")));
