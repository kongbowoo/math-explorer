/* Original cumulative whiteboard narration. All wording comes from this site's own lesson data. */
(()=>{
function formula(node,value){
 if(window.katex&&window.MathHybrid){try{window.katex.render(window.MathHybrid.latex(value),node,{throwOnError:false,strict:false,trust:false});return}catch{}}
 node.textContent=value;
}
function attach(card,data){
 const panel=card.querySelector('.cv-board'),rows=[...panel.querySelectorAll('.cv-board-row')];let previous=-1,animations=[];
 rows.forEach((row,i)=>{row.querySelector('.cv-board-label').textContent=data.steps[i][0];row.querySelector('.cv-board-narration').textContent=data.steps[i][1];formula(row.querySelector('.cv-board-equation'),data.steps[i][2])});
 function clear(){for(const a of animations)a.kill?.();animations=[];rows.forEach(r=>r.querySelectorAll('.cv-board-label,.cv-board-narration,.cv-board-equation').forEach(el=>{el.style.removeProperty('clip-path');el.style.removeProperty('opacity')}))}
 function update(step,opts={}){
  rows.forEach((row,i)=>{row.hidden=i>step;row.classList.toggle('is-current',i===step);row.classList.toggle('is-complete',i<step)});
  if(step===previous&&!opts.instant)return;clear();
  const row=rows[step];if(row&&!opts.instant&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
   const pieces=[row.querySelector('.cv-board-label'),row.querySelector('.cv-board-narration'),row.querySelector('.cv-board-equation')];
   if(window.gsap){const tl=window.gsap.timeline();let duration=.28/(opts.speed||1);pieces.forEach((p,i)=>{tl.fromTo(p,{clipPath:'inset(0 100% 0 0)',opacity:.35},{clipPath:'inset(0 0% 0 0)',opacity:1,duration:i===2?duration*1.6:duration,ease:'power1.inOut'},i*duration*.85)});animations.push(tl)}
   else{row.classList.remove('is-drawing');void row.offsetWidth;row.classList.add('is-drawing')}
  }
  previous=step;panel.dataset.progress=(step+1)+' / '+rows.length;
 }
 function refresh(){rows.forEach((row,i)=>formula(row.querySelector('.cv-board-equation'),data.steps[i][2]))}
 function ink(svg,speed=1){
  if(!svg||!window.gsap||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  let paths=[...svg.querySelectorAll('path,line,polygon,polyline,circle,rect')].filter(el=>el.getAttribute('stroke')&&el.getAttribute('stroke')!=='none'&&typeof el.getTotalLength==='function').slice(0,24);
  for(const [i,el] of paths.entries()){const n=el.getTotalLength();if(!(n>0))continue;const old=el.getAttribute('stroke-dasharray');if(old)continue;const a=window.gsap.fromTo(el,{strokeDasharray:n+' '+n,strokeDashoffset:n},{strokeDashoffset:0,duration:.45/speed,delay:i*.022/speed,ease:'power2.out',onComplete:()=>{el.style.removeProperty('stroke-dasharray');el.style.removeProperty('stroke-dashoffset')}});animations.push(a)}
 }
 return {update,refresh,ink,dispose:clear}
}
window.MathBoard={attach};
})();
