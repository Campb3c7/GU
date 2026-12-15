import {PI,sin,cos,sqrt,abs,max,min,lerp,bell,key,smooth,color,random} from "./studio.js";

// A frontal hemisection. The back wall remains visible between the cut muscle
// layers. The scalloped landmark stays in the same plane across diagnoses.
export function canal({sheet,vessel,ball,strand},slug){
  const fissure=slug==="anal-fissure", piles=slug==="hemorrhoids";
  const rand=random(171);
  const dent=a=>.08+.105*cos(18*a);
  const surface=sheet(114,86,null,"wet");
  const landmark=vessel("#ffdb78","glow",146);
  const pink=color("#d66967"),lower=color("#f0a384"),shadow=color("#732839"),split=color("#97102d");
  const muscle=color("#ba4c4c"),fat=color("#e5a558"),inner=color("#e77a68");
  // Close the cut faces behind the section so rotation shows tissue depth.
  const sides=[-1,1].map(s=>{
    const caps=[-1.9,2.1].map(()=>sheet(44,16,null,"skin"));
    sheet(32,24,"#ac5a45","skin")((u,v)=>{
      const y=2.1-4*v, r=3.96-.31*smooth(y);
      return [s*r*sin(PI*u/2),y,-r*cos(PI*u/2)];
    });
    const bands=Array.from({length:4},()=>sheet(13,60,null,"skin"));
    const brim=vessel("#eea283","skin");
    const plexus=vessel("#943342","wet");
    const folds=Array.from({length:13},(_,i)=>vessel(i%3?"#df7968":"#9c424c","skin",18,6));
    // Ischioanal fat, outside the muscle wall.
    for(let i=0;i<33;i++){
      const j=i%6,h=Math.floor(i/6);
      const rr=.12+.092*rand();
      ball(s*(2.69+.24*j+.1*rand()),-1.66+.336*h+.076*j,.02,rr,rr+.065,.22,"#f4b661","skin");
    }
    return {s,bands,brim,plexus,folds,caps};
  });
  let squeeze=0,tear=0;
  function radius(y){
    return 1.01+.82*smooth((y-.42)/1.71)+.29*smooth((-y-1.28)/.61)-.27*squeeze*bell((y+.7)/.84);
  }
  function wall(a,y){
    const rib=.065*cos(a*18)*cos(a)*smooth((y+.19)*2.5);
    const r=radius(y)+rib+.14*tear*bell((y+.91)/.65)*bell(a/.12);
    return [sin(a)*r,y,-r*cos(a)];
  }
  const stool=fissure?ball(0,0,0,.78,.87,.74,"#986039","skin"):null;
  const edges=fissure?[-1,1].map(()=>vessel("#ffb59b","wet")):[];
  const spasm=fissure?[-1,1].map(()=>vessel("#ffe187","glow")):[];
  const bleed=ball(0,0,0,.08,.14,.084,"#e21a31","wet");
  const drip=vessel("#e21b2f","wet");
  const cushions=[];
  if(piles){
    for(const sign of [1,-1]){
      const sac=ball(0,0,0,1,1,1,"#993c5d","wet");
      const veins=Array.from({length:6},(_,i)=>vessel(i%2?"#63355f":"#ba425c","wet",48,8));
      cushions.push({sac,veins,sign});
    }
  }
  const clot=piles?ball(0,0,0,1,1,1,"#55306d","wet"):null;
  const abscess=!piles&&!fissure;
  const pocket=abscess?ball(0,0,0,1,1,1,"#ee9642","wet"):null;
  const pus=abscess?Array.from({length:18},()=>({mesh:ball(0,0,0,1,1,1,"#ffe591","wet"),x:rand()-.5,y:rand()-.5})):[];
  const duct=abscess?vessel("#93373e","skin"):null;
  const tract=abscess?vessel("#ffce67","glow"):null;
  const drop=abscess?ball(0,0,0,.12,.17,.1,"#ffdf8c","wet"):null;

  function update(t){
    const i=Math.round(t);
    // The external clot is a different case, not an evolved internal cushion.
    if(piles && t>2 && t<3)t=i;
    squeeze=fissure?key(t,0,0,1,0):0;
    tear=fissure?key(t,0,1,1,.04):0;
    surface((u,v)=>{
      const y=2.1-4*v,a=(u-.5)*PI;
      const [x,h,z]=wall(a,y);
      const tint=lower.clone().lerp(pink,smooth((y-dent(a)+.04)*12));
      tint.lerp(shadow,.28*cos(a)**2+.065*cos(18*a));
      const wound=smooth((-y-.19)*6)*smooth((1.82+y)*6)*bell((a+.018*sin(21*y))/.119);
      tint.lerp(split,tear*min(1,1.7*wound));
      return [x,h,z,tint];
    });
    landmark(u=>{
      const a=(u-.5)*PI;
      return [...wall(a,dent(a)),.037];
    });
    for(const {s,bands,brim,plexus,folds,caps} of sides){
      function layers(y){
        const r=radius(y);
        return [r,r+.28,r+.7+.19*squeeze,r+1.47,3.96-.31*smooth(y)];
      }
      caps.forEach((cap,j)=>cap((u,v)=>{
        const y=j?2.1:-1.9, a=s*PI*u/2;
        const [x,,z]=wall(a,y);
        const edge=layers(y)[4];
        const tint=inner.clone().lerp(fat,smooth((v-.58)*5));
        return [lerp(x,edge*sin(a),v),y,lerp(z,-edge*cos(a),v),tint];
      }));
      bands.forEach((mesh,j)=>mesh((u,v)=>{
        const y=lerp(-1.9,2.1,v),edges=layers(y);
        const x=lerp(edges[j],edges[j+1],u);
        const tint=[inner,inner,muscle,fat][j].clone();
        if(j===2)tint.lerp(inner,smooth((y-.17)*3));
        if(j===1)tint.lerp(split,squeeze*bell((y+.7)/.87));
        tint.multiplyScalar(.79+.17*sin(PI*u)+.06*cos(j===2?42*y+2*u:45*u+cos(3*y)));
        return [s*x,y,.01+.07*sin(u*PI),tint];
      }));
      brim(u=>[s*(1.25+2.72*u),-1.9+.06*sin(u*PI),.01,.117]);
      plexus(u=>{
        const y=lerp(-1.71,1.98,u);
        return [s*(radius(y)+.14+.047*cos(u*31)),y,.112,.039];
      });
      folds.forEach((wire,j)=>wire(u=>{
        const y=-1.69+.219*j+.048*sin(PI*u);
        const band=layers(y);
        return [s*lerp(band[2]+.04,band[3]-.04,u),y,.088,.023];
      }));
    }
    bleed.visible=drip.mesh.visible=false;
    if(fissure){
      stool.visible=t<.95;
      stool.position.set(0,.76-1.71*t,.07);
      stool.scale.set(.88*(1-smooth(t)),1.18*(1-smooth(t)),.81*(1-smooth(t)));
      edges.forEach((edge,j)=>{
        edge.mesh.visible=tear>.05;
        if(tear>.05)edge(u=>{
          const y=-.24-1.46*u, a=(j?1:-1)*.145*sin(u*PI)+.015*sin(17*y);
          return [...wall(a,y),.024*tear];
        });
      });
      spasm.forEach((arc,j)=>{
        arc.mesh.visible=squeeze>.02;
        if(squeeze>.02)arc(u=>[(j?1:-1)*(2.23-.95*u),-.69,.21,(u<.7?.036:.15*(1-u)/.3)*squeeze]);
      });
      if(tear>.1){
        bleed.visible=true;
        bleed.scale.set(.075*tear,.14*tear,.074*tear);
        bleed.position.set(0,-1.38,-radius(-1.38)+.091);
      }
      return [
        ["Hard stool",0,.8,.82,.28],["Posterior tear",0,-.79,-1,.34],
        ["Sphincter spasm",1.33,-.69,.2,.74],["Healing lining",0,-.79,-1,.36]
      ][i];
    }
    if(piles){
      const swell=key(t,0,.85,1,0,0), low=key(t,0,0,0,1,0);
      const descent=key(t,0,.19,.69,0,0);
      cushions.forEach(({sac,veins,sign})=>{
        const q=sign===1?swell:0;
        const x=sign*(.93-.29*q),y=.74-(sign===1?descent:0),rx=.24+.29*q,ry=.42+.36*q;
        sac.position.set(x,y,-.32);sac.scale.set(rx,ry,rx);
        veins.forEach((tube,j)=>tube(u=>{
          const a=(u-.5)*PI*.89,phi=(j-2.5)*.42+.17*cos(15*u+j);
          return [x+rx*sin(phi)*cos(a),y+ry*sin(a),-.32+rx*cos(a)*cos(phi),.032+.039*q];
        }));
      });
      clot.visible=low>.01;
      clot.position.set(-1.39,-1.77,.17);
      clot.scale.set(.52*low,.405*low,.47*low);
      const blood=key(t,0,0,1,0);
      if(blood>.02){
        bleed.visible=drip.mesh.visible=true;
        bleed.scale.set(.094*blood,.175*blood,.09*blood);
        bleed.position.set(.42,-.52-1.17*blood,.04);
        drip(u=>[.42+.076*sin(6*u),-.29-u*(.23+1.17*blood),.045,.037*blood]);
      }
      return [
        ["Dentate line",0,.18,-1,.41],["Internal cushion",.64,.55,.12,.66],
        ["Bleeding surface",.44,-.31,.16,.72],["External clot",-1.39,-1.77,.62,.25],
        ["Swelling subsides",-1.4,-1.8,.18,.28]
      ][i];
    }
    const full=key(t,.14,1,.34,.055),length=key(t,.29,.71,1,1);
    const channel=u=>{
      const q=u*length;
      return [1.03+.94*smooth(q*2.65)+.85*smooth((q-.45)*2),-.02-1.93*pow2(q),.26];
    };
    duct(u=>[...channel(u),.148]);
    tract(u=>{const [x,y]=channel(u);return [x,y,.389,.056];});
    const cx=key(t,1.76,2.44,2.55,2.58),cy=key(t,-.22,-1.13,-1.21,-1.34);
    pocket.position.set(cx,cy,.38);
    pocket.scale.set(.711*full,.657*full,.4*full);
    pus.forEach(({mesh,x,y})=>{
      mesh.position.set(cx+.91*x*full,cy+.83*y*full,.41+full*(.37-.31*(x*x+y*y)));
      mesh.scale.setScalar(.114*full);
    });
    drop.visible=t>1.68;
    drop.position.set(2.82,-2.18,.4);
    drop.scale.setScalar(key(t,0,0,.155,.089));
    return [
      ["Blocked gland",1.76,-.22,.4,.68],["Pus under pressure",2.44,-1.12,.8,.81],
      ["Drainage opening",2.81,-1.95,.37,.86],["Persistent tract",1.98,-.5,.42,.74]
    ][i];
  }
  return {update,pitch:fissure?.04:.16,yaw:abscess?-.21:.14,turnLimit:.55};
}
function pow2(x){return x*x;}
