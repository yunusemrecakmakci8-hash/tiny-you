# /home/user/tts/v/bin/python voice.py  -> /tmp/voice.wav, tl.js
import numpy as np,soundfile as sf,json
from kokoro_onnx import Kokoro
D='/home/user/tts/';k=Kokoro(D+'kokoro-v1.0.int8.onnx',D+'voices-v1.0.bin')
L=[("This is the deepest place on Earth, and you just fell in.",.10),("Don't worry. Today, nothing can hurt you.",.15),("At first, you float. But the water squeezes your lungs, and you start to sink.",.18),("Two hundred meters. The sunlight fades.",.25),("One thousand meters. Total darkness.",.55),("Now you're as deep as the Titanic.",.45),("And here's the deepest fish ever filmed.",.40),("Finally, the bottom. Almost eleven kilometers down.",.35),("But you're not the first thing to land here.",.55),("Someone's plastic bag got here before you.",1.5)]
t=.12;o=[np.zeros(int(.12*24000))];T=[]
for s,g in L:
    a,sr=k.create(s,voice='am_michael',speed=1.14,lang='en-us');e=np.where(np.abs(a)>.01)[0];a=a[max(0,e[0]-400):e[-1]+900];d=len(a)/sr;w=s.split();c=[len(x)+2+(4 if x[-1] in'.,' else 0) for x in w];C=np.cumsum([0]+c)/sum(c)
    T.append(dict(s=round(t,3),e=round(t+d,3),w=[[x,round(t+d*C[i],3),round(t+d*C[i+1],3)] for i,x in enumerate(w)]));o+=[a,np.zeros(int(g*sr))];t+=d+int(g*sr)/sr
sf.write('/tmp/voice.wav',np.concatenate(o).astype('float32'),sr);open('tl.js','w').write('const VO='+json.dumps(T)+',END='+str(round(t,2))+';window.END=END;window.TL=VO.map(v=>v.s);')
print(round(t,2),[x['s'] for x in T])
