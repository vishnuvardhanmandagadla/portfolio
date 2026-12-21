import * as T from "three";
const Q=new URLSearchParams(location.search), W=+Q.get("w")||960, Hh=+Q.get("h")||540, FPS=24, SUB=+Q.get("sub")||4, CS=+Q.get("cs")||.5, STEPS=+Q.get("steps")||44, LOOP=5;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)}, mix=(a,b,t)=>a+(b-a)*t, io=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2}, n1=(t,s)=>Math.sin(t*1.7+s)*.5+Math.sin(t*3.1+s*2.3)*.3+Math.sin(t*6.7+s*4.1)*.2;
const R=new T.WebGLRenderer({antialias:false,preserveDrawingBuffer:true,powerPreference:"high-performance"}); R.setSize(W,Hh); R.outputColorSpace=T.LinearSRGBColorSpace; R.autoClear=false; document.body.append(R.domElement);
window.onerror=(m,u,l)=>fetch("/log",{method:"POST",body:"ERR "+m+" "+l});
R.debug.onShaderError=(gl,p,v,f)=>fetch("/log",{method:"POST",body:"SHADER "+gl.getShaderInfoLog(v)+gl.getShaderInfoLog(f)});
const pieces=await (await fetch("/pieces2.json")).json(), vol=new Uint8Array(await (await fetch("/volume.bin")).arrayBuffer());
const tex=new T.Data3DTexture(vol,96,96,96); tex.format=T.RGFormat; tex.type=T.UnsignedByteType; tex.minFilter=tex.magFilter=T.LinearFilter; tex.wrapS=tex.wrapT=tex.wrapR=T.RepeatWrapping; tex.unpackAlignment=1; tex.needsUpdate=true;


const VAR=Q.get("v")||"d", E0={a:7.8,b:8.8,c:9.0,d:12.2}[VAR], D_=VAR==="d", SET=E0+5.6, DUR=SET+2.6, V=(x,y,z)=>new T.Vector3(x,y,z), PI=Math.PI, S5=x=>{x=cl(x);return x*x*x*(x*(x*6-15)+10)};
const at=new T.DataTexture(new Uint8Array(await (await fetch("/b2.bin")).arrayBuffer()),1600,2100,T.RGBAFormat); at.minFilter=T.LinearMipmapLinearFilter; at.magFilter=T.LinearFilter; at.generateMipmaps=true; at.anisotropy=8; at.needsUpdate=true;
/* ── shared look: the palette, the studio and the gradient of the still/loop, ported 1:1 from render.py ── */
const LOOK=`
vec3 hx(float r,float g,float b){return pow(vec3(r,g,b)/255.,vec3(2.2));}
#define PEARL hx(255.,246.,234.)
#define CHAMP hx(255.,224.,184.)
#define AMB hx(255.,122.,36.)
#define ORA hx(232.,75.,11.)
#define BURNT hx(165.,42.,10.)
#define BURG hx(53.,11.,18.)
#define DARK hx(24.,6.,9.)
const float TAU=6.2831853;
vec3 ramp(float v){vec3 c=mix(DARK*.75,BURG,clamp(v/.30,0.,1.));c=mix(c,BURNT*.95,clamp((v-.30)/.22,0.,1.));c=mix(c,ORA*.95,clamp((v-.52)/.24,0.,1.));c=mix(c,AMB*.95,clamp((v-.76)/.19,0.,1.));return mix(c,CHAMP*.92,clamp((v-.95)/.20,0.,1.));}
vec3 gradientBg(vec2 uv,float asp,float t){ // uv 0..1, y down
  float x=(uv.x-.5)*asp,y=uv.y-.5,a=TAU*t;
  float qx=x+.20*sin(2.1*y+a+.6)+.09*sin(4.3*x-3.1*y-a+2.),qy=y+.17*sin(2.4*x-a+1.1)+.08*sin(3.7*x+4.4*y+a);
  float f=.5+.5*sin(2.3*qx+3.*qy+.75*sin(a)-.55),g=.5+.5*sin(3.1*qx-1.9*qy-a+.6);
  float v=clamp(.62*f+.26*g+.38*(x*.55+y*.75),0.,1.15); float d=length(vec2(x/.42,y/.55));
  return ramp(v)*(.42+.58*smoothstep(.25,1.5,d));}
`;

/* one mesh, two forms: bomber (posB) and logo piece (position); the wings travel on an arc, so they sweep instead of melting */
const JV=`attribute vec3 posB; attribute vec2 plan; attribute float side; uniform float m; varying vec3 vP,vA,vX,vY,vZ,vW; varying vec2 vQ; varying float vS;
void main(){ float a=m*1.5707963; vec3 p=vec3(mix(posB.x,position.x,1.-cos(a)),mix(posB.y,position.y,sin(a)),mix(posB.z,position.z,smoothstep(.15,1.,m)));
 vA=normal; vQ=plan; vS=side; mat3 N=mat3(modelViewMatrix); vX=N[0]; vY=N[1]; vZ=N[2]; vec4 w=modelViewMatrix*vec4(p,1.); vP=w.xyz; vW=(modelMatrix*vec4(p,1.)).xyz; gl_Position=projectionMatrix*w; }`;
