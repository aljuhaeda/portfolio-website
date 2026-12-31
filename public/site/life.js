// Everybody else on the street. Drawings are baked to small canvases, so a crowd costs a few drawImage calls.
const ANG=[-24,-12,0,12,24],baked={};
function sprite(k,f,pal,sc,ink){const id=[k,f,pal,sc,ink].join();return baked[id]||(baked[id]=bitmap('life-'+k+f+ink,ART.life[k].svg.replace(/@a/g,ANG[f]).replace(/@b/g,-ANG[f]).replace(/stroke-width="([\d.]+)"/g,(_,v)=>`stroke-width="${v*ink}"`),ART.life[k].box,pal,sc,1))}
const LEGS=k=>!/^(motor|angkot|burung)/.test(k);
const PACE={ibu:62,bapak:84,mbak:76,talas:170,bocah:215,bakso:44,rusa:52,kucing:120},WIDE=k=>k[0]=='a'?330:200;
function Crowd(lanes){ // lane: {y,size,n,kinds,dir (road lanes only),v,ink}
 const all=[],R=(a,b)=>a+Math.random()*(b-a);let T=0;
 const bag=lanes.map(()=>[]),pick=i=>{if(!bag[i].length)bag[i]=[...lanes[i].kinds].sort(()=>Math.random()-.5);return bag[i].pop()};
 function add(i,lo,hi,any){const L=lanes[i],k=pick(i),d=L.dir||(Math.random()<.5?1:-1),x=any?R(lo,hi):d>0?lo-260:hi+260;if(L.dir&&all.some(a=>a.i==i&&Math.abs(a.x-x)<WIDE(k)+90))return;all.push({i,k,d,x,y:L.y,v:(L.v||PACE[k])*R(.88,1.15),now:0,ph:R(0,6),wait:0,next:R(3,9),hop:0,size:L.size*(k[0]=='a'?1.1/.62:1)});
  if(k=='bocah'&&!any)all.push({...all[all.length-1],x:x-d*95,ph:2,next:99})} // children run in pairs
 return{all,
  step(dt,lo,hi,splash){T+=dt;lanes.forEach((L,i)=>{const m=all.filter(a=>a.i==i).length;if(!L.full){const n=Math.ceil(L.n*FEWER[lv]);for(let j=0;j<n;j++)add(i,lo,hi,1);L.full=1}else if(m<Math.ceil(L.n*FEWER[lv])&&Math.random()<dt*(L.dir?.5:.9))add(i,lo,hi)});
   for(let j=all.length;j--;){const a=all[j],L=lanes[a.i];let v=a.v;
    if(a.wait>0){a.wait-=dt;v=0}else if((a.next-=dt)<0){a.next=R(5,14);const p=Math.random();if(a.k=='bocah'||a.k=='talas')a.hop=1;else if(!L.dir&&p<.25&&a.k!='bakso')a.d*=-1;else if(!L.dir||a.k[0]=='a')a.wait=R(1.2,3.2)}
    if(L.dir)for(const b of all)if(b!==a&&b.i==a.i){const g=(b.x-a.x)*a.d;if(g>0&&g<(WIDE(a.k)*a.size+WIDE(b.k)*b.size)*.55+40)v=Math.min(v,b.now*.9)} // wait behind an angkot that has stopped for a passenger
    a.now+=(v-a.now)*Math.min(1,dt*5);a.x+=a.d*a.now*dt;a.ph+=a.now*dt/(L.size*26);if(a.hop>0){a.hop-=dt*2.2;if(a.hop<=0)splash&&splash(a,1)}else if(L.dir&&a.now>60&&Math.random()<dt*9)splash&&splash(a);
    if((a.x<lo-300&&(a.d<0||a.x<lo-900))||(a.x>hi+300&&(a.d>0||a.x>hi+900)))all.splice(j,1)}
   all.sort((a,b)=>a.y-b.y)},
  shift(dx,lo,hi){if(dx)for(const a of all){a.x-=dx;const w=hi-lo+600;if(a.x<lo-300)a.x+=w;else if(a.x>hi+300)a.x-=w}} /* whoever the camera leaves behind turns up ahead */,
  draw(c,pal,dpr,ox,oy,s,flat){for(const a of all){const A=ART.life[a.k],b=A.box,S=s*a.size,ink=lanes[a.i].ink||1,sc=Math.ceil(S*dpr*4)/4,fr=LEGS(a.k)?a.now>8?Math.round(Math.sin(a.ph)*2)+2:2:2,bm=sprite(a.k,fr,pal,sc,ink);if(!bm.ok)continue;
   const X=ox+a.x*s,Y=oy+(flat?0:a.y*s)-Math.sin(Math.PI*Math.max(0,a.hop))*46*S+(LEGS(a.k)?0:Math.sin(T*21+a.ph)*a.now*.004);c.save();c.translate(X,Y);c.scale(a.d*S,S);c.drawImage(bm,...b);if(A.text){const[t,tx,ty,z,col]=A.text;c.translate(tx,ty);c.scale(a.d,1);c.font=`${z}px 'Dela Gothic One'`;c.textAlign='center';c.fillStyle=PAL[pal][col];c.fillText(t,0,0)}
   c.restore();if(a.k=='bakso'){c.strokeStyle=PAL[pal].cream;c.lineWidth=5*S;c.lineCap='round';for(let j=0;j<2;j++){const u=(T*.45+j*.5)%1,qx=X+a.d*(171+j*8)*S-a.d*u*30*S,qy=Y-(262+u*70)*S;c.globalAlpha=Math.sin(Math.PI*u);c.beginPath();c.moveTo(qx,qy);c.quadraticCurveTo(qx+12*S,qy-12*S,qx,qy-24*S);c.quadraticCurveTo(qx-12*S,qy-36*S,qx,qy-48*S);c.stroke()}c.globalAlpha=1}}},
  bake(pal,dpr,s){lanes.forEach(L=>L.kinds.forEach(k=>{const S=s*L.size*(k[0]=='a'?1.1/.62:1);for(let f=0;f<5;f++)if(LEGS(k)||f==2)sprite(k,f,pal,Math.ceil(S*dpr*4)/4,L.ink||1)}))}}}
