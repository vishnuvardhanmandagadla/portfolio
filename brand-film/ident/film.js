import * as T from "three";
const Q=new URLSearchParams(location.search), W=+Q.get("w")||960, Hh=+Q.get("h")||540, FPS=24, SUB=+Q.get("sub")||4, CS=+Q.get("cs")||.5, STEPS=+Q.get("steps")||44, OA=Q.has("oa")?+Q.get("oa"):90, LOOP=5;
const DUR=10.6, CUT1=2.75, CUT2=5.35, LOCK=8.2, V=(x,y,z)=>new T.Vector3(x,y,z);
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)}, mix=(a,b,t)=>a+(b-a)*t, io=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2}, n1=(t,s)=>Math.sin(t*1.7+s)*.5+Math.sin(t*3.1+s*2.3)*.3+Math.sin(t*6.7+s*4.1)*.2;
const R=new T.WebGLRenderer({antialias:false,preserveDrawingBuffer:true,powerPreference:"high-performance"}); R.setSize(W,Hh); R.outputColorSpace=T.LinearSRGBColorSpace; R.autoClear=false; document.body.append(R.domElement);
window.onerror=(m,u,l)=>fetch("/log",{method:"POST",body:"ERR "+m+" "+l});
R.debug.onShaderError=(gl,p,v,f)=>fetch("/log",{method:"POST",body:"SHADER "+gl.getShaderInfoLog(v)+gl.getShaderInfoLog(f)});
const pieces=await (await fetch("/pieces.json")).json(), vol=new Uint8Array(await (await fetch("/volume.bin")).arrayBuffer());
const tex=new T.Data3DTexture(vol,96,96,96); tex.format=T.RGFormat; tex.type=T.UnsignedByteType; tex.minFilter=tex.magFilter=T.LinearFilter; tex.wrapS=tex.wrapT=tex.wrapR=T.RepeatWrapping; tex.unpackAlignment=1; tex.needsUpdate=true;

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
const JV=`varying vec3 vN,vP; varying vec3 vL; uniform float sz; void main(){vL=position; vec3 p=position*vec3(1.,1.,sz),n=normalize(vec3(normal.xy,normal.z/sz)); vec4 m=modelViewMatrix*vec4(p,1.); vP=m.xyz; vN=normalize(mat3(modelViewMatrix)*n); gl_Position=projectionMatrix*m;}`;
const JF=LOOK+`varying vec3 vN,vP,vL; uniform float envT,top,glass,flat_,warm,heat,flash; uniform vec3 sunV;
float band(float e,float c,float w){return exp(-pow(abs((e-c)/w),3.636));}
vec3 studio(vec3 d){
  float az=atan(d.x,d.z),el=asin(clamp(d.y,-1.,1.)),a=az+TAU*envT;
  float e=el+(.17*sin(2.*a+1.2)+.09*sin(3.*a-TAU*envT+el*2.))*pow(max(cos(el),1e-4),.8);
  #define SD(c,p) pow(.5+.5*cos(a-(c)),p)
  vec3 c=.55*BURG+smoothstep(-1.2,1.3,e)*.10*CHAMP;
  c+=band(e,.98,.17)*(.55+.9*SD(.3,1.5))*PEARL*1.15; c+=band(e,.42,.13)*(.35+1.1*SD(-1.2,2.))*PEARL*1.1; c+=band(e,.12,.05)*.8*CHAMP;
  c+=band(e,-.30,.15)*(.2+SD(1.9,1.4))*AMB*1.5; c+=band(e,-.62,.09)*(.35+.9*SD(-.4,1.5))*PEARL; c+=band(e,-1.,.20)*(.5+.8*SD(2.6,1.3))*ORA*1.7;
  c+=smoothstep(-1.12,-1.45,e)*.8*(BURNT*1.5+ORA*.35); c+=SD(2.4,5.)*smoothstep(1.2,-.2,abs(el))*.95*ORA*1.5; c+=SD(-1.5,14.)*smoothstep(1.3,.2,abs(el))*.9*PEARL*1.5; return c;}
void main(){ vec3 n=normalize(vN),v=normalize(-vP); if(dot(n,v)<0.)n=-n; float Z=clamp(dot(n,v),0.,1.);
  vec3 r=reflect(-v,n); vec3 c=studio(r);
  float l=dot(c,vec3(.2126,.7152,.0722)); vec3 cop=l*(ORA*1.55+AMB*.55)+max(l-.62,0.)*CHAMP*1.1+BURG*.12; c=mix(c,cop,top*.80);
  c*=.30+.70*smoothstep(0.,.42,Z); float fr=pow(max(1.-Z,0.),4.); c+=fr*(ORA*.55+CHAMP*.12);
  // in flight: lit by the burning sky instead of the studio
  float s=max(dot(r,sunV),0.); c=mix(c,c*vec3(.92,.62,.46)*.60+AMB*pow(s,8.)*.7+CHAMP*pow(s,90.)*4.+fr*AMB*.8,warm);
  if(glass>.5){c=DARK*.6+studio(r)*.22+CHAMP*pow(s,40.)*3.+fr*AMB*1.2;}
  c+=heat*(AMB*3.+CHAMP*1.5)*smoothstep(.2,1.,Z); c+=flash*(CHAMP*.9+c*1.6);
  gl_FragColor=vec4(c,1.);}`;
