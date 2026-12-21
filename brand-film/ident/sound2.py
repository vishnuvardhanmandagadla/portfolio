"""Soundtracks for the B-2 films, synthesised. python sound2.py <a|b|c> out.wav   Cues follow film2.js."""
import numpy as np,wave,sys
from scipy.signal import butter,sosfilt,fftconvolve
from scipy.ndimage import uniform_filter1d
VAR=sys.argv[1]; SR=48000; E0=dict(a=7.8,b=8.8,c=9.0)[VAR]; SET=E0+5.6; DUR=SET+4.6; n=int(SR*DUR); t=np.arange(n)/SR; rng=np.random.default_rng(dict(a=1,b=2,c=3)[VAR])
S=lambda a,b,x:(lambda u:u*u*u*(u*(u*6-15)+10))(np.clip((x-a)/(b-a),0,1)); noise=lambda:rng.normal(0,1,n); nm=lambda x:x/(np.abs(x).max()+1e-9)
bp=lambda x,lo,hi:sosfilt(butter(2,[lo/(SR/2),hi/(SR/2)],"band",output="sos"),x); lp=lambda x,f:sosfilt(butter(2,f/(SR/2),"low",output="sos"),x); hp=lambda x,f:sosfilt(butter(2,f/(SR/2),"high",output="sos"),x)
B=[np.zeros(n),np.zeros(n)]; W=[np.zeros(n),np.zeros(n)]          # dry, to the hall
def put(x,g=1.,pan=0.,wet=.25):
    p=np.broadcast_to(np.clip(np.asarray(pan,float),-1,1),x.shape); l,r=x*g*np.cos((p+1)*np.pi/4),x*g*np.sin((p+1)*np.pi/4); B[0]+=l;B[1]+=r;W[0]+=l*wet;W[1]+=r*wet
T=E0+5.16; hush=1-.72*S(T-.55,T-.10,t)*(t<T); fly=(1-S(E0+1.0,SET-1.0,t))*.62; breathe=.75+.25*np.sin(2*np.pi*t/4.3+1)
# a heavy aircraft: deep turbulent rumble and four slow turbine tones; the tones glide down into the final chord
put(nm(lp(noise(),130))*breathe*fly*S(0,1,t),.42,0,.1); put(nm(bp(noise(),140,520))*fly*S(0,1,t)*breathe,.13,-.35); put(nm(bp(noise(),160,600))*fly*S(0,1,t)*breathe,.13,.35)
gl=S(E0+2.0,SET-.5,t); lvl=hush*(.40+.45*S(E0+2,SET-.6,t))*S(.2,2,t)*(1-S(SET+1.6,DUR-.1,t))
for i,(f0,f1,a) in enumerate(((61,73.42,.17),(92.5,110,.10),(124,146.83,.085),(187,220,.05),(251,293.66,.034),(310,369.99,.024),(377,440,.018))):
    f=f0*(f1/f0)**gl*(1+.004*np.sin(2*np.pi*.21*t+i)*(1-gl)); ph=2*np.pi*np.cumsum(f)/SR; v=np.sin(ph+i)+.45*np.sin(ph*1.0022+2*i)+.16*np.sin(2*ph)*(1-gl*.6); put(v*lvl,a*.62,(-1)**i*min(.6,i*.12),.35)
# fly-bys, distance law + doppler
def by(c,v,off,pan,g,low=330):
    d=np.sqrt((v*(t-c))**2+off**2); amp=1/(1+(d/3.4)**1.5); dop=1/(1+(v*v*(t-c)/d)/85.); ph=2*np.pi*np.cumsum(dop)/SR
    body=sum(np.sin(ph*f+rng.random()*6)*a for f,a in((47,1),(71,.7),(98,.4),(196,.12))); put(nm((nm(lp(noise(),low))*1.9+nm(bp(noise(),350,2600))*.42*np.clip(dop,.6,1.4)+body*.30)*amp),g,pan+np.clip((t-c)*pan,-.5,.5),.3)
def whoosh(c,g,w=.17,lo=180,hi=2200): put(nm(bp(noise(),lo,hi)*np.exp(-((t-c)/w)**2)),g,.25*np.sin((t-c)*6),.45)
if VAR=="a": by(1.12,15,1.2,0.,.66); by(1.40,15,2.4,-.7,.46); by(1.58,15,2.4,.7,.46); whoosh(2.7,.32); by(4.9,18,2.5,.3,.42); whoosh(5.1,.30); by(6.7,8,4,-.5,.30)
if VAR=="b":
    by(1.6,4.5,3.2,0.,.40,200); by(2.9,4.5,3.4,-.5,.30,200); put(nm(np.sin(2*np.pi*36.7*t)+.6*np.sin(2*np.pi*55*t))*S(0,2.2,t)*(1-S(3.2,4.2,t)),.24,0,.4); whoosh(3.7,.34); by(4.4,6,2,.4,.40); whoosh(6.2,.28); by(7.3,8,4,-.4,.26)
