"""Run against a production build (npm run build). Requires Python Playwright and Chromium.
Set CHROME_PATH to an installed Chromium executable or use playwright's default.
"""
import os
from pathlib import Path
from threading import Thread
from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright, expect

ROOT = Path(__file__).resolve().parents[1]
class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *_): pass

server = ThreadingHTTPServer(('127.0.0.1', 0), partial(Handler, directory=str(ROOT/'dist')))
Thread(target=server.serve_forever, daemon=True).start()
base = f'http://127.0.0.1:{server.server_port}'
routes = ['/', '/?page=solutions', '/?page=innovation', '/?page=mobile-healthcare', '/?page=our-story']
widths = [320, 360, 390, 560, 768, 1059, 1060, 1440, 1920]
report = Path(os.environ.get('SCREENSHOT_DIR', '/tmp/bloodline-review'))
report.mkdir(parents=True, exist_ok=True)
errors = []
with sync_playwright() as p:
    args = {'args':['--no-sandbox', '--disable-dev-shm-usage']}
    if os.environ.get('CHROME_PATH'): args['executable_path'] = os.environ['CHROME_PATH']
    browser = p.chromium.launch(**args)
    for width in widths:
        for route in routes:
            page = browser.new_page(viewport={'width':width,'height':900}, reduced_motion='reduce')
            page.on('pageerror', lambda e: errors.append(str(e)))
            response = page.goto(base+route)
            assert response.status == 200
            expect(page.get_by_role('heading',level=1)).to_be_visible()
            page.evaluate('document.fonts.ready')
            page.evaluate("Promise.all(Array.from(document.images).map(i=>{i.loading='eager';return i.decode()}))")
            check = page.evaluate("""() => {
              const cards=[...document.querySelectorAll('.solution-card')];
              const rows={};
              for(const c of cards){ const r=c.getBoundingClientRect(); const key=Math.round(r.top);(rows[key]??=[]).push({bottom: Math.round(r.bottom), heading:Math.round(c.querySelector('h3').getBoundingClientRect().top)}); }
              const badRows=Object.values(rows).filter(row=>Math.max(...row.map(x=>x.bottom))-Math.min(...row.map(x=>x.bottom))>1 || Math.max(...row.map(x=>x.heading))-Math.min(...row.map(x=>x.heading))>2);
              const badImages=[...document.images].filter(i=> !i.complete||i.naturalWidth===0).map(i=>i.src);
              const visible = [...document.querySelectorAll('main a, .site-header a, .site-header button, footer a')].filter(x=>x.getClientRects().length);
              const over=visible.filter(x=>{const r=x.getBoundingClientRect();return r.left < -1||r.right>innerWidth+1}).map(x=>x.textContent);
              return {scroll:document.documentElement.scrollWidth,width:innerWidth,badRows,badImages,over};
            }""")
            assert check['scroll'] <= width+1 and not check['badImages'] and not check['over'], (width,route,check)
            assert not check['badRows'], (width,route,check['badRows'])
            if width>=1060:
                expect(page.get_by_role('navigation',name='Primary')).to_be_visible()
                assert page.locator('.primary-nav [aria-current=page]').count()==1
                expect(page.get_by_role('button',name='Open menu')).not_to_be_visible()
                # header is pinned and its active navigation links fit
                page.evaluate('window.scrollTo(0,550)')
                assert abs(page.locator('.site-header').bounding_box()['y']) <= 1
                page.evaluate('window.scrollTo(0,0)')
            else:
                toggle=page.get_by_role('button',name='Open menu')
                expect(toggle).to_be_visible()
                toggle.click()
                dialog=page.get_by_role('dialog',name='Menu')
                expect(dialog).to_be_visible()
                expect(dialog.get_by_role('button',name='Close menu')).to_be_focused()
                assert dialog.locator('[aria-current=page]').count()==1
                page.keyboard.press('Escape')
                expect(dialog).not_to_be_visible()
                expect(toggle).to_be_focused()
            if route=='/':
                assert page.locator('.hero__index a span').count()==0
                expect(page.locator('.hero__photo img')).to_have_attribute('src','/photos/emergency-care-hero.jpg')
                for label, heading in [('Responder view','Critical information'), ('Care handover','Care handover'), ('Medical ID','Emergency medical ID')]:
                    control=page.get_by_role('button',name=label)
                    control.click()
                    expect(control).to_have_attribute('aria-pressed','true')
                    expect(page.locator('.identity-device').get_by_role('heading', name=heading)).to_be_visible()
                page.get_by_role('link',name='Discover our mission').click()
                assert page.evaluate("document.querySelector('#mission').getBoundingClientRect().top") >= page.locator('.site-header').bounding_box()['height']-2
                page.evaluate('window.scrollTo(0,0)')
            if route=='/?page=solutions':
                first=page.locator('.faq__item').first
                first.locator('summary').click(); assert first.get_attribute('open') is not None
                first.locator('summary').click(); assert first.get_attribute('open') is None
                page.evaluate('window.scrollTo(0,0)')
            if width in (390,1440):
                label='home' if route=='/' else route.split('=')[1]
                page.screenshot(path=str(report/f'{label}-{width}.png'), full_page=True)
                page.goto(base+route)
                page.evaluate('document.fonts.ready')
                page.evaluate("Promise.all(Array.from(document.images).filter(i=>i.loading==='eager').map(i=>i.decode()))")
                page.screenshot(path=str(report/f'{label}-{width}-viewport.png'))
            if width==390 and route=='/':
                page.get_by_role('button',name='Open menu').click()
                page.get_by_role('navigation',name='Mobile').get_by_role('link',name='Request Demo').click()
                expect(page.get_by_role('dialog',name='Menu')).not_to_be_visible()
                expect(page).to_have_url(base+'/#contact')
                assert page.locator('#contact').bounding_box()['y'] < 900
                page.goto(base+'/')
            if width==390:
                toggle=page.get_by_role('button',name='Open menu')
                toggle.click()
                page.get_by_role('navigation',name='Mobile').get_by_role('link',name='Solutions',exact=True).click()
                expect(page).to_have_url(base+'/?page=solutions')
                expect(page.get_by_role('heading',level=1)).to_contain_text('Fast access.')
            page.close()
        print(f'{width}px: 5 routes passed')
    for width in (390,1440):
        page=browser.new_page(viewport={'width':width,'height':900},reduced_motion='reduce')
        page.goto(base+'/')
        page.evaluate("window.__bloodlineNavigationMarker='same-document'")
        for label,slug,heading in [
            ('Solutions','solutions','Fast access.'),
            ('Innovation','innovation','Innovating the Future'),
            ('Mobile Healthcare','mobile-healthcare','Mobile Healthcare Without Boundaries'),
            ('Our Story','our-story','Our Story'),
            ('Home','home','Healthcare information'),
        ]:
            if width<1060:
                page.get_by_role('button',name='Open menu').click()
                nav=page.get_by_role('navigation',name='Mobile')
            else: nav=page.get_by_role('navigation',name='Primary')
            nav.get_by_role('link',name=label,exact=True).click()
            expect(page.get_by_role('heading',level=1)).to_contain_text(heading)
            assert page.evaluate("window.__bloodlineNavigationMarker")=='same-document'
            expect(page).to_have_url(base+('/' if slug=='home' else '/?page='+slug))
        for legacy in ('solutions','innovation','mobile-healthcare','our-story'):
            page.goto(base+'/'+legacy+'.html')
            assert page.get_by_role('heading',level=1).is_visible()
        page.close()
    browser.close()
assert not errors, errors
print(f'{len(widths)*len(routes)} production route/viewport checks completed; images, navigation, CTA, FAQ and sticky header verified.')
