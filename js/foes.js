// Common enemies. Sprites on the "enemy" sheet face LEFT.
const KIND={
  thrall:{w:18,h:42,hp:16,dmg:10,soilMax:34},bat:{w:22,h:18,hp:6,dmg:8,soilMax:12,fly:1},
  skeleton:{w:16,h:42,hp:20,dmg:10,soilMax:40},
  choir:{w:18,h:46,hp:16,dmg:9,soilMax:30,fly:1,thru:1},attendant:{w:20,h:42,hp:22,dmg:10,soilMax:44},gargoyle:{w:28,h:40,hp:40,dmg:14,soilMax:55},
  shabti:{w:16,h:32,hp:13,dmg:9,soilMax:26},embalm:{w:18,h:50,hp:30,dmg:11,soilMax:50},aunt:{w:24,h:44,hp:24,dmg:8,soilMax:40,fly:1,thru:1},
  pilgrim:{w:18,h:46,hp:24,dmg:10,soilMax:44},eel:{w:24,h:26,hp:26,dmg:12,soilMax:44},berg:{w:46,h:52,hp:84,dmg:13,soilMax:110},worm:{w:18,h:12,hp:8,dmg:7,soilMax:18},
  flat:{w:20,h:44,hp:18,dmg:10,soilMax:36},flea:{w:26,h:22,hp:12,dmg:9,soilMax:22},lampman:{w:18,h:50,hp:30,dmg:11,soilMax:50},
  netman:{w:18,h:46,hp:26,dmg:11,soilMax:46},bearer:{w:24,h:50,hp:38,dmg:12,soilMax:56},lion:{w:36,h:28,hp:18,dmg:11,soilMax:34},
  footman:{w:20,h:52,hp:34,dmg:10,soilMax:80},stopper:{w:26,h:44,hp:34,dmg:9,soilMax:56},guest:{w:18,h:46,hp:20,dmg:11,soilMax:40},
  breathless:{w:18,h:42,hp:22,dmg:10,soilMax:44},snowling:{w:18,h:20,hp:9,dmg:8,soilMax:16},
};
const makeFoe=([k,x,y,elite])=>{const f={k,x:x*T+8,y:y*T,vx:0,vy:0,face:-1,soil:0,foul:0,flash:0,t:Math.floor(rnd(0,90)),st:'wait',ground:false,...KIND[k],hx:x*T+8,hy:y*T,elite};LEVEL.scale(f,x);f.max=f.hp;return Trouble.give(f,x,y)};
// the crowd for today's difficulty. Works on the level's own list and never changes it, so friends still share the same halls.
function crowd(L){const n=Diff().crowd;if(n<0)return L.filter((_,i)=>i%3!==1);return n?L.concat(L.filter((_,i)=>i%2===0).map(beside).filter(Boolean)):L}
function beside([k,x,y]){const fly=KIND[k].fly,open=(X,Y)=>{const t=tile(X,Y);return t===0||t===2};
  for(const o of[2,-2,3,-3]){let ok=true;const X=x+o;for(let i=Math.min(x,X-1);i<=Math.max(x,X+1);i++)for(let j=1;j<4;j++)if(!open(i,y-j))ok=false;
    for(let i=X-1;ok&&!fly&&i<=X+1;i++){const t=tile(i,y);if(!(hard(t)||t===2))ok=false}if(ok)return[k,X,y,0]}return null}
function harm(f,d,soil=0,vx=0,quiet){if(f.dead||f.ghost)return;d/=Diff().hp;if(LEVEL.house&&!quiet)d*=1.15; // tougher enemies are the same enemies, each blow just counts for less. In Level IX he is angry
  if(f.k==='gargoyle'&&f.st==='wait'){f.st='wake';f.t=0;Snd.play('stone')}
  if(f.k==='bearer'&&shielded(f)){d*=.12;if(G.t-(f.clang||0)>14){f.clang=G.t;Snd.tone(900,420,.09,{type:'square',v:.06});for(let i=0;i<3;i++)part({c:'#ffd98a',r:.9,x:f.x+f.face*14,y:f.y-rnd(16,40),vx:f.face*rnd(1,2.6),vy:-rnd(.4,2),g:.14,life:14})}if(!G.shieldHint&&!G.cut){G.shieldHint=1;UI.say('Nothing gets past that shield. Get behind him, or wait until he swings.')}}
  if(!quiet){if(f.boss){if(Clench.tight(f)){d*=Diff().clench;Trouble.dull(f,'stone');if(!G.clenchHint&&!G.cut){G.clenchHint=1;UI.say('He is clenched. Make him miss, or dash through the blow, and he is open.')}}}else{const k=Trouble.soak(f,d,soil);d*=k;if(k<.2)soil*=.25}}
  const m=(f.foul?1.6:1)*(f.open||(f.bared>G.t?1.5:1))*(f.weak>G.t?1.25:1);f.hp-=d*m;f.flash=4;f.hitT=G.t;if(!quiet){Snd.play('splat');if(!G.reck)G.hero.rage=Math.min(100,G.hero.rage+d*(f.boss?.11:.5)*(LEVEL.gold||1))}
  if(!f.boss&&f.k!=='gargoyle')f.vx+=clamp(vx,-1,1)*.9;
  if(!f.foul){f.soil+=soil;if(f.soil>=f.soilMax){f.soil=f.soilMax;f.foul=f.boss?130:260;Snd.play('full');float(f.x,f.y-f.h-10,'BEFOULED','#c8ff5a');if(f.boss){freeze(9);orbs(f.x,f.y-f.h/2,BOSS_ORBS)}f.onFoul&&f.onFoul()}}
  if(f.hp<=0){f.hp=0;if(f.boss){freeze(16);Ledger.kill(f.k);undone(f)}else f.over=d*m>=20;f.onDeath?f.onDeath():killFoe(f)}}