const JF=LOOK+`varying vec3 vP,vA,vX,vY,vZ,vW; varying vec2 vQ; varying float vS; uniform sampler2D at; uniform float envT,top,m,chrome,gleam,sunP,dim; uniform vec3 sunV,upV;
float band(float e,float c,float w){return exp(-pow(abs((e-c)/w),3.636));}
vec3 studio(vec3 d){
  float az=atan(d.x,d.z),el=asin(clamp(d.y,-1.,1.)),a=az+TAU*envT;
  float e=el+(.17*sin(2.*a+1.2)+.09*sin(3.*a-TAU*envT+el*2.))*pow(max(cos(el),1e-4),.8);
  #define SD(c,p) pow(.5+.5*cos(a-(c)),p)
  vec3 c=.55*BURG+smoothstep(-1.2,1.3,e)*.10*CHAMP;
  c+=band(e,.98,.17)*(.55+.9*SD(.3,1.5))*PEARL*1.15; c+=band(e,.42,.13)*(.35+1.1*SD(-1.2,2.))*PEARL*1.1; c+=band(e,.12,.05)*.8*CHAMP;
  c+=band(e,-.30,.15)*(.2+SD(1.9,1.4))*AMB*1.5; c+=band(e,-.62,.09)*(.35+.9*SD(-.4,1.5))*PEARL; c+=band(e,-1.,.20)*(.5+.8*SD(2.6,1.3))*ORA*1.7;
  c+=smoothstep(-1.12,-1.45,e)*.8*(BURNT*1.5+ORA*.35); c+=SD(2.4,5.)*smoothstep(1.2,-.2,abs(el))*.95*ORA*1.5; c+=SD(-1.5,14.)*smoothstep(1.3,.2,abs(el))*.9*PEARL*1.5; return c;}

void main(){ float row=vS>0.?0.:1.; vec2 q=clamp(vQ,vec2(.001),vec2(.998)); vec3 tn=texture2D(at,vec2(q.x,(q.y+row)/3.)).xyz*2.-1.; vec3 nb=normalize(vec3(tn.x,-tn.y,tn.z*(vS>0.?1.:-1.))); vec4 mk=texture2D(at,vec2(q.x,(q.y+2.)/3.))*step(0.,vS);
  float k=smoothstep(.35,.98,m); vec3 nl=normalize(mix(nb,normalize(vA),k)); vec3 n=normalize(vX*nl.x+vY*nl.y+vZ*nl.z),v=normalize(-vP); if(dot(n,v)<0.)n=normalize(n-v*dot(n,v)*1.02); float Z=clamp(dot(n,v),0.,1.);
  vec3 r=reflect(-v,n), st=studio(r); float fr=pow(1.-Z,4.),l=dot(st,vec3(.2126,.7152,.0722));
  // liquid chrome, as in the still
  vec3 cop=l*(ORA*1.55+AMB*.55)+max(l-.62,0.)*CHAMP*1.1+BURG*.12, c=mix(st,cop,top*.80); c*=.30+.70*smoothstep(0.,.42,Z); c+=fr*(ORA*.55+CHAMP*.12);
  // stealth skin: satin coating lit by the burning sky
  vec3 alb=mix(vec3(.070,.068,.076),vec3(.50,.115,.022),top); float up=dot(n,upV)*.5+.5, su=max(dot(n,sunV),0.), sp=max(dot(r,sunV),0.);
  vec3 b=alb*(mix(BURG*1.6+ORA*.10,AMB*.62+CHAMP*.20,up)+mix(PEARL,CHAMP,top)*su*1.7*sunP)+mix(vec3(.75),vec3(1.,.6,.4),top)*(CHAMP*pow(sp,7.)*.17+CHAMP*pow(sp,45.)*.55)*sunP+st*st*mix(vec3(.115),vec3(.15,.06,.02),top)+fr*(AMB*.48+CHAMP*.12);
  b*=(1.-.80*mk.r)*dim; b=mix(b,DARK*.25+st*.02,mk.b); b+=mk.a*(ORA*1.6+AMB*.7)*(1.-m); b=mix(b,DARK*.35+st*.10+CHAMP*pow(sp,60.)*1.5+fr*AMB*.5,mk.g);
  // the coating turns to metal behind a line of light that runs along the formation
  float e=chrome*7.4-3.2, w=smoothstep(e+.55,e-.55,vW.y)*step(.001,chrome), ln=exp(-pow((vW.y-e)/.30,2.))*step(.001,chrome)*step(chrome,.999); c=mix(b,c,w)+ln*(CHAMP*.42+AMB*.25);
  float g=(vW.x*.55+vW.y)-gleam; c+=exp(-g*g*7.)*(PEARL*.55+c*.8);
  gl_FragColor=vec4(c,1.);}`;
const sunV={value:V(0,0,1)}, upV={value:V(0,0,1)}, envT={value:0}, chrome={value:0}, gleam={value:-99}, sunP={value:1}, dim={value:1};
const scene=new T.Scene(), jets=pieces.map((p,i)=>{ const g=new T.BufferGeometry(),n=p.pos.length/3; g.setAttribute("position",new T.Float32BufferAttribute(p.pos,3)); g.setAttribute("posB",new T.Float32BufferAttribute(p.posB,3)); g.setAttribute("normal",new T.Float32BufferAttribute(p.nor,3)); g.setAttribute("plan",new T.Float32BufferAttribute(p.plan,2)); g.setAttribute("side",new T.Float32BufferAttribute(Array.from({length:n},(_,k)=>k<n/2?1:-1),1)); g.setIndex(p.idx);
  const mt=new T.ShaderMaterial({vertexShader:JV,fragmentShader:JF,side:T.DoubleSide,uniforms:{at:{value:at},m:{value:0},top:{value:i?0:1},envT,chrome,gleam,sunV,upV,sunP,dim}}), J=new T.Mesh(g,mt); J.frustumCulled=false; J.rotation.order="ZXY"; J.userData={p,mt}; scene.add(J); return J});
const FIN=pieces.map(p=>V(p.c[0],p.c[1],0));

