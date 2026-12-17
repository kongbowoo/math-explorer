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
