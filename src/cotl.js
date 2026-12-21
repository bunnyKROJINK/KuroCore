'use strict';
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const hash='f752ce4e838f4c305b9da1404b6745f2cff23b8bfd494f79f0c84d0a01f59b46';
const url='https://github.com/BepInEx/BepInEx/releases/download/v5.4.23.2/BepInEx_win_x64_5.4.23.2.zip';
function bridge(root){
 const file=(...parts)=>path.join(root,'BepInEx',...parts);
 const dll=file('plugins','KuroCore.dll');
 const channel=file('config','KuroCore');
 const beat=path.join(channel,'status');
 function state(){
  if(!fs.existsSync(dll))return {mode:'absent'};
  try{
   if(Math.abs(Date.now()-fs.statSync(beat).mtimeMs)<2500){
    const s=fs.readFileSync(beat,'utf8').match(/^([a-f0-9]{32}) (\d{1,20}) (\d{1,2}) (\d{1,2})$/);
    if(s&&+s[3]<=15&&+s[4]<=15)return {mode:'live',session:s[1],ack:s[2],bits:+s[3],mask:+s[4]};
   }
  }catch{}
  return {mode:'offline'};
 }
 function change(session,index,on){
  const s=state();
  if(s.mode!=='live'||s.session!==session||!Number.isInteger(index)||index<0||index>3||typeof on!=='boolean'||!(s.mask&(1<<index)))return null;
  const bits=on?s.bits|(1<<index):s.bits&~(1<<index);
  const nonce=String(crypto.randomInt(1,2**40));
  const command=path.join(channel,'command');
  const temp=command+nonce;
  fs.writeFileSync(temp,[session,nonce,Math.floor(Date.now()/1000),bits].join(' '),{flag:'wx'});
  fs.renameSync(temp,command);
  return nonce;
 }
 async function install(win,dialog,source){
  if(!fs.existsSync(path.join(root,'Cult Of The Lamb_Data','Managed','Assembly-CSharp.dll')))throw Error('Не найдена версия игры для Windows.');
  const core=file('core','BepInEx.dll');
  const existing=fs.existsSync(core);
  if(!existing&&['BepInEx','winhttp.dll','doorstop_config.ini','.doorstop_version','version.dll'].some(n=>fs.existsSync(path.join(root,n))))
   throw Error('В папке игры уже есть другой загрузчик. Нужен BepInEx 5 x64.');
  if(fs.existsSync(dll))return;
  const answer=await dialog.showMessageBox(win,{type:'question',buttons:['Отмена','Установить'],defaultId:0,cancelId:0,
   message:'Установить модуль для Cult of the Lamb?',
   detail:'Сначала закройте игру и сделайте резервную копию сохранения. Модуль экспериментальный. Постройки и сытость могут сохраниться в игре.\n\n'+
    (existing?'Используем существующий BepInEx. Требуется версия 5 x64.':'Скачаем BepInEx 5.4.23.2 x64 с GitHub и добавим его в папку игры.')+
    '\nДобавим BepInEx/plugins/KuroCore.dll. Модуль загружается при каждом запуске игры, все функции изначально выключены.\n\n'+root});
  if(answer.response!==1)return;
  const files=[];
  if(!existing){
   const response=await fetch(url,{signal:AbortSignal.timeout(60000)});
   if(!response.ok)throw Error('Не удалось скачать BepInEx с GitHub.');
   const bytes=Buffer.from(await response.arrayBuffer());
   if(crypto.createHash('sha256').update(bytes).digest('hex')!==hash)throw Error('Не удалось подтвердить версию BepInEx.');
   const Zip=require('adm-zip');
   for(const e of new Zip(bytes).getEntries()){
    if(!/^(?:winhttp\.dll|doorstop_config\.ini|\.doorstop_version|BepInEx\/core\/[\w.-]+\.(?:dll|xml))$/.test(e.entryName))continue;
    files.push([path.join(root,e.entryName),e.getData()]);
   }
  }
  files.push([dll,fs.readFileSync(source)]);
  const written=[];
  try{
   for(const [target,bytes] of files){
    fs.mkdirSync(path.dirname(target),{recursive:true});
    fs.writeFileSync(target,bytes,{flag:'wx'});written.push(target);
   }
  }catch(e){for(const f of written.reverse())fs.rmSync(f,{force:true});throw e}
 }
 return {state,change,install};
}
module.exports={bridge};
