"""Twelfth sprite atlas (version 39, Level X): assets/atlas12.webp + js/sprites12.js, its two backdrops, the last picture, the title picture and two faces.
Run: python3 tools/build_last.py ART_DIR   (filled, whole, duo10, folk10, props10, lastroad, belly, seven, title10, all .png)
filled: 0 stand, 1 holds his belly, 2 leg up, 3 stamps, 4 fists up, 5 fists down, 6 breathes in, 7 the mouth, 8 cheeks full, 9 swallows, 10 giggles, 11 coughs, 12 struck, 13 belches, 14 sweeps, 15 thin, 16 sits, 17 asleep
whole: 0 stand, 1 they argue, 2 both roar, 3-5 walk, 6 claw, 7 fist up, 8 fist down, 9 the wing, 10 leaps, 11 lands, 12 puzzled, 13 hands on the stomach, 14 dread, 15 the light, 16 they part, 17 he sews
over: 0-5 the Overdue, two steps each: old woman, baker, guard. 6-11 the Countess: stand, three steps, shields the flame, holds it up. 12-17 sitting: king, nun, knight, grandmother, blacksmith, monk
duo: 0-5 Deuce Lee runs, 6 leaps, 7 top of the leap, 8 falls, 9 lands, 10 stands, 11 points up. 12 Dracenstein sits, 13 asleep, 14 astonished, 15 says goodbye, 16-17 walks
rest: 0 arch, 1 falling arch, 2 falling pillar, 3 heap, 4 gate shut, 5 gate open, 6 ruined outhouse, 7 Gerald, 8 privy door, 9 grating, 10 needle, 11 small bed"""
import sys,json,os
import numpy as np
from PIL import Image
from scipy import ndimage as nd
HERE=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));D=2;SRC=sys.argv[1]
def cells(name,cols):
    im=np.array(Image.open(f'{SRC}/{name}.png').convert('RGBA'));H,W=im.shape[:2];lab,n=nd.label(im[...,3]>40);ar=nd.sum(np.ones_like(lab),lab,range(1,n+1));ob=nd.find_objects(lab)
    big=sorted(np.argsort(-ar)[:cols*3],key=lambda i:-ar[i]);row={}
    # rows by the bottom of each big figure, columns by place in the row
    order=sorted(big,key=lambda i:(ob[i][0].start+ob[i][0].stop)/2);R=[sorted(order[r*cols:r*cols+cols],key=lambda i:(ob[i][1].start+ob[i][1].stop)/2) for r in range(3)];main=[i for r in R for i in r]
    box=[[ob[i][1].start,ob[i][0].start,ob[i][1].stop,ob[i][0].stop] for i in main];keep=[[i+1] for i in main]
    return im,lab,ar,ob,main,box,keep
def near(k,b,o):   # how far a loose bit is from figure k
    x=(o[1].start+o[1].stop)/2;y=(o[0].start+o[0].stop)/2;return max(b[0]-x,0,x-b[2])+max(b[1]-y,0,y-b[3])
def grid(name,cols):   # for things that come in several pieces: whatever lies in a cell belongs to it
    im,lab,ar,ob,*_=cells(name,cols);H,W=im.shape[:2];keep=[[] for _ in range(cols*3)]
    for i in range(len(ar)):
        if ar[i]>=70: keep[min(2,int((ob[i][0].start+ob[i][0].stop)/2*3/H))*cols+int((ob[i][1].start+ob[i][1].stop)/2*cols/W)].append(i+1)
    box=[[min(ob[i-1][1].start for i in k),min(ob[i-1][0].start for i in k),max(ob[i-1][1].stop for i in k),max(ob[i-1][0].stop for i in k)] for k in keep]
    return im,lab,ar,ob,list(range(10**6,10**6+cols*3)),box,keep
