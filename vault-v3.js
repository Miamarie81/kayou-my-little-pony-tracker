'use strict';
const BASE_COLLECTIONS=[{"id": "moon4", "name": "Moon Edition · Series 4", "group": "Friendship Eternal", "url": "https://www.kayouofficial.com/en-US/series/series-0m4ou242", "rarities": [["◇ZR", 2], ["SC", 7], ["ZR", 7], ["SGR", 8], ["LSR", 16], ["UR", 16], ["SSR", 26], ["SR", 20], ["HR", 30], ["R", 30]]}, {"id": "moon3", "name": "Moon Edition · Series 3", "group": "Friendship Eternal", "url": "https://www.kayouofficial.com/en-US/series/series-5r09mbdf", "rarities": [["◇ZR", 3], ["SC", 7], ["ZR", 14], ["SGR", 16], ["UR", 18], ["LSR", 32], ["HR", 60], ["SSR", 40], ["SR", 40], ["R", 60]]}, {"id": "moon2", "name": "Moon Edition · Series 2", "group": "Friendship Eternal", "url": "https://www.kayouofficial.com/en-US/series/series-wusnjcxp", "rarities": [["◇ZR", 1], ["SC", 7], ["ZR", 7], ["SGR", 8], ["LSR", 16], ["UR", 16], ["SSR", 54], ["SR", 20], ["HR", 30], ["R", 30]]}, {"id": "moon1", "name": "Moon Edition · Series 1", "group": "Friendship Eternal", "url": "https://www.kayouofficial.com/en-US/series/series-7zzyc8zq", "rarities": [["SC", 7], ["SGR", 8], ["LSR", 15], ["UR", 16], ["HR", 36], ["SSR", 54], ["SR", 20], ["R", 30]]}, {"id": "fun4", "name": "Fun Moments Edition · Series 4", "group": "Friendship Eternal", "url": "https://www.kayouofficial.com/en-US/series/series-7nthr0lb", "rarities": [["◇CR", 24], ["CR", 25], ["UGR", 17], ["UR", 26], ["SSR", 30], ["SR", 30], ["R", 55], ["◇N", 40], ["N", 40]]}, {"id": "fun3", "name": "Fun Moments Edition · Series 3", "group": "Friendship Eternal", "url": "https://www.kayouofficial.com/en-US/series/series-rpfua4fi", "rarities": [["◇CR", 12], ["CR", 12], ["UGR", 9], ["UR", 10], ["SSR", 15], ["SR", 15], ["R", 35], ["N", 20], ["◇N", 20]]}, {"id": "fun2", "name": "Fun Moments Edition · Series 2", "group": "Friendship Eternal", "url": "https://www.kayouofficial.com/en-US/series/series-bkh5xfg6", "rarities": [["CR", 12], ["UGR", 9], ["UR", 10], ["SSR", 15], ["SR", 15], ["R", 35], ["◇N", 20], ["N", 20]]}, {"id": "fun1", "name": "Fun Moments Edition · Series 1", "group": "Friendship Eternal", "url": "https://www.kayouofficial.com/en-US/series/series-uwn0xy7l", "rarities": [["CR", 12], ["UR", 10], ["SSR", 15], ["SR", 15], ["R", 35], ["◇N", 20], ["N", 20]]}, {"id": "rainbow2", "name": "Rainbow Edition · Series 2", "group": "Friendship Eternal", "url": "https://www.kayouofficial.com/en-US/series/series-6j45wgxd", "rarities": [["XR", 8], ["USR", 8], ["UR", 19], ["TGR", 8], ["TR", 12], ["FR", 18], ["SSR", 15], ["ST", 20], ["SR", 14], ["R", 30], ["BASE", 18]]}, {"id": "rainbow1", "name": "Rainbow Edition · Series 1", "group": "Friendship Eternal", "url": "https://www.kayouofficial.com/en-US/series/series-mjrrqnhj", "rarities": [["XR", 7], ["USR", 8], ["UR", 15], ["MTR", 18], ["TGR", 8], ["TR", 12], ["SSR", 15], ["SR", 15], ["FR", 18], ["R", 30]]}, {"id": "star1", "name": "Star Edition · Series 1", "group": "Friendship Eternal", "url": "https://www.kayouofficial.com/en-US/series/series-nogr2a7b", "rarities": [["◇AR", 9], ["BP", 9], ["OR", 7], ["AR", 9], ["USR", 15], ["UR", 18], ["SCR", 18], ["SSR", 20]]}, {"id": "fb-pinkie", "name": "Friendships Begin · Pinkie Pie", "group": "Trading Card Game", "url": "https://www.kayouofficial.com/en-US/series/series-thjm5ibc", "rarities": [["RR", 1], ["SR", 2], ["ER", 1], ["C", 9], ["SPR", 4], ["U", 4]]}, {"id": "fb-applejack", "name": "Friendships Begin · Applejack", "group": "Trading Card Game", "url": "https://www.kayouofficial.com/en-US/series/series-ycaguxpv", "rarities": [["RR", 1], ["SR", 2], ["ER", 1], ["C", 9], ["SPR", 4], ["U", 4]]}, {"id": "fb-fluttershy", "name": "Friendships Begin · Fluttershy", "group": "Trading Card Game", "url": "https://www.kayouofficial.com/en-US/series/series-lopk6pq7", "rarities": [["RR", 1], ["SR", 2], ["ER", 1], ["C", 9], ["SPR", 4], ["U", 4]]}, {"id": "fb-rainbowdash", "name": "Friendships Begin · Rainbow Dash", "group": "Trading Card Game", "url": "https://www.kayouofficial.com/en-US/series/series-sg84tlwq", "rarities": [["RR", 1], ["SR", 2], ["ER", 1], ["C", 9], ["SPR", 4], ["U", 4]]}, {"id": "fb-rarity", "name": "Friendships Begin · Rarity", "group": "Trading Card Game", "url": "https://www.kayouofficial.com/en-US/series/series-dqaqwobk", "rarities": [["RR", 1], ["SR", 2], ["ER", 1], ["C", 9], ["SPR", 4], ["U", 4]]}, {"id": "fb-twilight", "name": "Friendships Begin · Twilight Sparkle", "group": "Trading Card Game", "url": "https://www.kayouofficial.com/en-US/series/series-9blxjfqa", "rarities": [["RR", 1], ["SR", 2], ["ER", 1], ["C", 9], ["SPR", 4], ["U", 4]]}, {"id": "fb-bonus", "name": "Friendships Begin · Bonus Pack", "group": "Trading Card Game", "url": "https://www.kayouofficial.com/en-US/series/series-3n0v86wz", "rarities": [["※RR", 6], ["CR", 6], ["GR", 6], ["SR", 6], ["※ER", 12], ["ER", 6], ["C", 9], ["SPR", 10], ["U", 7]]}, {"id": "booster-hearth", "name": "Booster Pack · Hearth's Warming Eve", "group": "Trading Card Game", "url": "https://www.kayouofficial.com/en-US/series/series-i9q374dz", "rarities": [["CR", 12], ["GR", 12], ["SR", 14], ["U", 18], ["C", 48], ["RR", 6], ["ER", 6], ["SPR", 28], ["※CR", 12], ["※GR", 6], ["※RR", 6], ["※ER", 12], ["※SPR", 11], ["TK", 6]]}, {"id": "booster-nightmare", "name": "Booster Pack · Nightmare Night", "group": "Trading Card Game", "url": "https://www.kayouofficial.com/en-US/series/series-27z4pa09", "rarities": [["※RR", 6], ["※CR", 12], ["※SPR", 11], ["※ER", 12], ["※GR", 5], ["RR", 6], ["CR", 12], ["GR", 12], ["SR", 14], ["ER", 6], ["SPR", 28], ["U", 18], ["C", 48]]}, {"id": "booster-discord", "name": "Booster Pack · Discord!!!", "group": "Trading Card Game", "url": "https://www.kayouofficial.com/en-US/series/series-ry03llcx", "rarities": [["CR", 12], ["GR", 12], ["SR", 14], ["U", 18], ["C", 48], ["RR", 6], ["ER", 6], ["SPR", 28], ["CR※", 12], ["GR※", 6], ["RR※", 6], ["ER※", 12], ["SPR※", 11]]}, {"id": "booster-fantasy", "name": "Booster Pack · Fantasy Wonderland", "group": "Trading Card Game", "url": "https://www.kayouofficial.com/en-US/series/series-2nicsllo", "rarities": [["SPR※", 11], ["ER※", 12], ["RR※", 6], ["GR※", 6], ["CR※", 12], ["SPR", 28], ["ER", 6], ["RR", 6], ["C", 48], ["U", 18], ["SR", 14], ["GR", 12], ["CR", 12]]}];
const CLOUD_URL="https://wwkcukpcuomslpffrdew.supabase.co";
const CLOUD_KEY="sb_publishable_mXAJi0Ltm_PlKt1qJi2ZlA_VJ06O-ic";

