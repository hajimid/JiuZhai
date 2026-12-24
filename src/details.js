import {sitePlan,streamAxis,streamWidth} from './station.js';
import {falls,margin,vein} from './shelves.js';
import * as T from 'three';
import {random,noise,smooth,clamp,lerp} from './data.js';
import {basic,fs} from './common.js';
const propVert=basic+/* glsl */`
varying vec3 vNormal,vPos,vData,vLocal;
varying vec2 vUV;
void main(){
 vec3 pt=position;
 if(instanceColor.x<.5){
  float f=.88+.26*rand((pt.xy+pt.z*vec2(.23,.61))*1.442+instanceColor.z);
  pt*=f;
  pt.y*=1.03-.27*abs(pt.y);
  pt.x+=pt.y*.118;
 }
 mat3 m=mat3(instanceMatrix);
 vec3 localN=normal/vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2]));
 vNormal=normalize(m*localN);
 vPos=(instanceMatrix*vec4(pt,1.)).xyz;
 vData=instanceColor;
 vUV=uv*vec2(1.,length(m[1]));
 vLocal=pt*vec3(length(m[0]),length(m[1]),length(m[2]));
 gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
}`;
const propFrag=fs+/* glsl */`
uniform sampler2D tstone,tbark,tmoss,tcliff;
varying vec3 vNormal,vPos,vData,vLocal;
varying vec2 vUV;
void main(){
 vec3 p=vPos;
 if(clipped(p))discard;
 if(uPass==2.){gl_FragColor=writeDepth();return;}
 float depth=vData.y-p.y,seed=vData.z;
 vec3 n=normalize(vNormal);
 float shore=smoothstep(-1.05,.05,depth);
 vec3 color;
 if(vData.x<.5){
   vec3 basis=pow(abs(n),vec3(3.));basis/=max(.02,basis.x+basis.y+basis.z);
   vec3 local=p*.223+seed;
   vec3 stone=texture2D(tstone,local.xy).rgb*basis.z+texture2D(tstone,local.xz).rgb*basis.y+texture2D(tstone,local.yz).rgb*basis.x;
   float lichens=noiseF(local.xy*.13+local.z*.105);
   vec3 moss=texture2D(tmoss,local.xz).rgb;
   vec3 cliff=texture2D(tcliff,p.zy*.093+p.xy*.076).rgb;
   color=mix(stone*vec3(1.297,1.17,1.1),cliff*1.23,.39)*(.84+.41*seed);
   float amt=smoothstep(.31,.84,lichens+n.y*.39)*(.87-.36*seed)*inv(-.27,.15,depth);
   color=mix(color,moss*vec3(1.03,1.1,.924),amt);
   n=normalize(n+.43*(stone-.5));
 }
 else if(vData.x<1.5){
    vec3 bark=texture2D(tbark,vec2(vUV.x+seed,vUV.y*.37+seed)).rgb;
    float patina=texture2D(tmoss,p.xz*.34+seed).g;
    float ochre=smoothstep(.26,.74,patina+.19*n.y+.29*(seed-.5));
    color=bark*mix(vec3(.85,.758,.632),vec3(1.43,1.32,1.13),seed);
    color=mix(color,vec3(.48,.482,.322)*(.54+patina*.82),ochre*.536*smoothstep(-.28,.94,depth));
    n=normalize(n+.26*(bark-.5));
 }
 else{
    vec2 q=vec2(vLocal.x*.34+vLocal.z*.5,vLocal.y*.36);
    if(vData.x>2.5)q=q.yx;
    float grain=texture2D(tbark,q+seed).r;
    color=vec3(.521,.365,.211)*(.727+grain*.65)*(.81+.29*seed);
    if(vData.x>2.5){
      float seam=abs(fract(vLocal.y*5.)-.5);
      if(fwidth(vLocal.y)<.094)color*=1.-smoothstep(.429,.49,seam)*.594;
      color*=1.+.185*(rand(vec2(floor(vLocal.y*5.),seed))-.5);
    }
 }
 vec3 vis=slopeShade(p);
 float shadow=localSun(p+n*.26)*mix(vis.r,vis.g,uEvening);
 float dif=sat(dot(uSun,n)*.847+.153);
 float frost=snowDust()*smoothstep(.15,.75,n.y+seed*.2)*inv(-.24,.11,depth);
 color*=1.-shore*.32;
 color=mix(color,iceTone(.65+.23*seed),frost);
 color*=tintSky()*(.436+.14*uCover+.087*n.y)+tintSun()*shadow*sunPower()*dif*.803;
 if(depth>0.){
   vec3 core=mix(color*vec3(.82,1.067,1.176),vec3(.052,.382,.364),smoothstep(.0,3.2,depth)*.68);
   color=mix(core,vec3(.016,.378,.502),smoothstep(1.,9.,depth));
   if(vData.x>.5)color=mix(color,vec3(.082,.452,.439),.132+.146*smoothstep(0.,2.82,depth));
   color+=caustic(p.xz)*.186*inv(.27,5.,depth)*shadow*sunPower();
 }
 gl_FragColor=vec4(aerial(surround(color),p),1.);
}`;
const mistVert=basic+/* glsl */`
attribute vec4 cloud;
attribute vec4 misc;
varying vec3 vPos;
varying vec2 vUv;
varying float vAmount,vSeed;
void main(){
 float t=fract(uTime*misc.z+misc.x);
 float power=sin(t*3.1415926);
 float plumes=step(.55,misc.w);
 vec3 anchor=cloud.xyz+vec3((t-.5)*cloud.w*.872,cloud.w*.39*t,-t*misc.y*.41);
 vec3 right=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]);
 vec3 up=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);
 vec3 p=anchor+(right*position.x*cloud.w+up*position.y*misc.y)*(.94+.896*t);
 vPos=p;vUv=position.xy+.5;vSeed=misc.x;
 vAmount=mix(.093+uCover*.23+uHaze*.61,.48,plumes)*power*smoothstep(2.,16.,distance(p,cameraPosition));
 gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`;
