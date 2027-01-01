// CHAPTER VII: The Brown Lagoon. Every drain in the city empties here, and the only way across is a boat.
// Dug by digDepth() from the plan below, under an open sky. What is its own here: water that rises and falls and can be swum in, breath, a barge with all the cats aboard,
// the tomb of the Great Defecatus, and the Creature. SCATMAN (Ally) and the kitten under the cart (Pass.kitten) come from the chapters before.
const LAGOON={id:7,name:'The Brown Lagoon',seed:2,depth:10,open:1,lag:1,square:40,look:{back:'lagoon',pal:['rgba(58,70,40,.36)','#c9d3a0','#2f3d1c','#dfe6b6'],props:[4,5,4]},
  pool:['pilgrim','pilgrim','bat'],boss:'creature',strays:5,spots:[8,10,9,6,8,10],carved:['Pay the man.','Pay the man.'],
  plan1:['shore','pool','pipes','tomb'],plan2:['culvert','crossing','dray']};
const V7={
  open:[['','Every drain in the city empties here.',0,'drain'],['','Pilgrims once made this crossing by boat, with music, wine, and insults shouted at the shore.',0,'harp'],['','He makes it with a thousand cats. Nobody sings.'],
    ['meow','Mr. Meow Meow has been told that it is a boat. He has told them that it is wet.','m_no',0,'worse'],[M5,'The water is higher than it should be.',0,'by'],[S,'I can tell.',0,'by']],
  mid:[['dook','You are at the water, my son. There is a gatekeeper. He asks for one coin.'],[S,'What happens if he isn’t paid?'],['dook','He has not been paid since the pharaohs. He has had time to think about it.'],['dook','The greatest movements begin within.'],['','The outhouse has nothing further.']],
  tomb:[['','The Great Defecatus lies under the shore. He asked for a wide tomb.',0,'tomb'],[M5,'He left you something.',0,'by'],[S,'They always do.',0,'by'],['','He can carry more now.',0,'scarab']],
  meet:[['','The water stops moving.'],['creature','I guarded these waters before your fathers learned to write. And you gave me centuries of your filth.'],[S,'I’ve brought more.']],
  end:[['','The collar falls off.',0,'collar'],['','The water runs clear for the first time since the city was built.',0,'clear'],['','The Slinger pays him. It is one coin.',0,'clear'],['creature','I can see the bottom.',0,'clear'],[S,'Don’t look.',0,'clear']],
  brothers:[['','Somewhere else, the brothers are kneeling.',0,'still'],['frankula','Does he ever get up, brother?',0,'still'],['dracenstein','Once.',0,'still']],
  // what SCATMAN says along the way. Keys are the moments, see Lagoon.says()
  play:{rise:[[M5,'It is rising.']],breath:[[M5,'Hold your breath.']],boat:[[M5,'Get to the boat.']],near:[[M5,'Behind you.'],[M5,'That one was a bishop.'],[M5,'You fight like a man who has eaten.']],drink:[[M5,'Do not drink it.']],under:[[M5,'It is under us.']],pipe:[[M5,'He has torn out a pipe.']],collar:[[M5,'Aim for the collar.']]},
  // on the boat, in this order
  ride:[[[M5,'It is customary to insult the shore.'],[S,'Go ahead.'],[M5,'Your harbor is shallow.'],[S,'Feel better?'],[M5,'No.']],[[M5,'I knew a woman who sang this whole crossing. We asked her to stop.'],[S,'Did she?'],[M5,'No.']],[[M5,'I have counted the cats. One of them is counting us.']]],
  // and what the gatekeeper says while he works
  boss:{dive:[['creature','Go under.']],spit:[['creature','Drink.'],['creature','I was promised pilgrims.']],pipe:[['creature','That is a pipe. You put it there.']],flood:[['creature','This water was a road once.']],back:[['creature','Take it back. All of it.']],crack:[['creature','I swore an oath to this water. It was cleaner.']],bottom:[['creature','There is no bottom. I have looked.']]},
};
// ---- what the dead students leave him. Each one is his from the chapter after, or from the tomb.
const Gift={
  belt:()=>(G.save.ch||1)>=6,                                          // Anus Maximus: what he dashes through, he hurts
  breath:()=>(G.save.ch||1)>=7,                                        // Brother Stoolius: once between outhouses, a killing blow leaves him standing
  tank:()=>(G.save.ch||1)>7||G.save.ch===7&&!!G.save.tomb?150+Up.tank():100+Up.tank(),     // the Great Defecatus: half as much bile again
  tell(){const c=G.save.ch;if(c===6)UI.say('Anus Maximus left him a belt. Whatever he dashes through feels it.');if(c===7)UI.say('Brother Stoolius left him one breath. Once between outhouses, a killing blow leaves him standing.')},
  list:()=>[Gift.belt()&&'The belt of Anus Maximus',Gift.breath()&&'The last breath of Brother Stoolius',(G.save.ch||1)>=7&&Gift.tank()-Up.tank()>100&&'The wide tomb of the Great Defecatus'].filter(Boolean)};
