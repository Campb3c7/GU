/* Questions hub registry (Anna, 2026-12-02): one place for extra multiple-choice questions, each tagged to the
   sub-objectives it tests, plus a Coverage map so new batches fill gaps instead of repeating what is covered.
   Engine: questions-hub.js. Report gaps from the command line: node scripts/coverage-report.cjs <lecture id>.

   COVERAGE (one file per syllabus lecture, data/coverage-<lecture id>.js):
     QuestionsHub.lecture({ id, title, short, by, decks: { key: "<slide-by-slide lecture id>" }, objectives: [O...] })
     O(n, text, [U...], group?)     one syllabus objective, verbatim; n = its number in the lecture (id "o<n>").
                                    group = sub-topic heading (e.g. "Renal Cancer", "Potassium").
     U(n, text, slides?)            one sub-objective: one exam-testable point. Full id "<lecture>|o<obj>-<n>".
                                    slides = "4-6, 9" in the lecture's main deck, or "II 12-14; I 3" with a deck key.
   QUESTIONS (one or more batch files per lecture, data/questions-<lecture id>-<batch>.js):
     QuestionsHub.add("<lecture id>", "<batch id>", [Q...])
     Q(["o1-2", "o3-1"], prompt, answer, [3 wrong], why)   tagged with 1+ sub-objective ids of that lecture
                                                         (short form; the lecture prefix is added). why = 1-4 sentences.
     Q(..., why, kind)    optional kind chip: "Case" (name the diagnosis), "Treatment", "Workup", "Fact", "Epi",
                          "Mechanism", "Math".
   ROUNDS (Anna, 2026-12-13): every batch is a "Round" on the lecture page (batch ids r1, r2, ... of ~25 mixed
   questions: cases, treatment, workup, facts, epidemiology). A batch over 30 questions is split into rounds of 25.
   Ids: objectives "o<n>", sub-objectives "o<n>-<m>", questions "<lecture>|<batch>|<index>". All are progress keys:
   only APPEND sub-objectives and questions; never renumber. New asks get a new batch id. */
(function () {
  "use strict";
  var reg = window.GU_QUESTIONS = window.GU_QUESTIONS || { lectures: [], batches: [] };
  window.QuestionsHub = {
    O: function (n, text, subs, group) { return { n: n, text: text, subs: subs || [], group: group || "" }; },
    U: function (n, text, slides) { return { n: n, text: text, slides: slides || "" }; },
    Q: function (subs, prompt, answer, wrong, why, kind) { return { subs: subs, prompt: prompt, answer: answer, wrong: wrong, why: why, kind: kind || "" }; },
    lecture: function (l) { reg.lectures.push(l); },
    add: function (lecture, batch, list) { reg.batches.push({ lecture: lecture, batch: batch, list: list }); }
  };
})();
