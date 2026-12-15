import {PI,tau,sin,cos,sqrt,pow,abs,max,min,lerp,key,bell,color,random,smooth} from "./studio.js";

// A sagittal half model. One profile controls skin, erectile tissue, course of
// the urethra and point of exit, including the curved shaft example.
export function outlet({ball,vessel,sheet},slug){
  const hypo=slug==="hypospadias";
  const shell=sheet(144,36,"#d28875","skin");
  sheet(32,12,"#b16054","skin")((u,v)=>[-3.9,.21+v*radius(-3.9)*cos(PI*u),-v*radius(-3.9)*sin(PI*u)]);
  const cut=sheet(180,60,null,"skin");
  const cavern=sheet(110,28,null,"skin");
  const fascia=vessel("#f4b79e","matte",90);
  const vein=vessel("#794260","wet",80);
  const bulb=vessel("#913047","skin",96);
  const urethra=vessel("#5dd8ec","glow",96);
  const meatus=ball(0,0,0,.2,.15,.16,"#142739");
  const stream=vessel("#ffcc65","glow");
  const groove=vessel("#874654","wet",60);
  const scar=vessel("#f7d7b9","skin");
  const rand=random(79);
  const spaces=Array.from({length:128},()=>{
    const u=rand(), v=rand()*1.6-.8, size=.018+rand()*.039;
    return {u,v,mesh:ball(0,0,0,size*1.45,size,.026,rand()>.4?"#913247":"#b44b59")};
  });
  const tissue=color("#e49283"), glans=color("#d8636d"), cap=color("#f8c8a1");
  const muscle=color("#bd4b54"),deep=color("#8a2947");
  function radius(x){
    const q=(x-2.21)/1.24;
    return (.99-.12*bell((x-1.6)/1.5)+.29*bell((x-2.12)/.28))*sqrt(max(.002,1-pow(max(q,0),2.7)));
  }
  function cavernSize(u){return .49*sqrt(1-pow(u,8));}
  function update(t){
    // Dorsal and ventral are separate malformations.
    if(!hypo&&t>1&&t<2)t=Math.round(t);
    const dir=hypo?key(t,0,-1,-1,0):key(t,0,1,-1,0);
    const bend=hypo?key(t,0,.05,1,0):0;
    const end=hypo?key(t,3.45,1.53,-.2,3.45):key(t,3.45,.92,1.53,3.45);
    const center=x=>.21-.23*(x+3.9)/7.35-bend*1.15*pow(max(0,x+.6)/4.05,2);
    const yc=x=>center(x)+.24;
    const exit=center(end)+dir*radius(end);
    shell((u,v)=>{
      const x=u*7.35-3.9, theta=v*PI;
      const rr=radius(x)*(1+.008*sin(48*x+2*cos(theta)));
      return [x,center(x)+rr*cos(theta),-rr*sin(theta)];
    });
    cut((u,v)=>{
      const x=u*7.35-3.9, d=2*v-1;
      const tint=tissue.clone().lerp(glans,smooth((x-1.76)*4)).lerp(cap,smooth((abs(d)-.87)*9));
      tint.multiplyScalar(.95+.055*cos(16*x+v*8)*sin(60*v));
      return [x,center(x)+radius(x)*d,0,tint];
    });
    cavern((u,v)=>{
      const x=u*6.08-3.88,d=2*v-1;
      return [x,yc(x)+cavernSize(u)*d,.025+.08*(1-d*d),muscle.clone().lerp(deep,.22+.16*sin(34*u)*sin(v*12))];
    });
    spaces.forEach(({u,v,mesh})=>{
      const x=u*6.08-3.88;
      mesh.position.set(x,yc(x)+v*cavernSize(u),.115-.08*v*v);
    });
    fascia(u=>{const x=u*6.08-3.88;return [x,yc(x)+cavernSize(u),.035,.052];});
    vein(u=>{const x=u*5.55-3.86;return [x,center(x)+radius(x)*.89,.05,.044+.012*sin(37*u)];});
    function route(u,size,z){
      const x=lerp(-3.88,end,u);
      const base=center(x)-.397;
      const q=pow(u,dir>0?4:9);
      return [x,lerp(base,exit,q),z,size*(1-.3*q)];
    }
    bulb(u=>route(u,.282,.074));
    urethra(u=>route(u,.094,.352));
    meatus.position.set(end,exit,.299);
    groove.mesh.visible=dir>0;
    if(dir>0)groove(u=>{
      const x=lerp(end,3.43,u);
      return [x,center(x)+radius(x)*.96,.06,.082*dir];
    });
    scar.mesh.visible=t>2;
    if(t>2)scar(u=>{
      const x=lerp(hypo?-.22:.85,3.41,u);
      return [x,center(x)+radius(x)*(hypo?-.91:.91),.04,.035*smooth(t-2)];
    });
    stream(u=>[end+u*(.91+.48*abs(dir)),exit+dir*u*1.04-.26*u*u,.32,.064*(1-u*u)+.002]);
    return [[ "Tip opening",hypo?"Ventral opening":"Dorsal groove",hypo?"Ventral curvature":"Ventral opening","Reconstructed tip" ][Math.round(t)],end,exit,.38,hypo?.73:.4];
  }
  return {update,pitch:hypo?-.47:.5,yaw:-.42,turnLimit:1.08,
    focus:t=>[0,.11*sin(t*PI)]};
}

