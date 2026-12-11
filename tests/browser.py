"""HTTP integration and PWA smoke test, requires unrestricted localhost."""
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from threading import Thread
from functools import partial
from playwright.sync_api import sync_playwright
import os
root=Path(__file__).resolve().parents[1]
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a): pass
server=ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=str(root)))
Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/'
try:
 with sync_playwright() as pw:
  browser=pw.chromium.launch(**({'executable_path':os.environ['CHROMIUM_PATH']} if os.environ.get('CHROMIUM_PATH') else {}));context=browser.new_context(viewport={'width':1100,'height':900});page=context.new_page();errors=[];page.on('pageerror',lambda e: errors.append(str(e)));page.goto(url);page.get_by_role('button',name='Nueva partida').click();page.keyboard.down('d');page.wait_for_timeout(1070);page.keyboard.up('d');page.keyboard.press('e');assert page.get_by_role('heading',name='Carta de relevo').is_visible();page.get_by_role('button',name='Cerrar',exact=True).click();page.get_by_role('button',name='Pausa').click();page.get_by_role('button',name='Guardar',exact=True).click();page.reload();assert page.get_by_role('button',name='Continuar').is_enabled();page.evaluate('navigator.serviceWorker.ready');page.wait_for_function('navigator.serviceWorker.controller !== null');context.set_offline(True);page.reload();assert page.get_by_role('button',name='Continuar').is_enabled();page.get_by_role('button',name='Continuar').click();assert page.locator('#location').inner_text()=='Embarcadero';assert not errors,errors;print('PASS: HTTP modules, real localStorage, offline PWA, no uncaught errors');browser.close()
finally: server.shutdown()
