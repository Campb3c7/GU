/* Brain maps: GU Anatomy & Physiology (Palmer), 108 slides, 11 LOs. Facts are from the deck; anything else is marked
   "(standard teaching)". Map ids and box positions are progress keys: add boxes at the END of a kids list. */
(function () {
  "use strict";
  var N = BrainMaps.N;

  BrainMaps.lecture("gu-nephrology", {
    id: "gu-anatomy-physiology",
    title: "GU Anatomy & Physiology",
    short: "Anatomy & Phys",
    by: "Palmer",
    slides: 108,
    maps: [

      /* ------------------------------------------------------------ whole lecture */
      {
        id: "big", title: "The whole lecture on one page", icon: "🧠", lo: ["All LOs"], layout: "tree",
        ask: "How do the bones, the plumbing, the nephron and the diseases fit into one story?",
        tree: N("GU anatomy in one story", { i: "🗺️", d: "The pelvis is the container; the urinary tract is the plumbing that runs through it; the nephron is the factory that makes the urine; the diseases are what happens when a part of that chain breaks. Boxes with ↗ have their own map." }, [
          N("The pelvis: the bowl", { i: "🦴", a: "it all sits in", go: "pelvis", l: ["girdle", "inlet / outlet", "pelvic diaphragm", "peritoneum"], d: "Bones form the walls, the pelvic diaphragm forms the floor, and the peritoneum drapes over the top of the organs.", s: "2-17" }, [
            N("Kidney makes urine", { i: "🫘", a: "high in the abdomen, the", go: "kidney", d: "Retroperitoneal at T12-L3. Inside, more than a million nephrons filter blood and adjust the filtrate into urine.", s: "19-24, 83" }, [
              N("Nephron: filter → adjust", { i: "🧪", vs: true, a: "the working unit is the", go: "nephron", d: "The renal corpuscle (glomerulus + Bowman's capsule) filters; the tubule reabsorbs what the body needs and secretes waste.", s: "83-100",
                j: N("When a piece breaks: renal disease", { i: "⚠️", k: "bad", a: "if it fails", go: "disease", l: ["nephritic / nephrotic", "pyelonephritis", "stones"], d: "Glomerular disease damages the filter; pyelonephritis infects the parenchyma; stones crystallize out of the urine.", s: "101-107" }) }, [
                N("Filtration at the glomerulus", { i: "🫧", col: "blue", go: "nephron", d: "A high-pressure capillary tuft between two arterioles pushes protein-free plasma through a 3-layer barrier.", s: "85-89" }),
                N("Tubule + ADH set the final urine", { i: "💧", col: "teal", go: "urine", d: "Reabsorption, secretion and ADH acting on the collecting duct decide how much water and salt leave.", s: "93-99" })
              ]),
              N("Ureter → bladder → urethra", { i: "🚰", a: "urine drains down the", go: "plumbing", d: "Ureters carry urine to the bladder through a one-way flap valve; the bladder stores it; the urethra lets it out.", s: "25-42" }, [
                N("Bladder control: SNS holds, PNS empties", { i: "🎛️", a: "the nerves decide", go: "bladder-nerves", d: "Sympathetic tone relaxes the detrusor and tightens the internal sphincter (storage); parasympathetic does the reverse (voiding).", s: "33-35" })
              ])
            ]),
            N("Reproductive organs", { i: "🧬", a: "and in the same bowl", vs: true, d: "The male tract shares the urethra with the urinary tract; the female external genitalia surround the urethral and vaginal openings.", s: "43-81" }, [
              N("Male: the sperm's route", { i: "♂️", col: "blue", go: "male", d: "Testis → epididymis → vas deferens → ejaculatory duct → urethra, picking up fluid from three glands on the way.", s: "43-64" }),
              N("Female: external genitalia", { i: "♀️", col: "pink", go: "female", d: "Mons, labia, clitoris and the vestibule with its glands and openings.", s: "65-81" })
            ])
          ])
        ])
      },

      /* ------------------------------------------------------------ LO 1-3 */
      {
        id: "pelvis", title: "The pelvis: girdle, inlet/outlet, floor", icon: "🦴", lo: ["LO 1", "LO 2", "LO 3"], layout: "spine",
        ask: "What does the pelvic girdle do, where are its two openings, and what closes the bottom?",
        center: "Pelvic girdle", centerI: "🦴", centerS: "2-4",
        centerD: "A basin-shaped ring of bones that connects the spine to the legs. Two hip bones (each = ilium + ischium + pubis fused) meet the sacrum at the SI joints and each other at the pubic symphysis.",
        branches: [
          N("Jobs of the girdle", { i: "🏋️", col: "gold", rail: true, s: "2-3" }, [
            N("Bear upper-body weight (sitting, standing)", { s: "2" }),
            N("Transfer weight: axial skeleton → legs", { d: "That is what lets you stand and walk.", s: "2" }),
            N("Anchor muscles of motion, posture and the abdominal wall", { s: "2" }),
            N("Contain + protect pelvic viscera, with an exit via the perineum", { s: "3" }),
            N("Support abdominopelvic viscera and the pregnant uterus", { s: "3" })
          ]),
          N("Two levels split by the pelvic brim", { i: "📏", col: "blue", vs: true, d: "The brim (sacral promontory → arcuate line → pectineal line → pubic crest) divides the pelvis into an upper and a lower part.", s: "5-7" }, [
            N("Greater (false) pelvis", { a: "above the brim", d: "Upper part; holds abdominal organs.", s: "5" }),
            N("Lesser (true) pelvis", { a: "below the brim", d: "Lower part; holds the bladder, uterus and rectum.", s: "5" })
          ]),
          N("Inlet vs outlet", { i: "⭕", col: "teal", vs: true, d: "The inlet is the top opening (abdomen ↔ pelvis); the outlet is the bottom opening, closed by the pelvic floor.", s: "6" }, [
            N("Inlet = the brim", { a: "top door", l: ["sacral promontory + ala", "arcuate line", "pectineal line", "pubic crest"], d: "A flat plane that separates the pelvic cavity from the abdominal cavity.", s: "6" }),
            N("Outlet = diamond at the bottom", { a: "bottom door", l: ["pubic arch (front)", "ischial tuberosities (sides)", "sacrotuberous lig. (back-side)", "coccyx tip"], s: "6" })
          ]),
          N("Male vs female pelvis", { i: "⚖️", col: "violet", vs: true, d: "The female pelvis is built for childbirth: wider and rounder with a wide arch. Quick check on a picture: male arch fits about two fingers, female fits the whole hand.", s: "9-10" }, [
            N("Male", { col: "blue", l: ["thick, heavy", "deep greater, narrow lesser", "heart-shaped inlet", "arch &lt; 70°"], s: "10" }),
            N("Female", { col: "pink", l: ["thin, light", "shallow greater, wide lesser", "round, wide inlet", "arch &gt; 80°"], s: "10" })
          ]),
          N("The floor: pelvic diaphragm", { i: "🥣", col: "green", d: "Muscle + fascia closing the outlet into a bowl-like pelvic floor; the bones form the walls and the inlet is the top.", s: "11-13" }, [
            N("Walls and floor muscles", { a: "made of", rail: true, s: "12-13" }, [
              N("Piriformis: posterolateral wall", { s: "12" }),
              N("Obturator internus: lateral wall", { s: "12" }),
              N("Levator ani: the floor", { k: "key", l: ["puborectalis", "pubococcygeus", "iliococcygeus"], d: "Three parts, all named for where they run: pubis → rectum, pubis → coccyx, ilium → coccyx.", s: "12-13" }),
              N("Coccygeus: posterior floor", { s: "12-13" })
            ])
          ]),
          N("Peritoneum drapes, doesn't line", { i: "🧣", col: "orange", go: "peritoneum", d: "It comes down from the abdomen but never reaches the pelvic floor; it reflects over the tops of the organs and makes pouches.", s: "14-17" })
        ]
      },

      /* ------------------------------------------------------------ LO 3 peritoneum */
      {
        id: "peritoneum", title: "The peritoneum and its pouches", icon: "🧣", lo: ["LO 3"], layout: "tree",
        ask: "Why does the peritoneum make different pouches in men and women, and what is special about the ovary?",
        tree: N("Parietal peritoneum comes down from the abdomen", { i: "🧣", d: "It continues into the pelvic cavity but does NOT reach the floor of the cavity.", s: "14" }, [
          N("Reflects over the TOP of the pelvic organs", { a: "so it", d: "It covers only the superior surface and some lateral surfaces of the pelvic viscera, then folds onto the next organ.", s: "14" }, [
            N("Folds → pouches between organs", { a: "each fold dips into a", vs: true, d: "Where it dips between two organs it forms a pouch, and the organs differ by sex, so the pouches differ too.", s: "14-17" }, [
              N("Male", { col: "blue", l: ["rectovesical pouch"], d: "Only one dip: between bladder and rectum.", s: "15" }),
              N("Female", { col: "pink", l: ["vesicouterine pouch", "rectouterine pouch (Douglas)"], d: "The uterus sits between bladder and rectum, so there are two dips. The rectouterine pouch is the lowest point of the female peritoneal cavity (standard teaching).", s: "16-17" })
            ])
          ]),
          N("Uterine tubes open INTO the cavity", { a: "the one exception", k: "key", d: "The only opening of the peritoneal cavity. The ovaries and tubes are wrapped by peritoneum, but the ovary itself is covered by cuboidal epithelium first, not directly by peritoneum.", s: "14" }),
          N("Spaces below the peritoneum", { a: "under it lie", l: ["retropubic space (fat pad)", "puboprostatic / pubovesical lig."], d: "The bladder sits in extraperitoneal fat; only its neck is held by ligaments.", s: "15-16, 27" })
        ])
      },

      /* ------------------------------------------------------------ LO 4-5 kidney */
      {
        id: "kidney", title: "The kidney: where it is and how urine leaves it", icon: "🫘", lo: ["LO 4", "LO 5"], layout: "tree",
        ask: "Trace a drop of urine from the nephron to the ureter: what structures does it pass?",
        tree: [
          N("Kidney (R + L)", { i: "🫘", d: "Both sexes have the same urinary parts: two kidneys, two ureters, one bladder, one urethra.", s: "18-19", l: ["retroperitoneal", "T12-L3", "10-12 cm long"] }, [
            N("Wrapped in layers", { a: "held in place by", rail: true, s: "19" }, [
              N("Perinephric fat: around kidney + adrenal", { s: "19" }),
              N("Renal fascia: around fat, kidney, adrenal, hilum vessels", { d: "Its fibers anchor the kidney to the posterior abdominal wall and blend with the diaphragm above and the ureteral fascia below.", s: "19" })
            ]),
            N("Hilum → renal sinus", { a: "on the medial border", d: "The door: vessels, nerves, lymphatics and the ureter enter and leave here.", s: "21" }),
            N("Cortex outside, medulla inside", { a: "cut it open", vs: true, s: "23" }, [
              N("Cortex", { col: "orange", d: "Holds the glomeruli, convoluted tubules and blood vessels: the filtering part.", s: "23" }),
              N("Medulla = ~18 pyramids", { col: "red", d: "Each pyramid + its cortex = one lobe. Collecting ducts run down the pyramids.", s: "23" })
            ])
          ]),
          N("The urine's exit route", { i: "💧", col: "teal", d: "Collecting ducts perforate the papilla; urine then funnels outward through ever-bigger cups.", s: "21, 23" }, [
            N("Collecting duct", { s: "23" }, [
              N("Renal papilla (pyramid tip)", { a: "opens at the", s: "21, 23" }, [
                N("Minor calyx", { a: "drips into a", d: "Each minor calyx is indented by one papilla: that is where urine is excreted.", s: "21" }, [
                  N("Major calyx (2-3)", { a: "joins into", s: "21" }, [
                    N("Renal pelvis", { a: "joins into", d: "The flattened funnel at the top of the ureter.", s: "21" }, [
                      N("Ureter", { a: "narrows into", go: "plumbing", k: "key", s: "25" })
                    ])
                  ])
                ])
              ])
            ])
          ]),
          N("What the kidney does", { i: "🛠️", col: "violet", go: "jobs", d: "Far more than making urine: fluid, pH, wastes, osmolality, blood pressure, bones and red cells.", s: "24" })
        ]
      },

      /* ------------------------------------------------------------ LO 5 kidney jobs */
      {
        id: "jobs", title: "Seven jobs of the kidney", icon: "🛠️", lo: ["LO 5"], layout: "spine",
        ask: "For each job, what tool does the kidney use, and what goes wrong when it fails?",
        center: "Kidney functions", centerI: "🫘", centerS: "24",
        centerD: "Every job runs through filtering blood and then choosing what to keep, plus hormones the kidney makes or responds to. Lose the kidney and each job fails in its own way.",
        branches: [
          N("Composition + pH of body fluids", { i: "⚗️", col: "blue", d: "By filtering, reabsorbing and eliminating Na⁺, K⁺, Cl⁻ and HCO₃⁻.", s: "24" }, [
            N("Failure → high K⁺, acidosis", { k: "bad", a: "if it fails", d: "Retained potassium and lost bicarbonate handling are classic in kidney failure (standard teaching).", s: "24" })
          ]),
          N("Eliminate wastes + drugs", { i: "🗑️", col: "orange", l: ["urea", "uric acid", "creatinine", "drug metabolites"], s: "24" }, [
            N("Failure → BUN + creatinine rise; drug doses must change", { k: "bad", a: "if it fails", s: "24, 83" })
          ]),
          N("Osmolality of ECF", { i: "💧", col: "teal", d: "Through ADH: more ADH → more water kept → more concentrated urine.", s: "24, 99" }),
          N("Blood pressure", { i: "🩺", col: "red", d: "Through the renin-angiotensin-aldosterone system (renin from the JG cells) and by how much salt and water it lets go.", s: "24, 90" }),
          N("Bones: vitamin D + Ca/PO₄", { i: "🦴", col: "gold", d: "Activates vitamin D and decides whether calcium and phosphate are conserved or eliminated.", s: "24" }, [
            N("Failure → bone disease", { k: "bad", a: "if it fails", d: "Low active vitamin D and retained phosphate disturb calcium balance (standard teaching; CKD lecture).", s: "24" })
          ]),
          N("Red blood cell production", { i: "🩸", col: "pink", d: "The kidney makes erythropoietin, which drives the marrow to make red cells (standard teaching for the cut-off slide line).", s: "24" }, [
            N("Failure → anemia", { k: "bad", a: "if it fails", s: "24" })
          ])
        ]
      },

      /* ------------------------------------------------------------ LO 5 ureter, bladder, urethra */
      {
        id: "plumbing", title: "Ureter → bladder → urethra", icon: "🚰", lo: ["LO 5"], layout: "tree",
        ask: "Where does urine get stuck, what stops it flowing backward, and how do the male and female urethras differ?",
        tree: N("Ureters (25-30 cm)", { i: "🚰", d: "Muscular, retroperitoneal tubes from the renal pelvis, over the pelvic brim at the common iliac bifurcation, down the lateral pelvic walls to the bladder.", s: "25-26" }, [
          N("Three narrow spots", { a: "on the way there are", k: "key", l: ["ureteropelvic junction", "crossing the iliac vessels / pelvic brim", "entry into the bladder wall"], d: "These normal sites of relative constriction are where kidney stones tend to lodge (standard teaching).", s: "26" }),
          N("Enters the bladder obliquely", { a: "at the bottom", d: "It tunnels into the inferior posterolateral wall at an angle, inferomedially.", s: "25" }, [
            N("One-way flap valve", { a: "which makes a", k: "good", d: "Filling pressure squeezes the tunnel shut, so urine can't go back up toward the kidney in most people.", s: "25" }, [
              N("Valve fails → reflux → ascending pyelonephritis", { k: "bad", a: "if incompetent", go: "disease", d: "An incompetent vesicoureteral orifice is the most common cause of ascending kidney infection.", s: "105" })
            ])
          ]),
          N("Urinary bladder: stores urine", { a: "empties into the", i: "🎈", d: "Hollow muscular organ behind the pubic bones (retropubic space between). Mostly loose in fat; only the neck is fixed by ligaments (puboprostatic in men, pubovesical in women).", s: "27-29" }, [
            N("The wall and the trigone", { a: "inside", rail: true, s: "30-32" }, [
              N("Detrusor: smooth muscle wall", { d: "Contracts to raise bladder pressure → urination.", s: "30, 32" }),
              N("Rugae: mucosal folds", { d: "Best seen when the bladder is empty; they flatten as it fills.", s: "30" }),
              N("Trigone: between the 2 ureter openings + the urethral opening", { k: "key", d: "Smooth mucosa, very sensitive to stretch: this is where the sense of urge comes from.", s: "30-31" }),
              N("Internal urethral sphincter: involuntary", { d: "Circular smooth muscle at the bladder neck that keeps the outlet closed.", s: "30, 32" })
            ]),
            N("Urethra", { a: "out through the", vs: true, s: "36-42" }, [
              N("Male: 4 segments, urine + semen", { col: "blue", go: "male", l: ["intramural (pre-prostatic)", "prostatic: ejaculatory + prostatic ducts open here", "membranous: through the external sphincter; Cowper glands", "spongy: base of penis → tip of glans"], d: "Long and shared with the reproductive tract.", s: "36-39" }),
              N("Female: ~4 cm, urine only", { col: "pink", l: ["behind the pubic symphysis", "in front of the vagina", "opens in the vestibule"], d: "Short and straight; passes the pelvic diaphragm, external sphincter and perineal membrane. Its shortness is why women get more UTIs (standard teaching).", s: "40-42" })
            ])
          ])
        ])
      },

      /* ------------------------------------------------------------ bladder nerves */
      {
        id: "bladder-nerves", title: "Who controls the bladder: SNS vs PNS", icon: "🎛️", lo: ["LO 5"], layout: "tree",
        ask: "Which system lets the bladder fill, which one empties it, and what does each do to the detrusor and the sphincter?",
        tree: N("Micturition reflex", { i: "🎛️", d: "The bladder is run by autonomic pathways: a balance between sympathetic (store) and parasympathetic (empty).", s: "33" }, [
          N("Two opposite systems", { vs: true, a: "balanced by", s: "34-35" }, [
            N("Sympathetic: STORE", { col: "blue", i: "🛑", d: "Fibers from the lower thoracic + upper lumbar cord via the superior and inferior hypogastric plexus.", s: "34" }, [
              N("Detrusor relaxes", { a: "so the", d: "The wall stretches without raising pressure.", s: "34" }, [
                N("Internal sphincter contracts", { a: "while the", d: "Outlet shut: the bladder fills.", s: "34" }, [
                  N("Bladder fills quietly", { k: "good", s: "34" })
                ])
              ])
            ]),
            N("Parasympathetic: EMPTY", { col: "green", i: "🚽", d: "Fibers from the sacral segments.", s: "35" }, [
              N("Stretch signal via visceral afferents", { a: "bladder full →", d: "The full bladder triggers the micturition reflex.", s: "35" }, [
                N("Detrusor contracts + internal sphincter relaxes", { a: "so the", s: "35" }, [
                  N("Urination", { k: "good", s: "35" })
                ])
              ])
            ])
          ]),
          N("Memory hook", { a: "remember", k: "key", d: "Parasympathetic = Pee; Sympathetic = Storage (standard mnemonic). Lose the sacral parasympathetic input (spinal cord injury, diabetic neuropathy) and the bladder becomes flaccid: a set-up for ascending infection.", s: "105" })
        ])
      },

      /* ------------------------------------------------------------ LO 6 male */
      {
        id: "male", title: "Male tract: the sperm's route and what is added", icon: "♂️", lo: ["LO 6"], layout: "tree",
        ask: "Name every structure a sperm passes from testis to tip, and which gland adds which fluid.",
        tree: [
          N("Testis", { i: "🥚", d: "Paired glands that make sperm AND testosterone. Blood from the testicular artery; drainage through the pampiniform plexus.", s: "44, 46" }, [
            N("Efferent ductules (12-14)", { a: "sperm leave through", s: "45" }, [
              N("Epididymis: head → body → tail", { a: "into the", d: "Coiled tube on the back of the testis: stores and matures sperm.", s: "45-46" }, [
                N("Vas (ductus) deferens", { a: "the tail continues as", d: "Thick muscular wall, thin lumen: feels like a cord. Main part of the spermatic cord; enters the abdomen through the inguinal canal, crosses the external iliac vessels, runs retroperitoneally on the pelvic wall.", s: "49" }, [
                  N("Ejaculatory duct", { a: "joins the seminal vesicle duct =", k: "key", s: "49, 56" }, [
                    N("Prostatic urethra", { a: "opens into the", s: "36" }, [
                      N("Membranous urethra", { a: "through the external sphincter", s: "37" }, [
                        N("Spongy urethra → external meatus", { a: "then the", d: "Runs in the corpus spongiosum from the base of the penis to the tip of the glans.", s: "37, 63" })
                      ])
                    ])
                  ])
                ])
              ])
            ])
          ]),
          N("Fluids added on the way", { i: "🧴", col: "teal", rail: true, d: "Three glands, three jobs.", s: "56-62" }, [
            N("Seminal vesicles: thick alkaline fuel + coagulant", { d: "~5 cm, between bladder and rectum, above the prostate. The fluid gives sperm energy.", s: "56-57" }),
            N("Prostate: ~20% of semen", { d: "Walnut-sized, surrounds the urethra; 2/3 glandular, 1/3 fibromuscular to squeeze the fluid out. Posterior surface felt on rectal exam.", s: "58" }),
            N("Bulbourethral (Cowper): pre-ejaculate lubricant", { d: "Pea-sized, inside the external sphincter beside the membranous urethra; ducts open into the spongy urethra.", s: "61" })
          ]),
          N("Spermatic cord", { i: "🧵", col: "violet", d: "Runs from the deep inguinal ring through the canal and out the superficial ring to the scrotum; suspends the testis.", s: "50-55" }, [
            N("Three coverings = three abdominal layers", { a: "as the testis descends it takes", k: "key", rail: true, s: "51" }, [
              N("Internal spermatic fascia ← transversalis fascia", { s: "51" }),
              N("Cremasteric fascia ← internal oblique", { s: "51" }),
              N("External spermatic fascia ← external oblique aponeurosis", { s: "51" })
            ]),
            N("Contents", { a: "inside it", l: ["vas deferens", "testicular a.", "a. of vas", "cremasteric a.", "pampiniform plexus", "sympathetic fibers", "genital br. genitofemoral n.", "lymphatics"], s: "52" }),
            N("Tunica vaginalis", { a: "the peritoneal pouch it drags down", d: "The processus vaginalis normally closes before birth and becomes the tunica vaginalis around the testis. If it stays open: hernia or hydrocele (standard teaching).", s: "53" }),
            N("Inguinal canal: a weak spot", { a: "it passes through the", k: "bad", d: "About 4 cm, oblique, above the medial half of the inguinal ligament; carries the round ligament in women. Hernias happen here.", s: "54-55" })
          ]),
          N("Scrotum + penis", { i: "🧩", col: "orange", rail: true, s: "47, 63" }, [
            N("Scrotum: skin + dartos", { d: "Dartos muscle contracts in cold or during coitus, shrinking the scrotum to protect the testes. A septum divides it; the raphe marks the fusion line.", s: "47" }),
            N("Penis: 2 corpora cavernosa + 1 corpus spongiosum", { d: "The spongiosum holds the urethra and expands into the glans, where the meatus opens. Parts: root, body, glans.", s: "63-64" })
          ])
        ]
      },

      /* ------------------------------------------------------------ LO 7 female */
      {
        id: "female", title: "Female external genitalia", icon: "♀️", lo: ["LO 7"], layout: "spine",
        ask: "What lies inside the vestibule, in what order front to back, and which glands open where?",
        center: "Vulva", centerI: "♀️", centerS: "65, 67",
        centerD: "The external genitalia frame the vestibule, the space that holds the urethral and vaginal openings and the gland ducts.",
        branches: [
          N("Outer folds", { i: "🌸", col: "pink", rail: true, s: "66-69" }, [
            N("Mons pubis", { d: "Fat pad in front of the pubic symphysis; grows at puberty, shrinks after menopause; pubic hair is a secondary sex sign.", s: "66" }),
            N("Labia majora", { d: "Hairy, fatty skin folds that indirectly protect the openings. The round ligament ends here after leaving the inguinal canal.", s: "68" }),
            N("Labia minora", { d: "Hairless folds that directly enclose the vestibule; they form the prepuce and frenulum of the clitoris. Many nerve endings.", s: "69" })
          ]),
          N("Front to back in the vestibule", { i: "⬇️", col: "blue", d: "Order from top to bottom when you examine her (standard way to remember slides 72, 79-80).", s: "72, 79-80" }, [
            N("Clitoris", { a: "first", d: "Root (crura on the pubic rami, under ischiocavernosus) → body (corpora cavernosa, hung by a suspensory ligament) → glans (under the prepuce).", s: "70-71" }, [
              N("Urethral orifice", { a: "2-3 cm behind it", d: "Small opening just in front of the anterior vaginal wall; Skene duct openings beside it.", s: "72, 80" }, [
                N("Vaginal orifice", { a: "then the", d: "At the back of the vestibule; the hymen partly closes it.", s: "79" })
              ])
            ])
          ]),
          N("Glands: who lubricates where", { i: "💧", col: "teal", vs: true, s: "75-78" }, [
            N("Lesser vestibular (Skene)", { a: "front", d: "Beside the urethra, in front of the vaginal orifice; ducts open between the urethral and vaginal openings.", s: "77-78" }),
            N("Greater vestibular (Bartholin)", { a: "back", d: "At the posterior end of the vaginal orifice; open on the side of the labia minora; covered by bulbospongiosus.", s: "75-76" })
          ]),
          N("Erectile tissue = male look-alikes", { i: "🔁", col: "violet", rail: true, d: "Same embryo parts, different adult shape.", s: "70, 73" }, [
            N("Clitoris body ↔ corpora cavernosa of the penis", { s: "70" }),
            N("Bulbs of the vestibule ↔ bulb of the penis", { d: "Paired erectile masses beside the vaginal orifice that don't meet at the midline; covered by bulbospongiosus.", s: "73" })
          ])
        ]
      },

      /* ------------------------------------------------------------ LO 8-9 nephron */
      {
        id: "nephron", title: "The nephron: blood in, filtrate out", icon: "🧪", lo: ["LO 8", "LO 9"], layout: "tree",
        ask: "Follow the blood and the filtrate through one nephron: what makes the glomerulus a high-pressure filter?",
        tree: [
          N("Afferent arteriole", { i: "🩸", col: "red", d: "Blood in.", s: "85" }, [
            N("Glomerulus (inside Bowman's capsule)", { a: "feeds the", k: "key", d: "A capillary tuft between TWO arterioles. The efferent is narrower than the afferent, so pressure builds: the highest-pressure capillary bed in the body.", s: "85" }, [
              N("3-layer filtration barrier", { a: "plasma is pushed through a", rail: true, s: "86-88" }, [
                N("1 Fenestrated endothelium", { d: "Big pores: lets lots of fluid through, holds back blood cells; has water channels for fast flow.", s: "86" }),
                N("2 Basement membrane", { k: "key", d: "Collagen + glycoprotein mesh: THIS layer sets permeability and keeps plasma proteins out.", s: "87" }),
                N("3 Podocytes (visceral Bowman's layer)", { d: "Foot processes (pedicels) wrap the capillaries; the filtration slits between them let filtrate into Bowman's space.", s: "88" })
              ]),
              N("Efferent arteriole", { a: "blood leaves by the", s: "85" }, [
                N("Peritubular capillaries", { a: "then wraps the tubule as", d: "Where reabsorption and secretion trade between blood and tubule.", s: "85, 98" })
              ])
            ]),
            N("Support cells", { a: "around it", col: "violet", rail: true, s: "89-90" }, [
              N("Mesangial cells", { d: "Prop up capillaries where endothelium + BM don't fully wrap them, clear debris (phagocytic) and contract to change flow. Intra- and extra-glomerular types.", s: "89" }),
              N("JGA: macula densa + JG cells + extraglomerular mesangium", { k: "key", d: "Regulates renal blood flow and GFR; the JG cells secrete renin.", s: "90-91" })
            ])
          ]),
          N("Filtrate path: the tubule", { i: "💧", col: "teal", d: "One layer of epithelium on a basement membrane; cell shape matches the job.", s: "93" }, [
            N("Proximal convoluted tubule", { d: "Microvilli for surface area + many mitochondria for active transport: the big reabsorber.", s: "93" }, [
              N("Loop of Henle (down, then up)", { d: "Few mitochondria, little metabolic activity in its thin parts.", s: "93" }, [
                N("Distal convoluted tubule", { s: "93" }, [
                  N("Collecting duct", { d: "Where ADH acts to set the final concentration.", s: "93, 99" }, [
                    N("Minor calyx: excretion", { k: "good", s: "94" })
                  ])
                ])
              ])
            ])
          ]),
          N("GFR = fluid filtered by all glomeruli per minute", { i: "📊", col: "gold", d: "Over a million nephrons per kidney. eGFR estimates it from serum creatinine: it tells how well the kidneys work.", s: "83" })
        ]
      },

      /* ------------------------------------------------------------ LO 10 urine */
      {
        id: "urine", title: "Making urine and controlling GFR", icon: "💧", lo: ["LO 10"], layout: "spine",
        ask: "If the afferent clamps down, what happens to GFR? If the efferent clamps down? And what sets urine concentration?",
        center: "Blood → urine", centerI: "💧", centerS: "94-95",
        centerD: "Four steps: filtration (glomerulus) → reabsorption + secretion (tubules) → excretion (collecting duct into the minor calyx).",
        branches: [
          N("Arteriole tone sets GFR", { i: "🎚️", col: "red", vs: true, d: "Both arterioles can constrict or dilate. Think of the glomerulus as a hose between two taps.", s: "96" }, [
            N("Afferent constricts", { a: "upstream tap", col: "blue", d: "Less blood gets in.", s: "96" }, [
              N("GFR ↓", { k: "bad", s: "96" })
            ]),
            N("Efferent constricts", { a: "downstream tap", col: "orange", d: "Blood backs up inside the glomerulus, pressure rises.", s: "96" }, [
              N("GFR ↑", { k: "good", s: "96" })
            ])
          ]),
          N("Shock: strong sympathetic tone", { i: "🚨", col: "orange", d: "Both arterioles have sympathetic nerves and respond to hormones like angiotensin II.", s: "97" }, [
            N("Afferent arteriole constricts", { a: "so the", s: "97" }, [
              N("Renal blood flow + GFR ↓", { a: "so", s: "97" }, [
                N("Urine output falls dramatically", { k: "bad", d: "The body is protecting the brain and heart at the kidney's expense: the root of prerenal AKI (standard teaching; AKI lecture).", s: "97" })
              ])
            ])
          ]),
          N("Keeping blood flow steady", { i: "⚖️", col: "green", d: "Kidneys get 1000-1300 mL/min, 20-25% of cardiac output, to keep GFR adequate.", s: "100" }, [
            N("Intrinsic + extrinsic feedback", { a: "held constant by", vs: true, s: "100" }, [
              N("Intrinsic", { l: ["autoregulation", "local hormones"], s: "100" }),
              N("Extrinsic", { l: ["sympathetic nerves", "circulating hormones"], s: "100" })
            ])
          ]),
          N("Tubule changes the filtrate", { i: "🔄", col: "teal", vs: true, d: "Along the PCT, loop and DCT the filtrate is reshaped by transport of water and solutes.", s: "98" }, [
            N("Reabsorption", { a: "tubule → blood", d: "From the tubule into the peritubular capillaries.", s: "98" }),
            N("Secretion", { a: "blood → tubule", d: "From the peritubular capillaries into the tubule.", s: "98" })
          ]),
          N("Urine concentration depends on 3 things", { i: "🧂", col: "violet", rail: true, s: "99" }, [
            N("1 Osmolarity of the medullary interstitium", { d: "The salty medulla is what pulls water out of the collecting duct.", s: "99" }),
            N("2 ADH (antidiuretic hormone)", { s: "99" }),
            N("3 ADH acting on collecting-duct cells", { d: "ADH makes the duct water-permeable, so water leaves into the salty medulla and urine concentrates (standard teaching for the mechanism).", s: "99" })
          ])
        ]
      },

      /* ------------------------------------------------------------ LO 11 disease */
      {
        id: "disease", title: "When it breaks: glomerular disease, pyelonephritis, stones", icon: "⚠️", lo: ["LO 11"], layout: "spine",
        ask: "For each disorder, what part of the system fails and how does it get there?",
        center: "Major categories of renal disease", centerI: "⚠️", centerS: "101",
        centerD: "Glomerular, tubulointerstitial, cystic, obstructive, malignant, acute kidney injury, CKD, and lower tract/bladder disorders. This lecture zooms in on three.",
        branches: [
          N("Glomerular disease: the filter breaks", { i: "🫧", col: "blue", d: "The barrier stops being selective: it lets out what it should hold back (blood, protein).", s: "102-103" }, [
            N("Three causes", { a: "caused by", rail: true, s: "102" }, [
              N("Immunologic", { d: "Antibodies against fixed antigens in the GBM, or circulating antigen-antibody complexes that lodge there.", s: "102" }),
              N("Non-immunologic", { l: ["metabolic: DM", "hemodynamic: HTN", "toxic: drugs, chemicals"], s: "102" }),
              N("Hereditary: Alport syndrome", { s: "102" })
            ]),
            N("Nephritic vs nephrotic syndrome", { a: "shows up as", vs: true, d: "The two ways a broken filter presents (details in the Glomerular Disorders lecture).", s: "103" }, [
              N("Nephritic", { col: "red", d: "Inflammation: blood (RBCs, RBC casts) leaks into the urine (standard teaching).", s: "103" }),
              N("Nephrotic", { col: "violet", d: "Podocyte/BM damage: heavy protein loss (standard teaching).", s: "103" })
            ])
          ]),
          N("Pyelonephritis: infected kidney", { i: "🦠", col: "orange", d: "Infection of the kidney parenchyma and renal pelvis; acute or chronic. A tubulointerstitial disorder.", s: "104" }, [
            N("Gram-negative bugs", { a: "usually", l: ["E. coli", "Proteus", "Klebsiella", "Enterobacter", "Pseudomonas"], s: "104" }),
            N("Two routes in", { a: "gets there by", vs: true, s: "104-105" }, [
              N("Ascending (most common)", { col: "orange", rail: true, d: "Up from the lower urinary tract.", s: "105" }, [
                N("Incompetent vesicoureteral valve + downstream obstruction", { s: "105" }),
                N("Flaccid bladder: spinal cord injury, diabetic neurogenic bladder", { s: "105" })
              ]),
              N("Hematogenous", { col: "red", d: "Through the blood: septicemia or infective endocarditis, usually in an immunocompromised patient.", s: "105" })
            ])
          ]),
          N("Nephrolithiasis: stones", { i: "🪨", col: "gray", d: "Third most common urinary tract disorder after UTI and prostate disease.", s: "106" }, [
            N("Recipe for a stone", { a: "forms when there is", rail: true, s: "107" }, [
              N("A nidus to start on", { s: "107" }),
              N("High concentration of stone parts in the urine", { s: "106-107" }),
              N("Parts able to complex", { s: "107" }),
              N("Too few inhibitors", { s: "107" })
            ]),
            N("Risk factors", { a: "pushed by", l: ["high blood/urine stone parts", "anatomic changes", "metabolic/endocrine", "diet + gut absorption", "UTIs"], s: "106" }),
            N("Stone types, most → least common", { a: "ranking", k: "key", l: ["Ca oxalate 70%", "Ca phosphate 10%", "uric acid 9%", "struvite 6%", "cystine 5%"], d: "Calcium stones are about 80% together.", s: "107" })
          ])
        ]
      }
    ]
  });
}());
