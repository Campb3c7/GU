# GU study site guide

Static GitHub Pages study site for PHAS 529 Nephrology CMM, built as a copy of the `Campb3c7/pasem2` site (same shell, styles and Learn/Test/Apply/Recall engine). No build step, no framework. When a tool from pasem2 is wanted here (Diseases, Concepts, Medications, brain maps, slide by slide, etc.), copy its engine from pasem2 and adapt it rather than inventing a new one.

## Structure

- `index.html`: page shell only; no course content. Every local CSS/JS URL carries `?v=<stamp>` so phones don't mix a new page with cached old files (Anna saw a broken page 2026-11-30): bump the stamp on every change (`sed -i 's/?v=[0-9]*/?v='$(date +%Y%m%d%H%M)'/g' index.html`) and give new script tags one. Loads `data/lectures-index.js`, each lecture file, `data/semester.js`, `app.js`, `data/schedule.js`, `schedule.js`, `keyboard.js`.
- `styles.css`: shared visual design (copied whole from pasem2, so pasem2 tools' CSS is already there).
- `app.js`: Learn/Test/Apply/Recall behavior and local progress (keys start with `gu:`).
- `keyboard.js`: A/B/C/D picks an answer, Space goes to the next question, H shows a hint. New quiz UIs register their Next button id in `NEXT_BUTTONS`.
- `data/semester.js`: one course, `gu-nephrology`, whose lectures come from `data/lectures-index.js`.
- `data/<lecture id>.js`: `window.GU_OBJECTIVES["<lecture id>"] = [objectives]`.
- `source-material/objectives.md`: the full syllabus objectives, verbatim, grouped by lecture. Repo-only (the Pages workflow skips `source-material/`). Put lecture decks and extracted text in `source-material/<lecture id>/`.
- `scripts/build-placeholders.cjs`: makes an empty lecture file for any lecture in objectives.md that has no file yet (never overwrites) and regenerates `data/lectures-index.js`. If a lecture is added, also add its script tag to index.html.
- `.github/workflows/pages.yml`: GitHub Pages deployment from `main`.

## Lectures (class-schedule order = build order)

GU Anatomy & Physiology, GU History & Physical, Men's Health & Pharmacology, AKI, CKD, GU Malignancy, GU Procedures, Acid-Base, Glomerular Disorders, GU Infections (Urinary Tract), Incontinence, Neurogenic Bladder, BPH, Chronic Urinary Retention (those four are the "Urology Disorders" class), GU Emergencies, Sodium Disorders, Kidney Stones (on the schedule, no syllabus objectives: its objectives in objectives.md come from the deck outline), Central Line Simulation, Electrolytes (K, Mg, Cl, Phos), Application Session, DDx Schema, PEARL: Preventive Medicine (not on the schedule).

## Class schedule (front page)

- Anna (2026-11-30): this repo has only one course, so there is no course list or hero: the site opens straight into the GU course, and the header has Lectures / Schedule buttons (`#nav-lectures`, `#nav-schedule`; schedule lives in `#schedule-view`).
- Anna (2026-11-29) sent her Canvas calendar: build lectures in class order, and show the schedule on the front page. `data/schedule.js` (`window.GU_SCHEDULE.days`: date, items with time, title, who, kind, `lectures` ids) + `schedule.js` (Mon-Fri week grid inside `.workspace`, today highlighted, past days faded, "Next up" box, tapping a class opens its first lecture via `window.PasemOpenLecture`). Classes run Mon 11/30 to Tue 12/15; study days Wed 12/16 and Thu 12/17 (Group Exam, Nephro Exam, Scholarship Cognitive 3 due 12/17 11:59 PM); GU/Renal Exam Fri 12/18 at 10:00 AM (Anna, 2026-11-30). The validator checks schedule lecture ids.

Built with Learn/Test/Apply/Recall: GU Anatomy & Physiology (10 objective blocks), GU History & Physical (7, one per objective), Men's Health & Pharmacology (10 sections grouping its 13 objectives), AKI (14, one per objective; from AKI & CKD decks Parts I-II), CKD (18 sections covering all 21 objectives, 11-12 and 20-21 merged; from Parts III-IV), GU Malignancy (11 sections; Apply also uses the Case Studies deck, patients by age/sex only), GU Procedures (5 sections), Acid-Base (9 sections), GU Infections / urinary-tract (10 sections), Electrolytes (15 sections), Kidney Stones (8 sections). Lectures not yet built are placeholders: one objective per syllabus line, empty cards/test/apply. When building a lecture, the objectives may be regrouped into sections (pasem2 makes one section per objective block) since no progress is saved on empty objectives yet; once content exists, ids are progress keys.

## Slide by slide

- Anna (2026-11-30) asked for pasem2's Cardio 3 "Slide by slide" section here too. Launch `#gu-slides-launch` (blue box in the `data-course-tools="gu-nephrology"` row), view `#gu-slides-view`. Engine `slides-study.js` (copied from pasem2; ids renamed `gu-slides-*`, progress `gu:slides:gu-nephrology:progress`).
- Per lecture: `data/slide-text-<lecture>.js` (generated: `python3 scripts/extract-slides.py source-material` then `node scripts/build-slide-text.cjs <lecture>`; do not hand-edit), `data/slides-<lecture>.js` (`SlideStudy.lecture({...})`, LOs in slide order, every slide exactly once, `S(n, title, { pic, html, why, q })`, `Q(prompt, answer, [3 wrong], why)`), `data/final-<lecture>.js` (whole-deck Final test, `F(slide, ...)`, new questions, every LO). Load order in index.html: slide-study, then per lecture slide-text, slides, final, then `slides-study.js`.
- Pictures `images/<prefix>-slides/slide-NNN.webp` (deck → PDF with soffice → pdftoppm 1280 px → webp q72). Decks live in `source-material/slides/<lecture>.pptx`. Anatomy slide 108 is a personal photo of children and is blanked.
- Final tests ask only what the lecture's LOs make testable (Anna, 2026-12-01: the Men's Health final was "pulling stupid stuff" like dosages). No doses unless the LO asks for them (Men's Health says "no dosages"; Electrolytes asks for some), no survival rates, case counts, costs or other statistics unless the LO asks (CKD epidemiology and cost ranking are in its LOs). Prefer short vignettes and "why" questions. 71 final questions were rewritten in place on 2026-12-01.
- Question ids `<lecture>|s<slide>|<i>`, `<lecture>|<lo>|r|<i>`, `<lecture>|final|<i>`: only append. Run `node scripts/validate-slide-study.cjs` after editing.
- Built: GU Anatomy & Physiology (Palmer, 108 slides, 10 LO blocks, 60-question final), GU History & Physical (Marriott, 100 slides, 8 LO blocks, 54-question final), Men's Health & Pharmacology (Palmer, 115 slides, 14 LO blocks in slide order, 75-question final; slide 63 is a personal photo and is blanked). Every drug is named by brand AND generic (Anna must know both).
- AKI is two slide-by-slide lectures, one per deck: `aki-part-1` (Gulczinski Part I, renal physiology, 57 slides, 7 LO blocks, 51-question final; pictures `images/aki1-slides/`) and `aki-part-2` (Part II, AKI, 75 slides, 10 LO blocks, 72-question final; `images/aki2-slides/`). Slides the deck leaves blank for class (Part I slide 7; Part II 7, 27, 37, 40, 48, 50, 61, 68, 72) have `html` overrides with standard-teaching answers and a `.ss-note` line saying so. CKD is two slide-by-slide lectures: `ckd-part-3` (Part III, CKD/dialysis/access/transplant/costs/no treatment, 86 slides, 14 LO blocks, 69-question final; `images/ckd3-slides/`; blank slides 25, 31, 45 overridden) and `ckd-part-4` (Part IV, complications of uremia, ESAs, NSF, SHPT drugs, hyperkalemia, review questions and the Doug/Martin/Harlan AKI cases, 65 slides, 12 blocks, 65-question final; `images/ckd4-slides/`; blank slides 5, 12, 21, 45, 46, 57, 58, 60, 61, 65 overridden).

- GU Malignancy (Wireman, 73 slides, 9 blocks, 60-question final; `images/malig-slides/`). Ultrasound slides 49-51 are answered as cyst / seminoma / nonseminoma (our read). Slide 73's instructor email is stripped from the text file. Case studies deck: `source-material/slides/gu-malignancy-cases.pptx`.
- GU Procedures (Gardner, 44 slides, 8 blocks, 59-question final; `images/proc-slides/`).
- Acid-Base (Lark, 145 handout pages, 9 blocks, 91-question final) has NO pictures: Anna sent text only (`source-material/docs/acid-base.txt`, pages separated by blank lines). `img: ""` hides the picture (engine and validator allow it). `source-material/text/acid-base.md` comes from that txt (blocks = pages, page numbers stripped); tables and picture-only pages have `html` overrides, picture pages say so in a `.ss-note`.
- GU Infections is lecture id `urinary-tract` (Raaf UTI & Pyelonephritis deck, 102 slides, 9 blocks, 92-question final; `images/uti-slides/`). The deck is `source-material/slides/gu-infections.pptx`; its text is copied to `source-material/text/urinary-tract.md` for build-slide-text. Learn/Test/Apply also uses `source-material/docs/uti-pharmacology.docx`. Class-exercise slides 24, 25, 28, 29, 88 have answers filled in with a `.ss-note`.
- Electrolytes (Wireman, lecture id `electrolytes`, 166 slides, 12 blocks in slide order: basics, K, hypoK, hyperK, Mg, hypoMg, hyperMg, Cl, phosphate, hypophos, hyperphos, pop quiz review; 86-question final; `images/lytes-slides/`). The pop quiz slides (2-7, 160-165) and the blank "Two Minute GED" recaps (65, 96, 115, 159) have `html` overrides with answers/summaries and a `.ss-note`. Learn/Test/Apply has 15 sections; section 15 is Anna's blank class chart (`source-material/docs/electrolytes-chart.docx`: general info, etiology, clinical, evaluation, management) filled in for K, Mg, Cl and Phos.
- Kidney Stones (Raaf, lecture id `kidney-stones`, 86 slides, 10 blocks in slide order labeled "Outline 1-6" after the deck's outline slide, since the syllabus gives no LOs; 85-question final; `images/stones-slides/`). No doses or statistics tested; management size cutoffs are.
- `scripts/extract-slides.py` writes `source-material/text/<deck>.md` for every deck in `source-material/slides/`.

## Questions hub

- Anna (2026-12-02): she wants MORE questions (not an Anki deck), each tied to what it covers so new batches fill gaps instead of repeating. Header button `#nav-questions` opens `#questions-view`: Practice tab (per-lecture rounds of 20, unanswered first, per-LO practice, my misses; a miss comes back once; "What this tests" lists the sub-objectives, and on a miss offers the slide pictures) and Coverage tab (every lecture → objectives → sub-objectives with question count and answered count; red = no questions, gold = 1-2, green = 3+; filters Everything / Gaps / Not answered yet).
- `data/questions-hub.js` (registry `window.GU_QUESTIONS`, helpers `QuestionsHub.O/U/Q/lecture/add`, format documented at its top) + `questions-hub.js` (engine). Hub questions are separate from Learn/Test/Apply and Slide by slide.
- Coverage map: one file per syllabus lecture, `data/coverage-<lecture id>.js`. Objectives are verbatim from `source-material/objectives.md`, numbered in syllabus order (`o<n>`; `group` gives sub-topic headings in Malignancy and Electrolytes); sub-objectives `o<n>-<m>` are single exam-testable points with slide refs (`"4-6, 9"`, or with deck keys `"I 4; II 12"` for AKI and `"III n"`/`"IV n"` for CKD). Only what the LOs make testable: doses only where an LO asks (Electrolytes), no statistics. Electrolytes LO 41 says "pseudohyperkalemia" but the slides teach pseudohyperphosphatemia; its subs follow the slides. Kidney Stones uses the deck-outline objectives.
- Questions: batch files `data/questions-<lecture id>-<batch>.js` with `QuestionsHub.add("<lecture id>", "<batch id>", [Q(["o1-2", "o3-1"], prompt, answer, [3 wrong], why)])`, script tag after the coverage files and before `questions-hub.js`. Ids `<lecture>|<batch>|<index>` and sub-objective ids are progress keys (`gu:questions:progress`): only APPEND; a new ask gets a new batch id.
- "Make N questions for <lecture>": run `node scripts/coverage-report.cjs <lecture id>` (gaps first; no argument = one line per lecture), write the batch aiming at the lowest-count sub-objectives so every sub gets questions before any gets many, prefer short vignettes and "why" questions, one-sentence why, choices similar in length. A new lecture (Glomerular, Urology Disorders, Emergencies, Sodium...) gets its coverage file when its deck arrives.
- Explanations (Anna, 2026-12-02: "make sure that they have good explanations"): hub whys may run to two sentences: why the answer is right, and where it helps, why the tempting wrong choice is wrong.
- Anna goes one lecture at a time in schedule order, 100 questions each. Built: GU Anatomy & Physiology `b1` (100 questions, every one of its 78 subs covered).
- Run `node scripts/validate-questions.cjs` after editing (files loaded in order, ids in order, slide refs in range, tags exist, 3 distinct wrong answers, no repeated prompt in a lecture).

## Content rules (same as pasem2)

- Course → lecture → objectives → cards/test/apply. Learn, Test and Apply show objective launchers and run one objective one card/question at a time. Recall owns no content.
- One learning card per concept; prefer rich `html` with comparison tables, high-yield boxes and useful mnemonics.
- Test = direct recall. Apply = clinical vignettes with plausible distractors. 4 choices; `correct` is zero-based; `card` optionally links a question to a Learn card for Recall.
- Every explanation is one short "why" sentence.
- IDs use lowercase letters, numbers and dashes and stay stable once progress is saved. Only append questions.
- Facts not in the lecture deck are marked "(standard teaching)". Never add patient-identifying information.

## Validation

Run `node scripts/validate-lectures.cjs` after editing lecture data. Open `index.html` through a local HTTP server, click through the course, and check the browser console for errors.
