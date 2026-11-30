#!/usr/bin/env node
/* Checks every lecture file and data/schedule.js lecture links: unique objective ids, valid questions (4 choices, correct index in range), and that index.html loads each lecture file. */
"use strict";
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..");
global.window = {};
require(path.join(root, "data/lectures-index.js"));
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const errors = [];
let cards = 0, questions = 0;
for (const l of window.GU_LECTURE_LIST) {
  const file = "data/" + l.id + ".js";
  if (!fs.existsSync(path.join(root, file))) { errors.push(file + " is missing"); continue; }
  if (!html.includes('src="' + file + '"') && !html.includes('src="' + file + '?v=')) errors.push("index.html does not load " + file);
  require(path.join(root, file));
  const objs = (window.GU_OBJECTIVES || {})[l.id];
  if (!Array.isArray(objs)) { errors.push(l.id + ": no objectives array"); continue; }
  if (!objs.length) console.log("note: " + l.id + " has no objectives yet");
  const ids = new Set();
  objs.forEach((o) => {
    if (!/^[a-z0-9-]+$/.test(o.id)) errors.push(l.id + ": bad objective id " + o.id);
    if (ids.has(o.id)) errors.push(l.id + ": duplicate objective id " + o.id);
    ids.add(o.id);
    cards += (o.cards || []).length;
    ["test", "apply"].forEach((kind) => (o[kind] || []).forEach((q, i) => {
      questions += 1;
      const where = l.id + " " + o.id + " " + kind + "[" + i + "]";
      if (!q.prompt) errors.push(where + ": no prompt");
      if (!Array.isArray(q.choices) || q.choices.length !== 4) errors.push(where + ": needs 4 choices");
      if (!(q.correct >= 0 && q.correct < (q.choices || []).length)) errors.push(where + ": correct out of range");
      if (!q.explanation) errors.push(where + ": no explanation");
    }));
  });
}
require(path.join(root, "data/schedule.js"));
const lectureIds = new Set(window.GU_LECTURE_LIST.map((l) => l.id));
(window.GU_SCHEDULE.days || []).forEach((d) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(d.date)) errors.push("schedule: bad date " + d.date);
  (d.items || []).forEach((it) => (it.lectures || []).forEach((id) => { if (!lectureIds.has(id)) errors.push("schedule " + d.date + ": unknown lecture " + id); }));
});
if (!html.includes('src="data/schedule.js') || !html.includes('src="schedule.js')) errors.push("index.html must load data/schedule.js and schedule.js");
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
console.log("OK: " + window.GU_LECTURE_LIST.length + " lectures, " + cards + " cards, " + questions + " questions.");
