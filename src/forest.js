import {falls,margin,vein} from './shelves.js';
import * as T from 'three';
import {random,noise,smooth,clamp,gateSite} from './data.js';
import {wells,rightEdge,streamAxis,streamWidth,floorSide,foreEdge,deskY} from './station.js';
import {basic,fs} from './common.js';
export const treeVert=basic+/* glsl */`
attribute vec4 origin;
attribute vec4 species;
varying vec4 vUV;
varying vec3 vP,vColor;
varying vec4 vMisc;
void main(){
 vec3 base=origin.xyz;
 float h=origin.w;
 float variant=species.x;
 float seed=species.y;
 float leafT=species.z;
 float width=species.w;
 bool pine=variant<3.5;
 vec3 color=pine?needles(leafT):broadleaf(leafT);
 float winter=smoothstep(.53,.89,uSeason.w);
 if(!pine&&variant<9.5&&seed<.78*winter)variant=10.+mod(floor(seed*131.3),2.);
 float power=1.+(seed-.5)*.34;
 vec3 eye=(uPass==2.?base+uSun*1111.:uEye);
 vec3 center=base+vec3(0.,h*.46,0.);
 vec3 d=eye-center;
 float dist=max(.01,length(d));
 vec3 front=normalize(vec3(d.x,.0,d.z)+vec3(.00001,0.,0.));
 vec3 axis=vec3(front.z,0.,-front.x);
 float tilt=asin(clamp(d.y/dist,0.,1.));
 float view=smoothstep(.237,.495,tilt)+smoothstep(.934,1.21,tilt);
 float tile=floor(view);
 float f=fract(view);
 vec3 lift=vec3(0.,cos(tilt),0.)-front*sin(tilt);
 vec2 q=position.xy;
 float crop=pine?(variant>1.5&&variant<2.5?.49:.79):(variant>4.5&&variant<5.5?.62:.99);
 q.x*=crop;
 float flip=dot(axis,uSun)>0.?-1.:1.;
 vec2 uv=q*vec2(flip,1.)+.5;
 vec2 address=vec2(mod(variant,6.),5.-floor(variant/6.)-tile*2.);
 vUV=vec4((uv+address)/6.,f,tile);
 float s=sin(seed*25.+uTime*1.68+base.x*.19)+.53*sin(uTime*3.16+base.z*.12);
 vec3 wind=(uPass==2.?vec3(0.):vec3(.0064,0.,.0022))*uWind*h*s*pow(sat(q.y+.5),2.);
 vec3 world=center+axis*q.x*h*width+lift*q.y*h+wind;
 vP=world;
 float farFade=1.-smoothstep(uRange*.78,uRange,dist);
 float closeFade=smoothstep(.78,1.16,dist/min(26.,max(9.5,h*1.71)));
 vColor=color*power;
 vMisc=vec4(seed,h,closeFade*farFade,float(pine));
 if(uPass==2.)vMisc.z=1.;
 gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`;