const KEY='kayou_mlp_master_tracker_v1';
const SITE='https://miamarie81.github.io/kayou-my-little-pony-tracker/';
const RAW='https://raw.githubusercontent.com/Miamarie81/kayou-my-little-pony-tracker/main/catalog.json';
const SOURCE='https://data.mlpmerch.com/kayou-cards/';
const byId=id=>document.getElementById(id);
const clean=v=>String(v||'').normalize('NFKC').trim().toUpperCase().replace(/\s+/g,'');
const norm=v=>String(v||'').normalize('NFKC').toLowerCase();
const make=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n};
const clone=v=>JSON.parse(JSON.stringify(v));
const validObject=v=>v&&typeof v==='object'&&!Array.isArray(v);
const read=(key,fallback)=>{try{let v=JSON.parse(localStorage.getItem(key));return v===null?fallback:v}catch(e){return fallback}};
function write(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}}
const rand=()=>Math.random().toString(36).slice(2,10);
const now=()=>new Date().toISOString();
const localDay=(d=new Date())=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
let activeUser=null,client=null,authReady=false,sessionLoading=false,syncing=false,syncAgain=false,syncTimer=null,cloudLast='';
let state=read(KEY,{});if(!validObject(state))state={};
let savedState=clone(state),journal={},device=read(KEY+'_device','');
if(!device){device=rand()+rand();write(KEY+'_device',device)}
let clock=0;
const stateKey=()=>activeUser?KEY+'_account_'+activeUser.id:KEY;
const journalKey=()=>stateKey()+'_journal';
const backupKey=()=>stateKey()+'_auto_backups';
const stamp=()=>{clock=Math.max(Date.now(),clock+1);return String(clock).padStart(14,'0')+'-'+device+'-'+rand()};
function initialJournal(obj){const j={};for(const [k,v] of Object.entries(obj))j[k]={v:clone(v),t:stamp()};return j}
function qty(k){const v=Number(state[k]||0);return Number.isFinite(v)?Math.max(0,Math.floor(v)):0}
function legacyKey(c,r,i){return c.id+'|'+r+'|'+String(i+1).padStart(2,'0')}
function legacyCards(c){const b=BASE_COLLECTIONS.find(x=>x.id===c.id);return b?b.rarities.flatMap(([r,n])=>Array.from({length:n},(_,i)=>({r,i,k:legacyKey(c,r,i),legacy:true,group:c.id}))):[]}
function hasLegacy(x){return qty(x.k)>0||!!state[x.k+'|wish']||!!state[x.k+'|code']}
function groupsForView(){return collections}
function activeCards(c){return catalog&&!legacyMode?(catalogByGroup.get(c.id)||[]):legacyCards(c)}
function allCards(){return collections.flatMap(c=>activeCards(c))}
function realCards(){return catalog?collections.flatMap(c=>catalogByGroup.get(c.id)||[]):BASE_COLLECTIONS.flatMap(c=>legacyCards(c))}
function categories(){const a=state['meta|categories'];return Array.isArray(a)?a.filter(x=>typeof x==='string').slice(0,100):[]}
function safeURL(url,hosts){try{const u=new URL(url);return u.protocol==='https:'&&hosts.some(h=>u.hostname===h||h.startsWith('.')&&u.hostname.endsWith(h))}catch(e){return false}}
function safeCardImage(url){return safeURL(url,['blogger.googleusercontent.com','.bp.blogspot.com'])||typeof url==='string'&&url.startsWith('https://cdn.shopify.com/s/files/1/0746/1014/7516/files/')}
function recordLocalBackup(previous,force=false){
 const day=localDay();let list=read(backupKey(),[]);if(!Array.isArray(list))list=[];
 if(!force&&list.some(x=>x.day===day))return;
 if(!validObject(previous)||!Object.keys(previous).length)return;
 list.unshift({day,created:now(),state:clone(previous)});list=list.slice(0,5);
 while(list.length&&!write(backupKey(),list))list.pop();
}
function journalChanges(){
 const keys=new Set([...Object.keys(state),...Object.keys(savedState)]);
 for(const k of keys){let before=savedState[k],after=state[k];if(JSON.stringify(before)!==JSON.stringify(after))journal[k]={v:after===undefined?null:clone(after),t:stamp()}}
}
function persist({backup=true,remote=false}={}){
 if(backup&&!remote)recordLocalBackup(savedState);
 if(activeUser&&!remote)journalChanges();
 if(!write(stateKey(),state)){toast('Device storage is full. Export your collection as a backup.');}
 if(activeUser)write(journalKey(),journal);
 savedState=clone(state);
 if(activeUser&&!remote)scheduleSync();
}
function change(fn,notice){fn();persist();renderCurrent();if(notice)toast(notice)}
function migrateLegacy(){
 if(!catalog)return false;
 let altered=false;
 for(const c of BASE_COLLECTIONS){for(const x of legacyCards(c)){
  if(!hasLegacy(x)||state[x.k+'|linked'])continue;
  const code=clean(state[x.k+'|code']);if(!code)continue;
  const matches=(catalogByGroup.get(c.id)||[]).filter(a=>clean(a.code)===code);if(matches.length!==1)continue;
  const card=matches[0];
  if(qty(x.k))state[card.k]=Math.max(qty(card.k),qty(x.k));
  if(state[x.k+'|wish'])state[card.k+'|wish']=true;
  state[x.k+'|linked']=card.k;altered=true;
 }}
 if(altered)persist();
 return altered;
}
let collections=BASE_COLLECTIONS.map(x=>clone(x)),catalog=null,catalogByGroup=new Map(),cardByKey=new Map(),catalogOrigin='',catalogUpdated='',loadingCatalog=false;
let binderMode='owned',binderEditing=false,binderDirection='',binderDragKey='',binderGesture=null;
let view='home',legacyMode=false,binderPage=0,sortMode=read(KEY+'_rarity_sort','default'),openGroups=new Set(),selectedSearch='';
if(!['default','high','low','recent','name'].includes(sortMode))sortMode='default';
const views=['home','browse','collection','wishlist','duplicates','binder','stats','scan','settings','account'];
const libraryViews=new Set(['browse','collection','wishlist','duplicates','binder']);
const titles={browse:'Browse cards',collection:'My collection',wishlist:'My wishlist',duplicates:'My duplicates',binder:'Virtual binder'};
const editionName=c=>c.name.split(' · ')[0];
const RARITY_TCG=['※RR','※CR','※GR','※ER','※SPR','RR','CR','GR','SR','ER','SPR','U','C'];
const rarityKey=r=>{const s=clean(r);return s.includes('※')?'※'+s.replace(/※/g,''):s};
const rarityRanks=c=>new Map((c.group==='Trading Card Game'?RARITY_TCG:c.rarities.map(([r])=>rarityKey(r))).map((v,i)=>[v,i]));
function sortCards(c,cards){
 if(sortMode==='default')return cards;
 if(sortMode==='name')return [...cards].sort((a,b)=>(a.name||a.r).localeCompare(b.name||b.r));
 if(sortMode==='recent')return [...cards].sort((a,b)=>String(state[b.k+'|last']||'').localeCompare(String(state[a.k+'|last']||'')));
 const rank=rarityRanks(c);return [...cards].sort((a,b)=>{const x=rank.get(rarityKey(a.r)),y=rank.get(rarityKey(b.r));if(x===undefined)return y===undefined?0:1;if(y===undefined)return -1;return sortMode==='high'?x-y:y-x});
}
function totals(cards=realCards()){
 let owned=0,copies=0,wishes=0,duplicates=0,dupCards=0;
 for(const x of cards){const n=qty(x.k);if(n){owned++;copies+=n;if(n>1){duplicates+=n-1;dupCards++}}if(state[x.k+'|wish'])wishes++}
 return {total:cards.length,owned,copies,wishes,duplicates,dupCards,percent:cards.length?owned/cards.length*100:0};
}
function stat(label,value){const el=make('div','stat');el.append(make('b','',String(value)),make('span','',label));return el}
function fillStats(el,data){el.replaceChildren(...data.map(([l,v])=>stat(l,v)))}
function fmt(n){return Number(n).toLocaleString()}
function progressLine(name,n,total){const row=make('div','series-line');const title=make('div','series-label');title.append(make('span','',name),make('span','',fmt(n)+' / '+fmt(total)+(total?' · '+Math.round(n/total*100)+'%':'')));const bar=make('div','progressbar'),fill=make('div');fill.style.width=(total?Math.min(100,n/total*100):0)+'%';bar.append(fill);row.append(title,bar);return row}
function seriesStats(){return collections.map(c=>({c,...totals(catalog?catalogByGroup.get(c.id)||[]:legacyCards(c))}))}
function acquisitionEvents(){return Object.entries(state).filter(([k,v])=>k.startsWith('event|')&&validObject(v)&&typeof v.at==='string'&&typeof v.card==='string').map(([,v])=>v).sort((a,b)=>b.at.localeCompare(a.at))}
function addCopy(x){const n=qty(x.k),at=now();state[x.k]=n+1;if(!n&&!state[x.k+'|first'])state[x.k+'|first']=at;state[x.k+'|last']=at;state['event|'+Date.now()+'|'+device+'|'+rand()]={at,card:x.k,group:x.group,unique:n===0};}
function toast(msg){const el=byId('toast');el.textContent=msg;el.hidden=false;clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.hidden=true,2600)}
function navigate(next,options={}){
 if(!views.includes(next))next='home';
 const prev=view;view=next;if(next!=='binder'){binderEditing=false;binderDragKey='';binderGesture=null}
 if(libraryViews.has(next)&&next!==prev&&!options.keepFilters){resetFilters(false);binderPage=0;openGroups.clear()}
 if(next!=='browse')legacyMode=false;
 if(!options.noScroll)window.scrollTo({top:0,behavior:'instant'});
 renderCurrent();
}
function pageFor(){return libraryViews.has(view)?'libraryPage':view+'Page'}
function renderCurrent(){
 for(const p of document.querySelectorAll('.page'))p.hidden=p.id!==pageFor();
 for(const b of document.querySelectorAll('.bottom-nav [data-view]')){const section=b.dataset.view;const current=libraryViews.has(view)?(view==='browse'?'browse':view==='wishlist'?'wishlist':'collection'):view==='home'?'home':'settings';if(section===current)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')}
 if(view==='home')renderHome();
 else if(libraryViews.has(view))renderLibrary();
 else if(view==='stats')renderStats();
 else if(view==='settings')renderSettings();
 else if(view==='account')updateAccountUI();
}
function navigateHandler(el){const v=el.dataset.view;if(v)navigate(v)}
document.querySelectorAll('[data-view]').forEach(b=>b.addEventListener('click',()=>navigateHandler(b)));
function displayCode(x){return (x.codeType==='checklist'?'Checklist ID: ':x.codeType==='source-code'?'Listed code: ':'')+(x.code||state[x.k+'|code']||'')}
function cardArt(x){
 const a=make('a','art');a.href=x.url||SOURCE;a.target='_blank';a.rel='noopener noreferrer';a.setAttribute('aria-label',(x.preview?'View source artwork for ':'Open reference checklist for ')+(x.name||x.r));
 const fallback=()=>a.replaceChildren(make('span','art-fallback',x.legacy?'Previous card slot':x.preview?'View source image ↗':'Reference checklist ↗'));
 if(x.preview&&safeCardImage(x.preview)){
  const img=make('img');img.alt=(x.name||'Card')+' · '+(x.code||'');img.loading='lazy';img.decoding='async';img.referrerPolicy='no-referrer';img.addEventListener('error',fallback,{once:true});img.src=x.preview;a.append(img);
 }else fallback();
 return a;
}
function renderPocket(x,c){
 const p=make('div','pocket');const top=make('div','card-top');top.append(make('span','rarity',x.r),make('span','card-state','×'+qty(x.k)));p.append(top,cardArt(x),make('div','card-name',x.name||x.r+' '+(x.i+1)),make('div','code',displayCode(x)),make('div','series',c.name));return p;
}
function renderCard(c,x){
 const n=qty(x.k),wish=!!state[x.k+'|wish'],linked=x.legacy&&!!state[x.k+'|linked'];const el=make('div','card'+(n?' owned':''));
 el.dataset.card=x.k;const top=make('div','card-top');top.append(make('span','rarity',x.r+(x.legacy?' · '+String(x.i+1).padStart(2,'0'):'')),make('span','card-state',linked?'Linked':n?'Collected':'Missing'));el.append(top);
 if(!x.legacy){el.append(cardArt(x),make('div','card-name',x.name),make('div','code',displayCode(x)))}
 else{const input=make('input');input.placeholder='Printed code';input.value=String(state[x.k+'|code']||'');input.setAttribute('aria-label','Previous card code');input.disabled=linked;input.addEventListener('change',()=>{change(()=>{if(input.value.trim())state[x.k+'|code']=input.value.trim();else delete state[x.k+'|code']});migrateLegacy();renderCurrent()});el.append(input,make('span','muted',linked?'Linked to catalog':'Enter the exact printed code to match this entry.'))}
 if(n){const buttons=make('div','card-actions');const minus=make('button','','−'),plus=make('button','','+');minus.disabled=linked;plus.disabled=linked;minus.setAttribute('aria-label','Remove one copy of '+(x.name||x.r));plus.setAttribute('aria-label','Add one copy of '+(x.name||x.r));minus.onclick=()=>change(()=>{if(qty(x.k)>1)state[x.k]=qty(x.k)-1;else delete state[x.k]},'Copy removed');plus.onclick=()=>change(()=>addCopy(x),'Copy added');buttons.append(minus,make('span','',n+' cop'+(n===1?'y':'ies')),plus);el.append(buttons)}
 else{const add=make('button','add-card','Add to collection');add.disabled=linked;add.onclick=()=>change(()=>addCopy(x),'Added to your collection');el.append(add)}
 const w=make('button','wishlist-button',wish?'♥ Wishlisted':'♡ Add to wishlist');w.setAttribute('aria-pressed',String(wish));w.disabled=linked;w.onclick=()=>change(()=>{if(state[x.k+'|wish'])delete state[x.k+'|wish'];else state[x.k+'|wish']=true},wish?'Removed from wishlist':'Added to wishlist');el.append(w);
 if(!x.legacy&&n)el.append(makeFavoriteButton(x,'favorite-card-button'));
 if(!x.legacy&&(n||wish)&&categories().length){const cat=make('select');cat.setAttribute('aria-label','Assign collection category');cat.append(new Option('No category',''));for(const v of categories())cat.append(new Option(v,v));cat.value=String(state[x.k+'|category']||'');cat.onchange=()=>change(()=>{if(cat.value)state[x.k+'|category']=cat.value;else delete state[x.k+'|category']},'Category updated');el.append(cat)}
 return el;
}
function emptyState(msg,link='browse'){const el=make('div','empty');el.append(make('p','',msg));if(link){const b=make('button','secondary','Browse cards');b.onclick=()=>navigate(link);el.append(b)}return el}
function renderHome(){
 const t=totals(),name=String(state['meta|nickname']||'').trim();byId('greeting').textContent=name?'Welcome, '+name+' ♡':'Welcome to your vault ♡';byId('homeMessage').textContent=t.owned?'You’ve collected '+fmt(t.owned)+' unique cards.':'Start your collection by finding or scanning a card.';
 fillStats(byId('homeStats'),[['Collected',fmt(t.owned)],['Total cards',fmt(t.total)],['Duplicates',fmt(t.duplicates)],['Wishlist',fmt(t.wishes)]]);
 byId('homeBar').style.width=t.percent+'%';byId('homeProgress').textContent=t.percent.toFixed(1)+'% completed · '+fmt(t.total-t.owned)+' cards remaining';
 const best=seriesStats().filter(x=>x.owned).sort((a,b)=>b.percent-a.percent).slice(0,4);
 byId('homeSeries').replaceChildren(...(best.length?best.map(x=>progressLine(x.c.name,x.owned,x.total)):[make('p','muted','Series progress appears as you add cards.')]));
 const recent=byId('recentCards'),seen=new Set(),rows=[];
 for(const e of acquisitionEvents()){if(seen.has(e.card)||!qty(e.card))continue;const card=cardByKey.get(e.card);if(card){seen.add(e.card);rows.push(card)}if(rows.length>=6)break}
 recent.replaceChildren();if(!rows.length)recent.append(make('p','muted','Newly added cards will appear here.'));else rows.forEach(x=>{const c=collections.find(a=>a.id===x.group);if(c)recent.append(renderPocket(x,c))});
 renderHomePersonal();
 byId('homeSyncStatus').textContent=activeUser?(cloudLast?'Cloud sync: '+cloudLast:'Signed in; your private vault will sync.'):'Sign in to sync your collection securely across devices.';
}
function resetFilters(render=true){
 scanExactCode='';scanExactId='';
 byId('search').value='';selectedSearch='';byId('editionFilter').value='all';byId('seriesFilter').value='all';byId('rarityFilter').value='all';byId('characterFilter').value='';byId('categoryFilter').value='all';byId('statusFilter').value='all';binderPage=0;if(render)renderLibrary();
}
function updateOptions(){
 const edition=byId('editionFilter'),prevEdition=edition.value||'all';const names=[...new Set(collections.map(editionName))];edition.replaceChildren(new Option('All editions','all'),...names.map(n=>new Option(n,n)));edition.value=names.includes(prevEdition)?prevEdition:'all';
 const series=byId('seriesFilter'),prevSeries=series.value||'all';const cs=collections.filter(c=>edition.value==='all'||editionName(c)===edition.value);series.replaceChildren(new Option('All series','all'),...cs.map(c=>new Option(c.name,c.id)));series.value=cs.some(c=>c.id===prevSeries)?prevSeries:'all';
 const rarity=byId('rarityFilter'),prevRarity=rarity.value||'all';const rs=[...new Set(cs.flatMap(c=>activeCards(c).map(x=>x.r)))].sort();rarity.replaceChildren(new Option('All rarities','all'),...rs.map(r=>new Option(r,r)));rarity.value=rs.includes(prevRarity)?prevRarity:'all';
 const cats=byId('categoryFilter'),old=cats.value;cats.replaceChildren(new Option('All categories','all'),...categories().map(a=>new Option(a,a)));cats.value=categories().includes(old)?old:'all';
 byId('raritySort').value=sortMode;const original=byId('raritySort').querySelector('option[value="default"]');if(original)original.textContent=view==='binder'&&binderMode==='owned'?'My custom order':'Original order';
}
function statusMatch(x){const n=qty(x.k),w=!!state[x.k+'|wish'];if(view==='binder')return binderMode==='checklist'||(binderMode==='favorites'?n>0&&isFavorite(x):n>0);if(view==='collection')return n>0;if(view==='duplicates')return n>1;if(view==='wishlist')return w;const f=byId('statusFilter').value;return f==='all'||f==='owned'&&n>0||f==='missing'&&!n||f==='wishlist'&&w}
function filteredGroups(){
 const edition=byId('editionFilter').value,series=byId('seriesFilter').value,r=byId('rarityFilter').value,cat=byId('categoryFilter').value,character=norm(byId('characterFilter').value.trim()),q=norm(selectedSearch.trim());
 return collections.filter(c=>(edition==='all'||editionName(c)===edition)&&(series==='all'||c.id===series)).map(c=>{
  const all=activeCards(c).filter(x=>!legacyMode||hasLegacy(x));
  const filtered=all.filter(x=>{
   if(!statusMatch(x)||r!=='all'&&x.r!==r||(cat!=='all'&&view!=='browse'&&state[x.k+'|category']!==cat))return false;
   const name=norm(x.name||''),code=norm(x.code||state[x.k+'|code']||'');
   if(character&&!name.includes(character))return false;
   if(scanExactId)return x.id===scanExactId;
   if(scanExactCode)return x.code===scanExactCode;
   return !q||norm(c.name+' '+x.r+' '+name+' '+code).includes(q)||clean(code).replace(/[^A-Z0-9]/g,'').includes(clean(q).replace(/[^A-Z0-9]/g,''))&&/[A-Z0-9]/i.test(q)||x.codeType==='source-code'&&/L\d+$/i.test(clean(q))&&clean(q).replace(/[^A-Z0-9]/g,'').replace(/L\d+$/,'')===clean(code).replace(/[^A-Z0-9]/g,'')
  });
  return {c,all,visible:sortCards(c,filtered)}
 }).filter(a=>a.visible.length);
}
const libInfo={browse:'Search or browse the complete reference catalog.',collection:'Your collected cards, organized by series.',wishlist:'All cards saved to your wishlist.',duplicates:'Cards with more than one recorded copy.',binder:'Flip cards, personalize your cover, and arrange your collection.'};
function renderLibrary(){
 byId('collectionShortcuts').hidden=view==='browse'||view==='wishlist';
 byId('libraryTitle').textContent=legacyMode?'Previous checklist':titles[view];byId('libraryIntro').textContent=legacyMode?'Older numbered entries stay available for printed-code matching.':libInfo[view];
 byId('categoryFilterWrap').hidden=view==='browse';byId('statusWrap').hidden=view!=='browse';updateOptions();
 const legacy=BASE_COLLECTIONS.flatMap(c=>legacyCards(c)).filter(hasLegacy),pending=legacy.filter(x=>!state[x.k+'|linked']).length;
 byId('legacyControls').hidden=!catalog||(!legacy.length&&!legacyMode);byId('legacySummary').textContent=pending+' older entries still need review; '+(legacy.length-pending)+' matched.';
 byId('legacyToggle').textContent=legacyMode?'Return to current catalog':'Review older checklist';
 byId('catalogMessage').textContent=catalog?fmt(catalog.length)+' reference cards · '+fmt(collections.length)+' collections'+(pending?' · '+pending+' unmatched older entries':''):(loadingCatalog?'Loading reference catalog…':'Catalog unavailable. Your older checklist remains saved.');
 const groups=filteredGroups(),count=groups.reduce((n,a)=>n+a.visible.length,0);byId('resultCount').textContent=fmt(count)+' matching card'+(count===1?'':'s');
 const root=byId('collections');root.replaceChildren();byId('binderControls').hidden=view!=='binder';byId('binderStudio').hidden=view!=='binder';
 if(view==='binder'){renderInteractiveBinder(root,groups,count);return;}
 if(!count){root.append(emptyState(view==='browse'?'No cards match these filters.':view==='duplicates'?'No duplicate cards found.':'No cards to display yet.',view==='browse'?null:'browse'));return}

 for(const {c,all,visible} of groups){
  const details=make('details','collection');details.dataset.group=c.id;details.open=view!=='browse'||!!selectedSearch||byId('rarityFilter').value!=='all'||byId('seriesFilter').value!=='all'||!!byId('characterFilter').value||openGroups.has(c.id)||legacyMode;
  const summary=make('summary');summary.append(make('span','name',c.name),make('span','count',view==='browse'&&!legacyMode?all.filter(x=>qty(x.k)).length+' / '+all.length+' collected':visible.length+' card'+(visible.length===1?'':'s')));details.append(summary);
  const inside=make('div','inside'),groupHead=make('div','group-heading');groupHead.append(make('span','muted',c.group));const link=make('a','','Reference checklist ↗');link.href=c.url||SOURCE;link.target='_blank';link.rel='noopener noreferrer';groupHead.append(link);inside.append(groupHead);const grid=make('div','grid');inside.append(grid);details.append(inside);
  let populated=false;const pop=()=>{if(populated)return;populated=true;visible.forEach(x=>grid.append(renderCard(c,x)))};if(details.open)pop();details.addEventListener('toggle',()=>{if(details.open){openGroups.add(c.id);pop()}else openGroups.delete(c.id)});root.append(details);
 }
}
function findCards(){scanExactCode='';scanExactId='';selectedSearch=byId('search').value;openGroups.clear();binderPage=0;renderLibrary()}
byId('searchButton').onclick=findCards;byId('search').addEventListener('keydown',e=>{if(e.key==='Enter')findCards()});byId('search').addEventListener('search',findCards);
for(const id of ['editionFilter','seriesFilter','rarityFilter','characterFilter','categoryFilter','statusFilter'])byId(id).addEventListener('change',()=>{if(id==='editionFilter')byId('seriesFilter').value='all';binderPage=0;renderLibrary()});
byId('raritySort').onchange=()=>{if(view==='binder')binderEditing=false;sortMode=byId('raritySort').value;write(KEY+'_rarity_sort',sortMode);binderPage=0;renderLibrary()};
byId('clearFilters').onclick=()=>resetFilters();
byId('binderPrev').onclick=()=>turnBinder(-1);byId('binderNext').onclick=()=>turnBinder(1);
byId('legacyToggle').onclick=()=>{legacyMode=!legacyMode;resetFilters(false);renderLibrary()};
byId('legacyReview').onclick=()=>{navigate('browse');legacyMode=true;renderLibrary()};
function renderStats(){
 const t=totals();fillStats(byId('statsCards'),[['Unique cards',fmt(t.owned)],['Total copies',fmt(t.copies)],['Duplicates',fmt(t.duplicates)],['Completion',t.percent.toFixed(1)+'%']]);
 byId('statsIntro').textContent=fmt(t.total)+' listed cards across '+collections.length+' collections';
 byId('seriesProgress').replaceChildren(...seriesStats().map(x=>progressLine(x.c.name,x.owned,x.total)));
 const byR=new Map();for(const x of realCards()){const a=byR.get(x.r)||{owned:0,total:0};a.total++;if(qty(x.k))a.owned++;byR.set(x.r,a)}
 byId('rarityProgress').replaceChildren(...[...byR].sort((a,b)=>a[0].localeCompare(b[0])).map(([r,n])=>progressLine(r,n.owned,n.total)));
 renderRecap();
}
function renderRecap(){
 const mode=byId('recapMode').value,d=byId('recapDate'),period=mode==='year'?String(d.value||localDay()).slice(0,4):String(d.value||localDay()).slice(0,7);const events=acquisitionEvents().filter(e=>e.at.slice(0,mode==='year'?4:7)===period);
 const unique=new Set(events.filter(e=>e.unique).map(e=>e.card));const cardSet=new Set(events.map(e=>e.card));fillStats(byId('recapCards'),[['Copies added',fmt(events.length)],['New unique',fmt(unique.size)],['Cards logged',fmt(cardSet.size)]]);
 const grouped=new Map();events.forEach(e=>grouped.set(e.group,(grouped.get(e.group)||0)+1));byId('recapSeries').replaceChildren(...[...grouped].sort((a,b)=>b[1]-a[1]).map(([id,n])=>progressLine(collections.find(c=>c.id===id)?.name||'Previous checklist',n,events.length)));
 byId('recapNote').textContent=events.length?'Recaps count recorded additions during '+period+'.':'No dated additions in '+period+'. Previous undated cards are not assigned invented collection dates.';
}
byId('recapDate').value=localDay().slice(0,7);byId('recapMode').onchange=()=>{const mode=byId('recapMode').value;byId('recapDate').type=mode==='year'?'number':'month';byId('recapDate').value=mode==='year'?localDay().slice(0,4):localDay().slice(0,7);if(mode==='year'){byId('recapDate').min='2000';byId('recapDate').max='2100'}else{byId('recapDate').removeAttribute('min');byId('recapDate').removeAttribute('max')}renderRecap()};byId('recapDate').onchange=renderRecap;
function validateCatalog(data){
 if(!Array.isArray(data?.cards)||data.cards.length<2909)throw Error('Incomplete catalog');
 // Two source images were paired to opposite printed codes. Correct only the verified swapped filenames.
 const fixA=data.cards.find(x=>x.id==='kcfecfmes4sr003l2'),fixB=data.cards.find(x=>x.id==='kcfecfmes4sr023l2');
 const swapped=fixA&&fixB&&fixA.preview?.endsWith('S4-SR-023L2.jpg')&&fixB.preview?.endsWith('S4-SR-003L2.jpg');
 const rows=swapped?data.cards.map(x=>x.id===fixA.id?{...x,preview:fixB.preview}:x.id===fixB.id?{...x,preview:fixA.preview}:x):data.cards,ids=new Set(),groupMap=new Map();for(const r of rows){if(typeof r.id!=='string'||!r.id||ids.has(r.id)||typeof r.name!=='string'||!r.name||typeof r.code!=='string'||!r.code||typeof r.rarity!=='string'||!r.rarity||typeof r.group!=='string'||!safeURL(r.url,['data.mlpmerch.com','kurakira.app','pakracards.com']))throw Error('Invalid card catalog');ids.add(r.id);const a=groupMap.get(r.group)||[];a.push({...r,r:r.rarity,k:'card|'+r.id,legacy:false});groupMap.set(r.group,a)}
 for(const b of BASE_COLLECTIONS){if((groupMap.get(b.id)||[]).length<b.rarities.reduce((n,x)=>n+x[1],0))throw Error('Previous series missing');}
 if(catalog&&catalog.some(c=>!ids.has(c.id)))throw Error('Previous card IDs missing');
 return {rows,groupMap};
}
function installCatalog(data,origin){
 const {rows,groupMap}=validateCatalog(data);const metadata=new Map((Array.isArray(data.groups)?data.groups:[]).map(g=>[g.id,g]));
 const next=BASE_COLLECTIONS.map(c=>clone(c));for(const [id,a] of groupMap){
  if(next.some(c=>c.id===id))continue;const m=metadata.get(id)||{},counts=new Map();for(const x of a)counts.set(x.r,(counts.get(x.r)||0)+1);
  const order=Array.isArray(m.rarities)?m.rarities.filter(r=>counts.has(r)): [...counts.keys()].reverse();for(const r of counts.keys())if(!order.includes(r))order.push(r);
  next.push({id,name:String(m.name||a[0].series+' · '+a[0].subset||id),group:m.group==='Trading Card Game'?'Trading Card Game':'Friendship Eternal',url:safeURL(m.url,['data.mlpmerch.com','www.kayouofficial.com','kurakira.app','pakracards.com'])?m.url:SOURCE,rarities:order.map(r=>[r,counts.get(r)])});
 }
 collections=next;catalog=rows;catalogByGroup=groupMap;catalogOrigin=origin;catalogUpdated=String(data.updated||'');cardByKey=new Map([...groupMap.values()].flat().map(x=>[x.k,x]));
 for(const c of BASE_COLLECTIONS)for(const x of legacyCards(c))if(!cardByKey.has(x.k))cardByKey.set(x.k,x);
 migrateLegacy();
 const scope=byId('scanScope'),prior=scope.value||'all';scope.replaceChildren(new Option('All catalog cards','all'),...collections.map(c=>new Option(c.name,c.id)));scope.value=collections.some(c=>c.id===prior)?prior:'all';
 const names=new Set(['Twilight Sparkle','Pinkie Pie','Rainbow Dash','Rarity','Fluttershy','Applejack','Spike','Princess Celestia','Princess Luna','Princess Cadance','Discord','Starlight Glimmer','Sunset Shimmer','Trixie','Apple Bloom','Sweetie Belle','Scootaloo','Flurry Heart']);
 for(const x of rows){if(x.name.length<=45&&!/[:—]|--/.test(x.name))names.add(x.name)}
 byId('characterOptions').replaceChildren(...[...names].sort().map(n=>new Option(n,n)));renderCurrent();
}
async function requestJson(url,ms=8000){const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),ms);try{const r=await fetch(url,{cache:'no-cache',signal:controller.signal});if(!r.ok)throw Error('Catalog request failed');return await r.json()}finally{clearTimeout(timer)}}
function mergeCatalog(base,extra){
 if(!extra)return base;
 if(!Array.isArray(base?.cards)||!Array.isArray(extra.cards)||!Array.isArray(extra.groups))throw Error('Invalid supplemental catalog');
 const byId=new Map(base.cards.map(c=>[c.id,c]));for(const c of extra.cards){if(!byId.has(c.id))byId.set(c.id,c)}
 const groupMap=new Map((base.groups||[]).map(g=>[g.id,g]));for(const g of extra.groups){if(!groupMap.has(g.id))groupMap.set(g.id,g)}
 return {...base,cards:[...byId.values()],groups:[...groupMap.values()],updated:[base.updated,extra.updated].filter(Boolean).sort().at(-1)};
}
async function loadCatalog(manual=false){
 if(loadingCatalog)return;loadingCatalog=true;renderCurrent();let local=null,remote=null,extra=null,remoteOk=false;
 const extraPromise=requestJson('./catalog-cn.json',10000).catch(()=>null);
 const localPromise=requestJson('./catalog.json',10000).catch(()=>null);
 const remotePromise=requestJson(RAW,8000).catch(()=>null);
 [local,extra]=await Promise.all([localPromise,extraPromise]);
 try{if(local){const merged=mergeCatalog(local,extra);if(!catalog||merged.cards.length>=catalog.length)installCatalog(merged,'Published catalog')}}catch(e){}
 try{remote=await remotePromise;if(remote){installCatalog(mergeCatalog(remote,extra),'Latest catalog');remoteOk=true}}catch(e){}
 loadingCatalog=false;byId('catalogStatus').textContent=catalog?fmt(catalog.length)+' cards · '+(catalogUpdated?'Updated '+new Date(catalogUpdated).toLocaleDateString():catalogOrigin)+(!extra?' · Chinese supplement unavailable; try refreshing':''):'Unable to load catalog.';
 renderCurrent();if(manual)toast(remoteOk&&extra?'Catalog checked successfully':catalog?'Using the most recent available catalog':'Catalog check failed');
}
byId('refreshCatalog').onclick=()=>loadCatalog(true);

