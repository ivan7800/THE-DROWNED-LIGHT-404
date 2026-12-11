"""Deterministic original pixel key art; needs Pillow only to regenerate."""
from PIL import Image, ImageDraw, ImageFont
from pathlib import Path
import random, math
root=Path(__file__).resolve().parents[1]; out=root/'assets'; out.mkdir(exist_ok=True)
r=random.Random(4041936); W,H=480,270
im=Image.new('RGB',(W,H)); d=ImageDraw.Draw(im)
def poly(p,c):d.polygon(p,fill=c)
for y in range(H):
 t=y/H; d.line((0,y,W,y),fill=tuple(int(a+(b-a)*t) for a,b in zip((10,20,33),(72,99,104))))
# Clouds built in bands of jagged pixel silhouettes
for j in range(24):
 x=r.randrange(-100,430); y=r.randrange(8,145); w=r.randrange(35,180); h=r.randrange(4,20); c=r.choice(['#182d3b','#243b48','#314c56','#3b535b']); poly([(x,y+h),(x+8,y+5),(x+w//3,y+1),(x+w//2,y+5),(x+w*3//4,y),(x+w,y+h//2),(x+w+12,y+h)],c)
# distant light and fog
for y in range(125,155):
 for x in range(0,W,3):
  if r.random()<.30:d.line((x,y,x+r.randint(2,12),y),fill=r.choice(['#50666c','#425a65','#62767a']))
poly([(0,157),(42,151),(69,152),(100,145),(132,150),(169,141),(204,153),(249,145),(293,150),(335,141),(382,152),(424,143),(480,149),(480,177),(0,177)],'#293f4b')
for y in range(157,H):
 t=(y-157)/(H-157);d.line((0,y,W,y),fill=tuple(int(a+(b-a)*t) for a,b in zip((39,69,82),(9,23,36))))
for i in range(1400):
 y=r.randrange(159,H); x=r.randrange(W); n=r.randrange(1, int(4+(y-155)*.21));d.line((x,y,x+n,y),fill=r.choice(['#3a5964','#42636c','#243f50','#1d3748','#5f7c80'] if y<213 else ['#253e4a','#314b57','#172d3a','#44616a']))
# fogged lighthouse beam
beam=Image.new('RGBA',(W,H)); b=ImageDraw.Draw(beam); b.polygon([(346,70),(0,99),(0,164),(346,81)],fill=(224,197,137,24)); b.polygon([(346,74),(0,121),(0,142),(346,78)],fill=(237,210,153,33));im=Image.alpha_composite(im.convert('RGBA'),beam).convert('RGB');d=ImageDraw.Draw(im)
# island rocky facets
poly([(237,208),(260,188),(280,185),(290,170),(307,166),(318,151),(339,153),(360,145),(383,153),(400,164),(420,167),(436,187),(480,193),(480,251),(450,241),(415,229),(384,231),(345,218),(310,220),(273,212)],'#172a35')
for i in range(340):
 x=r.randrange(250,480);y=r.randrange(153,239)
 if im.getpixel((x,y))==(23,42,53):
  d.line((x,y,x+r.randrange(2,13),y+r.randrange(0,3)),fill=r.choice(['#233b45','#304751','#40525a','#13232c']))
# tower, windows, annex, roof
poly([(331,158),(337,82),(355,82),(361,158)],'#b2b6ab');poly([(346,82),(355,82),(361,158),(346,158)],'#667c7d');poly([(331,158),(333,142),(360,142),(361,158)],'#72827e')
for y in range(86,144,6):d.line((338,y,354,y),fill='#899b94')
for y in (101,122):d.rectangle((343,y,347,y+9),fill='#20323a');d.line((343,y,343,y+9),fill='#d5ccad')
d.rectangle((342,143,349,159),fill='#273740');d.rectangle((330,80,362,84),fill='#182b36');d.rectangle((334,65,358,79),fill='#a08f6c');d.rectangle((336,67,356,77),fill='#efcc86');d.rectangle((341,67,343,77),fill='#6b604f');d.rectangle((351,67,353,77),fill='#6b604f');d.rectangle((331,62,361,65),fill='#182932');poly([(328,62),(346,48),(364,62)],'#142631');d.line((346,48,346,43),fill='#a4b0a7');d.line((335,62,346,51),fill='#52646a');d.rectangle((359,141,385,157),fill='#516569');poly([(354,141),(371,129),(390,141)],'#20323a');d.rectangle((371,145,376,151),fill='#d6b479')
# foreground rock and reeds
poly([(0,238),(31,225),(58,231),(78,219),(106,236),(126,239),(154,270),(0,270)],'#091923')
for i in range(65):
 x=r.randrange(0,130);y=r.randrange(241,270);d.line((x,y,x+r.randrange(-6,7),y-r.randrange(4,17)),fill=r.choice(['#152c36','#233b43','#0b1c28']))
# rain/spray, limited to darker regions
for i in range(230):
 x=r.randrange(W);y=r.randrange(H);d.line((x,y,x-2,y+4),fill=r.choice(['#405663','#566c75','#293e4a']))
# silhouette of an impossible shape, just below the water
poly([(168,242),(183,234),(198,231),(214,230),(238,235),(250,246),(229,241),(209,240),(193,245),(183,253)],'#101f2c');d.line((207,236,215,236),fill='#87645d')
im.save(out/'blacktide-scene.png'); im.resize((1440,810),Image.Resampling.NEAREST).save(out/'blacktide-wide.png')
# Typeset key art in high resolution, preserving pixel illustration.
serif='/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf'; sans='/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
def title_art(size,portrait):
 w,h=size; base=im.resize((w,round(w*H/W)),Image.Resampling.NEAREST) if not portrait else im.crop((210,0,390,270)).resize(size,Image.Resampling.NEAREST)
 base=base.resize(size,Image.Resampling.NEAREST).convert('RGBA'); shade=Image.new('RGBA',size); sd=ImageDraw.Draw(shade)
 for y in range(h):
  a=int(165*max(0,1-y/(h*.45))+170*max(0,(y/h-.68)/.32));sd.line((0,y,w,y),fill=(5,12,20,min(a,210)))
 base=Image.alpha_composite(base,shade); dd=ImageDraw.Draw(base)
 def center(text,y,font,col):dd.text((w/2,y),text,font=font,fill=col,anchor='mt',stroke_width=1,stroke_fill='#0a151d')
 small=ImageFont.truetype(sans,round(w*.022)); big=ImageFont.truetype(serif,round(w*(.087 if portrait else .066))); medium=ImageFont.truetype(serif,round(w*.042))
 center('ESTUDIO 404  /  BLACKTIDE · 1936',round(h*.055),small,'#c6b28c');center('THE DROWNED',round(h*.125),big,'#f3e5c7');center('LIGHT',round(h*.125)+round(w*.086),big,'#f3e5c7');center('— 404 —',round(h*.125)+round(w*.18),medium,'#d7b87e');center('HAY LUCES QUE NUNCA DEBERÍAN ENCENDERSE',round(h*.9),ImageFont.truetype(sans,round(w*.018)),'#d6c6a9');dd.rectangle((14,14,w-15,h-15),outline='#a68d61',width=2);return base.convert('RGB')
title_art((1440,810),False).save(out/'cover-wide.jpg',quality=94);title_art((720,1080),True).save(out/'cover-portrait.jpg',quality=94)
