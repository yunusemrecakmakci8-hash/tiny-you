// x: 0 burun .. 1 kuyruk ucu, y: yerden yükseklik, birim = boy
const A={};
function cr(a,b,c,d,t){const t2=t*t,t3=t2*t;return .5*((2*b)+(-a+c)*t+(2*a-5*b+4*c-d)*t2+(-a+3*b-3*c+d)*t3)}
function tube(p,n=12){const o=[];for(let i=0;i<p.length-1;i++){const g=k=>p[cl(k,0,p.length-1)];for(let j=0;j<n+(i==p.length-2?1:0);j++){const t=j/n,v=[];for(let k=0;k<4;k++)v.push(cr(g(i-1)[k]??g(i-1)[2],g(i)[k]??g(i)[2],g(i+1)[k]??g(i+1)[2],g(i+2)[k]??g(i+2)[2],t));o.push(v)}}
 return o.map((v,i)=>{const a=o[Math.max(0,i-1)],b=o[Math.min(o.length-1,i+1)];let dx=b[0]-a[0],dy=b[1]-a[1],m=Math.hypot(dx,dy)||1;dx/=m;dy/=m;const ru=Math.max(.0005,v[2]),rd=Math.max(.0005,v[3]);return{x:v[0],y:v[1],nx:-dy,ny:dx,ru,rd,tx:v[0]-dy*ru,ty:v[1]+dx*ru,bx:v[0]+dy*rd,by:v[1]-dx*rd,s:i/(o.length-1)}})}
const at=(T,s)=>T[Math.round(cl(s)*(T.length-1))];
const pt=(q,v)=>v>=0?[q.x+q.nx*q.ru*v,q.y+q.ny*q.ru*v]:[q.x+q.nx*q.rd*v,q.y+q.ny*q.rd*v];
function pathTube(T){C.beginPath();T.forEach((q,i)=>i?C.lineTo(q.tx,q.ty):C.moveTo(q.tx,q.ty));const e=T[T.length-1],f=T[0];C.arc(e.x,e.y,(e.ru+e.rd)/2,Math.atan2(e.ny,e.nx),Math.atan2(-e.ny,-e.nx),true);for(let i=T.length-1;i>=0;i--)C.lineTo(T[i].bx,T[i].by);C.arc(f.x,f.y,(f.ru+f.rd)/2,Math.atan2(-f.ny,-f.nx),Math.atan2(f.ny,f.nx),true);C.closePath()}
function side(T,top){C.beginPath();T.forEach((q,i)=>{const X=top?q.tx:q.bx,Y=top?q.ty:q.by;i?C.lineTo(X,Y):C.moveTo(X,Y)})}
function skin(T,c,pat,o={}){ // c: sırt, gövde, karın
 const R=Math.max(...T.map(q=>q.ru+q.rd));C.save();pathTube(T);C.fillStyle=c[1];C.fill();C.clip();C.lineJoin='round';
 for(let i=0;i<7;i++){side(T,1);C.strokeStyle=c[0];C.globalAlpha=.20;C.lineWidth=R*(1.0-i*.13);C.stroke()}
 for(let i=0;i<7;i++){side(T,0);C.strokeStyle=c[2];C.globalAlpha=.20;C.lineWidth=R*(.74-i*.10);C.stroke()}C.globalAlpha=1;
 pat&&pat(T,R);
 if(!o.smooth){const r=rng(o.seed||5);for(let i=0;i<(o.n||260);i++){const p=pt(at(T,r()),r()*2-1);C.fillStyle=r()>.5?'rgba(255,240,210,.07)':'rgba(20,10,0,.10)';C.beginPath();C.ellipse(p[0],p[1],R*(.02+.045*r()),R*(.015+.025*r()),0,0,7);C.fill()}}
 for(let i=0;i<4;i++){side(T,0);C.strokeStyle='rgba(18,8,16,.16)';C.lineWidth=R*(.20-i*.045);C.stroke()}
 side(T,1);C.strokeStyle='rgba(255,226,176,.55)';C.lineWidth=o.rim||R*.05;C.stroke();C.restore()}