export function descent({sheet,ball,strand,vessel}){
  // Paired inguinal routes, cord vessels and epididymis move with each testis.

  const sides=[-1,1].map(s=>{
    sheet(44,36,null,"skin")((u,v)=>{
      const y=2.14-v*(1.68+1.69*(1-u)),x=s*(.045+u*(3.48-.35*v));
      return [x,y,-1.1+.5*sin(u*PI)-.27*v,color("#9c4846").multiplyScalar(.88+.13*cos(67*u+6*v))];
    });
    for(let n=0;n<8;n++)strand([[s*.1,2-n*.32,-.95],[s*1.33,1.94-n*.27,-.55],[s*3.04,1.8-n*.17,-1]],.026,"#da8978");
    const route=u=>[s*(2.56-1.96*u+.14*sin(tau*u)),1.76-3.2*u,.12+.26*u];
    const canal=vessel("#dfa371","skin");
    canal(u=>[...route(.19+.56*u),.4-.035*sin(u*PI)]);
    const lining=vessel("#964942","skin");
    lining(u=>{const [x,y,z]=route(.19+.56*u);return [x,y,z+.15,.298];});
    strand([[s*3.24,.56,.03],[s*2.33,-.34,.03],[s*1.3,-.91,.05],[s*.18,-1.25,.08]],.135,"#f2c99b");
    ball(s*.61,-1.6,-.18,.72,1,.54,"#c27669","skin");
    ball(s*.61,-1.59,.04,.617,.865,.38,"#773746");
    for(let i=0;i<8;i++){
      const y=-2.32+i*.2;
      const x=s*(.62+.586*sqrt(1-pow((y+1.6)/.96,2)));
      ball(x,y,.055,.08,.145,.09,"#d78973");
    }
    const cord=["#f8d5aa","#983750","#4265a1"].map(c=>vessel(c,"wet"));
    const testis=ball(0,0,0,.44,.607,.38,s<0?"#ffbe56":"#f5d5a1","wet");
    const epididymis=vessel("#e4755e","skin");
    const heat=[0,1,2].map(()=>vessel("#ffa967","glow"));
    return {route,update(t){
      const end=s>0?key(t,0,1):key(t,0,.48,.48,1);
      const [x,y,z]=route(end);
      testis.position.set(x,y,z+.47);
      testis.rotation.z=-s*.19;
      epididymis(u=>[x+s*(.1+.32*sin(PI*u)),y+.52*cos(PI*u),z+.66,.115-.06*u]);
      cord.forEach((wire,i)=>wire(u=>{
        const [a,b,c]=route(lerp(-.21,end,u));
        return [a+.09*(i-1)+.018*sin(u*39+i),b+.35,c+.52,.058];
      }));
      heat.forEach((wave,i)=>{
        const q=key(t,0,0,1,0);
        wave.mesh.visible=q>0&&s<0;
        if(q>0&&s<0)wave(u=>[x-.69-i*.19+.046*cos(u*11),y-.28+u*.77,.95,.036*q]);
      });
      return [x,y,z+.81];
    }};
  });
  return {pitch:.06,yaw:.11,turnLimit:.86,focus:t=>[0,.2*sin(t*1.5)],update(t){
    const [x,y,z]=sides[0].update(t);
    sides[1].update(t);
    return [["Abdominal testis","Descent arrested","Heat exposure","Secured in scrotum"][Math.round(t)],x,y,z,.41];
  }};
}
