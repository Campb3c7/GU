import {key,bell,sin,cos,tau,PI,lerp,smooth,random} from "./studio.js";
import {scene,series,dots,place,kidney,lumen,blood,tuft,red,cream,gold,green,violet,water,pink} from "./physiology.js";

function reserve(A){
  const units=series(6,i=>{
    const x=-3.58+i*1.43;
    const filter=tuft(A,x,.86,0,.61);
    const loop=A.vessel(cream,"skin");
    const scar=dots(A,7,"#baa8a1");
    const drop=dots(A,1,water)[0];
    return t=>{
      const damage=smooth(key(t,0,2,4,5.8)-[1,4,0,2,5,3][i]);
      const size=1-.46*damage+.15*bell((t-1.36)/.68)*(1-damage);
      filter(size,damage);
      loop(u=>[x-.51*cos(PI*u),.29-1.73*sin(PI*u),.02,.121*size]);
      scar.forEach((m,j)=>place(m,x+.26*sin(j*2.7),.86+.24*cos(j),.28,.193*damage));
      place(drop,x,-1.39,.17,.12*(1-damage));
    };
  });
  A.strand([[-4.15,1.79,-.23],[0,1.69,-.23],[4.14,1.79,-.23]],.132,red);
  series(6,i=>A.strand([[-3.58+i*1.43,1.75,-.24],[-3.58+i*1.43,1.14,0]],.09,red));
  return scene(t=>units.forEach(f=>f(t)),[
    ["Working nephrons",-2.15,.85,.26,.27],["Compensatory growth",.71,.84,.21,.62],
    ["Scarring",.71,.8,.4,.71],["Little reserve",2.14,.8,.32,.8]
  ],-.07,.15);
}

function pressure(A,diabetes){
  const glom=tuft(A,.21,.14,0,1.49);
  const artery=lumen(A,-4.2,.42,0,3.39,red,"#732331");
  const flow=blood(A,-4.2,.42,0,3.2,8);
  const narrowing=[-1,1].map(()=>A.vessel("#f6bf81","skin"));
  const scars=dots(A,17,"#c6aaa2"),albumin=dots(A,12,gold);
  const drain=A.vessel(cream,"wet");
  drain(u=>[1.29+u*2.89,.14-1.45*sin(u*PI*.7),.01,.32]);
  A.strand([[-.61,-.28,.25],[-1.75,-.94,.06],[-4.1,-1.14,-.1]],.2,red);
  return scene(t=>{
    const wall=diabetes?0:key(t,0,.6,1,1),scar=key(t,0,0,diabetes?.38:.78,1);
    const swell=diabetes?key(t,0,1,.56,0):0;
    const radius=u=>.48+.14*swell-.34*wall*bell((u-.46)/.41);
    artery(radius);flow(t*.36,radius,8-5*wall,.178);
    narrowing.forEach((f,j)=>{
      f.mesh.visible=wall>.001;
      if(wall)f(u=>[-4.2+3.39*u,.42+(j?1:-1)*(.5+radius(u))/2,0,.19*wall*bell((u-.46)/.41)]);
    });
    glom(1+swell*.22-scar*.17,scar);
    scars.forEach((m,j)=>place(m,.21+.81*sin(2.4*j),.14+.78*cos(j),.58,.35*scar));
    albumin.forEach((m,j)=>{
      const u=(j*.618+.38*t)%1;
      place(m,1.29+u*2.89,.14-1.45*sin(u*PI*.7)+.14*sin(j),.35,.113*key(t,0,0,1,.6)*(diabetes?1:0));
    });
  },[["Afferent arteriole",-2.68,.41,.09,.28],diabetes?["Hyperfiltration",.3,1.05,.2,.59]:["Hyaline thickening",-2.58,.68,.12,.29],
    diabetes?["Albumin leaks",2.86,-1.1,.42,.8]:["Ischemic injury",.42,.32,.25,.68],["Glomerulosclerosis",.64,.34,.81,.71]]);
}

function wasting(A,anemia){
  kidney(A,-2.62,0,0,.98);
  const vessel=lumen(A,-1.07,-1.11,0,5.2,red,"#823449");
  vessel(()=>.56);
  const flow=blood(A,-1.08,-1.11,0,5.15,15);
  const molecules=dots(A,18,anemia?green:gold);
  if(anemia){
    // Red marrow in trabecular bone.
    A.ball(2.16,.99,0,1.68,.69,.52,"#a63148","skin");
    for(let j=0;j<8;j++){
      const x=.79+.39*j;
      A.strand([[x,.57,.38],[x+.17,1.09,.54],[x+.31,1.43,.35]],.044,cream);
    }
    for(const d of [-1,1])A.strand([[.68,.98+d*.43,.28],[2.16,1+d*.67,.35],[3.66,1+d*.43,.3]],.12,cream);
  }else{
    A.ball(2,.85,0,1.46,.93,.76,pink,"skin");
    for(let i=-4;i<=4;i++){
      A.vessel("#ef9e8c","skin")(u=>[1.97+i*.285+.08*sin(tau*u*2+i),.84+Math.sqrt(1-i*i*.043)*cos(PI*u)*.87,.73*sin(PI*u),.146]);
    }
  }
  return scene(t=>{
    flow(.23*t,()=>.54,anemia?key(t,15,10,4,12):10);
    molecules.forEach((m,j)=>{
      const u=(j*.618+t*.25)%1;
      if(anemia)place(m,-1.8+u*2.54,.46+.47*u+.16*sin(7*j),.26,.093*smooth(key(t,8,2,1,8)-j));
      else{
        const d=key(t,0,0,1,0)*(j%2);
        place(m,lerp(-.84+u*4.62,2+sin(j)*1.12,d),lerp(-1.14+.38*cos(j*9),.87+.51*cos(4*j),d),.28+d*.56,.117*smooth(key(t,2,18,18,3)-j));
      }
    });
  },anemia?[["EPO signal",-.45,.72,.26,.39],["Less stimulation",1.86,1,.58,.73],["Fewer red cells",1.88,-1.09,0,.66],["Marrow responds",2.31,1,.53,.7]]:
    [["Renal clearance",-2.57,.36,.16,.22],["Retained solutes",1.32,-1.08,.18,.5],["Encephalopathy",2.11,.81,.79,.7],["Solute removal",.11,-1.08,.19,.5]]);
}

