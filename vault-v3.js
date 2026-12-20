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
 const prev=view;view=next;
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
function cardArt(x){
 const a=make('a','art');a.href=x.url||SOURCE;a.target='_blank';a.rel='noopener noreferrer';a.setAttribute('aria-label','View artwork for '+(x.name||x.r));
 const fallback=()=>a.replaceChildren(make('span','art-fallback',x.legacy?'Previous card slot':'View source image ↗'));
 if(x.preview&&safeURL(x.preview,['blogger.googleusercontent.com','.bp.blogspot.com'])){
  const img=make('img');img.alt=(x.name||'Card')+' · '+(x.code||'');img.loading='lazy';img.decoding='async';img.referrerPolicy='no-referrer';img.addEventListener('error',fallback,{once:true});img.src=x.preview;a.append(img);
 }else fallback();
 return a;
}
function renderPocket(x,c){
 const p=make('div','pocket');const top=make('div','card-top');top.append(make('span','rarity',x.r),make('span','card-state','×'+qty(x.k)));p.append(top,cardArt(x),make('div','card-name',x.name||x.r+' '+(x.i+1)),make('div','code',x.code||state[x.k+'|code']||''),make('div','series',c.name));return p;
}
function renderCard(c,x){
 const n=qty(x.k),wish=!!state[x.k+'|wish'],linked=x.legacy&&!!state[x.k+'|linked'];const el=make('div','card'+(n?' owned':''));
 el.dataset.card=x.k;const top=make('div','card-top');top.append(make('span','rarity',x.r+(x.legacy?' · '+String(x.i+1).padStart(2,'0'):'')),make('span','card-state',linked?'Linked':n?'Collected':'Missing'));el.append(top);
 if(!x.legacy){el.append(cardArt(x),make('div','card-name',x.name),make('div','code',x.code))}
 else{const input=make('input');input.placeholder='Printed code';input.value=String(state[x.k+'|code']||'');input.setAttribute('aria-label','Previous card code');input.disabled=linked;input.addEventListener('change',()=>{change(()=>{if(input.value.trim())state[x.k+'|code']=input.value.trim();else delete state[x.k+'|code']});migrateLegacy();renderCurrent()});el.append(input,make('span','muted',linked?'Linked to catalog':'Enter the exact printed code to match this entry.'))}
 if(n){const buttons=make('div','card-actions');const minus=make('button','','−'),plus=make('button','','+');minus.disabled=linked;plus.disabled=linked;minus.setAttribute('aria-label','Remove one copy of '+(x.name||x.r));plus.setAttribute('aria-label','Add one copy of '+(x.name||x.r));minus.onclick=()=>change(()=>{if(qty(x.k)>1)state[x.k]=qty(x.k)-1;else delete state[x.k]},'Copy removed');plus.onclick=()=>change(()=>addCopy(x),'Copy added');buttons.append(minus,make('span','',n+' cop'+(n===1?'y':'ies')),plus);el.append(buttons)}
 else{const add=make('button','add-card','Add to collection');add.disabled=linked;add.onclick=()=>change(()=>addCopy(x),'Added to your collection');el.append(add)}
 const w=make('button','wishlist-button',wish?'♥ Wishlisted':'♡ Add to wishlist');w.setAttribute('aria-pressed',String(wish));w.disabled=linked;w.onclick=()=>change(()=>{if(state[x.k+'|wish'])delete state[x.k+'|wish'];else state[x.k+'|wish']=true},wish?'Removed from wishlist':'Added to wishlist');el.append(w);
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
 byId('homeSyncStatus').textContent=activeUser?(cloudLast?'Cloud sync: '+cloudLast:'Signed in; your private vault will sync.'):'Sign in to sync your collection securely across devices.';
}
function resetFilters(render=true){
 byId('search').value='';selectedSearch='';byId('editionFilter').value='all';byId('seriesFilter').value='all';byId('rarityFilter').value='all';byId('characterFilter').value='';byId('categoryFilter').value='all';byId('statusFilter').value='all';binderPage=0;if(render)renderLibrary();
}
function updateOptions(){
 const edition=byId('editionFilter'),prevEdition=edition.value||'all';const names=[...new Set(collections.map(editionName))];edition.replaceChildren(new Option('All editions','all'),...names.map(n=>new Option(n,n)));edition.value=names.includes(prevEdition)?prevEdition:'all';
 const series=byId('seriesFilter'),prevSeries=series.value||'all';const cs=collections.filter(c=>edition.value==='all'||editionName(c)===edition.value);series.replaceChildren(new Option('All series','all'),...cs.map(c=>new Option(c.name,c.id)));series.value=cs.some(c=>c.id===prevSeries)?prevSeries:'all';
 const rarity=byId('rarityFilter'),prevRarity=rarity.value||'all';const rs=[...new Set(cs.flatMap(c=>activeCards(c).map(x=>x.r)))].sort();rarity.replaceChildren(new Option('All rarities','all'),...rs.map(r=>new Option(r,r)));rarity.value=rs.includes(prevRarity)?prevRarity:'all';
 const cats=byId('categoryFilter'),old=cats.value;cats.replaceChildren(new Option('All categories','all'),...categories().map(a=>new Option(a,a)));cats.value=categories().includes(old)?old:'all';
 byId('raritySort').value=sortMode;
}
function statusMatch(x){const n=qty(x.k),w=!!state[x.k+'|wish'];if(view==='collection'||view==='binder')return n>0;if(view==='duplicates')return n>1;if(view==='wishlist')return w;const f=byId('statusFilter').value;return f==='all'||f==='owned'&&n>0||f==='missing'&&!n||f==='wishlist'&&w}
function filteredGroups(){
 const edition=byId('editionFilter').value,series=byId('seriesFilter').value,r=byId('rarityFilter').value,cat=byId('categoryFilter').value,character=norm(byId('characterFilter').value.trim()),q=norm(selectedSearch.trim());
 return collections.filter(c=>(edition==='all'||editionName(c)===edition)&&(series==='all'||c.id===series)).map(c=>{
  const all=activeCards(c).filter(x=>!legacyMode||hasLegacy(x));
  const filtered=all.filter(x=>{
   if(!statusMatch(x)||r!=='all'&&x.r!==r||(cat!=='all'&&view!=='browse'&&state[x.k+'|category']!==cat))return false;
   const name=norm(x.name||''),code=norm(x.code||state[x.k+'|code']||'');
   if(character&&!name.includes(character))return false;
   return !q||norm(c.name+' '+x.r+' '+name+' '+code).includes(q)||clean(code).replace(/[^A-Z0-9]/g,'').includes(clean(q).replace(/[^A-Z0-9]/g,''))&&/[A-Z0-9]/i.test(q)
  });
  return {c,all,visible:sortCards(c,filtered)}
 }).filter(a=>a.visible.length);
}
const libInfo={browse:'Search or browse the complete reference catalog.',collection:'Your collected cards, organized by series.',wishlist:'All cards saved to your wishlist.',duplicates:'Cards with more than one recorded copy.',binder:'Your collected cards arranged in nine-pocket binder pages.'};
function renderLibrary(){
 byId('collectionShortcuts').hidden=view==='browse'||view==='wishlist';
 byId('libraryTitle').textContent=legacyMode?'Previous checklist':titles[view];byId('libraryIntro').textContent=legacyMode?'Older numbered entries stay available for printed-code matching.':libInfo[view];
 byId('categoryFilterWrap').hidden=view==='browse';byId('statusWrap').hidden=view!=='browse';updateOptions();
 const legacy=BASE_COLLECTIONS.flatMap(c=>legacyCards(c)).filter(hasLegacy),pending=legacy.filter(x=>!state[x.k+'|linked']).length;
 byId('legacyControls').hidden=!catalog||(!legacy.length&&!legacyMode);byId('legacySummary').textContent=pending+' older entries still need review; '+(legacy.length-pending)+' matched.';
 byId('legacyToggle').textContent=legacyMode?'Return to current catalog':'Review older checklist';
 byId('catalogMessage').textContent=catalog?fmt(catalog.length)+' reference cards · '+fmt(collections.length)+' collections'+(pending?' · '+pending+' unmatched older entries':''):(loadingCatalog?'Loading reference catalog…':'Catalog unavailable. Your older checklist remains saved.');
 const groups=filteredGroups(),count=groups.reduce((n,a)=>n+a.visible.length,0);byId('resultCount').textContent=fmt(count)+' matching card'+(count===1?'':'s');
 const root=byId('collections');root.replaceChildren();byId('binderControls').hidden=view!=='binder';
 if(!count){root.append(emptyState(view==='browse'?'No cards match these filters.':view==='duplicates'?'No duplicate cards found.':'No cards to display yet.',view==='browse'?null:'browse'));if(view==='binder'){byId('binderPrev').disabled=true;byId('binderNext').disabled=true;byId('binderPageText').textContent='Page 0 / 0'}return}
 if(view==='binder'){
  const cards=groups.flatMap(g=>g.visible.map(x=>({x,c:g.c})));const pages=Math.ceil(cards.length/9);binderPage=Math.max(0,Math.min(pages-1,binderPage));byId('binderPageText').textContent='Page '+(binderPage+1)+' / '+pages;byId('binderPrev').disabled=binderPage===0;byId('binderNext').disabled=binderPage>=pages-1;const binder=make('div','binder');
  const page=cards.slice(binderPage*9,binderPage*9+9);for(const {c,x} of page)binder.append(renderPocket(x,c));for(let i=page.length;i<9;i++)binder.append(make('div','pocket-empty','♡'));root.append(binder);return;
 }
 for(const {c,all,visible} of groups){
  const details=make('details','collection');details.dataset.group=c.id;details.open=view!=='browse'||!!selectedSearch||byId('rarityFilter').value!=='all'||byId('seriesFilter').value!=='all'||!!byId('characterFilter').value||openGroups.has(c.id)||legacyMode;
  const summary=make('summary');summary.append(make('span','name',c.name),make('span','count',view==='browse'&&!legacyMode?all.filter(x=>qty(x.k)).length+' / '+all.length+' collected':visible.length+' card'+(visible.length===1?'':'s')));details.append(summary);
  const inside=make('div','inside'),groupHead=make('div','group-heading');groupHead.append(make('span','muted',c.group));const link=make('a','','Reference checklist ↗');link.href=c.url||SOURCE;link.target='_blank';link.rel='noopener noreferrer';groupHead.append(link);inside.append(groupHead);const grid=make('div','grid');inside.append(grid);details.append(inside);
  let populated=false;const pop=()=>{if(populated)return;populated=true;visible.forEach(x=>grid.append(renderCard(c,x)))};if(details.open)pop();details.addEventListener('toggle',()=>{if(details.open){openGroups.add(c.id);pop()}else openGroups.delete(c.id)});root.append(details);
 }
}
function findCards(){selectedSearch=byId('search').value;openGroups.clear();binderPage=0;renderLibrary()}
byId('searchButton').onclick=findCards;byId('search').addEventListener('keydown',e=>{if(e.key==='Enter')findCards()});byId('search').addEventListener('search',findCards);
for(const id of ['editionFilter','seriesFilter','rarityFilter','characterFilter','categoryFilter','statusFilter'])byId(id).addEventListener('change',()=>{if(id==='editionFilter')byId('seriesFilter').value='all';binderPage=0;renderLibrary()});
byId('raritySort').onchange=()=>{sortMode=byId('raritySort').value;write(KEY+'_rarity_sort',sortMode);binderPage=0;renderLibrary()};
byId('clearFilters').onclick=()=>resetFilters();
byId('binderPrev').onclick=()=>{binderPage--;renderLibrary()};byId('binderNext').onclick=()=>{binderPage++;renderLibrary()};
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
 const rows=data.cards,ids=new Set(),groupMap=new Map();for(const r of rows){if(typeof r.id!=='string'||!r.id||ids.has(r.id)||typeof r.name!=='string'||!r.name||typeof r.code!=='string'||!r.code||typeof r.rarity!=='string'||!r.rarity||typeof r.group!=='string'||!safeURL(r.url,['data.mlpmerch.com']))throw Error('Invalid card catalog');ids.add(r.id);const a=groupMap.get(r.group)||[];a.push({...r,r:r.rarity,k:'card|'+r.id,legacy:false});groupMap.set(r.group,a)}
 for(const b of BASE_COLLECTIONS){if((groupMap.get(b.id)||[]).length<b.rarities.reduce((n,x)=>n+x[1],0))throw Error('Previous series missing');}
 if(catalog&&catalog.some(c=>!ids.has(c.id)))throw Error('Previous card IDs missing');
 return {rows,groupMap};
}
function installCatalog(data,origin){
 const {rows,groupMap}=validateCatalog(data);const metadata=new Map((Array.isArray(data.groups)?data.groups:[]).map(g=>[g.id,g]));
 const next=BASE_COLLECTIONS.map(c=>clone(c));for(const [id,a] of groupMap){
  if(next.some(c=>c.id===id))continue;const m=metadata.get(id)||{},counts=new Map();for(const x of a)counts.set(x.r,(counts.get(x.r)||0)+1);
  const order=Array.isArray(m.rarities)?m.rarities.filter(r=>counts.has(r)): [...counts.keys()].reverse();for(const r of counts.keys())if(!order.includes(r))order.push(r);
  next.push({id,name:String(m.name||a[0].series+' · '+a[0].subset||id),group:m.group==='Trading Card Game'?'Trading Card Game':'Friendship Eternal',url:safeURL(m.url,['data.mlpmerch.com','www.kayouofficial.com'])?m.url:SOURCE,rarities:order.map(r=>[r,counts.get(r)])});
 }
 collections=next;catalog=rows;catalogByGroup=groupMap;catalogOrigin=origin;catalogUpdated=String(data.updated||'');cardByKey=new Map([...groupMap.values()].flat().map(x=>[x.k,x]));
 for(const c of BASE_COLLECTIONS)for(const x of legacyCards(c))if(!cardByKey.has(x.k))cardByKey.set(x.k,x);
 migrateLegacy();
 const names=new Set(['Twilight Sparkle','Pinkie Pie','Rainbow Dash','Rarity','Fluttershy','Applejack','Spike','Princess Celestia','Princess Luna','Princess Cadance','Discord','Starlight Glimmer','Sunset Shimmer','Trixie','Apple Bloom','Sweetie Belle','Scootaloo','Flurry Heart']);
 for(const x of rows){if(x.name.length<=45&&!/[:—]|--/.test(x.name))names.add(x.name)}
 byId('characterOptions').replaceChildren(...[...names].sort().map(n=>new Option(n,n)));renderCurrent();
}
async function requestJson(url,ms=8000){const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),ms);try{const r=await fetch(url,{cache:'no-cache',signal:controller.signal});if(!r.ok)throw Error('Catalog request failed');return await r.json()}finally{clearTimeout(timer)}}
async function loadCatalog(manual=false){
 if(loadingCatalog)return;loadingCatalog=true;renderCurrent();let local=null,remote=null,failed=false;
 try{local=await requestJson('./catalog.json',10000);if(!catalog||local.cards.length>=catalog.length)installCatalog(local,'Published catalog')}catch(e){failed=true}
 try{remote=await requestJson(RAW,8000);installCatalog(remote,'Latest catalog');failed=false}catch(e){}
 loadingCatalog=false;byId('catalogStatus').textContent=catalog?fmt(catalog.length)+' cards · '+(catalogUpdated?'Updated '+new Date(catalogUpdated).toLocaleDateString():catalogOrigin):'Unable to load catalog.';
 renderCurrent();if(manual)toast(remote?'Catalog checked successfully':catalog?'Using the most recent available catalog':'Catalog check failed');
}
byId('refreshCatalog').onclick=()=>loadCatalog(true);

