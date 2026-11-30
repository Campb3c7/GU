/* GU Anatomy & Physiology (Palmer, Mon 11/30). Learn/Test/Apply by objective block, from the deck
   (source-material/text/gu-anatomy-physiology.md). Anything not on the slides is marked "(standard teaching)".
   q(prompt, answer, [3 wrong], why, card) builds a question with the answer first; app.js shuffles choices.
   Objective ids are progress keys: never rename. Only append questions. */
(function () {
  "use strict";
  function q(prompt, answer, wrong, why, card) {
    var o = { prompt: prompt, choices: [answer].concat(wrong), correct: 0, explanation: why };
    if (card != null) o.card = card;
    return o;
  }
  window.GU_OBJECTIVES = window.GU_OBJECTIVES || {};
  window.GU_OBJECTIVES["gu-anatomy-physiology"] = [
    {
      id: "01-pelvic-girdle",
      title: "1. Pelvic girdle and its functions",
      description: "Describe the pelvic girdle and its functions.",
      cards: [
        { title: "The pelvic girdle: a weight-bearing ring", highYield: true, html:
          "<p>A <b>basin-shaped ring of bones</b> connecting the vertebral column to the lower extremities.</p>" +
          "<table><tr><th>Built from</th><td>Two hip bones, each = <b>ilium + ischium + pubis</b> fused; joined to the sacrum at the <b>sacroiliac joints</b> and to each other at the <b>pubic symphysis</b></td></tr>" +
          "<tr><th>Inner walls</th><td>Bound the <b>pelvic cavity</b></td></tr><tr><th>Outer walls</th><td>Attach the lower extremities and their muscles</td></tr></table>" +
          "<h4>Primary functions</h4><ul><li>Bear upper-body weight sitting and standing</li><li>Transfer weight from the axial to the lower appendicular skeleton (standing, walking)</li><li>Attach muscles of motion and posture and the abdominal wall</li></ul>" +
          "<h4>Other functions</h4><ul><li>Contain and protect pelvic viscera while giving an exit (via the perineum) to the digestive, urinary and female reproductive tracts</li><li>Support abdominopelvic viscera and the pregnant uterus</li><li>Attach the muscles and membranes that help those jobs</li></ul>" },
        { title: "Landmarks to know on the bony pelvis", html:
          "<ul><li><b>Iliac crest, ASIS, AIIS</b>: palpable landmarks of the ilium</li><li><b>Pubic tubercle and pubic symphysis</b>: front of the ring</li><li><b>Ischial spine and tuberosity</b>: back and bottom (tuberosities = sitting bones)</li><li><b>Obturator foramen</b>: hole framed by the pubic and ischial rami</li><li><b>Acetabulum</b>: hip socket where ilium, ischium and pubis meet (the <b>triradiate cartilage</b> in children)</li></ul>" }
      ],
      test: [
        q("The pelvic girdle is described as a:", "Basin-shaped ring of bones", ["Single flat bone", "Pair of long bones", "Cartilage ring without bone"], "The slide calls it a basin-shaped ring of bones linking spine to legs.", 0),
        q("Which joints connect the hip bones to the sacrum?", "Sacroiliac joints", ["Pubic symphysis", "Lumbosacral joint", "Acetabular joints"], "The hip bones meet the sacrum at the sacroiliac joints.", 0),
        q("Which three bones fuse to form each hip bone?", "Ilium, ischium and pubis", ["Ilium, sacrum and coccyx", "Pubis, femur and ischium", "Sacrum, ilium and femur"], "Each hip bone is three fused bones: ilium, ischium and pubis.", 0),
        q("Which is a PRIMARY function of the pelvic girdle?", "Bearing upper-body weight when sitting and standing", ["Protecting the kidneys", "Producing urine", "Supporting the diaphragm"], "Weight bearing and transfer to the legs are its primary jobs.", 0),
        q("What do the outer walls of the pelvic girdle provide?", "Attachment for the lower extremities and their muscles", ["The boundary of the pelvic cavity", "The pelvic floor", "An exit for the urethra"], "Inner walls bound the cavity; outer walls attach the legs and their muscles.", 0),
        q("Which joint sits at the front of the pelvic ring?", "Pubic symphysis", ["Sacroiliac joint", "Sacrococcygeal joint", "Hip joint"], "The two hip bones meet in front at the pubic symphysis.", 1)
      ],
      apply: [
        q("A pregnant patient asks what holds up her growing uterus. Which bony structure is the base of that support?", "The pelvic girdle, which supports the abdominopelvic viscera and pregnant uterus", ["The lumbar vertebrae alone", "The rib cage", "The femoral heads"], "Supporting the abdominopelvic viscera and pregnant uterus is a listed function of the girdle.", 0),
        q("An older adult falls and fractures the pubic ramus. Which ring is broken?", "The pelvic girdle", ["The shoulder girdle", "The vertebral ring", "The inguinal ring"], "The pubic rami are part of the pelvic girdle's hip bones.", 1),
        q("A patient sits for a long car ride and complains of pain over the bones she sits on. Which landmark is it?", "Ischial tuberosities", ["Iliac crests", "Pubic tubercles", "Anterior superior iliac spines"], "The ischial tuberosities bear weight when sitting (standard teaching).", 1)
      ]
    },
    {
      id: "02-pelvic-inlet-outlet",
      title: "2. Pelvic inlet vs outlet; true vs false pelvis; male vs female pelvis",
      description: "Differentiate between the pelvic inlet and pelvic outlet.",
      cards: [
        { title: "Greater (false) vs lesser (true) pelvis", html:
          "<table><tr><th></th><th>Greater (false) pelvis</th><th>Lesser (true) pelvis</th></tr>" +
          "<tr><td>Where</td><td>Above the pelvic brim</td><td>Below the pelvic brim</td></tr>" +
          "<tr><td>Holds</td><td>Abdominal organs</td><td>Bladder, uterus, rectum</td></tr></table>" +
          "<p>The <b>pelvic brim</b> is the dividing line; its opening is the <b>pelvic inlet</b>.</p>" },
        { title: "Pelvic inlet vs pelvic outlet", highYield: true, html:
          "<table><tr><th>Pelvic INLET (top)</th><th>Pelvic OUTLET (bottom)</th></tr>" +
          "<tr><td>Plane separating the pelvic and abdominal cavities</td><td>Opening closed by the pelvic floor</td></tr>" +
          "<tr><td><ul><li>Promontory and ala of the sacrum</li><li>Arcuate line of the ilium</li><li>Pectineal line and pubic crest (superior border)</li></ul></td>" +
          "<td><ul><li>Pubic arch (anterior)</li><li>Ischial tuberosities (lateral)</li><li>Inferior margin of the sacrotuberous ligament (posterolateral)</li><li>Tip of coccyx</li></ul></td></tr></table>" +
          "<p class=\"mnemonic\"><b>Trick:</b> words with <i>line</i> or <i>promontory</i> = inlet; <i>arch, tuberosity, coccyx</i> = outlet.</p>" },
        { title: "Male vs female pelvis", highYield: true, html:
          "<table><tr><th></th><th>Male</th><th>Female</th></tr>" +
          "<tr><td>Bone</td><td>Thick, heavier</td><td>Thin, light</td></tr>" +
          "<tr><td>Greater / lesser pelvis</td><td>Deep / narrow</td><td>Shallow / wide</td></tr>" +
          "<tr><td>Inlet</td><td>Heart shaped</td><td>Rounded, wide</td></tr>" +
          "<tr><td>Pubic arch</td><td>Small, <b>&lt;70°</b></td><td>Wide, <b>&gt;80°</b></td></tr></table>" +
          "<p>Every female difference serves childbirth.</p>" }
      ],
      test: [
        q("Which border of the pelvic inlet is formed by the pectineal line and pubic crest?", "Superior (anterior) border", ["Posterior border", "Lateral border", "Inferior border"], "The slide says the pectineal line and pubic crest form the superior border of the inlet.", 1),
        q("Which structure forms the anterior border of the pelvic outlet?", "Pubic arch", ["Sacral promontory", "Arcuate line", "Coccyx"], "The pubic arch is the anterior border of the outlet.", 1),
        q("Which is part of the pelvic inlet?", "Arcuate line on the inner surface of the ilium", ["Tip of the coccyx", "Ischial tuberosity", "Sacrotuberous ligament"], "The arcuate line is an inlet landmark.", 1),
        q("The lesser (true) pelvis lies:", "Below the pelvic brim", ["Above the pelvic brim", "Outside the pelvic ring", "Within the abdomen above the umbilicus"], "The true pelvis is below the brim.", 0),
        q("A pubic arch greater than 80 degrees is typical of:", "The female pelvis", ["The male pelvis", "Both equally", "Neither"], "The female arch is wide, >80°.", 2),
        q("Which pelvic inlet shape is typical of the male pelvis?", "Heart shaped", ["Round", "Oval and wide", "Square"], "The male inlet is heart shaped; the female inlet is round.", 2),
        q("Which organ is NOT in the true pelvis?", "Stomach", ["Bladder", "Rectum", "Uterus"], "The true pelvis holds the bladder, uterus and rectum.", 0)
      ],
      apply: [
        q("A labor and delivery team discusses the bony ring a baby's head must first enter. Which structure is it?", "Pelvic inlet", ["Pelvic outlet", "Urogenital hiatus", "Obturator foramen"], "The head first passes the pelvic inlet at the brim (standard teaching).", 1),
        q("Forensic anatomy: a pelvis is thin with a shallow greater pelvis and a wide lesser pelvis. Whose pelvis is it most likely?", "A female's", ["A male's", "An infant's", "Cannot tell from these features"], "Thin, shallow and wide are female features.", 2),
        q("On a pelvic X-ray the radiologist traces the plane from the coccyx tip to the bottom of the pubic symphysis. Which plane is it?", "Pelvic outlet", ["Pelvic inlet", "Pelvic brim", "Iliac plane"], "The outlet plane runs from the coccyx to the pubic symphysis.", 1)
      ]
    },
    {
      id: "03-pelvic-diaphragm",
      title: "3. Pelvic cavity, pelvic diaphragm muscles and peritoneum",
      description: "Identify the muscles of the pelvic diaphragm.",
      cards: [
        { title: "Pelvic cavity", html:
          "<ul><li><b>Funnel-shaped</b>; contains the terminal ureters, bladder, rectum, pelvic genitalia, vessels, lymphatics and nerves</li><li>Also loops of ileum, cecum, appendix and sigmoid colon from the abdomen</li><li>Bounded: <b>superiorly</b> by the pelvic inlet, <b>walls</b> by pelvic bones, <b>inferiorly</b> by the musculofascial <b>pelvic diaphragm</b> at the outlet (a bowl-like pelvic floor)</li></ul>" },
        { title: "Muscles of the pelvic diaphragm", highYield: true, html:
          "<table><tr><th>Muscle</th><th>Position</th></tr>" +
          "<tr><td>Piriformis</td><td>Posterolateral wall</td></tr><tr><td>Obturator internus</td><td>Lateral wall</td></tr>" +
          "<tr><td><b>Levator ani</b>: puborectalis, pubococcygeus, iliococcygeus</td><td><b>Floor</b></td></tr><tr><td>Coccygeus</td><td>Posterior floor</td></tr></table>" +
          "<p>Plus multiple named ligaments and fascial layers.</p><p class=\"mnemonic\"><b>Levator ani = \"P-P-I\"</b>: Puborectalis, Pubococcygeus, Iliococcygeus. The <b>urogenital hiatus</b> is the gap in the front of the levator ani for the urethra (and vagina).</p>" },
        { title: "That pesky peritoneum", html:
          "<ul><li>Parietal peritoneum continues into the pelvis but <b>does not reach the floor</b></li><li>Covers only the superior and some lateral surfaces of pelvic organs, creating folds (different in males and females)</li><li>Males: <b>rectovesical pouch</b>. Females: <b>vesicouterine</b> and <b>rectouterine (Douglas)</b> pouches</li><li>Fallopian tubes open <b>into</b> the peritoneal cavity: its <b>only opening</b></li><li>Ovaries are not directly covered by peritoneum; cuboidal epithelium first</li><li>Notes: peritoneal fluid lets organs glide; its filtering ability is used in <b>peritoneal dialysis</b></li></ul>" }
      ],
      test: [
        q("Which muscle forms the lateral wall of the pelvis?", "Obturator internus", ["Piriformis", "Coccygeus", "Puborectalis"], "Obturator internus is lateral; piriformis is posterolateral.", 1),
        q("Which is part of the levator ani?", "Iliococcygeus", ["Coccygeus", "Piriformis", "Obturator internus"], "Iliococcygeus is one of the three levator ani parts.", 1),
        q("Which muscle forms the posterior floor of the pelvis?", "Coccygeus", ["Pubococcygeus", "Piriformis", "Obturator internus"], "Coccygeus forms the posterior floor.", 1),
        q("The pelvic cavity is limited inferiorly by the:", "Pelvic diaphragm", ["Pelvic inlet", "Peritoneum", "Iliac crest"], "The musculofascial pelvic diaphragm forms the floor at the outlet.", 0),
        q("What is the only opening of the peritoneal cavity?", "The fallopian tube openings", ["The inguinal canal", "The umbilicus", "The urogenital hiatus"], "The tubes open into the peritoneal cavity, its only opening.", 2),
        q("Does the pelvic peritoneum reach the pelvic floor?", "No, it reflects off the tops of the pelvic organs", ["Yes, it lines the entire floor", "Only in males", "Only in females"], "It does not reach the floor of the cavity.", 2),
        q("Which peritoneal pouch exists in males?", "Rectovesical pouch", ["Rectouterine pouch", "Vesicouterine pouch", "Pouch of Douglas"], "Males have only the rectovesical pouch.", 2)
      ],
      apply: [
        q("A woman has stress incontinence after several vaginal deliveries. Weakness of which muscle group is most relevant?", "Levator ani", ["Piriformis", "Obturator internus", "Psoas major"], "The levator ani forms the pelvic floor that supports the bladder neck (standard teaching).", 1),
        q("A patient in kidney failure chooses a dialysis method that uses the lining of her own abdomen as the filter. Which membrane is it?", "Peritoneum", ["Pleura", "Renal fascia", "Glomerular basement membrane"], "The notes say peritoneal dialysis uses the peritoneum's ability to filter and absorb.", 2),
        q("A woman with pelvic inflammatory disease develops peritonitis. Which anatomic fact explains the spread?", "The fallopian tubes open directly into the peritoneal cavity", ["The bladder is inside the peritoneum", "The vagina connects to the rectum", "The ovaries are covered by peritoneum"], "The tube openings are the peritoneal cavity's only opening (spread is standard teaching).", 2),
        q("An ultrasound in a woman with a ruptured ectopic pregnancy shows blood in the lowest peritoneal pocket. Where is it?", "Rectouterine pouch (Douglas)", ["Vesicouterine pouch", "Retropubic space", "Rectovesical pouch"], "The rectouterine pouch is the lowest point of the female peritoneal cavity (standard teaching).", 2)
      ]
    },
    {
      id: "04-gu-components",
      title: "4. Genitourinary components in males and females",
      description: "Discuss the genitourinary components for males and females.",
      cards: [
        { title: "GU components by sex", html:
          "<table><tr><th></th><th>Male</th><th>Female</th></tr>" +
          "<tr><td>Urinary</td><td>Kidney R &amp; L, ureter R &amp; L, urinary bladder, urethra</td><td>Same: kidney R &amp; L, ureter R &amp; L, urinary bladder, urethra</td></tr>" +
          "<tr><td>Genitals</td><td>Testes (2), epididymis (2), vas deferens (2), seminal vesicles (2), prostate</td><td>External only: labia majora, labia minora, vagina, clitoris</td></tr></table>" +
          "<p>In males the urethra is shared by the urinary and reproductive tracts, so prostate problems show up as urinary symptoms.</p>" }
      ],
      test: [
        q("Which is a paired male genital structure?", "Epididymis", ["Prostate", "Urethra", "Bladder"], "Testes, epididymis, vas and seminal vesicles are paired.", 0),
        q("Which female structures does the slide list as genitals?", "Labia majora, labia minora, vagina and clitoris", ["Ovaries, uterus and tubes", "Uterus and cervix only", "Kidneys and bladder"], "The slide lists external female genitals only.", 0),
        q("How many urinary bladders do males and females each have?", "One", ["Two", "Three", "Males one, females two"], "Both sexes have one urinary bladder.", 0)
      ],
      apply: [
        q("A 70-year-old man has a weak urine stream. Which male genital organ, wrapped around the urethra, is the likely cause?", "Prostate", ["Testis", "Seminal vesicle", "Epididymis"], "The prostate surrounds the urethra, so enlargement narrows it.", 0),
        q("A student asks which urinary organs differ between men and women. What is the best answer?", "The urinary organs are the same; only the genitals and urethra length differ", ["Women have only one kidney", "Men have two bladders", "Women have no ureters"], "Both sexes share kidneys, ureters, bladder and urethra.", 0)
      ]
    },
    {
      id: "05-kidney-ureter-bladder-urethra",
      title: "5. Kidney, ureters, bladder and urethra",
      description: "Describe the structure, location, and function of the kidney, ureters, urinary bladder and urethra.",
      cards: [
        { title: "Kidney: location and coverings", html:
          "<ul><li>Retroperitoneal on the posterior abdominal wall at <b>T12-L3</b>, beside the spine</li><li>About <b>10-12 cm long, 5-6 cm wide, 2.5 cm thick</b></li><li><b>Perinephric fat</b> covers kidney and adrenal; <b>renal fascia</b> encases fat, kidney, adrenal and hilar vessels, continues as ureteral fascia, anchors the kidney to the posterior wall and blends with the diaphragm above</li></ul>" },
        { title: "Kidney: inside", highYield: true, html:
          "<ul><li><b>Hilum</b>: medial indentation, entrance to the renal sinus; vessels, nerves, lymph and ureter enter/exit</li><li><b>Cortex</b>: glomeruli, convoluted tubules, vessels</li><li><b>Medulla</b>: about 18 cone-shaped <b>renal pyramids</b>; pyramid + its cortex = a <b>lobe</b></li><li>Pyramid apex = <b>papilla</b>, perforated by collecting ducts</li></ul>" +
          "<p><b>Urine path:</b> collecting duct → papilla → minor calyx → major calyx (2-3) → renal pelvis (funnel-shaped top of the ureter) → ureter</p>" },
        { title: "Kidney functions", highYield: true, html:
          "<ol><li>Regulate composition and pH of body fluids (Na, K, Cl, HCO₃)</li><li>Eliminate metabolic wastes (urea, uric acid, creatinine) and drugs</li><li>Regulate ECF osmolality through <b>ADH</b></li><li>Blood pressure: <b>RAAS</b> and salt and water elimination</li><li>Skeleton: <b>activate vitamin D</b>, regulate calcium and phosphate</li><li>RBC production: <b>erythropoietin</b></li></ol><p class=\"mnemonic\"><b>A WET BED</b> (standard mnemonic): Acid-base, Water, Electrolytes, Toxins, BP, EPO, vitamin D.</p>" },
        { title: "Ureters", html:
          "<ul><li>Muscular ducts <b>25-30 cm</b>, kidney to bladder, <b>retroperitoneal</b> the whole way</li><li>Cross the pelvic brim at the <b>common iliac bifurcation</b>, then run down the lateral pelvic walls</li><li>Enter the bladder obliquely (inferior posterolateral wall) → one-way <b>flap valve</b> against reflux; filling and voiding compress the intramural ureter</li><li>Three normal narrowings (stones lodge here): <b>ureteropelvic junction, pelvic brim/iliac vessels, bladder wall</b></li></ul>" },
        { title: "Urinary bladder", highYield: true, html:
          "<ul><li>Hollow muscular storage organ; empty, it sits behind the pubic bones (retropubic space)</li><li>Mostly free; <b>neck is fixed</b> by lateral ligaments and pelvic fascia: <b>puboprostatic</b> (male), <b>pubovesical</b> (female)</li><li>Parts: apex, body, fundus, neck; surfaces: superior, posterior, inferolateral</li><li><b>Detrusor</b> = smooth muscle wall; <b>rugae</b> = folds (seen when empty)</li><li><b>Internal urethral sphincter</b> at the neck = involuntary</li><li><b>Trigone</b>: smooth triangle between the 2 ureteric orifices and the internal urethral orifice; very stretch-sensitive → <b>urge</b></li></ul>" },
        { title: "Bladder nerves: store vs void", highYield: true, html:
          "<table><tr><th></th><th>Sympathetic (T-L)</th><th>Parasympathetic (sacral)</th></tr>" +
          "<tr><td>Detrusor</td><td>Relaxes</td><td>Contracts</td></tr><tr><td>Internal sphincter</td><td>Contracts</td><td>Relaxes</td></tr>" +
          "<tr><td>Result</td><td><b>Storage</b> (and ejaculation in males)</td><td><b>Voiding</b> (micturition reflex)</td></tr></table>" +
          "<p class=\"mnemonic\">Sympathetic = <b>S</b>tore. Parasympathetic = <b>P</b>ee. Sex: \"<b>Point</b> (parasympathetic) and <b>Shoot</b> (sympathetic)\".</p>" },
        { title: "Urethra: male vs female", highYield: true, html:
          "<table><tr><th>Male (urine + semen)</th><th>Female (about 4 cm)</th></tr>" +
          "<tr><td><ol><li><b>Intramural (preprostatic)</b>: length varies with bladder filling</li><li><b>Prostatic</b>: ejaculatory ducts, seminal vesicle and prostatic ducts open here</li><li><b>Membranous (intermediate)</b>: through the deep perineal pouch inside the external sphincter; Cowper glands here</li><li><b>Spongy</b>: base of penis to external orifice on the glans</li></ol></td>" +
          "<td>From internal urethral orifice, anteroinferior behind the pubic symphysis and in front of the vagina, through the pelvic diaphragm, external sphincter and perineal membrane, to the external orifice in the <b>vestibule</b>, directly in front of the vaginal orifice</td></tr></table>" +
          "<p class=\"mnemonic\">Male order: \"<b>I P</b>ee <b>M</b>y <b>S</b>horts\" (standard mnemonic).</p>" }
      ],
      test: [
        q("The kidneys lie at which vertebral levels?", "T12-L3", ["T8-T11", "L3-L5", "S1-S3"], "The kidneys are retroperitoneal at T12-L3.", 0),
        q("Which covering encases the perinephric fat, kidney and adrenal gland?", "Renal fascia", ["Fibrous capsule", "Peritoneum", "Dartos fascia"], "Renal fascia surrounds the fat, kidney and adrenal.", 0),
        q("The renal pelvis receives how many major calices?", "Two or three", ["One", "Ten", "Eighteen"], "The renal pelvis receives two or three major calices.", 1),
        q("Each minor calyx is indented by a:", "Renal papilla", ["Renal column", "Glomerulus", "Medullary ray"], "Each minor calyx receives a renal papilla, the pyramid apex.", 1),
        q("What perforates the renal papillae?", "Collecting ducts", ["Afferent arterioles", "Proximal tubules", "Ureters"], "Collecting ducts open through the papillae into the calices.", 1),
        q("Which hormone action lets the kidney regulate ECF osmolality?", "ADH", ["Erythropoietin", "Calcitriol", "Renin"], "ADH regulates ECF osmolality via the kidney.", 2),
        q("Which kidney function is behind blood pressure regulation?", "The renin-angiotensin-aldosterone system and salt and water elimination", ["Erythropoietin production", "Uric acid excretion", "Vitamin D activation"], "RAAS and salt-water handling give the kidney its BP role.", 2),
        q("The ureters are:", "Retroperitoneal from kidney to bladder", ["Intraperitoneal", "Inside the inguinal canal", "Attached to the anterior abdominal wall"], "Ureters stay retroperitoneal their whole course.", 3),
        q("What is the narrowest point of the ureter where stones commonly lodge, within the bladder wall?", "Ureterovesical junction", ["Renal pelvis", "Major calyx", "Mid-ureter at L3"], "Traversing the bladder wall is one of the three normal constrictions (standard teaching that it is the narrowest).", 3),
        q("Which ligament anchors the female bladder neck?", "Pubovesical ligament", ["Puboprostatic ligament", "Round ligament", "Sacrotuberous ligament"], "The pubovesical ligament anchors the bladder neck in females.", 4),
        q("Which part of the bladder is very stretch-sensitive and creates urge?", "Trigone", ["Apex", "Dome", "Rugae"], "The trigone is very sensitive to stretch for the sensation of urge.", 4),
        q("Parasympathetic fibers to the bladder cause:", "Detrusor contraction and internal sphincter relaxation", ["Detrusor relaxation and sphincter contraction", "Ejaculation", "Ureteral spasm"], "Parasympathetics drive voiding.", 5),
        q("Sympathetic fibers to the bladder arise from:", "Lower thoracic and upper lumbar cord", ["Sacral cord", "Cervical cord", "Brainstem only"], "Sympathetic bladder fibers come from T-L levels.", 5),
        q("Which male urethral segment receives the ejaculatory ducts?", "Prostatic", ["Intramural", "Membranous", "Spongy"], "The ejaculatory ducts open into the prostatic urethra.", 6),
        q("Which segment of the male urethra is surrounded by the external urethral sphincter?", "Membranous (intermediate)", ["Prostatic", "Spongy", "Intramural"], "The membranous urethra passes through the external sphincter.", 6),
        q("The female external urethral sphincter is located in the:", "Vestibule of the vagina region", ["Bladder neck", "Labia majora", "Inguinal canal"], "The slide places the external sphincter in the vestibule of the vagina.", 6)
      ],
      apply: [
        q("A patient has colicky right flank pain radiating to the groin. CT shows a stone where the ureter crosses the iliac vessels. Why there?", "The ureter normally narrows as it crosses the iliac vessels at the pelvic brim", ["The ureter enters the peritoneum there", "The ureter has a sphincter there", "The ureter joins the bladder there"], "Crossing the iliac vessels at the brim is one of three normal ureteral constrictions.", 3),
        q("A patient on dialysis is anemic and has bone pain. Which two kidney functions have failed?", "Erythropoietin production and vitamin D activation", ["Renin production and urea excretion", "ADH secretion and acid excretion", "Uric acid and creatinine excretion"], "EPO keeps RBC production up and vitamin D activation keeps bones strong.", 2),
        q("A woman with a bladder catheter feels constant urgency. Irritation of which bladder area best explains it?", "Trigone", ["Apex", "Superior surface", "Rugae of the dome"], "The trigone at the bladder base is very stretch-sensitive and creates urge.", 4),
        q("A man with BPH is started on a drug that blocks the sympathetic tone that closes the bladder neck. Which effect follows?", "The internal sphincter relaxes and urine flows more easily", ["The detrusor stops contracting", "The ureters dilate", "The external sphincter tightens"], "Sympathetic tone closes the internal sphincter, so blocking it opens the outlet (BPH drugs are standard teaching).", 5),
        q("A man with a pelvic fracture has blood at the meatus. Which urethral segment, fixed in the deep perineal pouch, is most at risk?", "Membranous", ["Spongy", "Prostatic", "Intramural"], "The short, fixed membranous segment is the classic site of injury in pelvic fracture (standard teaching).", 6),
        q("A young woman has her third UTI this year. Which anatomic feature best explains why women get more UTIs than men?", "The female urethra is short (about 4 cm) and opens near the vagina and anus", ["Women have no bladder sphincter", "Women's ureters lack a flap valve", "Women have only one ureter"], "A short urethra near the vaginal and anal openings eases bacterial ascent (standard teaching).", 6),
        q("During voiding cystourethrogram, contrast flows from the bladder up into the ureter. Which normal mechanism has failed?", "The oblique ureterovesical flap valve", ["The internal urethral sphincter", "The trigone's stretch sense", "The renal fascia"], "The oblique entry normally prevents retrograde flow; failure is vesicoureteral reflux.", 3)
      ]
    },
    {
      id: "06-male-reproductive",
      title: "6. Male reproductive system",
      description: "Testes, epididymis, vas deferens and spermatic cord, scrotum, seminal vesicles, prostate, bulbourethral glands, ejaculatory ducts and penis, and how they relate.",
      cards: [
        { title: "Testes, epididymis, scrotum", html:
          "<ul><li><b>Testes</b>: paired; make <b>sperm and testosterone</b>; begin in the abdomen and descend through the <b>inguinal canal</b> shortly before birth, pulling abdominal wall layers along as cord coverings. Arterial supply: testicular arteries; venous return: <b>pampiniform plexuses</b></li>" +
          "<li><b>Epididymis</b>: coiled tubule on the <b>posterior</b> testis; storage and maturation of sperm. <b>Head</b> (superior) receives 12-14 efferent ductules; <b>tail</b> continues as the vas deferens</li>" +
          "<li><b>Scrotum</b>: skin + <b>dartos fascia</b> (fat-free, with dartos smooth muscle); internal septum; external <b>raphe</b>. Dartos contracts in cold or coitus to shrink the sac. Each side holds one testis and part of the cord</li></ul>" },
        { title: "Vas deferens, spermatic cord, tunica vaginalis, inguinal canal", highYield: true, html:
          "<ul><li><b>Vas deferens</b>: thick muscular wall, thin lumen, <b>cord-like</b> on palpation; main part of the cord; through the inguinal canal, over the external iliac vessels, retroperitoneal along the pelvic wall; joins the seminal vesicle duct → <b>ejaculatory duct</b></li>" +
          "<li><b>Spermatic cord</b>: from the <b>deep (internal) ring</b> through the canal, out the <b>superficial (external) ring</b>, to the back of the testis; suspends the testis</li></ul>" +
          "<table><tr><th>Cord covering</th><th>From</th></tr><tr><td>Internal spermatic fascia</td><td>Transversalis fascia</td></tr><tr><td>Cremasteric fascia</td><td>Internal abdominal oblique</td></tr><tr><td>External spermatic fascia</td><td>External oblique aponeurosis</td></tr></table>" +
          "<p><b>Contents:</b> vas deferens; testicular artery, artery of the vas, cremasteric artery; pampiniform plexus; sympathetic fibers; genital branch of the genitofemoral nerve; lymphatics.</p>" +
          "<p><b>Tunica vaginalis</b>: the processus vaginalis (peritoneal sac) closes before birth; the remnant around the testis has an inner layer on testis/epididymis and an outer layer by the internal spermatic fascia.</p>" +
          "<p><b>Inguinal canal</b>: oblique, about 4 cm, above the medial half of the inguinal ligament; cord (male) or round ligament (female); weak spot for hernias. (Slide 54 swaps the names: internal ring = deep, external ring = superficial.)</p>" },
        { title: "Accessory glands and ejaculatory ducts", highYield: true, html:
          "<table><tr><th>Gland</th><th>Where</th><th>Makes</th></tr>" +
          "<tr><td><b>Seminal vesicles</b> (about 5 cm)</td><td>Between bladder and rectum, superior to prostate</td><td>Thick <b>alkaline</b> fluid (energy for sperm) + coagulating agent; duct joins vas → ejaculatory duct</td></tr>" +
          "<tr><td><b>Prostate</b> (walnut, 3x4x2 cm)</td><td>Surrounds the urethra; base at bladder neck, apex at base of penis; <b>posterior surface palpable on DRE</b></td><td>2/3 glandular: prostatic fluid, <b>20% of semen</b>; 1/3 fibromuscular expels it</td></tr>" +
          "<tr><td><b>Bulbourethral (Cowper)</b>, pea-sized</td><td>Beside the membranous urethra in the external sphincter; ducts open into the proximal spongy urethra</td><td><b>Pre-ejaculate</b> lubrication</td></tr></table>" +
          "<p><b>Prostate zones</b> (notes): <b>peripheral</b> = posterior, most <b>cancers</b>; <b>transition</b> = around the urethra, <b>BPH</b>; central = middle; anterior = fibromuscular, little pathology.</p>" },
        { title: "Penis", html:
          "<ul><li>Outlet for urine and semen; <b>root, body, glans</b></li><li>Three erectile cylinders: <b>2 corpora cavernosa</b> and <b>1 corpus spongiosum</b> (contains the urethra)</li><li>Corpus spongiosum expands distally into the <b>glans</b>, where the external urethral meatus opens</li><li>Cross-section extras: deep (Buck's) fascia, tunica albuginea, deep dorsal vein, dorsal arteries and nerves, deep arteries in the cavernosa</li></ul>" }
      ],
      test: [
        q("Where does sperm maturation and storage occur?", "Epididymis", ["Seminiferous tubules only", "Prostate", "Seminal vesicles"], "The epididymis is the storage and maturation site for sperm.", 0),
        q("What forms the venous return from the testes?", "Pampiniform plexuses", ["Testicular arteries", "Deep dorsal vein", "Cremasteric veins only"], "Venous return is through the pampiniform plexuses.", 0),
        q("Which part of the epididymis is continuous with the vas deferens?", "Tail", ["Head", "Body", "Efferent ductules"], "The tail continues inferiorly as the vas deferens.", 0),
        q("What divides the scrotum internally?", "The septum, a continuation of dartos fascia", ["The tunica albuginea", "The raphe muscle", "The spermatic cord"], "The septum, continuous with dartos fascia, divides the scrotum.", 0),
        q("Which structure is the main component of the spermatic cord?", "Vas deferens", ["Testicular artery", "Cremaster muscle", "Lymphatic vessels"], "The vas deferens is the main component of the cord.", 1),
        q("Which nerve branch runs in the spermatic cord?", "Genital branch of the genitofemoral nerve", ["Ilioinguinal nerve", "Pudendal nerve", "Obturator nerve"], "The genital branch of the genitofemoral nerve is a cord content.", 1),
        q("The external spermatic fascia is derived from the:", "External oblique aponeurosis", ["Transversalis fascia", "Internal oblique", "Transversus abdominis"], "External spermatic fascia comes from the external oblique aponeurosis.", 1),
        q("What does the processus vaginalis become after it closes?", "Tunica vaginalis", ["Tunica albuginea", "Dartos fascia", "Gubernaculum"], "The closed processus vaginalis becomes the tunica vaginalis.", 1),
        q("What passes through the inguinal canal in males?", "Spermatic cord", ["Femoral artery", "Ureter", "Round ligament"], "Males carry the spermatic cord through the canal.", 1),
        q("Which gland is the largest of the male reproductive system?", "Prostate", ["Seminal vesicle", "Bulbourethral gland", "Testis"], "The slide calls the prostate the largest gland of the male reproductive system.", 2),
        q("Seminal vesicles lie between the:", "Bladder and rectum", ["Prostate and penis", "Testes and inguinal canal", "Kidney and bladder"], "Seminal vesicles lie between the bladder and the rectum.", 2),
        q("Which prostate zone is where BPH occurs?", "Transition zone", ["Peripheral zone", "Central zone", "Anterior zone"], "The transition zone surrounds the urethra and is where BPH occurs.", 2),
        q("Which erectile body forms the glans penis?", "Corpus spongiosum", ["Corpus cavernosum", "Bulb of vestibule", "Crus"], "The corpus spongiosum expands distally as the glans.", 3)
      ],
      apply: [
        q("On exam, you roll a firm, cord-like tube between your fingers in the spermatic cord. What is it?", "Vas deferens", ["Testicular vein", "Epididymis", "Ilioinguinal nerve"], "The thick-walled vas deferens feels cord-like.", 1),
        q("A man has a painless soft scrotal mass that feels like a 'bag of worms' above the testis. Which structure is dilated?", "Pampiniform plexus", ["Vas deferens", "Tunica vaginalis", "Epididymis"], "A varicocele is a dilated pampiniform plexus (standard teaching).", 0),
        q("A boy has an inguinal bulge that extends into the scrotum. Which developmental structure failed to close?", "Processus vaginalis", ["Tunica albuginea", "Urachus", "Gubernaculum"], "A patent processus vaginalis allows an indirect hernia into the scrotum (standard teaching).", 1),
        q("A man has a hard, irregular nodule on DRE. Which zone does it most likely arise from?", "Peripheral zone", ["Transition zone", "Central zone", "Anterior fibromuscular stroma"], "Most prostate cancers arise in the posterior peripheral zone felt on DRE.", 2),
        q("A man taking an alpha blocker notices 'dry' orgasms. Which normal action at the bladder neck is blocked?", "Sympathetic contraction of the internal urethral sphincter during ejaculation", ["Parasympathetic erection", "Seminal vesicle secretion", "Testosterone production"], "Sympathetic tone closes the internal sphincter during ejaculation; blocking it allows retrograde ejaculation (standard teaching).", 2),
        q("A man after vasectomy asks why he still ejaculates fluid. Which structures still add fluid to semen?", "Seminal vesicles, prostate and bulbourethral glands", ["Testes and epididymis", "Kidneys and bladder", "Only the testes"], "The accessory glands make most of the semen volume; the vas only carries sperm.", 2)
      ]
    },
    {
      id: "07-female-external-genitalia",
      title: "7. Female external genitalia",
      description: "Mons pubis, labia majora and minora, clitoris, vestibule, bulbs of the vestibule, greater and lesser vestibular glands, vaginal and urethral orifices.",
      cards: [
        { title: "Outer structures: mons, labia, clitoris", html:
          "<ul><li><b>Mons pubis</b>: fat pad anterior to the pubic symphysis; fat ↑ at puberty, ↓ at menopause; continuous with the abdominal wall; pubic hair = maturity sign</li>" +
          "<li><b>Labia majora</b>: hair-covered folds with fat and smooth muscle; indirectly protect clitoris, urethral and vaginal orifices; join at anterior and posterior commissures (posterior usually gone after childbirth); <b>round ligament inserts here</b>; pigmented skin with sebaceous glands</li>" +
          "<li><b>Labia minora</b>: small <b>hairless</b> folds directly enclosing the vestibule; form the <b>prepuce</b> of the clitoris in front and the frenulum behind; contain bulbospongiosus; many nerve endings</li>" +
          "<li><b>Clitoris</b>: <b>root</b> (crura from the inferior pubic rami, covered by <b>ischiocavernosus</b>), <b>body</b> (union of corpora cavernosa, hung by a suspensory ligament), <b>glans</b> (under the prepuce when flaccid, rich in nerve endings)</li></ul>" },
        { title: "Vestibule, bulbs and glands", highYield: true, html:
          "<table><tr><th>Structure</th><th>Where / what</th></tr>" +
          "<tr><td><b>Vestibule</b></td><td>Space inside the labia minora with the vaginal, urethral and gland openings</td></tr>" +
          "<tr><td><b>Urethral orifice</b></td><td>Anterior vestibule, 2-3 cm posteroinferior to the glans clitoris, in front of the vagina; paraurethral ducts on each side</td></tr>" +
          "<tr><td><b>Vaginal orifice</b></td><td>Posterior vestibule behind the urethra; hymen partly closes it</td></tr>" +
          "<tr><td><b>Bulbs of vestibule</b></td><td>Paired erectile tissue beside the vaginal orifice, not joined in the midline; covered by bulbospongiosus; homolog of the <b>bulb of the penis</b></td></tr>" +
          "<tr><td><b>Greater vestibular (Bartholin)</b></td><td><b>Posterior</b>, each side of the vaginal orifice; open at the side of the labia minora; mucus lubrication; surrounded by bulbospongiosus</td></tr>" +
          "<tr><td><b>Lesser vestibular (Skene)</b></td><td><b>Anterior</b> to the vaginal orifice; ducts open between urethral and vaginal orifices; lubrication</td></tr></table>" +
          "<p class=\"mnemonic\"><b>B</b>artholin = <b>B</b>ack. <b>S</b>kene = by the urethra (<b>S</b>ide of the meatus).</p>" },
        { title: "Vagina", html: "<ul><li>Female copulatory organ, passage for menses, birth canal</li><li>Orifice at the posterior vestibule, behind the urethral opening</li><li>Hymen closes part of the opening; can tear with first intercourse or trauma (e.g., a fall on a bike bar)</li></ul>" }
      ],
      test: [
        q("The round ligament of the uterus inserts into the:", "Labia majora", ["Labia minora", "Mons pubis", "Clitoris"], "The round ligament emerges from the inguinal canal into the labia majora.", 0),
        q("Which structure is hairless and directly encloses the vestibule?", "Labia minora", ["Labia majora", "Mons pubis", "Perineum"], "The labia minora are hairless folds around the vestibule.", 0),
        q("Which muscle covers the crura of the clitoris?", "Ischiocavernosus", ["Bulbospongiosus", "Levator ani", "Transverse perineal"], "Ischiocavernosus covers the crura.", 0),
        q("The suspensory ligament of the clitoris attaches the body to the:", "Pubic symphysis", ["Sacrum", "Labia majora", "Perineal body"], "The body is suspended from the pubic symphysis.", 0),
        q("Bartholin glands are located:", "Posterior, on each side of the vaginal orifice", ["Beside the urethral orifice", "In the mons pubis", "Under the clitoral prepuce"], "Bartholin glands are at the posterior vaginal orifice.", 1),
        q("Which glands' ducts open between the urethral and vaginal orifices?", "Skene glands", ["Bartholin glands", "Sebaceous glands", "Cowper glands"], "Skene (lesser vestibular) glands open between the two orifices.", 1),
        q("The bulbs of the vestibule are homologous to the:", "Bulb of the penis", ["Testis", "Prostate", "Scrotum"], "The vestibular bulbs mirror the bulb of the penis.", 1),
        q("The vaginal orifice is located:", "At the posterior part of the vestibule", ["At the anterior part of the vestibule", "Above the clitoris", "On the labia majora"], "The vaginal orifice is posterior, behind the urethral opening.", 2)
      ],
      apply: [
        q("A 28-year-old has a tender, fluctuant swelling at the lower outer edge of the vaginal opening. Which gland is most likely blocked?", "Greater vestibular (Bartholin) gland", ["Lesser vestibular (Skene) gland", "Sebaceous gland of the mons", "Bulbourethral gland"], "Bartholin glands sit at the posterior sides of the vaginal orifice (cyst/abscess is standard teaching).", 1),
        q("You are placing a urinary catheter in a female patient. Where do you look for the urethral meatus?", "Anterior vestibule, about 2-3 cm below the clitoris, in front of the vagina", ["Posterior vestibule behind the vagina", "On the inner labia majora", "Inside the vaginal canal"], "The urethral orifice is in the anterior vestibule in front of the vaginal opening.", 1),
        q("A pregnant woman has sharp groin pain that radiates toward the labia. Stretching of which ligament fits?", "Round ligament", ["Pubovesical ligament", "Broad ligament", "Sacrotuberous ligament"], "The notes say the round ligament can stretch during pregnancy, causing pain, and it inserts in the labia majora.", 0),
        q("A girl falls onto a bike crossbar and has a small vaginal tear. Which structure at the vaginal opening is commonly involved?", "Hymen", ["Mons pubis", "Bartholin gland", "Round ligament"], "The slide notes the hymen can tear with trauma such as a fall on a bike bar.", 2)
      ]
    },
    {
      id: "08-renal-corpuscle-nephron",
      title: "8. Renal corpuscle, glomerulus, JGA and the nephron tubules",
      description: "Describe the renal corpuscle (glomerulus and Bowman's capsule) and the tubular components of the nephron.",
      cards: [
        { title: "Nephron basics", html:
          "<ul><li>The <b>nephron</b> = functional unit = renal corpuscle + renal tubule; filtration and resorption; <b>over 1 million per kidney</b></li><li><b>Renal corpuscle</b> = glomerulus (capillary tuft) + Bowman's capsule (cup)</li><li><b>GFR</b> = fluid filtered by all glomeruli of both kidneys per minute; <b>eGFR</b> estimates it from serum <b>creatinine</b></li><li>Blood in: <b>afferent arteriole</b>; out: <b>efferent arteriole</b> → peritubular capillaries (reabsorption and secretion)</li><li><b>Efferent narrower than afferent</b> → glomerulus is the highest-pressure capillary bed → easy filtration</li></ul>" },
        { title: "The 3-layer filtration barrier", highYield: true, html:
          "<table><tr><th>Layer</th><th>Feature</th><th>Blocks</th></tr>" +
          "<tr><td>1. Capillary endothelium</td><td>Large fenestrations, water channels (fast water)</td><td>Blood cells, large molecules</td></tr>" +
          "<tr><td>2. Basement membrane</td><td>Collagen, glycoproteins, mucopolysaccharides; <b>determines permeability</b></td><td>Blood cells and plasma proteins</td></tr>" +
          "<tr><td>3. Visceral Bowman's layer</td><td><b>Podocytes</b> with foot processes (<b>pedicels</b>); spaces = <b>filtration slits</b></td><td>Lets ultrafiltrate into Bowman's space</td></tr></table>" +
          "<p><b>Mesangial cells</b> fill support gaps, remove debris (phagocytic), contract under neurohumoral control. <b>Intraglomerular</b> (between capillaries) and <b>extraglomerular</b> (between afferent and efferent arterioles). Mesangial hyperplasia occurs in many glomerular diseases.</p>" },
        { title: "Juxtaglomerular apparatus (JGA)", highYield: true, html:
          "<p>Regulates <b>renal blood flow and GFR</b>. Three cells:</p><ul><li><b>Macula densa</b>: senses NaCl in the distal convoluted tubule</li><li><b>Juxtaglomerular (granular) cells</b>: secrete <b>renin</b></li><li><b>Extraglomerular mesangial cells</b></li></ul><p>Notes: NaCl ↓ → macula densa signals JG cells → renin → BP ↑.</p>" },
        { title: "Tubular components", html:
          "<ol><li><b>Proximal convoluted tubule</b>: microvilli (surface area) and many mitochondria (active transport) → most reabsorption</li><li><b>Loop of Henle</b> (descending, ascending): few mitochondria, minimal metabolic and reabsorptive activity</li><li><b>Distal convoluted tubule</b></li><li><b>Collecting tubule/duct</b></li></ol><p>All one layer of epithelium on a basement membrane; cell structure changes with function. Glomeruli and convoluted tubules are in the cortex; loops and collecting ducts dip into the medulla.</p>" }
      ],
      test: [
        q("The renal corpuscle consists of:", "Glomerulus and Bowman's capsule", ["Glomerulus and proximal tubule", "Loop of Henle and DCT", "Afferent arteriole and JGA"], "Renal corpuscle = glomerulus + Bowman's capsule.", 0),
        q("eGFR is estimated from:", "Serum creatinine", ["Urine sodium", "Serum albumin", "Urine glucose"], "eGFR is based on blood creatinine.", 0),
        q("Which arteriole is smaller in diameter?", "Efferent", ["Afferent", "They are equal", "Neither exists in the glomerulus"], "The efferent is narrower, raising glomerular pressure.", 0),
        q("Which layer of the filtration barrier determines glomerular permeability?", "Basement membrane", ["Endothelium", "Podocytes", "Mesangium"], "The basement membrane determines permeability.", 1),
        q("Podocyte foot processes are called:", "Pedicels", ["Fenestrae", "Microvilli", "Cristae"], "Podocyte extensions are pedicels.", 1),
        q("Which cells of the glomerulus are phagocytic and contractile?", "Mesangial cells", ["Podocytes", "Endothelial cells", "Macula densa cells"], "Mesangial cells remove debris and contract.", 1),
        q("The macula densa senses changes in:", "NaCl in the distal convoluted tubule", ["Glucose in the PCT", "Protein in Bowman's space", "Potassium in the bladder"], "The macula densa detects NaCl changes in the DCT.", 2),
        q("Renin is secreted by:", "Juxtaglomerular cells", ["Macula densa", "Podocytes", "Collecting duct cells"], "JG (granular) cells secrete renin.", 2),
        q("Which tubular segment has a fine villous structure and abundant mitochondria?", "Proximal convoluted tubule", ["Loop of Henle", "Collecting duct", "Bowman's capsule"], "PCT cells are built for heavy active reabsorption.", 3),
        q("How many segments make up the renal tubule?", "Four", ["Two", "Three", "Six"], "PCT, loop of Henle, DCT and collecting duct.", 3)
      ],
      apply: [
        q("A child's kidney biopsy shows flattened podocyte foot processes and urine full of protein. Which barrier layer is damaged?", "Visceral layer (podocytes and filtration slits)", ["Fenestrated endothelium only", "Parietal Bowman's capsule", "Collecting duct"], "Podocytes form the filtration slits; their effacement causes proteinuria (minimal change disease is standard teaching).", 1),
        q("A patient becomes hypotensive after hemorrhage. Distal tubule NaCl delivery falls. Which cells sense it and what is released?", "Macula densa senses it; JG cells release renin", ["Podocytes sense it; mesangial cells release ADH", "JG cells sense it; macula densa releases aldosterone", "Collecting duct senses it; podocytes release renin"], "Low NaCl at the macula densa triggers renin from JG cells to raise BP.", 2),
        q("A lab report shows a rising creatinine. Which value calculated from it estimates kidney function?", "eGFR", ["BUN:creatinine ratio", "Urine specific gravity", "Fractional excretion of urea"], "eGFR estimates GFR from serum creatinine.", 0),
        q("A biopsy shows mesangial hyperplasia with increased mesangial matrix. What does this suggest?", "A glomerular disease", ["Normal kidney", "Ureteral obstruction", "Bladder outlet obstruction"], "Mesangial hyperplasia and matrix occur in a number of glomerular diseases.", 1)
      ]
    },
    {
      id: "09-urine-formation",
      title: "9. Urine formation and regulation of urine concentration",
      description: "Describe urine formation and regulation of urine concentration.",
      cards: [
        { title: "Four steps of urine formation", html:
          "<ol><li><b>Filtration</b>: glomerulus makes a protein-free ultrafiltrate in Bowman's space</li><li><b>Reabsorption</b>: tubule → peritubular capillary (back to blood)</li><li><b>Secretion</b>: peritubular capillary → tubule (into urine)</li><li><b>Excretion</b>: collecting duct → minor calyx</li></ol><p>Reabsorbing electrolytes and nutrients keeps the internal environment constant while wastes leave.</p>" },
        { title: "Arteriole tone controls GFR", highYield: true, html:
          "<ul><li>Glomerular filtration pressure is <b>2-3x</b> any other capillary bed</li><li>Both arterioles can constrict or dilate</li></ul><table><tr><th>Change</th><th>GFR</th></tr><tr><td><b>Afferent constricts</b></td><td><b>↓</b></td></tr><tr><td><b>Efferent constricts</b></td><td><b>↑</b></td></tr></table>" +
          "<ul><li>Both arterioles: sympathetic nerves and <b>angiotensin II</b></li><li><b>Shock</b>: strong sympathetic → afferent constriction → renal blood flow and GFR ↓ → urine output falls dramatically</li></ul><p class=\"mnemonic\">Garden hose: pinch before the sprinkler = less spray; pinch after = more pressure, more spray.</p>" },
        { title: "Urine concentration and renal blood flow", highYield: true, html:
          "<p><b>Urine concentration depends on three factors:</b></p><ol><li>Osmolarity of the medullary interstitial fluid</li><li><b>ADH</b></li><li>The action of ADH on the <b>collecting tubule</b> cells</li></ol>" +
          "<p><b>Renal blood flow:</b> 1000-1300 mL/min = <b>20-25% of cardiac output</b>. <b>Intrinsic</b> (autoregulation, local hormones) and <b>extrinsic</b> (sympathetic nerves, circulating hormones) feedback keep blood flow and GFR constant despite BP changes.</p>" }
      ],
      test: [
        q("Which step of urine formation happens at the glomerulus?", "Filtration", ["Reabsorption", "Secretion", "Excretion"], "The glomerulus filters blood into an ultrafiltrate.", 0),
        q("Reabsorption moves substances:", "From the tubule into the peritubular capillaries", ["From the capillaries into the tubule", "From the bladder into the ureter", "From Bowman's space into the glomerulus"], "Reabsorption returns substances to the blood.", 0),
        q("Constriction of the efferent arteriole causes GFR to:", "Increase", ["Decrease", "Stay the same", "Fall to zero"], "Outflow constriction raises glomerular pressure.", 1),
        q("Constriction of the afferent arteriole causes GFR to:", "Decrease", ["Increase", "Stay the same", "Double"], "Inflow constriction lowers glomerular pressure.", 1),
        q("Both renal arterioles respond to which vasoactive hormone named on the slide?", "Angiotensin II", ["ADH", "Aldosterone", "Insulin"], "Angiotensin II acts on both arterioles.", 1),
        q("Which three factors set urine concentration?", "Medullary osmolarity, ADH and ADH's action on collecting tubules", ["GFR, renin and aldosterone", "Bladder size, urethral length and fluid intake", "Glomerular pressure, PCT length and urea"], "The slide lists medullary osmolarity, ADH and its collecting tubule action.", 2),
        q("Renal blood flow is about what percentage of cardiac output?", "20-25%", ["5%", "10%", "40-50%"], "1000-1300 mL/min is 20-25% of cardiac output.", 2),
        q("Sympathetic nerves and circulating hormones are what type of renal blood flow control?", "Extrinsic", ["Intrinsic", "Autoregulatory", "Local"], "Extrinsic = sympathetic nervous system and circulating hormones.", 2)
      ],
      apply: [
        q("A trauma patient in hemorrhagic shock has almost no urine output. What is the mechanism?", "Sympathetic afferent arteriole constriction lowers renal blood flow and GFR", ["Efferent constriction raises GFR", "ADH stops working", "The bladder sphincter closes"], "Strong sympathetic stimulation constricts the afferent arteriole, so GFR and urine output fall.", 1),
        q("A runner is dehydrated and makes scant, dark urine. Which mechanism concentrates it?", "ADH acting on the collecting tubules with a concentrated medulla", ["Increased GFR", "Erythropoietin release", "Efferent arteriole dilation"], "ADH on the collecting tubules, with a salty medulla, concentrates urine.", 2),
        q("A patient takes ibuprofen while dehydrated and her creatinine rises. Prostaglandins normally dilate the afferent arteriole. What did the NSAID do?", "Allowed afferent constriction, lowering GFR", ["Dilated the efferent arteriole, raising GFR", "Blocked ADH", "Increased renal blood flow"], "Losing afferent dilation lowers glomerular pressure and GFR (prostaglandin role is standard teaching).", 1),
        q("A patient's BP drops from 130/80 to 110/70 but his GFR stays the same. Why?", "Intrinsic autoregulation keeps renal blood flow and GFR constant", ["The kidney ignores BP", "GFR only depends on ADH", "Urine flow is independent of blood flow"], "Feedback mechanisms keep GFR constant despite BP changes.", 2)
      ]
    },
    {
      id: "10-renal-disorder-pathophysiology",
      title: "10. Pathophysiology: glomerular disease, pyelonephritis and nephrolithiasis",
      description: "Discuss the pathophysiology of the renal disorders mentioned (nephritic and nephrotic syndrome, pyelonephritis, and nephrolithiasis).",
      cards: [
        { title: "Categories of renal disease and glomerular injury", html:
          "<p><b>Major categories:</b> glomerular, tubulointerstitial, cystic, obstructive, malignant, acute renal injury, CKD, lower tract and bladder.</p>" +
          "<table><tr><th>Glomerular injury</th><th>Examples</th></tr><tr><td><b>Immunologic</b></td><td>Antibodies vs fixed GBM antigens, or circulating antigen-antibody complexes</td></tr>" +
          "<tr><td><b>Non-immunologic</b></td><td>Metabolic (DM), hemodynamic (HTN), toxic (drugs, chemicals)</td></tr><tr><td><b>Hereditary</b></td><td>Alport syndrome</td></tr></table>" +
          "<p>Glomerular disorders break the <b>semipermeable</b> membrane: nephritic and nephrotic syndrome.</p>" },
        { title: "Pyelonephritis", highYield: true, html:
          "<ul><li>Infection of the <b>kidney parenchyma and renal pelvis</b>; acute or chronic; a <b>tubulointerstitial</b> disorder</li><li>Gram negative: <b>Escherichia coli</b> (most), Proteus, Klebsiella, Enterobacter, Pseudomonas</li></ul>" +
          "<table><tr><th>Ascending (common)</th><th>Hematogenous</th></tr><tr><td>Incompetent vesicoureteral orifice, downstream obstruction; flaccid bladder (spinal cord injury, diabetic neurogenic bladder)</td><td>Septicemia or infective endocarditis; usually immunocompromised</td></tr></table>" },
        { title: "Nephrolithiasis", highYield: true, html:
          "<ul><li><b>Third</b> most common urinary tract disorder (after UTI and prostate)</li><li>Causes: ↑ blood/urine stone components; anatomic changes; metabolic/endocrine; diet and gut absorption; UTIs</li><li>Stones need a <b>nidus</b> + urine that supports crystallization; driven by component concentration, ability to complex, and lack of inhibitors</li></ul>" +
          "<table><tr><th>Stone</th><th>%</th></tr><tr><td><b>Calcium oxalate</b></td><td><b>70</b></td></tr><tr><td>Calcium phosphate</td><td>10</td></tr><tr><td>Uric acid</td><td>9</td></tr><tr><td>Struvite</td><td>6</td></tr><tr><td>Cystine</td><td>5</td></tr></table>" }
      ],
      test: [
        q("Alport syndrome causes glomerular injury by which mechanism?", "Hereditary", ["Immunologic", "Hemodynamic", "Toxic"], "Alport is the hereditary example.", 0),
        q("Hypertension injures glomeruli by which mechanism?", "Hemodynamic (non-immunologic)", ["Immunologic", "Hereditary", "Infectious"], "HTN is a hemodynamic, non-immunologic cause.", 0),
        q("Which is a tubulointerstitial disorder?", "Pyelonephritis", ["Nephrotic syndrome", "Alport syndrome", "Polycystic kidney disease"], "Pyelonephritis is listed under tubulointerstitial disorders.", 1),
        q("Which route of pyelonephritis is most common?", "Ascending from the lower urinary tract", ["Hematogenous", "Lymphatic", "Direct extension from the liver"], "Ascending infection is the usual route (standard teaching; the slide lists both).", 1),
        q("Which stone type is most common?", "Calcium oxalate", ["Struvite", "Uric acid", "Cystine"], "Calcium oxalate is about 70% of stones.", 2),
        q("What percentage of stones are struvite?", "About 6%", ["About 70%", "About 30%", "Under 1%"], "The slide lists struvite at 6%.", 2),
        q("Which is a stone-forming factor on the slide?", "Lack of substances that inhibit stones", ["Low urine concentration", "High urine flow", "Excess stone inhibitors"], "A lack of inhibitors favors stone formation.", 2)
      ],
      apply: [
        q("A 25-year-old woman has dysuria, then fever and CVA tenderness; culture grows a gram-negative rod. Most likely organism and route?", "Escherichia coli, ascending", ["Staphylococcus aureus, hematogenous", "Candida, ascending", "Streptococcus, lymphatic"], "Gram-negative organisms, mainly Escherichia coli, ascending from the bladder.", 1),
        q("An IV drug user with endocarditis develops a kidney infection. How did it most likely reach the kidney?", "Hematogenous spread", ["Ascending from the bladder", "Direct spread from the colon", "Sexual transmission"], "Endocarditis seeds the kidney through the blood.", 1),
        q("A man with T6 spinal cord injury and a flaccid bladder has recurrent pyelonephritis. What is the mechanism?", "Poor bladder emptying allows ascending infection", ["Hematogenous seeding from the lungs", "Immune complex deposition", "Calcium oxalate stones always"], "A flaccid bladder after spinal cord injury predisposes to ascending infection.", 1),
        q("A patient passes a stone; analysis is not back yet. Statistically, what is it most likely made of?", "Calcium oxalate", ["Uric acid", "Cystine", "Struvite"], "About 70% of stones are calcium oxalate.", 2),
        q("A patient with long-standing type 2 diabetes develops proteinuria. Which mechanism of glomerular injury applies?", "Non-immunologic metabolic injury", ["Immunologic anti-GBM", "Hereditary", "Infectious"], "Diabetes injures the glomerulus metabolically (non-immunologic).", 0)
      ]
    }
  ];
})();
