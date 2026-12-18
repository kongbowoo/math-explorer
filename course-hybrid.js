/* Exact vector diagrams for mathematical structure; Three.js remains the spatial renderer. */
(()=>{
const B='#3268bc',G='#117967',Y='#e7a842',I='#23384e',P='#dce8ed',S='#8b9eaf';
const models={},appMap={};
function model(i,key,title,legend,steps){appMap[i]=key;models[key]={title,legend,steps}}
model(3,'sumdiff','把和与差画成线段',['相同部分','多出的部分'],[['画出两数','两数和80，较大数多16。','80 − 16 = 64'],['去掉多出的16','剩下两个相等的较小数。','64 ÷ 2 = 32'],['补回较大数的差','较大数是32加16。','32 + 16 = 48']]);
model(4,'dilution','加水，糖的质量不变',['糖的质量','水的质量'],[['原糖水','30千克糖水，含糖20%。','30 × 20% = 6'],['加水降低浓度','糖仍是6千克，占新总量的15%。','6 ÷ 15% = 40'],['比较总量','新总量40千克，原来30千克。','40 − 30 = 10 千克']]);
model(5,'concentrate','加糖，水的质量不变',['糖的质量','水的质量'],[['原糖水','20千克糖水，含糖10%，水18千克。','20 × 90% = 18'],['提高浓度','水仍是18千克，占新总量75%。','18 ÷ 75% = 24'],['比较总量','总量增加4千克，增加的是纯糖。','24 − 20 = 4 千克']]);
model(7,'diffratio','先求一份的大小',['较小数','较大数多出的份数'],[['画出5份和2份','两个数的比为5∶2。','5 − 2 = 3'],['找出相差的3份','3份对应实际差21。','21 ÷ 3 = 7'],['计算较大数','较大数占5份。','7 × 5 = 35']]);
model(10,'surplus','由盈亏找出人数',['每人5本所需','现有总量','余4本或缺8本'],[['两种分法','每人5本余4，每人7本缺8。','4 + 8 = 12'],['每人增加2本','这12本差量由每人多分2本产生。','7 − 5 = 2'],['计算人数','差量除以每人的分配差。','12 ÷ 2 = 6 人']]);
model(11,'grass','原有草量与每日生长',['原有草','新长草'],[['比较两种消耗', '每头牛一天吃1份。10头牛6天吃60份，8头牛9天吃72份。','72 − 60 = 12'],['求每日生长量','多出的3天长了12份，原有60−4×6=36份。','12 ÷ 3 = 4'],['计算净消耗','7头牛每天净吃3份。','36 ÷ (7 − 4) = 12 天']]);
model(12,'ageapp','年龄差始终不变',['孩子年龄','爸爸多出的年龄'],[['当前年龄','爸爸36岁，孩子8岁，相差28岁。','36 − 8 = 28'],['爸爸是孩子3倍时','28岁相当于孩子年龄的2倍。','28 ÷ 2 = 14'],['计算经过时间','孩子从8岁长到14岁。','14 − 8 = 6 年']]);
model(13,'weekday','星期以七天为周期',['起点 · 星期一','余下两天'],[['完整周期','每7天回到原星期。','7 天 = 1 周'],['取余数','100天包含14个完整星期和2天。','100 = 14 × 7 + 2'],['从星期一起数','只向后移动2天，到星期三。','1 + 2 = 3']]);
model(14,'unitprice','先找到一本书的价格',['已知数量','目标数量'],[['四本书32元','同样的书每本价格相同。','32 ÷ 4'],['求单位价格','每本8元。','32 ÷ 4 = 8'],['求7本总价','7本各8元。','8 × 7 = 56 元']]);
model(15,'regroup','排列改变，总人数不变',['每行第一个人','同行其余的人'],[['原来8行','每行12人，共96人。','12 × 8 = 96'],['重新分组','每行改为16人，总数还是96。','96 ÷ 16'],['新排列','现在共6行。','96 ÷ 16 = 6 行']]);
model(16,'summultiple','总量分成1份和4份',['鸡','鸭'],[['画出倍数','鸡1份，鸭4份，总量60。','1 + 4 = 5'],['计算每份','总量平均分成5份。','60 ÷ 5 = 12'],['求鸡的数量','鸡占1份，即12只。','12 × 1 = 12 只']]);
model(17,'diffmultiple','差对应三份',['短绳','长绳多出的份数'],[['画出两条绳','长绳4份，短绳1份。','4 − 1 = 3'],['定位差量','相差27米对应3份。','27 ÷ 3 = 9'],['求短绳','短绳恰好1份。','9 米']]);
model(18,'scaleup','时间成倍，产量成倍',['3小时产量','其余时段'],[['3小时45件','效率保持不变。','45 ÷ 3 = 15'],['12小时是4倍','把12小时分为四段。','12 ÷ 3 = 4'],['求总产量','四个45件相加。','45 × 4 = 180 件']]);
model(19,'boat','顺流与逆流速度的平均',['静水船速或逆水船速','顺水增加的速度'],[['比较顺逆流','顺水24，逆水16。','24 − 16 = 8'],['去掉水速影响','顺逆速度的差是水速的2倍。','8 ÷ 2 = 4'],['得到静水船速','逆水16加水速4，或顺水24减水速4。','(24 + 16) ÷ 2 = 20 千米/小时']]);
model(21,'clock','分针追赶时针',['时针','分针'],[['3点整','时针在3，分针在12，夹角90度。','90°'],['两针同时转动','分针每分6度，时针每分0.5度。','6 − 0.5 = 5.5'],['第一次重合','分针每分追近5.5度。','90 ÷ 5.5 ≈ 16.36 分钟']]);
model(22,'proportion','每份人数保持相同',['男生','女生'],[['男生4份，女生5份','男生24人。','24 ÷ 4'],['确定每份人数','每份6人。','24 ÷ 4 = 6'],['计算女生人数','5份各6人。','5 × 6 = 30 人']]);
model(23,'profit','利润率以成本为基准',['成本','利润'],[['售价包含成本与利润','成本80元，售价100元。','100 − 80'],['求利润','利润是20元。','100 − 80 = 20'],['比较成本','利润除以成本，再化为百分数。','20 ÷ 80 × 100% = 25%']]);
model(24,'interest','一年单利如何计算',['本金','利息'],[['本金2000元','年利率2%。','2000 元'],['计算2%的本金','每100元一年产生2元利息。','2000 × 2%'],['得到利息','一年利息为40元。','2000 × 2% = 40 元']]);
model(26,'magic','三阶幻方的行和',['同一行','其他数字'],[['九个数字','1至9各使用一次。','1 + 2 + … + 9 = 45'],['排成三行','每行总和相等。','45 ÷ 3'],['验证行列等和','图中的每行、列、对角线都为15。','45 ÷ 3 = 15']]);
model(27,'pigeonhole','最不利情形下的保证',['前12人各占一个月','第13个人'],[['12个月','把出生月份看成12个抽屉。','12 个抽屉'],['12人可能各不相同','每个月恰有1人，不能保证相同。','12 人'],['第13个人','无论出生在哪个月，都已有1人。','12 + 1 = 13 人']]);
model(28,'trianglecount','每个顶点被两条边使用',['顶点','三条边'],[['三角形三个顶点','分别填1、2、3。','1 + 2 + 3 = 6'],['计算三条边','边和分别为3、4、5。','3 + 4 + 5'],['用重复计数验证','每个顶点参与两次。','(1 + 2 + 3) × 2 = 12']]);
model(29,'lcm','比较两个闪灯周期',['6秒周期','8秒周期'],[['第一盏灯','每6秒亮一次。','6, 12, 18, 24'],['第二盏灯','每8秒亮一次。','8, 16, 24'],['找第一个共同时间','24秒是两周期的最小公倍数。','24 秒']]);
model(30,'minimum','人数除以容量要向上取整',['满载车辆','最后一辆车'],[['每辆容纳40人','共180人。','180 ÷ 40'],['装满4辆','已坐160人，还有20人。','180 − 160 = 20'],['剩下20人也要坐车','必须再加一辆。','4 + 1 = 5 辆']]);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const tx=(x,y,s,opt='')=>'<text x="'+x+'" y="'+y+'" '+opt+'>'+esc(s)+'</text>';
const line=(x1,y1,x2,y2,c=S,extra='')=>'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+c+'" stroke-width="2" stroke-linecap="round" '+extra+'/>';
const rect=(x,y,w,h,c,r=8)=>'<rect x="'+x+'" y="'+y+'" width="'+Math.max(0,w)+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>';
const circle=(x,y,r,c,stroke='none')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="'+stroke+'" stroke-width="2"/>';
const label=(x,y,s)=>tx(x,y,s,'text-anchor="middle" class="svg-label"');
const val=(x,y,s)=>tx(x,y,s,'text-anchor="middle" class="svg-value"');
const brace=(x1,x2,y,s)=>line(x1,y,x2,y)+line(x1,y-5,x1,y+5)+line(x2,y-5,x2,y+5)+label((x1+x2)/2,y+24,s);
function segments(x,y,n,w,color,content){return Array.from({length:n},(_,i)=>rect(x+i*w+2,y,w-4,42,typeof color==='function'?color(i):color,5)+(content?tx(x+(i+.5)*w,y+27,content(i),'text-anchor="middle" fill="white" class="svg-cell"'):'')).join('')}
function bars(small,big,p,labels,final,smallCount=1,bigCount=1){
 const x=170,w=500/Math.max(big,small),h=46,y=63;let a=label(104,y+29,labels[0])+label(104,y+127,labels[1]);
 a+=segments(x,y,smallCount,small*w/smallCount,G)+segments(x,y+98,bigCount,big*w/bigCount,i=>i<smallCount?G:B);
 if(smallCount===1&&bigCount===1){a=label(104,y+29,labels[0])+label(104,y+127,labels[1])+rect(x,y,small*w,h,G)+rect(x,y+98,small*w,h,G)+rect(x+small*w,y+98,(big-small)*w,h,B)}
 a+=brace(x+small*w,x+big*w,y+154,labels[2]);if(p>=.8)a+=val(420,28,final[0]);if(p>=1.8)a+=val(420,272,final[1]);return a
}
function units(n,p,first,second,caption1,caption2){let a='';const w=Math.min(78,590/n),x=(800-n*w)/2;for(let i=0;i<n;i++){let c=i<first?B:(p>1.15?G:P);a+=rect(x+w*i+3,91,w-6,72,c,9)+tx(x+w*(i+.5),133,p>.7?second:'?','text-anchor="middle" fill="'+(c===P?I:'#fff')+'" class="svg-value"')}return a+label(400,64,caption1)+(p>=1.95?val(400,224,caption2):'')}
function vessel(x,y,total,sugar,max,caption){let h=180*total/max,sh=180*sugar/max;return '<path d="M'+x+','+y+' v180 q0,8 8,8 h144 q8,0 8,-8 v-180" fill="none" stroke="'+S+'" stroke-width="3"/>'+rect(x+4,y+180-h,152,h-sh,G,0)+rect(x+4,y+180-sh,152,sh,Y,0)+label(x+80,y+212,caption)}
function graph(p,key){const k=Math.max(0,Math.min(2,p)),step=k<.55?0:k<1.55?1:2;let a='';
 switch(key){
 case 'sumdiff':return bars(32,48,k,['较小数','较大数','相差16'],['去掉差：64','较大数 = 48']);
 case 'diffratio':return bars(2,5,k,['较小数','较大数','3份 = 21'],['每份 = 7','较大数 = 35'],2,5);
 case 'diffmultiple':return bars(1,4,k,['短绳','长绳','3份 = 27米'],['每份 = 9米','短绳 = 9米'],1,4);
 case 'ageapp':return bars(k<.55?8:14,k<.55?36:42,k,['孩子','爸爸','年龄差 = 28岁'],['将来的年龄比例 1∶3','经过6年']);
 case 'profit':return bars(80,100,k,['成本','售价','利润 = 20元'],['利润相对成本','利润率 = 25%']);
 case 'dilution':case 'concentrate':{const d=key==='dilution',old=d?30:20,end=d?40:24,sugar=d?6:2,total=old+(end-old)*Math.min(1,k),sugar2=d?sugar:sugar+total-old;return vessel(180,28,old,sugar,end,'原来 '+old+' 千克')+vessel(460,28,total,sugar2,end,'现在 '+Math.round(total*10)/10+' 千克')+label(400,130,'→')+val(400,273,k<.7?(d?'糖 = 6 千克':'水 = 18 千克'):(d?'糖 6 千克不变':'水 18 千克不变'))}
 case 'summultiple':return units(5,k,1,'12','鸡 1 份　｜　鸭 4 份','每份12只，鸡12只');
 case 'proportion':return units(9,k,4,'6','男生4份　｜　女生5份','女生 6 × 5 = 30 人');
 case 'unitprice':return units(7,k,4,'8','4本32元　｜　求7本','7本共56元');
 case 'scaleup':return units(4,k,1,'45','每段3小时','12小时共180件');
 case 'minimum':{for(let i=0;i<5;i++){let x=105+i*120,c=i<4?B:step===2?G:P;a+=rect(x,85,108,83,c,12)+tx(x+54,112,'第'+(i+1)+'辆','text-anchor="middle" fill="'+(c===P?I:'#fff')+'" class="svg-cell"')+tx(x+54,149,i<4?'40人':step===2?'20人':'?','text-anchor="middle" fill="'+(c===P?I:'#fff')+'" class="svg-value"')}return a+val(400,45,'180人 · 每辆最多40人')+label(400,225,step===2?'最后20人也需一辆车，共5辆':'4辆最多容纳160人')}
 case 'regroup':{let cols=step===0?12:16,rows=96/cols;const d=17,x=(800-cols*d)/2,y=55;for(let i=0;i<96;i++)a+=circle(x+(i%cols+.5)*d,y+Math.floor(i/cols)*d,5,i%cols===0?B:G);return a+val(400,32,cols+' 人 × '+rows+' 行')+label(400,230,'总人数始终为96人')}
 case 'surplus':return label(400,28,'同一批书，虚线对齐现有总量')+rect(106,76,420,40,B,2)+rect(526,76,56,40,Y,2)+label(316,65,'每人5本')+label(554,65,'余4本')+rect(106,160,476,40,G,2)+rect(582,160,112,40,Y,2)+line(582,70,582,208,I,'stroke-dasharray="4 4"')+label(316,150,'每人7本')+label(638,150,'缺8本')+(step?brace(526,694,218,'多需 4 + 8 = 12 本'):'')+(step===2?val(350,285,'每人多分2本，12 ÷ 2 = 6人'):'');
 case 'grass':{const scale=7;return label(90,92,'6天')+label(90,180,'9天')+rect(140,64,36*scale,45,B)+rect(140+36*scale,64,24*scale,45,G)+rect(140,152,36*scale,45,B)+rect(140+36*scale,152,36*scale,45,G)+label(350,55,'60份')+label(392,143,'72份')+brace(140+60*scale,140+72*scale,214,'12份')+(k>1.5?val(400,273,'原有36份，每天净消耗3份，可吃12天'):'')}
 case 'weekday':{let names=['一','二','三','四','五','六','日'];a=names.map((s,i)=>{let x=120+i*80,c=i===0?B:(i<=2&&step===2?G:P);return circle(x,132,29,c)+tx(x,140,'周'+s,'text-anchor="middle" fill="'+(c===P?I:'#fff')+'" class="svg-cell"')}).join('');return a+val(400,60,step===0?'七天后仍是星期一':step===1?'14个完整周期 + 2天':'星期一 → 星期三')+label(400,214,'100天 = 98天 + 2天')}
 case 'boat':return label(100,91,'顺水')+rect(165,60,400,45,B)+rect(565,60,80,45,G)+label(100,177,'逆水')+rect(165,146,320,45,B)+brace(485,645,215,'差8千米/小时')+label(405,49,'24 千米/小时')+label(325,135,'16 千米/小时')+(k>1.5?val(400,280,'静水船速20千米/小时，水速4千米/小时'):'');
 case 'clock':{const cx=400,cy=145,r=112,m=k<=1?k*8:8+(k-1)*8.363636,angle=(deg,len)=>[cx+Math.sin(deg*Math.PI/180)*len,cy-Math.cos(deg*Math.PI/180)*len];a=circle(cx,cy,r,'#fff',P);for(let i=0;i<12;i++){let [x,y]=angle(i*30,90);a+=label(x,y+5,i===0?12:i)}for(let [deg,len,c,w] of [[90+.5*m,65,B,9],[6*m,91,G,5]]){let [x,y]=angle(deg,len);a+=line(cx,cy,x,y,c,'style="stroke-width:'+w+'"')}return a+circle(cx,cy,7,I)+val(210,140,m.toFixed(2)+' 分钟')+label(600,140,'角差 '+Math.max(0,90-5.5*m).toFixed(1)+'°')}
 case 'interest':return rect(120,90,560,60,B)+label(400,79,'本金 2000 元')+(k>.5?rect(120,173,11.2,36,G)+line(131,189,180,189,G)+tx(190,195,'2% = 40元','class="svg-value"'):'')+label(400,250,'2% 是本金的百分比，非本金之外的另一基准');
 case 'magic':{let nums=step===0?[1,2,3,4,5,6,7,8,9]:[8,1,6,3,5,7,4,9,2],x=294,y=25;for(let i=0;i<9;i++){let c=step===0?P:step===1&&i<3?B:step===2?(i<3?B:G):P;a+=rect(x+i%3*66,y+Math.floor(i/3)*66,61,61,c,7)+tx(x+i%3*66+30,y+Math.floor(i/3)*66+39,nums[i],'text-anchor="middle" class="svg-value" fill="'+(c===P?I:'#fff')+'"')}return a+val(180,130,'总和45')+(step>0?[0,1,2].map(i=>label(540,y+i*66+38,'= 15')).join('')+label(390,250,'各行、各列、两条对角线均为15'):'')}
 case 'pigeonhole':{for(let i=0;i<12;i++){let x=140+(i%6)*90,y=40+Math.floor(i/6)*105;a+=rect(x,y,80,85,'#fff')+label(x+40,y+19,(i+1)+'月');if(step>0)a+=circle(x+40,y+46,11,B);if(step===2&&i===0)a+=circle(x+58,y+55,11,Y)}return a+val(400,276,step===0?'12个月份':step===1?'12人可以各不相同':'第13人必与某人同月出生')}
 case 'trianglecount':{let points=[[400,35],[265,232],[535,232]];for(let i=0;i<3;i++){let j=(i+1)%3;a+=line(...points[i],...points[j],B,'style="stroke-width:5"');if(step>0){let x=(points[i][0]+points[j][0])/2+(i===0?-30:i===2?30:0),y=(points[i][1]+points[j][1])/2+(i===1?29:0);a+=val(x,y,[3,5,4][i])}}points.forEach(([x,y],i)=>{a+=circle(x,y,22,G)+tx(x,y+7,i+1,'text-anchor="middle" fill="#fff" class="svg-value"')});return a+(step===2?val(130,145,'每个顶点×2'):'')}
 case 'lcm':{const x=160,w=21;for(let y of [93,185])a+=line(x,y,x+24*w,y,P);for(let t=0;t<=24;t+=2)a+=label(x+t*w,235,t);for(let t=0;t<=24;t+=6)a+=circle(x+t*w,93,9,B);if(step>0)for(let t=0;t<=24;t+=8)a+=circle(x+t*w,185,9,G);if(step===2)a+=line(x+24*w,60,x+24*w,206,Y,'stroke-dasharray="5 5"')+val(x+24*w,36,'24秒');return a+label(88,98,'6秒')+label(88,190,'8秒')}
 // Precise vector alternatives for existing mathematical models.
 case 'lines':{const x0=160,x1=640,y0=25,y1=260,cx=400,cy=143;const slopes=[-.38,-.19,0,.20,.43],offsets=[1,8,-12,20,-8],n=step===0?1:step===1?3:5;a='<rect x="'+x0+'" y="'+y0+'" width="'+(x1-x0)+'" height="'+(y1-y0)+'" fill="#edf5fa" stroke="'+B+'" stroke-width="2"/>';for(let i=0;i<n;i++){let yL=cy+slopes[i]*(x0-cx)+offsets[i],yR=cy+slopes[i]*(x1-cx)+offsets[i];a+=line(x0,yL,x1,yR,i===n-1?G:B,'style="stroke-width:3"')}return a+val(99,132,step===0?'2块':step===1?'7块':'16块')+label(400,285,'新增直线与之前每条直线相交，并避免三线共点')}
 case 'decimal':{for(let i=0;i<100;i++){let x=285+i%10*23,y=24+Math.floor(i/10)*23;a+=rect(x,y,20,20,i===0?B:step>0?G:P,2)}return a+val(150,140,'原数 1份')+label(655,132,step>0?'增加99份':'新数100份')+(step===2?val(400,280,'53.46 ÷ 99 = 0.54'):'')}
 case 'classify':{for(let i=0;i<6;i++){for(let j=i+1;j<6;j++)if(step===2||(step===1&&i===0)){let x=125+i*110,xx=125+j*110;a+='<path d="M'+x+',210 Q'+(x+xx)/2+','+(210-(j-i)*60)+' '+xx+',210" fill="none" stroke="'+(i===0?B:G)+'" stroke-width="2.5"/>'}a+=circle(125+i*110,210,6,B)+label(125+i*110,246,'ABCDEF'[i])}return line(125,210,675,210,P)+a+val(400,31,step===2?'5 + 4 + 3 + 2 + 1 = 15':step===1?'从 A 出发的5条线段':'弧线只表示端点配对，线段在直线上')}
 case 'triangle':{if(step<2)return line(180,134,620,134,B,'style="stroke-width:7"')+circle(400,134,7,Y)+brace(180,400,170,'6厘米')+brace(400,620,170,'6厘米')+brace(180,620,224,'底边 12厘米')+val(400,60,'6 + 6 = 12，不能围成三角形');let h=Math.sqrt(81-9)*23;return '<polygon points="331,244 469,244 400,'+(244-h)+'" fill="#dcf1ec" stroke="'+G+'" stroke-width="3"/>'+line(331,244,469,244,B)+label(400,273,'6厘米')+label(321,140,'9厘米')+label(479,140,'9厘米')+val(400,32,'两腰相等且满足三角形条件')}
 case 'trapezoid':{let shift=step===0?0:Math.max(0,1-k)*60;let first='<polygon points="230,250 406,250 362,30 274,30" fill="'+B+'" fill-opacity=".85"/>';const second='<polygon transform="translate('+shift+',0)" points="406,250 494,250 538,30 362,30" fill="'+G+'" fill-opacity=".85"/>';return first+(step>0?second:'')+line(274,30,274,250,I,'stroke-dasharray="4 5"')+label(318,25,'4 米')+label(318,272,'8 米')+label(193,145,step===2?'高10米':'高 ？')+(step>0?val(550,272,'合并底 = 12 米'):'')}
 case 'ratio':return units(8,k,3,'6','3份 + 5份 = 8份','较少组 18本');
 case 'coal':{const big=16-8*Math.min(1,k),small=10-8*Math.min(1,k),x=155,w=30;return label(95,95,'第一堆')+label(95,190,'第二堆')+rect(x,66,16*w,45,P)+rect(x,161,10*w,45,P)+rect(x,66,big*w,45,B)+rect(x,161,small*w,45,G)+brace(x+small*w,x+big*w,224,'差6吨')+val(400,35,k===0?'原来16吨与10吨':k<1?'两堆烧掉同样多':'每堆各烧8吨')+(k>=1.5?val(400,285,'共烧16吨'):'')}
 case 'square':{for(let i=0;i<64;i++){let x=295+i%8*30,y=35+Math.floor(i/8)*30,edge=i%8===0||i%8===7||i<8||i>=56;a+=circle(x,y,9,step===0?G:edge?B:G)}return a+val(150,130,'8 × 8')+(step>0?val(655,130,step===2?'28人':'外围蓝色'):'')}
 case 'simplify':return rect(275,25,250,250,P,0)+rect(275,25,247.5,247.5,B,0)+(step>0?rect(522.5,25,2.5,250,Y,0)+rect(275,272.5,247.5,2.5,Y,0):'')+tx(400,150,'99²','text-anchor="middle" fill="#fff" class="svg-value"')+label(150,135,step>0?'补一行、一列':'边长99')+label(650,135,step===2?'100² = 10000':'199格');
 // Flat mathematical diagrams: proportional lengths, discrete objects, and explicit quantities.
 case 'meeting':case 'chase':case 'cases':case 'dog':{
  const chase=key==='chase',cases=key==='cases',dog=key==='dog',total=chase?24:cases?400:dog?2000:180,va=chase?42:cases?38:dog?60:40,vb=chase?30:cases?42:dog?40:50;
  const time=cases?(k<=1?k*4:4+2*(k-1)):dog?k*10:k;
  const aa=va*time,bb=chase?total+vb*time:total-vb*time;
  const extent=chase?90:total,scale=560/extent,x=120,ax=x+aa*scale,bx=x+bb*scale;
  const dist=Math.abs(bb-aa),fmt=n=>String(Math.round(n*10)/10),unit=dog?'米':'千米',tm=dog?'分钟':'小时';
  const arrow=(x1,x2,y,c)=>line(x1,y,x2,y,c,'style="stroke-width:3"')+'<path d="M'+(x2-8*Math.sign(x2-x1))+','+(y-5)+' L'+x2+','+y+' L'+(x2-8*Math.sign(x2-x1))+','+(y+5)+'" fill="none" stroke="'+c+'" stroke-width="3"/>';
  a=line(x,146,x+560,146,P,'style="stroke-width:7"')+line(x,126,x,166,S)+line(x+560,126,x+560,166,S);
  a+=circle(ax,112,15,B)+circle(bx,181,15,G)+line(ax,127,ax,146,B)+line(bx,146,bx,166,G);
  a+=label(ax,83,(dog?'甲':'甲车')+' '+va)+label(bx,217,(dog?'乙':'乙车')+' '+vb);
  a+=arrow(ax,Math.min(746,ax+40),112,B)+arrow(bx,Math.max(46,Math.min(746,bx+(chase?40:-40))),181,G);
  if(dist>1e-6)a+=brace(Math.min(ax,bx),Math.max(ax,bx),246,'相距 '+fmt(dist)+' '+unit);else a+=val((ax+bx)/2,277,chase?'追上':'相遇');
  if(dog){let at=0,dir=1,t=0;for(let i=0;i<80&&t<time;i++){let dt=Math.abs((dir===1?total-vb*t:va*t)-at)/(dir===1?120+vb:120+va);let d=Math.min(dt,time-t);at+=dir*120*d;t+=d;dir*=-1;if(dt<1e-6)break}a+=circle(x+at*scale,146,8,Y)+label(400,35,'狗累计跑 '+fmt(time*120)+' 米');}
  else a+=val(400,35,cases&&k===2?'第二次相距 80 千米 · 答案 6 小时':cases&&k===1?'第一次相距 80 千米 · 4 小时':'经过 '+fmt(time)+' '+tm);
  return a;
 }
 case 'train':{
  const x=350,y=120,w=220,L=110,head=x+(k<=1?220*k:220+110*(k-1)),left=head-L;
  a=rect(x,y-7,w,14,G,2)+line(90,y+35,720,y+35,S)+rect(left,y-45,L,42,B,6)+tx(left+L/2,y-18,'列车','text-anchor="middle" fill="#fff" class="svg-cell"')+circle(left+18,y+2,6,I)+circle(head-18,y+2,6,I);
  a+=line(x,y-12,x,y+54,S,'stroke-dasharray="4 4"')+line(x+w,y-12,x+w,y+54,S,'stroke-dasharray="4 4"')+brace(x,x+w,198,'桥长 400 米')+brace(left,head,34,'车长 200 米');
  return a+val(400,265,'车头已走 '+Math.round((head-x)*200/L)+' 米'+(k===2?' · 完全过桥':''));
 }
 case 'chicken':case 'adjust':{
  const n=key==='chicken'?15:10,r=key==='chicken'?6:4,rabbits=Math.round(Math.max(0,k-1)*r);
  for(let i=0;i<n;i++){const xx=155+i%5*122,yy=61+Math.floor(i/5)*70,rb=i<rabbits,c=rb?G:B; a+=rect(xx,yy,96,60,rb?'#e4f4ed':'#ecf3fc',8)+tx(xx+48,yy+20,rb?'兔':'鸡','text-anchor="middle" fill="'+c+'" class="svg-cell"');for(let j=0;j<(rb?4:2);j++)a+=line(xx+48+(j-(rb?1.5:.5))*13,yy+30,xx+48+(j-(rb?1.5:.5))*13,yy+48,c,'style="stroke-width:5"')}
  return a+val(400,32,'鸡 '+(n-rabbits)+' 只　兔 '+rabbits+' 只')+val(400,285,'当前 '+(n*2+2*rabbits)+' 条腿'+(step===1?'　目标 '+(n*2+2*r)+' 条腿':''));
 }
 case 'plant':{
  const x=82,w=53;for(let i=0;i<=12;i++){let xx=x+i*w;a+=line(xx,113,xx,154,S)+label(xx,180,i*5);if(step>0&&(i<12||step===2))a+=circle(xx,104,9,i===12?Y:B)}
  return line(x,139,x+12*w,139,G,'style="stroke-width:3"')+a+brace(x,x+w,204,'5米')+brace(x,x+12*w,253,'全长60米')+val(400,39,step===0?'12个间隔':step===1?'每个间隔左端种树：12棵':'最后一个端点补1棵：13棵');
 }
 case 'balance':{
  const row=(n,y,c,span=1)=>Array.from({length:n},(_,i)=>rect(120+i*56*span,y,56*span-6,53,c,6)+tx(120+i*56*span+(56*span-6)/2,y+32,span===2?'木箱':'纸箱','text-anchor="middle" fill="#fff" class="svg-cell"')).join('');
  if(step===0){a=row(2,77,B,2);for(let i=0;i<6;i++)a+=rect(344+i*56,77,50,53,G,6)+tx(369+i*56,109,'纸箱','text-anchor="middle" fill="#fff" class="svg-cell"')}
  else a=row(10,77,G);
  return a+val(400,40,step===0?'2木箱 + 6纸箱 = 300双鞋':'10个纸箱 = 300双鞋')+brace(120,674,153,'总量保持不变')+label(400,222,step===0?'每个木箱 = 2个纸箱':step===1?'2 × 2 + 6 = 10':'每个纸箱装 30 双鞋');
 }
 case 'work':{
  for(let i=0;i<12;i++){let xx=100+i%6*100,yy=75+Math.floor(i/6)*75,filled=step===0?false:step===1?i<3:true,c=filled?(i%3<2?B:G):P;a+=rect(xx,yy,88,64,c,6)+tx(xx+44,yy+39,filled?(i%3<2?'甲':'乙'):'1','text-anchor="middle" fill="'+(filled?'#fff':I)+'" class="svg-value"')}
  return a+val(400,37,step===0?'工程总量 12 格':step===1?'一天合做 3 格':'每3格为一天，共4天')+label(400,255,'甲：2格/天　　乙：1格/天');
 }
 case 'concrete':{
  const xx=135,w=5.3;return rect(xx,78,w*100,48,P)+rect(xx,78,w*60,48,step>0?B:P)+rect(xx+w*60,78,w*40,48,step>0?G:P)+tx(xx+w*30,108,step>0?'大班60人':'假设共100人','text-anchor="middle" class="svg-cell" fill="'+(step>0?'#fff':I)+'"')+(step>0?tx(xx+w*80,108,'小班40人','text-anchor="middle" class="svg-cell" fill="#fff"'):'')+brace(xx,xx+w*100,151,'苹果总量 600 个')+val(400,35,step===0?'100人 × 6个':step===1?'600 ÷ 10 = 60人':'600 ÷ 40 = 15个')+label(400,246,step===2?'小班每人15个':'苹果总量不变');
 }
 case 'trial':{
  const x=105,w=570/374;let xx=x;a=rect(x,110,570,48,P,3);if(step>0){for(let i=0;i<12;i++){let len=i<7?36:24;a+=rect(xx,110,len*w-1,48,i<7?B:G,2);if(i===0||i===7)a+=label(xx+len*w/2,100,len+'厘米');xx+=len*w}a+=line(xx,95,xx,176,Y,'style="stroke-width:3"')+label(680,201,'余2厘米')}
  return a+brace(x,x+570,227,'总长374厘米')+val(400,48,step===0?'36和24都是12的倍数':step===1?'7段36厘米 + 5段24厘米':'374 − 372 = 2厘米');
 }
 case 'average':{
  let vals=[50,55,51,52];for(let i=0;i<4;i++){let xx=190+i*112,v=vals[i]+(52-vals[i])*Math.max(0,k-1);a+=rect(xx,163,72,62,B,4)+line(xx,201,xx+72,193,'#fff')+line(xx,207,xx+72,199,'#fff')+rect(xx,163-(v-50)*18,72,(v-50)*18,G,4)+val(xx+36,151-(v-50)*18,Math.round(v))+label(xx+36,250,'第'+(i+1)+'天')}
  a+=(step===2?line(160,127,650,127,S,'stroke-dasharray="5 5"')+label(675,132,'52'):'')+label(106,200,'基准50件');return a+val(400,30,step===0?'四天总量208件':step===1?'超出50的量共8':'移多补少，每天52件');
 }
 case 'knockout':{
  const n=step===0?8:step===1?4:1;for(let i=0;i<8;i++){const xx=135+i*76;a+=circle(xx,126,24,i<n?B:P)+tx(xx,133,i+1,'text-anchor="middle" fill="'+(i<n?'#fff':I)+'" class="svg-value"');if(i>=n)a+=line(xx-13,113,xx+13,139,Y)+line(xx-13,139,xx+13,113,Y)}
  return a+val(400,45,step===0?'先用8人比赛找规律':step===1?'每场淘汰1人':'最终留下1名冠军')+val(400,234,step===2?'200人淘汰199人 = 199场':step===1?'首轮4场淘汰4人，剩4人':'');
 }
 case 'bottle':{
  const row=(n,y,total)=>{let q=rect(126,y,150,48,B,6)+tx(201,y+31,'空瓶','text-anchor="middle" fill="#fff" class="svg-value"');for(let i=0;i<n;i++)q+=rect(282+i*60,y,54,48,G,6)+tx(309+i*60,y+31,'水','text-anchor="middle" fill="#fff" class="svg-cell"');return q+label(640,y+29,total+'克')};
  a=row(3,57,440)+row(5,142,600);if(step>0)a+=brace(462,582,206,'多2杯 = 160克');return a+val(400,30,step===0?'同一个空瓶，水量不同':step===1?'每杯水 = 80克':'空瓶 = 200克')+(step===2?label(400,270,'440 − 3 × 80 = 200'):'');
 }
 case 'assume':{
  const wrong=step===2?3:0;for(let i=0;i<20;i++){let x=180+i%10*46,y=74+Math.floor(i/10)*66,marked=step>0&&i>=17,c=marked?Y:B;a+=rect(x,y,40,55,c,5)+tx(x+20,y+33,marked?(step===2?'−4':'？'):'+4','text-anchor="middle" fill="'+(c===Y?I:'#fff')+'" class="svg-cell"')}
  return a+val(400,35,step===0?'假设20题全对：80分':step===1?'实际56分，比假设少24分':'核对得分：56分')+label(400,244,step===0?'每题答对加4分':step===1?'每改错1题少8分，24 ÷ 8 = 3题':'17道正确，3道错误');
 }
 case 'ages':{const x=130,w=23,inc=9*Math.max(0,k-1);let aa=8+inc,bb=14+inc;return label(85,91,'甲')+label(85,181,'乙')+rect(x,60,8*w,53,B)+rect(x+8*w,60,inc*w,53,Y)+rect(x,150,14*w,53,G)+rect(x+14*w,150,inc*w,53,Y)+label(x+aa*w/2,51,Math.round(aa)+'岁')+label(x+bb*w/2,141,Math.round(bb)+'岁')+brace(x+aa*w,x+bb*w,222,'始终相差6岁')+val(400,285,step===0?'当前年龄和22岁':step===1?'两人还需共增加18岁':'9年后：17岁和23岁');}
 case 'letters':{
  const captions=['x+2','x−2','x÷2','2x'],original=[12,8,5,20],x=245,w=19;
  for(let i=0;i<4;i++){let v=step===2?10:original[i],y=48+i*55;a+=label(130,y+21,'第'+(i+1)+'人')+rect(x,y,v*w,38,step===2?G:B,5)+tx(x+v*w+12,y+25,step===2?'10本':captions[i],'class="svg-value"')}
  return a+val(400,32,step===0?'原来四人的书数':step===1?'合并：4.5x = 45':'变化后相同：x = 10');
 }
 case 'borrow':{
  const n=step===0?10:step===1?2:3;for(let i=0;i<n;i++){let xx=step===0?115+i*57:315+i*57;a+=rect(xx,116,39,66,i===2&&step===2?Y:B,8)+rect(xx+12,102,15,18,i===2&&step===2?Y:B,2)+tx(xx+19,153,'空','text-anchor="middle" fill="#fff" class="svg-cell"')}
  return a+val(400,43,step===0?'买10瓶，喝完剩10个空瓶':step===1?'换4瓶，剩2个空瓶':'借1个空瓶，凑够3个')+label(400,242,step===2?'换1瓶喝完，归还空瓶；共喝15瓶':'3个空瓶换1瓶，净减少2个空瓶');
 }
 default:return '';
 }}
const exact=new Set(['sumdiff','dilution','concentrate','diffratio','surplus','grass','ageapp','weekday','unitprice','regroup','summultiple','diffmultiple','scaleup','boat','clock','proportion','profit','interest','magic','pigeonhole','trianglecount','lcm','minimum','classify','triangle','trapezoid','ratio','coal','square','simplify','lines','decimal','meeting','chase','chicken','plant','balance','work','train','concrete','trial','average','knockout','bottle','assume','ages','dog','cases','adjust','letters','borrow']);
window.MathHybrid={models,appMap,exact,svg(key,p){return '<svg xmlns="http://www.w3.org/2000/svg" class="cv-svg" viewBox="0 0 800 300" aria-hidden="true" preserveAspectRatio="xMidYMid meet">'+graph(p,key)+'</svg>'},latex(s){const symbols={'×':'\\times ','÷':'\\div ','−':'-','≈':'\\approx ','²':'^{2}','%':'\\%','°':'^{\\circ}','…':'\\ldots ','∶':':' };return String(s).replace(/[×÷−≈²%°…∶]/g,m=>symbols[m]).replace(/[\u3400-\u9fff]+(?:[\u3400-\u9fff\s]*[\u3400-\u9fff])?/g,m=>'\\text{'+m+'}').replace(/([A-Za-z]+)(?![A-Za-z])(?=\s*\/)/g,'$1')}}
})();