const PALETTES=[['Rose','#b85c88'],['Lavender','#8b6eb9'],['Mint','#3a856e'],['Peach','#bc745b'],['Sky','#537fb4'],['Berry','#9e4475']];
let prefs=read(KEY+'_appearance',{mode:'system',color:'#b85c88'});if(!validObject(prefs))prefs={mode:'system',color:'#b85c88'};
const systemDark=window.matchMedia('(prefers-color-scheme: dark)');
function hexValid(v){return /^#[0-9a-f]{6}$/i.test(v)}
function mixWhite(hex,p){return '#'+[1,3,5].map(i=>Math.round(parseInt(hex.slice(i,i+2),16)*(1-p)+255*p).toString(16).padStart(2,'0')).join('')}
function readableText(hex){const a=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255).map(v=>v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4));return (.2126*a[0]+.7152*a[1]+.0722*a[2])>.34?'#21151d':'#ffffff'}
function applyTheme(){
 const dark=prefs.mode==='dark'||prefs.mode==='system'&&systemDark.matches;document.documentElement.dataset.theme=dark?'dark':'light';
 const base=hexValid(prefs.color)?prefs.color:'#b85c88',accent=dark?mixWhite(base,.42):base;document.documentElement.style.setProperty('--accent',accent);document.documentElement.style.setProperty('--accent-text',readableText(accent));document.documentElement.style.setProperty('--pink',mixWhite(base,.6));
 byId('themeToggle').textContent=dark?'☀':'☾';byId('themeToggle').setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode');const m=document.querySelector('meta[name="theme-color"]');m.content=dark?'#1d161d':'#fff6fa';
}
function updateTheme(opts){prefs={...prefs,...opts};write(KEY+'_appearance',prefs);applyTheme();if(view==='settings')renderSettings()}
systemDark.addEventListener?.('change',()=>{if(prefs.mode==='system')applyTheme()});
byId('themeToggle').onclick=()=>updateTheme({mode:document.documentElement.dataset.theme==='dark'?'light':'dark'});byId('lightMode').onclick=()=>updateTheme({mode:'light'});byId('darkMode').onclick=()=>updateTheme({mode:'dark'});byId('systemMode').onclick=()=>updateTheme({mode:'system'});byId('customTheme').onclick=()=>updateTheme({color:byId('customColor').value});
function renderSettings(){
 byId('nickname').value=String(state['meta|nickname']||'');byId('customColor').value=hexValid(prefs.color)?prefs.color:'#b85c88';
 for(const [id,mode] of [['lightMode','light'],['darkMode','dark'],['systemMode','system']]){const b=byId(id);b.setAttribute('aria-pressed',String(prefs.mode===mode));b.classList.toggle('primary',prefs.mode===mode);b.classList.toggle('secondary',prefs.mode!==mode)}
 byId('themeSwatches').replaceChildren();for(const [name,hex] of PALETTES){const b=make('button','swatch'+(prefs.color===hex?' active':''));b.style.background=hex;b.title=name;b.setAttribute('aria-label',name+' theme');b.setAttribute('aria-pressed',String(prefs.color===hex));b.onclick=()=>updateTheme({color:hex});byId('themeSwatches').append(b)}
 const root=byId('categoriesList');root.replaceChildren();if(!categories().length)root.append(make('p','muted','No custom categories yet.'));for(const cat of categories()){const row=make('div','category-row');let n=Object.entries(state).filter(([k,v])=>k.endsWith('|category')&&v===cat&&qty(k.slice(0,-9))).length;const name=make('span','',cat+' · '+n+' collected');const del=make('button','text-button danger','Remove');del.onclick=()=>{if(confirm('Remove the category "'+cat+'"? Your cards will not be deleted.'))change(()=>{state['meta|categories']=categories().filter(x=>x!==cat);for(const k of Object.keys(state))if(k.endsWith('|category')&&state[k]===cat)delete state[k]},'Category removed')};row.append(name,del);root.append(row)}
 byId('catalogStatus').textContent=catalog?fmt(catalog.length)+' cards · '+(catalogUpdated?'Updated '+new Date(catalogUpdated).toLocaleDateString():catalogOrigin):loadingCatalog?'Checking catalog…':'Catalog unavailable.';
}
byId('saveNickname').onclick=()=>change(()=>{const name=byId('nickname').value.trim().slice(0,30);if(name)state['meta|nickname']=name;else delete state['meta|nickname']},'Nickname saved');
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
  const rows=(catalog?catalogByGroup.get(c.id)||[]:legacyCards(c)).filter(x=>status==='all'||status==='owned'&&qty(x.k)>0||status==='missing'&&!qty(x.k)||status==='wishlist'&&state[x.k+'|wish']);if(!rows.length)continue;print.append(make('h2','',c.name));const grid=make('div','print-grid');for(const x of rows)grid.append(make('div','print-row',(qty(x.k)?'☑ ':'☐ ')+(x.name||x.r+' '+(x.i+1))+' · '+(x.code||state[x.k+'|code']||'')+' · '+x.r));print.append(grid)
 }
 print.append(make('p','','Card facts: MLP Merch — data.mlpmerch.com/kayou-cards/'));byId('dialog').close();window.print();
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
let scanToken=0,worker=null,ocrLoading=null,previewUrl='';
const OCR_CDN='https://cdn.jsdelivr.net/npm/tesseract.js@6.0.1/dist/tesseract.min.js';
function loadOCR(){if(window.Tesseract)return Promise.resolve();if(ocrLoading)return ocrLoading;ocrLoading=new Promise((resolve,reject)=>{const s=make('script');s.src=OCR_CDN;s.onload=resolve;s.onerror=()=>{ocrLoading=null;reject(Error('Text recognition could not load'))};document.head.append(s)});return ocrLoading}
const codeToken=s=>clean(s).replace(/[^A-Z0-9]/g,'');
function findScannedCodes(text){const compact=codeToken(text);if(!compact||!catalog)return[];const matches=new Map();for(const r of catalog){const k=codeToken(r.code);if(k.length>=6&&compact.includes(k)){if(!matches.has(r.code))matches.set(r.code,[]);matches.get(r.code).push(r)}}return [...matches].sort((a,b)=>codeToken(b[0]).length-codeToken(a[0]).length).slice(0,8)}
function jumpToCode(code){legacyMode=false;navigate('browse',{keepFilters:false});byId('search').value=code;selectedSearch=code;renderLibrary()}
function scanMatches(text){
 const matches=findScannedCodes(text);const wrap=byId('scanMatches');wrap.replaceChildren();wrap.hidden=false;
 if(matches.length===1){byId('scanCode').value=matches[0][0];wrap.textContent='Recognized '+matches[0][0]+'. Opening matching cards…';byId('scanStatus').textContent='Code recognized';jumpToCode(matches[0][0]);toast('Recognized card code');return}
 if(matches.length){wrap.append(make('p','','Several card codes matched. Choose the one printed on your card.'));for(const [code,rs] of matches){const b=make('button','secondary',code+' · '+rs[0].name);b.onclick=()=>jumpToCode(code);wrap.append(b)}byId('scanStatus').textContent='Choose the matching code';return}
 const likely=String(text).split(/\r?\n/).map(s=>s.trim()).filter(s=>/[A-Z]/i.test(s)&&/\d/.test(s)).sort((a,b)=>b.length-a.length)[0]||'';byId('scanCode').value=likely.slice(0,100);wrap.textContent='No exact catalog match. Check the recognized text or type the printed code manually.';byId('scanStatus').textContent='Check the recognized code';
}
async function scanPhoto(file){
 if(!file)return;if(!byId('scanCancel').hidden){toast('Wait for the current scan to finish or cancel it.');return}if(!file.type.startsWith('image/')||file.size>25000000){toast('Choose an image under 25 MB.');return}
 const token=++scanToken;byId('scanCancel').hidden=false;byId('scanMatches').hidden=true;byId('scanStatus').textContent='Preparing code recognition…';if(previewUrl)URL.revokeObjectURL(previewUrl);previewUrl=URL.createObjectURL(file);byId('scanPreview').src=previewUrl;byId('scanPreview').hidden=false;
 try{
  await loadOCR();if(token!==scanToken)return;
  worker=await window.Tesseract.createWorker('eng',1,{workerPath:'https://cdn.jsdelivr.net/npm/tesseract.js@6.0.1/dist/worker.min.js',corePath:'https://cdn.jsdelivr.net/npm/tesseract.js-core@6.0.0',langPath:'https://tessdata.projectnaptha.com/4.0.0',logger:m=>{if(token===scanToken&&m.status==='recognizing text')byId('scanStatus').textContent='Recognizing code… '+Math.round(m.progress*100)+'%'}});
  if(token!==scanToken){await worker.terminate();worker=null;return}
  const result=await worker.recognize(file);if(token!==scanToken)return;scanMatches(result.data.text);
 }catch(e){if(token===scanToken){byId('scanStatus').textContent='Recognition unavailable. Enter the card code manually.';toast('Could not recognize the photo.')}}
 finally{if(worker){try{await worker.terminate()}catch(e){}worker=null}if(token===scanToken)byId('scanCancel').hidden=true;}
}
for(const id of ['cameraInput','photoInput'])byId(id).onchange=e=>{scanPhoto(e.target.files[0]);e.target.value=''};
byId('scanCancel').onclick=async()=>{scanToken++;if(worker)try{await worker.terminate()}catch(e){}worker=null;byId('scanCancel').hidden=true;byId('scanStatus').textContent='Scan canceled.'};
byId('scanFind').onclick=()=>{const code=byId('scanCode').value.trim();if(code)jumpToCode(code);else toast('Enter or scan a card code first.')};
applyTheme();
const requested=new URLSearchParams(location.search).get('view');if(views.includes(requested))view=requested;
renderCurrent();loadCatalog();initAuth();
if('serviceWorker'in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{});
