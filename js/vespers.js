// CHAPTER III: Vespers for a Cat. One fixed, nearly lightless house, dug by digDepth() from the plan below.
// He sees by his own filth: shots, stains and supers burn holes in the dark. The Countess fights by putting the candles out.
const VESPERS={id:3,dark:.93,music:'vespers',music2:'dread',bossMusic:'countess',name:'Vespers for a Cat',seed:1348,depth:7,look:{back:'dusk',pal:['rgba(46,14,52,.46)','#a58fb8','#2a1230','#c7a9d6'],props:[5,4,5]},
  pool:['choir','attendant','choir','bat','attendant'],boss:'countess',strays:6,carved:['Shoes.','Nine to a cage. See that they are counted.','She was twenty. Then she was four hundred.'],
  plan1:['hall','gallery','up','vault','gallery'],plan2:['ambush','down','gallery','climb','vault','gallery']};
const V3={
  open:[['','He woke because it was quiet. No small bell, anywhere in the road.'],[S,'They took the cat.','h1'],['','One glove print on the milk dish. White thread. No dust at all.',0,'dish'],[S,'Somebody clean.','h2']],
  mid:[['countess','You are tracking it in.','c10'],[S,'That’s the idea.','h3'],['countess','There are nine hundred lives in this house, magician, and not one of them is mine.','c11']],
  meet:[['countess','I am the Countess Cloaca. You will have noticed that nothing here smells.','c12'],[S,'I’m here about the cat.','h4'],['countess','A cat has nine lives. I have had none since I was twenty. I have learned to share.','c13'],[S,'Give it back.','h5'],['countess','It washes, you know. Forty times a day. It is the only decent creature I have met in four hundred years.','c14'],[S,'It also buries things.','h6']],
  end:[['countess','Four hundred years, and not a mark on me.','c15',0,'horror'],[S,'Everyone gets one.','h7'],['countess','Is it always so warm?','c16',0,'peace'],['','Behind the harpsichord, nine hundred small doors. He opens every one.',0,'doors'],['','The last one has a bell on it.','bell','opened'],[S,'There you are.','h8'],['','The cat considers the Countess, the carpet, and the long walk home. It uses the carpet.','m_carpet','carpet'],[S,'Good.','h9'],
    ['','He starts the walk home. He stops. He looks back.'],['','Nine hundred cats are sitting in the road.',0,'road'],[S,'No.',0,'road'],['','They keep sitting there.',0,'road'],[S,'Mr. Meow Meow. Talk to them.',0,'road'],['meow','He does not.','m_no','road','worse'],[S,'Fine.',0,'road']],
};
const Vespers={
  fresh(){const c=Save.load(2)||Save.load(1),s=Object.assign(Save.fresh(),{ch:3,spatter:1,gas:1,weight:1,strays:0,ruined:0,heard:0});for(const q of SPELLS)s.xp[q.id]=Math.max(EVOLVE[1],c&&c.xp[q.id]||0);s.vials=(1<<Math.max(2,c?Math.min(4,bits(c.vials)):2))-1;return s},
  start(s,fresh){G.time=s.time||0;G.seen=new Set(s.seen||[]);if(fresh)Save.wipe();G.mode='play';UI.show(null);Snd.duck(1);this.load();reset();Descent.beaten=0;G.fade=40;Snd.music(this.song());Save.write();
    if(s.heard)UI.card('Chapter III',LEVEL.name);else opening(V3.open,()=>{s.heard=1;Save.write();UI.card('Chapter III',LEVEL.name)})},
  load(){const d=digDepth(VESPERS.seed,VESPERS.depth,VESPERS);useLevel(d.def,d.tiles);G.hinted={};G.mile=Math.floor(G.save.ruined/25);Object.assign(G.zoneMix,{road:0,sewer:0,lab:0,deep:1});Descent.paint();G.storm=500;G.light=0;G.snuffed=0},
  song:()=>G.save.cp?LEVEL.music2:LEVEL.music,
  check(){const s=G.save,p=G.hero;if(!s.mid&&G.near===1&&p.ground){s.mid=1;UI.talk(V3.mid,()=>Snd.music(LEVEL.music2));return true}},
  boss(A){Story.enter(A);G.snuffed=0;const f=makeCountess((A.x1-8)*T,A.y*T);f.harmless=1;G.foes=G.foes.filter(q=>!(q.x>A.x0*T-40&&q.x<A.x1*T+40));G.foes.push(f);UI.talk(V3.meet,()=>{f.harmless=0;G.boss=f;UI.boss(f);Snd.music(LEVEL.bossMusic)})},
  down(){const s=G.save;s.ruined++;G.bolts.length=0;UI.boss(null);Snd.music(null);Bark.clear();G.hero.inv=9999;G.snuffed=0;for(const f of G.foes)if(!f.boss&&!f.dead)killFoe(f);
    after(64,()=>Snd.music('dusk'));after(150,()=>{UI.talk(V3.end,()=>{s.done=1;Save.write();G.items.push({k:'cat7',x:G.hero.x+26,y:G.arena.y*T,t:0});G.hero.kneel=9999;Snd.meow('m_late');Snd.play('bell');after(130,()=>{Snd.music('victory');UI.results()})})})},
  // a storm outside the windows: now and then the whole house shows itself
  weather(){if(G.light)G.light--;if(--G.storm<=0&&!G.cut){G.storm=rnd(620,1300);G.light=calm?0:34;after(24,()=>{Snd.hiss(700,40,2.2,{v:.42});Snd.tone(70,24,1.7,{type:'sine',v:.5})})}},
};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;

