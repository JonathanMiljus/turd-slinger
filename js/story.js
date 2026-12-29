// Arena triggers, boss cutscenes and the ending.
const setGates=(a,on)=>{for(const[x,y,h]of a.gates)for(let j=y;j<y+h;j++)map[j*LW+x]=on?6:0;};
const Story={
  check(){const p=G.hero,s=G.save;if(G.cut||p.dead||G.arena)return;if(LEVEL.id>1)return Descent.check();
    const F=LEVEL.arenas.frank,D=LEVEL.arenas.drac;
    if(!s.boss1&&p.x>F.trigger*T&&p.x<F.x1*T&&p.y<=F.y*T+2&&p.ground)this.frank();
    else if(!s.done&&p.x>D.trigger*T&&p.ground)this.drac()},
  enter(a){G.arena=a;setGates(a,1);Snd.play('stone');G.shots.length=0;G.sup=null;G.mono=null;G.tides.length=0;Snd.duck(1);G.hero.vx=0;Snd.ahead(tune('boss'))},
  frank(){const a=LEVEL.arenas.frank;this.enter(a);Snd.music('omen');const f=makeFrankula((a.x1-7)*T,a.y*T),d={k:'drac',ghost:1,x:(a.x1-2)*T,y:a.y*T,w:20,h:70,a:1,t:0,step(){},boss:1,draw(g){spr(g,'drac',this.i||0,this.x,this.y+1,{a:this.a})}};f.ghost=0;f.harmless=1;G.foes.push(f,d);
    UI.talk(SCRIPT.frank,()=>{f.harmless=0;let n=0;const iv=()=>{d.i=6;d.a-=.05;if(d.a>0)setTimeout(iv,25);else G.foes=G.foes.filter(q=>q!==d)};iv();Snd.play('tele');G.boss=f;UI.boss(f);Snd.music(tune('boss'))})},
  frankDown(){G.bolts.length=0;UI.boss(null);Snd.music(null);Snd.ahead('stage2');G.hero.inv=200;
    after(90,()=>{Snd.music('stage2');UI.talk(SCRIPT.frankEnd,()=>{const s=G.save;s.boss1=1;G.boss=null;const a=G.arena;setGates(a,0);G.arena=null;Snd.play('stone');G.items.push({k:'relic',id:'weight',f:13,x:206*T,y:a.y*T-6,t:0});Snd.music(tune('stage'));s.cp=2;Save.write()})})},
  drac(){const a=LEVEL.arenas.drac;this.enter(a);const f=makeDracenstein(326*T,a.y*T);f.harmless=1;G.foes.push(f);
    UI.talk(SCRIPT.drac,()=>{f.harmless=0;G.boss=f;UI.boss(f);Snd.music(tune('boss'))})},
  dracMid(){G.bolts.length=0;UI.talk(SCRIPT.dracMid.slice(0,1),()=>{const a=G.arena,f=makeFrankula((a.x0+5)*T,(a.y-14)*T,true);f.st='jump';f.t=0;f.vy=1;f.face=1;G.foes.push(f);after(50,()=>UI.talk(SCRIPT.dracMid.slice(1)))})},
  dracDown(){const s=G.save;G.bolts.length=0;UI.boss(null);Snd.music(null);G.hero.inv=9999;for(const f of G.foes)if(f.k==='frankula'&&f.st!=='sat'){f.hp=0;f.ghost=1;f.st='sat';f.t=0;f.vx=0}
    for(let i=0;i<8;i++)after(i*14,()=>{const d=G.foes.find(f=>f.k==='dracenstein');if(d){splat(d.x+rnd(-20,20),d.y-rnd(10,60),8,true);Snd.play('splat');G.shake=6}});
    after(64,()=>Snd.music('omen'));after(150,()=>{UI.talk(SCRIPT.end,()=>{s.done=1;s.cats|=64;Snd.meow('m_late');Save.write();G.items.push({k:'cat7',x:G.hero.x+26,y:G.arena.y*T,t:0});G.hero.kneel=9999;after(110,()=>{Snd.music('victory');UI.results()})})})},
};
const timers=[];const after=(n,fn)=>timers.push([n,fn]);
function timerStep(){for(let i=timers.length-1;i>=0;i--)if(--timers[i][0]<=0){const f=timers[i][1];timers.splice(i,1);f()}}
