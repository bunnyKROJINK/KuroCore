const {contextBridge,ipcRenderer}=require('electron');
contextBridge.exposeInMainWorld('kuro',{
 mods:()=>ipcRenderer.invoke('cult-state'),
 install:()=>ipcRenderer.invoke('cult-install'),
 change:(session,index,on)=>ipcRenderer.invoke('cult-change',session,index,on),
 discord:id=>ipcRenderer.send('discord',id),
 presence:fn=>ipcRenderer.on('presence',(_,s)=>fn(s)),
 caption:light=>ipcRenderer.send('caption',light===true),
 wallpaper:action=>ipcRenderer.invoke('wallpaper',action),
 update:command=>ipcRenderer.invoke('update',command),
 onUpdate:fn=>{ipcRenderer.on('update-state',(_,state)=>fn(state))},
 list:()=>ipcRenderer.invoke('list'),
 folder:(reset=false)=>ipcRenderer.invoke('folder',reset===true),
 art:id=>ipcRenderer.invoke('art',id),
 run:id=>ipcRenderer.invoke('run',id)
});
