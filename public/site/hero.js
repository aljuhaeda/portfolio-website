// First screen. 1,364 drops, one per company in the BankruptWatch test set.
let heroState=0;
const own=(l,k)=>`<i aria-hidden="true">↓</i>${SITE.intro.own[k][l]}`; // for those who would rather walk by themselves
function Hero(hero,o){const l=o.l,S=SITE.hero,NF=l?'id-ID':'en-US';
 hero.className='hero';hero.innerHTML=`<div class="sky day"></div><div class="sky night x"></div><svg class="scene day" aria-hidden="true">${ART.scene}</svg><svg class="scene night x" aria-hidden="true">${ART.scene}</svg><canvas aria-hidden="true"></canvas><svg class="mv per" width="1" height="1" aria-hidden="true"><g>${ART.person}</g></svg><div class="grain"></div>
 <div class="copy"><h1 tabindex="-1"></h1><p class="say" aria-live="polite"></p><div class="btns"><button class="btn wk">${SITE.intro.guide[l]}</button><button class="btn two go"></button><button class="own">${own(l,0)}</button></div></div>`;
 const $=q=>hero.querySelector(q),$$=q=>[...hero.querySelectorAll(q)],cv=$('canvas'),x=cv.getContext('2d'),me=$('.per'),h1=$('h1'),say=$('.say'),go=$('.go'),still=STILL,scenes=$$('.scene');
 let W,H,s,ox,oy,phone,dead=false,on=true;
 const N=1364,R=(a,b)=>a+Math.random()*(b-a),P=[...Array(N)].map((_,i)=>({u:Math.random(),v:Math.random(),z:Math.random(),k:i<25?1:i<44?2:i<81?3:0}));
 let px=1010,tx=1010,rate=1,free=0,wait=1.2,pace=150,posed=false,hop=0,age=9,base=440,splash=[];
 function res(){const d=dpr();cv.width=W*d;cv.height=H*d;x.setTransform(d,0,0,d,0,0)}
 function size(){W=hero.clientWidth;H=hero.clientHeight;phone=W<=760||W<H;res();
  if(phone){if(heroState==0||base==440){const b=$('.btns');base=$('.copy').offsetTop+b.offsetTop+b.offsetHeight+92}s=Math.min(W/640,Math.max(.4,(H-base-10)/652))}else s=Math.max(W/1600,H/900);ox=W-1600*s;oy=H-900*s;
  for(const v of scenes)v.setAttribute('viewBox',`${-ox/s} ${-oy/s} ${W/s} ${H/s}`);
  for(const p of P){p.x=p.u*(W+160)-80;p.y=p.v*H;p.g=oy+(806+p.z*88)*s}
  const cr=$('.copy').getBoundingClientRect(),b=$('.btns').getBoundingClientRect();free=phone?0:Math.max(b.right,$('.say').getBoundingClientRect().right)-hero.getBoundingClientRect().left+20;
  const[lo,hi]=span();px=clamp(px,lo,hi);tx=clamp(tx,lo,hi);crowd.bake(hero.classList.contains('n')?'night':'day',SD,s);place()}
 const dpr=()=>DPR([2,1.25,.75]),SD=dpr(),span=()=>[(Math.max(0,free)-ox)/s+90,(W-ox)/s-90];
 // the street: pavement, far lane, near lane. Indonesia drives on the left.
 const small=innerWidth<=760,crowd=Crowd([{y:793,size:.44,n:small?4:9,kinds:FOLK,ink:1.7},{y:843,size:.62,n:small?1:2,kinds:['angkot','motor','angkot2','motor2'],dir:1,v:105,ink:1.25},{y:862,size:.62,n:small?1:2,kinds:['motor2','motor'],dir:-1,v:165,ink:1.25}]);
 const wire=(a,b,sag,t)=>[a+(b-a)*t,606+2*t*(1-t)*sag],birds=Birds([.52,.57,.63,.74,.8].map(t=>wire(435,805,34,t)).concat([.1,.16,.24,.5,.56,.62,.85].map(t=>wire(1039,1417,34,t))));
 const POOL=[[90,842,120],[380,872,170],[700,838,110],[930,878,190],[1250,846,150],[1460,876,120]];
 // he has his own plans: walk somewhere, stand, turn round, jump in a puddle, sometimes run
 const look=v=>me.classList.toggle('look',!!v); // raises the magnifying glass
 function wander(dt){if(Math.abs(tx-px)>3||hop>0)return;if((wait-=dt)>0)return;look(0);const[lo,hi]=span(),r=posed?1:Math.random();posed=r<.66; // one pose, then always a walk
  wait=R(.5,2.1);if(r<.42){look(1);wait=R(1.6,2.8);return}if(r<.52){me.f=-(me.f||1);return}if(r<.66){hop=1;return}const far=Math.min(170,(hi-lo)/3);do tx=R(lo,hi);while(Math.abs(tx-px)<far);pace=Math.random()<.22?330:R(105,175);me.style.setProperty('--st',pace>300?'.3s':'.52s')}
 // red drops stop where they can be seen: clear of the words and the billboard
 function place(){const r0=hero.getBoundingClientRect(),q=[...$$('h1 span,.say,.btn,.own'),document.getElementById('top')].map(e=>{const r=e.getBoundingClientRect(),t=e.id=='top'?0:r.top-r0.top;return[r.left-20,t-20,r.right+20,t+r.height+20]});q.push([ox+1040*s,oy+276*s,ox+1400*s,oy+512*s]);
  const done=[];for(const p of P)if(p.k==1||p.k==2){let X,Y,n=0;do{X=R(16,W-16);Y=R(phone?H*.45:76,oy+770*s);n++}while(n<400&&(q.some(r=>X>r[0]&&X<r[2]&&Y>r[1]&&Y<r[3])||done.some(a=>Math.hypot(a[0]-X,a[1]-Y)<(phone?17:30))));done.push([X,Y]);p.hx=X;p.hy=Y}}
 function text(){const t=heroState;h1.innerHTML=S.h[t][l].map(a=>`<span>${a}</span>`).join(' ');say.textContent=S.say[t][l];go.textContent=S.go[t][l];theme();
  $$('.b1').forEach(e=>{e.textContent=S.b[t][l][0];e.setAttribute('font-size',[118,78,63][t])});$$('.b2').forEach(e=>{const v=S.b[t][l][1];e.textContent=v;e.setAttribute('font-size',v.length>8?29:35)});me.classList.toggle('flip',t==2);if(W)place()}
 function theme(){const n=o.dark()||heroState>0;hero.classList.toggle('n',n);hero.classList.toggle('lite',n);me.classList.toggle('day',!n);me.classList.toggle('night',n);if(s)crowd.bake(n?'night':'day',dpr(),s)}
 const heap=[];{let r=0;for(const n of[17,15,12,9,6,3]){for(let i=0;i<n;i++)heap.push([(i-(n-1)/2)*10.6,-r*9.2]);r++}for(let i=heap.length;i--;){const j=Math.random()*(i+1)|0;[heap[i],heap[j]]=[heap[j],heap[i]]}}
 function enter(){if(heroState==1)for(const p of P){p.sx=p.x;p.sy=p.y}birds.scare(800,600,2000);look(heroState==1);if(heroState==1){tx=px;wait=still?1e9:3}if(heroState==2){tx=clamp(1150,...span());pace=430;wait=4;if(still)px=tx;let h=0;for(const p of P){p.sx=p.k&&p.k<3?p.hx:p.x;p.sy=p.k&&p.k<3?p.hy:p.y;if(p.k==1||p.k==3)p.h=heap[h++];p.w=Math.random()*(p.k==3?1.5:1)}}if(heroState==0)for(const p of P){p.x=p.u*(W+160)-80;p.y=-Math.random()*H}}
 go.onclick=()=>{heroState=(heroState+1)%3;age=0;text();enter()};$('.wk').onclick=o.guide;$('.own').onclick=()=>scrollTo({top:hero.offsetHeight+4,behavior:still?'auto':'smooth'});
 hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect();birds.scare((e.clientX-r.left-ox)/s,(e.clientY-r.top-oy)/s,75)});
 const E=t=>1-(1-t)**3,cl=t=>clamp(t);let last=0,sky=0;
 const dot=(X,Y,r,c)=>{x.fillStyle=c;x.beginPath();x.arc(X,Y,r,0,7);x.fill()};
 function frame(now){if(dead)return;requestAnimationFrame(frame);if(!on||document.hidden){last=now;return}if(now-last<STEP[lv])return;beat(now-last);const dt=Math.min(.12,(now-last)/1000||0);last=now;age+=dt;const n=o.dark()||heroState>0,red=n?'#ff4a2e':'#f0381c',pale=n?'#93a3ff':'#1d2f9e';
  rate+=((heroState==1?0:1)-rate)*Math.min(1,dt*7);if(scrollY<H*.5)o.sound(rate);
  if(!still&&!(heroState==2&&age<3.4))wander(dt);const gx=tx-px,st=Math.sign(gx)*Math.min(Math.abs(gx),dt*pace);if(Math.abs(gx)>3){px+=st;me.classList.add('walk')}else me.classList.remove('walk');
  const f=gx<-3?-1:gx>3?1:(me.f||1);me.f=f;if(hop>0&&(hop-=dt*2.1)<=0)for(let i=0;i<9;i++)splash.push([ox+(px+R(-46,46))*s,oy+R(864,878)*s,i%3?0:1]);const gy=868-Math.sin(Math.PI*Math.max(0,hop))*62;me.firstElementChild.setAttribute('transform',`translate(${ox+px*s} ${oy+gy*s}) scale(${s*f*.84} ${s*.84})`);
  const cx=ox+(px+25*f)*s,cy=oy+(gy-186)*s,rx=95*s,ry=75*s;x.clearRect(0,0,W,H);
  const pal=n?'night':'day',dr=SD,L0=-ox/s,L1=(W-ox)/s,go=still?0:dt*rate; // when the rain stops in the air, so does the street, except him
  sky+=go*9;ART.clouds.forEach((g,i)=>{const b=i?[1330,160,250,100]:[960,30,370,170],bm=bitmap('cloud'+i,g,b,pal,Math.ceil(s*dr*2)/2),w=L1-L0+500,X=((b[0]+sky*(i?1.5:1)-L0+400)%w+w)%w+L0-400;if(bm.ok)x.drawImage(bm,ox+X*s,oy+b[1]*s,b[2]*s,b[3]*s)});
  crowd.step(go,L0,L1,(a,big)=>{const wet=POOL.some(q=>Math.abs(a.x-q[0])<q[2]);if(big||wet)for(let i=0;i<(big?5:4);i++)splash.push([ox+(a.x-a.d*R(0,70))*s,oy+(a.y+R(-3,5))*s,0]);if(!big&&wet&&a.y>850&&hop<=0&&Math.abs(a.x-px)<55&&Math.abs(tx-px)<4){look(0);hop=1}});birds.step(go);
  birds.draw(x,pal,dr,ox,oy,s);crowd.draw(x,pal,dr,ox,oy,s);
  const slant=.13,len=phone?9:15;x.lineCap='round';
  for(let b=0;b<2;b++){x.beginPath();for(let i=44;i<N;i++){const p=P[i];if((p.z>.55)!=!!b||(heroState==2&&p.k==3))continue;
   if(!still&&rate>.004){const v=(b?760:520)*(.75+p.z*.5)*rate*dt*(phone?.7:1);p.y+=v;p.x-=v*slant;
    if(heroState!=2){const dx=p.x-cx;if(Math.abs(dx)<rx&&p.y<cy&&p.y>cy-ry*Math.sqrt(1-dx*dx/rx/rx)){if(p.y>0)splash.push([p.x,cy-ry*Math.sqrt(1-dx*dx/rx/rx),0]);p.y=-R(10,H*.3);p.x=R(-20,W+130)}}
    if(p.y>p.g){if(heroState!=2||p.y<p.g+60)splash.push([p.x,p.g,1]);if(heroState==2)p.y=1e6;else{p.y=-R(5,90);p.x=R(-20,W+130)}}}
   if(p.y>1e5)continue;const L=len*(b?1.35:.85)*(.25+.75*Math.min(1,rate));x.moveTo(p.x,p.y);x.lineTo(p.x+L*slant,p.y-L)}
   x.strokeStyle=pale;x.globalAlpha=(b?.85:.5)*(heroState?.75:1);x.lineWidth=b?2.3:1.5;x.stroke()}
  x.globalAlpha=1;
  splash=splash.filter(q=>(q[3]=(q[3]||0)+dt)<.26);x.strokeStyle=pale;x.lineWidth=1.6;x.beginPath();for(const[X,Y,k,t=0]of splash){const r=2+t*26;if(k){x.moveTo(X+r,Y);x.ellipse(X,Y,r,r*.34,0,0,7)}else{x.moveTo(X-r*.7,Y-r*.5);x.lineTo(X-r*1.1,Y-r);x.moveTo(X+r*.7,Y-r*.5);x.lineTo(X+r*1.1,Y-r)}}x.stroke();
  const rr=(phone?5.2:7.4);
  for(let i=0;i<81;i++){const p=P[i];if(heroState==0){if(p.k==3)continue;if(!still){const v=640*(.8+p.z*.4)*dt*(phone?.7:1);p.y+=v;p.x-=v*slant;const dx=p.x-cx;if(p.y>p.g||(Math.abs(dx)<rx&&p.y<cy&&p.y>cy-ry*Math.sqrt(1-dx*dx/rx/rx))){p.y=-R(5,120);p.x=R(-20,W+130)}}x.strokeStyle=pale;x.lineWidth=2.3;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(p.x+len*1.3*slant,p.y-len*1.3);x.stroke()}
   else if(heroState==1){if(p.k==3)continue;const t=still?1:E(cl((age-.25-p.z*.5)/.7)),X=p.sx+(p.hx-p.sx)*t,Y=Math.max(-20,p.sy)+(p.hy-Math.max(-20,p.sy))*t;p.x=X;p.y=Y;if(t>0){const pulse=1+.12*Math.sin(now/260+p.u*9);x.globalAlpha=.25;dot(X,Y,rr*1.95*t*pulse,red);x.globalAlpha=1;dot(X,Y,rr*t,red)}}
   else{const t=still?1:cl((age-.35-p.w*1.1)/.75);
    if(p.k==2){const g=p.g,u=still?1:cl((age-.5-p.w)/.7),Y=p.sy+(g-p.sy)*u*u;if(u<1)dot(p.sx,Y,rr,red);else{x.fillStyle=red;x.beginPath();x.ellipse(p.sx,g,rr*1.9,rr*.62,0,0,7);x.fill()}}
    else{const hx=cx+p.h[0]*s*.84,hy=cy+(p.h[1]-6)*s*.84,e=E(t),X=p.sx+(hx-p.sx)*e,Y=p.sy+(hy-p.sy)*e-Math.sin(Math.PI*e)*70*s,c=p.k==1?red:'#ffcf3f';if(t<=0&&p.k==3){dot(p.sx,p.sy,rr*.5,c);continue}const r=rr+(4.8*s-rr)*e;dot(X,Y,r,'#07071f');dot(X,Y,r-1.4,c)}}}}
 const io=new IntersectionObserver(e=>{on=e[0].isIntersecting;hero.classList.toggle('away',!on)});io.observe(hero);const ro=new ResizeObserver(()=>{if(hero.clientWidth!=W||hero.clientHeight!=H)size()});ro.observe(hero);
 text();size();if(heroState){enter()}document.fonts.ready.then(()=>dead||(size(),0));requestAnimationFrame(frame);
 return{theme,res,kill(){dead=true;io.disconnect();ro.disconnect()}}}
