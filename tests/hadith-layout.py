"""Browser regression of the actual hadith CSS and overflow helper, not Ember rendering."""
import base64
from pathlib import Path
from playwright.sync_api import sync_playwright
import os

ROOT = Path(__file__).resolve().parents[1]
scss = (ROOT / 'common/common.scss').read_text()
css = scss.split('// BEGIN hadith card styles', 1)[1].split('\n', 1)[1].split('// END hadith card styles', 1)[0]
css = '\n'.join(line for line in css.splitlines() if not line.lstrip().startswith('//'))
utils = (ROOT / 'javascripts/discourse/lib/rail-hadith-utils.js').read_bytes()
module = 'data:text/javascript;base64,' + base64.b64encode(utils).decode()

html = '''<!doctype html><html dir="rtl" lang="fa"><meta charset="utf-8"><style>
:root { --primary: #222; --primary-high: #333; --primary-medium: #555; --primary-low: #ccc; --secondary: white; --tertiary: #0059a0; --tertiary-hover: #004077; --font-0: 1rem; --font-down-1: .875rem; --font-down-2: .75rem; }
body { font-family: sans-serif; }
.block-rail-panel { box-sizing: border-box; width: 280px; padding: 16px; border: 1px solid var(--primary-low); color: var(--primary); background: var(--secondary); }
''' + css + '''</style><section class="block-rail-panel block-rail-hadith">
<h4>حدیث منتخب</h4><div class="block-rail-hadith__body is-collapsed">
<p class="block-rail-hadith__arabic" lang="ar" dir="rtl" data-rail-hadith-text></p>
<p class="block-rail-hadith__translation" lang="fa" dir="rtl" data-rail-hadith-text></p></div>
<p class="block-rail-hadith__source" dir="rtl">منبع آزمایشی</p>
<div class="block-rail-hadith__footer"><button class="block-rail-hadith__toggle" aria-expanded="false">متن کامل</button><a class="block-rail-hadith__topic" href="/t/example/123/8">مشاهده در انجمن</a></div></section></html>'''

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH') or None, args=['--no-sandbox'])
    page = browser.new_page(viewport={'width': 800, 'height': 1000})
    page.set_content(html)
    page.evaluate('async url => { window.clipped = (await import(url)).hasClippedText; }', module)
    body = page.locator('.block-rail-hadith__body')
    ar = page.locator('.block-rail-hadith__arabic')
    fa = page.locator('.block-rail-hadith__translation')
    card = page.locator('.block-rail-hadith')
    link = page.locator('.block-rail-hadith__topic')
    def set_text(a, f):
        ar.evaluate('(el, text) => el.textContent = text', a)
        fa.evaluate('(el, text) => el.textContent = text', f)
    def clipped():
        return body.evaluate('el => window.clipped(el)')
    def dimensions(locator):
        return locator.evaluate('el => ({visible: el.clientHeight, full: el.scrollHeight, line: parseFloat(getComputedStyle(el).lineHeight)})')
    cases = 0
    set_text('نص عربي', 'ترجمه کوتاه')
    assert not clipped(), 'short text should fit'; cases += 1
    for a, f in [('نص عربي تجريبي طويل\n' * 12, 'ترجمه کوتاه'), ('نص قصير', 'متن فارسی آزمایشی طولانی\n' * 12), ('نص عربي تجريبي طويل\n' * 12, 'متن فارسی آزمایشی طولانی\n' * 12)]:
        set_text(a, f)
        assert clipped(), 'long text must be detected'
        for loc in [ar, fa]:
            d = dimensions(loc)
            assert 0 < d['visible'] <= 3 * d['line'] + 2, d
        assert link.is_visible()
        assert fa.bounding_box()['y'] < link.bounding_box()['y']
        body.evaluate("el => el.className = 'block-rail-hadith__body is-expanded'")
        assert not clipped(), 'expanded text must not be clipped'
        assert any(dimensions(loc)['visible'] > 3 * dimensions(loc)['line'] for loc in [ar, fa])
        body.evaluate("el => el.className = 'block-rail-hadith__body is-collapsed'")
        assert clipped()
        cases += 1
    set_text('نص عربي\nنص ثان\nنص ثالث', 'ترجمه')
    assert not clipped(), 'three explicit lines should fit'
    assert dimensions(ar)['visible'] >= 3 * dimensions(ar)['line'] - 2; cases += 1
    set_text('نص عربي ' * 9, 'ترجمه فارسی ' * 9)
    card.evaluate("el => el.style.width = '160px'")
    assert clipped(), 'narrow layout must clip'
    card.evaluate("el => el.style.width = '700px'")
    assert not clipped(), 'widened layout must fit'; cases += 1
    for direction in ['rtl', 'ltr']:
        page.locator('html').evaluate('(el, dir) => el.dir = dir', direction)
        card.evaluate("el => el.style.width = '160px'")
        assert card.evaluate('el => el.scrollWidth <= el.clientWidth + 1'), 'horizontal overflow'
        link.focus()
        assert link.evaluate('el => el === document.activeElement'), 'link focus'
        cases += 1
    browser.close()
    print(f'{cases} browser layout cases passed (isolated Chromium fixture; no Ember runtime).')
