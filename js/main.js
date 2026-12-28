// Boot, world reset, main loop.
const BASE_MAP=map.slice();
// An iPhone Home Screen app reports a page one status bar too short, which left a black strip at one end. The phone's own screen size is the truth there.
function screenSize(){let W=innerWidth,H=innerHeight;document.documentElement.style.height=document.body.style.height='';if(navigator.standalone!==true)return[W,H];
  const a=Math.min(screen.width,screen.height),b=Math.max(screen.width,screen.height),[sw,sh]=H>W?[a,b]:[b,a],dw=sw-W,dh=sh-H;
  if(dw>=0&&dh>=0&&dw+dh>0&&dw+dh<=110&&(!dw||!dh)){W=sw;H=sh;document.documentElement.style.height=document.body.style.height=H+'px'}return[W,H]}
function layout(){if(document.activeElement&&document.activeElement.tagName==='INPUT')return;const[W,H]=screenSize(),s=el('stage');In.rot=In.touch&&H>W*1.05;document.body.classList.toggle('rot',In.rot);
  const w=In.rot?H:W,h=In.rot?W:H;s.style.width=w+'px';s.style.height=h+'px';G.view=clamp(Math.round(VH*w/h),400,680);cv.width=G.view*2;cv.height=VH*2;
  const k=Math.min(w/G.view,h/VH);cv.style.width=G.view*k+'px';cv.style.height=VH*k+'px';s.style.setProperty('--u',Math.min(1.25,Math.max(.8,h/390))*[.86,1,1.16][Opt.size]);if(G.hero)camera(true);if(G.mode==='pause')Pause.fit()}
// Chapters V to VIII bring pictures of their own. They arrive after the title page is up, so nobody waits for them who is not going there
const EXTRA={5:['atlas5','arena'],6:['atlas5','atlas6','city'],7:['atlas5','atlas6','atlas7','lagoon'],8:['atlas5','atlas6','atlas7','atlas8','temple','dawn','tombs']},more=ch=>(EXTRA[ch]||[]).filter(n=>!IMG[n]);
function start(s,fresh){const M=more(s.ch);if(M.length){if(start.busy)return;start.busy=1;const n=el('chnote');if(n)n.textContent='One moment. He is walking there.';loadImages(M,()=>{},()=>new Promise(ok=>setTimeout(ok,2500))).then(()=>{start.busy=0;start(s,fresh)});return}In.clear();G.save=s;UI.ch=s.ch||1;if(s.ch===8)return Temple.start(s,fresh);if(s.ch===7)return Lagoon.start(s,fresh);if(s.ch===6)return City.start(s,fresh);if(s.ch===5)return Arena.start(s,fresh);if(s.ch===4)return Pass.start(s,fresh);if(s.ch===3)return Vespers.start(s,fresh);if(s.ch===2)return startDescent(s,fresh);useLevel(CH1.def,CH1.tiles);Object.assign(G.zoneMix,{road:1,sewer:0,lab:0,deep:0});G.hinted=G.hinted1=G.hinted1||{};G.time=s.time||0;G.seen=new Set(s.seen||[]);if(fresh)Save.wipe();reset();G.mode='play';UI.show(null);Snd.music(tune('stage'));Snd.duck(1);Save.write();
  if(fresh)opening(SCRIPT.open)}
