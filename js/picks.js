// UPGRADES. After every boss Dookmeister Flatulous offers two, and the one left behind is gone for that game (Jonathan and Jake, December 31).
// Three paths: v Volume (bigger, slower, heavier), e Velocity (fast, dash, air), p Vapor (clouds, sickness, crowds). Three of a path wake it.
// G.save.up keeps the ten choices, two bits each: 0 not yet, 1 the left card, 2 the right one. The order of PICKS is what saves and codes store: never move a line.
const PATH={v:['Volume','#e0a24a','Every spell hits 15 percent harder.'],e:['Velocity','#9fd0ff','The dash comes back a quarter sooner.'],p:['Vapor','#b6f05a','Clouds are half as wide again.']};
const UPS={
  v1:['A Proper Breakfast','Sling hits 35 percent harder and leaves a little slower.'],
  e1:['Loose','He runs faster and can dash again much sooner.'],
  p1:['Silent','His second jump leaves a cloud. Whoever stands in it suffers.'],
  v3:['Deep Reserves','He holds 40 more bile.'],
  e4:['The Runs','Whatever he dashes through is hurt badly.'],
  p2:['Deadly','The befouled lose health until they are clean.'],
  v2:['Second Helping','Spatter throws two more lumps.'],
  p4:['Lingering','Spatter leaves a cloud where it lands.'],
  e2:['No Floor Required','What he throws in the air hits 40 percent harder.'],
  v5:['Unmoved','30 more health, and blows no longer push him.'],
  p3:['Room Clearer','The befouled burst into a cloud when they die.'],
  e3:['Third Wind','A third jump.'],
  v6:['Corn Season','Every fourth Sling carries the whole cob. It hits for triple.'],
  e5:['Urgency','For a second and a half after a dash, Sling comes twice as fast.'],
  p5:['Weak Knees','In a cloud they move at half speed and take a quarter more.'],
  v4:['Follow-Through','The Great Weight hits a third harder and a third wider.'],
  e6:['Never Touch the Seat','A kill in the air gives back his jumps and his dash.'],
  p6:['The Big One','Every super attack leaves a great cloud behind it.'],
  v7:['The Long Sit','Stand still for a second. The next spell hits for double.'],
  e7:['Relief','Dashing through a blow hurts everyone near three times as much, and a boss stays open longer.'],
};
const PICKS=[['v1','e1'],['p1','v3'],['e4','p2'],['v2','p4'],['e2','v5'],['p3','e3'],['v6','e5'],['p5','v4'],['e6','p6'],['v7','e7']];
// what he says over each. Short, and entirely serious
const COUNSEL=['Two gifts, my son. A man has only one seat. Choose.','What you leave behind, you leave behind. That is the whole of the teaching.','I have seen men take both. We do not speak of the floor.','She was clean for four hundred years. Learn from it.','The mountain let go. Now you must take hold.','The dog has been let out. So will you be.','A city was flattened. Something in you should rise.','The water is clear. Do not look at it. Choose.','His mother chose for him. Nobody will choose for you.','He kept everything I taught him. You may keep one.'];
const Up={
  list(s=G.save){const u=s&&s.up||0;if(this.k!==u||!this.L){this.k=u;this.L=PICKS.map((q,i)=>q[(u>>i*2&3)-1]).filter(Boolean);this.S=new Set(this.L);this.N={v:0,e:0,p:0};for(const x of this.L)this.N[x[0]]++}return this.L},
  has(id){this.list();return this.S.has(id)},woke(p){this.list();return this.N[p]>=3},
  // how many he should have by now. A game begun at a later level is owed the ones before it
  due(s=G.save){const c=s.ch||1;return c===1?(s.boss1?1:0)+(s.done?1:0):c===2?2+(s.met>=3?1:0):Math.min(10,c+(s.done?1:0))},
  next(s=G.save){const n=this.due(s);for(let i=0;i<n;i++)if(!((s.up||0)>>i*2&3))return i;return -1},
  owed(s=G.save){let n=0;for(let i=0;i<this.due(s);i++)if(!((s.up||0)>>i*2&3))n++;return n},
  // a level begun fresh takes the choices of the nearest level before it
  inherit(s){if(s.up!=null)return;s.up=0;for(const q in s.xp)if(s.xp[q]>=130)s.xp[q]=Math.max(s.xp[q],EVOLVE[1]);/* a game from before version 42 keeps its second forms */for(let c=(s.ch||1)-1;c>0;c--){const q=Save.load(c);if(q&&q.up){s.up=q.up&(1<<2*Math.min(10,this.due(s)))-1;break}}},
  hp:()=>Up.has('v5')?30:0,tank:()=>Up.has('v3')?40:0,
  // everything thrown just now passes through here
  shots(S,s){const p=G.hero,air=!p.ground&&this.has('e2');let k=this.woke('v')?1.15:1;if(air)k*=1.4;if(s.id==='sling'){k*=slingK();if(this.has('v1'))k*=1.35;if(this.has('v6')&&(G.cob=(G.cob||0)+1)%4===0&&S[0]){S[0].dmg*=3;S[0].s=(S[0].s||1)*1.5;S[0].corn=Array.from({length:5},(_,i)=>[i/5*6.283,3.4,rnd(0,6)])}}
    if(s.id==='weight'&&this.has('v4'))k*=1.35;if(s.cost&&p.settled){p.settled=0;p.still=0;k*=2;for(const b of S)b.s=(b.s||1)*1.35;Snd.play('boom');G.shake=Math.max(G.shake,6);float(p.x,p.y-60,'SETTLED','#ffe08a')}
    for(const b of S)b.dmg*=k;if(s.id==='spatter'&&this.has('p4')&&S.length)S[S.length>>1].cloud=1},
  step(){const p=G.hero;if(p.urgent)p.urgent--;if(this.has('v7')){if(Math.abs(p.vx)<.2&&p.ground&&!p.dash&&!G.cut){p.still=(p.still||0)+1;if(p.still===60&&!p.settled){p.settled=1;Snd.play('full')}}else p.still=0;if(p.settled&&G.t%9===0)part({c:'#ffe08a',r:1.3,x:p.x+rnd(-12,12),y:p.y-rnd(0,44),vy:-.5,life:24})}
    if(this.has('p2')&&G.t%20===0)for(const f of G.foes)if(f.foul&&!f.dead&&!f.ghost&&f.hp>2)harm(f,f.boss?5:3,0,0,true);
    Cloud.step();Pick.watch()}};
