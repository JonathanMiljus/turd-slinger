// CHAPTER X: Beneath the Aqueduct. The first level again, end to end, and everything in it is overdue. This is the last one.
// Built by hand like Level I, in the same order: road, arches, sewer, courtyard. What is its own here: the Overdue, the falling arches, the Backflow (river), the Countess and her candle,
// the inside of Frankula, a fight in five parts (save.part 0 to 4), and the end. The whole game has taught one move: let go of everything and wait. Here it wins.
const LASTDEF={id:10,name:'Beneath the Aqueduct',w:W0,last:1,gold:1,look:{back:'lastroad',low:'belly',pal:['rgba(92,22,34,.36)','#d99a86','#3c1a1e','#e8b09c'],pal2:['rgba(170,58,84,.52)','#f0b0a8','#7a2f40','#f6c4ba']},
  zone:(x,y)=>x>=308*T?'lab':(y>43.5*T&&x>95*T&&x<198*T)?'sewer':'deep',scale(){},
  sanctums:[{x:7,y:40},{x:65,y:40},{x:106,y:55},{x:202,y:40},{x:260,y:40}],cats:[],vials:[],relics:[],walls:[],movers:[],ambush:[],hints:[],roofs:[],
  gate:59,arch:[71,78,85,92,99],gloom:[205,257],
  urns:[[17,40],[35,33],[56,40],[63,40],[68,40],[208,40],[258,40]],
  enemies:[['over',19,40],['over',23,40],['over',27,40],['over',34,33],['over',40,40],['over',51,40],['over',54,40],['over',75,40],['over',88,40],['over',96,40]],
  decor:[[2,14,40],[4,18,40],[4,23,40,1],[5,33,40],[2,50,40],[2,67,40],[5,82,40],[4,94,40,1],[2,203,40],[2,264,40],[4,268,40],[2,284,40]],
  arenas:{deep:{x0:266,x1:302,y:40,gates:[[265,16,24],[303,16,24]],trigger:273}}};
const V10={
  open:[['','The same road. The same arches. The moon has gone red, and nobody has looked up.'],['','Nothing in the world has gone in nine days.'],[S,'I know the way.'],['','SCATMAN walks on his left. Deuce Lee walks on his right. The cat walks where it likes.',0,'by'],[M5,'I have walked this road before. I was somebody else.',0,'by'],['deuce','I counted them out. I will count them back in.',0,'by']],
  gate:[['','The gate is shut. Wherewolf opens it. He has stopped pretending that he cannot.','chain','wolf']],
  arches:[['','The arches are coming down, one at a time, and in order.',0,'by'],['deuce','Left. Then right. Then do not be there.',0,'point'],[M5,'The sky is coming down. Walk between.',0,'point']],
  creature:[['creature','It is all behind me. All of it. I cannot hold the water any longer.',0,'hold'],['creature','Nobody has paid for this crossing.',0,'hold'],['','The water in the sewer has stopped. Then it remembers.','groan','hold'],['creature','Hold your breath, magician.',0,'hold']],
  dark:[['','The Countess is standing in the dark. She has never washed it out.',0,'candle'],['countess','One candle. It is all I have left that is clean.',0,'candle','peace'],['countess','Stay close. I do not do this for guests.',0,'candle','peace']],
  meet:[['','Frankula is waiting where he waited the first time.'],['frankula','Hello again, magician. I ate everything.',0,0,'full'],[S,'Where’s the cat?','vo_cat'],['frankula','What cat?',0,0,'full'],['','A small silver bell rings. It is inside him.','bell','paw'],[S,'Give them back.',0,'paw'],['frankula','I am still hungry. I thought you should know.',0,0,'full']],
  gulp:[['','He is swallowed, politely.',0,'gulp'],[M5,'He has swallowed him. Give him a moment.',0,'gulped']],
  inside:[['','It is warm in here, and very dark, and it is purring.',0,'warm'],['','A thousand cats are asleep. One of them is not. He looks at the Slinger as if this were his fault.',0,'warm'],['','Nobody can carry a thousand cats. He asks them to wait. They were going to.','m_offended','ask'],[S,'Wait here.',0,'ask'],[S,'I’ll be back.','m_sigh','ask']],
  out:[['frankula','That tickles.',0,0,'full']],
  held:[['frankula','They are asleep, brother. Can I keep them?','belly','sat','full'],['','Dracenstein hangs over the square like a weight. He has stopped making speeches.',0,'hang'],['dracenstein','You gave me one day. I have taken all the others.',0,'hang','white'],['dracenstein','I do not release. I withhold.',0,'hang','white']],
  sew:[['','He takes out a needle, and he stitches his brother to himself. It takes a while. They argue.','sew','sew'],['dracenstein','Hold still, Frankula.','sew','sew','whole'],['frankula','Are we one brother now?',0,'sewn','whole'],['dracenstein','At last. I am whole.',0,'sewn','whole'],[S,'Not for long.',0,'sewn',0,'slinger_x_6']],
  stop:[['dook','My son. The pipe is broken. I must be brief.','gas','pipe'],['dook','Never force what must come naturally.',0,'pipe']],
  free:[[S,'You’re about to have a shitty day.',0,'dread'],['','Three hundred years of everybody’s days go up into the sky, and home.','light','sky'],['','In every house in the world, somebody closes a small door, and sits down, and is very surprised.',0,'homes'],['','Then something enormous, slowly.','gerald','rise'],['dracenstein','Goodbye, Gerald.',0,'rise','whole'],['dook','You were my most difficult student. I am glad that it was you.',0,'pipe'],[M5,'It was never a weapon. It was how we called them home.',0,'song'],['','SCATMAN sings the end of it, alone. Then he is not alone.',0,'song']],
  come:[['','Then the cats. One at a time, unharmed and disgusted.',0,'come']],
  count:[[S,'How many?',0,0,0,'slinger_x_8'],['deuce','All of them.',0,0,0,'deuce_x_6'],['deuce','And one who walked.',0,'one'],[S,'Good.',0,'one',0,'slinger_x_9'],[M5,'I can hear the city from here. It is relieved.']],
  sit:[['frankula','Brother. I’m not hungry.',0,'sit','whole'],['dracenstein','No, Frankula. Nor am I.',0,'sit','whole'],['','They do not get up again.',0,'asleep'],['','Neither does the Slinger. He is lying on the stones where the bell first rolled.',0,'lie']],
  last:[['dook','All that is surrendered shall return.',0,'black'],['','A small weight settles on his chest.','bell','black'],[S,'There you are.','purr','seven',0,'slinger_x_10'],[S,'Mr. Meow Meow.','purr','seven',0,'slinger_x_11'],['','It has seven left. That will do.',0,'seven']],
  // spoken while he plays. Keys are the moments, see Last.says()
  play:{their:[[S,'It’s their day.']],loose:[['deuce','Somebody has loosened that one.']],lives:[['countess','They have nine lives each. They lend them out, if they like you.']],go:[['countess','Go on. I will hold the light.']],foot:[[M5,'He is standing on my foot.']],still:[['frankula','Please hold still. It is easier.']],small:[['frankula','You are very small in there.']],
    said:[['dracenstein','This is what they never said.']],wept:[['dracenstein','This is what they never wept.']],dinner:[['dracenstein','And this is dinner.']],
    scythe:[[M5,'My scythe goes in. It does not come out.']],think:[['frankula','I do not like it in here, brother. I can hear you thinking.'],['dracenstein','Do not talk with my mouth, Frankula.']],strike:[['dracenstein','Strike me. I will keep it.']],keeps:[['deuce','He does not dodge. He keeps it.']],
    lower:[['','The Slinger lowers both hands.']],fly:[['','One fly lands.']],why:[['dracenstein','Why have you stopped?']],funny:[['frankula','Brother, I feel funny.']],sound:[['dracenstein','What is that sound?']],no:[['dracenstein','No. Not in front of him.']],down:[[M5,'Put your hands down, magician.']],kitten:[['deuce','Be still. I have seen you be still. It was for a kitten.']]},
};
KIND.over={w:16,h:40,hp:2.4,dmg:8,soilMax:10};STRIDE.over=30;ORBS.over=10;
const PLEAS=['Please.','Nine days.','Is it today?','Sir. Sir.','I beg you.','Anything.'],THANKS=['Thank you.','Oh.','At last.','Bless you.','Oh, thank you.'];
// nine days late. They are not evil. They are asking, all at once
AI.over=(f,p)=>{f.vy=Math.min(f.vy+.3,6);if(f.st==='wait'){f.vx=0;if(near(f,p,250,90)){f.st='walk';f.t=0}return}const c=Last.cand,d=p.x-f.x;f.face=sgn(d);let v=Math.abs(d)>12?f.face*.6:0;
  if(c){const L=f.x-c.x;if(Last.lit(p.x)&&!c.end){v=Math.abs(L)<104?sgn(L)*.95:Math.abs(L)<116?0:-sgn(L)*.8}else if(!c.end)v=Math.abs(d)>8?f.face*1.5:0;if(Math.abs(v)>.1&&Last.lit(p.x)===false)f.face=sgn(v)}
  if(v&&f.ground&&edgeAhead(f))v=0;f.vx+=clamp(v-f.vx,-.12,.12);if(f.t%210===60&&onScreen(f)&&!G.cut)float(f.x,f.y-50,PLEAS[Math.random()*PLEAS.length|0],'#e8dcc0')};

