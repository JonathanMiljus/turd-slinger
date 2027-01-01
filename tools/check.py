"""Automated playtest. Needs: pip install playwright, and Chrome (set CHROME=/path if not found).
python3 tools/check.py [N]   proves everything in Chapter I is reachable, then the same for N seeds (default 3) of each depth 1 to 16, then the fixed halls of Chapters III, IV and V, then a bot fights the bosses.
Run it after changing js/level1.js, js/hero.js, js/config.js or js/bosses.js."""
import subprocess,time,os,sys
from playwright.sync_api import sync_playwright
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
REACH=r"""()=>{
 start(Save.fresh(),true);G.manual=1;timers.length=0;G.cut=null;Story.check=()=>{};const H=G.hero;
 const base=JSON.parse(JSON.stringify(H));
 function run(start,mac,ph,abil){Object.assign(H,base,start,{vx:0,vy:0,ground:true,inv:0,hp:9999,max:9999,air:0,coy:6,dead:0,dash:0,dashCd:0,hurt:0,dropT:0});G.t=ph;G.foes=[];G.items=[];G.puddles=[];G.arena=null;
   In.held={};In.edge={};const [d,kind]=mac;let bad=false;
   for(let f=0;f<150;f++){G.t++;for(const m of G.movers){const o=m.x;m.x=m.x0+m.rx*(.5-.5*Math.cos(G.t/m.p*6.283));m.dx=m.x-o}
     for(const k in In.edge)if(In.edge[k]>0)In.edge[k]--;
     In.x=d;In.y=0;
     if(kind==='walk'){if(f>=8)In.x=0;if(f>14&&H.ground)break}
     else if(kind==='wait'){In.x=0;if(f>40)break}
     else if(kind==='drop'){In.y=1;if(f===0){In.edge.jump=7;In.held.jump=true}if(f>12)In.y=0;if(f>6&&H.ground)break;if(f<6)In.x=0}
     else{const [,j2,dash,steer]=kind.split(':').map((v,i)=>i?+v:v);if(f===0){In.edge.jump=7;In.held.jump=true}if(f===20)In.held.jump=false;if(j2&&f===j2){In.edge.jump=7;In.held.jump=true}if(dash&&f===dash)In.edge.dash=7;if(steer&&f<steer)In.x=0;if(f>4&&H.ground)break}
     heroStep();if(H.hp<9999||H.y>(LH-2)*16){bad=true;break}}
   if(bad||!H.ground)return null;return{x:H.x,y:H.y}}
 function flood(gas,x0,y0,wallsOpen){G.save.gas=gas;map.set(BASE_MAP);if(wallsOpen)LEVEL.walls.forEach((w,i)=>breakWall(i,true));
   const key=p=>Math.floor(p.x/8)+','+Math.round(p.y/4),seen=new Map(),Q=[{x:x0*16+8,y:y0*16}];seen.set(key(Q[0]),Q[0]);
   const K=['walk'];const J=['j:0:0:0','j:0:0:18','j:0:20:0'].concat(1?['j:24:0:0','j:34:0:0','j:26:0:30','j:30:0:44','j:26:46:0','j:20:0:16']:[]);
   while(Q.length){const p=Q.pop();for(const d of[-1,1])for(const k of[...K,...J])for(const ph of (k==='walk'?[0]:near(p)?[0,40,80,120,160,200]:[0])){const q=run(p,[d,k],ph);if(q){const kk=key(q);if(!seen.has(kk)){seen.set(kk,q);Q.push(q)}}}
     for(const m of[[0,'drop'],[0,'wait']]){const q=run(p,m,0);if(q){const kk=key(q);if(!seen.has(kk)){seen.set(kk,q);Q.push(q)}}}}
   return[...seen.values()]}
 const near=p=>G.movers.some(m=>Math.abs(p.x-m.x0)<200&&Math.abs(p.y-m.y)<130);
 const T2={cat1:[40,70],cat2:[143,23],cat3:[274,95],cat4:[436,101],cat5:[707,64],cat6:[743,74],vial1:[303,66],vial2:[749,74],vial3:[206,80],vial4:[563,91],gas:[357,95],spatter:[292,95],top:[108,38],deck:[188,38],end:[240,38],cp1:[287,95],cis:[374,118],shaft:[472,118],out:[507,80],cp2:[634,80],cp3:[753,62],frank:[668,80],lab1:[693,80],lab2:[708,80],waste:[842,98],bell:[855,69],high:[905,40],drac:[934,40]};
 const chk=S=>Object.keys(T2).filter(k=>S.some(p=>Math.abs(p.x/16-T2[k][0]-.5)<1.6&&Math.abs(p.y/16-T2[k][1])<1.2)).join(' ');
 const o={};o.start=chk(flood(0,7,80,false));o.all_from_cp2=chk(flood(1,7,80,true));return o}"""
