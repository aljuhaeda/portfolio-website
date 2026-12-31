# Draws the first street, the main character and the angkot. art.py runs this file.
import random,os
random.seed(7)
D=os.path.dirname(os.path.abspath(__file__))
out=[]
class Obj:
    def __init__(s,extra=''): s.f=[];s.l=[];s.x=extra
    def p(s,d,fill,w=3.4,cls=''):
        s.f.append(f'<path d="{d}" style="fill:var(--{fill})"/>' if fill else ''); 
        if w: s.l.append(f'<path d="{d}" stroke-width="{w}"/>')
        return s
    def line(s,d,w=3): s.l.append(f'<path d="{d}" stroke-width="{w}"/>'); return s
    def raw(s,t): s.l.append(t); return s
    def tone(s,d,o=.28): s.f.append(f'<path d="{d}" fill="url(#dots)" opacity="{o}"/>'); return s
    def end(s): return f'<g {s.x}><g transform="translate(-3 3)">{"".join(s.f)}</g><g class="ln">{"".join(s.l)}</g></g>'
def add(o): out.append(o.end())
def box(x,y,w,h): return f'M{x} {y}h{w}v{h}h{-w}z'
def txt(x,y,t,size,fill='ink',anchor='middle',extra=''): return f'<text x="{x}" y="{y}" font-size="{size}" text-anchor="{anchor}" style="fill:var(--{fill});stroke:none" {extra}>{t}</text>'

# clouds
c=Obj(); c.p('M1010 150c-34-4-40-46-6-54 2-40 58-52 80-22 22-34 82-30 92 8 40-18 78 14 66 48 34 10 26 44-6 42-60 6-170 4-226-22z','cloud'); c.tone('M1010 150c60 26 166 28 226 22 32 2 40-32 6-42-40 24-180 28-232 20z'); add(c)
c=Obj(); c.p('M1390 236c-26-2-28-36-2-42 6-30 48-34 62-10 24-22 66-10 68 20 28-6 46 24 26 38-40 10-112 8-154-6z','cloud'); add(c)
# Gunung Salak
m='M-20 900V618C120 590 210 612 330 590S560 604 690 566 850 520 905 462C940 424 960 404 1000 396c26-4 40 20 62 22 26 2 36 34 66 30 34-4 52-34 86-38 32-4 48 12 74-8 34-28 56-34 84-14 40 28 60 66 110 86 46 18 80 22 138 60V900z'
c=Obj(); c.p(m,'mount',4); c.tone('M1000 396c20 60-30 90-50 150s-60 90-160 120h420c-40-60-10-120-60-150s-60-70-88-98c-22-2-36-26-62-22z',.4); c.tone('M1372 388c-10 60 30 80 40 130s40 90 100 130h110V536c-58-38-92-42-138-60-50-20-70-58-112-88z',.4)
for x,y in((930,470),(1010,440),(1090,480),(1240,440),(1330,430),(1430,480),(1500,520)): c.line(f'M{x} {y}q-14 34-40 62',2.4)
add(c)
# hills
c=Obj(); c.p('M-20 900V664c90-34 190-20 270-6s170-28 260-6 170-20 250-10 150-34 250-20 130 20 210 6 180-24 400 24V900z','hill',4); c.tone('M-20 900V690c200-20 400 20 700 0s600-10 940 10V900z',.35); add(c)
def palm(x,y,h,sc=1):
    c=Obj(); c.p(f'M{x-5} {y}q{10*sc} {-h*.5} {2} {-h}l8 0q{8*sc} {h*.5} 4 {h}z','trunk',2.6)
    tx,ty=x+2,y-h
    for a,b,e,g in((-58,-14,-74,26),(-44,-44,-66,-20),(10,-54,36,-48),(56,-34,74,-4),(54,-2,66,36),(-30,10,-40,44)):
        a,b,e,g=[v*sc for v in(a,b,e,g)]
        c.p(f'M{tx} {ty}q{a*.5:.0f} {b*1.2:.0f} {e:.0f} {g:.0f}q{-e*.2:.0f} {-g*.2-12*sc:.0f} {-e:.0f} {-g:.0f}z','leaf',2.6)
    add(c)
palm(760,690,120,.9);palm(805,700,84,.72);palm(1448,690,140,1);palm(1575,700,96,.8);palm(330,700,60,.62)
def tree(x,y,r):
    c=Obj(); c.p(box(x-5,y-r,10,r+8),'trunk',2.6); c.p(f'M{x-r} {y-r}c-{r*.4} -{r*.5} {r*.1} -{r*1.1} {r*.6} -{r*.8} {r*.1} -{r*.7} {r*1.1} -{r*.6} {r} 0 {r*.7} 0 {r*.7} {r*.9} 0 {r*.9}z','leaf',3); c.tone(f'M{x-r} {y-r}q{r} {r*.4} {r*1.6} 0v-{r*.5}q-{r*.8} {r*.5}-{r*1.6} {r*.1}z'); add(c)
