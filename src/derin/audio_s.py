import re,json
s=open('../deniz/audio.py').read();tl=open('tl.js').read()
END=float(re.search(r'END=([\d.]+)',tl)[1]);VO=json.loads(re.search(r'VO=(\[.*?\]),END',tl)[1]);S=[v['s'] for v in VO]
exec(re.sub(r"TL=\[[^\]]*\]","TL="+str(S),re.sub(r"END=[\d.]+","END=%s"%END,s[:s.index("ch=[")],count=1),count=1))
exec(s[s.index("def boom"):s.index("song(.5,")])
b=open('../roketler/audio_s.py').read();exec(b[b.index("tt=np.arange(int(1.0*R))/R"):b.index("q=.2;")]);exec(b[b.index("def roarS"):b.index("boom(.05,.55)")]);exec(b[b.index("def rise"):b.index("def roar(t")])
LAND=S[7]+1.35;x=np.arange(int(END*R))/R;u=np.clip((x-1)/(LAND-1),0,1)
# alçalan pad
for m,g in((50,.05),(53,.035),(57,.03),(38,.07)):
    w=f(m)*2**(-u*5/12);ph=2*np.pi*np.cumsum(w)/R;add(wet,0,filt(sum(np.sin(h*ph+h)/h**1.4 for h in range(1,7)),30,900)*(.55+.45*np.sin(2*np.pi*.13*x+m)),g,.4*np.sin(m))
n=filt(rs.standard_normal(len(x)),40,420);add(dry,0,n*(.3+1.1*u)*(x<LAND+.3),.22)
# nabız: derine indikçe hızlanır
t=S[2];k=0
while t<LAND-.1:
    p=(t-S[2])/(LAND-S[2]);add(dry,t,lo,.20+.22*p);add(dry,t+.14,lo,.10+.12*p);
    add(wet,t+.4,mar(74-int(p*4)*2),.035,.5*np.sin(k));t+=.92-.45*p;k+=1
whoosh(.1,.35,.8);boom(.95,.9);sp0=filt(rs.standard_normal(int(.9*R)),300,5000)*np.exp(-4*np.arange(int(.9*R))/R);add(dry,.95,sp0,.55);add(wet,.95,sp0,.3)
for i in range(26):add(dry,1.0+rs.random()*3.2,np.sin(2*np.pi*(380+900*rs.random())*tt[:3500]*(1+tt[:3500]*3))*np.exp(-45*tt[:3500]),.07,rs.random()-.5)
for q in(88,95):add(dry,S[1]+.5,mar(q),.10)
for i in(3,4,5,6):add(wet,S[i]+.1,np.sin(2*np.pi*1150*tt)*np.exp(-5*tt),.10);boom(S[i],.35)
rise(S[4]+1.0,.9,240,900,.12);boom(S[4]+2.05,.7);roarS(S[4]+1.75,.6,.13);[add(dry,S[4]+2.1,mar(q),.12) for q in(84,91)]
boom(LAND,1.0);tk=[w for w in VO[9]['w'] if w[0]=='plastic'][0][1];boom(tk,.55);[add(dry,tk+.03,mar(q),.10) for q in(55,56,62)]
rest=s[s.index("n=int(3.2*R)"):].replace("'a.wav'","'/tmp/derin.wav'");exec(rest)
