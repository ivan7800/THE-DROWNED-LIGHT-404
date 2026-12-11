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
  page.evaluate("""()=>{const c=document.createElement('canvas');c.width=640;c.height=360;c.id='pixel-qa';c.style.cssText='position:fixed;left:0;top:0;z-index:9999;display:block;width:960px;height:540px;image-rendering:pixelated';document.body.append(c);window.qaDraw=(id,lit,gait='walk',phase=0,face=1)=>{const {a,w}=qaPixel,s=w.NEW();s.room=id;s.x=200;s.lit=lit;s.powered=lit;const g=c.getContext('2d');const b=a.pixelBackdrop(g,s),p=a.pixelActor(g,s,0,face,gait!=='idle',false,{gait,phase});return {b,p};};}""")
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
