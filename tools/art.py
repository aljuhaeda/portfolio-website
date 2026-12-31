# Draws every building on the street and writes public/site/art.js. Ground is y=0, up is negative.
# The first street comes from street.py, so that picture has one source.
import random,os,json,re
random.seed(11)
D=os.path.dirname(os.path.abspath(__file__))
j=lambda a=1.6:random.uniform(-a,a)
def box(x,y,w,h,a=1.5):  # hand-drawn rectangle: corners and edges wander a little
    p=[(x+j(a),y+j(a)),(x+w+j(a),y+j(a)),(x+w+j(a),y+h+j(a)),(x+j(a),y+h+j(a))]; d=f'M{p[0][0]:.1f} {p[0][1]:.1f}'
    for i in range(1,5):
        q,r=p[i-1],p[i%4]; d+=f'Q{(q[0]+r[0])/2+j(a):.1f} {(q[1]+r[1])/2+j(a):.1f} {r[0]:.1f} {r[1]:.1f}'
    return d+'z'
class Art:
    def __init__(s): s.t='';s.f=[];s.l=[]
    def cut(s):  # close a layer so the next shapes sit on top of this one's lines
        s.t+=f'<g transform="translate(-3 3)">{"".join(s.f)}</g><g class="ln">{"".join(s.l)}</g>'; s.f=[];s.l=[]; return s
    def p(s,d,fill=None,w=3.6):
        if fill: s.f.append(f'<path d="{d}" fill="var(--{fill})"/>')
        if w: s.l.append(f'<path d="{d}" stroke-width="{w}"/>')
        return s
    def r(s,x,y,w,h,fill=None,lw=3.6): return s.p(box(x,y,w,h),fill,lw)
    def c(s,x,y,r,fill=None,w=3.2,ry=None):
        ry=ry or r
        if fill: s.f.append(f'<ellipse cx="{x}" cy="{y}" rx="{r}" ry="{ry}" fill="var(--{fill})"/>')
        if w: s.l.append(f'<ellipse cx="{x}" cy="{y}" rx="{r}" ry="{ry}" stroke-width="{w}"/>')
        return s
    def tone(s,x,y,w,h,o=.32): s.f.append(f'<path d="{box(x,y,w,h)}" fill="url(#dots)" opacity="{o}"/>'); return s
    def t_(s,x,y,t,size,fill='ink'): s.l.append(f'<text x="{x}" y="{y}" font-size="{size}" text-anchor="middle" style="fill:var(--{fill});stroke:none">{t}</text>'); return s
    def awn(s,x,y,w,n,a,b,h=58):
        u=w/n
        for i in range(n):
            X=x+i*u; s.p(f'M{X+(u*.0):.1f} {y}h{u:.1f}l{(i+1-n/2)*3-(i-n/2)*3:.1f} {h}q{-u/2:.1f} {u*.42:.1f} {-u:.1f} 0z',a if i%2 else b,3)
        s.f.append(f'<path d="M{x} {y+h-10}h{w}v12h{-w}z" fill="url(#dots)" opacity=".35"/>'); return s
    def cat(s,x,y=0,f=1):
        s.cut(); k=lambda *v:' '.join(f'{x+f*a:.0f} {y+b:.0f}' for a,b in zip(v[::2],v[1::2]))
        s.p(f'M{k(-20,0)}Q{k(-30,-34,-10,-48)}L{k(-16,-70)}L{k(-4,-62)}L{k(8,-62)}L{k(18,-72)}L{k(20,-50)}Q{k(26,-34,14,-28)}Q{k(22,-12,20,0)}z','clay',3).p(f'M{k(-20,-2)}Q{k(-48,-2,-44,-26)}',None,6)
        s.l.append(f'<path d="M{k(-2,-52)}h.1M{k(10,-52)}h.1" stroke-width="5"/><path d="M{k(-12,-30)}Q{k(-4,-26,2,-30)}M{k(-14,-20)}Q{k(-6,-16,0,-20)}" stroke-width="2.6"/>'); return s
    def pot(s,x,h=46,l='leaf'):
        s.p(f'M{x-18} -30h36l-6 30h-24z','clay',3)
        for a,b in((-26,-h),(-10,-h-20),(10,-h-16),(26,-h+4)): s.p(f'M{x} -30Q{x+a*.2:.0f} {b*.9:.0f} {x+a} {b-26}Q{x+a*1.1:.0f} {b*.7:.0f} {x} -30z',l,2.6)
        return s
    def end(s): s.cut(); return s.t
A={}
def save(k,a,sign,w): A[k]=dict(svg=a.end(),sign=sign,w=w)   # sign: centre x, centre y, width, height

# newspaper kiosk
a=Art()
a.r(-196,-540,16,190,'trunk').r(180,-540,16,190,'trunk').cut().r(-232,-556,464,164,'cream',5).cut()
a.r(-240,-330,480,214,'door').tone(-240,-330,480,60,.5).cut()
a.c(20,-232,27,'skin').p('M-14 -240q0-34 34-34t34 34q-34-10-68 0z','ink',2).p('M-34 -116v-44q4-44 54-44t54 44v44z','teal').cut()
a.l.append('<path d="M11 -230h.1M29 -230h.1" stroke-width="6"/><path d="M12 -217q8 6 16 0" stroke-width="3"/><path d="M20 -204v88" stroke-width="2.4"/>')
for i,x in enumerate((-222,-158,-94,78,142)):
    y=-300; h=(104,88,112,96,108)[i]; a.r(x,y,54,h,('cream','gold','cream','pink','cream')[i],3); a.p(f'M{x+8} {y+18}h38',None,6)
    for k in range(4 if i%2 else 5): a.p(f'M{x+8} {y+34+k*13}h{38-(k%3)*7}',None,2)
    a.p(f'M{x+14} {y-8}v14M{x+40} {y-8}v14',None,4)
