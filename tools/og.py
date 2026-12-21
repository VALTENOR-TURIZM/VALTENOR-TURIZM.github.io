"""Draws the link-preview covers (the picture a messenger or social network shows under a shared link).

    node render.mjs            # writes tools/og-covers.json: one entry per page
    python tools/og.py         # draws dist/assets/og/<lang>-<page>.jpg (1200x630) and dist/assets/apple-touch-icon.png

Each cover is the page's own photo with the VALTENOR mark, the page's kicker line, heading and lead,
set in Jost like the site. Needs Playwright with Chromium (pip install playwright; playwright install chromium).
Run it again after changing headings, photos or the site address.
"""
import json, pathlib, sys, tempfile
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
ASSETS = ROOT / "dist" / "assets"
data = json.loads((ROOT / "tools" / "og-covers.json").read_text(encoding="utf-8"))
fonts = (ASSETS / "fonts").as_uri()

TEMPLATE = """<!doctype html><html><head><meta charset=utf-8><style>
@font-face{font-family:Jost;font-weight:100 900;src:url(FONTS/jost-latin.woff2) format("woff2");unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}
@font-face{font-family:Jost;font-weight:100 900;src:url(FONTS/jost-latin-ext.woff2) format("woff2");unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF}
@font-face{font-family:"Noto Kufi Arabic";font-weight:100 900;src:url(FONTS/noto-kufi-arabic.woff2) format("woff2");unicode-range:U+0600-06FF,U+0750-077F,U+0870-0891,U+0897-08E1,U+08E3-08FF,U+200C-200E,U+2010-2011,U+204F,U+2E41,U+FB50-FDFF,U+FE70-FE74,U+FE76-FEFC}
*{box-sizing:border-box;margin:0}
html,body{background:#111511}
#card{position:relative;width:1200px;height:630px;overflow:hidden;font-family:Jost,"Noto Kufi Arabic",sans-serif;color:#f4f2e7;--accent:#dfe9bb}
#photo{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.veil{position:absolute;inset:0;background:linear-gradient(90deg,#0b0f0cf0 0%,#0b0f0cc4 36%,#0b0f0c4d 66%,#0b0f0c14 100%),linear-gradient(0deg,#0b0f0cb8 0%,#0b0f0c00 50%),linear-gradient(180deg,#0b0f0c8c 0%,#0b0f0c00 30%)}
.frame{position:absolute;inset:26px;border:1px solid #f4f2e72e;border-radius:3px}
.brand{position:absolute;left:64px;top:58px;display:flex;align-items:center;gap:18px}
.brand svg{width:60px;height:60px;overflow:visible;color:#eef1e2}
.word{font-size:27px;font-weight:400;letter-spacing:.3em;line-height:1}
.word small{display:block;margin-top:9px;font-size:10.5px;font-weight:600;letter-spacing:.52em;color:var(--accent)}
.site{position:absolute;right:64px;top:78px;font-size:15px;font-weight:500;letter-spacing:.12em;color:#f4f2e7cc;text-shadow:0 1px 14px #000c}
.text{position:absolute;left:64px;bottom:62px;width:820px}
.kicker{display:flex;align-items:center;gap:16px;font-size:15px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:var(--accent)}
.kicker::before{content:"";width:34px;height:1.5px;background:var(--accent)}
.title{margin-top:20px;font-size:76px;font-weight:400;line-height:1.02;letter-spacing:-.02em;white-space:pre-line}
.lead{margin-top:22px;max-width:720px;font-size:23px;line-height:1.42;color:#ece9dccc;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
/* Right-to-left languages: the text block, veil and brand mirror; the Latin lockup keeps its order. */
#card.rtl .veil{background:linear-gradient(270deg,#0b0f0cf0 0%,#0b0f0cc4 36%,#0b0f0c4d 66%,#0b0f0c14 100%),linear-gradient(0deg,#0b0f0cb8 0%,#0b0f0c00 50%),linear-gradient(180deg,#0b0f0c8c 0%,#0b0f0c00 30%)}
#card.rtl .brand{left:auto;right:64px;direction:ltr}
#card.rtl .site{right:auto;left:64px}
#card.rtl .text{left:auto;right:64px;direction:rtl}
#card.rtl :is(.kicker,.title,.lead){letter-spacing:0}
#card.rtl .kicker{font-size:19px}
#card.rtl .title{line-height:1.3}
#card.rtl .lead{line-height:1.7}
#icon{position:absolute;left:0;top:700px;width:180px;height:180px;display:grid;place-items:center;background:radial-gradient(circle at 50% 35%,#1c241e,#111511)}
#icon svg{width:118px;height:118px;overflow:visible;color:#eef1e2}
</style></head><body>
<div id=card><img id=photo alt=""><div class=veil></div><div class=frame></div>
<div class=brand>MARK<div class=word>VALTENOR<small>İSTANBUL</small></div></div><div class=site>SITE</div>
<div class=text><div class=kicker></div><div class=title></div><div class=lead></div></div></div>
<div id=icon>MARK</div>
</body></html>"""

DRAW = """async c=>{
 document.documentElement.lang=c.lang;
 const card=document.getElementById('card'),photo=document.getElementById('photo');
 card.style.setProperty('--accent',c.accent);card.classList.toggle('rtl',c.dir==='rtl');
 const kicker=card.querySelector('.kicker'),cut=c.kicker.indexOf(' / ');
 // Coordinates after the country read left to right, also inside right-to-left text.
 if(cut>0&&/[0-9]/.test(c.kicker.slice(cut))){const ltr=document.createElement('span');ltr.dir='ltr';ltr.textContent=c.kicker.slice(cut+3);kicker.replaceChildren(c.kicker.slice(0,cut+3),ltr)}else kicker.textContent=c.kicker;
 card.querySelector('.kicker').style.display=c.kicker?'':'none';
 const title=card.querySelector('.title');title.textContent=c.title;
 card.querySelector('.lead').textContent=c.lead;
 photo.src=c.photo;await photo.decode();await document.fonts.ready;
 // Long headings step down until they fit in two lines.
 for(let size=76;size>=48;size-=4){title.style.fontSize=size+'px';if(title.offsetHeight<=parseFloat(getComputedStyle(title).lineHeight)*2+2)break}
}"""

out = ASSETS / "og"
out.mkdir(exist_ok=True)
html = TEMPLATE.replace("FONTS", fonts).replace("MARK", data["mark"]).replace("SITE", data["site"])
with tempfile.TemporaryDirectory() as tmp, sync_playwright() as p:
    page_file = pathlib.Path(tmp) / "cover.html"
    page_file.write_text(html, encoding="utf-8")
    browser = p.chromium.launch()
    page = browser.new_page(viewport={"width": 1200, "height": 900}, device_scale_factor=1)
    page.goto(page_file.as_uri())
    wanted = set()
    for c in data["covers"]:
        page.evaluate(DRAW, {**c, "photo": (ASSETS / c["photo"]).as_uri()})
        target = ASSETS / c["file"]
        wanted.add(target.name)
        page.locator("#card").screenshot(path=str(target), type="jpeg", quality=84)
    page.locator("#icon").screenshot(path=str(ASSETS / "apple-touch-icon.png"))
    browser.close()
for old in out.glob("*.jpg"):
    if old.name not in wanted:
        old.unlink()
sizes = [f.stat().st_size for f in out.glob("*.jpg")]
print(f"{len(sizes)} covers, largest {max(sizes)//1024} KB; apple-touch-icon.png")
