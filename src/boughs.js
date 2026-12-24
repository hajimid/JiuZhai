import * as T from 'three';
import {basic,fs} from './common.js';
// Each fork has two points, two radii, the branch-tip texture index and baked light.
// These are the same branch systems used to generate the distant forest atlas.
export function boughData(buffer){
 const a=new Int16Array(buffer.buffer,buffer.byteOffset,buffer.byteLength/2);
 let ix=0;
 return Array.from({length:12},()=>{
   const n=a[ix++],out=new Float32Array(n*10);
   for(let j=0;j<n*10;j++){
     let k=j%10;out[j]=a[ix++]/(k===8?1:k===3||k===7?64000:16000);
     if(k===8&&out[j]>=0){
       const sc=out[j]<4?.91:.78;
       out[j-5]*=sc;out[j-1]*=sc;
     }
   }
   return out;
 });
}
const nearVert=basic+/* glsl */`
attribute vec4 startA,endB,origin,species;
attribute vec2 tuft;
varying vec3 vPos,vTint;
varying vec4 vSpray;
varying vec3 vData;
void main(){
 float seed=species.y,h=origin.w;
 bool pine=species.x<3.5;
 float variant=tuft.x;
 float dist=distance(origin.xyz+vec3(0.,h*.46,0.),uEye);
 float scale=min(26.,max(9.5,1.71*h));
 float fade=inv(scale*.78,scale*1.16,dist)*smoothstep(.48,1.73,distance(cameraPosition,origin.xyz+startA.xyz*h));
 float w=species.w;
 mat2 turn=rot(seed*6.283185);
 vec3 a=startA.xyz,b=endB.xyz;
 a.xz=turn*a.xz*w;b.xz=turn*b.xz*w;
 float bend=sin(uTime*1.44+origin.x*.134+origin.z*.042);
 vec3 sway=vec3(.0041,0.,.002)*bend*uWind;
 a+=sway*sq(a.y);b+=sway*sq(b.y);
 vec3 stem=origin.xyz+a*h;
 vec3 toCam=normalize(cameraPosition-stem+vec3(0.,.001,0.));
 vec3 across=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]);
 vec3 top=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);
 vec2 q=position.xy;
 vec3 p;
 vec2 attr=position.xy+.5;
 if(variant<0.){
  vec3 lengthwise=b-a;
  vec3 side=normalize(cross(lengthwise,toCam)+vec3(.0000001));
  float radius=mix(startA.w,endB.w,attr.y);
  p=stem+(lengthwise*(attr.y*1.04-.02)+side*radius*2.19*q.x)*h;
 }else{
  vec3 d=normalize(b-a);
  float angle=pine?atan(dot(d,top)*.63,dot(d,across)+.0001):dot(a,vec3(61.31,93.1,20.88));
  angle+=uWind*.027*sin(uTime*3.27+seed*64.31+70.*a.y);
  vec2 offset=rot(angle)*(q*vec2(startA.w*w,endB.w));
  p=stem+(across*offset.x+top*offset.y)*h;
  attr=(attr+vec2(mod(variant,4.),3.-floor(variant*.25)))*.25;
 }
 vSpray=vec4(attr,variant,tuft.y);
 vTint=(pine?needles(species.z):broadleaf(species.z))*(.812+.36*seed);
 vPos=p;vData=vec3(fade,h,seed);
 gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`;
