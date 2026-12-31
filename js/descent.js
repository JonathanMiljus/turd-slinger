// CHAPTER II: the descent. Every depth is dug from (seed, depth), so the same three letters always give the same halls.
// digDepth() is pure: it returns level data plus tiles. Descent runs it: loading, story beats, ambushes, bosses, the way down.
const CH1={def:{...LEVEL},tiles:map.slice()},CFG0={...CFG};
let SC=160; // how many squares of 8 tiles there are in a row of G.seen
function useLevel(def,tiles){for(const k in LEVEL)delete LEVEL[k];Object.assign(LEVEL,def);LW=def.lw||W0;LH=def.lh||H0;SC=def.lw?160:50;BASE_MAP.set(tiles);Object.assign(CFG,CFG0,def.cfg||{})}
const rng=seed=>{let a=seed>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const stratum=d=>d<=12?Math.floor((d-1)/3):Math.floor((d-13)/3)%4;       // four movements, then they repeat
const bossAt=d=>d%3?null:d>12?(d%2?'both':'court'):['frank','drac','both','court'][stratum(d)];     // every third depth ends with the brothers

function digDepth(seed,depth,V){ // V: a fixed chapter's own plan, see js/vespers.js
  const LW=W0,LH=H0,R=rng(Math.imul(seed+1,7919)+Math.imul(depth,104729)),ri=(a,b)=>a+Math.floor(R()*(b-a+1)),pick=a=>a[Math.floor(R()*a.length)],odds=p=>R()<p;
  const M=new Uint8Array(LW*LH).fill(1),st=stratum(depth),boss=V?V.boss:bossAt(depth),look=V?V.look:LOOKS[st],maxCats=V?V.strays:2;
  const fill=(x,y,w,h,t=1)=>{for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)if(i>1&&j>1&&i<LW-1&&j<LH)M[j*LW+i]=t},carve=(x,y,w,h)=>fill(x,y,w,h,0),at=(x,y)=>M[y*LW+x];
  const ledge=(x,y,w)=>{for(let i=x;i<x+w;i++)if(at(i,y)===0)M[y*LW+i]=2},room=(x,y,w,h)=>carve(x,y-h,w,h);   // a room stands on floor row y
  const L={id:2,depth,seed,sanctums:[],cats:[],vials:[],relics:[],walls:[],set:[],tears:[],camps:[],zones:[],prints:[],pools:[],roofs:[],holds:[],closets:[],jars:[],marks:[],movers:[],urns:[],enemies:[],decor:[],arenas:{},ambush:[],hints:[],
    zone:()=>'deep',look,...(V||condition(depth,R))};
  const crack=(x,y,w,h)=>{fill(x,y,w,h,3);L.walls.push({x,y,w,h})};
  let x=14,y=30,n=0,cats=0;
  // ---- who lives here
  const pool=V?V.pool:['thrall','thrall','bat'].concat(depth>1?['skeleton','skeleton']:[],depth>2?['gargoyle']:[],depth>5?['gargoyle','skeleton']:[],depth>12?['choir','attendant','attendant']:[],L.pool||[]);
  const foe=(X,Y,k=pick(pool))=>{const el=depth>3&&k!=='bat'&&k!=='choir'&&odds(Math.min(.3,.05+depth*.014))?1:0;L.enemies.push([k,X,k==='bat'?Y-ri(5,7):k==='choir'?Y-ri(2,4):Y,el])};
  const urn=(X,Y)=>{if(odds(.6))L.urns.push([X,Y])},cat=(X,Y)=>{if(cats<maxCats){L.cats.push({x:X,y:Y,f:V&&V.spots?V.spots[cats]:[6,8,9,10][(depth+cats)%4],ice:V&&V.ice||0});cats++;return true}urn(X,Y)};
  const dress=(a,b,Y,p=.7)=>{if(odds(p))L.decor.push([pick(look.props),ri(a,b),Y,odds(.5)?1:0])};
  // ---- pieces. Each one starts at (x, floor y), digs, and moves the cursor to its far side. Limits: jump 4 up and 5 across, double jump 7 up.
  const P={
    hall(){const w=ri(12,18),h=ri(10,13);room(x,y,w,h);if(odds(.6)){const a=x+ri(2,w-8);ledge(a,y-4,4);urn(a+2,y-4);if(odds(.6)){ledge(a+3,y-7,4);cat(a+5,y-7)}}else{const a=x+ri(4,w-6);fill(a,y-ri(2,3),2,3)}foe(x+w-3,y);if(w>14||depth>4)foe(x+ri(6,w-5),y);dress(x+1,x+3,y);x+=w},
    pit(){const g=ri(4,9),wet=odds(.5),w=g+7;room(x,y,w,ri(10,12));if(wet)fill(x+3,y,g,2,5);else{carve(x+3,y,g,3);fill(x+3,y+2,g,1,4)}if(g>5){ledge(x+3+(g>>1)-1,y-2,3);if(odds(.4))foe(x+3+(g>>1),y-2,'bat')}foe(x+w-2,y);x+=w},
    pillars(){const k=ri(2,4);let X=x+3,Y=y;const w=3+k*6+4;room(x,y-2,w,10);carve(x,y-2,w,2);carve(X,y,k*6+1,4);fill(X,y+3,k*6+1,1,odds(.5)?4:5);X+=ri(3,4);for(let i=0;i<k;i++){Y=clamp(Y+ri(-2,2),y-3,y+1);fill(X,Y,2,y+4-Y);if(i===k-1&&odds(.5))urn(X,Y);if(odds(.35+depth*.02))foe(X+1,Y,'bat');X+=ri(5,6)}fill(X-2,y,Math.max(0,x+w-X+2),4);x+=w},
    mover(){const g=ri(9,13),w=g+7;room(x,y,w,12);fill(x+3,y,g,2,5);L.movers.push({x:x+3,y:y-1,w:3,dx:g-3,p:ri(210,280)});foe(x+3+(g>>1),y-1,'bat');if(depth>3)foe(x+w-2,y);x+=w},
    up(){const k=ri(2,3);for(let i=0;i<k;i++){y-=3;room(x,y,5,11);if(i===k-1||odds(.3))foe(x+3,y);x+=5}},
    down(){const k=ri(2,3);for(let i=0;i<k;i++){y+=ri(2,4);room(x,y,5,12);if(odds(.55))foe(x+3,y);x+=5}},
    climb(){const h=ri(10,15),W=9;carve(x,y-h-8,W,h+8);for(let i=1,s=0;i*3<h;i++,s^=1)ledge(x+(s?1:5),y-i*3,3);foe(x+4,y-(h>>1),'bat');if(depth>2)foe(x+3,y-h+2,'bat');y-=h;urn(x+2,y+h);x+=W},
    fall(){const h=ri(9,15),W=8;room(x,y,W,9);carve(x,y,W,h);for(let i=1,s=0;i*4<h-1;i++,s^=1)ledge(x+(s?0:5),y+i*4,3);y+=h;foe(x+5,y,'thrall');x+=W},
    gallery(){const w=ri(20,26);room(x,y,w,14);for(let i=2;i<w-6;i+=7){ledge(x+i,y-4,4);if(odds(.6))ledge(x+i+3,y-8,4)}const a=x+ri(8,w-10),q=ri(3,4);fill(a,y,q,2,odds(.5)?5:1);foe(x+5,y);foe(x+w-4,y);foe(x+(w>>1),y-4,odds(.5)?'skeleton':'bat');const t=[...Array(w)].map((_,i)=>x+i).filter(i=>at(i,y-8)===2);t.length?cat(t[t.length>>1],y-8):urn(x+3,y-4);dress(x+1,x+2,y,1);x+=w},
    vault(){const w=20;room(x,y,w,11);carve(x+3,y+2,15,6);carve(x+5,y,3,2);ledge(x+5,y,3);ledge(x+5,y+4,3);foe(x+11,y+8);const deep=depth>3;if(deep)crack(x+13,y+2,1,6);cat(x+15,y+8);L.urns.push([x+16,y+8]);foe(x+w-3,y);dress(x+10,x+14,y);x+=w},
    ambush(){const w=24;room(x,y,w,12);ledge(x+4,y-4,4);ledge(x+w-8,y-4,4);const wave=k=>[...Array(k)].map((_,i)=>{const b=odds(.35);return[b?'bat':pick(pool),x+(i%2?w-ri(4,7):ri(4,7)),b?y-6:y,depth>5&&odds(.25)?1:0]});
      L.ambush.push({x0:x,x1:x+w-1,y,trigger:x+8,gates:[[x,y-12,12],[x+w-1,y-12,12]],waves:[...Array(depth>6?3:2)].map((_,i)=>wave(2+i+Math.min(2,depth>>2)))});x+=w},
    // ---- the mountain's own, only ever asked for by name in js/pass.js
    still(){const w=26;room(x,y,w,16);ledge(x+15,y-10,6);cat(x+18,y-10);(L.still=L.still||[]).push({x:x+8,y:y-10,w:6,h:7,step:[x+11,y-5]});foe(x+w-4,y);foe(x+w-9,y,'snowling');if(L.still.length===1)L.hints.push({r:[x+3,y-8,x+12,y+1],touch:'The air is so still here that the snow has stopped falling. Aim up and SLING into it.',key:'The air is so still here that the snow has stopped falling. Hold up and sling into it.'});dress(x+1,x+2,y,1);x+=w},
    cliff(){const w=27;room(x,y,w,14);fill(x+9,y-1,3,1);fill(x+12,y-2,w-12,2);y-=2;L.rider={x:x+w-6,y,trigger:x+15};L.decor.push([4,x+4,y+2,0]);x+=w},
    cart(){const w=23;room(x,y,w,12);L.cart={x:x+12,y};L.cats.push({x:x+12,y,f:9,shy:1});L.decor.push([2,x+7,y]);x+=w},
    tunnel(){const w=23,h=8;carve(x,y-h+2,w,h-3);carve(x+1,y-h+1,w-2,h-1);carve(x+2,y-h,w-4,h);room(x,y,w,5);L.roof=[x-1,x+w];L.smear={x0:x+2,x1:x+w-2,y};foe(x+15,y,'breathless');L.hints.push({r:[x+3,y-8,x+12,y+1],touch:'Something enormous came through here. It was round, and in no hurry.',key:'Something enormous came through here. It was round, and in no hurry.'});x+=w},
    // ---- the arena's own, for js/arena.js. L.set holds its props as [frame, x, y, flip], L.tears the two ends of each tear
    camp(){const w=20;room(x,y,w,13);L.camps.push({x:x+9,y});L.set.push([13,x+2,y,0],[15,x+16,y,1]);x+=w},
    stands(){const k=3;for(let i=0;i<k;i++){room(x,y,4,12);y-=2;x+=4}room(x,y,14,13);L.set.push([12,x+4,y,0]);ledge(x+8,y-5,5);cat(x+10,y-5);foe(x+10,y);x+=14;for(let i=0;i<k-1;i++){y+=2;room(x,y,4,14);if(i===1)urn(x+1,y);x+=4}},
    lion(){const w=24;room(x,y,w,13);ledge(x+8,y-4,4);ledge(x+13,y-7,5);cat(x+15,y-7);L.set.push([16,x+20,y,0]);foe(x+18,y,'lion');foe(x+12,y,'lion');x+=w},
    tear(){room(x,y,13,12);L.tears.push({a:[x+10,y]});L.set.push([17,x+4,y-5,0]);foe(x+5,y);x+=16;y=y>33?y-8:y+7;L.tears[L.tears.length-1].b=[x+2,y];room(x,y,17,12);ledge(x+9,y-4,5);cat(x+11,y-4);foe(x+13,y);foe(x+7,y-6,'bat');x+=17;
      if(L.tears.length===1)L.hints.push({r:[x-33,2,x-23,58],touch:'The wall goes all the way up. The tear does not go anywhere. It is already there.',key:'The wall goes all the way up. The tear does not go anywhere. It is already there.'})},
    loft(){const w=24;room(x,y,w,17);ledge(x+13,y-13,8);cat(x+18,y-13);L.tears.push({a:[x+5,y],b:[x+14,y-13]});L.set.push([13,x+10,y,1]);foe(x+18,y);foe(x+21,y,'lion');foe(x+12,y-9,'bat');x+=w},
    cells(){const w=24,h=8;carve(x,y-h+2,w,h-3);carve(x+1,y-h+1,w-2,h-1);carve(x+2,y-h,w-4,h);room(x,y,w,5);if(!L.roof)L.roof=[x-1,x+w];for(const q of[5,11,17])L.set.push([14,x+q,y,q===11?1:0]);foe(x+9,y,'bearer');foe(x+15,y,'netman');if(cat(x+20,y)){L.cats[L.cats.length-1].shy=1;L.cart={x:x+20,y}}x+=w},
    // ---- the city's own, for js/city.js. L.zones is where the foot keeps coming down, L.prints where it has been
    street(){const w=28;room(x,y,w,16);L.set.push([1,x+4,y,0],[2,x+11,y,0],[1,x+17,y,1],[0,x+23,y,0]);if(cat(x+23,y)&&L.cats.length===4){L.cats[3].shy=1;L.cart={x:x+23,y}}foe(x+10,y,'flat');foe(x+15,y);foe(x+20,y);dress(x+7,x+8,y,1);x+=w},
    roofs(){const w=26;room(x,y,w,18);L.set.push([1,x+5,y,0],[1,x+11,y,1],[1,x+19,y,0]);ledge(x+2,y-4,6);ledge(x+8,y-8,7);ledge(x+16,y-5,7);cat(x+11,y-8);foe(x+19,y-5,'lampman');foe(x+6,y,'flea');foe(x+14,y,'flat');foe(x+22,y,'flea');x+=w},
    tread(){const w=36;room(x,y,w,17);for(const q of[8,22]){carve(x+q,y,4,2);L.prints.push({x:x+q,y})}L.zones.push({x0:x+3,x1:x+w-3,y});L.set.push([2,x+4,y,0],[4,x+16,y,0],[2,x+31,y,1]);cat(x+17,y);foe(x+14,y,'flat');foe(x+19,y,'flat');foe(x+28,y,'flat');foe(x+31,y,'lampman');x+=w},
    alley(){const w=24,h=8;carve(x,y-h+2,w,h-3);carve(x+1,y-h+1,w-2,h-1);carve(x+2,y-h,w-4,h);room(x,y,w,5);if(!L.roof)L.roof=[x-1,x+w];L.set.push([17,x+6,y-3,0],[4,x+12,y,1],[17,x+17,y-3,1]);foe(x+8,y,'flat');foe(x+12,y,'lampman');foe(x+16,y,'flat');cat(x+20,y);x+=w},
    // ---- the lagoon's own, for js/lagoon.js. L.pools: x0, x1, floor row, and how low and how high the water goes
    shore(){const w=27;room(x,y,w,16);L.set.push([3,x+5,y,0],[2,x+11,y,0],[1,x+19,y,0],[12,x+23,y,0],[12,x+8,y,1]);ledge(x+13,y-4,6);cat(x+16,y-4);foe(x+9,y,'pilgrim');foe(x+17,y,'pilgrim');foe(x+22,y,'pilgrim');foe(x+13,y-8,'bat');x+=w},
    pool(){const w=34,d=7;room(x,y,w,17);carve(x+5,y,24,d);ledge(x+5,y+3,3);ledge(x+26,y+3,3);fill(x+11,y+2,2,d-2);fill(x+20,y+2,2,d-2);ledge(x+14,y-3,5);cat(x+16,y-3);L.set.push([5,x+2,y,0],[1,x+16,y+d,0],[4,x+31,y,1],[12,x+24,y+d,0]);L.pools.push({x0:x+5,x1:x+28,bot:y+d,lo:y+5.1,hi:y+.4});foe(x+9,y+d,'eel');foe(x+24,y+d,'eel');foe(x+15,y-7,'bat');foe(x+32,y,'pilgrim');x+=w},
    pipes(){const w=27;room(x,y,w,14);L.set.push([3,x+7,y,0],[3,x+17,y,0],[9,x+12,y,0],[15,x+23,y,0]);foe(x+5,y,'eel');foe(x+15,y,'eel');ledge(x+9,y-4,5);ledge(x+15,y-7,5);cat(x+17,y-7);foe(x+22,y,'berg');foe(x+25,y,'pilgrim');x+=w},
    tomb(){const w=25,h=8;carve(x,y-h+2,w,h-3);carve(x+1,y-h+1,w-2,h-1);carve(x+2,y-h,w-4,h);room(x,y,w,5);L.roofs.push([x-1,x+w]);L.set.push([13,x+7,y-3,0],[13,x+19,y-3,1],[15,x+4,y,0],[16,x+9,y,0],[15,x+21,y,1]);L.tomb={x:x+13,y};cat(x+22,y);x+=w},
    culvert(){const w=26;room(x,y,w,13);carve(x+3,y,4,7);carve(x+19,y,4,7);carve(x+3,y+4,20,3);ledge(x+3,y+3,2);ledge(x+21,y+3,2);L.set.push([3,x+13,y+7,0],[5,x+13,y,0]);cat(x+12,y+7);L.pools.push({x0:x+3,x1:x+22,bot:y+7,lo:y+6.1,hi:y+.4});foe(x+11,y,'berg');foe(x+16,y+7,'eel');foe(x+24,y,'pilgrim');x+=w},
    crossing(){const w=62,d=8;room(x,y,w,17);carve(x+6,y,50,d);for(const q of[6,53]){ledge(x+q,y+4,3);ledge(x+q,y+1,2+(q>9?1:0))}L.set.push([14,x+5,y,0],[12,x+2,y,0],[14,x+56,y,1],[12,x+59,y,1],[1,x+22,y+d,0],[2,x+33,y+d,0],[5,x+44,y+d,1]);L.pools.push({x0:x+6,x1:x+55,bot:y+d,lo:y+.7,hi:y+.4});L.boat={x0:x+14.5,x1:x+47.5,y};foe(x+3,y,'pilgrim');foe(x+59,y,'pilgrim');foe(x+57,y,'berg');foe(x+28,y+d,'eel');foe(x+40,y+d,'eel');x+=w},
    dray(){const w=17;room(x,y,w,13);L.cart={x:x+9,y};L.cats.push({x:x+9,y,f:10,shy:1});L.set.push([4,x+3,y,0],[12,x+14,y,0]);x+=w},
    // ---- the temple's own, for js/temple.js. L.set holds its props, L.home where the famous nine lie down, L.keep the spots no other cat may take
    gate8(){const w=26;room(x,y,w,16);L.set.push([14,x+4,y,0],[1,x+8,y,0],[1,x+17,y,0]);L.deuce={x:x+12,y,r:2.6};L.hole={x:x+21,y,r:3};L.keep=[L.deuce,L.hole];L.home={};L.dead=[];ledge(x+12,y-5,5);ledge(x+18,y-9,5);cat(x+20,y-9);x+=w},
    court8(){const w=40;room(x,y,w,17);L.set.push([1,x+2,y,0],[0,x+8,y,0],[1,x+15,y,0],[3,x+20,y,0],[1,x+26,y,0],[5,x+31,y,0],[11,x+36,y,0],[1,x+38,y,0]);ledge(x+10,y-5,5);ledge(x+24,y-6,6);ledge(x+30,y-10,6);cat(x+33,y-10);
      L.home.louis={x:x+8,y,up:21,p:'sleep',r:5};L.home.sansa={x:x+13,y,f:0};L.home.izzy={x:x+17,y};L.home.maple={x:x+24,y,f:1};L.deuce2={x:x+34,y};L.master={x:x+26,y,r:0};L.dead.push([x+4,y,0],[x+13,y,1],[x+30,y,1]);L.cats.unshift({x:x+34,y,f:8,shy:1,dawn:1});cats++;x+=w},
    nave8(){const w=30;room(x,y,w,16);L.set.push([5,x+4,y,0],[1,x+8,y,0],[11,x+18,y,0],[1,x+22,y,0],[5,x+26,y,0]);L.priest={x:x+13,y,r:2.4};L.keep.push(L.priest);ledge(x+5,y-5,5);ledge(x+14,y-9,7);ledge(x+9,y-8,3);cat(x+17,y-9);L.home.abby={x:x+20,y};L.home.jerry={x:x+7,y:y-5};L.dead.push([x+9,y,0],[x+21,y,1]);x+=w},
    kitchen8(){const w=22;room(x,y,w,10);L.set.push([1,x+3,y,0],[10,x+9,y,0],[9,x+16,y,0],[11,x+20,y,0]);ledge(x+12,y-5,6);cat(x+15,y-5);L.home.freddy={x:x+13,y};L.home.tom={x:x+5,y,f:1};L.dead.push([x+14,y,0]);x+=w},
    throne8(){const w=32;room(x,y,w,17);L.set.push([5,x+3,y,0],[11,x+7,y,0],[1,x+10,y,0],[1,x+22,y,0],[11,x+25,y,0],[5,x+28,y,0]);L.throne={x:x+16,y,r:3.2};L.keep.push(L.throne);ledge(x+2,y-5,5);ledge(x+8,y-9,5);ledge(x+22,y-6,5);cat(x+10,y-9);L.home.meow={x:x+13,y,f:1};L.home.muffin={x:x+24,y};for(const k in L.home)L.keep.push(L.home[k]);x+=w},
    steps8(){L.split=x;L.seal={gates:[[x,y-8,12]]};L.marks=[x+7];for(let i=0;i<3;i++){y+=4;room(x,y,5,12);x+=5}L.set.push([17,x-3,y,1])},
    crypt8(){const w=26;room(x,y,w,13);L.set.push([6,x+3,y,0],[6,x+9,y,0],[7,x+14,y,0],[6,x+19,y,0],[6,x+24,y,0]);ledge(x+6,y-5,6);ledge(x+15,y-6,6);urn(x+8,y-5);urn(x+18,y-6);L.marks.push(x+15);foe(x+6,y,'shabti');foe(x+11,y,'shabti');foe(x+12,y,'shabti');foe(x+17,y,'shabti');foe(x+22,y,'embalm');foe(x+16,y-7,'aunt');x+=w},
    drapes8(){const w=26;room(x,y,w,14);carve(x+4,y,18,5);fill(x+4,y+4,18,1,4);fill(x+8,y,2,5);fill(x+13,y-1,2,6);fill(x+18,y,2,5);L.set.push([15,x+6,y-7,0],[15,x+12,y-7,1],[15,x+20,y-7,0],[17,x+24,y,1]);L.marks.push(x+22);foe(x+11,y-5,'aunt');foe(x+19,y-6,'aunt');foe(x+24,y,'shabti');x+=w},
    jars8(){const w=21;room(x,y,w,9);L.set.push([9,x+4,y,0],[8,x+11,y,0],[9,x+17,y,1]);foe(x+9,y,'embalm');foe(x+13,y,'shabti');foe(x+15,y,'shabti');foe(x+18,y,'embalm');urn(x+2,y);x+=w},
    // ---- the house's own, for js/house.js. L.set holds the furniture, L.holds the sealed doors, L.closets what is shut in where, L.jars what everybody kept to himself
    wait9(){const w=40;room(x,y,w,16);L.set.push([15,x-9,y,0],[8,x+3,y,0],[10,x+7,y,0],[13,x+13,y-4,0],[17,x+18,y,0],[9,x+21,y-10,0],[7,x+25,y,0],[12,x+31,y-4,0],[14,x+38,y,0]);for(const q of[11,16,22,28,34])foe(x+q,y,'guest');L.wait={x:x+10,y};L.marks.push(x+4,x+24);ledge(x+7,y-4,5);ledge(x+14,y-7,6);ledge(x+22,y-8,9);ledge(x+33,y-5,5);closet(x+27,y-8);x+=w},
    hold9(){const w=27,n=L.holds.length;room(x,y,w,12);fill(x+21,y-12,1,6);L.holds.push({x:x+21,y,need:n?18:14});L.set.push([10,x+3,y,0],[n?3:13,x+8,y-(n?0:3),0],[n?17:7,x+13,y,0],[10,x+25,y,0]);foe(x+10,y,'footman');foe(x+16,y,n?'stopper':'footman');if(n)foe(x+13,y,'footman');x+=w},
    gallery9(){const w=36;room(x,y,w,17);L.set.push([10,x+2,y,0],[12,x+7,y-4,0],[8,x+12,y,0],[9,x+17,y-12,0],[11,x+22,y,0],[13,x+27,y-4,0],[10,x+35,y,0],[14,x+19,y-8,0]);ledge(x+4,y-4,7);ledge(x+13,y-8,10);ledge(x+26,y-6,9);closet(x+15,y-8);closet(x+31,y-6);foe(x+9,y,'footman');foe(x+18,y,'stopper');foe(x+20,y-8,'footman');foe(x+23,y,'guest');foe(x+28,y,'footman');foe(x+33,y,'stopper');x+=w},
    steps9(){L.split=x;for(let i=0;i<3;i++){y+=4;room(x,y,5,12);x+=5}L.marks.push(x+6)},
    shelves9(){const w=36;room(x,y,w,14);L.set.push([3,x+5,y,0],[3,x+10,y,0],[10,x+14,y,0],[3,x+19,y,0],[3,x+24,y,0],[10,x+29,y,0]);L.shelf={x:x+8,y};ledge(x+4,y-6,7);ledge(x+16,y-4,5);ledge(x+22,y-7,8);jar(x+6,y-6);jar(x+9,y-6);jar(x+13,y);jar(x+18,y-4);jar(x+22,y);jar(x+28,y-7);closet(x+25,y-7);foe(x+12,y,'footman');foe(x+17,y,'footman');foe(x+22,y,'stopper');foe(x+30,y,'footman');x+=w},
    stores9(){const w=30;room(x,y,w,15);carve(x+5,y,20,5);fill(x+5,y+4,20,1,4);fill(x+9,y,2,5);fill(x+14,y-1,2,6);fill(x+19,y,2,5);jar(x+9,y);jar(x+15,y-1);jar(x+19,y);L.set.push([10,x+2,y,0],[3,x+27,y,0]);ledge(x+21,y-5,8);closet(x+27,y-5);foe(x+20,y,'guest');foe(x+27,y,'stopper');foe(x+29,y,'footman');jar(x+25,y);x+=w},
    bed9(){const w=30;room(x,y,w,13);L.set.push([10,x+4,y,0],[6,x+15,y,0],[10,x+22,y,0],[7,x+26,y,0],[12,x+8,y-4,0]);L.cart={x:x+15,y};L.cats.push({x:x+15,y,f:9,shy:1});cats++;x+=w},
  };
  const jar=(X,Y)=>L.jars.push([X,Y]),closet=(X,Y)=>{if(cat(X,Y))L.closets.push({x:X,y:Y,i:L.cats.length-1})};
  const lamp=(X,Y)=>V&&V.house?L.set.push([10,X,Y,0]):V&&V.temple?L.set.push([1,X,Y,0]):L.decor.push([2,X,Y]);
  const sanctum=()=>{room(x,y,10,10);L.sanctums.push({x:x+4,y});lamp(x+8,y);x+=10};
  const dig=k=>{let last='';for(let i=0;i<k&&x<(boss?212:250);i++){const o=['hall','pit','pillars','gallery','mover','vault'].filter(q=>(q!=='vault'||y<48)&&(q!=='mover'||depth>1)),v=(y>27?['up']:[]).concat(y<44?['down']:[],y>30&&depth>1?['climb']:[],y<38?['fall']:[]);
      let q=odds(.36)&&v.length?pick(v):pick(o);if(q===last)q=pick(o);if(depth>1&&i===(k>>1)&&(L.ambush.length===0||depth>6))q='ambush';last=q;P[q]()}};
  // ---- the depth itself
  carve(3,y-11,11,11);L.sanctums.push({x:5,y});lamp(11,y);
  if(V&&(V.temple||V.house));else if(V)L.decor.push([5,14,y]);else if(depth>=1)L.relics.push({id:'spatter',x:13,y,f:14});if(!V&&depth>=2)L.relics.push({id:'gas',x:15,y,f:13,ped:1});if(!V&&depth>=4)L.relics.push({id:'weight',x:17,y,f:13});  // whatever he missed is waiting at the door
  room(x,y,6,11);x+=6;
  const k=5+Math.min(3,depth>>2),half=p=>{if(p)for(const q of p){P[q]();if(V.dark&&odds(.5))L.decor.push([2,x-2,y])}else dig(k)};half(V&&V.plan1);
  if(!L.cats.length)P.gallery();
  if(!V&&depth%2===0&&depth<=10)L.vials.push({x:x+2,y,id:depth/2-1});
  L.inscription={x,y};sanctum();half(V&&V.plan2);
  if(boss){while(y<24)P.down();sanctum();const w=V&&V.square||36;carve(x,y-6,2,6);x+=2;carve(x,y-18,w,18);if(boss!=='frank'){ledge(x+6,y-4,5);ledge(x+w-11,y-4,5)}if(V)for(const q of w>40?[3,15,28,40]:V.temple?[1,11,26,36]:[3,12,23,32])lamp(x+q,y);fill(x+w,y-6,1,6,6);carve(x+w+1,y-8,1,8);
    L.arenas.deep={x0:x,x1:x+w-1,y,gates:[[x-1,y-6,6],[x+w,y-6,6]],trigger:x+8};x+=w+2}
  // the way down
  room(x,y,14,11);carve(x+6,y,5,LH-y);L.exit=V?null:{x0:x+6,x1:x+11,y};L.decor.push([2,x+3,y]);L.w=x+16;if(depth===1&&!V)L.hints.push({r:[x-6,y-12,x+5,y+1],touch:'The way down. Step in.',key:'The way down. Step in.'});
  if(V&&V.open){const end=L.arenas.deep?L.arenas.deep.x0-12:x;for(let i=3;i<end;i++){if(L.roof&&i>=L.roof[0]&&i<=L.roof[1]||L.roofs.some(r=>i>=r[0]&&i<=r[1]))continue;let j=0;while(j<LH&&M[j*LW+i]===1)j++;if(j<LH)for(let q=0;q<j;q++)M[q*LW+i]=0}} // no roof on a mountain, until the castle
  L.scale=(f,X)=>{const e=f.elite;f.hp=Math.round(f.hp*Math.min(4.5,1+(depth-1)*.13)*(L.hp||1)*(e?2.4:1));f.dmg=Math.round(f.dmg*Math.min(1.9,1+(depth-1)*.045));if(e){f.s=1.22;f.w*=1.15;f.h*=1.18;f.soilMax*=2;f.dmg=Math.round(f.dmg*1.2)}};
  L.name=V?V.name:depthName(depth,R);return{def:L,tiles:M}}

