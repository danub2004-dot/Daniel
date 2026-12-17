const {chromium}=require('playwright');const fs=require('fs');const http=require('http');const path=require('path');const {spawn}=require('child_process');
const root=process.cwd();
const srv=http.createServer((q,r)=>{let f=q.url.split('?')[0];f=f==='/three.module.js'?path.join(root,'node_modules/three/build/three.module.js'):path.join(root,f);
  if(!fs.existsSync(f)){r.writeHead(404);return r.end();}r.writeHead(200,{'Content-Type':f.endsWith('.js')?'text/javascript':'text/html'});fs.createReadStream(f).pipe(r);}).listen(0,'127.0.0.1');
(async()=>{
 await new Promise(r=>srv.listening?r():srv.once('listening',r));const port=srv.address().port;const tl=JSON.parse(fs.readFileSync('timeline.json'));
 const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
 p.on('pageerror',e=>console.error('ERR',e.message));p.on('console',m=>{if(m.type()==='error')console.error('CONSOLE',m.text())});
 await p.goto(`http://127.0.0.1:${port}/anim.html`);await p.waitForFunction(()=>window.loaded);await p.evaluate(t=>setup(t),tl);await p.evaluate(()=>document.fonts.ready);
 const grab=async(t,q)=>{await p.evaluate(t=>draw(t),t);const d=await p.evaluate(q=>document.getElementById('out').toDataURL('image/jpeg',q),q);return Buffer.from(d.split(',')[1],'base64');};
 if(process.argv[2]==='preview'){for(const t of process.argv.slice(3).map(Number)){const t0=Date.now();fs.writeFileSync(`prev_${t}.jpg`,await grab(t,.85));console.log(t,Date.now()-t0,'ms');}}
 else{const fps=30,n=Math.round(tl.total*fps);const t0=Date.now();
   const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate',String(fps),'-c:v','mjpeg','-i','-','-i','mix.wav','-c:v','libx264','-preset','medium','-crf','19','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart','out.mp4'],{stdio:['pipe','inherit','inherit']});
   for(let i=0;i<n;i++){const buf=await grab(i/fps,.93);if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));if(i%150==0)console.log(i,'/',n,((Date.now()-t0)/1000).toFixed(0)+'s');}
   ff.stdin.end();await new Promise(r=>ff.on('close',r));}
 await b.close();srv.close();
})();
