// World services: images, sprites, tiles, collision, camera, particles, background.
const G={mode:'title',t:0,time:0,ents:[],shots:[],foes:[],parts:[],puddles:[],movers:[],items:[],seen:new Set(),cam:{x:0,y:0},view:480,shake:0,flash:0,zoneMix:{road:1,sewer:0,lab:0,deep:0},save:null,boss:null,reck:null,cut:null};
const IMG={},cv=document.getElementById('cv'),cx=cv.getContext('2d');
const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>v<a?a:v>b?b:v,sgn=v=>v<0?-1:1;
// One picture. A dropped or stalled download is tried again, and every try but the first asks for a fresh copy
const loadImage=(n,tries=4)=>new Promise((ok,no)=>{let k=0,done=0;const go=()=>{const i=new Image(),my=++k;let over=0;const bad=()=>{if(over||done)return;over=1;clearTimeout(w);if(my<tries)setTimeout(go,300*my);else no(new Error('missing '+n))},w=setTimeout(bad,7000+my*4000);i.onload=()=>{if(done)return;done=over=1;clearTimeout(w);IMG[n]=i;ok()};i.onerror=bad;i.src='assets/'+n+'.webp'+(my>1?'?r='+Date.now():'')};go()});
// The game waits for all of these. ask() is called when some could not be had, and resolves when he taps to try again
const loadImages=async(list,step,ask)=>{for(;;){const r=await Promise.all(list.filter(n=>!IMG[n]).map(n=>loadImage(n).then(()=>{step();return 1},()=>0)));if(r.every(Boolean))return;await ask()}};

// ---- sprites
const ATLAS2=new Set(['countess','vesper','stride','shamble','stomp']),ATLAS3=new Set(['snowman','frost','herd','calico']),ATLAS4=new Set(['trio','royal','sansa','freddy','strays','snow2','cats4','walks','mix','cats1','cats3','izzy','maple','gaps','scat','scene']),ATLAS5=new Set(['wolf','gladius','cats5','ring']),ATLAS6=new Set(['foot','cityfoe','people','cats6','town']),ATLAS7=new Set(['creature','overflow','lagfoe','cats7','lag']),ATLAS8=new Set(['mummie','tombfoe','folk','deuce','cats8','tem']),ATLAS12=new Set(['filled','whole','duo','over','rest']),ATLAS9=new Set(['constip','butler','bros','cats9','man']),atlasOf=s=>IMG[ATLAS12.has(s)?'atlas12':s==='drac2'?'atlas11':s==='scat2'?'atlas10':ATLAS9.has(s)?'atlas9':ATLAS8.has(s)?'atlas8':ATLAS7.has(s)?'atlas7':ATLAS6.has(s)?'atlas6':ATLAS5.has(s)?'atlas5':ATLAS4.has(s)?'atlas4':ATLAS3.has(s)?'atlas3':ATLAS2.has(s)?'atlas2':'atlas'];
const tmp=document.createElement('canvas');tmp.width=tmp.height=420;const tx=tmp.getContext('2d');
function spr(g,sheet,i,x,y,o={}){ // x,y = feet; o: flip, a(lpha), s(cale), rot, flash, soil(0..1), mid (y is the centre), add
  const f=FRAMES[sheet][i],[sx,sy,sw,sh,ax]=f,k=(o.s||1)/ATLAS_SCALE;let im=atlasOf(sheet),ox=sx,oy=sy;if(!im)return; // a later chapter's pictures may still be on their way
  if(o.flash||o.soil>.02){tx.globalCompositeOperation='source-over';tx.clearRect(0,0,sw+2,sh+2);tx.drawImage(im,sx,sy,sw,sh,0,0,sw,sh);tx.globalCompositeOperation='source-atop';
    if(o.soil>.02){const n=Math.ceil(o.soil*(sheet==='snowman'||sheet==='snow2'?44:16)),q=sheet==='snowman'||sheet==='snow2'?.5:1;for(let j=0;j<n;j++){const a=(j*73+i*0)%97/97,b=(j*41+13)%89/89,r=(4+(j*29)%9)*(sh/110+.35)*q;tx.fillStyle=j%3?'rgba(74,44,16,.92)':'rgba(92,57,21,.92)';tx.beginPath();tx.ellipse(sw*(.18+a*.64),sh*(.08+b*.8),r,r*.72,j,0,7);tx.fill()}}
    if(o.flash){tx.fillStyle=o.flash;tx.fillRect(0,0,sw,sh)}im=tmp;ox=oy=0}
  g.save();g.translate(x,y);if(o.a!=null)g.globalAlpha=o.a;if(o.add)g.globalCompositeOperation='lighter';if(o.rot)g.rotate(o.rot);if(o.flip)g.scale(-1,1);if(o.sy||o.sx)g.scale(o.sx||1,o.sy||1);
  g.drawImage(im,ox,oy,sw,sh,-ax*k,o.mid?-sh*k/2:-sh*k,sw*k,sh*k);g.restore();
}
const frameSize=(s,i)=>({w:FRAMES[s][i][2]/ATLAS_SCALE,h:FRAMES[s][i][3]/ATLAS_SCALE});

