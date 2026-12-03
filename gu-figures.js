/* GU figure kit (2026-12-03): every picture on the Tiers story pages (and brain-map boxes with `fig`).
   window.GUFigure = { render(f), bind(container), ownCaption(f), types }. Drawn here, no images, except `slide`.
   Generic types (same shapes as pasem2's Cardio 3 kit):
     tiles {items: [[icon, title, text]], hi}          flow {steps, hi, vertical}        cycle {nodes, center}
     grid {cols, rows, hiCol}                          quad {x:[l,r], y:[t,b], cells: [[title, text, tone] x4], hi}
     eq {terms: [[name, arrow, sub, hi] | "=" | "×"]}  bars {items: [[label, 0-100, shown, tone]], note}
     line {points: [[label, value, shown?]], max, unit, xlabel, ylabel, band: [lo, hi, text], tone, note}
     meter {label, value, pin, unit, min (default 0), max, bands: [[upTo, text, tone, outlined?]]}
     ladder {steps: [[label, text, tone]], hi, note}   vs {a: [title, tone, [lines]], b: [...], mid}
     patient {icon, name, line, chips: [[label, value, tone]]}
     slider {label, min, max, step, value, unit, bands: [[upTo|null, title, text, tone, scaleText?]], caption}  (interactive)
     monitor {bp, hr, uo, extra: [[name, value, unit]]}  a bedside vitals monitor
     slide {deck, n, alt}   a real lecture slide picture from images/<deck>-slides/slide-NNN.webp
   GU types:
     nephron {hi: [glom|pct|dlh|tal|dct|cd], sites: [[segment, title, sub]], names: false}
     glom {aff: tight|normal|wide, eff: tight|normal|wide, affNote, effNote}   two taps: pressure and GFR follow
     barrier {hi: endo|gbm|podo, leak: rbc|protein|both}                       the 3-layer filtration barrier
     tract {sex: m|f, hi: [kidney|ureter|bladder|urethra|prostate], block: outlet|left|right|both, narrow, ascend, stone: [left|right|bladder]}
     kidney {hi: cortex|medulla|calyx|pelvis|ureter|hilum}                     a kidney cut in half
     axis {brk: primary|secondary|tubule}                                      hypothalamus → pituitary → testis
     labs {title, rows: [[name, value, flag hi|lo|ok|crit, note]]}             a lab or urinalysis report
     abg {ph, co2, hco3, read}                                                 an ABG with arrows
     kwave {stage: normal|peaked|flatp|wide|sine|lowk}                         potassium on the EKG
     kdigo {g: G1|G2|G3a|G3b|G4|G5, a: A1|A2|A3}                               the CKD heat map
     body {pins: [[spot, label, tone]], sex}   spots: brain, eyes, mouth, neck, heart, lungs, liver, stomach,
                                               kidneyL, kidneyR, flankL, flankR, bladder, groinL, groinR, genitals, hands, legs, feet, skin, bones
     hernia {hi: direct|indirect|femoral}                                      the right groin with rings, ligament, vessels
     erect {hi: [no|cgmp|pde|pde5|nitrate|pge|camp|alprost|relax|fill|erect]}  the two erection pathways and where ED drugs act */
