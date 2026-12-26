/* Course-only Three.js teaching diagrams, with a fixed orthographic camera.
   Each keyframe is based on the actual example in the course. */
(()=>{
const BLUE=0x3268bc, TEAL=0x117967, GOLD=0xe7a842, INK=0x263c51, PALE=0xd7e2ea;
const models={
 meeting:{title:'两车相向而行',legend:['甲车 · 40 千米/小时','乙车 · 50 千米/小时'],steps:[['观察起点','两车相距180千米，相向出发。','180 千米'],['行驶一小时','甲走40千米，乙走50千米，距离缩短90千米。','40 + 50 = 90'],['到达相遇点','两车一起走完180千米。','180 ÷ 90 = 2 小时']]},
 chase:{title:'快车追上慢车',legend:['快车 · 42 千米/小时','慢车 · 30 千米/小时'],steps:[['观察领先距离','慢车领先24千米，两车同向行驶。','24 千米'],['追近一小时','快车每小时比慢车多走12千米。','42 − 30 = 12'],['两车追上','领先距离缩为0。','24 ÷ 12 = 2 小时']]},
 chicken:{title:'从假设到修正',legend:['鸡 · 2条腿','兔 · 4条腿'],steps:[['先假设','15只动物都看成鸡，有30条腿。','15 × 2 = 30'],['比较差量','实际42条腿，每换1只兔多2条腿。','42 − 30 = 12'],['逐只替换','换6只兔恰好多12条腿。','12 ÷ 2 = 6 只兔']]},
 ratio:{title:'把48本书按份数分配',legend:['较少组 · 3份','较多组 · 5份'],steps:[['分出8份','48本书平均分成3+5份。','3 + 5 = 8'],['确定每份','每个方块代表6本书。','48 ÷ 8 = 6'],['按比例分组','蓝色3份，绿色5份。','6 × 3 = 18 本']]},
 plant:{title:'间隔与树的关系',legend:['树的位置','间隔 · 5米'],steps:[['划分道路','60米道路，每隔5米划出一个间隔。','60 ÷ 5 = 12'],['在间隔起点种树','每个间隔的左端种一棵树。','12 棵'],['补上最后一个端点','道路两端都种树，末端还要加1棵。','12 + 1 = 13 棵']]},
 balance:{title:'把木箱换成等量纸箱',legend:['木箱 · 容量相当于2个纸箱','纸箱'],steps:[['看原来的箱子','2木箱和6纸箱共300双鞋。','2木箱 + 6纸箱'],['等量替换','每个木箱等于2个纸箱。','2 × 2 + 6 = 10'],['求每箱数量','10个等量纸箱装300双鞋。','300 ÷ 10 = 30 双']]},
 coal:{title:'同时减去相同数量',legend:['第一堆煤','第二堆煤'],steps:[['画出原始数量','两堆煤分别16吨和10吨，差6吨。','16 − 10 = 6'],['同时减少','剩余第一堆是第二堆4倍，差仍是6吨。','6 ÷ (4 − 1) = 2'],['对比原来的数量','第二堆剩2吨，两堆各烧8吨。','(10 − 2) × 2 = 16 吨']]},
 triangle:{title:'等腰三角形的隐藏条件',legend:['已知边 · 6厘米','相等的腰'],steps:[['尝试把6厘米当腰','两条腰都为6厘米，底边为12厘米。','24 − 6 − 6 = 12'],['检验三角形条件','两腰之和等于底边，只能排成直线，不能围成三角形。','6 + 6 = 12'],['换成6厘米的底边','剩下18厘米分成两条相等的腰。','(24 − 6) ÷ 2 = 9 厘米']]},
 work:{title:'两人合作完成工程',legend:['甲每天完成2格','乙每天完成1格'],steps:[['把工程分为12格','甲6天完成，乙12天完成。','总量 = 12 格'],['观察一天的工作量','甲每天2格，乙每天1格，合作每天3格。','2 + 1 = 3'],['四天全部完成','12格按每天3格逐日完成。','12 ÷ 3 = 4 天']]},
 train:{title:'列车完全通过桥梁',legend:['列车 · 200米','桥梁 · 400米'],steps:[['车头到达桥头','列车还没有进入桥梁。','车长 200 米'],['车头驶过桥梁','车头走完400米，车尾仍在桥上。','桥长 400 米'],['车尾离开桥尾','车头还需再走200米，列车才完全过桥。','600 ÷ 20 = 30 秒']]},
 square:{title:'数清方阵的最外层',legend:['最外围','内部'],steps:[['组成8×8方阵','每边8人，共64人。','8 × 8 = 64'],['标出外围','上、下各8人，左、右中间各6人。','8 + 8 + 6 + 6'],['只数一次四个角','外围共28人。','8 × 4 − 4 = 28 人']]},
 trapezoid:{title:'两个梯形如何拼成平行四边形',legend:['原梯形','全等梯形'],steps:[['观察一个梯形','上下底4米和8米，面积60平方米。','面积 = 60 平方米'],['拼成平行四边形','两个全等梯形拼合，底为12米，面积120平方米。','4 + 8 = 12'],['求出相同的高','平行四边形面积除以底。','120 ÷ 12 = 10 米']]},
 classify:{title:'按左端点分类，不重复计数',legend:['从A出发','其余端点配对'],steps:[['给六个点编号','A、B、C、D、E、F 从左到右排列。','6 个点'],['从左端点开始分类','A连5个点，B连右侧4个点，依此类推。','5 + 4 + 3 + 2 + 1'],['合并所有类别','每条线段恰有一个左端点，所以不重不漏。','15 条线段']]},
 lines:{title:'由少到多观察分割规律',legend:['边框和已有直线','新增直线'],steps:[['从一条线开始','一条线把长方形分成2块。','1 + 1 = 2'],['增加到三条线','每条新线与之前的线相交，新增块数依次为2、3。','1 + 1 + 2 + 3 = 7'],['推广到五条线','当交点都在图内且互不重合，每条新线新增最多的块数。','1 + 1 + 2 + 3 + 4 + 5 = 16']]},
 concrete:{title:'让未知量变为具体数量',legend:['大班 · 60人','小班 · 40人'],steps:[['假设两个班共100人','合分每人6个苹果，所以共有600个苹果。','100 × 6 = 600'],['求大班人数','大班独分每人10个，600个苹果够60人。','600 ÷ 10 = 60'],['求小班独分数量','小班40人，独分600个苹果。','600 ÷ 40 = 15 个']]},
 trial:{title:'有序试验，寻找最少余量',legend:['36厘米一段','24厘米一段'],steps:[['观察长度','374厘米管子，两种短管长度都是12的倍数。','374 = 12 × 31 + 2'],['尝试组合','选7段36厘米，再选5段24厘米。','7 × 36 + 5 × 24 = 372'],['验证最优','用了372厘米，余2厘米，不能再少。','374 − 372 = 2 厘米']]},
 average:{title:'移多补少，达到平均',legend:['原产量基准','超出50的部分'],steps:[['画出四天的产量','四天分别生产50、55、51、52件。','总量 = 208 件'],['比较超出50的数量','多出的数量分别为0、5、1、2，共8。','0 + 5 + 1 + 2 = 8'],['重新平均分配','每天调整到52件，总产量保持不变。','50 + 8 ÷ 4 = 52 件']]},
 knockout:{title:'每场比赛淘汰一人',legend:['仍在比赛','已经淘汰'],steps:[['用8人小比赛观察','8名参赛者，最终留下1名冠军。','8 人'],['每场淘汰1人','8人赛一共淘汰7人，共7场。','8 − 1 = 7'],['推广到200人','不管怎样安排比赛，200人必须淘汰199人。','200 − 1 = 199 场']]},
 bottle:{title:'比较两种装水情况',legend:['同一个空瓶','每杯水'],steps:[['排列两种情况','一个瓶加3杯水重440克，加5杯水重600克。','440 克和 600 克'],['比较相同与不同','两个瓶一样重，差值来自2杯水。','(600 − 440) ÷ 2 = 80'],['减去3杯水','瓶加3杯水440克，减240克就是空瓶。','440 − 3 × 80 = 200 克']]},
 assume:{title:'假设全部答对，再调整',legend:['答对 +4分','答错 −4分'],steps:[['假设20题全对','答对每题加4分，最多80分。','20 × 4 = 80'],['与实际成绩比较','实际得56分，少了24分；每将一道正确题改为错题，少8分。','80 − 56 = 24'],['修正三道题','错3道，正确17道。','20 − 24 ÷ 8 = 17 道']]},
 decimal:{title:'小数点向右移两位，原数乘100',legend:['原数的一份','增加的99份'],steps:[['观察原数','两位小数去掉小数点，新数是原数的100倍。','原数 × 100'],['看100等份','原数占1份，增加值53.46占其余99份。','100 − 1 = 99'],['求出一份的大小','将增加值除以99，即得到原数。','53.46 ÷ 99 = 0.54']]},
 ages:{title:'年龄差保持不变',legend:['8岁的人','14岁的人','两人增加的年龄'],steps:[['画出两人当前年龄','今年分别8岁、14岁，总和22。','8 + 14 = 22'],['同时增长','两人每过一年都增加1岁，年龄差始终6岁。','40 − 22 = 18'],['总和达到40','两人共增加18岁，每人增长9岁。','18 ÷ 2 = 9 年']]},
 dog:{title:'整体考虑狗的奔跑时间',legend:['甲 · 60米/分钟','乙 · 40米/分钟'],steps:[['两人相向出发','两人相距2000米，狗速120米/分钟。','2000 米'],['观察往返过程','狗在两人之间不断往返，但总是在跑。','60 + 40 = 100 米/分钟'],['相遇时停止','两人20分钟相遇，狗也跑20分钟。','2000 ÷ 100 × 120 = 2400 米']]},
 cases:{title:'相遇前与相遇后的距离',legend:['甲车 · 38千米/小时','乙车 · 42千米/小时'],steps:[['两车相向出发','初始距离400千米，速度和80千米/小时。','400 千米'],['相遇前相距80千米','两车共走320千米，此时尚未相遇。','(400 − 80) ÷ 80 = 4 小时'],['相遇后相距80千米','出发后5小时相遇，继续行驶1小时后再次相距80千米，题目问第二次，所以取6小时。','(400 + 80) ÷ 80 = 6 小时']]},
 adjust:{title:'逐一替换，直到满足条件',legend:['鸡 · 2条腿','兔 · 4条腿'],steps:[['假设10只都是鸡','先得到20条腿。','10 × 2 = 20'],['每换一只多2条腿','实际28条腿，需要增加8条腿。','28 − 20 = 8'],['调整到4只兔','换4只兔恰好多8条腿。','8 ÷ 2 = 4 只兔']]},
 simplify:{title:'补齐100×100的正方形',legend:['99×99正方形','补上的199个单位'],steps:[['观察原式','把99×99看作一个正方形。','99 × 99'],['补齐一行和一列','补上100格和99格，共199格。','100 + 99 = 199'],['得到完整正方形','新正方形边长为100。','100 × 100 = 10000']]},
 letters:{title:'用字母表示相等的数量',legend:['原有数量','变化后相同量'],steps:[['设变化后每人x本','原来四人分别有x+2、x−2、x÷2、2x本。','总数 = 45'],['合并未知量','常数+2与−2抵消，剩下4.5x。','4.5x = 45'],['求出x并检验','原来为12、8、5、20本，变化后都为10本。','x = 10 本']]},
 borrow:{title:'借来还去，不改变净数量',legend:['空瓶','借来的空瓶'],steps:[['喝完买的10瓶','手里有10个空瓶，3个空瓶能换1瓶汽水。','10 个空瓶'],['换4瓶后还剩2个空瓶','每喝一瓶净减少2个空瓶。','10 − 4 × 2 = 2'],['借1个、换1瓶、归还1个','将2个空瓶与借来的1个换汽水，喝完把空瓶还回去。','10 + 4 + 1 = 15 瓶']]},
};
const appMap={...window.MathHybrid?.appMap,0:'meeting',1:'chase',2:'chicken',6:'ratio',8:'work',9:'plant',20:'train',25:'square',31:'trapezoid'};
Object.assign(models,window.MathHybrid?.models||{});
const methodMap={0:'classify',1:'lines',2:'concrete',3:'trial',4:'average',5:'balance',6:'coal',7:'knockout',8:'bottle',9:'assume',10:'decimal',11:'ages',12:'triangle',13:'dog',14:'cases',15:'adjust',16:'simplify',17:'letters',18:'borrow'};
const spatial=new Set(['meeting','chase','cases','train','chicken','adjust','balance','bottle']);
window.MathVisual={models,appMap,methodMap,spatial,card(key){
 const d=models[key];if(!d)return '';
 return '<section class="course-visual" data-model="'+key+'"><div class="course-visual-header"><h3>'+d.title+'</h3>'+(spatial.has(key)?'<div class="cv-view-toggle" role="group" aria-label="图解视图"><button type="button" class="cv-view-2d" aria-pressed="true">平面图解</button><button type="button" class="cv-view-3d" aria-pressed="false">实物演示</button></div>':'')+'</div><div class="course-visual-stage" role="img" aria-label="'+d.title+'"><div class="cv-status">正在准备数学模型…</div></div><div class="cv-legend">'+d.legend.map((s,i)=>'<span style="--swatch:'+((['dilution','concentrate'].includes(key)?['#e7a842','#117967']:key==='balance'?['#3268bc','#117967']:['ages','surplus'].includes(key)?['#3268bc','#117967','#e7a842']:['sumdiff','diffratio','diffmultiple','ageapp','profit','trianglecount'].includes(key)?['#117967','#3268bc']:['assume','simplify','borrow','knockout','pigeonhole'].includes(key)?['#3268bc','#e7a842']:['#3268bc','#117967'])[i])+'">'+s+'</span>').join('')+'</div><div class="cv-explain" aria-live="polite"><div><strong class="cv-step"></strong><p class="cv-text"></p></div><div class="cv-formula"></div></div><div class="cv-controls"><button type="button" class="cv-play primary">▶ 播放</button><button type="button" class="cv-prev">上一步</button><button type="button" class="cv-next">下一步</button><input class="cv-range" type="range" min="0" max="2" step="1" value="0" aria-label="讲解步骤"><span class="cv-counter">1 / 3</span><label class="cv-speed-label">速度 <select class="cv-speed" aria-label="动画播放速度"><option value="0.75">慢速</option><option value="1" selected>正常</option><option value="1.5">快速</option></select></label><button type="button" class="cv-reset">重置</button><button type="button" class="cv-voice" aria-pressed="false">语音 关</button></div><div class="cv-player-status"><div class="cv-play-track" role="progressbar" aria-label="本节动画播放进度" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><span></span></div><span class="cv-speech-status" role="status">可开启中文语音讲解</span></div><section class="cv-board" aria-label="逐步推导白板"><div class="cv-board-head"><h4>推导白板</h4><button type="button" class="cv-finish">查看完整推导</button></div><div class="cv-board-rows"><div class="cv-board-row" hidden><div class="cv-board-index">1</div><div><strong class="cv-board-label"></strong><p class="cv-board-narration"></p><div class="cv-board-equation"></div></div></div><div class="cv-board-row" hidden><div class="cv-board-index">2</div><div><strong class="cv-board-label"></strong><p class="cv-board-narration"></p><div class="cv-board-equation"></div></div></div><div class="cv-board-row" hidden><div class="cv-board-index">3</div><div><strong class="cv-board-label"></strong><p class="cv-board-narration"></p><div class="cv-board-equation"></div></div></div></div></section></section>';
}};
const source='https://cdn.jsdelivr.net/npm/three@0.160.1/build/three.module.js';
let lib;
function load(){return lib ||= import(source)}
const mix=(a,b,t)=>a+(b-a)*t;
function sceneFor(T,key,scene,studio){
 const root=new T.Group();scene.add(root);
 const mat=(c,options={})=>new T.MeshPhysicalMaterial({color:c,roughness:.48,metalness:.08,clearcoat:.32,clearcoatRoughness:.32,envMapIntensity:.85,...options});
 const geoCache=new Map();
 function rounded(w,h,d){
  const radius=Math.min(.10,w*.19,h*.19,d*.19),key=[w,h,d].join(':');if(geoCache.has(key))return geoCache.get(key);
  const g=new T.BoxGeometry(w,h,d,radius>.013?6:1,radius>.013?6:1,radius>.013?6:1);
  if(radius>.013){const p=g.attributes.position,v=new T.Vector3(),q=new T.Vector3(),half=[w/2-radius,h/2-radius,d/2-radius];for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);q.set(T.MathUtils.clamp(v.x,-half[0],half[0]),T.MathUtils.clamp(v.y,-half[1],half[1]),T.MathUtils.clamp(v.z,-half[2],half[2]));v.sub(q).normalize().multiplyScalar(radius).add(q);p.setXYZ(i,v.x,v.y,v.z)}g.computeVertexNormals()}geoCache.set(key,g);return g
 }
 function mesh(geometry,c,x,y,z,parent,options){const o=new T.Mesh(geometry,mat(c,options));o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o}
 function box(w,h,d,c,x=0,y=h/2,z=0,parent=root,options){return mesh(rounded(w,h,d),c,x,y,z,parent,options)}
 function sphere(r,c,x,y,z,parent=root,options){return mesh(new T.SphereGeometry(r,32,24),c,x,y,z,parent,options)}
 function cyl(r,h,c,x,y,z,parent=root,options){return mesh(new T.CylinderGeometry(r,r,h,32),c,x,y,z,parent,options)}
 function ellipsoid(rx,ry,rz,c,x,y,z,parent=root,options){let o=sphere(1,c,x,y,z,parent,options);o.scale.set(rx,ry,rz);return o}
 function cone(r,h,c,x,y,z,parent=root){return mesh(new T.ConeGeometry(r,h,28),c,x,y,z,parent)}
 function bottle(c,x,y,z,parent=root,scale=1){const asset=studio?.add(c===TEAL?'bottle-green':c===GOLD?'bottle-gold':'bottle',parent,x,y,z,scale);if(asset)return asset;const g=new T.Group();parent.add(g);g.position.set(x,y,z);g.scale.setScalar(scale);let pts=[[0,0],[.31,0],[.39,.07],[.40,.18],[.39,.34],[.37,.65],[.38,.86],[.32,1.02],[.18,1.13],[.15,1.30],[.19,1.31],[.19,1.36],[0,1.36]].map(([r,h])=>new T.Vector2(r,h));mesh(new T.LatheGeometry(pts,40),c,0,0,0,g,{roughness:.25,metalness:.05,clearcoat:.95});cyl(.19,.10,0xa8bbcc,0,1.37,0,g,{roughness:.36,metalness:.6});cyl(.397,.27,0xe8f1f4,0,.50,0,g,{roughness:.7,clearcoat:0});cyl(.399,.045,c,0,.59,0,g,{roughness:.5});return g}
 function crate(w,h,d,c,x,y,z,parent=root,wood=false){const asset=studio?.add(wood?'wood-crate':'paper-crate',parent,x,y,z);if(asset)return asset;const g=new T.Group();parent.add(g);g.position.set(x,y,z);box(w,h,d,c,0,h/2,0,g,{roughness:.83,metalness:0,clearcoat:0});const color=wood?0x92704e:0xb4d2c1;for(let xx of [-w*.40,w*.40])box(w*.11,h*.93,.035,color,xx,h*.5,d/2+.016,g,{roughness:.8});for(let yy of [.09,h-.09])box(w*.88,.07,.04,color,0,yy,d/2+.018,g,{roughness:.8});if(wood)for(let yy of [.25,.50])box(w-.04,.012,.016,0x806449,0,yy,d/2+.023,g);else box(w*.32,h*.24,.02,0xf0f4e8,0,h*.55,d/2+.03,g);return g}

 
 // Keep texture labels for offline rendering; the live classroom uses crisp HTML labels.
 function label(text,x,y,z,parent=root,size=1){
  const canvas=document.createElement('canvas');canvas.width=768;canvas.height=192;
  const ctx=canvas.getContext('2d'),tx=new T.CanvasTexture(canvas);tx.colorSpace=T.SRGBColorSpace;
  const sprite=new T.Sprite(new T.SpriteMaterial({map:tx,transparent:true,depthTest:false}));
  sprite.position.set(x,y,z);sprite.scale.set(3.2*size,.8*size,1);
  sprite.userData.labelSize=size;
  sprite.userData.setText=value=>{value=String(value);if(sprite.userData.labelText===value)return;sprite.userData.labelText=value;ctx.clearRect(0,0,768,192);ctx.font='600 88px "Microsoft YaHei","Noto Sans CJK SC",sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#20354a';ctx.fillText(value,384,96,744);tx.needsUpdate=true};
  sprite.userData.setText(text);parent.add(sprite);return sprite;
 }
 function group(x=0,z=0){let g=new T.Group();g.position.set(x,0,z);root.add(g);return g}
 function bar(x,z,w,c){return box(w,.34,.72,c,x,.17,z)}
 function car(c){
  const g=group();if(studio?.add(c===TEAL?'car-green':'car-blue',g))return g;const paint={roughness:.24,metalness:.48,clearcoat:1,clearcoatRoughness:.09},glass={roughness:.15,metalness:.35,clearcoat:1};
  box(1.64,.12,.83,0x233142,0,.29,0,g,{roughness:.85});box(1.68,.32,.84,c,0,.46,0,g,paint);
  box(.82,.30,.74,c,-.15,.75,0,g,paint);box(.77,.10,.72,c,-.15,.94,0,g,paint);
  for(const z of [-.38,.38]){box(.31,.19,.025,0x9cc9dd,.045,.77,z,g,glass);box(.27,.19,.025,0x9cc9dd,-.31,.77,z,g,glass);box(.015,.22,.026,0x263e52,-.13,.77,z,g);box(.12,.025,.035,0xe6edf4,.12,.56,z*1.12,g,{metalness:.85});box(.12,.1,.14,c,.40,.69,z*1.22,g,paint)}
  let front=box(.30,.18,.64,0xb0d9e8,.31,.75,0,g,glass);front.rotation.z=-.71;let rear=box(.22,.17,.62,0x9cc9dd,-.57,.75,0,g,glass);rear.rotation.z=.72;
  box(.072,.12,.45,0x253849,.846,.43,0,g,{metalness:.4});box(.052,.07,.57,0xa6b5c1,.86,.32,0,g,{metalness:.9});
  for(let z of [-.27,.27]){box(.075,.13,.20,0xfff2be,.847,.50,z,g,{emissive:0xffe39a,emissiveIntensity:.25});box(.06,.12,.19,0xe75d54,-.837,.49,z,g,{emissive:0x822217,emissiveIntensity:.2})}
  for(let x of [-.54,.54])for(let z of [-.41,.41]){let w=cyl(.225,.18,0x20262b,x,.235,z,g,{roughness:.92,metalness:0});w.rotation.x=Math.PI/2;let hub=cyl(.145,.038,0xb6c1cb,x,.235,z+Math.sign(z)*.102,g,{metalness:.9,roughness:.23});hub.rotation.x=Math.PI/2;let center=cyl(.051,.043,0x384b5c,x,.235,z+Math.sign(z)*.125,g,{metalness:.7});center.rotation.x=Math.PI/2;for(let a=0;a<5;a++){const spoke=box(.024,.10,.015,0xe7edf3,x+Math.sin(a*1.257)*.073,.235+Math.cos(a*1.257)*.073,z+Math.sign(z)*.128,g,{metalness:.8});spoke.rotation.z=-a*1.257}}
  return g;
 }
 function floor(){const o=box(12,.10,6,0xf6f9fb,0,-.12,0);o.renderOrder=-3;o.visible=false}
 floor();
 if(key==='meeting'||key==='chase'){
  const chase=key==='chase',a=car(BLUE),b=car(TEAL);if(!chase)b.rotation.y=Math.PI;
  box(11,.09,2.55,0x536577,0,-.015,0,root,{roughness:.93,metalness:0,clearcoat:0}).renderOrder=-2;for(let x=-5;x<=5;x++)box(.48,.026,.045,0xf5f5ef,x,.044,0).renderOrder=-1;for(let z of [-1.19,1.19])box(10.7,.025,.025,0xe8e4d2,0,.044,z).renderOrder=-1;
  const distance=box(1,.09,.055,GOLD,0,.1,-1.78),leftTick=box(.055,.09,.35,GOLD,0,.1,-1.78),rightTick=box(.055,.09,.35,GOLD,0,.1,-1.78);
  const gap=label('',0,.5,-2.5,root,1);
  const elapsed=label('',0,.2,2.15,root,.95);
  return p=>{let t=p/2;if(chase){a.position.x=mix(-4.7,3.7,t);b.position.x=mix(-2.3,3.7,t);a.position.z=-.73;b.position.z=.73}else{a.position.x=mix(-4.7,-4.7/9,t);b.position.x=mix(4.7,-4.7/9,t);a.position.z=-.73;b.position.z=.73}
   distance.position.x=(a.position.x+b.position.x)/2;distance.scale.x=Math.max(.015,Math.abs(a.position.x-b.position.x));leftTick.position.x=a.position.x;rightTick.position.x=b.position.x;gap.position.x=0;
   gap.userData.setText('相距 '+Math.max(0,Math.round((chase?24:180)*(1-t)))+' 千米');elapsed.userData.setText('经过 '+(Math.round(p*10)/10).toFixed(1)+' 小时');
  };

 }
 if(key==='chicken'||key==='adjust'){
  if(studio?.has('chicken')&&studio?.has('rabbit')){
   const n=key==='adjust'?10:15,total=key==='adjust'?4:6,animals=[];
   for(let i=0;i<n;i++){const g=group((i%5-2)*1.75,(Math.floor(i/5)-(key==='adjust'?.5:1))*1.58),chicken=studio.add('chicken',g,0,0,0,1.03),rabbit=studio.add('rabbit',g,0,0,0,1.03),count=label('2 条腿',0,.05,.67,g,.58);animals.push({chicken,rabbit,count})}
   const tally=label('',0,.1,3.1,root,1.15);
   return p=>{const rabbits=Math.round(Math.max(0,p-1)*total);tally.userData.setText('鸡 '+(n-rabbits)+' 只　｜　兔 '+rabbits+' 只');animals.forEach((a,i)=>{const r=i<rabbits,u=Math.max(0,Math.min(1,(p-1)*total-i));a.chicken.scale.setScalar(1.03*(Math.max(.001,Math.abs(Math.cos(Math.PI*u)))));a.rabbit.scale.copy(a.chicken.scale);a.chicken.visible=!r;a.rabbit.visible=r;a.count.visible=i===0||i===rabbits;a.count.userData.setText(r?'4 条腿':'2 条腿')})}
  }

  const animals=[];for(let i=0;i<(key==='adjust'?10:15);i++){const g=group((i%5-2)*1.75,(Math.floor(i/5)-(key==='adjust'?.5:1))*1.58);let body=ellipsoid(.40,.31,.28,BLUE,0,.58,0,g,{roughness:.7,clearcoat:0}),head=ellipsoid(.20,.22,.19,BLUE,.28,.87,0,g,{roughness:.65});let beak=cone(.10,.20,GOLD,.52,.87,0,g);beak.rotation.z=-Math.PI/2;let ears=[],wing=[],eyes=[],comb=[],tails=[];for(let z of [-.13,.13]){let ear=ellipsoid(.082,.28,.073,TEAL,.23,1.15,z,g);ear.rotation.z=.15;ears.push(ear);let inside=ellipsoid(.047,.19,.04,0xe7a9a6,.27,1.19,z+Math.sign(z)*.038,g);inside.rotation.z=.15;ears.push(inside);eyes.push(sphere(.035,0x142536,.39,.92,z*1.25,g,{roughness:.15}),sphere(.012,0xffffff,.40,.937,z*1.39,g));let w=ellipsoid(.26,.17,.07,0x254d96,-.07,.63,z*1.95,g);w.rotation.z=-.25;wing.push(w)}for(let j=0;j<3;j++)comb.push(ellipsoid(.063,.11,.06,0xd95d46,.16+j*.075,1.08-j*.02,0,g));for(let j=0;j<3;j++){let o=ellipsoid(.10,.22,.075,0x4277c6,-.35,.74,j*.10-.10,g);o.rotation.z=.5;tails.push(o)}let tail=sphere(.14,0xf2f8ef,-.39,.6,0,g);let nose=sphere(.055,0xd38d93,.47,.86,0,g);let legs=[];for(let x of [-.25,.25])for(let z of [-.15,.15]){let leg=new T.Group();g.add(leg);leg.position.set(x,0,z);cyl(.041,.34,GOLD,0,.18,0,leg,{roughness:.8});ellipsoid(.11,.045,.065,GOLD,.035,.025,0,leg);legs.push(leg)}let count=label("2 条腿",0,.05,.67,g,.58);animals.push({body,head,beak,ears,wing,comb,tails,tail,nose,legs,count})}
  const tally=label('',0,.1,3.1,root,1.15);
  return p=>{let rabbits=Math.round(Math.max(0,p-1)*(key==='adjust'?4:6));tally.userData.setText('鸡 '+(animals.length-rabbits)+' 只　｜　兔 '+rabbits+' 只');animals.forEach((a,i)=>{const rabbit=i<rabbits;a.body.material.color.setHex(rabbit?TEAL:BLUE);a.head.material.color.setHex(rabbit?TEAL:BLUE);a.beak.visible=!rabbit;a.ears.forEach(o=>o.visible=rabbit);[...a.wing,...a.comb,...a.tails].forEach(o=>o.visible=!rabbit);a.tail.visible=a.nose.visible=rabbit;a.legs.forEach((o,j)=>{o.visible=rabbit||j===0||j===1;o.position.x=rabbit?(j<2?-.25:.25):.03;o.scale.setScalar(rabbit?.95:1)});a.count.userData.setText(rabbit?"4 条腿":"2 条腿");a.count.visible=i===0||i===rabbits})};
 }
 if(key==='ratio'||key==='work'){
  const work=key==='work',n=work?12:8,tiles=[];for(let i=0;i<n;i++){const g=group(work?(i%6-2.5)*1.45:(i-3.5)*1.18,work?(Math.floor(i/6)-.5)*1.6:0);let o=box(.97,.42,1,PALE,0,.23,0,g);label(work?'1':'6',0,.85,0,g,.65);tiles.push({g,o})}
  return p=>tiles.forEach(({g,o},i)=>{if(work){let filled=i<Math.round(p<=1?p*3:3+(p-1)*9);o.material.color.setHex(filled?(i%3===2?TEAL:BLUE):PALE)}else{o.material.color.setHex(p<.5?PALE:i<3?BLUE:TEAL);g.position.x=(i-3.5)*1.18+(i<3?-1:1)*.35*Math.max(0,p-1)}});
 }
 if(key==='plant'){
  const trees=[];box(10.2,.1,.8,0xc3d0de,0,.01,0).renderOrder=-2;for(let i=0;i<13;i++){let x=(i-6)*.82;box(.035,.1,.92,TEAL,x,.09,0).renderOrder=-1;const g=group(x,0);if(!studio?.add('tree',g,0,0,0,.91)){cyl(.07,.6,0x946c46,0,.36,0,g);for(let j=0;j<9;j++){let angle=j*2.399,r=j===8?0:.19;ellipsoid(.19,.23,.18,[0x257d4d,0x3f9d5a,0x70b878][j%3],Math.cos(angle)*r,.86+(j%3)*.13,Math.sin(angle)*r,g,{roughness:.85,clearcoat:0})}}trees.push(g)}label('0 米',-4.92,.2,1.12,root,.65);label('60 米',4.92,.2,1.12,root,.65);label('12 个等长间隔 · 每段 5 米',0,.2,1.85,root,1.1);
  return p=>trees.forEach((g,i)=>{g.visible=i<(p<=1?Math.round(p*12):12+Math.round(p-1));g.scale.setScalar(1)});
 }
 if(key==='balance'){
  // Leave the six unchanged cartons in place. Each crate becomes a pair.
  const pairs=[];
  for(let i=0;i<2;i++){
   const x=(i-.5)*2.25,wood=group(x,-1.25),paper=group(x,-1.25);
   crate(1.9,.75,1.08,0xb28a61,0,.04,0,wood,true);
   for(const dx of [-.51,.51])crate(.82,.6,.85,TEAL,dx,.03,0,paper);
   const note=label('木箱',x,1.72,-1.25,root,.7);
   pairs.push({wood,paper,note});
  }
  for(let i=0;i<6;i++)crate(.82,.6,.85,TEAL,(i-2.5)*1.05,.03,1);
  label('共 300 双鞋',0,.15,2.85);
  return p=>pairs.forEach(({wood,paper,note},i)=>{
   const t=Math.max(0,Math.min(1,p*2-i));
   wood.visible=t<.5;paper.visible=!wood.visible;
   wood.scale.setScalar(Math.max(.001,1-2*t));paper.scale.setScalar(Math.max(.001,2*t-1));
   note.userData.setText(wood.visible?'木箱':'2个纸箱');
  });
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
  let train=group();const trainAsset=studio?.add('train',train);if(trainAsset?.children[0]?.isSprite)trainAsset.position.x=-.94;if(!trainAsset){for(let i=0;i<3;i++){let x=-i*.94;box(.88,.48,.92,BLUE,x,.65,0,train,{roughness:.27,metalness:.36,clearcoat:.8});box(.83,.12,.88,0xe9eff4,x,.93,0,train,{metalness:.4});box(.84,.06,.94,0xf0b448,x,.56,0,train);for(let z of [-.465,.465])for(let j of [-.24,0,.24])box(.18,.19,.024,0x9bcadf,x+j,.75,z,train,{roughness:.12,metalness:.4});for(let dx of [-.27,.27])for(let z of [-.36,.36]){let w=cyl(.115,.11,0x263340,x+dx,.36,z,train);w.rotation.x=Math.PI/2;let hub=cyl(.07,.015,0xb8c5cd,x+dx,.36,z+Math.sign(z)*.065,train);hub.rotation.x=Math.PI/2}}}label('400 米',0,.15,2.5);for(let z of [-.32,.32])box(11,.05,.045,0x687985,0,.30,z,root,{metalness:.82,roughness:.3});for(let x=-2.4;x<=2.4;x+=1.2)box(.18,.45,1.25,0x8197a2,x,-.13,0).renderOrder=-2;
  const bounds=trainAsset&&!trainAsset.children[0].isSprite?new T.Box3().setFromObject(trainAsset):null;
  const front=bounds?bounds.max.x:.44;
  train.position.y=bounds ? .325-bounds.min.y : trainAsset ? .20 : .08;
  train.scale.x=2.8/(bounds?front-bounds.min.x:2.76);
  return p=>{train.position.x=-2.8-front*train.scale.x+5.6*Math.min(p,1)+2.8*Math.max(0,p-1)};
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
 if(key==='classify'){
  const points=[],edges=[];for(let i=0;i<6;i++){let x=(i-2.5)*1.75;points.push(x);sphere(.13,BLUE,x,.2,1.25);label('ABCDEF'[i],x,.15,1.92,root,.68)}
  rod(points[0],1.25,points[5],1.25,PALE);
  for(let i=0;i<6;i++)for(let j=i+1;j<6;j++){let g=group(),depth=(j-i)*.98;let curve=new T.QuadraticBezierCurve3(new T.Vector3(points[i],.17,1.25),new T.Vector3((points[i]+points[j])/2,.17,1.25-depth),new T.Vector3(points[j],.17,1.25));let mesh=new T.Mesh(new T.TubeGeometry(curve,48,.029,10,false),mat(i===0?BLUE:TEAL));g.add(mesh);edges.push({g,i,j})}
  return p=>edges.forEach((o,k)=>{o.g.visible=p<.1?false:p<=1?o.i===0&&o.j<=Math.ceil(p*5):o.i===0||k<5+Math.ceil((p-1)*10)});
 }
 if(key==='lines'){
  box(8,.08,4.3,0xe3edfa,0,.04,0).renderOrder=-2;for(let x of [-4,4])rod(x,-2.15,x,2.15,BLUE);for(let z of [-2.15,2.15])rod(-4,z,4,z,BLUE);
  const slopes=[-.43,-.21,0,.21,.43],offsets=[-.11,.29,-.35,.08,.39],lines=slopes.map((m,i)=>{let o=rod(-4,-4*m+offsets[i],4,4*m+offsets[i],TEAL);o.scale.z=.35;return o});return p=>lines.forEach((o,i)=>o.visible=i<(p<.5?1:p<1.5?3:5));
 }
 if(key==='concrete'){
  const tiles=[];for(let i=0;i<10;i++){let g=group((i%5-2)*1.5,(Math.floor(i/5)-.5)*1.6),o=box(1.15,.4,1,PALE,0,.23,0,g);label('10人',0,.75,0,g,.56);tiles.push({g,o})}
  return p=>tiles.forEach((a,i)=>{a.o.material.color.setHex(p<.5?PALE:i<6?BLUE:TEAL);a.g.position.z=(Math.floor(i/5)-.5)*1.6;});
 }
 if(key==='trial'){
  let g=group(),all=box(10,.4,.6,PALE,0,.22,0,g);let seg=[],x=-5;for(let j=0;j<12;j++){let w=(j<7?36:24)/374*10;let o=box(w-.025,.42,.68,j<7?BLUE:TEAL,x+w/2,.24,0);seg.push(o);x+=w}let rest=box(.07,.42,.7,GOLD,4.96,.24,0);label('374 cm',0,.75,1.3);return p=>{all.visible=p<.4;seg.forEach((o,i)=>o.visible=p>=.4&&i<Math.round(p>=1?12:12*p));rest.visible=p>=1.5};
 }
 if(key==='average'||key==='ages'||key==='letters'){
  const configs={average:{a:[50,55,51,52],b:[52,52,52,52],max:55,base:50},ages:{a:[8,14],b:[17,23],max:23,base:0},letters:{a:[12,8,5,20],b:[10,10,10,10],max:20,base:0}};let c=configs[key],bars=[],base=key==='average'?1.4:0;
  for(let i=0;i<c.a.length;i++){let x=(i-(c.a.length-1)/2)*2;let g=group(x,0),body=box(1.2,1,1,i%2?TEAL:BLUE,0,.5,0,g);let ext=box(1.19,1,.99,TEAL,0,.5,0,g);label(key==='average'?'第'+(i+1)+'天':key==='letters'?'第'+(i+1)+'人':i===0?'甲':'乙',0,.45,1.2,g,.65);let initial=label(String(c.a[i]),0,3.45,0,g,.7),final=label(String(c.b[i]),0,3.45,0,g,.7);bars.push({body,ext,initial,final})}
  return p=>bars.forEach(({body,ext,initial,final},i)=>{initial.visible=p<1.5;final.visible=p>=1.5;let v=mix(c.a[i],c.b[i],Math.max(0,p-1));if(key==='average'){body.scale.y=base;body.position.y=base/2;ext.scale.y=Math.max(.001,(v-50)*.4);ext.position.y=base+ext.scale.y/2;body.material.color.setHex(BLUE)}else{body.scale.y=v/c.max*3.1;body.position.y=body.scale.y/2;ext.visible=false;if(key==='letters')body.material.color.setHex(p>1.5?TEAL:BLUE)}});
 }
 if(key==='knockout'||key==='assume'){
  let n=key==='knockout'?8:20,tiles=[];for(let i=0;i<n;i++){let cols=key==='knockout'?8:5;let g=group((i%cols-(cols-1)/2)*1.12,(Math.floor(i/cols)-(Math.ceil(n/cols)-1)/2)*1.05);let body=box(.86,.5,.8,BLUE,0,.25,0,g);label(key==='knockout'?(i+1)+'':'+4',0,.77,0,g,.5);let wrong=label('−4',0,.77,0,g,.5);wrong.visible=false;tiles.push({g,body,wrong})}
  return p=>tiles.forEach(({g,body,wrong},i)=>{let active=key==='knockout'?i<Math.round(p*3.5):i>=n-Math.round(Math.max(0,p-1)*3);body.material.color.setHex(active?TEAL:BLUE);g.scale.setScalar(key==='knockout'&&active?.6:1);if(key==='assume'&&active){g.children[1].visible=false;wrong.visible=true}else {g.children[1].visible=true;wrong.visible=false}});
 }
 if(key==='bottle'){
  let cups=[],bottles=[];for(let row=0;row<2;row++){let z=row?1.2:-1.2;let g=group(-3.3,z);bottles.push(g);bottle(BLUE,0,0,0,g,.90);label(row?'600克':'440克',-.1,1.4,0,g,.65);for(let j=0;j<(row?5:3);j++){let cup=cyl(.25,.55,TEAL,-1.9+j*.9,.3,z);cups.push({cup,row,j})}}
  let result=group();bottle(BLUE,0,0,0,result,.90);label('200克',0,1.6,0,result,.8);return p=>{const t=Math.max(0,p-1);result.visible=t>=1;bottles.forEach((g,i)=>{g.visible=t<1;g.position.x=-3.3*(1-t);g.position.z=(i?1.2:-1.2)*(1-t);g.children.at(-1).visible=t<.3;g.scale.setScalar(i?1-t:1)});cups.forEach(({cup,row,j})=>{cup.visible=t<1;cup.scale.setScalar(1-t);cup.material.color.setHex(p>.5&&row===1&&j>=3?GOLD:TEAL)})};
 }
 if(key==='decimal'||key==='simplify'){
  const tiles=[];if(key==='decimal'){for(let j=0;j<100;j++){let x=(j%10-4.5)*.49,z=(Math.floor(j/10)-4.5)*.49;tiles.push(box(.40,.045,.40,j===0?BLUE:PALE,x,.025,z))}return p=>tiles.forEach((o,i)=>{o.material.color.setHex(i===0?BLUE:p>.5?TEAL:PALE)})}
  box(5.94,.20,5.94,BLUE,-.03,.1,-.03);let right=box(.06,.22,6,TEAL,2.97,.12,0),bottom=box(5.94,.22,.06,TEAL,-.03,.12,2.97);label('99 × 99',0,.8,0);return p=>{right.visible=bottom.visible=p>.5;};
 }
 if(key==='dog'||key==='cases'){
  let a=key==='cases'?car(BLUE):group(),b=key==='cases'?car(TEAL):group();if(key==='cases')b.rotation.y=Math.PI;else{for(let [g,c] of [[a,BLUE],[b,TEAL]]){cyl(.19,.7,c,0,.4,0,g);sphere(.23,c,0,.9,0,g)}}
  box(11,.06,2.6,0xc4d1df,0,0,0).renderOrder=-2;let dog=group();if(key==='dog'){box(.5,.3,.3,GOLD,0,.35,0,dog);sphere(.16,GOLD,.3,.49,0,dog);for(let x of [-.16,.16])for(let z of [-.12,.12])cyl(.045,.24,GOLD,x,.12,z,dog)}else dog.visible=false;const caseTime=key==='cases'?label('',0,.25,2.1,root,1.3):null;
  return p=>{let t=key==='cases'?(p<=1?p*4:4+2*(p-1)):p*10;if(caseTime)caseTime.userData.setText(t.toFixed(1)+' 小时 · 相距 '+Math.abs(400-80*t).toFixed(0)+' 千米');let factor=key==='cases'?9/400:9/2000;a.position.x=-4.5+t*(key==='cases'?38:60)*factor;b.position.x=4.5-t*(key==='cases'?42:40)*factor;a.position.z=-.73;b.position.z=.73;if(key==='dog'){let at=0,direction=1,time=0;for(let k=0;k<100&&time<t;k++){let target=direction===1?2000-40*time:60*time,dt=Math.abs(target-at)/(direction===1?160:180);let elapsed=Math.min(dt,t-time);at+=direction*120*elapsed;time+=elapsed;direction*=-1;if(dt<1e-6)break}dog.position.x=-4.5+at*factor;dog.position.z=1.1}};
 }
 if(key==='borrow'){
  let empties=[];for(let i=0;i<11;i++){let g=group((i%6-2.5)*1.2,(Math.floor(i/6)-.5)*1.6);bottle(i===10?TEAL:BLUE,0,0,0,g,.74);empties.push(g)}
  let final=group(0,0);bottle(GOLD,0,0,0,final,.86);label('换到1瓶，喝完归还空瓶',0,1.55,0,final,1.25);return p=>{final.visible=p>=1.75;empties.forEach((o,i)=>{o.visible=p<.5?i<10:p<1.5?i<2:p<1.75?i<2||i===10:false})};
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
  if(o.isSprite){if(o.userData.htmlLabel)return;let p=project(0,0,0,o.matrixWorld),scale=o.getWorldScale(new T.Vector3());const dir=new T.Vector3(1,0,0).transformDirection(o.matrixWorld);labels.push({p,scale,image:o.material.map?.image,studio:o.userData.studioSprite,flip:dir.x<0});return}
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
 for(const f of faces){ctx.globalAlpha=f.opacity;ctx.fillStyle=f.color;ctx.strokeStyle=f.color;ctx.lineWidth=.45;ctx.beginPath();ctx.moveTo(f.a[0],f.a[1]);ctx.lineTo(f.b[0],f.b[1]);ctx.lineTo(f.c[0],f.c[1]);ctx.closePath();ctx.fill();if(f.opacity===1)ctx.stroke()}
 ctx.globalAlpha=1;const px=w/(camera.right-camera.left),py=h/(camera.top-camera.bottom);
 labels.sort((a,b)=>b.p[2]-a.p[2]);for(const l of labels){if(!l.image)continue;let w1=l.scale.x*px,h1=l.scale.y*py,x=l.p[0],y=l.p[1];if(l.studio){ctx.save();ctx.translate(x,y+h1*.31);ctx.scale(1,.24);let r=w1*.41,g=ctx.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,'rgba(31,49,65,.20)');g.addColorStop(1,'rgba(31,49,65,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.fill();ctx.restore();ctx.save();ctx.translate(x,y);if(l.flip)ctx.scale(-1,1);ctx.drawImage(l.image,-w1/2,-h1/2,w1,h1);ctx.restore()}else ctx.drawImage(l.image,x-w1/2,y-h1/2,w1,h1)}
 },dispose(){canvas.width=1;canvas.height=1},forceContextLoss(){}};
}
// Fit each model to its entire teaching sequence, not to a fixed floor slab.
function fitScene(T,scene,camera,update){
 const min=new T.Vector2(Infinity,Infinity),max=new T.Vector2(-Infinity,-Infinity),v=new T.Vector3(),scale=new T.Vector3();
 camera.updateMatrixWorld(true);
 function add(x,y){min.x=Math.min(min.x,x);max.x=Math.max(max.x,x);min.y=Math.min(min.y,y);max.y=Math.max(max.y,y)}
 for(const p of [0,.25,.5,.75,1,1.25,1.5,1.75,2]){
  update(p);scene.updateMatrixWorld(true);
  scene.traverseVisible(o=>{
   if(o.isSprite){o.getWorldPosition(v).applyMatrix4(camera.matrixWorldInverse);o.getWorldScale(scale);add(v.x-scale.x/2,v.y-scale.y/2);add(v.x+scale.x/2,v.y+scale.y/2);return}
   if(!o.isMesh)return;const g=o.geometry;if(!g.boundingBox)g.computeBoundingBox();const b=g.boundingBox;
   for(const x of [b.min.x,b.max.x])for(const y of [b.min.y,b.max.y])for(const z of [b.min.z,b.max.z]){v.set(x,y,z).applyMatrix4(o.matrixWorld).applyMatrix4(camera.matrixWorldInverse);add(v.x,v.y)}
  });
 }
 return Number.isFinite(min.x)?{x:(min.x+max.x)/2,y:(min.y+max.y)/2,w:Math.max(2,max.x-min.x),h:Math.max(1.5,max.y-min.y)}:{x:0,y:0,w:12,h:6};
}
function createLabelLayer(T,scene,camera,stage){
 const layer=document.createElement('div');layer.className='cv-label-layer';layer.setAttribute('aria-hidden','true');stage.appendChild(layer);
 const labels=[],v=new T.Vector3(),scale=new T.Vector3();
 scene.traverse(o=>{if(!o.isSprite||!o.userData.labelText)return;const el=document.createElement('span');el.className='cv-model-label';layer.appendChild(el);o.userData.htmlLabel=true;o.material.visible=false;labels.push({o,el})});
 const visible=o=>{for(let node=o;node;node=node.parent)if(!node.visible)return false;return true};
 return ()=>{const w=stage.clientWidth,h=stage.clientHeight,placed=[];for(const {o,el} of labels){
  if(!visible(o)||o.getWorldScale(scale).y<.42){el.hidden=true;continue}el.hidden=false;
  const text=o.userData.labelText; if(el.textContent!==text)el.textContent=text;
  o.getWorldPosition(v).project(camera);o.getWorldScale(scale);
  const font=Math.round(Math.max(w<480?10:12,Math.min(19,(w<480?14:18)*o.userData.labelSize)));
  const width=Math.min(w-8,Math.max(font*1.3,[...text].reduce((n,c)=>n+(c.charCodeAt(0)>255?1:.57),0)*font+8)),height=font+7;
  let x=Math.max(width/2+3,Math.min(w-width/2-3,(v.x+1)*w/2)),y=Math.max(height/2+2,Math.min(h-height/2-2,(1-v.y)*h/2));
  const overlaps=(a,b)=>Math.abs(a.x-b.x)<(a.w+b.w)/2&&Math.abs(a.y-b.y)<(a.h+b.h)/2;
  const base=y;for(const offset of [0,-height-3,height+3,-2*height,2*height]){let candidate=base+offset;if(candidate-height/2<0||candidate+height/2>h)continue;if(!placed.some(b=>overlaps({x,y:candidate,w:width,h:height},b))){y=candidate;break}}
  placed.push({x,y,w:width,h:height});el.style.left=x+'px';el.style.top=y+'px';el.style.fontSize=font+'px';
 }};
}
function mount(card){
 const key=card.dataset.model,d=models[key],stage=card.querySelector('.course-visual-stage'),q=s=>card.querySelector(s);
 let step=0,position=0,playing=false,raf=0,disposed=false,renderer,scene,camera,update,observer,drawLabels,speed=1,tween=null,svgMode=Boolean(window.MathHybrid?.exact.has(key)),environment=null,svgMarkup='',board=window.MathBoard.attach(card,d);
 const script=window.MathBoard.segments(d),duration=window.MathBoard.duration,reduce=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
 const voiceBtn=q('.cv-voice'),status=q('.cv-speech-status'),track=q('.cv-play-track');
 let voiceOn=false,phase=2,elapsed=0,last=null,speechDone=true,from=0,sessionStarted=false,inkPaths=[],renderGeneration=0;
 try{voiceOn=(window.MathLearningStorage||localStorage).getItem('math-course-voice')==='on'}catch{}
 const narrator=window.MathBoard.narrator(v=>{status.textContent=v});
 if(!narrator.available()){voiceOn=false;voiceBtn.disabled=true;status.textContent='当前浏览器不支持语音，可使用字幕学习'}
 function voiceUI(){voiceBtn.textContent='语音 '+(voiceOn?'开':'关');voiceBtn.setAttribute('aria-pressed',String(voiceOn));if(narrator.available())status.textContent=voiceOn?'中文语音已开启':'可开启中文语音讲解'}
 voiceUI();
 function progress(){const part=phase===2?(step===0?0:1):(phase+Math.min(1,elapsed/duration(script[step][phase])))/2;const v=Math.round((step+part)/3*100);track.firstElementChild.style.width=v+'%';track.setAttribute('aria-valuenow',String(v));}
 function ui(){let s=d.steps[step];q('.cv-step').textContent=s[0];q('.cv-text').textContent=s[1];const f=q('.cv-formula');if(window.katex&&window.MathHybrid){try{window.katex.render(window.MathHybrid.latex(s[2]),f,{throwOnError:false,strict:false,trust:false})}catch{f.textContent=s[2]}}else f.textContent=s[2];q('.cv-range').value=step;q('.cv-counter').textContent=(step+1)+' / 3';q('.cv-prev').disabled=step===0;q('.cv-next').disabled=step===2;q('.cv-play').textContent=playing?'Ⅱ 暂停':(step===2&&phase===2?'↻ 重播':'▶ 播放');card.classList.toggle('cv-narrating',phase===0);progress()}
 function draw(){if(svgMode){const markup=window.MathHybrid.svg(key,position);if(markup!==svgMarkup){stage.innerHTML=markup;svgMarkup=markup;inkPaths=[];if(playing&&phase===0&&!reduce()){for(const el of stage.querySelectorAll('path,line,polygon,polyline,circle,rect')){if(!el.getAttribute('stroke')||el.getAttribute('stroke')==='none'||el.hasAttribute('stroke-dasharray')||typeof el.getTotalLength!=='function')continue;const length=el.getTotalLength();if(length>0)inkPaths.push([el,length]);if(inkPaths.length>=28)break}}}const t=phase===0&&playing&&!reduce()?Math.min(1,elapsed/1300):1;for(const [el,length] of inkPaths){if(t>=1){el.style.removeProperty('stroke-dasharray');el.style.removeProperty('stroke-dashoffset')}else{el.style.strokeDasharray=length+' '+length;el.style.strokeDashoffset=length*(1-t)}}stage.dataset.ready='true';return}if(!renderer||!update)return;update(position);renderer.render(scene,camera);drawLabels?.()}
 function stop(){playing=false;cancelAnimationFrame(raf);raf=0;last=null;narrator.cancel();tween?.kill();tween=null;ui()}
 function say(){speechDone=true;if(voiceOn&&phase<2){speechDone=false;narrator.speak(script[step][phase],speed,()=>{speechDone=true})}}
 function begin(n,p=0){if(p===0&&svgMode)svgMarkup='';step=n;phase=p;elapsed=0;last=null;from=position;if(p===0&&step===0){position=from=0;draw()}ui();board.paint(step,phase,0,true);say()}
 function frame(now){if(disposed||!playing)return;if(last!==null)elapsed+=Math.min(now-last,100)*speed;last=now;const d=duration(script[step][phase]),ratio=Math.min(1,elapsed/d);if(phase===0){const t=reduce()?1:Math.min(1,elapsed/1300);const e=window.gsap?window.gsap.parseEase('power2.inOut')(t):t*t*(3-2*t);position=mix(from,step,e);draw()}board.paint(step,phase,ratio,true);progress();
 if(ratio===1&&(speechDone||elapsed>d*2+3500)){if(!speechDone){narrator.cancel();status.textContent='语音响应超时，继续字幕讲解'}if(phase===0){position=step;draw();begin(step,1)}else if(step<2){begin(step+1)}else{phase=2;board.paint(step);stop();return}}
 raf=requestAnimationFrame(frame)}
 function select(n,animate=true){stop();step=Math.max(0,Math.min(2,n));phase=2;sessionStarted=false;board.paint(step);ui();if(animate&&!reduce()&&window.gsap){const proxy={p:position};tween=window.gsap.to(proxy,{p:step,duration:Math.max(.2,Math.abs(step-position)*.85/speed),ease:'power2.inOut',onUpdate:()=>{position=proxy.p;draw()},onComplete:()=>{tween=null}})}else{position=step;draw()}}
 q('.cv-play').onclick=()=>{if(playing){stop();return}tween?.kill();tween=null;playing=true;if(phase===2||!sessionStarted){sessionStarted=true;begin(step===2?0:step)}else{last=null;say();ui()}raf=requestAnimationFrame(frame)};
 q('.cv-speed').onchange=e=>{speed=Number(e.target.value)||1;if(playing)say()};
 voiceBtn.onclick=()=>{voiceOn=!voiceOn;try{(window.MathLearningStorage||localStorage).setItem('math-course-voice',voiceOn?'on':'off')}catch{}voiceUI();if(playing)say();if(!voiceOn){narrator.cancel();speechDone=true}};
 q('.cv-prev').onclick=()=>select(step-1);q('.cv-next').onclick=()=>select(step+1);q('.cv-reset').onclick=()=>select(0,false);q('.cv-range').oninput=e=>select(Number(e.target.value));q('.cv-finish').onclick=()=>select(2,false);
 board.paint(0);ui();const libsReady=()=>{if(!disposed){ui();board.refresh()}};document.addEventListener('math-libs-ready',libsReady);function start3D(){const token=++renderGeneration;stage.dataset.mode='3d';stage.dataset.ready='false';stage.classList.remove('cv-vector-stage');stage.innerHTML='<div class="cv-status">正在加载实物模型…</div>';
 load().then(async T=>{if(disposed||!card.isConnected||token!==renderGeneration)return;try{renderer=new T.WebGLRenderer({antialias:true,alpha:true})}catch{renderer=canvasRenderer(T)}renderer.setPixelRatio(Math.min(devicePixelRatio||1,renderer.isWebGLRenderer?2.5:2));renderer.outputColorSpace=T.SRGBColorSpace;if(renderer.isWebGLRenderer){renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.18;renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;}renderer.setClearColor?.(0x000000,0);scene=new T.Scene();scene.add(new T.HemisphereLight(0xeaf4ff,0x758394,1.75));let light=new T.DirectionalLight(0xfff0db,3.1);light.position.set(-4,8,6);scene.add(light);const rim=new T.DirectionalLight(0xc3e6ff,1.65);rim.position.set(5,5,-7);scene.add(rim);if(renderer.isWebGLRenderer){light.castShadow=true;light.shadow.mapSize.set(1536,1536);Object.assign(light.shadow.camera,{left:-9,right:9,top:7,bottom:-7,near:.5,far:28});light.shadow.bias=-.00035;light.shadow.normalBias=.025;try{const studio=new T.Scene();studio.background=new T.Color(0x9caab8);for(const [x,y,z,w,h,c] of [[-5,7,5,8,6,0xffffff],[6,3,-4,3,8,0xd5e8ff],[0,8,-6,8,3,0xffe8ce]]){let panel=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:c,side:T.DoubleSide}));panel.position.set(x,y,z);panel.lookAt(0,0,0);studio.add(panel)}const pmrem=new T.PMREMGenerator(renderer);environment=pmrem.fromScene(studio,.12,.1,30);scene.environment=environment.texture;pmrem.dispose();studio.traverse(o=>{o.geometry?.dispose();o.material?.dispose()})}catch{}}camera=new T.OrthographicCamera(-7,7,4,-4,.1,100);const flat=['classify','lines','decimal','simplify','trapezoid','square','ratio','concrete'].includes(key);const animal=key==='chicken'||key==='adjust';camera.position.set(0,flat?17:animal?15:key==='train'?6:12,flat?6:animal?8:13);camera.lookAt(0,0,0);const studio=await window.MathStudio?.prepare(T,key,Boolean(renderer.isWebGLRenderer));if(disposed||!card.isConnected||token!==renderGeneration)return;update=sceneFor(T,key,scene,studio);const assetNames=window.MathStudio?.registry?.[key]||[];const studioReady=Boolean(studio&&assetNames.length&&assetNames.every(name=>studio.has(name)));stage.dataset.asset=renderer.isWebGLRenderer&&studioReady?'blender':studioReady?'sprite':'procedural';const fit=fitScene(T,scene,camera,update);if(renderer.isWebGLRenderer){const ground=new T.Mesh(new T.PlaneGeometry(60,60),new T.ShadowMaterial({opacity:.18}));ground.rotation.x=-Math.PI/2;ground.position.y=-.18;ground.receiveShadow=true;scene.add(ground)}stage.appendChild(renderer.domElement);renderer.domElement.setAttribute('aria-hidden','true');drawLabels=createLabelLayer(T,scene,camera,stage);
 function resize(){const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;const aspect=w/h,half=Math.max((fit.h+.66)/2,(fit.w+.82)/(2*aspect));camera.left=fit.x-half*aspect;camera.right=fit.x+half*aspect;camera.top=fit.y+half;camera.bottom=fit.y-half;camera.updateProjectionMatrix();renderer.setSize(w,h,false);draw()}observer=new ResizeObserver(resize);observer.observe(stage);resize();stage.dataset.ready='true';
 }).catch(()=>{if(!disposed&&token===renderGeneration){switchView(true);status.textContent='实物模型暂不可用，已返回平面图解'}})}
 function release3D(){renderGeneration++;environment?.dispose();observer?.disconnect();scene?.traverse(o=>{o.geometry?.dispose();for(const mat of (Array.isArray(o.material)?o.material:o.material?[o.material]:[])){for(const prop of ['map','normalMap','roughnessMap','metalnessMap','aoMap','emissiveMap'])mat[prop]?.dispose();mat.dispose()}});renderer?.dispose();renderer?.forceContextLoss();renderer=scene=camera=update=observer=drawLabels=environment=null;}
 function switchView(flat){if(svgMode===flat&&stage.dataset.mode)return;stop();position=step;phase=2;sessionStarted=false;board.paint(step);ui();release3D();svgMode=flat;svgMarkup='';inkPaths=[];q('.cv-view-2d')?.setAttribute('aria-pressed',String(flat));q('.cv-view-3d')?.setAttribute('aria-pressed',String(!flat));if(flat){delete stage.dataset.asset;stage.dataset.mode='2d';stage.classList.add('cv-vector-stage');draw()}else start3D()}
 q('.cv-view-2d')?.addEventListener('click',()=>switchView(true));q('.cv-view-3d')?.addEventListener('click',()=>switchView(false));switchView(true);
 return ()=>{disposed=true;narrator.cancel();board.dispose();cancelAnimationFrame(raf);tween?.kill();document.removeEventListener('math-libs-ready',libsReady);release3D()};
}
const active=new Map();function sync(){for(const [card,dispose] of active)if(!card.isConnected){dispose();active.delete(card)}document.querySelectorAll('.course-visual[data-model]').forEach(c=>{if(!active.has(c))active.set(c,mount(c))})}
new MutationObserver(sync).observe(document.documentElement,{childList:true,subtree:true});sync();
})();
