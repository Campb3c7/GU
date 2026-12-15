import {key,sin,cos,PI,tau,smooth,lerp,bell,random} from "./studio.js";
import {scene,series,dots,place,kidney,lumen,blood,tuft,red,pink,cream,gold,green,violet,blue,water} from "./physiology.js";

function gasExchange(A,slug,pairs){
  const lungs=[-1,1].map(s=>{
    const tissue=A.sheet(52,32,pink,"skin");
    A.strand([[-1.99,1.92,0],[-1.99,1.12,0],[-1.99+s*.52,.57,.41]],.11,cream);
    A.strand([[-1.99+s*.43,.72,.4],[-1.99+s*.59,.33,.45],[-1.99+s*.73,-.17,.45]],.075,cream);
    for(let j=0;j<4;j++){
      const x=-1.99+s*(.47+.08*j),y=.74-.28*j;
      A.strand([[x,y,.4],[x+s*.19,y-.13,.55],[x+s*.46,y-.34,.51]],.056,cream);
    }
    return q=>tissue((u,v)=>{
      const a=tau*u,r=Math.pow(sin(PI*v),.45)*(.43+.35*v);
      return [-1.99+s*(.58+.33*v)+r*cos(a),1.45-v*(2.36+q*.36),r*sin(a)*(.68+.3*q)];
    });
  });
  kidney(A,2.52,.39,0,.74);
  lumen(A,-4.18,-1.87,0,8.36,red,"#75303d")(()=>.48);
  const carbon=dots(A,21,gold),base=dots(A,21,water);
  const breaths=dots(A,5,gold);
  const acid=slug.endsWith("-acidosis");
  const respiratory=slug.startsWith("respiratory");
  const sal=slug==="salicylate-toxicity";
  const model=scene((t,i)=>{
    const [co2,hco3]=[0,1].map(j=>key(t,...pairs.map(pair=>pair[j])));
    const q=(60-co2)/40;
    lungs.forEach(f=>f(q));
    for(const [j,set,count] of [[0,carbon,co2/3],[1,base,hco3/1.8]]){
      set.forEach((m,n)=>place(m,-3.89+(n%10)*.378+j*4.21,-2.03+.32*Math.floor(n/10),.01,.122*smooth(count-n)));
    }
    breaths.forEach((m,j)=>place(m,-2.28+.16*j,1.8+.43*((j*.62+t*3)%1),.34,.093*q));
  },[["CO₂ and HCO₃⁻",0,-1.88,.11,.5],
    respiratory||sal?[acid?"CO₂ retained":"CO₂ blown off",-2.06,.93,.45,.24]:[acid?"Bicarbonate falls":"Bicarbonate rises",1.37,-1.93,.12,.75],
    sal?["Two primary shifts",.56,-1.89,.12,.58]:respiratory?["Renal adaptation",2.47,.52,.33,.77]:["Breathing adjusts",-2.48,.42,.52,.27],
    ["Balance restored",.06,-1.85,.08,.51]],-.06,.11);
  return model;
}

function energy(A,slug){
  const cyanide=slug==="cyanide-poisoning",diabetes=slug==="diabetic-ketoacidosis";
  const toxins=dots(A,21,diabetes?gold:violet);
  const fuels=dots(A,12,diabetes?cream:water);
  const atp=dots(A,13,green);
  if(diabetes){
    for(let j=0;j<12;j++){
      const x=-3.71+.57*(j%3),y=.72-.54*Math.floor(j/3);
      A.ball(x,y,0,.35,.36,.36,"#f7bd68","wet");
      A.ball(x+.16,y,.29,.08,.09,.06,"#b26d44");
    }
    A.ball(.16,.1,0,1.39,1.15,.74,"#ae413d","skin").rotation.z=.26;
    A.ball(1.44,.05,0,.93,.86,.67,"#b65041","skin");
    A.strand([[.81,1,.08],[.66,.36,.7],[.78,-.62,.43]],.05,cream);
    lumen(A,2.76,.08,0,1.41,red,"#692431")(()=>1.42);
  }else{
    lumen(A,-4.17,0,0,2.33,red,"#873349")(()=>1.29);
    A.ball(.61,0,-.32,2.03,1.21,.76,"#b9513e","skin");
    A.ball(.61,0,.16,1.91,1.07,.32,"#842e44");
    for(let j=0;j<8;j++){
      const x=-.69+.368*j,h=.9*Math.sqrt(1-((x-.6)/1.79)**2),d=j%2?1:-1;
      A.strand([[x,d*h,.29],[x+.06,-.41*d*h,.47],[x+.16,-.5*d*h,.44],[x+.23,d*h,.29]],.092,pink);
    }
  }
  return scene(t=>{
    const stress=key(t,0,1,1,.12);
    const output=key(t,0,.24,1,.12);
    fuels.forEach((m,j)=>{
      const u=j*.618%1;
      const x=diabetes?-2.69+2.71*u:-3.93+u*(3.04-(cyanide?0:1)*stress);
      place(m,x,.7*sin(7*j),.59,diabetes?.11*stress:.111*(cyanide?1:smooth(12-10*stress-j)));
    });
    toxins.forEach((m,j)=>{
      const d=cyanide&&j<6;
      const x=d?-.51+j*.39:diabetes?2.96+(j%4)*.312:-3.81+(j%5)*.401;
      place(m,x,d?.3*cos(7*j):.99*sin(8*j),.63,(d?stress:output)*.147);
    });
    atp.forEach((m,j)=>place(m,3.39+.4*sin(8*j),1.22*cos(j*4),.12,diabetes?0:.146*smooth(13-11*stress-j)));
  },diabetes?[["Fat stores",-3.09,.15,.29,.26],["Hepatic ketogenesis",.33,.13,.84,.55],["Ketones in blood",3.58,.29,.62,.75],["Ketogenesis slows",.21,.18,.74,.61]]:
    [["Mitochondrion",.31,.26,.42,.58],cyanide?["O₂ use blocked",.47,.18,.6,.49]:["Poor O₂ delivery",-3.04,.43,.08,.24],
    ["Lactate rises",-3.04,.72,.62,.29],["ATP recovers",3.38,.36,.2,.79]]);
}

