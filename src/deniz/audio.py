import numpy as np,wave
R=44100;END=57.1;N=int(R*(END+.0));rs=np.random.default_rng(3)
TL=[4.6,8.2,13.1,18,22.9,27.8,32.7,37.9,44.1,50.7,57.1]
dry=np.zeros((2,N));wet=np.zeros((2,N))
def add(b,t,s,g=1,pan=0):
    i=int(t*R)
    if i>=N:return
    s=s[:N-i];b[0,i:i+len(s)]+=s*g*np.sqrt((1-pan)/2)*1.2;b[1,i:i+len(s)]+=s*g*np.sqrt((1+pan)/2)*1.2
f=lambda m:440*2**((m-69)/12)
def filt(x,lo,hi):
    X=np.fft.rfft(x);q=np.fft.rfftfreq(len(x),1/R);X*=1/(1+(q/hi)**4)*(1 if lo==0 else (q/lo)**4/(1+(q/lo)**4));return np.fft.irfft(X,len(x))
ch=[(38,[62,65,69,74]),(38,[62,65,69,74]),(34,[58,62,65,70]),(41,[60,65,69,72]),(36,[60,64,67,72]),(38,[62,65,69,74]),(34,[58,62,65,74]),(43,[62,67,70,74]),(34,[58,65,70,74]),(36,[60,67,72,76]),(38,[62,69,74,77])]
seg=[0]+TL
for k in range(11):
    a,b=seg[k],seg[k+1];d=b-a+1.6;n=int(d*R);t=np.arange(n)/R;env=np.clip(t/1.0,0,1)*np.clip((d-t)/1.6,0,1);bass,no=ch[k];lev=.55+.045*k
    pad=np.zeros(n)
    for m in no:
        for det in(-.07,.0,.07):
            w=f(m-12+det);ph=rs.random()*6
            for h in range(1,7):pad+=np.sin(2*np.pi*w*h*t+ph*h)/h**1.7*.05
    pad=filt(pad,120,900+110*k)*env*(1+.15*np.sin(2*np.pi*.4*t))
    add(wet,a,pad,.55*lev,-.25);add(wet,a+.012,pad,.55*lev,.25)
    sb=(np.sin(2*np.pi*f(bass)*t)+.35*np.sin(4*np.pi*f(bass)*t)+.12*np.sin(6*np.pi*f(bass)*t))*env;add(dry,a,sb,.13*lev)
    if k>=1: # arpej
        st=(b-a)/16;pat=[0,2,1,3,2,3,1,2]*2
        for j in range(16):
            m=no[pat[j]]+(12 if j%4==3 and k>3 else 0);tt=np.arange(int(.9*R))/R;w=f(m)
            s=(np.sin(2*np.pi*w*tt)+.4*np.sin(4*np.pi*w*tt)*np.exp(-9*tt)+.15*np.sin(6*np.pi*w*tt)*np.exp(-14*tt))*np.exp(-5.2*tt)*np.clip(tt/.004,0,1)
            add(wet,a+j*st,s,.050+.004*k,.5*np.sin(j*1.7));add(dry,a+j*st,s,.035+.003*k,.5*np.sin(j*1.7))
        if k>=3:
            for j in range(0,16,4 if k<6 else 2): # yumuşak vuruş
                tt=np.arange(int(.35*R))/R;s=np.sin(2*np.pi*(46*tt+22*(1-np.exp(-28*tt))/9))*np.exp(-11*tt);add(dry,a+j*st,s,.24)
def boom(t,g):
    tt=np.arange(int(2.4*R))/R;s=np.sin(2*np.pi*(34*tt+5*(1-np.exp(-9*tt))))*np.exp(-2.3*tt)+filt(rs.standard_normal(len(tt)),40,300)*np.exp(-7*tt)*.9;add(dry,t,s,g);add(wet,t,s,g*.35)
def whoosh(t,g,d=1.6):
    n=int(d*R);u=np.arange(n)/n;x=rs.standard_normal(n);s=filt(x,150,500)*(1-u)+filt(x,300,1400)*np.sin(np.pi*u);s*=np.sin(np.pi*u)**2.2
    p=np.linspace(-.7,.7,n);i=int(t*R);m=min(n,N-i);dry[0,i:i+m]+=(s*np.sqrt((1-p)/2))[:m]*g;dry[1,i:i+m]+=(s*np.sqrt((1+p)/2))[:m]*g;add(wet,t,s,g*.4)
def song(t,pts,d,g):
    n=int(d*R);u=np.linspace(0,1,n);w=np.interp(u,[p[0] for p in pts],[p[1] for p in pts])*(1+.012*np.sin(2*np.pi*5*u*d));ph=2*np.pi*np.cumsum(w)/R
    s=sum(np.sin(h*ph)*a for h,a in((1,1),(2,.5),(3,.28),(4,.12)))*np.sin(np.pi*u)**.8;add(wet,t,s,g);add(dry,t,s,g*.3)
def bub(t,g):
    for j in range(rs.integers(5,9)):
        d=.05+.05*rs.random();n=int(d*R);u=np.arange(n)/R;w=500+900*rs.random();s=np.sin(2*np.pi*(w*u+w*4*u*u))*np.exp(-u*45);add(dry,t+j*.075+rs.random()*.04,s,g*(.5+.5*rs.random()),rs.random()-.5)
song(.5,[(0,95),(.35,190),(.7,150),(1,82)],3.6,.11);boom(.45,.45);bub(1.6,.06);bub(5.2,.08)
for i,t in enumerate(TL[1:8]):whoosh(t,.42);boom(t+1.1,.24+.05*i);bub(t+2.6,.035)
song(TL[7]+1.2,[(0,70),(.3,150),(.55,210),(.8,120),(1,66)],4.2,.17);whoosh(TL[8]-.1,.25)
sc=[62,64,65,67,69,70,72,74,76,77,79,81,82,84,86,88,89,91]
for j in range(18):
    tt=np.arange(int(.5*R))/R;w=f(sc[j]);s=(np.sin(2*np.pi*w*tt)+.35*np.sin(2*np.pi*w*2.76*tt)*np.exp(-22*tt))*np.exp(-9*tt)*np.clip(tt/.002,0,1);add(dry,TL[8]+.9+j*.19,s,.12,-.4+.8*j/17);add(wet,TL[8]+.9+j*.19,s,.07)
boom(TL[8]+.9+18*.19,.55);whoosh(TL[9]-.6,.35,1.2);boom(TL[9]+2.4,.3)
n=int(3.2*R);ir=rs.standard_normal((2,n))*np.exp(-np.arange(n)/R*2.1);M=2**int(np.ceil(np.log2(N+n)))
rev=np.stack([np.fft.irfft(np.fft.rfft(wet[c],M)*np.fft.rfft(filt(ir[c],180,3800),M),M)[:N] for c in(0,1)]);rev*=np.abs(wet).max()/np.abs(rev).max()*1.0
x=dry+wet*.55+rev*.8;tt=np.arange(N)/R;x*=np.clip(tt/.2,0,1)*np.clip((END-tt)/1.3,0,1);x=np.tanh(x/np.percentile(np.abs(x),99.7)*.85);x*=.89/np.abs(x).max()
w=wave.open('a.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(R);w.writeframes((x.T*32767).astype('<i2').tobytes());w.close()
