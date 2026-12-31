// The Turd Slinger: movement, spells, damage, and the Reckoning.
function makeHero(s){const q=LEVEL.sanctums[s.cp]||LEVEL.sanctums[0];return{x:q.x*T+30,y:q.y*T,w:13,h:40,vx:0,vy:0,face:1,held:0,hp:CFG.hp+bits(s.vials)*CFG.vialHp+Up.hp(),max:CFG.hp+bits(s.vials)*CFG.vialHp+Up.hp(),bile:Gift.tank(),rage:0,spell:0,act:'sling',cool:0,castCool:0,inv:0,dash:0,dashCd:0,coy:0,air:0,cast:0,castUp:0,anim:0,ground:true,dead:0,hurt:0,kneel:0}}
const bits=n=>{let c=0;while(n){c+=n&1;n>>=1}return c};
const spells=()=>SPELLS.filter(s=>s.id==='sling'||G.save[s.id]);
// Two attack buttons: Sling is free and always there. The other throws the chosen spell, which costs bile. p.spell is that choice, p.act is whatever he threw last (it names the super attack).
const chosen=()=>{const p=G.hero,L=spells();if(L.length<2)return null;if(!p.spell||p.spell>=L.length)p.spell=1;return L[p.spell]};
const acting=()=>SPELLS.find(s=>s.id===G.hero.act&&(s.id==='sling'||G.save[s.id]))||SPELLS[0];
function heroStep(){const p=G.hero,s=G.save;
  if(p.dead){p.dead++;p.vy=Math.min(p.vy+CFG.gravity,6);p.vx*=.93;moveBody(p);if(p.dead===82)respawn();return}
  const free=!G.cut&&!G.reck&&!p.ice&&!p.held&&!(G.sup&&G.sup.k==='sling'),ix=free?In.x:0,iy=free?In.y:0;
  if(p.inv)p.inv--;if(p.hurt)p.hurt--;if(p.cool)p.cool--;if(p.castCool)p.castCool--;if(p.cast)p.cast--;if(p.dashCd)p.dashCd--;if(p.kneel)p.kneel--;
  p.bile=Math.min(Gift.tank(),p.bile+CFG.bileRegen);
  if(free&&In.hit('spell')){const L=spells();if(L.length>2){chosen();p.spell=p.spell%(L.length-1)+1;p.act=L[p.spell].id;Snd.play('ui');float(p.x,p.y-56,L[p.spell].names[form(L[p.spell].id)])}}
  if(free&&p.rage>=SUPER_COST&&!G.sup&&!(LEVEL.temple&&Temple.mute>0)&&In.hit('reckon')){if(p.rage>=100)return reckon();superStart()}
  // run
  const slow=Math.abs(ix)<.6&&Math.abs(ix)>.3,tgt=p.hurt>12?p.vx:Math.abs(ix)>.3?sgn(ix)*(slow?CFG.walk:CFG.run*(Up.has('e1')?1.12:1)):0; // a light push of the stick is a slow, deliberate walk
  if(!p.dash){if(Math.abs(ix)>.3&&!p.hurt){if(p.face!==sgn(ix)&&p.ground&&Math.abs(p.vx)>1.5){p.skid=9;Snd.play('skid');footfall(p.x+p.face*9,p.y,-p.face,6,1.2)}p.face=sgn(ix)}const a=!tgt?CFG.friction:tgt*p.vx<0?CFG.turn:CFG.accel;p.vx+=clamp(tgt-p.vx,-a,a)}
  // dash
  if(free&&!p.dashCd&&!p.dash&&In.hit('dash')){p.brushed=[];p.saved=0;p.dash=CFG.dashTime;p.dashCd=Math.round(CFG.dashCooldown*(Up.has('e1')?.62:1)*(Up.woke('e')?.75:1));if(Up.has('e5'))p.urgent=90+CFG.dashTime;p.inv=Math.max(p.inv,CFG.dashTime+3);p.vy=0;Snd.play('slip');Snd.fart('d',.95);if(Math.abs(ix)>.3)p.face=sgn(ix)}
  if(p.dash){p.dash--;p.vx=p.face*CFG.dashSpeed;p.vy=0;if(p.dash%3===0)gas(p.x-p.face*10,p.y-12,.45);
    for(let i=0;i<2;i++)part({c:i?DUNG[p.dash%4]:BILE[p.dash%3],r:rnd(1,2.6),x:p.x-p.face*9,y:p.y-15,vx:-p.face*rnd(.6,3.4),vy:rnd(-1.7,.6),g:.2,life:rnd(14,28),[i?'chunk':'drop']:1});
    if(p.dash%4===0&&p.ground&&G.puddles.length<22){const j=Math.floor((p.y+2)/T),t=tile(Math.floor(p.x/T),j);if(hard(t)||t===2)G.puddles.push({x:p.x,y:j*T,t:150})} // the wet streak: whoever follows him steps in it
    for(const f of G.foes)if(!f.dead&&!f.ghost&&!f.harmless&&!p.brushed.includes(f)&&Math.abs(f.x-p.x)<f.w/2+10&&f.y>p.y-p.h&&f.y-f.h<p.y){p.brushed.push(f);harm(f,(Gift.belt()?14:3)+(Up.has('e4')?16:0),18,p.face);if(Gift.belt()){Snd.play('splat');blood(f.x,f.y-f.h/2,8,3,4)}} // whoever he dashes through wears it
    if(!p.dash)p.vx=p.face*CFG.run}
  else p.vy=Math.min(p.vy+CFG.gravity*(!p.ground&&In.held.jump&&Math.abs(p.vy)<.7?CFG.hang:1),CFG.maxFall);
  // jump
  if(p.ground){p.coy=CFG.coyote;p.air=0}else if(p.coy)p.coy--;
  let drop=false;
  if(free&&In.edge.jump>0){
    if(p.ground&&iy>.5&&onLedge(p)){In.edge.jump=0;p.dropT=9}
    else if(p.coy){In.edge.jump=0;p.vy=-CFG.jump;p.coy=0;p.ground=false;p.dash=0;Snd.play('jump')}
    else if(p.air<(Up.has('e3')?2:1)){In.edge.jump=0;if(!p.air++&&Up.has('p1'))Cloud.put(p.x,p.y+4,36,190);p.vy=-CFG.gasJump;p.dash=0;Snd.play('gas');Snd.fart('s',.62,1.25);for(let i=0;i<6;i++)gas(p.x+rnd(-8,8),p.y-2,.6);for(const f of G.foes)if(Math.hypot(f.x-p.x,f.y-p.y)<44)harm(f,3,22)}
  }
  if(p.vy<-2.2&&!In.held.jump&&!p.air&&!p.dash&&!G.cut)p.vy+=.34;
  if(p.dropT){p.dropT--;drop=true}
  const wasAir=!p.ground,vy=p.vy;moveBody(p,{drop,kind:1});
  for(const m of G.movers){const top=m.y;if(p.vy>=0&&!drop&&Math.abs(p.x-m.x)<m.w/2+5&&p.y>=top-2&&p.y-Math.max(vy,0)<=top+5){p.y=top;p.vy=0;p.ground=true;p.x+=m.dx;p.coy=CFG.coyote}}
  if(p.ground&&wasAir&&vy>2.4){p.land=Math.min(11,Math.round(vy*1.7));p.anim=1;Snd.play('step')}
  if(p.ground&&wasAir&&vy>4)for(let i=0;i<4;i++)part({c:'rgba(150,160,200,.5)',r:rnd(1.5,3),x:p.x+rnd(-7,7),y:p.y,vx:rnd(-.8,.8),vy:rnd(-.6,0),life:16});
  if(G.arena){p.x=clamp(p.x,G.arena.x0*T+8,(G.arena.x1+1)*T-8)}
  // sling
  if(free&&!p.cool&&!p.dash&&p.hurt<20){const c=chosen(),f=In.fire||In.edge.fire>0,big=c&&!p.castCool&&(In.cast||In.edge.cast>0);
    if(big&&(p.bile>=c.cost||!f)){In.edge.cast=0;sling(ix,iy,c)}else if(f){In.edge.fire=0;sling(ix,iy,SPELLS[0])}} // holding both: the spell whenever there is bile for it, slinging in between
  // hazards
  const ft=tile(Math.floor(p.x/T),Math.floor((p.y-3)/T));
  if(ft===4||ft===5){hurtHero(ft===5?16:20,0,true);if(!p.dead){p.vy=-7.4;p.air=0;if(ft===5)for(let i=0;i<8;i++)part({c:'#dff7ff',r:1.6,x:p.x,y:p.y,vx:rnd(-2,2),vy:rnd(-3,-1),g:.15,life:26})}}
  if(p.y>LH*T+30)hurtHero(999,0,true);
  if(p.land)p.land--;if(p.skid)p.skid--;const v=Math.abs(p.vx);
  if(p.ground&&v>.25&&!p.dash){const wk=v<(CFG.walk+CFG.run)/2,a=p.anim;if(!p.going){p.anim=.6;p.going=1}p.anim+=v/STRIDE[wk?'walk':'run']*8; // eight frames to a cycle, a foot lands on 0 and 4
    if(Math.floor(a/4)!==Math.floor(p.anim/4)){footfall(p.x+p.face*(wk?9:13),p.y,p.face,wk?1:3);Snd.play('step')}}else if(v<=.25)p.going=0;
}
const onLedge=p=>{const j=Math.floor((p.y+1)/T);let l=0;for(const i of[Math.floor((p.x-p.w/2)/T),Math.floor((p.x+p.w/2-.01)/T)]){const t=tile(i,j);if(hard(t))return false;if(t===2)l=1}return l||G.movers.some(m=>Math.abs(p.x-m.x)<m.w/2&&Math.abs(p.y-m.y)<2)};
// nothing solid between here and there
const sees=(x,y,tx,ty)=>{const d=Math.hypot(tx-x,ty-y),n=Math.ceil(d/9);for(let i=1;i<n;i++)if(solidAt(x+(tx-x)*i/n,y+(ty-y)*i/n))return false;return true};
function sling(ix,iy,s){const p=G.hero;
  if(LEVEL.temple&&Temple.mute>0){p.cool=20;p.castCool=20;p.cast=8;part({c:'rgba(190,190,205,.5)',r:2,x:p.x+p.face*16,y:p.y-30,vx:p.face*.5,vy:-.3,life:20,puff:1});return} // she is not speaking to him, and neither is anything else
  if(p.cork>0&&s.cost){p.castCool=20;p.cast=6;Snd.tone(150,90,.09,{type:'square',v:.1});if(!p.warn||G.t-p.warn>40){p.warn=G.t;float(p.x,p.y-56,'STOPPED','#e0a060')}return} // see the Stopper in js/foes.js
  if(p.bile<s.cost){p.castCool=22;Snd.fart('s',.22,1.5);if(!p.warn||G.t-p.warn>60){p.warn=G.t;float(p.x,p.y-56,'Not enough bile','#c8ff7a')}return} // dry: a small sad one
  Ledger.sling({sling:1+form(s.id),spatter:5+2*form(s.id),weight:60}[s.id]);p.bile-=s.cost;p.act=s.id;p.cool=Math.round(Math.min(s.every,16)*(s.cost?1:(Up.has('v1')?1.18:1)*(p.urgent?.5:1)));if(s.cost)p.castCool=s.every;p.cast=16;
  let ax=Math.abs(ix)>.3?sgn(ix):0,ay=iy<-.45?-1:(iy>.45&&!p.ground?1:0);if(!ax&&!ay)ax=p.face;if(ay&&Math.abs(ix)<.42)ax=0;
  p.castUp=ay<0&&!ax?1:0;const m=Math.hypot(ax,ay);let dx=ax/m,dy=ay/m;const ox=p.x+(ax?p.face*19:p.face*3),oy=p.y-(p.castUp?52:ay>0?10:ay<0?42:31);
  // gentle aim help
  let best=9,ba=null;for(const f of G.foes){if(f.dead||f.ghost)continue;const ex=f.x-ox,ey=f.y-f.h*.55-oy,d=Math.hypot(ex,ey);if(d>265)continue;const a=Math.abs(Math.atan2(dx*ey-dy*ex,dx*ex+dy*ey)),c=a+d/900;if(a<.42&&c<best&&sees(ox,oy,ox+ex,oy+ey)){best=c;ba=[ex/d,ey/d]}}
  if(ba&&s.id!=='weight'){dx=ba[0];dy=ba[1]}
  const lv=form(s.id),had=G.shots.length;
  if(s.id==='sling'){const a0=Math.atan2(dy,dx);for(const o of[[0],[-.075,.075],[0,-.13,.13]][lv]){const a=a0+o;G.shots.push({k:'sling',lv,x:ox,y:oy,vx:Math.cos(a)*7.2+p.vx*.25,vy:Math.sin(a)*7.2,g:lv>1?.01:.035,r:6+lv*2,dmg:lv?3:4,soil:lv?7:9,life:70,s:1+lv*.22,pierce:lv>1?1:0,home:lv>1})}Snd.play('sling');G.puff=(G.puff||0)+1;Snd.fart('s',G.puff%3?.34:.6)}
  if(s.id==='spatter'){for(let i=-2-lv;i<=2+lv;i++){const a=Math.atan2(dy,dx)+i*(.15-lv*.012),v=rnd(5,6.6+lv*.5);G.shots.push({k:'spatter',lv,x:ox,y:oy,vx:Math.cos(a)*v,vy:Math.sin(a)*v-.6,g:.17,r:5,dmg:4,soil:15,life:46,s:.65})}if(Up.has('v2'))for(const o of[-1,1])G.shots.push({k:'spatter',lv,x:ox,y:oy,vx:dx*6.4,vy:dy*6.4-.6+o*.9,g:.17,r:5,dmg:4,soil:15,life:46,s:.65});Snd.play('spatter');Snd.fart('w',.72);p.vx-=p.face*.8}
  if(s.id==='weight'){G.shots.push({k:'weight',lv,x:ox,y:oy,vx:dx*4.6+p.vx*.3,vy:dy*5.4-(dy<0?1.5:1.7),g:.15,r:11,dmg:30,soil:36,life:130});Snd.play('weight');Snd.fart('h',.9);p.vx-=p.face*1.6;G.shake=Math.max(G.shake,3)}
  Up.shots(G.shots.slice(had),s);
  if(p.big&&s.cost){p.big=0;for(const b of G.shots.slice(had)){b.dmg*=3;b.soil*=2;b.r*=1.7;b.s=(b.s||1)*1.8;b.vx*=1.15}G.shake=Math.max(G.shake,12);Snd.play('boom');Snd.fart('h',1,.6);float(p.x,p.y-60,'THREE HUNDRED YEARS','#ffe08a')}
  part({sheet:'fx',i:7,x:ox,y:oy,life:12,s:s.id==='weight'?1.1:.4,mid:1,fade:1,add:1,vr:.12});part({sheet:'fx',i:4,x:ox+dx*8,y:oy+dy*8,life:7,s:s.id==='sling'?.6:1.05,rot:rnd(0,6),mid:1});
  for(let i=0;i<(s.id==='sling'?3:16);i++)part({c:i%2?DUNG[i%4]:BILE[i%3],r:rnd(1,2.8),x:ox,y:oy,vx:dx*rnd(1,6)+rnd(-1.3,1.3),vy:dy*rnd(1,6)+rnd(-1.8,.8),g:.2,life:rnd(14,32),[i%2?'chunk':'drop']:1});if(s.id!=='sling')gas(ox,oy,.8);
}
function shotStep(){const S=G.shots;G.shots=[];let n=0;for(const b of S){if(!b.h){b.h=[];b.i=[0,2,1,3][G.lump=(G.lump||0)+1&3];stud(b)}b.h.unshift([b.x,b.y]);if(b.h.length>(b.k==='weight'?14:b.k==='spatter'?5:5+b.lv))b.h.pop();
    if(b.life%(b.k==='sling'?4:2)===0)part({c:b.life%4?BILE[b.life%3]:DUNG[b.life%4],r:rnd(1,b.k==='weight'?3.6:1.7),x:b.x-b.vx*rnd(0,3),y:b.y-b.vy*rnd(0,3)+3,vx:b.vx*.15+rnd(-.5,.5),vy:rnd(0,1.2),g:.2,life:rnd(16,34),[b.life%4?'drop':'chunk']:1});
    if(b.home){let t=null,bd=130;for(const f of G.foes){if(f.dead||f.ghost||f===b.hit)continue;const d=Math.hypot(f.x-b.x,f.y-f.h*.5-b.y);if(d<bd){bd=d;t=f}}if(t){const a=Math.atan2(t.y-t.h*.5-b.y,t.x-b.x);b.vx+=(Math.cos(a)*7.2-b.vx)*.11;b.vy+=(Math.sin(a)*7.2-b.vy)*.11}}
    b.life--;b.vy+=b.g;b.x+=b.vx;b.y+=b.vy;let end=b.life<=0;
    if(solidAt(b.x,b.y)){end=true;landed(b)}
    if(!end)for(const f of G.foes){if(f.dead||f.ghost||f===b.hit)continue;if(Math.abs(b.x-f.x)<f.w/2+b.r&&b.y>f.y-f.h-b.r&&b.y<f.y+b.r){if(b.k==='weight')landed(b);else if(Trouble.catches(f,b)){end=true;break}else{harm(f,b.dmg,b.soil,b.vx);if(b.k!=='chunk')gain(b.k,b.dmg);splat(b.x,b.y,b.k==='sling'?2:4,false,b.k==='sling'?3:4);if(b.k==='spatter'&&b.lv>1)bloom(b);if(b.cloud){b.cloud=0;Cloud.put(b.x,f.y,32,170)}}if(b.pierce){b.pierce--;b.hit=f}else end=true;break}}
    if(!end)for(const u of G.items)if(u.k==='urn'&&!u.gone&&Math.abs(b.x-u.x)<14&&b.y>u.y-26&&b.y<u.y+4){breakUrn(u);end=b.k!=='weight';break}
    if(!end)S[n++]=b;else shed(b)}S.length=n;G.shots=S.concat(G.shots)}
