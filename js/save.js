// Autosave in the browser plus a 12-character code (old 10-character codes still load) that carries progress to any other device.
const Save={KEY:'turdslinger.save.v1',AB:'ABCDEFGHJKLMNPQRSTUVWXYZ23456789',
  fresh:()=>({cp:0,spatter:0,gas:0,weight:0,xp:{sling:0,spatter:0,weight:0},boss1:0,done:0,cats:0,vials:0,walls:0,deaths:0,time:0,seen:[]}),
  load(){try{const s=JSON.parse(localStorage.getItem(this.KEY));if(!s||typeof s.cp!=='number')return null;const f=this.fresh();return Object.assign(f,s,{xp:Object.assign(f.xp,s.xp)})}catch(e){return null}},
  write(){const s=G.save;s.time=Math.round(G.time);s.seen=[...G.seen];try{localStorage.setItem(this.KEY,JSON.stringify(s));return true}catch(e){return false}},
  wipe(){try{localStorage.removeItem(this.KEY)}catch(e){}},
  F:[['cp',2],['spatter',1],['gas',1],['weight',1],['boss1',1],['done',1],['cats',7],['vials',2],['walls',3],['deaths',7],['t4',13]], // 39 bits + 11 check
  LV:[['l0',2],['l1',2],['l2',2]], // spell forms, added for 12-character codes: 45 bits + 15 check
  sum(n,b=39n,m=2048n){let h=7n;for(let i=0n;i<b;i+=5n)h=(h*31n+((n>>i)&31n)+i)%m;return h},
  code(){const s={...G.save,t4:Math.min(8191,Math.floor(G.time/4)),deaths:Math.min(127,G.save.deaths)};SPELLS.forEach((q,i)=>s['l'+i]=form(q.id));let n=0n;for(const[k,b]of[...this.F,...this.LV])n=(n<<BigInt(b))|BigInt(s[k]&((1<<b)-1));
    n=(n<<15n)|this.sum(n,45n,32768n);let o='';for(let i=0;i<12;i++){o=this.AB[Number(n&31n)]+o;n>>=5n}return o.slice(0,6)+'-'+o.slice(6)},
  parse(c){c=c.toUpperCase().replace(/[^A-Z2-9]/g,'');const old=c.length===10;if(!old&&c.length!==12)return null;let n=0n;for(const ch of c){const i=this.AB.indexOf(ch);if(i<0)return null;n=(n<<5n)|BigInt(i)}
    const cb=old?11n:15n,chk=n&((1n<<cb)-1n);n>>=cb;if((old?this.sum(n):this.sum(n,45n,32768n))!==chk)return null;const s=this.fresh();for(const[k,b]of(old?[...this.F]:[...this.F,...this.LV]).reverse()){s[k]=Number(n&BigInt((1<<b)-1));n>>=BigInt(b)}s.time=s.t4*4;delete s.t4;if(!old)SPELLS.forEach((q,i)=>{s.xp[q.id]=EVOLVE[Math.min(2,s['l'+i])];delete s['l'+i]});return s},
};