function stripes(col,n,a=0,b=1,dep=.2,w=.35){return(T,R)=>{for(let i=0;i<n;i++){const s=a+(b-a)*(i+.5)/n,h=(b-a)/n*w,k=at(T,s),m=at(T,s-.012),q=at(T,s+h);C.fillStyle=col;C.beginPath();C.moveTo(k.tx,k.ty);C.lineTo(q.tx,q.ty);const p=pt(at(T,s+h*.4),dep+.35*((i*7)%5)/5-.2);C.quadraticCurveTo(...pt(q,.5),...p);C.quadraticCurveTo(...pt(k,.5),k.tx,k.ty);C.fill()}}}
function blot(col,n,sd=3,a=0,b=1,lo=.0){return(T,R)=>{const r=rng(sd);C.fillStyle=col;for(let i=0;i<n;i++){const p=pt(at(T,a+(b-a)*r()),lo+(1-lo)*r());C.beginPath();C.ellipse(p[0],p[1],R*(.05+.08*r()),R*(.04+.06*r()),r()*3,0,7);C.fill()}}}
// bacak: noktalar [x,y,r]; far => koyu
function limb(p,c,far,o={}){const T=tube(p.map(q=>[q[0],q[1],q[2],q[2]]),8),R=Math.max(...p.map(q=>q[2]))*2;C.save();pathTube(T);C.fillStyle=far?c[3]:c[1];C.fill();C.clip();
 if(!far){const U=T.slice(T.length*.16|0);C.lineCap='butt';for(let i=0;i<9;i++){side(U.slice(i*2),1);C.strokeStyle='rgba(15,6,12,.045)';C.lineWidth=R*(.40-i*.02);C.stroke()}{const r=rng(31);for(let i=0;i<70;i++){const p=pt(at(T,r()*.8),r()*2-1);C.fillStyle=r()>.5?'rgba(255,240,210,.08)':'rgba(20,10,0,.10)';C.beginPath();C.ellipse(p[0],p[1],R*(.02+.04*r()),R*(.015+.025*r()),0,0,7);C.fill()}}side(U,0);C.strokeStyle='rgba(255,226,176,.18)';C.lineWidth=R*.10;C.stroke()}C.restore();
 if(o.claw)o.claw.forEach(k=>{C.beginPath();spl([[k[0]+k[2]*.5,k[1]+k[3],1],[k[0]-k[2]*.1,k[1]+k[3]*.8],[k[0]-k[2],k[1]-k[3]*.2,1],[k[0]+k[2]*.3,k[1]-k[3]*.35]],(a,b)=>[a,b]);C.fillStyle=far?'#2a221e':'#2b2521';C.fill()})}
const ID=(a,b)=>[a,b];
function deye(x,y,r,col='#f2b325'){C.fillStyle='rgba(20,8,5,.55)';C.beginPath();C.ellipse(x,y,r*1.6,r*1.35,0,0,7);C.fill();C.fillStyle=col;C.beginPath();C.arc(x,y,r,0,7);C.fill();C.fillStyle='#0a0705';C.beginPath();C.ellipse(x,y,r*.32,r*.85,0,0,7);C.fill();C.fillStyle='rgba(255,255,255,.9)';C.beginPath();C.arc(x-r*.35,y+r*.4,r*.24,0,7);C.fill()}
function shape(p,f,st,w=.002){C.beginPath();spl(p,ID);C.fillStyle=f;C.fill();if(st){C.strokeStyle=st;C.lineWidth=w;C.stroke()}}
const sway=(t,x,a=.02,s=1.1,x0=.5)=>a*Math.pow(cl((x-x0)/(1-x0)),1.6)*Math.sin(t*s-x*3);
function headG(y0,y1,c){return grad(y1,y0,[[0,c[0]],[.45,c[1]],[1,c[2]]])}
// yırtıcı kafası; ox,oy boyun birleşimi, k ölçek, j çene açıklığı, a eğim
function carnHead(ox,oy,k,j,c,o={}){C.save();C.translate(ox,oy);C.rotate(-(o.a||0));C.scale(k,k);
 // alt çene
 C.save();C.translate(-.12,-.16);C.rotate(j);shape([[.10,.10],[-.2,.045],[-.62,.03],[-.86,.045,1],[-.86,-.03],[-.62,-.095],[-.25,-.13],[.05,-.10]],c[1],'rgba(15,6,10,.35)',.012);
 if(j>.08){shape([[.05,.09],[-.2,.045],[-.8,.05],[-.6,.075],[-.25,.12]],'#7c2430')}
 C.fillStyle='#f6ecd2';for(let i=0;i<9;i++){const x=-.80+i*.066;C.beginPath();C.moveTo(x-.018,.035);C.lineTo(x,.035+.062*(1-i*.05));C.lineTo(x+.018,.035);C.fill()}C.restore();
 C.fillStyle='#f6ecd2';const TH=o.th||.10;for(let i=0;i<11;i++){const x=-.93+i*.062,b=-.11-.02*Math.sin(i*.6);C.beginPath();C.moveTo(x-.024,b+.03);C.lineTo(x+.004,b-TH*(.65+.35*Math.sin(i*2.1+1)));C.lineTo(x+.024,b+.03);C.fill()}
 const H=o.snout==='croc'?[[.14,.12],[.0,.20],[-.16,.20],[-.30,.12],[-.60,.055],[-.92,.05],[-1.04,.0],[-1.03,-.09],[-.94,-.13],[-.8,-.10],[-.55,-.12],[-.22,-.15],[.06,-.20]]:[[.16,.16],[.0,.27],[-.18,.29],[-.32,.245],[-.60,.20],[-.86,.155],[-1.0,.05],[-1.01,-.06],[-.93,-.12],[-.6,-.125],[-.25,-.14],[.04,-.22]];
 C.beginPath();spl(H,ID);C.save();C.fillStyle=headG(-.2,.28,c);C.fill();C.clip();
 shape([[-.36,.08],[-.52,.11],[-.68,.05],[-.56,-.02],[-.4,.0]],'rgba(20,8,8,.18)');shape([[.0,.02],[-.1,.08],[-.13,-.04],[-.05,-.12]],'rgba(20,8,8,.18)');if(o.pat)o.pat();
 C.beginPath();spl(H.slice(0,7),ID,false);C.strokeStyle='rgba(255,226,176,.6)';C.lineWidth=.03;C.stroke();C.restore();
 C.fillStyle='#1c0d0c';C.beginPath();C.ellipse(-.90,.055,.03,.018,.4,0,7);C.fill();
 if(!o.nobrow)shape([[-.10,.24],[-.22,.30],[-.33,.23],[-.22,.215]],c[0]);deye(-.215,.165,.043,o.eye);C.restore()}
