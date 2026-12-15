/* Why mode (Anna, 2026-12-15): a no-quiz way through Slide by slide for the dense kidney lectures
   (AKI I-II, CKD III-IV, Sodium, Electrolytes, Acid-Base). Slide on the left, a deeper "why" on the right
   (the mechanism behind each symptom, hallmark, lab and treatment, at exam depth, tied to the LOs).
   Active recall without multiple choice or typing: "Explain it" prompts appear after the slide they follow;
   she explains to herself, taps Show answer, then marks Got it or Shaky. Shaky ones come back later in the
   session and in a review queue across sessions (light Leitner spacing). Engine: why-mode.js.

     WhyMode.lecture("<slide-by-slide lecture id>", {
       why: { <slide n>: "<html>", ... },          // right panel; a slide with none falls back to its old why
       ask: [ WhyMode.A(afterSlide, prompt, "<html model answer>"), ... ]
     });

   Prompt ids "<lecture>|w|<index>" are progress keys: only APPEND to ask. Prompts test concepts and mechanisms
   ("Explain why..."), never isolated facts. Doses/statistics only where an LO asks.
   Shared html classes: <ol class="wy-chain"> (cause → effect steps), <div class="wy-hook"> (memory hook),
   <div class="wy-exam"> (how it shows up on the exam), <span class="wy-k"> (key term). */
(function () {
  "use strict";
  var reg = window.WHY_MODE = window.WHY_MODE || { lectures: {}, order: [] };
  window.WhyMode = {
    A: function (after, prompt, answer) { return { after: after, prompt: prompt, answer: answer }; },
    lecture: function (id, o) {
      if (!reg.lectures[id]) reg.order.push(id);
      reg.lectures[id] = { why: o.why || {}, ask: o.ask || [] };
    }
  };
})();
