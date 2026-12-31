// One street component. The home walk uses nine stops; every other page uses one.
// Top half: live SVG. Bottom half: the same buildings drawn into a small canvas, then bent by a water shader.
const PAL={day:{sky:'#ffc61a',sky2:'#9fd8ff',cloud:'#fff1cf',mount:'#2f50e0',hill:'#0f8a55',leaf:'#17a765',trunk:'#7a4a2b',ink:'#15143d',cream:'#fff4da',red:'#f0381c',gold:'#ffd44a',stone:'#c9bfa9',pink:'#ff8fab',teal:'#38c6b4',clay:'#d9552b',glow:'#7fb6ff',door:'#3a2f66',road:'#34356f',puddle:'#5a64c4',angkot:'#1fb85a',glass:'#bfe8ff',blade:'#fff4da',skin:'#c98a5a',jeans:'#2f50e0'},
night:{sky:'#11113d',sky2:'#46509f',cloud:'#2a2b70',mount:'#2a2f8f',hill:'#0d4350',leaf:'#13645a',trunk:'#33254a',ink:'#07071f',cream:'#d8cfc9',red:'#ff4a2e',gold:'#ffcf3f',stone:'#77739a',pink:'#a2527f',teal:'#24748a',clay:'#c25a35',glow:'#ffd75e',door:'#1a1740',road:'#1a1a4e',puddle:'#333a92',angkot:'#168a55',glass:'#ffd75e',blade:'#ffcf3f',skin:'#b57a52',jeans:'#4a5ce0'}};
PAL.lit={...PAL.night,cream:'#fff4da',red:'#f0381c',teal:'#2b8f9c',stone:'#a29fc4',pink:'#ff8fab'}; // the last stall has its lights on
for(const k in PAL){const s=document.createElement('style');s.textContent=`.${k}{${Object.entries(PAL[k]).map(([a,b])=>`--${a}:${b}`).join(';')}}`;document.head.append(s)}
const STILL=matchMedia('(prefers-reduced-motion:reduce)').matches;
const rgb=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)),mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),css=c=>`rgb(${c.map(Math.round)})`,clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),smooth=t=>t*t*(3-2*t);
const NIGHT=rgb('#11113d'),INK=rgb('#15143d');
// Weak devices: 0 = everything, 1 = lighter, 2 = lightest. The loops report their frame times; two slow seconds in a row
// step down. It never steps back up, so the picture cannot flicker between the two.
let lv=(navigator.deviceMemory||8)<=2||(navigator.hardwareConcurrency||8)<=2||(navigator.connection||{}).saveData?1:0,gaps=[],slow=0,warm=1;
const DPR=a=>Math.min(devicePixelRatio||1,innerWidth<760?Math.max(1,a[lv]):a[lv]),FEWER=[1,.6,.4],STEP=[9,9,28]; // STEP: shortest time between frames, so fast screens do not work twice as hard and the slowest hold a steady 30
function lighter(v){if(v>lv){lv=v;parts.forEach(p=>p.res())}document.documentElement.classList.toggle('slow',lv>0)}
function beat(ms){if(ms>1000)return;gaps.push(ms);if(gaps.length<8||gaps.reduce((a,b)=>a+b)<1000)return;const m=gaps.sort((a,b)=>a-b)[gaps.length>>1];gaps=[];if(warm-->0)return;
 slow=m>22?slow+1:0;if(slow>1){slow=0;lighter(m>40?2:1)}} // 30 a second is a phone saving battery: level 1 is enough
const cache={},queue=[];let busy=false;
function pump(){const j=queue.shift();busy=!!j;if(j)j()} // one drawing at a time, so loading never blocks a tap for long
function bitmap(key,svg,box,pal,scale,low){ // SVG string -> canvas, once per palette and size
 const id=[key,pal,scale.toFixed(2)].join();if(cache[id])return cache[id];
 const c=document.createElement('canvas');c.width=Math.ceil(box[2]*scale);c.height=Math.ceil(box[3]*scale);cache[id]=c;
 const s=`<svg xmlns="http://www.w3.org/2000/svg" width="${c.width}" height="${c.height}" viewBox="${box.join(' ')}"><style>.ln{fill:none;stroke:var(--ink);stroke-linecap:round;stroke-linejoin:round}</style><defs><pattern id="dots" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(32)"><circle cx="3" cy="3" r="1.9" fill="#0b0b3a"/></pattern></defs>${svg.replace(/<text.*?<\/text>/g,'')}</svg>`.replace(/var\(--(\w+)\)/g,(_,k)=>PAL[pal][k]);
 const im=new Image;im.onload=()=>{c.getContext('2d').drawImage(im,0,0);c.ok=1;setTimeout(pump)};im.onerror=()=>setTimeout(pump);queue[low?'push':'unshift'](()=>im.src='data:image/svg+xml,'+encodeURIComponent(s));if(!busy)pump();return c}
