// Checks GU Tiers data: chunk ids, story pages (each with a known figure), remember lists, questions
// (3 distinct wrong answers, a one-sentence why), unique prompts within each lecture, and script order in index.html.
const fs = require("fs"), vm = require("vm"), path = require("path");
const root = path.join(__dirname, "..");
const ctx = { window: {} }; vm.createContext(ctx);
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
vm.runInContext(fs.readFileSync(path.join(root, "gu-figures.js"), "utf8"), ctx);
const types = new Set(ctx.window.GUFigure.types);
const files = [...html.matchAll(/src="(data\/tiers-gu[^"?]*)\?v=\d+"/g)].map((m) => m[1]);
let errors = 0, chunks = 0, pages = 0, qs = 0, filled = 0;
const bad = (m) => { errors += 1; console.error("✗ " + m); };
if (files[0] !== "data/tiers-gu.js") bad("data/tiers-gu.js must load first");
if (html.indexOf('src="' + files[files.length - 1]) > html.indexOf('src="tiers.js')) bad("tier data files must load before tiers.js");
if (html.indexOf('src="gu-figures.js') > html.indexOf('src="brain-maps.js')) bad("gu-figures.js must load before brain-maps.js");
fs.readdirSync(path.join(root, "data")).filter((f) => /^tiers-gu-.+\.js$/.test(f)).forEach((f) => { if (!files.includes("data/" + f)) bad(f + " has no script tag"); });
files.forEach((f) => vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), ctx, { filename: f }));
const T = ctx.window.GU_TIERS;
T.lectures.forEach((l) => { if (!T.titles[l]) bad(l + ": no title"); });
const figs = (f, w) => { if (!f) return; (Array.isArray(f) ? f : [f]).forEach((x) => {
  if (!types.has(x.type)) bad(w + ": unknown figure type " + x.type);
  if (x.type === "slide") { const n = String(x.n).padStart(3, "0"); if (!fs.existsSync(path.join(root, `images/${x.deck}-slides/slide-${n}.webp`))) bad(w + ": missing slide picture " + x.deck + " " + x.n); }
}); };
Object.keys(T.units).forEach((k) => {
  const u = T.units[k], ids = new Set(), prompts = new Set();
  if (!T.lectures.includes(k.split("|")[1])) bad(k + ": unknown lecture");
  if (!Array.isArray(u.chunks) || !u.chunks.length) return bad(k + ": no chunks");
  if (!u.placeholder) filled += 1;
  u.chunks.forEach((ch) => {
    const w = k + "|" + ch.id; chunks += 1;
    if (!/^[a-z0-9-]+$/.test(ch.id) || ids.has(ch.id)) bad(w + ": bad or duplicate chunk id"); ids.add(ch.id);
    if (!ch.title) bad(w + ": no title");
    if (!(ch.pages || []).length) bad(w + ": no pages");
    (ch.pages || []).forEach((p, i) => { pages += 1; if (!p.title || !p.html) bad(w + " page " + i + ": needs title and html"); if (!u.placeholder && !p.fig) bad(w + " page " + i + ": no picture"); figs(p.fig, w + " page " + i); });
    if (u.placeholder) return;
    if (!ch.goal) bad(w + ": no goal");
    if (!(ch.remember || []).length) bad(w + ": no remember list");
    if ((ch.check || []).length < 3) bad(w + ": needs at least 3 key questions");
    if (!(ch.bank || []).length) bad(w + ": needs a bank question");
    [].concat(ch.check || [], ch.bank || []).forEach((q, i) => {
      qs += 1;
      const all = [q.answer].concat(q.wrong || []);
      if ((q.wrong || []).length !== 3 || new Set(all).size !== 4) bad(w + " q" + i + ": needs 3 distinct wrong answers");
      if (!q.why || q.why.trim() === q.answer || !/[.!?)]$/.test(q.why.trim())) bad(w + " q" + i + ": needs a one-sentence why");
      if (prompts.has(q.prompt)) bad(w + ": duplicate prompt " + q.prompt); prompts.add(q.prompt);
    });
  });
});
console.log(errors ? errors + " problem(s)" : "✓ Tiers OK: " + filled + " lecture-tiers written, " + chunks + " chunks, " + pages + " pages, " + qs + " questions");
process.exit(errors ? 1 : 0);
