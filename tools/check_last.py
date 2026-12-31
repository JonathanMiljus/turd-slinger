"""Level X from the first step to the credits. A bot plays all of it with ordinary inputs on all three difficulties, every frame drawn, then real fingers test the moment
where he has to take his hands off (js/last.js, stop()): any push empties the bar, a thumb that only rests on the glass does not, and letting go fills it.
Run: python3 tools/check_last.py [rounds]"""
import subprocess,sys,time,os
from playwright.sync_api import sync_playwright
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
srv=subprocess.Popen([sys.executable,'-m','http.server','8377','-d',ROOT],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7)
# one run. Deaths are allowed: he starts again where the game puts him. Returns where he spent his time, where he died, and what was never drawn
RUN=r"""([diff,seed])=>{G.manual=1;let R=seed*7919+13;Math.random=()=>(R=(R*16807)%2147483647)/2147483647;Snd.line=async()=>1.2;
 const s=Object.assign(Last.fresh(),{diff,herd:1067});start(s,true);G.manual=1;const out={deaths:{},time:{},bad:{},hits:{}},note=(o,k,n=1)=>o[k]=(o[k]||0)+n;let hp=0,dead=0,t=0,still=0,lx=0,lp='';
 const real=spr;let log=[];spr=(g,sh,i,x,y,o={})=>{if(!FRAMES[sh]||!FRAMES[sh][i])note(out.bad,'no picture '+sh+' '+i);log.push([sh,x,y,o.a??1]);return real(g,sh,i,x,y,o)};
 const where=()=>Last.fin?'end '+Last.fin.k:G.boss?G.boss.k+(G.save.part===4?' stop':''):Last.in?'inside':Last.ride||Last.up?'river':G.hero.x<61*T?'road':G.hero.x<112*T&&G.hero.y<42*T?'arches':G.hero.y>42*T?'sewer':G.hero.x<258*T?'candle':'square';
 while(t++<60*60*14&&G.mode==='play'){const p=G.hero;In.held={};In.stick=null;const w=where();note(out.time,w);
  if(G.cut){if(G.cut.age>24)UI.endTalk()}else if(p.dead){if(!dead){dead=1;note(out.deaths,w)}}else{dead=0;let x=0,y=0;const J=()=>{if(In.edge.jump>0)return;In.edge.jump=7;In.held.jump=true},f=G.boss;if(p.vy<0&&!p.air)In.held.jump=true;
   if(Last.ride){const r=Last.ride,o=r.L.find(o=>o.x>p.x-8&&o.x-p.x<78);if(o&&o.k)y=1;if(o&&!o.k&&o.x-p.x<54&&!r.air)J()}
   else if(Last.in){const L=LEDGES10.filter(q=>q[1]*T<p.y-8).sort((a,b)=>b[1]-a[1])[0]||LEDGES10[8],c=(L[0]+L[2]/2)*T;x=Math.abs(c-p.x)>14?sgn(c-p.x):0;if(p.ground&&Math.abs(c-p.x)<96)J();if(!p.ground&&!p.air&&p.vy>1.5&&p.y>L[1]*T)J()}
   else if(f&&f.k==='whole'&&G.save.part===4){} // both thumbs off
   else if(f){const d=f.x-p.x,A=G.arena,far=f.k==='filled'?150:120;In.held.fire=true;if(Math.abs(d)<far)x=-sgn(d);else if(Math.abs(d)>far+90)x=sgn(d);
     const th=G.bolts.find(b=>b.k==='wave'&&Math.abs(b.x-p.x)<44&&(p.x-b.x)*b.vx>0)||G.bolts.find(b=>b.k==='burp'&&b.y>p.y-34&&Math.abs(b.x-p.x)<48&&(p.x-b.x)*b.vx>0),g=G.bolts.find(b=>(b.k==='grief'&&b.t>8||b.k==='leak')&&Math.abs(b.x-p.x)<20);
     if(th&&p.ground)J();if(g)x=p.x>=g.x?1:-1;if(f.st==='dinner'&&f.t>40&&(p.x-f.x)*f.sd>0&&Math.abs(d)<100&&p.ground)J();if(f.k==='filled'&&f.st==='breath'&&Math.abs(d)<260)x=-sgn(d);
     if(p.x<(A.x0+3)*T&&x<0||p.x>(A.x1-2)*T&&x>0){x=0;if(Math.abs(d)<96){x=sgn(d);if(p.ground)J();else if(p.vy>0)In.edge.dash=7}}if(!x&&p.face!==sgn(d))x=sgn(d)*.4;if(p.rage>=50)In.edge.reckon=7;if(Ally.ch>=100)In.edge.ally=7;In.held.cast=p.bile>60&&G.t%180<24}
   else{x=1;In.held.fire=G.t%60<34;if(p.x>42.6*T&&p.x<44.4*T&&p.ground)J();if(p.x>43*T&&p.x<49*T&&!p.ground&&!p.air&&p.vy>.6)J();if(p.wall&&p.ground)J();
     if(Last.fall)LEVEL.arch.forEach((a,i)=>{const n=Last.fallen(i),X=a*T+8,d=X-p.x;if(n>=0&&n<57){if(Math.abs(d)<50)x=n>30&&d>0||n<=30&&d>24?-1:1;else if(d>0&&d<84)x=0}});
     const c=Last.cand;if(c&&!c.end)x=c.x-p.x>34?1:c.x-p.x<6?-1:0;if(p.x>103*T&&p.x<111*T)x=p.ground&&p.y>41*T?(Math.round(p.y/T/3)%2?1:-1):p.y>41*T?0:x}
   In.stick={x,y}}
  tick();if(G.mode!=='play')break;if(p.hp<hp&&!p.dead)note(out.hits,w,Math.round(hp-p.hp));hp=G.hero.hp;
  if(t%3===0){log=[];try{draw()}catch(e){note(out.bad,'drawing failed '+e.message+' '+w)}
   if(G.hero&&!G.cut&&!p.dead&&!p.gone&&!(p.inv&&p.hurt)&&!Last.fin&&!log.some(l=>/hero|stride|gaps/.test(l[0])&&Math.abs(l[1]-p.x)<18&&Math.abs(l[2]-p.y)<14&&l[3]>.3))note(out.bad,'the hero not drawn, '+w);
   for(const f of G.foes)if(f.boss&&!f.ghost&&!log.some(l=>(l[0]===f.k||l[0]==='drac2')&&Math.abs(l[1]-f.x)<16&&l[3]>.3))note(out.bad,f.k+' not drawn '+f.st);if(!Last.in&&!Last.fin&&!p.dead&&!Ally.off&&!log.some(l=>/^scat/.test(l[0])))note(out.bad,'SCATMAN not drawn '+w);if(!Last.in&&!Last.fin&&!p.dead&&!log.some(l=>/^(duo|deuce)$/.test(l[0])))note(out.bad,'Deuce Lee not drawn '+w)}
  // stuck
  const k=w+Math.round(G.hero.x/40)+G.save.part;if(k===lp)still++;else{still=0;lp=k}if(still>60*75){note(out.bad,'STUCK '+w+' at '+Math.round(G.hero.x/T)+','+Math.round(G.hero.y/T));break}}
 spr=real;for(const k in out.time)out.time[k]=Math.round(out.time[k]/60);out.mode=G.mode;out.done=G.save.done;out.cp=G.save.cp;out.part=G.save.part;out.t=Math.round(t/60);return out}"""