const PALETTES=[['Rose','#b85c88'],['Twilight lavender','#8b6eb9'],['Fluttershy meadow','#3a856e'],['Applejack peach','#bc745b'],['Rainbow sky','#537fb4'],['Pinkie berry','#9e4475'],['Rarity pearl','#7460a0'],['Sunset glow','#b65c43'],['Moonlight','#626bb2'],['Spring blossom','#a85f8b'],['Summer ocean','#287e8d'],['Autumn amber','#a56b37'],['Winter frost','#547b9d']];
let prefs=read(KEY+'_appearance',{mode:'system',color:'#b85c88'});if(!validObject(prefs))prefs={mode:'system',color:'#b85c88'};
const systemDark=window.matchMedia('(prefers-color-scheme: dark)');
function hexValid(v){return /^#[0-9a-f]{6}$/i.test(v)}
function mixWhite(hex,p){return '#'+[1,3,5].map(i=>Math.round(parseInt(hex.slice(i,i+2),16)*(1-p)+255*p).toString(16).padStart(2,'0')).join('')}
function readableText(hex){const a=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255).map(v=>v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4));return (.2126*a[0]+.7152*a[1]+.0722*a[2])>.34?'#21151d':'#ffffff'}
function applyTheme(){
 const dark=prefs.mode==='dark'||prefs.mode==='system'&&systemDark.matches;document.documentElement.dataset.theme=dark?'dark':'light';
 const base=hexValid(prefs.color)?prefs.color:'#b85c88',accent=dark?mixWhite(base,.42):base;document.documentElement.style.setProperty('--accent',accent);document.documentElement.style.setProperty('--accent-text',readableText(accent));document.documentElement.style.setProperty('--pink',mixWhite(base,.6));
 document.documentElement.dataset.pattern=['plain','stars','hearts','confetti','clouds'].includes(prefs.pattern)?prefs.pattern:'plain';document.documentElement.dataset.backgroundMotion=prefs.backgroundMotion?'on':'off';document.documentElement.dataset.reduceMotion=prefs.reduceMotion?'on':'off';
 byId('themeToggle').textContent=dark?'☀':'☾';byId('themeToggle').setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode');const m=document.querySelector('meta[name="theme-color"]');m.content=dark?'#1d161d':'#fff6fa';
}
function updateTheme(opts){prefs={...prefs,...opts};write(KEY+'_appearance',prefs);applyTheme();if(view==='settings')renderSettings()}
systemDark.addEventListener?.('change',()=>{if(prefs.mode==='system')applyTheme()});
byId('themeToggle').onclick=()=>updateTheme({mode:document.documentElement.dataset.theme==='dark'?'light':'dark'});byId('lightMode').onclick=()=>updateTheme({mode:'light'});byId('darkMode').onclick=()=>updateTheme({mode:'dark'});byId('systemMode').onclick=()=>updateTheme({mode:'system'});byId('customTheme').onclick=()=>updateTheme({color:byId('customColor').value});
function renderSettings(){
 byId('nickname').value=String(state['meta|nickname']||'');renderPersonalSettings();byId('customColor').value=hexValid(prefs.color)?prefs.color:'#b85c88';
 for(const [id,mode] of [['lightMode','light'],['darkMode','dark'],['systemMode','system']]){const b=byId(id);b.setAttribute('aria-pressed',String(prefs.mode===mode));b.classList.toggle('primary',prefs.mode===mode);b.classList.toggle('secondary',prefs.mode!==mode)}
 byId('themeSwatches').replaceChildren();for(const [name,hex] of PALETTES){const b=make('button','palette-choice'+(prefs.color===hex?' active':''));const dot=make('span','palette-dot');dot.style.background=hex;b.append(dot,make('span','palette-name',name));b.title=name;b.setAttribute('aria-label',name+' theme');b.setAttribute('aria-pressed',String(prefs.color===hex));b.onclick=()=>updateTheme({color:hex});byId('themeSwatches').append(b)}
 const root=byId('categoriesList');root.replaceChildren();if(!categories().length)root.append(make('p','muted','No custom categories yet.'));for(const cat of categories()){const row=make('div','category-row');let n=Object.entries(state).filter(([k,v])=>k.endsWith('|category')&&v===cat&&qty(k.slice(0,-9))).length;const name=make('span','',cat+' · '+n+' collected');const del=make('button','text-button danger','Remove');del.onclick=()=>{if(confirm('Remove the category "'+cat+'"? Your cards will not be deleted.'))change(()=>{state['meta|categories']=categories().filter(x=>x!==cat);for(const k of Object.keys(state))if(k.endsWith('|category')&&state[k]===cat)delete state[k]},'Category removed')};row.append(name,del);root.append(row)}
 byId('catalogStatus').textContent=catalog?fmt(catalog.length)+' cards · '+(catalogUpdated?'Updated '+new Date(catalogUpdated).toLocaleDateString():catalogOrigin):loadingCatalog?'Checking catalog…':'Catalog unavailable.';
}
byId('saveNickname').onclick=()=>change(()=>{const name=byId('nickname').value.trim().slice(0,30);if(name)state['meta|nickname']=name;else delete state['meta|nickname'];state['meta|profile']={avatar:byId('profileAvatar').value,pony:byId('favoritePony').value}},'Profile saved');
byId('addCategory').onclick=()=>{const name=byId('newCategory').value.trim().slice(0,40);if(!name){toast('Enter a category name');return}if(categories().some(x=>norm(x)===norm(name))){toast('That category already exists');return}if(categories().length>=100){toast('Category limit reached');return}change(()=>{state['meta|categories']=[...categories(),name];byId('newCategory').value=''},'Category created')};
function showDialog(title,children){byId('dialogTitle').textContent=title;byId('dialogBody').replaceChildren(...children);if(!byId('dialog').open)byId('dialog').showModal()}
byId('closeDialog').onclick=()=>byId('dialog').close();
function exportBackup(){
 const payload={version:3,collection:'Pony Card Vault',saved:state,exported:now()};const blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json'});const a=make('a');a.href=URL.createObjectURL(blob);a.download='pony-card-vault-backup-'+localDay()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);toast('Backup downloaded');
}
function safeState(v){if(!validObject(v))throw Error('Not a collection object');const cleanState=Object.create(null);for(const [k,x] of Object.entries(v)){if(k==='__proto__'||k==='constructor'||k==='prototype'||k.length>500)continue;cleanState[k]=x}return cleanState}
byId('exportBackup').onclick=exportBackup;
byId('importBackup').onchange=async e=>{const file=e.target.files[0];e.target.value='';if(!file)return;try{if(file.size>5000000)throw Error('File too large');const v=JSON.parse(await file.text()),incoming=safeState(v.saved||v);if(confirm('Import this backup? It will replace this active collection. An automatic backup of your current records will be kept.')){recordLocalBackup(state,true);state=incoming;persist();migrateLegacy();renderCurrent();toast('Backup restored')}}catch(err){toast('That backup could not be read.')}};
function restoreState(s){if(!confirm('Restore this backup? This replaces the current active collection. A copy of the current state will be kept.'))return;recordLocalBackup(state,true);state=safeState(s);persist();migrateLegacy();byId('dialog').close();renderCurrent();toast('Backup restored')}
byId('localBackups').onclick=()=>{const list=read(backupKey(),[]);const items=[make('p','muted','Automatic device backups keep up to five snapshots, starting when your collection changes.')];if(!list.length)items.push(make('p','muted','No automatic snapshots yet.'));else for(const b of list){const button=make('button','secondary','Restore '+new Date(b.created||b.day).toLocaleString());button.onclick=()=>restoreState(b.state);items.push(button)}showDialog('Device backups',items)};
byId('resetCollection').onclick=()=>{if(confirm('Reset the active collection, wishlist, categories and acquisition history? Export a backup first if needed.')){recordLocalBackup(state,true);state={};persist();renderCurrent();toast('Collection reset')}};
function summaryText(){const t=totals();return 'My Pony Card Vault collection\n'+fmt(t.owned)+' unique cards collected out of '+fmt(t.total)+' ('+t.percent.toFixed(1)+'%)\n'+fmt(t.copies)+' total copies · '+fmt(t.duplicates)+' duplicates · '+fmt(t.wishes)+' wishlist cards\n'+seriesStats().filter(x=>x.owned).map(x=>x.c.name+': '+x.owned+'/'+x.total).join('\n')}
async function shareSummary(){
 const text=summaryText();if(navigator.share){try{await navigator.share({title:'My Pony Card Vault collection',text});return}catch(e){if(e.name==='AbortError')return}}
 const area=make('textarea');area.value=text;area.rows=8;area.readOnly=true;const copyButton=make('button','primary','Copy summary');copyButton.onclick=async()=>{try{await navigator.clipboard.writeText(text);toast('Summary copied')}catch(e){area.select();toast('Select and copy the text.')}};showDialog('Share collection summary',[make('p','muted','This summary does not include your email or nickname.'),area,copyButton]);
}
byId('shareSummary').onclick=shareSummary;byId('shareStats').onclick=shareSummary;
function printChecklist(status,series){
 const print=byId('printArea');print.replaceChildren(make('h1','','Pony Card Vault checklist'),make('p','',status==='all'?'All listed cards':status==='missing'?'Missing cards':status==='owned'?'Collected cards':'Wishlist'));
 for(const c of collections.filter(c=>series==='all'||c.id===series)){
  const rows=(catalog?catalogByGroup.get(c.id)||[]:legacyCards(c)).filter(x=>status==='all'||status==='owned'&&qty(x.k)>0||status==='missing'&&!qty(x.k)||status==='wishlist'&&state[x.k+'|wish']);if(!rows.length)continue;print.append(make('h2','',c.name));const grid=make('div','print-grid');for(const x of rows)grid.append(make('div','print-row',(qty(x.k)?'☑ ':'☐ ')+(x.name||x.r+' '+(x.i+1))+' · '+displayCode(x)+' · '+x.r));print.append(grid)
 }
 print.append(make('p','','Card facts: MLP Merch — data.mlpmerch.com/kayou-cards/; Chinese checklist: Kura Kira — kurakira.app; photo references: PakraCards — pakracards.com/dex'));byId('dialog').close();window.print();
}
byId('printOpen').onclick=()=>{const mode=make('select');for(const [v,label] of [['owned','My collection'],['missing','Missing cards'],['wishlist','Wishlist'],['all','All cards']])mode.append(new Option(label,v));const series=make('select');series.append(new Option('All series','all'),...collections.map(c=>new Option(c.name,c.id)));const l1=make('label','','Cards');l1.append(mode);const l2=make('label','','Series');l2.append(series);const button=make('button','primary','Print or save as PDF');button.onclick=()=>printChecklist(mode.value,series.value);showDialog('Printable checklist',[l1,l2,make('p','muted','Choose one series to keep the checklist compact, or print all series.'),button])};
let installPrompt=null;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e;byId('installStatus').textContent='Ready to install.'});
window.addEventListener('appinstalled',()=>{byId('installStatus').textContent='Card Vault installed.';installPrompt=null});
byId('installApp').onclick=async()=>{if(installPrompt){await installPrompt.prompt();const choice=await installPrompt.userChoice;installPrompt=null;byId('installStatus').textContent=choice.outcome==='accepted'?'Installation requested.':'Installation canceled.';}else if(window.matchMedia('(display-mode: standalone)').matches||navigator.standalone){byId('installStatus').textContent='You are already using the installed app.'}else{showDialog('Install Card Vault',[make('p','','On iPhone/iPad: open in Safari, tap Share, and select Add to Home Screen. On Android or desktop Chrome: use the browser menu and choose Install app or Add to Home screen.')])}};
function mergeFields(remote,local){
 const out=Object.create(null);for(const source of [remote,local])if(validObject(source))for(const [k,x] of Object.entries(source)){if(k==='__proto__'||k==='constructor'||k==='prototype'||k.length>500||!validObject(x)||typeof x.t!=='string'||!('v'in x))continue;if(!out[k]||x.t>out[k].t)out[k]=x;const ms=Number(x.t.split('-')[0]);if(Number.isSafeInteger(ms)&&ms<Date.now()+86400000)clock=Math.max(clock,ms)}
 return out;
}
function fieldsToState(fields){const o=Object.create(null);for(const [k,x] of Object.entries(fields))if(x.v!==null)o[k]=clone(x.v);return o}
function equalFields(a,b){const ka=Object.keys(a||{}),kb=Object.keys(b||{});return ka.length===kb.length&&ka.every(k=>b[k]?.t===a[k]?.t&&JSON.stringify(b[k].v)===JSON.stringify(a[k].v))}
function syncMessage(msg){cloudLast=msg;byId('syncStatus').textContent=msg;if(view==='home')renderHome()}
function scheduleSync(){if(!activeUser||!client)return;clearTimeout(syncTimer);syncTimer=setTimeout(()=>syncCloud(),900)}
async function cloudDailyBackup(uid,fields){
 if(!activeUser||activeUser.id!==uid||!Object.keys(fields).length)return;
 const day=localDay();try{
  const {data,error}=await client.from('vault_backups').select('backup_day').eq('user_id',uid).eq('backup_day',day).maybeSingle();
  if(error)throw error;
  if(!data){const {error:ins}=await client.from('vault_backups').insert({user_id:uid,backup_day:day,fields});if(ins&&ins.code!=='23505')throw ins}
  const cutoff=new Date(Date.now()-30*86400000).toISOString().slice(0,10);await client.from('vault_backups').delete().eq('user_id',uid).lt('backup_day',cutoff);
 }catch(e){syncMessage('Collection synced. Automatic cloud backup will retry later.')}
}
async function syncCloud(){
 if(!activeUser||!client)return;
 if(syncing){syncAgain=true;return}
 syncing=true;syncAgain=false;const uid=activeUser.id;syncMessage('Syncing your private vault…');
 try{
  for(let attempt=0;attempt<3;attempt++){
   const {data:remote,error}=await client.from('vault_sync').select('fields,revision').eq('user_id',uid).maybeSingle();if(error)throw error;
   if(!activeUser||activeUser.id!==uid)return;
   // A brand-new account can explicitly import the prior device collection.
   if(!remote&&!Object.keys(journal).length&&!Object.keys(state).length){
    const guest=read(KEY,{});if(validObject(guest)&&Object.keys(guest).length&&confirm('Copy your existing device collection into this new private account? Your existing device copy will stay saved.')){state=safeState(guest);journal=initialJournal(state);savedState=clone(state);write(stateKey(),state);write(journalKey(),journal);}
   }
   const remoteFields=validObject(remote?.fields)?remote.fields:{};
   const merged=mergeFields(remoteFields,journal);let success=false;
   if(remote&&equalFields(remoteFields,merged))success=true;
   else if(!remote){
    const {error:insertError}=await client.from('vault_sync').insert({user_id:uid,fields:merged,revision:0});if(insertError&&insertError.code!=='23505')throw insertError;success=!insertError;
   }else{
    const {data,error:upError}=await client.from('vault_sync').update({fields:merged,revision:Number(remote.revision)+1,updated_at:now()}).eq('user_id',uid).eq('revision',remote.revision).select('revision').maybeSingle();if(upError)throw upError;success=!!data;
   }
   if(!success)continue;if(!activeUser||activeUser.id!==uid)return;
   journal=mergeFields(merged,journal);state=fieldsToState(journal);persist({backup:false,remote:true});migrateLegacy();if(!equalFields(journal,merged))syncAgain=true;
   syncMessage('Synced '+new Date().toLocaleTimeString([], {hour:'numeric',minute:'2-digit'}));renderCurrent();
   await cloudDailyBackup(uid,Object.keys(remoteFields).length?remoteFields:merged);return;
  }
  throw Error('Another device is updating your vault. Please try Sync now.');
 }catch(e){syncMessage('Changes saved on this device. Cloud sync is unavailable; try Sync now when connected.')}
 finally{syncing=false;if(syncAgain&&activeUser)scheduleSync()}
}
function updateAccountUI(){
 byId('signedOutPanel').hidden=!!activeUser;byId('signedInPanel').hidden=!activeUser;byId('accountEmail').textContent=activeUser?.email||'';
 byId('syncStatus').textContent=activeUser?(cloudLast||'Preparing cloud sync…'):'';
 if(!authReady){byId('signIn').disabled=true;byId('signUp').disabled=true;byId('authMessage').textContent='Account service is unavailable. Your collection still works locally.'}
 else{byId('signIn').disabled=sessionLoading;byId('signUp').disabled=sessionLoading;}
}
function setAuthMessage(msg){byId('authMessage').textContent=msg}
async function setActiveUser(user){
 if(user&&activeUser?.id===user.id)return;
 if(!user&&!activeUser)return;
 clearTimeout(syncTimer);
 if(user){
  activeUser=user;state=read(stateKey(),{});if(!validObject(state))state={};journal=read(journalKey(),{});if(!validObject(journal))journal={};if(!Object.keys(journal).length&&Object.keys(state).length)journal=initialJournal(state);savedState=clone(state);cloudLast='';updateAccountUI();renderCurrent();await syncCloud();
 }else{activeUser=null;state=read(KEY,{});if(!validObject(state))state={};journal={};savedState=clone(state);cloudLast='';updateAccountUI();renderCurrent()}
}
async function initAuth(){
 if(!window.supabase?.createClient){updateAccountUI();return}
 try{
  client=window.supabase.createClient(CLOUD_URL,CLOUD_KEY,{auth:{storageKey:'pony-vault-auth-v3',persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});authReady=true;updateAccountUI();
  client.auth.onAuthStateChange((event,session)=>{setTimeout(()=>{if(event==='PASSWORD_RECOVERY'){navigate('account');byId('passwordRecovery').hidden=false;}setActiveUser(session?.user||null)},0)});
  const {data,error}=await client.auth.getSession();if(error)throw error;if(data.session?.user)await setActiveUser(data.session.user);
 }catch(e){setAuthMessage('Account connection unavailable. Your device collection is still safe.')}
}
function credentials(){const email=byId('authEmail').value.trim(),password=byId('authPassword').value;if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))throw Error('Enter a valid email.');if(password.length<8)throw Error('Use a password with at least eight characters.');return {email,password}}
async function authSubmit(kind){
 if(!client||sessionLoading)return;sessionLoading=true;updateAccountUI();
 try{const {email,password}=credentials();const res=kind==='signup'?await client.auth.signUp({email,password,options:{emailRedirectTo:SITE}}):await client.auth.signInWithPassword({email,password});if(res.error)throw res.error;byId('authPassword').value='';if(res.data.session){await setActiveUser(res.data.session.user);toast('Signed in')}else setAuthMessage('Check your email to confirm your account, then return here and sign in.')}
 catch(e){setAuthMessage(e.message||'Account request failed.')}finally{sessionLoading=false;updateAccountUI()}
}
byId('authForm').onsubmit=e=>{e.preventDefault();authSubmit('signin')};byId('signUp').onclick=()=>authSubmit('signup');
byId('resetPassword').onclick=async()=>{if(!client)return;const email=byId('authEmail').value.trim();if(!email){setAuthMessage('Enter your account email first.');return}const {error}=await client.auth.resetPasswordForEmail(email,{redirectTo:SITE});setAuthMessage(error?'Password reset could not be requested.': 'If an account matches, check your email for the reset link.')};
byId('savePassword').onclick=async()=>{if(!client)return;const password=byId('newPassword').value;if(password.length<8){toast('Use at least eight characters');return}const {error}=await client.auth.updateUser({password});if(error){toast('Password could not be updated');return}byId('passwordRecovery').hidden=true;byId('newPassword').value='';toast('Password updated')};
byId('syncNow').onclick=()=>syncCloud();
byId('signOut').onclick=async()=>{if(!client)return;clearTimeout(syncTimer);await syncCloud();const {error}=await client.auth.signOut();if(error){toast('Could not sign out. Try again.');return}await setActiveUser(null);toast('Signed out')};
byId('importGuest').onclick=()=>{if(!activeUser)return;const guest=read(KEY,{});if(!validObject(guest)||!Object.keys(guest).length){toast('No device collection to merge');return}if(!confirm('Merge the device collection into this account? Matching quantities use the larger count, and wishlist entries are combined.'))return;change(()=>{for(const [k,v] of Object.entries(guest)){if(typeof v==='number'&&typeof state[k]==='number')state[k]=Math.max(v,state[k]);else if(k==='meta|categories'&&Array.isArray(v))state[k]=[...new Set([...categories(),...v])].slice(0,100);else if(!(k in state))state[k]=v}},'Device records merged');migrateLegacy();renderCurrent()};
byId('cloudBackups').onclick=async()=>{
 if(!client||!activeUser)return;const uid=activeUser.id;
 const {data,error}=await client.from('vault_backups').select('backup_day,created_at').eq('user_id',uid).order('backup_day',{ascending:false}).limit(30);
 if(error){toast('Could not load cloud backups');return}
 const list=[make('p','muted','Daily snapshots are kept for up to 30 days when sync is active. Choose a backup to restore.')];
 if(!data?.length)list.push(make('p','muted','No cloud backups yet. Sync your collection to make one.'));
 for(const item of data||[]){const b=make('button','secondary','Restore '+item.backup_day);b.onclick=async()=>{const {data:row,error}=await client.from('vault_backups').select('fields').eq('user_id',uid).eq('backup_day',item.backup_day).single();if(error||!row){toast('Could not read that backup');return}restoreState(fieldsToState(mergeFields({},row.fields)))};list.push(b)}
 showDialog('Cloud backups',list);
};
window.addEventListener('online',()=>{if(activeUser)scheduleSync()});document.addEventListener('visibilitychange',()=>{if(!document.hidden&&activeUser)scheduleSync()});setInterval(()=>{if(activeUser&&!document.hidden)scheduleSync()},60000);

