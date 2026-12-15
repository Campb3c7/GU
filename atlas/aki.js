import {key,lerp,PI,tau,sin,cos,bell,smooth} from "./studio.js";
import {scene,series,place,dots,lumen,blood,tuft,red,water,cream,violet,gold,pink,green} from "./physiology.js";

function filtration(A){
  const glomerulus=tuft(A,-.78,.47,0,1.44);
  const feed=lumen(A,-4.14,.41,0,2.34,red,"#702031");
  const flow=blood(A,-4.14,.41,0,2.34,5);
  const injury=dots(A,11,"#863643");
  const tubule=A.vessel(cream,"skin",100);
  const obstruction=dots(A,1,gold,true)[0];
  const waterDrops=dots(A,8,water);
  A.strand([[-1.65,1.03,.18],[-2.31,1.37,.06],[-3.93,1.47,0]],.19,red);
  const drain=u=>[.51+u*3.46,.46+.71*sin(u*tau*1.35)-u*1.69,0];
  return scene((t,i)=>{
    // The last three stops contrast distinct sites of injury.
    const low=i===1?1:0, damaged=i===2?1:0, blocked=i===3?1:0;
    glomerulus(1-.13*low,damaged);
    feed(()=>.41-.22*low);
    flow(t*.4,()=>.41-.22*low,low?1:5,.151);
    tubule(u=>[...drain(u),.19+blocked*.17*smooth((.82-u)*9)]);
    place(obstruction,...drain(.84),.4*blocked);
    injury.forEach((m,j)=>place(m,.9+.09*j,.43+.13*sin(j),.21,.16*damaged));
    waterDrops.forEach((m,j)=>{
      const u=((j+t*3)/8)%1;
      const [x,y]=drain(u);
      place(m,x,y,.22+.16*blocked,low&&j>1||damaged&&u>.21||blocked&&u>.75?0:.09);
    });
  },[["Filter",-.7,.5,.53,.32],["Low inflow",-3.05,.42,0,.24],["Tubular injury",1.42,.44,.22,.68],["Back pressure",...drain(.84),.77]]);
}

function tubule(A,slug){
  const atn=slug==="acute-tubular-necrosis",rhabdo=slug==="rhabdomyolysis",lysis=slug==="tumor-lysis-syndrome";
  const tube=lumen(A,-1.15,0,0,5.3,pink,"#813b45");
  tube(()=>1.04,.13);
  const cells=series(24,j=>A.ball(0,0,0,.234,.285,.32,j%2?"#f3a479":"#ec8b69","skin"));
  const nuclei=dots(A,24,"#983e58");
  const cast=atn?"#895031":rhabdo?"#8e342b":lysis?"#ffbb59":"#f7d8a2";
  const debris=dots(A,28,cast,lysis);
  const filter=dots(A,6,water);
  const source=[];
  if(atn){
    const artery=lumen(A,-4.16,0,0,2.49,red,"#863241");
    const flow=blood(A,-4.15,0,0,2.46,6);
    source.push(t=>{
      const radius=u=>.68-key(t,0,.55,.4,0)*bell((u-.55)/.25);
      artery(radius);flow(t*.34,radius,6,.18);
    });
  }else if(rhabdo){
    for(let j=0;j<9;j++){
      const strand=A.vessel(j%2?"#d45150":"#ac344b","skin");
      source.push(t=>strand(u=>[-4.03+u*2.07,.26*(j-4)+.25*u+.26*sin(j*8)*u*key(t,0,1,1,1),.17*sin(j),.142*(1+.09*sin(74*u))*(1-smooth(u*4-3)*key(t,0,.88,.85,.6))]));
    }
  }else if(lysis){
    for(let j=0;j<10;j++){
      const cell=A.ball(0,0,0,1,1,1,violet,"skin"),core=A.ball(0,0,0,1,1,1,"#753c92");
      source.push(t=>{
        const q=key(t,0,1,1,1),x=-3.04+.72*cos(j*2.4)*Math.sqrt(j/9),y=1.27*sin(j*2.4)*Math.sqrt(j/9);
        place(cell,x,y,.1,.48-q*.36);place(core,x,y,.39-q*.26,.22-.18*q);
      });
    }
  }else{
    A.ball(-2.95,0,0,1.18,1.35,.77,"#9471be","skin");
    A.ball(-3.37,-.36,.69,.54,.59,.29,"#5b3177","wet");
    for(let j=0;j<5;j++) A.strand([[-3.54,.48+j*.13,.53],[-2.8,.32+j*.15,.74],[-2.36,-.09+j*.17,.65]],.046,"#d7a4ec");
    A.strand([[2.14,-.56,.11],[2.45,.18,.29],[2.72,-.32,.1],[2.92,.42,.23],[3.32,.51,.16]],.06,green);
  }
  return scene(t=>{
    source.forEach(f=>f(t));
    const harm=atn?key(t,0,.79,1,.12):key(t,0,.12,1,.34);
    cells.forEach((m,j)=>{
      const x=-1.01+.45*(j%12),side=j<12?1:-1;
      const lift=harm*bell((x-1.61)/.96)*(.4+.35*sin(5*j));
      m.position.set(x+.18*lift,side*(.93-lift),.01+.33*lift);
      m.scale.y=.27+.14*harm;
      place(nuclei[j],m.position.x,m.position.y,.31+lift*.33,.083);
    });
    const plug=key(t,0,0,1,atn?.08:.22),release=key(t,0,1,1,0);
    debris.forEach((m,j)=>{
      const u=j/28, x=lerp((atn?.25:-2.25)+u*(atn?1.84:3.98),2.09+u*1.13,plug);
      place(m,x,.422*sin(j*4.5),.16+.16*cos(j*4.6),(.109+.089*plug)*Math.max(plug,release));
      if(!atn&&!rhabdo&&!lysis)m.scale.y*=1.81;
    });
    filter.forEach((m,j)=>{
      const u=(j/6+.6*t)%1;
      place(m,-.93+4.88*u,.37*cos(j),.16,u>.55&&plug>.5?0:.068);
    });
  },[
    [atn?"Oxygen delivery":rhabdo?"Muscle fibers":lysis?"Tumor cells":"Plasma cell",-3,0,.6,.27],
    [atn?"Cells detach":rhabdo?"Myoglobin":lysis?"Cell contents":"Free light chains",atn?1.56:-.93,.25,.22,.44],
    [atn?"Granular cast":rhabdo?"Pigment cast":lysis?"Urate crystals":"Protein cast",2.6,.08,.34,.76],
    [atn?"Recovering lining":"Less obstruction",2.68,.58,.3,.73]
  ]);
}
export default function build(A,slug){
  return slug==="acute-kidney-injury"?filtration(A):tubule(A,slug);
}