// The body gets a moment to know it, then burst() in js/gore.js takes it apart its own way.
function killFoe(f){freeze(f.k==='gargoyle'?5:3);Ledger.kill(f.k);if(LEVEL.id>1)Descent.ruin(f);if(LEVEL.id>5)Ally.charge(3);if(f.foul&&Up.has('p3'))Cloud.put(f.x,f.y,40,200);if(Up.has('e6')&&!G.hero.ground){G.hero.air=0;G.hero.dashCd=0}f.dead=1;f.t=0;f.vy=0;f.vx=sgn(f.x-G.hero.x)*(f.over?1.4:.6);Snd.play('kill');if(Math.random()<.3)G.items.push({k:'heart',x:f.x,y:f.y-14,vy:-2,t:0})}
function foeStep(){const p=G.hero;
  for(const f of G.foes){f.t++;if(f.flash)f.flash--;
    if(f.dead){f.vx*=.92;f.vy+=.3;if(!f.thru||f.boss)moveBody(f);if(!f.boss&&f.dead===(POP[f.k]||1))burst(f);f.dead++;continue}
    if(f.foul){f.foul--;if(!f.foul)f.soil=0;if(f.t%26===0)part({c:'#5a3714',r:1.6,x:f.x+rnd(-f.w/2,f.w/2),y:f.y-rnd(4,f.h),vy:.4,g:.1,life:24})}else if(f.soil&&f.t%8===0&&G.t-(f.hitT||0)>150)f.soil=Math.max(0,f.soil-1);
    if(f.sung>0&&!f.boss){f.sung--;f.t--;f.vx*=.6;if(!f.fly&&!f.thru){f.vy=Math.min((f.vy||0)+.3,6);moveBody(f)}continue} // SCATMAN is singing: he can only sway
    if(f.boss){f.step();Clench.step(f)}
    else{if(Math.abs(f.x-G.cam.x-G.view/2)>G.view/2+150||Math.abs(f.y-G.cam.y-VH/2)>VH/2+120)continue;AI[f.k](f,p);Trouble.step(f);
      let slow=(f.foul?.45:1)*(f.weak>G.t?.5:1);if(f.ground&&G.puddles.some(q=>Math.abs(q.x-f.x)<20&&Math.abs(q.y-f.y)<4)){slow*=.5;if(!f.foul&&f.t%20===0)f.soil=Math.min(f.soilMax,f.soil+3)}
      const vx=f.vx;f.vx*=slow;if(f.thru){f.x+=f.vx;f.y+=f.vy}else moveBody(f);if(f.deck)Lagoon.deck(f);if(STRIDE[f.k]&&f.ground)f.anim=(f.anim||0)+Math.abs(f.vx)/STRIDE[f.k]*6;if(!f.wall)f.vx=vx}
    if(!f.ghost&&!p.dead&&!f.harmless&&f.st!=='wait'&&boxHit({x:f.x,y:f.y-2,w:f.w*.8,h:f.h*.85},p))hurtHero(f.dmg,f.x,false,f);
  }
  G.foes=G.foes.filter(f=>!(!f.boss&&f.dead>(POP[f.k]||1)));
}
// from the front, unless he is swinging, soiled, or the sky is falling
// a coal from the lamplighter's pole. It burns where it lands for a second
const ember=(x,y,vx,vy)=>G.bolts.push({k:'ember',x,y,vx,vy,r:6,dmg:8,life:150,step(b){if(!b.down){b.vy+=.17;b.x+=b.vx;b.y+=b.vy;if(solidAt(b.x,b.y+4)||tile(Math.floor(b.x/T),Math.floor((b.y+4)/T))===2&&b.vy>0){b.down=1;b.y=Math.floor((b.y+4)/T)*T;b.life=70}}if(touches(b,6,12)&&(!G.hero.inv||G.hero.dash&&!G.hero.saved)){hurtHero(b.dmg,b.x);return true}return false},draw(g,b){glow(g,b.x,b.y-6,24,'rgba(255,140,50,.9)',.6);spr(g,'town',b.down?12+(G.t>>3)%3*0:12,b.x,b.y+(b.down?1:8),{s:b.down?1.15:.7,a:Math.min(1,b.life/14),flip:(G.t>>3&1)>0})}});
const shielded=f=>!f.foul&&f.st!=='wind'&&!G.reck&&!G.sup&&(G.hero.x-f.x)*f.face>0;
const near=(f,p,dx,dy)=>Math.abs(p.x-f.x)<dx&&Math.abs(p.y-f.y)<dy;
const edgeAhead=f=>{if(f.deck)return false;const x=f.x+f.face*(f.w/2+4);const t=tile(Math.floor(x/T),Math.floor((f.y+4)/T));return !(hard(t)||t===2)};
const AI={
  thrall(f,p){f.vy=Math.min(f.vy+.3,6);if(f.st==='wait'&&near(f,p,230,90))f.st='walk';if(f.st==='wait')return;
    if(f.st==='coil'){f.vx*=.7;if(f.t>15){f.st='lunge';f.t=0;f.face=sgn(p.x-f.x);f.vx=f.face*2.8;Snd.play('throw')}return} // he gathers himself first, so it can be seen coming
    if(f.st==='lunge'){f.vx*=.97;if(f.t>38){f.st='walk';f.t=0}return}
    if(f.t%30===0||f.wall)f.face=f.wall?-f.wall:sgn(p.x-f.x);
    if(near(f,p,46,30)&&f.t>62&&!f.foul){f.st='coil';f.t=0;f.face=sgn(p.x-f.x);return}
    if(f.ground&&edgeAhead(f)){f.vx=0;return}f.vx+=clamp(f.face*.55-f.vx,-.1,.1)},
  bat(f,p){if(f.st==='wait'){if(near(f,p,170,130)){f.st='fly';f.t=0}f.vx=f.vy=0;return}
    f.face=sgn(p.x-f.x);if(f.st==='coil'){f.vx*=.82;f.vy=f.vy*.82-.05;if(f.t>15){f.st='dive';f.t=0;const d=Math.hypot(p.x-f.x,p.y-24-f.y);f.vx=(p.x-f.x)/d*3.2;f.vy=(p.y-24-f.y)/d*3.2}return}
    if(f.st==='dive'){if(f.t>40||f.ground||f.wall){f.st='fly';f.t=0}return}
    const ty=p.y-74+Math.sin(f.t*.07)*20;f.vx+=clamp((p.x+Math.sin(f.t*.03)*70-f.x)*.004,-.09,.09);f.vy+=clamp((ty-f.y)*.006,-.1,.1);f.vx=clamp(f.vx,-1.6,1.6);f.vy=clamp(f.vy,-1.5,1.5);
    if(f.t>100&&near(f,p,90,120)&&!f.foul){f.st='coil';f.t=0}},
  skeleton(f,p){f.vy=Math.min(f.vy+.3,6);if(f.st==='wait'){if(near(f,p,240,120)){f.st='walk';f.t=30}return}
    f.face=sgn(p.x-f.x);if(f.st==='wind'){f.vx=0;if(f.t===24){Snd.play('throw');const d=p.x-f.x,fl=42;G.bolts.push({k:f.k==='attendant'?'pail':'bone',x:f.x+f.face*8,y:f.y-44,vx:clamp(d/fl,-4,4),vy:clamp((p.y-30-(f.y-44))/fl-.13*fl/2,-6.5,1),g:.13,r:6,dmg:10,life:150})}if(f.t>46){f.st='walk';f.t=0}return}
    const d=Math.abs(p.x-f.x);let v=d>170?f.face*.5:d<90?-f.face*.6:0;if(v){const s=f.face;f.face=sgn(v);if(edgeAhead(f))v=0;f.face=s}f.vx+=clamp(v-f.vx,-.1,.1);
    if(f.t>78&&near(f,p,240,130)&&!f.foul){f.st='wind';f.t=0}},
  // a veiled singer: drifts through walls behind her candle, then holds a note at him
  choir(f,p){if(f.st==='wait'){f.vx=f.vy=0;if(near(f,p,200,130)){f.st='fly';f.t=0}return}f.face=sgn(p.x-f.x);
    if(f.st==='sing'){f.vx*=.9;f.vy*=.9;if(f.t===26){Snd.choir();const a=Math.atan2(p.y-24-(f.y-34),p.x-f.x);for(const o of[-.3,0,.3])G.bolts.push({k:'orb',x:f.x+f.face*10,y:f.y-34,vx:Math.cos(a+o)*1.9,vy:Math.sin(a+o)*1.9,r:6,dmg:8,life:170})}if(f.t>54){f.st='fly';f.t=0}return}
    const tx=p.x-f.face*78,ty=p.y-14+Math.sin(f.t*.05+f.hx)*16;f.vx=clamp(f.vx+clamp((tx-f.x)*.003,-.05,.05),-1.15,1.15);f.vy=clamp(f.vy+clamp((ty-f.y)*.005,-.06,.06),-.9,.9);if(f.t>130&&near(f,p,190,110)&&!f.foul){f.st='sing';f.t=0}},
  attendant(f,p){AI.skeleton(f,p)},
  // a pilgrim who has held his breath for a thousand winters. He fills up, and then he lets it go at somebody
  breathless(f,p){f.vy=Math.min(f.vy+.3,6);if(f.st==='wait'){f.vx=0;if(near(f,p,220,100)){f.st='walk';f.t=30}return}
    if(f.st==='wind'){f.vx=0;if(f.t<24)f.face=sgn(p.x-f.x);if(f.t===26)Snd.hiss(1900,400,.6,{v:.3,type:'bandpass',Q:.7});if(f.t>=26&&f.t<52&&f.t%5===1)breath(f.x+f.face*13,f.y-33,f.face*rnd(2.5,3.3),rnd(-.25,.5),{life:34,s:.8});if(f.t>78){f.st='walk';f.t=0}return}
    f.face=sgn(p.x-f.x);const d=Math.abs(p.x-f.x);let v=d>64?f.face*.6:0;if(v&&f.ground&&edgeAhead(f))v=0;f.vx+=clamp(v-f.vx,-.1,.1);if(f.t>70&&near(f,p,104,46)&&!f.foul){f.st='wind';f.t=0}},
  // somebody built him for fun
  snowling(f,p){f.vy=Math.min(f.vy+.28,6);if(f.st==='wait'){f.vx=0;if(near(f,p,180,90)){f.st='walk';f.t=0}return}
    if(f.st==='coil'){f.vx=0;if(f.t===13){const far=!near(f,p,74,60);f.face=sgn(p.x-f.x);f.vy=far?-3.7:-3;f.vx=f.face*(far?1.5:2.7);f.st=far?'hop':'lunge';f.t=0;Snd.play(far?'jump':'throw')}return}
    if(f.st==='hop'||f.st==='lunge'){if(f.ground&&f.t>4){f.st='walk';f.t=0;f.vx=0;for(let i=0;i<3;i++)part({c:'#e9f3ff',r:rnd(.8,1.8),x:f.x+rnd(-7,7),y:f.y,vx:rnd(-1,1),vy:-rnd(.3,1.2),g:.08,life:16})}return}
    f.vx*=.7;if(f.t>(f.foul?52:26)&&f.ground){f.st='coil';f.t=0}},
  // the staff of the House of Retention. The Footman keeps what he is given. Stop halfway and he hands it back
  footman(f,p){f.vy=Math.min(f.vy+.3,6);if(f.st==='wait'){f.vx=0;if(f.hp<f.max||near(f,p,220,80)){f.st='walk';f.t=20}return}
    if(f.st==='give'){f.vx=0;if(f.t<20)f.face=sgn(p.x-f.x);if(f.t===26){Snd.fart('w',.9,.7);Snd.play('spatter')}if(f.t>=26&&f.t<52){const d=(p.x-f.x)*f.face;if(d>0&&d<78&&p.y>f.y-46&&p.y<f.y+16)hurtHero(12,f.x);if(f.t%3===0)splat(f.x+f.face*rnd(16,64),f.y-rnd(0,20),3)}if(f.t===52){f.hp=Math.min(f.max,f.hp+f.max*.45);f.hitT=0;G.puddles.push({x:f.x+f.face*44,y:f.y,t:150})}if(f.t>66){f.st='walk';f.t=0}return}
    if(f.st==='wind'){f.vx=0;if(f.t<16)f.face=sgn(p.x-f.x);if(f.t===24){Snd.play('clang');Snd.tone(1100,700,.16,{type:'triangle',v:.14});const d=(p.x-f.x)*f.face;if(d>-8&&d<44&&p.y>f.y-46&&p.y<f.y+16)hurtHero(f.dmg,f.x)}if(f.t>48){f.st='walk';f.t=0}return}
    if(f.hp<f.max*.94&&G.t-(f.hitT||0)>84&&near(f,p,150,60)&&!f.foul){f.st='give';f.t=0;return}
    f.face=sgn(p.x-f.x);const d=Math.abs(p.x-f.x),sp=f.hp<f.max*.34?.34:f.hp<f.max*.67?.5:.74;let v=d>32?f.face*sp:0;if(v&&f.ground&&edgeAhead(f))v=0;f.vx+=clamp(v-f.vx,-.1,.1);if(f.t>50&&near(f,p,42,40)&&!f.foul){f.st='wind';f.t=0}},
  // she puts a cork in him. For a while the chosen spell will not come out. Then it does
  stopper(f,p){f.vy=Math.min(f.vy+.3,6);if(f.st==='wait'){f.vx=0;if(f.hp<f.max||near(f,p,210,80)){f.st='walk';f.t=20}return}
    if(f.st==='wind'){f.vx=0;if(f.t<22)f.face=sgn(p.x-f.x);if(f.t===32){Snd.play('stomp');G.shake=Math.max(G.shake,4);rubble(f.x+f.face*32,f.y-3,4);const d=(p.x-f.x)*f.face;if(d>-10&&d<54&&p.y>f.y-40&&p.y<f.y+16&&!p.inv&&!p.dash){hurtHero(f.dmg,f.x);if(!p.dead){p.cork=270;p.big=0;document.body.classList.add('corked');Snd.play('cork');if(!G.corkHint){G.corkHint=1;UI.say('She has put a stopper in him. The spell stays in until it pops. Slinging still works.')}}}}if(f.t>66){f.st='walk';f.t=0}return}
    f.face=sgn(p.x-f.x);const d=Math.abs(p.x-f.x);let v=d>38?f.face*.62:0;if(v&&f.ground&&edgeAhead(f))v=0;f.vx+=clamp(v-f.vx,-.1,.1);if(f.t>56&&near(f,p,54,42)&&!f.foul){f.st='wind';f.t=0}},
  // he has been waiting politely for three hundred years. He would rather nobody ran
  guest(f,p){f.vy=Math.min(f.vy+.3,6);if(f.st==='wait'){f.vx=0;f.look=near(f,p,80,50)?1:0;if(f.hp<f.max||near(f,p,58,40)&&!G.cut&&(p.dash||Math.abs(p.vx)>CFG.walk+.35)){f.st='rise';f.t=0;f.face=sgn(p.x-f.x);Snd.tone(300,180,.3,{type:'sawtooth',v:.07});float(f.x,f.y-58,'Excuse me.','#d8e8c0')}return}
    if(f.st==='rise'){f.vx=0;if(f.t>32){f.st='walk';f.t=0}return}
    if(f.st==='coil'){f.vx=0;if(f.t<12)f.face=sgn(p.x-f.x);if(f.t>17){f.st='lunge';f.t=0;f.vx=f.face*3.6;f.vy=-1.6;Snd.play('throw')}return}
    if(f.st==='lunge'){f.vx*=.975;if(f.t>30){f.st='walk';f.t=0}return}
    if(f.t%30===0||f.wall)f.face=f.wall?-f.wall:sgn(p.x-f.x);if(f.ground&&edgeAhead(f))f.vx=0;else f.vx+=clamp(f.face*1.5-f.vx,-.12,.12);if(f.t>46&&near(f,p,80,40)&&f.ground&&!f.foul){f.st='coil';f.t=0}},
  // the household under the temple. The small ones do the chores: they stand like ornaments until somebody walks in with dirty boots
  shabti(f,p){f.vy=Math.min(f.vy+.3,6);if(f.st==='wait'){f.vx=0;if(near(f,p,112,70)){f.st='walk';f.t=0;Snd.tap('china')}return}
    if(f.st==='wind'){f.vx=0;if(f.t<14)f.face=sgn(p.x-f.x);if(f.t===22){Snd.play('step');Snd.tap('china');const d=(p.x-f.x)*f.face;if(d>-6&&d<36&&p.y>f.y-30&&p.y<f.y+16)hurtHero(f.dmg,f.x)}if(f.t>42){f.st='walk';f.t=0}return}
    f.face=sgn(p.x-f.x);const d=Math.abs(p.x-f.x);let v=d>26?f.face*.95:0;if(v&&f.ground&&edgeAhead(f))v=0;f.vx+=clamp(v-f.vx,-.12,.12);if(f.t>38&&near(f,p,36,34)&&!f.foul){f.st='wind';f.t=0}},
  // he goes in through the nose. A very long reach, at the height of a face
  embalm(f,p){f.vy=Math.min(f.vy+.3,6);if(f.st==='wait'){f.vx=0;if(near(f,p,230,100)){f.st='walk';f.t=30}return}
    if(f.st==='wind'){f.vx=0;if(f.t<24)f.face=sgn(p.x-f.x);if(f.t===30){Snd.play('throw');f.vx=f.face*2.2}if(f.t>=30&&f.t<40){const d=(p.x-f.x)*f.face;if(d>0&&d<84&&p.y>f.y-28&&p.y-p.h<f.y-28)hurtHero(13,f.x)}if(f.t>66){f.st='walk';f.t=0}return}
    f.face=sgn(p.x-f.x);const d=Math.abs(p.x-f.x);let v=d>74?f.face*.66:d<44?-f.face*.5:0;if(v){const s=f.face;f.face=sgn(v);if(f.ground&&edgeAhead(f))v=0;f.face=s}f.vx+=clamp(v-f.vx,-.1,.1);if(f.t>62&&near(f,p,96,46)&&!f.foul){f.st='wind';f.t=0}},
  // she only wants to see how big he has got
  aunt(f,p){if(f.st==='wait'){f.ax??=f.x;f.vx=Math.cos(f.t*.021+f.hx)*.42;f.vy=Math.cos(f.t*.047+f.hx)*.36;f.face=sgn(f.vx)||1;if(near(f,p,190,130)){f.st='fly';f.t=0}return}
    if(f.st==='coil'){f.vx*=.86;f.vy*=.86;if(f.t<16)f.face=sgn(p.x-f.x);if(f.t>26){f.st='lunge';f.t=0;const d=Math.hypot(p.x-f.x,p.y-6-f.y)||1;f.vx=(p.x-f.x)/d*3.3;f.vy=(p.y-6-f.y)/d*3.3;Snd.play('throw')}return}
    if(f.st==='lunge'){f.vx*=.97;f.vy*=.97;if(f.t>30){f.st='fly';f.t=0}return}
    f.face=sgn(p.x-f.x);if(f.foul){f.vx*=.9;f.vy=f.vy*.9+.02;return}const tx=p.x-f.face*62,ty=p.y-12+Math.sin(f.t*.06+f.hx)*12;f.vx=clamp(f.vx+clamp((tx-f.x)*.004,-.07,.07),-1.4,1.4);f.vy=clamp(f.vy+clamp((ty-f.y)*.006,-.08,.08),-1.1,1.1);if(f.t>84&&near(f,p,104,70)){f.st='coil';f.t=0}},
  // the drowned. He came for the crossing three hundred years ago and brought his flute
  pilgrim(f,p){f.vy=Math.min(f.vy+.3,6);if(f.st==='wait'){f.vx=0;if(near(f,p,220,110)){f.st='walk';f.t=30}return}
    if(f.st==='wind'){f.vx=0;if(f.t===2)Snd.tone(620,590,.4,{type:'sine',v:.09});if(f.t<20)f.face=sgn(p.x-f.x);if(f.t===26){Snd.play('throw');f.vx=f.face*2.4;const d=(p.x-f.x)*f.face;if(d>-8&&d<50&&p.y>f.y-46&&p.y<f.y+20)hurtHero(12,f.x);splash(f.x+f.face*26,f.y-4,5,.7)}if(f.t>54){f.st='walk';f.t=0}return}
    f.face=sgn(p.x-f.x);const d=Math.abs(p.x-f.x);let v=d>38?f.face*.7:0;if(v&&f.ground&&edgeAhead(f))v=0;f.vx+=clamp(v-f.vx,-.1,.1);if(f.t>56&&near(f,p,58,44)&&!f.foul){f.st='wind';f.t=0}},
  // it lives in the pipe. It has never needed to go anywhere
  eel(f,p){f.vx=0;f.vy=Math.min(f.vy+.3,6);if(f.st==='wait'||f.st==='hide'){if(f.t<(f.foul?70:34))return;if(near(f,p,150,70)){f.st='coil';f.t=0;f.face=sgn(p.x-f.x);splash(f.x,f.y-6,6,.8)}return}
    if(f.st==='coil'){if(f.t>26){f.st='lunge';f.t=0;Snd.play('dash')}return}
    if(f.st==='lunge'){const d=(p.x-f.x)*f.face;if(f.t<13&&d>0&&d<92&&p.y>f.y-34&&p.y-p.h<f.y-4)hurtHero(f.dmg,f.x);if(f.t>22){f.st='limp';f.t=0}return}
    if(f.t>52){f.st='hide';f.t=0}},
  // everything the city poured down the sink, and it has got up
  berg(f,p){f.vy=Math.min(f.vy+.3,6);if(f.st==='wait'){f.vx=0;if(near(f,p,230,110)){f.st='walk';f.t=20}return}
    if(f.st==='wind'){f.vx=0;if(f.t===40){Snd.fart('huge',.6);Snd.play('splat');for(const v of[-3.2,-1.7,1.7,3.2])grease(f.x+sgn(v)*16,f.y-44,v,-3.6);G.shake=Math.max(G.shake,4)}if(f.t>66){f.st='walk';f.t=0}return}
    if(f.t%60===0||f.wall)f.face=sgn(p.x-f.x);if(f.ground&&edgeAhead(f)){f.vx=0;f.face=sgn(p.x-f.x)}else f.vx+=clamp(f.face*.38-f.vx,-.05,.05);if(f.t>130&&near(f,p,150,90)&&!f.foul){f.st='wind';f.t=0}},
  worm(f,p){f.vy=Math.min(f.vy+.26,6);if(f.st==='wait')f.st='walk';if(f.st==='lunge'){if(f.ground&&f.t>4){f.st='walk';f.t=0;f.vx=0}return}f.vx*=.75;f.face=sgn(p.x-f.x);if(f.ground&&f.t%4===0)f.vx=f.face*.7;if(f.t>(f.foul?80:46)&&f.ground){f.st='lunge';f.t=0;f.vy=-rnd(3.4,4.4);f.vx=clamp((p.x-f.x)/32,-2.6,2.6)}},
  // the city's own. One was a tailor. He lies in the street like a rug until somebody walks past
  flat(f,p){f.vy=Math.min(f.vy+.3,6);if(f.st==='wait'){f.vx=0;f.h=10;if(near(f,p,G.arena?900:74,60)){f.st='rise';f.t=0;Snd.play('skid')}return}
    if(f.st==='rise'){f.vx=0;if(f.t>22){f.h=44;f.st='walk';f.t=0}return}f.h=44;
    if(f.st==='coil'){f.vx=0;f.face=sgn(p.x-f.x);if(f.t>20){f.st='lunge';f.t=0;f.vx=f.face*3.2;Snd.play('throw')}return}
    if(f.st==='lunge'){f.h=24;f.vx*=.93;if(f.t>30){f.st='walk';f.t=0}return}
    if(f.t%34===0||f.wall)f.face=f.wall?-f.wall:sgn(p.x-f.x);if(f.ground&&edgeAhead(f)){f.vx=0;if(f.t%20===0)f.face=sgn(p.x-f.x);return}f.vx+=clamp(f.face*.6-f.vx,-.1,.1);if(near(f,p,56,30)&&f.t>40&&!f.foul){f.st='coil';f.t=0}},
  // it came with the foot
  flea(f,p){f.vy=Math.min(f.vy+.27,6);if(f.st==='wait'){f.vx=0;if(near(f,p,200,110)){f.st='walk';f.t=0}return}
    if(f.st==='coil'){f.vx=0;if(f.t>14){const d=p.x-f.x;f.face=sgn(d);f.vy=-rnd(5,6.4);f.vx=clamp(d/40,-3.1,3.1);f.st='lunge';f.t=0;Snd.play('jump')}return}
    if(f.st==='hop'||f.st==='lunge'){if(f.ground&&f.t>4){f.st='walk';f.t=0;f.vx=0}return}
    f.vx*=.7;f.face=sgn(p.x-f.x);if(f.t>(f.foul?70:34)&&f.ground){f.st='coil';f.t=0}},
  lampman(f,p){f.vy=Math.min(f.vy+.3,6);if(f.st==='wait'){f.vx=0;if(near(f,p,230,110)){f.st='walk';f.t=30}return}
    if(f.st==='wind'){f.vx=0;if(f.t<22)f.face=sgn(p.x-f.x);if(f.t===28){Snd.play('dash');Snd.hiss(700,200,.3,{v:.2});f.vx=f.face*1.8;if((p.x-f.x)*f.face>-6&&(p.x-f.x)*f.face<56&&p.y>f.y-50)hurtHero(13,f.x);for(let i=0;i<3;i++)ember(f.x+f.face*32,f.y-10,f.face*(1.4+i*.8),-2.4-i*.5)}if(f.t>60){f.st='walk';f.t=0}return}
    f.face=sgn(p.x-f.x);const d=Math.abs(p.x-f.x);let v=d>60?f.face*.62:0;if(v&&f.ground&&edgeAhead(f))v=0;f.vx+=clamp(v-f.vx,-.1,.1);if(f.t>70&&near(f,p,104,50)&&!f.foul){f.st='wind';f.t=0}},
  // the arena's own dead. A long reach, a wall that walks, and something that was fed too well once
  netman(f,p){f.vy=Math.min(f.vy+.3,6);if(f.st==='wait'){f.vx=0;if(near(f,p,230,110)){f.st='walk';f.t=30}return}
    if(f.st==='wind'){f.vx=0;if(f.t<22)f.face=sgn(p.x-f.x);if(f.t===26){Snd.play('throw');f.vx=f.face*2.6}if(f.t>=26&&f.t<36&&(p.x-f.x)*f.face>0&&(p.x-f.x)*f.face<62&&p.y>f.y-44&&p.y-p.h<f.y-16)hurtHero(12,f.x);if(f.t>58){f.st='walk';f.t=0}return}
    f.face=sgn(p.x-f.x);const d=Math.abs(p.x-f.x);let v=d>54?f.face*.72:d<34?-f.face*.5:0;if(v){const s=f.face;f.face=sgn(v);if(f.ground&&edgeAhead(f))v=0;f.face=s}f.vx+=clamp(v-f.vx,-.1,.1);if(f.t>54&&near(f,p,72,40)&&!f.foul){f.st='wind';f.t=0}},
  bearer(f,p){f.vy=Math.min(f.vy+.3,6);if(f.st==='wait'){f.vx=0;if(near(f,p,220,100)){f.st='walk';f.t=0}return}
    if(f.st==='wind'){f.vx=0;if(f.t===28){Snd.play('dash');f.vx=f.face*2.2}if(f.t>=28&&f.t<37&&(p.x-f.x)*f.face>-8&&(p.x-f.x)*f.face<46&&p.y>f.y-56)hurtHero(15,f.x);if(f.t>70){f.st='walk';f.t=0}return}
    if(f.t%46===0)f.face=sgn(p.x-f.x);let v=near(f,p,34,60)?0:f.face*.5;if(v&&f.ground&&edgeAhead(f))v=0;f.vx+=clamp(v-f.vx,-.08,.08);if(f.t>50&&near(f,p,50,46)&&(p.x-f.x)*f.face>0&&!f.foul){f.st='wind';f.t=0}},
  lion(f,p){f.vy=Math.min(f.vy+.3,6);if(f.st==='wait'){f.vx=0;if(near(f,p,210,80)){f.st='walk';f.t=0;Snd.tone(150,70,.5,{type:'sawtooth',v:.09})}return}
    if(f.st==='coil'){f.vx=0;if(f.t<14)f.face=sgn(p.x-f.x);if(f.t>19){f.st='lunge';f.t=0;f.vy=-3.5;f.vx=f.face*3.7;Snd.play('throw')}return}
    if(f.st==='lunge'){if(f.ground&&f.t>5){f.st='walk';f.t=0;f.vx*=.3}return}
    if(f.t%34===0||f.wall)f.face=f.wall?-f.wall:sgn(p.x-f.x);if(f.ground&&edgeAhead(f)){f.vx=0;if(near(f,p,150,90))f.face=sgn(p.x-f.x)}else f.vx+=clamp(f.face*(f.t<26?.5:1.65)-f.vx,-.12,.12);if(f.t>44&&near(f,p,96,40)&&f.ground&&!f.foul){f.st='coil';f.t=0}},
  gargoyle(f,p){if(f.st==='wait'){f.vx=0;f.vy=Math.min(f.vy+.3,6);if(near(f,p,96,90)){f.st='wake';f.t=0;Snd.play('stone')}return}
    f.face=sgn(p.x-f.x);if(f.st==='wake'){f.vx=0;f.vy=0;if(f.t%4===0)rubble(f.x,f.y-20,1);if(f.t>34){f.st='fly';f.t=0}return}
    if(f.foul){f.vy=Math.min(f.vy+.3,6);f.vx*=.9;f.st='fly';f.t=0;f.down=1;return}f.down=0;
    if(f.st==='swoop'){f.vy-=.075;if(f.t>58){f.st='fly';f.t=0}return}
    const tx=p.x-f.face*92,ty=p.y-74;f.vx+=clamp((tx-f.x)*.004,-.08,.08);f.vy+=clamp((ty-f.y)*.006,-.1,.1);f.vx=clamp(f.vx,-1.7,1.7);f.vy=clamp(f.vy,-1.7,1.7);
    if(f.t>96&&near(f,p,170,130)){f.st='swoop';f.t=0;f.vx=f.face*3.3;f.vy=2.4;Snd.play('throw')}},
};
// Walkers with a standing picture and one step: [standing, step], or two of each. The step falls, he comes up over the leg, and he rocks to the other side for the next one, so left and right can be told apart
const GAIT={netman:[0,1],bearer:[6,7],lampman:[12,13],flat:[2,3],pilgrim:[0,1],berg:[12,13],shabti:[0,1],embalm:[6,7],footman:[0,1],stopper:[6,7],breathless:[2,1,0,3]};
function gait(f,o){const u=(f.anim||0)%6,h=u%3,side=u<3?1:-1,up=Math.sin(h/3*Math.PI);o.rot=(o.rot||0)+side*(1-up*.4)*(f.k==='breathless'?.05:.035);o.sy=(o.sy||1)*(.985+up*.03);const w=GAIT[f.k];return w[(h<1.75?1:0)+(u<3?0:w.length-2)]}
function drawFoe(g,f){if(f.ghost&&!f.draw)return;if(f.draw){f.draw(g);drawFlies(g,f);return}
  if(!onScreen(f,60))return;const a=f.t,o={flip:f.face>0,flash:f.flash>1?'rgba(255,255,255,.75)':null,soil:f.soil/f.soilMax,s:f.s||1};let i;const tell=!f.dead&&(f.st==='coil'||f.st==='wind'&&f.t<24||f.st==='sing'&&f.t<26);if(tell&&!o.flash&&G.t%8<4)o.flash='rgba(255,60,60,.38)';if(f.elite&&!f.dead)glow(g,f.x,f.y-f.h/2,f.h*.8,'rgba(255,190,60,.7)',.3+Math.sin(G.t*.1)*.08);
  if(f.k==='worm'){drawWorm(g,f);drawFlies(g,f);return}
  if(f.k==='thrall')i=f.st==='lunge'?4:f.st==='wait'?0:(a>>3)%4;
  if(f.k==='bat'){i=f.st==='dive'?10:6+[0,1,2,1][(a>>2)%4];o.mid=1}
  if(f.k==='skeleton')i=f.st==='wind'?(f.t<24?15:16):Math.abs(f.vx)>.2?13+((a>>3)&1):12;
  if(f.k==='gargoyle'){i=f.st==='wait'||f.st==='wake'?18:f.down?22:f.st==='swoop'?21:19+((a>>3)&1)}
  if(f.k==='choir')i=f.st==='sing'?(f.t<18?3:4):(a>>4)%3;if(f.k==='attendant')i=6+(f.st==='wind'?(f.t<24?3:4):Math.abs(f.vx)>.2?1+((a>>3)&1):0);
  if(f.k==='breathless')i=f.st==='wind'?(f.t<26?4:5):Math.abs(f.vx)>.12?Math.floor(f.anim||0)%4:0;if(f.k==='snowling')i=f.dead?10:{coil:7,hop:8,lunge:9}[f.st]??6;
  const ring={netman:0,bearer:6,lion:12}[f.k];if(ring!=null){const m=Math.abs(f.vx)>.14&&!f.dead;i=ring+(f.st==='wind'?(f.t<(f.k==='bearer'?28:26)?4:5):f.st==='coil'?4:f.st==='lunge'?5:m?1+Math.floor((f.anim||0)/2)%3:0)}
  if(f.k==='flat')i=f.st==='wait'?0:f.st==='rise'?(f.t<11?1:2):f.st==='coil'?4:f.st==='lunge'?5:2+(Math.abs(f.vx)>.12?Math.floor((f.anim||0)/3)%2:0);if(f.k==='flea')i=6+(f.st==='coil'?1:f.st==='lunge'||f.st==='hop'?(f.vy<-1?2:3):f.t<6?4:f.t>24?5:0);if(f.k==='lampman')i=12+(f.st==='wind'?(f.t<28?4:5):Math.abs(f.vx)>.14&&!f.dead?1+Math.floor((f.anim||0)/2)%3:0);
  let off=0,x9=0;if(f.k==='shabti')i=f.dead?5:f.st==='wind'?(f.t<22?3:4):Math.abs(f.vx)>.14?1+Math.floor((f.anim||0)/3)%2:0;if(f.k==='embalm')i=6+(f.dead?5:f.st==='wind'?(f.t<30?3:4):Math.abs(f.vx)>.12?1+Math.floor((f.anim||0)/3)%2:0);if(f.k==='aunt'){i=12+(f.dead?5:f.foul?4:f.st==='coil'?2:f.st==='lunge'?3:Math.abs(f.vx)>.7?1:0);off=8*-f.face;if(!f.dead)o.sy=1+Math.sin(G.t*.08+f.hx)*.02}
  if(f.k==='footman'){const q=f.hp/f.max;i=f.dead?4:f.st==='give'?(f.t<26?4:5):q<.34?4:q<.67?3:Math.abs(f.vx)>.14?1+Math.floor((f.anim||0)/3)%2:0;if(f.st==='wind'&&f.t<24)x9=Math.sin(G.t*2)*1.2;if(!f.dead&&q<.67)o.sx=1+Math.sin(G.t*.2)*.03*(1.4-q)}if(f.k==='stopper')i=6+(f.dead?5:f.st==='wind'?(f.t<30?3:4):Math.abs(f.vx)>.14?1+Math.floor((f.anim||0)/3)%2:0);if(f.k==='guest')i=12+(f.dead?2:f.st==='wait'?f.look||0:f.st==='rise'||f.st==='coil'?2:f.st==='lunge'?5:Math.abs(f.vx)>.2?3+Math.floor((f.anim||0)/3)%2:2);
  if(f.k==='pilgrim')i=f.st==='wind'?(f.t<26?4:5):Math.abs(f.vx)>.14&&!f.dead?1+Math.floor((f.anim||0)/2)%3:0;if(f.k==='berg')i=12+(f.dead?5:f.st==='wind'?(f.t<40?3:4):Math.abs(f.vx)>.1?1+Math.floor((f.anim||0)/3)%2:0);
  if(f.k==='eel'){i=6+(f.dead?4:{coil:1,lunge:f.t<11?2:3,limp:4}[f.st]??0);off=(i===8?36:i===9?38:i===7?-2:4)*f.face}
  let sheet=f.k==='footman'||f.k==='stopper'||f.k==='guest'?'butler':f.k==='shabti'||f.k==='embalm'||f.k==='aunt'?'tombfoe':i!=null&&(f.k==='pilgrim'||f.k==='berg'||f.k==='eel')?'lagfoe':f.k==='flat'||f.k==='flea'||f.k==='lampman'?'cityfoe':ring!=null?'gladius':f.k==='breathless'||f.k==='snowling'?'frost':f.k==='choir'||f.k==='attendant'?'vesper':'enemy';if(!f.dead&&f.st==='walk'&&Math.abs(f.vx)>.12&&(f.k==='thrall'||f.k==='skeleton')){sheet='shamble';i=(f.k==='skeleton'?6:0)+Math.floor(f.anim||0)%6}else if(f.k==='thrall'&&f.st==='walk')i=0;
  const walks=GAIT[f.k]&&!f.dead&&f.ground!==false&&Math.abs(f.vx)>.12&&(f.st==='walk'||f.st==null)&&(f.k!=='footman'||f.hp/f.max>=.67);if(walks)i=gait(f,o);
  if(f.sung>0){o.rot=(o.rot||0)+Math.sin(G.t*.26)*.13;o.sy=(o.sy||1)*(1-Math.abs(Math.cos(G.t*.26))*.05)}
  let x=f.x+off+x9,y=f.y+1;if(f.st==='wake'||f.st==='coil')x+=Math.sin(G.t*2)*1.4;
  if(f.dead){o.flash=null;x+=dying(f,o,Math.min(1,f.dead/(POP[f.k]||1)),g)}
  if(o.mid)y-=9;Trouble.under(g,f,o);spr(g,sheet,i,x,y,o);Trouble.over(g,f);drawFlies(g,f)}
