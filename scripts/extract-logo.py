from PIL import Image, ImageOps, ImageDraw
import numpy as np

SRC = '/tmp/arena-coding-uploads/WhatsApp Image 2026-12-27 at 15.40.08.jpeg'
OUT = 'public/images/brand'

im = Image.open(SRC).convert('RGB')
im = im.rotate(180)  # photo was upside down
g = np.asarray(im.convert('L')).astype(np.int16)

H, W = g.shape
# 1) find the ivory paper region (bright, high-brightness area on the left side)
bright = g > 140
col_frac = bright.mean(axis=0)
row_frac = bright.mean(axis=1)
paper_cols = np.where(col_frac > 0.35)[0]
paper_rows = np.where(row_frac > 0.35)[0]
x0, x1 = paper_cols.min(), paper_cols.max()
y0, y1 = paper_rows.min(), paper_rows.max()
print('paper bbox:', x0, y0, x1, y1)

paper = g[y0:y1+1, x0:x1+1]
# 2) dark artwork inside paper
dark = paper < 105
ys, xs = np.where(dark)
print('dark pixels:', len(xs))
ly0, ly1, lx0, lx1 = ys.min(), ys.max(), xs.min(), xs.max()
pad = 12
ly0 = max(0, ly0-pad); lx0 = max(0, lx0-pad)
ly1 = min(paper.shape[0]-1, ly1+pad); lx1 = min(paper.shape[1]-1, lx1+pad)
logo = paper[ly0:ly1+1, lx0:lx1+1]
print('logo bbox size:', logo.shape)

# 3) soft alpha extraction: alpha ramps from 255 (ink black) to 0 (paper ivory)
alpha = np.clip((165.0 - logo) / (165.0 - 65.0), 0, 1) * 255
alpha = alpha.astype(np.uint8)

def save(rgb_tuple, path):
    h, w = alpha.shape
    img = np.zeros((h, w, 4), dtype=np.uint8)
    img[..., 0] = rgb_tuple[0]; img[..., 1] = rgb_tuple[1]; img[..., 2] = rgb_tuple[2]
    img[..., 3] = alpha
    Image.fromarray(img, 'RGBA').save(path)
    print('saved', path, img.shape[1], 'x', img.shape[0])

save((23, 23, 23), f'{OUT}/logo-black.png')   # ink black
save((248, 247, 242), f'{OUT}/logo-ivory.png') # ivory version for dark bg
save((255, 255, 255), f'{OUT}/logo-white.png') # white knockout

# 4) fishbone only (bottom part): find the row gap separating text from fishbone
rows_ink = (alpha > 40).sum(axis=1)
# text block is top ~45%; find first zero-ink row after the 30% mark
split = None
for r in range(int(len(rows_ink)*0.30), len(rows_ink)):
    if rows_ink[r] < 2:
        split = r
        break
print('split row:', split, 'of', len(rows_ink))
if split:
    fish = alpha[split:, :]
    fr = (fish > 40).sum(axis=1); fc = (fish > 40).sum(axis=0)
    fy = np.where(fr > 0)[0]; fx = np.where(fc > 0)[0]
    fish = fish[fy.min():fy.max()+1, fx.min():fx.max()+1]
else:
    fish = alpha
fh, fw = fish.shape
print('fishbone:', fw, 'x', fh)

def save_fish(rgb, path):
    size = max(fh, fw) + 56  # padding
    canvas = np.zeros((size, size, 4), dtype=np.uint8)
    oy = (size - fh)//2; ox = (size - fw)//2
    canvas[oy:oy+fh, ox:ox+fw, :3] = rgb
    canvas[oy:oy+fh, ox:ox+fw, 3] = fish
    Image.fromarray(canvas, 'RGBA').save(path)
    print('saved', path)

save_fish((23,23,23), f'{OUT}/fishbone-black.png')
save_fish((255,255,255), f'{OUT}/fishbone-white.png')

# 5) app icon: fishbone black on ivory rounded square
size = 512
icon = Image.new('RGBA', (size, size), (52, 72, 61, 255))  # forest green bg
white = Image.fromarray(np.dstack([np.full_like(fish, 255)]*3 + [fish]), 'RGBA')
scale = int(size*0.62) / max(fh, fw)
w2, h2 = int(fw*scale), int(fh*scale)
white = white.resize((w2, h2), Image.LANCZOS)
icon.alpha_composite(white, ((size-w2)//2, (size-h2)//2))
icon.save('src/app/icon.png')
print('icon saved')
