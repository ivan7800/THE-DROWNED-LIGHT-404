"""RC5 UI integration in Chromium. Simulated time, pad and touch; no physical hardware."""
from pathlib import Path
import os,re,shutil
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
html=re.sub(r'<script[^>]*>.*?</script>','',re.sub(r'<link[^>]*>','',(root/'index.html').read_text()))
code='\n'.join(re.sub(r'\bexport\s+','',re.sub(r'import\s*\{[^}]*\}\s*from\s*[\'\"][^\'\"]+[\'\"];','',(root/'src'/f).read_text())) for f in ['world.js','art.js','main.js'])
with sync_playwright() as pw:
 exe=os.getenv('CHROMIUM_PATH') or shutil.which('chromium')
 browser=pw.chromium.launch(**({'executable_path':exe} if exe else {}),args=['--no-sandbox'])
 page=browser.new_page(viewport={'width':390,'height':844},has_touch=True,is_mobile=True)
 errors=[];page.on('pageerror',lambda e: errors.append(str(e)))
 page.set_content(html);page.add_style_tag(content=(root/'style.css').read_text())
 page.evaluate("""()=>{let data=new Map();Object.defineProperty(window,'localStorage',{value:{getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,String(v))}});let cb,t=0;Object.defineProperty(performance,'now',{value:()=>t});window.requestAnimationFrame=f=>{cb=f;return 1};window.advance=(ms=50)=>{for(let i=0;i<Math.ceil(ms/50);i++){t+=50;let f=cb;cb=null;if(f)f(t);}};window.pad={index:1,connected:true,mapping:'standard',axes:[0,0],buttons:Array.from({length:17},()=>({pressed:false}))};Object.defineProperty(navigator,'getGamepads',{value:()=>[null,pad]});}""")
 page.add_script_tag(content="(()=>{\n"+code+"\nwindow.qaMotion=()=>({...motion,x:s.x,room:s.room,mode});window.qaSave=()=>encodeSave(s);window.qaCinematic=(view)=>{if(view==='menu')menu();else if(view==='chapter')chapter();else if(view==='dawn'){s=NEW();s.items=['oil','fuse'];s.notes=['signal'];s.signal=true;beginNight(s);s.night.finished=true;ending();}else if(view==='document'){s=NEW();s.notes=['letter','rules'];note('rules',true);}};window.qaPremium=()=>{clearMovement();s=NEW();s.room='hall';s.items=['oil','fuse'];s.notes=['letter','rules'];s.powered=true;play();updatePremiumHud();};window.qaAudioMix=async(active,level)=>{audioStart();if(!audio||!ambience?.abyss)return null;await audio.resume();ambienceLevel=level;volume=.25;audio.gain.gain.value=volume;const state=NEW();state.room='crypt';state.x=400;state.presence={stage:1,entityX:440,awareness:60,lantern:false,hidden:false,finished:false,failed:false};const mix=abyssSoundscape(state,'run',20);ambience.abyss.lastUpdate=undefined;updateAbyssAudio(mix,active,audio.currentTime);return {mix:ambience.abyss.lastMix,layers:Object.keys(ambience.abyss.layers),state:audio.state};};window.qaAncient=(id)=>{clearMovement();s=NEW();s.items=['oil','fuse'];s.notes=['signal','parish','manifest','voices'];s.signal=true;beginNight(s);Object.assign(s.night,{elapsed:540,finished:true});Object.assign(s.night.events,{cleaned:true,repaired:true,heard:true,seen:true});startIsland(s);if(id==='crate'){enter(s,'warehouse',325);}else if(id==='beacon'){s.island.bells=true;s.island.crate=true;enter(s,'watch',320);}else{s.room=id==='valve'?'archive':'observatory';s.finale={stage:id==='valve'?0:3,failed:false,ending:null};s.notes.push(id==='valve'?'mercerLedger':'alignmentClue');}ancientMechanism(id);};window.qaMachinery=(id)=>{clearMovement();s=NEW();s.items=['oil','fuse'];s.room=id==='generator'?'store':'lamp';s.x=id==='generator'?420:320;if(id==='lamp'){s.signal=true;s.notes=['signal'];beginNight(s);s.night.events.fog=true;s.night.lens=35;s.items.push('cloth');}finishAction({id});};window.qaRadio=()=>{clearMovement();s=NEW();s.room='radio';s.x=300;s.items=['oil','fuse'];s.powered=true;s.lit=true;radio();};window.qaBells=()=>{clearMovement();s=NEW();s.items=['oil','fuse'];s.notes=['signal','parish'];s.signal=true;beginNight(s);Object.assign(s.night,{elapsed:540,finished:true});Object.assign(s.night.events,{cleaned:true,repaired:true,heard:true,seen:true});startIsland(s);enter(s,'chapel',445);chapelBells();};window.qaRaw=()=>JSON.parse(JSON.stringify(s));window.qaThreat=(stage,room,lantern,awareness)=>{clearMovement();s=NEW();s.room=room;s.x=400;s.presence={stage,entityX:440,awareness,lantern,finished:false,failed:false,hidden:false,clarity:100};mode='play';updatePresenceFeedback();};window.qaThreatHide=()=>{mode='modal';updatePresenceFeedback();};window.qaGesture=()=>gesture?{...gesture}:null;window.qaPortal=()=>({room:s.room,x:s.x,depth:depthOffset,travel:travel?.item??null,visual:travel?.visual??null});window.qaDepthRoom=(id,x)=>{clearMovement();s=NEW();s.room=id;s.x=x;depthOffset=0;reduce=false;sceneTravelReady=()=>true;play();};window.qaHall=()=>{clearMovement();s=NEW();s.room='hall';s.x=480;reduce=false;sceneTravelReady=()=>true;play();};})();")
 def advance(ms=50):page.evaluate('(n)=>advance(n)',ms)
 def state():return page.evaluate('qaMotion()')
 def key(k,down): (page.keyboard.down if down else page.keyboard.up)(k)
 advance();page.get_by_role('button',name='Nueva partida',exact=True).click();advance()
 assert page.locator('#motion-hud').is_visible()
 x=state()['x'];key('d',True);advance(500);key('d',False);advance();walk=state()['x']-x
 x=state()['x'];key('Shift',True);key('d',True);advance(500)
 assert state()['gait']=='run' and state()['stamina']<100
 key('d',False);key('Shift',False);advance();assert state()['x']-x>walk*1.5
 x=state()['x'];key('c',True);key('a',True);advance(500)
 assert state()['gait']=='crouch';key('a',False);key('c',False);advance();assert 20<x-state()['x']<40
 page.keyboard.press('Escape');advance();assert page.locator('#motion-hud').is_hidden();assert state()['velocity']==0
 paused=state();advance(1000);assert state()['stamina']==paused['stamina'] and state()['x']==paused['x']
 page.get_by_role('button',name='Reanudar').click();advance()
 page.evaluate('pad.axes[0]=1;pad.buttons[7].pressed=true;advance(300)');assert state()['gait']=='run'
 page.evaluate('pad.buttons[6].pressed=true;advance(200)');assert state()['gait']=='crouch'
 page.evaluate('pad.connected=false;advance(100)');assert state()['velocity']==0
 left=page.locator('[data-hold=left]');run=page.locator('[data-hold=run]')
 left.dispatch_event('pointerdown',{'pointerId':11,'pointerType':'touch'})
 run.dispatch_event('pointerdown',{'pointerId':12,'pointerType':'touch'})
 advance(250);assert state()['gait']=='run'
 left.dispatch_event('pointercancel',{'pointerId':11,'pointerType':'touch'})
 run.dispatch_event('pointercancel',{'pointerId':12,'pointerType':'touch'})
 x=state()['x'];advance(300);assert state()['x']==x
 assert page.evaluate('!Object.hasOwn(JSON.parse(qaSave()).state,"stamina")')
 assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
 page.set_viewport_size({'width':844,'height':390});advance();assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
 # Simulated asset readiness for portal logic; real PNG decode is covered by browser_pixel.
 page.evaluate('qaHall()')
 page.keyboard.press('e');advance(300)
 portal=page.evaluate('qaPortal()');assert portal['room']=='hall' and portal['travel']=='stairs' and portal['visual']['y']<310,portal
 page.keyboard.press('Escape');advance()
 assert page.evaluate('qaPortal().travel===null && qaPortal().room==="hall"')
 page.get_by_role('button',name='Reanudar').click();advance()
 page.keyboard.press('e');advance(1200)
 assert page.evaluate('qaPortal().room==="radio" && qaPortal().travel===null')
 key('a',True);advance(250);key('a',False);advance()
 assert page.evaluate('qaPortal().room==="hall" && Math.abs(qaPortal().x-480)<30')
 assert page.evaluate('!Object.hasOwn(JSON.parse(qaSave()).state,"travel")')
 print('PASS: staircase traversal, cancel on pause, arrival, return at stair and unchanged save schema')
 # Three painted rooms support manual depth, with keyboard, pad and touch.
 page.evaluate("qaDepthRoom('radio',300)")
 key('w',True);advance(2000);key('w',False);advance()
 p=page.evaluate('qaPortal()');assert -81<=p['depth']<=-75,p
 key('s',True);advance(500);key('s',False);advance()
 assert page.evaluate('qaPortal().depth')>p['depth']
 page.evaluate("qaDepthRoom('hall',180)")
 page.evaluate('pad.connected=true;pad.axes[0]=0;pad.axes[1]=-1;pad.buttons[6].pressed=false;pad.buttons[7].pressed=false;advance(300)')
 assert page.evaluate('qaPortal().depth')< -10
 page.evaluate('pad.connected=false;advance(100)')
 p=page.evaluate('qaPortal()')
 page.locator('[data-hold=down]').dispatch_event('pointerdown',{'pointerId':16,'pointerType':'touch'})
 advance(300)
 page.locator('[data-hold=down]').dispatch_event('pointercancel',{'pointerId':16,'pointerType':'touch'})
 assert page.evaluate('qaPortal().depth')>p['depth']
 assert page.evaluate('!Object.hasOwn(JSON.parse(qaSave()).state,"depth")')
 print('PASS: depth keyboard collision, gamepad vertical movement, touch and unchanged save schema')
 # The visible prompt and actual input use the same standing-position test.
 page.evaluate("qaDepthRoom('radio',300)")
 advance()
 assert 'Receptor marítimo' not in page.locator('#prompt').inner_text()
 before=page.evaluate('qaSave()')
 page.keyboard.press('e')
 assert 'Acércate' in page.locator('#toast').inner_text()
 assert page.evaluate('qaSave()')==before
 advance()
 assert 'Acércate' in page.locator('#toast').inner_text()
 key('w',True);advance(650);key('w',False);advance()
 assert 'Receptor marítimo' in page.locator('#prompt').inner_text()
 page.keyboard.press('e')
 assert 'corriente' in page.locator('#toast').inner_text()
 advance()
 assert 'corriente' in page.locator('#toast').inner_text()
 print('PASS: depth-aware prompt, out-of-reach rejection and real interaction input')
 # A real successful pickup is deferred until the gesture ends.
 page.evaluate("qaDepthRoom('path',370)")
 page.keyboard.press('e');advance(100)
 assert page.evaluate('qaGesture()?.kind')=='pickup'
 assert 'oil' not in __import__('json').loads(page.evaluate('qaSave()'))['state']['items']
 page.keyboard.press('Escape');advance()
 assert page.evaluate('qaGesture()') is None
 assert 'oil' not in __import__('json').loads(page.evaluate('qaSave()'))['state']['items']
 page.get_by_role('button',name='Reanudar').click()
 page.keyboard.press('e');advance(600)
 assert page.evaluate('qaGesture()') is None
 assert 'oil' in __import__('json').loads(page.evaluate('qaSave()'))['state']['items']
 print('PASS: pickup gesture defers commit, pause cancels, replay completes and save remains compatible')
 # Readout is updated through the actual UI controller and disappears on pause.
 page.evaluate("qaThreat(1,'crypt',true,0)")
 assert page.locator('#presence-feedback').get_attribute('data-state')=='repelled'
 assert 'repele' in page.locator('#presence-feedback').inner_text()
 page.evaluate("qaThreat(3,'refuge',true,0)")
 assert page.locator('#presence-feedback').get_attribute('data-state')=='contact'
 assert 'PELIGRO INMEDIATO' in page.locator('#presence-feedback').inner_text()
 page.evaluate('qaThreatHide()')
 assert page.locator('#presence-feedback').is_hidden()
 print('PASS: contextual encounter threat HUD and pause visibility')
 # RC7 instruments: real DOM interactions and canonical progression.
 page.evaluate('qaRadio()')
 page.locator('#radio-dial').evaluate("(el)=>{el.value=1880;el.dispatchEvent(new Event('input',{bubbles:true}))}")
 assert page.locator('#frequency').input_value()=='1880'
 assert page.locator('#radio-signal').get_attribute('value')=='78'
 page.get_by_role('button',name='Sintonizar',exact=True).click()
 assert 'estática' in page.locator('#radio-error').inner_text()
 assert not page.evaluate('qaRaw().signal')
 page.locator('#frequency').fill('1891.2')
 page.locator('#frequency').dispatch_event('change')
 assert page.locator('#radio-signal').get_attribute('value')=='0'
 page.get_by_role('button',name='Sintonizar',exact=True).click()
 assert not page.evaluate('qaRaw().signal')
 page.locator('#frequency').fill('')
 assert page.locator('#radio-signal').get_attribute('value')=='0'
 assert page.locator('#radio-signal-label').inner_text()=='FRECUENCIA NO VÁLIDA'
 page.locator('#frequency').fill('1891')
 page.locator('#frequency').dispatch_event('change')
 assert page.locator('#radio-signal').get_attribute('value')=='100'
 page.get_by_role('button',name='Sintonizar',exact=True).click()
 assert page.evaluate('qaRaw().signal')
 page.evaluate('qaBells()')
 for label in ['ALTO','BAJO','ALTO','Confirmar ritual']:
  page.get_by_role('button',name=label,exact=True).click()
 assert 'No responde' in page.locator('#puzzle-error').inner_text()
 assert not page.evaluate('qaRaw().island.bells')
 for label in ['BAJO','ALTO','BAJO','Confirmar ritual']:
  page.get_by_role('button',name=label,exact=True).click()
 assert page.evaluate('qaRaw().island.bells')
 print('PASS: mechanical radio dial, signal lock, wrong tuning, bell sequences and canonical commit')
 # Maintenance uses local steps; cancellation leaves resources unchanged.
 page.evaluate("qaMachinery('generator')")
 assert page.locator('#machinery-commit').is_disabled()
 page.get_by_role('button',name='Accionar arranque',exact=True).click()
 assert 'primero' in page.locator('#machinery-error').inner_text()
 page.get_by_role('button',name='Cargar combustible',exact=True).click()
 assert not page.evaluate('qaRaw().powered')
 page.get_by_role('button',name='Cerrar',exact=True).click()
 assert not page.evaluate('qaRaw().powered')
 page.evaluate("qaMachinery('generator')")
 for label in ['Cargar combustible','Instalar fusible','Accionar arranque']:
  page.get_by_role('button',name=label,exact=True).click()
 assert not page.evaluate('qaRaw().powered')
 page.locator('#machinery-commit').click()
 assert page.evaluate('qaRaw().powered')
 page.evaluate("qaMachinery('lamp')")
 for label in ['Limpiar sector izquierdo','Limpiar sector central','Limpiar sector derecho']:
  page.get_by_role('button',name=label,exact=True).click()
 assert page.evaluate('qaRaw().night.lens')==35
 page.locator('#machinery-commit').click()
 assert page.evaluate('qaRaw().night.lens')==100
 assert 'cloth' not in page.evaluate('qaRaw().items')
 print('PASS: generator ordered steps, cancellation, confirmation and lens maintenance')
 # Rotary mechanisms: real controls, wrong answer, reset and explicit commit.
 page.evaluate("qaAncient('crate')")
 page.get_by_role('button',name='Confirmar mecanismo',exact=True).click()
 assert 'No responde' in page.locator('#ancient-error').inner_text()
 assert not page.evaluate('qaRaw().island.crate')
 page.get_by_role('button',name='Retroceder rueda 1',exact=True).click()
 assert page.locator('.ancient-value').first.inner_text()=='9'
 page.get_by_role('button',name='Reiniciar',exact=True).click()
 assert page.locator('.ancient-value').all_inner_texts()==['0','0','0']
 for i,n in [(1,4),(2,1)]:
  for _ in range(n):page.get_by_role('button',name='Avanzar rueda '+str(i),exact=True).click()
 for _ in range(3):page.get_by_role('button',name='Retroceder rueda 3',exact=True).click()
 assert page.locator('.ancient-value').all_inner_texts()==['4','1','7']
 assert not page.evaluate('qaRaw().island.crate')
 page.get_by_role('button',name='Confirmar mecanismo',exact=True).click()
 assert page.evaluate('qaRaw().island.crate')
 page.evaluate("qaAncient('beacon')")
 for _ in range(2):page.get_by_role('button',name='Avanzar selector',exact=True).click()
 page.get_by_role('button',name='Confirmar mecanismo',exact=True).click()
 assert page.evaluate('qaRaw().island.beacon')
 for id,target in [('valve',1),('alignment',2)]:
  page.evaluate("(id)=>qaAncient(id)",id)
  for _ in range(target):page.get_by_role('button',name='Avanzar selector',exact=True).click()
  page.get_by_role('button',name='Confirmar mecanismo',exact=True).click()
  assert page.evaluate('qaRaw().finale.stage')==(1 if id=='valve' else 4)
 print('PASS: four rotary mechanisms, wrong answer, wrap, reset and canonical commit')
 # Real Web Audio graph, active threat, independent intensity and pause.
 mix=page.evaluate("qaAudioMix(true,.75)")
 assert mix is not None and mix['state']=='running',mix
 assert set(mix['layers'])=={'wave','rain','breath','machine'}
 assert mix['mix']['active'] and mix['mix']['heartbeat']
 assert not page.evaluate("qaAudioMix(true,0)")['mix']['active']
 assert not page.evaluate("qaAudioMix(false,.75)")['mix']['active']
 print('PASS: Web Audio environmental graph, threat mix, intensity zero and pause')
 # RC9: actual interface, material availability, journal order and map selection.
 page.evaluate('qaPremium();advance()')
 assert page.locator('.system-indicators').get_attribute('data-power')=='true'
 assert page.locator('[data-system=materials]').inner_text()=='2 MATERIALES'
 out=root/'docs'/'pixel-captures';out.mkdir(parents=True,exist_ok=True)
 page.screenshot(path=str(out/'premium-mobile-hud.png'))
 page.get_by_role('button',name='Inventario',exact=True).click()
 assert page.locator('.inventory-item').count()==5
 assert page.locator('.inventory-item[data-owned=true]').count()==2
 assert 'Bidón inicial' in page.locator('.inventory-item[data-owned=true]').first.inner_text()
 page.screenshot(path=str(out/'premium-mobile-inventory.png'))
 assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
 page.get_by_role('button',name='Cerrar',exact=True).click()
 page.get_by_role('button',name='Diario',exact=True).click()
 assert page.locator('.journal-entry').count()==2
 assert 'Cinco normas' in page.locator('.journal-entry').first.inner_text()
 page.screenshot(path=str(out/'premium-mobile-journal.png'))
 page.get_by_role('button',name='Cinco normas',exact=True).click()
 assert page.get_by_role('heading',name='Cinco normas').is_visible()
 page.get_by_role('button',name='Cerrar',exact=True).click()
 page.get_by_role('button',name='Mapa',exact=True).click()
 page.get_by_role('button',name='Embarcadero',exact=True).click()
 assert page.get_by_role('button',name='Embarcadero',exact=True).get_attribute('aria-pressed')=='true'
 assert 'Sendero' in page.locator('.map-detail').inner_text()
 assert page.evaluate('qaRaw().room')=='hall'
 page.screenshot(path=str(out/'premium-mobile-map.png'))
 page.get_by_role('button',name='Cerrar',exact=True).click()
 page.set_viewport_size({'width':1100,'height':900})
 page.evaluate('advance()')
 page.screenshot(path=str(out/'premium-desktop-hud.png'))
 page.get_by_role('button',name='Inventario',exact=True).click()
 page.screenshot(path=str(out/'premium-desktop-inventory.png'))
 assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
 page.get_by_role('button',name='Cerrar',exact=True).click()
 print('PASS: premium HUD, inventory availability, journal order, map selection, mobile and desktop')
 # Cinematic screen checks at actual portrait, landscape and desktop sizes.
 for width,height,label in [(390,844,'portrait'),(844,390,'landscape'),(1100,900,'desktop')]:
  page.set_viewport_size({'width':width,'height':height})
  for view in ['menu','chapter','document']:
   page.evaluate("(v)=>qaCinematic(v)",view)
   page.evaluate("advance()")
   page.wait_for_timeout(450)
   assert page.locator('#panel').get_attribute('data-view')==view
   assert page.locator('#panel').evaluate('el=>el.scrollTop')==0
   assert page.locator('#dialog-title').evaluate("el=>{const r=el.getBoundingClientRect();return r.top>=-1&&r.bottom<=innerHeight+1}")
   assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
   page.screenshot(path=str(out/('cinematic-'+label+'-'+view+'.png')))
 page.evaluate("qaCinematic('document')")
 assert 'DOCUMENTO 02' in page.locator('.document-stamp').inner_text()
 page.get_by_role('button',name='Volver al diario',exact=True).click()
 assert page.locator('.journal-entry').count()==2
 page.evaluate("qaCinematic('dawn')")
 assert page.locator('.chapter-caption').inner_text()=='GUARDIA SUPERADA'
 print('PASS: cinematic menu, archival documents, chapter presentation, scroll reset and three screen sizes')
 assert not errors,errors
 print('PASS: keyboard walk/sprint/crouch, stamina, pause, simulated pad triggers, disconnect, simultaneous touch and cancellation, unchanged save schema')
 browser.close()
