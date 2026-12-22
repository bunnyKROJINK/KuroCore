'use strict';
const icons={"arrow-left": "\n  <path d=\"m12 19-7-7 7-7\" />\n  <path d=\"M19 12H5\" />\n", "arrow-right": "\n  <path d=\"M5 12h14\" />\n  <path d=\"m12 5 7 7-7 7\" />\n", "search": "\n  <path d=\"m21 21-4.34-4.34\" />\n  <circle cx=\"11\" cy=\"11\" r=\"8\" />\n", "library": "\n  <path d=\"m16 6 4 14\" />\n  <path d=\"M12 6v14\" />\n  <path d=\"M8 8v12\" />\n  <path d=\"M4 4v16\" />\n", "settings": "\n  <path d=\"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915\" />\n  <circle cx=\"12\" cy=\"12\" r=\"3\" />\n", "home": "\n  <path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\" />\n  <path d=\"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\" />\n", "ellipsis": "\n  <circle cx=\"12\" cy=\"12\" r=\"1\" />\n  <circle cx=\"19\" cy=\"12\" r=\"1\" />\n  <circle cx=\"5\" cy=\"12\" r=\"1\" />\n", "play": "\n  <path d=\"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z\" />\n", "chevron-down": "\n  <path d=\"m6 9 6 6 6-6\" />\n", "chevron-right": "\n  <path d=\"m9 18 6-6-6-6\" />\n", "star": "\n  <path d=\"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z\" />\n", "arrow-down-up": "\n  <path d=\"m3 16 4 4 4-4\" />\n  <path d=\"M7 20V4\" />\n  <path d=\"m21 8-4-4-4 4\" />\n  <path d=\"M17 4v16\" />\n", "sliders-horizontal": "\n  <path d=\"M10 5H3\" />\n  <path d=\"M12 19H3\" />\n  <path d=\"M14 3v4\" />\n  <path d=\"M16 17v4\" />\n  <path d=\"M21 12h-9\" />\n  <path d=\"M21 19h-5\" />\n  <path d=\"M21 5h-7\" />\n  <path d=\"M8 10v4\" />\n  <path d=\"M8 12H3\" />\n", "keyboard": "\n  <path d=\"M10 8h.01\" />\n  <path d=\"M12 12h.01\" />\n  <path d=\"M14 8h.01\" />\n  <path d=\"M16 12h.01\" />\n  <path d=\"M18 8h.01\" />\n  <path d=\"M6 8h.01\" />\n  <path d=\"M7 16h10\" />\n  <path d=\"M8 12h.01\" />\n  <rect width=\"20\" height=\"16\" x=\"2\" y=\"4\" rx=\"2\" />\n", "clock-3": "\n  <circle cx=\"12\" cy=\"12\" r=\"10\" />\n  <path d=\"M12 6v6h4\" />\n", "circle-help": "\n  <circle cx=\"12\" cy=\"12\" r=\"10\" />\n  <path d=\"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5\" />\n  <path d=\"M12 17h.01\" />\n", "x": "\n  <path d=\"M18 6 6 18\" />\n  <path d=\"m6 6 12 12\" />\n", "check": "\n  <path d=\"M20 6 9 17l-5-5\" />\n", "gamepad-2": "\n  <line x1=\"6\" x2=\"10\" y1=\"11\" y2=\"11\" />\n  <line x1=\"8\" x2=\"8\" y1=\"9\" y2=\"13\" />\n  <line x1=\"15\" x2=\"15.01\" y1=\"12\" y2=\"12\" />\n  <line x1=\"18\" x2=\"18.01\" y1=\"10\" y2=\"10\" />\n  <path d=\"M17.32 5H6.68a4 4 0 0 0-3.978 3.59l-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258q-.01-.075-.017-.151A4 4 0 0 0 17.32 5\" />\n", "panels-top-left": "\n  <rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" />\n  <path d=\"M3 9h18\" />\n  <path d=\"M9 21V9\" />\n", "menu": "\n  <path d=\"M4 5h16\" />\n  <path d=\"M4 12h16\" />\n  <path d=\"M4 19h16\" />\n", "bell": "\n  <path d=\"M10.268 21a2 2 0 0 0 3.464 0\" />\n  <path d=\"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326\" />\n", "bell-ring": "\n  <path d=\"M10.268 21a2 2 0 0 0 3.464 0\" />\n  <path d=\"M22 8c0-2.3-.8-4.3-2-6\" />\n  <path d=\"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326\" />\n  <path d=\"M4 2C2.8 3.7 2 5.7 2 8\" />\n", "command": "\n  <path d=\"M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3\" />\n", "monitor": "\n  <rect width=\"20\" height=\"14\" x=\"2\" y=\"3\" rx=\"2\" />\n  <line x1=\"8\" x2=\"16\" y1=\"21\" y2=\"21\" />\n  <line x1=\"12\" x2=\"12\" y1=\"17\" y2=\"21\" />\n", "palette": "\n  <path d=\"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z\" />\n  <circle cx=\"13.5\" cy=\"6.5\" r=\".5\" fill=\"currentColor\" />\n  <circle cx=\"17.5\" cy=\"10.5\" r=\".5\" fill=\"currentColor\" />\n  <circle cx=\"6.5\" cy=\"12.5\" r=\".5\" fill=\"currentColor\" />\n  <circle cx=\"8.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\" />\n", "circle-minus": "\n  <circle cx=\"12\" cy=\"12\" r=\"10\" />\n  <path d=\"M8 12h8\" />\n", "minus": "\n  <path d=\"M5 12h14\" />\n", "square": "\n  <rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" />\n", "maximize-2": "\n  <path d=\"M15 3h6v6\" />\n  <path d=\"m21 3-7 7\" />\n  <path d=\"m3 21 7-7\" />\n  <path d=\"M9 21H3v-6\" />\n", "minimize-2": "\n  <path d=\"m14 10 7-7\" />\n  <path d=\"M20 10h-6V4\" />\n  <path d=\"m3 21 7-7\" />\n  <path d=\"M4 14h6v6\" />\n", "grip": "\n  <circle cx=\"12\" cy=\"5\" r=\"1\" />\n  <circle cx=\"19\" cy=\"5\" r=\"1\" />\n  <circle cx=\"5\" cy=\"5\" r=\"1\" />\n  <circle cx=\"12\" cy=\"12\" r=\"1\" />\n  <circle cx=\"19\" cy=\"12\" r=\"1\" />\n  <circle cx=\"5\" cy=\"12\" r=\"1\" />\n  <circle cx=\"12\" cy=\"19\" r=\"1\" />\n  <circle cx=\"19\" cy=\"19\" r=\"1\" />\n  <circle cx=\"5\" cy=\"19\" r=\"1\" />\n", "grid-2x2": "\n  <path d=\"M12 3v18\" />\n  <path d=\"M3 12h18\" />\n  <rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\" />\n", "list": "\n  <path d=\"M3 5h.01\" />\n  <path d=\"M3 12h.01\" />\n  <path d=\"M3 19h.01\" />\n  <path d=\"M8 5h13\" />\n  <path d=\"M8 12h13\" />\n  <path d=\"M8 19h13\" />\n", "rotate-ccw": "\n  <path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\" />\n  <path d=\"M3 3v5h5\" />\n", "external-link": "\n  <path d=\"M15 3h6v6\" />\n  <path d=\"M10 14 21 3\" />\n  <path d=\"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6\" />\n", "trash-2": "\n  <path d=\"M10 11v6\" />\n  <path d=\"M14 11v6\" />\n  <path d=\"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6\" />\n  <path d=\"M3 6h18\" />\n  <path d=\"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2\" />\n", "info": "\n  <circle cx=\"12\" cy=\"12\" r=\"10\" />\n  <path d=\"M12 16v-4\" />\n  <path d=\"M12 8h.01\" />\n"}, $=s=>document.querySelector(s), ico=n=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">'+icons[n]+'</svg>'
const logo='<svg viewBox="0 0 46 50" fill="currentColor"><path d="M1 8 11 15 23 0 35 15 45 8 42 27 36 31 37 19 23 11 9 19 10 31 4 27ZM13 21 23 15 33 21 33 31 23 37 13 31ZM4 32 21 42 21 50 5 41ZM42 32 25 42 25 50 41 41Z"/></svg>'
const art=`<svg id="flight" viewBox="0 0 350 190" fill="none" aria-hidden="true">
<defs><linearGradient id="ice" x1="0" x2="1" y2="1"><stop stop-color="#f5ffff"/><stop offset=".47" stop-color="#93ddff"/><stop offset="1" stop-color="#758bff"/></linearGradient><radialGradient id="aura"><stop stop-color="#70e0ff" stop-opacity=".49"/><stop offset="1" stop-color="#6b96ff" stop-opacity="0"/></radialGradient></defs>
<ellipse cx="224" cy="93" rx="190" ry="138" fill="url(#aura)"/>
<g stroke="#c4eeff" opacity=".32"><path d="M30 187 165 114M67 190 185 119M81 93 178 60M260 166l66-42"/><path d="M12 158 87 126M280 83l92-43" stroke-dasharray="14 12 3 6"/></g>
<g id="plane" stroke="#d7f6ff" stroke-width="1.25" stroke-linejoin="round"><path d="m110 85 175-56-65 129-36-46-28 23 4-35Z" fill="#7092df"/><path d="m110 85 175-56-125 71z" fill="url(#ice)"/><path d="M160 100 285 29 177 105l-21 30z" fill="#4180b9"/><path d="m177 105 108-76-65 129z" fill="url(#ice)"/><path d="m177 105-21 30 28-23z" fill="#b9eaff"/><path d="m220 158 8-61 57-68" opacity=".45"/></g>
<g fill="#e1fbff"><path id="spark" d="m95 45 1.8 7 6.2 2-6.2 1.5L95 62l-1.6-6.5L87 54l6.4-2z"/><use href="#spark" x="195" y="52"/><use href="#spark" x="33" y="102"/><circle cx="187" cy="29" r="2"/><circle cx="303" cy="131" r="1.6"/><circle cx="67" cy="100" r="1.5"/><circle cx="159" cy="157" r="2"/></g></svg>`
const themes={
 'Nordic Frost':['#101e2c','#bbe6ff'],'Obsidian':['#0c0d12','#d7d4ee'],'Midnight Glass':['#0b1236','#92b7ff'],'Gothic Noir':['#240e1a','#ff98aa'],'Cyber Neon':['#10102b','#4ffbdd'],'Clean Light':['#e6f0fa','#84c9ff'],'Cozy Pastel':['#462f4a','#ffccda']
};
const cache=new Map(),remote=new Map();
const queue=[];let loads=0;
function requestArt(id){
 if(!cache.has(id)){
  if(cache.size>=100)cache.delete(cache.keys().next().value);
  cache.set(id,new Promise(resolve=>{queue.push(async()=>{try{resolve(await window.kuro.art(id))}catch{resolve({})}});pump()}));
 }
 return cache.get(id);
}
function pump(){while(loads<3&&queue.length){loads++;queue.shift()().finally(()=>{loads--;pump()})}}
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){observer.unobserve(e.target);loadImage(e.target)}}));
function images(){observer.disconnect();document.querySelectorAll('img[data-id]:not([src]):not([data-failed])').forEach(im=>observer.observe(im))}
async function loadImage(im){
 const {id,kind}=im.dataset,a=await requestArt(id);
 if(!im.isConnected||im.dataset.loading)return;
 im.dataset.loading='1';
 const urls=(kind==='hero'?[a.hero]:kind==='cover'?[a.cover]:kind==='mini'?[a.icon,a.cover,a.header]:[a.custom?.hero,a.header,a.cover]).filter(Boolean);
 if(opt.online){
  const files=kind==='hero'?['library_hero.jpg','header.jpg']:['mini','cover'].includes(kind)?['library_600x900.jpg','header.jpg']:['header.jpg'];
  for(const name of files){
   urls.push('https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/'+id+'/'+name);
   urls.push('https://cdn.cloudflare.steamstatic.com/steam/apps/'+id+'/'+name);
  }
 }
 urls.push(...[a.header,a.cover,a.hero,a.icon].filter(Boolean));
 const unique=[...new Set(urls)];
 im.onload=()=>{
  im.classList.add('ready');
  if(im.parentElement?.id==='art'&&!opt.low&&opt.fit){
   const fill=new Image();fill.alt='';fill.className='ambient';fill.src=im.src;
   im.before(fill);
  }
 };
 let triedStore=false;
 im.onerror=async()=>{
  if(!im.isConnected)return;
  while(unique.length){
   const src=unique.shift();
   if(opt.online||src.startsWith('data:')){im.src=src;return}
  }
  if(!triedStore&&opt.online){
   triedStore=true;
   if(!remote.has(id))remote.set(id,window.kuro.onlineArt(id).catch(()=>[]));
   unique.push(...await remote.get(id));
   return im.onerror();
  }
  im.classList.remove('ready');im.removeAttribute('src');im.dataset.failed='1';
 };
 im.onerror()
}
function img(g,kind='tile'){return `<img alt="" data-id="${g.id}" data-kind="${kind}" class="${kind==='hero'?'back':''}">`}
const defaults={tray:false,hidden:[],order:[],sort:"recent",discord:false,lang:'ru',scale:100,shade:38,soft:3,wall:false,fit:true,theme:'Nordic Frost',blur:18,radius:19,alpha:8,motion:true,low:false,online:true,dynamic:false,accent:'',favorites:[],selected:'',backdrop:true,az:false};
let opt={...defaults};
try{Object.assign(opt,JSON.parse(localStorage.settings||'{}'))}catch{}
if(opt.az)opt.sort='az';delete opt.az;
delete opt.layout;delete opt.clientId;
const save=()=>{try{localStorage.settings=JSON.stringify(opt)}catch{}};
const t=(ru,en)=>opt.lang==='en'?en:ru;
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
let games=[],root='',page='game',tab='general',filter=0,back=[],forward=[],timer,busy=false,activity='',update={phase:'idle'},langSent='';
const current=()=>games.find(g=>g.id===opt.selected)||games[0];
const fav=g=>opt.favorites.includes(g.id);
const btn=(a,html,cls='',title='')=>`<button data-a="${a}" class="${cls}" ${title?'title="'+esc(title)+'" aria-label="'+esc(title)+'"':''}>${html}</button>`;
const circle=(a,n,title,c='')=>btn(a,ico(n),'round '+c,title);
function toast(text){$('#toast').textContent=text;clearTimeout(timer);timer=setTimeout(()=>$('#toast').textContent='',3500)}
function apply(){
 const light=opt.theme==='Clean Light',d=document.documentElement;
 const [base,color]=themes[opt.theme]||themes['Nordic Frost'];
 const tone=opt.dynamic&&current()?'hsl('+((Number(current().id)*137.508)%360)+' 80% 78%)':opt.accent||color;
 d.lang=opt.lang;d.style.colorScheme=light?'light':'dark';
 d.className=[light?'light':'',opt.low?'low':'',opt.low||!opt.motion?'still':'',opt.fit?'fit':''].join(' ');
 for(const [k,v] of Object.entries({base:opt.theme==='Nordic Frost'?'#0e131c':base,hi:tone,size:14*opt.scale/100+'px',blur:(opt.low?0:opt.blur)+'px',soft:(opt.low?0:opt.soft)+'px',shade:opt.shade+'%',curve:opt.radius+'px',density:opt.alpha+'%'}))d.style.setProperty('--'+k,v);
 $('#wall').hidden=!opt.wall||!$('#wall').hasAttribute('src');
 if(langSent!==opt.lang+light+opt.discord+opt.online){
  langSent=opt.lang+light+opt.discord+opt.online;
  window.kuro.caption(light,opt.lang);
  window.kuro.discord(opt.discord,opt.lang,opt.online);
 }
 save();
}
function snapshot(){return [page,opt.selected,tab,filter]}
function go(next,id=opt.selected,key='general'){
 if(page!==next||opt.selected!==id||next==='settings'&&key!==tab){
  back.push(snapshot());if(back.length>60)back.shift();forward=[];
 }else return;
 page=next;opt.selected=id;tab=key;render()
}
function move(left){
 const a=left?back:forward,b=left?forward:back;
 if(!a.length)return;b.push(snapshot());[page,opt.selected,tab,filter]=a.pop();render()
}
function header(){
 const history=(a,icon,title,arr)=>circle(a,icon,title,'hist').replace('<button',arr.length?'<button':'<button disabled');
 $('header').innerHTML=btn('game',logo+'KuroCore','',t('Главная','Home')).replace('<button','<button id="logo"')+
 history('prev','arrow-left',t('Назад','Back'),back)+history('next','arrow-right',t('Вперёд','Forward'),forward)+
 '<div id="center">'+circle('game','home',t('Главная','Home'),'pill')+'<label class="search">'+ico('search')+
 '<input id="q" type="search" placeholder="'+t('Поиск игр','Search games')+'" aria-label="'+t('Поиск игр','Search games')+'"></label><div id="results"></div></div>'+
 '<div id="tools"><button type="button" id="accountOpen" class="round" title="'+t('Профиль','Profile')+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="8" r="4"/><path d="M4 21q0-12 16-6l1 6"/></svg></button><span id="badge"></span>'+circle('settings:about','circle-help',t('О программе','About'))+circle('lib','library',t('Библиотека','Library'))+circle('settings:general','settings',t('Настройки','Settings'))+'</div>';
 badge()
}
function mini(g){return '<span class="mini">'+esc(g.name.slice(0,1))+img(g,'mini')+'</span>'}
function item(g){
 const more=circle('menu:'+g.id,'ellipsis',t('Меню · ','Menu · ')+g.name,'more');
 return '<div class="entry" data-group="'+(fav(g)?'fav':'all')+'" data-id="'+g.id+'" draggable="'+(opt.sort==='manual')+'">'+btn('select:'+g.id,mini(g)+'<span>'+esc(g.name)+'</span>','game '+(g===current()?'sel':''),g.name)+more+'</div>'
}
function search(v){
 const found=games.filter(g=>g.name.toLowerCase().includes(v.toLowerCase().trim()));
 $('#results').innerHTML=v.trim()?found.map(item).join('')||'<p style="padding:12px">'+t('Игры не найдены','No games found')+'</p>':'';
 images()
}
function sidebar(){
 const top=$('#games')?.scrollTop||0,g=current(),visible=ordered(games.filter(v=>!opt.hidden.includes(v.id))),favorites=visible.filter(fav),list=visible.filter(x=>!fav(x));
 if(opt.sort==='az')for(const group of [favorites,list])group.sort((a,b)=>a.name.localeCompare(b.name,opt.lang));
 const link=(a,n,label,on)=>btn(a,ico(n)+label,'link '+(on?'on':''));
 const signature=JSON.stringify([opt.lang,opt.sort,opt.order,opt.favorites,opt.hidden]);
 const existing=$('#games');
 if(existing&&existing.signature===signature&&existing.games===games){
  existing.querySelector('.sel')?.classList.remove('sel');
  if(g)existing.querySelector('[data-a="select:'+g.id+'"]')?.classList.add('sel');
  for(const el of existing.querySelectorAll('.link'))el.classList.toggle('on',el.dataset.a==='lib'?page==='lib':page==='settings'&&tab!=='keys');
  const currentPanel=$('#current');
  if(g&&currentPanel){
   if(currentPanel.querySelector('.more').dataset.a!=='menu:'+g.id){
    currentPanel.querySelector('.name').innerHTML=mini(g)+'<span>'+esc(g.name)+'</span>';
    currentPanel.querySelector('.more').dataset.a='menu:'+g.id;
   }
   for(const el of currentPanel.querySelectorAll('.link'))el.classList.toggle('on',el.dataset.a===page||el.dataset.a==='settings:keys'&&page==='settings'&&tab==='keys');
  }
  showRunning();return;
 }
 const panel=document.createElement('aside');
 panel.innerHTML=(g?'<div id="current"><div class="row"><div class="name">'+mini(g)+'<span>'+esc(g.name)+'</span></div>'+
 circle('menu:'+g.id,'ellipsis',t('Меню игры','Game menu'),'pill more')+circle('play','play',t('Играть','Play'),'blue')+'</div>'+
 link('game','sliders-horizontal',t('Модификации','Modifications'),page==='game')+
 link('settings:keys','keyboard',t('Горячие клавиши','Hotkeys'),page==='settings'&&tab==='keys')+
 link('info','info',t('Об игре','Game details'),page==='info')+'</div>':'')+
 '<div id="games">'+link('lib','library',t('Библиотека','Library'),page==='lib')+
 link('settings:general','settings',t('Настройки','Settings'),page==='settings'&&tab!=='keys')+
 (favorites.length?'<div class="section">'+ico('star')+t('Избранное','Favorites')+' · '+favorites.length+'</div>'+favorites.map(item).join(''):'')+
 '<div class="section">'+ico('gamepad-2')+t('Мои игры','My games')+' · '+list.length+circle('sort',opt.sort==='manual'?'grip':'arrow-down-up',t('Сортировка','Sort'),opt.sort!=='recent'?'yes':'')+'</div>'+list.map(item).join('')+'</div>';
 const old=$('#games'),next=panel.querySelector('#games');
 if(!old){$('aside').replaceChildren(...panel.childNodes)}
 else{
  const cur=$('#current'),fresh=panel.querySelector('#current');
  if(!fresh)cur?.remove();
  else if(!cur)$('aside').prepend(fresh);
  else if(cur.querySelector('.more').dataset.a!==fresh.querySelector('.more').dataset.a||cur.lang!==opt.lang)cur.replaceWith(fresh);
  else cur.querySelectorAll('.link').forEach((el,i)=>el.className=fresh.querySelectorAll('.link')[i].className);
  const rows=new Map([...old.querySelectorAll('.entry')].map(el=>[el.dataset.id,el]));
  for(const row of next.querySelectorAll('.entry')){
   const el=rows.get(row.dataset.id);
   if(el&&old.lang===opt.lang&&el.querySelector('.game').title===row.querySelector('.game').title){
    el.firstElementChild.className=row.firstElementChild.className;
    el.draggable=row.draggable;el.dataset.group=row.dataset.group;
    row.replaceWith(el);
   }
  }
  old.replaceChildren(...next.childNodes);
 }
 if($('#current'))$('#current').lang=opt.lang;
 $('#games').lang=opt.lang;$('#games').signature=signature;$('#games').games=games;
 $('#games').scrollTop=top;showRunning()
}
const hot=(title,desc,control='')=>'<div class="hot glass"><div><b>'+title+'</b>'+(desc?'<p>'+desc+'</p>':'')+'</div>'+control+'</div>';
function game(g){
 const stats=g.last?t('Последний запуск · ','Last played · ')+new Date(g.last*1000).toLocaleDateString(opt.lang==='ru'?'ru-RU':'en-US',{day:'numeric',month:'short',year:'numeric'}):t('Установлено в Steam','Installed via Steam');
 return (opt.backdrop&&$('#wall').hidden?'<div id="art">'+img(g,'hero')+'</div>':'')+
 '<div id="content"><div class="hero"><div id="cover">'+mini(g)+img(g,'cover')+'</div><div class="title"><h1>'+esc(g.name)+'</h1><div class="actions">'+
 btn('play',ico('play')+t('Играть','Play'),'play')+btn(page==='info'?'game':'info',page==='info'?t('Назад','Back'):t('Об игре','Game details'),'pill')+
 '</div></div><div><div class="meta">'+stats+'</div><div class="opts">'+
 circle('favorite','star',fav(g)?t('Убрать из избранного','Unfavorite'):t('В избранное','Favorite'),'pill '+(fav(g)?'yes':''))+
 circle('settings:keys','keyboard',t('Горячие клавиши','Hotkeys'),'pill')+circle('settings:general','settings',t('Настройки','Settings'),'pill')+'</div></div></div>'+
 (page==='info'?'<div class="details">'+hot('Steam · '+g.id,stats,ico('clock-3'))+hot(t('Модификации','Modifications'),t('Для этой игры нет модов','No mods for this game'),btn('game',t('К игре','Back to game'),'pill'))+'</div>':
 '<section class="notice">'+art+'<h2>'+t('Для этой игры нет модов','No mods for this game')+'</h2></section>')+'</div>'
}
function library(){
 const list=filter===3?games.filter(g=>opt.hidden.includes(g.id)):filter===2?games.filter(fav):filter===1?games.filter(g=>g.last).slice(0,10):games;
 return '<div class="sheet"><div class="row"><h1>'+t('Библиотека','Library')+'</h1>'+circle('scan','rotate-ccw',t('Обновить','Refresh'),'pill')+'</div><div class="nav">'+
 [t('Все','All'),t('Недавно','Recent'),t('Избранное','Favorites'),t('Скрытые','Hidden')].map((n,i)=>btn('filter:'+i,n,filter===i?'on':'')).join('')+'</div><div class="grid">'+
 (list.map(g=>'<div class="card">'+btn('select:'+g.id,'<div class="tile">'+img(g)+'</div><b>'+esc(g.name)+'</b>','glass',g.name)+circle('menu:'+g.id,'ellipsis',t('Меню','Menu'),'more')+'</div>').join('')||
 '<p>'+t('В списке нет игр','No games in this list')+'</p>')+'</div></div>'
}
function sw(action,label,on){
 return btn(action,'','switch '+(on?'on':''),label).replace('<button','<button role="switch" aria-checked="'+!!on+'"')
}
const flag=(k,n,d='')=>hot(n,d,sw('flag:'+k,n,opt[k]));
const range=(k,n,min,max,suffix='')=>hot(n,'',`<label class="row"><output>${opt[k]}${suffix}</output><input aria-label="${n}" data-k="${k}" data-unit="${suffix}" type="range" min="${min}" max="${max}" value="${opt[k]}"></label>`);
function badge(){
 if(!$('#badge'))return;
 const u=update;
 $('#badge').innerHTML=['ready','available','downloading'].includes(u.phase)?btn('settings:updates',u.phase==='downloading'?u.percent+'%':u.phase==='ready'?t('Установить','Install'):'↑ '+esc(u.next),'blue'):''
}
function updates(){
 const u=update,phase=u.phase;
 const text={idle:t('Проверить обновления','Check for updates'),checking:t('Идёт проверка…','Checking…'),current:t('Установлена последняя версия','You’re up to date'),available:t('Доступно обновление','Update available'),downloading:t('Загрузка','Downloading')+' '+u.percent+'%',ready:t('Готово к установке','Ready to install'),installing:t('Установка…','Installing…'),error:t('Не удалось получить обновление','Update failed'),dev:t('Режим разработки','Development build')};
 const action={idle:'check',error:'check',current:'check',available:'download',ready:'install'}[phase];
 const name={check:t('Проверить сейчас','Check now'),download:t('Скачать','Download'),install:t('Установить и перезапустить','Install and restart')}[action];
 return hot(text[phase]+' '+esc(u.next||''),'KuroCore '+esc(u.current||''),action?btn('update:'+action,name,'blue'):'')+
 (u.notes?'<div class="notes glass">'+esc(u.notes)+'</div>':'')+
 hot(t('Фоновая проверка','Check in background'),t('При запуске и каждые 30 минут.','On start and every 30 minutes.'),sw('update:toggle',t('Проверка','Check'),u.auto))+
 hot(t('Автоматическая загрузка','Automatic downloads'),t('Установка только после подтверждения.','Installation requires confirmation.'),sw('update:background',t('Загрузка','Download'),u.background))
}
function receive(u){
 const changed=u.phase!==update.phase;update=u;badge();
 if($('#updates'))$('#updates').innerHTML=updates();
 else if(changed&&['available','ready'].includes(u.phase))toast(u.phase==='available'?t('Доступна новая версия KuroCore','KuroCore update available'):t('Обновление готово к установке','Update ready to install'))
}
function settings(){
 const tabs={general:t('Общие','General'),design:t('Внешний вид','Appearance'),effects:t('Эффекты','Effects'),steam:t('Библиотека','Library'),keys:t('Горячие клавиши','Hotkeys'),updates:t('Обновления','Updates'),about:t('О программе','About')};
 let content='';
 if(tab==='general')content=hot(t('Язык','Language'),t('Для интерфейса и статуса Discord','Interface and Discord activity'),'<div class="row">'+btn('lang:ru','Русский',opt.lang==='ru'?'blue':'pill')+btn('lang:en','English',opt.lang==='en'?'blue':'pill')+'</div>')+
 flag('tray',t('Сворачивать в трей при запуске игры','Minimize to tray on launch'))+
 flag('discord',t('Активность в Discord','Discord Rich Presence'),t('Показывать KuroCore, название запущенной через него игры и время сессии.','Show KuroCore, the game launched from it and session time.'))+'<p class="sub" id="presence">'+presenceText()+'</p>';
 if(tab==='keys')content=hot(t('Горячие клавиши не назначены','No hotkeys assigned'),t('Назначения появятся вместе с игровыми функциями. По умолчанию клавиши будут свободны.','Assignments will become available with game features. All shortcuts will be optional.'),ico('keyboard'));
 if(tab==='design')content='<div class="themes">'+Object.entries(themes).map(([name,[base,accent]])=>btn('theme:'+name,'<span style="background:'+base+';color:'+accent+'">'+logo+'</span>'+name+(opt.theme===name?ico('check'):''),'glass '+(opt.theme===name?'chosen':''))).join('')+'</div>'+
 range('scale',t('Масштаб интерфейса','Interface scale'),75,125,'%')+
 flag('dynamic',t('Акцент игры','Game accent'))+hot(t('Свой цвет','Custom accent'),'',`<input type="color" aria-label="Accent" id="accent" value="${opt.accent||themes[opt.theme][1]}">`)+
 hot(t('Обои','Wallpaper'),t('Локальная копия · до 24 МБ','Local copy · up to 24 MB'),'<div class="row">'+btn('pick',t('Выбрать','Choose'),'pill')+($('#wall').hasAttribute('src')?btn('clear',t('Удалить копию','Remove copy'),'pill'):'')+'</div>')+
 ($('#wall').hasAttribute('src')?flag('wall',t('Показывать обои','Show wallpaper'))+range('soft',t('Размытие обоев','Wallpaper blur'),0,36)+range('shade',t('Затемнение','Shading'),0,95,'%'):'')+
 flag('backdrop',t('Баннер игры','Game banner'))+flag('fit',t('Вписать баннер целиком','Fit full banner'))+btn('reset',t('Сбросить внешний вид','Reset appearance'),'pill');
 if(tab==='effects')content=flag('low',t('Режим для слабых ПК','Performance mode'),t('Отключает размытие, анимации и тени.','Disables blur, motion and shadows.'))+flag('motion',t('Анимации и блики','Motion and highlights'))+range('blur',t('Размытие стекла','Glass blur'),0,36)+range('alpha',t('Плотность стекла','Glass opacity'),3,35,'%')+range('radius',t('Скругление','Corner radius'),0,35);
 if(tab==='steam')content=hot(t('Папка Steam','Steam folder'),esc(root||t('Не найдена','Not found')),btn('folder',t('Выбрать папку','Select folder'),'pill'))+hot(t('Установленные приложения','Installed applications'),games.length,btn('scan',t('Обновить список','Refresh'),'pill'))+flag('online',t('Изображения из Steam','Steam artwork'),t('Запрашивать недостающие обложки по ID игры.','Fetch missing artwork using Steam app IDs.'))+btn('auto',t('Найти Steam автоматически','Detect Steam automatically'),'pill');
 if(tab==='updates')content='<div id="updates">'+updates()+'</div>';
 if(tab==='about')content=hot('KuroCore '+esc(update.current||'')+' · Alpha',t('Windows x64 · Библиотека и запуск игр Steam. Игровые модификации пока недоступны.','Windows x64 · Steam library and game launching. No game modifications are available yet.'),logo)+hot(t('Исходный код','Source code'),'github.com/bunnyKROJINK/KuroCore',btn('github','GitHub '+ico('external-link'),'pill'))+hot(t('Шрифт и значки','Font and icons'),'Inter · Lucide');
 return '<div class="sheet"><h1>'+t('Настройки','Settings')+'</h1><div class="nav">'+Object.entries(tabs).map(([k,n])=>btn('settings:'+k,n,k===tab?'on':'')).join('')+'</div>'+content+'</div>'
}
function presenceText(){
 if(!opt.discord)return '';
 const words={connected:t('Подключено','Connected'),error:t('Discord отклонил запрос','Discord rejected the request'),offline:t('Нет связи с Discord','Discord is offline')};
 return words[activity]||t('Подключение…','Connecting…')
}
let running=null,anchor=null;
const menu=document.createElement('div');
menu.id='popup';menu.hidden=true;document.body.append(menu);
function closeMenu(focus=false){
 menu.hidden=true;menu.replaceChildren();
 if(focus)anchor?.focus({preventScroll:true});
 anchor=null;
}
function popup(g,target,x,y){
 if(anchor===target&&!menu.hidden){closeMenu();return}
 anchor=target;
 const r=target.getBoundingClientRect();
 const hidden=opt.hidden.includes(g.id);
 const action=(cmd,icon,label)=>btn(cmd+':'+g.id,ico(icon)+label,'link');
 menu.innerHTML='<div class="preview">'+img(g,'hero')+mini(g)+'<b>'+esc(g.name)+'</b>'+circle('play:'+g.id,'play',t('Играть','Play'),'blue')+'</div>'+
 action('favorite','star',fav(g)?t('Убрать из избранного','Unfavorite'):t('В избранное','Favorite'))+
 action('artwork','palette',t('Обложка и баннер','Cover and banner'))+
 action('directory','grid-2x2',t('Открыть папку игры','Open game folder'))+
 action('store','external-link',t('Страница Steam','Steam store page'))+
 action('hide',hidden?'check':'circle-minus',hidden?t('Вернуть в боковую панель','Show in sidebar'):t('Скрыть из боковой панели','Hide from sidebar'));
 menu.hidden=false;
 menu.style.left=Math.max(8,Math.min(x??r.right+8,innerWidth-menu.offsetWidth-8))+'px';
 menu.style.top=Math.max(8,Math.min(y??r.top,innerHeight-menu.offsetHeight-8))+'px';
 images();showRunning();
 menu.querySelector('button:not(:disabled)')?.focus({preventScroll:true})
}
window.addEventListener('resize',()=>closeMenu());
document.addEventListener('scroll',e=>{if(!menu.hidden&&!menu.contains(e.target))closeMenu()},true);
document.addEventListener('contextmenu',e=>{
 const target=e.target.closest('[data-a^="select:"],.more,#current .name,#cover');
 if(!target)return;
 const g=games.find(v=>v.id===target.dataset.a?.split(':')[1])||current();
 if(g){e.preventDefault();popup(g,target,e.clientX,e.clientY)}
});
function showRunning(){
 for(const button of document.querySelectorAll('[data-a="play"],[data-a^="play:"]')){
  const id=button.dataset.a.split(':')[1]||opt.selected;
  const active=!!running&&running===id;
  const label=active?t('Игра запущена','Running'):t('Играть','Play');
  button.disabled=active;
  button.title=label;button.setAttribute('aria-label',label);
  button.innerHTML=ico(active?'check':'play')+(button.classList.contains('play')?label:'');
 }
}
window.kuro.running(id=>{running=id;showRunning()});
const editor=document.createElement('dialog');
editor.id='editor';editor.setAttribute('aria-labelledby','art-title');document.body.append(editor);
async function edit(g){
 const data=await requestArt(g.id);
 const block=(kind,title)=>'<section><b>'+title+'</b><div class="sample sample-'+kind+'">'+img(g,kind)+'</div>'+
 btn('pickart:'+kind,t('Выбрать файл','Choose file'),'blue')+
 (data.custom?.[kind]?btn('resetart:'+kind,t('Вернуть из Steam','Restore Steam image'),'pill'):'')+'</section>';
 editor.dataset.game=g.id;
 editor.innerHTML='<div class="row"><h2 id="art-title">'+esc(g.name)+'</h2>'+circle('dismiss','x',t('Закрыть','Close'))+'</div>'+
 '<div class="samples">'+block('cover',t('Обложка','Cover'))+block('hero',t('Баннер','Banner'))+'</div>'+
 '<p class="sub">'+t('PNG или JPEG · до 24 МБ. Копии хранятся в KuroCore.','PNG or JPEG · up to 24 MB. Copies stay in KuroCore.')+'</p>'+
 ((!opt.backdrop||opt.wall)?'<p>'+t('Чтобы видеть баннер на странице игры, включите баннеры и отключите обои в настройках.','Enable banners and turn off wallpaper to see the banner on the game page.')+'</p>':'')+'<p role="alert"></p>';
 if(!editor.open)editor.showModal();
 images()
}
async function changeArt(kind,reset){
 const id=editor.dataset.game,g=games.find(v=>v.id===id);
 if(!g||editor.hasAttribute('inert'))return;
 editor.inert=true;
 try{
  if(!await window.kuro.editArt(id,kind,reset))return;
  cache.delete(id);
  for(const im of document.querySelectorAll('img[data-id="'+id+'"]')){
   if(editor.contains(im))continue;
   im.parentElement.querySelector('.ambient')?.remove();
   im.outerHTML=img(g,im.dataset.kind);
  }
  images();
  if(editor.open){editor.inert=false;await edit(g)}
 }catch{editor.querySelector('[role=alert]').textContent=t('Не удалось сохранить. Выберите PNG или JPEG до 24 МБ.','Could not save. Choose a PNG or JPEG up to 24 MB.')}
 finally{editor.inert=false}
}
function reorder(id,other){
 const order=ordered(games).map(g=>g.id);
 const index=order.indexOf(other);
 if(index<0||!order.includes(id)||id===other)return;
 order.splice(order.indexOf(id),1);order.splice(index,0,id);
 opt.order=order;save();sidebar();images();
}
function ordered(list){
 if(opt.sort!=='manual')return list;
 const rank=new Map(opt.order.map((id,i)=>[id,i]));
 return [...list].sort((a,b)=>(rank.get(a.id)??Infinity)-(rank.get(b.id)??Infinity));
}
let dragged;
document.addEventListener('dragstart',e=>{
 const row=e.target.closest('#games .entry');
 if(!row||opt.sort!=='manual'){e.preventDefault();return}
 dragged=row; e.dataTransfer.setData('text/plain',row.dataset.id);
});
document.addEventListener('dragover',e=>{
 const row=e.target.closest('#games .entry');
 if(dragged&&row&&row.dataset.group===dragged.dataset.group){e.preventDefault();row.classList.add('drop')}
});
document.addEventListener('dragleave',e=>e.target.closest('.entry')?.classList.remove('drop'));
document.addEventListener('drop',e=>{
 const row=e.target.closest('#games .entry');
 if(dragged&&row&&row.dataset.group===dragged.dataset.group){
  e.preventDefault();const id=dragged.dataset.id;dragged=null;
  row.classList.remove('drop');reorder(id,row.dataset.id)
 }
});
document.addEventListener('dragend',()=>{dragged=null;document.querySelectorAll('.drop').forEach(el=>el.classList.remove('drop'))});

