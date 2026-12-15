import {sin,cos,PI,tau,pow,smooth,bell,key,lerp,color} from "./studio.js";
import {scene,series,dots,place,kidney,lumen,blood,red,pink,cream,water,gold,green,violet,blue} from "./physiology.js";

function potassium(A,high){
  // Ventricle, atria, aortic arch and coronary branches in anterior view.
  A.sheet(54,42,null,"skin")((u,v)=>{
    const a=tau*u,w=pow(sin(v*PI),.52)*(1.71-.94*v);
    return [-2.39+.88*v*v+w*cos(a),1.04-2.92*v,.69*w*sin(a),
      color("#a9263e").lerp(color("#dc6257"),.28+.21*sin(a))];
  });
  for(const s of [-1,1])A.ball(-2.39+s*.79,.79,0,.56,.55,.59,"#b33e50","skin");
  A.strand([[-2.28,.67,.17],[-2.43,1.73,.23],[-1.79,1.92,0],[-1.35,1.43,-.33],[-1.35,.52,-.41]],.264,red);
  for(let j=0;j<3;j++){
    A.strand([[-2.24+.23*j,1.82,.1],[-2.31+.31*j,2.24,.12]],.09,red);
  }
  A.strand([[-3.11,.97,-.16],[-3.31,1.51,-.17],[-3.29,2.01,-.14]],.21,blue);
  A.strand([[-2.66,.51,.79],[-2.19,1.29,.54],[-1.36,1.57,.43]],.17,blue);
  A.strand([[-3.36,.52,.47],[-2.52,.34,.94],[-2.19,-.34,.75],[-1.75,-1.58,.34]],.059,gold);
  for(let i=0;i<3;i++)A.strand([[-2.26+i*.13,-.24-i*.32,.82-i*.08],[-2.85,-.37-i*.21,.72],[-3.08+i*.21,-.67-i*.28,.46]],.027,gold);
  const ions=dots(A,21,violet);
  const trace=A.vessel(green,"glow",192,7);
  const calcium=dots(A,12,water);
  return scene(t=>{
    const q=high?key(t,0,.64,1,0,0):key(t,0,.5,1,0);
    const k=high?key(t,8,14,21,21,8):key(t,9,5,1,9);
    ions.forEach((m,j)=>place(m,-3.69+.37*(j%10),-2.15+.31*Math.floor(j/10),.49,.117*smooth(k-j)));
    calcium.forEach((m,j)=>place(m,-2.16+1.53*cos(tau*j/12),.14+1.65*sin(tau*j/12),.98,high?.115*key(t,0,0,0,1,0):0));
    const wide=high?key(t,0,0,1,0,0):0;
    trace(u=>{
      const p=.17*bell((u-.11)/.042)*(1-wide);
      const qrs=1.42*bell((u-.317)/(.013+wide*.051))-.32*bell((u-.28)/.015)-.48*bell((u-.355)/(.015+wide*.039));
      const recovery=high?(.44+.97*q)*bell((u-.645)/(.099-.049*q)):
        (.44-.39*q)*bell((u-.624)/.089)+.41*q*bell((u-.825)/.054)-q*.151*bell((u-.47)/.111);
      return [.06+4.16*u,-.32+p+qrs+recovery,.21,.042];
    });
  },high?[["Typical T wave",2.73,.12,.2,.76],["Peaked T",2.73,.76,.2,.73],
    ["Wide QRS",1.39,.73,.19,.59],["Calcium protects",-1.39,1.48,.95,.36],["K⁺ reduced",-2.04,-2.15,.51,.29]]:
    [["Typical T wave",2.73,.12,.22,.75],["Flat T",2.68,-.13,.22,.72],
      ["Prominent U",3.51,.07,.24,.77],["K⁺ restored",-2.06,-2.1,.52,.33]],-.045,.04);
}
function magnesium(A,high){
  const ions=dots(A,22,violet),signal=dots(A,16,gold);
  if(high){
    // Motor nerve terminal, synaptic cleft and underlying muscle bundles.
    A.strand([[-2.67,1.96,0],[-1.48,1.56,0],[-.3,1.27,0]],.31,cream);
    A.ball(.31,.96,0,2.13,.83,.69,"#e4a069","skin");
    for(let j=0;j<9;j++)A.ball(-1.42+.41*j,.8+.31*cos(8*j),.63,.19,.19,.11,"#ffdc98","wet");
    const fibers=series(7,j=>A.vessel(j%2?red:pink,"skin"));
    const rescue=dots(A,8,water);
    return scene(t=>{
      const block=key(t,0,.63,1,.14),mg=key(t,5,19,22,12);
      ions.forEach((m,j)=>place(m,-3.44+.33*j,-.11+.12*cos(j*6.8),.46,.112*smooth(mg-j)));
      signal.forEach((m,j)=>place(m,-1.62+3.52*(j*.61%1),.32-.97*((j*.74+t*.5)%1),.62,.089*smooth(16-15*block-j)));
      fibers.forEach((wire,j)=>wire(u=>[(u-.5)*(6.29+block*1.56),-.81-.192*j+.11*sin(u*PI)*(1-block),0,.115+.022*cos(121*u)]));
      rescue.forEach((m,j)=>place(m,-1.73+j*.56,-.45,.48,.12*smooth(t-2)));
    },[["Neurotransmitter",-.42,.15,.42,.29],["Excess Mg²⁺",-.17,-.19,.39,.34],["Weak response",1.62,-1.15,.22,.7],["Calcium antagonism",1.09,-.39,.55,.72]]);
  }
  lumen(A,-3.92,1.24,0,7.84,"#e4b081","#864f42")(()=>.61);
  const gates=[];
  for(let j=0;j<5;j++){
    const x=-3.02+j*1.51;
    A.ball(x,-.68,0,.81,1.19,.52,pink,"skin");
    A.ball(x,-1.18,.51,.27,.28,.21,"#9a4261");
    for(const s of [-1,1])A.ball(x+s*.25,.37,.38,.14,.38,.156,green);
    gates.push(A.ball(x,.16,.5,.14,.14,.14,violet,"wet"));
  }
  return scene(t=>{
    const mg=key(t,1,.07,.07,.97),lost=key(t,0,.46,1,0);
    gates.forEach((m,j)=>m.visible=j/5<mg);
    ions.forEach((m,j)=>place(m,-3.32+j*.313,-.88+.36*cos(j*7),.44,.09*smooth(mg*22-j)));
    signal.forEach((m,j)=>{
      const x=-3.02+j%5*1.51;
      place(m,x,lerp(-.64+.29*cos(9*j),1.25+.29*cos(7*j),lost),.66,.113);
    });
  },[["Mg²⁺ restrains ROMK",.02,.18,.51,.43],["K⁺ escapes",1.49,.36,.72,.68],["Urinary K⁺ loss",1.49,1.26,.71,.72],["Mg²⁺ restored",.01,.16,.51,.39]]);
}
function chloride(A,high){
  const chloride=dots(A,26,green),base=dots(A,18,water);
  lumen(A,-.81,.07,0,4.87,red,"#83334a")(()=>1.29);
  if(high){
    // Cross-section of a suspended saline bag and its tubing.
    A.sheet(36,24,"#a3d7ea","wet")((u,v)=>[-3.01+.93*cos(u*tau)*pow(sin(PI*v),.23),1.91-2.84*v,.43*sin(tau*u)*sin(PI*v)]);
    A.strand([[-3,-.86,.1],[-2.72,-1.64,0],[-1.3,-1.71,0],[-.37,-.92,.04]],.069,water);
    A.strand([[-3.61,1.82,0],[-2.39,1.82,0]],.114,cream);
  }else{
    const stomach=A.vessel(pink,"skin",68,28);
    stomach(u=>[-3.13+1.08*sin(PI*u)-.84*u,1.93-3.1*sin(PI*u*.81),.14,.208+.75*bell((u-.58)/.24)]);
    for(let i=0;i<4;i++)A.strand([[-2.51+.14*i,.33,.68],[-2.25+.12*i,-.38,.98],[-2.88+.13*i,-1.14,.95]],.04,"#b53a46");
  }
  return scene(t=>{
    const change=key(t,0,.84,1,0),q=key(t,0,.31,1,0);
    const amount=high?12+14*change:12-8*change;
    chloride.forEach((m,j)=>{
      const transition=smooth(amount-j);
      // During recovery, correct the plasma pool without reversing the earlier loss or infusion.
      const source=t<=2 && (high?j>=12:j>=4&&j<12);
      const n=source?1-transition:0;
      const x=lerp(-.54+j%9*.51,high?-3.47+.26*(j%5):-3.12+.18*cos(j),n);
      const y=lerp(.94-.38*Math.floor(j/9),high?1.39-.56*Math.floor((j-12)/5):1.24+.73*sin(j),n);
      place(m,x,y,lerp(.15,high?.48:.38,n),.127*(source?1:transition));
    });
    base.forEach((m,j)=>place(m,-.54+j%9*.51,-.57-.41*Math.floor(j/9),.19,.129*smooth(9+(high?-6:9)*q-j)));
  },[["Cl⁻ and HCO₃⁻",1.49,.92,.21,.64],high?["Chloride load",-3.21,1.25,.47,.23]:["Gastric HCl loss",-3.08,1.34,.4,.31],
    high?["Bicarbonate falls",.04,-.53,.2,.58]:["Bicarbonate retained",1.41,-.86,.21,.72],["Balance improves",1.46,.98,.25,.63]]);
}