function feathers(pts,len,ang,cols,w=.008){pts.forEach((p,i)=>{const u=i/(pts.length-1),L=len*(typeof u=='number'?1-.35*Math.abs(u-.45):1),a=ang+(u-.5)*.55;C.save();C.translate(p[0],p[1]);C.rotate(a);shape([[0,0,1],[L*.4,w],[L*.85,w*.85],[L,0,1],[L*.85,-w*.85],[L*.4,-w]],cols[i%cols.length],'rgba(0,0,0,.25)',.0012);C.restore()})}
function claws(x,y,s){return[[x-.6*s,y,s*.7,s*.32],[x-.15*s,y,s*.65,s*.3]]}
// ---- tüylü raptorlar
function raptor(t,o){const c=o.c,b=.004*Math.sin(t*2.1),h=o.h||.27,S=(x)=>sway(t,x,.03,1.3);
 const hx=.44;const leg=(d,far)=>{const x=hx+d;if(o.legw)feathers([[x+.01,h*.62],[x+.03,h*.52],[x+.045,h*.42],[x+.04,h*.32]],.13,-.5,o.f2,.012);
  limb([[x,h+.0,.052],[x-.05,h*.62,.040],[x-.02,h*.50,.024],[x+.052,h*.36,.0145],[x+.03,h*.2,.0115],[x-.004,.016,.0115],[x-.035,.009,.009]],c,far,{claw:claws(x-.03,.008,.024)});
  C.save();C.translate(x-.006,.03);shape([[0,0,1],[-.012,.03],[-.036,.036],[-.046,.018,1],[-.030,.022],[-.016,.008]],'#241d1a');C.restore()};
 leg(.045,true);
 // kuyruk tüyleri
 const tp=[];for(let i=0;i<14;i++){const x=.70+i*(.285-(o.fan||.07)*.95)/13;tp.push([x,h+.045+b+S(x)])}
 feathers(tp.slice(3),o.fan||.07,.45,o.f2,.007);feathers(tp.slice(3),o.fan||.07,-.45,o.f1,.007);
 const nod=.008*Math.sin(t*1.1);
 const T=tube([[.135,h+.165+nod,.020],[.165,h+.155+nod*.8,.026],[.205,h+.11+nod*.4,.030],[.26,h+.045+b,.050],[.34,h+.02+b,.066,.062],[.43,h+.03+b,.060,.052],[.53,h+.043+b,.036],[.68,h+.045+b+S(.68),.018],[.85,h+.045+S(.85),.011],[1-(o.fan||.07)*.9,h+.045+S(.97),.005]]);
 skin(T,c,o.pat,{smooth:1});
 // tüy dokusu
 C.save();pathTube(T);C.clip();const r=rng(8);for(let i=0;i<320;i++){const s=.05+r()*.75,p=pt(at(T,s),r()*1.9-.9);C.strokeStyle=r()>.5?'rgba(255,235,205,.13)':'rgba(10,5,5,.18)';C.lineWidth=.0022;C.beginPath();C.moveTo(p[0],p[1]);C.lineTo(p[0]+.014+.01*r(),p[1]-.007*r());C.stroke()}C.restore();
 for(let i=0;i<9;i++){const q=at(T,.06+i*.022);C.save();C.translate(q.tx,q.ty);C.rotate(Math.atan2(q.ny,q.nx)-.9);shape([[0,-.004,1],[.02,0],[.036,.004,1],[.018,.006]],c[0]);C.restore()}
 leg(-.02,false);
 // kanat-kol
 const wx=.285,wy=h+.005+b,f=.10*Math.sin(t*1.6);feathers(Array.from({length:10},(_,i)=>[wx-.045+i*.010,wy-.045+Math.abs(i-3)*.004]),o.wing||.15,-.55+f*.5,o.f1,.010);feathers(Array.from({length:8},(_,i)=>[wx-.03+i*.010,wy-.028]),(o.wing||.15)*.62,-.45+f*.5,o.f2,.010);
 limb([[wx+.025,wy+.01,.026],[wx+.02,wy-.035,.018],[wx-.03,wy-.05,.014],[wx-.055,wy-.062,.008]],c,false,{claw:[[wx-.06,wy-.068,.018,.008],[wx-.056,wy-.055,.018,.007]]});
 carnHead(.128,h+.168+nod,.125,-.02+.10*Math.max(0,Math.sin(t*.9))**6,c,{a:.12,th:.05,eye:o.eye,nobrow:1})}
