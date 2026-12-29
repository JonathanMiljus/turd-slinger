// How each of them comes apart. Every kind has its own way: a few ticks of warning in the body (POP), then burst() sends out its own pieces.
// Pieces (G.gibs) fly, bounce, lie for about a second and sink away, so the path is always clear again. GORE_F and GORE_S come from tools/build_gore.py.
G.gibs=[];G.gush=[];
const POP={thrall:9,bat:1,skeleton:12,gargoyle:15,choir:17,attendant:8,breathless:16,snowling:7,netman:10,bearer:12,lion:9,flat:8,flea:6,lampman:14,pilgrim:10,eel:9,berg:18,worm:2,shabti:6,embalm:11,aunt:15,footman:14,stopper:11,guest:9};
const WATER=['#9fd0e8','#5f9fc4','#e6f7ff'],DUST=['#d9d2b8','#a89f82','#efe9d4'];
const wet=(x,y,n,C,v=4.4,up=5.4)=>{for(let i=0;i<n;i++)part({c:C[i%C.length],r:rnd(.5,1.7),x,y,vx:rnd(-v,v),vy:rnd(-up,.6),g:.24,life:rnd(22,46),drop:1})};
const blood=(x,y,n,v,up)=>{if(Opt.gore)wet(x,y,n,['#7d0a16','#b81626','#4d050d'],v,up)};
// lumps and maggots, and a red flower of a splash. No arms on it: it must never look like something reaching.
const slop=(x,y,n,s=1)=>{for(let i=0;i<n;i++)part({c:DUNG[i%4],r:rnd(1.2,3.6)*s,x,y,vx:rnd(-3.4,3.4),vy:rnd(-4.6,.4),g:.24,life:rnd(22,46),chunk:1});for(let i=0;i<n/6;i++)part({maggot:1,x,y,vx:rnd(-2,2),vy:rnd(-4,-1),g:.2,life:rnd(40,64),rot:rnd(0,6),vr:rnd(-.3,.3)})};
const flower=(x,y,s)=>part({burst:1,x,y,life:13,s,rot:rnd(0,6)});
const puff=(x,y,n,C,s=1)=>{for(let i=0;i<n;i++)part({c:C[i%C.length],r:rnd(2,5)*s,x:x+rnd(-8,8),y:y+rnd(-8,8),vx:rnd(-1.4,1.4),vy:rnd(-1.6,.2),life:rnd(16,34),puff:1})};
// name of a piece, where from, how fast. o: leaf (drifts down), roll, beat, bleed colours, tick (sound when it lands), up (always thrown high)
function gib(n,x,y,vx,vy,o={}){if(G.gibs.length>70)G.gibs.splice(0,6);G.gibs.push({n,x,y,vx,vy,rot:o.rot??rnd(-.6,.6),vr:o.vr??rnd(-.28,.28),t:0,rest:0,b:o.b??.36,flip:Math.random()<.5,...o})}
function gibStep(){for(const q of G.gibs){q.t++;if(q.rest){q.rest++;continue}
    if(q.leaf){q.vy=Math.min(q.vy+.07,.95);q.vx=q.vx*.96+Math.sin(q.t*.11+q.rot)*.09;q.rot=Math.sin(q.t*.1+q.leaf)*.7}else{q.vy=Math.min(q.vy+.26,7);q.rot+=q.vr}
    if(q.bleed&&Opt.gore&&q.t%3===0&&q.t<44)part({c:q.bleed[q.t%q.bleed.length],r:rnd(.8,2),x:q.x,y:q.y,vx:q.vx*.2,vy:rnd(-.4,.4),g:.2,life:rnd(14,26),drop:1});
    q.x+=q.vx;if(solidAt(q.x,q.y)){q.x-=q.vx;q.vx*=-.5}const h=GORE_F[q.n][3]/4*.7,oy=q.y;q.y+=q.vy;
    const i=Math.floor(q.x/T),j=Math.floor((q.y+h)/T),t=tile(i,j);if(q.vy>0&&(hard(t)&&!hard(tile(i,j-1))||t===2&&oy+h<=j*T+1)){q.y=j*T-h;const v=q.vy;
      if(v>1.3&&!q.leaf){q.vy=-v*q.b;q.vx*=.68;q.vr=q.roll?q.vx/6:q.vr*.55;if(!q.hit){q.hit=1;if(q.bleed)stain(q.x,j*T+1,true,.7);if(q.tick)Snd.tap(q.tick)}}
      else{q.vy=0;if(q.roll&&Math.abs(q.vx)>.15){q.vx*=.95;q.vr=q.vx/6}else{q.rest=1;q.vx=q.vr=0;if(!q.hit&&q.tick)Snd.tap(q.tick)}}}
    else if(q.vy<0&&solidAt(q.x,q.y-h))q.vy=.4;
    if(q.y>LH*T+60)q.rest=999}
  G.gibs=G.gibs.filter(q=>q.rest<96&&q.t<420);
  for(const u of G.gush){u.t++;u.fn(u.t,u.f)}G.gush=G.gush.filter(u=>u.t<u.n)}
