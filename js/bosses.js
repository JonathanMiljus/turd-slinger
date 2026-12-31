// Frankula (ground brute) and Dracenstein (flying caster). Each has step() for logic and draw() for frames. Sheets face LEFT.
const wave=(x,y,d,v=3.1)=>G.bolts.push({k:'wave',x,y,vx:d*v,vy:0,r:9,dmg:12,life:110});
// a befouled boss drops hearts, so aggression heals
const mercy=f=>{for(const d of[-1,1])G.items.push({k:'heart',x:clamp(f.x+d*46,G.arena.x0*T+20,G.arena.x1*T),y:f.y-40,vy:-2.5,t:0})};
function makeFrankula(x,y,second){const f={k:'frankula',name:'FRANKULA',boss:1,x,y,w:46,h:80,vx:0,vy:0,face:-1,hp:second?300:1500,max:second?300:1500,dmg:second?9:13,soil:0,soilMax:second?300:420,foul:0,flash:0,t:0,st:'idle',ground:true,anim:0,n:0};
  const go=s=>{f.st=s;f.t=0};
  f.onFoul=()=>{if(f.st!=='jump')go('sick');Snd.play('roar');mercy(f)};
  f.onDeath=()=>{f.ghost=1;go('sat');f.vx=0;f.soil=f.soilMax;splat(f.x,f.y-40,18,true);Snd.play('roar');second?0:LEVEL.id===2?Descent.bossDown():Story.frankDown()};
  f.step=()=>{const p=G.hero,rage=f.hp<f.max*.5,far=Math.abs(p.x-f.x);f.vy=Math.min(f.vy+.32,8);
    const turn=()=>f.face=sgn(p.x-f.x);
    switch(f.st){
      case'idle':f.vx*=.8;turn();if(f.t>(rage?20:36)&&!G.cut)go('walk');break;
      case'walk':turn();f.vx=f.face*(rage?1.15:.85);{const a=f.anim;f.anim+=Math.abs(f.vx)/STRIDE.frankula*6;if(Math.floor(a/3)!==Math.floor(f.anim/3)){G.shake=Math.max(G.shake,3.5);Snd.play('stomp');footfall(f.x+f.face*30,f.y,f.face,9,2)}}
        if(f.t>(rage?34:64)&&!p.dead){f.n++;const r=Math.random();go(far<76?(r<.65?'slam':'chain'):far<150?(r<.45?'chain':r<.75?'leap':'slam'):(r<.5?'roar':'leap'));f.vx=0}break;
      case'slam':f.vx=0;if(f.t===(rage?26:34)){Snd.play('boom');G.shake=11;wave(f.x-30,f.y,-1);wave(f.x+30,f.y,1);rubble(f.x+f.face*34,f.y-4,8);if(Math.abs(p.x-f.x-f.face*34)<36&&p.y>f.y-46)hurtHero(20,f.x)}if(f.t>(rage?58:72))go('idle');break;
      case'chain':f.vx=0;if(f.t===(rage?22:30))Snd.play('dash');if(f.t>(rage?22:30)&&f.t<(rage?36:44)){const q=(p.x-f.x)*f.face;if(q>0&&q<112&&p.y>f.y-66&&p.y-p.h<f.y-34)hurtHero(16,f.x)}if(f.t>60)go('idle');break;
      case'roar':f.vx=0;turn();if(f.t===6)Snd.play('roar');if(f.t>(rage?34:46))go('charge');break;
      case'charge':f.vx=f.face*(rage?4.7:3.9);f.anim+=.2;if(f.t%6===0)rubble(f.x-f.face*20,f.y-2,1);if(f.wall||f.x<(G.arena.x0*T+30)&&f.face<0||f.x>((G.arena.x1+1)*T-30)&&f.face>0){f.vx=-f.face*2;f.vy=-3;G.shake=12;Snd.play('boom');go('dazed')}break;
      case'dazed':f.vx*=.92;if(f.t>64)go('idle');break;
      case'leap':f.vx=0;if(f.t===18){f.vy=-8.4;f.vx=clamp((p.x-f.x)/52,-4.6,4.6);go('jump')}break;
      case'jump':if(f.ground&&f.t>8){f.vx=0;G.shake=12;Snd.play('boom');wave(f.x-26,f.y,-1,3.5);wave(f.x+26,f.y,1,3.5);rubble(f.x,f.y-4,10);f.foul?go('sick'):go('land')}break;
      case'land':f.vx=0;if(f.t>(rage?26:38))go('idle');break;
      case'sick':f.vx=0;if(f.t%16===0)gas(f.x+f.face*10,f.y-34,.6);if(f.t>112)go('idle');break;
      case'sat':f.vx=0;if(second&&f.t%40===0)gas(f.x,f.y-20,.6);break;
    }
    moveBody(f);if(G.arena)f.x=clamp(f.x,G.arena.x0*T+28,(G.arena.x1+1)*T-28)};
  f.draw=g=>{const w=(f.anim|0)&1,i={idle:0,walk:1+w,slam:f.t<(f.hp<f.max*.5?26:34)?4:5,chain:f.t<(f.hp<f.max*.5?22:30)?0:9,roar:3,charge:6+w,dazed:10,leap:0,jump:8,land:5,sick:10,sat:11}[f.st];
    const br=f.st==='idle'||f.st==='sick'?1+Math.sin(G.t*.09)*.012:1,tell=(f.st==='chain'||f.st==='leap')&&f.t<26;
    const gap=f.st==='chain'&&i===0?0:f.st==='leap'?1:f.st==='dazed'?2:f.st==='idle'&&Bark.cur&&Bark.cur.l[2]==='f16'?3:-1;if(gap>=0){spr(g,'gaps',gap,f.x+(tell?Math.sin(G.t*1.7)*1.2:gap===2?Math.sin(G.t*.09)*2:0),f.y+1,{flip:f.face>0,flash:f.flash>1?'rgba(255,255,255,.6)':tell&&G.t%8<4?'rgba(255,60,60,.35)':null,soil:f.soil/f.soilMax});return}
    if(f.st==='walk'){spr(g,'stomp',Math.floor(f.anim)%6,f.x,f.y+1,{flip:f.face>0,flash:f.flash>1?'rgba(255,255,255,.6)':null,soil:f.soil/f.soilMax});return}
    spr(g,'frank',i,f.x+(tell?Math.sin(G.t*1.7)*1.2:0),f.y+1,{flip:f.face>0,sy:br,flash:f.flash>1?'rgba(255,255,255,.6)':tell&&G.t%8<4?'rgba(255,60,60,.35)':null,soil:f.soil/f.soilMax})};
  return f}
