"""Adds a B-2 flying-wing form to each logo mesh. Same vertices, addressed by (span, chord), so the wing can
really sweep back from bomber to chevron. Also bakes the bomber's relief + markings as textures."""
import json,numpy as np,cv2
from scipy.ndimage import map_coordinates as mc
U=2/74.; SP=75.; TE=np.array([(0,57.5),(13.1,48.9),(27,57.5),(47.5,44.2),(69.5,58.2),(75,55.)]); le=lambda x:np.abs(x)*.65; te=lambda x:np.interp(np.abs(x),TE[:,0],TE[:,1])
# relief on a grid: x -80..80, q (distance aft of the nose) -5..65
TW,TH=1600,700; X,Qq=np.meshgrid(np.linspace(-80,80,TW),np.linspace(-5,65,TH)); a=np.abs(X); s=TW/160
ins=((Qq>le(X))&(Qq<te(X))&(a<SP)); d=cv2.distanceTransform(ins.astype(np.uint8),cv2.DIST_L2,5)/s
G=lambda x,c,w:np.exp(-((x-c)/w)**2); sm=lambda a_,b_,x:(lambda u:u*u*(3-2*u))(np.clip((x-a_)/(b_-a_),0,1))
c=np.clip((Qq-le(X))/np.maximum(te(X)-le(X),1),0,1); th=np.interp(a,[0,20,40,75],[4.6,3.6,2.0,.8])
edge=1-np.exp(-d/2.2); air=th*edge*np.sqrt(np.maximum(c,0)+.02)*(1-c)**.55*1.75
body=5.6*np.exp(-(a/7.2)**2.6)*sm(1.5,15,Qq)*(1-sm(30,55,Qq)); nac=3.3*np.exp(-((a-14.3)/4.4)**4)*sm(17.5,21,Qq-a*.12)*(1-sm(34,50,Qq))
top=(air+body*edge+nac*edge)*ins; bot=(air*.55+2.0*np.exp(-(a/15)**4)*sm(4,14,Qq)*(1-sm(38,54,Qq))*edge)*ins
top,bot=[cv2.GaussianBlur(z.astype(np.float32),(0,0),3.2) for z in (top,bot)]
def nrm(z): gy,gx=np.gradient(z,1/s); n=np.stack([-gx,gy,np.ones_like(z)],-1); return n/np.linalg.norm(n,axis=-1,keepdims=True)     # +y is aft
# markings: R panel lines, G cockpit glass, B intake/exhaust dark, A exhaust heat
im=np.zeros((TH,TW,4),np.float32); P=lambda x,q:(int(round((x+80)*s)),int(round((q+5)*s)))
pl=np.zeros((TH,TW),np.uint8)
for sg in(-1,1):
    for k in(6,12.5,20): cv2.line(pl,P(sg*8,k+8*.65),P(sg*min(74,8+90/(1+k*.10)),k+min(74,8+90/(1+k*.10))*.65),255,1,cv2.LINE_AA)
    for x0 in(10,19.5,30,41,52,63): cv2.line(pl,P(sg*x0,le(x0)),P(sg*x0,te(x0)),190,1,cv2.LINE_AA)
    for x0,q0 in((23,30),(34,33),(45,38),(56,44)): cv2.polylines(pl,[np.array([P(sg*x0,q0),P(sg*(x0+4),q0+2.6),P(sg*(x0+4),q0+7),P(sg*x0,q0+4.4)])],True,150,1,cv2.LINE_AA)
    # serrated intake
    cv2.fillPoly(m:=np.zeros((TH,TW),np.uint8),[np.array([P(sg*10,19.6),P(sg*12.2,18),P(sg*14.3,20.4),P(sg*16.4,18.7),P(sg*18.6,21.4),P(sg*18.2,23.2),P(sg*10.4,21.6)])],255,cv2.LINE_AA); im[...,2]=np.maximum(im[...,2],m/255.)
    cv2.fillPoly(m:=np.zeros((TH,TW),np.uint8),[np.array([P(sg*10.2,42),P(sg*18.4,42),P(sg*17,49.5),P(sg*11.6,49.5)])],255,cv2.LINE_AA); im[...,2]=np.maximum(im[...,2],m/255.*.8); im[...,3]=np.maximum(im[...,3],cv2.GaussianBlur(m/255.,(0,0),6)*sm(41,49,Qq))
    cv2.fillPoly(m:=np.zeros((TH,TW),np.uint8),[np.array([P(sg*.35,8.6),P(sg*2.5,9.8),P(sg*3.0,11.6),P(sg*.35,10.7)])],255,cv2.LINE_AA); im[...,1]=np.maximum(im[...,1],m/255.)
    cv2.fillPoly(m:=np.zeros((TH,TW),np.uint8),[np.array([P(sg*3.0,10.2),P(sg*4.4,12.2),P(sg*4.3,14.2),P(sg*3.4,12.4)])],255,cv2.LINE_AA); im[...,1]=np.maximum(im[...,1],m/255.)
cv2.polylines(pl,[np.array([P(-3,24),P(3,24),P(4,31),P(-4,31)])],True,170,1,cv2.LINE_AA); im[...,0]=pl/255.
nt,nb=nrm(top),nrm(bot)
o=np.zeros((TH*3,TW,4),np.uint8); o[:TH,:,:3]=np.clip(nt*127.5+127.5,0,255); o[TH:2*TH,:,:3]=np.clip(nb*127.5+127.5,0,255); o[2*TH:]=np.clip(im,0,1)*255; o[:2*TH,:,3]=255
o.tofile("b2.bin"); json.dump(dict(w=TW,h=TH*3),open("b2.json","w"))
A=json.load(open("pieces.json"))
for i,p in enumerate(A):
    v=np.array(p["pos"]).reshape(-1,3); x=v[:,0]/U; y=v[:,1]/U; L=p["len"]/U; q=y+L/2; S=np.clip(x/37,-1,1)       # q: aft of the nose
    lea=np.abs(S)*(37 if i==0 else 36.5); ch=(50-lea) if i==0 else 46.5; cc=np.clip((q-lea)/ch,0,1); xb=S*SP; qb=le(xb)+cc*(te(xb)-le(xb))
    co=[(qb+5)*s,(xb+80)*s]; z=np.where(v[:,2]>=0,mc(top,co,order=1),-mc(bot,co,order=1)); z=np.where(np.abs(v[:,2])<1e-6,0,z)
    p["posB"]=np.round(np.stack([xb*U,(qb-29)*U,z*U],1),5).ravel().tolist(); p["plan"]=np.round(np.stack([(xb+80)/160,(qb+5)/70],1),5).ravel().tolist()
    p["tipA"]=[1,(( (13+37-50) if i==0 else 36.5+46.5)-L/2)*U if i else p["len"]/2]; p["tipB"]=[SP*U*.985,(55-29)*U]
json.dump(A,open("pieces2.json","w"))
sh=(nt@np.array([-.45,.35,.82])).clip(0,1); g=(sh*170+30)*ins+10; g=np.where(im[...,2]>.3,20,g); g=np.where(im[...,1]>.3,240,g); g=g*(1-.4*im[...,0]); cv2.imwrite("b2-preview.png",cv2.flip(g.astype(np.uint8),0))
