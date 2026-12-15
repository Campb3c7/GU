(function ({red:r,gold:y,blue:b,mint:g,lilac:v,ink:k,white:w,path:p,oval:o,label:t,line:l,arrow:a,repeat:N,group:G,ring:R,stop:X,tube:T,dots:D,story}) {
  const show=story("gu-history-physical");
  // Matched sagittal views keep orientation fixed while the meatus moves.
  function outlet(side){
    return p("M52 68H225Q253 56 277 90Q290 113 260 129Q246 140 225 132H52",r,2,"#713f49")+
      p("M225 68Q207 99 225 132",r)+
      T(side===0?"M52 109H280":side>0?"M52 109H168Q192 109 192 132":"M52 109H161Q192 109 192 68",13,b)+
      t(88,46,"Dorsal ↑")+t(88,162,"Ventral ↓")+
      (side?R(192,100+side*32)+a(192,100+side*44,212,100+side*76)+t(252,side>0?190:23,side>0?"Below":"Above",y):R(280,109)+a(293,109,335,109)+t(286,156,"Tip",y));
  }
  const normal=["At the tip",outlet(0),"Follow the blue urethra to the gold circle. In this side view the top faces the abdomen and the underside faces the scrotum."];
  show("hypospadias","Which side is hypo?","Ventral, toward the scrotum. The stream may point down and the shaft may curve downward.","Refer to pediatric urology before circumcision. Repair may use foreskin tissue.",
    ["Hypospadias",outlet(1),"The urethral folds fail to fuse completely underneath. Urine exits short of the tip, anywhere from the glans to the perineum."],normal);
  show("epispadias","Why ask about continence?","A proximal defect can involve the bladder neck and weaken outlet control.","Assess for bladder exstrophy and refer to pediatric urology for reconstruction.",
    ["Epispadias",outlet(-1),"Abnormal development leaves the urethra open on the dorsal surface. Look for a groove on top."],
    ["Compare hypo",outlet(1),"Keep the orientation fixed. Hypospadias opens on the opposite, ventral surface."],normal);
  const descent=h=>p("M65 27Q53 111 139 128C116 205 244 205 221 128Q306 110 295 27",r,3,"#482f3c")+
    T("M115 40Q115 95 160 124L160 156",23,v)+o(200,157,14,18,g)+o(h?125:160,h?86:157,14,18,y)+
    t(213,42,"Abdomen")+t(231,83,"Inguinal canal",v)+l(151,80,174,80,v)+t(180,203,"Scrotum")+(h?a(131,109,156,146):"");
  show("cryptorchidism","What distinguishes a retractile testis?","It can be brought into the scrotum and stays temporarily without tension.","Refer if still undescended at 6 months corrected age. Early orchiopexy helps preserve fertility. Cancer risk persists.",
    ["Descent stalls",descent(true),"The gold testis stops in the canal. One side of the scrotum feels empty. A retained testis may also be abdominal."],
    ["Scrotal position",descent(false),"The cooler scrotal environment supports germ cells. Prolonged exposure to body heat can impair sperm production."]);
  const skin=p("M30 95H330V163H30",r,1,"#663847")+l(30,95,330,95,r,6)+N(12,i=>o(42+i*25,147,6,4,"#be7476"));
  const ulcer=skin+p("M117 88Q130 143 180 143T243 88",r,7,k)+p("M126 107Q180 164 234 107",y,3)+t(180,49,"Firm, clean-based ulcer",y)+a(180,59,180,115);
  const blister=skin+N(4,i=>o(120+i*39,88-i%2*10,17,19,"#33627a",b))+t(180,36,"Grouped fluid pockets",b);
  const wart=skin+N(6,i=>o(125+i*22,83,15,25+i%3*10,"#9b5364",r))+t(180,25,"Papillary growth",r);
  show("syphilis","Does a healed chancre mean cure?","No. Infection can disseminate and later cause a rash involving palms and soles.","Test with syphilis serology. Early uncomplicated disease is treated with IM benzathine penicillin G.",
    ["Primary",ulcer,"Treponema pallidum enters through a small break. A papule ulcerates at the entry site, classically forming a single painless, indurated chancre."],
    ["Contrast HSV",blister,"Herpes more often begins with painful grouped vesicles. Appearance alone cannot confirm either infection."]);
  show("genital-herpes","Why can blisters return at the same site?","HSV persists in sensory ganglia and can travel back down the nerve.","Swab fresh lesions for HSV NAAT. Acyclovir or valacyclovir limits replication and can suppress recurrences.",
    ["Vesicles",blister,"HSV injures epithelial cells. Fragile vesicles rupture into shallow, painful ulcers, often after tingling or burning."],
    ["Latency",skin+T("M103 120Q196 183 263 61",10,y)+o(264,54,20,19,v)+D(258,50,4,k,3,10,2)+a(234,68,128,112)+t(252,23,"Sensory ganglion",v)+t(105,185,"Return to skin",y),"The virus remains dormant in a neuron between outbreaks. Reactivation sends virus back to skin. Shedding can occur without sores."]);
  show("genital-warts","Which HPV types usually cause visible warts?","Low-risk types 6 and 11. High-risk types such as 16 and 18 drive most HPV-related cancers.","Vaccination prevents new infections. Cryotherapy or topical therapies can remove external warts, which may recur.",
    ["Surface growth",wart,"HPV enters basal cells through microabrasions. Extra layers of epithelium build soft, rough projections that can merge like cauliflower."],
    ["Compare HSV",blister,"Warts are solid outgrowths. HSV vesicles contain fluid and break down into sores."]);
  const canal=p("M77 25Q154 80 142 159L74 180H286L218 159Q206 80 283 25",r,2,"#633e4b")+
    p("M124 20Q172 80 167 167L136 183H224L193 167Q188 80 236 20",r,3,k)+
    p("M135 111l10 -5 10 5 10 -5M195 111l10 -5 10 5 10 -5",y,2)+t(69,108,"Dentate line",y)+l(112,111,135,111,y);
  const pocket=canal+T("M196 108Q243 100 248 142",10,y)+o(248,142,23,20,"#cf773a",y)+D(237,137,6,y,3,10,3);
  show("hemorrhoids","Why can bright red bleeding be painless?","Internal cushions sit above the dentate line, where visceral sensation poorly localizes pain.","Fiber, fluid and less straining reduce pressure. Evaluate unexplained bleeding. Persistent internal symptoms may warrant banding.",
    ["Internal",canal+o(159,77,17,23,v)+t(269,80,"Swollen cushion",v)+l(178,76,207,76,v),"Vascular cushions enlarge and lose support. An internal cushion can prolapse or bleed with a bowel movement."],
    ["External clot",canal+o(212,170,19,15,"#51427d",v)+t(281,134,"Thrombus",v)+l(228,159,259,139,v),"Below the line, somatic nerves sense stretch. A sudden clot produces a tender blue lump."]);
  const tear=canal+p("M194 135l11 13 -6 5 14 17",y,4)+t(268,107,"Tear",y)+l(213,145,264,112,y);
  show("anal-fissure","Sharp pain during and after stool with a streak of blood?","Think linear fissure, usually posterior midline. Internal hemorrhoids usually bleed painlessly.","Soften stools and use warm baths. Topical diltiazem or nitroglycerin can relax the internal sphincter in chronic fissures.",
    ["Split",tear,"Hard stool stretches the sensitive lining below the dentate line and creates a shallow split."],
    ["Spasm",tear+a(104,144,160,144,r)+a(260,144,214,144,r)+t(180,25,"Pressure ↑   Perfusion ↓",r),"Pain triggers internal sphincter spasm. Higher resting pressure reduces local blood flow and delays healing."]);
  show("perianal-abscess-and-anal-fistula","What explains recurrent drainage after the pain settles?","An epithelialized or granulating tract can persist between the anal canal and skin.","An abscess needs prompt drainage. Persistent fistulas need surgical assessment to protect sphincter function.",
    ["Abscess",pocket+t(264,76,"Pus",y)+a(264,85,251,116),"An obstructed anal gland becomes infected. Pus collects beside the canal, producing constant throbbing pain and sometimes fever."],
    ["Fistula",canal+T("M196 108Q243 100 248 142L260 181",12,y)+o(261,192,4,6,y)+t(270,70,"Tract",y)+a(270,78,243,114),"After the collection drains, a channel may remain. Trace it from the internal gland to the external opening."]);
})(Pathophys.art);
