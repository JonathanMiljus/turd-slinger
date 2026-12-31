// CHAPTER VI: The City of SCATMAN. A gothic city under a red moon, being stamped flat by a foot that is looking for the rest of itself.
// Dug by digDepth() from the plan below, under an open sky. What is its own here: the shadow and the foot that follows it, footprints to hide in, people running past on fire,
// and SCATMAN, who fights beside him from here on and can never be hurt (Ally). Wherewolf walks behind the cats. The line of cats itself is Pass.herd().
const CITY={id:6,name:'The City of SCATMAN',seed:4,depth:9,open:1,city:1,square:44,look:{back:'city',pal:['rgba(92,26,44,.36)','#e0a79a','#3d2126','#f0c3b4'],props:[4,5,4]},
  pool:['flat','lampman','flea','flat','bat'],boss:'bigfoot',strays:6,spots:[8,10,9,6,8,10],carved:['It is the second one that surprises you.','It is the second one that surprises you.'],
  plan1:['street','roofs','tread','ambush'],plan2:['street','alley','tread','roofs']};
const V6={
  open:[['','A city under a red moon. It is being stamped flat, one street at a time.',0,'stamp'],['','People run past him, screaming, on fire.',0,'run'],['','He is looking under a cart.',0,'under'],
    [M5,'I am what this city has become.',0,'by'],[S,'I can tell.',0,'by'],[M5,'We must evacuate the city.',0,'by'],[S,'I intend to.',0,'by'],['meow','Mr. Meow Meow does not evacuate. He leaves.','m_sigh','by','worse'],],
  mid:[['dook','You are in the city, my son. Is it still standing?'],[S,'Parts of it.'],['dook','A man of ours went that way once. He carried a shield. He never arrived.'],[S,'What happened to him?'],['dook','I have always assumed it was something he ate.']],
  meet:[['','The square is very quiet. Something enormous has stopped to listen.'],[M5,'It is looking for the rest of itself.',0,'by'],[S,'Which way did the rest go?',0,'by'],[M5,'Up.',0,'by']],
  end:[[M5,'The foot has gone to sleep.',0,'by'],[S,'They do that.',0,'by'],['','Under the cathedral there is a crypt.',0,'door'],['','Brother Stoolius lies in it. He was a martyr. He looks relieved.',0,'tomb'],['','He left his last breath to whoever came next.',0,'tomb'],['','Beside him is a pilgrim’s shield with a winged turd on it.',0,'shield'],
    [S,'Is that yours?',0,'shield'],[M5,'It was.',0,'shield'],[S,'You’re late.',0,'shield'],[M5,'I was walking to Bubastis. I stopped to help one city.',0,'shield'],[S,'That was three hundred years ago.',0,'shield'],[M5,'It was a large city.',0,'shield'],
    [S,'The temple’s still there.',0,'by'],[M5,'Then I will walk behind the cats.',0,'by'],['','Every alley cat in the city gets up and follows him.','louis','by']],
  brothers:[['','That night, two people come for the foot.'],['frankula','Brother. It fits.']],
  // what SCATMAN says while they fight. Keys are the moments, see City.says()
  play:{shadow:[[M5,'Watch the shadow.']],near:[[M5,'Behind you.'],[M5,'I have the left side of the street.'],[M5,'You fight like a man who has eaten.']],nail:[[M5,'The nail is cracked. Climb the chain.']],chain:[[M5,'I have the chain.']],slip:[[M5,'It has stepped in something.']],cat:[[M5,'There is a cat in that house.']]},
  // and when nobody is fighting, in this order, once each
  quiet:[[[M5,'The people are out. The cats will not hurry.'],[S,'They never do.']],[[M5,'I was walking somewhere, once.'],[S,'Where?'],[M5,'There was a street in the way.']],[[M5,'It took the bakery on Tuesday.'],[S,'What did it want with a bakery?'],[M5,'Nothing. That is what upset people.']]],
};
// a dark patch on the ground that gets darker
const shade=(g,x,y,k,w=92)=>{g.save();g.globalAlpha=.25+k*.55;g.fillStyle='#050208';g.beginPath();g.ellipse(x,y+1,w*(.5+k*.5),7+k*4,0,0,7);g.fill();g.globalAlpha=.5*k;g.strokeStyle='#ff5a3c';g.lineWidth=1.4;g.stroke();g.restore()};
const City={
  // everybody who came through the arena, and the wolf
  fresh(){const c=[5,4,3,2,1].map(n=>Save.load(n)).find(Boolean),p=Save.load(5)||Save.load(4),s=Object.assign(Save.fresh(),{ch:6,spatter:1,gas:1,weight:1,strays:0,ruined:0,heard:0,mid:0});for(const q of SPELLS)s.xp[q.id]=Math.max(EVOLVE[1],c&&c.xp[q.id]||0);
    s.vials=(1<<Math.max(4,c?Math.min(5,bits(c.vials)):4))-1;s.herd=p?p.herd+bits(p.cats):925;return s},
  start(s,fresh){G.time=s.time||0;G.seen=new Set(s.seen||[]);if(fresh)Save.wipe();G.mode='play';UI.show(null);Snd.duck(1);this.load();reset();Descent.beaten=0;G.fade=40;Snd.music(tune('stage'));Save.write();
    if(s.heard)UI.card('Chapter VI',LEVEL.name);else opening(V6.open,()=>{s.heard=1;Save.write();UI.card('Chapter VI',LEVEL.name);after(200,()=>Gift.tell())})},
  load(){const d=digDepth(CITY.seed,CITY.depth,CITY);useLevel(d.def,d.tiles);G.hinted={};G.mile=Math.floor(G.save.ruined/25);Object.assign(G.zoneMix,{road:0,sewer:0,lab:0,deep:1});Descent.paint();G.curtain=0},
  reset(){Pass.reset();this.feet=[];this.next=G.t+420;this.crowd=[];this.run=G.t+90;this.told=-9e3;this.talked=G.t;this.wolf={x:G.hero.x-190,y:G.hero.y,face:1,go:0};Ally.reset()},
  check(){const s=G.save,p=G.hero;if(!s.mid&&G.near===1&&p.ground){s.mid=1;UI.talk(V6.mid,()=>Save.write());return true}},
  boss(A){Story.enter(A);this.feet=[];const f=makeBigfoot((A.x1-8)*T,A.y*T);f.harmless=1;G.foes=G.foes.filter(q=>!(q.x>A.x0*T-40&&q.x<A.x1*T+40));G.foes.push(f);UI.talk(V6.meet,()=>{f.harmless=0;G.boss=f;UI.boss(f);Snd.music(tune('boss'))})},
  down(){const s=G.save;s.ruined++;G.bolts.length=0;UI.boss(null);Snd.music(tune('stage'));Bark.clear();G.hero.inv=9999;for(const f of G.foes)if(!f.boss&&!f.dead)killFoe(f);G.movers=G.movers.filter(m=>!m.link);
    after(150,()=>{UI.talk(V6.end,()=>{s.done=1;s.herd+=88;Save.write();Snd.play('bell');G.hero.kneel=9999;after(90,()=>{G.curtain=1;Snd.music('omen');UI.card('Elsewhere','');after(110,()=>UI.talk(V6.brothers,()=>{Snd.music('victory');UI.results()}))})})})},
  // one of his lines, if nobody else is speaking
  says(k,gap=700){if(G.cut||Bark.cur||Bark.q.length||G.t-this.told<gap)return;const L=V6.play[k],l=L.length>1?Bark.bag('city'+k,L):L[0];if(!Ally.may(k,l))return;this.told=G.t;Bark.say([[M5,l[1],SAYS[M5+'|'+l[1]]]])},

  chat(){const p=G.hero,free=!G.cut&&!G.arena&&!Bark.cur&&!Bark.q.length&&!this.feet.length;if(!free)return;
    if(!G.catHint&&LEVEL.cats.some((c,i)=>!(G.save.cats>>i&1)&&Math.abs(c.x*T-p.x)<230&&Math.abs(c.y*T-p.y)<170)){G.catHint=1;this.says('cat',200);return}
    if((G.quiet||0)>=V6.quiet.length||G.t-Math.max(this.talked,this.told)<1100||!p.ground||Math.abs(p.vx)<1||G.foes.some(f=>!f.dead&&f.st!=='wait'&&Math.abs(f.x-p.x)<260))return;
    this.talked=G.t;Bark.say(V6.quiet[G.quiet|0].map(l=>[l[0],l[1],SAYS[l[0]+'|'+l[1]]]));G.quiet=(G.quiet|0)+1},
  // ---- every tick
  step(){const p=G.hero;if(p.dead){Ally.land();return}Pass.herd();Pass.mother();Pass.loud();Pass.mutter();Pass.kitten();Ally.step();this.chat();this.people();this.tread();this.tail();if(Show.is('under'))p.kneel=3;if(Show.is('run')&&G.cut.age%26===4)this.spawn(1)},
  // Wherewolf, at a distance. The cats have not forgiven him
  tail(){const L=Pass.trail,q=L[L.length-1-142],w=this.wolf;if(!q||G.arena)return;const dx=q[0]-w.x;if(Math.abs(dx)>1.2){w.face=sgn(dx);w.x+=clamp(dx*.2,-3,3);w.go=12}else if(w.go)w.go--;w.y+=(q[1]-w.y)*.3;if(Math.abs(q[0]-w.x)>300){w.x=q[0];w.y=q[1]}},
  // the people. They come from ahead, they do not stop, and nothing ever happens to them that has not happened already
  spawn(n){const c=G.cam,p=G.hero;for(let i=0;i<n;i++)this.crowd.push({x:c.x+G.view+30+i*rnd(20,44),y:p.y-6,w:12,h:38,vx:0,vy:0,v:-rnd(2.3,3),k:Math.random()*3|0,a:rnd(0,6),t:0});Snd.crowd(G.cut?.6:.4)},
  people(){if(!G.cut&&!G.arena&&G.t>this.run){this.run=G.t+360+Math.random()*420;if(!(LEVEL.roof&&G.hero.x>LEVEL.roof[0]*T))this.spawn(1+(Math.random()*3|0))}
    for(const e of this.crowd){e.t++;e.vx=e.v;e.vy=Math.min(e.vy+.3,6);moveBody(e);e.a+=.24;if(e.wall&&e.ground)e.vy=-6.2;if(e.k<2&&e.t%4===0)part({c:e.t%8?'#ffb04a':'#ff6a2a',r:rnd(.8,1.9),x:e.x+rnd(2,9),y:e.y-rnd(26,46),vx:rnd(.4,1.4),vy:-rnd(.3,1.1),life:rnd(12,24)|0})}
    this.crowd=this.crowd.filter(e=>e.t<520&&e.x>G.cam.x-90&&e.y<LH*T)},
  // ---- the shadow, and then the foot. It lands on whoever is there, his enemies too. In a footprint he is safe: it has been there already.
  tread(){if(G.cut)this.next=Math.max(this.next,G.t+420);const p=G.hero,z=LEVEL.zones.find(q=>p.x>q.x0*T&&p.x<q.x1*T);
    if(!G.cut&&!G.arena&&!Pass.calm&&G.t>this.next&&p.ground&&G.near<0&&!this.feet.length&&p.x<(LEVEL.arenas.deep.x0-8)*T&&!(LEVEL.roof&&p.x>(LEVEL.roof[0]-5)*T&&p.x<(LEVEL.roof[1]+5)*T)){this.next=G.t+(z?210:900+Math.random()*500);const y=z?z.y*T:p.y;this.feet.push({x:p.x,y,t:0,warn:88,face:Math.random()<.5?-1:1});Snd.tone(70,38,1.2,{type:'sine',v:.3});this.says('shadow',2400);if(!G.shadeHint){G.shadeHint=1;UI.say('A shadow, and nothing above it yet. Get out from under, or get down into a footprint.')}}
    for(const r of this.feet){r.t++;if(r.t<r.warn-38)r.x+=clamp(p.x-r.x,-1.9,1.9);if(r.t===r.warn-12)Snd.hiss(200,2600,.3,{v:.25});
      if(r.t===r.warn){Snd.play('boom');Snd.play('stomp');G.shake=Math.max(G.shake,14);rubble(r.x-70,r.y-4,7);rubble(r.x+70,r.y-4,7);for(let i=0;i<10;i++)part({c:'rgba(150,120,120,.5)',r:rnd(3,7),x:r.x+rnd(-90,90),y:r.y-rnd(0,8),vx:rnd(-2,2),vy:-rnd(.2,1.4),life:rnd(20,40)|0,puff:1});
        if(Math.abs(p.x-r.x)<80&&p.y>r.y-70&&p.y<r.y+10)hurtHero(24,r.x);for(const f of G.foes)if(!f.dead&&!f.boss&&Math.abs(f.x-r.x)<84&&f.y>r.y-80&&f.y<r.y+12){harm(f,999);float(f.x,f.y-30,'FLAT','#ffb7a0')}}}
    this.feet=this.feet.filter(r=>r.t<r.warn+64)},
  drawFoot(g,r){const n=r.t-r.warn;if(n<34)shade(g,r.x,r.y,clamp(r.t/r.warn,0,1));if(n<-9||n>58)return;const up=n<0?-n*34:n<26?0:(n-26)**1.7*1.1;spr(g,'foot',n<0?4:n<12?5:n<26?0:1,r.x,r.y+3-up,{flip:r.face>0,s:1.22})},
  // ---- the picture
  draw(g){for(const[f,x,y,fl]of LEVEL.set)if(Math.abs(x*T-G.cam.x-G.view/2)<G.view/2+110){const X=x*T+8,Y=y*T+2;spr(g,'town',f,X,Y,{flip:!!fl});
      if(f===1||f===2){const h=f===1?92:22;glow(g,X,Y-h,f===1?70:50,'rgba(255,130,50,.7)',.34+Math.sin(G.t*.16+x)*.08);if(f===1)for(const[a,b,q]of[[-9,150,13],[12,144,14]])spr(g,'town',(G.t>>3)+q&1?13:14,X+a,Y-b+6,{s:.8,flip:(G.t>>4&1)>0});if(G.t%9===0)part({c:'#ff9a3c',r:rnd(.7,1.6),x:X+rnd(-20,20),y:Y-h-rnd(0,50),vx:rnd(-.3,.5),vy:-rnd(.5,1.4),life:44})}}
    for(const q of LEVEL.prints)spr(g,'town',6,(q.x+2)*T,(q.y+2)*T+6,{s:1.72,sy:.86});
    for(const e of this.crowd)if(e.x<G.cam.x+G.view+40)spr(g,'people',e.k*6+Math.floor(e.a)%6,e.x,e.y+1+Math.abs(Math.sin(e.a*1.05))*-2.4,{rot:Math.sin(e.a*1.05)*.035});
    if(Show.is('under'))spr(g,'town',0,G.hero.x+30,G.hero.y+2,{});
    const w=this.wolf;if(!G.arena&&Math.abs(w.x-G.cam.x-G.view/2)<G.view/2+60)spr(g,'wolf',w.go?17:16,w.x,w.y+1+(w.go?Math.sin(G.t*.3)*.8:0),{flip:w.face>0,s:.94});
    Pass.draw(g);Ally.draw(g);for(const r of this.feet)this.drawFoot(g,r)},
  over(g){Pass.curtain(g);const V=G.view;if(G.curtain&&G.cut){const t=G.t;spr(g,'foot',11,V/2,168,{s:.8,flash:'rgba(6,4,18,.42)',sy:1+Math.sin(t*.03)*.012})}
    const c=G.cut;if(!c||!c.show)return;const q={tomb:[7,2.4],shield:[8,2.3],door:[9,1.15]}[c.show],st=c.show==='stamp';if(!q&&!st)return;const t=c.age,k=c.held?1:Math.min(1,t/14),X=V/2,Y=166;g.fillStyle=`rgba(8,2,8,${.8*k})`;g.fillRect(0,0,V,VH);glow(g,X,Y-60,150,st?'rgba(255,70,50,.6)':'rgba(200,170,255,.5)',.6*k);
    if(st){for(const[i,d,s]of[[1,-150,.9],[2,-84,1],[1,96,.8],[2,150,1]])spr(g,'town',i,X+d,Y,{s,a:k});const u=t%110,up=u<46?0:u<60?(u-46)*9:u<96?126:Math.max(0,126-(u-96)*22);spr(g,'foot',up?4:u<8?5:0,X,Y+3-up,{s:1.15,a:k});if(u===108){Snd.play('boom');G.shake=10}return}
    spr(g,'town',q[0],X,Y,{s:q[1]*(.95+.05*k),a:k})}};

