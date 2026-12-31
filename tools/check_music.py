"""Is there ever silence where a song should be? Opens the real title page the way a phone does (slow line, slow processor), picks a chapter,
starts it, stands there, and measures what comes out of the music channel four times a second. Lists every hole longer than a second and a half.
Run: python3 tools/check_music.py [seconds] [chapters...]   or   python3 tools/check_music.py boss [chapters...]  (the talk before each boss, the fight, and the whole ending)
Level X is silent on purpose when he has to take his hands off (part 4 of the fight) and in the dark after the ledger is closed."""
import subprocess,sys,time,os
from playwright.sync_api import sync_playwright
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));PORT='8367'
srv=subprocess.Popen([sys.executable,'-m','http.server',PORT,'-d',ROOT],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7)
BOSS=sys.argv[1:2]==['boss'];SECS=175 if BOSS else int(sys.argv[1]) if len(sys.argv)>1 else 130;CH=list(map(int,sys.argv[2:])) or list(range(1,11))
TAP="""()=>{const c=Snd.ctx,a=c.createAnalyser();a.fftSize=2048;Snd.mv.connect(a);const d=new Float32Array(2048);window.M=[];window.M0=performance.now();
 setInterval(()=>{a.getFloatTimeDomainData(d);let s=0;for(const x of d)s+=x*x;if(G.hero&&G.mode==='play'){G.hero.inv=99;G.hero.hp=G.hero.max}M.push([+((performance.now()-M0)/1000).toFixed(2),Math.sqrt(s/2048),Snd.want||'',Snd.mus?Snd.mus.id:'',G.mode+(G.cut?' scene':''),+Snd.mg.gain.value.toFixed(2)])},250)}"""
FIGHT="""ch=>{const F={1:()=>Object.assign(Save.fresh(),{cp:3,boss1:1,gas:1,spatter:1,weight:1}),2:()=>Object.assign(Descent.fresh(7),{depth:3,told:3,spatter:1,gas:1}),3:()=>Vespers.fresh(),4:()=>Pass.fresh(),5:()=>Object.assign(Arena.fresh(),{night:3}),6:()=>City.fresh(),7:()=>Object.assign(Lagoon.fresh(),{tomb:1}),8:()=>Object.assign(Temple.fresh(),{home:1}),9:()=>Object.assign(House.fresh(),{wolf:1,last:1,doors:3}),10:()=>Object.assign(Last.fresh(),{open:1,wet:1,cp:4,part:3})};
 if(G.cut)UI.endTalk();const s=Object.assign(F[ch](),ch>2?{heard:1,mid:1,cp:2,rider:1}:{});start(s);const a=ch===1?LEVEL.arenas.drac:LEVEL.arenas.deep;G.hero.x=(a.trigger+1)*16;G.hero.y=a.y*16;camera(true);let n=0;
 setInterval(()=>{const f=G.boss;if(!G.arena&&!G.cut&&!f&&G.mode==='play'&&!G.save.done&&!G.save.dawn&&!n){G.hero.x=(a.trigger+1)*16;G.hero.y=a.y*16}if(f&&!f.dead&&!G.cut&&G.mode==='play'&&++n===10){for(const q of G.foes)if(q.boss){q.phase=3;q.hp=0;q.open=1}try{(f.onDeath||(()=>{}))()}catch(e){M.push(['ERR'+e])}}},1000)}"""
bad=0
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--autoplay-policy=no-user-gesture-required'])
  for i in range(0,len(CH),3):
   G=[]
   for ch in CH[i:i+3]:
    g=b.new_context(viewport={'width':844,'height':390},has_touch=True,is_mobile=True).new_page();c=g.context.new_cdp_session(g);c.send('Network.enable');c.send('Network.emulateNetworkConditions',{'offline':False,'latency':70,'downloadThroughput':1.2e6,'uploadThroughput':4e5})
    g.goto(f'http://localhost:{PORT}/');g.wait_for_selector('#loading.ready',timeout=120000);g.tap('#loading.ready');g.wait_for_selector('#loading',state='hidden');g.wait_for_function('Snd.ctx');g.evaluate(TAP);g.wait_for_timeout(1500);g.tap(f'[data-ch="{ch}"]');g.wait_for_timeout(900);g.evaluate("M.push(['NEW'])");g.tap('#new');g.wait_for_function("G.mode==='play'",timeout=90000);BOSS and g.evaluate(FIGHT,ch);G.append((ch,g))
   time.sleep(SECS)
   for ch,g in G:
    M=g.evaluate('M');k=next(j for j,m in enumerate(M) if m[0]=='NEW');[print('  ',m) for m in M if str(m[0]).startswith('ERR')];M=[m for m in M if len(m)>1];t0=M[k][0] if k<len(M) else 0;holes=[];s=None
    for m in M:
     q=m[1]<.004
     if q and s is None: s=m
     if not q and s is not None:
      if m[0]-s[0]>1.5: holes.append((s,m))
      s=None
    if s is not None and M[-1][0]-s[0]>1.5: holes.append((s,M[-1]))
    print(f'CHAPTER {ch}: started at {t0:.0f}s, songs',' > '.join(dict.fromkeys(m[3] for m in M if m[3])),'| ok' if not holes else '','| ended in',M[-1][4])
    for a,z in holes: bad+=1;print(f'   SILENT {a[0]-t0:.1f}s to {z[0]-t0:.1f}s after the start: wanted "{a[2]}", playing "{a[3]}", {a[4]}, level {a[5]}')
    g.context.close()
 print('BAD total',bad)
finally: srv.kill()