// ---- tiles. Colours per area: wash over the stone, lit edge, moss, ledge edge. The descent brings its own as LEVEL.look.
const PAL={road:['rgba(30,34,86,.28)','#8fa4cf','#2f4a2c','#a9bde6'],sewer:['rgba(24,60,22,.34)','#7d9a5c','#31401f','#9cbb74'],lab:['rgba(74,14,40,.36)','#b08a62','#3a2024','#d0a56e']},pal=z=>z==='lab'&&LEVEL.look&&LEVEL.look.pal2||PAL[z]||LEVEL.look.pal; // pal2 and look.low: a level with a second place in it (Chapter VIII)
const tile=(i,j)=>i<0||i>=LW?1:j<0?0:j>=LH?1:map[j*LW+i], hard=t=>t===1||t===3||t===6;
const chunks=new Map(),CH=12;
function chunk(ci,cj){const key=ci+','+cj;let c=chunks.get(key);if(c){chunks.delete(key);chunks.set(key,c);return c}
  c=document.createElement('canvas');const P=T*2,N=CH*P;c.width=c.height=N;const g=c.getContext('2d'),X=ci*CH,Y=cj*CH;let any=false;
  const pat=g.createPattern(IMG.stone,'repeat');g.fillStyle=pat;g.save();g.translate(-(X*P)%256,-(Y*P)%256);
  for(let j=0;j<CH;j++)for(let i=0;i<CH;i++){const t=tile(X+i,Y+j);if(t===1||t===3){any=true;g.fillRect(i*P+(X*P)%256,j*P+(Y*P)%256,P,P)}}g.restore();
  if(any){ // fade to black away from open air
    const s=document.createElement('canvas');s.width=s.height=CH+2;const sg=s.getContext('2d'),im=sg.createImageData(CH+2,CH+2);
    for(let j=-1;j<=CH;j++)for(let i=-1;i<=CH;i++){let d=5;for(let b=-4;b<=4;b++)for(let a=-4;a<=4;a++)if(!hard(tile(X+i+a,Y+j+b))&&Y+j+b<LH&&X+i+a>=0&&X+i+a<LW)d=Math.min(d,Math.hypot(a,b));
      const k=((j+1)*(CH+2)+i+1)*4;im.data[k]=6;im.data[k+1]=5;im.data[k+2]=12;im.data[k+3]=clamp((d-1)*.27,0,.94)*255}
    sg.putImageData(im,0,0);g.globalCompositeOperation='source-atop';g.imageSmoothingEnabled=true;g.drawImage(s,-P,-P,N+2*P,N+2*P);
    for(let j=0;j<CH;j++)for(let i=0;i<CH;i++){const z=zoneAt((X+i)*T,(Y+j+.6)*T);g.fillStyle=pal(z)[0];g.fillRect(i*P,j*P,P,P)}
    g.globalCompositeOperation='source-over';
    const z0=zoneAt((X+CH/2)*T,(Y+CH/2)*T),top=pal(z0).slice(1);
    for(let j=0;j<CH;j++)for(let i=0;i<CH;i++){const t=tile(X+i,Y+j);if(t!==1&&t!==3)continue;const x=i*P,y=j*P;
      if(!hard(tile(X+i,Y+j-1))){g.fillStyle=top[1];for(let q=0;q<P;q+=4)g.fillRect(x+q,y,4,5+((X+i)*7+q*5+(Y+j)*3)%7);g.fillStyle=top[0];g.fillRect(x,y,P,2);g.fillStyle='rgba(255,255,255,.12)';g.fillRect(x,y+2,P,1)}
      g.fillStyle='rgba(4,3,10,.75)';if(!hard(tile(X+i-1,Y+j)))g.fillRect(x,y,2,P);if(!hard(tile(X+i+1,Y+j)))g.fillRect(x+P-2,y,2,P);if(!hard(tile(X+i,Y+j+1)))g.fillRect(x,y+P-3,P,3);
      if(t===3){g.fillStyle='rgba(150,96,44,.30)';g.fillRect(x,y,P,P);g.strokeStyle='#120a08';g.lineWidth=2.5;g.beginPath();const s=(X+i)*13+(Y+j)*7;g.moveTo(x+s%28,y);g.lineTo(x+(s*3)%30,y+12);g.lineTo(x+(s*5)%30,y+22);g.lineTo(x+(s*11)%30,y+P);g.moveTo(x+(s*3)%30,y+12);g.lineTo(x+P,y+(s*2)%30);g.stroke();g.strokeStyle='rgba(255,196,120,.35)';g.lineWidth=1;g.stroke()}
    }}
  for(let j=0;j<CH;j++)for(let i=0;i<CH;i++){const t=tile(X+i,Y+j),x=i*P,y=j*P;
    if(t===2){any=true;g.fillStyle=pat;g.fillRect(x,y,P,13);const z=zoneAt((X+i)*T,(Y+j)*T);g.fillStyle='rgba(10,8,22,.25)';g.fillRect(x,y,P,13);g.fillStyle=pal(z)[3];g.fillRect(x,y,P,2);g.fillStyle='#07060d';g.fillRect(x,y+12,P,2);
      if(tile(X+i-1,Y+j)!==2){g.fillRect(x,y,2,14);g.beginPath();g.moveTo(x+4,y+13);g.lineTo(x+18,y+13);g.lineTo(x+4,y+26);g.fill()}if(tile(X+i+1,Y+j)!==2){g.fillRect(x+P-2,y,2,14);g.beginPath();g.moveTo(x+P-4,y+13);g.lineTo(x+P-18,y+13);g.lineTo(x+P-4,y+26);g.fill()}}
    if(t===4){any=true;for(let q=0;q<4;q++){g.fillStyle='#c9d2e6';g.beginPath();g.moveTo(x+q*8,y+P);g.lineTo(x+q*8+4,y+6);g.lineTo(x+q*8+8,y+P);g.fill();g.fillStyle='#4b5570';g.beginPath();g.moveTo(x+q*8+4,y+6);g.lineTo(x+q*8+8,y+P);g.lineTo(x+q*8+4,y+P);g.fill()}}}
  if(!any)c=null;chunks.set(key,c);if(chunks.size>70){const k=chunks.keys().next().value;chunks.delete(k)}return c}
