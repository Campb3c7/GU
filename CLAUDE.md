# GU study site guide

Static GitHub Pages study site for PHAS 529 Nephrology CMM, built as a copy of the `Campb3c7/pasem2` site (same shell, styles and Learn/Test/Apply/Recall engine). No build step, no framework. When a tool from pasem2 is wanted here (Diseases, Concepts, Medications, brain maps, slide by slide, etc.), copy its engine from pasem2 and adapt it rather than inventing a new one.

## Structure

- `index.html`: page shell only; no course content. Loads `data/lectures-index.js`, each lecture file, `data/semester.js`, `app.js`, `keyboard.js`.
- `styles.css`: shared visual design (copied whole from pasem2, so pasem2 tools' CSS is already there).
- `app.js`: Learn/Test/Apply/Recall behavior and local progress (keys start with `gu:`).
- `keyboard.js`: A/B/C/D picks an answer, Space goes to the next question, H shows a hint. New quiz UIs register their Next button id in `NEXT_BUTTONS`.
- `data/semester.js`: one course, `gu-nephrology`, whose lectures come from `data/lectures-index.js`.
- `data/<lecture id>.js`: `window.GU_OBJECTIVES["<lecture id>"] = [objectives]`.
- `source-material/objectives.md`: the full syllabus objectives, verbatim, grouped by lecture. Repo-only (the Pages workflow skips `source-material/`). Put lecture decks and extracted text in `source-material/<lecture id>/`.
- `scripts/build-placeholders.cjs`: makes an empty lecture file for any lecture in objectives.md that has no file yet (never overwrites) and regenerates `data/lectures-index.js`. If a lecture is added, also add its script tag to index.html.
- `.github/workflows/pages.yml`: GitHub Pages deployment from `main`.

## Lectures (syllabus order)

GU Anatomy & Physiology, GU History & Physical, GU Procedures, AKI, CKD, Urinary Tract, Glomerular Disorders, Acid-Base, Incontinence, Neurogenic Bladder, BPH, Chronic Urinary Retention, GU Emergencies, Electrolytes (K, Mg, Cl, Phos), Sodium Disorders, Men's Health & Pharmacology, GU Malignancy, Application Session, Central Line Simulation, PEARL: Preventive Medicine, DDx Schema.

As of 2026-11-30 all are placeholders: one objective per syllabus line, empty cards/test/apply. When building a lecture, the objectives may be regrouped into sections (pasem2 makes one section per objective block) since no progress is saved on empty objectives yet; once content exists, ids are progress keys.

## Content rules (same as pasem2)

- Course → lecture → objectives → cards/test/apply. Learn, Test and Apply show objective launchers and run one objective one card/question at a time. Recall owns no content.
- One learning card per concept; prefer rich `html` with comparison tables, high-yield boxes and useful mnemonics.
- Test = direct recall. Apply = clinical vignettes with plausible distractors. 4 choices; `correct` is zero-based; `card` optionally links a question to a Learn card for Recall.
- Every explanation is one short "why" sentence.
- IDs use lowercase letters, numbers and dashes and stay stable once progress is saved. Only append questions.
- Facts not in the lecture deck are marked "(standard teaching)". Never add patient-identifying information.

## Validation

Run `node scripts/validate-lectures.cjs` after editing lecture data. Open `index.html` through a local HTTP server, click through the course, and check the browser console for errors.
