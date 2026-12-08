/*
  GU Medications tool data. The same drugs come back across many GU lectures
  (loop diuretics in AKI, CKD, Glomerular and Electrolytes; NSAIDs in Stones, AKI and
  Glomerular...), so they are grouped by drug class, not by lecture; each medication
  lists the lectures that teach it. Each group file (data/meds-gu-*.js) sets its own
  global; this file gathers them. Question ids are "<medication id>|<index>": only append.
*/
window.GU_MEDICATIONS = {
  lectures: [window.GU_MEDS_TESTOSTERONE, window.GU_MEDS_SEXUAL, window.GU_MEDS_ANTIBIOTICS, window.GU_MEDS_UROLOGY, window.GU_MEDS_BLADDER,
    window.GU_MEDS_DIURETICS, window.GU_MEDS_CKD, window.GU_MEDS_ANEMIA, window.GU_MEDS_MBD,
    window.GU_MEDS_POTASSIUM, window.GU_MEDS_MG_PHOS, window.GU_MEDS_STONES, window.GU_MEDS_ACID_BASE,
    window.GU_MEDS_IMMUNO, window.GU_MEDS_ONCOLOGY, window.GU_MEDS_EMERGENCY, window.GU_MEDS_SODIUM, window.GU_MEDS_GUIDES].filter(Boolean)
};
