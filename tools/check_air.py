"""Who hangs in the air? Walks Levels V to X with a jumpy bot that often stops, and lists everybody who stays off the ground without moving.
Fliers and swimmers are listed too: read the names. SCATMAN must never be in the list. Run: python3 tools/check_air.py [levels]"""
import subprocess,sys,time,os
from playwright.sync_api import sync_playwright
srv=subprocess.Popen([sys.executable,'-m','http.server','8366','-d',os.path.dirname(os.path.dirname(os.path.abspath(__file__)))],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7)
J="""([ch,mins])=>{const A={5:()=>Arena.fresh(),6:()=>City.fresh(),7:()=>Lagoon.fresh(),8:()=>Temple.fresh(),9:()=>House.fresh(),10:()=>Last.fresh()};G.manual=1;
 const sup=(x,y)=>{if(G.movers.some(m=>Math.abs(x-m.x)<m.w/2+8&&Math.abs(y-m.y)<8))return true;for(let d=-6;d<=9;d+=3)for(const u of[-8,0,8]){const t=tile(Math.floor((x+u)/16),Math.floor((y+d)/16));if(hard(t)||t===2)return true}return false};
 const S={},out={};const see=(n,x,y,o)=>{const q=S[n]||(S[n]={y,k:0});if(Math.abs(q.y-y)<.6&&!sup(x,y)&&!(o&&o.water)){q.k++;if(q.k>20){const w=out[n]||(out[n]={ticks:0,ex:[]});w.ticks++;if(w.ex.length<4&&q.k===21)w.ex.push([Math.round(x/16),(y/16).toFixed(1),o&&o.st,G.t])}}else q.k=0;q.y=y};
 let R=7;const r=()=>(R=(R*16807)%2147483647)/2147483647;Bark.say=()=>{};
 const s=A[ch]();s.heard=1;start(s,true);G.manual=1;while(G.cut)UI.endTalk();let t=0,lx=0,stuck=0,rest=0,dir=1;
 while(t++<3600*mins&&G.mode==='play'){const p=G.hero;p.hp=p.max;p.bile=80;if(G.cut){if(t%40===0)UI.endTalk()}
  if(G.boss){break}if(ch===10&&(Last.ride||Last.up)){tick();continue}
  if(rest>0){rest--;In.stick={x:0,y:0};In.held.fire=false;In.held.jump=false}else{In.stick={x:dir,y:0};In.held.fire=(t%200)<90;if((p.wall&&p.ground)||r()<.02){In.edge.jump=7;In.held.jump=true}if(p.vy>=0)In.held.jump=false;if(!p.ground&&p.vy>1&&p.air&&r()<.05)In.edge.jump=7;if(r()<.008)rest=60+r()*90|0;if(Math.abs(p.x-lx)<.2)stuck++;else stuck=0;lx=p.x;if(stuck>200){p.y-=70;p.x+=20;stuck=0}}
  tick();if(p.dead)continue;
  if(ch===10)see('SCATMAN Deuce Lee '+Duo.st,Duo.x,Duo.y,{});if(ch>5&&!Ally.off&&Ally.st!=='in'&&Ally.st!=='out')see('SCATMAN '+Ally.st,Ally.x,Ally.y,{st:Ally.st,water:ch===7&&LEVEL.lag});
  Pass.line.forEach((f,i)=>see('cat'+i,f.x,f.y));for(const f of G.foes)if(!f.dead&&!f.ghost&&onScreen(f,60)){f.id9??=(window.I9=(window.I9||0)+1);see(f.k+(f.fly?' (flies)':'')+' '+f.st+' #'+0*f.id9,f.x,f.y,{st:f.st})}
 }
 return [out,t,Math.round(G.hero.x/16),!!G.boss]}"""
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);g=b.new_page(viewport={'width':844,'height':390});g.on('pageerror',lambda e:print('ERR',e));g.goto('http://localhost:8366/');g.wait_for_selector('#loading.ready',timeout=60000);g.click('#loading');g.wait_for_selector('#loading',state='hidden');g.wait_for_function('!more(5).length&&!more(6).length&&!more(7).length&&!more(8).length&&!more(9).length&&!more(10).length')
  bad=0
  for ch in map(int,sys.argv[1:] or [5,6,7,8,9,10]):
   r=g.evaluate(J,[ch,3]);print('== chapter',ch,r[1:]);[print('  ',k,v) for k,v in r[0].items()];bad+=sum(k.startswith('SCATMAN') for k in r[0])
  print('BAD: SCATMAN hangs in the air' if bad else 'ok, SCATMAN always lands');bad and sys.exit(1)
finally: srv.kill()