def cut(name,cols,tall,ref,loose=26,drop=(),anchor=None,floorrow=True,grade=1.08):
    im,lab,ar,ob,main,box,keep=(grid if name=='props10' else cells)(name,cols)
    for i in range(len(ar)):
        if name=='props10' or i in main or ar[i]<70: continue
        k=min(range(len(main)),key=lambda q:near(q,box[q],ob[i]))
        if ar[i]>20000 and name=='whole': k=16;keep[k].append(i+1);box[k][2]=max(box[k][2],ob[i][1].stop);continue   # the other half of them, coming apart
        if near(k,box[k],ob[i])<loose and k not in drop: keep[k].append(i+1)
    k0=tall*D/(box[ref][3]-box[ref][1]);out=[]
    for k in range(len(main)):
        m=np.isin(lab,keep[k]);ys,xs=np.where(m);y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1;r=k//cols
        floor=max(box[j][3] for j in range(r*cols,r*cols+cols)) if floorrow else y1
        a=im[y0:floor,x0:x1].copy();a[~m[y0:floor,x0:x1]]=0
        p=a.astype(np.float32);p[...,:3]*=p[...,3:]/255;z=np.array(Image.fromarray(p.astype(np.uint8),'RGBA').resize((max(1,round(a.shape[1]*k0)),max(1,round(a.shape[0]*k0))),Image.BOX)).astype(np.float32);al=z[...,3:]
        c=np.where(al>0,np.clip(z[...,:3]/np.maximum(al,1),0,1),0);bl=np.stack([nd.gaussian_filter(c[...,i],1) for i in range(3)],-1);c=np.clip(np.clip(c+(c-bl)*.55,0,1)**.9*grade,0,1);z[...,:3]=c*255
        # he stands on his feet: the middle of what touches the floor, unless told otherwise
        foot=m[max(0,y1-26):y1,:].any(0);fx=np.where(foot)[0];ax=(fx.min()+fx.max())/2
        if anchor and k in anchor: ax=box[k][0]+(box[k][2]-box[k][0])*anchor[k]
        out.append((Image.fromarray(np.clip(z,0,255).astype(np.uint8),'RGBA'),(ax-x0)*k0))
    return out
S={}
S['filled']=cut('filled',6,150,0,drop=(6,7,11,12,13,14,17),anchor={2:.66,5:.6,14:.62},loose=8)
S['whole']=cut('whole',6,136,0,drop=(6,8,9),loose=10,anchor={9:.72,6:.62,10:.6})
S['duo']=cut('duo10',6,68,10,loose=14)
S['over']=cut('folk10',6,46,0,loose=14)
# the three rows are not one size: people walk at 46, the Countess at 50, the sitting ones at 44
def scale(L,a,b,h):
    k=h*D/max(L[i][0].size[1] for i in range(a,b))
    for i in range(a,b): q,ax=L[i];L[i]=(q.resize((max(1,round(q.width*k)),max(1,round(q.height*k))),Image.LANCZOS),ax*k)
L=S['duo'];k=84*D/L[14][0].size[1]
for i in range(12,18): q,ax=L[i];L[i]=(q.resize((round(q.width*k),round(q.height*k)),Image.LANCZOS),ax*k)
scale(S['over'],0,6,46);scale(S['over'],6,12,56);scale(S['over'],12,18,46)
S['rest']=cut('props10',4,96,0,loose=30,anchor={i:.5 for i in range(12)},floorrow=False)
for i,h in {1:46,2:62,3:30,4:112,5:112,6:74,7:58,8:44,9:70,10:64,11:44}.items():
    q,ax=S['rest'][i];k=h*D/q.height;q=q.resize((round(q.width*k),round(q.height*k)),Image.LANCZOS);S['rest'][i]=(q,q.width/2)
W=2048;x=y=sh=0;F={};pos=[]
for n,L in S.items():
    F[n]=[]
    for q,ax in L:
        w,h=q.size
        if x+w+2>W: x=0;y+=sh+2;sh=0
        F[n].append([x,y,w,h,round(ax)]);pos.append((q,x,y));x+=w+2;sh=max(sh,h)
A=Image.new('RGBA',(W,y+sh))
for q,a,b in pos: A.paste(q,(a,b))
A.save(f'{HERE}/assets/atlas12.webp',quality=88,method=5,alpha_quality=94)
open(f'{HERE}/js/sprites12.js','w').write('// GENERATED by tools/build_last.py. Same format as sprites.js, but these frames live in atlas12.\nObject.assign(FRAMES,'+json.dumps(F,separators=(',',':'))+');\n')
Image.open(f'{SRC}/lastroad.png').convert('RGB').save(f'{HERE}/assets/lastroad.webp',quality=82,method=5)
Image.open(f'{SRC}/belly.png').convert('RGB').resize((1344,576),Image.LANCZOS).save(f'{HERE}/assets/belly.webp',quality=82,method=5)
Image.open(f'{SRC}/seven.png').convert('RGB').resize((1200,797),Image.LANCZOS).save(f'{HERE}/assets/seven.webp',quality=86,method=5)
t=Image.open(f'{SRC}/title10.png').convert('RGB');t.resize((720,1084),Image.LANCZOS).save(f'{HERE}/assets/title_whole.webp',quality=84,method=5)
# the two faces of him, from the title picture
for n,b in {'face_dracenstein_whole':(330,150,790,610),'face_frankula_whole':(640,120,1140,620)}.items(): t.crop(b).resize((256,256),Image.LANCZOS).save(f'{HERE}/assets/{n}.webp',quality=88,method=5)
print(A.size,{n:os.path.getsize(f'{HERE}/assets/{n}.webp')//1024 for n in('atlas12','lastroad','belly','seven','title_whole')},{n:[(f[2]//2,f[3]//2) for f in L] for n,L in F.items()})