// Catalog-aware OCR matching. No photo or recognized text is sent to a server.
function makeCodeMatcher(rows){
 const ascii=s=>String(s||'').normalize('NFKC').toUpperCase().replace(/[^A-Z0-9]/g,'');
 const sig=s=>String(s||'').normalize('NFKC').toUpperCase().replace(/[◊♦◆]/g,'◇').replace(/[^A-Z0-9◇※]/g,'');
 const families=['MLPME','MLPSE','FME','INT','RBE','BRE','SD','BP','TK','YH','HY'];
 const byCode=new Map();
 for(const r of rows||[]){const k=ascii(r.code);if(!k)continue;let g=byCode.get(r.code);if(!g){g={code:r.code,key:k,signature:sig(r.code),family:families.find(f=>k.startsWith(f)),rows:[]};byCode.set(r.code,g)}g.rows.push(r)}
 const groups=[...byCode.values()];
 const confusions=['0ODQ','1IL','2Z','5S','6G','8B','7T'];
 const cost=(a,b)=>a===b?0:confusions.some(s=>s.includes(a)&&s.includes(b))?.28:1.08;
 function closePrefix(s,f){if(!f)return true;for(let i=0;i<=s.length-f.length;i++){let d=0;for(let j=0;j<f.length;j++)d+=cost(s[i+j],f[j]);if(d<=(f.length>=4?1.1:.65))return true}return false}
 // A complete candidate must match, permitting OCR substitutions, one missing or extra character.
 // Prefix/suffix outside the candidate are free, but no missing catalog digits are free.
 function distance(key,s){
  let prev=new Float32Array(s.length+1),next=new Float32Array(s.length+1);
  for(let i=1;i<=key.length;i++){next[0]=i*.95;for(let j=1;j<=s.length;j++)next[j]=Math.min(prev[j]+.95,next[j-1]+.95,prev[j-1]+cost(key[i-1],s[j-1]));let swap=prev;prev=next;next=swap}
  let best=Infinity;for(let j=1;j<=s.length;j++)if(prev[j]<best)best=prev[j];return best;
 }
 function find(text,rough=false){
  const raw=String(text||'').normalize('NFKC').toUpperCase().slice(0,12000),lines=raw.split(/\r?\n/).filter(s=>s.trim());
  const snippets=new Set();for(let i=0;i<lines.length;i++){
   const line=lines[i].slice(0,200);snippets.add(line);
   // Codes sometimes wrap onto two OCR lines. Limit this to short lines rather than paragraphs.
   if(i+1<lines.length&&line.length<=30&&lines[i+1].length<=30)snippets.add(line+' '+lines[i+1]);
   for(const t of line.split(/\s{2,}|[|;:]/))if(t.length>=4&&t.length<80)snippets.add(t);
  }
  const candidates=[...snippets].map(raw=>({raw,compact:ascii(raw),signature:sig(raw)})).filter(s=>s.compact.length>=4&&/\d/.test(s.compact)).slice(0,80);
  if(!candidates.length)return[];
  const exact=[];
  for(const g of groups){for(const s of candidates){if(g.key.length<6){if(g.family==='TK'&&new RegExp('(?:^|[^A-Z0-9])T\\s*K\\s*[-–— ]?\\s*'+g.key.slice(2)+'(?:$|[^A-Z0-9])').test(s.raw)){exact.push({...g,score:0});break}}else if(s.compact.includes(g.key)){exact.push({...g,score:s.signature.includes(g.signature)?0:.14});break}}}
  if(exact.length)return exact.sort((a,b)=>a.score-b.score||b.key.length-a.key.length||a.code.localeCompare(b.code)).slice(0,20);
  const result=[];
  for(const g of groups){
   let best=Infinity;
   for(const s of candidates){
    // Short token cards need explicit boundaries to avoid random numbers being read as codes.
    if(g.key.length<6){
     if(g.family==='TK'){const t=s.raw.match(/(?:^|[^A-Z0-9])T\s*K\s*[-–— ]?\s*([0OQD])\s*([0-9OILZSBGT])(?:$|[^A-Z0-9])/);if(t){const d=cost(g.key[2],t[1])+cost(g.key[3],t[2]);if(d<=.56)best=Math.min(best,d+.25)}}
     continue;
    }
    if(s.compact.includes(g.key)){const exact=s.signature.includes(g.signature);best=Math.min(best,exact?0:.14);continue}
    if(s.compact.length<g.key.length-2)continue;
    const close=closePrefix(s.compact,g.family),limit=g.key.length>=11?1.4:g.key.length>=7?1.02:.6;
    if(close){const d=distance(g.key,s.compact);if(d<=limit)best=Math.min(best,d+.25)}
    // Only a focused crop can use a weaker prefix when the printed suffix is still strong.
    if(rough&&g.key.length>=10&&s.compact.length<=g.key.length+8&&s.compact.length>=g.key.length-3){const suffix=g.key.slice(-7);const sd=distance(suffix,s.compact);if(sd<=.65){const d=distance(g.key,s.compact);if(d<=3.65)best=Math.min(best,d+.9)}}
   }
   if(Number.isFinite(best))result.push({...g,score:best});
  }
  return result.sort((a,b)=>a.score-b.score||b.key.length-a.key.length||a.code.localeCompare(b.code)).slice(0,20);
 }
 return {find,ascii,sig};
}


