import {sin,cos,smooth,key,lerp,tau,PI,bell} from "./studio.js";
import {scene,series,dots,place,kidney,lumen,blood,red,pink,cream,water,gold,green,violet} from "./physiology.js";

function volume(A,slug){
  const high=slug==="hypervolemia",salt=slug==="cerebral-salt-wasting";
  const wall=lumen(A,-4.1,.43,0,5.57,red,"#702135");
  const flow=blood(A,-4.1,.43,0,5.51,13);
  const sodium=dots(A,19,gold),fluid=dots(A,23,water);
  const bed=series(10,i=>A.ball(-3.86+i*.55,-1.52,0,.33,.43,.48,pink,"skin"));
  kidney(A,3.02,.18,0,.84);
  const urine=dots(A,9,water);
  return scene(t=>{
    const q=key(t,0,.81,1,.13),retained=key(t,0,0,1,.08);
    const r=.81+q*(high?.38:-.47);
    wall(()=>r);flow(.33*t,()=>r,10+q*(high?2:-5),.175);
    bed.forEach((m,j)=>m.position.y=-1.46-.41*retained*(high?1:0)+.1*sin(j));
    sodium.forEach((m,j)=>{
      const loss=j%2===0&&!high?q:0;
      const u=(j*.618+.12*t)%1;
      const x=lerp(-3.93+5.21*u,salt?3.91:-3.89+4.9*u,loss);
      place(m,x,lerp(.43+.71*r*sin(j*4),salt?-2.24+.85*u:-2.39,loss),.27,.092*(high?smooth(11+8*q-j):1));
    });
    fluid.forEach((m,j)=>{
      const u=(j*.718+.09*t)%1;
      const loss=j%2?(high?retained:q):0;
      place(m,lerp(-3.95+u*5.18,salt?3.84:-3.95+u*5.18,loss),
        lerp(.43+.58*r*cos(2.4*j),high?-1.16+.18*sin(j*6):salt?-1.55-u*.75:-2.23,loss),.29,.108);
    });
    urine.forEach((m,j)=>place(m,3.87+.09*sin(j*7),-1.38-.12*j,.19,.092*smooth(key(t,4,salt?7:2,salt?7:1,high?9:4)-j)));
  },[
    ["Vascular volume",-1.5,.38,.11,.27],
    high?["Salt and water retained",.18,.8,.21,.58]:salt?["Urinary salt loss",3.82,-1.69,.19,.83]:["Volume lost",-1.48,-1.97,.27,.33],
    high?["Interstitial edema",-1.62,-1.22,.31,.34]:["Underfilled vessel",-1.49,.41,.19,.31],
    high?["Diuresis",3.87,-1.8,.21,.78]:["Refilling",-.83,.73,.27,.52]
  ],-.13,.16);
}

// A neuron within extracellular fluid. The pale nucleus moves with the soma.
function tonicity(A,low){
  const cell=A.ball(0,0,0,1,1,1,"#9372c1","skin");
  const nucleus=A.ball(0,0,0,.48,.41,.22,"#e4b2d4","wet");
  const branches=series(9,i=>{
    const a=i*tau/9;
    const arm=A.vessel("#a482c3","skin");
    for(const dir of [-1,1]){
      A.strand([[2.23*cos(a),1.62*sin(a),0],[2.58*cos(a+dir*.064),1.89*sin(a+dir*.064),.1],[2.97*cos(a+dir*.18),2.07*sin(a+dir*.18),.18]],.053,"#b598d7");
    }
    return size=>arm(u=>[(.77*size+u*(2.32-.77*size))*cos(a),(.77*size+u*(1.67-.77*size))*sin(a),.08*sin(6*u),.17-.099*u]);
  });
  const salt=dots(A,28,gold),waterFlow=dots(A,15,water),glucose=dots(A,15,green,true);
  return scene((t,i)=>{
    // Compare separate causes of a low measured sodium, then show hypotonic swelling.
    const q=low?key(t,0,-.5,0,1):key(t,0,-.52,-1,-.08);
    const size=1.07+.448*q;
    cell.scale.set(1.14*size,size,.83*size);
    nucleus.position.set(-.15,.12,.8*size);
    branches.forEach(f=>f(size));
    salt.forEach((m,j)=>place(m,3.84*cos(j*2.39996),2.23*sin(j*2.39996),.02,.104*smooth(20-8*q-(low&&i===1?8:0)-j)));
    glucose.forEach((m,j)=>place(m,3.39*cos(j*tau/15),1.96*sin(j*tau/15),.24,low&&i===1?.123:0));
    waterFlow.forEach((m,j)=>{
      const a=j*tau/15,u=(!low&&t>2?-t:q<0?t:1-t)+j*.618;
      const d=.83+1.96*(u-Math.floor(u));
      place(m,d*cos(a),.68*d*sin(a),1.21,.12*Math.min(1,2*Math.abs(q)));
    });
  },low?[["Balanced tonicity",.27,.43,.92,.59],["Glucose draws water",3.1,.8,.21,.79],
    ["Cell size unchanged",.42,.32,.85,.61],["Cell swelling",.73,.74,.98,.67]]:
    [["Balanced fluid",.27,.4,.98,.52],["Water leaves",1.99,.43,1.23,.74],["Cell shrinks",.16,.27,.61,.67],["Gradual rehydration",-.52,.39,.68,.37]],0,.12);
}

