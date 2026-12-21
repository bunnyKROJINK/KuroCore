'use strict';
const fs=require('node:fs/promises'),path=require('node:path');
const limits={hero:2560,cover:600};
function classify(w,h){
 const r=w/h;
 if(w>=16&&h>=16&&r>=.92&&r<=1.09)return 'icon';
 if(w<100||h<50)return null;
 return r>2.65?'hero':r<.92?'cover':r>1.5?'header':null;
}
function overrides(folder,nativeImage){
 function file(id,kind){
  if(typeof id!=='string'||!/^\d{1,10}$/.test(id)||!Object.hasOwn(limits,kind))throw Error('Invalid artwork target');
  return path.join(folder,id+'-'+kind+'.png');
 }
 async function edit(id,kind,source){
  const dst=file(id,kind);
  if(!source)return fs.rm(dst,{force:true});
  if((await fs.stat(source)).size>24*1024*1024)throw Error('Large image');
  let im=nativeImage.createFromBuffer(await fs.readFile(source));
  if(im.isEmpty())throw Error('Invalid image');
  const {width,height}=im.getSize();
  const scale=Math.min(1,limits[kind]/width,2560/height);
  if(scale<1)im=im.resize({width:Math.max(1,Math.round(width*scale)),height:Math.max(1,Math.round(height*scale))});
  await fs.mkdir(folder,{recursive:true});
  const tmp=dst+'.tmp';
  await fs.writeFile(tmp,im.toPNG());
  await fs.rename(tmp,dst);
 }
 async function read(id){
  const out={};
  for(const kind of Object.keys(limits)){
   try{out[kind]='data:image/png;base64,'+await fs.readFile(file(id,kind),'base64')}catch{}
  }
  return out;
 }
 return {edit,read};
}
async function storeArt(id,request=fetch){
 if(!/^\d{1,10}$/.test(id))return [];
 const res=await request('https://store.steampowered.com/api/appdetails?appids='+id+'&filters=basic',{redirect:'error',signal:AbortSignal.timeout(6000)});
 if(!res.ok)return [];
 const data=(await res.json())[id]?.data;
 return [data?.header_image,data?.capsule_image,data?.capsule_imagev5].filter(url=>{
  try{
   const u=new URL(url);
   return u.protocol==='https:'&&u.hostname.endsWith('.steamstatic.com')&&u.pathname.includes('/apps/'+id+'/');
  }catch{return false}
 });
}
module.exports={classify,overrides,storeArt};
