"""Turns the exact logo into three 3D meshes (same surface as the still/loop) + a tileable cloud volume."""
import sys,json; sys.path.insert(0,"../source")
import numpy as np,cv2
from scipy.spatial import Delaunay,cKDTree
from scipy.ndimage import map_coordinates as mc
from geometry import *
from render import _surface
N=900; nx,ny,nz,al,idx,k,ox,oy=_surface(N,frac=.9)
U=2/74.; out=[]
for i,p in enumerate(PIECES):
    m=((al>.5)&(idx==i)).astype(np.uint8); soft=np.where(idx==i,al,0).astype(np.float32)
    big=cv2.resize(soft,None,fx=4,fy=4,interpolation=cv2.INTER_CUBIC)
    c,_=cv2.findContours((big>.5).astype(np.uint8),cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE); c=max(c,key=cv2.contourArea)[:,0].astype(float)
    c=np.stack([np.convolve(np.r_[c[-6:,j],c[:,j],c[:6,j]],np.ones(13)/13,"valid") for j in(0,1)],1)[::10]/4
    dist=cv2.distanceTransform(m,cv2.DIST_L2,5); pts=[c]
    for step,lo,hi in((2,1.2,6),(4,6,16),(7,16,999)):
        y,x=np.mgrid[0:N:step,0:N:step]; d=dist[y,x]; s=(d>lo)&(d<=hi); pts.append(np.stack([x[s],y[s]],1).astype(float))
    P=np.concatenate(pts); nb=len(c); T=Delaunay(P).simplices; ce=P[T].mean(1)
    T=T[mc(soft,[ce[:,1],ce[:,0]],order=1)>.42]
    a=P[T]; cr=(a[:,1,0]-a[:,0,0])*(a[:,2,1]-a[:,0,1])-(a[:,1,1]-a[:,0,1])*(a[:,2,0]-a[:,0,0]); T=np.where((cr>0)[:,None],T[:,[0,2,1]],T); T=T[np.abs(cr)>1e-3]
    q=P.copy(); mid=c.mean(0); n=np.zeros((len(P),3)); bn=(mid-c)*0
    inn=[P[:,1],P[:,0]]
    for j,A in enumerate((nx,ny,nz)): n[:,j]=mc(A,inn,order=1)
    tan=np.roll(c,-1,0)-np.roll(c,1,0); o=np.stack([tan[:,1],-tan[:,0]],1); o/=np.linalg.norm(o,axis=1)[:,None]
    if (o*(c-mid)).sum()<0: o=-o
    n[:nb]=np.stack([o[:,0],-o[:,1],np.full(nb,.05)],1); n/=np.linalg.norm(n,axis=1)[:,None]+1e-9
    # height from the same normals: h follows a rounded profile of the distance to the edge
    dd=mc(dist,inn,order=1)/k; dd[:nb]=0; R=dist.max()/k; h=np.sqrt(np.maximum(R*R-(R-dd)**2,0))*.62
    X=((P[:,0]-ox)/k-37)*U; Y=-((P[:,1]-oy)/k-78.75)*U; ctr=[0,float((Y.max()+Y.min())/2)]
    v=np.stack([X,Y-ctr[1],h*U],1); V=len(v)
    back=v*[1,1,-1]; bN=n*[1,1,-1]
    out.append(dict(pos=np.round(np.r_[v,back],5).ravel().tolist(),nor=np.round(np.r_[n,bN],4).ravel().tolist(),idx=np.r_[T,T[:,[0,2,1]]+V].ravel().tolist(),c=ctr,len=float(Y.max()-Y.min())))
    print(i,V,len(T),ctr,out[-1]["len"],"thick",h.max()*U)
json.dump(out,open("pieces.json","w"))
# tileable volume: R = soft fbm, G = billows (inverted worley octaves)
S=96; rng=np.random.default_rng(7); f=np.fft.fftn(rng.normal(size=(S,)*3)); K=np.sqrt(sum(np.meshgrid(*[np.fft.fftfreq(S)*S]*3,indexing="ij")[j]**2 for j in range(3))); K[0,0,0]=1
g=np.fft.ifftn(f*K**-2.6*(K>1.4)).real; g=np.clip((g/g.std())*.19+.5,0,1)
gr=np.stack(np.meshgrid(*[np.arange(S)/S]*3,indexing="ij"),-1).reshape(-1,3); w=np.zeros(S**3)
for n_,a in((5,.55),(10,.3),(20,.15)):
    pts=(np.stack(np.meshgrid(*[np.arange(n_)]*3,indexing="ij"),-1).reshape(-1,3)+rng.random((n_**3,3)))/n_%1
    w+=a*np.clip(1-cKDTree(pts,boxsize=1).query(gr)[0]*n_*1.05,0,1)
np.stack([(g*255).astype(np.uint8).ravel(),(np.clip(w*1.25,0,1)*255).astype(np.uint8)],1).tofile("volume.bin")
