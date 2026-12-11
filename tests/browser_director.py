"""Chromium integration test: Director’s Cut, embedded modules, seeded dawn, controlled positions/time/storage.
Not a full playthrough or HTTP/PWA/physical controller test."""
from pathlib import Path
import re, os
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
html=re.sub(r'<script[^>]*>.*?</script>','',re.sub(r'<link[^>]*>','',(root/'index.html').read_text()))
code='\n'.join(re.sub(r'\bexport\s+','',re.sub(r'import\s*\{[^}]*\}\s*from\s*[\'\"][^\'\"]+[\'\"];','',(root/'src'/f).read_text())) for f in ['world.js','art.js','main.js'])
with sync_playwright() as pw:
 browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox']);page=browser.new_page(viewport={'width':1100,'height':900});errors=[];page.on('pageerror',lambda e: errors.append(str(e)));page.set_content(html);page.add_style_tag(content=(root/'style.css').read_text());page.evaluate("""()=>{let data=new Map();Object.defineProperty(window,'localStorage',{value:{getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,String(v))}});let cb,t=0;window.requestAnimationFrame=f=>{cb=f;return 1};window.advance=(ms=50)=>{for(let i=0;i<Math.ceil(ms/50);i++){t+=50;let f=cb;cb=null;if(f)f(t);}};}""");page.add_script_tag(content="(()=>{\n"+code+"\nwindow.qaState=()=>JSON.parse(JSON.stringify(s));window.qaSeed=()=>{s=NEW();s.items=['oil','fuse'];s.notes=['signal'];s.signal=true;beginNight(s);Object.assign(s.night,{elapsed:540,finished:true});Object.assign(s.night.events,{cleaned:true,repaired:true,heard:true,seen:true});ending();};window.qaAt=(room,x)=>{if(!enter(s,room,x))throw Error('invalid room');};window.qaTide=(m)=>s.island.minutes=m;})();")
 def click(label): page.get_by_role('button',name=label,exact=True).click();page.evaluate('advance()')
 def state():return page.evaluate('qaState()')
 def at(room,x):page.evaluate('([r,x])=>{qaAt(r,x);advance()}',[room,x])
 def action(label):
  assert label in page.locator('#prompt').inner_text(),(label,state(),page.locator('#prompt').inner_text());page.keyboard.press('e');page.evaluate('advance()')
 page.evaluate('qaSeed();advance()');click('Explorar Blacktide');action('Camino al pueblo');assert state()['room']=='village'
 at('village',125);action('capilla');at('chapel',245);action('Registro parroquial');click('Cerrar');at('chapel',445);action('Campanas');click('ALTO');click('BAJO');click('ALTO');click('Confirmar ritual');assert 'No responde' in page.locator('#puzzle-error').inner_text();click('BAJO');click('ALTO');click('BAJO');click('Confirmar ritual');assert state()['island']['bells']
 at('house',220);action('Carta náutica');click('Cerrar');at('harbor',450);action('Manifiesto');click('Cerrar');at('harbor',240);action('almacén portuario');at('warehouse',325);action('Cofre');click('Avanzar rueda 1');click('Avanzar rueda 1');click('Avanzar rueda 1');click('Avanzar rueda 1');click('Avanzar rueda 2');click('Retroceder rueda 3');click('Retroceder rueda 3');click('Retroceder rueda 3');click('Confirmar mecanismo');at('forest',300);action('Inscripción');click('Cerrar');at('watch',320);action('Baliza');click('Avanzar selector');click('Avanzar selector');click('Confirmar mecanismo');assert state()['island']['beacon'];print('PASS: dawn transition, doors, clues, puzzles and incorrect answer',flush=True)
 click('Mapa');click('Cala de la marea');assert 'marea baja' in page.locator('#panel').inner_text();click('Cerrar');at('tidal',500);page.evaluate('qaTide(150);advance()');action('Entrada a las cavernas');assert state()['room']=='tidal';at('tidal',165)
 for _ in range(10):
  if state()['island']['minutes']%360<90:break
  action('Tabla de mareas')
 at('tidal',500);action('Entrada a las cavernas');assert state()['room']=='cave';at('cave',180);action('Inscripción');click('Cerrar');at('cave',480);action('Compuerta');assert state()['room']=='ruin';at('ruin',320);action('monolito');click('Cerrar');assert state()['island']['finished'];assert page.get_by_role('heading',name='El umbral sumergido').is_visible();click('Volver al menú');click('Continuar');assert page.get_by_role('heading',name='El umbral sumergido').is_visible();assert not errors,errors;print('PASS: map, high tide, waiting, cave, ending and in-memory reload; no page errors',flush=True);
 click('Investigar las frecuencias');assert state()['ghost']['stage']==0;assert state()['room']=='ruin'
 routes=[('harbor',105,'customs','quarantine','wreck','PLOMO'),('village',60,'school','classroom','attic','TRES'),('watch',220,'signalhut','cliff','signalvault','OESTE'),('house',95,'workshop','darkroom','memorial','VIDRIO')]
 for parent,x,a,b,c,answer in routes:
  at(parent,x);action('Investigar:');assert state()['room']==a
  at(a,220);action('Leer pista');click('Cerrar');at(a,455);action('Advertencia');click('Cerrar')
  at(a,600);page.keyboard.down('d');page.evaluate('advance(300)');page.keyboard.up('d');assert state()['room']==b
  at(b,545);action('Resolver mecanismo');click(answer);click('Cerrar');assert 'dcSeal_'+a in state()['notes']
  at(b,600);page.keyboard.down('d');page.evaluate('advance(300)');page.keyboard.up('d');assert state()['room']==c
  at(c,320);action('Recuperar prueba');click('Cerrar');assert 'dcReward_'+a in state()['notes'];page.screenshot(path=str(root/'docs'/('director-'+c+'.png')))
  click('Mapa');assert page.locator('.island-map button.current').count()==1;click('Cerrar')
 assert len([n for n in state()['notes'] if n.startswith('dcReward_')])==4
 at('quarantine',320);page.evaluate('advance(8000)');assert state()['directorEncounter']['clarity']<100;page.screenshot(path=str(root/'docs'/'director-quarantine.png'))
 assert not errors,errors;print('PASS: all four optional expeditions, UI puzzle choices, keyboard room transitions, map, active hazard and four rewards; no page errors',flush=True);browser.close()