function fitScanEdge(points){
 const fit=p=>{let sx=0,sy=0,sxx=0,sxy=0;for(const [x,y] of p){sx+=x;sy+=y;sxx+=x*x;sxy+=x*y}const n=p.length,den=n*sxx-sx*sx,a=Math.abs(den)>1e-8?(n*sxy-sx*sy)/den:0;return [a,(sy-a*sx)/n]};
 if(points.length<5)return null;let ab=fit(points);const ds=points.map(([x,y])=>Math.abs(y-ab[0]*x-ab[1])).sort((a,b)=>a-b),lim=Math.max(1.7,ds[Math.floor(ds.length*.65)]*2.5);const clean=points.filter(([x,y])=>Math.abs(y-ab[0]*x-ab[1])<=lim);return clean.length>=5?fit(clean):ab;
}
function scanQuad(rowL,rowR,colT,colB,left,right,top,bottom,W,H){const l=[],r=[],t=[],b=[],w=right-left,h=bottom-top;
 for(let y=Math.round(top+h*.14);y<top+h*.86;y++)if(rowR[y]-rowL[y]>w*.65){l.push([y,rowL[y]]);r.push([y,rowR[y]])}
 for(let x=Math.round(left+w*.14);x<left+w*.86;x++)if(colB[x]-colT[x]>h*.65){t.push([x,colT[x]]);b.push([x,colB[x]])}
 const L=fitScanEdge(l),R=fitScanEdge(r),T=fitScanEdge(t),B=fitScanEdge(b);if(!L||!R||!T||!B)return null;
 const intersect=([a,z],[c,d])=>{const x=(a*d+z)/(1-a*c),y=c*x+d;return [x/W,y/H]};const q=[intersect(L,T),intersect(R,T),intersect(R,B),intersect(L,B)];
 if(q.some(p=>p.some(v=>!Number.isFinite(v)||v<-.025||v>1.025)))return null;return q.map(p=>p.map(v=>Math.max(0,Math.min(1,v))));
}
function detectCardRect(pixels,W,H){
 const n=W*H,border=[];for(let y=0;y<H;y+=2)for(let x=0;x<W;x+=2)if(x<3||y<3||x>=W-3||y>=H-3){const i=(y*W+x)*4;border.push([pixels[i],pixels[i+1],pixels[i+2]])}
 const median=a=>a.sort((x,y)=>x-y)[Math.floor(a.length/2)]||0,bg=[0,1,2].map(c=>median(border.map(x=>x[c]))),bl=.299*bg[0]+.587*bg[1]+.114*bg[2];
 const configs=[bl<100?{kind:'light',threshold:Math.max(100,bl+62)}:{kind:'different',threshold:63},{kind:'different',threshold:75},{kind:'different',threshold:48}];let best=null;
 for(const cfg of configs){
  let mask=new Uint8Array(n);
  for(let i=0,p=0;i<n;i++,p+=4){const r=pixels[p],g=pixels[p+1],b=pixels[p+2],l=.299*r+.587*g+.114*b,d=Math.sqrt((r-bg[0])**2+(g-bg[1])**2+(b-bg[2])**2);mask[i]=cfg.kind==='light'?Number(l>cfg.threshold):Number(d>cfg.threshold)}
  // Close narrow gaps before connected-component detection.
  let dil=new Uint8Array(n),closed=new Uint8Array(n);
  for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){let p=y*W+x;dil[p]=mask[p]||mask[p-1]||mask[p+1]||mask[p-W]||mask[p+W]?1:0}
  for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){let p=y*W+x;closed[p]=dil[p]&&dil[p-1]&&dil[p+1]&&dil[p-W]&&dil[p+W]?1:0}
  const seen=new Uint8Array(n),queue=new Int32Array(n);
  for(let i=0;i<n;i++){if(!closed[i]||seen[i])continue;let head=0,tail=0;queue[tail++]=i;seen[i]=1;let left=W,right=0,top=H,bottom=0;
   while(head<tail){let q=queue[head++],x=q%W,y=Math.floor(q/W);left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);
    for(const k of [x>0?q-1:-1,x<W-1?q+1:-1,y>0?q-W:-1,y<H-1?q+W:-1])if(k>=0&&closed[k]&&!seen[k]){seen[k]=1;queue[tail++]=k}
   }
   const w=right-left+1,h=bottom-top+1,area=w*h,cover=tail/area,ratio=w/h;
   if(tail<n*.055||w<W*.2||h<H*.2||cover<.53||ratio<.40||ratio>2.4||area>n*.96)continue;
   const aspect=Math.min(Math.abs(Math.log(ratio/.71)),Math.abs(Math.log(ratio/1.41)));
   const edgePenalty=(left< W*.025?1:0)+(right>W*.975?1:0)+(top<H*.025?1:0)+(bottom>H*.975?1:0);const score=tail/n*1.4+cover*1.2-aspect*1.25-edgePenalty*.7+(cfg.kind==='light'?.35:0);
   if(!best||score>best.score){const rowL=new Int32Array(H).fill(W),rowR=new Int32Array(H).fill(-1),colB=new Int32Array(W).fill(-1),colT=new Int32Array(W).fill(H);for(let k=0;k<tail;k++){const q=queue[k],xx=q%W,yy=Math.floor(q/W);rowL[yy]=Math.min(rowL[yy],xx);rowR[yy]=Math.max(rowR[yy],xx);colB[xx]=Math.max(colB[xx],yy);colT[xx]=Math.min(colT[xx],yy)}
    const ls=[],rs=[];for(let yy=Math.round(top+.10*h);yy<Math.round(top+.90*h);yy++){if(rowR[yy]-rowL[yy]>w*.6){ls.push(rowL[yy]);rs.push(rowR[yy])}}ls.sort((a,b)=>a-b);rs.sort((a,b)=>a-b);const L=ls.length?ls[Math.floor(ls.length*.12)]:left,R=rs.length?rs[Math.floor(rs.length*.88)]:right,ww=R-L+1;
    const bottomRows=[];for(let xx=Math.round(L+ww*.64);xx<=Math.min(W-1,Math.round(L+ww*.94));xx++)if(colB[xx]>top+h*.75)bottomRows.push(colB[xx]);
    const lower=bottomRows.length?median(bottomRows):bottom;best={score,x:L/W,y:top/H,w:ww/W,h:h/H,bottomRight:lower/H,aspectRatio:ww/h,quad:scanQuad(rowL,rowR,colT,colB,left,right,top,bottom,W,H)};
   }
  }
 }
 return best;
}

