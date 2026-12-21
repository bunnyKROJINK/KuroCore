'use strict';
// The renderer can only request a check, an approved download or a restart.
// The feed is fixed by the packaged app-update.yml, never by a renderer URL.
function updates(updater, version, enabled, notify, persist, background=false) {
  let state={current:version,background,auto:enabled,phase:updater?'idle':'dev',next:'',notes:'',percent:0};
  const send=patch=>{state={...state,...patch};notify(state)};
  const fail=()=>{
    if(state.phase==='error')return;
    send({phase:'error',percent:0});
  };
  if(updater){
    updater.autoDownload=false;
    updater.autoInstallOnAppQuit=false;
    updater.allowPrerelease=false;
    updater.allowDowngrade=false;
    updater.on('error',fail);
    updater.on('update-available',info=>{
      if(state.phase!=='checking')return;
      const notes=typeof info.releaseNotes==='string'?info.releaseNotes:'';
      send({phase:'available',next:info.version,notes:notes.slice(0,12000)});
    });
    updater.on('update-not-available',()=>send({phase:'current',next:'',notes:''}));
    updater.on('download-progress',p=>{
      if(state.phase==='downloading')send({percent:Math.min(100,Math.max(0,Math.round(p.percent)))});
    });
    updater.on('update-downloaded',info=>{
      if(state.phase==='downloading'&&info.version===state.next)send({phase:'ready',percent:100});
    });
  }
  async function action(command){
    if(command==='toggle'){
      persist(!state.auto,state.background);
      send({auto:!state.auto});
    }
    if(command==='background'){
      persist(state.auto,!state.background);
      send({background:!state.background});
      if(state.background&&state.phase==='available')return action('download');
    }
    if(!updater)return state;
    try{
      if(command==='check'&&['idle','current','error'].includes(state.phase)){
        send({phase:'checking',next:'',notes:'',percent:0});
        const r=await updater.checkForUpdates();
        if(state.background&&state.phase==='available')return action('download');
        if(!r&&state.phase==='checking')fail();
      }else if(command==='download'&&state.phase==='available'){
        send({phase:'downloading',percent:0});
        await updater.downloadUpdate();
      }else if(command==='install'&&state.phase==='ready'){
        send({phase:'installing'});
        updater.quitAndInstall(false,true);
      }
    }catch{fail()}
    return state;
  }
  return {action,start:()=>state.auto?action('check'):Promise.resolve(state)};
}
module.exports={updates};