A.micro=t=>raptor(t,{c:['#0a1020','#17233f','#2c4470','#0a0f1c'],f1:['#101a33','#1b2c52','#263f74'],f2:['#0b1226','#1d3a6b','#2f5fa0'],h:.23,legw:1,fan:.10,wing:.21,eye:'#ffd24a'});
A.velo=t=>raptor(t,{c:['#6b3f1f','#a9713c','#e6cfa3','#5a3519'],f1:['#7b4a26','#8f5a30','#5d3619'],f2:['#c08a4e','#e0b676','#a8713c'],h:.27,pat:stripes('rgba(60,30,12,.55)',13,.18,.85),wing:.15,eye:'#ffc328'});
A.utah=t=>raptor(t,{c:['#2c2a2b','#59504a','#c9b49a','#2b2624'],f1:['#38302c','#4d423b','#2a2422'],f2:['#7d6552','#9a7d62','#5e4c3f'],h:.275,fan:.055,pat:stripes('rgba(20,16,16,.5)',10,.2,.8),wing:.12,eye:'#ff9d2b'});
// ---- dört ayaklı bacak
function col(x,h,r,c,far,back,nail='#d9c8a5'){const k=back?1:-1;limb([[x,h,r*1.7],[x-k*r*.35,h*.62,r*1.35],[x+k*r*.35,h*.40,r*.95],[x+k*r*.2,h*.18,r*.85],[x-r*.1,r*1.0,r*1.0]],c,far);
 C.fillStyle=far?c[3]:c[1];C.fillRect(x-r*1.17,0,r*2.04,r*.5);C.fillStyle=far?'#6f6455':nail;for(let i=0;i<3;i++){C.beginPath();C.ellipse(x-r*.95+i*r*.55,r*.20,r*.24,r*.24,0,0,Math.PI);C.fill()}}
A.anky=t=>{const c=['#5b4a35','#8a7250','#cdb88e','#4a3b29'],b=.0025*Math.sin(t*1.5),S=x=>sway(t,x,.03,1.2,.55);
 col(.27,.13,.028,c,1);col(.58,.15,.031,c,1,1);
 const T=tube([[.125,.165+b,.035],[.17,.17+b,.045],[.23,.185+b,.075,.07],[.36,.20+b,.105,.085],[.50,.20+b,.10,.085],[.62,.185+b,.065],[.74,.165+S(.74),.035],[.86,.15+S(.86),.022],[.95,.145+S(.95),.02]]);
 skin(T,c,blot('rgba(60,44,26,.30)',26,4));
 for(let j=0;j<3;j++)for(let i=0;i<15;i++){const s=.14+i*.053,q=at(T,s),p=pt(q,.93-j*.36),z=(q.ru*.20+.006)*(1-j*.16);C.save();C.translate(p[0],p[1]);C.rotate(Math.atan2(q.ny,q.nx)-Math.PI/2);shape([[-z*1.1,-z*.3,1],[-z*.4,z*.7],[z*.7,z*1.3,1],[z*1.1,-z*.3,1]],j?'#b9a075':'#c9b083','rgba(50,34,18,.55)',.0016);C.restore()}
 for(let i=0;i<9;i++){const q=at(T,.2+i*.055),p=pt(q,-.22);shape([[p[0]-.012,p[1]+.012,1],[p[0]+.012,p[1]+.010,1],[p[0]+.022,p[1]-.034,1]],'#d8c39a','rgba(50,34,18,.5)',.0015)}
 {const y=.145+S(.97);shape([[.925,y+.022],[.955,y+.042],[.985,y+.035],[1,y],[.985,y-.035],[.955,y-.042],[.925,y-.02]],grad(y+.04,y-.04,[[0,'#c2a97c'],[1,'#5f4c33']]),'rgba(40,26,12,.6)',.002)}
 col(.22,.14,.032,c,0);col(.53,.165,.036,c,0,1);
 {const y=.155+b+.004*Math.sin(t*1.2);shape([[.15,y+.05],[.10,y+.052],[.05,y+.036],[.012,y+.008],[.0,y-.022],[.02,y-.04],[.07,y-.045],[.13,y-.045],[.16,y]],grad(y+.05,y-.045,[[0,'#a88e63'],[1,'#7a6343']]),'rgba(40,26,12,.4)');
 shape([[.115,y+.045,1],[.145,y+.05,1],[.175,y+.092,1]],'#e0cda4','rgba(50,34,18,.5)');shape([[.12,y-.02,1],[.15,y-.005,1],[.178,y-.05,1]],'#e0cda4','rgba(50,34,18,.5)');
 line([[.004,y-.022],[.04,y-.022],[.085,y-.012]],ID,'rgba(35,20,10,.8)',.003);deye(.082,y+.018,.0065);C.fillStyle='#2c1d10';C.beginPath();C.arc(.017,y-.002,.003,0,7);C.fill()}};