// ---- Deuce Lee. He walks behind SCATMAN, kicks what comes close, and counts
const Duo={
  reset(){Object.assign(this,{x:G.hero.x-58,y:G.hero.y,face:1,vy:0,st:'',t:0,ph:0,v:0,cd:80,air:0,hit:0,up:0,leap:7,run:0,stood:true})},
  floor:(x,y)=>Ally.floor(x,y),under:(x,y)=>Ally.under(x,y),land(){Ally.land.call(this)},
  stand(x,y){if(Math.abs(x-this.x)>3){this.face=sgn(x-this.x);this.x+=clamp((x-this.x)*.12,-2.4,2.4)}else this.face=sgn(G.hero.x-this.x)||1;this.y=this.floor(this.x,y)??y},
  step(){const x=this.x,y=this.y;this.t++;if(this.cd)this.cd--;this.act();const dx=this.x-x,dy=this.y-y;if(Math.abs(dx)>40||Math.abs(dy)>60)return;this.v+=(Math.abs(dx)-this.v)*.3;this.up+=(dy-this.up)*.4;this.run=this.v>(this.run?1.2:1.5)?1:0;this.ph+=Math.abs(dx)/(this.run?13:12);
    if(!this.st&&!this.under(this.x,this.y)){this.air++;this.leap=this.air<4?6:this.up<-1?6:this.up<1.1?7:8}else{if(this.air>9)this.hit=9;this.air=0;if(this.hit)this.hit--}},
  act(){const p=G.hero;if(G.cut&&/^(by|point|one)$/.test(G.cut.show||''))return this.stand(p.x+46,p.y);
    if(this.st==='kick'){this.land();if(this.t===9){Snd.play('throw');for(const f of G.foes)if(!f.dead&&!f.ghost&&!f.boss&&(f.x-this.x)*this.face>-14&&(f.x-this.x)*this.face<56&&Math.abs(f.y-this.y)<44)harm(f,18,14,this.face)}if(this.t>26){this.st='';this.cd=110}return}
    if(!G.cut&&!this.cd&&this.stood&&!Last.cand){const f=G.foes.find(f=>!f.dead&&!f.ghost&&!f.boss&&f.st!=='wait'&&Math.abs(f.x-this.x)<46&&Math.abs(f.y-this.y)<26);if(f){this.face=sgn(f.x-this.x);this.st='kick';this.t=0;return}}
    const L=Pass.trail,go=G.t-Pass.moved<8;let n=Math.max(0,L.length-26);if(!go)while(n<L.length-1&&!this.under(L[n][0],L[n][1]))n++;const q=L[n];if(!q)return this.land();const dx=q[0]-this.x,dy=q[1]-this.y;
    if(Math.abs(dx)>260||Math.abs(dy)>120){if(this.under(q[0],q[1])){this.x=q[0];this.y=q[1];this.vy=0}else this.land();return}
    if(Math.abs(dx)>14||go&&Math.abs(dy)>10||!go&&dy<-10&&this.under(q[0],q[1])){this.x+=clamp(dx*.16,-3.4,3.4);if(Math.abs(dx)>4)this.face=sgn(dx);if(go||dy<-10){this.y+=dy*.28;this.vy=0;this.stood=this.under(this.x,this.y)}else this.land()}else this.land()},
  draw(g){const o={flip:this.face>0,s:.86},y=this.y+1,t=this.t;if(this.st==='kick')return spr(g,'deuce',t<6?2:t<19?5:2,this.x+(t>5&&t<19?this.face*6:0),y,o);if(G.cut&&(Show.is('point')||Show.is('one')))return spr(g,'duo',11,this.x,y,o);
    if(this.air>3)return spr(g,'duo',this.leap,this.x,y,o);if(this.hit&&this.v<1.4)return spr(g,'duo',9,this.x,y,o);if(this.v<.2)return spr(g,'duo',10,this.x,y,{...o,sy:1+Math.sin(G.t*.05)*.012});
    if(this.run)return spr(g,'duo',Math.floor(this.ph)%6,this.x,y,o);spr(g,'deuce',[9,8,10,8][Math.floor(this.ph)%4],this.x,y,o)}};

