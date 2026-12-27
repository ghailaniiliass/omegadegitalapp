from PIL import Image
import numpy as np

def clean(alpha):
    """Remove faint noise + the stray paper-edge line; keep the largest ink band."""
    a = alpha.astype(np.int16).copy()
    a[a < 45] = 0
    rows = (a > 40).sum(axis=1)
    # find ink bands separated by gaps >= 50 rows
    bands, r, n = [], 0, len(rows)
    while r < n:
        if rows[r] > 0:
            s = r
            gap = 0
            while r < n:
                if rows[r] == 0:
                    gap += 1
                    if gap >= 50:
                        break
                else:
                    gap = 0
                r += 1
            bands.append((s, r - gap))
        else:
            r += 1
    masses = [rows[s:e+1].sum() for s, e in bands]
    keep = bands[int(np.argmax(masses))]
    print('bands:', bands, '-> keep', keep)
    mask = np.zeros(n, dtype=bool)
    mask[keep[0]:keep[1]+1] = True
    a[~mask, :] = 0
    ys, xs = np.where(a > 0)
    return a[ys.min():ys.max()+1, xs.min():xs.max()+1].astype(np.uint8)

src = Image.open('public/images/brand/logo-black.png')
alpha = clean(np.asarray(src)[:, :, 3])
h, w = alpha.shape
print('cleaned:', w, 'x', h)

def save(rgb, path):
    img = np.zeros((h, w, 4), dtype=np.uint8)
    img[..., 0], img[..., 1], img[..., 2] = rgb
    img[..., 3] = alpha
    Image.fromarray(img, 'RGBA').save(path)
    print('saved', path)

save((23, 23, 23), 'public/images/brand/logo-black.png')
save((248, 247, 242), 'public/images/brand/logo-ivory.png')
save((255, 255, 255), 'public/images/brand/logo-white.png')

# fishbone = top block; text = bottom block; split at the internal gap >= 10 rows
rows_ink = (alpha > 40).sum(axis=1)
split = None
run = 0
for r in range(int(h * 0.30), int(h * 0.90)):
    run = run + 1 if rows_ink[r] == 0 else 0
    if run >= 10:
        split = r - run + 1
        break
print('split at', split, 'of', h)
fish = alpha[:split, :] if split else alpha
ys, xs = np.where(fish > 0)
fish = fish[ys.min():ys.max()+1, xs.min():xs.max()+1]
fh, fw = fish.shape
print('fishbone:', fw, 'x', fh)

def save_fish(rgb, path):
    size = max(fh, fw) + 64
    canvas = np.zeros((size, size, 4), dtype=np.uint8)
    oy, ox = (size - fh)//2, (size - fw)//2
    canvas[oy:oy+fh, ox:ox+fw, :3] = rgb
    canvas[oy:oy+fh, ox:ox+fw, 3] = fish
    Image.fromarray(canvas, 'RGBA').save(path)
    print('saved', path)

save_fish((23, 23, 23), 'public/images/brand/fishbone-black.png')
save_fish((255, 255, 255), 'public/images/brand/fishbone-white.png')

size = 512
icon = Image.new('RGBA', (size, size), (52, 72, 61, 255))
fa = Image.fromarray(np.dstack([np.full_like(fish, 255)]*3 + [fish]), 'RGBA')
scale = (size * 0.64) / max(fh, fw)
fa = fa.resize((int(fw*scale), int(fh*scale)), Image.LANCZOS)
icon.alpha_composite(fa, ((size - fa.width)//2, (size - fa.height)//2))
icon.save('src/app/icon.png')
print('icon saved')
