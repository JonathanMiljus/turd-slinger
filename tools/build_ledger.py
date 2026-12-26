"""Pause ledger art: assets/ui/*.webp from ledger.png (the open book) and ornaments.png (8 filth flourishes, 4 by 2).
Run: python3 tools/build_ledger.py RAW_DIR"""
import sys,os
import numpy as np
from PIL import Image
RAW=sys.argv[1];OUT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/assets/ui';os.makedirs(OUT,exist_ok=True)
Image.open(f'{RAW}/ledger.png').convert('RGB').save(f'{OUT}/ledger.webp',quality=80,method=6)
im=Image.open(f'{RAW}/ornaments.png');print(im.mode,im.size);im=im.convert('RGBA');a=np.array(im).astype(np.float32)
if a[4,4,3]>250: # flat background instead of transparency: key it out
    bg=a[4,4,:3];d=np.abs(a[...,:3]-bg).max(2);al=np.clip((d-18)/60,0,1);a[...,3]=al*255;m=al[...,None];a[...,:3]=np.where(m>.02,np.clip((a[...,:3]-bg*(1-m))/np.maximum(m,.02),0,255),0)
a=a.astype(np.uint8);A=a[...,3]>20;W,H=im.size
# where each ornament sits, in a 1024 wide sheet: every loose drop joins the box it is nearest to
BOX={'corner':(15,14,238,276,300),'divider':(247,67,543,210,420),'drips':(561,38,768,230,330),'splat':(798,10,1008,242,240),'seal':(30,302,230,550,210),'print':(308,300,480,545,150),'vine':(597,252,718,565,260),'frame':(828,242,975,567,260)}
from scipy import ndimage as nd
k=W/1024;lab,n=nd.label(A,structure=np.ones((3,3)));own={b:[] for b in BOX}
for i,(cy,cx) in enumerate(nd.center_of_mass(A,lab,range(1,n+1)),1):
    own[min(BOX,key=lambda b:np.hypot(max(BOX[b][0]*k-cx,0,cx-BOX[b][2]*k),max(BOX[b][1]*k-cy,0,cy-BOX[b][3]*k)))].append(i)
for b,(*_,size) in BOX.items():
    m=nd.binary_dilation(np.isin(lab,own[b]),iterations=2);s=a.copy();s[~m]=0;ys,xs=np.where(s[...,3]>8);p=Image.fromarray(s[ys.min():ys.max()+1,xs.min():xs.max()+1],'RGBA')
    q=min(1,size/max(p.size));p=p.resize((round(p.width*q),round(p.height*q)),Image.LANCZOS);p.save(f'{OUT}/{b}.webp',quality=86,method=6,alpha_quality=90);print(b,p.size)