function findCardRect(source){
 const f=Math.min(1,320/Math.max(source.width,source.height)),small=scanCanvas(source.width*f,source.height*f),ctx=small.getContext('2d',{willReadFrequently:true});ctx.drawImage(source,0,0,small.width,small.height);const p=ctx.getImageData(0,0,small.width,small.height);const rect=detectCardRect(p.data,small.width,small.height);small.width=small.height=1;return rect;
}
function clampBox(rect){const x=Math.max(0,Math.min(.995,rect[0])),y=Math.max(0,Math.min(.995,rect[1]));return [x,y,Math.max(.004,Math.min(1-x,rect[2])),Math.max(.004,Math.min(1-y,rect[3]))]}
function cardCodeRegions(r){
 if(!r)return [];
 const {x,y,w,h}=r,br=r.bottomRight||y+h;
 if(r.aspectRatio>1.05)return [];
 // Most portrait cards print small codes along their lower edge. Use several
 // positions on the detected card, rather than cropping the camera frame.
 return [
  {box:clampBox([x+.76*w,br-.042*h,.227*w,.030*h]),mode:'outline',angle:3,part:'lower-right code'},
  {box:clampBox([x+.748*w,br-.046*h,.242*w,.035*h]),mode:'outline',angle:0,part:'lower-right code'},
  {box:clampBox([x+.754*w,br-.040*h,.239*w,.032*h]),mode:'outline',angle:3,part:'lower-right code'},
  {box:clampBox([x+.73*w,br-.055*h,.265*w,.050*h]),mode:'outline',angle:0,part:'lower-right code'},
  {box:clampBox([x+.745*w,br-.048*h,.245*w,.043*h]),mode:'neutral',angle:3,part:'foil lettering'},
  {box:clampBox([x+.63*w,br-.072*h,.37*w,.070*h]),mode:'contrast',angle:0,part:'bottom-right edge'},
  {box:clampBox([x+.015*w,br-.055*h,.43*w,.055*h]),mode:'outline',angle:0,part:'bottom-left edge'},
  {box:clampBox([x,br-.08*h,w,.08*h]),mode:'contrast',angle:0,part:'bottom edge'}
 ];
}
function maxNeighborhood(src,W,H,r){
 let a=new Uint8Array(src.length),b=new Uint8Array(src.length);
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){let v=0;for(let k=Math.max(0,x-r);k<=Math.min(W-1,x+r);k++)v=Math.max(v,src[y*W+k]);a[y*W+x]=v}
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){let v=0;for(let k=Math.max(0,y-r);k<=Math.min(H-1,y+r);k++)v=Math.max(v,a[k*W+x]);b[y*W+x]=v}
 return b;
}
function codeCrop(source,box,style='outline',angle=0){
 box=clampBox(box);const sw=source.width*box[2],sh=source.height*box[3],scale=Math.min(5,Math.max(1,740/sw),1900/Math.max(sw,sh)),ww=sw*scale,hh=sh*scale,r=angle*Math.PI/180;
 const W=Math.ceil(Math.abs(ww*Math.cos(r))+Math.abs(hh*Math.sin(r))),H=Math.ceil(Math.abs(ww*Math.sin(r))+Math.abs(hh*Math.cos(r))),c=scanCanvas(W,H),ctx=c.getContext('2d',{willReadFrequently:true});
 ctx.fillStyle='#fff';ctx.fillRect(0,0,W,H);ctx.translate(W/2,H/2);ctx.rotate(r);ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.drawImage(source,source.width*box[0],source.height*box[1],sw,sh,-ww/2,-hh/2,ww,hh);ctx.setTransform(1,0,0,1,0,0);
 const im=ctx.getImageData(0,0,W,H),a=im.data,n=W*H,gray=new Uint8Array(n),sat=new Float32Array(n),hist=new Uint32Array(256);
 for(let i=0,p=0;i<n;i++,p+=4){const R=a[p],G=a[p+1],B=a[p+2],m=Math.max(R,G,B),mn=Math.min(R,G,B),v=Math.round(.299*R+.587*G+.114*B);gray[i]=v;sat[i]=(m-mn)/Math.max(m,1);hist[v]++}
 let hi=255,lo=0,acc=0;while(lo<254&&acc<n*.015)acc+=hist[lo++];acc=0;while(hi>1&&acc<n*.015)acc+=hist[hi--];lo=Math.max(0,lo-1);hi=Math.min(255,hi+1);if(hi-lo<40){lo=0;hi=255}
 const local=style==='outline'?maxNeighborhood(gray,W,H,Math.max(2,Math.min(8,Math.round(scale*1.5)))):null;
 for(let i=0,p=0;i<n;i++,p+=4){let v=gray[i];if(style==='outline'){v=sat[i]>.45?255:255-(local[i]-v)*6}
 else if(style==='neutral'){v=sat[i]>.45||v>191?255:Math.max(0,(v-103)*2.55)}
 else if(style==='invert'){v=255-(v-lo)*255/(hi-lo)}else if(style!=='raw'){v=(v-lo)*255/(hi-lo)}
 if(style!=='raw')a[p]=a[p+1]=a[p+2]=Math.max(0,Math.min(255,v));a[p+3]=255}
 ctx.putImageData(im,0,0);
 const margin=30,white=scanCanvas(W+margin*2,H+margin*2),out=white.getContext('2d');out.fillStyle='#fff';out.fillRect(0,0,white.width,white.height);out.drawImage(c,margin,margin);c.width=c.height=1;return white;
}
let scanToken=0,worker=null,ocrLoading=null,previewUrl='',scanSource=null,scanRotation=0,scanActive=false,matcherCache=null,matcherCatalog=null,manualCrop=null,focusMode=false,cropStart=null;
const OCR_CDN='https://cdn.jsdelivr.net/npm/tesseract.js@6.0.1/dist/tesseract.min.js';
function loadOCR(){
 if(window.Tesseract)return Promise.resolve();if(ocrLoading)return ocrLoading;
 ocrLoading=new Promise((resolve,reject)=>{const s=make('script');s.src=OCR_CDN;
 const timer=setTimeout(()=>{s.remove();ocrLoading=null;reject(Error('Recognition download timed out'))},30000);
 s.onload=()=>{clearTimeout(timer);resolve()};s.onerror=()=>{clearTimeout(timer);ocrLoading=null;reject(Error('Text recognition could not load'))};document.head.append(s)});return ocrLoading
}
function getMatcher(){if(matcherCatalog!==catalog||!matcherCache){matcherCatalog=catalog;matcherCache=makeCodeMatcher((catalog||[]).filter(r=>r.codeType!=='checklist'))}return matcherCache}
let scanExactCode='',scanExactId='';
function jumpToCode(code,exact=false){scanExactId='';legacyMode=false;navigate('browse',{keepFilters:false});byId('search').value=code;selectedSearch=code;scanExactCode=exact?code:'';renderLibrary()}
function showScanMatches(results,text,complete=true){
 const list=[...results.values()].sort((a,b)=>a.score-b.score||b.hits-a.hits||b.key.length-a.key.length||a.code.localeCompare(b.code));
 const best=list[0],wrap=byId('scanMatches');wrap.replaceChildren();wrap.hidden=false;byId('rawScanText').textContent=String(text||'').trim().slice(0,1800)||'No readable text was detected.';byId('rawScanDetails').hidden=!complete;
 if(best){
  const matches=list.filter(x=>x.score<=best.score+.85).slice(0,8);
  const exact=best.score<.15;
  wrap.append(make('p','',exact?'Code detected. Compare the suggestions with your card before adding it.':'Possible matches — check the printed code carefully before choosing.'));
  for(const [i,r] of matches.entries()){
   const b=make('button','secondary scan-result');const label=r.code+' · '+(r.rows.length>1?r.rows.length+' card versions':r.rows[0].name);
   if(i===0&&matches.length===1)b.append(make('strong','','Best match: '));b.append(document.createTextNode(label));b.onclick=()=>jumpToCode(r.code,true);wrap.append(b)
  }
  byId('scanCode').value=best.code;
  byId('scanStatus').textContent=complete?(exact?'Code found — choose a match':'Review suggested codes'):'Code candidates found — checking another view…';
 }else if(complete){
  const likely=String(text).split(/\r?\n/).map(s=>s.trim()).filter(s=>/[A-Z]{2}/i.test(s)&&/\d/.test(s)).sort((a,b)=>a.length-b.length)[0]||'';
  if(likely)byId('scanCode').value=likely.slice(0,100);
  wrap.textContent='No reliable match. Move closer to just the code, choose its position below, rotate the preview, or enter it manually.';
  byId('scanStatus').textContent='No reliable code detected';
 }
}
async function decodeScanImage(file){
 if('createImageBitmap'in window){try{return await createImageBitmap(file,{imageOrientation:'from-image'})}catch(e){}}
 const url=URL.createObjectURL(file);
 try{const img=new Image();img.src=url;await img.decode();return img}finally{URL.revokeObjectURL(url)}
}
function scanCanvas(w,h){const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c}
function orientImage(image,angle){
 const w=image.width||image.naturalWidth,h=image.height||image.naturalHeight;
 if(!w||!h)throw Error('Image could not be opened');const ratio=Math.min(1,2600/Math.max(w,h)),ww=w*ratio,hh=h*ratio;
 const swap=Math.abs(angle%180)===90,c=scanCanvas(swap?hh:ww,swap?ww:hh),ctx=c.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);ctx.translate(c.width/2,c.height/2);ctx.rotate(angle*Math.PI/180);ctx.drawImage(image,-ww/2,-hh/2,ww,hh);return c
}
function improveImage(source,region,style){
 const boxes={full:[0,0,1,1],bottom:[0,.58,1,.42],top:[0,0,1,.42],center:[.07,.28,.86,.44],left:[0,0,.42,1],right:[.58,0,.42,1]};
 const [x,y,w,h]=boxes[region]||boxes.full,sw=source.width*w,sh=source.height*h,scale=Math.min(2.6,Math.max(1,1800/Math.max(sw,sh)),2200/Math.max(sw,sh));
 const margin=18,c=scanCanvas(sw*scale+2*margin,sh*scale+2*margin),ctx=c.getContext('2d',{willReadFrequently:true});ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.drawImage(source,source.width*x,source.height*y,sw,sh,margin,margin,c.width-2*margin,c.height-2*margin);
 if(style==='original')return c;
 const im=ctx.getImageData(0,0,c.width,c.height),a=im.data,n=c.width*c.height,g=new Uint8Array(n),hist=new Uint32Array(256);
 for(let i=0,p=0;i<n;i++,p+=4){const v=Math.round(.299*a[p]+.587*a[p+1]+.114*a[p+2]);g[i]=v;hist[v]++}
 let lo=0,hi=255,acc=0;while(lo<254&&acc<n*.025)acc+=hist[lo++];acc=0;while(hi>1&&acc<n*.025)acc+=hist[hi--];lo=Math.max(0,lo-1);hi=Math.min(255,hi+1);if(hi-lo<55){lo=0;hi=255}
 const span=hi-lo||255,W=c.width,H=c.height;
 let threshold=128;if(style==='binary'){let total=0;for(let i=0;i<256;i++)total+=i*hist[i];let sum=0,w0=0,best=-1;for(let i=0;i<256;i++){w0+=hist[i];if(!w0||w0===n)continue;sum+=i*hist[i];const between=w0*(n-w0)*Math.pow(sum/w0-(total-sum)/(n-w0),2);if(between>best){best=between;threshold=i}}}
 // Local sharpening brings out faint printing, and optional inversion helps foil/white type.
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){let i=y*W+x,v=g[i];if(x>0&&x<W-1&&y>0&&y<H-1)v=Math.max(0,Math.min(255,Math.round(v*2-(g[i-1]+g[i+1]+g[i-W]+g[i+W])*.25)));
 if(style==='binary')v=v<threshold?0:255;else v=Math.max(0,Math.min(255,(v-lo)*255/span));
 if(style==='invert')v=255-v;else if(style==='high')v=Math.max(0,Math.min(255,(v-128)*1.55+128));
 const p=i*4;a[p]=a[p+1]=a[p+2]=v;a[p+3]=255}
 ctx.putImageData(im,0,0);return c
}
function setScanBusy(b){scanActive=b;byId('scanCancel').hidden=!b;byId('rescan').disabled=b||!scanSource;byId('rotateScan').disabled=b||!scanSource;byId('scanRegion').disabled=b;byId('scanMode').disabled=b;byId('scanScope').disabled=b;byId('focusCode').disabled=b||!scanSource;byId('focusApply').disabled=b||!manualCrop;}
function setCropMode(on){focusMode=on;byId('scanPreviewWrap').classList.toggle('crop-active',on);byId('cropHint').hidden=!on;byId('focusApply').hidden=!on;byId('focusCode').textContent=on?'Done selecting':(isVisualMode()?'Select card area':'Select code area');drawCropBox()}
function drawCropBox(){const el=byId('cropBox');el.hidden=!manualCrop;if(manualCrop){el.style.left=manualCrop[0]*100+'%';el.style.top=manualCrop[1]*100+'%';el.style.width=manualCrop[2]*100+'%';el.style.height=manualCrop[3]*100+'%'}byId('focusApply').disabled=!manualCrop||scanActive;}
function cropPoint(e){const r=byId('scanPreview').getBoundingClientRect();return [Math.max(0,Math.min(1,(e.clientX-r.left)/r.width)),Math.max(0,Math.min(1,(e.clientY-r.top)/r.height))]}
const cropWrap=byId('scanPreviewWrap');cropWrap.addEventListener('pointerdown',e=>{if(!focusMode||scanActive)return;e.preventDefault();cropStart=cropPoint(e);cropWrap.setPointerCapture(e.pointerId);manualCrop=[...cropStart,.005,.005];drawCropBox()});cropWrap.addEventListener('pointermove',e=>{if(!cropStart||!focusMode||scanActive)return;const p=cropPoint(e);manualCrop=[Math.min(cropStart[0],p[0]),Math.min(cropStart[1],p[1]),Math.abs(p[0]-cropStart[0]),Math.abs(p[1]-cropStart[1])];drawCropBox()});function endCrop(){if(!cropStart)return;cropStart=null;if(manualCrop[2]<.018||manualCrop[3]<.008){manualCrop=null;toast(isVisualMode()?'Drag a box around the entire card.':'Drag a box around the whole printed code.')}else byId('scanRegion').value='selected';drawCropBox()};cropWrap.addEventListener('pointerup',endCrop);cropWrap.addEventListener('pointercancel',endCrop);byId('focusCode').onclick=()=>setCropMode(!focusMode);byId('focusApply').onclick=()=>{if(!manualCrop)return;byId('scanRegion').value='selected';setCropMode(false);runScan()};
function updatePreview(c){if(previewUrl){URL.revokeObjectURL(previewUrl);previewUrl=''}byId('scanPreview').src=c.toDataURL('image/jpeg',.8);byId('scanPreview').hidden=false;byId('scanPreviewWrap').hidden=false;drawCropBox()}
async function runCodeScan(){
 if(!scanSource||scanActive)return;if(!catalog){byId('scanStatus').textContent='Wait for the card catalog to finish loading, then retry.';return}
 const token=++scanToken;setScanBusy(true);byId('scanMatches').hidden=true;byId('rawScanDetails').hidden=true;byId('scanZoomWrap').hidden=true;byId('scanZoomLabel').textContent='Zoomed code area';byId('scanStatus').textContent='Loading text recognition…';byId('scanCode').value='';
 const region=byId('scanRegion').value,results=new Map();let allText='',ownWorker=null,oriented;
 try{
  oriented=orientImage(scanSource,scanRotation);updatePreview(oriented);await loadOCR();if(token!==scanToken)return;
  ownWorker=await window.Tesseract.createWorker('eng',1,{workerPath:'https://cdn.jsdelivr.net/npm/tesseract.js@6.0.1/dist/worker.min.js',corePath:'https://cdn.jsdelivr.net/npm/tesseract.js-core@6.0.0',langPath:'https://cdn.jsdelivr.net/npm/@tesseract.js-data/eng@1.0.0/4.0.0_best_int',logger:m=>{if(token!==scanToken)return;if(m.status==='recognizing text')byId('scanStatus').textContent='Reading card code… '+Math.round(m.progress*100)+'%';else if(m.status==='loading language traineddata')byId('scanStatus').textContent='Downloading recognition model…'}});
  if(token!==scanToken){await ownWorker.terminate();ownWorker=null;return}worker=ownWorker;
  const firstMode=oriented.width/oriented.height>1.85?'7':'11';
  let focused=[];
  if(region==='auto'&&oriented.width/oriented.height<1.35){byId('scanStatus').textContent='Finding the card edges…';focused=cardCodeRegions(findCardRect(oriented))}
  if(region==='selected'&&manualCrop){focused=[['outline',3],['outline',0],['neutral',0],['contrast',0],['raw',0],['invert',0]].map(([mode,angle])=>({box:manualCrop,mode,angle,part:'selected code area'}))}
  const fallback=region==='auto'?[['full','raw',firstMode,false],['full','contrast','11',false],['full','binary',firstMode,false],['bottom','high','6',true],['top','high','6',true],['center','contrast','11',false],['full','invert','11',false]]:region==='selected'?[]:[[region,'original','7',false],[region,'contrast','11',false],[region,'binary','7',false],[region,'high','6',true],[region,'invert','11',false]];
  const plan=[...focused.map(c=>({focus:c})),...fallback.map(p=>({fallback:p}))];if(!plan.length)throw Error('Select a code area first.');
  for(let i=0;i<plan.length;i++){
   if(token!==scanToken)return;
   const item=plan[i];let canvas,psm,whitelist;
   if(item.focus){const {box,mode,angle,part}=item.focus;byId('scanStatus').textContent='Reading '+part+' · '+(i+1)+' of '+plan.length;canvas=codeCrop(oriented,box,mode,angle);psm='7';whitelist=true;
    if(i===0){const preview=codeCrop(oriented,box,'raw',angle);byId('scanZoom').src=preview.toDataURL('image/jpeg',.88);byId('scanZoomWrap').hidden=false;preview.width=preview.height=1}
   }else{const [part,style,mode,w]=item.fallback;byId('scanStatus').textContent='Checking photo · pass '+(i+1)+' of '+plan.length;canvas=style==='raw'?oriented:improveImage(oriented,part,style);psm=mode;whitelist=w;}
   const encoded=canvas.toDataURL('image/png');if(canvas!==oriented)canvas.width=canvas.height=1;await ownWorker.setParameters({tessedit_pageseg_mode:psm,user_defined_dpi:'300',tessedit_char_whitelist:whitelist?'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789- ':''});
   const result=await ownWorker.recognize(encoded,{}, {text:true,blocks:true});if(token!==scanToken)return;
   const s=result?.data?.text||result?.data?.blocks?.map(b=>b.text||'').join('\n')||'';allText+=s+'\n';for(const r of getMatcher().find(s,!!item.focus)){
    const prior=results.get(r.code);results.set(r.code,{...r,score:Math.min(r.score,prior?.score??Infinity),hits:(prior?.hits||0)+1});
   }
   if(results.size){showScanMatches(results,allText,false);const sorted=[...results.values()].sort((a,b)=>a.score-b.score||b.hits-a.hits);
    if(sorted.some(r=>r.score===0))break;
    if(i>=2&&sorted[0].hits>=2&&sorted[0].score<.9)break;
    if(i>=2&&item.focus&&sorted[0].score<=2.6&&(!sorted[1]||sorted[1].score-sorted[0].score>.9)&&sorted[0].key.length>=10)break;
   }
  }
  if(token===scanToken)showScanMatches(results,allText,true);
 }catch(e){if(token===scanToken){byId('scanStatus').textContent='Recognition could not finish. Retry or enter the code manually.';if(results.size)showScanMatches(results,allText,true);toast('Scanning unavailable — manual search still works.')}}
 finally{if(ownWorker){try{await ownWorker.terminate()}catch(e){}if(worker===ownWorker)worker=null}if(oriented)oriented.width=oriented.height=1;if(token===scanToken)setScanBusy(false)}
}

