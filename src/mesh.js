import * as T from 'three';
import {clamp,lerp,smooth} from './data.js';
const steps=32, n=steps+1,count=n*n;
const patterns=[];
// Edges use exactly the same vertex positions as the parent grid. No skirts over water.
function grid(flags){
 if(patterns[flags])return patterns[flags];
 function address(x,z){
   if((flags&1&&x===0)||(flags&2&&x===steps))z-=z&1;
   if((flags&4&&z===0)||(flags&8&&z===steps))x-=x&1;
   return z*n+x;
 }
 const tris=[];
 function add(a,b,c){if(a!==b&&b!==c&&a!==c)tris.push(a,b,c)}
 for(let z=0;z<steps;z++)for(let x=0;x<steps;x++){
  let a=address(x,z),b=address(x+1,z),c=address(x,z+1),d=address(x+1,z+1);
  if((x+z)&1){add(a,c,d);add(a,d,b)}
  else{add(a,c,b);add(b,c,d)}
 }
 return patterns[flags]=new T.Uint16BufferAttribute(tris,1)
}
export class Terrain {
 constructor(data,world,material,water){
  this.map=data;this.group=new T.Group();this.liquid=new T.Group();
  this.ground=material;this.water=water;
  world.add(this.group,this.liquid);
  this.cache=new Map();this.frame=0;this.lastX=1e7;this.lastZ=1e7;
 }
 create(x,z,edge){
   const s=edge/steps,gridHeight=new Float32Array(count*3),info=new Float32Array(count*3);
   const v={},data=this.map;
   let wet=false;
   for(let j=0,i=0;j<n;j++)for(let k=0;k<n;k++,i+=3){
    const px=x+s*k,pz=z+s*j;
    data.sample(px,pz,v);
    gridHeight[i]=px;gridHeight[i+1]=v.h;gridHeight[i+2]=pz;
    info[i]=v.w;info[i+1]=v.q;info[i+2]=s;
    if(v.w>v.h-.1)wet=true;
   }
   const normals=new Int16Array(count*3);
   for(let j=0,i=0;j<n;j++)for(let k=0;k<n;k++,i+=3){
    const px=gridHeight[i],pz=gridHeight[i+2];
    const dx=(k===0?data.sample(px-s,pz):gridHeight[i-2])-(k===steps?data.sample(px+s,pz):gridHeight[i+4]);
    const dz=(j===0?data.sample(px,pz-s):gridHeight[i-3*n+1])-(j===steps?data.sample(px,pz+s):gridHeight[i+3*n+1]);
    const m=32767/Math.hypot(dx,2*s,dz);
    normals[i]=dx*m;normals[i+1]=2*s*m;normals[i+2]=dz*m;
   }
   const geometry=new T.BufferGeometry();
   geometry.setAttribute('position',new T.BufferAttribute(gridHeight,3));
   geometry.setAttribute('ma',new T.BufferAttribute(info,3));
   geometry.setAttribute('normal',new T.BufferAttribute(normals,3,true));
   geometry.computeBoundingSphere();
   let groundMesh=new T.Mesh(geometry,this.ground);
   let lake=null;
   if(wet){
     const wg=new T.BufferGeometry();
     const caps=gridHeight.slice(),params=info.slice(),gradient=new Float32Array(caps.length);
     for(let j=0,i=0;j<n;j++)for(let k=0;k<n;k++,i+=3){
       const px=gridHeight[i],pz=gridHeight[i+2];
       const v=info[i];params[i]=v-gridHeight[i+1];caps[i+1]=v;
       if(v<1)continue;
       let l=k>0?info[i-3]:0,r=k<steps?info[i+3]:0,b=j>0?info[i-3*n]:0,f=j<steps?info[i+3*n]:0;
       if(k===0){data.sample(px-s,pz,paramsTemp);l=paramsTemp.w}
       if(k===steps){data.sample(px+s,pz,paramsTemp);r=paramsTemp.w}
       if(j===0){data.sample(px,pz-s,paramsTemp);b=paramsTemp.w}
       if(j===steps){data.sample(px,pz+s,paramsTemp);f=paramsTemp.w}
       gradient[i]=((l||v)-(r||v))*.5/s;gradient[i+1]=1;gradient[i+2]=((b||v)-(f||v))*.5/s;
     }
     wg.setAttribute('position',new T.BufferAttribute(caps,3));
     wg.setAttribute('ma',new T.BufferAttribute(params,3));
     wg.setAttribute('normal',new T.BufferAttribute(gradient,3));
     // Extend the culling volume to the actual water surface, including 90 m deep basins.
     const bounds=geometry.boundingSphere;
     const sample=new T.Vector3();
     for(let v=0;v<count;v++){
      const i=v*3;
      if(caps[i+1]>100&&params[i]>-.25)bounds.expandByPoint(sample.fromArray(caps,i))
     }
     bounds.radius+=s*1.5;
     wg.boundingSphere=bounds.clone();
     lake=new T.Mesh(wg,this.water);lake.renderOrder=2;
   }
   return {groundMesh,lake,flags:-1,frame:0}
 }
 update(cam,lod=1){
   let x=cam.x,z=cam.z;
   if(Math.hypot(x-this.lastX,z-this.lastZ)<10&&this.lod===lod&&Math.abs(cam.y-this.lastY)<75)return;
   this.lod=lod;this.lastX=x;this.lastZ=z;this.lastY=cam.y;
   this.group.clear();this.liquid.clear();
   let frame=++this.frame;
   const high=Math.max(0,cam.y-this.map.floor(x,z)-190)*.43;
   const need=(a,b,e)=>Math.max(Math.abs(x-a-e*.5),Math.abs(z-b-e*.5),high)<(2.38*lod+.47)*e;
   const draw=(a,b,e)=>{
     if(e>(lod>.94?32:64)&&need(a,b,e)){
       const h=e/2;
       draw(a,b,h);draw(a+h,b,h);draw(a,b+h,h);draw(a+h,b+h,h);
       return;
     }
     const key=a+','+b+','+e;
     let t=this.cache.get(key);
     if(!t){t=this.create(a,b,e);this.cache.set(key,t)}
     const g=e*2,ox=Math.floor(a/g)*g,oz=Math.floor(b/g)*g;
     let flags=0;
     if(a===ox){if(!need(ox-g,oz,g))flags|=1}else if(!need(ox+g,oz,g))flags|=2;
     if(b===oz){if(!need(ox,oz-g,g))flags|=4}else if(!need(ox,oz+g,g))flags|=8;
     if(flags!==t.flags){
      t.flags=flags;
      const addr=grid(flags);
      // Keep a private copy so disposing a tile never tears down a neighbour's index buffer.
      t.groundMesh.geometry.setIndex(addr.clone());
      if(t.lake){
       const w=t.lake.geometry,lev=w.attributes.position.array,dep=w.attributes.ma.array;
       const ca=addr.array,water=[];
       for(let l=0;l<ca.length;l+=3){
         const a=ca[l]*3,b=ca[l+1]*3,c=ca[l+2]*3;
         if(lev[a+1]>0&&lev[b+1]>0&&lev[c+1]>0&&Math.max(dep[a],dep[b],dep[c])>-.1)water.push(ca[l],ca[l+1],ca[l+2]);
       }
       w.setIndex(water);
      }
     }
     t.frame=frame;
     this.group.add(t.groundMesh);
     if(t.lake)this.liquid.add(t.lake);
   };
   for(let a=-16384;a<16384;a+=4096)for(let b=-24576;b<32768;b+=4096){
     if(Math.abs(x-a-2048)<19000&&Math.abs(z-b-2048)<19000)draw(a,b,4096);
   }
   for(let [key,t] of this.cache){
    if(t.frame<frame-4||(this.cache.size>540&&t.frame<frame-1)){
      t.groundMesh.geometry.dispose();t.lake?.geometry.dispose();this.cache.delete(key)
    }
   }
 }
}
const paramsTemp={};
