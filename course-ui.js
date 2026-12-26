/* A single curriculum: concept → model → practice → teach-back. */
(()=>{
const learningStorage=window.MathLearningStorage||localStorage;
const stages=[
['数与运算基础','从数的结构中发现规律，建立巧算与整除意识。',[
 ['数的转化与巧算','用等价变形简化计算，识别数位变化。','m16 m10'],
 ['周期、余数与公倍数','用周期和整除解决重复事件与组合试验。','a13 a29 m3']]],
['数量关系与数学建模','从单位量出发，用线段图、比和等量关系表达问题。',[
 ['单位量、总量与比例','理解单位量不变与总量不变的区别。','a14 a15 a18 a22 m2'],
 ['和差倍比与线段图','把数量关系画出来，再求未知量。','a3 a16 a17 a6 a7 m6'],
 ['平均数与等量代换','用总量守恒、等价替换和差值找答案。','m4 m5 m8']]],
['计数、逻辑与解题策略','系统枚举、寻找规律、逆向推理与假设调整。',[
 ['分类、规律与计数','不重不漏地计数，理解间隔与边界。','m0 m1 a9 a25'],
 ['逆推、保障与最优','反向思考，用极端情形确定最少数量。','m7 a27 a30'],
 ['假设与调整','比较假设值和真实值，找出差量。','m9 m15 a2 a10'],
 ['数字排列与图形推理','依据局部与整体的关系发现规律。','a26 a28']]],
['变化中的不变量','在数量变化时，找出始终成立的关系。',[
 ['年龄与借还','用年龄差和借还关系理解不变量。','m11 a12 m18'],
 ['百分数与浓度','分辨比较的基准量，利用溶质守恒或变化计算。','a23 a24 a4 a5']]],
['行程、效率与动态模型','将速度、时间、工作量及增长量放入统一模型。',[
 ['相遇、追及与分情况','理解相对速度、时间及不同运动方向。','a0 a1 m14 m13'],
 ['特殊行程','分析流水、列车长度和钟表相对运动。','a19 a20 a21'],
 ['工程与增长','把单位时间变化量转化为可计算的模型。','a8 a11']]],
['几何与代数建模','从图形条件和数量关系提炼未知量与等量式。',[
 ['几何条件与等量方程','读懂隐藏条件，用字母表示未知量并列式。','m12 m17 a31']]]
];
// Each pair connects the worked diagram to an independent question on the variant.
const coaching={
m0:['弧线连接哪两个端点？按左端点从左往右数，为什么每组少一条？','交换两个端点会多出一条线段吗？怎样检查有没有漏数？'],
m1:['数一数，新直线被交点分成几段？每段会增加几块？','画第六条直线时，怎样让它增加的区域最多？'],
m2:['整条代表两班总人数。只给大班分时，为什么可以用苹果总数除以10？','把小班人数画成一份，两个班一共有几份？糖的总数变了吗？'],
m3:['每一段都能分成几个12厘米？末端的零头还能用吗？','为什么不可能剩得更少？请说出一种能实际截出来的方案。'],
m4:['哪些柱子超过平均线？把多出的部分移给谁？','把每次成绩与平均分比较，多出的分数和缺少的分数相等吗？'],
m5:['一个木箱占几个纸箱的位置？换完后鞋的总数有没有变？','木板全部换成纸后，怎样用纸的单价算回总价？'],
m6:['两条线段同时缩短相同长度，哪一段差保持不变？','剩下的煤相差几份？为什么最后要把两处烧掉的煤相加？'],
m7:['每划掉一名选手，对应几场比赛？最后谁没被划掉？','轮空会淘汰队伍吗？怎样用冠军数核对总场数？'],
m8:['上下两排对齐，遮住相同部分，重量差来自哪里？','用另一次称量的数据，怎样验证你求出的空瓶重量？'],
m9:['把一个加分格换成扣分格，总分减少多少？','为什么错一题会同时失去原来的得分并被扣分？请验算总分。'],
m10:['把新数看成100格，扣掉原数的一格，增加了几格？','把你的答案去掉小数点，再减去原数，增加量对吗？'],
m11:['两条年龄条每年各长多少？年龄和与年龄差各怎样变化？','把经过的年数分别加给两个人，年龄和是多少？'],
m12:['两条短边拉直刚好等于第三边，还能围成三角形吗？','如果5厘米是腰，第三边会多长？这能围成三角形吗？'],
m13:['狗来回跑时，两人的间距怎样变化？谁决定停止的时刻？','狗折返次数会改变奔跑时间吗？怎样检查时间和路程的单位？'],
m14:['两车的前后位置何时交换？同样的间距出现了几次？','怎样从两车的位置判断是第二次？相遇前后各隔多久达到同一间距？'],
m15:['每换一只，动物总数和腿数分别怎样变化？','用你算出的鸡数和兔数，能同时验出动物总数和腿数吗？'],
m16:['补齐正方形时，拐角那一格算在哪一条边里？','把99拆成哪两条边，能把边长49的正方形补成边长50的正方形？'],
m17:['从相同的长度倒推，哪两人要用乘法或除法还原？','把相同的钱数倒推成四人的原数，加起来符合题意吗？'],
m18:['用空瓶换饮料，喝完又得到什么？最后拿什么还给别人？','逐次说出兑换后的空瓶数。怎样证明已经还清，而且不能再换？'],
a0:['一小时后，两车走过的两段合起来有多长？','两车分别行驶多远？把两段相加能回到原来的距离吗？'],
a1:['同向的两个箭头中，哪一段用来缩短差距？','追上时后车比前车多走多远？和初始距离一致吗？'],
a2:['比较鸡和兔下面的短线，替换一只会增加几条腿？','如果先假设全是兔，腿数要怎样调整？'],
a3:['遮住较长线段多出来的部分，剩下的是哪两份？','怎样从较大数求出较小数，再同时验证和与差？'],
a4:['加水前后，表示糖的部分高度为什么没变？','这次换成了盐水。怎样用盐的质量验证新浓度？'],
a5:['加入纯糖后，哪一种颜色表示的量不变？','为什么用水的质量求新总量？再用糖的质量验算一次。'],
a6:['把两组方格合起来，总数对应多少份？','较小数对应几份？怎样验证两数相加及两数之比？'],
a7:['把两排左端对齐，多出来的格子表示什么？','已知的差对应几份？你求的是一份还是较大的数？'],
a8:['哪几格是两人一天合做的？几组能铺满整项工程？','为什么可以把每天完成的工作量相加？怎样检查合做天数？'],
a9:['指一个间隔，再指它两头的树。最右端还缺什么？','去掉一端的树后，树的数量和间隔数有什么关系？'],
a10:['沿虚线看，余下的和缺少的分别在虚线哪一边？','用人数分别按两种方案倒算，书的总数是否相同？'],
a11:['比较两排，原有草量相同，多吃的草是从哪里来的？','每天实际减少几份原有的草？怎样核对消耗量和生长量？'],
a12:['同时增加相同岁数后，父子相差的部分相当于孩子的几份？','请把年数加回父子现在的年龄，再检查倍数。'],
a13:['从星期一向后走七步，回到哪里？起点算第几步？','从星期二开始，完整的星期可以跳过几次？剩下几步？'],
a14:['哪几格对应已知的总价？单独一格表示什么？','从9本书的总价怎样算回6本书的价钱？'],
a15:['每一行变长后，行数为什么变少？所有点的总数变了吗？','把点阵换成每人每天的工作量，人数减少，天数怎样变？'],
a16:['哪一格代表鸡？鸭占几格？总数对应几格？','你算出的鸡数和鸭数既满足倍数关系，又满足总数吗？'],
a17:['把两根绳子左端对齐，差的部分有几段短绳长？','为什么用倍数减一？把短绳长度代回去验证。'],
a18:['每格表示几小时的产量？相同时间能画成一样大的格子需要什么条件？','14小时不是4小时的整数倍，可以先求哪一个量？'],
a19:['顺水比静水多一段，逆水比静水少一段。两段合起来代表什么？','水流速度是多少？怎样分别还原顺水和逆水速度？'],
a20:['车头刚到桥尾时，车尾在哪里？还需要前进多远？','计时从哪一刻开始，到哪一刻结束？用速度乘时间验算。'],
a21:['两根指针都在移动，每分钟缩小的角度是哪两个量的差？','4点整相差多少度？为什么最后一步才四舍五入？'],
a22:['哪几份对应男生人数？女生占几份？','把男生和女生人数同时除以每份人数，得到的比对吗？'],
a23:['在售价条上指一指成本和利润，哪段作为比较基准？','为什么除以成本？用成本和利润率怎样算回售价？'],
a24:['本金和一年利息分别是哪一条？利息占本金的几分之几？','按单利计算，第二年的计息本金是多少？'],
a25:['沿四条边各数一次，哪些点会重复出现？','先数上下两行，再数左右两列的中间部分，结果相同吗？'],
a26:['只把三行相加，每个格子被用了几次？','把一行的和乘以行数，能得到2到10的总和吗？'],
a27:['让每个月份先放一个人，再来一人会怎样？','能举出取8个球还没有同色的例子吗？再取一个呢？'],
a28:['从一个顶点出发，沿哪两条边会用到这个数？','换成正方形后每个顶点被算几次？交换两个数会改变总和吗？'],
a29:['沿两排刻度找，起点之后哪一对标记最先对齐？','列出两个周期的前几个倍数，怎样证明没有更早的共同时间？'],
a30:['看最后一辆车，剩下的人为什么不能舍去？','如果少派一辆车，座位够吗？还差几个？'],
a31:['把两个完全一样的梯形拼起来，底、高和面积分别怎样变化？','把求出的高代回梯形面积公式，单位和数值都对吗？']
};
// Practice and exam share the same variant, including its answer unit.
const variantUnits={
 m:['条','部分','颗','厘米','分','元','吨','场','克','道','','年','厘米','米','小时','只','','元','瓶'],
 a:['小时','小时','只','','千克','千克','','','天','棵','人','天','年','','元','天','只','米','千米','千米/小时','秒','分钟','人','%','元','个','','个','','秒','辆','厘米']
};
const answerUnit=t=>variantUnits[t.app?'a':'m'][t.i];
const variants={
m0:['一条直线上有8个不同的点，用任意两点作线段，一共有多少条不同线段？',28,'按左端点分类：7＋6＋5＋4＋3＋2＋1＝28。'],
m1:['平面上6条直线最多能把平面分成多少部分？',22,'无平行线且任意三条不共点；从1块开始，每条新增直线依次增加1、2、3、4、5、6块，共22块。'],
m2:['两个班合分一批糖，每人得8颗。大班人数是小班的2倍。如果这批糖只给小班，每人得多少颗？',24,'设小班1份，大班2份，总人数3份；同一批糖只分给1份人数，每人8×3＝24颗。'],
m3:['一根257厘米的管子只截成18厘米或30厘米两种整段，最少剩多少厘米？',5,'18和30均为6的倍数，257除以6余5；252可截成9段18厘米和3段30厘米，故最少余5厘米。'],
m4:['四次测验成绩为45、49、50、52分，平均多少分？',49,'总分196，196÷4＝49。也可把各项向49调整，总量不变。'],
m5:['1块木板可换2张纸，3块木板和4张纸合起来值420元。每张纸值多少元？',42,'3块木板等价于6张纸，合计10张纸，420÷10＝42元。'],
m6:['甲有20吨煤，乙有12吨。两处每天烧掉同样多的煤，若甲剩下的是乙的3倍，两处一共烧掉多少吨？',16,'差始终是8吨，乙剩8÷(3－1)＝4吨，两处各烧8吨，共16吨。'],
m7:['64支队伍参加单败淘汰赛，最后产生1个冠军，不计轮空，需要比赛多少场？',63,'每场淘汰一支，共需淘汰64－1＝63支。'],
m8:['1个瓶子加2杯同样多的水重350克，同一空瓶改装5杯同样多的水共重590克。空瓶重多少克？',190,'3杯水重240克，每杯80克；350－160＝190克。'],
m9:['15道题全部作答，答对得5分，答错扣3分，共得51分。答对几题？',12,'假设全对得75分，差24分，每错1题少8分，因此错3题、对12题。'],
m10:['一个小于1的两位小数，去掉小数点后数值增加72.27，原数是多少？',.73,'去掉小数点相当于乘100，增加99倍；72.27÷99＝0.73。'],
m11:['两人今年分别9岁和15岁，几年后年龄和为44岁？',10,'年龄和每年增2岁；(44－24)÷2＝10年。'],
m12:['一个等腰三角形周长30厘米，其中一边长5厘米，腰长多少厘米？',12.5,'5若为腰，则另一边20，5＋5小于20，不成三角形。因此5为底，腰长(30－5)÷2＝12.5。'],
m13:['相距1200米的两人以每分钟40米和60米相向走。一只狗同时从一人处出发，以每分钟90米在两人之间来回跑，直到相遇。狗跑了多少米？',1080,'两人12分钟相遇；狗同样跑12分钟，90×12＝1080米。'],
m14:['两车从相距360千米的两地同时相向出发，速度为40和50千米/小时。相遇后沿原方向继续匀速行驶。出发后第一次相距90千米在3小时，第二次在几小时？',5,'相遇需4小时；相遇后再分开90千米需1小时，因此第二次在5小时。'],
m15:['鸡兔共12只，有34条腿，兔有几只？',5,'假设全是鸡24条腿，每将一只鸡换成兔增加2条，(34－24)÷2＝5。'],
m16:['计算49²＋99。',2500,'99＝2×49＋1，因此49²＋99＝(49＋1)²＝2500。'],
m17:['甲给出2元、乙得到2元、丙的钱增加一倍、丁的钱减半后，四人钱一样多。原来共有54元，变化后每人多少元？',12,'设变化后每人为x，原来分别为x＋2、x－2、x÷2、2x；合计4.5x＝54，x＝12。'],
m18:['8瓶饮料，3个空瓶换1瓶饮料。允许先借空瓶，喝完后归还，最多喝多少瓶？',12,'喝8瓶后有8空瓶，换2瓶得4空瓶，再换1瓶剩2空瓶；借1个空瓶，兑换并喝完后归还空瓶，合计12瓶。'],
a0:['两地相距240千米，两车同时相向出发，速度分别50、70千米/小时。几小时相遇？',2,'240÷(50＋70)＝2小时。'],
a1:['两车同向行驶，前车领先36千米，速度36千米/小时，后车48千米/小时。几小时追上？',3,'每小时缩短12千米，36÷12＝3小时。'],
a2:['鸡和兔共20只，有56条腿。兔有几只？',8,'假设都是鸡有40条腿，每换一只兔多2条，(56－40)÷2＝8只。'],
a3:['两数和96，差18，较大的数是多少？',57,'(96＋18)÷2＝57。'],
a4:['40千克浓度30%的盐水，加多少千克清水变成浓度20%的盐水？',20,'盐质量12千克不变，总量变为12÷20%＝60千克，需水20千克。'],
a5:['30千克浓度20%的糖水，加入多少千克纯糖可使浓度为40%？',10,'原水24千克不变，新糖水含水60%，新总量24÷60%＝40千克，糖增加10千克。'],
a6:['两数和72，比例为4∶5，较小数是多少？',32,'总份数9，每份8，较小数4×8＝32。'],
a7:['两数之比为7∶3，差24，较大数为多少？',42,'差4份等于24，每份6，较大数42。'],
a8:['甲单独8天完成工作，乙单独12天完成，两人合作几天完成？',4.8,'每天完成1/8＋1/12＝5/24，1÷(5/24)＝4.8天。'],
a9:['一条80米的直路上每隔5米植树，两端都种，共种多少棵？',17,'间隔80÷5＝16个，两端都种则树为16＋1＝17棵。'],
a10:['每人分4本书还剩6本，每人分6本缺10本。有多少人？',8,'两种方案相差16本，每人相差2本，16÷2＝8人。'],
a11:['一片草地每天匀速长草，每头牛每天吃草一样多，12头牛能吃4天，10头牛能吃6天。9头牛能吃几天？',8,'以一头牛一天食量为单位。日增长(60－48)÷2＝6，原有48－24＝24，9头牛每天净消耗3，24÷3＝8天。'],
a12:['爸爸42岁，孩子12岁，几年后爸爸年龄是孩子的3倍？',3,'年龄差30岁不变。届时孩子为30÷2＝15岁，需3年。'],
a13:['今天星期二，25天后是星期几？输入星期数（星期一=1，星期日=7）。',6,'25÷7余4，星期二再往后4天为星期六。'],
a14:['6本相同的书54元，9本需要多少元？',81,'每本9元，9×9＝81元。'],
a15:['15人8天完成一项工作，每人效率相同；12人需要几天？',10,'总工作量为120人天，120÷12＝10天。'],
a16:['鸡鸭共90只，鸭是鸡的4倍。鸡有几只？',18,'总数5份，90÷5＝18。'],
a17:['长绳是短绳的5倍，两绳相差44米，短绳长多少米？',11,'相差4份，44÷4＝11。'],
a18:['匀速行驶4小时走60千米，14小时走多少千米？',210,'每小时15千米，15×14＝210千米。'],
a19:['船顺水速度30千米/小时，逆水18千米/小时，静水船速多少？',24,'(30＋18)÷2＝24千米/小时。'],
a20:['长180米的列车以15米/秒速度完全通过长420米的大桥，需要多少秒？',40,'从车头上桥到车尾离桥，路程180＋420＝600米，600÷15＝40秒。'],
a21:['4点整以后，时针与分针第一次重合，距4点多少分钟？（保留两位小数）',21.82,'初始夹角120°，每分钟分针比时针多走5.5°，120÷5.5≈21.82分钟。'],
a22:['男生与女生人数比为3∶7，男生18人，女生多少人？',42,'一份6人，女生7×6＝42人。'],
a23:['商品成本120元，售价156元，按成本计算利润率为百分之多少？（输入百分号前数字）',30,'利润36元，36÷120×100%＝30%。'],
a24:['本金3000元，年利率3%，按单利计算，两年利息多少元？',180,'3000×3%×2＝180元。'],
a25:['9行9列的正方形方阵，最外圈有多少个点？',32,'每边9个，四个角各重复一次，4×9－4＝32。'],
a26:['把2至10这9个整数填入三阶幻方，使每行、每列、两条对角线和相等。每行的和是多少？',18,'9个数总和54，三行和相等，54÷3＝18。'],
a27:['袋中有足够多的小球，共8种颜色。闭眼至少取多少个球，才能保证有两个同色？',9,'最不利情况先取8个颜色各异的小球，第9个必与之一同色。'],
a28:['将1、2、3、4填在一个正方形的四个顶点上，各边的数等于两端顶点数之和。四条边上的数之和是多少？',20,'每个顶点恰好被计算两次，2×(1＋2＋3＋4)＝20。'],
a29:['两个指示灯分别每9秒和12秒闪一次，此刻同时亮。最少多少秒后再次同时亮？',36,'求9与12的最小公倍数36。'],
a30:['275人乘车，每辆车最多坐45人，至少需要几辆车？',7,'6辆只能坐270人，剩5人还需1辆，因此至少7辆。'],
a31:['梯形面积84平方厘米，上底5厘米，下底9厘米，高是多少厘米？',12,'设高x，(5＋9)×x÷2＝84，x＝12。']
};
const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const topics=[],units=[];
stages.forEach(([title,desc,groups],s)=>groups.forEach(([name,goal,ids])=>{const u={name,goal,s,ids:ids.split(' '),index:units.length};units.push(u);u.ids.forEach(id=>{const app=id[0]==='a',i=Number(id.slice(1)),l=(app?applications:lessons)[i];topics.push({id,app,i,l,u,n:topics.length,variant:variants[id]})})}));
const byId=Object.fromEntries(topics.map(t=>[t.id,t]));
const KEY='math-curriculum-v1';
function readCached(key,fallback){try{const v=JSON.parse(learningStorage.getItem(key)||'null');return v!==null&&(Array.isArray(fallback)?Array.isArray(v):typeof v==='object'&&!Array.isArray(v))?v:fallback}catch{return fallback}}
let records=readCached(KEY,{});
function reloadRecords(){records=readCached(KEY,{});history=readCached('math-history',[]);teaching=readCached('math-teaching',[]);appLog=readCached('math-applications',[])}
let pendingSafeCaches=false;
function reloadSafeCaches(){if(!pendingSafeCaches)return;pendingSafeCaches=false;reloadRecords();boardNotes=readCached('math-board',[]);if(game.saved)game=window.MathChallenge.create(units,learningStorage)}

const get=t=>records[t.id]||{};
function update(t,patch){records[t.id]={...get(t),...patch};try{learningStorage.setItem(KEY,JSON.stringify(records))}catch{};logReportEvent(t,patch)}
const oldAttempts=t=>(t.app?appLog:history).filter(x=>x.i===t.i&&typeof x.ok==='boolean');
const oldTeach=t=>(t.app?appLog:teaching).filter(x=>x.i===t.i&&Array.isArray(x.scores));
const state=t=>{const r=get(t);return r.ok===true&&r.score>=8?'已达标':r.ok===true?'待讲解':r.ok===false?'待巩固':r.seen?'学习中':'待学习'};
const count=ts=>ts.filter(t=>state(t)==='已达标').length;
const visual=t=>Boolean(window.MathVisual?.[t.app?'appMap':'methodMap']?.[t.i]);
const badge=t=>'<span class="curr-status '+(state(t)==='已达标'?'done':state(t)==='待巩固'?'retry':'')+'">'+state(t)+'</span>';
const progress=(n,total)=>'<div class="progress-track" role="progressbar" aria-label="达标课数" aria-valuemin="0" aria-valuemax="'+total+'" aria-valuenow="'+n+'"><span style="width:'+100*n/total+'%"></span></div>';
const header=document.querySelector('header');
header.innerHTML='<div class="topbar"><button type="button" class="brand" onclick="home()" aria-label="数学思维探索馆首页"><img class="brand-mark" src="favicon.svg?v=20261218-10" alt="" width="43" height="43" aria-hidden="true"><span><strong>数学思维探索馆</strong><small>Math Explorer</small></span></button><button class="mobile-menu" type="button" aria-expanded="false" aria-controls="main-nav">菜单 ☰</button><nav id="main-nav" aria-label="主导航"><button data-nav="curriculum" onclick="home()">奥数学习体系</button><button data-nav="exam" onclick="exam()">奥数闯关</button><button data-nav="whiteboard" onclick="whiteboardHome()">讲题白板</button><button data-nav="wrong" onclick="wrong()">错题本</button><button data-nav="report" onclick="report()">学习报告</button></nav></div>';
const menu=header.querySelector('.mobile-menu'),nav=header.querySelector('nav');
menu.onclick=()=>{let open=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!open));nav.classList.toggle('open',!open)};
function activate(key){stopAnim();stopTeaching();nav.querySelectorAll('[data-nav]').forEach(b=>{if(b.dataset.nav===key)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});menu.setAttribute('aria-expanded','false');nav.classList.remove('open');window.scrollTo(0,0)}
function tile(t){return '<button class="curr-topic" type="button" onclick="currLesson(\''+t.id+'\')"><span class="curr-topic-main"><strong>'+escape(t.l[0])+'</strong><small>'+escape(t.l[1])+'</small></span><span class="curr-topic-end">'+(visual(t)?'<span class="curr-visual-mark">图解</span>':'')+badge(t)+'<span aria-hidden="true">→</span></span></button>'}
function stageTopics(s){return topics.filter(t=>t.u.s===s)}
function catalog(){
 reloadSafeCaches();activate('curriculum');const next=topics.find(t=>state(t)!=='已达标')||topics[0],done=count(topics);
 main.innerHTML='<section class="learning-hero curriculum-hero"><div class="hero-copy"><p class="section-kicker">奥数学习体系</p><h1>从理解原理，到独立解题。</h1><p>以数学能力为主线，把思维方法与实际问题学在一起。按照学习路线，由易到难完成每一单元。</p><div class="hero-actions"><button class="primary" onclick="currLesson(\''+next.id+'\')">'+(done===topics.length?'重新复习':'继续学习')+' →</button><span class="curr-next">'+escape(next.u.name)+' · '+escape(next.l[0])+'</span></div></div><aside class="progress-panel"><span>课程达标进度</span><div class="progress-number"><strong>'+done+'</strong><span> / '+topics.length+' 课</span></div>'+progress(done,topics.length)+'<p class="curr-criterion">独立变式答对，并且讲题评价达到 8/10。</p><div class="curr-mini"><span><b>'+stages.length+'</b> 阶段</span><span><b>'+units.length+'</b> 单元</span><span><b>'+topics.length+'</b> 课</span></div></aside></section><section class="curr-flow" aria-label="每课学习步骤"><div><b>01</b><span>理解原理</span></div><span aria-hidden="true">→</span><div><b>02</b><span>例题图解</span></div><span aria-hidden="true">→</span><div><b>03</b><span>独立练习</span></div><span aria-hidden="true">→</span><div><b>04</b><span>讲给别人</span></div></section><div class="catalog-head"><div><h2>学习路线</h2><p>建议依序学习，也可按自己的基础选择单元。</p></div><label class="search-box"><span aria-hidden="true">⌕</span><input type="search" id="curr-search" placeholder="搜索知识点或单元" aria-label="搜索知识点或单元"></label></div><div class="curr-map">'+stages.map(([title],s)=>'<a href="#curr-stage-'+s+'"><span class="curr-stage-num">'+String(s+1).padStart(2,'0')+'</span><strong>'+title+'</strong><small>'+count(stageTopics(s))+'/'+stageTopics(s).length+' 达标</small></a>').join('')+'</div><div id="curr-results"></div>';
 const search=main.querySelector('#curr-search'),results=main.querySelector('#curr-results');
 const render=()=>{const q=search.value.trim().toLowerCase();let found=0;results.innerHTML=stages.map(([title,desc],s)=>{const ts=stageTopics(s),us=units.filter(u=>u.s===s).map(u=>{const match=u.ids.map(id=>byId[id]).filter(t=>!q||(title+' '+u.name+' '+t.l[0]+' '+t.l[1]).toLowerCase().includes(q));if(!match.length)return '';found+=match.length;const n=count(u.ids.map(id=>byId[id]));return '<section class="curr-unit"><div class="curr-unit-head"><div><h3>'+escape(u.name)+'</h3><p>'+escape(u.goal)+'</p></div><span>'+n+'/'+u.ids.length+' 达标</span></div><div class="curr-topics">'+match.map(tile).join('')+'</div></section>'}).join('');return us?'<section class="curr-stage" id="curr-stage-'+s+'"><div class="curr-stage-head"><span class="curr-stage-num">'+String(s+1).padStart(2,'0')+'</span><div><h2>'+escape(title)+'</h2><p>'+escape(desc)+'</p></div><div class="curr-stage-progress"><small>'+count(ts)+' / '+ts.length+' 课达标</small>'+progress(count(ts),ts.length)+'</div></div><div class="curr-units">'+us+'</div></section>':''}).join('');if(!found)results.innerHTML='<div class="empty-state">没有找到相关课程，请换个关键词。</div>'};
 search.oninput=render;render();
}
window.home=catalog;window.applicationHome=catalog;
function lesson(id,focus){
 reloadSafeCaches();
 const t=byId[id];if(!t)return catalog();activate('curriculum');update(t,{seen:true});const r=get(t),l=t.l,v=t.variant,prev=topics[t.n-1],next=topics[t.n+1];
 main.innerHTML='<div class="lesson-shell curriculum-lesson"><div class="lesson-toolbar"><button class="back-link" onclick="home()">← 学习路线</button><div class="lesson-pager"><button '+(prev?'onclick="currLesson(\''+prev.id+'\')"':'disabled')+'>上一课</button><span>'+(t.n+1)+' / '+topics.length+'</span><button '+(next?'onclick="currLesson(\''+next.id+'\')"':'disabled')+'>下一课</button></div></div><div class="lesson-title"><p class="section-kicker">阶段 '+(t.u.s+1)+' · '+escape(t.u.name)+'</p><h1>'+escape(l[0])+'</h1><p>'+escape(l[1])+'</p><div id="curr-status">'+badge(t)+'</div></div><div class="curr-lesson-nav"><a href="#principle">原理</a><a href="#example">例题</a><a href="#practice">变式</a><a href="#explain">讲题</a></div><section class="lesson-section" id="principle"><h2>理解原理</h2><p class="curr-goal">'+escape(l[1])+'</p><p>本单元目标：'+escape(t.u.goal)+'</p></section><section class="lesson-section" id="example"><h2>例题与图解</h2><p class="problem-text">'+escape(l[2])+'</p>'+'<p class="read-figure"><strong>先读图</strong> '+escape(coaching[id][0])+'</p>'+(t.app?applicationVisual(t.i):methodVisual(t.i))+'<details '+(!visual(t)?'open':'')+'><summary>完整解题思路</summary><p>'+escape(l[4])+'</p></details></section><section class="lesson-section" id="practice"><h2>独立变式练习</h2><p>把刚学到的方法用于一道新题，不看解析，先独立计算。</p><p class="problem-text">'+escape(v[0])+'</p><form class="answer-form" id="curr-answer"><label>答案 <input name="answer" type="number" step="any" required placeholder="输入数值"> '+answerUnit(t)+'</label><button class="primary">提交答案</button></form><p id="curr-feedback" role="status">'+(typeof r.ok==='boolean'?(r.ok?'上次答对，可以开始讲题。':'上次未答对，试着重新计算。'):'')+'</p><details id="curr-solution"><summary>作答后查看参考解析</summary><div id="curr-solution-text">'+(typeof r.ok==='boolean'?escape(v[2]):'请先独立作答。')+'</div></details></section><section class="lesson-section" id="explain"><h2>小小数学老师</h2><p>先合上解析，只看下面的题目。自己画一张简图，讲清每一段或每个数的意思，再说为什么这样列式，最后验算。</p><p class="problem-text">'+escape(v[0])+'</p><details class="question-note"><summary>讲完再看 · 虚拟学生的追问</summary><p>'+escape(coaching[id][1])+'</p></details><label for="curr-outline">讲题提纲（选填）</label><textarea id="curr-outline" rows="3" placeholder="整理自己的思路">'+escape(r.outline||'')+'</textarea><div class="curr-record"><button type="button" onclick="recordTeach()">开始录音</button><button type="button" onclick="stopTeaching()">停止录音</button><span id="recstatus" role="status"></span><audio id="playback" controls hidden></audio></div>'+(t.app?'':'<div class="lesson-actions"><button onclick="student('+t.i+')">更多讲辩创练习 →</button></div>')+'<h3>家长评价</h3><p>根据孩子实际讲解表现评分，每项0–2分。</p><form class="rubric-form" id="curr-rubric">'+rubric.map((s,j)=>'<label>'+escape(s)+'<select required name="r'+j+'"><option value="">请选择</option>'+['尚未做到','提示后做到','独立做到'].map((desc,n)=>'<option value="'+n+'" '+(r.scores?.[j]===n?'selected':'')+'>'+n+' '+desc+'</option>').join('')+'</select></label>').join('')+'<button class="primary">保存讲题评价</button></form><p id="curr-teach-result" role="status">'+(Number.isFinite(r.score)?'最近讲题：'+r.score+'/10 分':'')+'</p></section><section class="lesson-section curr-connect"><h2>继续本单元</h2><p>'+escape(t.u.goal)+'</p><div class="curr-topics">'+t.u.ids.filter(x=>x!==id).map(x=>tile(byId[x])).join('')+'</div><div class="lesson-actions"><button onclick="home()">返回课程地图</button>'+(next?'<button class="primary" onclick="currLesson(\''+next.id+'\')">学习下一课 →</button>':'<button class="primary" onclick="report()">查看学习报告</button>')+'</div></section></div>';
 const refresh=()=>{main.querySelector('#curr-status').innerHTML=badge(t)};
 const explain=main.querySelector('#explain');
 explain.addEventListener?.('focusin',()=>{for(const d of main.querySelectorAll('#practice details,#example details'))d.open=false});
 main.querySelector('#curr-answer').onsubmit=e=>{e.preventDefault();const val=Number(new FormData(e.target).get('answer')),ok=Math.abs(val-v[1])<1e-7;update(t,{ok,attempts:(get(t).attempts||0)+1,correct:(get(t).correct||0)+(ok?1:0)});main.querySelector('#curr-feedback').textContent=ok?'✓ 正确！现在试着把方法讲出来。':'再想一想：检查数量关系和计算过程。';main.querySelector('#curr-feedback').className=ok?'curr-good':'curr-bad';main.querySelector('#curr-solution-text').textContent=v[2];refresh()};
 main.querySelector('#curr-outline').onchange=e=>update(t,{outline:e.target.value});
 main.querySelector('#curr-rubric').onsubmit=e=>{e.preventDefault();const data=new FormData(e.target),scores=rubric.map((_,j)=>Number(data.get('r'+j))),score=scores.reduce((a,b)=>a+b,0);update(t,{scores,score,outline:main.querySelector('#curr-outline').value});main.querySelector('#curr-teach-result').textContent='已保存：'+score+'/10 分。'+(state(t)==='已达标'?'本课达标！':'独立变式正确且评价至少8分即可达标。');refresh()};
 if(focus==='teach')main.querySelector('#explain').scrollIntoView();
}
window.currLesson=lesson;window.learn=i=>lesson('m'+i);window.application=i=>lesson('a'+i);window.teach=i=>lesson('m'+i,'teach');
function page(title,description,body,key){activate(key);main.innerHTML='<div class="lesson-shell"><div class="lesson-title"><h1>'+title+'</h1><p>'+description+'</p></div>'+body+'</div>'}
// Older teaching entry points go to the unified curriculum.
window.teachHome=catalog;
window.studentHome=window.teachHome;
window.whiteboardHome=()=>{reloadSafeCaches();activate('whiteboard');if(!window.MathWhiteboard){main.innerHTML='<div class="lesson-shell"><section class="lesson-section"><h1>讲题白板</h1><p>白板暂时无法加载，请刷新后重试。</p></section></div>';return}window.MathWhiteboard.mount({root:main,groups:stages.map(([name],s)=>({name,topics:stageTopics(s).map(t=>({id:t.id,name:t.l[0],question:t.variant[0],prompt:coaching[t.id][1],solution:t.variant[2]}))})),notes:boardNotes,topicName:n=>byId[n.id||'m'+n.i]?.l[0]||'数学讲题',persist:notes=>learningStorage.setItem('math-board',JSON.stringify(notes))})};
window.wrong=()=>{reloadSafeCaches();const bad=topics.filter(t=>get(t).ok===false||(get(t).ok===undefined&&oldAttempts(t).at(-1)?.ok===false));page('错题本','回顾课程及闯关中尚未答对的题目。','<section class="lesson-section"><h2>课程错题</h2>'+(bad.length?'<div class="curr-topics">'+bad.map(tile).join('')+'</div>':'<p>暂无课程错题。</p>')+'</section><section class="lesson-section"><h2>闯关错题</h2>'+(Object.keys(game.state.wrong).length?Object.entries(game.state.wrong).map(([id,w])=>gameReviewCard(id,w.answer)).join(''):'<p>暂无闯关错题。</p>')+'</section>','wrong')};
// Quantified learning dashboard; no duplicated curriculum catalog.
const reportEventKey='math-report-events-v1';
function reportEvents(){try{const v=JSON.parse(learningStorage.getItem(reportEventKey)||'[]');return Array.isArray(v)?v:[]}catch{return []}}
function logReportEvent(t,patch){if(!Object.hasOwn(patch,'ok')&&!Object.hasOwn(patch,'score'))return;try{const v=reportEvents();v.push({id:t.id,time:Date.now(),syncId:globalThis.crypto?.randomUUID?.()||String(Date.now())+Math.random(),...(Object.hasOwn(patch,'ok')?{ok:patch.ok}:{score:patch.score})});learningStorage.setItem(reportEventKey,JSON.stringify(v.slice(-10000)))}catch{}}
function reportMetrics(ts){const rs=ts.map(get),sum=k=>rs.reduce((n,r)=>n+(Number(r[k])||0),0),rated=rs.filter(r=>Number.isFinite(r.score));return {total:ts.length,mastered:count(ts),seen:rs.filter(r=>r.seen||r.attempts||Number.isFinite(r.score)).length,attempts:sum('attempts'),correct:sum('correct'),rated:rated.length,mean:rated.length?rated.reduce((n,r)=>n+r.score,0)/rated.length:null,passed:rated.filter(r=>r.score>=8).length}}
const reportPct=(n,d)=>d?Math.round(n/d*100)+'%':'—';
window.report=()=>{
 reloadSafeCaches();const m=reportMetrics(topics),g=game.stats(),events=reportEvents(),weak=topics.filter(t=>get(t).ok===false||Number.isFinite(get(t).score)&&get(t).score<8).sort((a,b)=>(Number(get(b).ok===false)-Number(get(a).ok===false))||((get(a).score??10)-(get(b).score??10)));
 const next=topics.filter(t=>get(t).ok===true&&!(get(t).score>=8));
 const metric=(label,value,sub)=>'<div class="rd-metric"><small>'+label+'</small><strong>'+value+'</strong><span>'+sub+'</span></div>';
 const bar=(n,d)=>'<div class="rd-track"><span style="width:'+Math.max(0,Math.min(100,d?n/d*100:0))+'%"></span></div>';
 const days=Array.from({length:7},(_,i)=>{const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-6+i);const end=new Date(d);end.setDate(end.getDate()+1);const e=events.filter(x=>x.time>=+d&&x.time<+end&&typeof x.ok==='boolean');return {label:(d.getMonth()+1)+'/'+d.getDate(),n:e.length,ok:e.filter(x=>x.ok).length}});
 const max=Math.max(1,...days.map(d=>d.n)),recent=days.reduce((n,d)=>n+d.n,0);
 const dims=rubric.map((label,i)=>{const scores=topics.map(t=>get(t).scores?.[i]).filter(Number.isFinite);const avg=scores.length?scores.reduce((a,b)=>a+b,0)/scores.length:null;return '<div class="rd-dim"><span>'+escape(label)+'</span>'+bar(avg??0,2)+'<b>'+(avg===null?'—':avg.toFixed(1)+'/2')+'</b></div>'}).join('');
 const actions=(ts,reason)=>ts.slice(0,5).map(t=>'<div class="rd-action"><div><strong>'+escape(t.l[0])+'</strong><small>'+escape(reason(t))+'</small></div><button onclick="currLesson(\''+t.id+'\')">去巩固 →</button></div>').join('');
 const css='<style>.rd-kpis{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin-bottom:18px}.rd-metric{border:1px solid #dce6dd;border-radius:14px;background:#fff;padding:16px;display:grid;gap:5px;min-width:0}.rd-metric strong{font-size:30px;color:#164c43;font-variant-numeric:tabular-nums;line-height:1.25}.rd-metric small,.rd-metric span{color:#536b60;font-size:12px}.rd-track{height:9px;background:#e8efea;border-radius:8px;overflow:hidden}.rd-track span{display:block;height:100%;background:#398572;border-radius:8px}.rd-stage{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(70px,1fr) 55px 70px;gap:10px;align-items:center;padding:12px 0;border-bottom:1px solid #e7eee9;font-size:13px}.rd-stage b,.rd-dim b{font-variant-numeric:tabular-nums;text-align:right}.rd-stage small{color:#536b60;text-align:right}.rd-dim{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(60px,1fr) 55px;gap:10px;align-items:center;padding:9px 0;font-size:13px}.rd-chart{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:12px;margin-top:18px}.rd-day{text-align:center;display:grid;gap:6px;font-size:12px;color:#536b60}.rd-column{height:112px;background:#f3f6f4;border-radius:8px;display:flex;align-items:flex-end;overflow:hidden}.rd-column>span{width:100%;background:#bad2c5;display:flex;flex-direction:column;justify-content:flex-end}.rd-column i{display:block;background:#398572}.rd-action{display:flex;justify-content:space-between;align-items:center;gap:10px;border-bottom:1px solid #e7eee9;padding:10px 0}.rd-action small{display:block;font-size:12px;color:#536b60}.rd-action button{flex-shrink:0;font-size:12px}.rd-note{font-size:12px;color:#536b60}.rd-split{display:grid;grid-template-columns:1fr 1fr;gap:16px}.rd-split>section{min-width:0}@media(max-width:700px){.rd-kpis{grid-template-columns:repeat(2,minmax(0,1fr))}.rd-split{grid-template-columns:1fr}.rd-stage{gap:6px;grid-template-columns:minmax(0,1.4fr) minmax(45px,1fr) 42px 50px}.rd-chart{gap:5px}.rd-metric strong{font-size:25px}}</style>';
 page('学习报告','用实际作答和讲题表现衡量学习效果，找到下一步最值得练习的内容。',css+
 '<div class="rd-kpis">'+metric('课程掌握率',reportPct(m.mastered,m.total),m.mastered+'/'+m.total+' 课达标')+metric('独立练习正确率',reportPct(m.correct,m.attempts),m.correct+'/'+m.attempts+' 次答对')+metric('讲题平均分',m.mean===null?'—':m.mean.toFixed(1)+'/10',m.passed+'/'+m.rated+' 个已评价知识点达标')+metric('学习覆盖率',reportPct(m.seen,m.total),m.seen+'/'+m.total+' 课已接触')+'</div>'+
 '<section class="lesson-section"><h2>六大能力掌握情况</h2><p class="rd-note">按各阶段达标课数统计；正确率仅统计已作答记录。</p><div class="rd-stage"><strong>能力领域</strong><strong>掌握进度</strong><small>达标</small><small>正确率</small></div>'+stages.map(([name],i)=>{const x=reportMetrics(stageTopics(i));return '<div class="rd-stage"><span>'+escape(name)+'</span>'+bar(x.mastered,x.total)+'<b>'+x.mastered+'/'+x.total+'</b><small>'+reportPct(x.correct,x.attempts)+'</small></div>'}).join('')+'</section>'+
 '<div class="rd-split"><section class="lesson-section"><h2>近7天练习表现</h2><p class="rd-note">共 '+recent+' 次作答 · 深绿为答对，浅绿为答错</p><div class="rd-chart">'+days.map(d=>'<div class="rd-day"><b>'+d.n+'</b><div class="rd-column" role="img" aria-label="'+d.label+'：答对'+d.ok+'次，共'+d.n+'次"><span style="height:'+100*d.n/max+'%"><i style="height:'+(d.n?100*d.ok/d.n:0)+'%"></i></span></div><span>'+d.label+'</span><span>'+reportPct(d.ok,d.n)+'</span></div>').join('')+'</div><p class="rd-note">趋势从新版启用后开始记录，旧记录不补造日期。</p></section><section class="lesson-section"><h2>讲题能力分析</h2><p class="rd-note">各项按最新家长评分求平均，满分2分。</p>'+dims+'</section></div>'+
 '<section class="lesson-section"><h2>优先巩固建议</h2><p>待巩固 '+weak.length+' 个 · 待讲解 '+next.length+' 个</p>'+(weak.length?actions(weak,t=>get(t).ok===false?'最近一次独立变式未答对':'讲题评分 '+get(t).score+'/10'): '<p class="rd-note">暂未发现已检测的薄弱知识点；未学习不代表已掌握。</p>')+(next.length?'<h3>答对但尚未达到讲题标准</h3>'+actions(next,t=>Number.isFinite(get(t).score)?'讲题 '+get(t).score+'/10':'尚未评价'):'')+'</section>'+
 '<section class="lesson-section"><h2>奥数闯关成绩</h2><div class="rd-kpis">'+metric('通关进度',g.cleared+'/'+g.total,'已通过关卡')+metric('星星收集',g.stars+'/'+(g.total*3),'历史最佳星级')+metric('待复习闯关题',Object.keys(game.state.wrong).length,'当前错题')+metric('已完成挑战次数',Object.values(game.state.best).reduce((n,b)=>n+b.attempts,0),'包含重复挑战')+'</div><button onclick="exam()">查看闯关地图</button> <button onclick="wrong()">复习错题</button></section>'+
 '<p class="rd-note">达标＝最近独立变式答对且家长讲题评分≥8。未作答或未评价显示 —，不计为零分。旧版记录保留但不混入新标准。白板作品数量：'+(typeof boardNotes!=='undefined'?boardNotes.length:0)+'（不计入掌握分）。</p>','report');
};
const worldNames=['数字山谷','数量森林','推理城堡','变化岛屿','速度航道','几何星塔'];
const worldIcons=[
 '<path d="M12 28h32M16 18h24M16 38h24M22 12v32M34 12v32"/>',
 '<path d="M28 48V20M28 33L14 25M28 27L42 17"/><path d="M8 24q0-12 12-12 0-8 8-8t8 8q12 0 12 12t-12 12h-4M24 36h-4Q8 36 8 24Z"/>',
 '<path d="M10 46V14h8v8h8v-8h8v8h8v-8h8v32ZM24 46V34q6-8 12 0v12M10 28h40"/>',
 '<path d="M5 43q9-5 18 0t18 0q5-3 10-1M11 36q8-15 17-21 10 6 17 21ZM28 15V6M23 10l5-4 5 4"/>',
 '<path d="M7 42h42M13 36l7-12 10 12h16l-7 9H8ZM29 7v23M29 9l12 16H29"/>',
 '<path d="m28 7 22 40H6ZM28 7v40M17 27h22"/><circle cx="28" cy="30" r="9"/>'
];
let game=window.MathChallenge.create(units,learningStorage);
const stageIcon=s=>'<svg viewBox="0 0 56 56" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+worldIcons[s]+'</svg>';
const lockIcon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>';
const trophy='<svg viewBox="0 0 140 140" aria-hidden="true"><path d="M70 9l9 14 16-4-2 17 15 8-13 10 3 16-17-2-10 14-10-14-17 2 3-16-13-10 15-8-2-17 16 4Z" fill="#f6d67c" opacity=".3"/><path d="M43 42H28v14c0 12 9 20 24 20m46-34h15v14c0 12-9 20-24 20" fill="none" stroke="#d6a949" stroke-width="7" stroke-linejoin="round"/><path d="M45 32h50v28c0 17-11 27-25 27S45 77 45 60Z" fill="#f2cb65" stroke="#ae8433" stroke-width="3"/><path d="M70 87v19m-20 6h40v13H50Z" fill="#d6a949" stroke="#ae8433" stroke-width="4" stroke-linecap="round"/><path d="m70 43 5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1Z" fill="#fff7db"/></svg>';
const gameStars=n=>'<span class="game-stars" role="img" aria-label="'+n+'颗星，满分3颗">'+[0,1,2].map(i=>'<span class="'+(i<n?'earned':'')+'" aria-hidden="true">★</span>').join('')+'</span>';
const memoryNotice=()=>game.saved?'':'<p class="game-save-warning" role="status">当前浏览器无法保存闯关进度，本次仍可继续。请不要关闭页面。</p>';
const gameRank=s=>s.complete?'奥数挑战大师':s.cleared>=12?'数学探索专家':s.cleared>=8?'思维探险家':s.cleared>=4?'解题小能手':'数学探索者';
const gameLevelProgress=(n,total)=>'<div class="game-track" role="progressbar" aria-label="闯关进度" aria-valuemin="0" aria-valuemax="'+total+'" aria-valuenow="'+n+'"><span style="width:'+100*n/total+'%"></span></div>';
function gameNode(l){
 const open=game.unlocked(l.id),pass=game.passed(l.id),run=game.state.runs[l.id],resume=run&&run.index<run.ids.length;
 const current=open&&!pass,record=game.state.best[l.id];
 const status=pass?'已通关':open?(resume?'进行中':'已解锁'):'待解锁';
 const action=!open?'完成前一关解锁':resume?'继续挑战':pass?'再次挑战':record?'重新挑战':'开始挑战';
 return '<li class="game-node '+(pass?'cleared':current?'current':'locked')+'"><span class="game-node-mark" aria-hidden="true">'+(pass?'✓':open?String(l.id+1).padStart(2,'0'):lockIcon)+'</span><div class="game-node-copy"><div class="game-node-meta"><span>第 '+(l.id+1)+' 关</span><span class="game-node-state">'+status+'</span></div><h3>'+escape(l.title)+'</h3><span class="game-node-detail">'+l.total+' 题 · '+(record?'最佳 '+record.correct+'/'+l.total:'答对 '+Math.ceil(l.total*.8)+' 题通关')+'</span><div class="game-node-bottom">'+gameStars(game.stars(l.id))+'<button type="button" class="'+(current?'game-cta':'game-secondary')+'" '+(!open?'disabled':'onclick="challengeStart('+l.id+')"')+'>'+action+'</button></div></div></li>';
}
window.exam=()=>{
 reloadSafeCaches();activate('exam');const s=game.stats(),next=game.levels.find(l=>!game.passed(l.id))||game.levels.at(-1);
 main.innerHTML='<div class="game-shell"><section class="game-hero"><div class="game-hero-main"><p class="game-kicker">奥数闯关</p><h1>开启数学探险之旅</h1><p>穿过六个数学世界，解锁每一关。独立思考，收集星星，成为奥数挑战大师。</p><div class="game-hero-actions"><button class="game-cta" onclick="challengeStart('+next.id+')">'+(s.complete?'再次挑战终极关卡':'挑战第 '+(next.id+1)+' 关')+' <span aria-hidden="true">→</span></button><span>'+escape(next.title)+'</span></div></div><div class="game-profile"><div class="game-profile-head"><div class="game-avatar">'+trophy+'</div><div><strong>Lv. '+s.rank+'</strong><span>'+gameRank(s)+'</span></div></div><div class="game-stats"><div><strong>'+s.cleared+'<small> / '+s.total+'</small></strong><span>通关数</span></div><div><strong>'+s.stars+'<small> / '+(s.total*3)+'</small></strong><span>收集星星</span></div><div><strong>'+s.xp+'</strong><span>经验值</span></div></div>'+gameLevelProgress(s.cleared,s.total)+'<p>每通关一关升一级，每颗最佳星星积100经验。</p></div></section>'+memoryNotice()+'<section class="game-map-intro"><div><h2>闯关地图</h2><p>按顺序挑战15个单元关卡，全部通关后解锁终极挑战。</p></div><div class="game-rule">'+gameStars(3)+'<span>全对 3 星 · 正确率至少 80% 通关（2 星）<br>至少 50% 得 1 星 · 无时间限制</span></div></section><div class="game-worlds">'+stages.map(([title],stage)=>{const ls=game.levels.filter(l=>l.stage===stage),n=ls.filter(l=>game.passed(l.id)).length;return '<section class="game-world world-'+stage+'"><div class="game-world-head"><span class="game-world-art">'+stageIcon(stage)+'</span><div><h2>'+worldNames[stage]+'</h2><p>'+escape(title)+'</p></div><span class="game-world-count">'+n+'/'+ls.length+'</span></div><ol class="game-path">'+ls.map(gameNode).join('')+'</ol></section>'}).join('')+'</div><section class="game-world game-final"><div class="game-world-head"><span class="game-world-art">'+trophy+'</span><div><h2>奥数巅峰</h2><p>六个世界各抽取两题，综合检验所学能力。</p></div></div><ol class="game-path">'+gameNode(game.levels.at(-1))+'</ol></section><p class="game-footnote">答错可以复习，重玩不会减少已获得的星星。课程和讲题达标记录独立保留。</p></div>';
};
window.challengeStart=id=>{if(!main.querySelector("#challenge-answer"))reloadSafeCaches();if(!game.start(id))return window.exam();gameQuestion(id)};
window.challengeNext=id=>{if(game.advance(id))gameQuestion(id)};
function gameQuestion(id){
 const l=game.levels[id],r=game.state.runs[id];if(!l||!r||!game.unlocked(id))return window.exam();
 if(r.index>=r.ids.length)return gameResult(id);
 const qid=r.ids[r.index],q=game.bank[qid],t=byId[qid],answered=r.answers.length>r.index,ok=answered&&game.correct(qid,r.answers[r.index]),n=game.score(r),completed=r.answers.length;
 activate('exam');
 main.innerHTML='<div class="game-shell game-play"><div class="game-play-top"><button class="game-secondary" onclick="exam()">← 闯关地图</button><span>第 '+(id+1)+' 关 · '+escape(l.title)+'</span></div><div class="game-play-status"><span>第 '+(r.index+1)+' / '+r.ids.length+' 题</span><strong>已答对 '+n+' 题</strong></div>'+gameLevelProgress(completed,r.ids.length)+'<div class="game-steps" aria-label="答题进度">'+r.ids.map((qid,i)=>'<span class="'+(i<r.answers.length?(game.correct(qid,r.answers[i])?'right':'wrong'):i===r.index?'active':'')+'" aria-label="第'+(i+1)+'题'+(i<r.answers.length?(game.correct(qid,r.answers[i])?'正确':'待复习'):i===r.index?'当前题':'未作答')+'">'+(i<r.answers.length?(game.correct(qid,r.answers[i])?'✓':'×'):i+1)+'</span>').join('')+'</div><section class="game-question-card"><p class="game-kicker">'+(id===game.levels.length-1?'综合推理':escape(t.l[0]))+'</p><h1 class="game-question" tabindex="-1">'+escape(q[0])+'</h1><p class="game-question-hint">可以在纸上画图或列式，想好后输入答案。</p><form id="challenge-form" class="game-answer"><label for="challenge-answer">你的答案</label><div><input id="challenge-answer" name="answer" type="number" step="any" required placeholder="输入数值" '+(answered?'value="'+r.answers[r.index]+'" disabled':'')+' aria-label="你的答案">'+(q[3]?'<span class="game-answer-unit">'+escape(q[3])+'</span>':'')+'<button class="game-cta" '+(answered?'disabled':'')+' type="submit">确认答案</button></div></form>'+(answered?'<div class="game-feedback '+(ok?'success':'retry')+'" role="status"><span class="game-feedback-icon" aria-hidden="true">'+(ok?'✓':'↻')+'</span><div><h2>'+ (ok?'答对了！':'这道题值得复习')+'</h2><p>参考答案：<strong>'+q[1]+escape(q[3])+'</strong></p><p>'+escape(q[2])+'</p></div></div><div class="game-question-actions"><button id="challenge-next" class="game-cta" onclick="challengeNext('+id+')">'+(r.index===r.ids.length-1?'查看闯关结果':'下一题')+' →</button></div>':'')+'</section>'+memoryNotice()+'<p class="game-footnote">无需争分夺秒。返回地图后可以继续刚才的关卡。</p></div>';
 const form=main.querySelector('#challenge-form');
 form.onsubmit=e=>{e.preventDefault();if(answered)return;const value=new FormData(form).get('answer');if(value===null||String(value).trim()==='')return;const submitted=game.submit(id,Number(value));if(submitted){gameQuestion(id);main.querySelector('#challenge-next')?.focus?.()}};
}
function gameResult(id){
 const l=game.levels[id],r=game.state.runs[id],n=game.score(r),stars=game.rate(n,l.total),pass=stars>=2,final=id===game.levels.length-1;
 activate('exam');
 main.innerHTML='<div class="game-shell game-play"><div class="game-play-top"><button class="game-secondary" onclick="exam()">← 闯关地图</button><span>第 '+(id+1)+' 关 · '+escape(l.title)+'</span></div><section class="game-result '+(pass?'won':'')+'"><div class="game-result-art">'+(pass?trophy:'<span aria-hidden="true">↻</span>')+'</div><div class="game-result-stars">'+gameStars(stars)+'</div><h1>'+ (pass?(final?'恭喜！完成奥数巅峰挑战':'闯关成功！'):'再挑战一次，你可以做到')+'</h1><p>'+ (pass?(final?'所有关卡均已通关。你可以继续练习，提升最佳星级。':'已解锁下一关。也可以重玩本关，争取更多星星。'):'答对 '+Math.ceil(l.total*.8)+' 题即可通关，先复习错题，再回来挑战。')+'</p><div class="game-result-stats"><div><strong>'+n+' / '+l.total+'</strong><span>答对题数</span></div><div><strong>'+Math.round(100*n/l.total)+'%</strong><span>本次正确率</span></div><div><strong>'+game.state.best[id].correct+' / '+l.total+'</strong><span>历史最佳</span></div></div><div class="game-result-actions">'+(pass&&!final?'<button class="game-cta" onclick="challengeStart('+(id+1)+')">下一关 →</button>':'<button class="game-cta" onclick="challengeStart('+id+')">再次挑战</button>')+(pass&&!final?'<button class="game-secondary" onclick="challengeStart('+id+')">再次挑战</button>':'')+'<button class="game-secondary" onclick="exam()">返回地图</button></div></section>'+memoryNotice()+'<section class="game-review"><h2>本关答题记录</h2>'+r.ids.map((qid,i)=>gameReviewCard(qid,r.answers[i],i)).join('')+'</section></div>';
}
function gameReviewCard(id,answer,index){
 const t=byId[id],q=game.bank[id],ok=game.correct(id,answer);
 return '<article class="game-review-card"><span class="game-review-mark '+(ok?'right':'wrong')+'" aria-label="'+(ok?'正确':'待复习')+'">'+(ok?'✓':'×')+'</span><div><h3>'+(Number.isInteger(index)?(index+1)+'. ':'')+escape(t.l[0])+'</h3><p>'+escape(q[0])+'</p><p class="game-review-answer">你的答案：'+answer+escape(q[3])+' · 参考答案：'+q[1]+escape(q[3])+'</p><details '+(!ok?'open':'')+'><summary>解题思路</summary><p>'+escape(q[2])+'</p></details><button type="button" class="game-secondary" onclick="currLesson(\''+id+'\')">回到对应课程</button></div></article>';
}
// Always update course caches, but preserve active answer forms, game runs and
// whiteboard drafts. Safe navigation will rehydrate game and gallery data.
window.MathRefreshLearningView=()=>{
 reloadRecords();pendingSafeCaches=true;
 const key=nav.querySelector('[aria-current="page"]')?.dataset.nav;
 const search=main.querySelector('#curr-search'),value=search?.value,focused=document.activeElement===search;
 const scroll=window.scrollY,menuOpen=menu.getAttribute?.("aria-expanded")==="true";
 if(search){catalog();const next=main.querySelector('#curr-search');next.value=value;next.oninput();if(focused)next.focus({preventScroll:true})}
 else if(key==='report')window.report();
 else if(key==='wrong')window.wrong();
 else if(key==='exam'&&!main.querySelector('.game-play'))window.exam();
 else return;
 if(menuOpen){menu.setAttribute("aria-expanded","true");nav.classList.add("open")}
 window.scrollTo(0,scroll);
};
window.OlympiadCurriculum={stages,units,topics,variants,state,get game(){return game}};
catalog();
})();
