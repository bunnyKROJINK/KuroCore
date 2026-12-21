const test=require('node:test');
const assert=require('node:assert/strict');
const {EventEmitter}=require('node:events');
const {updates}=require('../src/updates');
function mock(auto=true){
 const u=new EventEmitter(),calls=[],events=[];
 u.checkForUpdates=async()=>{calls.push('check');u.emit('update-available',{version:'0.3.0',releaseNotes:'Новые профили'});return {}};
 u.downloadUpdate=async()=>{calls.push('download');u.emit('download-progress',{percent:45.7});u.emit('update-downloaded',{version:'0.3.0'})};
 u.quitAndInstall=()=>calls.push('install');
 const s=updates(u,'0.2.0',auto,x=>events.push(x),x=>calls.push(x));
 return {u,s,events,calls}
}
test('notes before download and explicit restart only',async()=>{
 const {u,s,calls,events}=mock();
 assert.equal(u.autoDownload,false);assert.equal(u.autoInstallOnAppQuit,false);
 assert.equal(u.allowDowngrade,false);assert.equal(u.allowPrerelease,false);
 await s.action('install');await s.action('download');
 assert.equal((await s.start()).notes,'Новые профили');
 await s.action('install');assert.deepEqual(calls,['check']);
 assert.equal((await s.action('download')).phase,'ready');
 assert.ok(events.some(e=>e.percent===46));assert.deepEqual(calls,['check','download']);
 await s.action('install');await s.action('install');assert.deepEqual(calls,['check','download','install'])
});
test('disabled auto check, manual check, error and retry',async()=>{
 const {u,s,calls}=mock(false);await s.start();assert.deepEqual(calls,[]);
 await s.action('toggle');assert.deepEqual(calls,[true]);
 u.checkForUpdates=async()=>{throw Error('offline')};
 assert.equal((await s.action('check')).phase,'error');
 u.checkForUpdates=async()=>{u.emit('update-not-available');return {}};
 assert.equal((await s.action('check')).phase,'current');
});
test('download error cannot trigger install',async()=>{
 const {u,s,calls}=mock();await s.start();
 u.downloadUpdate=async()=>{throw Error('checksum')};
 await s.action('download');assert.equal((await s.action('install')).phase,'error');
 assert.deepEqual(calls,['check']);
});
test('periodic checks respect preferences and optional download, without installing',async()=>{
 const {s,calls}=mock(false);
 await s.action('background');
 await s.start();assert.ok(!calls.includes('check'));
 await s.action('toggle');
 await s.start();await s.start();
 assert.equal((await s.action('state')).phase,'ready');
 assert.deepEqual(calls.filter(x=>typeof x==='string'),['check','download']);
});