function drawGibs(g){for(const q of G.gibs){if(!onScreen(q,50))continue;const[sx,sy,sw,sh]=GORE_F[q.n],m=clamp((96-q.rest)/30,0,1),s=(q.s||1)/2*(q.beat?1+Math.max(0,Math.sin(q.t*.33))**6*.28:1);
    g.save();g.globalAlpha=Math.min(1,m*1.4);g.translate(q.x,q.y+(1-m)*5);g.rotate(q.rot);if(q.flip)g.scale(-1,1);g.scale(1,.35+m*.65);g.drawImage(IMG.gore,sx,sy,sw,sh,-sw*s/2,-sh*s/2,sw*s,sh*s);g.restore();
    if(q.flame&&q.t<26)glow(g,q.x,q.y-8,24,'rgba(255,190,90,.8)',.7*(1-q.t/26));if(q.flame&&q.t>=26&&q.t<90&&q.t%6===0)part({c:'rgba(170,165,185,.5)',r:rnd(1,2),x:q.x,y:q.y-8,vy:-.7,vx:rnd(-.2,.2),life:26,puff:1})}}
// what the body does between the last blow and the burst. k runs 0 to 1. Changes the drawing options o and returns extra x.
function dying(f,o,k,g){const w=Math.sin(G.t*2.1);
  if(f.k==='lampman'||f.k==='aunt'){o.sy=1-k*.8;o.sx=1+k*.3;return w*.6}if(f.k==='netman'||f.k==='lion'||f.k==='flat'||f.k==='flea'||f.k==='eel'||f.k==='berg'||f.k==='embalm'||f.k==='footman'||f.k==='stopper'||f.k==='guest'){o.sx=1+k*.4+w*.04;o.sy=1+k*.12;o.flash=k>.6?'rgba(190,20,30,.35)':null;return w*2*k}if(f.k==='bearer')return w*(1+k*2.4);
  if(f.k==='thrall'){o.sx=1+k*.55+w*.04;o.sy=1+k*.16;o.flash=k>.6?'rgba(190,20,30,.35)':null;return w*2*k}             // he swells
  if(f.k==='attendant'){o.sx=1+k*.4;o.sy=1+k*.1;o.flash='rgba(150,215,255,.3)';return w*2*k}                                 // so does she, with bathwater
  if(f.k==='skeleton'){o.sy=1;return w*(1+k*2.4)}                                                                             // he rattles
  if(f.k==='gargoyle'){glow(g,f.x,f.y-f.h/2,30+k*30,'rgba(150,255,80,.8)',.3+k*.6);if(f.dead%3===0)rubble(f.x,f.y-20,1);o.flash=f.dead%4<2?'rgba(170,255,90,.45)':null;return w*1.8}  // light leaks out of the cracks
  if(f.k==='choir'){o.sy=1-k*.86;o.sx=1+k*.35;return w*.6}                                                                    // nobody is in there: the cloth just goes down
  if(f.k==='breathless'){const u=k<.6?k/.6:1-(k-.6)*2;o.sx=1+u*.5;o.sy=1+u*.12;o.flash='rgba(214,238,255,.3)';if(f.dead%3===0)puff(f.x+f.face*10,f.y-34,2,['rgba(232,244,255,.6)'],.8);return w*u}   // one last, very long breath
  if(f.k==='snowling'){o.sy=1-k*.5;o.sx=1+k*.35;return w}
  return 0}
