/* Cumulative whiteboard, with a playback clock shared by narration and ink. */
(()=>{
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp=n=>Math.max(0,Math.min(1,n));
function spoken(value){
 return String(value).replace(/(\d+)\s*千米\/小时/g,'每小时$1千米').replace(/(\d+)\s*米\/分钟/g,'每分钟$1米').replace(/(\d+(?:\.\d+)?)%/g,'百分之$1').replace(/\d+(?:\.\d+)?(?=x)/g,m=>m+' ').replace(/[+＋]/g,' 加 ').replace(/[−–-]/g,' 减 ').replace(/×/g,' 乘 ').replace(/÷/g,' 除以 ').replace(/=/g,' 等于 ').replace(/≈/g,' 约等于 ').replace(/[∶:]/g,' 比 ').replace(/°/g,' 度').replace(/\//g,'，').replace(/…/g,'依次加到').replace(/[()（）]/g,m=>m==='('||m==='（'?'，括号内，':'，括号结束，').replace(/\bx\b/g,'未知数 X');
}
function segments(data){return data.steps.map(s=>[s[0]+'。'+spoken(s[1]),spoken(s[2])]);}
function duration(value){return Math.max(2400,Math.min(14000,Array.from(value.replace(/\s/g,'')).length*230+900))}
function formula(node,value){
 if(window.katex&&window.MathHybrid){try{window.katex.render(window.MathHybrid.latex(value),node,{throwOnError:false,strict:false,trust:false});return}catch{}}
 node.textContent=value;
}
function letters(node,value){node.textContent='';node.setAttribute('aria-label',value);return Array.from(value,c=>{const span=document.createElement('span');span.textContent=c;span.className='cv-ink-char';span.setAttribute('aria-hidden','true');node.append(span);return span})}
function attach(card,data){
 const panel=card.querySelector('.cv-board'),rows=[...panel.querySelectorAll('.cv-board-row')];
 const pen=document.createElement('span');pen.className='cv-pen';pen.setAttribute('aria-hidden','true');pen.hidden=true;panel.append(pen);
 const cells=rows.map((row,i)=>{let title=row.querySelector('.cv-board-label'),copy=row.querySelector('.cv-board-narration'),eq=row.querySelector('.cv-board-equation');formula(eq,data.steps[i][2]);return {row,eq,chars:[...letters(title,data.steps[i][0]),...letters(copy,data.steps[i][1])],shown:-1}});
 function point(rect){const base=panel.getBoundingClientRect();pen.hidden=false;pen.style.transform='translate('+Math.round(rect.right-base.left)+'px,'+Math.round(rect.bottom-base.top-4)+'px) rotate(-46deg)'}
 function paint(step,phase=2,progress=1,active=false){
  const motion=active&&!reduced();pen.hidden=true;
  cells.forEach((c,i)=>{const current=i===step;c.row.hidden=i>step;c.row.classList.toggle('is-current',current);c.row.classList.toggle('is-complete',i<step);if(i>step)return;
   const n=!current||phase>0||!motion?c.chars.length:Math.ceil(c.chars.length*clamp(progress*1.55));
   if(n!==c.shown){c.chars.forEach((el,j)=>el.classList.toggle('is-pending',j>=n));c.shown=n}
   const f=!current||phase===2||!motion?1:phase===0?0:clamp(progress*1.4);
   c.eq.style.clipPath='inset(0 '+(100*(1-f))+'% 0 0)';c.eq.style.opacity=f===0?'0':'1';c.eq.setAttribute('aria-hidden',String(f===0));c.eq.style.setProperty('--ink-line',(f*100)+'%');
   if(current&&motion&&phase===0&&n>0&&n<c.chars.length)point(c.chars[n-1].getBoundingClientRect());
   if(current&&motion&&phase===1&&f>0&&f<1){const r=c.eq.getBoundingClientRect();point({right:r.left+r.width*f,bottom:r.bottom-3})}
  });
  panel.dataset.progress=(step+1)+' / '+rows.length;
 }
 function refresh(){cells.forEach((c,i)=>formula(c.eq,data.steps[i][2]))}
 return {paint,refresh,dispose(){pen.remove()}};
}
/* Speech uses the browser's installed Mandarin voice, no separate speech API or account.
   The timeline waits for the utterance, with a bounded fallback for unavailable/stalled voices. */
function narrator(onStatus){
 const synth=window.speechSynthesis;let generation=0;synth?.getVoices();
 function voice(){return synth?.getVoices().filter(v=>/^zh(?:[-_]|$)/i.test(v.lang)).sort((a,b)=>Number(b.localService)-Number(a.localService)||Number(/zh[-_]CN/i.test(b.lang))-Number(/zh[-_]CN/i.test(a.lang)))[0]}
 function cancel(){generation++;synth?.cancel()}
 function speak(text,rate,done){
  cancel();const id=generation,v=voice();
  if(!synth||!window.SpeechSynthesisUtterance||!v){onStatus('未找到中文语音，使用静音讲解');done();return false}
  const u=new SpeechSynthesisUtterance(text);u.voice=v;u.lang=v.lang;u.rate=Math.min(1.5,.92*rate);
  let ended=false;const end=err=>{if(id!==generation||ended)return;ended=true;if(err)onStatus('语音不可用，继续静音讲解');done()};u.onend=()=>end(false);u.onerror=()=>end(true);
  onStatus('中文讲解 · '+v.name);try{synth.speak(u);return true}catch{end(true);return false}
 }
 return {speak,cancel,available:()=>Boolean(synth&&window.SpeechSynthesisUtterance),voice};
}
window.MathBoard={attach,segments,duration,narrator,spoken};
})();
