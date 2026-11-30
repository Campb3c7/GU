# GU study site guide

Static GitHub Pages study site for PHAS 529 Nephrology CMM, built as a copy of the `Campb3c7/pasem2` site (same shell, styles and Learn/Test/Apply/Recall engine). No build step, no framework. When a tool from pasem2 is wanted here (Diseases, Concepts, Medications, brain maps, slide by slide, etc.), copy its engine from pasem2 and adapt it rather than inventing a new one.

## Structure

- `index.html`: page shell only; no course content. Loads `data/lectures-index.js`, each lecture file, `data/semester.js`, `app.js`, `data/schedule.js`, `schedule.js`, `keyboard.js`.
- `styles.css`: shared visual design (copied whole from pasem2, so pasem2 tools' CSS is already there).
- `app.js`: Learn/Test/Apply/Recall behavior and local progress (keys start with `gu:`).
- `keyboard.js`: A/B/C/D picks an answer, Space goes to the next question, H shows a hint. New quiz UIs register their Next button id in `NEXT_BUTTONS`.
- `data/semester.js`: one course, `gu-nephrology`, whose lectures come from `data/lectures-index.js`.
- `data/<lecture id>.js`: `window.GU_OBJECTIVES["<lecture id>"] = [objectives]`.
- `source-material/objectives.md`: the full syllabus objectives, verbatim, grouped by lecture. Repo-only (the Pages workflow skips `source-material/`). Put lecture decks and extracted text in `source-material/<lecture id>/`.
- `scripts/build-placeholders.cjs`: makes an empty lecture file for any lecture in objectives.md that has no file yet (never overwrites) and regenerates `data/lectures-index.js`. If a lecture is added, also add its script tag to index.html.
- `.github/workflows/pages.yml`: GitHub Pages deployment from `main`.

## Lectures (class-schedule order = build order)

GU Anatomy & Physiology, GU History & Physical, Men's Health & Pharmacology, AKI, CKD, GU Malignancy, GU Procedures, Acid-Base, Glomerular Disorders, GU Infections (Urinary Tract), Incontinence, Neurogenic Bladder, BPH, Chronic Urinary Retention (those four are the "Urology Disorders" class), GU Emergencies, Sodium Disorders, Kidney Stones (on the schedule, no syllabus objectives), Central Line Simulation, Electrolytes (K, Mg, Cl, Phos), Application Session, DDx Schema, PEARL: Preventive Medicine (not on the schedule).

## Class schedule (front page)

- Anna (2026-11-29) sent her Canvas calendar: build lectures in class order, and show the schedule on the front page. `data/schedule.js` (`window.GU_SCHEDULE.days`: date, items with time, title, who, kind, `lectures` ids) + `schedule.js` (Mon-Fri week grid inside `.workspace`, today highlighted, past days faded, "Next up" box, tapping a class opens its first lecture via `window.PasemOpenLecture`). Classes run Mon 11/30 to Tue 12/15; exam date not known yet. The validator checks schedule lecture ids.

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
