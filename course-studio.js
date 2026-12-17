/* Blender GLB assets and matching baked Cycles sprite fallback.
   All geometry and images are original, reproducible by tools/build_studio.py. */
(()=>{
const base=new URL('assets/studio/',document.currentScript.src),loaderURL=new URL('vendor/GLTFLoader.js',document.currentScript.src).href;
const registry={meeting:['car-blue','car-green'],chase:['car-blue','car-green'],cases:['car-blue','car-green'],chicken:['chicken','rabbit'],adjust:['chicken','rabbit'],plant:['tree'],balance:['wood-crate','paper-crate'],train:['train'],bottle:['bottle'],borrow:['bottle','bottle-green','bottle-gold']};
const variant={'car-green':'car-blue','bottle-green':'bottle','bottle-gold':'bottle'};
let loader,metadata;const meshes=new Map(),images=new Map();
const img=name=>{if(!images.has(name))images.set(name,new Promise((resolve,reject)=>{const i=new Image();i.onload=()=>resolve(i);i.onerror=reject;i.src=new URL(name+'.webp',base).href}));return images.get(name)};
async function glb(name){let target=variant[name]||name;if(!meshes.has(target))meshes.set(target,(async()=>{loader ||= import(loaderURL).then(m=>new m.GLTFLoader());const l=await loader;const d=await l.loadAsync(new URL(target+'.glb',base).href);return d.scene})());return meshes.get(target)}
window.MathStudio={registry,async prepare(T,key,webgl){
 const names=registry[key];if(!names)return null;
 const models={};if(!webgl){try{metadata ||= fetch(new URL('sprites.json',base)).then(r=>{if(!r.ok)throw Error();return r.json()});const m=await metadata;await Promise.all(names.map(async n=>{try{models[n]={image:await img(n),meta:m[n]||m[variant[n]||n]}}catch{}}))}catch{return null}}
 else{await Promise.all(names.map(async n=>{try{models[n]={scene:await glb(n)}}catch{}}))}
 const has=name=>Boolean(models[name]?.scene||models[name]?.image&&models[name]?.meta);
 return {has,add(name,parent,x=0,y=0,z=0,scale=1){
  if(!has(name))return null;
  let o=new T.Group();o.position.set(x,y,z);o.scale.setScalar(scale);parent.add(o);
  if(webgl){const model=models[name].scene.clone(true);model.traverse(m=>{if(!m.isMesh)return;m.geometry=m.geometry.clone();m.castShadow=m.receiveShadow=true;m.material=m.material.clone();for(const prop of ['map','normalMap','roughnessMap','metalnessMap','aoMap','emissiveMap'])if(m.material[prop]){m.material[prop]=m.material[prop].clone();m.material[prop].needsUpdate=true}
   if(name==='car-green'&&m.material.name.includes('Body paint')){m.material.map=null;m.material.color.setHex(0x159b84)}
   if(name.startsWith('bottle-')&&m.material.name.includes('Bottle blue')){m.material.map=null;m.material.color.setHex(name==='bottle-green'?0x159b84:0xe5a52c)}
  });o.add(model)}
  else{const {image,meta}=models[name],tex=new T.Texture(image);tex.colorSpace=T.SRGBColorSpace;tex.needsUpdate=true;const s=new T.Sprite(new T.SpriteMaterial({map:tex,transparent:true,depthTest:false}));s.position.y=meta.centerY;s.scale.set(meta.width,meta.height,1);s.userData.studioSprite=true;s.userData.studioName=name;o.add(s)}
  return o;
 }};
}};
})();
