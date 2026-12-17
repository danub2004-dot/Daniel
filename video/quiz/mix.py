import numpy as np, json, subprocess, wave
SR=44100
tl=json.load(open('timeline.json')); T=tl['total']; N=int(T*SR)
def load(f):
    raw=subprocess.run(["ffmpeg","-v","error","-i",f,"-f","s16le","-ac","1","-ar",str(SR),"-"],capture_output=True).stdout
    return np.frombuffer(raw,np.int16).astype(np.float32)/32768
voice=np.zeros(N,np.float32)
for s in tl['segments']:
    a=load(f"audio/{s['id']}.mp3"); i=int(s['start']*SR); voice[i:i+len(a)]+=a[:N-i]
# --- synth beat, 100 bpm
bpm=112; beat=60/bpm; t=np.arange(N)/SR
music=np.zeros(N,np.float32)
def env(n,dec): return np.exp(-np.arange(n)/SR/dec)
def kick():
    n=int(.35*SR); tt=np.arange(n)/SR; f=50+90*np.exp(-tt*30)
    return np.sin(2*np.pi*np.cumsum(f)/SR)*env(n,.12)
def snare():
    n=int(.2*SR); return (np.random.randn(n)*.5+np.sin(2*np.pi*190*np.arange(n)/SR)*.4)*env(n,.06)
def hat():
    n=int(.05*SR); x=np.random.randn(n); x=np.diff(np.concatenate([[0],x])); return x*env(n,.012)*.25
def tone(freq,dur,dec,harm=(1,.5,.25)):
    n=int(dur*SR); tt=np.arange(n)/SR
    return sum(a*np.sin(2*np.pi*freq*(k+1)*tt) for k,a in enumerate(harm))*env(n,dec)
def put(buf,x,sec,g=1):
    i=int(sec*SR)
    if i>=N: return
    m=min(len(x),N-i); buf[i:i+m]+=x[:m]*g
K,S=kick(),snare()
# chord progression Am - F - C - G (accordion-like stabs, offbeat)
prog=[(220.0,[220,261.6,329.6]),(174.6,[174.6,220,261.6]),(130.8,[261.6,329.6,392]),(196.0,[196,246.9,293.7])]
start=0.0; end=T-0.5
nb=int((end-start)/beat)
for b in range(nb):
    s=start+b*beat; bar=b//4; root,ch=prog[bar%4]
    put(music,K,s,.9 if b%2==0 else .0)
    if b%4 in(1,3): put(music,S,s,.5)
    if b%4==3 and b%8==7: put(music,K,s+beat/2,.6)
    for h in range(2): put(music,hat(),s+h*beat/2,1)
    put(music,tone(root/2,beat*.9,.25,(1,.3)),s,.45)
    stab=sum(tone(f,.18,.07,(1,.6,.4,.2)) for f in ch)/3
    put(music,stab,s+beat/2,.22)
# fade
fade=np.ones(N); fi=int(1.5*SR); fade[-fi:]=np.linspace(1,0,fi); music*=fade
# sidechain-ish ducking under voice
envv=np.convolve(np.abs(voice),np.ones(2205)/2205,'same'); duck=1-0.55*np.clip(envv*12,0,1)
music*=duck
# quiz sfx
sfx=np.zeros(N,np.float32)
ding=(tone(1318.5,.5,.12,(1,.3))+np.concatenate([np.zeros(int(.07*SR)),tone(1760,.43,.12,(1,.3))]))*.35
segs=tl['segments']
for i,s in enumerate(segs):
    if s['id'].startswith('q'):
        qe=s['start']+s['dur']; ast=segs[i+1]['start']
        k=0;x=qe+0.1
        while x<ast-0.15:
            n=int(.04*SR);tk=np.random.randn(n)*env(n,.006)*.5+tone(2400 if k%2 else 1800,.04,.01,(1,))*.3
            put(sfx,tk,x,1);x+=0.25;k+=1
    if s['id'].startswith('a'):
        put(sfx,ding,s['start'],1)
        n=int(.5*SR);tt=np.arange(n)/SR;boom=np.sin(2*np.pi*np.cumsum(60+80*np.exp(-tt*25))/SR)*env(n,.18)*.6
        put(sfx,boom,s['start'],1)
    if s['id'].startswith('q') or s['id']=='outro':
        n=int(.4*SR); w=np.random.randn(n)*np.sin(np.linspace(0,np.pi,n))**2*.14
        w=np.convolve(w,np.ones(8)/8,'same'); put(sfx,w,max(0,s['start']-0.25),1)
mixd=voice*1.0+music*0.32+sfx
mixd/=max(1,np.abs(mixd).max()/0.95)
with wave.open('mix.wav','wb') as w:
    w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((mixd*32767).astype(np.int16).tobytes())
print('ok',T)
