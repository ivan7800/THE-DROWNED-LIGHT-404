"""Chromium UI integration via embedded source, for restricted-network runners.
Not an HTTP, real storage, or service-worker test. JS modules are concatenated
without import/export declarations; storage is an in-memory test double.
"""
from pathlib import Path
import re, os
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text();html=re.sub(r'<link[^>]*>','',html);html=re.sub(r'<script[^>]*>.*?</script>','',html)
code='\n'.join(re.sub(r'\bexport\s+','',re.sub(r'import\s*\{[^}]*\}\s*from\s*[\'\"][^\'\"]+[\'\"];','',(root/'src'/f).read_text())) for f in ['world.js','art.js','main.js'])
with sync_playwright() as pw:
 browser=pw.chromium.launch(**({'executable_path':os.environ['CHROMIUM_PATH']} if os.environ.get('CHROMIUM_PATH') else {}));page=browser.new_page(viewport={'width':1100,'height':900});errors=[];page.on('pageerror',lambda e: errors.append(str(e)));page.set_content(html);page.add_style_tag(content=(root/'style.css').read_text());page.evaluate("""()=>{let data=new Map();Object.defineProperty(window,'localStorage',{value:{getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,String(v))}});let cb,t=0;window.requestAnimationFrame=f=>{cb=f;return 1};window.advance=(ms)=>{for(let i=0;i<Math.ceil(ms/50);i++){t+=50;let f=cb;cb=null;if(f)f(t);}};}""");page.add_script_tag(content="(()=>{\n"+code+"\nwindow.qaState=()=>JSON.parse(JSON.stringify(s));})();");page.evaluate('advance(50)');
 def click(label): page.get_by_role('button',name=label,exact=True).click();page.evaluate('advance(50)')
 def state(): return page.evaluate('qaState()')
 def move(key,ms):
  page.keyboard.down(key);page.evaluate('(n)=>advance(n)',ms);page.keyboard.up(key);page.evaluate('advance(50)')
 def at(x):
  delta=x-state()['x'];move('d' if delta>0 else 'a',abs(delta)/112*1000)
 def action(label):
  assert label in page.locator('#prompt').inner_text(),(label,state(),page.locator('#prompt').inner_text());page.keyboard.press('e');page.evaluate('advance(50)')
 def edge(key,room):
  # Advance in small chunks to avoid walking through the target room.
  for i in range(25):
   if state()['room']==room:return
   move(key,300)
  raise AssertionError((room,state()))
 def wait_until(m):
  elapsed=state()['night']['elapsed'];page.evaluate('(n)=>advance(n)',max(0,m-elapsed)*500)
 click('Nueva partida');at(200);action('Carta');click('Cerrar');edge('d','path');at(370);action('Bidón');edge('d','hall');edge('d','store');at(180);action('Fusible');at(280);action('Reserva');at(420);action('Generador');edge('a','hall');at(480);action('Subir');edge('d','lamp');at(320);action('Mecanismo');edge('a','radio');at(300);action('Receptor');page.locator('#frequency').fill('1800');click('Sintonizar');assert 'estática' in page.locator('#radio-error').inner_text();page.locator('#frequency').fill('1891');click('Sintonizar');click('Cerrar');edge('d','lamp');at(320);action('Mecanismo');assert page.get_by_role('heading',name='La primera guardia').is_visible();click('Comenzar la guardia');print('PASS: introduction, movement, radio, start guard',flush=True)
 # collect cloth and spare then return to lamp before darkness threshold
 edge('a','radio');edge('a','hall');at(285);action('Cocina');at(420);action('Paño');edge('a','hall');at(380);action('Sótano');at(180);action('Caja');edge('a','hall');at(480);action('Subir');edge('d','lamp');at(320);wait_until(46);action('Mecanismo');assert state()['night']['lens']==100;print('PASS: new rooms, cloth, lens',flush=True)
 wait_until(146);assert not state()['powered'];edge('a','radio');edge('a','hall');edge('d','store');at(420);action('Generador');assert state()['powered'];edge('a','hall');at(480);action('Subir');edge('d','lamp');at(320);action('Mecanismo');assert state()['lit'];print('PASS: surge, repair, relight',flush=True)
 wait_until(251);edge('a','radio');at(300);action('Receptor');page.locator('#frequency').fill('1742');click('Sintonizar');click('Cerrar');assert state()['night']['events']['heard'];edge('a','hall');edge('d','store');at(420);action('Generador');assert state()['night']['events']['refueled'];edge('a','hall');at(75);action('Dormitorio');at(185);action('Cama');wait_until(366);at(440);action('Espejo');click('Cerrar');assert state()['night']['events']['seen'];print('PASS: second radio, reserve fuel, rest, reflection',flush=True)
 click('Inventario');assert page.get_by_role('heading',name='Inventario').is_visible();click('Cerrar');click('Pausa');click('Menú');click('Continuar');assert state()['night']['events']['seen'];wait_until(540);assert page.get_by_role('heading',name='Amanecer en Blacktide').is_visible(),state();print('PASS: in-memory save/continue and dawn',flush=True)
 click('Repetir guardia');assert state()['night']['elapsed']<1;page.screenshot(path=str(root/'docs'/'gameplay.png'));assert not errors,errors;print('PASS: restart, screenshot, no uncaught page errors',flush=True);browser.close()
