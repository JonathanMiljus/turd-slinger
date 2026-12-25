"""Automated playtest. Needs: pip install playwright, and Chrome (set CHROME=/path if not found).
python3 tools/check.py   proves every cat, vial, relic, checkpoint and boss is reachable, then a bot fights both bosses.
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
     heroStep();if(H.hp<9999||H.y>58*16){bad=true;break}}
   if(bad||!H.ground)return null;return{x:H.x,y:H.y}}
 function flood(gas,x0,y0,wallsOpen){G.save.gas=gas;map.set(BASE_MAP);if(wallsOpen)LEVEL.walls.forEach((w,i)=>breakWall(i,true));
   const key=p=>Math.floor(p.x/8)+','+Math.round(p.y/4),seen=new Map(),Q=[{x:x0*16+8,y:y0*16}];seen.set(key(Q[0]),Q[0]);
   const K=['walk'];const J=['j:0:0:0','j:0:0:18','j:0:20:0'].concat(1?['j:24:0:0','j:34:0:0','j:26:0:30','j:30:0:44','j:26:46:0','j:20:0:16']:[]);
   while(Q.length){const p=Q.pop();for(const d of[-1,1])for(const k of[...K,...J])for(const ph of (k==='walk'?[0]:near(p)?[0,40,80,120,160,200]:[0])){const q=run(p,[d,k],ph);if(q){const kk=key(q);if(!seen.has(kk)){seen.set(kk,q);Q.push(q)}}}
     for(const m of[[0,'drop'],[0,'wait']]){const q=run(p,m,0);if(q){const kk=key(q);if(!seen.has(kk)){seen.set(kk,q);Q.push(q)}}}}
   return[...seen.values()]}
 const near=p=>G.movers.some(m=>Math.abs(p.x-m.x0)<200&&Math.abs(p.y-m.y)<130);
 const T2={cat1:[40,30],cat2:[76,26],cat3:[74,55],cat4:[111,40],cat5:[245,24],cat6:[281,34],vial1:[103,26],vial2:[287,34],gas:[159,55],spatter:[92,55],cp1:[87,55],cp2:[174,40],cp3:[291,22],frank:[206,40],lab1:[231,40],lab2:[246,40],drac:[318,22],mid275:[273,22]};
 const chk=S=>Object.keys(T2).filter(k=>S.some(p=>Math.abs(p.x/16-T2[k][0]-.5)<1.6&&Math.abs(p.y/16-T2[k][1])<1.2)).join(' ');
 const o={};o.start=chk(flood(0,7,40,false));o.gas_from_relic=chk(flood(1,159,55,false));o.all_from_cp2=chk(flood(1,174,40,true));o.back_from_lower=chk(flood(1,281,34,true));o.nogas_shaft_up=chk(flood(0,97,55,false));return o}"""
BOSS=r"""()=>{
 G.manual=1;const out=[];
 function bot(f,p){In.held.fire=true;const d=f?f.x-p.x:0;let x=0;
   if(!f){return}
   const th=G.bolts.find(b=>b.k==='wave'&&Math.abs(b.x-p.x)<46&&(p.x-b.x)*b.vx>0)||G.bolts.find(b=>b.k==='orb'&&Math.hypot(b.x-p.x,b.y-p.y+20)<44)||(f.st==='charge'&&Math.abs(d)<80&&(-d)*f.vx>0);
   const bl=G.bolts.find(b=>b.k==='bolt'&&Math.abs(b.x-p.x)<30&&b.t>10&&b.t<b.tell+12);
   if(Math.abs(d)<130)x=-sgn(d);else if(Math.abs(d)>210)x=sgn(d);if(bl)x=p.x>=bl.x?1:-1;
   if(p.x<(G.arena.x0+3)*16&&x<0||p.x>(G.arena.x1-2)*16&&x>0){x=0;if(Math.abs(d)<70)x=sgn(d)}
   In.stick={x:(x===0&&Math.abs(d)>1&&p.face!==sgn(d))?sgn(d)*.4:x,y:0};
   if(x&&p.face!==sgn(d)&&!bl&&G.t%50<16)In.stick.x=sgn(d)*.5;
   if(th&&Math.random()<.35){if(p.ground)In.edge.jump=7;else In.edge.dash=7;In.held.jump=true}else if(p.vy>=0)In.held.jump=false;
   if(p.rage>=(G.save.botWait?100:50))In.edge.reckon=7;
   if(p.bile>70&&G.t%200<30){const L=spells();p.spell=G.save.weight&&Math.abs(d)<150?2:Math.min(1,L.length-1)}else if(G.t%60===0)p.spell=0}
 for(const which of['frank','drac'])for(let n=0;n<8;n++){
   const s=Save.fresh();Object.assign(s,{cp:which==='frank'?2:3,gas:1,spatter:1,weight:which==='drac'?1:0,boss1:which==='drac'?1:0,vials:1,xp:which==='frank'?{sling:200,spatter:130,weight:0}:{sling:430,spatter:200,weight:130}});start(s);G.manual=1;G.save.botWait=n%2;
   const a=LEVEL.arenas[which];G.hero.x=(a.trigger-1)*16;G.hero.y=a.y*16;In.stick={x:1,y:0};let t=0,fight=0,min=999,phases=[];
   while(t++<60*400){if(G.cut){G.cut.age=20;UI.endTalk();continue}if(!G.arena)In.stick={x:1,y:0};else{const f=G.foes.find(f=>f.k==='dracenstein'&&f.hp>0&&f.st!=='sat')||G.foes.find(f=>f.boss&&f.hp>0);if(f&&f.hp>0)fight++;bot(f&&f.hp>0?f:null,G.hero)}
     tick();if(!phases.includes(G.boss&&G.boss.phase))phases.push(G.boss&&G.boss.phase);min=Math.min(min,G.hero.hp);if(G.hero.dead||G.mode==='results'||which==='frank'&&G.save.boss1)break}
   out.push([which,G.hero.dead?'DEAD':G.mode==='results'||G.save.boss1?'WIN':'TIMEOUT',Math.round(fight/60)+'s',Math.round(G.hero.hp),G.boss?Math.round(G.boss.hp):0,G.mode,G.save.cats])}
 return out}"""
srv=subprocess.Popen([sys.executable,'-m','http.server','8124','-d',ROOT],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.8);ok=True
try:
  with sync_playwright() as p:
    exe=os.environ.get('CHROME') or next((x for x in('/usr/bin/google-chrome','/Applications/Google Chrome.app/Contents/MacOS/Google Chrome') if os.path.exists(x)),None)
    b=p.chromium.launch(executable_path=exe,args=['--no-sandbox'])
    def page():
      g=b.new_page(viewport={'width':844,'height':390});g.on('pageerror',lambda e:print('PAGE ERROR',e));g.goto('http://localhost:8124/');g.wait_for_selector('#title:not([hidden])');return g
    r=page().evaluate(REACH);need=set('cat1 cat2 cat3 cat4 cat5 cat6 vial1 vial2 gas spatter cp1 cp2 cp3 frank lab2 drac'.split())
    miss=need-set(r['all_from_cp2'].split());early=set(r['start'].split())&{'cp3','lab2','drac','cat3','cat5','cat6','vial2'}
    ok&=not miss and not early;print('REACH','ok' if not miss else f'cannot reach {miss}','| gating','ok' if not early else f'{early} open too early')
    for w in page().evaluate(BOSS): print('BOSS',*w[:4])
finally: srv.kill()
sys.exit(0 if ok else 1)
