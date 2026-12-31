// Evolution (spells grow with use) and the three super attacks. Half a gold bar buys the super of the spell in hand.
// The forms are spread over the whole game (Jonathan and Jake, December 31): the third comes during Level VII, and everybody has it after that
const formCap=(s=G.save)=>{const c=s.ch||1;return c>=7||c===2&&s.depth>=12?2:1};
const form=id=>{const c=G.save.ch||1;if(c>=8)return 2;const x=G.save.xp[id]||0;return x>=EVOLVE[2]&&formCap()>1?2:x>=EVOLVE[1]||c>2?1:0};
function gain(id,d){const s=G.save,a=form(id);if(formCap()>1)s.xp[id]=Math.max(s.xp[id]||0,EVOLVE[2]-900);s.xp[id]=Math.min(formCap()>1?EVOLVE[2]:EVOLVE[2]-300,(s.xp[id]||0)+d);const b=form(id);if(b>a)evolved(id,b)}
function evolved(id,lv){const p=G.hero,s=SPELLS.find(q=>q.id===id);Snd.play('relic');Snd.play('gas');blast(p.x,p.y-26,90);G.shake=Math.max(G.shake,6);G.evo={t:0};
  for(let i=0;i<26;i++){const a=i/26*6.283;part({c:i%2?DUNG[i%4]:BILE[i%3],r:rnd(1.5,3.4),x:p.x,y:p.y-26,vx:Math.cos(a)*rnd(2,4.6),vy:Math.sin(a)*rnd(2,4.6)-1,g:.14,life:44,[i%2?'chunk':'drop']:1})}
  UI.say(s.names[lv-1]+' has evolved. It is now '+s.names[lv]+'.');Save.write()}
function bloom(b){blast(b.x,b.y,24);gas(b.x,b.y,.7);for(const f of G.foes)if(!f.dead&&!f.ghost&&Math.hypot(f.x-b.x,f.y-f.h/2-b.y)<26+f.w/2)harm(f,2,8,0,true)}

function superStart(){const p=G.hero,s=acting(),lv=form(s.id);p.rage-=SUPER_COST;Ledger.d.supers++;Ledger.sling({sling:300,spatter:900,weight:2400}[s.id]);Opt.thump([30,40,80]);p.inv=Math.max(p.inv,s.id==='sling'?96:60);p.dash=0;G.sup={k:s.id,lv,t:0,dx:p.face,dy:0};
  Snd.duck(.45,.05);Snd.buzz(.5,.12);UI.say('');UI.shout(s.sup);Bark.hero(s.id);if(s.id==='sling')Snd.fart('r',.95);if(s.id==='spatter')Snd.fart('h',.8);part({sheet:'fx',i:7,x:p.x,y:p.y-28,life:30,s:1.5,mid:1,fade:1,add:1,vr:.08});if(s.id!=='sling')p.vx=0}
