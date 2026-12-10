import re, json, glob, os, shutil, copy
from bs4 import BeautifulSoup
import pathlib
ROOT=pathlib.Path(__file__).resolve().parent.parent
SRC=str(ROOT/"prototype/index.html"); OUT=str(ROOT/"site")+"/"
DOMAIN="https://www.woodnest.example"   # TODO replace at launch
import os as _o
NOINDEX=_o.environ.get('LAUNCH')!='1'                            # TODO set False at launch
raw=open(SRC).read(); soup=BeautifulSoup(raw,"html.parser")
# ---------- css
css="\n".join(s.get_text() for s in soup.find_all("style"))
fonts=""
for fam,wt,st,fn in [("Newsreader",300,"normal","newsreader-latin-300-normal"),("Newsreader",400,"normal","newsreader-latin-400-normal"),("Newsreader",300,"italic","newsreader-latin-300-italic"),("Newsreader",400,"italic","newsreader-latin-400-italic"),
  ("Hanken Grotesk",400,"normal","hanken-grotesk-latin-400-normal"),("Hanken Grotesk",500,"normal","hanken-grotesk-latin-500-normal"),("Hanken Grotesk",600,"normal","hanken-grotesk-latin-600-normal"),("DM Mono",400,"normal","dm-mono-latin-400-normal"),("DM Mono",500,"normal","dm-mono-latin-500-normal")]:
    fonts+=f"@font-face{{font-family:'{fam}';font-style:{st};font-weight:{wt};font-display:swap;src:url(/fonts/{fn}.woff2) format('woff2')}}\n"
css=fonts+css+"\n.skip{position:absolute;left:-999px;top:8px;z-index:200;background:var(--ink);color:var(--paper);padding:.7em 1em}.skip:focus{left:8px}\n.faq details{border-top:1px solid var(--line);padding:18px 0}.faq details:last-child{border-bottom:1px solid var(--line)}.faq summary{cursor:pointer;font:300 1.5rem/1.2 var(--display);list-style:none;display:flex;justify-content:space-between;gap:16px}.faq summary::after{content:'+';font-family:var(--mono);color:var(--copper)}.faq details[open] summary::after{content:'−'}.faq summary::-webkit-details-marker{display:none}.faq details p{margin:12px 0 0;color:var(--ink2)}\nnoscript .tbc-note{display:inline}\n"
css=css.replace(".tbc-note{font:500 .72rem var(--mono);color:var(--copper)",".tbc-note{font:500 .72rem var(--mono);color:#7F4420")
css=css.replace("background:var(--paper);border:1px solid var(--copper);color:var(--copper);padding:.55em .8em","background:var(--paper);border:1px solid #7F4420;color:#7F4420;padding:.55em .8em")
css=css.replace(".chip[aria-pressed=true]",".chip[aria-current=true]").replace("footer h4{","footer h4,footer .fh{")
css+="footer .tbc-note,.night .tbc-note{color:#E0A070}\n.pstep h2{font-size:clamp(1.4rem,2.2vw,1.9rem);line-height:1.15}\n"
css+=".sticky-cta .btn{background:#8F5428;border-color:#8F5428;color:#fff}\n"
css+=".sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}\n"
open(OUT+"css/style.css","w").write(css)
# ---------- helpers
def avail(name): return sorted(int(re.search(r"-(\d+)\.webp$",p).group(1)) for p in glob.glob(OUT+f"images/{name}-*.webp"))
def jpg(name):
    j=glob.glob(OUT+f"images/{name}-*.jpg"); return "/images/"+os.path.basename(j[0])