function mineral(A){
  kidney(A,-2.76,.15,0,.87);
  const phosphate=dots(A,14,violet);
  // Thyroid with posterior parathyroids, enlarged to show PTH signaling.
  A.ball(-.21,.5,0,.62,.28,.21,red);
  const glands=[];
  for(const s of [-1,1]){
    A.ball(-.21+.58*s,.69,0,.43,.84,.31,"#b14a59","skin");
    for(const y of [.3,1.06])glands.push(A.ball(-.21+.58*s,y,.29,.14,.18,.14,gold,"wet"));
  }
  const bone=series(11,i=>A.vessel(i%2?cream:"#f8e5be","skin"));
  const lattice=series(7,()=>A.vessel(cream));
  return scene(t=>{
    const loss=key(t,0,0,.14,.68),pth=key(t,0,.26,1,1);
    phosphate.forEach((m,i)=>place(m,-2.14+i*.23,-1.19+.29*cos(i*8),.19,.118*smooth(key(t,2,14,14,14)-i)));
    glands.forEach(m=>m.scale.setScalar(.135+.131*pth));
    bone.forEach((wire,i)=>wire(u=>[2.87+(i-5)*.207+.087*cos(i+u*7),-1.8+u*3.44,.19*sin(i*4+u*3),.106*(1-loss*(i%4?.96:.48))]));
    lattice.forEach((wire,i)=>wire(u=>[1.81+u*2.12,-1.48+i*.47+.22*cos(i+u*8),.15*sin(u*11),.076*(1-loss)]));
  },[["Calcitriol source",-2.79,.58,.13,.21],["Phosphate retained",-.76,-1.34,.23,.37],["PTH rises",.36,1.06,.44,.49],["Trabecular loss",2.78,.02,.19,.78]]);
}

function fibrosis(A){
  const dermis=lumen(A,-3.96,.05,0,7.92,pink,"#c16e63");
  dermis(()=>1.36,.19);
  const bundles=series(29,()=>A.vessel(cream,"skin"));
  const agents=dots(A,15,violet);
  const plaques=series(8,i=>A.ball(-2.96+i*.89,1.44,.01,.53,.12,.5,"#b86562","skin"));
  return scene(t=>{
    const q=key(t,0,0,.54,1);
    bundles.forEach((strand,i)=>{
      strand.mesh.visible=i<5+q*24;
      if(strand.mesh.visible)strand(u=>[-3.93+u*7.86,.72*sin(i*3.42)+.32*cos(i+u*11),-.4+.46*sin(i+u*7),.031+.058*q]);
    });
    agents.forEach((m,j)=>place(m,-3.44+j*.48,.93*cos(3.2*j),.23,.09*key(t,0,1,.58,.27)));
    plaques.forEach((m,j)=>m.scale.y=.115+.29*q*(.78+.22*sin(j)));
  },[["Flexible dermis",-.4,.01,.02,.36],["Prolonged exposure",1.34,.75,.24,.62],["Collagen builds",.45,.24,.02,.66],["Indurated plaques",1.48,1.65,.22,.75]],-.16,.32);
}

function transplant(A){
  kidney(A,2.32,.06,0,1.06);
  A.strand([[1.3,.21,0],[1.67,.31,-1.05],[3.79,.37,-.58],[3.06,.27,.31]],.185,red);
  const artery=lumen(A,-4.18,.21,0,5.51,red,"#923143");
  const cells=blood(A,-4.15,.21,0,5.41);
  const immune=dots(A,17,violet),scars=dots(A,14,"#cfb29d");
  const clot=dots(A,12,"#772039");
  return scene((t,i)=>{
    const thrombosis=i===1, fibrosis=i===3;
    const r=()=>fibrosis?.24:.58;
    artery(r);cells(.29*t,r,thrombosis?2:8);
    clot.forEach((m,j)=>place(m,-.48+j*.12,.17+.39*sin(j),.09,thrombosis?.22:0));
    immune.forEach((m,j)=>place(m,2.04+sin(j)*.94,.26+1.13*cos(5*j),.31,i===2?.166:0));
    scars.forEach((m,j)=>place(m,2.06+.76*cos(j),1.11*sin(7*j),.39,fibrosis?.31:0));
  },[["Donor circulation",-1.92,.21,0,.26],["Thrombosis",.1,.22,.2,.45],["Immune infiltrate",2.3,.92,.45,.68],["Chronic scarring",2.18,.51,.52,.72]]);
}
const models={"chronic-kidney-disease":reserve,"diabetic-kidney-disease":A=>pressure(A,true),
  "hypertensive-nephrosclerosis":A=>pressure(A,false),uremia:A=>wasting(A,false),
  "anemia-of-ckd":A=>wasting(A,true),"ckd-bone-and-mineral-disease":mineral,
  "nephrogenic-systemic-fibrosis":fibrosis,"kidney-transplant-rejection":transplant};
export default (A,slug)=>models[slug](A);
