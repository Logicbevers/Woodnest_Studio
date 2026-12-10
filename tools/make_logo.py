from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
import pathlib
F="/home/claude/real/fonts/node_modules/@fontsource/"
def load(p): 
    f=TTFont(p); f.flavor=None; return f
news=load(F+"newsreader/files/newsreader-latin-400-normal.woff")
mono=load(F+"dm-mono/files/dm-mono-latin-500-normal.woff")
def text_path(font,text,size,track=0.0,x0=0,y0=0):
    gs=font.getGlyphSet(); cmap=font.getBestCmap(); upm=font["head"].unitsPerEm; s=size/upm
    x=x0; d=[]
    for ch in text:
        gn=cmap[ord(ch)]; pen=SVGPathPen(gs)
        tp=TransformPen(pen,(s,0,0,-s,x,y0)); gs[gn].draw(tp); d.append(pen.getCommands())
        x+=gs[gn].width*s+track*size
    return " ".join(d), x-track*size
# mark: slat wall, 5 slats, 4th lit copper
def mark(x,y,s,ink,lit,bg=None):
    u=s/48; out=[]
    if bg: out.append(f'<rect x="{x}" y="{y}" width="{s}" height="{s}" fill="{bg}"/>')
    # niche frame + five slats (a lit slat wall set in a joinery niche)
    t=2.2*u
    out.append(f'<path fill-rule="evenodd" d="M{x},{y}h{s}v{s}h-{s}z M{x+t},{y+t}v{s-2*t}h{s-2*t}v-{s-2*t}z" fill="{ink}"/>')
    w=3.6*u; gap=2.9*u; inner=s-2*t; start=x+t+(inner-(5*w+4*gap))/2; top=y+t+5*u; h=inner-10*u
    for i in range(5):
        c= lit if i==3 else ink
        out.append(f'<rect x="{start+i*(w+gap):.2f}" y="{top:.2f}" width="{w:.2f}" height="{h:.2f}" fill="{c}"/>')
    return "\n".join(out)
def horizontal(ink,lit,bg=None,desc=True,pad=0):
    ms=56; 
    word,wend=text_path(news,"WOODNEST",34,0.16,ms+22,34 if desc else 39)
    dsc,dend=text_path(mono,"STUDIO · BESPOKE JOINERY",8.6,0.2,ms+22,54) if desc else ("",0)
    W=max(wend,dend if desc else 0)+pad; H=ms
    s=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W+pad:.0f} {H}" role="img" aria-label="Woodnest Studio">'
    if bg: s+=f'<rect width="100%" height="100%" fill="{bg}"/>'
    s+=mark(0,0,ms,ink,lit)
    s+=f'<path d="{word}" fill="{ink}"/>'
    if desc: s+=f'<path d="{dsc}" fill="{ink}" opacity=".72"/>'
    return s+"</svg>", W
def stacked(ink,lit,bg):
    word,wend=text_path(news,"WOODNEST",44,0.18,0,0); dsc,dend=text_path(mono,"STUDIO · BESPOKE JOINERY",9.5,0.22,0,0)
    W=420;H=250; ms=96
    s=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}"><rect width="100%" height="100%" fill="{bg}"/>'
    s+=mark((W-ms)/2,36,ms,ink,lit)
    w2,we=text_path(news,"WOODNEST",44,0.18,(W-wend)/2,186); d2,de=text_path(mono,"STUDIO · BESPOKE JOINERY",9.5,0.22,(W-dend)/2,214)
    s+=f'<path d="{w2}" fill="{ink}"/><path d="{d2}" fill="{ink}" opacity=".72"/></svg>'
    return s
out=pathlib.Path("/home/claude/real/brand"); 
INK,PAPER,COP,COPL="#14120E","#F6F4EF","#A5602F","#D9915A"
(out/"woodnest-logo-horizontal-dark.svg").write_text(horizontal(INK,COP)[0])      # for light backgrounds
(out/"woodnest-logo-horizontal-light.svg").write_text(horizontal(PAPER,COPL)[0])  # for dark backgrounds
(out/"woodnest-logo-stacked.svg").write_text(stacked(INK,COP,"#EDEAE3"))
(out/"woodnest-mark.svg").write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">'+mark(0,0,48,INK,COP,"#EDEAE3")+'</svg>')
(out/"favicon.svg").write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" rx="9" fill="{INK}"/>'+mark(8,8,32,PAPER,COPL)+'</svg>')
(out/"woodnest-logo-header-dark.svg").write_text(horizontal(INK,COP,desc=False)[0])
(out/"woodnest-logo-header-light.svg").write_text(horizontal(PAPER,COPL,desc=False)[0])
# inline versions for the site (currentColor) 
mk=mark(0,0,56,"currentColor","var(--copper-lit,#C27C48)")
word,wend=text_path(news,"WOODNEST",34,0.16,78,34); dsc,dend=text_path(mono,"STUDIO · BESPOKE JOINERY",8.6,0.2,78,54)
W=max(wend,dend)
inline=f'<svg class="logo-svg" viewBox="0 0 {W:.0f} 56" aria-hidden="true" focusable="false">{mk}<path d="{word}" fill="currentColor"/><path class="logo-desc" d="{dsc}" fill="currentColor"/></svg>'
(out/"inline-logo.svg.html").write_text(inline); print("W",W, len(inline))
