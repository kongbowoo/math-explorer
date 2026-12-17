"""Convert renders into compact transparent WebP, deduplicate equal GLB bufferViews."""
from pathlib import Path
from PIL import Image, ImageFilter
import json,struct,hashlib
root=Path(__file__).resolve().parents[1]/'assets/studio'
for p in root.glob('*.png'):
    im=Image.open(p).convert('RGBA')
    # Remove a small amount of residual sampling grain without disturbing the silhouette.
    alpha=im.getchannel('A');rgb=im.convert('RGB').filter(ImageFilter.MedianFilter(3));rgb.putalpha(alpha)
    rgb.save(p.with_suffix('.webp'),quality=92,method=6)
im=Image.open(root/'bottle.webp').convert('RGBA')
hsv=im.convert('HSV')
for name,hue in [('bottle-green',112),('bottle-gold',29)]:
    h,s,v=hsv.split();h=h.point(lambda p:(p+hue-145)%256)
    from PIL import Image
    out=Image.merge('HSV',(h,s,v)).convert('RGBA');out.putalpha(im.getchannel('A'));out.save(root/(name+'.webp'),quality=92,method=6)
for p in root.glob('*.glb'):
    blob=p.read_bytes();assert blob[:4]==b'glTF';jl,jt=struct.unpack_from('<II',blob,12);d=json.loads(blob[20:20+jl]);bl,bt=struct.unpack_from('<II',blob,20+jl);data=blob[28+jl:28+jl+bl];new=bytearray();seen={};views=[]
    for view in d['bufferViews']:
        v=dict(view);start=v.get('byteOffset',0);content=data[start:start+v['byteLength']];key=(content,v.get('byteStride'),v.get('target'))
        if key in seen:v['byteOffset']=seen[key]
        else:
            while len(new)%4:new.append(0)
            v['byteOffset']=len(new);seen[key]=len(new);new+=content
        views.append(v)
    while len(new)%4:new.append(0)
    d['bufferViews']=views;d['buffers'][0]['byteLength']=len(new)
    j=json.dumps(d,separators=(',',':')).encode();j+=b' '*((-len(j))%4)
    out=struct.pack('<4sII',b'glTF',2,12+8+len(j)+8+len(new))+struct.pack('<II',len(j),0x4e4f534a)+j+struct.pack('<II',len(new),0x004e4942)+new
    p.write_bytes(out);print(p.name,len(blob),'→',len(out))
