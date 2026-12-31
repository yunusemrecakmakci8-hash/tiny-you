import re
s=open('../deniz/audio.py').read()
head=re.sub(r"TL=\[[^\]]*\]","TL=[1.7, 3.8, 5.9, 8.0, 10.1, 12.2, 14.3, 19.3]",re.sub(r"END=[\d.]+","END=19.3",s[:s.index("ch=[")],1),1)
exec(head)
fx=s[s.index("def boom"):s.index("song(.5,")];exec(fx)
END=19.3;TL=[1.7, 3.8, 5.9, 8.0, 10.1, 12.2, 14.3, 19.3]
tt=np.arange(int(1.0*R))/R
def mar(m):w=f(m);return (np.sin(2*np.pi*w*tt)+.35*np.sin(2*np.pi*w*3.9*tt)*np.exp(-22*tt))*np.exp(-6.5*tt)*np.clip(tt/.003,0,1)
def drum(w0,dc):return np.sin(2*np.pi*(w0*tt+w0*.9*(1-np.exp(-26*tt))/26))*np.exp(-dc*tt)+filt(rs.standard_normal(len(tt)),150,900)*np.exp(-40*tt)*.5
lo,mi,hi=drum(52,6),drum(92,9),drum(150,14);sh=filt(rs.standard_normal(len(tt)),4500,9500)*np.exp(-38*tt)
def roarS(t,d,g):
    n=int(d*R);u=np.arange(n)/n;x=np.arange(n)/R;w=np.interp(u,[0,.15,.5,1],[70,118,92,44])*(1+.05*filt(rs.standard_normal(n),0,14)/.02*.02);ph=2*np.pi*np.cumsum(w)/R
    tone=sum(np.sin(h*ph+h)/h**.75 for h in range(1,14));am=.62+.38*np.sin(2*np.pi*np.cumsum(np.interp(u,[0,1],[34,21]))/R);ns=filt(rs.standard_normal(n),180,1500)*2.4+filt(rs.standard_normal(n),1500,3800)*.8
    s=np.tanh((tone*.5+ns)*am*1.3)*np.clip(u/.07,0,1)*np.clip((1-u)/.45,0,1)**1.2;s=filt(s,45,3600);add(dry,t,s,g);add(wet,t,s,g*.6)
def rise(t,d,f0,f1,g):
    n=int(d*R);u=np.arange(n)/n;ph=2*np.pi*np.cumsum(f0*(f1/f0)**u)/R;add(wet,t,(np.sin(ph)+.3*np.sin(2*ph))*np.sin(np.pi*u)**.6*.5,g)

# koşu ritmi: 171 bpm, sekizlik bas + kaçış melodisi
q=60/171/2;NB=int(END/q);roots=[38,38,41,36,38,38,43,45];j=0
def saw(m,d,cut):
    n=int(d*R);x=np.arange(n)/R;w=f(m);y=sum(np.sin(2*np.pi*w*h*x)/h for h in range(1,14));return filt(y,40,cut)*np.clip(x/.004,0,1)*np.exp(-5*x)*np.clip((d-x)/.02,0,1)
mel=[0,None,3,5,None,7,5,3,0,None,3,7,None,10,7,5]
for j in range(NB):
    t=j*q;b=j%16;r=roots[(j//16)%8];rex=t<TL[0] or t>=TL[6];i=max([k for k in range(7) if TL[k]<=t] or [0])
    if t>END-.05:break
    lv=1.0 if not rex else 1.15
    add(dry,t,saw(r+(12 if b%4==2 else 0),q*1.1,700+90*i),.13*lv)
    if b%4==0:add(dry,t,lo,.34*lv)
    if b%8==4:add(dry,t,mi,.26);add(wet,t,sh,.05)
    add(dry,t,sh,.03 if b%2 else .016,.35 if b%2 else -.35)
    if mel[b] is not None and not rex:add(dry,t,mar(r+36+mel[b]),.055,.4*np.sin(j));add(wet,t,mar(r+36+mel[b]),.04,-.4*np.sin(j))
    if rex and b%2==0:add(dry,t,hi,.10,.3*np.sin(j))
def ding(t):
    for k,m in enumerate([72,76,79,84]):add(dry,t+k*.055,mar(m),.15,-.3+k*.2)
def buzz(t):
    n=int(.42*R);x=np.arange(n)/R
    for m in(46,47):add(dry,t,filt(np.sign(np.sin(2*np.pi*f(m)*x)),80,1400)*np.clip((.42-x)/.1,0,1),.13)
    boom(t-.02,.5)
roarS(0,1.3,.30);boom(.02,.5)
ok=[1,1,1,0,0,0]
for i,t in enumerate(TL[:6]):
    whoosh(t,.30,.4);(ding if ok[i] else buzz)(t+1.18)
m=TL[6];boom(m,.8);roarS(m+.05,1.6,.36);rise(m+1.2,1.1,220,880,.10);ding(m+2.35);whoosh(m+2.4,.3,.6);ding(m+3.35);roarS(END-.9,.95,.22)
rest=s[s.index("n=int(3.2*R)"):].replace("'a.wav'","'/tmp/run.wav'");exec(rest)
