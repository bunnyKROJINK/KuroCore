const {contextBridge,ipcRenderer}=require('electron');
contextBridge.exposeInMainWorld('kuro',{
 caption:light=>ipcRenderer.send('caption',light===true),
 wallpaper:action=>ipcRenderer.invoke('wallpaper',action),
 update:command=>ipcRenderer.invoke('update',command),
 onUpdate:fn=>{ipcRenderer.on('update-state',(_,state)=>fn(state))},
 list:()=>ipcRenderer.invoke('list'),
 folder:(reset=false)=>ipcRenderer.invoke('folder',reset===true),
 art:id=>ipcRenderer.invoke('art',id),
 run:id=>ipcRenderer.invoke('run',id)
});
