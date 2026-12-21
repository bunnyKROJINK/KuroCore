'use strict';
const net=require('node:net'),crypto=require('node:crypto');
let socket,timer;
function presence(id,notify){
 clearTimeout(timer);
 socket?.destroy();socket=null;
 if(!/^\d{17,20}$/.test(id)){notify('Отключено');return}
 function connect(i){
  if(i>=10){notify('Нет связи с Discord');timer=setTimeout(()=>connect(0),20000);return}
  const client=socket=net.createConnection('\\\\.\\pipe\\discord-ipc-'+i);
  let input=Buffer.alloc(0),ready=false;
  function send(op,data){
   const body=Buffer.from(JSON.stringify(data)),header=Buffer.alloc(8);
   header.writeUInt32LE(op);header.writeUInt32LE(body.length,4);
   client.write(Buffer.concat([header,body]));
  }
  client.setTimeout(4000,()=>client.destroy());
  client.on('connect',()=>send(0,{v:1,client_id:id}));
  client.on('data',data=>{
   if(socket!==client)return;
   input=Buffer.concat([input,data]);
   while(input.length>=8){
    const op=input.readUInt32LE(),len=input.readUInt32LE(4);
    if(len>1048576)return client.destroy();
    if(input.length<8+len)return;
    let msg;
    try{msg=JSON.parse(input.subarray(8,8+len).toString())}catch{return client.destroy()}
    input=input.subarray(8+len);
    if(op===3)send(4,msg);
    else if(op===2||msg.evt==='ERROR'){socket=null;client.destroy();notify('Проверьте Application ID');return}
    else if(msg.evt==='READY'){
     send(1,{cmd:'SET_ACTIVITY',args:{pid:process.pid,activity:{details:'В лаунчере KuroCore'}},nonce:crypto.randomUUID()});
    }else if(msg.cmd==='SET_ACTIVITY'){ready=true;client.setTimeout(0);notify('Подключено')}
   }
  });
  client.on('error',()=>client.destroy());
  client.on('close',()=>{if(client===socket)connect(ready?10:i+1)});
 }
 notify('Подключение…');connect(0);
}
module.exports={presence};
