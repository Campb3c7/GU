# GU History & Physical models

Open the study site over HTTP, then choose Pathophysiology → GU History & Physical. The lecture uses local ES modules and Three.js 0.180.0 (MIT, see `three/LICENSE`). No package install or build is required to view the site. Core navigation and the rendered views work without WebGL 2.

The illustrations are simplified teaching models. Dimensions, colors and playback speed are illustrative. A sequence may compare different presentations or illustrate one possible clinical course. Labels and captions explain the distinction.

## Editing a sequence

- The lecture file in `data/pathophys-detail-gu-history-physical.js` defines each stage name, headline and explanation. Keep stage order aligned with the model and any comparison cards.
- `player.js` loads `viewer.js` only when an atlas item opens. The viewer sends a fractional timeline position to the active model. Integer positions are named stages. A model returns the current label, local anchor coordinates and horizontal label position. Rotation and zoom preserve the projected anchor.
- The models in `congenital.js`, `skin.js` and `canal.js` use the mesh helpers in `studio.js`. Update the corresponding WebP views after changing geometry, lighting or labels.
- From the repo root run `python3 -m http.server 8112 --bind 127.0.0.1`. In another shell with Python Playwright and Chromium available run `python3 scripts/render-gu-atlas.py http://127.0.0.1:8112/`. Append one or more slugs to render only those cases. Run `node scripts/validate-pathophys.cjs -v` and check playback, dragging, zoom, reduced motion and the fallback with WebGL disabled.
