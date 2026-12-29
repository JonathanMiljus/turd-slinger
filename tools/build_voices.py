"""Lines spoken over play: cuts the raw takes into one small file per line, assets/say/<id>.mp3, and writes VOICES in js/barks.js.
Run: python3 tools/build_voices.py RAW_DIR [take ...]   (naming takes cuts only those; only when lines change; needs ffmpeg and numpy)
Each take holds several lines separated by long pauses. TAKES lists their ids in spoken order. New take: add a row, then use the ids in js/barks.js."""
import sys,os,re,json,subprocess
import numpy as np
RAW=sys.argv[1] if len(sys.argv)>1 else '.';HERE=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));SR=44100
TAKES={'hero_torrent':'t1 t2 t3 t4 t5 t6 t7','hero_tide':'b1 b2 b3 b4 b5 b6','hero_monolith':'m1 m2 m3 m4 m5 m6 m7','hero_reckoning':'r2 r3 r4 r5 r6 r7',
 'frankula_a':'f1 f2 f3 f4 f5 f6 f7 f8','frankula_b':'f9 f10 f11 f12 f13 f14 f15 f16 f17 f18','dracenstein_a':'d1 d2 d3 d4 d5 d6 d7 d8 d9','dracenstein_b':'d10 d11 d12 d13 d14 d15 d16 d17 d18 d19',
 'countess_a':'c1 c2 c3 c4 c5 c6 c7 c8 c9','countess_b':'c10 c11 c12 c13 c14 c15 c16','hero_vespers':'h1 h2 h3 h4 h5 h6 h7 h8 h9',
 'frankula_n':'f3 f5 f7 f10 f11 f15 f18 f19 f20 f21 f22 f23 f24 f25 f26 - - - - - - - - - -',
 'dracenstein_n':'d6 d10 d20 d21 d22 d23 d24 d25 d26 d27 - -',
 'slinger_five':'- - - - - - - q45 q46 q47 q48 q49 q50',
 'slinger_six':'- - - - - - - - - - - q51 q52 q53 q54 q55 q56',
 'slinger_seven':'- - - - - - - q57 q58 q59 q60 q61 q62',
 'slinger_nine':'- - - - - - - - - - - - q69 q70 q71 q72 q73 q74',
 'slinger_eight':'- - - - - - - - - - - - - - - - - - - q63 q64 q65 q66 q67 q68',
 'frankula_empty':'f8 - -','hero_pass':'w1 w2 w3 w4 w5 - - - - - -','names_d':'q37 q38 - -','names_e':'q39 -','names_f':'q41 q42 - q44','names_g':'q40 q43','names_a':'q1 q2 q3 q4 q5 q6 q7 q8 q9 q10 q11 q12','names_b':'q13 q14 q15 q16 q17 q18 q19 q20 q21 q22 q23 -','names_c':'q25 q26 q27 q28 q29 q30 q31 q32 q33 q34 q35 q36','snowman_fight':'s1 s2 s3 s4 s5 s6 s7 s8 s9'}   # a later take replaces an earlier line; - is a spare reading
CUTS={"slinger_nine": [1.96,3.41,4.62,6.21,7.4,8.56,9.92,11.32,12.76,13.92,15.37,16.69,17.6,18.53,19.41,20.31,21.03], "frankula_n": [4.03, 7.09, 11.37, 15.84, 19.5, 22.1, 23.86, 25.19, 27.56, 30.35, 34.22, 37.91, 40.32, 41.55, 44.69, 47.41, 51.48, 53.8, 55.17, 57.16, 59.42, 61.41, 63.0, 64.51], "dracenstein_n": [4.43, 8.13, 9.36, 10.97, 14.04, 16.29, 18.54, 20.36, 21.71, 25.04, 28.05], "slinger_five": [1.1, 3.21, 5.05, 6.11, 8.15, 9.04, 9.79, 10.65, 11.5, 12.39, 13.3, 14.22], "slinger_six": [1.6, 3.02, 4.7, 6.64, 8.02, 9.32, 11.61, 13.31, 14.77, 15.7, 17.68, 18.75, 19.83, 20.82, 21.79, 22.84], "slinger_eight": [1.3, 3.15, 4.59, 6.04, 7.36, 8.82, 10.26, 11.77, 13.08, 14.49, 15.68, 17.64, 18.8, 20.2, 21.16, 22.88, 24.14, 25.41, 26.36, 27.36, 28.27, 29.21, 30.04, 30.81], "slinger_seven": [2.33, 4.0, 5.55, 6.73, 7.85, 8.97, 9.97, 11.03, 11.89, 12.71, 13.55, 14.4]}   # takes cut at written times, found by tools/cuts.py
def load(p): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).copy()
def pieces(a,n):
    """the n-1 longest silences are the seams"""
    h=441;e=np.sqrt(np.convolve(np.pad(a,(0,h)),np.zeros(1)+1)[:len(a)//h*h].reshape(-1,h).__pow__(2).mean(1));loud=e>max(.004,np.percentile(e,97)*.035)
    i=np.where(loud)[0];gaps=sorted(((i[k+1]-i[k],k) for k in range(len(i)-1)),reverse=True);cut=sorted(k for _,k in gaps[:n-1]);print('   seams',[round(g*.01,2) for g,_ in gaps[:n+1]])
    b=[i[0]]+[i[k+1] for k in cut];f=[i[k] for k in cut]+[i[-1]];return[a[max(0,s*h-1300):min(len(a),t*h+4400)] for s,t in zip(b,f)]
def save(k,c):
    """level one line and write it as its own small file"""
    r=np.sqrt((c[np.abs(c)>.01]**2).mean());c=c*min(.115/r,.93/np.abs(c).max());c[:200]*=np.linspace(0,1,200);c[-900:]*=np.linspace(1,0,900)
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-b:a','72k',f'{HERE}/assets/say/{k}.mp3'],input=np.pad(c,(900,2200)).astype(np.float32).tobytes(),check=True)
if __name__=='__main__':
    ONLY=sys.argv[2:];clips={} if ONLY else {'r1':load(f'{HERE}/assets/vo_day.mp3')}
    for t,ids in TAKES.items():
        if ONLY and t not in ONLY: continue
        print(t);ids=ids.split();a=load(f'{RAW}/{t}.mp3');q=[0]+[int(x*SR) for x in CUTS.get(t,[])]+[len(a)];P=[pieces(a[x:y],1)[0] for x,y in zip(q,q[1:])] if t in CUTS else pieces(a,len(ids))
        for k,p in zip(ids,P):
            if k!='-': clips[k]=p
    p=f'{HERE}/js/barks.js';V=json.loads(re.search(r'const VOICES=(\{.*?\});',open(p,encoding='utf8').read(),re.S)[1]) if ONLY else {};os.makedirs(f'{HERE}/assets/say',exist_ok=True)
    for k,c in clips.items():
        save(k,c);V[k]=round(len(c)/SR+.07,2)
    p=f'{HERE}/js/barks.js';s=open(p,encoding='utf8').read();s=re.sub(r'const VOICES=\{.*?\};','const VOICES='+json.dumps(V,separators=(',',':'))+';',s,count=1,flags=re.S);open(p,'w',encoding='utf8').write(s);print(len(V),'lines')