const nearFrag=fs+/* glsl */`
uniform sampler2D tsprays,tbark;
varying vec3 vPos,vTint;
varying vec4 vSpray;
varying vec3 vData;
void main(){
 if(uPass==2.||clipped(vPos)||vData.x<.02)discard;
 vec3 c;
 float sun=localSun(vPos+uSun*.53+vec3(0.,.27,0.));
 vec3 vis=slopeShade(vPos);
 float light=sunPower()*lightPattern(vPos)*mix(vis.r,vis.g,uEvening);
 float occlusion=vSpray.w;
 float white=0.;
 if(vSpray.z<0.){
   if(vData.x<.27)discard;
   vec3 grain=texture2D(tbark,vec2(vSpray.x*.72+vData.z,vPos.y*.56)).rgb;
   c=grain*vec3(.958,.801,.718)*(.41+.69*sqrt(max(.0,1.-sq(vSpray.x*2.-1.))));
   white=.25*inv(.26,.5,abs(vSpray.x-.5));
 }else{
   vec4 col=texture2D(tsprays,vSpray.xy);
   if(col.a<.21+.68*(1.-vData.x))discard;
   c=mix(vec3(.36,.245,.159),vTint,smoothstep(.13,.61,col.g))*(.315+.73*col.r);
   occlusion*=.607+.466*col.r;
   white=smoothstep(.37,.78,col.b*(1.3-vData.z*.19));
 }
 float frost=max(snowDust(),smoothstep(snowLine()-32.,snowLine()+188.,vPos.y+vData.z*162.));
 c=mix(c,iceTone(occlusion),frost*white);
 c*=tintSky()*(.322+.222*uCover+.149*vis.b)*(.46+occlusion*.64)+
      tintSun()*light*(.13+.87*sun)*occlusion;
 gl_FragColor=vec4(aerial(surround(c*(1.-uRain*.11)),vPos),1.);
}`;
const MAX=240;
function prototype(a){
 const g=new T.InstancedBufferGeometry();
 let p=[],u=[],v=[],kind=[],idx=[];
 for(let i=0,j=0;i<a.length;i+=10,j+=4){
   for(let k=0;k<4;k++){
    p.push((k===0||k===3)?-.5:.5,k<2?-.5:.5,0);
    u.push(...a.subarray(i,i+4));v.push(...a.subarray(i+4,i+8));kind.push(a[i+8],a[i+9]);
   }
   idx.push(j,j+1,j+2,j,j+2,j+3)
 }
 g.setIndex(idx);
 for(const [name,values,n] of [['position',p,3],['startA',u,4],['endB',v,4],['tuft',kind,2]])g.setAttribute(name,new T.Float32BufferAttribute(values,n));
 for(let name of ['origin','species'])g.setAttribute(name,new T.InstancedBufferAttribute(new Float32Array(MAX*4),4).setUsage(T.DynamicDrawUsage));
 g.instanceCount=0;return g
}
export class Boughs {
 constructor(scene,data){
  this.mat=scene.material(nearVert,nearFrag,{side:T.DoubleSide});
  this.group=new T.Group();scene.world.add(this.group);
  this.models=data.map(a=>{
    const m=new T.Mesh(prototype(a),this.mat);
    m.frustumCulled=false;m.renderOrder=1;
    this.group.add(m);return m;
  });
  this.last=new T.Vector3(1e5,1e5,1e5)
 }
 update(scene){
   const p=scene.camera.position;
   const winter=scene.seasonMix.w>.72;
   if(this.last.distanceToSquared(p)<5&&winter===this.winter)return;
   this.last.copy(p);this.winter=winter;
   for(const m of this.models)m.geometry.instanceCount=0;
   for(const tile of scene.forest.group.children){
    const g=tile.geometry;
    if(g.boundingSphere.distanceToPoint(p)>47)continue;
    const a=g.attributes.origin.array,b=g.attributes.species.array;
    for(let i=0;i<a.length;i+=4){
      let h=a[i+3],r=Math.min(26,Math.max(9.5,1.71*h))*1.16+3.6;
      if((a[i]-p.x)**2+(a[i+1]+h*.46-p.y)**2+(a[i+2]-p.z)**2>r*r)continue;
      let t=b[i];
      if(winter&&t>=4&&t<10&&b[i+1]<.78)t=10+Math.floor(b[i+1]*131.3)%2;
      const model=this.models[t].geometry;
      if(model.instanceCount>=MAX)continue;
      const dest=model.instanceCount++*4;
      model.attributes.origin.array.set(a.subarray(i,i+4),dest);
      model.attributes.species.array.set(b.subarray(i,i+4),dest);
    }
   }
   for(const m of this.models){
    const g=m.geometry;m.visible=g.instanceCount>0;
    if(m.visible){g.attributes.origin.needsUpdate=true;g.attributes.species.needsUpdate=true}
   }
 }
}
