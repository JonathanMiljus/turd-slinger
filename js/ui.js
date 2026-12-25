// DOM layer: HUD, dialogue, title, pause, save codes, results.
const el=id=>document.getElementById(id);
const UI={
  show(id){for(const s of ['title','pause','codes','results','home'])el(s).hidden=s!==id;document.body.classList.toggle('playing',!id)},
  hud(){const p=G.hero;if(!p)return;const set=(k,v)=>{if(this['_'+k]!==v){this['_'+k]=v;return true}};
    if(set('hp',Math.ceil(p.hp/p.max*200)))el('hp').style.width=p.hp/p.max*100+'%';if(set('mx',p.max))el('hpw').style.width=118*p.max/100+'px';
    if(set('bi',Math.round(p.bile)))el('bile').style.width=p.bile+'%';if(set('ra',Math.floor(p.rage))){el('rage').style.width=p.rage+'%';document.body.classList.toggle('ready',p.rage>=SUPER_COST);document.body.classList.toggle('full',p.rage>=100);if(p.rage>=SUPER_COST&&!G.supHint&&!G.cut){G.supHint=1;this.say(In.touch?'Half the gold bar: tap the gold button for a super attack. Let it fill for the Reckoning.':'Half the gold bar: press F for a super attack. Let it fill for the Reckoning.')}}
    const L=spells(),s=L[p.spell]||L[0];const lv=form(s.id),full=p.rage>=100;if(set('su',full?'Reckoning':s.sup))el('supbtn').textContent=full?'Reckoning':s.sup;if(set('xp',s.id+Math.floor(G.save.xp[s.id]||0)))el('xp').style.width=(lv>1?100:((G.save.xp[s.id]||0)-EVOLVE[lv])/(EVOLVE[lv+1]-EVOLVE[lv])*100)+'%';
    if(set('sp',s.id+L.length+lv)){el('spname').textContent=s.names[lv]+' '+['I','II','III'][lv];this.icon(el('spicon'),'fx',s.icon);document.body.classList.toggle('hasspell',L.length>1);this.icon(el('btnicon'),'fx',s.icon)}
    const s2=G.save,deep=s2.ch===2,v3=s2.ch===3;if(set('ct',v3?'v'+s2.cats+'.'+s2.ruined:deep?'d'+s2.strays+'.'+s2.depth+'.'+s2.ruined:s2.cats)){el('cats').textContent=deep?s2.strays:bits(s2.cats)+(v3?' / 6':' / 7');el('deeds').textContent=deep?`Depth ${s2.depth} · ${s2.ruined} ${s2.ruined===1?'day':'days'} ruined`:v3?`${s2.ruined} ${s2.ruined===1?'day':'days'} ruined`:''}
    if(this.bossF&&set('bh',Math.ceil(this.bossF.hp)))el('bossbar').style.width=this.bossF.hp/this.bossF.max*100+'%';if(this.bossF&&set('bs',Math.round(this.bossF.soil)))el('bosssoil').style.width=this.bossF.soil/this.bossF.soilMax*100+'%'},
  icon(c,sheet,i){const[x,y,w,h]=FRAMES[sheet][i],g=c.getContext('2d'),k=Math.min(c.width/w,c.height/h);g.clearRect(0,0,c.width,c.height);g.drawImage(IMG.atlas,x,y,w,h,(c.width-w*k)/2,(c.height-h*k)/2,w*k,h*k)},
  boss(f){this.bossF=f;el('boss').hidden=!f;if(f)el('bossname').textContent=f.name},
  say(s){const n=el('hint');clearTimeout(this.ht);n.textContent=s;n.classList.toggle('on',!!s);if(s)this.ht=setTimeout(()=>n.classList.remove('on'),5200)},
  shout(s){const n=el('shout');n.textContent=s;n.classList.remove('go');void n.offsetWidth;n.classList.add('go')},
  card(a,b,c){const n=el('card');n.innerHTML='';for(const[t,x]of[['small',a],['b',b],['i',c]])if(x){const e=document.createElement(t);e.textContent=x;n.append(e)}n.classList.remove('go');void n.offsetWidth;n.classList.add('go')},
  caption(s){el('caption').textContent=s;el('caption').classList.toggle('on',!!s)},
  voiceOf:([who,txt,snd])=>snd&&(VOICES[snd]||snd.startsWith('vo_'))?snd:who&&SAYS[who+'|'+txt]||null,
  talk(lines,done){G.cut={lines,i:-1,done};Snd.ready(lines.map(l=>this.voiceOf(l)).filter(v=>v&&!v.startsWith('vo_')));In.clear();document.body.classList.add('cut');this.say('');this.next()},
  next(){const c=G.cut;if(!c)return;if(this.full&&this.shown<this.full.length){this.shown=this.full.length;el('line').textContent=this.full;return}
    c.i++;if(c.i>=c.lines.length)return this.endTalk();const[who,txt,snd]=c.lines[c.i];Snd.hush();
    const vo=this.voiceOf(c.lines[c.i]);if(vo)vo.startsWith('vo_')?Snd.voice(vo):Snd.line(vo);else Snd.play(snd||'ui');
    const f=el('face');f.hidden=!who;if(who)f.style.backgroundImage=`url(assets/face_${who}.webp)`;el('who').textContent=WHO(who);el('talk').hidden=false;el('talk').classList.toggle('right',who==='frankula'||who==='dracenstein'||who==='countess');
    this.full=txt;this.shown=0;c.age=0},
  talkStep(){const c=G.cut;if(!c||!this.full)return;c.age++;if(this.shown<this.full.length){this.shown=Math.min(this.full.length,this.shown+1.1);el('line').textContent=this.full.slice(0,Math.floor(this.shown))}},
  endTalk(){const c=G.cut;if(!c)return;G.cut=null;this.full=null;el('talk').hidden=true;document.body.classList.remove('cut');In.clear();Snd.hush();Snd.drop(c.lines.map(l=>this.voiceOf(l)));c.done&&c.done()},
  key(k){if(G.cut){if(G.cut.age>8&&(k==='ok'||k==='jump'||k==='fire'))this.next();if(k==='pause')this.endTalk();return}if(k==='pause'){if(G.mode==='play')this.pause();else if(G.mode==='pause')this.resume()}},
  // the credits stay up until somebody taps or presses a key. That first touch is also what lets a phone play the title music.
  opening(){const o=el('loading');G.mode='opening';o.classList.add('ready');el('loadmsg').textContent=In.touch?'Tap to begin':'Press any key';
    const go=e=>{if(e.metaKey||e.ctrlKey||e.altKey)return;removeEventListener('keydown',go);o.removeEventListener('click',go);Snd.init();o.classList.add('gone');setTimeout(()=>o.hidden=true,700);this.title()};addEventListener('keydown',go);o.addEventListener('click',go)},
  title(){G.mode='title';G.hero=null;this.boss(null);this.show('title');if(!this.ch)try{this.ch=+localStorage.getItem('turdslinger.last')||1}catch(e){this.ch=1}for(const b of document.querySelectorAll('[data-ch]'))b.classList.toggle('on',+b.dataset.ch===this.ch);const s=Save.load(),deep=this.ch===2;el('new').textContent=deep?(s?'New descent':'Descend'):'New game';el('title').classList.toggle('ch3',this.ch===3);el('chnote').textContent=this.ch===3?'The darkest house on the road. Somebody in it has the cat.':deep?'Halls that are dug as he goes. No two descents alike.':'The road, the sewer, the laboratory, and a missing cat.';el('continue').hidden=!s;el('new').classList.toggle('main',!s);el('erase').hidden=true;el('new').hidden=false;if(s)el('contnote').textContent=this.ch===3?`${bits(s.cats)} of 6 strays · ${this.clock(s.time)}`:deep?`Depth ${s.depth} · ${s.ruined} days ruined · halls of ${Descent.letters(s.seed)}`:`${bits(s.cats)} of 7 cats · ${this.clock(s.time)}`;el('contnote').hidden=!s;Snd.music('title')},
  clock:t=>`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,'0')}`,
  pause(){if(G.mode!=='play'||G.hero.dead)return;G.mode='pause';In.clear();this.show('pause');Snd.duck(.3);this.map();el('mapnote').textContent=G.save.ch===3?`${LEVEL.name} · ${bits(G.save.cats)} of 6 strays · ${G.save.deaths} deaths · ${this.clock(G.time)}`:G.save.ch===2?`Depth ${G.save.depth}: ${LEVEL.name} · ${G.save.strays} strays · ${G.save.deaths} deaths · halls of ${Descent.letters(G.save.seed)}`:`${bits(G.save.cats)} of 7 cats · ${bits(G.save.vials)} of 2 heart vials · ${G.save.deaths} deaths · ${this.clock(G.time)}`},
  resume(){G.mode='play';this.show(null);Snd.duck(1)},
  map(){const c=el('map'),g=c.getContext('2d'),k=3,W=LEVEL.w;c.width=W*k;c.height=LH*k;g.fillStyle='#0b0814';g.fillRect(0,0,c.width,c.height);
    for(const key of G.seen){const cxi=key%50,cyi=Math.floor(key/50);for(let j=0;j<8;j++)for(let i=0;i<8;i++){const x=cxi*8+i,y=cyi*8+j;if(x>=W||y>=LH)continue;const t=map[y*LW+x];
      g.fillStyle=t===1?'#1d1830':t===3?'#c98a3c':t===5?'#7fd3ff':t===2?'#8e86b8':{lab:'#5b2347',sewer:'#2f5a34',road:'#36407a',deep:LEVEL.id===3?'#3a2350':['#2f5a34','#6b2f36','#4a5f8c','#4a2468'][stratum(G.save.depth||1)]}[zoneAt(x*T,y*T+8)];g.fillRect(x*k,y*k,k,k)}}
    const dot=(x,y,r,f)=>{g.fillStyle=f;g.beginPath();g.arc(x*k,y*k,r,0,7);g.fill()},seen=(x,y)=>G.seen.has(Math.floor(y/8)*50+Math.floor(x/8));
    for(const s of LEVEL.sanctums)if(seen(s.x,s.y-1)){g.fillStyle='#8dff6a';g.fillRect(s.x*k-5,s.y*k-13,10,13)}
    LEVEL.cats.forEach((q,i)=>{if(seen(q.x,q.y-1)&&!(G.save.cats>>i&1))dot(q.x,q.y-1,5,'#ffd27a')});
    dot(G.hero.x/T,G.hero.y/T-1,8,'#fff');dot(G.hero.x/T,G.hero.y/T-1,5,'#ff2f4e');const sc=el('mapwrap');sc.scrollLeft=(G.hero.x/T/W)*sc.scrollWidth-sc.clientWidth/2},
  codes(from){this.from=from;this.show('codes');const c=G.save&&from==='pause'?Save.code():(Save.load()?(()=>{const g=G.save,t=G.time;G.save=Save.load();G.time=G.save.time;const r=Save.code();G.save=g;G.time=t;return r})():null);el('codebox').hidden=!c;el('code').textContent=c||'';el('codemsg').textContent='';el('codein').value=''},
  results(){G.mode='results';this.show('results');const s=G.save,n=bits(s.cats),t=G.time;const v=s.ch===3;el('below').hidden=v;el('endnote').textContent=v?'End of Chapter III. It has eight left. That will do.':'End of Chapter I. There is a hole in the laboratory floor. The cat is looking into it.';const r=v?(n===6&&!s.deaths?'Keeper of the Small Bell':n===6?'Friend of All Strays, Again':!s.deaths?'He Did Not Need the Candles':'He Went Back For It'):n===7&&s.deaths===0?'Porcelain Archmage':n===7?'Friend of All Strays':s.deaths===0?'Untouched by the Undead':t<600?'Swift Relief':'Reluctant Protector';
    el('rank').textContent=r;el('rcats').textContent=n+(v?' of 6':' of 7');el('rdeaths').textContent=s.deaths;el('rtime').textContent=this.clock(t)},
};
// Full screen. Android, iPad and computers: the browser's own full screen, entered by itself when a phone starts a game.
// iPhone (Safari, Chrome and the rest share one engine): pages may not do that, so the button explains the Home Screen icon, which opens with no browser at all.
const Full={d:document.documentElement,from:'title',
  can(){return !!(this.d.requestFullscreen||this.d.webkitRequestFullscreen)&&(document.fullscreenEnabled??document.webkitFullscreenEnabled??true)},
  on:()=>!!(document.fullscreenElement||document.webkitFullscreenElement),
  app:()=>navigator.standalone===true||matchMedia('(display-mode:fullscreen),(display-mode:standalone)').matches&&!Full.on(),
  enter(){if(!this.can()||this.on()||this.app())return;try{const f=this.d.requestFullscreen||this.d.webkitRequestFullscreen,p=f.call(this.d,{navigationUI:'hide'}),lock=()=>{try{const q=screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape');q&&q.catch&&q.catch(()=>{})}catch(e){}};p&&p.then?p.then(lock,()=>{}):lock()}catch(e){}},
  leave(){const f=document.exitFullscreen||document.webkitExitFullscreen;try{const p=f&&f.call(document);p&&p.catch&&p.catch(()=>{})}catch(e){}},
  toggle(){if(this.can())return this.on()?this.leave():this.enter();this.from=G.mode==='pause'?'pause':'title';UI.show('home')},
  back(){this.from==='pause'?UI.show('pause'):UI.title()},
  auto(){if(In.touch)this.enter()},
  setup(){const show=()=>{for(const id of['full','full2']){el(id).hidden=this.app();el(id).textContent=this.on()?'Leave full screen':'Full screen'}setTimeout(layout,60);setTimeout(layout,400)};show();
    for(const e of['fullscreenchange','webkitfullscreenchange'])document.addEventListener(e,()=>{show();if(!this.on()&&G.mode==='play'&&In.touch&&!G.cut)UI.pause()})},
};
function wire(){
  const fresh=()=>{Full.auto();start(UI.ch===3?Vespers.fresh():UI.ch===2?Descent.fresh(null,Save.carry()):Save.fresh(),true)};
  const on=(id,f)=>el(id).addEventListener('click',e=>{Snd.init();Snd.play('ui');f(e)});
  on('continue',()=>{Full.auto();start(Save.load())});on('new',()=>{if(Save.load()&&el('erase').hidden){el('erase').hidden=false;el('new').hidden=true;return}fresh()});
  on('erase',()=>fresh());for(const b of document.querySelectorAll('[data-ch]'))b.addEventListener('click',()=>{Snd.init();Snd.play('ui');UI.ch=+b.dataset.ch;UI.title()});on('below',()=>{UI.ch=2;const s=Save.load(2);start(s||Descent.fresh(null,G.save),!s)});on('codebtn',()=>UI.codes('title'));on('pcode',()=>{Save.write();UI.codes('pause')});
  on('resume',()=>UI.resume());on('quit',()=>{Save.write();Snd.duck(1);UI.title()});on('codeback',()=>UI.from==='pause'?UI.show('pause'):UI.title());
  on('copy',async()=>{try{await navigator.clipboard.writeText(el('code').textContent);el('codemsg').textContent='Copied.'}catch(e){const r=document.createRange();r.selectNodeContents(el('code'));const s=getSelection();s.removeAllRanges();s.addRange(r);el('codemsg').textContent='Selected. Copy it by hand.'}});
  on('load',function(){const s=Save.parse(el('codein').value);if(!s){el('codemsg').textContent='That code does not read. Check each letter.';return}el('codein').blur();Snd.duck(1);const old=s.ch===2&&Save.load(2);if(old&&old.depth>1&&this.sure!==el('codein').value){this.sure=el('codein').value;el('codemsg').textContent=`This replaces your descent at depth ${old.depth}. Press Load it again to go ahead.`;return}G.save=s;Save.wipe();start(s,s.ch===2&&s.depth===1&&!s.told)});
  for(const id of ['mute1','mute2'])on(id,()=>{Snd.mute(!Snd.muted);for(const i of['mute1','mute2'])el(i).textContent=Snd.muted?'Sound off':'Sound on'});
  on('again',()=>{G.save.cp=G.save.ch===3?2:3;Save.write();UI.title()});for(const id of['full','full2'])on(id,()=>Full.toggle());on('homeback',()=>Full.back());on('homecode',()=>UI.codes(Full.from));
  Full.setup();
  el('talk').addEventListener('pointerdown',e=>{if(!e.target.closest('#skip')&&G.cut&&G.cut.age>8){Snd.init();UI.next()}});el('skip').addEventListener('click',()=>UI.endTalk());
  el('pausebtn').addEventListener('click',()=>UI.pause());
  document.addEventListener('visibilitychange',()=>{if(document.hidden){if(G.mode==='play'&&!G.cut){UI.pause()}if(Snd.ctx)Snd.ctx.suspend()}else if(Snd.ctx)Snd.ctx.resume()});
  addEventListener('pointerdown',()=>Snd.ctx&&Snd.ctx.state!=='running'&&Snd.ctx.resume());
}
