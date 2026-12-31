# bash build.sh CIKTI.mp4  (önce voice.py ve audio_s.py çalışmış olmalı)
cd "$(dirname "$0")"; for i in 0 1 2 3; do PRE=D SC=short.html OUT=/tmp node r.js seg $i 4 >/dev/null 2>&1 & done; wait
for i in 0 1 2 3; do echo "file '/tmp/Dseg$i.mp4'"; done > /tmp/Dl.txt
ffmpeg -y -loglevel error -f concat -safe 0 -i /tmp/Dl.txt -i /tmp/derin.wav -i /tmp/voice.wav -filter_complex "[2:a]aresample=44100,apad,asplit[v][k];[1:a]aresample=44100,volume=0.8[m];[m][k]sidechaincompress=threshold=0.03:ratio=6:attack=15:release=250[d];[d][v]amix=inputs=2:duration=first:normalize=0:weights=1 1.6,loudnorm=I=-14:TP=-1.5[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart "$1"
