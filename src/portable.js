// Software rendering uses the same scene geometry and controls, even with WebGL unavailable.
import * as T from 'three';
import {hiddenWater,local,deck,gateY} from './station.js';
const settings=[
 ['noise',1024,1024],['canopy',1024,1024],['earth',512,512],['stone',512,512],
 ['sunny',2048,512],['cloud',1024,256],['dusk',1024,256],['light',1024,1024],['cliff',512,512],
 ...[2688,1344,672,336,168].map(n=>['trees',n,n]),['canopy',128,128],['cliff',256,256],['noise',256,256],['sprays',1024,1024],['boards',2048,512],['irradiance',1024,1024],['ysj',512,256]
];
const C=new T.Vector3(),D=new T.Vector3(),E=new T.Vector3();
const input32=new Float32Array(64);
export function needsSoftware(){
 if(typeof WebAssembly==='undefined')return false;
 let gl;
 try{
  gl=document.createElement('canvas').getContext('webgl2',{antialias:false});
  if(!gl)return true;
  const info=gl.getExtension('WEBGL_debug_renderer_info');
  const hw=info?gl.getParameter(info.UNMASKED_RENDERER_WEBGL):'';
  return /swiftshader|llvmpipe|softpipe|software|microsoft basic render|warp\s*\(/i.test(hw);
 }catch{return true}
 finally{gl?.getExtension('WEBGL_lose_context')?.loseContext()}
}
export class Raster{
 constructor(canvas){
   this.canvas=canvas;this.ctx=canvas.getContext('2d',{alpha:false,desynchronized:true});
   this.frustum=new T.Frustum();this.mat=new T.Matrix4();
   this.mirrorPosition=new T.Vector3(1e5,1e5,1e5);this.mirrorRotation=new T.Quaternion();
   this.source=fetch('assets/valley.wasm').then(r=>r.arrayBuffer()).then(b=>WebAssembly.instantiate(b,{}));
 }
 async init(textures,limbs,shelter){
   const {instance}=await this.source;
   const engine=this.e=instance.exports;
   this.cfg=new Float32Array(engine.memory.buffer,engine.init(),64);
   new Uint8Array(engine.memory.buffer,engine.shelterBuffer(),shelter.length).set(shelter);
   const offset=engine.getBuffer();
   this.f32=new Float32Array(engine.memory.buffer,offset,1184*256);
   this.s16=new Int16Array(engine.memory.buffer,offset,1184*512);
   this.u16=new Uint16Array(engine.memory.buffer,offset,1184*512);
   const tmp=typeof document==='undefined'?new OffscreenCanvas(2,2):document.createElement('canvas');
   const ct=tmp.getContext('2d',{willReadFrequently:true});
   let i=0;
   for(let [name,w,h] of settings){
    const image=textures['t'+name].value.image;
    tmp.width=w;tmp.height=h;
    ct.imageSmoothingQuality='high';
    ct.drawImage(image,0,0,w,h);
    const dst=engine.setTexture(i++,w,h);
    new Uint8Array(engine.memory.buffer,dst,w*h*4).set(ct.getImageData(0,0,w,h).data);
   }
   limbs.forEach((a,i)=>{
     let dst=engine.prototype(i,a.length/10);
     new Float32Array(engine.memory.buffer,dst,a.length).set(a);
   });
   tmp.width=tmp.height=1;
   this.output=new Uint8ClampedArray(engine.memory.buffer,engine.start(1,1,0),2304000*4);
 }
 resize(q){
   this.q=q;this.px=innerWidth;this.py=innerHeight;this.scale(false);
   this.mirrorPosition.set(1e5,1e5,1e5);
 }
 scale(still){
   this.still=still;const pixels=(still?[1670000,1780000,2040000,2290000]:[314000,497000,802000,1220000])[this.q];
   const ratio=Math.min(still?Math.min(2,devicePixelRatio):1,Math.sqrt(pixels/(this.px*this.py)));
   const w=Math.max(8,Math.floor(this.px*ratio)),h=Math.max(8,Math.floor(this.py*ratio));
   if(w!==this.width||h!==this.height){
    this.canvas.width=this.width=w;this.canvas.height=this.height=h;
    this.image=null;
   }
 }
 draw(world,camera,mirror,y){
   const e=this.e;
   let w=this.width,h=this.height;
   if(mirror){let mul=Math.min(this.still?.678:.588,Math.sqrt((this.still?382500:255000)/(w*h)));w=Math.max(2,w*mul|0);h=Math.max(2,h*mul|0)}
   let mat=camera.matrixWorld;
   camera.position.toArray(this.cfg,0);camera.getWorldDirection(C).toArray(this.cfg,3);
   D.setFromMatrixColumn(mat,0).toArray(this.cfg,6);
   E.setFromMatrixColumn(mat,1).toArray(this.cfg,9);
   this.cfg[12]=1/Math.tan(camera.fov*Math.PI/360);
   this.cfg[29]=this.still?0:1;this.cfg[13]=world.clock;world.seasonMix.toArray(this.cfg,14);
   this.cfg.set(world.meteo,18);this.cfg[24]=y;
   this.cfg[25]=world.uniforms.uRange.value;
   world.uniforms.uVelocity.value.toArray(this.cfg,26);
   e.start(w,h,+mirror);
   const frustum=this.frustum.setFromProjectionMatrix(this.mat.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
   const test=s=>!(mirror&&s.center.y+s.radius<y-.2)&&frustum.intersectsSphere(s);
   const t0=performance.now();
   for(let obj of world.terrain.group.children){
     const g=obj.geometry,a=g.attributes;
     if(!test(g.boundingSphere))continue;
     const n=a.position.count;
     this.f32.set(a.position.array);
     this.f32.set(a.ma.array,3*n);
     this.s16.set(a.normal.array,12*n);
     this.u16.set(g.index.array,15*n);
     e.tile(n,g.index.array.length)
   }
   const t1=performance.now();
   const coarse=!this.still&&(mirror||this.q<2);
   // Only opaque station meshes use deferred shading. The waterfall materials
   // need the background at each pixel for foam and gaps in the stream.
   const site=camera.position.z< -11266;
   const defer=site&&(this.still||coarse);
   let skip=0;
   if(site&&!mirror){
     const [u,v]=local(camera.position.x,camera.position.z),h=camera.position.y-gateY;
     if(u>-18&&u<10&&v>45&&v<136)skip=h<deck-.9?2:h>deck+.1?1:0;
   }
   let decal;
   const buildings=()=>{
     for(const o of (this.still?world.landmarks.root:world.landmarks.moving).children){
       if(!o.visible||skip&&o.userData.storey===skip||!test(o.geometry.boundingSphere))continue;
       if(!frustum.intersectsBox(o.geometry.boundingBox))continue;
       const a=o.geometry.attributes.position;
       if(o.userData.decal){decal=a;continue}
       this.f32.set(a.data.array);
       e.structures(a.count,+defer);
     }
   };
   if(defer)buildings();
   e.paint();
   if(!coarse)e.expand();
   const t2=performance.now();
   if(!defer)buildings();
   // Blend the ink only after the opaque paint has been resolved.
   if(decal){this.f32.set(decal.data.array);e.structures(decal.count,0)}
   if(coarse)e.expand();
   if(!mirror||this.q>0)for(let o of world.details.root.children){
     if(!o.visible||!test(o.boundingSphere))continue;
     this.f32.set(o.instanceMatrix.array);this.f32.set(o.instanceColor.array,o.count*16);
     e.objects(o.count);
   }
   const t3=performance.now();
   let foliage=[];
   for(let o of world.forest.group.children){
     let g=o.geometry;
     if(!test(g.boundingSphere)||g.instanceCount===0)continue;
     o.renderOrder=g.boundingSphere.center.distanceToSquared(camera.position);foliage.push(o);
   }
   foliage.sort((a,b)=>a.renderOrder-b.renderOrder);
   for(let o of foliage){
    let g=o.geometry;
    this.f32.set(g.attributes.origin.array);this.f32.set(g.attributes.species.array,g.instanceCount*4);
    e.groves(g.instanceCount);
   }
   const t4=performance.now();
   if(!mirror){
     const g=world.details.mist.geometry;
     this.f32.set(g.attributes.cloud.array);this.f32.set(g.attributes.misc.array,g.instanceCount*4);
     e.clouds(g.instanceCount);
     e.weather();
     this.image??=new ImageData(this.output.subarray(0,w*h*4),w,h);
     this.ctx.putImageData(this.image,0,0);
   }
   const t5=performance.now();
   this.last=[t1-t0,t2-t1,t3-t2,t4-t3,t5-t4].map(x=>Math.round(x*10)/10);
 }
 render(world){
   const c=world.camera,m=world.mirror,p=c.position;
   let y=world.map.surface(p.x,p.z);
   if(hiddenWater(p,c.getWorldDirection(C))){world.reflectFrame=-1}
   else if(world.reflectFrame<0||Math.abs(y-this.water)>.71||this.mirrorPosition.distanceToSquared(p)>(this.still?25:146)||this.mirrorRotation.angleTo(c.quaternion)>.146||world.frames-world.reflectFrame>29){
    const dir=c.getWorldDirection(C);
    m.position.set(p.x,2*y-p.y,p.z);
    m.up.set(0,1,0).applyQuaternion(c.quaternion);m.up.x*=-1;m.up.z*=-1;
    dir.y=-dir.y;m.lookAt(D.copy(m.position).add(dir));m.aspect=c.aspect;m.fov=c.fov+12;
    m.updateProjectionMatrix();m.updateMatrixWorld();
    this.draw(world,m,true,y);
    this.mirrorPosition.copy(p);this.mirrorRotation.copy(c.quaternion);this.water=y;world.reflectFrame=world.frames;
   }
   this.draw(world,c,false,y);
 }
}
