const fs = require('node:fs');
const assert = require('node:assert/strict');
const html = fs.readFileSync('index.html', 'utf8');
const legacy = fs.readFileSync('course-legacy.js', 'utf8');
const boot = fs.readFileSync('supabase-auth.js', 'utf8');
new Function(legacy);
for (const label of ['知识课堂', '奥数闯关', '错题本', '学习报告', '小小数学老师', '虚拟学生', '讲题白板']) {
  assert.ok(html.includes(label)||legacy.includes(label), 'Missing feature: ' + label);
}
assert.ok(legacy.includes('const lessons='), 'Missing lesson dataset');
assert.ok(legacy.includes('const transferBank='), 'Missing transfer exercise dataset');
assert.ok(legacy.includes('function whiteboardHome()'), 'Missing whiteboard');
assert.ok(legacy.includes('function applicationVisual(i)'), 'Missing embedded application visuals');
assert.ok(legacy.includes('function methodVisual(i)'), 'Missing embedded method visuals');
assert.ok(legacy.includes('function toggleCourseMotion(button)'), 'Missing inline course animation controls');
assert.ok(!html.includes('<button onclick="animationHome()">动画讲解</button>'), 'Standalone animation navigation should be removed');
assert.ok(legacy.includes('function renderAnimation()'), 'Missing animation renderer');
assert.ok(legacy.includes('function toggleAnim()'), 'Missing animation autoplay controls');
assert.ok(legacy.includes('const animationLessons='), 'Missing animation lesson data');
console.log('Math Explorer smoke checks passed; inline JavaScript parses successfully.');


// Check the embedded Three.js lesson registry without a browser/WebGL.
const vm = require('node:vm');
const js = fs.readFileSync('course-visual.js','utf8');
const css = fs.readFileSync('course-visual.css','utf8');
const context = {window:{},document:{currentScript:{src:'https://example.test/course-visual.js'},documentElement:{},querySelectorAll:()=>[]},URL,MutationObserver:class {observe(){}}};
vm.runInNewContext(fs.readFileSync('course-hybrid.js','utf8'),context);
vm.runInNewContext(js,context);
const visual = context.window.MathVisual;
assert.equal(Object.keys(visual.models).length,51);
for(const map of [visual.appMap,visual.methodMap]){
  for(const key of Object.values(map)){
    assert.ok(visual.models[key], 'Missing visual: '+key);
    assert.equal(visual.models[key].steps.length,3);
    const card = visual.card(key);
    for(const control of ['cv-play','cv-prev','cv-next','cv-reset','cv-range','cv-formula']) assert.ok(card.includes(control),key+' missing '+control);
  }
}
assert.equal(Object.keys(visual.methodMap).length,19);
assert.equal(Object.keys(visual.appMap).length,32);
assert.equal(visual.appMap[6],'ratio');
assert.equal(visual.methodMap[5],'balance');
assert.equal(visual.methodMap[12],'triangle');
assert.ok(js.includes('new T.WebGLRenderer'));
assert.ok(js.includes('https://cdn.jsdelivr.net/npm/three@0.160.1/build/three.module.js'));
for (const addon of ['vendor/GLTFLoader.js','vendor/BufferGeometryUtils.js']) {
  const source=fs.readFileSync(addon,'utf8');
  assert.ok(source.includes('https://cdn.jsdelivr.net/npm/three@0.160.1/build/three.module.js'), addon+' must import the same pinned Three.js core');
  assert.ok(!source.includes('../three.module.js'), addon+' must not reference a missing local core');
}
assert.ok(js.includes('MeshPhysicalMaterial'));
assert.ok(js.includes('window.gsap.to'));
assert.ok(js.includes('window.katex.render'));
assert.ok(html.includes('gsap@3.13.0'));
assert.ok(html.includes('katex@0.16.22'));
const hybrid=context.window.MathHybrid;
for(const key of hybrid.exact){for(const step of [0,1,2]){const svg=hybrid.svg(key,step);assert.ok(svg.startsWith('<svg'));assert.ok(svg.includes('</svg>'));assert.ok(svg.length>250,key+' empty');assert.ok(!/NaN|undefined|Infinity/.test(svg),key+' invalid')}}
assert.equal(hybrid.exact.size,51);
assert.ok(hybrid.svg('assume',1).includes('实际56分'), 'Assumption method must compare assumed and actual scores before correcting answers');
assert.ok(hybrid.svg('assume',2).includes('17道正确，3道错误'), 'Assumption method final state must show the verified answer');
assert.ok(hybrid.svg('cases',1).includes('相距 80 千米'), 'Travel case must show the pre-meeting 80 km state');
assert.ok(hybrid.svg('cases',2).includes('第二次相距 80 千米 · 答案 6 小时'), 'Only the second time answers this question');
for (const key of Object.keys(visual.models)) assert.ok(hybrid.exact.has(key), key+' missing default 2D diagram');
assert.equal(visual.spatial.size,8);
for (const key of visual.spatial) assert.ok(visual.card(key).includes('cv-view-3d'));
for (const key of ['average','work','assume','letters','ages','trial','concrete','knockout','triangle','trapezoid']) assert.ok(!visual.card(key).includes('cv-view-3d'));
assert.ok(css.includes('.course-visual-stage'));
assert.ok(/src="course-visual\.js(?:\?[^"]+)?"/.test(html));
console.log('51 embedded hybrid visual models and course mappings validated.');