const splash=(x,y,n=10,v=1)=>{const c=Lagoon.clear>.5;for(let i=0;i<n;i++)part({c:c?['#bfe6e2','#e8fbf6'][i&1]:['#6d4a1c','#8f6a2c','#4a3010'][i%3],r:rnd(1,2.8),x:x+rnd(-9,9)*v,y,vx:rnd(-2,2)*v,vy:-rnd(1,4.2)*v,g:.2,life:rnd(18,34)|0,drop:1});Snd.hiss(500,1500,.22,{v:.13*Math.min(1.6,v),type:'bandpass',Q:.7})};
const Lagoon={
  clear:0,flood:0,
  fresh(){const c=[6,5,4,3,2,1].map(n=>Save.load(n)).find(Boolean),p=Save.load(6)||Save.load(5)||Save.load(4),s=Object.assign(Save.fresh(),{ch:7,spatter:1,gas:1,weight:1,strays:0,ruined:0,heard:0,mid:0,tomb:0});for(const q of SPELLS)s.xp[q.id]=Math.max(EVOLVE[1],c&&c.xp[q.id]||0);
    s.vials=(1<<Math.max(4,c?Math.min(5,bits(c.vials)):4))-1;s.herd=p?p.herd+bits(p.cats):1013;return s},
  start(s,fresh){G.time=s.time||0;G.seen=new Set(s.seen||[]);if(fresh)Save.wipe();G.mode='play';UI.show(null);Snd.duck(1);this.load();reset();Descent.beaten=0;G.fade=40;Snd.music(tune('stage'));Save.write();
    if(s.heard)UI.card('Chapter VII',LEVEL.name);else opening(V7.open,()=>{s.heard=1;Save.write();UI.card('Chapter VII',LEVEL.name);after(200,()=>Gift.tell())})},
  load(){const d=digDepth(LAGOON.seed,LAGOON.depth,LAGOON);useLevel(d.def,d.tiles);G.hinted={};G.mile=Math.floor(G.save.ruined/25);Object.assign(G.zoneMix,{road:0,sewer:0,lab:0,deep:1});Descent.paint();G.curtain=0},
  reset(){Pass.reset();Object.assign(this,{clear:0,flood:0,want:0,breath:BREATH,wet:0,told:-9e3,waves:[],hold:0,rode:0,talk:0,stop:0});this.wolf={x:G.hero.x-190,y:G.hero.y,face:1,go:0};Ally.reset();
    const b=LEVEL.boat;this.boat=null;if(b){this.boat={boat:1,x:b.x0*T,x0:b.x0*T,y:b.y*T-7,w:208,rx:0,p:1,dx:0,wave:0,st:'dock'};G.movers.push(this.boat)}},
  check(){const s=G.save,p=G.hero,q=LEVEL.tomb;if(!s.mid&&G.near===1&&p.ground){s.mid=1;UI.talk(V7.mid,()=>Save.write());return true}
    if(q&&!s.tomb&&p.ground&&Math.abs(p.x-q.x*T)<46&&Math.abs(p.y-q.y*T)<20){p.vx=0;UI.talk(V7.tomb,()=>{s.tomb=1;p.bile=Gift.tank();Snd.play('relic');blast(p.x,p.y-20,80);Save.write();UI.say('The Great Defecatus made room. He carries half as much bile again.')});return true}},
  boss(A){Story.enter(A);const f=makeCreature((A.x1-6)*T,A.y*T);f.harmless=1;G.foes=G.foes.filter(q=>!(q.x>A.x0*T-40&&q.x<A.x1*T+40));G.foes.push(f);UI.talk(V7.meet,()=>{f.harmless=0;G.boss=f;UI.boss(f);Snd.music(tune('boss'))})},
  down(){const s=G.save;s.ruined++;G.bolts.length=0;this.waves=[];this.want=0;this.hold=0;UI.boss(null);Snd.music(tune('stage'));Bark.clear();G.hero.inv=9999;for(const f of G.foes)if(!f.boss&&!f.dead)killFoe(f);
    after(150,()=>{UI.talk(V7.end,()=>{s.done=1;Save.write();Snd.play('bell');G.hero.kneel=9999;after(90,()=>{G.curtain=1;Snd.music('omen');UI.card('Elsewhere','');after(110,()=>UI.talk(V7.brothers,()=>{Snd.music('victory');UI.results()}))})})})},
  says(k,gap=700,from=V7.play){if(G.cut||Bark.cur||Bark.q.length||G.t-this.told<gap)return;const L=from[k],l=L.length>1?Bark.bag('lag'+k,L):L[0];if(!Ally.may(k,l))return;this.told=G.t;Bark.say([[l[0],l[1],SAYS[l[0]+'|'+l[1]]]])},

  // ---- every tick
  step(){const p=G.hero;this.level();if(p.dead){this.dry();Ally.land();return}Pass.herd();Pass.mother();Pass.loud();Pass.mutter();Pass.kitten();Ally.step();this.swim();this.ferry();this.afloat();this.surge();this.drown();City.tail.call(this);if(Show.is('clear'))this.clear=Math.min(1,this.clear+.012)},
  // ---- the water. A pool is {x0,x1,bot,lo,hi} in tiles: lo and hi are where its surface goes. The square has one of its own, which the gatekeeper moves.
  level(){this.flood+=clamp(this.want-this.flood,-.011,.011);const k=clamp(.5+.95*Math.sin(G.t*.0068),0,1);this.k=k;for(const q of LEVEL.pools||[])q.y=(q.lo+(q.hi-q.lo)*k)*T;const a=LEVEL.arenas.deep;if(a)this.sq={x0:a.x0,x1:a.x1,bot:a.y,y:a.y*T-3-this.flood*88};for(const m of G.movers)if(m.raft)m.y=Math.min(a.y*T,this.sq.y-2+Math.sin(G.t*.05+m.x)*1.2)},
  at(x,y){const i=x/T;if(this.sq&&this.flood>.03&&i>=this.sq.x0&&i<this.sq.x1+1)return this.sq.y;const q=(LEVEL.pools||[]).find(q=>i>=q.x0&&i<q.x1+1&&y<=q.bot*T+4);return q&&q.y!=null?q.y:null},
  dry(){for(const k of['gravity','maxFall','run','jump'])CFG[k]=CFG0[k];this.wet=0},
  // he swims: slow, light, and he can kick off again whenever he likes. It does not bother him. The air runs out all the same.
  swim(){const p=G.hero,s=this.at(p.x,p.y),wet=s!=null&&p.y>s+15,under=s!=null&&p.y-33>s;if(wet!==!!this.wet&&(wet||p.vy<-1))splash(p.x,s??p.y-10,wet?12:7,1);this.wet=wet?1:0;this.under=under;
    if(!wet)this.dry();else{CFG.gravity=.1;CFG.maxFall=1.5;CFG.run=CFG0.run*.68;CFG.jump=under?3.5:CFG0.jump*.94;if(p.vy>1.5)p.vy*=.8;p.air=0;p.coy=2;if(G.t%22===0)part({c:'rgba(220,214,160,.6)',r:rnd(.8,1.8),x:p.x+rnd(-5,5),y:p.y-34,vy:-.7,life:24})}
    if(under&&!G.cut){this.breath--;if(this.breath===BREATH-60)this.says('breath',500);if(this.breath<=0&&this.breath%46===0){hurtHero(9,0,true);if(!G.airHint){G.airHint=1;UI.say('Even he has to breathe. Get to the surface.')}}}else this.breath=Math.min(BREATH,this.breath+9);
    if(wet&&!G.swimHint&&!G.cut){G.swimHint=1;UI.say(In.touch?'He can swim. Tap JUMP to go up. The water comes and goes.':'He can swim. Jump to go up. The water comes and goes.');after(300,()=>this.says('drink',0))}},
  // everybody who does not swim: a cat on the water gets a log, and says nothing
  afloat(){const L=Pass.line,b=this.boat,on=this.riding;L.forEach((f,i)=>{f.log=0;if(on){const x=b.x-88+(i*37%176);f.x+=clamp(x-f.x,-3.2,3.2);f.y+=(b.y-f.y)*.4;if(Math.abs(x-f.x)<4)f.go=0;return}const s=this.at(f.x,f.y);if(s!=null&&f.y>s-3){f.y=s-3+Math.sin(G.t*.05+i)*1.2;f.log=1}})},
  // ---- the crossing. It waits for him, it stops when something has hold of it, and it goes on when nothing does.
  ferry(){const b=this.boat,p=G.hero;if(!b)return;b.y0=b.y0??b.y;b.y=b.y0+Math.sin(G.t*.035)*1.6;this.riding=Math.abs(p.x-b.x)<b.w/2+8&&p.y>b.y-90&&p.y<b.y+6;const e=LEVEL.boat,end=e.x1*T,crew=G.foes.filter(f=>f.deck&&!f.dead);
    if(b.st==='dock'){if(this.riding&&p.ground&&!G.cut){if((b.wait=(b.wait||0)+1)>50){b.st='go';Snd.play('bell');b.t=0}}else{b.wait=0;if(!this.riding&&Math.abs(p.x-b.x)<330&&p.x<b.x)this.says('boat',1500)}return}
    if(b.st==='held'){b.t++;if(b.t%50===0)splash(b.x+rnd(-90,90),b.y+14,6,1);if(b.t>40&&!crew.length){b.st='go';UI.shout('It lets go')}return}
    if(b.st==='go'){if(!this.riding)return;b.x0=Math.min(end,b.x0+.62);const k=(b.x0-e.x0*T)/(end-e.x0*T);if(G.t%16===0)part({c:'rgba(214,200,140,.5)',r:rnd(1,2),x:b.x+146,y:b.y+26,vx:-rnd(.4,1.4),vy:-rnd(.1,.6),life:26});
      if(this.talk<V7.ride.length&&!Bark.cur&&!Bark.q.length&&!G.cut&&k>[.04,.36,.7][this.talk]&&!crew.length){const L=V7.ride[this.talk++];Bark.say(L.map(l=>[l[0],l[1],SAYS[l[0]+'|'+l[1]]]))}
      if(b.wave<3&&k>[.26,.55,.84][b.wave]){this.board(b.wave++);b.st='held';b.t=0;this.says('under',300)}if(b.x0>=end){b.st='over';Snd.play('stone')}}},
  board(n){const b=this.boat,put=(k,d)=>{const f=makeFoe([k,0,0]);f.x=b.x+d;f.y=b.y+34;f.deck=1;f.st='walk';f.t=0;f.vy=-6.2;f.face=-sgn(d);G.foes.push(f);splash(f.x,b.y+18,14,1.3)};
    G.shake=Math.max(G.shake,8);Snd.play('boom');for(const[k,d]of[[['pilgrim',-92],['pilgrim',94]],[['pilgrim',-92],['worm',30],['worm',-20],['pilgrim',94]],[['berg',84],['pilgrim',-92]]][n].slice(0,Diff().crowd<0&&n===1?3:9))put(k,d)},
  // keeps whoever climbed aboard on the planks. Called from foeStep(), right after they have moved
  deck(f){const b=this.boat;if(!b)return;f.x=clamp(f.x+b.dx,b.x-b.w/2+6,b.x+b.w/2-6);if(f.vy>=0&&f.y>=b.y){f.y=b.y;f.vy=0;f.ground=true}},
  // ---- the Great Backflow: walls of it, out of the drains on both sides
  surge(){const p=G.hero;for(const w of this.waves){w.t++;w.x+=w.d*3.1;if(w.t%2===0)part({c:['#6d4a1c','#8f6a2c','#b98a3c'][w.t%3],r:rnd(1.5,3.6),x:w.x+rnd(-8,8),y:w.y-rnd(20,48),vx:w.d*rnd(0,1.6),vy:-rnd(.6,2.4),g:.18,life:20,drop:1});
      if(Math.abs(p.x-w.x)<15&&p.y>w.y-40&&p.y-p.h<w.y&&(!p.inv||p.dash&&!p.saved))hurtHero(12,w.x)}const a=LEVEL.arenas.deep;this.waves=this.waves.filter(w=>w.x>a.x0*T-30&&w.x<(a.x1+1)*T+30)},
  // ---- Septic Undertow: something has him by the ankle
  drown(){const p=G.hero;p.held=this.hold>0;if(!this.hold)return;this.hold--;p.vx=0;p.vy=0;p.x+=clamp(this.hx-p.x,-3,3);if(G.t%5===0)part({c:'rgba(230,220,170,.7)',r:rnd(1,2.6),x:p.x+rnd(-14,14),y:p.y-rnd(0,40),vy:-rnd(.8,1.6),life:26});
    if(this.hold%34===0){p.hp=Math.max(1,p.hp-Math.round(3*Diff().dmg));G.flash=4;Snd.play('hurt')}
    for(const k of['jump','fire','dash','cast'])if(In.edge[k]>0){In.edge[k]=0;this.hold=Math.max(0,this.hold-15);splash(p.x,p.y-30,4,.7)}
    if(!this.hold){p.held=false;p.vy=-6.4;p.ground=false;p.inv=Math.max(p.inv,70);splash(p.x,p.y-8,18,1.5)}},

  // ---- the picture. draw() is behind everybody, over() is the water in front of them
  draw(g){const V=G.view,c=G.cam;for(const[a,b]of LEVEL.roofs)for(let i=Math.max(a,Math.floor(c.x/T));i<=Math.min(b,(c.x+V)/T);i++)for(let j=LEVEL.tomb.y-8;j<LEVEL.tomb.y;j++)if(tile(i,j)===0){g.fillStyle=(i+(j>>1)&3)&&j%2?'#12160d':'#0e120a';g.fillRect(i*T,j*T,T+.3,T+.3);g.fillStyle='rgba(120,140,80,.07)';g.fillRect(i*T,j*T,T,1);if((i+(j&1)*2)%4===0)g.fillRect(i*T,j*T,1,T)}
    for(const[f,x,y,fl]of LEVEL.set)if(Math.abs(x*T-c.x-V/2)<V/2+130){const X=x*T+8,Y=y*T+2;if(f===13){spr(g,'lag',f,X+Math.sin(G.t*.03+x)*1.5,Y,{});glow(g,X,Y-24,60,'rgba(120,255,140,.7)',.38+Math.sin(G.t*.13+x)*.06)}else spr(g,'lag',f,X,Y,{flip:!!fl});
      if(f===3&&G.t%4===0){const d=fl?1:-1;part({c:['#6d4a1c','#8f6a2c'][G.t>>2&1],r:rnd(1.2,2.6),x:X+d*26,y:Y-rnd(22,30),vx:d*rnd(.4,1),vy:0,g:.2,life:26,drop:1})}}
    const k=LEVEL.cart;if(k)spr(g,'lag',7,k.x*T+8,k.y*T+3,{s:1.15});const q=LEVEL.tomb;if(q){spr(g,'lag',6,q.x*T+8,q.y*T+2,{});glow(g,q.x*T+8,q.y*T-40,54,'rgba(190,255,120,.6)',G.save.tomb?.12:.4+Math.sin(G.t*.06)*.1)}
    const b=this.boat;if(b)spr(g,'lag',0,b.x-5,b.y+33,{rot:Math.sin(G.t*.035)*.006});
    for(const m of G.movers)if(m.raft)spr(g,'lag',8,m.x,m.y+13,{s:1.5,rot:Math.sin(G.t*.05+m.x)*.03});
    const w=this.wolf;if(!G.arena&&!this.riding&&this.at(w.x,w.y)==null&&Math.abs(w.x-c.x-V/2)<V/2+60)spr(g,'wolf',w.go?17:16,w.x,w.y+1+(w.go?Math.sin(G.t*.3)*.8:0),{flip:w.face>0,s:.94});
    for(const f of Pass.line)if(f.log)spr(g,'lag',8,f.x,f.y+9,{s:.62});Pass.draw(g);Ally.draw(g)},
  tint(a){const k=this.clear,m=(u,v)=>Math.round(u+(v-u)*k);return`rgba(${m(70,70)},${m(46,150)},${m(16,150)},${a*(1-k*.55)})`},
  water(g,q){const c=G.cam,y=q.y,x0=Math.max(q.x0,Math.floor(c.x/T)-1),x1=Math.min(q.x1,Math.ceil((c.x+G.view)/T));if(x1<x0||y>q.bot*T)return;g.fillStyle=this.tint(.56);
    for(let i=x0;i<=x1;i++){let j=Math.floor(y/T),s=null;for(;j<=q.bot;j++){const open=j<q.bot&&!hard(tile(i,j));if(open&&s==null)s=Math.max(y+(j*T<=y?Math.sin(i*.9+G.t*.06)*1.3:0),j*T);if(!open&&s!=null){g.fillRect(i*T,s,T+.4,j*T-s);s=null}}
      if(!hard(tile(i,Math.floor(y/T)))){g.fillStyle=this.clear>.5?'rgba(225,255,248,.75)':'rgba(214,190,110,.7)';g.fillRect(i*T,y+Math.sin(i*.9+G.t*.06)*1.3-1,T+.4,1.5);g.fillStyle=this.tint(.56)}}},
  over(g){const c=G.cam,p=G.hero,V=G.view;g.save();g.translate(-Math.round(c.x*2)/2,-Math.round(c.y*2)/2);for(const q of LEVEL.pools||[])if(q.y!=null)this.water(g,q);if(this.sq)this.water(g,this.sq);
    for(const w of this.waves){const h=44+Math.sin(w.t*.3)*3;for(const[o,a,s]of[[0,.95,1],[-w.d*13,.8,.8],[-w.d*27,.6,.55]]){g.fillStyle=`rgba(${o?84:112},${o?56:78},${o?20:32},${a})`;g.beginPath();g.moveTo(w.x+o-16,w.y);g.quadraticCurveTo(w.x+o-6,w.y-h*s*1.1,w.x+o+w.d*15,w.y-h*s);g.quadraticCurveTo(w.x+o+w.d*4,w.y-h*s*.5,w.x+o+w.d*16,w.y);g.fill()}}
    if(p&&(this.under||this.breath<BREATH)&&!p.dead){const k=clamp(this.breath/BREATH,0,1);for(let i=0;i<6;i++){g.globalAlpha=k*6>i?.95:.2;g.fillStyle=k<.34&&G.t%20<10?'#ff8a7a':'#e8f3d8';g.beginPath();g.arc(p.x-15+i*6,p.y-58,2.1,0,7);g.fill()}g.globalAlpha=1}g.restore();
    if(this.hold){g.fillStyle='rgba(40,24,6,.55)';g.fillRect(0,0,V,VH)}
    Pass.curtain(g);const s=G.cut;if(!s||!s.show)return;const q={drain:[3,2.2],harp:[16,3],tomb:[6,1.7],scarab:[11,3.2],collar:[10,2.6]}[s.show],cl=s.show==='clear';if(!q&&!cl)return;const t=s.age,k=s.held?1:Math.min(1,t/14),X=V/2,Y=168;g.fillStyle=`rgba(5,8,4,${.82*k})`;g.fillRect(0,0,V,VH);glow(g,X,Y-54,150,cl?'rgba(150,235,225,.5)':'rgba(190,220,120,.45)',.65*k);
    if(cl){spr(g,'overflow',17,X,Y,{s:1.15,a:k});g.fillStyle=this.tint(.6*k);g.fillRect(0,Y-20,V,VH);g.fillStyle='rgba(225,255,248,.6)';g.fillRect(0,Y-20+Math.sin(t*.05),V,1.2);return}
    spr(g,'lag',q[0],X,Y,{s:q[1]*(.95+.05*k),a:k})}};
