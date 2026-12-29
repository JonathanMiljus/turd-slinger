// CHAPTER IV: The Pass of Held Breath. He is walking nine hundred cats to Bubastis and the mountain is in the way.
// Dug by digDepth() from the plan below, then the sky is opened over it. What is his own here: the herd that follows him, the cold, cats in ice,
// still air that freezes his shots into ledges, a kitten that only comes out for a man who stops, and the Abdominable Snowman.
const SPOTS=[8,10,9,6,8];   // only for the map: the cats themselves are CATS[4] in js/cats.js
const HOLD=210;             // how long he has to stand still for the kitten, in ticks
const PASS={id:4,music:'pass',bossMusic:'snowman',name:'The Pass of Held Breath',seed:3,depth:7,open:1,snow:1,look:{back:'pass',pal:['rgba(64,92,170,.36)','#f4faff','#d5e6fb','#e4f1ff'],props:[4,5,4]},
  pool:['breathless','snowling','breathless','bat','snowling'],boss:'snowman',strays:5,spots:SPOTS,ice:14,carved:['He who hesitates is preserved.','Breathe in. Keep it in.','Do not lick the gate.'],
  plan1:['hall','still','cliff','vault','down','tunnel'],plan2:['ambush','cart','climb','gallery','still']};
const V4={
  open:[['','He knows one place that would take nine hundred cats. The road to it goes over the mountains.'],[S,'Nobody wander off.'],['','They wander off.',0,'wander'],[S,'Mr. Meow Meow. You’re in charge.',0,'wander'],
    ['meow','The other cats believe Mr. Meow Meow is a lady. It is the coat.','m_offended',0,'worse'],['','His mother is one of them.','sansa','mother'],[S,'Mister.',0,'mother'],['meow','One calico in three thousand is male. He is tired of explaining it.','m_sigh'],
    ['','The outhouse by the road clears its throat.','gas','privy'],['dook','My son.',0,'privy'],[S,'Dookmeister Flatulous.'],['','He says it the way other men say grace.'],
    ['dook','You are bringing me cats.'],[S,'A few.'],['dook','I can hear nine hundred.'],[S,'A few more than that.'],['dook','The temple has not held so many since the pharaohs. Come. But mind the pass. Nothing moves up there.'],[S,'I’ll see to it.'],['dook','Patience, my son. Never force what must come naturally.']],
  rider:[['','A rider in a red cape is waiting on the ridge. There is something gold on his breastplate. It has wings.'],['','He looks at the cats for a long time. He touches his hat to Mr. Meow Meow. “Madam.”','m_growl','hat'],[S,'Mister.',0,'hat'],['','The rider turns his horse and is gone.',0,'go'],[S,'Rude.']],
  mid:[['dook','You are near the white castle. Its king has held his stomach in for a thousand winters.'],[S,'That’s not healthy.'],['dook','It is magnificent. It is not healthy.'],[S,'What does he want?'],['dook','What does anyone want, my son? To be held.'],[S,'I meant from me.'],['','The outhouse has nothing further.']],
  meet:[['snowman','Stop there. Look at me. Take your time.'],[S,'I’m just passing through.'],['snowman','Nothing passes here. Nothing has passed in a thousand winters.'],[S,'I can tell.'],
    ['snowman','Twenty-four abdominals, magician. I have counted them every night. There was nothing else to do.'],[S,'You froze the cats.'],['snowman','I only wished to hold one. They stop moving when I hold them. Every time.',0,'hold','soft'],
    ['','There is a kitten in his hand. It is very still.',0,'hold'],[S,'Put the cat down.',0,'clutch'],['snowman','I have held this for a thousand winters. I do not know how to stop.',0,'talk'],[S,'Let it go.',0,'set']],
  end:[['snowman','Oh.',0,0,'relief'],['','He lets it out. All of it. It takes some time.'],['snowman','So that is what it looks like.',0,'half','relief'],[S,'It looks fine.',0,'half'],['','He is melting. What is left is mostly one hand, and the kitten in it has started to move.',0,'h1'],
    ['snowman','It is making a sound. What does it mean?','snowball','h2','soft'],[S,'It means you can go.',0,'h2'],['snowman','It is warm.','purr','h3','relief'],['','All over the castle the ice lets go. Cats fall out of it, alive and furious.',0,'fall'],['meow','They look around for somebody in charge. They call him ma’am.','m_maam','fall','worse'],[S,'He’s a mister.'],
    [S,'Mr. Meow Meow. Count them.'],['meow','Mr. Meow Meow is asleep in the crown.','m_snore','crown','asleep'],[S,'I’ll count them.',0,'crown']],
  brothers:[['dracenstein','I went this morning, Frankula. And the morning before. I have become ordinary.'],['frankula','I am proud of you, brother.'],['dracenstein','I was magnificent once. I was a sealed room.'],['frankula','You were very uncomfortable, Dracenstein.'],
    ['','Somebody behind them has been sitting very still for a very long time.',0,'still'],['voice','I can teach you to stop.',0,'still']],
};
const Pass={
  // everyone he has saved so far, in every chapter on this device, walks behind him
  fresh(){const c=Save.load(3)||Save.load(2)||Save.load(1),n=ch=>Save.load(ch)||{},s=Object.assign(Save.fresh(),{ch:4,spatter:1,gas:1,weight:1,strays:0,ruined:0,heard:0,mid:0,rider:0});for(const q of SPELLS)s.xp[q.id]=Math.max(EVOLVE[1],c&&c.xp[q.id]||0);
    s.vials=(1<<Math.max(3,c?Math.min(5,bits(c.vials)):3))-1;s.herd=901+bits((n(1).cats|0)&63)+(n(2).strays|0)+bits(n(3).cats|0);return s},
  count:(s=G.save)=>s.ch===9?1+bits(s.cats):s.ch===8&&s.dawn?s.cats&1:s.herd+bits(s.cats), // the morning after there is one, if he has waited for it
  start(s,fresh){G.time=s.time||0;G.seen=new Set(s.seen||[]);if(fresh)Save.wipe();G.mode='play';UI.show(null);Snd.duck(1);this.load();reset();Descent.beaten=0;G.fade=40;Snd.music(tune('stage'));Save.write();
    if(s.heard)UI.card('Chapter IV',LEVEL.name);else opening(V4.open,()=>{s.heard=1;Save.write();UI.card('Chapter IV',LEVEL.name)})},
  load(){const d=digDepth(PASS.seed,PASS.depth,PASS);useLevel(d.def,d.tiles);G.hinted={};G.mile=Math.floor(G.save.ruined/25);Object.assign(G.zoneMix,{road:0,sewer:0,lab:0,deep:1});Descent.paint();G.curtain=0},
  // after every reset: new line of cats, no ice in the air, and the strays still where they froze
  reset(){this.calm=0;for(const c of[MEOW,SANSA,IZZY,MAPLE,LOUIS,ABBY,TOM,JERRY,MUFFIN,FREDDY])Ledger.meet(c.n);this.trail=[];this.moved=0;this.wash=0;this.washed=null;this.yell=0;this.next=G.t+900;this.gone=0;this.riding=0;this.line=Array.from({length:HERD.length+1},(_,i)=>({x:G.hero.x-14-i*13,y:G.hero.y,a:i*2.3,face:1,t:i*37,go:0}));G.hero.chill=0;G.hero.ice=0;G.wind=null},
  check(){const s=G.save,p=G.hero,r=LEVEL.rider;if(r&&!s.rider&&p.ground&&p.x>r.trigger*T&&p.x<(r.x+3)*T){s.rider=this.riding=1;p.face=1;UI.talk(V4.rider,()=>{this.gone=this.gone||1;Save.write()});return true}
    if(!s.mid&&G.near===1&&p.ground){s.mid=1;UI.talk(V4.mid,()=>Save.write());return true}},
  boss(A){Story.enter(A);const f=makeSnowman((A.x1-7)*T,A.y*T);f.harmless=1;G.foes=G.foes.filter(q=>!(q.x>A.x0*T-40&&q.x<A.x1*T+40));G.foes.push(f);UI.talk(V4.meet,()=>{f.harmless=0;G.boss=f;UI.boss(f);UI.bossName(f.name+' · '+ABS);Snd.music(tune('boss'))})},
  down(){const s=G.save;s.ruined++;G.bolts.length=0;G.wind=null;UI.boss(null);Snd.music(null);Bark.clear();G.hero.inv=9999;G.hero.chill=G.hero.ice=0;for(const f of G.foes)if(!f.boss&&!f.dead)killFoe(f);
    after(64,()=>Snd.music('pass'));after(130,()=>{UI.talk(V4.end,()=>{s.done=1;s.herd+=12;Save.write();Snd.play('bell');Snd.meow('m_count');Ledger.meet('Snowball');G.hero.kneel=9999;after(80,()=>{G.curtain=1;Snd.music('omen');UI.card('Elsewhere','');after(110,()=>UI.talk(V4.brothers,()=>{Snd.music('victory');UI.results()}))})})})},

  // ---- every tick
  step(){const p=G.hero;if(p.dead)return;this.herd();this.still();this.thaw();this.kitten();this.cold();if(Show.is('go')&&!this.gone){this.gone=1;Snd.play('stomp')}if(this.gone&&this.gone<130){this.gone++;if(this.gone%16===0&&this.gone<90)Snd.play('step')}this.mother();this.loud();this.mutter();
    for(const m of G.movers)if(m.ice){m.life--;if(m.life<=0){m.gone=1;this.shards(m.x,m.y+4,7)}}if(G.movers.some(m=>m.gone))G.movers=G.movers.filter(m=>!m.gone)},
  shards(x,y,n){for(let i=0;i<n;i++)part({c:['#e9f6ff','#9fd0f0','#c9e6fb'][i%3],r:rnd(1,2.8),x:x+rnd(-12,12),y:y+rnd(-4,4),vx:rnd(-2,2),vy:rnd(-2.6,.4),g:.2,life:rnd(18,34),sq:1});Snd.tap('china')},
  // his shots stop in still air, and stay there long enough to stand on
  ledge(b){const w=b.k==='weight'?66:38,o=G.movers.find(m=>m.ice&&Math.abs(m.x-b.x)<w*.7&&Math.abs(m.y-b.y)<16);if(o){o.life=Math.max(o.life,330);return}
    const L=G.movers.filter(m=>m.ice);if(L.length>4)L[0].life=1;G.movers.push({ice:1,x:b.x,x0:b.x,y:b.y,w,rx:0,p:1,dx:0,life:330,s:rnd(0,9)});this.shards(b.x,b.y,5);Snd.tone(1500,2600,.16,{type:'sine',v:.12})},
  still(){const Z=LEVEL.still||[],w=G.wind;if(!Z.length&&!w)return;for(const b of G.shots){if(b.life<=0||b.k==='chunk')continue;const z=Z.some(q=>b.x>q.x*T&&b.x<(q.x+q.w)*T&&b.y>q.y*T&&b.y<(q.y+q.h)*T);
      if(z&&(b.age=(b.age||0)+1)>3||w&&b.y<w.y-26&&(b.x-w.x)*w.d>20&&(b.x-w.x)*w.d<250&&b.y>w.y-150){this.ledge(b);b.life=0;b.dead=1}}G.shots=G.shots.filter(b=>!b.dead)},
  // cats in ice: anything hot enough gets them out
  thaw(){const u=G.sup;for(const c of G.items){if(c.k!=='cat'||!(c.ice>0))continue;let d=0;const y=c.y-14;for(const b of G.shots)if(!b.dead&&Math.abs(b.x-c.x)<20&&Math.abs(b.y-y)<22){d+=b.k==='weight'?3:1;b.dead=1;splat(b.x,b.y,4)}
      if(u&&u.k==='sling'&&u.len){const q=clamp((c.x-u.x)*u.dx+(y-u.y)*u.dy,0,u.len);if(Math.hypot(u.x+u.dx*q-c.x,u.y+u.dy*q-y)<26)d=9}if(G.tides.some(w=>Math.abs(w.x-c.x)<30&&Math.abs(w.y-c.y)<50)||G.rain&&onScreen(c))d=9;
      if(!d)continue;c.ice-=d;this.shards(c.x,y,4+d);gas(c.x,y,.6);if(c.ice<=0){c.ice=0;c.t=0;c.mad=70;c.freed=1;this.shards(c.x,y,18);Snd.meow(Cat.of(c.i).m);Snd.play('stone');float(c.x,c.y-34,'Alive and furious','#bfe6ff')}}G.shots=G.shots.filter(b=>!b.dead);for(const c of G.items)if(c.mad)c.mad--},
  // the kitten under the cart. It comes out for a man who has stopped.
  kitten(){const k=G.items.find(q=>q.come&&!q.gone),c=G.items.find(q=>q.shy),p=G.hero;this.calm=0;if(k&&Math.abs(p.x-k.x)<200)k.x+=sgn(p.x-k.x)*.7;if(!c||c.gone)return;const near=Math.abs(p.x-c.x)<62&&Math.abs(p.y-c.y)<26&&!G.arena;
    if(near&&!c.told){c.told=1;if(LEVEL.house)UI.say('A kitten, under the bed. It will not come out for a man in a hurry. Let go of everything.');else if(!LEVEL.temple)UI.tell('A kitten, under the cart. It will not come out for a man in a hurry. Let go of everything.')}
    const busy=In.fire||In.cast||Math.abs(In.x)>.3||Math.abs(In.y)>.3||Math.abs(p.vx)>.3||!p.ground||p.dash||p.cast;
    if(!near||busy){if(c.calm>40&&near&&!LEVEL.temple){UI.tell('It goes back in.');Snd.tone(900,500,.12,{type:'triangle',v:.1})}c.calm=0;return}
    c.calm=(c.calm||0)+1;this.calm=1;p.face=sgn(c.x-p.x)||1;if(c.calm>40)p.kneel=3;if(c.calm===60)Snd.duck(.35,.6);
    if(c.calm>=HOLD){c.shy=0;c.come=1;Snd.duck(1,.8);Bark.say([[S,'There you are.','story_slinger_a_7']]);Snd.play('bell')}},
  // the cold gets to him when he stands about. His own filth is the warmest thing on the mountain.
  warm(){const p=G.hero;if(G.near>=0||this.calm||G.sup||G.cut)return 3;if(G.decals.some(d=>Math.hypot(d.x-p.x,d.y-p.y)<34)||G.puddles.some(q=>Math.abs(q.x-p.x)<30&&Math.abs(q.y-p.y)<10))return 2;
    for(const[f,x,y]of LEVEL.decor)if(f===2&&Math.abs(x*T+8-p.x)<54&&Math.abs(y*T-p.y)<70)return 2;return p.cast||Math.abs(p.vx)>1.2||!p.ground||p.dash?1:0},
  cold(){const p=G.hero,w=this.warm();if(p.ice){p.ice--;p.vx*=.6;if(In.edge.jump>0||In.edge.fire>0||In.edge.dash>0){p.ice=Math.max(0,p.ice-9);In.edge.jump=In.edge.fire=In.edge.dash=0;this.shards(p.x,p.y-22,3)}if(!p.ice){this.shards(p.x,p.y-22,16);p.chill=25;p.inv=Math.max(p.inv,40)}return}
    p.chill=clamp((p.chill||0)+[.17,-.35,-1,-2.4][w],0,100);if(p.chill>45&&!G.coldHint&&!G.cut){G.coldHint=1;UI.say('The cold gets in when he stands still. Move, or make something warm.')}
    if(p.chill>=100){p.ice=74;p.vx=0;Snd.tone(2400,500,.5,{type:'sine',v:.2});Snd.play('stone');float(p.x,p.y-58,'FROZEN','#bfe6ff');if(!G.iceHint){G.iceHint=1;UI.say(In.touch?'Tap anything to break out.':'Press anything to break out.')}}
    if(G.t%64===0&&!G.cut)part({c:'rgba(220,238,255,.5)',r:rnd(2,3.4),x:p.x+p.face*9,y:p.y-34,vx:p.face*.35,vy:-.16,life:34,puff:1})},
  // ---- the line behind him. The first one is Mr. Meow Meow. No harm can come to any of them.
  herd(){const p=G.hero,L=this.trail,l=L[L.length-1];if(!l||Math.hypot(p.x-l[0],p.y-l[1])>2.4){L.push([p.x,p.y]);this.moved=G.t;if(L.length>190)L.shift()}
    const on=G.t-this.moved<8;this.line.forEach((f,i)=>{f.t++;const q=L[L.length-1-(9+i*8)];let vx=0;
      if(on&&q){const dx=q[0]-f.x,dy=q[1]-f.y;vx=dx*.22;f.x+=vx;f.y+=dy*.3}else{const j=Math.floor((f.y+1)/T),t=tile(Math.floor(f.x/T),j);if((t===4||t===5)&&p.ground&&!p.dead){f.x+=(p.x-f.x)*.1;f.y+=(p.y-6-f.y)*.16}else if(!(hard(t)||t===2||t===4||t===5||G.movers.some(m=>Math.abs(f.x-m.x)<m.w/2&&Math.abs(f.y-m.y)<4))&&f.y<LH*T)f.y+=3.4;else if(f.y>j*T)f.y=j*T}
      const v=Math.abs(vx);if(v>.25){f.face=sgn(vx);f.a+=Math.min(v,3)/26*6;f.go=10;f.t=i*53}else if(f.go)f.go--})},
  // every half minute or so, for no reason, Abby
  loud(){if(this.yell>0)this.yell--;if(G.cut||G.arena||Bark.cur||Snd.vo||this.wash>0||G.t<(this.next??900))return;this.next=G.t+1500+Math.random()*900;Snd.meow('abby',.75);this.yell=170},
  // stand still long enough and his mother washes him, in front of everybody
  mother(){if(this.wash>0){if(G.t-this.moved<8||G.cut)this.wash=0;else if(--this.wash===88){Snd.meow('m_offended',.7);this.yowl=60}return}if(G.cut||G.arena||Bark.cur||Snd.vo||G.t-this.moved<270||G.t-(this.washed??-9e3)<1500)return;this.washed=G.t;this.said=G.t;this.wash=170;Snd.meow('sansa',.8)},
  // Mr. Meow Meow says what he thinks when nothing happens for a while, and now and then after a super attack
  mutter(){if(this.gag)this.gag--;if(G.cut||G.arena||Bark.cur||Snd.vo||G.t-this.moved<300||G.t-(this.said||-900)<1200)return;this.said=G.t;Snd.meow('m_idle'+(Math.random()*3|0),.8);this.yowl=40},
  sick(){if(G.arena)return;const k=Math.random()*2|0;after(70,()=>{if(!G.arena&&LEVEL.snow){this.gag=52;this.gagk=k;Snd.meow('m_gag'+k)}})},
  // SCATMAN, though nobody has said so yet. He salutes, turns, and is gone
  draw(g){const r=LEVEL.rider,k=this.gone||0;if(r&&k<130&&(!G.save.rider||k||this.riding)){const x=r.x*T+8+Math.max(0,k-8)*2.7,a=1-clamp((k-70)/60,0,1),i=k>8?2+(k>>2)%4:k||Show.is('hat')?1:0;spr(g,'scat',i,x,r.y*T+2-(k>8?Math.abs(Math.sin(k*.2))*3:0),{a});if(k<9)glow(g,x-2,r.y*T-44,16,'rgba(255,205,90,.8)',.45+Math.sin(G.t*.09)*.15)}
    const c=LEVEL.cart;if(c&&!LEVEL.lag&&!LEVEL.city&&!LEVEL.temple){const w=LEVEL.ring&&IMG.atlas7;spr(g,w?'lag':'herd',w?7:16,c.x*T+8,c.y*T+3,{s:w?1.15:1.25})}
    const z=LEVEL.still||[];for(const q of z){const X=q.x*T,Y=q.y*T,W=q.w*T,H=q.h*T;if(X>G.cam.x+G.view||X+W<G.cam.x)continue;const s=g.createLinearGradient(X,0,X+W,0);s.addColorStop(0,'rgba(190,226,255,0)');s.addColorStop(.5,'rgba(190,226,255,.17)');s.addColorStop(1,'rgba(190,226,255,0)');g.fillStyle=s;g.fillRect(X,Y,W,H);
      for(let i=0;i<16;i++){g.fillStyle='rgba(235,247,255,.75)';g.fillRect(X+(i*53%97)/97*W,Y+(i*71%89)/89*H,1.4,1.4)}} // the snow hangs there and does not fall
    const m=LEVEL.smear;if(m)for(let x=Math.max(m.x0*T,G.cam.x-10);x<Math.min(m.x1*T,G.cam.x+G.view+10);x+=5){const h=2.4+Math.sin(x*.21)*1.2;g.fillStyle='#3a210b';g.fillRect(x,m.y*T-h,5,h+1);g.fillStyle='rgba(190,140,60,.35)';g.fillRect(x,m.y*T-h,5,1)}
    if(G.arena)this.dim=Math.max(0,(this.dim??1)-.06);else this.dim=Math.min(1,(this.dim??1)+.05);if(this.dim>0)for(let i=this.line.length-1;i>=0;i--){const f=this.line[i],q=i===HERD.length?LITTLE:HERD[i];if(i===HERD.length&&!G.save.done&&LEVEL.id===4||LEVEL.ring&&i>Arena.left()||LEVEL.temple&&Temple.home())continue;let x=f.x,run=f.go>0,flip=f.face>0;
      if(i&&Show.is('wander')){const d=i%2?1:-1;this.off=(this.off||0)+(i===1?1:0);x+=d*Math.min(this.off,170)*(.35+i%4*.22);run=true;flip=d>0}else if(i===1&&this.off)this.off=Math.max(0,this.off-6);
      if(Math.abs(x-G.cam.x-G.view/2)>G.view/2+30)continue;const o={flip,a:this.dim},n=Math.floor(f.a+i+(Show.is('wander')?G.t*.16:0));
      if(!i){if(this.gag&&!run)spr(g,'mix',this.gagk?8:this.gag>26?9:8,x,f.y+1,o);else if(this.yowl>0&&!run){this.yowl--;spr(g,'mix',6,x,f.y+1,o)}else spr(g,'calico',run?Math.floor(f.a)%6:f.t<70?7:f.t<300?8:f.t<520?9:10,x,f.y+1,o)}
      else if(run)spr(g,q.w[0],q.w[1]+n%(q.n||6),x,f.y+1,{...o,s:q.s||1});else if(i===1&&this.wash>0){const m=this.line[0],d=sgn(m.face)*Math.min(1,(170-this.wash)/16);spr(g,'sansa',this.wash%64>34?7:9,x+(m.x-m.face*17-x)*Math.abs(d),m.y+1,{...o,flip:m.face>0})}
      else if(q.c===ABBY&&this.line[i-1].t>1100)spr(g,'royal',this.yell>0?16:17,this.line[i-1].x,this.line[i-1].y-13+Math.sin(this.line[i-1].t*.07)*.5,o)
      else if(q.c===ABBY&&this.yell>0)spr(g,'royal',16,x+Math.sin(G.t*1.9)*.8,f.y+1,o)
      else if(q.c.idle)spr(g,q.c.s,f.t>1500?q.c.sleep:q.c.idle[Math.floor(f.t/160)%q.c.idle.length],x,f.y+1,{...o,sy:1+Math.sin(f.t*.07)*.02});else Cat.draw(g,q.c,f.t>1100?'sleep':f.t%600>420?'own':'sit',x,f.y+1,{...o,sy:1+Math.sin(f.t*.07)*.02})}},
  // a cat that is not simply sitting there
  cat(g,u){const c=Cat.of(u.i),L=G.hero.x>u.x;if(LEVEL.house&&u.ice>0)return true;if(u.ice>0){const[sh,i]=[['herd',12],['herd',13],['herd',14],['herd',14],['mix',0],['mix',1]][u.i];spr(g,sh,i,u.x,u.y+1,{flip:L,flash:u.ice<3?'rgba(255,255,255,.18)':null});glow(g,u.x,u.y-14,26,'rgba(130,200,255,.6)',.3+Math.sin(u.t*.05)*.08);return true}
    if(LEVEL.temple&&u.i===0){const k=clamp((u.calm||0)/HOLD,0,1);if(u.shy&&k>0){g.strokeStyle='rgba(255,224,138,.8)';g.lineWidth=1.6;g.beginPath();g.arc(u.x+22,u.y-46,6,-1.57,-1.57+6.283*k);g.stroke()}return true} // drawn by Temple.after(), behind a leg
    if(u.shy){const k=clamp((u.calm||0)/HOLD,0,1);g.fillStyle='rgba(4,3,8,.85)';g.beginPath();g.ellipse(u.x,u.y-5,17,6,0,0,7);g.fill();if(k>.35)Cat.draw(g,c,'own',u.x-14*sgn(u.x-G.hero.x)*(k-.35),u.y+1,{flip:L,a:Math.min(1,(k-.35)*3)});else if((G.t+31)%170>7){g.fillStyle='rgba(200,255,120,.95)';g.fillRect(u.x-3.2,u.y-7,1.8,1.6);g.fillRect(u.x+1.4,u.y-7,1.8,1.6)}
      if(k>0){g.strokeStyle='rgba(255,224,138,.8)';g.lineWidth=1.6;g.beginPath();g.arc(u.x,u.y-46,6,-1.57,-1.57+6.283*k);g.stroke()}return true}
    if(u.mad){Cat.draw(g,c,'own',u.x+Math.sin(G.t*2.3)*1.6,u.y+1,{flip:L});return true}
    if(u.come){Cat.draw(g,c,'sit',u.x,u.y+1,{flip:L});return true}},
  ice(g,m){const a=m.life<60&&m.life%8<4?.5:.95,x=m.x-m.w/2;g.save();g.globalAlpha=a;g.fillStyle='#7fb9e6';g.beginPath();g.moveTo(x,m.y);g.lineTo(x+m.w,m.y);g.lineTo(x+m.w-1,m.y+8);for(let i=6;i>0;i--){const q=x+m.w*(i-.5)/6;g.lineTo(q,m.y+10+(i*37+m.s*9|0)%9);g.lineTo(x+m.w*(i-1)/6+1,m.y+7)}g.closePath();g.fill();g.fillStyle='rgba(214,238,255,.55)';g.fillRect(x+2,m.y+2,m.w-4,2);g.fillStyle='rgba(90,53,18,.8)';g.beginPath();g.ellipse(m.x,m.y+5,m.w*.24,2.4,0,0,7);g.fill();g.fillStyle='#f2fbff';g.fillRect(x,m.y-1,m.w,2);g.restore()},
  // over everything: falling snow, frost at the edges of the glass, the block he is standing in
  over(g){const V=G.view,c=G.cam,p=G.hero;for(let i=0;i<70;i++){const z=.5+(i%5)*.22,x=((i*137.5-G.t*(.5+z*.7)-c.x*z*.8)%(V+20)+V+20)%(V+20)-10,y=((i*61.3+G.t*(.6+z*.8)-c.y*z*.8)%(VH+20)+VH+20)%(VH+20)-10;g.fillStyle=`rgba(232,243,255,${.25+z*.4})`;g.fillRect(x,y,z*1.7,z*1.7)}
    if(p&&p.chill>8){const k=p.chill/100,q=g.createRadialGradient(V/2,VH/2,VH*(.75-.3*k),V/2,VH/2,V*.62);q.addColorStop(0,'rgba(190,226,255,0)');q.addColorStop(1,`rgba(205,234,255,${.75*k})`);g.fillStyle=q;g.fillRect(0,0,V,VH)}
    if(p&&p.ice){const x=p.x-c.x+Math.sin(G.t*1.9)*(p.ice<30?1.4:0),y=p.y-c.y;g.save();g.fillStyle='rgba(150,208,250,.55)';g.strokeStyle='#eefaff';g.lineWidth=1.4;g.beginPath();for(const[a,b]of[[-15,0],[-18,-26],[-11,-47],[4,-51],[15,-43],[18,-18],[14,0]])g.lineTo(x+a,y+b);g.closePath();g.fill();g.stroke();g.beginPath();g.moveTo(x-9,y-40);g.lineTo(x-3,y-22);g.moveTo(x+8,y-36);g.lineTo(x+3,y-12);g.stroke();g.restore()}
    this.curtain(g)},
  // the brothers, somewhere else, in the dark
  curtain(g){const V=G.view;if(G.curtain){g.fillStyle='rgba(4,2,10,.96)';g.fillRect(0,0,V,VH);if(G.cut){const X=V/2,Y=166,q=this.hush=clamp((this.hush||0)+(Show.is('still')?.012:-.02),0,1),t=G.t,who=G.cut.lines[G.cut.i]&&G.cut.lines[G.cut.i][0];glow(g,X,Y-70,170,'rgba(70,60,130,.7)',.5);g.fillStyle='rgba(120,30,40,.35)';g.fillRect(0,Y,V,1);
      spr(g,'gaps',11,X,Y-8,{s:1.18,flash:`rgba(5,3,14,${.94-q*.24})`});if(q>.2)glow(g,X,Y-60,70,'rgba(190,30,50,.6)',.35*q);
      spr(g,'gaps',9,X-86,Y,{flip:true,sy:1+Math.sin(t*.04)*.006,flash:`rgba(6,4,18,${who==='dracenstein'?.35:.62})`});spr(g,'gaps',10,X+84,Y,{sy:1+Math.sin(t*.05)*.01,flash:`rgba(6,4,18,${who==='frankula'?.35:.62})`})}}},
};
// breath, snowballs and icicles. A bolt with its own step() looks after itself, see boltStep().
const chillHero=n=>{const p=G.hero;if(LEVEL.id===4&&!p.inv)p.chill=Math.min(100,(p.chill||0)+n)};
const touches=(b,r,h=0)=>{const p=G.hero;return Math.abs(p.x-b.x)<p.w/2+r&&b.y+h>p.y-p.h-r&&b.y-h<p.y+r};
const breath=(x,y,vx,vy,o={})=>G.bolts.push({k:'frost',x,y,vx,vy,r:7,dmg:o.dmg||6,life:o.life||46,age:0,s:o.s||1,step(b){b.age++;b.vx*=.985;b.x+=b.vx;b.y+=b.vy;if(solidAt(b.x,b.y))return true;if(touches(b,6*b.s)&&(!G.hero.inv||G.hero.dash&&!G.hero.saved)){chillHero(16);hurtHero(b.dmg,b.x);return true}},
  draw(g,b){g.globalAlpha=Math.min(.8,b.life/20);g.fillStyle='#dff1ff';for(let i=0;i<3;i++){g.beginPath();g.arc(b.x+Math.sin(b.age*.3+i*2)*4*b.s,b.y+Math.cos(b.age*.25+i*2)*3*b.s,(3.4+b.age*.11)*b.s*(1-i*.2),0,7);g.fill()}g.globalAlpha=1}});