let dirty=()=>chunks.clear();

// ---- collision. Bodies: x = centre, y = feet, w, h
function boxHit(a,b){return Math.abs(a.x-b.x)*2<a.w+b.w&&a.y>b.y-b.h&&a.y-a.h<b.y}
function moveBody(e,o={}){
  e.x+=e.vx;e.wall=0;
  let l=Math.floor((e.x-e.w/2)/T),r=Math.floor((e.x+e.w/2-.01)/T),t=Math.floor((e.y-e.h)/T),b=Math.floor((e.y-.01)/T);
  // o.kind: toes that miss a ledge by a few pixels get lifted onto it, and a head that clips a corner slides past it
  if(o.kind&&e.vx&&e.vy>-1.2&&!e.ground){const c=e.vx>0?r:l,up=e.y-b*T;if(up<=6&&hard(tile(c,b))&&!hard(tile(c,b-1))){let ok=true;for(let j=Math.floor((b*T-e.h)/T);j<b;j++)if(hard(tile(l,j))||hard(tile(r,j)))ok=false;if(ok){e.y=b*T;e.vy=0;b--;t=Math.floor((e.y-e.h)/T)}}}
  for(let j=t;j<=b;j++){if(e.vx>0&&hard(tile(r,j))){e.x=r*T-e.w/2;e.wall=1;break}if(e.vx<0&&hard(tile(l,j))){e.x=(l+1)*T+e.w/2;e.wall=-1;break}}
  const py=e.y;e.y+=e.vy;e.ground=false;e.roof=false;
  l=Math.floor((e.x-e.w/2)/T);r=Math.floor((e.x+e.w/2-.01)/T);
  if(e.vy>=0){b=Math.floor(e.y/T);for(let i=l;i<=r;i++){const q=tile(i,b);if(hard(q)||(q===2&&!o.drop&&py<=b*T+(o.kind?3.5:.01))){e.y=b*T;e.vy=0;e.ground=true;break}}}
  else{t=Math.floor((e.y-e.h)/T);
    if(o.kind&&r===l+1){const L=hard(tile(l,t)),R=hard(tile(r,t));if(L!==R){const d=L?r*T-(e.x-e.w/2):r*T-.02-(e.x+e.w/2),c=L?r:l;let ok=Math.abs(d)<=5.5;for(let j=t;j<=Math.floor((e.y-.01)/T);j++)if(hard(tile(c,j)))ok=false;if(ok){e.x+=d;l=r=c}}}
    for(let i=l;i<=r;i++)if(hard(tile(i,t))){e.y=(t+1)*T+e.h;e.vy=0;e.roof=true;break}}
}
const solidAt=(x,y)=>hard(tile(Math.floor(x/T),Math.floor(y/T)));

