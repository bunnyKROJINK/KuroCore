'use strict';
const fs=require('node:fs'),path=require('node:path');
const {execFileSync}=require('node:child_process');
const read=f=>{try{return fs.readFileSync(f,'utf8')}catch{return ''}};
const dir=f=>{try{return fs.readdirSync(f)}catch{return []}};
function vdf(text){
 const root=Object.create(null),stack=[root];let key=null;
 for(const [t] of text.matchAll(/"(?:\\.|[^"\\])*"|[{}]|\/\/[^\n]*/g)){
  if(t.startsWith('//'))continue;
  const obj=stack.at(-1);
  if(t==='}'){if(stack.length===1)return {};stack.pop();key=null}
  else if(t==='{'){if(key===null)return {};stack.push(obj[key]=Object.create(null));key=null}
  else {const v=t.slice(1,-1).replace(/\\(["\\])/g,'$1');if(key===null)key=v.toLowerCase();else{obj[key]=v;key=null}}
 }
 return stack.length===1?root:{};
}
function detect(){
 const candidates=[];
 if(process.platform==='win32'){
  for(const [branch,key] of [['HKCU\\Software\\Valve\\Steam','SteamPath'],['HKLM\\SOFTWARE\\WOW6432Node\\Valve\\Steam','InstallPath']]){
   try{let s=execFileSync(path.join(process.env.SystemRoot,'System32','reg.exe'),['query',branch,'/v',key],{windowsHide:true,encoding:'utf8'});candidates.push(s.match(/REG_SZ\s+([^\r\n]+)/)[1].trim())}catch{}
  }
 }
 for(const p of [process.env['ProgramFiles(x86)'],process.env.ProgramFiles])if(p)candidates.push(path.join(p,'Steam'));
 return candidates.find(d=>fs.existsSync(path.join(d,'steamapps')))||'';
}
function scan(root){
 if(!root)return [];
 let libs=new Set([root]),games=new Map();
 for(const loc of ['steamapps','config']){
  const folders=vdf(read(path.join(root,loc,'libraryfolders.vdf'))).libraryfolders||{};
  for(const [key,value] of Object.entries(folders)){
   let d=typeof value==='string'?value:value.path;
   if(/^\d+$/.test(key)&&d&&path.isAbsolute(d))libs.add(path.normalize(d));
  }
 }
 for(const lib of libs){
  const base=path.join(lib,'steamapps');
  for(const file of dir(base)){
   const id=file.match(/^appmanifest_(\d{1,10})\.acf$/i)?.[1];if(!id)continue;
   const a=vdf(read(path.join(base,file))).appstate;
   if(!a||id!==a.appid||!(Number(a.stateflags)&4)||!a.name||!a.installdir||id==='228980'||/^(Proton |Steam Linux Runtime|Steamworks Common Redistributables|SteamVR$)/i.test(a.name))continue;
   if(typeof a.installdir!=='string'||/[\\/:]/.test(a.installdir)||/^\.+$/.test(a.installdir))continue;
   const folder=path.join(base,'common',a.installdir);
   try{if(!fs.statSync(folder).isDirectory())continue}catch{continue}
   const last=Number(a.lastplayed);
   games.set(id,{id,folder,name:String(a.name),last:Number.isSafeInteger(last)&&last>0&&last<Date.now()/1000+86400?last:0});
  }
 }
 return [...games.values()].sort((a,b)=>b.last-a.last||a.name.localeCompare(b.name,'ru'));
}
function cachedArt(root,id){
 const base=path.join(root,'appcache','librarycache'),sub=path.join(base,id);
 const files=[];
 function collect(folder,depth){
  let entries;
  try{entries=fs.readdirSync(folder,{withFileTypes:true})}catch{return}
  for(const entry of entries){
   const file=path.join(folder,entry.name);
   if(entry.isFile())files.push(file);
   else if(depth&&entry.isDirectory())collect(file,depth-1);
  }
 }
 collect(sub,2);
 for(const ext of ['jpg','png','ico'])files.push(path.join(base,id+'_icon.'+ext));
 for(const type of ['library_hero','library_600x900','header','capsule_616x353'])for(const ext of ['jpg','png'])files.push(path.join(base,id+'_'+type+'.'+ext));
 return files.filter(f=>/\.(jpe?g|png|webp|ico)$/i.test(f)&&fs.existsSync(f));
}
module.exports={detect,scan,cachedArt,vdf};
