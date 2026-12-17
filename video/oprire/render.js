const {chromium}=require('playwright');const fs=require('fs');const {spawn}=require('child_process');
(async()=>{
 const tl=JSON.parse(fs.readFileSync('timeline.json'));
 const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
 p.on('pageerror',e=>console.error('ERR',e.message));
 await p.goto('file://'+process.cwd()+'/anim.html');await p.evaluate(t=>setup(t),tl);
 await p.evaluate(()=>document.fonts.ready);
 const mode=process.argv[2];
 if(mode==='preview'){
   const ts=process.argv.slice(3).map(Number);
   for(const t of ts){await p.evaluate(t=>draw(t),t);const d=await p.evaluate(()=>document.getElementById('c').toDataURL('image/jpeg',.85));
     fs.writeFileSync(`prev_${t}.jpg`,Buffer.from(d.split(',')[1],'base64'));}
 } else {
   const fps=30,n=Math.round(tl.total*fps);
   const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate',String(fps),'-c:v','mjpeg','-i','-','-i','mix.wav','-c:v','libx264','-preset','medium','-crf','19','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart','out.mp4'],{stdio:['pipe','inherit','inherit']});
   for(let i=0;i<n;i++){await p.evaluate(t=>draw(t),i/fps);const d=await p.evaluate(()=>document.getElementById('c').toDataURL('image/jpeg',.93));
     if(!ff.stdin.write(Buffer.from(d.split(',')[1],'base64')))await new Promise(r=>ff.stdin.once('drain',r));
     if(i%300==0)console.log(i,'/',n);}
   ff.stdin.end();await new Promise(r=>ff.on('close',r));
 }
 await b.close();
})();
