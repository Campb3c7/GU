import {tau,sin,cos,pow,exp,sqrt,abs,max,min,lerp,key,bell,color,random,smooth} from "./studio.js";

// Macro section through squamous epithelium. A shared deformation field moves
// the epidermal surface and changes its color as the lesion evolves.
export function skin({sheet,ball,vessel,strand},slug){
  const hsv=slug==="genital-herpes",hpv=slug==="genital-warts",syph=!hsv&&!hpv;
  const rand=random(182);
  const top=sheet(138,76,null,"skin");
  const base=color("#d89179"),rash=color("#c23843"),pale=color("#ffd7ac"),crater=color("#a72836");
  const Y=(x,z)=>.57+.052*cos(x*1.7+z)+.038*sin(3*z-x)+.023*sin(7*x)*sin(5*z);
  const X=3.68,Z=1.69;
  // Continuous layers, with the corrugated dermal junction visible on cut edges.
  const layers=[
    [0,.094,"#f7b295"],[.094,.37,"#a64b56"],[.37,1.57,"#e68871"],[1.57,2.22,"#a4503d"]
  ];
  for(const [start,end,tint] of layers){
    for(const face of [0,1,2,3]){
      sheet(84,6,tint,"skin")((u,v)=>{
        const x=face<2?(2*u-1)*X:face===2?X:-X;
        const z=face>=2?(2*u-1)*Z:face===0?Z:-Z;
        const depth=lerp(start,end,v);
        const junction=smooth(depth/.27)*.088*sin(13*x+13*z)*bell((depth-.37)/.4);
        return [x,Y(x,z)-depth-junction,z];
      });
    }
  }
  sheet(32,16,"#ae6045","skin")((u,v)=>{
    const x=X*(2*u-1),z=Z*(2*v-1);
    return [x,Y(x,z)-2.22,z];
  });
  for(let j=0;j<3;j++)for(let i=0;i<23;i++){
    const x=-3.51+i*.316+.05*rand();
    ball(x,-1.48+j*.185+.065*rand(),Z-.08,.15+.1*rand(),.14+.07*rand(),.19,"#efb05c","wet");
  }
  for(const sign of [-1,1]) for(let i=0;i<10;i++)ball(sign*(X-.11),-1.34,-1.48+i*.33,.19,.28,.22,"#edaa58","skin");
  // Superficial vascular plexus and fine branching capillaries.
  for(const sign of [-1,1]){
    const tint=sign===1?"#b32b44":"#584d8b";
    const vesselY=x=>-.8+.065*sin(3*x+sign)+.126*sign;
    vessel(tint,"wet",76)(u=>{
      const x=2*X*u-X;
      return [x,vesselY(x),Z+.016,.058];
    });
    for(let i=0;i<11;i++){
      const x=-3.26+i*.63+sign*.07;
      const h=Y(x,Z)-.46;
      strand([[x,vesselY(x),Z],[x+.07*sign,-.42,Z+.05],[x-.15*sign,h-.11,Z+.05],[x,h,Z+.02]],.018,tint);
    }
  }
  const blisters=[[-1.05,.04,.4],[-.59,-.63,.345],[-.16,.3,.46],[.26,-.51,.36],[.65,.55,.31],[1.01,-.19,.4]];
  const caps=hsv?blisters.map(()=>sheet(36,16,null,"wet")):[];
  // Thin, wet roofs over a second, smaller fluid volume.
  const liquid=hsv?blisters.map(([x,z,r])=>ball(x,Y(x,z),z,r,r,r,"#bb8881","wet")):[];
  if(hsv){
    const roof=caps[0].mesh.material.clone();
    roof.transparent=true;
    roof.opacity=.61;
    roof.depthWrite=false;
    roof.shininess=70;
    for(const cap of caps){cap.mesh.material=roof;cap.mesh.castShadow=false;}
  }
  const pulses=[],spirochetes=[],papillae=[],cells=[];
  if(hsv){
    strand([[-3.6,-.51,1.83],[-2.22,-.35,1.81],[-1.17,-.5,1.8],[.12,-.19,1.81],[.26,.11,1.8]],.061,"#ffbc54");
    for(let i=0;i<4;i++){
      strand([[-.24,-.22,1.82],[.24*i,-.09,1.81],[.32*i,.1,1.79]],.032,"#ffbc54");
      pulses.push(ball(0,0,0,.096,.087,.083,"#fff0a0","glow"));
    }
  }
  if(syph){
    for(let i=0;i<8;i++){
      const helix=vessel("#ffe282","glow",53,7);
      const x=i<2?-.63+i*.8:-3.4+(i-2)*1.22, y=i<2?.14:-.44+.16*cos(i*2);
      helix(u=>[x+u*.58,y+.067*sin(26*u),1.85+.057*cos(26*u),.021]);
      spirochetes.push(helix.mesh);
    }
  }
  if(hpv){
    for(let j=0;j<2;j++)for(let i=0;i<12;i++){
      cells.push(ball(-.92+i*.16,.21+.11*j+.04*cos(2*i),Z+.046,.088,.083,.08,"#e890a0","wet"));
    }
    // Stalks with lobulated tips. Each branch grows outward from its center.
    for(let i=0;i<57;i++){
      const a=i*2.4, d=sqrt(i/57), x=d*1.44*cos(a), z=d*.87*sin(a);
      const h=(1.6-.72*d)*(.66+.48*rand()), tilt=.18+.36*rand();
      const tint=color(["#c46f67","#d28a78","#c27d71","#da8d80"][i%4]);
      const form=sheet(14,22,null,"skin");
      papillae.push(q=>{
        const height=h*q, radius=.224*q;
        form.mesh.visible=q>.01;
        if(!form.mesh.visible)return;
        form((u,v)=>{
          const theta=tau*u;
          const size=radius*(.54+.5*v+.13*sin(17*v+2*i)+.066*cos(4*theta))*sqrt(max(0,1-pow(v,9)));
          return [x+size*cos(theta)+tilt*v*q*cos(a),Y(x,z)-.1+v*height,z+size*sin(theta)+tilt*v*q*sin(a),
            tint.clone().multiplyScalar(.6+.47*v+.055*cos(9*theta))];
        });
      });
    }
  }

  function update(t){
    const i=Math.round(t);
    const bump=key(t,0,1,.28,0),open=key(t,0,0,1,0);
    const red=key(t,.09,.82,1,.05,hsv?.9:0);
    const fluid=key(t,0,1,0,0,.81);
    const growth=key(t,0,.36,1,0);
    top((u,v)=>{
      const x=(2*u-1)*X,z=(2*v-1)*Z;
      let y=Y(x,z);
      const dist=sqrt(x*x+z*z);
      const tint=base.clone().multiplyScalar(.97+.024*cos(x*7+4*sin(z*6))+.02*sin(x*41+z*18)*cos(z*43-x*19));
      if(syph){
        const d=dist+.022*cos(x*16)*sin(z*13);
        y+=.56*bump*bell(d/.66)+open*(.21*bell((d-.81)/.23)-.45*smooth((.74-d)/.22));
        tint.lerp(rash,red*bell(d/1.31)).lerp(pale,open*.65*bell((d-.73)/.1)).lerp(crater,open*smooth((.67-d)/.14));
      }else if(hsv){
        tint.lerp(rash,.48*red*exp(-x*x/2.9-z*z));
        for(const [cx,cz,r] of blisters){
          const d=sqrt((x-cx)**2+(z-cz)**2)/r;
          y+=.071*red*bell((d-.96)/.29)-.16*open*smooth((1-d)/.4);
          tint.lerp(rash,.68*red*bell(d/1.4)).lerp(pale,open*.83*bell((d-.83)/.16)).lerp(crater,open*smooth((.82-d)/.18));
        }
      }else{
        y+=growth*.21*bell(dist/1.4);
        tint.lerp(rash,growth*.46*bell(dist/1.46));
      }
      return [x,y,z,tint];
    });
    if(hsv){
      caps.forEach((cap,j)=>{
        const [x,z,r]=blisters[j];
        cap.mesh.visible=liquid[j].visible=fluid>.02;
        liquid[j].scale.set(.91*r*min(1,fluid*2),.97*fluid*r,.91*r*min(1,fluid*2));
        if(fluid>.02)cap((u,v)=>{
          const d=r*sqrt(1-v*v)*min(1,fluid*2);
          const xx=x+cos(tau*u)*d, zz=z+sin(tau*u)*d;
          return [xx,Y(xx,zz)+v*fluid*r*1.2,zz,color("#dc786d").lerp(color("#e6f4ed"),v*.83)];
        });
      });
      pulses.forEach((pulse,j)=>{
        const f=(t+j*.22)%1;
        pulse.visible=t<.95||t>3;
        pulse.position.set(-3.55+3.63*f,-.43+.08*sin(f*8)+.23*f,1.87);
      });
      return [
        ["Sensory nerve",-1.22,-.46,1.84,.25],["Grouped vesicles",-.16,.98,.3,.65],
        ["Shallow ulcers",-.16,.45,.3,.64],["Skin heals",0,.61,.05,.62],["Reactivation",1,.91,-.19,.72]
      ][i];
    }
    if(hpv){
      cells.forEach((cell,j)=>cell.visible=t<2.6||j===11||j===12);
      papillae.forEach((grow,j)=>grow(growth*(j<20?1:smooth(growth*1.7))));
      return [
        ["Basal layer",.05,.27,1.8,.28],["Raised papules",0,.93,.15,.66],
        ["Solid fronds",.32,1.88,.15,.78],["Surface clears",.13,.62,0,.62]
      ][i];
    }
    spirochetes.forEach((g,j)=>{g.visible=(j<2||t>.3+j*.075)&&t<3.14+j*.1;});
    return [
      ["Entry site",-.28,.14,1.85,.38],["Firm papule",0,1.17,0,.68],
      ["Ulcer base",0,.42,-.27,.62],["Infection persists",.56,-.57,1.85,.72],["After treatment",.13,.58,0,.65]
    ][i];
  }
  return {pitch:.61,yaw:-.34,update,turnLimit:1,
    focus:t=>[
      syph?key(t,-.16,.03,.28,-.16,-.02):hsv?key(t,-.14,.1,.31,.05,.12):key(t,-.2,.02,.04,-.1),
      .16*sin(t*1.7)
    ]};
}
