function rect(c,x,y,w,h,col){c.fillStyle=col;c.fillRect(Math.floor(x),Math.floor(y),Math.ceil(w),Math.ceil(h));}function poly(c,p,col){c.fillStyle=col;c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill();}function grad(c,x,y,w,h,a,b){let g=c.createLinearGradient(x,y,x,y+h);g.addColorStop(0,a);g.addColorStop(1,b);rect(c,x,y,w,h,g);}function glow(c,x,y,r,col){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'#00000000');rect(c,x-r,y-r,r*2,r*2,g);}function rng(seed){return()=>{seed=(Math.imul(seed,1664525)+1013904223)|0;return(seed>>>0)/4294967296;};}
function tower(c,x,y,scale,lit){c.save();c.translate(x,y);c.scale(scale,scale);poly(c,[[-25,0],[-15,-128],[15,-128],[25,0]],'#758184');for(let i=0;i<8;i++)rect(c,-18,-120+i*15,36,2,'#4c5d62');rect(c,-25,-143,50,16,'#202d35');rect(c,-18,-158,36,16,lit?'#e7c78b':'#455761');for(let j=-15;j<20;j+=10)rect(c,j,-158,2,16,'#252e35');poly(c,[[-24,-158],[0,-174],[24,-158]],'#1b2b34');rect(c,-6,-22,12,22,'#202b32');rect(c,-4,-85,8,14,'#25323a');if(lit)glow(c,0,-150,48,'#ffe5a966');c.restore();}
const exterior=new Set(['coast','village','harbor','forest','watch','tidal']);
function islandArt(c,room,s,t,r,reduce){let k=room.style,wet=s.island&&Math.floor(s.island.minutes/90)%4!==3;let high=s.island&&s.island.minutes%360>=120;
function house(x,y,w,h){rect(c,x,y-h,w,h,'#4e5552');for(let j=y-h;j<y;j+=9)rect(c,x,j,w,1,'#353f40');poly(c,[[x-7,y-h],[x+w/2,y-h-31],[x+w+7,y-h]],'#252e33');for(let z=x+12;z<x+w-12;z+=29){rect(c,z,y-h+16,15,22,'#202d32');rect(c,z+7,y-h+16,1,22,'#6d7569');rect(c,z,y-h+26,15,1,'#6d7569');}rect(c,x+w/2-9,y-38,18,38,'#283338');}
function tree(x,y,h){poly(c,[[x-5,y],[x-3,y-h*.7],[x-15,y-h*.83],[x-3,y-h*.73],[x+5,y-h],[x+4,y-h*.55],[x+18,y-h*.75],[x+11,y-h*.45],[x+6,y]],'#1c2b2e');for(let j=0;j<5;j++)rect(c,x-1+j%2,y-j*h/6,2,h/8,'#465450');}
if(k==='village'){for(let x=0;x<640;x+=112)house(x,257,90,54+r()*33);house(76,289,100,103);rect(c,117,131,15,55,'#56605b');poly(c,[[110,132],[125,104],[140,132]],'#263638');rect(c,122,98,5,11,'#89908a');house(300,289,110,88);for(let x=8;x<640;x+=23)rect(c,x,280,14,2,'#69726a');}
if(k==='harbor'){rect(c,0,254,640,35,'#59493b');for(let x=0;x<640;x+=21){rect(c,x,254,2,34,'#302e2d');rect(c,x+2,259,10,1,'#80705b');}for(let x of [30,110,550]){rect(c,x,226,8,66,'#282e2e');rect(c,x-2,226,12,4,'#655749');}poly(c,[[360,219],[555,219],[528,255],[386,255]],'#332e2b');rect(c,449,113,4,109,'#303a3a');poly(c,[[453,120],[453,195],[506,195]],'#81857966');house(190,289,106,82);}
if(k==='forest'){for(let j=0;j<25;j++)tree(j*29,265,80+r()*112);for(let x=0;x<640;x+=31){rect(c,x,273,18,9,'#35463d');rect(c,x+3,268,3,7,'#50624a');}rect(c,275,212,51,70,'#555f57');poly(c,[[270,213],[300,195],[331,213]],'#737c72');}
if(k==='watch'){for(let j=0;j<12;j++)tree(j*60,268,85+r()*65);rect(c,257,191,126,98,'#3b4544');for(let x of [262,370]){rect(c,x,191,7,98,'#695a47');}rect(c,248,184,144,12,'#51483c');rect(c,301,147,38,38,'#767e70');rect(c,307,154,26,21,s.island?.beacon?'#ead9a2':'#4c605d');if(s.island?.beacon){glow(c,320,165,92,'#ffecaa66');poly(c,[[320,158],[0,105],[0,218],[320,174]],'#fff0bb22');}}
if(k==='tidal'){poly(c,[[0,289],[0,235],[60,250],[115,226],[178,249],[242,241],[320,260],[400,235],[455,248],[495,160],[565,141],[640,165],[640,289]],'#3c4b4d');for(let j=0;j<130;j++)rect(c,r()*640,246+r()*40,4+r()*16,2,'#66736b');poly(c,[[454,289],[463,231],[478,195],[518,186],[551,228],[569,289]],'#111e27');if(high){grad(c,0,244,640,45,'#607e85aa','#233b4adf');for(let j=0;j<38;j++)rect(c,r()*640,247+r()*39,8+r()*23,1,'#9bafb666');}rect(c,150,222,5,67,'#6c5946');rect(c,130,220,44,25,'#95836a');}
if(k==='chapel'){for(let x of [93,225,370,500]){poly(c,[[x,174],[x,85],[x+26,48],[x+52,85],[x+52,174]],'#182c35');rect(c,x+6,91,40,77,'#526e72');rect(c,x+24,80,4,89,'#232e32');}for(let x of [85,180,340]){rect(c,x,247,85,11,'#65503e');rect(c,x+4,258,5,31,'#352f2d');rect(c,x+75,258,5,31,'#352f2d');}for(let x of [410,445,480]){rect(c,x,157,2,39,'#9b8a64');poly(c,[[x-12,216],[x-7,195],[x+8,195],[x+13,216]],'#a99564');rect(c,x-13,216,27,3,'#574c3c');}}
if(k==='house'){rect(c,95,84,160,103,'#51483b');for(let j=0;j<7;j++)rect(c,104,97+j*12,140,1,'#b3a581');rect(c,180,220,80,7,'#9b805f');rect(c,186,227,6,62,'#4d3e31');rect(c,246,227,6,62,'#4d3e31');rect(c,385,230,110,48,'#605342');rect(c,391,225,98,23,'#a0957a');}
if(k==='warehouse'){for(let x of [55,135,420,505]){rect(c,x,224,70,65,'#645440');for(let y=231;y<285;y+=13)rect(c,x+3,y,64,2,'#3e3830');rect(c,x+8,225,4,62,'#8e7757');rect(c,x+57,225,4,62,'#8e7757');}rect(c,285,240,81,49,'#48382e');rect(c,281,235,89,8,'#8b7454');rect(c,320,250,10,12,s.island?.crate?'#7ea68d':'#bfa36b');}
if(k==='cave'||k==='ruin'){grad(c,0,0,640,289,'#0e2029','#354b4a');for(let j=0;j<44;j++){let x=r()*640,y=r()*265;poly(c,[[x,y],[x+10+r()*23,y-13],[x+23,y+5]],'#223738');}for(let x=0;x<640;x+=47)poly(c,[[x,0],[x+30,0],[x+13,30+r()*80]],'#11282c');if(k==='cave'){rect(c,157,182,54,93,'#5e716b');for(let y=190;y<265;y+=12)rect(c,165,y,31,2,'#9aa68b');poly(c,[[439,289],[439,179],[480,143],[521,179],[521,289]],'#657b73');rect(c,454,186,53,103,'#182a2c');rect(c,478,222,5,45,'#b19e65');}else{poly(c,[[270,289],[290,105],[320,66],[349,105],[370,289]],'#354c49');for(let y=119;y<267;y+=12){rect(c,309,y,22,2,'#87a88b');rect(c,319,y-4,2,11,'#87a88b');}glow(c,320,177,150,'#8ebf9a44');}}
if(exterior.has(k)&&wet&&!reduce)for(let j=0;j<75;j++)rect(c,(j*89+t*100)%680-20,(j*53+t*220)%285,1,7,'#a0b7bc44');}
// Original pixel-scale environmental detailing. All coordinates remain in the 640x360 world.
function stoneArch(c,x,y,w,h,base='#354c50',edge='#627977',voidCol='#10242d'){
  const pts=[[x,y+h],[x,y+Math.round(h*.36)],[x+w*.15,y+h*.16],[x+w*.5,y],[x+w*.85,y+h*.16],[x+w,y+h*.36],[x+w,y+h]];
  poly(c,pts,base);poly(c,[[x+8,y+h],[x+8,y+h*.39],[x+w*.2,y+h*.21],[x+w*.5,y+12],[x+w*.8,y+h*.21],[x+w-8,y+h*.39],[x+w-8,y+h]],voidCol);
  for(let j=0;j<5;j++){let yy=y+h*.42+j*h*.11;rect(c,x+1,yy,7,2,edge);rect(c,x+w-8,yy,7,2,edge);}
  for(let i=0;i<5;i++){let xx=x+w*.1+i*w*.2,yy=y+Math.abs(i-2)*h*.105;rect(c,xx,yy+8,Math.max(3,w*.09),2,edge);}
}
function ironLantern(c,x,y,lit=true){rect(c,x-1,y-12,2,12,'#665a47');rect(c,x-6,y,12,3,'#222b2e');rect(c,x-5,y+3,10,15,'#352f27');rect(c,x-3,y+5,6,10,lit?'#e7c686':'#5e6158');rect(c,x-7,y+18,14,2,'#262b2c');if(lit)glow(c,x,y+10,58,'#efbb7552');}
function textureStone(c,x,y,w,h,seed){let r=rng(seed);for(let i=0;i<Math.floor(w*h/160);i++){let xx=x+r()*w,yy=y+r()*h;rect(c,xx,yy,2+Math.floor(r()*6),1,r()>.48?'#bdd0ba16':'#07171e2a');}}
function cinematicScenery(c,room,s,t,reduce){
  const k=room.style,r=rng([...room.name].reduce((a,v)=>Math.imul(a,31)+v.charCodeAt(0),11));const time=reduce?0:t;
  if(exterior.has(k)||k==='landing'){
    // Far-bank haze and moving foam, without painting over the walking surface.
    if(['coast','harbor','tidal','landing'].includes(k))for(let j=0;j<28;j++){let yy=202+j%9*7,xx=(j*83+time*(8+j%3*3))%670-30;rect(c,xx,yy,12+j%5*7,1,j%3?'#a2b9b42b':'#d4dfca55');}
    if(k==='coast'){let path=room.name.includes('Sendero');if(path){for(let j=0;j<28;j++){let x=j*24,y=264+(j*17%19);poly(c,[[x,y],[x+5,y-7],[x+16,y-4],[x+22,y]],'#51635d');rect(c,x+6,y-5,6,1,'#81918355');}for(let x of [70,230,390]){rect(c,x,249,3,38,'#776b57');rect(c,x+1,250,1,29,'#b19b73');}for(let x=70;x<390;x+=4)rect(c,x,258+Math.round(Math.sin((x-70)/25)*3),4,1,'#82725a');}else{for(let x=12;x<225;x+=17){rect(c,x,266,1,18,'#a3917044');rect(c,x+2,270,9,1,'#8e775f');}ironLantern(c,102,238,true);}}
    if(k==='forest'||k==='watch'){for(let j=0;j<12;j++){let x=j*57-15;poly(c,[[x,0],[x+44,0],[x+28,28],[x+53,48],[x+22,43],[x+13,94],[x+9,43],[x-8,53]],'#142a2dbb');}for(let j=0;j<60;j++){let x=r()*640,y=270+r()*18;rect(c,x,y,2,3+r()*8,'#71846b');rect(c,x-2,y+2,6,1,'#435f4e');}}
    if(k==='village'||k==='harbor'){for(let j=0;j<50;j++){let x=r()*640,y=273+r()*13;rect(c,x,y,4+r()*8,1,'#b1aa8d55');}for(let x of [37,600]){rect(c,x,205,4,84,'#413e34');ironLantern(c,x,209,false);}}
    if(k==='tidal')for(let j=0;j<20;j++){let x=480+r()*160,y=166+r()*90;rect(c,x,y,2+r()*10,2,'#97a79b33');}
    for(let j=0;j<10;j++){let xx=(j*77+time*3)%760-100;rect(c,xx,80+j%4*29,75+j%4*19,3,'#bbc7bd0e');}
  } else if(['sanctuary','observatory','gallery','choir','crypt','cave','ruin','cistern'].includes(k)){
    if(k==='sanctuary'){
      // A layered cathedral and engraved monolith, replacing flat geometric placeholders.
      grad(c,0,0,640,289,'#0b1720','#25414a');
      for(let x of [0,104,448,552]){stoneArch(c,x,52,88,228,'#314950','#6e8880','#112932');textureStone(c,x+2,110,7,168,x+41);textureStone(c,x+79,110,7,168,x+88);}
      stoneArch(c,190,17,260,261,'#36545a','#819d8c','#0c222e');stoneArch(c,208,35,224,242,'#4e696b','#8eaaa0','#15313b');stoneArch(c,228,55,184,222,'#293f4c','#709390','#102731');
      for(let j=0;j<22;j++){let yy=94+j*7;rect(c,238,yy,10,1,'#a1bdaf44');rect(c,392,yy,10,1,'#a1bdaf44');}
      poly(c,[[278,251],[294,97],[320,68],[346,97],[362,251]],'#31545b');poly(c,[[294,246],[304,102],[320,82],[336,102],[346,246]],'#749f99');poly(c,[[304,240],[310,105],[320,91],[330,105],[336,240]],'#b8d5b6');
      for(let j=0;j<10;j++){let y=116+j*11;rect(c,313,y,14,2,'#2d666d');rect(c,319,y-4,2,10,'#2d666d');}
      for(let j=0;j<4;j++){rect(c,266-j*8,253+j*8,108+j*16,7,'#496569');rect(c,266-j*8,253+j*8,108+j*16,1,'#97b4a1');}
      glow(c,320,165,130,'#87d8c958');for(let x of [104,536])ironLantern(c,x,196,false);
      for(let j=0;j<42;j++){let x=r()*640,y=(r()*270-time*(4+j%4)+2700)%270;rect(c,x,y,j%3===0?2:1,1,'#b8e4d255');}
    }else if(k==='gallery'){
      for(let x=12;x<640;x+=112){stoneArch(c,x,22,92,193,'#354b52','#708982','#112a36');for(let y=87;y<215;y+=24)rect(c,x+9,y,5,2,'#91a29a66');}
      for(let x of [72,550]){rect(c,x-15,240,30,49,'#46534f');rect(c,x-19,240,38,4,'#a08a60');ironLantern(c,x,215,true);}
      for(let j=0;j<32;j++){let x=150+(j*41+time*18)%350,y=225+j%7*9;rect(c,x,y,12+j%4*5,1,s.finale?.phase>=6?'#e4a0a766':'#a2c6c066');}
    }else if(k==='observatory'){
      for(let x of [45,155,425,535])stoneArch(c,x,40,65,215,'#3b5459','#768d82','#112a35');
      for(let j=0;j<56;j++){let a=j*Math.PI/28;let x=320+Math.cos(a)*104,y=145+Math.sin(a)*104;rect(c,x,y,3,3,'#a7c7b2');if(j%7===0)rect(c,x-1,y-1,5,5,'#e3cf92');}
      for(let j=0;j<10;j++)rect(c,318-j%2*4,85+j*12,4+j%3*3,2,'#e0ead0');glow(c,320,145,120,'#92d7d54a');
    }else if(k==='choir'){
      for(let x=45;x<640;x+=79){for(let j=0;j<9;j++){rect(c,x-18+j%3*2,185+j*7,6,1,'#a1afa566');rect(c,x+11-j%3*2,185+j*7,5,1,'#0c2229aa');}rect(c,x-22,255,44,3,'#657970');}
      for(let x of [20,620])ironLantern(c,x,140,true);
    }else{for(let x of [14,568]){stoneArch(c,x,38,58,250,'#2a4145','#566e66','#142930');}for(let j=0;j<65;j++){let x=r()*640,y=r()*280;rect(c,x,y,2+r()*8,1,'#a5bd9e26');}if(k==='crypt')for(let x of [130,410])ironLantern(c,x,175,true);if(k==='cistern')for(let j=0;j<20;j++)rect(c,(j*51+time*10)%640,252+j%4*7,20,1,'#91bcb144');}
  } else {
    // Brass fastenings, beams, worn masonry and warm pools of light.
    for(let x of [14,618]){rect(c,x,30,6,256,'#17272bbb');rect(c,x+1,35,1,241,'#a58c664d');for(let y=55;y<280;y+=40)rect(c,x+1,y,3,3,'#a68c65');}
    rect(c,0,30,640,4,'#84755877');rect(c,0,34,640,3,'#111c22');
    if(k!=='lamp'){for(let x of [30,600])ironLantern(c,x,96,s.powered||k==='chapel'||k==='archive');}
    if(k==='radio'){for(let j=0;j<5;j++){rect(c,263+j*16,207,5,3,'#d7c58c');rect(c,264+j*16,207,2,1,'#faf0c3');}for(let j=0;j<7;j++)rect(c,65+j*12,81,1,87,'#a6bfbc22');if(s.powered)glow(c,300,188,47,'#9ccfad55');}
    if(k==='lamp'){for(let i=0;i<11;i++){let yy=116+i*6;rect(c,298,yy,44,1,'#f1d39a88');rect(c,300,yy+1,5,2,'#8c724c');}if(s.lit){let x=320+Math.cos(time*.65)*320;poly(c,[[320,139],[x,75],[x,219],[320,166]],'#ffe0a01e');glow(c,320,150,108,'#ffe9a344');}}
    if(k==='archive'||k==='warehouse'||k==='cellar'){for(let j=0;j<34;j++){let x=r()*640,y=72+r()*196;rect(c,x,y,3+r()*7,1,'#c4ab8055');}}
    if(k==='bedroom'||k==='house'||k==='refuge'){for(let j=0;j<15;j++)rect(c,100+j*10,232+j%4,7,1,'#c5b39155');}
    if(k==='generator')for(let j=0;j<6;j++){rect(c,390+j*10,277,3,4,'#c2af7b');}
  }
  // Floor tiles and wet reflections are rendered below feet; keep item positions untouched.
}
function cinematicFloor(c,room,s,t,reduce){const outdoor=exterior.has(room.style)||room.style==='landing',wet=outdoor||['gallery','cistern','cave','sanctuary','ruin'].includes(room.style),r=rng(621+room.name.length*11);for(let y=294;y<360;y+=11){rect(c,0,y,640,1,wet?'#08192066':'#111b2166');for(let x=-15+(y%22)*2;x<640;x+=42){rect(c,x,y,1,10,'#101b2255');rect(c,x+2,y+1,28,1,'#a7a48b18');}}for(let j=0;j<130;j++){let x=r()*640,y=295+r()*61;rect(c,x,y,2+r()*9,1,r()>.5?'#9eb1a329':'#0a151d55');}if(wet)for(let j=0;j<22;j++){let y=296+j%6*5,x=(j*71+(reduce?0:t*4))%640;rect(c,x,y,10+j%4*6,1,'#8fb7af2f');}}
function cinematicActor(c,s,t,facing,moving,reduce){const x=Math.round(s.x),y=289,phase=moving&&!reduce?Math.floor(t*10)%6:0,stride=[0,3,5,0,-5,-3][phase],bob=moving&&!reduce?Math.abs(stride)>2?1:0:0,sg=facing>0?1:-1;rect(c,x-13,y-2,26,3,'#071015aa');
  // Coat, boots, gloved hands, cap, satchel and individual walking frames.
  for(let i of [-1,1]){let dx=i*4,foot=dx+i*stride;poly(c,[[x+dx-3,y-17-bob],[x+dx+3,y-17-bob],[x+foot+2,y-3],[x+foot-3,y-3]],i===sg?'#3b4b50':'#243239');rect(c,x+foot-3,y-5,7,5,'#16242b');rect(c,x+foot-3,y-5,6,1,'#6d7565');}
  poly(c,[[x-7,y-35-bob],[x+6,y-35-bob],[x+10,y-17-bob],[x+7,y-13-bob],[x-9,y-13-bob],[x-11,y-20-bob]],'#3a514e');rect(c,x-6,y-34-bob,3,18,'#6b7b68');rect(c,x-1,y-33-bob,1,18,'#172d33');for(let j=0;j<3;j++)rect(c,x+1,y-28-bob+j*5,1,1,'#c5b487');
  const hand=x+sg*(9+Math.round(stride/2));poly(c,[[x+sg*5,y-33-bob],[x+sg*9,y-32-bob],[hand+2,y-20-bob],[hand-2,y-20-bob]],'#526a60');rect(c,hand-2,y-21-bob,4,4,'#bca085');rect(c,x-sg*10-3,y-24-bob,7,8,'#786348');rect(c,x-sg*10-2,y-24-bob,6,2,'#b19a70');
  rect(c,x-5,y-44-bob,10,10,'#ba9b7d');rect(c,x-5,y-43-bob,2,9,'#836c5e');rect(c,x+sg*4,y-39-bob,2,2,'#d6b69a');rect(c,x+sg*3,y-40-bob,1,1,'#18262d');rect(c,x-7,y-45-bob,14,4,'#20343a');rect(c,x-5,y-50-bob,10,6,'#465a59');rect(c,x-4,y-50-bob,8,1,'#859388');rect(c,x-5,y-35-bob,10,2,'#a38964');
  // Master pass: lapels, stitching, cuffs and a salt-worn leather strap.
  poly(c,[[x-5,y-35-bob],[x-1,y-29-bob],[x-4,y-22-bob],[x-7,y-31-bob]],'#839183');poly(c,[[x+4,y-35-bob],[x+1,y-30-bob],[x+5,y-24-bob],[x+7,y-31-bob]],'#293e3d');for(let j=0;j<5;j++)rect(c,x-sg*4+sg*j,y-34-bob+j*2,2,2,'#907753');rect(c,x-7,y-16-bob,15,1,'#667267');rect(c,hand-2,y-22-bob,4,2,'#a19070');rect(c,x-4,y-48-bob,8,1,'#687975');rect(c,x+sg*3,y-36-bob,2,1,'#7a594e');
  if(s.presence?.lantern&&!s.presence.finished){rect(c,hand-4,y-17-bob,8,10,'#796347');rect(c,hand-2,y-15-bob,4,6,'#f7d294');glow(c,hand,y-13-bob,25,'#f7d29455');}
}
function cinematicEdges(c){let a=c.createLinearGradient(0,0,0,55);a.addColorStop(0,'#07101766');a.addColorStop(1,'#07101700');rect(c,0,0,640,55,a);let b=c.createLinearGradient(0,360,0,315);b.addColorStop(0,'#07101788');b.addColorStop(1,'#07101700');rect(c,0,315,640,45,b);}

