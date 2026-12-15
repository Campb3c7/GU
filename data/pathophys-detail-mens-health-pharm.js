(function ({red:r,gold:y,blue:b,mint:g,lilac:v,ink:k,white:w,path:p,oval:o,label:t,line:l,arrow:a,repeat:N,group:G,ring:R,stop:X,tube:T,dots:D,story}) {

  const show=story("mens-health-pharm");
  // The same axis, with the failed organ marked and signal widths encoded.
  function axis(site){
    const high=site===2;
    return o(60,78,39,28,"#483960",v)+o(70,97,18,9,v)+o(180,99,17,11,b)+l(180,67,180,88,b,5)+
      o(299,100,high?16:22,high?18:29,"#6a3849",r)+
      t(65,30,"Hypothalamus",v)+t(180,51,"Pituitary",b)+t(299,48,"Testis",r)+
      a(91,99,155,99,site===0?r:y)+a(205,99,270,99,high?g:r)+(high?a(205,110,270,110,g):"")+
      t(121,131,site===0?"GnRH ↓":"GnRH")+t(238,131,high?"LH / FSH ↑":"LH / FSH ↓",high?g:r)+
      X([60,180,299][site],site===0?76:99)+p("M299 142V172H67V140M56 140H78",v,2)+t(182,175,"Low T • weak feedback",v);
  }
  const primary=["Primary",axis(2),"The testis fails. Less testosterone and inhibin remove negative feedback, so the pituitary turns up LH and FSH."];
  const central=["Secondary",axis(1),"Here the pituitary cannot increase its output. Hypothalamic disease can do the same. Low testosterone meets low or inappropriately normal LH and FSH."];
  show("hypogonadism","What localizes low testosterone to the testes?","High LH, often with high FSH. Before puberty look for incomplete sexual development. In adults look for low libido and loss of muscle.","Confirm symptoms with two separate early morning testosterone measurements. Exogenous testosterone suppresses sperm production. Ask about fertility first.",primary,central);
  const chromosome=(x,c,h)=>l(x-15,46,x+15,h,c,12)+l(x+15,46,x-15,h,c,12);
  show("klinefelter-syndrome","Tall stature, gynecomastia and small firm testes. What happens to FSH?","It rises as damaged seminiferous tubules produce less inhibin B.","Confirm by karyotype. Discuss fertility preservation and testosterone replacement for androgen deficiency.",
    ["47,XXY",chromosome(104,v,133)+chromosome(180,y,133)+chromosome(256,b,102)+t(104,165,"X",v)+t(180,165,"Extra X",y)+t(256,165,"Y",b),"An extra X chromosome disrupts testicular development. Seminiferous tubules scar and sperm production falls. Leydig cell function may also decline."],primary);
  show("kallmann-syndrome","Absent puberty plus absent smell. Where is the defect?","Hypothalamic GnRH deficiency. The pituitary and testes may respond if given the missing stimulation.","Sex steroids induce puberty. Specialist-directed pulsatile GnRH or gonadotropins can support fertility.",
    ["Migration",p("M68 172L37 145L89 54Q221 -13 310 81Q321 144 220 138L177 162",v,3,"#44355d")+o(83,130,21,12,b)+D(72,129,3,k)+o(247,89,38,19,v)+a(105,125,206,94)+X(160,108)+t(81,189,"Nasal region",b)+t(243,49,"Hypothalamus",v),"GnRH neurons normally migrate from the nasal region into the brain. Impaired migration and olfactory development link hypogonadism to reduced smell."],
    ["Signal loss",axis(0),"Without pulsatile GnRH, LH and FSH stimulation falls. Testosterone stays low despite structurally capable testes."]);
  function cavern(relax){
    return o(178,107,96,70,"#483354",v,5)+N(6,i=>o(128+i%3*50,83+48*Math.floor(i/3),relax?23:12,relax?22:10,"#904958",r))+
      a(23,106,100,106,r)+t(51,84,"Inflow",r)+(relax?X(276,106):a(262,106,339,106,b))+t(307,84,relax?"Trapped":"Outflow",b)+t(180,199,relax?"Sinusoids expand":"Poor filling",y);
  }
  show("erectile-dysfunction","Why can nitrates plus a PDE5 inhibitor cause profound hypotension?","Nitrates increase cGMP production and PDE5 inhibition slows its breakdown. Systemic vessels can dilate excessively.","Address vascular risks, medications, mood and endocrine causes. PDE5 inhibitors need sexual stimulation and must not be combined with nitrates.",
    ["Poor filling",cavern(false),"Nerve injury can reduce nitric oxide release. Arterial disease limits inflow. If spaces stay small, veins remain open and blood escapes."],
    ["NO → cGMP",cavern(true),"Stimulation releases nitric oxide. cGMP relaxes smooth muscle, blood fills the spaces and expanding tissue compresses draining veins."],
    ["PDE5 inhibitor",t(60,99,"NO",g)+a(78,94,131,94)+R(176,94,38,g)+t(176,99,"cGMP",g)+a(223,94,292,94)+t(320,99,"GMP")+X(255,94)+t(255,66,"PDE5",r)+t(255,30,"Sildenafil",y)+a(176,137,176,172,g)+t(176,196,"Relaxation lasts longer",g),"Sildenafil blocks the enzyme that normally breaks down cGMP. It prolongs an existing signal."]);
  const curve=p("M49 134Q183 143 232 46L301 88Q245 207 49 189Z",v,3,"#553957");
  show("peyronie-disease","Which direction does an erection bend?","Toward the shorter, scarred side. A firm plaque and acquired curvature point to Peyronie disease.","Urology can assess pain, stability and function. Options include traction, selected intralesional therapy or surgery for stable disabling deformity.",
    ["Plaque",T("M50 110H306",66,v,"#553957")+l(139,77,218,77,y,9)+a(180,32,180,66)+t(180,22,"Fibrotic tunica",y),"Abnormal wound healing creates a stiff collagen plaque in the tunica albuginea around erectile tissue."],
    ["Uneven stretch",curve+p("M143 123Q187 116 212 77",y,9)+a(113,66,155,107)+t(89,49,"Short side",y)+a(227,183,300,126,g)+t(262,201,"Long side",g),"As pressure rises, the opposite side lengthens more. The plaque tethers one side, bending the shaft."]);
  function emission(back){
    return o(180,57,57,36,"#274858",b)+T("M180 94V180",19,b)+T("M76 142Q90 111 180 125",12,v)+
      t(180,58,"Bladder",b)+t(73,172,"Semen",v)+a(92,131,161,125)+
      (back?a(180,121,180,72):l(164,96,196,96,r,6)+a(180,132,180,185))+
      t(279,103,back?"Neck open":"Neck shut",r);
  }
  show("ejaculatory-disorders","Dry orgasm followed by cloudy urine. What would you look for?","Sperm in post-orgasm urine support retrograde ejaculation. Low libido describes reduced desire, a separate issue.","Review drugs, diabetes and pelvic surgery. Management depends on timing, distress and fertility goals.",
    ["Retrograde",emission(true),"Failure of bladder neck closure sends semen backward into the bladder. Orgasm can still occur."],
    ["Forward",emission(false),"During emission sympathetic activity closes the bladder neck. Rhythmic pelvic muscle contractions then expel semen forward."],
    ["Timing",l(39,109,320,109,b,4)+N(3,i=>R([69,173,291][i],109,9,[r,g,y][i]))+t(69,74,"Premature",r)+t(173,147,"Desired",g)+t(291,74,"Delayed",y)+t(180,191,"Time after stimulation →"),"Premature ejaculation occurs sooner than desired with poor control. Delayed ejaculation takes prolonged stimulation or fails to occur. Both can cause distress."]);
})(Pathophys.art);