// the burst. d: which way the blow pushed. f.over: a blow far bigger than was needed, so everything goes further.
function burst(f){const d=f.vx?sgn(f.vx):sgn(f.x-G.hero.x),o=f.over?1.25:1,x=f.x,y=f.y-f.h*.55,R=['#7d0a16','#b81626','#5a3714'],k={netman:'thrall',lion:'thrall',bearer:'skeleton',flat:'thrall',flea:'thrall',lampman:'choir',pilgrim:'breathless',eel:'thrall',berg:'thrall',worm:'bat',shabti:'none',embalm:'thrall',aunt:'choir',footman:'attendant',stopper:'thrall',guest:'skeleton'}[f.k]||f.k,full=Opt.gore,orb=Math.round((ORBS[f.k]||14)*(f.elite?1.5:1)*(f.foul?2:1)),v=(a,b)=>(d*rnd(.4,1.6)+a)*o,u=(a,b)=>-rnd(a,b)*Math.sqrt(o);Snd.die(k);orbs(x,y,orb); // what he was holding comes out with everything else
  if(k==='thrall'){slop(x,y,18);blood(x,y,46,5*o,6*o);flower(x,y,.34*o);G.shake=Math.max(G.shake,3.5);
    if(full){gib('zhead',x,y-14,v(.4),u(5.4,7),{bleed:R,b:.45,roll:1,tick:'wet'});gib('ztorso',x,y-3,v(-.6),u(2.8,4.4),{bleed:R,b:.18,tick:'wet'});for(const s of[-1,1]){gib('zarm',x+s*8,y-4,v(s*1.9),u(3.4,5.6),{bleed:R,tick:'wet'});gib('zleg',x+s*4,y+10,v(s*1.4),u(2,3.8),{bleed:R,b:.24})}
      gib('heart',x,y,v(-.3),u(5,7.4),{beat:1,b:.5});gib('eye',x,y-12,v(1),u(6,8),{b:.68,roll:1});gib('muck',x,y,v(-1),u(3,5),{b:.1})}else gib('muck',x,y,v(0),u(3,5),{b:.1});
    stain(x,f.y+1,true,2.1)}
  if(k==='skeleton'){puff(x,y,14,DUST);wet(x,y,14,DUST,4,5);slop(x,y,5,.7);gib('skull',x,y-16,v(0)*.5,u(7,8.6),{b:.55,roll:1,tick:'bone',vr:d*.3});gib('ribs',x,y-3,v(-.4),u(2.6,4),{b:.3,tick:'bone'});gib('pelvis',x,y+6,v(.3),u(2,3.4),{tick:'bone'});
    for(let i=0;i<4;i++)gib('femur',x+rnd(-8,8),y+rnd(-6,12),v(rnd(-2.4,2.4)),u(2.4,6),{b:.46,vr:rnd(-.5,.5),tick:i?0:'bone'});for(const s of[-1,1])gib('hand',x+s*9,y-6,v(s*1.8),u(3,5.4),{b:.4});gib('hood',x,y-8,d*.6,-2.6,{leaf:rnd(0,6)})}
  if(k==='bat'){slop(x,y,5,.7);blood(x,y,26,4,3.6);flower(x,y,.15);for(const[n,s]of[['wingl',-1],['wingr',1]])gib(n,x+s*7,y,s*1.7+d*.4,-2.2,{leaf:s+2,flip:false});gib('bathead',x,y,v(.6),u(3,4.6),{bleed:R,b:.5,roll:1,tick:'wet'})}
  if(k==='gargoyle'){rubble(x,y,26);puff(x,y,16,['#8d97b3','#6b7590','#b4bcd2'],1.5);blast(x,y,58);wet(x,y,18,['#b6ff4a','#7fbf2a','#5a3714'],4.6,5.4);slop(x,y,8);G.shake=Math.max(G.shake,10);gib('ghead',x,y-14,v(.2),u(4.6,6.4),{b:.3,roll:1,tick:'stone'});for(const s of[-1,1])gib('gwing',x+s*14,y-6,v(s*2.4),u(3.4,5.4),{b:.22,flip:s<0,tick:'stone'});gib('gfist',x+d*8,y,v(1.6),u(3,5),{b:.3});
    for(let i=0;i<7;i++)gib(i%2?'rock1':'rock2',x+rnd(-12,12),y+rnd(-12,14),v(rnd(-3,3)),u(2,6.4),{b:.34,s:rnd(.55,1.1),roll:1,tick:i?0:'stone'})}
  if(k==='choir'){puff(x,f.y-16,16,['#1b1622','#2c2436','#443a50'],1.6);gib('veil',x,f.y-22,d*.4,-1.5,{leaf:1,flip:f.face>0});gib('mask',x+f.face*4,f.y-34,v(0)*.5,u(2.6,3.6),{b:.3,tick:'china'});gib('candle',x+f.face*12,f.y-34,f.face*1.1,-3,{b:.35,flame:1});for(let i=0;i<5;i++)part({maggot:0,c:'#0d0a12',r:rnd(1,2.2),x,y,vx:rnd(-1,1),vy:rnd(-2.6,-.8),life:rnd(30,50),puff:1})}
  if(k==='attendant'){wet(x,y,60,WATER,5.4*o,6.6*o);slop(x,y,8);blood(x,y,24,4*o,5*o);flower(x,y,.17);puff(x,y,8,['rgba(214,238,250,.55)'],1.3);part({ring:46,x,y,life:16,c:'#bfeaff'});G.shake=Math.max(G.shake,3.5);gib('bucket',x-f.face*6,y,v(-.8),u(4.6,6.2),{b:.42,roll:1,tick:'wood'});gib('brush',x+f.face*8,y-8,v(1.4),u(4.6,6.6),{b:.4,vr:.5,tick:'wood'});gib('bonnet',x,y-16,d*.5,-2.8,{leaf:2});if(full){gib('zleg',x,y+8,v(1.2),u(2,4),{bleed:R});gib('heart',x,y,v(.2),u(4.6,6.6),{beat:1,b:.5});gib('eye',x,y-10,v(-1),u(5.4,7.6),{b:.66,roll:1})}stain(x,f.y+1,true,2)}
  if(f.k==='shabti'){shards8(x,f.y,26);slop(x,y,4,.6);puff(x,y,6,['rgba(120,200,196,.5)'],1)}if(f.k==='aunt')paper(x,y,16,1.4);
  if(f.k==='berg'){slop(x,y,30,1.4);puff(x,y,18,['#d8d0a0','#f3efcf','#a89f72'],1.6);for(const v of[-2.4,2.4])gib('zleg',x+v*4,y,v,-rnd(3,5),{b:.3});gib('femur',x,y-20,.6,-6,{b:.5});G.shake=Math.max(G.shake,8)}
  if(k==='breathless'){puff(x,y,20,['rgba(226,240,255,.6)','rgba(190,216,240,.5)'],1.7);Pass.shards(x,y,16);slop(x,y,8);blood(x,y,14,3.6,4.6);flower(x,y,.2);gib('hood',x,y-12,d*.6,-2.8,{leaf:2});gib('ribs',x,y,v(-.4),u(2.6,4.2),{b:.3,tick:'china'});for(const s of[-1,1])gib('hand',x+s*9,y-4,v(s*1.8),u(3,5.4),{b:.4});gib('zhead',x,y-12,v(.4),u(5,6.8),{bleed:R,b:.45,roll:1,tick:'bone'});Snd.hiss(1400,200,.9,{v:.35});Snd.fart('r',.4,1.3)}
  if(k==='snowling'){snowBurst(x,y,26);slop(x,y,5,.8);flower(x,y,.12);stain(x,f.y+1,true,.9)}
  if(f.over&&full&&G.lens.length<4&&k!=='choir')G.lens.push(lensSpot())}
