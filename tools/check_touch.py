"""Thumbs on the stick and the buttons while menus, scenes and other apps come and go. Needs playwright and Chrome."""
# real touches through Chrome's own touch input, around every kind of menu and scene
import subprocess,sys,time,os
from playwright.sync_api import sync_playwright
D=sys.argv[1] if len(sys.argv)>1 else os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
srv=subprocess.Popen([sys.executable,'-m','http.server','8161','-d',D],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7)
START="()=>{start(Object.assign(Save.fresh(),{cp:0}));timers.length=0;if(G.cut)UI.endTalk();G.foes=[];G.hero.max=G.hero.hp=9999;const o=foeStep;}"
OPEN={'pause':("UI.pause()","UI.resume(true)"),'scene':("UI.talk([[S,'Test.']])","UI.endTalk()"),'app switch':("Object.defineProperty(document,'hidden',{value:true,configurable:true});document.dispatchEvent(new Event('visibilitychange'))","Object.defineProperty(document,'hidden',{value:false,configurable:true});document.dispatchEvent(new Event('visibilitychange'));UI.resume(true)"),'travel':("UI.pause()","G.save.huts=1;Pause.pick=0;G.foes=[];UI.resume(true)"),'title and back':("UI.pause();UI.title()","start(Object.assign(Save.fresh(),{cp:0}));timers.length=0;if(G.cut)UI.endTalk()")}
def report(tag,g,ok_js="[!!In.stick&&In.stick.x>.5,G.hero.vx>.5]"): return g.evaluate(ok_js)
bad=0
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);c=b.new_context(viewport={'width':844,'height':390},has_touch=True,is_mobile=True);g=c.new_page();g.on('pageerror',lambda e:print('ERR',e))
  g.goto('http://localhost:8161/');g.wait_for_selector('#loading.ready',timeout=60000);g.tap('#loading');g.wait_for_selector('#loading',state='hidden');s=c.new_cdp_session(g)
  T=lambda t,*pts:s.send('Input.dispatchTouchEvent',{'type':t,'touchPoints':[{'x':x,'y':y,'id':i} for x,y,i in pts]})
  for k,(o,cl) in OPEN.items():
   for lift in('while it is open','after it closes','never told'):
    g.evaluate(START);g.wait_for_timeout(60);T('touchStart',(120,280,1));T('touchMove',(170,280,1));g.wait_for_timeout(120);a=g.evaluate("!!In.stick&&In.stick.x>.5")
    if lift=='never told': g.evaluate("addEventListener('pointerup',window._eat=e=>e.stopImmediatePropagation(),true);addEventListener('pointercancel',window._eat,true);addEventListener('lostpointercapture',window._eat,true)")
    g.evaluate(o);g.wait_for_timeout(80)
    if lift!='after it closes': T('touchEnd')
    g.wait_for_timeout(60);g.evaluate("()=>{if(window._eat)for(const t of['pointerup','pointercancel','lostpointercapture'])removeEventListener(t,_eat,true)}")
    g.evaluate(cl);g.wait_for_timeout(120);walks=g.evaluate("!!In.stick")
    if lift=='after it closes': T('touchEnd');g.wait_for_timeout(60)
    T('touchStart',(150,250,2));T('touchMove',(205,250,2));g.wait_for_timeout(160);r=g.evaluate("[!!In.stick&&In.stick.x>.5,G.hero.vx>.5,document.getElementById('base').classList.contains('on')]");T('touchEnd');g.wait_for_timeout(60);z=g.evaluate("In.stick===null")
    # and Jump
    q=g.evaluate("(()=>{const r=document.querySelector('.k.jump').getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]})()");T('touchStart',(q[0],q[1],3));j=g.evaluate("!!In.held.jump");T('touchEnd');g.wait_for_timeout(40);j2=g.evaluate("!In.held.jump")
    ok=a and all(r) and z and j and j2 and (not walks or lift=='after it closes');bad+=not ok;print('ok ' if ok else 'BAD',k,'| thumb lifted',lift,'|',a,'walks by itself',walks,'new touch',r,'lets go',z,'jump',j,j2)
  # a held button and a menu
  for k,(o,cl) in OPEN.items():
    g.evaluate(START);g.wait_for_timeout(60);q=g.evaluate("(()=>{const r=document.querySelector('.k.fire').getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]})()");T('touchStart',(q[0],q[1],1));g.evaluate("addEventListener('pointerup',window._eat=e=>e.stopImmediatePropagation(),true);addEventListener('pointercancel',window._eat,true);addEventListener('lostpointercapture',window._eat,true)");g.evaluate(o);T('touchEnd');g.wait_for_timeout(50);g.evaluate("()=>{for(const t of['pointerup','pointercancel','lostpointercapture'])removeEventListener(t,_eat,true)}");g.evaluate(cl);g.wait_for_timeout(80);x=g.evaluate("!!In.held.fire");T('touchStart',(q[0],q[1],2));y=g.evaluate("!!In.held.fire");T('touchEnd');g.wait_for_timeout(40);w=g.evaluate("!In.held.fire");ok=not x and y and w;bad+=not ok;print('ok ' if ok else 'BAD','Sling held,',k,'| still firing',x,'new press',y,'lets go',w)
  # both thumbs together still work, and a still thumb held through a scene walks on when it moves
  g.evaluate(START);T('touchStart',(120,280,1));T('touchMove',(170,280,1));T('touchStart',(170,280,1),(q[0],q[1],2));g.wait_for_timeout(100);r=g.evaluate("[!!In.stick,!!In.held.fire]");T('touchEnd');ok=all(r);bad+=not ok;print('ok ' if ok else 'BAD','stick and Sling together',r)
  g.evaluate(START);T('touchStart',(120,280,1));T('touchMove',(170,280,1));g.evaluate("UI.talk([[S,'Test.']])");g.wait_for_timeout(60);g.evaluate("UI.endTalk()");g.wait_for_timeout(60);T('touchMove',(172,280,1));T('touchMove',(215,280,1));g.wait_for_timeout(80);r=g.evaluate("!!In.stick");T('touchEnd');g.wait_for_timeout(60);z=g.evaluate("In.stick===null");ok=r and z;bad+=not ok;print('ok ' if ok else 'BAD','thumb kept down through a scene goes on',r,'lets go',z)
finally: srv.kill()
print('BAD total',bad)
sys.exit(1 if bad else 0)
