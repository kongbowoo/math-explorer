'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm');
const {bank,create,KEY,rate}=require('../course-challenge.js');
// Read the actual curriculum's ordered world/unit map.
const source=fs.readFileSync(require('node:path').join(__dirname,'../course-ui.js'),'utf8');
const stages=JSON.parse(JSON.stringify(vm.runInNewContext(source.match(/const stages=(\[[\s\S]*?\n\]);/)[1])));
const units=stages.flatMap((s,i)=>s[2].map(([name,goal,ids])=>({name,goal,s:i,ids:ids.split(' ')})));
assert.equal(units.length,15);
const ids=units.flatMap(u=>u.ids);
assert.equal(new Set(ids).size,51);
assert.deepEqual(Object.keys(bank).sort(),ids.sort());
// Independent arithmetic check of the new question set.
const m=[9*8/2,1+7*8/2,5*4,173-7*Math.floor(173/7),(82+90+94+98)/4,99/(3*2+5),2*(26-(42-26)/2),37-1,680-4*(980-680)/3,(48+12*2)/8,37.62/99,(38-7-13)/2,(36-7)/2,1500/(60+40)*80,(420+80)/(40+60),(50-18*2)/2,79**2+159,49/4,12+12/3];
const a=[315/(45+60),54/(50-32),(62-22*2)/2,(118+26)/2,24*.25/.15-24,40*.9/.75-40,84*3/7,35*8/5,1/(1/10+1/15),96/8+1,(5+9)/(8-6),(11-(9*8-11*6)/2)*6/(7-(9*8-11*6)/2),(39-3*9)/2,(4-1+45)%7+1,45/5*8,18*10/15,75/5,65/5,60/5*9,(32+20)/2,(150+390)/18,Math.round(60/5.5*100)/100,35/5*6,(200-160)/160*100,4000*.025*3,10**2-8**2,9*(3+11)/6,4+1,2*(1+2+3+4+5),10*15/5,Math.ceil(246/35),2*117/(8+18)];
for(const [prefix,answers] of [['m',m],['a',a]])answers.forEach((x,i)=>{assert.ok(Math.abs(x-bank[prefix+i][1])<1e-7,prefix+i);assert.equal(bank[prefix+i].length,4)});
assert.equal(rate(5,5),3);assert.equal(rate(4,5),2);assert.equal(rate(3,5),1);assert.equal(rate(1,5),0);
const memory=new Map(),storage={getItem:key=>memory.get(key),setItem:(key,val)=>memory.set(key,val)};
let g=create(units,storage,()=>.5);assert.equal(g.levels.length,16);
assert.ok(g.unlocked(0));assert.ok(!g.unlocked(1));assert.equal(g.start(1),null);assert.equal(g.start(-1),null);
let r=g.start(0),first=r.ids[0];
assert.equal(g.submit(0,NaN),null);assert.equal(g.advance(0),false);
assert.equal(g.submit(0,bank[first][1]+1).ok,false);assert.ok(g.state.wrong[first]);
assert.equal(g.submit(0,bank[first][1]),null);
assert.equal(g.start(0),r);assert.ok(g.advance(0));
g=create(units,storage,()=>.5);r=g.start(0);assert.equal(r.index,1);assert.equal(r.answers.length,1);
g.submit(0,bank[r.ids[1]][1]);assert.equal(g.state.best[0].attempts,1);assert.ok(!g.unlocked(1));assert.equal(g.stars(0),1);g.advance(0);
assert.equal(g.advance(0),false);
function clearLevel(id,fail=0){
 const run=g.start(id);assert.ok(run);
 while(run.index<run.ids.length){const q=run.ids[run.index];assert.notEqual(g.submit(id,bank[q][1]+(run.index<fail?1:0)),null);assert.equal(g.advance(id),true)}
 return g.score(run);
}
assert.equal(clearLevel(0),2);assert.equal(g.stars(0),3);assert.ok(g.unlocked(1));assert.equal(g.stats().rank,2);assert.equal(g.stats().xp,300);assert.ok(!g.state.wrong[first]);
clearLevel(0,2);assert.equal(g.stars(0),3);assert.equal(g.stats().xp,300);assert.equal(g.state.best[0].attempts,3);assert.ok(g.unlocked(1)); // weaker replay cannot relock progression
for(let i=1;i<15;i++){assert.ok(g.unlocked(i));assert.equal(clearLevel(i),g.levels[i].total)}
assert.ok(g.unlocked(15));let final=g.start(15);assert.equal(final.ids.length,12);assert.equal(new Set(final.ids).size,12);
for(let s=0;s<6;s++){const stageIds=units.filter(u=>u.s===s).flatMap(u=>u.ids);assert.equal(final.ids.filter(id=>stageIds.includes(id)).length,2)}
clearLevel(15,2);assert.equal(g.stars(15),2);assert.equal(g.stats().cleared,16);assert.ok(g.stats().complete);assert.equal(g.stats().stars,47);
g=create(units,storage);assert.ok(g.stats().complete);assert.ok(g.unlocked(15));assert.equal(g.state.best[15].attempts,1);
const bad=create(units,{getItem:()=>'{broken',setItem:()=>{throw Error('blocked')}});
assert.ok(bad.start(0));assert.equal(bad.saved,false);
assert.ok(memory.get(KEY));
console.log('PASS: 51 new question answers, 16 levels, failure/replay, best stars, persistent resume, no double-submit, all unlocks, final coverage, wrong-book and storage failure.');