const VS='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}',FS=`precision highp float;uniform sampler2D t;uniform vec2 R;uniform float D,T,cam,SP,C0,A,nt,vm;uniform vec4 rip[20];uniform vec3 road,ink,deep;
float h(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 p=vec2(gl_FragCoord.x,R.y*D-gl_FragCoord.y)/D;float dep=p.y/R.y;vec2 wp=vec2(p.x+cam,p.y);
 vec2 d=vec2(sin(p.y*.16+T*1.5)*1.3+sin(p.y*.05-T*.8+wp.x*.012)*2.2,sin(wp.x*.03+T)*1.2)*(.35+dep);float sl=0.;
 for(int i=0;i<20;i++){vec4 r=rip[i];float g=T-r.z;if(g<0.||g>2.6||r.w<=0.)continue;vec2 q=(p-r.xy)*vec2(1.,2.3);float l=length(q)+.01,f=g*105.;float w=exp(-abs(l-f)*.075)*exp(-g*1.9)*r.w;float s=sin((l-f)*.3);d+=q/l*w*s*7.;sl+=w*s;}
 vec3 c=texture2D(t,clamp((p+d)/R,.001,.999)).rgb;c=mix(c,deep,(.12+dep*.16)*(1.-smoothstep(.72,.8,c.b)*step(.94,c.r)));
 float x=mod(wp.x-C0+SP*.5,SP)-SP*.5;float nn=n(wp*vec2(.011,.026))*.62+n(wp*vec2(.034,.08)+7.)*.3;
 float a=1.-length(vec2(x/A,(dep-.47)/.55))+(nn-.46)*.62;float b=n(wp*vec2(.007,.03)+31.)-.66;float inside=max(a,b*1.4);
 float px=.016;vec3 rd=road;vec2 g=mat2(.85,.53,-.53,.85)*wp;float dt=length(fract(g/7.)-.5);if(dt<.22)rd*=.86;rd=mix(rd,c,.13);
 float streak=step(.8,n(vec2(wp.x*.016,wp.y*.22)+3.))*.10;rd+=streak;
 vec3 o=inside>0.?c:rd;
 if(inside>0.){if(sl>.17)o=mix(o,vec3(1.,.96,.86),.82);if(sl<-.24)o=mix(o,ink,.35);if(inside<.05&&inside>.028)o=mix(o,vec3(1.,.96,.86),.55);}
 if(abs(inside)<px)o=ink;if(p.y<3.)o=ink;
 gl_FragColor=vec4(o,1.);}`;
function water(cv){const gl=cv.getContext('webgl',{alpha:false,antialias:false,failIfMajorPerformanceCaveat:true});if(!gl){lighter(2);return null}
 const pr=gl.createProgram();for(const[k,s]of[[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS]]){const o=gl.createShader(k);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));gl.attachShader(pr,o)}
 gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return null;gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(pr,0,'a');gl.vertexAttribPointer(gl.getAttribLocation(pr,'a'),2,gl.FLOAT,false,0,0);
 gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());for(const[k,v]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,v);
 const U={};return{draw(src,u,rip){gl.viewport(0,0,cv.width,cv.height);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,src);for(const k in u){U[k]=U[k]||gl.getUniformLocation(pr,k);const v=u[k];Array.isArray(v)?gl['uniform'+v.length+'fv'](U[k],v):gl.uniform1f(U[k],v)}gl.uniform4fv(U.rip=U.rip||gl.getUniformLocation(pr,'rip[0]'),rip);gl.drawArrays(gl.TRIANGLES,0,3)},kill(){gl.getExtension('WEBGL_lose_context')?.loseContext()}}}
const meas=document.createElement('canvas').getContext('2d');
function fit(t,w,h){meas.font="100px 'Dela Gothic One'";return Math.min(h,w/meas.measureText(t).width*100)}
const DEFS='<defs><pattern id="dots" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(32)"><circle cx="3" cy="3" r="1.9" fill="#0b0b3a"/></pattern></defs>';
// The walk takes a day. Start by day: morning, noon, sunset, night. Start at night: small hours, sunrise, morning.
// One entry per stop: [sky, 1 = night colours, 1 = light lettering]
const WALK=[[['#ffc61a'],['#7cc8ff'],['#38c6b4'],['#ffb52e'],['#ff8f3a'],['#ff6a72'],['#8456dc',0,1],['#2f2f9a',1],['#1c1c5e',1]],[['#11113d',1],['#1c1c5e',1],['#2b2b8c',1],['#4b3fb0',1],['#8456dc',0,1],['#ff7f8f'],['#ff9d5c'],['#ffd04a'],['#7cc8ff']]];
const FARW=1600,fixed=new Set; // slugs of the signs the visitor has put right, kept until the tab closes
let speed=1; // of the guided walk: 1, 1.5 or 2, kept until the tab closes
let guided=false; // a guided walk is under way; survives a visit to a project page, paused
const flip=k=>fixed.has(k)?fixed.delete(k):fixed.add(k);
const onDark=k=>k=='pulsa'||k=='mushola';

