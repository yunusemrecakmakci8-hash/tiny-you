import re
s=open('../deniz/audio.py').read()
head=s[:s.index("ch=[")].replace("END=57.1","END=27.6").replace("TL=[4.6,8.2,13.1,18,22.9,27.8,32.7,37.9,44.1,50.7,57.1]","TL=[2.3, 4.7, 7.2, 9.6, 12.0, 14.4, 16.8, 19.6, 23.1, 25.6, 27.6]")
exec(head)
fx=s[s.index("def boom"):s.index("song(.5,")];exec(fx)
ch=[(36,[60,64,67,72]),(36,[60,64,67,72]),(33,[57,60,64,69]),(41,[60,65,69,72]),(43,[59,62,67,74]),(36,[60,64,67,76]),(33,[57,64,69,72]),(41,[60,65,69,77]),(43,[62,67,71,74]),(38,[62,65,69,74]),(36,[60,64,67,72])]
seg=[0]+TL;ty={}
for k in range(11):
    a,b=seg[k],seg[k+1];d=b-a+.8;n=int(d*R);t=np.arange(n)/R;env=np.clip(t/.2,0,1)*np.clip((d-t)/1.0,0,1);bass,no=ch[k];lev=.5+.03*k;pad=np.zeros(n)
    for m in no:
        for det in(-.07,.07):
            w=f(m-12+det);ph=rs.random()*6
            for h in range(1,7):pad+=np.sin(2*np.pi*w*h*t+ph*h)/h**1.6*.06
    pad=filt(pad,110,900+80*k)*env*(1+.12*np.sin(2*np.pi*.4*t));add(wet,a,pad,.5*lev,-.25);add(wet,a+.012,pad,.5*lev,.25)
    add(dry,a,(np.sin(2*np.pi*f(bass)*t)+.4*np.sin(4*np.pi*f(bass)*t)+.15*np.sin(6*np.pi*f(bass)*t))*env,.11*lev)
tt=np.arange(int(1.0*R))/R
def mar(m):w=f(m);return (np.sin(2*np.pi*w*tt)+.35*np.sin(2*np.pi*w*3.9*tt)*np.exp(-22*tt))*np.exp(-6.5*tt)*np.clip(tt/.003,0,1)
def drum(w0,dc):return np.sin(2*np.pi*(w0*tt+w0*.9*(1-np.exp(-26*tt))/26))*np.exp(-dc*tt)+filt(rs.standard_normal(len(tt)),150,900)*np.exp(-40*tt)*.5
lo,mi,hi=drum(52,6),drum(92,9),drum(150,14);sh=filt(rs.standard_normal(len(tt)),4500,9500)*np.exp(-38*tt)
q=.2;pat=[0,1,2,3,0,1,2,3,1,2,3,2,1,2,3,3]
j=0;T0=2.3
while T0+j*q<23.05:
    t=T0+j*q;k=max(i for i in range(11) if seg[i]<=t+.01);b=j%16;m=ch[k][1][pat[b]]
    if (j*5)%8<5:add(wet,t,mar(m+(12 if b in(3,11) and k>4 else 0)),.055,.5*np.sin(j*1.7));add(dry,t,mar(m),.040,.5*np.sin(j*1.7))
    v=.6+.05*min(k,8)
    if 1: # rex kukremesinde sus
        if b in(0,6,8):add(dry,t,lo,.30*v);add(wet,t,lo,.06)
        if k>=2 and b in(4,12,14):add(dry,t,mi,.17*v,-.3);add(wet,t,mi,.05)
        if k>=4 and b in(3,7,10,15):add(dry,t,hi,.07*v,.35);add(wet,t,hi,.04)
        if k>=1:add(dry,t,sh,.022 if b%2 else .012,.4)
    j+=1
def roarS(t,d,g):
    n=int(d*R);u=np.arange(n)/n;x=np.arange(n)/R;w=np.interp(u,[0,.15,.5,1],[70,118,92,44])*(1+.05*filt(rs.standard_normal(n),0,14)/.02*.02);ph=2*np.pi*np.cumsum(w)/R
    tone=sum(np.sin(h*ph+h)/h**.75 for h in range(1,14));am=.62+.38*np.sin(2*np.pi*np.cumsum(np.interp(u,[0,1],[34,21]))/R);ns=filt(rs.standard_normal(n),180,1500)*2.4+filt(rs.standard_normal(n),1500,3800)*.8
    s=np.tanh((tone*.5+ns)*am*1.3)*np.clip(u/.07,0,1)*np.clip((1-u)/.45,0,1)**1.2;s=filt(s,45,3600);add(dry,t,s,g);add(wet,t,s,g*.6)
boom(.05,.55);whoosh(.3,.3,1.0);boom(2.3,.5)
def rise(t,d,f0,f1,g):
    n=int(d*R);u=np.arange(n)/n;ph=2*np.pi*np.cumsum(f0*(f1/f0)**u)/R;add(wet,t,(np.sin(ph)+.3*np.sin(2*ph))*np.sin(np.pi*u)**.6*.5,g)
for i,t in enumerate(TL[:8]):
    if i:whoosh(t,.30,.6);rise(t+.2,.65,180+20*i,420+70*i,.07)
    boom(t+(.8 if i else .4),.28+.045*i)
m=TL[8];n=int(2.5*R);u=np.arange(n)/n;wind=filt(rs.standard_normal(n),250,2600)*(u**1.6)*1.5;add(dry,m,wind,.45);rise(m,2.5,1300,95,.13);boom(m+2.5,1.1);add(dry,m+2.5,lo,.6)
for i in range(6):add(dry,m+2.65+i*.09,mar([60,64,67,72,76,79][i]),.13,0)
rest=s[s.index("n=int(3.2*R)"):].replace("'a.wav'","'/tmp/tower.wav'");exec(rest)