function landed(b){if(b.k==='weight'){splat(b.x,b.y,18,true,6);splat(b.x,b.y-8,8,true);surface(b,2.3);for(let i=0;i<4;i++)stain(b.x+rnd(-34,34),b.y+rnd(-22,2),false,rnd(.7,1.2));blast(b.x,b.y,46);Snd.play('boom');G.shake=Math.max(G.shake,8);for(let i=0;i<5;i++)gas(b.x+rnd(-20,20),b.y+rnd(-14,8),.7);
    for(const f of G.foes)if(!f.dead&&!f.ghost&&Math.hypot(f.x-b.x,f.y-f.h/2-b.y)<(44+b.lv*12)*(Up.has('v4')?1.35:1)+f.w/2){harm(f,b.dmg+b.lv*8,b.soil,b.vx);gain('weight',b.dmg);freeze(4)}
    for(let i=0;i<b.lv*3;i++)G.shots.push({k:'chunk',lv:0,x:b.x-b.vx*2,y:b.y-b.vy*2-6,vx:rnd(-3.6,3.6),vy:rnd(-6,-3.4),g:.2,r:6,dmg:6,soil:10,life:90});
    LEVEL.walls.forEach((w,i)=>{if(!(G.save.walls>>i&1)&&b.x>w.x*T-14&&b.x<(w.x+w.w)*T+14&&b.y>w.y*T-14&&b.y<(w.y+w.h)*T+14)breakWall(i)});
    for(const u of G.items)if(u.k==='urn'&&!u.gone&&Math.hypot(u.x-b.x,u.y-b.y)<50)breakUrn(u);return}
  splat(b.x-b.vx*.5,b.y-b.vy*.5,b.k==='sling'?2:3);surface(b,b.k==='spatter'?.9:.8+(b.lv||0)*.2);Snd.play('splat');
  if(b.k==='spatter'&&b.lv>1)bloom(b);if(b.cloud)Cloud.put(b.x-b.vx,b.y-b.vy,32,170);
  if(b.k==='spatter'&&b.vy>0&&G.puddles.length<14){const j=Math.floor(b.y/T);if(!solidAt(b.x,j*T-3))G.puddles.push({x:b.x,y:j*T,t:260})}}
