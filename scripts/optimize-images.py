from PIL import Image
import os, sys
d = 'public/images/products'
for f in sorted(os.listdir(d)):
    if not f.endswith('.jpg'):
        continue
    p = os.path.join(d, f)
    im = Image.open(p).convert('RGB')
    if im.width > 1000:
        h = int(im.height * 1000 / im.width)
        im = im.resize((1000, h), Image.LANCZOS)
        im.save(p, 'JPEG', quality=80, optimize=True)
        print('resized', f, im.size, round(os.path.getsize(p)/1024), 'KB')
print('done')
