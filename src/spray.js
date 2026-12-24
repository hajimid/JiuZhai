// Short-lived sprays and airborne droplets in the turbulent zone. A rising
// ballistic parcel loses momentum, disperses downwind and vanishes into foam.
import {basic} from './common.js';
import * as T from 'three';
import {random} from './data.js';
import {falls,margin,vein} from './shelves.js';
const sprayVert=basic+/* glsl */`
attribute vec4 launch;
attribute vec2 life;
varying float alpha;
varying vec3 tone;
void main(){
 if(uPass>.5){alpha=0.;gl_PointSize=1.;gl_Position=vec4(2.,2.,2.,1.);return;}
 float u=fract(life.x+uTime/launch.w);
 float age=u*launch.w;
 vec3 p=position+launch.xyz*age;
 p.x+=uWind*.4*age*age;
 p.y-=4.905*age*age;
 vec4 eye=viewMatrix*vec4(p,1.);
 gl_Position=projectionMatrix*eye;
 gl_PointSize=clamp((.021+life.y*.083)*1210./max(1.,-eye.z),1.17,8.);
 alpha=sin(u*3.14159)*(.23+.61*life.y)*inv(84.,278.,-eye.z)*smoothstep(.68,6.,-eye.z);
 tone=surround(mix(vec3(.696,.849,.894),vec3(.978,.999,1.),life.y));
}`;
const sprayFrag=/* glsl */`
varying float alpha;varying vec3 tone;
void main(){
 float m=1.-smoothstep(.18,.49,length(gl_PointCoord-.5));
 gl_FragColor=vec4(tone,m*alpha);
}`;
export class Spray{
 constructor(scene){
  const rnd=random(781);
  const mat=scene.material(sprayVert,sprayFrag,{transparent:true,depthWrite:false});
  this.items=falls.map(f=>{
   let pos=[],velocity=[],life=[];
   for(let i=0;i<59500;i++){
    const x=f.x+(rnd()-.5)*2*f.r;
    if(vein(f,x)<.17&&rnd()<.83)continue;
    const y=f.y-f.h+.19;
    if(rnd()<.384){
      // Fine spray formed by the exposed shelves halfway down the face.
      const drop=.153+rnd()*.583;
      const z=margin(f,x)-(f.pearl?11.41:9.6)*Math.sqrt(drop)-rnd()*2.08;
      const initial=f.h*(1-drop);
      const v=-(.64+rnd()*7.65);
      const lifeSec=(v+Math.sqrt(v*v+2*9.81*initial))/9.81;
      pos.push(x,y+initial,z);
      velocity.push((rnd()-.5)*4.93,v,-1.72-4.49*rnd(),lifeSec);
      life.push(rnd(),rnd()*.79);
      continue;
    }
    const z=margin(f,x)-(f.pearl?21.5:18.24)+2.49*rnd()-rnd()*5.12;
    const ledge=rnd()<.23,initial=ledge?1.45+rnd()*3.02:.16+rnd()*.44;
    const v=1.07+6.68*rnd();
    const duration=(v+Math.sqrt(v*v+2*9.81*initial))/9.81;
    pos.push(x,y+initial,z+(ledge?2.68:0.));
    velocity.push((rnd()-.5)*6.61,v,-.87-4*rnd(),duration);
    life.push(rnd(),rnd());
   }
   const g=new T.BufferGeometry();
   g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
   g.setAttribute('launch',new T.Float32BufferAttribute(velocity,4));
   g.setAttribute('life',new T.Float32BufferAttribute(life,2));
   g.computeBoundingSphere();g.boundingSphere.radius+=16;
   const mesh=new T.Points(g,mat);mesh.renderOrder=3;
   scene.world.add(mesh);return mesh;
  })
 }
 update(p,q){
  for(let o of this.items){
   const g=o.geometry,r=g.boundingSphere;
   o.visible=p.distanceToSquared(r.center)<(r.radius+296)**2;
   if(o.visible)g.setDrawRange(0,Math.round(g.attributes.position.count*[.38,.643,.878,1.][q]));
  }
 }
}