let visualIndexPromise=null,visualReferenceCache=new Map(),visualUnavailable=new Set(),visualRateLimited=false,visualController=null;
function isVisualMode(){return byId('scanMode').value==='visual'}
function refreshScanMode(){
 const imageMode=isVisualMode();byId('scanRegionWrap').hidden=imageMode;byId('scanScopeWrap').hidden=!imageMode;byId('focusApply').textContent=imageMode?'Scan selected card':'Scan selected code';
 byId('cropHint').textContent=imageMode?'Drag a box around the entire card, then scan the selected area.':'Drag a box around the complete printed code, then scan the selected area.';
 byId('scanIntro').textContent=imageMode?'Take a full-card photo. The scanner compares artwork and shows the closest reference images. Choose a series for a more focused scan of newly added photos.':'Photograph the printed card code for text recognition and code matching.';
 if(!scanActive)setCropMode(false);byId('scanStatus').textContent=scanSource?'Ready to scan again.':'Take a photo of the whole card.';
}
byId('scanScope').onchange=()=>{byId('scanMatches').hidden=true;byId('scanStatus').textContent=scanSource?'Ready to scan again with this series.':'Take a photo of the whole card.'};
byId('scanMode').onchange=()=>{manualCrop=null;byId('scanRegion').value='auto';byId('scanMatches').hidden=true;byId('rawScanDetails').hidden=true;byId('scanZoomWrap').hidden=true;refreshScanMode()};
async function visualIndex(){
 if(visualIndexPromise)return visualIndexPromise;
 visualIndexPromise=(async()=>{
  const m=await requestJson('./visual-index-manifest.json',14000);if(m.version!==1||!Array.isArray(m.parts))throw Error('Invalid visual index');
  const parts=await Promise.allSettled(m.parts.filter(p=>/^visual-index-[0-9]{2}\.json$/.test(p)).map(p=>requestJson('./'+p,20000)));
  for(const part of parts)if(part.status==='fulfilled'&&Array.isArray(part.value))for(const r of part.value){if(!Array.isArray(r)||typeof r[0]!=='string')continue;const bytes=PonyVisual.decode(r[2]);if(bytes)visualReferenceCache.set(r[0],{id:r[0],hash:r[1],norm:PonyVisual.normalize(bytes)})}
  if(!visualReferenceCache.size)throw Error('Visual index unavailable');return m;
 })().catch(e=>{visualIndexPromise=null;throw e});return visualIndexPromise;
}
function visualEntries(rows){return rows.map(r=>visualReferenceCache.get(r.id)).filter((e,i)=>e&&e.hash===PonyVisual.hashUrl(rows[i].preview||''))}
function openVisualCard(card){
 legacyMode=false;navigate('browse',{keepFilters:false});resetFilters(false);byId('search').value=card.code||card.name;selectedSearch=card.code||card.name;scanExactId=card.id;scanExactCode='';renderLibrary();
}
function showVisualMatches(ranked,total,compared,building=false){
 const wrap=byId('scanMatches');wrap.replaceChildren();wrap.hidden=false;byId('rawScanDetails').hidden=true;
 const best=ranked[0];byId('scanStatus').textContent=building?'Comparing remaining reference photos…':best?'Review closest artwork matches':'No visual match available';
 wrap.append(make('p','visual-count','Compared '+fmt(compared)+' of '+fmt(total)+' selected catalog cards'+(building?' · loading remaining references…':compared<total?' · some reference images unavailable':'')+'.'));
 if(!best){wrap.append(make('p','muted',building?'Loading available reference photos…':'No indexed matches yet. Try the selected series or printed-code mode.'));return}
 wrap.append(make('p','muted',best.score>62?'No strong match. These are the closest available images; try a clearer photo or check the printed code.':'Compare the artwork, edition and printed code before choosing. Similar-looking card variants may appear together.'));
 const grid=make('div','visual-result-list');for(const [i,result] of ranked.entries()){
  const row=catalog.find(x=>x.id===result.id);if(!row)continue;const b=make('button','visual-result');b.type='button';
  const img=make('img');img.alt='';img.loading='lazy';img.decoding='async';img.referrerPolicy='no-referrer';if(row.preview&&safeCardImage(row.preview))img.src=row.preview;
  const info=make('span','visual-info');info.append(make('span','visual-rank',i===0?'Closest image match':'Similar artwork'),make('strong','',row.name),make('span','',row.series+' · '+row.subset+' · '+row.rarity),make('span','code',row.code),make('span','visual-open','Review card ›'));b.append(img,info);b.onclick=()=>openVisualCard(row);grid.append(b)
 }
 wrap.append(grid);if(compared<total&&!building){const p=make('p','muted','Some reference photos are still loading or unavailable. Choose the card’s series and scan again to focus on that set. Use the listed card number to confirm any match.');wrap.append(p)}
}
async function loadMissingVisual(rows,token,progress,focused=false){
 if(visualRateLimited)return;const missing=rows.filter(r=>{const e=visualReferenceCache.get(r.id);return (!e||e.hash!==PonyVisual.hashUrl(r.preview||''))&&!visualUnavailable.has(r.id)&&safeCardImage(r.preview)}).slice(0,focused?200:70);
 let i=0,done=0,stop=false;const control=new AbortController();visualController=control;
 const get=async()=>{while(i<missing.length&&!stop&&token===scanToken){const r=missing[i++];try{
  const response=await fetch(r.preview,{mode:'cors',credentials:'omit',referrerPolicy:'no-referrer',signal:control.signal});if(response.status===429){visualRateLimited=true;stop=true;control.abort();break}if(!response.ok)throw Error('Image unavailable');const blob=await response.blob();const im=await decodeScanImage(blob);try{const f=PonyVisual.signature(im);visualReferenceCache.set(r.id,{id:r.id,hash:PonyVisual.hashUrl(r.preview),norm:PonyVisual.normalize(f)})}finally{im.close?.()}
 }catch(e){if(!control.signal.aborted)visualUnavailable.add(r.id)}finally{done++;if(token===scanToken)progress(done,missing.length)}}};
 const deadline=setTimeout(()=>{stop=true;control.abort()},focused?45000:18000);try{await Promise.all([get(),get(),get()])}finally{clearTimeout(deadline);if(visualController===control)visualController=null}
}
async function runVisualScan(){
 if(!scanSource||scanActive)return;if(!catalog){byId('scanStatus').textContent='Wait for the card catalog to load, then scan again.';return}
 const token=++scanToken;setScanBusy(true);byId('scanMatches').hidden=true;byId('rawScanDetails').hidden=true;byId('scanZoomWrap').hidden=true;byId('scanCode').value='';
 const focus=byId('scanScope').value,rows=focus==='all'?catalog:catalog.filter(r=>r.group===focus);let oriented,queries;
 try{
  byId('scanStatus').textContent='Finding the card artwork…';oriented=orientImage(scanSource,scanRotation);updatePreview(oriented);
  const rect=manualCrop?null:findCardRect(oriented);queries=PonyVisual.queries(oriented,rect,manualCrop);byId('scanZoomLabel').textContent='Detected card area';byId('scanZoom').src=queries.preview.toDataURL('image/jpeg',.90);byId('scanZoomWrap').hidden=false;
  byId('scanStatus').textContent='Loading visual reference index…';try{await visualIndex()}catch(e){if(!rows.some(r=>safeCardImage(r.preview)))throw e}if(token!==scanToken)return;
  let entries=visualEntries(rows);byId('scanStatus').textContent='Comparing '+fmt(entries.length)+' reference cards…';await new Promise(r=>setTimeout(r,0));if(token!==scanToken)return;
  let ranked=PonyVisual.rank(queries.variants,entries,8);showVisualMatches(ranked,rows.length,entries.length,entries.length<rows.length&&!visualRateLimited);
  if(entries.length<rows.length&&!visualRateLimited){await loadMissingVisual(rows,token,(n,total)=>{if(token===scanToken)byId('scanStatus').textContent='Checking remaining artwork · '+n+' / '+total},focus!=='all');if(token!==scanToken)return;entries=visualEntries(rows);ranked=PonyVisual.rank(queries.variants,entries,8)}
  showVisualMatches(ranked,rows.length,entries.length,false);
 }catch(e){if(token===scanToken){byId('scanStatus').textContent='Visual comparison could not finish.';byId('scanMatches').hidden=false;byId('scanMatches').textContent='Try scanning again or switch to printed-code recognition.'}}
 finally{if(queries?.preview)queries.preview.width=queries.preview.height=1;if(oriented)oriented.width=oriented.height=1;if(token===scanToken)setScanBusy(false)}
}
function runScan(){return isVisualMode()?runVisualScan():runCodeScan()}

async function scanPhoto(file){
 if(!file)return;if(scanActive){toast('Cancel the current scan first.');return}
 if((file.type&&!file.type.startsWith('image/'))||file.size>30000000){toast('Choose a photo under 30 MB.');return}
 const token=++scanToken;setScanBusy(true);byId('scanStatus').textContent='Opening photo…';
 try{const image=await decodeScanImage(file);if(token!==scanToken){image.close?.();return}scanSource?.close?.();scanSource=image;scanRotation=0;manualCrop=null;setCropMode(false);byId('scanRegion').value='auto';setScanBusy(false);await runScan()}
 catch(e){if(token===scanToken){setScanBusy(false);byId('scanStatus').textContent='Could not open that photo. Choose a JPEG or PNG, or use the onscreen camera option.'}}
}
for(const id of ['cameraInput','photoInput'])byId(id).onchange=e=>{scanPhoto(e.target.files[0]);e.target.value=''};
byId('scanCancel').onclick=async()=>{scanToken++;visualController?.abort();const w=worker;worker=null;setScanBusy(false);byId('scanStatus').textContent='Scan canceled. You can retry the same photo.';if(w)try{await w.terminate()}catch(e){}};
byId('rotateScan').onclick=()=>{if(!scanSource||scanActive)return;scanRotation=(scanRotation+90)%360;manualCrop=null;setCropMode(false);byId('scanRegion').value='auto';const c=orientImage(scanSource,scanRotation);updatePreview(c);c.width=c.height=1;byId('scanStatus').textContent='Photo rotated. Tap Scan again.'};
byId('rescan').onclick=runScan;
byId('scanRegion').onchange=()=>{if(byId('scanRegion').value==='selected'&&!manualCrop){setCropMode(true);toast(isVisualMode()?'Select a box around the card first.':'Select a box around the code first.')}};
byId('scanFind').onclick=()=>{const code=byId('scanCode').value.trim();if(!code){toast('Enter or scan a card code first.');return}const found=getMatcher().find(code);if(found.length&&found[0].score===0&&found[0].code===code){jumpToCode(code,true);return}if(found.length){showScanMatches(new Map(found.map(x=>[x.code,{...x,hits:1}])),code,true);return}jumpToCode(code)};