# the descent: walk every generated hall with the real jump physics and prove the way down, both strays, the vial and the relics can be reached
DEPTHS=r"""([seed,depth])=>{
 if(depth===99){HOUSE.seed=seed;G.save=Object.assign(House.fresh(),{wolf:1,mid:1,last:1,doors:3});House.load()}else if(depth===88){TEMPLE.seed=seed;G.save=Object.assign(Temple.fresh(),{mid:1,home:1});Temple.load()}else if(depth===77){LAGOON.seed=seed;G.save=Lagoon.fresh();Lagoon.load()}else if(depth===66){CITY.seed=seed;G.save=City.fresh();City.load()}else if(depth===55){ARENA.seed=seed;G.save=Arena.fresh();Arena.load()}else if(depth===44){PASS.seed=seed;G.save=Pass.fresh();Pass.load()}else if(depth===33){VESPERS.seed=seed;G.save=Vespers.fresh();Vespers.load()}else{G.save=Descent.fresh(seed);G.save.depth=depth;G.save.gas=1;G.save.weight=1;Descent.load()}reset();G.mode='x';G.manual=1;timers.length=0;G.cut=null;map.set(BASE_MAP);
 if(depth>3)LEVEL.walls.forEach((w,i)=>breakWall(i,true));if(LEVEL.arenas.deep)setGates(LEVEL.arenas.deep,0);dirty=()=>{};if(LEVEL.still)G.movers=G.movers.concat(LEVEL.still.map(q=>({ice:1,x:q.step[0]*T,x0:q.step[0]*T,y:q.step[1]*T,w:38,rx:0,p:1,dx:0}))); // a frozen shot in each patch of still air
 const H=G.hero,base=JSON.parse(JSON.stringify(H)),e=LEVEL.exit,q0=LEVEL.sanctums[0];let out=null;G.foes=[];G.items=[];
 const near=p=>G.movers.some(m=>Math.abs(p.x-m.x0-m.rx/2)<m.rx/2+90&&Math.abs(p.y-m.y)<130);
 function run(s,d,j2,j3,hold,drop,ph){Object.assign(H,base,s,{vx:0,vy:0,ground:true,inv:0,hp:9999,max:9999,air:0,coy:6,dead:0,dash:0,dashCd:0,hurt:0,dropT:0});G.t=ph;In.held={};In.edge={};
   for(let f=0;f<170;f++){G.t++;for(const m of G.movers){const o=m.x;m.x=m.x0+m.rx*(.5-.5*Math.cos(G.t/m.p*6.283));m.dx=m.x-o}for(const k in In.edge)if(In.edge[k]>0)In.edge[k]--;
     In.stick=null;In.x=f<hold?0:d;In.y=0;
     if(drop){In.y=f<12?1:0;if(f===0)In.edge.jump=7;if(f<6)In.x=0;if(f>6&&H.ground)break}
     else if(j2<0){if(f>=(d?8:36))In.x=0;if(f>(d?12:36)&&H.ground)break}
     else{if(f===0||f===j2){In.edge.jump=7;In.held.jump=true}if(f===20&&j2!==20)In.held.jump=false;if(j3&&f===j3)In.edge.dash=7;if(f>4&&H.ground)break}
     heroStep();if(e&&H.x>e.x0*16&&H.x<e.x1*16&&H.y>(e.y+3)*16){out=1;return null}if(H.hp<9999)return null}
   return H.ground?{x:H.x,y:H.y}:null}
 const key=p=>Math.floor(p.x/8)+','+Math.round(p.y/4),A={x:q0.x*16+30,y:q0.y*16},seen=new Map([[key(A),A]]),Q=[A];const add=q=>{if(q){const k=key(q);if(!seen.has(k)){seen.set(k,q);Q.push(q)}}};
 const M=[[-1,0,0],[0,0,0],[0,0,18],[24,0,0],[34,0,0],[24,0,28],[28,44,0]];
 const TE=(LEVEL.tears||[]).flatMap(t=>[[t.a,t.b],[t.b,t.a]]); // walking into a tear is walking out of the other end
 while(Q.length){const p=Q.pop();for(const[a,b]of TE)if(Math.abs(p.x-a[0]*16-8)<24&&Math.abs(p.y-a[1]*16)<6)add({x:b[0]*16+8,y:b[1]*16});const P=near(p)?[0,35,70,105,140,175,210]:[0];for(const d of[-1,1])for(const m of M)for(const ph of P)add(run(p,d,m[0],m[1],m[2],0,ph));add(run(p,0,0,0,0,1,0));add(run(p,0,-1,0,0,0,0));for(const d of[-1,1])add(run(p,d,0,0,0,1,0))}
 const S=[...seen.values()],at=(x,y)=>S.some(p=>Math.abs(p.x/16-x-.5)<1.8&&Math.abs(p.y/16-y)<1.4),miss=[];if(!e){out=at(LEVEL.arenas.deep.x0+20,LEVEL.arenas.deep.y);if(LEVEL.cats.length!==6)miss.push('cats '+LEVEL.cats.length)}if(!out)miss.push('EXIT, stuck at x='+Math.round(Math.max(...S.map(p=>p.x))/16));
 for(const k of['cats','vials','relics','sanctums'])for(const c of LEVEL[k])if(!at(c.x,c.y))miss.push(k+'@'+c.x+','+c.y);if(LEVEL.w>LW-2)miss.push('too wide '+LEVEL.w);if(!LEVEL.sanctums[1])miss.push('no middle sanctum');
 return[miss,LEVEL.w,LEVEL.enemies.length,LEVEL.cats.length,LEVEL.rule||'']}"""
