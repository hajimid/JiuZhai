// Bake irradiance for the paved surfaces of the station. Optional, rerun
// after changing the architecture. The normal build uses the supplied WebP.
import {Group,MeshBasicMaterial} from 'three';
import sharp from 'sharp';
import {Landmarks} from '../src/landmarks.js';
import {deck,sitePoint} from '../src/station.js';
const lm=new Landmarks({world:new Group(),map:{ports:[],roads:[]},material:()=>new MeshBasicMaterial()});
lm.update(sitePoint(0,3,50));
const W=1024,H=2048,N=W*H;
const occ=new Float32Array(3*N),pixels=new Uint8Array(3*N),mask=new Uint8Array(N);
const batches=[];
for(const obj of lm.root.children){
 const g=obj.geometry,ary=g.attributes.position.data.array,a=new Float32Array(g.attributes.position.count*3);
 for(let j=0,k=0;j<ary.length;j+=7){
    const dx=ary[j]-3552,dz=ary[j+2]+11938;
    a[k++]=(-.925*dx+.38*dz+64)*8;
    a[k++]=ary[j+1]-2002.45;
    a[k++]=(.38*dx+.925*dz+80)*8;
 }
 if(g.boundingSphere.center.z<-11640)batches.push(a);
}
function stamp(x0,y0,x1,y1,x2,y2){
 const a=Math.max(0,Math.floor(Math.min(x0,x1,x2))),b=Math.min(W,Math.ceil(Math.max(x0,x1,x2)));
 const l=Math.max(0,Math.floor(Math.min(y0,y1,y2))),r=Math.min(H,Math.ceil(Math.max(y0,y1,y2)));
 if(a>=b||l>=r)return;
 const u=x1-x0,v=y1-y0,w=x2-x0,k=y2-y0;
 const det=u*k-v*w;if(Math.abs(det)<.03)return;
 const m=.5-x0,n=.5-y0,dx=k/det,dy=-w/det,ex=-v/det,ey=u/det;
 for(let y=l;y<r;y++){
   let f=(a+m)*dx+(y+n)*dy,g=(a+m)*ex+(y+n)*ey;
   for(let x=a;x<b;x++,f+=dx,g+=ex)if(f>=-.001&&g>=-.001&&f+g<=1.001)mask[y*W+x]=1;
 }
}
function project(level,channel,limit,dx,dz,weight){
 mask.fill(0);
 for(const m of batches)for(let j=0;j<m.length;j+=9){
   const h=m[j+1]-level,t=m[j+4]-level,s=m[j+7]-level;
   if(Math.max(h,t,s)<.105||Math.min(h,t,s)>limit)continue;
   const clamp=x=>Math.max(0,Math.min(limit,x))*8;
   const h1=clamp(h),h2=clamp(t),h3=clamp(s);
   stamp(m[j]-dx*h1,m[j+2]-dz*h1,m[j+3]-dx*h2,m[j+5]-dz*h2,m[j+6]-dx*h3,m[j+8]-dz*h3);
 }
 for(let i=0;i<N;i++)occ[3*i+channel]+=mask[i]*weight;
}
for(let mode=0;mode<3;mode++){
 const indoor=mode===2,level=mode===1?deck:-.046;
 if(!indoor)for(let i=0;i<5;i++){
   const a=i*6.283/5;
   project(level,mode,29,.98+.048*Math.cos(a),-.27+.048*Math.sin(a),.276/5);
 }
 for(let i=0;i<12;i++){
   const a=i*2.399963,d=i%2===0?.66:1.41;
   project(level,mode,indoor?3.47:2.82,d*Math.cos(a),d*Math.sin(a),(indoor?.623:.42)/12);
 }
}
for(let i=0;i<occ.length;i++)pixels[i]=255*Math.max(.217,1-occ[i]);
await sharp(pixels,{raw:{width:W,height:H,channels:3}}).blur(.66).webp({quality:94,smartSubsample:true}).toFile(new URL('../dist/assets/irradiance.webp',import.meta.url).pathname);
console.log('Baked three entrance light layers.');