// stains stick to whichever face of the stone was hit
function surface(b,s){const px=b.x-b.vx,floor=b.vy>0&&!solidAt(px,b.y-b.vy-6)&&solidAt(px,b.y+4)&&!solidAt(b.x,Math.floor(b.y/T)*T-3);stain(floor?b.x:b.x-b.vx*.4,floor?Math.floor(b.y/T)*T+1:b.y-b.vy*.4,floor,s)}
function breakWall(i,quiet){const w=LEVEL.walls[i];for(let y=w.y;y<w.y+w.h;y++)for(let x=w.x;x<w.x+w.w;x++){map[y*LW+x]=0;if(!quiet)rubble(x*T+8,y*T+8,3)}dirty();if(!quiet){G.save.walls|=1<<i;Snd.play('stone');G.shake=10;Save.write()}}
// Dashing through a blow in the moment it lands. f is the enemy whose body touched him, and only counts while it is attacking.
const striking=f=>!f||/^(lunge|dive|swoop|charge|jump|slash|waltz)$/.test(f.st);
function relieved(from){const p=G.hero;p.saved=1;p.dashCd=0;p.inv=Math.max(p.inv,26);p.bile=Math.min(Gift.tank(),p.bile+25);p.rage=Math.min(100,p.rage+12);freeze(8);Snd.fart('g',1.1);Opt.thump(20);
  float(p.x,p.y-84,'RELIEVED','#ffe08a');for(let i=0;i<7;i++)gas(p.x+rnd(-26,26),p.y-rnd(4,40),rnd(.7,1.1));splat(p.x-p.face*8,p.y-14,12,true,6);
  for(const f of G.foes)if(!f.dead&&!f.ghost&&!f.harmless&&Math.hypot(f.x-p.x,f.y-f.h/2-p.y+20)<78+f.w/2)harm(f,Up.has('e7')?24:8,30,sgn(f.x-p.x));for(const f of G.foes)if(f.boss)Clench.bare(f,Up.has('e7')?270:170);
  if(!G.relHint&&!G.cut){G.relHint=1;UI.say('Straight through it. A relief: bile, gold, and he can dash again at once.')}}
