import re,json
s=open('../deniz/audio.py').read();tl=open('tl.js').read()
END=float(re.search(r'END=([\d.]+)',tl)[1]);VO=json.loads(re.search(r'VO=(\[.*?\]),END',tl)[1]);S=[v['s'] for v in VO]
exec(re.sub(r"TL=\[[^\]]*\]","TL="+str(S),re.sub(r"END=[\d.]+","END=%s"%END,s[:s.index("ch=[")],count=1),count=1))
exec(s[s.index("def boom"):s.index("song(.5,")])
b=open('../roketler/audio_s.py').read();exec(b[b.index("tt=np.arange(int(1.0*R))/R"):b.index("q=.2;")])
F0=S[5]+.62;x=np.arange(int(END*R))/R
# deniz ve rüzgâr
add(dry,0,filt(rs.standard_normal(len(x)),150,900)*(.6+.4*np.sin(2*np.pi*.16*x)),.035)
# alçak pad, D minör
for m,g in((38,.07),(50,.045),(57,.032),(62,.022),(65,.018)):
    ph=2*np.pi*f(m)*x;add(wet,0,filt(sum(np.sin(h*ph+h)/h**1.4 for h in range(1,7)),40,1100)*(.6+.4*np.sin(2*np.pi*.11*x+m)),g,.4*np.sin(m))
# saat tiktağı: son dakikalar
t=S[1]
while t<F0-.1:
    add(dry,t,np.sin(2*np.pi*(2100 if int((t-S[1])*2)%2 else 1650)*tt[:1800])*np.exp(-130*tt[:1800]),.16 if t>S[3] else .07);t+=.5
# davul: ateşten sonra
t=F0;k=0
while t<S[8]-.1:
    add(dry,t,drum(52,7),.34);add(dry,t+.25,drum(85,16),.12);add(dry,t+.375,drum(85,16),.09);t+=.5;k+=1
def shot(q,g,p):
    add(dry,q,filt(rs.standard_normal(int(.5*R)),60,2600)*np.exp(-9*np.arange(int(.5*R))/R),.34*g,p);n=int(.9*R);add(dry,q+.3,filt(rs.standard_normal(n),35,600)*np.exp(-5*np.arange(n)/R),.55*g,-p*.5);boom(q+.3,.45*g)
for i in range(6):shot(.05+i*.55,.45,-.4+.2*(i%3))
q=F0;i=0
while q<S[8]-.3:shot(q,.95 if i<5 else .55,-.5+.3*(i%3));q+=.22 if i<5 else .55;i+=1
shot(S[6]+.65,.9,.1)
for m in(50,57,62):add(wet,S[4]+.02,mar(m),.16)
for m in(74,81):add(wet,S[3]+1.5,mar(m),.07)
# bitiş: çan ve sakin akor
for j,(d,m) in enumerate(((.1,62),(1.0,57),(2.0,53),(3.1,50),(S[10]-S[8]+.1,57),(S[10]-S[8]+1.2,50))):add(wet,S[8]+d,mar(m),.15,.3*np.sin(j))
rest=s[s.index("n=int(3.2*R)"):].replace("'a.wav'","'/tmp/savas.wav'");exec(rest)
