// CHAPTER V: The Arena of Everywhere. He camps in the ruined arena where Anus Maximus fell with Rome, and every morning there are fewer cats.
// Dug by digDepth() from the plan below, with the sky open over it. What is its own here: tears he can walk and shoot through, a claw that comes out of the air behind him,
// a line of cats that gets shorter each night, SCATMAN, and Wherewolf. The line of cats itself is Pass.herd(), from js/pass.js.
const ARENA={id:5,name:'The Arena of Everywhere',seed:11,depth:8,open:1,ring:1,look:{back:'arena',pal:['rgba(66,70,122,.34)','#c3cbea','#34462f','#d6ddf5'],props:[4,5,4]},
  pool:['netman','bearer','lion','netman','bat'],boss:'wherewolf',strays:6,spots:[8,10,9,6,8,10],carved:['Somebody was here. Somebody always is.','Somebody was here. Somebody always is.'],
  plan1:['stands','tear','lion','ambush'],plan2:['camp','loft','cells','tear','camp']};
const M5='scatman';
const V5={
  open:[['','He makes camp in the ruined arena where Anus Maximus fell with Rome.',0,'statue'],['','He counts the cats. They are all there.',0,'fire'],['','In the morning there are fewer.',0,'embers'],[S,'Mr. Meow Meow. Count them.'],['meow','Mr. Meow Meow has counted them. That is what he has been saying.','m_count',0,'worse'],
    ['','There are chains in the dark, and never any footsteps.','chain'],['','A rider steps into the firelight. He is called SCATMAN.',0,'rider'],['meow','Mr. Meow Meow has not forgotten “Madam.”','m_growl','rider','worse'],[M5,'There is a wolf.',0,'rider'],[S,'Where.',0,'rider'],[M5,'Yes.',0,'rider']],
  two:[['','The second night. He counts them twice.',0,'fire'],['','In the morning there are fewer.',0,'embers'],[M5,'He does not eat them. I would have found a whisker.',0,'rider'],[S,'Then what does he want?',0,'rider'],[M5,'I asked him. He was already somewhere else.',0,'rider']],
  three:[['','The third night. He does not sleep. It makes no difference.',0,'fire'],['meow','Mr. Meow Meow is still here. Nobody has ever managed to take him anywhere.','m_no',0,'worse'],['','His mother is still here too. He had hoped.','sansa','mother'],[M5,'He comes from the place you are not looking.',0,'rider'],[S,'Then I’ll look everywhere.',0,'rider']],
  meet:[['','The collar rattles. It has not been fastened to anything for three hundred years.','chain'],[S,'Sit.'],['','He does not sit.']],
  end:[['','The collar belongs to the throne below. He was the Master’s dog.','chain','collar'],['','Three hundred years ago his master got up, and nobody ever let him out.',0,'bowl'],['','He has been everywhere at once, looking for the door.',0,'gate'],['','The missing cats are asleep in a heap where he sleeps. He took them for the company.','purr','heap'],
    [S,'That’s a long time to hold it.',0,'dog'],['','The Slinger opens the gate.','stone','gateopen'],[S,'Go on.',0,'gateopen'],['','He is out there for a very long time.',0,'gateopen'],[S,'Good.'],['','He follows the cats after that, at a distance. The cats disapprove.',0,'follow'],['','Anus Maximus lies under the arena. He left his belt to whoever came next.',0,'statue']],
  brothers:[['dracenstein','Nothing for nine days. I feel magnificent.'],['frankula','I am hungry again, brother.'],['dracenstein','He says that hunger is strength.'],['frankula','Then I am very strong.']],
};
const Arena={
  // how many he still has, by night. The page only has to be right about the direction
  count(s=G.save){const all=s.herd+bits(s.cats);return s.done?all:[all,Math.round(all*.68),Math.round(all*.23),2][s.night|0]},
  // who still walks behind him: everybody, six, three, and at the end the two whom nobody can take anywhere
  left:()=>G.save.done?99:[99,6,3,1][G.save.night|0],
  fresh(){const c=Save.load(4)||Save.load(3)||Save.load(2)||Save.load(1),p=Save.load(4),s=Object.assign(Save.fresh(),{ch:5,spatter:1,gas:1,weight:1,strays:0,ruined:0,heard:0,night:0});for(const q of SPELLS)s.xp[q.id]=Math.max(EVOLVE[1],c&&c.xp[q.id]||0);
    s.vials=(1<<Math.max(4,c?Math.min(5,bits(c.vials)):4))-1;s.herd=p?p.herd+bits(p.cats):919;return s},
  start(s,fresh){G.time=s.time||0;G.seen=new Set(s.seen||[]);if(fresh)Save.wipe();G.mode='play';UI.show(null);Snd.duck(1);this.load();reset();Descent.beaten=0;G.fade=40;Snd.music(tune('stage'));Save.write();
    if(s.heard)UI.card('Chapter V',LEVEL.name);else opening(V5.open,()=>{s.heard=1;s.night=1;Save.write();UI.card('Chapter V',LEVEL.name)})},
  load(){const d=digDepth(ARENA.seed,ARENA.depth,ARENA);useLevel(d.def,d.tiles);G.hinted={};G.mile=Math.floor(G.save.ruined/25);Object.assign(G.zoneMix,{road:0,sewer:0,lab:0,deep:1});Descent.paint();G.curtain=0},
  reset(){Pass.reset();this.rips=[];this.next=G.t+500;this.rat=0;this.warp=0;this.ride=0},
  check(){const s=G.save,p=G.hero;if(p.ground)for(let i=0;i<2;i++){const c=LEVEL.camps[i];if(s.night===i+1&&Math.abs(p.x-c.x*T)<40&&Math.abs(p.y-c.y*T)<30){p.vx=0;UI.talk(i?V5.three:V5.two,()=>{s.night=i+2;Save.write()});return true}}},
  boss(A){Story.enter(A);if(G.save.night<3)G.save.night=3;const f=makeWherewolf((A.x1-7)*T,A.y*T);f.harmless=1;G.foes=G.foes.filter(q=>!(q.x>A.x0*T-40&&q.x<A.x1*T+40));G.foes.push(f);this.rips=[];this.rattle();UI.talk(V5.meet,()=>{f.harmless=0;G.boss=f;UI.boss(f);Snd.music(tune('boss'))})},
  down(){const s=G.save;s.ruined++;G.bolts.length=0;this.rips=[];UI.boss(null);Snd.music(null);Bark.clear();G.hero.inv=9999;for(const f of G.foes)if(!f.boss&&!f.dead)killFoe(f);
    after(64,()=>Snd.music(tune('stage')));after(120,()=>{UI.talk(V5.end,()=>{s.done=1;s.night=0;Save.write();Snd.play('bell');G.hero.kneel=9999;after(90,()=>{G.curtain=1;Snd.music('omen');UI.card('Elsewhere','');after(110,()=>UI.talk(V5.brothers,()=>{Snd.music('victory');UI.results()}))})})})},

  // ---- every tick
  step(){const p=G.hero;if(p.dead)return;Pass.herd();Pass.mother();Pass.loud();Pass.mutter();Pass.kitten();this.through();this.prowl();this.ripStep();if(Show.is('rider'))this.ride++;else if(!G.cut)this.ride=0;
    if(this.rat>0&&--this.rat%5===0)Snd.tone(rnd(1700,2700),rnd(900,1400),.05,{type:'square',v:.045})},
  rattle(n=46){this.rat=n},
  // a tear has two ends. He walks in at one and out at the other, and so does whatever he throws
  ends(){return LEVEL.tears.flatMap(t=>[[t.a,t.b],[t.b,t.a]])},
  through(){const p=G.hero,E=this.ends(),at=(q,x,y,h)=>Math.abs(x-q[0]*T-8)<11&&y<=q[1]*T+4&&y>q[1]*T-h;const e=!G.arena&&E.find(([a])=>at(a,p.x,p.y,34));
    if(!e)this.warp=0;else if(!this.warp){const[a,b]=e;this.warp=1;for(let i=0;i<8;i++)gas(p.x+rnd(-10,10),p.y-rnd(0,40),.6);p.x=b[0]*T+8;p.y=b[1]*T;p.vy=0;p.inv=Math.max(p.inv,20);Pass.trail=[];for(const f of Pass.line){f.x=p.x;f.y=p.y}G.shots.length=0;Snd.play('tele');G.fade=14;camera(true);if(!G.tearHint){G.tearHint=1;UI.say('He is somewhere else now. So is everything he throws into one.')}}
    for(const b of G.shots)if(!b.warp){const q=E.find(([a])=>at(a,b.x,b.y,84));if(q){b.warp=1;b.x+=(q[1][0]-q[0][0])*T;b.y+=(q[1][1]-q[0][1])*T;b.h=[]}}},
  // ---- the claw. First the rattle, then the tear, then the arm. Enough filth shuts the tear before the arm is through.
  rip(x,y,face,o={}){const r={x,y,face,t:0,warn:44,hold:16,dmg:12,hits:0,...o};this.rips.push(r);this.rattle(r.warn);return r},
  prowl(){const p=G.hero;if(G.cut||G.arena||Pass.calm||G.near>=0||!G.save.night||G.save.done||G.t<this.next||!p.ground||p.x>(LEVEL.arenas.deep.x0-6)*T||this.ends().some(([a])=>Math.abs(p.x-a[0]*T)<90)||LEVEL.camps.some(c=>Math.abs(p.x-c.x*T)<130))return;
    this.next=G.t+520+Math.random()*420;const d=Math.random()<.7?-p.face:p.face,x=p.x+p.vx*20+d*44;if(solidAt(x,p.y-20)||solidAt(x-d*30,p.y-20))return;this.rip(x,p.y,-d);if(!G.ripHint){G.ripHint=1;UI.say(In.touch?'Chains, and no footsteps. Move, or SLING at the tear until it shuts.':'Chains, and no footsteps. Move, or sling at the tear until it shuts.')}},
  ripStep(){const p=G.hero;for(const r of this.rips){r.t++;if(r.show){if(r.t>r.warn+r.hold)r.gone=1;continue}
      if(r.t<r.warn&&!r.safe)for(const b of G.shots)if(!b.dead&&Math.abs(b.x-r.x)<22&&b.y<r.y&&b.y>r.y-84){r.hits+=b.k==='weight'?4:1;b.dead=1;splat(b.x,b.y,4);if(r.hits>=5&&!r.shut){r.shut=1;r.t=r.warn+r.hold;float(r.x,r.y-80,'SHUT','#c8ff5a');Snd.play('stone');orbs(r.x,r.y-44,10)}}
      if(r.t===r.warn){Snd.play('dash');G.shake=Math.max(G.shake,5)}
      if(!r.shut&&r.t>=r.warn&&r.t<r.warn+r.hold){const q=(p.x-r.x)*r.face;if(q>-14&&q<62+p.w/2&&p.y>r.y-58&&p.y-p.h<r.y-14)hurtHero(r.dmg,r.x-r.face*20)}
      if(r.t>r.warn+r.hold+14)r.gone=1}
    G.shots=G.shots.filter(b=>!b.dead);this.rips=this.rips.filter(r=>!r.gone)},
  drawRip(g,x,y,i,flip,a=1){glow(g,x,y-44,54,'rgba(140,255,80,.8)',.45*a+Math.sin(G.t*.3)*.1);spr(g,'ring',i,x,y+8,{flip,a})},
  // ---- the picture
  draw(g){for(const[f,x,y,fl]of LEVEL.set)if(Math.abs(x*T-G.cam.x-G.view/2)<G.view/2+110)spr(g,'ring',f,x*T+8,y*T+2,{flip:!!fl});
    for(const c of LEVEL.camps.concat({x:13,y:LEVEL.sanctums[0].y})){const X=c.x*T+8,Y=c.y*T;if(Math.abs(X-G.cam.x-G.view/2)>G.view/2+90)continue;spr(g,'ring',7,X,Y+2,{sy:1+Math.sin(G.t*.31)*.03});glow(g,X,Y-14,80,'rgba(255,160,60,.75)',.42+Math.sin(G.t*.17+c.x)*.06);if(G.t%11===0)part({c:'#ffb35a',r:.9,x:X+rnd(-7,7),y:Y-22,vx:rnd(-.2,.2),vy:-rnd(.5,1.1),life:34})}
    for(const[a]of this.ends())if(Math.abs(a[0]*T-G.cam.x-G.view/2)<G.view/2+70)this.drawRip(g,a[0]*T+8,a[1]*T-4,2+(G.t>>3)%2,false);
    Pass.draw(g);
    const p=G.hero;if(this.ride&&p){const k=Math.min(1,this.ride/76),x=p.x+(p.x>(LEVEL.w-20)*T?-1:1)*(210-k*140);spr(g,'scat',k<1?12+(this.ride>>3)%6:6,x,p.y+2,{})}
    if(Show.is('follow')){const t=G.cut.age,x=p.x-210+Math.min(t,240)*.3;spr(g,'wolf',17,x,p.y+1,{flip:true,sy:1+Math.sin(t*.12)*.015})}
    for(const r of this.rips){if(r.head)continue;const n=r.t-r.warn,i=n>=0&&n<r.hold&&!r.shut?4:r.t<9||n>r.hold+7?0:r.t<20||n>=r.hold?1:2+(r.t>>2)%2;this.drawRip(g,r.x+(n>=0&&n<r.hold?Math.sin(n*2)*1.5:0),r.y,i,r.face>0)}},
  over(g){Pass.curtain(g);const c=G.cut;if(!c||!c.show)return;const q={statue:[12,1.7],fire:[7,2.6],embers:[8,2.6],collar:[11,3],bowl:[16,2.4],gate:[9,1.35],gateopen:[10,1.35],heap:[6,1.7]}[c.show],dog=c.show==='dog';if(!q&&!dog)return;
    const V=G.view,t=c.age,k=c.held?1:Math.min(1,t/14),X=V/2,Y=166;g.fillStyle=`rgba(4,2,10,${.8*k})`;g.fillRect(0,0,V,VH);glow(g,X,Y-50,140,c.show==='fire'||c.show==='embers'||c.show==='heap'?'rgba(255,170,80,.6)':'rgba(170,190,255,.5)',(c.show==='embers'?.35:.6)*k);
    if(dog)return spr(g,'wolf',16,X,Y,{s:1.5,a:k});spr(g,'ring',q[0],X,Y,{s:q[1]*(.95+.05*k),a:k,sy:c.show==='heap'?1+Math.sin(t*.045)*.012:1});
    if(c.show==='fire'||c.show==='embers'){g.save();g.globalAlpha=k*clamp((t-16)/24,0,1);g.textAlign='center';g.font='700 26px "Grenze Gotisch",serif';const n=(s=>{const o=s.night|0;return c.show==='fire'?this.count({...s,done:0,night:o}):this.count({...s,done:0,night:Math.min(3,o+1)})})(G.save);g.fillStyle='#0a0612';g.fillText(n,X+1,46);g.fillStyle=c.show==='fire'?'#ffd9a0':'#c9b7c9';g.fillText(n,X,45);g.restore()}},
};
// ---- Wherewolf. He is never where he was. Everything he does is said first by the rattle of his collar.
function makeWherewolf(x,y){const A=G.arena,f={k:'wherewolf',name:'WHEREWOLF',boss:1,x,y,w:46,h:54,vx:0,vy:0,face:-1,hp:2900,max:2900,dmg:12,soil:0,soilMax:420,foul:0,flash:0,t:0,st:'stand',ground:true,anim:0,seq:0,phase:1,harmless:0,a:1},floor=y;
  const go=s=>{f.st=s;f.t=0;f.hit=0},X=v=>clamp(v,A.x0*T+30,(A.x1+1)*T-30),q=()=>[1,1,.9,.82][f.phase],back=()=>{f.a=1;f.ghost=0;f.harmless=0;f.y=floor;f.vx=f.vy=0};
  const away=()=>{f.ghost=1;f.harmless=1;f.a=0;Snd.play('tele')};
  f.onFoul=()=>{back();Arena.rips=[];go('sick');Snd.play('roar');mercy(f)};
  f.onDeath=()=>{back();Arena.rips=[];f.ghost=1;go('beaten');Arena.down()};
  const next=()=>{const L=f.phase===1?['run','nowhere','grab','everywhere','run','nowhere']:f.phase===2?['nowhere','run','everywhere','grab','nowhere','run']:['nowhere','everywhere','nowhere','grab','run'];go(L[f.seq++%L.length]);f.n=f.st==='nowhere'?f.phase:0};
  // behind him, wherever that is by now
  const behind=()=>{const p=G.hero,s=-sgn(p.vx||p.face);let x=p.x+s*104;if(x<A.x0*T+34||x>(A.x1+1)*T-34)x=p.x-s*104;return X(x)};
  f.step=()=>{if(f.st==='beaten')return;const p=G.hero,k=q(),turn=()=>f.face=sgn(p.x-f.x);f.anim+=Math.abs(f.vx)/88*4;
    const ph=f.hp<f.max*.33?3:f.hp<f.max*.67?2:1;if(ph>f.phase&&!f.ghost&&!f.foul){f.phase=ph;f.vx=0;go('howl');return}
    switch(f.st){
      case'stand':f.vx*=.7;turn();if(!G.cut&&f.t>26*k)next();return;
      case'howl':f.vx=0;if(f.t===10){Snd.play('roar');G.shake=12}if(f.t===30&&f.phase===2)for(const s of[-1,1]){const o=makeFoe(['lion',0,0]);o.x=X(p.x+s*150);o.y=floor;o.st='walk';o.t=0;G.foes.push(o);for(let i=0;i<6;i++)gas(o.x+rnd(-10,10),o.y-rnd(0,24),.7);Snd.play('tele')}if(f.t>74)go('stand');return;
      // on all fours, straight at him, and one swipe
      case'run':if(f.t<16*k){turn();f.vx=0;return}if(f.t>=16*k&&f.t<18)turn();f.vx=f.face*3.7/k**.5;f.x=X(f.x+f.vx);if(f.t%9===0){Snd.play('step');footfall(f.x,f.y,f.face,4,1)}if((p.x-f.x)*f.face<54||f.t>92){turn();go('swipe')}return;
      case'swipe':{const e=Math.round(24*k);f.vx*=.7;f.x=X(f.x+f.vx);if(f.t===e){Snd.play('dash');f.vx=f.face*3;G.shake=Math.max(G.shake,6);wave(f.x+f.face*34,floor,f.face,3.3)}if(f.t>=e&&f.t<e+9&&(p.x-f.x)*f.face>-12&&(p.x-f.x)*f.face<60&&p.y>f.y-64)hurtHero(17,f.x);if(f.t>e+28)go('stand')}return;
      // NOWHERE TO RUN: he springs, and is gone before he lands. The rattle comes from behind
      case'nowhere':if(f.t<22*k){f.vx=0;turn();return}if(f.t<22*k+13){f.vx=f.face*5;f.x=X(f.x+f.vx);f.y=floor-Math.sin((f.t-22*k)/13*1.57)*26;f.a=1-clamp((f.t-22*k-4)/9,0,1);f.harmless=1;return}
        if(f.a>=0&&!f.ghost)away();if(f.t===Math.round(22*k)+26){f.x=behind();f.y=floor;f.face=sgn(p.x-f.x);f.rip=Arena.rip(f.x,floor,f.face,{warn:Math.round(46*k),hold:12,show:1,head:1,safe:1})}if(f.t>=Math.round(22*k)+26+Math.round(46*k)){back();f.y=floor-16;Snd.play('roar');go('lunge')}return;
      case'lunge':if(f.t===1){f.vx=f.face*5.6;f.vy=-2.4}f.vy+=.2;f.x=X(f.x+f.vx);f.y=Math.min(floor,f.y+f.vy);if(!f.hit&&Math.abs(p.x-f.x)<44&&p.y>f.y-52&&p.y-p.h<f.y){f.hit=1;hurtHero(16,f.x-f.face*30,false,f)}if(f.y>=floor&&f.t>8){f.y=floor;Snd.play('stomp');G.shake=Math.max(G.shake,7);rubble(f.x+f.face*20,floor-4,6);go('land')}return;
      case'land':f.vx*=.86;f.x=X(f.x+f.vx);if(f.t>(f.n>1?14:44*k)){if(f.n>1){f.n--;turn();go('nowhere')}else go('stand')}return;
      // EVERYWHERE AT ONCE: several tears, one after another, and an arm out of each
      case'everywhere':{const n=[0,3,4,6][f.phase],gap=Math.round(30*k);if(f.t<24*k){f.vx=0;turn();return}if(!f.ghost&&f.t<n*gap+80)away();const u=f.t-Math.round(24*k)-10;if(u>=0&&u%gap===0&&u/gap<n){const i=u/gap,d=i%2?1:-1,x=X(p.x+p.vx*22+d*40);Arena.rip(x,floor,x>p.x?-1:1,{warn:Math.round(46*k),hold:14,safe:1})}
        if(u===n*gap+58){f.x=X((A.x0+A.x1+1)*T-p.x);turn();back();f.y=floor;for(let i=0;i<8;i++)gas(f.x+rnd(-16,16),f.y-rnd(0,50),.8);Snd.play('tele');go('winded')}return}
      case'winded':f.vx=0;if(f.t>70*k)go('stand');return;
      // HERE AND GONE: he takes hold, and lets go somewhere else
      case'grab':{const e=Math.round(30*k);if(f.t<e){turn();f.vx=0;if(f.t===2)Arena.rattle(e);return}if(f.t<e+22){f.vx=f.face*3.1;f.x=X(f.x+f.vx);const d=(p.x-f.x)*f.face;if(!f.hit&&d>0&&d<70&&p.y>f.y-66&&!p.inv&&!p.dash){f.hit=1;f.vx=0;hurtHero(15,f.x);if(!p.dead){const to=X((A.x0+A.x1+1)*T-p.x+(p.x>(A.x0+A.x1)*T/2?-60:60));Arena.rip(p.x,floor,f.face,{warn:1,hold:16,show:1,safe:1});p.x=to;p.y=floor-104;p.vx=sgn(p.x-(A.x0+A.x1+1)*T/2)*-3;p.vy=-1;p.hurt=26;Arena.rip(to,floor-74,1,{warn:1,hold:22,show:1,safe:1});Snd.play('tele');G.fade=8}go('throw')}return}if(f.t>e+48)go('stand')}return;
      case'throw':f.vx=0;if(f.t>40)go('stand');return;
      case'sick':f.vx=0;if(f.t%16===0)gas(f.x+f.face*14,f.y-40,.6);if(f.t>112)go('stand');return;
    }};
  f.draw=g=>{for(const r of Arena.rips)if(r.head)Arena.drawRip(g,r.x-r.face*6,r.y,r.t<8?0:r.t<18?1:r.t<r.warn-13?2+(r.t>>2)%2:5,r.face>0);
    if(f.a<=0)return;const k=q(),e=f.t,run=Math.floor(f.anim)%4+1,sh=G.cut&&G.cut.show;
    let i={stand:0,howl:e<10?5:9,run:e<16*k?6:run,swipe:e<24*k?10:11,nowhere:e<22*k?6:7,lunge:7,land:8,everywhere:6,winded:5,grab:e<30*k?10:e<30*k+22?12:0,throw:e<10?12:13,sick:14,beaten:15}[f.st];if(f.st==='beaten'&&(sh==='dog'||f.free||sh&&/gate|follow/.test(sh)))i=16;if(sh==='gateopen')f.free=1;if(f.st==='beaten'&&sh==='follow')return;
    const tell=f.st==='swipe'&&e<24*k||f.st==='nowhere'&&e<22*k||f.st==='grab'&&e<30*k||f.st==='run'&&e<16*k,br=i===0||i===15||i===16?1+Math.sin(G.t*.07)*.014:1;
    spr(g,'wolf',i,f.x+(tell?Math.sin(G.t*1.8)*1.3:0),f.y+1,{flip:f.face>0,sy:br,a:f.a,flash:f.flash>1?'rgba(255,255,255,.6)':tell&&G.t%8<4?'rgba(255,60,60,.34)':null,soil:f.st==='beaten'&&G.cut?0:f.soil/f.soilMax})};
  return f}