const Descent={
  // carry: a Chapter I save whose spells and hearts come along
  fresh(seed,carry){const s=Object.assign(Save.fresh(),{ch:2,seed:seed==null?Math.floor(Math.random()*32768):seed,depth:1,best:1,told:0,strays:0,ruined:0,downs:0});
    if(carry)for(const k of['spatter','gas','weight','xp'])s[k]=JSON.parse(JSON.stringify(carry[k]));s.diff=carry?carry.diff??1:1;return s},
  letters:n=>[10,5,0].map(b=>Save.AB[n>>b&31]).join(''),
  load(){const s=G.save,d=digDepth(s.seed,s.depth);useLevel(d.def,d.tiles);G.hinted={};G.mile=Math.floor(s.ruined/25);Object.assign(G.zoneMix,{road:0,sewer:0,lab:0,deep:1});this.paint()},
    // the painted hall behind everything, washed with this movement's colour
  paint(){const im=IMG[LEVEL.look.back],c=document.createElement('canvas');c.width=im.width;c.height=im.height;const g=c.getContext('2d');g.drawImage(im,0,0);if(LEVEL.look.wash){g.globalCompositeOperation='color';g.fillStyle=LEVEL.look.wash;g.fillRect(0,0,c.width,c.height)}if(LEVEL.look.dim){g.globalCompositeOperation='source-over';g.fillStyle=`rgba(5,3,10,${LEVEL.look.dim})`;g.fillRect(0,0,c.width,c.height)}IMG.deep=c},
  arrive(){const s=G.save,d=s.depth;UI.card(`Depth ${d}`,LEVEL.name,LEVEL.rule);const rule=()=>LEVEL.rule&&after(70,()=>UI.read(LEVEL.rule));if(s.told>=d)return rule();after(150,()=>{s.told=d;Save.write();const t=TALES[d]||(d%3===0?null:d%2?Bark.deal('road'):null);if(t)UI.talk(t,rule);else rule()})},
  check(){const p=G.hero,s=G.save,A=LEVEL.arenas.deep,e=LEVEL.exit;
    const own={3:Vespers,4:Pass,5:Arena,6:City,7:Lagoon,8:Temple,9:House,10:Last}[LEVEL.id];if(own&&own.check())return;
    if(e&&p.x>e.x0*T&&p.x<e.x1*T&&p.y>(e.y+3)*T)return this.next();
    if(A&&!this.beaten&&p.x>A.trigger*T&&p.x<A.x1*T&&p.ground)return(own||this).boss(A);
    for(const a of LEVEL.ambush)if(!a.done&&p.ground&&p.x>a.trigger*T&&p.x<a.x1*T-60&&Math.abs(p.y-a.y*T)<14*T){a.wave=0;G.arena=a;setGates(a,1);G.shots.length=0;Snd.play('stone');Snd.buzz(.8,.12);UI.shout('Occupied');this.wave(a);return}
    const i=LEVEL.inscription;if(!i.read&&Math.abs(p.x-i.x*T)<40&&Math.abs(p.y-i.y*T)<80){i.read=1;const w=LEVEL.carved?LEVEL.carved[LEVEL.id===4?0:1]:Bark.inscription(s.depth);UI.tell(w,'Carved in the wall: “'+w+'”')}},
  wave(a){for(const e of crowd(a.waves[a.wave])){const f=makeFoe(e);f.st=e[0]==='bat'||e[0]==='choir'||e[0]==='aunt'?'fly':e[0]==='gargoyle'?'wake':'walk';f.t=0;f.amb=1;G.foes.push(f);for(let i=0;i<5;i++)gas(f.x+rnd(-10,10),f.y-rnd(0,30),.8)}Snd.play('tele')},
  step(){const a=G.arena;if(!a||!a.waves||G.hero.dead)return;if(G.foes.some(f=>f.amb&&!f.dead))return;a.wave++;if(a.wave<a.waves.length)return this.wave(a);
    a.done=1;setGates(a,0);G.arena=null;Snd.play('stone');UI.shout('Vacant');const p=G.hero;for(const d of[-1,0,1])G.items.push({k:d?'heart':'bile',x:clamp(p.x+d*30,a.x0*T+30,a.x1*T-20),y:p.y-60,vy:-2,t:0})},
  // ---- the brothers
  boss(A){const d=G.save.depth,k=bossAt(d),up=1+Math.max(0,d-12)*.09;Story.enter(A);const list=[];
    const F=(hp,x,second)=>{const f=makeFrankula(x*T,A.y*T,second);f.hp=f.max=Math.round(hp*up);f.dmg=Math.round(f.dmg*(1+d*.05));f.harmless=1;list.push(f);return f},D=hp=>{const f=makeDracenstein((A.x1-9)*T,A.y*T);f.hp=f.max=Math.round(hp*up);f.harmless=1;list.push(f);return f};
    const lead=k==='frank'?F(1500,A.x1-7):k==='drac'?D(1650):k==='both'?D(2000):D(3500);this.pair=k==='both';if(k==='court')F(1500,A.x1-3,true);
    G.foes=G.foes.filter(f=>!(f.x>A.x0*T-40&&f.x<A.x1*T+40));G.foes.push(...list);
    UI.talk(TALES[d+'b']||Bark.deal('meet'),()=>{for(const f of list)f.harmless=0;G.boss=lead;UI.boss(lead);Snd.music(tune('boss'))})},
  mid(){if(!this.pair)return;const A=G.arena,f=makeFrankula((A.x0+5)*T,(A.y-14)*T,true);f.hp=f.max=700;f.st='jump';f.t=0;f.vy=1;f.face=1;G.foes.push(f);Snd.play('roar');Bark.say(LATE)},
  bossDown(){const s=G.save,d=s.depth;this.beaten=1;s.downs++;s.ruined+=2;G.bolts.length=0;UI.boss(null);Snd.music(tune('stage'));Bark.clear();G.hero.inv=9999;for(const f of G.foes)if(f.k==='frankula'&&f.st!=='sat'){f.hp=0;f.ghost=1;f.st='sat';f.t=0;f.vx=0}
    after(110,()=>{UI.talk(TALES[d+'e']||Bark.deal('part'),()=>{setGates(G.arena,0);G.arena=null;G.boss=null;G.hero.inv=60;Snd.play('stone');Snd.music(tune('stage'));if(!s.weight)G.items.push({k:'relic',id:'weight',f:13,x:G.hero.x+60,y:LEVEL.arenas.deep.y*T-6,t:0});for(const q of[-1,1])G.items.push({k:'heart',x:clamp(G.hero.x+q*50,LEVEL.arenas.deep.x0*T+20,LEVEL.arenas.deep.x1*T),y:G.hero.y-50,vy:-2,t:0});s.met=d;Save.write();if(d===12)UI.tell('He has a trade now. The descent goes on for as long as there are days to ruin.')})})},
  ruin(f){const s=G.save;s.ruined++;const m=Math.floor(s.ruined/25);if(m>G.mile){G.mile=m;const w=Bark.deal('tally');UI.tell(w,`${s.ruined} days ruined. ${w}`)}},
  next(){const s=G.save,p=G.hero,keep={rage:p.rage,spell:p.spell,act:p.act};s.depth++;s.best=Math.max(s.best,s.depth);s.cp=s.cats=s.walls=0;delete s.huts;G.seen=new Set();this.enter();Object.assign(G.hero,keep);Snd.play('gas');Save.write()},
  enter(){Snd.music(tune('stage'));this.load();this.beaten=G.save.met===G.save.depth;reset();if(this.beaten&&LEVEL.arenas.deep)setGates(LEVEL.arenas.deep,0);G.fade=40;this.arrive()},
};
