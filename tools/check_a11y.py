import asyncio, json
from playwright.async_api import async_playwright
BASE="http://localhost:8099"
AXE=open("node_modules/axe-core/axe.min.js").read()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path=__import__("os").environ.get("CHROME","/usr/bin/google-chrome"),args=["--no-sandbox","--autoplay-policy=no-user-gesture-required"])
        out={}
        for path in ["/","/work/","/process/","/about/","/contact/"]:
            pg=await b.new_page(viewport={"width":1440,"height":900}); bad=[]; errs=[]
            pg.on("response",lambda r: bad.append((r.status,r.url)) if r.status>=400 else None)
            pg.on("pageerror",lambda e: errs.append(str(e))); pg.on("console",lambda m: errs.append(m.text) if m.type=="error" else None)
            await pg.goto(BASE+path); await pg.wait_for_timeout(1200)
            await pg.add_script_tag(content=AXE)
            res=await pg.evaluate("axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21aa','best-practice']}).then(r=>r.violations.map(v=>({id:v.id,impact:v.impact,n:v.nodes.length,help:v.help,ex:v.nodes[0].html.slice(0,110)})))")
            fonts=await pg.evaluate("[...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family+' '+f.weight+' '+f.style).slice(0,9)")
            out[path]={"bad":bad,"errs":errs,"axe":res,"fonts_loaded":len(fonts)}
            await pg.close()
        print(json.dumps(out,indent=1)[:6000]); await b.close()
asyncio.run(main())