export function render(c,room,s,t,facing,moving,reduce,motion=null){const paintedScene=!!pixelSceneImage(s);let r=rng([...room.name].reduce((a,v)=>a+v.charCodeAt(0),0)),coast=exterior.has(room.style);if(!rebornBackdrop(c,room,s,t,reduce,motion)){if(coast){grad(c,0,0,640,360,s.night&&!s.island?'#101b31':'#344b59','#607177');for(let i=0;i<15;i++)rect(c,r()*640,32+r()*120,50+r()*180,3+r()*8,'#aab4af16');poly(c,[[0,190],[55,151],[98,173],[160,137],[215,165],[280,148],[350,182],[440,151],[525,180],[640,147],[640,260],[0,260]],'#344953');grad(c,0,194,640,106,'#304b59','#182d39');for(let i=0;i<180;i++)rect(c,r()*640,195+r()*94,5+r()*34,1,r()>.7?'#71878c55':'#172a3555');if(room.style==='coast'&&room.name.includes('Sendero')){poly(c,[[0,290],[0,253],[100,247],[185,267],[310,247],[470,251],[640,215],[640,290]],'#27383a');tower(c,548,247,.88,s.lit);}else if(room.style==='coast'){rect(c,0,265,231,20,'#53463e');for(let x=10;x<230;x+=35){rect(c,x,265,3,24,'#292d2d');rect(c,x,285,7,30,'#313b3d');}tower(c,539,211,.45,s.lit);poly(c,[[510,213],[550,200],[600,215],[640,204],[640,250],[510,250]],'#27363b');}if(!reduce&&room.style==='coast')for(let i=0;i<75;i++)rect(c,(i*89+t*100)%680-20,(i*53+t*220)%285,1,7,'#a0b7bc44');}else{grad(c,0,0,640,360,'#151e27','#394046');for(let y=30;y<290;y+=16)for(let x=-16+(y%32?12:0);x<640;x+=32){rect(c,x,y,31,15,['#303c43','#354149','#38434a','#2e3940'][Math.floor(r()*4)]);rect(c,x+2,y+2,20,1,'#455057');}for(let x of [25,610]){rect(c,x,0,10,290,'#22292e');rect(c,x+2,0,2,290,'#5b5148');}rect(c,0,20,640,10,'#202931');rect(c,0,27,640,2,'#62605a');if(room.style==='radio'||room.style==='interior'){rect(c,62,70,94,105,'#171f27');grad(c,67,75,84,95,'#2d495b','#52636a');rect(c,107,75,3,95,'#1d2931');rect(c,67,120,84,3,'#1d2931');rect(c,57,175,104,5,'#62594c');}if(room.style==='radio'){rect(c,242,217,112,72,'#382d29');rect(c,235,213,128,7,'#785d43');rect(c,268,175,64,37,'#1d2629');rect(c,274,181,52,15,'#657769');rect(c,278,185,44,2,'#c1c497');for(let i=0;i<7;i++)rect(c,277+i*7,199,3,6,'#b4976d');rect(c,296,151,2,24,'#8e9287');}if(room.style==='generator'){rect(c,379,222,84,64,'#252d2d');rect(c,386,228,70,50,'#53605a');for(let x=390;x<447;x+=7)rect(c,x,234,3,34,'#222e31');rect(c,401,211,37,11,'#74654f');rect(c,450,239,5,5,s.powered?'#8fd2a1':'#a44b43');rect(c,90,183,120,9,'#64503f');rect(c,96,192,5,97,'#43372e');rect(c,198,192,5,97,'#43372e');}if(room.style==='interior')for(let i=0;i<10;i++)rect(c,450+i*8,278-i*14,71-i*3,5,'#6c6254');if(room.style==='lamp'){rect(c,104,38,432,156,'#152630');grad(c,109,43,422,146,'#182c42','#566c75');for(let x=110;x<537;x+=84)rect(c,x,38,5,156,'#222d32');rect(c,104,113,432,4,'#29343b');rect(c,276,198,88,91,'#3b3e39');rect(c,284,190,72,8,'#968365');rect(c,294,110,52,80,'#8b8064');rect(c,300,116,40,67,s.lit?'#d8bd83':'#545f5b');for(let y=119;y<183;y+=9)rect(c,299,y,42,2,'#9b8c6b');poly(c,[[286,110],[320,91],[354,110]],'#514c40');if(s.lit){glow(c,320,150,180,'#ffe1a36e');poly(c,[[340,135],[640,72],[640,214],[340,165]],'#ffe0a025');}}if(room.style==='interior'){for(let x of [75,285,380]){rect(c,x-25,148,50,141,'#171c22');rect(c,x-21,152,42,137,'#55483b');for(let y=158;y<286;y+=21)rect(c,x-19,y,38,2,'#352f2d');rect(c,x+12,221,4,4,'#c8a572');rect(c,x-16,141,32,8,'#82715a');}}if(room.style==='bedroom'){rect(c,95,232,180,51,'#443832');rect(c,99,221,170,35,'#9b8b73');rect(c,100,221,45,21,'#c4b8a0');rect(c,145,228,123,27,'#44565b');rect(c,95,211,8,78,'#6c5340');rect(c,269,238,8,51,'#6c5340');rect(c,410,96,60,106,'#705a43');grad(c,416,102,48,94,'#50676e','#263a40');rect(c,420,108,3,80,'#8e9b9855');if(s.night?.events.knock&&!s.night.events.seen){rect(c,435,122,12,16,'#111a22');poly(c,[[431,138],[451,138],[458,193],[425,193]],'#111a22');rect(c,438,129,2,1,'#a5b9ab');}}if(room.style==='kitchen'){rect(c,65,215,240,74,'#4e4236');rect(c,60,211,250,6,'#a18b68');for(let x=76;x<285;x+=52){rect(c,x,222,45,60,'#655342');rect(c,x+32,248,5,3,'#c2a478');}rect(c,146,193,38,18,'#283136');rect(c,153,187,23,6,'#383f42');rect(c,185,196,10,5,'#4e5658');rect(c,382,235,83,54,'#504134');rect(c,377,229,93,7,'#8c7355');}if(room.style==='cellar'){for(let x of [82,230,478]){rect(c,x,181,70,108,'#342c29');for(let y=187;y<280;y+=28){rect(c,x+3,y,64,5,'#705c47');for(let j=0;j<3;j++)rect(c,x+8+j*19,y-15,12,14,'#5d655b');}}for(let x of [320,350]){rect(c,x,25,11,190,'#53605e');rect(c,x+2,25,2,190,'#82908a');}rect(c,313,213,55,7,'#444a46');}glow(c,210,120,150,s.powered?'#e9b86b48':'#aa80552a');}if(room.style!=='coast')islandArt(c,room,s,t,r,reduce);if(s.ghost&&room.style==='radio'&&s.ghost.decision==='reply'&&!s.ghost.finished){glow(c,300,160,50,'#bd715a39');for(let j=0;j<3;j++)rect(c,283+j*15,152,5,3,'#cf796c');}if(s.ghost?.finished&&room.style==='lamp'){for(let j=0;j<11;j++){let h=12+(j*17%41);rect(c,115+j*36,166-h,18,h,'#223742aa');rect(c,121+j*36,168-h,3,4,'#a8c5bd88');}}if(['crypt','cistern','refuge'].includes(room.style)){let k=room.style;grad(c,0,0,640,289,k==='crypt'?'#111a22':k==='cistern'?'#0c2229':'#202324',k==='crypt'?'#34413e':k==='cistern'?'#314b50':'#453b32');for(let j=0;j<20;j++){let xx=j*34;rect(c,xx,20,3,269,'#101d2277');if(k==='crypt'){poly(c,[[xx,220],[xx+12,184],[xx+24,220],[xx+24,289],[xx,289]],'#414a43');rect(c,xx+9,215,5,45,'#646c56');}else if(k==='cistern'){rect(c,xx,228+j%3*8,26,2,'#759c9a55');}else{rect(c,xx,72,29,170,'#514638');rect(c,xx+2,74,2,165,'#79614b');}}if(k==='cistern'){rect(c,282,150,66,139,'#0a1c24');rect(c,278,145,74,7,'#6c7771');}if(k==='refuge'){rect(c,476,70,100,150,'#6b5440');grad(c,482,76,88,138,'#45585b','#1d2b30');rect(c,525,78,2,134,'#91a7a455');}for(let item of room.items)if(item.id.endsWith('Seal')){rect(c,item.x-15,240,30,49,'#55635b');rect(c,item.x-5,247,10,13,'#b3b48b');glow(c,item.x,250,27,'#c7cf8655');}}if(['archive','gallery','choir','observatory','sanctuary','landing'].includes(room.style)){let k=room.style,f=s.finale,danger=f&&f.phase>=6&&((f.stage===1&&k==='gallery')||(f.stage===2&&k==='choir'));grad(c,0,0,640,289,'#0b1722',k==='archive'?'#514739':k==='sanctuary'?'#334d56':'#203d49');for(let j=0;j<90;j++){let x=r()*640,y=r()*285;rect(c,x,y,8+r()*24,1,'#789e9c22');}if(k==='archive'){for(let x of [48,190,340,505]){rect(c,x,64,100,221,'#302d2b');for(let y=85;y<280;y+=39){rect(c,x,y,100,4,'#9b7952');for(let j=0;j<9;j++)rect(c,x+4+j*10,y-23,7,23,['#5a4940','#65756a','#8e765a'][j%3]);}}}else if(k==='gallery'){for(let x=28;x<640;x+=112){poly(c,[[x,289],[x,55],[x+40,19],[x+72,55],[x+72,289]],'#183039');rect(c,x+8,55,7,232,'#496061');}rect(c,150,219,350,70,danger?'#5c596a':'#1c343e');for(let j=0;j<15;j++)rect(c,150+(j*27+(reduce?0:t*27))%340,227+j%5*11,21,2,danger?'#c16e6f':'#729eaa');for(let x of [72,550])glow(c,x,232,72,'#ebc87844');}else if(k==='choir'){for(let x=45;x<640;x+=79){poly(c,[[x-23,258],[x-19,117],[x,79],[x+22,117],[x+25,258]],'#394b52');rect(c,x-10,134,20,7,'#121e27');rect(c,x-13,164,26,danger?25:4,'#0a1119');if(danger)glow(c,x,180,48,'#bb597a44');}}else if(k==='observatory'){for(let j=0;j<32;j++)rect(c,40+r()*560,12+r()*160,2,2,'#b2d8d1');poly(c,[[320,45],[395,145],[320,245],[245,145]],'#719aab');poly(c,[[320,54],[320,235],[253,145]],'#b1ccbb');glow(c,320,145,145,'#80cbd04c');}else if(k==='sanctuary'){for(let x of [80,160,480,560]){rect(c,x,30,18,259,'#41585c');rect(c,x-5,24,28,8,'#748b83');}poly(c,[[220,258],[248,100],[320,25],[392,100],[420,258]],'#142a35');poly(c,[[255,258],[274,115],[320,60],[366,115],[385,258]],'#41636c');glow(c,320,152,145,'#81b5be55');rect(c,313,107,14,100,'#b0c1a8');}else{grad(c,0,125,640,164,'#1c424b','#122c37');for(let j=0;j<35;j++)rect(c,r()*640,140+r()*130,12+r()*45,2,'#759caa44');poly(c,[[65,253],[202,253],[175,278],[91,278]],'#6f5842');rect(c,132,165,4,88,'#9d8761');poly(c,[[137,168],[137,238],[187,238]],'#697c79');}if(danger){rect(c,0,0,640,289,'#a7344a22');glow(c,320,70,100,'#ac445c55');}}cinematicScenery(c,room,s,t,reduce);if(room.director)directorArt(c,room,s,t,reduce);rect(c,0,289,640,71,coast?'#1c292e':'#242c32');for(let x=0;x<640;x+=16){rect(c,x,289,15,3,coast?'#4b5651':'#6a5343');rect(c,x+r()*10,298+r()*50,5+r()*12,2,coast?'#334247':'#3e3836');}cinematicFloor(c,room,s,t,reduce);}if(paintedScene)drawSceneProps(c,room,s);else for(const item of room.items){if(item.ghostOnly&&!s.ghost||item.presenceOnly&&!s.presence||item.directorOnly&&!s.ghost)continue;if(s.items.includes(item.id)||['radio','lamp','generator','stairs','bedDoor','kitchenDoor','cellarDoor','bed','meal','mirror','chapelDoor','houseDoor','warehouseDoor','bells','crate','beacon','sluice','caveGate'].includes(item.id)||(item.id==='cloth'&&s.night?.events.cleaned)||(item.id==='spare'&&s.night?.events.repaired)||(item.id==='reserve'&&s.night?.events.refueled))continue;let x=item.x;if(['letter','rules','journal','log','parish','chart','manifest','voices','watchlog','carving','threshold','coil','codebook','stationlog','lenslog','wardenClue','listenerClue','mimicClue'].includes(item.id)){rect(c,x-7,274,14,9,'#bdad85');rect(c,x-5,276,10,1,'#665846');}else{rect(c,x-6,265,12,18,['oil','reserve'].includes(item.id)?'#777956':item.id==='cloth'?'#bdb8a8':'#a39975');rect(c,x-3,262,6,3,'#b0a38b');}if(!s.notes.includes(item.id))glow(c,x,276,15,'#e8c18035');}if(s.night&&!s.island&&s.night.dark>0)rect(c,0,0,640,paintedScene?360:289,`rgba(4,9,16,${Math.min(.48,s.night.dark/300)})`);if(s.presence){let p=s.presence;if(p.lantern){const foot=sceneProjection(s.room,s.x,paintedScene),d=facing<0?-1:1,k=foot.scale,x=foot.x,y=foot.y-35*k;glow(c,x,y,115*k,'#e7bc6c65');poly(c,[[x+d*16*k,y],[x+d*152*k,y-51*k],[x+d*152*k,y+29*k]],'#f7dca522');}if(['crypt','cistern','refuge'][p.stage-1]===s.room&&!p.finished){drawPresenceCreature(c,s,t,reduce);}if(p.clarity<85){rect(c,0,0,640,289,`rgba(24,7,24,${(100-p.clarity)/220})`);if(!reduce)for(let j=0;j<6;j++)rect(c,(j*113+Math.floor(t*13)*17)%640,(j*53+Math.floor(t*8)*3)%270,35,2,'#9b748144');}}if(!pixelActor(c,s,t,facing,moving,reduce,motion)&&!rebornActor(c,s,t,facing,moving,reduce,motion))cinematicActor(c,s,t,facing,moving,reduce);if(paintedScene){drawSceneForeground(c,s,motion);if(!motion?.visual&&!motion?.gesture)drawSceneHotspots(c,room,s,motion?.depth??0);}cinematicEdges(c);}

