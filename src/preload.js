const {contextBridge,ipcRenderer}=require('electron');
contextBridge.exposeInMainWorld('kuro',{
 list:()=>ipcRenderer.invoke('list'),
 folder:(reset=false)=>ipcRenderer.invoke('folder',reset===true),
 art:id=>ipcRenderer.invoke('art',id),
 run:id=>ipcRenderer.invoke('run',id)
});
