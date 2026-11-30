/*
  Course list for the GU study site.

  Course -> lecture -> objectives -> cards / test / apply
  - cards: { title, html or body, highYield }
  - questions: { prompt, choices, correct, explanation, card }
  - correct is zero-based: 0 means the first choice.
  - card is optional and zero-based. It links a question to its Learn card
    for Recall mode; when omitted, Recall chooses the best keyword match.

  Each lecture's objectives live in data/<lecture id>.js as
  window.GU_OBJECTIVES["<lecture id>"]. Lecture order and titles come from
  data/lectures-index.js (generated from source-material/objectives.md).
*/
window.SEMESTER = {
  title: "GU / Nephrology",
  courses: [
    {
      id: "gu-nephrology",
      title: "GU / Nephrology",
      short: "PHAS 529",
      icon: "🫘",
      color: "gold",
      description: "PHAS 529 Nephrology CMM: kidney, urinary tract, electrolytes, acid-base, urology and men's health.",
      lectures: (window.GU_LECTURE_LIST || []).map(function (item) {
        return {
          id: item.id,
          title: item.title,
          description: "",
          objectives: (window.GU_OBJECTIVES || {})[item.id] || []
        };
      })
    }
  ]
};
