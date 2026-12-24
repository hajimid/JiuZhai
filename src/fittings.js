import {C,scale} from './shapes.js';
import {sitePoint as P} from './station.js';
const {cos,sin,PI}=Math;
export const steel=C(0xa0aeb4),alloy=C(0x566068),bronze=C(0x946748),lamp=C(0xffebbb,1.17);
export function boxAt(b,point=P){
 return function box(x,y,z,w,h,d,col,k=1,angle=0){
   const s=sin(angle),c=cos(angle);
   const at=(a,t,v)=>point(x+w*a*c+d*v*s,y+h*t,z+d*v*c-w*a*s);
   const row=t=>[at(-.5,t,-.5),at(.5,t,-.5),at(.5,t,.5),at(-.5,t,.5)];
   let low=row(-.5),top=row(.5);
   for(let j=0;j<4;j++){
     let i=(j+1)%4,sh=k===7?1:[.87,1.03,.76,.67][j];
     b.quad(low[j],low[i],top[i],top[j],scale(col,sh),k);
   }
   b.quad(...top,scale(col,k===7?1:1.134),k);
   if(!b.fast||y>h)b.quad(...low,scale(col,.48),k);
 }
}
// Coordinates in the bilingual sign and livery atlas. Vertices are supplied
// along the lower and upper edges so signs also fit nonrectangular panels.
export function graphic(b,bl,br,tr,tl,x,y,w,h,light=1){
 const at=(s,t)=>[(x+1.5+s*(w-3))/2048,1-(y+1.5+t*(h-3))/512,light];
 b.quad(bl,br,tr,tl,at(0,1),21,at(1,1),at(1,0),at(0,0));
}
export function board(b,x,y,z,w,h,row,first=0,end=6){
 const p=(u,v)=>P(x+u*w,y+v*h,z);
 graphic(b,p(-.5,-.5),p(.5,-.5),p(.5,.5),p(-.5,.5),340*first,row*104,340*(end-first),102,1.11);
}
export function disc(b,at,r,color,k=1,n=24,edge=color){
 const center=at(0,0),q=a=>at(r*cos(a),r*sin(a));
 let last=q(0);
 for(let j=1;j<=n;j++){
   const p=q(2*PI*j/n);b.tri(center,last,p,color,k,edge,edge);last=p;
 }
}
export function rimBand(b,at,r0,r1,col,k=3,n=36){
 let a=at(0,r0),d=at(0,r1);
 for(let i=1;i<=n;i++){
   const v=2*PI*i/n,B=at(v,r0),c=at(v,r1);
   b.quad(a,B,c,d,col,k);a=B;d=c;
 }
}
export function strip(b,n,point,col,k=1){
 let a=point(0,0),d=point(0,1);
 for(let j=1;j<=n;j++){
   const u=point(j/n,0),v=point(j/n,1);
   b.quad(a,u,v,d,typeof col==='function'?col((j-.5)/n):col,k);a=u;d=v;
 }
}
export function rail(b,at,n,wood=false,tall=1.12){
 const metal=wood?bronze:steel;
 for(let j=0;j<n;j++){
  const a=(y,s=0)=>at(j/n,y,s),q=(y,s=0)=>at((j+1)/n,y,s);
  b.beam(a(.037),a(tall),.049,.045,steel,24,5);
  b.quad(a(.038),q(.038),q(.142),a(.142),alloy,3);
  b.beam(a(tall),q(tall),.061,.061,metal,wood?2:24,6);
  b.quad(a(tall*.31),q(tall*.31),q(tall*.35),a(tall*.35),steel,24);
  if(!b.fast){
   b.quad(a(tall*.76),q(tall*.76),q(tall*.788),a(tall*.788),steel,24);
   b.quad(a(tall*.929),q(tall*.929),q(tall*.947),a(tall*.947),alloy,24);
  }
 }
}
// Curved glulam supports flare into individual roof ribs. An inner dark
// reveal separates the branches at the ceiling instead of a solid cone.
export function column(b,x,y,z,top,r=1,interior=true,depth=1,ceiling=null){
 const h=top-y;
 const stem=interior?C(0x443d3b):C(0x683821),rim=interior?C(0x9a8170):C(0xa86732);
 const width=r*.421;
 const at=(u,l,d)=>P(x+u,y+l,z+d);
 b.beam(at(0,-.089,0),at(0,.214,0),width*1.21,width*1.16,C(0x3b4447),3,8);
 b.beam(at(0,.18,0),at(0,h*.599,0),width,width*.87,stem,2,8);
 const n=b.fast?4:7;
 for(let side=0;side<4;side++){
  const angle=side*PI*.5,dx=cos(angle),dz=sin(angle);
  const pt=(i,hi,edge)=>{
    const t=i/n,a=1.463*t;
    const radius=width*.35+(side%2?2.91*depth:3.73)*r*(1-cos(a))+hi*(.278+.24*t)*sin(a);
    const lane=edge*(.202+.079*t)*r;
    const u=dx*radius-dz*lane,v=dz*radius+dx*lane;
    const lift=ceiling?(ceiling(x+u,z+v)-ceiling(x,z))*t*t:0;
    return at(u,h*(.37+.63*sin(a))-hi*cos(a)*.29+lift,v);
  };
  for(let i=0;i<n;i++){
    for(let s of [-1,1])b.quad(pt(i,-1,s),pt(i+1,-1,s),pt(i+1,1,s),pt(i,1,s),scale(stem,.94+.18*s),2);
    b.quad(pt(i,1,-1),pt(i+1,1,-1),pt(i+1,1,1),pt(i,1,1),rim,2);
    if(!b.fast){
     b.quad(pt(i,-1,-1),pt(i+1,-1,-1),pt(i+1,-1,1),pt(i,-1,1),scale(stem,.79),2);
     b.beam(pt(i,1,1),pt(i+1,1,1),.041,.041,interior?C(0x847e73):bronze,3,4);
    }
  }
 }
}
export function part(b,range,build){
 b.flush();let prev=b.range;b.range=range;build();b.flush();b.range=prev;
}
