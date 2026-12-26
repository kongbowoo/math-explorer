const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const { chromium } = require('playwright');
const assert = require('node:assert/strict');

const root = path.resolve(__dirname, '..');
const output = path.join(root, 'visual-audit', 'spatial');
fs.mkdirSync(output, { recursive: true });
const server = http.createServer((req, res) => {
  const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  const file = path.resolve(root, pathname === '/' ? 'index.html' : '.' + pathname);
  if (!file.startsWith(root + path.sep) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    res.writeHead(404); return res.end('Not found');
  }
  const types = { '.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.css':'text/css; charset=utf-8', '.glb':'model/gltf-binary', '.webp':'image/webp', '.json':'application/json' };
  res.setHeader('Content-Type', types[path.extname(file)] || 'application/octet-stream');
  res.end(fs.readFileSync(file));
});

(async () => {
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const browser = await chromium.launch({ headless:true, args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'] });
  try {
    const page = await browser.newPage({ viewport:{width:1280,height:900}, deviceScaleFactor:1 });
    const errors=[], failedAssets=[];
    page.on('pageerror', e => errors.push(e.message));
    page.on('response', r => { if (/\.(?:glb|webp)(?:\?|$)/.test(r.url()) && !r.ok()) failedAssets.push({url:r.url(),status:r.status()}); });
    await page.goto('http://127.0.0.1:' + server.address().port, { waitUntil:'domcontentloaded' });
    await page.waitForFunction(() => window.MathLearningReady && window.MathVisual && window.MathStudio);
    const keys = await page.evaluate(() => [...window.MathVisual.spatial]);
    assert.equal(keys.length,8,'Expected eight carefully selected optional spatial lessons');
    const results=[];
    for (const key of keys) {
      await page.evaluate(key => {
        const holder=document.createElement('div');
        holder.innerHTML=window.MathVisual.card(key);
        document.body.appendChild(holder.firstElementChild);
      },key);
      const card=page.locator('.course-visual[data-model="'+key+'"]').last();
      await card.waitFor();
      await card.locator('.cv-view-3d').click();
      const stage=card.locator('.course-visual-stage');
      await stage.waitFor({state:'visible'});
      await page.waitForFunction(el => el.dataset.mode==='3d' && el.dataset.ready==='true', await stage.elementHandle(), {timeout:45000});
      const state=await stage.evaluate(el=>({mode:el.dataset.mode,asset:el.dataset.asset,canvas:!!el.querySelector('canvas')}));
      assert.equal(state.mode,'3d',key+' did not enter 3D mode');
      assert.equal(state.asset,'blender',key+' did not load its GLB studio asset');
      assert.ok(state.canvas,key+' did not create a rendered canvas');
      await card.screenshot({path:path.join(output,key+'.png')});
      results.push({key,...state});
      await card.evaluate(el=>el.remove());
      await page.waitForTimeout(120);
    }
    assert.deepEqual(failedAssets,[],'A 3D model or texture asset failed to load');
    assert.deepEqual(errors,[],'A browser runtime error occurred during spatial rendering');
    fs.writeFileSync(path.join(output,'report.json'),JSON.stringify({scenes:results.length,results},null,2));
    console.log('SPATIAL AUDIT SUMMARY',JSON.stringify({scenes:results.length,assets:'GLB',errors:errors.length,failedAssets:failedAssets.length}));
  } finally {
    await browser.close();
    server.close();
  }
})().catch(error=>{console.error(error);process.exit(1)});
