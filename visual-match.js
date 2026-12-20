/* Pony Card Vault: spatial color/edge matching. All photo processing is local. */
(function(root){
 'use strict';
 const W=72,H=96,COLS=12,TILES=192,SIZE=TILES*5;
 function canvas(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
 function hashUrl(s){let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return (h>>>0).toString(16).padStart(8,'0')}
 function decode(s){try{const raw=atob(s);if(raw.length!==SIZE)return null;return Uint8Array.from(raw,c=>c.charCodeAt(0))}catch{return null}}
 function signature(source,rotation=0){
  const c=canvas(W,H),ctx=c.getContext('2d',{willReadFrequently:true});ctx.fillStyle='#fff';ctx.fillRect(0,0,W,H);ctx.translate(W/2,H/2);ctx.rotate(rotation*Math.PI/180);
  const side=rotation%180!==0;ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.drawImage(source,-(side?H:W)/2,-(side?W:H)/2,side?H:W,side?W:H);
  ctx.setTransform(1,0,0,1,0,0);const a=ctx.getImageData(0,0,W,H).data,g=new Float32Array(W*H),out=new Float32Array(SIZE);
  for(let i=0,p=0;i<g.length;i++,p+=4)g[i]=.299*a[p]+.587*a[p+1]+.114*a[p+2];
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x,p=i*4,t=(Math.floor(y/6)*COLS+Math.floor(x/6))*5;out[t]+=g[i];out[t+1]+=(a[p]-a[p+1])*.5+128;out[t+2]+=(a[p+2]-a[p+1])*.5+128;out[t+3]+=x<W-1?Math.abs(g[i]-g[i+1]):0;out[t+4]+=y<H-1?Math.abs(g[i]-g[i+W]):0}
  c.width=c.height=1;return Uint8Array.from(out,v=>Math.max(0,Math.min(255,Math.round(v/36))))
 }
 function normalize(input){const f=Float32Array.from(input);let sum=0,squares=0;for(let i=0;i<SIZE;i+=5){sum+=f[i];squares+=f[i]*f[i]}const mean=sum/TILES,sd=Math.max(25,Math.sqrt(Math.max(0,squares/TILES-mean*mean)));for(let i=0;i<SIZE;i+=5){f[i]=(f[i]-mean)*36/sd;f[i+1]-=128;f[i+2]-=128}return f}
 function loss(a,b,i){return .6*Math.abs(a[i]-b[i])+1.9*Math.abs(a[i+1]-b[i+1])+1.9*Math.abs(a[i+2]-b[i+2])+.4*Math.abs(a[i+3]-b[i+3])+.4*Math.abs(a[i+4]-b[i+4])}
 function approximate(a,b){let s=0;for(let i=0;i<SIZE;i+=5)s+=Math.min(105,loss(a,b,i));return s/TILES}
 function precise(a,b){const d=new Float32Array(TILES);for(let i=0,j=0;i<SIZE;i+=5,j++)d[j]=loss(a,b,i);d.sort();let s=0;for(let i=0;i<170;i++)s+=d[i];return s/170}
 function rank(queries,entries,max=8){
  const found=new Map();
  for(const q of queries){const a=normalize(q.data),first=entries.map(e=>({entry:e,score:approximate(a,e.norm)})).sort((x,y)=>x.score-y.score).slice(0,70);
   for(const v of first){const score=precise(a,v.entry.norm)+(q.penalty||0);const old=found.get(v.entry.id);if(!old||score<old.score)found.set(v.entry.id,{id:v.entry.id,score})}
  }
  return [...found.values()].sort((a,b)=>a.score-b.score||a.id.localeCompare(b.id)).slice(0,max)
 }
 function crop(source,box){const x=Math.max(0,box[0]),y=Math.max(0,box[1]),w=Math.min(1-x,box[2]),h=Math.min(1-y,box[3]);const sw=source.width*w,sh=source.height*h,s=Math.min(1,600/Math.max(sw,sh));const c=canvas(Math.max(1,Math.round(sw*s)),Math.max(1,Math.round(sh*s))),ctx=c.getContext('2d');ctx.imageSmoothingQuality='high';ctx.drawImage(source,x*source.width,y*source.height,sw,sh,0,0,c.width,c.height);return c}
 // Bilinear sampling of the detected four card corners. Rectifies a mild perspective tilt.
 function rectify(source,quad){
  const s=Math.min(1,700/Math.max(source.width,source.height)),small=canvas(Math.round(source.width*s),Math.round(source.height*s)),ctx=small.getContext('2d',{willReadFrequently:true});ctx.drawImage(source,0,0,small.width,small.height);const a=ctx.getImageData(0,0,small.width,small.height).data;
  const c=canvas(216,288),out=c.getContext('2d'),img=out.createImageData(c.width,c.height);const [tl,tr,br,bl]=quad,iw=small.width,ih=small.height;
  for(let y=0;y<c.height;y++){const v=(y+.5)/c.height;for(let x=0;x<c.width;x++){const u=(x+.5)/c.width;const sx=Math.max(0,Math.min(iw-1.001,((tl[0]*(1-u)+tr[0]*u)*(1-v)+(bl[0]*(1-u)+br[0]*u)*v)*iw)),sy=Math.max(0,Math.min(ih-1.001,((tl[1]*(1-u)+tr[1]*u)*(1-v)+(bl[1]*(1-u)+br[1]*u)*v)*ih));const ix=Math.floor(sx),iy=Math.floor(sy),fx=sx-ix,fy=sy-iy,p=(y*c.width+x)*4,m=(iy*iw+ix)*4;
   for(let k=0;k<3;k++)img.data[p+k]=(a[m+k]*(1-fx)+a[m+4+k]*fx)*(1-fy)+(a[m+iw*4+k]*(1-fx)+a[m+iw*4+4+k]*fx)*fy;img.data[p+3]=255
  }}out.putImageData(img,0,0);small.width=small.height=1;return c
 }
 function queries(source,rect,manual){
  const crops=[];if(manual)crops.push({c:crop(source,manual),p:0});
  else if(rect){if(rect.quad)crops.push({c:rectify(source,rect.quad),p:0});crops.push({c:crop(source,[rect.x,rect.y,rect.w,rect.h]),p:1});}
  else {crops.push({c:crop(source,[0,0,1,1]),p:0});const ratio=source.width/source.height;if(ratio<.65)crops.push({c:crop(source,[.035,.12,.93,.76]),p:4});else if(ratio>1.55)crops.push({c:crop(source,[.12,.035,.76,.93]),p:4});}
  const variants=[];for(const {c,p} of crops)for(const r of [0,180,90,270])variants.push({data:signature(c,r),penalty:p+(r===0?0:1.2)});
  const preview=crops[0].c;for(const {c} of crops.slice(1))c.width=c.height=1;return {variants,preview}
 }
 root.PonyVisual={hashUrl,decode,signature,normalize,rank,queries,SIZE};
})(typeof window!=='undefined'?window:globalThis);
