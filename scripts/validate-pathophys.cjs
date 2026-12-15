// Validates the Pathophysiology section: node scripts/validate-pathophys.cjs [-v]
// Checks: every taught lecture has a list file loaded by index.html (in order, before pathophys.js),
// lecture ids exist, ids are unique within a lecture, no empty groups or names, every alias and detail
// points at real items. -v prints each lecture's count and the conditions shared across lectures.
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.join(__dirname, "..");
const verbose = process.argv.includes("-v");
// Lectures with a deck (Central Line Sim, Application Session, DDx Schema and PEARL have none).
const LECTURES = ["gu-history-physical", "mens-health-pharm", "aki", "ckd", "gu-malignancy",
  "acid-base", "glomerular-disorders", "urinary-tract", "incontinence", "neurogenic-bladder", "bph",
  "chronic-urinary-retention", "gu-emergencies", "sodium-disorders", "kidney-stones", "electrolytes"];

const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const scriptSrcs = [...html.matchAll(/<script src="([^"?]+)\?v=\d+"><\/script>/g)].map((m) => m[1]);
const extra = scriptSrcs.filter((s) => /^data\/pathophys(-detail)?-/.test(s) && !LECTURES.some((l) => s === `data/pathophys-${l}.js`));
const files = ["data/lectures-index.js", "data/pathophys.js"].concat(LECTURES.map((id) => `data/pathophys-${id}.js`), extra);

const errors = [];
const sandbox = { window: {}, console };
vm.createContext(sandbox);
files.forEach((file) => {
  const p = path.join(root, file);
  if (!fs.existsSync(p)) { errors.push(`missing file ${file}`); return; }
  vm.runInContext(fs.readFileSync(p, "utf8"), sandbox, { filename: file });
  if (file !== "data/lectures-index.js") {
    sandbox.Pathophys = sandbox.window.Pathophys;
  }
});
const reg = sandbox.window.GU_PATHOPHYS;
if (!reg) { console.error("GU_PATHOPHYS missing"); process.exit(1); }

// Load order: registry, then lists/details, then the engine.
const iReg = scriptSrcs.indexOf("data/pathophys.js"), iEng = scriptSrcs.indexOf("pathophys.js");
if (iReg < 0) errors.push("index.html does not load data/pathophys.js");
if (iEng < 0) errors.push("index.html does not load pathophys.js");
files.slice(2).forEach((f) => {
  const i = scriptSrcs.indexOf(f);
  if (i < 0) errors.push(`index.html does not load ${f}`);
  else if (i < iReg || i > iEng) errors.push(`${f} must load between data/pathophys.js and pathophys.js`);
});
if (scriptSrcs.indexOf("data/schedule.js") > iEng) errors.push("pathophys.js must load after data/schedule.js (class dates)");
["nav-pathophys", "gu-pathophys-launch", "gu-pathophys-status", "pathophys-view", "pathophys-content", "pathophys-back"].forEach((id) => {
  if (!html.includes(`id="${id}"`)) errors.push(`index.html is missing #${id}`);
});

const known = new Set((sandbox.window.GU_LECTURE_LIST || []).map((l) => l.id));
const seenLec = new Set(), allIds = new Set(), slugs = {};
let total = 0;
reg.lectures.forEach((L) => {
  if (!known.has(L.id)) errors.push(`${L.id}: not a lecture in data/lectures-index.js`);
  if (seenLec.has(L.id)) errors.push(`${L.id}: listed twice`);
  seenLec.add(L.id);
  if (!L.by) errors.push(`${L.id}: no professor (by)`);
  if (!L.groups.length) errors.push(`${L.id}: no groups`);
  const names = new Set();
  let n = 0;
  L.groups.forEach((g) => {
    if (!g.name) errors.push(`${L.id}: a group has no name`);
    if (!g.items.length) errors.push(`${L.id}: group "${g.name}" is empty`);
    g.items.forEach((it) => {
      n += 1;
      if (!it.name || !it.name.trim()) errors.push(`${L.id}: empty name in "${g.name}"`);
      if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(it.slug)) errors.push(`${it.id}: bad slug`);
      if (allIds.has(it.id)) errors.push(`${it.id}: listed twice in ${L.id} (second time in "${g.name}")`);
      allIds.add(it.id);
      const low = it.name.toLowerCase();
      if (names.has(low)) errors.push(`${L.id}: "${it.name}" listed twice`);
      names.add(low);
      const key = reg.alias[it.slug] || it.slug;
      (slugs[key] = slugs[key] || []).push(L.id);
    });
  });
  total += n;
  if (verbose) console.log(`${L.id.padEnd(28)} ${String(n).padStart(4)} conditions in ${L.groups.length} groups`);
});
LECTURES.forEach((id) => { if (!seenLec.has(id)) errors.push(`no list for lecture ${id}`); });
Object.keys(reg.alias).forEach((s) => {
  if (!Object.values(slugs).length || !reg.lectures.some((L) => L.groups.some((g) => g.items.some((it) => it.slug === s)))) {
    errors.push(`alias "${s}" matches no item`);
  }
});
Object.keys(reg.details).forEach((id) => { if (!allIds.has(id)) errors.push(`detail for unknown item ${id}`); });

// Every atlas lesson has a live timeline and rendered fallback for every stop.
let views = 0;
for (const id of allIds) {
  if (!["gu-history-physical","aki","ckd","acid-base","sodium-disorders","electrolytes"].includes(id.split("|")[0])) continue;
  const lesson = reg.details[id];
  if (!lesson || lesson.slug !== id.split("|")[1] || !(lesson.stages?.length >= 2)) {
    errors.push(id + ": missing atlas timeline");
    continue;
  }
  lesson.stages.forEach((stage, i) => {
    const asset = "atlas/stills/" + lesson.slug + "-" + i + ".webp";
    if (stage.length !== 3 || stage.some(s => !s.trim())) errors.push(id + ": incomplete stage " + i);
    if (!fs.existsSync(path.join(root, asset))) errors.push("missing " + asset);
    views++;
  });
}
if (!scriptSrcs.includes("atlas/player.js")) errors.push("missing atlas player");
if (verbose) console.log(views + " atlas views");

if (verbose) {
  const shared = Object.entries(slugs).filter(([, l]) => new Set(l).size > 1);
  console.log(`\n${shared.length} conditions appear in more than one lecture`);
  shared.forEach(([s, l]) => console.log(`  ${s}: ${[...new Set(l)].join(", ")}`));
}
console.log(`${reg.lectures.length} lectures, ${total} conditions, ${Object.keys(reg.details).length} written`);
if (errors.length) { console.error(errors.map((e) => "ERROR " + e).join("\n")); process.exit(1); }
console.log("OK");
