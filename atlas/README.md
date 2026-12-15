# Pathophysiology models

Open the study site over HTTP, then choose Pathophysiology and a lecture marked 3D. The viewer uses local ES modules and Three.js 0.180.0 (MIT, see `three/LICENSE`). No package install or build is required to view the site. Core navigation and the rendered views work without WebGL 2.

The illustrations are simplified teaching models. Dimensions, colors and playback speed are illustrative. A sequence may compare different presentations or illustrate one possible clinical course. Labels and captions explain the distinction.

## Editing a sequence

- Each lecture file in `data/pathophys-detail-<lecture>.js` defines each stage name, headline and explanation. Keep stage order aligned with the model and any comparison cards.
- `player.js` loads `viewer.js` only when an atlas item opens. The viewer sends a fractional timeline position to the active model. Integer positions are named stages. A model returns the current label, local anchor coordinates and horizontal label position. Rotation and zoom preserve the projected anchor.
- The GU History & Physical models in `congenital.js`, `skin.js` and `canal.js` use the mesh helpers in `studio.js`. Update the corresponding WebP views after changing geometry, lighting or labels.
- From the repo root run `python3 -m http.server 8112 --bind 127.0.0.1`. In another shell with Python Playwright and Chromium available run `python3 scripts/render-gu-atlas.py http://127.0.0.1:8112/`. Append one or more lecture IDs or condition slugs to render only those cases. Run `node scripts/validate-pathophys.cjs -v` and check playback, dragging, zoom, reduced motion and the fallback with WebGL disabled.


## Renal and metabolic lectures

The player dynamically imports the matching module for `aki`, `ckd`, `acid-base`, `sodium-disorders` and `electrolytes`. Shared anatomy lives in `physiology.js`. Each module exports a builder that receives the studio tools and a condition slug. The acid-base readout and gas models share example PaCO₂ and HCO₃⁻ pairs in the lecture data. Particle counts show relative changes.

Run `node scripts/validate-atlas.mjs` with Node 22 or later to check the geometry of all five lectures, including intermediate timeline positions.
