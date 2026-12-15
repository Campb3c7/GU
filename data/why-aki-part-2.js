/* Why mode: AKI & CKD Part II (Gulczinski), acute kidney injury. Deeper "why" per slide + explain-it prompts.
   Anything beyond the deck is standard teaching at exam depth. No doses or statistics tested. Prompt ids "aki-part-2|w|<i>": only append. */
(function () {
  "use strict";
  var A = WhyMode.A;
  WhyMode.lecture("aki-part-2", {
    why: {
      1: `<p>Part II takes the normal physiology from Part I and asks: <b>where did it break?</b> Every AKI is one of three places:</p>
<ol class="wy-chain"><li><b>Before</b> the kidney: not enough blood is being delivered to filter (pre-renal).</li><li><b>In</b> the kidney: the filter or tubule cells themselves are damaged (intrinsic; mostly ATN).</li><li><b>After</b> the kidney: urine can't get out (post-renal).</li></ol>
<p>If you can say <i>why</i> a patient's kidney is failing in those terms, the labs, urine, imaging and treatment all follow.</p>`,
      2: `<p>Renal failure has two halves, matching the kidney's two jobs: it stops <b>clearing wastes</b> (BUN, creatinine rise) and stops <b>balancing</b> fluid, electrolytes and pH (edema, high K, acidosis).</p>
<p>Why is acute failure often <b>reversible</b> but chronic rarely? In AKI the nephrons are usually <b>stunned</b> (underperfused, or tubule cells injured) and tubule cells can regenerate. In CKD nephrons are <b>replaced by scar</b>, and scar doesn't filter. The surviving ones hyperfilter and slowly wear out too.</p>`,
      3: `<p>Why are most patients <b>asymptomatic</b>? The kidney has huge reserve, and its failure produces no pain unless the capsule is stretched (obstruction, pyelonephritis). Wastes and electrolytes have to rise a long way before they cause symptoms.</p>
<p>So kidney disease is mostly <b>found on labs</b>: a rising creatinine or an abnormal UA. When symptoms do appear they point to the cause: flank pain (stretched capsule: obstruction, infection), gross hematuria (bleeding glomerulus or tract), or the downstream effects of failure (edema, hypertension from salt and water retention; uremia).</p>`,
      4: `<p>Why is AKI so dangerous even when the kidneys recover?</p>
<ul><li>The same things that injure kidneys (shock, sepsis, major surgery, toxins) are serious illnesses on their own, so AKI is a <b>marker of how sick</b> the patient is.</li>
<li>AKI itself adds harm: fluid overload, high potassium, acidosis, uremia and drug accumulation.</li>
<li>Recovery is often incomplete: lost nephrons don't come back, so a bout of AKI can leave lasting CKD and raise the later risk of ESRD.</li></ul>
<p>That's why the classification (pre-renal, intrinsic, post-renal) matters: it points straight to the fix.</p>`,
      5: `<p>Why does KDIGO use such a <b>small creatinine rise</b> (0.3 mg/dL in 48 hours)?</p>
<ol class="wy-chain"><li>Creatinine and GFR are inversely related, so a small rise from a low baseline is a big drop in GFR (1.0 → 1.3 is roughly a quarter less filtration).</li><li>Creatinine also lags behind the injury (it takes days to accumulate).</li><li>So by the time creatinine moves even a little, real damage has happened.</li></ol>
<p>Why include <b>urine output</b>? Urine output falls within hours, long before creatinine catches up. Below 0.5 mL/kg/hr for 6 hours is the threshold. It's "controversial" because many things change urine output (diuretics, missed collections, obstruction of a catheter).</p>
<div class="wy-hook">KDIGO: up 0.3 in 2 days, up 1.5x in 7 days, or under 0.5 mL/kg/hr for 6 hours.</div>`,
      6: `<p>Remember the split from Part I: about <b>15%</b> of cardiac output goes to the kidney <b>to be cleaned</b>, only about <b>5%</b> actually feeds the kidney tissue.</p>
<p>Pre-renal azotemia means the "cleaning" share drops: less blood is offered for filtration, so less is cleared and BUN and creatinine rise. But the kidney <b>tissue is still fed</b>, so the tubules are healthy.</p>
<p>That's the key to everything about pre-renal AKI: the tubules are <b>healthy and in save mode</b> (RAAS and ADH on), so they grab sodium and water hard (low urine Na, concentrated urine), and the whole thing reverses fast once perfusion is restored. If it lasts long enough to starve the tissue, it becomes ischemic ATN.</p>`,
      7: `<p>Pre-renal AKI = <b>the kidney is fine, the delivery isn't</b>. Three ways delivery fails:</p>
<ul><li><b>True volume loss</b>: bleeding, vomiting, diarrhea, burns, over-diuresis, not drinking.</li>
<li><b>Low effective circulating volume</b>: the body may even be overloaded, but the arteries "feel" empty: heart failure (pump too weak), cirrhosis and sepsis (vessels too dilated), nephrotic syndrome (fluid leaked out of the vessels).</li>
<li><b>Renal vessel changes</b>: NSAIDs (afferent narrowed), ACEi/ARBs (efferent opened), renal artery stenosis.</li></ul>
<p>Why does edema not rule out pre-renal AKI? Because what counts is the volume the <b>kidney's arteries sense</b>, not total body water.</p>`,
      8: `<p>Intrinsic AKI means the kidney tissue itself is damaged. Why is <b>ATN</b> 85% of it?</p>
<p>The tubule cells are the kidney's most energy-hungry, oxygen-hungry cells (all those pumps), and they are the ones exposed to everything the kidney concentrates. So two insults hit them hardest:</p>
<ul><li><b>Ischemia</b>: not enough oxygen to run the pumps (prolonged pre-renal, shock, surgery).</li>
<li><b>Toxins</b>: drugs and pigments concentrated in the tubule fluid (aminoglycosides, contrast, myoglobin).</li></ul>
<p>The other intrinsic causes damage other parts: <b>glomerulonephritis</b> (the filter) and <b>acute interstitial nephritis</b> (allergic inflammation around the tubules).</p>`,
      9: `<p>Why does a blockage <b>after</b> the kidney lower GFR?</p>
<ol class="wy-chain"><li>Urine can't drain, so pressure backs up into the ureter, the renal pelvis and the tubules.</li><li>Higher pressure in Bowman space pushes <b>against</b> filtration.</li><li>GFR falls; if prolonged, the back-pressure and reduced flow damage the tubules.</li></ol>
<p>Key point: for post-renal AKI to raise creatinine, <b>both</b> kidneys must be blocked (bladder outlet, both ureters) or the patient must have only one working kidney. One blocked kidney is covered by the other.</p>
<p>Why does history and a simple workup usually find the type? Each type leaves fingerprints: a reason for low perfusion, a toxin or injury, or a reason for obstruction.</p>`,
      10: `<p>Each question in the history is aimed at one of the three types:</p>
<ul><li><b>Baseline creatinine/GFR</b>: is this acute, or CKD we're only now seeing? (Changes the urgency and the workup.)</li>
<li><b>Urine output vs intake, response to diuretic</b>: low output with good intake suggests a kidney or flow problem; no response to a diuretic suggests the tubules aren't working.</li>
<li><b>Infection symptoms, retention</b>: point to obstruction or a urinary source of sepsis.</li></ul>`,
      11: `<ul><li><b>Hypotension or volume loss</b> (vitals, blood loss, big stool losses) → <b>pre-renal</b>, and if long or severe, ischemic ATN.</li>
<li><b>Surgery and anesthesia</b>: anesthetic agents and opioids <b>dilate vessels</b>, so blood pressure drops during and after surgery; add blood loss and fasting, and the kidney is underperfused. That's why AKI is so common post-op.</li>
<li><b>Hesitancy, retention, frequency</b>: frequency can be the bladder emptying only partly (overflow), a clue to <b>post-renal</b> obstruction.</li></ul>`,
      12: `<p>Why is each of these on the "nephrotoxic" list? They hurt the kidney in different ways, matching the three types:</p>
<table><tr><th>Drug</th><th>Why it hurts</th></tr>
<tr><td>Diuretics</td><td>Volume depletion → pre-renal</td></tr>
<tr><td>ACEi/ARBs</td><td>Efferent arteriole relaxes → glomerular pressure ↓ → GFR ↓ (pre-renal physiology)</td></tr>
<tr><td>NSAIDs</td><td>No prostaglandins → afferent constricts → GFR ↓; also AIN</td></tr>
<tr><td>Iodinated contrast</td><td>Tubular toxicity and vasoconstriction → ATN</td></tr>
<tr><td>Vancomycin, aminoglycosides</td><td>Direct tubule cell toxicity → ATN</td></tr>
<tr><td>Metformin</td><td>Not toxic itself, but cleared by the kidney: accumulates in AKI and risks lactic acidosis, so it's held</td></tr></table>`,
      13: `<p>The exam is answering one question: <b>what is this patient's volume status?</b></p>
<ul><li><b>Orthostasis</b> (SBP down &gt;20, DBP down &gt;10, or HR up ≥30 on standing): there isn't enough volume to refill the heart when gravity pools blood in the legs → <b>pre-renal</b> from volume loss.</li>
<li><b>JVD, rales, edema/anasarca</b>: too much fluid. Either the kidney can't get rid of it (oliguric AKI) or the patient has low effective volume despite being overloaded (heart failure).</li>
<li><b>Weight</b>: fluid is heavy (1 L ≈ 1 kg), so rapid weight gain is fluid, not fat.</li></ul>`,
      14: `<p>These exam findings hunt for <b>post-renal</b> obstruction at the bladder outlet:</p>
<ul><li><b>Palpable bladder</b>: urine is trapped. A patient can still void small amounts (overflow), so "he's peeing" doesn't rule it out. Agitation in an elderly patient can be the only sign of a painful full bladder.</li>
<li><b>Prostate exam</b>: BPH is the classic cause in older men.</li>
<li><b>Post-void residual</b>: after a void the bladder should be almost empty; more than about 200-250 mL left means retention.</li></ul>
<p>Why chase it? Obstruction is the most <b>reversible</b> cause: a Foley can fix the AKI in hours.</p>`,
      15: `<p>Why are AKI symptoms mostly <b>consequences</b> of failing jobs rather than of the kidney itself?</p>
<ul><li>Low or no urine: less filtration, or a blockage (anuria points to obstruction).</li>
<li>Flank pain: stretching of the renal capsule (obstruction, infection, swelling). Unilateral because the cause usually is.</li>
<li>Discolored urine: blood, myoglobin, or very concentrated urine.</li>
<li>Edema, dyspnea, hypertension: salt and water the kidney can't excrete stay in the body.</li></ul>`,
      16: `<p>Why do these findings demand <b>urgent</b> action?</p>
<ul><li><b>Fever + arthralgias + lung lesions</b> with AKI: one process attacking small vessels in several organs, like a <b>vasculitis</b> (kidney and lung together = pulmonary-renal syndrome). Glomeruli can be destroyed within days, so it needs a quick biopsy and immunosuppression.</li>
<li><b>Recent aortic catheterization</b> (cardiac cath, angiography, aortic surgery) + <b>livedo reticularis</b>: the catheter scrapes cholesterol plaque off the aorta, and the crystals shower downstream into small arteries of the kidney and skin (the lacy purple mottling). These are <b>cholesterol emboli</b>, and they damage the kidney over days to weeks.</li></ul>`,
      17: `<p>Why is CKD silent until about stage <b>IIIb</b>? Remaining nephrons hyperfilter and keep wastes and electrolytes near normal until a lot of mass is lost (Part I, slide 54).</p>
<p>Why these symptoms once it's advanced?</p>
<ul><li><b>Fatigue, weakness</b>: anemia, because the kidney no longer makes enough EPO.</li>
<li><b>Anorexia, nausea</b>: uremic toxins irritate the gut and brain.</li>
<li><b>Declining cognition</b>: uremic toxins affect the brain (uremic encephalopathy in its severe form).</li></ul>`,
      18: `<p>Why do these labs move together in renal failure? Each is something the kidney normally removes or makes:</p>
<ul><li><b>Creatinine and BUN ↑</b>: less filtration.</li>
<li><b>Potassium ↑</b>: about 90% of potassium leaves through the kidney; falling GFR and less distal flow mean less K secretion. Treat at about 5.5 or higher because high K destabilizes the heart's electrical activity.</li>
<li><b>Phosphorus ↑</b>: filtered and excreted by the kidney.</li>
<li><b>Bicarbonate ↓ (metabolic acidosis)</b>: the kidney can't excrete the day's acid or make new bicarbonate.</li></ul>`,
      19: `<p>Why does BUN rise <b>more</b> than creatinine in pre-renal AKI?</p>
<ol class="wy-chain"><li>Lower GFR → less of both is filtered (both rise equally from this).</li><li>Low perfusion turns on ADH and RAAS, so the tubules pull back water hard, and urine flows slowly.</li><li><b>Urea is reabsorbed along with water</b>, so extra urea returns to the blood.</li><li>Creatinine isn't reabsorbed, so it only gets the first effect.</li></ol>
<p>Two mechanisms raise BUN, one raises creatinine → the ratio climbs above 20:1.</p>`,
      20: `<p>Why does the ratio stay about <b>15:1</b> in intrinsic AKI (ATN)?</p>
<p>The damaged tubule cells can't reabsorb urea (or sodium, or water) properly, so the extra urea reabsorption of pre-renal is gone. Both BUN and creatinine rise only because filtration fell, so they rise <b>together</b> and the ratio stays near normal even though both numbers are high.</p>
<div class="wy-hook">High ratio = healthy tubules working hard (pre-renal). Normal ratio with high numbers = tubules broken (ATN). Remember other causes of a high BUN alone: GI bleed, steroids, high protein intake.</div>`,
      21: `<p>Why each dipstick finding means what it does:</p>
<ul><li><b>Specific gravity</b>: how hard the tubules concentrated urine. High in pre-renal (healthy tubules, ADH on); fixed near plasma (~1.010) in ATN because damaged tubules can't concentrate (standard teaching).</li>
<li><b>Glucose</b>: blood glucose above the renal threshold (Part I) or, in pregnancy, a lower threshold.</li>
<li><b>Ketones</b>: the body is burning fat (fasting, DKA).</li>
<li><b>Nitrites</b>: some bacteria convert urine nitrate to nitrite.</li>
<li><b>Leukocyte esterase</b>: enzyme from white cells → inflammation/infection.</li>
<li><b>Protein</b>: the filter is leaking. The most significant marker of kidney damage in CKD and AKI.</li>
<li><b>Crystals</b>: material that can precipitate and clog tubules (uric acid, oxalate, drugs).</li></ul>`,
      22: `<p>The microscope shows <b>what is coming out of the kidney</b>, and where it came from:</p>
<ul><li><b>WBCs</b>: inflammation (infection, interstitial nephritis), or contamination if not a clean catch.</li>
<li><b>RBCs</b>: bleeding anywhere from glomerulus to urethra.</li>
<li><b>Casts</b> are the most informative, because a cast is a mold of the tubule: anything trapped in it must have come <b>from inside the kidney</b>. RBC casts → glomerulus; WBC casts → interstitium/pyelonephritis; muddy brown granular casts → dead tubule cells (ATN).</li>
<li><b>Epithelial cells</b>: many squamous cells mean contamination.</li></ul>`,
      23: `<p>Why does <b>anuria</b> point to obstruction? Even badly injured kidneys usually make some urine; making <b>none</b> means it can't get out (or total vascular occlusion). <b>Oliguria</b> is under about 400 mL/day, roughly the least urine that can carry out a day's solute waste.</p>
<p>Why do the casts differ?</p>
<ul><li><b>Pre-renal</b>: tubules are alive, so only a few <b>hyaline</b> casts (Tamm-Horsfall protein molding in slow, concentrated urine) and fine granular casts.</li>
<li><b>ATN</b>: dying tubule cells slough off, clump with protein and form <b>muddy brown granular casts</b> and free renal tubular epithelial cells. You are literally seeing the tubule lining in the urine.</li></ul>`,
      24: `<p>Every index asks one question: <b>are the tubules healthy enough to hold on to sodium and water?</b></p>
<table><tr><th></th><th>Pre-renal (healthy tubules in save mode)</th><th>ATN (broken tubules)</th></tr>
<tr><td>Urine Na</td><td>&lt;20: aldosterone grabs it</td><td>&gt;40: can't reabsorb</td></tr>
<tr><td>Urine osm</td><td>&gt;500: ADH + intact concentrating</td><td>&lt;350: can't concentrate</td></tr>
<tr><td>Urine creatinine</td><td>High: water pulled back concentrates it</td><td>Low</td></tr>
<tr><td>FeNa</td><td>&lt;1%</td><td>&gt;2%</td></tr></table>
<p>Why <b>FeNa</b> instead of urine Na alone? Urine Na depends on how much water is in the urine. FeNa = (UNa × PCr)/(PNa × UCr) × 100 asks "what <b>percent</b> of the sodium filtered ended up in the urine?", which cancels out concentration.</p>
<div class="wy-exam">Diuretics make the kidney dump sodium, so FeNa is falsely high in a pre-renal patient on a diuretic (standard teaching: FeUrea is used instead).</div>`,
      25: `<p>Why image in AKI? Two questions imaging answers that labs can't:</p>
<ul><li><b>Is it blocked?</b> Obstruction shows as hydronephrosis, and it's the most fixable cause.</li>
<li><b>Is it old?</b> Without a baseline creatinine, <b>small, shrunken kidneys</b> tell you this is chronic (scarred), not acute.</li></ul>
<p>Why <b>ultrasound</b> first when obstruction isn't strongly suspected? It sees hydronephrosis and kidney size with no radiation and no contrast (contrast is itself a nephrotoxin), at the bedside.</p>`,
      26: `<p>Why <b>non-contrast</b> CT when you suspect obstruction? CT shows not just that the kidney is dilated but <b>where and why</b> (stone, mass, prostate), and stones are bright on CT without dye. Avoiding contrast protects an already injured kidney.</p>
<p>Why are ESRD kidneys <b>small</b>? Years of nephron loss replace tissue with scar, which shrinks. (Exceptions where CKD kidneys stay large: diabetes, PKD, amyloid, HIV; standard teaching.)</p>`,
      27: `<table><tr><th>Ultrasound</th><th>CT abdomen/pelvis (non-contrast)</th></tr>
<tr><td>No radiation, no contrast, bedside, cheap</td><td>Radiation</td></tr>
<tr><td>Shows hydronephrosis and kidney size</td><td>Shows the <b>cause and level</b> of obstruction and the rest of the abdomen</td></tr>
<tr><td>Can miss a small stone or the cause</td><td>Better when pain suggests a stone or another abdominal process</td></tr></table>
<p>Choose by the question: "is there obstruction / is this chronic?" → ultrasound. "What and where is the obstruction?" → CT.</p>`,
      28: `<p><b>Hydronephrosis</b> is a swollen renal pelvis and calyces from urine that can't drain. A dilated <b>ureter</b> (hydroureter) as well tells you the block is <b>below</b> the ureter's dilated part, lower down (lower ureter, bladder or outlet). If only the pelvis were dilated with a normal ureter, the block would be at the ureteropelvic junction.</p>
<p>So following the dilation down the tract until it stops is how you find the level of obstruction.</p>`,
      29: `<p>Why is biopsy only for a <b>few</b> AKI patients? Most AKI is pre-renal, ATN or obstruction, all diagnosed by history, labs, urine and imaging. A biopsy has bleeding risk and only helps when the answer would <b>change treatment</b>:</p>
<ul><li>Suspected <b>vasculitis or glomerulonephritis</b>, TTP, HUS: these need specific treatment (immunosuppression, plasma exchange) and cause irreversible damage fast.</li>
<li>Pre-renal and ATN unlikely and no improvement with supportive care: something else is going on.</li>
<li>Oliguria over 4 weeks: ATN usually recovers in 1-2 weeks, so this is not behaving like ATN.</li></ul>`,
      30: `<p>Why is <b>hyperkalemia</b> the electrolyte most likely to kill?</p>
<ol class="wy-chain"><li>The resting membrane potential of heart cells depends on the K gradient across the cell membrane.</li><li>High serum K makes the resting potential less negative, which first excites and then <b>inactivates</b> sodium channels.</li><li>Conduction slows: peaked T waves, wide QRS, sine wave, then ventricular fibrillation or asystole.</li></ol>
<p>Why does BUN climb about 10-20 mg/dL/day? Urea is made every day from protein breakdown and the failed kidney isn't clearing it. Above about 80, uremic toxins (BUN is the marker, not the only toxin) cause anorexia, nausea and malaise.</p>`,
      31: `<p>Why does bicarbonate fall to the high teens? Each day's fixed acid uses up bicarbonate, and the failing kidney can't excrete the acid (as NH4+) or make new bicarbonate. Above about 15 it is well tolerated; below that, acidemia depresses the heart and blood vessels' response to catecholamines and worsens hyperkalemia (K shifts out of cells; standard teaching).</p>
<p>Why does phosphorus rise? It's excreted by the kidney. High phosphate binds calcium (lowering serum calcium, raising PTH) and can deposit calcium-phosphate in tissues, so it's treated above about 5.5.</p>`,
      32: `<p>The three <b>deadly</b> ones are deadly because they hit the heart and lungs fast:</p>
<ul><li><b>Volume overload</b> → pulmonary edema → can't oxygenate.</li><li><b>Metabolic acidosis</b> → cardiac depression, arrhythmias.</li><li><b>Hyperkalemia</b> → arrhythmia, arrest.</li></ul>
<p>The others are <b>uremic toxins</b> acting on many tissues: platelets don't stick (coagulopathy, bleeding), the pericardium inflames (pericarditis), the brain is poisoned (encephalopathy, seizures, coma), the skin itches, the gut is irritated (nausea, vomiting), and drugs that the kidney should clear build up (toxicity).</p>`,
      33: `<p>The rule behind every urgent dialysis indication: <b>dialysis is for what medicine can't fix</b>. You try drugs first because they work fast and dialysis has risks.</p>
<table><tr><th>Problem</th><th>Try first</th><th>Dialyze if</th></tr>
<tr><td>Volume overload</td><td>Loop diuretic (drip)</td><td>No response</td></tr>
<tr><td>Hyperkalemia</td><td>Calcium, insulin/glucose, albuterol, binders</td><td>Keeps coming back / refractory</td></tr>
<tr><td>Metabolic acidosis</td><td>Bicarbonate infusion</td><td>Refractory (or bicarbonate would overload volume)</td></tr>
<tr><td>Uremia</td><td>No drug removes urea</td><td>Pericarditis, encephalopathy, seizures, bleeding, intractable N/V</td></tr></table>
<div class="wy-hook">AEIOU (standard teaching): Acidosis, Electrolytes (K), Intoxications, Overload, Uremia, each when refractory to medical management.</div>`,
      34: `<p>One framework for every cause list in this deck: ask <b>where</b> the problem is.</p>
<ul><li><b>Pre-renal</b>: anything that lowers the pressure or flow reaching the glomerulus.</li>
<li><b>Intrinsic</b>: tubules (ATN), interstitium (AIN), glomeruli (GN), small vessels (vasculitis, emboli).</li>
<li><b>Post-renal</b>: anything that blocks urine from leaving both kidneys.</li></ul>
<p>If you can place a cause in that picture you don't need to memorize the list.</p>`,
      35: `<p>Aleesha's story is a chain of pre-renal hits:</p>
<ol class="wy-chain"><li>Vomiting and diarrhea for 5 days, nothing kept down → <b>true volume loss</b>.</li><li>She has HFrEF, so her heart can't raise output to compensate, and she is likely on diuretics/ACEi (standard teaching for HFrEF) that worsen it.</li><li>Low BP, dry mucous membranes, dark concentrated urine (ADH on).</li><li>BUN 65 and Cr 1.7: ratio about <b>38:1</b> → healthy tubules reabsorbing urea hard → pre-renal.</li></ol>`,
      36: `<p>Why is pre-renal treatment mostly "give the kidney its perfusion back"? The tubules are healthy, so once blood flow returns, filtration and creatinine recover quickly. Fluids for true volume loss; pressors if the patient is vasodilated (sepsis).</p>
<p>Why also review meds? A patient whose GFR has dropped will <b>accumulate</b> renally cleared drugs, and ACEi/ARBs, NSAIDs and diuretics can keep the kidney in pre-renal physiology. And if perfusion isn't restored soon enough, pre-renal becomes ischemic ATN.</p>`,
      37: `<p>Sort every pre-renal cause by <b>how</b> the glomerulus loses perfusion:</p>
<ul><li><b>Less volume</b>: hemorrhage, vomiting, diarrhea, burns, over-diuresis, poor intake.</li>
<li><b>Volume in the wrong place</b> (arteries feel empty): heart failure (low output), cirrhosis and sepsis (vasodilation), nephrotic syndrome (low albumin lets fluid leak out of vessels).</li>
<li><b>Renal arterioles changed</b>: NSAIDs narrow the afferent, ACEi/ARBs relax the efferent, renal artery stenosis narrows the inflow.</li></ul>`,
      38: `<p>Ray's history is a list of reasons for <b>obstruction</b>: bladder cancer invading muscle (can block both ureteral openings), prior pelvic radiation (scarring), prostate history. His symptoms fit: flank pain (stretched renal capsule) and lethargy/sleepiness (uremia building up as both kidneys back up).</p>`,
      39: `<p>The right kidney's collecting system and ureter are dilated compared with the left: urine is backing up. Following the dilated ureter down shows the block is low, near the bladder (where Ray's tumor is). For creatinine to rise this much, the left side must also be impaired (or he relies on one kidney), since one normal kidney would compensate.</p>`,
      40: `<p>Sort post-renal causes by <b>level</b>:</p>
<ul><li><b>Bladder outlet / urethra</b> (blocks both kidneys at once): BPH, prostate cancer, urethral stricture, a <b>kinked or clogged Foley</b>, neurogenic bladder, anticholinergic drugs (relax the detrusor so the bladder can't squeeze).</li>
<li><b>Ureters</b>: must be <b>both</b> (or one ureter of a solitary kidney): stones, pelvic tumors (bladder, cervix, colon), retroperitoneal fibrosis, external compression.</li></ul>
<div class="wy-exam">A hospitalized patient with sudden anuria and a Foley: flush or replace the catheter first.</div>`,
      41: `<p>Why relieve the obstruction <b>ASAP</b>? Back-pressure and reduced flow injure the tubules over time; the sooner the pressure is off, the more function returns. Choose the drainage by the level: below the bladder → Foley; ureter → stent from below or nephrostomy from the back.</p>
<p>Why "good supportive care" afterward? Released kidneys often have a <b>post-obstructive diuresis</b>: the backed-up urea and salt now pour out, and the recovering tubules can't concentrate urine well, so the patient can lose large amounts of water, sodium and potassium (standard teaching).</p>`,
      42: `<ul><li><b>Foley</b>: drains the bladder; fixes obstruction at the outlet (prostate, urethra).</li>
<li><b>Ureteral stent</b>: a tube from kidney to bladder placed from below (cystoscopy) that keeps a ureter open past a stone or tumor.</li>
<li><b>Percutaneous nephrostomy</b>: a tube placed through the back into the renal pelvis; drains the kidney directly when the ureter can't be passed from below (like Ray's tumor at the bladder).</li></ul>`,
      43: `<p>Why "necrosis" is a misnomer: most tubule cells aren't dead; they're <b>dysfunctional</b> (injured, detached, swollen). That's why ATN usually recovers: cells regenerate.</p>
<p>Why does GFR fall so much when the injury is in the <b>tubule</b>, not the glomerulus? Three reasons, covered on the next slides: tubules get clogged by debris (back-pressure on filtration), filtrate leaks back through the damaged lining, and the injured kidney's vessels constrict (tubuloglomerular feedback senses all the salt reaching the macula densa).</p>`,
      44: `<p>Why are the <b>straight proximal tubule</b> and <b>thick ascending limb</b> hit first? They sit in the outer medulla, which runs on the lowest oxygen in the kidney while doing the most pumping. Little oxygen + high demand = first to fail.</p>
<ol class="wy-chain"><li>Not enough ATP → the Na/K-ATPase fails.</li><li>Sodium and calcium build up inside cells → cells swell and enzymes activate.</li><li>Tight junctions open → the lining leaks, and filtrate <b>leaks back</b> into blood (so effective GFR drops).</li></ol>`,
      45: `<ol class="wy-chain"><li>Damaged cells (live and dead) detach and slough into the lumen.</li><li>They clump with protein into <b>muddy brown granular casts</b> that plug the tubule → back-pressure → filtration falls.</li><li>Injured endothelium makes less nitric oxide and prostacyclin → vasoconstriction → even less blood flow.</li><li>When blood flow returns, oxygen generates free radicals that injure more cells (<b>reperfusion injury</b>).</li></ol>
<p>So ATN keeps itself going after the original insult is over, which is why the next phase can last a couple of weeks.</p>`,
      46: `<p>Why does the <b>maintenance phase</b> last 1-2 weeks? GFR stays low while the tubules repair; this is when uremia, high K and overload happen and dialysis may be needed.</p>
<p>Why is the <b>recovery phase</b> a heavy diuresis?</p>
<ol class="wy-chain"><li>Filtration comes back before the new tubule cells are fully mature.</li><li>Immature cells can't reabsorb salt and water well or concentrate urine.</li><li>The built-up urea acts as an osmotic diuretic too.</li><li>Large urine volumes → salt and water loss, sometimes hypovolemia (and low K), worse if diuretics given earlier are still around.</li></ol>`,
      47: `<p>Why is ischemic ATN "pre-renal that went too far"? Both start with low perfusion. In pre-renal, the tissue is still fed and the cells are fine. If the drop is severe or long enough that the <b>5% that feeds the kidney</b> is also cut, the tubule cells run out of ATP and are injured: ATN.</p>
<p>Why are surgery and anesthesia classic settings? Anesthetics and opioids dilate vessels and drop BP, there is blood loss and fasting, and in cardiac/vascular surgery the aorta may be clamped. The kidney spends long periods underperfused.</p>`,
      48: `<p>Why is <b>prevention</b> the treatment? There's no drug that reverses ATN, so the goal is to stop it from starting:</p>
<ul><li><b>Know the settings</b>: major cardiac/vascular surgery, shock, sepsis, hypotension, volume depletion.</li>
<li><b>Know the susceptible kidney</b>: older age, CKD, diabetes, heart failure, liver disease, volume depletion, other nephrotoxins. These patients have less reserve and depend on prostaglandins and angiotensin II for perfusion.</li>
<li><b>Act</b>: keep them hydrated and perfused, correct electrolytes, and stop or avoid nephrotoxins.</li></ul>`,
      49: `<p>Two different ways a drug can injure the tubule:</p>
<ul><li><b>Direct toxicity</b> (dose-related): the drug is concentrated in tubule cells and poisons them (aminoglycosides, contrast, cisplatin). Anyone can get it with enough exposure.</li>
<li><b>AIN</b> (allergic, not dose-related): the drug triggers an immune reaction in the interstitium around the tubules. It can happen at any dose in a susceptible person, and is treated by stopping the drug (steroids sometimes; standard teaching).</li></ul>`,
      50: `<p>Why do aminoglycosides cause ATN even at <b>therapeutic</b> levels? Proximal tubule cells actively take them up from the filtrate and <b>concentrate</b> them inside (far above blood levels), where they disrupt the cell's lysosomes and mitochondria (standard teaching). So a normal blood level can still mean a toxic cell level, which is why keeping levels therapeutic lowers but doesn't eliminate the risk.</p>
<p>The drugs: gentamicin, tobramycin, amikacin, streptomycin, neomycin.</p>`,
      51: `<p>Why <b>5-10 days</b> after starting? Toxicity is cumulative: the drug builds up in the tubule cells day by day until they're injured.</p>
<p>Why <b>non-oliguric</b>? The damaged proximal tubule can't reabsorb salt and water, so urine keeps flowing even as GFR falls. The kidney is losing its ability to concentrate, not to make urine.</p>
<p>Why older and CKD patients? Less reserve, slower clearance of the drug (higher, longer exposure). Treatment: stop the drug, hydrate gently, follow creatinine.</p>`,
      52: `<p>Why don't healthy people need prostaglandins for renal flow? With normal volume and BP, sympathetic tone and angiotensin II are low, so nothing is squeezing the arterioles.</p>
<p>Why do some patients <b>depend</b> on them? When the body is squeezing the kidney (low volume, low effective volume), prostaglandins are made locally to dilate the afferent arteriole and keep the glomerulus perfused. Block them with an NSAID or COX-2 inhibitor and the squeeze goes unopposed: ischemic injury.</p>`,
      53: `<p>Every group on this list has the same thing in common: <b>angiotensin II and sympathetic tone are high</b>, so prostaglandins are the only thing holding the afferent open:</p>
<ul><li><b>CKD stage III+</b>: fewer nephrons, each depends on maximum perfusion.</li>
<li><b>Volume depletion</b>: aggressive diuresis, vomiting/diarrhea, severe hypercalcemia (which causes a diuresis).</li>
<li><b>Low effective circulating volume</b>: HFrEF, nephrotic syndrome, end-stage liver disease.</li></ul>`,
      54: `<p>Why does NSAID ischemia recover in days? Stop the drug and prostaglandins come back, the afferent reopens, and since the injury was ischemic (not structural destruction), cells recover over 1-3 weeks.</p>
<p>The rare <b>AIN</b> reaction (ibuprofen, naproxen, fenoprofen) is different: an immune response in the interstitium. NSAID AIN is unusual because it can come with <b>nephrotic-range proteinuria</b>: the same immune process injures the podocytes (standard teaching: minimal change-like lesion).</p>`,
      55: `<p>Why do drugs cause <b>AIN</b>? The drug (or a drug-protein complex) acts as an antigen, and T cells and eosinophils flood the interstitium around the tubules. Inflammation and edema squeeze and injure the tubules and GFR falls.</p>
<p>That explains the classic picture (standard teaching): <b>fever, rash, eosinophilia</b>, white cells and WBC casts in the urine, appearing days to weeks after a new drug. The fix is to <b>stop the drug</b>.</p>
<p>Common culprits: antibiotics (rifampin, penicillins, cephalosporins, sulfa, fluoroquinolones), NSAIDs, allopurinol, phenytoin (Dilantin), diuretics, PPIs.</p>`,
      56: `<p>Why <b>24-96 hours</b> after contrast? Iodinated contrast constricts the renal medullary vessels and is directly toxic to tubule cells as it's concentrated (standard teaching; the slide says the exact mechanism is unknown). Creatinine then rises over the next days and usually recovers in 7-10 days.</p>
<p>Why is there <b>no treatment</b>? Once the injury happens, the cells have to regenerate on their own, so everything is about prevention.</p>`,
      57: `<p>Why these risk factors? Each lowers the kidney's ability to handle the contrast insult:</p>
<ul><li><b>CKD III+</b>: fewer nephrons, each gets more contrast, and contrast is cleared more slowly.</li>
<li><b>Diabetes</b>: diseased small vessels, a medulla already near its oxygen limit.</li>
<li><b>Age over 65</b>: less renal reserve.</li>
<li><b>Volume depletion / low ECV</b>: slow tubular flow concentrates contrast and the medulla is already ischemic.</li>
<li><b>Large or repeated doses</b>: more toxin.</li></ul>`,
      58: `<p>Each prevention step targets a reason contrast harms the kidney:</p>
<ul><li><b>Less contrast</b>: less toxin.</li>
<li><b>IV fluids before and after</b>: expands volume, increases tubular flow so contrast is diluted and washed through faster. Caution in heart failure because they can't handle the volume.</li>
<li><b>Hold other nephrotoxins</b> 24-48 hours on each side: don't stack insults (NSAIDs, aminoglycosides, diuretics).</li>
<li><b>N-acetylcysteine</b>: antioxidant, theoretically against free-radical injury, but evidence is inconsistent.</li></ul>`,
      59: `<ul><li><b>Cyclosporine</b> (a calcineurin inhibitor) constricts the afferent arteriole, so its toxicity is <b>dose-dependent</b> and reverses when the dose is lowered (standard teaching for the mechanism). In a transplant patient a rising creatinine can be either drug toxicity (lower the dose) or rejection (raise immunosuppression): opposite treatments, so a biopsy may be needed.</li>
<li><b>Cisplatin, organic solvents, heavy metals</b> (mercury, cadmium, arsenic): directly toxic to tubule cells.</li></ul>`,
      60: `<p>Why does <b>myoglobin</b> injure the kidney?</p>
<ol class="wy-chain"><li>Muscle breaks down (rhabdomyolysis) and releases myoglobin, a small protein that filters freely.</li><li>In the tubule it is concentrated, especially in acidic, slow-flowing urine.</li><li>It forms casts that plug the tubules, and its heme iron generates free radicals that injure tubule cells; it also constricts renal vessels.</li><li>ATN.</li></ol>
<p>Why <b>dark brown urine without RBCs</b>? The pigment is myoglobin, not blood cells.</p>`,
      61: `<p>Every cause is a way muscle cells get destroyed: <b>crushed</b> (trauma, crush injury), <b>starved of blood</b> (lying on the floor for hours, compartment syndrome), <b>overworked</b> (extreme exercise, seizures), <b>overheated</b> (heat stroke, burns) or <b>poisoned</b> (statins, cocaine, alcohol).</p>
<div class="wy-exam">The classic stem: elderly patient "found down" after a fall, dark urine, high CK.</div>`,
      62: `<p>Why does each lab change?</p>
<ul><li><b>CK sky-high</b>: CK is an enzyme inside muscle; broken cells spill it.</li>
<li><b>Dipstick "positive for blood" with no RBCs</b>: the dipstick detects <b>heme</b>, and myoglobin has heme. The microscope shows no red cells. That mismatch is the clue.</li>
<li><b>High K, phosphate, uric acid</b>: muscle cells are full of potassium and phosphate, and their nucleic acids become uric acid.</li></ul>`,
      63: `<p>Why <b>lots of IV fluid</b>? High urine flow dilutes myoglobin and washes it through before it can form casts, and it restores volume (lots of fluid is trapped in injured muscle).</p>
<p>Why sometimes <b>bicarbonate</b>? Myoglobin and uric acid precipitate more in <b>acidic</b> urine; alkalinizing keeps them dissolved. The slide also notes the induced alkalosis protects against high potassium because alkalosis shifts K into cells.</p>
<p>Follow urine output, CK and creatinine to see if it's working.</p>`,
      64: `<p>Why does <b>hemoglobin</b> become a nephrotoxin only in massive hemolysis?</p>
<p>Free hemoglobin in plasma is normally grabbed by <b>haptoglobin</b>, which keeps it out of the urine. A transfusion reaction or severe hemolysis releases more hemoglobin than haptoglobin can bind. The free hemoglobin then filters, and like myoglobin, its heme injures tubule cells and forms casts. Same treatment logic: fix the cause, push fluids.</p>`,
      65: `<p>Why do <b>lymphoma and ALL after chemo</b> cause uric acid AKI?</p>
<ol class="wy-chain"><li>Fast-growing tumors die all at once with chemo.</li><li>Their DNA/RNA is broken down to purines → uric acid.</li><li>Uric acid is filtered and concentrated in the acidic collecting duct, where it's least soluble.</li><li>It crystallizes (needle-shaped crystals) and plugs the tubules → AKI.</li></ol>
<p>High phosphate and potassium from the same dying cells add calcium-phosphate crystals and make things worse.</p>`,
      66: `<p><b>Tumor lysis syndrome</b> is what happens when a cell's contents are suddenly dumped into blood:</p>
<ul><li>High <b>K</b> (cells are full of it) → arrhythmias.</li><li>High <b>phosphate</b> → binds calcium → <b>low calcium</b> (seizures, arrhythmias) and calcium-phosphate crystals in the kidney.</li><li>High <b>uric acid</b> → crystals in the tubules.</li></ul>
<p>Prevention follows: lots of fluid for high urine flow (wash crystals through), <b>allopurinol</b> to stop new uric acid being made (xanthine oxidase inhibitor), or <b>rasburicase</b> to break down uric acid already there.</p>`,
      67: `<p>Why do myeloma <b>light chains</b> damage the kidney?</p>
<ol class="wy-chain"><li>A malignant plasma cell clone makes huge amounts of one antibody's light chains.</li><li>Light chains are small enough to <b>filter</b>.</li><li>Too many to be reabsorbed, they bind Tamm-Horsfall protein in the distal tubule and form casts that <b>plug</b> the tubules (myeloma cast nephropathy), and they're toxic to proximal cells.</li><li>GFR falls.</li></ol>
<p>The CRAB features follow from plasma cells in bone and their proteins: high <b>C</b>alcium (bone breakdown), <b>R</b>enal failure, <b>A</b>nemia (marrow crowded out), <b>B</b>one lesions.</p>`,
      68: `<p>Why doesn't a UA find light chains? The dipstick protein pad reacts mainly with <b>albumin</b>, not light chains, so a myeloma patient can have a negative dipstick and still be spilling lots of protein.</p>
<p>So you look directly for the abnormal protein: <b>SPEP/UPEP with immunofixation</b> (shows a single tall "M spike" from the one clone and identifies it) and <b>serum free light chains</b> (measures the kappa/lambda chains and their ratio). AKI treatment is hydration plus treating the myeloma (which stops the production).</p>`,
      69: `<table><tr><th>Group</th><th>Causes</th><th>How they hurt</th></tr>
<tr><td>Exogenous</td><td>Aminoglycosides, NSAIDs, iodinated contrast, cyclosporine</td><td>Concentrated in or constricting the tubule's supply</td></tr>
<tr><td>Endogenous</td><td>Myoglobin, hemoglobin, uric acid, light chains</td><td>Filtered, then crystallize or form casts and poison cells</td></tr>
<tr><td>AIN</td><td>NSAIDs, allopurinol, phenytoin, PPIs, antibiotics</td><td>Allergic inflammation of the interstitium</td></tr></table>`,
      70: `<p>Why is general ATN care <b>supportive</b>? No drug repairs tubule cells; they regenerate in 1-2 weeks. The job is to keep the patient alive and avoid new injury until then:</p>
<ul><li><b>Gentle hydration, no nephrotoxins</b>: don't add a second hit.</li>
<li><b>Nutrition</b>: ATN is catabolic (the sick body breaks down muscle), which also raises K, BUN and acid.</li>
<li><b>Avoid overload and hyperkalemia</b>: the kidney can't excrete fluid or potassium, so restrict intake; loop diuretics can convert oliguria to some urine flow (easier fluid management, though they don't speed recovery; standard teaching).</li>
<li><b>Temporary dialysis</b> if it gets severe.</li></ul>`,
      71: `<p>Same logic as slide 33: dialyze for problems <b>medicine can't fix</b>. In ATN, dialysis is a bridge: it buys time while the tubules regenerate. Keeping BUN under about 80 prevents uremic encephalopathy, seizures and pericarditis from appearing in the first place.</p>`,
      72: `<ul><li><b>Anemia</b> develops (blood draws, less EPO, critical illness). Transfuse only if symptomatic, because an oliguric patient <b>can't excrete the extra volume</b> → heart failure / pulmonary edema.</li>
<li><b>Drug dosing</b>: renally cleared drugs accumulate, so doses must follow the current GFR.</li>
<li><b>Infection is the top killer</b>: uremia weakens immune function, and these patients have Foleys, IV lines and dialysis catheters. So remove lines early, practice hand hygiene and sterile technique, and avoid unnecessary procedures.</li></ul>`,
      73: `<p>Why does the <b>underlying disease</b> decide prognosis more than the ATN? ATN happens to very sick people (septic shock, major surgery); they die of the disease, not of the kidney. Mortality can reach 50%.</p>
<p>Why a lifelong mild loss? Some nephrons don't recover, so GFR settles a little lower, and the medulla's concentrating ability (built by the injured thick ascending limbs) often doesn't fully return.</p>`,
      74: `<p>Why discharge before GFR is back to baseline? Recovery continues for weeks; the patient doesn't need to be in the hospital while it does, as long as it's trending the right way.</p>
<p>Why a chemistry panel 3-5 days later? To confirm the trend continues (creatinine still falling, potassium safe) and to catch a relapse early, especially if meds were restarted. The hospital orders it; the PCP follows the result.</p>`,
      75: `<p>Why does this case matter? A discharge plan only works if the patient can <b>use</b> it. Marisol's diabetic retinopathy means standard print fails, so the teaching has to change: large print or an accessible digital file her phone can read aloud, teach-back verbally, a caregiver involved if she wants, and clear, simple key points (her follow-up lab date, which meds to hold or restart, warning signs to call about: low urine, vomiting again, swelling). The barrier is the format, not her understanding.</p>`
    },
    ask: [
      A(5, "Explain why KDIGO counts such a small creatinine rise (0.3 mg/dL) as AKI, and why urine output is part of the definition.", `<p>Creatinine and GFR are inversely related, so a small rise from a normal baseline is already a large percentage drop in GFR; and creatinine lags behind the injury because it accumulates only as fast as muscle makes it. Urine output falls within hours, long before creatinine catches up, so oliguria (under 0.5 mL/kg/hr for 6 hours) catches AKI earlier, though diuretics and catheter problems can confuse it.</p>`),
      A(7, "Explain why pre-renal AKI reverses quickly but can turn into ATN, using the 15% / 5% split of renal blood flow.", `<p>About 15% of cardiac output goes to the kidney to be filtered and about 5% feeds the kidney tissue. In pre-renal AKI the filtered share falls, so clearance falls, but the tissue is still fed and the tubules are healthy; restore perfusion and GFR returns. If the drop is severe or prolonged enough to cut the tissue's own supply, the energy-hungry tubule cells run out of ATP and are injured: ischemic ATN.</p>`),
      A(9, "Explain how an obstruction after the kidney lowers GFR, and why it usually has to involve both kidneys to raise creatinine.", `<p>Blocked urine backs up into the ureter, renal pelvis and tubules, raising pressure in Bowman space, which opposes filtration, so GFR falls; prolonged back-pressure also injures tubules. One normal kidney can compensate for the other, so creatinine only rises if both are blocked (bladder outlet, both ureters) or the patient has a single working kidney.</p>`),
      A(14, "Explain how the physical exam helps you sort AKI into pre-renal versus post-renal.", `<p>Orthostatic BP drop or heart-rate rise, dry mucous membranes and weight loss mean low volume, pointing to pre-renal. JVD, rales and edema mean fluid overload: either the kidney can't excrete fluid or effective volume is low despite overload (heart failure). A palpable bladder, enlarged prostate or a post-void residual over about 200-250 mL means urine is trapped, pointing to post-renal obstruction, which is quickly fixable with a catheter.</p>`),
      A(20, "Explain why the BUN:creatinine ratio rises above 20 in pre-renal AKI but stays near 15 in ATN.", `<p>In both, lower GFR raises BUN and creatinine together. In pre-renal AKI the tubules are healthy and, with ADH and RAAS on, reabsorb water hard; urea is reabsorbed along with the water, so BUN gets a second boost while creatinine (not reabsorbed) doesn't, and the ratio climbs. In ATN the damaged tubules can't reabsorb urea, so only filtration drives both and the ratio stays near 15.</p>`),
      A(24, "Explain why urine sodium, urine osmolality and FeNa differ between pre-renal AKI and ATN.", `<p>In pre-renal AKI the tubules are healthy and in save mode: aldosterone grabs sodium (urine Na under 20, FeNa under 1%) and ADH plus an intact medulla concentrate the urine (osm over 500). In ATN the tubule cells are damaged, so they can't reabsorb sodium (urine Na over 40, FeNa over 2%) or concentrate urine (osm under 350). FeNa is used because it measures the percent of filtered sodium excreted, which isn't fooled by how concentrated the urine is; diuretics falsely raise it.</p>`),
      A(23, "Explain why muddy brown granular casts mean ATN, and why casts in general tell you the problem is inside the kidney.", `<p>A cast forms inside a tubule, so it's a mold of the tubule and whatever is trapped in it came from within the kidney. In ATN, injured and dead tubule cells slough off and clump with protein into muddy brown granular casts, so you are seeing the tubule lining in the urine. Pre-renal kidneys have living tubules, so they show only a few hyaline or fine granular casts.</p>`),
      A(29, "Explain when imaging and when a renal biopsy are worth doing in AKI, based on what each answers.", `<p>Imaging answers whether urine is blocked (hydronephrosis) and whether the kidneys are chronically scarred (small kidneys when no baseline creatinine exists): ultrasound first when obstruction isn't strongly suspected (no radiation or contrast), non-contrast CT to find the cause and level. A biopsy is only worth its bleeding risk when the answer changes treatment: suspected vasculitis/glomerulonephritis, TTP or HUS, AKI that isn't pre-renal or ATN and doesn't improve, or oliguria lasting over 4 weeks.</p>`),
      A(33, "Explain why hyperkalemia is the most dangerous electrolyte in AKI and the general rule for when AKI needs urgent dialysis.", `<p>The kidney excretes most potassium, so it climbs as GFR falls. High serum K makes heart cells' resting potential less negative, which inactivates sodium channels and slows conduction (peaked T, wide QRS, sine wave) toward VF or asystole. The rule for dialysis: use it for what medicine can't fix: overload unresponsive to diuretics, hyperkalemia unresponsive to drugs, acidosis unresponsive to bicarbonate, and uremic complications (pericarditis, encephalopathy, seizures, bleeding), since no drug removes uremic toxins.</p>`),
      A(37, "Explain the three ways pre-renal AKI happens, and why a patient with edema can still be pre-renal.", `<p>True volume loss (bleeding, vomiting, diarrhea, burns, over-diuresis); low effective circulating volume, where the arteries feel empty even if total body water is high (heart failure from low output, cirrhosis and sepsis from vasodilation, nephrotic syndrome from fluid leaking out of vessels); and changes in the renal arterioles (NSAIDs narrow the afferent, ACEi/ARBs relax the efferent, renal artery stenosis). The kidney responds to the volume its arteries sense, so edema doesn't rule pre-renal out.</p>`),
      A(41, "Explain why post-renal AKI should be relieved quickly and why the patient may lose a lot of urine afterward.", `<p>Back-pressure from trapped urine reduces filtration and injures tubules over time, so the sooner drainage is restored (Foley, stent or nephrostomy depending on the level), the more function recovers. After release, built-up urea and salt pour out and the recovering tubules can't concentrate urine well, so a post-obstructive diuresis can drain large amounts of water, sodium and potassium; that needs monitoring and replacement.</p>`),
      A(46, "Walk through how ischemic ATN injures the tubule and lowers GFR, and explain the three phases of ATN.", `<p>The outer medulla (straight proximal tubule, thick ascending limb) has little oxygen and high demand, so with low flow its cells run out of ATP. The Na/K-ATPase fails, Na and Ca build up, cells swell, tight junctions open (filtrate leaks back) and cells slough into the lumen, forming muddy brown casts that plug tubules; vasodilators fall and reperfusion makes free radicals. Initiation is the injury; maintenance (1-2 weeks) is low GFR with uremic complications; recovery brings a diuresis because filtration returns before the new tubule cells can reabsorb salt and water well.</p>`),
      A(48, "Explain who is most at risk for ATN and why prevention, not treatment, is the focus.", `<p>No drug reverses ATN; injured cells must regenerate, so the goal is to avoid the injury. High-risk settings are major cardiac/vascular surgery, shock, sepsis, hypotension and volume depletion. Susceptible patients (older, CKD, diabetes, heart failure, liver disease, volume depleted, on other nephrotoxins) have little renal reserve and depend on prostaglandins and angiotensin II to keep their glomeruli perfused. So keep them perfused and hydrated, correct electrolytes and avoid nephrotoxins.</p>`),
      A(51, "Explain why aminoglycosides cause ATN even at therapeutic levels, and why it shows up after about a week and is non-oliguric.", `<p>Proximal tubule cells actively take up aminoglycosides from the filtrate and concentrate them far above blood levels, so a normal blood level can still be toxic inside the cell; the injury is cumulative, so it appears 5-10 days in. The damaged proximal tubule can't reabsorb salt and water, so urine keeps flowing even as GFR falls: non-oliguric ATN. Treatment is stopping the drug and gentle hydration.</p>`),
      A(54, "Explain why NSAIDs can cause AKI in two different ways.", `<p>First, ischemia: in patients whose kidneys are being squeezed by angiotensin II and sympathetic tone (CKD, volume depletion, heart failure, nephrotic syndrome, liver failure), prostaglandins keep the afferent arteriole open; NSAIDs remove them, the afferent constricts and GFR falls. This recovers within days to weeks after stopping the drug. Second, rarely, acute interstitial nephritis: an allergic immune reaction in the interstitium, which with NSAIDs can also come with nephrotic-range proteinuria.</p>`),
      A(55, "Explain how acute interstitial nephritis differs from direct toxic ATN and why its classic findings look allergic.", `<p>Direct toxic ATN is dose-related poisoning of tubule cells (aminoglycosides, contrast). AIN is an immune reaction: the drug acts as an antigen, and T cells and eosinophils inflame the interstitium around the tubules, injuring them at any dose in a susceptible person. Because it's allergic, it can bring fever, rash, eosinophilia and white cells or WBC casts in the urine days to weeks after starting the drug, and the fix is stopping the drug.</p>`),
      A(58, "Explain why contrast-induced ATN has the risk factors it does and how each prevention step works.", `<p>Contrast constricts medullary vessels and is toxic to tubules as it's concentrated. CKD (fewer nephrons, slower clearance), diabetes (diseased vessels), age over 65 (less reserve), volume depletion (slow flow concentrates contrast, already ischemic medulla) and large or repeated doses all make the hit worse. Prevention: use less contrast; give IV fluids before and after to raise tubular flow and dilute it (careful in heart failure); hold other nephrotoxins 24-48 hours around it. N-acetylcysteine has inconsistent evidence. Once it happens there is no treatment.</p>`),
      A(63, "Explain how rhabdomyolysis causes AKI, why the dipstick shows blood with no RBCs, and why we give a lot of fluid.", `<p>Destroyed muscle releases myoglobin, which filters freely, concentrates in slow acidic urine, forms casts that plug tubules and injures cells through its heme. The dipstick detects heme, which myoglobin carries, so it reads positive for blood while the microscope shows no red cells. Large-volume IV fluid dilutes myoglobin and washes it through before it forms casts; alkalinizing the urine keeps myoglobin and uric acid more soluble. CK is high, and K, phosphate and uric acid rise from the dying muscle cells.</p>`),
      A(66, "Explain why tumor lysis syndrome causes AKI, low calcium and arrhythmias, and how its prevention works.", `<p>Chemo kills many tumor cells at once, dumping their contents: potassium (arrhythmias), phosphate (binds calcium, causing low calcium with seizures and arrhythmias, and calcium-phosphate crystals in the kidney) and nucleic acids broken down to uric acid, which crystallizes in the acidic tubules and plugs them. Prevention: high fluid intake for high urine flow, allopurinol to stop new uric acid being made, or rasburicase to break down uric acid already present.</p>`),
      A(68, "Explain how myeloma light chains damage the kidney and why a urine dipstick misses them.", `<p>A plasma cell clone makes huge amounts of light chains, which are small enough to filter; too many to reabsorb, they bind Tamm-Horsfall protein and form casts that plug the distal tubules, and they're toxic to proximal cells. The dipstick protein pad mainly detects albumin, so it can be negative; you find light chains with SPEP/UPEP with immunofixation and serum free light chains.</p>`),
      A(72, "Explain the goals of general ATN care, why transfusion can be dangerous, and why infection is the top cause of death.", `<p>Tubule cells regenerate on their own, so care is supportive: gentle hydration, no nephrotoxins, nutrition (ATN is catabolic), fluid and potassium restriction, loop diuretics to manage volume, dialysis as a bridge if needed, and renal dosing of drugs. Transfusion adds volume an oliguric patient can't excrete, risking pulmonary edema, so transfuse only if symptomatic. Uremia weakens immunity and the patients have Foleys, lines and catheters, so infection kills most; remove lines early and use strict hygiene.</p>`)
    ]
  });
})();
