/*
  PHAS 529 class schedule (from Anna's Canvas calendar, 2026-11-29). Drives the front-page
  schedule graphic and the build order of lectures.
  Item: { time, title, who, kind, lectures: [lecture ids it covers], note }
  kind: "lecture" | "async" (asynchronous) | "exam" | "sim" | "app" (application session) | "due" | "virtual" | "study" (study day)
*/
window.GU_SCHEDULE = {
  course: "gu-nephrology",
  days: [
    { date: "2026-11-30", items: [
      { time: "10:00 AM", title: "GU Anatomy", who: "Palmer", kind: "lecture", lectures: ["gu-anatomy-physiology"] },
      { time: "12:00 PM", title: "GU H&P", who: "Marriott", kind: "lecture", lectures: ["gu-history-physical"] },
      { time: "2:00 PM", title: "Men's Health", who: "Palmer", kind: "lecture", lectures: ["mens-health-pharm"] }
    ] },
    { date: "2026-12-01", items: [
      { time: "9:00 AM", title: "Spiral Exam", kind: "exam" },
      { time: "1:00 PM", title: "AKI", who: "Gulczinski", kind: "lecture", lectures: ["aki"] }
    ] },
    { date: "2026-12-02", items: [
      { time: "9:00 AM", title: "CKD with Pharm", who: "Gulczinski", kind: "lecture", lectures: ["ckd"] },
      { time: "2:00 PM", title: "GU Malignancy", who: "Wireman", kind: "async", lectures: ["gu-malignancy"], note: "Due 11:59 PM" }
    ] },
    { date: "2026-12-03", items: [
      { time: "9:00 AM", title: "GU Procedures", who: "Gardner", kind: "async", lectures: ["gu-procedures"] },
      { time: "12:00 PM", title: "Acid Base", who: "Lark", kind: "lecture", lectures: ["acid-base"] }
    ] },
    { date: "2026-12-04", items: [
      { time: "9:00 AM", title: "Glomerular Disorders", who: "Perry", kind: "lecture", lectures: ["glomerular-disorders"] },
      { time: "2:00 PM", title: "GU Infections", who: "Raaf", kind: "lecture", lectures: ["urinary-tract"] }
    ] },
    { date: "2026-12-07", items: [
      { time: "9:00 AM", title: "Urology Disorders", who: "Palmer", kind: "lecture", lectures: ["incontinence", "neurogenic-bladder", "bph", "chronic-urinary-retention"], note: "Incontinence, neurogenic bladder, BPH, retention" },
      { time: "1:00 PM", title: "GU Emergencies", who: "Marriott", kind: "lecture", lectures: ["gu-emergencies"] }
    ] },
    { date: "2026-12-08", items: [
      { time: "9:00 AM", title: "Sodium Disorders", who: "Gulczinski", kind: "lecture", lectures: ["sodium-disorders"], note: "9 AM and 1 PM" },
      { time: "2:30 PM", title: "Kidney Stones", who: "Raaf", kind: "lecture", lectures: ["kidney-stones"] }
    ] },
    { date: "2026-12-09", items: [
      { time: "9:00 AM", title: "Central Line Sim", kind: "sim", lectures: ["central-line-sim"] },
      { time: "12:00 PM", title: "Electrolyte Disorders", who: "Wireman", kind: "async", lectures: ["electrolytes"] }
    ] },
    { date: "2026-12-10", items: [
      { time: "9:00 AM", title: "Central Line Sim", kind: "sim", lectures: ["central-line-sim"] },
      { time: "12:00 PM", title: "Electrolyte Disorders", who: "Wireman", kind: "async", lectures: ["electrolytes"] },
      { time: "11:59 PM", title: "Select Electrolyte Disorders", kind: "due", lectures: ["electrolytes"] }
    ] },
    { date: "2026-12-11", items: [
      { time: "9:00 AM", title: "Application: Acid Base", who: "Lark", kind: "app", lectures: ["acid-base", "application-session"] }
    ] },
    { date: "2026-12-14", items: [
      { time: "9:00 AM", title: "Application: Anatomy & Men's Health", who: "Palmer", kind: "app", lectures: ["gu-anatomy-physiology", "mens-health-pharm", "application-session"] },
      { time: "10:30 AM", title: "Application: GU Emergencies", who: "Marriott", kind: "app", lectures: ["gu-emergencies", "application-session"] },
      { time: "1:00 PM", title: "Application: Electrolytes & GU Malignancy", who: "Wireman", kind: "virtual", lectures: ["electrolytes", "gu-malignancy", "application-session"] }
    ] },
    { date: "2026-12-15", items: [
      { time: "9:00 AM", title: "Application: AKI & CKD", who: "Gulczinski", kind: "app", lectures: ["aki", "ckd", "application-session"] },
      { time: "10:30 AM", title: "Application: Urology Disorders", who: "Palmer", kind: "app", lectures: ["incontinence", "bph", "application-session"] },
      { time: "12:30 PM", title: "Application: Infection & Stones", who: "Raaf", kind: "app", lectures: ["urinary-tract", "kidney-stones", "application-session"] },
      { time: "2:00 PM", title: "Application: Glomerular Disorders", who: "Perry", kind: "app", lectures: ["glomerular-disorders", "application-session"] },
      { time: "11:59 PM", title: "DDx Schema", kind: "due", lectures: ["ddx-schema"] }
    ] },
    { date: "2026-12-16", items: [
      { time: "All day", title: "GU/Renal Study Day", kind: "study" }
    ] },
    { date: "2026-12-17", items: [
      { time: "All day", title: "GU/Renal Study Day", kind: "study" },
      { time: "11:59 PM", title: "Group Exam", kind: "due" },
      { time: "11:59 PM", title: "Nephro Exam", kind: "due" },
      { time: "11:59 PM", title: "Scholarship Cognitive 3", kind: "due" }
    ] },
    { date: "2026-12-18", items: [
      { time: "10:00 AM", title: "GU/Renal Exam", kind: "exam" }
    ] }
  ]
};