function collectingDuct(A,siadh){
  // A collecting duct epithelial layer separates luminal fluid from blood.
  const urine=lumen(A,-4.09,1.22,0,8.18,"#edb96a","#845136");
  urine(()=>.61);
  const bloodSide=lumen(A,-4.09,-1.31,0,8.18,red,"#793343");
  bloodSide(()=>.71);
  const valves=series(6,i=>{
    const x=-3.21+i*1.29;
    A.ball(x,.04,0,.64,.58,.47,pink,"skin");
    A.ball(x-.23,-.19,.39,.19,.17,.14,"#ab4163");
    return [-1,1].map(s=>A.ball(x+s*.17,.51,.43,.113,.24,.14,green,"wet"));
  });
  const adh=dots(A,6,violet),flow=dots(A,27,water),salt=dots(A,14,gold);
  return scene((t,i)=>{
    const signal=siadh?key(t,.35,1,1,.32):[1,0,1,1][i];
    const activity=siadh?signal:[1,0,0,1][i];
    valves.forEach((pair,j)=>{
      const open=smooth(activity*6-j);
      pair.forEach(m=>m.scale.y=.012+.22*open);
      place(adh[j],-3.2+j*1.29,-.59,.31,.169*smooth(signal*6-j));
    });
    flow.forEach((m,j)=>{
      const q=smooth(activity*6-j%6);
      const u=(j*.532+.47*t)%1;
      const y=lerp(1.23+.34*cos(9*j),1.46-3.16*u,q);
      const x=lerp(-3.89+7.74*u,-3.21+j%6*1.29,q);
      place(m,x,y,.61,.115);
    });
    salt.forEach((m,j)=>place(m,-3.73+.564*j,-1.44+.28*cos(j*4),.22,.108*smooth(14-(siadh?key(t,0,0,6,1):0)-j)));
  },siadh?[["Collecting duct",-.93,1.12,.12,.33],["ADH stays high",.68,-.62,.36,.66],
    ["Water reabsorbed",1.94,.46,.53,.73],["Signal subsides",1.89,-.61,.32,.71]]:
    [["Water channels",-.63,.53,.45,.32],["Central • low ADH",-.61,-.61,.3,.39],
    ["Renal resistance",1.93,.56,.35,.69],["Central • response",1.91,.59,.4,.69]],-.09,.21);
}

function myelin(A){
  const axon=A.vessel(gold,"wet");
  axon(u=>[-4.25+8.5*u,.19*sin(tau*u),0,.176]);
  const sheaths=series(8,i=>A.vessel(i%2?"#f0d4a2":"#fff0cc","skin"));
  const fragments=dots(A,27,cream,true),solutes=dots(A,16,violet);
  const glia=A.ball(-.28,-1.41,.03,1,.74,.52,"#9776cd","skin");
  A.strand([[-.24,-1.28,0],[.34,-.94,0],[.51,-.26,0]],.095,violet);
  return scene(t=>{
    const dz=key(t,0,0,0,1),q=key(t,1,.82,.41,.45);
    glia.scale.set(q,.76*q,.48*q);
    sheaths.forEach((tube,i)=>{
      const loss=dz*bell((i-3.5)/1.83);
      tube(u=>[-4.09+1.04*i+.92*u,.19*sin(tau*(i+u)/8),0,.52*(.8+.18*sin(PI*u)+.035*sin(37*u))*(1-loss)]);
    });
    fragments.forEach((m,j)=>place(m,1.71*cos(j*4),.59+sin(j)*dz,cos(j)*.31,.139*dz));
    solutes.forEach((m,j)=>place(m,lerp(-.31+.71*cos(j*4),-3+j*.41,smooth(t)),lerp(-1.32+.37*sin(j),1.56+.21*cos(j),smooth(t)),.54,.106));
  },[["Intracellular osmoles",-.32,-1.42,.37,.38],["Osmoles lost",.69,1.51,.42,.61],
    ["Abrupt shrinkage",-.27,-1.38,.18,.35],["Myelin injury",.19,.09,.2,.67]],-.17,.19);
}
export default function build(A,slug){
  if(slug==="osmotic-demyelination-syndrome")return myelin(A);
  if(["hyponatremia","hypernatremia"].includes(slug))return tonicity(A,slug==="hyponatremia");
  if(["siadh","diabetes-insipidus"].includes(slug))return collectingDuct(A,slug==="siadh");
  return volume(A,slug);
}
