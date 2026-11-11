"""Generate the app's transparent, monochrome navigation icons (Pillow)."""
from pathlib import Path
from PIL import Image, ImageDraw

OUT = Path(__file__).resolve().parents[1] / 'src' / 'assets'
S = 12

def icon(name, draw):
    image = Image.new('RGBA', (24*S, 24*S))
    d = ImageDraw.Draw(image)
    def line(points):
        xy = [(round(x*S), round(y*S)) for x,y in points]
        d.line(xy, fill='white', width=round(1.7*S), joint='curve')
        for x,y in [xy[0],xy[-1]]:
            r=.85*S
            d.ellipse((x-r,y-r,x+r,y+r),fill='white')
    def oval(box, fill=False):
        d.ellipse(tuple(round(v*S) for v in box), fill='white' if fill else None, outline='white', width=round(1.7*S))
    draw(line, oval)
    image.resize((96,96),Image.Resampling.LANCZOS).save(OUT / f'farm-nav-{name}.png')

def paw(l,o):
    for b in [(3,6,7,11),(8,3,11.5,8),(13,3,16.5,8),(17,6,21,11)]: o(b)
    l([(6,18),(7,15),(10,12),(12,11),(14,12),(17,15),(18,18),(17,20),(14,20),(12,19),(10,20),(7,20),(6,18)])
def wheat(l,o):
    l([(6,21),(17,3)])
    for x,y in [(9,16),(12,11),(15,6)]:
        l([(x,y),(x-4,y-1),(x-4,y-5),(x-1,y-3),(x,y)])
        l([(x,y),(x+4,y),(x+6,y-4),(x+2,y-3),(x,y)])
def behavior(l,o):
    for x,a,b in [(4,10,14),(8,6,18),(12,3,21),(16,7,17),(20,10,14)]: l([(x,a),(x,b)])
def home(l,o):
    l([(3,11),(12,3),(21,11)])
    l([(5,10),(5,21),(10,21),(10,15),(14,15),(14,21),(19,21),(19,10)])
def aid(l,o):
    l([(4,7),(20,7),(21,8),(21,20),(20,21),(4,21),(3,20),(3,8),(4,7)])
    l([(8,7),(8,3),(16,3),(16,7)])
    l([(12,11),(12,17)])
    l([(9,14),(15,14)])
for name,fn in [('care',paw),('feeding',wheat),('behavior',behavior),('comfort',home),('first-aid',aid)]: icon(name,fn)
