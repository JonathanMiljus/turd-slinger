// Music from files (seamless loops), sound effects synthesized in code so they cost no download.
const Snd={ctx:null,buf:{},mus:null,want:null,muted:false,
  init(){ if(this.ctx){this.ctx.resume&&this.ctx.resume();return}
    const A=window.AudioContext||window.webkitAudioContext;if(!A)return;
    try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}
    const c=this.ctx=new A();this.master=c.createGain();this.master.connect(c.destination);
    this.mg=c.createGain();this.mg.connect(this.master);
    const comp=c.createDynamicsCompressor();comp.connect(this.master);this.sg=c.createGain();this.sg.gain.value=.55;this.sg.connect(comp);
    const n=c.createBuffer(1,c.sampleRate,c.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;this.noise=n;
    this.mute(this.muted);c.resume();if(this.want)this.music(this.want,true);
    for(const v of ['vo_day','vo_cat','vo_brother','vo_conquered'])this.load(v+'.mp3');
    this.load('barks.mp3');
  },
  load(f){ return this.buf[f]||(this.buf[f]=fetch('assets/'+f).then(r=>r.arrayBuffer()).then(b=>new Promise((ok,no)=>this.ctx.decodeAudioData(b,ok,no))).catch(e=>{delete this.buf[f];return null})) },
  mute(m){this.muted=m;if(this.ctx)this.master.gain.value=m?0:1},
  async music(id,force){ if(this.want===id&&!force)return;this.want=id;if(!this.ctx)return;
    const c=this.ctx,old=this.mus;this.mus=null;
    if(old){old.g.gain.setTargetAtTime(0,c.currentTime,.25);old.s.stop(c.currentTime+1.4)}
    if(!id)return;const m=MUSIC[id],b=await this.load(m.file);if(!b||this.want!==id||this.mus)return;
    const s=c.createBufferSource(),g=c.createGain();s.buffer=b;g.gain.value=m.vol;s.connect(g);g.connect(this.mg);
    if(!m.once){s.loop=true;if(m.end){s.loopStart=m.start;s.loopEnd=m.end}}
    s.start();this.mus={s,g,id};
  },
  duck(v,t=.08){ if(this.ctx)this.mg.gain.setTargetAtTime(v,this.ctx.currentTime,t) },
  async voice(id){ if(!this.ctx)return;const b=await this.load(id+'.mp3');if(!b)return;this.hush();const s=this.ctx.createBufferSource(),g=this.ctx.createGain();g.gain.value=1.1;s.buffer=b;s.connect(g);g.connect(this.master);s.start();this.vo=s;
    this.duck(.35);s.onended=()=>{if(this.vo===s){this.vo=null;if(!G.reck)this.duck(1,.4)}} },
  // one spoken line out of the shared clip file: id -> [start, seconds] in VOICES (js/barks.js)
  async line(id){ const v=VOICES[id];if(!v)return 0;if(!this.ctx||this.muted)return v[1];const b=await this.load('barks.mp3');if(!b)return v[1];this.hush();const s=this.ctx.createBufferSource(),g=this.ctx.createGain();g.gain.value=1.15;s.buffer=b;s.connect(g);g.connect(this.master);s.start(0,v[0],v[1]);this.vo=s;
    if(!G.reck)this.duck(.4);s.onended=()=>{if(this.vo===s){this.vo=null;if(!G.reck)this.duck(1,.4)}};return v[1] },
  hush(){ if(this.vo){const v=this.vo;this.vo=null;try{v.stop()}catch(e){}this.duck(1,.3)} },
  tone(f0,f1,d,{type='square',v=.2,at=0,q}={}){ const c=this.ctx;if(!c)return;const t=c.currentTime+at,o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.001,t+d);
    let out=o;if(q){const b=c.createBiquadFilter();b.type='lowpass';b.frequency.value=q;o.connect(b);out=b}out.connect(g);g.connect(this.sg);o.start(t);o.stop(t+d+.02) },
  hiss(f0,f1,d,{v=.3,at=0,type='lowpass',Q=1}={}){ const c=this.ctx;if(!c)return;const t=c.currentTime+at,s=c.createBufferSource(),b=c.createBiquadFilter(),g=c.createGain();s.buffer=this.noise;s.loop=true;b.type=type;b.Q.value=Q;b.frequency.setValueAtTime(f0,t);b.frequency.exponentialRampToValueAtTime(Math.max(30,f1),t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(b);b.connect(g);g.connect(this.sg);s.start(t,Math.random()*.5);s.stop(t+d+.02) },
  play(n){ if(!this.ctx)return;const r=.9+Math.random()*.2,now=performance.now();this.last=this.last||{};if(now-(this.last[n]||0)<35)return;this.last[n]=now;
    switch(n){
      case'sling':this.hiss(1800*r,300,.09,{v:.16,type:'bandpass',Q:1.5});this.tone(125*r,58,.11,{type:'sawtooth',v:.24,q:560});break;
      case'spatter':this.hiss(900*r,200,.2,{v:.35,type:'bandpass',Q:3});this.tone(150*r,60,.2,{type:'sawtooth',v:.14,q:500});break;
      case'weight':this.tone(110,38,.38,{type:'sawtooth',v:.35,q:420});this.hiss(500,90,.3,{v:.35});break;
      case'splat':this.hiss(1100*r,140,.13,{v:.34,Q:5});this.tone(170*r,48,.13,{type:'sine',v:.36});this.hiss(420*r,1300,.09,{v:.16,at:.05,type:'bandpass',Q:4});break;
      case'boom':this.tone(120,26,.55,{type:'sine',v:.75});this.hiss(1500,60,.55,{v:.6});break;
      case'jump':this.hiss(500,1500,.1,{v:.08,type:'bandpass'});this.tone(170*r,300,.09,{type:'triangle',v:.1});break;
      case'gas':for(let i=0;i<7;i++)this.tone((95-i*4)*r,(70-i*3)*r,.05,{type:'sawtooth',v:.3,at:i*.036,q:640});this.hiss(700,200,.28,{v:.14});break;
      case'dash':this.hiss(2600,350,.2,{v:.22,type:'bandpass',Q:.8});break;
      case'hurt':this.tone(320,85,.22,{type:'sawtooth',v:.28,q:1500});this.hiss(1700,300,.12,{v:.25});break;
      case'die':this.tone(260,40,1.1,{type:'sawtooth',v:.3,q:900});break;
      case'kill':this.hiss(1500*r,90,.28,{v:.35});this.tone(240*r,45,.24,{type:'square',v:.12,q:900});break;
      case'stone':this.hiss(420,80,.4,{v:.65});this.tone(90,40,.3,{type:'square',v:.22,q:300});break;
      case'bell':for(const[f,a]of[[2093,.2],[3140,.1],[4699,.06]])this.tone(f,f*.995,.9,{type:'sine',v:a});break;
      case'meow':this.meow();break;
      case'pick':[523,659,784,1047].forEach((f,i)=>this.tone(f,f,.18,{v:.09,at:i*.055}));break;
      case'relic':[294,370,440,587,740,880].forEach((f,i)=>this.tone(f,f,.5,{type:'triangle',v:.16,at:i*.1}));break;
      case'save':[392,494,587,784].forEach((f,i)=>this.tone(f,f,.7,{type:'sine',v:.15,at:i*.13}));this.hiss(300,90,.9,{v:.12});break;
      case'zap':this.hiss(5000,700,.3,{v:.4,type:'bandpass',Q:.7});this.tone(900*r,55,.28,{type:'sawtooth',v:.22});break;
      case'orb':this.tone(660*r,180,.24,{type:'sawtooth',v:.13,q:1800});break;
      case'roar':this.tone(135,48,.85,{type:'sawtooth',v:.5,q:620});this.tone(98,38,.85,{type:'square',v:.28,q:400});this.hiss(700,150,.8,{v:.3});break;
      case'tele':this.tone(180,1200,.22,{type:'sine',v:.16});break;
      case'throw':this.hiss(900,2300,.12,{v:.13,type:'bandpass'});break;
      case'flies':this.buzz(1.6);break;
      case'full':this.tone(147,147,.5,{type:'sawtooth',v:.14,q:900});this.tone(220,220,.5,{type:'sawtooth',v:.12,at:.08,q:900});this.buzz(.7);break;
      case'ui':this.tone(660,880,.06,{v:.07});break;
    }},
  buzz(d,v=.13){ const c=this.ctx;if(!c)return;const t=c.currentTime,o=c.createOscillator(),l=c.createOscillator(),lg=c.createGain(),b=c.createBiquadFilter(),g=c.createGain();o.type='sawtooth';o.frequency.value=185;l.frequency.value=7;lg.gain.value=22;l.connect(lg);lg.connect(o.frequency);b.type='bandpass';b.frequency.value=900;b.Q.value=1.4;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.12);g.gain.linearRampToValueAtTime(v*.5,t+d*.6);g.gain.linearRampToValueAtTime(0,t+d);o.connect(b);b.connect(g);g.connect(this.sg);o.start(t);l.start(t);o.stop(t+d);l.stop(t+d) },
  meow(){ const c=this.ctx,t=c.currentTime,o=c.createOscillator(),b=c.createBiquadFilter(),b2=c.createBiquadFilter(),g=c.createGain();o.type='sawtooth';o.frequency.setValueAtTime(520,t);o.frequency.linearRampToValueAtTime(790,t+.16);o.frequency.linearRampToValueAtTime(470,t+.55);b.type='bandpass';b.Q.value=5;b.frequency.setValueAtTime(800,t);b.frequency.linearRampToValueAtTime(1900,t+.2);b.frequency.linearRampToValueAtTime(700,t+.55);b2.type='lowpass';b2.frequency.value=3200;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.7,t+.07);g.gain.linearRampToValueAtTime(.5,t+.3);g.gain.linearRampToValueAtTime(0,t+.58);o.connect(b);b.connect(b2);b2.connect(g);g.connect(this.sg);o.start(t);o.stop(t+.6) },
};