function renalAcid(A){
  const filter=tuft(A,-3.27,1.04,0,.82);
  filter();
  const tube=A.vessel(cream,"skin",100);
  tube(u=>[-2.53+6.27*u,.88-2.81*bell((u-.48)/.169)-1.34*smooth((u-.93)*18),0,.24]);
  const base=dots(A,9,water),acid=dots(A,8,gold),potassium=dots(A,10,violet);
  lumen(A,-4,-.78,-1.05,8,red,"#752333")(()=>.41);
  return scene((t,i)=>{
    base.forEach((m,j)=>{
      const u=(t*.5+j*.618)%1;
      place(m,-2.17+.72*sin(7*j)*.43,i===2?.92:.81-u*1.63,.25,.11);
    });
    acid.forEach((m,j)=>place(m,2.06+.53*sin(4*j),i===1||i===3?-.68+.18*cos(j):-.72+1.6*((t+j*.618)%1),.23,.114));
    potassium.forEach((m,j)=>place(m,1.47+j*.24,-.91+.16*cos(8*j),.11,i===3?.109:j<2?.085:0));
  },[["Proximal HCO₃⁻ uptake",-1.93,.72,.3,.28],["H⁺ retained",2.22,-.65,.2,.69],
    ["HCO₃⁻ lost",-1.98,.93,.19,.31],["K⁺ rises",3.06,-.85,.21,.72]]);
}

function alcohol(A,methanol){
  // Parent compound and metabolites on the left, target organ on the right.
  lumen(A,-4.21,.02,0,3.23,red,"#753348")(()=>1.18);
  const parent=dots(A,14,water),metabolite=dots(A,18,gold,!methanol);
  if(methanol){
    A.ball(1.79,0,0,1.41,1.42,1.27,"#f4e1cf","wet");
    A.ball(.93,.02,.79,.57,.68,.46,"#447e8e","wet");
    A.ball(.74,.05,1.12,.29,.33,.25,"#1b2637","wet");
    A.strand([[2.66,0,0],[3.36,.31,.02],[4.23,.18,.1]],.31,cream);
    for(let j=0;j<6;j++)A.strand([[2.56,0,.97],[2.11,.42*cos(j*1.8),1.17],[1.62,1.1*cos(j*1.7),.93]],.024,red);
  }else{
    kidney(A,1.84,.1,0,1.05);
    A.strand([[.01,.1,0],[.84,.24,.04],[1.15,.23,.12]],.17,red);
  }
  return scene(t=>{
    const q=key(t,0,1,1,.2),target=key(t,0,0,1,.15);
    parent.forEach((m,j)=>place(m,-3.87+.46*(j%6),.91*cos(4*j),.21,.148*key(t,1,.4,.06,.14)));
    metabolite.forEach((m,j)=>{
      const x=methanol?2.93+j*.067:1.89+.69*sin(j*8);
      place(m,lerp(-3.49+.54*(j%6),x,target),lerp(.8*sin(7*j),methanol?.23+.19*cos(j*8):1.07*cos(j*8),target),.43,.128*q);
    });
  },[["Parent alcohol",-2.75,.41,.21,.28],[methanol?"Formate":"Glycolate",-2.43,.12,.26,.41],
    methanol?["Optic nerve",3.43,.24,.44,.8]:["Oxalate deposits",1.62,.45,.44,.73],["Less toxic burden",-2,.17,.18,.36]]);
}

function carbonMonoxide(A){
  lumen(A,-4.23,0,0,8.46,red,"#702c42")(()=>1.59,.15);
  // Four heme binding pockets, enlarged inside the erythrocyte.
  const oxygen=dots(A,4,water),co=dots(A,4,gold);
  const sites=series(4,j=>{
    const x=-.93+1.86*(j%2),y=j<2?.67:-.67;
    A.ball(x,y,0,1.09,.79,.56,j%3?"#d26066":"#9f4667","skin");
    A.ball(x,y,.5,.37,.37,.12,"#5e2235");
    return [x,y];
  });
  return scene(t=>sites.forEach(([x,y],j)=>{
    const d=key(t,0,j===3?0:1,j===3?0:1,0);
    place(oxygen[j],x+(j%2?1:-1)*d*2.33,y,.79,.227);
    place(co[j],x,y,.81,.24*d);
  }),[["Oxygen on heme",-.96,.65,.83,.31],["CO occupies sites",.93,.66,.81,.69],
    ["O₂ held tightly",.93,-.65,.78,.64],["O₂ rebinds",-.96,.67,.82,.3]]);
}

export default function build(A,slug){
  const pairs=window.GU_PATHOPHYS.details["acid-base|"+slug].gases;
  if(pairs)return gasExchange(A,slug,pairs);
  if(slug==="renal-tubular-acidosis")return renalAcid(A);
  if(slug==="carbon-monoxide-poisoning")return carbonMonoxide(A);
  if(slug==="methanol-poisoning"||slug==="ethylene-glycol-poisoning")return alcohol(A,slug==="methanol-poisoning");
  return energy(A,slug);
}
