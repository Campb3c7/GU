"""Rebuild the GU H&P fallback views from the live 3D models.

Run from the repository root with Python Playwright and Chromium installed.
Pass the local study server root as the first argument.
"""
import base64
import shutil
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright

folder = Path("atlas/stills")
folder.mkdir(parents=True, exist_ok=True)
with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path=shutil.which("chromium"))
    page = browser.new_page(viewport={"width": 1320, "height": 990}, device_scale_factor=1)
    page.route("https://fonts.googleapis.com/**", lambda route: route.fulfill(body="", content_type="text/css"))
    page.goto(sys.argv[1])
    session = page.context.new_cdp_session(page)
    page.add_style_tag(content="""
        .pp-view {max-width:1190px}
        .atlas-stage {width:1056px;border-radius:0;border:0}
        .atlas-tools {display:none}
        .atlas-window .pin {font-size:30px}
        html {scroll-behavior:auto}
    """)
    items = page.evaluate("""GU_PATHOPHYS.lectures.find(l=>l.id==='gu-history-physical')
        .groups.flatMap(group=>group.items.map(item=>item.slug))""")
    for slug in items:
        if len(sys.argv) > 2 and slug not in sys.argv[2:]:
            continue
        page.evaluate("slug=>GUPathophys.openItem('gu-history-physical|'+slug)", slug)
        stage = page.locator(".atlas-window")
        stage.locator("canvas").wait_for(timeout=15000)
        page.locator(".pin").wait_for()
        stage.scroll_into_view_if_needed()
        for index in range(page.locator(".atlas-steps button").count()):
            page.evaluate("""async index=>{
                const input=document.querySelector('.atlas-time input');
                input.value=index;
                input.dispatchEvent(new Event('input'));
                await new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done)));
            }""", index)
            rect = stage.evaluate("""el=>{
                const r=el.getBoundingClientRect();
                return {x:r.left+scrollX,y:r.top+scrollY,width:r.width,height:r.height,scale:1}
            }""")
            result = session.send("Page.captureScreenshot", {
                "format": "webp", "quality": 92, "clip": rect, "captureBeyondViewport": True,
            })
            (folder / f"{slug}-{index}.webp").write_bytes(base64.b64decode(result["data"]))
        print(slug, flush=True)
    browser.close()