A.steg=t=>{const c=['#3f5a33','#6d8a4a','#cfcb8c','#33472a'],b=.0025*Math.sin(t*1.4),S=x=>sway(t,x,.035,1.2,.6);
 col(.30,.16,.022,c,1);col(.535,.27,.030,c,1,1);
 const P=[[.10,.165+b,.018],[.15,.185+b,.024],[.21,.205+b,.036],[.29,.235+b,.060,.065],[.40,.275+b,.078,.09],[.51,.29+b,.075,.085],[.62,.265+b,.052],[.74,.235+S(.74),.030],[.87,.225+S(.87),.016],[.985,.23+S(.98),.005]],T=tube(P);
 const pl=(s,z,far)=>{const q=at(T,s),a=Math.atan2(q.ny,q.nx)-Math.PI/2;C.save();C.translate(q.tx-q.nx*.008,q.ty-q.ny*.008);C.rotate(a);const f=far?['#8e3f1e','#5d2a16']:['#e98a3a','#a34a20'];shape([[-z*.30,0,1],[-z*.52,z*.45],[-z*.18,z*.95],[z*.06,z*1.22,1],[z*.40,z*.75],[z*.46,z*.35],[z*.28,0,1]],grad(z*1.2,0,[[0,f[0]],[1,f[1]]]),'rgba(50,20,8,.55)',.002);if(!far){C.strokeStyle='rgba(80,28,8,.35)';C.lineWidth=.0015;for(let k=-2;k<3;k++){C.beginPath();C.moveTo(k*z*.08,0);C.quadraticCurveTo(k*z*.2,z*.5,k*z*.08+z*.04,z*.95);C.stroke()}}C.restore()};
 const N=9;for(let i=0;i<N;i++)pl(.12+i*.082+.041,.030+.082*Math.sin(Math.PI*(i+.9)/(N+.8)),1);
 for(let k=0;k<2;k++){const q=at(T,.95+k*.022);shape([[q.x-.006,q.y,1],[q.x+.010,q.y,1],[q.x+.035,q.y+.085,1]],'#b7a888')}
 skin(T,c,stripes('rgba(40,58,28,.45)',12,.1,.95));for(let i=0;i<N;i++)pl(.12+i*.082,.030+.085*Math.sin(Math.PI*(i+.5)/(N+.6)),0);
 for(let k=0;k<2;k++){const q=at(T,.935+k*.03);shape([[q.x-.006,q.y,1],[q.x+.010,q.y+.004,1],[q.x+.050,q.y+.070,1]],'#efe2c0','rgba(60,40,20,.5)')}
 col(.255,.175,.025,c,0);col(.485,.285,.034,c,0,1);
 {const y=.165+b+.004*Math.sin(t*1.1);shape([[.12,y+.018],[.08,y+.026],[.04,y+.016],[.008,y-.002],[.0,y-.016],[.02,y-.024],[.07,y-.024],[.12,y-.018]],headG(y-.024,y+.026,c),'rgba(20,30,10,.4)');line([[.006,y-.014],[.04,y-.012],[.065,y-.006]],ID,'rgba(20,28,10,.8)',.0024);deye(.066,y+.008,.005)}};
A.trice=t=>{const c=['#5a3b2e','#94664a','#e0c39a','#4a2f24'],b=.0025*Math.sin(t*1.5),S=x=>sway(t,x,.02,1.2,.7),n=.005*Math.sin(t*1.0);
 col(.40,.17,.030,c,1);col(.69,.22,.034,c,1,1);
 const T=tube([[.22,.235+b,.06],[.30,.245+b,.085,.09],[.42,.265+b,.10,.11],[.56,.275+b,.10,.11],[.68,.26+b,.085],[.78,.215+b+S(.78),.050],[.89,.165+S(.89),.026],[1,.13+S(1),.005]]);
 skin(T,c,blot('rgba(70,36,22,.33)',30,6));col(.345,.185,.034,c,0);col(.635,.24,.040,c,0,1);
 C.save();C.translate(0,n);
 shape([[.17,.17],[.215,.20],[.285,.30],[.315,.39],[.30,.445],[.255,.455],[.205,.415],[.165,.345],[.145,.27]],grad(.45,.18,[[0,'#d9793a'],[.45,'#a95434'],[1,'#7a4a35']]),'rgba(50,20,10,.6)',.003);
 for(let i=0;i<9;i++){const a=[[.300,.33],[.314,.37],[.310,.41],[.293,.445],[.262,.459],[.232,.440],[.205,.415],[.183,.378],[.166,.345]][i];shape([[a[0]-.012,a[1]-.006,1],[a[0]+.012,a[1]-.006,1],[a[0]+(i<4?.02:i<5?.004:-.012),a[1]+.022,1]],'#ead7ae','rgba(50,20,10,.4)')}
 shape([[.235,.33],[.262,.40],[.245,.42],[.215,.385],[.205,.34]],'rgba(90,30,14,.30)');
 shape([[.165,.30,1],[.150,.285,1],[.085,.33],[.012,.405,1],[.095,.36]],'#a8987a');
 shape([[.20,.32],[.15,.315],[.10,.27],[.055,.225],[.015,.185],[.0,.14,1],[.022,.135],[.045,.15],[.09,.145],[.15,.15],[.20,.175],[.225,.24]],grad(.32,.14,[[0,c[0]],[.4,c[1]],[1,c[2]]]),'rgba(40,18,10,.45)',.003);
 shape([[.062,.225,1],[.036,.205,1],[.030,.262,1]],'#efe0bd','rgba(60,34,18,.5)');
 shape([[.185,.315,1],[.160,.290,1],[.085,.315],[-.0,.385,1],[.10,.350]],grad(.39,.3,[[0,'#fff3d2'],[1,'#b79a6c']]),'rgba(60,34,18,.5)');
 shape([[.0,.14,1],[.015,.185],[.04,.19],[.04,.15],[.022,.135]],'#5d4a38');line([[.022,.142],[.07,.165],[.12,.165]],ID,'rgba(40,16,8,.75)',.0035);deye(.128,.258,.0075);C.restore()};
