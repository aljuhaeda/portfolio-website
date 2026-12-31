"""Rebuilds the link previews (public/img/share*.jpg, 1200 x 630) from the site itself. Run `npm start` first."""
import os
from playwright.sync_api import sync_playwright
D = os.path.dirname(os.path.abspath(__file__)); U = 'http://localhost:3000'
CSS = '''#top,.rain,.traffic,.folk,.btns,.skiplink{display:none!important}.stage,.street{height:630px!important;min-height:0!important}
.panel{top:0!important;height:auto!important;padding-top:70px;width:520px!important}.panel h1{font-size:55px!important;line-height:1!important}.panel p{font-size:25px!important}'''
with sync_playwright() as p:
    b = p.chromium.launch(channel='chrome', args=['--enable-gpu', '--ignore-gpu-blocklist'])
    g = b.new_page(viewport={'width': 1200, 'height': 630}); g.goto(U)
    def snap(slug, name, h=None, t=None):
        g.goto(U + '/work/' + slug); g.add_style_tag(content=CSS); g.wait_for_selector('.panel h1')
        g.evaluate('''([h,t])=>{const q=s=>document.querySelector('.panel '+s);if(h){q('h1').textContent=h;q('p').textContent=t}else q('p').append(' By Zul Iflah Al Juhaeda.');dispatchEvent(new Event('resize'))}''', [h, t])
        g.wait_for_timeout(1500); g.screenshot(path=f'{D}/../public/img/{name}.jpg', type='jpeg', quality=82)
    snap('bankruptwatch', 'share', 'I check the number before the demo.', 'Zul Iflah Al Juhaeda, data analyst and junior ML in Bogor.')
    for s in g.evaluate('SITE.projects.map(p=>p.slug)'): snap(s, 'share-' + s)
    b.close()