function phosphate(A,high){
  const phos=dots(A,22,violet),calcium=dots(A,12,cream);
  lumen(A,-4.11,.98,0,8.22,red,"#773243")(()=>.82);
  const deposits=dots(A,25,"#fce7bd",true);
  if(high)kidney(A,-2.77,-1.24,.25,.61);
  const fibers=high?[]:series(8,j=>A.vessel(j%2?red:pink,"skin"));
  const atp=dots(A,14,green);
  return scene(t=>{
    const q=high?key(t,0,.89,1,.39):key(t,0,.61,1,.05);
    phos.forEach((m,j)=>{
      const u=(j*.618+.18*t)%1;
      const moved=!high&&j<10;
      const y=.99+.63*cos(7*j)-(moved?2.21*q:0);
      place(m,-3.81+u*7.62,y,.13,.124*smooth((high?7+15*q:11)-j));
    });
    calcium.forEach((m,j)=>{
      const bind=key(t,0,0,1,.35)*smooth(9-j);
      place(m,-3.72+.66*j,1.06-.44*sin(j*7)-bind*.91,.24,high?.124:0);
    });
    deposits.forEach((m,j)=>{
      place(m,-.49+.177*j,.14+.14*cos(7*j),.36,high?.16*key(t,0,.02,1,.86):0);
    });
    const effort=key(t,.67,.36,.13,1);
    fibers.forEach((wire,j)=>wire(u=>[(u-.5)*(7.76-1.36*effort),-.46-j*.191+.21*effort*sin(PI*u),0,.106+.019*sin(u*134)]));
    atp.forEach((m,j)=>place(m,-3.07+j*.45,-1.23+.34*sin(j*8),.46,high?0:.121*smooth(14*effort-j)));
  },high?[["Free phosphate",.9,.63,.13,.71],["Reduced excretion",-2.63,-1.13,.3,.28],["Mineral deposits",1.52,.13,.41,.64],["Lower phosphate load",.29,.83,.3,.54]]:
    [["Muscle ATP",-1.32,-1.13,.51,.37],["Phosphate shifts in",1.31,-.39,.27,.68],["Weak contraction",-.74,-1.14,.19,.36],["ATP replenished",1.48,-1.24,.43,.72]]);
}
export default function build(A,slug){
  const high=slug.startsWith("hyper");
  if(slug.endsWith("kalemia"))return potassium(A,high);
  if(slug.endsWith("magnesemia"))return magnesium(A,high);
  if(slug.endsWith("chloremia"))return chloride(A,high);
  return phosphate(A,high);
}
