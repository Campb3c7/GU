// Shared anatomy and motion for the renal, acid-base and electrolyte models.
import {sin,cos,tau,PI,bell,smooth,color} from "./studio.js";
import {OctahedronGeometry} from "./three/three.module.min.js";
export const red="#cc3349", blue="#529cd8", water="#55d6f4", gold="#ffbc56", violet="#a88bed", green="#7ae7bd", pink="#ea8069", cream="#f3cb98";
export const series=(n,fn)=>Array.from({length:n},(_,i)=>fn(i));
export function scene(update,anchors,yaw=-.19,pitch=.17){
  return {pitch,yaw,turnLimit:1,focus:t=>[.06*sin(1.8*t),.1*sin(1.5*t)],update(t){
    const i=Math.round(t);
    const pin=update(t,i);
    return pin||anchors[i];
  }};
}
export function place(mesh,x,y,z,r){
  mesh.visible=r>.001;
  mesh.position.set(x,y,z);
  if(mesh.visible)mesh.scale.setScalar(r);
}
export function dots(tools,n,c,crystal=false){
  const geo=crystal?new OctahedronGeometry(1):null;
  return series(n,i=>{
    const obj=geo?tools.mesh(geo,c,"wet"):tools.ball(0,0,0,1,1,1,c,"wet");
    obj.rotation.set(i*1.23,i*.6,i*.34);
    return obj;
  });
}
// A longitudinally opened vessel. X is the direction of flow.
export function lumen({sheet,vessel},x,y,z,length,outer,inside){
  const back=sheet(58,24,null,"skin");
  const rims=[-1,1].map(()=>vessel(outer,"wet"));
  const edge=color(outer),base=color(inside);
  return (radius,thickness=.09)=>{
    back((u,v)=>{
      const r=radius(u),a=v*PI;
      return [x+length*u,y+r*cos(a),z-r*sin(a),base.clone().lerp(edge,.48*cos(a)**2)];
    });
    rims.forEach((rim,j)=>rim(u=>[x+u*length,y+(j?1:-1)*radius(u),z,thickness]));
  };
}
export function blood(tools,x,y,z,length,n=10){
  const cells=series(n,i=>{
    const cell=tools.sheet(22,14,red,"wet");
    const obj=cell((u,v)=>{
      const d=sin(PI*v);
      return [cos(tau*u)*d,sin(tau*u)*d,.52*cos(PI*v)*(.38+1.2*d*d)];
    });
    obj.rotation.set(.4*sin(i*7),i*.51,.52*cos(i));
    return obj;
  });
  return (t,r,count=n,scale=.22)=>{
    cells.forEach((obj,i)=>{
      const u=((i+.5)*.618+t)%1;
      place(obj,x+u*length,y+.61*r(u)*sin(i*7),z-.26*r(u),scale*smooth(count-i)*Math.min(1,r(u)*3));
    });
  };
}
export function tuft(tools,x,y,z,size){
  const {vessel}=tools;
  const loops=series(6,(_,i)=>vessel(i%2?red:"#e96b5e","wet",48));
  const capsule=tools.sheet(48,24,"#e4ac7d","skin");
  return (scale=1,scar=0)=>{
    const r=size*scale;
    capsule((u,v)=>[x+r*sin(PI*v)*cos(tau*u),y+r*sin(PI*v)*sin(tau*u),z-r*cos(PI*v/2)]);
    loops.forEach((strand,j)=>strand(u=>{
      const a=tau*j/6+u*1.45,d=.26+.5*sin(u*PI);
      return [x+r*d*cos(a),y+r*d*sin(a),z+r*(.19*sin(tau*u+j)+.22),r*(.14-.066*scar)];
    }));
  };
}
// Coronal kidney section, medullary pyramids, collecting system and ureter.
export function kidney({sheet,ball,strand},x,y,z,s){
  const shell=sheet(72,34,"#a93a46","skin");
  function outline(a,r){
    return [x+s*r*(1.32*cos(a)-.81*bell(3.4*sin(a))*Math.max(0,cos(a))),y+s*r*1.83*sin(a),z];
  }
  shell((u,v)=>{
    const [px,py]=outline(tau*u,sin(v*PI/2));
    return [px,py,z-s*cos(v*PI/2)];
  });
  sheet(72,16,null,"skin")((u,v)=>[...outline(tau*u,v),color("#b7484a").lerp(color("#f89374"),v*.94)]);
  for(let j=0;j<7;j++){
    const a=.79+j*.777;
    const [px,py]=outline(a,.66);
    const cone=ball(px,py,z+.025*s,.245*s,.41*s,.11*s,"#ae3a45","skin");
    cone.rotation.z=a-PI/2;
    const [ix,iy]=outline(a,.39);
    strand([[x+.32*s,y,z+.14*s],[x+(ix-x)*.61,y+(iy-y)*.38,z+.14*s],[ix,iy,z+.14*s]],.087*s,cream);
  }
  strand([[x+.25*s,y,z+.14*s],[x+.95*s,y-.53*s,z+.11*s],[x+s,y-1.97*s,z+.1*s]],s*.125,cream);
  return ball(x+.3*s,y,z+.16*s,.34*s,.56*s,.135*s,cream,"wet");
}