export const treeFrag=fs+/* glsl */`
uniform sampler2D ttrees;
varying vec4 vUV,vMisc;
varying vec3 vP,vColor;
void main(){
 if(clipped(vP)||vMisc.z<.01)discard;
 vec4 s=texture2D(ttrees,vUV.xy);
 if(vUV.z>.002){
   vec4 b=texture2D(ttrees,vUV.xy-vec2(0.,1./3.));
   s=mix(s,b,vUV.z);
 }
 float threshold=mix(.89,.247,vMisc.z);
 if(s.a<threshold)discard;
 if(uPass==2.){gl_FragColor=writeDepth();return;}
 float leaf=smoothstep(.06,.52,s.g);
 float luminance=s.r;
 vec3 albedo=mix(vec3(.46,.365,.293),vColor,leaf);
 float snow=max(snowDust(),smoothstep(snowLine()-55.,snowLine()+180.,vP.y+vMisc.x*185.));
 float frost=smoothstep(.29,.71,s.b*1.21+snow*.38-.24)*snow;
 albedo=mix(albedo,iceTone(s.b),frost);
 float sunny=localSun(vP+vec3(0.,.10*vMisc.y,0.)+uSun*vMisc.y*.123);
 vec3 vis=slopeShade(vP);
 float lit=sunny*sunPower()*lightPattern(vP)*mix(vis.r,vis.g,uEvening);
 vec3 shade=tintSky()*(.47+.214*uCover+uSeason.w*.05)*(.69+.31*vis.b);
 vec3 sun=tintSun()*(.323+.632*luminance);
 vec3 col=albedo*(shade+sun*lit)*(.255+1.056*luminance);
 col*=1.-uRain*.13;
 vec3 bright=max(col-vec3(.739),vec3(0.));
 col=min(col,vec3(.739))+.261*(1.-exp(-bright/.261));
 col+=vec3(.017,.022,.024)*(1.-luminance);
 gl_FragColor=vec4(aerial(surround(col),vP),1.);
}`;
export class Forest {
 constructor(map,world,material){
   this.group=new T.Group();world.add(this.group);this.cache=new Map();this.map=map;this.material=material;
   this.frame=0;this.last=new T.Vector3(9999,9999,9999);
   this.passage=new Set();
   for(const path of [...map.walks,[[-34,-30],[-36,-13],[-36,-5]],[[-47,-5],[-21,-1]],[[-238,137],[-224,127]],[[-230,115],[-231,132]]]){
    for(let j=1;j<path.length;j++){
      const [x,z]=path[j-1],[u,v]=path[j],n=Math.ceil(Math.hypot(x-u,z-v)/1.8);
      for(let i=0;i<=n;i++){
       const X=Math.round((x+(u-x)*i/n)/2),Z=Math.round((z+(v-z)*i/n)/2);
       for(let k=-1;k<=1;k++)for(let l=-1;l<=1;l++)this.passage.add((X+k)*32768+Z+l);
      }
    }
   }
 }
 chunk(x,z){
   const p={},origin=[],attr=[],rand=random(Math.imul(x,163467)^Math.imul(z,888853)^16330911);
   const map=this.map;
   const step=128/29;
   // A clustered mountain forest, with low alder and scrub at the shoreline.
   for(let i=0;i<29*29;i++){
     let X=x+(i%29+.5+(rand()-.5)*1.37)*step,Z=z+(Math.floor(i/29)+.5+(rand()-.5)*1.37)*step;
     let y=map.sample(X,Z,p),a=noise(X*.00883,Z*.00883),b=noise(X*.026,Z*.026),g=noise(X*.003,Z*.003);
     const wet=p.w>1,bank=wet?y-p.w:38;
     const verge=p.road;
     let high=smooth(2740,3290,y);
     const grove=noise(16.94+X*.018,Z*.018-4.15);
     const clear=1-smooth(1.1,13.2,bank);
     // Open coves and roadside sight lines. Dense mixed stands alternate
     // with exposed shoreline, rock and low patches of alder.
     if(verge<2.96+.9*b||verge<17&&grove<.42+(.35-.025*verge))continue;
     const keep=noise(X*.391+18.3,Z*.391-82.6);
     if(keep<(.058+.139*(1-grove)+.45*clear*(1-smooth(.19,.74,grove))))continue;
     if(Z< -335&&Z> -893){
       const f=falls[X<1450?0:1];
       if(Math.abs(X-f.x)<f.r+2&&Z<margin(f,X)+8)continue;
     }
     if(gateSite(X,Z)<1.2||bank<=.05||y>3530+g*330||this.passage.has(Math.round(X*.5)*32768+Math.round(Z*.5)))continue;
     let dyX=map.sample(X+3.75,Z)-y,dyZ=map.sample(X,Z+3.75)-y;
     let incline=(dyX*dyX+dyZ*dyZ)/14.06;
     let slope=smooth(1.28,3.21,incline);
     if(rand()<slope*.996||rand()<smooth(3310,3770,y)*.83||a<.086&&b<.32)continue;
     const c=noise(3.71+X*.0126,Z*.0126+4.027);
     let pine=rand()<clamp(.198+.80*smooth(.29,.77,c)*.82+high*.6+(g-.5)*.42-.16*(1-smooth(.4,3,bank)),.066,.978);
     if(Z< -10300&&X>2850&&X<4690)pine=rand()<.851;
     const shrub=rand()<(verge<7.42?.94:bank<.41?.76:.135);
     if(shrub)pine=false;
     let species=pine?Math.floor(rand()*4):(shrub?8+Math.floor(rand()*2):4+Math.floor(rand()*6));
     let h=(shrub?2.2+rand()*5.4:pine?10+rand()*13:6.1+rand()*10.6)*(.85+.32*a)*(.85+.33*b)*(1-slope*.36);
     let tint=pine?clamp(a*.45+.55*rand()):clamp(.463+(noise(X*.019+38,Z*.019+28)-.5)*.92+(a-.5)*.53+(rand()-.5)*.56);
     let w=.77+rand()*.52;
     if(rand()<.012){species=10+Math.floor(rand()*2);h*=.86}
     origin.push(X,y-h*.015-.17,Z,h);attr.push(species,rand(),tint,w);
     if(bank<1.8&&grove>.46||rand()<.196){
       let xx=X+rand()*3.5-1.75,zz=Z+rand()*4.1-2.05;
       let yy=map.sample(xx,zz,p);
       if(yy>p.w-.08&&p.road>2.89){
        origin.push(xx,yy-.17,zz,1.61+rand()*3.7);
        attr.push(8+Math.floor(rand()*2),rand(),clamp(tint+(rand()-.5)*.65),1.5+rand()*.69);
       }
     }
   }
   // Low ground cover on the cuts. Keep an open sightline over the guardrail.
   for(let nz=z;nz<z+128;nz+=16)for(let nx=x;nx<x+128;nx+=16){
     if(!map.roadCells.has(nx/16*4096+nz/16))continue;
     const r=random(Math.imul(nx,18634)^Math.imul(nz,2171331)^7335901);
     for(let j=0;j<21;j++){
       const X=nx+r()*16,Z=nz+r()*16;
       if(gateSite(X,Z)<6||this.passage.has(Math.round(X*.5)*32768+Math.round(Z*.5)))continue;
       let y=map.sample(X,Z,p);
       if(p.road<1.12||p.road>14.5||y<p.w+.16)continue;
       const clump=noise(X*.097+115.6,Z*.097-18.074);
       if(clump<.25+r()*.37)continue;
       const size=(.52+(clump-.21)*1.54+r()*.81)*(.58+.44*smooth(1.5,6.3,p.road));
       const color=clamp(.006+noise(X*.056,Z*.056)*.47+.29*(r()-.5));
       const bundle=clump>.56?3:1;
       for(let k=0;k<bundle;k++){
         const xx=X+(k?3.7*r()-1.85:0),zz=Z+(k?3.7*r()-1.85:0);
         const yy=k?map.sample(xx,zz,p):y;
         if(p.road<1.12||yy<p.w+.173||Math.abs(yy-y)>1.27)continue;
         if(p.road<3.6&&size>1.2&&r()>.46)continue;
         origin.push(xx,yy-.197,zz,size*(k?.49+r()*.36:1));
         attr.push(8+Math.floor(r()*2),r(),clamp(color+.28*(r()-.5)),1.52+r()*.98)
       }
     }
   }
   if(z< -11550&&z> -12260&&x>3210&&x<3950){
     const r=random(233);
     function plant(u,v,h,kind,base,width){
       const X=3552-.925*u+.38*v,Z=-11938+.38*u+.925*v;
       const phase=r(),tint=.087+.541*r(),wide=1.19+.647*r();
       if(X<x||X>=x+128||Z<z||Z>=z+128)return;
       map.sample(X,Z,p);
       if(base===undefined&&(p.road<1.946||p.h<p.w+.164||v<37&&v>foreEdge(u)&&u>floorSide(v,-1)-1.4&&u<floorSide(v,1)+1.4))return;
       // Keep the tapered islands open above the white lines. A close
       // verge carries low planting instead of an overhanging crown.
       if(base===undefined&&v>145&&h>3&&p.road<.34*h*wide+.58){
         kind=8+(kind%2);
         h=1.04+phase*1.21;
       }
       origin.push(X,(base!==undefined?2002.45+base:p.h)-.117,Z,h);
       attr.push(kind,phase,tint,width??wide);
     }
     for(let i=0;i<1068;i++){
       const side=r()>.5?1:-1,u=r(),v=r();
       let a=side*(62+r()*23),d=-71+337*u;
       if(i<143){
        a=side*(32+r()*31);d=-53+v*65;
        if(side<0&&d>-34&&a<-25)continue;
       }else if(i<311){
        a=-3+24*(r()-.5)*2;d=181+u*51;
        if((a+3)**2/525+(d-205)**2/693>1)continue;
       }else if(i<445){a=28.5+r()*5.6;d=7+v*133}
       else if(i<520){a=side*(29+r()*18);d=211+u*54}
       if(d<145&&d>2&&a<0&&a>-61||d>64&&d<136&&a>0&&a<29)continue;
       let shrub=v<.59||i>=311&&i<445;
       plant(a,d,shrub?.812+r()*2.19:4.09+r()*10.8,shrub?8+Math.floor(r()*2):Math.floor(r()*4));
     }
     // Planters rooted on top of the structure, never inside the hall.
     plant(6.4,65.86,6.67,3,6.795);
     plant(6.73,65.21,4.14,5,6.788);
     for(let i=0;i<68;i++){
       const t=r()*6.283,k=r()*2.96;
       plant(6.4+k*Math.cos(t),65.86+k*Math.sin(t),.438+r()*.419,8+i%2,6.795);
     }
     for(let i=0;i<74;i++){
       const v=31+57*r(),u=-40.68+4.16*Math.sin((v-4)*.054)+1.31*Math.cos(v*.081);
       plant(u+r()*3.34-1.67,v,1.29+r()*5.41,Math.floor(r()*6),6.23);
     }
     for(let i=0;i<52;i++)plant(-45.31+r()*4.64-2.32,-11.1+r()*4.89,3.7+r()*7.38,Math.floor(r()*4),.071);
     for(let i=0;i<147;i++){
       const v=67+r()*60.33;
       plant(rightEdge(v)+.46+r()*1.32,v,.69+r()*1.41,8+i%2,6.784);
     }
     for(let i=0;i<288;i++){
       const v=-119+r()*366;
       const side=i%2?1:-1;
       const u=streamAxis(v)+side*(streamWidth(v)+1.09+r()*3.08);
       plant(u,v,i%4===1?3.436+r()*6.99:.56+r()*1.944,i%4===1?i%6:8+i%2);
     }
     for(let i=0;i<110;i++){
       const u=-22.73+r()*32,v=31.2+r()*5.27;
       if(Math.abs(u-10.14)<1.64)continue;
       plant(u,v,.44+r()*.73,8+i%2,deskY(u,v));
     }
     for(let [x,z,h,ring] of wells){
       plant(x,z,h*.74,5,h*.275,.46);
       for(let i=0;i<6;i++){
         const k=i*2.41,sz=h*(.235+r()*.32);
         const high=h*(.382+r()*.246);
         plant(x+.037*h*Math.cos(k),z+.044*h*Math.sin(k),sz,5,high,.557);
       }
       for(let i=0;i<28;i++){
         const k=i*2.4,d=(ring-.178)*Math.sqrt(r());
         plant(x+d*Math.cos(k),z+d*Math.sin(k),.26+.411*r(),8+i%2,.177,1.171);
       }
     }
     for(let i=0;i<117;i++){
       const s=i%2?1:-1,x=s<0?-27.2:23.78,v=160.4+r()*11.667;
       plant(x+s*r()*4,v,.64+r()*1.33,8+i%2);
     }
   }
   for(const f of falls){
     if(f.x+f.r+4<x||f.x-f.r-4>x+128||f.z<z-44||f.z>z+168)continue;
     // Low alders in the tufa islets; the face itself is clear of trees.
     for(let i=-f.r+1;i<f.r-1;i+=.598){
       const X=i+f.x;
       if(X<x||X>=x+128)continue;
       const groves=noise(X*.097,f.x*.018);
       const r=random(Math.floor((X+112)*32)*1531);
       if(vein(f,X)>(f.pearl?.418:.626)+.269*groves&&groves<.67)continue;
       for(let k=0;k<(f.pearl?2:4);k++){
         let u=X+r()-.5;
         let v=margin(f,u)+.88+r()*(f.pearl?5.9:10.2);
         if(v<z||v>=z+128)continue;
         let broad=r();
         let h=.93+(f.pearl?3.44:6.54)*groves*(.52+.8*broad);
         if(k===0&&groves>.51&&r()>.84)h*=1.887;
         origin.push(u,f.y-.34,v,h);
         attr.push(k===0&&broad>.918?2:8+Math.floor(r()*2),r(),clamp(.16+noise(u*.12,v*.2)*.69+(r()-.5)*.37),1.18+r()*.82);
       }
     }
   }
   const g=new T.InstancedBufferGeometry();
   g.setAttribute('position',new T.Float32BufferAttribute([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3));
   g.setIndex([0,1,2,0,2,3]);
   g.setAttribute('origin',new T.InstancedBufferAttribute(new Float32Array(origin),4));
   g.setAttribute('species',new T.InstancedBufferAttribute(new Float32Array(attr),4));
   g.instanceCount=origin.length/4;
   let box=new T.Box3();box.setFromBufferAttribute(g.attributes.origin);box.expandByScalar(33);
   g.boundingSphere=box.getBoundingSphere(new T.Sphere());
   const mesh=new T.Mesh(g,this.material);mesh.renderOrder=1;
   return {mesh,frame:0}
 }
 update(p,range){
   if(this.last.distanceToSquared(p)<32*32&&range===this.range)return;
   this.last.copy(p);this.range=range;
   const x0=Math.floor(p.x/128),z0=Math.floor(p.z/128),n=Math.ceil(range/128)+1;
   let frame=++this.frame;this.group.clear();
   for(let j=z0-n;j<=z0+n;j++)for(let i=x0-n;i<=x0+n;i++){
     let x=i*128,z=j*128,dx=x+64-p.x,dz=z+64-p.z;
     if(dx*dx+dz*dz>(range+116)**2)continue;
     const y=this.map.sample(x+64,z+64);
     if((p.y-y)**2+dx**2+dz**2>(range+233)**2)continue;
     let key=i*1024+j;
     let unit=this.cache.get(key);
     if(!unit){unit=this.chunk(x,z);this.cache.set(key,unit)}
     unit.frame=frame;
     this.group.add(unit.mesh);
   }
   for(let [k,t] of this.cache)if(t.frame<frame-4||this.cache.size>570&&t.frame<frame-1){this.cache.delete(k);t.mesh.geometry.dispose()}
 }
}