// a first scene waits, three seconds at the most, until its voices are here
function opening(lines,done){let n=0;const go=()=>Snd.has(lines)||++n>30?UI.talk(lines,done):after(6,go);after(30,go)}
function startDescent(s,fresh){G.time=s.time||0;G.seen=new Set(s.seen||[]);if(fresh)Save.wipe();G.mode='play';UI.show(null);Snd.duck(1);Descent.enter();Save.write()}
function reset(){const s=G.save;map.set(BASE_MAP);dirty();LEVEL.walls.forEach((w,i)=>{if(s.walls>>i&1)breakWall(i,true)});timers.length=0;
  Object.assign(G,{stop:0,froze:-99,shots:[],parts:[],puddles:[],arena:null,boss:null,reck:null,rain:null,shake:0,flash:0,hinted:G.hinted||{}});G.bolts.length=0;G.decals.length=0;G.motes.length=0;G.lens.length=0;G.gibs.length=0;G.gush.length=0;G.tides.length=0;G.mono=null;G.sup=null;G.cut=null;UI.full=null;Bark.clear();for(const a of LEVEL.ambush||[])a.done=0;el('talk').hidden=true;document.body.classList.remove('cut');UI.boss(null);UI.caption('');UI.say('');In.clear();
  G.hero=makeHero(s);G.lastCp=s.cp;G.foes=crowd(LEVEL.enemies).map(e=>makeFoe(e));
  G.movers=LEVEL.movers.map(m=>({...m,x0:m.x*T+m.w*8,x:m.x*T+m.w*8,y:m.y*T,w:m.w*T,rx:m.dx*T,dx:0}));
  G.snuffed=0;G.items=[];LEVEL.cats.forEach((c,i)=>{if(!(s.cats>>i&1)&&!(LEVEL.temple&&!c.dawn!==!s.dawn))G.items.push({k:'cat',i,f:c.f,ice:c.ice||0,shy:c.shy||0,x:c.x*T+8,y:c.y*T,t:i*40})});LEVEL.vials.forEach((v,j)=>{const i=v.id??j;if(!(s.vials>>i&1))G.items.push({k:'vial',i,x:v.x*T+8,y:v.y*T,t:0})});
  LEVEL.relics.forEach(r=>{if(!s[r.id])G.items.push({k:'relic',id:r.id,f:r.f,x:r.x*T+8,y:r.y*T-(r.ped?32:8),t:0})});if(LEVEL.id===1&&s.boss1&&!s.weight)G.items.push({k:'relic',id:'weight',f:13,x:206*T,y:40*T-6,t:0});
  for(const[x,y]of LEVEL.urns)G.items.push({k:'urn',x:x*T+8,y:y*T,t:0});if(LEVEL.snow)Pass.reset();if(LEVEL.ring)Arena.reset();if(LEVEL.city)City.reset();if(LEVEL.lag)Lagoon.reset();if(LEVEL.temple)Temple.reset();camera(true)}
