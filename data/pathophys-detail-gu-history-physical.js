// GU H&P visual atlas. Step numbers also drive geometry and the offline stills.
(function (P) {
  const lecture="gu-history-physical";
  // Put the look-alikes side by side after the learner answers the question.
  const comparisons=[
    [
      ["hypospadias",1,"Hypospadias","Ventral opening"],
      ["epispadias",1,"Epispadias","Dorsal opening"]
    ],
    [
      ["syphilis",2,"Primary syphilis","Usually painless, firm ulcer"],
      ["genital-herpes",1,"HSV","Painful grouped blisters"],
      ["genital-warts",2,"HPV warts","Solid, irregular surface"]
    ],
    [
      ["hemorrhoids",2,"Internal hemorrhoid","Often painless bleeding"],
      ["anal-fissure",1,"Fissure","Cutting pain with stool"],
      ["perianal-abscess-and-anal-fistula",1,"Abscess","Constant throbbing pain"]
    ]
  ];
  function comparisonImages(slug) {
    const set=comparisons.find(group=>group.some(row=>row[0]===slug));
    if(!set)return "";
    return '<div class="atlas-compare">'+set.map(([id,i,name,cue])=>
      `<div><img loading="lazy" width="1056" height="600" src="atlas/stills/${id}-${i}.webp" alt="${cue}">
        <b>${name}</b><span>${cue}</span></div>`).join("")+'</div>';
  }
  function lesson(slug, view, stages, care, question, answer) {
    const id=lecture+"|"+slug;
    const control=(cmd,name,symbol)=>'<button type="button" data-action="'+cmd+'" aria-label="'+name+'" title="'+name+'">'+symbol+'</button>';
    const steps=stages.map(([name],i)=>'<button type="button" data-step="'+i+'" aria-pressed="'+(i===0)+'">'+name+'</button>').join("");
    P.detail(id, {stages,slug,html:`
      <section class="pa atlas" data-atlas="${id}">
        <div class="atlas-stage">
          <div class="atlas-window">
            <img src="atlas/stills/${slug}-0.webp" alt="${stages[0][2]}">
          </div>
          <div class="atlas-tools" hidden>
            ${control("out","Zoom out","−")}${control("in","Zoom in","+")}${control("reset","Reset view","↺")}
          </div>
          <div class="atlas-meta"><span>${view}</span><span class="atlas-hint">Rendered view</span></div>
        </div>
        <div class="atlas-time">
          <button type="button" class="atlas-play">▶︎ Play</button>
          <input type="range" min="0" max="${stages.length-1}" step=".01" value="0" aria-label="Explore stages">
          <output>1 / ${stages.length}</output>
        </div>
        <div class="atlas-steps" role="group" aria-label="Choose a view">${steps}</div>
        <div class="atlas-caption" aria-live="polite"><b>${stages[0][1]}</b><span>${stages[0][2]}</span></div>
        <div class="pa-care"><b>Clinical link</b>${care}</div>
        <details><summary><small>Test yourself</small>${question}</summary><div>${answer}</div>${comparisonImages(slug)}</details>
      </section>`});
  }

  const tip=["Typical","The urethra reaches the tip","Follow the blue channel from left to right. The top of the model is dorsal, toward the abdomen. The lower surface is ventral, toward the scrotum."];
  const hypo=["Ventral","Hypospadias opens underneath","The urethral folds did not fully fuse underneath. The opening can lie anywhere from just below the tip to the perineum. Here the stream angles down."];
  const epi=["Dorsal","Epispadias opens on top","The upper urethra is incompletely closed. Look for an exposed groove on the dorsal surface. A more proximal defect may involve the bladder neck."];
  const compare="Sagittal cut · compare anatomy";
  lesson("hypospadias",compare,[tip,hypo,
    ["Curvature","A more proximal example","Some patients also have ventral curvature called chordee. The opening lies farther back in this example. These variants are present at birth."],
    ["Repair","A possible result of reconstruction","When indicated, surgery can straighten the shaft and reconstruct the channel toward the tip. Compare the exit and stream with the ventral example."]],
    "Refer to pediatric urology before circumcision. Foreskin tissue may be useful for repair.",
    "Which two findings can change the direction of the stream?","A ventral opening and downward curvature. The location of the opening distinguishes hypospadias from epispadias.");
  lesson("epispadias",compare,[tip,epi,["Compare hypo",hypo[1],hypo[2]],
    ["Repair","The groove is closed","Reconstruction aims to form a tube and bring the opening to the tip. Closing the urethra alone may leave incontinence when the bladder neck is affected."]],
    "Assess for bladder exstrophy and refer to pediatric urology. The views compare different congenital anatomy and an illustrative repair.",
    "Why ask about continence?","A proximal defect can involve the bladder neck and weaken outlet control.");
  lesson("cryptorchidism","Anterior cut · descent",[
    ["Origin","Both testes start in the abdomen","Follow the gold testis. During fetal development each testis normally travels toward the groin and through an inguinal canal into the scrotum."],
    ["Arrest","One testis stops in the inguinal canal","The other testis completes its descent. Notice the empty half of the scrotum. A retained testis can also be abdominal and difficult to feel."],
    ["Heat","Prolonged warmth can impair germ cells","The color change represents heat exposure. The retained testis stays nearer core temperature than its partner in the cooler scrotum. Fertility risk rises, especially if both are affected."],
    ["Orchiopexy","The testis is brought down and secured","Surgery places a viable testis in the scrotum. Early correction helps preserve fertility potential and makes examination easier. Cancer risk remains elevated."]],
    "Refer by six months corrected age if descent has not occurred, or at detection if found later. Surgery is generally performed by 18 months.",
    "How does a retractile testis behave?","It can be gently brought down and stays temporarily in the scrotum without tension.");
  lesson("syphilis","Skin section · primary syphilis",[
    ["Entry","A break in the barrier","Treponema pallidum enters through mucosa or tiny breaks in skin. The spirals are magnified symbols. Organisms can spread through blood and lymph early."],
    ["Papule","A firm bump forms","Often around three weeks after exposure, local inflammation produces a papule. Timing varies widely."],
    ["Chancre","A classically painless ulcer","The surface breaks down, leaving a clean base with an indurated rim. A single painless chancre is classic, though multiple or painful lesions occur."],
    ["Closure","The sore can heal while infection persists","Over roughly three to six weeks the chancre can disappear without treatment. Look below the surface. Untreated infection can progress to secondary syphilis, including a rash on palms and soles."],
    ["Therapy","Treatment targets the organism","Appropriate penicillin therapy treats the infection. Treat when diagnosed, even if the sore is still present. Follow serologic response because skin appearance cannot prove cure."]],
    "Use syphilis serology. IM benzathine penicillin G is standard for uncomplicated early syphilis. Neurologic, ocular or otic disease needs a different regimen.",
    "A painless sore vanished before the visit. Is testing still useful?","Yes. Spontaneous healing can hide ongoing systemic infection.");
  lesson("genital-herpes","Skin section · HSV",[
    ["Tingling","A sensory warning","In a recurrence, HSV travels from a sensory ganglion along a nerve toward the skin. Burning or tingling can precede visible lesions. Follow the gold nerve."],
    ["Vesicles","Small blisters appear together","HSV damages epithelial cells. Fluid collects beneath fragile roofs. Look for a painful cluster on a red base."],
    ["Ulcers","The roofs break","Several shallow erosions replace the fluid pockets. Urine contacting exposed tissue can sting. Lesions may merge and the classic blisters can be missed."],
    ["Healing","New viral replication slows","Antivirals started early can shorten an outbreak. Skin heals, but latent HSV persists in sensory ganglia beyond this section."],
    ["Return","A later recurrence is possible","Reactivation can bring another cluster to the same region. Asymptomatic shedding is also possible between visible outbreaks."]],
    "Swab a fresh lesion for HSV NAAT. Acyclovir or valacyclovir can treat outbreaks or suppress recurrences.",
    "Why can sores recur despite an effective antiviral?","The medication inhibits active replication. Latent virus remains in sensory neurons.");
  lesson("genital-warts","Skin section · HPV",[
    ["Basal cells","HPV reaches the basal layer","Through microabrasions HPV infects basal keratinocytes. The highlighted cells are below the visible surface."],
    ["Papules","Infected epithelium thickens","Over weeks to months, excess growth can produce small flesh-colored bumps. Many HPV infections never produce visible warts."],
    ["Cluster","Solid, branching surface growth","Papillary projections can cluster into a cauliflower-like mass. Compare the solid irregular surface with the fragile fluid pockets of HSV."],
    ["After removal","Visible warts can clear","This shows healed skin after successful lesion treatment, such as cryotherapy. Infection may persist locally and warts can recur. Some also regress spontaneously."]],
    "Most genital warts are linked to low-risk HPV types 6 and 11. Vaccination prevents new infections and does not treat established warts.",
    "Are the types that cause most warts the major cancer-associated types?","No. High-risk types such as 16 and 18 drive most HPV-related cancers.");
  lesson("hemorrhoids","Anal canal · cutaway",[
    ["Cushions","Normal cushions help seal the canal","The gold scalloped line is the dentate line. Vascular cushions above it help maintain continence. Compare this level with the skin at the outlet."],
    ["Internal","Support weakens and a cushion enlarges","Repeated straining can promote downward displacement and vascular engorgement. Above the dentate line visceral sensation poorly localizes pain."],
    ["Bleeding","Bright red blood, often painless","A fragile internal cushion may bleed with stool or prolapse downward. The origin above the line distinguishes it from an external clot."],
    ["External clot","A separate problem below the line","This is an alternative presentation. A clot forms in an external vein under sensitive skin. Sudden stretching causes a tender blue-purple lump."],
    ["Relief","Pressure and swelling can ease","Fiber, adequate fluid and less straining reduce repeated trauma. Swelling may settle over time. A residual skin tag can remain."]],
    "Evaluate unexplained rectal bleeding. Persistent symptomatic internal hemorrhoids may be treated with banding. A severely painful acute external clot warrants prompt assessment.",
    "Why does the external clot hurt so much more?","Somatic nerves below the dentate line detect stretch and pain precisely.");
  lesson("anal-fissure","Anal canal · posterior wall",[
    ["Stretch","Hard stool stretches sensitive lining","The lining below the gold dentate line is richly innervated. Passage of a hard stool can split it, most often in the posterior midline."],
    ["Tear","A linear split causes sharp pain","Follow the narrow wound toward the outlet. Defecation produces cutting pain, often with a small streak of bright red blood."],
    ["Spasm","Pain can sustain a cycle of poor healing","The internal sphincter tightens. Higher resting pressure can limit local blood flow, so the tear stays open and pain may last hours after stool."],
    ["Relaxation","Less tension helps the lining heal","Soft stool reduces repeat injury. As muscle tone falls, blood flow can improve and the wound can close over weeks."]],
    "Fiber, stool softening and warm sitz baths help. Topical diltiazem or nitroglycerin can relax the internal sphincter in chronic fissures.",
    "What points to a fissure over internal hemorrhoids?","Both may leave bright red blood. Severe cutting pain during and after a bowel movement favors a fissure.");
  lesson("perianal-abscess-and-anal-fistula","Anal canal · gland and tract",[
    ["Blocked duct","Infection starts in an anal gland","A duct draining into a crypt at the dentate line becomes blocked. Follow the path from the inner lining into the tissue alongside the sphincter."],
    ["Abscess","Pus collects under pressure","Infection can track down toward perianal skin. A tender swollen pocket causes constant throbbing pain, sometimes with fever. Deep abscesses may be less visible."],
    ["Drainage","The pocket decompresses","Prompt surgical drainage releases pus and reduces pressure. The cavity may heal completely. Antibiotics alone are usually insufficient."],
    ["Fistula","Sometimes a channel remains","Trace the persistent tract from the internal opening to skin. Intermittent discharge, repeated swelling or another abscess can follow. Only some abscesses lead to a fistula."]],
    "A persistent fistula needs colorectal evaluation. Its relationship to sphincter muscle guides treatment to preserve continence.",
    "Pain improved after drainage, but the same spot keeps leaking. Why?","A fistula may still connect the anal canal to the skin.");
})(Pathophys);
