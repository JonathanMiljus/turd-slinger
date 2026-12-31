// CHAPTER VIII: His Day. The cats are home for one night.
// Dug by digDepth() from the plan below. It is two places: the temple at Bubastis, where nothing attacks, and the family tombs under it, where everything does.
// What is its own here: a temple full of sleeping cats, people who only want to talk, Mummie, and the same temple the morning after (save.dawn), walked through backwards with nobody in it.
// SCATMAN (Ally) goes down with him. The kitten's trick (Pass.kitten) comes back for the last cat.
const TEMPLE={id:8,name:'His Day',seed:3,depth:10,temple:1,square:38,look:{back:'temple',low:'tombs',pal:['rgba(120,62,34,.30)','#eab476','#5a3020','#f4cf98'],pal2:['rgba(44,40,92,.38)','#a9a6d8','#2c2748','#c9c4ee'],props:[4]},
  pool:['shabti','shabti','embalm'],boss:'mummie',strays:6,carved:['Knock.','Knock.'],
  plan1:['gate8','court8','nave8','kitchen8','throne8'],plan2:['steps8','crypt8','drapes8','jars8']};
const V8={
  open:[['','The boat stops. For once, there is nowhere else to go.'],['','Bubastis. The temple of Bastet. Somebody has left the lamps on.'],[M5,'I have been walking here for three hundred years.',0,'by'],[M5,'You said the temple would still be here.',0,'by'],[S,'Told you.',0,'by']],
  gate:[['','Deuce Lee guards the temple. Nobody has ever got past him. Nobody has ever tried twice.',0,'guard'],['deuce','Name.',0,'stance'],[S,'You know my name.',0,'stance'],['deuce','Yes.',0,'bow'],['deuce','How many?',0,'guard'],[S,'A thousand.',0,'guard'],['deuce','I will count.',0,'guard']],
  hole:[['deuce','Something passed in the night. We do not speak of it.',0,'guard'],[S,'How big?',0,'guard'],['deuce','We do not speak of it.',0,'guard']],
  priest:[['','The priest has no eyebrows. His cat died in the spring. They shave them off here, when a cat dies.',0,'priest'],[S,'What was her name?',0,'heart'],['','The priest says it. The Slinger writes it down.',0,'heart']],
  throne:[['','Dookmeister Flatulous. Grand Hierophant of the Black Scarab. Keeper of the Seven Sacred Evacuations. Last Living Master of the Mysteries of Bubastis.',0,'sits'],['','There is a black cat in his lap. He has not been able to get up since noon.','purr','sits'],['dook','My son. You brought them all.',0,'teach'],[S,'They followed me.',0,'sits'],['dook','That is what bringing is.',0,'teach'],[S,'What do I do now?',0,'sits'],
    ['dook','Sit down. Eat something. You have been carrying for a long time.',0,'teach'],['dook','Have you looked at today’s page?',0,'sits'],[S,'I don’t look at mine.',0,'sits'],['dook','You should look at today’s page.',0,'teach'],['','Under the temple, something sits up in bed.','lid','pale'],['','The most powerful sorcerer alive goes pale.',0,'pale'],
    ['dook','That is my mother.',0,'pale'],[S,'She’s dead.',0,'pale'],['dook','That has never stopped her.',0,'pale'],['dook','I would go down myself. I have a cat on me.',0,'sits'],[M5,'I will go down with you.',0,'by'],[S,'Watch the cats.',0,'sworn'],['deuce','They will be here when you come back.',0,'sworn']],
  mid:[['dook','Is she very cross?'],[M5,'Yes.',0,'by'],['dook','Tell her I am eating.']],
  meet:[['','Mummie, Eternal Matriarch of the Two-Ply Tomb. She has been dead for three thousand years, and she has not forgiven anybody for it.'],['mummie','You are not my son.'],[S,'No.'],['mummie','No. He would have sent somebody.'],['mummie','Tell Petubastis to sit up straight.'],[S,'He has a name?'],[M5,'That is the Dookmeister.',0,'by'],['mummie','After everything I’ve done for you.',0,'martyr'],[S,'I’ve had enough of your shit.']],
  end:[['','She sits down on the edge of her tomb. She looks tired.',0,'sit'],['mummie','Three thousand years. Nobody came.',0,'sit'],['mummie','Is he eating?',0,'sit'],[S,'Too much.',0,'sit'],['mummie','Good.',0,'sit'],['mummie','A nice young man woke me. Very quiet. He held the door, and he would not let go of it.',0,'sit'],[S,'What did he look like?',0,'sit'],['mummie','He wanted you kept down here.',0,'sit'],['','The Slinger looks at the ceiling.',0,'sit'],[S,'How long?',0,'sit'],['mummie','All night.',0,'sit'],['','He tucks her in. Then he runs.',0,'tuck']],
  // the morning after
  dawn:[['','The doors are open. The lamps are out.']],
  count:[['deuce','They ate them.'],[S,'How many?'],['deuce','All of them.'],['deuce','I counted.'],['deuce','He went last. He bit one of them.'],[S,'They took Mr. Meow Meow.',0,'rage'],[S,'Again.','stone','rage'],[S,'That was a mistake.','boom','rage'],['','The black cat steps out from behind his leg. It is the only one left.',0,'peek']],
  master:[['','His master lies under the broken statue of Bastet.'],['dook','Is she well?'],[S,'She asked if you were eating.'],['dook','What did you tell her?'],[S,'Too much.'],['dook','I have trained kings, warriors and men who would become gods. All of them, in the end, were relieved of their duties.'],['','He closes his eyes.',0,'closed']],
  razor:[['','The Slinger picks up the priest’s razor.',0,'razor'],['','Very far away, a small silver bell rings.','bell','razor'],['','He puts the razor down.',0,'down'],['','He opens the ledger to today’s page. The name on it is his own.','page','page'],[S,'That was mine.',0,'page'],['','He closes the book.','page','shut'],[S,'Now theirs.',0,'shut']],
  // what SCATMAN says down there. Keys are the moments, see Temple.says()
  play:{family:[[M5,'They are all one family.']],chores:[[M5,'The small ones do the chores.']],nose:[[M5,'That one goes in through the nose.']],aunt:[[M5,'That is an aunt. Do not let her reach your face.']],walls:[[M5,'She is talking to the walls.']],here:[[M5,'I have been told to stand here.']],more:[[M5,'She is not finished.']],near:[[M5,'Behind you.'],[M5,'You fight like a man who has eaten.']]},
  // her voice, through the walls, in this order
  walls:[[['mummie','Who is that? Wipe your feet.']],[['mummie','Is that what you are wearing?']],[['mummie','Somebody has been in the good tomb.']]],
  boss:{guilt:[['mummie','I’m not angry. I’m disappointed.'],['mummie','No, you go. I’ll sit here in the dark.']],fine:[['mummie','Fine.']],bind:[['mummie','You are not going out like that.']],face:[['mummie','Come here. You have something on your face.']],corner:[['mummie','You. Corner.'],[M5,'Yes, ma’am.']],world:[['mummie','I brought you into this world.']],out:[['mummie','And I can take you out of it.']]},
};
const paper=(x,y,n=6,v=1)=>{for(let i=0;i<n;i++)part({c:['#f1ece2','#d9d0c2','#fffaf0'][i%3],r:rnd(1.4,3.4),x:x+rnd(-10,10)*v,y:y+rnd(-8,8)*v,vx:rnd(-1.8,1.8)*v,vy:-rnd(.2,2.2)*v,g:.035,life:rnd(30,60)|0,sq:1,vr:rnd(-.2,.2)})};
const shards8=(x,y,n)=>{for(let i=0;i<n;i++)part({c:['#2f8f8d','#57bcb4','#d2a04a'][i%3],r:rnd(1.2,3),x:x+rnd(-7,7),y:y-rnd(0,24),vx:rnd(-2.4,2.4),vy:-rnd(1,3.6),g:.2,life:rnd(20,40)|0,sq:1});Snd.tap('china')};
const FORMS=[[-1,190,0],[8,56,0],[2,46,0],[3,22,0],[2,18,0],[4,34,0],[2,16,0],[5,30,0],[2,24,1],[6,30,1],[2,26,1],[4,34,1],[2,18,0],[5,30,0],[2,40,0],[8,60,0],[-1,106,0]]; // Deuce Lee's morning: picture, how long, which way
const Temple={
  mute:0,hold:0,
  fresh(){const c=[7,6,5,4,3,2,1].map(n=>Save.load(n)).find(Boolean),p=Save.load(7)||Save.load(6)||Save.load(5)||Save.load(4),s=Object.assign(Save.fresh(),{ch:8,spatter:1,gas:1,weight:1,strays:0,ruined:0,heard:0,home:0,mid:0,dawn:0});for(const q of SPELLS)s.xp[q.id]=Math.max(EVOLVE[1],c&&c.xp[q.id]||0);
    s.vials=(1<<Math.max(4,c?Math.min(5,bits(c.vials)):4))-1;s.herd=p?p.herd+bits(p.cats):1019;return s},
  song(){const s=G.save;return s.dawn?'mourn':tune('stage')},
  start(s,fresh){G.time=s.time||0;G.seen=new Set(s.seen||[]);if(fresh)Save.wipe();G.mode='play';UI.show(null);Snd.duck(1);this.load();reset();Descent.beaten=0;G.fade=40;Snd.music(this.song());Save.write();
    if(s.dawn)return this.wake();if(s.heard)UI.card('Chapter VIII',LEVEL.name);else opening(V8.open,()=>{s.heard=1;Save.write();UI.card('Chapter VIII',LEVEL.name)})},
  load(){const s=G.save,d=digDepth(TEMPLE.seed,TEMPLE.depth,{...TEMPLE,look:{...TEMPLE.look,...(s.dawn?{back:'dawn',pal:['rgba(70,66,92,.40)','#a9a3b4','#332f40','#c4bfcc']}:{})}});useLevel(d.def,d.tiles);const x=LEVEL.split*T,a=LEVEL.arenas.deep;LEVEL.coffins=[a.x0+5,a.x0+19,a.x0+33];LEVEL.set.push([13,a.x0+14,a.y,0],[8,a.x0+30,a.y,0]);LEVEL.zone=X=>X<x?'deep':'lab';
    G.hinted={};G.mile=Math.floor(s.ruined/25);Object.assign(G.zoneMix,{road:0,sewer:0,lab:s.cp>1?1:0,deep:1});Descent.paint();G.curtain=0;G.told8=new Set();this.naps()},
  // a thousand cats are too many to draw. These are the ones in the front row
  naps(){const R=rng(808),L=this.crowd=[],K=['cats1','cats3','cats4','cats5','cats6','cats7'],keep=[...LEVEL.cats,...LEVEL.keep];
    for(let x=5;x<LEVEL.split-10;x++)for(let y=8;y<31;y++){const t=BASE_MAP[y*LW+x],u=BASE_MAP[(y-1)*LW+x];if(!(hard(t)||t===2)||u!==0||BASE_MAP[(y-2)*LW+x]!==0)continue;if(R()>(t===2?.66:.5)||keep.some(k=>Math.abs(k.x-x)<(k.r||1.6)&&Math.abs(k.y-y)<2))continue;
      const n=Math.floor(R()*6),q=R();L.push({s:K[Math.floor(R()*6)],i:n,p:q<.5?12:q<.78?0:6,x:x*T+8+(R()-.5)*9,y:y*T,f:R()<.5,k:.9+R()*.12,o:R()*600})}},
  home:()=>!!(G.save.home||G.save.dawn),
  reset(){Pass.reset();Object.assign(this,{mute:0,hold:0,told:-9e3,said:0,counted:0,ended:0,fly:0,rolls:[],safe:0});G.guilt=0;document.body.classList.remove('guilt');Snd.still(0);Ally.reset();const s=G.save;if(!s.mid&&!s.dawn)setGates(LEVEL.seal,1);if(s.dawn){setGates(LEVEL.seal,1);G.foes=[]}},
  check(){const s=G.save,p=G.hero,at=(q,r)=>p.ground&&Math.abs(p.x-q.x*T-8)<r&&Math.abs(p.y-q.y*T)<20,once=k=>!G.told8.has(k)&&(G.told8.add(k),true),stop=x=>{p.vx=0;p.face=sgn(x*T+8-p.x)||1};if(s.done)return true;
    if(s.dawn)return this.morning(at,once,stop);
    if(!s.home&&at(LEVEL.deuce,54)){stop(LEVEL.deuce.x);UI.talk(V8.gate,()=>{s.home=1;Save.write();after(150,()=>UI.tell('Nothing here wants to kill him. He does not know what to do with his hands.'))});return true}
    if(s.home&&!s.mid){if(at(LEVEL.hole,34)&&once('hole')){stop(LEVEL.hole.x);UI.talk(V8.hole);return true}if(at(LEVEL.priest,40)&&once('priest')){stop(LEVEL.priest.x);UI.talk(V8.priest);return true}
      for(const[k,w]of[['louis','King Louis has found a bed for twelve. He is in it.'],['freddy','Freddy has found the kitchen. The kitchen has been warned.'],['abby','Abby has told the entire temple that she is home.'],['meow','Mr. Meow Meow has chosen the throne. It is occupied. He is waiting.']]){const q=LEVEL.home[k];if(q&&Math.abs(p.x-q.x*T)<(k==='meow'?150:70)&&Math.abs(p.y-q.y*T)<90&&!Snd.vo&&once(k)){if(k==='abby')Snd.meow('abby',.9);if(k==='meow')Snd.meow('m_sigh',.8);UI.tell(w);break}}
      if(at(LEVEL.throne,62)&&G.t-(this.last||0)>0){stop(LEVEL.throne.x);UI.talk(V8.throne,()=>{s.mid=1;Save.write();setGates(LEVEL.seal,0);dirty();G.shake=12;Snd.play('stone');Snd.music(tune('stage'));UI.say('The way down is open. It is past the outhouse.')});return true}}
    if(s.mid&&G.near===2&&p.ground&&once('mid')){UI.talk(V8.mid);return true}},
  boss(A){Story.enter(A);const f=makeMummie((A.x1-9)*T,A.y*T);f.harmless=1;G.foes=G.foes.filter(q=>!(q.x>A.x0*T-40&&q.x<A.x1*T+40));G.foes.push(f);UI.talk(V8.meet,()=>{f.harmless=0;G.boss=f;UI.boss(f);Snd.music(tune('boss'))})},
  calm(){this.mute=0;this.hold=0;this.rolls=[];G.guilt=0;document.body.classList.remove('guilt');Snd.still(0)},
  down(){const s=G.save;s.ruined++;G.bolts.length=0;this.calm();UI.boss(null);Snd.music('temple');Bark.clear();G.hero.inv=9999;Ally.st='walk';for(const f of G.foes)if(!f.boss&&!f.dead)killFoe(f);
    after(130,()=>{UI.talk(V8.end,()=>{G.hero.kneel=0;this.dusk=1;after(70,()=>{s.dawn=1;s.cp=1;s.huts=3;G.lastCp=1;Save.write();this.load();reset();this.dusk=0;G.fade=110;this.wake()})})})},
  // ---- the morning after
  wake(){const p=G.hero;p.face=-1;this.dusk=0;Snd.music('mourn');after(70,()=>UI.talk(V8.dawn))},
  morning(at,once,stop){const s=G.save,p=G.hero;if(this.ended)return true;
    if(!this.counted&&at(LEVEL.deuce2,58)){stop(LEVEL.deuce2.x);UI.talk(V8.count,()=>{this.counted=1;if(s.cats&1)return;after(30,()=>UI.say('It will not come to a man in a hurry. Let go of everything.'))});return true}
    if(this.counted&&s.cats&1&&at(LEVEL.master,56)){this.ended=1;stop(LEVEL.master.x);p.kneel=9999;UI.talk(V8.master,()=>{p.kneel=9999;this.fly=1;Snd.still(1);after(330,()=>{Snd.still(0);this.fly=0;UI.talk(V8.razor,()=>{s.done=1;Save.write();p.kneel=9999;this.dusk=1;after(110,()=>{UI.results()})})})});return true}
    if(this.counted&&!(s.cats&1)&&at(LEVEL.master,40)&&once('back'))UI.say('Somebody is still behind Deuce Lee’s leg.');return true},
  says(k,gap=700,from=V8.play){if(G.cut||Bark.cur||Bark.q.length||G.t-this.told<gap)return false;const L=from[k],l=L.length>1?Bark.bag('tem'+k,L):L[0];if(!Ally.may(k,l))return false;this.told=G.t;Bark.say([[l[0],l[1],SAYS[l[0]+'|'+l[1]]]]);return true},

  // ---- every tick
  step(){const p=G.hero,s=G.save;if(this.dusk&&this.dusk<60)this.dusk++;if(p.dead){if(this.mute||G.guilt)this.calm();Ally.land();return}if(Show.is('rage')){const a=G.cut.age;G.shake=Math.max(G.shake,G.cut.lines[G.cut.i][2]==='boom'?a<50?14:4:2.4);if(a%7===0)rubble(p.x+rnd(-190,190),p.y-rnd(110,170),2);if(a===1&&G.cut.lines[G.cut.i][2]==='boom')for(const d of[-120,-60,60,120])rubble(p.x+d,p.y-4,9)}Pass.herd();if(!this.home()){Pass.mother();Pass.loud();Pass.mutter()}if(s.dawn?this.counted:0)Pass.kitten();Ally.step();
    if(G.guilt>0&&!G.cut){G.guilt--;if(G.t%7===0)part({c:'#ff9ec8',r:rnd(1,2.2),x:p.x+rnd(-12,12),y:p.y-rnd(44,60),vy:-.4,life:26});if(!G.guilt){document.body.classList.remove('guilt');float(p.x,p.y-58,'Never mind','#ffd0e4')}}
    if(this.mute>0&&!G.cut&&!--this.mute)Snd.still(0);this.bind();this.fall();
    if(!s.dawn&&!G.arena&&p.x>LEVEL.split*T){const W=LEVEL.marks;if(this.said<W.length&&p.x>W[this.said]*T&&!G.cut&&!Bark.cur&&!Bark.q.length){const l=V8.walls[this.said++][0];this.told=G.t;Snd.tone(58,44,1.2,{type:'sine',v:.2});Bark.say([[l[0],l[1],SAYS[l[0]+'|'+l[1]]]]);if(this.said===2)after(300,()=>this.says('walls',0))}
      if(!G.told8.has('family')&&this.said&&this.says('family',420))G.told8.add('family');for(const[k,w]of[['shabti','chores'],['embalm','nose'],['aunt','aunt']])if(!G.told8.has(w)&&G.foes.some(f=>f.k===k&&!f.dead&&f.st!=='wait'&&Math.abs(f.x-p.x)<200)&&this.says(w,260))G.told8.add(w)}
    if(s.dawn)Snd.air('wind.mp3',.5);else if(p.x<LEVEL.split*T)Snd.air('purr.mp3',.1+.3*clamp(1-Math.abs(p.x-LEVEL.throne.x*T)/520,0,1))},
  // Eternal Grounding: he is wrapped to the neck. Anything he presses tears a little of it
  bind(){const p=G.hero;p.held=this.hold>0;if(!this.hold)return;this.hold--;p.vx=0;if(this.hold%40===0){p.hp=Math.max(1,p.hp-Math.round(2*Diff().dmg));Snd.play('hurt')}
    for(const k of['jump','fire','dash','cast'])if(In.edge[k]>0){In.edge[k]=0;this.hold=Math.max(0,this.hold-14);paper(p.x,p.y-24,5);Snd.hiss(1800,3400,.09,{v:.16})}
    if(!this.hold){p.held=false;p.inv=Math.max(p.inv,60);paper(p.x,p.y-24,20,1.4)}},
  // rolls. A shadow first, then the roll
  roll(x,warn=46){this.rolls.push({x,y:LEVEL.arenas.deep.y*T,t:0,warn,r:rnd(0,6)})},
  fall(){const p=G.hero;for(const r of this.rolls){r.t++;if(r.t===r.warn){Snd.play('stomp');paper(r.x,r.y-10,8);G.shake=Math.max(G.shake,3);if(Math.abs(p.x-r.x)<17&&p.y>r.y-36&&!this.inside())hurtHero(9,r.x)}}this.rolls=this.rolls.filter(r=>r.t<r.warn+22)},
  // an open coffin is the only quiet place in the room
  inside(){const a=G.arena,p=G.hero;return !!(a&&LEVEL.coffins&&p.ground&&Math.abs(p.y-a.y*T)<4&&LEVEL.coffins.some(x=>Math.abs(p.x-x*T-8)<13))},

  // ---- the picture
  draw(g){if(Show.is('rage'))fury(g,1);const V=G.view,c=G.cam,s=G.save,d=s.dawn,t=G.t,on=(x,m=140)=>Math.abs(x-c.x-V/2)<V/2+m;
    for(const[f0,x,y,fl]of LEVEL.set){const f=d?{1:2,3:4,0:16,11:16}[f0]??f0:f0,X=x*T+8,Y=y*T+2;if(!on(X))continue;spr(g,'tem',f,X,Y,{flip:!!fl&&f!==4});if(f===1){glow(g,X,Y-58,78,'rgba(255,170,70,.75)',.4+Math.sin(t*.15+x)*.06);if(t%9===0)part({c:'#ffb35a',r:.9,x:X+rnd(-6,6),y:Y-62,vx:rnd(-.2,.2),vy:-rnd(.5,1.2),life:36})}if(f===2&&t%22===0)part({c:'rgba(170,165,185,.35)',r:rnd(1.4,3),x:X+22,y:Y-10,vy:-.5,vx:rnd(-.1,.2),life:60,puff:1});if(f===17)glow(g,X+22,Y-34,24,'rgba(255,190,120,.7)',.4+Math.sin(t*.2+x)*.08)}
    const h=LEVEL.hole;if(on(h.x*T,90)){const X=h.x*T+8,Y=h.y*T-37;g.save();g.beginPath();g.moveTo(X-62,Y+38);g.lineTo(X-54,Y-74);g.lineTo(X+54,Y-74);g.lineTo(X+62,Y+38);g.closePath();g.moveTo(X+39,Y);g.arc(X,Y,39,0,6.2832);g.clip('evenodd');for(let i=-1;i<1;i++)g.drawImage(IMG.stone,X+i*64,Y-74,64,64);for(let i=-1;i<1;i++)g.drawImage(IMG.stone,X+i*64,Y-10,64,64);g.fillStyle=d?'rgba(40,36,54,.62)':'rgba(74,34,20,.58)';g.fillRect(X-70,Y-80,140,130);g.fillStyle=d?'#a9a3b4':'#eab476';g.fillRect(X-54,Y-74,108,2);g.restore();g.save();g.beginPath();g.arc(X,Y,39,0,7);g.clip();g.fillStyle='rgba(10,5,8,.55)';g.beginPath();g.arc(X,Y,39,0,7);g.arc(X+6,Y+1,37,0,7,true);g.fill('evenodd');g.restore();g.strokeStyle='rgba(20,8,6,.9)';g.lineWidth=1.6;g.beginPath();g.arc(X,Y,39,0,7);g.stroke();g.fillStyle='rgba(90,58,24,.55)';g.beginPath();g.ellipse(X,Y+37,30,3,0,0,7);g.fill()}
    // the people
    const T8=LEVEL.throne;if(on(T8.x*T)){const cut=Show.is('teach')?1:Show.is('pale')?2:0;spr(g,'folk',d?5:cut,T8.x*T+8,T8.y*T+2,{sy:d?1:1+Math.sin(t*.04)*.006})}
    const q=LEVEL.priest;if(!d&&on(q.x*T))spr(g,'folk',Show.is('heart')?13:12,q.x*T+8,q.y*T+1,{sy:1+Math.sin(t*.05)*.01});
    if(!d){const u=LEVEL.deuce;if(on(u.x*T)){const[i,o]=this.guard(t);spr(g,'deuce',i,u.x*T+8,u.y*T+1,{sy:1+Math.sin(t*.045)*.006,flip:Math.abs(G.hero.x-u.x*T-8)<150?G.hero.x>u.x*T+8:o})}if(Show.is('sworn')){const X=G.hero.x+(G.hero.x>LEVEL.throne.x*T+8?1:-1)*66,a=G.cut.age;spr(g,'deuce',G.cut.lines[G.cut.i][0]==='deuce'?8:(a>>5)&1,X,G.hero.y+1,{flip:X<G.hero.x,sy:1+Math.sin(t*.045)*.006})}}
    if(!d)this.guests(g,on);else this.after(g,on);
    if(G.arena&&LEVEL.coffins)for(const x of LEVEL.coffins){const X=x*T+8,Y=G.arena.y*T+2,f=G.boss,hot=f&&/whirl|world/.test(f.st);spr(g,'tem',7,X,Y,{s:1.04});if(hot)glow(g,X,Y-40,44,'rgba(255,224,138,.9)',.35+Math.sin(t*.25)*.15)}
    for(const r of this.rolls){const k=clamp(r.t/r.warn,0,1);if(r.t<r.warn)shade(g,r.x,r.y,k,16);const y=r.t<r.warn?r.y-300*(1-k*k)-9:r.y-9;g.save();g.translate(r.x,y);g.rotate(r.r+r.t*.2);g.globalAlpha=r.t>r.warn?1-(r.t-r.warn)/22:1;g.fillStyle='#efe9dd';g.beginPath();g.arc(0,0,10,0,7);g.fill();g.strokeStyle='#b9ad9a';g.lineWidth=1.2;for(const w of[7.6,5.2]){g.beginPath();g.arc(0,0,w,0,7);g.stroke()}g.fillStyle='#3a2a22';g.beginPath();g.arc(0,0,3,0,7);g.fill();g.restore();if(r.t<r.warn){g.strokeStyle='rgba(240,234,220,.7)';g.lineWidth=5;g.beginPath();g.moveTo(r.x+8,y);g.quadraticCurveTo(r.x+14+Math.sin(r.t*.3)*6,y-24,r.x+6,y-54);g.stroke()}}
    Pass.draw(g);Ally.draw(g);
    if(this.hold){const p=G.hero;for(let i=0;i<6;i++){g.strokeStyle=i&1?'#d9d0c2':'#f4efe4';g.lineWidth=5.4;g.beginPath();g.moveTo(p.x-11,p.y-5-i*6);g.quadraticCurveTo(p.x,p.y-1-i*6+Math.sin(t*.5+i),p.x+11,p.y-7-i*6);g.stroke()}}},
  // Deuce Lee. With nobody near he goes through his forms. When somebody comes he folds his arms and waits
  guard(t){const c=G.cut,me=c&&c.lines[c.i]&&c.lines[c.i][0]==='deuce',br=(t>>5)&1;if(Show.is('stance'))return[(t%90)>70?3:2,0];if(Show.is('bow'))return[8,0];if(Show.is('guard')&&me)return[11,0];if(Show.is('guard')||Math.abs(G.hero.x-LEVEL.deuce.x*T-8)<150)return[br,0];
    let k=t%780;for(const[i,n,f]of FORMS){if(k<n)return[i<0?br:i,f];k-=n}return[br,0]},
  // everybody who found a place to lie down
  guests(g,on){const t=G.t,H=this.home();for(const n of this.crowd)if(on(n.x,30)&&(H||n.x>LEVEL.deuce.x*T+90)){const a=t+n.o,p=n.p===0&&a%900>760?6:n.p;spr(g,n.s,n.i+p,n.x,n.y+1,{flip:n.f,s:n.k,sy:1+Math.sin(a*.05)*.022})}
    if(!H)return;for(const k in LEVEL.home){const q=LEVEL.home[k],X=q.x*T+8,Y=q.y*T+1-(q.up||0);if(!on(X,40))continue;if(k==='meow'){spr(g,'calico',t%900<520?7:9,X,Y,{flip:true});continue}const C={louis:LOUIS,freddy:FREDDY,abby:ABBY,sansa:SANSA,izzy:IZZY,maple:MAPLE,tom:TOM,jerry:JERRY,muffin:MUFFIN}[k];Cat.draw(g,C,q.p==='sleep'?'sleep':(t+q.x*40)%520>380?'own':'sit',X,Y,{flip:!!q.f,sy:1+Math.sin((t+q.x*9)*.06)*.02})}},
  // and nobody
  after(g,on){const t=G.t,m=LEVEL.master,u=LEVEL.deuce2,p=G.hero;for(const[x,y,f]of LEVEL.dead)if(on(x*T))spr(g,'folk',17,x*T+8,y*T+3,{flip:!!f});
    if(on(m.x*T)){spr(g,'folk',Show.is('closed')||this.fly||G.cut&&G.cut.lines===V8.razor?4:3,m.x*T+8,m.y*T+3,{sy:this.fly?1:1+Math.sin(t*.03)*.008})}
    if(on(u.x*T)){const c=G.save.cats&1,k=G.items.find(q=>q.i===0&&q.k==='cat'),a=k?clamp((k.calm||0)/HOLD,0,1):0;if(!c&&(this.counted||Show.is('peek')))spr(g,'cats8',a>.5||k&&k.come?0:6,k&&k.come?k.x:u.x*T+22+a*8,u.y*T+1,{flip:true,s:1.02});const near=Math.abs(p.x-u.x*T-8)<150,l=G.cut&&G.cut.lines===V8.count&&G.cut.lines[G.cut.i];spr(g,'deuce',l?l[0]!=='deuce'?14:G.cut.i>1?15:14:this.counted?t%640>560?15:14:near?13:12,u.x*T+8,u.y*T+1,{flip:p.x>u.x*T+8,sy:1+Math.sin(t*.05)*.01})}
    if(this.fly){const a=t*.05,X=p.x+26+Math.cos(a)*18,Y=p.y-34+Math.sin(a*2.3)*9;this.fly++;const land=this.fly>150;spr(g,'fx',12+(land?0:(t>>1)%2),land?m.x*T-12:X,land?m.y*T-30:Y,{mid:1,s:1.2})}},
  over(g){if(Show.is('rage')){const n=G.cut.i-5,k=clamp(.16+n*.13,0,.5),V=G.view;g.fillStyle=`rgba(46,2,4,${k})`;g.fillRect(0,0,V,VH);const q=g.createRadialGradient(G.hero.x-G.cam.x,G.hero.y-G.cam.y-20,30,G.hero.x-G.cam.x,G.hero.y-G.cam.y-20,250);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(1,`rgba(10,0,4,${k+.25})`);g.fillStyle=q;g.fillRect(0,0,V,VH)}Pass.curtain(g);const V=G.view,c=G.cut;if(this.mute>0){g.fillStyle='rgba(24,20,40,.34)';g.fillRect(0,0,V,VH)}
    const f=G.boss;if(f&&f.st==='world'){g.fillStyle=`rgba(12,4,16,${Math.min(.5,f.t*.012)})`;g.fillRect(0,0,V,VH)}
    if(c&&c.show&&/razor|down|page|shut/.test(c.show)){const t=c.age,k=c.held?1:Math.min(1,t/14),X=V/2,Y=160,s=c.show;g.fillStyle=`rgba(5,4,10,${.84*k})`;g.fillRect(0,0,V,VH);glow(g,X,Y-44,150,s==='page'||s==='shut'?'rgba(255,214,150,.45)':'rgba(190,196,230,.4)',.6*k);
      if(s==='razor'||s==='down')spr(g,'folk',16,X,s==='down'?Y+26:Y-22+Math.sin(t*.05)*1.5,{s:3.6,a:s==='down'?Math.max(.25,1-t/80):k,rot:s==='down'?.1:-.12});
      else{spr(g,'scene',11,X,Y+14,{s:1.9,a:s==='shut'?Math.max(0,1-t/26):k});if(s==='page'){g.save();g.globalAlpha=k*clamp((t-26)/40,0,1);g.textAlign='center';g.fillStyle='#d9bda0';g.fillRect(X-66,Y-52,66,19);g.font='700 13px "Grenze Gotisch",serif';g.fillStyle='#3a0d0a';g.fillText('The Slinger',X-33,Y-38);g.restore()}else{const a=Math.min(1,t/26),w=78,h=104,x=X-w/2,y=Y-h+12;g.globalAlpha=a;g.fillStyle='#e3cdb0';g.fillRect(x+4,y+4,w+3,h);g.fillStyle='#8d745a';for(let i=0;i<4;i++)g.fillRect(x+w+1+i*1.6,y+6,.7,h-4);const q=g.createLinearGradient(x,y,x+w,y+h);q.addColorStop(0,'#5a2a1c');q.addColorStop(.5,'#3c1a13');q.addColorStop(1,'#220d0a');g.fillStyle=q;g.fillRect(x,y,w,h);g.fillStyle='rgba(10,4,4,.45)';g.fillRect(x,y,9,h);g.strokeStyle='#a87a3a';g.lineWidth=1.4;g.strokeRect(x+14,y+6,w-20,h-12);g.fillStyle='#c4964c';for(const[u,v,d,e]of[[x+9,y,1,1],[x+w,y,-1,1],[x+9,y+h,1,-1],[x+w,y+h,-1,-1]]){g.beginPath();g.moveTo(u,v);g.lineTo(u+d*13,v);g.lineTo(u,v+e*13);g.fill()}g.globalAlpha=1;spr(g,'lag',11,X+4,y+h/2+17,{s:1.05,a})}}}
    if(this.dusk){g.fillStyle=`rgba(4,2,10,${Math.min(1,this.dusk/50)})`;g.fillRect(0,0,V,VH)}},
};

