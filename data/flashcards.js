/* GU Flashcards registry (Anna, 2026-12-04): short active-recall cards for the concept-heavy lectures
   (AKI, CKD, Electrolytes, Acid-Base), one set per learning objective (or a small group of LOs).
   Each card asks ONE thing, has a short answer, and a one-line "why" or memory hook.

   Helpers (all take the same arguments):
     Flashcards.F(tag, front, back, why)   plain fact
     Flashcards.CE(tag, front, back, why)  cause → effect ("X happens. What follows?")
     Flashcards.VS(tag, front, back, why)  look-alike ("which one: prerenal or ATN?")
   `tag` groups cards whose answers look alike, so "Pick from 4" mode draws wrong choices from the
   same tag in the same lecture first. Every tag needs at least 4 different answers in its lecture
   (the validator checks), so a wrong choice is always the same kind of thing. For yes/no-style or
   one-of-a-kind answers, pass `wrong`, a list of 3 explicit wrong answers, as a 5th argument instead.

   Flashcards.set(id, title, lo, cards): `lo` is the objective(s) the set covers, verbatim or shortened.
   Flashcards.lecture({ id, title, short, lecture, by, sets }): `lecture` = the Learn/Test/Apply lecture id
   whose page shows a "Flashcards" card.

   Ids: card "<lecture>|<set>|<index>", progress keys under gu:flashcards:progress. Only APPEND cards to a
   set and sets to a lecture; never insert, reorder or rename. No doses or statistics unless the LO asks. */
(function () {
  "use strict";
  window.GU_FLASHCARDS = window.GU_FLASHCARDS || { lectures: [] };
  function card(kind) {
    return function (tag, front, back, why, wrong) { var c = { kind: kind, tag: tag, front: front, back: back, why: why }; if (wrong) c.wrong = wrong; return c; };
  }
  window.Flashcards = {
    F: card("fact"),
    CE: card("cause"),
    VS: card("vs"),
    set: function (id, title, lo, cards) { return { id: id, title: title, lo: lo, cards: cards }; },
    lecture: function (cfg) {
      cfg.sets.forEach(function (s) {
        s.cards.forEach(function (c, i) { c.id = cfg.id + "|" + s.id + "|" + i; c.set = s.id; });
      });
      window.GU_FLASHCARDS.lectures.push(cfg);
      return cfg;
    }
  };
}());
