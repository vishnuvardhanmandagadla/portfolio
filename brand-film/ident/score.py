"""Film score for the Eclipse film (variant d of film3.js), synthesised. python score.py out.wav [gain dB]
Grid 0.65 s: cuts 3.1 / 7.0 / 9.6 / 12.2, totality 17.4. D minor resolves to D major at totality."""
import numpy as np,wave,sys
from scipy.signal import butter,sosfilt,fftconvolve
SR=48000; DUR=22.8; BT=.65; T=17.4; n=int(SR*DUR); t=np.arange(n)/SR; rng=np.random.default_rng(9)
S=lambda a,b,x:(lambda u:u*u*u*(u*(u*6-15)+10))(np.clip((x-a)/(b-a),0,1)); noise=lambda m=n:rng.normal(0,1,m); nm=lambda x:x/(np.abs(x).max()+1e-9)
bp=lambda x,lo,hi:sosfilt(butter(2,[lo/(SR/2),hi/(SR/2)],"band",output="sos"),x); lp=lambda x,f:sosfilt(butter(2,f/(SR/2),"low",output="sos"),x); hp=lambda x,f:sosfilt(butter(2,f/(SR/2),"high",output="sos"),x)
B=np.zeros((2,n)); W=np.zeros((2,n))
def put(x,g=1.,pan=0.,wet=.3,at=0):
    a=max(0,int(at*SR)); x=x[:n-a]; p=np.clip(np.broadcast_to(np.asarray(pan,float),x.shape) if np.ndim(pan)==0 else pan[:len(x)],-1,1); L=np.stack([x*g*np.cos((p+1)*np.pi/4),x*g*np.sin((p+1)*np.pi/4)]); B[:,a:a+len(x)]+=L; W[:,a:a+len(x)]+=L*wet
# ── ensembles from wavetables: each player is slightly out of tune, late and drifting
TB=4096; th=np.arange(TB+1)/TB*2*np.pi
def table(f,fc,kind):
    H=np.arange(1,max(2,int(min(12000,SR/2.3)/f))); a=1/H/(1+(H*f/fc)**4)**.5
    if kind=="choir": q=H*f; a=(1/H**.6)*(np.exp(-((q-640)/190)**2)+.55*np.exp(-((q-1080)/220)**2)+.16*np.exp(-((q-2700)/420)**2)+.22*np.exp(-((q-260)/200)**2))
    if kind=="brass": a=a*(1+1.2*np.exp(-((H*f-520)/380)**2))
    x=sum(A*np.sin(h*th+(h*h*.7 if kind=="choir" else 0)) for h,A in zip(H,a)); return x
def ens(f,a,b,g,env,dark=300,bright=1800,voices=6,kind="str",spread=.7,wet=.45,vib=.0035):
    m=int((b-a)*SR); m=min(m,n-int(a*SR)); u=np.arange(m)/SR; e=env(u,b-a); T0,T1=table(f,dark,kind),table(f,bright,kind); ref=np.sqrt((table(f,900,"str")**2).mean())
    for v in range(voices):
        d=2**((rng.normal(0,7))/1200); ph=np.cumsum(f*d*(1+vib*np.sin(2*np.pi*(4.7+rng.random()*.9)*u+rng.random()*6)*np.clip(u/.6,0,1)+.0012*np.sin(2*np.pi*.6*u+v)))/SR+rng.random(); k=(ph%1)*TB
        i=k.astype(int); fr=k-i; x0=T0[i]*(1-fr)+T0[i+1]*fr; x1=T1[i]*(1-fr)+T1[i+1]*fr; put((x0*(1-e)+x1*e)*e/ref/voices**.5,g,(v/(voices-1)*2-1)*spread if voices>1 else 0,wet,a)