const sunV={value:V(0,0,1)}, warm={value:1}, envT={value:0}, flash=[0,1,2].map(()=>({value:0}));
const mat=(o={})=>new T.ShaderMaterial({vertexShader:JV,fragmentShader:JF,side:T.DoubleSide,uniforms:{sz:{value:1},envT,top:{value:0},glass:{value:0},flat_:{value:0},warm,heat:{value:0},flash:{value:0},sunV,...o}});

/* ── the three jets: each is a logo piece, plus parts that fold away before the lock ── */
const scene=new T.Scene(), jets=pieces.map((p,i)=>{
  const g=new T.BufferGeometry(); g.setAttribute("position",new T.Float32BufferAttribute(p.pos,3)); g.setAttribute("normal",new T.Float32BufferAttribute(p.nor,3)); g.setIndex(p.idx);
  const J=new T.Group(), top=i===0?1:0, m=mat({top:{value:top},flash:flash[i]}), body=new T.Mesh(g,m), parts=new T.Group(); J.add(body,parts);
  const nose=-p.len/2, pm=mat({top:{value:top}}), gl=mat({glass:{value:1}}), hot=mat({heat:{value:1}});
  const add=(geo,ma,x,y,z)=>{const q=new T.Mesh(geo,ma);q.position.set(x,y,z);parts.add(q);return q};
  // fuselage: a long needle through the wing
  const L=p.len*1.28, prof=[]; for(let k=0;k<=40;k++){const u=k/40; prof.push(new T.Vector2(.165*Math.pow(Math.sin(Math.PI*Math.min(1,Math.pow(u,.72)*.86+.004)),.85)+.002,(u-.5)*L))}
  const f=add(new T.LatheGeometry(prof,40),pm,0,nose+L*.5-.42,.05); f.scale.z=.95;
  const c=add(new T.SphereGeometry(1,32,20),gl,0,nose+.32,.17); c.scale.set(.085,.33,.10); c.rotation.x=-.06;
  const tail=nose+L-.42, eng=[];
  for(const s of[-1,1]){
    const sh=new T.Shape(); sh.moveTo(0,0); sh.lineTo(0,.62); sh.lineTo(.46,.74); sh.lineTo(.46,.5); sh.closePath();
    const fin=add(new T.ExtrudeGeometry(sh,{depth:.02,bevelEnabled:true,bevelSize:.012,bevelThickness:.012,bevelSegments:3}),pm,s*.17,tail-.78,.06); fin.rotation.set(0,-Math.PI/2+s*.42,0);
    const e=add(new T.CylinderGeometry(.095,.115,.5,28,1,true),pm,s*.135,tail-.2,.02); const h=add(new T.SphereGeometry(.082,20,12),hot,s*.135,tail-.02,.02); h.scale.y=.4; eng.push([s*.135,tail+.04,.02]);
  }
  J.userData={p,m,pm,parts,i,eng,tips:[[-1,p.len*(i?.5:.5)-.02,0],[1,p.len*.5-.02,0]],fin:V(p.c[0],p.c[1],0)}; J.rotation.order="YXZ"; scene.add(J); return J});