function respawn(){Snd.duck(1);reset();if(Descent.beaten&&LEVEL.arenas.deep)setGates(LEVEL.arenas.deep,0);Snd.want=null;Snd.music(LEVEL.temple?Temple.song():tune('stage'))}
function breakUrn(u){u.gone=1;rubble(u.x,u.y-10,7);Snd.play('stone');if(Math.random()<.62)G.items.push({k:'heart',x:u.x,y:u.y-12,vy:-2.6,t:0});else G.items.push({k:'bile',x:u.x,y:u.y-12,vy:-2.6,t:0})}
const RELIC={spatter:['Spatter','A wide, short curse. What it leaves on the floor slows the dead.'],gas:['The Scarab of Becoming','Every spell he knows takes its next form.'],weight:['The Great Weight','Slow. Heavy. Cracked stone will not hold against it.']};
function itemStep(){const p=G.hero;let ch=false;if(p.hug)p.hug--;for(const u of G.items){u.t++;if(u.gone){ch=true;continue}
    if(u.k==='heart'||u.k==='bile'){u.vy=Math.min((u.vy||0)+.2,4);u.y+=u.vy;if(solidAt(u.x,u.y+7)||tile(Math.floor(u.x/T),Math.floor((u.y+7)/T))===2&&u.vy>0){u.y=Math.floor((u.y+7)/T)*T-7;u.vy=0}if(u.t>620)u.gone=1}
    if((u.k==='heart'&&p.hp<p.max||u.k==='bile'&&p.bile<Gift.tank())&&!p.dead&&u.t>14){const dx=p.x-u.x,dy=p.y-22-u.y,d=Math.hypot(dx,dy);if(d<72&&d>1){u.vy=0;u.x+=dx/d*2.6;u.y+=dy/d*2.6}} // what he needs comes to him
    if(p.dead||u.k==='urn'||u.k==='cat7'||u.ice>0||u.shy)continue;const c=u.k==='cat'?12:u.k==='relic'?14:10;if(Math.abs(p.x-u.x)>p.w/2+c||u.y<p.y-p.h-14||u.y-24>p.y)continue;
    u.gone=1;const s=G.save;
    if(u.k==='heart'){p.hp=Math.min(p.max,p.hp+15);Snd.play('pick');float(u.x,u.y-10,'+15','#ff8a9a')}
    if(u.k==='bile'){p.bile=Gift.tank();Snd.play('pick');float(u.x,u.y-10,'Bile','#c8ff7a')}
    if(u.k==='cat'){s.cats|=1<<u.i;p.hp=Math.min(p.max,p.hp+40);p.kneel=34;p.vx=0;const nm=Cat.of(u.i);if(nm.black)p.hug=54;if(!u.freed)Snd.meow(nm.m,1.25,nm.r);Snd.play('bell');if(s.ch===2)s.strays++;Ledger.meet(nm.n);if(nm===LOUIS&&Cat.alone())Ledger.meet('Abby');Bark.say([[S,nm.say||nm.n+'.',nm.v]],u.freed?8:Math.min(70,MEOWS[nm.m][1]*42));float(u.x,u.y-30,`${nm.n}. ${s.ch===2?s.strays+' so far':bits(s.cats)+' of '+(s.ch>=3?6:7)}`);for(let i=0;i<8;i++)part({c:'#ffe08a',r:1.6,x:u.x,y:u.y-10,vx:rnd(-1.6,1.6),vy:rnd(-2.6,-.6),g:.06,life:40});Save.write()}
    if(u.k==='vial'){s.vials|=1<<u.i;p.max+=CFG.vialHp;p.hp=p.max;Snd.play('relic');UI.say('Heart vial. He can take more of this now.');Save.write()}
    if(u.k==='relic'){s[u.id]=1;if(u.id==='gas')for(const q of spells()){const lv=form(q.id);if(lv<2)s.xp[q.id]=EVOLVE[lv+1]}const L=spells(),i=L.findIndex(q=>q.id===u.id);if(i>0){p.spell=i;p.act=u.id}p.bile=Gift.tank();Snd.play('relic');blast(u.x,u.y-10,60);const r=RELIC[u.id];float(p.x,p.y-60,r[0],'#c8ff7a');const how=u.id==='gas'?'':L.length>2?(In.touch?' Tap SWAP to change which one is ready.':' Q or E changes which one is ready.'):(In.touch?' It has its own button, above SLING. It costs bile.':' U or V throws it. It costs bile.');UI.say(r[0]+'. '+r[1]+how);Save.write()}
  }if(ch)G.items=G.items.filter(u=>!u.gone)}
