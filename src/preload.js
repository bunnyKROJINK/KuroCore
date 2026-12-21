const {contextBridge,ipcRenderer}=require('electron');
contextBridge.exposeInMainWorld('kuro',{
 update:command=>ipcRenderer.invoke('update',command),
 onUpdate:fn=>{ipcRenderer.on('update-state',(_,state)=>fn(state))},
 list:()=>ipcRenderer.invoke('list'),
 folder:(reset=false)=>ipcRenderer.invoke('folder',reset===true),
 art:id=>ipcRenderer.invoke('art',id),
 run:id=>ipcRenderer.invoke('run',id)
});
