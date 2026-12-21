const test=require('node:test');
const assert=require('node:assert/strict');
const {activity,launch}=require('../src/session');
test('presence follows language, only shares active game and respects artwork setting',()=>{
 const g={id:'123',name:'Example',start:123456};
 assert.equal(activity('en',null,true).details,'Browsing the library');
 assert.equal(activity('ru',g,true).details,'Играет в Example через KuroCore');
 assert.equal(activity('en',g,true).timestamps.start,g.start);
 assert.match(activity('en',g,true).assets.large_image,/123\/header/);
 assert.doesNotMatch(activity('ru',g,false).assets.large_image,/steamstatic/);
});
test('launch validates app IDs before using the Steam protocol',async()=>{
 let urls=[];
 const shell={openExternal:async url=>urls.push(url)};
 assert.equal(await launch('4 -test',shell),false);
 assert.deepEqual(urls,[]);
});
