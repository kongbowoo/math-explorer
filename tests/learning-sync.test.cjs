const assert=require('node:assert/strict');const {scope,view,sync,merge,unpack}=require('../learning-sync');
const memory=()=>{const m=new Map();return{getItem:k=>m.has(k)?m.get(k):null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k)}};
const table=new Map();let version=0;
const api=user=>({read:async k=>table.get(user+':'+k),cas:async(k,row,payload)=>{const id=user+':'+k;if(table.get(id)!==row)return false;table.set(id,{payload,updated_at:++version});return true}});
const key='math-report-events-v1',board='math-board',curr='math-curriculum-v1';
async function run(){const dev=memory(),a=scope(dev,'A'),b=scope(dev,'B'),guest=scope(dev,null),a2=scope(memory(),'A');const upload=(s,user,keys=[key])=>sync({storage:s,remote:api(user),keys});
 guest.setItem(key,JSON.stringify([{time:0,ok:true}]));assert.equal(a.getItem(key),null);assert.equal(b.getItem(key),null);
 a.setItem(key,JSON.stringify([{time:1,ok:false}]));await upload(a,'A');a.setItem(key,JSON.stringify([{time:1,ok:false},{time:2,ok:true}]));await upload(a,'A');await upload(a2,'A');assert.deepEqual(a2.read(key),a.read(key));assert.equal(a2.read(key).length,2);
 a.setItem(key,JSON.stringify([...a.read(key),{time:3}]));a2.setItem(key,JSON.stringify([...a2.read(key),{time:4}]));await Promise.all([upload(a,'A'),upload(a2,'A')]);await upload(a,'A');assert.equal(a.read(key).length,4);
 a.apply(board,[{time:1,explain:'keep'},{time:2,explain:'delete'}]);await upload(a,'A',[board]);await upload(a2,'A',[board]);a.apply(board,[{time:1,explain:'keep'}]);await upload(a,'A',[board]);a2.apply(board,[...a2.read(board),{time:3,explain:'new'}]);await upload(a2,'A',[board]);assert.deepEqual(a2.read(board).map(x=>x.time),[1,3]);
 a2.removeItem(board);await upload(a2,'A',[board]);await upload(a,'A',[board]);assert.equal(a.read(board),undefined);assert.equal(unpack((await api('A').read(board)).payload),undefined);
 b.apply(key,[{time:99}]);await upload(b,'B');assert.deepEqual(b.read(key),[{time:99}]);assert.equal(a.read(key).length,4);assert.deepEqual(guest.read(key),[{time:0,ok:true}]);
 a.apply(curr,{m1:{attempts:1,correct:0}});await upload(a,'A',[curr]);await upload(a2,'A',[curr]);a.apply(curr,{m1:{attempts:2,correct:1}});a2.apply(curr,{m1:{attempts:2,correct:1}});await upload(a,'A',[curr]);await upload(a2,'A',[curr]);assert.equal(a2.read(curr).m1.attempts,3);assert.equal(a2.read(curr).m1.correct,2);
 a.apply(key,[{time:888}]);await assert.rejects(sync({storage:a,remote:{read:async()=>{throw Error('offline')}},keys:[key]}),/offline/);assert.deepEqual(a.read(key),[{time:888}]);
 await assert.rejects(sync({storage:a,remote:api('A'),keys:[key],active:()=>false}),/Account changed/);
 assert.equal(merge(undefined,{a:{seen:true}},{b:{seen:true}}).a.seen,true);
 const cached=view(a);a.apply(board,[{time:1}]);cached.getItem(board);a.apply(board,[{time:1},{time:2}]);cached.setItem(board,JSON.stringify([{time:1},{time:3}]));assert.deepEqual(a.read(board).map(x=>x.time),[1,2,3]);
 const x={time:1};assert.equal(merge([], [x,x],[{time:2}]).length,3);
 a.importGuest();const imported=a.read(key);a.importGuest();assert.deepEqual(a.read(key),imported);assert.equal(guest.read(key).length,1);
 a.apply('math-course-voice','on');assert.equal(a.getItem('math-course-voice'),'on');
 // A later network failure must not hide a remote value already applied.
 const partial=scope(memory(),'A'),applied=[];
 await upload(a,'A',[curr]);
 await assert.rejects(sync({storage:partial,remote:{...api('A'),read:async k=>{if(k===key)throw Error('offline');return api('A').read(k)}},keys:[curr,key],onApply:k=>applied.push(k)}),/offline/);
 assert.deepEqual(applied,[curr]);assert.deepEqual(partial.read(curr),a.read(curr));
 console.log('Learning sync regression fixtures passed.');}
run().catch(e=>{console.error(e);process.exitCode=1});
