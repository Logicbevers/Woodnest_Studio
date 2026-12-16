from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
import pathlib
F=str(pathlib.Path(__file__).resolve().parent.parent/"site"/"fonts")+"/"
def load(p): 
    f=TTFont(p); f.flavor=None; return f
news=load(F+"newsreader-latin-400-normal.woff2")
mono=load(F+"dm-mono-latin-500-normal.woff2")
n3=load(F+"newsreader-latin-300-normal.woff2"); n3i=load(F+"newsreader-latin-300-italic.woff2")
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
def header(ink,lit,sub=None):
    """Header and footer lockup: mark + "Woodnest" (Newsreader 300) + "Studio" (Newsreader 300 italic), one line."""
    sub=sub or ("#5C574D" if ink=="#14120E" else "#CFC9BC")
    x0=56+20; a,ae=text_path(n3,"Woodnest",40,-0.005,x0,40); b,be=text_path(n3i,"Studio",40,-0.005,ae+9,40)
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {be:.0f} 56" role="img" aria-label="Woodnest Studio">'
            +mark(0,0,56,ink,lit)+f'<path d="{a}" fill="{ink}"/><path d="{b}" fill="{sub}"/></svg>'), be
def stacked(ink,lit,bg):
    sub="#5C574D" if ink=="#14120E" else "#CFC9BC"
    a,ae=text_path(n3,"Woodnest",52,-0.005,0,0); b,be=text_path(n3i,"Studio",52,-0.005,ae+11,0)
    W=420;H=250; ms=96; tw=be; x=(W-tw)/2
    a,ae=text_path(n3,"Woodnest",52,-0.005,x,190); b,be=text_path(n3i,"Studio",52,-0.005,ae+11,190)
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" role="img" aria-label="Woodnest Studio"><rect width="100%" height="100%" fill="{bg}"/>'
            +mark((W-ms)/2,40,ms,ink,lit)+f'<path d="{a}" fill="{ink}"/><path d="{b}" fill="{sub}"/></svg>')
out=pathlib.Path(__file__).resolve().parent.parent/"site"/"brand"
INK,PAPER,COP,COPL="#14120E","#F6F4EF","#A5602F","#D9915A"
(out/"woodnest-logo-horizontal-dark.svg").write_text(header(INK,COP)[0])      # for light backgrounds
(out/"woodnest-logo-horizontal-light.svg").write_text(header(PAPER,COPL)[0])  # for dark backgrounds
(out/"woodnest-logo-stacked.svg").write_text(stacked(INK,COP,"#EDEAE3"))
(out/"woodnest-mark.svg").write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">'+mark(0,0,48,INK,COP,"#EDEAE3")+'</svg>')
(out/"favicon.svg").write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" rx="9" fill="{INK}"/>'+mark(8,8,32,PAPER,COPL)+'</svg>')
(out/"woodnest-logo-header-dark.svg").write_text(header(INK,COP)[0])
(out/"woodnest-logo-header-light.svg").write_text(header(PAPER,COPL)[0])