const snowball=(x,y,vx,vy,r=9,dmg=11)=>G.bolts.push({k:'snowball',x,y,vx,vy,r,dmg,life:200,step(b){b.vy+=.15;b.x+=b.vx;b.y+=b.vy;let end=solidAt(b.x,b.y+r*.6);if(touches(b,r)&&(!G.hero.inv||G.hero.dash&&!G.hero.saved)){hurtHero(b.dmg,b.x);end=true}if(end){snowBurst(b.x,b.y,14);Snd.play('stomp')}return end},
  draw(g,b){g.save();g.translate(b.x,b.y);g.rotate((200-b.life)*.16);g.fillStyle='#8fb2dc';g.beginPath();g.arc(0,0,r+1,0,7);g.fill();g.fillStyle='#f3f9ff';g.beginPath();g.arc(-1,-1.4,r-1.4,0,7);g.fill();g.fillStyle='#c3d9f2';g.beginPath();g.arc(r*.3,r*.3,r*.34,0,7);g.arc(-r*.4,r*.1,r*.2,0,7);g.fill();g.restore()}});
const icicle=(x,floor,wait=0)=>G.bolts.push({k:'icicle',x,y:floor-212,vx:0,vy:0,dmg:12,life:190,age:-wait,step(b){b.age++;if(b.age<38)return;if(b.age===38)Snd.play('throw');b.vy=Math.min(b.vy+.42,9);b.y+=b.vy;if(touches(b,6,10)&&(!G.hero.inv||G.hero.dash&&!G.hero.saved)){hurtHero(b.dmg,b.x);Pass.shards(b.x,b.y,8);return true}if(b.y>floor-10){Pass.shards(b.x,floor-6,12);return true}},
  draw(g,b){if(b.age<0)return;const w=b.age<38?Math.sin(b.age*1.6)*1.2:0;if(b.age<38){g.fillStyle=`rgba(150,215,255,${.1+b.age/160})`;g.fillRect(b.x-1.5,b.y+16,3,floor-b.y-16)}g.fillStyle='#8cc4ee';g.beginPath();g.moveTo(b.x-7+w,b.y-16);g.lineTo(b.x+7+w,b.y-16);g.lineTo(b.x+w,b.y+18);g.fill();g.fillStyle='#eefaff';g.beginPath();g.moveTo(b.x-4+w,b.y-16);g.lineTo(b.x+w,b.y-16);g.lineTo(b.x-.6+w,b.y+12);g.fill()}});
