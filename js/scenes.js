// WHAT A SCENE LINE SHOWS. The fourth value of a line in any scene names a picture or a pose, the fifth a face: ['snowman','It is warm.','purr','h3','relief'].
// The third is a sound: a name from MEOWS or from Snd.play. It plays first, and a recorded voice waits for it.
// Characters look at Show.is('...') in their own draw(). Close-ups and crowds are drawn here, over the world and under the words.
// 'chain' in a scene is his collar. See Arena.rattle()
const Show={
  is:k=>!!G.cut&&G.cut.show===k,
  // things that lie in the world
  world(g){const c=G.cut;if(!c||!c.show)return;const p=G.hero,t=c.age;
    if(c.show==='roll'){const q=1-(1-Math.min(1,t/80))**2,x=p.x+p.face*(150-q*108),h=Math.abs(Math.sin(t*.16))*9*(1-q);spr(g,'scene',q<.97?6+(t>>3)%2:8,x,p.y+1-h,{s:.3,rot:q<.97?-p.face*t*.05%6.28*(1-q):0})}},
  // close-ups
  over(g){const c=G.cut;if(!c||!c.show)return;const V=G.view,t=c.age,k=Math.min(1,t/14),k1=c.held?1:k,X=V/2,s=c.show,Y=164;
    const card=(a=.76)=>{g.fillStyle=`rgba(4,2,10,${a*k1})`;g.fillRect(0,0,V,VH)},lit=(r,col,a=.6)=>glow(g,X,Y-54,r,col,a*k1),put=(sh,i,z=1,o={})=>spr(g,sh,i,X+(o.dx||0),Y+(o.dy||0),{...o,s:z*(.94+.06*k),a:k1*(o.a??1)});
    if(s==='engrave'){card();lit(130,'rgba(170,190,255,.6)');put('scene',8,1.75,{dx:14});g.save();g.globalAlpha=k1*clamp((t-20)/30,0,1);g.textAlign='center';g.font='700 19px "Grenze Gotisch",serif';g.fillStyle='#0a0612';g.fillText('Mr. Meow Meow',X+.8,Y+17.8);g.fillStyle='#dfe6ff';g.fillText('Mr. Meow Meow',X,Y+17);g.restore()}
    else if(s==='cage'){card();lit(120,'rgba(255,214,120,.6)');put('calico',7,2.5,{dx:-15,dy:-13});put('scene',10,1.25)}
    else if(s==='out'){card();lit(120,'rgba(255,214,120,.6)');put('scene',10,1.25);const q=clamp((t-26)/90,0,1);if(q<1)spr(g,'calico',t<26?7:Math.floor(t/7)%6,X-12+q*92,Y-(1-Math.min(1,q*2.4))*16,{s:1.9,flip:t>=26,a:k1});else spr(g,'mix',6,X+80,Y,{s:1.9,a:k1})}
    else if(s==='dish'){card();lit(130,'rgba(200,210,255,.5)');put('scene',9,1.7,{dy:-12})}
    else if(s==='book'||s==='torn'){card();lit(130,'rgba(255,200,110,.5)');put('scene',11,s==='torn'?1.9:1.45,{dx:s==='torn'?-26:0,dy:s==='torn'?14:0})}
    else if(s==='throne'&&IMG.title_descent){card(.9);const im=IMG.title_descent,h=VH*.98,w=h*im.width/im.height*1.25,z=1+t*.0002;g.globalAlpha=k1;g.drawImage(im,0,im.height*.2,im.width,im.height*.8,X-w*z/2,-6-(z-1)*80,w*z,h*z);g.globalAlpha=1;const q=g.createLinearGradient(X-w/2,0,X+w/2,0);q.addColorStop(0,'#04020a');q.addColorStop(.2,'rgba(4,2,10,0)');q.addColorStop(.8,'rgba(4,2,10,0)');q.addColorStop(1,'#04020a');g.fillStyle=q;g.fillRect(X-w/2-14,0,w+28,VH);for(let i=0;i<5;i++){const y=(t*.5+i*23)%110;g.fillStyle=`rgba(210,235,160,${.13*(1-y/110)*k1})`;g.beginPath();g.arc(X+Math.sin(t*.03+i*2)*16+(i-2)*9,VH*.6-y,9+y*.12,0,7);g.fill()}}
    else if(s==='doors'||s==='opened'){card(.86);for(let i=-3;i<=3;i++){const n=s==='opened'||t>30+Math.abs(i)*9;if(n)glow(g,X+i*68,Y-60,70,'rgba(255,190,90,.6)',.4*k1);spr(g,'scene',n?13:12,X+i*68,Y+4,{s:1.25,a:k1})}}
    else if(s==='carpet'){card();lit(130,'rgba(255,190,110,.5)');put('mix',10,1.7+Math.min(t,150)*.0022,{dy:t<70?Math.sin(t*1.4)*.7:0})}
    else if(s==='mother'){card();lit(130,'rgba(255,205,140,.55)');const q=clamp((t-34)/16,0,1);put('mix',6,2.3,{dx:-34,sy:1-q*.07,sx:1+q*.04});put('sansa',q<.5?6:9,2.5,{dx:36-q*14})}
    else if(s==='crown'){card();lit(130,'rgba(150,205,255,.6)');put('mix',11,2.1,{dy:-6,sy:1+Math.sin(t*.05)*.025})}
    else if(s==='privy'){card(.62);const j=t<70?Math.sin(t*1.9)*(t%24<12?1.6:.3):0;put('prop',0,1.35,{dx:j,dy:6});if(t>26){const b=t%130>122?0:1,x=X+j-1,y=Y-52;glow(g,x,y,20,'rgba(190,255,90,.8)',.5);g.fillStyle='#d6ff8a';if(b){g.fillRect(x-5,y-1.4,3.6,2.8);g.fillRect(x+1.6,y-1.4,3.6,2.8);g.fillStyle='#14200a';g.fillRect(x-3.8,y-1,1.3,2.2);g.fillRect(x+2.8,y-1,1.3,2.2)}}}
    else if(s==='road'){card(.95);g.fillStyle=`rgba(120,140,220,${.16*k1})`;g.beginPath();g.moveTo(X-14,44);g.lineTo(X+14,44);g.lineTo(X+V*.62,VH);g.lineTo(X-V*.62,VH);g.fill();glow(g,X,40,90,'rgba(170,190,255,.6)',.5*k1);
      const K=[['cats1',0],['cats3',2],['cats4',1],['cats1',2],['cats3',5],['cats4',0],['cats3',1],['cats4',5],['cats1',3],['cats3',3],['izzy',6],['cats4',2],['maple',6],['sansa',6],['freddy',6],['royal',12],['royal',15],['trio',4],['trio',12],['trio',20],['cats3',4]];
      for(let r=0;r<9;r++){const z=.2+r*r*.0215,y=50+r*r*1.92,n=13-Math.floor(r*.6);for(let i=0;i<n;i++){const x=X+(i-(n-1)/2)*(38*z+5),q=K[(r*5+i*3)%K.length];spr(g,q[0],q[1],x,y,{s:z,flip:x<X,a:k1,flash:`rgba(5,3,16,${.72-r*.075})`});if((t+r*17+i*41)%190>8){const h=24*z;g.fillStyle=(r+i)%3?'#d8ff9a':'#ffe08a';const e=Math.max(.8,1.2*z);g.fillRect(x-(x<X?-1:1)*3.4*z-e,y-h*.8,e,e);g.fillRect(x-(x<X?-1:1)*3.4*z+e*.8,y-h*.8,e,e)}}}}
    else if(s==='fall'){card(.5);for(let i=0;i<9;i++){const x=V*(.1+.1*i),d=(i*53)%70,q=t-d,f=(i*7)%4,L=Y-4+(i%3)*7;if(q<0)continue;if(q<34)spr(g,'scene',14,x,-20+(L+20)*(q/34)**1.7,{s:1.15,rot:q*.09,flip:i%2>0});else{if(q===35){Snd.tap('china')}spr(g,'scene',q<62?15:q<104?16:17,x+(q>62&&q<104?Math.sin(q*2.2)*1.4:0),L,{s:1.15,flip:i%2>0})}if(q<50)for(let j=0;j<3;j++){g.fillStyle='#cfeaff';g.fillRect(x+Math.sin(i+j*2)*16,(-10+q*(4+j))%Y,2,3)}}}
  },
};
