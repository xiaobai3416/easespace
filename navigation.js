const pages=[
 ['home','首页'],
 ['about','关于我','About me','我喜欢把问题带到书里，再把书里的知识带回生活。','草坡上的背影',[
 ['个人介绍','我在自学运动科学，也喜欢徒步。从化学、生物学一路读到解剖学和生理学，我想弄明白，人是怎样运动的。\n\n我希望成为一名健身教练。这里留给那些还在琢磨的问题，也留给学习以外的生活。'],
 ['联系方式','<span class="contact-row"><span><small>QQ</small>2189905711</span><a id="qqCard" href="tencent://AddContact/?fromId=45&fromSubId=1&subcmd=all&uin=2189905711">添加我</a></span>\n\n<span class="contact-row"><span><small>邮箱</small>a_stupid_guy@qq.com</span><a id="mailContact" href="https://mail.qq.com/cgi-bin/qm_share?t=qm_mailme&amp;email=a_stupid_guy%40qq.com" target="_blank" rel="noopener noreferrer">联系我</a></span>']]],
 ['thoughts','思考','Thoughts','有些问题，合上书以后才刚刚开始。','窗边的书与铅笔',[
 ['随笔与想法','学完一门课，过几个月再回头看，许多细节已经模糊了。比如生物化学，我还能认出几条代谢途径，却很难凭记忆把每一步写出来。\n\n那些一时想不起来的知识，究竟留下了什么？我想看看，下次遇到一个具体的问题，自己能不能更快找到答案。'],
 ['阅读','最近在读《运动生理学》。读到抗阻训练这一章，我在页边留下了一个问题。\n\n做哑铃弯举时，为什么同一只哑铃，抬到一半会格外吃力？要回答它，我还得去学一学力矩。']]],
 ['experiences','经历','Experiences','有的路走了一天，有的路还在走。','从山上望向香港的海湾',[
 ['我的经历','最早学编程，后来试着用 Blender 做模型。再后来，为了弄懂训练，我又翻开了高中化学课本。\n\n从一张空白的建模界面到一张人体解剖图，我一直想知道，眼前这个复杂的东西，到底是怎么构成的。'],
 ['走过的地方','从安乐村走到维港的十个小时\n\n地图上，两地相距约 23 公里。沿着实际的路走下来，接近 40 公里，用了将近 10 个小时。一路穿过村庄、山地和街区，直到维多利亚港出现在眼前。']]],
 ['movement','运动','Movement','在脚步和呼吸之间，重新认识身体。','红色跑道上的跑者',[
 ['我的运动','我喜欢长距离步行。走得最远的一次，一天走了 65 公里，连休息在内大约 13 个小时。\n\n除了徒步，我也做力量训练。我喜欢练完之后那种整个人都清醒过来的感觉。'],
 ['运动科学','最近在追的两个问题\n\n同样是弯举，改变肘关节角度，肌肉长度和哑铃的力臂会怎样变化？\n\n轻重量多次和大重量少次的训练，如果都接近力竭，肌肉会出现怎样的适应？']]],
 ['music','音乐','Music','有些歌，前奏一响，就舍不得切掉。','转动的黑胶唱片',[
 ['周杰伦','我喜欢听周杰伦的歌。\n\n有时候，最想重听的是第一句歌词之前的那几秒。钢琴刚弹出几个音，下一句怎么唱，心里就已经知道了。'],
 ['Nujabes','在 Jazz Hip Hop 里，我尤其喜欢 Nujabes。\n\n先听见鼓点，接着是一小段旋律。一圈，又一圈。等耳朵跟上了节奏，才注意到藏在两拍之间的那些细小变化。']]]
];
const $=s=>document.querySelector(s),main=$('main'),nav=$('nav'),next=$('.scroll.down'),prev=$('.scroll.up');
const ids=[['updates'],['intro','contact'],['notes','books'],['story','travel'],['training','science'],['jay','nujabes']];
const sequence=[];
pages.forEach(([key,title,en,lead,alt,topics],i)=>{
 nav.insertAdjacentHTML('beforeend','<a href="#'+key+'" aria-label="'+title+'"><span>'+title+'</span></a>');
 if(!i)return;
 const links=topics.map(([t],j)=>'<button aria-controls="'+ids[i][j]+'" aria-expanded="false"><span><em>'+t+'</em></span><b aria-hidden="true">＋</b></button>').join('');
 const articles=topics.map(([t,body],j)=>{
  sequence.push([i,j]);
  return '<article id="'+ids[i][j]+'" aria-label="'+t+'" tabindex="0"><div><h3>'+t+'</h3>'+body.split('\n\n').map(p=>'<p>'+p+'</p>').join('')+'</div></article>'
 }).join('');
 main.insertAdjacentHTML('beforeend','<section id="'+key+'"><div class="copy"><small>'+en+'</small><h2>'+title+'</h2><p>'+lead+'</p><div class="links">'+links+'</div></div><figure></figure><div class="reader"><div class="track">'+articles+'</div></div></section>');
 $('#'+key).querySelectorAll('button').forEach((b,j)=>b.onclick=()=>sub===j?closeArticle():go(i,j,'push'));
});
// iPadOS can report a Mac user agent. A touch screen alone does not imply mobile.
const useSystemMail = navigator.userAgentData?.mobile === true ||
 /Android|iPhone|iPad|iPod|HarmonyOS|Windows Phone/i.test(navigator.userAgent) ||
 (/Macintosh/i.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
if(useSystemMail){
 const link = $('#mailContact');
 const recipient = new URL(link.href).searchParams.get('email');
 link.href = 'mailto:' + recipient;
 link.removeAttribute('target');
}
if(matchMedia('(pointer:coarse)').matches || /Android|iPhone|iPad|iPod/i.test(navigator.userAgent)){
 $('#qqCard').href='mqqapi://card/show_pslcard?src_type=internal&version=1&uin=2189905711&card_type=person&source=qrcode'
}
const sections=[...main.children],last=pages.length-1;
let index=0,sub=-1,lock=0,touch;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const stackedTopics=matchMedia('(max-width:760px) and (orientation:portrait)');
function spread(s,open,animate){
 if(!animate||reduced.matches||!document.body.classList.contains('live')){
  s.classList.toggle('expanded',open);return
 }
 // Interpolate the painted positions instead of reflowing text at each frame.
 const compact=stackedTopics.matches;
 const nodes=[...s.querySelectorAll('.copy small,.copy h2,.copy>p,.links button span,.links button b,.links .rule')];
 const before=nodes.map(el=>({box:el.getBoundingClientRect(),opacity:getComputedStyle(el).opacity}));
 nodes.forEach(el=>el.getAnimations().filter(a=>a.id==='move').forEach(a=>a.cancel()));
 s.classList.toggle('expanded',open);
 const after=nodes.map(el=>el.getBoundingClientRect());
 nodes.forEach((el,k)=>{
  const a=before[k].box,b=after[k],lead=el.matches('p'),rule=el.matches('.rule');
  if(!b.height)return;
  const dx=a.height?a.left-b.left:0,dy=a.height?a.top-b.top:12;
  const scale=rule?'scaleX('+a.width/b.width+')':'scale('+(a.height?a.height/b.height:1)+')';
  const start={translate:dx+'px '+dy+'px',transform:scale,opacity:a.height?before[k].opacity:0};
  const end={translate:'0px 0px',transform:'none',opacity:getComputedStyle(el).opacity};
  if(el.matches('b')){delete start.transform;delete end.transform}
  // The hidden lead keeps its normal line breaks directly below the heading.
  // Read the painted scale above on reversal, including partially completed moves.
  if(lead){
   if(open)end.transform='scale(.64)';
   else if(!Number(before[k].opacity)&&a.height===b.height)start.transform='scale(.64)';
  }
  const frames=[start,end];
  if(lead)frames.splice(1,0,{offset:open?.7:.3,opacity:0});
  const heading=compact&&el.matches('h2,small,p');
  el.animate(frames,{id:'move',duration:heading?440:495,fill:'backwards',delay:0,easing:heading?'cubic-bezier(.36,.06,.26,1)':'cubic-bezier(.25,.72,.2,1)'});
 })
}
document.querySelectorAll('.links button').forEach(b=>b.insertAdjacentHTML('beforeend','<i class="rule" aria-hidden="true"></i>'));
// Keep mouse feedback separate from the span's layout animation.
document.querySelectorAll('.links button').forEach(bindMouseHover);
function bindMouseHover(button){
 const clear=()=>button.classList.remove('mouse-hover');
 button.addEventListener('pointerenter',e=>{
  if(e.pointerType==='mouse')button.classList.add('mouse-hover');
 });
 button.addEventListener('pointerleave',clear);
 button.addEventListener('pointercancel',clear);
 button.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')clear()});
}
const links=[...nav.children],count=pages.length;
const offset=n=>Math.abs(n)>count/2?n-Math.sign(n)*count:n;
// The rail and the pages use one continuous position, even on reversal.
let position=0,target=0,frame=0;
function resetOffscreenSpread(s){
 // Keep a departing article visually intact until it has left the screen.
 if(!s.classList.contains('expanded'))return;
 if(s===sections[0]){showUpdates(false);return}
 s.classList.add('preparing');
 for(const el of s.querySelectorAll('.copy *')){
  for(const animation of el.getAnimations())if(animation.id==='move')animation.cancel();
 }
 s.classList.remove('expanded');
 s.querySelectorAll('.links button').forEach(b=>b.setAttribute('aria-expanded','false'));
 s.querySelectorAll('article').forEach(a=>a.inert=true);
 void s.offsetWidth;
 s.classList.remove('preparing');
}
function paintRail(){
 sections.forEach((s,k)=>{
  const d=k-position-count*Math.round((k-position)/count);
  const transform='translate3d(0,'+(100*d)+'%,0)';
  links[k].style.transform=s.style.transform=transform;
  // Five visible slots. Keep the opposite link out of the keyboard tab order.
  const slot=Math.abs(offset(k-index))<=2?0:-1;
  if(links[k].tabIndex!==slot)links[k].tabIndex=slot;
  s.classList.toggle('near',Math.abs(d)<1.45);
  if(k!==index&&s.inert&&Math.abs(d)>=1)resetOffscreenSpread(s);
 });
}
function rotatePages(from,to){
 target+=offset(to-from);
 cancelAnimationFrame(frame);
 if(reduced.matches||!main.classList.contains('ready')){
  position=target;frame=0;paintRail();return
 }
 const start=position,time=performance.now(),duration=frame?255:420;
 function slide(now){
  const x=Math.min(1,Math.max(0,(now-time)/duration));
  position=start+(target-start)*(1-(1-x)**3);
  paintRail();
  frame=x<1?requestAnimationFrame(slide):0;
 }
 frame=requestAnimationFrame(slide);
}
const recent=$('#recent'),updates=$('#updates'),feed=$('.update-list'),tabs=[...updates.querySelectorAll('.update-tabs button')];
const posts=[
 ['2026-12-27','music','nujabes','Nujabes'],
 ['2026-12-27','music','jay','周杰伦'],
 ['2026-12-26','experiences','travel','香港徒步'],
 ['2026-12-26','thoughts','notes','忘了多少？还剩多少？'],
 ['2026-12-26','movement','science','在追的两个问题']
];
for(const [date,key,slug,title] of posts.sort((a,b)=>b[0].localeCompare(a[0])).slice(0,5)){
 const i=pages.findIndex(p=>p[0]===key),j=ids[i].indexOf(slug);
 const row=document.createElement('a');
 row.href='#'+key+'/'+slug;
 row.innerHTML='<time datetime="'+date+'">'+date.slice(5).replace('-','.')+'</time><span>'+title+'</span><em>'+pages[i][1]+'</em><b aria-hidden="true">↗</b>';
 row.onclick=e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  e.preventDefault();go(i,j,'push')
 };
 $('#posts').append(row);
}
const mobileFeed=matchMedia('(max-width:760px), (pointer:coarse)');
let swipe=null;
// Only release speed changes the threshold. Drag position always tracks the finger.
function sampleSwipe(g,time,d){
 const samples=g.samples;
 samples.push({time,d});
 while(samples.length>2&&samples[1].time<=time-100)samples.shift();
}
function shouldTurn(g,time,d){
 const distance=Math.abs(d);
 const fast=g.axis==='x'?10:18;
 if(distance<fast)return false;
 sampleSwipe(g,time,d);
 const [a,b]=g.samples;
 const start=Math.max(a.time,time-100);
 const fraction=(start-a.time)/Math.max(1,b.time-a.time);
 const startD=a.d+(b.d-a.d)*fraction;
 const velocity=Math.sign(d)*(d-startD)/Math.max(1,time-start);
 // Pulling back before release cancels an incomplete turn.
 if(velocity<-.24)return false;
 const slow=g.axis==='y'?Math.min(138,Math.max(64,g.height*.14))
                         :16;
 const speed=Math.max(0,Math.min(1,(velocity-.12)/.48));
 const blend=speed*speed*(3-2*speed);
 return distance>=slow*(1-blend)+fast*blend;
}
function finishSwipe(e){
 const g=swipe;
 swipe=null;
 if(!g?.axis)return;
 const end=e?.type==='touchend'&&!e.touches.length;
 if(end&&e.cancelable)e.preventDefault();
 const vertical=g.axis==='y';
 const point=end&&e.changedTouches[0];
 const d=end?(vertical?point.clientY-g.y:point.clientX-g.x):0;
 const commit=end&&shouldTurn(g,e.timeStamp,d);
 const dir=-Math.sign(d);
 if(vertical){
  if(commit)go((index+dir+count)%count);
  else if(position!==target)rotatePages(index,index);
  return;
 }
 g.panel.classList.remove('dragging');
 g.panel.style.removeProperty('--drag');
 const dest=g.active+dir;
 if(commit&&dest>=0&&dest<g.panel.children.length){
  if(g.panel===feed)selectFeed(dest);
  else go(index,dest);
 }
}
window.addEventListener('touchstart',e=>{
 finishSwipe();
 if(readerOwner||!mobileFeed.matches||e.touches.length!==1||returning||window.visualViewport?.scale>1.01)return;
 const {clientX:x,clientY:y}=e.touches[0],a=article();
 const panel=a?.parentElement;
 swipe={x,y,shelf:e.target.closest?.('.shelfScroll'),samples:[{time:e.timeStamp,d:0}],panel,width:panel?.clientWidth||innerWidth,
  active:panel===feed?Number(feed.children[0].inert):sub,
  scroll:a?.contains(e.target)?a:null};
},{passive:true});
window.addEventListener('touchmove',e=>{
 const g=swipe;
 if(!g)return;
 if(e.touches.length!==1||window.getSelection()?.isCollapsed===false){finishSwipe();return}
 const dx=e.touches[0].clientX-g.x,dy=e.touches[0].clientY-g.y;
 if(!g.axis){
  const x=Math.abs(dx),y=Math.abs(dy);
  if(Math.max(x,y)<6)return;
  if(x>1.15*y){
   if(g.shelf&&g.shelf.scrollWidth>g.shelf.clientWidth){swipe=null;return}
   if(!g.panel||g.x<22||g.x>innerWidth-22){swipe=null;return}
   // Resume at the actual visible offset if a previous slide is settling.
   const moving=g.panel===feed?feed.children[0]:g.panel;
   const transform=getComputedStyle(moving).transform;
   g.startX=transform==='none'?0:new DOMMatrixReadOnly(transform).m41+g.active*g.width;
   g.axis='x';
   g.panel.classList.add('dragging');
  }else if(y>1.15*x){
   if(g.panel===feed||canScroll(g.scroll,-dy)||!e.cancelable){swipe=null;return}
   g.axis='y';
   cancelAnimationFrame(frame);frame=0;
   g.base=position;g.height=main.clientHeight;
  }else return;
 }
 if(e.cancelable)e.preventDefault();
 sampleSwipe(g,e.timeStamp,g.axis==='x'?dx:dy);
 if(reduced.matches)return;
 if(g.axis==='x'){
  const shift=Math.max((g.active-1)*g.width,Math.min(g.active*g.width,dx+g.startX));
  g.panel.style.setProperty('--drag',shift+'px');
 }else{
  position=Math.max(target-1,Math.min(target+1,g.base-dy/g.height));
  const neighbor=(index+Math.sign(position-target)+count)%count;
  if(neighbor!==index&&neighbor!==g.preview){
   g.preview=neighbor;
   main.dispatchEvent(new CustomEvent('peek',{detail:neighbor}));
  }
  paintRail();
 }
},{passive:false});
window.addEventListener('touchend',finishSwipe,{passive:false});
window.addEventListener('touchcancel',finishSwipe);
mobileFeed.addEventListener('change',()=>{
 finishSwipe();
 // Switching axes must not animate between a vertical and a horizontal offset.
 for(const track of document.querySelectorAll('.track,.update-list>div')){
  for(const a of track.getAnimations())if(a.transitionProperty==='transform')a.finish()
 }
});
window.addEventListener('resize',finishSwipe);
function selectFeed(n){
 feed.dataset.tab=String(n);
 tabs.forEach((t,k)=>{
  t.setAttribute('aria-pressed',k===n);
  document.getElementById(t.getAttribute('aria-controls')).inert=k!==n;
 });
 if(updates.inert)for(const panel of feed.children)panel.scrollTop=0;
}
tabs.forEach((t,n)=>t.onclick=()=>{if(t.getAttribute('aria-pressed')!=='true')selectFeed(n)});
recent.onclick=()=>{selectFeed(0);go(0,0,'push')};
$('#back-home').onclick=()=>closeArticle();
function showUpdates(on){
 const home=sections[0];
 home.classList.toggle('expanded',on);
 home.querySelector('.copy').inert=recent.inert=on;
 recent.setAttribute('aria-expanded',on);
 updates.inert=!on;
}
let returning=false,pendingMain=null;
function closeArticle(){
 if(returning)return;
 // Only traverse a known parent entry. Shared links have no such entry.
 if(history.state?.easeParent==='#'+pages[index][0]||history.state?.easeParent==='#home/updates'){
  returning=true;
  history.back();
 }else go(index);
}
function go(i,j=-1,mode='replace'){
 if(returning&&mode!=='restore')return;
 if(!pages[i])i=0;
 if(!ids[i][j])j=-1;
 const opened=j>=0,previous=index,priorSub=sub,wasReading=sub>=0;
 const hash='#'+pages[i][0]+(opened?'/'+ids[i][j]:'');
 if(mode!=='restore'&&location.hash!==hash){
  const depth=history.state?.easeDepth||0;
  // Main navigation shares one entry. Pop only layers created by this tab.
  if(!opened&&depth){
   pendingMain=i;
   returning=true;
   history.go(-depth);
   return;
  }
  if(opened&&mode==='push'&&(!wasReading||previous===0)){
   const easeParent=wasReading?'#home/updates':'#'+pages[i][0];
   history.pushState({easeParent,easeDepth:depth+1},'',hash);
  }else{
   history.replaceState(opened?history.state:null,'',hash);
  }
 }
 if(main.dataset.set&&previous===i&&priorSub===j)return;
 finishSwipe();
 index=i;sub=j;
 const inUpdates=i===0&&opened;
 document.body.classList.toggle('reading',opened);
 document.body.classList.toggle('updates-open',inUpdates);
 nav.inert=prev.inert=next.inert=inUpdates;
 if(inUpdates)touch=null;
 if(previous!==i||!main.dataset.set){rotatePages(previous,i);main.dataset.set='1'}
 sections.forEach((s,k)=>{
  s.inert=k!==i;
  s.querySelector("figure").setAttribute("aria-hidden",String(k!==i||opened));
  if(k===i)links[k].setAttribute('aria-current','page');else links[k].removeAttribute('aria-current');
  if(!k){if(i===0)showUpdates(opened);return}
  // Hold the outgoing spread open until it has passed beyond the viewport.
  if(k!==i)return;
  const track=s.querySelector('.track');
  if(opened){
   if(previous!==i||!wasReading)track.getAnimations().forEach(a=>a.cancel());
   const target=String(j);
   if(previous!==i||!wasReading){
    track.style.transition='none';track.style.setProperty('--page',target);void track.offsetWidth;track.style.transition='';
   }else track.style.setProperty('--page',target);
   track.children[j].scrollTop=0;
  }
  // Prepare offscreen layouts before the rail starts moving.
  const incoming=previous!==i;
  if(incoming)s.classList.add('preparing');
  spread(s,opened,!incoming&&wasReading!==opened);
  if(incoming){
   void s.offsetWidth;
   s.classList.remove('preparing');
  }
  s.querySelectorAll('.links button').forEach((b,n)=>{
   b.setAttribute('aria-expanded',n===j);
   track.children[n].inert=n!==j;
  })
 });
 if(previous!==i&&!frame)paintRail();
 if(!readerOwner)labelPageArrows();
 if(i===0&&opened){
  document.title='最近更新 · Ease Space';

  tabs.find(t=>t.getAttribute('aria-pressed')==='true').focus({preventScroll:true});
  main.dispatchEvent(new Event('routechange'));
  return
 }
 if(i===0&&previous===0&&wasReading)recent.focus({preventScroll:true});
 document.title=(opened?pages[i][5][j][0]+' · ':'')+pages[i][1]+' · Ease Space';
 if(opened)sections[i].querySelector('article:not([inert])').focus({preventScroll:true});
 else if(wasReading&&previous===i)sections[i].querySelectorAll('.links button')[priorSub]?.focus({preventScroll:true});
 main.dispatchEvent(new Event('routechange'));
}
function route(){returning=false;const [k,t]=location.hash.slice(1).split('/');const i=Math.max(0,pages.findIndex(p=>p[0]===k));go(i,ids[i].indexOf(t),'restore')}
function step(dir){
 if(index===0&&sub>=0)return;
 if(sub<0){go((index+dir+count)%count);return}
 const n=sequence.findIndex(([i,j])=>i===index&&j===sub)+dir;
 if(sequence[n])go(...sequence[n]);else go(0);
}
// The two readers borrow the same live arrows. Keep one home for each,
// even when restoring an open dialog on a hard refresh.
let readerOwner=null;
function labelPageArrows(){
 const atEnd=index===last&&(sub<0||sub===ids[index].length-1);
 prev.ariaLabel=sub>=0?'上一篇':'上一页';
 next.ariaLabel=atEnd?'返回首页':sub>=0?'下一篇':'下一页';
}
history.scrollRestoration='manual';route();
requestAnimationFrame(()=>requestAnimationFrame(()=>{document.body.classList.add('live');main.classList.add('ready')}));
window.onpopstate=()=>{
 returning=false;
 if(pendingMain!==null){
  const destination=pendingMain;
  pendingMain=null;
  go(destination);
 }else route();
};
window.onhashchange=()=>{if(!returning)route()};
reduced.addEventListener('change',()=>{
 if(!reduced.matches)return;
 cancelAnimationFrame(frame);frame=0;position=target;paintRail();
});
document.querySelectorAll('a[href^="#"]:not(#posts a)').forEach(a=>a.onclick=e=>{if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();const dest=pages.findIndex(p=>'#'+p[0]===a.hash);if(dest===index){if(sub>=0)closeArticle();return}go(dest,-1,'push')});