// ---- Mummie, Eternal Matriarch of the Two-Ply Tomb. Every mother, three thousand years old.
function makeMummie(x,y){const A=G.arena,floor=y,L=Temple,f={k:'mummie',name:'MUMMIE, ETERNAL MATRIARCH',boss:1,x,y,w:38,h:92,vx:0,vy:0,face:-1,hp:3500,max:3500,dmg:11,soil:0,soilMax:800,foul:0,flash:0,t:0,st:'stand',ground:true,seq:0,phase:1,n:0,open:0,last:0};
  const go=s=>{f.st=s;f.t=0},X=v=>clamp(v,A.x0*T+40,(A.x1+1)*T-40),q=()=>[1,1,.88,.8][f.phase],turn=()=>{if(Math.abs(G.hero.x-f.x)>10)f.face=sgn(G.hero.x-f.x)},line=k=>L.says(k,300,V8.boss);
  const stand=()=>{f.y=floor;f.harmless=0;f.open=0;L.hold=0;L.mute=0;Snd.still(0)};
  const next=()=>{const M=f.phase===1?['lash','guilt','face','glide','bind','lash']:['whirl','lash','fine','face','guilt','bind','whirl','lash'];go(M[f.seq++%M.length]);f.n=0};
  f.onFoul=()=>{stand();go('sick');Snd.play('roar');mercy(f)};
  f.onDeath=()=>{stand();f.ghost=1;f.foul=0;f.soil=0;f.hp=0;go('sit');L.down()};
  f.step=()=>{if(f.st==='sit')return;const p=G.hero,k=q(),a=f.t,d=(p.x-f.x)*f.face;f.dmg=f.st==='whirl'?15:11;
    if(f.phase===1&&f.hp<f.max*.66&&/stand|rest|glide/.test(f.st)){f.phase=2;f.seq=0;stand();f.harmless=1;go('corner');return}
    if(!f.last&&f.hp<f.max*.16&&/stand|rest|glide|sick/.test(f.st)){f.last=1;f.foul=0;f.soil=0;f.phase=3;stand();go('world');return}
    switch(f.st){
      case'stand':turn();if(!G.cut&&a>40*k)next();return;
      case'rest':if(a>36*k)go('stand');return;
      case'glide':if(a%26===1)turn();f.x=X(f.x+f.face*1.35);if(a>86||Math.abs(p.x-f.x)<56)go('stand');return;
      // two-ply, along the floor. Jump it
      case'lash':{const w=Math.round(32*k);if(a<w){turn();if(Math.abs(p.x-f.x)>120)f.x=X(f.x+f.face*1.8);return}if(a===w){Snd.play('throw');Snd.hiss(2600,700,.3,{v:.3})}if(a<w+11&&d>0&&d<148&&p.y>floor-26)hurtHero(13,f.x);if(a>w+24){if(f.phase>1&&!f.n){f.n=1;go('lash')}else go('rest')}return}
      // Guilt Trip. It goes out from her in a ring, slowly, and what it touches does everything backwards
      case'guilt':{const w=Math.round(44*k);if(a===2)line('guilt');if(a===w){Snd.tone(420,180,1,{type:'sine',v:.22});Snd.tone(520,240,1,{type:'sine',v:.12})}if(a>w){const r=(a-w)*2.5,g=Math.abs(Math.hypot(p.x-f.x,(p.y-22-(f.y-60))*.9)-r);f.ring=r;if(g<9&&!G.guilt&&!p.inv&&!p.dash&&!L.inside()){G.guilt=330;document.body.classList.add('guilt');Snd.play('hurt');float(p.x,p.y-58,'GUILTY','#ff9ec8');UI.say('Guilt. Left is right, and right is left, until it wears off.')}if(r>420){f.ring=0;go('rest')}}return}
      // she means well
      case'face':{const w=Math.round(38*k);if(a<w){if(a<w-8)turn();if(a===3)line('face');return}if(a===w)Snd.play('dash');if(a<w+26){f.x=X(f.x+f.face*4.3);if(Math.abs(p.x-f.x)<34&&Math.abs(p.y-f.y)<50&&(!p.inv||p.dash&&!p.saved)){hurtHero(14,f.x);p.rage=Math.max(0,p.rage-20);float(p.x,p.y-58,'WIPED','#ffd0e4');go('rest')}}else if(a>w+44)go('rest');return}
      // Eternal Grounding. The paper comes up through the floor where he is standing
      case'bind':{const w=Math.round(40*k);if(a===3)line('bind');if(a<12)turn();for(let i=0;i<(f.phase>1?3:2);i++){const s=12+i*46;if(a===s)f.bx=X(p.x);if(a>s&&a<s+w&&a%4===0)paper(f.bx+rnd(-12,12),floor-3,1,.5);if(a===s+w){Snd.clip('wrap.mp3',.8);paper(f.bx,floor-20,14,1.2);f.up=G.t;f.ux=f.bx;if(Math.abs(p.x-f.bx)<21&&p.y>floor-34&&!p.dash&&!p.dead&&!L.hold&&!G.cut){L.hold=112;p.vx=0;if(!G.bindHint){G.bindHint=1;UI.say(In.touch?'She has grounded him. Tap anything, fast.':'She has grounded him. Press anything, fast.')}}}}if(a>12+(f.phase>1?2:1)*46+w+30)go('rest');return}
      // The Silent Treatment. No spells, no music, nothing. Only what he can do with his feet
      case'fine':if(a===2){line('fine');turn()}if(a===54){L.mute=430;f.n=0;Snd.still(1);G.shots.length=0;if(!G.fineHint){G.fineHint=1;UI.say('No magic. Dash through her until she turns round.')}}if(a>54){if((a-54)%Math.round(34*k)===10)L.roll(clamp(p.x+p.vx*22+rnd(-24,24),A.x0*T+16,A.x1*T),44);f.x=X(f.x+Math.sin(a*.03)*.8);if(p.dash&&!f.hush&&Math.abs(p.x-f.x)<34&&p.y>f.y-90){f.hush=26;f.n++;harm(f,46,20,0,true);paper(f.x,f.y-50,12,1.3);G.shake=Math.max(G.shake,6)}if(f.hush)f.hush--;if(f.n>=3||!L.mute){const won=f.n>=3;L.mute=0;Snd.still(0);f.hush=0;if(won){f.open=1.5;go('huff')}else go('stand')}}return;
      case'huff':if(a>84){f.open=0;go('stand')}return;
      // The Final Wipe. It takes in everything that is not inside something
      case'whirl':{const w=Math.round(54*k);if(a===2&&!G.wipeHint){G.wipeHint=1;UI.say('Get into a coffin.')}if(a<w){turn();if(a%5===0)paper(f.x+rnd(-40,40),f.y-rnd(0,90),2);return}if(a===w){Snd.play('roar');f.face=sgn(p.x-f.x)||1}if((a-w)%150===0)Snd.clip('whirl.mp3',.55);f.x+=f.face*3.1;if(a%3===0)paper(f.x+rnd(-30,30),f.y-rnd(6,100),1,1.3);if(!L.inside()&&!p.dash&&!p.dead&&!G.cut)p.x+=sgn(f.x-p.x)*.55;
          if(f.x<=A.x0*T+44||f.x>=(A.x1+1)*T-44){f.x=X(f.x);f.face*=-1;if(++f.n>=(f.phase>2?4:2)){f.n=0;f.open=1.5;go('dizzy');Snd.play('stone')}}return}
      case'dizzy':if(a%18===0)paper(f.x,f.y-60,2);if(a>104){f.open=0;go('stand')}return;
      // she has noticed that he brought somebody
      case'corner':if(a===8){Bark.clear();L.told=G.t;Bark.say(V8.boss.corner.map(l=>[l[0],l[1],SAYS[l[0]+'|'+l[1]]]))}if(a===120){Ally.st='corner';Ally.t=0}if(a>170){f.harmless=0;after(420,()=>{if(G.boss===f&&Ally.st==='corner')L.says('here',200)});next()}return;
      // I Brought You Into This World, and she finishes the sentence
      case'world':{f.harmless=1;const cx=(A.x0+A.x1+1)/2*T;f.x+=clamp(cx-f.x,-3,3);f.y+=((floor-36+Math.sin(a*.07)*9)-f.y)*.08;if(a===6){Bark.clear();L.told=-9e3;line('world')}if(a===170){L.told=-9e3;L.says('more',0)}if(a>40&&a<262&&a%Math.round(17*k)===0)L.roll(a%34<17?clamp(p.x+p.vx*20,A.x0*T+16,A.x1*T):rnd(A.x0*T+20,A.x1*T),48);
          if(a===270){UI.say('Get into a coffin.');L.told=-9e3;line('out')}if(a>270&&a<396&&a%3===0)paper(cx+rnd(-260,260),floor-rnd(0,150),2,1.4);if(a===396){G.shake=20;Snd.play('boom');Snd.play('roar');freeze(10);if(!L.inside())hurtHero(34,f.x);for(let i=0;i<60;i++)paper(rnd(A.x0*T,A.x1*T),floor-rnd(0,130),1,1.6)}if(a>396)f.y+=(floor-f.y)*.12;if(a>440){f.y=floor;f.harmless=0;f.open=1.9;go('spent')}return}
      case'spent':if(a>230){f.open=0;f.phase=2;go('stand')}return;
      case'sick':if(a%18===0)gas(f.x+f.face*12,f.y-60,.7);if(a>104&&!f.foul||a>180)go('stand');return;
    }};
  f.draw=g=>{const a=f.t,k=q(),t=G.t;let i={stand:a%200>150?1:0,rest:0,glide:2+(a>>4)%2,lash:a<32*k?9:8,guilt:a<44*k?5:4,face:a<38*k?9:3,bind:7,fine:6,huff:11,whirl:a<54*k?7:12+(a>>2)%2,dizzy:15,corner:4,world:14,spent:15,sick:11,sit:16}[f.st];
    if(f.st==='sit')i=G.cut&&G.cut.show==='tuck'?17:G.cut||a>90?16:15;if(Show.is('martyr'))i=5;if(f.st==='lash'&&a<32*k)i=0;if(f.st==='fine'&&f.hush)i=10;
    const tell=/lash|face|whirl/.test(f.st)&&a<34*k,o={flip:f.face>0,flash:f.flash>1?'rgba(255,255,255,.5)':tell&&t%8<4?'rgba(255,60,60,.3)':null,soil:f.st==='sit'?0:f.soil/f.soilMax,sy:1+Math.sin(t*(f.st==='world'?.16:.05))*(f.st==='world'?.022:.008),rot:f.st==='world'?Math.sin(t*.045)*.035:0},x=f.x+(tell?Math.sin(t*1.7)*1.2:0),y=f.y+2+(f.st==='glide'?Math.sin(t*.12)*1.4:0);
    if(f.ring){g.save();g.strokeStyle='rgba(255,150,200,.8)';g.lineWidth=5;g.globalAlpha=.75;g.beginPath();g.ellipse(f.x,f.y-60,f.ring,f.ring/.9,0,0,7);g.stroke();g.lineWidth=13;g.globalAlpha=.22;g.stroke();g.restore()}
    if(f.st==='whirl'&&a>=54*k){for(let j=0;j<7;j++){const w=26+j*7,yy=f.y-4-j*17;g.strokeStyle=j&1?'rgba(217,208,194,.85)':'rgba(246,241,230,.9)';g.lineWidth=7;g.beginPath();g.ellipse(f.x+Math.sin(t*.22+j)*5,yy,w,6,0,t*.32+j,t*.32+j+4.2);g.stroke()}}
    if(f.st==='world'){const cl=clamp((a-270)/126,0,1);glow(g,f.x,f.y-60,110,'rgba(255,120,60,.8)',.4+cl*.4)}
    if(f.st==='lash'&&a>=32*k&&a<32*k+16){const u=(a-32*k)/11,P=[];for(let j=0;j<=10;j++){const w=j/10;P.push([f.x+f.face*(30+w*122*Math.min(1,u*1.5)),floor-46+w*36+Math.sin(w*7-a*.8)*7])}for(const[w,c]of[[10,'#b9ad9a'],[7,'#f4efe4']]){g.strokeStyle=c;g.lineWidth=w;g.lineJoin='round';g.beginPath();P.forEach((v,j)=>j?g.lineTo(...v):g.moveTo(...v));g.stroke()}}
    if(f.st==='bind'&&f.up&&t-f.up<26){const n=t-f.up,h=Math.min(1,n/5)*(n>16?1-(n-16)/10:1);for(let j=-2;j<3;j++){g.strokeStyle=j&1?'#d9d0c2':'#f4efe4';g.lineWidth=6;g.beginPath();g.moveTo(f.ux+j*8,floor+2);g.quadraticCurveTo(f.ux+j*13+Math.sin(n+j)*4,floor-26*h,f.ux+j*5,floor-58*h);g.stroke()}}
    spr(g,'mummie',i,x,y,o);if(f.st==='dizzy'||f.st==='spent')glow(g,f.x,f.y-34,40,'rgba(255,210,90,.9)',.4+Math.sin(t*.2)*.2);
    if(f.st==='bind'){for(let j=0;j<(f.phase>1?3:2);j++){const s=12+j*46;if(a>s&&a<s+40*k)shade(g,f.bx,floor,(a-s)/(40*k),24)}}};
  return f}