// Verify integrated curriculum coverage and progress logic in an isolated DOM stub.
const dataset = name => JSON.parse(legacy.match(new RegExp('const '+name+'=(\\[\\[.*?\\]\\]);'))[1]);
const methods=dataset('lessons'), apps=dataset('applications');
const elem=()=>({innerHTML:'',value:'',querySelector:()=>elem(),querySelectorAll:()=>[],setAttribute(){},classList:{remove(){},toggle(){}}});
const header=elem(),main=elem();
const c={window:{MathVisual:visual,MathChallenge:require('../course-challenge.js'),scrollTo(){}},document:{querySelector:()=>header},main,lessons:methods,applications:apps,stopAnim(){},stopTeaching(){},history:[],appLog:[],teaching:[],localStorage:{getItem(){return '{}'},setItem(){}},methodVisual:()=>'',applicationVisual:()=>'',rubric:['a','b','c','d','e'],prompts:Array(19).fill('why'),FormData:class{}};
vm.runInNewContext(fs.readFileSync('course-ui.js','utf8'),c);
const curriculum=c.window.OlympiadCurriculum;
assert.ok(header.innerHTML.includes('onclick="exam()">奥数闯关</button>'));
assert.ok(!header.innerHTML.includes('>综合考核</button>'));
assert.doesNotMatch(header.innerHTML, /data-nav="teach"|onclick="teachHome\(\)"/);
assert.doesNotMatch(html.match(/<nav>[\s\S]*?<\/nav>/)[0], /onclick="(?:teachHome|studentHome)\(\)"/);
assert.equal(c.window.teachHome,c.window.home);
assert.equal(c.window.studentHome,c.window.home);
assert.equal(curriculum.stages.length,6);
assert.equal(curriculum.units.length,15);
assert.equal(curriculum.topics.length,51);
assert.equal(new Set(curriculum.topics.map(t=>t.id)).size,51);
assert.deepEqual(Array.from(curriculum.topics.map(t=>t.id)).sort(),Object.keys(curriculum.variants).sort());
for(const t of curriculum.topics){
  assert.ok(t.l.length>=5);
  assert.equal(t.variant.length,3);
  assert.ok(Number.isFinite(t.variant[1]));
  assert.notEqual(t.l[2], t.variant[0]);
  assert.equal(curriculum.state(t),'待学习');
  c.window.currLesson(t.id);
  assert.ok(main.innerHTML.includes('独立变式练习'));
  assert.ok(main.innerHTML.includes('家长评价'));
  assert.ok(main.innerHTML.includes('id="explain"'));
  assert.ok(main.innerHTML.includes('小小数学老师'));
  assert.equal(curriculum.state(t),'学习中');
}
assert.equal(curriculum.topics.filter(t=>visual[t.app?'appMap':'methodMap'][t.i]).length,51);
console.log('Unified curriculum: 6 stages, 15 units, 51 unique topics and variants; all lesson templates render.');