// Sling is what everybody holds down, so it is worth less than it was. Easy is left as it was
const slingK=()=>Diff().sling;
// ---- clouds. Whoever stands in one suffers, except him
const Cloud={L:[],put(x,y,r=34,life=170,d=1.6){if(this.L.length>9)this.L.shift();this.L.push({x,y,r:r*(Up.woke('p')?1.5:1),t:0,life,d})},
  step(){for(const c of this.L){c.t++;if(c.t%5===0)gas(c.x+rnd(-c.r,c.r)*.8,c.y-rnd(0,c.r*.8),rnd(.7,1.15)*Math.min(1.5,c.r/34));if(c.t%14===0)for(const f of G.foes)if(!f.dead&&!f.ghost&&!f.harmless&&f.st!=='wait'&&Math.abs(f.x-c.x)<c.r+f.w/2&&f.y>c.y-c.r-6&&f.y-f.h<c.y+10){harm(f,c.d,4,0,true);if(Up.has('p5'))f.weak=G.t+16}}this.L=this.L.filter(c=>c.t<c.life)},
  draw(g){for(const c of this.L)glow(g,c.x,c.y-c.r*.35,c.r*1.5,'rgba(120,200,50,.7)',.34*Math.min(1,c.t/12,(c.life-c.t)/30))}};