// ---- the Litany: SCATMAN scats, and nobody who hears it can hold it in. Four phrases in assets/litany.mp3 (his Suno, TS_14_Scatman_Litany): [where it starts, how long, when each beat falls]. The last beat is the one that empties them
const LITANY=[[.05,2.03,[.1,.28,.6,.8,1.14,1.5]],[2.23,3.43,[.12,.6,.75,.91,1.2,1.43,1.6,2.24,2.45]],[5.81,3.42,[.08,.55,.88,1.46,1.82,2.51,3.07]],[9.38,3.46,[.08,.48,.75,.97,1.19,1.43,1.81,2.35,2.55]]];
const NOTES=[[[S,'What was that.'],[M5,'The Litany of the Order. We sang it before battle.'],[S,'It had a beat.'],[M5,'Nobody could hold it in.']],[[M5,'There were nine of us. I was the tenor.'],[S,'Again.']]];
// how angry the Slinger is. He does not raise his voice. k 0 to 1
const fury=(g,k)=>{const p=G.hero,t=G.t;if(p.dead||k<=0)return;glow(g,p.x,p.y-22,50+k*44,'rgba(255,30,14,.85)',(.3+Math.sin(t*.13)*.07)*k+.08);if(k>=1){glow(g,p.x,p.y-26,34,'rgba(255,120,50,.9)',.5);for(const d of[-1,1])glow(g,p.x+d*2.4+p.face*2,p.y-37,5,'rgba(255,60,30,1)',.9)}if(t%(k>.8?2:6)===0)part({c:t%4?'#7a1210':'#ff4a22',r:rnd(.7,1.8),x:p.x+rnd(-11,11),y:p.y-rnd(4,44),vx:rnd(-.2,.2),vy:-rnd(.5,1.5),life:rnd(16,30)|0})};
// ---- SCATMAN. He walks between him and the cats, goes for whatever comes close, and comes back. Nothing hurts him, and he is never in the way.
const Ally={
  reset(){Object.assign(this,{x:G.hero.x-26,y:G.hero.y,face:1,st:'walk',t:0,cd:60,a:0,go:0,vy:0,stood:true,mark:null,fire:[],v:0,ph:0,run:0,air:0,hit:0,up:0,base:G.hero.y,rings:[],notes:[],tune:-1,beat:0,off:true,want:0,idle:0});if(this.of!==G.save){this.of=G.save;this.ch=60;this.told=new Set()}Snd.hymn(-1)},
  // He does not follow the Slinger about. He rides in for a scene, a boss, the boat, a line he has to say, or when he is called, and then he rides off. need() is the whole list
  need(){const c=G.cut,A=LEVEL.arenas&&LEVEL.arenas.deep,m=l=>l[0]===M5,n=l=>m(l)&&!this.told.has(l[1]);return !!(this.want||this.st==='sing'||c&&(c.lines.some(m)||Show.is('by')||Show.is('point')||Show.is('rage'))||G.arena&&(G.boss||G.arena===A)||LEVEL.lag&&Lagoon.riding&&Lagoon.boat.st!=='over'||Bark.cur&&n(Bark.cur.l)||Bark.q.some(h=>n(h.l)))},
  // a warning on the road is only his voice, from somewhere near, and only once in each level. A conversation brings him in
  may(k,l){if(l[0]!==M5||!this.off)return true;if(this.told.has(k))return false;this.told.add(k).add(l[1]);return true},
  // the button fills by itself in about 35 seconds, and faster with every kill
  ready(){return this.ch>=100&&!G.cut&&!G.reck&&!G.hero.dead&&!/corner|chain/.test(this.st)&&!(LEVEL.temple&&(Temple.mute>0||G.save.dawn))&&!(LEVEL.last&&(G.save.part>=3||Last.ride||Last.up||Last.in||Last.fin))},
  call(){if(!this.ready())return;this.ch=0;this.want=1;if(this.st==='out')this.st='walk'},
  charge(n){const was=this.ch;this.ch=Math.min(100,this.ch+n);if(was<100&&this.ch>=100&&!G.cut){Snd.play('bell');float(G.hero.x,G.hero.y-66,'SCATMAN IS NEAR','#c79bff');if(!G.callHint){G.callHint=1;UI.say(In.touch?'SCATMAN comes when he is called. Tap the violet button.':'SCATMAN comes when he is called. Press G.')}}},
  puff(){for(let i=0;i<14;i++)part({c:i%2?'#c79bff':'#4a2380',r:rnd(1.2,3.2),x:this.x+rnd(-16,16),y:this.y-rnd(2,56),vx:rnd(-1,1),vy:-rnd(.1,1.1),life:rnd(18,34)|0})},
  // as far away as there is open road, but never further than just out of the picture
  far(d){const p=G.hero,e=d<0?G.cam.x-50:G.cam.x+G.view+50,A=G.arena;let x=p.x;while((e-x)*d>0&&!solidAt(x+d*22,p.y-24)&&!(A&&(x+d*30<A.x0*T||x+d*30>(A.x1+1)*T)))x+=d*8;return x},
  arrive(){const p=G.hero,d=Math.abs(this.far(-p.face)-p.x)>90||Math.abs(this.far(p.face)-p.x)<90?-p.face:p.face;this.off=false;this.st='in';this.t=0;this.idle=0;this.side=d;this.x=this.far(d);this.y=this.floor(this.x,p.y)??p.y;this.vy=0;this.air=0;this.hit=0;this.v=0;this.face=-d;Snd.play('dash');if(onScreen(this))this.puff()},
  gallop(v){const p=G.hero,f=this.floor(this.x+this.face*v,this.y);this.x+=this.face*v;if(f!=null)this.y+=(f-this.y)*.45;else if(this.st==='in')this.y+=(p.y-this.y)*.3;if(this.t%7===0){Snd.play('step');if(f!=null)footfall(this.x,this.y,this.face,4,1)}},
  ride(){const p=G.hero;if(this.st==='in'){const d=p.x+this.side*46-this.x;this.face=sgn(d)||this.face;this.gallop(Math.min(6.4,Math.abs(d)));if(Math.abs(d)<9||this.t>80){this.st='walk';this.t=0;this.cd=30;this.vy=0;this.puff()}return}
    const n=this.x+this.face*40;this.gallop(Math.min(6.8,1.5+this.t*.22));if(this.x<G.cam.x-60||this.x>G.cam.x+G.view+60||this.t>90||solidAt(n,this.y-24)||this.floor(n,this.y)==null){if(onScreen(this))this.puff();this.off=true;this.st='walk'}},
  floor(x,y){const m=G.movers.find(m=>m.boat&&Math.abs(x-m.x)<m.w/2&&y<m.y+34&&y>m.y-60);if(m)return m.y;for(let j=Math.floor((y-20)/T);j<Math.floor(y/T)+4;j++){const t=tile(Math.floor(x/T),j);if(hard(t)||t===2)return j*T}return null},
  // his legs follow the ground he really covers: a walk, a run when he is late, a leap when there is no floor under him, and a landing. A boat that carries him is not walking
  step(){if(!G.cut)this.charge(100/2100);if(In.hit('ally'))this.call();const need=this.need();
    if(this.off){if(!need){this.waves();return}this.arrive()}
    if(need){this.idle=0;if(this.st==='out')this.st='walk'}else if(!G.cut&&++this.idle>100&&this.st==='walk'&&(this.stood||this.idle>150)){this.st='out';this.t=0;this.face=Math.abs(this.far(-1)-this.x)>Math.abs(this.far(1)-this.x)?-1:1}
    if(this.st==='in'||this.st==='out'){this.t++;this.waves();this.ride();return}
    const x=this.x,y=this.y;this.act();const b=G.movers.find(m=>m.boat&&Math.abs(this.x-m.x)<m.w/2&&Math.abs(this.y-m.y)<12),dx=this.x-x-(b&&b.dx||0),dy=this.y-y,far=Math.abs(dx)>40||Math.abs(dy)>60;if(far)return;
    this.v+=(Math.abs(dx)-this.v)*.3;this.up+=(dy-this.up)*.4;this.run=this.v>(this.run?1.3:1.75)?1:0;this.ph+=Math.abs(dx)/(this.run?15:8.8);if(this.v<.22)this.ph=.4;
    const off=!b&&(this.st==='walk'||this.st==='go')&&!this.under(this.x,this.y);if(off){this.air++;this.leap=this.air<4?0:this.up<-1.7?13:Math.max(this.leap||0,this.up<-1?13:this.up<1.1?14:15)}else{if(this.air>9)this.hit=9;this.air=0;if(this.hit)this.hit--}},
  pose(){if(this.air>3)return this.leap||14;if(this.hit&&this.v<1.4)return 16;if(this.v<.22)return -1;return(this.run?6:0)+Math.floor(this.ph)%6},
  // who can hear him
  crowd(r=215){return G.foes.filter(f=>!f.dead&&!f.ghost&&!f.harmless&&f.st!=='wait'&&f.st!=='asleep'&&Math.abs(f.x-this.x)<r+(f.boss?60:0)&&Math.abs(f.y-this.y)<130)},
  sing(){const L=LITANY[this.tune],t=this.t/60,n=L[2].length;this.land();
    while(this.beat<n&&t>=L[2][this.beat]){const last=++this.beat===n;this.rings.push({x:this.x,y:this.y-34,t:0,last});for(let i=0;i<(last?7:2);i++)this.notes.push({x:this.x+rnd(-6,6),y:this.y-58,vx:rnd(-1.7,1.7)+this.face*.5,vy:-rnd(.5,1.5),t:0,k:Math.random()<.4,a:rnd(0,6)});G.shake=Math.max(G.shake,last?8:1.5);
      for(const f of this.crowd()){f.hitT=G.t;if(f.boss){harm(f,last?26:5,f.soilMax<1e6?f.soilMax*(last?.09:.02):0,0,1);continue}f.sung=last?34:Math.max(f.sung||0,50);harm(f,last?9:2,last?f.soilMax:f.soilMax*.7/n,0,1);if(last){for(let i=0;i<9;i++)part({c:DUNG[i%4],r:rnd(1.2,3.2),x:f.x+rnd(-6,6),y:f.y-rnd(4,14),vx:rnd(-1.6,1.6),vy:-rnd(.2,1.6),g:.16,life:40,drop:1});splat(f.x,f.y,5)}}
      if(last){Snd.fart('huge',.55);G.hero.rage=Math.min(100,G.hero.rage+6)}}
    if(t>L[1]+.1){this.st='walk';this.t=0;this.cd=90;this.tune=-1;this.after()}},
  // the first time, somebody has to ask
  after(){const s=G.save,k=Math.max(...[6,7,8,9,10].map(c=>c===s.ch?s.sang|0:(Save.load(c)||{}).sang|0));if(k<NOTES.length){s.sang=k;const go=()=>{if(G.cut||G.arena||(s.sang|0)!==k)return;s.sang=k+1;Bark.say(NOTES[k].map(l=>[l[0],l[1],SAYS[l[0]+'|'+l[1]]]))};after(30,go)}},
  hymn(){this.tune=(this.last=((this.last??Math.random()*4|0)+1)%4);this.st='sing';this.t=0;this.beat=0;Snd.hymn(this.tune)},
  waves(){for(const r of this.rings)r.t++;this.rings=this.rings.filter(r=>r.t<(r.last?44:26));for(const n of this.notes){n.t++;n.x+=n.vx;n.y+=n.vy;n.vy-=.01}this.notes=this.notes.filter(n=>n.t<64)},
  act(){const p=G.hero;this.t++;if(this.cd)this.cd--;this.waves();
    if(this.st==='sing'){if(G.cut||this.tune<0||G.reck){Snd.hymn(-1);this.st='walk';this.tune=-1}else return this.sing()}
    if(this.want&&!G.cut&&this.st==='walk'&&this.stood&&!G.reck&&!p.dead){if((Snd.vo||Bark.cur||Bark.q.length)&&this.want++<50)return this.land();Bark.clear();this.want=0;return this.hymn()}
    for(const b of this.fire){b.t++;const f=b.f;if(!f||f.dead||f.ghost){b.gone=1;continue}const dx=f.x-b.x,dy=f.y-f.h*.5-b.y,d=Math.hypot(dx,dy);b.x+=dx/d*4.6;b.y+=dy/d*4.6;if(b.t%2===0)part({c:b.t%4?'#c79bff':'#7a3fd0',r:rnd(1,2.4),x:b.x,y:b.y,vx:rnd(-.4,.4),vy:rnd(-.6,.2),life:18});if(d<30+f.w*.3||b.t>150){b.gone=1;harm(f,20,8);flower(b.x,b.y,.2);Snd.play('splat')}}this.fire=this.fire.filter(b=>!b.gone);
    if(G.cut&&(Show.is('by')||Show.is('rage')||Show.is('point'))){const x=LEVEL.last?p.x-46:p.x+(p.x>G.cam.x+G.view-110?-52:52);if(Math.abs(x-this.x)>3){this.face=sgn(x-this.x);this.x+=clamp((x-this.x)*.12,-2.4,2.4);this.go=8;this.a+=.12}else{this.face=sgn(p.x-this.x);if(this.go)this.go--}this.y=this.floor(this.x,p.y)??p.y;this.st='walk';return}
    if(this.st==='corner'){const a=G.arena,b=G.boss;if(!a||!b||b.hp<=0){this.st='walk';return}const x=a.x0*T+22,d=x-this.x;this.y=a.y*T;if(Math.abs(d)>3){this.x+=clamp(d,-2.6,2.6);this.face=sgn(d);this.go=8;this.a+=.18}else{this.face=-1;if(this.go)this.go--}return} // she told him to
    if(this.st==='chain'){if(!G.boss||!/hop|trip/.test(G.boss.st)){this.st='walk';this.t=0}return}
    if(this.st==='go'){const f=this.mark,d=f?f.x-this.x:0;if(!f||f.dead||f.ghost||Math.abs(f.y-this.base)>40||this.t>70){this.st='walk';return}this.face=sgn(d);const nx=this.x+this.face*4.4,fl=this.floor(nx,this.base);if(fl==null||Math.abs(fl-this.base)>18||solidAt(nx+this.face*8,this.y-12)){this.st='walk';this.cd=50;return}this.x=nx;this.base=fl;this.y+=(fl-this.y)*.4;this.a+=.3;this.go=8;if(Math.abs(d)<f.w/2+24){this.st='cut';this.t=0}return}
    if(this.st==='cut'){this.y+=(this.base-this.y)*.4;if(this.t===9){Snd.play('throw');for(const f of G.foes)if(!f.dead&&!f.ghost&&!f.boss&&(f.x-this.x)*this.face>-16&&(f.x-this.x)*this.face<62&&Math.abs(f.y-this.y)<44)harm(f,16,12,this.face)}if(this.t>30){this.st='walk';this.cd=95}return}
    if(this.st==='cast'){this.land();if(this.t===18&&this.mark){this.fire.push({x:this.x+this.face*14,y:this.y-46,t:0,f:this.mark});Snd.play('orb')}if(this.t>44){this.st='walk';this.cd=230}return}
    if(!G.cut&&!this.cd&&this.stood&&!this.want&&this.idle<90){const b=G.boss;if(b&&!b.ghost&&b.hp>0&&b.st!=='asleep'){this.mark=b;this.face=sgn(b.x-this.x);this.st='cast';this.t=0;return}
      const fl=this.floor(this.x,this.y),f=fl!=null&&G.foes.find(f=>!f.dead&&!f.ghost&&!f.boss&&!f.fly&&f.st!=='wait'&&Math.abs(f.x-this.x)<150&&Math.abs(f.y-fl)<26);if(f){this.base=fl;this.mark=f;this.st='go';this.t=0;if(Math.random()<.35)(LEVEL.last?Last:LEVEL.house?House:LEVEL.temple?Temple:LEVEL.lag?Lagoon:City).says('near',1300);return}}
    // otherwise he keeps to the path his friend has just walked
    const L=Pass.trail,go=G.t-Pass.moved<8;let n=L.length-10;while(n>0&&n>L.length-70&&Math.hypot(L[n][0]-p.x,L[n][1]-p.y)<44)n--;n=Math.max(0,n);
    // his friend has stopped: he comes to the last place on the path with a floor under it, and never waits in the air
    if(!go)while(n<L.length-1&&!this.under(L[n][0],L[n][1]))n++;const q=L[n];if(!q){this.land();return}const dx=q[0]-this.x,dy=q[1]-this.y;
    if(Math.abs(dx)>260||Math.abs(dy)>120){if(this.under(q[0],q[1])){this.x=q[0];this.y=q[1];this.vy=0}else this.land();return}
    if(Math.abs(dx)>14||go&&Math.abs(dy)>10||!go&&dy<-10&&this.under(q[0],q[1])){this.x+=clamp(dx*.16,-3.4,3.4);if(Math.abs(dx)>4)this.face=sgn(dx);this.go=8;this.a+=Math.min(.24,.06+Math.abs(dx)*.012);if(go||dy<-10){this.y+=dy*.28;this.vy=0;this.stood=this.under(this.x,this.y)}else this.land()}else{if(this.go)this.go--;this.land()}},
  under(x,y){const f=this.floor(x,y);return f!=null&&Math.abs(f-y)<7},
  // he falls like anybody else
  land(){const f=this.floor(this.x,this.y);this.vy=Math.min((this.vy||0)+.34,7);if(f!=null&&this.y+this.vy>=f){this.y=this.y>f+8?this.y+(f-this.y)*.4:f;this.vy=0;this.stood=true}else if(f==null&&this.y>LH*T){this.x=G.hero.x;this.y=G.hero.y}else{this.y+=this.vy;this.stood=false}},
  music(g){g.save();for(const r of this.rings){const m=r.last?44:26,k=r.t/m,R=(r.last?230:150)*(1-(1-k)**2);g.globalAlpha=(1-k)*(r.last?.9:.55);g.strokeStyle=r.last?'#ffcf5a':'#b98cff';g.lineWidth=(r.last?5:2.4)*(1-k)+.4;g.beginPath();g.ellipse(r.x,r.y,R,R*.5,0,0,7);g.stroke()}
    for(const n of this.notes){const k=n.t/64;g.globalAlpha=Math.min(1,2.2*(1-k));const x=n.x+Math.sin(n.t*.14+n.a)*4,y=n.y;for(const[c,w]of[['#1a0b22',1.2],[n.t%64>40?'#a8743a':'#ffd76a',0]]){g.fillStyle=g.strokeStyle=c;g.lineWidth=1.5+w*1.4;g.beginPath();g.ellipse(x,y,3.4+w,2.5+w,-.4,0,7);g.fill();g.beginPath();g.moveTo(x+3,y-1);g.lineTo(x+3,y-12);if(n.k){g.lineTo(x+12,y-14);g.lineTo(x+12,y-3)}else g.quadraticCurveTo(x+5,y-8,x+8.5,y-6);g.stroke();if(n.k){g.beginPath();g.ellipse(x+9,y-2.4,3.4+w,2.5+w,-.4,0,7);g.fill()}}}g.restore()},
  draw(g){this.music(g);if(this.off)return;if(this.st==='in'||this.st==='out'){const k=this.t*.2;glow(g,this.x-this.face*8,this.y-40,60,'rgba(150,80,240,.7)',.4);return spr(g,'scat',2+Math.floor(k)%4,this.x,this.y+1-Math.abs(Math.sin(k*.8))*3,{flip:this.face<0,a:this.st==='in'?Math.min(1,.3+this.t/8):1})}
    for(const b of this.fire){glow(g,b.x,b.y,30,'rgba(170,90,255,.9)',.7);spr(g,'fx',0,b.x,b.y,{mid:1,s:1.1,rot:b.t*.3})}
    if(this.st==='chain'&&G.boss){const f=G.boss,x0=this.x+this.face*14,y0=this.y-30,x1=f.x-f.face*62,y1=f.y-84,n=Math.max(4,Math.round(Math.hypot(x1-x0,y1-y0)/20));for(let i=0;i<=n;i++){const k=i/n;spr(g,'town',i&1?16:15,x0+(x1-x0)*k,y0+(y1-y0)*k+Math.sin(k*3.14)*(f.st==='trip'?2:16),{mid:1,s:.82,rot:Math.atan2(y1-y0,x1-x0)+1.57})}}
    const st=this.st,t=this.t,F=this.face>0,y=this.y+1,q=st==='walk'||st==='go'||st==='corner'?this.pose():st==='cut'&&t>21?12:-1;
    if(q>=0)spr(g,'scat2',q,this.x+(st==='cut'?this.face*5:0),y,{flip:F,s:.88});
    else if(st==='sing'){const L=LITANY[this.tune]||LITANY[0],b=L[2],u=t/60,l=b.filter(q=>q<=u).pop()??0,d=Math.min(1,(u-l)*6),end=u>=b[b.length-1];glow(g,this.x,this.y-50,54,'rgba(190,130,255,.8)',.35+.4*(1-d));spr(g,'scat',end||this.beat%2===0?7:6,this.x,y,{flip:F,s:.92,sy:(end?1.05:1)-.07*(1-d),sx:1+.05*(1-d),rot:(this.beat&1?1:-1)*.045*(1-d*.6)})}
    else{const i=st==='cut'?t<9?8:9:st==='cast'?7:st==='chain'?8:6,k=st==='cut'?t<9?1+t*.004:1-Math.max(0,4-(t-9))*.02:1+Math.sin(G.t*(st==='cast'?.16:.05))*(st==='cast'?.02:.012); // 9 is drawn the other way round
      spr(g,'scat',i,this.x+(st==='chain'?Math.sin(G.t*1.6)*1.2:st==='cut'?this.face*(t<9?-t*.5:7):0),y,{flip:i===9?!F:F,s:.92,sy:k})}if(this.st==='cast')glow(g,this.x+this.face*12,this.y-60,24,'rgba(170,90,255,.9)',.6)}};