function superEnd(){G.sup=null;if(Up.has('p6')&&!G.hero.dead)Cloud.put(G.hero.x+G.hero.face*70,G.hero.y,78,300,2.4);if(LEVEL.snow&&Math.random()<.4)Pass.sick();if(!Snd.vo)Snd.duck(1,.3)}
const superHit=(f,d,soil)=>{if(Math.random()<.22)part({burst:1,x:f.x,y:f.y-f.h*.5,life:12,s:.24,rot:rnd(0,6)});harm(f,d,soil,0,true);splat(f.x+rnd(-f.w/2,f.w/2),f.y-rnd(4,f.h),4,Math.random()<.3,5)};
function superStep(){const u=G.sup,p=G.hero;tideStep();monolithStep();if(!u)return;u.t++;if(p.dead)return superEnd();
  if(u.k==='sling'){ // Torrent: a steerable stream of everything he has
    p.vx*=.8;p.vy=Math.min(p.vy,.5);if(Math.abs(In.x)>.3||Math.abs(In.y)>.3){const m=Math.hypot(In.x,In.y),k=.14;if(Math.abs(In.x)>.3)p.face=sgn(In.x);u.dx+=(In.x/m-u.dx)*k;u.dy+=(In.y/m-u.dy)*k;const n=Math.hypot(u.dx,u.dy)||1;u.dx/=n;u.dy/=n}
    if(u.t<12)return;u.x=p.x+p.face*17;u.y=p.y-31;let l=0;while(l<430&&!solidAt(u.x+u.dx*l,u.y+u.dy*l))l+=6;u.len=u.len?Math.min(l,u.len+46):40;const ex=u.x+u.dx*u.len,ey=u.y+u.dy*u.len;G.shake=Math.max(G.shake,4.5);
    if(u.t%34===0)Snd.fart('r',.8);if(u.t%4===0){Snd.play('splat');Snd.play('gas')}
    if(u.t%5===0){for(const f of G.foes){if(f.dead||f.ghost)continue;const q=clamp((f.x-u.x)*u.dx+(f.y-f.h/2-u.y)*u.dy,0,u.len);if(Math.abs(u.x+u.dx*q-f.x)<f.w/2+18&&Math.abs(u.y+u.dy*q-(f.y-f.h/2))<f.h/2+18)superHit(f,5+u.lv,12)}
      for(const o of G.items)if(o.k==='urn'&&!o.gone){const q=clamp((o.x-u.x)*u.dx+(o.y-12-u.y)*u.dy,0,u.len);if(Math.hypot(u.x+u.dx*q-o.x,u.y+u.dy*q-o.y+12)<30)breakUrn(o)}
      G.bolts=G.bolts.filter(b=>{const q=clamp((b.x-u.x)*u.dx+(b.y-u.y)*u.dy,0,u.len);return b.k==='bolt'||Math.hypot(u.x+u.dx*q-b.x,u.y+u.dy*q-b.y)>24})}
    if(u.t%3===0&&l<=u.len+8){splat(ex,ey,4,Math.random()<.5);surface({x:ex+u.dx*4,y:ey+u.dy*4,vx:u.dx*6,vy:u.dy*6},rnd(1,1.9))}
    for(let i=0;i<3;i++){const q=rnd(0,u.len);part({c:i?DUNG[i]:BILE[1],r:rnd(1.2,3.2),x:u.x+u.dx*q,y:u.y+u.dy*q,vx:u.dx*3+rnd(-1.5,1.5),vy:u.dy*3+rnd(-2,1),g:.2,life:26,[i?'chunk':'drop']:1})}
    if(u.t>96)superEnd();return}
  if(u.k==='spatter'){ // Brown Tide: the floor answers
    if(u.t===34){Snd.fart('huge',.95,1.15);Snd.play('boom');Snd.play('gas');G.shake=12;for(const d of u.lv?[-1,1]:[p.face])G.tides.push({x:p.x,y:p.y,d,t:0,lv:u.lv,hit:new Set(),h:[]})}if(u.t>50)superEnd();return}
  // Monolith: something enormous has been waiting above
  if(u.t===8){let t=null,bd=1e9;for(const f of G.foes)if(!f.dead&&!f.ghost&&onScreen(f)){const d=Math.abs(f.x-p.x)-(f.boss?500:0);if(d<bd){bd=d;t=f}}G.mono={x:t?t.x:p.x+p.face*96,y:G.cam.y-150,vy:0,who:t,t:0,lv:u.lv}}
  if(u.t>58)superEnd()}
G.tides=[];
function tideStep(){for(const w of G.tides){w.t++;w.x+=w.d*4.6;let gy=null;for(let y=w.y-36;y<w.y+90;y+=4)if(solidAt(w.x,y+4)&&!solidAt(w.x,y)){gy=Math.floor((y+4)/T)*T;break}if(gy===null||solidAt(w.x,w.y-38)){w.t=999;splat(w.x,w.y-20,14,true);continue}w.y+=clamp(gy-w.y,-9,9);w.h.unshift([w.x,w.y]);if(w.h.length>22)w.h.pop();
    if(w.t%5===0){stain(w.x,w.y+1,true,rnd(1.6,2.5));Snd.play('splat');G.shake=Math.max(G.shake,4)}if(w.t%14===0&&G.puddles.length<20)G.puddles.push({x:w.x,y:w.y,t:260});
    for(let i=0;i<4;i++)part({c:i%2?DUNG[i]:BILE[i%3],r:rnd(1.4,4),x:w.x+rnd(-14,14),y:w.y-rnd(6,52),vx:w.d*rnd(1,5),vy:rnd(-4,0),g:.24,life:30,[i%2?'chunk':'drop']:1});
    for(const f of G.foes)if(!f.dead&&!f.ghost&&!w.hit.has(f)&&Math.abs(f.x-w.x)<26+f.w/2&&f.y>w.y-78&&f.y-f.h<w.y+8){w.hit.add(f);superHit(f,46+w.lv*14,f.boss?90:999);if(!f.boss){f.vy=-4.5;f.vx=w.d*3}}
    for(const o of G.items)if(o.k==='urn'&&!o.gone&&Math.abs(o.x-w.x)<24&&Math.abs(o.y-w.y)<30)breakUrn(o);G.bolts=G.bolts.filter(b=>b.k==='bolt'||Math.abs(b.x-w.x)>26||b.y<w.y-70||b.y>w.y+10)}
  G.tides=G.tides.filter(w=>w.t<112)}
