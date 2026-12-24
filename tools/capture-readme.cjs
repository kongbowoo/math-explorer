/* Capture live production UI in clean desktop/mobile browser contexts; no private data. */
const { chromium } = require('playwright');
const path = require('node:path');
const fs = require('node:fs/promises');
const assert = require('node:assert/strict');
const url = 'https://kongbowoo.github.io/math-explorer/';
const dir = path.resolve('docs/screenshots');
const shots = [
  ['home','首页与学习路线','课程体系、进度和入口'],
  ['curriculum','课程学习','原理、例题、变式、讲题'],
  ['animation','动画图解','数量关系、逐步推导、播放控制'],
  ['challenge','奥数闯关','逐关解锁、星级、经验值'],
  ['whiteboard','讲题白板','知识点任务、智能笔、图形工具与讲解提纲'],
  ['report','学习报告','掌握率、正确率、讲题评分、趋势'],
  ['review','错题本','课程与闯关错题分类复习']
];
async function capture(browser, type, settings) {
  const context = await browser.newContext(settings);
  const page = await context.newPage();
  const button = (name)=>page.getByRole('button',{name,exact:true});
  const heading = (name)=>page.getByRole('heading',{name,exact:true});
  const nav = async(name)=>{if(!await button(name).isVisible()) await page.getByRole('button',{name:/菜单/}).click(); await button(name).click(); await page.waitForTimeout(400);};
  const top = async()=>{await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));};
  const screenshot = async(name)=>{
    await page.evaluate(()=>document.fonts.ready);
    await page.waitForTimeout(400);
    const width = await page.evaluate(()=>({viewport: innerWidth, doc: document.documentElement.scrollWidth}));
    assert(width.doc <= width.viewport+2, 'Horizontal overflow: '+name+' '+JSON.stringify(width));
    await page.screenshot({path:path.join(dir,name+'-'+type+'.jpg'),type:'jpeg',quality:89,animations:'disabled'});
    console.log('Captured '+name+'-'+type+' '+JSON.stringify(width));
  };
  try {
    const response=await page.goto(url,{waitUntil:'domcontentloaded',timeout:60000});
    assert.equal(response.status(),200);
    await heading('从理解原理，到独立解题。').waitFor();
    await top(); await screenshot('home');
    await page.getByRole('button',{name:/和差 较大数/}).click();
    await heading('和差').waitFor(); await top(); await screenshot('curriculum');
    await button('下一步').click(); await page.getByRole('slider',{name:'讲解步骤'}).waitFor();
    await page.getByRole('link',{name:'例题',exact:true}).click(); await page.waitForTimeout(900);
    // Header and animation frame should fit together in realistic viewport.
    await screenshot('animation');
    // Enter an intentional incorrect example and a corrected answer in a different lesson.
    await page.getByRole('spinbutton',{name:'答案'}).fill('50');
    await button('提交答案').click();
    await nav('奥数学习体系');
    await page.getByRole('button',{name:/合理变形 保持数值不变/}).click();
    await page.getByRole('spinbutton',{name:'答案'}).fill('2500');
    await button('提交答案').click();
    for (const label of ['说清已知条件和问题','说明选择的方法及原因','按顺序解释每一步','答案正确且能检查','能回答追问或举一反三']) {
      await page.getByRole('combobox',{name:label}).selectOption({label:'2 独立做到'});
    }
    await button('保存讲题评价').click();
    await nav('奥数闯关'); await heading('开启数学探险之旅').waitFor(); await top(); await screenshot('challenge');
    await nav('讲题白板'); await heading('讲题白板').waitFor();
    await page.getByRole('combobox',{name:'知识点'}).selectOption({label:'和差'});
    await top(); await screenshot('whiteboard');
    await nav('学习报告'); await heading('学习报告').waitFor(); await top(); await screenshot('report');
    await nav('错题本'); await heading('错题本').waitFor(); await top(); await screenshot('review');
  } finally { await context.close(); }
}
(async()=>{
  await fs.mkdir(dir,{recursive:true});
  const browser=await chromium.launch({headless:true,args:['--no-sandbox']});
  try {
    await capture(browser,'desktop',{viewport:{width:1440,height:1000},deviceScaleFactor:1,locale:'zh-CN'});
    await capture(browser,'mobile',{viewport:{width:390,height:844},deviceScaleFactor:1,isMobile:true,hasTouch:true,locale:'zh-CN'});
  } finally { await browser.close(); }
  const readme=await fs.readFile('README.md','utf8');
  const gallery=[
    '<!-- SCREENSHOT_GALLERY_START -->',
    '| 功能 | 桌面端 | 手机端 |',
    '| --- | --- | --- |',
    ...shots.map(([id,title,desc])=>`| **${title}** — ${desc} | <a href="docs/screenshots/${id}-desktop.jpg"><img src="docs/screenshots/${id}-desktop.jpg" width="540" alt="${title}桌面端"></a> | <a href="docs/screenshots/${id}-mobile.jpg"><img src="docs/screenshots/${id}-mobile.jpg" width="180" alt="${title}手机端"></a> |`),
    '<!-- SCREENSHOT_GALLERY_END -->'
  ].join('\n');
  assert(readme.includes('<!-- SCREENSHOT_GALLERY_START -->'));
  await fs.writeFile('README.md',readme.replace(/<!-- SCREENSHOT_GALLERY_START -->[\s\S]*?<!-- SCREENSHOT_GALLERY_END -->/,gallery));
  for(const [id] of shots)for(const type of ['desktop','mobile']){
    const b=await fs.readFile(path.join(dir,`${id}-${type}.jpg`));
    assert(b.length>1000 && b[0]===0xff && b[1]===0xd8);
  }
  console.log('Verified 14 JPEG screenshots and README references');
})().catch(e=>{console.error(e);process.exit(1)});
