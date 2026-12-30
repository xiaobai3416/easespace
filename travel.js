(()=>{
const host=document.getElementById('travel');
const hike=host.lastElementChild.lastElementChild.textContent;
const cities=[
 ['赣州',114.94,25.83,'家乡','我的家乡。'],
 ['广州',113.26,23.13,'2025.03.09','小时候，父母在广州打工，我跟着他们来过好几次。2025 年 3 月 9 日，是我第一次独自来广州。','第一次独自来广州'],
 ['南京',118.8,32.06,'2022.11 / 2024.04 / 2026.02','第一次来南京是在 2022 年 11 月。第二次是 2024 年 4 月，第三次是 2026 年 2 月。','三次来到南京'],
 ['上海',121.47,31.23,'2024.06.15','上海是我第一次一个人去的城市。此前我从没见过这么发达的城市，那天的一切都让我震撼。后来的一趟趟旅行，也从这里开始。','第一次独自旅行'],
 ['青岛',120.38,36.07,'2024.11.11'],
 ['北京',116.4,39.9,'2024.11.12 / 2025.02.08','北京，这个从小听到大的名字，在那天真实地出现在我面前。第二年二月，我和好友又来了一次。','从小听到大的名字'],
 ['深圳',114.06,22.54,'2025.03.08 / 2026.11.30'],
 ['香港',114.17,22.32,'2025.03.08 / 2026.12.01','第二次来香港，我从安乐村一路走到了维港。'+hike,'从安乐村走到维港'],
 ['澳门',113.54,22.19,'2025.03.09'],
 ['重庆',106.55,29.56,'2025.04.03'],
 ['成都',104.07,30.57,'2025.04.04'],
 ['西宁',101.78,36.62,'2025.04.06'],
 ['拉萨',91.13,29.65,'2025.04.07'],
 ['兰州',103.83,36.06,'2025.04.10'],
 ['银川',106.23,38.49,'2025.04.12'],
 ['乌海',106.79,39.66,'2025.04.12'],
 ['呼和浩特',111.75,40.84,'2025.04.14'],
 ['西安',108.94,34.34,'2025.04.15'],
 ['湛江',110.36,21.27,'2025.08.25','和好友第一次来湛江。'],
 ['海口',110.33,20.04,'2025.08.26','和好友第一次来海口。'],
 ['三亚',109.51,18.25,'2025.08.26','和好友第一次来三亚。'],
 ['琼海',110.47,19.25,'2025.08.27','和好友第一次来琼海。'],
 ['株洲',113.13,27.83,'2026.02.02 / 2026.06.11'],
 ['长沙',112.94,28.23,'2026.02.02']
];
const one=(s,p=document)=>p.querySelector(s);
const firstVisit=i=>cities[i][3].split(' / ')[0];
const calm=matchMedia('(prefers-reduced-motion: reduce)');
const artwork=new Map();
function art(i){
 if(!artwork.has(i))artwork.set(i,makeArt(i));
 return artwork.get(i)
}
function makeArt(i){
 const [name,,,,,,photo]=cities[i];
 if(photo)return '<img src="'+photo+'" alt="'+name+'">';
 let seed=i*331+528;
 const rand=()=> (seed=seed*16807%2147483647)/2147483647;
 const coast=[1,3,4,6,7,8,18,19,20,21].includes(i);
 const hue=coast?188:145+Math.floor(rand()*35);
 const sun=90+rand()*290;
 let scene='<rect width="480" height="260" fill="hsl('+hue+' 27% 83%)"/><circle cx="'+sun+'" cy="83" r="34" fill="#fff2cc"/>';
 for(let k=0;k<3;k++){
  let path='M-20 210';
  for(let x=-20;x<=520;x+=20)path+=' L'+x+' '+(116+k*31+Math.sin(x/58+i+k*5)*25-rand()*(coast?12:39));
  scene+='<path d="'+path+'V215H-20Z" fill="hsl('+hue+' 21% '+(69-k*13)+'%)"/>';
 }
 if([1,2,3,5,6,7,8,9,10,23].includes(i)){
  for(let x=0;x<480;x+=10)scene+='<rect x="'+x+'" y="'+(188-rand()*rand()*110)+'" width="'+(5+rand()*15)+'" height="128" fill="hsl('+hue+' 23% 32%)"/>';
 }
 scene+='<rect y="201" width="480" height="60" fill="hsl('+hue+' 24% 67%)"/>';
 for(let k=0;k<55;k++)scene+='<path d="M'+rand()*480+' '+(203+rand()*57)+'h'+(6+rand()*40)+'" stroke="#fff9de" opacity=".5"/>';
 return '<svg viewBox="0 0 480 260" aria-hidden="true" preserveAspectRatio="xMidYMid slice">'+scene+'<path d="M298 50q6 -2 10 4q2 -6 10 -6 M319 38q4 0 7 3q1 -4 6 -4" stroke="#254638" stroke-width="1.6" fill="none"/></svg>';
}
host.innerHTML=`<div class="journey">
<div class="atlasTop"><strong>走过的地方</strong><button class="cityToggle" aria-controls="cityMenu" aria-expanded="false">${cities.length} 座城市 <i></i></button></div>
<div id="cityMenu" hidden>${cities.map(([n],i)=>'<button aria-pressed="false"><small>'+String(i+1).padStart(2,'0')+'</small>'+n+'</button>').join('')}</div>
<div class="atlas" tabindex="0" role="group" aria-label="中国旅行足迹地图">
<canvas role="img" aria-label="中国地图"></canvas><div class="pins"></div>
<button class="postcard" aria-haspopup="dialog" hidden></button></div>
</div>`;
const area=one('.atlas'),land=one('canvas',area),card=one('.postcard'),toggle=one('.cityToggle'),menu=one('#cityMenu');
const ctx=land.getContext('2d');
// boundaries.json: simplified Apache ECharts 4.9.0 province datasets.
 // Rings and internal borders use zigzag delta coordinates in units of 1/1024 degree.
const regions=[],districts=new Map();
// Disconnected parts in the v61 ring order. Municipalities and SARs use all rings.
const parts={南京:[0,2],青岛:[1,20],深圳:[2,5],湛江:[68,82],西安:[0,2]};
// Decode every ring once. A cheap bounding-box check discards most rings
// before hit testing. Keep subpaths together to preserve islands and holes.
const newBox=()=>({left:Infinity,right:-Infinity,top:Infinity,bottom:-Infinity});
function contains(path,b,lon,y){
 return lon>=b.left&&lon<=b.right&&y>=b.top&&y<=b.bottom&&ctx.isPointInPath(path,lon,y,'evenodd')
}
function indexDistricts(lines,members){
 if(!members.length||!lines.length)return geometry(lines,true);
 const combined=new Path2D(),pieces=lines.map(line=>{
  const box=newBox(),path=geometry([line],true,box);
  combined.addPath(path);
  return {path,box}
 });
 for(const [city,lon,lat] of members){
  const group=parts[city]?pieces.slice(...parts[city]):pieces.filter(p=>contains(p.path,p.box,lon,-lat*1.25));
  const path=new Path2D(),box=newBox();
  for(const p of group){
   path.addPath(p.path);
   box.left=Math.min(box.left,p.box.left);box.right=Math.max(box.right,p.box.right);
   box.top=Math.min(box.top,p.box.top);box.bottom=Math.max(box.bottom,p.box.bottom)
  }
  if(contains(path,box,lon,-lat*1.25))districts.set(city,{path,bounds:box})
 }
 return combined
}
// The overview only needs province outlines. Decode internal lines in small
// batches after the first paint, or on demand for a selected or zoomed area.
function detail(region){
 if(region.lines)return;
 region.lines=indexDistricts(region.raw,region.members);
 region.raw=null
}
let detailFrame=0,detailIndex=0;
function scheduleDetail(){
 if(detailFrame||detailIndex>=regions.length)return;
 detailFrame=requestAnimationFrame(()=>{
  detailFrame=0;
  if(host.inert||experience.inert||readerOwner)return;
  const stop=performance.now()+4;
  while(detailIndex<regions.length){
   detail(regions[detailIndex++]);
   if(performance.now()>=stop){scheduleDetail();break}
  }
 })
}
function ensureCity(i){
 if(i<0||districts.has(cities[i][0]))return;
 const region=regions.find(r=>r.members.includes(cities[i]));
 if(region)detail(region)
}
const highlight=document.createElement('canvas');
highlight.className='districtLight';highlight.setAttribute('aria-hidden','true');
land.after(highlight);
const ink=highlight.getContext('2d');
let lastHighlight=null;
function paintDistrict(){
 const district=active<0?null:districts.get(cities[active][0]);
 if(!district||!w||!h){highlight.hidden=true;lastHighlight=null;return}
 const s=base*z,ratio=Math.min(2,devicePixelRatio||1);
 const key=[active,w,h,s,x,y,ratio].join('/');
 if(lastHighlight===key)return;
 lastHighlight=key;
 highlight.hidden=false;
 const width=Math.round(w*ratio),height=Math.round(h*ratio);
 if(highlight.width!==width||highlight.height!==height){highlight.width=width;highlight.height=height}
 ink.resetTransform();ink.clearRect(0,0,width,height);
 ink.scale(ratio,ratio);
 ink.translate(w/2+x-104.5*s,h/2+y+35.6*1.25*s);
 ink.scale(s,s);ink.lineJoin='round';
 ink.fillStyle='rgba(56,126,98,.24)';ink.fill(district.path,'evenodd');
 ink.lineWidth=2.6/s;ink.strokeStyle='rgba(249,249,231,.72)';ink.stroke(district.path);
 ink.lineWidth=1.35/s;ink.strokeStyle='#326d59';ink.stroke(district.path);
}
function geometry(lines,closed,bounds){
 const path=new Path2D();
 for(const line of lines){
  let k=0,x=0,y=0;
  function delta(){
   let v=0,s=0,b;
   do{b=line.charCodeAt(k++)-64;v|=(b&31)<<s;s+=5}while(b>=32);
   return (v>>>1)^-(v&1)
  }
  while(k<line.length){
   const start=!k;x+=delta();y+=delta();
   const u=x/1024,v=-y/1024*1.25;
   if(bounds){
    bounds.left=Math.min(bounds.left,u);bounds.right=Math.max(bounds.right,u);
    bounds.top=Math.min(bounds.top,v);bounds.bottom=Math.max(bounds.bottom,v)
   }
   path[start?'moveTo':'lineTo'](u,v);
  }
  if(closed)path.closePath()
 }
 return path
}
let mapLoading=false;
async function loadMap(){
 if(mapLoading||regions.length||one('.retryMap',area))return;
 mapLoading=true;area.setAttribute('aria-busy','true');
 try{
  const response=await fetch('boundaries.json?v=70');
  if(!response.ok)throw Error('Map unavailable');
  const data=await response.json();
  if(!data.length)throw Error('Missing geometry');
  for(const [name,rings,lines] of data){
   if(!Array.isArray(rings)||!Array.isArray(lines)||lines.some(line=>typeof line!=='string'))throw Error('Missing boundaries');
   const bounds=newBox(),outline=geometry(rings,true,bounds);
   const members=cities.filter(([,lon,lat])=>contains(outline,bounds,lon,-lat*1.25));
   if(members.some(([city])=>name===city))districts.set(name,{path:outline,bounds});
   regions.push({bounds,outline,members,visited:members.length>0,raw:lines,lines:null})
  }
  draw()
 }catch{
  regions.length=0;districts.clear();
  const retry=document.createElement('button');retry.className='retryMap';retry.textContent='重新加载地图';
  retry.onclick=e=>{e.stopPropagation();retry.remove();area.focus({preventScroll:true});loadMap()};area.append(retry)
 }finally{
  mapLoading=false;area.removeAttribute('aria-busy')
 }
}
// Keep an overscan margin so the bitmap can move with the pointer.
let paintJob=0,cache=null,settle=0;
function paintMap(final=false){
 const ratio=Math.min(2,devicePixelRatio||1),s=base*z;
 if(!s||!regions.length||!w||!h)return;
 const pad=Math.ceil(Math.max(w,h)*.2),W=w+2*pad,H=h+2*pad;
 const visibility=clamp((z-1.6)/1.75,0,1);
 if(cache&&cache.w===w&&cache.h===h&&cache.ratio===ratio&&!final){
  if(cache.x===x&&cache.y===y&&cache.s===s){
   clearTimeout(settle);
   if(land.style.transform!=='none')land.style.transform='none';
   return
  }
  const k=s/cache.s,dx=x-k*cache.x,dy=y-k*cache.y;
  if(k>.86&&k<1.27&&Math.abs(dx)<(W*k-w)/2-2&&Math.abs(dy)<(H*k-h)/2-2){
   land.style.transform='translate3d('+dx+'px,'+dy+'px,0) scale('+k+')';
   clearTimeout(settle);settle=setTimeout(()=>paintMap(true),110);
   return;
  }
 }
 clearTimeout(settle);cache={s,x,y,w,h,ratio};
 const width=Math.round(W*ratio),height=Math.round(H*ratio);
 if(land.width!==width||land.height!==height){land.width=width;land.height=height}
 Object.assign(land.style,{width:W+'px',height:H+'px',top:-pad+'px',left:-pad+'px',transform:'none'});
 ctx.resetTransform();ctx.clearRect(0,0,width,height);
 const ox=W/2+x-104.5*s,oy=H/2+y+35.6*1.25*s;
 const visibleRegions=regions.filter(({bounds:b})=>
  ox+s*b.right>=-1&&ox+s*b.left<=W+1&&oy+s*b.bottom>=-1&&oy+s*b.top<=H+1);
 if(visibility)for(const r of visibleRegions)detail(r);
 ctx.scale(ratio,ratio);ctx.translate(ox,oy);
 ctx.scale(s,s);ctx.lineJoin='round';ctx.lineCap='round';
 for(const r of visibleRegions){
  ctx.fillStyle=r.visited?'#b9d0c2':'#c7dacb';ctx.fill(r.outline,'evenodd')
 }
 if(visibility){
  ctx.lineWidth=.68/s;ctx.strokeStyle='rgba(64,106,90,'+visibility*.145+')';
  for(const r of visibleRegions)ctx.stroke(r.lines)
 }
 ctx.lineWidth=.96/s;ctx.strokeStyle='#edf5ec';
 for(const r of visibleRegions)ctx.stroke(r.outline);
 ctx.resetTransform();
}
let menuMotion;
function displayMenu(open){
 if(open===(toggle.getAttribute('aria-expanded')==='true'))return;
 toggle.setAttribute('aria-expanded',open);
 area.inert=open;menu.inert=!open;menu.hidden=false;
 menuMotion?.cancel();
 if(calm.matches){menu.hidden=!open;return}
 menuMotion=menu.animate([{clipPath:'inset(0 0 100% 0 round 14px)',opacity:.3},{clipPath:'inset(0 0 0 0 round 14px)',opacity:1}],
  {duration:open?260:175,direction:open?'normal':'reverse',easing:open?'cubic-bezier(.18,.7,.22,1)':'ease-in'});
 menuMotion.onfinish=()=>{menu.hidden=!open}
}
bindMouseHover(toggle);
toggle.onclick=()=>displayMenu(toggle.getAttribute("aria-expanded")!=="true");
document.addEventListener('pointerdown',e=>{
 if(!menu.hidden&&!menu.contains(e.target)&&!toggle.contains(e.target))displayMenu(false)
},true);
host.addEventListener('keydown',e=>{
 if(toggle.getAttribute('aria-expanded')!=='true'||e.ctrlKey||e.metaKey||e.altKey)return;
 e.stopPropagation();
 if(e.key==='Escape'){
  e.preventDefault();displayMenu(false);toggle.focus({preventScroll:true});return
 }
 if(!['ArrowUp','ArrowDown','Home','End','PageUp','PageDown'].includes(e.key))return;
 e.preventDefault();
 const rows=[...menu.children],i=rows.indexOf(document.activeElement),last=rows.length-1;
 const delta=(e.key.endsWith('Down')?1:-1)*(e.key.startsWith('Page')?Math.max(1,Math.floor(menu.clientHeight/rows[0].offsetHeight)):1);
 const n=e.key==='Home'?0:e.key==='End'?last:i<0?(delta<0?last:0):clamp(i+delta,0,last);
 rows[n].focus({preventScroll:true});rows[n].scrollIntoView({block:'nearest'})
});
host.addEventListener('focusout',e=>{if(e.relatedTarget&&!host.contains(e.relatedTarget))displayMenu(false)});
for(const t of ['wheel','touchstart','touchmove','touchend','touchcancel'])menu.addEventListener(t,e=>e.stopPropagation());
[...menu.children].forEach((button,i)=>button.onclick=()=>{
 rememberInteraction();displayMenu(false);
 stopMotion();
 if(base){const [u,v]=point(i);x+=w/2-u;y+=h/2-v}
 pick(i);
 card.focus({preventScroll:true})
});
const order=[0,5,3,7,12,10,17,4,1,2,9,11,16,20,23,13,14,6,8,15,18,19,21,22];
const pins=cities.map(([n])=>{
 const b=document.createElement('button');
 b.setAttribute('aria-label',n);b.setAttribute('aria-pressed','false');b.innerHTML='<span>'+n+'</span>';
 one('.pins').append(b);return b;
});
let w,h,base,z=1,x=0,y=0,active=-1;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function point(i){
 const [,lon,lat]=cities[i];
 return [w/2+x+(lon-104.5)*base*z,h/2+y+(35.6-lat)*1.25*base*z];
}
function draw(){
 if(!paintJob)paintJob=requestAnimationFrame(renderMap)
}
// Keep the triangle base clear of the 12px corners. Aim the leader from
// its apex at the pin, ending just short of the pin's white rim.
function cardPlacement(u,v,cw,ch,w,h,north,south){
 const left=clamp(u-cw/2,3,w-cw-3),tip=clamp(u-left,21,cw-21);
 const dx=u-left-tip,above=v-ch-3,under=h-v-ch-3;
 const minGap=15+Math.abs(dx)*.9;
 const below=above<minGap?under>above:north+9>above&&under>=Math.max(minGap,south+9);
 const gap=clamp((below?south:north)+9,minGap,Math.max(minGap,Math.min(76,below?under:above)));
 const top=clamp(below?v+gap:v-ch-gap,2,h-ch-2);
 const dy=v-(below?top-7:top+ch+7);
 return {left,top,tip,below,angle:Math.atan2(-dx,dy),length:Math.max(0,Math.hypot(dx,dy)-7)};
}
function renderMap(){
 paintJob=0;
 if(!w||!h||host.inert||experience.inert)return;
 const W=63*base*z,H=46*base*z;
 const mx=z===1?0:Math.max(0,(W-w)/2+18),my=z===1?0:Math.max(0,(H-h)/2+18);
 x=clamp(x,-mx,mx);y=clamp(y,-my,my);
 ensureCity(active);paintMap();paintDistrict();
 scheduleDetail();
 const pts=cities.map((_,i)=>point(i)),taken=pts.map(([u,v])=>[u-6,v-6,u+6,v+6]);
 for(const [rank,i] of order.entries()){
  const [u,v]=pts[i],p=pins[i],s=p.firstChild;
  const hidden=u<0||v<0||u>w||v>h;
  if(hidden&&p===document.activeElement)area.focus({preventScroll:true});
  if(p.hidden!==hidden)p.hidden=hidden;
  if(hidden)continue;
  p.style.transform='translate('+u+'px,'+v+'px)';
  p.style.zIndex=active===i?30:24-rank;
  if(u<6||v<6||u>w-6||v>h-6||z<=1.12||active===i||rank>=Math.floor((w<420?6:10)*z)){s.hidden=true;continue}
  let visible=false;
  const a=cities[i][0].length*13+6;
  for(const [l,t] of [[8,-10],[-8-a,-10],[-a/2,-28],[-a/2,8]]){
   const L=u+l,T=v+t,R=L+a,B=T+20;
   if(L<0||T<0||R>w||B>h||taken.some(([a,b,c,d])=>L<c&&T<d&&R>a&&B>b))continue;
   taken.push([L,T,R,B]);s.style.left=l+11+'px';s.style.top=t+11+'px';visible=true;break;
  }
  s.hidden=!visible;
 }
 if(active>=0){
  const [u,v]=pts[active];
  if(pins[active].hidden){pick(-1);return}
  const cw=card.offsetWidth,ch=card.offsetHeight;
  const box=districts.get(cities[active][0])?.bounds,py=-cities[active][2]*1.25;
  const north=box?(py-box.top)*base*z:0,south=box?(box.bottom-py)*base*z:0;
  const {left,top,tip,angle,length,below}=cardPlacement(u,v,cw,ch,w,h,north,south);
  card.style.left=left+'px';card.style.top=top+'px';
  card.style.setProperty('--tip',tip+'px');
  card.style.setProperty('--angle',angle+'rad');
  card.style.setProperty('--leader',length+'px');
  card.classList.toggle('below',below);
 }
}
new ResizeObserver(()=>{
 const oldBase=base;
 w=area.clientWidth;h=area.clientHeight;
 if(!w||!h)return;
 base=Math.max(.01,Math.min((w-12)/63,(h-22)/46));
 if(oldBase){x*=base/oldBase;y*=base/oldBase}
 draw()
}).observe(area);
function pick(i){
 if(i<0&&active<0)return;
 if(i<0&&document.activeElement===card){
  const pin=pins[active];
  (pin?.hidden||!pin?area:pin).focus({preventScroll:true})
 }
 function selected(n,on){
  if(n<0)return;
  pins[n].classList.toggle('chosen',on);
  pins[n].setAttribute('aria-pressed',on);
  menu.children[n].setAttribute('aria-pressed',on)
 }
 selected(active,false);active=i;selected(i,true);
 card.hidden=i<0;
 if(i>=0){
  ensureCity(i);
  if(!calm.matches&&districts.has(cities[i][0]))highlight.animate([{opacity:0},{opacity:1}],{duration:190,easing:'ease-out'});
  card.innerHTML=art(i)+'<span><b>'+cities[i][0]+' ↗</b>'+firstVisit(i)+'</span>';
  if(!calm.matches)card.animate([{opacity:0,translate:'0 5px'},{opacity:1,translate:'0 0'}],{duration:210});
 }
 draw();
}
function zoom(scale,u=w/2,v=h/2,dx=0,dy=0){
 const next=clamp(scale,1,22),r=next/z;
 if(next!==z||(z>1&&(dx||dy)))rememberInteraction();
 x=x*r+(u-w/2)*(1-r)+dx;y=y*r+(v-h/2)*(1-r)+dy;z=next;
 if(z===1)x=y=0;
 draw();
}
let wheelFocus=null,motion=0,goal=1,vx=0,vy=0,lastMove=0;
function stopMotion(){wheelFocus=null;cancelAnimationFrame(motion);motion=0;goal=z;vx=vy=0}
function glideZoom(scale,u,v,center=false){
 stopMotion();goal=clamp(scale,1,22);
 const start=performance.now(),from=z;
 let last=0;
 function update(now){
  const t=calm.matches?1:1-Math.pow(1-clamp((now-start)/260,0,1),3);
  const dx=center?w/2-u:0,dy=center?h/2-v:0;
  zoom(from+(goal-from)*t,u+dx*last,v+dy*last,dx*(t-last),dy*(t-last));
  last=t;motion=t<1?requestAnimationFrame(update):0
 }
 update(start)
}
area.addEventListener('wheel',e=>{
 if(e.ctrlKey||!e.deltaY||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;
 e.preventDefault();e.stopPropagation();const r=area.getBoundingClientRect();
 if(active>=0)pick(-1);
 const scale=clamp((wheelFocus?goal:z)*Math.exp(-clamp(e.deltaY*(e.deltaMode?16:1),-140,140)*.0026),1,22);
 if(!wheelFocus)stopMotion();
 goal=scale;wheelFocus=[e.clientX-r.left,e.clientY-r.top];
 if(motion)return;
 let last=performance.now();
 function step(now){
  const end=calm.matches||Math.abs(z-goal)<.002;
  const alpha=1-Math.exp(-clamp(now-last,5,50)/58);last=now;
  zoom(end?goal:z+(goal-z)*alpha,...wheelFocus);
  if(end){motion=0;wheelFocus=null}else motion=requestAnimationFrame(step)
 }
 motion=requestAnimationFrame(step)
},{passive:false});
area.ondblclick=e=>{
 if(e.target.closest('button'))return;
 const r=area.getBoundingClientRect();glideZoom(z>1?1:2.4,e.clientX-r.left,e.clientY-r.top)
};
// A pinch owns the remainder of the gesture, even if it returns to full extent.
let mapGesture=false;
function routeTouch(e){
 if(e.type==='touchstart'){
  if(e.touches.length===1)mapGesture=z>1;
  else{
   mapGesture=true;
   // Allow the global touchstart to cancel a single-finger preview.
   return
  }
 }
 if(mapGesture)e.stopPropagation();
 if(!e.touches.length)mapGesture=false
}
for(const t of ['touchstart','touchmove','touchend','touchcancel'])area.addEventListener(t,routeTouch,{passive:true});
const pointers=new Map();
let moved=false,start;
function gesture(){
 const [a,b=a]=pointers.values();
 return [(a.clientX+b.clientX)/2,(a.clientY+b.clientY)/2,Math.hypot(b.clientX-a.clientX,b.clientY-a.clientY)||1]
}
area.onpointerdown=e=>{
 if(e.button!==0)return;
 stopMotion();lastMove=e.timeStamp;if(!pointers.size){moved=false;start=e}
 pointers.set(e.pointerId,e);(e.target.closest("button")||area).setPointerCapture(e.pointerId);
 if(pointers.size>1)moved=true;
};
area.onpointermove=e=>{
 if(!pointers.has(e.pointerId))return;
 if(!moved&&Math.hypot(e.clientX-start.clientX,e.clientY-start.clientY)<5)return;
 moved=true;
 const [a,b,d]=gesture();pointers.set(e.pointerId,e);
 if(e.pointerType==='touch'&&pointers.size===1&&!mapGesture&&z===1)return;
 const [c,f,g]=gesture(),r=area.getBoundingClientRect();
 if(active>=0)pick(-1);
 const elapsed=Math.max(8,e.timeStamp-lastMove);lastMove=e.timeStamp;
 if(pointers.size===1){vx=.5*vx+.5*(c-a)/elapsed;vy=.5*vy+.5*(f-b)/elapsed}
 zoom(z*g/d,a-r.left,b-r.top,c-a,f-b)
};
area.onpointercancel=e=>{pointers.delete(e.pointerId);stopMotion()};
area.onpointerup=e=>{
 pointers.delete(e.pointerId);
 if(pointers.size||!moved||z===1||calm.matches||e.timeStamp-lastMove>65)return;
 let last=performance.now();goal=z;
 function coast(now){
  const dt=clamp(now-last,0,32);last=now;
  vx*=Math.exp(-dt/110);vy*=Math.exp(-dt/110);
  x+=dt*vx;y+=dt*vy;draw();
  motion=Math.hypot(vx,vy)>.03?requestAnimationFrame(coast):0
 }
 motion=requestAnimationFrame(coast)
};
area.onclick=e=>{
 if(e.detail&&moved)return;
 if(card.contains(e.target)){show(active);return}
 const i=pins.indexOf(e.target.closest('button'));
 if(i<0)return pick(-1);
 rememberInteraction();
 const [a,b]=point(i);
 if(e.detail&&pins[i].firstChild.hidden&&z<22&&cities.some((_,j)=>{const [u,v]=point(j);return j!==i&&Math.hypot(a-u,b-v)<15})){
  glideZoom(z*2.6,a,b,true);pick(-1);return
 }
 pick(active===i?-1:i);
 if(!e.detail&&active===i)card.focus({preventScroll:true})
};
area.onkeydown=e=>{
 if(e.ctrlKey||e.altKey||e.metaKey)return;
 if(e.key==='Escape'&&active>=0){e.stopPropagation();pick(-1)}
 if(e.key==='0'){e.stopPropagation();pick(-1);glideZoom(1,w/2,h/2)}
 if(['+','=','-'].includes(e.key)){
  e.stopPropagation();stopMotion();
  const i=active>=0?active:pins.indexOf(e.target);
  zoom(z*(e.key==='-'?.7:1.4),...(i>=0?point(i):[]))
 }
};
const tip=document.createElement('div');
tip.className='mapTip';tip.hidden=true;area.append(tip);
const experience=host.closest('section');
const tipKey='ease.travel.interacted.v1';
let wasVisible=false,tipTimer,hasInteracted=false;
try{hasInteracted=localStorage.getItem(tipKey)==='1'}catch{}
function rememberInteraction(){
 if(hasInteracted)return;
 hasInteracted=true;clearTip();
 try{localStorage.setItem(tipKey,'1')}catch{}
}
window.addEventListener('storage',e=>{
 if(e.key===tipKey&&e.newValue==='1'){hasInteracted=true;clearTip()}
});
function clearTip(){
 clearTimeout(tipTimer);
 tip.classList.remove('visible')
}
function watchTravel(){
 const visible=!host.inert&&!experience.inert;
 if(visible===wasVisible)return;
 wasVisible=visible;clearTip();
 if(visible){loadMap();draw()}
 else{
  stopMotion();pointers.clear();mapGesture=false;clearTimeout(settle);
  displayMenu(false)
 }
 if(!visible||hasInteracted){tip.hidden=true;return}
 tipTimer=setTimeout(()=>{
  if(book.open||hasInteracted)return;
  tip.textContent=matchMedia('(pointer:coarse)').matches?'轻触圆点看城市 · 双指缩放':'点击圆点看城市 · 滚轮缩放';
  tip.hidden=false;
  void tip.offsetWidth;
  tip.classList.add('visible');
 },460)
}
const arrival=new MutationObserver(watchTravel);
for(const node of [host,experience])arrival.observe(node,{attributes:true,attributeFilter:['inert']});
watchTravel();
const book=document.createElement('dialog');
book.className='cityBook';book.setAttribute('aria-label','城市手记');
book.innerHTML=`<div class="citySurface"><button class="cityClose" aria-label="返回地图"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20"><path d="M5 5L15 15M15 5L5 15" fill="none" stroke="currentColor" stroke-width="1.15" stroke-linecap="round"/></svg></button>

<div class="cityBody"></div><div class="cityCount" aria-live="polite"></div></div><nav class="cityRail" aria-label="去过的城市">${cities.map(([n])=>'<a role="button"><span>'+n+'</span></a>').join('')}</nav>`;
document.body.append(book);
const body=one('.cityBody'),rail=one('.cityRail'),counter=one('.cityCount');
const total=cities.length,wrap=i=>(i%total+total)%total;
let current=0,position=0,target=0,frame=0,closing=false,exiting=false;
const sheets=new Map(),offsets=new Map();
function page(i){
 if(sheets.has(i))return sheets.get(i);
 const [n,,,,note]=cities[i],el=document.createElement('div');
 el.innerHTML='<div class="landscape">'+art(i)+'</div><div class="cityDate">'+firstVisit(i)+'</div><h2>'+n+'</h2>'+(note?'<p>'+note+'</p>':'');
 body.append(el);el.scrollTop=offsets.get(i)||0;sheets.set(i,el);return el
}
const paintPages=readerPainter(rail,sheets,page,(i,el)=>offsets.set(i,el.scrollTop));
function paint(){paintPages(position,current)}
function slide(d){
 if(closing||exiting)return;
 if(d&&history.state?.cityView!=null)history.replaceState({...history.state,cityView:wrap(target+d)},'',location.href);
 const start=position,time=performance.now(),duration=frame?255:420;
 cancelAnimationFrame(frame);frame=0;target+=d;current=wrap(target);
 [...rail.children].forEach((b,i)=>{
  if(i===current)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')
 });
 counter.textContent=String(current+1).padStart(2,'0')+' / '+total;
 if(calm.matches||start===target){position=target;paint();return}
 function tick(now){
  const t=clamp((now-time)/duration,0,1);
  position=t===1?target:start+(target-start)*(1-(1-t)**3);paint();
  frame=t<1?requestAnimationFrame(tick):0
 }
 frame=requestAnimationFrame(tick)
}
// The rail stays outside the fading surface. Position its dots before first paint.
let transition,cover,finishClose;
const surface=one('.citySurface',book);
function routeArrows(inside){
 readerArrows(book,inside,['上一座城市','下一座城市'],d=>{if(!closing)slide(d)})
}
function show(i,push=true){
 if(book.open||!cities[i])return;
 exiting=false;stopMotion();
 if(push)history.pushState({...history.state,cityView:i},'',location.href);
 closing=false;position=target=i;slide(0);book.showModal();routeArrows(true);
 // Seal the map before the city text appears. The shared arrows stay opaque.
 const timing={duration:calm.matches?0:340,fill:'both'};
 cover=book.animate([
  {backgroundColor:'rgba(226,238,236,0)',easing:'ease-in-out'},
  {backgroundColor:'#e2eeec',offset:.42},
  {backgroundColor:'#e2eeec'}
 ],timing);
 transition=surface.animate([
  {opacity:0},{opacity:0,offset:.36,easing:'ease-out'},{opacity:1}
 ],timing);
}
function hide(){
 if(closing)return;
 closing=true;rail.classList.add('leaving');gestures.cancel();cancelAnimationFrame(frame);frame=0;
 let deadline;
 const done=finishClose=()=>{
  if(!closing||finishClose!==done)return;
  clearTimeout(deadline);finishClose=null;
  routeArrows(false);book.close();rail.classList.remove('leaving');cover.cancel();transition.cancel();body.replaceChildren();sheets.clear();offsets.clear();closing=false;
  scheduleDetail();
  if(!hasInteracted){wasVisible=false;watchTravel()}
 };
 if(calm.matches||document.hidden||!transition.currentTime)return done();
 // Release the modal even when the browser suspends its animation timeline.
 deadline=setTimeout(done,420);
 cover.reverse();transition.reverse();
 transition.finished.then(done,done)
}
function exit(){
 if(!book.open||exiting||closing||history.state?.cityView==null)return;
 exiting=true;history.back()
}
one('.cityClose').onclick=exit;
book.oncancel=e=>{e.preventDefault();exit()};
function restoreCity(){
 exiting=false;
 const i=history.state?.cityView;
 if(Number.isInteger(i)&&cities[i]&&location.hash==='#experiences/travel'){
  if(closing)finishClose();
  if(!book.open){if(active<0)pick(i);show(i,false)}
 }else if(book.open)hide()
}
window.addEventListener('popstate',restoreCity);
[...rail.children].forEach((b,i)=>b.onclick=()=>slide(wrap(i-current+Math.floor(total/2))-Math.floor(total/2)));
const blocked=()=>closing||exiting;
const gestures=bindReaderGestures(book,body,slide,blocked,d=>canScroll(sheets.get(current),d),
 ()=>{cancelAnimationFrame(frame);frame=0;return position},
 value=>{position=clamp(value,target-1,target+1);paint()});
bindReaderInput(book,()=>sheets.get(current),slide,()=>frame||gestures.moving||blocked());
restoreCity();
one('#posts a[href="#experiences/travel"]')?.addEventListener('click',e=>{
 if(e.defaultPrevented&&location.hash==='#experiences/travel'){rememberInteraction();pick(7);show(7)}
});
})();