bad=0
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),args=['--no-sandbox'])
  for d in(0,1,2):
   for n in range(int(sys.argv[1]) if len(sys.argv)>1 else 2):
    g=b.new_page(viewport={'width':844,'height':390});g.on('pageerror',lambda e:print('PAGE ERROR',e,(getattr(e,'stack','') or '')[:300]));g.goto('http://localhost:8377/');g.wait_for_selector('#loading.ready',timeout=90000);g.click('#loading');g.wait_for_selector('#loading',state='hidden');g.wait_for_function('!more(10).length',timeout=60000)
    r=g.evaluate(RUN,[d,n+1]);ok=r['mode']=='results' and r['done'] and not r['bad'];bad+=not ok;print('ok ' if ok else 'BAD',('easy','medium','hard')[d],r['t'],'s | deaths',r['deaths'],'| damage',r['hits'],'| seconds',r['time'],'|',r['bad'] or '','' if ok else (r['mode'],r['cp'],r['part']));g.close()
  # fingers
  c=b.new_context(viewport={'width':844,'height':390},has_touch=True,is_mobile=True);g=c.new_page();g.on('pageerror',lambda e:print('PAGE ERROR',e));g.goto('http://localhost:8377/');g.wait_for_selector('#loading.ready',timeout=90000);g.tap('#loading');g.wait_for_selector('#loading',state='hidden');g.wait_for_function('!more(10).length',timeout=60000)
  s=c.new_cdp_session(g);T=lambda t,*pts:s.send('Input.dispatchTouchEvent',{'type':t,'touchPoints':[{'x':x,'y':y,'id':i} for x,y,i in pts]})
  g.evaluate("()=>{Snd.line=async()=>1;start(Object.assign(Last.fresh(),{heard:1,open:1,wet:1,cp:4,part:4}));G.hero.x=(LEVEL.arenas.deep.trigger+3)*T}");g.wait_for_function('G.boss&&G.cut');g.evaluate('UI.endTalk()')
  q=lambda:g.evaluate('[Last.q,Math.round(G.hero.rage)]')
  def say(ok,w,*r):
   global bad
   bad+=not ok;print('ok ' if ok else 'BAD',w,*r)
  T('touchStart',(150,280,1));T('touchMove',(205,280,1));g.wait_for_timeout(900);r=q();say(r==[0,0],'a pushed stick keeps the bar empty',r)
  T('touchMove',(152,281,1));T('touchEnd');T('touchStart',(150,280,2));T('touchMove',(153,281,2));g.wait_for_timeout(5200);r=q();say(r[0]>200 and r[1]>5,'a thumb that only rests on the glass still counts as letting go',r)
  T('touchMove',(200,280,2));g.wait_for_timeout(150);r=q();say(r==[0,0],'a push empties it again',r);T('touchEnd')
  B=g.evaluate("(()=>{const r=document.querySelector('.k.jump').getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]})()")
  g.wait_for_timeout(3500);r1=q();T('touchStart',(B[0],B[1],3));T('touchEnd');g.wait_for_timeout(120);r=q();say(r1[0]>100 and r[0]<20,'so does a tap on a button',r1,r)
  g.wait_for_timeout(14500);r=g.evaluate('[!!Last.fin,G.save.part]');say(r==[True,5],'both hands off for eleven seconds, and it lets go by itself',r);c.close()
finally: srv.kill()
print('BAD total',bad);sys.exit(1 if bad else 0)
