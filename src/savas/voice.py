# /home/user/tts/v/bin/python voice.py  -> /tmp/voice.wav, tl.js
import numpy as np,soundfile as sf,json
from kokoro_onnx import Kokoro
D='/home/user/tts/';k=Kokoro(D+'kokoro-v1.0.int8.onnx',D+'voices-v1.0.bin')
L=[("This is the shortest war in history. About thirty eight minutes.",.2),("Zanzibar, eighteen ninety six. A prince takes the throne.",.18),("But Britain wants someone else.",.15),("Its warships give him until nine A M.",.25),("Nine o'clock. He doesn't move.",.35),("Nine oh two. They open fire.",.7),("The royal yacht fires back, and sinks.",.3),("The prince escapes to the German consulate.",.2),("By nine forty, it's over.",.4),("But around five hundred people were killed or wounded.",.35),("All before ten in the morning.",1.2)]
M=[("thirty eight","38"),("eighteen ninety six.","1896."),("nine A M.","9 AM."),("Nine o'clock.","9:00."),("Nine oh two.","9:02."),("nine forty,","9:40,"),("five hundred","500")]
def mg(w):
    for p,q in M:
        k=p.split()
        for i in range(len(w)-len(k)+1):
            if [x[0] for x in w[i:i+len(k)]]==k: w=w[:i]+[[q,w[i][1],w[i+len(k)-1][2]]]+w[i+len(k):];break
    return w
t=.12;o=[np.zeros(int(.12*24000))];T=[]
for s,g in L:
    a,sr=k.create(s,voice='am_michael',speed=1.14,lang='en-us');e=np.where(np.abs(a)>.01)[0];a=a[max(0,e[0]-400):e[-1]+900];d=len(a)/sr;w=s.split();c=[len(x)+2+(4 if x[-1] in'.,' else 0) for x in w];C=np.cumsum([0]+c)/sum(c)
    T.append(dict(s=round(t,3),e=round(t+d,3),w=[[x,round(t+d*C[i],3),round(t+d*C[i+1],3)] for i,x in enumerate(w)]));o+=[a,np.zeros(int(g*sr))];t+=d+int(g*sr)/sr
for v in T:v['w']=mg(v['w'])
sf.write('/tmp/voice.wav',np.concatenate(o).astype('float32'),sr);open('tl.js','w').write('const VO='+json.dumps(T)+',END='+str(round(t,2))+';window.END=END;window.TL=VO.map(v=>v.s);')
print(round(t,2),[x['s'] for x in T])
