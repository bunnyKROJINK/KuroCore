const test=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const {vdf,scan,cachedArt}=require('../src/steam');
test('Steam KeyValues paths, nested objects and escaped quotes',()=>{
 const t=vdf(String.raw`"LibraryFolders" { "0" { "path" "D:\\Steam Games" "apps" { "12" "384" } } "1" "E:\\Библиотека" } // comment
 "Name" "Hello \"world\""`);
 assert.equal(t.libraryfolders[0].path,'D:\\Steam Games');assert.equal(t.libraryfolders[1],'E:\\Библиотека');
 assert.equal(t.name,'Hello "world"');assert.deepEqual(vdf('"broken" {'),{});
});
test('multiple disks, recent sort, no placeholders, deduplication and invalid manifests',t=>{
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'kc-')),second=path.join(root,'another drive');
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 assert.deepEqual(scan(root),[]);
 function install(lib,id,last,flags=4){
  const dir=path.join(lib,'steamapps');
  fs.mkdirSync(path.join(dir,'common','app'+id),{recursive:true});
  fs.writeFileSync(path.join(dir,'appmanifest_'+id+'.acf'),`"AppState"{"appid" "${id}" "name" "Game ${id}" "installdir" "app${id}" "StateFlags" "${flags}" "LastPlayed" "${last}"}`);
 }
 install(root,23,0);install(root,5,1700000000);install(second,3,1710000000,6);install(second,4,0,1);install(second,23,0);install(second,228980,0);
 fs.writeFileSync(path.join(root,'steamapps','libraryfolders.vdf'),'"libraryfolders"{"1"{"path" '+JSON.stringify(second)+'}}');
 fs.writeFileSync(path.join(root,'steamapps','appmanifest_999.acf'),'invalid');
 assert.deepEqual(scan(root).map(g=>g.id),['3','5','23']);
 fs.rmSync(path.join(second,'steamapps','common','app3'),{recursive:true});
 assert.deepEqual(scan(root).map(g=>g.id),['5','23']);
});
test('old and new Steam artwork locations',t=>{
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'kc-')),d=path.join(root,'appcache','librarycache');
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 fs.mkdirSync(path.join(d,'7'),{recursive:true});
 for(const name of ['7/abcdef.jpg','7_library_hero.jpg','7/ignore.vdf','17_header.jpg'])fs.writeFileSync(path.join(d,name),'');
 assert.equal(cachedArt(root,'7').length,2);
});
