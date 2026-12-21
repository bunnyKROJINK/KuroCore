const {app,BrowserWindow,ipcMain,dialog,shell,nativeImage}=require('electron');
const fs=require('node:fs'),path=require('node:path');
const steam=require('./steam');
const session=require('./session');
let win,root='',allowed=new Map(),lang='ru';
const monitor=session.monitor(activity=>require('./discord').presence(activity,status=>{
 if(win&&!win.isDestroyed())win.webContents.send('presence',status)
}));
const config=()=>path.join(app.getPath('userData'),'steam.json');
const readRoot=()=>{try{return JSON.parse(fs.readFileSync(config(),'utf8')).root||''}catch{return ''}};
function reload(){
 root=readRoot()||steam.detect();
 const games=steam.scan(root);allowed=new Map(games.map(g=>[g.id,g.name]));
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
  app.setAppUserModelId('io.kurocore.launcher');
  win=new BrowserWindow({icon:path.join(__dirname,'KuroCore.ico'),title:'KuroCore',titleBarStyle:'hidden',titleBarOverlay:{color:'#00000000',symbolColor:'#edf6ff',height:58},width:1480,height:910,minWidth:1024,minHeight:690,backgroundColor:'#101e2c',autoHideMenuBar:true,webPreferences:{preload:path.join(__dirname,'preload.js'),contextIsolation:true,sandbox:true,nodeIntegration:false}});
  win.removeMenu();win.webContents.setWindowOpenHandler(()=>({action:'deny'}));win.webContents.on('will-navigate',e=>e.preventDefault());
  win.webContents.session.setPermissionRequestHandler((wc,perm,cb)=>cb(false));
  ipcMain.on('caption',(_,light,locale)=>{
   lang=locale==='en'?'en':'ru';
   if(process.platform==='win32')win.setTitleBarOverlay({symbolColor:light?'#142e44':'#edf6ff'});
  });
  const wallpaper=path.join(app.getPath('userData'),'background.jpg');
  ipcMain.handle('wallpaper',async(_,action)=>{
   if(action==='clear'){await fs.promises.rm(wallpaper,{force:true});return ''}
   if(action==='pick'){
    const result=await dialog.showOpenDialog(win,{title:lang==='en'?'Choose wallpaper':'Выберите обои',properties:['openFile'],
     filters:[{name:lang==='en'?'Images':'Изображения',extensions:['jpg','jpeg','png','webp']}]});
    if(result.canceled)return null;
    const file=result.filePaths[0];
    if((await fs.promises.stat(file)).size>24*1024*1024)throw Error('Large image');
    const image=nativeImage.createFromBuffer(await fs.promises.readFile(file));
    if(image.isEmpty())throw Error('Invalid image');
    const {width,height}=image.getSize();
    const scaled=Math.max(width,height)>3840?image.resize(width>height?{width:3840}:{height:3840}):image;
    await fs.promises.writeFile(wallpaper,scaled.toJPEG(92));
   }
   if(!fs.existsSync(wallpaper))return '';
   return 'data:image/jpeg;base64,'+await fs.promises.readFile(wallpaper,'base64');
  });
  ipcMain.handle('list',reload);
  ipcMain.on('discord',(_,on,locale,online)=>monitor.configure(on,locale,online));
  ipcMain.handle('github',()=>shell.openExternal('https://github.com/bunnyKROJINK/KuroCore'));
  ipcMain.handle('art',(_,id)=>allowed.has(id)?art(id):{});
  ipcMain.handle('run',async(_,id)=>{
   if(!allowed.has(id))return false;
   const name=allowed.get(id);
   const ok=await session.launch(id,shell);
   if(ok)monitor.watch({id,name});
   return ok;
  });
  ipcMain.handle('folder',async(_,reset)=>{
   let folder='';
   if(!reset){
    const res=await dialog.showOpenDialog(win,{properties:['openDirectory'],title:lang==='en'?'Select Steam folder containing steamapps':'Выберите папку Steam с папкой steamapps'});
    if(res.canceled)return null;
    folder=res.filePaths[0];
    if(!fs.existsSync(path.join(folder,'steamapps')))return {error:'В выбранной папке нет steamapps'};
   }
   fs.writeFileSync(config(),JSON.stringify({root:folder}));
   return reload();
  });
  const preference=path.join(app.getPath('userData'),'updates.json');
  let auto=true,background=false;
  try{const prefs=JSON.parse(fs.readFileSync(preference,'utf8'));auto=prefs.auto!==false;background=prefs.background===true}catch{}
  const service=require('./updates').updates(
    app.isPackaged&&process.platform==='win32'?require('electron-updater').autoUpdater:null,
    app.getVersion(),auto,
    state=>{if(win&&!win.isDestroyed())win.webContents.send('update-state',state)},
    (enabled,download)=>fs.writeFileSync(preference,JSON.stringify({auto:enabled,background:download})),background
  );
  setInterval(()=>service.start(),30*60*1000).unref();
  ipcMain.handle('update',(_,cmd)=>service.action(cmd));
  win.loadFile(path.join(__dirname,'index.html')).then(()=>service.start());
 });
 app.on('window-all-closed',()=>app.quit());
}