def nm(src): a=src.replace("images/","").replace(".jpg","").split("/"); return a[0]+"-"+a[1]
SIZES={"masonry":"(max-width:520px) 100vw,(max-width:900px) 50vw,33vw","cards":"(max-width:760px) 100vw,33vw","prev":"40vw","strip":"300px","onsite":"(max-width:760px) 50vw,25vw"}
def picture(src,alt,w,h,sizes,lazy=True):
    n=nm(src); ws=avail(n); ss=",".join(f"/images/{n}-{x}.webp {x}w" for x in ws)
    return f'<picture><source type="image/webp" srcset="{ss}" sizes="{sizes}"><img src="{jpg(n)}" width="{w}" height="{h}" alt="{alt}"{" loading=\"lazy\" decoding=\"async\"" if lazy else ""}></picture>'
def linkfix(html):
    html=html.replace('src="brand/','src="/brand/')
    html=re.sub(r'href="#home"','href="/"',html); html=re.sub(r'href="#work-(\w+)"',r'href="/work/#\1"',html)
    for p in ("work","process","about","contact"): html=html.replace(f'href="#{p}"',f'href="/{p}/"')
    return html
def pictureize(frag,ctx_sizes):
    s=BeautifulSoup(frag,"html.parser")
    for im in s.find_all("img"):
        src=im.get("src","")
        if not src.startswith("images/"): continue
        cls=" ".join(sum([p.get("class",[]) for p in im.parents if hasattr(p,"get")],[]))
        sz=next((v for k,v in SIZES.items() if k in cls),"100vw")
        pic=BeautifulSoup(picture(src,im.get("alt",""),im.get("width",1200),im.get("height",800),sz,lazy=("hero" not in cls)),"html.parser")
        im.replace_with(pic)
    return str(s)
views={v["data-view"]:v for v in soup.select("main > .view")}
def inner(name): return "".join(str(c) for c in views[name].children)
hdr=str(soup.select_one("header.hdr")); footer=str(soup.select_one("footer"))
sticky=str(soup.select_one(".sticky-cta")); tgl=str(soup.select_one(".toggle-tbc")); cursor=str(soup.select_one(".cursor-label")); lbx=str(soup.select_one(".lb"))
WORK=json.loads(re.search(r"const WORK=(\[.*?\]), STRIP",raw,re.S).group(1))
CATS={"wardrobes":"Wardrobes","media":"Media walls","studies":"Studies","libraries":"Libraries & shelving","bedrooms":"Bedrooms"}
def nav_for(page):
    h=BeautifulSoup(hdr,"html.parser")
    for a in h.select("[data-nav]"):
        if a["data-nav"]==page: a["aria-current"]="page"
    if page!="home": h.select_one("header")["class"]=["hdr","solid"]
    return linkfix(str(h))
# ---------- page bodies
def home():
    s=inner("home").replace('background:var(--copper);border-color:var(--copper)','background:#8F5428;border-color:#8F5428')
    # cards -> links
    sp=BeautifulSoup(s,"html.parser")
    for b in sp.select("button.card[data-open]"):
        a=sp.new_tag("a",attrs={"class":"card lb-item","href":"/images/"+os.path.basename(jpg(nm(b["data-open"]))),"data-alt":b["data-alt"]}); a.extend(list(b.contents)); b.replace_with(a)
    # strip
    strip=sp.select_one("#strip"); strip.clear()
    for sname in ["home/service-wardrobes","studies/g1-grey-lit-desk","media-walls/g3-walnut-slat-floating","libraries/g2-travertine-wine","bedrooms/header","wardrobes/g4-oval-mirror-shelves"]:
        n=sname.replace("/","-"); from PIL import Image as _I; w,h=_I.open(str(ROOT/"prototype/images"/(sname+".jpg"))).size
        a=BeautifulSoup(f'<a href="/work/" aria-label="See all work">{picture("images/"+sname+".jpg","",w,h,SIZES["strip"])}</a>',"html.parser"); strip.append(a)
    s=str(sp)
    # video + preview paths
    s=s.replace('src="media/','src="/media/').replace('poster="media/','poster="/media/')
    return pictureize(linkfix(s),None)
