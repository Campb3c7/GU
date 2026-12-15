import * as T from "./three/three.module.min.js";
import {studio,min,max} from "./studio.js";
import {outlet,descent} from "./congenital.js";
import {skin} from "./skin.js";
import {canal} from "./canal.js";

const models={
  hypospadias:outlet,epispadias:outlet,cryptorchidism:descent,
  syphilis:skin,"genital-herpes":skin,"genital-warts":skin,
  hemorrhoids:canal,"anal-fissure":canal,"perianal-abscess-and-anal-fistula":canal
};
export function createViewer(host,slug,onLost,build=models[slug]){
  const renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:"low-power"});
  const canvas=renderer.domElement;
  renderer.setPixelRatio(min(2,devicePixelRatio));
  renderer.shadowMap.enabled=true;
  renderer.shadowMap.type=T.PCFSoftShadowMap;
  const scene=new T.Scene(), root=new T.Group(), tools=studio(root);
  const camera=new T.OrthographicCamera(-5,5,3,-3,.1,60);
  camera.position.z=18;
  scene.add(root,new T.HemisphereLight(0xfff3ee,0xd0bded,1.4));
  function light(c,power,x,y,z){
    const lamp=new T.DirectionalLight(c,power);
    lamp.position.set(x,y,z);
    scene.add(lamp);
    return lamp;
  }
  const key=light(0xffeedb,2.05,-5,9,7);
  key.castShadow=true;
  Object.assign(key.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:1,far:24});
  key.shadow.mapSize.set(1024,1024);
  key.shadow.normalBias=.018;
  key.shadow.bias=-.00035;
  light(0xa0e9ff,2.4,4,3,-5);
  light(0xffd1c2,.52,4,-3,4);
  const model=build(tools,slug);
  root.position.y=-.16;
  const overlay=document.createElement("div");
  overlay.innerHTML='<svg aria-hidden="true"><path stroke="#17212b" stroke-width="3" fill="none"/><path stroke="#ffde98" stroke-width="1.5" fill="none"/><circle r="5" fill="#162332" stroke="#ffde98" stroke-width="2"/></svg><span class="pin"></span>';
  const pin=overlay.querySelector(".pin"),dot=overlay.querySelector("circle");
  canvas.setAttribute("aria-hidden","true");
  host.append(canvas,overlay);
  canvas.addEventListener("webglcontextlost",onLost);
  let pitch=0,yaw=0,width,height,grab=null,anchor,active=true;
  let focus=[0,0];
  const reduced=matchMedia("(prefers-reduced-motion: reduce)");
  const pt=new T.Vector3();
  function paint(){
    if(!anchor||!width||!active)return;
    const turn=max(-model.turnLimit,min(model.turnLimit,yaw+model.yaw+focus[1]));
    const tilt=max(-.78,min(1.29,pitch+model.pitch+focus[0]));
    root.rotation.set(tilt,turn,0,"YXZ");
    const [name,x,y,z,side]=anchor;
    // Zoom toward the finding, keeping the pointer in frame even at the tip.
    pt.set(x,y,z).applyEuler(root.rotation).add(root.position);
    const weight=max(0,1-1/camera.zoom);
    camera.position.set(weight*pt.x,weight*pt.y,18);
    renderer.render(scene,camera);
    pt.set(x,y,z).applyMatrix4(root.matrixWorld).project(camera);
    const px=(pt.x+1)*width/2, py=(1-pt.y)*height/2;
    pin.textContent=name;
    const padding=pin.offsetWidth/2+6;
    const tx=max(padding,min(width-padding,width*side)),ty=max(20,height*.077);
    pin.style.left=tx+"px";
    pin.style.top=ty+"px";
    dot.setAttribute("cx",px);dot.setAttribute("cy",py);
    overlay.querySelectorAll("path").forEach(p=>p.setAttribute("d",`M${tx} ${ty}L${tx} ${ty+15}L${px} ${py}`));
    overlay.hidden=px<0||px>width||py<0||py>height;
  }
  function resize(){
    width=host.clientWidth;height=host.clientHeight;
    if(!width||!height)return;
    renderer.setSize(width,height,false);
    const hh=max(3.1,4.9*height/width),hw=hh*width/height;
    Object.assign(camera,{top:hh,bottom:-hh,right:hw,left:-hw});
    camera.updateProjectionMatrix();
    paint();
  }
  const observer=new ResizeObserver(resize);
  observer.observe(host);
  resize();
  canvas.onpointerdown=e=>{
    canvas.setPointerCapture(e.pointerId);
    grab=[e.clientX,e.clientY,yaw,pitch];
  };
  canvas.onpointermove=e=>{
    if(!grab)return;
    yaw=max(-1.15,min(1.15,grab[2]+(e.clientX-grab[0])*3/width));
    pitch=max(-.85,min(.85,grab[3]+(e.clientY-grab[1])*2/height));
    paint();
  };
  canvas.onlostpointercapture=()=>{grab=null;};
  return {
    draw(t){
      anchor=model.update(t);
      focus=model.focus && !reduced.matches?model.focus(t):[0,0];
      paint();
    },
    control(cmd){
      if(cmd==="reset"){pitch=yaw=0;camera.zoom=1;}
      else camera.zoom=min(2.2,max(.72,camera.zoom*(cmd==="in"?1.18:1/1.18)));
      camera.updateProjectionMatrix();paint();
    },
    dispose(){
      active=false;
      observer.disconnect();
      canvas.removeEventListener("webglcontextlost",onLost);
      canvas.remove();overlay.remove();
      tools.clean();key.shadow.dispose();renderer.dispose();
      if(!renderer.getContext().isContextLost())renderer.forceContextLoss();
    }
  };
}
