// CHAPTER IX: The House of Retention. Nothing leaves it.
// Dug by digDepth() from the plan below. One idea, used three times: give it more than it can hold. It opens the doors, it finishes the servants, and it beats him.
// What is its own here: sealed doors (LEVEL.holds) and closets (LEVEL.closets), jars, tears instead of outhouses, Midnight walking behind him, the Constipator, and the brothers at the end.
const HOUSE={id:9,name:'The House of Retention',seed:5,depth:11,house:1,square:36,gold:1.33,look:{back:'hall',low:'cellar',pal:['rgba(84,30,40,.30)','#c9a06a','#3a1c22','#e2c08a'],pal2:['rgba(20,58,66,.34)','#9fc4c0','#1d3338','#bfe0da'],props:[4]},
  pool:['footman','stopper','guest'],boss:'constip',strays:5,carved:['Nothing shall be withheld forever.','Nothing shall be withheld forever.'],
  plan1:['wait9','hold9','gallery9'],plan2:['steps9','shelves9','hold9','stores9','bed9']};
const K9='constip',LABELS=['an apology','a grudge about a fence','a sneeze, from a funeral','“I love you, Father.”','the real recipe','what he saw in the barn','a compliment','a second opinion','the last word','a yawn, from church','who broke the vase','a resignation','a laugh, from the same funeral','“No, thank you.”'];
const V9={
  open:[['','He has followed a small bell for three days. It has led him here.','bell','front'],['','The House of Retention. No windows. No drains. No outhouses.',0,'front'],[M5,'I count no windows.',0,'front'],[M5,'A house with no outhouse. I have fought better men than this.',0,'front'],[S,'There’s always a drain.',0,'front'],['','The door opens inward. It has never opened the other way.','stone','front'],['voice','Come in. Everybody may come in.',0,'front']],
  wolf:[['','Wherewolf has found a way in. He will not use it himself.','chain','wolf'],[S,'That was his dog.',0,'wolf'],['','The cat disapproves of him. There is only the one left to do it.',0,'wolf'],['','There is no outhouse in this house. There is a tear where one would be. Somebody is talking in it.','gas','wolf'],['dook','My son. Can you hear me? I believe I am in a pipe.'],[S,'You’re dead.'],['dook','It has not been a problem.'],['dook','How many are with you?'],[S,'One.'],['dook','Then he did not get them all.']],
  mid:[['dook','He was the best student I ever had. I told him so every day. That was my mistake.'],['dook','My mother is here. She has noticed my posture.']],
  last:[['dook','He asked me what becomes of a man who never lets go. I said that I did not know. He went to find out.'],['dook','Nothing shall be withheld forever. It was always his least favorite line.'],['dook','You are wearing my medallion, my son. It is heavier than it looks.'],['dook','Patience, my son. Never force what must come naturally.']],
  meet:[['','The Constipator. Once, the Master of the Throne Below. The first student ever to refuse release.'],[K9,'You are the one who came after me.',0,'speak'],[K9,'I do not get up.'],[S,'Hold this.']],
  hesit:[[K9,'Nothing leaves this house. So nothing in it dies. Think of the cats.',0,'speak'],['','The Slinger lowers his hand.',0,'lower'],['','Midnight sits down in front of the door, and looks at it.',0,'atdoor'],[S,'They’d want to go out.',0,'atdoor'],[K9,'That is enough.',0,'enough','full'],['','He gets up.','stone','up'],[M5,'He is getting up.',0,'up'],[K9,'I must ask you to leave.',0,'up','full']],
  knees:[['','He is on his knees. One page falls out of his sleeve, folded very neatly.','page','kneel'],['','There is no line on it. There is only a name.','page','sheet'],[K9,'One morning I opened the book, and the name was mine.',0,'paper','done'],[S,'You tore it out.',0,'paper'],[K9,'So I took out the page. And I got up.',0,'paper','done'],[K9,'I cannot put it down.',0,'kneel','done'],[S,'It’s one day.',0,'kneel'],[K9,'Will it be a long day?',0,'kneel','done'],[S,'Everybody gets one.',0,'kneel'],['','The Slinger opens the ledger, and writes him back in by hand.','page','write'],
    ['','Something knocks, once. Then the wall is not there.','boom','hole'],[K9,'Not yet.',0,'enter','done'],['dracenstein','You taught me to hold things, Master.',0,'bend','white'],['','He swallows him whole, and three hundred years of everybody’s worst day with him.',0,'gulp'],['frankula','Was he good, brother?',0,'after','full'],['dracenstein','Bitter.',0,'wipe','white'],['frankula','Hello, magician. We cannot stay.',0,'hello','full'],['dracenstein','I am nearly whole, magician. It is very quiet in here.',0,'whole','white'],
    ['frankula','Dracenstein, my stomach is purring.','belly','purring','full'],['dracenstein','Then hold it, Frankula.',0,'purring','white'],['frankula','I am holding it, brother.',0,'holding','full'],['','They leave through the wall. Nothing has ever left this house before.',0,'leave'],['','Every door in the house swings open. The guests get up, one at a time, and go home.','stone','home'],['','Far down the road, a small silver bell.','bell','away'],['dook','They are going back to where it started.',0,'away'],[S,'I know that road.',0,'away']],
  // what SCATMAN says in there. Keys are the moments, see House.says()
  play:{guests:[[M5,'The guests are harmless. Do not hurry them.']],foot:[[M5,'They keep whatever you give them. Keep giving.']],stop:[[M5,'That one will put a stopper in you.']],full:[[M5,'He is full. Stand back.']],thanks:[[M5,'Nobody has ever thanked me for coming in.']],near:[[M5,'Behind you.'],[M5,'You fight like a man who has eaten.']]},
  walls:[[['voice','Nobody has to leave.']],[['voice','Sit down.'],[S,'I’ll stand.'],[M5,'Do not sit down.']],[['voice','There is always room.']]],
  boss:{keep:[[K9,'Thank you. I will keep that.'],[K9,'You are very generous.']],more:[[S,'Have another.'],[S,'You look full.']],give:[[K9,'You may have it back.'],[M5,'He is about to give it back.']],still:[[K9,'Be still.']],rest:[[K9,'Patience.'],[M5,'Do not let him rest. He makes it smaller.']],room:[[K9,'There is always room.']],look:[[M5,'I held a city for three hundred years. I know that look.']]},
};
const clink=(x,y,n=12)=>{for(let i=0;i<n;i++)part({c:['#bfe8d8','#7fc4ae','#4a7d72'][i%3],r:rnd(1,2.6),x:x+rnd(-7,7),y:y-rnd(0,22),vx:rnd(-2.4,2.4),vy:-rnd(1,3.6),g:.2,life:rnd(20,40)|0,sq:1});Snd.tap('china')};
const splinters=(x,y,n=26)=>{for(let i=0;i<n;i++)part({c:['#4a2c1a','#6d4426','#2a1810','#c39a4a'][i%4],r:rnd(1.4,4),x:x+rnd(-20,20),y:y-rnd(0,90),vx:rnd(-3.4,3.4),vy:-rnd(.5,4.4),g:.2,life:rnd(26,56)|0,sq:1,vr:rnd(-.3,.3)})};
// something somebody kept to himself. It wants to be told to somebody, slowly
const worry=(x,y)=>G.bolts.push({k:'worry',x,y,vx:rnd(-.6,.6),vy:-1.2,r:7,dmg:6,life:230,step(b){const p=G.hero,dx=p.x-b.x,dy=p.y-24-b.y,d=Math.hypot(dx,dy)||1;b.vx=clamp(b.vx+dx/d*.045,-1.5,1.5);b.vy=clamp(b.vy+dy/d*.045,-1.5,1.5);b.x+=b.vx;b.y+=b.vy;for(const s of G.shots)if(!s.dead&&Math.hypot(s.x-b.x,s.y-b.y)<16){splat(b.x,b.y,4);Snd.play('splat');return true}if(touches(b,9,9)&&(!p.inv||p.dash&&!p.saved)){hurtHero(b.dmg,b.x);return true}return false},draw(g,b){const a=Math.min(1,b.life/30),w=Math.sin(b.t*.2)*2;glow(g,b.x,b.y,22,'rgba(150,240,170,.9)',.6*a);g.globalAlpha=a;g.fillStyle='#cfeec8';g.beginPath();g.arc(b.x,b.y,6.4,0,7);g.fill();g.beginPath();g.moveTo(b.x-6,b.y+1);g.quadraticCurveTo(b.x-b.vx*8,b.y+16+w,b.x+6,b.y+1);g.fill();g.fillStyle='#1d3a2c';g.fillRect(b.x-3,b.y-2,1.8,2.6);g.fillRect(b.x+1.4,b.y-2,1.8,2.6);g.fillRect(b.x-1.6,b.y+2.4,3.2,1.2);g.globalAlpha=1}});
// what a full man leaks
const leak=(x,y,vx,vy)=>G.bolts.push({k:'leak',x,y,vx,vy,r:7,dmg:7,life:150,step(b){b.vy+=.15;b.x+=b.vx;b.y+=b.vy;if(touches(b,8,8)&&(!G.hero.inv||G.hero.dash&&!G.hero.saved)){hurtHero(b.dmg,b.x);return true}if(solidAt(b.x,b.y+3)){splat(b.x,b.y,5);Snd.play('splat');return true}return false},draw(g,b){glow(g,b.x,b.y,20,'rgba(255,190,80,.9)',.55);g.fillStyle='#5a3312';g.beginPath();g.arc(b.x,b.y,6.6,0,7);g.fill();g.fillStyle='#f0b860';g.beginPath();g.arc(b.x-1.6,b.y-1.8,2.6,0,7);g.fill()}});
const House={
  fresh(){const c=[8,7,6,5,4,3,2,1].map(n=>Save.load(n)).find(Boolean),p=Save.load(8)||Save.load(7)||Save.load(6)||Save.load(5)||Save.load(4),s=Object.assign(Save.fresh(),{ch:9,spatter:1,gas:1,weight:1,strays:0,ruined:0,heard:0,wolf:0,mid:0,last:0,doors:0});for(const q of SPELLS)s.xp[q.id]=Math.max(EVOLVE[1],c&&c.xp[q.id]||0);
    s.vials=(1<<Math.max(4,c?Math.min(5,bits(c.vials)):4))-1;s.herd=p?p.herd+bits(p.cats):1025;return s},
  start(s,fresh){G.time=s.time||0;G.seen=new Set(s.seen||[]);if(fresh)Save.wipe();G.mode='play';UI.show(null);Snd.duck(1);this.load();reset();Descent.beaten=0;G.fade=40;Snd.music(tune('stage'));Save.write();
    if(s.heard)UI.card('Chapter IX',LEVEL.name);else{this.front=1;opening(V9.open,()=>{this.front=0;G.fade=40;s.heard=1;Save.write();UI.card('Chapter IX',LEVEL.name)})}},
  load(){const s=G.save,d=digDepth(HOUSE.seed,HOUSE.depth,HOUSE);useLevel(d.def,d.tiles);const x=LEVEL.split*T;LEVEL.zone=X=>X<x?'deep':'lab';G.hinted={};G.mile=Math.floor(s.ruined/25);Object.assign(G.zoneMix,{road:0,sewer:0,lab:s.cp>1?1:0,deep:1});Descent.paint();G.curtain=0;G.told9=new Set()},
  reset(){Pass.reset();Ally.reset();const s=G.save;Object.assign(this,{still:0,things:[],drops:[],told:-9e3,said:0,front:0,dusk:0,hole:0,end:0,gone:[]});G.hero.cork=0;G.hero.big=0;document.body.classList.remove('corked');
    this.holds=LEVEL.holds.map((h,i)=>({...h,i,in:0,open:s.doors>>i&1,sh:0}));for(const h of this.holds)if(!h.open)setGates({gates:[[h.x,h.y-6,6]]},1);
    this.closets=LEVEL.closets.map(c=>({...c,in:0,need:6,open:!!(s.cats>>c.i&1),sh:0}));for(const u of G.items)if(u.k==='cat'&&this.closets.some(c=>c.i===u.i))u.ice=1;
    this.jars=LEVEL.jars.map(([x,y],i)=>({x:x*T+8,y:y*T,i,t:0}))},
  check(){const s=G.save,p=G.hero;if(s.done)return true;const tell=(k,q,r,w)=>{if(q&&!G.told9.has(k)&&Math.abs(p.x-q.x*T-8)<r&&Math.abs(p.y-q.y*T)<110&&!Snd.vo&&!Bark.cur){G.told9.add(k);UI.tell(w)}};
    if(!s.wolf&&s.heard&&p.ground){p.vx=0;p.face=1;UI.talk(V9.wolf,()=>{s.wolf=1;Save.write()});return true}
    if(G.near===1&&!s.mid&&p.ground){p.vx=0;UI.talk(V9.mid,()=>{s.mid=1;Save.write()});return true}
    if(G.near===2&&!s.last&&p.ground){p.vx=0;UI.talk(V9.last,()=>{s.last=1;Save.write();UI.say('His master’s medallion. The gold bar fills a third faster.')});return true}
    tell('wait',LEVEL.wait,60,'The guests have been waiting for three hundred years. Nobody has told them what for.');tell('shelf',LEVEL.shelf,80,'Every jar on these shelves is something somebody kept to himself.');tell('bed',LEVEL.cart,110,'A very large bed, made up neatly. It is still warm.')},
  says(k,gap=700,from=V9.play,all){if(G.cut||Bark.cur||Bark.q.length||G.t-this.told<gap)return false;this.told=G.t;const L=from[k],pick=all?L:[L.length>1?Bark.bag('hou'+k,L):L[0]];Bark.say(pick.map(l=>[l[0],l[1],SAYS[l[0]+'|'+l[1]]]));return true},

  // ---- everything in here takes what it is given, until it cannot. Returns how much landed in the box
  fed(x0,x1,y0,y1){let n=0;for(const b of G.shots)if(!b.dead&&b.x>x0&&b.x<x1&&b.y>y0&&b.y<y1){n+=b.k==='weight'?6:1;b.dead=1;splat(b.x,b.y,4)}if(n)G.shots=G.shots.filter(b=>!b.dead);const u=G.sup,cy=(y0+y1)/2;
    if(u&&u.k==='sling'&&u.len&&G.t%4===0){const cx=(x0+x1)/2,q=clamp((cx-u.x)*u.dx+(cy-u.y)*u.dy,0,u.len);if(Math.hypot(u.x+u.dx*q-cx,(u.y+u.dy*q-cy)*.5)<34)n+=2}if(G.t%6===0&&(G.tides.some(w=>w.x>x0-14&&w.x<x1+14&&Math.abs(w.y-y1)<60)||G.rain&&Math.abs((x0+x1)/2-G.cam.x-G.view/2)<G.view/2))n+=3;return n},
  feed(d,x0,x1,y0,y1){const n=this.fed(x0,x1,y0,y1);d.sh=Math.max(0,d.sh-1);if(n){if(d.in<d.need*.6&&d.in+n>=d.need*.6)Snd.play('groan');d.in+=n;d.at=G.t;d.sh=8;Snd.play('splat');gain(G.hero.act||'sling',n*2);G.hero.rage=Math.min(100,G.hero.rage+n*.35)}else if(d.in>0&&G.t-(d.at||0)>150)d.in=Math.max(0,d.in-.03);return d.in>=d.need},
  burst(x,y){splinters(x,y);splat(x,y-40,18,true,5);for(let i=0;i<8;i++)gas(x+rnd(-20,20),y-rnd(4,80),.8);G.shake=Math.max(G.shake,11);Snd.play('burst');freeze(6);orbs(x,y-40,14)},
  step(){const p=G.hero,s=G.save;if(this.dusk&&this.dusk<70)this.dusk++;if(p.dead){this.still=0;p.held=false;Ally.land();return}
    if(this.still>0)this.hold();else{Pass.herd();Pass.kitten();Ally.step()}
    // the stopper
    if(p.cork>0&&!G.cut){if(G.t%14===0)gas(p.x,p.y-30,.35);if(!--p.cork){p.big=1;document.body.classList.remove('corked');Snd.play('uncork');float(p.x,p.y-58,'POP','#ffe08a');for(let i=0;i<8;i++)part({c:'#c98d4a',r:2,x:p.x,y:p.y-30,vx:rnd(-2,2),vy:-rnd(1,3),g:.16,life:30})}}
    for(const h of this.holds)if(!h.open&&Math.abs(h.x*T-p.x)<400){const X=h.x*T;if(this.feed(h,X-26,X+42,h.y*T-98,h.y*T+4)){h.open=1;s.doors|=1<<h.i;setGates({gates:[[h.x,h.y-6,6]]},0);this.burst(X+8,h.y*T);float(X+8,h.y*T-108,'It could not hold it','#ffe08a');Save.write()}else if(Math.abs(X-p.x)<130&&!G.holdHint){G.holdHint=1;UI.say('No key. No handle. Give it more than it can hold.')}}
    for(const c of this.closets)if(!c.open&&Math.abs(c.x*T-p.x)<400){const X=c.x*T+8;if(this.feed(c,X-22,X+22,c.y*T-88,c.y*T+2)){c.open=1;this.burst(X,c.y*T);const u=G.items.find(q=>q.k==='cat'&&q.i===c.i);if(u){u.ice=0;u.t=0;Snd.meow(Cat.of(u.i).m,1,Cat.of(u.i).r)}}else if(Math.abs(X-p.x)<70&&Math.abs(c.y*T-p.y)<30&&!G.closetHint){G.closetHint=1;UI.say('Something in there would like to go out.')}else if(G.t%420===c.i*70&&Math.abs(X-p.x)<260&&!G.cut&&!Snd.vo)Snd.meow(Cat.of(c.i).m,.35,Cat.of(c.i).r)}
    for(const j of this.jars){if(j.t){j.t++;continue}if(Math.abs(j.x-p.x)>420)continue;if(this.fed(j.x-12,j.x+12,j.y-30,j.y+3)||p.dash&&Math.abs(p.x-j.x)<18&&Math.abs(p.y-j.y)<30){j.t=1;clink(j.x,j.y-10);float(j.x,j.y-34,LABELS[j.i%LABELS.length],'#d8f0c8');orbs(j.x,j.y-14,8);Snd.play('sigh');worry(j.x,j.y-16)}}
    this.fall();this.haul();
    if(!G.arena&&!G.cut){const W=LEVEL.marks;if(this.said<W.length&&p.x>W[this.said]*T&&!Bark.cur&&!Bark.q.length&&!Snd.vo){const l=V9.walls[this.said++];this.told=G.t;Snd.tone(52,40,1.4,{type:'sine',v:.2});Bark.say(l.map(q=>[q[0],q[1],SAYS[q[0]+'|'+q[1]]]))}
      const see=k=>G.foes.some(f=>f.k===k&&!f.dead&&Math.abs(f.x-p.x)<190&&Math.abs(f.y-p.y)<70),T9=G.told9,say=(w,ok,gap=260)=>{if(!T9.has(w)&&ok&&this.says(w,gap))T9.add(w)};say('guests',see('guest')&&T9.has('wait'),420);say('foot',see('footman'));say('stop',see('stopper'));say('full',G.foes.some(f=>f.k==='footman'&&!f.dead&&f.hp<f.max*.34&&Math.abs(f.x-p.x)<200));say('thanks',s.doors&1,900)}
    if(s.done)return},
  // Be still. Everything in the air stops, him included
  hold(){const p=G.hero;this.still--;p.held=true;if(!this.at)this.at=[p.x,p.y];p.x=this.at[0];p.y=this.at[1];p.vx=p.vy=0;p.dash=0;for(const L of[G.shots,G.bolts])for(const b of L){b.x-=b.vx||0;b.y-=b.vy||0;b.vy-=b.g||0;b.life++}if(!this.still){p.held=false;this.at=null;Snd.tone(200,520,.2,{type:'sine',v:.2})}},
  // jars that hang over a man who cannot move
  drop(x,y,wait){this.drops.push({x,y,floor:G.arena.y*T,wait,t:0,vy:0,i:Math.random()*14|0})},
  fall(){const p=G.hero;for(const d of this.drops){d.t++;if(d.t<d.wait)continue;d.vy+=.5;d.y+=d.vy;if(d.y>=d.floor){d.gone=1;clink(d.x,d.floor,14);Snd.play('stomp');if(Math.abs(p.x-d.x)<19&&p.y>d.floor-34)hurtHero(9,d.x);if(Math.random()<.4)worry(d.x,d.floor-14)}}this.drops=this.drops.filter(d=>!d.gone)},
  // There is always room: the furniture goes to him, and so would anybody
  haul(){const p=G.hero,f=G.boss;for(const o of this.things){o.t++;o.vx=Math.min(o.vx+(o.hot?.3:.03),o.hot?8:3.1);o.x+=o.vx;o.r+=o.hot?.24:o.hi?.03:0;const y0=o.y-o.h,n=o.hot?0:this.fed(o.x-o.w/2-6,o.x+o.w/2+6,y0-6,o.y+4);if(n){o.in+=n;if(o.in>1){o.hot=1;Snd.play('throw');float(o.x,y0-8,'MORE','#ffe08a')}}
      if(!o.hot&&Math.abs(p.x-o.x)<o.w/2+6&&p.y>y0&&p.y-p.h<o.y&&!p.inv){hurtHero(8,o.x);o.gone=1;splinters(o.x,o.y,10)}
      if(f&&o.x>f.x-22){o.gone=1;Snd.play('gulp');harm(f,o.hot?64:8,0,0,true);if(o.hot){G.shake=Math.max(G.shake,6);gas(f.x-10,f.y-46,1)}}if(o.t>420)o.gone=1}this.things=this.things.filter(o=>!o.gone)},

  boss(A){Story.enter(A);const f=makeConstip((A.x1-3)*T,A.y*T);f.harmless=1;G.foes=G.foes.filter(q=>!(q.x>A.x0*T-40&&q.x<A.x1*T+40));G.foes.push(f);UI.talk(V9.meet,()=>{f.harmless=0;G.boss=f;UI.boss(f);Snd.music(tune('boss'))})},
  down(){const s=G.save,f=G.boss,A=LEVEL.arenas.deep;s.ruined++;G.bolts.length=0;G.shots.length=0;this.still=0;this.things=[];this.drops=[];G.hero.held=false;UI.boss(null);Snd.music(null);Bark.clear();G.hero.inv=9999;Ally.st='walk';for(const q of G.foes)if(!q.boss&&!q.dead)killFoe(q);
    const x=clamp(f.x,(A.x0+12)*T,(A.x1-15)*T);this.end={x,t:0,f};
    after(64,()=>Snd.music('omen'));after(130,()=>{const p=G.hero;p.face=1;UI.talk(V9.knees,()=>{s.done=1;Save.write();G.hero.kneel=0;this.dusk=1;after(100,()=>{Snd.music('victory');UI.results()})})})},

  // ---- the picture
  tear(g,q,i){const X=q.x*T+8,Y=q.y*T,near=G.near===i;glow(g,X,Y-40,70,'rgba(140,255,80,.8)',(near?.7:.42)+Math.sin(G.t*.09)*.08);spr(g,'ring',2+(G.t>>4)%2,X,Y+4,{});if(G.t%16===0)gas(X+rnd(-8,8),Y-rnd(10,50),.4);if(!i)spr(g,'wolf',Show.is('wolf')&&G.cut.i>2?15:16,X+66,Y+2,{sy:1+Math.sin(G.t*.05)*.012})},
  draw(g){const V=G.view,c=G.cam,t=G.t,on=(x,m=120)=>Math.abs(x-c.x-V/2)<V/2+m;
    for(const[f,x,y,fl]of LEVEL.set){const X=x*T+8,Y=y*T+2;if(!on(X))continue;spr(g,'man',f,X,Y,{flip:!!fl});if(f===10)glow(g,X,Y-54,74,'rgba(255,180,90,.75)',.36+Math.sin(t*.13+x)*.05);if(f===9)glow(g,X,Y-14,86,'rgba(255,180,90,.7)',.34+Math.sin(t*.11+x)*.05);if(f===3)glow(g,X,Y-46,56,'rgba(140,240,150,.7)',.16+Math.sin(t*.04+x)*.05);if(f===6&&t%26===0)part({c:'rgba(214,190,190,.3)',r:rnd(1.4,3),x:X-20+rnd(-8,8),y:Y-40,vy:-.45,life:54,puff:1})}
    for(const h of this.holds){const X=h.x*T+8,Y=h.y*T+2;if(!on(X))continue;this.door(g,h,X,Y,1)}
    for(const h of this.closets){const X=h.x*T+8,Y=h.y*T+1;if(on(X))this.door(g,h,X,Y,.84)}
    for(const j of this.jars)if(on(j.x)&&j.t<500){spr(g,'man',j.t?5:4,j.x,j.y+1,{a:j.t?Math.min(1,(500-j.t)/60):1,rot:0});if(!j.t)glow(g,j.x,j.y-10,18,'rgba(150,240,150,.8)',.28+Math.sin(t*.06+j.i)*.08)}
    const A=G.arena,f=G.boss||this.end&&this.end.f;if(this.hole)spr(g,'man',16,(LEVEL.arenas.deep.x1-3)*T,LEVEL.arenas.deep.y*T+4,{s:1.12});
    if(f&&f.up&&!this.hole)spr(g,'man',0,f.cx+6,f.y0+2,{});
    for(const d of this.drops){const k=d.t<d.wait?1:0;shade(g,d.x,d.floor,k?clamp(d.t/d.wait,.2,1):1,16);const w=k?Math.sin(t*1.1+d.x)*1.2:0;spr(g,'man',4,d.x+w,d.y,{});glow(g,d.x,d.y-12,20,'rgba(150,240,150,.8)',.4)}
    for(const o of this.things){if(o.hot)glow(g,o.x,o.y-o.h/2,40,'rgba(255,200,90,.9)',.7);spr(g,'man',o.f,o.x,o.hi||o.hot?o.y-o.h/2:o.y+1,{mid:o.hi||o.hot?1:0,rot:o.hi||o.hot?o.r:Math.sin(t*.4)*.05,s:o.s})}
    if(!this.end)this.midnight(g);else this.finale(g);Ally.draw(g)},
  door(g,h,X,Y,s){const k=Math.min(1,h.in/h.need),q=h.sh?Math.sin(G.t*2.1)*1.6:0;spr(g,'man',h.open?2:1,X+q,Y,{s,sx:h.open?1:1+k*.05});if(h.open)return;
    // the needle, and what is starting to come through
    const y=Y-57*s,a=-2.3+k*4.6+(k>.8?Math.sin(G.t*.9)*.16:0),r=7*s;g.strokeStyle=k>.7?'#ff5a3a':'#7a1414';g.lineWidth=1.6;g.beginPath();g.moveTo(X+q,y);g.lineTo(X+q+Math.sin(a)*r,y-Math.cos(a)*r);g.stroke();if(k>0){glow(g,X,y,60,'rgba(255,190,80,.8)',k*.5);if(G.t%Math.max(4,Math.round(26-22*k))===0)part({c:DUNG[G.t%4],r:rnd(1,2.4),x:X+rnd(-24,24)*s,y:Y-rnd(4,80)*s,vy:.3,g:.14,life:30,drop:1})}},
  // the only one left. He keeps close
  midnight(g){const f=Pass.line[3],p=G.hero;if(!f)return;if(!G.arena||G.cut)glow(g,f.x,f.y-9,20,'rgba(170,180,235,.6)',.34);const door=Show.is('atdoor')||Show.is('enough');if(door){const A=LEVEL.arenas.deep,q=Math.min(1,G.cut.age/70+(G.cut.i>2?1:0)),x=f.x+((A.x0+2.4)*T-f.x)*q;return q<1?spr(g,'walks',12+(G.t>>2)%6,x,f.y+1,{flip:x>f.x,flash:'rgba(14,13,18,.86)'}):spr(g,'cats8',0,x,A.y*T+1,{sy:1+Math.sin(G.t*.06)*.02})}
    if(G.arena&&!G.cut)return;if(f.go>0)spr(g,'walks',12+Math.floor(f.a)%6,f.x,f.y+1,{flip:f.face>0,flash:'rgba(14,13,18,.86)'});else spr(g,'cats8',f.t>1500?12:f.t%700>560?6:0,f.x,f.y+1,{flip:p.x>f.x,sy:1+Math.sin(f.t*.07)*.02})},
  // ---- the end of him, and the brothers
  finale(g){const e=this.end,c=G.cut,t=G.t,Y=LEVEL.arenas.deep.y*T+2,H=(LEVEL.arenas.deep.x1-3)*T;e.t++;const f=e.f;if(!c||c.lines!==V9.knees){this.midnight(g);return}
    const at=k=>c.lines.findIndex(l=>l[3]===k),i=c.i,past=k=>i>=at(k),a=c.age,walk=(from,to,n,k)=>from+(to-from)*Math.min(1,n/k);f.x+=(e.x-f.x)*.06;const br=1+Math.sin(t*.05)*.008;
    if(past('hole')&&!this.hole){this.hole=1;rubble(H-40,Y-30,16);rubble(H+20,Y-60,16);G.shake=20;Snd.play('stomp')}
    // where the two of them are
    const D0=H,D1=e.x+52,F1=e.x+138,dx=i===at('enter')?walk(D0,D1,a,68):past('leave')?walk(D1,D0+40,a+(i>at('leave')?999:0),150):D1,fx=i<=at('enter')?walk(D0+60,F1,i===at('enter')?a:0,76):past('leave')?walk(F1,D0+70,a+(i>at('leave')?999:0),130):F1;
    if(past('enter')&&!past('home')){const out=i===at('leave'),step=Math.floor(t/9)%2;if(!(out&&dx>=D0))spr(g,'bros',out?13+step:i===at('enter')?a<68?13+step:6:i===at('bend')?8:i===at('gulp')?a<56?9:10:i===at('after')?10:i===at('wipe')?11:past('whole')?12:6,dx,Y,{flip:out,sy:br});
      if(!(out&&fx>=D0))spr(g,'bros',out?3+step:i===at('enter')&&a<76?3+step:i===at('hello')?5:c.show==='purring'?1:c.show==='holding'?2:0,fx,Y+Math.abs(Math.sin(t*.1))*(out?-1:0),{flip:out,sy:br});if((out||i===at('enter'))&&t%18===0){Snd.play('stomp');G.shake=Math.max(G.shake,3)}if(c.show==='purring'||c.show==='holding')glow(g,fx-28,Y-50,40,'rgba(210,255,90,.7)',.4+Math.sin(t*.3)*.15)}
    // him
    if(i<=at('gulp')){let q=c.show==='paper'?17:16,x=f.x,y=Y,s=1,r=0;if(i===at('gulp')){const k=clamp((a-14)/40,0,1);if(k>=1)q=-1;x+=(dx-44-x)*k;y-=30*k;s=1-k*.8;r=k*2.4;if(a>=56&&!e.ate){e.ate=1;Snd.play('swallow');G.shake=8}}if(q>=0)spr(g,'constip',q,x,y,{s,rot:r,sy:br,flip:past('enter')})}
    // everybody goes home
    if(past('home')&&i<at('away')){for(let j=0;j<9;j++){const x=e.x-330-j*62+a*(1.15+j%3*.12),k=j%4;if(x>H+10)continue;const S=k===3?[1+(t+j*5>>3)%2,0]:k===2?[7+(t+j*5>>3)%2,0]:[15+(t+j*7>>3)%2,0];spr(g,'butler',S[0],x,Y,{flip:true})}if(t%22===0)Snd.play('step')}
    this.midnight(g)},
  over(g){const V=G.view,c=G.cut,X=V/2;if(this.front){g.fillStyle='#05030a';g.fillRect(0,0,V,VH);if(c){const k=Math.min(1,(c.held||c.i?99:c.age)/40),o=c.i>=5?Math.min(1,(c.i>5?99:c.age)/60):0;glow(g,X,120,190,'rgba(120,130,190,.5)',.5*k);spr(g,'man',15,X,184,{s:1.5,a:k});if(o)glow(g,X,130,120,'rgba(255,170,80,.7)',.6*o);for(let i=0;i<40;i++){g.fillStyle='rgba(170,180,220,.35)';g.fillRect((i*97+G.t*1.2)%V,(i*53+G.t*7)%VH,1,7)}}return}
    if(this.still>0){g.fillStyle='rgba(200,205,225,.13)';g.fillRect(0,0,V,VH);g.strokeStyle='rgba(240,236,220,.35)';g.lineWidth=2;const f=G.boss;if(f){g.beginPath();g.arc(f.x-20-G.cam.x,f.y-70-G.cam.y,(90-this.still)*9,0,7);g.stroke()}}
    if(c&&c.show&&/^(sheet|write|away)$/.test(c.show)){const t=c.age,k=c.held?1:Math.min(1,t/14),Y=160;g.fillStyle=`rgba(5,3,9,${.86*k})`;g.fillRect(0,0,V,VH);
      if(c.show==='away'){glow(g,X,Y-66,190,'rgba(110,130,220,.55)',.7*k);const z=1.7+(c.held?0:t*.0004);spr(g,'man',16,X,Y+20,{s:z,a:k});glow(g,X-10,Y-34,7+Math.max(0,Math.sin(G.t*.13))*9,'rgba(255,255,255,.95)',.55*k+Math.sin(G.t*.13)*.35*k);spr(g,'cats8',0,X-6,Y+18,{s:1.5,a:k})}
      else if(c.show==='sheet'){glow(g,X,Y-50,140,'rgba(255,225,170,.5)',.6*k);g.save();g.globalAlpha=k;g.translate(X,Y-52);g.rotate(-.05);g.fillStyle='#e6d3b4';g.fillRect(-58,-50,116,96);g.fillStyle='rgba(120,90,60,.35)';g.fillRect(-1,-50,1.4,96);g.fillRect(-58,-3,116,1.4);g.fillStyle='#c9b18c';g.beginPath();g.moveTo(-58,-50);for(let i=0;i<=12;i++)g.lineTo(-58+(i&1?4:0),-50+i*8);g.lineTo(-58,46);g.fill();g.textAlign='center';g.fillStyle='#2a1610';g.font='700 17px "Grenze Gotisch",serif';g.fillText('The Constipator',0,-12);g.restore()}
      else{glow(g,X,Y-44,150,'rgba(255,214,150,.45)',.6*k);spr(g,'scene',11,X,Y+14,{s:1.9,a:k});const w='The Constipator',n=Math.floor(clamp((t-24)/70,0,1)*w.length);g.save();g.globalAlpha=k;g.fillStyle='#d9bda0';g.fillRect(X-68,Y-52,70,19);g.textAlign='left';g.fillStyle='#3a0d0a';g.font='700 12px "Grenze Gotisch",serif';g.fillText(w.slice(0,n),X-65,Y-38);g.restore();if(n&&n<w.length&&t%6===0)Snd.tap('wood')}}
    if(this.dusk){g.fillStyle=`rgba(4,2,8,${Math.min(1,this.dusk/60)})`;g.fillRect(0,0,V,VH)}},
};