// ---- BOSSES CLENCH. Slung at while he is ready, a boss shrugs most of it off. Make him miss, or dash through the blow, and he is open.
// Supers, clouds and the Reckoning get through anyway. A befouled boss is open. Bosses with a weak moment of their own (f.open) keep it, and Big Foot has nothing else: he does not clench. Not on Easy.
const LOOSE=/^(sick|stained|dazed|winded|kneel|fall|trip|hurt|spent|slip|drop|full|crunch|land|huff|dizzy|beaten|sat)$/,IDLE=/^(stand|idle|walk|hang|rest|fade|mist|in|form|call|snuff|reveal|howl|roar|run|swim|up|glide|wait4|hop|back|still|room|spit)$/;
const Clench={
  of:f=>f.boss&&!f.fills&&f.max<1e6&&!LEVEL.city&&Diff().clench<1,
  tight(f){return this.of(f)&&!f.foul&&!f.open&&!(f.bared>G.t)&&!LOOSE.test(f.st)},
  bare(f,n){if(!this.of(f)||f.ghost&&f.st!=='fade'&&f.st!=='mist')return;if(!(f.bared>G.t)){float(f.x,f.y-f.h-12,'OPEN','#ffe08a');Snd.play('full')}f.bared=Math.max(f.bared||0,G.t+n);if(f.st==='fade')f.t=Math.min(f.t,-60)},
  // a blow is over. If he was near enough to be the one it was meant for, and it did not land, that was a miss
  step(f){if(!this.of(f))return;const p=G.hero,q=IDLE.test(f.st)||LOOSE.test(f.st);if(f.stw!==f.st){if(f.blow&&G.t-f.blow>22&&(G.hurtAt||-1)<f.blow&&f.lured)this.bare(f,f.k==='dracenstein'||f.k==='countess'?150:115);f.blow=q||G.cut?0:G.t;f.lured=0;f.stw=f.st}if(f.blow&&Math.abs(p.x-f.x)<260)f.lured=1}};

