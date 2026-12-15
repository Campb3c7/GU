// Shared drawing tools. Each lecture composes its own 360 × 210 diagrams.
// All coordinates and markup are authored locally. Only the active frame is mounted.
(function (P) {
  "use strict";
  const red="#ff938c", gold="#ffd481", blue="#81cdfb", mint="#71e2c1", lilac="#c9adff", ink="#101922", white="#f4f2ed";
  const path=(d,s=red,w=2,f="none")=>`<path d="${d}" stroke="${s}" stroke-width="${w}" fill="${f}"/>`;
  const oval=(x,y,rx,ry=rx,f=red,s="none",w=2)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
  const label=(x,y,str,c=white,size=13)=>`<text x="${x}" y="${y}" fill="${c}" font-size="${size}">${str}</text>`;
  const line=(x,y,X,Y,c=white,w=1.4)=>path(`M${x} ${y}L${X} ${Y}`,c,w);
  function arrow(x,y,X,Y,c=gold) {
    const a=Math.atan2(Y-y,X-x), dx=Math.cos(a), dy=Math.sin(a);
    return '<g class="pa-flow">'+line(x,y,X-dx*5,Y-dy*5,c,3)+'</g>'+
      path(`M${X} ${Y}l${-10*dx+5*dy} ${-10*dy-5*dx}l${-10*dy} ${10*dx}Z`,c,1,c);
  }
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join("");
  const group=(x,y,k,art)=>`<g transform="translate(${x} ${y}) scale(${k})">${art}</g>`;
  const ring=(x,y,r=10,c=gold)=>oval(x,y,r,r,c+"25",c,2.5);
  const stop=(x,y,r=8)=>line(x-r,y-r,x+r,y+r,red,4)+line(x-r,y+r,x+r,y-r,red,4);
  const tube=(d,w=18,c=blue,f=ink)=>path(d,c,w)+path(d,f,w-4);
  const dots=(x,y,n,c=gold,r=3,step=12,cols=5)=>repeat(n,i=>oval(x+i%cols*step,y+Math.floor(i/cols)*step,r,r,c));
  const escape=s=>s.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");
  function story(lecture) {
    return function (slug,question,answer,care,...frames) {
      const id=lecture+"|"+slug;
      const tabs=frames.map(([name],i)=>`<button type="button" data-frame="${i}" aria-pressed="${!i}">${i+1} · ${escape(name)}</button>`).join("");
      const panels=frames.map(([name,art,caption])=>`<figure><svg viewBox="0 0 360 210" role="img" aria-label="${escape(name+" — "+caption).replaceAll('"',"&quot;")}">${art}</svg>
        <figcaption>${escape(caption)}</figcaption></figure>`);
      P.detail(id,{panels,html:`<section class="pa" data-story="${id}">
        <div class="pa-tabs" role="group" aria-label="Illustration steps">${tabs}</div>
        <div class="pa-panel" aria-live="polite">${panels[0]}</div>
        <div class="pa-care"><b>Clinical link</b> ${escape(care)}</div>
        <details><summary><small>Test yourself</small>${escape(question)}</summary><div>${escape(answer)}</div></details>
      </section>`});
    };
  }
  P.art={red,gold,blue,mint,lilac,ink,white,path,oval,label,line,arrow,repeat,group,ring,stop,tube,dots,story};
})(window.Pathophys);