// Animate navigation only. Leave scroll, sidebars and in-place edits alone.
const transitions=new WeakMap();
function enterPage(el){
 if(!el)return;
 transitions.get(el)?.cancel();
 if(!opt.motion||opt.low||matchMedia('(prefers-reduced-motion: reduce)').matches||!el.animate)return;
 transitions.set(el,el.animate([{opacity:.42},{opacity:1}],{duration:225,easing:'cubic-bezier(.2,.7,.25,1)'}));
}
function render(keep=false){
 const main=$('main'),y=keep?main.scrollTop:0;
 apply();
 if(!$('header').children.length||$('header').lang!==opt.lang){header();$('header').lang=opt.lang}
 $('[data-a=prev]').disabled=!back.length;$('[data-a=next]').disabled=!forward.length;
 sidebar();
 const previous=$('#art'),focus=document.activeElement?.dataset.a;
 const oldCover=$('#cover');
 const g=current();
 main.classList.remove('scrolled');
 main.innerHTML=page==='settings'?settings():!g?'<div class="sheet">'+hot(t('Игры Steam не найдены','No Steam games found'),t('Выберите папку Steam с каталогом steamapps.','Choose the Steam folder containing steamapps.'),btn('folder',t('Выбрать папку','Select folder'),'blue'))+'</div>':page==='lib'?library():game(g);
 if(previous&&$('#art')){
  if(previous.querySelector('.back')?.dataset.id===opt.selected)$('#art').replaceWith(previous);
  else if(previous.querySelector('.back.ready')&&!opt.low&&opt.motion){
   previous.removeAttribute('id');previous.className='outgoing';
   main.prepend(previous);setTimeout(()=>previous.remove(),350)
  }
 }
 if(oldCover&&$('#cover')&&oldCover.querySelector('img')?.dataset.id===opt.selected)$('#cover').replaceWith(oldCover);
 if(focus)main.querySelector('[data-a="'+CSS.escape(focus)+'"]')?.focus({preventScroll:true});
 const route=[page,page==='settings'?tab:page==='lib'?filter:g?.id].join('/');
 if(main.dataset.route && main.dataset.route!==route)enterPage(main);
 main.dataset.route=route;
 showRunning();images();main.scrollTop=y;$('.nav .on')?.scrollIntoView({block:'nearest',inline:'nearest'});main.scrollTop=y
}
async function scan(mode){
 if(busy)return;busy=true;
 try{
  const result=await (mode==='folder'||mode==='auto'?window.kuro.folder(mode==='auto'):window.kuro.list());
  if(!result)return;
  if(result.error) return toast(t('В папке нет steamapps','Missing steamapps folder'));
  running=result.running;games=result.games;root=result.root;cache.clear();remote.clear();
  document.querySelectorAll('img[data-id]').forEach(im=>im.outerHTML=img({id:im.dataset.id},im.dataset.kind));
  $('#art .ambient')?.remove();opt.selected=current()?.id||'';render();
  if(mode)toast(t('Найдено приложений · ','Apps found · ')+games.length)
 }catch(e){toast(t('Не удалось загрузить библиотеку Steam','Could not load Steam library'));console.error(e)}finally{busy=false}
}
async function wallpaper(cmd){
 try{
  const url=await window.kuro.wallpaper(cmd);
  if(url===null)return;
  if(url)$('#wall').src=url;else $('#wall').removeAttribute('src');
  if(cmd!=='read'){opt.wall=!!url;render(true)}
 }catch{toast(t('Не удалось открыть изображение','Cannot load wallpaper'))}
}
document.addEventListener('click',async e=>{
 const button=e.target.closest('button[data-a]');
 if(!e.target.closest('#center'))$('#results').innerHTML='';
 if(!button)return;
 const [a,k]=button.dataset.a.split(':'),g=games.find(v=>v.id===k)||current();
 if(a==='menu')return popup(g,button);
 closeMenu();
 switch(a){
 case 'select':$('#q').value='';search('');return go('game',k);
 case 'dismiss':return editor.close();
 case 'pickart':case 'resetart':return changeArt(k,a==='resetart');
 case 'artwork':return edit(g);
 case 'directory':case 'store':
  try{if(!await window.kuro.openGame(g.id,a==='store'))throw Error()}catch{toast(t('Не удалось открыть','Could not open'))}
  return;
 case 'hide':
  opt.hidden=opt.hidden.includes(k)?opt.hidden.filter(id=>id!==k):[...opt.hidden,k];
  if(page==='lib'&&filter===3)render(true);else{save();sidebar();images()}
  return;
 case 'game':case 'lib':case 'info':case 'settings':return go(a,opt.selected,k);
 case 'next':case 'prev':return move(a==='prev');
 case 'scan':case 'folder':case 'auto':return scan(a);
 case 'clear':case 'pick':return wallpaper(a);
 case 'favorite':opt.favorites=fav(g)?opt.favorites.filter(i=>i!==g.id):[...opt.favorites,g.id];
  if(page==='lib'&&filter===2)return render(true);
  save();sidebar();images();
  if(current()===g&&$('.opts')){
   const star=$('.opts button');star.classList.toggle('yes',fav(g));
   star.title=fav(g)?t('Убрать из избранного','Unfavorite'):t('В избранное','Favorite');
   star.setAttribute('aria-label',star.title);
  }
  return;
 case 'sort':
  opt.sort={recent:'az',az:'manual',manual:'recent'}[opt.sort];
  toast({recent:t('По последнему запуску','Most recent'),az:t('По алфавиту','Alphabetical'),manual:t('Ручной порядок · перетаскивайте игры внутри группы','Manual · drag within each group')}[opt.sort]);
  save();sidebar();images();return;
 case 'lang':opt.lang=k;break;
 case 'filter':filter=Number(k);break;
 case 'flag':
  opt[k]=!opt[k];apply();button.classList.toggle('on',opt[k]);button.setAttribute('aria-checked',opt[k]);
  if(k==='discord')$('#presence').textContent=presenceText();
  if(k==='online'){
   if(!opt.online)remote.clear();
   document.querySelectorAll('img[data-id]').forEach(im=>im.outerHTML=img({id:im.dataset.id},im.dataset.kind));images();
  }
  return;
 case 'theme':opt.theme=k;opt.dynamic=false;opt.accent='';break;
 case 'reset':for(const option of ['theme','dynamic','accent','scale','blur','alpha','radius','fit','wall','backdrop','shade','soft'])opt[option]=defaults[option];break;
 case 'github':return window.kuro.github();
 case 'update':try{await window.kuro.update(k)}catch{toast(t('Ошибка обновления','Update failed'))}return;
 case 'play':
  button.disabled=true;
  try{if(!await window.kuro.run(g.id,opt.tray))throw Error()}catch{toast(t('Не удалось открыть Steam','Could not open Steam'))}finally{button.disabled=running===g.id}
  return;
 }
 render(page==='settings')
});
document.addEventListener('input',e=>{
 const x=e.target;
 if(x.id==='q')search(x.value);
 if(x.dataset.k){opt[x.dataset.k]=Number(x.value);x.previousElementSibling.value=x.value+x.dataset.unit;apply()}
 if(x.id==='accent'){opt.accent=x.value;opt.dynamic=false;apply()}
});
document.addEventListener('change',e=>{if(e.target.id==='accent')render(true)});
document.addEventListener('keydown',e=>{
 if(editor.open||document.getElementById('accountLayer')?.open)return;
 if(e.key==='Escape'&&!menu.hidden){closeMenu(true);return}
 if(e.key==='Escape') {if($('#q').value){$('#q').value='';search('')}else move(true)}
 if(e.key==='Enter'&&e.target.id==='q')$('#results button')?.click();
 if(e.ctrlKey&&e.code==='KeyF')$('#q').focus();
 if(e.ctrlKey&&['+','=','-','0'].includes(e.key)){
  e.preventDefault();opt.scale=e.key==='0'?100:Math.max(75,Math.min(125,opt.scale+(e.key==='-'?-5:5)));render(true)
 }
});
window.kuro.presence(s=>{activity=s;if($('#presence'))$('#presence').textContent=presenceText()});
window.kuro.onUpdate(receive);
window.kuro.update('state').then(receive);
wallpaper('read').then(()=>scan());
document.addEventListener('pointerdown',e=>{
 if(!e.target.closest('#center')&&!menu.contains(e.target))$('#results').innerHTML=''
 if(!menu.hidden&&!menu.contains(e.target)&&!anchor?.contains(e.target))closeMenu();
 const b=e.target.closest('button');if(!b||!opt.motion||opt.low)return
 let r=b.getBoundingClientRect(),w=document.createElement('i');w.className='wave';w.style.left=e.clientX-r.left+'px';w.style.top=e.clientY-r.top+'px';b.append(w);setTimeout(()=>w.remove(),560)
})
document.addEventListener('pointermove',e=>{
 let b=e.target.closest('button');if(!b||!opt.motion||opt.low)return
 let r=b.getBoundingClientRect();b.style.setProperty('--x',e.clientX-r.left+'px');b.style.setProperty('--y',e.clientY-r.top+'px')
})
$('main').addEventListener('scroll',()=>{
 const main=$('main'),hero=$('.hero');
 if(!hero)return;
 const compact=main.scrollTop>22;
 if(compact===main.classList.contains('scrolled'))return;
 const height=hero.offsetHeight;
 main.classList.toggle('scrolled',compact);
 hero.style.marginBottom=compact?Math.max(0,height-hero.offsetHeight)+'px':'';
});
