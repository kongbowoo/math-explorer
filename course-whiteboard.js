/* Responsive teach-back board: vector stroke history, assisted drawing and transparent erasing. */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.MathWhiteboard = api;
})(typeof window !== 'undefined' ? window : this, function () {
  'use strict';
  const W = 960, H = 720;
  const dist = (a,b) => Math.hypot(b.x-a.x,b.y-a.y);
  const mid = (a,b) => ({x:(a.x+b.x)/2,y:(a.y+b.y)/2});
  function segmentDistance(p,a,b) {
    const dx=b.x-a.x,dy=b.y-a.y,d=dx*dx+dy*dy;
    const t=d?Math.max(0,Math.min(1,((p.x-a.x)*dx+(p.y-a.y)*dy)/d)):0;
    return Math.hypot(p.x-a.x-t*dx,p.y-a.y-t*dy);
  }
  // Remove small hand jitter without changing meaningful bends; retain both endpoints.
  function simplify(points,tolerance=1.8) {
    if(points.length<3)return points.slice();
    const keep=new Set([0,points.length-1]),stack=[[0,points.length-1]];
    while(stack.length){
      const [a,b]=stack.pop();let max=tolerance,j=-1;
      for(let i=a+1;i<b;i++){const d=segmentDistance(points[i],points[a],points[b]);if(d>max){max=d;j=i;}}
      if(j!==-1){keep.add(j);stack.push([a,j],[j,b]);}
    }
    return [...keep].sort((a,b)=>a-b).map(i=>points[i]);
  }
  function lineEnd(a,b) {
    const dx=b.x-a.x,dy=b.y-a.y,threshold=Math.tan(5*Math.PI/180);
    if(Math.abs(dy)<=Math.abs(dx)*threshold)return{x:b.x,y:a.y};
    if(Math.abs(dx)<=Math.abs(dy)*threshold)return{x:a.x,y:b.y};
    return b;
  }
  function shape(mode, points) {
    const a=points[0], b=points[points.length-1];
    if(!a)return null;
    if(mode==='rect'||mode==='ellipse')return dist(a,b)<2?{kind:'dot',points:[a]}:{kind:mode,points:[a,b]};
    if(mode==='line')return dist(a,b)<2?{kind:'dot',points:[a]}:{kind:'line',points:[a,lineEnd(a,b)]};
    if(mode==='free'||mode==='erase')return {kind:points.length===1?'dot':'free',points:points.slice()};
    const length=points.slice(1).reduce((s,p,i)=>s+dist(points[i],p),0),chord=dist(a,b);
    if(length<3)return{kind:'dot',points:[a]};
    if(mode==='smart'&&chord>=16&&chord/length>=.84&&
       points.every(p=>segmentDistance(p,a,b)<=Math.max(6,Math.min(16,chord*.045)))){
      return {kind:'line',points:[a,lineEnd(a,b)]};
    }
    return {kind:'curve',points:simplify(points)};
  }
  function drawStroke(ctx, stroke) {
    if(stroke.kind==='clear'){ctx.clearRect(0,0,W,H);return;}
    const p=stroke.points,a=p[0],b=p[p.length-1];
    ctx.save();
    ctx.globalCompositeOperation=stroke.erase?'destination-out':'source-over';
    ctx.strokeStyle=ctx.fillStyle=stroke.color;
    ctx.lineWidth=stroke.width;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();
    if(stroke.kind==='dot'||p.length===1){ctx.arc(a.x,a.y,stroke.width/2,0,Math.PI*2);ctx.fill();}
    else if(stroke.kind==='rect'){ctx.rect(a.x,a.y,b.x-a.x,b.y-a.y);ctx.stroke();}
    else if(stroke.kind==='ellipse'){
      ctx.ellipse((a.x+b.x)/2,(a.y+b.y)/2,Math.max(.1,Math.abs(b.x-a.x)/2),Math.max(.1,Math.abs(b.y-a.y)/2),0,0,Math.PI*2);ctx.stroke();
    }else{
      ctx.moveTo(a.x,a.y);
      if(stroke.kind==='curve'&&p.length>2){
        for(let i=1;i<p.length-1;i++){
          const prev=p[i-1],v=p[i],next=p[i+1],end=mid(v,next);
          const cos=((v.x-prev.x)*(next.x-v.x)+(v.y-prev.y)*(next.y-v.y))/Math.max(.001,dist(prev,v)*dist(v,next));
          // Preserve intentional corners (e.g. triangles); round the other points.
          if(cos<.55){ctx.lineTo(v.x,v.y);ctx.lineTo(end.x,end.y);}
          else ctx.quadraticCurveTo(v.x,v.y,end.x,end.y);
        }
        ctx.lineTo(b.x,b.y);
      }else for(let i=1;i<p.length;i++)ctx.lineTo(p[i].x,p[i].y);
      ctx.stroke();
    }
    ctx.restore();
  }
  function createDrawing(canvas,{onChange=()=>{},onResult=()=>{}}={}) {
    canvas.width=W;canvas.height=H;
    const ctx=canvas.getContext('2d'),base=canvas.ownerDocument.createElement('canvas');
    base.width=W;base.height=H;const committed=base.getContext('2d');
    let ops=[],redo=[],pending=null,mode='smart',color='#164c43',width=5,frame=null;
    const raf=canvas.ownerDocument.defaultView.requestAnimationFrame.bind(canvas.ownerDocument.defaultView);
    const caf=canvas.ownerDocument.defaultView.cancelAnimationFrame.bind(canvas.ownerDocument.defaultView);
    const display=()=>{ctx.clearRect(0,0,W,H);ctx.drawImage(base,0,0);if(pending)drawStroke(ctx,strokeFor(pending));};
    const strokeFor=p=>({...shape(p.mode,p.points),color:p.color,width:p.mode==='erase'?Math.max(24,p.width*5):p.width,erase:p.mode==='erase'});
    const notify=()=>onChange({canUndo:ops.length>0,canRedo:redo.length>0,hasWork:ops.length>0&&ops[ops.length-1].kind!=='clear'});
    const replay=()=>{committed.clearRect(0,0,W,H);ops.forEach(s=>drawStroke(committed,s));display();notify();};
    const schedule=()=>{if(frame===null)frame=raf(()=>{frame=null;display();});};
    function point(e){const r=canvas.getBoundingClientRect();return {x:Math.max(0,Math.min(W,(e.clientX-r.left)*W/r.width)),y:Math.max(0,Math.min(H,(e.clientY-r.top)*H/r.height))};}
    function add(e,force=false){const p=point(e),pts=pending.points;if(force?dist(pts[pts.length-1],p)>0:dist(pts[pts.length-1],p)>=1.3){
      if(pts.length>=3200)pending.points=simplify(pts,1);
      pending.points.push(p);
    }}
    canvas.addEventListener('pointerdown',e=>{
      if(pending||e.isPrimary===false||(e.pointerType==='mouse'&&e.button!==0))return;
      e.preventDefault();canvas.focus({preventScroll:true});pending={pointerId:e.pointerId,mode,color,width,points:[point(e)]};
      try{canvas.setPointerCapture(e.pointerId);}catch{}schedule();
    });
    canvas.addEventListener('pointermove',e=>{
      if(!pending||pending.pointerId!==e.pointerId)return;
      e.preventDefault();const samples=e.getCoalescedEvents?.()||[];if(samples.length)samples.forEach(s=>add(s));else add(e);schedule();
    });
    const cancel=e=>{if(pending&&pending.pointerId===e.pointerId){pending=null;if(frame!==null){caf(frame);frame=null;}display();}};
    canvas.addEventListener('pointerup',e=>{
      if(!pending||pending.pointerId!==e.pointerId)return;
      add(e,true);const stroke=strokeFor(pending),tool=pending.mode;pending=null;
      if(frame!==null){caf(frame);frame=null;}ops.push(stroke);redo=[];drawStroke(committed,stroke);display();notify();onResult(stroke.kind,tool);
    });
    canvas.addEventListener('pointercancel',cancel);canvas.addEventListener('lostpointercapture',cancel);
    const api={
      setMode(v){mode=v;canvas.dataset.tool=v;},setColor(v){color=v;},setWidth(v){width=v;},
      undo(){if(!pending&&ops.length){redo.push(ops.pop());replay();}},
      redo(){if(!pending&&redo.length){ops.push(redo.pop());replay();}},
      clear(){if(!pending&&ops.length&&ops[ops.length-1].kind!=='clear'){ops.push({kind:'clear'});redo=[];replay();}},
      getDraft(){return {ops:ops.slice(),redo:redo.slice()};},
      restoreDraft(draft){pending=null;if(frame!==null){caf(frame);frame=null;}ops=(draft?.ops||[]).slice();redo=(draft?.redo||[]).slice();replay();},
      snapshot(){const output=canvas.ownerDocument.createElement('canvas');output.width=W;output.height=H;const c=output.getContext('2d');c.fillStyle='#fff';c.fillRect(0,0,W,H);c.drawImage(base,0,0);return output.toDataURL('image/png');}
    };
    canvas.addEventListener('keydown',e=>{if(!(e.ctrlKey||e.metaKey))return;const key=e.key.toLowerCase();if(key==='z'||key==='y'){e.preventDefault();if(key==='y'||e.shiftKey)api.redo();else api.undo();}});
    notify();return api;
  }
  const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const tools=[
    ['smart','智能笔','M4 20 18 6l3 3L7 23 3 24Z M16 3V1 M22 5l2-2 M23 10h2','接近直线自动拉直，其他笔迹平滑成曲线。'],
    ['free','自由笔','M3 21 16 8l4 4L7 25 3 25Z M16 8l3-3 4 4-3 3','保留自由书写的笔迹，适合数字和文字。'],
    ['line','直线','M4 22 22 4 M3 20v4h4 M19 3h4v4','拖动确定两端，接近水平或竖直时自动对齐。'],
    ['curve','曲线','M3 21C7 2 17 26 23 6','拖动画出弯线，自动平滑笔迹。'],
    ['rect','矩形','M4 6h18v16H4Z','从一角拖到另一角，绘制矩形。'],
    ['ellipse','圆/椭圆','M13 4a10 8 0 1 0 0 16 10 8 0 1 0 0-16','拖动确定圆或椭圆的大小。'],
    ['erase','橡皮擦','M5 21 2 18 15 5l9 9-9 9H8Z M9 11l9 9','在笔迹上拖动擦除，网格不受影响。']
  ];
  const colors=[['松石绿','#164c43'],['数学蓝','#315fce'],['红色','#c23e40'],['炭黑','#26343c'],['金棕色','#a66b16']];
  const icon=d=>'<svg aria-hidden="true" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+d+'"/></svg>';
  function template(groups) {
    const first=groups.flatMap(g=>g.topics)[0]||{};
    return '<div class="wb-shell"><div class="lesson-title wb-title"><h1>讲题白板</h1><p>画出数量关系，写出算式，再用自己的话讲清楚。</p></div>'+
      '<div class="wb-layout"><section class="wb-editor" aria-label="数学讲题白板"><div class="wb-top"><div><h2>我的数学图解</h2><p>鼠标、触控笔和手指均可绘图。</p></div><label class="wb-topic">知识点<select id="boardLesson">'+groups.map(g=>'<optgroup label="'+escape(g.name)+'">'+g.topics.map(t=>'<option value="'+escape(t.id)+'">'+escape(t.name)+'</option>').join('')+'</optgroup>').join('')+'</select></label></div>'+
      '<section class="wb-task" aria-label="本次讲题任务"><h3>本次讲题 <span>独立变式</span></h3><p id="wbQuestion" aria-live="polite">'+escape(first.question||'请选择知识点')+'</p><p class="wb-task-prompt"><strong>讲题追问</strong><span id="wbPrompt">'+escape(first.prompt||'说出数量关系和计算理由。')+'</span></p></section>'+
      '<div class="wb-tools" role="group" aria-label="绘图工具">'+tools.map(([key,label,d,help])=>'<button type="button" class="wb-tool" data-wb-tool="'+key+'" title="'+escape(help)+'" aria-pressed="'+(key==='smart')+'">'+icon(d)+'<span>'+label+'</span></button>').join('')+'</div>'+
      '<div class="wb-settings"><div class="wb-colors" role="group" aria-label="画笔颜色">'+colors.map(([label,value],i)=>'<button type="button" class="wb-swatch" data-wb-color="'+value+'" aria-label="'+label+'" title="'+label+'" aria-pressed="'+(i===0)+'"><span style="background:'+value+'"></span></button>').join('')+'</div><label class="wb-width">粗细<select id="boardWidth"><option value="3">细</option><option value="5" selected>中</option><option value="9">粗</option></select></label>'+
      '<div class="wb-actions"><button type="button" id="wbUndo" disabled title="撤销（Ctrl+Z）">'+icon('M10 6 4 12l6 6 M4 12h12a7 7 0 0 1 0 14')+'<span>撤销</span></button><button type="button" id="wbRedo" disabled title="重做（Ctrl+Y）">'+icon('M18 6l6 6-6 6 M24 12H12a7 7 0 0 0 0 14')+'<span>重做</span></button><button type="button" id="wbClear" disabled>'+icon('M6 8h16M11 4h6M8 8l1 16h10l1-16 M12 12v8M16 12v8')+'<span>清空</span></button></div></div>'+
      '<div class="wb-paper"><canvas id="mathCanvas" tabindex="0" width="960" height="720" data-tool="smart" aria-label="数学讲题绘图区域" aria-describedby="wbHint"></canvas></div>'+
      '<div class="wb-footer"><p id="wbHint" aria-live="polite">'+tools[0][3]+'</p><label class="wb-grid"><input id="wbGrid" type="checkbox" checked> 网格</label></div></section>'+
      '<aside class="wb-side"><section class="wb-guide"><h2>讲题思路</h2><ol><li><strong>读懂题目</strong><span>已知什么？要求什么？</span></li><li><strong>画出关系</strong><span>线段、图形或表格表示数量关系。</span></li><li><strong>说明理由</strong><span>为什么使用这个算式？</span></li><li><strong>检验答案</strong><span>单位、计算和结论是否合理？</span></li></ol><details id="wbSolution" class="wb-solution"><summary>讲完后核对解题思路</summary><p id="wbSolutionText">'+escape(first.solution||'')+'</p></details></section><section class="wb-note"><label for="boardExplain">我的讲解与算式</label><textarea id="boardExplain" rows="6" placeholder="已知：…\n数量关系：…\n算式：…\n答案与检验：…"></textarea><button type="button" class="primary wb-save" id="wbSave">保存讲题作品</button><p id="boardStatus" role="status"></p></section></aside></div>'+
      '<section class="lesson-section wb-gallery-section"><h2 id="wbGalleryHeading" tabindex="-1">我的讲题作品</h2><p id="wbGalleryStatus" role="status" aria-live="polite"></p><div id="boardGallery" class="wb-gallery"></div></section></div>';
  }
  function mount({root,groups,notes,topicName,persist}) {
    root.innerHTML=template(groups);
    const $=s=>root.querySelector(s),canvas=$('#mathCanvas'),hint=$('#wbHint'),status=$('#boardStatus');
    const gallery=$('#boardGallery'),galleryStatus=$('#wbGalleryStatus'),topicMap=new Map(groups.flatMap(g=>g.topics).map(t=>[t.id,t]));
    let pendingDelete=null;
    function renderGallery(){
      gallery.innerHTML=notes.length?notes.map((n,i)=>({n,i})).reverse().map(({n,i})=>'<article class="wb-work"><div class="wb-work-head"><div><strong>'+escape(topicName(n))+'</strong><small>'+escape(new Date(n.time).toLocaleString())+'</small></div><button type="button" class="wb-delete" data-wb-delete="'+i+'" aria-label="删除 '+escape(topicName(n))+' 讲题作品">删除</button></div>'+
        (n.question?'<p class="wb-work-question">'+escape(n.question)+'</p>':'')+
        (/^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(n.image||'')?'<img loading="lazy" alt="保存的数学讲题图解" src="'+escape(n.image)+'">':'')+'<p>'+escape(n.explain||'')+'</p>'+
        (pendingDelete===i?'<div class="wb-delete-confirm"><p>删除这份讲题作品？删除后无法恢复。</p><div><button type="button" data-wb-cancel="'+i+'">取消</button><button type="button" class="wb-danger" data-wb-confirm="'+i+'">确认删除</button></div></div>':'')+'</article>').join(''):'<p class="wb-empty">还没有讲题作品。完成一张图解后，保存你的讲解。</p>';
      gallery.querySelectorAll('[data-wb-delete]').forEach(b=>b.onclick=()=>{
        pendingDelete=Number(b.dataset.wbDelete);galleryStatus.textContent='';renderGallery();gallery.querySelector('[data-wb-cancel="'+pendingDelete+'"]')?.focus();
      });
      gallery.querySelectorAll('[data-wb-cancel]').forEach(b=>b.onclick=()=>{
        const i=pendingDelete;pendingDelete=null;renderGallery();gallery.querySelector('[data-wb-delete="'+i+'"]')?.focus();
      });
      gallery.querySelectorAll('[data-wb-confirm]').forEach(b=>b.onclick=()=>{
        const i=Number(b.dataset.wbConfirm);if(pendingDelete!==i)return;
        try{removeNote(notes,i,persist);}catch{galleryStatus.textContent='删除失败，原作品仍然保留，请重试。';return;}
        pendingDelete=null;renderGallery();galleryStatus.textContent='已删除这份讲题作品。';$('#wbGalleryHeading').focus({preventScroll:true});
      });
    }
    let selected='smart';
    const sync=({canUndo,canRedo,hasWork})=>{$('#wbUndo').disabled=!canUndo;$('#wbRedo').disabled=!canRedo;$('#wbClear').disabled=!hasWork;};
    const drawing=createDrawing(canvas,{onChange:sync,onResult:(kind,tool)=>{
      if(tool==='smart'&&kind==='line')hint.textContent='已自动拉直。继续绘图，或撤销重画。';
      else if(tool==='smart'&&kind==='curve')hint.textContent='已平滑笔迹，保留原来的弯曲关系。';
    }});
    function setTool(key){
      selected=key;drawing.setMode(key);root.querySelectorAll('[data-wb-tool]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.wbTool===key)));
      hint.textContent=tools.find(t=>t[0]===key)[3];
    }
    let currentTopic=$('#boardLesson').value;
    const drafts=new Map();
    $('#boardLesson').onchange=e=>{
      const id=e.target.value,t=topicMap.get(id);if(!t||id===currentTopic)return;
      drafts.set(currentTopic,{drawing:drawing.getDraft(),explain:$('#boardExplain').value});
      const draft=drafts.get(id);currentTopic=id;
      drawing.restoreDraft(draft?.drawing);$('#boardExplain').value=draft?.explain||'';
      $('#wbQuestion').textContent=t.question;$('#wbPrompt').textContent=t.prompt;$('#wbSolutionText').textContent=t.solution;$('#wbSolution').open=false;
      hint.textContent=tools.find(x=>x[0]===selected)[3];status.textContent='';
    };
    root.querySelectorAll('[data-wb-tool]').forEach(b=>b.onclick=()=>setTool(b.dataset.wbTool));
    root.querySelectorAll('[data-wb-color]').forEach(b=>b.onclick=()=>{drawing.setColor(b.dataset.wbColor);if(selected==='erase')setTool('smart');root.querySelectorAll('[data-wb-color]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));});
    $('#boardWidth').onchange=e=>drawing.setWidth(Number(e.target.value));
    $('#wbGrid').onchange=e=>canvas.parentElement.classList.toggle('no-grid',!e.target.checked);
    $('#wbUndo').onclick=()=>{drawing.undo();hint.textContent='已撤销上一步。';};$('#wbRedo').onclick=()=>{drawing.redo();hint.textContent='已重做上一步。';};$('#wbClear').onclick=()=>{drawing.clear();hint.textContent='白板已清空，可以撤销。';};
    $('#wbSave').onclick=()=>{
      const note={id:currentTopic,question:topicMap.get(currentTopic)?.question||'',image:drawing.snapshot(),explain:$('#boardExplain').value,time:Date.now(),syncId:globalThis.crypto?.randomUUID?.()||String(Date.now())+Math.random()};
      notes.push(note);try{persist(notes);}catch{notes.pop();status.textContent='保存失败，浏览器本地存储可能已满。';return;}
      status.textContent='作品已保存到当前浏览器。';pendingDelete=null;galleryStatus.textContent='';renderGallery();
    };
    renderGallery();return drawing;
  }
  // Write the new list first; storage failures must not remove the in-memory work.
  function removeNote(notes,index,persist){
    if(!Number.isInteger(index)||index<0||index>=notes.length)throw new RangeError('invalid note index');
    const next=notes.slice();next.splice(index,1);persist(next);notes.splice(index,1);
  }
  return {shape,simplify,drawStroke,createDrawing,template,mount,removeNote};
});
