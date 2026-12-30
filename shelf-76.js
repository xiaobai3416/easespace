(()=>{
// Height, face width and thickness in relative units. Replace estimates with measurements when available.
const library=[
 ['生物化学原理','第 4 版','生物化学','杨荣武','高等教育出版社','9787040635546',282,207,48,'#285954','#fff3d4',
 '我原本只是想学一学生物化学，结果发现自己连高中化学都不会。没办法，又把高中化学、高中生物学了一遍。如此一来，等我真正开始学生物化学的时候，倒有些迫不及待了。\n\n杨荣武教授是位非常有个人特色的老师。我很难想象，有一天我竟会对一本如此厚重的教材产生亲切感。我认为，这是国内最好的生物化学教材之一。\n\n前些日子，我忽然想，倘若现在给我一张白纸，让我把糖酵解的全过程写下来，我还能写出多少？我想了想，没敢拿纸。'],
 ['营养学——概念与争论','第 15 版','营养学','弗朗西斯·显凯维奇·赛泽、埃莉诺·诺斯·惠特尼','清华大学出版社','9787302608707',272,204,38,'#e5bf76','#423723',
 '以前，若有人问我某种食物能不能吃，我大概会很乐意地告诉他，能，或是不能。如今倒有些麻烦了。吃多少？多久吃一次？除此之外，平日里还吃些什么？问了一大堆，人家恐怕早已不耐烦了。\n\n我尤其喜欢这本书每章后面的“争论”。有时，读完一方的观点，我深以为然。再往下读，奇怪，另一方说得似乎也很有道理。想到自己以前仅凭一段几分钟的视频，便能如此笃定地否定一种食物，实在有些好笑。'],
 ['系统解剖学','第 10 版','人体解剖学','崔慧先、刘学政','人民卫生出版社','9787117365918',280,205,24,'#a64f3d','#fff2d5',
 '学习系统解剖学有一点好处，随时随地都可以复习。譬如，现在我正用手敲击键盘，手背上有几根肌腱随着手指的屈伸来回移动。倘若是以前，我大概看都懒得看一眼。\n\n不过，书上的肌肉一块是红的，另一块也是红的，起止点标得清清楚楚。合上书，摸了摸自己的前臂，我又有些不知所措了。这一大堆肌肉，究竟哪块是哪块？'],
 ['生理学','第 10 版','人体生理学','罗自强、管又飞','人民卫生出版社','9787117364256',280,205,23,'#b7c9ba','#213e38',
 '有段时间我一直想不明白，既然细胞内的钾离子浓度远高于细胞外，钾离子又能经通道外流，照此下去，岂不是迟早要流得差不多？\n\n后来才发现，自己一门心思想着浓度差，竟把电场力给忘了。弄明白了这个问题，我又在想，动作电位去极化时，钠离子为何不继续内流？\n\n如此反复，一页书能看上好久。好在，我也没什么考试要应付。'],
 ['运动生理学','第 7 版','运动科学','W. 拉里·肯尼、杰克·H. 威尔莫、大卫·L. 科斯蒂尔','北京体育大学出版社','9787564439804',280,210,31,'#35546b','#fff2d7',
 '做哑铃弯举时，我忽然想到一个问题。同一只哑铃，重量又没发生变化，为什么举到一半，便格外费力？\n\n学到肌肉的长度与张力的关系时，我以为自己找到了答案。可转念一想，即便我的肱二头肌在某一长度下能产生最大的张力，此时哑铃对肘关节产生的力矩又是多少呢？我不知道。\n\n原以为学完运动生理学，自己对训练的疑惑会少一些。如今看来，恐怕还得老老实实地去学物理。'],
 ['社会性动物','第 12 版','社会心理学','艾略特·阿伦森、乔舒亚·阿伦森','华东师范大学出版社','9787567599703',238,162,26,'#dfad8d','#452f28',
 '三月十八日，我一大早便躺在床上看别人的训练视频。本想弄明白徒手训练究竟有没有用，看着看着，见人个个身材如此之好，我又开始自卑起来。至于一开始想弄明白的问题，直到上班前也没弄明白。\n\n晚上写日记，写到“自卑”二字时，我忽然想起《社会性动物》一书中有关社会比较的阐述，于是，又把书翻了出来。\n\n和张三比相貌，和李四比身材，和王五比财富，我一个人，竟打算把这么多人一一比下去。如此想来，我未免也太高看自己了。\n\n读完这本书，我觉得自己对这个世界的理解又深入了一些。至于我后来还会不会同别人比较？会，当然会。'],
 ['绝非偶然','','人物传记','埃利奥特·阿伦森','浙江人民出版社','9787213051012',228,154,22,'#654251','#fff1d6',
 '读完《社会性动物》，我又去读了阿伦森的自传。倘若有人问我，读完这本书最大的感触是什么，我的回答恐怕有些莫名其妙。\n\n我开始对爱情万般憧憬。\n\n这本书与爱情究竟有多大关系呢？我想，任谁也不会将它归为爱情故事。可偏偏是我，读着读着，便不由自主地幻想起自己日后的生活来。\n\n后来，幻想似乎破灭了。']
];
const one=(s,p=document)=>p.querySelector(s),calm=matchMedia('(prefers-reduced-motion: reduce)');
const host=one('#books'),total=library.length,wrap=i=>(i%total+total)%total;
// One set of printing plates, scaled with each volume in all three poses.
const subtitles=['Principles of Biochemistry','Nutrition · Concepts & Controversies','Systematic Anatomy','Physiology','Physiology of Sport and Exercise','The Social Animal','Not by Chance Alone'];
const repeat=(n,fn)=>Array.from({length:n},(_,k)=>fn(k)).join('');
function print(i){
 const gold='<circle cx="147" cy="32" r="12" fill="var(--foil)" stroke="none"/>';
 const art=[
 ()=>repeat(16,k=>`<path d="M-5 ${19+k*2} C65 175 118 -63 210 ${76+k*2}"/><path d="M-5 ${110-k*2} C65 -39 118 186 210 ${35-k*2}"/>`),
 ()=>repeat(14,k=>`<ellipse cx="100" cy="63" rx="${52-k*3.4}" ry="${51-k*3.4}"/>`)+repeat(3,k=>`<path transform="rotate(${k*120} 100 63)" fill="currentColor" d="M100 59q-18 -22 0 -33q18 11 0 33"/>`),
 ()=>repeat(17,k=>`<path d="M100 ${k*5+9} C${45-k} ${k*3} 28 ${48+k*3} ${81-k*1.8} ${46+k*4} M100 ${k*5+9} C${155+k} ${k*3} 172 ${48+k*3} ${119+k*1.8} ${46+k*4}"/>`),
 ()=>repeat(19,k=>`<path d="M0 ${47+k*2} Q40 ${20+k*3} 58 ${73+k} T95 ${10+k*3} T121 ${82+k*2} T158 ${35+k*2} T210 ${56+k*2}"/>`),
 ()=>repeat(15,k=>`<path d="M-10 ${130-k*3}L79 ${49-k*2.5} A31 31 0 0 1 123 ${93-k*2.5} L87 128"/>`),
 ()=>repeat(3,k=>repeat(11,j=>`<circle cx="${65+k*35}" cy="${k===1?45:75}" r="${10+3*j}"/>`)),
 ()=>repeat(18,k=>`<circle cx="100" cy="112" r="${8+5.5*k}"/>`)
 ];
 return `<svg viewBox="0 0 200 124" fill="none" stroke="currentColor" stroke-width=".8" aria-hidden="true">${art[i]()}${gold}</svg>`
}
const prints=library.map((_,i)=>print(i));
// At spine size the cover engravings lose detail. Use a simpler mark for each.
const marks=[
 '<path d="M4 5c0 14 16 14 16 0M4 19C4 5 20 5 20 19M7 8h10M7 16h10"/>',
 '<path d="M12 21V11M12 16Q3 16 3 8Q12 8 12 16ZM12 18Q21 18 21 10Q12 10 12 18ZM12 11Q6 6 12 2Q18 6 12 11Z"/>',
 '<path d="M12 3v18M12 6Q2 3 4 12M12 6Q22 3 20 12M12 10Q3 8 5 16M12 10Q21 8 19 16M12 14Q5 13 7 19M12 14Q19 13 17 19"/>',
 '<path d="M1 13h5l3-8 4 14 3-10 2 4h5"/>',
 '<g transform="rotate(40 12 12)"><rect x="5" y="2" width="14" height="20" rx="7"/><rect x="8.5" y="5.5" width="7" height="13" rx="3.5"/></g>',
 '<circle cx="8" cy="14" r="6"/><circle cx="16" cy="14" r="6"/><circle cx="12" cy="8" r="6"/>',
 '<path d="M2 19a10 10 0 0 1 20 0M6 19a6 6 0 0 1 12 0M2 19h20"/><circle cx="15" cy="5" r="2"/>'
];
function byline(author){
 return '<div class="byline">'+author.split('、').map(name=>'<span>'+name+'</span>').join('')+'</div>'
}
function model(i,spineOnly=false){
 const [title,edition,,author,publisher,,h,w,t,color,fg]=library[i];
 const [main,sub]=title.split('——'),num=String(i+1).padStart(2,'0');
 const cover=`<div class="jacket">
 <div class="imprint">Ease Space　/　${num}</div>
 <strong>${main}${sub?'<em>'+sub+'</em>':''}</strong><i>${subtitles[i]}</i>
 ${prints[i]}<footer>${byline(author)}<div class="press">${publisher}</div></footer></div>`;
 const spine=`<div class="binding"><b>${num}</b><span>${title.replace('——',' · ')}</span>${edition?'<em>'+edition.replaceAll(' ','')+'</em>':''}
 <div class="stamp"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round">${marks[i]}</svg></div></div>`;
 if(spineOnly)return `<div aria-hidden="true" class="resting vol${i}" style="--cloth:${color};--fg:${fg}">${spine}</div>`;
 return `<div aria-hidden="true" class="volume vol${i}" style="--h:${h};--w:${w};--t:${t};--cloth:${color};--fg:${fg}">
 <div class="front">${cover}</div>${spine}<div class="paper"></div><div class="paper topEdge"></div><div class="paper bottomEdge"></div>
 <div class="rear">${prints[i]}<small>Ease Space　/　${num}</small></div></div>`
}
host.innerHTML='<div class="bookcase"><div class="shelfScroll"><div class="shelfRow">'+library.map(([title,,,,,,h,w,t],i)=>'<button class="shelfSlot" aria-label="'+title+'" aria-haspopup="dialog" style="--t:'+t+';--h:'+h+'"><div class="lift">'+model(i,true)+'</div></button>').join('')+'</div></div></div>';
const shelf=one('.shelfScroll'),slots=[...one('.shelfRow').children];
// Resolve both constraints during layout, including the first frame after rotation.
one('.shelfRow').style.setProperty('--thickness',library.reduce((sum,b)=>sum+b[8],0));
let press=null;
slots.forEach((button,i)=>{
 button.onpointerdown=e=>{press=[e.clientX,e.clientY]};
 button.onclick=e=>{
  if(e.detail&&press&&Math.hypot(press[0]-e.clientX,press[1]-e.clientY)>9)return;
  show(i)
 }
});
shelf.addEventListener('wheel',e=>{
 if(shelf.scrollWidth>shelf.clientWidth&&(Math.abs(e.deltaX)>Math.abs(e.deltaY)||e.shiftKey))e.stopPropagation()
},{passive:true});
const book=document.createElement('dialog');
book.className='cityBook libraryBook';book.setAttribute('aria-label','阅读手记');
book.innerHTML='<div class="libraryPage"><div class="cityBody"></div><div class="cityCount" aria-live="polite"></div></div><button autofocus class="cityClose" aria-label="返回书架"><svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M5 5L15 15M15 5L5 15" stroke="currentColor" fill="none" stroke-width="1.15"/></svg></button><nav class="cityRail" aria-label="书籍">'+library.map(([t])=>'<a role="button" aria-label="'+t+'"><span>'+t.split('——')[0]+'</span></a>').join('')+'</nav>';
document.body.append(book);
const body=one('.cityBody',book),rail=one('nav',book),counter=one('.cityCount',book);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
let current=0,position=0,target=0,frame=0,closing=false,exiting=false,flight=null;
const sheets=new Map(),offsets=new Map();
function page(i){
 if(sheets.has(i))return sheets.get(i);
 const [title,edition,,author,publisher,,h,w,,,,note]=library[i],el=document.createElement('div');
 el.className='folio';
 el.innerHTML=`<div class="plate" style="--ratio:${w/h}">${model(i)}</div>
 <div class="review"><div class="mast"><h2>${title}</h2>${byline(author)}
 <div class="publication">${publisher}${edition?'<span>'+edition+'</span>':''}</div></div>
 ${note.split('\n\n').map(t=>'<p>'+t+'</p>').join('')}</div>`;
 const plate=one('.plate',el);
 plate.onpointerdown=plate.onpointermove=e=>{
  if(!e.isPrimary||calm.matches||flight||closing)return;
  const r=plate.getBoundingClientRect();
  plate.style.setProperty('--pitch',(.5-clamp((e.clientY-r.top)/r.height,0,1))*8+'deg');
  plate.style.setProperty('--yaw',(clamp((e.clientX-r.left)/r.width,0,1)-.5)*10+'deg')
 };
 plate.onpointerup=plate.onpointercancel=plate.onpointerleave=()=>{plate.style.removeProperty('--pitch');plate.style.removeProperty('--yaw')};
 body.append(el);el.scrollTop=offsets.get(i)||0;sheets.set(i,el);return el
}
const paintPages=readerPainter(rail,sheets,page,(i,el)=>offsets.set(i,el.scrollTop));
function paint(){paintPages(position,current)}
function slide(d){
 if(closing||exiting||flight)return;
 if(d&&history.state?.shelfView!=null)history.replaceState({...history.state,shelfView:wrap(target+d)},'',location.href);
 const start=position,time=performance.now(),duration=frame?255:420;
 cancelAnimationFrame(frame);frame=0;target+=d;current=wrap(target);
 [...rail.children].forEach((b,i)=>{
  if(i===current)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')
 });
 counter.textContent=String(current+1).padStart(2,'0')+' / '+String(total).padStart(2,'0');
 if(calm.matches||start===target){position=target;paint();return}
 function tick(now){
  const t=clamp((now-time)/duration,0,1);
  position=t===1?target:start+(target-start)*(1-(1-t)**3);paint();
  frame=t<1?requestAnimationFrame(tick):0
 }
 frame=requestAnimationFrame(tick)
}
// The rail stays outside the fading surface. Position its dots before first paint.
function routeArrows(inside){
 readerArrows(book,inside,['上一本书','下一本书'],d=>{if(!closing)slide(d)})
}
// Both poses use the same physical model. Measure in viewport coordinates
// so the flight isn't clipped by the reader or the horizontal shelf.
function fly(out,origin){
 const i=current,slot=slots[i],folio=page(i),plate=one('.plate',folio),modelNode=one('.volume',plate);
 const a=origin||slot.getBoundingClientRect(),b=plate.getBoundingClientRect();
 // When the reader has scrolled past the cover, return the spine in place.
 const clipped=out&&b.top<folio.getBoundingClientRect().top-1;
 const [,,,,,,h]=library[i],t=calm.matches?0:out?420:550;
 const startX=a.x+a.width/2,startY=a.y+a.height/2,endX=b.x+b.width/2,endY=b.y+b.height/2;
 const pose=(x,y,size,rotation)=>'translate3d('+x+'px,'+y+'px,0) scale('+size/b.height+') rotateY('+rotation+'deg)';
 if(!clipped)slot.classList.add('missing');
 modelNode.style.setProperty('--u',b.height/h+'px');
 if(!clipped){book.append(modelNode);modelNode.classList.add('flying')}
 const opts={duration:t,direction:out?'reverse':'normal',fill:'both',easing:'cubic-bezier(.32,0,.2,1)'};
 const animations=[
  one('.cityClose',book).animate([{opacity:0},{offset:.66,opacity:0},{opacity:1}],{...opts,easing:'linear'}),
  clipped?one('.lift',slot).animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateY(-15px)'}],opts):modelNode.animate([{transform:pose(startX,startY,a.height,90)},{offset:.17,transform:pose(startX,startY-12,a.height*1.03,86)},{transform:pose(endX,endY,b.height,0)}],opts),
  one('.libraryPage',book).animate([{opacity:0},{offset:.12,opacity:0},{offset:.84,opacity:1},{opacity:1}],opts),
  one('.review',folio).animate([{opacity:0,translate:'0 12px'},{offset:.36,opacity:0},{opacity:1,translate:'0 0'}],opts)
 ];
 flight=animations[1];
 let deadline;
 const finish=()=>{
  if(flight!==animations[1])return;
  clearTimeout(deadline);
  flight=null;slot.classList.remove('missing');modelNode.style.removeProperty('--u');modelNode.classList.remove('flying');plate.append(modelNode);
  animations.forEach(a=>a.cancel());
  if(out){
   routeArrows(false);book.close();rail.classList.remove('leaving');body.replaceChildren();sheets.clear();offsets.clear();closing=false;
   slots[i].focus({preventScroll:true})
  }
 };
 flight.onfinish=finish;
 if(!t||document.hidden)finish();else deadline=setTimeout(finish,t+120)
}
function show(i,push=true){
 if(book.open||!slots[i])return;
 exiting=false;
 if(push)history.pushState({...history.state,shelfView:i},'',location.href);
 const origin=one('.lift',slots[i]).getBoundingClientRect();
 position=target=i;slide(0);book.showModal();routeArrows(true);fly(false,origin)
}
function hide(){
 if(!book.open||closing)return;
 if(flight)flight.onfinish();
 gestures.cancel();cancelAnimationFrame(frame);frame=0;
 position=target;paint();closing=true;rail.classList.add('leaving');
 const slot=slots[current],r=slot.getBoundingClientRect(),s=shelf.getBoundingClientRect();
 if(r.left<s.left||r.right>s.right)shelf.scrollLeft+=r.left+r.width/2-s.left-s.width/2;
 fly(true)
}
function exit(){
 if(!book.open||exiting||closing||history.state?.shelfView==null)return;
 exiting=true;history.back()
}
one('.cityClose',book).onclick=exit;
book.oncancel=e=>{e.preventDefault();exit()};
function restore(){
 exiting=false;
 if(history.state?.shelfView!=null&&location.hash==='#thoughts/books'){
  if(closing&&flight)flight.onfinish();
  show(history.state.shelfView,false)
 }else hide()
}
window.addEventListener('popstate',restore);
slots.forEach((slot,i)=>slot.onkeydown=e=>{
 if(!['ArrowRight','ArrowLeft'].includes(e.key))return;
 e.preventDefault();e.stopPropagation();slots[wrap(i+(e.key==='ArrowRight'?1:-1))].focus()
});
[...rail.children].forEach((b,i)=>b.onclick=()=>slide(wrap(i-current+Math.floor(total/2))-Math.floor(total/2)));
const blocked=()=>closing||exiting||flight;
const gestures=bindReaderGestures(book,body,slide,blocked,d=>canScroll(sheets.get(current),d),
 ()=>{cancelAnimationFrame(frame);frame=0;return position},
 value=>{position=clamp(value,target-1,target+1);paint()});
bindReaderInput(book,()=>sheets.get(current),slide,()=>frame||gestures.moving||blocked());
// The measured endpoints are no longer valid after rotation.
window.addEventListener('resize',()=>{if(flight)flight.onfinish()});
requestAnimationFrame(restore);
})();