const FLOW=55*T-50; // where the top of the water is while it carries him
const LEDGES10=[[314,33,6],[328,33,6],[321,30,5],[313,27,5],[321,24,6],[331,21,5],[322,18,5],[313,15,6],[321,12,7]];
const Last={
  // everybody he has saved in the whole game. Level IX remembers the number, and what it cost
  fresh(){const c=[9,8,7,6,5,4,3,2,1].map(n=>Save.load(n)).find(Boolean),p=Save.load(9)||Save.load(8)||Save.load(7)||Save.load(6)||Save.load(5)||Save.load(4),s=Object.assign(Save.fresh(),{ch:10,spatter:1,gas:1,weight:1,strays:0,ruined:0,heard:0,open:0,wet:0,part:0});for(const q of SPELLS)s.xp[q.id]=Math.max(EVOLVE[1],c&&c.xp[q.id]||0);
    s.vials=(1<<Math.max(4,c?Math.min(5,bits(c.vials)):4))-1;s.herd=p?p.herd+bits(p.cats):1031;return s},
  // the ones with a name, in the order he met them. Two are missing: one of them walked, and the other is late
  named(){const m=Ledger.d.met,L=[...HERD.slice(1).map(q=>q.c),SNOWBALL,...Object.values(CATS).flat()];return L.filter((c,i)=>L.indexOf(c)===i&&c.n!=='Midnight'&&(m[c.n]||i<HERD.length-1))},
  start(s,fresh){if(s.done)s.part=0;G.time=s.time||0;G.seen=new Set(s.seen||[]);if(fresh)Save.wipe();G.mode='play';UI.show(null);Snd.duck(1);this.load();reset();Descent.beaten=0;G.fade=40;Snd.music(tune('stage'));Save.write();
    if(s.heard)UI.card('Chapter X',LEVEL.name);else opening(V10.open,()=>{s.heard=1;Save.write();UI.card('Chapter X',LEVEL.name)})},
  tiles(s){const LW=W0,LH=H0,M=new Uint8Array(LW*LH),fill=(x,y,w,h,t=1)=>{for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)if(i>=0&&j>=0&&i<LW&&j<LH)M[j*LW+i]=t},carve=(x,y,w,h)=>fill(x,y,w,h,0),ledge=(x,y,w)=>fill(x,y,w,1,2);
    fill(0,40,LW,20);fill(0,0,2,40);ledge(24,36,5);ledge(31,33,5);ledge(38,30,5);carve(44,40,4,4);fill(44,43,4,1,4);
    carve(104,40,6,15);ledge(104,51,3);ledge(107,48,3);ledge(104,45,3);ledge(107,42,3);fill(110,0,3,46);carve(96,46,101,9);if(s.cp<3)carve(192,40,5,6);
    fill(306,0,34,60);carve(312,6,26,32);for(const[x,y,w]of LEDGES10)ledge(x,y,w);return M},
  load(){const s=G.save;useLevel({...LASTDEF},this.tiles(s));G.hinted={};G.told10=new Set();G.mile=Math.floor(s.ruined/25);Object.assign(G.zoneMix,{road:0,sewer:s.cp===2?1:0,lab:0,deep:s.cp===2?0:1});Descent.paint();G.curtain=0},
  reset(){Pass.reset();Ally.reset();Duo.reset();const s=G.save;Object.assign(this,{told:-9e3,fall:0,ride:null,up:null,cand:null,dk:0,in:0,fin:null,wolf:null,thanks:[],sat:0,gulp:0,q:0,busy:0,tries:0,stuck:0,cradle:0,seq:0,bk:0});Object.assign(G.hero,{held:false,gone:0,lie:0});Snd.mum=0;document.body.classList.remove('hush','finale');
    if(!s.open)setGates({gates:[[LEVEL.gate,16,24]]},1);for(const f of G.foes)this.overdue(f)},
  overdue(f){f.who=(this.seq=(this.seq||0)+1)%3;f.draw=g=>{if(!onScreen(f,60))return;const w=Math.abs(f.vx)>.12,u=(f.anim||0)/3;spr(g,'over',f.who*2+(w?Math.floor(u)%2:0),f.x,f.y+1,{flip:f.face>0,s:1.04,rot:f.sung>0?Math.sin(G.t*.26)*.13:Math.sin(G.t*.5+f.who)*.012,sy:w?.985+Math.abs(Math.sin(u*3.14))*.03:1+Math.sin(G.t*.12+f.who*2)*.014,flash:f.flash>1?'rgba(255,255,255,.7)':null})};
    f.onDeath=()=>{f.dead=2;Ledger.kill('over');Descent.ruin(f);splat(f.x,f.y-8,8,true);orbs(f.x,f.y-22,ORBS.over);Snd.play('kill');Snd.fart('w',.7);float(f.x,f.y-52,THANKS[Math.random()*THANKS.length|0],'#ffe9b0');this.thanks.push({x:f.x,y:f.y,i:f.who*2,t:0,d:-1});if(Math.random()<.2)G.items.push({k:'heart',x:f.x,y:f.y-14,vy:-2,t:0});if(!G.told10.has('their')&&this.says('their',0))G.told10.add('their')};return f},
  // one of these lines, if nobody else is speaking
  says(k,gap=300){if(G.cut||Bark.cur||Bark.q.length||G.t-this.told<gap)return false;const L=V10.play[k];if(!L)return false;this.told=G.t;Bark.say(L.map(l=>[l[0]||'narrator',l[1],SAYS[(l[0]||'narrator')+'|'+l[1]]]));return true},
  once(k,gap){if(!G.told10.has(k)&&this.says(k,gap))G.told10.add(k)},

  // ---- where he is, and what happens there. Always true: nothing of the Descent happens here
  check(){const s=G.save,p=G.hero,x=p.x/T,A=LEVEL.arenas.deep;if(this.ride||this.up||this.in||this.fin||!s.heard)return true;const told=G.told10;
    if(!s.open&&x>LEVEL.gate-8&&p.ground){p.vx=0;p.face=1;this.wolf={x:G.cam.x-40,t:0};UI.talk(V10.gate,()=>{this.openGate()});return true}
    if(s.open&&!this.fall&&x>63&&x<101&&p.ground){const go=()=>{this.fall=1};if(told.has('arches'))go();else{told.add('arches');p.vx=0;UI.talk(V10.arches,go)}return true}
    if(p.y>50*T&&p.ground&&x<190){this.enter(2);const go=()=>this.flood();p.vx=0;p.face=1;if(s.wet)after(26,go);else UI.talk(V10.creature,()=>{s.wet=1;Save.write();go()});this.up={wait:1};return true}
    if(!this.cand&&x>LEVEL.gloom[0]+3&&x<LEVEL.gloom[1]&&p.ground){this.cand={x:(LEVEL.gloom[0]+9)*T,y:40*T,a:0,go:0,next:G.t+60};if(!told.has('dark')){told.add('dark');p.vx=0;p.face=1;UI.talk(V10.dark)}return true}
    if(!G.arena&&x>A.trigger&&x<A.x1&&p.ground)this.boss(A);return true},
  enter(i){const s=G.save,p=G.hero;if(s.cp!==i){s.cp=i;G.lastCp=i;p.hp=p.max;p.spared=0;s.huts=Pause.huts()|1<<i;Save.write()}},
  openGate(){const s=G.save;s.open=1;setGates({gates:[[LEVEL.gate,16,24]]},0);Snd.play('stone');Snd.play('boom');G.shake=9;rubble(LEVEL.gate*T,40*T-20,12);if(this.wolf)this.wolf.done=1;Save.write()},

  // ---- every tick
  step(){const p=G.hero,t=G.t;for(const q of this.thanks){q.t++;if(q.t>26)q.x+=q.d*1.5}this.thanks=this.thanks.filter(q=>q.t<150);
    if(p.dead){Snd.mum=0;document.body.classList.remove('hush');p.held=false;Ally.land();Duo.land();return}
    if(this.fin||this.ride||this.up||this.in){Ally.off=false;if(/^(in|out)$/.test(Ally.st))Ally.st='walk'}
    if(this.fin)return this.ending();if(this.ride)return this.river();if(this.up)return this.fly();if(this.in)return this.inside();
    const w=this.wolf;if(w&&!w.done){w.t++;w.x=Math.min(w.x+3.4,LEVEL.gate*T-66)}
    Pass.herd();Ally.step();Duo.step();this.arches();this.candle();this.stop()},

  // the arches come down in order, left to right, and he runs between the shadows
  arches(){const p=G.hero,x=p.x/T;if(!this.fall||x<61||x>105||p.y>42*T){if(this.fall&&(x<58||x>112))this.fall=0;return}if(G.cut)return;const t=this.fall++;if(t===200)this.once('loose',60);
    LEVEL.arch.forEach((a,i)=>{const n=(t-20-i*46)%310;if(t<20+i*46)return;const X=a*T+8,Y=40*T;if(n===34)Snd.hiss(200,1800,.4,{v:.2});if(n===56){Snd.clip('arch.mp3',.8);Snd.play('boom');G.shake=Math.max(G.shake,13);rubble(X-22,Y-6,8);rubble(X+22,Y-6,8);for(let k=0;k<9;k++)part({c:'rgba(150,110,110,.5)',r:rnd(3,8),x:X+rnd(-50,50),y:Y-rnd(0,12),vx:rnd(-2,2),vy:-rnd(.2,1.4),life:rnd(20,40)|0,puff:1});if(Math.abs(p.x-X)<44&&p.y>Y-60)hurtHero(20,X);for(const f of G.foes)if(!f.dead&&!f.boss&&Math.abs(f.x-X)<46)harm(f,99)}})},
  fallen(i){const t=this.fall-20-i*46;return this.fall&&t>=0?t%310:-1},

  // ---- the Great Backflow. The whole sewer of Level I in one ride. Jump what floats, go under what hangs
  flood(){const p=G.hero;this.up=null;this.ride={x:p.x,t:0,d:0,v:0,air:0,L:[[126,0],[136,1],[145,0],[153,0],[162,1],[171,0],[178,1],[186,0]].map(([x,k])=>({x:x*T,k,hit:0}))};Snd.play('boom');Snd.clip('surge.mp3',.9);G.shake=16;if(!G.flowHint){G.flowHint=1;UI.say(In.touch?'Jump over what floats. Hold the stick down to go under what hangs.':'Jump over what floats. Hold down to go under what hangs.')}},
  river(){const p=G.hero,r=this.ride;r.t++;if(G.cut)return;r.x+=Math.min(3.05,.4+r.t*.05);if(r.t%130===0)Snd.clip('surge.mp3',.6);G.shake=Math.max(G.shake,1.6);p.held=true;p.dash=0;p.face=1;
    if(In.edge.jump>0&&!r.air){In.edge.jump=0;r.air=1;r.v=-6;Snd.play('jump');splash(p.x,FLOW,8,1)}
    if(r.air){r.v+=.3;r.d+=r.v;if(r.d>=0&&r.v>0){r.air=0;r.d=0;splash(p.x,FLOW,12,1.2);Snd.play('splat')}}else r.d+=((In.y>.45?31:0)-r.d)*.2;
    p.x=r.x;p.y=FLOW+14+r.d+(r.air?0:Math.sin(r.t*.13)*2);p.vx=0;p.vy=r.air?r.v:.6;p.ground=false;p.coy=0;p.air=1;
    for(const o of r.L)if(!o.hit&&Math.abs(o.x-p.x)<16&&(o.k?p.y-34<FLOW-3:p.y>FLOW-20)){o.hit=1;hurtHero(10,o.x);splash(o.x,FLOW,10,1.2);Snd.play(o.k?'clang':'stomp');if(!o.k)splinters(o.x,FLOW+6,8)}
    for(const[q,k]of[[Ally,46],[Duo,84]]){q.x=p.x-k;q.y=FLOW+22+Math.sin(r.t*.12+k)*3;q.face=1;q.air=9;q.leap=q===Ally?14:7;q.vy=0;q.st=q===Ally?'walk':''}
    if(r.t%2===0)splash(p.x-rnd(20,120),FLOW+4,2,1);if(r.x>193.6*T){this.ride=null;this.up={x:r.x,y:p.y,v:-11.2,t:0};Snd.play('boom');Snd.clip('surge.mp3',.8);G.shake=14}},
  fly(){const p=G.hero,u=this.up;if(u.wait){Pass.herd();Ally.step();Duo.step();return}u.t++;p.held=true;u.v=Math.min(u.v+.24,6.5);u.y+=u.v;if(u.y<39*T)u.x+=1.75;if(u.t%2===0)splash(194.5*T,Math.max(u.y+20,40*T-6),5,1.6);p.x=u.x;p.y=u.y;p.vx=0;p.vy=u.v;p.ground=false;p.face=1;
    if(u.v>0&&u.y>=40*T){this.up=null;p.held=false;p.y=40*T;p.x=Math.max(u.x,199*T);p.vy=0;p.ground=true;this.enter(3);for(let j=40;j<46;j++)for(let i=192;i<197;i++)map[j*LW+i]=BASE_MAP[j*LW+i]=1;dirty();splash(p.x,p.y-4,30,2);Snd.play('stomp');G.shake=8;Pass.trail=[];Object.assign(Ally,{x:p.x-24,y:p.y,air:0,st:'walk',cd:90});Object.assign(Duo,{x:p.x-50,y:p.y,air:0});for(const f of Pass.line){f.x=p.x-70;f.y=p.y}}},

  // ---- the Countess, and the only candle. Inside its light the Overdue are polite
  lit(x){const c=this.cand;return!!c&&Math.abs(x-c.x)<98},
  candle(){const c=this.cand,p=G.hero,[a,b]=LEVEL.gloom,on=!G.arena&&(c?!c.end:p.x>(a-1)*T)&&p.x>(a-6)*T&&p.x<(b+4)*T;this.dk+=((on?.95:0)-this.dk)*.03;if(!c)return;if(c.end){if(G.t%90===0)c.end++;return}
    if(!G.cut&&Math.abs(p.x-c.x)<124&&c.x<b*T){c.x+=.86;c.a+=.86;c.go=8}else if(c.go)c.go--;if(c.x>232*T)this.once('lives',60);if(c.x>=b*T){c.end=1;this.once('go',0);for(const f of G.foes)if(f.k==='over'&&!f.dead)f.st='walk';return}
    if(!G.cut&&G.t>c.next){c.next=G.t+74;if(G.foes.filter(f=>f.k==='over'&&!f.dead&&Math.abs(f.x-c.x)<420).length<6){const d=Math.random()<.5?-1:1,X=clamp(c.x+d*(G.view/2+rnd(10,50)),(a-3)*T,(b+6)*T);if(Math.abs(X-c.x)>120){const f=this.overdue(makeFoe(['over',0,40]));f.x=X;f.st='walk';f.t=rnd(0,120)|0;G.foes.push(f)}}}
    if(!this.lit(p.x)&&!G.cut&&!G.darkHint){G.darkHint=1;UI.say('Outside her light they cannot tell him from a door.')}},

  // ---- THE FIGHT. If he dies he starts again at the part he reached
  boss(A){const s=G.save;Story.enter(A);G.foes=[];this.cand=null;this.wolf=null;Snd.music('omen');if(s.part>0)return this.begin(s.part);const f=makeFilled((A.x1-8)*T,A.y*T);f.harmless=1;G.foes.push(f);UI.talk(V10.meet,()=>{f.harmless=0;this.fight(f)})},
  fight(f){G.boss=f;UI.boss(f);Snd.music(tune('boss'))},
  part(n){const s=G.save,p=G.hero;s.part=n;p.hp=Math.min(p.max,p.hp+p.max*.5);p.spared=0;Save.write();this.begin(n)},
  begin(n){const A=LEVEL.arenas.deep,p=G.hero,Y=A.y*T;G.bolts.length=0;G.shots.length=0;
    if(n===1)return this.belly();this.sat=n===2?1:0;this.cradle=n<5?1:0;
    if(n===2){const f=makeWithheld((A.x0+22)*T,Y);f.harmless=1;G.foes=[f];return UI.talk(V10.held,()=>{f.harmless=0;this.fight(f)})}
    if(n===3||n===4){const f=makeWhole(clamp(G.boss?G.boss.x:(A.x1-9)*T,(A.x0+10)*T,(A.x1-7)*T),Y);G.foes=[f];if(n===3){f.harmless=1;UI.boss(null);return UI.talk(V10.sew,()=>{f.harmless=0;G.shake=10;Snd.play('roar');this.fight(f)})}this.fight(f);return this.hush()}
    this.release()},
  // he is polite about it
  swallow(f){const p=G.hero;G.bolts.length=0;G.shots.length=0;G.sup=null;G.mono=null;G.tides.length=0;p.dash=0;p.vx=0;f.harmless=1;f.st='gulp';f.t=0;f.face=sgn(p.x-f.x);this.gulp=1;Snd.music('omen');UI.boss(null);UI.talk(V10.gulp,()=>{G.boss=null;this.gulp=0;this.part(1)})},
  belly(){const p=G.hero;this.in=1;this.b={t:0};G.arena=null;G.boss=null;UI.boss(null);G.foes=[];setGates(LEVEL.arenas.deep,0);Object.assign(p,{x:317*T,y:33*T,vx:0,vy:0,face:1,gone:0,held:false,ground:true,inv:60});Object.assign(G.zoneMix,{road:0,sewer:0,lab:1,deep:0});G.fade=40;camera(true);Snd.music('asleep');UI.talk(V10.inside,()=>UI.say('There is light at the top. It is his mouth.'))},
  pool:()=>(35.4-1.7*Math.sin(G.t*.021))*T,
  inside(){const p=G.hero,b=this.b;b.t++;Snd.air('purr.mp3',.5);p.inv=Math.max(p.inv,2);const y=this.pool();if(p.y>y+6&&!G.cut){p.vy=Math.max(p.vy-.66,-2.7);p.coy=6;p.air=0;if(G.t%9===0)part({c:'rgba(255,214,150,.6)',r:rnd(1,2.4),x:p.x+rnd(-9,9),y:y,vy:-.5,life:26})}
    if(!G.cut&&b.t>340)this.once('small',0);if(G.t%230===0&&!G.cut&&!Snd.vo)Snd.meow('m_snore',.4,rnd(.8,1.2));
    if(p.y<10.5*T&&!G.cut&&!b.out){b.out=1;p.vx=0;UI.talk(V10.out,()=>{const A=LEVEL.arenas.deep;this.in=0;G.arena=A;setGates(A,1);Object.assign(p,{x:(A.x0+9)*T,y:(A.y-5)*T,vx:-2,vy:-3,face:1,inv:120});Object.assign(G.zoneMix,{lab:0,deep:1});G.fade=30;G.shake=12;Snd.play('burst');splat(p.x,p.y-20,14,true);Object.assign(Ally,{x:p.x-40,y:A.y*T,st:'walk',cd:120});Object.assign(Duo,{x:p.x-66,y:A.y*T,st:''});Pass.trail=[];camera(true);Snd.music('omen');this.part(2)})}},
  sew(){G.boss=G.foes.find(f=>f.boss);this.part(3)},

  // ---- Stop. The gold bar will not fill for a man who is pushing. He takes both thumbs off, and it fills by itself
  hush(){this.q=0;this.busy=0;this.stuck=0;G.supHint=1;const f=G.boss;f.harmless=1;UI.talk(V10.stop,()=>{f.harmless=0;f.st='wait4';f.t=0})},
  stop(){const s=G.save,p=G.hero,f=G.boss;if(!f||f.k!=='whole'||s.part<3)return;p.rage=0;if(G.cut){this.calmed(0);return}
    if(s.part===3){const t=f.age;if(t>150)this.once('scythe',120);if(t>520)this.once('think',120);if(t>1020)this.once('strike',120);if(t>1380)this.once('keeps',120);if(t>200&&!G.keepHint){G.keepHint=1;UI.say('Nothing hurts them. The gold bar will not fill.')}if(t>1750&&f.st==='stand'&&!Bark.cur&&!Bark.q.length&&p.ground){s.part=4;Save.write();G.bolts.length=0;p.hp=Math.min(p.max,p.hp+p.max*.5);this.hush()}return}
    Ally.cd=60;const h=In.held,e=In.edge,push=In.fire||In.cast||Math.abs(In.x)>.3||Math.abs(In.y)>.3||h.jump||h.dash||e.jump>0||e.dash>0||e.fire>0||e.cast>0||e.reckon>0||e.ally>0;
    if(push||!p.ground||p.hurt){if(this.q>40){this.tries++;Snd.play('page');UI.caption('');Bark.clear();this.told=-9e3;if(this.tries===1)this.says('down',0);else if(this.tries===2)this.says('kitten',0);else UI.say(In.touch?'Take both thumbs off the screen. Touch nothing until the gold bar is full.':'Let go of every key. Touch nothing until the gold bar is full.')}this.q=0;this.calmed(0);
      if(++this.stuck===600)this.says('down',0);if(this.stuck===1100)this.says('kitten',0);if(this.stuck%900===300&&this.stuck>1100)UI.say(In.touch?'Take both thumbs off the screen. Touch nothing until the gold bar is full.':'Let go of every key. Touch nothing until the gold bar is full.');return}
    const q=++this.q;p.vx=0;if(q<24)return;this.calmed(1);p.rage=clamp((q-150)/480*100,0,100);if(q===30)this.says('lower',0);if(q===170){Snd.buzz(1.1,.05)}if(q===196)this.says('fly',0);if(q===320)this.says('why',0);if(q===430)this.says('funny',0);if(q===530)this.says('sound',0);if(q>430&&q%46===0){Snd.tone(46,34,.7,{type:'sine',v:.35});G.shake=Math.max(G.shake,(q-400)/60)}if(q===620)this.says('no',0);if(q>=630&&!Bark.cur&&!Bark.q.length&&!Snd.vo||q>800)this.part(5)},
  calmed(on){if(!!on===!!Snd.mum)return;Snd.mum=on?1:0;Snd.duck(on?0:1,on?.7:.4);document.body.classList.toggle('hush',!!on)},

  // ---- the release, the cats, and the end
  release(){Ledger.kill('whole');const A=LEVEL.arenas.deep,p=G.hero,f=G.foes.find(q=>q.boss),x=clamp(f?f.x:(A.x0+24)*T,(A.x0+19)*T,(A.x0+26)*T);G.arena=A;this.calmed(0);G.foes=[];G.boss=null;UI.boss(null);G.bolts.length=0;G.shots.length=0;this.cradle=0;this.sat=0;p.rage=100;p.inv=99999;p.held=true;this.fin={k:'free',t:0,x,L:[]};Snd.music('bubastis');
    document.body.classList.add('finale');Object.assign(Ally,{st:'walk',x:(A.x0+7)*T,y:A.y*T,face:1,fire:[],rings:[],notes:[],air:0,hit:0});Object.assign(Duo,{st:'',x:(A.x0+13.5)*T,y:A.y*T,face:1,air:0,hit:0});for(const f of Pass.line){f.x=(A.x0+15.5)*T;f.y=A.y*T;f.go=0;f.t=0}p.x=(A.x0+10)*T;p.y=A.y*T;p.vy=0;p.face=1;UI.talk(V10.free,()=>this.next('song'))},
  next(k){const e=this.fin;e.k=k;e.t=0;document.body.classList.toggle('hush',/song|walk|dark|credits/.test(k));if(k==='song'){Snd.mum=1;Snd.duck(0,.4);after(30,()=>Snd.clip10('home.mp3',1.5));after(190,()=>{Snd.clip10('choir.mp3',.8);Snd.meow('louis',.5)});after(290,()=>Snd.meow('abby',.6));after(420,()=>{Snd.mum=0;Snd.duck(1,1);UI.talk(V10.come,()=>this.next('walk'))})}
    if(k==='walk'){const L=this.named();e.L=L;e.n=0;e.end=L.length*19+430;Snd.music('bubastis')}
    if(k==='count')UI.talk(V10.count,()=>UI.talk(V10.sit,()=>this.next('dark')));
    if(k==='dark'){Snd.mum=1;Snd.duck(0,1.2);after(170,()=>UI.talk(V10.last,()=>this.next('credits')))}
    if(k==='credits'){const s=G.save;s.done=1;Save.write();Snd.mum=0;Snd.duck(1,.6);Snd.music('brothers');e.cats=this.named();const go=ev=>{if(this.fin===e&&e.t>120&&G.mode==='play')e.t=1e6};e.off=()=>{removeEventListener('pointerdown',go);removeEventListener('keydown',go)};addEventListener('pointerdown',go);addEventListener('keydown',go)}},
  ending(){const e=this.fin,p=G.hero,c=G.cut,sh=c&&c.show;e.t++;p.held=true;p.vx=0;p.inv=99999;p.rage=e.k==='free'?p.rage*.985:0;Ally.v=Duo.v=0;
    if(sh==='sky'||sh==='homes'){if(sh==='sky')G.shake=Math.max(G.shake,6);for(let i=0;i<3;i++)part({c:['#ffe9a0','#fff6d8','#ffc45a'][i],r:rnd(1,3),x:e.x+rnd(-50,50),y:p.y-rnd(10,120),vx:rnd(-1.4,1.4),vy:-rnd(3,8),life:rnd(30,60)|0})}
    if(sh==='homes'&&c.age%38===8&&c.age<300)Snd.tap('wood');if(sh==='rise'&&!e.apart){e.apart=G.t;blood(e.x,p.y-60,10,3,4);Snd.play('stone')}
    if(e.k==='song'&&e.t>20&&e.t<360){Ally.beat=Math.floor(e.t/40);if(e.t%40===21)Ally.rings.push({x:Ally.x,y:Ally.y-34,t:0,last:1});if(e.t%14===0)Ally.notes.push({x:Ally.x+rnd(-6,6),y:Ally.y-58,vx:rnd(-.4,1.7),vy:-rnd(.5,1.3),t:0,k:Math.random()<.4,a:rnd(0,6)})}for(const r of Ally.rings)r.t++;Ally.rings=Ally.rings.filter(r=>r.t<44);for(const n of Ally.notes){n.t++;n.x+=n.vx;n.y+=n.vy}Ally.notes=Ally.notes.filter(n=>n.t<64);
    if(e.k==='walk'){if(In.held.jump||In.fire)e.t+=2;const i=Math.floor(e.t/19);if(i!==e.last&&i<e.L.length){e.last=i;if(i%2===0)Snd.meow(e.L[i].m,.55,e.L[i].r||1)}const N=G.save.herd,n0=Math.min(e.L.length,N),k=clamp((e.t-e.L.length*19)/300,0,1);e.n=k>0?Math.round(n0+(N-n0)*k):Math.min(i,n0);if(k>0&&k<1&&e.t%16===0)Snd.meow('stray'+(e.t>>4&3),.4,rnd(.7,1.5));if(e.t>e.end)this.next('count')}
    if(sh==='lie')p.lie=1;if(e.k==='dark')this.bk=Math.min(1,this.bk+.012);else if(e.k==='last'||sh==='black'||sh==='seven')this.bk=1;
    if(e.k==='credits'){this.bk=1;if(e.t>e.stop||e.t>=1e6){e.off();document.body.classList.remove('hush','finale');this.fin={k:'over',t:0,x:e.x,L:[]};Snd.music('bubastis');UI.results()}}},

  // ---- the picture
  draw(g){const c=G.cam,V=G.view,t=G.t,on=(x,m=140)=>Math.abs(x-c.x-V/2)<V/2+m,A=LEVEL.arenas.deep,p=G.hero,Y=40*T+2,sh=G.cut&&G.cut.show;
    if(this.in)return this.guts(g);
    LEVEL.arch.forEach((a,i)=>{const X=a*T+8,n=this.fallen(i);if(!on(X))return;if(n<0||n<34||n>230)spr(g,'rest',0,X+54,Y,{s:1.18,a:.85*(n>230?Math.min(1,(n-230)/60):1)});if(n<0)return;if(n<56)shade(g,X,40*T,clamp(n/56,0,1),58);if(n>=36&&n<56){const k=(n-36)/20;spr(g,'rest',i&1?2:1,X,Y-260*(1-k*k),{rot:(1-k)*(i&1?.9:-.6),s:1.3})}else if(n>=56&&n<170){const k=n<140?1:(170-n)/30;spr(g,'rest',3,X,Y,{s:1.25,a:k,sy:n<62?.7:1})}});
    if(on(LEVEL.gate*T))spr(g,'rest',G.save.open?5:4,LEVEL.gate*T+8+(sh==='wolf'&&G.cut.age>60?Math.sin(t*1.9)*1.4:0),Y,{s:1.1});
    const w=this.wolf;if(w&&on(w.x)){const at=w.x>=LEVEL.gate*T-67;spr(g,'wolf',w.done?16:!at?1+(t>>2)%4:G.cut&&G.cut.age%50<25?10:12,w.x,Y,{flip:true,sy:w.done?1+Math.sin(t*.05)*.012:1})}
    // the Creature, and what is behind him
    if(on(99*T)&&p.y>42*T){const X=98.4*T,F=55*T+2,r=this.ride;spr(g,'rest',9,96.6*T,F,{s:1.3});if(!r||r.t<200){if(!r){for(let i=0;i<4;i++)part({c:'rgba(170,205,200,.7)',r:rnd(1,2),x:X-rnd(4,20),y:F-rnd(20,110),vx:rnd(1,3),vy:rnd(-.5,.5),g:.1,life:20,drop:1})}spr(g,'creature',r?5:sh==='hold'||this.up?13:0,X+(r?0:Math.sin(t*1.7)*1.1),F+(r?Math.min(60,r.t):0),{flip:true,a:r?Math.max(0,1-r.t/120):1})}}
    if(this.ride)for(const o of this.ride.L)if(on(o.x)){if(o.k)spr(g,'rest',9,o.x,FLOW-4,{s:1.16,sy:1.2});else if(!o.hit){const b=Math.sin(t*.1+o.x)*2;spr(g,'rest',8,o.x,FLOW+16+b,{s:1.05,rot:.22+Math.sin(t*.07+o.x)*.1})}}
    for(const q of this.thanks)spr(g,'over',q.i+(q.t>26?(q.t>>3)&1:0),q.x,q.y+1,{flip:q.d>0,rot:q.d*-.12,sy:1.1,a:Math.min(1,(150-q.t)/40),flash:q.t<20?'rgba(255,236,170,.5)':null});
    const C=this.cand;if(C&&on(C.x)){const wk=C.go>0,near=p.x>C.x;glow(g,C.x+18,C.y-34,120,'rgba(255,190,96,.7)',.42+Math.sin(t*.17)*.05);spr(g,'over',C.end?11:wk?7+Math.floor(C.a/9)%3:sh==='candle'&&G.cut.i>1?10:6,C.x,C.y+1,{flip:true,s:1.12,sy:1+Math.sin(t*.06)*.008});if(t%7===0)part({c:'#ffd27a',r:rnd(.5,1.2),x:C.x+17,y:C.y-44,vy:-.5,life:18})}
    // the square
    if(on((A.x0+3)*T,220)){const X=(A.x0+3.4)*T,ta=sh==='pipe'||this.q>0;if(ta)glow(g,X,Y-36,80,'rgba(140,255,90,.8)',.55+Math.sin(t*.2)*.15);else glow(g,X,Y-30,50,'rgba(140,255,90,.7)',.25);spr(g,'rest',6,X+(sh==='pipe'?Math.sin(t*1.7)*.8:0),Y,{s:1.1});if(t%(ta?9:40)===0)gas(X+rnd(-10,10),Y-60,.5);
      if(this.cradle){const X2=(A.x1-2.2)*T;spr(g,'rest',7,X2,Y,{rot:Math.sin(t*.03)*.05});if(t%80===0)part({txt:'z',c:'#d9c8ff',x:X2-4,y:Y-52,vx:.15,vy:-.35,life:70});for(const L of[G.shots,G.bolts])for(const b of L)if(Math.abs(b.x-X2)<26&&b.y>Y-62){b.life=0;if(!this.shh||t-this.shh>160){this.shh=t;float(X2,Y-64,'shh','#d9c8ff')}}}
      if(this.sat){const X3=(A.x1-7.5)*T;spr(g,'filled',sh==='sat'?1:t%360>290?10:1,X3,Y+1,{s:.94,sy:1+Math.sin(t*.05)*.01});glow(g,X3-38,Y-62,40,'rgba(230,220,90,.6)',.3+Math.sin(t*.12)*.12)}}
    if(this.fin)this.brothers(g);if(!this.gulp||sh!=='gulp'||1){House.midnight(g);Duo.draw(g);if(this.fin&&this.fin.k==='song'){Ally.music(g);const k=this.fin.t%40/40;glow(g,Ally.x,Ally.y-50,60,'rgba(200,150,255,.8)',.5*(1-k)+.2);spr(g,'scat',7,Ally.x,Ally.y+1,{flip:true,s:.92,sy:1.04-.05*k})}else Ally.draw(g)}
    if(this.gulp)this.swallowed(g);if(this.q>150&&!this.fin){const k=clamp((this.q-150)/46,0,1),u=(1-k)*(1-k);spr(g,'fx',12+(k<1?(t>>1)%2:t%90<4?1:0),p.x+p.face*2+u*90+Math.sin(t*.3)*14*(1-k),p.y-49-u*60+Math.cos(t*.4)*8*(1-k),{mid:1,s:1.3})}},
  swallowed(g){const c=G.cut,p=G.hero,f=G.foes.find(q=>q.k==='filled');if(!c||!f)return;p.gone=1;if(c.show!=='gulp')return;const k=clamp((c.age-26)/34,0,1);if(k>=1)return;const mx=f.x+f.face*44,my=f.y-126,h0=p.y-10;spr(g,'hero',14,p.x+(mx-p.x)*k*k,h0+(my-h0)*k+20,{rot:-f.face*k*4,s:1-k*.55,flip:f.face>0});if(c.age===60){Snd.play('swallow');G.shake=9}},
  // inside: warm, and full of cats
  guts(g){const t=G.t,p=G.hero,S=['cats1','cats3','cats4','cats5','cats6','cats7','cats8','cats9'],y=this.pool(),br=Math.sin(t*.05)*.02,cat=(x,Y,k)=>{const s=S[k%S.length],i=12+(k*7)%6;if(s==='cats8'&&i===12)return;spr(g,s,i,x,Y+1,{flip:k%2>0,sy:1+Math.sin(t*.05+k)*.04})};
    glow(g,324.5*T,7*T,210,'rgba(255,226,170,.8)',.62+Math.sin(t*.03)*.08);let k=3;for(const[x,Y,w]of LEDGES10)for(let i=0;i<w*T-22;i+=24){k+=5;const X=x*T+13+i+(k%3)*2;if(Math.abs(X-331*T)<26&&Y===33||Math.abs(X-317*T)<16&&Y===33)continue;cat(X,Y*T,k)}
    for(let i=0;i<26;i++){const X=312.8*T+i*15.4;cat(X,38*T-(i%3)*7-(Math.abs(i-13)>8?14:0),i*3+1)}
    // the one who is awake
    const X=331*T,Y=33*T,ask=Show.is('ask');glow(g,X,Y-12,34,'rgba(255,220,150,.8)',.5);spr(g,G.cut&&!ask?'calico':ask&&G.cut.i<3?'mix':'calico',ask&&G.cut.i<3?6:t%900>700?8:7,X,Y+1,{flip:p.x>X,s:1.1,sy:1+Math.sin(t*.06)*.02});
    if(t%50===0)part({txt:'z',c:'#ffdcc0',x:312*T+rnd(20,380),y:rnd(10,36)*T,vx:.15,vy:-.4,life:80})},
  // the two of them, when it is over
  brothers(g){const e=this.fin,c=G.cut,sh=c&&c.show,t=G.t,X=e.x,Y=40*T+2,br=1+Math.sin(t*.05)*.01,k=e.k;
    if(k==='free'&&!e.apart){const q=sh==='dread'||!sh?14:15,j=sh==='dread'?Math.sin(t*2)*1.6:0;if(q===15){glow(g,X,Y-70,190+Math.sin(t*.2)*20,'rgba(255,220,130,.9)',.85);const a=g.createLinearGradient(0,Y-60,0,Y-330);a.addColorStop(0,'rgba(255,236,170,.75)');a.addColorStop(1,'rgba(255,236,170,0)');g.fillStyle=a;g.beginPath();g.moveTo(X-20,Y-60);g.lineTo(X-90,Y-340);g.lineTo(X+90,Y-340);g.lineTo(X+20,Y-60);g.fill()}return spr(g,'whole',q,X+j,Y,{sy:br})}
    const a=t-(e.apart||t-999);if(a<46)return spr(g,'whole',16,X,Y,{sx:1+a*.003});
    if(sh==='rise'&&IMG.log){const n=Math.max(0,a-46),h=96,im=IMG.log,l=h*im.width/im.height,y=Y-40-n*.86;glow(g,X+20,y,150,'rgba(255,214,120,.8)',.6);g.save();g.translate(X+20+Math.sin(n*.03)*5,y);g.rotate(-1.42+Math.sin(n*.02)*.05);g.drawImage(im,-l/2,-h/2,l,h);g.restore()}
    const sit=/^(sit|asleep|lie)$/.test(sh||'')||/^(dark|last|credits|over)$/.test(k)||e.sat;if(sit)e.sat=1;const down=sh==='asleep'||sh==='lie'||e.slept;if(down)e.slept=1;
    if(sit){spr(g,'duo',down?13:12,X-34,Y,{s:1.06,sy:br});spr(g,'filled',down?17:16,X+52,Y,{s:.9,sy:2-br});if(down&&t%60===0)part({txt:'z',c:'#d9c8ff',x:X+rnd(-30,60),y:Y-90,vx:.2,vy:-.35,life:80})}
    else{const empty=k==='count'||k==='walk'&&e.t>e.end-120;spr(g,'duo',sh==='rise'?15:14,X-40,Y,{s:1.06,sy:br});spr(g,'filled',empty?15:k==='walk'?(t>>4)%2?11:6:1,X+66,Y,{s:.94,sy:2-br})}
    if(k==='walk')this.parade(g,X+22,Y+7)},
  // every cat with a name, one at a time, and then all the others
  coat(c){if(c.w9)return c.w9;const h=HERD.find(q=>q&&q.c===c);if(h)return c.w9={s:h.w[0],i:h.w[1],n:h.n||6,k:h.s||1};if(c===SNOWBALL)return c.w9={s:'mix',i:4,n:2,k:1};const f=FRAMES[c.s]&&FRAMES[c.s][c.sit],im=atlasOf(c.s);let R=150,G0=150,B=150;if(f&&im)try{const m=document.createElement('canvas');m.width=m.height=12;const q=m.getContext('2d');q.drawImage(im,f[0]+f[2]*.2,f[1]+f[3]*.3,f[2]*.6,f[3]*.6,0,0,12,12);const d=q.getImageData(0,0,12,12).data;let n=0;R=G0=B=0;for(let i=0;i<d.length;i+=4)if(d[i+3]>200){R+=d[i];G0+=d[i+1];B+=d[i+2];n++}n=n||1;R/=n;G0/=n;B/=n}catch(e){}
    const L=(R+G0+B)/3;return c.w9=L<62?{s:'walks',i:12,n:6,k:1,f:'rgba(16,14,20,.62)'}:R-B>58?{s:'walks',i:0,n:6,k:1,f:`rgba(${R|0},${G0|0},${B|0},.3)`}:{s:'walks',i:6,n:6,k:1,f:`rgba(${R*1.1|0},${G0*1.1|0},${B*1.1|0},.62)`}},
  trot(g,c,x,y,t,s=1){const w=this.coat(c);spr(g,w.s,w.i+Math.floor(t/5+(c.n?c.n.length:0))%w.n,x,y,{s:s*w.k,flash:w.f})},
  parade(g,X0,Y){const e=this.fin,L=e.L;for(let i=Math.max(0,Math.floor(e.t/19)-26);i<=Math.min(L.length-1,Math.floor(e.t/19));i++){const n=e.t-i*19,x=X0-n*1.5;if(x<G.cam.x-30)continue;const up=n<14?Math.sin(n/14*3.14)*16+(14-n)*2:0;this.trot(g,L[i],x,Y-up,e.t);if(n>10){const a=Math.min(1,(n-10)/12)*clamp((x-G.cam.x)/50,0,1);g.save();g.globalAlpha=a;g.textAlign='center';g.font='600 9.5px Grenze,Georgia,serif';g.lineWidth=2.6;g.strokeStyle='#0a0612';const y=Y+11+(i%2)*9;g.strokeText(L[i].n,x,y);g.fillStyle='#ffe9b0';g.fillText(L[i].n,x,y);g.restore()}}
    const m=e.t-L.length*19;if(m>0)for(let i=0;i<90;i++){const n=m-i*3.4;if(n<0)break;const x=X0-n*2.5;if(x<G.cam.x-30)continue;this.trot(g,L[(i*7)%L.length],x,Y-(i%4)*4+4,e.t+i*3,.92)}},
  over(g){const V=G.view,c=G.cut,sh=c&&c.show,X=V/2,t=G.t,cam=G.cam,p=G.hero;
    // the water goes over everybody
    if(this.ride||this.up&&!this.up.wait){const r=this.ride,xe=197*T-cam.x,x0=Math.floor(Math.max(-10,96*T-cam.x)),x1=r?Math.min(V+10,r.x+150-cam.x,xe):Math.min(V+10,xe),y=FLOW-cam.y,front=r&&x1<Math.min(V,xe)-2;if(r||this.up.t<60){const a=r?1:1-this.up.t/60,q=g.createLinearGradient(0,y,0,y+60);q.addColorStop(0,`rgba(70,120,116,${.62*a})`);q.addColorStop(1,`rgba(20,40,46,${.9*a})`);g.fillStyle=q;g.beginPath();g.moveTo(x0,y+50);for(let x=x0;x<=x1;x+=8)g.lineTo(x,y+Math.sin((x+cam.x)*.06-t*.35)*2.4+Math.sin((x+cam.x)*.021+t*.1)*2);if(front)g.quadraticCurveTo(x1+16,y+14,x1+30,y+50);else g.lineTo(x1,y+50);g.fill();if(front)for(let i=0;i<26;i++){const u=i/26,a2=t*.3+i*2.4;g.fillStyle=i%3?'rgba(214,240,232,.75)':'rgba(255,255,255,.9)';g.beginPath();g.arc(x1+4+u*26+Math.sin(a2)*6,y+u*46+Math.cos(a2)*5,2+((i*7)%5)*.8,0,7);g.fill()}g.fillStyle=`rgba(226,250,240,${.7*a})`;for(let x=x0;x<x1-14;x+=13)g.fillRect(x+((t*3)%13),y+Math.sin((x+cam.x)*.06-t*.35)*2.4,6,1.2)}
      if(!r&&this.up.t<110){const x=194.5*T-cam.x,k=this.up.t<60?1:1-(this.up.t-60)/50,yy=40*T-cam.y,top=Math.min(200,this.up.t*11)*k;for(let i=0;i<150;i++){const u=((t*.021+i*.618)%1),s=(i*.37)%1-.5,h=Math.sin(u*3.14)*top*(1-Math.abs(s)*.9),X1=x+s*(26+u*96),Y1=yy-h;g.globalAlpha=(.25+.5*(1-u))*k;g.fillStyle=i%3?'#9fcfc6':'#eafaf4';g.beginPath();g.ellipse(X1,Y1,1.4+(i%4)*.7+u*1.4,2+(1-u)*9,s*u*1.4,0,7);g.fill()}g.globalAlpha=1}}
    if(this.in){const y=this.pool()-cam.y,x0=312*T-cam.x,w=26*T,q=g.createLinearGradient(0,y,0,y+50);q.addColorStop(0,'rgba(240,170,90,.42)');q.addColorStop(1,'rgba(120,40,30,.7)');g.fillStyle=q;g.beginPath();g.moveTo(x0,38*T-cam.y);for(let x=0;x<=w;x+=10)g.lineTo(x0+x,y+Math.sin(x*.07+t*.05)*1.8);g.lineTo(x0+w,38*T-cam.y);g.fill();g.fillStyle=`rgba(255,120,110,${.05+.04*Math.sin(t*.05)})`;g.fillRect(0,0,V,VH)}
    if(this.dk>.02)this.night(g);
    if(this.q>24&&!this.fin){const k=clamp((this.q-24)/70,0,1);g.fillStyle=`rgba(6,3,14,${.46*k})`;g.fillRect(0,0,V,VH);glow(g,p.x-cam.x,p.y-cam.y-26,90,'rgba(255,214,110,.8)',.12+.5*clamp((this.q-150)/480,0,1))}
    if(!this.fin&&!this.bk)return;const e=this.fin;
    if(sh==='sky'){const k=clamp(1-c.age/50,0,1);g.fillStyle=`rgba(255,246,214,${k*.95})`;g.fillRect(0,0,V,VH);for(let i=0;i<46;i++){const u=((c.age*(1.2+i%5*.4)+i*47)%300)/300,x=X+((i*83)%V-X)*u*1.1+Math.sin(i+t*.05)*6;glow(g,x,VH*.75-u*VH*.95,9-u*4,'rgba(255,236,170,1)',.8*(1-u*.5))}}
    if(sh==='homes'){const k=c.held?1:Math.min(1,c.age/16);g.fillStyle=`rgba(6,4,14,${.95*k})`;g.fillRect(0,0,V,VH);for(let i=0;i<6;i++){const x=X+(i%3-1)*118,y=88+(i/3|0)*78,d=c.age-30-i*38,shut=clamp(d/16,0,1),lit=d>16;g.save();g.globalAlpha=k;glow(g,x,y-28,54,'rgba(255,200,110,.7)',lit?.5:.16);g.fillStyle=lit?'#3c2413':'#160d12';g.fillRect(x-27,y-58,54,60);g.strokeStyle='#6d4a2a';g.lineWidth=2.4;g.strokeRect(x-27,y-58,54,60);if(d>10)spr(g,'over',12+i,x,y,{s:1.02,a:k,sy:d<34&&d>18?1.1:1});if(shut<1||d<70){const w=54*(d<18?shut:clamp(1-(d-22)/30,0,1));if(w>1){g.fillStyle='#4a2f1c';g.fillRect(x-27,y-58,w,60);g.fillStyle='#ffe9a8';g.beginPath();g.arc(x-27+w/2,y-38,Math.min(6,w*.2),0,7);g.fill()}}if(d>24&&d<130){g.fillStyle='#ffe9b0';g.font='700 15px "Grenze Gotisch",serif';g.textAlign='center';g.fillText('!',x+20,y-46)}g.restore()}}
    if(e&&e.k==='walk'&&e.n){g.textAlign='center';g.font='700 30px "Grenze Gotisch",serif';g.lineWidth=5;g.strokeStyle='#0a0612';g.strokeText(e.n,X,46);g.fillStyle='#ffe9b0';g.fillText(e.n,X,46)}
    if(this.bk>0){g.fillStyle=`rgba(3,2,7,${this.bk})`;g.fillRect(0,0,V,VH)}
    if(sh==='seven'&&IMG.seven){const a=c.i>2||c.held?1:clamp(c.age/150,0,1),im=IMG.seven;e.z=(e.z||0)+1;const z=1.04+e.z*.00007,s=Math.max(V/im.width,VH/im.height)*z,w=im.width*s,h=im.height*s;g.globalAlpha=a;g.drawImage(im,X-w/2,-(h-VH)*.14,w,h);g.globalAlpha=1;const q=g.createLinearGradient(0,VH*.6,0,VH);q.addColorStop(0,'rgba(3,2,7,0)');q.addColorStop(1,'rgba(3,2,7,.8)');g.fillStyle=q;g.fillRect(0,0,V,VH)}
    if(e&&e.k==='credits')this.credits(g)},
  // the dark, with holes in it
  night(g){const V=G.view,w=Math.ceil(V/2),h=VH/2,cam=G.cam,p=G.hero,C=this.cand;let m=this.cv;if(!m||m.width!==w){m=this.cv=document.createElement('canvas');m.width=w;m.height=h}if(!this.hole){const H=this.hole=document.createElement('canvas');H.width=H.height=128;const q=H.getContext('2d'),r=q.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.55,'rgba(255,255,255,.92)');r.addColorStop(.8,'rgba(255,255,255,.35)');r.addColorStop(1,'rgba(255,255,255,0)');q.fillStyle=r;q.fillRect(0,0,128,128)}
    const q=m.getContext('2d');q.globalCompositeOperation='source-over';q.globalAlpha=1;q.clearRect(0,0,w,h);q.fillStyle=`rgba(3,1,8,${this.dk})`;q.fillRect(0,0,w,h);q.globalCompositeOperation='destination-out';const hole=(x,y,r,a=1)=>{q.globalAlpha=a;q.drawImage(this.hole,(x-cam.x)/2-r/2,(y-cam.y)/2-r/2,r,r)},f=1+Math.sin(G.t*.17)*.03+Math.sin(G.t*.43)*.02;
    if(C)hole(C.x+10,C.y-34,250*f);hole(p.x,p.y-24,62,.75);for(const b of G.shots)hole(b.x,b.y,50,.8);g.drawImage(m,0,0,V,VH);
    for(const o of G.foes)if(o.k==='over'&&!o.dead&&!(C&&Math.abs(o.x-C.x)<110)){const x=o.x-cam.x+o.face*9,y=o.y-cam.y-33;g.fillStyle=(G.t+o.who*40)%130>6?'rgba(255,236,190,.95)':'rgba(0,0,0,0)';g.fillRect(x-3,y,1.8,1.8);g.fillRect(x+1.6,y,1.8,1.8)}},
  credits(g){const e=this.fin,V=G.view,X=V/2,L=CREDITS,y0=VH*.74-e.t*.42;let y=y0;g.textAlign='center';for(const[k,s]of L){const h={t:44,h:26,n:18,s:20,g:34}[k];y+=h;if(y<-20||y>VH-46||k==='g')continue;const a=clamp((VH-46-y)/40,0,1)*clamp((y+10)/40,0,1);g.globalAlpha=a;g.fillStyle=k==='t'?'#f4ecd8':k==='h'?'#e0b04a':'#e8dcc8';g.font=k==='t'?'700 32px "Grenze Gotisch",serif':k==='h'?'600 12px Grenze,Georgia,serif':k==='s'?'600 17px Grenze,Georgia,serif':'400 14px Grenze,Georgia,serif';g.fillText(s,X,y)}g.globalAlpha=1;
    const C=e.cats,step=34;for(let i=0;i<C.length;i++){const x=V+20+i*step-e.t*1.35;if(x<-20||x>V+20)continue;this.trot(g,C[i],x,VH-16,e.t,1);if(i%2===0||C.length<30){}g.font='600 8.5px Grenze,Georgia,serif';g.fillStyle='rgba(255,233,176,.75)';g.fillText(C[i].n,x,VH-5-(i%2)*0)}
    e.stop=Math.max((C.length*step+V+60)/1.35,(y-y0+VH)/.42)}};