/* Private binder studio and personal display preferences. Keys are additive and sync with the existing vault. */
const BINDER_COVERS=[['rose','Rose quartz'],['lavender','Twilight velvet'],['midnight','Moonlight leather'],['sky','Rainy sky'],['mint','Meadow green'],['honey','Golden orchard']];
const BINDER_SYMBOLS=['♡','✦','☾','✿','☁','♢','🌈'];
const BINDER_PONIES=['Twilight Sparkle','Pinkie Pie','Rainbow Dash','Fluttershy','Rarity','Applejack','Starlight Glimmer','Princess Celestia','Princess Luna','Sunset Shimmer','Spike','Other'];
const WIDGETS=[['stats','Collection counts', 'homeStats'],['progress','Series progress','homeProgressPanel'],['quick','Quick access','homeQuickPanel'],['favorites','Favorite card museum','homeMuseum'],['recent','Recently collected','recentPanel']];
function binderConfig(){
 const v=validObject(state['meta|binder'])?state['meta|binder']:{};
 return {name:typeof v.name==='string'&&v.name.trim()?v.name.trim().slice(0,42):'My pony collection',cover:BINDER_COVERS.some(c=>c[0]===v.cover)?v.cover:'rose',symbol:BINDER_SYMBOLS.includes(v.symbol)?v.symbol:'♡',size:[4,6,9].includes(Number(v.size))?Number(v.size):9,holo:v.holo!==false};
}
function personalProfile(){
 const v=validObject(state['meta|profile'])?state['meta|profile']:{};
 return {avatar:BINDER_SYMBOLS.includes(v.avatar)?v.avatar:'♡',pony:BINDER_PONIES.includes(v.pony)?v.pony:''};
}
function isFavorite(x){return state[x.k+'|favorite']===true}
function makeFavoriteButton(x,cls='binder-favorite'){
 const f=isFavorite(x),b=make('button',cls,f?'★ Favorite':'☆ Favorite');b.type='button';b.setAttribute('aria-pressed',String(f));b.setAttribute('aria-label',(f?'Remove favorite: ':'Mark favorite: ')+(x.name||x.r));b.title=f?'Remove from favorites':'Add to favorites';
 b.onclick=e=>{e.stopPropagation();change(()=>{if(f)delete state[x.k+'|favorite'];else state[x.k+'|favorite']=true},f?'Removed from favorites':'Added to favorites')};return b;
}
function favoriteRows(){return realCards().filter(x=>qty(x.k)>0&&isFavorite(x))}
function openFavoriteBinder(){binderMode='favorites';binderEditing=false;binderPage=0;navigate('binder',{keepFilters:false})}
function renderHomePersonal(){
 const profile=personalProfile(),widget=validObject(state['meta|homeWidgets'])?state['meta|homeWidgets']:{};
 byId('heroAvatar').textContent=profile.avatar;byId('homeProfile').hidden=!profile.pony;byId('homeProfile').textContent=profile.pony?'Favorite pony: '+profile.pony:'';
 for(const [k,,id] of WIDGETS)byId(id).hidden=widget[k]===false;
 const root=byId('museumCards');root.replaceChildren();const fav=favoriteRows();
 if(!fav.length){const msg=make('div','museum-empty');msg.append(make('span','museum-empty-symbol','☆'),make('p','','Your favorites belong here.'),make('p','muted','Tap the star on a collected card to display it in your museum.'));root.append(msg)}
 else for(const x of fav.slice(0,6)){const group=collections.find(c=>c.id===x.group);if(!group)continue;const item=make('div','museum-display');item.append(renderPocket(x,group),make('div','museum-plinth','★'));root.append(item)}
}
function renderPersonalSettings(){
 const v=personalProfile(),w=validObject(state['meta|homeWidgets'])?state['meta|homeWidgets']:{};
 byId('profileAvatar').value=v.avatar;byId('favoritePony').value=v.pony;
 byId('backgroundPattern').value=['plain','stars','hearts','confetti','clouds'].includes(prefs.pattern)?prefs.pattern:'plain';byId('backgroundMotion').checked=!!prefs.backgroundMotion;byId('reduceMotion').checked=!!prefs.reduceMotion;
 const root=byId('widgetSettings');root.replaceChildren();for(const [k,label] of WIDGETS){const l=make('label','widget-row'),box=make('input');box.type='checkbox';box.checked=w[k]!==false;box.onchange=()=>change(()=>{const old=validObject(state['meta|homeWidgets'])?state['meta|homeWidgets']:{};state['meta|homeWidgets']={...old,[k]:box.checked}},'Homepage updated');l.append(make('span','',label),box);root.append(l)}
}
function coverDialog(){
 const config=binderConfig(),wrapper=make('div','binder-design-form'),preview=make('div','cover-preview');const em=make('span','cover-preview-symbol',config.symbol),title=make('strong','',config.name);preview.dataset.cover=config.cover;preview.append(em,title);
 const titleInput=make('input');titleInput.maxLength=42;titleInput.value=config.name;titleInput.placeholder='Binder name';
 const cover=make('select');for(const [v,label] of BINDER_COVERS)cover.append(new Option(label,v));cover.value=config.cover;
 const symbol=make('select');for(const x of BINDER_SYMBOLS)symbol.append(new Option(x,x));symbol.value=config.symbol;
 const holo=make('input');holo.type='checkbox';holo.checked=config.holo;const holoLabel=make('label','setting-check');holoLabel.append(holo,document.createTextNode('Holographic card effect'));
 function control(label,input){const l=make('label','',label);l.append(input);return l}
 const refresh=()=>{preview.dataset.cover=cover.value;em.textContent=symbol.value;title.textContent=titleInput.value.trim()||'My pony collection'};titleInput.oninput=refresh;cover.onchange=refresh;symbol.onchange=refresh;
 const save=make('button','primary','Save binder design');save.onclick=()=>{byId('dialog').close();change(()=>{state['meta|binder']={...binderConfig(),name:titleInput.value.trim().slice(0,42)||'My pony collection',cover:cover.value,symbol:symbol.value,holo:holo.checked}},'Binder customized')};
 wrapper.append(preview,control('Binder name',titleInput),control('Cover style',cover),control('Cover emblem',symbol),holoLabel,save);showDialog('Customize your binder',[wrapper]);
}
function sortedBySavedOrder(rows,order){
 const pos=new Map();if(Array.isArray(order))for(const id of order)if(typeof id==='string'&&!pos.has(id))pos.set(id,pos.size);
 return rows.slice().sort((a,b)=>(pos.get(a.x.k)??Infinity)-(pos.get(b.x.k)??Infinity)||0);
}
function rearrangeKeys(keys,source,target){
 const result=keys.slice(),from=result.indexOf(source),to=result.indexOf(target);
 if(from<0||to<0||from===to)return result;result.splice(from,1);result.splice(to,0,source);return result;
}
function moveBinderCard(source,target,newPage){
 if(!binderEditing||binderMode!=='owned'||source===target)return;
 const cards=realCards().filter(x=>qty(x.k)>0).map(x=>({x})),before=sortedBySavedOrder(cards,state['meta|binderOrder']).map(v=>v.x.k);
 if(!before.includes(source)||!before.includes(target))return;const after=rearrangeKeys(before,source,target);if(Number.isInteger(newPage))binderPage=newPage;
 change(()=>{state['meta|binderOrder']=after},'Binder order saved');
}
function turnBinder(n){if(view!=='binder')return;binderDirection=n>0?'forward':'back';binderPage=Math.max(0,binderPage+n);renderLibrary()}
function binderImage(x){
 const face=make('span','binder-art');if(x.preview&&safeCardImage(x.preview)){const pic=make('img');pic.alt='';pic.loading='lazy';pic.decoding='async';pic.referrerPolicy='no-referrer';pic.draggable=false;pic.src=x.preview;pic.onerror=()=>face.replaceChildren(make('span','binder-art-placeholder','Image unavailable'));face.append(pic)}else face.append(make('span','binder-art-placeholder','Image unavailable'));return face;
}
function renderInteractivePocket(row,rows,position,cfg){
 const {x,c}=row,owned=qty(x.k)>0,name=x.name||x.r+' '+(x.i+1),p=make('div','binder-pocket'+(owned?'':' missing-slot'));
 p.dataset.card=x.k;const flip=make('button','binder-flip');flip.type='button';flip.setAttribute('aria-label','Flip card: '+name);flip.setAttribute('aria-pressed','false');
 const front=make('span','binder-face binder-front'),back=make('span','binder-face binder-back');front.setAttribute('aria-hidden','true');back.setAttribute('aria-hidden','true');
 if(owned){front.append(binderImage(x));if(cfg.holo)front.append(make('span','holo-shine'));}else{front.append(make('span','missing-silhouette','♡'),make('span','missing-label','Missing'))}
 const badge=make('span','binder-rarity',x.r);front.append(badge);back.append(make('span','back-emblem',cfg.symbol),make('strong','back-title',name),make('span','back-rarity',x.r),make('span','back-code',displayCode(x)),make('span','back-series',c.name),make('span','back-quantity',owned?qty(x.k)+' owned':'Not collected'));
 flip.append(front,back);flip.onclick=()=>{const yes=flip.classList.toggle('flipped');flip.setAttribute('aria-pressed',String(yes));flip.setAttribute('aria-label',(yes?'Show front: ':'Flip card: ')+name)};
 const nameEl=make('div','binder-card-name',name);nameEl.title=name;p.append(flip,nameEl,make('div','binder-code',x.code||x.r));
 const actions=make('div','binder-actions');
 if(owned){actions.append(makeFavoriteButton(x));const source=make('a','binder-source','Source ↗');source.href=x.url||SOURCE;source.target='_blank';source.rel='noopener noreferrer';source.setAttribute('aria-label','View source card: '+name);actions.append(source)}
 else{const b=make('button','binder-add','+ Add');b.type='button';b.setAttribute('aria-label','Add to collection: '+name);b.onclick=()=>change(()=>addCopy(x),'Added to your collection');const w=!!state[x.k+'|wish'],star=make('button','binder-wish',w?'♥ Wishlisted':'♡ Wishlist');star.type='button';star.setAttribute('aria-label',(w?'Remove from wishlist: ':'Add to wishlist: ')+name);star.setAttribute('aria-pressed',String(w));star.onclick=()=>change(()=>{if(w)delete state[x.k+'|wish'];else state[x.k+'|wish']=true},w?'Removed from wishlist':'Added to wishlist');actions.append(b,star)}
 p.append(actions);
 if(binderEditing&&binderMode==='owned'&&owned){
  p.draggable=true;p.classList.add('arrangeable');const controls=make('div','binder-move'),prev=make('button','', '← Earlier'),next=make('button','','Later →');prev.type=next.type='button';prev.disabled=position===0;next.disabled=position>=rows.length-1;prev.setAttribute('aria-label','Move earlier: '+name);next.setAttribute('aria-label','Move later: '+name);
  prev.onclick=()=>moveBinderCard(x.k,rows[position-1]?.x.k,Math.floor((position-1)/cfg.size));next.onclick=()=>moveBinderCard(x.k,rows[position+1]?.x.k,Math.floor((position+1)/cfg.size));controls.append(prev,next);p.append(controls);
  p.ondragstart=e=>{binderDragKey=x.k;e.dataTransfer.setData('text/plain',x.k);e.dataTransfer.effectAllowed='move';p.classList.add('dragging')};p.ondragend=()=>{binderDragKey='';p.classList.remove('dragging');document.querySelectorAll('.drop-target').forEach(el=>el.classList.remove('drop-target'))};p.ondragover=e=>{if(binderDragKey&&binderDragKey!==x.k){e.preventDefault();e.dataTransfer.dropEffect='move';p.classList.add('drop-target')}};p.ondragleave=()=>p.classList.remove('drop-target');p.ondrop=e=>{e.preventDefault();p.classList.remove('drop-target');if(binderDragKey)moveBinderCard(binderDragKey,x.k,Math.floor(position/cfg.size));binderDragKey=''};
 }
 return p;
}
function renderInteractiveBinder(root,groups,count){
 const cfg=binderConfig();byId('binderName').textContent=cfg.name;byId('binderCover').dataset.cover=cfg.cover;byId('binderEmblem').textContent=cfg.symbol;byId('binderOwnedCount').textContent=fmt(totals().owned)+' collected · '+fmt(favoriteRows().length)+' favorites';
 byId('binderView').value=binderMode;byId('binderSize').value=String(cfg.size);const arrange=byId('binderArrange');arrange.disabled=binderMode!=='owned';arrange.textContent=binderEditing?'Done arranging':'Arrange cards';arrange.setAttribute('aria-pressed',String(binderEditing));byId('arrangeHint').hidden=!binderEditing;
 const base=groups.flatMap(g=>g.visible.map(x=>({x,c:g.c}))),rows=binderMode==='owned'&&(sortMode==='default'||binderEditing)?sortedBySavedOrder(base,state['meta|binderOrder']):base;
 const size=cfg.size,pages=Math.ceil(rows.length/size);binderPage=Math.max(0,Math.min(Math.max(0,pages-1),binderPage));byId('binderPageText').textContent=pages?'Page '+(binderPage+1)+' of '+pages:'Page 0 of 0';byId('binderPrev').disabled=binderPage===0;byId('binderNext').disabled=binderPage>=pages-1;
 const jump=byId('binderJump');jump.max=String(Math.max(1,pages));jump.value=String(pages?binderPage+1:1);jump.disabled=pages<2;
 const board=make('div','binder-book');board.dataset.cover=cfg.cover;
 const page=make('div','binder-page');if(binderDirection){page.classList.add('turn-'+binderDirection);binderDirection=''}const binder=make('div','binder interactive-binder');binder.dataset.pockets=String(size);binder.dataset.holo=cfg.holo?'on':'off';
 const label=make('div','binder-page-caption');label.append(make('span','',binderMode==='favorites'?'Favorite cards':binderMode==='checklist'?'Collection checklist':'Collected cards'),make('span','',pages?'Page '+(binderPage+1):'Empty binder'));page.append(label);
 const batch=rows.slice(binderPage*size,binderPage*size+size);batch.forEach((x,i)=>binder.append(renderInteractivePocket(x,rows,binderPage*size+i,cfg)));
 for(let i=batch.length;i<size;i++){const slot=make('div','binder-empty-pocket');slot.setAttribute('aria-hidden','true');slot.append(make('span','','♡'));binder.append(slot)}
 if(!count){const msg=make('div','binder-empty-message');msg.append(make('strong','',binderMode==='favorites'?'No favorites yet':'No cards on this page'),make('p','muted',binderMode==='favorites'?'Star any collected card to add it to your favorite display.':'Add cards in Browse, or choose Full checklist to view missing slots.'));const b=make('button','secondary',binderMode==='favorites'?'View collected cards':'Browse cards');b.onclick=()=>{if(binderMode==='favorites'){binderMode='owned';binderPage=0;renderLibrary()}else navigate('browse')};msg.append(b);page.append(msg)}else page.append(binder);
 if(count)page.addEventListener('touchstart',e=>{if(binderEditing||e.touches.length!==1||e.target.closest('button,a,input,select'))return;binderGesture=[e.touches[0].clientX,e.touches[0].clientY]},{passive:true});
 page.addEventListener('touchend',e=>{const s=binderGesture;binderGesture=null;if(!s||binderEditing||!e.changedTouches.length)return;const dx=e.changedTouches[0].clientX-s[0],dy=e.changedTouches[0].clientY-s[1];if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(dy)*1.6){if(dx<0&&binderPage<pages-1)turnBinder(1);if(dx>0&&binderPage>0)turnBinder(-1)}},{passive:true});
 page.addEventListener('touchcancel',()=>{binderGesture=null},{passive:true});board.append(page);root.append(board);
 const footer=make('div','binder-footer');footer.append(make('span','muted',count?fmt(Math.min(count,binderPage*size+1))+'–'+fmt(Math.min(count,(binderPage+1)*size))+' of '+fmt(count)+' cards':''));if(count){const prev=make('button','secondary','‹ Previous'),next=make('button','secondary','Next ›');prev.disabled=binderPage===0;next.disabled=binderPage>=pages-1;prev.onclick=()=>turnBinder(-1);next.onclick=()=>turnBinder(1);footer.append(prev,next)}root.append(footer);
}
byId('binderCustomize').onclick=coverDialog;byId('settingsBinderCustomize').onclick=coverDialog;
byId('binderView').onchange=()=>{binderMode=byId('binderView').value;binderEditing=false;binderPage=0;renderLibrary()};
byId('binderSize').onchange=()=>{const size=Number(byId('binderSize').value);binderPage=0;change(()=>{state['meta|binder']={...binderConfig(),size}},'Binder layout saved')};
byId('binderArrange').onclick=()=>{if(binderMode!=='owned')return;binderEditing=!binderEditing;if(binderEditing){sortMode='default';byId('raritySort').value='default';write(KEY+'_rarity_sort',sortMode)}renderLibrary()};
byId('binderJump').onchange=()=>{const val=Math.max(1,Math.min(Number(byId('binderJump').max)||1,Math.floor(Number(byId('binderJump').value)||1)));binderDirection=val-1>binderPage?'forward':'back';binderPage=val-1;renderLibrary()};
byId('openFavorites').onclick=openFavoriteBinder;byId('settingsFavorites').onclick=openFavoriteBinder;
byId('backgroundPattern').onchange=()=>updateTheme({pattern:byId('backgroundPattern').value});byId('backgroundMotion').onchange=()=>updateTheme({backgroundMotion:byId('backgroundMotion').checked});byId('reduceMotion').onchange=()=>updateTheme({reduceMotion:byId('reduceMotion').checked});

refreshScanMode();applyTheme();
const requested=new URLSearchParams(location.search).get('view');if(views.includes(requested))view=requested;
renderCurrent();loadCatalog();initAuth();
if('serviceWorker'in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{});
