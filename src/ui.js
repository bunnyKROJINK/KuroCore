'use strict';
const $=id=>document.getElementById(id);
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const I={star:'M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z',play:'M6 3v18l15-9Z',gear:'M10 2h4l1 3 3 1 3-1 2 4-3 2v3l2 2-2 4-3-1-2 1-1 3h-4l-1-3-3-1-3 1-2-4 3-2v-3L1 9l2-4 3 1 3-1Z M15 12a3 3 0 1 0-6 0 3 3 0 1 0 6 0',repeat:'M20 5v6h-6M4 19v-6h6M4 9a8 8 0 0 1 15-1l1 3M4 13l1 3a8 8 0 0 0 15-1',search:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0m-2 5 7 7'};
function icon(k,filled=false){return `<svg viewBox="0 0 24 24" fill="${filled?'currentColor':'none'}" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="${I[k]}"/></svg>`}
const themes={
 'Nordic Frost':['#101e2c','#bbe6ff'],'Obsidian':['#0c0d12','#d7d4ee'],'Midnight Glass':['#0b1236','#92b7ff'],'Gothic Noir':['#240e1a','#ff98aa'],'Cyber Neon':['#10102b','#4ffbdd'],'Clean Light':['#e6f0fa','#84c9ff'],'Cozy Pastel':['#462f4a','#ffccda']
};
const defaults={layout:'cinema',clientId:'',discord:false,scale:100,shade:38,soft:3,wall:false,fit:true,theme:'Nordic Frost',blur:18,radius:21,alpha:9,motion:true,low:false,online:true,dynamic:false,accent:'',favorites:[],selected:'',backdrop:true};
let opt={...defaults};
try{Object.assign(opt,JSON.parse(localStorage.settings||'{}'))}catch{}
const layouts={classic:'Classic',shelf:'Shelf & Dock',bento:'Bento',cinema:'Cinema'};
const tabs={design:'Внешний вид',background:'Фон',effects:'Эффекты',steam:'Библиотека Steam',discord:'Discord',updates:'Обновления',about:'О программе'};
let games=[],root='',page='home',tab='design',filter='all',query='',timer,busy=false;
const cache=new Map(),session=new Map();
const current=()=>games.find(g=>g.id===opt.selected)||games[0];
const fav=g=>opt.favorites.includes(g.id);
const time=g=>session.get(g.id)||g.last;
const date=g=>session.has(g.id)?'Запрос отправлен в Steam':g.last?new Date(g.last*1000).toLocaleDateString('ru-RU',{day:'numeric',month:'short',year:'numeric'}):'Нет даты запуска';
const btn=(a,t,c='',title='')=>`<button data-a="${a}" class="${c}" title="${esc(title)}">${t}</button>`;
function toast(s){$('toast').textContent=s;clearTimeout(timer);timer=setTimeout(()=>$('toast').textContent='',3500)}
let lightCaption;
async function wallpaper(action){
 try{
  const url=await window.kuro.wallpaper(action);
  if(url===null)return;
  if(url)$('wall').src=url;else $('wall').removeAttribute('src');
  if(action!=='read')opt.wall=!!url;
  paint();
  if(page==='settings'&&tab==='background')draw(false);
 }catch{toast('Не удалось открыть обои. Выберите JPG или PNG до 24 МБ.')}
}
function hasWall(){return opt.wall&&$('wall').hasAttribute('src')}
function paint(){
 const [base,tone]=themes[opt.theme],d=document.documentElement;
 const light=opt.theme==='Clean Light';
 d.className=[light?'light':'',opt.low?'low':'',opt.low||!opt.motion?'still':''].join(' ');
 if(lightCaption!==light){lightCaption=light;window.kuro.caption?.(light)}
 $('wall').hidden=!hasWall();
 d.dataset.fit=opt.fit?'contain':'cover';
 d.style.setProperty('--size',(14*opt.scale/100)+'px');
 d.style.setProperty('--soft',(opt.low?0:opt.soft)+'px');
 d.style.setProperty('--shade',opt.shade+'%');
 d.style.colorScheme=light?'light':'dark';
 const dynamic=opt.dynamic&&current()?'hsl('+((Number(current().id)*137.508)%360)+' 80% 78%)':null;
 const accent=dynamic||opt.accent||tone;
 for(const [k,v] of Object.entries({base,tone:accent,text:light?'#173248':'#f1f8ff',alpha:opt.alpha+'%',radius:opt.radius+'px',blur:opt.blur+'px'}))d.style.setProperty('--'+k,v);
 localStorage.settings=JSON.stringify(opt);
}
const queue=[];let loads=0;
function requestArt(id){
 if(!cache.has(id)){
  cache.set(id,new Promise(resolve=>{queue.push(async()=>{try{resolve(await window.kuro.art(id))}catch{resolve({})}});pump()}));
 }
 return cache.get(id);
}
function pump(){while(loads<3&&queue.length){loads++;queue.shift()().finally(()=>{loads--;pump()})}}
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){observer.unobserve(e.target);loadImage(e.target)}}));
function images(){observer.disconnect();document.querySelectorAll('img[data-id]:not([src])').forEach(im=>observer.observe(im))}
async function loadImage(im){
 const {id,kind}=im.dataset,a=await requestArt(id);
 if(!im.isConnected)return;
 const urls=(kind==='hero'?[a.hero,a.header]:kind==='cover'?[a.cover]:[a.header,a.icon,a.cover]).filter(Boolean);
 if(opt.online){
  const files=kind==='hero'?['library_hero.jpg','header.jpg']:kind==='cover'?['library_600x900.jpg','header.jpg']:['header.jpg'];
  for(const name of files)urls.push('https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/'+id+'/'+name);
 }
 urls.push(...[a.header,a.cover,a.hero].filter(Boolean));
 const unique=[...new Set(urls)];
 im.onload=()=>{
  im.classList.add('ready');
  if(im.parentElement===$('scene')&&!opt.low&&opt.fit){
   const fill=new Image();fill.alt='';fill.className='ambient';fill.src=im.src;
   im.before(fill);
  }
 };
 im.onerror=()=>{if(unique.length&&im.isConnected)im.src=unique.shift();else if(im.parentElement?.classList.contains('cover'))im.parentElement.hidden=true;else im.remove()};
 im.onerror()
}
function img(g,kind='tile'){return `<img alt="" data-id="${g.id}" data-kind="${kind}" class="${kind==='hero'?'back':''}">`}
function game(g){return btn('game:'+g.id,`<span class="tile">${esc(g.name.slice(0,2))}${img(g)}</span><span class="copy"><strong>${esc(g.name)}</strong><small>${date(g)}</small></span>${fav(g)?icon('star',true):''}`,'game '+(g===current()?'selected':''),g.name)}
function sorted(){return games.slice().sort((a,b)=>time(b)-time(a)||a.name.localeCompare(b.name,'ru'))}
function toolbar(){return `<div class="toolbar"><div class="line">${[['all','Все'],['recent','Недавно'],['fav','Избранное']].map(([id,t])=>btn('filter:'+id,t,id===filter?'active':'')).join('')}</div><input id="query" type="search" value="${esc(query)}" placeholder="Поиск игры…" aria-label="Поиск игры"></div>`}
function rows(){
 const a=sorted().filter(g=>(filter==='all'||(filter==='fav'?fav(g):time(g)>0))&&g.name.toLowerCase().includes(query.trim().toLowerCase()));
 return a.map(game).join('')||'<p class="empty">'+(query?'Совпадений нет':filter==='fav'?'Добавьте игру в избранное кнопкой ☆':'Steam не сохранил даты запусков')+'</p>'
}
function library(){return '<section class="library pad panel">'+toolbar()+'<div class="list scroll" id="list">'+rows()+'</div></section>'}
function launchBtn(g){return btn('launch:'+g.id,icon('play',true)+'Играть','primary')}
function hero(g){
 return `<section class="hero ${opt.layout==='cinema'?'':'panel'}">${opt.layout!=='cinema'&&opt.backdrop?img(g,'hero'):''}<div class="chip"><i class="dot"></i>Steam　·　Установлено</div><h1>${esc(g.name)}</h1><div class="line">${launchBtn(g)}${btn('favorite',icon('star',fav(g)),'',fav(g)?'Убрать из избранного':'В избранное')}${btn('page:details','Об игре')}</div></section>`
}
function info(g){return `<section class="panel pad info scroll stack"><div class="cover">${img(g,'cover')}</div><h3>${esc(g.name)}</h3><div class="row"><small>Последний запуск</small>${date(g)}</div><div class="row"><small>Steam App ID</small>${g.id}</div></section>`}
const functions=['Бесконечное здоровье','Строительство без ресурсов','Всегда критический удар','Последователи не голодают'];
let status={mode:'checking'},pending=null,installing=false,reading=false;
function controls(g){
 if(g.id!=='1313140')return '<section id="mods" class="panel pad scroll"><p>Для этой игры читов нет.</p></section>';
 const live=status.mode==='live';
 const message=installing?'Установка…':pending?'Ждём подтверждения игры…':live?
  (status.mask?'Подключено  ·  Включено '+functions.filter((_,i)=>status.bits&(1<<i)).length+' из 4':'Загрузите сохранение') :
  ({checking:'Проверяем подключение…',absent:'Модуль не установлен',missing:'Не найдена папка игры',offline:'Нет связи с модулем. Запустите игру.'})[status.mode];
 return '<section id="mods" class="panel pad scroll"><div class="modhead"><h3>Читы</h3><span role="status">'+message+'</span>'+
 (status.mode==='absent'&&!installing?btn('install','Установить модуль','primary'):'')+'</div><div class="modgrid">'+
 functions.map((name,i)=>{
  const available=live&&!!(status.mask&(1<<i)),on=available&&!!(status.bits&(1<<i));
  const waiting=pending?.index===i;
  const label=waiting?'…':available?(on?'Вкл':'Выкл'):live&&status.mask?'Недоступно':'—';
  return '<div class="modrow"><span>'+name+'</span><small>'+label+'</small><button type="button" class="toggle '+(on?'active':'')+'" role="switch" aria-label="'+name+'" aria-checked="'+on+'" data-a="mod:'+i+'" '+(!available||pending?'disabled':'')+'></button></div>';
 }).join('')+'</div></section>';
}
function refreshPanel(){
 const el=$('mods');
 if(el&&current())el.outerHTML=controls(current());
}
async function poll(){
 if(reading||!$('mods')||current()?.id!=='1313140'||!window.kuro.mods)return;
 reading=true;
 try{
  const next=await window.kuro.mods();
  let changed=JSON.stringify(next)!==JSON.stringify(status);
  status=next;
  if(pending&&(status.session!==pending.session||pending.ack===status.ack||Date.now()>pending.until)){
   if(status.session!==pending.session||status.ack!==pending.ack||!!(status.bits&(1<<pending.index))!==pending.on)
    toast('Игра не подтвердила изменение');
   pending=null;changed=true;
  }
  if(changed)refreshPanel();
 }catch{status={mode:'offline'};pending=null;refreshPanel()}
 finally{reading=false}
}
async function toggleMod(index){
 if(pending||status.mode!=='live'||!(status.mask&(1<<index)))return;
 const cmd=pending={session:status.session,index,on:!(status.bits&(1<<index)),until:Date.now()+6500};
 refreshPanel();
 try{
  cmd.ack=await window.kuro.change(cmd.session,index,cmd.on);
  if(!cmd.ack)throw Error();
 }catch{pending=null;status={mode:'checking'};refreshPanel();toast('Нет подтверждения от игры')}
 poll();
}
let presenceText='Отключено';
function discord(){
 window.kuro.discord?.(opt.discord?opt.clientId:'');
}
window.kuro.presence?.(s=>{
 presenceText=s;
 if($('presence'))$('presence').textContent=s;
});
discord();
setInterval(poll,650);

