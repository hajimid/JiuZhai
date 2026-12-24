// The two junctions are built from connected ribbons. White edge lines
// and barriers follow their perimeter, never crossing a drivable lane.
import {C} from './shapes.js';
import {sitePoint as P} from './station.js';
import {mix,gap,at} from './interchange.js';
const {min,max,hypot,abs}=Math;
const paint=C(0xf8f6e9),gold=C(0xf7bf58),amber=C(0xf6a923),rim=C(0xa4a9a6),dark=C(0x404446);
const wall=C(0x74716b),alloy=C(0x788489),steel=C(0xc3cccd),soil=C(0x606140);
const point=(p,h=0)=>P(p[0],p[1]+h,p[2]);
const ease=t=>(t=max(0,min(1,t)),t*t*(3-2*t));
const left=r=>r.map(q=>q[0]),right=r=>r.map(q=>q[1]);
const trace=(r,s)=>r.map((q,i)=>at(q,typeof s==='number'?s:s(q,i)));
function surface(b,rows,profile){
 let a;
 for(let i=0;i<rows.length;i++){
   const r=rows[i],c=profile(i,r);
   if(i){
     const q=rows[i-1];
     b.quad(point(q[0]),point(q[1]),point(r[1]),point(r[0]),a[0],16,a[1],c[1],c[0]);
   }
   a=c;
 }
}
const asphalt=(l,r,w=4.4)=>[[l,.935,w],[r,.935,w]];
function offset(p,i){
 const a=p[max(0,i-1)],b=p[min(p.length-1,i+1)];
 const d=max(.0001,gap(a,b)),x=(b[2]-a[2])/d,z=(a[0]-b[0])/d;
 const [u,h,v]=p[i];
 return (w,y)=>P(u+w*x,h+y,v+w*z);
}
// Lay out markings in metres, independent of control-point spacing.
function lengthTable(curve){
 const ds=[0];
 for(let i=1;i<curve.length;i++)ds.push(ds[i-1]+gap(curve[i],curve[i-1]));
 return ds;
}
function stripe(b,p,tint=paint,width=.161,d=0,period=0,on=0){
 if(p.length<2)return;
 const ds=lengthTable(p);
 let a=offset(p,0);
 for(let i=1;i<p.length;i++){
   const c=offset(p,i),n=ds[i]-ds[i-1];
   const L=d-width/2,R=d+width/2;
   if(n>.0001){
     const lo=a(L,.041),hi=a(R,.041),to=c(L,.041),up=c(R,.041);
     if(!period)b.quad(lo,hi,up,to,tint,3);
     else for(let start=Math.floor(ds[i-1]/period)*period;start<ds[i];start+=period){
       const r=max(0,(start-ds[i-1])/n),s=min(1,(start+on-ds[i-1])/n);
       if(r<s)b.quad(lo.clone().lerp(to,r),hi.clone().lerp(up,r),hi.clone().lerp(up,s),lo.clone().lerp(to,s),tint,3);
     }
   }
   a=c;
 }
}
function arrow(b,rows,i,dir=1,across=.5){
 const p=at(rows[i],across),a=at(rows[i-1],across),q=at(rows[i+1],across),scale=dir/gap(a,q);
 const dx=(q[0]-a[0])*scale,dz=(q[2]-a[2])*scale,dy=(q[1]-a[1])*scale;
 const tilt=(rows[i][1][1]-rows[i][0][1])/gap(...rows[i])*dir;
 const mark=(u,v)=>P(p[0]+dx*v+dz*u,p[1]+dy*v+tilt*u+.068,p[2]+dz*v-dx*u);
 b.tri(mark(0,1.92),mark(-.686,.075),mark(.686,.075),paint,3);
 b.quad(mark(-.164,.08),mark(-.164,-1.67),mark(.164,-1.67),mark(.164,.08),paint,3);
}
// Retaining face, granite curb and two-level steel rail. Tuck rail ends
// back into the splitter, with reflective shoes short of the nose.
function curb(b,p,noseAt=-1000){
 const ds=lengthTable(p);
 let a=offset(p,0),last=-3;
 const h=s=>.147+.676*ease((abs(s-noseAt)-2.35)/2.77);
 for(let i=1;i<p.length;i++){
   const c=offset(p,i),near=abs(ds[i]-noseAt),f=h(ds[i-1]),g=h(ds[i]);
   const band=(d,e,y,tint,k=3)=>b.quad(a(d,y),a(e,y),c(e,y),c(d,y),tint,k);
   const face=(d,u,v,tint,k=3)=>b.quad(a(d,u),a(d,v),c(d,v),c(d,u),tint,k);
   // The vertical face is on the *outside* of the travelled surface.
   face(0,-6,.149,wall,15);face(.39,-.36,.148,alloy);
   band(0,.392,.148,near<3.8?(Math.floor(ds[i]*1.9)%2?amber:dark):rim);
   if(near>2.32){
     const u=.171;
     b.quad(a(u,f-.23),a(u,f),c(u,g),c(u,g-.23),steel,24);
     b.quad(a(u-.097,f),a(u+.095,f),c(u+.095,g),c(u-.097,g),paint,3);
     if(!b.fast)b.quad(a(u-.03,f-.152),a(u-.03,f-.09),c(u-.03,g-.09),c(u-.03,g-.152),alloy,3);
     if(ds[i]-last>2.42&&g>.36){
       b.beam(c(u,.11),c(u,g),.08,.08,alloy,3,4);
       if(!b.fast&&g>.78)b.beam(c(u,g),c(u,g+.142),.058,.048,paint,3,4);
       last=ds[i];
     }
   }
   a=c;
 }
}
function divider(b,gore,k){
 const {pavement:r,edge,nose,cut:[a],radius}=gore;
 const mid=at(r[0],.5);
 // Paved chevrons rest between the kerbs, and terminate in one guide
 // line when the remaining width is too small for another chevron.
 surface(b,r,()=>asphalt(.06,.06));
 for(let i=1;i<nose.length;i++){
   b.tri(point(mid,.146),point(nose[i-1],.146),point(nose[i],.146),soil,5);
   b.quad(point(nose[i-1]),point(nose[i-1],.146),point(nose[i],.146),point(nose[i]),wall,3);
 }
 const ds=lengthTable(edge);
 curb(b,edge,ds[a+8]);
 b.quad(point(nose[0],-.081),point(nose[0],.146),point(nose[16],.146),point(nose[16],-.081),wall,3);
 const centre=trace(r,.5),m=lengthTable(centre),goal=k===2?gold:paint;
 let last=radius+.27;
 for(let i=1;i<r.length-1;i++){
   const w=gap(...r[i]);
   if(m[i]<last+1.57||w<.37)continue;
   const idx=m.findIndex(s=>s>m[i]+min(.8,.42*w));
   const tip=idx<0?centre[i]:centre[idx];
   for(let s of [0,1])stripe(b,[r[i][s],tip],goal,.227);
   last=m[i];
 }
 // A small striped reflector sits on the raised end of each island.
 const post=mix(mid,nose[8],.51);
 b.beam(point(post,.126),point(post,.269),.158,.14,dark,3,8);
 for(let j=0;j<6;j++){
   const h=.269+j*.137;
   b.beam(point(post,h),point(post,h+.137),.091,.091,j%2?amber:dark,3,8);
 }
 b.beam(point(post,1.091),point(post,1.174),.093,.059,paint,3,8);
}
// Each fork has two continuous white lines flanking the painted gore.
// They form a smooth point and become a single dashed lane divider.
function borders(b,paths,leftStart,rightStart,tint,tip=.78){
 const [l,r]=paths;
 const guide=(p,start,sign)=>{
   const end=Math.round((p.length-1-start)*tip)+start;
   const adjusted=p.slice(0,end+1).map((q,i)=>{
     const f=.327*(1-ease((i-start)/(end-start)));
     const t=offset(p,i)(sign*f,0);
     return t;
   });
   for(let i=0;i<adjusted.length-1;i++){
     const x=adjusted[i],y=adjusted[i+1],d=y.clone().sub(x),scale=.085/max(.0001,hypot(d.z,d.x));
     d.set(d.z*scale,0,-d.x*scale);
     x.y+=.041;
     const z=y.clone();z.y+=.041;
     b.quad(x.clone().sub(d),x.clone().add(d),z.clone().add(d),z.clone().sub(d),tint,3);
   }
   return end;
 };
 const a=guide(l,leftStart,-1),c=guide(r,rightStart,1);
 const finish=mix(l[a],r[c],.5);
 stripe(b,[l[a],finish,r[c]],tint,.155);
 stripe(b,[finish,...l.slice(a+1)],tint,.152,0,tint===gold?0:5,2.61);
}
export function drawJunction(b,j){
 if(!j)return;
 const {branches,side,trunk,eastEntry,eastSide,eastTaper,splitters}=j;
 const roads=[...branches,eastEntry];
 for(let k=0;k<roads.length;k++){
   const path=roads[k],last=path.length-1;
   surface(b,path,(i,r)=>{
     const t=ease(i/(last*.8));
     return asphalt(-1+.56*t,k===3||k===4?1:1-.56*t,gap(...r)*.5);
   });
   if(k!==4){
     stripe(b,trace(path.slice(0,14),.5),paint,.158,0,5.4,2.63);
     arrow(b,path,49,k<2?-1:1);
   }else stripe(b,trace(path.slice(0,18),.5),gold,.155,0,5,2.33);
 }
 for(let [k,gore] of splitters.entries()){
   divider(b,gore,k);
   const l=k===0?side:k===4?eastSide:right(roads[k-1]),r=left(roads[k]);
   borders(b,[l,r],...gore.cut,k===2?gold:paint);
 }
 for(const [k,tail] of [[3,trunk],[4,eastTaper]]){
   const outer=[...right(roads[k]),...right(tail).slice(1)];
   surface(b,tail,()=>asphalt(-.33,1));
   curb(b,outer);
   stripe(b,outer,paint,.154,-.337);
 }
 // Two directions merge one lane at a time. The original carriageway
 // remains a full 8.8 m past the fork, including along the stream.
 stripe(b,trace(trunk.slice(0,8),.25),paint,.147,0,5.8,2.84);
 stripe(b,trace(trunk.slice(0,8),.75),paint,.147,0,5.8,2.84);
 stripe(b,trace(trunk.slice(0,8),.5),gold,.164);
 stripe(b,trace(trunk.slice(7,11),.5),gold,.164,0,4.7,2.19);
 stripe(b,left(trunk).slice(0,10),paint,.156,0,5.1,2.72);
 stripe(b,left(trunk).slice(10,16),paint,.154,0,3.44,1.45);
 stripe(b,left(eastTaper).slice(0,10),paint,.15,0,4.24,2.21);
 arrow(b,trunk,8,-1,.24);arrow(b,trunk,8,1,.76);
 b.flush();
}
