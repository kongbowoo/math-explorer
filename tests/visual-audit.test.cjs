const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const { chromium } = require('playwright');
const assert = require('node:assert/strict');

const root = path.resolve(__dirname, '..');
const output = path.join(root, 'visual-audit');
fs.mkdirSync(output, { recursive: true });

const server = http.createServer((req, res) => {
  const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  const file = path.resolve(root, pathname === '/' ? 'index.html' : '.' + pathname);
  if (!file.startsWith(root + path.sep) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    res.writeHead(404); return res.end('Not found');
  }
  const types = { '.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.css':'text/css; charset=utf-8' };
  res.setHeader('Content-Type', types[path.extname(file)] || 'application/octet-stream');
  res.end(fs.readFileSync(file));
});

(async () => {
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const browser = await chromium.launch({ headless: true, args: ['--no-sandbox'] });
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });
    const sheetPage = await browser.newPage({ viewport: { width: 1600, height: 1000 }, deviceScaleFactor: 1 });
    await page.route('https://cdn.jsdelivr.net/**', route => route.abort());
    await page.goto('http://127.0.0.1:' + server.address().port, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => window.MathLearningReady && window.MathHybrid && window.MathVisual);
    const keys = await page.evaluate(() => Object.keys(window.MathVisual.models));
    assert.equal(keys.length, 51, 'Expected exactly 51 course diagrams');
    assert.equal(new Set(keys).size, 51, 'Diagram keys must be unique');

    const report = { diagrams: keys.length, statesPerDiagram: 3, textOverflow: [], textOverlap: [], invalidSvg: [] };
    const snapshots = [];
    for (const step of [0, 1, 2]) {
      const rows = await page.evaluate(({ keys, step }) => {
        const holder = document.createElement('div');
        holder.style.cssText = 'position:fixed;left:-10000px;top:0;width:800px;height:300px;overflow:hidden';
        document.body.appendChild(holder);
        const results = [];
        for (const key of keys) {
          holder.innerHTML = window.MathHybrid.svg(key, step);
          const svg = holder.querySelector('svg');
          if (!svg || !svg.querySelector('*')) { results.push({ key, invalid: 'empty SVG' }); continue; }
          const texts = [...svg.querySelectorAll('text')].map((node, index) => {
            const b = node.getBBox();
            return { index, text: node.textContent, x:b.x, y:b.y, width:b.width, height:b.height };
          });
          const overflow = texts.filter(b => b.x < -1 || b.y < -1 || b.x + b.width > 801 || b.y + b.height > 301);
          const overlaps = [];
          for (let i=0;i<texts.length;i++) for(let j=i+1;j<texts.length;j++) {
            const a=texts[i], b=texts[j];
            const w=Math.max(0,Math.min(a.x+a.width,b.x+b.width)-Math.max(a.x,b.x));
            const h=Math.max(0,Math.min(a.y+a.height,b.y+b.height)-Math.max(a.y,b.y));
            const area=w*h, minArea=Math.min(a.width*a.height,b.width*b.height);
            if (w>3 && h>3 && area>Math.max(12,minArea*.12)) overlaps.push({a:a.text,b:b.text,area:Math.round(area)});
          }
          results.push({ key, svg:svg.outerHTML, overflow, overlaps });
        }
        holder.remove();
        return results;
      }, { keys, step });

      for (const row of rows) {
        if (row.invalid) report.invalidSvg.push({ key:row.key, step, reason:row.invalid });
        if (row.overflow?.length) report.textOverflow.push({ key:row.key, step, items:row.overflow });
        if (row.overlaps?.length) report.textOverlap.push({ key:row.key, step, items:row.overlaps });
      }

      const html = '<!doctype html><meta charset="utf-8"><style>*{box-sizing:border-box}body{margin:0;padding:18px;background:#eef2f6;font:14px system-ui,"Microsoft YaHei",sans-serif;color:#203247}.grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.card{background:white;border:1px solid #dbe4ec;border-radius:10px;padding:8px;break-inside:avoid}.head{font-weight:700;padding:3px 5px 7px}.card svg{display:block;width:100%;height:auto;aspect-ratio:8/3}</style><h1>数学思维探索馆 · 第'+(step+1)+'步图解总览</h1><div class="grid">'+rows.map(r=>'<section class="card"><div class="head">'+r.key+'</div>'+r.svg+'</section>').join('')+'</div>';
      await sheetPage.setContent(html, { waitUntil: 'load' });
      await sheetPage.screenshot({ path:path.join(output, 'step-' + (step+1) + '.png'), fullPage:true });
      snapshots.push({ step:step+1, diagrams:rows.length, file:'step-' + (step+1) + '.png' });
    }

    const mobilePage = await browser.newPage({ viewport:{width:390,height:844}, deviceScaleFactor:1 });
    await mobilePage.route('https://cdn.jsdelivr.net/**', route => route.abort());
    await mobilePage.goto('http://127.0.0.1:' + server.address().port, { waitUntil:'domcontentloaded' });
    await mobilePage.waitForFunction(() => window.MathLearningReady && window.MathHybrid && [...document.styleSheets].some(sheet => sheet.href && sheet.href.includes('course-visual.css')));
    await mobilePage.evaluate(() => document.fonts.ready);
    const mobile = await mobilePage.evaluate(keys => {
      const holder=document.createElement('div');
      holder.className='course-visual-stage cv-vector-stage';
      holder.style.cssText='position:fixed;left:0;top:0;width:390px;height:234px;overflow:hidden';
      document.body.appendChild(holder);
      let minScreenFont=Infinity, minFontSample=null, overlaps=[];
      for(const key of keys){
        holder.innerHTML=window.MathHybrid.svg(key,2);
        const nodes=[...holder.querySelectorAll('text')], boxes=[];
        for(const node of nodes){
          const style=getComputedStyle(node), matrix=node.getScreenCTM();
          const size=parseFloat(style.fontSize)*Math.abs(matrix?.a||1);
          if(size<minScreenFont){minScreenFont=size;minFontSample={key,text:node.textContent,cssFontSize:style.fontSize,scale:Number(Math.abs(matrix?.a||1).toFixed(3))};}
          const r=node.getBoundingClientRect();
          boxes.push({text:node.textContent,x:r.x,y:r.y,w:r.width,h:r.height});
        }
        for(let i=0;i<boxes.length;i++)for(let j=i+1;j<boxes.length;j++){
          const a=boxes[i],b=boxes[j],w=Math.max(0,Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x)),h=Math.max(0,Math.min(a.y+a.h,b.y+b.h)-Math.max(a.y,b.y));
          if(w>2&&h>2&&w*h>Math.max(4,Math.min(a.w*a.h,b.w*b.h)*.12))overlaps.push({key,a:a.text,b:b.text});
        }
      }
      holder.remove();
      return {minScreenFont:Number(minScreenFont.toFixed(2)),minFontSample,overlaps};
    },keys);
    report.mobile={viewportWidth:390,minRenderedFontPx:mobile.minScreenFont,minFontSample:mobile.minFontSample,textOverlap:mobile.overlaps};
    await mobilePage.close();

    fs.writeFileSync(path.join(output, 'report.json'), JSON.stringify({ ...report, snapshots }, null, 2));
    assert.equal(report.invalidSvg.length, 0, 'Some course diagrams are empty or invalid');
    assert.equal(report.textOverflow.length, 0, 'Text is clipped by the 800×300 SVG viewBox; inspect visual-audit/report.json');
    assert.ok(report.mobile.minRenderedFontPx >= 11.5, 'Mobile SVG labels are too small; inspect visual-audit/report.json');
    assert.equal(report.mobile.textOverlap.length, 0, 'Mobile SVG labels overlap; inspect visual-audit/report.json');
    console.log('VISUAL AUDIT SUMMARY', JSON.stringify({
      diagrams:report.diagrams, renderedStates:report.diagrams*3,
      textOverflow:report.textOverflow.length, textOverlapCandidates:report.textOverlap.length, mobileMinFontPx:report.mobile.minRenderedFontPx, mobileTextOverlaps:report.mobile.textOverlap.length,
      screenshots:snapshots.map(x=>x.file)
    }));
  } finally {
    await browser.close();
    server.close();
  }
})().catch(error => { console.error(error); process.exit(1); });