const BREATH=480;

// ---- the drowned
const grease=(x,y,vx,vy)=>G.bolts.push({k:'grease',x,y,vx,vy,r:7,dmg:9,life:130,step(b){b.vy+=.16;b.x+=b.vx;b.y+=b.vy;if(touches(b,8,8)&&(!G.hero.inv||G.hero.dash&&!G.hero.saved)){hurtHero(b.dmg,b.x);return true}if(solidAt(b.x,b.y+3)){for(let i=0;i<5;i++)part({c:'#d8d0a0',r:rnd(1,2.4),x:b.x,y:b.y,vx:rnd(-1.6,1.6),vy:-rnd(.5,2),g:.2,life:18});return true}return false},draw(g,b){g.fillStyle='#4d4a2c';g.beginPath();g.arc(b.x,b.y,7,0,7);g.fill();g.fillStyle='#d8d0a0';g.beginPath();g.arc(b.x-.6,b.y-.8,5.4,0,7);g.fill();g.fillStyle='#f3efcf';g.fillRect(b.x-3,b.y-4,2.4,2)}});
// one of what lives in him. Drawn here: eight pale rings and an opinion
function drawWorm(g,f){const d=f.face,air=!f.ground,n=8;for(let k=0;k<2;k++)for(let i=n-1;i>=0;i--){const q=i/n,x=f.x+d*(9-i*2.9),y=f.y-5-(air?Math.sin(q*3.1)*6:Math.abs(Math.sin(f.t*.16+i*.7))*3.4),r=(5.2-q*2.6)*(k?1:1.28);g.fillStyle=k?f.flash>1?'#fff':i%2?'#d9b9a4':'#efd8c6':'#3a1c18';g.beginPath();g.ellipse(x,y,r,r*.9,0,0,7);g.fill()}g.fillStyle='#5a1016';g.beginPath();g.arc(f.x+d*11,f.y-6,1.8,0,7);g.fill()}

