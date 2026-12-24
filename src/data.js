import {cutStreets,levelBank} from './roads.js';
import {falls,grade} from './shelves.js';
import {boughData} from './boughs.js';
import * as THREE from "three";
export const clamp=(a,l=0,h=1)=>Math.max(l,Math.min(h,a));
export const smooth=(a,b,v)=>{v=clamp((v-a)/(b-a));return v*v*(3-2*v)};
export const lerp=(a,b,t)=>a+(b-a)*t;
export const damp=(a,b,k,dt)=>lerp(a,b,1-Math.exp(-dt*k));
export const deg=Math.PI/180;
import {siteGround,underLanes,riverside,local,streamLevel} from './station.js';
export {gateX,gateZ,gateY,gateSite} from './station.js';
export function random(seed){
 let n=seed|0;
 return ()=>{n=n+0x6D2B79F5|0;let t=Math.imul(n^n>>>15,1|n);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296};
}
const noiseData=new Float32Array(512*512);
const rand=random(135);
for(let i=0;i<noiseData.length;i++)noiseData[i]=rand();
export function noise(x,z){
 const i=Math.floor(x),j=Math.floor(z),x1=(i+1)&511,x0=i&511,z0=(j&511)*512,z1=((j+1)&511)*512;
 let u=x-i,v=z-j;u=u*u*(3-2*u);v=v*v*(3-2*v);
 return lerp(lerp(noiseData[z0+x0],noiseData[z0+x1],u),lerp(noiseData[z1+x0],noiseData[z1+x1],u),v);
}
export async function resources(report){
 const tex=['trees','sunny','cloud','dusk','earth','earthn','stone','stonen','leaf','bark','moss','noise','canopy','cliff','light','pebble','sprays','boards','irradiance','ysj'];
 let finished=0;
 async function ask(file,fn){
   const url='assets/'+file;
   const response=await fetch(url);
   if(!response.ok)throw Error('资源暂时无法读取 '+file);
   const result=await fn(response);
   report(.07+.68*(++finished)/(tex.length+5));return result;
 }
 const getData=k=>ask(k+'.bin',async r=>{
    const v=await r.arrayBuffer();
    if(new Uint8Array(v)[0]!=31)return new Uint8Array(v);
    return new Uint8Array(await new Response(new Blob([v]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
 });
 const [meta,high,low,detail,limbs,imgs]=await Promise.all([
  ask('valley.json',r=>r.json()),getData('ridges'),getData('valley'),getData('shores'),getData('limbs'),
  Promise.all(tex.map(k=>ask(k+'.webp',async r=>{
    const blob=await r.blob();
    if(typeof document==="undefined"){
     return ['t'+k,{value:{image:await createImageBitmap(blob)}}];
    }
    const img=new Image(),url=URL.createObjectURL(blob);
    img.src=url;
    try{await img.decode()}finally{URL.revokeObjectURL(url)}
    const t=new THREE.Texture(img);t.wrapS=t.wrapT=THREE.RepeatWrapping;
    if(k==='trees'||k==='sprays'||k==='boards'||k==='irradiance'||k==='ysj')t.wrapS=t.wrapT=THREE.ClampToEdgeWrapping;
    if(k==='sunny'||k==='cloud'||k==='dusk')t.wrapT=THREE.ClampToEdgeWrapping;
    if(k==='ysj')t.premultiplyAlpha=true;
    t.needsUpdate=true;t.anisotropy=k==='stone'||k==='bark'||k==='earth'?4:1;
    return ['t'+k,{value:t}];
  })))
 ]);
 return {limbs:boughData(limbs),data:new Valley(meta,high,low,detail),textures:Object.fromEntries(imgs)};
}
// Interleaving the low and high bytes separately makes the terrain deltas compact.
function unpack(src,offset,w,h){
 const a=new Int16Array(w*h);let u=offset,v=offset+a.length,k=0;
 for(let j=0;j<h;j++){
  let last=0;
  for(let i=0;i<w;i++)a[k++]=last=(last+(src[u++]|src[v++]<<8))<<16>>16;
 }
 return a;
}
function interp(a,i,w,u,v){return lerp(lerp(a[i],a[i+1],u),lerp(a[i+w],a[i+w+1],u),v)}
export class Valley {
 constructor(meta,ridges,valley,shore){
   this.meta=meta;
   this.far=unpack(ridges,0,1025,1793);
   const n=769*2049;
   this.base=unpack(valley,0,769,2049);
   this.river=unpack(valley,2*n,769,2049);
   this.rapids=valley.subarray(4*n);
   let ix=0;
   this.detail=meta.detail.map(([x,z,r,b,step])=>{
     let w=1+(r-x)/step,h=1+(b-z)/step,size=w*h;
     const y=unpack(shore,ix,w,h),a=unpack(shore,ix+2*size,w,h);
     const q=shore.subarray(ix+size*4,ix+size*5);ix+=5*size;
     return {x,z,r,b,w,y,a,q,scale:1/step};
   });
   cutStreets(this);
   this.lakes=meta.lakes.map(([id,y,d,title,points])=>{
    let minX=Infinity,maxX=-Infinity,minZ=Infinity,maxZ=-Infinity;
    for(let [x,z] of points){minX=Math.min(minX,x);maxX=Math.max(maxX,x);minZ=Math.min(minZ,z);maxZ=Math.max(maxZ,z)}
    return {id,y,d,title,points,minX,maxX,minZ,maxZ};
   });
 }
 // h stores the 3D bed height. w is the elevation of the nearest water surface, or zero.
 sample(x,z,out){
   if(out)out.road=99;
   let u=(x+3072)*.0625,v=(z+13824)*.0625;
   const edge=Math.min(u,v,768-u,2048-v);
   let far=0;
   if(edge<35){
    let a=clamp(x/32+512,.001,1023.999),b=clamp(z/32+768,.001,1791.999);
    far=interp(this.far,(b|0)*1025+(a|0),1025,a-(a|0),b-(b|0))*.5;
    if(edge<=0){if(out){out.h=far;out.w=out.q=0}return far}
   }
   let w=769,i=(v|0)*w+(u|0);
   u-=u|0;v-=v|0;
   let height=2800+.05*interp(this.base,i,w,u,v);
   if(edge<35)height=lerp(far,height,smooth(0,35,edge));
   let water=this.river,flow=this.rapids;
   if(x>=-1280&&x<=5696&&z>=-12288&&z<=17792){
    for(let k=0;k<this.detail.length;k++){
      const a=this.detail[k];
      if(x<a.x||x>=a.r||z<a.z||z>=a.b)continue;
      u=(x-a.x)*a.scale;v=(z-a.z)*a.scale;w=a.w;i=(v|0)*w+(u|0);
      u-=u|0;v-=v|0;
      height+=.05*interp(a.y,i,w,u,v);
      water=a.a;flow=a.q;break;
    }
   }
   if(out){
     out.h=height;out.w=0;out.q=0;
     const near=i+(u>=.5?1:0)+(v>=.5?w:0);
     if(water[near]>-31000){
       const level=interp(water,i,w,u,v);
       out.w=2600+.025*(Math.abs(level-water[near])>500?water[near]:level);
       out.q=flow[near]/255;
     }
   }
   if(z< -340&&z> -900){
    const f=x<1480?falls[0]:falls[1];
    if(Math.abs(x-f.x)<f.r+6&&Math.abs(z-f.z)<87){
      height=grade(f,x,z,height,out);if(out)out.h=height;
    }
   }
   if(this.roadCells&&z< -11543&&z> -12161&&x>3244&&x<3860)height=siteGround(x,z,height,out);
   if(x> -879&&x<5280&&z> -12120&&z<13157&&this.roadCells){
     height=levelBank(this,x,z,height,out);
     if(z< -11540&&z> -11868&&x>3490&&x<3830)height=underLanes(x,z,height,out);
   }
   if(z< -11630&&z> -12162&&x>3526&&x<3834&&this.roadCells)height=riverside(x,z,height,out);
   return height
 }
 floor(x,z){
   const p={};this.sample(x,z,p);return Math.max(p.h,p.w)
 }
 surface(x,z){
   const p={};this.sample(x,z,p);
   if(z< -340&&z> -1010){
    const f=falls[x<1480?0:1];
    if(Math.abs(x-f.x)<f.r+35&&z>f.z-138&&z<f.z+36&&p.w<f.y-13)return f.y-f.h;
   }
   if(p.w&&p.w>p.h-.8)return p.w;
   if(x>3270&&x<3990&&z> -12229&&z< -11539)return streamLevel(clamp(local(x,z)[1],-121,311));
   const {target,dist}=this.nearest(x,z);
   if(Math.hypot(x-576,z+825)<229)return z<-807?2410.4:2433;
   if(Math.hypot(x-2415,z+426)<246)return z<-415?2328.5:2353;
   return target.y;
 }
 nearest(x,z){
  let target,dist=Infinity;
  for(const l of this.lakes){
   const d=Math.hypot(x-clamp(x,l.minX,l.maxX),z-clamp(z,l.minZ,l.maxZ));
   if(d<dist){dist=d;target=l}
  }
  return {target,dist}
 }
}
