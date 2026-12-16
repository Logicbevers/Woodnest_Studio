"""Make WebP responsive sets + one JPEG fallback per photo. Output goes to site/images.
Source: prototype/images/<page>/<name>.jpg   Output: site/images/<page>-<name>-<w>.webp / .jpg
Needs: pip install pillow"""
import pathlib
from PIL import Image
ROOT=pathlib.Path(__file__).resolve().parent.parent
out=ROOT/"site/images"; out.mkdir(parents=True,exist_ok=True)
for f in sorted((ROOT/"prototype/images").glob("*/*.jpg")):
    n=f"{f.parent.name}-{f.stem}"; im=Image.open(f).convert("RGB"); W=im.width
    for w in (480,800,1200,1600,2000):
        if w<=W:
            im.resize((w,round(im.height*w/W)),Image.LANCZOS).save(out/f"{n}-{w}.webp","WEBP",quality=90,method=6)
    top=max(w for w in (480,800,1200,1600,2000) if w<=W) if W>=480 else W
    im.resize((top,round(im.height*top/W)),Image.LANCZOS).save(out/f"{n}-{top}.jpg","JPEG",quality=82,optimize=True,progressive=True)
print("done")