if VAR=="c":
    by(1.35,11,1.3,.1,.60); whoosh(2.8,.30); by(4.7,17,2.6,-.2,.42); whoosh(5.0,.30); by(5.7,15,1.8,-.8,.42); by(5.95,15,1.8,.8,.42); whoosh(7.1,.32); by(8.0,9,2.4,.5,.40)
    k=(t*1.0)%1; pulse=np.exp(-k*9)*np.sin(2*np.pi*(44*k+9*(1-np.exp(-k*30))/30)); put(pulse*S(2.6,3.4,t)*(1-S(8.6,E0+1.2,t)),.34,0,.2)
whoosh(E0,.22,.3,120,1200)
# the settle: a long breath in ... three soft bells as each aircraft arrives ... one deep warm bloom
inh=np.clip((t-(E0+2.2))/3.0,0,1)**2.6*(1-S(E0+5.12,E0+5.30,t)); put(nm(bp(noise(),700,5200)*inh),.085,.4*np.sin(t*2.1),.8); put(nm((np.sin(2*np.pi*146.83*t)+.6*np.sin(2*np.pi*220*t+1))*inh),.07,0,.6)
def bell(c,f,g,pan,dec=1.5):
    u=np.maximum(t-c,0); on=(t>=c)*(1-np.exp(-u*220)); x=sum(np.sin(2*np.pi*f*m*u+i*.7)*np.exp(-u*dec*q)*a for i,(m,a,q) in enumerate(((1,1,1),(1.003,.5,1),(2.0,.34,1.7),(3.01,.14,2.6),(4.17,.07,4.2),(5.43,.035,6)))); put(x*on*.5,g,pan,.9)
bell(E0+4.30,293.66,.24,-.35); bell(E0+4.72,440,.25,.35); T=E0+5.16; bell(T,739.99,.26,0,1.1); bell(T,369.99,.20,0,1.0); bell(T+.02,146.83,.26,0,.8)
u=np.maximum(t-T,0); on=t>=T; atk=1-np.exp(-u*55); put(np.sin(2*np.pi*(36.71*u+34*(1-np.exp(-u*9))/9))*np.exp(-u*1.15)*on*atk,.62,0,.12); put((np.sin(2*np.pi*73.42*u)+.55*np.sin(2*np.pi*110*u)+.4*np.sin(2*np.pi*146.83*u))*np.exp(-u*1.5)*on*atk,.26,0,.3); put(nm(lp(noise(),240)*np.exp(-u*3.6)*on*atk),.20,0,.5)
bloom=on*(1-np.exp(-u*4))*np.exp(-u*.42)
for i,f in enumerate((73.42,146.83,220,293.66,369.99,440,659.26,880)): put((np.sin(2*np.pi*f*t+i)+.6*np.sin(2*np.pi*f*1.0025*t+2.1*i)+.15*np.sin(4*np.pi*f*t))*bloom,.062/(1+i*.16),(-1)**i*.55,.7)
# light travelling over the metal: fine glass grains rising with the gleam
for i,f in enumerate((1174.7,1480,1760,2217.5,2349.3,2960,3520)): bell(T+.12+i*.13,f,.034/(1+i*.12),-.6+i*.2,2.6)
m=int(SR*3.4); k=np.arange(m)/SR
def verb(x,s):
    g=np.random.default_rng(s).normal(0,1,m)*np.exp(-k*1.9)*(1-np.exp(-k*60)); g=hp(lp(g,5200),130); return fftconvolve(x,g/np.sqrt((g**2).sum()))[:n]
X=np.stack([B[0]*.92+verb(W[0],11)*.85,B[1]*.92+verb(W[1],12)*.85],1); X=hp(X.T,24).T
# gentle levelling, then a soft ceiling at -1.2 dB
env=np.sqrt(uniform_filter1d((X**2).mean(1),int(SR*.4))+1e-7); X*=((np.maximum(env,.02)/.13)**-.10)[:,None]; g=10**(float(sys.argv[3])/20) if len(sys.argv)>3 else 1.; X*=g*.5
X=.87*np.tanh(X/.87); X*=((1-S(DUR-1.7,DUR-.02,t))*np.clip(t/.02,0,1))[:,None]
w=wave.open(sys.argv[2],"wb"); w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((X*32767).astype("<i2").tobytes()); w.close(); print(VAR,"dur",round(DUR,2),"peak dB",round(20*np.log10(np.abs(X).max()),2))