BOSS=r"""()=>{
 G.manual=1;const out=[];
 function bot(f,p){In.held.fire=true;const d=f?f.x-p.x:0;let x=0;
   if(!f){return}
   const th=G.bolts.find(b=>b.k==='wave'&&Math.abs(b.x-p.x)<46&&(p.x-b.x)*b.vx>0)||G.bolts.find(b=>(b.k==='frost'||b.k==='snowball')&&Math.hypot(b.x-p.x,b.y-p.y+20)<46)||G.bolts.find(b=>b.k==='orb'&&Math.hypot(b.x-p.x,b.y-p.y+20)<44)||(f.st==='charge'&&Math.abs(d)<80&&(-d)*f.vx>0);
   const bl=G.bolts.find(b=>b.k==='bolt'&&Math.abs(b.x-p.x)<30&&b.t>10&&b.t<b.tell+12)||G.bolts.find(b=>b.k==='icicle'&&Math.abs(b.x-p.x)<22);
   if(Math.abs(d)<130)x=-sgn(d);else if(Math.abs(d)>210)x=sgn(d);if(bl)x=p.x>=bl.x?1:-1;
   if(p.x<(G.arena.x0+3)*16&&x<0||p.x>(G.arena.x1-2)*16&&x>0){x=0;if(Math.abs(d)<70)x=sgn(d)}
   In.stick={x:(x===0&&Math.abs(d)>1&&p.face!==sgn(d))?sgn(d)*.4:x,y:0};
   if(x&&p.face!==sgn(d)&&!bl&&G.t%50<16)In.stick.x=sgn(d)*.5;
   if(th&&Math.random()<.35){if(p.ground)In.edge.jump=7;else In.edge.dash=7;In.held.jump=true}else if(p.vy>=0)In.held.jump=false;
   if(p.rage>=(G.save.botWait?100:50))In.edge.reckon=7;if(LEVEL.id>5&&Ally.ch>=100)In.edge.ally=7;
   const L=spells();In.held.cast=p.bile>70&&G.t%200<30&&L.length>1;if(In.held.cast)p.spell=G.save.weight&&Math.abs(d)<150?L.length-1:1}
 for(const which of['frank','drac'])for(let n=0;n<8;n++){
   const s=Save.fresh();Object.assign(s,{diff:window.DF??1,cp:which==='frank'?2:3,gas:1,spatter:1,weight:which==='drac'?1:0,boss1:which==='drac'?1:0,vials:1,xp:{sling:600,spatter:600,weight:which==='drac'?600:0},up:which==='drac'?1+(n&1):0});start(s);G.manual=1;G.save.botWait=n%2;
   const a=LEVEL.arenas[which];G.hero.x=(a.trigger-1)*16;G.hero.y=a.y*16;In.stick={x:1,y:0};let t=0,fight=0,min=999,phases=[];
   while(t++<60*400){if(G.cut){G.cut.age=20;UI.endTalk();continue}if(!G.arena)In.stick={x:1,y:0};else{const f=G.foes.find(f=>f.k==='dracenstein'&&f.hp>0&&f.st!=='sat')||G.foes.find(f=>f.boss&&f.hp>0);if(f&&f.hp>0)fight++;bot(f&&f.hp>0?f:null,G.hero)}
     tick();if(!phases.includes(G.boss&&G.boss.phase))phases.push(G.boss&&G.boss.phase);min=Math.min(min,G.hero.hp);if(G.hero.dead||G.mode==='results'||which==='frank'&&G.save.boss1)break}
   out.push([which,G.hero.dead?'DEAD':G.mode==='results'||G.save.boss1?'WIN':'TIMEOUT',Math.round(fight/60)+'s',Math.round(G.hero.hp),G.boss?Math.round(G.boss.hp):0,G.mode,G.save.cats])}
 return out}"""
