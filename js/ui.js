// DOM layer: HUD, dialogue, title, pause, save codes, results.
const el=id=>document.getElementById(id);
const UI={
  show(id){for(const s of ['title','pause','codes','results','home'])el(s).hidden=s!==id;document.body.classList.toggle('playing',!id)},
  hud(){const p=G.hero;if(!p)return;const set=(k,v)=>{if(this['_'+k]!==v){this['_'+k]=v;return true}};
    if(set('hp',Math.ceil(p.hp/p.max*200)))el('hp').style.width=p.hp/p.max*100+'%';if(set('mx',p.max))el('hpw').style.width=118*p.max/100+'px';
    if(set('bi',Math.round(p.bile)))el('bile').style.width=p.bile+'%';if(set('gu',G.t<(G.gulp||0)))el('bile').parentNode.classList.toggle('gulp',this._gu);if(set('ra',Math.floor(p.rage))){el('rage').style.width=p.rage+'%';document.body.classList.toggle('ready',p.rage>=SUPER_COST);document.body.classList.toggle('full',p.rage>=100);if(p.rage>=SUPER_COST&&!G.supHint&&!G.cut){G.supHint=1;this.say(In.touch?'Half the gold bar: tap the glowing button for a super attack. Let it fill for the Reckoning.':'Half the gold bar: press F for a super attack. Let it fill for the Reckoning.')}}
    const L=spells(),s=acting(),c=chosen();const lv=form(s.id),full=p.rage>=100;if(set('su',full?'Reckoning':s.sup))el('supbtn').textContent=full?'Reckoning':s.sup;if(set('xp',s.id+Math.floor(G.save.xp[s.id]||0)))el('xp').style.width=(lv>1?100:((G.save.xp[s.id]||0)-EVOLVE[lv])/(EVOLVE[lv+1]-EVOLVE[lv])*100)+'%';
    if(set('sp',s.id+L.length+lv)){el('spname').textContent=s.names[lv]+' '+['I','II','III'][lv];this.icon(el('spicon'),'fx',s.icon);}
    if(set('cs',c?c.id+L.length:'')){document.body.classList.toggle('hasspell',!!c);document.body.classList.toggle('twospells',L.length>2);if(c){el('castname').textContent=c.short;this.icon(el('casticon'),'fx',c.icon);const o=L[p.spell%(L.length-1)+1];this.icon(el('btnicon'),'fx',o.icon)}}
    if(c&&set('dr',p.bile<c.cost))el('castbtn').classList.toggle('dry',this._dr)
    const s2=G.save,deep=s2.ch===2,v3=s2.ch>=3,v4=s2.ch>=4;if(set('ct',v3?'v'+s2.ch+s2.cats+'.'+s2.ruined+'.'+s2.night+s2.done:deep?'d'+s2.strays+'.'+s2.depth+'.'+s2.ruined:s2.cats)){el('cats').textContent=s2.ch===5?Arena.count(s2):v4?Pass.count(s2):deep?s2.strays:bits(s2.cats)+(v3?' / 6':' / 7');el('deeds').textContent=deep?`Depth ${s2.depth} · ${s2.ruined} ${s2.ruined===1?'day':'days'} ruined`:v3?`${v4?bits(s2.cats)+' of 6 strays · ':''}${s2.ruined} ${s2.ruined===1?'day':'days'} ruined`:''}
    if(this.bossF&&set('bh',Math.ceil(this.bossF.hp)))el('bossbar').style.width=this.bossF.hp/this.bossF.max*100+'%';if(this.bossF&&set('bs',Math.round(this.bossF.soil)))el('bosssoil').style.width=this.bossF.soil/this.bossF.soilMax*100+'%'},
  icon(c,sheet,i){const[x,y,w,h]=FRAMES[sheet][i],g=c.getContext('2d'),k=Math.min(c.width/w,c.height/h);g.clearRect(0,0,c.width,c.height);g.drawImage(atlasOf(sheet),x,y,w,h,(c.width-w*k)/2,(c.height-h*k)/2,w*k,h*k)},
  boss(f){this.bossF=f;el('boss').hidden=!f;if(f)this.bossName(f.name)},bossName(s){el('bossname').textContent=s},
  say(s){const n=el('hint');clearTimeout(this.ht);n.textContent=s;n.classList.toggle('on',!!s);if(s)this.ht=setTimeout(()=>n.classList.remove('on'),5200)},
  // words on screen during play that the narrator also reads. He never talks over a scene, a bark or a boss, and stays quiet until the line is recorded (narrator|exact words)
  tell(words,shown=words){this.say(shown);this.read(words)},
  read(words){const id=SAYS['narrator|'+words];if(id&&!G.cut&&(!G.boss||G.mode==='results')&&!Bark.cur&&!Snd.vo&&!Snd.pend)Snd.line(id)},
  shout(s){const n=el('shout');n.textContent=s;n.classList.remove('go');void n.offsetWidth;n.classList.add('go')},
  card(a,b,c){const n=el('card');n.innerHTML='';for(const[t,x]of[['small',a],['b',b],['i',c]])if(x){const e=document.createElement(t);e.textContent=x;n.append(e)}n.classList.remove('go');void n.offsetWidth;n.classList.add('go')},
  caption(s){el('caption').textContent=s;el('caption').classList.toggle('on',!!s)},
  voiceOf:([who,txt,snd])=>snd&&(VOICES[snd]||snd.startsWith('vo_'))?snd:SAYS[(who&&who!=='meow'?who:'narrator')+'|'+txt]||null,
  // Scenes play by themselves. Tapping the screen only finishes the writing, and moves on once the voice is done, so a stray tap from a fight skips nothing.
  // The Skip button skips one line; held, the whole scene. A scene he has already heard skips whole with one tap.
  heard:new Set(),
  talk(lines,done){const key=lines[0][1],h=this.heard.has(key);G.cut={lines,i:-1,done,key,heard:h};Snd.ready(lines.map(l=>this.voiceOf(l)).filter(v=>v&&!v.startsWith('vo_')));In.clear();document.body.classList.add('cut');this.say('');this.skipText(h?'Skip scene':'Skip line',h?'':In.touch?'Hold: whole scene':'Esc twice: whole scene');this.next()},
  skipText(a,b){el('skipa').textContent=a;el('skipb').textContent=b;el('skipb').hidden=!b},
  next(){const c=G.cut;if(!c)return;
    c.i++;if(c.i>=c.lines.length)return this.endTalk();const[who,txt,snd,show,face]=c.lines[c.i];Snd.hush();c.held=c.show&&c.show===show;c.show=show||null;
    const vo=this.voiceOf(c.lines[c.i]);const fx=snd&&snd!==vo?snd:vo?null:'ui';if(fx)Snd.fx(fx);c.say=vo;c.lead=vo&&fx?Math.round(MEOWS[fx]?MEOWS[fx][1]*60+14:36):0;if(!c.lead)this.speak();
    const f=el('face'),im=IMG['face_'+who+(face?'_'+face:'')]||IMG['face_'+who];f.hidden=!im;if(im)f.replaceChildren(im);el('who').textContent=WHO(who);el('talk').hidden=false;el('talk').classList.toggle('right',who==='frankula'||['dracenstein','countess','snowman','dook','voice','scatman'].includes(who));
    this.full=txt;this.shown=0;c.age=0;c.quiet=0;const say=vo?(VOICES[vo]||0)*60:0;c.min=Math.max(50,say+c.lead,vo?0:txt.length*1.5);c.hold=Math.max(say+c.lead,snd&&MEOWS[snd]?MEOWS[snd][1]*60+30:0,Snd.ctx&&!Snd.muted&&vo?60:70+txt.length*4)},
  // the voice of this line. It waits for a sound that comes first: a bell, a meow, a very long sigh
  speak(){const v=G.cut&&G.cut.say;if(v)v.startsWith('vo_')?Snd.voice(v):Snd.line(v)},
  talkStep(){const c=G.cut;if(!c||!this.full)return;c.age++;if(c.lead>0){c.quiet=0;if(!--c.lead)this.speak();else return}c.quiet=Snd.vo||Snd.pend&&c.age<240?0:c.quiet+1;if(Snd.pend&&!this.shown&&c.age<90)return; // the words wait for the voice, so they start together
    if(this.shown<this.full.length){this.shown=Math.min(this.full.length,this.shown+1.1);el('line').textContent=this.full.slice(0,Math.floor(this.shown))}else if(c.quiet>=32&&c.age>=c.hold)this.next()},
  tap(){const c=G.cut;if(!c||c.age<20)return;if(this.shown<this.full.length){this.shown=this.full.length;el('line').textContent=this.full}else if(c.quiet&&c.age>=c.min)this.next()},
  skip(){const c=G.cut;if(!c||c.age<12)return;c.heard?this.endTalk():this.next()},
  endTalk(){const c=G.cut;if(!c)return;G.cut=null;In.clear();this.full=null;this.esc=0;this.heard.add(c.key);try{localStorage.setItem('turdslinger.heard',JSON.stringify([...this.heard].slice(-200)))}catch(e){}el('talk').hidden=true;document.body.classList.remove('cut');In.clear();Snd.hush();Snd.drop(c.lines.map(l=>this.voiceOf(l)));c.done&&c.done()},
  key(k){if(G.cut){if(k==='jump'||k==='fire'||k==='cast')this.tap();if(k==='ok')this.skip();if(k==='pause'){const n=performance.now();if(G.cut.heard||n-(this.esc||-1e4)<2500)this.endTalk();else{this.esc=n;this.skipText('Skip line','Once more: whole scene')}}return}if(G.mode==='pause'&&!el('pause').hidden)return Pause.key(k);if(k==='pause'&&(G.mode==='play'||G.mode==='ready'))this.pause()},
  // the credits stay up until somebody taps or presses a key. That first touch is also what lets a phone play the title music.
  opening(){const o=el('loading');G.mode='opening';o.classList.add('ready');el('loadmsg').textContent=In.touch?'Tap to begin':'Press any key';
    const go=e=>{if(e.metaKey||e.ctrlKey||e.altKey)return;removeEventListener('keydown',go);o.removeEventListener('click',go);Snd.init();o.classList.add('gone');setTimeout(()=>o.hidden=true,700);this.title()};addEventListener('keydown',go);o.addEventListener('click',go)},
  title(){G.mode='title';G.hero=null;this.boss(null);this.show('title');if(!this.ch)try{this.ch=+localStorage.getItem('turdslinger.last')||1}catch(e){this.ch=1}for(const b of document.querySelectorAll('[data-ch]'))b.classList.toggle('on',+b.dataset.ch===this.ch);const s=Save.load(),deep=this.ch===2;el('new').textContent=deep?(s?'New descent':'Descend'):'New game';for(const n of[2,3,4,5])el('title').classList.toggle('ch'+n,this.ch===n);el('chnote').textContent=this.ch===5?'Every night he counts the cats. Every morning there are fewer.':this.ch===4?'Nine hundred cats, one mountain, and a king who has never let it out.':this.ch===3?'The darkest house on the road. Somebody in it has the cat.':deep?'Halls that are dug as he goes. No two descents alike.':'The road, the sewer, the laboratory, and a missing cat.';el('continue').hidden=!s;el('new').classList.toggle('main',!s);el('erase').hidden=true;el('new').hidden=false;if(s)el('contnote').textContent=this.ch===5?`${Arena.count(s)} cats · ${this.clock(s.time)}`:this.ch===4?`${Pass.count(s)} cats · ${this.clock(s.time)}`:this.ch===3?`${bits(s.cats)} of 6 strays · ${this.clock(s.time)}`:deep?`Depth ${s.depth} · ${s.ruined} days ruined · halls of ${Descent.letters(s.seed)}`:`${bits(s.cats)} of 7 cats · ${this.clock(s.time)}`;if(s)this.diff=DIFFS[s.diff]?s.diff:1;for(const b of document.querySelectorAll('[data-diff]'))b.classList.toggle('on',+b.dataset.diff===this.diff);el('contnote').hidden=!s;Snd.music('title');Snd.prep(this.ch).catch(()=>{})},
  // The difficulty is always on the title screen. With a saved game it shows, and changes, that game's own.
  diff:1,setDiff(i){this.diff=i;try{localStorage.setItem('turdslinger.diff',i);const s=Save.load();if(s){s.diff=i;localStorage.setItem(Save.key(this.ch),JSON.stringify(s))}}catch(e){}this.title();el('chnote').textContent=DIFFS[i].note},
  clock:t=>`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,'0')}`,
  // pause and resume live in js/pause.js
  codes(from){this.from=from;this.show('codes');const c=G.save&&from==='pause'?Save.code():(Save.load()?(()=>{const g=G.save,t=G.time;G.save=Save.load();G.time=G.save.time;const r=Save.code();G.save=g;G.time=t;return r})():null);el('codebox').hidden=!c;el('code').textContent=c||'';el('codemsg').textContent='';el('codein').value=''},
  results(){G.mode='results';this.show('results');const s=G.save,n=bits(s.cats),t=G.time;const v=s.ch>=3,v4=s.ch===4,v5=s.ch===5;el('below').hidden=v5;el('below').textContent=v?'Walk on':'Go down';el('results').querySelector('h2').textContent=v5?'The gate is open':v4?'The pass is open':'The cat is safe';el('endnote').textContent=v5?`End of Chapter V. ${Arena.count(s)} cats, and somebody walking behind them.`:v4?`End of Chapter IV. ${Pass.count(s)} cats crossed the mountain. None of them said thank you.`:v?'End of Chapter III. It has eight left. That will do.':'End of Chapter I. There is a hole in the laboratory floor. The cat is looking into it.';setTimeout(()=>G.mode==='results'&&this.read(v5?'Somebody is walking behind them.':v4?'None of them said thank you.':v?'It has eight left. That will do.':'There is a hole in the laboratory floor. The cat is looking into it.'),2500);const r=v5?(n===6&&!s.deaths?'He Looked Everywhere':n===6?'Count of the Nine Hundred':!s.deaths?'Never Caught From Behind':'Somebody Let the Dog Out'):v4?(n===6&&!s.deaths?'He Knows All Their Names':n===6?'Shepherd of the Nine Hundred':!s.deaths?'Warm Front':'He Went Around Nothing'):v?(n===6&&!s.deaths?'Keeper of the Small Bell':n===6?'Friend of All Strays, Again':!s.deaths?'He Did Not Need the Candles':'He Went Back For It'):n===7&&s.deaths===0?'Porcelain Archmage':n===7?'Friend of All Strays':s.deaths===0?'Untouched by the Undead':t<600?'Swift Relief':'Reluctant Protector';
    el('rank').textContent=r;el('rcats').textContent=n+(v?' of 6':' of 7');el('rdeaths').textContent=s.deaths;el('rtime').textContent=this.clock(t);el('rdiff').textContent=Diff().name},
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
  const fresh=()=>{const d=UI.diff;Full.auto();start(Object.assign(UI.ch===5?Arena.fresh():UI.ch===4?Pass.fresh():UI.ch===3?Vespers.fresh():UI.ch===2?Descent.fresh(null,Save.carry()):Save.fresh(),{diff:d}),true)};
  try{const d=localStorage.getItem('turdslinger.diff');if(DIFFS[d])UI.diff=+d}catch(e){}
  DIFFS.forEach((q,i)=>{const b=document.createElement('button'),t=document.createElement('small');b.dataset.diff=i;t.textContent=q.tag;b.append(t,q.name);b.addEventListener('click',()=>{Snd.init();Snd.play('ui');Snd.fart(['w','s','h'][i],.8);UI.setDiff(i)});el('diffs').append(b)});el('ver').textContent=VER?' · Version '+VER:'';
  const on=(id,f)=>el(id).addEventListener('click',e=>{Snd.init();Snd.play('ui');f(e)});
  on('continue',()=>{Full.auto();start(Save.load())});on('new',()=>{if(Save.load()&&el('erase').hidden){el('erase').hidden=false;el('new').hidden=true;return}fresh()});
  on('erase',()=>fresh());for(const b of document.querySelectorAll('[data-ch]'))b.addEventListener('click',()=>{Snd.init();Snd.play('ui');UI.ch=+b.dataset.ch;UI.title()});on('below',()=>{if(G.save.ch===4){const d=G.save.diff,s=Save.load(UI.ch=5);return start(s||Object.assign(Arena.fresh(),{diff:d}),!s)}if(G.save.ch===3){const d=G.save.diff,s=Save.load(UI.ch=4);return start(s||Object.assign(Pass.fresh(),{diff:d}),!s)}UI.ch=2;const s=Save.load(2);start(s||Descent.fresh(null,G.save),!s)});on('codebtn',()=>UI.codes('title'));on('pcode',()=>{Save.write();UI.codes('pause')});
  on('resume',()=>UI.resume());on('quit',()=>{Save.write();Snd.duck(1);UI.title()});on('codeback',()=>UI.from==='pause'?UI.show('pause'):UI.title());
  on('copy',async()=>{try{await navigator.clipboard.writeText(el('code').textContent);el('codemsg').textContent='Copied.'}catch(e){const r=document.createRange();r.selectNodeContents(el('code'));const s=getSelection();s.removeAllRanges();s.addRange(r);el('codemsg').textContent='Selected. Copy it by hand.'}});
  on('load',function(){const s=Save.parse(el('codein').value);if(!s){el('codemsg').textContent='That code does not read. Check each letter.';return}el('codein').blur();Snd.duck(1);const old=s.ch===2&&Save.load(2);if(old&&old.depth>1&&this.sure!==el('codein').value){this.sure=el('codein').value;el('codemsg').textContent=`This replaces your descent at depth ${old.depth}. Press Load it again to go ahead.`;return}G.save=s;Save.wipe();start(s,s.ch===2&&s.depth===1&&!s.told)});
  for(const id of ['mute1','mute2'])on(id,()=>{Snd.mute(!Snd.muted);for(const i of['mute1','mute2'])el(i).textContent=Snd.muted?'Sound off':'Sound on'});
  on('again',()=>{G.save.cp=G.save.ch>=3?2:3;Save.write();UI.title()});for(const id of['full','full2'])on(id,()=>Full.toggle());on('homeback',()=>Full.back());on('homecode',()=>UI.codes(Full.from));
  Full.setup();Pause.wire();Ledger.load();Opt.load();
  el('talk').addEventListener('pointerdown',e=>{if(!e.target.closest('#skip')){Snd.init();UI.tap()}});
  const sk=el('skip');let hold=0;const off=()=>{const h=hold;clearTimeout(hold);hold=0;sk.classList.remove('hold');return h};
  sk.addEventListener('pointerdown',e=>{e.preventDefault();if(!G.cut)return;off();if(!G.cut.heard)sk.classList.add('hold');hold=setTimeout(()=>{off();UI.endTalk()},G.cut.heard?5000:700)});
  sk.addEventListener('pointerup',()=>{if(off())UI.skip()});for(const e of['pointercancel','pointerleave'])sk.addEventListener(e,off);sk.addEventListener('contextmenu',e=>e.preventDefault());sk.addEventListener('click',e=>{if(e.detail===0)UI.skip()});
  try{UI.heard=new Set(JSON.parse(localStorage.getItem('turdslinger.heard')||'[]'))}catch(e){}
  el('pausebtn').addEventListener('click',()=>UI.pause());
  addEventListener('pageshow',()=>In.clear());document.addEventListener('visibilitychange',()=>{In.clear();if(document.hidden){if((G.mode==='play'||G.mode==='ready')&&!G.cut){UI.pause()}if(Snd.ctx)Snd.ctx.suspend()}else if(Snd.ctx)Snd.ctx.resume()});
  addEventListener('pointerdown',()=>Snd.ctx&&Snd.ctx.state!=='running'&&Snd.ctx.resume());
}