// Production model assets, baked fallback and cumulative whiteboard.
assert.ok(html.includes('course-studio.js'));
assert.ok(html.includes('course-board.js'));
assert.ok(js.includes('cv-finish'));
assert.ok(js.includes('studio?.add'));
const studioNames=['car-blue','chicken','rabbit','tree','bottle','wood-crate','paper-crate','train'];
for(const n of studioNames){
 const bytes=fs.readFileSync('assets/studio/'+n+'.glb');
 assert.equal(bytes.toString('ascii',0,4),'glTF');
 assert.equal(bytes.readUInt32LE(4),2);
 assert.equal(bytes.readUInt32LE(8),bytes.length);
 const json=JSON.parse(bytes.toString('utf8',20,20+bytes.readUInt32LE(12)));
 assert.ok(json.meshes.length>0);
 assert.ok(json.materials.length>0);
 assert.ok(json.buffers.length===1);
}
for(const name of [...studioNames,'car-green','bottle-green','bottle-gold']){
 const bytes=fs.readFileSync('assets/studio/'+name+'.webp');
 assert.equal(bytes.toString('ascii',0,4),'RIFF');
 assert.equal(bytes.toString('ascii',8,12),'WEBP');
}
console.log('8 validated GLB models, 11 baked sprite assets and cumulative board controls.');

