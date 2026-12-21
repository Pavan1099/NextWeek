import subprocess,os,shutil,json
from PIL import Image
R='/root/lf/cjp/raw/';D='/root/lf/cjp/dl/';M='/root/lf/p2/media/'
for n in 'cp_view cp_flag cp_ph dpol_square oxu mpol_van mpol_patrol airport shivaji_ground neet_blr js_press js_cons parl_ls parl_new2 jm_ritu pass_pd gyanesh sc_kant'.split():
    im=Image.open(D+n+'.jpg').convert('RGB')
    if n=='neet_blr': im=im.crop((int(im.width*.36),0,im.width,im.height)); n='neet_crowd'
    im.save(M+f'img/{n}.jpg',quality=92)
full='fps=24,scale=1920:1080:force_original_aspect_ratio=increase:flags=lanczos,crop=1920:1080'
top='crop=iw*0.74:ih*0.74:iw*{x}:0,'+full+',unsharp=5:5:0.4'   # drop the source film's burnt-in place caption
C={ # name: file, start, dur, filter
 'dadar_plat':('mtl.webm',31.15,4.9,top.format(x=.0)),'dadar_train':('mtl.webm',37.7,2.5,top.format(x=.13)),'dadar_west':('mtl.webm',42.9,3.3,top.format(x=.26)),'dadar_bridge':('mtl.webm',48.5,3.8,top.format(x=.13)),
 'monsoon':('mme.webm',5.2,5.2,full),'rain':('mme.webm',19.7,3.5,full),'drive':('mme.webm',23.6,3.0,full),'sealink':('mme.webm',66.2,3.3,full),'nighttraf':('mme.webm',69.9,3.3,full),'landing':('mme.webm',113.4,8,full),
 'wing':('ato.webm',0.3,15,full),'vistara':('vto.webm',0,14,full),'local':('mtr.webm',4,15,full+',unsharp=5:5:0.4'),'local2':('mtr.webm',50,12,full+',unsharp=5:5:0.4'),
 'lightson':('mde.webm',15.5,1.3,'setpts=4*PTS,minterpolate=fps=24:mi_mode=mci,'+full),'cst':('mde.webm',16.95,1.85,full),'bridge':('mde.webm',4.68,1.05,'setpts=2.5*PTS,minterpolate=fps=24:mi_mode=mci,'+full),
 'churchgate':('mtl.webm',88.5,4.8,top.format(x=.13)),'tardeo':('mtl.webm',116.35,2.95,top.format(x=.13)),
 'shops':('glp_shops.mp4',1,10,full),'roach':('roach.webm',0,9,'fps=24')}
cj={}
for n,(f,s,d,v) in C.items():
    o=M+f'clips/{n}'; shutil.rmtree(o,ignore_errors=True); os.makedirs(o)
    subprocess.run(['ffmpeg','-v','error','-ss',str(s),'-t',str(d),'-i',R+f,'-vf',v,'-q:v','3',o+'/%05d.jpg'],check=True); cj[n]=len(os.listdir(o))
json.dump(cj,open(M+'clips.json','w')); print(cj)
W=Image.new('RGB',(1920,216*8)); i=0
for n,k in cj.items():
    for j in (1,k//2,k):
        im=Image.open(M+f'clips/{n}/{j:05d}.jpg').resize((240,135)); W.paste(im,((i%8)*240,(i//8)*140)); i+=1
W.save('/tmp/clips.jpg')
