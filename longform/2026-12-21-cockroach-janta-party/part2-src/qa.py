import json,subprocess,os,sys,glob,shutil
from PIL import Image
P='/root/lf/p2'; TL=json.load(open(P+'/timeline.json')); step=float(sys.argv[1]) if len(sys.argv)>1 else 2.5
only=sys.argv[2:] 
for s in TL['sections']:
    if only and s['id'] not in only: continue
    o=f'/tmp/qa_{s["id"]}'; shutil.rmtree(o,ignore_errors=True)
    ts=sorted({round(L['t1']-s['t0']-.05,2) for L in TL['lines'] if L['sec']==s['id']}|{round(x*step+.9,2) for x in range(int((s['t1']-s['t0']-1)/step)+1)}) if step else []
    subprocess.run(['node','core/render/still.mjs',f'{P}/sec/{s["id"]}',*map(str,ts),'--out',o],cwd='/root/lemo-opuscar',check=True,stdout=subprocess.DEVNULL)
    fs=sorted(glob.glob(o+'/*.jpg'),key=lambda f:float(f.split('t_')[-1][:-4]))
    for k in range(0,len(fs),20):
        S=Image.new('RGB',(480*4,290*5))
        from PIL import ImageDraw
        d=ImageDraw.Draw(S)
        for i,f in enumerate(fs[k:k+20]): S.paste(Image.open(f).resize((480,270)),((i%4)*480,(i//4)*290)); d.text(((i%4)*480+5,(i//4)*290+272),f.split('t_')[-1],fill='yellow')
        S.save(f'/tmp/sh_{s["id"]}_{k//20}.jpg'); print(f'/tmp/sh_{s["id"]}_{k//20}.jpg')
