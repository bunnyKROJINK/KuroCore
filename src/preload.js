const {contextBridge,ipcRenderer}=require('electron');
contextBridge.exposeInMainWorld('kuro',{
 discord:(on,lang,online)=>ipcRenderer.send('discord',on===true,lang,online===true),
 github:()=>ipcRenderer.invoke('github'),
 presence:fn=>ipcRenderer.on('presence',(_,s)=>fn(s)),
 caption:(light,lang)=>ipcRenderer.send('caption',light===true,lang),
 wallpaper:action=>ipcRenderer.invoke('wallpaper',action),
 update:command=>ipcRenderer.invoke('update',command),
 onUpdate:fn=>{ipcRenderer.on('update-state',(_,state)=>fn(state))},
 list:()=>ipcRenderer.invoke('list'),
 folder:(reset=false)=>ipcRenderer.invoke('folder',reset===true),
 art:id=>ipcRenderer.invoke('art',id),
 running:fn=>ipcRenderer.on('running',(_,id)=>fn(id)),
 onlineArt:id=>ipcRenderer.invoke('online-art',id),
 editArt:(id,kind,reset)=>ipcRenderer.invoke('edit-art',id,kind,reset),
 openGame:(id,store)=>ipcRenderer.invoke('open-game',id,store),
 run:(id,minimize)=>ipcRenderer.invoke('run',id,minimize)
});
