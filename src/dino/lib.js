// yerel koordinat: x 0=burun .. 1=kuyruk, y yukarı +, birim = hayvan boyu
let C;
const lerp=(a,b,t)=>a+(b-a)*t, cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
function rng(s){return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}}
function spl(p,D,closed=true,tn=.5){ // 3. eleman 1 ise köşe
  const q=p.map(a=>{const r=D(a[0],a[1]);return[r[0],r[1],a[2]]}),n=q.length;
  C.moveTo(q[0][0],q[0][1]);
  for(let i=0;i<(closed?n:n-1);i++){
    const g=k=>closed?q[(k+n)%n]:q[cl(k,0,n-1)];
    const a=g(i-1),b=g(i),c=g(i+1),d=g(i+2),t=tn/3*1.0*1.0;
    const m1=b[2]?0:t,m2=c[2]?0:t;
    C.bezierCurveTo(b[0]+(c[0]-a[0])*m1,b[1]+(c[1]-a[1])*m1,c[0]-(d[0]-b[0])*m2,c[1]-(d[1]-b[1])*m2,c[0],c[1]);
  }
  if(closed)C.closePath();
}
function grad(y0,y1,st){const g=C.createLinearGradient(0,y0,0,y1);st.forEach(s=>g.addColorStop(s[0],s[1]));return g}
function fin(p,D,f,edge){C.beginPath();spl(p,D);C.fillStyle=f;C.fill();if(edge){C.strokeStyle=edge;C.lineWidth=.0025;C.stroke()}}
function wave(amp,t,sp,k=5,pw=1.9){return(x,y)=>[x,y+amp*Math.pow(cl(x),pw)*Math.sin(t*sp-k*x)]}
function body(top,bot,D,g,inner,t,o={}){
  const pts=[...top,...bot.slice().reverse()];
  C.save();C.beginPath();spl(pts,D);C.fillStyle=g;C.fill();C.clip();
  inner&&inner();
  // su ışığı
  C.globalCompositeOperation='overlay';
  for(let i=0;i<9;i++){const x=((i*.137+t*.02)%1.1)-.05,w=.03+.02*Math.sin(i*3+t);
    C.beginPath();spl([[x,.3],[x+w,.12],[x+w*.4,0],[x-w*.5,.1]],(a,b)=>[a+.012*Math.sin(b*40+t*1.6+i),b]);C.fillStyle='rgba(210,245,255,.07)';C.fill()}
  C.globalCompositeOperation='source-over';
  C.beginPath();spl(top,D,false);C.strokeStyle='rgba(190,232,255,.42)';C.lineWidth=o.rim||.011;C.stroke();
  C.beginPath();spl(bot,D,false);C.strokeStyle='rgba(0,18,40,.30)';C.lineWidth=.022;C.stroke();
  C.restore();
}
function eye(x,y,r,D,iris='#1a2430'){const p=D(x,y);C.fillStyle='rgba(0,0,0,.35)';C.beginPath();C.ellipse(p[0],p[1],r*1.5,r*1.25,0,0,7);C.fill();
  C.fillStyle=iris;C.beginPath();C.arc(p[0],p[1],r,0,7);C.fill();C.fillStyle='#05080c';C.beginPath();C.arc(p[0],p[1],r*.62,0,7);C.fill();
  C.fillStyle='rgba(255,255,255,.9)';C.beginPath();C.arc(p[0]-r*.3,p[1]+r*.35,r*.27,0,7);C.fill()}
function line(p,D,s,w){C.beginPath();spl(p,D,false);C.strokeStyle=s;C.lineWidth=w;C.lineCap='round';C.stroke()}
function speck(seed,n,f){const r=rng(seed);for(let i=0;i<n;i++)f(r(),r(),r(),r())}
function fluke(D,x,s,c1,c2,t,sp){ // balina kuyruğu, hafif perspektif
  const f=.75+.25*Math.sin(t*sp-5.6);
  fin([[x-.03,.004],[x+.03,.02*f*s+.004],[x+.075*s,.095*s*f],[x+.10*s,.105*s*f,1],[x+.078*s,.045*s*f],[x+.062*s,.004,1],[x,-.004]],D,c2);
  fin([[x-.03,-.004],[x+.03,-.018*s],[x+.085*s,-.07*s*f],[x+.115*s,-.078*s*f,1],[x+.085*s,-.03*s*f],[x+.062*s,.004,1],[x,.006]],D,c1,'rgba(180,225,250,.25)');
}