a.p('M-240 -302H240',None,3).cut()
a.r(-268,-122,536,122,'mount').tone(-268,-122,536,24,.5)
for i in range(8): a.r(-256+i*65,-92,54,78,'sky2' if i%2 else 'gold',3)
for i in range(8):
    x=-256+i*65; a.p(f'M{x+10} -76h34M{x+10} -62h26M{x+10} -48h34M{x+10} -34h20',None,2.4)
for i,x in enumerate((-196,-120,120,190)):
    for k in range(5-i%2): a.r(x-34+j(3),-134-k*11,68,12,'cream',2.6)
a.cut().r(-292,-376,584,44,'gold').t_(0,-343,'KORAN  MAJALAH',29).cut().awn(-300,-332,600,12,'red','cream')
a.cut().r(-352,-56,76,56,'cream',3).p('M-352 -28h76M-314 -56v56M-352 -42h76M-352 -14h76',None,2.4).cat(306)
save('koran',a,(0,-474,428,130),760)

# bank
a=Art()
a.r(-318,-372,636,340,'stone').tone(-318,-372,120,340,.4).tone(210,-372,108,340,.4).cut()
a.r(-74,-214,148,180,'door').r(-60,-200,58,166,'glass',3).r(4,-200,58,166,'glass',3).p('M-10 -120v40M12 -120v40',None,6)
a.p('M-50 -186l30 -8M14 -176l34 -14',None,3).cut()
for x in(-286,-198,198,286):
    a.r(x-24,-366,48,18,'cream').r(x-18,-350,36,304,'cream').r(x-27,-50,54,18,'cream'); a.tone(x+3,-350,15,304,.5)
    for d in(-8,2,): a.p(f'M{x+d} -340v282',None,2)
a.cut().r(-346,-420,692,52,'cream').t_(0,-380,'BANK',42).cut()
a.p('M-360 -420L0 -552L360 -420z','red',4.4).p('M-268 -434L0 -532L268 -434z','cream',3.4).c(0,-472,27,'gold').t_(0,-461,'Rp',26).cut()
for i,d in enumerate((0,1,2)): a.r(-340-d*16,-34+d*12,680+d*32,12,'cream',3)
a.cut().p('M-168 -362v30M168 -362v30',None,5).r(-172,-342,344,124,'gold',5).cut()
a.r(330,-150,70,150,'teal').r(342,-134,46,36,'glass',3).r(350,-84,30,8,'ink',2).t_(365,-52,'ATM',18).cut().cat(-352,0,-1)
save('bank',a,(0,-280,318,100),820)

# clinic
a=Art()
a.r(-212,-548,14,170,'stone').r(198,-548,14,170,'stone').cut().r(-236,-556,472,150,'cream',5).cut()
a.r(-304,-366,608,366,'cream').tone(-304,-366,608,40,.45).r(-326,-392,652,30,'teal').cut()
a.r(-280,-300,196,204,'glass').r(84,-300,196,204,'glass').p('M-182 -300v204M182 -300v204',None,3.4).cut()
for x in(-280,-181,84,183): a.p(f'M{x} -300h97q-8 60-60 118 -26-30-37 86z' if x in(-280,84) else f'M{x} -300h97v204q-10-60-38-88-50-56-59-116z','pink',2.6)
a.r(214,-126,60,28,'mount',3).c(140,-140,14,'skin',2.6).p('M122 -98q0-30 18-30t18 30z','gold',2.6).cut()
a.r(-66,-258,132,258,'mount').r(-54,-246,51,234,'glass',3).r(3,-246,51,234,'glass',3).p('M-12 -130v40M12 -130v40',None,6).cut()
a.r(-150,-332,300,50,'red').t_(0,-294,'KLINIK',38,'cream').cut()
a.c(-268,-430,46,'cream',4.4).p('M-280 -460h24v18h18v24h-18v18h-24v-18h-18v-24h18z','red',3).p('M-268 -384v-20',None,8)
a.r(-296,-62,196,14,'trunk',3).p('M-284 -48v48M-112 -48v48',None,7).pot(120).pot(250,64).cut().r(-330,-10,660,12,'stone',3).cat(-206,-62)
save('klinik',a,(0,-481,436,116),760)

# phone-credit counter, the birds sit on its wires
a=Art()
a.r(-262,-540,524,540,'sky2').tone(180,-540,82,540,.45).r(-284,-560,568,26,'mount').cut()
a.p('M-214 -560q-54 -20 -52 -78 54 6 74 56z','cream',3.6).p('M-240 -612l34 -8M-206 -560v-26',None,4).c(-206,-621,5,'red',2.4)
a.r(-246,-520,492,166,'ink',5).cut().p('M-262 -324H262',None,3).cut()
a.r(-242,-330,484,44,'red').t_(0,-297,'PULSA  DATA  SERVIS HP',27,'cream').cut()
a.r(-240,-232,480,232,'door').tone(-240,-232,480,50,.5).cut()
for i in range(8):
    for k in range(2): a.r(-226+i*57,-222+k*46,38,40,('gold','pink','teal','cream','clay')[(i*2+k)%5],2.8)
