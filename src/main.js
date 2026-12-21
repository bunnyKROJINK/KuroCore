const {app,BrowserWindow,ipcMain,dialog,shell,nativeImage}=require('electron');
const fs=require('node:fs'),path=require('node:path');
const steam=require('./steam');
let win,root='',allowed=new Set();
const config=()=>path.join(app.getPath('userData'),'steam.json');
const readRoot=()=>{try{return JSON.parse(fs.readFileSync(config(),'utf8')).root||''}catch{return ''}};
function reload(){
 root=readRoot()||steam.detect();
 const games=steam.scan(root);allowed=new Set(games.map(g=>g.id));
 return {games,root};
}
function art(id){
 const found={},weight={};
 for(const file of steam.cachedArt(root,id)){
  try{
   if(fs.statSync(file).size>16*1024*1024)continue;
   const im=nativeImage.createFromPath(file);if(im.isEmpty())continue;
   const {width:w,height:h}=im.getSize(),r=w/h;
   if(w<150||h<80||/logo/i.test(path.basename(file)))continue;
   const kind=r>2.65?'hero':r<0.92?'cover':r>1.5?'header':'icon';
   if((weight[kind]||0)>=w*h)continue;
   weight[kind]=w*h;
   const scaled=im.resize({width:Math.min(w,{hero:2048,cover:450,header:600,icon:120}[kind])});
   found[kind]='data:image/jpeg;base64,'+scaled.toJPEG(90).toString('base64');
  }catch{}
 }
 return found;
}
if(!app.requestSingleInstanceLock())app.quit();
else{
 app.on('second-instance',()=>{if(win){if(win.isMinimized())win.restore();win.focus()}});
 app.whenReady().then(()=>{
  win=new BrowserWindow({title:'KuroCore',width:1480,height:910,minWidth:1024,minHeight:690,backgroundColor:'#101e2c',autoHideMenuBar:true,webPreferences:{preload:path.join(__dirname,'preload.js'),contextIsolation:true,sandbox:true,nodeIntegration:false}});
  win.removeMenu();win.webContents.setWindowOpenHandler(()=>({action:'deny'}));win.webContents.on('will-navigate',e=>e.preventDefault());
  win.webContents.session.setPermissionRequestHandler((wc,perm,cb)=>cb(false));
  ipcMain.handle('list',reload);
  ipcMain.handle('art',(_,id)=>allowed.has(id)?art(id):{});
  ipcMain.handle('run',async(_,id)=>{
   if(!allowed.has(id))return false;
   try{await shell.openExternal('steam://rungameid/'+id);return true}catch{return false}
  });
  ipcMain.handle('folder',async(_,reset)=>{
   let folder='';
   if(!reset){
    const res=await dialog.showOpenDialog(win,{properties:['openDirectory'],title:'Выберите папку Steam с папкой steamapps'});
    if(res.canceled)return null;
    folder=res.filePaths[0];
    if(!fs.existsSync(path.join(folder,'steamapps')))return {error:'В выбранной папке нет steamapps'};
   }
   fs.writeFileSync(config(),JSON.stringify({root:folder}));
   return reload();
  });
  const preference=path.join(app.getPath('userData'),'updates.json');
  let auto=true;
  try{auto=JSON.parse(fs.readFileSync(preference,'utf8')).auto!==false}catch{}
  const service=require('./updates').updates(
    app.isPackaged&&process.platform==='win32'?require('electron-updater').autoUpdater:null,
    app.getVersion(),auto,
    state=>{if(win&&!win.isDestroyed())win.webContents.send('update-state',state)},
    enabled=>fs.writeFileSync(preference,JSON.stringify({auto:enabled}))
  );
  ipcMain.handle('update',(_,cmd)=>service.action(cmd));
  win.loadFile(path.join(__dirname,'index.html')).then(()=>service.start());
 });
 app.on('window-all-closed',()=>app.quit());
}