def work():
    s=inner("work"); sp=BeautifulSoup(s,"html.parser")
    ch=sp.select_one("#chips"); ch.clear()
    ch.append(BeautifulSoup('<a class="chip" href="/work/#all" data-k="all" aria-current="true">All</a>'+"".join(f'<a class="chip" href="/work/#{k}" data-k="{k}">{v}</a>' for k,v in CATS.items()),"html.parser"))
    g=sp.select_one("#grid"); g.clear(); cards=""
    for i,w in enumerate(WORK):
        n=nm(w["src"]); cards+=f'<a class="card lb-item" href="/images/{os.path.basename(jpg(n))}" data-cat="{w["cat"]}" data-alt="{w["alt"]}"><div class="ph">{picture(w["src"],w["alt"],w["w"],w["h"],SIZES["masonry"],lazy=(i>2))}</div><div class="cap"><div><span class="mono">{CATS[w["cat"]]}</span><br><span class="mono tbc">Project name · Borough</span></div><span class="mono">View</span></div></a>'
    g.append(BeautifulSoup(cards,"html.parser")); return linkfix(str(sp))
def process():
    s=pictureize(linkfix(inner("process")),None).replace("<h3>","<h2>").replace("</h3>","</h2>")
    faq='''<section><div class="wrap"><div class="sheet"><span class="mono">Questions</span><span class="mono tbc">Draft answers <span class="tbc-note">founders confirm</span></span></div><div class="faq">
<details><summary>How does a project start?</summary><p>With a short brief: what you need, which room, rough timing and budget band. Use the <a href="/contact/">brief form</a> and we will come back to you.</p></details>
<details><summary>Do you visit the home before quoting?</summary><p class="tbc">Measuring on site is part of the design step. <span class="tbc-note">confirm whether this is before or after a quote</span></p></details>
<details><summary>Do you publish prices?</summary><p class="tbc">Prices depend on the room, the materials and the finish, so we quote after a brief and a measure. <span class="tbc-note">confirm</span></p></details>
<details><summary>How long does a project take?</summary><p class="tbc">[Typical time from signed-off design to fitted, with a range.] <span class="tbc-note">founders add</span></p></details>
<details><summary>Which areas do you cover?</summary><p class="tbc">[List of West London boroughs and any areas beyond.] <span class="tbc-note">founders add</span></p></details>
<details><summary>Can I see finished work in person?</summary><p class="tbc">[Whether past clients or a showroom visit can be arranged.] <span class="tbc-note">founders add</span></p></details>
<details><summary>What if I change my mind during the project?</summary><p class="tbc">[How changes after sign-off are handled.] <span class="tbc-note">founders add</span></p></details>
</div></div></section>'''
    return s+faq
def about(): return linkfix(inner("about"))
def contact(): return linkfix(inner("contact"))
PAGES={
 "home":("/","Bespoke joinery in West London | Woodnest Studio","Bespoke wardrobes, media walls, studies and libraries, designed and fitted to the room by Woodnest Studio in West London.",home),
 "work":("/work/","Our work | Bespoke joinery projects | Woodnest Studio","Finished wardrobes, media walls, studies, libraries and bedrooms by Woodnest Studio, photographed on site in West London homes.",work),
 "process":("/process/","How a project runs | Woodnest Studio","From first brief and site measure to build and fit: how a Woodnest Studio bespoke joinery project runs.",process),
 "about":("/about/","About Woodnest Studio | Bespoke joinery, West London","Woodnest Studio was started by Dharmpreet Singh and Gurkirat Singh. Meet the founders and see how they work.",about),
 "contact":("/contact/","Start a brief | Woodnest Studio","Tell Woodnest Studio what you need: wardrobes, a media wall, a study, library or bedroom. A short brief is enough to start.",contact),
}
LD={"@context":"https://schema.org","@type":"HomeAndConstructionBusiness","name":"Woodnest Studio Ltd","description":"Bespoke joinery studio in West London making wardrobes, media walls, studies, libraries and bedrooms.","url":DOMAIN+"/","areaServed":{"@type":"AdministrativeArea","name":"West London"},"founder":[{"@type":"Person","name":"Dharmpreet Singh"},{"@type":"Person","name":"Gurkirat Singh"}],"sameAs":["https://www.instagram.com/woodnest1313/"]}
def fixa11y(html):
    sp=BeautifulSoup(html,"html.parser")
    for sh in sp.select(".sheet"):
        if sh.find_parent(class_="pagehead"): continue
        t=sh.find("span").get_text(" ",strip=True); t=re.sub(r"^\d+\s*/\s*","",t)
        h=sp.new_tag("h2",attrs={"class":"sr"}); h.string=t; sh.insert_after(h)
    return str(sp)