const CREDITS=[['t','The Turd Slinger'],['s','A game by Jacob Lash and Jonathan M. Miljuš'],['g'],['h','WITH, IN ORDER OF RELIEF'],['n','The Slinger'],['n','Frankula and Dracenstein'],['n','Countess Cloaca'],['n','The Abdominable Snowman'],['n','Wherewolf'],['n','Big Foot'],['n','SCATMAN'],['n','The Creature from the Brown Lagoon'],['n','Mummie and Deuce Lee'],['n','The Constipator'],['n','Dookmeister Flatulous'],['n','Gerald'],['g'],['h','CATS DRAWN FROM LIFE'],['n','Sansa, Izzy, Maple, Freddy, King Louis, Abby'],['n','Tom, Jerry and Muffin'],['g'],['h','MUSIC'],['n','Jonathan M. Miljuš'],['n','“Parce Mundo”'],['g'],['s','Every cat in the ledger is home.'],['g'],['t','Mister.']];

// ---- FRANKULA, FILLED. He has eaten everything, and he says excuse me
function makeFilled(x,y){const A=G.arena,floor=y,f={k:'filled',name:'FRANKULA, FILLED',boss:1,x,y,w:78,h:172,vx:0,vy:0,face:-1,hp:2900,max:2900,dmg:11,soil:0,soilMax:560,foul:0,flash:0,t:0,st:'stand',ground:true,seq:0,phase:1,n:0,open:0},half=()=>f.hp<f.max*.5;
  const go=s=>{f.st=s;f.t=0;f.n=0},X=v=>clamp(v,A.x0*T+70,(A.x1+1)*T-62),turn=()=>{if(Math.abs(G.hero.x-f.x)>16)f.face=sgn(G.hero.x-f.x)},k=()=>f.phase>1?.84:1,next=()=>{const L=f.phase===1?['stomp','stomp','burp','sweep','stomp','breath']:['breath','stomp','slam','burp','stomp','sweep','breath'];go(L[f.seq++%L.length])};
  f.onFoul=()=>{f.open=1.4;go('sick');Snd.play('belly');mercy(f)};f.onDeath=()=>{f.hp=1;f.ghost=0;Last.swallow(f)};
  f.step=()=>{const p=G.hero,a=f.t,q=k();if(G.cut||f.st==='gulp')return;f.dmg=10;if(f.hp<f.max*.76)f.phase=2;if(half()&&/stand|rest|sick/.test(f.st)&&p.ground&&!G.reck&&!G.sup)return Last.swallow(f);if(f.hp<f.max*.42)f.hp=f.max*.42;
    switch(f.st){
      case'stand':turn();if(a>34*q)next();return;
      case'rest':if(a>38*q)go('stand');return;
      case'stomp':{const w=Math.round(46*q);if(a===1){turn();if(!Snd.vo&&!Bark.cur)Snd.line('frankula_x_3');float(f.x+f.face*20,f.y-f.h-6,'Excuse me.','#e8dcc0')}if(a<w)f.x=X(f.x+f.face*.7);if(a===w){const X1=f.x+f.face*52;Snd.play('boom');G.shake=14;wave(X1-14,floor,-1,3.1);wave(X1+14,floor,1,3.1);rubble(X1,floor-4,10);if(Math.abs(p.x-X1)<48&&p.y>floor-46)hurtHero(18,f.x);if(G.told10&&f.seq>1)Last.once('foot',60)}if(a>w+22)go('rest');return}
      case'burp':{const w=Math.round(34*q);if(a<w){if(a<w-8)turn();return}if((a-w)%26===0&&f.n<(f.phase>1?4:3)){const lo=(f.n+f.seq)%2===0;f.n++;Snd.fart('r',.8,.7);const d=f.face;G.bolts.push({k:'burp',x:f.x+d*46,y:lo?floor-17:floor-66,vx:d*2.7,vy:0,r:15,dmg:9,life:210,step(b){b.x+=b.vx;if(touches(b,11,4)&&(!G.hero.inv||G.hero.dash&&!G.hero.saved)){hurtHero(b.dmg,b.x);return true}return b.x<A.x0*T-10||b.x>(A.x1+1)*T+10},draw(g,b){const w=Math.sin(b.t*.2)*2;glow(g,b.x,b.y,34,'rgba(170,230,80,.8)',.6);for(const[c,r]of[['#3f5a1c',16],['#7fa03a',12.5],['#c6dc7a',7]]){g.fillStyle=c;g.beginPath();g.arc(b.x-r*.34,b.y+w*.4,r*.8,0,7);g.arc(b.x+r*.36,b.y-w*.4,r*.72,0,7);g.arc(b.x,b.y-r*.36,r*.7,0,7);g.fill()}}})}if(a>w+26*(f.phase>1?4:3)+16)go('rest');return}
      case'sweep':{const w=Math.round(36*q);if(a<w){if(a<w-10)turn();return}if(a===w)Snd.play('dash');if(a<w+13){f.x=X(f.x+f.face*2);const d=(p.x-f.x)*f.face;if(d>0&&d<112&&p.y>floor-34)hurtHero(14,f.x)}if(a>w+34)go('rest');return}
      case'slam':{const w=Math.round(42*q);if(a===w){Snd.play('boom');G.shake=16;for(const d of[-1,1]){wave(f.x+d*50,floor,d,3.4)}for(let i=0;i<4;i++)leak(clamp(p.x+(i-1.5)*56,A.x0*T+16,A.x1*T),floor-190,0,.4+i*.2);if(Math.abs(p.x-f.x)<84&&p.y>floor-50)hurtHero(17,f.x)}if(a>w+34)go('rest');return}
      // he is still hungry
      case'breath':{if(a===4){turn();Last.once('still',120)}if(a<38*q)return;f.open=1.5;const e=a-38*q;if(e<130){if(a%40===1)Snd.hiss(200,900,.7,{v:.35});const d=f.x+f.face*40-p.x;if(!p.dash&&!p.dead&&Math.abs(d)<430)p.x+=sgn(d)*1.15;if(a%3===0)part({c:'rgba(230,214,190,.55)',r:rnd(.8,2.2),x:f.x+f.face*rnd(120,260),y:floor-rnd(4,110),vx:-f.face*rnd(4,7),life:28});if((p.x-f.x)*f.face>-10&&Math.abs(p.x-f.x)<62&&p.y>floor-120&&!p.inv){hurtHero(13,f.x);p.vx=f.face*6;p.vy=-4;Snd.play('gulp');f.open=0;go('spit')}}else{f.open=0;go('rest')}return}
      case'spit':if(a>40)go('rest');return;
      case'sick':if(a%16===0)gas(f.x+f.face*20,f.y-70,.9);if(a>120){f.open=0;go('stand')}return;
    }};
  f.draw=g=>{const a=f.t,q=k(),t=G.t,sh=G.cut&&G.cut.show;let i={stand:0,rest:1,stomp:a<46*q?2:3,burp:a<34*q?8:13,sweep:a<36*q?1:14,slam:a<42*q?4:5,breath:a<38*q?6:7,spit:11,sick:a%60<30?10:12,gulp:sh==='gulp'?(G.cut.age<60?7:G.cut.age<110?8:9):sh==='gulped'?1:7}[f.st]??0;if(sh==='paw')i=1;if(f.st==='stand'&&f.flash>2)i=12;
    const tell=f.st==='stomp'&&a<46*q&&a>14||f.st==='sweep'&&a<36*q||f.st==='slam'&&a<42*q,y=floor-38;
    // what he is standing on has been asleep since Level VI
    spr(g,'foot',11,f.x+6,floor+4,{s:.68,flip:f.face>0,flash:'rgba(20,6,14,.2)'});if(f.st==='stomp'&&a<46*q)shade(g,f.x+f.face*52,floor,clamp(a/(46*q),0,1),50);
    if(/breath/.test(f.st)&&i===7)glow(g,f.x+f.face*40,f.y-128,50,'rgba(255,60,50,.7)',.4);spr(g,'filled',i,f.x+(tell?Math.sin(t*1.7)*1.4:0),y,{flip:f.face>0,flash:f.flash>1?'rgba(255,255,255,.5)':tell&&t%8<4?'rgba(255,60,60,.3)':null,soil:f.soil/f.soilMax*.7,sy:1+Math.sin(t*.06)*.01,sx:1-Math.sin(t*.06)*.008});if(sh==='paw')paw(g,f.x+f.face*44,floor-100,t)};
  return f}

