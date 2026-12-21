"""Original soundtrack, synthesised; cues match film.js (CUT1 2.75, CUT2 5.35, LOCK 8.2)."""
import numpy as np,wave,sys
from scipy.signal import butter,sosfilt,fftconvolve
SR=48000; DUR=float(sys.argv[2]) if len(sys.argv)>2 else 12.; n=int(SR*DUR); t=np.arange(n)/SR; rng=np.random.default_rng(5)
ss=lambda a,b,x:(lambda u:u*u*(3-2*u))(np.clip((x-a)/(b-a),0,1))
noise=lambda:rng.normal(0,1,n)
def bp(x,lo,hi,o=2): return sosfilt(butter(o,[lo/(SR/2),hi/(SR/2)],"band",output="sos"),x)
def lp(x,f,o=2): return sosfilt(butter(o,f/(SR/2),"low",output="sos"),x)
nm=lambda x:x/(np.abs(x).max()+1e-9)
L=np.zeros(n);Rr=np.zeros(n)
def put(x,g=1,pan=0.):
    global L,Rr
    p=np.broadcast_to(np.asarray(pan,float),x.shape); L=L+x*g*np.cos((p+1)*np.pi/4); Rr=Rr+x*g*np.sin((p+1)*np.pi/4)
# air
put(nm(bp(noise(),90,700))*(.55+.45*np.sin(t*.9))*ss(0,.8,t)*(1-ss(7.6,9.4,t)),.10,-.5); put(nm(bp(noise(),110,900))*ss(0,.8,t)*(1-ss(7.6,9.4,t)),.10,.5)
# three jets pass overhead: distance law + doppler
def jet(t0,v,off,pan,g):
    d=np.sqrt((v*(t-t0))**2+off**2); amp=1/(1+(d/3.2)**1.35); dop=1/(1+(v*v*(t-t0)/d)/75.)
    ph=2*np.pi*np.cumsum(dop)/SR; roar=sum(np.sin(ph*f+rng.random()*6)*a for f,a in((62,1),(93,.7),(131,.45),(410,.10),(618,.07)))
    air=nm(lp(noise(),420,2))*1.7+nm(bp(noise(),500,4200))*.55*np.clip(dop,.6,1.4); put(nm((roar*.28+air)*amp)*(1-ss(2.6,2.95,t)),g,np.clip(pan+(t-t0)*pan*.4,-.9,.9))
jet(1.02,17,1.,.05,.62); jet(1.16,17,2.3,.75,.42); jet(1.16,17,2.3,-.75,.42)
# shot 2: close alongside, rises with the bank
e=ss(2.72,2.95,t)*(1-ss(5.2,5.55,t)); w=2*np.pi*np.cumsum(1+.10*ss(3.4,4.7,t))/SR
put(nm(lp(noise(),300))*e,.34); put(nm(bp(noise(),700,3000))*e*(.7+.3*np.sin(t*7)),.10,.35); put(sum(np.sin(w*f+i)*a for i,(f,a) in enumerate(((74,.6),(111,.4),(1480,.035),(1870,.025))))*e,.17,-.2)
for c,g in((2.75,.30),(5.35,.24)): put(nm(bp(noise(),250,2600))*np.exp(-((t-c)/.13)**2),g)
# shot 3: approach swell and riser into the lock
a=ss(5.4,7.9,t)**1.6*(1-ss(8.12,8.2,t)); put(nm(lp(noise(),260))*a,.34); r=2*np.pi*np.cumsum(55*2**(ss(5.6,8.2,t)*1.5))/SR; put((np.sin(r)+.5*np.sin(r*1.5)+.35*np.sin(r*2.01))*a,.11); put(nm(bp(noise(),1800,7000))*ss(6.6,8.18,t)**3*(1-ss(8.14,8.2,t)),.11)
# metal locks
def clank(c,f0,g,pan,dec):
    u=np.maximum(t-c,0); on=t>=c; x=sum(np.sin(2*np.pi*f0*m*u+i)*np.exp(-u*(dec+i*1.6))*a for i,(m,a) in enumerate(((1,1),(2.76,.6),(5.40,.4),(8.93,.25),(11.3,.15)))); put(x*on*.5,g,pan); put(nm(bp(noise(),900,6000))*np.exp(-u*60)*on,g*.9,pan); put(np.sin(2*np.pi*(48*u+26*(1-np.exp(-u*22))/22))*np.exp(-u*8)*on,g*1.7)
clank(7.36,196,.22,-.25,5); clank(7.78,220,.25,.2,5); clank(8.2,146.8,.36,0,2.6)
u=np.maximum(t-8.2,0);on=t>=8.2; put(np.sin(2*np.pi*(36*u+70*(1-np.exp(-u*15))/15))*np.exp(-u*1.7)*on,.80); put(nm(lp(noise(),900))*np.exp(-u*4.5)*on,.34)
# warm resolved chord (D add9)
for i,f in enumerate((73.42,146.83,220,293.66,329.63,440,587.33)):
    v=np.sin(2*np.pi*f*t+i)+.5*np.sin(2*np.pi*f*1.003*t+2*i)+.22*np.sin(2*np.pi*2*f*t); put(v*ss(8.2,8.9+i*.08,t)*np.exp(-u*.42),.042/(1+i*.13),(-1)**i*.45)
put(nm(bp(noise(),5000,11000))*ss(8.2,8.5,t)*np.exp(-u*1.5),.035)
# room
m=int(SR*2.6); k=np.arange(m)/SR
def verb(x,s): ir=np.random.default_rng(s).normal(0,1,m)*np.exp(-k*2.6); ir=lp(ir,4200); ir/=np.sqrt((ir**2).sum()); return fftconvolve(x,ir)[:n]
X=np.stack([L+verb(L,1)*.20,Rr+verb(Rr,2)*.20],1); X=np.tanh(X*1.25); X*=.89/np.abs(X).max(); X*=(1-ss(DUR-1.4,DUR-.02,t))[:,None]
w_=wave.open(sys.argv[1],"wb"); w_.setnchannels(2);w_.setsampwidth(2);w_.setframerate(SR);w_.writeframes((X*32767).astype("<i2").tobytes()); w_.close()
print([round(float(np.sqrt((X[int(a*SR):int((a+.5)*SR)]**2).mean())),3) for a in np.arange(0,DUR,.5)])