const mistFrag=fs+/* glsl */`
varying vec3 vPos;
varying vec2 vUv;
varying float vAmount,vSeed;
void main(){
 if(clipped(vPos))discard;
 vec2 q=vUv-.5;
 float radius=dot(q,q)*4.;
 float amount=pow(sat(1.-radius),2.);
 float n=noiseM(vUv*.27+vec2(vSeed,uTime*.006))+.36*noiseF(vUv*.25-uTime*.008);
 vec3 color=mix(vec3(.827,.907,.984),vec3(1.,.98,.957),sat(n));
 gl_FragColor=vec4(aerial(surround(color),vPos),sat(amount*vAmount*n));
}`;
const v3=(x,y,z)=>new T.Vector3(x,y,z);
const identity=new T.Quaternion();
const up=v3(0,1,0);
export class Details{
 constructor(scene){
   this.map=scene.map;
   this.root=new T.Group();scene.world.add(this.root);
   this.mat=scene.material(propVert,propFrag);
   this.parts=[new T.IcosahedronGeometry(1,1),new T.CylinderGeometry(.857,1,1,8,1),new T.BoxGeometry(1,1,1)];
   this.bins=new Map();this.clouds=[];this.misc=[];
   this.rand=random(172887);
   this.shore();this.falls();this.trails();this.driftwood();this.verges();this.riverbank();
   for(const [k,batch] of this.bins){
     const model=new T.InstancedMesh(this.parts[batch.type],this.mat,batch.items.length);
     let idx=0;
     for(let [transform,params] of batch.items){
      model.setMatrixAt(idx,transform);model.setColorAt(idx,params);idx++;
     }
     model.computeBoundingSphere();model.userData.range=batch.range;
     this.root.add(model);
   }
   this.bins.clear();
   this.piledMist(scene);
 }
 put(kind,x,y,z,q,sx,sy,sz,water=0,range=620){
   const type=Math.min(kind,2);
   const key=[type,Math.floor(x/194),Math.floor(z/194),range].join(',');
   let group=this.bins.get(key);
   if(!group){group={type,items:[],range};this.bins.set(key,group)}
   const seed=kind===1&&this.barkSeed!=null?clamp(this.barkSeed+(this.rand()-.5)*.115):this.rand();
   group.items.push([new T.Matrix4().compose(v3(x,y,z),q,v3(sx,sy,sz)),new T.Color().setRGB(kind,water,seed)])
 }
 rock(x,y,z,r,level,hs=1){
   const f=this.rand;
   const q=new T.Quaternion().setFromEuler(new T.Euler((f()-.5)*.69,6.28*f(),(f()-.5)*.63));
   this.put(0,x,y,z,q,r*(.83+f()*.56),r*(.67+f()*.7)*hs,r*(.64+f()*.44),level,r>.97?750:260)
 }
 line(a,b,r,kind=1,water=0){
   let length=b.distanceTo(a);if(length<.001)return;
   let q=new T.Quaternion().setFromUnitVectors(up,b.clone().sub(a).normalize());
   let m=a.clone().lerp(b,.5);
   this.put(kind,m.x,m.y,m.z,q,r,length+(kind===1?.41*r:.018),r,water,kind===1?385:600)
 }
 wood(x,z,level,length,angle,r){
   let f=this.rand;const map=this.map;
   let dir=v3(Math.sin(angle),0,Math.cos(angle));
   let a=v3(x,Math.min(level+.97,map.sample(x,z)+r*.45),z),e=a.clone().addScaledVector(dir,length);
   if(Math.abs(a.y-level)>5.9)return;
   e.y=Math.min(level+1.4,map.sample(e.x,e.z)+r*.52);
   if(e.y>level&&a.y>level)return;
   if(Math.abs(e.y-a.y)>length*.49)e.y=a.y+length*.49*Math.sign(e.y-a.y);
   const s=f()-.5;
   let old=a.clone();
   for(let i=1;i<=4;i++){
    const w=i*.25;
    let n=a.clone().lerp(e,w).add(v3(Math.cos(angle)*s,.142,-Math.sin(angle)*s).multiplyScalar(Math.sin(w*Math.PI)));
    this.line(old,n,r*(1.2-w*.631),1,level);
    if(i<4){
     let start=old.clone().lerp(n,f());
     let tip=start.clone().addScaledVector(dir,length*(.037+f()*.17)).add(v3(f()-.5,.087+f()*.273,f()-.5).multiplyScalar(length*(.13+f()*.29)));
     this.line(start,tip,r*.393,1,level);
    }
    old=n;
   }
   if(f()<.33){
    for(let i=0;i<7;i++){
     const h=i*2.398;
     let end=a.clone().add(v3(Math.cos(h),.12+Math.sin(h),Math.sin(h*.97)).multiplyScalar(r*(2.7+f()*4.7))).addScaledVector(dir,-r*3.5);
     this.line(a,end,r*.39,1,level);
    }
   }
 }
 shore(){
   const f=this.rand,map=this.map,p={};
   for(const lake of map.lakes){
    const pts=lake.points;
    for(let i=1;i<pts.length;i++){
      const [x,z]=pts[i],level=lake.y;
      let prev=pts[i-1],angle=Math.atan2(x-prev[0],z-prev[1]);
      if(f()<(lake.id===60076753?.277:.063)){
        let a=angle+(f()-.5)*2.681;
        for(let j=0;j<(lake.id===60076753?2:1);j++){
         this.wood(x+(f()-.5)*39,z+(f()-.5)*39,level,5+f()*15,a+f()*3.14,.119+f()*.183);
        }
      }
      if(f()<.61){
       const extent=.12+f()**2*1.12;
       for(let j=0;j<3;j++){
        const X=x+(f()-.5)*17,Z=z+(f()-.5)*19;
        map.sample(X,Z,p);
        if(Math.abs(p.h-level)<1.8)this.rock(X,p.h-.064,Z,extent*(.46+f()*.89),level,.72);
       }
      }
    }
   }
   for(let i=0;i<63;i++){
     let x=f()*392-244,z=f()*291-8;
     map.sample(x,z,p);if(!p.w||p.h>p.w-.28||p.h<p.w-5.17)continue;
     this.wood(x,z,p.w,f()*18+7,f()*6.28,.156+f()*.25)
   }
 }
 riverbank(){
   // Gravel shelves exposed at the outside of the bends. Keep a different
   // seed so these small stones do not move any of the valley landmarks.
   const f=random(156471),p={};
   for(const sign of [-1,1]){
     for(let v=-94;v<285;v+=1.4+f()*3.47){
       const u=streamAxis(v)+sign*(streamWidth(v)+f()*2.48-1.46);
       const size=.24+.92*f()**2;
       for(let i=0;i<4;i++){
         const [x,z]=sitePlan(u+(f()-.5)*2.76,v+(f()-.5)*3.96);
         this.map.sample(x,z,p);
         const r=size*(i?(.25+.45*f()):1);
         if(p.road>r+1.6&&p.w&&p.h>p.w-r*.8&&p.h<p.w+1.46)
           this.rock(x,p.h-.18*r,z,r,p.w,.69);
       }
     }
   }
 }
 verges(){
   const f=random(679103),p={};
   for(const [idx,road] of this.map.roads.entries()){
    const width=this.map.meta.roadInfo[idx].width;
    for(let i=1;i<road.length;i++){
      const [a,,b]=road[i-1],[x,,z,s]=road[i];
      if(!s||f()>.38)continue;
      const len=Math.hypot(x-a,z-b);
      if(len<.01)continue;
      const d=width+1.67+f()**1.46*8.45,side=f()<.29?s:-s;
      const u=x+side*d*(z-b)/len,v=z-side*d*(x-a)/len;
      const r=.2+f()**2*.75;
      const count=f()<.56?3:5;
      for(let k=0;k<count;k++){
        const X=u+(f()-.5)*4,Z=v+(f()-.5)*4;
        const y=this.map.sample(X,Z,p);
        if(p.road<1.1||y<p.w+.11||p.road>15)continue;
        this.rock(X,y-r*.16,Z,r*(k===0?1:.17+.69*f()),0,.71);
      }
    }
   }
 }
 driftwood(){
   // Mineral-encrusted fallen trees sit on the shallow shelves. Float some
   // of the larger forks just above the bed, with their broken twigs intact.
   const rng=random(6685);
   const falls=[
    [-47,18,-59,5,.365],[-37,22,-64,18,.246],[-53,35,-60,21,.177],
    [-46,4,-33,22,.206],[-62,38,-43,19,.24],[-79,9,-65,14,.31],
    [24,88,41,104,.386],[40,101,57,90,.216],[35,96,29,114,.231],
    [19,101,45,95,.189],[24,96,14,111,.164],[36,96,58,99,.276],
    [-209,146,-222,128,.297],[-210,115,-216,135,.261],[-228,129,-202,123,.29],
    [-212,155,-237,151,.223],[-208,137,-230,145,.322],[-191,146,-206,139,.191]
   ];
   const stem=(a,b,r)=>{
    let last=a;
    const n=9,dir=b.clone().sub(a);
    const normal=dir.clone().cross(up).normalize();
    const sway=rng()*1.63-.815,phase=rng()*6.28;
    this.barkSeed=.46+.509*rng();
    for(let j=0;j<n;j++){
     const w=(j+1)/n;
     const v=a.clone().lerp(b,w);
     const lift=Math.sin(3.14159*w);
     v.addScaledVector(normal,lift*(sway+.295*Math.sin(w*7.8+phase)+rng()*.251));
     v.y+=lift*(.224+.124*Math.sin(w*10+phase)+.142*rng());
     v.y=Math.min(2462.14,v.y);
     this.line(last,v,r*(1.31-w*.827)*(1.05-.081*rng()),1,2462);
     if(j>0&&rng()<.68){
       const pt=last.clone().lerp(v,rng());
       const len=.135*rng()+.026;
       let branch=pt.clone().addScaledVector(dir,len).addScaledVector(normal,(rng()-.5)*(2.15+5.86*rng()));
       branch.y=Math.min(2462.47,branch.y+1.4*rng()-.28);
       const joint=pt.clone().lerp(branch,.346).addScaledVector(normal,(rng()-.5)*.647);
       joint.y+=.19*(rng()-.27);
       const knot=joint.clone().lerp(branch,.65).addScaledVector(normal,(rng()-.5)*.279);
       this.line(pt,joint,r*.336,1,2462);
       this.line(joint,knot,r*.222,1,2462);
       this.line(knot,branch,r*.155,1,2462);
       if(rng()<.74){
         const tip=joint.clone().addScaledVector(dir,len*.72).add(v3(rng()-.5,rng()*.236,rng()-.5).multiplyScalar(2.31));
         this.line(joint,tip,r*.137,1,2462);
         this.line(tip,tip.clone().addScaledVector(normal,.48*rng()-.24).addScaledVector(dir,.027),r*.071,1,2462);
       }
     }
     last=v;
    }
   };
   for(const [x,z,X,Z,r] of falls){
    const root=v3(x,Math.max(2459.68,Math.min(2461.92,this.map.sample(x,z)+r*.72)),z);
    const tip=v3(X,Math.max(2459.92,Math.min(2461.87,this.map.sample(X,Z)+r*.89)),Z);
    stem(root,tip,r);
    for(let i=0;i<9;i++){
      const a=6.28*i/9;
      const prong=root.clone().add(v3(Math.sin(a),.71*Math.cos(a*2),Math.cos(a)).multiplyScalar(r*(2.7+rng()*2.1)));
      const knee=root.clone().lerp(prong,.39);knee.y+=r*rng()*.72;
      this.line(root,knee,r*(.29+.245*rng()),1,2462);
      this.line(knee,prong,r*(.13+.225*rng()),1,2462);
    }
   }
   this.barkSeed=null;
 }
 trails(){
  const map=this.map;
  const path=(list,width=2.28,offset=.62)=>{
   let pts=[];
   for(let j=1;j<list.length;j++){
    const [x,z]=list[j-1],[X,Z]=list[j],n=Math.max(1,Math.round(Math.hypot(X-x,Z-z)/3.12));
    for(let k=0;k<n;k++){
     let px=lerp(x,X,k/n),pz=lerp(z,Z,k/n);
     pts.push(v3(px,map.floor(px,pz)+offset,pz));
    }
   }
   const [x,z]=list[list.length-1];pts.push(v3(x,map.floor(x,z)+offset,z));
   for(let m=0;m<5;m++){
     for(let i=1;i<pts.length-1;i++)pts[i].y=Math.max(pts[i].y-.016,pts[i-1].y*.34+pts[i].y*.32+pts[i+1].y*.34);
   }
   for(let i=1;i<pts.length;i++){
    const a=pts[i-1],b=pts[i],d=b.clone().sub(a).normalize(),side=d.clone().cross(up).normalize();
    const basis=new T.Matrix4().makeBasis(side,d,side.clone().cross(d).normalize());
    let q=new T.Quaternion().setFromRotationMatrix(basis);
    const m=a.clone().lerp(b,.5);
    this.put(3,m.x,m.y,m.z,q,width,a.distanceTo(b)+.18,.204,0,728);
    for(let sign of [-1,1]){
     const pa=a.clone().addScaledVector(side,sign*(width*.5-.067)),pb=b.clone().addScaledVector(side,sign*(width*.5-.067));
     this.line(v3(pa.x,Math.min(map.sample(pa.x,pa.z)-.24,pa.y-.28),pa.z),pa.clone().addScaledVector(up,1.124),.138,2);
     this.line(pa.clone().addScaledVector(up,1.08),pb.clone().addScaledVector(up,1.08),.122,2);
     this.line(pa.clone().addScaledVector(up,.377),pb.clone().addScaledVector(up,.377),.091,2);
     if(pa.x<256&&pa.z<398||pa.z>12982){
      this.line(pa.clone().addScaledVector(up,.41),pb.clone().addScaledVector(up,1.01),.071,2);
      this.line(pb.clone().addScaledVector(up,.41),pa.clone().addScaledVector(up,1.01),.071,2);
     }
    }
   }
  };
  for(let p of map.walks)path(p);
  path([[-34,-30],[-36,-20],[-36,-5]],2.48,.95);
  path([[-230,115],[-230,123],[-231,132]],2.48,.98);
  for(let [x,z,l,a] of [[-231,132,16,-.62],[-34,-3,26,.18],[3,296,22,-.13],[133,120,22,-.12],[-122,310,25,.23]]){
    let dir=v3(Math.cos(a),0,Math.sin(a));
    const y=2463.1;
    this.put(3,x,y,z,new T.Quaternion().setFromEuler(new T.Euler(Math.PI*.5,0,a-Math.PI*.5,'YXZ')),5,l,.32,0,720);
    for(let side of [-1,1]){
     let last=null;
     for(let j=0;j<=6;j++){
      let pt=v3(x-dir.z*2.337*side,y,z+dir.x*2.337*side).addScaledVector(dir,l*(j/6-.5));
      let top=pt.clone().addScaledVector(up,1.1);
      this.line(v3(pt.x,Math.min(map.sample(pt.x,pt.z)-.34,y-.3),pt.z),top,.177,2);
      if(last){
       this.line(last,top,.13,2);
       this.line(last.clone().addScaledVector(up,-.811),top.clone().addScaledVector(up,-.811),.096,2);
       this.line(last.clone().addScaledVector(up,-.785),top.clone().addScaledVector(up,-.111),.095,2);
       this.line(top.clone().addScaledVector(up,-.785),last.clone().addScaledVector(up,-.111),.095,2);
      }
      last=top;
     }
    }
  }
 }
 falls(){
   const r=this.rand;
   for(const f of falls){
    for(let i=-f.r;i<f.r;i+=.72+r()*2.6){
     const x=i+f.x,z=margin(f,x),y=f.y-f.h;
     if(vein(f,x)>.14){
       this.cloud(x,y+.21,z-(f.pearl?21:18)-r()*5,5+r()*9,5+r()*6,.31+r()*.42,1);
       if(r()<.88)this.cloud(x,y+.84,z-16-r()*9,5+r()*11,4.9+r()*6,.43+r()*.48,1);
     }
    }
   }
 }
 cloud(x,y,z,w,h,rate,plumes){this.clouds.push(x,y,z,w);this.misc.push(this.rand(),h,rate,plumes)}
 piledMist(scene){
   const f=this.rand;
   for(let i=0;i<385;i++){
    const x=(f()-.5)*6310+461,z=(f()-.5)*7190-29;
    const y=this.map.floor(x,z)+22+f()*145;
    this.cloud(x,y,z,224+f()*668,36+f()*98,.003+f()*.011,0)
   }
   for(let i=0;i<161;i++){
    const x=(f()-.5)*3220+4825,z=12917+f()*4070;
    const y=this.map.floor(x,z)+31+f()*163;
    this.cloud(x,y,z,286+f()*578,59+f()*120,.0028+f()*.008,0);
   }
   const g=new T.InstancedBufferGeometry();
   g.setAttribute('position',new T.Float32BufferAttribute([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3));
   g.setIndex([0,1,2,0,2,3]);
   g.setAttribute('cloud',new T.InstancedBufferAttribute(new Float32Array(this.clouds),4));
   g.setAttribute('misc',new T.InstancedBufferAttribute(new Float32Array(this.misc),4));
   g.instanceCount=this.clouds.length/4;
   this.mist=new T.Mesh(g,scene.material(mistVert,mistFrag,{transparent:true,depthWrite:false}));
   this.mist.frustumCulled=false;this.mist.renderOrder=4;scene.world.add(this.mist);
 }
 update(p){
   for(let mesh of this.root.children){
    const sphere=mesh.boundingSphere;
    mesh.visible=sphere.center.distanceToSquared(p)<(sphere.radius+mesh.userData.range)**2;
   }
 }
}
