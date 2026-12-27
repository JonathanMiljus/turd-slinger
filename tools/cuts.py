"""Where to cut a take of several lines, when pauses inside a line are as long as pauses between them.
find(take.mp3, words, lines) -> cut times in seconds. words: [[word, start, end], ...] from a word-timed transcript (mlx_whisper --word-timestamps True).
It also proves that the take says exactly the lines. SAME lists spellings a transcript may use for one of ours."""
import re,numpy as np
from build_voices import load
SAME=[('nine hundred','900'),('three hundred','300'),('three thousand','3000'),('dracenstein','drakkenstein'),('frankula','francula'),('stair','stare'),('whats','whatis')]
def norm(s):
    s=s.lower()
    for a,b in SAME: s=s.replace(a,b)
    return re.sub(r'[^a-z0-9]','',s)
def find(path,w,L):
    a=load(path);h=441;e=np.sqrt((a[:len(a)//h*h].reshape(-1,h)**2).mean(1));quiet=max(.004,np.percentile(e,97)*.035);i=0;ends=[];cuts=[]
    for t in L:
        s='';st=i
        while len(s)<len(norm(t)): s+=norm(w[i][0]);i+=1
        assert s==norm(t),(t,s);ends.append((w[st][1],w[i-1][1]))
    assert i==len(w),w[i:]
    for (_,ls),(s1,_) in zip(ends,ends[1:]):
        x,y=int((ls+.12)*100),int((s1+.45)*100);best=(0,0);r=0
        for j,z in enumerate([v<quiet for v in e[x:y]]+[False]):
            if z: r+=1
            else:
                if r>best[0]: best=(r,j-r)
                r=0
        assert best[0]>=8,('no pause after',L[len(cuts)]);cuts.append(round((x+best[1]+best[0]/2)/100,2))
    return cuts
