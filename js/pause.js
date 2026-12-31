// THE LEDGER: the pause screen. He keeps a book with every name in the world and one day beside each. Pausing opens it.
// Tabs: Map, Spells, Ledger, Options, Controls. Art in assets/ui (tools/build_ledger.py).

// ---- what the player prefers. Kept apart from saves, so it holds for every chapter.
const Opt={KEY:'turdslinger.options.v1',music:1,fx:1,voice:1,shake:1,gore:1,size:1,left:0,buzz:1,
  load(){try{const s=JSON.parse(localStorage.getItem(this.KEY));for(const k in s||{})if(typeof this[k]==='number'&&typeof s[k]==='number')this[k]=s[k]}catch(e){}this.apply()},
  set(k,v){this[k]=v;this.apply();try{const s={};for(const q in this)if(typeof this[q]==='number')s[q]=this[q];localStorage.setItem(this.KEY,JSON.stringify(s))}catch(e){}},
  apply(){document.body.classList.toggle('lefty',!!this.left);Snd.levels();layout()},
  thump(ms){if(this.buzz&&In.touch&&navigator.vibrate)try{navigator.vibrate(ms)}catch(e){}}};

// ---- the lifetime count. One book for all chapters, so it only ever gets worse.
const Ledger={KEY:'turdslinger.ledger.v1',d:{kills:{},slung:0,supers:0,reck:0,flushes:0,met:{}},
  meet(n){if(!this.d.met[n]){this.d.met[n]=1;this.write()}},
  // cats saved before the book had a page for them
  recall(){if(this.d.met.Aby){delete this.d.met.Aby;this.d.met.Abby=1} // her name was spelled wrong in versions 22 and 23
    for(const ch of[1,2,3,4,5,6,7,8,9]){const s=Save.load(ch);if(!s)continue;if(ch===2)CATS[2].slice(0,s.strays|0).forEach(c=>this.d.met[c.n]=1);else CATS[ch].forEach((c,i)=>{if(s.cats>>i&1)this.d.met[c.n]=1});if(s.done&&(ch===1||ch===3))this.d.met['Mr. Meow Meow']=1;if(s.done&&ch===4)this.d.met.Snowball=1}},
  load(){try{const s=JSON.parse(localStorage.getItem(this.KEY));if(s&&s.kills)Object.assign(this.d,s)}catch(e){}},
  write(){try{localStorage.setItem(this.KEY,JSON.stringify(this.d))}catch(e){}},
  kill(k){this.d.kills[k]=(this.d.kills[k]||0)+1},sling(lb){this.d.slung+=lb},
  days(){return Object.values(this.d.kills).reduce((a,b)=>a+b,0)}};
// [id, name, sheet, frame, what is written beside it once their day has come]
const DAYS=[
  ['thrall','Thralls','enemy',0,'Woke expecting a Tuesday.'],['bat','Bats','enemy',7,'Slept upside down. It did not help.'],['skeleton','Skeletons','enemy',12,'He had nothing left inside him. Now he does.'],
  ['gargoyle','Gargoyles','enemy',18,'Held the same expression for nine hundred years.'],['choir','The Choir','vesper',0,'They held it as long as they could.'],['attendant','Attendants','vesper',6,'Brought a bucket. Right idea, wrong size.'],
  ['frankula','Frankula','frank',0,'Asked if it was food. It was too late to tell him.'],['dracenstein','Dracenstein','drac',0,'Had a cape made for the occasion.'],['countess','The Countess','countess',0,'Spotless for four hundred years. Then he visited.'],
  ['breathless','The Breathless','frost',0,'Held it for a thousand winters. It was only air.'],['snowling','Snowlings','frost',6,'Somebody built him for fun.'],['snowman','The Snowman','snowman',0,'Sucked it in for a thousand years. Then he let it out.'],
  ['netman','The Net Fighters','gladius',0,'Caught a great many people. Was not ready for this.'],['bearer','The Shield Bearers','gladius',6,'Kept everything out. It got in from behind.'],['lion','The Lions','gladius',12,'He had not eaten since Rome.'],['wherewolf','Wherewolf','wolf',0,'Held it for three hundred years. Nobody had opened the door.'],
  ['flat','The Flattened','cityfoe',2,'Was going to be taller.'],['flea','The Fleas','cityfoe',6,'Lost the foot. Found something worse.'],['lampman','The Lamplighters','cityfoe',12,'Lit the whole street. Saw what was in it.'],['bigfoot','Big Foot','foot',0,'Sole survivor.'],
  ['pilgrim','The Drowned','lagfoe',0,'Paid for the whole crossing.'],['eel','The Pipe Eels','lagfoe',7,'Never left home. Home left him.'],['berg','The Fatbergs','lagfoe',12,'Everyone had put a little of themselves into him.'],['worm','The Worms','lagfoe',11,'Were happier inside.'],['creature','The Creature from the Brown Lagoon','creature',0,'Kept the water clean for two thousand years. Then came plumbing.'],
  ['shabti','The Servants','tombfoe',0,'Was made to do one thing. This was not it.'],['embalm','The Embalmers','tombfoe',6,'Had always wondered what it was like from the inside.'],['aunt','The Aunts','tombfoe',12,'Only wanted to see how big he had got.'],['mummie','Mummie','mummie',0,'Three thousand years in bed. Nobody had visited.'],
  ['footman','The Footmen','butler',0,'Kept everything he was given. It was a great deal.'],['stopper','The Stoppers','butler',6,'Put a cork in it. It came back.'],['guest','The Guests','butler',12,'Had been waiting for somebody to say they could go.'],['constip','The Constipator','constip',0,'There is no line.'],
  ['over','The Overdue','over',0,'Nine days late. They said thank you.'],['whole','Whole','whole',0,'Three hundred years, in one morning.']];