tree(880,742,34);tree(1405,745,36);tree(560,742,28)
# Tugu Kujang
c=Obj(); c.p('M938 790l8-34h78l8 34z','stone'); c.p('M954 756l6-26h50l6 26z','cream'); c.p('M966 730l7-150h24l7 150z','cream'); c.tone('M986 730v-150h11l7 150z',.5); c.p('M964 580h42l-6-16h-30z','stone')
c.p('M978 564c-4-20-2-34-10-48 12 4 16 0 14-12-2-18-10-24-4-44 6-18 20-26 22-46 14 22 12 42 4 58-8 14 0 22 2 36 2 20-8 34-12 56z','blade',3.6); c.raw('<circle cx="990" cy="478" r="3.4"/><circle cx="989" cy="495" r="3.4"/><circle cx="992" cy="512" r="3.4"/>'); add(c)
# billboard
c=Obj('class="bb"'); c.p(box(1104,494,14,300),'ink',0); c.p(box(1322,494,14,300),'ink',0); c.line('M1118 560L1322 700M1322 560L1118 700',4)
c.p(box(1052,288,336,212),'red',5); c.p(box(1066,302,308,184),'cream',3.4)
c.raw(txt(1220,412,'97%',118,'ink','middle','class="b1"')); c.raw(txt(1220,462,'ACCURATE',35,'red','middle','class="b2"'))
for x in(1110,1220,1330): c.line(f'M{x} 288v-16q0-8 10-8h10',4); c.p(f'M{x+16} 254l22 6-4 16-22-4z','gold',2.6)
add(c)
# town: every building is one of the projects
def shop(x,w,top,wall,roof,sign,signfill='cream',aw=('red','cream'),win=2,tcol='ink'):
    c=Obj(); b=792
    c.p(f'M{x-10} {top+30}L{x+14} {top}H{x+w-14}L{x+w+10} {top+30}z',roof)
    for i in range(1,int(w/18)): c.line(f'M{x+i*18} {top+4}l-4 24',1.6)
    c.p(box(x,top+30,w,b-top-30),wall); c.tone(box(x+w-26,top+30,26,b-top-30),.5)
    c.p(box(x+10,top+40,w-20,30),signfill,3); c.raw(txt(x+w/2,top+62,sign,20 if len(sign)<7 else 15,tcol))
    n=max(4,int(w/20)); y=top+80
    for i in range(n):
        xx=x-6+i*(w+12)/n; ww=(w+12)/n; c.p(f'M{xx:.0f} {y}h{ww:.0f}v16q-{ww/2:.0f} 12-{ww:.0f} 0z',aw[i%2],2.4)
    for i in range(win):
        ww=(w-20)/win-8; c.p(box(round(x+14+i*(ww+8)),y+26,round(ww),b-y-26-(0 if i==win-1 else 14)),'glow' if i<win-1 else 'door',2.8)
    add(c)
shop(-14,150,664,'pink','clay','BERITA','gold',('mount','cream'))
shop(142,136,680,'cream','leaf','TWEET','sky2',('red','cream'))
shop(286,150,660,'teal','clay','WARUNG','cream',('gold','red'),3)
shop(446,128,684,'gold','mount','KLINIK','cream',('teal','cream'))
shop(590,152,662,'cream','clay','BANK','red',('mount','cream'),3,'cream')
shop(1060,150,664,'pink','clay','KOST','cream',('leaf','cream'),3)
shop(1222,136,680,'teal','mount','LAUNDRY','cream',('cream','red'))
# mosque
c=Obj(); c.p(box(1476,696,112,96),'cream'); c.p('M1488 696c-8-44 36-52 44-84 8 32 52 40 44 84z','leaf'); c.tone('M1532 612c8 32 52 40 44 84h-30c10-40-4-56-14-84z',.6); c.line('M1532 612v-16',3.4); c.raw('<path d="M1537 584a8 8 0 1 1-10 0 7 7 0 0 0 10 0z" style="fill:var(--gold)" stroke-width="2.4"/>')
for x in(1488,1520,1552): c.p(f'M{x} 792v-46q12-22 24 0v46z','glow',2.8)
c.p('M1430 792V600h22v192z','cream'); c.p('M1424 600q17-40 34 0z','leaf'); c.p(box(1424,640,34,10),'stone',2.6); add(c)
# poles + cables
c=Obj()
for x in(16,430,800,1034,1412): c.p(box(x,590,10,204),'trunk',2.6); c.line(f'M{x-22} 606h54M{x-16} 622h42',4)
for y,s in((606,34),(612,46),(622,30),(626,54)):
    c.line(f'M-40 {y+6}Q-10 {y+20} 20 {y}Q220 {y+s} 435 {y}Q620 {y+s} 805 {y}Q920 {y+s*.6:.0f} 1039 {y}Q1230 {y+s} 1417 {y}Q1520 {y+s*.7:.0f} 1640 {y-4}',2.2)