// a blow that matters stops the world for a few frames. Never twice in a row, and not at all with screen shake off.
function freeze(n){if(G.reck||!Opt.shake||n<7&&G.t-(G.froze||-99)<16)return;G.stop=Math.max(G.stop||0,n);G.froze=G.t}
// ---- particles
function part(o){if(G.parts.length<460)G.parts.push(Object.assign({vx:0,vy:0,g:0,t:0,life:30,s:1,rot:0,vr:0},o))}
// ---- filth: chunks, bile, maggots, blood, and stains that stay
const DUNG=['#6b4218','#4a2b0e','#2e1a08','#7d5220'],BILE=['#b98a2c','#d0a63e','#8f6a1e'];
const splat=(x,y,n=5,big,blood)=>{part(big?{burst:1,x,y,life:13,s:.17,rot:rnd(0,6)}:{sheet:'fx',i:4,x,y,life:12,s:.85,rot:rnd(0,6),mid:1}); // never the star with long arms: blown up, it looked like tentacles

  for(let i=0;i<n*2;i++)part({c:DUNG[i%4],r:rnd(1.2,big?4.6:3),x,y,vx:rnd(-3.6,3.6),vy:rnd(-4.6,.6),g:.24,life:rnd(22,48),chunk:1});
  for(let i=0;i<n;i++)part({c:BILE[i%3],r:rnd(1,2.2),x,y,vx:rnd(-4.4,4.4),vy:rnd(-5,0),g:.22,life:rnd(16,36),drop:1});
  if(big||Math.random()<.4)for(let i=0;i<(big?4:1);i++)part({maggot:1,x,y,vx:rnd(-2,2),vy:rnd(-4,-1),g:.2,life:rnd(40,70),rot:rnd(0,6),vr:rnd(-.3,.3)});
  if(blood&&Opt.gore)for(let i=0;i<blood;i++)part({c:i%3?'#7d0a16':'#b81626',r:rnd(.8,2.6),x,y,vx:rnd(-4.2,4.2),vy:rnd(-5.4,.4),g:.24,life:rnd(20,44),drop:1})};
G.decals=[];
// A stain lands hard, holds for STAIN_HOLD ticks, then the stone drinks it.
const STAIN_HOLD=80,STAIN_MELT=34;
const stain=(x,y,floor,s=1)=>{const loose=!floor&&!solidAt(x-9,y)&&!solidAt(x+9,y)&&!solidAt(x,y-9)&&!solidAt(x,y+9); // nothing to cling to: gone almost at once
  G.decals.push({x,y,floor,s:s*rnd(.8,1.25),rot:rnd(0,6),i:Math.random()<.6?5:4,t:(loose?10:STAIN_HOLD+rnd(-12,16))+STAIN_MELT|0,drips:floor||loose?[]:Array.from({length:3},()=>({x:rnd(-9,9)*s,l:0,m:rnd(8,26)*s,v:rnd(.3,.8)}))});
  for(let k=0;k<G.decals.length-26;k++)G.decals[k].t=Math.min(G.decals[k].t,STAIN_MELT)};
function drawDecals(g){for(const d of G.decals){if(G.mode==='play')d.t--;const m=clamp(d.t/STAIN_MELT,0,1),e=m*m*(3-2*m);if(Math.abs(d.x-G.cam.x-G.view/2)>G.view/2+50)continue;
  for(const q of d.drips){q.l=Math.min(q.m,q.l+q.v);g.globalAlpha=e*.95;g.fillStyle='#4a2b0e';const y=d.y+(1-e)*q.l;g.fillRect(d.x+q.x-1,y,2.2*e+.2,q.l*e);g.beginPath();g.arc(d.x+q.x+.1,y+q.l*e,1.9*e,0,7);g.fill();g.globalAlpha=1}
  if(m<1)glow(g,d.x,d.y,20*d.s,'rgba(130,255,80,.7)',Math.sin(m*3.14)*.5);
  g.save();g.translate(d.x,d.y+(d.floor?0:(1-e)*12));g.scale(d.floor?1+(1-e)*.25:.55+e*.45,d.floor?.38*e+.01:e*.8+.2);spr(g,'fx',d.i,0,0,{mid:1,rot:d.rot,s:d.s,a:Math.min(.95,e*1.4)});g.restore()}
  G.decals=G.decals.filter(d=>d.t>0)}
// Bile let out of the dead. The orbs burst from the body, hang for a moment, then fly home. One orb is one bile.
G.motes=[];
const orbs=(x,y,n)=>{for(n=Math.min(n,160-G.motes.length);n>0;n--){const a=rnd(0,6.283),v=rnd(1.2,4.2);G.motes.push({x:x+rnd(-5,5),y:y+rnd(-8,8),vx:Math.cos(a)*v,vy:Math.sin(a)*v-1,t:-rnd(0,9)|0})}};
function moteStep(){const p=G.hero;for(const m of G.motes){m.t++;const dx=p.x-m.x,dy=p.y-26-m.y,d=Math.hypot(dx,dy)||1;
    if(m.t<14){m.vx*=.91;m.vy*=.91}else{const k=Math.min(.9,(m.t-13)*.03),top=7+Math.max(0,m.t-60)*.1;m.vx+=dx/d*k;m.vy+=dy/d*k;const v=Math.hypot(m.vx,m.vy);if(v>top){m.vx*=top/v;m.vy*=top/v}}
    m.x+=m.vx;m.y+=m.vy;if(p.dead){if(m.t>40)m.gone=1}else if(m.t>=14&&d<14||m.t>150){m.gone=1;drink(p)}}G.motes=G.motes.filter(m=>!m.gone)}
