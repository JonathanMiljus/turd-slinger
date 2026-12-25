// Autosave in the browser plus a 10-character code that carries progress to any other device.
const Save={KEY:'turdslinger.save.v1',AB:'ABCDEFGHJKLMNPQRSTUVWXYZ23456789',
  fresh:()=>({cp:0,spatter:0,gas:0,weight:0,boss1:0,done:0,cats:0,vials:0,walls:0,deaths:0,time:0,seen:[]}),
  load(){try{const s=JSON.parse(localStorage.getItem(this.KEY));return s&&typeof s.cp==='number'?Object.assign(this.fresh(),s):null}catch(e){return null}},
  write(){const s=G.save;s.time=Math.round(G.time);s.seen=[...G.seen];try{localStorage.setItem(this.KEY,JSON.stringify(s));return true}catch(e){return false}},
  wipe(){try{localStorage.removeItem(this.KEY)}catch(e){}},
  F:[['cp',2],['spatter',1],['gas',1],['weight',1],['boss1',1],['done',1],['cats',7],['vials',2],['walls',3],['deaths',7],['t4',13]], // 39 bits + 11 check
  sum(n){let h=7n;for(let i=0n;i<39n;i+=5n)h=(h*31n+((n>>i)&31n)+i)%2048n;return h},
  code(){const s={...G.save,t4:Math.min(8191,Math.floor(G.time/4)),deaths:Math.min(127,G.save.deaths)};let n=0n;for(const[k,b]of this.F)n=(n<<BigInt(b))|BigInt(s[k]&((1<<b)-1));
    n=(n<<11n)|this.sum(n);let o='';for(let i=0;i<10;i++){o=this.AB[Number(n&31n)]+o;n>>=5n}return o.slice(0,5)+'-'+o.slice(5)},
  parse(c){c=c.toUpperCase().replace(/[^A-Z2-9]/g,'');if(c.length!==10)return null;let n=0n;for(const ch of c){const i=this.AB.indexOf(ch);if(i<0)return null;n=(n<<5n)|BigInt(i)}
    const chk=n&2047n;n>>=11n;if(this.sum(n)!==chk)return null;const s=this.fresh();for(const[k,b]of[...this.F].reverse()){s[k]=Number(n&BigInt((1<<b)-1));n>>=BigInt(b)}s.time=s.t4*4;delete s.t4;return s},
};
