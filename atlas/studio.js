// Model coordinates are in teaching units, with +Y superior and +Z toward the viewer.
import * as T from "./three/three.module.min.js";
export const {PI,sin,cos,pow,exp,sqrt,abs,max,min}=Math;
export const tau=PI*2;
export const clamp=x=>max(0,min(1,x));
export function smooth(t){ t=clamp(t);return t*t*(3-2*t); }
export const lerp=(a,b,q)=>a+(b-a)*q;
export function key(t,...values){
  const i=min(Math.floor(t),values.length-1);
  return lerp(values[i],values[i+1]??values[i],smooth(t-i));
}
export const bell=x=>exp(-x*x);
export const color=x=>new T.Color(x);
export function random(seed){
  return ()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
}

export function studio(root) {
  const buffers=new Map(), surfaces=new Map();
  const rand=random(21);
  const map=new T.DataTexture(Uint8Array.from({length:128*128},()=>rand()*256),128,128,T.RedFormat);
  map.wrapS=map.wrapT=T.RepeatWrapping;
  map.magFilter=map.minFilter=T.LinearFilter;
  map.repeat.set(3,2);
  map.needsUpdate=true;
  function material(tint,finish){
    const id=tint+finish;
    if(!surfaces.has(id)){
      const gloss=finish==="wet", rough=finish==="skin";
      const mat=new T.MeshPhongMaterial({
        color:tint||0xffffff,side:T.DoubleSide,vertexColors:!tint,
        specular:gloss?0x847475:rough?0x352424:0x221921,shininess:gloss?48:26,
        ...(rough?{bumpMap:map,bumpScale:.012}:{}),
        ...(finish==="glow"?{emissive:tint,emissiveIntensity:.48}:{})
      });
      surfaces.set(id,mat);
    }
    return surfaces.get(id);
  }
  function mesh(geo,tint,finish="matte"){
    const obj=new T.Mesh(geo,material(tint,finish));
    obj.castShadow=finish!=="glow";
    obj.receiveShadow=true;
    root.add(obj);
    return obj;
  }
  function ball(x,y,z,rx,ry,rz,c,f){
    if(!buffers.has("sphere"))buffers.set("sphere",new T.SphereGeometry(1,32,24));
    const obj=mesh(buffers.get("sphere"),c,f);
    obj.position.set(x,y,z);
    obj.scale.set(rx,ry,rz);
    return obj;
  }
  function strand(points,r,c,f){
    const curve=new T.CatmullRomCurve3(points.map(pt=>new T.Vector3(...pt)));
    return mesh(new T.TubeGeometry(curve,max(14,points.length*3),r,9,false),c,f);
  }
  // Indexed UV grid. Deformations update existing buffers instead of allocating
  // new meshes on every slider or playback event.
  function sheet(nx,ny,c,finish){
    const geo=new T.PlaneGeometry(1,1,nx,ny);
    const {position,uv}=geo.attributes;
    const colors=new T.BufferAttribute(new Float32Array(position.count*3),3);
    if(!c) geo.setAttribute("color",colors);
    const obj=mesh(geo,c,finish);
    function shape(sample){
      let i=0;
      for(let j=0;j<=ny;j++)for(let h=0;h<=nx;h++,i++){
        const [x,y,z,col]=sample(h/nx,j/ny);
        position.setXYZ(i,x,y,z);
        uv.setXY(i,h/nx,j/ny);
        if(col) colors.setXYZ(i,col.r,col.g,col.b);
      }
      position.needsUpdate=colors.needsUpdate=true;
      geo.computeVertexNormals();
      geo.computeBoundingSphere();
      return obj;
    }
    shape.mesh=obj;
    return shape;
  }
  // A deformable tube with varying radius along its centerline.
  function vessel(c,finish,n=40,m=12){
    const grid=sheet(n,m,c,finish);
    const point=new T.Vector3(),axis=new T.Vector3(),side=new T.Vector3(),up=new T.Vector3();
    const ref=new T.Vector3(0,0,1);
    function bend(sample){
      const data=[];
      for(let i=0;i<=n;i++)data.push(sample(i/n));
      return grid((u,v)=>{
        const i=Math.round(u*n), q=data[i];
        axis.fromArray(data[min(n,i+1)]).sub(point.fromArray(data[max(0,i-1)])).normalize();
        side.crossVectors(axis,ref).normalize();
        up.crossVectors(axis,side);
        point.fromArray(q).addScaledVector(side,q[3]*cos(tau*v)).addScaledVector(up,q[3]*sin(tau*v));
        return [point.x,point.y,point.z];
      });
    }
    bend.mesh=grid.mesh;
    return bend;
  }
  function clean(){
    const geo=new Set();
    root.traverse(m=>{if(m.geometry)geo.add(m.geometry);if(m.material)m.material.dispose();});
    geo.forEach(g=>g.dispose());
    surfaces.forEach(m=>m.dispose());
    map.dispose();
  }
  return {mesh,ball,strand,sheet,vessel,clean};
}
