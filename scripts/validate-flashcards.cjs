#!/usr/bin/env node
/* Validates the GU Flashcards data: files load, ids unique, fields filled, tags give enough wrong choices,
   lecture ids exist, no duplicate fronts in a lecture. Usage: node scripts/validate-flashcards.cjs */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const srcs = [...html.matchAll(/<script src="(data\/flashcards[^"?]*\.js)/g)].map(m => m[1]);
const ctx = { window: {}, console };
vm.createContext(ctx);
let errors = 0;
const err = m => { errors += 1; console.error("✗ " + m); };
if (!srcs.length || srcs[0] !== "data/flashcards.js") err("index.html must load data/flashcards.js before the lecture files");
const onDisk = fs.readdirSync(path.join(root, "data")).filter(f => /^flashcards-.*\.js$/.test(f)).map(f => "data/" + f);
onDisk.forEach(f => { if (!srcs.includes(f)) err(f + " is not loaded in index.html"); });
ctx.window.window = ctx.window;
srcs.forEach(src => { vm.runInContext("var window = this.window; var Flashcards = window.Flashcards;" + fs.readFileSync(path.join(root, src), "utf8"), ctx, { filename: src }); });
vm.runInContext(fs.readFileSync(path.join(root, "gu-flashcards.js"), "utf8"), ctx, { filename: "gu-flashcards.js" });
// Lecture ids for the Learn/Test/Apply link.
const idx = { window: {} }; vm.createContext(idx);
vm.runInContext(fs.readFileSync(path.join(root, "data/lectures-index.js"), "utf8"), idx);
const lectureIds = new Set(idx.window.GU_LECTURE_LIST.map(l => l.id));
const data = ctx.window.GU_FLASHCARDS, H = ctx.window.GUFlashHelpers;
const ids = new Set(); let total = 0;
const kinds = { fact: 0, cause: 0, vs: 0 };
data.lectures.forEach(lec => {
  if (!lectureIds.has(lec.lecture)) err(lec.id + ": lecture '" + lec.lecture + "' is not in lectures-index.js");
  ["id", "title", "short", "by"].forEach(k => { if (!lec[k]) err(lec.id + ": missing " + k); });
  const setIds = new Set(), fronts = new Map(), tagBacks = new Map();
  let n = 0, kc = { fact: 0, cause: 0, vs: 0 };
  lec.sets.forEach(s => {
    if (setIds.has(s.id)) err(lec.id + ": duplicate set id " + s.id); setIds.add(s.id);
    if (!/^s\d+[a-z]?$/.test(s.id)) err(lec.id + ": set id " + s.id + " should look like s1");
    if (!s.title || !s.lo) err(lec.id + "|" + s.id + ": missing title or lo");
    if (s.cards.length < 3) err(lec.id + "|" + s.id + ": fewer than 3 cards");
    s.cards.forEach(c => {
      n += 1; kc[c.kind] += 1; kinds[c.kind] += 1;
      if (ids.has(c.id)) err("duplicate card id " + c.id); ids.add(c.id);
      ["tag", "front", "back", "why"].forEach(k => { if (!c[k] || typeof c[k] !== "string") err(c.id + ": missing " + k); });
      if (c.front && !/[?:.]$/.test(c.front.trim())) err(c.id + ": front should end with ? (" + c.front + ")");
      if (c.back && c.back.length > 140) err(c.id + ": answer over 140 characters, keep it short (" + c.back.length + ")");
      if (c.why && c.why.length > 240) err(c.id + ": why over 240 characters (" + c.why.length + ")");
      if (c.why && c.back && c.why.trim().toLowerCase() === c.back.trim().toLowerCase()) err(c.id + ": why just repeats the answer");
      if (fronts.has(c.front)) err(lec.id + ": front used twice: " + c.front); fronts.set(c.front, c.id);
      if (c.wrong) {
        if (!Array.isArray(c.wrong) || c.wrong.length !== 3 || new Set(c.wrong.concat(c.back)).size !== 4) err(c.id + ": wrong must be 3 distinct answers different from the back");
      } else { if (!tagBacks.has(c.tag)) tagBacks.set(c.tag, new Set()); tagBacks.get(c.tag).add(c.back); }
    });
  });
  // Every tag must offer 3 different wrong answers, so "Pick from 4" choices are the same kind of thing.
  tagBacks.forEach((backs, tag) => { if (backs.size < 4) err(lec.id + ": tag '" + tag + "' has only " + backs.size + " different answers (needs 4): " + [...backs].join(" | ")); });
  // Every card can make 4 distinct choices.
  lec.sets.forEach(s => s.cards.forEach(c => {
    const q = H.question(c, lec);
    if (q.labels.length !== 4 || new Set(q.labels).size !== 4 || q.labels[q.correct] !== c.back) err(c.id + ": could not build 4 distinct choices");
  }));
  total += n;
  console.log("✓ " + lec.short + ": " + lec.sets.length + " sets, " + n + " cards (" + kc.fact + " facts, " + kc.cause + " cause→effect, " + kc.vs + " look-alikes)");
});
console.log((errors ? "✗ " + errors + " problem(s). " : "✓ ") + total + " cards in " + data.lectures.length + " lectures (" + kinds.fact + " facts, " + kinds.cause + " cause→effect, " + kinds.vs + " look-alikes)");
process.exit(errors ? 1 : 0);
