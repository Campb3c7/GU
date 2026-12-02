#!/usr/bin/env node
/* Questions hub checks: every coverage and question-batch file is loaded in index.html, lecture ids exist,
   objective/sub-objective numbers are unique and in order, slide refs point at real slides, and every question
   is tagged with existing sub-objectives, has 3 distinct wrong answers and a one-sentence why. */
"use strict";
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..");
global.window = {};
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const errors = [], warns = [];
const loads = (f) => html.includes('src="' + f + '"') || html.includes('src="' + f + '?v=');

require(path.join(root, "data/lectures-index.js"));
require(path.join(root, "data/questions-hub.js"));
global.QuestionsHub = window.QuestionsHub;
const files = fs.readdirSync(path.join(root, "data")).filter((f) => /^(coverage|questions)-.+\.js$/.test(f) && f !== "questions-hub.js");
if (!loads("data/questions-hub.js")) errors.push("index.html does not load data/questions-hub.js");
if (!loads("questions-hub.js")) errors.push("index.html does not load questions-hub.js");
const hubPos = html.indexOf('src="questions-hub.js');
files.forEach((f) => {
  const rel = "data/" + f;
  if (!loads(rel)) errors.push("index.html does not load " + rel);
  else if (html.indexOf('src="' + rel) > hubPos) errors.push(rel + " must load before questions-hub.js");
  require(path.join(root, rel));
});

// Slide counts per slide-by-slide lecture, for checking slide refs.
const slideCount = {};
fs.readdirSync(path.join(root, "data")).filter((f) => /^slide-text-.+\.js$/.test(f)).forEach((f) => require(path.join(root, "data", f)));
Object.entries(window.SLIDE_TEXT || {}).forEach(([k, v]) => { slideCount[k] = Math.max(...Object.keys(v).map(Number)); });

const reg = window.GU_QUESTIONS;
const lectureIds = new Set(window.GU_LECTURE_LIST.map((l) => l.id));
const subs = {};
let nSubs = 0, nObj = 0;
const seenLec = new Set();
reg.lectures.forEach((l) => {
  if (!lectureIds.has(l.id)) errors.push("coverage: unknown lecture " + l.id);
  if (seenLec.has(l.id)) errors.push("coverage: lecture twice " + l.id);
  seenLec.add(l.id);
  ["title", "short"].forEach((k) => { if (!l[k]) errors.push(l.id + ": no " + k); });
  const decks = l.decks || {};
  Object.values(decks).forEach((d) => { if (!(d in slideCount)) warns.push(l.id + ": deck " + d + " has no slide-text file"); });
  subs[l.id] = new Set();
  (l.objectives || []).forEach((o, i) => {
    nObj++;
    if (o.n !== i + 1) errors.push(l.id + ": objective " + o.n + " out of order (expected " + (i + 1) + ")");
    if (!o.text) errors.push(l.id + " o" + o.n + ": no text");
    if (!o.subs.length) errors.push(l.id + " o" + o.n + ": no sub-objectives");
    o.subs.forEach((u, j) => {
      nSubs++;
      const id = "o" + o.n + "-" + u.n;
      if (u.n !== j + 1) errors.push(l.id + " " + id + ": out of order");
      if (!u.text) errors.push(l.id + " " + id + ": no text");
      if (subs[l.id].has(id)) errors.push(l.id + ": duplicate " + id);
      subs[l.id].add(id);
      if (!u.slides) { warns.push(l.id + " " + id + ": no slide ref"); return; }
      u.slides.split(";").forEach((part) => {
        part = part.trim();
        const m = part.match(/^([IVX]+)\s+(.*)$/);
        const key = m ? m[1] : "";
        const deck = decks[key];
        if (deck === undefined) { errors.push(l.id + " " + id + ": slide ref deck key '" + key + "' not in decks"); return; }
        const max = slideCount[deck] || 0;
        (m ? m[2] : part).split(",").forEach((r) => {
          const nums = r.trim().split("-").map((x) => +x);
          if (nums.some((x) => !Number.isInteger(x) || x < 1)) errors.push(l.id + " " + id + ": bad slide ref '" + u.slides + "'");
          else if (max && nums.some((x) => x > max)) errors.push(l.id + " " + id + ": slide " + r.trim() + " beyond deck " + deck + " (" + max + ")");
        });
      });
    });
  });
});

let nQ = 0;
const batchIds = new Set();
reg.batches.forEach((b) => {
  const where0 = b.lecture + "|" + b.batch;
  if (!subs[b.lecture]) { errors.push(where0 + ": lecture has no coverage map"); return; }
  if (!/^[a-z0-9-]+$/.test(b.batch)) errors.push(where0 + ": bad batch id");
  if (batchIds.has(where0)) errors.push(where0 + ": batch added twice");
  batchIds.add(where0);
  const prompts = new Set();
  b.list.forEach((q, i) => {
    nQ++;
    const where = where0 + "|" + i;
    if (!Array.isArray(q.subs) || !q.subs.length) errors.push(where + ": no sub-objective tags");
    else q.subs.forEach((s) => { if (!subs[b.lecture].has(s)) errors.push(where + ": unknown sub-objective " + s); });
    if (!q.prompt) errors.push(where + ": no prompt");
    if (prompts.has(q.prompt)) errors.push(where + ": duplicate prompt in batch");
    prompts.add(q.prompt);
    if (!q.answer) errors.push(where + ": no answer");
    if (!Array.isArray(q.wrong) || q.wrong.length !== 3) errors.push(where + ": needs 3 wrong answers");
    else if (new Set([q.answer].concat(q.wrong).map((x) => String(x).trim().toLowerCase())).size !== 4) errors.push(where + ": choices not distinct");
    if (!q.why) errors.push(where + ": no why");
  });
});
// Duplicate prompts across all batches of a lecture.
const allPrompts = {};
reg.batches.forEach((b) => b.list.forEach((q, i) => {
  const k = b.lecture + "::" + q.prompt;
  if (allPrompts[k]) errors.push(b.lecture + "|" + b.batch + "|" + i + ": same prompt as " + allPrompts[k]);
  else allPrompts[k] = b.lecture + "|" + b.batch + "|" + i;
}));

warns.forEach((w) => console.log("warn: " + w));
if (errors.length) { errors.forEach((e) => console.error("ERROR: " + e)); process.exit(1); }
console.log("OK: " + reg.lectures.length + " lectures, " + nObj + " objectives, " + nSubs + " sub-objectives, " + nQ + " questions in " + reg.batches.length + " batches");
