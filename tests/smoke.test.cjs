const fs = require('node:fs');
const assert = require('node:assert/strict');
const html = fs.readFileSync('index.html', 'utf8');
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
assert.equal(scripts.length, 1, 'Expected one inline application script');
new Function(scripts[0][1]);
for (const label of ['知识课堂', '综合考核', '错题本', '学习报告', '小小数学老师', '虚拟学生', '讲题白板']) {
  assert.ok(html.includes(label), 'Missing feature: ' + label);
}
assert.ok(html.includes('const lessons='), 'Missing lesson dataset');
assert.ok(html.includes('const transferBank='), 'Missing transfer exercise dataset');
assert.ok(html.includes('function whiteboardHome()'), 'Missing whiteboard');
assert.ok(html.includes('function applicationVisual(i)'), 'Missing embedded application visuals');
assert.ok(html.includes('function methodVisual(i)'), 'Missing embedded method visuals');
assert.ok(html.includes('function toggleCourseMotion(button)'), 'Missing inline course animation controls');
assert.ok(!html.includes('<button onclick="animationHome()">动画讲解</button>'), 'Standalone animation navigation should be removed');
assert.ok(html.includes('function renderAnimation()'), 'Missing animation renderer');
assert.ok(html.includes('function toggleAnim()'), 'Missing animation autoplay controls');
assert.ok(html.includes('const animationLessons='), 'Missing animation lesson data');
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
assert.ok(hybrid.svg('cases',2).includes('两个答案：4小时或6小时'), 'Travel case must explain both valid times');
for (const key of Object.keys(visual.models)) assert.ok(hybrid.exact.has(key), key+' missing default 2D diagram');
assert.equal(visual.spatial.size,10);
for (const key of visual.spatial) assert.ok(visual.card(key).includes('cv-view-3d'));
for (const key of ['average','work','assume','letters','ages','trial','concrete','knockout','triangle','trapezoid']) assert.ok(!visual.card(key).includes('cv-view-3d'));
assert.ok(css.includes('.course-visual-stage'));
assert.ok(/src="course-visual\.js(?:\?[^"]+)?"/.test(html));
console.log('51 embedded hybrid visual models and course mappings validated.');


// Verify integrated curriculum coverage and progress logic in an isolated DOM stub.
const dataset = name => JSON.parse(html.match(new RegExp('const '+name+'=(\\[\\[.*?\\]\\]);'))[1]);
const methods=dataset('lessons'), apps=dataset('applications');
const elem=()=>({innerHTML:'',value:'',querySelector:()=>elem(),querySelectorAll:()=>[],setAttribute(){},classList:{remove(){},toggle(){}}});
const header=elem(),main=elem();
const c={window:{MathVisual:visual,scrollTo(){}},document:{querySelector:()=>header},main,lessons:methods,applications:apps,stopAnim(){},stopTeaching(){},history:[],appLog:[],teaching:[],localStorage:{getItem(){return '{}'},setItem(){}},methodVisual:()=>'',applicationVisual:()=>'',rubric:['a','b','c','d','e'],prompts:Array(19).fill('why'),FormData:class{}};
vm.runInNewContext(fs.readFileSync('course-ui.js','utf8'),c);
const curriculum=c.window.OlympiadCurriculum;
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