function home(g){
 const h=hero(g),lib=controls(g),all=sorted();
 switch(opt.layout){
 case 'classic':return library()+h+info(g)+lib;
 case 'shelf':return '<section class="strip scroll">'+all.map(game).join('')+'</section>'+h+lib+'<div class="panel bottom">'+esc(g.name)+'<span class="muted"> · '+date(g)+'</span>'+btn('scan',icon('repeat')+'Обновить')+'</div>';
 case 'bento':return h+quick(all)+info(g)+lib;
 default:return '<aside class="rail panel scroll">'+all.map(game).join('')+btn('page:library',icon('search'),'','Вся библиотека')+'</aside>'+h+lib;
 }
}
function quick(all){return '<section class="quick panel pad stack scroll"><h3>Избранное</h3>'+(all.filter(fav).map(game).join('')||'<p>Нажмите звезду рядом с кнопкой «Играть», чтобы закрепить игру здесь.</p>')+'</section>'}
const row=(a,b,c)=>`<div class="row"><div><h3>${a}</h3><p>${b}</p></div>${c}</div>`;
const flag=(k,a,b)=>row(a,b,btn('flag:'+k,'','toggle '+(opt[k]?'active':''),a));
const range=(k,a,min,max)=>row(a,'',`<div class="line"><output id="v${k}">${opt[k]}</output><input aria-label="${a}" type="range" min="${min}" max="${max}" data-option="${k}" value="${opt[k]}"></div>`);
let updateState={current:'',phase:'idle',auto:true};
function updatePanel(popup=false){
 const u=updateState;
 const title={
  idle:'Проверить обновления',checking:'Ищем новую версию…',current:'Установлена последняя версия',
  available:'Доступна версия '+u.next,downloading:'Загрузка · '+u.percent+'%',
  ready:'Всё готово к установке',installing:'Перезапуск KuroCore…',
  error:'Не удалось получить обновление',dev:'Режим разработки'
 }[u.phase];
 const command={
  idle:['check','Проверить сейчас'],current:['check','Проверить снова'],
  available:['download','Скачать обновление'],ready:['install','Установить и перезапустить'],
  error:['check','Повторить проверку']
 }[u.phase];
 const detail=u.phase==='error'?'Проверьте доступ к GitHub и повторите попытку. Текущая версия остаётся на компьютере.':
  u.phase==='dev'?'Обновления доступны в установленной версии для Windows.':
  u.phase==='ready'?'KuroCore закроется для установки и откроется снова.':
  'Источник обновлений — GitHub Releases · bunnyKROJINK/KuroCore';
 return '<div class="updateCard"><small>KUROCORE　/　'+esc(u.current)+'</small><h2>'+esc(title)+'</h2><p>'+detail+'</p>'+
  (u.notes?'<div class="notes">'+esc(u.notes)+'</div>':'')+
  (u.phase==='downloading'?'<progress max="100" value="'+u.percent+'"></progress>':'')+
  '<div class="line">'+(command?btn('update:'+command[0],command[1],'primary'):'')+
  (popup?btn('later','Позже'):'')+'</div></div>'+
  (popup?'':row('Проверять при запуске','Загрузка и установка начинаются только по вашей команде.',btn('update:toggle','','toggle '+(u.auto?'active':''),'Проверять при запуске')))
}
function drawRight(){
 const u=updateState;
 const show=['available','ready','downloading'].includes(u.phase);
 $('right').innerHTML=(show?btn('showUpdate',u.phase==='ready'?'Установить':u.phase==='downloading'?u.percent+'%':'↑ '+esc(u.next),'primary'):'Steam · '+games.length)+btn('scan',icon('repeat'),'','Обновить библиотеку');
}
function receiveUpdate(u){
 const prompt=u.phase==='available'&&updateState.phase!=='available';
 updateState=u;
 document.querySelector('#brand small').textContent=u.current+'　/　ALPHA';
 drawRight();
 const dlg=$('updateDialog');
 const settings=page==='settings'&&tab==='updates';
 if(settings&&$('updatePage'))$('updatePage').innerHTML=updatePanel();
 if(dlg.open||prompt&&!settings){
   dlg.innerHTML=updatePanel(true);
   if(!dlg.open)dlg.showModal();
 }
}

