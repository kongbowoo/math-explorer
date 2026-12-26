/* Learning records only. The guest namespace retains the original keys. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.MathLearningSync=api;})(typeof window==='undefined'?this:window,()=>{
'use strict';
const KEYS=['math-history','math-teaching','math-transfer','math-own','math-board','math-applications','math-animation-teach','math-curriculum-v1','math-challenge-v1','math-course-voice','math-report-events-v1'];
const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const canonical=x=>x===undefined?'undefined':Array.isArray(x)?'['+x.map(canonical).join(',')+']':obj(x)?'{'+Object.keys(x).sort().map(k=>JSON.stringify(k)+':'+canonical(x[k])).join(',')+'}':JSON.stringify(x);
const same=(a,b)=>canonical(a)===canonical(b);
const read=(s,k)=>{const value=s.getItem(k);if(value===null)return undefined;try{return JSON.parse(value)}catch{return value}};
const write=(s,k,v)=>{if(v===undefined)s.removeItem(k);else s.setItem(k,JSON.stringify(v))};
function importMerge(a,b){if(a===undefined)return b;if(b===undefined)return a;if(Array.isArray(a)&&Array.isArray(b))return arrayMerge([],a,b);if(obj(a)&&obj(b)){const out=Object.create(null);for(const k of new Set([...Object.keys(a),...Object.keys(b)])){if(['__proto__','constructor','prototype'].includes(k))continue;out[k]=importMerge(own(a,k)?a[k]:undefined,own(b,k)?b[k]:undefined)}return out}if(typeof a==='number'&&typeof b==='number')return Math.max(a,b);return b;}
const itemId=x=>obj(x)&&typeof x.syncId==='string'?'id:'+x.syncId:canonical(x);
function arrayMerge(base,local,remote){
 const map=items=>{const out=new Map(),n=new Map();for(const x of items){const id=itemId(x),i=n.get(id)||0;n.set(id,i+1);out.set(id+'#'+i,x)}return out};
 const b=map(base||[]),l=map(local),r=map(remote);
 // Deletion of an item observed in the common base wins over a stale copy.
 const result=[];for(const id of new Set([...r.keys(),...l.keys()])){
  if(b.has(id)&&(!l.has(id)||!r.has(id)))continue;
  result.push(l.has(id)&&r.has(id)?merge(b.get(id),l.get(id),r.get(id)):l.has(id)?l.get(id):r.get(id));
 }
 return result.sort((a,b)=>(Number(a?.time)||0)-(Number(b?.time)||0));
}
function merge(base,local,remote,path=[]){
 if(same(local,base))return remote;if(same(remote,base))return local;
 const leaf=path.at(-1);
 if(typeof local==='number'&&typeof remote==='number'&&(base===undefined||typeof base==='number')){
  const b=base||0;
  if(leaf==='attempts'||(leaf==='correct'&&!path.includes('best')))return Math.max(0,b+Math.max(0,local-b)+Math.max(0,remote-b));
  if(leaf==='correct'&&path.includes('best'))return Math.max(local,remote);
 }
 if(same(local,remote)&&!obj(local))return local;
 if(path[0]==='runs'&&path.length===2&&obj(local)&&obj(remote)){if(!same(local.ids,remote.ids))return local;return (local.index??0)>(remote.index??0)||(local.index===remote.index&&(local.answers?.length||0)>=(remote.answers?.length||0))?local:remote;}
 if(local===undefined||remote===undefined){
  // A whole-key deletion wins over an unchanged copy; independently appended items survive.
  const survivor=local===undefined?remote:local;
  if(Array.isArray(base)&&Array.isArray(survivor))return arrayMerge(base,local||[],remote||[]);
  if(obj(base)&&obj(survivor))return merge(base,local||{},remote||{},path);
  return undefined;
 }
 if(Array.isArray(local)&&Array.isArray(remote)){
  // Rubric and active challenge question/answer vectors are ordered, not event sets.
  if(path.length)return local;
  return arrayMerge(Array.isArray(base)?base:[],local,remote);
 }
 if(obj(local)&&obj(remote)){
  const b=obj(base)?base:{},result=Object.create(null);
  for(const k of new Set([...Object.keys(b),...Object.keys(local),...Object.keys(remote)])){
   if(['__proto__','constructor','prototype'].includes(k))continue;
   const v=merge(own(b,k)?b[k]:undefined,own(local,k)?local[k]:undefined,own(remote,k)?remote[k]:undefined,[...path,k]);if(v!==undefined)result[k]=v;
  }return result;
 }
 // For concurrently edited scalar settings, keep the current device's deliberate edit.
 return local;
}
function scope(store,user,onChange=()=>{}){
 const prefix=user?'math-sync-v2:'+user+':':'';
 const localKey=k=>prefix+k;
 return {getItem:k=>store.getItem(localKey(k)),setItem(k,v){store.setItem(localKey(k),String(v));onChange(k)},removeItem(k){store.removeItem(localKey(k));onChange(k)},clear(){for(const k of KEYS)this.removeItem(k)},
  notify:onChange,read:k=>read(store,localKey(k)),apply:(k,v)=>k==='math-course-voice'&&typeof v==='string'?store.setItem(localKey(k),v):write(store,localKey(k),v),
  base:k=>read(store,prefix+'base:'+k),setBase:(k,v)=>write(store,prefix+'base:'+k,v),
  hasGuest:()=>KEYS.some(k=>store.getItem(k)!==null),
  importGuest(){if(!user)throw Error('Account required');for(const k of KEYS){const v=read(store,k);if(v!==undefined){const current=this.read(k);this.apply(k,importMerge(v,current));onChange(k)}}}
 };
}
const unpack=payload=>obj(payload)&&payload.mathSyncVersion===2?(payload.deleted?undefined:payload.value):payload;
const pack=value=>value===undefined?{mathSyncVersion:2,deleted:true}:{mathSyncVersion:2,value};
// Each row has a compare-and-swap based on its updated_at timestamp. The adapter must reject stale writes.
async function sync({storage,remote,active=()=>true,keys=KEYS,onApply=()=>{}}){
 let changed=false;
 for(const key of keys){
  let done=false;for(let retry=0;retry<6;retry++){
   if(!active())throw Error('Account changed');
   const row=await remote.read(key);if(!active())throw Error('Account changed');
   const before=storage.read(key),base=storage.base(key),cloud=row?unpack(row.payload):undefined;
   // A first run has no deletion intent; adopt cloud plus independently created local records.
   const next=merge(base,before,cloud);
   if(!same(next,cloud)){
    if(!await remote.cas(key,row,pack(next)))continue;
    if(!active())throw Error('Account changed');
   }
   // Capture writes that happened while awaiting the network, rather than overwriting them.
   const current=storage.read(key),final=merge(before,current,next);
   if(!same(current,final)){storage.apply(key,final);changed=true;onApply(key)}
   storage.setBase(key,next);
   if(!same(final,next))continue;
   done=true;break;
  }
  if(!done||!same(storage.read(key),storage.base(key)))throw Error('Sync conflict; local data preserved, retry');
 }
 return {changed};
}
function view(storage){
 const snapshots=new Map();
 const decode=x=>{if(x===null)return undefined;try{return JSON.parse(x)}catch{return x}};
 return {getItem(k){const raw=storage.getItem(k);snapshots.set(k,decode(raw));return raw},setItem(k,raw){const next=decode(String(raw));const base=snapshots.has(k)?snapshots.get(k):storage.read(k);const durable=storage.read(k);const result=merge(base,next,durable);storage.apply(k,result);snapshots.set(k,next);storage.notify(k)},removeItem(k){const base=snapshots.has(k)?snapshots.get(k):storage.read(k);storage.apply(k,merge(base,undefined,storage.read(k)));snapshots.set(k,undefined);storage.notify(k)},clear(){for(const k of KEYS)this.removeItem(k)}};
}
return {KEYS,scope,view,merge,same,pack,unpack,sync};
});
