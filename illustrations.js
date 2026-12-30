// Procedural scenes. All dimensions are in a 600-unit square.
(()=>{
const {sin,cos,PI,abs}=Math,tau=2*PI;
const labels=['随风轻摆的向日葵','生长的枝叶','翻动的书页','山谷与落日','缓慢旋转的 DNA 双螺旋','带有周杰伦《Jay》封面的黑胶唱片与金色唱臂'];
const canvases=sections.map((s,i)=>{
 const c=document.createElement('canvas');c.setAttribute('role','img');c.setAttribute('aria-label',labels[i]);
 s.querySelector('figure').append(c);return c
});
let g,t,tx=0,ty=0;
function reset(){inside=false;tx=ty=0}
document.addEventListener('pointerleave',reset);
window.addEventListener('pointerout',e=>{if(!e.relatedTarget)reset()});
window.addEventListener('blur',reset);
let ax=0,ay=0,inside=false,owner=-1;
const hull=new Path2D('M-29 0L30 0L20 7H-18Z');
function interact(e){

 if(reduced.matches||sub>=0||frame||e.target!==canvases[index]){inside=false;tx=ty=0;return}
 const c=canvases[index];
 const box=c.getBoundingClientRect();
 const u=(e.clientX-box.left)/box.width-.5,v=(e.clientY-box.top)/box.height-.5;
 inside=u*u+v*v<.185;
 tx=inside?u:0;ty=inside?v:0;
}
document.addEventListener('pointercancel',reset);
document.addEventListener('pointermove',interact,{passive:true});
document.addEventListener('pointerdown',interact,{passive:true});
document.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')reset()});
const paths=new Map();

function grad(a,b,c,d,...colors){
 const f=g.createLinearGradient(a,b,c,d);
 colors.forEach((color,i)=>f.addColorStop(i/(colors.length-1),color));return f
}
function path(p,fill,line,w=1){
 let q=p;
 if(typeof p==='string'){
  q=paths.get(p);
  if(!q){q=new Path2D(p);if(paths.size<96)paths.set(p,q)}
 }
 if(fill){g.fillStyle=fill;g.fill(q)}
 if(line){g.lineWidth=w;g.strokeStyle=line;g.stroke(q)}
}
function oval(a,b,rx,ry,fill,line,w,angle=0){
 g.beginPath();g.ellipse(a,b,rx,ry,angle,0,tau);
 if(fill){g.fillStyle=fill;g.fill()}
 if(line){g.lineWidth=w;g.strokeStyle=line;g.stroke()}
}
function leaf(a,b,angle,len,width,light){
 g.save();g.translate(a,b);g.rotate(angle);g.scale(len/180,width/60);
 path('M0 0Q68 -90 180 -16Q78 -19 0 0',grad(0,0,170,-30,'#164639',light?'#9eaf5c':'#628753','#c2c473'));
 path('M0 0Q68 74 180 -16Q78 -19 0 0',grad(0,10,160,-20,'#0d3930','#32664a',light?'#9ca744':'#699259'));
 for(let j=1;j<=12;j++){
  let u=j/15,m=150*u+30*u*u,n=-36*u+20*u*u;
  path('M'+m+' '+n+' q18 -2 35 '+(-27*sin(u*PI)),null,'#e3eea642',.85)
 }
 path('M0 0Q78 -19 180 -16',null,'#eae7a988',1.4);g.restore()
}
// Prepaint the two ray textures and seed head once, retaining per-petal motion.
let flowerArt;
function paintTile(w,h,x,y,paint){
 const tile=document.createElement('canvas'),parent=g;
 tile.width=2*w;tile.height=2*h;
 g=tile.getContext('2d');g.setTransform(2,0,0,2,2*x,2*y);paint();g=parent;
 return tile
}
function makeFlower(){
 const rays=[['#8b5423','#bf802e','#dcaa4d','#edcb73'],['#ac6525','#d79c39','#ecc65b','#f9e7a0']].map(colors=>
  paintTile(148,64,9,32,()=>{
   path('M-6 1 Q37 -22 75 -23 C103 -23 119 -5 134 -6 C122 3 112 20 83 23 Q49 27 -6 1Z',grad(0,0,132,0,...colors),'#b7792644',.7);
   path('M0 0 Q74 12 134 -6 C104 19 58 26 0 0Z',grad(0,0,129,0,'#7e41183d','#f7c65314','#fff5bf99'));
   path('M9 0 Q70 -6 121 -5 M20 -5 Q65 -19 103 -12 M28 7 Q70 18 102 8',null,'#fff1be68',.96)
  }));
 const disk=paintTile(206,206,103,103,()=>{
  const base=g.createRadialGradient(-4,-6,4,0,0,94);
  ['#34251e','#45301f','#664323','#885b27','#52331e','#402a1c','#70451d'].forEach((c,i)=>base.addColorStop(i/6,c));
  oval(0,0,93,93,base);
  for(let i=0;i<1480;i++){
   const f=Math.sqrt(i/1480),a=i*2.39996323,r=92*f+.48*sin(i*17);
   const x=r*cos(a),y=r*sin(a),size=1.1+f*.88,edge=f>.65+.03*cos(13*a);
   oval(x,y,size,size*1.17,edge?'#362418cc':'#261b15a8',null,0,a);
   g.globalAlpha=(.31+.55*Math.min(1,f*2))*(.75+.25*sin(i*45));
   oval(x-.42,y-.56,size*.78,size*.88,edge?'#79502a':'#ac7337',null,0,a);
   oval(x,y,size*.54,size*.54,'#35251b');
   if(edge&&sin(i*13)>.15)oval(x-.5,y-1.4,.9,1.1,'#e5b35b',null,0,a);
   g.globalAlpha=1
  }
 });
 return {rays,disk}
}
function sunflower(){
 if(!flowerArt)flowerArt=makeFlower();
 g.save();g.translate(-14+ax*18,-59+ay*12);g.rotate(.045*sin(t*.72)+ax*.19);
 g.scale(1,.924+.026*sin(t*.61)+ay*.14);
 // Underlapping golden rays cover the spaces between moving petals.
 for(let layer=0;layer<3;layer++){
  const n=[32,27,24][layer];
  for(let j=0;j<n;j++){
   const a=tau*j/n+layer*.111+.018*sin(4*j);
   g.save();g.rotate(a);g.translate(68,0);
   g.scale([.74,1,.86][layer]+.052*sin(7*a+layer)+.022*sin(t*1.2+a*5),layer===0?1.37:1.04+.1*cos(a*6+t*.68));
   g.rotate(.042*sin(j*4+t*.7));
   g.drawImage(flowerArt.rays[layer===2?1:0],-9,-32,148,64);
   g.restore()
  }
 }
 g.drawImage(flowerArt.disk,-103,-103,206,206);g.restore()
}
function garden(home){
 const sway=sin(t*.65)*.035+ax*.12;
 g.save();g.translate(0,240);g.rotate(sway);g.translate(0,-240);
 if(home){
  path('M40 248 Q-54 139 -14 -54',null,grad(0,240,0,0,'#476b36','#143e30'),10);
  leaf(1,188,-.4+sway,202,92,true);leaf(-12,151,3.69-sway,211,95,false);sunflower()
 }else{
  const stem=grad(0,236,0,-200,'#204831','#688141');
  path('M-22 230 Q-28 183 -20 132 Q-14 77 -5 38 Q4 -12 16 -55 Q30 -105 25 -151 L24 -168',null,stem,7);
  // A young shoot unfurls once on arrival, then sways with the branch.
  const growth=reduced.matches?1:1-Math.exp(-1.28*t);
  g.save();g.translate(24,-166);g.rotate(.035*sin(t*1.2));g.scale(.25+.75*growth,.32+.68*growth);
  path('M0 0 Q-2 -19 5 -38',null,'#638349',3.2);
  leaf(1,-12,4.43-.42*growth,39,16,true);
  leaf(3,-25,-1.25+.42*growth,43,18,true);
  g.restore();
  const pairs=[[-20,132,188,199,88],[-5,38,189,196,87],[16,-55,160,148,71],[25,-151,106,98,52]];
  pairs.forEach(([x,y,l,r,w],j)=>{
   for(const d of [-1,1]){
    const angle=(d<0?3.83:-.48)+.055*sin(t+j+d)+ay*.17;
    const bx=x+15*cos(angle),by=y+15*sin(angle);
    g.beginPath();g.moveTo(x,y);g.lineTo(bx+8*cos(angle),by+8*sin(angle));
    g.strokeStyle=stem;g.lineWidth=4.6;g.stroke();
    leaf(bx,by,angle,d<0?l:r,w,(j+d+1)%3)
   }
  })
 }
 g.restore()
}
// The same opaque sheet geometry is used for both stacks and the moving leaf.
function page(angle){
 const lift=sin(angle);
 function point(u,v){
  const side=cos(angle);
  const top=-64-158*u+101*u*u;
  return [(184*u+29*u*u)*side,top+v*(205+28*u-18*u*u)-117*u*lift-23*sin(PI*u)*lift]
 }
 const sheet=new Path2D();
 for(let j=0;j<=32;j++)sheet.lineTo(...point(j/32,0));
 for(let j=32;j>=0;j--)sheet.lineTo(...point(j/32,1));
 sheet.closePath();
 path(sheet,grad(0,-64,...point(1,0),'#ba8757','#f3d59c','#fff9df','#fff1ca'),'#cc995d',.9);
 // A page viewed edge-on has no printable area.
 if(abs(cos(angle))<.035)return;
 g.save();g.clip(sheet);
 const ink=new Path2D();
 for(let j=0;j<11;j++){
  const v=(34+j*15)/215;
  ink.moveTo(...point(.15,v));
  for(let k=1;k<=18;k++)ink.lineTo(...point(.15+(j%4===2?.48:.7)*k/18,v))
 }
 path(ink,null,'#955e3977',2.1);g.restore()
}
let stack;
function book(){
 g.save();g.rotate(-.16+ax*.24);g.scale(.94,.84+ay*.14);
 if(!stack){
  stack=document.createElement('canvas');stack.width=960;stack.height=760;
  const parent=g;g=stack.getContext('2d');g.setTransform(2,0,0,2,480,340);
  for(const d of [-1,1]){
   g.save();g.scale(d,1);
   path('M0 -72L224 -118L224 130Q67 115 0 170Z','#794530','#5e3125',5);
   for(const j of [25,15,7]){
    g.save();g.translate(0,j);
    path('M0 -64Q92 -143 213 -121L213 94Q77 76 0 141Z','#f7e2b8','#bf955d99',1.4);g.restore()
   }
   g.restore()
  }
  path('M-31 129L-27 199L-11 182L4 191L0 140Z','#b23e24');
  g.lineCap='round';page(0);page(PI);
  g=parent
 }
 g.imageSmoothingQuality="high";g.drawImage(stack,-240,-170,480,380);
 const phase=Math.max(0,Math.min(1,((t%5.8)/5.8-.13)/.74));
 page(PI*(.5-.5*cos(phase*PI)));
 g.restore()
}
function mountain(){
 g.save();g.beginPath();g.arc(0,0,228,0,tau);g.clip();
 g.fillStyle=grad(0,-230,0,90,'#83b8b4','#ffe5bf','#fff2d2');g.fillRect(-240,-240,480,480);
 const sx=55-ax*29,sy=-96-ay*18+4*sin(t*.19);
 const halo=g.createRadialGradient(sx,sy,46,sx,sy,119);
 halo.addColorStop(0,'#ffdf9299');halo.addColorStop(1,'#ffe4ae00');
 oval(sx,sy,119,119,halo);
 oval(sx,sy,56,56,grad(0,sy-56,0,sy+56,'#fff6c9','#ffca71'));
 // Two speeds of wind; wrap each cloud beyond the circular mask.
 for(let j=0;j<6;j++){
  const u=(t*(j%2?19:13)+j*119+190)%720-360-ax*38;
  g.save();g.translate(u,-170+(j*47)%121-ay*10+3*sin(t*.5+j));g.scale(.68+.21*(j%3),.75);
  path('M-82 4 Q-74 -3 -47 -3 C-41 -15 -30 -14 -23 -12 C-8 -37 24 -31 31 -12 Q51 -15 57 -5 Q78 -4 87 4 Q0 12 -82 4Z',
    grad(0,-28,0,9,'#fffdf4ec','#fff6dbb0','#fff7e634'));
  oval(-18,12,58,1.8,'#fff9e76b');g.restore()
 }
 path('M-240 -62 Q-178 -47 -124 -89 Q-97 -108 -68 -81 C-25 -57 12 19 94 8 Q144 2 242 -70V80H-240Z',grad(0,-98,0,74,'#6b9690','#adc7b4','#e0e2bd'));
 path('M-240 -22 Q-169 -33 -112 10 Q-57 54 4 68 C83 37 119 -23 173 -36 Q209 -49 240 -74V84H-240Z',grad(0,-60,0,76,'#204f51','#42776e','#83aa92'));
 g.fillStyle=grad(0,74,0,228,'#b7d9c3','#69b3ae','#368e94','#216675');g.fillRect(-240,74,480,165);
 // Perspective bands advect towards the viewer, with smaller highlights moving across them.
 for(let j=0;j<17;j++){
  const d=((j+t*.33)%17)/17,y=74+157*d*d;
  g.beginPath();
  for(let k=-240;k<=240;k+=6){
   const h=y+(.32+1.45*d)*(sin(k*.043+t*.78+j)+.47*sin(k*.092-t*.6));
   g.lineTo(k,h)
  }
  g.globalAlpha=Math.min(1,(1-d)*10);g.lineWidth=1+4*d;g.strokeStyle=j%2?'#d9ffed1c':'#175e7215';g.stroke()
 }
 for(let j=0;j<70;j++){
  const a=j*2.4,d=(j*.618)%1;
  const x=211*sin(j*1.713)+7*sin(.78*t+a), y=78+146*d+1.35*cos(.85*t+a);
  g.globalAlpha=.16+.11*cos(1.1*t+a);
  oval(x,y,3+9*d+2*cos(a+t),.65+.65*d,'#edffef')
 }
 g.globalAlpha=1;
 // A broken path of reflected sunlight, confined to the lake.
 g.save();g.beginPath();g.rect(-230,74,460,160);g.clip();
 g.translate(sx,74);g.scale(1,2);
 const light=g.createRadialGradient(0,0,0,0,0,80);
 light.addColorStop(0,'#fff2bf88');light.addColorStop(.48,'#ffda8240');light.addColorStop(1,'#ffd48400');
 g.fillStyle=light;g.fillRect(-80,0,160,80);
 g.fillStyle='#fff9cc';
 for(let j=0;j<65;j++){
  const q=(j/65)**1.45,a=j*2.4;
  g.globalAlpha=(.31+.19*sin(t*1.24+a))*(1-q);
  const dx=(13+39*q)*cos(a*3.3)+5*sin(t*1.3+a);
  g.beginPath();g.ellipse(dx,2+q*71+.8*sin(t+a),6+5*cos(a+t),.55+q*.33,0,0,tau);g.fill()
 }
 g.restore();
 // Sample the boat's past course so the wake follows its turn and disperses.
 const phase=t*tau/32, bx=130*sin(phase), by=130+15*cos(phase)+1.55*sin(t*2.4);
 g.save();
 for(let j=0;j<16;j++){
  const age=(j+t*3.4)%16/16,p=phase-age*.924;
  const x=130*sin(p),y=137+15*cos(p),spread=2+age*20;
  g.globalAlpha=.66*(1-age)**1.35*(.34+.66*abs(cos(p)));
  g.lineWidth=1.9-age;g.strokeStyle='#fff9dc';
  for(const side of [-1,1]){
   g.beginPath();
   g.moveTo(x-12,y+side*(spread+2));
   g.quadraticCurveTo(x,y+side*(spread-1),x+12,y+side*(spread+2));g.stroke()
  }
 }
 g.restore();
 oval(bx,by+7,32,2.6,'#19495a66');
 oval(bx,by+7,36,2.9,null,'#ffffe5b0',1.2);
 g.translate(bx,by);
 g.rotate(.043*sin(t*2.4));
 path(hull,'#714a30');
 const gust=2*sin(t*1.7);
 g.beginPath();g.moveTo(-2,-49);g.lineTo(-2,-4);g.lineTo(-24,-4);
 g.quadraticCurveTo(-14-gust,-29,-2,-49);g.fillStyle='#fff7d8';g.fill();
 path('M2 -41Q17 -24 22 -4H2Z','#d98b54');
 path('M0 -51V0',null,'#654f37',1.6);
 g.restore()
}
function helix(){
 // Continuous satin bands with smooth shading through each half-turn.
 const phase=-t*.26+ax*1.1,turn=tau*2.06;
 const Y=u=>-209+418*u/turn;
 const X=a=>74*cos(a);
 g.save();g.rotate(.45+ax*.11);
 function strand(side,front){
  const base=phase+side*PI;
  const palette=side?['#98543e','#c97958','#f5bb82']:['#485665','#78839a','#b6b3c5'];
  for(let k=Math.floor(base/PI);k*PI<base+turn;k++){
   if((k%2===0)!==front)continue;
   const lo=Math.max(0,k*PI-base),hi=Math.min(turn,(k+1)*PI-base);
   const band=new Path2D();
   const paint=grad(0,Y(k*PI-base),0,Y((k+1)*PI-base),palette[1],front?palette[2]:palette[0],palette[1]);
   for(let j=0;j<=54;j++){
    const u=lo+(hi-lo)*j/54;
    band.lineTo(X(base+u),Y(u))
   }
   path(band,null,front?palette[1]:palette[0],16);
   path(band,null,paint,15);
   g.save();g.translate(-2,-2);path(band,null,front?'#fff3e34a':'#fff0dd20',3);g.restore()
  }
 }
 strand(0,false);strand(1,false);
 for(let j=0;j<=22;j++){
  const u=turn*j/22,w=abs(X(phase+u)),v=Y(u);
  if(w<5)continue;
  const p=new Path2D();p.moveTo(-w,v);p.lineTo(w,v);
  path(p,null,grad(-w,v,w,v,'#b58062','#e5b471','#f2d29b','#998596'),7);
  g.save();g.translate(0,-1.5);path(p,null,'#fff7d482',1.6);g.restore()
 }
 strand(0,true);strand(1,true);g.restore()
}
let recordArt;
const jayCover=new Image();
jayCover.onload=()=>{
 recordArt=null;
 if(index===5)draw(index)
};
function vinyl(){
 if(!jayCover.hasAttribute('src'))jayCover.src='jay.webp';
 if(!recordArt)recordArt=paintTile(420,420,210,210,()=>{
  oval(0,0,204,204,'#23232b','#171821',3);
  for(let r=76;r<201;r+=3){
   oval(0,0,r,r,null,r%27===4?'#100f19':'#a9a2ad49',r%27===4?2.5:.85);
  }
  for(let j=0;j<22;j++){
   g.beginPath();g.arc(0,0,81+5.4*j,j*2.39,j*2.39+.36+j%4*.12);
   g.lineWidth=.85;g.strokeStyle='#e9d9cb3b';g.stroke()
  }
  oval(0,0,73,73,'#141622','#af987d',1);
  g.save();g.beginPath();g.arc(0,0,67,0,tau);g.clip();
  if(jayCover.naturalWidth){
   g.imageSmoothingQuality='high';
   g.drawImage(jayCover,-68,-79,136,136*jayCover.naturalHeight/jayCover.naturalWidth);
  }
  g.restore();
  oval(0,0,67,67,null,'#f1ce91',1.8);
 });
 g.save();g.translate(-27,11);
 oval(1,7,206,206,'#66475629');
 oval(0,3,206,206,'#443e45');
 g.save();g.rotate(t*.46+ax*.55);g.drawImage(recordArt,-210,-210,420,420);g.restore();
 // Directional light stays on the record while the printed label turns.
 g.save();g.rotate(.21*sin(t*.52)+ax*.6+ay*.3);
 for(let j=0;j<2;j++){
  g.rotate(PI);
  for(let k=-12;k<=12;k++){
   const a=-.95+k*.036;
   g.beginPath();g.arc(0,0,201,a,a+.037);g.arc(0,0,74,a+.037,a,true);g.closePath();
   g.fillStyle='rgba(247,222,193,'+(.24*(1-abs(k)/13)**2)+')';g.fill()
  }
 }
 g.restore();
 const brass=grad(-7,-7,7,7,'#815837','#f9dfa1','#c5874d','#6b4634');
 oval(0,0,9,9,'#25212b');oval(0,0,6,6,brass);
 g.translate(200,-151);g.rotate(.034*sin(t*.48)+ax*.19+ay*.09);
 oval(2,4,31,31,'#4b354531');oval(0,0,30,30,'#333239','#634942',2);
 oval(0,0,24,24,grad(-20,-18,20,20,'#ffeecc','#b07a52','#e6c28a'),'#231f2a',2);
 const arm='M0 -29V119Q0 148 -22 165L-75 208';
 g.save();g.translate(5,6);path(arm,null,'#16121e66',15);g.restore();
 path(arm,null,'#473631',14);path(arm,null,'#ce9765',10);
 g.save();g.translate(-2,-1);path(arm,null,'#ffe7b0',3);g.restore();
 oval(0,0,13,13,'#333138','#f6d6a5',2);oval(0,0,6,6,brass);
 g.translate(-75,208);g.rotate(.89);
 path('M-12 -18H12L15 17L9 26H-9L-15 17Z','#3d373d','#efbf83',2);
 path('M-12 11H12L9 24H-9Z','#c56345');
 oval(0,-6,3,3,'#f8d991');
 g.restore()
}
const scenes=[()=>garden(true),()=>garden(false),book,mountain,helix,vinyl];
function draw(i){
 const c=canvases[i],size=sizes[i];
 if(!size)return;
 if(c.width!==size)c.width=c.height=size;
 g=c.getContext('2d');g.setTransform(size/600,0,0,size/600,size/2,size/2);
 g.clearRect(-300,-300,600,600);g.lineCap='round';
 const color=['#708a3f','#476834','#a97139','#287578','#bb5026','#77529f'][i];
 g.save();if(i!==3)g.translate(ax*32,ay*22+sin(t*.8)*5);
 oval(0,0,256,256,null,color+'45',.9);
 oval(0,0,266,223,null,color+'38',1,orbit*.09);
 const angle=orbit*.23;
 oval(256*cos(angle),256*sin(angle),4,4,color);
 scenes[i]();g.restore()
}
const sizes=[];
const clocks=scenes.map(()=>0);
let orbit=0,speed=1;
let previous=-100,deadline=0,raf,interval=1000/60,slowFrames=0;
function render(now){
 if(reduced.matches||document.hidden||readerOwner)return;
 // Keep the last painted canvas while the rail or a finger is moving.
 if(frame||swipe?.axis){
  reset();previous=now;deadline=now;
  raf=requestAnimationFrame(render);return
 }
 if(now>=deadline-1){
  if(now-previous>26)slowFrames++;else slowFrames=Math.max(0,slowFrames-1);
  if(slowFrames>=8)interval=1000/30;
  deadline=now-deadline>interval?now+interval:deadline+interval;
  const dt=Math.min(.05,(now-previous)/1000);previous=now;
  const ease=1-Math.pow(.86,dt*30);
  ax+=(tx-ax)*ease;ay+=(ty-ay)*ease;
  const quiet=sub>=0;
  speed+=((quiet ? .32:1)-speed)*(1-Math.exp(-dt*7));
  if(quiet&&speed<.38)interval=1000/24;
  orbit+=dt*speed;
  clocks[index]+=dt*speed;t=clocks[index];draw(index)
 }
 raf=requestAnimationFrame(render)
}
function init(){
 canvases.forEach((c,i)=>{sizes[i]=Math.min(940,Math.round(c.clientWidth*Math.min(devicePixelRatio,1.65)))});
 t=clocks[index];draw(index)
}
function restart(){
 cancelAnimationFrame(raf);
 if(document.hidden||reduced.matches||readerOwner)return;
 interval=1000/60;slowFrames=0;previous=performance.now();deadline=previous;raf=requestAnimationFrame(render)
}
function syncScene(){
 if(owner!==index){
  owner=index;
  if(index===1)clocks[1]=0;
  ax=ay=0;
 }
 reset();
 t=clocks[index];draw(index)
 restart();
}
init();owner=index;restart();
main.addEventListener('peek',({detail:i})=>{
 const old=t,oldX=ax,oldY=ay;
 ax=ay=0;t=i===1?0:clocks[i];draw(i);
 t=old;ax=oldX;ay=oldY;
});
main.addEventListener('routechange',syncScene);
main.addEventListener('readerchange',restart);
document.addEventListener('visibilitychange',restart);
window.addEventListener('resize',init);
reduced.addEventListener('change',()=>{reset();init();restart()})
})();