function hurtHero(d,from,force,f){const p=G.hero;if(p.dash&&!force&&!p.saved&&!p.dead&&!G.cut&&!G.reck&&striking(f))return relieved(from);if(p.dead||G.cut||G.reck||(p.inv&&!force)||(force&&p.inv>CFG.hurtIframes-14&&d<900))return;if(!force)d=Math.max(1,Math.round(d*Diff().dmg));Opt.thump(35);
  G.hurtAt=G.t;p.hp-=d;p.inv=CFG.hurtIframes;p.hurt=24;p.dash=0;p.rage=Math.min(100,p.rage+6);Snd.play('hurt');freeze(5);G.shake=Math.max(G.shake,6);G.flash=5;p.vx=from&&!Up.has('v5')?-sgn(from-p.x)*2.6:0;p.vy=Math.min(p.vy,-2.8);
  if(p.hp<=0&&d<900&&Gift.breath()&&!p.spared){p.hp=1;p.spared=1;p.inv=120;Snd.play('bell');freeze(12);blast(p.x,p.y-20,70);float(p.x,p.y-70,'NOT YET','#ffe08a');if(!G.spareHint){G.spareHint=1;UI.say('Brother Stoolius’s last breath. It comes back at the next outhouse.')}return}
  if(p.hp<=0){p.hp=0;p.dead=1;p.vy=-3;G.save.deaths++;Save.write();Snd.play('die');Snd.duck(.15)}}
