"""Frankula's voice, version C ("Beast"), picked by Jonathan and Jake on December 31, 2026. Free: it bends the lines already recorded.
Each line is lowered to 0.77, a second copy at 0.55 growls underneath, and a short room is put round both.
It always starts from the recordings as they were at commit 78188d4, so it can run again without going lower each time. New lines recorded later: give their ids, and they are read from assets/say as they are.
Run: python3 tools/frank_voice.py [new ids]"""
import json,os,re,subprocess,sys,tempfile
HERE=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));os.chdir(HERE);BASE='78188d4'
S=open('js/says.js',encoding='utf8').read();B=open('js/barks.js',encoding='utf8').read()
ids=set(re.findall(r'"frankula\|[^"]*": ?"([^"]+)"',S))|{f'f{i}' for i in range(1,27)}|{'vo_brother'}
new=sys.argv[1:];todo=new or sorted(ids);v=lambda p:f'aresample=44100,asetrate={int(44100*p)},aresample=44100,atempo={.93/p:.3f}'
FX=(f'[0]asplit=2[a][b];[a]{v(.77)}[a1];[b]{v(.55)},volume=0.7[b1];[a1][b1]amix=inputs=2:duration=longest:normalize=0,bass=g=7:f=90,asoftclip=type=tanh,'
    'acompressor=threshold=0.1:ratio=4:makeup=2,aecho=0.8:0.6:22:0.18[o]')
def loud(f):return float(re.search(r'"input_i" : "(-?[\d.]+|-inf)"',subprocess.run(['ffmpeg','-i',f,'-af','apad=pad_dur=1,loudnorm=print_format=json','-f','null','-'],capture_output=True,text=True).stderr)[1])
def secs(f):return float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout)
with tempfile.TemporaryDirectory() as D:
  for q in todo:
    p=f'assets/{q}.mp3' if q.startswith('vo_') else f'assets/say/{q}.mp3';src=f'{D}/{q}.mp3';w=f'{D}/{q}.wav'
    open(src,'wb').write(open(p,'rb').read() if new else subprocess.run(['git','show',f'{BASE}:{p}'],capture_output=True,check=True).stdout)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',src,'-filter_complex',FX,'-map','[o]','-ar','44100','-ac','1',w],check=True)
    g=loud(src)-loud(w)   # as loud as he was, so the mix with the others does not move
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',w,'-af',f'volume={g:.2f}dB,alimiter=limit=0.95:level=false','-b:a','64k',p],check=True)
    d=round(secs(p),2);n=0
    for name in('S','B'):
      t,k=re.subn(rf'("{q}": ?)[\d.]+',lambda m:m[1]+str(d),globals()[name]);globals()[name]=t;n+=k
    print(q,round(secs(src),2),'->',d,f'{g:+.1f} dB','(barks table updated)' if n else '')
open('js/says.js','w',encoding='utf8').write(S);open('js/barks.js','w',encoding='utf8').write(B)