function drawFlies(g,f){if(!f.foul||f.dead)return;const n=f.boss?7:4;for(let i=0;i<n;i++){const a=G.t*(.09+i*.013)+i*2.1;spr(g,'fx',12+((G.t+i)>>1)%2,f.x+Math.cos(a)*(f.w*.7+6),f.y-f.h*.6+Math.sin(a*1.7)*f.h*.4,{mid:1,s:.95,flip:Math.sin(a)>0})}}
// ---- enemy projectiles
G.bolts=[];
function boltStep(){const p=G.hero,B=G.bolts;let n=0;for(const b of B){b.life--;b.t=(b.t||0)+1;if(b.step){const gone=b.step(b);if(!B.length)return;if(!gone&&b.life>0)B[n++]=b;continue} // looks after itself, see js/pass.js
    b.vy+=b.g||0;b.x+=b.vx;b.y+=b.vy;if(b.wave!=null)b.y=b.y0+Math.sin(b.t*.07+b.wave)*9;let end=b.life<=0;
    if(b.k==='bolt'){if(b.t===b.tell){Snd.play('zap');G.shake=Math.max(G.shake,5)}if(b.t>=b.tell&&b.t<b.tell+14&&Math.abs(p.x-b.x)<15+p.w/2&&p.y>b.y-210)hurtHero(b.dmg,b.x)}
    else{if(b.k==='wave'){if(solidAt(b.x+sgn(b.vx)*6,b.y-8)||!hard(tile(Math.floor(b.x/T),Math.floor((b.y+3)/T))))end=true}
      else if(solidAt(b.x,b.y)&&b.k!=='orb'){end=true;for(let i=0;i<(b.k==='pail'?7:1);i++)part({c:b.k==='pail'?'#bfeaff':'#d9d2b8',r:2,x:b.x,y:b.y,vx:b.k==='pail'?rnd(-2,2):0,vy:b.k==='pail'?rnd(-2.4,0):0,g:b.k==='pail'?.18:0,life:b.k==='pail'?22:12})}
      const cy=b.k==='wave'?b.y-10:b.y;if(Math.abs(p.x-b.x)<p.w/2+b.r&&cy>p.y-p.h-b.r&&cy<p.y+b.r){if(!p.inv||p.dash&&!p.saved){hurtHero(b.dmg,b.x);end=b.k!=='wave'||end}}}
    if(!B.length)return; // a hit can end the fight or his life, and that sweeps the air clean while this is still counting
    if(!end)B[n++]=b}B.length=n}
