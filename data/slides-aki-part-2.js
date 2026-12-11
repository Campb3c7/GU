/* AKI & CKD Part II (Gulczinski): acute kidney injury, slide by slide. Slide text: data/slide-text-aki-part-2.js (generated).
   Pictures: images/aki2-slides/. Several slides are left blank for class discussion (7, 37, 40, 48, 50, 61, 68, 72);
   their answers are filled in from standard teaching and marked so. Question ids "aki-part-2|s<slide>|<i>",
   "aki-part-2|<lo>|r|<i>": only append. */
(function () {
  "use strict";
  var S = SlideStudy.S, Q = SlideStudy.Q;
  var NOTE = "<p class=\"ss-note\">This slide is left blank for class; the answers here are standard teaching.</p>";

  SlideStudy.lecture({
    id: "aki-part-2",
    title: "AKI Part II: Acute kidney injury",
    short: "AKI Part II",
    by: "Gulczinski",
    img: "images/aki2-slides/slide-{nnn}.webp",
    los: [
      /* ---------------------------------------------------------------- 8 */
      {
        id: "lo8", label: "LO 8", title: "What AKI is, KDIGO criteria and the three types",
        objective: "List the diagnostic criteria for AKI and describe how it is classified.",
        slides: [
          S(1, "Title: AKI and CKD, Part II", {
            why: "<p>Part II is AKI from start to finish: define it (KDIGO), sort it (pre-renal, intrinsic, post-renal), take the history and exam, read the labs (BUN:Cr, UA, FeNa), image or biopsy when needed, know who needs <b>urgent dialysis</b>, then the causes of <b>ATN</b> one by one and how to treat and discharge.</p>"
          }),
          S(2, "Renal failure: acute versus chronic", {
            why: "<p>Renal failure = the kidney fails to <b>clear wastes</b> and fails to <b>regulate fluid, electrolytes and pH</b>. <b>Acute</b> is often reversible; <b>chronic</b> is slowly progressive over years and rarely reversible.</p>",
            q: [
              Q("Which feature best separates acute from chronic renal failure?", "Acute is often reversible, chronic is rarely reversible", ["Acute is always fatal, chronic is never fatal", "Acute affects only electrolytes, chronic only wastes", "Acute is slowly progressive over years"], "Acute renal failure usually comes from a sudden insult like low blood flow, a toxin or obstruction, so removing the cause often lets the kidney recover. Chronic disease slowly destroys nephrons over months to years, and that scarring rarely reverses. Both can be serious, and both affect wastes and electrolytes."),
              Q("Renal failure is defined by failure to remove wastes and failure to regulate:", "Fluid, electrolyte and pH balance", ["Blood glucose", "Body temperature", "Red cell shape"], "Healthy kidneys do two jobs: clear metabolic wastes and keep the fluid, electrolytes and pH of the blood in balance. Renal failure is the loss of both, which is why patients develop edema, hyperkalemia and acidosis along with rising BUN and creatinine.")
            ]
          }),
          S(3, "How kidney disease presents", {
            why: "<p>Some patients have kidney symptoms (gross hematuria, flank pain) or extrarenal ones (edema, hypertension, uremia), but <b>most are asymptomatic</b> and are found by a <b>high creatinine or abnormal UA</b> on routine labs.</p>",
            q: [
              Q("How is kidney disease most often discovered?", "An elevated creatinine or abnormal UA on routine labs in an asymptomatic patient", ["Severe flank pain", "Gross hematuria", "Uremic frost on the skin"], "The kidneys have so much reserve that function can fall a lot before symptoms appear. So most kidney disease is found incidentally, from a high creatinine or an abnormal urinalysis on routine labs. Flank pain, gross hematuria and uremic frost are uncommon or late.")
            ]
          }),
          S(4, "AKI is common and serious", {
            why: "<p>AKI complicates <b>10-20% of admissions</b> and <b>40-60% of ICU admits</b>, is an <b>independent risk factor</b> for death, and about <b>15% progress to ESRD within 3 years</b>.</p>",
            q: [
              Q("About what share of ICU admissions are complicated by AKI?", "40-60%", ["1-2%", "10-20%", "80-90%"], "Critically ill patients have many kidney stresses at once: low blood pressure, sepsis, contrast and nephrotoxic drugs. That's why AKI complicates 40-60% of ICU admissions, far more than on general wards."),
              Q("About what share of AKI patients progress to ESRD within 3 years?", "15%", ["1%", "50%", "75%"], "AKI isn't always fully reversible; repeated or severe injury can leave permanent nephron loss. About 15% of patients with AKI progress to ESRD within 3 years, which is why AKI survivors need follow-up of kidney function.")
            ]
          }),
          S(5, "KDIGO criteria for AKI", {
            why: "<p>KDIGO (2012): an abrupt drop in function with <b>any one</b> of: creatinine <b>up ≥ 0.3 mg/dL in 48 hours</b>; creatinine <b>≥ 1.5 × baseline within 7 days</b>; urine output <b>&lt; 0.5 mL/kg/hr for more than 6 hours</b> (about &lt; 35 mL/hr in a 150 lb person; controversial). Hook: <b>\"0.3 in 2, 1.5 in 7, 0.5 for 6\"</b> (standard teaching).</p>",
            q: [
              Q("Which creatinine change meets the KDIGO definition of AKI?", "A rise of 0.3 mg/dL or more within 48 hours", ["A rise of 0.1 mg/dL within 48 hours", "A rise of 0.3 mg/dL over 6 months", "Any creatinine above 1.0 mg/dL"], "KDIGO defines AKI as an abrupt drop in function, and a creatinine rise of 0.3 mg/dL or more within 48 hours is enough. Even a small rise in a short time reflects a real fall in GFR. A rise over months would be CKD, not AKI."),
              Q("A creatinine rise to what multiple of baseline within 7 days meets KDIGO?", "1.5 times or more", ["1.1 times", "3 times only", "10 times"], "KDIGO also counts a rise to 1.5 times the baseline creatinine within the prior 7 days. This catches AKI that develops over several days rather than within 48 hours."),
              Q("Which urine output meets the KDIGO criterion?", "Less than 0.5 mL/kg/hr for more than 6 hours", ["Less than 2 mL/kg/hr for 1 hour", "Less than 1 L per day", "No urine for 30 minutes"], "A urine output below 0.5 mL/kg/hr for more than 6 hours means the kidneys aren't making urine normally, which defines AKI even before creatinine rises. Brief drops or single short periods don't count.")
            ]
          }),
          S(6, "Pre-renal azotemia", {
            pic: "<ul><li>Bar: 15% of the blood goes to the kidney to be cleaned | 5% perfuses the kidney</li></ul>",
            why: "<p>Pre-renal = less blood is sent to be <b>cleaned</b> (the 15%), but the kidney tissue itself (the 5%) is still perfused. The kidney is fine, it just is not getting enough to filter. When? Dehydration, bleeding, vomiting/diarrhea, heart failure, sepsis, cirrhosis, renal artery stenosis (standard teaching).</p>",
            q: [
              Q("In pre-renal azotemia, what is reduced?", "Blood sent to the kidney to be filtered, without loss of the kidney's own perfusion", ["Perfusion of the kidney tissue itself, killing tubular cells", "Urine flow out of the bladder", "The glomerular basement membrane"], "In pre-renal azotemia, less blood reaches the kidney to be filtered, so GFR falls, but the kidney tissue itself still gets enough blood to stay alive. The tubules are intact, which is why pre-renal AKI reverses quickly once flow is restored."),
              Q("Which situation causes pre-renal AKI?", "Severe vomiting and diarrhea", ["An enlarged prostate", "Gentamicin toxicity", "Multiple myeloma light chains"], "Vomiting and diarrhea cause volume loss, so less blood reaches the kidneys to be filtered and GFR falls (standard teaching). An enlarged prostate is post-renal, gentamicin causes ATN, and myeloma light chains cause intrinsic injury.")
            ]
          }),
          S(7, "Pre-Renal AKI (picture slide)", {
            html: "<ul><li>Pre-Renal AKI</li></ul>" + NOTE,
            why: "<p>This slide is blank in the deck (a picture shown in class). Use slide 37 and the Aleesha case (slides 35-36) for pre-renal causes.</p>"
          }),
          S(8, "Intrinsic (renal) azotemia", {
            why: "<p>Intrinsic = the <b>tubular cells themselves are hurt</b> and cannot reabsorb or secrete. <b>85%</b> is <b>acute tubular necrosis</b>, from two causes: <b>ischemia</b> or <b>nephrotoxins</b>. Less common: glomerulonephritis and acute interstitial nephritis.</p>",
            q: [
              Q("What share of intrinsic AKI is acute tubular necrosis?", "85%", ["15%", "50%", "100%"], "Acute tubular necrosis is by far the most common intrinsic cause, accounting for about 85% of intrinsic AKI. Glomerulonephritis and acute interstitial nephritis make up most of the rest."),
              Q("What are the two major causes of ATN?", "Ischemia and nephrotoxins", ["Stones and tumors", "Dehydration and diuretics", "BPH and strictures"], "Tubular cells are very active and need lots of oxygen, so prolonged low blood flow (ischemia) kills them. They also concentrate drugs and toxins, so nephrotoxins like aminoglycosides or contrast damage them directly. Those are the two main causes of ATN."),
              Q("Which is a less common intrinsic cause of AKI?", "Acute interstitial nephritis", ["Bladder outlet obstruction", "Hemorrhage", "Heart failure"], "Acute interstitial nephritis is an inflammation of the tissue around the tubules, usually an allergic reaction to drugs, and it's an intrinsic cause of AKI less common than ATN. Bladder outlet obstruction is post-renal, and hemorrhage and heart failure are pre-renal.")
            ]
          }),
          S(9, "Post-renal azotemia", {
            why: "<p>Post-renal = <b>obstruction</b> anywhere beyond the kidney; urine backs up into the tubules and becomes toxic. Most AKI can be diagnosed with a <b>good H&P and simple labs</b>.</p>",
            q: [
              Q("Post-renal AKI is caused by:", "Obstruction to urine flow beyond the kidney", ["Low renal blood flow", "Direct toxicity to tubular cells", "Glomerular inflammation"], "Post-renal AKI happens when urine can't drain because of a blockage below the kidneys, in the ureters, bladder or urethra. Low blood flow is pre-renal, and tubular toxicity and glomerular inflammation are intrinsic."),
              Q("How does obstruction injure the kidney?", "Urine backs up into the tubules and causes toxicity", ["It lowers cardiac output", "It releases light chains", "It blocks prostaglandins"], "When urine can't drain, pressure builds backward into the tubules, opposing filtration and injuring the tubular cells. Relieving the obstruction early usually lets the kidney recover.")
            ]
          })
        ],
        review: [
          Q("A 70 kg patient makes 25 mL/hr of urine for 8 hours with a stable creatinine. Does this meet KDIGO?", "Yes, by the urine output criterion", ["No, creatinine must rise", "No, it must last 24 hours", "Only if the BUN is over 80"], "For a 70 kg patient, 0.5 mL/kg/hr is 35 mL/hr. Making 25 mL/hr for 8 hours is below that for more than 6 hours, so it meets the KDIGO urine output criterion even with a stable creatinine."),
          Q("Creatinine goes from 1.0 to 1.4 mg/dL over 36 hours. Is this AKI by KDIGO?", "Yes, a rise of 0.3 or more within 48 hours", ["No, it must double", "No, it must exceed 2.0", "Only if urine output drops"], "A rise from 1.0 to 1.4 mg/dL is 0.4 mg/dL within 36 hours, which exceeds the 0.3 mg/dL within 48 hours KDIGO cutoff. Creatinine doesn't need to double or pass a set number."),
          Q("Which is the post-renal example?", "Bilateral hydronephrosis from an enlarged prostate", ["Hypotension during surgery", "Aminoglycoside toxicity", "Rhabdomyolysis"], "An enlarged prostate blocks urine flow out of the bladder, so urine backs up into both kidneys, causing bilateral hydronephrosis. That's post-renal. Hypotension is pre-renal, and aminoglycosides and rhabdomyolysis cause intrinsic injury."),
          Q("Which type of AKI damages the tubular cells directly?", "Intrinsic (renal)", ["Pre-renal", "Post-renal", "None of them"], "Intrinsic AKI involves direct damage to the kidney tissue itself, most often the tubular cells in ATN. Pre-renal AKI reduces flow without killing cells, and post-renal AKI is an outflow blockage.")
        ]
      },
      /* ---------------------------------------------------------------- 9 */
      {
        id: "lo9", label: "LO 9", title: "The history and physical in AKI",
        objective: "Discuss the elements of the H&P that would be important to determine the etiology of AKI, along with what type of AKI to which they would predispose a person.",
        slides: [
          S(10, "History: baseline labs, urine output, infection", {
            why: "<p>First question: <b>is this new or chronic?</b> Look for old creatinine and GFR. Then urine output (amount, color, incontinence, does it match intake and diuretic) and infection symptoms (dysuria, frequency, retention).</p>",
            q: [
              Q("Why look for prior serum creatinine and GFR values?", "To tell whether the kidney disease is new or chronic", ["To calculate the FeNa", "To decide on a renal biopsy", "To check for light chains"], "Comparing to old values tells you whether a high creatinine is new (AKI) or has been high for a long time (CKD). That changes the work-up and urgency."),
              Q("When asking about urine output, what should you compare it to?", "Fluid intake and response to any diuretic", ["Serum sodium", "Heart rate", "Hemoglobin"], "A patient who drinks well but makes little urine, or doesn't respond to a diuretic, has a kidney problem rather than just low intake. Comparing output to intake and diuretic response helps separate true oliguria from dehydration.")
            ]
          }),
          S(11, "History: hypotension, surgery, obstruction", {
            why: "<p><b>Hypotension or volume loss</b> (recent vitals, surgical EBL, heavy stool loss) and <b>recent surgery or anesthesia</b> (anesthetics and narcotics vasodilate, lowering BP) point to <b>pre-renal or ischemic</b> AKI. <b>Hesitancy, retention or frequency</b> point to <b>post-renal</b> obstruction.</p>",
            q: [
              Q("A patient had a large estimated blood loss in surgery yesterday. Which type of AKI does this predispose to?", "Pre-renal", ["Post-renal", "Light chain cast nephropathy", "Acute interstitial nephritis"], "Large blood loss lowers blood volume and pressure, so less blood reaches the kidneys to be filtered. That's a pre-renal cause, which can progress to ATN if prolonged."),
              Q("Why do anesthesia and narcotics raise AKI risk?", "They vasodilate and lower blood pressure", ["They block the bladder neck", "They are direct tubular toxins", "They release myoglobin"], "Anesthetics and narcotics dilate blood vessels, lowering blood pressure. When pressure falls, less blood reaches the kidneys, so filtration drops and pre-renal AKI can result."),
              Q("Urinary hesitancy and frequency in AKI suggest:", "Obstruction from incomplete emptying", ["Pre-renal volume loss", "Aminoglycoside toxicity", "Glomerulonephritis"], "Hesitancy and frequency suggest the bladder isn't emptying fully, often from prostate obstruction. If urine can't drain, it backs up and causes post-renal AKI.")
            ]
          }),
          S(12, "History: nephrotoxic medications", {
            why: "<p>Review <b>every</b> medication. Common nephrotoxins: <b>diuretics</b> (any type), <b>ACEi and ARBs</b>, <b>iodinated contrast</b> (CT, cardiac cath, fluoroscopy), <b>NSAIDs</b> (block prostacyclin, so the renal artery cannot dilate), <b>metformin</b> and certain antibiotics (<b>vancomycin, aminoglycosides</b>).</p>",
            q: [
              Q("How do NSAIDs harm the kidney according to the slide?", "They block prostacyclin, preventing renal artery vasodilation", ["They constrict the efferent arteriole", "They crystallize in the tubules", "They cause bladder outlet obstruction"], "Prostacyclin and other prostaglandins dilate the renal vessels, keeping blood flowing when the body is stressed. NSAIDs block their production, so the vessels constrict and kidney perfusion falls."),
              Q("Which antibiotics does the slide list as nephrotoxic?", "Vancomycin and aminoglycosides", ["Amoxicillin and azithromycin", "Doxycycline and clindamycin", "Nitrofurantoin and fosfomycin"], "Vancomycin and aminoglycosides are directly toxic to tubular cells and can cause ATN. That's why levels are monitored and kidney function checked. The other antibiotics listed aren't significantly nephrotoxic."),
              Q("Which drug class on the list acts by blocking the RAAS?", "ACE inhibitors and ARBs", ["Loop diuretics", "NSAIDs", "Aminoglycosides"], "ACE inhibitors and ARBs block angiotensin II, which normally constricts the efferent arteriole to keep glomerular pressure up. Without it, GFR falls, especially in volume-depleted patients.")
            ]
          }),
          S(13, "Physical exam: orthostasis, fluid, weight", {
            why: "<p><b>Orthostasis</b>: SBP drop <b>&gt; 20</b> or DBP drop <b>&gt; 10</b> at 1 and 3 minutes standing, or HR up <b>≥ 30</b>: dry, so think pre-renal. <b>Fluid overload</b>: JVD, rales, edema/anasarca. <b>Rapid weight gain</b> is almost always fluid.</p>",
            q: [
              Q("Which finding defines orthostasis on the slide?", "Systolic drop of more than 20 mmHg on standing", ["Systolic drop of 5 mmHg", "Heart rate rise of 10", "Diastolic rise of 10 mmHg"], "When a person stands, blood pools in the legs. If volume is low, blood pressure drops more than 20 mmHg systolic (or 10 diastolic), showing that intravascular volume is depleted, which supports a pre-renal cause."),
              Q("A heart rate rise of how much on standing suggests orthostasis?", "30 or more", ["5 or more", "10 or more", "60 or more"], "When volume is low, the heart speeds up to maintain blood pressure on standing. A rise of 30 beats per minute or more is a sign of volume depletion."),
              Q("Rapid weight gain in an AKI patient is almost certainly:", "Fluid overload", ["Muscle gain", "Fat gain", "Lab error"], "Fluid can be gained or lost much faster than fat or muscle. A rapid weight gain in a patient with AKI almost certainly reflects retained fluid because the kidneys aren't excreting it.")
            ]
          }),
          S(14, "Physical exam: bladder, prostate, post-void residual", {
            why: "<p>Feel for a <b>palpable bladder</b>, especially in the <b>agitated or restless</b> patient (overflow incontinence: voiding but still full). <b>Rectal exam</b> for BPH. <b>Post-void residual</b> by straight cath or bladder scan: more than <b>200-250 mL</b> = retention.</p>",
            q: [
              Q("What post-void residual volume is the threshold for retention?", "More than 200-250 mL", ["More than 20 mL", "More than 50 mL", "More than 1,000 mL"], "A healthy bladder empties almost completely after voiding. A residual over 200-250 mL means it isn't emptying, which can cause post-renal AKI."),
              Q("An agitated elderly patient keeps voiding small amounts. What should you check?", "A palpable bladder from overflow incontinence", ["Orthostatic vitals only", "Serum CK", "Urine eosinophils"], "An agitated elderly patient who keeps voiding small amounts may actually have a full bladder that's only overflowing. Feeling for a palpable bladder catches urinary retention, a reversible post-renal cause of AKI."),
              Q("Why do a rectal exam in AKI?", "To look for BPH causing retention", ["To check for hemorrhoids causing blood loss", "To test for light chains", "To feel the kidneys"], "An enlarged prostate can block urine flow out of the bladder, causing retention and post-renal AKI. The rectal exam lets you feel the prostate size.")
            ]
          }),
          S(15, "Symptoms of AKI", {
            why: "<p>Most AKI is <b>silent</b>, or the underlying illness dominates. If present: low or no urine (anuria), <b>flank pain</b> (usually one side), discolored urine, edema/dyspnea from overload, hypertension.</p>",
            q: [
              Q("What do most patients with AKI have in the way of symptoms?", "None, or the underlying illness dominates", ["Severe bilateral flank pain", "Gross hematuria", "Seizures"], "Most AKI causes no symptoms of its own, and the illness that caused it, like sepsis or heart failure, dominates the picture. AKI is usually found by rising creatinine or falling urine output."),
              Q("Which is a symptom of AKI listed on the slide?", "Edema and dyspnea from volume overload", ["Hypotension from vasodilation", "Polyuria with thirst", "Fever with a rash"], "When the kidneys can't excrete salt and water, fluid builds up, causing edema in the legs and fluid in the lungs that makes patients short of breath. Hypotension, polyuria and rash aren't typical AKI symptoms.")
            ]
          }),
          S(16, "Not-to-miss findings", {
            why: "<p><b>Fever + arthralgias + lung lesions on CXR</b> = possible <b>vasculitis</b>: get an <b>expedited renal biopsy</b>. <b>Recent aortic catheterization + livedo reticularis</b> = <b>cholesterol (atheromatous) emboli</b>. Aortic catheterization examples: cardiac cath, angiography, endovascular aneurysm repair (standard teaching).</p>",
            q: [
              Q("A patient with AKI has fever, arthralgias and lung lesions on CXR. What is needed?", "An expedited renal biopsy for possible vasculitis", ["A non-contrast CT for stones", "A bladder scan", "Hydration and repeat labs in a week"], "Fever, joint pain and lung lesions with AKI suggest a systemic vasculitis attacking the kidneys and lungs. That can destroy the kidneys quickly and needs an urgent biopsy to confirm and start treatment."),
              Q("AKI with livedo reticularis after a cardiac catheterization suggests:", "Cholesterol emboli", ["Contrast nephropathy only", "Rhabdomyolysis", "BPH"], "Passing catheters through an atherosclerotic aorta can dislodge cholesterol crystals that lodge in small arteries of the kidneys and skin. Livedo reticularis (a lacy purple rash) plus AKI after the procedure points to cholesterol emboli."),
              Q("Which is an example of an aortic catheterization procedure?", "Cardiac catheterization", ["Colonoscopy", "Lumbar puncture", "Foley placement"], "A cardiac catheterization passes a catheter through the aorta to reach the heart, which can scrape plaque off the aortic wall (standard teaching). Colonoscopy and Foley placement don't involve the aorta.")
            ]
          }),
          S(17, "CKD symptoms", {
            why: "<p>CKD is usually silent too. Symptoms start around <b>stage 3b</b>: <b>fatigue</b> (anemia), <b>anorexia and nausea</b>, and <b>declining cognition</b>.</p>",
            q: [
              Q("At about what CKD stage do symptoms begin?", "Stage 3b", ["Stage 1", "Stage 2", "Only at stage 5"], "The kidneys have a lot of reserve, so CKD stays silent through the early stages. Symptoms like fatigue and nausea usually begin around stage 3b, when GFR falls below about 45."),
              Q("Why are CKD patients easily fatigued?", "Anemia of CKD", ["Hypercalcemia", "Hypoglycemia", "Low BUN"], "Damaged kidneys make less erythropoietin, so red cell production falls and the patient becomes anemic. Anemia lowers oxygen delivery, causing weakness and easy fatigue.")
            ]
          })
        ],
        review: [
          Q("A 78-year-old man with AKI has a suprapubic mass and dribbling. Which type of AKI is most likely?", "Post-renal", ["Pre-renal", "Ischemic ATN", "Contrast nephropathy"], "A suprapubic mass in an older man with dribbling suggests a full bladder that can't empty, usually from prostate obstruction. Urine backing up into the kidneys causes post-renal AKI."),
          Q("A patient with AKI drops her BP from 118/70 to 94/62 on standing. Which type of AKI does this suggest?", "Pre-renal from volume depletion", ["Post-renal from obstruction", "AIN from an antibiotic", "Light chain nephropathy"], "A drop in blood pressure on standing means intravascular volume is low. That lowers kidney perfusion and filtration, which is pre-renal AKI."),
          Q("Which medication review finding is most likely to explain AKI in a patient taking lisinopril, furosemide and ibuprofen?", "The combination of ACEi, diuretic and NSAID", ["The lisinopril alone is never a problem", "Only the ibuprofen matters", "None are nephrotoxic"], "The diuretic lowers volume, the ACE inhibitor removes efferent constriction, and the NSAID removes afferent dilation. Together they cut glomerular pressure from every direction, a combination often called the \"triple whammy\" (standard teaching)."),
          Q("A patient had an angiogram 2 weeks ago and now has AKI with a lacy purple rash on the legs. What is most likely?", "Cholesterol emboli", ["Rhabdomyolysis", "Pre-renal from vomiting", "Tumor lysis syndrome"], "An angiogram can dislodge cholesterol plaque from the aorta, which travels to small arteries in the kidneys and skin. AKI with a lacy purple rash weeks later points to cholesterol emboli.")
        ]
      },
      /* ---------------------------------------------------------------- 10 */
      {
        id: "lo10", label: "LO 10", title: "Labs, BUN:Cr, urinalysis, FeNa, imaging and biopsy",
        objective: "Detail the laboratory workup of AKI including the diagnostic utility of the fractional excretion of sodium (FeNa) and indications for imaging and renal biopsy in AKI.",
        slides: [
          S(18, "Renal failure labs", {
            why: "<p>Normals to know: <b>creatinine 0.8-1.1</b>, <b>BUN 8-25</b>, <b>K 3.5-5</b> (treat at <b>≥ 5.5</b>), <b>phosphorus 2.5-4.5</b>. Metabolic acidosis: ABG or the <b>bicarbonate on the chem panel</b>.</p>",
            q: [
              Q("At what potassium level does the slide say to start actively treating?", "5.5 mEq/L or higher", ["4.5 mEq/L or higher", "5.0 mEq/L or higher", "7.0 mEq/L or higher"], "Normal potassium is 3.5-5 mEq/L. The slide says to start active treatment at 5.5 or higher because rising potassium can cause fatal arrhythmias."),
              Q("What is the normal range for BUN on the slide?", "8-25 mg/dL", ["0.8-1.1 mg/dL", "2.5-4.5 mg/dL", "40-80 mg/dL"], "Normal BUN is 8-25 mg/dL. The 0.8-1.1 range is creatinine, and 2.5-4.5 is phosphorus."),
              Q("Where can you look for metabolic acidosis without an ABG?", "The bicarbonate on the chemistry panel", ["The hemoglobin", "The urine specific gravity", "The BUN alone"], "Metabolic acidosis consumes bicarbonate, so a low bicarbonate on a basic chemistry panel suggests it even without an ABG. Hemoglobin and specific gravity don't reflect acid-base status.")
            ]
          }),
          S(19, "BUN:creatinine ratio", {
            why: "<p>Normal BUN:Cr is about <b>15:1</b>. In <b>pre-renal</b> AKI, BUN rises two ways (less filtered, and <b>more urea reabsorbed</b> because filtrate flows slowly) while creatinine rises only one way, so the ratio climbs.</p>",
            q: [
              Q("What is the normal BUN:creatinine ratio?", "About 15:1", ["About 5:1", "About 40:1", "About 1:1"], "Normally BUN is about 15 times the creatinine. Ratios much higher suggest pre-renal causes, and ratios near normal suggest intrinsic damage."),
              Q("In pre-renal AKI, why does BUN rise more than creatinine?", "Less is filtered and more urea is reabsorbed from slow-moving filtrate", ["Creatinine is secreted more", "The liver makes more urea", "Creatinine is reabsorbed"], "When GFR falls, both BUN and creatinine rise. But in pre-renal states the filtrate moves slowly, so the tubules reabsorb more urea (creatinine isn't reabsorbed). That extra urea reabsorption makes BUN rise more than creatinine.")
            ]
          }),
          S(20, "BUN:Cr in intrinsic AKI", {
            why: "<p>In <b>intrinsic</b> AKI the damaged tubule <b>cannot reabsorb urea</b>, so both rise together and the ratio stays near <b>15:1</b>. <b>Pure pre-renal</b> shifts it to <b>20:1</b> or more.</p>",
            q: [
              Q("A patient's BUN is 60 and creatinine is 2.0 (ratio 30:1). Which type of AKI does this favor?", "Pre-renal", ["Intrinsic ATN", "Light chain nephropathy", "Post-renal only"], "A BUN:creatinine ratio of 30:1 is well above the normal 15:1, showing extra urea reabsorption from slow-moving filtrate. That pattern points to pre-renal AKI."),
              Q("Why does the BUN:Cr ratio stay near 15:1 in intrinsic AKI?", "Damaged tubules cannot reabsorb extra urea", ["Creatinine stops being filtered", "BUN is not filtered", "The liver stops making urea"], "In intrinsic AKI, damaged tubules can't reabsorb extra urea. BUN and creatinine both rise because of reduced filtration, but in proportion, so the ratio stays near normal.")
            ]
          }),
          S(21, "Urinalysis, part 1", {
            why: "<p>The workup starts with the <b>UA</b>. Specific gravity 1.005-1.025 shows concentration. Nitrites and leukocyte esterase suggest UTI. Glucose spills with poor DM control (or normally in pregnancy). <b>Protein is the most significant UA finding in CKD and AKI.</b></p>",
            q: [
              Q("Which UA finding does the slide call the most significant in CKD and AKI?", "Protein", ["Ketones", "Bilirubin", "Specific gravity"], "Protein in the urine shows that the glomerular filter or tubules are damaged. It's the most important marker of kidney damage and predicts progression in both CKD and AKI."),
              Q("What does the urine specific gravity tell you?", "How concentrated the urine is", ["Whether there is an infection", "Whether there is protein", "The serum creatinine"], "Specific gravity measures how concentrated the urine is. A high value shows the kidneys are conserving water, while a fixed low value suggests the tubules can't concentrate."),
              Q("Positive nitrites on a UA suggest:", "A UTI from certain bacteria", ["Diabetes", "Fasting", "Liver disease"], "Some bacteria, especially gram-negative rods, convert dietary nitrates in urine into nitrites. Finding nitrites suggests a UTI caused by those bacteria.")
            ]
          }),
          S(22, "Urinalysis, part 2: the microscopy", {
            why: "<p>Normal: RBCs <b>&lt; 2/hpf</b>, WBCs <b>&lt; 2-5/hpf</b> (can come from the genitalia without a clean catch), no bacteria or yeast. <b>Casts</b> are none normally and <b>very informative</b> when present.</p>",
            q: [
              Q("Which microscopy finding does the slide call very informative when present?", "Casts", ["Epithelial cells", "Bacteria", "Yeast"], "Casts form inside the tubules and take their shape, so they show the problem comes from the kidney itself. The type of cast (like muddy brown or red cell casts) points to the specific cause."),
              Q("WBCs in a woman's urine sample may come from where if it was not a clean catch?", "The external genitalia", ["The glomerulus", "The proximal tubule", "The blood"], "In women, white cells from the vagina or external genitalia can contaminate the sample if it isn't collected as a clean catch. That can make it look like a UTI when there isn't one.")
            ]
          }),
          S(23, "Urine volume and sediment", {
            why: "<p><b>Anuria suggests obstruction</b>. Others can be <b>oliguric (&lt; 400 mL/day)</b> or non-oliguric. Sediment: <b>pre-renal</b> = a few hyaline and fine granular casts; <b>ATN</b> = <b>muddy brown granular casts</b> and renal tubular epithelial cells.</p>",
            q: [
              Q("Anuria in AKI most suggests:", "Obstruction", ["Pre-renal azotemia", "Aminoglycoside ATN", "Contrast nephropathy"], "Anuria means almost no urine at all. The most likely cause is a complete blockage of urine flow, so obstruction should be ruled out first. Pre-renal and ATN usually still produce some urine."),
              Q("Oliguria is a urine output of less than:", "400 mL/day", ["1,000 mL/day", "100 mL/hr", "2 L/day"], "Oliguria is defined as making less than about 400 mL of urine per day, which is too little to excrete the body's daily waste load. It's a sign of significant kidney dysfunction."),
              Q("Muddy brown granular casts with renal tubular epithelial cells suggest:", "Acute tubular necrosis", ["Pre-renal azotemia", "Post-renal obstruction", "Normal urine"], "In ATN, dead tubular cells slough into the tubule and clump into muddy brown granular casts. Finding them, along with tubular cells, confirms tubular injury.")
            ]
          }),
          S(24, "Urinary indices and FeNa", {
            why: "<p>A working tubule in <b>pre-renal</b> AKI hoards sodium and concentrates urine: urine Na <b>&lt; 20</b>, urine osm <b>&gt; 500</b>, <b>FeNa &lt; 1%</b>. A broken tubule in <b>ATN</b> cannot: urine Na <b>&gt; 40</b>, osm <b>&lt; 350</b>, <b>FeNa &gt; 2%</b>. FeNa = (UNa × PCr) / (PNa × UCr) × 100.</p>",
            q: [
              Q("A FeNa below 1% suggests:", "Pre-renal azotemia", ["Acute tubular necrosis", "Post-renal obstruction", "Multiple myeloma"], "In pre-renal AKI, the tubules are healthy and the body is trying to conserve sodium, so very little sodium is excreted and FeNa is below 1%."),
              Q("A FeNa above 2% suggests:", "Acute tubular necrosis", ["Pre-renal azotemia", "Normal kidneys", "Dehydration with intact tubules"], "In ATN, damaged tubules can't reabsorb sodium properly, so more sodium leaks into the urine and FeNa rises above 2%."),
              Q("Which urine osmolality fits ATN?", "Less than 350", ["More than 500", "Exactly 1,000", "More than 800"], "In ATN, the tubules can't concentrate urine, so its osmolality stays low, under about 350. In pre-renal AKI, healthy tubules concentrate urine to over 500."),
              Q("Which formula gives the FeNa?", "(Urine Na × plasma Cr) / (plasma Na × urine Cr) × 100", ["(Plasma Na × plasma Cr) / (urine Na × urine Cr) × 100", "BUN / creatinine", "Urine Na − plasma Na"], "FeNa compares the sodium excreted with the sodium filtered: urine sodium times plasma creatinine, divided by plasma sodium times urine creatinine, times 100. It shows what fraction of filtered sodium ends up in the urine.")
            ]
          }),
          S(25, "When to image in AKI", {
            why: "<p>Image when you suspect <b>obstruction</b>, or to tell if the failure is <b>chronic</b> when there are no old labs. <b>Renal ultrasound</b> is preferred when there is <b>no abdominal pain and low suspicion</b> of obstruction.</p>",
            q: [
              Q("Which is an indication for imaging in AKI?", "To decide if renal failure is chronic when no baseline labs exist", ["Every patient with AKI needs a CT", "To measure the FeNa", "To check for light chains"], "Imaging helps when obstruction is suspected or when there are no old labs to tell new from chronic disease. Small kidneys mean chronic damage. Not every AKI patient needs imaging."),
              Q("When is renal ultrasound the preferred study?", "No abdominal pain and low suspicion of obstruction", ["Suspected kidney stone with severe flank pain", "Imaging the abdomen for another reason", "Suspected vasculitis"], "Ultrasound uses no radiation or contrast and shows kidney size and hydronephrosis. It's preferred when obstruction is unlikely and the patient has no abdominal pain. Severe flank pain from a stone calls for CT.")
            ]
          }),
          S(26, "Non-contrast CT and small kidneys", {
            why: "<p><b>Non-contrast CT abdomen/pelvis</b> when you suspect obstruction or are imaging the abdomen anyway; obstruction shows <b>hydronephrosis/hydroureter</b> with a stone, mass or big prostate. <b>Small shrunken kidneys</b> on US or CT = late CKD/ESRD.</p>",
            q: [
              Q("Which CT is ordered when you suspect urinary tract obstruction?", "Non-contrast CT abdomen/pelvis", ["CT with IV contrast", "CT angiogram", "CT head"], "A non-contrast CT shows stones and hydronephrosis clearly without the risk of contrast injuring the kidneys further. That's why it's used for suspected obstruction."),
              Q("Small, shrunken kidneys on ultrasound suggest:", "Late-stage CKD or ESRD", ["Acute pre-renal AKI", "Acute obstruction", "Polycystic kidneys"], "Chronic disease scars and shrinks the kidneys over time. Small, shrunken kidneys mean long-standing CKD or ESRD, not a new problem.")
            ]
          }),
          S(27, "Ultrasound versus CT", {
            pic: "<ul><li>Renal ultrasound image (right kidney, sagittal)</li></ul>",
            html: "<ul><li>When To Obtain Imaging in AKI</li><li>Advantage of an U/S: <b>no radiation, no contrast, bedside, cheap; shows hydronephrosis and kidney size</b></li><li>Advantage of CT: <b>shows the cause and level of obstruction (stone, mass) and the rest of the abdomen</b></li></ul>" + NOTE,
            why: "<p>Ultrasound is safe and quick for hydronephrosis and kidney size; CT finds <b>what</b> is blocking and <b>where</b>.</p>",
            q: [
              Q("What is an advantage of renal ultrasound over CT?", "No radiation or contrast", ["Better at finding small ureteral stones", "Shows the whole abdomen", "Shows the cause of obstruction better"], "Ultrasound uses no radiation or contrast, is cheap and can be done at the bedside, while still showing hydronephrosis and kidney size (standard teaching). CT is better at finding small stones."),
              Q("What is an advantage of CT over renal ultrasound in obstruction?", "It shows the cause and level of the obstruction", ["It is cheaper", "It can be done at the bedside", "It uses no radiation"], "CT can show exactly what is blocking the urinary tract, like a stone or mass, and where, as well as the rest of the abdomen (standard teaching). Ultrasound mainly shows that hydronephrosis exists.")
            ]
          }),
          S(28, "CT: hydronephrosis and hydroureter", {
            pic: "<ul><li>CT image: red arrow on moderate hydronephrosis of the left kidney; white arrow on a thickened, dilated left ureter</li></ul>",
            why: "<p>A swollen collecting system (<b>hydronephrosis</b>) with a dilated ureter (<b>hydroureter</b>) means urine is backed up from a block further down.</p>",
            q: [
              Q("A dilated renal collecting system on CT is called:", "Hydronephrosis", ["Hydrocele", "Pyelonephritis", "Nephrocalcinosis"], "When urine can't drain, the renal pelvis and calyces swell with backed-up urine. That dilated collecting system is called hydronephrosis.")
            ]
          }),
          S(29, "Renal biopsy in AKI", {
            why: "<p>Biopsy only a <b>few</b>: suspected <b>vasculitis</b>; pre-renal and ATN <b>unlikely</b> and AKI not improving with conservative care; <b>oliguria longer than 4 weeks</b>. Early biopsy looks for vasculitis, TTP, glomerulonephritis, HUS.</p>",
            q: [
              Q("Oliguria persisting for how long is an indication for renal biopsy?", "More than 4 weeks", ["More than 6 hours", "More than 2 days", "More than 1 year"], "Most AKI improves within a few weeks. Oliguria lasting more than 4 weeks means the cause may not be simple ATN, so a biopsy is needed to find it."),
              Q("Which situation calls for renal biopsy in AKI?", "Suspected glomerular vasculitis", ["Clear pre-renal AKI from vomiting", "Hydronephrosis from BPH", "ATN after gentamicin that is improving"], "Suspected glomerular vasculitis needs a biopsy because it requires specific immunosuppressive treatment. Clear pre-renal, obstructive or improving ATN causes don't need one."),
              Q("What does an early renal biopsy look for?", "Vasculitis, TTP, glomerulonephritis and HUS", ["Kidney stones", "Bladder cancer", "BPH"], "An early biopsy looks for conditions that need urgent, specific treatment, like vasculitis, TTP, glomerulonephritis and HUS. Stones, bladder cancer and BPH are diagnosed by other means.")
            ]
          })
        ],
        review: [
          Q("A vomiting patient has urine Na 12, urine osm 620 and FeNa 0.4%. What is the diagnosis?", "Pre-renal azotemia", ["Acute tubular necrosis", "Post-renal AKI", "AIN"], "Low urine sodium, highly concentrated urine and a FeNa under 1% show healthy tubules holding onto salt and water. In a vomiting patient, that's pre-renal azotemia from volume loss."),
          Q("After prolonged hypotension, a patient has FeNa 3%, urine osm 300 and muddy brown casts. What is the diagnosis?", "Acute tubular necrosis", ["Pre-renal azotemia", "Post-renal obstruction", "Normal recovery"], "After prolonged hypotension, tubular cells die. FeNa over 2%, dilute urine and muddy brown casts all show the tubules can't reabsorb sodium or concentrate urine, which is ATN."),
          Q("A patient with AKI has no old labs. Which study helps show if this is chronic?", "Renal ultrasound for kidney size", ["Urine culture", "FeNa", "Serum CK"], "Without old labs, kidney size on ultrasound helps: small, shrunken kidneys mean long-standing CKD, while normal-sized kidneys suggest a newer problem."),
          Q("BUN 90 and creatinine 3.0 in a patient after a GI bleed. Which explanation fits?", "Pre-renal state, with extra urea from absorbed blood", ["Intrinsic ATN only", "Post-renal obstruction", "Low muscle mass"], "A BUN:creatinine ratio of 30:1 suggests a pre-renal state from blood loss. In a GI bleed, digested blood proteins are also absorbed and converted to urea, raising BUN further (standard teaching)."),
          Q("A patient has AKI, suspected obstruction and abdominal pain. Which imaging is best?", "Non-contrast CT abdomen and pelvis", ["Renal ultrasound only", "MRI with gadolinium", "CT with IV contrast"], "With AKI, suspected obstruction and abdominal pain, a non-contrast CT shows the stone or mass and level of obstruction without contrast risk. Ultrasound alone may miss the cause.")
        ]
      },
      /* ---------------------------------------------------------------- 14 */
      {
        id: "lo14", label: "LO 14", title: "Dangerous labs and urgent dialysis",
        objective: "List the indications for urgent HD and be able to recognize these if given a clinical scenario.",
        slides: [
          S(30, "Hyperkalemia and rising BUN", {
            why: "<p><b>Hyperkalemia is the electrolyte most likely to kill</b>; it becomes life-threatening above <b>5.5</b>. BUN rises <b>10-20 mg/dL per day</b> in AKI, and most patients get <b>uremic symptoms above 80</b> (unwell, anorexia, nausea, overload).</p>",
            q: [
              Q("Which electrolyte abnormality of AKI is most likely to cause death?", "Hyperkalemia", ["Hyponatremia", "Hypophosphatemia", "Hypercalcemia"], "High potassium makes heart cells unstable and can cause fatal arrhythmias like ventricular fibrillation. That makes hyperkalemia the most dangerous electrolyte problem in AKI."),
              Q("Most patients develop uremic symptoms above what BUN?", "80 mg/dL", ["25 mg/dL", "40 mg/dL", "150 mg/dL"], "Nitrogen wastes build up as the kidneys fail, and most patients start to feel uremic symptoms like nausea and fatigue when BUN rises above about 80."),
              Q("How fast does BUN usually rise in AKI?", "10-20 mg/dL per day", ["1-2 mg/dL per day", "50-100 mg/dL per day", "It falls"], "In AKI, urea keeps being produced but isn't excreted, so BUN typically rises by 10-20 mg/dL each day.")
            ]
          }),
          S(31, "Acidosis and phosphorus", {
            why: "<p>Bicarbonate falls from <b>22-26 to about 17-18</b>; it is <b>well tolerated while above 15</b>. Phosphorus (normal 2.5-4.5) is treated when <b>above 5.5</b>.</p>",
            q: [
              Q("Metabolic acidosis of AKI is well tolerated while the bicarbonate stays above:", "15 mEq/L", ["22 mEq/L", "26 mEq/L", "5 mEq/L"], "As the kidneys fail to excrete acid, bicarbonate falls. Patients usually tolerate a mild drop, and the slide says acidosis is well tolerated while bicarbonate stays above 15. Lower levels start to affect the heart, breathing and potassium."),
              Q("At what phosphorus level does the slide say to treat?", "Above 5.5 mg/dL", ["Above 3.5 mg/dL", "Above 4.5 mg/dL", "Above 10 mg/dL"], "The kidneys excrete phosphorus, so it builds up in AKI. The slide says to treat once it's above 5.5 mg/dL, because high phosphorus binds calcium and can deposit in tissues.")
            ]
          }),
          S(32, "Emergent complications of uremia", {
            why: "<p>The three that kill: <b>volume overload, metabolic acidosis, hyperkalemia</b>. Others: coagulopathy, pericarditis, nausea/vomiting, encephalopathy to coma, seizures, drug toxicity, severe itching.</p>",
            q: [
              Q("Which three complications of uremia does the slide call deadly?", "Volume overload, metabolic acidosis and hyperkalemia", ["Itching, nausea and anorexia", "Anemia, bone disease and hypertension", "Hyponatremia, hypocalcemia and hypomagnesemia"], "Fluid overload floods the lungs, severe acidosis disrupts heart and cell function, and high potassium causes fatal arrhythmias. These three can kill quickly, which is why they drive the decision for urgent dialysis."),
              Q("Which is a non-deadly-list complication of uremia on the slide?", "Severe itching", ["Hypokalemia", "Polycythemia", "Hypertension"], "Uremic toxins deposit in the skin and cause severe itching. It's uncomfortable but not on the deadly list. Hypokalemia and polycythemia aren't complications of uremia.")
            ]
          }),
          S(33, "Indications for urgent hemodialysis", {
            why: "<p>Mnemonic <b>AEIOU</b> (standard teaching): <b>A</b>cidosis not fixed by bicarbonate, <b>E</b>lectrolytes (K+ not fixed by multiple meds), <b>I</b>ngestion/intoxication, <b>O</b>verload not fixed by a Lasix drip, <b>U</b>remia (pericarditis, confusion, coma, seizures, coagulopathy, N/V, GI bleed). The key words on the slide: <b>unresponsive to medical management</b>.</p>",
            q: [
              Q("Volume overload is an urgent HD indication when it is unresponsive to:", "A Lasix drip", ["One dose of oral furosemide", "Fluid restriction for an hour", "Compression stockings"], "First, volume overload is treated with diuretics, up to a continuous furosemide drip. If fluid still can't be removed, only dialysis can pull it off, making it an urgent indication."),
              Q("Which uremic effect is an indication for urgent dialysis?", "Pericarditis", ["Mild itching", "A BUN of 30", "Fatigue alone"], "Uremic toxins can inflame the pericardium, which can lead to effusion and tamponade. Uremic pericarditis responds to dialysis, so it's an urgent indication. Mild itching and fatigue aren't urgent."),
              Q("Hyperkalemia needs urgent dialysis when:", "It does not respond to multiple medications", ["K+ is 5.1", "It is the first lab drawn", "The patient has no symptoms"], "High potassium is first treated with medications that stabilize the heart, shift potassium into cells and remove it. If it stays high despite several drugs, only dialysis can remove it fast enough."),
              Q("Metabolic acidosis needs urgent dialysis when it does not respond to:", "A bicarbonate infusion", ["Oral water", "Insulin", "A loop diuretic"], "Acidosis is first treated with bicarbonate. If it persists despite an infusion, the kidneys can't keep up, and dialysis is needed to remove acid and restore bicarbonate.")
            ]
          })
        ],
        review: [
          Q("A patient with ATN has K+ 7.1 despite calcium, insulin with glucose, albuterol and a binder, with peaked T waves. What is next?", "Urgent hemodialysis", ["Repeat labs tomorrow", "Start an ACE inhibitor", "Give IV fluids and wait"], "A potassium of 7.1 with peaked T waves is dangerous, and calcium, insulin with glucose, albuterol and a binder have all failed. Hyperkalemia refractory to medications is an urgent dialysis indication."),
          Q("A patient with AKI has a BUN of 140, is confused and has a friction rub. What is indicated?", "Urgent hemodialysis for uremia", ["A renal biopsy", "Oral bicarbonate only", "A non-contrast CT"], "A very high BUN with confusion (uremic encephalopathy) and a friction rub (uremic pericarditis) shows uremic toxins are affecting the brain and heart. Both are urgent dialysis indications."),
          Q("A patient with AKI has crackles and hypoxia despite a furosemide drip. What is indicated?", "Urgent hemodialysis", ["More IV fluid", "An NSAID for comfort", "Discharge with follow-up"], "Crackles and hypoxia mean fluid is filling the lungs. If a furosemide drip can't remove it, the kidneys can't excrete enough, and dialysis is needed to pull off fluid."),
          Q("A patient's bicarbonate is 18 with no symptoms. Is urgent dialysis needed?", "No, acidosis is well tolerated above a bicarbonate of 15", ["Yes, any acidosis needs dialysis", "Yes, if the BUN is above 25", "Only if potassium is 4.5"], "Mild acidosis with a bicarbonate above 15 is well tolerated and can be managed medically. Dialysis is reserved for severe or refractory acidosis.")
        ]
      },
      /* ---------------------------------------------------------------- 8b */
      {
        id: "lo8b", label: "LO 8", title: "Causes of pre-renal and post-renal AKI",
        objective: "Recall each of the etiologies of pre-renal azotemia, intrinsic azotemia, and post-renal azotemia.",
        slides: [
          S(34, "Etiologies of AKI", {
            why: "<p>Section slide: now the causes, in the same three buckets: <b>pre-renal, intrinsic, post-renal</b>.</p>"
          }),
          S(35, "Case: Aleesha", {
            why: "<p>Five days of vomiting and diarrhea, BP 109/62, dry mouth, dark urine, only ice chips. BUN <b>65</b> (baseline 23), Cr <b>1.7</b> (baseline 1.2): ratio about <b>38:1</b>. Volume loss on top of HFrEF = classic <b>pre-renal</b> AKI. Creatinine up 1.4 × baseline, BUN up much more.</p>",
            q: [
              Q("Aleesha has 5 days of vomiting and diarrhea, BUN 65 and Cr 1.7. Which type of AKI is this?", "Pre-renal", ["Post-renal", "Intrinsic from aminoglycosides", "Light chain nephropathy"], "Five days of vomiting and diarrhea have depleted her volume, so less blood reaches the kidneys. A BUN:creatinine ratio near 38:1 shows extra urea reabsorption from slow-moving filtrate, which is the pre-renal pattern."),
              Q("Which finding in Aleesha's exam supports volume depletion?", "Dry mucous membranes", ["Palpable bladder", "Livedo reticularis", "Crackles and JVD"], "Dry mucous membranes show the body is low on fluid. That supports volume depletion as the cause of her pre-renal AKI. Crackles and JVD would mean overload, not depletion.")
            ]
          }),
          S(36, "Pre-renal AKI: treatment", {
            why: "<p>The drop in perfusion is often already being fixed (<b>fluids, pressors</b>) by the time labs show AKI. Treatment: keep the kidneys <b>perfused</b> and prevent more injury, such as <b>meds not adjusted for GFR/CrCl</b>.</p>",
            q: [
              Q("What is the main treatment of pre-renal AKI?", "Restore renal perfusion with fluids or pressors and avoid further injury", ["Urgent renal biopsy", "Foley catheter", "Stop all fluids"], "Pre-renal AKI comes from too little blood reaching the kidneys, so the fix is restoring perfusion with fluids, or pressors if blood pressure is low, while avoiding new injuries. The tubules are healthy, so function returns once flow is back. Biopsy, catheters and fluid restriction don't address the cause."),
              Q("What other injury does the slide warn about in pre-renal AKI?", "Medications not adjusted for GFR or CrCl", ["Kidney stones", "Light chains", "Bladder cancer"], "When GFR falls, renally cleared drugs build up if their doses aren't lowered, and some of them are nephrotoxic. Adjusting doses to the current GFR or CrCl prevents adding drug injury to a kidney that's already struggling.")
            ]
          }),
          S(37, "Etiologies of pre-renal AKI", {
            html: "<ul><li>Etiologies of Pre-Renal AKI</li><li><b>True volume loss:</b> hemorrhage, vomiting, diarrhea, burns, over-diuresis, poor intake</li><li><b>Low effective circulating volume:</b> heart failure (low output), cirrhosis, nephrotic syndrome, sepsis/vasodilation</li><li><b>Renal vessel changes:</b> NSAIDs (afferent constriction), ACEi/ARBs (efferent dilation), renal artery stenosis</li></ul>" + NOTE,
            why: "<p>Ask: is there less blood (<b>volume loss</b>), blood in the wrong place (<b>low ECV</b>: HF, cirrhosis, sepsis), or are the kidney's own arterioles being changed (<b>NSAIDs, ACEi/ARB, renal artery stenosis</b>)?</p>",
            q: [
              Q("Which is a pre-renal cause of AKI through low effective circulating volume?", "Heart failure with reduced ejection fraction", ["BPH", "Gentamicin", "Rhabdomyolysis"], "In HFrEF the heart pumps too little blood, so the kidneys receive less flow even though total body fluid may be high. That low effective circulating volume causes pre-renal AKI (standard teaching). BPH is post-renal, and gentamicin and rhabdomyolysis are intrinsic."),
              Q("Which is a pre-renal cause through changes in the renal arterioles?", "NSAID use", ["Kidney stones", "Cisplatin", "Light chains"], "NSAIDs block prostaglandins that dilate the afferent arteriole, so less blood enters the glomerulus and GFR falls (standard teaching). That's a pre-renal mechanism. Stones are post-renal, and cisplatin and light chains damage the tubules.")
            ]
          }),
          S(38, "Case: Ray", {
            why: "<p>Bladder cancer invading muscle, prior pelvic radiation, chemo stopped; now <b>vague right flank pain for 2 weeks</b> and growing <b>lethargy</b> (uremia). A pelvic tumor blocking a ureter = <b>post-renal</b> AKI.</p>",
            q: [
              Q("Ray has muscle-invasive bladder cancer, right flank pain and lethargy. Which type of AKI is most likely?", "Post-renal from ureteral obstruction", ["Pre-renal from vomiting", "ATN from contrast", "AIN from penicillin"], "A muscle-invasive bladder tumor can grow into and block the opening of the ureter, so urine backs up into the kidney, causing flank pain and post-renal AKI. Nothing in his story suggests vomiting, contrast or a drug allergy."),
              Q("What is Ray's increasing lethargy most likely a sign of?", "Uremia", ["Hypoglycemia", "Depression only", "Hearing loss"], "As his kidneys fail to excrete nitrogenous wastes, they build up in the blood and affect the brain, causing lethargy that can progress to confusion and coma. That's uremia.")
            ]
          }),
          S(39, "Ray's CT", {
            pic: "<ul><li>Coronal CT of the abdomen and pelvis: right hydronephrosis (arrow) with hydroureter (arrowhead); compare to the normal left side</li></ul>",
            why: "<p>The right kidney's collecting system and ureter are swollen compared with the left: a block below them.</p>",
            q: [
              Q("Ray's CT shows right hydronephrosis and hydroureter. What does this mean?", "Obstruction below the right ureter", ["Normal kidneys", "Pre-renal AKI", "Renal artery stenosis"], "When urine can't drain past a blockage, the ureter and kidney collecting system above it swell. Right hydronephrosis with a dilated ureter means something is obstructing the right ureter lower down, here his bladder tumor.")
            ]
          }),
          S(40, "Post-renal etiologies", {
            html: "<ul><li>Post-Renal AKI Etiologies</li><li>Pathophysiology of post renal AKI usually is due to <b>obstruction in the urinary tract</b>.</li><li><b>Bladder outlet / urethra:</b> BPH, prostate cancer, urethral stricture, clogged or kinked Foley, neurogenic bladder, anticholinergic drugs</li><li><b>Ureters (both, or one in a solitary kidney):</b> stones, pelvic tumors (bladder, cervical, colon), retroperitoneal fibrosis, external compression</li></ul>" + NOTE,
            why: "<p>For obstruction to cause AKI, it must block <b>both</b> kidneys (bladder outlet or both ureters) or a <b>single working</b> kidney (standard teaching). The most common in older men is <b>BPH</b>.</p>",
            q: [
              Q("Why does a stone in one ureter usually not cause AKI?", "The other kidney keeps working", ["Stones never cause obstruction", "Stones dissolve in hours", "Ureters cannot be blocked"], "One healthy kidney can do the work of two. If only one ureter is blocked and the other kidney is normal, overall function stays adequate, so obstruction usually causes AKI only when both sides are blocked or there's only one kidney (standard teaching)."),
              Q("Which is a post-renal cause of AKI in an older man?", "Benign prostatic hyperplasia", ["Heart failure", "Vancomycin", "Rhabdomyolysis"], "In older men, an enlarged prostate is the most common cause of bladder outlet obstruction. Urine backs up into both kidneys, causing post-renal AKI (standard teaching). Heart failure is pre-renal, and vancomycin and rhabdomyolysis are intrinsic.")
            ]
          }),
          S(41, "Post-renal management", {
            why: "<p>Image to find the block, then <b>restore flow ASAP</b>: <b>Foley</b>, <b>ureteral stents</b> (plus stone removal), or <b>nephrostomy tube</b>. Function improves after relief with good supportive care.</p>",
            q: [
              Q("What is the first priority in post-renal AKI?", "Restore urine flow as soon as possible", ["Start dialysis", "Give IV contrast", "Start an ACE inhibitor"], "The longer urine is backed up, the more the kidneys are damaged. Relieving the obstruction quickly, with a catheter, stent or nephrostomy, usually lets function recover. Contrast and ACE inhibitors could worsen the injury."),
              Q("Which procedure drains a blocked kidney directly through the back?", "Nephrostomy tube", ["Foley catheter", "Suprapubic aspiration", "Cystoscopy alone"], "A percutaneous nephrostomy tube is placed through the skin of the back directly into the kidney, draining urine above a ureteral blockage. A Foley drains the bladder, and cystoscopy alone doesn't drain the kidney.")
            ]
          }),
          S(42, "Ways to restore urine flow", {
            pic: "<ul><li>Foley catheter diagram (bladder, balloon, drainage tubing, urine collection bag)</li><li>Ureteral stent from kidney to bladder</li><li>Percutaneous nephrostomy tube draining from the back into a bag</li></ul>",
            why: "<p>Pick by level: <b>bladder outlet</b> = Foley; <b>ureter</b> = stent from below (cystoscopy) or nephrostomy from above (standard teaching).</p>",
            q: [
              Q("A man with BPH has a distended bladder and AKI. Which device relieves it?", "Foley catheter", ["Nephrostomy tube", "Ureteral stent", "Hemodialysis catheter"], "The blockage from BPH is at the bladder outlet, so a urethral (Foley) catheter passed into the bladder drains it. Nephrostomies and stents are for blockages higher up in the ureters.")
            ]
          })
        ],
        review: [
          Q("A patient with cirrhosis and ascites develops AKI with FeNa 0.3%. Which bucket is this?", "Pre-renal from low effective circulating volume", ["Post-renal", "Intrinsic ATN", "AIN"], "Cirrhosis with ascites causes vasodilation and fluid shifts that lower effective circulating volume, so the kidneys are underperfused. A FeNa of 0.3% shows healthy tubules holding onto sodium, confirming a pre-renal picture."),
          Q("A woman with advanced cervical cancer has bilateral hydronephrosis and AKI. What is the treatment?", "Ureteral stents or nephrostomy tubes", ["IV fluids alone", "Stop NSAIDs", "Prednisone"], "Advanced cervical cancer can compress both ureters, blocking urine flow and causing bilateral hydronephrosis and post-renal AKI. Draining the kidneys with stents or nephrostomy tubes is the treatment. Fluids, stopping NSAIDs or steroids won't relieve the blockage."),
          Q("A patient with a Foley has sudden zero urine output and AKI. What should you check first?", "Whether the Foley is kinked or clogged", ["Serum CK", "Urine eosinophils", "Light chains"], "Sudden zero urine output in a catheterized patient most often means the catheter is kinked or clogged. That's the simplest, quickest cause to check and fix before looking for anything else (standard teaching)."),
          Q("Which finding best separates post-renal from pre-renal AKI?", "Hydronephrosis on imaging", ["High BUN", "Low urine output", "High potassium"], "Hydronephrosis on imaging shows a physical blockage of urine flow, which defines post-renal AKI. High BUN, low urine output and high potassium can occur in any type of AKI.")
        ]
      },
      /* ---------------------------------------------------------------- 11 */
      {
        id: "lo11", label: "LO 11-12", title: "ATN: how it happens, and ischemic ATN",
        objective: "Describe the pathophysiology of ATN and its ischemic cause; review the factors that predispose a patient to ATN.",
        slides: [
          S(43, "Intrinsic AKI: ATN", {
            why: "<p>ATN = <b>85%</b> of intrinsic AKI. The name is misleading: true necrosis is <b>rare</b>; it is mostly tubular cell <b>dysfunction</b> with a big drop in GFR. Two causes: <b>ischemia</b> and <b>toxins</b> (exogenous like drugs, endogenous like myoglobin).</p>",
            q: [
              Q("What actually happens to tubular cells in most ATN?", "They become dysfunctional rather than truly necrotic", ["They are all destroyed permanently", "They become cancerous", "They grow larger and work better"], "In most ATN, tubular cells become sick and stop working properly rather than all dying. That dysfunction is enough to drop GFR, and because the cells are alive, they can recover and regenerate."),
              Q("Myoglobin is an example of which kind of nephrotoxin?", "Endogenous", ["Exogenous", "Pre-renal", "Post-renal"], "Myoglobin comes from the body's own muscle cells, so it's an endogenous nephrotoxin. Exogenous toxins come from outside, like drugs and contrast.")
            ]
          }),
          S(44, "ATN initiation phase, part 1", {
            pic: "<ul><li>Nephron diagram labeling glomerulus, proximal tubule, distal tubule, loop of Henle with capillary network, collecting duct</li></ul>",
            why: "<p>Injury hits hardest in the <b>straight proximal tubule</b> and the <b>thick ascending limb</b> in the medulla (high energy use, low oxygen). Then: (1) the cell barrier fails so filtrate <b>back-leaks</b>; (2) <b>Na/K-ATPase</b> damage lets Na and Ca build up so cells <b>swell</b>.</p>",
            q: [
              Q("Which tubular segments are most injured in ATN?", "Straight proximal tubule and thick ascending loop of Henle", ["Thin descending limb and collecting duct", "Bowman's capsule and glomerulus", "Ureter and bladder"], "The straight proximal tubule and thick ascending limb are very metabolically active and sit in the outer medulla, where oxygen supply is already low. That makes them the most vulnerable to ischemic and toxic injury."),
              Q("Damage to which pump lets sodium and calcium build up in tubular cells?", "Na+/K+-ATPase", ["Na/K/2Cl cotransporter", "Aquaporin 2", "Proton pump in the stomach"], "The Na/K-ATPase pumps sodium out of tubular cells. When it's damaged, sodium and calcium build up inside the cells, pulling in water so they swell and stop working properly."),
              Q("What is back-leak of ultrafiltrate in ATN?", "Filtrate leaking back through a broken epithelial barrier", ["Urine refluxing from the bladder", "Blood leaking into Bowman space", "Protein leaking through the glomerulus"], "Normally tight junctions keep filtered fluid inside the tubule. In ATN that barrier breaks down, so filtrate leaks back into the tissue and blood, which lowers the effective GFR further.")
            ]
          }),
          S(45, "ATN initiation phase, part 2", {
            pic: "<ul><li>Nephron diagram and a microscopy photo of a muddy brown granular cast</li></ul>",
            why: "<p>(3) Live and dead cells <b>slough</b> into the lumen and clog it: <b>muddy brown granular casts</b>. (4) Less <b>NO and prostacyclin</b>, so more vasoconstriction. (5) <b>Free radicals</b>, worst once <b>reperfusion</b> happens.</p>",
            q: [
              Q("What forms the muddy brown granular casts of ATN?", "Sloughed tubular cells clogging the lumen", ["Red cells from the glomerulus", "White cells from infection", "Uric acid crystals"], "Live and dead tubular cells slough off into the tubule lumen and clump together, forming muddy brown granular casts. They also block the tubules, worsening the fall in GFR."),
              Q("When is free radical damage in ATN most severe?", "Once reperfusion occurs", ["Before the injury", "Only during dialysis", "Only in post-renal AKI"], "When blood flow returns to an injured kidney, oxygen reacts with damaged cells to generate free radicals. That reperfusion injury causes the most free radical damage."),
              Q("Which vasodilators fall in ATN, worsening vasoconstriction?", "Nitric oxide and prostacyclin", ["Angiotensin II and endothelin", "ADH and aldosterone", "Renin and ACE"], "Injured endothelial cells make less nitric oxide and prostacyclin, the vasodilators that keep kidney vessels open. Losing them lets vasoconstriction dominate, further reducing blood flow.")
            ]
          }),
          S(46, "Maintenance and recovery phases", {
            why: "<p><b>Maintenance</b>: GFR stuck very low for <b>1-2 weeks</b>; <b>uremic complications</b> happen now. <b>Recovery</b>: cells regenerate, often with a <b>heavy diuresis</b> (salt and water loss, sometimes hypovolemia), made worse by any diuretics still running.</p>",
            q: [
              Q("In which ATN phase do uremic complications occur?", "Maintenance phase", ["Initiation phase", "Recovery phase", "Before any injury"], "In the maintenance phase, GFR stays very low, often for 1-2 weeks. Wastes, potassium and fluid build up during this time, so uremic complications appear then."),
              Q("What often happens during the recovery phase of ATN?", "A heavy diuresis with salt and water loss", ["Complete anuria", "Hyperkalemia worsens", "Proteinuria in the nephrotic range"], "As tubular cells regenerate during recovery, they can't yet reabsorb salt and water or concentrate urine. That causes a heavy diuresis, so patients can lose salt and water and become volume depleted."),
              Q("How long does the maintenance phase usually last?", "1-2 weeks", ["1-2 hours", "1-2 days", "6-12 months"], "The maintenance phase, when GFR stays very low before tubular cells regenerate, typically lasts 1-2 weeks.")
            ]
          }),
          S(47, "Ischemic ATN", {
            why: "<p>Poor perfusion first causes <b>pre-renal</b> AKI; if severe or prolonged it becomes <b>ATN</b>. Any cause of hypotension or hypoxemia: <b>shock, sepsis, dehydration, hypovolemia</b>, and <b>major surgery</b> with long hypoperfusion made worse by vasodilating anesthetics and narcotics.</p>",
            q: [
              Q("What is the relationship between pre-renal AKI and ischemic ATN?", "Severe or prolonged pre-renal AKI can progress to ischemic ATN", ["They are unrelated", "ATN always comes first", "Pre-renal AKI protects against ATN"], "Pre-renal AKI is a functional drop in GFR from low blood flow without cell death. If the low flow is severe or lasts long enough, the tubular cells become injured, and it progresses to ischemic ATN."),
              Q("Which is a cause of ischemic ATN?", "Septic shock", ["Gentamicin", "Light chains", "BPH"], "Septic shock causes vasodilation and hypotension, so the kidneys receive too little blood and the tubular cells become ischemic. Gentamicin and light chains are toxins, and BPH is obstruction.")
            ]
          }),
          S(48, "Preventing ischemic ATN", {
            html: "<ul><li>Treating Ischemic ATN</li><li>First, prevention . . .</li><li>Recognize when ATN most likely to occur: <b>major surgery (cardiac, vascular), shock, sepsis, hypotension, volume depletion</b></li><li>Recognize who is a susceptible patient: <b>older age, CKD, diabetes, heart failure, liver disease, volume depletion, nephrotoxic drugs</b></li><li>What to do: correct underlying electrolyte imbalances; hydration, avoid nephrotoxic drugs.</li></ul>" + NOTE,
            why: "<p>There is no drug that reverses ATN, so <b>prevention</b> is the treatment: know the risky moments and the vulnerable patients, then <b>correct electrolytes, hydrate, avoid nephrotoxins</b>.</p>",
            q: [
              Q("What does the slide say to do to prevent ischemic ATN?", "Correct electrolytes, hydrate and avoid nephrotoxic drugs", ["Give prophylactic dialysis", "Start an NSAID", "Restrict all fluids"], "Preventing ischemic ATN means keeping the kidneys well perfused and avoiding extra hits: correcting electrolytes, keeping the patient hydrated and avoiding nephrotoxic drugs. NSAIDs and fluid restriction increase risk."),
              Q("Which patient is most susceptible to ATN?", "An older diabetic with CKD having vascular surgery", ["A healthy 20-year-old with a sprained ankle", "A 30-year-old with a cold", "A marathon runner who is well hydrated"], "Older age, diabetes and CKD reduce the kidneys' reserve, and major vascular surgery can cause blood pressure drops and emboli. Combined, they make ATN much more likely (standard teaching).")
            ]
          })
        ],
        review: [
          Q("A patient had 4 hours of hypotension during sepsis. Two days later creatinine is rising, FeNa is 3% and there are brown casts. What happened?", "Pre-renal injury progressed to ischemic ATN", ["Post-renal obstruction", "Contrast nephropathy", "AIN"], "Four hours of hypotension starved the kidneys of blood. Two days later, a FeNa above 2% and muddy brown casts show the tubules are injured, meaning the initial pre-renal insult has progressed to ischemic ATN."),
          Q("A recovering ATN patient now makes 5 L of urine a day and feels dizzy on standing. Why?", "The recovery phase diuresis is causing volume loss", ["The ATN is worsening", "He is in the initiation phase", "He has developed obstruction"], "In the recovery phase, regenerating tubules can't yet reabsorb salt and water, so the kidneys pour out large volumes of urine. That diuresis causes volume depletion and dizziness on standing."),
          Q("Which phase of ATN carries the highest risk of hyperkalemia and overload?", "Maintenance phase", ["Recovery phase", "After discharge", "Before initiation"], "In the maintenance phase GFR is at its lowest, so the kidneys can't excrete potassium or fluid. That's when hyperkalemia and volume overload are most likely.")
        ]
      },
      /* ---------------------------------------------------------------- 11b */
      {
        id: "lo11b", label: "LO 11", title: "Drug and contrast ATN, and acute interstitial nephritis",
        objective: "Describe the pathophysiology, symptoms and special testing of ATN from aminoglycosides, NSAIDs/COX-2 inhibitors and radiocontrast.",
        slides: [
          S(49, "Toxin-induced ATN and AIN", {
            why: "<p>Drugs and endogenous molecules can poison tubular cells directly. A second path is <b>acute interstitial nephritis</b>: an <b>allergic</b> inflammation, mostly from <b>drugs</b>, sometimes connective tissue or infectious disease.</p>",
            q: [
              Q("What is acute interstitial nephritis?", "An allergic inflammatory injury to the tubules, most often from drugs", ["A blockage of the ureter", "A clot in the renal artery", "Protein leaking through the glomerulus"], "Acute interstitial nephritis is an allergic inflammation of the tubules and the tissue around them, usually triggered by a drug. It's different from obstruction, a clot or glomerular protein leak."),
              Q("What most commonly causes acute interstitial nephritis?", "Drugs", ["Kidney stones", "Dehydration", "Trauma"], "Most AIN is an allergic reaction to medications such as antibiotics, NSAIDs and PPIs. Stones, dehydration and trauma cause other kinds of AKI.")
            ]
          }),
          S(50, "Aminoglycosides", {
            html: "<ul><li>10-25% of hospitalized patients treated with aminoglycoside antibiotics have some acute tubular necrosis, even when drug levels are within therapeutic serum levels.</li><li>What are these drugs? <b>Gentamicin, tobramycin, amikacin, streptomycin, neomycin</b></li><li>Making certain to maintain therapeutic drug levels reduces, but does NOT abolish, the ATN risk.</li></ul>" + NOTE,
            why: "<p><b>10-25%</b> of inpatients on aminoglycosides get some ATN <b>even with therapeutic levels</b>. Watching levels <b>reduces but does not abolish</b> the risk. Names end in <b>-micin or -mycin</b> (gentamicin, tobramycin, amikacin).</p>",
            q: [
              Q("Which drug is an aminoglycoside?", "Gentamicin", ["Vancomycin", "Ceftriaxone", "Azithromycin"], "Gentamicin is an aminoglycoside, along with tobramycin and amikacin (standard teaching). Vancomycin is a glycopeptide, ceftriaxone is a cephalosporin, and azithromycin is a macrolide."),
              Q("Does keeping aminoglycoside levels therapeutic prevent ATN?", "It reduces but does not abolish the risk", ["Yes, completely", "No, it makes ATN more likely", "Levels have no effect"], "Aminoglycosides build up inside proximal tubule cells even when blood levels are in range. Monitoring levels lowers the risk but doesn't eliminate it, which is why kidney function must still be watched."),
              Q("About what share of hospitalized patients on aminoglycosides develop some ATN?", "10-25%", ["Less than 1%", "50-60%", "90%"], "Aminoglycosides are taken up and concentrated by proximal tubule cells, so some tubular injury occurs in about 10-25% of hospitalized patients, even with therapeutic levels.")
            ]
          }),
          S(51, "Aminoglycoside ATN: course", {
            why: "<p>Older patients and CKD are most at risk. It shows up <b>5-10 days</b> after starting, is usually <b>mild and non-oliguric</b>. Treat: <b>stop the drug, hydrate gently, monitor</b>. Prognosis fairly good, but it can prolong the stay.</p>",
            q: [
              Q("When does aminoglycoside ATN typically appear?", "5-10 days after starting the drug", ["Within 1 hour", "24-96 hours after starting", "After 6 months"], "The drug accumulates slowly in proximal tubular cells over several days before it causes enough damage to lower GFR. That's why aminoglycoside ATN typically shows up 5-10 days after starting."),
              Q("Aminoglycoside ATN is usually:", "Mild and non-oliguric", ["Severe and anuric", "Painful with hematuria", "Accompanied by a rash"], "Aminoglycosides injure the tubules' ability to concentrate urine rather than stopping filtration completely, so urine output usually stays normal. The kidney injury is typically mild."),
              Q("What is the treatment of aminoglycoside ATN?", "Stop the drug, hydrate gently and monitor renal function", ["Double the dose", "Start dialysis right away", "Give prednisone"], "The injury comes from the drug, so stopping it removes the cause. Gentle hydration supports the kidneys, and monitoring kidney function tracks recovery, which is usually good.")
            ]
          }),
          S(52, "NSAIDs and COX-2 inhibitors", {
            why: "<p>NSAIDs and COX-2s block <b>prostaglandin</b> synthesis. Healthy people do not need prostaglandins to keep renal flow up, but <b>some patients depend on constant prostaglandin vasodilation</b> of the afferent arteriole to keep their GFR.</p>",
            q: [
              Q("Why do NSAIDs rarely harm the kidneys of healthy people?", "Healthy people do not depend on prostaglandins for renal blood flow", ["Healthy kidneys do not absorb NSAIDs", "NSAIDs only work in the liver", "Healthy people secrete NSAIDs before they act"], "In healthy people, other mechanisms keep renal blood flow normal, so prostaglandins aren't needed. NSAIDs only cause trouble when the kidney depends on prostaglandins, as in volume depletion or heart failure.")
            ]
          }),
          S(53, "Who depends on prostaglandins", {
            why: "<p>Prostaglandin-dependent kidneys: <b>CKD stage 3 or worse</b>; <b>volume depletion</b> (aggressive diuresis, N/V, severe hypercalcemia); <b>low effective circulating volume</b> (<b>HFrEF, nephrotic syndrome, ESLD</b>). In them, an NSAID causes <b>ischemic ATN</b>.</p>",
            q: [
              Q("Which patient is at highest risk of NSAID-induced ATN?", "A patient with HFrEF on aggressive diuresis", ["A healthy 25-year-old with a sprained ankle", "A well-hydrated teenager", "A patient with normal kidneys and blood pressure"], "HFrEF lowers effective circulating volume and aggressive diuresis removes more, so the kidneys depend on prostaglandins to keep the afferent arteriole open. An NSAID removes that support and can cause ischemic ATN."),
              Q("Which liver condition makes the kidney depend on prostaglandins?", "End-stage liver disease", ["Hepatitis A that resolved", "Fatty liver with normal function", "Gilbert syndrome"], "End-stage liver disease causes vasodilation and fluid shifts that lower effective circulating volume. The kidneys then depend on prostaglandins to stay perfused, so NSAIDs are dangerous."),
              Q("NSAIDs cause which type of ATN in prostaglandin-dependent patients?", "Ischemic ATN", ["Crystal ATN", "Light chain cast nephropathy", "Post-renal ATN"], "In prostaglandin-dependent patients, NSAIDs constrict the afferent arteriole and cut off blood flow to the tubules, causing ischemic ATN. They don't form crystals or casts.")
            ]
          }),
          S(54, "NSAID recovery and NSAID AIN", {
            why: "<p>After stopping the NSAID, function improves in <b>3-7 days</b> and ATN resolves in <b>1-3 weeks</b>. Rarely, <b>ibuprofen, naproxen and fenoprofen</b> cause an <b>idiosyncratic AIN</b> with renal insufficiency and <b>nephrotic-range proteinuria</b>.</p>",
            q: [
              Q("After stopping the NSAID, how soon should NSAID-induced ischemia improve?", "Within 3-7 days", ["Within 1 hour", "After 6 months", "Never"], "Once the NSAID is stopped, prostaglandins return and the afferent arteriole reopens. Blood flow improves within 3-7 days, and the ATN usually resolves completely within 1-3 weeks."),
              Q("NSAID-induced AIN can cause renal insufficiency plus:", "Nephrotic-range proteinuria", ["Muddy brown casts only", "Hydronephrosis", "Hypercalcemia"], "Some NSAIDs cause an unusual immune reaction that inflames the interstitium and also injures the glomerulus, so patients can have AKI plus heavy, nephrotic-range proteinuria.")
            ]
          }),
          S(55, "Acute interstitial nephritis", {
            why: "<p>AIN = inflammation of the tubules and interstitium, usually a <b>drug</b> (a <b>type IV, T-cell</b> hypersensitivity; speaker notes). Causes: antibiotics (<b>rifampin, penicillins, cephalosporins, sulfa, fluoroquinolones</b>), <b>NSAIDs, allopurinol, phenytoin (Dilantin), diuretics, PPIs</b>. Classic clues: fever, rash, eosinophilia, urine WBCs and WBC casts (standard teaching).</p>",
            q: [
              Q("Which type of hypersensitivity reaction causes AIN?", "Type IV, T-cell mediated", ["Type I, IgE mediated", "Type II, antibody against cells", "Type III, immune complex"], "AIN is a delayed, cell-mediated (type IV) hypersensitivity reaction, in which T cells react to a drug and inflame the kidney's interstitium (speaker notes). It isn't IgE, antibody or immune-complex mediated."),
              Q("Which drug is a common cause of AIN?", "Omeprazole (a PPI)", ["Acetaminophen", "Metoprolol", "Insulin"], "Proton pump inhibitors like omeprazole are a common cause of AIN, along with antibiotics and NSAIDs. Acetaminophen, metoprolol and insulin aren't typical causes."),
              Q("What is the brand name of phenytoin?", "Dilantin", ["Depakote", "Keppra", "Tegretol"], "Phenytoin is sold as Dilantin, an antiseizure drug that can cause AIN. Depakote is valproate, Keppra is levetiracetam, and Tegretol is carbamazepine."),
              Q("Which group of antibiotics is on the AIN list?", "Rifampin, penicillins, cephalosporins, sulfa and fluoroquinolones", ["Aminoglycosides only", "Vancomycin and linezolid", "Macrolides and tetracyclines"], "Rifampin, penicillins, cephalosporins, sulfa drugs and fluoroquinolones can all trigger an allergic interstitial nephritis. Aminoglycosides and vancomycin cause ATN by direct toxicity instead.")
            ]
          }),
          S(56, "Iodinated contrast ATN", {
            why: "<p>Contrast nephropathy appears <b>24-96 hours</b> after the dye and usually recovers in <b>7-10 days</b>. Given with CT, cardiac caths, angiography (including CTA), cholecystography. Mechanism unknown, and there is <b>NO effective treatment</b>, so prevention is everything.</p>",
            q: [
              Q("When does contrast-induced ATN appear?", "24-96 hours after the contrast", ["Within 1 hour", "5-10 days after", "Several months later"], "Contrast damages the kidneys by constricting renal vessels and directly injuring tubules, and the rise in creatinine shows up 24-96 hours later. It doesn't appear within an hour."),
              Q("What is the treatment of contrast-induced ATN once it happens?", "There is no effective treatment", ["N-acetylcysteine reverses it", "Steroids", "Emergency dialysis for everyone"], "Once contrast-induced ATN happens, nothing reverses it; care is supportive while the kidney recovers. That's why prevention, with hydration and avoiding nephrotoxins, is so important."),
              Q("How long does renal function take to recover after contrast ATN?", "Usually 7-10 days", ["1 hour", "6 months", "It never recovers"], "Contrast ATN is usually temporary, with kidney function recovering within about 7-10 days as tubular cells heal.")
            ]
          }),
          S(57, "Contrast ATN risk factors", {
            why: "<p>Rare without risk factors. Risks: <b>CKD stage 3 or higher, diabetes, age &gt; 65, volume depletion/low ECV, large or repeated contrast doses</b>.</p>",
            q: [
              Q("Which patient is at highest risk of contrast-induced ATN?", "A 72-year-old diabetic with stage 3 CKD", ["A healthy 30-year-old", "A 50-year-old with normal kidneys", "A 20-year-old athlete"], "Contrast nephropathy is rare without risk factors. Age over 65, diabetes and stage 3 CKD each lower the kidneys' ability to handle contrast, so a patient with all three is at the highest risk."),
              Q("Which is NOT a risk factor for contrast nephropathy on the slide?", "Hyperlipidemia", ["Diabetes", "Age over 65", "Volume depletion"], "The slide's risk factors are CKD, diabetes, age over 65, volume depletion and large or repeated contrast doses. Hyperlipidemia isn't on the list.")
            ]
          }),
          S(58, "Preventing contrast ATN", {
            why: "<p>Prevention: <b>lower contrast dose</b>; <b>hydrate with 0.45% NS 4-12 hours before and 8-12 hours after</b> (careful in HF); <b>hold nephrotoxins 24-48 hours before and after</b>; <b>N-acetylcysteine (Mucomyst)</b> has inconsistent benefit and some protocols dropped it.</p>",
            q: [
              Q("Which IV fluid and timing does the slide give to prevent contrast ATN?", "0.45% NS for 4-12 hours before and 8-12 hours after", ["D5W for 1 hour after only", "3% saline before the study", "No fluids, to avoid overload"], "Giving half-normal saline before and after contrast keeps the kidneys well perfused and helps flush the contrast out, reducing injury. Heart failure patients need caution to avoid overload."),
              Q("How long should nephrotoxic agents be avoided around contrast?", "24-48 hours before and after", ["1 hour before only", "1 week after only", "No need to avoid them"], "Other nephrotoxic drugs add to contrast injury. Holding them for 24-48 hours on both sides gives the kidneys the best chance to handle the contrast."),
              Q("What does the slide say about N-acetylcysteine (Mucomyst)?", "Its benefit is inconsistent and some protocols dropped it", ["It reverses contrast ATN", "It is required for every CT", "It is contraindicated in diabetes"], "Studies of N-acetylcysteine showed inconsistent benefit, so some protocols no longer use it. It doesn't reverse contrast ATN and isn't required.")
            ]
          }),
          S(59, "Other exogenous nephrotoxins", {
            why: "<p><b>Cyclosporine</b>: dose-dependent, improves when lowered or stopped; transplant patients may need <b>biopsy</b> to tell toxicity from <b>rejection</b>. Also <b>cisplatin</b>, <b>organic solvents</b>, and <b>heavy metals</b> (mercury, cadmium, arsenic).</p>",
            q: [
              Q("A kidney transplant patient on cyclosporine has a rising creatinine. Why might a biopsy be needed?", "To tell cyclosporine toxicity from rejection", ["To check for stones", "To measure the FeNa", "To look for light chains"], "In a transplant patient, a rising creatinine could mean cyclosporine toxicity or rejection, which need opposite treatments (lowering versus raising immunosuppression). A biopsy tells them apart."),
              Q("Which chemotherapy drug is a nephrotoxin on the slide?", "Cisplatin", ["Tamoxifen", "Methotrexate", "Rituximab"], "Cisplatin is a chemotherapy drug that's directly toxic to tubular cells and can cause ATN and electrolyte wasting. The other drugs aren't the slide's listed nephrotoxin."),
              Q("Which heavy metals are listed as nephrotoxins?", "Mercury, cadmium and arsenic", ["Iron, zinc and copper", "Sodium, potassium and calcium", "Gold, silver and platinum"], "Heavy metals such as mercury, cadmium and arsenic accumulate in tubular cells and poison them, causing ATN. Iron, zinc and electrolytes aren't on the list.")
            ]
          })
        ],
        review: [
          Q("Day 8 of gentamicin for a hospitalized patient: creatinine is rising slowly with normal urine output. What is most likely?", "Aminoglycoside ATN", ["Contrast nephropathy", "Post-renal obstruction", "Pre-renal from bleeding"], "Aminoglycoside ATN usually appears 5-10 days into therapy and is typically mild and non-oliguric. A slowly rising creatinine with normal urine output on day 8 fits that pattern."),
          Q("A 74-year-old with CKD 3 and HFrEF needs a contrast CT. Which plan fits the deck?", "Lower contrast dose, cautious 0.45% NS before and after, hold nephrotoxins 24-48 hours", ["Give double contrast to finish quickly", "Start ibuprofen for comfort", "No precautions needed"], "She has several contrast risk factors: age, CKD and low effective volume from heart failure. The best plan uses less contrast, careful fluids before and after (watching for overload) and holding nephrotoxins for 24-48 hours."),
          Q("A patient on omeprazole develops AKI with fever, rash and urine WBCs. What is the diagnosis?", "Acute interstitial nephritis", ["Ischemic ATN", "Post-renal obstruction", "Rhabdomyolysis"], "AKI with fever, rash and white cells in the urine is an allergic picture. In a patient on a PPI, that points to acute interstitial nephritis (standard teaching)."),
          Q("A patient with HFrEF on furosemide takes naproxen for a week and develops AKI. What is the mechanism?", "Loss of prostaglandin afferent vasodilation causing ischemic ATN", ["Direct crystal deposition", "Ureteral obstruction", "Light chain casts"], "Heart failure and furosemide lower effective circulating volume, so the kidneys rely on prostaglandins to keep the afferent arteriole open. Naproxen blocks them, the arteriole constricts, and the tubules become ischemic."),
          Q("Creatinine rises 2 days after a cardiac cath in a diabetic. What is the most likely cause?", "Contrast-induced ATN", ["Aminoglycoside ATN", "BPH", "Tumor lysis syndrome"], "Contrast-induced ATN appears 24-96 hours after contrast, and diabetes is a risk factor. A rising creatinine two days after a cath fits that timing.")
        ]
      },
      /* ---------------------------------------------------------------- 11c */
      {
        id: "lo11c", label: "LO 11", title: "Endogenous toxins: myoglobin, hemoglobin, uric acid and light chains",
        objective: "Describe the pathophysiology, symptoms and special testing of ATN from myoglobin, hemoglobin, uric acid and light chain disease.",
        slides: [
          S(60, "Myoglobin and rhabdomyolysis", {
            why: "<p>Muscle breakdown (<b>rhabdomyolysis</b>) releases <b>myoglobin</b>, which directly damages tubules. Clues: <b>muscle pain</b>, signs of muscle injury, <b>dark brown urine without RBCs</b>, high <b>CPK and myoglobin</b>.</p>",
            q: [
              Q("What is the classic urine finding in rhabdomyolysis?", "Dark brown urine without RBCs", ["Bright red urine with many RBCs", "Cloudy urine with WBC casts", "Clear urine with glucose"], "Myoglobin from damaged muscle turns urine dark brown. Because it isn't red blood cells, microscopy shows few or no RBCs even though the urine looks bloody."),
              Q("Which serum markers are elevated in rhabdomyolysis?", "CPK and myoglobin", ["Lipase and amylase", "Troponin and BNP", "AST and bilirubin only"], "When muscle cells break down, they release creatine kinase (CPK) and myoglobin into the blood. Very high CPK is the hallmark of rhabdomyolysis.")
            ]
          }),
          S(61, "Causes of rhabdomyolysis", {
            html: "<ul><li>Rhabdomyolysis from muscle breakdown is seen in which of the following clinical situations: <b>crush injury and trauma, prolonged immobilization (found down), extreme exertion, seizures, heat stroke, burns, compartment syndrome, drugs (statins, cocaine, alcohol)</b></li></ul>" + NOTE,
            why: "<p>Any big muscle injury: <b>crush or trauma, lying on the floor for hours, extreme exercise, seizures, heat stroke, statins, cocaine, alcohol</b> (standard teaching).</p>",
            q: [
              Q("Which situation is a classic cause of rhabdomyolysis?", "An elderly patient found on the floor after lying there for a day", ["A mild viral cold", "A paper cut", "Mild dehydration after a short walk"], "Lying on the floor for a day compresses muscles and cuts off their blood supply, so they break down (standard teaching). That's a classic cause of rhabdomyolysis."),
              Q("Which medication class can cause rhabdomyolysis?", "Statins", ["Thiazides", "PPIs", "SSRIs"], "Statins can injure muscle cells, causing myopathy and occasionally rhabdomyolysis (standard teaching). Thiazides, PPIs and SSRIs don't typically cause it.")
            ]
          }),
          S(62, "Rhabdomyolysis labs", {
            why: "<p>CPK can hit <b>20,000-50,000 IU/L</b> or more. Dipstick is <b>falsely positive for blood with no RBCs</b> (myoglobin reacts). Lysed muscle also dumps <b>K+, phosphorus and uric acid</b>. AKI in about <b>one-third</b>.</p>",
            q: [
              Q("A urine dipstick is positive for blood but microscopy shows no RBCs. What does this suggest?", "Myoglobinuria from rhabdomyolysis", ["Gross hematuria from a stone", "Contamination with menstrual blood", "Bladder cancer"], "The dipstick detects the heme in both hemoglobin and myoglobin. A positive dipstick with no red cells on microscopy means the heme isn't from blood cells, so it's myoglobin from muscle breakdown."),
              Q("Which electrolyte changes come from muscle cell lysis?", "Hyperkalemia, hyperphosphatemia and hyperuricemia", ["Hypokalemia and hypophosphatemia", "Hypernatremia only", "Hypercalcemia and hypomagnesemia"], "Muscle cells are full of potassium, phosphate and purines. When they break apart, these spill into the blood, raising potassium, phosphate and uric acid."),
              Q("About what share of patients with significant rhabdomyolysis develop AKI?", "One-third", ["Under 1%", "Two-thirds", "All of them"], "About one-third of patients with significant rhabdomyolysis develop AKI, because myoglobin directly injures tubules and forms casts.")
            ]
          }),
          S(63, "Treating rhabdomyolysis", {
            why: "<p>High-rate hydration (<b>100-200 mL/hr</b>), sometimes <b>alkaline</b> (sodium bicarbonate in D5). The forced alkalosis protects against high K+ and prevents myoglobin and urate AKI. Monitor <b>urine output, daily CK and creatinine</b>.</p>",
            q: [
              Q("What IV rate does the slide give for rhabdomyolysis?", "100-200 mL/hr", ["10-20 mL/hr", "1 L/hr for a day", "No IV fluids"], "High-rate IV fluids (100-200 mL/hr) keep urine flowing, diluting myoglobin and flushing it through the tubules before it can cause damage."),
              Q("Why add sodium bicarbonate to fluids in rhabdomyolysis?", "To protect against high potassium and prevent myoglobin and urate AKI", ["To lower blood pressure", "To treat hypoglycemia", "To dissolve kidney stones"], "Alkaline fluids push potassium into cells and keep myoglobin and uric acid more soluble, so they're less likely to form casts and injure tubules."),
              Q("Which labs are monitored daily in rhabdomyolysis?", "CK and serum creatinine, plus urine output", ["Lipase and amylase", "TSH and cortisol", "Hemoglobin A1c"], "CK shows how much muscle is still breaking down, creatinine shows how the kidneys are doing, and urine output shows whether fluids are keeping urine flowing.")
            ]
          }),
          S(64, "Hemoglobin as a nephrotoxin", {
            why: "<p>Massive <b>intravascular hemolysis</b> (transfusion reaction, severe hemolytic anemia) releases more hemoglobin than <b>haptoglobin</b> can carry, and free hemoglobin hurts the tubules. Treat the cause and <b>hydrate vigorously</b>.</p>",
            q: [
              Q("Which event causes hemoglobin-induced AKI?", "A transfusion reaction with massive hemolysis", ["A kidney stone", "A urinary tract infection", "Dehydration"], "A transfusion reaction destroys large numbers of red cells inside the blood vessels, releasing free hemoglobin. Once it overwhelms the carrier protein haptoglobin, hemoglobin is filtered and directly injures the tubules. Stones, UTIs and dehydration cause AKI in other ways."),
              Q("Which protein normally carries free hemoglobin and gets overwhelmed?", "Haptoglobin", ["Albumin", "Transferrin", "Ferritin"], "Haptoglobin binds free hemoglobin and carries it to be cleared, keeping it out of the kidneys. In massive hemolysis haptoglobin gets used up, so free hemoglobin reaches the kidney and damages tubules. That's also why haptoglobin falls in hemolysis.")
            ]
          }),
          S(65, "Uric acid as a nephrotoxin", {
            pic: "<ul><li>Polarized microscopy photo of needle-shaped uric acid crystals</li></ul>",
            why: "<p>Rapid cell turnover (<b>lymphoma, ALL</b>), especially <b>after chemo</b>, floods the blood with uric acid; <b>crystals precipitate in the tubules</b> and block them. High phosphorus and potassium from cell lysis worsen it.</p>",
            q: [
              Q("How does uric acid cause AKI?", "Crystals precipitate in the tubules and obstruct them", ["It constricts the afferent arteriole", "It is an allergic reaction", "It blocks the ureter from outside"], "Uric acid is poorly soluble, especially in acidic urine. When very large amounts are filtered, it crystallizes inside the tubules, blocking them and causing AKI."),
              Q("Which patients are most at risk of uric acid nephropathy?", "Patients with lymphoma or ALL after chemotherapy", ["Patients with mild dehydration", "Patients on thiazides alone", "Patients with BPH"], "In lymphoma and ALL, chemotherapy kills large numbers of rapidly dividing cancer cells at once. Their DNA is broken down into uric acid, flooding the kidneys and causing crystals to form.")
            ]
          }),
          S(66, "Tumor lysis syndrome", {
            why: "<p>TLS: <b>high K+, high phosphorus, high uric acid, LOW calcium</b> (phosphate binds calcium). Results: <b>AKI, seizures, arrhythmias</b>. Prevent with hydration to a urine output of <b>3 L/day</b> plus prophylactic <b>allopurinol or rasburicase</b>.</p>",
            q: [
              Q("Which electrolyte is LOW in tumor lysis syndrome?", "Calcium", ["Potassium", "Phosphorus", "Uric acid"], "Dying tumor cells release phosphate, which binds calcium in the blood and deposits as calcium phosphate, so calcium falls. Potassium, phosphorus and uric acid all rise because they spill out of the cells."),
              Q("How does oncology try to prevent TLS?", "Hydration to a urine output of 3 L/day plus allopurinol or rasburicase", ["Fluid restriction and NSAIDs", "Calcium infusions", "Potassium supplements"], "Hydrating to a high urine output flushes uric acid and phosphate out before they can crystallize. Allopurinol stops uric acid from being made, and rasburicase breaks down existing uric acid."),
              Q("Which complications can tumor lysis syndrome cause?", "AKI, seizures and arrhythmias", ["Gout only", "Kidney stones only", "Hypertension only"], "TLS raises potassium, which causes arrhythmias, lowers calcium, which can cause seizures, and floods the kidneys with uric acid and phosphate, which causes AKI.")
            ]
          }),
          S(67, "Light chains in multiple myeloma", {
            pic: "<ul><li>Antibody diagram: heavy chains, light chains, variable and constant regions, antigen binding sites</li><li>\"Classic CRAB symptoms\": increased calcium level, renal dysfunction, anemia, destructive bone lesions</li></ul>",
            why: "<p><b>25%</b> of multiple myeloma patients get kidney injury from <b>light chains</b>: they are filtered and <b>plug the tubules</b>. Myeloma = <b>CRAB</b>: <b>C</b>alcium high, <b>R</b>enal dysfunction, <b>A</b>nemia, <b>B</b>one lesions.</p>",
            q: [
              Q("How do light chains cause AKI?", "They are filtered and plug the renal tubules", ["They block the ureters", "They constrict the renal artery", "They cause an allergic reaction"], "In multiple myeloma, plasma cells make excess light chains that are small enough to be filtered. In the tubules they bind with other proteins to form casts that plug the tubules, lowering GFR."),
              Q("About what share of multiple myeloma patients develop nephrotoxicity from light chains?", "25%", ["1%", "50%", "90%"], "About a quarter of myeloma patients develop kidney injury from light chains, which is why kidney function is checked in anyone with myeloma and why unexplained AKI in an older adult should prompt a myeloma work-up."),
              Q("What does CRAB stand for in multiple myeloma?", "Calcium high, Renal dysfunction, Anemia, Bone lesions", ["Cough, Rash, Arthritis, Bleeding", "Creatinine low, Reflux, Acidosis, Bradycardia", "Cramps, Retention, Ascites, Bruising"], "CRAB summarizes myeloma's organ damage: high calcium from bone breakdown, renal dysfunction from light chains, anemia from marrow replacement and bone lesions from osteolysis.")
            ]
          }),
          S(68, "Testing for light chains", {
            pic: "<ul><li>Protein electrophoresis tracing: normal (green) against multiple myeloma (red) with a tall spike in the gamma region</li></ul>",
            html: "<ul><li><b>Light chains are not detected on UA</b>, which primarily assesses for albumin. How do we assess for light chains disease? <b>Serum and urine protein electrophoresis (SPEP/UPEP) with immunofixation, and serum free light chains</b></li><li>Treatment of the AKI is with hydration and treatment for the underlying multiple myeloma.</li></ul>" + NOTE,
            why: "<p>The dipstick protein pad mostly detects <b>albumin</b>, so it <b>misses light chains</b>. Order <b>SPEP/UPEP with immunofixation and serum free light chains</b>; the picture shows the classic <b>M spike</b> (standard teaching). Treat with <b>hydration</b> and treatment of the myeloma.</p>",
            q: [
              Q("Why does a routine UA miss light chains?", "The UA mainly detects albumin", ["Light chains are too large to reach urine", "Light chains dissolve in urine", "The UA only checks for blood"], "The urine dipstick's protein test mainly detects albumin. Light chains aren't albumin, so the dipstick can be negative even when lots of light chains are in the urine."),
              Q("Which test looks for light chain disease?", "Serum and urine protein electrophoresis with immunofixation", ["Urine culture", "FeNa", "Renal ultrasound"], "Serum and urine protein electrophoresis with immunofixation detects the abnormal monoclonal protein made by myeloma cells, and serum free light chain testing measures the light chains directly (standard teaching). A culture or ultrasound wouldn't find them."),
              Q("What is the treatment of light chain AKI?", "Hydration and treatment of the underlying myeloma", ["A Foley catheter", "Stopping NSAIDs alone", "Ureteral stents"], "Hydration helps flush light chains through the tubules, and treating the myeloma reduces how many light chains are made. Catheters and stents don't address the cause.")
            ]
          }),
          S(69, "ATN causes: summary", {
            why: "<p>The one table to memorize. <b>Exogenous</b>: aminoglycosides, NSAIDs, iodinated contrast, cyclosporine. <b>Endogenous</b>: myoglobin, hemoglobin, uric acid, myeloma light chains. <b>AIN</b>: NSAIDs, allopurinol, phenytoin, PPIs, antibiotics (rifampin, PCN, sulfa, cephalosporins, quinolones).</p>",
            q: [
              Q("Which group are all endogenous causes of ATN?", "Myoglobin, hemoglobin, uric acid and light chains", ["Aminoglycosides, NSAIDs, contrast and cyclosporine", "Allopurinol, phenytoin and PPIs", "BPH, stones and tumors"], "Endogenous nephrotoxins come from the body: myoglobin from muscle, hemoglobin from red cells, uric acid from cell breakdown and light chains from myeloma. The other options are drugs or obstructions."),
              Q("Which drug appears on both the exogenous ATN list and the AIN list?", "NSAIDs", ["Gentamicin", "Cyclosporine", "Contrast"], "NSAIDs can cause ischemic ATN by blocking prostaglandins in prostaglandin-dependent patients, and they can also trigger allergic interstitial nephritis. That's why they appear on both lists.")
            ]
          })
        ],
        review: [
          Q("A runner collapses in the heat; urine is cola-colored, dipstick 3+ blood, 0 RBCs, CPK 42,000. What is the first treatment?", "High-rate IV hydration", ["Furosemide alone", "Fluid restriction", "Renal biopsy"], "Cola-colored urine, a positive blood dipstick without red cells and a very high CPK after heat exertion are classic rhabdomyolysis. The first treatment is aggressive IV fluids to flush myoglobin out before it damages the tubules."),
          Q("Two days after starting chemotherapy for ALL, a patient has K+ 6.4, phosphorus 8.2, uric acid 14 and calcium 6.8. What is this?", "Tumor lysis syndrome", ["Rhabdomyolysis", "Contrast nephropathy", "Pre-renal AKI"], "High potassium, phosphorus and uric acid with low calcium right after chemotherapy for ALL means tumor cells are breaking down and spilling their contents. That's tumor lysis syndrome, an oncologic emergency."),
          Q("A 68-year-old has anemia, back pain, a calcium of 12 and AKI with a negative dipstick for protein. What should you order?", "SPEP and UPEP with immunofixation", ["Urine culture", "Non-contrast CT for stones", "Serum CK"], "Anemia, back pain, high calcium and AKI are the CRAB features of multiple myeloma. Light chains aren't detected by the dipstick, which mainly measures albumin, so a negative dipstick doesn't rule them out. SPEP and UPEP with immunofixation find the monoclonal protein (standard teaching)."),
          Q("After a mismatched transfusion, a patient has dark urine and AKI. Which toxin is responsible?", "Free hemoglobin", ["Myoglobin", "Uric acid", "Light chains"], "A mismatched transfusion destroys red cells inside the blood vessels, releasing free hemoglobin that overwhelms haptoglobin. The filtered hemoglobin darkens the urine and injures the tubules. Myoglobin comes from muscle, not red cells.")
        ]
      },
      /* ---------------------------------------------------------------- 12 */
      {
        id: "lo12", label: "LO 12", title: "General treatment and course of ATN",
        objective: "Review the general factors that will predispose a patient to ATN and discuss the treatment guidelines for general management of ATN.",
        slides: [
          S(70, "General treatment of ATN", {
            why: "<p>Goals: <b>hasten recovery, avoid complications</b>. <b>Hydrate gently</b> and avoid nephrotoxins. <b>Nutrition</b>: ATN is catabolic, patients lose about <b>½ lb a day</b> without it. Avoid overload and high K+ with <b>volume restriction and loop diuretics</b> (daily or drip); <b>temporary HD</b> if severe.</p>",
            q: [
              Q("Why is nutritional support important in ATN?", "ATN is catabolic and patients lose about half a pound a day", ["ATN causes obesity", "Food lowers creatinine directly", "Protein reverses tubular damage"], "ATN is a catabolic state: the body breaks down its own tissue, and patients lose about half a pound a day without adequate nutrition. Good nutrition supports healing and helps prevent complications like infection."),
              Q("How are volume overload and oliguria managed in ATN?", "Volume restriction and loop diuretics", ["Aggressive IV fluid boluses", "NSAIDs", "Thiazides alone"], "In oliguric ATN the kidneys can't excrete fluid, so giving more would cause overload. Restricting intake and using loop diuretics (which still work when some nephrons function) helps keep the patient from becoming overloaded.")
            ]
          }),
          S(71, "Dialysis in ATN", {
            why: "<p>Dialyze for: <b>life-threatening K+</b> not controlled medically, <b>overload unresponsive to diuresis</b>, <b>worsening acidosis</b>, and to <b>prevent uremic complications</b> once <b>BUN &gt; 80</b> (encephalopathy, seizures, pericarditis); dialyze as often as needed to keep <b>BUN &lt; 80</b>.</p>",
            q: [
              Q("In ATN, patients are dialyzed often enough to keep the BUN below:", "80 mg/dL", ["25 mg/dL", "40 mg/dL", "150 mg/dL"], "Uremic complications like encephalopathy, pericarditis and bleeding become common when BUN rises above about 80. Dialyzing often enough to keep BUN below that prevents them."),
              Q("Which is an indication for hemodialysis in ATN?", "Worsening metabolic acidosis", ["A creatinine of 1.5", "Mild edema that responds to furosemide", "A potassium of 5.0"], "When the kidneys can't excrete acid and bicarbonate can't keep up, acidosis worsens and threatens the heart and other organs. Worsening acidosis is a dialysis indication. A creatinine of 1.5, edema responding to diuretics or a potassium of 5.0 aren't.")
            ]
          }),
          S(72, "Anemia, drug dosing and infection", {
            html: "<ul><li>Anemia will frequently develop- transfuse only if symptomatic, increased risk of heart failure, why? <b>Oliguric patients cannot excrete the extra volume, so transfusion can overload them.</b></li><li>Making certain that drugs are appropriately dosed is an important adjunct to treatment.</li><li>In the well managed patient, many uremic complications can be avoided. However, the most frequent cause of death from ATN is infection.</li><li>How can we avoid this? <b>Remove Foleys and lines as soon as possible, strict hand hygiene and sterile technique, avoid unnecessary procedures.</b></li></ul>" + NOTE,
            why: "<p>Transfuse <b>only if symptomatic</b>: extra volume in a kidney that cannot excrete it risks <b>heart failure</b>. <b>Dose drugs for kidney function</b>. The <b>most common cause of death in ATN is infection</b>, so pull lines and catheters early.</p>",
            q: [
              Q("What is the most frequent cause of death from ATN?", "Infection", ["Hyperkalemia", "Bleeding", "Pulmonary embolism"], "ATN patients have weakened immune function from uremia and often have lines and catheters in place, which give bacteria easy entry. Infection is the most common cause of death in ATN."),
              Q("Why transfuse ATN patients only if symptomatic?", "Extra volume raises the risk of heart failure", ["Blood is toxic to the tubules", "Transfusion raises creatinine", "It causes kidney stones"], "An oliguric patient can't excrete extra fluid, so each unit of blood adds volume that can push them into heart failure and pulmonary edema (standard teaching). That's why transfusion is reserved for symptomatic anemia."),
              Q("How can you lower infection risk in ATN?", "Remove Foleys and IV lines as soon as possible", ["Give prophylactic antibiotics to everyone", "Keep the Foley in until discharge", "Avoid hand washing to save time"], "Foley catheters and IV lines are the main routes for bacteria to enter the body in hospitalized ATN patients (standard teaching). Removing them as soon as they aren't needed lowers infection risk. Routine prophylactic antibiotics aren't recommended.")
            ]
          }),
          S(73, "Clinical course of ATN", {
            why: "<p>Oliguria for <b>1-2 weeks</b>, then recovery announced by <b>diuresis</b>. Prognosis depends most on the <b>underlying disease</b>; mortality can reach <b>50% or more</b>. Survivors often keep a <b>modestly lower GFR</b> and <b>cannot concentrate urine maximally</b> for life.</p>",
            q: [
              Q("What heralds recovery from ATN?", "Diuresis", ["Anuria", "Rising potassium", "Muddy brown casts"], "As tubular cells regenerate, filtration returns but the tubules can't yet concentrate urine, so urine output rises sharply. That diuresis signals the recovery phase has begun."),
              Q("What most determines the prognosis of ATN?", "The underlying disease that caused it", ["The peak creatinine", "The patient's height", "The type of IV fluid"], "Whether a patient survives ATN depends mostly on what caused it, like septic shock or major surgery. The kidney often recovers, but the underlying illness drives mortality."),
              Q("What long-term change is common after surviving ATN?", "A modest drop in GFR and inability to concentrate urine maximally", ["Complete kidney failure in every case", "Permanent anuria", "No change at all"], "Many ATN survivors don't fully regain every nephron, so they're left with a modest drop in GFR and reduced ability to concentrate urine. Most don't need dialysis long term.")
            ]
          })
        ],
        review: [
          Q("An oliguric ATN patient with a hemoglobin of 7.6 feels fine. Should you transfuse?", "No, transfuse only if symptomatic because of overload risk", ["Yes, always transfuse below 8", "Yes, and give 4 units at once", "Only if creatinine is normal"], "An oliguric patient can't excrete extra volume, so a transfusion could cause heart failure. If she's asymptomatic at a hemoglobin of 7.6, it's safer to watch than to transfuse."),
          Q("An ATN patient on day 5 has a BUN of 92 and is getting drowsy. What is indicated?", "Hemodialysis to bring BUN under 80", ["More IV fluid", "An NSAID", "Watchful waiting"], "A BUN above 80 with drowsiness means uremic toxins are affecting the brain (encephalopathy). Dialysis removes those toxins and is indicated to bring BUN under 80. More fluid or an NSAID would harm her."),
          Q("Which daily order best fits general ATN care?", "Gentle hydration, avoid nephrotoxins, renally dose drugs, nutrition support", ["Aggressive fluids, NSAIDs for pain, full-dose gentamicin", "Strict NPO and no fluids", "Contrast CT every day"], "General ATN care aims to support recovery and avoid new injury: gentle hydration, avoiding nephrotoxins, dosing drugs for kidney function and providing nutrition. NSAIDs, gentamicin and repeated contrast would add damage.")
        ]
      },
      /* ---------------------------------------------------------------- 13 */
      {
        id: "lo13", label: "LO 13", title: "Discharge after AKI, and teaching a patient with low vision",
        objective: "Practice clinical care and identify barriers to effective treatment by adapting AKI discharge teaching for a patient with low vision.",
        slides: [
          S(74, "Discharge after AKI", {
            why: "<p>Patients need a <b>substantial improvement in eGFR</b> before going home, though not always back to baseline. A <b>chemistry panel 3-5 days after discharge</b> checks recovery; the <b>hospital provider orders it</b> and the result goes to the <b>PCP</b>.</p>",
            q: [
              Q("When is a follow-up chemistry panel usually drawn after AKI discharge?", "3-5 days after discharge", ["The next morning", "After 3 months", "Only if symptoms return"], "Kidney function can still be changing after discharge, and drugs may need adjusting. A chemistry panel 3-5 days later confirms the kidneys are continuing to recover and catches any setback early."),
              Q("Who orders the post-discharge chemistry panel?", "The hospital provider, with results sent to the PCP", ["The patient on their own", "The pharmacist", "Nobody, it is optional"], "The hospital provider knows the patient's course and orders the follow-up labs, sending the results to the PCP. That makes sure someone is responsible for acting on them."),
              Q("Must eGFR return fully to baseline before discharge?", "No, it needs substantial improvement but may not reach baseline", ["Yes, always", "No, eGFR is not checked", "Only in children"], "Recovery from AKI often continues for weeks after discharge. Patients go home once their eGFR has substantially improved and is moving in the right direction, even if it hasn't fully returned to baseline.")
            ]
          }),
          S(75, "Case: Marisol, low vision", {
            why: "<p>Marisol (type 1 DM, diabetic retinopathy) cannot read the handout. Adapt: explain <b>verbally</b> and use <b>large print, audio or a phone-readable format</b>; use <b>teach-back</b> (\"How will you get your blood test, and who will you call if you can't get there?\"); confirm who orders and reviews the repeat labs and how results reach her; review med changes and return precautions in the same accessible format (speaker notes).</p>",
            q: [
              Q("Marisol cannot read the standard discharge handout because of retinopathy. What is the best approach?", "Explain verbally, give an accessible format and confirm with teach-back", ["Hand her the same handout and ask her to try harder", "Skip the teaching since she will see her PCP", "Tell only the nurse and let the nurse decide"], "Marisol can't read standard print, so a printed handout won't work. Explaining verbally, giving the information in a format she can use, and asking her to explain it back makes sure she understands her follow-up (speaker notes)."),
              Q("Which teach-back question fits the speaker notes?", "How will you get your blood test, and who will you call if you can't get there?", ["Do you understand?", "Any questions?", "Did you read the handout?"], "Teach-back asks the patient to explain the plan in their own words, which shows whether they truly understand. Open questions like how she'll get her labs and who she'll call reveal gaps that \"Do you understand?\" would miss."),
              Q("Besides the lab plan, what else should be reviewed with Marisol in an accessible format?", "Medication changes and return precautions", ["Her insurance billing codes", "Her past surgical history", "The FeNa formula"], "Medication changes and warning signs to return are just as important as the lab plan, so they should be reviewed with her in the same accessible way. Billing codes and surgical history aren't part of discharge safety teaching.")
            ]
          })
        ],
        review: [
          Q("Why is teach-back better than asking \"Do you understand?\"", "It makes the patient explain the plan, showing what they actually understood", ["It is faster", "It avoids talking to the patient", "It replaces the follow-up labs"], "Patients often say \"yes\" to \"Do you understand?\" even when they don't, out of embarrassment or politeness. Teach-back makes them explain the plan, revealing what they actually understood (standard teaching)."),
          Q("Which barrier must be addressed for Marisol's follow-up labs?", "How she will get to the lab and how results will reach her", ["Whether she likes the hospital food", "Her eGFR equation", "Her insulin brand"], "Her follow-up labs are the key safety step after AKI. If she can't get to the lab or doesn't receive the results, a worsening kidney could be missed, so transportation and communication must be addressed.")
        ]
      }
    ]
  });
})();
