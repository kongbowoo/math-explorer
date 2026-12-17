/* Course-only Three.js teaching diagrams, with a fixed orthographic camera.
   Each keyframe is based on the actual example in the course. */
(()=>{
const BLUE=0x4877db, TEAL=0x21a89b, GOLD=0xf0b45c, INK=0x30466b, PALE=0xcbd9e8;
const models={
 meeting:{title:'两车相向而行',legend:['甲车 · 40 千米/小时','乙车 · 50 千米/小时'],steps:[['观察起点','两车相距180千米，相向出发。','180 千米'],['行驶一小时','甲走40千米，乙走50千米，距离缩短90千米。','40 + 50 = 90'],['到达相遇点','两车一起走完180千米。','180 ÷ 90 = 2 小时']]},
 chase:{title:'快车追上慢车',legend:['快车 · 42 千米/小时','慢车 · 30 千米/小时'],steps:[['观察领先距离','慢车领先24千米，两车同向行驶。','24 千米'],['追近一小时','快车每小时比慢车多走12千米。','42 − 30 = 12'],['两车追上','领先距离缩为0。','24 ÷ 12 = 2 小时']]},
 chicken:{title:'从假设到修正',legend:['鸡 · 2条腿','兔 · 4条腿'],steps:[['先假设','15只动物都看成鸡，有30条腿。','15 × 2 = 30'],['比较差量','实际42条腿，每换1只兔多2条腿。','42 − 30 = 12'],['逐只替换','换6只兔恰好多12条腿。','12 ÷ 2 = 6 只兔']]},
 ratio:{title:'把48本书按份数分配',legend:['较少组 · 3份','较多组 · 5份'],steps:[['分出8份','48本书平均分成3+5份。','3 + 5 = 8'],['确定每份','每个方块代表6本书。','48 ÷ 8 = 6'],['按比例分组','蓝色3份，绿色5份。','6 × 3 = 18 本']]},
 plant:{title:'间隔与树的关系',legend:['树的位置','间隔 · 5米'],steps:[['划分道路','60米道路，每隔5米划出一个间隔。','60 ÷ 5 = 12'],['在间隔起点种树','每个间隔的左端种一棵树。','12 棵'],['补上最后一个端点','道路两端都种树，末端还要加1棵。','12 + 1 = 13 棵']]},
 balance:{title:'把木箱换成等量纸箱',legend:['木箱 · 2个纸箱','纸箱'],steps:[['看原来的箱子','2木箱和6纸箱共300双鞋。','2木箱 + 6纸箱'],['等量替换','每个木箱等于2个纸箱。','2 × 2 + 6 = 10'],['求每箱数量','10个等量纸箱装300双鞋。','300 ÷ 10 = 30 双']]},
 coal:{title:'同时减去相同数量',legend:['第一堆煤','第二堆煤'],steps:[['画出原始数量','两堆煤分别16吨和10吨，差6吨。','16 − 10 = 6'],['同时减少','剩余第一堆是第二堆4倍，差仍是6吨。','6 ÷ (4 − 1) = 2'],['对比原来的数量','第二堆剩2吨，两堆各烧8吨。','(10 − 2) × 2 = 16 吨']]},
 triangle:{title:'等腰三角形的隐藏条件',legend:['已知边 · 6厘米','相等的腰'],steps:[['尝试把6厘米当腰','两条腰都为6厘米，底边为12厘米。','24 − 6 − 6 = 12'],['检验三角形条件','两腰之和等于底边，只能排成直线，不能围成三角形。','6 + 6 = 12'],['换成6厘米的底边','剩下18厘米分成两条相等的腰。','(24 − 6) ÷ 2 = 9 厘米']]},
 work:{title:'两人合作完成工程',legend:['甲每天完成2格','乙每天完成1格'],steps:[['把工程分为12格','甲6天完成，乙12天完成。','总量 = 12 格'],['观察一天的工作量','甲每天2格，乙每天1格，合作每天3格。','2 + 1 = 3'],['四天全部完成','12格按每天3格逐日完成。','12 ÷ 3 = 4 天']]},
 train:{title:'列车完全通过桥梁',legend:['列车 · 200米','桥梁 · 400米'],steps:[['车头到达桥头','列车还没有进入桥梁。','车长 200 米'],['车头驶过桥梁','车头走完400米，车尾仍在桥上。','桥长 400 米'],['车尾离开桥尾','车头还需再走200米，列车才完全过桥。','600 ÷ 20 = 30 秒']]},
 square:{title:'数清方阵的最外层',legend:['最外围','内部'],steps:[['组成8×8方阵','每边8人，共64人。','8 × 8 = 64'],['标出外围','上、下各8人，左、右中间各6人。','8 + 8 + 6 + 6'],['只数一次四个角','外围共28人。','8 × 4 − 4 = 28']]},
 trapezoid:{title:'梯形如何转化成长方形',legend:['原梯形','全等梯形'],steps:[['观察一个梯形','上下底4米和8米，面积60平方米。','面积 = 60'],['拼成平行四边形','两个全等梯形拼合，底为12米，面积120平方米。','4 + 8 = 12'],['求出相同的高','平行四边形面积除以底。','120 ÷ 12 = 10 米']]},
};
const appMap={0:'meeting',1:'chase',2:'chicken',6:'ratio',8:'work',9:'plant',20:'train',25:'square',31:'trapezoid'};
const methodMap={5:'balance',6:'coal',12:'triangle'};
window.MathVisual={models,appMap,methodMap,card(key){
 const d=models[key];if(!d)return '';
 return '<section class="course-visual" data-model="'+key+'"><div class="course-visual-header"><h3>'+d.title+'</h3><small>跟着图形理解每一步</small></div><div class="course-visual-stage" role="img" aria-label="'+d.title+'"><div class="cv-status">正在准备数学模型…</div></div><div class="cv-legend">'+d.legend.map((s,i)=>'<span style="--swatch:'+['#4877db','#21a89b'][i]+'">'+s+'</span>').join('')+'</div><div class="cv-explain" aria-live="polite"><div><strong class="cv-step"></strong><p class="cv-text"></p></div><div class="cv-formula"></div></div><div class="cv-controls"><button type="button" class="cv-play primary">▶ 播放</button><button type="button" class="cv-prev">上一步</button><button type="button" class="cv-next">下一步</button><input class="cv-range" type="range" min="0" max="2" step="1" value="0" aria-label="讲解步骤"><span class="cv-counter">1 / 3</span><button type="button" class="cv-reset">重置</button></div></section>';
}};
const source=new URL('three.module.js',document.currentScript.src).href;
let lib;
function load(){return lib ||= import(source).catch(()=>import('https://cdn.jsdelivr.net/npm/three@0.160.1/build/three.module.js'))}
const mix=(a,b,t)=>a+(b-a)*t;
function sceneFor(T,key,scene){
 const root=new T.Group();scene.add(root);
 const mat=c=>new T.MeshStandardMaterial({color:c,roughness:.74,metalness:0});
 function box(w,h,d,c,x=0,y=h/2,z=0,parent=root){const o=new T.Mesh(new T.BoxGeometry(w,h,d),mat(c));o.position.set(x,y,z);parent.add(o);return o}
 function sphere(r,c,x,y,z,parent=root){let o=new T.Mesh(new T.SphereGeometry(r,12,8),mat(c));o.position.set(x,y,z);parent.add(o);return o}
 function cyl(r,h,c,x,y,z,parent=root){let o=new T.Mesh(new T.CylinderGeometry(r,r,h,12),mat(c));o.position.set(x,y,z);parent.add(o);return o}
 function label(text,x,y,z,parent=root,size=1){const canvas=document.createElement('canvas');canvas.width=512;canvas.height=128;const ctx=canvas.getContext('2d');ctx.font='600 60px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#30466b';ctx.fillText(text,256,64,500);const tx=new T.CanvasTexture(canvas);tx.colorSpace=T.SRGBColorSpace;const sprite=new T.Sprite(new T.SpriteMaterial({map:tx,transparent:true,depthTest:false}));sprite.position.set(x,y,z);sprite.scale.set(3.2*size,.8*size,1);parent.add(sprite);return sprite}
 function group(x=0,z=0){let g=new T.Group();g.position.set(x,0,z);root.add(g);return g}
 function bar(x,z,w,c){return box(w,.34,.72,c,x,.17,z)}
 function car(c){let g=group();box(1.3,.35,.7,c,0,.43,0,g);box(.72,.38,.62,c,-.1,.77,0,g);box(.44,.22,.64,0xcce8f3,.04,.79,0,g);for(let x of [-.43,.43])for(let z of [-.35,.35]){let w=cyl(.19,.14,INK,x,.24,z,g);w.rotation.x=Math.PI/2}return g}
 function floor(){box(12,.10,6,0xe4edf5,0,-.12,0).renderOrder=-3}
 floor();
 if(key==='meeting'||key==='chase'){
  const chase=key==='chase',a=car(BLUE),b=car(TEAL);if(!chase)b.rotation.y=Math.PI;
  box(11,.06,1.65,0xb6c6d7,0,.0,0).renderOrder=-2;for(let x=-5;x<=5;x++)box(.48,.025,.045,0xffffff,x,.05,0).renderOrder=-1;
  label(chase?'快车 42':'甲车 40',0,1.45,0,a,.8);label(chase?'慢车 30':'乙车 50',0,1.45,0,b,.8);
  let distance=box(1,.10,.26,GOLD,0,.1,-1.35);label(chase?'同向行驶':'相向行驶',0,.6,2,root,1);
  return p=>{let t=p/2;if(chase){a.position.x=mix(-4.7,3.7,t);b.position.x=mix(-2.3,3.7,t);a.position.z=-.43;b.position.z=.43}else{a.position.x=mix(-4.7,-.52,t);b.position.x=mix(4.7,-.52,t);a.position.z=-.43;b.position.z=.43}distance.position.x=(a.position.x+b.position.x)/2;distance.scale.x=Math.max(.035,Math.abs(a.position.x-b.position.x))};
 }
 if(key==='chicken'){
  const animals=[];for(let i=0;i<15;i++){const g=group((i%5-2)*1.75,(Math.floor(i/5)-1)*1.58);let body=sphere(.32,BLUE,0,.51,0,g),head=sphere(.20,BLUE,.25,.78,0,g);let beak=box(.17,.1,.12,GOLD,.46,.75,0,g);let ears=[box(.11,.43,.13,TEAL,.18,1.12,-.1,g),box(.11,.43,.13,TEAL,.30,1.12,.1,g)];let legs=[];for(let x of [-.18,.18])for(let z of [-.14,.14])legs.push(cyl(.055,.3,INK,x,.19,z,g));animals.push({body,head,beak,ears,legs})}
  return p=>animals.forEach((a,i)=>{const rabbit=i<Math.round(Math.max(0,p-1)*6);a.body.material.color.setHex(rabbit?TEAL:BLUE);a.head.material.color.setHex(rabbit?TEAL:BLUE);a.beak.visible=!rabbit;a.ears.forEach(o=>o.visible=rabbit);a.legs.forEach((o,j)=>o.visible=rabbit||j<2)});
 }
 if(key==='ratio'||key==='work'){
  const work=key==='work',n=work?12:8,tiles=[];for(let i=0;i<n;i++){const g=group(work?(i%6-2.5)*1.45:(i-3.5)*1.18,work?(Math.floor(i/6)-.5)*1.6:0);let o=box(.97,.42,1,PALE,0,.23,0,g);label(work?'1':'6',0,.85,0,g,.65);tiles.push({g,o})}
  return p=>tiles.forEach(({g,o},i)=>{if(work){let filled=i<Math.round(p<=1?p*3:3+(p-1)*9);o.material.color.setHex(filled?(i%3===2?TEAL:BLUE):PALE)}else{o.material.color.setHex(p<.5?PALE:i<3?BLUE:TEAL);g.position.x=(i-3.5)*1.18+(i<3?-1:1)*.35*Math.max(0,p-1)}});
 }
 if(key==='plant'){
  const trees=[];box(10.2,.1,.8,0xc3d0de,0,.01,0).renderOrder=-2;for(let i=0;i<13;i++){let x=(i-6)*.82;box(.035,.1,.92,TEAL,x,.09,0).renderOrder=-1;const g=group(x,0);cyl(.07,.6,0x946c46,0,.36,0,g);sphere(.31,BLUE,0,.85,0,g);sphere(.23,0x80bfa9,0,1.05,0,g);trees.push(g)}label('12 个等长间隔',0,.65,1.6);
  return p=>trees.forEach((g,i)=>{g.visible=i<(p<=1?Math.round(p*12):12+Math.round(p-1));g.scale.setScalar(1)});
 }
 if(key==='balance'){
  const before=group(),after=group();for(let i=0;i<2;i++){box(1.9,.75,1.08,BLUE,(i-0.5)*2.05,.42,-1.25,before);label('木箱', (i-.5)*2.05,1.17,-1.25,before,.7)}
  for(let i=0;i<6;i++)box(.82,.6,.85,TEAL,(i-2.5)*1.05,.33,1,before);
  for(let i=0;i<10;i++)box(.82,.6,.85,TEAL,(i%5-2)*1.35,.33,(Math.floor(i/5)-.5)*1.55,after);
  label('共 300 双鞋',0,.7,2.25);
  return p=>{before.visible=p<.55;after.visible=p>=.55;after.scale.setScalar(mix(.88,1,Math.min(1,p)))};
 }
 if(key==='coal'){
  let a=bar(-.1,-.8,8,BLUE),b=bar(-1.6,.85,5,TEAL);label('第一堆',-4.1,.7,-1.4);label('第二堆',-4.1,.7,.25);const removed=[bar(1,-.8,4,GOLD),bar(1,.85,4,GOLD)];
  return p=>{const r=Math.min(1,p);a.scale.x=1-r*.5;b.scale.x=1-r*.8;a.position.x=-4.1+4*a.scale.x;b.position.x=-4.1+2.5*b.scale.x;removed.forEach((o,i)=>{o.visible=r>.02;o.scale.x=r;o.position.x=-4.1+(i?5:8)-2*r;o.position.z=i?.85:-.8;o.material.transparent=true;o.material.opacity=.24})};
 }
 function rod(x1,z1,x2,z2,c,parent=root){let length=Math.hypot(x2-x1,z2-z1);let o=box(length,.15,.16,c,(x1+x2)/2,.13,(z1+z2)/2,parent);o.rotation.y=-Math.atan2(z2-z1,x2-x1);return o}
 if(key==='triangle'){
  let bad=group(),good=group();rod(-4,0,0,0,TEAL,bad);rod(0,0,4,0,TEAL,bad);rod(-4,1.1,4,1.1,BLUE,bad);label('6 + 6 = 12',0,.8,1.7,bad);
  const h=Math.sqrt(9*9-3*3)*.5;rod(-1.5,1.8,1.5,1.8,BLUE,good);rod(-1.5,1.8,0,1.8-h,TEAL,good);rod(1.5,1.8,0,1.8-h,TEAL,good);label('6 cm',0,.7,2.1,good);label('9 cm',-2,.6,-.4,good,.7);label('9 cm',2,.6,-.4,good,.7);
  return p=>{bad.visible=p<1.5;good.visible=p>=1.5};
 }
 if(key==='train'){
  box(5.6,.26,1.55,TEAL,0,.13,0).renderOrder=-2;for(let x=-2.5;x<=2.5;x+=.5)box(.045,.03,1.5,0xf0faf9,x,.28,0).renderOrder=-1;
  let train=group();for(let i=0;i<3;i++){box(.84,.48,.92,BLUE,-i*.94,.65,0,train);box(.44,.25,.94,0xd7eafa,-i*.94,.71,0,train)}label('400 米',0,.65,1.7);
  return p=>{train.position.x=p<=1?mix(-3.22,2.38,p):mix(2.38,5.1,p-1)};
 }
 if(key==='square'){
  let people=[];for(let z=0;z<8;z++)for(let x=0;x<8;x++){let g=group((x-3.5)*.58,(z-3.5)*.58);let b=cyl(.14,.31,TEAL,0,.23,0,g),h=sphere(.125,TEAL,0,.48,0,g);people.push({g,b,h,edge:x===0||x===7||z===0||z===7})}
  return p=>people.forEach(a=>{let c=p>.5&&a.edge?BLUE:TEAL;a.b.material.color.setHex(c);a.h.material.color.setHex(c);a.g.scale.setScalar(p>1.5&&!a.edge?.52:1)});
 }
 if(key==='trapezoid'){
  function shape(c){let s=new T.Shape();s.moveTo(-2,0);s.lineTo(2,0);s.lineTo(1,5);s.lineTo(-1,5);s.closePath();let mesh=new T.Mesh(new T.ExtrudeGeometry(s,{depth:.22,bevelEnabled:false}),mat(c));mesh.rotation.x=-Math.PI/2;mesh.position.z=2.5;root.add(mesh);return mesh}
  let a=shape(BLUE),b=shape(TEAL);a.scale.setScalar(.9);b.scale.setScalar(.9);a.position.x=-1.35;b.rotation.z=Math.PI;b.position.set(1.35,0,-2);label('底 = 12 米',0,.6,3);
  return p=>{b.visible=p>.3;b.position.x=mix(4.8,1.35,Math.min(1,p));a.position.x=-1.35};
 }
 return ()=>{};
}
// Canvas painter uses the very same Three.js geometry and orthographic camera.
// Useful when a browser blocks WebGL or a device has no GPU acceleration.
function canvasRenderer(T){
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
 if(!ctx)throw Error('Canvas unavailable');
 let w=1,h=1,dpr=1;
 const v=new T.Vector3(),n=new T.Vector3(),nb=new T.Vector3(),nc=new T.Vector3(),m=new T.Matrix3(),view=new T.Matrix4(),sun=new T.Vector3(-3,9,6).normalize();
 function project(x,y,z,matrix){v.set(x,y,z).applyMatrix4(matrix).applyMatrix4(view);return [(v.x+1)*w/2,(1-v.y)*h/2,v.z]}
 return {domElement:canvas,setPixelRatio(n){dpr=n},setSize(x,y){w=x;h=y;canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0)},
 render(scene,camera){
 ctx.clearRect(0,0,w,h);scene.updateMatrixWorld(true);camera.updateMatrixWorld(true);view.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
 const faces=[],labels=[];
 scene.traverseVisible(o=>{
  if(o.isSprite){let p=project(0,0,0,o.matrixWorld),scale=o.getWorldScale(new T.Vector3());labels.push({p,scale,image:o.material.map?.image});return}
  if(!o.isMesh)return;
  const g=o.geometry, pos=g.attributes.position,normal=g.attributes.normal,idx=g.index,material=o.material;
  m.getNormalMatrix(o.matrixWorld);
  const vertices=[];for(let i=0;i<pos.count;i++)vertices.push(project(pos.getX(i),pos.getY(i),pos.getZ(i),o.matrixWorld));
  const total=idx?idx.count:pos.count;
  for(let i=0;i<total;i+=3){
   let ia=idx?idx.getX(i):i,ib=idx?idx.getX(i+1):i+1,ic=idx?idx.getX(i+2):i+2;
   let a=vertices[ia],b=vertices[ib],c=vertices[ic];
   if((b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])>=0)continue;
   n.fromBufferAttribute(normal,ia).add(nb.fromBufferAttribute(normal,ib)).add(nc.fromBufferAttribute(normal,ic)).applyMatrix3(m).normalize();
   let shade=.65+.35*Math.max(0,n.dot(sun));
   let color=material.color.clone().multiplyScalar(shade).getStyle(T.SRGBColorSpace);
   faces.push({a,b,c,order:o.renderOrder,z:(a[2]+b[2]+c[2])/3,color,opacity:material.opacity});
  }
 });
 faces.sort((a,b)=>a.order-b.order||b.z-a.z);
 for(const f of faces){ctx.globalAlpha=f.opacity;ctx.fillStyle=f.color;ctx.strokeStyle=f.color;ctx.lineWidth=.6;ctx.beginPath();ctx.moveTo(f.a[0],f.a[1]);ctx.lineTo(f.b[0],f.b[1]);ctx.lineTo(f.c[0],f.c[1]);ctx.closePath();ctx.fill();if(f.opacity===1)ctx.stroke()}
 ctx.globalAlpha=1;const px=w/(camera.right-camera.left),py=h/(camera.top-camera.bottom);
 for(const l of labels){if(l.image)ctx.drawImage(l.image,l.p[0]-l.scale.x*px/2,l.p[1]-l.scale.y*py/2,l.scale.x*px,l.scale.y*py)}
 },dispose(){canvas.width=1;canvas.height=1},forceContextLoss(){}};
}
function mount(card){
 const key=card.dataset.model,d=models[key],stage=card.querySelector('.course-visual-stage'),q=s=>card.querySelector(s);
 let step=0,position=0,playing=false,raf=0,timer=0,disposed=false,renderer,scene,camera,update,observer,last=0;
 function ui(){let s=d.steps[step];q('.cv-step').textContent=s[0];q('.cv-text').textContent=s[1];q('.cv-formula').textContent=s[2];q('.cv-range').value=step;q('.cv-counter').textContent=(step+1)+' / 3';q('.cv-prev').disabled=step===0;q('.cv-next').disabled=step===2;q('.cv-play').textContent=playing?'Ⅱ 暂停':'▶ 播放'}
 function draw(){if(!renderer)return;update(position);renderer.render(scene,camera)}
 function tick(now){if(disposed)return;if(!last)last=now;const dt=Math.min(60,now-last);last=now;const diff=step-position;position+=Math.sign(diff)*Math.min(Math.abs(diff),dt/650);draw();if(Math.abs(step-position)>.001)raf=requestAnimationFrame(tick);else{raf=0;last=0}}
 function set(n){step=Math.max(0,Math.min(2,n));ui();if(matchMedia('(prefers-reduced-motion: reduce)').matches){position=step;draw()}else if(!raf){last=0;raf=requestAnimationFrame(tick)}}
 function stop(){playing=false;clearInterval(timer);ui()}
 q('.cv-play').onclick=()=>{if(playing){stop();return}if(step===2){position=0;set(0)}playing=true;ui();timer=setInterval(()=>{set(step+1);if(step===2)stop()},2000)};
 q('.cv-prev').onclick=()=>{stop();set(step-1)};q('.cv-next').onclick=()=>{stop();set(step+1)};q('.cv-reset').onclick=()=>{stop();set(0)};q('.cv-range').oninput=e=>{stop();set(Number(e.target.value))};ui();
 load().then(T=>{if(disposed||!card.isConnected)return;try{renderer=new T.WebGLRenderer({antialias:true,alpha:true})}catch{renderer=canvasRenderer(T)}renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.outputColorSpace=T.SRGBColorSpace;renderer.setClearColor?.(0x000000,0);scene=new T.Scene();scene.add(new T.HemisphereLight(0xffffff,0x92a6bc,2.4));let light=new T.DirectionalLight(0xffffff,2.2);light.position.set(-3,9,6);scene.add(light);camera=new T.OrthographicCamera(-7,7,4,-4,.1,100);camera.position.set(0,11,13);camera.lookAt(0,0,0);update=sceneFor(T,key,scene);stage.appendChild(renderer.domElement);renderer.domElement.setAttribute('aria-hidden','true');stage.dataset.ready='true';
 function resize(){const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;let half=Math.max(3.15,6.6*h/w);camera.left=-half*w/h;camera.right=half*w/h;camera.top=half;camera.bottom=-half;camera.updateProjectionMatrix();renderer.setSize(w,h,false);draw()}observer=new ResizeObserver(resize);observer.observe(stage);position=step;resize();
 }).catch(()=>{if(!disposed)q('.cv-status').textContent='当前设备暂无法显示三维模型。仍可使用下方步骤学习。'});
 return ()=>{disposed=true;clearInterval(timer);cancelAnimationFrame(raf);observer?.disconnect();scene?.traverse(o=>{o.geometry?.dispose();if(o.material){o.material.map?.dispose();o.material.dispose()}});renderer?.dispose();renderer?.forceContextLoss()};
}
const active=new Map();function sync(){for(const [card,dispose] of active)if(!card.isConnected){dispose();active.delete(card)}document.querySelectorAll('.course-visual[data-model]').forEach(c=>{if(!active.has(c))active.set(c,mount(c))})}
new MutationObserver(sync).observe(document.documentElement,{childList:true,subtree:true});sync();
})();
