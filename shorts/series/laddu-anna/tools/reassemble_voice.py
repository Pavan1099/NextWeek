import json,re,sys
from pathlib import Path
import numpy as np
from scipy.io import wavfile
P=Path(sys.argv[1]); S=json.loads((P/'script.json').read_text()); SR=24000
lead,gap,outro=0.12,0.07,0.7
out=[np.zeros(int(lead*SR))]; t=lead; lines=[]; words=[]
for i,ln in enumerate(S['lines']):
    sr,x=wavfile.read(P/f'data/voices/{i:02d}.wav'); x=x.astype(np.float64)/32768; n=len(x)/SR
    lines.append({'i':i,'who':ln['who'],'text':ln['text'],'start':round(t,3),'end':round(t+n,3)})
    toks=ln['text'].split(); wts=[len(re.sub(r'[^ऀ-ॿ\w]','',w))+2+(3 if re.search(r'[,।.?!]$',w) else 0) for w in toks]
    tot=sum(wts); cur=t+0.04; nn=n-0.08
    for w,wt in zip(toks,wts):
        d=nn*wt/tot; words.append({'w':w,'line':i,'s':round(cur,3),'e':round(cur+d*0.9,3)}); cur+=d
    g=np.zeros(int(gap*SR)); out+=[x,g]; t+=n+gap
out.append(np.zeros(int(outro*SR))); y=np.concatenate(out); y=y/(np.abs(y).max()+1e-9)*0.9
wavfile.write(P/'data/narration.wav',SR,(y*32767).astype(np.int16))
(P/'data/lines.json').write_text(json.dumps({'duration':round(len(y)/SR,3),'lines':lines},ensure_ascii=False,indent=1))
(P/'data/words.json').write_text(json.dumps(words,ensure_ascii=False,indent=1)); print(len(y)/SR)
