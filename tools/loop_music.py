"""Turns any song file into a seamless game loop.
Run: python3 tools/loop_music.py in.mp3 out_name [min_loop_seconds]
Writes assets/out_name.mp3 and prints the {start,end} to paste into js/config.js MUSIC."""
import sys,subprocess,os,numpy as np
src,name=sys.argv[1:3];mn=float(sys.argv[3]) if len(sys.argv)>3 else 60
HERE=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));SR=44100
a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',src,'-f','f32le','-ac','2','-ar',str(SR),'-'],capture_output=True).stdout,np.float32).reshape(-1,2)
m=a.mean(1);HOP=512;W=2048
F=np.lib.stride_tricks.sliding_window_view(m,W)[::HOP]*np.hanning(W)
S=np.abs(np.fft.rfft(F,axis=1))
e=np.unique(np.geomspace(3,900,49).astype(int));B=np.log1p(np.add.reduceat(S,e,axis=1)[:,:-1]*4);B-=B.mean(1,keepdims=True);B/=np.linalg.norm(B,axis=1,keepdims=True)+1e-6
fps=SR/HOP;n=len(B);w=int(3*fps);best=(-1,)
lo,hi=int(.6*fps),int(min(30,len(m)/SR*.35)*fps);tail=int(3.2*fps)
D=B@B.T if n<12000 else None
for lag in range(int(mn*fps),n-w-lo):
    d=np.einsum('ij,ij->i',B[:n-lag],B[lag:]) if D is None else np.diagonal(D,lag)
    c=np.convolve(d,np.ones(w)/w,'valid')[lo:hi]
    if len(c)==0: continue
    i=int(c.argmax());sc=c[i]+.03*lag/n
    if sc>best[0]: best=(sc,i+lo,lag,c[i])
_,s,lag,sc=best;s=s*HOP;L=lag*HOP
# sample-accurate alignment
x=int(.12*SR);ref=m[s:s+SR];r=[float(np.dot(ref,m[s+L+k:s+L+k+SR])) for k in range(-900,901,2)] if s+L+900+SR<len(m) else [1]
k=(int(np.argmax(r))*2-900) if len(r)>1 else 0;L+=k
out=a[s:s+L].copy();f=np.linspace(0,1,x)[:,None]
out[-x:]=out[-x:]*np.cos(f*np.pi/2)+a[s-x:s]*np.sin(f*np.pi/2)
p=int(.3*SR);full=np.concatenate([a[:s],out,out[:p]])  # intro plays once, then s..s+L loops
o=f'{HERE}/assets/{name}.mp3'
subprocess.run(['ffmpeg','-y','-v','error','-f','f32le','-ac','2','-ar',str(SR),'-i','-','-af','loudnorm=I=-15:TP=-1.5:LRA=9:linear=true','-ar',str(SR),'-b:a','128k',o],input=full.astype(np.float32).tobytes())
print(f'{name}: {{start:{s/SR:.4f},end:{(s+len(out))/SR:.4f}}}  match {sc:.3f} from {s/SR:.1f}s size {os.path.getsize(o)}')