def page(key):
    path,title,desc,fn=PAGES[key]; body=fixa11y(fn())
    intro_boot=str(soup.select_one("script#wn-intro-boot")) if key=="home" else ""
    intro_el=str(soup.select_one("#wn-intro")) if key=="home" else ""
    fp=["/fonts/newsreader-latin-300-normal.woff2","/fonts/hanken-grotesk-latin-400-normal.woff2"]
    pre="".join(f'<link rel="preload" href="{f}" as="font" type="font/woff2" crossorigin>' for f in fp)
    if key=="home": pre+='<link rel="preload" as="image" href="/media/hero-poster.jpg" fetchpriority="high">'
    ld=f'<script type="application/ld+json">{json.dumps(LD)}</script>' if key=="home" else ""
    fav="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%2314120E'/%3E%3Ctext x='16' y='23' font-family='Georgia' font-size='20' text-anchor='middle' fill='%23F6F4EF'%3EW%3C/text%3E%3C/svg%3E"
    return f'''<!DOCTYPE html>
<html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title}</title><meta name="description" content="{desc}">
{'<meta name="robots" content="noindex,nofollow">' if NOINDEX else ''}
<link rel="canonical" href="{DOMAIN}{path}"><link rel="icon" href="/brand/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/brand/apple-touch-icon.png">
<meta property="og:type" content="website"><meta property="og:site_name" content="Woodnest Studio"><meta property="og:title" content="{title}"><meta property="og:description" content="{desc}"><meta property="og:url" content="{DOMAIN}{path}"><meta property="og:image" content="{DOMAIN}/images/og-1200x630.jpg"><meta property="og:locale" content="en_GB"><meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#EDEAE3">{pre}<link rel="stylesheet" href="/css/style.css">{ld}{intro_boot}</head>
<body data-page="{key}">{intro_el}<a class="skip" href="#main">Skip to content</a>
{nav_for(key)}
<main id="main">{body}</main>
{linkfix(footer).replace('<h4>','<p class="fh">').replace('</h4>','</p>')}{linkfix(sticky)}{tgl}{cursor.replace('class="cursor-label"','class="cursor-label" aria-hidden="true"')}{lbx}
<script src="/js/site.js" defer></script></body></html>'''
os.makedirs(OUT+"work",exist_ok=True)
for k,(path,*_ ) in PAGES.items():
    d=OUT+path.strip("/"); os.makedirs(d,exist_ok=True); open(d+"/index.html","w").write(page(k).replace('viewbox=','viewBox='))
open(OUT+"404.html","w").write(page("home").replace('<title>','<title>Page not found | ').replace('<main id="main">','<main id="main"><div class="wrap pagehead"><h1>Page not found.</h1><p><a href="/">Back to the home page</a></p></div><div hidden>',1).replace('</main>','</div></main>',1))
open(OUT+"sitemap.xml","w").write('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+"".join(f"<url><loc>{DOMAIN}{p[0]}</loc></url>" for p in PAGES.values())+"</urlset>")
open(OUT+"robots.txt","w").write(f"User-agent: *\nAllow: /\nSitemap: {DOMAIN}/sitemap.xml\n")
print("built",list(PAGES))