function monolithStep(){const m=G.mono;if(!m)return;m.t++;if(m.t<30){if(m.who&&!m.who.dead)m.x+=(m.who.x-m.x)*.25;return}m.vy=Math.min(m.vy+1.1,19);m.y+=m.vy;
  if(m.t%2)gas(m.x+rnd(-24,24),m.y-60,.8);let gy=null;for(let y=G.hero.y-90;y<G.cam.y+VH+30;y+=8)if(solidAt(m.x,y)){gy=Math.floor(y/T)*T;break}
  if(m.y+58<(gy===null?G.cam.y+VH:gy))return;const y=gy===null?G.cam.y+VH:gy;G.mono=null;Snd.fart('huge',1.15,.9);Snd.play('boom');Snd.play('stone');Snd.play('splat');G.shake=24;blast(m.x,y-20,130);splat(m.x,y-30,34,true,10);splat(m.x-34,y-14,16,true);splat(m.x+34,y-14,16,true);rubble(m.x,y-6,16);
  for(let i=0;i<9;i++)stain(m.x+rnd(-90,90),y+1,true,rnd(1.5,3));if(Opt.gore)for(let i=0;i<3;i++)G.lens.push(lensSpot());part({burst:1,x:m.x,y:y-30,life:18,s:.95,rot:rnd(0,6)});
  for(const f of G.foes)if(!f.dead&&!f.ghost&&Math.abs(f.x-m.x)<104+f.w/2&&f.y>y-150&&f.y<y+30)superHit(f,84+m.lv*18,f.boss?80:999);
  for(const o of G.items)if(o.k==='urn'&&!o.gone&&Math.abs(o.x-m.x)<110&&Math.abs(o.y-y)<80)breakUrn(o);
  LEVEL.walls.forEach((w,i)=>{if(!(G.save.walls>>i&1)&&m.x>w.x*T-110&&m.x<(w.x+w.w)*T+110&&y>w.y*T-10&&y<(w.y+w.h)*T+60)breakWall(i)})}
function drawSupers(g){const u=G.sup;
  for(const w of G.tides){const k=clamp(w.t/10,0,1)*clamp((112-w.t)/16,0,1);if(w.h.length>1){rope(g,w.h.map((q,i)=>[q[0],q[1]-(30-i)*k*.55+Math.sin(G.t*.5+i)*2]),46*k)}
    for(let i=0;i<5;i++)spr(g,'fx',i%2?5:4,w.x-w.d*i*11,w.y-(40-i*7)*k+Math.sin(G.t*.4+i*2)*3,{mid:1,s:(2.1-i*.22)*k+.01,rot:G.t*.09*w.d+i});spr(g,'fx',3,w.x-w.d*8,w.y-26*k,{mid:1,s:1.3*k+.01,rot:G.t*.24*w.d});spr(g,'fx',12+(G.t>>1)%2,w.x+w.d*10,w.y-62*k,{mid:1,s:1.2})}
  if(u&&u.k==='sling'&&u.len){const n=Math.ceil(u.len/13)+1,P=[],Q=[],px=-u.dy,py=u.dx,end=u.t>84?(97-u.t)/13:1;for(let i=0;i<=n;i++){const q=u.len*i/n,o=Math.sin(i*.75-G.t*.9)*(2+i*.22),o2=Math.sin(i*1.1-G.t*1.2+2)*(5+i*.34);P.push([u.x+u.dx*q+px*o,u.y+u.dy*q+py*o]);Q.push([u.x+u.dx*q+px*o2,u.y+u.dy*q+py*o2])}
    glow(g,u.x,u.y,60,'rgba(120,255,60,.7)',.7);rope(g,Q,16*end,1);rope(g,P,(27+u.lv*4)*end,1);
    for(let i=0;i<Math.floor(u.len/58);i++){const q=(i*58+G.t*9)%u.len;spr(g,'fx',2+(i&1),u.x+u.dx*q,u.y+u.dy*q+Math.sin(q*.05+G.t*.4)*3,{mid:1,s:1.15*end+.01,rot:Math.atan2(u.dy,u.dx)+G.t*.16+i})}
    for(let i=0;i<4;i++){const q=(i*97+G.t*6)%u.len;spr(g,'fx',12+((G.t+i)>>1)%2,u.x+u.dx*q+px*24*Math.sin(G.t*.2+i),u.y+u.dy*q+py*24*Math.sin(G.t*.2+i),{mid:1,s:1.1})}
    spr(g,'fx',7,u.x,u.y,{mid:1,s:.95,rot:G.t*.1,add:1,a:.9})}
  const m=G.mono;if(m){const gy=G.hero.y,w=Math.min(1,m.t/26);g.fillStyle=`rgba(6,3,2,${.5*w})`;g.beginPath();g.ellipse(m.x,gy+1,58*w,7*w,0,0,7);g.fill();if(m.t>=30){const im=IMG.log,h=74+m.lv*8,l=h*im.width/im.height;glow(g,m.x,m.y,130,'rgba(120,255,60,.7)',.6);rope(g,[0,1,2,3,4,5,6].map(i=>[m.x+Math.sin(G.t*.5+i)*i*1.4,m.y-20-i*26]),52);g.save();g.translate(m.x,m.y);g.rotate(1.25);g.drawImage(im,-l/2,-h/2,l,h);g.restore()}}}
