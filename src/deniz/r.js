const {chromium}=require('playwright'),{spawn}=require('child_process'),fs=require('fs');
(async()=>{const m=process.argv[2];const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1920}});p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('file://'+process.cwd()+'/'+(process.env.SC||'scene.html')+'');
await p.evaluate(async()=>{for(const w of [600,800,900])await document.fonts.load(w+' 40px M')});
const END=await p.evaluate(()=>window.END);if(m=='info'){console.log(await p.evaluate(()=>window.TL))}
if(m=='still'){for(const t of process.argv.slice(3)){const d=await p.evaluate(t=>{frame(t);return c.toDataURL('image/jpeg',.9)},+t);fs.writeFileSync('/tmp/claude-0/s/014585630089/scratchpad/vid/s_'+t+'.jpg',Buffer.from(d.split(',')[1],'base64'))}console.log(await p.evaluate(()=>window.TL))}
if(m=='seg'){const [i,n]=[+process.argv[3],+process.argv[4]],F=Math.floor(END*30),a=Math.floor(F*i/n),z=Math.floor(F*(i+1)/n);const f=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-crf','17','-preset','medium','-pix_fmt','yuv420p','-threads','2',`/tmp/claude-0/s/014585630089/scratchpad/vid/${process.env.PRE||''}seg${i}.mp4`]);f.stderr.pipe(process.stderr);
for(let k=a;k<z;k++){const d=await p.evaluate(t=>{frame(t);return c.toDataURL('image/jpeg',.95)},k/30);if(!f.stdin.write(Buffer.from(d.split(',')[1],'base64')))await new Promise(r=>f.stdin.once('drain',r))}f.stdin.end();await new Promise(r=>f.on('close',r))}
if(m=='thumb'){const d=await p.evaluate(()=>{thumb();return c.toDataURL('image/jpeg',.92)});fs.writeFileSync('/home/user/dinozor-kapak.jpg',Buffer.from(d.split(',')[1],'base64'))}
await b.close()})()
