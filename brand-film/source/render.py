"""Liquid-chrome render of the logo: exact geometry inflated into a true 3D surface,
reflecting a rotating studio, over the portfolio's grain gradient. Every moving part is a
whole number of turns per loop, so frame N is frame 0: no seam."""
import numpy as np, cv2, sys
from scipy.sparse import coo_matrix
from scipy.sparse.linalg import splu
from geometry import *
TAU=2*np.pi
C=lambda h:(np.array([int(h[i:i+2],16) for i in (1,3,5)])/255.)**2.2     # linear light
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))

def surface(N,**kw):
    import os,tempfile
    f=os.path.join(tempfile.gettempdir(),f"vlogo_{N}_{'_'.join(map(str,sorted(kw.items())))}.npz".replace("'","").replace(" ","").replace("(","").replace(")","").replace(",","-"))
    if os.path.exists(f): d=np.load(f); return tuple(d[k] for k in "abcdefgh")
    r=_surface(N,**kw); np.savez(f,**dict(zip("abcdefgh",r))); return r
def _surface(N,frac=.66,cx=.5,cy=.5,width=None):
    Wd=width or N; k=N*frac/H; ox=Wd*cx-W*k/2; oy=N*cy-H*k/2
    nx=np.zeros((N,Wd),np.float32); ny=nx.copy(); nz=nx.copy(); al=nx.copy(); idx=np.zeros((N,Wd),np.int8)
    for i,p in enumerate(PIECES):
        m=np.zeros((N,Wd),np.uint8)
        cv2.fillPoly(m,[np.round((np.array(p)*k+[ox,oy])*16).astype(np.int32)],255,cv2.LINE_AA,4)
        s=k*1.5; g=cv2.GaussianBlur(m.astype(np.float32)/255,(0,0),s)          # soften corners a touch
        a=np.clip((g-.5)*s*2.5+.5,0,1); al=np.maximum(al,a); M=g>.5; idx[a>0]=i
        ys,xs=np.nonzero(M); n=len(ys); I=-np.ones(M.shape,np.int64); I[ys,xs]=np.arange(n)
        r=[np.arange(n)];c=[np.arange(n)];v=[np.full(n,4.)]
        for dy,dx in((0,1),(0,-1),(1,0),(-1,0)):
            j=I[ys+dy,xs+dx]; o=j>=0; r.append(np.nonzero(o)[0]); c.append(j[o]); v.append(np.full(o.sum(),-1.))
        u=splu(coo_matrix((np.concatenate(v),(np.concatenate(r),np.concatenate(c)))).tocsc()).solve(np.ones(n)*2)
        U=np.zeros(M.shape); U[ys,xs]=u; U=cv2.GaussianBlur(U,(0,0),k*.35)
        gy,gx=np.gradient(U); D=a>0
        nx[D]=-gx[D]; ny[D]=gy[D]; nz[D]=np.sqrt(np.maximum(2*U[D],1e-6))*.92
    L=np.sqrt(nx**2+ny**2+nz**2)+1e-6
    return nx/L,ny/L,nz/L,al,idx,k,ox,oy

PEARL,CHAMP,AMB,ORA,BURNT,BURG,DARK=map(C,("#FFF6EA","#FFE0B8","#FF7A24","#E84B0B","#A52A0A","#350B12","#180609"))
def studio(x,y,z,t,top):
    """light arriving from direction (x,y,z); t in 0..1 is one full turn"""
    az=np.arctan2(x,z); el=np.arcsin(np.clip(y,-1,1)); a=az+TAU*t
    w=(.17*np.sin(2*a+1.2)+.09*np.sin(3*a-TAU*t+el*2))*np.cos(el)**.8                       # silk: the strips undulate
    e=el+w
    band=lambda c,wd,s=.55:np.exp(-np.abs((e-c)/wd)**(2/s))
    side=lambda c,p:(.5+.5*np.cos(a-c))**p
    col=np.zeros(x.shape+(3,)); add=lambda v,c:np.add(col,v[...,None]*c,out=col)
    add(np.full(x.shape,.55),BURG); add(ss(-1.2,1.3,e)*.10,CHAMP)
    add(band(.98,.17)*(.55+.9*side(.3,1.5)),PEARL*1.15)
    add(band(.42,.13)*(.35+1.1*side(-1.2,2)),PEARL*1.1)
    add(band(.12,.05)*.8,CHAMP)
    add(band(-.30,.15)*(.2+1.0*side(1.9,1.4)),AMB*1.5)
    add(band(-.62,.09)*(.35+.9*side(-.4,1.5)),PEARL*1.0)
    add(band(-1.0,.20)*(.5+.8*side(2.6,1.3)),ORA*1.7); add(ss(-1.12,-1.45,e)*.8,BURNT*1.5+ORA*.35)
    add(side(2.4,5)*ss(1.2,-.2,np.abs(el))*.95,ORA*1.5)
    add(side(-1.5,14)*ss(1.3,.2,np.abs(el))*.9,PEARL*1.5)
    if top is not None:
        lum=(col@np.array([.2126,.7152,.0722]))[...,None]
        cop=lum*(ORA*1.55+AMB*.55)+np.maximum(lum-.62,0)*CHAMP*1.1+BURG*.12
        col=col*(1-top[...,None]*.80)+cop*top[...,None]*.80
    return col