function sanctumStep(){const p=G.hero;G.near=-1;if(p.dead||G.arena)return;LEVEL.sanctums.forEach((q,i)=>{if(Math.abs(p.x-q.x*T-8)<20&&Math.abs(p.y-q.y*T)<6){G.near=i;G.save.huts=Pause.huts()|1<<i;if(G.lastCp!==i||p.hp<p.max&&!q.used){q.used=1;G.lastCp=i;G.save.cp=i;p.hp=p.max;p.spared=0;p.bile=Gift.tank();Snd.play('save');const ok=Save.write();UI.say(ok?'Sanctum. He is relieved. Progress saved.':'Sanctum. This browser blocks saving, so use a save code from the pause menu.');for(let k=0;k<10;k++)part({c:'#9dff7a',r:1.6,x:q.x*T+8+rnd(-14,14),y:q.y*T-rnd(0,60),vy:-.7,life:50})}}else q.used=0})}
function tick(){if(G.stop>0){G.stop--;stepParts();return}G.t++;const p=G.hero;if(!G.cut&&!p.dead)G.time+=1/60;In.tick();timerStep();UI.talkStep();Bark.step();if(G.fade)G.fade--;
  if(G.reck){reckStep();if(G.reck&&G.reck.t<196){stepParts();if(G.shake)G.shake*=.9;return}}
  for(const m of G.movers){const o=m.x;m.x=m.x0+m.rx*(.5-.5*Math.cos(G.t/m.p*6.283));m.dx=m.x-o}
  heroStep();superStep();if(G.mode!=='play'||G.hero!==p)return;shotStep();foeStep();boltStep();itemStep();stepParts();gibStep();moteStep();sanctumStep();if(LEVEL.id>1)Descent.step();if(LEVEL.dark)Vespers.weather();if(LEVEL.snow)Pass.step();if(LEVEL.ring)Arena.step();if(LEVEL.city)City.step();if(LEVEL.lag)Lagoon.step();if(LEVEL.temple)Temple.step();
  for(const q of G.puddles)q.t--;G.puddles=G.puddles.filter(q=>q.t>0);
  Story.check();if(G.hero!==p)return;camera();if(G.shake>.3)G.shake*=.88;else G.shake=0;if(G.flash)G.flash--;
  const z=zoneAt(p.x,p.y-20);for(const k of['sewer','lab','deep'])G.zoneMix[k]=clamp(G.zoneMix[k]+(z===k?.05:-.05),0,1);G.zoneMix.road=G.zoneMix.sewer>=1||G.zoneMix.lab>=1||G.zoneMix.deep>=1?0:1;
  const c=G.cam;if(G.t%12===0)for(let y=Math.floor(c.y/T/8);y*8*T<c.y+VH;y++)for(let x=Math.floor(c.x/T/8);x*8*T<c.x+G.view;x++)if(y<8)G.seen.add(y*50+x);
  if(G.t%30===0&&!G.cut)LEVEL.hints.forEach((h,i)=>{if(G.hinted[i])return;const[a,b,d,e]=h.r,x=p.x/T,y=p.y/T;if(x>=a&&x<=d&&y>=b&&y<=e){if(LEVEL.id===1&&i===5&&G.save.walls&1)return;G.hinted[i]=1;UI.say(In.touch?h.touch:h.key);if(h.tell)UI.read(h.tell)}})}
