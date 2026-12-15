// Register one lecture's interactive models and exam comparisons.
(function(P) {
  P.atlas=function(lecture,comparisons=[]) {
    function comparisonImages(slug) {
      const set=comparisons.find(group=>group.some(row=>row[0]===slug));
      if(!set)return "";
      return '<div class="atlas-compare">'+set.map(([id,i,name,cue])=>
        `<div><img loading="lazy" width="1056" height="600" src="atlas/stills/${id}-${i}.webp" alt="${cue}">
          <b>${name}</b><span>${cue}</span></div>`).join("")+'</div>';
    }
    function lesson(slug, view, stages, care, question, answer) {
      const id=lecture+"|"+slug;
      const control=(cmd,name,symbol)=>'<button type="button" data-action="'+cmd+'" aria-label="'+name+'" title="'+name+'">'+symbol+'</button>';
      const steps=stages.map(([name],i)=>'<button type="button" data-step="'+i+'" aria-pressed="'+(i===0)+'">'+name+'</button>').join("");
      P.detail(id, {stages,slug,html:`
        <section class="pa atlas" data-atlas="${id}">
          <div class="atlas-stage">
            <div class="atlas-window">
              <img src="atlas/stills/${slug}-0.webp" alt="${stages[0][2]}">
            </div>
            <div class="atlas-tools" hidden>
              ${control("out","Zoom out","−")}${control("in","Zoom in","+")}${control("reset","Reset view","↺")}
            </div>
            <div class="atlas-meta"><span>${view}</span><span class="atlas-hint">Rendered view</span></div>
          </div>
          <div class="atlas-time">
            <button type="button" class="atlas-play">▶︎ Play</button>
            <input type="range" min="0" max="${stages.length-1}" step=".01" value="0" aria-label="Explore stages">
            <output>1 / ${stages.length}</output>
          </div>
          <div class="atlas-steps" role="group" aria-label="Choose a view">${steps}</div>
          <div class="atlas-caption" aria-live="polite"><b>${stages[0][1]}</b><span>${stages[0][2]}</span></div>
          <div class="pa-care"><b>Clinical link</b>${care}</div>
          <details><summary><small>Test yourself</small>${question}</summary><div>${answer}</div>${comparisonImages(slug)}</details>
        </section>`});
    }

    return lesson;
  };
})(Pathophys);
