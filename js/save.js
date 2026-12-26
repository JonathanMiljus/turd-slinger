// Autosave in the browser, one slot per chapter, plus codes that carry progress to any other device:
// Chapter I 12 characters (old 10-character codes still load), the descent 15, and 3 letters alone start a descent through those halls.
const Save={KEY:'turdslinger.save.v1',KEY2:'turdslinger.descent.v1',KEY3:'turdslinger.vespers.v1',key:ch=>ch===3?Save.KEY3:ch===2?Save.KEY2:Save.KEY,AB:'ABCDEFGHJKLMNPQRSTUVWXYZ23456789',
  fresh:()=>({cp:0,spatter:0,gas:0,weight:0,xp:{sling:0,spatter:0,weight:0},boss1:0,done:0,cats:0,vials:0,walls:0,deaths:0,time:0,seen:[],diff:1}),
  load(ch=UI.ch){try{const s=JSON.parse(localStorage.getItem(this.key(ch)));if(!s||typeof s.cp!=='number')return null;const f=this.fresh();return Object.assign(f,s,{xp:Object.assign(f.xp,s.xp)})}catch(e){return null}},
  write(){const s=G.save;Ledger.write();s.time=Math.round(G.time);s.seen=[...G.seen];try{localStorage.setItem(this.key(s.ch),JSON.stringify(s));localStorage.setItem('turdslinger.last',s.ch||1);return true}catch(e){return false}},
  carry(){const s=this.load(1);return s&&s.done?s:null}, // finishing Chapter I lets him keep his spells below
  wipe(){try{localStorage.removeItem(this.key(G.save.ch))}catch(e){}},
  F:[['cp',2],['spatter',1],['gas',1],['weight',1],['boss1',1],['done',1],['cats',7],['vials',2],['walls',3],['deaths',7],['t4',13]], // 39 bits + 11 check
  LV:[['l0',2],['l1',2],['l2',2]], // spell forms, added for 12-character codes: 45 bits + 15 check
  sum(n,b=39n,m=2048n){let h=7n;for(let i=0n;i<b;i+=5n)h=(h*31n+((n>>i)&31n)+i)%m;return h},
  // difficulty rides inside the check digits: codes stay the same length, and codes from before it existed load as Bowel Movement
  tag:[10007n,0n,20011n],
  seal(n,b){return(this.sum(n,b,32768n)+this.tag[G.save.diff??1])%32768n},
  unseal(n,b,chk){return[1,0,2].find(d=>(this.sum(n,b,32768n)+this.tag[d])%32768n===chk)},
  DEEP:[['depth',7],['seed',15],['spatter',1],['gas',1],['weight',1],['l0',2],['l1',2],['l2',2],['v',3],['strays',7],['ruined',12],['deaths',7]], // 60 bits + 15 check
  deep(){const s={...G.save,v:bits(G.save.vials)},cap=(k,b)=>s[k]=Math.min(s[k],(1<<b)-1);cap('depth',7);cap('strays',7);cap('ruined',12);cap('deaths',7);SPELLS.forEach((q,i)=>s['l'+i]=form(q.id));let n=0n;for(const[k,b]of this.DEEP)n=(n<<BigInt(b))|BigInt(s[k]);n=(n<<15n)|this.seal(n,60n);let o='';for(let i=0;i<15;i++){o=this.AB[Number(n&31n)]+o;n>>=5n}return o.replace(/(.{5})(?=.)/g,'$1-')},
  undeep(c){let n=0n;for(const ch of c)n=(n<<5n)|BigInt(this.AB.indexOf(ch));const chk=n&32767n;n>>=15n;const df=this.unseal(n,60n,chk);if(df===undefined)return null;const s=Descent.fresh(0);s.diff=df;for(const[k,b]of[...this.DEEP].reverse()){s[k]=Number(n&BigInt((1<<b)-1));n>>=BigInt(b)}s.vials=(1<<s.v)-1;delete s.v;s.best=s.depth;s.told=s.depth-1;s.met=Math.floor((s.depth-1)/3)*3;SPELLS.forEach((q,i)=>{s.xp[q.id]=EVOLVE[Math.min(2,s['l'+i])];delete s['l'+i]});return s.depth?s:null},
  // Chapter III: 9 characters, 30 bits + 15 check
  VES:[['cp',2],['cats',6],['walls',2],['mid',1],['heard',1],['done',1],['v',3],['deaths',7],['l0',2],['l1',2],['l2',2],['pad',1]],
  ves(){const s={...G.save,v:bits(G.save.vials),deaths:Math.min(127,G.save.deaths),mid:G.save.mid|0,pad:0};SPELLS.forEach((q,i)=>s['l'+i]=form(q.id));let n=0n;for(const[k,b]of this.VES)n=(n<<BigInt(b))|BigInt(s[k]&((1<<b)-1));n=(n<<15n)|this.seal(n,30n);let o='';for(let i=0;i<9;i++){o=this.AB[Number(n&31n)]+o;n>>=5n}return o.replace(/(.{3})(?=.)/g,'$1-')},
  unves(c){let n=0n;for(const ch of c)n=(n<<5n)|BigInt(this.AB.indexOf(ch));const chk=n&32767n;n>>=15n;const df=this.unseal(n,30n,chk);if(df===undefined)return null;const s=Vespers.fresh();s.diff=df;for(const[k,b]of[...this.VES].reverse()){s[k]=Number(n&BigInt((1<<b)-1));n>>=BigInt(b)}s.vials=(1<<s.v)-1;SPELLS.forEach((q,i)=>{s.xp[q.id]=EVOLVE[Math.min(2,s['l'+i])];delete s['l'+i]});delete s.v;delete s.pad;return s},
  code(){if(G.save.ch===3)return this.ves();if(G.save.ch===2)return this.deep();const s={...G.save,t4:Math.min(8191,Math.floor(G.time/4)),deaths:Math.min(127,G.save.deaths)};SPELLS.forEach((q,i)=>s['l'+i]=form(q.id));let n=0n;for(const[k,b]of[...this.F,...this.LV])n=(n<<BigInt(b))|BigInt(s[k]&((1<<b)-1));
    n=(n<<15n)|this.seal(n,45n);let o='';for(let i=0;i<12;i++){o=this.AB[Number(n&31n)]+o;n>>=5n}return o.slice(0,6)+'-'+o.slice(6)},
  parse(c){c=c.toUpperCase().replace(/[^A-Z2-9]/g,'');if([...c].some(q=>this.AB.indexOf(q)<0))return null;if(c.length===3)return Object.assign(Descent.fresh([...c].reduce((n,q)=>n*32+this.AB.indexOf(q),0),Save.carry()),{diff:UI.diff});if(c.length===15)return this.undeep(c);if(c.length===9)return this.unves(c);const old=c.length===10;if(!old&&c.length!==12)return null;let n=0n;for(const ch of c){const i=this.AB.indexOf(ch);if(i<0)return null;n=(n<<5n)|BigInt(i)}
    const cb=old?11n:15n,chk=n&((1n<<cb)-1n);n>>=cb;const df=old?(this.sum(n)===chk?1:undefined):this.unseal(n,45n,chk);if(df===undefined)return null;const s=this.fresh();s.diff=df;for(const[k,b]of(old?[...this.F]:[...this.F,...this.LV]).reverse()){s[k]=Number(n&BigInt((1<<b)-1));n>>=BigInt(b)}s.time=s.t4*4;delete s.t4;if(!old)SPELLS.forEach((q,i)=>{s.xp[q.id]=EVOLVE[Math.min(2,s['l'+i])];delete s['l'+i]});return s},
};