function drink(p){if(p.bile>=Gift.tank())return;if(p.bile<60&&!G.orbHint&&!G.cut){G.orbHint=1;UI.say('The dead give back what they were holding. Every orb is bile.')}p.bile=Math.min(Gift.tank(),p.bile+1);G.gulp=G.t+7;Snd.play('gulp')}
function drawMotes(g){for(const m of G.motes){glow(g,m.x,m.y,7,'rgba(170,255,90,.95)',.85);g.strokeStyle='rgba(190,255,120,.55)';g.lineWidth=1.2;g.beginPath();g.moveTo(m.x,m.y);g.lineTo(m.x-m.vx*2.4,m.y-m.vy*2.4);g.stroke();g.fillStyle='#e9ffc0';g.beginPath();g.arc(m.x,m.y,1.5,0,7);g.fill()}}
// a wet rope through a list of points, thick at the head
function rope(g,P,w,flat){if(P.length<2)return;g.lineCap=g.lineJoin='round';const n=P.length;
  for(const[c,k,o]of[['#1d0f04',flat?1.14:1.34,0],['#5a3512',1,0],['#8f6a1e',.52,-1.2],['#e6c05a',.16,-2.4]])for(let i=1;i<n;i++){const f=flat?.9:1-i/n,z=w*k*(.22+.78*f)*(1+.28*Math.sin(i*1.9+G.t*.7));g.strokeStyle=c;g.lineWidth=Math.max(.6,z);g.beginPath();g.moveTo(P[i-1][0],P[i-1][1]+o*f);g.lineTo(P[i][0],P[i][1]+o*f);g.stroke()}}
function drawShots(g){const S=G.shots;for(const b of S){if(!b.h)b.h=[];if(b.i==null)b.i=0}
  for(let k=0;k<S.length;k++){const b=S[k],big=b.k==='weight',w=big?14+b.lv*7:b.k==='spatter'||b.k==='chunk'?4+(b.lv||0)*1.2:6.5+(b.lv||0)*1.8;
    // stringy bile joining each lump to the one behind it
    const c=S[k+1];if(c&&b.k==='sling'&&c.k==='sling'&&Math.hypot(b.x-c.x,b.y-c.y)<120){const L=b.h.length?b.h[b.h.length-1]:[b.x,b.y];for(const[o,cw]of[[4,1.6],[-2,1]]){g.strokeStyle=o===4?'#7a5418':'#c29a38';g.lineWidth=cw;g.beginPath();g.moveTo(L[0],L[1]);g.quadraticCurveTo((L[0]+c.x)/2,(L[1]+c.y)/2+o+Math.sin(G.t*.5+k)*3,c.x,c.y);g.stroke()}}
    rope(g,[[b.x,b.y],...b.h.map((q,i)=>[q[0]+Math.sin(G.t*.6+i*1.4+k)*i*.35,q[1]+Math.cos(G.t*.5+i*1.7)*i*.4+i*.25])],w)}
  for(const b of S){const big=b.k==='weight',i=big?2+((b.life>>3)&1):b.i;if(big)glow(g,b.x,b.y,46,'rgba(120,255,60,.7)',.55);
    spr(g,'fx',i,b.x,b.y,{mid:1,s:big?(1.3+b.lv*.45)*(b.s||1):b.k==='spatter'||b.k==='chunk'?(.65+(b.lv||0)*.17)*(b.s>1?b.s:1):(i>1?.55:.93)*(b.s||1),rot:i>1?b.life*-.22:Math.atan2(b.vy,b.vx)});
    if(b.corn){const r=i>1?b.life*-.22:Math.atan2(b.vy,b.vx);for(const[a,d,q]of b.corn)kernel(g,b.x+Math.cos(a+r)*d,b.y+Math.sin(a+r)*d,q+r)}
    if(!big&&b.life%6===0)spr(g,'fx',12+(b.life&1),b.x+rnd(-9,9),b.y+rnd(-8,7),{mid:1,s:.6})}}