prev.onclick=()=>step(-1);
next.onclick=()=>step(1);
const arrowPlaces=[prev,next].map((button,i)=>{
 const anchor=document.createComment('page arrow');
 button.before(anchor);
 return {button,anchor,action:button.onclick,d:i?1:-1}
});
function readerArrows(dialog,inside,labels,turn){
 if(!inside&&readerOwner!==dialog)return;
 readerOwner=inside?dialog:null;
 for(const [i,{button,anchor,action,d}] of arrowPlaces.entries()){
  const parent=inside?dialog:anchor.parentNode,ref=inside?null:anchor.nextSibling;
  if(parent.moveBefore)parent.moveBefore(button,ref);
  else{
   const drift=()=>button.querySelector('svg').getAnimations().find(a=>a.animationName==='edgeDrift');
   const time=drift()?.currentTime;
   parent.insertBefore(button,ref);
   const animation=drift();
   if(time!=null&&animation)animation.currentTime=time
  }
  button.inert=!inside&&index===0&&sub>=0;
  if(inside)button.ariaLabel=labels[i];
  button.onclick=inside?()=>turn(d):action;
 }
 if(!inside)labelPageArrows();
 document.body.classList.toggle('in-detail',inside);
 main.dispatchEvent(new Event('readerchange'));
}
// Only the five rows intersecting the rail (plus a moving edge) need positions.
// Keep the page cache bounded to the one or two sheets in the viewport.
function readerPainter(rail,sheets,page,forget){
 const rows=[...rail.children],count=rows.length;
 const wrap=i=>(i%count+count)%count;
 let first;
 // Anchors without an href require an explicit tabindex, including the first five.
 for(const row of rows){row.hidden=true;row.tabIndex=-1}
 return (position,current)=>{
  const start=Math.floor(position)-2;
  if(first!==start){
   if(first!=null)for(let i=first;i<first+6;i++){
    if(i<start||i>=start+6)rows[wrap(i)].hidden=true
   }
   for(let i=start;i<start+6;i++)rows[wrap(i)].hidden=false;
   first=start
  }
  const low=wrap(Math.floor(position)),high=wrap(Math.ceil(position));
  for(const [i,el] of sheets)if(i!==low&&i!==high){
   forget?.(i,el);el.remove();sheets.delete(i)
  }
  for(let i=start;i<start+6;i++){
   const k=wrap(i),row=rows[k],delta=i-position;
   const tr='translate3d(0,'+100*delta+'%,0)';
   row.style.transform=tr;
   const tab=Math.abs(delta)<2.5?0:-1;
   if(row.tabIndex!==tab)row.tabIndex=tab;
   if(Math.abs(delta)>=1)continue;
   const el=page(k);el.style.transform=tr;
   if(el.inert!==(k!==current))el.inert=k!==current
  }
 }
}
// Readers keep normal scrolling inside the article. In the margins, feed
// the same article before changing pages. Do not turn on a trackpad tail.
function bindReaderInput(dialog,currentPage,turn,busy){
 let wheelEnd=0;
 dialog.addEventListener('close',()=>{wheelEnd=0});
 dialog.addEventListener('wheel',e=>{
  e.stopPropagation();
  if(e.ctrlKey||!e.deltaY||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;
  const now=performance.now(),coast=now<wheelEnd,significant=e.deltaMode||Math.abs(e.deltaY)>=2;
  if(coast||significant)wheelEnd=now+155;
  if(busy()){e.preventDefault();return}
  const page=currentPage();
  if(canScroll(page,e.deltaY)){
   if(page.contains(e.target))return;
   e.preventDefault();
   page.scrollTop+=e.deltaY*(e.deltaMode===1?22:e.deltaMode===2?page.clientHeight:1);
   return
  }
  e.preventDefault();
  if(!coast&&significant)turn(Math.sign(e.deltaY))
 },{passive:false});
 dialog.onkeydown=e=>{
  e.stopPropagation();
  if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.defaultPrevented)return;
  if(e.target.closest('.cityRail')&&['Enter',' '].includes(e.key)){
   e.preventDefault();if(!e.repeat)e.target.click();return
  }
  if(!['ArrowDown','ArrowUp','PageDown','PageUp','Home','End'].includes(e.key))return;
  e.preventDefault();
  if(busy())return;
  const page=currentPage();
  if(!page)return;
  if(e.key==='Home'||e.key==='End'){page.scrollTop=e.key==='Home'?0:page.scrollHeight;return}
  const d=e.key.endsWith('Down')?1:-1;
  if(canScroll(page,d))page.scrollBy(0,d*(e.key.startsWith('Page')?page.clientHeight*.85:60));
  else if(!e.repeat)turn(d)
 }
}
function bindReaderGestures(book,body,turn,blocked,scrollable,begin,move){
 let drag=null;
 function release(e){
  const g=drag;drag=null;
  if(!g?.moving||blocked())return;
  if(e?.cancelable)e.preventDefault();
  const d=e?.type==='touchend'?e.changedTouches[0].clientY-g.y:0;
  turn(d&&shouldTurn(g,e.timeStamp,d)?-Math.sign(d):0)
 }
 book.addEventListener('touchstart',e=>{
  e.stopPropagation();release();
  if(blocked()||e.touches.length!==1||window.visualViewport?.scale>1.01)return;
  const {clientX:x,clientY:y}=e.touches[0];
  drag={x,y,axis:'y',height:body.clientHeight,samples:[{time:e.timeStamp,d:0}]}
 },{passive:true});
 book.addEventListener('touchmove',e=>{
  e.stopPropagation();const g=drag;
  if(!g||e.touches.length!==1||blocked())return;
  const d=e.touches[0].clientY-g.y,dx=e.touches[0].clientX-g.x;
  if(!g.moving){
   if(Math.abs(d)<5)return;
   if(Math.abs(d)<Math.abs(dx)||!e.cancelable||scrollable(-d)&&body.contains(e.target)){drag=null;return}
   g.base=begin();g.moving=true
  }
  if(e.cancelable)e.preventDefault();
  sampleSwipe(g,e.timeStamp,d);
  if(!reduced.matches)move(g.base-d/g.height)
 },{passive:false});
 for(const t of ['touchend','touchcancel'])book.addEventListener(t,e=>{e.stopPropagation();release(e)},{passive:false});
 window.addEventListener('resize',()=>{if(drag)release()});
 return {cancel(){drag=null},get moving(){return !!drag?.moving}}
}
function article(){return sub<0?null:index===0?feed.querySelector('div:not([inert])'):sections[index].querySelector('article:not([inert])')}
function canScroll(a,d){return a&&(d>0?a.scrollTop+a.clientHeight<a.scrollHeight-2:a.scrollTop>2)}
// Let the browser handle native scrolling. Never carry momentum into another article.
let wheelTail=0;
window.addEventListener('wheel',e=>{
 if(e.ctrlKey||!e.deltaY||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;
 if(readerOwner)return;
 const now=performance.now(),a=article(),d=e.deltaY;
 if(canScroll(a,d)){
  wheelTail=now+175;
  if(!a.contains(e.target)){
   e.preventDefault();
   a.scrollTop+=d*(e.deltaMode===1?22:e.deltaMode===2?a.clientHeight:1)
  }
  return
 }
 e.preventDefault();
 const coast=now<wheelTail;
 if(!coast&&!e.deltaMode&&Math.abs(d)<2)return;
 wheelTail=now+150;
 if(coast||now<lock||(!e.deltaMode&&Math.abs(d)<2))return;
 step(Math.sign(d));lock=now+380
},{passive:false});
window.onkeydown=e=>{
 if(readerOwner||e.defaultPrevented||e.altKey||e.metaKey||e.ctrlKey||e.shiftKey)return;
 if(e.key!=='Escape'&&window.getSelection()?.isCollapsed===false)return;
 const current=article();
 if(current&&current.scrollHeight>current.clientHeight+2&&current.contains(e.target)&&
    (['Home','End'].includes(e.key)||canScroll(current,{ArrowDown:1,PageDown:1,ArrowUp:-1,PageUp:-1}[e.key]||0)&&/^(ArrowDown|ArrowUp|PageDown|PageUp)$/.test(e.key)))return;
 if(e.key==='Escape'&&sub>=0){closeArticle();return}
 if(index===0&&sub>=0&&['ArrowLeft','ArrowRight'].includes(e.key)){
  e.preventDefault();
  const n=Number(e.key==='ArrowRight');
  selectFeed(n);tabs[n].focus({preventScroll:true});return
 }
 if(index===0&&sub>=0&&['Home','End'].includes(e.key)){e.preventDefault();current.scrollTop=e.key==='Home'?0:current.scrollHeight;return}
 if(['Home','End'].includes(e.key)){e.preventDefault();go(e.key==='Home'?0:last);return}
 const d={ArrowDown:1,PageDown:1,ArrowUp:-1,PageUp:-1}[e.key];if(!d)return;
 e.preventDefault();const a=article();
 if(canScroll(a,d))a.scrollBy({top:d*a.clientHeight*.78,behavior:reduced.matches?'instant':'smooth'});else step(d)
};
window.ontouchstart=e=>{
 if(readerOwner||mobileFeed.matches||window.visualViewport?.scale>1.01){touch=null;return}
 const a=article(),t=e.touches[0];
 touch=!(index===0&&sub>=0)&&e.touches.length===1?{x:t.clientX,y:t.clientY,down:canScroll(a,1),up:canScroll(a,-1)}:null
};
window.ontouchcancel=()=>{touch=null};
window.ontouchend=e=>{
 const start=touch;touch=null;
 if(!start||e.touches.length||window.getSelection()?.isCollapsed===false)return;
 const t=e.changedTouches[0];if(!t)return;
 const d=start.y-t.clientY;
 if(Math.abs(d)>45&&Math.abs(d)>Math.abs(start.x-t.clientX)&&!(d>0?start.down:start.up))step(Math.sign(d));
};
// Keep each scene on its own page so the background travels with the text.
if(!reduced.matches){

 sections.forEach((section,i)=>{
  const air=document.createElement('div');air.className='air';air.setAttribute('aria-hidden','true');
  const total=[24,17,26,26,10,19][i];
  for(let n=0;n<total;n++){
   if(i===2&&(n%8===4||n===24))continue;
   const dot=document.createElement('i');
   dot.className=[n%5===0?'petal':n%4===0?'bokeh':'dust',n%3?'seed':'leaf',n%8?'mote':'plane',n<5?'bird':n<9?'mist':'sparkle','lane','note'][i];
   const duration=[16,14,15,11,6,18][i]*(.82+Math.random()*.46);
   dot.style.cssText='left:'+Math.random()*100+'%;top:'+Math.random()*100+'%;--n:'+n+';--size:'+(0.55+Math.random())+';--wind:'+(8+Math.random()*17)+'vw;animation-duration:'+duration+'s;animation-delay:-'+Math.random()*duration+'s';
   if(dot.className==='note'){
    dot.textContent=n%3?'♪':'♫';
    dot.style.left=(4+(n*37)%92)+'%';
    dot.style.top=(10+(n*23)%97)+'%';
    dot.style.animationDelay=-(n*.618%1)*duration+'s';
   }
   if(dot.className==='plane'){
    const k=n/8;
    dot.style.cssText='left:'+[-5,25,53,69][k]+'%;top:'+[31,85,23,75][k]+'%;--size:'+[.85,1.08,.96,.68][k]+';animation-delay:-'+[5,12,8,3][k]+'s'
   }
   if(i===3&&n<9){
    dot.style.cssText=n<5?
     'left:'+([0,2,4,6,8][n])+'%;top:'+ [23,21,19,21.8,24][n]+'%;--size:'+ [.78,.94,1.1,.84,.66][n]+';--lag:-'+n*.33+'s':
     'left:'+((n-5)*23-8)+'%;top:'+ [14,71,30,86][n-5]+'%;animation-delay:-'+n*4+'s'
   }
   air.append(dot)
  }
  section.append(air)
 });
 if(index===0&&sub<0){
  const title=$('h1'),lines=[...title.children];
  title.setAttribute('aria-label',title.textContent);
  let delay=420;
  lines.forEach(line=>{
   const chars=[...line.textContent];line.replaceChildren();line.setAttribute('aria-hidden','true');
   for(const char of chars){
    const letter=document.createElement('i');letter.textContent=char;line.append(letter);
    const duration=char==='，'?590:char==='。'?600:245;
    letter.animate([{opacity:0},{opacity:1}],{duration:90,delay,fill:'backwards'});
    letter.animate([{borderColor:'currentColor'},{borderColor:'transparent'}],{duration,delay,easing:'steps(2,end)'});
    delay+=duration;
   }
  });
  ['small','p','.start'].forEach((sel,i)=>$('#home '+sel).animate([{opacity:0,translate:'0 12px'},{opacity:1,translate:'0 0'}],{duration:740,delay:[0,delay-550,delay-270][i],easing:'ease-out',fill:'backwards'}))
 }
}

// One introduction per browser profile, including direct visits to a chapter.
(()=>{
 if(index===0&&sub>=0)return;
 const key='personal-space.navigation-seen';
 try{if(localStorage.getItem(key))return;localStorage.setItem(key,'1')}catch{}
 const hint=document.createElement('div');
 hint.className='scroll-hint';hint.setAttribute('role','status');
 hint.textContent='滚动或滑动切换页面';document.body.append(hint);
 const events=['click','wheel','touchmove','keydown'];
 function dismiss(){
  for(const name of events)window.removeEventListener(name,dismiss);
  clearTimeout(timer);hint.classList.add('leaving');setTimeout(()=>hint.remove(),350)
 }
 const timer=setTimeout(dismiss,4800);
 for(const name of events)window.addEventListener(name,dismiss,{passive:true})
})();