// ---- THREE KINDS OF TROUBLE for somebody who only holds the button down. Given out by where an enemy stands, so two people in the same halls meet the same ones. Not on Easy.
// lid: a coffin lid held in front. Get behind him, wait for him to swing, or drop the Weight on it. shut: clenched until he has swung. toss: she catches it and hands it back
const TROUBLE={skeleton:'lid',thrall:'shut',attendant:'toss',netman:'shut',lampman:'shut',breathless:'toss',flat:'lid',pilgrim:'lid',shabti:'lid',embalm:'shut',footman:0,guest:'shut'};
const Trouble={
  give(f,x,y){const k=TROUBLE[f.k],c=G.save&&G.save.ch||1,m=Diff().trouble;if(!k||!m||f.elite||c===1&&x<180)return f;if((x*7+y*13)%10<m)f[k]=k==='toss'?1:k==='lid'?1:1;return f},
  hint(k){G.trHint=G.trHint||{};if(G.trHint[k]||G.cut)return;G.trHint[k]=1;UI.say({lid:'A coffin lid. Get behind him, wait until he swings, or drop something heavy on it.',shut:'This one is clenched. Let him swing and miss. Then he is open.',toss:'She is catching it. What she catches, she hands back.'}[k])},
  front:f=>(G.hero.x-f.x)*f.face>0,busy:f=>/^(wind|coil|lunge|dive|sing|rise)$/.test(f.st),
  // how much of a thrown thing gets through
  soak(f,d,soil){if(f.foul||G.reck||G.sup)return 1;const heavy=soil>=36;
    if(f.lid&&this.front(f)&&!this.busy(f)&&f.st!=='wait'){if(heavy){f.lid=0;rubble(f.x+f.face*12,f.y-22,9);Snd.play('stone');float(f.x,f.y-f.h-8,'BROKEN','#e8d9b0');return 1}this.dull(f,'wood');this.hint('lid');return .1}
    if(f.shut&&!(f.looseT>G.t)&&f.st!=='wait'){this.dull(f,'stone');this.hint('shut');return heavy?.6:.22}return 1},
  dull(f,k){if(G.t-(f.clang||0)<12)return;f.clang=G.t;k==='wood'?Snd.tap('wood'):Snd.tone(210,120,.08,{type:'triangle',v:.16});for(let i=0;i<3;i++)part({c:k==='wood'?'#8a6a44':'#9a93b5',r:rnd(.8,1.6),x:f.x+f.face*12,y:f.y-rnd(14,38),vx:f.face*rnd(.6,2.2),vy:-rnd(.3,1.8),g:.14,life:16})},
  // true when she has caught the lump
  catches(f,b){if(!f.toss||b.k!=='sling'||f.foul||!this.front(f)||this.busy(f)||f.st==='wait'||b.s>1.45)return false;f.held=(f.held||0)+1;f.heldT=G.t;Snd.play('gulp');this.hint('toss');if(f.held>=6){f.held=0;this.back(f)}return true},
  back(f){Snd.play('throw');Snd.fart('w',.6);const p=G.hero,x=f.x+f.face*14,y=f.y-34,n=44,g=.13;G.bolts.push({k:'back',x,y,vx:clamp((p.x-x)/n,-4.4,4.4),vy:clamp((p.y-24-y)/n-g*n/2,-6,1),r:8,dmg:Math.round(f.dmg*1.2),life:150,step(b){b.vy+=g;b.x+=b.vx;b.y+=b.vy;if(b.t%3===0)part({c:DUNG[b.t%4],r:rnd(1,2),x:b.x,y:b.y,vy:.4,g:.1,life:18,chunk:1});if(solidAt(b.x,b.y)){splat(b.x,b.y,8,true);Snd.play('splat');return true}if(touches(b,8,8)&&(!G.hero.inv||G.hero.dash&&!G.hero.saved)){hurtHero(b.dmg,b.x);splat(b.x,b.y,8);return true}return false},draw(g,b){spr(g,'fx',2,b.x,b.y,{mid:1,s:1.35,rot:b.t*.2})}})},
  step(f){if(f.shut){const a=/^(lunge|dive)$/.test(f.st)||f.st==='wind'&&f.t>22;if(f.swung&&!a){f.looseT=G.t+100;float(f.x,f.y-f.h-8,'open','#ffe08a')}f.swung=a}if(f.held&&G.t-f.heldT>150)f.held=0},
  under(g,f,o){if(f.shut&&!f.dead&&!f.foul&&!(f.looseT>G.t)&&f.st!=='wait'&&!o.flash)o.flash='rgba(150,142,190,.42)'},
  over(g,f){if(f.dead)return;
    if(f.lid&&!f.foul){const low=this.busy(f)||f.st==='wait',X=f.x+f.face*(low?-9:13),Y=f.y-(low?4:6),h=f.h*(low?.72:.86);g.save();g.translate(X,Y);g.rotate(low?-f.face*.32:f.face*.04);const P=(w,c,q=0)=>{g.fillStyle=c;g.beginPath();g.moveTo(-w*.55+q,-q);g.lineTo(w*.55-q,-q);g.lineTo(w-q,-h*.68);g.lineTo(w*.55-q,-h+q);g.lineTo(-w*.55+q,-h+q);g.lineTo(-w+q,-h*.68);g.closePath();g.fill()};
      P(10,'#120a08');P(10,'#5b3a20',1.4);P(10,'#7a5230',2.8);g.fillStyle='rgba(30,16,8,.55)';g.fillRect(-3.4,-h+5,.9,h-9);g.fillRect(2.8,-h+5,.9,h-9);g.fillStyle='#c9a24e';g.fillRect(-.9,-h*.84,1.8,h*.42);g.fillRect(-3.8,-h*.72,7.6,1.8);g.fillStyle='rgba(190,215,255,.28)';g.fillRect(-f.face*8.2-.5,-h*.7,1.2,h*.55);g.restore()}
    if(f.held){const q=f.held/6;spr(g,'fx',2,f.x+f.face*15,f.y-34,{mid:1,s:.45+q*.75,rot:G.t*.05})}}};