function directorArt(c,room,s,t,reduce){const k=room.style.slice(3),seed=[...k].reduce((v,ch)=>v+ch.charCodeAt(0),0),r=rng(seed),palette={customs:['#534b3e','#a18d67'],quarantine:['#3f5554','#9cad99'],wreck:['#304a54','#8ba4a7'],school:['#52463d','#ad8960'],classroom:['#494440','#a0977b'],attic:['#4b3b38','#9b7866'],signalhut:['#405052','#98a9a0'],cliff:['#303c50','#8792ac'],signalvault:['#324b45','#a3ac77'],workshop:['#544a39','#b39b74'],darkroom:['#482c36','#b56567'],memorial:['#394751','#93a7aa']}[k];if(!palette)return;const [base,trim]=palette;grad(c,0,30,640,259,'#111a24',base);for(let i=0;i<180;i++)rect(c,r()*640,35+r()*250,2+r()*13,1,'#b4b8ac18');for(let x of [30,600]){rect(c,x,34,14,255,base);rect(c,x+3,34,3,255,trim);}for(let x of [112,320,528]){rect(c,x-36,65,72,109,'#101d25');rect(c,x-32,69,64,100,base);rect(c,x-1,69,3,100,trim);rect(c,x-32,112,64,3,trim);glow(c,x,125,65,trim+'22');}
 if(['customs','school','classroom','signalhut','workshop','darkroom'].includes(k)){for(let x of [105,310,505]){rect(c,x-52,213,104,7,trim);rect(c,x-47,220,7,69,base);rect(c,x+40,220,7,69,base);for(let j=0;j<4;j++){rect(c,x-42+j*19,194-j%2*4,15,19+j%2*4,j%2?trim:'#222e32');rect(c,x-40+j*19,197,10,2,'#d0c4a4');}}if(k==='darkroom')glow(c,320,115,180,'#b832494b');if(k==='classroom'){rect(c,208,65,224,91,'#152c2c');rect(c,213,70,214,80,'#32473e');for(let j=0;j<7;j++)rect(c,225+j*25,96+j%2*15,14,2,'#a8b7a3');}}
 else if(['wreck','cliff'].includes(k)){grad(c,0,170,640,119,'#315565','#152d3a');for(let j=0;j<90;j++)rect(c,(r()*640+(reduce?0:t*12))%640,175+r()*109,9+r()*31,2,'#82a8b544');for(let x=45;x<640;x+=85)poly(c,[[x-30,289],[x-8,207-r()*35],[x+22,194],[x+40,289]],base);if(k==='wreck'){poly(c,[[100,228],[480,228],[430,283],[155,283]],'#55493e');rect(c,285,58,8,173,trim);poly(c,[[295,65],[295,201],[450,201]],'#83908b55');}}
 else{for(let x of [95,240,400,545]){rect(c,x-42,154,84,135,'#202a30');rect(c,x-38,160,76,125,base);for(let y=175;y<285;y+=30){rect(c,x-38,y,76,4,trim);for(let j=0;j<5;j++)rect(c,x-34+j*14,y-14,10,14,j%2?trim:'#344349');}}if(k==='quarantine'){for(let x of [170,425]){rect(c,x-70,235,140,26,trim);rect(c,x-70,261,8,28,base);rect(c,x+62,261,8,28,base);}}if(k==='memorial'){poly(c,[[280,289],[295,109],[320,82],[345,109],[360,289]],'#202e36');glow(c,320,156,100,'#b3c9c655');}}
 const h=room.hazard,d=s.directorEncounter;if(h&&d){let danger=d.phase>=({surge:7,echo:6,watcher:8}[h]);if(h==='surge'){rect(c,145,250,350,39,danger?'#773e54':'#274c59');for(let j=0;j<15;j++)rect(c,150+(j*27+(reduce?0:t*25))%340,253+j%4*8,18,2,danger?'#e7a1a1':'#719f9f');}if(h==='echo'){for(let x=90;x<640;x+=110){poly(c,[[x-18,238],[x-14,135],[x,110],[x+14,135],[x+18,238]],'#19252c');rect(c,x-7,145,14,danger?17:2,danger?'#a56b76':'#465456');}}if(h==='watcher'){let x=100+Math.max(0,d.phase-8)*88;rect(c,300,43,40,25,'#22282f');rect(c,312,51,16,6,danger?'#d78479':'#758d8f');if(danger)poly(c,[[320,65],[x,289],[x+100,289]],'#d77b6c66');}if(danger){rect(c,0,30,640,8,'#a24e55');glow(c,320,60,90,'#ac445c55');}else rect(c,0,30,640,4,'#86b6a4');}}


