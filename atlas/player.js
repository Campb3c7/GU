// One active player for the Pathophysiology view. Stills remain usable without WebGL.
(function () {
  const view=document.getElementById("pathophys-view");
  let current=null;
  function mount(el) {
    const {slug,stages,gases}=window.GU_PATHOPHYS.details[el.dataset.atlas];
    const get=s=>el.querySelector(s);
    const tools=get(".atlas-tools"), hint=get(".atlas-hint"), range=get("input"), play=get(".atlas-play");
    const steps=[...el.querySelectorAll("[data-step]")], last=steps.length-1;
    let frame, model, closed=false, position=0, selected=-1, playing=false;
    const reduced=matchMedia("(prefers-reduced-motion: reduce)");
    let panel;
    if(gases){
      panel=document.createElement("div");
      panel.className="atlas-gases";
      panel.setAttribute("aria-label","Illustrative blood gas");
      get(".atlas-caption").before(panel);
    }
    function draw(value){
      if(gases){
        const j=Math.floor(value),u=value-j,q=u*u*(3-2*u);
        const [co2,base]=gases[j].map((a,k)=>a+(gases[Math.min(j+1,last)][k]-a)*q);
        const ph=6.1+Math.log10(base/(.03*co2));
        panel.innerHTML="<span>pH <b>"+ph.toFixed(2)+"</b></span><span>PaCO₂ <b>"+Math.round(co2)+"</b> mmHg</span><span>HCO₃⁻ <b>"+Math.round(base)+"</b> mEq/L</span>";
      }
      position=value;
      const i=Math.round(value);
      range.value=value;
      range.style.setProperty("--fill",value/last*100+"%");
      if(i!==selected){
        selected=i;
        const [title,headline,body]=stages[i];
        steps.forEach((b,j)=>b.setAttribute("aria-pressed",String(i===j)));
        get("output").textContent=(i+1)+" / "+steps.length;
        range.setAttribute("aria-valuetext",title);
        get(".atlas-caption b").textContent=headline;
        get(".atlas-caption span").textContent=body;
        if(!model){
          get("img").src="atlas/stills/"+slug+"-"+i+".webp";
          get("img").alt=body;
        }
      }
      if(model)model.draw(value);
    }
    function pause(){
      cancelAnimationFrame(frame);
      playing=false;
      play.textContent=position===last?"↻ Replay":"▶︎ Play";
    }
    function seek(to) {
      pause();
      const from=position, start=performance.now();
      function tick(now){
        // The first frame timestamp can precede the click on a busy main thread.
        const q=Math.max(0,Math.min(1,(now-start)/850));
        draw(from+(to-from)*q);
        if(q<1) frame=requestAnimationFrame(tick);
        else pause();
      }
      // Avoid passing through unrelated variants on a direct jump.
      if(!model||reduced.matches||Math.abs(from-to)>1){draw(to);pause();}
      else frame=requestAnimationFrame(tick);
    }
    function run(){
      if(playing){pause();return;}
      pause();
      if(position===last)draw(0);
      // Keep the finding and its explanation together while playing.
      const rect=el.querySelector(".atlas-caption").getBoundingClientRect();
      if(rect.bottom>innerHeight)el.scrollIntoView({block:"start",behavior:reduced.matches?"instant":"smooth"});
      playing=true;
      play.textContent="Ⅱ Pause";
      let start=performance.now(), from=position;
      function tick(now){
        const q=Math.max(0,Math.min(1,(now-start-4600)/1800));
        const to=Math.min(last,Math.floor(from)+1);
        if(q>0 && (q===1 || (model && !reduced.matches)))draw(from+(to-from)*q);
        if(q===1){
          if(to===last){pause();return;}
          start=now;
          from=to;
        }
        frame=requestAnimationFrame(tick);
      }
      frame=requestAnimationFrame(tick);
    }
    el.addEventListener("click",e=>{
      const btn=e.target.closest("button");
      if(!btn)return;
      if(btn===play)run();
      else if(btn.dataset.step!==undefined)seek(+btn.dataset.step);
      else if(model)model.control(btn.dataset.action);
    });
    range.oninput=()=>{pause();draw(+range.value);pause();};
    const hidden=()=>{if(document.hidden)pause();};
    document.addEventListener("visibilitychange",hidden);
    draw(0);
    function fallback(){
      model?.dispose();
      model=null;
      tools.hidden=true;
      hint.textContent="Rendered view";
      selected=-1;
      draw(position);
      get("img").hidden=false;
    }
    const lecture=el.dataset.atlas.split("|")[0];
    const module=lecture==="gu-history-physical"?null:import("./"+lecture+".js");
    Promise.all([import("./viewer.js?v=2"),module]).then(([{createViewer},models])=>{
      if(closed)return;
      model=createViewer(get(".atlas-window"),slug,fallback,models?.default);
      draw(position);
      get("img").hidden=true;
      tools.hidden=false;
      hint.textContent="Drag to turn";
    }).catch(error=>{
      if(!closed){ console.warn("Using rendered atlas views",error); fallback(); }
    });
    return {el,dispose(){
      closed=true;
      pause();
      document.removeEventListener("visibilitychange",hidden);
      model?.dispose();
    }};
  }
  function sync(){
    const el=view.hidden?null:view.querySelector("[data-atlas]");
    if(el===current?.el)return;
    current?.dispose();
    current=el?mount(el):null;
  }
  const watch=new MutationObserver(sync);
  watch.observe(document.getElementById("pathophys-content"),{childList:true});
  watch.observe(view,{attributes:true,attributeFilter:["hidden"]});
  sync();
})();
