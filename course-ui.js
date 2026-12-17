/* Organised course catalogue and inline learning flow. */
(()=>{
 const methodGroups=[
 ['观察与发现','从分类、规律和隐含条件入手',[0,1,3,12,14]],
 ['直观建模','把抽象数量转化为具体、可比较的图形',[2,4,5,6]],
 ['逆向与转化','换一个方向理解复杂问题',[7,8,10,13,16]],
 ['推理与代数','从假设、不变量到未知量',[9,11,15,17,18]]
 ];
 const applicationGroups=[
 ['数量与比例','掌握和、差、倍、比与归一关系',[3,6,7,14,15,16,17,18,22]],
 ['行程与时间','理解速度、路程、时间以及周期',[0,1,12,13,19,20,21,29]],
 ['工作与资源','在不同条件下分析变化与不变量',[4,5,8,10,11,23,24]],
 ['计数与推理','分类、排列与最优方案',[2,9,25,26,27,28,30]],
 ['列方程','从条件提炼等量关系',[31]]
 ];
 const symbols=['⋯','＋','＝','△','↔','□','▱','↗','≠','?','×','∥','△','↔','⇄','＋','▦','x','↩'];
 const appSymbols=['↔','→','2/4','±','%','%','∶','∶','⅓','⋯','±','＋','年','7','÷','×','倍','倍','×','≈','→','◷','∶','%','%','▦','▥','⋯','△','⟳','≥','x'];
 let current='methods';
 const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const nav=document.querySelector('nav');
 const header=document.querySelector('header');
 header.innerHTML='<div class="topbar"><button type="button" class="brand" onclick="home()" aria-label="数学思维探索馆首页"><span class="brand-mark" aria-hidden="true">∑</span><span><strong>数学思维探索馆</strong><small>Math Explorer</small></span></button><button class="mobile-menu" type="button" aria-expanded="false" aria-controls="main-nav">菜单 ☰</button><nav id="main-nav" aria-label="主导航"><button data-nav="methods" onclick="home()">知识课堂</button><button data-nav="applications" onclick="applicationHome()">应用题专项</button><span class="nav-sep" aria-hidden="true"></span><button data-nav="exam" onclick="exam()">综合考核</button><button data-nav="teach" onclick="teachHome()">小小数学老师</button><button data-nav="student" onclick="studentHome()">虚拟学生</button><button data-nav="whiteboard" onclick="whiteboardHome()">讲题白板</button><button data-nav="wrong" onclick="wrong()">错题本</button><button data-nav="report" onclick="report()">学习报告</button></nav></div>';
 const menu=header.querySelector('.mobile-menu'), newNav=header.querySelector('nav');
 menu.onclick=()=>{let open=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!open));newNav.classList.toggle('open',!open)};
 const activate=key=>{current=key;newNav.querySelectorAll('[data-nav]').forEach(b=>{if(b.dataset.nav===key)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});menu.setAttribute('aria-expanded','false');newNav.classList.remove('open')};
 for(let name of ['exam','teachHome','studentHome','whiteboardHome','wrong','report']){let old=window[name],key={teachHome:'teach',studentHome:'student',whiteboardHome:'whiteboard'}[name]||name;window[name]=function(...args){activate(key);old(...args);window.scrollTo(0,0)}}
 function progress(isApp,i){
  const log=isApp?appLog:history, attempts=log.filter(x=>x.i===i&&typeof x.ok==='boolean');
  return attempts.some(x=>x.ok)?'已答对':attempts.length?'待复习':'待学习';
 }
 function library(isApp){
  const data=isApp?applications:lessons,groups=isApp?applicationGroups:methodGroups,navKey=isApp?'applications':'methods',title=isApp?'应用题专项':'知识课堂',done=data.filter((_,i)=>progress(isApp,i)==='已答对').length;
  activate(navKey);window.scrollTo(0,0);
  main.innerHTML='<section class="learning-hero"><div class="hero-copy"><p class="section-kicker">'+(isApp?'应用题专项':'知识课堂')+'</p><h1>'+ (isApp?'把数学用到真实问题中。':'学会解题，更要讲清楚。')+'</h1><p>'+ (isApp?'按主题练习 32 类应用题，掌握数量关系，再把方法讲出来。':'循序渐进学习 19 种思维方法，先看动画理解，再独立解题和复述。')+'</p><div class="hero-actions"><button class="primary" onclick="'+(isApp?'application':'learn')+'('+Math.max(0,data.findIndex((_,i)=>progress(isApp,i)!=='已答对'))+')">继续学习 →</button><button onclick="'+(isApp?'home':'applicationHome')+'()">'+(isApp?'回到知识课堂':'练习应用题')+'</button></div></div><aside class="progress-panel"><span>学习进度</span><div class="progress-number"><strong>'+done+'</strong><span> / '+data.length+' 课已答对</span></div><div class="progress-track" role="progressbar" aria-label="答对课程数" aria-valuemin="0" aria-valuemax="'+data.length+'" aria-valuenow="'+done+'"><span style="width:'+(100*done/data.length)+'%"></span></div><div class="path-list"><span><b>1</b> 看图理解</span><span><b>2</b> 独立解题</span><span><b>3</b> 复述方法</span></div></aside></section><div class="catalog-head"><div><h2>'+title+'目录</h2><p>按主题选择课程，也可以直接搜索。</p></div><label class="search-box"><span aria-hidden="true">⌕</span><input type="search" id="course-search" placeholder="搜索课程名称或方法" aria-label="搜索课程名称或方法"></label></div><div class="filter-list" aria-label="课程主题">'+['全部课程',...groups.map(g=>g[0])].map((g,i)=>'<button type="button" data-filter="'+(i-1)+'" aria-pressed="'+(i===0)+'">'+g+'</button>').join('')+'</div><div id="course-results"></div>';
  let filter=-1,search=main.querySelector('#course-search'),results=main.querySelector('#course-results');
  function render(){
   let needle=search.value.trim().toLowerCase(),count=0;
   results.innerHTML=groups.map(([name,desc,ids],g)=>{if(filter!==-1&&filter!==g)return '';let matches=ids.filter(i=>(data[i][0]+' '+data[i][1]).toLowerCase().includes(needle));if(!matches.length)return '';count+=matches.length;return '<section class="catalog-group"><div class="group-head"><div><h3>'+name+'</h3><p>'+desc+'</p></div><span>'+matches.length+' 课</span></div><div class="course-grid">'+matches.map(i=>{let l=data[i],status=progress(isApp,i),has=Boolean(window.MathVisual?.[(isApp?'appMap':'methodMap')][i]);return '<button type="button" class="course-tile" onclick="'+(isApp?'application':'learn')+'('+i+')"><span class="tile-symbol tone-'+g+'">'+escape((isApp?appSymbols:symbols)[i]||'∑')+'</span><span class="tile-body"><strong>'+escape(l[0])+'</strong><span class="tile-description">'+escape(l[1])+'</span><span class="tile-meta"><span>'+ (has?'动画图解 · ':'')+status+'</span><span aria-hidden="true">→</span></span></span></button>'}).join('')+'</div></section>'}).join('');
   if(!count)results.innerHTML='<div class="empty-state"><h3>没有找到相关课程</h3><p>试试其他关键词或切换到全部课程。</p></div>';
  }
  search.oninput=render;main.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{filter=Number(b.dataset.filter);main.querySelectorAll('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));render()});render();
 }
 window.home=()=>library(false);window.applicationHome=()=>library(true);
 function lessonHeader(isApp,i,l){
  const back=isApp?'applicationHome':'home',fn=isApp?'application':'learn',len=isApp?applications.length:lessons.length;
  return '<div class="lesson-toolbar"><button class="back-link" onclick="'+back+'()">← '+(isApp?'应用题专项':'知识课堂')+'</button><div class="lesson-pager"><button '+(i===0?'disabled':'onclick="'+fn+'('+(i-1)+')"')+'>上一课</button><span>'+(i+1)+' / '+len+'</span><button '+(i===len-1?'disabled':'onclick="'+fn+'('+(i+1)+')"')+'>下一课</button></div></div><div class="lesson-title"><h1>'+escape(l[0])+'</h1><p>'+escape(l[1])+'</p></div>';
 }
 window.learn=function(i){
  activate('methods');stopAnim();const l=lessons[i];main.innerHTML='<div class="lesson-shell">'+lessonHeader(false,i,l)+'<section class="lesson-section"><h2>例题</h2><p class="problem-text">'+escape(l[2])+'</p>'+methodVisual(i)+'<details><summary>查看完整解题思路</summary><p>'+escape(l[4])+'</p></details></section><section class="lesson-section"><h2>练一练，讲一讲</h2><p>不看解析，试着独立回答，再用自己的话解释为什么这样做。</p><div class="lesson-actions"><button class="primary" onclick="start(['+i+'])">独立作答</button><button onclick="teach('+i+')">我来讲题 →</button></div></section></div>';window.scrollTo(0,0)
 };
 window.application=function(i){
  activate('applications');stopAnim();const a=applications[i];main.innerHTML='<div class="lesson-shell">'+lessonHeader(true,i,a)+'<section class="lesson-section"><h2>读题与图解</h2><p class="problem-text">'+escape(a[2])+'</p>'+applicationVisual(i)+'</section><section class="lesson-section"><h2>独立解题</h2><form class="answer-form" onsubmit="applicationGrade(event,'+i+')"><label>答案 <input name="answer" type="number" step="any" required></label><button class="primary">提交答案</button></form><p id="appfeedback" role="status"></p></section><section class="lesson-section"><h2>小小数学老师</h2><p>用自己的话讲清已知条件、所求问题、方法、计算过程和检验。</p><div class="question-note"><strong>学生追问</strong><p>'+escape(a[5])+'</p></div><label for="appoutline">我的讲题提纲</label><textarea id="appoutline" aria-label="讲题提纲" rows="4" placeholder="用自己的话解释"></textarea><details><summary>讲完后查看参考解析</summary><p>'+escape(a[4])+'</p></details></section><section class="lesson-section"><h2>家长评价</h2><form class="rubric-form" onsubmit="applicationTeach(event,'+i+')">'+rubric.map((s,j)=>'<label>'+escape(s)+'<select required name="r'+j+'"><option value="">请选择</option><option value="0">0 尚未做到</option><option value="1">1 提示后做到</option><option value="2">2 独立做到</option></select></label>').join('')+'<button class="primary">保存讲题评价</button></form><p id="appteach" role="status"></p></section></div>';window.scrollTo(0,0)
 };
 window.home();
})();
