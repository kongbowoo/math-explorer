/* Independent assessment bank and persistent, sequential level rules. */
(function(root,factory){
 const api=factory();
 if(typeof module==='object'&&module.exports)module.exports=api;
 else root.MathChallenge=api;
})(typeof window==='undefined'?this:window,()=>{
'use strict';
const bank={
m0:['一条直线上有9个不同的点，任选两点为端点，共能画多少条不同的线段？',36,'按左端点分组：8＋7＋6＋5＋4＋3＋2＋1＝36条。','条'],
m1:['平面内7条直线最多可以把平面分成多少部分？',29,'每加一条直线最多增加的部分数依次为1至7。1＋(1＋2＋3＋4＋5＋6＋7)＝29。','部分'],
m2:['两个小队合分一批贴纸，每人得5张。人数较多的小队是另一队的3倍。若整批都给人数较少的队，每人得几张？',20,'少的一队占1份，共4份人数。总量不变，5×4＝20张。','张'],
m3:['一根173厘米长的绳子，只剪成14厘米或21厘米的整段，忽略损耗，最少剩多少厘米？',5,'14、21均为7的倍数，173除以7余5。168厘米可以剪成12段14厘米，因此最少剩5厘米。','厘米'],
m4:['四次跳绳成绩为82、90、94、98次。平均每次多少下？',91,'以90为基准，偏差为−8、0、4、8，合计4。90＋4÷4＝91下。','下'],
m5:['一个大盒能装2个小盒的积木数量。3个装满的大盒和5个装满的小盒共有99块积木，一个小盒装多少块？',9,'大盒换成小盒，共3×2＋5＝11个小盒。99÷11＝9块。','块'],
m6:['两堆米分别重42千克和26千克。各取走相同重量后，大堆剩下的是小堆的3倍。共取走多少千克？',36,'差16千克不变，小堆剩16÷(3−1)＝8千克。两堆各取18千克，共36千克。','千克'],
m7:['37名选手参加单败淘汰赛，直到只剩一名冠军。轮空不算比赛，共举行多少场比赛？',36,'每场淘汰一人，最终淘汰37−1＝36人，因此36场。','场'],
m8:['同一个空水壶装入4杯等量的水共重680克，装入7杯同样的水共重980克。空壶重多少克？',280,'多3杯水重300克，每杯100克。空壶680−400＝280克。','克'],
m9:['12道题全部作答，答对加6分，答错扣2分，最后得48分。答对几道？',9,'全对得72分，少24分。每错一题少8分，共错3道，答对9道。','道'],
m10:['一个小于1的两位小数去掉小数点后，比原数增加了37.62。原数是多少？',.38,'新数是原数100倍，增加99倍。37.62÷99＝0.38。',''],
m11:['两人今年分别7岁和13岁，多少年后年龄和为38岁？',9,'当前年龄和20岁，每年增加2岁，(38−20)÷2＝9年。','年'],
m12:['等腰三角形周长36厘米，有一边长7厘米。它的腰长多少厘米？',14.5,'7厘米不能作腰，否则底边22厘米，两腰之和小于底边。所以腰长(36−7)÷2＝14.5厘米。','厘米'],
m13:['两人相距1500米，同时相向步行，速度分别为60米/分钟和40米/分钟。一只狗同时从其中一人处出发，以80米/分钟在两人之间往返奔跑，直到两人相遇。狗跑了多少米？',1200,'两人15分钟相遇，狗同样奔跑15分钟，共80×15＝1200米。','米'],
m14:['相距420千米的两车同时相向匀速出发，速度分别是40和60千米/小时。相遇后继续沿原方向行驶。第二次相距80千米时，经过多少小时？',5,'第二次在相遇以后，两车合计行驶420＋80＝500千米。500÷100＝5小时。','小时'],
m15:['鸡兔共18只，腿一共50条，兔有多少只？',7,'假设全是鸡有36条腿，少14条。每换一只兔增加2条，所以7只。','只'],
m16:['计算79×79＋159。',6400,'159＝79＋80，原式＝79×80＋80＝80×80＝6400。',''],
m17:['甲、乙、丙的钱一共49元。甲减少4元、乙增加4元、丙的钱减半后，三人的钱同样多。变化后每人多少元？',12.25,'设变化后每人x元，原来为x＋4、x−4、2x。4x＝49，x＝12.25。','元'],
m18:['买12瓶饮料，4个空瓶换1瓶，允许借空瓶，喝完后必须归还。最多能喝多少瓶？',16,'每换喝一瓶净减少3个空瓶，最多换12÷3＝4瓶。先换3瓶剩3个空瓶，再借1个完成兑换并归还。共16瓶。','瓶'],
a0:['两辆车相距315千米，同时相向匀速出发，速度分别为45和60千米/小时。几小时相遇？',3,'速度和105千米/小时，315÷105＝3小时。','小时'],
a1:['前车领先54千米，两车同向匀速行驶，前车速度32千米/小时，后车50千米/小时。几小时追上？',3,'速度差50−32＝18千米/小时，54÷18＝3小时。','小时'],
a2:['鸡兔共有22只，腿共有62条，有几只兔？',9,'全是鸡时44条腿，多18条，每换一只兔增加2条。18÷2＝9只。','只'],
a3:['两个数的和是118，差是26，较大的数是多少？',72,'较大数＝(118＋26)÷2＝72。',''],
a4:['有24千克浓度25%的盐水，加多少千克清水可得到浓度15%的盐水？',16,'盐6千克不变，新总量6÷15%＝40千克，需加16千克水。','千克'],
a5:['有40千克浓度10%的糖水，加入多少千克纯糖可使浓度达到25%？',8,'水36千克不变，新总量36÷75%＝48千克，加糖8千克。','千克'],
a6:['84本书按3∶4分给两个小组，分得较少的一组有多少本？',36,'共7份，每份84÷7＝12本，3份为36本。','本'],
a7:['两数之比为8∶3，差35。较大数是多少？',56,'差5份，每份7，较大数8×7＝56。',''],
a8:['甲单独10天完成一项工作，乙单独15天完成。两人效率不变，合做需要几天？',6,'每天合做1/10＋1/15＝1/6，所以需要6天。','天'],
a9:['一条96米长的直路，每隔8米栽一棵树，两端都栽。共栽几棵？',13,'96÷8＝12个间隔，两端都栽为13棵。','棵'],
a10:['每人分6张卡片剩5张，每人分8张缺9张。共有几个人？',7,'两次分配相差5＋9＝14张，每人相差2张，共7人。','人'],
a11:['一片草地每天匀速长草，每头牛每天食量相同。11头牛6天吃完，9头牛8天吃完。7头牛几天吃完？',12,'每日长草(9×8−11×6)÷2＝3份，原有(11−3)×6＝48份，7头每天净吃4份，需12天。','天'],
a12:['妈妈今年39岁，孩子9岁。几年后妈妈年龄是孩子的3倍？',6,'年龄差30岁不变，那时孩子30÷2＝15岁，还需6年。','年'],
a13:['今天是星期四，45天后星期几？用1至7表示星期一至星期日。',7,'45除以7余3，星期四往后3天是星期日，用7表示。',''],
a14:['5个同样的笔记本共45元，8个需要多少元？',72,'单价45÷5＝9元，8个共72元。','元'],
a15:['同样的一批货，每箱18件需要10箱。如果每箱装15件，需要多少箱？',12,'总量18×10＝180件，180÷15＝12箱。','箱'],
a16:['鸡和鸭共75只，鸭是鸡的4倍。鸡有多少只？',15,'合计5份，鸡占1份，75÷5＝15只。','只'],
a17:['长绳是短绳的6倍，两绳相差65米。短绳长多少米？',13,'差5份，65÷5＝13米。','米'],
a18:['匀速加工5小时完成60件，9小时可以加工多少件？',108,'每小时60÷5＝12件，9小时108件。','件'],
a19:['一条船顺水速度32千米/小时，逆水速度20千米/小时。静水速度是多少？',26,'静水速度是顺逆水速度的平均数，(32＋20)÷2＝26千米/小时。','千米/小时'],
a20:['长150米的列车以18米/秒速度完全通过长390米的桥，需要几秒？',30,'从车头到桥头至车尾离桥尾，行驶150＋390＝540米，540÷18＝30秒。','秒'],
a21:['2点整之后，时针与分针第一次重合，经过多少分钟？（保留两位小数）',10.91,'起始夹角60度，每分钟分针追近5.5度。60÷5.5≈10.91分钟。','分钟'],
a22:['男生和女生人数比为5∶6，男生35人，女生多少人？',42,'每份35÷5＝7人，女生6份，共42人。','人'],
a23:['一件商品成本160元，售价200元。按成本计算利润率是百分之多少？（输入百分号前数字）',25,'利润40元，40÷160＝25%。','%'],
a24:['本金4000元，年利率2.5%，按单利计算，3年利息多少元？',300,'4000×2.5%×3＝300元。','元'],
a25:['10行10列的正方形点阵，最外圈共有多少个点？',36,'上下两行各10个，左右两列各去掉两端共8个。20＋16＝36个。','个'],
a26:['把3至11这9个整数各用一次填成三阶幻方，每行、每列和两条对角线的和相同。每行的和是多少？',21,'九个数总和63，三行等和，每行63÷3＝21。',''],
a27:['袋中有足够多的红、黄、蓝、绿四种球。至少摸多少个球才能保证有两个同色？',5,'最不利时前4个颜色各异，第5个必与其中一个同色。','个'],
a28:['在五边形五个顶点各填写1至5中的一个数，每个数只用一次。每条边记为两个端点的数之和，五条边的和合计是多少？',30,'每个顶点都在两条边上，所以2×(1＋2＋3＋4＋5)＝30。',''],
a29:['两个灯分别每10秒和15秒闪一次，现在同时闪，最少几秒后再次同时闪？',30,'10和15的最小公倍数是30。','秒'],
a30:['246人乘车，每辆车最多坐35人，至少需要几辆车？',8,'7辆只能坐245人，剩1人也需要一辆车，故8辆。','辆'],
a31:['梯形面积117平方厘米，上底8厘米，下底18厘米。高是多少厘米？',9,'高＝2×117÷(8＋18)＝9厘米。','厘米']
};
const KEY='math-challenge-v1';
const safe=n=>typeof n==='number'&&Number.isFinite(n);
const rate=(correct,total)=>correct===total?3:correct*5>=total*4?2:correct*2>=total?1:0;
const shuffle=(arr,random)=>{const copy=[...arr];for(let i=copy.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]]}return copy};
function create(units,storage,random=Math.random){
 const levels=units.map((u,i)=>({id:i,title:u.name,stage:u.s,ids:u.ids.slice(),total:u.ids.length}));
 const finalId=levels.length;
 levels.push({id:finalId,title:'终极挑战',stage:-1,ids:units.flatMap(u=>u.ids),total:12});
 const validId=id=>Number.isInteger(id)&&id>=0&&id<levels.length;
 let raw={};try{raw=JSON.parse(storage.getItem(KEY)||'{}')||{}}catch{}
 const state={best:{},runs:{},wrong:{}};
 for(const l of levels){
  const b=raw.best?.[l.id];
  if(b&&Number.isInteger(b.correct)&&b.correct>=0&&b.correct<=l.total&&Number.isInteger(b.attempts)&&b.attempts>0)state.best[l.id]={correct:b.correct,attempts:b.attempts};
  const r=raw.runs?.[l.id];
  if(r&&Array.isArray(r.ids)&&r.ids.length===l.total&&new Set(r.ids).size===l.total&&r.ids.every(id=>l.ids.includes(id)&&bank[id])&&Array.isArray(r.answers)&&r.answers.length<=l.total&&r.answers.every(safe)&&Number.isInteger(r.index)&&r.index>=0&&r.index<=l.total&&r.answers.length>=r.index&&r.answers.length<=r.index+1)state.runs[l.id]={ids:r.ids.slice(),answers:r.answers.slice(),index:r.index};
 }
 for(const [id,w] of Object.entries(raw.wrong||{}))if(Object.hasOwn(bank,id)&&w&&safe(w.answer))state.wrong[id]={answer:w.answer};
 let saved=true;
 function save(){try{storage.setItem(KEY,JSON.stringify(state));saved=true}catch{saved=false}return saved}
 const stars=id=>validId(id)&&state.best[id]?rate(state.best[id].correct,levels[id].total):0;
 const unlocked=id=>validId(id)&&(id===0||levels.slice(0,id).every(l=>stars(l.id)>=2));
 const passed=id=>stars(id)>=2;
 const correct=(id,answer)=>safe(answer)&&Math.abs(answer-bank[id][1])<1e-7;
 const score=r=>r.answers.reduce((n,a,i)=>n+Number(correct(r.ids[i],a)),0);
 function start(id){
  if(!unlocked(id))return null;
  const old=state.runs[id];if(old&&old.index<old.ids.length)return old;
  const level=levels[id];
  let ids;
  if(id===finalId){ids=[];for(const s of [...new Set(units.map(u=>u.s))])ids.push(...shuffle(units.filter(u=>u.s===s).flatMap(u=>u.ids),random).slice(0,2));ids=shuffle(ids,random)}
  else ids=shuffle(level.ids,random);
  const r={ids,answers:[],index:0};state.runs[id]=r;save();return r;
 }
 function submit(id,answer){
  const r=state.runs[id];if(!unlocked(id)||!r||r.index>=r.ids.length||r.answers.length!==r.index||!safe(answer))return null;
  const q=r.ids[r.index],ok=correct(q,answer);
  r.answers.push(answer);
  if(ok)delete state.wrong[q];else state.wrong[q]={answer};
  if(r.answers.length===r.ids.length){const old=state.best[id]||{correct:0,attempts:0};state.best[id]={correct:Math.max(score(r),old.correct),attempts:old.attempts+1}}
  save();return {ok,answer};
 }
 function advance(id){
  const r=state.runs[id];if(!r||!unlocked(id)||r.index>=r.ids.length||r.answers.length!==r.index+1)return false;
  r.index++;save();return true;
 }
 function stats(){const cleared=levels.filter(l=>passed(l.id)).length;const starCount=levels.reduce((n,l)=>n+stars(l.id),0);
  return {cleared,total:levels.length,stars:starCount,xp:starCount*100,rank:cleared+1,worlds:new Set(units.map(u=>u.s)).size,complete:cleared===levels.length};
 }
 return {levels,bank,state,stars,unlocked,passed,start,submit,advance,score,stats,correct,rate,get saved(){return saved}};
}
return {bank,create,rate,KEY};
});
