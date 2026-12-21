const test=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs/promises'),os=require('node:os'),path=require('node:path');
const {overrides,classify,storeArt}=require('../src/artwork');
const {cachedArt}=require('../src/steam');
test('recognizes small icons, portrait and banner',()=>{
 assert.equal(classify(32,32),'icon');
 assert.equal(classify(600,900),'cover');
 assert.equal(classify(3840,1240),'hero');
 assert.equal(classify(460,215),'header');
 assert.equal(classify(1,1),null);
});
test('independent artwork overrides, resets, invalid input and restart',async t=>{
 const folder=await fs.mkdtemp(path.join(os.tmpdir(),'kc-'));
 t.after(()=>fs.rm(folder,{recursive:true,force:true}));
 const file=path.join(folder,'input.jpg');
 const mock={createFromBuffer:b=>({isEmpty:()=>!b.length,getSize:()=>({width:200,height:200}),toPNG:()=>b})};
 const api=overrides(folder,mock);
 for(const kind of ['hero','cover']){
  await fs.writeFile(file,kind);
  await api.edit('12',kind,file);
 }
 await fs.writeFile(file,'');
 await assert.rejects(api.edit('12','hero',file));
 await assert.rejects(api.edit('../12','hero'));
 await assert.rejects(api.edit('12','../target'));
 await fs.unlink(file);
 const next=overrides(folder,mock);
 const both=await next.read('12');
 assert.ok(both.hero&&both.cover&&both.hero!==both.cover);
 assert.deepEqual(await next.read('13'),{});
 await next.edit('12','hero');
 assert.deepEqual(await next.read('12'),{cover:both.cover});
 await next.edit('12','cover');
 assert.deepEqual(await next.read('12'),{});
});
test('nested Steam cache and flat icon',async t=>{
 const root=await fs.mkdtemp(path.join(os.tmpdir(),'kc-'));
 t.after(()=>fs.rm(root,{recursive:true,force:true}));
 const dir=path.join(root,'appcache','librarycache');
 await fs.mkdir(path.join(dir,'123','hash'),{recursive:true});
 for(const name of ['123/hash/header.jpg','123_icon.png','123/hash/ignore.exe'])await fs.writeFile(path.join(dir,name),'');
 assert.equal(cachedArt(root,'123').length,2);
});
test('Steam fallback accepts HTTPS images for the requested game only',async()=>{
 const good='https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/12/hash/header.jpg';
 const request=async()=>({ok:true,json:async()=>({12:{data:{header_image:good,capsule_image:good.replace('.com/','.com.example.net/'),capsule_imagev5:good.replace('/12/','/123/')}}})});
 assert.deepEqual(await storeArt('12',request),[good]);
 assert.deepEqual(await storeArt('13',request),[]);
});
test('running status works independently of Discord',async t=>{
 t.mock.timers.enable({apis:['setTimeout']});
 let state=1;
 const statuses=[];
 const monitor=require('../src/session').monitor(a=>assert.equal(a,null),id=>statuses.push(id),async()=>state);
 await monitor.watch({id:'12',name:'test'});
 state=0;t.mock.timers.tick(10000);await Promise.resolve();
 assert.deepEqual(statuses,['12',null]);
});
