const {chromium}=require('playwright'),assert=require('node:assert/strict'),http=require('node:http'),fs=require('node:fs'),path=require('node:path');
(async()=>{
const server=http.createServer((req,res)=>{let p=path.join(process.cwd(),new URL(req.url,'http://localhost').pathname==='/'?'index.html':new URL(req.url,'http://localhost').pathname);if(!fs.existsSync(p)){res.writeHead(404);return res.end()}res.setHeader('Content-Type',({'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.webp':'image/webp','.glb':'model/gltf-binary'})[path.extname(p)]||'application/octet-stream');res.end(fs.readFileSync(p));});await new Promise(r=>server.listen(0,'127.0.0.1',r));
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',headless:true,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{
 const page=await browser.newPage({viewport:{width:1440,height:1000}}),errors=[];page.on('pageerror',e=>errors.push(e.message));
 // A deterministic Mandarin voice test double checks sequencing and cancellation,
 // not actual audible output or platform voice availability.
 await page.addInitScript(()=>{let pending;window.voiceLog=[];Object.defineProperty(window,'speechSynthesis',{value:{getVoices:()=>[{lang:'zh-CN',name:'Test Mandarin',localService:true}],cancel(){clearTimeout(pending);window.voiceLog.push('cancel')},speak(u){window.voiceLog.push(u.text);pending=setTimeout(()=>u.onend?.(),200)}}});window.SpeechSynthesisUtterance=class{constructor(text){this.text=text}}});
 await page.route('https://cdn.jsdelivr.net/**',r=>r.abort());
 await page.goto('http://127.0.0.1:'+server.address().port);await page.waitForFunction(()=>window.MathLearningReady);await page.evaluate(()=>currLesson('a3'));await page.waitForSelector('.course-visual-stage[data-ready=true]');
 const $=s=>page.locator(s);
 assert.equal(await $('.cv-board-row:not([hidden])').count(),1);
 await $('.cv-voice').click();assert.equal(await $('.cv-voice').getAttribute('aria-pressed'),'true');
 await $('.cv-play').click();await page.waitForTimeout(450);assert.ok(await $('.cv-ink-char.is-pending').count()>0);assert.match(await page.evaluate(()=>voiceLog.find(x=>x!=='cancel')),/画出两数/);
 await $('.cv-play').click();const p=await $('.cv-play-track').getAttribute('aria-valuenow');await page.waitForTimeout(400);assert.equal(await $('.cv-play-track').getAttribute('aria-valuenow'),p);
 await $('.cv-speed').selectOption('1.5');await $('.cv-play').click();await page.waitForFunction(()=>window.voiceLog.some(x=>x.includes('减')&&x.includes('等于')),{},{timeout:12000});
 await $('.cv-finish').click();assert.equal(await $('.cv-board-row:not([hidden])').count(),3);assert.equal(await $('.cv-play-track').getAttribute('aria-valuenow'),'100');assert.equal(await $('.cv-ink-char.is-pending').count(),0);
 await $('.cv-reset').click();assert.equal(await $('.cv-board-row:not([hidden])').count(),1);assert.equal(await $('.cv-play-track').getAttribute('aria-valuenow'),'0');
 await $('.cv-next').click();assert.equal(await $('.cv-board-row:not([hidden])').count(),2);
 await $('.cv-play').click();await page.evaluate(()=>currLesson('a0'));await page.waitForSelector('.course-visual-stage[data-ready=true]',{timeout:20000});assert.equal(await page.evaluate(()=>voiceLog.at(-1)),'cancel');
 await $('.cv-finish').click();assert.equal(await $('.course-visual-stage').getAttribute('data-mode'),'2d');await $('.cv-view-3d').click();await page.waitForSelector('.course-visual-stage[data-mode=3d][data-ready=true]',{timeout:20000});await $('.cv-view-2d').click();assert.equal(await $('.course-visual-stage').getAttribute('data-mode'),'2d');assert.equal(await $('.cv-board-row:not([hidden])').count(),3);await $('.course-visual').screenshot({path:'/tmp/math-player-desktop.png'});
 await page.setViewportSize({width:390,height:844});await page.evaluate(()=>currLesson('a3'));await $('.cv-finish').click();await $('.course-visual').screenshot({path:'/tmp/math-player-mobile.png'});assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 // Whiteboard: real mouse strokes, auto-straightening, saved work, and mobile layout.
 await page.setViewportSize({width:1440,height:1000});
 await page.getByRole('button',{name:'讲题白板',exact:true}).click();
 assert.equal(await $('#boardLesson option').count(),51);
 assert.match(await $('#wbQuestion').innerText(),/49²/);
 assert.equal(await $('#wbSolution').getAttribute('open'),null);
 await $('#boardLesson').selectOption('a0');
 assert.match(await $('#wbQuestion').innerText(),/240千米/);
 assert.match(await $('#wbPrompt').innerText(),/两车分别行驶/);
 await $('#wbSolution summary').click();assert.ok(await $('#wbSolutionText').isVisible());
 assert.equal(await $('[data-wb-tool=smart]').getAttribute('aria-pressed'),'true');
 const canvas=$('#mathCanvas');await canvas.scrollIntoViewIfNeeded();const box=await canvas.boundingBox();
 await page.mouse.move(box.x+30,box.y+60);await page.mouse.down();await page.mouse.move(box.x+110,box.y+63,{steps:8});await page.mouse.move(box.x+190,box.y+58,{steps:8});await page.mouse.up();
 assert.match(await $('#wbHint').innerText(),/已自动拉直/);
 await $('#wbUndo').click();assert.ok(await $('#wbRedo').isEnabled());await $('#wbRedo').click();assert.ok(await $('#wbUndo').isEnabled());
 await $('[data-wb-tool=curve]').click();assert.equal(await $('[data-wb-tool=curve]').getAttribute('aria-pressed'),'true');
 await $('#boardExplain').fill('先求速度和，再用路程除以速度和。');await $('#wbSave').click();
 assert.match(await $('#boardStatus').innerText(),/作品已保存/);assert.equal(await $('#boardGallery img').count(),1);
 await $('#boardLesson').selectOption('a2');assert.match(await $('#wbQuestion').innerText(),/56条腿/);assert.equal(await $('#wbSolution').getAttribute('open'),null);assert.equal(await $('#boardExplain').inputValue(),'');assert.ok(await $('#wbUndo').isDisabled());
 await $('#boardExplain').fill('第二份讲题作品');await $('#wbSave').click();assert.equal(await $('#boardGallery img').count(),2);
 await $('#boardLesson').selectOption('a0');assert.match(await $('#boardExplain').inputValue(),/先求速度和/);assert.ok(await $('#wbUndo').isEnabled());
 const deleteSecond=page.getByRole('button',{name:'删除 鸡兔同笼 讲题作品',exact:true});
 await deleteSecond.click();await page.getByRole('button',{name:'取消',exact:true}).click();assert.equal(await $('#boardGallery img').count(),2);
 await deleteSecond.click();await page.getByRole('button',{name:'确认删除',exact:true}).click();assert.equal(await $('#boardGallery img').count(),1);assert.match(await $('#wbGalleryStatus').innerText(),/已删除/);
 await page.reload();await page.getByRole('button',{name:'讲题白板',exact:true}).click();assert.equal(await $('#boardGallery img').count(),1);assert.match(await $('#boardGallery').innerText(),/240千米/);
 await page.setViewportSize({width:390,height:844});assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 await $('.wb-shell').screenshot({path:'/tmp/math-whiteboard-mobile.png'});
 assert.deepEqual(errors,[]);console.log('PASS: voice toggle, localized speech, pause/resume, speed, equation narration, finish/reset/next, navigation cancellation, vector and 3D, mobile layout.');
 }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);process.exit(1)})