function drawBolts(g){for(const b of G.bolts){if(b.draw){b.draw(g,b);continue}
  if(b.k==='bone')spr(g,'fx',14,b.x,b.y,{mid:1,rot:b.t*.35});
  if(b.k==='pail'){for(let i=0;i<4;i++){g.fillStyle=i?'rgba(130,210,255,.85)':'#e8fbff';g.beginPath();g.arc(b.x-b.vx*i*1.3+Math.sin(b.t*.5+i)*2,b.y-b.vy*i*1.3,5.4-i*1.1,0,7);g.fill()}}
  if(b.k==='orb'){glow(g,b.x,b.y,22,'rgba(255,30,50,.8)',.6);spr(g,'fx',15,b.x,b.y,{mid:1,rot:b.t*.12,s:.85+Math.sin(b.t*.4)*.1})}
  if(b.k==='wave')spr(g,'fx',16,b.x,b.y+1,{flip:b.vx>0,a:Math.min(1,b.life/14)});
  if(b.k==='bolt'){if(b.t<b.tell){g.fillStyle=`rgba(255,50,70,${.18+.35*(b.t/b.tell)})`;const w=1+3*(1-b.t/b.tell);g.fillRect(b.x-w/2,b.y-210,w,210);glow(g,b.x,b.y,16,'rgba(255,30,50,.8)',.7)}else spr(g,'fx',17,b.x,b.y+4,{a:clamp((b.tell+22-b.t)/12,0,1),flip:b.t&2})}
}}