// REBORN: authored scene illustrations. SVG is decoded once per room and
// composited behind the original interactable items, hazards and player.
// No external network, no changed world coordinates, no new save fields.
const REBORN_DEFS = '<defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#122434"/><stop offset=".58" stop-color="#455b66"/><stop offset="1" stop-color="#b39a79"/></linearGradient><linearGradient id="sea" x2="0" y2="1"><stop stop-color="#506570"/><stop offset="1" stop-color="#101d2a"/></linearGradient><linearGradient id="stone" x2="1" y2="1"><stop stop-color="#53615d"/><stop offset=".5" stop-color="#273b3c"/><stop offset="1" stop-color="#121e25"/></linearGradient><linearGradient id="wood" x2="0" y2="1"><stop stop-color="#857356"/><stop offset=".28" stop-color="#594b39"/><stop offset="1" stop-color="#211e20"/></linearGradient><linearGradient id="metal" x2="1" y2="1"><stop stop-color="#98a499"/><stop offset=".3" stop-color="#364a4c"/><stop offset=".65" stop-color="#627271"/><stop offset="1" stop-color="#18242b"/></linearGradient><linearGradient id="brass" x2="1" y2="1"><stop stop-color="#e9cb8b"/><stop offset=".45" stop-color="#9d7648"/><stop offset="1" stop-color="#483c30"/></linearGradient><radialGradient id="amber"><stop stop-color="#f8d69c" stop-opacity=".45"/><stop offset="1" stop-color="#d3944c" stop-opacity="0"/></radialGradient><radialGradient id="vignette"><stop offset=".44" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#07111a" stop-opacity=".72"/></radialGradient><pattern id="brick" width="70" height="32" patternUnits="userSpaceOnUse"><path d="M1 1H68V14H1ZM-34 17H33V30H-34ZM36 17H103V30H36Z" fill="url(#stone)" stroke="#17282d" stroke-width="1"/><path d="M3 3H66M38 19H68" stroke="#71817b" stroke-opacity=".27"/><path d="M8 8l17 1m16 15 21-1" stroke="#9fac9b" stroke-opacity=".1"/></pattern><pattern id="plank" width="57" height="17" patternUnits="userSpaceOnUse"><path d="M0 0H57V16H0Z" fill="url(#wood)" stroke="#201e20"/><path d="M2 4Q15 1 32 5T55 4M4 12Q20 9 44 12" fill="none" stroke="#b09a70" stroke-opacity=".23"/><circle cx="5" cy="8" r="1" fill="#171c1e"/><circle cx="52" cy="8" r="1" fill="#171c1e"/></pattern><filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".67" numOctaves="3" seed="23" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter><pattern id="grate" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 0L6 6M6 0L0 6" stroke="#171e21" stroke-width="1.5"/></pattern></defs>';
const RPath=(d,fill,stroke='#18262a',width=1)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+width+'" stroke-linejoin="round"/>';
const RRect=(x,y,w,h,fill,stroke='none',rx=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rx+'" fill="'+fill+'" stroke="'+stroke+'"/>';
const REll=(x,y,rx,ry,fill,stroke='none')=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+fill+'" stroke="'+stroke+'"/>';
const RLine=(d,col,w=1)=>RPath(d,'none',col,w);
const RGroup=(x,y,body,scale=1)=>'<g transform="translate('+x+' '+y+') scale('+scale+')">'+body+'</g>';
const RRepeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
function rebornTower(){
 return RPath('M-25 0L-16 -155H16L25 0Z','url(#stone)','#121d25',2)+RRepeat(10,i=>RLine('M-18 '+(-145+i*14)+'H18','#8b9b8c55'))+RPath('M-27 -155H27L22 -163H-22Z','url(#brass)')+RRect(-20,-191,40,28,'#b5a477','#14232b')+RRepeat(5,i=>RRect(-19+i*9,-191,2,28,'#20313a'))+RPath('M-26 -191L0 -211L26 -191Z','#23343f')+RLine('M0 -211V-219','#263b42',2)+RRect(-7,-23,14,23,'#17242b','#9e9980')+RRect(-5,-87,10,19,'#192a35','#78877d')+REll(0,-176,63,52,'#172a3000');
}
function rebornCoast(path){
 let out=RRect(0,0,640,360,'url(#sky)')+REll(116,90,160,20,'#a4aaa01c')+REll(430,125,225,19,'#cbc2a626')+
 RPath('M0 174L39 164 82 130 106 150 137 147 181 121 213 143 242 139 279 167 316 144 357 162 390 136 448 155 490 117 531 145 576 131 640 162V230H0Z','#3c535f','#435963')+
 RPath('M0 189L69 170 128 193 197 158 250 189 326 172 384 191 462 163 529 183 640 159V230H0Z','#253f4c')+
 RRect(0,187,640,135,'url(#sea)');
 out+=RRepeat(24,i=>{let y=193+i*4.5,x=(i*83)%280;return RLine('M'+x+' '+y+'q45 -3 87 0t94 0t106 1','#9eafa5'+(i%4===0?'88':'30'),i%4===0?1.5:.7)});
 const rock='M0 294L0 259 36 246 69 255 110 229 144 231 171 207 204 222 229 239 270 250 315 230 352 225 401 239 433 218 469 213 503 186 547 186 575 213 640 202V360H0Z';
 if(path){
 out+=RPath(rock,'url(#stone)','#16252b',2)+RGroup(537,217,rebornTower(),.72)+RRepeat(12,i=>RPath('M'+(i*59-22)+' 272l17 -32 23 -4 13 22 -15 30Z',i%2?'#314748':'#415550'))+RPath('M0 287L135 265 241 282 359 265 465 248 640 242V315H0Z','#7d7762','#3b4441',2)+RRepeat(37,i=>{let x=(i*67)%640,y=285+(i*19)%45;return RPath('M'+x+' '+y+'l8 -3 12 3 6 6 -19 2Z',i%3?'#5c6055':'#9b8e72','#354540')})+
 RRepeat(13,i=>{let x=i*52+12;return RLine('M'+x+' 266v-32m-10 14 10 5 13 -15m-3 15 10 -8','#344946',2)});
 }else{
 out+=RPath('M432 233L456 209 486 212 512 187 552 181 585 211 640 202V270L585 249 548 258 516 239 477 247Z','url(#stone)')+RGroup(545,215,rebornTower(),.45)+RPath('M18 248L101 243 144 258 118 278 38 273Z','url(#wood)','#181f24',2)+RLine('M40 251L107 248 131 258 107 267 44 267 40 251','#ad9670',2)+RLine('M81 242V181L111 241Z','#37484c',2)+RPath('M82 187L82 240H46Z','#898e81')+RPath('M0 275H640V360H0Z','url(#plank)','#252c2d',2)+RRepeat(7,i=>RGroup(i*98+13,273,RRect(-7,-40,14,63,'url(#wood)','#131d23',2)+RLine('M-10 -25Q0 -30 10 -25M-10 -22Q0 -17 10 -22','#b7a481',2)))+RLine('M13 242Q62 259 111 242T209 242T307 242T405 242T503 242T601 242','#6b604b',4);
 out+=RPath('M25 285Q45 265 68 285T106 289Q79 304 55 289T25 285Z','none','#ac9875',2);
 }
 return out;
}
function rebornWindow(x,y,w,h){
 return RGroup(x,y,RPath('M-6 '+(h+8)+'V0Q'+w/2+' -38 '+(w+6)+' 0V'+(h+8)+'Z','#151f25','#879186',3)+RRect(0,0,w,h,'url(#sky)','#29363a')+RPath('M0 '+(h*.65)+'l'+w*.25+' -14 '+w*.3+' 12 '+w*.45+' -10V'+h+'H0Z','#354f58')+RLine('M'+w/2+' 0V'+h+'M0 '+h*.55+'H'+w,'#17262d',5)+RRepeat(12,i=>RLine('M'+((i*17)%w)+' '+((i*23)%h)+'l-4 18','#b9cecc55'))+RRect(-9,h,w+18,7,'url(#wood)','#1c2528'));
}
function rebornDoor(x){
 return RGroup(x,0,RPath('M-31 288V144Q0 112 31 144V288Z','#1b292d','#8b846b',5)+RPath('M-24 288V151Q0 129 24 151V288Z','url(#plank)','#171f24',2)+RLine('M-20 177H20M-20 232H20M-20 269H20','#261e1d',3)+RRect(11,222,7,12,'url(#brass)','#3e3125',1)+REll(14,226,2,2,'#ead1a0'));
}
function rebornLamp(x,y){
 return RGroup(x,y,REll(0,10,108,102,'url(#amber)')+RLine('M0 -25V-9M-14 -7H14L11 19H-11Z','#695c45',3)+RRect(-9,-5,18,23,'#e1c185','#3b3127',3)+RLine('M-7 -5V19M7 -5V19M-13 22H13','#40362a',2));
}
function rebornInterior(id){
 let out=RRect(0,0,640,360,'#26393d')+RRect(0,18,640,270,'url(#brick)')+RRect(0,0,640,25,'url(#wood)')+RRect(0,282,640,78,'url(#plank)')+RRepeat(5,i=>RPath('M'+(i*160-30)+' 289L'+(i*190-65)+' 360H'+(i*190-61)+'L'+(i*160-26)+' 289Z','#161d21'))+RRect(0,278,640,7,'url(#wood)')+RRepeat(3,i=>RRect(8+i*311,0,8,282,'url(#metal)','#16262a'));
 if(id==='hall'){
 out+=rebornDoor(75)+rebornDoor(285)+rebornDoor(380)+rebornWindow(140,67,82,91)+rebornLamp(235,78)+RRect(147,179,73,55,'url(#wood)','#171f20',2)+RRect(153,185,61,43,'#c7b589','#736145')+RRepeat(5,i=>RLine('M161 '+(192+i*6)+'h42','#675e49'))+
 RPath('M441 288L441 270 603 69 637 69 637 100 486 288Z','url(#wood)','#151d23',3)+RRepeat(11,i=>RPath('M'+(442+i*15)+' '+(270-i*18)+'h44v8h-44Z','url(#metal)','#172227'))+RLine('M453 241L609 42M464 250L620 51','#9d8b63',4)+RRepeat(7,i=>RLine('M'+(460+i*22)+' '+(235-i*28)+'v-30','#4b4d43',2))+REll(184,51,13,13,'#b9a17c','#292e2d')+RLine('M184 43v8l5 2','#252c2a',2);
 } else if(id==='store'){
 out+=RLine('M44 0V100Q44 120 65 120H399V220','#111e24',20)+RLine('M44 0V100Q44 120 65 120H399V220','#6a7972',12)+RRepeat(8,i=>RRect(66+i*41,113,5,14,'url(#brass)','#17262a'))+
 RRect(42,172,244,10,'url(#wood)','#192126')+RRepeat(3,i=>RRect(46+i*103,182,8,106,'url(#wood)'))+RRepeat(5,i=>RGroup(62+i*41,154,RRect(0,0,31,17,'url(#metal)','#1c282b',2)+RLine('M4 4H26','#b2b69a')))+rebornLamp(195,68)+RRect(350,214,152,74,'url(#metal)','#15252c',7)+RRect(360,226,103,50,'url(#grate)','#80918a',4)+REll(491,244,32,39,'url(#metal)','#172329')+REll(491,244,22,28,'#253537','#9aa89b')+REll(491,244,8,10,'url(#brass)','#1a282b')+RRepeat(8,i=>RLine('M491 244l'+Math.round(Math.cos(i*Math.PI/4)*21)+' '+Math.round(Math.sin(i*Math.PI/4)*25),'#8e9b90',2))+
 RRect(388,174,75,43,'url(#brass)','#17252b',4)+RRepeat(3,i=>RGroup(402+i*21,190,REll(0,0,8,8,'#d7cba8','#34392f')+RLine('M0 0l3 -4','#703d37',1.5)))+RRect(409,201,40,8,'#17272a')+RLine('M380 214v-25h-27v-52','#8a7959',8)+RRect(398,280,86,8,'#18262c');
 }else{
 out+=rebornWindow(64,58,112,119)+rebornLamp(211,74)+RRect(231,210,171,10,'url(#wood)','#171e22')+RRect(242,220,10,68,'url(#wood)')+RRect(381,220,10,68,'url(#wood)')+
 RRect(256,165,99,46,'url(#wood)','#151d21',5)+RRect(264,172,83,32,'url(#brass)','#372f28',3)+RRect(270,175,71,13,'#213e39','#b6ad85',1)+RRepeat(15,i=>RLine('M'+(273+i*4.5)+' 177v'+(i%3?4:8),'#b2c4ac'))+RRepeat(4,i=>RGroup(276+i*19,196,REll(0,0,5,5,'#272d2e','#d1b682')+RLine('M0 -4v3','#c6b997')))+RLine('M304 166V124L347 105','#8e9a8b',2)+RRect(418,92,155,146,'url(#wood)','#1d2527',3)+RRect(426,100,139,130,'#a89774','#756044')+RPath('M431 192L459 180 480 185 502 132 523 143 548 113M433 155l129 29M449 106v117M520 106v117','none','#58675b',1.5)+REll(478,150,22,22,'none','#745a3e')+RLine('M478 128v44M456 150h44','#745a3e')+RRepeat(4,i=>RRect(425+i*35,246,27,42,'url(#plank)','#2b2626',1))+
 RRect(78,203,110,7,'url(#wood)')+RRepeat(5,i=>RRect(80+i*20,180-i%2*4,16,23+i%2*4,['#575d50','#774d43','#5b6969'][i%3],'#30332d'));
 }
 return out;
}
export function rebornIllustration(id){
 if(!REBORN_ROOMS.includes(id))return null;
 const scenery=id==='dock'||id==='path'?rebornCoast(id==='path'):['hall','store','radio'].includes(id)?rebornInterior(id):REBORN_ROOMS.indexOf(id)<19?rebornNewScene(id):rebornLateScene(id);
 return '<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360" viewBox="0 0 640 360">'+REBORN_DEFS+scenery+'<rect width="640" height="360" filter="url(#grain)" opacity=".075"/><rect width="640" height="360" fill="url(#vignette)"/></svg>';
}
const rebornImages=new Map();
export function rebornBackdrop(c,room,s,t,reduce,motion=null){
 const id=s.room;
 if(!REBORN_ROOMS.includes(id)||typeof Image==='undefined'||typeof c.drawImage!=='function')return false;
 const painted=pixelBackdrop(c,s);
 if(!painted){
 if(!rebornImages.has(id)){
  if(rebornImages.size>=12){const oldest=rebornImages.keys().next().value;rebornImages.delete(oldest);RAS.delete(oldest);}
  const image=new Image();
  image.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(rebornIllustration(id));
  rebornImages.set(id,image);
 }
 const image=rebornImages.get(id);
 rebornImages.delete(id);rebornImages.set(id,image);
 if(!image.complete||!image.naturalWidth)return false;
 c.drawImage(rebornRaster(id,image),0,0,640,360);
 }
 if(id==='store') {const x=painted?443:447,y=painted?175:202;rect(c,x,y,4,4,s.powered?'#a1e4ae':'#c15e4e');if(s.powered)glow(c,x+2,y+2,18,'#9bdbb64d');}
 if(id==='radio'&&s.powered){if(painted){glow(c,267,108,32,'#d7ad6855');rect(c,266,108,3,2,'#efe0a5');}else{glow(c,305,181,38,'#b9d1a74a');rect(c,272,185,65,1,'#b2d8ab');}}if(id==='radio'&&s.ghost?.decision==='reply'&&!s.ghost.finished){glow(c,300,160,50,'#bd715a39');for(let j=0;j<3;j++)rect(c,283+j*15,152,5,3,'#cf796c');}
 rebornSceneEffects(c,id,s,t,reduce,painted);rebornLateEffects(c,room,s,t,reduce);if(painted)drawLivingScene(c,s,t,reduce,motion);
 if(id==='dock'||id==='path'){
  if(s.lit&&!painted)glow(c,id==='dock'?545:537,id==='dock'?136:90,66,'#eed3a342');
  if(!reduce){for(let j=0;j<40;j++){let x=(j*97+t*75)%690-25,y=(j*59+t*190)%273;rect(c,x,y,1,7,'#c3d5d52d');}for(let j=0;j<18;j++){let x=(j*71+t*7)%640,y=194+j%6*7;rect(c,x,y,15+j%3*8,1,'#b4d3cc36');}}
 }
 return true;
}

const rebornActorImages=new Map();
export function rebornActorFrame(frame){
 const n=((frame%12)+12)%12,a=Math.sin(n*Math.PI/6),b=Math.cos(n*Math.PI/6),lift=Math.max(0,b),step=Math.round(a*8),bob=Math.round(Math.abs(a)*1.5);
 const leg=(x,delta,raise,dark)=>RPath('M'+(x-3)+' 43L'+(x+3)+' 43 '+(x+delta*.55+3)+' 53 '+(x+delta+4)+' '+(65-raise)+' '+(x+delta-3)+' '+(65-raise)+' '+(x+delta*.4-3)+' 54Z',dark?'#263536':'#52615b','#16272d')+RPath('M'+(x+delta-4)+' '+(61-raise)+'h8l4 4v3h-13Z',dark?'#17252b':'#303b3b','#111b21');
 const arm=(delta,dark)=>RPath('M'+(30+delta*.3)+' 29q5 1 4 7l'+delta+' 10 -5 4 -8 -12 -3 -7Z',dark?'#344642':'#67766b','#263833')+RPath('M'+(29+delta)+' 44l4 1 2 4 -5 2 -3 -4Z','#a49077','#4e5148');
 return '<svg xmlns="http://www.w3.org/2000/svg" width="56" height="72" viewBox="0 0 56 72">'+REBORN_DEFS+REll(27,69,14,2,'#0c18259c')+'<g transform="translate(0 '+(-bob)+')">'+
 leg(24,-step,Math.round(lift*3),true)+leg(30,step,Math.round(Math.max(0,-b)*3),false)+arm(-step,true)+
 RPath('M22 22q6 -3 13 0l6 10 -4 13 3 12 -23 0 3 -13 -3 -12Z','#45584e','#1c2a2b',1.5)+
 RPath('M22 25l5 8 -4 8 -3 -10Zm11 -2 -5 11 8 -4Z','#9a9f87','#3c5048')+
 RPath('M27 33L26 55M18 51q9 3 20 1','none','#253d37',1.4)+RRepeat(4,i=>REll(28,36+i*5,1,1,'#c6ad81'))+
 RPath('M23 23L35 45 32 47 20 25Z','#ad9164','#483c31')+
 RPath('M16 40l12 2 -2 12 -13 -1Z','url(#wood)','#232a29')+RLine('M16 43l9 1','#af9872')+arm(step,false)+
 RPath('M22 13l13 -2 2 5 -1 5 -4 5 -8 -2 -2 -5Z','#bca78c','#605e50')+RPath('M34 16l5 3 -4 2Z','#baa184','#554f43')+RLine('M27 22l6 1','#6b6458')+RRect(32,16,2,1,'#202d2e')+
 RPath('M19 13q1 -9 9 -9t10 7l-4 4 -13 1Z','#4f615b','#233a37')+RPath('M21 13h18l3 2 -17 2Z','#283c3b','#1a2c2d')+RLine('M23 9q6 -4 12 0','#8c9584')+'</g></svg>';
}
function rebornActor(c,s,t,facing,moving,reduce,motion=null){
 if(typeof Image==='undefined'||typeof c.drawImage!=='function')return false;
 const frame=moving&&!reduce?Math.floor(motion?.phase??(t*12))%12:0;
 if(!rebornActorImages.has(frame)){const img=new Image();img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(rebornActorFrame(frame));rebornActorImages.set(frame,img);}
 const img=rebornActorImages.get(frame);if(!img.complete||!img.naturalWidth)return false;
 c.save();c.translate(Math.round(s.x),289);c.scale(facing<0?-1:1,motion?.gait==='crouch'?.72:1);c.drawImage(img,-28,-72,56,72);
 if(s.presence?.lantern&&!s.presence.finished){rect(c,13,-30,10,14,'#5e4930');rect(c,15,-28,6,9,'#ffd991');glow(c,18,-23,27,'#f8dca56b');}
 c.restore();return true;
}

export const REBORN_ROOMS=Object.freeze(['dock','path','hall','store','radio','lamp','bedroom','kitchen','cellar','village','chapel','house','harbor','warehouse','forest','watch','tidal','cave','ruin','crypt','cistern','refuge','archive','gallery','choir','observatory','sanctuary','landing','customs','quarantine','wreck','school','classroom','attic','signalhut','cliff','signalvault','workshop','darkroom','memorial']);
const RAS=new Map();
// One-time raster treatment: bounded palette steps, ordered dithering and
// small seeded variation. No CPU pixel loop during subsequent frames.
function rebornRaster(id,image){
 if(RAS.has(id))return RAS.get(id);
 if(typeof document==='undefined')return image;
 try{
  const sheet=document.createElement('canvas');sheet.width=640;sheet.height=360;
  const g=sheet.getContext('2d',{willReadFrequently:true});g.drawImage(image,0,0);
  const pixels=g.getImageData(0,0,640,360),data=pixels.data,noise=rng(731+id.length*101),matrix=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
  for(let y=0;y<360;y++)for(let x=0;x<640;x++){
   const k=(y*640+x)*4,d=(matrix[(y%4)*4+x%4]-7.5)*.8+(noise()-.5)*8;
   for(let j=0;j<3;j++)data[k+j]=Math.max(0,Math.min(255,Math.round((data[k+j]+d)/8)*8));
  }
  g.putImageData(pixels,0,0);RAS.set(id,sheet);return sheet;
 }catch{RAS.set(id,image);return image;}
}
function rWall(){
 return RRect(0,0,640,360,'#213136')+RRect(0,14,640,268,'url(#brick)')+RRect(0,0,640,22,'url(#wood)')+RRect(0,282,640,78,'url(#plank)')+RRepeat(5,i=>RPath('M'+(i*155-25)+' 283L'+(i*195-75)+' 360h4L'+(i*155-21)+' 283Z','#171e21'))+RRect(0,278,640,6,'url(#wood)');
}
function rShelf(x,y,w,h){
 return RGroup(x,y,RRect(0,0,w,h,'#222525','#77674d',2)+RRepeat(4,i=>RRect(3,(i+1)*h/5,w-6,5,'url(#wood)'))+RRepeat(20,i=>{let xx=6+(i%5)*(w-12)/5,yy=(1+Math.floor(i/5))*h/5-18;return RRect(xx,yy,(w-12)/6,18,['#78674e','#546761','#473e3b','#8b7959'][i%4],'#242b2a',1)}));
}
function rTable(x,y,w){
 return RGroup(x,y,RRect(0,0,w,8,'url(#wood)','#181f20')+RRect(7,8,9,282-y-8,'url(#wood)')+RRect(w-16,8,9,282-y-8,'url(#wood)')+RRect(15,13,w-30,20,'#463c31','#8c7657')+REll(w/2,23,3,2,'#b09a6b'));
}
function rCottage(x,y,w,h){
 return RGroup(x,y,RRect(0,-h,w,h,'url(#stone)','#213136')+RPath('M-8 '+(-h)+'L'+w*.52+' '+(-h-39)+' '+(w+9)+' '+(-h)+'Z','url(#wood)','#19272d',2)+RRepeat(5,i=>RLine('M'+(i*9)+' '+(-h-3-i*4)+'l'+(w-i*18)+' 0','#9e8e7155'))+RRect(w*.76,-h-40,11,31,'url(#brick)')+RRect(w*.36,-37,w*.23,37,'url(#plank)','#252d2d')+RRepeat(2,i=>RGroup(w*.13+i*w*.6,-h+18,RRect(0,0,16,24,'#1d3039','#88928a')+RLine('M8 0V24M0 12H16','#53615c',2))));
}
function rTree(x,y,h,shade){
 return RGroup(x,y,RPath('M-10 0Q-4 -45 -6 '+(-h*.46)+'L-22 '+(-h*.76)+' -4 '+(-h*.54)+' 4 '+(-h)+' 11 '+(-h*.52)+' 34 '+(-h*.71)+' 17 '+(-h*.46)+' 9 -15 20 0Z',shade,'#172a2c')+RRepeat(7,i=>RLine('M'+(-3+i%3)+' '+(-i*h/8)+'q4 -7 2 -15','#9b9f7926',1.5))+RRepeat(6,i=>RPath('M'+(-i%2*22)+' '+(-h*.66-i*4)+'q-31 -8 -46 7 28 -19 44 -15Z',shade,'none')));
}
function rOutside(){
 return RRect(0,0,640,360,'url(#sky)')+RPath('M0 190L57 153 94 174 150 138 194 171 243 159 293 185 360 143 410 167 480 126 530 173 589 151 640 181V260H0Z','#3c535e','#52656b')+RRect(0,190,640,110,'url(#sea)')+RRepeat(24,i=>RLine('M'+(i*79%640)+' '+(195+i*3)+'q34 -3 70 0t65 0','#b3c3b93c'))+RPath('M0 273L75 255 155 268 230 251 310 269 393 257 488 268 565 251 640 260V360H0Z','url(#stone)','#172c30')+RRepeat(48,i=>RLine('M'+(i*67%640)+' '+(283+i*19%77)+'l'+(5+i%13)+' -2','#b5b39a30'));
}
function rArch(x,y,w,h){
 return RGroup(x,y,RPath('M0 '+h+'V'+w*.55+'Q'+w/2+' -15 '+w+' '+w*.55+'V'+h+'Z','url(#stone)','#7b8c81',3)+RPath('M10 '+h+'V'+(w*.55+8)+'Q'+w/2+' 8 '+(w-10)+' '+(w*.55+8)+'V'+h+'Z','#101f29','#223b42',2)+RRepeat(7,i=>RLine('M0 '+(w*.55+i*(h-w*.55)/7)+'h10','#87938a55')));
}
function rebornNewScene(id){
 let o='';
 if(['village','harbor','forest','watch','tidal'].includes(id)){
  o=rOutside();
  if(id==='village'){
   o+=RRepeat(8,i=>rCottage(i*86-25,250,71,47+i*13%27));
   o+=rCottage(75,282,100,112)+RRect(116,109,18,65,'url(#brick)','#233338')+RPath('M108 111L125 80 142 111Z','#293c41')+RLine('M125 79V66M118 71H132','#89988c',2)+rCottage(300,282,110,93)+RLine('M25 268H63M185 268H290M420 268H618','#948c6e',3);
  }else if(id==='harbor'){
   o+=RPath('M365 220L565 220 530 260 395 260Z','url(#wood)','#18242a',3)+RLine('M460 222V113M460 119L507 209H460Z','#adab8d',3)+RPath('M463 128L463 206 503 206Z','#777e76')+RRect(0,265,640,95,'url(#plank)','#222b2e')+rCottage(190,282,100,88)+RRepeat(6,i=>RGroup(18+i*116,260,RRect(-6,-36,12,52,'url(#wood)','#15252b')+RLine('M-7 -26q7 -5 14 0m-14 3q7 5 14 0','#b5a27c',2)));
  }else if(id==='forest'||id==='watch'){
   o+=RRect(0,28,640,222,'#384b4a')+RRepeat(15,i=>rTree(i*48-20,256,130+i*19%81,'#354d4c'))+RRepeat(13,i=>rTree(i*55+6,282,170+i*43%98,'#203a39'))+RPath('M0 274Q180 258 320 280T640 270V360H0Z','url(#stone)')+RRepeat(45,i=>RLine('M'+(i*73%640)+' '+(282+i*13%57)+'l4 -8 3 6','#82937855'));
   if(id==='forest')o+=RPath('M269 282L276 217 300 200 326 216 334 282Z','url(#stone)','#839087')+RRepeat(5,i=>RLine('M286 '+(229+i*8)+'l12 -3 12 3','#c1c3a0',1.5));
   else o+=RRect(260,188,121,94,'url(#plank)','#15252b')+RPath('M247 190L320 163 393 190Z','url(#wood)')+RRect(298,128,44,40,'url(#metal)','#182a2e',4)+REll(320,148,15,15,'#566b65','#b4a783')+RLine('M320 163V187M294 174H346','#829188',3);
  }else{
   o+=RPath('M448 282L457 219 478 164 511 125 554 142 592 113 640 143V360H455Z','url(#stone)','#17262b',3)+RRepeat(13,i=>RLine('M'+(472+i*13)+' '+(170+i*7%83)+'l30 19 -12 23','#89998a55'))+rArch(465,180,83,103)+RGroup(165,219,RRect(-4,0,8,63,'url(#wood)')+RRect(-35,-8,70,37,'url(#wood)','#b9ac8d')+RRect(-30,-3,60,26,'#b8a683')+RRepeat(4,i=>RLine('M-24 '+(2+i*5)+'h46','#635f50')));
  }
 }else if(id==='cave'||id==='ruin'){
  o=RRect(0,0,640,360,'#162b33')+RRect(0,0,640,282,'url(#stone)')+RRepeat(17,i=>{let x=i*41-13;return RPath('M'+x+' 0l38 0 -12 '+(50+i*29%91)+' -17 -33Z','#14272f','#253d3d')})+RRepeat(36,i=>{let x=i*79%640,y=35+i*43%242;return RLine('M'+x+' '+y+'l17 -12 22 5 -7 19','#84978934',1.5)})+RPath('M0 282L112 273 204 281 335 271 470 281 640 273V360H0Z','#253b3c')+RRepeat(40,i=>RLine('M'+(i*79%640)+' '+(288+i*13%65)+'h'+(8+i%17),'#91aba242'));
  if(id==='cave')o+=RPath('M149 281L158 185 182 163 208 188 215 281Z','url(#stone)','#8fa496')+RRepeat(7,i=>RLine('M165 '+(195+i*10)+'l12 -3 13 3','#c3c6a8'))+rArch(429,138,104,144)+RRect(477,202,6,54,'url(#brass)');
  else o+=rArch(190,14,260,268)+RPath('M259 282L281 105 320 48 358 105 382 282Z','url(#stone)','#7b9b8e',3)+RPath('M294 267L300 112 320 77 340 112 346 267Z','#496d68','#a3ba9b',2)+RRepeat(13,i=>RLine('M308 '+(125+i*10)+'l12 -5 12 5M320 '+(121+i*10)+'v10','#a9c5a5',1.5));
 }else{
  o=rWall()+rebornLamp(42,86)+rebornLamp(596,88);
  if(id==='lamp'){
   o+=RRect(34,39,572,157,'url(#sky)','#968a6d',3)+RRepeat(7,i=>RRect(37+i*81,40,6,156,'url(#metal)','#1c2a30'))+RRect(34,112,572,5,'url(#metal)')+RPath('M265 282L280 208H360L375 282Z','url(#metal)','#1b292e',2)+REll(320,202,49,10,'url(#brass)','#272d28')+RPath('M285 197V115Q320 81 355 115V197Z','url(#metal)','#c7b98b',3)+RRepeat(12,i=>RPath('M291 '+(119+i*6)+'q29 -6 58 0v4q-29 -6 -58 0Z','url(#brass)','#273c3e',.7))+REll(320,107,39,7,'url(#brass)','#283238')+RRepeat(5,i=>RRect(279+i*17,216,3,50,'#18282f'));
  }else if(id==='bedroom'){
   o+=rebornWindow(80,51,95,111)+rShelf(290,95,85,130)+RRect(95,235,174,47,'url(#wood)','#211f20')+RRect(97,219,172,26,'#a69b83','#554b3d',5)+RRect(100,217,43,20,'#c9bd9e','#82765e',5)+RPath('M144 224H265V260Q230 252 144 262Z','#53665f','#273b39')+RRepeat(8,i=>RLine('M'+(151+i*14)+' 226l-2 31','#93a08a66'))+RRect(93,201,8,81,'url(#wood)')+RRect(265,232,7,50,'url(#wood)')+RRect(411,79,58,136,'url(#wood)','#a78e63',20)+RRect(419,87,42,120,'url(#sky)','#4e686b',16)+RLine('M423 102l33 43m-33 -30 20 29','#c0d0c555')+rTable(482,216,92);
  }else if(id==='kitchen'){
   o+=rebornWindow(204,45,103,103)+rShelf(48,87,92,102)+RRect(65,210,257,72,'url(#wood)','#2b2626')+RRect(59,206,270,9,'url(#metal)')+RRepeat(4,i=>RGroup(76+i*61,224,RRect(0,0,52,50,'url(#plank)','#6f6049')+RRect(35,12,8,3,'url(#brass)')))+RRect(152,182,55,26,'url(#metal)','#1b282b',7)+REll(179,181,23,5,'#8a9991','#27383b')+RPath('M205 189q24 -12 23 10l-18 3Z','none','#79857b',3)+rTable(379,230,110)+RPath('M408 213h28l-5 18h-26Z','#bcb7a3','#635f51');
  }else if(id==='cellar'){
   o+=rShelf(53,110,131,172)+rShelf(213,126,91,156)+rShelf(480,96,98,186)+RLine('M353 0V156Q353 175 373 175H419V250','#15252a',22)+RLine('M353 0V156Q353 175 373 175H419V250','#7c8b7b',12)+RRepeat(4,i=>RRect(344,i*36+20,18,5,'url(#brass)','#27383b'))+REll(419,223,20,20,'none','#a58c64')+RLine('M399 223h40M419 203v40','#a58c64',3)+RRect(159,248,43,32,'url(#metal)','#1c2b2e');
  }else if(id==='chapel'){
   o+=RRepeat(4,i=>rArch(38+i*155,38,78,244))+RRepeat(3,i=>RGroup(95+i*118,234,RRect(0,0,86,13,'url(#wood)','#251f1e')+RRect(6,13,7,35,'url(#wood)')+RRect(73,13,7,35,'url(#wood)')+RRect(0,-20,86,8,'url(#wood)')))+RRect(401,149,88,7,'url(#wood)')+RRepeat(3,i=>RGroup(410+i*35,170,RLine('M0 -15V17','#8b7854',2)+RPath('M-5 16Q-10 18 -12 39H12Q10 18 5 16Z','url(#brass)','#433a30',1.5)+REll(0,40,12,3,'#493f2e')+RLine('M0 42v5','#b19a65',2)))+RRect(222,198,47,38,'url(#wood)')+RRect(228,202,34,25,'#c0ab83');
  }else if(id==='house'){
   o+=rebornWindow(310,52,100,113)+RRect(83,76,182,116,'url(#wood)','#222a29')+RRect(92,85,164,98,'#a89976')+RPath('M101 170L120 128 155 136 179 103 239 122M108 100l124 65','none','#50645e',2)+RRepeat(4,i=>RLine('M100 '+(103+i*20)+'h145','#74694f55'))+rTable(175,223,90)+RRect(375,234,130,48,'url(#wood)')+RRect(383,222,114,25,'#8f937f','#5b6457',6)+rShelf(519,105,66,177);
  }else if(id==='warehouse'){
   o+=RRepeat(4,i=>RGroup(40+i*150,188,RRect(0,0,107,94,'url(#plank)','#252a29')+RRect(5,5,97,84,'none','#927b56')+RLine('M5 5l97 84M102 5L5 89','#937c54',7)))+RRect(282,239,88,43,'url(#wood)','#b4996a',4)+RRect(277,235,98,10,'url(#metal)','#1b292d',3)+RRect(319,249,13,12,'url(#brass)','#252a29',2)+RLine('M35 0V107H590V0','#293b3d',8)+RRepeat(5,i=>RLine('M'+(54+i*122)+' 0V109','#57645b',2));
  }
 }
 return o;
}
function rebornSceneEffects(c,id,s,t,reduce,painted=false){
 const time=reduce?0:t;
 if(id==='lamp'){
  if(s.lit){const x=320+Math.cos(time*.65)*320;if(!painted)poly(c,[[320,125],[x,62],[x,210],[320,179]],'#ffe0a025');glow(c,320,painted?110:154,painted?68:142,painted?'#ffe7a625':'#ffe7a66e');}
  if(s.ghost?.finished)for(let j=0;j<11;j++)rect(c,117+j*36,164-j*17%41,16,12+j*17%41,'#243b49aa');
 }
 if(id==='bedroom'&&s.night?.events.knock&&!s.night.events.seen){const x=painted?285:132,y=painted?99:93;rect(c,x-6,y,12,16,'#111a22');poly(c,[[x-10,y+16],[x+10,y+16],[x+17,y+65],[x-16,y+65]],'#111a22');rect(c,x-3,y+7,2,1,'#a5b9ab');}
 if(id==='watch'&&s.island?.beacon){glow(c,320,148,90,'#fff0ab88');poly(c,[[320,143],[0,92],[0,205],[320,156]],'#fff0bb22');}
 if(id==='warehouse'&&s.island?.crate){rect(c,322,252,6,7,'#8fc5a3');glow(c,325,204,36,'#96d9ae55');rect(c,321,199,8,5,'#9bdfb5');}
 if(id==='tidal'&&s.island&&s.island.minutes%360>=120){
  grad(c,0,244,640,45,'#607e85aa','#233b4adf');for(let j=0;j<38;j++)rect(c,(j*83+time*11)%640,247+j%7*5,9+j%4*5,1,'#b1c2c366');
 }
 if(id==='ruin')glow(c,320,170,135,'#8ebf9a44');
 if(['village','harbor','forest','watch','tidal'].includes(id)&&!reduce&&s.island&&Math.floor(s.island.minutes/90)%4!==3)
  for(let j=0;j<54;j++)rect(c,(j*97+t*75)%690-25,(j*59+t*190)%273,1,7,'#c3d5d52d');
}

function rStoneVault(tint='#23434a'){
 return RRect(0,0,640,360,'#14262e')+RRect(0,0,640,282,'url(#stone)')+RRepeat(4,i=>rArch(i*169-12,9,156,273))+RRect(0,0,640,282,tint+'44')+RPath('M0 282H640V360H0Z','#213437')+RRepeat(7,i=>RLine('M'+(i*100-20)+' 282l'+(i-3)*14+' 78','#14282e',2))+RRepeat(50,i=>RLine('M'+(i*73%640)+' '+(286+i*31%70)+'h'+(5+i%23),'#9db5a438'));
}
function rReliquary(x,y,w=42,h=65){
 return RGroup(x,y,RPath('M0 0H'+w+'L'+(w-5)+' '+h+'H5Z','url(#stone)','#778d81')+RRect(6,-6,w-12,10,'url(#brass)','#252c2b')+RRect(w/2-5,13,10,19,'#9baf97','#526a65')+RLine('M'+w/2+' 17v11m-4 -5h8','#293d3b',2));
}
function rStatue(x,y,scale=1){
 return RGroup(x,y,RPath('M-25 0L-18 -89Q-13 -110 0 -115Q13 -110 18 -89L25 0Z','url(#stone)','#13262d',2)+RPath('M-12 -91Q0 -105 12 -91L8 -68H-8Z','#62766f','#334d4a')+RRect(-8,-88,16,5,'#13282e',2)+RRect(-7,-77,14,3,'#172a30',1)+RRepeat(7,i=>RLine('M'+(-17+i*5)+' -64l'+(i%2?7:-4)+' 60','#8d9f8d44'))+RRect(-29,0,58,8,'url(#metal)','#162b2e'),scale);
}
function rPaper(x,y,w,h){
 return RGroup(x,y,RPath('M0 2L'+(w-2)+' 0 '+w+' '+(h-5)+' '+(w-6)+' '+h+' 2 '+(h-1)+'Z','#ab9b76','#625a43')+RRepeat(5,i=>RLine('M4 '+(5+i*(h-9)/5)+'h'+(w-10-i%2*4),'#5f5e4d',.7)));
}
function rPortrait(x,y,w,h){
 return RGroup(x,y,RRect(0,0,w,h,'url(#wood)','#181f22',2)+RRect(5,5,w-10,h-10,'#4e625d','#a18e6b')+REll(w/2,h*.33,w*.14,h*.17,'#9f9880')+RPath('M'+(w*.22)+' '+(h-6)+'L'+(w*.28)+' '+(h*.59)+'Q'+w/2+' '+(h*.43)+' '+(w*.72)+' '+(h*.59)+'L'+(w*.78)+' '+(h-6)+'Z','#293e3d')+RLine('M'+(w*.43)+' '+(h*.32)+'h'+(w*.14),'#384b44',2));
}
function rMachine(x,y,w=84){
 return RGroup(x,y,RRect(0,0,w,64,'url(#metal)','#18292f',4)+RRect(6,7,w-12,17,'#132d32','#829386')+RRepeat(10,i=>RLine('M'+(10+i*(w-20)/9)+' 10v'+(i%3?5:10),'#8fb8aa'))+RRepeat(3,i=>RGroup(17+i*(w-34)/2,42,REll(0,0,8,8,'url(#brass)','#293b39')+RLine('M0 0l3 -4','#e0c799',1.5)))+RLine('M8 64v13h'+(w-16)+'v-13','#314842',3));
}
function rebornLateScene(id){
 let o='';
 if(['crypt','cistern','archive','gallery','choir','observatory','sanctuary','signalvault','memorial'].includes(id)){
  o=rStoneVault(id==='archive'?'#524a35':id==='memorial'?'#344b51':'#23464e');
  switch(id){
   case 'crypt':
    o+=RRepeat(5,i=>rStatue(110+i*104,231,.78))+RRepeat(3,i=>RGroup(34+i*207,213,RPath('M0 25L12 0H74L86 25V68H0Z','url(#stone)','#8a9380')+RLine('M13 18H73M14 37H72','#c0b59a44',2)+RLine('M43 40v18m-8 -11h16','#142b2e',2)))+rReliquary(515,215)+rebornLamp(130,100)+rebornLamp(410,100);break;
   case 'cistern':
    o+=RRect(0,205,640,77,'url(#sea)')+rArch(267,76,96,206)+RRepeat(8,i=>RGroup(i*88-5,0,RPath('M0 0H11L18 190H-7Z','url(#stone)','#243c43')+RLine('M5 10v150','#829d9444',2)))+RRepeat(26,i=>RLine('M'+(i*89%640)+' '+(210+i*19%65)+'h'+(20+i%19),'#92b7b055'))+rReliquary(449,212);break;
   case 'archive':
    o+=RRepeat(4,i=>rShelf(32+i*153,40,120,240))+rTable(81,222,102)+rPaper(108,207,37,29)+RGroup(430,208,REll(0,0,29,29,'url(#metal)','#b9ac86')+REll(0,0,19,19,'none','#d0b386')+RRepeat(5,i=>RLine('M0 0l'+Math.round(Math.cos(i*1.257)*26)+' '+Math.round(Math.sin(i*1.257)*26),'#9a8159',3)))+RLine('M430 180V50H590','#77877d',7);break;
   case 'gallery':
    o+=RRepeat(5,i=>RGroup(36+i*142,0,RPath('M0 282V34L15 0H33L47 34V282Z','url(#stone)','#688781')+RLine('M12 30v230','#a4b9a64a',2)))+RRect(145,220,350,62,'#142e38')+RRepeat(19,i=>RLine('M'+(150+i*67%340)+' '+(227+i*17%48)+'h'+(15+i%13),'#71969c55'))+rReliquary(529,216)+rebornLamp(80,169)+rebornLamp(559,169);break;
   case 'choir':
    o+=RRepeat(8,i=>rStatue(43+i*79,264,1.35))+rReliquary(530,208)+rebornLamp(19,100)+rebornLamp(620,100);break;
   case 'observatory':
    o+=REll(320,135,118,118,'#182f39','#78948f')+REll(320,135,102,102,'none','#adbd9c')+RRepeat(36,i=>{let a=i*Math.PI/18;return RLine('M'+(320+Math.cos(a)*102)+' '+(135+Math.sin(a)*102)+'L'+(320+Math.cos(a)*110)+' '+(135+Math.sin(a)*110),'#acc8ad')})+RPath('M320 49L388 135 320 226 252 135Z','#426b73','#91beb2',3)+RPath('M320 49V226L252 135Z','#a0c4ad','#527d77')+RPath('M320 49L388 135 320 135Z','#d4e4bc','#7ea59e')+REll(320,135,145,145,'url(#amber)')+rMachine(465,205,85);break;
   case 'sanctuary':
    o+=rArch(176,0,288,282)+rArch(197,18,246,264)+rArch(222,34,196,248)+RRepeat(4,i=>RRect(250-i*10,258+i*6,140+i*20,6,'url(#metal)','#526f66'))+RPath('M278 258L292 113 320 52 348 113 362 258Z','#416761','#a6bda1',3)+RPath('M307 249V112L320 89 333 112V249Z','#bad0ad','#6f9487')+RRepeat(12,i=>RLine('M309 '+(124+i*10)+'l11 -4 11 4M320 '+(120+i*10)+'v8','#2f6665',2))+RRepeat(4,i=>rStatue(60+i*174,248,.58));break;
   case 'signalvault':
    o+=RRepeat(4,i=>rShelf(30+i*151,68,106,210))+rMachine(267,183,106)+RRepeat(6,i=>RLine('M'+(269+i*18)+' 183V33H'+(70+i*96),'#87977b',2))+REll(320,140,100,100,'url(#amber)');break;
   case 'memorial':
    o+=RRepeat(6,i=>rPortrait(22+i*101,43,76,98))+RPath('M251 282L278 125 320 65 362 125 389 282Z','url(#stone)','#97ae9e',2)+RRepeat(11,i=>RLine('M292 '+(131+i*10)+'h56','#b2c4ac',1.5))+RRepeat(5,i=>rPaper(276+i*20,256-i%2*8,18,25));break;
  }
 }else if(['landing','wreck','cliff'].includes(id)){
  o=rOutside();
  if(id==='landing')o+=RPath('M38 258L65 233 182 233 211 253 171 279 72 279Z','url(#wood)','#17262e',3)+RLine('M115 235V142M115 150L166 231H115Z','#7e9284',2)+RPath('M118 152L118 225 160 225Z','#a6a891','#263e40')+RGroup(505,282,rebornTower(),.65)+rReliquary(480,224);
  else if(id==='wreck')o+=RPath('M83 220L144 237 490 230 551 196 516 276 187 282Z','url(#wood)','#14262c',3)+RRepeat(13,i=>RLine('M'+(152+i*25)+' 241l'+(i%3-1)*12+' 38','#b49a7355',2))+RLine('M302 238V47M302 61L420 194M302 61L183 215','#6d7160',5)+RPath('M307 70L319 166 410 190 365 152 355 122Z','#7c8e8555','#9dada055')+rPaper(307,251,26,25);
  else o+=RPath('M0 282L0 173 56 140 128 155 204 181 287 168 363 180 439 140 514 153 640 111V360H0Z','url(#stone)','#20353b',2)+RRepeat(21,i=>RLine('M'+(i*31)+' '+(184+i*19%66)+'l25 -13 10 20','#9caa9155'))+RPath('M0 270L145 258 306 271 453 254 640 265V360H0Z','#5d6658','#293c3d')+RGroup(320,72,REll(0,0,34,20,'url(#metal)','#172a2c')+REll(0,0,10,7,'#6d8d85','#aab8a0')+RLine('M0 -20v-24','#5e726c',4));
 }else{
  o=rWall()+rebornLamp(45,74)+rebornLamp(593,74);
  switch(id){
   case 'refuge':
    o+=rShelf(42,94,105,188)+rTable(188,220,105)+RRect(475,76,96,154,'url(#wood)','#a79673',9)+RRect(484,85,78,136,'url(#sky)','#607b77',6)+RLine('M490 93l59 60m-58 -27 36 40','#c3d2c344')+RRect(182,185,92,28,'#a2967c')+RRepeat(7,i=>RLine('M189 '+(189+i*3)+'h72','#68644e'));break;
   case 'customs':
    o+=rebornWindow(64,46,99,110)+rShelf(450,56,128,226)+RRect(96,210,310,72,'url(#wood)','#302c29')+RRect(87,204,328,9,'url(#brass)')+RRepeat(4,i=>rPaper(122+i*61,184-i%2*5,35,28))+rMachine(360,142,58)+RRect(226,68,150,52,'url(#wood)','#a98b63')+RRect(233,75,136,38,'#b1a17f')+RRepeat(6,i=>RLine('M241 '+(79+i*5)+'h119','#655d4a'));break;
   case 'quarantine':
    o+=RRepeat(2,i=>RGroup(70+i*315,216,RRect(0,0,189,12,'#8e9b91','#2f4544',4)+RRect(5,12,9,54,'url(#metal)')+RRect(175,12,9,54,'url(#metal)')+RRect(13,-6,42,15,'#bbbca5','#72857a',4)+RRect(55,-7,122,16,'#788d81','#344d4a',4)))+RRepeat(3,i=>RLine('M'+(108+i*190)+' 25v159','#6d857e',2))+RRepeat(2,i=>RPath('M'+(186+i*220)+' 35q22 26 44 0V196q-22 -13 -44 0Z','#a7b3a36b','#435b56'))+rMachine(279,172,75);break;
   case 'school':
    o+=rebornWindow(61,56,92,112)+RRect(193,62,254,96,'url(#wood)','#262c29')+RRect(201,70,238,80,'#394d42')+RRepeat(9,i=>RLine('M'+(217+i*23)+' '+(89+i%3*13)+'l5 8 8 -5','#b4c4ae',1.5))+rTable(162,226,104)+rTable(370,226,100)+rShelf(524,106,76,176);break;
   case 'classroom':
    o+=RRect(178,60,284,100,'url(#wood)','#25352d')+RRect(186,68,268,84,'#304b40')+RRepeat(9,i=>RLine('M'+(201+i*26)+' 94l9 15 11 -9','#acba9b',2))+RRepeat(3,i=>rTable(63+i*207,243,99))+RRepeat(3,i=>rPortrait(118+i*202,28,40,48));break;
   case 'attic':
    o+=RPath('M0 116L320 2 640 116V282H0Z','url(#plank)','#1c2528')+RLine('M0 116L320 2 640 116M155 61V282M485 61V282','#625644',12)+RRepeat(5,i=>RGroup(28+i*121,221,RRect(0,0,94,61,'url(#wood)','#1e2827')+RRect(0,5,94,8,'url(#metal)')+RRect(41,22,12,16,'url(#brass)')))+RRepeat(5,i=>rPaper(282+i*14,186+i%2*12,32,49));break;
   case 'signalhut':
    o+=rebornWindow(46,45,115,126)+rTable(174,217,180)+rMachine(212,154,108)+RLine('M265 154V100H570V20','#7d9283',3)+RRepeat(5,i=>RRect(437+i*25,124,18,90,'url(#metal)','#26352f'))+rPaper(387,217,28,32);break;
   case 'workshop':
    o+=rShelf(39,70,126,212)+rTable(213,215,147)+RGroup(270,167,RRect(-28,-20,56,45,'url(#wood)','#232b2c',4)+REll(25,2,15,17,'url(#metal)','#232b2c')+REll(25,2,8,9,'#122c34','#889b94')+RLine('M0 25L-25 48M0 25V48M0 25L25 48','#a09274',3))+RRepeat(6,i=>RLine('M'+(445+i*24)+' 83v70','#9f9275',3))+rPortrait(467,174,79,71);break;
   case 'darkroom':
    o+=RRect(0,0,640,282,'#682c3b66')+RRepeat(2,i=>REll(125+i*390,77,102,80,'#a53b4a30'))+RLine('M30 98H610','#b39781',2)+RRepeat(6,i=>RGroup(59+i*97,98,RRect(-10,-5,20,7,'#5f4b39')+rPortrait(-23,4,46,58)))+rTable(115,228,173)+rTable(372,228,173)+RRepeat(3,i=>RRect(131+i*49,210,44,16,'url(#metal)','#293c38',3))+RRect(402,183,36,45,'url(#metal)','#2b3230',2);break;
  }
 }
 return o;
}
function rebornLateEffects(c,room,s,t,reduce){
 const id=s.room,tm=reduce?0:t,f=s.finale;
 if(id==='cistern'||id==='gallery'||id==='landing'||id==='wreck')
  for(let j=0;j<20;j++)rect(c,(j*83+tm*10)%640,228+j%8*6,10+j%4*7,1,'#93b7b43b');
 if(id==='gallery'&&f?.stage===1&&f.phase>=6){
  rect(c,145,219,350,63,'#753647c9');for(let j=0;j<18;j++)rect(c,150+(j*31+tm*28)%340,225+j%6*9,19,2,'#eea1a1');rect(c,0,30,640,6,'#a44f59');
 }
 if(id==='choir'&&f?.stage===2&&f.phase>=6){
  for(let x=43;x<640;x+=79){rect(c,x-10,153,20,14,'#110f1b');glow(c,x,165,44,'#c45b7955');}
  rect(c,0,30,640,6,'#a44f59');
 }
 if(id==='observatory')glow(c,320,135,118,'#96d0c74a');
 if(id==='sanctuary')glow(c,320,154,142,'#86d8c858');
 const h=room.hazard,d=s.directorEncounter;
 if(h&&d){
  const danger=d.phase>=({surge:7,echo:6,watcher:8}[h]);
  if(h==='surge'){rect(c,145,250,350,39,danger?'#773e54':'#274c59');for(let j=0;j<15;j++)rect(c,150+(j*27+tm*25)%340,253+j%4*8,18,2,danger?'#e7a1a1':'#719f9f');}
  if(h==='echo')for(let x=90;x<640;x+=110){poly(c,[[x-18,238],[x-14,135],[x,110],[x+14,135],[x+18,238]],'#19252c');rect(c,x-7,145,14,danger?17:2,danger?'#a56b76':'#465456');}
  if(h==='watcher'){let x=100+Math.max(0,d.phase-8)*88;rect(c,312,65,16,6,danger?'#d78479':'#758d8f');if(danger)poly(c,[[320,78],[x,289],[x+100,289]],'#d77b6c66');}
  if(danger){rect(c,0,30,640,8,'#a24e55');glow(c,320,60,90,'#ac445c55');}else rect(c,0,30,640,4,'#86b6a4');
 }
}


// BLACKTIDE PIXEL: authored raster art, distinct from the SVG fallback.
// URLs are relative to the document, so GitHub Pages project paths remain valid.
const PIXEL_FILES=Object.freeze({
 dock:'dock.png',dark:'dock-dark.png',radio:'radio.png',actor:'elias.png',path:'path.png',pathDark:'path-dark.png',hall:'hall.png',store:'store.png',lamp:'lamp.png',lampDark:'lamp-dark.png',bedroom:'bedroom.png',cellar:'cellar.png',chapel:'chapel.png',kitchen:'kitchen.png'
});
const pixelImages=new Map();
function pixelImage(key){
 if(typeof Image==='undefined'||typeof location==='undefined'||!['http:','https:'].includes(location.protocol))return null;
 if(!Object.hasOwn(PIXEL_FILES,key))return null;
 if(!pixelImages.has(key)){
  const image=new Image();image.decoding='async';image.src='./assets/pixel/'+PIXEL_FILES[key];pixelImages.set(key,image);
 }
 const im=pixelImages.get(key);
 return im.complete&&im.naturalWidth>0?im:null;
}
export function pixelArtStatus(){
 return Object.fromEntries(Object.keys(PIXEL_FILES).map(key=>{const im=pixelImages.get(key);return [key,{ready:!!(im?.complete&&im.naturalWidth),width:im?.naturalWidth||0,height:im?.naturalHeight||0}];}));
}
function pixelSceneImage(s){
 // Preload both dock states so switching the lamp doesn't flash the fallback.
 const paired={dock:['dock','dark'],path:['path','pathDark'],lamp:['lamp','lampDark']};
 const pair=paired[s.room];
 if(pair)for(const k of pair)pixelImage(k);
 const key=pair?pair[s.lit?0:1]:['radio','hall','store','bedroom','cellar','chapel','kitchen'].includes(s.room)?s.room:null;
 const img=key?pixelImage(key):null;
 return img&&img.naturalWidth===640&&img.naturalHeight===360?img:null;
}
export function pixelBackdrop(c,s){
 if(typeof c.drawImage!=='function')return false;const img=pixelSceneImage(s);if(!img)return false;
 c.save();c.imageSmoothingEnabled=false;c.drawImage(img,0,0,640,360);c.restore();
 return true;
}
export function pixelActor(c,s,t,facing,moving,reduce,motion=null){
 if(typeof c.drawImage!=='function')return false;
 const atlas=pixelImage('actor');
 if(!atlas||atlas.naturalWidth!==512||atlas.naturalHeight!==320)return false;
 const gait=motion?.gait??(moving?'walk':'idle');
 const pose=reduce?null:motion?.gesture?characterGesturePose(motion.gesture):null;
 const row=pose?.kind==='pickup'?3:gait==='crouch'?3:gait==='run'?2:moving?1:0;
 const phase=Number.isFinite(motion?.phase)?motion.phase:(t*12)%12;
 const frame=reduce?0:row===0?Math.floor(Math.max(0,t)*4)%8:row===3?0:Math.floor(((phase%12+12)%12)*8/12);
 const foot=motion?.visual??sceneFoot(s.room,s.x,motion?.depth??0,!!pixelSceneImage(s));
 c.save();c.imageSmoothingEnabled=false;c.translate(Math.round(foot.x),Math.round(foot.y));c.scale((facing<0?-1:1)*foot.scale,foot.scale);
 if(typeof c.ellipse==='function'){c.fillStyle='#06101788';c.beginPath();c.ellipse(0,-1,15,3.2,0,0,Math.PI*2);c.fill();}
 if(pose&&pose.kind!=='pickup'){
  // Articulated torso from the existing idle sprite; feet remain planted.
  const split=47;c.drawImage(atlas,frame*64,row*80+split,64,80-split,-32,-80+split,64,80-split);
  c.save();c.translate(0,-80+split);c.rotate(pose.lean);c.drawImage(atlas,frame*64,row*80,64,split,-32,-split,64,split);c.restore();
  const y=pose.kind==='clean'?-46:-37,x=13+pose.reach*8;
  if(pose.kind==='clean'){rect(c,x,y,7,5,'#c7c4b1');rect(c,x+1,y+1,4,2,'#e1decb');}
  else if(pose.kind==='repair'){livingLine(c,x,y,x+7,y-6,'#a8b1aa',2);rect(c,x+5,y-7,4,2,'#859790');}
 }else c.drawImage(atlas,frame*64,row*80,64,80,-32,-80,64,80);
 if(s.presence?.lantern&&!s.presence.finished){
  const y=row===3?-20:row===2?-35:-40;
  glow(c,17,y+6,25,'#f8dca56b');rect(c,14,y,8,11,'#5e4930');rect(c,16,y+2,4,7,'#ffd991');
 }
 c.restore();return true;
}


// Logical x remains unchanged in saves; this layer projects it into painted scene space.
// Walk nodes: [logical x, painted x, foot y, sprite scale].
export const SCENE_LAYOUTS=Object.freeze({
 dock:{walk:[[28,28,299,1.08],[612,612,299,1.08]],anchors:{letter:[200,291]}},
 path:{walk:[[28,60,338,1.12],[145,145,335,1.08],[370,370,310,.94],[480,480,278,.82],[550,550,230,.72],[612,603,171,.55]],anchors:{islandRoad:[145,300],oil:[370,301]}},
 hall:{walk:[[28,28,310,1.38],[75,91,310,1.38],[180,177,310,1.38],[285,255,310,1.38],[380,369,310,1.38],[480,493,310,1.38],[612,612,310,1.38]],anchors:{bedDoor:[91,198],rules:[177,162],kitchenDoor:[255,198],cellarDoor:[369,198],stairs:[493,252]}},
 store:{walk:[[28,28,356,1.42],[180,130,356,1.42],[185,135,356,1.42],[210,160,344,1.42],[280,280,344,1.42],[420,450,344,1.42],[612,612,344,1.42]],anchors:{fuse:[130,309],reserve:[280,318],generator:[450,173]}},
 radio:{walk:[[28,28,330,1.48],[125,125,330,1.48],[300,267,330,1.48],[480,490,330,1.48],[612,612,330,1.48]],anchors:{codebook:[125,301],radio:[267,161],journal:[490,245]}},
 lamp:{walk:[[28,28,340,1.18],[612,612,340,1.18]],anchors:{lamp:[320,259],lenslog:[120,307]}},
 bedroom:{walk:[[28,28,330,1.18],[185,186,330,1.18],[440,575,330,1.18],[612,612,330,1.18]],anchors:{bed:[186,229],mirror:[575,151]}},
 kitchen:{walk:[[28,28,339,1.18],[185,153,339,1.18],[420,442,339,1.18],[612,612,339,1.18]],anchors:{meal:[153,216],cloth:[442,254]}},
 cellar:{walk:[[28,28,330,1.16],[95,95,330,1.16],[180,193,330,1.16],[390,400,330,1.16],[500,500,330,1.16],[612,612,330,1.16]],anchors:{handlamp:[95,306],spare:[193,309],log:[400,243],coil:[500,304]}},
 chapel:{walk:[[28,28,270,1.20],[180,195,280,1.20],[245,303,310,1.20],[360,410,302,1.20],[445,557,275,1.20],[555,595,275,1.20],[612,612,275,1.20]],anchors:{parish:[303,254],bells:[557,115],cryptDoor:[595,221]},foreground:[[[0,239],[152,239],[152,252],[198,252],[198,360],[0,360]],[[435,254],[475,254],[475,239],[640,239],[640,360],[435,360]]]}
});
export function sceneProjection(room,x,painted=true){
 const logical=Number.isFinite(x)?Math.max(28,Math.min(612,x)):28,layout=painted?SCENE_LAYOUTS[room]:null;
 if(!layout)return {x:logical,y:289,scale:1};
 const nodes=layout.walk;
 for(let i=1;i<nodes.length;i++){const a=nodes[i-1],b=nodes[i];if(logical<=b[0]){const f=(logical-a[0])/(b[0]-a[0]);return {x:a[1]+(b[1]-a[1])*f,y:a[2]+(b[2]-a[2])*f,scale:a[3]+(b[3]-a[3])*f};}}
 const n=nodes[nodes.length-1];return {x:n[1],y:n[2],scale:n[3]};
}
export function sceneAnchor(room,item,painted=true){
 const foot=sceneProjection(room,item.x,painted),p=painted?SCENE_LAYOUTS[room]?.anchors[item.id]:null;
 return p?{x:p[0],y:p[1]}:{x:foot.x,y:Math.max(20,foot.y-35*foot.scale)};
}
export function sceneGuidePoint(s,room,g){
 if(!pixelSceneImage(s)||!SCENE_LAYOUTS[s.room])return {x:g.x,y:237.6};
 if(g.kind==='edge'){const p=sceneProjection(s.room,g.x);return {x:p.x,y:p.y-64*p.scale};}
 const item=room.items.find(i=>i.x===g.x&&i.label===g.label)||room.items.find(i=>i.x===g.x);
 const p=sceneAnchor(s.room,item||{x:g.x,id:''});return {x:Math.max(15,Math.min(625,p.x)),y:Math.max(32,p.y-22)};
}
function sceneItemVisible(s,i){
 return (!i.ghostOnly||s.ghost)&&(!i.presenceOnly||s.presence)&&(!i.directorOnly||s.ghost)&&!s.items.includes(i.id)&&!(i.id==='reserve'&&s.night?.events.refueled)&&!(i.id==='cloth'&&s.night?.events.cleaned)&&!(i.id==='spare'&&s.night?.events.repaired);
}
function drawSceneProps(c,room,s){
 const loose=new Set(['letter','oil','fuse','reserve','journal','codebook','lenslog','cloth','spare','handlamp','coil','log','parish']);
 for(const item of room.items){
  if(!sceneItemVisible(s,item)||!loose.has(item.id))continue;
  const {x,y}=sceneAnchor(s.room,item),paper=['letter','journal','codebook','lenslog','coil','log','parish'].includes(item.id);
  if(paper){rect(c,x-5,y-3,10,7,'#99886a');rect(c,x-4,y-2,8,5,'#c7b794');rect(c,x-3,y,6,1,'#77684e');}
  else if(item.id==='oil'||item.id==='reserve'){rect(c,x-5,y-11,10,12,'#666950');rect(c,x-3,y-13,6,3,'#9b9679');rect(c,x-3,y-8,2,7,'#a4a183');}
  else if(item.id==='handlamp'){rect(c,x-4,y-8,8,9,'#806846');rect(c,x-2,y-6,4,5,'#d7c58d');}
  else {rect(c,x-5,y-3,10,6,item.id==='cloth'?'#b9b1a1':'#8c7960');rect(c,x-3,y-2,6,1,'#d0bea0');}
 }
}
function drawSceneForeground(c,s,motion){
 const foot=motion?.visual??sceneFoot(s.room,s.x,motion?.depth??0),masks=[...(SCENE_LAYOUTS[s.room]?.foreground??[]),...(DEPTH_LAYOUTS[s.room]?.occlusion??[]).filter(layer=>foot.y<layer.base).map(layer=>layer.poly)],img=masks.length?pixelSceneImage(s):null;
 if(!img||typeof c.clip!=='function')return;
 c.save();c.beginPath();for(const polygon of masks){polygon.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();}
 c.clip();c.drawImage(img,0,0,640,360);c.restore();
}
function drawSceneHotspots(c,room,s,depth=0){
 const nearest=sceneNearestItem(s,room,depth,true);
 if(!nearest)return;const p=sceneAnchor(s.room,nearest),y=Math.max(15,p.y-9),x=p.x;
 poly(c,[[x,y-6],[x+6,y],[x,y+6],[x-6,y]],'#172329');poly(c,[[x,y-4],[x+4,y],[x,y+4],[x-4,y]],'#e3c88e');
}

// Travel choreography uses the same scene coordinates as the renderer.
// The state stays in the source room until the route finishes. No save fields.
const HALL_PORTALS=Object.freeze({
 bedDoor:{end:[91,267,1.22],seconds:.42},
 kitchenDoor:{end:[255,267,1.22],seconds:.42},
 cellarDoor:{end:[369,267,1.22],seconds:.42},
 stairs:{via:[493,267,1.28],end:[535,158,.88],seconds:1.05}
});
export function createSceneTravel(s,item,reduce=false,depth=0){
 const route=s.room==='hall'?HALL_PORTALS[item?.id]:null;
 if(!route||reduce)return null;
 const start=sceneFoot(s.room,s.x,depth);
 return {room:s.room,item:item.id,start,via:route.via??null,end:route.end,seconds:route.seconds,elapsed:0};
}
export function sceneTravelFrame(travel,dt){
 const elapsed=Math.min(travel.seconds,travel.elapsed+Math.max(0,Math.min(.05,Number.isFinite(dt)?dt:0)));
 const p=elapsed/travel.seconds;
 const a=[travel.start.x,travel.start.y,travel.start.scale],b=travel.end;
 const via=travel.via,split=.28;
 const from=via&&p>=split?via:a,to=via&&p<split?via:b;
 const u=via?(p<split?p/split:(p-split)/(1-split)):p;
 const visual={x:from[0]+(to[0]-from[0])*u,y:from[1]+(to[1]-from[1])*u,scale:from[2]+(to[2]-from[2])*u};
 return {...travel,elapsed,visual,done:elapsed>=travel.seconds};
}
export function sceneTravelReady(s){return !!pixelSceneImage(s);}

// First navigable-depth slice. Rectangles are physical footprint boundaries in
// the 640x360 painted scene; the masks are independent visual occlusion data.
// Original logical x remains the progression coordinate. Depth is transient.
export const DEPTH_LAYOUTS=Object.freeze({
 hall:{min:273,max:345,solids:[],occlusion:[]},
 radio:{min:230,max:345,solids:[[0,225,65,247],[140,213,350,245],[440,216,640,244],[480,238,551,267]],occlusion:[
  {base:267,poly:[[480,178],[545,178],[555,264],[480,264]]}
 ]},
 store:{min:254,max:356,solids:[[0,236,330,254],[0,242,67,299],[40,278,128,350]],occlusion:[
  {base:299,poly:[[0,242],[67,242],[67,299],[0,299]]},
  {base:350,poly:[[40,278],[128,278],[128,350],[40,350]]}
 ]}
});
export function sceneFoot(room,x,depth=0,painted=true){
 const p=sceneProjection(room,x,painted),layout=painted?DEPTH_LAYOUTS[room]:null;
 if(!layout)return p;
 const y=Math.max(layout.min,Math.min(layout.max,p.y+(Number.isFinite(depth)?depth:0)));
 return {...p,y,scale:Math.max(.5,Math.min(1.7,p.scale*(1+(y-p.y)*.002)))};
}
export function sceneWalkable(room,x,y){
 const l=DEPTH_LAYOUTS[room];if(!l)return true;
 if(!Number.isFinite(x)||!Number.isFinite(y)||y<l.min||y>l.max)return false;
 const r=5;
 return !l.solids.some(([a,b,c,d])=>x>a-r&&x<c+r&&y>b-r&&y<d+r);
}
export function stepSceneDepth(room,x,depth,dx,dy){
 x=Number.isFinite(x)?x:28;dx=Number.isFinite(dx)?Math.max(-640,Math.min(640,dx)):0;dy=Number.isFinite(dy)?Math.max(-360,Math.min(360,dy)):0;
 const l=DEPTH_LAYOUTS[room];if(!l)return {x:x+dx,depth:0,blocked:false};
 const start=sceneFoot(room,x,depth);let px=x,y=start.y,blocked=false;
 // Substeps prevent sprint tunnelling; resolve the two axes separately.
 const n=Math.max(1,Math.ceil(Math.max(Math.abs(dx),Math.abs(dy))/2));
 for(let i=0;i<n;i++){
  const nx=px+dx/n,base=sceneProjection(room,px),next=sceneProjection(room,nx);
  const targetY=Math.max(l.min,Math.min(l.max,y+next.y-base.y));
  if(sceneWalkable(room,next.x,targetY)){px=nx;y=targetY;}else blocked=true;
  const ny=Math.max(l.min,Math.min(l.max,y+dy/n));
  if(sceneWalkable(room,sceneProjection(room,px).x,ny))y=ny;else blocked=true;
 }
 return {x:px,depth:y-sceneProjection(room,px).y,blocked};
}

// Interaction points are walkable standing positions, not decorative object
// anchors (which may be on walls or inside machinery). Shared by HUD, input
// and renderer. Original logical interaction radius remains a second gate.
export const INTERACTION_DEPTH=Object.freeze({
 hall:Object.freeze({bedDoor:292,rules:292,kitchenDoor:292,cellarDoor:292,stairs:292}),
 radio:Object.freeze({radio:278,journal:290,codebook:305}),
 store:Object.freeze({fuse:356,reserve:318,generator:296})
});
export function sceneApproach(room,item,painted=true){
 const p=sceneProjection(room,item.x,painted);
 const y=painted?INTERACTION_DEPTH[room]?.[item.id]:undefined;
 return {x:p.x,y:Number.isFinite(y)?y:p.y};
}
export function sceneInteraction(s,item,depth=0,painted=true){
 const dx=item.x-s.x,p=sceneFoot(s.room,s.x,depth,painted),target=sceneApproach(s.room,item,painted);
 if(!painted||!DEPTH_LAYOUTS[s.room])return {near:Math.abs(dx)<29,distance:Math.abs(dx),direction:dx>=0?'→':'←',target};
 const dy=target.y-p.y,visualDX=target.x-p.x;
 let clear=true;
 // Reject a reach through a solid footprint, even if both endpoints are close.
 const n=Math.max(1,Math.ceil(Math.hypot(visualDX,dy)/3));
 for(let k=1;k<=n;k++){if(!sceneWalkable(s.room,p.x+visualDX*k/n,p.y+dy*k/n)){clear=false;break;}}
 const near=Math.abs(dx)<29&&Math.abs(visualDX)<=36&&Math.abs(dy)<=24&&clear;
 let direction=Math.abs(dx)>=29||Math.abs(visualDX)>36?(dx>=0?'→':'←'):dy<0?'↑':'↓';
 // If the direct approach crosses furniture, return to the unobstructed
 // foreground baseline first; then resume the usual lateral navigation.
 if(!clear){const base=sceneProjection(s.room,s.x).y;if(Math.abs(p.y-base)>3)direction=p.y<base?'↓':'↑';else if(Math.abs(dx)>=1)direction=dx>0?'→':'←';}
 return {near,distance:Math.hypot(visualDX,dy),direction,target};
}
export function sceneNearestItem(s,room,depth=0,painted=true){
 return room.items.filter(i=>Math.abs(i.x-s.x)<29&&sceneItemVisible(s,i)&&sceneInteraction(s,i,depth,painted).near)
  .sort((a,b)=>sceneInteraction(s,a,depth,painted).distance-sceneInteraction(s,b,depth,painted).distance)[0];
}

// LIVING PIXEL: bounded, state-driven effects on the original painted art.
// All coordinates refer to the 640x360 PNG, not world progression x.
const LIVING_DOORS=Object.freeze({
 bedDoor:[68,133,48,125],kitchenDoor:[226,133,53,125],cellarDoor:[333,133,65,125]
});
export function livingFrame(s,t,reduce=false,portal=null){
 const time=reduce?0:Number.isFinite(t)?Math.max(0,t)%3600:0;
 const powered=!!s.powered,lit=!!s.lit;
 const progress=portal&&Number.isFinite(portal.progress)?Math.max(0,Math.min(1,portal.progress)):0;
 return {time,powered,lit,rotor:powered?time*3.8:0,
  meter:powered?Math.sin(time*2.7)*.23+.62:0,
  lens:lit?Math.sin(time*.85):0,light:.72+.18*Math.sin(time*1.6)+.10*Math.sin(time*3.1),
  door:!reduce&&s.room==='hall'&&Object.hasOwn(LIVING_DOORS,portal?.id)?{id:portal.id,open:Math.min(1,progress*2.6)}:null};
}
function livingLine(c,x1,y1,x2,y2,color,width=1){
 c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();
}
function livingEllipse(c,x,y,rx,ry,color){
 c.fillStyle=color;c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fill();
}
function drawLivingScene(c,s,t,reduce,motion){
 if(typeof c.ellipse!=='function'||typeof c.stroke!=='function'||typeof c.clip!=='function')return;
 const f=livingFrame(s,t,reduce,motion?.portal),img=pixelSceneImage(s),id=s.room;
 if(!img)return;
 c.save();
 if(id==='store'){
  // Rotate the central flywheel texture within its own elliptical surface.
  // Leave the shaft, outer casing and the painted frame stationary.
  if(f.powered){
   c.save();c.beginPath();c.ellipse(111,157,31,49,0,0,Math.PI*2);c.clip();
   c.translate(111,157);c.scale(31,49);c.rotate(f.rotor);c.drawImage(img,80,108,62,98,-1,-1,2,2);c.restore();
   for(const [x,y] of [[418,123],[447,123],[475,123]]){
    const a=-2.4+f.meter*2.7;livingLine(c,x,y,x+Math.cos(a)*7,y+Math.sin(a)*7,'#3e2d20',1);
   }
   for(let j=0;j<5;j++){const p=(f.time*.32+j/5)%1;livingEllipse(c,282+p*8,82-p*30,2+p*4,2+p*5,'rgba(137,151,145,'+(.10*(1-p))+')');}
  }
  rect(c,442,175,4,4,f.powered?'#c3efbd':'#843a31');
 }else if(id==='radio'){
  if(f.powered){
   const a=-Math.PI*.85+f.meter*Math.PI*.70;
   livingLine(c,265,103,265+Math.cos(a)*14,103+Math.sin(a)*14,'#f8d69c',1);
   glow(c,266,108,21,'#eeb75d36');
   for(let j=0;j<4;j++)rect(c,208+j*5,145,2,2,j<Math.round(f.meter*5)?'#b0d1a2':'#414b38');
  }else rect(c,244,90,42,27,'#0e171c44');
 }else if(id==='lamp'){
  if(f.lit){
   c.save();c.beginPath();c.ellipse(330,99,66,57,0,0,Math.PI*2);c.clip();
   const x=330+f.lens*65;
   grad(c,x-12,44,24,110,'#ffecb333','#ffb54a12');
   rect(c,x-2,48,4,101,'#fff5cd38');c.restore();
   glow(c,330,99,55,'#ffda8e24');
  }
 }else if(id==='hall'){
  // Reveal the recess behind the actual painted door and project its leaf.
  // The travel animation owns progress; opening never changes game state.
  if(f.door&&f.door.open>0){
   const [x,y,w,h]=LIVING_DOORS[f.door.id],p=f.door.open;
   rect(c,x,y,w,h,'#10181d');grad(c,x,y,w,h,'#10171d','#3f3023');
   const leaf=Math.max(3,Math.round(w*(1-p*.92)));
   c.drawImage(img,x,y,w,h,x,y,leaf,h);
   rect(c,x+leaf,y,2,h,'#a37b4c');if(w-leaf>2)rect(c,x+leaf+2,y+h-4,w-leaf-2,4,'#c29a5b33');
  }
  for(const [x,y] of [[129,104],[307,105],[439,104]])glow(c,x,y,30,'rgba(255,172,78,'+(.19*f.light)+')');
 }else if(id==='dock'||id==='path'){
  // Restrict foam to the sea strip, avoiding cliff, walkable path and sky.
  const region=id==='dock'?[139,203,570,233]:[50,166,229,199];
  c.save();c.beginPath();c.rect(region[0],region[1],region[2]-region[0],region[3]-region[1]);c.clip();
  for(let j=0;j<22;j++){const w=7+j%6*3,x=region[0]+(j*31+f.time*(13+j%3*3))%(region[2]-region[0]),y=region[1]+(j*7)%(region[3]-region[1]);rect(c,x,y,w,1,'#b4d7e04a');}
  c.restore();
 }
 c.restore();
}

// Interaction gestures are transient and never serialized. The original
// interaction is committed once, after the gesture, by the controller.
const CHARACTER_GESTURES=Object.freeze({
 oil:['pickup',.45,'RECOGIENDO'],fuse:['pickup',.45,'RECOGIENDO'],reserve:['pickup',.45,'RECOGIENDO'],
 cloth:['pickup',.45,'RECOGIENDO'],spare:['pickup',.45,'RECOGIENDO'],
 generator:['repair',.72,'MANIPULANDO GENERADOR'],radio:['tune',.55,'AJUSTANDO RADIO'],
 lamp:['clean',.68,'MANIPULANDO LENTE']
});
export function createCharacterGesture(s,item,probe,result,reduce=false){
 const spec=CHARACTER_GESTURES[item?.id];
 if(reduce||!spec||!probe||probe.room!==s.room)return null;
 // Only defer successful actions. Rejections and no-ops give immediate feedback.
 const changed=JSON.stringify(s)!==JSON.stringify(probe);
 if(!changed&&!result?.radio&&!result?.ghostRadio&&!result?.chapter)return null;
 const [kind,seconds,label]=spec;
 return {room:s.room,item:item.id,kind,seconds,label,elapsed:0};
}
export function stepCharacterGesture(g,dt){
 const elapsed=Math.min(g.seconds,g.elapsed+Math.max(0,Math.min(.05,Number.isFinite(dt)?dt:0)));
 return {...g,elapsed,done:elapsed>=g.seconds};
}
export function characterGesturePose(g){
 const p=Math.max(0,Math.min(1,g.elapsed/g.seconds)),weight=Math.sin(Math.PI*p);
 return {kind:g.kind,lean:weight*(g.kind==='repair'?.17:.11),reach:weight*(.5+.5*Math.sin(p*8*Math.PI)),p};
}

// Original palette-indexed creature artwork. Rows are centered within the
// native sprite; the renderer never changes the collision/encounter state.
const PRESENCE_SPRITES=Object.freeze({
 warden:{size:3,palette:{a:'#101920',b:'#22343b',c:'#405359',d:'#68726a',e:'#b9ad83',f:'#83735c',g:'#30302c'},rows:[
 'aaa','abbbba','abccccba','abdcddcba','abdeeedcba','abdcfddcba','abbbfbbbba',
 'aabcbgbcbaa','aabccgbccbaa','aaabccggbccbaaa','aabccbgfgbccbaa','abcbcbgfgbcbcbba',
 'abcbcbgfgbcbcbba','abcbcbgfgbcbcbba','abcbcbgggbcbcbba','abcbcbgggbcbcbba',
 'abcbcbgfgbcbcbba','abcbcbgggbcbcbba','abbcbcgcbcbcbba','abbcbcgcbcbcbba',
 'abbcbbgcbbccbba','abbbcbgcbbcbbaa','abcbcbacbcbcbba','abcbbaacbbcbba',
 'abcbbaacbbcbbaa','abbbbaacbbbbba','abbaaaacbbbbaaa','abaa aabbbaa','aaa aaa'
 ]},
 listener:{size:3,palette:{a:'#111e22',b:'#263e3b',c:'#405d54',d:'#738376',e:'#d2a27d',f:'#9c8b73',g:'#193031'},rows:[
 'aaa     aaa','abbba   abbba','abccba abccba','abcccbabcccbba','abcccdcccccbba',
 'aabccdcdcdccbbaa','abbccddffddcccbbaa','abbcddfefdcccbbaa','aabccdfggfdccbbaa',
 'abbbccdfggfdccbbbba','abbbccddffddccbbbba','abcccbccddccbbcccba',
 'abccbaabccbaaabccba','abccbaaabbbaaabccba','abccba abbba abccba',
 'abccba abbba abccba','abbba  abba  abbba','aba   abba   aba','aa     aa     aa'
 ]},
 mimic:{size:2.5,palette:{a:'#131d23',b:'#2c3537',c:'#525850',d:'#777970',e:'#b8b2a1',f:'#8f4143',g:'#9c8c74'},rows:[
 'aaaa','abbbba','abcddcba','abdeedba','abdeeedba','abdfefedba','abdeeedba','abdeedba',
 'abddba','abccba','abbccbbba','abccgccbba','abccgcccba','abccgcccba',
 'abccggcccba','abccgcccba','abccgcccba','abccgcccba','abccgcccba',
 'abccgcccba','abccgcccba','abccgcccba','abccgcccba','abccgcccba',
 'abbcbcbba','abbcbcbba','abbcbcbba','abbb bbba','abba abba','abba abba','aaaa aaaa'
 ]}
});
export function presenceCreatureFrame(s,t=0,reduce=false){
 const p=s.presence,kind=['warden','listener','mimic'][p?.stage-1];
 if(!kind||['crypt','cistern','refuge'][p.stage-1]!==s.room||p.finished||p.failed)return null;
 const time=reduce?0:Number.isFinite(t)?Math.max(0,t)%3600:0;
 const alert=Math.max(0,Math.min(1,(p.awareness||0)/100));
 const x=Math.max(35,Math.min(605,Number.isFinite(p.entityX)?p.entityX:440));
 const frightened=kind==='warden'&&p.lantern,active=kind==='listener'?alert>.35:kind==='mimic'?!!p.lantern:!frightened;
 return {kind,x,y:288,alert,active,frightened,phase:time*(active?6:2),facing:s.x<x?-1:1};
}
export function drawPresenceCreature(c,s,t,reduce){
 const f=presenceCreatureFrame(s,t,reduce);if(!f)return;
 const sprite=PRESENCE_SPRITES[f.kind],size=sprite.size,height=sprite.rows.length;
 const wave=reduce?0:Math.sin(f.phase),bob=reduce?0:Math.round(Math.abs(wave)*(f.kind==='listener'?2:1));
 if(typeof c.ellipse==='function')livingEllipse(c,f.x,f.y-1,f.kind==='listener'?30:18,4,'#050d1588');
 c.save();c.translate(Math.round(f.x),f.y);c.scale(f.facing,1);
 for(let row=0;row<height;row++){
  const line=sprite.rows[row],center=(line.length-1)/2;
  for(let col=0;col<line.length;col++){
   const symbol=line[col],base=sprite.palette[symbol];if(!base)continue;
   const lower=row>height*.72,offset=lower?Math.round(wave*(col<center?-1:1)*(f.kind==='listener'?2:1)):Math.round(wave*(1-row/height));
   let color=base;
   if(symbol==='f'&&f.kind==='mimic')color=f.active?'#d77b70':'#765451';
   if(symbol==='e'&&f.kind==='warden'&&f.frightened)color='#d8d1b3';
   if(symbol==='e'&&f.kind==='listener'&&f.active)color='#e5c294';
   rect(c,(col-center)*size+offset,(row-height)*size-(lower?0:bob),size,size,color);
  }
 }
 c.restore();
 if(f.alert>.35||f.kind==='mimic'&&f.active)glow(c,f.x,f.y-height*size*.72,30,'#a13e352a');
}