const FOLK=['ibu','talas','bapak','bocah','kucing','mbak','bakso','rusa'];
// Birds on the cables. They leave when something comes close, circle, and settle again.
function Birds(spots){const B=spots.map(([x,y],i)=>({x,y,t:0,w:0,d:i%2?1:-1,a:120+(i*67)%160,h:90+(i*43)%110,f:i%3?1:-1}));let next=5;
 return{B,scare(X,Y,r){for(const b of B)if(!b.t&&Math.hypot(b.x-X,b.y-Y)<r){b.t=.001;b.w=Math.random()*.25}},
 step(dt){next-=dt;if(next<0){next=7+Math.random()*9;const b=B[Math.random()*B.length|0];this.scare(b.x,b.y,170)}for(const b of B)if(b.t){if(b.w>0)b.w-=dt;else if((b.t+=dt/4.6)>=1)b.t=0}},
 draw(c,pal,dpr,ox,oy,s){const S=s*.5;for(const b of B){const fly=b.t&&b.w<=0,u=b.t*Math.PI*2,x=b.x+(fly?Math.sin(u)*b.a*b.d:0),y=b.y-6-(fly?Math.sin(b.t*Math.PI)*b.h:0),k='burung'+(fly?1+(Math.floor(b.t*40)&1):0),bm=sprite(k,2,pal,Math.ceil(S*dpr*4)/4,1.7);if(!bm.ok)continue;c.save();c.translate(ox+x*s,oy+y*s);c.scale((fly?Math.sign(Math.cos(u)*b.d)||1:b.f)*S,S);c.drawImage(bm,...ART.life[k].box);c.restore()}}}}