function draw(){const g=cx,c=G.cam;g.setTransform(2,0,0,2,0,0);g.imageSmoothingEnabled=true;drawBack(g);
  const sh=G.shake*Opt.shake,sx=sh?rnd(-1,1)*sh*.6:0,sy=sh?rnd(-1,1)*sh*.5:0;g.save();g.translate(-Math.round(c.x*2)/2+sx,-Math.round(c.y*2)/2+sy);
  for(const[f,x,y,fl]of LEVEL.decor){const X=x*T+8;if(X<c.x-80||X>c.x+G.view+80||y*T<c.y-10||y*T>c.y+VH+110)continue;spr(g,'prop',f,X,y*T+2,{flip:!!fl,a:f===4||f===5?.88:1})}
  LEVEL.sanctums.forEach((q,i)=>{const X=q.x*T+8;if(X<c.x-60||X>c.x+G.view+60)return;if(G.near===i)glow(g,X,q.y*T-40,80,'rgba(90,255,70,.6)',.5);spr(g,'prop',G.near===i?1:0,X,q.y*T+2)});
  if(LEVEL.exit){const e=LEVEL.exit,X=(e.x0+e.x1)/2*T;if(Math.abs(X-c.x-G.view/2)<G.view/2+120){glow(g,X,e.y*T+34,95,'rgba(130,255,80,.7)',.55+Math.sin(G.t*.05)*.12);if(G.t%9===0&&G.mode==='play')gas(X+rnd(-26,26),e.y*T+rnd(10,40),.7)}}
  if(LEVEL.id===1&&224*T>c.x-100&&224*T<c.x+G.view+100&&!G.arena&&G.save.boss1)spr(g,'prop',3,225*T,40*T+2,{a:.5});
  if(LEVEL.id===1&&(!G.save.done||G.items.some(u=>u.k==='cat7'))){const X=333*T,out=G.items.some(u=>u.k==='cat7');if(X>c.x-60&&X<c.x+G.view+60){if(!out){spr(g,'calico',7,X-6,22*T-4,{s:.86});g.save();g.beginPath();g.rect(X-60,22*T-80,62,90);g.clip();spr(g,'scene',10,X,22*T+1,{s:.44});g.restore()}else spr(g,'scene',10,X,22*T+1,{s:.44})}}
  drawTiles(g);if(LEVEL.snow)Pass.draw(g);if(LEVEL.ring)Arena.draw(g);if(LEVEL.city)City.draw(g);if(LEVEL.lag)Lagoon.draw(g);if(LEVEL.temple)Temple.draw(g);
  for(const m of G.movers){if(m.boat||m.raft)continue;if(m.ice){Pass.ice(g,m);continue}if(m.link){spr(g,'town',15,m.x,m.y+4,{mid:1,rot:1.57,s:1.25});continue}g.save();g.beginPath();g.rect(m.x-m.w/2,m.y,m.w,8);g.clip();g.drawImage(IMG.stone,m.x-m.w/2,m.y,64,64);g.restore();g.fillStyle='#d8f0a0';g.fillRect(m.x-m.w/2,m.y,m.w,1.5);g.fillStyle='#07060d';g.fillRect(m.x-m.w/2,m.y+7,m.w,1.5);glow(g,m.x,m.y+12,18,'rgba(130,255,80,.7)',.5)}
  drawDecals(g);
  for(const q of G.puddles)spr(g,'fx',10,q.x,q.y+3,{a:Math.min(1,q.t/60)});
  for(const u of G.items){if(!onScreen(u,40))continue;const b=Math.sin(u.t*.06)*3;
    if(u.k==='urn')spr(g,'prop',11,u.x,u.y+1);else if(u.k==='cat7')spr(g,u.t<70?'mix':'calico',u.t<70?6:7,u.x,u.y+1,{flip:G.hero.x>u.x,sy:1+Math.sin(u.t*.07)*.02});else if(u.k==='cat'&&(LEVEL.snow||u.shy||u.come)&&Pass.cat(g,u))continue;else if(u.k==='cat')Cat.idle(g,Cat.of(u.i),u.x,u.y+1,u.t,{flip:G.hero.x>u.x});
    else if(u.k==='vial'){glow(g,u.x,u.y-16+b,26,'rgba(255,40,70,.7)',.6);spr(g,'prop',15,u.x,u.y-4+b)}
    else if(u.k==='relic'){if(u.id==='gas')spr(g,'prop',12,u.x,u.y+34);glow(g,u.x,u.y-14+b,40,'rgba(140,255,90,.7)',.6);spr(g,'prop',u.f,u.x,u.y+b)}
    else if(u.k==='heart')spr(g,'prop',15,u.x,u.y+6,{s:.55,a:u.t>520&&u.t%8<4?.3:1});else{glow(g,u.x,u.y,12,'rgba(170,255,80,.9)',.9);spr(g,'fx',0,u.x,u.y,{mid:1,s:.8})}}
  if(G.reck){const r=G.reck;g.fillStyle=`rgba(3,1,10,${Math.min(.72,r.t*.03)*(r.t>320?(345-r.t)/25:1)})`;g.fillRect(c.x-20,c.y-20,G.view+40,VH+40)}
  for(const f of G.foes)if(!f.boss)drawFoe(g,f);for(const f of G.foes)if(f.boss)drawFoe(g,f);drawBolts(g);
  if(G.hero){if(G.reck&&G.reck.t>70){const a=Math.min(1,(G.reck.t-70)/30)*(G.reck.t>320?(345-G.reck.t)/25:1);spr(g,'fx',7,G.hero.x,G.hero.y-26,{mid:1,s:1.9*(.7+a*.3),a:Math.max(0,a)*.85,rot:G.reck.t*.012,add:1})}drawHero(g)}
  if(G.reck&&G.reck.t<196){const r=G.reck,w=r.who||G.hero,k=Math.min(1,r.t/50),e=1-(1-k)**3,ty=w.y-(w.h||40)*.86,tx2=w.x+(w.face||1)*(w.boss?8:4);const fx=tx2+Math.sin(r.t*.35)*60*(1-e)+(1-e)*120,fy=ty-(1-e)*70+Math.cos(r.t*.5)*20*(1-e);spr(g,'fx',k<1?12+(r.t>>1)%2:13,fx,fy,{mid:1,s:1.5})}
  drawShots(g);drawSupers(g);Show.world(g);
  if(G.rain)for(const d of G.rain){rope(g,[0,1,2,3,4,5].map(i=>[d.x-d.vx*i*.8+Math.sin(G.t*.5+i+d.r)*i*.5,d.y-d.vy*i*.8]),d.big?15:8);spr(g,'fx',d.i===0?1:d.i,d.x,d.y,{mid:1,rot:d.r,s:d.big?1.7:1.6})}
  drawGibs(g);drawParts(g);drawMotes(g);
  for(const[f,x,y]of LEVEL.decor)if(f===2&&Math.abs(x*T-c.x-G.view/2)<G.view/2+70)glow(g,x*T+8,y*T-72,46,'rgba(255,170,70,.75)',.42+Math.sin(G.t*.13+x)*.05);
  g.restore();if(LEVEL.dark)drawDark(g);if(LEVEL.snow)Pass.over(g);if(LEVEL.ring)Arena.over(g);if(LEVEL.city)City.over(g);if(LEVEL.lag)Lagoon.over(g);if(LEVEL.temple)Temple.over(g);drawLight(g);drawLens(g);Show.over(g);if(G.flash){g.fillStyle=`rgba(190,10,30,${G.flash*.055})`;g.fillRect(0,0,G.view,VH)}
  if(G.fade){g.fillStyle=`rgba(4,2,10,${Math.min(1,G.fade/30)})`;g.fillRect(0,0,G.view,VH)}
  if(G.hero&&G.hero.dead>42){g.fillStyle=`rgba(4,2,10,${Math.min(1,(G.hero.dead-42)/34)})`;g.fillRect(0,0,G.view,VH)}}