/* vapour from the wingtips and soft exhaust haze */
const glow=new T.Scene(), GF=LOOK+`varying vec2 vU; uniform float pow_,kind; void main(){float x=clamp(abs(vU.x*2.-1.),0.,1.),y=clamp(vU.y,0.,1.); float a;vec3 c; if(kind<.5){a=pow(1.-x,1.8)*pow(1.-y,2.2);c=(ORA*1.1+AMB*.7)*a;} else {a=pow(1.-x,1.6)*pow(1.-y,1.35)*smoothstep(0.,.03,y);c=(CHAMP*.55+AMB*.45)*a;} gl_FragColor=vec4(c*pow_,0.);}`;
const ribbon=(kind,N)=>{const g=new T.BufferGeometry(),uv=new Float32Array(N*4),ix=[]; for(let k=0;k<N;k++){uv.set([0,k/(N-1),1,k/(N-1)],k*4); if(k<N-1)ix.push(k*2,k*2+1,k*2+2,k*2+1,k*2+3,k*2+2)} g.setAttribute("position",new T.BufferAttribute(new Float32Array(N*6),3)); g.setAttribute("uv",new T.BufferAttribute(uv,2)); g.setIndex(ix);
  const q=new T.Mesh(g,new T.ShaderMaterial({vertexShader:"varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:GF,uniforms:{pow_:{value:1},kind:{value:kind}},transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneFactor,blendEquation:T.AddEquation})); q.frustumCulled=false; q.userData.N=N; glow.add(q); return q};
jets.forEach(J=>{J.userData.trail=[ribbon(1,48),ribbon(1,48)]; J.userData.burn=[ribbon(0,20),ribbon(0,20)]});
const cam=new T.PerspectiveCamera(40,W/Hh,.05,400);

/* ── the flight path: a winding corridor through the clouds, as a function of distance flown ── */
const BASE={a:25,b:16,c:27,d:17}[VAR], OFF={a:30,b:12,c:60,d:85.75}[VAR]+(+Q.get("oa")||0), speed=t=>mix(D_&&t>=9.6?25:BASE,D_?5:3,S5((t-E0-1.2)/4.6));
const SC=[OFF]; for(let k=1;k<=(DUR+1)*240;k++)SC.push(SC[k-1]+speed(k/240)/240); const dist=t=>{const x=cl(t*240,0,SC.length-2),k=Math.floor(x);return mix(SC[k],SC[k+1],x-k)};
const weave=t=>({a:1,b:.45,c:1.05,d:t<6.999?0:.42}[VAR])*(1-S5((t-E0+.2)/3.6)); let wv=1;
const pth=s=>[wv*(9*Math.sin(s*.050)+1.6*Math.sin(s*.097+1.3)),wv*2.4*Math.sin(s*.061+.8)], dv=s=>[wv*(9*.050*Math.cos(s*.050)+1.6*.097*Math.cos(s*.097+1.3)),wv*2.4*.061*Math.cos(s*.061+.8)], d2=s=>-wv*(9*.0025*Math.sin(s*.050)+1.6*.0094*Math.sin(s*.097+1.3));
const on=(p,s)=>{const a=pth(s-p.y),b=pth(s);p.x+=a[0]-b[0];p.z+=a[1]-b[1];return p};   // put a point of the formation on the path

/* ── shots: slots (x,y,z,extra roll) for [orange, middle, lead] + camera ── flight is towards -Y ── */
const VEE=[[3.5,1.7,-.2],[-3.4,.9,.25],[0,-2.4,0]], P3=(a,b,u)=>a.map((x,k)=>mix(x,b[k],u));
const SHOTS={
 a:[ {t:0,  sun:[.35,-1,.30],cover:.60,R:8.5,K:.75, slot:(i,u)=>{const o=[.42,.24,0][i],y=11-18.5*ss(0,2.1,u-o+.12);return [[2.5,y,1.8-ss(.6,2.4,u)*1.3],[-2.5,y,2.1-ss(.6,2.4,u)*1.5],[0,y,1.35-ss(.5,2.2,u)*1.0]][i]}, cam:(u,x)=>({p:[0,0,mix(-.5,2.3,ss(1.2,2.7,u))],l:[0,-12,2.6-2.4*ss(.7,2.2,u)],f:mix(70,48,x),r:.35,sh:Math.exp(-Math.pow((u-.95)/.42,2))*.10})},
     {t:2.7,sun:[-.6,.55,.55],cover:.60,R:8,K:.75, slot:(i,u)=>[VEE[i][0]*(i?1.05:1.35),VEE[i][1]*1.4,VEE[i][2]+n1(u,i)*.2], cam:(u,x)=>({p:P3([2.6,-18,2.6],[-1.6,-12.0,3.6],io(x)),l:[0,-.4,0],f:27,r:.30,sh:.012})},
     {t:5.1,sun:[.45,-.8,.55],cover:.61,R:8.5,K:.72, slot:(i,u)=>[VEE[i][0]*mix(1,.92,u/2.7),VEE[i][1]+n1(u*.8,i)*.25,VEE[i][2]+n1(u,i+3)*.2], cam:(u,x)=>({p:P3([7.2,5.4,1.7],[4.6,7.2,3.4],ss(0,1,x)),l:P3([1.0,-.4,0],[0,-1.4,0],x),f:mix(50,54,x),r:.45,sh:.02})} ],
 b:[ {t:0,  sun:null,cover:.74,R:3,K:0,dens:.30,disc:.135, slot:(i,u)=>{const y=[7.6,5.2,1.6][i]-3.1*(u-1.25);return [[2.9,y,0],[-2.9,y,0],[0,y,0]][i]}, cam:(u,x)=>({sph:[.35+.10*x,-1.05+.05*x,19,0,-.2,0],f:mix(25,22,x),r:0})},
     {t:3.7,sun:[-.35,-1,.30],cover:.63,R:9,K:.7, slot:(i,u)=>[[4.3,-3.4,.1],[-5.4,-4.2,.5],[0,0,0]][i], cam:(u,x)=>({p:P3([-2.35,2.15,.62],[-.75,2.65,1.05],ss(0,1,x)),l:P3([.55,-1.1,.02],[.25,-1.9,.05],x),f:mix(40,46,x),r:.7,sh:.004})},
     {t:6.2,sun:[.30,-1,.17],cover:.70,R:7,K:.6,floor:1, slot:(i,u)=>[VEE[i][0]*1.05,VEE[i][1],VEE[i][2]+n1(u,i)*.15], cam:(u,x)=>({p:P3([-6.4,7.4,2.2],[-3.4,8.0,4.6],ss(0,1,x)),l:[0,-2,.1],f:mix(40,44,x),r:.4,sh:.008})} ],
 d:[ {t:0, v1:1,air:1,sun:[.55,-1,.42],cover:.70,R:1,K:0,near:1.2, slot:(i,t)=>{const sd=[1,-1,0][i],u=t-1.27-Math.abs(sd)*.16,q=u<.45?u:.45+(1-Math.exp(-(u-.45)*1.7))/1.7,b=ss(.25,1.6,u);return [sd*3.1+b*b*2.6,-17*q,1.12+Math.abs(sd)*(sd>0?.42:.1)+b*1.5,b*.85-sd*.05,b*.14,-b*.10]},
        cam:(u0,x)=>{const t=u0-.25,u=t-1.02,sh=Math.exp(-Math.abs(u-.03)*4.2)*.062+.0035,b=ss(.3,1.9,u);return {raw:1,p:[n1(t,1)*.04+n1(t*9,2)*sh,0,n1(t,3)*.03+n1(t*11,5)*sh],l:[b*2.4+n1(t*8,7)*sh*4,-10,.95+b*1.0+n1(t*9,9)*sh*4],f:58-6*ss(.6,2.3,u),rz:-b*.07}}},
     {t:3.1,v1:1,sun:null,cover:.80,R:3,K:0,dens:.028,disc:.135, slot:(i,u)=>{const y=[9.4,6.4,1.9][i]-3.0*(u-1.35),w=i===1?Math.pow(cl((u-2.9)/1.0),2.2):0;const c=[2.6,-3.3,0][i];return [mix(c,4.05,w),mix(y,-8.2,w),-w*13.35,-w*.3]}, cam:(u,x)=>({sph:[.35+.12*x,-1.05+.07*x,19-1.8*x,n1(u*5,2)*.03*(1+9*ss(3.2,3.8,u)),-.2,n1(u*6,4)*.03*(1+9*ss(3.2,3.8,u))],f:mix(26,21,x),r:0})},
     {t:7.0,v1:1,sun:[-.35,-1,.30],cover:.665,R:7,K:.35,air:.03, slot:(i,u)=>[[4.3,-3.4,.1],[-5.4,-4.2,.5],[0,0,0]][i], cam:(u,x)=>({p:P3([-2.35,2.15,.62],[-.75,2.75,1.10],ss(0,1,x)),l:P3([.55,-1.1,.02],[.25,-1.9,.05],x),f:mix(40,47,x),r:.7,sh:.010})},
     {t:9.6,v1:1,sun:[.42,-1,.30],cover:.655,R:7,K:.35,air:.06, slot:(i,u)=>[VEE[i][0]*1.05,VEE[i][1]+n1(u*.8,i)*.2,VEE[i][2]+n1(u,i)*.18], cam:(u,x)=>({p:P3([-6.2,7.6,-.7],[-2.6,8.4,3.2],ss(0,1,x)),l:[0,-2,.1],f:mix(44,52,x),r:.45,sh:.045})} ],
 c:[ {t:0,  sun:[-.4,-1,.32],cover:.60,R:8.5,K:.72, slot:(i,u)=>[[mix(1.7,.25,ss(.7,2.4,u)),mix(8.2,1.6,ss(.5,2.3,u)),mix(-3.6,-.35,ss(.6,2.0,u))],[-2.7,-5.4,.35],[2.3,-7.6,-.1]][i], cam:(u,x)=>({p:[0,8.8-x*.8,2.7],l:[0,-5,-.2],f:mix(37,43,x),r:.4,sh:.012+.03*Math.exp(-Math.pow((u-1.3)/.4,2))})},
     {t:2.8,sun:[.55,.6,.5],cover:.60,R:8,K:.75, slot:(i,u)=>[[mix(1.9,.2,ss(0,2,u)),mix(15,4.6,ss(0,2.5,u)),mix(1.6,.9,u/2.4)],[-2.5,-.6,.2],[2.4,-1.8,-.2]][i], cam:(u,x)=>({p:P3([-2.4,-18,3.0],[1.8,-13.5,3.4],ss(0,1,x)),l:[0,0,.75],f:mix(27,32,x),r:.3,sh:.012})},
     {t:5.0,sun:[.5,-.9,.42],cover:.60,R:9,K:.72, slot:(i,u)=>{const b=S5(u/1.1)*(1-S5((u-1.1)/1.2)),d=S5(u/.55)*(1-S5((u-.5)/.6)),e=S5((u-1.0)/.55)*(1-S5((u-1.6)/.7));return [[0,1.0,0,-.1*d],[-2.0-b*2.7,-5.0,.2+b*.6,-.5*d+.5*e],[2.0+b*3.5,-6.4,-b*.4,.5*d-.5*e]][i]}, cam:(u,x)=>({p:[.5*Math.cos(u),6.3,2.9],l:[0,-5,-.3],f:mix(50,43,x),r:.5,sh:.02})},
     {t:7.1,val:.76,sun:[.5,-.75,.5],cover:.61,R:8.5,K:.72, slot:(i,u)=>[[mix(.6,3.2,ss(0,1.9,u)),mix(5.2,1.8,ss(0,1.9,u)),mix(.9,-.1,ss(0,1.9,u)),.35*Math.sin(cl(u/1.9)*PI)],[-3.2,.7,.25],[0,-2.4,0]][i], cam:(u,x)=>({p:P3([7.4,-5.0,1.6],[7.4,3.0,2.9],ss(0,1,x)),l:P3([1.2,1.1,0],[.5,-.2,-.1],x),f:mix(54,44,x),r:.35,sh:.012})} ]}[VAR];
SHOTS.push(D_?{t:E0,v1:1,sun:[0,-.0001,1],cover:.70,R:8,K:.5,air:.03,disc:.135}:{t:E0,sun:SHOTS.at(-1).sun,cover:.61,R:8.5,K:.72,floor:VAR==="b"?1:0});
const END={a:{az:2.55,el:.30,vis:8.4,f:50},b:{az:-.62,el:.24,vis:8.8,f:36},c:{az:1.35,el:.22,vis:8.6,f:42},d:{az:-.75,el:.26,vis:8.6,f:46}}[VAR], AZF=D_?PI:0, ELF=D_?-PI/2:PI/2, FF=D_?19.2:14, TT=E0+5.2;
const shot=t=>{let k=0;SHOTS.forEach((s,i)=>{if(t>=s.t)k=i});return k}, endOf=k=>k+1<SHOTS.length?SHOTS[k+1].t:DUR+9;
const DL=[.8,.4,0], open=(i,t)=>1-S5((t-E0-.5-DL[i])/4.2), sweep=(i,t)=>S5((t-E0-1.0-DL[i])/3.7);
function pose(i,t,k,now=t){ const S=SHOTS[k],s=dist(Math.max(0,t))+Math.min(0,t)*BASE; t=Math.max(t,S.t); const u=t-S.t; wv=weave(now); let a,o=1;
  if(S.slot)a=S.slot(i,u); else {o=open(i,t); const F=FIN[i],q=VEE[i],oy=1-S5((t-E0-1.0-DL[i])/4.0); a=[F.x+(q[0]-F.x)*o,F.y+(q[1]-F.y)*oy+[1.25,.45,-.2][i]*Math.pow(Math.sin(PI*Math.pow(oy,.8)),1.2),q[2]*o+[.42,.2,0][i]*Math.sin(PI*o)+n1(t*.8,i)*.12*o,0]; const w=o-open(i,t+.12); a[3]=-Math.sign(q[0])*w*3.4}
  const p=on(V(a[0],a[1],a[2]),s), d=dv(s-a[1]); return {p,pitchX:0,roll:1.0*Math.tanh(d2(s-a[1])*30)+(a[3]||0)+n1(t*1.1,i*2)*.045*o,pitch:(a[5]||0)-Math.atan(d[1])+n1(t,i+7)*.015*o,yaw:(a[4]||0)+Math.atan(d[0])} }
function camera(t,k){ const S=SHOTS[k],s=dist(t); wv=weave(t); cam.up.set(0,0,1);
  if(S.cam){ const u=t-S.t,c=S.cam(u,u/(endOf(k)-S.t)),j=c.sh||0; if(c.raw){cam.position.set(...c.p);cam.lookAt(...c.l);cam.rotateZ(c.rz)} else if(c.sph){const [az,el,D,x,y,z]=c.sph; cam.up.set(-Math.sin(az)*Math.sin(el),Math.cos(az)*Math.sin(el),Math.cos(el)).negate(); cam.position.set(x+D*Math.sin(az)*Math.cos(el),y-D*Math.cos(az)*Math.cos(el),z+D*Math.sin(el)); cam.lookAt(x,y,z); S.sunD=V(x,y,z).sub(cam.position).normalize()}
    else {const L=on(V(...c.l),s); cam.position.copy(on(V(...c.p),s)); cam.position.x+=n1(t*7,1)*j; cam.position.z+=n1(t*8,4)*j; cam.lookAt(L.x+n1(t*.9,5)*.10,L.y,L.z+n1(t*.8,6)*.08); const y=c.p[1]; cam.rotateZ(-Math.tanh(d2(s-y)*30)*c.r*(c.p[1]<c.l[1]?-1:1))} cam.fov=c.f }
  else { // one unbroken move: from the chase up and over, until the formation is seen from straight above
    const x=S5((t-E0+.35)/5.6),x0=S5(.35/5.6),e=(x-x0)/(1-x0), az=AZF+END.az*(1-S5((t-E0)/5.5)),el=D_?mix(END.el,ELF,S5((t-E0+.7)/4.3)):mix(END.el,ELF,S5((t-E0+.5)/5.2)), fin=2*78.75*2/74/.62, vis=mix(END.vis,fin,S5((t-E0-1.4)/4.2))+3.0*Math.pow(Math.sin(PI*cl((t-E0)/5.3)),1.3), f=mix(END.f,FF,S5((t-E0-.2)/5.2)), E=[0,1,2].map(i=>pose(i,t,k)), hi=Math.max(...E.map((o,i)=>o.p.y+pieces[i].len/2)), lo=Math.min(...E.map((o,i)=>o.p.y-pieces[i].len/2)), wy=S5((t-E0-.3)/3), need=(hi-lo)/.744*1.14*wy, hh=Math.max(.4-Math.abs(vis-need),0)/.4, V2=Math.max(vis,need)+hh*hh*.1, D=V2/2/Math.tan(f*PI/360);
    cam.up.set(-Math.sin(az)*Math.sin(el),Math.cos(az)*Math.sin(el),Math.cos(el)); cam.position.set(D*Math.sin(az)*Math.cos(el),-D*Math.cos(az)*Math.cos(el),D*Math.sin(el)); const q=(1-e); const cy=(hi+lo)/2*wy; cam.position.y+=cy; cam.lookAt(0,cy,0); cam.fov=f }
  cam.updateProjectionMatrix() }

const Eu=new T.Euler(), qa=new T.Quaternion(), A=V(0,0,0),B=V(0,0,0),S_=V(0,0,0);
function setJets(t,k){ camera(t,k); cam.updateMatrixWorld(); const last=k===SHOTS.length-1;
  jets.forEach((J,i)=>{const D=J.userData,o=pose(i,t,k),m=last?sweep(i,t):0; J.position.copy(o.p); J.rotation.set(o.pitch,o.roll,o.yaw); D.mt.uniforms.m.value=m; const a=m*PI/2,tx=mix(D.p.tipB[0],D.p.tipA[0],1-Math.cos(a)),ty=mix(D.p.tipB[1],D.p.tipA[1],Math.sin(a)),pw=last?1-S5((t-E0-1.6)/3):1;
    D.trail.forEach((r,s)=>strip(r,[(s?1:-1)*tx,ty,0],i,t,k,15,.026,(.34+.5*cl(Math.abs(o.roll)))*pw,true)); D.burn.forEach((r,s)=>strip(r,[(s?1:-1)*.385,.52,.05],i,t,k,1.5,.11,.55*(1-S5((m-.02)/.35)),false))});
  scene.updateMatrixWorld()}
function strip(r,loc,i,t,k,L,w,p,trail){const N=r.userData.N,P=r.geometry.attributes.position,pts=[]; r.visible=p>.003; if(!r.visible)return; const p0=(wv=weave(t),pth(dist(t))), sp=speed(t);
  for(let j=0;j<N;j++){const d=j/(N-1)*L, tt=trail?t-d/sp:t, o=pose(i,tt,k,t); A.set(...loc).applyQuaternion(qa.setFromEuler(Eu.set(o.pitch,o.roll,o.yaw,"ZXY"))).add(o.p); if(trail){const a=pth(dist(t)-d); A.x+=a[0]-p0[0]; A.z+=a[1]-p0[1]; A.y+=d} else {S_.set(0,d,0).applyQuaternion(qa);A.add(S_)} pts.push(A.clone())}
  for(let j=0;j<N;j++){const a=pts[Math.max(0,j-1)],b=pts[Math.min(N-1,j+1)]; S_.subVectors(b,a); B.subVectors(cam.position,pts[j]); const nr=Math.min(1,B.length()/5); S_.cross(B).normalize().multiplyScalar(w*nr*nr*(1+(trail?6:1.5)*j/(N-1))); P.setXYZ(j*2,pts[j].x-S_.x,pts[j].y-S_.y,pts[j].z-S_.z); P.setXYZ(j*2+1,pts[j].x+S_.x,pts[j].y+S_.y,pts[j].z+S_.z)} P.needsUpdate=true; r.material.uniforms.pow_.value=p}

/* ── full-screen passes ── */
const F=T.HalfFloatType, rt=(w,h,o={})=>new T.WebGLRenderTarget(w,h,{type:F,minFilter:T.LinearFilter,magFilter:T.LinearFilter,...o});
const jr=rt(W,Hh,{samples:4}); jr.depthTexture=new T.DepthTexture(W,Hh,T.FloatType);
const cw=Math.round(W*CS),ch=Math.round(Hh*CS), cr=rt(cw,ch), acc=[rt(W,Hh,{type:T.FloatType}),rt(W,Hh,{type:T.FloatType})], bl=[4,4,16,16].map(d=>rt(Math.ceil(W/d),Math.ceil(Hh/d)));
const qs=new T.Scene(),qc=new T.OrthographicCamera(-1,1,1,-1,0,1),qm=new T.Mesh(new T.PlaneGeometry(2,2)); qm.frustumCulled=false; qs.add(qm);
const pass=(fs,u)=>new T.ShaderMaterial({glslVersion:T.GLSL3,vertexShader:"out vec2 uv_;void main(){uv_=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"precision highp float;precision highp sampler3D;in vec2 uv_;out vec4 o;"+fs,uniforms:u,depthTest:false,depthWrite:false});
const run=(m,t)=>{qm.material=m;R.setRenderTarget(t);R.render(qs,qc)};
const U=o=>Object.fromEntries(Object.entries(o).map(([k,v])=>[k,{value:v}]));
const cloud=pass(LOOK+`uniform sampler3D vol;uniform sampler2D dep;uniform mat4 iP,cM;uniform vec3 cp,sun;uniform vec2 shock;uniform float rr;uniform float moonP,cv,cor,dia,skyB,ambB,valK,airD,airK,haze,wv,topC,floor_,disc,scr,seed,t,settle,clearR,clearK,cover,nearC,nf,ff,asp,dens;
vec2 pth(float s){return wv*vec2(9.*sin(s*.050)+1.6*sin(s*.097+1.3),2.4*sin(s*.061+.8));}
float map(vec3 p,bool fine){ vec2 p0=pth(scr); vec3 q=p+vec3(p0.x,-scr,p0.y); // the air moves past us
  float b=texture(vol,q*.0135+vec3(0.,0.,.3)).r, w=texture(vol,q*.041+vec3(.2)).g; float base=(b-.5)*1.75+.475+w*.40-cover;
  float lay=.10*sin(p.z*.35+b*4.); base+=lay; base+=floor_*smoothstep(-1.6,-5.5,p.z)*.55-topC*smoothstep(-3.5,-.5,p.z); if(base<-.05)return 0.;
  if(fine){base-=(1.-texture(vol,q*.135).g)*.17; base-=(1.-texture(vol,q*.37+.4).r)*.09;}
  vec2 tc=(p.xz-(pth(scr-p.y)-p0))*vec2(1.,1.3); float rw=length(tc)+(texture(vol,q*.021+.6).r-.5)*8.+(w-.4)*3.; base-=smoothstep(clearR,clearR*.4,rw)*clearK*1.5;
  return clamp(base*5.5,0.,1.);}
float hs(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
void main(){ vec4 h=iP*vec4(uv_*2.-1.,1.,1.); vec3 vd=normalize(h.xyz/h.w), rd=normalize(mat3(cM)*vd);
  float z=texture(dep,uv_).r; float ez=2.*nf*ff/(ff+nf-(z*2.-1.)*(ff-nf)); float tm=z>=1.?1e4:ez/max(-vd.z,.01);
  float mu=dot(rd,sun); float sky=clamp(skyB+rd.z*-.10+.42*pow(max(mu,0.),3.)+.35*pow(max(mu,0.),24.),0.,1.12); vec3 bg=ramp(sky)*.8+CHAMP*pow(max(mu,0.),180.)*1.2; float ring_=1.; if(disc>0.&&mu>.2){ vec3 sx=normalize(cross(vec3(0.,1.,.013),sun)),sy=cross(sun,sx); vec2 e=vec2(dot(rd,sx),dot(rd,sy))/mu; float an=length(e),out_=max(an-disc*rr,0.); vec2 md=vec2(-.80,.60); ring_=smoothstep(disc*rr*1.03,disc*rr*.90,an); float body=smoothstep(disc,disc*.972,an), moon=smoothstep(disc*1.03,disc*1.008,length(e-md*moonP*disc*2.05)); bg*=1.-.93*cv; bg+=((CHAMP*1.9+AMB*.8)*body*(1.-moon)+(ORA*.9+AMB*.25)*exp(-max(an-disc,0.)*7.)*(1.-.96*cv)); bg=mix(bg,DARK*.12,max(body*cv*moon,smoothstep(disc*rr*1.004,disc*rr*.98,an)*smoothstep(.03,0.,moonP))); vec2 dr=e/max(an,1e-4); float ray=texture(vol,vec3(dr*.34,.2+t*.03)).r*1.5+texture(vol,vec3(dr*.9,.55)).g*.7-.55, rim=smoothstep(disc*rr*.985,disc*rr*1.012,an); bg+=cor*rim*((CHAMP*2.3)*exp(-out_*95.)+(AMB*1.15+CHAMP*.25)*exp(-out_*(34.-12.*ray))*(.45+.9*ray)+ORA*.30*exp(-out_*8.5)*(.5+.7*ray)); bg+=shock.y*(AMB*.8+CHAMP*.35)*exp(-pow((an-shock.x)/(.012+shock.x*.10),2.)); float g=length(e+md*disc); bg+=dia*(CHAMP*3.*exp(-g*60.)+(AMB*1.2+CHAMP*.5)*exp(-g*15.)); }
  vec3 gb=gradientBg(vec2(uv_.x,1.-uv_.y),asp,t); bg=mix(bg,gb,settle*ring_);
  float far=min(tm,62.),j=fract(hs(gl_FragCoord.xy)+seed*.61803); float Tm=1.; vec3 L=vec3(0.); float ph=.35+1.25*pow(max(mu,0.),4.)+.25*max(-mu,0.);
  float s=nearC; for(int i=0;i<STEPS;i++){ float ds=.16+s*.062; float x=s+ds*j; if(x>far||Tm<.02)break; vec3 p=cp+rd*x; float d=map(p,true)*dens*mix(airK,1.,smoothstep(airD*.55,airD*1.25,x))*smoothstep(62.,38.,x);
    if(d>.003){ float sh=map(p+sun*.7,true)*.8+map(p+sun*2.,false)*1.5+map(p+sun*4.6,false)*2.6; float li=exp(-sh*.85); float amb=ambB+.16*clamp(p.z*.10+.5,0.,1.);
      float val=clamp(amb+li*(.62+ph*.42),0.,1.15)*valK; vec3 c=ramp(val)*(.62+li*.85); c=mix(c,ramp(sky)*.62,1.-exp(-x*haze)); float a=1.-exp(-d*ds*2.1); L+=Tm*a*c; Tm*=1.-a; }
    s+=ds; }
  o=vec4(L+(z>=1.?bg*Tm:vec3(0.)),z>=1.?0.:Tm); }`.replaceAll("STEPS",STEPS),U({vol:tex,dep:jr.depthTexture,iP:new T.Matrix4(),cM:new T.Matrix4(),cp:V(0,0,0),sun:V(0,0,1),scr:0,seed:0,t:0,settle:0,clearR:-9,clearK:1.5,cover:.6,nearC:.2,nf:.05,ff:400,asp:W/Hh,dens:1,shock:new T.Vector2(),rr:1,moonP:1,cv:0,cor:0,dia:0,skyB:.34,ambB:.15,valK:1,airD:1,airK:0,haze:.03,wv:1,topC:0,floor_:0,disc:0}));
// jets over clouds: far side of the depth edge handled by the MSAA resolve (w = coverage)
const comp=pass(LOOK+`uniform sampler2D J,C,P,dep;uniform float w,settle,asp;uniform vec2 px;void main(){vec4 j=texture(J,uv_);vec2 q=uv_; vec4 c=texture(C,q); float cov=clamp(j.a,0.,1.);
  // clouds are half-res: near a silhouette pick the neighbour that belongs to the same side
  vec4 cj=c,cb=c; float wj=0.,wb=0.; vec4 sj=vec4(0.),sb=vec4(0.); for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){vec4 k=texture(C,q+vec2(x,y)*px*2.);float f=step(.0005,k.a)*step(texture(dep,q+vec2(x,y)*px*2.).r,.99999);sj+=k*f;wj+=f;sb+=k*(1.-f);wb+=1.-f;} if(wj>0.)cj=sj/wj; if(wb>0.)cb=sb/wb;
  vec3 g=j.rgb; vec3 col=mix(cb.rgb,cj.rgb,cov); float tr=mix(.8,cj.a,cov);
  col+=g*tr; o=vec4(texture(P,uv_).rgb+col*w,1.);}`,U({J:jr.texture,C:cr.texture,P:null,dep:jr.depthTexture,w:1,settle:0,asp:1,px:new T.Vector2(1/W,1/Hh)}));
const bright=pass("uniform sampler2D A;uniform float th;void main(){vec3 c=texture(A,uv_).rgb;float m=max(c.r,max(c.g,c.b));o=vec4(min(c*smoothstep(th,th+.7,m),vec3(6.)),1.);}",U({A:null,th:.78}));
const blur=pass("uniform sampler2D A;uniform vec2 d;void main(){vec3 c=vec3(0.);float s=0.;for(int i=-10;i<=10;i++){float w=exp(-float(i*i)/36.);c+=texture(A,uv_+d*float(i)).rgb*w;s+=w;}o=vec4(c/s,1.);}",U({A:null,d:new T.Vector2()}));
const post=pass(LOOK+`uniform sampler2D A,B,C;uniform float fr,vig,exp_,white,fade,bars,asp;uniform vec2 res;
float r1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);} float gs(vec2 p){return r1(p)+r1(p+17.3)+r1(p+41.9)-1.5;}
float gn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(gs(i),gs(i+vec2(1,0)),f.x),mix(gs(i+vec2(0,1)),gs(i+vec2(1,1)),f.x),f.y);}
void main(){vec3 c=texture(A,uv_).rgb*exp_; c+=texture(B,uv_).rgb*(.15+.11*vig)+texture(C,uv_).rgb*(.05+.09*vig); c+=white*(CHAMP*.6+AMB*.5);
 vec2 q=(uv_-.5)*vec2(asp,1.); c*=1.-vig*.55*smoothstep(.35,1.15,length(q)); c=c/(1.+max(c-.72,0.)*.85); c=pow(clamp(c,0.,1.),vec3(1./2.2));
 float l=dot(c,vec3(.333)); float k=res.y/1080.; vec2 g=gl_FragCoord.xy/max(k,.6); float n=gn(g*.72+fr*13.7)*1.25+gs(floor(g)+fr*7.1)*.55; c+=n*.054*(.5+.9*sqrt(l)); c*=fade; c*=step(bars,uv_.y)*step(bars,1.-uv_.y); o=vec4(c,1.);}`,U({A:null,B:bl[1].texture,C:bl[3].texture,fr:0,vig:1,exp_:1,white:0,fade:1,bars:0,asp:W/Hh,res:new T.Vector2(W,Hh)}));


export function render(f){ const t0=f/FPS,k=shot(t0),S=SHOTS[k],last=k===SHOTS.length-1; let a=0; R.setRenderTarget(acc[0]); R.setClearColor(0,1); R.clear();
  const settle=D_?S5((t0-TT-.9)/1.7):ss(SET-2.9,SET-.5,t0), sub=t0>SET+.3?Math.max(2,SUB>>1):D_&&((t0>.95&&t0<2.15)||(t0>6.6&&t0<6.99))?SUB*3:(VAR==="a"&&t0>.5&&t0<1.8)?SUB*2:SUB;
  envT.value=last?(t0-DUR)/LOOP:.12+t0*.03; dim.value=last&&D_?mix(1,.05,S5((t0-E0-1.3)/2.2)):S.disc?.04:1; chrome.value=D_?S5((t0-TT+1.25)/2.1):S5((t0-SET+3.1)/3.0); gleam.value=!last?-99:D_?mix(-9,8,ss(TT+.5,TT+3.2,t0)):mix(-9,8,ss(SET-.45,SET+1.7,t0));
  for(let s=0;s<sub;s++){ const t=Math.min(t0+(s+.5)/sub*.5/FPS,endOf(k)-1e-3); setJets(t,k);
    const jx=((s*.7549)%1-.5)/W*2,jy=((s*.5698)%1-.5)/Hh*2; cam.projectionMatrix.elements[8]+=jx; cam.projectionMatrix.elements[9]+=jy; cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
    const sd=S.sun?V(...S.sun).normalize():S.sunD.clone(); if(last&&!D_)sd.lerp(V(.5,.35,.75).normalize(),S5((t-E0)/4)).normalize(); sunV.value.copy(sd).transformDirection(cam.matrixWorldInverse); upV.value.set(0,0,1).transformDirection(cam.matrixWorldInverse);
    R.setRenderTarget(jr); R.setClearColor(0,0); R.clear(); R.render(scene,cam); R.render(glow,cam);
    const u=cloud.uniforms,e=last?S5((t-E0-.6)/3.2):0, cutP=SHOTS.slice(1,-1).reduce((q,c)=>q+Math.exp(-Math.pow((t-c.t)/.10,2)),0); u.iP.value.copy(cam.projectionMatrixInverse); u.cM.value.copy(cam.matrixWorld); u.cp.value.copy(cam.position); u.sun.value.copy(sd); u.scr.value=dist(t); u.wv.value=weave(t); u.seed.value=f*7+s; u.settle.value=settle; u.t.value=(t0-DUR)/LOOP;
    u.cover.value=mix(S.cover,D_?.72:.68,e); u.disc.value=S.disc||0; u.floor_.value=(S.floor||0)*(1-e); u.topC.value=D_?0:e*1.2; u.clearR.value=S.R; u.clearK.value=S.K*(1-.85*Math.min(1,cutP))*(1-e*.6); u.nearC.value=last?mix(.3,Math.max(.3,cam.position.length()-7),S5((t-E0-1)/2.4)):.25; u.dens.value=last?(D_?mix(1,.34,e)*(1-S5((t-TT+1.3)/2.2)):1-ss(SET-2.2,SET-.2,t)):(S.dens||1); u.haze.value=S.v1?(S.disc&&!last?.002:mix(.012,.002,e)):S.disc?.002:mix(.028,.006,e); u.valK.value=S.v1?1:mix(S.val||.92,.70,e); u.skyB.value=S.v1&&!(S.disc&&!last)?mix(.26,.34,last?e:0):.34; u.ambB.value=S.v1&&!(S.disc&&!last)?.10:.15; { const q=cl((t-TT+2.5)/2.5), m=last?1-(q*.55+.45*S5(q)):1, after=t-TT; u.moonP.value=m; u.cv.value=last?S5((1-m-.35)/.65):0; u.cor.value=last?S5((t-TT+.35)/.5)*(1+.55*Math.exp(-Math.max(0,after)*2.6))*(1-.75*S5((after-1.6)/2)):0; u.rr.value=1+3.0*Math.pow(S5((after-1.05)/3.3),1.15); u.dia.value=last?Math.exp(-Math.pow((after+.16)/.17,2))*1.25:0; u.shock.value.set(.135+Math.max(0,after)*.34*(1+Math.max(0,after)*.3),after>0?.62*Math.exp(-after*2.1)*(1-Math.exp(-after*18)):0) } u.airD.value=Math.min(...jets.map(J=>J.position.distanceTo(cam.position)))+1; u.airK.value=S.v1&&S.air!=null?(S.air===1?1:Math.min(1,S.air+cutP*.9)):S.disc?0:Math.min(1,.05+cutP*.9); if(S.near)u.nearC.value=S.near; if(D_&&last){u.airD.value=mix(u.airD.value,Math.max(...jets.map(J=>J.position.distanceTo(cam.position)))*1.9+3,S5((t-E0+.4)/1.2));}
    run(cloud,cr); comp.uniforms.P.value=acc[a].texture; comp.uniforms.w.value=1/sub; run(comp,acc[1-a]); a=1-a }
  bright.uniforms.A.value=acc[a].texture; run(bright,bl[0]); const Bl=(s,d,x,y)=>{blur.uniforms.A.value=s.texture;blur.uniforms.d.value.set(x,y);run(blur,d)}; Bl(bl[0],bl[1],1/bl[0].width,0);Bl(bl[1],bl[0],0,1/bl[0].height); Bl(bl[0],bl[3],1/bl[2].width,0);Bl(bl[3],bl[2],0,1/bl[2].height); Bl(bl[2],bl[3],1.6/bl[2].width,0);Bl(bl[3],bl[2],0,1.6/bl[2].height);
  const p=post.uniforms; p.A.value=acc[a].texture;p.B.value=bl[0].texture;p.C.value=bl[2].texture;p.fr.value=f%997;{const q=D_&&last?S5((t0-TT+1.0)/1.0):0; p.vig.value=(1-settle)*(1-.8*q);p.exp_.value=mix(1.12,1,Math.max(settle,q));}p.white.value=D_&&last&&t0>TT?Math.exp(-(t0-TT)*3.2)*.05:0;p.fade.value=ss(0,.45,t0); p.bars.value=Math.max(0,(1-W/Hh/2.39)/2)*(1-(D_?S5((t0-TT+.5)/2.6):S5((t0-SET+2.2)/2.4))); run(post,null)}
window.render=render; window.FR=Math.round((DUR+(Q.has("loop")?LOOP:0))*FPS);
const list=Q.get("f")?Q.get("f").split(",").map(Number):Array.from({length:window.FR-(+Q.get("from")||0)},(_,i)=>i+(+Q.get("from")||0)), out=Q.get("out")||"test"; const st=performance.now();
for(const f of list){render(f); const b=await new Promise(r=>R.domElement.toBlob(r,"image/png")); await fetch(`/frame?out=${out}&f=${f}`,{method:"POST",body:b})}
const gi=R.getContext().getExtension("WEBGL_debug_renderer_info"); await fetch("/log",{method:"POST",body:`DONE ${list.length} frames ${Math.round((performance.now()-st)/list.length)}ms each on ${R.getContext().getParameter(gi.UNMASKED_RENDERER_WEBGL)}`}); await fetch("/done");