add(c)
# kerb + road
c=Obj(); c.p(box(-20,790,1660,12),'cream',0)
for i in range(0,28): c.p(box(-20+i*60,790,30,12),'ink',0)
c.line('M-20 790H1640M-20 803H1640',3); add(c)
c=Obj(); c.p(box(-20,803,1660,110),'road',0)
for x,y,w in((90,842,120),(380,872,170),(700,838,110),(930,878,190),(1250,846,150),(1460,876,120)): c.f.append(f'<ellipse cx="{x}" cy="{y}" rx="{w}" ry="{w*.07:.0f}" style="fill:var(--puddle)"/>'); c.l.append(f'<path d="M{x-w*.5:.0f} {y}h{w*.6:.0f}M{x-w*.1:.0f} {y+5}h{w*.4:.0f}" style="stroke:var(--sky)" stroke-width="2.4" opacity=".8"/>')
add(c)
scene=''.join(out)

# angkot
out=[]; c=Obj()
c.p('M12 122V40Q14 14 44 12H228q18 0 28 20l24 40q22 4 24 22v28z','angkot',4); c.tone('M12 96h290v26H12z',.6)
c.p(box(12,84,292,10),'cream',2.4)
for x,w in((28,44),(80,44)): c.p(box(x,28,w,40),'glass',3)
c.p(box(136,26,50,96),'door',3); c.p('M148 74q0-22 12-22t12 22v30h-24z','pink',2.4); c.raw('<circle cx="160" cy="46" r="9" style="fill:var(--skin)" stroke-width="2.4"/>')
c.p('M198 28h28q10 0 16 12l18 32h-62z','glass',3); c.p(box(284,92,18,12),'gold',2.6)
c.p(box(92,-6,110,20),'cream',3); c.raw(txt(147,10,'BOGOR',15));
for x in(66,238): c.raw(f'<circle cx="{x}" cy="124" r="23" style="fill:var(--ink)" stroke-width="3"/><circle cx="{x}" cy="124" r="10" style="fill:var(--cream)" stroke-width="3"/>')
add(c); angkot=out[0]

# person, feet at 0,0 ; umbrella rim centre at 0,-196
out=[]
leg=lambda k:f'<g class="leg {k}"><path d="M-9 -66h20l-1 58h-17z" style="fill:var(--jeans)" stroke-width="3.2"/><path d="M-11 -10h20q14 2 14 10h-34z" style="fill:var(--red)" stroke-width="3.2"/></g>'
person=f'''<g class="ln">{leg('a')}{leg('b')}
<path d="M-26 -132q26-14 50 0l4 70h-58z" style="fill:var(--cream)" stroke-width="3.6"/><path d="M6 -134l-26 74" stroke-width="5"/><path d="M-48 -84h34v34h-34z" style="fill:var(--gold)" stroke-width="3.2"/><path d="M-48 -72h34" stroke-width="3"/>
<path d="M18 -126q22 14 12 -26" style="stroke:var(--ink)" stroke-width="15"/><path d="M18 -126q22 14 12 -26" style="stroke:var(--cream)" stroke-width="9"/><circle cx="30" cy="-154" r="7" style="fill:var(--skin)" stroke-width="3"/>
<path d="M-8 -142h14v14h-14z" style="fill:var(--skin)" stroke-width="3"/><path d="M-20 -166q0-22 20-22t20 22-20 26-20-26z" style="fill:var(--skin)" stroke-width="3.4"/>
<path d="M-23 -164q-10-26 12-30 16-12 30 0 14 6 6 24-10-10-18-8-18 2-24 0-2 6-6 14z" style="fill:var(--ink)" stroke-width="2"/><circle cx="6" cy="-164" r="2.4" style="fill:var(--ink);stroke:none"/><circle cx="14" cy="-164" r="2.4" style="fill:var(--ink);stroke:none"/><path d="M4 -153q6 5 11 0" stroke-width="2.6"/></g>
<g class="ln umb"><path d="M30 -118V-222" stroke-width="5"/><g class="dome"><path d="M-78 -222C-74 -292 -14 -312 30 -312S134 -292 138 -222Q124 -234 110 -222 98 -234 84 -222 58 -236 30 -222 2 -236 -24 -222 -38 -234 -50 -222 -64 -234 -78 -222z" style="fill:var(--cream)" stroke-width="4"/><path d="M-24 -222C-20 -274 6 -304 30 -312 54 -304 80 -274 84 -222Q58 -236 30 -222 2 -236 -24 -222z" style="fill:var(--mount)" stroke-width="3.4"/><path d="M30 -312V-222M-50 -222C-46 -276 -6 -304 30 -312M110 -222C106 -276 66 -304 30 -312M30 -312v-12" stroke-width="3.2"/></g></g>'''

