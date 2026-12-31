// One control state fed by touch, keyboard and gamepad. Game code only reads In.x, In.y, In.fire, In.cast and In.hit('jump').
const In={x:0,y:0,fire:false,held:{},edge:{},touch:matchMedia('(pointer:coarse)').matches,rot:false,
  hit(k){const v=this.edge[k];this.edge[k]=0;return !!v},
  press(k){this.held[k]=true;this.edge[k]=8},release(k){this.held[k]=false},
  tick(){for(const k in this.edge)if(this.edge[k]>0)this.edge[k]--;this.pad();
    const h=this.held;let x=(h.right?1:0)-(h.left?1:0),y=(h.down?1:0)-(h.up?1:0);
    if(this.stick){x=this.stick.x;y=this.stick.y}if(this.gp&&(this.gp.x||this.gp.y)){x=this.gp.x;y=this.gp.y}
    if(G.guilt>0&&!G.cut)x=-x; // Mummie's Guilt Trip
    this.x=x;this.y=y;this.fire=!!h.fire||!!this.gpFire;this.cast=!!h.cast||!!this.gpCast},
  // Forget every thumb and key. A phone does not always say that a thumb was lifted while a menu or a scene covered the controls, so anything that opens or closes one calls this.
  drops:[],clear(){for(const f of this.drops)f();this.held={};this.edge={};this.stick=null},
  pad(){const p=navigator.getGamepads&&[...navigator.getGamepads()].find(Boolean);if(!p){this.gp=null;this.gpFire=this.gpCast=false;return}
    const b=i=>p.buttons[i]&&p.buttons[i].pressed,d=v=>Math.abs(v)>.35?v:0;
    this.gp={x:d(p.axes[0])||((b(15)?1:0)-(b(14)?1:0)),y:d(p.axes[1])||((b(13)?1:0)-(b(12)?1:0))};this.gpFire=b(2);this.gpCast=b(6)||b(7);
    this.pv=this.pv||{};for(const[i,k]of[[0,'jump'],[1,'dash'],[5,'dash'],[3,'reckon'],[4,'spell'],[8,'ally'],[9,'pause']]){if(b(i)&&!this.pv[i])this.press(k);if(!b(i)&&this.pv[i])this.release(k);this.pv[i]=b(i)}},
};
{const K={ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',ArrowUp:'up',KeyW:'up',ArrowDown:'down',KeyS:'down',KeyJ:'fire',KeyX:'fire',KeyU:'cast',KeyV:'cast',KeyK:'jump',Space:'jump',KeyZ:'jump',KeyL:'dash',ShiftLeft:'dash',ShiftRight:'dash',KeyC:'dash',KeyQ:'spell',KeyE:'spell',KeyF:'reckon',KeyR:'reckon',KeyG:'ally',Escape:'pause',KeyP:'pause',Enter:'ok'};
 addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;const k=K[e.code];if(!k)return;if(e.target.tagName!=='BUTTON'||k!=='ok'&&e.code!=='Space')e.preventDefault();if(!e.repeat){In.press(k);UI.key(k)}});
 addEventListener('keyup',e=>{const k=K[e.code];if(k)In.release(k)});addEventListener('blur',()=>In.clear());}
In.bindTouch=function(){
  const $=i=>document.getElementById(i),zone=$('stick'),nub=$('nub'),base=$('base');let id=null,ox=0,oy=0;const put=()=>base.style.transform=`translate(${ox-zone.offsetLeft}px,${oy-zone.offsetTop}px)`;
  const loc=e=>{const r=$('stage').getBoundingClientRect();return In.rot?[e.clientY-r.top,r.right-e.clientX]:[e.clientX-r.left,e.clientY-r.top]};
  const drop=()=>{id=null;In.stick=null;nub.style.transform='';base.classList.remove('on');base.style.transform=''};In.drops.push(drop);
  const take=e=>{id=e.pointerId;try{zone.setPointerCapture(id)}catch(_){}[ox,oy]=loc(e);put();base.classList.add('on')};
  // a thumb that stayed down through a scene or a menu takes the stick again as soon as it moves
  const mv=e=>{if(id===null&&e.buttons&&e.pointerType!=='mouse'&&G.mode==='play'&&!G.cut)take(e);if(e.pointerId!==id)return;const[x,y]=loc(e);let dx=x-ox,dy=y-oy;const m=Math.hypot(dx,dy),R=44;if(m>R){ox+=dx*(1-R/m);oy+=dy*(1-R/m);dx*=R/m;dy*=R/m;put()}
    nub.style.transform=`translate(${dx}px,${dy}px)`;const s=v=>Math.abs(v)<.3?0:v;In.stick={x:s(dx/R),y:s(dy/R)};e.preventDefault()};
  // the newest thumb always wins: an old one may be a thumb that left without a word
  zone.addEventListener('pointerdown',e=>{if(id!==null)drop();In.usedTouch(e);take(e);mv(e)});
  zone.addEventListener('pointermove',mv);
  const up=e=>{if(e.pointerId===id)drop()};
  zone.addEventListener('pointerup',up);zone.addEventListener('pointercancel',up);zone.addEventListener('lostpointercapture',up);
  // A thumb may slide from button to button without lifting. One that began on Sling keeps slinging while it also presses Jump or Dash.
  const keys=[...document.querySelectorAll('[data-k]')],slide=['fire','cast','jump','dash'];
  const under=e=>{let b=null,m=1.12;for(const q of keys){if(!slide.includes(q.dataset.k))continue;const r=q.getBoundingClientRect();if(!r.width)continue;const d=Math.hypot(e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2)/(r.width/2);if(d<m){m=d;b=q}}return b};
  keys.forEach(b=>{const k=b.dataset.k;let pid=null,also=null;const down=q=>{q.classList.add('on');In.press(q.dataset.k);UI.key(q.dataset.k)},lift=q=>{q.classList.remove('on');In.release(q.dataset.k)};
    b.addEventListener('pointerdown',e=>{e.preventDefault();if(pid!==null)free();pid=e.pointerId;In.usedTouch(e);try{b.setPointerCapture(pid)}catch(_){}also=null;down(b)});
    b.addEventListener('pointermove',e=>{if(e.pointerId!==pid||!slide.includes(k))return;const q=under(e);if(!q||q===(also||b))return;if(also)lift(also);else if(k!=='fire')lift(b);also=q===b?null:q;if(also)down(also);else if(k!=='fire')down(b)});
    const free=()=>{if(pid===null)return;pid=null;if(also)lift(also);also=null;lift(b)},off=e=>{if(e.pointerId===pid)free()};In.drops.push(free);
    b.addEventListener('pointerup',off);b.addEventListener('pointercancel',off);b.addEventListener('lostpointercapture',off)});
  document.addEventListener('contextmenu',e=>{if(e.target.tagName!=='INPUT')e.preventDefault()});
  for(const t of ['touchmove','gesturestart','dblclick'])document.addEventListener(t,e=>{if(!e.target.closest('.scroll,input'))e.preventDefault()},{passive:false});
};
In.usedTouch=function(e){if(e.pointerType==='touch'&&!this.touch){this.touch=true}document.body.classList.toggle('touch',this.touch)};
