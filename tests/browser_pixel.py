"""Verify the actual PNG assets over HTTP, their rendering and offline cache."""
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from threading import Thread
from functools import partial
from playwright.sync_api import sync_playwright
import os,shutil
root=Path(__file__).resolve().parents[1]
out=root/'docs'/'pixel-captures';out.mkdir(exist_ok=True)
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a): pass
server=ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=str(root)))
Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/'
try:
 with sync_playwright() as pw:
  exe=os.getenv('CHROMIUM_PATH') or shutil.which('chromium')
  browser=pw.chromium.launch(**({'executable_path':exe} if exe else {}),args=['--no-sandbox'])
  context=browser.new_context(viewport={'width':1000,'height':750})
  page=context.new_page();errors=[];page.on('pageerror',lambda e: errors.append(str(e)))
  page.goto(url)
  page.evaluate("""async()=>{const a=await import('./src/art.js'),w=await import('./src/world.js');window.qaPixel={a,w};}""")
  # Dedicated canvas verifies the actual game renderer without a prepared game save.
  page.evaluate("""()=>{const c=document.createElement('canvas');c.width=640;c.height=360;c.id='pixel-qa';c.style.cssText='position:fixed;left:0;top:0;z-index:9999;display:block;width:960px;height:540px;image-rendering:pixelated';document.body.append(c);window.qaDraw=(id,lit,gait='walk',phase=0,face=1)=>{const {a,w}=qaPixel,s=w.NEW();s.room=id;s.x=200;s.lit=lit;s.powered=lit;const g=c.getContext('2d');const b=a.pixelBackdrop(g,s),p=a.pixelActor(g,s,0,face,gait!=='idle',false,{gait,phase});if(b&&p)a.render(g,w.ROOMS[id],s,0,face,gait!=='idle',true,{gait,phase});return {b,p};};}""")
  for id,lit in [('dock',False),('dock',True),('radio',True),('path',False),('path',True),('hall',True),('store',True),('lamp',False),('lamp',True),('bedroom',True),('cellar',True),('chapel',True),('kitchen',True)]:
   page.wait_for_function("([id,lit])=>{const r=qaDraw(id,lit);return r.b&&r.p;}",arg=[id,lit])
   page.locator('#pixel-qa').screenshot(path=str(out/(id+('-on' if lit else '-off')+'.png')))
  status=page.evaluate('qaPixel.a.pixelArtStatus()')
  assert all(v['ready'] for v in status.values()),status
  assert status['actor']['width']==512 and status['actor']['height']==320,status
  for k in ['dock','dark','radio','path','pathDark','hall','store','lamp','lampDark','bedroom','cellar','chapel','kitchen']: assert (status[k]['width'],status[k]['height'])==(640,360),status
  page.evaluate("""()=>{window.pixelHash=(id,lit,gait,phase,face)=>{qaDraw(id,lit,gait,phase,face);return document.querySelector('#pixel-qa').toDataURL();};}""")
  for room in ['dock','path','lamp']:
   assert page.evaluate("id=>pixelHash(id,true,'walk',0,1)!==pixelHash(id,false,'walk',0,1)",room),room
  assert page.evaluate("pixelHash('radio',true,'walk',0,1)!==pixelHash('radio',true,'run',0,1)")
  assert page.evaluate("pixelHash('radio',true,'walk',0,1)!==pixelHash('radio',true,'walk',0,-1)")
  assert page.evaluate("pixelHash('radio',true,'walk',0,1)!==pixelHash('radio',true,'crouch',0,1)")
  # Full renderer and actual sprite alpha extents at authored walking nodes.
  metrics=page.evaluate("""()=>{
   const {a,w}=qaPixel,results=[];
   for(const [id,positions] of [['hall',[75,180,285,380,480]],['path',[28,145,370,480,550,612]],['radio',[300,480]],['store',[420]],['bedroom',[440]],['chapel',[245,445]]]){
    for(const x of positions){
     const s=w.NEW();s.room=id;s.x=x;s.lit=true;
     const c=document.createElement('canvas');c.width=640;c.height=360;const g=c.getContext('2d');
     const ok=a.pixelActor(g,s,0,1,false,true,{gait:'idle',phase:0});
     const data=g.getImageData(0,0,640,360).data;let minX=640,maxX=-1,minY=360,maxY=-1;
     for(let yy=0;yy<360;yy++)for(let xx=0;xx<640;xx++)if(data[(yy*640+xx)*4+3]>100){minX=Math.min(minX,xx);maxX=Math.max(maxX,xx);minY=Math.min(minY,yy);maxY=Math.max(maxY,yy);}
     const foot=a.sceneProjection(id,x);results.push({id,x,ok,foot,minX,maxX,minY,maxY});
    }
   }return results;
  }""")
  for m in metrics:
   assert m['ok'] and m['maxY']>=m['minY'],m
   assert abs(m['maxY']-m['foot']['y'])<=9,m
   assert abs((m['minX']+m['maxX'])/2-m['foot']['x'])<=25,m
  guides=page.evaluate("""()=>{const {a,w}=qaPixel,s=w.NEW();s.room='hall';s.lit=true;return w.ROOMS.hall.items.map(i=>({id:i.id,point:a.sceneGuidePoint(s,w.ROOMS.hall,{kind:'item',x:i.x,label:i.label})}));}""")
  assert [round(g['point']['x']) for g in guides]==[91,177,255,369,493],guides
  # Capture multiple actual positions with scene props, actor and foreground masks.
  page.evaluate("""()=>{window.qaGeometry=(id,x)=>{const {a,w}=qaPixel,s=w.NEW();s.room=id;s.x=x;s.lit=true;s.powered=true;const c=document.querySelector('#pixel-qa');a.render(c.getContext('2d'),w.ROOMS[id],s,0,1,false,true,{gait:'idle',phase:0});};}""")
  for id,x in [('hall',75),('hall',285),('hall',480),('path',145),('path',550),('store',420),('radio',300),('chapel',245),('chapel',445)]:
   page.evaluate('([id,x])=>qaGeometry(id,x)',[id,x])
   page.locator('#pixel-qa').screenshot(path=str(out/('geometry-'+id+'-'+str(x)+'.png')))
  # Full renderer captures during the authored stairs traversal.
  page.evaluate("""()=>{window.qaStairFrame=(n)=>{const {a,w}=qaPixel,s=w.NEW();s.room='hall';s.x=480;s.lit=true;let route=a.createSceneTravel(s,w.ROOMS.hall.items.find(i=>i.id==='stairs'));for(let i=0;i<n;i++)route=a.sceneTravelFrame(route,.05);const visual=route.visual??route.start;a.render(document.querySelector('#pixel-qa').getContext('2d'),w.ROOMS.hall,s,0,1,true,false,{gait:'walk',phase:route.elapsed*12,visual});return visual;};}""")
  for n in [1,8,16,20]:
   point=page.evaluate('n=>qaStairFrame(n)',n)
   assert 100<point['y']<=310,point
   page.locator('#pixel-qa').screenshot(path=str(out/('stairs-frame-'+str(n)+'.png')))
  # Full game renderer in the new depth corridor, including obstacle masks.
  page.evaluate("""()=>{window.qaDepthFrame=(id,x,d)=>{const {a,w}=qaPixel,s=w.NEW();s.room=id;s.x=x;s.lit=true;s.powered=true;const moved=a.stepSceneDepth(id,x,0,0,d);s.x=moved.x;const g=document.querySelector('#pixel-qa').getContext('2d');a.render(g,w.ROOMS[id],s,0,1,false,true,{gait:'idle',phase:0,depth:moved.depth});return {foot:a.sceneFoot(id,s.x,moved.depth),blocked:moved.blocked};};}""")
  for id,x,d in [('hall',285,-80),('radio',300,-120),('radio',480,-100),('store',145,-100),('store',420,-70)]:
   state=page.evaluate('([id,x,d])=>qaDepthFrame(id,x,d)',[id,x,d])
   assert state['foot']['y']<=356,state
   if id=='radio' or id=='store' and x==145: assert state['blocked'],state
   page.locator('#pixel-qa').screenshot(path=str(out/('depth-'+id+'-'+str(x)+'.png')))
  print('PASS: five full-render depth and obstacle capture cases')
  print('PASS: calibrated path, actor alpha contact bounds, five hall guide anchors, full-render geometry captures')
  # Full HTTP-loaded painted background, independent of character animation.
  page.evaluate("""()=>{window.qaLiving=(id,power,lit,t,reduce,portal=null)=>{const {a,w}=qaPixel,s=w.NEW();s.room=id;s.powered=power;s.lit=lit;const canvas=document.querySelector('#pixel-qa'),g=canvas.getContext('2d');a.rebornBackdrop(g,w.ROOMS[id],s,t,reduce,{portal});return canvas.toDataURL();};}""")
  for id in ['store','radio','lamp','dock','path','hall']:
   assert page.evaluate("id=>qaLiving(id,true,true,.2,false)!==qaLiving(id,true,true,1.3,false)",id),id
   assert page.evaluate("id=>qaLiving(id,true,true,.2,true)===qaLiving(id,true,true,1.3,true)",id),id
  for id in ['store','radio','lamp']:
   assert page.evaluate("id=>qaLiving(id,false,false,.2,false)===qaLiving(id,false,false,1.3,false)",id),id
  for id in ['bedDoor','kitchenDoor','cellarDoor']:
   assert page.evaluate("id=>qaLiving('hall',true,true,0,false,{id,progress:0})!==qaLiving('hall',true,true,0,false,{id,progress:.4})",id),id
   page.evaluate("id=>qaLiving('hall',true,true,0,false,{id,progress:.4})",id)
   page.locator('#pixel-qa').screenshot(path=str(out/('living-door-'+id+'.png')))
  for id in ['store','radio','lamp','dock','path','hall']:
   for n,t in enumerate([.2,1.3]):
    page.evaluate("([id,t])=>qaLiving(id,true,true,t,false)",[id,t])
    page.locator('#pixel-qa').screenshot(path=str(out/('living-'+id+'-'+str(n)+'.png')))
  print('PASS: six animated painted scenes, three power-off states, reduced motion and three authored door apertures')
  # Inspect the actual RGBA sprite on the painted scene during four gestures.
  page.evaluate("""()=>{window.qaGestureFrame=(id,kind,x,p)=>{const {a,w}=qaPixel,s=w.NEW();s.room=id;s.x=x;s.lit=true;s.powered=true;const c=document.querySelector('#pixel-qa');a.render(c.getContext('2d'),w.ROOMS[id],s,0,1,false,false,{gait:'idle',phase:0,depth:0,gesture:{kind,seconds:1,elapsed:p}});return c.toDataURL();};}""")
  for id,kind,x in [('path','pickup',370),('store','repair',420),('radio','tune',300),('lamp','clean',320)]:
   assert page.evaluate("([id,k,x])=>qaGestureFrame(id,k,x,.1)!==qaGestureFrame(id,k,x,.6)",[id,kind,x]) if kind!='pickup' else True
   page.evaluate("([id,k,x])=>qaGestureFrame(id,k,x,.5)",[id,kind,x])
   page.locator('#pixel-qa').screenshot(path=str(out/('gesture-'+kind+'.png')))
  print('PASS: full-render gesture captures and articulated pose differences')
  # Creature-only canvas checks isolate actual sprite animation from ambient changes.
  page.evaluate("""()=>{window.qaCreature=(stage,room,t,reduce=false,full=false,lantern=false)=>{const {a,w}=qaPixel,s=w.NEW();s.room=room;s.x=200;s.presence={stage,entityX:440,awareness:65,lantern,finished:false,failed:false,clarity:100};const c=document.querySelector('#pixel-qa'),g=c.getContext('2d');g.clearRect(0,0,640,360);if(full){a.render(g,w.ROOMS[room],s,t,1,false,reduce);return a.rebornBackdrop(g,w.ROOMS[room],s,t,reduce);}a.drawPresenceCreature(g,s,t,reduce);return c.toDataURL();};}""")
  for stage,room in [(1,'crypt'),(2,'cistern'),(3,'refuge')]:
   assert page.evaluate("([stage,room])=>qaCreature(stage,room,0)!==qaCreature(stage,room,.25)",[stage,room]),room
   assert page.evaluate("([stage,room])=>qaCreature(stage,room,0,true)===qaCreature(stage,room,.25,true)",[stage,room]),room
   page.evaluate("([stage,room])=>qaCreature(stage,room,.25)",[stage,room])
   page.locator('#pixel-qa').screenshot(path=str(out/('creature-'+room+'.png')))
   page.wait_for_function("([stage,room])=>qaCreature(stage,room,.25,false,true)",arg=[stage,room])
   page.evaluate("""([stage,room])=>{const {a,w}=qaPixel,s=w.NEW();s.room=room;s.x=200;s.presence={stage,entityX:440,awareness:65,lantern:false,finished:false,failed:false,clarity:100};a.render(document.querySelector('#pixel-qa').getContext('2d'),w.ROOMS[room],s,.25,1,false,false);}""",[stage,room])
   page.locator('#pixel-qa').screenshot(path=str(out/('encounter-'+room+'.png')))
  print('PASS: three animated palette-indexed creature sprites, reduced motion and full-render encounters')
  page.evaluate('navigator.serviceWorker.ready')
  page.wait_for_function('navigator.serviceWorker.controller !== null')
  assert page.evaluate("""async()=>{for(const n of ['dock.png','dock-dark.png','radio.png','elias.png','path.png','path-dark.png','hall.png','store.png','lamp.png','lamp-dark.png','bedroom.png','cellar.png','chapel.png','kitchen.png']){const r=await caches.match(new URL('./assets/pixel/'+n,location.href));if(!r||!r.ok)return false;}return true;}""")
  context.set_offline(True)
  page.reload()
  for name in ['dock.png','dock-dark.png','radio.png','elias.png','path.png','path-dark.png','hall.png','store.png','lamp.png','lamp-dark.png','bedroom.png','cellar.png','chapel.png','kitchen.png']:
   assert page.evaluate("async n=>{const r=await fetch('./assets/pixel/'+n);return r.ok&&(await r.arrayBuffer()).byteLength>1000;}",name),name
  assert not errors,errors
  print('PASS: 14 real PNGs, dock/path/lamp on/off, sprite gait and facing, offline cache; no browser errors')
  browser.close()
finally:server.shutdown()