const LORE={
  sling:{f:['One lump, thrown straight. It costs nothing.','Two lumps, side by side.','Three. They follow people home, and pass through the first one.'],s:'One long stream. Steer it.'},
  spatter:{f:['Five lumps, short and wide. What lands on the floor slows the dead.','Seven lumps, just as rude.','Nine, and each one bursts.'],s:'The floor answers. A wave carries off whoever is standing there.',lost:'Lost in the sewer. Nobody has asked for it back.'},
  weight:{f:['One. Slow and heavy. Cracked stone will not hold against it.','Heavier. It breaks into three.','The last word. It breaks into six.'],s:'Something enormous has been waiting above.',lost:'Frankula is standing on it.'}};

const Pause={tab:'map',view:null,pick:-1,flies:[],prints:[],spats:[],t:0,sel:'sling',day:'thrall',
  huts(){const s=G.save;return s.huts??((2<<s.cp)-1)},
  open(tab){G.mode='pause';In.clear();Ledger.write();UI.show('pause');this.fit();Snd.duck(.3);Snd.play('page');Snd.fart('s',.32,.8);this.t=0;this.prints=[];this.spats=[];this.pick=-1;this.view=null;this.ink();
    this.flies=Array.from({length:3},(_,i)=>({x:.2+i*.3,y:.1+.3*Math.random(),a:Math.random()*6,s:0}));this.paint();el('pause').classList.remove('open');void el('pause').offsetWidth;el('pause').classList.add('open');this.go(tab||this.tab,true)},
  go(tab,first){const o=['map','spells','ledger','cats','options','controls'];if(!first&&tab!==this.tab){const n=el('leafturn');n.className='';void n.offsetWidth;n.className=o.indexOf(tab)>o.indexOf(this.tab)?'fwd':'back';Snd.play('page');this.spat()}
    this.tab=tab;for(const b of document.querySelectorAll('[data-tab]')){const on=b.dataset.tab===tab;b.classList.toggle('on',on);b.setAttribute('aria-selected',on)}for(const n of document.querySelectorAll('[data-leaf]'))n.hidden=n.dataset.leaf!==tab;
    if(tab==='map')this.map();if(tab==='spells')this.spells();if(tab==='ledger')this.ledger();if(tab==='cats')this.cats();if(tab==='options')this.options();if(tab==='controls')this.controls();this.foot()},
  foot(){const s=G.save;el('pfoot').textContent=[s.ch===2?`Depth ${s.depth} · halls of ${Descent.letters(s.seed)}`:s.ch===10?'Chapter X':s.ch===9?'Chapter IX':s.ch===8?'Chapter VIII':s.ch===7?'Chapter VII':s.ch===6?'Chapter VI':s.ch===5?'Chapter V':s.ch===4?'Chapter IV':s.ch===3?'Chapter III':'Chapter I',...(s.ch===2?[]:[UI.clock(G.time)]),`${s.deaths} ${s.deaths===1?'death':'deaths'}`].join(' · ')},

  // ---- MAP. Drawn once in ink onto IMG.ink, then panned and zoomed.
  goal(){const s=G.save;if(G.arena)return 'Finish this first.';if(LEVEL.id===10)return s.done?'It has seven left.':s.cp===4?'He is waiting where he waited the first time.':s.cp===3?'Stay in her light.':s.cp===2?'Hold your breath.':s.open?'Walk between the arches.':'He knows the way.';if(LEVEL.id===9)return s.done?'Every door is open.':s.cp===2?'He is sitting at the end of the hall. He does not get up.':s.doors&1?'Go down. The cats are further in.':'Get in. Nothing in this house has a key.';if(LEVEL.id===8)return s.dawn?'It is very quiet.':s.cp===2?'She is awake.':s.mid?'His mother is up. Go down and see her.':s.home?'They are home. Go and see him.':'Somebody is guarding the gate.';if(LEVEL.id===7)return s.done?'The water is clear.':s.cp===2?'Somebody has stopped the water.':s.tomb?'Get everybody across. Take the boat.':'Find the strays. Mind the water.';if(LEVEL.id===6)return s.done?'The foot is asleep.':s.cp===2?'Something is standing in the square.':'Find the alley cats. Stay out of the shadow.';if(LEVEL.id===5)return s.done?'The gate is open.':s.night>2?'He is behind you.':'Every morning there are fewer.';if(LEVEL.id===4)return s.done?'The pass is open.':s.cp===2?'Somebody very large is holding something in.':'Get nine hundred cats over the mountain.';if(LEVEL.id===3)return s.done?'The cat is safe.':'Somebody in this house has the cat.';
    if(LEVEL.id===2)return Descent.beaten?'The way down is open.':bossAt(s.depth)?'The brothers are at the end of this hall.':'Find the way down.';
    return s.done?'The cat is safe.':!s.boss1?(s.gas?'Frankula is in the courtyard, to the east.':'Something is glowing down in the sewer.'):!s.weight?'Take what Frankula was standing on.':'The cat is in the laboratory, behind cracked stone.'},
  ink(){const K=8,W=LEVEL.w,c=IMG.ink||(IMG.ink=document.createElement('canvas'));c.width=W*K;c.height=LH*K;const g=c.getContext('2d'),seen=(x,y)=>G.seen.has((y>>3)*50+(x>>3)),at=(x,y)=>x<0||y<0||x>=W||y>=LH?1:map[y*LW+x],rock=t=>t===1||t===3||t===6,h=(x,y,n=0)=>((x*73856093^y*19349663^n*83492791)>>>0)%997/997;
    const wash={road:'#4d5f96',sewer:'#5e7d2c',lab:LEVEL.id===10?'#a04a5c':LEVEL.id===9?'#7a3040':LEVEL.id===8?'#5a5796':'#93304a',deep:LEVEL.id===10?'#8f3238':LEVEL.id===9?'#3f7476':LEVEL.id===8?'#b07a3e':LEVEL.id===7?'#6f7f3e':LEVEL.id===6?'#a04a50':LEVEL.id===5?'#6a63a8':LEVEL.id===4?'#6f93b8':LEVEL.id===3?'#5b3a7a':['#5e7d2c','#93304a','#4d6f96','#5b3a7a'][stratum(G.save.depth||1)]};this.box=[1e9,1e9,0,0];
    for(let y=0;y<LH;y++)for(let x=0;x<W;x++){if(!seen(x,y))continue;const t=at(x,y);if(rock(t)&&t!==3)continue;const b=this.box;b[0]=Math.min(b[0],x);b[1]=Math.min(b[1],y);b[2]=Math.max(b[2],x+1);b[3]=Math.max(b[3],y+1);
      g.globalAlpha=.3;g.fillStyle=t===5?'#2b86b8':wash[zoneAt(x*T+8,y*T+8)];g.fillRect(x*K,y*K,K,K);g.globalAlpha=1;
      if(t===3){g.strokeStyle='#a3182c';g.lineWidth=1.6;g.beginPath();g.moveTo(x*K,y*K+K*h(x,y));g.lineTo(x*K+K*.5,y*K+K*h(x,y,1));g.lineTo(x*K+K,y*K+K*h(x,y,2));g.stroke()}
      if(t===2&&at(x,y-1)!==2){g.fillStyle='#3a2015';g.fillRect(x*K,y*K+1,K,2.4)}if(t===4){g.fillStyle='#3a2015';g.beginPath();g.moveTo(x*K,y*K+K);g.lineTo(x*K+K/2,y*K);g.lineTo(x*K+K,y*K+K);g.fill()}
      // walls: a pen line, and short hatching that runs back into the stone
      for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const q=at(x+dx,y+dy);if(!rock(q)||q===3)continue;const X=x*K+(dx>0?K:0),Y=y*K+(dy>0?K:0),ex=dx?0:K,ey=dy?0:K,w=()=>h(x,y,dx+dy*3)*1.4-.7;
        g.strokeStyle='rgba(58,32,21,.55)';g.lineWidth=1;for(let i=0;i<3;i++){const f=(i+h(x,y,i+9))/3,L=5+h(x,y,i+5)*9;g.beginPath();g.moveTo(X+ex*f,Y+ey*f);g.lineTo(X+ex*f+dx*L-(dy?L*.45:0),Y+ey*f+dy*L-(dx?L*.45:0));g.stroke()}
        g.strokeStyle='#24100b';g.lineWidth=2.4;g.lineCap='round';g.beginPath();g.moveTo(X+w(),Y+w());g.lineTo(X+ex+w(),Y+ey+w());g.stroke()}}
    // the unwritten edge: ink thins out where he has not been
    g.globalCompositeOperation='destination-out';for(const k of G.seen){const cx=k%50,cy=k/50|0,X=cx*8*K,Y=cy*8*K,S=8*K,F=S*.42;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){if(G.seen.has((cy+dy)*50+cx+dx)||cx+dx<0||cy+dy<0||(cx+dx)*8>=W||(cy+dy)*8>=LH)continue;
        const x0=dx>0?X+S-F:X,y0=dy>0?Y+S-F:Y,a=g.createLinearGradient(dx>0?x0:dx<0?X+F:0,dy>0?y0:dy<0?Y+F:0,dx>0?X+S:dx<0?X:0,dy>0?Y+S:dy<0?Y:0);a.addColorStop(0,'rgba(0,0,0,0)');a.addColorStop(1,'#000');g.fillStyle=a;g.fillRect(x0-(dx>0?0:16),y0-(dy>0?0:16),(dx?F:S)+16,(dy?F:S)+16)}}},
  // tablets and computers get the same book, larger
  sc:1,fit(){const S=el('stage'),k=this.sc=Math.max(1,Math.min(S.clientHeight/440,S.clientWidth/700,3)),s=el('pause').style;s.width=s.height=100/k+'%';s.transform=k>1?`scale(${k})`:'';s.transformOrigin='0 0'},
  size(c){const w=c.clientWidth,h=c.clientHeight,r=Math.min(Math.max(2,this.sc),(devicePixelRatio||1)*this.sc);if(c.width!==Math.round(w*r)||c.height!==Math.round(h*r)){c.width=Math.round(w*r);c.height=Math.round(h*r)}return[w,h,r]},
  map(){el('parea').textContent=LEVEL.id===1?({road:'The Aqueduct Road',sewer:'The Sewer',lab:'The Laboratory'})[zoneAt(G.hero.x,G.hero.y-20)]:LEVEL.name;el('pgoal').textContent=this.goal();const n=LEVEL.cats.length+(LEVEL.id===1?1:0);el('pcats').textContent=LEVEL.id===10?Pass.count():`${bits(G.save.cats)} of ${n}`;UI.icon(el('pcaticon'),'prop',8);
    el('prule').textContent=LEVEL.rule||'';if(!this.view)this.home();this.chip();this.draw()},
  home(fit){const[w,h]=this.size(el('map')),b=this.box,bw=b[2]-b[0]+4,bh=b[3]-b[1]+4,full=clamp(Math.min(w/bw,(h-34)/bh),1.4,8),z=fit?full:Math.max(full,4.6),hw=w/z/2-7,hh=h/z/2-6;this.view={z,x:bw*z<=w+8?(b[0]+b[2])/2:clamp(G.hero.x/T,b[0]+hw,b[2]-hw+62/z),y:bh*z<=h-90?(b[1]+b[3])/2-30/z:clamp(G.hero.y/T-1.5,b[1]+(h/2-108)/z,Math.max(b[1]+(h/2-108)/z,b[3]-hh))}},
  zoom(k){const v=this.view;v.z=clamp(v.z*k,1.4,12);this.draw()},
  scr(x,y){const c=el('map'),v=this.view;return[(x-v.x)*v.z+c.clientWidth/2,(y-v.y)*v.z+c.clientHeight/2+8]},
  draw(){const c=el('map'),[w,h,r]=this.size(c),g=c.getContext('2d'),v=this.view,b=this.box;v.x=clamp(v.x,b[0],b[2]);v.y=clamp(v.y,b[1]-20,b[3]);g.setTransform(r,0,0,r,0,0);g.clearRect(0,0,w,h);g.imageSmoothingEnabled=true;
    const[ox,oy]=this.scr(0,0),k=v.z/8;g.drawImage(IMG.ink,ox,oy,IMG.ink.width*k,IMG.ink.height*k);
    const see=(x,y)=>G.seen.has((y>>3)*50+(x>>3)),u=clamp(v.z/5,.62,1.25),put=(f,x,y,s,a=1)=>{const[X,Y]=this.scr(x,y);spr(g,'prop',f,X,Y,{s:s*u,a})};
    if(LEVEL.id===1){g.textAlign='center';g.fillStyle='rgba(74,18,20,.8)';g.font=`700 ${Math.round(19*u)}px "Grenze Gotisch",serif`;for(const[s,x,y]of[['The Road',46,22],['The Arches',92,20],['The Sewer',122,59.4],['The Courtyard',205,20],['The Laboratory',276,14]])if([...G.seen].some(q=>Math.abs(q%50*8-x)<12)){const[X,Y]=this.scr(x,y);if(Y>118||X>w*.5)g.fillText(s,X,Y)}}
    for(const q of LEVEL.vials)if(see(q.x,q.y-1)&&!(G.save.vials>>(q.id??LEVEL.vials.indexOf(q))&1))put(15,q.x+.5,q.y,.62);for(const q of LEVEL.relics)if(see(q.x,q.y-1)&&!G.save[q.id])put(q.f,q.x+.5,q.y,.7);
    LEVEL.cats.forEach((q,i)=>{if(see(q.x,q.y-1)&&!(G.save.cats>>i&1))put(q.f,q.x+.5,q.y,1)});
    const H=this.huts();LEVEL.sanctums.forEach((q,i)=>{if(!see(q.x,q.y-1))return;const on=H>>i&1,[X,Y]=this.scr(q.x+.5,q.y);if(this.pick===i){g.strokeStyle='#a3182c';g.lineWidth=2.5;g.beginPath();g.arc(X,Y-14*u,21*u,0,7);g.stroke()}put(on?1:0,q.x+.5,q.y,.36,on?1:.55)});
    {const[X,Y]=this.scr(G.hero.x/T,G.hero.y/T),q=(this.t%70)/70;g.strokeStyle=`rgba(163,24,44,${1-q})`;g.lineWidth=2;g.beginPath();g.arc(X,Y-14*u,(8+22*q)*u,0,7);g.stroke();spr(g,'hero',0,X,Y+2,{s:.82*u,flip:G.hero.face<0});g.fillStyle='#a3182c';g.beginPath();g.moveTo(X-5,Y-50*u);g.lineTo(X+5,Y-50*u);g.lineTo(X,Y-42*u);g.fill()}},
  tapMap(px,py){const H=this.huts();let b=-1,bd=30;LEVEL.sanctums.forEach((q,i)=>{const[X,Y]=this.scr(q.x+.5,q.y),d=Math.hypot(X-px,Y-14-py);if(H>>i&1&&d<bd){bd=d;b=i}});this.pick=b;if(b>=0)Snd.play('ui');this.chip();this.draw()},
  why(){return G.arena||G.boss?'Not during this.':G.reck||G.sup?'Let him finish first.':Math.hypot(G.hero.x-LEVEL.sanctums[this.pick].x*T-8,G.hero.y-LEVEL.sanctums[this.pick].y*T)<50?'He is already here.':''},
  chip(){const b=el('flush'),n=el('pnote'),many=LEVEL.sanctums.filter((q,i)=>this.huts()>>i&1).length>1;b.hidden=this.pick<0||!!this.why();n.textContent=this.pick>=0?this.why():many?'Tap an outhouse to travel there.':'';n.hidden=!n.textContent},
  // the plumbing connects
  flush(){const i=this.pick,q=LEVEL.sanctums[i],p=G.hero;if(i<0||this.why())return;Ledger.d.flushes++;Object.assign(p,{x:q.x*T+12,y:q.y*T,vx:0,vy:0,face:1,dash:0,ground:true});Object.assign(G,{shots:[],puddles:[]});G.bolts.length=0;G.tides.length=0;G.mono=null;G.lastCp=-1;camera(true);G.fade=34;UI.resume(true);Snd.play('gas');Snd.fart('r',.8,.8);for(let k=0;k<5;k++)gas(p.x+rnd(-14,14),p.y-rnd(4,36),.8);splat(p.x,p.y-20,8,true)},

  // ---- SPELLS
  spells(){const L=spells(),cur=acting().id,box=el('splist');if(!this.sel||!SPELLS.some(s=>s.id===this.sel))this.sel=cur;box.innerHTML='';
    for(const s of SPELLS){const own=L.includes(s),lv=form(s.id),b=document.createElement('button');b.className='srow'+(this.sel===s.id?' sel':'')+(own?'':' lost');b.dataset.sp=s.id;
      b.innerHTML=`<canvas width="88" height="88"></canvas><span><b>${own?s.names[lv]:'A blank line'}</b><small>${own?(cur===s.id?'In his hand':'Tap to take it up'):'Not found yet'}</small></span><i>${own?[0,1,2].map(i=>`<u class="${i<=lv?'on':''}"></u>`).join(''):''}</i>`;box.append(b);const c=b.firstChild;if(own)UI.icon(c,'fx',s.icon)}
    const s=SPELLS.find(q=>q.id===this.sel),own=L.includes(s),lv=form(s.id),O=LORE[s.id],xp=formCap()>1?Math.max(G.save.xp[s.id]||0,EVOLVE[2]-900):G.save.xp[s.id]||0,left=Math.ceil(EVOLVE[lv+1]-xp);el('spbig').hidden=!own;if(own)UI.icon(el('spbig'),'fx',s.icon);el('spn').textContent=own?s.names[lv]:'Not found yet';el('spd').textContent=own?O.f[lv]:O.lost;
    el('spx').hidden=!own;el('spbar').style.width=(lv>1?100:(xp-EVOLVE[lv])/(EVOLVE[lv+1]-EVOLVE[lv])*100)+'%';el('spnext').textContent=lv>1?'Final form':lv===1&&formCap()<2?`${s.names[2]} comes in Level VII`:`${left} damage to ${s.names[lv+1]}`;{const U=Up.list();document.body.classList.toggle('hasups',!!U.length);el('ups').innerHTML=U.length?'<small>Gifts of Dookmeister Flatulous</small>'+U.map(id=>`<b style="--pc:${PATH[id[0]][1]}">${UPS[id][0]}</b>`).join(''):''}el('spcost').textContent=own?(s.cost?`${s.cost} bile`:'Free'):'';
    el('spsup').hidden=!own;el('supn').textContent=s.sup;el('supd').textContent=O.s},
  take(id){this.sel=id;const i=spells().findIndex(s=>s.id===id);if(i>=0&&G.hero.act!==id){G.hero.act=id;if(i)G.hero.spell=i;Snd.play('splat');Snd.fart('s',.4)}else Snd.play('ui');this.spells();const b=document.querySelector(`[data-sp="${id}"]`);if(b)b.focus({preventScroll:true})},

  // ---- LEDGER
  ledger(){const n=Ledger.days(),d=Ledger.d,N=v=>Math.round(v).toLocaleString('en-US');el('ldays').textContent=N(n);el('ldayw').textContent=n===1?'day ruined':'days ruined';
    el('lstats').innerHTML=[['Slung',N(d.slung)+' lb'],['Supers',N(d.supers)],['Reckonings',N(d.reck)],['Flushes',N(d.flushes)]].map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
    const box=el('lcats'),C=[...LEVEL.cats.map((c,i)=>Cat.of(i)),...(LEVEL.id===1?[MEOW]:[])];box.innerHTML='';C.forEach((q,i)=>{const c=document.createElement('canvas');c.width=60;c.height=64;c.className=G.save.cats>>i&1?'':'gone';UI.icon(c,q.s,q.sit);box.append(c)});el('lcatn').textContent=G.save.ch===2?`Strays here, ${bits(G.save.cats)} of ${C.length}. ${G.save.strays} in all.`:`Strays, ${bits(G.save.cats)} of ${C.length}`;
    const L=el('lnames');L.innerHTML='';for(const[k,name,sh,f]of DAYS){const q=d.kills[k]||0,b=document.createElement('button');b.className='name'+(q?'':' unmet')+(this.day===k?' sel':'');b.dataset.day=k;b.innerHTML=`<canvas width="150" height="120"></canvas><small>${q?N(q):'?'}</small>`;b.setAttribute('aria-label',q?`${name}, ${q}`:'Not met yet');L.append(b);const c=b.firstChild,g=c.getContext('2d'),[,,w,h,ax]=FRAMES[sh][f],s=Math.min(144/w,116/h)*2;spr(g,sh,f,75+(ax-w/2)*s/2,119,{s,flash:q?0:'#3a2418'})}
    const r=DAYS.find(q=>q[0]===this.day),c=d.kills[this.day]||0;el('lwho').textContent=c?r[1]:'Not met yet';el('lline').textContent=c?r[4]:'Their day is written down. It has not come.'},

  // ---- THE CATS. He knows all their names. Tap one to hear it
  mog:'Mr. Meow Meow',
  cats(){Ledger.recall();const L=[MEOW,...CATS[1],...CATS[2],...CATS[3],...CATS[4],...CATS[5],...CATS[6],...CATS[7],...CATS[8],...CATS[9],SNOWBALL],met=Ledger.d.met,n=L.filter(c=>met[c.n]).length,box=el('cgrid'),y=box.scrollTop;el('ccount').textContent=n;el('cof').textContent=`of ${L.length} written down`;box.innerHTML='';
    for(const c of L){const b=document.createElement('button'),v=document.createElement('canvas');v.width=80;v.height=72;b.className='cat'+(met[c.n]?'':' unmet')+(this.mog===c.n?' sel':'');b.dataset.cat=c.n;b.setAttribute('aria-label',met[c.n]?c.n:'Not found yet');b.append(v);box.append(b);UI.icon(v,c.s,c.sit)}box.scrollTop=y;
    const c=L.find(q=>q.n===this.mog)||MEOW,ok=met[c.n],where=c===MEOW||CATS[1].includes(c)?'I. Beneath the Aqueduct':CATS[2].includes(c)?'II. The Descent':CATS[3].includes(c)?'III. Vespers for a Cat':CATS[9].includes(c)?'IX. The House of Retention':CATS[8].includes(c)?'VIII. His Day':CATS[7].includes(c)?'VII. The Brown Lagoon':CATS[6].includes(c)?'VI. The City of SCATMAN':CATS[5].includes(c)?'V. The Arena of Everywhere':'IV. The Pass of Held Breath',big=el('cbig');UI.icon(big,c.s,ok?c.own:c.sit);big.classList.toggle('gone',!ok);el('cname').textContent=ok?c.n:'Not found yet';el('cline').textContent=ok?c.l:'Somebody is waiting to be found.';el('cwhere').textContent=where},
  hear(n){this.mog=n;const c=[MEOW,SNOWBALL,...Object.values(CATS).flat()].find(q=>q.n===n);if(Ledger.d.met[n])Snd.meow(n===MEOW.n?['m_offended','m_sigh','m_no','m_maam','m_late','m_charge','m_count','m_growl'][this.said=((this.said??-1)+1)%8]:c.m,1.25,c.r);else Snd.play('ui');this.cats();const b=document.querySelector(`[data-cat="${n}"]`);if(b)b.focus({preventScroll:true})},

  // ---- OPTIONS
  options(){el('o_diff').textContent=Diff().name;for(const k of['music','fx','voice']){const n=el('o_'+k);n.value=Math.round(this.o(k)*100);n.style.setProperty('--p',n.value+'%')}for(const b of document.querySelectorAll('[data-opt]'))b.classList.toggle('on',Opt[b.dataset.opt]===+b.dataset.v);el('rowtouch').hidden=el('rowside').hidden=!In.touch;el('rowbuzz').hidden=!(In.touch&&navigator.vibrate)},o:k=>Opt[k],

  // ---- CONTROLS, for whatever is in his hands
  controls(){const p=navigator.getGamepads&&[...navigator.getGamepads()].find(Boolean),i=p?2:In.touch?0:1,R=[['Move and aim','Left thumb','Arrows or WASD','Left stick'],['Sling, free','Sling','J or X','X'],['Spell, costs bile','Above Sling','U or V','LT or RT'],['Jump, twice','Jump','Space or K','A'],['Dash through harm','Dash','Shift or L','B'],['Swap the spell','Swap','Q or E','LB'],['Super attack','Glowing button','F or R','Y'],['Call SCATMAN, from Level VI','Violet button','G','Back'],['Drop off a ledge','Down and Jump','Down and jump','Down and A']];
    el('ckeys').innerHTML=R.map(r=>`<div><dt>${r[0]}</dt><dd>${r[1+i]}</dd></div>`).join('')},

  // ---- filth that lives on the page: drips, flies, fingerprints, fresh splatter. All of it stays off the words.
  spat(){const side=Math.random()<.5;this.spats.push({x:side?rnd(.005,.03):rnd(.97,.995),y:rnd(.3,.85),r:rnd(0,6),s:rnd(.22,.38),t:0});if(this.spats.length>4)this.spats.shift();Snd.play('splat')},
  loc(e){const r=el('stage').getBoundingClientRect(),k=this.sc;return In.rot?[(e.clientY-r.top)/k,(r.right-e.clientX)/k]:[(e.clientX-r.left)/k,(e.clientY-r.top)/k]},
  print(e){if(calm)return;const[x,y]=this.loc(e);this.prints.push({x,y,r:rnd(-.5,.5),t:0});if(this.prints.length>6)this.prints.shift()},
  // the more he has slung in his life, the worse the book looks
  paint(){const n=Math.min(9,Math.floor(Math.sqrt(Ledger.d.slung/900))),R=rng(77),box=el('stains');box.innerHTML='';for(let i=0;i<n;i++){const q=document.createElement('i'),side=i%2,s=40+R()*56;q.style.cssText=`width:${s}px;height:${s}px;${side?'right':'left'}:${(R()*4-3.2).toFixed(1)}%;top:${(8+R()*78).toFixed(1)}%;transform:rotate(${R()*360|0}deg)`;box.append(q)}},
  frame(){if(el('pause').hidden)return;this.t++;this.pad();if(this.tab==='map'&&this.t%2===0)this.draw();const c=el('filth'),[w,h,r]=this.size(c),g=c.getContext('2d');g.setTransform(r,0,0,r,0,0);g.clearRect(0,0,w,h);
    const im=IMG['ui/drips'],k=calm?1:1-Math.pow(1-Math.min(1,this.t/70),3);for(const[x,s,m]of[[-.006,.27,1],[.885,.26,.8],[.5,.2,.5]]){const W=im.width*s,H=im.height*s*m*(.96+.04*Math.sin(this.t*.03+x*9));g.globalAlpha=x===.5?.9:1;g.drawImage(im,0,0,im.width,im.height*k,x*w-(x===.5?W/2:0),-3,W,H*k)}g.globalAlpha=1;
    for(const s of this.spats){s.t++;const q=Math.min(1,s.t/5),im=IMG['ui/splat'],S=im.width*s.s*(1.5-.5*q);g.save();g.globalAlpha=Math.min(1,q)*clamp((150-s.t)/50,0,1);g.translate(s.x*w,s.y*h);g.rotate(s.r);g.drawImage(im,-S/2,-S/2,S,S*im.height/im.width);g.restore()}this.spats=this.spats.filter(s=>s.t<150);
    for(const p of this.prints){p.t++;const im=IMG['ui/print'];g.save();g.globalAlpha=.62*clamp((95-p.t)/60,0,1);g.translate(p.x,p.y);g.rotate(p.r);g.drawImage(im,-17,-24,34,48);g.restore()}this.prints=this.prints.filter(p=>p.t<95);
    if(!calm)for(const f of this.flies){if(f.s>0){f.s--;if(!f.s){f.a+=rnd(-1.6,1.6);f.s=-Math.round(rnd(14,60))}}else{f.s++;const v=f.zip?.012:.0016;f.x+=Math.cos(f.a)*v*h/w;f.y+=Math.sin(f.a)*v;f.a+=rnd(-.12,.12);if(f.x<.05||f.x>.95||f.y<.04||f.y>.93){f.a+=Math.PI*.6;f.x=clamp(f.x,.05,.95);f.y=clamp(f.y,.04,.93)}if(!f.s){f.zip=0;f.s=Math.round(rnd(30,170))}}
      g.save();g.translate(f.x*w,f.y*h);g.rotate(f.a+Math.PI);spr(g,'fx',f.zip?12+(this.t>>1)%2:12,0,0,{mid:1,s:1.25});g.restore()}},
  shoo(e){const[x,y]=this.loc(e),w=el('filth').clientWidth,h=el('filth').clientHeight;for(const f of this.flies)if(Math.hypot(f.x*w-x,f.y*h-y)<70){f.a=Math.atan2(f.y*h-y,f.x*w-x);f.zip=1;f.s=-26}},

  // ---- keyboard and gamepad
  key(k){if(k==='pause')return UI.resume();const o=[...document.querySelectorAll('[data-tab]')].map(b=>b.dataset.tab);if(k==='spell')return this.go(o[(o.indexOf(this.tab)+1)%o.length]);const d={left:[-1,0],right:[1,0],up:[0,-1],down:[0,1]}[k];if(d)this.nav(...d);else if(k==='ok'||k==='jump'){const a=document.activeElement;if(a&&a.tagName==='BUTTON'&&el('pause').contains(a)){if(k==='jump'||this.padOk)a.click()}else this.nav(0,0)}},
  nav(dx,dy){const a=document.activeElement,A=[...el('pause').querySelectorAll('button,input')].filter(n=>n.offsetParent&&!n.disabled);if(!a||!el('pause').contains(a)){const n=el('pause').querySelector('[data-tab].on');n&&n.focus();return}if(a.type==='range'&&dx){a.value=+a.value+dx*10;a.dispatchEvent(new Event('input',{bubbles:true}));return}
    const m=n=>{const r=n.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;return In.rot?[y,-x]:[x,y]},[x,y]=m(a);let b=null,bd=1e9;for(const n of A){if(n===a)continue;const[X,Y]=m(n),f=(X-x)*dx+(Y-y)*dy,s=Math.abs((X-x)*dy)+Math.abs((Y-y)*dx);if(f<6)continue;const q=f+s*2.2;if(q<bd){bd=q;b=n}}if(b){b.focus({preventScroll:true});Snd.play('ui')}},
  pad(){const p=navigator.getGamepads&&[...navigator.getGamepads()].find(Boolean);if(!p)return;const b=i=>p.buttons[i]&&p.buttons[i].pressed,x=Math.abs(p.axes[0])>.5?p.axes[0]:0,y=Math.abs(p.axes[1])>.5?p.axes[1]:0,now={ok:b(0),pause:b(1)||b(9),next:b(5),prev:b(4),left:b(14)||x<0,right:b(15)||x>0,up:b(12)||y<0,down:b(13)||y>0},v=this.pv||now;this.pv=now;
    for(const k in now)if(now[k]&&!v[k]){if(k==='next'||k==='prev'){const o=['map','spells','ledger','cats','options','controls'];this.go(o[(o.indexOf(this.tab)+(k==='next'?1:5))%6])}else if(k==='ok'){this.padOk=1;this.key('ok');this.padOk=0}else this.key(k)}},

  wire(){const root=el('pause'),on=(id,f)=>el(id).addEventListener('click',()=>{Snd.init();f()});
    for(const b of document.querySelectorAll('[data-tab]'))b.addEventListener('click',()=>{Snd.init();this.go(b.dataset.tab)});
    on('zin',()=>{Snd.play('ui');this.zoom(1.4)});on('zout',()=>{Snd.play('ui');this.zoom(1/1.4)});on('zhome',()=>{Snd.play('ui');this.home();this.draw()});on('flush',()=>this.flush());
    el('cgrid').addEventListener('click',e=>{const b=e.target.closest('[data-cat]');b&&this.hear(b.dataset.cat)});el('cbig').addEventListener('click',()=>this.hear(this.mog));el('splist').addEventListener('click',e=>{const b=e.target.closest('[data-sp]');b&&this.take(b.dataset.sp)});el('lnames').addEventListener('click',e=>{const b=e.target.closest('[data-day]');if(b){this.day=b.dataset.day;Snd.play('ui');this.ledger();const n=document.querySelector(`[data-day="${this.day}"]`);n&&n.focus({preventScroll:true})}});
    for(const k of['music','fx','voice']){const n=el('o_'+k);n.addEventListener('input',()=>{Opt.set(k,n.value/100);n.style.setProperty('--p',n.value+'%')});n.addEventListener('change',()=>{Snd.init();if(k==='fx')Snd.fart('w',.7);if(k==='voice')Snd.line('r1');})}
    el('o_diff').addEventListener('click',()=>{Snd.init();Snd.play('ui');G.save.diff=((G.save.diff??1)+1)%DIFFS.length;Save.write();this.options()});
    for(const b of document.querySelectorAll('[data-opt]'))b.addEventListener('click',()=>{Snd.init();Snd.play('ui');Opt.set(b.dataset.opt,+b.dataset.v);this.options();if(b.dataset.opt==='buzz')Opt.thump(40)});
    root.addEventListener('pointerdown',e=>{if(e.target.id!=='map'&&e.target.type!=='range')this.print(e);this.shoo(e)});
    // drag to pan, pinch or wheel to zoom, tap to choose an outhouse
    const m=el('map'),P=new Map();let moved=0,gap=0;const at=e=>{const[x,y]=this.loc(e);let ox=0,oy=0,n=m;while(n&&n.id!=='stage'){ox+=n.offsetLeft;oy+=n.offsetTop;n=n.offsetParent}return[x-ox,y-oy]};
    m.addEventListener('pointerdown',e=>{try{m.setPointerCapture(e.pointerId)}catch(_){}P.set(e.pointerId,at(e));moved=0;if(P.size===2){const[a,b]=[...P.values()];gap=Math.hypot(a[0]-b[0],a[1]-b[1])}});
    m.addEventListener('pointermove',e=>{const o=P.get(e.pointerId);if(!o)return;const q=at(e);P.set(e.pointerId,q);const v=this.view;if(P.size===2){const[a,b]=[...P.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(gap>0)v.z=clamp(v.z*d/gap,1.4,12);gap=d;moved=99}moved+=Math.abs(q[0]-o[0])+Math.abs(q[1]-o[1]);if(moved>8){v.x-=(q[0]-o[0])/v.z/P.size;v.y-=(q[1]-o[1])/v.z/P.size;this.draw()}});
    const up=e=>{const q=P.get(e.pointerId);P.delete(e.pointerId);if(q&&e.type==='pointerup'&&moved<=8&&!P.size)this.tapMap(...q)};m.addEventListener('pointerup',up);m.addEventListener('pointercancel',up);m.addEventListener('wheel',e=>{e.preventDefault();this.zoom(e.deltaY<0?1.15:1/1.15)},{passive:false});
    for(const f of['ledger','corner','divider','seal','vine','frame'])new Image().src=`assets/ui/${f}.webp`}};

Object.assign(UI,{
  pause(){if(G.mode==='ready')clearTimeout(this.rt);else if(G.mode!=='play'||G.hero.dead)return;el('count').textContent='';Pause.open()},
  // back to the fight. If something is close enough to hit him, he gets a count of three first.
  resume(now){In.clear();this.show(null);Snd.play('page');Snd.duck(1);const p=G.hero,hot=!now&&!G.cut&&(G.arena||G.bolts.length||G.foes.some(f=>!f.dead&&!f.ghost&&Math.hypot(f.x-p.x,f.y-p.y)<170));if(!hot){G.mode='play';return}
    G.mode='ready';let n=3;const step=()=>{const c=el('count');if(!n){c.textContent='';G.mode='play';return}c.textContent=n--;c.classList.remove('go');void c.offsetWidth;c.classList.add('go');Snd.play('step');this.rt=setTimeout(step,380)};step()}});