// ---- the Reckoning: silence, one fly, then weather
function reckon(){const p=G.hero;p.rage=0;Ledger.d.reck++;Ledger.sling(9000);Opt.thump([60,60,160]);let t=null,bd=1e9;for(const f of G.foes)if(!f.dead&&!f.ghost&&onScreen(f)){const d=Math.abs(f.x-p.x)-(f.boss?400:0);if(d<bd){bd=d;t=f}}
  G.reck={t:0,who:t};Bark.clear();Snd.duck(0,.03);Snd.buzz(1.5,.1);p.vx=0;p.inv=400;UI.say('')}
function reckStep(){const r=G.reck,p=G.hero;if(r.t===190&&r.wait-->0)return;r.t++; // the sky waits until he has finished speaking
  if(r.t===62){const q=Bark.verdict();r.wait=60;Snd.line(q[2]).then(s=>r.wait=s?Math.max(0,s*60-122):0);Snd.duck(0,.03);UI.caption('“'+q[1]+'”')}
  if(r.t>195){if(r.t===196){Snd.play('boom');Snd.fart('huge',1.1);Snd.duck(1,.05);UI.caption('')}G.shake=7;
    for(let q=0;q<2;q++){const big=Math.random()<.4;G.rain=G.rain||[];G.rain.push({x:G.cam.x+rnd(-40,G.view+40),y:G.cam.y-20,vx:rnd(-1,1),vy:rnd(8,12),i:big?2+(r.t>>1)%2:0,r:rnd(0,6),big})}
    if(r.t%40===0)Snd.fart(r.t%80?'w':'r',.7);
    if(r.t%12===0){Snd.play('splat');for(const f of G.foes)if(!f.dead&&!f.ghost&&onScreen(f)){harm(f,13,16,0,true);splat(f.x+rnd(-f.w/2,f.w/2),f.y-rnd(4,f.h),5,Math.random()<.4,5)}if(Opt.gore&&G.lens.length<5)G.lens.push(lensSpot());for(const u of G.items)if(u.k==='urn'&&!u.gone&&onScreen(u))breakUrn(u)}
    G.bolts.length=0}
  if(G.rain){for(const d of G.rain){d.x+=d.vx;d.y+=d.vy;d.r+=.15;if(solidAt(d.x,d.y)&&d.y>G.cam.y+30){splat(d.x,d.y,2,d.big);if(Math.random()<.5)stain(d.x,Math.floor(d.y/T)*T+1,true,d.big?2:1.2);d.gone=1}}G.rain=G.rain.filter(d=>!d.gone&&d.y<G.cam.y+VH+30)}
  if(r.t>345){G.reck=null;G.rain=null;p.inv=50;Bark.answer()}}
