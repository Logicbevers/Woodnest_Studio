import asyncio
from playwright.async_api import async_playwright
B="http://localhost:8099"
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path=__import__("os").environ.get("CHROME","/usr/bin/google-chrome"),args=["--no-sandbox"])
        pg=await b.new_page(viewport={"width":1440,"height":900}); errs=[]
        pg.on("pageerror",lambda e:errs.append(str(e)))
        await pg.goto(B+"/work/"); await pg.wait_for_timeout(600)
        print("all",await pg.locator("#grid .card:visible").count(),await pg.inner_text("#workCount"))
        await pg.click("#chips [data-k=media]"); await pg.wait_for_timeout(300)
        print("media",await pg.locator("#grid .card:visible").count(),await pg.inner_text("#workCount"),await pg.get_attribute("#chips [data-k=media]","aria-current"))
        await pg.goto(B+"/work/#studies"); await pg.reload(); print("deep-link studies",await pg.locator("#grid .card:visible").count())
        await pg.locator("#grid .card:visible").first.click(); await pg.wait_for_timeout(300)
        print("lb open",await pg.evaluate("document.getElementById('lb').classList.contains('open')"),await pg.inner_text("#lbcap"))
        await pg.keyboard.press("ArrowRight"); print("next",await pg.inner_text("#lbcap")); await pg.keyboard.press("Escape")
        print("lb closed",not await pg.evaluate("document.getElementById('lb').classList.contains('open')"))
        await pg.goto(B+"/contact/"); await pg.wait_for_timeout(400)
        print("form fields",await pg.locator("#briefForm input,#briefForm select,#briefForm textarea").count())
        # mobile
        m=await b.new_page(viewport={"width":390,"height":844})
        for path in ["/","/work/","/process/","/about/","/contact/"]:
            await m.goto(B+path); await m.wait_for_timeout(500)
            sw=await m.evaluate("document.documentElement.scrollWidth"); print("mobile",path,"scrollW",sw)
        await m.click("#burger"); print("menu open",await m.evaluate("document.getElementById('nav').classList.contains('open')"))
        # no-JS
        ctx=await b.new_context(java_script_enabled=False); n=await ctx.new_page(); await n.goto(B+"/work/")
        print("noJS cards in DOM",await n.locator("#grid .card").count())
        print("errors",errs); await b.close()
asyncio.run(main())
