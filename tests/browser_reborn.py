"""Render actual RC4 assets in Chromium, preserving world coordinates.
This is component-level renderer QA, not a human playthrough.
"""
from pathlib import Path
import os,re
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
src='\n'.join(re.sub(r'\bexport\s+','',(root/'src'/f).read_text()) for f in ['world.js','art.js'])
out=root/'docs'/'reborn-captures';out.mkdir(exist_ok=True)
with sync_playwright() as pw:
    browser=pw.chromium.launch(**({'executable_path':os.environ['CHROMIUM_PATH']} if os.environ.get('CHROMIUM_PATH') else {}),args=['--no-sandbox'])
    page=browser.new_page(viewport={'width':960,'height':540})
    errors=[];page.on('pageerror',lambda e: errors.append(str(e)))
    page.set_content('<html><body style="margin:0;background:#111"><canvas id="canvas" width="640" height="360" style="width:960px;height:540px;image-rendering:pixelated"></canvas></body></html>')
    page.add_script_tag(content="(()=>{\n"+src+"""
    const canvas=document.querySelector('#canvas'),ctx=canvas.getContext('2d');
    window.rc4Draw=(id,frame=0,lit=true)=>{
      let s=NEW();s.room=id;s.powered=lit;s.lit=lit;s.x=320;
      const ready=rebornBackdrop(ctx,ROOMS[id],s,(frame+.25)/12,false);
      render(ctx,ROOMS[id],s,(frame+.25)/12,1,true,false);
      return ready;
    };
    window.rc4StateFrame=(id,change)=>{let s=NEW();s.room=id;s.powered=false;s.lit=change;s.island={minutes:change?180:0,beacon:change,crate:change};s.x=320;render(ctx,ROOMS[id],s,0,1,false,true);return canvas.toDataURL();};
    window.rc4Raster=()=>[...RAS.values()].filter(x=>x instanceof HTMLCanvasElement).length;
    window.rc4Images=()=>({scenes:[...rebornImages.values()].map(i=>[i.complete,i.naturalWidth]),actor:[...rebornActorImages.values()].map(i=>[i.complete,i.naturalWidth])});
    })();""")
    for id in ['dock','path','hall','store','radio','lamp','bedroom','kitchen','cellar','village','chapel','house','harbor','warehouse','forest','watch','tidal','cave','ruin']:
        page.evaluate('(id)=>rc4Draw(id)',id)
        page.wait_for_function('(id)=>rc4Draw(id)',arg=id,timeout=10000)
        page.wait_for_function('()=>rc4Images().actor.every(x=>x[0]&&x[1]>0)',timeout=10000)
        page.evaluate('(id)=>rc4Draw(id)',id)
        page.screenshot(path=str(out/(id+'.png')))
    for frame in range(12):
        page.evaluate('(f)=>rc4Draw("dock",f)',frame)
    page.wait_for_function('()=>rc4Images().actor.length===12&&rc4Images().actor.every(x=>x[0]&&x[1]>0)',timeout=10000)
    assert page.evaluate('rc4Images().scenes.every(x=>x[0]&&x[1]===640)')
    assert page.evaluate('rc4Raster()')==19
    for id in ['lamp','watch','tidal','warehouse']:
        assert page.evaluate('(id)=>rc4StateFrame(id,false)!==rc4StateFrame(id,true)',id),id
    assert not errors,errors
    print('PASS: nineteen decoded raster scenes and four state-dependent visual checks, twelve decoded actor frames, canvas render, no page errors')
    browser.close()