DEEP=r"""()=>{
 const UPS_T=(d,n)=>{const k=d/11|0;let u=0;for(let i=0;i<k;i++)u|=((i*7+n*3)%2+1)<<2*i;return u}; // a different build in every run
 G.manual=1;const out=[];
 BOT
 for(const[d,mode]of[[3,'boss'],[6,'boss'],[9,'boss'],[12,'boss'],[15,'boss'],[24,'boss'],[2,'ambush'],[5,'ambush'],[8,'ambush'],[14,'ambush'],[33,'boss'],[33,'ambush'],[44,'boss'],[44,'ambush'],[55,'boss'],[55,'ambush'],[66,'boss'],[66,'ambush'],[77,'boss'],[88,'boss'],[99,'boss']])for(let n=0;n<3;n++){
   const fx=d>30,s=d===99?Object.assign(House.fresh(),{wolf:1,last:1,doors:3}):d===88?Object.assign(Temple.fresh(),{home:1}):d===77?Object.assign(Lagoon.fresh(),{tomb:1}):d===66?City.fresh():d===55?Arena.fresh():d===44?Pass.fresh():d===33?Vespers.fresh():Descent.fresh(100+n*7);if(fx)Object.assign(s,{heard:1,mid:1,rider:1,night:3,vials:7,xp:{sling:5200,spatter:5200,weight:5200},up:UPS_T(d,n)});else Object.assign(s,{depth:d,told:d,spatter:1,gas:1,weight:d>3?1:0,vials:(1<<Math.min(5,d>>1))-1,xp:d<12?{sling:600,spatter:600,weight:600}:{sling:5200,spatter:5200,weight:5200},up:(n&1?5:10)|(d>3?n&1?16:32:0)});s.diff=window.DF??1;start(s);G.manual=1;
   const a=mode==='boss'?LEVEL.arenas.deep:LEVEL.ambush[0];G.hero.x=(a.trigger-1)*16;G.hero.y=a.y*16;let t=0,fight=0,won=false;
   while(t++<60*300){if(G.cut){G.cut.age=20;UI.endTalk();continue}if(!G.arena){if(fight){won=mode==='boss'?(fx?s.done||s.dawn:s.met===d):a.done;if(won)break}In.stick={x:1,y:0}}else{fight++;const L=G.foes.filter(f=>f.hp>0&&!f.dead&&!f.ghost&&f.st!=='sat');L.sort((p,q)=>Math.abs(p.x-G.hero.x)-Math.abs(q.x-G.hero.x));const f=G.boss&&G.boss.hp>0?G.boss:L[0];if(f&&f.fly&&G.t%40<20)In.stick={x:.4*sgn(f.x-G.hero.x),y:-1},In.held.fire=true;else bot(f||null,G.hero)}
     tick();if(G.hero.dead)break;if(fx&&mode==='boss'&&(s.done||s.dawn)){won=true;break}}
   out.push([mode+(d===99?' in the House':d===88?' in the Tombs':d===77?' in the Lagoon':d===66?' in the City':d===55?' in the Arena':d===44?' in the Pass':d===33?' in Vespers':' at depth '+d),G.hero.dead?'DEAD':won?'WIN':'STUCK',Math.round(fight/60)+'s',Math.round(G.hero.hp)+'/'+G.hero.max,'boss left '+(G.boss?Math.round(G.boss.hp):0)])}
 return out}"""