function Street(root,stops,o){ // o: {walk, l (language index), dark(), rain()}
 const l=o.l,n=stops.length;
 root.classList.add('street');if(o.walk)root.classList.add('walking');
 root.innerHTML=`<div class="stage"><div class="skyc"></div><svg class="orb" aria-hidden="true"><g class="bow">${["#f0381c","#ffcf3f","#38c6b4","#2f50e0","#ff8fab"].map((c,i)=>`<circle r="${660-i*26}" fill="none" stroke="${c}" stroke-width="27"/>`).join("")}</g><g class="sun"><circle r="190"/><circle r="135"/><circle r="84"/></g><g class="moon"><circle r="96"/><path d="M14 -50A52 52 0 1 0 50 26A44 44 0 0 1 14 -50z"/></g></svg><svg class="far day" aria-hidden="true"><g></g></svg><svg class="far night" aria-hidden="true"><g></g></svg><canvas class="stars" aria-hidden="true"></canvas>
 <div class="world">${stops.map((s,i)=>`<article class="stop" data-i="${i}" ${s.id?`id="${s.id}"`:''}><svg class="shop" aria-hidden="true"><g class="trees"></g><g class="b"></g><clipPath id="co${i}"><rect y="-900" width="900" height="900"/></clipPath><clipPath id="cn${i}"><rect y="-900" height="900"/></clipPath><rect class="wet"/><text class="sg" text-anchor="middle"></text><text class="sg2" text-anchor="middle" clip-path="url(#cn${i})"></text></svg><div class="panel">${s.html}</div></article>`).join('')}<canvas class="folk" aria-hidden="true"></canvas></div>
 <div class="kerb"></div><canvas class="water" aria-hidden="true"></canvas><svg class="walker" aria-hidden="true"><g></g></svg><svg class="traffic" aria-hidden="true"><g></g></svg><canvas class="rain" aria-hidden="true"></canvas><div class="grain"></div>
 ${o.walk?`<nav class="rail" aria-label="${['Stops on the street','Perhentian di jalan ini'][l]}">${stops.map((s,i)=>`<button data-i="${i}" aria-label="${s.name[l]||s.name}"><span>${Array.isArray(s.name)?s.name[l]:s.name}</span></button>`).join('')}</nav><div class="guide tag" role="group" aria-label="${SITE.ui.guide[l]}" hidden><p aria-live="polite"></p><button class="pp"></button><button class="sp"></button><button class="st">${SITE.ui.stop[l]}</button><i></i></div>`:''}</div>`;
 const $=q=>root.querySelector(q),$$=q=>[...root.querySelectorAll(q)],stage=$('.stage'),world=$('.world'),walker=$('.walker'),traffic=$('.traffic'),rc=$('.rain'),r2=rc.getContext('2d'),fc=$('.folk'),f2=fc.getContext('2d'),crowd=Crowd([{y:0,size:.68,n:innerWidth<760?2:4,kinds:FOLK,ink:1.1}]);
 const E=$$('.stop').map(e=>({e,panel:e.querySelector('.panel'),svg:e.querySelector('.shop'),b:e.querySelector('.b'),t:e.querySelector('.sg'),t2:e.querySelector('.sg2'),wet:e.querySelector('.wet'),cl:e.querySelectorAll('clipPath rect'),tr:e.querySelector('.trees')}));
 let wc=$('.water'),w=water(wc);
 function flat(){const c=document.createElement('canvas');c.className='water';c.setAttribute('aria-hidden',true);wc.replaceWith(c);wc=c;if(w)w.kill();w=null;root.classList.add('nogl')} // still water, on a fresh canvas: one that had WebGL cannot draw 2D
 if(w)wc.addEventListener('webglcontextlost',()=>{if(w&&!dead){flat();size()}});else flat();
 const comp=document.createElement('canvas'),cx=comp.getContext('2d');
 $$('.far g').forEach(g=>g.innerHTML=ART.far+`<g transform="translate(1600)">${ART.far}</g><g transform="translate(3200)">${ART.far}</g><g transform="translate(4800)">${ART.far}</g>`);
 $('.walker g').innerHTML=`<g class="std">${ART.person}</g>`+(stops[0].seat?`<g class="stt">${ART.sit}</g>`:'');const rider=$('.traffic g');rider.innerHTML=ART.ojek;
 const SD=DPR([1.5,1,1]); // people keep the sharpness they started with: redrawing them all would stall a device that is already struggling
 let rr,WD,W,H,WL,KB=20,HW,s,SP,sx,cam=0,want=0,phone,on=true,dead=false,rips=Array(80).fill(0),ri=0,T=0,last=0,vis=false,wx,near=-1,D2,car=-900,face=1,drops=[],idle=0,job=null,seat=STILL?9:0,sat=false,stroll=false,off={x:0,y:0,r:0};
 const boxes=()=>E.forEach(x=>x.box=[...x.panel.querySelectorAll('p:not(.credit),.btn')].map(e=>[x.panel.offsetLeft+e.offsetLeft-2,x.panel.offsetTop+e.offsetTop-2,e.offsetWidth+4,e.offsetHeight+4]));
 E.forEach((x,i)=>{const S=stops[i];const c=ART.shops[S.shop].sign,p=x.panel.querySelector('p'),b=x.panel.querySelector('.fx'),old=p?.innerHTML;x.b.innerHTML=(S.lit?'<g class="lamp"><radialGradient id="lamp"><stop stop-color="#ffcf3f" stop-opacity=".6"/><stop offset="1" stop-color="#ffcf3f" stop-opacity="0"/></radialGradient><ellipse cx="0" cy="-430" rx="660" ry="400" fill="url(#lamp)"/></g>':'')+ART.shops[S.shop].svg+(b?`<rect class="hit" x="${c[0]-c[2]/2}" y="${c[1]-c[3]/2}" width="${c[2]}" height="${c[3]}"/>`:'');
  // two layers of lettering: what the sign says, and what is being painted over it
  const as=f=>f?{t:S.now[0][l],c:onDark(S.shop)?'#ffcf3f':'#2f50e0'}:{t:S.sign[l],c:''},set=(e,a)=>{const f=fit(a.t,c[2]*.9,c[3]*.84);e.textContent=a.t;e.style.fill=a.c;e.setAttribute('font-size',f);e.setAttribute('x',c[0]);e.setAttribute('y',c[1]+f*.36)},is=()=>!!b&&fixed.has(S.slug);
  x.c=c;x.lay=()=>{set(x.t,as(is()));b&&set(x.t2,as(!is()))};
  const put=()=>{const f=is();x.say=f?S.now[0][l]:S.puddle[l];x.lay();if(b){b.textContent=SITE.ui[f?'unfix':'fix'][l];p.innerHTML=f?S.now[1][l]:old;$$('.rail button')[i]?.classList.toggle('done',f)}};put();
  // q: how far the roller has come, 0 to 1; null takes the wet edge away
  x.coat=q=>{const L=c[0]-c[2]/2,r=L+c[2]*(q||0),on=q!=null;x.cl[0].setAttribute('x',r);x.cl[1].setAttribute('width',Math.max(0,r-L+400));x.t.setAttribute('clip-path',on?`url(#co${i})`:'none');x.t2.style.display=on?'':'none';x.wet.style.display=on?'':'none';const k=Math.min(70,r-L);x.wet.setAttribute('x',r-k);x.wet.setAttribute('width',k);x.wet.style.fill=as(!is()).c||'var(--red)'};
  if(b){x.cl[1].setAttribute('x',c[0]-c[2]/2-400);x.wet.setAttribute('y',c[1]-c[3]*.42);x.wet.setAttribute('height',c[3]*.84);x.coat(null)}
  x.done=()=>{x.coat(null);p.style.minHeight=p.offsetHeight+'px';flip(S.slug);put();boxes();for(const d of[-.12,0,.12])ripple(sx+d*W,HW*(.5+d),phone?.9:2.2);o.fixed&&o.fixed()};
  if(b)b.onclick=x.b.querySelector('.hit').onclick=()=>{if(job)return;if(STILL)return x.done();walker.querySelector('.rl').style.fill=as(!is()).c||'#f0381c';job={i,t:0};ripple(wx,HW*.06,1.6)};
  x.tr.innerHTML=`<g transform="translate(${-520-(i%3)*30} 0)">${i%2?ART.palm:ART.palm2}</g><g transform="translate(${470+(i%2)*50} 0) scale(${i%2?.8:1.05})">${i%3?ART.palm:ART.palm2}</g>`;});
 const day=()=>WALK[o.dark()?1:0],isN=i=>!!(o.walk?day()[i][1]:o.after?!o.dark():o.dark()||stops[i].night),lite=i=>isN(i)||(o.walk?day()[i][2]:stops[i].lite);
 function theme(){E.forEach((x,i)=>{const q=isN(i);x.e.className='stop '+(q?'night':'day')+(lite(i)?' lite':'')+(stops[i].lit&&q?' lit':'')});near=-1;o.after&&o.after(E[0].panel)}
 function size(){W=stage.clientWidth;H=stage.clientHeight;phone=W<760||W<H*.9;D2=DPR([1.5,1,.75]);if(lv>1&&w)flat();
  WL=Math.round(H*(phone?.7:.665));HW=H-WL-KB;
  s=phone?Math.max(.26,Math.min(W/690,(WL-E[0].panel.offsetTop-12-Math.max(...E.map(x=>x.panel.offsetHeight)))/620)):Math.min(1.25,(WL-84)/590,W*.6/800);SP=Math.max(W,900*s);sx=phone?W*.53:W-Math.max(W*.3,420*s);
  wx=phone?W*.13:sx-440*s;root.style.setProperty('--wl',WL+'px');root.style.setProperty('--sw',Math.max(300,wx-112*s-W*.044-10)+'px');
  for(const[i,x]of E.entries()){x.e.style.left=i*SP+'px';x.e.style.width=W+'px';x.svg.setAttribute('viewBox',`${-sx/s} ${-WL/s} ${W/s} ${WL/s}`);x.lay()}boxes();
  const fs=WL*.42/392;root.fs=fs;for(const f of $$('.far')){f.setAttribute('viewBox',`0 ${-WL/fs} ${W/fs} ${WL/fs}`)}
  fc.width=W*D2;fc.height=WL*D2;f2.setTransform(D2,0,0,D2,0,0);fc.style.width=W+'px';for(const k of o.dark()?['night','day']:['day','night'])crowd.bake(k,SD,s);WD=DPR([1.5,.75,.75]);wc.width=Math.round(W*WD);wc.height=Math.round(HW*WD);rc.width=W*D2;rc.height=H*D2;r2.setTransform(D2,0,0,D2,0,0);comp.width=Math.ceil(W/2);comp.height=Math.ceil(HW/2);
  const st=$('.stars'),g=st.getContext('2d');st.width=W;st.height=WL;let z=7;const rnd=()=>(z=(z*16807)%2147483647)/2147483647;g.fillStyle='#fff4da';for(let i=0;i<W*WL/9000;i++){const r=rnd()<.12?2.4:1.2;g.beginPath();g.arc(rnd()*W,rnd()*WL*.8,r,0,7);g.fill()}
  drops=[...Array(phone?160:420)].map(()=>drop({},1));theme()}
 function drop(p,any){p.z=Math.random();p.x=Math.random()*(W+120);p.y=any?Math.random()*H:-20-Math.random()*200;p.g=WL+KB+HW*(.03+p.z*.95);return p}
 function ripple(x,y,a){rips.splice(ri*4,4,x,y,T,a);ri=(ri+1)%20}
 function goal(){const r=rr=root.getBoundingClientRect();if(!o.walk)return 0;const t=clamp(-r.top/(r.height-H))*(n-1),i=Math.min(n-2,Math.floor(t)),f=t-i;return STILL?Math.round(t):i+smooth(clamp((f-.2)/.6))}
 root.jump=(i,now)=>{const r=root.getBoundingClientRect(),y=scrollY+r.top+(r.height-H)*i/(n-1);scrollTo({top:y,behavior:STILL||now?'instant':'smooth'});if(now)vis=false};
 $$('.rail button').forEach(b=>b.onclick=()=>root.jump(+b.dataset.i));
 // guided walk: go to a stop, leave time to read it, put its sign right, leave time to read that, go on.
 // Any scrolling by the visitor pauses it, so it never fights them.
 const orb=$('.orb'),bar=$('.guide'),yOf=i=>{const r=root.getBoundingClientRect();return scrollY+r.top+(r.height-H)*i/(n-1)+(i==n?H-(r.height-H)/(n-1):0)},read=e=>1.4+e.firstChild.textContent.trim().split(/\s+/).length*.27;let G=null;
 function walkTo(i){const a=scrollY,b=yOf(i);G={i,a,b,y:a,p:'walk',T:STILL?.01:clamp(3*Math.abs(b-a)/(yOf(1)-yOf(0)),.5,3)};G.t=G.T}
 function hold(p){G.p=p;G.t=G.T=read(E[G.i].panel.querySelector('p'))}
 function pause(v){if(!G)return;G.off=v;bar.classList.toggle('off',v);$('.pp').textContent=SITE.ui[v?'go':'pause'][l]}
 function endGuide(){G=null;guided=false;show(false)}
 function show(v){bar.hidden=!v;stage.classList.toggle('led',v)}
 function guide(dt){if(!G||G.off)return;if(Math.abs(scrollY-G.y)>4)return pause(true);if(job&&!job.done)return;if(G.p=='fix')return hold('now');G.t-=dt;bar.lastElementChild.style.transform=`scaleX(${G.p=='walk'?0:clamp(1-G.t/G.T)})`;
  if(G.p=='walk'){const u=clamp(1-G.t/G.T);scrollTo({top:G.a+(G.b-G.a)*u,behavior:'instant'});G.y=scrollY;if(u<1)return;if(G.i==n){const f=bar.contains(document.activeElement);endGuide();if(f)document.querySelector('#contact .btn')?.focus({preventScroll:true});return}
   bar.firstElementChild.innerHTML=G.i?`<b>${G.i} / ${n-1}</b> <span>${stops[G.i].name[l].length>1?stops[G.i].name[l]:stops[G.i].name}</span>`:SITE.ui.guide[l];hold('read')}
  else if(G.t<=0){const b=E[G.i].panel.querySelector('.fx');if(G.p=='read'&&b&&!fixed.has(stops[G.i].slug)){G.p='fix';b.onclick()}else walkTo(G.i+1)}}
 root.guide=()=>{guided=true;show(true);bar.firstElementChild.textContent=SITE.ui.guide[l];walkTo(root.getBoundingClientRect().top>H*.3?0:1);pause(false);$('.pp').focus({preventScroll:true})};
 if(o.walk){$('.pp').onclick=()=>{if(G&&!G.off)return pause(true);walkTo(Math.round(clamp(-root.getBoundingClientRect().top/(root.offsetHeight-H))*(n-1)));pause(false)};$('.st').onclick=endGuide;
  const sp=$('.sp'),rate=()=>{const v=String(speed).replace('.',l?',':'.')+'x';sp.textContent=v;sp.setAttribute('aria-label',`${SITE.ui.speed[l]} ${v}`)};sp.onclick=()=>{speed=speed==1?1.5:speed==1.5?2:1;rate()};rate();
  for(const k of['wheel','touchmove'])root.addEventListener(k,()=>G&&!G.off&&pause(true),{passive:true});
  if(guided){show(true);bar.firstElementChild.textContent=SITE.ui.guide[l];$('.pp').textContent=SITE.ui.go[l];bar.classList.add('off')}}
 // tabbing to a link in an off-screen stop walks there
 world.addEventListener('focusin',e=>{stage.scrollLeft=0;const i=+e.target.closest('.stop').dataset.i;if(o.walk&&Math.abs(goal()-i)>.5&&e.target.matches(':focus-visible'))root.jump(i)});
 let lp=0;stage.addEventListener('pointermove',e=>{const r=stage.getBoundingClientRect(),y=e.clientY-r.top-WL-KB;if(y>0&&e.timeStamp-lp>70){lp=e.timeStamp;ripple(e.clientX-r.left,y,.85)}});
 stage.addEventListener('pointerdown',e=>{const r=stage.getBoundingClientRect(),y=e.clientY-r.top-WL-KB;if(y>0)ripple(e.clientX-r.left,y,1.8)});
 // putting a sign right: up on the umbrella, one pass with the roller, and a slow drift back down
 const UP=.9,ROLL=1.25,DOWN=1.05;
 function fly(dt,ws,wy){if(!job){const k=Math.exp(-dt*8);off.x*=k;off.y*=k;off.r*=k;return}
  const x=E[job.i],c=x.c,t=job.t+=dt,L=sx+(job.i-cam)*SP+(c[0]-c[2]/2)*s,w=c[2]*s,hand=171*ws,cy=WL+c[1]*s+168*ws,sway=Math.sin(t*5);
  if(Math.abs(cam-job.i)>.3){if(!job.done)x.done();job=null;return} // the visitor walked on: finish at once and catch up
  const go=(u,X,Y)=>{off.x=(X-wx)*smooth(u);off.y=(Y-wy)*smooth(u)};
  if(t<UP){const u=t/UP;go(u,L-hand,cy);off.y+=Math.sin(Math.PI*clamp(u*4))*9*s;off.r=8*Math.sin(Math.PI*u);face=1}
  else if(t<UP+ROLL){const q=(t-UP)/ROLL;off.x=L+w*q-hand-wx;off.y=cy-wy+Math.sin(q*Math.PI*6)*Math.max(6*s,(c[3]-88)*.42*s);off.r=3*sway;face=1;x.coat(q);if(Math.random()<dt*7)ripple(L+w*q,HW*(.2+Math.random()*.5),.6)}
  else{if(!job.done){job.done=1;x.done()}const u=(t-UP-ROLL)/DOWN;if(u>=1){job=null;off.x=off.y=off.r=0;face=1;ripple(wx,HW*.06,1.8);return}go(1-u,L+w-hand,cy);off.x+=sway*16*s*Math.sin(Math.PI*u);off.r=sway*7*Math.sin(Math.PI*u);face=-1}}
 // the last stop: walk over to the stall, hop on a stool, stay for a coffee
 function settle(dt,wy){if(seat<9&&onTop())seat+=dt;if(seat<4)car=-700;const X=sx+stops[0].seat*s-wx,D=Math.abs(X)/(250*s),t=seat-.6,u=clamp((t-D)/.5);stroll=t>0&&t<D;off.x=X*clamp(t/D);off.y=(WL-wy)*smooth(u)-Math.sin(Math.PI*u)*64*s;sat=u>.55}
 // sun and moon. a: 0 at the start of a day, 1 at the end of the night's evening; height 1 = high, 0 = behind the mountains
 function orbs(){const u=n>1?cam/(n-1):0,a=o.walk?o.dark()?1-u:u:o.after?o.dark()?0:1:stops[0].seat?1:-1,x=wx+25*s,at=h=>WL*(.9-.72*h),su=a<0?0:clamp((.8-a)/.6),mo=a<0?0:clamp((a-.72)/.28),low=clamp(1.15-su*1.5);
  return{x,mx:phone?W-26:x,su:a>=0&&a<.82&&{y:at(su),r:s*(.8+.55*low),c:mix(rgb('#fff0b0'),rgb('#ff4a2e'),low),g:mix(rgb('#fff4da'),rgb('#ffcf3f'),low),low},mo:mo>0&&{y:at(mo),r:s*.8}}}
 function paint(now){if(dead)return;requestAnimationFrame(paint);if((!on&&(!G||G.off))||document.hidden){last=now;return}if(now-last<STEP[lv])return;beat(now-last);const real=Math.min(1,(now-last)/1000||0),dt=Math.min(.12,real);last=now;T+=dt;
  guide(real*speed);want=goal();const old=cam;cam+=STILL||!vis?want-cam:(want-cam)*(1-Math.exp(-dt*9));if(Math.abs(want-cam)<.0004)cam=want;vis=true;const v=(cam-old)*SP/Math.max(dt,.001);
  const i=clamp(Math.floor(cam),0,Math.max(0,n-2)),f=n>1?clamp(cam-i):0,k=n>1?i+1:0,na=isN(i)?1:0,nb=isN(k)?1:0,nf=na+(nb-na)*f,q=nf>.5,pal=q?'night':'day';
  const sk=j=>{if(o.walk)return rgb(day()[j][0]);if(o.after&&o.dark())return rgb('#7cc8ff');const c=rgb(stops[j].sky);return o.dark()&&!stops[j].night?mix(c,NIGHT,.87):c},sky=mix(sk(i),sk(k),f);
  $('.skyc').style.background=css(sky);const F=$$('.far');F[0].style.opacity=1-nf;F[1].style.opacity=nf;F[0].style.display=nf<1?'':'none';F[1].style.display=nf?'':'none';$('.stars').style.opacity=nf;const O=orbs(),[bo,su,mo]=orb.children;su.style.display=O.su?'':'none';mo.style.display=O.mo?'':'none';bo.style.display=o.after&&o.dark()?'':'none';
  if(O.su){su.setAttribute('transform',`translate(${O.x} ${O.su.y}) scale(${O.su.r})`);su.style.fill=css(O.su.g);su.lastChild.style.fill=css(O.su.c)}if(O.mo)mo.setAttribute('transform',`translate(${O.mx} ${O.mo.y}) scale(${O.mo.r})`);bo.setAttribute('transform',`translate(${sx} ${WL}) scale(${s})`);root.style.setProperty('--night',nf);
  world.style.transform=`translate3d(${-cam*SP}px,0,0)`;fc.style.transform=`translate3d(${cam*SP}px,0,0)`;crowd.shift((cam-old)*SP/s,0,W/s);crowd.step(STILL?0:dt,0,W/s,(a,big)=>big&&ripple(a.x*s,HW*.05,1));f2.clearRect(0,0,W,WL);crowd.draw(f2,pal,SD,0,WL,s,1);const fx=(cam*SP*.22/root.fs+(phone?620:180))%FARW;F.forEach(e=>e.firstElementChild.setAttribute('transform',`translate(${-fx} 0)`));$('.kerb').style.backgroundPositionX=-cam*SP+'px';
  const nn=Math.round(cam);if(nn!==near){near=nn;E.forEach((x,j)=>{x.e.classList.toggle('here',j==nn);x.svg.style.display=Math.abs(j-nn)<2?'':'none'});$$('.rail button').forEach((b,j)=>b.setAttribute('aria-current',j==nn));walker.setAttribute('class','walker '+pal);traffic.setAttribute('class','traffic '+pal);o.near&&o.near(stops[nn],isN(nn))}
  idle=Math.abs(v)>30?0:idle+dt;const ws=s*(phone?.92:.98),wy=WL+KB+HW*.05;
  stops[0].seat?settle(dt,wy):fly(G&&!G.off?dt*speed:dt,ws,wy);const mx=wx+off.x,my=wy+off.y,peek=!job&&!stroll&&!sat&&idle>.7&&(STILL||idle%9<5.5);walker.classList.toggle('look',peek);if(Math.abs(v)>30){walker.firstElementChild.classList.add('walk');face=v>0?1:-1;if(Math.random()<dt*5)ripple(wx,HW*.06,.7)}else walker.firstElementChild.classList.toggle('walk',stroll);walker.classList.toggle('sit',sat);
  walker.classList.toggle('paint',!!job);walker.firstElementChild.setAttribute('transform',`translate(${mx} ${my}) rotate(${off.r}) scale(${ws*face} ${ws})`);
  if(!STILL){car+=dt*(o.walk?260:200)-(cam-old)*SP;if(car>W+500)car=-900-Math.random()*1600;if(car<-3200)car=-700}
  rider.setAttribute('transform',`translate(${car} ${WL+KB*.4}) scale(${s*1.02})`);
  const rn=(stops[i].rain*(1-f)+stops[k].rain*f)*o.rain();
  // the street upside down
  const K=HW/(520*s)*(phone?.9:.92),c=cx;c.setTransform(.5,0,0,.5,0,0);c.fillStyle=css(sky);c.fillRect(0,0,W,HW);
  c.save();c.scale(1,-K);
  if(O.su){const r=O.su.r,y=WL-O.su.y;c.fillStyle=css(O.su.g);for(const[R,A]of[[190,.18],[135,.3]]){c.globalAlpha=A;c.beginPath();c.arc(O.x,y,R*r,0,7);c.fill()}c.globalAlpha=1;c.fillStyle=css(O.su.c);c.beginPath();c.arc(O.x,y,84*r,0,7);c.fill()}
  if(O.mo){c.fillStyle='#fff4da';c.beginPath();c.arc(O.mx,WL-O.mo.y,46*O.mo.r,0,7);c.fill()}
  const fb=bitmap('far',ART.far,[0,-420,FARW,420],pal,.5),fw=FARW*root.fs;for(let x=-fx*root.fs;x<W;x+=fw)if(fb.ok)c.drawImage(fb,x,-420*root.fs,fw,420*root.fs);
  for(const j of n>1?[i,k]:[0]){const S=stops[j],b=bitmap(S.shop,ART.shops[S.shop].svg,[-470,-660,940,664],S.lit&&isN(j)?'lit':isN(j)?'night':'day',.6),X=j*SP-cam*SP+sx;if(b.ok&&X>-600*s&&X<W+600*s)c.drawImage(b,X-470*s,-660*s,940*s,664*s)}
  crowd.draw(c,pal,SD,0,0,s,1);
  const po=sat?3:job?2:peek?1:0,pb=bitmap('me'+po,ART.me[po],[-100,-335,300,340],pal,.6);if(pb.ok){c.save();c.translate(mx,off.y);c.scale(face,1);c.drawImage(pb,-100*ws,-335*ws,300*ws,340*ws);c.restore()}
  const ob=bitmap('ojek',ART.ojek,[-110,-250,230,256],pal,.6);if(ob.ok)c.drawImage(ob,car-110*s,-250*s,230*s,256*s);
  c.restore();
  // the one thing the right way up: the true figure
  for(const j of n>1?[i,k]:[0]){const S=stops[j],t=E[j].say,X=j*SP-cam*SP+sx,F=fit(t,phone?W*.86:Math.min(W*.6,720*s),HW*.46);if(X<-W*.6||X>W*1.6)continue;const lx=phone?X-sx+W/2:X;c.font=`${F}px 'Dela Gothic One'`;c.textAlign='center';c.lineJoin='round';c.lineWidth=F*.15;c.strokeStyle='#15143d';const y=HW*.50+F*.36;c.strokeText(t,lx,y);c.fillStyle='#fff4da';c.fillText(t,lx,y)}
  if(w)w.draw(comp,{R:[W,HW],D:WD,T,cam:cam*SP,SP,C0:sx,A:Math.min(W*(phone?.72:.46),560*s),road:mix(rgb(PAL.day.road),rgb(PAL.night.road),nf).map(v=>v/255),ink:INK.map(v=>v/255),deep:mix(mix(sky,INK,.55),NIGHT,.3).map(v=>v/255)},rips);else wc.getContext('2d').drawImage(comp,0,0,wc.width,wc.height); // no WebGL: a still puddle, same figure
  // rain in front
  r2.clearRect(0,0,W,H);if(rn>.02&&!STILL){const m=Math.min(drops.length,drops.length*rn*.62*FEWER[lv]),dx=mx+25*ws*face,dy=my-222*ws,rx=112*ws,ry=88*ws;r2.strokeStyle=q?'#aab6ff':'#1d2f9e';r2.lineCap='round';for(let b=0;b<2;b++){r2.globalAlpha=b?.8:.45;r2.lineWidth=b?2.2:1.4;r2.beginPath();for(let j=b;j<m;j+=2){const p=drops[j],vv=(b?900:640)*(.8+p.z*.4);p.y+=vv*dt;p.x-=vv*dt*.13+(cam-old)*SP;if(p.x<-20)p.x+=W+60;if(p.x>W+60)p.x-=W+80;const a=(p.x-dx)/rx;if(Math.abs(a)<1&&p.y<dy&&p.y>dy-ry*Math.sqrt(1-a*a)){drop(p);continue}if(p.y>p.g){if(Math.random()<.22)ripple(p.x,p.g-WL-KB,.42);drop(p);continue}const L=b?20:12;r2.moveTo(p.x,p.y);r2.lineTo(p.x+L*.13,p.y-L)}r2.stroke()}r2.globalAlpha=1;for(const j of n>1?[i,k]:[0])for(const[X,Y,w,h]of E[j].box)r2.clearRect(X+(j-cam)*SP,Y,w,h)} // paper keeps the words dry
  if(o.sound&&onTop())o.sound(rn)}
 const onTop=()=>rr.top<H*.6&&rr.bottom>H*.4;
 const io=new IntersectionObserver(e=>{on=e[0].isIntersecting;root.classList.toggle('away',!on)},{rootMargin:'-1px'});io.observe(root);
 const ro=new ResizeObserver(()=>{if(stage.clientWidth!=W||Math.abs(stage.clientHeight-H)>1)size()});ro.observe(stage);
 size();document.fonts.load("40px 'Dela Gothic One'").then(()=>{if(!dead){E.forEach(x=>x.lay());boxes()}});requestAnimationFrame(paint);
 return{theme,size,res:size,kill(){dead=true;if(job&&!job.done)flip(stops[job.i].slug);io.disconnect();ro.disconnect();w&&w.kill()},get st(){return{cam,W,H,WL,s,near}}}}
