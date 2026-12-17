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
vm.runInNewContext(js,context);
const visual = context.window.MathVisual;
assert.equal(Object.keys(visual.models).length,28);
for(const map of [visual.appMap,visual.methodMap]){
  for(const key of Object.values(map)){
    assert.ok(visual.models[key], 'Missing visual: '+key);
    assert.equal(visual.models[key].steps.length,3);
    const card = visual.card(key);
    for(const control of ['cv-play','cv-prev','cv-next','cv-reset','cv-range','cv-formula']) assert.ok(card.includes(control),key+' missing '+control);
  }
}
assert.equal(Object.keys(visual.methodMap).length,19);
assert.equal(Object.keys(visual.appMap).length,9);
assert.equal(visual.appMap[6],'ratio');
assert.equal(visual.methodMap[5],'balance');
assert.equal(visual.methodMap[12],'triangle');
assert.ok(js.includes('new T.WebGLRenderer'));
assert.ok(css.includes('.course-visual-stage'));
assert.ok(/src="course-visual\.js(?:\?[^"]+)?"/.test(html));
console.log('28 embedded visual models and course mappings validated.');