sw=lambda at,rl,pk=1:(lambda u,D:S(0,at,u)*(1-S(D-rl,D,u))*pk); fall=lambda at,k:(lambda u,D:np.clip(u/at,0,1)*np.exp(-u*k)*(1-S(D-.3,D,u)))
N=lambda s:440*2**((dict(C=-9,D=-7,E=-5,F=-4,G=-2,A=0,B=2)[s[0]]+(s.count("#")-s.count("b"))+(int(s[-1])-4)*12)/12)
# ── drums and hits
def taiko(c,g,f=52,pan=0.,k=5.5):
    m=int(1.6*SR); u=np.arange(m)/SR; x=np.sin(2*np.pi*(f*u+f*1.1*(1-np.exp(-u*26))/26))*np.exp(-u*k)+.5*np.sin(2*np.pi*(f*1.59*u))*np.exp(-u*k*1.9)+nm(lp(noise(m),900))*np.exp(-u*38)*.55+nm(bp(noise(m),1200,4200))*np.exp(-u*110)*.22; put(np.tanh(x*1.5)*(1-np.exp(-u*900)),g,pan,.5,c)
def boom(c,g,f0=34,k=1.2,drop=60):
    m=int(5*SR); u=np.arange(m)/SR; x=(np.sin(2*np.pi*(f0*u+drop*(1-np.exp(-u*10))/10))+.35*np.sin(2*np.pi*(2*f0*u+drop*(1-np.exp(-u*10))/10)))*np.exp(-u*k)*(1-np.exp(-u*70)); put(x,g,0,.12,c); put(nm(lp(noise(m),320)*np.exp(-u*3.2)),g*.40,0,.7,c)
def braam(c,notes,g,L=3.2,k=.75):
    for f in notes: ens(N(f),c,c+L,g,fall(.05,k),170,2600,5,"brass",.55,.5,.001)
def swell(c,L,g,lo=900,hi=8000): m=int(L*SR); u=np.arange(m)/SR/L; put(nm(bp(noise(m),lo,hi))*u**3.2*(1-S(.985,1,u)),g,.3*np.sin(u*5),.55,c-L)
def cym(c,g,k=1.1): m=int(4.5*SR); u=np.arange(m)/SR; put(nm(hp(noise(m),4200))*np.exp(-u*k)*(1-np.exp(-u*30)),g,.2,.6,c)
def by(c,v,off,pan,g,low=330):
    d=np.sqrt((v*(t-c))**2+off**2); amp=1/(1+(d/3.4)**1.6); dop=1/(1+(v*v*(t-c)/d)/85.); ph=2*np.pi*np.cumsum(dop)/SR; body=sum(np.sin(ph*f+rng.random()*6)*a for f,a in((47,1),(71,.7),(98,.45),(196,.14)))
    put(nm((nm(lp(noise(),low))*1.9+nm(bp(noise(),350,3000))*.5*np.clip(dop,.6,1.4)+body*.32)*amp),g,np.clip(pan+(t-c)*pan,-.9,.9),.35)
# ── 1. in the clouds: wind, a held low D, three aircraft tear past
wind=(1-S(11.6,13.4,t))*S(0,.5,t); put(nm(bp(noise(),120,650))*wind*(.6+.4*np.sin(t*1.7)),.11,-.5); put(nm(bp(noise(),140,800))*wind*(.6+.4*np.sin(t*1.3+2)),.11,.5); put(nm(lp(noise(),120))*wind,.22,0,.1)
for f,g in(("D1",.10),("D2",.09),("A2",.05)): ens(N(f),0,3.3,g,sw(1.1,.5),120,520,5)
swell(1.27,1.2,.12,300,3500); by(1.27,17,1.0,0.,.80,420); by(1.43,17,2.4,.75,.52); by(1.43,17,2.4,-.75,.52); boom(1.29,.62,36,2.1); 
for f in("D5","Eb5"): ens(N(f),1.5,3.15,.011,sw(1.5,.08),700,4200,6,"str",.9,.7)
swell(3.1,1.1,.20)
# ── 2. the sun
braam(3.1,["D1","D2","A2","D3","F3"],.115,3.9,.62); boom(3.1,.75); taiko(3.1,.55,46); cym(3.1,.05)
for ch,a,b in((["D2","A2","F3","A3","D4"],3.1,5.2),(["Bb1","Bb2","F3","Bb3","D4"],5.05,7.0)):
    for f in ch: ens(N(f),a,b,.030,sw(.7,.25),260,1500,6)