def background(Wd,N,t):
    """the portfolio's smoke: domain-warped sines, whole turns only"""
    y,x=np.mgrid[0:N,0:Wd].astype(np.float32)/N; x-=Wd/N/2; y-=.5; a=TAU*t
    qx=x+.20*np.sin(2.1*y+a+.6)+.09*np.sin(4.3*x-3.1*y-a+2.)
    qy=y+.17*np.sin(2.4*x-a+1.1)+.08*np.sin(3.7*x+4.4*y+a)
    f=.5+.5*np.sin(2.3*qx+3.0*qy+.75*np.sin(a)-.55); g=.5+.5*np.sin(3.1*qx-1.9*qy-a+.6)
    v=np.clip(.62*f+.26*g+.38*(x*.55+y*.75),0,1.15)
    st=[(0,DARK*.75),(.30,BURG*1.0),(.52,BURNT*.95),(.76,ORA*.95),(.95,AMB*.95),(1.15,CHAMP*.92)]
    out=np.empty(v.shape+(3,))
    for c in range(3): out[...,c]=np.interp(v,[s[0] for s in st],[s[1][c] for s in st])
    d=np.sqrt((x/.42)**2+(y/.55)**2); return out*(.42+.58*ss(.25,1.5,d))[...,None]     # calm and dark behind the logo

class Scene:
    def __init__(s,N,width=None,ssaa=2,**kw):
        s.N,s.W,s.q=N,width or N,ssaa
        s.nx,s.ny,s.nz,s.al,s.idx,s.k,s.ox,s.oy=surface(N*ssaa,width=s.W*ssaa,**kw)
        s.top=(s.idx==0).astype(np.float32)
        s.D=s.al>0; n=N*ssaa
        sh=cv2.GaussianBlur(np.roll(s.al,int(n*.02),0),(0,0),n*.028); s.sh=cv2.resize(sh,(s.W,N),interpolation=cv2.INTER_AREA)
        s.ha=cv2.resize(cv2.GaussianBlur(s.al,(0,0),n*.05),(s.W,N),interpolation=cv2.INTER_AREA)
        s.a1=cv2.resize(s.al,(s.W,N),interpolation=cv2.INTER_AREA)
    def frame(s,t,grain=.05,seed=0,bg=True):
        D=s.D; a=TAU*t; X,Y,Z=s.nx[D],s.ny[D],s.nz[D]
        X=X+.05*np.sin(a); Y=Y+.03*np.cos(a); L=np.sqrt(X*X+Y*Y+Z*Z); X,Y,Z=X/L,Y/L,Z/L      # a slight sway
        c=studio(2*Z*X,2*Z*Y,2*Z*Z-1,t,s.top[D])
        c*=(.30+.70*ss(0,.42,Z))[:,None]; fr=(1-Z)**4; c+=fr[:,None]*(ORA*.55+CHAMP*.12)       # contact edge + rim light
        im=np.zeros(D.shape+(3,),np.float32); im[D]=c; im*=s.al[...,None]
        im=cv2.resize(im,(s.W,s.N),interpolation=cv2.INTER_AREA)
        glow=cv2.GaussianBlur(np.maximum(im-.75,0),(0,0),s.N*.012)
        b=background(s.W,s.N,t)*(1-.72*s.sh[...,None])+s.ha[...,None]*ORA*.05 if bg else np.zeros_like(im)+DARK
        o=b*(1-s.a1[...,None])+im+glow*.45
        o=o/(1+np.maximum(o-.72,0)*.85); o=np.clip(o,0,1)**(1/2.2)
        r=np.random.default_rng(seed); g=r.normal(0,1,(s.N,s.W)); g=g*.75+cv2.GaussianBlur(g,(0,0),.8)*.9
        lum=o.mean(2); o+= (g*grain*(.55+.9*np.sqrt(np.clip(lum,0,1)))*(1-.62*s.a1))[...,None]
        return (np.clip(o,0,1)*255+.5).astype(np.uint8)
if __name__=="__main__":
    S=Scene(700); f=[S.frame(t) for t in (0,.25,.5,.75)]
    cv2.imwrite("test.png",np.vstack([np.hstack(f[:2]),np.hstack(f[2:])])[...,::-1])