# every named cat has a name read aloud, a picture and a meow of its own, and every voice id in a scene or a bark exists. Lines nobody speaks yet are counted
CATS=r"""()=>{const bad=[],L=[MEOW,...Object.values(CATS).flat(),SNOWBALL],M={},N={};
 for(const c of L){if(N[c.n])bad.push('two cats called '+c.n);N[c.n]=1;for(const k of['sit','own','sleep'])if(!FRAMES[c.s]||c[k]>=0&&!FRAMES[c.s][c[k]])bad.push(c.n+' has no picture: '+k);const w=c.m+(c.r||1);if(!MEOWS[c.m])bad.push(c.n+' has no meow');if(M[w])bad.push(c.n+' and '+M[w]+' share a meow');M[w]=c.n;if(!c.l)bad.push(c.n+' has no line');if(c.v&&!VOICES[c.v])bad.push(c.n+': name not recorded '+c.v)}
 let mute=0;const seen=o=>{if(!Array.isArray(o)){if(o&&typeof o==='object')Object.values(o).forEach(seen);return}if(o.length>1&&typeof o[0]==='string'&&typeof o[1]==='string'&&!/[ .]/.test(o[0])&&/ /.test(o[1])){if(!UI.voiceOf(o))mute++}else o.forEach(seen)};
 for(const s of[typeof SCRIPT!=='undefined'&&SCRIPT,typeof TALES!=='undefined'&&TALES,typeof V3!=='undefined'&&V3,typeof V4!=='undefined'&&V4,V5])seen(s);
 return{bad,cats:L.length,silent_scene_lines:mute}}"""
DEEP=DEEP.replace(' BOT',BOSS[BOSS.index(' function bot'):BOSS.index(' for(const which')])
# the fights are played AND drawn: a drawing error hides everyone who is drawn after it (Frankula and the hero vanished that way until version 26), and nobody in a fight may go missing
DRAWN=r"""()=>{G.manual=1;const bad={};
 BOT
 let log=[];const real=spr;spr=(g,sh,i,x,y,o={})=>{log.push([sh,x,y,o.a??1]);return real(g,sh,i,x,y,o)};const note=k=>bad[k]=(bad[k]||0)+1;
 for(const[mk,arena,trig]of[[()=>Object.assign(Save.fresh(),{cp:2,gas:1,spatter:1,xp:{sling:200,spatter:130,weight:0}}),()=>LEVEL.arenas.frank],[()=>Object.assign(Save.fresh(),{cp:3,boss1:1,gas:1,spatter:1,weight:1,xp:{sling:430,spatter:200,weight:130}}),()=>LEVEL.arenas.drac],[()=>Object.assign(Descent.fresh(7),{depth:12,told:12,spatter:1,gas:1,weight:1}),()=>LEVEL.arenas.deep],[()=>Object.assign(Vespers.fresh(),{heard:1,mid:1}),()=>LEVEL.arenas.deep],[()=>Object.assign(Pass.fresh(),{heard:1,mid:1,rider:1}),()=>LEVEL.arenas.deep],[()=>Object.assign(Arena.fresh(),{heard:1,night:3}),()=>LEVEL.arenas.deep],[()=>Object.assign(City.fresh(),{heard:1,mid:1}),()=>LEVEL.arenas.deep],[()=>Object.assign(Lagoon.fresh(),{heard:1,mid:1,tomb:1}),()=>LEVEL.arenas.deep],[()=>Object.assign(Temple.fresh(),{heard:1,home:1,mid:1}),()=>LEVEL.arenas.deep],[()=>Object.assign(House.fresh(),{heard:1,wolf:1,mid:1,last:1,doors:3}),()=>LEVEL.arenas.deep]]){
  start(mk());G.manual=1;const a=arena();G.hero.x=(a.trigger-1)*16;G.hero.y=a.y*16;for(let t=0;t<60*45;t++){if(G.cut){G.cut.age=20;UI.endTalk();continue}if(!G.arena)In.stick={x:1,y:0};else bot(G.foes.find(f=>f.k==='dracenstein'&&f.hp>0)||G.foes.find(f=>f.boss&&f.hp>0)||null,G.hero);
   tick();if(G.mode!=='play'||G.save.dawn)break;G.hero.hp=G.hero.max;if(t%2)continue;log=[];try{draw()}catch(e){note('drawing failed: '+e.message)}if(!G.arena)continue;
   for(const f of[G.hero,...G.foes.filter(f=>f.boss&&f.hp>0&&f.st&&!f.ghost&&!(f.k==='creature'&&f.st==='dive')&&!['fade','in','mist','nowhere'].includes(f.st))])if(!log.some(l=>l[0]!=='fx'&&Math.abs(l[1]-f.x)<16&&Math.abs(l[2]-f.y)<(f.k==='creature'?/up|dive|grip/.test(f.st)?118:f.st==='sick'?118:46:20)&&l[3]>.3))note((f.k||'the hero')+' not drawn, '+(f.st||''));
   const C=G.foes.find(f=>f.k==='creature'&&f.hp>0),d=C&&log.find(l=>l[0]==='creature'||l[0]==='overflow');if(d){if(window.LY!=null&&Math.abs(d[2]-LY)>26)note('creature jumps, '+C.st);window.LY=d[2]}else window.LY=null}}
 spr=real;return bad}"""