A.para=t=>{const c=['#2f5d5a','#5f9485','#e6d9a6','#274a47'],b=.0025*Math.sin(t*1.5),S=x=>sway(t,x,.03,1.1,.6),h=.30,n=.007*Math.sin(t*.9);
 const hind=(x,f)=>limb([[x,h-.01,.070],[x-.045,h*.60,.052],[x+.005,h*.44,.030],[x+.045,h*.33,.022],[x+.018,h*.15,.018],[x-.012,.020,.020],[x-.045,.011,.013]],c,f);
 const fore=(x,f)=>limb([[x,h-.055,.032],[x+.02,h*.52,.023],[x-.005,h*.28,.0145],[x-.010,.02,.013],[x-.025,.010,.011]],c,f);
 fore(.335,1);hind(.565,1);
 const T=tube([[.135,h+.135+n,.030],[.17,h+.10+n*.7,.036],[.215,h+.055+n*.3,.045],[.29,h+.02+b,.070,.066],[.40,h+.03+b,.082,.085],[.52,h+.035+b,.078,.07],[.63,h+.02+b,.055],[.76,h+.01+S(.76),.036],[.89,h+.005+S(.89),.019],[1,h+S(1),.004]]);
 skin(T,c,stripes('rgba(24,58,60,.5)',15,.12,.98));fore(.30,0);hind(.51,0);
 C.save();C.translate(0,h+.145+n);
 shape([[.075,.045],[.12,.075],[.185,.108],[.235,.118],[.248,.102],[.205,.075],[.155,.04],[.115,.01]],grad(.12,.02,[[0,'#f0663a'],[1,'#b43c2c']]),'rgba(60,16,10,.5)',.003);line([[.10,.045],[.17,.078],[.235,.108]],ID,'rgba(255,215,160,.45)',.004);
 shape([[.15,.03],[.105,.052],[.065,.038],[.03,.004],[.004,-.022],[.0,-.036],[.02,-.043],[.045,-.036],[.08,-.042],[.13,-.045],[.16,-.02]],headG(-.045,.05,c),'rgba(16,40,38,.45)',.003);
 shape([[.0,-.036],[.006,-.018],[.026,-.004],[.034,-.030],[.02,-.043]],'#c9b67a');line([[.006,-.036],[.05,-.026],[.088,-.018]],ID,'rgba(16,34,30,.8)',.003);deye(.092,.016,.007);C.restore()};
A.rex=t=>{const c=['#3a2b22','#7d5a3c','#d8b98a','#33241b'],b=.0028*Math.sin(t*1.3),S=x=>sway(t,x,.025,1.0,.55),h=.315,ro=window.ROAR||0,n=.006*Math.sin(t*.8)+ro*.035;
 const leg=(x,f)=>limb([[x,h-.0,.082],[x-.055,h*.63,.062],[x-.015,h*.47,.036],[x+.050,h*.34,.026],[x+.028,h*.17,.021],[x-.008,.026,.024],[x-.055,.014,.016]],c,f,{claw:[[x-.075,.010,.026,.012],[x-.045,.008,.022,.011],[x+.022,.010,-.016,.009]]});
 leg(.515,1);
 const T=tube([[.17,h+.115+n,.050,.055],[.205,h+.10+n*.7,.052,.060],[.255,h+.06+n*.3,.062,.070],[.33,h+.025+b,.078,.092],[.43,h+.02+b,.080,.090],[.53,h+.025+b,.070,.062],[.65,h+.03+S(.65),.047],[.79,h+.035+S(.79),.028],[.91,h+.045+S(.91),.014],[1,h+.05+S(1),.004]]);
 skin(T,c,stripes('rgba(38,22,14,.52)',15,.05,.96));leg(.46,0);
 const ax=.30,ay=h-.035+b;limb([[ax,ay+.012,.020],[ax+.016,ay-.022,.014],[ax-.012,ay-.040,.010],[ax-.025,ay-.050,.006]],c,0,{claw:[[ax-.030,ay-.054,.013,.006],[ax-.024,ay-.060,.012,.006]]});
 carnHead(.165,h+.118+n,.186,.05+.10*Math.max(0,Math.sin(t*.7))**8+ro*.55,c,{a:.02+ro*.20,th:.135,pat:()=>{for(let i=0;i<5;i++)shape([[-.1-i*.13,.3],[-.14-i*.13,.10],[-.18-i*.13,.3]],'rgba(38,22,14,.4)')}})};