// ---- DRACENSTEIN, WITHHELD. Grudges, grief, and dinner
function makeWithheld(x,y){const A=G.arena,floor=y,up=floor-58,f={k:'withheld',name:'DRACENSTEIN, WITHHELD',boss:1,x,y:up,w:28,h:84,vx:0,vy:0,face:-1,hp:2700,max:2700,dmg:10,soil:0,soilMax:520,foul:0,flash:0,t:0,st:'hang',ground:false,seq:0,phase:1,n:0,open:0};
  const go=s=>{f.st=s;f.t=0;f.n=0},X=v=>clamp(v,A.x0*T+34,(A.x1+1)*T-34),turn=()=>{if(Math.abs(G.hero.x-f.x)>8)f.face=sgn(G.hero.x-f.x)},k=()=>[1,1,.84,.72][f.phase],next=()=>{const L=f.phase===1?['grudge','dinner','grief']:f.phase===2?['grief','dinner','grudge','dinner']:['dinner','grief','dinner','grudge','dinner'];go(L[f.seq++%L.length])};
  f.onFoul=()=>{f.h=60;go('drop');Snd.play('roar');mercy(f)};f.onDeath=()=>{f.hp=1;f.harmless=1;f.ghost=1;f.h=84;go('spent');G.bolts.length=0;Bark.clear();UI.boss(null);G.hero.inv=200;after(80,()=>{if(!G.hero.dead)Last.sew()})};
  f.step=()=>{const p=G.hero,a=f.t,q=k();if(G.cut){f.y+=(up+Math.sin(G.t*.05)*4-f.y)*.05;turn();return}f.phase=f.hp<f.max*.33?3:f.hp<f.max*.66?2:1;f.dmg=f.st==='dinner'?14:9;
    if(f.st==='spent'){f.vy=Math.min(f.vy+.3,6);f.y=Math.min(f.y+f.vy,floor);return}
    switch(f.st){
      case'hang':turn();f.h=84;f.y+=(up+Math.sin(G.t*.06)*5-f.y)*.07;f.x=X(f.x+clamp((p.x-f.face*150-f.x)*.02,-1.5,1.5));if(a>46*q)next();return;
      // this is what they never said. It follows
      case'grudge':turn();f.y+=(up-14-f.y)*.06;if(a===8)Last.once('said',60);if(a>=30&&(a-30)%Math.round(17*q)===0&&f.n<2+f.phase){f.n++;worry(f.x+f.face*20,f.y-60);Snd.play('sigh');Snd.play('orb')}if(a>150*q)go('hang');return;
      // this is what they never wept. It falls
      case'grief':{f.y+=(floor-96-f.y)*.06;f.x=X(f.x+((A.x0+A.x1+1)/2*T-f.x)*.03);if(a===8)Last.once('wept',60);if(a>30&&a<190&&a%Math.round((f.phase>1?9:12)*q)===0){const x=f.n++%3===0?p.x+p.vx*20:rnd(A.x0*T+12,(A.x1+1)*T-12);G.bolts.push({k:'grief',x:clamp(x,A.x0*T+12,(A.x1+1)*T-12),y:floor-230,r:7,dmg:9,life:160,vy:0,step(b){if(b.t<34)return false;b.vy=Math.min(b.vy+.5,8);b.y+=b.vy;if(touches(b,7,9)&&(!G.hero.inv||G.hero.dash&&!G.hero.saved)){hurtHero(b.dmg,b.x);return true}if(b.y>floor-4){splash8(b.x,floor-3);return true}return false},draw(g,b){if(b.t<34)shade(g,b.x,floor,b.t/34,15);const s=b.t<34?b.t/34:1,y=b.y;glow(g,b.x,y,22*s,'rgba(130,160,255,.9)',.6);g.fillStyle='#aebcf6';g.beginPath();g.moveTo(b.x,y-15*s);g.quadraticCurveTo(b.x+9*s,y+2,b.x,y+8*s);g.quadraticCurveTo(b.x-9*s,y+2,b.x,y-15*s);g.fill();g.fillStyle='#eef2ff';g.fillRect(b.x-2.4,y-1,1.8,4)}})}if(a>226)go('hang');return}
      // and this is dinner: from one end of the square to the other
      case'dinner':{const w=Math.round(48*q);if(a===1){f.sd=p.x>f.x?1:-1;if(f.sd>0&&f.x>(A.x0+20)*T)f.sd=-1;else if(f.sd<0&&f.x<(A.x0+14)*T)f.sd=1;Last.once('dinner',60)}if(a<w){const tx=f.sd>0?A.x0*T+36:(A.x1+1)*T-36;f.x+=(tx-f.x)*.12;f.y+=(floor-2-f.y)*.14;f.face=f.sd;f.h=a>w*.6?40:84;return}if(a===w){Snd.play('roar');Snd.play('dash')}f.h=40;f.y=floor-2;f.x+=f.sd*8.4;if(a%2===0)footfall(f.x,floor,f.sd,2,1.4);if(f.x<A.x0*T+34||f.x>(A.x1+1)*T-34){f.x=X(f.x);f.h=84;G.shake=9;Snd.play('stomp');if(f.phase===3&&!f.twice){f.twice=1;f.st='dinner';f.t=0}else{f.twice=0;go('full')}}return}
      case'full':f.open=1.35;f.y+=(floor-f.y)*.3;if(a>62*q){f.open=0;go('hang')}return;
      case'drop':f.open=1.3;f.vy=Math.min(f.vy+.3,6);f.y=Math.min(f.y+f.vy,floor);if(a%18===0)gas(f.x,f.y-30,.7);if(a>126&&!f.foul){f.open=0;f.vy=0;f.h=84;go('hang')}return;
    }};
  f.draw=g=>{const a=f.t,q=k(),t=G.t,sh=G.cut&&G.cut.show;let i=f.st==='grudge'?(a<30?13:14):f.st==='grief'?14:f.st==='dinner'?(a<48*q?3:12):f.st==='full'?4:f.st==='drop'||f.st==='spent'?17:10+(t>>4)%2;if(sh==='hang')i=G.cut.i>2?14:10+(t>>4)%2;const tell=f.st==='dinner'&&a<48*q,o={flip:f.face>0,flash:f.flash>1?'rgba(255,255,255,.5)':tell&&t%8<4?'rgba(255,60,60,.35)':null,soil:f.soil/f.soilMax*.8};
    if(f.y<floor-20)shade(g,f.x,floor,.4,34);if(tell){g.fillStyle=`rgba(255,40,40,${.08+.16*a/(48*q)})`;g.fillRect(A.x0*T,floor-38,(A.x1+1-A.x0)*T,38)}if(f.st!=='spent')blaze(g,i,f.x,f.y+2,{flip:o.flip},f.st==='drop'?.55:1);spr(g,'drac2',i,f.x+(tell?Math.sin(t*1.8)*1.5:0),f.y+2,o)};
  return f}
