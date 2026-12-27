"""Cuts and masters the fart takes into assets/farts.mp3 and writes the FARTS table in js/audio.js.
Run: python3 tools/build_farts.py RAW_DIR   (needs ffmpeg, numpy). CUTS: name, take, start, seconds, speed (below 1 is deeper and longer), echo."""
import sys,os,re,json,subprocess
import numpy as np
RAW=sys.argv[1];HERE=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));SR=44100
CUTS=[('s0','short',.5,.5,1,0),('s1','short',11.43,.4,1,0),('s2','short',16.62,.8,1,0),('s3','short',15.28,.36,1,0),('s4','w1',.5,.6,1.15,0),('s5','wet',.55,.5,1,0),
 ('w0','w0',.45,1.1,1,0),('w1','w1',.5,.62,.92,0),('w2','w2',.55,1.25,1,0),('w3','w3',.2,1,1,0),
 ('h0','w3',.2,1,.74,0),('h1','l3',1.05,2.1,.86,0),('h2','w2',.55,1.25,.78,0),
 ('r0','rip',.3,1.35,1,0),('r1','l0',.35,3.35,1.15,0),('r2','l2',1.25,2.1,1,0),
 ('huge0','l0',.35,3.4,.94,1),('huge1','w3',.2,1,.62,1),
 ('d0','dash0',.045,.87,1,0),('d1','dash1',.095,.87,1,0),('d2','dash2',.185,.67,1,0),('d3','dash3',.095,.8,1,0),          # the dash
 ('g0','relief0',.155,1.66,1,0),('g1','relief1',.135,1.67,1,0),('g2','relief2',.065,1.92,1,0)]                      # a blow dashed through
src={};out=[];V={};pos=0
for k,f,s,d,v,echo in CUTS:
    if f not in src: src[f]=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'{RAW}/{f}.mp3','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32)
    a=src[f][int(s*SR):int((s+d)*SR)].astype(np.float64)
    if v!=1: a=np.interp(np.arange(0,len(a)-1,v),np.arange(len(a)),a)
    if k[0] in 'dg': a=a+.9*(a-np.convolve(a,np.ones(9)/9,'same'))  # more squelch, so a phone speaker carries it
    n=min(500,len(a)//6);a[:120]*=np.linspace(0,1,120);a[-n:]*=np.linspace(1,0,n)
    if echo:  # stone walls: a few fading slaps, each darker than the last
        o=np.zeros(len(a)+int(1.7*SR));o[:len(a)]+=a;e=a
        for j,(dt,g) in enumerate([(.19,.34),(.41,.22),(.7,.13),(1.1,.07)]): e=np.convolve(e,np.ones(6+j*5)/(6+j*5),'same');i=int(dt*SR);o[i:i+len(a)]+=e*g
        a=o;a[-3000:]*=np.linspace(1,0,3000)
    a/=np.abs(a).max();a=np.sign(a)*np.abs(a)**.8*.92
    V[k]=[round(pos/SR+.02,3),round(len(a)/SR+.04,3)];out+=[a,np.zeros(int(.15*SR))];pos+=len(a)+int(.15*SR)
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-b:a','96k',f'{HERE}/assets/farts.mp3'],input=np.concatenate(out).astype(np.float32).tobytes(),check=True)
p=f'{HERE}/js/audio.js';s=open(p,encoding='utf8').read();s=re.sub(r'const FARTS=\{.*?\};','const FARTS='+json.dumps(V,separators=(',',':'))+';',s,count=1,flags=re.S);open(p,'w',encoding='utf8').write(s);print(len(V),'farts',round(pos/SR,1),'s')