for f,a,b in(("A4",3.75,5.15),("F4",5.05,6.4),("E4",6.35,7.0)): ens(N(f),a,b,.030,sw(.35,.25),500,3000,7,"str",.8,.6)
braam(5.05,["Bb1","F2","Bb2"],.085,2.0,1.1); taiko(5.05,.5,44); taiko(4.725,.24,60,-.4); taiko(6.35,.30,60,.4); taiko(6.675,.36,56,-.3); by(4.6,4.5,3.2,0.,.26,200); by(6.95,16,1.0,-.2,.62,420); swell(7.0,1.3,.24)
# ── 3. the chase: low strings drive in quavers, drums build, a line climbs above
pat=["D2","D3","F2","D3","A2","D3","F2","E2"]; roots={0:0,1:-4,2:3,3:-2}   # Dm Bb F C
for q in range(16):
    c=7.0+q*BT/2; tr=2**(roots[q//4]/12); g=.075+.004*q; f=N(pat[q%8])*(tr if q%8 not in(1,3,5) else tr); ens(f,c,c+.34,g*(1.25 if q%2==0 else .9),fall(.012,9),260,2600,5,"str",.5,.25); ens(f*2,c,c+.30,g*.42,fall(.01,11),400,3800,4,"str",.8,.3)
    taiko(c,(.50 if q%4==0 else .16 if q%2 else .28)*(1+.02*q),50 if q%4==0 else 66,[0,-.5,.45,.2][q%4],6 if q%4==0 else 10)
for ch,k in((["D2","A2","D3","F3"],0),(["Bb1","F2","Bb2","D3"],1),(["F2","C3","F3","A3"],2),(["C2","G2","C3","E3"],3)):
    for f in ch: ens(N(f),7.0+k*1.3,7.0+k*1.3+1.42,.030+.004*k,sw(.12,.15),300,1700+300*k,6)
    braam(7.0+k*1.3,[ch[0]],.075+.012*k,1.5,1.9)
for f,k in(("A4",0),("Bb4",1),("C5",2),("E5",3)): ens(N(f),7.0+k*1.3,7.0+k*1.3+1.4,.034+.004*k,sw(.16,.14),700,3600,8,"str",.85,.6)
boom(7.0,.62,36,2.); boom(9.6,.55,38,2.); cym(9.6,.05,1.6); by(9.9,15,2.,.5,.36); by(11.7,14,1.8,-.6,.34); swell(12.2,1.6,.26)
for j,c in enumerate((11.55,11.71,11.875,12.04)): taiko(c,.26+.07*j,60-2*j,(-1)**j*.4,9)
# ── 4. underneath, looking up: the drive falls away, voices, a slow heart
boom(12.2,.62,33,1.5); taiko(12.2,.5,44); fade=lambda a,b:sw(.9,.8)
for ch,a,b in((["G1","D2","G2","Bb2"],12.2,14.4),(["A1","E2","A2","D3"],14.15,16.95)):
    for f in ch: ens(N(f),a,b,.036,sw(.7,.7),200,900,6)
for f,a,b,g in(("D4",12.2,14.4,.030),("Bb3",12.2,14.4,.026),("G4",12.85,14.4,.024),("D4",14.15,16.95,.034),("A3",14.15,16.95,.030),("E4",14.8,16.95,.030),("A4",15.45,16.95,.034)): ens(N(f),a,b,g,sw(.9,.55),400,1500,8,"choir",.9,.9,.005)
for k in range(1,7): c=12.2+k*BT; taiko(c,.20 if k%2 else .27,42,0,7); taiko(c+.17,.10,42,0,9)
up=np.cumsum(110*2**(S(13.2,16.9,t)*1.0))/SR*2*np.pi; put((np.sin(up)+.6*np.sin(up*1.5)+.4*np.sin(up*2))*S(13.4,16.7,t)**1.5*(1-S(16.78,16.95,t)),.045,0,.6); swell(16.92,2.2,.16,600,6000)
def bell(c,f,g,pan=0.,dec=1.2):
    m=int(6*SR); u=np.arange(m)/SR; x=sum(np.sin(2*np.pi*f*q*u+i*.7)*np.exp(-u*dec*d)*a for i,(q,a,d) in enumerate(((1,1,1),(1.003,.5,1),(2,.34,1.7),(3.01,.14,2.6),(4.17,.07,4.2),(5.43,.035,6)))); put(x*.5*(1-np.exp(-u*220)),g,pan,.95,c)
bell(16.50,N("D4"),.13,-.35); bell(16.92,N("A4"),.14,.35)
u_=t-(T-.42); put(nm(bp(noise(),900,7000))*np.where((u_>0)&(t<T),np.clip(u_/.42,0,1)**3,0),.06,0,.2)   # half a breath
# ── 5. totality
boom(T,1.0,36.71,.85,70); taiko(T,.75,40,0,3.2); taiko(T+.012,.4,55,-.4,5); cym(T,.085,.8)
braam(T,["D1","D2","A2","D3"],.12,5.3,.50)
hold=lambda u,D:S(0,.45,u)*(.72+.28*S(.8,2.6,u))*np.exp(-np.maximum(u-2.6,0)*.55)*(1-S(D-1.2,D,u))
for f,g in(("D2",.050),("A2",.044),("D3",.040),("F#3",.036),("A3",.034),("D4",.030)): ens(N(f),T,DUR,g,hold,350,2300,7,"str",.85,.7)
for f,g in(("D4",.040),("F#4",.038),("A4",.036),("D5",.022)): ens(N(f),T+.05,DUR,g,hold,400,1500,9,"choir",.95,1.,.005)
for f,a,b in(("A4",T,T+1.35),("D5",T+1.3,T+2.65),("F#5",T+2.6,DUR)): ens(N(f),a,b,.036,sw(.22,.3 if b<DUR else 1.8),700,3400,9,"str",.9,.8)
bell(T,N("F#5"),.15,0,.9); bell(T,N("D4"),.18,0,.7); bell(T+1.3,N("D5"),.10,-.3); bell(T+2.6,N("A5"),.09,.3)
for i,f in enumerate(("D6","F#6","A6","D7","E7","F#7","A7")): bell(T+1.2+i*.15,N(f),.022/(1+i*.15),-.7+i*.23,2.4)
m=int(3.2*SR); q=np.arange(m)/m; put(nm(bp(noise(m),500,6500))*np.sin(np.pi*q**.6)**2,.075,np.zeros(m),.8,T+.9) if False else put(nm(bp(noise(m),500,6500))*np.sin(np.pi*q**.6)**2,.075,0.,.8,T+.9)
# ── hall, glue, ceiling
m=int(SR*4.2); k=np.arange(m)/SR
def verb(x,s): g=np.random.default_rng(s).normal(0,1,m)*np.exp(-k*1.55)*(1-np.exp(-k*45)); g=hp(lp(g,5600),140); return fftconvolve(x,g/np.sqrt((g**2).sum()))[:n]
X=np.stack([B[i]*.9+verb(W[i],21+i)*.80 for i in(0,1)]); X=hp(X,26).T; hush=1-.80*S(T-.50,T-.10,t)*(t<T); X*=np.interp(t,[0,2.9,3.1,5,6.9,7.0,12.15,12.25,13,17.2,17.39,17.4,18.4,19.6,22],[1.3,1.1,1,1.3,1.3,1.5,1.75,1.25,1.6,1.5,1.5,1,1.15,1.7,2.0])[:,None]; X*=hush[:,None]
env=np.abs(X).max(1); c=int(.004*SR); from scipy.ndimage import maximum_filter1d,uniform_filter1d
X*=10**((float(sys.argv[2]) if len(sys.argv)>2 else 0)/20)*.55; e=uniform_filter1d(maximum_filter1d(np.abs(X).max(1),2*c+1),2*c+1); slow=uniform_filter1d(maximum_filter1d(np.abs(X).max(1),int(.12*SR)),int(.12*SR)); X*=np.minimum(1,.86/np.maximum(np.maximum(e,slow),1e-6))[:,None]
X=np.clip(X,-.87,.87)*((1-S(DUR-1.5,DUR-.02,t))*np.clip(t/.03,0,1))[:,None]
w=wave.open(sys.argv[1],"wb"); w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((X*32767).astype("<i2").tobytes()); w.close()
db=lambda a,b:round(20*np.log10(np.sqrt((X[int(a*SR):int(b*SR)]**2).mean())+1e-9),1); print("levels dB:",{k:db(*v) for k,v in dict(wind=(0,.8),flyby=(1.1,1.7),sun=(3.1,4),sun2=(5.5,6.3),chase=(8,10),climax=(11,12.2),under=(13,16),hush=(17.05,17.38),totality=(17.4,18.4),hold=(19,20.5),tail=(21.5,22.3)).items()})