// ---- the Creature from the Brown Lagoon. He was paid to keep this water clean.
function makeCreature(x,y){const A=G.arena,floor=y,f={k:'creature',name:'THE CREATURE FROM THE BROWN LAGOON',boss:1,x,y,w:62,h:100,vx:0,vy:0,face:-1,hp:3120,max:3120,dmg:11,soil:0,soilMax:760,foul:0,flash:0,t:0,st:'stand',ground:true,seq:0,phase:1,n:0,open:0};
  const go=s=>{f.st=s;f.t=0},X=v=>clamp(v,A.x0*T+56,(A.x1+1)*T-56),q=()=>[1,1,.9,.82][f.phase],L=Lagoon,turn=()=>{if(Math.abs(G.hero.x-f.x)>14)f.face=sgn(G.hero.x-f.x)};
  const line=k=>L.says(k,420,V7.boss),stand=()=>{f.y=floor;f.ghost=0;f.harmless=0;f.open=0;f.h=100;L.hold=0;L.want=0;G.movers=G.movers.filter(m=>!m.raft)};
  const next=()=>{const M=f.phase===1?['spit','swing','dive','walk','swing','spit','dive']:f.phase===2?['flood','swing','worms','spit','throw','dive','swing','spit']:['back','swing','worms','spit','flood','back','throw','dive'];go(M[f.seq++%M.length]);f.n=0};
  const mouth=()=>[f.x+f.face*46,f.y-78];
  f.onFoul=()=>{stand();go('sick');Snd.play('roar');mercy(f)};
  f.onDeath=()=>{stand();f.ghost=1;f.foul=0;f.soil=0;go('beaten');L.down()};
  f.step=()=>{if(f.st==='beaten')return;const p=G.hero,k=q(),a=f.t;f.dmg=f.st==='dash'?15:11;
    const ph=f.hp<f.max*.35?3:f.hp<f.max*.68?2:1;if(ph>f.phase&&!/dive|grip|swim|dash/.test(f.st)){f.phase=ph;f.seq=0;if(ph===3){stand();f.harmless=1;go('crack');Snd.play('roar');line('crack');return}line('bottom')}
    switch(f.st){
      case'stand':turn();if(!G.cut&&a>46*k)next();return;
      case'walk':if(a%30===1){turn();Snd.play('stomp');G.shake=Math.max(G.shake,3)}f.x=X(f.x+f.face*.95);if(a>120)go('stand');return;
      // The Violent Discharge: it lands at his feet and walks outward. Over it, or up on something
      case'spit':{const w=Math.round(42*k);if(a<w){turn();if(a===4)line('spit');return}const u=a-w,m=f.phase>2?120:84;if(u===0){Snd.play('roar');Snd.fart('huge',.6)}f.reach=u<84?52+u*5.2:52+Math.max(0,(120-u)*12);if(u%4===0){splash(f.x+f.face*f.reach,floor-2,4,.8);if(u%12===0)Snd.fart('w',.4)}
          if(Math.abs(p.x-f.x-f.face*f.reach)<23&&p.y>floor-34)hurtHero(12,f.x);if(u>m){f.reach=0;go('rest')}return}
      case'rest':if(a>44*k)go('stand');return;
      // The Clogged Artery: low and long. Jump it
      case'swing':{const w=Math.round(36*k);if(a<w){turn();if(a===3){Snd.play('stone');rubble(f.x-f.face*30,f.y-100,6);f.n?0:Math.random()<.5?line('pipe'):L.says('pipe',900)}if(Math.abs(p.x-f.x)>96)f.x=X(f.x+f.face*2.2);return}if(a===w){Snd.play('dash');Snd.play('throw');G.shake=Math.max(G.shake,6)}
          const d=(p.x-f.x)*f.face;if(a<w+12&&d>-26&&d<132&&p.y>floor-40)hurtHero(14,f.x);if(a>w+26){if(f.phase>1&&!f.n){f.n=1;go('swing')}else go('rest')}return}
      case'throw':{const w=Math.round(34*k);if(a<w){turn();return}if(a===w){Snd.play('throw');const d=f.face;G.bolts.push({k:'pipe',x:f.x+d*50,y:floor-15,vx:d*4.6,r:14,dmg:12,life:170,step(b){b.x+=b.vx;if(b.t%7===0)Snd.tone(rnd(240,320),140,.05,{type:'square',v:.05});if(b.x<A.x0*T+16||b.x>(A.x1+1)*T-16){if(b.back)return true;b.back=1;b.vx*=-1;G.shake=5;Snd.play('stone')}if(Math.abs(p.x-b.x)<20&&p.y>floor-24&&(!p.inv||p.dash&&!p.saved))hurtHero(b.dmg,b.x);return false},draw(g,b){spr(g,'lag',9,b.x,b.y,{mid:1,s:1.15,rot:b.t*.3*sgn(b.vx)})}})}if(a>w+30)go('stand');return}
      // Parasitic Communion
      case'worms':if(a===24||a===38||a===52&&f.phase>2)if(G.foes.filter(o=>o.k==='worm'&&!o.dead).length<4){const o=makeFoe(['worm',0,0]);o.x=f.x+f.face*24;o.y=f.y-46;o.st='lunge';o.t=0;o.vx=f.face*rnd(1.4,2.8);o.vy=-rnd(3,4.4);G.foes.push(o);Snd.play('splat');splat(o.x,o.y,5,false,6)}if(a>84)go('stand');return;
      // Septic Undertow: he goes down, and then something comes up where you are
      case'dive':{const w=Math.round(88*k);if(a===2)line('dive');if(a<28){f.harmless=1;if(a%5===0)splash(f.x+rnd(-30,30),floor-3,5,1);return}if(a===28){f.ghost=1;f.hx=f.x;return}const u=a-28;if(u<w)f.hx+=clamp(p.x-f.hx,-2.35,2.35);if(u%6===0)part({c:'rgba(226,212,150,.7)',r:rnd(1.2,3),x:f.hx+rnd(-18,18),y:floor-2,vy:-rnd(.5,1.2),life:20});
          if(u===w)Snd.tone(90,50,.5,{type:'sine',v:.3});if(u===w+20){f.x=X(f.hx);f.ghost=0;f.harmless=1;Snd.clip('rises.mp3',.75);splash(f.hx,floor-3,22,1.8);if(Math.abs(p.x-f.hx)<25&&p.y>floor-28&&!p.dead&&!(p.dash)&&!G.cut){L.hold=120;L.hx=f.hx;p.dash=0;go('grip');f.x=X(L.hx-f.face*70);if(!G.gripHint){G.gripHint=1;UI.say(In.touch?'It has him. Tap anything, fast.':'It has him. Press anything, fast.')}}else{f.open=1.25;go('up')}}return}
      case'grip':f.x=X(L.hx-f.face*70);if(!L.hold){f.harmless=0;go('up');f.t=14}return; // he is already out of the water: 14 skips the climb
      case'up':f.harmless=a<20?1:0;if(a>58*k){f.open=0;go('stand')}return;
      // Baptism of Filth: the square fills up, and he is at home in it
      case'flood':if(a===4){Snd.clip('rises.mp3',.7);line('flood')}if(a===30){L.want=1;Snd.clip('surge.mp3',.7,.8);L.says('rise',200);Snd.tone(60,40,1.6,{type:'sine',v:.3});for(const m of[.2,.5,.8]){const x=(A.x0+(A.x1-A.x0+1)*m)*T;G.movers.push({raft:1,x,x0:x,y:floor,w:62,rx:0,p:1,dx:0})}}if(a>74){f.n=0;f.h=52;go('swim')}return;
      case'swim':{f.y=L.sq.y+20;turn();f.x=X(f.x+f.face*.75);if(a%70===34){Snd.fart('w',.7);const[mx,my]=[f.x+f.face*32,f.y-44];for(const o of[-.6,.2,1])grease(mx,my,clamp((p.x-mx)/46+o,-4.4,4.4),-4.2)}if(a>150){if(++f.n>(f.phase>2?3:2)){L.want=0;go('drain')}else go('aim')}return}
      case'aim':f.y=L.sq.y+20;if(a<20)turn();if(a>46*k){go('dash');Snd.play('dash');splash(f.x,L.sq.y,18,1.6)}return;
      case'dash':f.y=L.sq.y+20;f.x+=f.face*4.7;if(a%3===0)splash(f.x-f.face*20,L.sq.y,3,1);if(f.x<=A.x0*T+56||f.x>=(A.x1+1)*T-56){f.x=X(f.x);f.t=0;f.st='swim';f.face*=-1}return;
      case'drain':f.y=Math.min(floor,L.sq.y+20+(1-L.flood)*20);if(L.flood<.05){stand();go('rest')}return;
      // The Great Backflow: everything the city ever sent him, both sides at once
      case'back':if(a===6)line('back');if(a<34)return;if(a===34){G.shake=16;Snd.play('boom');Snd.play('roar')}for(const[t,d]of[[40,1],[88,-1],[136,1],[136,-1]])if(a===t){L.waves.push({x:d>0?A.x0*T-14:(A.x1+1)*T+14,y:floor,d,t:0});Snd.fart('huge',.5);Snd.clip('surge.mp3',.6)}if(a>230){f.open=1.7;go('kneel');L.says('collar',300)}return;
      case'kneel':if(a%20===0)gas(f.x+rnd(-20,20),f.y-60,.6);if(a>150){f.open=0;go('stand')}return;
      case'crack':if(a===36){Snd.play('stone');Snd.play('boom');G.shake=18;freeze(12);rubble(f.x+f.face*20,f.y-80,14);splat(f.x+f.face*16,f.y-50,20,true,16)}if(a>84){f.harmless=0;next()}return;
      case'sick':if(a%18===0)gas(f.x+f.face*20,f.y-70,.7);if(a>112&&!f.foul||a>190)go('stand');return;
    }};
  f.draw=g=>{const a=f.t,k=q(),S=1.12;if(f.st==='dive'&&a>=28){const u=a-28;g.save();g.globalAlpha=.5+Math.min(.4,u*.006);g.fillStyle='#1c1206';g.beginPath();g.ellipse(f.hx,floor+1,25+Math.sin(G.t*.2)*2,6,0,0,7);g.fill();g.strokeStyle=u>88*k?'#ff5a3c':'#d8c070';g.lineWidth=1.5;for(let i=0;i<2;i++){g.beginPath();g.ellipse(f.hx,floor+1,(25-i*9),6-i*2,0,G.t*.15+i,G.t*.15+i+4.4);g.stroke()}g.restore()}
    if(f.ghost&&f.st!=='beaten'){f.ly=null;return}const sh=f.phase>2&&!(f.st==='crack'&&a<36)?'overflow':'creature',w=36*k;let i={stand:0,walk:1+(a>>3)%3,spit:a<42*k?7:8,rest:0,swing:a<w?10:11,throw:a<34*k?10:9,worms:13,dive:6,grip:9,up:a<18?12:0,flood:4,swim:15,aim:15,dash:15,drain:15,back:a<34?4:12,kneel:16,crack:a<36?13:4,sick:14,beaten:a<90?16:17}[f.st];
    const tell=f.st==='swing'&&a<w||f.st==='spit'&&a<42*k||f.st==='aim'||f.st==='throw'&&a<34*k,wet=/swim|aim|dash|drain/.test(f.st),o={flip:f.face>0,s:S,flash:f.flash>1?'rgba(255,255,255,.5)':tell&&G.t%8<4?'rgba(255,60,60,.3)':null,soil:f.st==='beaten'?0:f.soil/f.soilMax,sy:1+Math.sin(G.t*.05)*.008};
    let x=f.x+(tell?Math.sin(G.t*1.7)*1.3:0),y=f.y+2;if(wet)y=f.st==='drain'?f.y+4:L.sq.y+18+Math.sin(G.t*.08)*2;y+=f.st==='dive'?a*4.2:f.st==='up'&&a<14?(14-a)*7:f.st==='grip'&&a<9?(9-a)*11:0;
    // he never snaps to a new height: whatever he was doing, he gets there in a few frames
    if(f.ly!=null&&f.ls!==f.st&&Math.abs(y-f.ly)>7){f.lo=f.ly-y;f.lt=0}f.ls=f.st;if(f.lo){const u=++f.lt/14; /* pictures, not ticks: a hit that stops the clock does not stop him */if(u<1)y+=f.lo*(1-u)*(1-u);else f.lo=0}f.ly=y;const sink=y>floor+3;
    if(sink){g.save();g.beginPath();g.rect(f.x-140,floor-260,280,260);g.clip()}spr(g,sh,i,x,y,o);if(sink)g.restore();
    if(f.st==='kneel')glow(g,f.x+f.face*22,f.y-66,36,'rgba(255,210,90,.9)',.5+Math.sin(G.t*.2)*.2);
    if(f.st==='spit'&&f.reach){const[mx,my]=mouth(),ex=f.x+f.face*f.reach,P=[];for(let j=0;j<=12;j++){const t=j/12;P.push([mx+(ex-mx)*t+Math.sin(G.t*.8+j)*1.4,my-24*Math.sin(t*2.2)*(f.reach/300)+(floor-my)*t*t])}rope(g,P,17,1);glow(g,ex,floor-6,30,'rgba(190,255,90,.6)',.4)}};
  return f}
