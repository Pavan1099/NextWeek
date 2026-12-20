import sys,glob
from PIL import Image
fs=sorted(glob.glob(sys.argv[1]),key=lambda f:float(f.split('_')[-1][:-4]));cols=4;rows=(len(fs)+cols-1)//cols
S=Image.new('RGB',(480*cols,270*rows))
for i,f in enumerate(fs): im=Image.open(f);im.thumbnail((480,270));S.paste(im,((i%cols)*480,(i//cols)*270))
S.save(sys.argv[2]);print(len(fs))
