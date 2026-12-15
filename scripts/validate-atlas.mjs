// Node 22+. Check the 3D timeline geometry at and between the named views.
// No browser, graphics driver or npm install needed.
import assert from "node:assert/strict";
import {Group} from "../atlas/three/three.module.min.js";
import {studio} from "../atlas/studio.js";

globalThis.window=globalThis;
await import("../data/pathophys.js");
await import("../data/pathophys-atlas.js");

let count=0,views=0,samples=0;
for(const lecture of ["aki","ckd","acid-base","sodium-disorders","electrolytes"]){
  await import("../data/pathophys-"+lecture+".js");
  await import("../data/pathophys-detail-"+lecture+".js");
  const {default:build}=await import("../atlas/"+lecture+".js");
  const items=GU_PATHOPHYS.lectures.find(l=>l.id===lecture).groups.flatMap(g=>g.items);
  for(const item of items){
    const detail=GU_PATHOPHYS.details[item.id];
    const root=new Group(),tools=studio(root);
    const model=build(tools,item.slug);
    assert.ok(model.turnLimit>0 && Number.isFinite(model.pitch+model.yaw),item.id);
    if(detail.gases){
      assert.equal(detail.gases.length,detail.stages.length,item.id);
      for(const pair of detail.gases)assert.ok(pair.length===2&&pair.every(n=>n>0&&Number.isFinite(n)),item.id);
    }
    for(let t=0;t<=detail.stages.length-1;t+=.25){
      const context=item.id+" at "+t;
      const [name,x,y,z,side]=model.update(t);
      assert.ok(name&&[x,y,z,side].every(Number.isFinite)&&side>=0&&side<=1,context);
      root.updateMatrixWorld();
      let meshes=0;
      root.traverseVisible(obj=>{
        if(!obj.geometry)return;
        meshes++;
        assert.ok(obj.matrixWorld.elements.every(Number.isFinite),context);
        assert.ok(obj.geometry.attributes.position.array.every(Number.isFinite),context);
      });
      assert.ok(meshes>0,context);
      samples++;
    }
    views+=detail.stages.length;
    count++;
    tools.clean();
  }
}
console.log(count+" conditions, "+views+" views, "+samples+" geometry checks passed");