const splash8=(x,y)=>{for(let i=0;i<8;i++)part({c:i%2?'#aebcf6':'#eef2ff',r:rnd(1,2),x,y,vx:rnd(-2.2,2.2),vy:-rnd(1,3),g:.2,life:20,drop:1})};

// ---- WHOLE. One body, two faces, one collar, and nothing gets out
function makeWhole(x,y){const A=G.arena,floor=y,f={k:'whole',name:'WHOLE',boss:1,x,y,w:44,h:122,vx:0,vy:0,face:-1,hp:1e6,max:1e6,dmg:9,soil:0,soilMax:1e9,foul:0,flash:0,t:0,st:'stand',ground:true,seq:0,age:0,n:0,a:0};
  const go=s=>{f.st=s;f.t=0},X=v=>clamp(v,A.x0*T+56,(A.x1+1)*T-60),turn=()=>{if(Math.abs(G.hero.x-f.x)>14)f.face=sgn(G.hero.x-f.x)},next=()=>{const L=['walk','claw','fist','walk','wing','leap','fist','claw'];go(L[f.seq++%L.length])};
  f.step=()=>{const p=G.hero,a=f.t;f.hp=f.max;f.soil=0;f.foul=0;if(G.cut)return;f.age++;f.dmg=8;if(f.flash===3&&G.t-(f.kept||-99)>70){f.kept=G.t;float(f.x,f.y-f.h-10,'kept','#ffd98a')}
    if(G.save.part===4){ // he does not understand it. He comes no closer than he has to
      if(Last.q>24){f.st='wait4';f.t=1;f.y=floor;f.vy=0;turn();return}if(f.st==='wait4'){turn();const d=Math.abs(p.x-f.x);if(d>120){f.x=X(f.x+f.face*.8);f.a+=.8}if(a>110)go(f.n++%2?'fist':'claw');return}}
    const done=()=>go(G.save.part===4?'wait4':'stand');
    switch(f.st){
      case'stand':turn();if(a>30)next();return;
      case'walk':turn();f.x=X(f.x+f.face*1.35);f.a+=1.35;if(a%26===0){Snd.play('stomp');G.shake=Math.max(G.shake,3)}if(a>96||Math.abs(p.x-f.x)<80)next();return;
      case'claw':if(a<26){if(a<18)turn();return}if(a===26)Snd.play('dash');if(a<38){f.x=X(f.x+f.face*4.4);const d=(p.x-f.x)*f.face;if(d>0&&d<76&&p.y>floor-70)hurtHero(11,f.x)}if(a>62)done();return;
      case'fist':if(a<34){turn();return}if(a===34){Snd.play('boom');G.shake=14;const x1=f.x+f.face*44;wave(x1,floor,-1,3.3);wave(x1,floor,1,3.3);rubble(x1,floor-4,10);if(Math.abs(p.x-x1)<42&&p.y>floor-44)hurtHero(13,f.x)}if(a>70)done();return;
      case'wing':if(a<34){if(a<22)turn();return}if(a===34){Snd.play('throw');Snd.play('dash')}if(a<46){const d=(p.x-f.x)*f.face;if(d>-10&&d<104&&p.y>floor-36)hurtHero(12,f.x)}if(a>70)done();return;
      case'leap':if(a<24){turn();return}if(a===24){f.vy=-8;f.vx=clamp((p.x-f.x)/50,-4.6,4.6);Snd.play('jump')}f.vy+=.32;f.x=X(f.x+f.vx);f.y+=f.vy;f.harmless=f.vy<0?1:0;if(f.y>=floor&&f.vy>0){f.y=floor;f.vy=0;f.harmless=0;Snd.play('boom');G.shake=15;wave(f.x-40,floor,-1,3.5);wave(f.x+40,floor,1,3.5);go('land')}return;
      case'land':if(a>44)done();return;
    }};
  f.draw=g=>{const a=f.t,t=G.t,sh=G.cut&&G.cut.show,q=Last.q;let i={stand:t%260<120?0:1,walk:3+Math.floor(f.a/16)%3,claw:a<26?0:6,fist:a<34?7:8,wing:a<34?2:9,leap:a<24?11:10,land:11,wait4:q>620?14:q>430?13:q>24?12:Math.abs(G.hero.x-f.x)>121?3+Math.floor(f.a/16)%3:0}[f.st]??0;if(sh==='sew')i=17;else if(sh==='sewn')i=G.cut.i>2?2:1;else if(sh==='pipe')i=12;
    const tell=/claw|fist|wing|leap/.test(f.st)&&a<(f.st==='leap'?24:f.st==='claw'?26:34),j=f.st==='wait4'&&q>430?Math.sin(t*2)*(q-430)/150:tell?Math.sin(t*1.7)*1.3:0;if(q>430)glow(g,f.x,f.y-70,60+(q-430)*.4,'rgba(255,214,110,.9)',clamp((q-430)/260,0,.85));
    glow(g,f.x,f.y-64,110,'rgba(255,24,14,.7)',q>24?.16:.36+Math.sin(t*.1)*.06);if(f.y<floor-20)shade(g,f.x,floor,.5,60);
    spr(g,'whole',i,f.x+j,f.y+2,{flip:f.face>0,flash:f.flash>1?'rgba(255,230,150,.45)':tell&&t%8<4?'rgba(255,60,60,.28)':null,sy:1+Math.sin(t*.06)*.008});if(sh==='sew'&&G.cut.age%30===0)Snd.tap('wood')};
  return f}
