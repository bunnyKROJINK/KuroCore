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
 run:id=>ipcRenderer.invoke('run',id)
});