const snowBurst=(x,y,n)=>{for(let i=0;i<n;i++)part({c:['#ffffff','#dcebfb','#a9c6e8'][i%3],r:rnd(1.2,4.4),x:x+rnd(-5,5),y:y+rnd(-5,5),vx:rnd(-3.4,3.4),vy:rnd(-4.2,.4),g:.2,life:rnd(20,42)})};

// ---- the Abdominable Snowman. Twenty-four abdominals stand between him and the truth.
const ABS=24;
function makeSnowman(x,y){const A=G.arena,f={k:'snowman',name:'THE ABDOMINABLE SNOWMAN',boss:1,x,y,w:46,h:108,vx:0,vy:0,face:-1,hp:3300,max:3300,dmg:13,soil:0,soilMax:460,foul:0,flash:0,t:0,st:'stand',ground:true,anim:0,seq:0,phase:1,abs:ABS,harmless:0,hx:0,low:.28},floor=y;
  const go=s=>{f.st=s;f.t=0},X=v=>clamp(v,A.x0*T+34,(A.x1+1)*T-34),q=()=>f.phase===2?.82:1;
  f.onFoul=()=>{G.wind=null;f.vx=0;if(f.y<floor)f.y=floor;go('stained');Snd.play('roar');mercy(f)};
  f.onDeath=()=>{G.wind=null;f.ghost=1;f.y=floor;f.vx=0;go('melt');Pass.down()};
  const next=()=>{const far=Math.abs(G.hero.x-f.x)>170,L=f.phase===1?['slam','throw','walk','breath','slam','walk','throw']:f.phase===2?['breath','crunch','slam','throw','breath','walk','slam','crunch','throw']:['jump','breath','jump','throw','jump'];let n=L[f.seq++%L.length];if(n==='walk'&&!far)n='slam';go(n);f.hit0=f.hp};
  f.step=()=>{if(f.ghost)return;const p=G.hero,k=q(),turn=()=>f.face=sgn(p.x-f.x),top=f.max*f.low,left=f.phase===3?0:clamp(Math.ceil((f.hp-top)/(f.max-top)*ABS),0,ABS);
    if(left<f.abs){const n=f.abs-left;f.abs=left;snowBurst(f.x+f.face*14,f.y-rnd(44,74),10+n*3);Snd.play('stomp');Snd.tap('china');UI.bossName(`${f.name} · ${left}`);if(left)float(f.x,f.y-f.h-6,left+' left','#e9f6ff');if(left===12||left<12&&!f.half){f.half=1;f.phase=2;Bark.say([['snowman','Twelve. You have taken twelve.','s1']])}}
    if(f.phase!==3&&!f.abs&&f.st!=='stained'){f.phase=3;f.h=100;f.w=58;f.vx=0;G.wind=null;f.y=floor;go('reveal');G.shake=16;Snd.play('boom');Snd.fart('huge',1,.8);snowBurst(f.x+f.face*16,f.y-54,40);UI.bossName(f.name+' · 0');Bark.say([['snowman','Do not look at it.','s3']]);return}
    G.wind=null;
    switch(f.st){
      case'stand':f.vx=0;turn();if(!G.cut&&f.t>(f.phase===3?18:30)*k)next();return;
      case'reveal':if(f.t>110)next();return;
      case'walk':turn();f.x=X(f.x+f.face*1.05/k);f.anim+=1.05/52;{const a=Math.floor(f.anim*2);if(a!==f.foot){f.foot=a;Snd.play('stomp');G.shake=Math.max(G.shake,4);footfall(f.x+f.face*26,f.y,f.face,8,2)}}if(f.t>110||Math.abs(p.x-f.x)<64)go('slam');return;
      case'slam':{const e=Math.round(36*k);if(f.t<e-10)turn();if(f.t===e){Snd.play('boom');G.shake=13;wave(f.x-36,floor,-1,3.3);wave(f.x+36,floor,1,3.3);snowBurst(f.x+f.face*44,floor-6,26);if(Math.abs(p.x-f.x-f.face*40)<40&&p.y>floor-48)hurtHero(19,f.x);for(let i=0;i<(f.phase===2?4:2);i++)icicle(clamp(p.x+(i-1)*62+rnd(-14,14),A.x0*T+14,(A.x1+1)*T-14),floor,i*9)}if(f.t>e+36)go('stand')}return;
      case'throw':{const e=Math.round(30*k),n=f.phase===3?2:f.phase+1;if(f.t<e)turn();if(f.t>=e&&(f.t-e)%18===0&&(f.t-e)/18<n){const d=p.x-f.x,tm=50;snowball(f.x+f.face*22,f.y-96,clamp(d/tm+rnd(-.3,.3),-5.4,5.4),-1.6-(f.t-e)/18*.7,10,11);Snd.play('throw')}if(f.t>e+18*n+20)go('stand')}return;
      case'breath':{const e=Math.round(46*k),n=f.t-e;if(n<0){turn();if(f.t%3===0)part({c:'rgba(226,241,255,.7)',r:rnd(1,2.6),x:f.x+f.face*rnd(60,190),y:f.y-rnd(30,110),vx:-f.face*rnd(3,5),vy:rnd(-.5,.5),life:24,puff:1});if(!p.dash&&Math.abs(p.x-f.x)<230)p.x-=sgn(p.x-f.x)*.5;if(f.t===8)Snd.hiss(300,1800,.7,{v:.3})}
          else{if(n===0)Snd.hiss(2200,300,1.5,{v:.5,type:'bandpass',Q:.6});G.wind={x:f.x,y:floor,d:f.face};if(n%4===0&&n<84)breath(f.x+f.face*34,f.y-86,f.face*rnd(4.2,5.6),rnd(.1,1.5),{life:58,s:1.35,dmg:7})}if(n>104)go('stand')}return;
      // he lies down and takes them back, one by one. Hit him hard enough and he has to stop.
      case'crunch':{f.vx=0;if(f.t===1&&!f.said){f.said=1;Bark.say([['snowman','I can get them back. I need only a moment.','s2']])}if(f.t===1&&G.foes.filter(o=>o.k==='snowling'&&!o.dead).length<2)for(const s of[-1,1]){const o=makeFoe(['snowling',0,0]);o.x=X(f.x+s*120);o.y=floor;o.st='walk';o.amb=0;G.foes.push(o);snowBurst(o.x,o.y-10,12)}
          if(f.t>40&&f.t%30===0&&f.abs<ABS){f.hp=Math.min(f.max,f.hp+(f.max-top)/ABS);f.abs++;UI.bossName(`${f.name} · ${f.abs}`);float(f.x,f.y-56,'+1','#9dff7a');Snd.play('stomp');G.shake=Math.max(G.shake,3)}if(f.t>226)go('stand');else if(f.hit0-f.hp>170){Snd.play('roar');f.t=0;f.st='stand'}}return;
      case'jump':{const e=22;if(f.t<e){turn();f.vx=0}else{if(f.t===e){f.vy=-7.6;f.vx=clamp((p.x-f.x)/50,-4.4,4.4);Snd.fart('w',.9,.7);Snd.play('jump')}f.vy+=.31;f.x=X(f.x+f.vx);f.y+=f.vy;if(f.y>=floor&&f.vy>0){f.y=floor;f.vy=f.vx=0;G.shake=16;Snd.play('boom');Snd.play('splat');wave(f.x-36,floor,-1,3.7);wave(f.x+36,floor,1,3.7);snowBurst(f.x,floor-6,30);for(let i=0;i<2;i++)icicle(clamp(p.x+rnd(-70,70),A.x0*T+14,(A.x1+1)*T-14),floor,6+i*12);f.squash=26;go('stand')}}}return;
      case'stained':f.vx=0;if(f.t%18===0)gas(f.x,f.y-46,.6);if(f.t>120&&!f.foul)go('stand');return;
    }};
  f.draw=g=>{const k=q(),b=f.phase===3,sh=G.cut&&G.cut.show,e=Math.round((b?30:30)*k);if(f.squash)f.squash--;
    let S='snowman',i={stand:b?10:f.phase===2?-12:0,reveal:10,walk:-1-Math.floor(f.anim*6)%6,slam:f.t<36*k?3:4,throw:f.t<e||(f.t-e)%18<9?(b?-18:7):b?10:f.phase===2?-12:0,breath:f.t<46*k?(b?-16:5):b?-17:6,crunch:f.t<40?8:(f.t%30)<13?-11:8,jump:f.t<22?-13:-14,stained:b?10:9,melt:10}[f.st];
    if(b&&f.st==='stand'&&f.squash)i=-15;if(f.st==='stand'&&{hold:1,talk:1,clutch:1,set:1}[sh])i={hold:-7,talk:-8,clutch:-9,set:-10}[sh];
    if(f.st==='melt'){const m={half:12,h1:13,h2:14,h3:15}[sh];if(m)f.mt=m;else if(!G.cut&&f.t>150&&!f.mt)f.mt=12;if(f.mt){S='mix';i=f.mt}}
    if(i<0){S='snow2';i=-i-1}
    const tell=f.st==='slam'&&f.t<36*k||f.st==='breath'&&f.t<46*k||f.st==='jump'&&f.t<22,o={flip:f.face>0,flash:f.flash>1?'rgba(255,255,255,.6)':tell&&G.t%8<4?'rgba(255,60,60,.32)':null,soil:f.st==='melt'&&f.mt?0:f.soil/f.soilMax};
    if(b&&S==='snowman'&&i===10){const j=Math.sin(G.t*.12)*.03;o.sy=1+j;o.sx=1-j}else if(b&&S==='snow2'&&i===14){const j=Math.sin(f.squash/26*3.14)*.16;o.sy=1-j;o.sx=1+j*.7}else if(b&&S==='snow2'&&i===15){const j=Math.min(1,f.t/(46*k))*.05;o.sy=1+j;o.sx=1+j}else o.sy=1+Math.sin(G.t*.06)*.008;
    if(f.st==='melt'&&S==='snowman'){const m=clamp((f.t-30)/150,0,1);o.sy=1-m*.3;o.sx=1+m*.14}
    if(f.st==='melt'&&S==='mix')o.sy=o.sx=1;
    spr(g,S,i,f.x+(tell?Math.sin(G.t*1.7)*1.3:0),f.y+1,o);if(f.mt>12&&G.cut)glow(g,f.x+(f.face>0?-10:10),f.y-34,20,'rgba(255,220,150,.7)',f.mt===15?.5:.25)};
  return f}