// Corn comes out the same way it went in. stud() sets kernels in a lump as it is thrown, shed() lets the same ones out where it lands.
const stud=b=>{const n=b.k==='weight'?CORN.weight:CORN[b.k]&&(G.corn=(G.corn||0)+1)%CORN[b.k]===0?1:0;if(n)b.corn=Array.from({length:n},(_,i)=>[i/n*6.283+rnd(-.4,.4),(b.k==='weight'?10+b.lv*2:b.k==='spatter'?.8:2.2)*rnd(.75,1),rnd(0,6)])};
const shed=b=>{if(b.corn)for(const _ of b.corn)part({corn:1,x:b.x-b.vx,y:b.y-b.vy,vx:-sgn(b.vx)*rnd(.2,1.5)+rnd(-.7,.7),vy:rnd(-3.6,-2),g:.2,life:rnd(62,84),rot:rnd(0,6),vr:rnd(-.3,.3)})};
function kernel(g,x,y,rot,a=1){g.save();g.globalAlpha=a;g.translate(x,y);g.rotate(rot);const p=(k,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(0,3.1*k);g.bezierCurveTo(-1.5*k,2.4*k,-3*k,-.4*k,-2.3*k,-2*k);g.bezierCurveTo(-1.6*k,-3.1*k,1.6*k,-3.1*k,2.3*k,-2*k);g.bezierCurveTo(3*k,-.4*k,1.5*k,2.4*k,0,3.1*k);g.fill()};
  p(1.34,'#2a1605');p(1,'#eeb41f');g.fillStyle='#fbe07a';g.beginPath();g.ellipse(-.5,-1.2,1.1,.8,0,0,7);g.fill();g.fillStyle='rgba(74,43,14,.8)';g.beginPath();g.ellipse(.5,1.9,.9,.8,0,0,7);g.fill();g.restore()}
// filth on the lens during the Reckoning
G.lens=[];const lensSpot=()=>({x:Math.random()<.5?rnd(20,G.view*.24):rnd(G.view*.76,G.view-20),y:rnd(12,VH*.34),s:rnd(1,1.9),r:rnd(0,6),t:rnd(45,75),v:rnd(.3,.7),l:0});
function drawLens(g){for(const d of G.lens){d.t--;d.y+=d.v;d.l=Math.min(80,d.l+d.v*2.2);const a=Math.min(.9,d.t/40);g.globalAlpha=a;g.fillStyle='#4a2b0e';for(const o of[-12,2,11]){g.fillRect(d.x+o*d.s,d.y,3.4,d.l*(1-Math.abs(o)*.03));g.beginPath();g.arc(d.x+o*d.s+1.7,d.y+d.l*(1-Math.abs(o)*.03),3,0,7);g.fill()}g.globalAlpha=1;spr(g,'fx',5,d.x,d.y,{mid:1,rot:d.r,s:d.s,a})}G.lens=G.lens.filter(d=>d.t>0)}
// a foot lands: a kick of dust, thicker when it is heavy
const footfall=(x,y,d,n=2,s=1)=>{for(let i=0;i<n;i++)part({c:pal(zoneAt(x,y-8))[1],r:rnd(.7,1.7)*s,x:x+rnd(-3,3)*s,y:y-1,vx:-d*rnd(.2,.9)*s,vy:-rnd(.15,.6)*s,g:.03,life:rnd(12,22)})};
const gas=(x,y,s=.6)=>part({sheet:'fx',i:Math.random()<.5?8:9,x,y,vx:rnd(-.4,.4),vy:rnd(-.5,-.1),life:rnd(18,30),s,rot:rnd(0,6),vr:rnd(-.04,.04),fade:1,grow:.012,mid:1});
const rubble=(x,y,n=8)=>{for(let i=0;i<n;i++)part({c:['#6b7590','#434b63','#8d97b3'][i%3],r:rnd(1.5,4),x:x+rnd(-8,8),y:y+rnd(-8,8),vx:rnd(-2.5,2.5),vy:rnd(-4,0),g:.25,life:rnd(24,46),sq:1})};
const blast=(x,y,r)=>part({ring:r,x,y,life:18,c:'#b6ff4a'});
function float(x,y,s,c='#ffe9b0'){part({txt:s,x,y,vy:-.5,life:44,c})}
function stepParts(){const P=G.parts;let n=0;for(const p of P){p.t++;p.vy+=p.g;p.x+=p.vx;p.y+=p.vy;p.rot+=p.vr;if(p.grow)p.s+=p.grow;if(p.corn&&!p.stuck&&p.vy>0&&solidAt(p.x,p.y+2)&&!solidAt(p.x,Math.floor((p.y+2)/T)*T-3)){p.y=Math.floor((p.y+2)/T)*T-2;if(p.vy>1.3){p.vy*=-.42;p.vx*=.6;p.vr*=.6}else{p.stuck=1;p.vx=p.vy=p.g=p.vr=0}} // a kernel bounces, then lies where it stopped
    if((p.drop||p.chunk||p.maggot)&&!p.stuck&&p.vy>0&&solidAt(p.x,p.y)&&!solidAt(p.x,Math.floor(p.y/T)*T-3)){p.stuck=1;p.y=Math.floor(p.y/T)*T+1;p.vx=p.vy=p.g=p.vr=0;p.life=p.t+(p.maggot?34:18)}if(p.t<p.life)P[n++]=p}P.length=n}