const onScreen=(e,m=20)=>e.x>G.cam.x-m&&e.x<G.cam.x+G.view+m&&e.y>G.cam.y-m&&e.y-(e.h||20)<G.cam.y+VH+m;
function drawHero(g){const p=G.hero;if(p.gone)return;if(p.lie)return spr(g,'hero',17,p.x,p.y+1,{flip:p.face<0});let i,legs=null,faint=1;const v=Math.abs(p.vx),wk=v<(CFG.walk+CFG.run)/2,moving=p.ground&&v>.5&&!p.dash,st=(wk?8:0)+Math.floor(p.anim)%8;
  if(!p.dead&&!G.reck&&!G.sup&&p.ground&&!p.dash&&(p.hug||LEVEL.id>3&&Pass.calm&&p.kneel)){spr(g,'gaps',p.hug?4:5,p.x,p.y+1,{flip:p.face<0});return}
  if(p.dead)i=p.ground?17:14;else if(G.reck)i=16;else if(G.sup)i=G.sup.k==='sling'?(G.sup.dy<-.8?11:10):G.sup.t<34?(G.sup.k==='weight'?11:15):p.ground?((G.t>>5)&1):9;else if(p.kneel)i=15;else if(p.hurt>8)i=14;else if(p.dash)i=13;
  else if(p.cast){i=p.castUp?11:moving&&!wk?12:10;if(moving)legs=st}   // the arm does its work, the legs keep going
  else if(!p.ground)i=p.vy<0?8:9;else if(moving){i=-1;legs=st}else i=(G.t>>5)&1;
  if(p.inv&&!G.reck&&!G.sup&&!p.dash&&!G.cut&&!p.dead&&(G.t>>2)&1&&p.hurt<9)faint=.45;
  const o={a:faint,flip:p.face<0,flash:p.hurt>19?'rgba(255,255,255,.9)':null},sq=p.land?Math.sin(p.land/11*3.14)*.11:!p.ground&&!p.dash?clamp(-p.vy,-4,6)*-.009:0,lean=p.skid?-p.face*.15*p.skid/9:moving&&!wk?p.face*.03:0;o.sy=1-sq;o.sx=1+sq*.7;o.rot=lean;
  const y=p.y+1;
  if(i<0)spr(g,'stride',legs,p.x,y,o);
  else if(legs!==null){ // full stride underneath, and only the outstretched arm of the casting pose on top
    const k=legs%4,dx=wk?0:[2,0,1,4][k],dy=wk?[1,2,1.5,0][k]:[3,5,2.5,1][k],x0=p.x+p.face*(wk?5:10);spr(g,'stride',legs,p.x,y,o);g.save();g.beginPath();g.rect(p.face>0?x0+dx:x0-dx-40,y-(wk?38:34)+dy,40,wk?15:11);g.clip();spr(g,'hero',i,p.x+p.face*dx,y+dy,{a:faint,flip:o.flip,flash:o.flash});g.restore()}
  else spr(g,'hero',i,p.x,y,o);
  if(p.rage>=SUPER_COST&&!p.dead&&G.t%(p.rage>=100?7:18)===0)part({sheet:'fx',i:12+(G.t>>1)%2,x:p.x+rnd(-18,18),y:p.y-rnd(20,58),vx:rnd(-.5,.5),vy:rnd(-.3,.3),life:26,s:.8,mid:1})}