(function () {
  "use strict";
  var uid = 0;
  function esc(v) { return String(v == null ? "" : v).replace(/[&<>'"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[c]; }); }
  function f1(n) { return Number(n).toFixed(1); }
  function has(list, k) { return [].concat(list || []).indexOf(k) >= 0; }
  function isHi(hi, i) { return hi === i || (Array.isArray(hi) && hi.indexOf(i) >= 0); }
  function arrowDefs(id, cls) { return '<defs><marker id="' + id + '" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" class="' + (cls || "sx-arrowhead") + '"/></marker></defs>'; }
  var F = {};

  /* ======================= generic ======================= */
  F.tiles = function (f) {
    return '<div class="sx-tiles">' + f.items.map(function (t, i) {
      return '<div class="sx-tile' + (isHi(f.hi, i) ? " sx-hi" : "") + '"><span class="sx-tile-icon">' + t[0] + '</span><strong>' + t[1] + '</strong><small>' + (t[2] || "") + '</small></div>';
    }).join("") + '</div>';
  };
  F.flow = function (f) {
    return '<div class="sx-flow' + (f.vertical ? " vertical" : "") + '">' + f.steps.map(function (st, i) {
      return (i ? '<span class="sx-flow-arrow-t" aria-hidden="true">' + (f.vertical ? "↓" : "→") + '</span>' : "") + '<span class="sx-flow-step' + (isHi(f.hi, i) ? " sx-hi" : "") + '">' + st + '</span>';
    }).join("") + '</div>';
  };
  F.cycle = function (f) {
    var nodes = f.nodes, n = nodes.length, cx = 180, cy = 128, rx = 126, ry = 86, id = "gfy" + (uid += 1);
    var s = '<svg class="sx-cycle" viewBox="0 0 360 256" role="img" aria-label="A vicious cycle">' + arrowDefs(id + "a");
    var pos = nodes.map(function (_, i) { var a = -Math.PI / 2 + i * 2 * Math.PI / n; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)]; });
    pos.forEach(function (p, i) {
      var q = pos[(i + 1) % n], mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, ox = (mx - cx) * 0.25, oy = (my - cy) * 0.25;
      var a = [p[0] + (q[0] - p[0]) * 0.3, p[1] + (q[1] - p[1]) * 0.3], b = [p[0] + (q[0] - p[0]) * 0.7, p[1] + (q[1] - p[1]) * 0.7];
      s += '<path class="sx-cyc-arrow" d="M' + f1(a[0]) + ',' + f1(a[1]) + ' Q' + f1(mx + ox) + ',' + f1(my + oy) + ' ' + f1(b[0]) + ',' + f1(b[1]) + '" marker-end="url(#' + id + 'a)"/>';
    });
    if (f.center) s += '<text class="sx-lbl sx-bad sx-lbl-strong" x="' + cx + '" y="' + (cy + 4) + '" text-anchor="middle">' + esc(f.center) + '</text>';
    s += '</svg>';
    return '<div class="sx-cycle-wrap">' + s + pos.map(function (p, i) {
      return '<span class="sx-cyc-node' + (i === 0 ? " first" : "") + '" style="left:' + f1(p[0] / 360 * 100) + '%;top:' + f1(p[1] / 256 * 100) + '%">' + nodes[i] + '</span>';
    }).join("") + '</div>';
  };
  F.grid = function (f) {
    return '<div class="table-scroll"><table class="learn-table c3-grid"><tr>' + f.cols.map(function (c, i) { return '<th' + (f.hiCol === i ? ' class="sx-col-hi"' : "") + '>' + c + '</th>'; }).join("") + '</tr>' +
      f.rows.map(function (r) { return '<tr>' + r.map(function (d, i) { return '<td' + (f.hiCol === i ? ' class="sx-col-hi"' : "") + '>' + d + '</td>'; }).join("") + '</tr>'; }).join("") + '</table></div>';
  };
  F.quad = function (f) {
    return '<div class="c3-quad"><span class="c3-quad-x">' + f.x[0] + '</span><span class="c3-quad-x">' + f.x[1] + '</span>' +
      f.cells.map(function (c, i) {
        return (i % 2 === 0 ? '<span class="c3-quad-y">' + f.y[i / 2] + '</span>' : "") + '<div class="c3-quad-cell ' + (c[2] || "") + (i === f.hi ? " sx-hi" : "") + '"><strong>' + c[0] + '</strong><small>' + c[1] + '</small></div>';
      }).join("") + '</div>';
  };
  F.eq = function (f) {
    return '<div class="sx-eq"><div class="sx-eq-row">' + f.terms.map(function (t) {
      if (typeof t === "string") return '<span class="sx-eq-op">' + esc(t) + '</span>';
      var a = t[1] ? '<b class="sx-eq-arrow ' + (t[1] === "↑" ? "sx-up" : t[1] === "↓" ? "sx-down" : "") + '">' + esc(t[1]) + '</b>' : "";
      return '<span class="sx-eq-box' + (t[3] ? " sx-hi" : "") + '">' + a + '<strong>' + t[0] + '</strong><small>' + (t[2] || "") + '</small></span>';
    }).join("") + '</div></div>';
  };
  F.bars = function (f) {
    return '<div class="c3-bars">' + f.items.map(function (it) {
      return '<div class="c3-bar-row"><span class="c3-bar-lbl">' + it[0] + '</span><div class="c3-bar"><i class="' + (it[3] || "good") + '" style="width:' + Math.max(2, it[1]) + '%"></i></div><b>' + it[2] + '</b></div>';
    }).join("") + '</div>' + (f.note ? '<p class="lh-caption">' + f.note + '</p>' : "");
  };
  F.line = function (f) {
    var pts = f.points, W = 360, H = 210, x0 = 52, x1 = 322, y0 = 170, y1 = 24, max = f.max || Math.max.apply(null, pts.map(function (p) { return p[1]; })) * 1.15;
    function X(i) { return x0 + (pts.length === 1 ? 0 : i / (pts.length - 1)) * (x1 - x0); }
    function Y(v) { return y0 - v / max * (y0 - y1); }
    var s = '<svg class="c3-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Line chart">';
    s += '<line class="sx-axis" x1="' + x0 + '" y1="' + y0 + '" x2="' + x1 + '" y2="' + y0 + '"/><line class="sx-axis" x1="' + x0 + '" y1="' + y0 + '" x2="' + x0 + '" y2="' + y1 + '"/>';
    if (f.ylabel) s += '<text class="sx-lbl" x="12" y="' + ((y0 + y1) / 2) + '" transform="rotate(-90 12 ' + ((y0 + y1) / 2) + ')" text-anchor="middle">' + esc(f.ylabel) + '</text>';
    if (f.band) s += '<rect class="sx-zone-bad" x="' + x0 + '" y="' + f1(Y(f.band[1])) + '" width="' + (x1 - x0) + '" height="' + f1(Y(f.band[0]) - Y(f.band[1])) + '"/><text class="sx-lbl sx-bad" x="' + (x1 - 4) + '" y="' + f1(Y(f.band[1]) + 12) + '" text-anchor="end">' + esc(f.band[2] || "") + '</text>';
    s += '<polyline class="sx-curve ' + (f.tone === "bad" ? "sx-c-failing" : "sx-c-normal") + '" points="' + pts.map(function (p, i) { return f1(X(i)) + "," + f1(Y(p[1])); }).join(" ") + '"/>';
    pts.forEach(function (p, i) {
      s += '<circle class="sx-dot" cx="' + f1(X(i)) + '" cy="' + f1(Y(p[1])) + '" r="4.5"/>' +
        '<text class="sx-lbl sx-lbl-strong sx-gold" x="' + f1(X(i)) + '" y="' + f1(Y(p[1]) - 10) + '" text-anchor="middle">' + esc(p[2] || (p[1] + (f.unit || ""))) + '</text>' +
        '<text class="sx-lbl" x="' + f1(X(i)) + '" y="' + (y0 + 16) + '" text-anchor="middle">' + esc(p[0]) + '</text>';
    });
    if (f.xlabel) s += '<text class="sx-lbl" x="' + ((x0 + x1) / 2) + '" y="' + (y0 + 34) + '" text-anchor="middle">' + esc(f.xlabel) + '</text>';
    return s + '</svg>' + (f.note ? '<p class="lh-caption">' + f.note + '</p>' : "");
  };
  F.meter = function (f) {
    var max = f.max, min = f.min || 0, span = max - min, prev = min, ticks = [], hasV = f.value != null;
    var pos = hasV ? Math.max(0, Math.min(100, (f.value - min) / span * 100)) : 0;
    var band = f.bands.map(function (b) {
      var end = Math.min(b[0], max), w = (end - prev) / span * 100; prev = end;
      if (end < max) ticks.push('<span style="left:' + ((end - min) / span * 100) + '%">' + end + '</span>');
      return '<span class="' + b[2] + (b[3] ? " hi" : "") + '" style="width:' + w + '%">' + b[1] + '</span>';
    }).join("");
    return '<div class="tr-meter">' + (hasV ? '<div class="tr-meter-pin"><b style="left:' + pos + '%">' + (f.pin || f.value) + '</b></div>' : "") +
      '<div class="tr-meter-band">' + band + '</div><div class="tr-meter-ticks">' + ticks.join("") + (f.unit ? '<em>' + f.unit + '</em>' : "") + '</div>' +
      (f.label ? '<p class="tr-meter-lbl">' + f.label + '</p>' : "") + '</div>';
  };
  F.ladder = function (f) {
    return '<div class="tr-ladder">' + f.steps.map(function (st, i) {
      return '<div class="tr-rung ' + (st[2] || "mid") + (f.hi === i ? " on" : "") + (f.hi != null && f.hi !== i ? " dim" : "") + '" style="margin-left:' + (i * 4) + '%"><b>' + st[0] + '</b><span>' + st[1] + '</span></div>';
    }).join("") + (f.note ? '<p class="tr-fig-note">' + f.note + '</p>' : "") + '</div>';
  };
  F.vs = function (f) {
    function card(c) { return '<div class="tr-vs-card ' + (c[1] || "mid") + '"><b>' + c[0] + '</b><ul>' + c[2].map(function (x) { return "<li>" + x + "</li>"; }).join("") + '</ul></div>'; }
    return '<div class="tr-vs">' + card(f.a) + '<span class="tr-vs-mid">' + (f.mid || "vs") + '</span>' + card(f.b) + '</div>';
  };
  F.patient = function (f) {
    return '<div class="tr-patient"><div class="tr-pt-head"><span class="tr-pt-icon">' + (f.icon || "🧑") + '</span><div><b>' + f.name + '</b><span>' + (f.line || "") + '</span></div></div>' +
      (f.chips ? '<div class="tr-pt-chips">' + f.chips.map(function (c) { return '<span class="' + (c[2] || "") + '"><small>' + c[0] + '</small>' + c[1] + '</span>'; }).join("") + '</div>' : "") + '</div>';
  };
  F.slider = function (f) {
    var cfg = { bands: f.bands };
    return '<div class="c3-decide" data-gf-slider data-cfg="' + esc(JSON.stringify(cfg)) + '"><label class="c3-decide-q"><span>' + f.label + ': <strong data-v></strong>' + esc(f.unit || "") + '</span>' +
      '<input type="range" min="' + f.min + '" max="' + f.max + '" step="' + (f.step || 1) + '" value="' + f.value + '" aria-label="' + esc(f.label) + '"></label>' +
      '<div class="c3-sl-scale">' + f.bands.map(function (b, i) { var lo = i ? f.bands[i - 1][0] : null; return '<span data-i="' + i + '">' + (b[4] ? b[4] : lo == null ? "&lt; " + b[0] : b[0] == null ? "≥ " + lo : lo + " to &lt; " + b[0]) + '</span>'; }).join("") + '</div>' +
      '<div class="c3-verdict" data-out><strong></strong><p></p></div>' + (f.caption ? '<p class="lh-caption">' + f.caption + '</p>' : "") + '</div>';
  };
  function bindSlider(box) {
    var cfg = JSON.parse(box.getAttribute("data-cfg")), input = box.querySelector("input");
    function upd() {
      var v = Number(input.value), i = 0;
      while (i < cfg.bands.length - 1 && cfg.bands[i][0] != null && v >= cfg.bands[i][0]) i += 1;
      var b = cfg.bands[i], out = box.querySelector("[data-out]");
      box.querySelector("[data-v]").textContent = v;
      out.className = "c3-verdict " + (b[3] || "ok"); out.querySelector("strong").textContent = b[1]; out.querySelector("p").textContent = b[2];
      box.querySelectorAll(".c3-sl-scale span").forEach(function (sp) { sp.classList.toggle("on", Number(sp.dataset.i) === i); });
    }
    input.addEventListener("input", upd); upd();
  }
  // monitor {bp, hr, uo, extra: [[name, value, unit]], tone}  a bedside vitals monitor
  F.monitor = function (f) {
    var cells = [["BP", f.bp, "mmHg", "bp"], ["HR", f.hr, "bpm", "hr"], ["Urine", f.uo || "↓", "output", "uo"]].concat((f.extra || []).map(function (x) { return [x[0], x[1], x[2] || "", "ex"]; }));
    return '<div class="c3-monitor' + (f.tone ? " " + f.tone : "") + '">' + cells.map(function (c) {
      return '<div class="c3-mon-cell c3-mon-' + c[3] + '"><small>' + esc(c[0]) + '</small><strong>' + esc(c[1]) + '</strong><span>' + esc(c[2]) + '</span></div>';
    }).join("") + '</div>';
  };
  F.slide = function (f) {
    var n = String(f.n); while (n.length < 3) n = "0" + n;
    return '<div class="gf-slide"><img src="images/' + esc(f.deck) + '-slides/slide-' + n + '.webp" alt="' + esc(f.alt || "Lecture slide " + f.n) + '" loading="lazy"><span>Slide ' + f.n + '</span></div>';
  };

  /* ======================= nephron ======================= */
  var SEG = {
    glom: { d: "M38,58 a22,22 0 1,0 0.1,0", at: [38, 80], name: "glomerulus", lx: 38, ly: 120, anchor: "middle" },
    pct: { d: "M60,70 C84,40 104,92 122,58 C136,34 150,62 152,92", at: [118, 60], name: "proximal tubule", lx: 100, ly: 30, anchor: "middle" },
    dlh: { d: "M152,92 L152,212", at: [152, 160], name: "thin descending", lx: 140, ly: 150, anchor: "end" },
    tal: { d: "M152,212 Q164,240 176,212 L176,104", at: [176, 160], name: "thick ascending", lx: 188, ly: 200, anchor: "start" },
    dct: { d: "M176,104 C186,64 226,40 252,58 C270,72 268,96 290,98", at: [236, 50], name: "distal tubule", lx: 232, ly: 30, anchor: "middle" },
    cd: { d: "M290,30 L290,236", at: [290, 168], name: "collecting duct", lx: 284, ly: 248, anchor: "end" }
  };
  F.nephron = function (f) {
    var hi = [].concat(f.hi || []), sites = f.sites || [], any = hi.length || sites.length;
    var s = '<svg class="c3-svg gf-neph" viewBox="0 0 560 262" role="img" aria-label="Nephron">';
    s += '<circle class="gf-bowman" cx="38" cy="58" r="30"/>';
    Object.keys(SEG).forEach(function (k) {
      var on = !any || has(hi, k) || sites.some(function (x) { return x[0] === k; });
      if (k === "glom") s += '<circle class="c3-glom' + (has(hi, k) ? " gf-on" : "") + (on ? "" : " c3-faded") + '" cx="38" cy="58" r="20"/>';
      else s += '<path class="c3-tubule' + (has(hi, k) ? " gf-on" : "") + (on ? "" : " c3-faded") + '" d="' + SEG[k].d + '"/>';
      if (f.names !== false) s += '<text class="sx-lbl' + (has(hi, k) ? " sx-lbl-strong sx-gold" : "") + '" x="' + SEG[k].lx + '" y="' + SEG[k].ly + '" text-anchor="' + SEG[k].anchor + '">' + SEG[k].name + '</text>';
    });
    s += '<text class="sx-lbl" x="296" y="252">→ urine</text>';
    var y = 40, step = sites.length > 3 ? 50 : 62;
    sites.forEach(function (x) {
      var a = SEG[x[0]].at;
      s += '<line class="lh-lead" x1="' + a[0] + '" y1="' + a[1] + '" x2="316" y2="' + (y - 4) + '"/><circle class="c3-site" cx="' + a[0] + '" cy="' + a[1] + '" r="7"/>' +
        '<text class="sx-lbl sx-lbl-strong sx-gold" x="320" y="' + y + '">' + esc(x[1]) + '</text>' + (x[2] ? '<text class="sx-lbl" x="320" y="' + (y + 14) + '">' + esc(x[2]) + '</text>' : "");
      y += step;
    });
    return s + '</svg>';
  };

  /* ======================= glomerulus between two taps ======================= */
  var TAP = { tight: 5, normal: 13, wide: 20 };
  F.glom = function (f) {
    var a = f.aff || "normal", e = f.eff || "normal", id = "gfg" + (uid += 1);
    var p = (a === "wide" ? 1 : a === "tight" ? -1 : 0) + (e === "tight" ? 1 : e === "wide" ? -1 : 0);
    var word = p > 0 ? "↑" : p < 0 ? "↓" : "steady", tone = p > 0 ? "sx-green" : p < 0 ? "sx-bad" : "sx-gold";
    var s = '<svg class="c3-svg gf-glom" viewBox="0 0 380 200" role="img" aria-label="Glomerulus between two arterioles">' + arrowDefs(id);
    s += '<line class="gf-pipe' + (a !== "normal" ? " gf-on" : "") + '" x1="12" y1="80" x2="148" y2="80" style="stroke-width:' + TAP[a] + '"/>';
    s += '<line class="gf-pipe' + (e !== "normal" ? " gf-on" : "") + '" x1="232" y1="80" x2="368" y2="80" style="stroke-width:' + TAP[e] + '"/>';
    s += '<circle class="gf-bowman" cx="190" cy="80" r="50"/><circle class="c3-glom" cx="190" cy="80" r="36"/>';
    s += '<path class="gf-tuft" d="M164,80 C170,56 184,96 190,70 C196,48 210,92 216,80 C210,104 196,68 190,96 C184,112 170,70 164,80"/>';
    s += '<text class="sx-lbl sx-lbl-strong" x="80" y="' + (66 - TAP[a] / 2) + '" text-anchor="middle">afferent (in)</text>';
    s += '<text class="sx-lbl sx-lbl-strong" x="300" y="' + (66 - TAP[e] / 2) + '" text-anchor="middle">efferent (out)</text>';
    s += '<text class="sx-lbl" x="80" y="' + (100 + TAP[a] / 2) + '" text-anchor="middle">' + esc(f.affNote || (a === "tight" ? "squeezed" : a === "wide" ? "opened" : "")) + '</text>';
    s += '<text class="sx-lbl" x="300" y="' + (100 + TAP[e] / 2) + '" text-anchor="middle">' + esc(f.effNote || (e === "tight" ? "squeezed" : e === "wide" ? "opened" : "")) + '</text>';
    s += '<line class="sx-move" x1="190" y1="132" x2="190" y2="160" marker-end="url(#' + id + ')"/><text class="sx-lbl" x="198" y="152">filtrate → tubule</text>';
    s += '<text class="sx-lbl sx-lbl-strong ' + tone + '" x="190" y="190" text-anchor="middle">Glomerular pressure ' + word + ' · GFR ' + word + '</text>';
    return s + '</svg>';
  };

  /* ======================= filtration barrier ======================= */
  F.barrier = function (f) {
    var hi = f.hi, leak = f.leak || "";
    function cls(k) { return (hi && hi !== k ? " c3-faded" : "") + (hi === k ? " gf-on" : ""); }
    var s = '<svg class="c3-svg" viewBox="0 0 470 236" role="img" aria-label="Glomerular filtration barrier">';
    s += '<rect class="gf-blood" x="10" y="8" width="270" height="70" rx="8"/><text class="sx-lbl sx-lbl-strong" x="290" y="40">blood</text><text class="sx-lbl" x="290" y="54">in the capillary</text>';
    [[40, 34], [96, 50], [160, 30], [222, 52]].forEach(function (c) { s += '<ellipse class="sx-cell" cx="' + c[0] + '" cy="' + c[1] + '" rx="12" ry="7"/>'; });
    [[70, 26], [128, 62], [190, 58], [250, 26], [118, 30]].forEach(function (c) { s += '<circle class="gf-prot" cx="' + c[0] + '" cy="' + c[1] + '" r="4"/>'; });
    s += '<g class="' + cls("endo") + '"><path class="gf-endo" d="M10,86 L50,86 M62,86 L110,86 M122,86 L170,86 M182,86 L230,86 M242,86 L280,86"/><text class="sx-lbl" x="290" y="90">1 fenestrated endothelium</text></g>';
    s += '<g class="' + cls("gbm") + '"><rect class="gf-gbm" x="10" y="98" width="270" height="16"/><text class="sx-lbl" x="290" y="110">2 basement membrane</text></g>';
    s += '<g class="' + cls("podo") + '">';
    for (var x = 14; x < 276; x += 30) s += '<path class="gf-foot" d="M' + x + ',120 q11,-6 22,0 v8 h-22 z"/>';
    s += '<text class="sx-lbl" x="290" y="128">3 podocyte feet</text><text class="sx-lbl" x="290" y="142">(slits between)</text></g>';
    s += '<rect class="gf-urine" x="10" y="150" width="270" height="74" rx="8"/><text class="sx-lbl sx-lbl-strong" x="290" y="186">Bowman\'s space</text><text class="sx-lbl" x="290" y="200">filtrate</text>';
    if (leak === "rbc" || leak === "both") [[60, 184], [150, 200], [230, 176]].forEach(function (c) { s += '<ellipse class="sx-cell" cx="' + c[0] + '" cy="' + c[1] + '" rx="12" ry="7"/>'; });
    if (leak === "protein" || leak === "both") [[40, 170], [90, 200], [120, 178], [180, 190], [210, 206], [250, 196], [260, 166]].forEach(function (c) { s += '<circle class="gf-prot" cx="' + c[0] + '" cy="' + c[1] + '" r="4"/>'; });
    if (!leak) s += '<text class="sx-lbl" x="145" y="184" text-anchor="middle">water, salts, glucose, urea pass</text><text class="sx-lbl" x="145" y="200" text-anchor="middle">cells + protein stay in the blood</text>';
    return s + '</svg>';
  };

  /* ======================= urinary tract ======================= */
  F.tract = function (f) {
    var hi = [].concat(f.hi || []), m = f.sex !== "f", id = "gft" + (uid += 1), b = f.block || "";
    function on(k) { return !hi.length || has(hi, k) ? "" : " c3-faded"; }
    function H(k) { return has(hi, k) ? " gf-on" : ""; }
    var hydroL = b === "left" || b === "both" || b === "outlet", hydroR = b === "right" || b === "both" || b === "outlet";
    var s = '<svg class="c3-svg gf-tract" viewBox="0 0 320 320" role="img" aria-label="Urinary tract">' + arrowDefs(id);
    // kidneys (patient's right is the viewer's left)
    [[78, "R", hydroR], [242, "L", hydroL]].forEach(function (k) {
      s += '<g class="' + on("kidney") + '"><path class="gf-kid' + H("kidney") + '" d="M' + (k[0] - 26) + ',40 C' + (k[0] - 44) + ',70 ' + (k[0] - 40) + ',112 ' + (k[0] - 14) + ',122 C' + (k[0] + 2) + ',126 ' + (k[0] + 12) + ',112 ' + (k[0] + 6) + ',96 C' + (k[0] + 2) + ',84 ' + (k[0] + 4) + ',72 ' + (k[0] + 10) + ',62 C' + (k[0] + 14) + ',40 ' + (k[0] - 4) + ',22 ' + (k[0] - 26) + ',40 Z"' + (k[1] === "L" ? ' transform="translate(' + (2 * k[0]) + ',0) scale(-1,1)"' : "") + '/>' +
        '<ellipse class="gf-pelvis' + (k[2] ? " gf-hydro" : "") + '" cx="' + (k[1] === "R" ? k[0] + 2 : k[0] - 2) + '" cy="82" rx="' + (k[2] ? 13 : 6) + '" ry="' + (k[2] ? 18 : 9) + '"/></g>';
    });
    var urL = "M240,90 C222,140 226,190 176,226", urR = "M80,90 C98,140 94,190 144,226";
    s += '<g class="' + on("ureter") + '"><path class="gf-ureter' + H("ureter") + (hydroR ? " gf-wide" : "") + '" d="' + urR + '"/><path class="gf-ureter' + H("ureter") + (hydroL ? " gf-wide" : "") + '" d="' + urL + '"/></g>';
    s += '<g class="' + on("bladder") + '"><path class="gf-bladder' + H("bladder") + (b === "outlet" ? " gf-full" : "") + '" d="M136,214 C112,214 108,262 160,268 C212,262 208,214 184,214 Z"/></g>';
    s += '<g class="' + on("urethra") + '"><path class="gf-ureter' + H("urethra") + '" d="M160,268 L160,' + (m ? 314 : 292) + '"/></g>';
    if (m) s += '<g class="' + on("prostate") + '"><ellipse class="gf-prostate' + H("prostate") + (b === "outlet" ? " gf-big" : "") + '" cx="160" cy="280" rx="' + (b === "outlet" ? 22 : 14) + '" ry="' + (b === "outlet" ? 13 : 9) + '"/></g>';
    if (f.narrow) [[84, 98], [96, 160], [140, 222], [236, 98], [224, 160], [180, 222]].forEach(function (p) { s += '<circle class="gf-narrow" cx="' + p[0] + '" cy="' + p[1] + '" r="5"/>'; });
    var blocks = { right: [96, 176], left: [224, 176], outlet: [160, 270] };
    (b === "both" ? ["left", "right"] : b ? [b] : []).forEach(function (k) { var p = blocks[k]; s += '<rect class="gf-block" x="' + (p[0] - 12) + '" y="' + (p[1] - 4) + '" width="24" height="8" rx="2"/>'; });
    [].concat(f.stone || []).forEach(function (k) { var p = k === "bladder" ? [160, 246] : k === "left" ? [226, 168] : [94, 168]; s += '<path class="gf-stone" d="M' + p[0] + ',' + (p[1] - 7) + ' l6,4 l1,7 l-6,4 l-7,-2 l-2,-7 z"/>'; });
    if (f.ascend) s += '<path class="gf-up" d="M150,300 L150,268 M146,226 C110,190 104,140 86,100" marker-end="url(#' + id + ')"/><text class="sx-lbl sx-bad" x="10" y="300">bacteria climb</text>';
    s += '<text class="sx-lbl" x="6" y="140">right kidney</text><text class="sx-lbl" x="314" y="140" text-anchor="end">left kidney</text>';
    s += '<text class="sx-lbl" x="224" y="250">bladder</text><text class="sx-lbl" x="170" y="' + (m ? 312 : 292) + '">urethra</text>' + (m ? '<text class="sx-lbl" x="186" y="284">prostate</text>' : "");
    if (b) s += '<text class="sx-lbl sx-bad sx-lbl-strong" x="160" y="12" text-anchor="middle">' + (b === "outlet" ? "outlet blocked: both kidneys swell" : b === "both" ? "both ureters blocked: both kidneys swell" : "ureter blocked: that kidney swells") + '</text>';
    return s + '</svg>';
  };

  /* ======================= kidney cut in half ======================= */
  F.kidney = function (f) {
    var hi = f.hi;
    function c(k) { return hi && hi !== k ? " c3-faded" : hi === k ? " gf-on" : ""; }
    var s = '<svg class="c3-svg" viewBox="0 0 540 250" role="img" aria-label="Kidney in section">';
    s += '<path class="gf-cortex' + c("cortex") + '" d="M130,16 C60,20 34,90 44,140 C54,200 100,236 150,230 C182,226 196,204 190,180 C186,160 168,150 168,124 C168,98 186,88 190,70 C196,40 170,14 130,16 Z"/>';
    var pyr = [[96, 50, 140, 92], [70, 112, 140, 118], [88, 182, 142, 148], [126, 212, 152, 168]];
    pyr.forEach(function (p) {
      var dx = p[2] - p[0], dy = p[3] - p[1], len = Math.sqrt(dx * dx + dy * dy), nx = -dy / len * 20, ny = dx / len * 20;
      s += '<path class="gf-pyr' + c("medulla") + '" d="M' + f1(p[0] + nx) + ',' + f1(p[1] + ny) + ' L' + f1(p[0] - nx) + ',' + f1(p[1] - ny) + ' L' + p[2] + ',' + p[3] + ' Z"/>';
      s += '<circle class="gf-calyx' + c("calyx") + '" cx="' + p[2] + '" cy="' + p[3] + '" r="9"/>';
    });
    s += '<path class="gf-pelvisx' + c("pelvis") + '" d="M146,96 C162,104 168,120 166,134 C166,146 158,160 146,170 C160,160 176,140 184,132 L200,132 L200,124 L184,124 C176,114 162,100 146,96 Z"/>';
    s += '<path class="gf-ureter' + c("ureter") + '" d="M200,128 C226,132 236,170 236,240"/>';
    s += '<g class="' + (hi && hi !== "hilum" ? "c3-faded" : "") + '"><line class="gf-art" x1="190" y1="104" x2="250" y2="98"/><line class="gf-vein" x1="190" y1="150" x2="250" y2="160"/></g>';
    var L = [["cortex", 30, 30, "cortex: glomeruli, convoluted tubules", 60, 30], ["medulla", 26, 112, "medulla: pyramids, collecting ducts", 60, 112], ["calyx", 262, 60, "calyces: cups catch urine at each papilla", 145, 92], ["pelvis", 262, 130, "renal pelvis: funnel to the ureter", 182, 128], ["ureter", 262, 222, "ureter", 236, 222], ["hilum", 262, 100, "hilum: vessels + ureter enter/leave", 248, 100]];
    L.forEach(function (l) {
      var strong = hi === l[0];
      s += '<text class="sx-lbl' + (strong ? " sx-lbl-strong sx-gold" : "") + '" x="' + (l[1] < 200 ? 4 : l[1]) + '" y="' + (l[1] < 200 ? (l[0] === "cortex" ? 12 : 246) : l[2]) + '">' + esc(l[3]) + '</text>';
    });
    return s + '</svg>';
  };

  /* ======================= hypothalamus-pituitary-testis axis ======================= */
  F.axis = function (f) {
    var b = f.brk || "";
    var lh = b === "primary" ? ["LH ↑", "bad"] : b === "secondary" ? ["LH ↓ or 'normal'", "bad"] : b === "tubule" ? ["LH normal", "ok"] : ["LH", ""];
    var fsh = b === "primary" || b === "tubule" ? ["FSH ↑", "bad"] : b === "secondary" ? ["FSH ↓", "bad"] : ["FSH", ""];
    var t = b === "primary" || b === "secondary" ? ["Testosterone ↓", "bad"] : ["Testosterone", b === "tubule" ? "ok" : ""];
    var sp = b ? ["Sperm ↓", "bad"] : ["Sperm", ""];
    function box(icon, name, sub, broken) { return '<div class="gf-ax-box' + (broken ? " broken" : "") + '"><span>' + icon + '</span><b>' + name + '</b><small>' + sub + '</small>' + (broken ? '<em>✕ broken here</em>' : "") + '</div>'; }
    function chip(c) { return '<span class="gf-chip ' + c[1] + '">' + c[0] + '</span>'; }
    return '<div class="gf-axis"><div class="gf-ax-col">' +
      box("🧠", "Hypothalamus", "GnRH", b === "secondary") + '<div class="gf-ax-arrow">↓ GnRH</div>' +
      box("🫘", "Pituitary", "LH + FSH", b === "secondary") + '<div class="gf-ax-arrow">↓ ' + chip(lh) + ' ' + chip(fsh) + '</div>' +
      '<div class="gf-ax-pair">' + box("⚙️", "Leydig cells", "LH → testosterone", b === "primary") + box("🧬", "Tubules", "FSH → sperm", b === "primary" || b === "tubule") + '</div>' +
      '<div class="gf-ax-arrow">' + chip(t) + ' ' + chip(sp) + '</div></div>' +
      '<div class="gf-ax-fb">↺ testosterone (+ inhibin) tells the brain “enough, slow down”' + (b === "primary" ? ': with the brake gone, LH and FSH climb' : b === "secondary" ? ': the brain is the broken part, so LH and FSH stay low' : "") + '</div></div>';
  };

  /* ======================= erection pathways (where ED drugs act) ======================= */
  F.erect = function (f) {
    var hi = [].concat(f.hi || []);
    function st(t, k) { return '<span class="gf-er-step' + (hi.indexOf(k) >= 0 ? " on" : "") + '">' + t + '</span>'; }
    function drug(t, k, tone) { return '<span class="gf-er-drug ' + (tone || "") + (hi.indexOf(k) >= 0 ? " on" : "") + '">' + t + '</span>'; }
    var a = '<div class="gf-er-col"><b class="gf-er-h">Pathway 1 · nitric oxide</b>' + st("Stimulus → ACh → NO", "no") + '<i>↓</i>' + st("guanylate cyclase: GTP → cGMP", "cgmp") +
      '<div class="gf-er-side">' + drug("PDE-5 breaks cGMP down", "pde", "bad") + drug("PDE-5 inhibitors block that", "pde5", "ok") + drug("Nitrates also raise cGMP → BP crash", "nitrate", "bad") + '</div></div>';
    var b = '<div class="gf-er-col"><b class="gf-er-h">Pathway 2 · prostaglandin</b>' + st("Stimulus → ACh or PGE", "pge") + '<i>↓</i>' + st("adenylyl cyclase: ATP → cAMP", "camp") +
      '<div class="gf-er-side">' + drug("Alprostadil (PGE1) drives this directly, no NO needed", "alprost", "ok") + '</div></div>';
    return '<div class="gf-erect"><div class="gf-er-two">' + a + b + '</div><i class="gf-er-join">↓ both ↓</i>' +
      st("Ca²⁺ in smooth muscle falls → cavernous sinuses + penile arteries relax", "relax") + '<i class="gf-er-join">↓</i>' +
      st("Blood rushes in, pressure rises, emissary veins squeezed shut", "fill") + '<i class="gf-er-join">↓</i>' + st("Erection", "erect") + '</div>';
  };

  /* ======================= lab report ======================= */
  F.labs = function (f) {
    var mark = { hi: "▲", lo: "▼", crit: "‼", ok: "" };
    return '<div class="gf-labs">' + (f.title ? '<div class="gf-labs-head">' + f.title + '</div>' : "") + f.rows.map(function (r) {
      return '<div class="gf-lab ' + (r[2] || "ok") + '"><span>' + r[0] + '</span><b>' + r[1] + ' <i>' + (mark[r[2]] || "") + '</i></b><small>' + (r[3] || "") + '</small></div>';
    }).join("") + '</div>';
  };

  /* ======================= ABG ======================= */
  F.abg = function (f) {
    function arrow(v, lo, hi) { return v < lo ? ["↓", "lo"] : v > hi ? ["↑", "hi"] : ["normal", "ok"]; }
    var cells = [["pH", f.ph, "7.35-7.45", arrow(f.ph, 7.35, 7.45)], ["PaCO₂", f.co2, "35-45", arrow(f.co2, 35, 45)], ["HCO₃⁻", f.hco3, "22-26", arrow(f.hco3, 22, 26)]];
    return '<div class="gf-abg">' + cells.map(function (c) {
      return '<div class="gf-abg-cell ' + c[3][1] + '"><small>' + c[0] + '</small><strong>' + c[1] + '</strong><b>' + c[3][0] + '</b><em>' + c[2] + '</em></div>';
    }).join("") + (f.read ? '<p class="gf-abg-read">' + f.read + '</p>' : "") + '</div>';
  };

  /* ======================= potassium on the EKG ======================= */
  var KW = {
    normal: { p: 6, pr: 18, q: 1, r: 34, s: 6, qw: 10, t: 10, tw: 30, u: 0, label: "Normal" },
    peaked: { p: 6, pr: 18, q: 1, r: 34, s: 6, qw: 10, t: 30, tw: 18, u: 0, label: "Peaked, narrow T waves (earliest)" },
    flatp: { p: 2, pr: 30, q: 1, r: 30, s: 6, qw: 12, t: 30, tw: 18, u: 0, label: "Flat P, long PR, peaked T" },
    wide: { p: 0, pr: 24, q: 2, r: 24, s: 14, qw: 32, t: 24, tw: 28, u: 0, label: "P gone, wide QRS" },
    sine: { sine: true, label: "Sine wave: arrest is next" },
    lowk: { p: 6, pr: 18, q: 1, r: 32, s: 6, qw: 10, t: 3, tw: 30, u: 9, label: "Low K: flat T, U wave" }
  };
  F.kwave = function (f) {
    var k = KW[f.stage || "normal"], base = 90, d = "M0," + base, x = 0;
    if (k.sine) { for (x = 0; x <= 360; x += 6) d += " L" + x + "," + f1(base - 30 * Math.sin(x / 30)); }
    else {
      for (var beat = 0; beat < 2; beat += 1) {
        x += 20;
        d += " L" + x + "," + base;
        if (k.p) d += " Q" + (x + 8) + "," + (base - 2 * k.p) + " " + (x + 16) + "," + base; x += 16;
        x += k.pr; d += " L" + x + "," + base;
        d += " L" + (x + 2) + "," + (base + 3 * k.q) + " L" + f1(x + k.qw / 2) + "," + (base - 2 * k.r) + " L" + (x + k.qw) + "," + (base + k.s) + " L" + (x + k.qw + 4) + "," + base; x += k.qw + 4;
        x += 14; d += " L" + x + "," + base;
        d += " Q" + f1(x + k.tw / 2) + "," + (base - 2 * k.t) + " " + (x + k.tw) + "," + base; x += k.tw;
        if (k.u) { x += 6; d += " L" + x + "," + base + " Q" + (x + 8) + "," + (base - 2 * k.u) + " " + (x + 16) + "," + base; x += 16; }
        x += 24; d += " L" + x + "," + base;
      }
      d += " L360," + base;
    }
    var grid = "";
    for (var gx = 0; gx <= 360; gx += 15) grid += '<line class="gf-grid" x1="' + gx + '" y1="10" x2="' + gx + '" y2="150"/>';
    for (var gy = 10; gy <= 150; gy += 15) grid += '<line class="gf-grid" x1="0" y1="' + gy + '" x2="360" y2="' + gy + '"/>';
    return '<svg class="c3-svg gf-ekg" viewBox="0 0 360 170" role="img" aria-label="' + esc(k.label) + '">' + grid + '<path class="gf-trace" d="' + d + '"/>' +
      '<text class="sx-lbl sx-lbl-strong sx-gold" x="180" y="166" text-anchor="middle">' + esc(k.label) + '</text></svg>';
  };

  /* ======================= KDIGO heat map ======================= */
  var KG = ["G1", "G2", "G3a", "G3b", "G4", "G5"], KGR = ["≥ 90", "60-89", "45-59", "30-44", "15-29", "< 15"];
  var KC = [["g", "y", "o"], ["g", "y", "o"], ["y", "o", "r"], ["o", "r", "r"], ["r", "r", "r"], ["r", "r", "r"]];
  F.kdigo = function (f) {
    var s = '<div class="gf-kdigo"><span></span><b>A1<small>&lt; 30</small></b><b>A2<small>30-300</small></b><b>A3<small>&gt; 300</small></b>';
    KG.forEach(function (g, i) {
      s += '<b class="gf-kg">' + g + '<small>' + KGR[i] + '</small></b>';
      ["A1", "A2", "A3"].forEach(function (a, j) { s += '<span class="gf-kc ' + KC[i][j] + (f.g === g && f.a === a ? " on" : "") + '">' + (f.g === g && f.a === a ? g + a : "") + '</span>'; });
    });
    return s + '<p class="gf-kdigo-note">eGFR (rows) × albumin:creatinine ratio in mg/g (columns). Green → red = rising risk.</p></div>';
  };

  /* ======================= body with pins ======================= */
  var SPOT = { brain: [160, 30], eyes: [160, 44], mouth: [160, 64], neck: [160, 84], heart: [170, 128], lungs: [136, 122], liver: [140, 162], stomach: [180, 164],
    kidneyL: [184, 178], kidneyR: [136, 178], flankL: [196, 186], flankR: [124, 186], bladder: [160, 236], groinL: [184, 246], groinR: [136, 246], genitals: [160, 262],
    hands: [80, 250], legs: [140, 320], feet: [180, 384], skin: [234, 150], bones: [146, 300] };
  F.body = function (f) {
    var s = '<svg class="c3-svg gf-body" viewBox="0 0 560 400" role="img" aria-label="Body map"><g transform="translate(120 0)">';
    s += '<g class="c3-body"><circle cx="160" cy="44" r="28"/><path d="M118,84 L202,84 Q224,86 226,108 L232,232 L88,232 L94,108 Q96,86 118,84 Z"/>' +
      '<path d="M94,100 L64,190 L74,262 L90,262 L88,196 L110,130"/><path d="M226,100 L256,190 L246,262 L230,262 L232,196 L210,130"/>' +
      '<path d="M92,232 L118,394 L152,394 L156,262 L164,262 L168,394 L202,394 L228,232 Z"/></g></g>';
    var pins = (f.pins || []).map(function (p) { var at = SPOT[p[0]] || [160, 200]; return { p: p, x: at[0] + 120, y: at[1], right: at[0] > 160, mid: at[0] === 160 }; });
    var nr = pins.filter(function (q) { return q.right; }).length, nl = pins.filter(function (q) { return !q.right && !q.mid; }).length;
    pins.forEach(function (q) { if (q.mid) { q.right = nr <= nl; if (q.right) nr += 1; else nl += 1; } });
    [true, false].forEach(function (side) {
      var list = pins.filter(function (q) { return q.right === side; }).sort(function (a, b) { return a.y - b.y; }), last = -99;
      list.forEach(function (q) { q.ly = Math.max(q.y, last + 34, 20); last = q.ly; });
      var over = last - 392; if (over > 0) list.forEach(function (q) { q.ly -= over; });
    });
    pins.forEach(function (q) {
      var lx = q.right ? 392 : 168, p = q.p;
      s += '<line class="lh-lead" x1="' + q.x + '" y1="' + q.y + '" x2="' + (q.right ? lx - 6 : lx + 6) + '" y2="' + f1(q.ly - 4) + '"/><circle class="gf-pin ' + (p[2] || "") + '" cx="' + q.x + '" cy="' + q.y + '" r="6"/>' +
        '<text class="sx-lbl sx-lbl-strong" x="' + lx + '" y="' + f1(q.ly) + '" text-anchor="' + (q.right ? "start" : "end") + '">' + esc(p[1]) + '</text>';
    });
    return s + '</svg>';
  };

  /* ======================= groin hernias (right side, patient facing you) ======================= */
  F.hernia = function (f) {
    var hi = f.hi, id = "gfh" + (uid += 1);
    var s = '<svg class="c3-svg" viewBox="0 0 430 300" role="img" aria-label="Groin: inguinal ligament, rings and femoral vessels">' + arrowDefs(id);
    s += '<line class="gf-lig" x1="40" y1="60" x2="250" y2="170"/><text class="sx-lbl" x="20" y="50">ASIS</text><text class="sx-lbl" x="256" y="182">pubic tubercle</text>';
    s += '<text class="sx-lbl sx-lbl-strong" x="44" y="80" transform="rotate(27 44 80)">inguinal lig.</text>';
    s += '<path class="gf-canal" d="M110,74 L216,128"/><text class="sx-lbl" x="128" y="66" transform="rotate(27 128 66)">inguinal canal</text>';
    s += '<ellipse class="gf-ring' + (hi === "indirect" ? " gf-on" : "") + '" cx="110" cy="74" rx="10" ry="7"/><text class="sx-lbl" x="70" y="34">internal (deep) ring</text><line class="lh-lead" x1="104" y1="40" x2="110" y2="66"/>';
    s += '<ellipse class="gf-ring' + (hi === "direct" ? " gf-on" : "") + '" cx="218" cy="130" rx="10" ry="7"/><text class="sx-lbl" x="232" y="112">external ring</text>';
    s += '<path class="gf-tri' + (hi === "direct" ? " gf-on" : "") + '" d="M150,92 L212,124 L222,74 Z"/><text class="sx-lbl" x="228" y="70">weak floor</text><text class="sx-lbl" x="228" y="82">(Hesselbach)</text>';
    s += '<line class="gf-art" x1="150" y1="122" x2="140" y2="250"/><line class="gf-vein" x1="170" y1="132" x2="164" y2="250"/>';
    s += '<text class="sx-lbl" x="100" y="246">artery</text><text class="sx-lbl" x="170" y="246">vein</text>';
    s += '<ellipse class="gf-ring' + (hi === "femoral" ? " gf-on" : "") + '" cx="190" cy="168" rx="9" ry="8"/><text class="sx-lbl" x="204" y="206">femoral canal (medial to the vein)</text><line class="lh-lead" x1="196" y1="176" x2="210" y2="196"/>';
    if (hi === "indirect") s += '<path class="gf-bulge" d="M112,78 L214,130 L220,170" marker-end="url(#' + id + ')"/><text class="sx-lbl sx-bad sx-lbl-strong" x="20" y="276">INDIRECT: in at the internal ring,</text><text class="sx-lbl sx-bad" x="20" y="292">down the canal, can reach the scrotum</text>';
    if (hi === "direct") s += '<circle class="gf-bulgec" cx="196" cy="104" r="14"/><text class="sx-lbl sx-bad sx-lbl-strong" x="20" y="276">DIRECT: straight through the weak floor,</text><text class="sx-lbl sx-bad" x="20" y="292">near the external ring, medial</text>';
    if (hi === "femoral") s += '<circle class="gf-bulgec" cx="190" cy="186" r="13"/><text class="sx-lbl sx-bad sx-lbl-strong" x="20" y="276">FEMORAL: BELOW the ligament,</text><text class="sx-lbl sx-bad" x="20" y="292">medial to the femoral vein</text>';
    return s + '</svg>';
  };

  var OWN = ["slider", "line", "bars", "kwave", "kdigo", "slide"];
  function ownCaption(f) { return f && ((f.type === "line" || f.type === "bars") ? !!f.note : OWN.indexOf(f.type) >= 0 && f.type !== "line" && f.type !== "bars"); }
  var BINDERS = [["[data-gf-slider]", bindSlider]];
  window.GUFigure = {
    types: Object.keys(F),
    render: function (f) { var fn = f && F[f.type]; return fn ? fn(f) : ""; },
    bind: function (c) { if (!c) return; BINDERS.forEach(function (b) { c.querySelectorAll(b[0]).forEach(function (box) { if (!box.dataset.gfBound) { box.dataset.gfBound = "1"; b[1](box); } }); }); },
    ownCaption: ownCaption
  };
}());