let last=0,acc=0;
function loop(n){requestAnimationFrame(loop);const d=Math.min(100,n-last);last=n;if(G.mode==='pause'){Pause.frame();return}if(G.mode!=='play'||G.manual)return;acc+=d;let k=0;while(acc>=1000/60&&k<5){tick();acc-=1000/60;k++;if(G.mode!=='play')break}if(k===5)acc=0;if(G.hero){draw();UI.hud()}}
(async()=>{if(window.lost)return; // a script is missing, and index.html is already fetching the page again
  In.bindTouch();wire();document.body.classList.toggle('touch',In.touch);layout();addEventListener('resize',layout);addEventListener('orientationchange',()=>setTimeout(layout,250));
  // L must be there before play. Portraits and scene pictures come after, and the game does without any that never arrive
  const L=['atlas','stone','sky','aqueduct','sewer','lab','log','guts','porcelain','atlas2','dusk','ui/drips','ui/splat','ui/print','gore','atlas3','pass','atlas4'],M=['face_slinger','face_frankula','face_dracenstein','face_countess','face_meow','face_snowman','face_dook','title_descent','face_scatman','face_creature','face_mummie','face_deuce','face_snowman_soft','face_snowman_relief','face_countess_horror','face_countess_peace','face_meow_worse','face_meow_asleep'];let n=0;
  const late=Promise.all(M.map(m=>loadImage(m,6).catch(()=>{})));await loadImages(L,()=>{n++;el('bar').style.width=n/L.length*100+'%'},()=>new Promise(ok=>{const o=el('loading'),m=el('loadmsg'),t=m.textContent;m.textContent='The signal dropped. Tap to try again.';o.addEventListener('click',()=>{m.textContent=t;ok()},{once:true})}));await Promise.race([late,new Promise(r=>setTimeout(r,5000))]);window.booted=1;
  for(const[id,s,i]of[['caticon','prop',8]])UI.icon(el(id),s,i);let ch=1;try{ch=+localStorage.getItem('turdslinger.last')||1}catch(e){}await Promise.race([Snd.load('title.mp3'),new Promise(r=>setTimeout(r,4000))]);UI.opening();[5,6,7,8].reduce((q,c)=>q.then(()=>loadImages(more(c),()=>{},()=>new Promise(ok=>setTimeout(ok,20000)))),Promise.resolve());requestAnimationFrame(loop);setInterval(()=>Snd.watch(),2000);Snd.rest(ch).catch(()=>{})})();
