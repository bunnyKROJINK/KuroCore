'use strict';
const {execFile,spawn}=require('node:child_process');
const path=require('node:path');
const fs=require('node:fs');
const {promisify}=require('node:util');
const exec=promisify(execFile);
const registry=path.join(process.env.SystemRoot||'C:\\Windows','System32','reg.exe');
async function value(key,name){
 const {stdout}=await exec(registry,['query','HKCU\\Software\\Valve\\Steam'+key,'/v',name],{windowsHide:true,timeout:3500});
 return stdout.match(/REG_(?:DWORD|SZ)\s+([^\r\n]+)/)?.[1].trim();
}
async function launch(id,shell){
 if(!/^\d{1,10}$/.test(id))return false;
 try{
  // Use only the Steam client registered by Windows, never an executable from a selected library.
  const exe=await value('','SteamExe');
  if(!exe||!path.win32.isAbsolute(exe)||path.win32.basename(exe).toLowerCase()!=='steam.exe'||!fs.existsSync(exe))throw Error();
  await new Promise((ok,fail)=>{
   const child=spawn(exe,['-silent','-applaunch',id],{windowsHide:true,stdio:'ignore',detached:true});
   child.once('error',fail);child.once('spawn',()=>{child.unref();ok()});
  });
  return true;
 }catch{
  try{await shell.openExternal('steam://rungameid/'+id);return true}catch{return false}
 }
}
function activity(lang,game,online){
 const en=lang==='en';
 const assets={large_image:'https://raw.githubusercontent.com/bunnyKROJINK/KuroCore/main/docs/crown.png',large_text:'KuroCore'};
 if(!game)return {details:en?'Browsing the library':'Просматривает библиотеку',assets};
 if(online){
  assets.small_image=assets.large_image;assets.small_text='KuroCore';
  assets.large_image='https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/'+game.id+'/header.jpg';
  assets.large_text=game.name.slice(0,100);
 }
 const name=Array.from(game.name).slice(0,75).join('');
 return {details:en?'Playing '+name+' with KuroCore':'Играет в '+name+' через KuroCore',assets,timestamps:{start:game.start}};
}
function monitor(publish,notify=()=>{},read=value){
 let enabled=false,lang='ru',online=true,game=null,timer,token=0;
 const refresh=()=>{notify(game?.id||null);publish(enabled?activity(lang,game,online):null)};
 async function watch(g){
  const n=++token;
  if(game&&game.id!==g.id){game=null;refresh()}
  clearTimeout(timer);
  const started=Date.now();
  let errors=0;
  async function check(){
   let running=false;
   try{running=Number(await read('\\Apps\\'+g.id,'Running'))===1;errors=0}catch{errors++}
   if(n!==token)return;
   if(running&&game?.id!==g.id){game={...g,start:Math.floor(Date.now()/1000)};refresh()}
   if(!running&&((game?.id===g.id&&(!errors||errors>=3))||Date.now()-started>120000)){
    game=null;refresh();return
   }
   timer=setTimeout(check,game?.id===g.id?10000:3000);
  }
  await check()
 }
 return {watch,configure(on,locale,art){enabled=on===true;lang=locale;online=art;refresh()}};
}
module.exports={launch,activity,monitor};