// ---- the dark
let dkc=null,HOLE=null;
function drawDark(g){const V=G.view,c=G.cam,w=Math.ceil(V/2),h=VH/2,p=G.hero;if(!p)return;if(!dkc||dkc.width!==w){dkc=document.createElement('canvas');dkc.width=w;dkc.height=h}
  if(!HOLE){HOLE=document.createElement('canvas');HOLE.width=HOLE.height=128;const q=HOLE.getContext('2d'),r=q.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.38,'rgba(255,255,255,.82)');r.addColorStop(.72,'rgba(255,255,255,.28)');r.addColorStop(1,'rgba(255,255,255,0)');q.fillStyle=r;q.fillRect(0,0,128,128)}
  const L=G.light||0,fl=L>26?1:L>20?.25:L>10?.8:L/14,q=dkc.getContext('2d');q.globalCompositeOperation='source-over';q.globalAlpha=1;q.clearRect(0,0,w,h);q.fillStyle=`rgba(3,1,9,${LEVEL.dark*(1-fl*.72)})`;q.fillRect(0,0,w,h);q.globalCompositeOperation='destination-out';
  const hole=(x,y,r,a=1)=>{const X=(x-c.x)/2,Y=(y-c.y)/2;if(X<-r/2||X>w+r/2||Y<-r/2||Y>h+r/2)return;q.globalAlpha=a;q.drawImage(HOLE,X-r/2,Y-r/2,r,r)},fk=k=>1+Math.sin(G.t*.13+k)*.04+Math.sin(G.t*.41+k*2)*.03,A=G.arena;
  hole(p.x,p.y-26,G.snuffed?66:88,.94);
  for(const[f,x,y]of LEVEL.decor)if(f===2&&!(G.snuffed&&A&&x>=A.x0&&x<=A.x1))hole(x*T+8,y*T-70,118*fk(x));
  LEVEL.sanctums.forEach(s=>hole(s.x*T+8,s.y*T-36,96*fk(s.x)));
  for(const f of G.foes){if(f.dead||f.ghost)continue;if(f.k==='choir')hole(f.x+f.face*12,f.y-34,66*fk(f.hx));if(f.k==='countess'&&f.a>.3)hole(f.x,f.y-78,(G.snuffed?70:104)*fk(1),f.a);if(f.foul)hole(f.x,f.y-f.h/2,54,.8)}
  for(const b of G.shots)hole(b.x,b.y,b.k==='weight'?96:58);for(const b of G.bolts)hole(b.x,b.k==='bolt'?b.y-80:b.y,b.k==='bolt'?b.t>=b.tell?170:40:34,.8);
  for(const d of G.decals)hole(d.x,d.y,(d.floor?62:48)*d.s*clamp(d.t/STAIN_MELT,0,1),.9);for(const u of G.puddles)hole(u.x,u.y-4,44*Math.min(1,u.t/60),.7);
  for(const u of G.items)if(u.k!=='urn')hole(u.x,u.y-10,u.k==='cat'||u.k==='cat7'?34:44,.75);for(const m of G.movers)hole(m.x,m.y,46,.8);for(const m of G.motes)hole(m.x,m.y,13,.7);
  const s=G.sup;if(s&&s.k==='sling'&&s.len)for(let i=0;i<=s.len;i+=44)hole(s.x+s.dx*i,s.y+s.dy*i,112);for(const t of G.tides)hole(t.x,t.y-24,170);if(G.mono)hole(G.mono.x,G.mono.y,190);if(G.reck)hole(p.x,p.y-26,G.reck.t>196?700:200);if(G.rain)for(const d of G.rain)hole(d.x,d.y,54,.6);
  g.drawImage(dkc,0,0,V,VH);if(fl>.05){g.fillStyle=`rgba(170,180,255,${fl*.1})`;g.fillRect(0,0,V,VH)}
  // what the light does not reach still looks back
  for(const f of G.foes){if(f.dead||f.ghost||f.k==='choir'||f.boss&&f.k!=='countess'||!onScreen(f)||f.a<.2&&f.k!=='countess')continue;if((G.t+f.hx|0)%190<7)continue;const y=f.y-f.h*(f.k==='bat'?.6:f.k==='attendant'?.82:.86)-c.y,x=f.x+f.face*(f.k==='bat'?4:6)-c.x;g.fillStyle='rgba(255,40,50,.85)';g.fillRect(x-2.4,y,1.6,1.4);g.fillRect(x+1.2,y,1.6,1.4)}
  for(const u of G.items)if(u.k==='cat'&&onScreen(u)&&(G.t+u.i*47)%230>8){g.fillStyle='rgba(200,255,120,.9)';g.fillRect(u.x-c.x-2.6,u.y-c.y-15,1.7,1.5);g.fillRect(u.x-c.x+1.2,u.y-c.y-15,1.7,1.5)}}