// ---- Big Foot, the Sole Survivor. It does not know he is there. It is looking for a leg.
function makeBigfoot(x,y){const A=G.arena,f={k:'bigfoot',name:'BIG FOOT, THE SOLE SURVIVOR',boss:1,x,y,w:150,h:104,vx:0,vy:0,face:-1,hp:3800,max:3800,dmg:12,soil:0,soilMax:640,foul:0,flash:0,t:0,st:'stand',ground:true,anim:0,seq:0,phase:1,harmless:0,nail:0,open:0,n:0},floor=y;
  const go=s=>{f.st=s;f.t=0},X=v=>clamp(v,A.x0*T+92,(A.x1+1)*T-92),q=()=>[1,1,.88,.8][f.phase];
  const land=()=>{f.y=floor;f.ghost=0;f.harmless=0;f.vx=f.vy=0;f.open=0;G.movers=G.movers.filter(m=>!m.link)};
  const hit=(r,d)=>{const p=G.hero;Snd.play('boom');G.shake=15;rubble(f.x-86,floor-4,7);rubble(f.x+86,floor-4,7);wave(f.x-92,floor,-1,3.2);wave(f.x+92,floor,1,3.2);for(let i=0;i<9;i++)part({c:'rgba(150,120,120,.5)',r:rnd(3,7),x:f.x+rnd(-96,96),y:floor-rnd(0,8),vx:rnd(-2,2),vy:-rnd(.2,1.4),life:rnd(20,40)|0,puff:1});if(Math.abs(p.x-f.x)<r&&p.y>floor-90)hurtHero(d,f.x)};
  const wet=()=>G.puddles.filter(u=>Math.abs(u.x-f.x)<84).length>1;
  f.onFoul=()=>{land();go('slip');Snd.play('roar');City.says('slip',300);mercy(f)};
  f.onDeath=()=>{land();f.ghost=1;f.foul=0;go('asleep');City.down()};
  const next=()=>{const L=f.phase===1?['stomp','stomp','charge','walk','stomp']:f.phase===2?['hang','stomp','charge','stomp','stomp']:['hop','stomp','charge','hop','stomp'];go(L[f.seq++%L.length]);f.n=0};
  f.step=()=>{if(f.st==='asleep')return;const p=G.hero,k=q(),turn=()=>{if(Math.abs(p.x-f.x)>50)f.face=sgn(p.x-f.x)};f.dmg=f.st==='charge'?17:12;
    const ph=f.hp<f.max*.3?3:f.hp<f.max*.64?2:1;if(ph>f.phase){f.phase=ph;f.seq=0}
    switch(f.st){
      case'stand':turn();if(!G.cut&&f.t>52*k)next();return;
      // heel, toe. It has all night
      case'walk':if(f.t%46===1){turn();Snd.play('stomp');G.shake=Math.max(G.shake,5)}f.x=X(f.x+f.face*1.25);if(f.t>138)go('stand');return;
      case'stomp':{const w=Math.round(84*k);if(f.t<18)return;if(f.t<36){f.y-=(f.t-17)*2.6;if(f.y<floor-60){f.harmless=1}return}if(f.t===36){f.ghost=1;f.y=floor-420;f.sx=f.x;Snd.tone(70,38,1.1,{type:'sine',v:.3});return}
          const u=f.t-36;if(u<w-36)f.sx=X(f.sx+clamp(p.x-f.sx,-2.5,2.5));f.x=f.sx;if(u===w-10)Snd.hiss(200,2600,.3,{v:.25});if(u>=w-9){f.ghost=0;f.y=Math.min(floor,floor-(w-u)*34)}if(u>=w){land();hit(96,22);if(wet()){go('slip');f.t=20;Snd.fart('w',1,.7);City.says('slip',900)}else go('rest')}return}
      case'rest':if(f.t>66*k)go('stand');return;
      case'charge':if(f.t<Math.round(38*k)){if(f.t<20)turn();f.vx=0;return}if(f.t===Math.round(38*k)){Snd.play('dash');Snd.fart('w',.7,.6)}f.vx=f.face*5.2;f.x+=f.vx;if(f.t%5===0)rubble(f.x-f.face*70,floor-3,1);if(f.x<=A.x0*T+92||f.x>=(A.x1+1)*T-92){f.x=X(f.x);f.vx=0;G.shake=12;Snd.play('boom');go('rest')}return;
      // it hangs over the square with its chain down, and the sore nail is out
      case'hang':{const e=30,top=floor-60;if(f.t<e){f.y=floor-(floor-top)*(f.t/e);f.harmless=1;return}if(f.t===e){f.y=top;f.hits=0;const s=f.x>(A.x0+A.x1+1)*T/2?-1:1;f.face=s;for(let i=0;i<3;i++)G.movers.push({link:1,x:f.x+s*(132-(i&1)*26),x0:f.x+s*(132-(i&1)*26),y:floor-46-i*42,w:36,rx:0,p:1,dx:0});City.says('nail',300);if(!G.nailHint){G.nailHint=1;UI.say(In.touch?'The big toenail is cracked. Climb the chain links and SLING at it.':'The big toenail is cracked. Climb the chain links and sling at it.')}for(const s of[-1,1])if(G.foes.filter(o=>o.k==='flea'&&!o.dead).length<2){const o=makeFoe(['flea',0,0]);o.x=X(f.x+s*60);o.y=floor-40;o.st='hop';o.vx=s;G.foes.push(o)}}
          f.y=top+Math.sin(f.t*.05)*5;const[nx,ny]=f.nailAt();for(const b of G.shots)if(!b.dead&&Math.hypot(b.x-nx,b.y-ny)<30){b.dead=1;f.hits+=b.k==='weight'?4:1;splat(b.x,b.y,5);Snd.tap('china');if(f.hits===6||f.hits===12)float(nx,ny-14,'CRACK','#ffe08a')}G.shots=G.shots.filter(b=>!b.dead);
          if(f.hits>=14){land();f.x=X(f.x);G.shake=18;Snd.play('roar');Snd.play('boom');rubble(nx,ny,8);harm(f,150,0,0,true);if(f.st==='hang'){go('hurt');f.open=1.7}return}if(f.t>520){land();hit(96,18);go('rest')}return}
      case'hurt':if(f.t%22===0)gas(f.x+rnd(-50,50),f.y-60,.6);if(f.t>190){f.open=0;go('stand')}return;
      // three hops across the square, and somebody has hold of the chain
      case'hop':{if(f.t===1){f.n++;turn();Ally.off=false;Ally.st='chain';Ally.x=clamp(f.x-f.face*190,A.x0*T+20,(A.x1+1)*T-20);Ally.y=floor;Ally.face=sgn(f.x-Ally.x);if(f.n===1)City.says('chain',300)}if(f.t<20*k)return;const u=f.t-Math.round(20*k);if(u===0){f.vy=-7.4;f.vx=clamp((p.x-f.x)/48,-4.4,4.4);Snd.play('jump')}f.vy+=.31;f.x=X(f.x+f.vx);f.y+=f.vy;f.harmless=f.vy<0&&f.y<floor-50?1:0;if(f.y>=floor&&f.vy>0){land();hit(92,17);if(f.n>=3){f.n=0;go('trip');f.open=1.5;Snd.play('stone');Snd.play('roar')}else go('hop')}return}
      case'trip':if(f.t>150){f.open=0;go('stand')}return;
      case'slip':if(f.t%16===0)gas(f.x+f.face*40,f.y-20,.7);f.x=X(f.x+Math.sin(f.t*.12)*.8);if(f.t>112&&!f.foul||f.t>190)go('stand');return;
    }};
  f.nailAt=()=>[f.x+f.face*78,f.y-92];
  f.draw=g=>{const k=q(),e=f.t,S=1.22;if(f.st==='stomp'&&e>=36){const w=84*k;shade(g,f.x,floor,clamp((e-36)/w,0,1),104)}else if(f.y<floor-20)shade(g,f.x,floor,.5,96);if(f.ghost&&f.st!=='asleep')return;
    let i={stand:0,walk:e%46<23?1:2,stomp:e<18?1:e<36?3:4,rest:e<14?5:0,charge:e<38*k?2:6,hang:9,hurt:10,hop:e<20*k?7:f.vy<0?3:4,trip:10,slip:8,asleep:e<70?10:11}[f.st];
    const tell=f.st==='charge'&&e<38*k||f.st==='stomp'&&e<18||f.st==='hop'&&e<20*k,o={flip:f.face>0,s:S,flash:f.flash>1?'rgba(255,255,255,.5)':tell&&G.t%8<4?'rgba(255,60,60,.3)':null,soil:f.st==='asleep'&&G.cut?0:f.soil/f.soilMax};
    if(f.st==='asleep'||f.st==='hurt'||f.st==='trip')o.sy=1+Math.sin(G.t*(f.st==='asleep'?.035:.16))*.014;else if(f.st==='rest'&&e<14){const j=Math.sin(e/14*3.14)*.1;o.sy=1-j;o.sx=1+j*.6}else o.sy=1+Math.sin(G.t*.05)*.006;
    spr(g,'foot',i,f.x+(tell?Math.sin(G.t*1.7)*1.6:0),f.y+(i>9?9:3),o);if(f.st==='hang'&&e>30){const[nx,ny]=f.nailAt();glow(g,nx,ny,34,'rgba(255,210,90,.9)',.45+Math.sin(G.t*.2)*.2)}
    if(f.st==='asleep'&&e>80&&G.t%70===0)part({txt:'z',c:'#d9c8ff',x:f.x-f.face*-20+rnd(-12,12),y:f.y-96,vx:.2,vy:-.35,life:80})};
  return f}