function drawParts(g){for(const p of G.parts){const k=1-p.t/p.life;
  if(p.burst){const im=IMG['ui/splat'],w=im.width*p.s*(1.15-.45*k*k);g.save();g.globalAlpha=Math.min(1,k*2.2);g.translate(p.x,p.y);g.rotate(p.rot);g.drawImage(im,-w/2,-w/2,w,w*im.height/im.width);g.restore()}
  else if(p.sheet)spr(g,p.sheet,p.i,p.x,p.y,{mid:p.mid,s:p.s,rot:p.rot,a:p.fade?k*.75:Math.min(1,k*2.5),add:p.add,flip:p.flip});
  else if(p.ring){g.globalAlpha=k;g.strokeStyle=p.c;g.lineWidth=5*k+1;g.beginPath();g.arc(p.x,p.y,p.ring*(1-k*k*.8),0,7);g.stroke();g.globalAlpha=1}
  else if(p.corn)kernel(g,p.x,p.y,p.rot,Math.min(1,k*4));
  else if(p.maggot){g.save();g.globalAlpha=Math.min(1,k*3);g.translate(p.x,p.y);g.rotate(p.rot);const q=Math.sin(p.t*.6)*1.4;g.lineCap='round';g.strokeStyle='#3a2a12';g.lineWidth=3.4;g.beginPath();g.moveTo(-3.4,0);g.quadraticCurveTo(0,q-1.6,3.4,0);g.stroke();g.strokeStyle='#efe2b8';g.lineWidth=2.2;g.stroke();g.restore()}
  else if(p.drop){g.globalAlpha=Math.min(1,k*2);g.strokeStyle=p.c;g.lineCap='round';g.lineWidth=p.r*1.9;g.beginPath();g.moveTo(p.x-(p.stuck?p.r:0),p.y);g.lineTo(p.x+(p.stuck?p.r:-p.vx*.9),p.y-p.vy*.9);g.stroke();g.globalAlpha=1}
  else if(p.chunk){g.globalAlpha=Math.min(1,k*2.5);g.fillStyle='#1d0f04';g.beginPath();g.ellipse(p.x,p.y,p.r+.8,p.r*.8+.8,p.t*.2,0,7);g.fill();g.fillStyle=p.c;g.beginPath();g.ellipse(p.x,p.y,p.r,p.r*.8,p.t*.2,0,7);g.fill();g.fillStyle='rgba(230,190,110,.5)';g.fillRect(p.x-p.r*.4,p.y-p.r*.5,p.r*.5,p.r*.35);g.globalAlpha=1}
  else if(p.txt){g.globalAlpha=Math.min(1,k*2);g.font='600 11px Grenze,Georgia,serif';g.textAlign='center';g.lineWidth=3;g.strokeStyle='#0a0612';g.strokeText(p.txt,p.x,p.y);g.fillStyle=p.c;g.fillText(p.txt,p.x,p.y);g.globalAlpha=1}
  else{g.globalAlpha=Math.min(1,k*2);g.fillStyle=p.c;if(p.sq)g.fillRect(p.x-p.r,p.y-p.r,p.r*2,p.r*2);else{g.beginPath();g.arc(p.x,p.y,p.r,0,7);g.fill()}g.globalAlpha=1}}}

// ---- camera + background
function camera(snap){const p=G.hero,c=G.cam,V=G.view;
  // it leans the way he is going instead of jerking when he turns, and it lets small jumps happen without bobbing
  if(snap||c.lead==null){c.lead=p.face*34;c.gy=p.y}else{c.lead+=(p.face*30+p.vx*9-c.lead)*.045;c.gy=p.ground?p.y:p.y>c.gy?p.y:Math.max(p.y,Math.min(c.gy,p.y+54))}
  let x=p.x-V/2+c.lead,y=c.gy-VH*(In.touch?.615:.66)+(In.y<-.6&&p.ground&&!In.fire&&!In.cast?-26:0)+(In.y>.7&&p.ground?34:0);
  if(LEVEL.last&&Last.in){x=325*T-V/2;y=c.gy-VH*.6}else if(G.arena){const a=G.arena,w=(a.x1-a.x0+1)*T;x=w<=V?a.x0*T-(V-w)/2:clamp(p.x-V/2,a.x0*T,(a.x1+1)*T-V);y=a.y*T-VH*(In.touch||G.cut?.625:.745); // lower on a desktop, but never under the words of a scene
    // look up when he or a boss goes high
    let top=p.y-p.h-26;for(const f of G.foes)if(f.boss&&!f.ghost&&!f.dead)top=Math.min(top,Math.max(f.y-f.h-12,a.y*T-215));y=Math.max(Math.min(y,top),a.y*T-VH*.86)}
  x=clamp(x,0,LW*T-V);y=clamp(y,0,LH*T-VH+(In.touch?44:0));if(snap){c.x=x;c.y=y}else{c.x+=(x-c.x)*.10;c.y+=(y-c.y)*(Math.abs(y-c.y)>70?.2:.09)}}