// ---- the Constipator. He does not get up. He keeps everything he is given, and his bar fills instead of running down
function makeConstip(x,y){const A=G.arena,floor=y,H=House,f={k:K9,name:'THE CONSTIPATOR',boss:1,fills:1,x,y,y0:y,cx:x,w:40,h:86,vx:0,vy:0,face:-1,hp:2800,max:2800,dmg:11,soil:0,soilMax:1e9,foul:0,flash:0,t:0,st:'stand',ground:true,seq:0,phase:1,n:0,open:0,hitT:G.t,up:0,line:null,given:0};
  const go=s=>{f.st=s;f.t=0;f.n=0},q=()=>[1,1,.84,.8][f.phase],X=v=>clamp(v,A.x0*T+30,(A.x1+1)*T-30),fill=()=>1-f.hp/f.max,line=(k,gap=240,all)=>H.says(k,gap,V9.boss,all),turn=()=>{if(Math.abs(G.hero.x-f.x)>8)f.face=sgn(G.hero.x-f.x)};
  const next=()=>{const L=f.phase===1?['give','still','room','give','doors','still']:f.phase===2?['doors','give','still','room','give','still']:['hurry','push','leak','hurry','push','push'];go(L[f.seq++%L.length])};
  f.onDeath=()=>{f.ghost=1;f.harmless=1;f.hp=0;f.wall=null;f.line=null;go('kneel');f.y=floor;House.down()};
  f.step=()=>{const p=G.hero,k=q(),a=f.t;if(f.st==='kneel')return;f.dmg=f.st==='push'?12:9;if(G.cut)return;
    // Patience. Left alone, he makes it smaller
    const idle=G.t-(f.hitT||0);f.easy=idle>130&&!f.up&&H.still<1;if(f.easy){const top=f.phase===1?f.max:f.max*.62;f.hp=Math.min(top,f.hp+.9);if(idle===140)line('rest',500,true)}
    if(!f.up&&G.t%340===0&&idle<60)line(Math.random()<.6?'keep':'more',500);
    if(f.phase===1&&f.hp<f.max*.62&&/stand|rest/.test(f.st)){f.phase=2;f.seq=0;line('look',0);Snd.clip('strain.mp3',.8);G.shake=8;go('rest');return}
    if(!f.up&&f.hp<f.max*.32&&/stand|rest/.test(f.st)&&!H.things.length&&!H.drops.length){f.wall=null;f.harmless=1;Bark.clear();p.vx=0;G.shots.length=0;UI.talk(V9.hesit,()=>{f.up=1;f.phase=3;f.seq=0;f.harmless=0;f.h=80;f.w=34;f.x=f.cx-40;go('hurry')});return}
    // one thing more than he can hold
    if(f.up&&f.hp<f.max*.05){if(!f.brim){f.brim=G.t;f.hp=f.max*.05;p.rage=Math.max(p.rage,SUPER_COST+2);UI.say(In.touch?'He cannot hold one thing more. Tap the glowing button.':'He cannot hold one thing more. Use the super attack.')}}
    if(f.brim)f.open=G.sup||G.reck||G.rain||G.mono||G.tides.length||G.t-f.brim>720?60:1e-6;
    if(f.wall)shut();
    switch(f.st){
      case'stand':if(a>34*k)next();return;
      case'rest':if(a>40*k)go('stand');return;
      // You may have it back. All of it, in one line: low, then high
      case'give':{const w=Math.round(50*k),n=f.phase>1?3:2;if(a===2)line('give',300,true);const j=Math.floor(a/(w+34)),b=a-j*(w+34);if(j>=n){f.line=null;go('rest');return}if(b===0||b===1&&!f.line)f.line={y:floor-((f.seq+j)%2?62:15),k:0};const L=f.line;if(!L)return;L.k=b/w;if(b===w){Snd.play('jet');Snd.hiss(180,900,.5,{v:.4});G.shake=Math.max(G.shake,7)}if(b>=w&&b<w+24){L.on=1;if(p.x<f.x-10&&Math.abs(p.y-22-L.y)<(L.y>floor-30?20:24)&&!p.dash)hurtHero(11,f.x);if(b%2===0)splat(rnd(A.x0*T,f.x),L.y+rnd(-5,5),2)}else L.on=0;if(b===w+30)f.line=null;return}
      // Be still
      case'still':{const w=Math.round(40*k);if(a===2){line('still',0);Snd.tone(620,600,.7,{type:'sine',v:.16})}if(a===w){H.still=78;H.at=null;Snd.play('zap');const n=f.phase>1?5:4;for(let i=0;i<n;i++)H.drop(clamp(p.x+(i?((i&1?1:-1)*(48+(i>>1)*46)):0),A.x0*T+14,(A.x1-6)*T),floor-128-i%2*14,78+24+i*7)}if(a>w+150)go('rest');return}
      // There is always room
      case'room':{if(a===2)line('room',0);if(a>30&&a<250){if(!p.dash&&!p.dead)p.x+=.62;if(a%3===0)part({c:'rgba(230,214,190,.5)',r:rnd(.8,2),x:rnd(A.x0*T,f.x-60),y:floor-rnd(4,130),vx:rnd(4,7),life:26});if(a%Math.round(34*k)===0){const K=[[4,14,24,1,1],[17,30,42,0,.95],[8,22,54,0,.86],[4,14,24,1,1.1],[11,56,32,0,.8]],o=K[(f.n++)%K.length],hi=o[3];H.things.push({f:o[0],w:o[1],h:o[2],hi,s:o[4],x:A.x0*T+12,y:hi?floor-52:floor,vx:1.6,t:0,in:0,r:0})}}if(a===40)Snd.clip('whirl.mp3',.35);if(a>330)go('rest');return}
      case'doors':if(a===6){f.wall={x:A.x0*T+6,in:0,need:12,t:0,sh:0};Snd.play('stone');if(!G.wallHint){G.wallHint=1;UI.say('The door is closing in. Fill it.')}}if(a>40)go('stand');return;
      // on his feet, for the first time in three hundred years
      case'hurry':if(a%40===1)turn();f.x=X(f.x+f.face*2.05);if(a%11===0)Snd.play('step');if(a>92||Math.abs(p.x-f.x)<52)go(Math.abs(p.x-f.x)<90?'push':'lean');return;
      case'push':{const w=Math.round(26*k);if(a<w){if(a<w-6)turn();return}if(a===w)Snd.play('dash');if(a<w+26){f.x=X(f.x+f.face*6);if(Math.abs(p.x-f.x)<34&&p.y>f.y-70&&!p.inv&&!p.dash){hurtHero(12,f.x);p.vx=f.face*5;p.vy=-3.4;float(p.x,p.y-58,'OUT','#ffe08a')}}else if(a>w+34)go('lean');return}
      case'leak':if(a<20)turn();if(a>=24&&a%9===0&&a<24+9*(f.brim?3:6)){const d=p.x-f.x;leak(f.x+f.face*10,f.y-44,clamp(d/52+rnd(-1,1),-4.6,4.6),-rnd(3.4,5));Snd.play('splat')}if(a>100)go('lean');return;
      case'lean':if(a%14===0)gas(f.x,f.y-36,.7);f.open=f.brim?f.open:1.5;if(a>70){if(!f.brim)f.open=0;next()}return;
    }};
  // the wall of the room, walking
  const shut=()=>{const p=G.hero,w=f.wall;w.t++;const lim=(A.x0+15)*T;if(w.t<20)return;if(w.x<lim)w.x+=.62;if(p.x<w.x+20){p.x=w.x+20;if(p.vx<0)p.vx=0;if(w.t%50===0)hurtHero(6,w.x)}Ally.x=Math.max(Ally.x,w.x+18);if(H.feed(w,w.x-16,w.x+24,floor-100,floor+4)){H.burst(w.x,floor);harm(f,90,0,0,true);f.wall=null;return}if(w.t>520){f.wall=null;Snd.play('stone');splinters(w.x,floor,8)}};
  f.draw=g=>{const a=f.t,k=q(),t=G.t,F=fill(),s=G.cut&&G.cut.show;if(f.st==='kneel'){if(House.end&&G.cut&&G.cut.lines===V9.knees)return;spr(g,'constip',16,f.x,floor+2,{});return}
    let i;const swol=F>.52?10:F>.3?9:-1;if(f.up)i={hurry:13+(a>>3)%2,push:a<26*k?12:15,leak:15,lean:12}[f.st]??12;else if(s==='up')i=11;else if(s==='enough')i=10;else if(s==='speak')i=swol<0?4:swol;else if(swol>=0)i=swol;else i=f.st==='still'?2:f.st==='give'?(f.line&&f.line.on?7:3):f.st==='room'?6:f.easy?5:t-(f.hitT||0)<14?3:a%220>170?1:0;if(f.flash>2&&!f.up&&swol<0&&i<2)i=8;
    const sh=f.brim?Math.sin(t*2.1)*1.6:F>.5?Math.sin(t*1.3)*.5:0,x=f.x+sh;
    if(f.wall){const w=f.wall;House.door(g,{...w,open:0},w.x,floor+2,1.04)}
    if(f.line){const L=f.line,lo=L.y>floor-30;if(!L.on){g.fillStyle=`rgba(255,${200-L.k*120|0},90,${.10+L.k*.22})`;g.fillRect(A.x0*T,L.y-(lo?14:18)*L.k,f.x-A.x0*T,(lo?28:36)*L.k);g.fillStyle='rgba(255,230,160,.6)';g.fillRect(A.x0*T,L.y-.7,f.x-A.x0*T,1.4)}else{const h=lo?15:19;glow(g,f.x-26,L.y,60,'rgba(255,200,90,.9)',.8);for(const[w,c]of[[h,'#3a210b'],[h*.72,'#8a5a1c'],[h*.4,'#f0c060'],[h*.16,'#fff6d0']]){g.fillStyle=c;g.beginPath();g.moveTo(f.x-14,L.y);for(let j=0;j<=26;j++){const xx=f.x-14-(f.x-14-A.x0*T)*j/26;g.lineTo(xx,L.y-w+Math.sin(j*1.3+t*.9)*3)}for(let j=26;j>=0;j--){const xx=f.x-14-(f.x-14-A.x0*T)*j/26;g.lineTo(xx,L.y+w+Math.sin(j*1.1-t*.8)*3)}g.fill()}}}
    if(F>.12)glow(g,x+f.face*(f.up?10:-0)-(f.up?0:16),f.y-(f.up?40:44),34+F*46,'rgba(255,190,80,.85)',F*.55+(f.brim?Math.sin(t*.5)*.25:0));
    spr(g,'constip',i,x,f.y+2,{flip:f.up&&f.face>0,flash:f.flash>2?'rgba(255,240,200,.35)':f.st==='push'&&a<26*k&&t%8<4?'rgba(255,60,60,.3)':null,sx:1+(f.up?0:F*.02),sy:1+Math.sin(t*.05)*.006});
    if(f.easy&&t%40===0)float(f.x-8,f.y-102,'smaller','#e8dcc0');if(F>.45&&t%Math.round(26-20*F)===0)part({c:['#ffd98a','#8a5a1c'][t%2],r:rnd(1,2.4),x:x+rnd(-20,14),y:f.y-rnd(26,60),vx:rnd(-1,1),vy:-rnd(.2,1.6),g:.1,life:30})};
  return f}
// before he is seen, he is only a voice in the walls: the same recordings under his other name
for(const w of['Come in. Everybody may come in.','Nobody has to leave.','Sit down.','There is always room.'])if(SAYS[K9+'|'+w])SAYS['voice|'+w]=SAYS[K9+'|'+w];