function preferences(){
 let content;
 if(tab==='design'){
 const maps=['M2 4h16v48H2z M22 4h53v20H22z M22 28h53v24H22z M79 4h19v48H79z','M2 4h96v11H2z M2 19h30v24H2z M36 19h62v24H36z M2 47h96v5H2z','M2 4h44v21H2z M50 4h21v21H50z M75 4h23v48H75z M2 29h69v23H2z','M30 4h40v5H30z M3 14h6v32H3z M15 32h83v20H15z M15 17h36v9H15z'];
 content=range('scale','Масштаб интерфейса, %',75,125)+row('Размер по умолчанию','Ctrl + плюс или минус для изменения масштаба. Ctrl + 0 для сброса.',btn('normal','100%'))+'<h3>Расположение блоков</h3><div class="layouts">'+Object.entries(layouts).map(([k,v],i)=>btn('layout:'+k,`<svg viewBox="0 0 100 56"><path fill="currentColor" opacity=".8" d="${maps[i]}"/></svg>`+v,k===opt.layout?'active':'')).join('')+'</div><h3>Тема</h3><div class="swatches">'+Object.entries(themes).map(([n,[b,a]])=>btn('theme:'+n,`<span class="sample" style="background:${b}"><i style="background:${a}"></i><i style="background:${a}88"></i></span>`+n,n===opt.theme?'active':'')).join('')+'</div>'+flag('dynamic','Акцент игры','У каждой игры свой стабильный оттенок.')+row('Свой цвет','Выбор цвета отключит акцент игры.',`<input type="color" id="accent" value="${opt.accent||themes[opt.theme][1]}">`)+btn('reset','Вернуть стандартное оформление')
 }else if(tab==='background'){
 content='<h3>Обои</h3>'+row('Своё изображение','Локальная копия останется в профиле KuroCore. До 24 МБ.',
 '<div class="line">'+btn('pick','Выбрать файл','primary')+($('wall').hasAttribute('src')?btn('clear','Удалить копию'):'')+'</div>')+
 ($('wall').hasAttribute('src')?flag('wall','Показывать обои','В Cinema они заменяют фон игры.'):'')+
 range('soft','Размытие обоев, px',0,36)+range('shade','Затемнение цветом темы, %',0,95)+
 '<h3>Баннеры Steam</h3>'+flag('backdrop','Фон выбранной игры','Показывать иллюстрацию Steam в карточке игры или на фоне Cinema.')+
 flag('fit','Баннер целиком','Вписать изображение в окно. Если отключить, края будут обрезаны.')
 }else if(tab==='effects'){
 content=flag('low','Режим для слабых ПК','Отключает размытие, тени и анимацию.')+flag('motion','Плавные переходы','Действуют при выключенном лёгком режиме.')+range('blur','Размытие стекла',0,36)+range('alpha','Плотность стекла',3,35)+range('radius','Скругление панелей',0,35)
 }else if(tab==='steam'){
 content=row('Папка Steam',esc(root||'Папка не найдена'),btn('folder','Выбрать папку'))+row('Установлено приложений',games.length,btn('scan','Обновить список'))+flag('online','Загружать недостающие обложки','Если изображения нет в локальном кэше, KuroCore запросит его у Steam по идентификатору игры.')+row('Автоматическое обнаружение','Сбросить выбранный вручную путь.',btn('auto','Найти Steam'))
 }else if(tab==='discord'){
 content=row('Application ID','Публичный числовой идентификатор приложения Discord. Секреты и токены не нужны.',
 '<input type="text" inputmode="numeric" id="client" maxlength="20" placeholder="Application ID" value="'+esc(opt.clientId)+'">')+
 flag('discord','Показывать активность в Discord','Показывает только «В лаунчере KuroCore». Названия игр и читы остаются на компьютере.')+
 '<p id="presence">'+esc(presenceText)+'</p>'
 }else if(tab==='updates'){content='<div id="updatePage" style="margin-top:24px">'+updatePanel()+'</div>'}
 else content='<h3>KuroCore '+esc(updateState.current)+' · Windows x64</h3><p>Библиотека и запуск установленных игр Steam. Экспериментальный модуль для Cult of the Lamb.</p>';
 return '<div class="prefHead"><h2>Настройки</h2><div class="sections">'+Object.entries(tabs).map(([k,v])=>btn('tab:'+k,v,k===tab?'chosen':'')).join('')+'</div></div><article class="scroll">'+content+'</article>'
}
function scene(g){
 $('scene').innerHTML=g&&!hasWall()&&opt.backdrop&&page==='home'&&opt.layout==='cinema'?img(g,'hero'):'';
}
function selectGame(id){
 opt.selected=id;
 const g=current();
 if(page!=='home'){page='home';filter='all';query='';draw();return}
 paint();scene(g);
 status={mode:'checking'};refreshPanel();poll();
 document.querySelectorAll('.game').forEach(el=>el.classList.toggle('selected',el.dataset.a==='game:'+id));
 document.querySelector('.hero').outerHTML=hero(g);
 const details=document.querySelector('.info');
 if(details)details.outerHTML=info(g);
 const dock=document.querySelector('.bottom');
 if(dock){
  dock.firstChild.textContent=g.name;
  dock.querySelector('span').textContent=' · '+date(g);
 }
 images();
}
function draw(animate=true){
 paint();const g=current(),p=$('page');
 $('nav').innerHTML=[['home','Главная'],['library','Библиотека'],['settings',icon('gear')+'Настройки']].map(([k,n])=>btn('page:'+k,n,k===page?'active':'')).join('');
 drawRight();
 scene(g);
 p.className=(page==='home'&&g?opt.layout:page)+(animate?' arrive':'');
 if(page==='settings')p.innerHTML=preferences();
 else if(!g)p.innerHTML='<section class="panel stack empty"><h2>'+(root?'Установленные игры не найдены':'Где находится Steam?')+'</h2><p>Выберите папку Steam, внутри которой находится steamapps. Все подключённые библиотеки будут проверены автоматически.</p>'+btn('folder','Выбрать папку Steam','primary')+btn('scan','Повторить поиск')+'</section>';
 else if(page==='home'){status={mode:'checking'};p.innerHTML=home(g);poll()}
 else if(page==='library')p.innerHTML=library();
 else p.innerHTML='<section class="panel pad scroll"><div class="line">'+btn('page:home','← Назад')+launchBtn(g)+'</div><br><div class="line">'+info(g)+'<div class="stack"><h2>'+esc(g.name)+'</h2><p>Установлено через Steam</p>'+btn('favorite',fav(g)?'Убрать из избранного':'Добавить в избранное')+'</div></div></section>';
 images()
}
async function scan(mode){
 if(busy)return;busy=true;
 try{
  const result=await (mode==='folder'||mode==='auto'?window.kuro.folder(mode==='auto'):window.kuro.list());
  if(!result)return;if(result.error)return toast(result.error);
  games=result.games;root=result.root;cache.clear();draw();if(mode)toast('Найдено приложений: '+games.length)
 }catch{toast('Не удалось прочитать библиотеку Steam. Проверьте путь в настройках.')}finally{busy=false}
}
document.addEventListener('click',async e=>{
 const button=e.target.closest('[data-a]');if(!button)return;
 const [a,k]=button.dataset.a.split(':'),g=current();
 const top=document.querySelector('article')?.scrollTop||0;
 switch(a){
 case 'mod':return toggleMod(Number(k));
 case 'install':
  if(installing)return;
  installing=true;refreshPanel();
  try{const msg=await window.kuro.install();if(msg)toast(msg)}
  catch{toast('Не удалось установить модуль')}
  finally{installing=false;refreshPanel();poll()}
  return;
 case 'later':$('updateDialog').close();return;
 case 'showUpdate':$('updateDialog').innerHTML=updatePanel(true);$('updateDialog').showModal();return;
 case 'update':
  try{await window.kuro.update(k)}catch{toast('Не удалось выполнить действие')}
  return;
 case 'page':page=k;query='';filter='all';break;
 case 'game':return selectGame(k);
 case 'normal':opt.scale=100;break;
 case 'pick':case 'clear':return wallpaper(a);
 case 'favorite':opt.favorites=fav(g)?opt.favorites.filter(x=>x!==g.id):[...opt.favorites,g.id];break;
 case 'tab':tab=k;break;
 case 'filter':filter=k;break;
 case 'flag':
  if(k==='discord'&&!opt.discord&&!/^\d{17,20}$/.test(opt.clientId))return toast('Укажите числовой Application ID');
  opt[k]=!opt[k];if(k==='discord')discord();break;
 case 'theme':opt.theme=k;opt.accent='';opt.dynamic=false;break;
 case 'layout':opt.layout=k;break;
 case 'reset':opt={...defaults,discord:opt.discord,clientId:opt.clientId,selected:opt.selected,favorites:opt.favorites,online:opt.online};break;
 case 'folder':case 'auto':case 'scan':return scan(a);
 case 'launch':
  button.disabled=true;
  try{if(await window.kuro.run(k)){session.set(k,Math.floor(Date.now()/1000));toast('Запрос на запуск передан Steam')}else toast('Не удалось открыть Steam')}catch{toast('Ошибка запуска Steam')}finally{button.disabled=false}return;
 }
 const offsets=[...document.querySelectorAll('.rail,.list,.strip,.quick')].map(el=>[el.scrollLeft,el.scrollTop]);
 draw(['page','tab'].includes(a));
 if(a==='favorite')document.querySelectorAll('.rail,.list,.strip,.quick').forEach((el,i)=>el.scrollTo(...offsets[i]));
 if(page==='settings'&&!['page','tab'].includes(a))document.querySelector('article').scrollTop=top
});
document.addEventListener('input',e=>{
 const x=e.target;
 if(x.id==='client'){
  opt.clientId=x.value.replace(/[^0-9]/g,'');x.value=opt.clientId;
  if(opt.discord){opt.discord=false;discord();document.querySelector('[data-a="flag:discord"]').classList.remove('active')}
  paint();
 }
 if(x.id==='query'){query=x.value;$('list').innerHTML=rows();images()}
 if(x.dataset.option){opt[x.dataset.option]=Number(x.value);$('v'+x.dataset.option).textContent=x.value;paint()}
 if(x.id==='accent'){opt.accent=x.value;opt.dynamic=false;paint()}
});
document.addEventListener('change',e=>{if(e.target.id==='accent')draw(false)});
document.addEventListener('keydown',e=>{if($('updateDialog').open)return;if(e.key==='Escape'){page='home';draw()}if(e.ctrlKey&&e.key.toLowerCase()==='f'){e.preventDefault();if(!$('query')&&games.length){page='library';draw()}$('query')?.focus()}});
$('page').innerHTML='<div class="empty stack">Читаем библиотеку Steam…</div>';
document.addEventListener('keydown',e=>{
 if(!e.ctrlKey||!['+','=','-','0'].includes(e.key))return;
 e.preventDefault();
 opt.scale=e.key==='0'?100:Math.max(75,Math.min(125,opt.scale+(e.key==='-'?-5:5)));
 paint();
 const slider=document.querySelector('[data-option="scale"]');
 if(slider){slider.value=opt.scale;$('vscale').textContent=opt.scale}
});
async function start(){
 if(window.kuro.wallpaper)await wallpaper('read');
 await scan();
}
start();

window.kuro.onUpdate(receiveUpdate);
window.kuro.update('state').then(receiveUpdate);

function water(e){
 if(opt.low||!opt.motion||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const b=e.target.closest('button:not(:disabled),.modrow');
 if(!b)return;
 const r=b.getBoundingClientRect();
 b.style.setProperty('--x',e.clientX-r.left+'px');
 b.style.setProperty('--y',e.clientY-r.top+'px');
 if(e.type==='pointerdown'){
  const drop=document.createElement('i');
  drop.className='wave';
  drop.style.left=e.clientX-r.left+'px';drop.style.top=e.clientY-r.top+'px';
  b.append(drop);setTimeout(()=>drop.remove(),550);
 }
}
document.addEventListener('pointermove',water);
document.addEventListener('pointerdown',water);