/* glow: afterburners (camera-facing cones) and wingtip vapour */
const glow=new T.Scene(), GF=LOOK+`varying vec2 vU; uniform float pow_,kind,tt; float h(float x){return fract(sin(x*91.7)*4731.3);} void main(){float x=clamp(abs(vU.x*2.-1.),0.,1.),y=clamp(vU.y,0.,1.); float a;vec3 c;
 if(kind<.5){float w=mix(.95,.16,pow(y,.7)); a=(1.-smoothstep(0.,w,x))*pow(1.-y,1.5); float dia=.6+.4*sin(y*38.-tt*3.); float core=(1.-smoothstep(0.,w*.5,x))*pow(1.-y,2.2); c=(ORA*2.2+AMB*1.4)*a+(CHAMP*3.4)*core*dia;}
 else {a=pow(1.-x,1.6)*pow(1.-y,1.35)*smoothstep(0.,.03,y); c=(CHAMP*.55+AMB*.45)*a;}
 gl_FragColor=vec4(c*pow_,0.);}`;
const ribbon=(kind,N)=>{const g=new T.BufferGeometry(),pos=new Float32Array(N*6),uv=new Float32Array(N*4),ix=[]; for(let k=0;k<N;k++){uv.set([0,k/(N-1),1,k/(N-1)],k*4); if(k<N-1)ix.push(k*2,k*2+1,k*2+2,k*2+1,k*2+3,k*2+2)} g.setAttribute("position",new T.BufferAttribute(pos,3)); g.setAttribute("uv",new T.BufferAttribute(uv,2)); g.setIndex(ix);
  const m=new T.Mesh(g,new T.ShaderMaterial({vertexShader:"varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:GF,uniforms:{pow_:{value:1},kind:{value:kind},tt:{value:0}},transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneFactor,blendEquation:T.AddEquation})); m.frustumCulled=false; m.userData.N=N; glow.add(m); return m};
jets.forEach(J=>{J.userData.trail=[ribbon(1,40),ribbon(1,40)]; J.userData.burn=[ribbon(0,24),ribbon(0,24)]});
const cam=new T.PerspectiveCamera(40,W/Hh,.05,400);

/* ── choreography ── flight is towards -Y, up is +Z; the clouds stream past (scroll) */
const shot=t=>t<CUT1?0:t<CUT2?1:2;
function pose(i,t){ // position, bank, pitch, yaw
  const k=shot(t), side=[1,-1,0][i];
  if(k===0){const u=t-1.02-Math.abs(side)*.14, y=-17*u-1.6*Math.max(0,u)*Math.max(0,u)*0, b=ss(.25,1.5,u); return {p:V(side*2.15+(b*b*2.4),y,1.02+Math.abs(side)*.28*(side>0?1:-.6)+b*1.1),roll:-b*.95+side*.06+n1(t,i)*.05,pitch:b*.12,yaw:-b*.16}}
  if(k===1){const u=t-CUT1, b=ss(.75,1.9,u); return {p:V(side*2.0+n1(t*.7,i*3)*.12,Math.abs(side)*1.9+n1(t*.6,i)*.2-.3,Math.abs(side)*-.18+n1(t*.8,i+5)*.12+b*.25*side),roll:mix(.12,-.72,b)+n1(t*1.2,i)*.05+side*.03,pitch:.05*n1(t,i),yaw:-.05*b}}
  // shot 3: vee formation closes up into the stack; order of landing: front, middle, top
  const at=[LOCK,LOCK-.42,LOCK-.84][i], u=t-CUT2, F=jets[i].userData.fin, open=1-io((t-(at-1.05))/1.05), far=1-ss(0,1.7,u);
  const vee=[V(2.35,1.35,.35),V(-2.35,1.0,.15),V(0,-1.1,0)][i], q=vee.multiplyScalar(open); const hit=t>at?Math.exp(-(t-at)*13)*Math.sin((t-at)*34)*.05:0;
  return {p:V(F.x+q.x,F.y+q.y+far*10+hit+(open*(1-open))*1.2,q.z+n1(t,i)*.10*open),roll:open*(Math.sin((t-at)*2.2+i)*.42*(1-ss(LOCK-1.4,LOCK-.3,t))+side*-.35*Math.sin(open*3.14)),pitch:open*.03,yaw:open*side*.04}}
function camera(t){const k=shot(t); cam.up.set(0,0,1); let f=40;
  if(k===0){const u=t-1.02, sh=Math.exp(-Math.abs(u-.03)*5)*.05; cam.position.set(n1(t,1)*.04+n1(t*9,2)*sh,0,n1(t,3)*.03+n1(t*11,5)*sh); const b=ss(.3,1.7,u); cam.lookAt(b*2.6+n1(t*8,7)*sh*4,-10,.95+b*.7+n1(t*9,9)*sh*4); f=58; if(u>0)cam.rotateZ(b*-.07)}
  else if(k===1){const u=(t-CUT1)/(CUT2-CUT1), a=mix(-2.15,-.80,io(u*.86+.07)), d=mix(6.6,6.9,ss(0,1,u)); cam.position.set(Math.cos(a+Math.PI/2)*-d*0+Math.sin(a)*d,-Math.cos(a)*d*1,mix(-.9,1.9,ss(0,1,u))); cam.lookAt(n1(t*2,1)*.05+mix(-.7,.1,u),mix(-.2,.75,u)+n1(t*3,2)*.04,n1(t*2.6,3)*.05); f=mix(33,41,u); cam.rotateZ(mix(.14,-.12,u))}
  else {const u=t-CUT2, th=mix(.035,Math.PI/2,io((t-(CUT2+.55))/2.0)); f=mix(46,14,io((t-(CUT2+1.0))/2.6)); const vis=mix(mix(4.6,8.6,ss(CUT2+.2,CUT2+1.5,t)),2*78.75*2/74/.62,ss(LOCK-1.7,LOCK,t)), D=vis/2/Math.tan(f*Math.PI/360), pu=t>LOCK?Math.exp(-(t-LOCK)*9)*.012:0; const D2=D*(1-pu);
    const sh=[LOCK,LOCK-.42,LOCK-.84].reduce((s,h)=>s+(t>h?Math.exp(-(t-h)*10)*(h===LOCK?.03:.012):0),0), jy=n1(t*14,1)*sh, jx=n1(t*13,4)*sh;
    cam.up.set(0,Math.sin(th),Math.cos(th)); cam.position.set(jx,-Math.cos(th)*D2+jy,Math.sin(th)*D2); cam.lookAt(jx,jy,0)}
  cam.fov=f; cam.updateProjectionMatrix()}
const speed=t=>t<CUT1?17:t<CUT2?21:mix(20,1.2,ss(LOCK-1.6,LOCK+.15,t)); const SC=[0]; for(let k=1;k<=DUR*240+9;k++)SC.push(SC[k-1]+speed(k/240)/240); const scroll=t=>SC[Math.max(0,Math.min(SC.length-1,Math.round(t*240)))];

const E=new T.Euler(), qa=new T.Quaternion();
function setJets(t){const k=shot(t); camera(t); cam.updateMatrixWorld(); const gone=ss(LOCK-1.55,LOCK-.75,t), settle=ss(LOCK-.9,LOCK+.1,t);
  jets.forEach((J,i)=>{const D=J.userData,o=pose(i,t); J.position.copy(o.p); J.rotation.set(o.pitch,o.roll,o.yaw); const g=k<2?0:ss(LOCK-1.65+i*.05,LOCK-.95+i*.05,t); D.parts.visible=g<.995; D.parts.scale.set(1-g*.85,1-g*.85,Math.max(.01,1-g)); D.parts.position.set(0,-g*D.p.len*.17,-g*.08);
    const z=k<2?.34:mix(.34,1.0,ss(LOCK-1.3,LOCK-.2,t)); D.m.uniforms.sz.value=z; J.updateMatrixWorld();
    const pw=k<2?1:1-ss(LOCK-2.2,LOCK-1.35,t);
    D.trail.forEach((r,s)=>strip(r,D.tips[s],i,t,k===0?16:9,.035,(k===0?.8:k===1?.75:.9)*(k<2?1:1-ss(LOCK-1.7,LOCK-.5,t)),.55));
    D.burn.forEach((r,s)=>{const L=(k===0?1.9:1.5)*(.9+.12*Math.sin(t*170+s+i)); strip(r,D.eng[s],i,t,L,.13,pw*1.25,0); r.material.uniforms.tt.value=t*60})});
  scene.updateMatrixWorld()}
const A=V(0,0,0),B=V(0,0,0),S=V(0,0,0);
function strip(r,loc,i,t,L,w,p,grow){const N=r.userData.N,P=r.geometry.attributes.position,pts=[]; for(let k=0;k<N;k++){const u=k/(N-1),d=u*L; let tt=t-d/speed(t); if(shot(tt)!==shot(t))tt=[0,CUT1,CUT2][shot(t)]+1e-4; const o=pose(i,grow?tt:t); A.set(...loc).applyQuaternion(qa.setFromEuler(E.set(o.pitch,o.roll,o.yaw,"YXZ"))).add(o.p); if(grow)A.y+=d+Math.min(0,0); else {S.set(0,d,0).applyQuaternion(qa);A.add(S)} pts.push(A.clone())}
  if(grow){const y0=pts[0].y; for(let k=0;k<N;k++)pts[k].y=y0+k/(N-1)*L}
  for(let k=0;k<N;k++){const a=pts[Math.max(0,k-1)],b=pts[Math.min(N-1,k+1)]; S.subVectors(b,a); B.subVectors(cam.position,pts[k]); S.cross(B).normalize().multiplyScalar(w*(1+grow*8*k/(N-1))*(grow?.8:1)); P.setXYZ(k*2,pts[k].x-S.x,pts[k].y-S.y,pts[k].z-S.z); P.setXYZ(k*2+1,pts[k].x+S.x,pts[k].y+S.y,pts[k].z+S.z)} P.needsUpdate=true; r.material.uniforms.pow_.value=p; r.visible=p>.003}

/* ── full-screen passes ── */
const F=T.HalfFloatType, rt=(w,h,o={})=>new T.WebGLRenderTarget(w,h,{type:F,minFilter:T.LinearFilter,magFilter:T.LinearFilter,...o});
const jr=rt(W,Hh,{samples:4}); jr.depthTexture=new T.DepthTexture(W,Hh,T.FloatType);
const cw=Math.round(W*CS),ch=Math.round(Hh*CS), cr=rt(cw,ch), acc=[rt(W,Hh,{type:T.FloatType}),rt(W,Hh,{type:T.FloatType})], bl=[4,4,16,16].map(d=>rt(Math.ceil(W/d),Math.ceil(Hh/d)));
const qs=new T.Scene(),qc=new T.OrthographicCamera(-1,1,1,-1,0,1),qm=new T.Mesh(new T.PlaneGeometry(2,2)); qm.frustumCulled=false; qs.add(qm);
const pass=(fs,u)=>new T.ShaderMaterial({glslVersion:T.GLSL3,vertexShader:"out vec2 uv_;void main(){uv_=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"precision highp float;precision highp sampler3D;in vec2 uv_;out vec4 o;"+fs,uniforms:u,depthTest:false,depthWrite:false});
const run=(m,t)=>{qm.material=m;R.setRenderTarget(t);R.render(qs,qc)};
const U=o=>Object.fromEntries(Object.entries(o).map(([k,v])=>[k,{value:v}]));
const cloud=pass(LOOK+`uniform sampler3D vol;uniform sampler2D dep;uniform mat4 iP,cM;uniform vec3 cp,sun;uniform float scr,seed,t,settle,clearR,clearK,cover,nearC,nf,ff,asp,dens;
float map(vec3 p,bool fine){ vec3 q=p+vec3(0.,-scr,0.); // the air moves past us
  float b=texture(vol,q*.0135+vec3(0.,0.,.3)).r, w=texture(vol,q*.041+vec3(.2)).g; float base=(b-.5)*1.75+.475+w*.40-cover;
  float lay=.10*sin(p.z*.35+b*4.); base+=lay; if(base<-.05)return 0.;
  if(fine){base-=(1.-texture(vol,q*.135).g)*.17; base-=(1.-texture(vol,q*.37+.4).r)*.09;}
  float r=length(p.xy)*1.; base-=smoothstep(clearR,clearR-2.5,length(p))*clearK;
  return clamp(base*5.5,0.,1.);}
float hs(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
void main(){ vec4 h=iP*vec4(uv_*2.-1.,1.,1.); vec3 vd=normalize(h.xyz/h.w), rd=normalize(mat3(cM)*vd);
  float z=texture(dep,uv_).r; float ez=2.*nf*ff/(ff+nf-(z*2.-1.)*(ff-nf)); float tm=z>=1.?1e4:ez/max(-vd.z,.01);
  float mu=dot(rd,sun); float sky=clamp(.26+rd.z*-.10+.42*pow(max(mu,0.),3.)+.35*pow(max(mu,0.),24.),0.,1.12); vec3 bg=ramp(sky)*.8+CHAMP*pow(max(mu,0.),180.)*1.2;
  vec3 gb=gradientBg(vec2(uv_.x,1.-uv_.y),asp,t); bg=mix(bg,gb,settle);
  float far=min(tm,62.),j=fract(hs(gl_FragCoord.xy)+seed*.61803); float Tm=1.; vec3 L=vec3(0.); float ph=.35+1.25*pow(max(mu,0.),4.)+.25*max(-mu,0.);
  float s=nearC; for(int i=0;i<STEPS;i++){ float ds=.16+s*.062; float x=s+ds*j; if(x>far||Tm<.02)break; vec3 p=cp+rd*x; float d=map(p,true)*dens*smoothstep(62.,38.,x);
    if(d>.003){ float sh=map(p+sun*.7,true)*.8+map(p+sun*2.,false)*1.5+map(p+sun*4.6,false)*2.6; float li=exp(-sh*.85); float amb=.10+.16*clamp(p.z*.10+.5,0.,1.);
      float val=clamp(amb+li*(.62+ph*.42),0.,1.15); vec3 c=ramp(val)*(.62+li*.85); c=mix(c,ramp(sky)*.62,1.-exp(-x*.012)); float a=1.-exp(-d*ds*2.1); L+=Tm*a*c; Tm*=1.-a; }
    s+=ds; }
  o=vec4(L+(z>=1.?bg*Tm:vec3(0.)),z>=1.?0.:Tm); }`.replaceAll("STEPS",STEPS),U({vol:tex,dep:jr.depthTexture,iP:new T.Matrix4(),cM:new T.Matrix4(),cp:V(0,0,0),sun:V(0,0,1),scr:0,seed:0,t:0,settle:0,clearR:-9,clearK:1.5,cover:.6,nearC:.2,nf:.05,ff:400,asp:W/Hh,dens:1}));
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

function sunDir(t){const k=shot(t); return (k===0?V(.55,-1,.42):k===1?V(.75,-.55,.55):V(mix(.25,.55,ss(CUT2+.6,LOCK,t)),mix(1,.35,ss(CUT2+.6,LOCK,t)),mix(.38,.75,ss(CUT2+.6,LOCK,t)))).normalize()}
export function render(f){ const t0=f/FPS; let a=0; R.setRenderTarget(acc[0]); R.setClearColor(0,1); R.clear();
  const hits=[LOCK-.84,LOCK-.42,LOCK], settle=ss(LOCK-.55,LOCK+.55,t0), sub=t0>LOCK+.7?Math.max(2,SUB>>1):(t0>.9&&t0<1.9)?SUB*3:SUB;
  envT.value=t0<CUT2?.12+t0*.05:(t0-DUR)/LOOP; warm.value=t0<CUT2?.8:.8*(1-ss(LOCK-1.7,LOCK-.1,t0)); [2,1,0].forEach((i,n)=>{const d=t0-hits[n]; flash[i].value=d>-.03?Math.exp(-Math.max(0,d)*7)*(n===2?.6:.32):0}); 
  for(let s=0;s<sub;s++){ const t=t0+(s+.5)/sub*.55/FPS; const k=shot(t0); const tt=Math.min(t,k===0?CUT1-1e-3:k===1?CUT2-1e-3:DUR); setJets(tt);
    const jx=((s*.7549)%1-.5)/W*2,jy=((s*.5698)%1-.5)/Hh*2; cam.projectionMatrix.elements[8]+=jx; cam.projectionMatrix.elements[9]+=jy; cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
    const S3=sunDir(tt); sunV.value.copy(S3).transformDirection(cam.matrixWorldInverse);
    R.setRenderTarget(jr); R.setClearColor(0,0); R.clear(); R.render(scene,cam); R.render(glow,cam);
    const u=cloud.uniforms; u.iP.value.copy(cam.projectionMatrixInverse); u.cM.value.copy(cam.matrixWorld); u.cp.value.copy(cam.position); u.sun.value.copy(S3); u.scr.value=scroll(tt)+(k===0?OA:0); u.seed.value=f*7+s; u.settle.value=settle; u.t.value=(t0-DUR)/LOOP;
    u.cover.value=k===0?.70:k===1?.70:mix(.655,.74,ss(CUT2+.2,LOCK-.6,tt)); u.nearC.value=k===2?mix(.3,Math.max(.3,cam.position.length()-9),ss(LOCK-2.2,LOCK-.9,tt)):k===0?1.2:.8; u.dens.value=(1-ss(LOCK-.02,LOCK+.75,tt))*(k===1?.85:1); u.clearR.value=k===2?mix(-3,3.2,ss(LOCK-2.4,LOCK-1.1,tt))+Math.max(0,tt-LOCK)*26:k===1?10.5:-9; u.clearK.value=k===1?.42:1.5;
    run(cloud,cr); comp.uniforms.P.value=acc[a].texture; comp.uniforms.w.value=1/sub; run(comp,acc[1-a]); a=1-a }
  bright.uniforms.A.value=acc[a].texture; run(bright,bl[0]); const B=(s,d,x,y)=>{blur.uniforms.A.value=s.texture;blur.uniforms.d.value.set(x,y);run(blur,d)}; B(bl[0],bl[1],1/bl[0].width,0);B(bl[1],bl[0],0,1/bl[0].height); B(bl[0],bl[3],1/bl[2].width,0);B(bl[3],bl[2],0,1/bl[2].height); B(bl[2],bl[3],1.6/bl[2].width,0);B(bl[3],bl[2],0,1.6/bl[2].height);
  const p=post.uniforms; p.A.value=acc[a].texture;p.B.value=bl[0].texture;p.C.value=bl[2].texture;p.fr.value=f%997;p.vig.value=1-settle;p.exp_.value=mix(1.12,1,settle);p.white.value=t0>=LOCK-.02?Math.exp(-(t0-LOCK+.02)*8)*.17:0;p.fade.value=ss(0,.35,t0); p.bars.value=Math.max(0,(1-W/Hh/2.39)/2)*(1-io((t0-LOCK+.15)/.9)); run(post,null)}
window.render=render; window.FR=Math.round((DUR+(Q.has("loop")?LOOP:0))*FPS);
const list=Q.get("f")?Q.get("f").split(",").map(Number):Array.from({length:window.FR-(+Q.get("from")||0)},(_,i)=>i+(+Q.get("from")||0)), out=Q.get("out")||"test"; const st=performance.now();
for(const f of list){render(f); const b=await new Promise(r=>R.domElement.toBlob(r,"image/png")); await fetch(`/frame?out=${out}&f=${f}`,{method:"POST",body:b})}
const gi=R.getContext().getExtension("WEBGL_debug_renderer_info"); await fetch("/log",{method:"POST",body:`DONE ${list.length} frames ${Math.round((performance.now()-st)/list.length)}ms each on ${R.getContext().getParameter(gi.UNMASKED_RENDERER_WEBGL)}`}); await fetch("/done");