A.spino=t=>{const c=['#2d4654','#54798a','#d9cfa8','#253a46'],b=.0025*Math.sin(t*1.3),S=x=>sway(t,x,.035,1.1,.55),h=.215,n=.006*Math.sin(t*.9);
 const leg=(x,f)=>limb([[x,h-.005,.055],[x-.035,h*.60,.040],[x-.005,h*.44,.024],[x+.038,h*.33,.017],[x+.02,h*.16,.0145],[x-.006,.018,.016],[x-.042,.010,.011]],c,f,{claw:[[x-.056,.007,.02,.009],[x-.034,.006,.017,.008]]});
 leg(.565,1);
 // yelken
 const sp=[];for(let i=0;i<=16;i++){const u=i/16;sp.push([.265+u*.315,h+.05+.17*Math.pow(Math.sin(Math.PI*(.06+u*.88)),.62)*(1-.12*Math.sin(u*9))])}
 shape([[.255,h+.03,1],...sp,[.60,h+.03,1]],grad(h+.23,h+.05,[[0,'#e2562f'],[.45,'#d98a3f'],[1,'#4a6b78']]),'rgba(50,20,10,.55)',.003);for(let i=1;i<16;i++)line([[sp[i][0]+(i-8)*-.001,h+.04],[sp[i][0],sp[i][1]-.006]],ID,'rgba(80,30,16,.38)',.0035);
 // kuyruk yüzgeci
 const fr=[];for(let i=0;i<=10;i++){const x=.66+i*.033;fr.push([x,h+.03+S(x)+.055*Math.sin(Math.PI*(.12+i*.082))+.012])}shape([[.64,h+.03,1],...fr,[1,h+.02+S(1),1],[.85,h+S(.85)-.02],[.7,h]],grad(h+.10,h,[[0,'#cf6a38'],[1,'#4a6b78']]),'rgba(40,20,10,.4)');
 const T=tube([[.16,h+.115+n,.026],[.195,h+.095+n*.6,.031],[.24,h+.055+n*.3,.040],[.31,h+.015+b,.058,.062],[.42,h+.012+b,.064,.066],[.54,h+.015+b,.056,.05],[.66,h+.015+S(.66),.038],[.80,h+.018+S(.8),.024],[.92,h+.02+S(.92),.012],[1,h+.02+S(1),.003]]);
 skin(T,c,stripes('rgba(22,42,54,.45)',14,.1,.95));leg(.515,0);
 const ax=.295,ay=h-.03+b;limb([[ax,ay+.015,.026],[ax+.018,ay-.035,.019],[ax-.018,ay-.066,.014],[ax-.034,ay-.082,.009]],c,0,{claw:[[ax-.042,ay-.090,.024,.010],[ax-.034,ay-.096,.020,.009]]});
 carnHead(.155,h+.118+n,.150,.05+.08*Math.max(0,Math.sin(t*.8))**8,c,{snout:'croc',a:.02,th:.07});shape([[.158,h+.146+n,1],[.150,h+.178+n],[.130,h+.150+n,1]],'#e2562f')};