a.cut().c(-110,-120,24,'skin').p('M-136 -124q0-32 26-30 26-2 26 30 0 26-6 34l-6-36q-20 4-30-8l-6 44q-6-14-4-34z','ink',2).p('M-156 -70v-6q6-24 46-24t46 24v6z','pink').cut()
a.r(-252,-84,504,84,'gold').tone(-252,-84,504,18,.45).r(-236,-62,150,50,'glass',3).r(-72,-62,150,50,'glass',3).r(92,-62,150,50,'glass',3)
for x in(-224,-190,-156,-122,-60,-26,8,42,104,138,172,206): a.r(x,-52,20,32,('mount','ink','red')[abs(x)//2%3],2.2)
a.cut().awn(-262,-286,524,10,'teal','cream',48).cut().r(272,-44,60,10,'red',3).p('M280 -34l-8 34M324 -34l8 34',None,6).cat(302,-44).cut()
for i,x in enumerate((-120,-78,-34,30,66,128,170,232)): a.p(f'M{x-13} -588q6 -20 24 -16 10 2 12 10l7 3-8 3q-2 18-22 18-20 0-31 10 6-14 18-28z','red' if i in(3,) else 'cream',2.6).p(f'M{x+2} -570v9',None,2.6); a.l.append(f'<path d="M{x+13} -596h.1" stroke-width="4"/>')
save('pulsa',a,(0,-437,456,130),700)

# laundry
a=Art()
a.r(-300,-400,600,400,'gold').tone(-300,-400,600,34,.4).tone(230,-400,70,400,.4).r(-318,-424,636,28,'mount').cut()
a.r(-228,-572,14,150,'trunk').r(214,-572,14,150,'trunk').cut().r(-246,-580,492,140,'cream',5).cut()
a.r(-284,-388,300,46,'red').t_(-134,-353,'LAUNDRY',34,'cream').cut()
for i,x in enumerate((-272,-172,-72)):
    a.r(x,-150,92,150,'cream').r(x+8,-142,76,18,'stone',2.6).c(x+46,-66,35,'stone').c(x+46,-66,26,('sky2','teal','pink')[i]).p(f'M{x+22} -60q12 -14 24 0t24 -2',None,3)
    a.c(x+70,-133,5,'red',2)
    a.r(x,-306,92,150,'cream').r(x+8,-298,76,18,'stone',2.6).c(x+46,-222,35,'stone').c(x+46,-222,26,('pink','sky2','leaf')[i]).p(f'M{x+22} -218q12 -14 24 0t24 -2',None,3)
a.cut().r(52,-300,222,300,'door').r(64,-288,96,288,'glass',3).r(166,-288,96,180,'glass',3).cut()
a.r(150,-92,130,92,'teal').p('M150 -66h130',None,3)
for k in range(4): a.r(164+j(3),-108-k*13,70,14,('cream','pink','sky2','red')[k],2.6)
a.cut().p('M-356 -330Q-330 -300 -300 -296',None,3)
a.awn(36,-338,264,6,'red','cream',44).cut()
for x,y,c in((356,-60,'mount'),): a.r(x-34,-60,68,60,'pink').p(f'M{x-40} -60h80l-8 -26h-64z','cream').p(f'M{x-26} -46v36M{x-8} -46v36M{x+10} -46v36M{x+26} -46v36',None,2.6)
a.cat(16,0,1)
save('laundry',a,(0,-510,452,108),780)
line=Art(); X=0  # washing line, hung between laundry and pole
line.p('M-520 -300Q-410 -262 -300 -330',None,3)
for i,(x,y) in enumerate(((-500,-292),(-448,-280),(-392,-284))):
    c=('red','cream','teal')[i]; line.p(f'M{x} {y}l-10 26 12 6v44h34v-44l12 -6-10 -26q-14 10-38 0z',c,3)
A['laundry']['svg']=line.end()+A['laundry']['svg']

# bus shelter with a route network on its glass
a=Art()
a.r(-306,-394,612,18,'stone').cut().r(-292,-380,18,380,'mount').r(274,-380,18,380,'mount').r(-276,-342,552,262,'cream').cut()
import math
N=[(-236,-130),(-206,-280),(-120,-210),(-92,-306),(-28,-140),(6,-256),(84,-306),(112,-176),(190,-250),(236,-120),(-150,-108)]
for u,v in((0,1),(0,2),(1,2),(1,3),(3,5),(2,5),(2,4),(4,5),(5,6),(6,8),(5,7),(7,8),(7,9),(4,7),(8,9),(0,10),(10,4)): a.p(f'M{N[u][0]} {N[u][1]}L{N[v][0]} {N[v][1]}',None,3)
a.l.append('<path d="'+'M'+'L'.join(f'{N[i][0]} {N[i][1]}' for i in(0,2,4,7,9))+'" style="stroke:var(--red)" stroke-width="11"/>'); a.cut()
for i,(x,y) in enumerate(N): a.c(x,y,11 if i not in(0,9) else 17,'red' if i in(0,9) else 'gold' if i in(2,4,7) else 'sky2')
a.cut().r(-250,-72,500,16,'trunk').r(-250,-92,500,14,'trunk').p('M-220 -56v56M0 -56v56M220 -56v56',None,9).cut()
a.p('M-344 -396q344 -64 688 0l-10 26q-334 -56 -668 0z','red',4.4).cut().r(-160,-430,14,40,'ink',0).r(146,-430,14,40,'ink',0).r(-228,-566,456,140,'gold',5).cut()
a.r(330,-330,10,330,'stone').c(335,-352,40,'mount',4.4).t_(335,-340,'HALTE',20,'cream').cut()
a.r(-46,-128,46,36,'clay',3).p('M-36 -128q12 -26 26 0',None,4).cat(120,-92)
save('halte',a,(0,-496,416,108),780)

# boarding house
a=Art()
a.p('M150 -600h84v62h-84z','red').p('M146 -600q46 -26 92 0z','red').p('M158 -538v24M226 -538v24M192 -538v24',None,6).cut()
a.r(-270,-516,540,516,'pink').tone(196,-516,74,516,.45).r(-292,-538,584,28,'clay').cut()
for f,y in enumerate((-494,)):
    for i in range(5):
        x=-250+i*104; g=('glow','door','glow','glow','door')[i]; a.r(x,y,78,84,g).p(f'M{x+39} {y}v84',None,3)
        if i in(0,3): a.p(f'M{x} {y}h34q-4 50-34 70z','teal',2.6)
        if i==2: a.c(x+58,y+48,12,'ink',2).p(f'M{x+42} {y+84}q0-24 16-24t16 24z','red',2.4)
a.cut().r(-286,-410,572,14,'cream',3).p('M-286 -440H286',None,3.4)
for i in range(23): a.p(f'M{-282+i*25.6:.0f} -440v30',None,2.4)
a.p('M-150 -440l-8 20 10 4v34h28v-34l10 -4-8 -20z','cream',2.8).p('M60 -440v52h50v-52z','gold',2.8).cut()
for i in range(5):
    if i in(1,2,3): continue
    x=-250+i*104; a.r(x,-370,78,94,'glow').p(f'M{x+39} -370v94M{x} -326h78',None,3)
a.cut().r(-160,-378,320,122,'cream',5).cut()
a.r(-250,-220,110,220,'glow').p('M-250 -148h110M-195 -220v148',None,3).r(-262,-74,134,12,'cream',3).pot(-236,30).pot(-160,40).cut()
a.r(-88,-222,150,222,'leaf').r(-76,-208,58,196,'door',3).r(-8,-208,58,196,'door',3).c(-26,-104,4,'gold',2).c(2,-104,4,'gold',2)
a.r(92,-206,160,132,'glow').p('M172 -206v132M92 -140h160',None,3).cut()
a.p('M96 0v-46q0-14 14-14h54l14 -30h18l-6 30q30 6 32 34',None,5).c(116,-22,22,'ink').c(116,-22,9,'cream').c(204,-22,22,'ink').c(204,-22,9,'cream').p('M104 -60h64l12 -18h-60q-14 2-16 18z','red',3).cut()
a.r(-330,-96,70,96,'stone').r(-334,-106,78,12,'cream',3).t_(-295,-44,'KOST',20).cat(-296,-106)
save('kost',a,(0,-317,296,100),700)

# prayer house
a=Art()
a.r(240,-560,56,560,'cream').tone(274,-560,22,560,.5).p('M234 -560q34 -78 68 0z','leaf').r(230,-470,76,16,'stone',3).r(230,-300,76,16,'stone',3).p('M256 -520v-20q12-18 24 0v20z','glow',3)
a.p('M268 -604v-22',None,4).p('M278 -650a14 14 0 1 1-20 0 12 12 0 0 0 20 0z','gold',3).cut()
a.r(-276,-330,500,330,'cream').tone(-276,-330,500,30,.4).r(-292,-352,532,26,'teal').cut()
a.p('M-150 -352c-30 -92 86 -110 124 -190 38 80 154 98 124 190z','leaf',4.4); a.f.append('<path d="M-26 -542c38 80 154 98 124 190h-70c24-90-20-120-54-190z" fill="url(#dots)" opacity=".5"/>'); a.p('M-26 -542v-24',None,4).p('M-15 -592a15 15 0 1 1-22 0 13 13 0 0 0 22 0z','gold',3)
a.p('M-100 -372q-16 -60 40 -104M48 -372q16 -60 -40 -104',None,2.6).cut()
for x in(-250,-150,54,154): a.p(f'M{x} -40v-96q0-44 34-64 34 20 34 64v96z','glow',3.4).p(f'M{x+34} -200v160M{x} -110h68',None,2.6)
a.p('M-70 0v-124q0-56 48-84 48 28 48 84v124z','door',4).p('M-22 -208v208',None,3).cut()
a.r(-196,-322,340,96,'ink',5).cut()
a.r(-300,-24,548,12,'stone',3).r(-316,-12,580,14,'stone',3).cut()
for i,x in enumerate((-126,-98,-60,20,52,92,120)): a.p(f'M{x} -26q-3 -14 6 -15 9 1 6 15z',('red','gold','mount','teal')[i%4],2.4).p(f'M{x+14} -26q-3 -14 6 -15 9 1 6 15z',('red','gold','mount','teal')[i%4],2.4)
a.c(-320,-92,40,'clay',4,46).c(-320,-92,28,'cream',3,34).p('M-348 -52l-10 52M-292 -52l10 52',None,7).cat(196,-24)
save('mushola',a,(-26,-274,312,78),740)

# food stall: used for About and for the last stop
a=Art()
a.r(-222,-560,16,190,'trunk').r(206,-560,16,190,'trunk').cut().r(-250,-566,500,146,'cream',5).cut()
a.r(-270,-350,540,240,'teal').tone(-270,-350,540,54,.5)
for i in range(6): a.p(f'M{-248+i*22} -270h16v44q-8 10-16 0z',('red','gold','pink')[i%3],2.6)
a.p('M-256 -270H-110M-256 -196H-110',None,4)
for i,x in enumerate((-246,-214,-182,-148)): a.r(x,-232,22,36,('leaf','red','gold','clay')[i],2.6).r(x+6,-244,10,12,'cream',2.2)
a.cut().c(26,-226,28,'skin').p('M-6 -230q-6 -44 32 -44t32 44q4 34-6 40 0-30-10-44-24 10-38-2-6 20-6 46-8-6-4-40z','red',2.6).p('M-32 -110v-46q6-40 58-40t58 40v46z','gold').cut()
a.l.append('<path d="M17 -224h.1M35 -224h.1" stroke-width="6"/><path d="M18 -211q8 7 16 0" stroke-width="3"/>')
a.r(120,-196,64,86,'stone').p('M112 -196h80l-10 -16h-60z','cream').p('M184 -168q24 0 22 -24',None,5).p('M136 -218q-8 -14 2 -24t0 -24M164 -218q-8 -14 2 -24t0 -24',None,3).cut()
a.r(-292,-124,584,20,'trunk').r(-280,-104,560,104,'red').tone(-280,-104,560,22,.5).t_(0,-64,'KOPI   MIE   GORENGAN',32,'cream').cut()
for x in(-220,-170,86): a.r(x,-152,24,28,'glass',2.8).p(f'M{x+24} -146q12 2 0 14',None,3)
a.p('M-90 -124q4 -34 44 -34t44 34z','glass',3).p('M-78 -126q10 -14 20 0 8 -16 20 0 10 -12 20 0z','clay',2.6).cut()
a.awn(-312,-374,624,12,'gold','red',56).cut()
for x in(-196,-60,150): a.r(x-34,-52,68,12,'mount',3).p(f'M{x-24} -40l-6 40M{x+24} -40l6 40',None,6)
a.cat(334)
save('warung',a,(0,-493,464,112),760)

# billboard and Tugu Kujang: the first stop
a=Art(); a.t+='<g transform="translate(-84 0) scale(.8)">'
a.p('M-430 0l16 -56h136l16 56z','stone').p('M-404 -56l10 -44h96l10 44z','cream').p('M-380 -100l14 -290h40l14 290z','cream').tone(-346,-390,30,290,.5).p('M-386 -390h80l-12 -28h-56z','stone')
a.p('M-360 -418c-8 -36-4 -60-20 -84 22 8 30 0 26 -22-4 -34-18 -44-8 -80 12 -32 38 -46 40 -84 26 40 24 76 8 106-14 26 0 40 4 66 4 36-14 62-22 98z','blade',4); a.l.append('<circle cx="-338" cy="-566" r="5"/><circle cx="-340" cy="-534" r="5"/><circle cx="-334" cy="-500" r="5"/>'); a.cut(); a.t+='</g>'
a.r(-170,-280,22,280,'ink',0).r(238,-280,22,280,'ink',0).p('M-148 -170L238 -20M238 -170L-148 -20',None,5).cut()
a.r(-250,-520,590,250,'red',5.6).r(-228,-498,546,206,'cream',4).cut()
for x in(-150,45,240): a.p(f'M{x} -520v-24q0-12 14-12h12',None,5).p(f'M{x+22} -570l34 9-6 24-34-6z','gold',3)
a.pot(-40,60).pot(130,44).cat(66)
save('baliho',a,(45,-395,508,170),900)

# riders and cars
a=Art()
a.c(-66,-30,30,'ink').c(-66,-30,13,'cream').c(74,-30,30,'ink').c(74,-30,13,'cream').p('M-84 -58h96l18 -30h26l-12 40 -26 10h-86z','red').p('M56 -92l18 60',None,7).p('M50 -104h24l6 14h-26z','gold',3).cut()
a.p('M-70 -62q-10 -96 34 -128 40 -10 56 34l40 44-12 18-46 -26-2 58z','gold',4).tone(-66,-110,40,48,.5).c(-6,-206,27,'mount').p('M-2 -214h24v14h-24z','glass',3).p('M-20 -62l6 40h26',None,8)
ojek=a.end()
def palm(x,h,k=1):
    a=Art(); a.p(f'M{x-6} 0q{10*k} {-h*.5} 2 {-h}l9 0q{8*k} {h*.5} 5 {h}z','trunk',3); tx,ty=x+2,-h
    for b in((-58,-14,-74,26),(-44,-44,-66,-20),(10,-54,36,-48),(56,-34,74,-4),(54,-2,66,36),(-30,10,-40,44)):
        q,r,e,g=[v*k for v in b]; a.p(f'M{tx} {ty}q{q*.5:.0f} {r*1.2:.0f} {e:.0f} {g:.0f}q{-e*.2:.0f} {-g*.2-12*k:.0f} {-e:.0f} {-g:.0f}z','leaf',3)
    return a.end()
# far layer, 1600 wide and seamless
a=Art()
a.p('M0 0V-150C120 -190 200 -150 300 -190S470 -300 540 -330C590 -356 620 -384 660 -392c26 -4 40 20 62 22 26 2 36 34 66 30 34 -4 52 -34 86 -38 32 -4 48 12 74 -8 34 -28 56 -34 84 -14 40 28 60 66 110 86 90 40 150 130 250 150S1540 -140 1600 -150V0z','mount',0).p('M0 -150C120 -190 200 -150 300 -190S470 -300 540 -330C590 -356 620 -384 660 -392c26 -4 40 20 62 22 26 2 36 34 66 30 34 -4 52 -34 86 -38 32 -4 48 12 74 -8 34 -28 56 -34 84 -14 40 28 60 66 110 86 90 40 150 130 250 150S1540 -140 1600 -150',None,4)
for x,y in((580,-320),(660,-350),(740,-310),(900,-350),(990,-370),(1090,-300)): a.p(f'M{x} {y}q-14 40 -44 76',None,3)
a.f.append('<path d="M660 -392c20 70 -40 110 -60 180s-60 110 -120 130h330c-50 -60 -10 -120 -60 -180s-60 -70 -90 -130z" fill="url(#dots)" opacity=".45"/><path d="M1030 -400c-10 70 30 90 40 150s50 110 120 140h210c-60 -40 -110 -120 -190 -160 -50 -20 -70 -60 -180 -130z" fill="url(#dots)" opacity=".45"/>')
a.cut().p('M0 0V-70c100 -40 200 -20 280 -6s170 -30 260 -6 180 -20 260 -10 150 -36 260 -20 130 20 210 6 100 -26 330 36V0z','hill',0).p('M0 -70c100 -40 200 -20 280 -6s170 -30 260 -6 180 -20 260 -10 150 -36 260 -20 130 20 210 6 100 -26 330 36',None,4); a.f.append('<path d="M0 0V-40c300 -30 600 30 900 -4s500 10 700 4V0z" fill="url(#dots)" opacity=".4"/>')
far=a.end()
pole=Art(); pole.r(-7,-470,14,470,'trunk',3).p('M-34 -452h82M-26 -430h66',None,6)
# hero scene and angkot from the first mockup
g=open(D+'/street.py',encoding='utf-8').read()
ns={'__file__':D+'/street.py'}; exec(g,ns)
fix=lambda t:re.sub(r'style="fill:var\((--\w+)\);stroke:none"',r'style="fill:var(\1);stroke:none"',t)
# passers-by. "@a"/"@b" are the leg angles, filled in by life.js to bake the walk frames
L={}
def leg(a,k,low,shoe='ink',x=0,h=64,w=19): a.cut(); a.t+=f'<g transform="rotate({k} {x} {-h})">'; a.r(x-w/2,-h-4,w,h-4,low,3.2).p(f'M{x-11} -10h20q14 2 14 10h-34z',shoe,3.2); a.cut(); a.t+='</g>'
def thick(a,d,col,w=15): a.l.append(f'<path d="{d}" stroke-width="{w}"/><path d="{d}" style="stroke:var(--{col})" stroke-width="{w-6}"/>')
def ped(top,low,umb=None,head='ink',veil=False,arm=None,bag=None,k=1,hat=False,shoe='ink'):
    a=Art(); a.t+=f'<g transform="scale({k})">'; leg(a,'@a',low,shoe); leg(a,'@b',low,shoe)
    a.p('M-28 -134q28 -14 54 0l14 108h-80z' if veil else 'M-26 -132q26 -14 50 0l4 72h-58z',top); a.tone(-28,-130,16,64,.45)
    if bag: a.r(-46,-128,24,48,bag,3.2)
    a.cut(); a.p('M-20 -166q0 -22 20 -22t20 22 -20 26 -20 -26z','skin',3.4)
    if veil: a.p('M-26 -126q-10 -64 24 -66 32 0 26 30 -2 4 -6 -2 -4 -14 -18 -12 -12 4 -8 22 2 14 18 16l8 16q-20 12 -44 -4z',head,3)
    else: a.p('M-23 -164q-10 -26 12 -30 16 -12 30 0 14 6 6 24 -10 -10 -18 -8 -18 2 -24 0 -2 6 -6 14z',head,2)
    if hat: a.p('M-44 -174L0 -218L44 -174Q0 -162 -44 -174z','gold',3.4)
    a.cut(); a.l.append('<path d="M6 -163h.1M15 -163h.1" stroke-width="5.4"/><path d="M4 -152q6 5 11 0" stroke-width="2.8"/>')
    if umb:
        a.p('M30 -118V-222',None,5); thick(a,'M14 -124q22 14 14 -26',arm or top); a.cut().c(30,-154,7,'skin',3).cut()
        if umb=='talas': a.p('M-66 -206Q-54 -272 14 -258Q50 -292 104 -246Q128 -212 106 -196Q64 -226 28 -212Q-20 -226 -66 -206z','leaf',4).p('M28 -212Q30 -240 14 -258M28 -218Q-10 -242 -46 -222M28 -218Q62 -250 96 -222',None,2.8)
        else: a.p('M-72 -218C-68 -286 -12 -306 30 -306S128 -286 132 -218Q115 -232 98 -218 81 -232 64 -218 47 -232 30 -218 13 -232 -4 -218 -21 -232 -38 -218 -55 -232 -72 -218z',umb,4).p('M30 -306C4 -300 -4 -260 -4 -218M30 -306C56 -300 64 -260 64 -218M30 -306C-20 -300 -38 -260 -38 -218M30 -306C80 -300 98 -260 98 -218M30 -306v-12',None,3)
    a.cut(); a.t+='</g>'; return a
def live(k,a,b,text=None): L[k]=dict(svg=a if isinstance(a,str) else a.end(),box=b,**({'text':text} if text else {}))
P=[-100,-330,250,338]
live('ibu',ped('pink','door','gold','teal',True),P)
live('bapak',ped('cream','door','sky2',arm='cream',bag='trunk'),P)
live('mbak',ped('teal','jeans','pink',bag='gold',shoe='red'),P)
live('talas',ped('cream','red','talas',k=.72,bag='mount',shoe='ink'),P)
a=ped('cream','red',k=.68,bag='clay'); a.t=a.t[:-4]; thick(a,'M16 -124q20 -10 26 -44','skin',13); thick(a,'M-16 -124q-22 -8 -30 -40','skin',13); a.cut(); a.t+='</g>'; live('bocah',a,P)
# meatball cart, pushed by a seller in a farmer's hat
a=ped('gold','jeans',hat=True); thick(a,'M8 -116q22 12 48 0','gold'); a.cut()
a.r(62,-226,9,116,'trunk',3).r(196,-226,9,116,'trunk',3).cut().r(64,-180,138,62,'glass',3.4).cut()
for x,y in((84,-130),(104,-130),(124,-130),(94,-144),(114,-144)): a.c(x,y,9,'clay',2.6)
a.r(150,-160,42,40,'stone',3).cut().r(50,-122,166,84,'mount').tone(50,-122,166,18,.5).cut().awn(48,-250,172,6,'red','cream',26).cut()
a.c(150,-30,30,'ink').c(150,-30,20,'cream').p('M150 -50v40M130 -30h40',None,3).p('M76 -38v36',None,8); live('bakso',a,[-70,-262,310,270],['BAKSO',133,-72,36,'cream'])
# palace deer
a=Art()
for x,k in((-44,'@a'),(38,'@b')): leg(a,k,'clay','ink',x,70,13)
for x,k in((-34,'@b'),(48,'@a')): leg(a,k,'clay','ink',x,70,13)
a.p('M64 -174q-20 -22 -10 -52M52 -204q-14 -4 -18 -20M72 -176q0 -26 20 -44M80 -204q14 0 22 -12',None,5).cut()
a.p('M-62 -116Q-20 -132 34 -120L50 -160Q56 -180 76 -178L100 -164Q106 -152 92 -150L76 -146L66 -96Q58 -64 20 -66L-34 -62Q-68 -62 -66 -96z','clay',3.8).p('M54 -168q-22 -10 -26 4 12 14 28 8z','clay',3).p('M-64 -112q-18 0 -14 22 10 0 16 -10z','cream',3)
for x,y in((-40,-104),(-18,-110),(6,-106),(26,-98),(-28,-88),(-4,-88)): a.c(x,y,5,'cream',0)
a.cut(); a.l.append('<path d="M78 -164h.1" stroke-width="7"/><path d="M99 -160h.1" stroke-width="7"/>'); live('rusa',a,[-100,-245,220,252])
# the orange cat, on the move
a=Art()
for x,k in((-28,'@a'),(28,'@b'),(-20,'@b'),(36,'@a')): a.cut(); a.t+=f'<g transform="rotate({k} {x} -28)">'; thick(a,f'M{x} -28v24','clay',13); a.cut(); a.t+='</g>'
thick(a,'M-38 -40q-28 -4 -24 -42','clay',13); a.cut().p('M-42 -48Q0 -58 32 -50L36 -72L46 -64L58 -64L68 -72L70 -50Q70 -34 52 -34L38 -20H-36Q-52 -30 -42 -48z','clay',3.4).p('M-22 -52v12M-8 -53v12M6 -53v12',None,3).cut(); a.l.append('<path d="M50 -52h.1M62 -52h.1" stroke-width="5"/>'); live('kucing',a,[-80,-96,165,104])
b='M-18 0q8 -6 11 -15Q-1 -34 16 -30q10 2 12 11l9 3 -9 3q-2 18 -22 18 -14 0 -24 10z'
live('burung0',Art().p(b,'cream',3).p('M6 4v9M12 3v9',None,2.6),[-34,-66,84,92])
live('burung1',Art().p(b,'cream',3).cut().p('M-4 -14Q-14 -50 -26 -58Q8 -56 14 -16z','cream',3),[-34,-66,84,92])
live('burung2',Art().p(b,'cream',3).cut().p('M-6 -14Q-22 6 -28 20Q8 20 14 -12z','cream',3),[-34,-66,84,92])
sw=lambda t,m:re.sub(r'--(\w+)',lambda q:'--'+m.get(q[1],q[1]),t)
at=re.sub(r'<text.*?</text>','',ns['angkot']); at=f'<g transform="translate(-160 -147)">{at}</g>'
for k,m in(('angkot',{}),('angkot2',{'angkot':'mount'})): live(k,sw(at,m),[-168,-160,336,164],['BOGOR',-13,-137,15,'ink'])
for k,m in(('motor',{}),('motor2',{'gold':'teal','red':'mount','mount':'red'})): live(k,sw(ojek,m),[-112,-250,234,256])
q=ns['scene'].split('<g ><g '); clouds=['<g ><g '+v for v in q[1:3]]; scene=q[0]+''.join('<g ><g '+v for v in q[3:])   # clouds drift, so they leave the still picture
# the main character: red raincoat, gold boots, round glasses, a quiff and a magnifying glass. Nobody else wears a full red coat or the cream outline.
COAT='M-28 -136q28 -14 56 0l12 90q-36 14 -88 2z'; HAIR='M-26 -170Q-40 -206 -10 -212Q-8 -232 18 -230Q46 -226 38 -200Q34 -190 26 -188Q0 -194 -10 -180Q-14 -160 -20 -156z'; FACE='M-24 -172q0 -26 24 -26t26 26 -24 32 -26 -32z'
DOME='M-78 -222C-74 -292 -14 -312 30 -312S134 -292 138 -222Q124 -234 110 -222 98 -234 84 -222 58 -236 30 -222 2 -236 -24 -222 -38 -234 -50 -222 -64 -234 -78 -222z'
LEG='M-10 -66h21l-1 58h-19z'; BOOT='M-13 -38h25v24q14 2 14 14h-39z'
A1='M-10 -120q-22 16 -14 42'; A2='M-12 -118q-26 26 -2 2l2 -16'
halo=lambda d,w=17:f'<path d="{d}" style="fill:#fff4da;stroke:#fff4da" stroke-width="{w}"/>'
rest=f'<path d="M-24 -76L-29 -52" stroke-width="10"/><circle cx="-34" cy="-34" r="18" style="fill:var(--glass)" stroke-width="10"/><circle cx="-34" cy="-34" r="18" style="stroke:var(--gold)" stroke-width="4.4"/><path d="M-42 -40q4 -7 10 -7" style="stroke:#fff" stroke-width="3.4"/><path d="{A1}" stroke-width="18"/><path d="{A1}" style="stroke:var(--red)" stroke-width="11"/><circle cx="-24" cy="-76" r="7.5" style="fill:var(--skin)" stroke-width="3.2"/>'
look=f'<path d="M-14 -136L2 -154" stroke-width="10"/><circle cx="17" cy="-174" r="25" style="fill:#fff" stroke-width="11"/><circle cx="17" cy="-174" r="25" style="stroke:var(--gold)" stroke-width="5"/><circle cx="19" cy="-173" r="11" style="fill:var(--ink);stroke:none"/><circle cx="23" cy="-178" r="4" style="fill:#fff;stroke:none"/><path d="{A2}" stroke-width="18"/><path d="{A2}" style="stroke:var(--red)" stroke-width="11"/><circle cx="-13" cy="-136" r="7.5" style="fill:var(--skin)" stroke-width="3.2"/>'
roll='<path d="M2 -88L152 -166L171 -166" stroke-width="11"/><path d="M2 -88L152 -166L171 -166" style="stroke:var(--gold)" stroke-width="5"/><rect class="rl" x="158" y="-212" width="27" height="88" rx="9" style="fill:var(--mount)" stroke-width="4.4"/><path d="M165 -200v62" style="stroke:#fff" stroke-width="3" opacity=".7"/><path d="M-10 -120q8 26 40 18" stroke-width="18"/><path d="M-10 -120q8 26 40 18" style="stroke:var(--red)" stroke-width="11"/><circle cx="34" cy="-104" r="7.5" style="fill:var(--skin)" stroke-width="3.2"/>'
def hero(arm): return f'''<g class="ln"><g class="leg a">{halo(LEG)}{halo(BOOT)}</g><g class="leg b">{halo(LEG)}{halo(BOOT)}</g>{halo(COAT)}{halo(FACE)}{halo(HAIR)}<path d="M30 -118V-222" style="stroke:#fff4da" stroke-width="17"/><g class="dome">{halo(DOME)}</g>
{"".join(f'<g class="leg {k}"><path d="{LEG}" style="fill:var(--ink)" stroke-width="3.2"/><path d="{BOOT}" style="fill:var(--gold)" stroke-width="3.6"/><path d="M-13 -29h25" stroke-width="2.8"/></g>' for k in "ab")}
<path d="{COAT}" style="fill:var(--red)" stroke-width="4.4"/><path d="M-28 -136l-16 88q14 4 24 4l4 -94z" style="fill:url(#dots);stroke:none" opacity=".4"/><path d="M8 -138l6 94M22 -86l12 -2" stroke-width="3"/><circle cx="16" cy="-112" r="3" style="fill:var(--gold)" stroke-width="2.2"/><circle cx="18" cy="-68" r="3" style="fill:var(--gold)" stroke-width="2.2"/>
<path d="M-30 -134q-8 -18 14 -20q22 12 42 2q12 8 4 20q-30 12 -60 -2z" style="fill:var(--red)" stroke-width="3.6"/>
<path d="M18 -126q24 14 12 -28" stroke-width="17"/><path d="M18 -126q24 14 12 -28" style="stroke:var(--red)" stroke-width="10"/><path d="{FACE}" style="fill:var(--skin)" stroke-width="3.8"/><path d="{HAIR}" style="fill:var(--ink)" stroke-width="3"/><path d="M-2 -216q14 -8 26 0" style="stroke:#6f7bff" stroke-width="3.4"/>
<circle cx="5" cy="-173" r="9.5" style="fill:#fff" stroke-width="3.6"/><circle cx="23" cy="-173" r="8.5" style="fill:#fff" stroke-width="3.6"/><path d="M-5 -174l-14 -3M7 -172h.1M24 -172h.1" stroke-width="4.6"/><path d="M4 -154q8 6 15 -1" stroke-width="3.2"/></g>
<g class="ln umb"><path d="M30 -118V-222" stroke-width="5"/><circle cx="30" cy="-154" r="7.5" style="fill:var(--skin)" stroke-width="3.2"/><g class="dome"><path d="{DOME}" style="fill:var(--cream)" stroke-width="4.4"/><path d="M-24 -222C-20 -274 6 -304 30 -312 54 -304 80 -274 84 -222Q58 -236 30 -222 2 -236 -24 -222z" style="fill:var(--mount)" stroke-width="3.4"/><path d="M30 -312V-222M-50 -222C-46 -276 -6 -304 30 -312M110 -222C106 -276 66 -304 30 -312M30 -312v-14" stroke-width="3.2"/></g></g>{arm}'''
person=hero(f'<g class="ln rest">{rest}</g><g class="ln peer">{look}</g><g class="ln roll">{roll}</g>'); me=[hero(f'<g class="ln">{rest}</g>'),hero(f'<g class="ln">{look}</g>'),hero(f'<g class="ln">{roll}</g>')]
# at the stall: seated on a stool (seat 52 high), umbrella folded, coffee in hand
h=hero(''); face=h[h.index(f'<path d="{FACE}" style="fill:var(--skin)"'):h.index('</g>\n<g class="ln umb">')]
SC='M-26 -138q26 -14 52 0l7 74q-34 12 -66 2z'; UM='M-74 -6L-88 -84Q-80 -96 -66 -92L-58 -88Z'; TH='M-2 -62H38V-22'
def shin(x,y): return f'<g transform="translate({x} {y})"><path d="{TH}" style="stroke:var(--ink)" stroke-width="22"/><g transform="translate(37 0)"><path d="{BOOT}" style="fill:var(--gold)" stroke-width="3.6"/><path d="M-13 -29h25" stroke-width="2.8"/></g></g>'
cup='<path d="M16 -114Q30 -88 50 -100" stroke-width="18"/><path d="M16 -114Q30 -88 50 -100" style="stroke:var(--red)" stroke-width="11"/><path d="M47 -128h24l-4 32h-16z" style="fill:var(--glass)" stroke-width="3.6"/><path d="M49 -118h20l-3 20h-14z" style="fill:var(--trunk);stroke:none"/><circle cx="52" cy="-103" r="7.5" style="fill:var(--skin)" stroke-width="3.2"/>'
sit=f'''<g class="ln">{halo(UM)}{halo(BOOT.replace("M-13","M37"),17)}<path d="{TH}" style="stroke:#fff4da" stroke-width="38"/><g transform="translate(0 14)">{halo(SC)}{halo(FACE)}{halo(HAIR)}</g>
<path d="{UM}" style="fill:var(--cream)" stroke-width="3.8"/><path d="M-74 -6L-78 -92" style="stroke:var(--mount)" stroke-width="7"/><path d="M-74 -6v6M-76 -92L-78 -112q-1 -12 -12 -10" stroke-width="4.6"/>
{shin(13,-7)}{shin(0,0)}<g transform="translate(0 14)"><path d="{SC}" style="fill:var(--red)" stroke-width="4.4"/><path d="M-26 -138l-14 76q14 4 24 4l2 -84z" style="fill:url(#dots);stroke:none" opacity=".4"/><path d="M-30 -134q-8 -18 14 -20q22 12 42 2q12 8 4 20q-30 12 -60 -2z" style="fill:var(--red)" stroke-width="3.6"/>{face}</g><g class="cup">{cup}</g></g>'''
me.append(sit)
open(D+'/../public/site/art.js','w',encoding='utf-8').write('window.ART='+json.dumps(dict(shops=A,far=far,pole=pole.end(),palm=palm(0,300,1.5),palm2=palm(0,190,1.1),ojek=ojek,scene=scene,angkot=ns['angkot'],clouds=clouds,life=L,person=person,me=me,sit=sit),ensure_ascii=False,separators=(',',':')))
print({k:len(v['svg'])//1024 for k,v in A.items()},os.path.getsize(D+'/../public/site/art.js')//1024,'KB')
