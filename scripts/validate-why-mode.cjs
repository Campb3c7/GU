/* Validates Why mode data (data/why-mode.js + data/why-<lecture>.js) against the Slide by slide lectures.
   Checks: every why key and prompt "after" is a real slide of that lecture, no empty html, prompts end with "?" or ".",
   tags balanced (rough), script tags in index.html load between data/why-mode.js and slides-study.js. */
const fs = require("fs"), path = require("path");
const R = path.join(__dirname, "..");
global.window = {};
const run = f => eval(fs.readFileSync(path.join(R, f), "utf8"));
run("data/slide-study.js"); global.SlideStudy = window.SlideStudy;
run("data/why-mode.js"); global.WhyMode = window.WhyMode;
const html = fs.readFileSync(path.join(R, "index.html"), "utf8");
let errors = 0; const err = m => { errors++; console.log("ERROR " + m); };
const order = [...html.matchAll(/<script src="([^"?]+)/g)].map(m => m[1]);
const iReg = order.indexOf("data/why-mode.js"), iSlides = order.indexOf("slides-study.js"), iEng = order.indexOf("why-mode.js");
if (iReg < 0 || iEng < 0 || iEng < iSlides) err("index.html: need data/why-mode.js before and why-mode.js after slides-study.js");
const files = fs.readdirSync(path.join(R, "data")).filter(f => /^why-.+\.js$/.test(f) && f !== "why-mode.js");
for (const f of files) {
  const i = order.indexOf("data/" + f);
  if (i < 0) err(f + " has no script tag"); else if (i < iReg || i > iSlides) err(f + " must load between data/why-mode.js and slides-study.js");
  run("data/" + f);
}
let totalWhy = 0, totalAsk = 0;
for (const id of window.WHY_MODE.order) {
  const W = window.WHY_MODE.lectures[id];
  const sf = "data/slides-" + id + ".js";
  if (!fs.existsSync(path.join(R, sf))) { err(id + ": no Slide by slide lecture"); continue; }
  const before = window.SLIDE_STUDY.lectures.length; run(sf);
  const lec = window.SLIDE_STUDY.lectures[before];
  const nums = new Set(); lec.los.forEach(lo => lo.slides.forEach(s => nums.add(s.n)));
  const tagCheck = (h, where) => {
    if (!h || !String(h).trim()) return err(where + ": empty");
    for (const t of ["p", "ol", "ul", "li", "table", "tr", "td", "th", "div", "b", "i"]) {
      const o = (h.match(new RegExp("<" + t + "[ >]", "g")) || []).length, c = (h.match(new RegExp("</" + t + ">", "g")) || []).length;
      if (o !== c) err(where + ": <" + t + "> " + o + " open vs " + c + " close");
    }
  };
  for (const k of Object.keys(W.why)) { if (!nums.has(+k)) err(id + ": why for slide " + k + " which is not in the lecture"); tagCheck(W.why[k], id + " why " + k); }
  W.ask.forEach((a, i) => {
    if (!nums.has(a.after)) err(id + "|w|" + i + ": after slide " + a.after + " not in lecture");
    if (!/[?.]$/.test(a.prompt.trim())) err(id + "|w|" + i + ": prompt should end with ? or .");
    tagCheck(a.answer, id + "|w|" + i + " answer");
  });
  const missing = [...nums].filter(n => !W.why[n]);
  console.log(`${id}: ${Object.keys(W.why).length}/${nums.size} slides with a why, ${W.ask.length} prompts` + (missing.length ? ` (no new why: ${missing.join(", ")})` : ""));
  totalWhy += Object.keys(W.why).length; totalAsk += W.ask.length;
}
console.log(`Total: ${totalWhy} whys, ${totalAsk} prompts. ${errors} errors.`);
process.exit(errors ? 1 : 0);
