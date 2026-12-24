import {C,V,scale} from './shapes.js';
import {buildPortal,buildSection,buildFork} from './highway.js';
import {plaza} from './visitors.js';
import * as T from 'three';
import {clamp,smooth,random,lerp,noise} from './data.js';
import {buildCascades,falls} from './cascades.js';
import {buildGate} from './gate.js';
import {basic,fs} from './common.js';
const vertex=basic+/* glsl */`
attribute vec4 params;
varying vec3 vPos;
varying vec4 vData;
void main(){
 vData=params;vPos=position;
 gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
}`;
// RGB fields are baked diffuse irradiance on solid geometry. On jets they are
// the across-stream position, gravity time and a stable per-stream phase.
const surface=fs+/* glsl */`
uniform sampler2D tstone,tbark,tcliff,tmoss,tpebble,tboards,tirradiance,tysj;
varying vec3 vPos;
varying vec4 vData;
float randomCell(vec2 p){return rand(floor(p));}
float pavingLight(vec2 q,float y,int kind){
 vec3 map=texture2D(tirradiance,vec2(.5+q.x/128.,1.-(q.y+80.)/256.)).rgb;
 float occlusion=kind==4?mix(map.r,1.,smoothstep(.07,.41,y)):kind==17?mix(1.,map.g,smoothstep(5.61,6.53,y)):map.b;
 return mix(occlusion,1.,.11+uCover*.21+uHaze*.08);
}
void main(){
 vec3 p=vPos;
 if(clipped(p))discard;
 if(uPass==2.){if(vData.w>25.5&&vData.w<26.5)discard;gl_FragColor=writeDepth();return;}
 vec3 c=vData.xyz;
 float coverage=1.;
 int k=int(floor(vData.w+.5));
 vec3 n=normalize(cross(dFdx(p),dFdy(p)));
 float shadow=localSun(p+n*.21);
 float frost=snowDust();
 if(k==26){
   vec4 ink=texture2D(tysj,c.xy);
   if(ink.a<.001)discard;
   gl_FragColor=vec4(aerial(ink.rgb/ink.a,p),ink.a);return;
 }
 if(k==21){
   gl_FragColor=vec4(aerial(texture2D(tboards,c.xy).rgb*c.z,p),1.);return;
 }
 if(k==11){
  vec2 uv=vec2(p.x+.27*p.z,p.y-.41*p.z);
  vec3 cliff=texture2D(tcliff,uv*vec2(.125,.081)).rgb;
  float chunk=texture2D(tstone,uv*vec2(.23,.144)).r;
  float moss=texture2D(tmoss,p.xz*.225).g;
  c*=.165+cliff*1.14+chunk*.692;
  c*=.67+noiseF(uv*.094)*.63;
  c=mix(c,c*vec3(.93,1.08,.89)*(.775+moss*.46),smoothstep(.48,.873,n.y+.21*noiseM(uv*.19))*.79);
  c*=.74+.39*shadow;
  c=mix(c,iceTone(chunk),frost*smoothstep(.28,.96,n.y+.46*chunk));
 }else if(k==12||k==13){
  float u=c.x,t=c.y,id=c.z;
  float r=fract(id);
  vec2 st=vec2((u-.5)*(.12+.17*r)+id,t*.621-uTime*.29);
  float turbulent=noiseM(st*vec2(1.24,.68))-.5;
  float phase=t*1.94+id-uTime*(.851+.023*r);
  float drift=sin(t*10.+uTime*3.4+id*181.)*.035+sin(phase*6.2)*.034;
  float column=u+drift+turbulent*(.052+.15*t);
  float strand=texture2D(tnoise,vec2(id+column*.34+.012*turbulent,t*.117-uTime*.061)).g;
  float fine=texture2D(tnoise,vec2(id*.342+column*.122,phase*.089)).r;
  float aeration=texture2D(tnoise,vec2(id+u*.21,phase*.38)).g;
  vec2 foamUV=vec2(1.11*id+column*.55+turbulent*.09,phase*.44);
  float bubbles=noiseF(foamUV);
  float froth=noiseM(foamUV*vec2(.48,1.07));
  // Rip the borders into accelerated filaments. Each layer carries its
  // own velocity and breaks into droplets independently at shelf height.
  vec2 slip=vec2(id*.43+column*(.76+r*.5)+turbulent*.076,phase*.158);
  float threads=noiseF(slip);
  float spray=noiseF(slip*vec2(1.32,3.74)+.025*vec2(turbulent,bubbles));
  float rim=abs(column-.5)*2.+(bubbles-.5)*(.18+.34*t);
  float density=(k==13?.61:.928)+.37*(fine-.51)+.25*(aeration-.5)-.21*rim;
  float broad=smoothstep(.64,1.,t);
  float rush=.274*strand+.461*threads+.265*spray-.5;
  float fringe=density+.66*rush+.354*(strand-.49)-.37*rim-.131*t;
  coverage=smoothstep(-.031,.572,fringe)*inv(.736,1.104,rim-rush*.81);
  coverage*=k==13?.48+.36*threads:.758+.27*spray;
  if(coverage<.034)discard;
  float air=sat(.212+.363*t+.82*(fine-.45)+.691*(strand-.43)+.362*(aeration-.5)+broad*.151+.426*(froth-.48)+.367*(bubbles-.5)+.51*rush);
  vec3 tone=mix(vec3(.228,.351,.379),vec3(.998,1.,.997),air);
  tone=mix(tone,vec3(.95,.976,1.),sat(air+.22)*(.24+smoothstep(.1,.69,density)*.22));
  c=tone*(.744+.154*shadow+.174*strand+.145*(aeration-.5)+.14*(bubbles-.49)+rush*.218);
  c=mix(c,vec3(.876,.942,.971),.094+.114*sat(t));
  c=mix(c,mix(vec3(.397,.691,.781),vec3(.973,.99,1.),strand),.63*uSeason.w);
 }else if(k==14){
   float foam=noiseM(p.xz*.033+vec2(.0,uTime*.019))*.66+noiseF(p.xz*.13+uTime*.03)*.45;
   coverage=smoothstep(c.r-.094,c.r+.249,foam)*.932;
   if(coverage<.029)discard;
   c=mix(vec3(.3,.61,.613),vec3(.97,.987,.99),smoothstep(.22,.7,foam))*(.864+.087*shadow);
 }else{
   vec2 st=p.xz+p.y*vec2(.63,.35);
   float grain=texture2D(tnoise,st*.071).g;
   if(k==2)c*=.637+texture2D(tbark,st*.286).r*.84;
   if(k==3)c*=.94+grain*.125;
   if(k==4){
    vec2 q=vec2(dot(p.xz-vec2(3552.,-11938.),vec2(-.925,.38)),dot(p.xz-vec2(3552.,-11938.),vec2(.38,.925)));
    float r=length(q-vec2(-2.25,-35.75));
    float row=floor(r/.19);
    vec2 tile=vec2(atan(q.y+35.75,q.x+2.25)*floor(3.14159*(row+.5)*.19/.39)/3.14159,r/.19);
    tile.x+=mod(floor(tile.y),2.)*.5;
    vec2 width=fwidth(tile),f=abs(fract(tile)-.5);
    float edge=1.-(1.-smoothstep(.421,.497,f.x))*(1.-smoothstep(.422,.5,f.y));
    float aa=inv(.22,1.12,length(cameraPosition-p)*.0066);
    c*=.81+grain*.29+.115*(randomCell(tile)-.5)*aa;
    c*=1.-.43*aa*edge;
    c*=.90+.127*shadow;
    float arc=abs(fract(r*.57)-.5);
    float stripe=inv(.018,.054,arc)*inv(.14,.79,fwidth(r))*inv(18.,27.,r);
    c=mix(c,vec3(.77,.79,.796),stripe*.53);
    c*=pavingLight(q,p.y-2002.45,4);
    c=mix(c,vec3(.786,.845,.87),frost*.64*inv(-18.,-7.,q.y));
   }
   if((k>=17&&k<=20)||k>=22){
     vec2 uv=p.xz-vec2(3552.,-11938.);
     float x=dot(uv,vec2(-.925,.38)),z=dot(uv,vec2(.38,.925)),y=p.y-2002.45;
     float d=length(cameraPosition-p);
     float r=length(vec2(x-4.3,(z-79.)*.76));
     float fine=texture2D(tstone,p.xz*.239).g;
     if(k==17||k==22){
       c*=pavingLight(vec2(x,z),y,k);
       float t=x+.84*sin(.16*z)+.0028*(z-64.)*(z-64.);
       vec2 cell=vec2(t/.351,z/.189);
       cell.x+=.5*mod(floor(cell.y),2.);
       float edge=max(abs(fract(cell.x)-.5),abs(fract(cell.y)-.5));
       float aa=inv(.17,1.07,max(fwidth(cell.x),fwidth(cell.y)));
       c*=.761+.21*grain+.316*fine+aa*(.135*(randomCell(cell)-.5)-.27*smoothstep(.421,.502,edge));
       if(k==17){
        float wave=.81*(r+2.64*sin(x*.156+sin(z*.099))+1.96*cos(z*.239+.82*sin(x*.09)));
        float width=min(.27,.52*fwidth(wave));
        float line=inv(.036-width,.077+width,abs(fract(wave)-.5));
        c=mix(c,vec3(.899,.911,.892),line*.79*inv(.26,1.67,width*2.1));
        float exposed=step(roofHeight(vec2(x,z)),y+.19);
        c*=.87+.16*shadow-.095*uRain*exposed;
        c=mix(c,vec3(.84,.91,.94),exposed*frost*(.53+.19*grain));
       }else{
        float glint=pow(abs(sin(.29*z+x*.069)),8.);
        c+=vec3(.089,.067,.038)*glint*(.49+.81*fine);
       }
     }
     if(k==18){
       float a=(x+.41*sin(z*.45)+1.08*sin(z*.11))*3.7;
       float slat=smoothstep(.06,.17,fract(a))*inv(.51,.87,fract(a));
       c*=.71+.42*grain+inv(.19,1.32,fwidth(a))*(slat*.73-.411);
     }
     if(k==19||k==23||k==25){
       vec3 ray=normalize(p-cameraPosition);
       float edge=pow(1.-abs(dot(ray,n)),3.);
       float band=.49+.5*sin(x*.88-z*.59+y*.18);
       float change=noiseM(vec2(x+z*.7,y)*.113);
       float top=smoothstep(.46,.71,change+.08*band);
       vec3 glint=mix(vec3(.048,.097,.088),vec3(.31,.494,.59),top);
       if(k==25)c=c*(.8+.34*grain)+glint*.36+vec3(.12,.35,.37)*edge;
       else c=mix(c,glint,k==19?.36:.46)+edge*vec3(.085,.121,.158)+.036*band;
     }
     if(k==20){
       vec2 tile=vec2(x/.52,z/.286);
       tile.x+=mod(floor(tile.y),2.)*.5;
       float edge=max(abs(fract(tile.y)-.5),abs(fract(tile.x)-.5));
       c*=.793+.228*grain+.213*fine+inv(.12,.934,max(fwidth(tile.x),fwidth(tile.y)))*(.092*(randomCell(tile)-.5)-.227*smoothstep(.414,.51,edge));
       c=mix(c,vec3(.9,.943,.96),frost*.86);
     }
     if(k==24)c*=.81+.25*grain+.442*pow(abs(dot(n,normalize(cameraPosition-p))),6.);
   }
   if(k==5)c=mix(c*(.68+grain*.67),vec3(.81,.898,.926),frost*.92);
   if(k==6)c=mix(c,vec3(.397,.625,.676),.225+.34*pow(1.-abs(dot(n,normalize(cameraPosition-p))),3.));
   if(k==9){
     float grit=texture2D(tstone,p.xz*.51).g;
     float worn=noiseM(st*.005+vec2(.27,.22));
     c*=.618+.21*grain+.44*grit+.173*worn;
     c*=.81+.25*shadow-.125*uRain;
     c=mix(c,vec3(.827,.89,.94),frost*(.49+.24*grain));
   }
   if(k==16){
     float density=c.y;
     float crossRoad=abs(c.x);
     float worn=abs(abs(crossRoad-.441)*c.z-.813);
     float track=inv(.057,.457,worn+.068*(grain-.5));
     float sand=smoothstep(.72,1.,crossRoad+.084*(grain-.5));
     float macro=noiseM(p.xz*.0043);
     float fine=texture2D(tstone,p.xz*.616).x;
     float salt=texture2D(tnoise,p.xz*.413).g;
     c=mix(vec3(.466,.483,.502),vec3(.627,.612,.564),sand*.825);
     c*=density*(.679+.18*grain+.21*macro+.248*fine+.26*(salt-.51)-.089*track);
     c*=.756+.258*shadow-.16*uRain;
     c+=.098*uRain*(.33+track*.67)*pow(1.-abs(dot(n,normalize(cameraPosition-p))),3.);
     c=mix(c,vec3(.827,.89,.94),frost*(.42+.31*grain+.29*sand-.38*track));
   }
   if(k==15){
     vec2 q=vec2(.59*p.x+.638*p.z,p.y);
     vec3 rock=texture2D(tcliff,q*.156).rgb;
     float mortar=smoothstep(.423,.502,abs(fract(q.y*2.22)-.5))*inv(.08,.41,fwidth(q.y));
     c*=.44+rock*1.269+.36*grain-.233*mortar;
     c*=.77+.24*shadow;
   }
   if(k!=7&&k!=8)c*=.85+.15*shadow;
   if(k==7){gl_FragColor=vec4(aerial(c,p),1.);return;}
 }
 float wet=k<7||k==11?1.-uRain*.12:1.;
 vec3 tint=mix(vec3(1.),vec3(1.089,.862,.693),uEvening);
 gl_FragColor=vec4(aerial(surround(c*tint*wet),p),coverage);
}`;
const up=V(0,1,0);
class Build {
 constructor(mat,root,range,fast=false){
   this.fast=fast;
   this.mat=mat;this.root=root;this.range=range;this.arr=[];
 }
 tri(a,b,c,col,k=1,col2=col,col3=col){
   if(this.arr.length>=168000)this.flush();
   this.arr.push(a.x,a.y,a.z,col[0],col[1],col[2],k,b.x,b.y,b.z,col2[0],col2[1],col2[2],k,c.x,c.y,c.z,col3[0],col3[1],col3[2],k);
 }
 quad(a,b,c,d,col,k=1,bCol=col,cCol=col,dCol=col){
   this.tri(a,b,c,col,k,bCol,cCol);this.tri(c,d,a,cCol,k,dCol,col)
 }
 beam(a,b,r,t,col,k=2,sides=6,axis=up){
   if(this.fast){if(r<.024)return;sides=Math.min(4,sides)}
   const v=b.clone().sub(a);if(v.lengthSq()<1e-7)return;
   v.normalize();
   const u=(Math.abs(v.dot(axis))>.973?V(0,0,1):axis).clone().cross(v).normalize();
   const w=v.clone().cross(u);
   let A,B;
   for(let j=0;j<=sides;j++){
     let th=2*Math.PI*j/sides+Math.PI/sides;
     const d=u.clone().multiplyScalar(Math.cos(th)).addScaledVector(w,Math.sin(th));
     let p=a.clone().addScaledVector(d,r),q=b.clone().addScaledVector(d,t);
     if(j){
       let shade=k===7?1:.82+.205*d.y-.17*d.x+.096*d.z;
       this.quad(A,B,q,p,scale(col,shade),k)
     }
     A=p;B=q;
   }
 }
 flush(decal=false){
   if(!this.arr.length)return;
   const g=new T.BufferGeometry(),a=new T.InterleavedBuffer(new Float32Array(this.arr),7);
   g.setAttribute('position',new T.InterleavedBufferAttribute(a,3,0));
   g.setAttribute('params',new T.InterleavedBufferAttribute(a,4,3));
   g.computeBoundingSphere();g.computeBoundingBox();
   const m=new T.Mesh(g,decal?this.overlay:this.mat);
   if(decal)m.userData.decal=true;
   m.userData.range=this.range;m.userData.storey=this.storey;m.renderOrder=m.material.transparent?2.04:0;
   this.root.add(m);this.arr.length=0;
 }
}
export class Landmarks{
 constructor(scene){
  this.mat=scene.material(vertex,surface,{side:T.DoubleSide});this.root=new T.Group();
  this.liquid=scene.material(vertex,surface,{side:T.DoubleSide,transparent:true,depthWrite:false,forceSinglePass:true});
  scene.world.add(this.root);this.map=scene.map;
  if(scene.software)this.moving=new T.Group();
  this.sites=[...falls.map(f=>({x:f.x,z:f.z,range:1360,generate:b=>buildCascades(b,f,this.liquid)})),
     {x:3552,z:-11938,range:1730,generate:b=>{b.overlay=this.liquid;buildGate(b,this.map)}}];
  for(let [x,z,ang] of [[-34,-3,.18],[-231,132,-.62]]){
   const at=(u,y,w)=>V(x+u*Math.cos(ang)-w*Math.sin(ang),2463.306+y,z+w*Math.cos(ang)+u*Math.sin(ang));
   this.sites.push({x,z,range:226,generate:b=>{
    const people=[
      [-6.04,.14,.99,.54,0x325984,0xdeb367,0x354765,.91,1],
      [-5.21,1.19,.88,.928,0xcd322d,0xb33821,0x453728,1.15,0],
      [-4.48,1.45,1.037,.35,0x3d403c,null,0x324255,1.13,0],
      [-.423,1.56,1.06,.097,0xb76022,null,0x151a23,1.17,0],
      [.311,1.72,.915,-.77,0xd7d0b9,0xcdad69,null,.95,0],
      [2.733,-.414,.946,2.31,0x357e81,0x2d2828,null,1.1,.74],
      [4.46,1.52,1.04,.42,0x432726,null,null,.96,0],
      [5.177,1.48,.94,-.27,0xe1b826,0xa93038,0x443e3a,1,0]
    ];
    plaza(b,at,x===-34?people:people.slice(2,6));
   }})
  }
  for(const fork of this.map.forks||[]){
    this.sites.push({x:fork.p[0],z:fork.p[2],range:1660,generate:b=>buildFork(b,fork)});
  }
  for(const port of this.map.ports)this.sites.push({x:port.x,z:port.z,range:912,generate:b=>buildPortal(b,port)});
  for(const [idx,pts] of this.map.roads.entries())for(let start=0;start<pts.length-1;start+=68){
    const end=Math.min(pts.length-1,start+68),[x,,z]=pts[(start+end)>>1];
    this.sites.push({x,z,range:1660,generate:b=>buildSection(b,pts,start,end,this.map.meta.roadInfo[idx],idx)});
  }
 }
 update(p){
   for(const f of this.sites){
    if(!f.ready&&Math.hypot(p.x-f.x,p.z-f.z)<f.range+326){
      const b=new Build(this.mat,this.root,f.range);f.generate(b);b.flush();f.ready=true;
      if(this.moving){
        const compact=new Build(this.mat,this.moving,f.range,true);
        f.generate(compact);compact.flush()
      }
    }
   }
   for(const group of this.moving?[this.root,this.moving]:[this.root])for(const m of group.children){
     const s=m.geometry.boundingSphere;
     m.visible=s.center.distanceToSquared(p)<(s.radius+m.userData.range)**2;
   }
 }
}