// ---- uzun boyunlular
function sauro(t,o){const c=o.c,b=.002*Math.sin(t*1.2),S=x=>sway(t,x,o.sw||.025,.9,.55),N=x=>o.nk*Math.sin(t*.55)*Math.pow(cl((o.sh-x)/o.sh),1.4),D=p=>p.map(q=>[q[0]+(o.nx||0)*N(q[0]),q[1]+(q[0]<o.sh?N(q[0]):S(q[0]))+b,q[2],q[3]]);
 col(o.f+.045,o.fh*.95,o.r*.9,c,1);col(o.b+.045,o.bh*.95,o.r,c,1,1);const T=tube(D(o.p),14);skin(T,c,o.pat,{n:420,rim:.006});if(o.sp)for(let i=0;i<34;i++){const q=at(T,.14+i*.024),z=.010;shape([[q.tx-z*.5,q.ty-.002,1],[q.tx+z*.5,q.ty-.002,1],[q.tx+z*.7,q.ty+z*1.5,1]],o.sp)}
 col(o.f,o.fh,o.r,c,0);col(o.b,o.bh,o.r*1.12,c,0,1);
 const h=D([[o.p[0][0],o.p[0][1],1]])[0],k=o.hk;C.save();C.translate(h[0],h[1]);C.rotate(o.ha||0);C.scale(k,k);
 shape(o.dome?[[.25,.32],[.0,.55],[-.28,.62],[-.48,.36],[-.75,.18],[-1,.02],[-1.02,-.22],[-.8,-.34],[-.4,-.36],[.0,-.36],[.3,-.3]]:[[.3,.25],[.0,.34],[-.35,.27],[-.75,.10],[-1.02,-.04],[-1.04,-.22],[-.85,-.31],[-.4,-.33],[.0,-.32],[.3,-.25]],headG(-.35,.45,c),'rgba(20,10,10,.4)',.03);line([[-1.0,-.13],[-.6,-.14],[-.28,-.05]],ID,'rgba(20,10,10,.75)',.035);deye(-.22,.10,.075);C.restore()}
A.brachio=t=>sauro(t,{c:['#4a4f3a','#7f8560','#d5cda0','#3b402e'],sh:.44,nk:.012,nx:.5,f:.45,b:.70,fh:.235,bh:.20,r:.027,hk:.040,ha:.25,dome:1,pat:blot('rgba(50,56,34,.33)',60,9),p:[[.065,.565,.017],[.105,.555,.020],[.16,.50,.025],[.23,.41,.031],[.31,.325,.042],[.40,.262,.066,.07],[.50,.235,.078,.085],[.61,.215,.075,.075],[.71,.185,.060,.055],[.80,.145,.035],[.90,.105,.017],[1,.075,.003]]});
A.diplo=t=>sauro(t,{c:['#46607a','#7793a6','#dcd6bb','#374c60'],sh:.38,nk:.014,sw:.035,f:.385,b:.525,fh:.13,bh:.155,r:.0165,hk:.022,ha:.12,sp:'#d9a54a',pat:stripes('rgba(40,60,82,.42)',24,.05,.95),p:[[.022,.262,.0085],[.05,.262,.010],[.12,.245,.0125],[.21,.21,.017],[.30,.182,.027],[.38,.168,.045,.044],[.46,.172,.050,.047],[.54,.168,.040,.036],[.63,.148,.022],[.75,.125,.011],[.88,.115,.005],[1,.12,.0015]]});
A.argent=t=>sauro(t,{c:['#5b3a33','#96685a','#e3cba6','#48302a'],sh:.42,nk:.012,f:.43,b:.625,fh:.17,bh:.175,r:.0235,hk:.024,ha:.15,pat:blot('rgba(74,38,32,.30)',90,12),p:[[.024,.355,.0115],[.055,.352,.0135],[.13,.325,.018],[.22,.277,.024],[.32,.235,.036],[.42,.212,.062,.062],[.53,.21,.070,.068],[.64,.198,.057,.050],[.74,.165,.031],[.86,.13,.014],[1,.115,.002]]});
// ---- kâşif (boy=1 birim, ayakta)
A.man=(t,w=0)=>{const k=Math.sin(t*7)*w,s=k*.16,by=.008*Math.abs(Math.cos(t*7))*w;C.save();C.translate(0,by);
 const L=(q,c)=>{line([[.0,.50],[-q*.5+.0,.27],[-q,.06]],ID,c,.085);shape([[-q+.045,.0],[-q+.05,.07],[-q-.03,.075],[-q-.095,.035],[-q-.10,.0]],'#4a2d1a')};L(-s-.03*(1-w),'#6d5b3c');L(s+.03*(1-w),'#8a744c');
 shape([[.075,.80],[.155,.78],[.165,.55],[.075,.52]],'#b5482a','rgba(40,10,5,.4)',.008);
 shape([[-.075,.80],[.0,.835],[.085,.80],[.085,.52],[.0,.49],[-.08,.52]],grad(.83,.49,[[0,'#e8d6a4'],[1,'#b89f68']]));line([[-.08,.535],[.085,.535]],ID,'#4a2d1a',.03);
 line([[.01,.77],[.035+k*.10,.62],[-.045+k*.16,.50]],ID,'#d0bb84',.062);C.fillStyle='#e3b08f';C.beginPath();C.arc(-.05+k*.17,.485,.033,0,7);C.fill();
 C.beginPath();C.ellipse(-.012,.905,.062,.075,0,0,7);C.fill();C.fillStyle='#2a1c14';C.beginPath();C.arc(-.048,.912,.010,0,7);C.fill();
 shape([[-.135,.935],[-.05,.95],[.05,.95],[.12,.93],[.05,.965],[-.05,.968]],'#7a5228');shape([[-.065,.95],[-.05,1.0],[.0,1.012],[.05,1.0],[.06,.95]],'#96682f');line([[-.063,.962],[.058,.962]],ID,'#e2562f',.016);C.restore()};