DRAWN=DRAWN.replace(' BOT',BOSS[BOSS.index(' function bot'):BOSS.index(' for(const which')])
srv=subprocess.Popen([sys.executable,'-m','http.server','8124','-d',ROOT],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.8);ok=True
try:
  with sync_playwright() as p:
    # a real finger on the real button
    exe=os.environ.get('CHROME') or next((x for x in('/usr/bin/google-chrome','/Applications/Google Chrome.app/Contents/MacOS/Google Chrome') if os.path.exists(x)),None)
    b=p.chromium.launch(executable_path=exe,args=['--no-sandbox'])
    last=[]
    def page(): # one at a time: a page keeps its unpacked music, and a dozen of them fill the memory
      while last: last.pop().close()
      g=b.new_page(viewport={'width':844,'height':390});g.on('pageerror',lambda e:print('PAGE ERROR',e,getattr(e,'stack','')[:300]));g.goto('http://localhost:8124/');g.click('#loading.ready');g.wait_for_selector('#loading',state='hidden');g.wait_for_function('!more(5).length&&!more(6).length&&!more(7).length&&!more(8).length&&!more(9).length&&!more(10).length');last.append(g);return g
    c=b.new_context(viewport={'width':844,'height':390},has_touch=True,is_mobile=True);t=c.new_page();t.goto('http://localhost:8124/');t.tap('#loading.ready');t.wait_for_selector('#loading',state='hidden');t.evaluate("start(Save.fresh())");t.wait_for_timeout(500);t.tap('#pausebtn');t.wait_for_timeout(200);m1=t.evaluate('G.mode');t.tap('#resume');t.wait_for_timeout(1700);m2=t.evaluate('G.mode');ok&=m1=='pause' and m2=='play';print('PAUSE','ok' if m1=='pause' and m2=='play' else (m1,m2));c.close()
    # the ledger: every page opens, and the plumbing works from every outhouse to every other
    v=page().evaluate("""()=>{const bad=[];start(Object.assign(Save.fresh(),{cp:3,gas:1,spatter:1,weight:1,boss1:1}));G.manual=1;timers.length=0;if(G.cut)UI.endTalk();for(let k=0;k<400;k++)G.seen.add(k);
      for(const t of['map','spells','ledger','cats','options','controls']){UI.pause();Pause.go(t);Pause.frame();if(G.mode!=='pause')bad.push(t);UI.resume(true)}
      LEVEL.sanctums.forEach((q,i)=>{G.foes=[];UI.pause();Pause.pick=i;if(!Pause.why()){Pause.flush();for(let k=0;k<40;k++)tick();if(G.save.cp!==i||Math.abs(G.hero.x-q.x*T)>60||Math.abs(G.hero.y-q.y*T)>8)bad.push('outhouse '+i)}else UI.resume(true)});return bad}""")
    ok&=not v;print('LEDGER','ok' if not v else v)
    # every line a character speaks in a scene has a recording, and the file is there
    # scenes: ten seconds of mashing never cuts a voice off, and Skip still ends a scene line by line
    v=page().evaluate("""()=>{const bad=[];start(Save.fresh());G.manual=1;timers.length=0;UI.heard.clear();UI.talk(SCRIPT.drac);let cut=0,line=0;for(let i=0;i<600&&G.cut;i++){const c=G.cut;if(c.i!==line){line=c.i}const need=c.min,a=c.age,at=c.i;UI.key('fire');if(G.cut&&G.cut.i!==at&&a<need)cut++;tick()}if(cut)bad.push('a tap cut a line off');
      if(G.cut)UI.endTalk();UI.heard.clear();UI.talk(SCRIPT.drac);let n=0;while(G.cut&&n++<40){for(let i=0;i<13;i++)tick();UI.skip()}if(n!==SCRIPT.drac.length)bad.push('skip took '+n+' presses for '+SCRIPT.drac.length+' lines');return bad}""")
    ok&=not v;print('SCENES','ok' if not v else v)
    v=page().evaluate(CATS);ok&=not v['bad'] and not v['silent_scene_lines'];print('CATS',f"ok, {v['cats']} of them, each with its own name, picture and meow" if not v['bad'] else v['bad'],'| scene lines with no voice yet:',v['silent_scene_lines'])
    v=page().evaluate("""()=>{const C=['slinger','frankula','dracenstein','countess','snowman','dook','voice','scatman','creature','mummie','deuce'],bad=[],ids=new Set(Object.keys(VOICES));let n=0;
      const walk=(o,seen)=>{if(!o||typeof o!=='object'||seen.has(o))return;seen.add(o);if(Array.isArray(o)&&C.includes(o[0])&&typeof o[1]==='string'){n++;const v=UI.voiceOf(o);if(!v)bad.push(o[0]+': '+o[1]);else if(!v.startsWith('vo_'))ids.add(v);return}for(const k of Object.values(o))walk(k,seen)};
      const S=new Set();for(const o of [SCRIPT,TALES,CHATTER,V3,V4,V5,V6,V7,V8,V9,V10])walk(o,S);return [n,bad,[...ids]]}""")
    lost=[i for i in v[2] if not os.path.exists(f'{ROOT}/assets/say/{i}.mp3')];ok&=not v[1] and not lost and v[0]>100;print('VOICES',f'ok, all {v[0]} scene lines speak' if not v[1] and not lost else ('silent:',v[1],'missing files:',lost))
    v=page().evaluate(DRAWN);ok&=not v;print('DRAWN','ok, nobody goes missing in a fight' if not v else v)
    r=page().evaluate(REACH);need=set('cat1 cat2 cat3 cat4 cat5 cat6 vial1 vial2 vial3 vial4 gas spatter top deck end cp1 cis shaft out cp2 cp3 frank lab2 waste bell high drac'.split())
    miss=need-set(r['all_from_cp2'].split());early=set(r['start'].split())&{'cp3','lab2','drac','waste','high','cat3','cat5','cat6','vial2'}
    ok&=not miss and not early;print('REACH','ok' if not miss else f'cannot reach {miss}','| gating','ok' if not early else f'{early} open too early')
    N=int(sys.argv[1]) if len(sys.argv)>1 else 3;g=page();bad=0;t0=time.time()
    for d in range(1,17):
      for s in range(N):
        r=g.evaluate(DEPTHS,[s*2741+d,d])
        if r[0]: bad+=1;print('DEPTH',d,'seed',s*2741+d,r)
    r=g.evaluate(DEPTHS,[int(g.evaluate('VESPERS.seed')),33]);ok&=not r[0];print('VESPERS','ok, every stray and the Countess reachable' if not r[0] else r)
    r=g.evaluate(DEPTHS,[int(g.evaluate('PASS.seed')),44]);ok&=not r[0];print('THE PASS','ok, every stray, the kitten and the King reachable' if not r[0] else r)
    r=g.evaluate(DEPTHS,[int(g.evaluate('LAGOON.seed')),77]);ok&=not r[0];print('THE LAGOON','ok, every stray, the tomb and the far shore reachable without the boat' if not r[0] else r)
    r=g.evaluate(DEPTHS,[int(g.evaluate('HOUSE.seed')),99]);ok&=not r[0];print('THE HOUSE','ok, every stray, the stairs and the Constipator reachable' if not r[0] else r)
    r=g.evaluate(DEPTHS,[int(g.evaluate('TEMPLE.seed')),88]);ok&=not r[0];print('THE TEMPLE','ok, every stray, the stairs and his mother reachable' if not r[0] else r)
    r=g.evaluate(DEPTHS,[int(g.evaluate('CITY.seed')),66]);ok&=not r[0];print('THE CITY','ok, every alley cat and the square reachable' if not r[0] else r)
    r=g.evaluate(DEPTHS,[int(g.evaluate('ARENA.seed')),55]);ok&=not r[0];print('THE ARENA','ok, every stray, both ends of every tear and the wolf reachable' if not r[0] else r)
    ok&=not bad;print('DESCENT',f'{16*N-bad} of {16*N} generated depths can be finished, every stray and relic reachable' if not bad else f'{bad} bad',f'({time.time()-t0:.0f}s)')
    # difficulty: codes carry it, a kill gives exactly its orbs, a miss gives none, and the crowd never stands in stone or spikes
    v=page().evaluate("""()=>{const bad=[];for(const mk of[()=>Object.assign(Save.fresh(),{cp:1,cats:3}),()=>Object.assign(Descent.fresh(77),{depth:9}),()=>Vespers.fresh(),()=>Object.assign(Pass.fresh(),{cats:21,rider:1}),()=>Object.assign(Arena.fresh(),{cats:37,night:2}),()=>Object.assign(Last.fresh(),{herd:1067,cp:4,part:3,open:1,wet:1})])for(let d=0;d<3;d++)for(let k=0;k<60;k++){const s=mk();s.diff=d;s.deaths=k;G.save=s;G.time=k*40;const q=Save.parse(Save.code());if(!q||q.diff!==d||q.deaths!==k)bad.push('code '+d+' '+k)}
      if((Save.parse('YALAES-GKE25C')||{}).cats!==5)bad.push('a code from before difficulty no longer loads');
      for(const k in ORBS)for(const foul of[0,1]){start(Save.fresh());G.manual=1;timers.length=0;G.cut=null;G.foes=[];CFG.bileRegen=0;G.hero.bile=0;const f=makeFoe([k,14,80]);G.foes.push(f);f.foul=foul*200;f.st='walk';harm(f,999);for(let i=0;i<220;i++)tick();if(G.hero.bile!==ORBS[k]*(1+foul))bad.push(k+' gave '+G.hero.bile)}
      G.hero.bile=0;surface({x:200,y:1279,vx:3,vy:4},1);for(let i=0;i<200;i++)tick();if(G.hero.bile)bad.push('a miss gave bile');
      for(let d=1;d<17;d++)for(let s=0;s<4;s++){start(Object.assign(Descent.fresh(s*911+d),{depth:d,told:d,diff:2}));for(const e of crowd(LEVEL.enemies).slice(LEVEL.enemies.length)){const t=tile(e[1],e[2]-1);if(hard(t)||t>3)bad.push('crowd at '+e)}}return bad.slice(0,8)}""")
    import re,json
    H=open(ROOT+'/index.html').read();vs=set(re.findall(r'\?v=(\d+)',H))
    if vs!={str(json.load(open(ROOT+'/version.json'))['v'])}:v.append('version.json does not match the ?v= numbers in index.html')
    ok&=not v;print('DIFFICULTY AND ORBS','ok' if not v else v)
    for df,name in((0,'easy'),(1,'medium'),(2,'hard')):
      for tag,js in(('BOSS',BOSS),('DEEP',DEEP)):
        g=page();g.evaluate(f'window.DF={df}');W=g.evaluate(js);ok&=all(w[1]!='STUCK' for w in W);by={}
        for w in W: by.setdefault(w[0],[]).append(w)
        for k,L in by.items(): print(tag,name.ljust(6),k.ljust(20),f"won {sum(w[1]=='WIN' for w in L)} of {len(L)}",'fight',L[0][2],'health left',L[0][3])
finally: srv.kill()
sys.exit(0 if ok else 1)