function tiled(g,im,h,off,y){const w=im.width*h/im.height;let i=Math.floor(off/w);for(let x=i*w-off;x<G.view;x+=w,i++){g.save();if(i&1){g.translate(x+w,y);g.scale(-1,1)}else g.translate(x,y);g.drawImage(im,0,0,w+.6,h);g.restore()}}
function drawBack(g){const c=G.cam,V=G.view,z=G.zoneMix;
  if(z.road>0){const h=292,w=IMG.sky.width*h/IMG.sky.height;g.drawImage(IMG.sky,-(w-V)*clamp(c.x/((LEVEL.lw?660:228)*T),0,1),-8,w,h);
    tiled(g,IMG.aqueduct,236,c.x*.28,VH-222+(LEVEL.lw?clamp((62*T-c.y)*.1,-14,60):clamp((26*T-c.y)*.16,-14,60)));
    const f=g.createLinearGradient(0,VH*.45,0,VH);f.addColorStop(0,'rgba(70,84,150,0)');f.addColorStop(1,'rgba(58,70,132,.5)');g.fillStyle=f;g.fillRect(0,0,V,VH)}
  if(z.sewer>0){g.globalAlpha=z.sewer;tiled(g,IMG.sewer,330,c.x*.4,-34+clamp((40*T-c.y)*.12,-26,34));g.globalAlpha=1}
  if(z.deep>0&&IMG.deep)tiled(g,IMG.deep,330,c.x*.38,-34+clamp((34*T-c.y)*.1,-26,34));
  if(z.lab>0){g.globalAlpha=z.lab;tiled(g,LEVEL.look&&LEVEL.look.low?IMG[LEVEL.look.low]:IMG.lab,340,c.x*.35,-36+clamp((14*T-c.y)*.08,-34,34));g.globalAlpha=1}}
function drawTiles(g){const c=G.cam,S=CH*T,a=Math.floor(c.x/S),b=Math.floor(c.y/S);
  for(let j=b;j*S<c.y+VH;j++)for(let i=a;i*S<c.x+G.view;i++){if(i<0||j<0)continue;const k=chunk(i,j);if(k)g.drawImage(k,i*S,j*S,S+.25,S+.25)}
  // living tiles: holy water and gates
  const x0=Math.floor(c.x/T),x1=Math.ceil((c.x+G.view)/T),y0=Math.floor(c.y/T),y1=Math.ceil((c.y+VH)/T);
  for(let j=y0;j<=y1;j++)for(let i=x0;i<=x1;i++){const t=tile(i,j);
    if(t===5){const s=tile(i,j-1)!==5;g.fillStyle='rgba(120,214,255,.55)';g.fillRect(i*T,j*T+(s?5:0),T,s?11:T);if(s){g.fillStyle='#e8fbff';for(let q=0;q<4;q++)g.fillRect(i*T+q*4,j*T+4+Math.sin(G.t*.07+i*1.3+q*.7)*1.6,4,1.6);if((G.t+i*17)%70===0)part({c:'#dff7ff',r:1.2,x:i*T+rnd(0,16),y:j*T+4,vy:-.6,life:40})}}
    if(t===6&&!(LEVEL.last&&i===LEVEL.gate)&&!(LEVEL.house&&House.holds&&House.holds.some(h=>h.x===i))){const q=Math.sin(G.t*.12+j)*.5+.5;g.fillStyle=`rgba(190,20,44,${.18+q*.16})`;g.fillRect(i*T,j*T,T,T);g.fillStyle='#1a1420';g.fillRect(i*T+2,j*T,3,T);g.fillRect(i*T+10,j*T,3,T);g.fillStyle='#8c7a86';g.fillRect(i*T+2,j*T,1,T);g.fillRect(i*T+10,j*T,1,T);if(j%4===0){g.fillStyle='#1a1420';g.fillRect(i*T,j*T,T,4)}}}}
let vig=null;
function drawLight(g){const V=G.view;if(!vig||vig.width!==Math.ceil(V)){vig=document.createElement('canvas');vig.width=Math.ceil(V);vig.height=VH;const q=vig.getContext('2d'),r=q.createRadialGradient(V/2,VH*.5,VH*.42,V/2,VH*.5,V*.66);r.addColorStop(0,'rgba(4,2,14,0)');r.addColorStop(1,'rgba(4,2,14,.62)');q.fillStyle=r;q.fillRect(0,0,V,VH)}g.drawImage(vig,0,0)}
function glow(g,x,y,r,c,a=1){const k='g'+c;if(!IMG[k]){const m=document.createElement('canvas');m.width=m.height=64;const q=m.getContext('2d'),w=q.createRadialGradient(32,32,0,32,32,32);w.addColorStop(0,c);w.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=w;q.fillRect(0,0,64,64);IMG[k]=m}g.save();g.globalCompositeOperation='lighter';g.globalAlpha=a;g.drawImage(IMG[k],x-r,y-r,r*2,r*2);g.restore()}
