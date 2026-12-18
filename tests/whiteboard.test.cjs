const assert=require('node:assert/strict');
const fs=require('node:fs');
const {shape,drawStroke,createDrawing,template}=require('../course-whiteboard.js');
const points=(...p)=>p.map(([x,y])=>({x,y}));
const jagged=points([10,50],[30,52],[54,47],[80,52],[120,54]);
assert.deepEqual(shape('smart',jagged),{kind:'line',points:points([10,50],[120,50])});
assert.deepEqual(shape('smart',points([40,10],[41,40],[38,90],[46,140])),{kind:'line',points:points([40,10],[40,140])});
assert.deepEqual(shape('smart',points([10,10],[40,43],[81,78],[110,110])),{kind:'line',points:points([10,10],[110,110])});
assert.equal(shape('smart',points([0,40],[20,7],[50,0],[80,7],[100,40])).kind,'curve');
assert.equal(shape('smart',points([0,0],[0,100],[100,100])).kind,'curve');
assert.equal(shape('smart',points([0,0],[100,0],[20,0],[100,0])).kind,'curve');
assert.equal(shape('smart',points([0,0],[0,1])).kind,'dot');
assert.equal(shape('free',jagged).kind,'free');
assert.equal(shape('curve',jagged).kind,'curve');
assert.equal(shape('line',points([0,0],[50,75],[100,100])).points.length,2);
assert.equal(shape('rect',points([50,75],[10,20])).kind,'rect');
assert.equal(shape('ellipse',points([50,75],[10,20])).kind,'ellipse');
// Context stub records Canvas2D drawing and compositing operations.
function fakeCanvas(doc){
  const log=[],events={};
  const ctx={globalCompositeOperation:'source-over'};
  for(const k of ['save','restore','beginPath','clearRect','drawImage','rect','arc','ellipse','moveTo','lineTo','quadraticCurveTo','fillRect','fill','stroke'])ctx[k]=(...args)=>log.push({k,args,blend:ctx.globalCompositeOperation});
  return {ctx,log,events,dataset:{},ownerDocument:doc,getContext:()=>ctx,addEventListener:(k,f)=>events[k]=f,getBoundingClientRect:()=>({left:0,top:0,width:480,height:360}),focus(){},setPointerCapture(){},toDataURL:()=>'data:image/png;base64,AAAA'};
}
const canvases=[],doc={defaultView:{requestAnimationFrame:()=>1,cancelAnimationFrame(){}},createElement(){const c=fakeCanvas(doc);canvases.push(c);return c;}};
const canvas=fakeCanvas(doc),updates=[],results=[];
const draw=createDrawing(canvas,{onChange:s=>updates.push(s),onResult:(kind,tool)=>results.push([kind,tool])});
const base=canvases[0];
const event=(x,y)=>({pointerId:1,pointerType:'mouse',button:0,isPrimary:true,clientX:x,clientY:y,preventDefault(){}});
function stroke(ps){canvas.events.pointerdown(event(...ps[0]));for(const p of ps.slice(1,-1))canvas.events.pointermove(event(...p));canvas.events.pointerup(event(...ps.at(-1)));}
stroke([[10,50],[30,51],[50,49],[70,51]]);
assert.deepEqual(results.at(-1),['line','smart']);assert.equal(updates.at(-1).canUndo,true);
assert.ok(base.log.some(l=>l.k==='lineTo'&&l.args[0]===140&&l.args[1]===100));
draw.setMode('curve');stroke([[20,60],[35,35],[60,30],[85,35],[100,60]]);
assert.deepEqual(results.at(-1),['curve','curve']);assert.ok(base.log.some(l=>l.k==='quadraticCurveTo'));
draw.setMode('erase');stroke([[30,50],[50,50]]);
assert.ok(base.log.some(l=>l.k==='stroke'&&l.blend==='destination-out'));
draw.undo();assert.equal(updates.at(-1).canRedo,true);
draw.redo();assert.equal(updates.at(-1).canRedo,false);
draw.clear();assert.equal(updates.at(-1).hasWork,false);draw.undo();assert.equal(updates.at(-1).hasWork,true);
draw.setMode('smart');stroke([[20,20],[60,21]]);
assert.equal(updates.at(-1).canRedo,false);
const len=results.length;canvas.events.pointerdown(event(50,50));canvas.events.pointermove(event(70,70));canvas.events.pointercancel(event(70,70));assert.equal(results.length,len);
assert.equal(draw.snapshot(),'data:image/png;base64,AAAA');
assert.ok(canvases.at(-1).log.some(l=>l.k==='fillRect'));
const html=template([{name:'阶段一',topics:[{id:'a0',name:'相遇'}]}]);
for(const tool of ['smart','free','line','curve','rect','ellipse','erase'])assert.ok(html.includes('data-wb-tool="'+tool+'"'));
for(const k of ['boardLesson','mathCanvas','boardExplain','wbUndo','wbRedo','wbClear','wbSave','boardGallery'])assert.ok(html.includes('id="'+k+'"'));
assert.match(html,/aria-pressed="true"/);assert.match(html,/option value="a0">相遇/);
for(const f of ['assets/icons/board-pencil.svg','assets/icons/board-eraser.svg','course-whiteboard.css'])assert.ok(fs.statSync(f).size>0);
console.log('PASS: whiteboard line recognition, curve smoothing, corners, shapes, transparent erasing, undo/redo/clear, cancel and image export.');

// Switching topics retains independent undo histories, and deletion is transactional.
const drawingA=draw.getDraft();assert.ok(drawingA.ops.length>0);
draw.restoreDraft();assert.deepEqual(draw.getDraft(),{ops:[],redo:[]});
stroke([[5,5],[45,5]]);const drawingB=draw.getDraft();
draw.restoreDraft(drawingA);assert.deepEqual(draw.getDraft(),drawingA);
draw.restoreDraft(drawingB);assert.equal(draw.getDraft().ops.length,1);
const remove=require('../course-whiteboard.js').removeNote;
const notes=[{i:3,time:1},{id:'a0',time:2},{id:'a2',time:3}];
const old=notes.slice();let stored;
assert.throws(()=>remove(notes,1,()=>{throw Error('storage unavailable');}));assert.deepEqual(notes,old);
remove(notes,1,n=>{stored=n.slice()});assert.deepEqual(notes,[old[0],old[2]]);assert.deepEqual(stored,notes);
assert.throws(()=>remove(notes,99,()=>{}),RangeError);
const task=template([{name:'阶段',topics:[{id:'a0',name:'相遇',question:'甲乙相距240千米。',prompt:'两段路程的和是多少？',solution:'参考思路'}]}]);
assert.ok(task.includes('id="wbQuestion"'));assert.ok(task.includes('甲乙相距240千米。'));assert.ok(task.includes('两段路程的和是多少？'));assert.match(task,/<details id="wbSolution" class="wb-solution">/);
assert.ok(task.includes('id="wbGalleryStatus"'));
console.log('PASS: topic-specific task template, independent drafts and safe saved-work deletion.');