// ---- THE CHOICE
const Pick={on:false,i:-1,at:0,wait:0,
  watch(){if(G.manual||this.on)return;const p=G.hero;if(G.cut||G.arena||G.boss||G.reck||G.sup||p.dead||!p.ground||p.kneel>100||Bark.cur||Snd.vo||G.fade||LEVEL.last&&(Last.ride||Last.up||Last.in||Last.fin)||LEVEL.lag&&Lagoon.riding){this.wait=Math.max(0,this.wait-(G.cut?99:0));return}if(++this.wait<(timers.length?220:50)||Up.next()<0)return;this.offer()},
  offer(back){const i=Up.next();if(i<0)return false;this.on=true;this.i=i;this.back=back||null;this.at=0;this.wait=0;In.clear();if(!back)G.mode='pick';document.body.classList.add('picking');el('pick').hidden=false;Snd.play('bell');this.show();return true},
  show(){const q=PICKS[this.i],n=Up.owed();el('pickline').textContent=COUNSEL[this.i];el('picknote').textContent=n>1?`${n} gifts are waiting for him.`:'The one he leaves is gone for this game.';el('pickall').hidden=n<2;el('pickface').replaceChildren(...(IMG.face_dook?[IMG.face_dook]:[]));Up.list();
    q.forEach((id,k)=>{const b=el('pick'+k),[name,what]=UPS[id],P=PATH[id[0]],c=Up.N[id[0]];b.style.setProperty('--pc',P[1]);b.innerHTML=`<small>${P[0]}</small><b>${name}</b><span>${what}</span><i>${[0,1,2].map(j=>`<u class="${j<c?'on':j===c?'new':''}"></u>`).join('')}<em>${c===2?'Wakes '+P[0]+'. '+P[2]:c>2?P[0]+' is awake.':'Three wake '+P[0]+'.'}</em></i>`;b.classList.toggle('on',!In.touch&&k===this.at)});this.t0=performance.now()},
  // a thumb still coming down from the fight must not choose for him
  take(k,quiet){if(!this.on||!quiet&&performance.now()-this.t0<450)return;const s=G.save,id=PICKS[this.i][k],p=G.hero,woke=Up.woke(id[0]);s.up=(s.up||0)|k+1<<this.i*2;Up.list();if(id==='v5'&&p){p.max+=30;p.hp=Math.min(p.max,p.hp+30)}if(id==='v3'&&p)p.bile=Gift.tank();const next=Up.next();if(quiet)return next;
    Snd.play('relic');Snd.fart(id[0]==='v'?'h':id[0]==='e'?'d':'w',.8);if(!woke&&Up.woke(id[0]))UI.shout(PATH[id[0]][0]);if(next>=0){this.i=next;this.at=0;this.show();return}this.close(UPS[id][0])},
  // he trusts the old man with all of them: he builds one path as far as it goes
  all(){while(this.on){const q=PICKS[this.i];Up.list();const k=Up.N[q[1][0]]>Up.N[q[0][0]]?1:0,n=this.take(k,true);if(n<0)break;this.i=n}Snd.play('relic');this.close('')},
  close(name){this.on=false;el('pick').hidden=true;document.body.classList.remove('picking');Save.write();In.clear();if(this.back){const f=this.back;this.back=null;f()}else{G.mode='play';if(G.hero){G.hero.inv=Math.max(G.hero.inv,50);blast(G.hero.x,G.hero.y-24,60)}if(name)UI.say(name+'.')}},
  key(k){if(k==='left'||k==='right'||k==='spell'){this.at^=1;Snd.play('ui');this.show();this.t0-=450;for(const j of[0,1])el('pick'+j).classList.toggle('on',j===this.at)}else if(k==='ok'||k==='jump'||k==='fire')this.take(this.at)}};