// ---- the Countess Cloaca. Spotless for four hundred years, and it is all she has.
function makeCountess(x,y){const A=G.arena,f={k:'countess',name:'COUNTESS CLOACA',boss:1,x,y,w:26,h:78,vx:0,vy:0,face:-1,hp:2700,max:2700,dmg:12,soil:0,soilMax:400,foul:0,flash:0,t:0,st:'stand',a:1,phase:1,seq:0,harmless:0,hx:0,anim:0},floor=y;
  const go=s=>{f.st=s;f.t=0},X=v=>clamp(v,A.x0*T+34,(A.x1+1)*T-34),k=()=>f.phase===3?.7:f.phase===2?.85:1;
  f.onFoul=()=>{f.a=1;f.ghost=0;f.vx=0;f.y=floor;go('stained');Snd.play('roar');mercy(f);Bark.say([['countess','My hem. You have reached my hem.','c2']])};
  f.onDeath=()=>{f.ghost=1;f.a=1;f.y=floor;go('ruined');Vespers.down()};
  const next=()=>{const L=f.phase===1?['keys','waltz','slash','moon','keys','lunge']:f.phase===2?['choir','waltz','keys','lunge','moon','slash']:['keys','lunge','waltz','moon','choir','lunge','keys'];f.next=L[f.seq++%L.length];go(f.next==='keys'||f.next==='moon'||Math.random()<.45?'mist':f.next)};
  const note=(yy,d,v,ph)=>G.bolts.push({k:'orb',x:f.x+d*24,y:yy,vx:d*v,vy:0,wave:ph,y0:yy,r:6,dmg:10,life:230});
  f.step=()=>{const p=G.hero,q=k(),turn=()=>f.face=sgn(p.x-f.x);
    if(f.phase===1&&f.hp<f.max*.58&&f.st!=='stained'){f.phase=2;f.a=1;f.ghost=0;f.harmless=0;go('snuff')}
    if(f.phase===2&&f.hp<f.max*.26)f.phase=3;
    switch(f.st){
      case'stand':turn();if(!G.cut&&f.t>34*q)next();return;
      case'snuff':f.vx=0;turn();if(f.t===8)Bark.say([['countess','Out, candles. He may at least smell his way.','c5']]);if(f.t===70){G.snuffed=1;Snd.hiss(1800,200,.7,{v:.35});G.light=0;for(const[d,dx,dy]of LEVEL.decor)if(d===2&&dx>=A.x0&&dx<=A.x1)for(let i=0;i<7;i++)part({c:'#8d86a0',r:rnd(1,2.4),x:dx*T+8,y:dy*T-72,vx:rnd(-.4,.4),vy:-rnd(.4,1.1),life:50})}if(f.t>110)next();return;
      case'mist':f.harmless=1;if(f.t===1)Snd.play('tele');f.a=1-f.t/18;if(f.t%3===0)part({sheet:'enemy',i:7+(f.t>>1)%3,x:f.x+rnd(-16,16),y:f.y-rnd(20,70),vx:rnd(-3,3),vy:rnd(-2.6,.4),life:26,s:.42,mid:1,fade:1,flip:Math.random()<.5});
        if(f.t>=18){f.ghost=1;f.a=0;if(f.t>=18+16*q){const s=p.x-A.x0*T>(A.x1-A.x0)*T/2?-1:1;f.x=X(f.next==='lunge'||f.next==='slash'?p.x-(p.face||1)*70:p.x+s*rnd(170,230));f.y=floor;turn();go('form')}}return;
      case'form':f.a=f.t/12;if(f.t>=12){f.a=1;f.ghost=0;f.harmless=0;go(f.next)}return;
      case'keys':turn();{const e=Math.round(26*q),g2=Math.round(9*q),n=f.t-e,cnt=f.phase===1?10:14;if(n>=0&&n%g2===0&&n/g2<cnt){const i=n/g2,lane=[0,1,2,3,4,3,2,1][i%8];note(floor-14-lane*15,f.face,2.7+f.phase*.25,i*.7);if(f.phase===3)note(floor-14-(4-lane)*15,f.face,2.7,i*.7+3);Snd.key(lane+(i>>3)*2)}if(f.t>e+cnt*g2+34*q)next()}return;
      case'waltz':if(f.t<26*q){turn();f.vx=0}else{if(f.t===Math.ceil(26*q)){f.vx=f.face*5;Snd.play('dash')}f.anim+=.2;f.x+=f.vx;if(f.x!==X(f.x)){f.x=X(f.x);f.vx*=-1;f.face*=-1;f.turns=(f.turns||0)+1;Snd.play('dash')}if(f.t%5===0)part({c:'rgba(190,170,210,.6)',r:rnd(1,2.6),x:f.x-f.face*26,y:floor-rnd(0,8),vy:-.4,life:22});if(f.t>(f.phase===1?96:140)){f.vx=0;next()}}return;
      case'slash':if(f.t<20*q)turn();if(f.t===Math.round(22*q)){Snd.play('dash');if((p.x-f.x)*f.face>-12&&Math.abs(p.x-f.x)<74&&p.y>f.y-64)hurtHero(15,f.x);wave(f.x+f.face*30,floor,f.face,3.8)}if(f.t>52*q)next();return;
      case'lunge':if(f.t<24*q){turn();f.vx=0}else{if(f.t===Math.ceil(24*q)){f.vx=f.face*7.4;Snd.play('throw')}f.x=X(f.x+f.vx);f.vx*=.94}if(f.t>60*q){f.vx=0;next()}return;
      case'moon':turn();if(f.t%Math.round(20*q)===1&&f.t<(f.phase===3?130:90))G.bolts.push({k:'bolt',x:clamp(p.x+p.vx*14,A.x0*T+10,(A.x1+1)*T-10),y:floor,vx:0,vy:0,r:14,dmg:12,tell:44,life:64});if(f.t>132)next();return;
      case'choir':turn();if(f.t===20){Bark.say([['countess','Sing, my darlings. From the beginning.','c9']]);for(const s of[-1,1])if(G.foes.filter(o=>o.k==='choir'&&!o.dead).length<Diff().choir){const o=makeFoe(['choir',0,0]);o.x=X(f.x+s*90);o.y=floor-60;o.st='fly';G.foes.push(o);gas(o.x,o.y-20,.8)}}if(f.t>74)next();return;
      case'stained':f.vx=0;if(f.t%18===0)gas(f.x,f.y-24,.55);if(f.t>126&&!f.foul)next();return;
    }};
  f.draw=g=>{if(f.a<=0)return;const i={stand:0,snuff:4,mist:6,form:6,keys:3,waltz:1+((f.anim|0)&1),slash:f.t<22*k()?4:8,lunge:f.t<24*k()?3:7,moon:5,choir:4,stained:f.t<34?9:10,ruined:f.t<60?10:11}[f.st];const tell=(f.st==='slash'&&f.t<22*k())||(f.st==='lunge'&&f.t<24*k())||(f.st==='waltz'&&f.t<26*k());
    const gap=f.st==='waltz'&&f.t>=26*k()?12+Math.floor(f.anim*.9)%4:f.st==='lunge'&&i===3?16:f.st==='stained'&&f.t>=34&&f.t<84?17:-1;
    spr(g,gap<0?'countess':'gaps',gap<0?i:gap,f.x+(tell?Math.sin(G.t*1.7):0),f.y+1+(['keys','moon','choir','snuff'].includes(f.st)?Math.sin(G.t*.08)*2-3:0),{flip:f.face>0,a:f.a,flash:f.flash>1?'rgba(255,255,255,.6)':tell&&G.t%8<4?'rgba(255,60,60,.35)':null,soil:f.soil/f.soilMax})};
  return f}
