"""Cuts and masters every cat's own sound into assets/meows.mp3 and writes the MEOWS table in js/cats.js.
Run: python3 tools/build_meows.py RAW_DIR   (needs ffmpeg, numpy). CUTS: name, take(s), from, to, speed (below 1 is deeper and longer). The edges are trimmed to the sound itself.
Names starting with m_ are Mr. Meow Meow. A list of parts is laid end to end with the pause given."""
import sys,os,re,json,subprocess
import numpy as np
RAW=sys.argv[1];HERE=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));SR=44100
CUTS=[('m_offended','offended_1',.4,2.6,1),('m_sigh','sigh_2',.1,.7,.68),('m_growl','growl_1',.2,3,1),('m_no','no_2',0,.32,.86),('m_maam','maam_2',.1,.85,1),('m_snore','snore_2',.3,4,1),
 ('m_carpet','carpet_2',1.2,4,.95),('m_late','late_2',.05,1.2,.95),('m_charge','charge_2',.1,1.75,1),('m_count','count_1',.1,2.4,.8),
 ('m_idle0','idle_1',.6,1.35,.85),('m_idle1','idle_1',2.1,3,.85),('m_idle2','idle_2',.6,1.3,1),('m_gag0','disgust_1',.6,1.5,1),('m_gag1','disgust_2',.6,1.8,1),
 ('marmalade','marmalade',0,3,1),('princess','princess',0,.65,1.12),('tiger','tiger',0,1.8,1),('whiskers','whiskers',.1,1.2,1),('shadow','late_1',.5,1.7,.62),('mittens','stray0',0,.8,1.12),
 ('pepper','pepper',0,1.2,1),('ginger','ginger',0,2,1),('smokey','smokey',0,1.4,.88),('misty','misty',0,2.2,.95),('pumpkin','pumpkin',0,2.3,.85),('angel','angel',0,3,1),
 ('cleo','cleo',0,2,.95),('jinx',[('jinx',0,.8,1),('stray1',0,.75,1.28)],.02,0,0),('biscuit','biscuit',0,3,1),('bandit','bandit',0,1.5,.9),('fluffy','fluffy',.3,3,.94),('patches','patches',0,4,1),
 ('izzy','izzy',0,1.5,.9),('maple','maple',0,2.5,.92),('sansa',[('sansa_1',0,.7,1),('sansa_1',2.1,3.5,.94)],.1,0,0),('tom','tom',2.5,4,.86),('jerry','jerry',0,4,1),('abby',[('muffin_1',.2,2.5,1.22),('muffin_1',3,4.9,1.3)],.07,0,0),('louis','louis',0,2,.82),('muffin','muffin_2',2,3.2,1),('freddy','freddy_1',.2,2.2,.84),('snowball','snowball',0,1.2,1),('purr','purr',.2,3.6,1),('stray1','stray1',0,.9,1),('stray2','stray2',0,.9,1),('stray3','stray3',0,1.3,1),('stray0','stray0',0,.8,.92)]
src={}
def cut(f,s,t,v):
    if f not in src: src[f]=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'{RAW}/{f}.mp3','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32)
    a=src[f][int(s*SR):int(t*SR)].astype(np.float64);h=441;e=np.sqrt((a[:len(a)//h*h].reshape(-1,h)**2).mean(1));i=np.where(e>max(e.max()*.05,.002))[0]
    a=a[max(0,i[0]*h-400):min(len(a),i[-1]*h+2600)]
    if v!=1: a=np.interp(np.arange(0,len(a)-1,v),np.arange(len(a)),a)
    n=min(1400,len(a)//5);a[:200]*=np.linspace(0,1,200);a[-n:]*=np.linspace(1,0,n);return a/np.abs(a).max()
out=[];V={};pos=0
for k,f,s,t,v in CUTS:
    a=cut(f,s,t,v) if isinstance(f,str) else np.concatenate([x for q in f for x in(cut(*q),np.zeros(int(s*SR)))])
    r=np.sqrt((a[np.abs(a)>.03]**2).mean());a=a*min((.3 if k=='abby' else .2)/r,.92/np.abs(a).max())   # Abby is louder than everybody. That is Abby
    V[k]=[round(pos/SR+.025,3),round(len(a)/SR+.03,3)];out+=[a,np.zeros(int(.15*SR))];pos+=len(a)+int(.15*SR)
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-b:a','80k',f'{HERE}/assets/meows.mp3'],input=np.concatenate(out).astype(np.float32).tobytes(),check=True)
p=f'{HERE}/js/cats.js';s=open(p,encoding='utf8').read();s=re.sub(r'const MEOWS=\{.*?\};','const MEOWS='+json.dumps(V,separators=(',',':'))+';',s,count=1,flags=re.S);open(p,'w',encoding='utf8').write(s)
print(len(V),'sounds',round(pos/SR,1),'s',os.path.getsize(f'{HERE}/assets/meows.mp3'));print({k:v[1] for k,v in V.items()})