function makeDracenstein(x,y){const f={k:'dracenstein',name:'DRACENSTEIN',boss:1,x,y,w:22,h:68,vx:0,vy:0,face:-1,hp:1500,max:1500,dmg:10,soil:0,soilMax:480,foul:0,flash:0,t:0,st:'stand',ground:false,a:1,phase:1,seq:0,harmless:0};
  const A=G.arena,go=s=>{f.st=s;f.t=0},floor=y,fast=()=>f.phase===3?.68:f.phase===2?.85:1;
  f.onFoul=()=>{f.a=1;f.ghost=0;go('fall');Snd.play('roar');mercy(f)};
  f.onDeath=()=>{f.ghost=1;f.a=1;go('dying');LEVEL.id===2?Descent.bossDown():Story.dracDown()};
  const pick=()=>{const L=f.phase===1?['orbs','dive','bolts','slash','ring']:f.phase===2?['ring','bolts','dive','orbs','slash']:['ring','dive','bolts','dive','orbs','storm'];go('fade');f.next=L[f.seq++%L.length]};
  f.step=()=>{const p=G.hero,k=fast();
    if(f.phase===1&&f.hp<f.max*.6&&!G.cut&&f.st!=='fall'&&f.st!=='kneel'){f.phase=2;f.a=1;f.ghost=0;f.harmless=0;go('call');LEVEL.id===2?Descent.mid():Story.dracMid();return}
    if(f.phase===2&&f.hp<f.max*.28)f.phase=3;
    const X=(a,b)=>clamp(a,A.x0*T+30,(A.x1+1)*T-30);
    switch(f.st){
      case'stand':f.vx=0;f.vy=Math.min(f.vy+.3,6);f.face=sgn(p.x-f.x);moveBody(f);if(!G.cut&&f.t>40)pick();return;
      case'call':if(!G.cut&&f.t>70)pick();return;
      case'fade':f.harmless=1;if(f.t===1)Snd.play('tele');f.a=Math.min(1,1-f.t/16);if(f.t>=16){f.ghost=1;f.a=0;const s=Math.random()<.5?-1:1,n=f.next;
          if(n==='slash'){f.x=X(p.x-sgn(p.vx||p.face)*46);f.y=floor}else if(n==='dive'){f.x=X(p.x+s*170);f.y=floor-120}else if(n==='ring'||n==='storm'){f.x=(A.x0+A.x1+1)/2*T;f.y=floor-76}else{f.x=X(p.x+s*rnd(120,190));f.y=floor-rnd(40,96)}
          f.face=sgn(p.x-f.x);go('in')}return;
      case'in':f.a=f.t/14;if(f.t>=14){f.a=1;f.ghost=0;f.harmless=0;go(f.next)}return;
      case'orbs':f.y+=Math.sin(f.t*.08)*.4;f.face=sgn(p.x-f.x);{const e=Math.round(22*k);if(f.t>=e&&(f.t-e)%Math.round(16*k)===0&&f.t<e+Math.round(16*k)*(f.phase+2)){const a=Math.atan2(p.y-22-(f.y-46),p.x-f.x);for(const o of f.phase===3?[-.22,.22]:[0])G.bolts.push({k:'orb',x:f.x+f.face*26,y:f.y-46,vx:Math.cos(a+o)*2.9,vy:Math.sin(a+o)*2.9,r:7,dmg:9,life:190});Snd.play('orb')}if(f.t>e+100*k)pick()}return;
      case'bolts':if(f.t%Math.round(24*k)===1&&f.t<96)G.bolts.push({k:'bolt',x:clamp(p.x+p.vx*12,A.x0*T+10,(A.x1+1)*T-10),y:floor,vx:0,vy:0,r:14,dmg:12,tell:42,life:62});if(f.t>140)pick();return;
      case'storm':if(f.t%14===1&&f.t<130){const n=(f.t/14|0);for(const s of[-1,1])G.bolts.push({k:'bolt',x:f.x+s*(30+n*32),y:floor,vx:0,vy:0,r:14,dmg:12,tell:38,life:58})}if(f.t>170)pick();return;
      case'ring':if(f.t===Math.round(36*k)||f.phase>1&&f.t===Math.round(76*k)){Snd.play('orb');const n=f.phase===3?12:9,o=f.t*.1;for(let i=0;i<n;i++){const a=o+i/n*6.283;G.bolts.push({k:'orb',x:f.x-f.face*-24,y:f.y-66,vx:Math.cos(a)*2.1,vy:Math.sin(a)*2.1,r:7,dmg:9,life:230})}}if(f.t>120*k+30)pick();return;
      case'dive':if(f.t<Math.round(20*k)){f.face=sgn(p.x-f.x);return}if(f.t===Math.round(20*k)){const d=Math.hypot(p.x-f.x,p.y-14-f.y+20);f.vx=(p.x-f.x)/d*6;f.vy=(p.y-f.y)/d*6;Snd.play('dash')}
        f.x+=f.vx;f.y=Math.min(f.y+f.vy,floor);if(f.y>=floor)f.vy=0;f.x=X(f.x);if(f.t>62*k+8){f.vx=f.vy=0;pick()}return;
      case'slash':if(f.t===Math.round(18*k)){Snd.play('dash');if((p.x-f.x)*f.face>-10&&Math.abs(p.x-f.x)<62&&p.y>f.y-60)hurtHero(14,f.x);G.bolts.push({k:'wave',x:f.x+f.face*30,y:floor,vx:f.face*3.6,vy:0,r:9,dmg:12,life:70})}if(f.t>46)pick();return;
      case'fall':f.vx=0;f.vy=Math.min(f.vy+.3,7);moveBody(f);if(f.ground){G.shake=6;go('kneel')}return;
      case'kneel':if(f.t%18===0)gas(f.x,f.y-24,.55);if(f.t>118&&!f.foul)pick();return;
      case'dying':f.vx=0;f.vy=Math.min(f.vy+.2,6);moveBody(f);return;
    }};
  f.draw=g=>{if(f.a<=0)return;const fl=f.st!=='stand'&&f.y<floor-4;let i={stand:0,call:5,fade:6,in:6,orbs:3,bolts:5,storm:5,ring:4,dive:f.t<20*fast()?1:7,slash:f.t<18*fast()?0:8,fall:9,kneel:10,dying:G.save.done||LEVEL.id===2?11:10}[f.st];
    if(f.st==='ring'||f.st==='bolts'||f.st==='storm')glow(g,f.x,f.y-50,70,'rgba(255,30,60,.7)',.35+Math.sin(G.t*.3)*.1);
    const gap=Show.is('weep')&&(f.st==='dying'||f.st==='kneel')?7:f.st==='slash'&&!i?6:f.st==='kneel'&&f.t<40?8:-1;if(f.st==='in'&&f.t>8&&f.next!=='slash')i=2;
    spr(g,gap<0?'drac':'gaps',gap<0?i:gap,f.x,f.y+1+(fl?Math.sin(G.t*.07)*3:0),{flip:f.face>0,a:f.a,flash:f.flash>1?'rgba(255,255,255,.6)':null,soil:f.soil/f.soilMax})};
  return f}