// Independent arithmetic checks in source order. Each row is a worked
// example, a new practice question and (for method lessons) a transfer.
function remainder(length,a,b){
 let best=length;
 for(let i=0;i*a<=length;i++)best=Math.min(best,(length-i*a)%b);
 return best;
}
function triangleSide(p,side){
 assert.ok(side*2<=p-2*side);
 return (p-side)/2;
}
function pasture(n,d,m,e,target){
 const growth=(m*e-n*d)/(e-d);
 return (n-growth)*d/(target-growth);
}
const rounded=x=>Math.round(x*100)/100;
const M=[
 [6*5/2,8*7/2,7*6/2],
 [1+5*6/2,1+6*7/2,1+6*7/2],
 [1/(1/6-1/10),8*(2+1),1/(1/4-1/6)],
 [remainder(374,36,24),remainder(257,18,30),remainder(250,24,36)],
 [(50+55+51+52)/4,(45+49+50+52)/4,(20+24+18+26)/4],
 [300/(2*2+6),420/(3*2+4),250/(3*2+4)],
 [2*(10-6/3),2*(12-8/2),2*(12-6/2)],
 [200-1,64-1,64-1],
 [440-3*(600-440)/2,350-2*(590-350)/3,300-2*(540-300)/3],
 [(56+20*4)/8,(51+15*3)/8,(36+10*2)/7],
 [53.46/99,72.27/99,24.75/99],
 [(40-8-14)/2,(44-9-15)/2,(42-9-15)/2],
 [triangleSide(24,6),triangleSide(30,5),triangleSide(30,6)],
 [2000/(60+40)*120,1200/(40+60)*90,1800/(40+50)*100],
 [(400+80)/(38+42),(360+90)/(40+50),(300-100)/(40+60)],
 [(28-10*2)/2,(34-12*2)/2,(34-12*2)/2],
 [99**2+199,49**2+99,49**2+99],
 [45/(1+1+.5+2),54/(1+1+.5+2),30/2+3],
 [10+10/2,8+8/2,8+8/2]
];
const A=[
 [180/(40+50),240/(50+70)],[24/(42-30),36/(48-36)],
 [(42-15*2)/2,(56-20*2)/2],[(80+16)/2,(96+18)/2],
 [30*.2/.15-30,40*.3/.2-40],[20*.9/.75-20,30*.8/.6-30],
 [48*3/8,72*4/9],[21*5/3,24*7/4],
 [1/(1/6+1/12),1/(1/8+1/12)],[60/5+1,80/5+1],
 [(4+8)/(7-5),(6+10)/(6-4)],[pasture(10,6,8,9,7),pasture(12,4,10,6,9)],
 [(36-3*8)/2,(42-3*12)/2],[100%7+1,(25+1)%7+1],
 [32*7/4,54*9/6],[12*8/16,15*8/12],[60/5,90/5],[27/3,44/4],
 [45*12/3,60*14/4],[(24+16)/2,(30+18)/2],[(400+200)/20,(420+180)/15],
 [rounded(90/5.5),rounded(120/5.5)],[24*5/4,18*7/3],
 [(100-80)*100/80,(156-120)*100/120],[2000*.02,3000*.03*2],
 [8**2-6**2,9**2-7**2],[9*(1+9)/6,9*(2+10)/6],[12+1,8+1],
 [2*(1+2+3),2*(1+2+3+4)],[6*8/2,9*12/3],
 [Math.ceil(180/40),Math.ceil(275/45)],[2*60/(4+8),2*84/(5+9)]
];
const transfers=dataset('transferBank');
assert.equal(transfers.length,M.length);
assert.equal(M.length,methods.length);
assert.equal(A.length,apps.length);
for(const t of curriculum.topics){
 const computed=(t.app?A:M)[t.i];
 const given=[t.l[3],t.variant[1]];
 if(!t.app)given.push(transfers[t.i][1]);
 given.forEach((n,j)=>assert.ok(Math.abs(n-computed[j])<1e-8,t.id+' answer '+j));
 c.window.currLesson(t.id);
 assert.match(main.innerHTML,/先读图/);
 assert.match(main.innerHTML,/讲完再看 · 虚拟学生的追问/);
 assert.equal(main.innerHTML.split(t.variant[0]).length,3);
}
assert.ok(!JSON.stringify(visual.models.cases).includes('两个答案'));
assert.match(hybrid.svg('cases',1.5),/相遇/);
assert.doesNotMatch(hybrid.svg('train',1.99),/完全过桥/);
assert.match(hybrid.svg('train',2),/600 米 · 完全过桥/);
for(const key of hybrid.exact)for(let i=0;i<=40;i++){
 const svg=hybrid.svg(key,i/20);
 assert.doesNotMatch(svg,/NaN|undefined|Infinity/);
}
console.log('Checked 121 answers, 51 guided explanations and 2091 SVG samples.');
c.window.exam();
assert.match(main.innerHTML,/开启数学探险之旅/);
assert.equal((main.innerHTML.match(/class="game-node /g)||[]).length,16);
assert.match(main.innerHTML,/完成前一关解锁/);
assert.ok(curriculum.game.unlocked(0));
assert.ok(!curriculum.game.unlocked(1));
c.window.challengeStart(0);
assert.match(main.innerHTML,/id="challenge-form"/);
assert.match(main.innerHTML,/第 1 \/ 2 题/);
const run=curriculum.game.state.runs[0];
curriculum.game.submit(0,curriculum.game.bank[run.ids[0]][1]);
c.window.challengeStart(0);
assert.match(main.innerHTML,/答对了！/);
c.window.challengeNext(0);
assert.match(main.innerHTML,/第 2 \/ 2 题/);
curriculum.game.submit(0,curriculum.game.bank[run.ids[1]][1]);
c.window.challengeNext(0);
assert.match(main.innerHTML,/闯关成功！/);
assert.ok(curriculum.game.unlocked(1));
c.window.exam();
assert.match(main.innerHTML,/Lv. 2/);
assert.match(main.innerHTML,/已通关/);
c.window.wrong();
assert.match(main.innerHTML,/闯关错题/);
c.window.report();
assert.match(main.innerHTML,/奥数闯关成绩/);
console.log('Game map, question resume, next answer, result, unlock, wrong book and report templates passed.');
// Inject remote state into the isolated view; simulate a report and a live
// exercise without requiring Chromium for this part of the regression.
const storage=new Map();
c.localStorage.getItem=k=>storage.get(k)||null;
c.localStorage.setItem=(k,v)=>storage.set(k,v);
const navStub=elem();let currentNav='report';
navStub.querySelector=()=>({dataset:{nav:currentNav}});
header.querySelector=s=>s==='nav'?navStub:elem();
// The curriculum already captured its nav reference. A fresh VM boot is
// needed so that this stub tracks navigation accurately.
const fixture={...c,window:{...c.window},document:{querySelector:()=>header,activeElement:null}};
// Catalog expects the search control during initial boot.
let ready=false;
main.querySelector=s=>s==='#curr-search'&&ready?null:elem();
vm.runInNewContext(fs.readFileSync('course-ui.js','utf8'),fixture);
ready=true;
fixture.window.report();
storage.set('math-curriculum-v1',JSON.stringify({m16:{ok:true,attempts:2,correct:1}}));
fixture.window.MathRefreshLearningView();
assert.match(main.innerHTML,/独立练习正确率<\/small><strong>50%/);
currentNav='whiteboard';
main.innerHTML='unsaved draft';
storage.set('math-curriculum-v1',JSON.stringify({m16:{ok:true,attempts:3,correct:2}}));
fixture.window.MathRefreshLearningView();
assert.equal(main.innerHTML,'unsaved draft');
currentNav='report';
fixture.window.report();
assert.match(main.innerHTML,/独立练习正确率<\/small><strong>67%/);
console.log('Silent refresh: report rehydration and preservation of active view passed.');



require('./challenge.test.cjs');

// Keep favicon, bookmarked title, mobile homescreen and in-page branding consistent.
assert.ok(html.includes('<title>数学思维探索馆 · 奥数学习与闯关</title>'));
const manifest = JSON.parse(fs.readFileSync('manifest.webmanifest','utf8'));
assert.equal(manifest.theme_color, '#164C43');
assert.ok(html.includes('name="theme-color" content="'+manifest.theme_color+'"'));
assert.equal(manifest.scope,'./');
assert.equal(manifest.start_url,'./');
assert.ok(fs.readFileSync('course-ui.js','utf8').includes('class="brand-mark" src="favicon.svg?'));
for (const path of ['favicon.svg','favicon.ico','assets/icons/favicon-32.png','assets/icons/apple-touch-icon.png','manifest.webmanifest']) {
  assert.ok(html.includes('href="'+path+'?'), 'Missing head link: '+path);
  assert.ok(fs.statSync(path).size > 0);
}
for (const [path, size] of [['assets/icons/favicon-32.png',32],['assets/icons/apple-touch-icon.png',180], ...manifest.icons.map(icon=>[icon.src,parseInt(icon.sizes)])]) {
  const png = fs.readFileSync(path);
  assert.equal(png.toString('hex',0,8),'89504e470d0a1a0a');
  assert.equal(png.readUInt32BE(16),size);
  assert.equal(png.readUInt32BE(20),size);
}
assert.equal(fs.readFileSync('favicon.ico').readUInt16LE(2),1);
console.log('Branding and bookmark metadata checks passed.');

require('./whiteboard.test.cjs');
assert.ok(boot.includes('course-whiteboard.js?'));
assert.ok(html.includes('href="course-whiteboard.css?'));

// Verify all 51 whiteboard topics use the curriculum's audited independent variants.
let whiteboardOptions;
c.window.MathWhiteboard={mount:opts=>{whiteboardOptions=opts;}};
c.boardNotes=[];
c.window.whiteboardHome();
const wbTopics=whiteboardOptions.groups.flatMap(g=>g.topics);
assert.equal(wbTopics.length,51);
for(const t of wbTopics){
 assert.equal(t.question,curriculum.variants[t.id][0]);
 assert.equal(t.solution,curriculum.variants[t.id][2]);
 assert.ok(typeof t.prompt==='string'&&t.prompt.length>5,t.id+' missing coaching question');
}
console.log('Whiteboard task, prompt and hidden solution mapped for all 51 topics.');