// The three who matter keep their bodies for the scene that follows. They come undone on the spot instead.
function undone(f){const R=['#7d0a16','#b81626','#5a3714'],x=f.x,y=f.y-f.h*.6;slop(x,y,24,1.2);flower(x,y,.6);G.shake=Math.max(G.shake,14);
  if(f.k==='frankula'){Snd.die('thrall');for(const s of[-1,1]){gib('manacle',x+s*24,y,s*rnd(2,3.6),-rnd(4,6),{b:.36,tick:'stone'});gib('cape',x+s*12,y-20,s*1.3,-3.4,{leaf:s+2})} // his seams go, one after another
    G.gush.push({f,t:0,n:76,fn:(t,f)=>{if(t%9)return;const a=[[-.3,.75],[.35,.6],[0,.9],[-.4,.4],[.4,.35],[.1,.55],[-.1,.7],[.3,.8]][(t/9|0)%8],X=f.x+a[0]*f.w,Y=f.y-a[1]*f.h;blood(X,Y,9,2.6,5);splat(X,Y,5,false);Snd.play('splat');if(Opt.gore&&t%18===0)gib(t%36?'muck':'zarm',X,Y,rnd(-2.6,2.6),-rnd(3,5.5),{bleed:R})}})}
  if(f.k==='dracenstein'){Snd.die('attendant');gib('teeth',x+f.face*6,y-14,f.face*2.6,-5.6,{b:.62,vr:.4,tick:'bone'});if(Opt.gore)gib('heart',x,y,-f.face*1.2,-7,{beat:1,b:.55,s:1.4,bleed:R});for(let i=0;i<4;i++)gib('cape',x+rnd(-12,12),y-rnd(0,20),rnd(-1.8,1.8),-rnd(2,4),{leaf:i+1,s:rnd(.6,1)}); // his teeth leave before he does
    G.gush.push({f,t:0,n:60,fn:(t,f)=>{if(t%6===0)blood(f.x+rnd(-8,8),f.y-rnd(20,60),5,1.8,4)}})}
  if(f.k==='creature'){Snd.die('gargoyle');splash(x,f.y-6,40,2.4);G.gush.push({f,t:0,n:96,fn:(t,f)=>{if(t%8===0){splash(f.x+rnd(-40,40),f.y-rnd(10,80),5,1.2);gas(f.x+rnd(-40,40),f.y-rnd(10,70),.9)}}})}
  if(f.k==='bigfoot'){Snd.die('gargoyle');rubble(x,f.y-4,20);G.gush.push({f,t:0,n:90,fn:(t,f)=>{if(t%8===0)gas(f.x+rnd(-70,70),f.y-rnd(10,60),1)}})}
  if(f.k==='wherewolf'){Snd.die('gargoyle');Snd.fart('huge',1,.9);for(let i=0;i<4;i++)gib('manacle',x+rnd(-14,14),y,rnd(-3,3),-rnd(4,6.5),{b:.4,tick:'stone'}); // three hundred years
    G.gush.push({f,t:0,n:120,fn:(t,f)=>{if(t%5===0)splat(f.x-f.face*rnd(10,34),f.y-rnd(4,40),5,t%25===0);if(t%20===0){stain(f.x-f.face*rnd(20,64),f.y+1,true,1.7);Snd.play('splat')}}})}
  if(f.k==='snowman'){Snd.die('snowman');Snd.fart('huge',1.2,.8);snowBurst(x,y,60); // a thousand winters, on their way down
    G.gush.push({f,t:0,n:150,fn:(t,f)=>{if(t%4===0){snowBurst(f.x+rnd(-30,30),f.y-rnd(20,110),4);wet(f.x+rnd(-24,24),f.y-rnd(10,70),5,WATER,2,2)}if(t%9===0)splat(f.x+rnd(-26,26),f.y-rnd(10,80),5,t%27===0);if(t%24===0)stain(f.x+rnd(-54,54),f.y+1,true,1.8);if(t%46===0)Snd.fart('r',.7,.8)}})}
  if(f.k==='countess'){Snd.die('choir');for(let i=0;i<4;i++)gib('candle',x+rnd(-14,14),f.y-96,rnd(-2.4,2.4),-rnd(3,5.6),{b:.4,flame:1});gib('mask',x+f.face*4,f.y-82,f.face*1.4,-3.6,{b:.3,s:1.2,tick:'china'});for(let i=0;i<3;i++)gib('veil',x+rnd(-20,20),y,rnd(-1.8,1.8),-rnd(2,3.6),{leaf:i+1,s:rnd(.5,.8)}); // four hundred clean years, all at once
    G.gush.push({f,t:0,n:80,fn:(t,f)=>{if(t%5===0)splat(f.x+rnd(-26,26),f.y-rnd(10,80),4,t%15===0);if(t%20===0)stain(f.x+rnd(-40,40),f.y+1,true,1.6)}})}}
