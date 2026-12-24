// Road geometry follows the fitted terrain, with separate profiles at the
// shoulder, downhill wall and guardrail. Small fittings are short-range only.
import {C,V,scale} from './shapes.js';
import {junctionHeight} from './forks.js';
import {noise} from './data.js';
const cRoad=C(0x82888b),paint=C(0xeeeade),line=C(0xf2bf63),metal=C(0xaab2b6),wall=C(0x716c63);
export function buildSection(b,pts,from,to,info,idx){
  let prev,prevEdge;
  const w=info.width;
  const lane=w>3.77,rough=idx===8||idx===10||idx===11;
  const gravel=C(0xaa967a),edge=C(0x928f86);
  const shape=i=>{
    const [x,y,z]=pts[i],[u,,v]=pts[Math.max(0,i-1)],[a,,d]=pts[Math.min(pts.length-1,i+1)];
    const length=Math.max(.1,Math.hypot(a-u,d-v));
    return (offset,h)=>V(x+offset*(d-v)/length,y+h,z-offset*(a-u)/length);
  };
  const limit=b.range;
  for(let i=from;i<=to;i++){
    const [x,y,z,s]=pts[i];
    const right=shape(i);
    const two=lane&&s!==0;
    if(prev&&!pts.omit?.has(i)){
      const band=(a,d,h,c,k=3)=>b.quad(prev(a,h),prev(d,h),right(d,h),right(a,h),c,k);
      const upstand=(a,h,t,c,k)=>b.quad(prev(a,h),prev(a,t),right(a,t),right(a,h),c,k);
      const open=pts.openSide?.get(i);
      const f=open?.935:.958+.093*noise(x*.032,z*.032);
      if(rough)band(-w,w,0,scale(gravel,f),9);
      else{
        // Signed lateral position lets the material follow each bend. Four
        // tyre tracks are polished on the bends. Faded gravel near the curb.
        const l=[-1,f,w],r=[1,f,w];
        b.quad(prev(-w,0),prev(w,0),right(w,0),right(-w,0),l,16,r,r,l);
      }
      for(let sign of [-1,1]){
       if(sign===open)continue;
       if(!rough)band(sign*(w-.665),sign*(w-.51),.036,paint);
       band(sign*w,sign*(w+.58),-.057,edge,9);
       upstand(sign*(w+.58),-.057,-1.41,wall,15);
       if(prevEdge===0||s===0)continue;
       upstand(sign*(w+.45),.01,-2.25,wall,15);
       upstand(sign*w,.084,-.175,wall,9);
       band(sign*w,sign*(w+.47),.085,metal);
      }
      if(two&&(i%2===0||idx===3||idx===4))band(-.082,.082,.039,line);
      if(s&&prevEdge&&(!rough||idx===11)){
       const post=(w+.16)*s;
       upstand(post,.527,.817,metal,3);
       band(post-.129,post+.109,.829,paint);
       if(!b.fast){
        upstand(post-.053*s,.57,.687,C(0x717a7e),3);
        b.quad(prev(post,.12),prev(post,.8),prev(post-.137,.8),prev(post-.137,.12),C(0x5e696b),3);
        upstand(post-.107*s,.093,.157,C(0x7f8584),3);
       }
      }
    }
    prev=right;prevEdge=s;
  }
  b.flush();
  if(idx===9&&to===pts.length-1){
    // Flush transition to the paved entrance forecourt. The physical
    // width stays unchanged all the way to the pedestrian boundary.
    const end=shape(to),v=pts[to],a=pts[to-1],n=Math.hypot(v[0]-a[0],v[2]-a[2]);
    const point=(d,t,h=0)=>end(d,h).add(V(t*(v[0]-a[0])/n,t*(v[1]-a[1])/n,t*(v[2]-a[2])/n));
    const slab=(l,r,t,s,h,col,k=3)=>b.quad(point(l,t,h),point(r,t,h),point(r,s,h),point(l,s,h),col,k);
    for(let j=-4;j<=4;j++)slab(j*.84-.212,j*.84+.212,-4.69,-1.55,.044,paint);
    slab(-w+.6,w-.6,-6.21,-5.86,.05,paint);
    slab(-w-.58,w+.58,0,.44,.019,C(0x8d908a),9);
    b.quad(point(-w-.58,.44,.019),point(w+.58,.44,.019),point(w+.58,1.73,-.156),point(-w-.58,1.73,-.156),C(0x898a84),9);
    for(let d=-4.32;d<=4.33;d+=1.44){
      b.beam(point(d,.31,.012),point(d,.31,.704),.104,.091,C(0x414841),3,8);
      b.beam(point(d,.31,.536),point(d,.31,.633),.102,.099,line,3,8);
      b.beam(point(d,.31,.709),point(d,.31,.742),.097,.071,metal,24,8);
    }
    b.flush();
  }
  if(b.fast||rough||!lane)return;
  b.range=407;
  for(let i=from;i<to;i+=2){
    const s=pts[i][3];if(!s||!pts[i+1][3]||pts.omit?.has(i+1))continue;
    let at=shape(i);
    const r=(w+.15)*s;
    b.beam(at(r,.084),at(r,.848),.093,.093,C(0x8e9797),3,4);
    if(i%4===0){
      b.beam(at(r,.83),at(r,1.205),.054,.053,paint,3,4);
      b.beam(at(r,1.078),at(r,1.214),.065,.066,line,3,4);
    }
    if(i%10===0&&!pts.openSide?.get(i+1)){
      const u=-(w+.62)*s;
      b.beam(at(u,-.56),at(u,.404),.093,.093,paint,3,4);
      b.beam(at(u,.28),at(u,.447),.105,.105,C(0x9d3924),3,4);
    }
  }
  b.flush();b.range=limit;
}
export function buildPortal(b,portal){
  const {x,y,z,ux,uz}=portal;
  const P=(a,h,t)=>V(x+a*uz+ux*t,y+h,z-a*ux+uz*t);
  const black=C(0x10171b),dark=C(0x292e2d),stone=C(0x8d8881);
  const mouth=(r,i,d)=>{
    let t=i*Math.PI/26;
    return P(r*Math.cos(t),2.69+.838*r*Math.sin(t),d);
  };
  for(let i=0;i<26;i++){
   const tint=scale(stone,i%2?.957:1.03);
   b.quad(mouth(4.59,i,-.46),mouth(4.59,i+1,-.46),mouth(5.91,i+1,-.46),mouth(5.91,i,-.46),tint,15);
   b.quad(mouth(4.59,i,-.46),mouth(4.59,i+1,-.46),mouth(4.59,i+1,10),mouth(4.59,i,10),dark,9);
   b.quad(mouth(5.91,i,-.46),mouth(5.91,i+1,-.46),mouth(5.91,i+1,12),mouth(5.91,i,12),stone,15);
   b.tri(P(0,2.68,6.3),mouth(4.59,i,6.3),mouth(4.59,i+1,6.3),black);
  }
  for(let s of [-1,1]){
    b.quad(P(s*4.59,-.32,-.46),P(s*4.59,2.69,-.46),P(s*5.91,2.69,-.46),P(s*5.91,-.32,-.46),stone,15);
    b.quad(P(s*4.59,-.3,-.46),P(s*4.59,2.69,-.46),P(s*4.59,2.69,9),P(s*4.59,-.3,9),dark,9);
    b.quad(P(s*5.91,-1,-.46),P(s*5.91,2.69,-.46),P(s*5.91,2.69,12),P(s*5.91,-1,12),stone,15);
    b.quad(P(s*5.91,-11,-.45),P(s*5.91,2.69,-.45),P(s*9.81,.32,-3.2),P(s*9.81,-11,-3.2),stone,15);
    b.quad(P(s*9.81,-11,-3.2),P(s*9.81,.32,-3.2),P(s*9.81,1.82,9),P(s*9.81,-11,9),stone,15);
    b.quad(P(s*5.91,2.69,-.45),P(s*9.81,.32,-3.2),P(s*9.81,1.82,9),P(s*5.91,2.69,9),stone,15);
    for(let k=0;k<8;k++){
      const h=.082+k*.271;
      b.quad(P(s*4.64,h,-.49),P(s*5.224,h+.204,-.49),P(s*5.224,h+.479,-.49),P(s*4.64,h+.275,-.49),k%2===0?C(0x37392a):C(0xe1ab39),3)
    }
    for(let i=1;i<6;i+=2)b.beam(P(s*3.52,4.9,i),P(s*3.52,4.9,i+.869),.072,.072,C(0xffedac),7,5)
  }
  b.quad(P(-4.59,-.16,6.3),P(4.59,-.16,6.3),P(4.59,2.7,6.3),P(-4.59,2.7,6.3),black);
  b.quad(P(-4.59,0,-.42),P(4.59,0,-.42),P(4.59,.016,6.36),P(-4.59,.016,6.36),cRoad,9,cRoad,black,black);
  for(let r of [-3.83,0,3.83]){
   const col=r===0?line:paint;
   b.quad(P(r-.086,.034,-.31),P(r+.086,.034,-.31),P(r+.086,.04,6.29),P(r-.086,.04,6.29),col,3,col,dark,dark);
  }
}
// Paint the junction itself once. Each cut replaces whole road segments,
// including their trim, wall, verge posts and the former dead-end stripe.
export function buildFork(b,fork){
 const {faces,edges,axis,w}=fork;
 const gravel=fork.ports.every(p=>p.w<2.6);
 for(const [a,c,d] of faces){
   b.tri(V(...a),V(...c),V(...d),gravel?C(0xaa967a):[0,.958,4.4],gravel?9:16);
 }
 const {min,max,hypot,floor}=Math;
 const lerp=(p,q,t)=>p.slice(0,3).map((x,i)=>x+(q[i]-x)*t);
 const len=(a,c)=>hypot(a[0]-c[0],a[2]-c[2]);
 // Project each corner of every marking onto the finished triangles.
 const at=(p,h=.043)=>{
   const y=junctionHeight(faces,p[0],p[2]);
   return V(p[0],(y??p[1])+h,p[2]);
 };
 const shift=(p,s,x,z)=>[p[0]+x*s,p[1],p[2]+z*s];
 function stroke(p,q,color,width){
   const n=len(p,q);
   if(n<.001)return;
   const x=(p[2]-q[2])/n,z=(q[0]-p[0])/n;
   const across=(r,s)=>at(shift(r,width*s/2,x,z));
   const intervals=Math.ceil(n/.76);
   for(let i=0;i<intervals;i++){
     const a=lerp(p,q,i/intervals),c=lerp(p,q,(i+1)/intervals);
     b.quad(across(a,-1),across(a,1),across(c,1),across(c,-1),color,3);
   }
 }
 if(w>3.77)for(let i=1;i<axis.length;i+=2)stroke(axis[i-1],axis[i],line,.161);
 for(const {points,from,to,angle} of edges){
   // Outward normal at a corner, clamped to match the next approach.
   const row=i=>{
     const a=points[max(i-1,0)],c=points[min(points.length-1,i+1)];
     const n=len(a,c),p=points[i];
     let x=(c[2]-a[2])/n,z=(a[0]-c[0])/n;
     if(i===0){x=-from.d[2];z=from.d[0]}
     if(i===points.length-1){x=to.d[2];z=-to.d[0]}
     return (d,h)=>{
       const q=shift(p,d,x,z);
       if(d<0)return at(q,h);
       return V(q[0],q[1]+h,q[2]);
     };
   };
   const marked=from.w>2.6&&to.w>2.6;
   const barrier=angle>2.24&&!gravel;
   let prev=row(0),last=0;
   for(let i=1;i<points.length;i++){
     const cur=row(i);
     const band=(a,c,h,col,k)=>b.quad(prev(a,h),prev(c,h),cur(c,h),cur(a,h),col,k);
     const face=(a,h,t,col,k)=>b.quad(prev(a,t),prev(a,h),cur(a,h),cur(a,t),col,k);
     if(marked||from.w>2.6&&i<points.length*.62||to.w>2.6&&i>points.length*.38)band(-.665,-.51,.046,paint,3);
     const offset=angle<1.08?.26:.51;
     face(offset,-3.1,.071,wall,15);
     face(0,-.21,.073,wall,9);
     band(0,offset,.073,barrier?metal:angle<1.08&&i%4<2?line:C(0x9c9c95),9);
     if(barrier){
       face(.171,.532,.821,metal,24);
       band(.055,.277,.825,paint,3);
       if(len(points[i],points[last])>3.46){b.beam(cur(.17,.073),cur(.17,.834),.083,.078,metal,3,4);last=i}
     }
     prev=cur;
   }
   if(!marked||angle>1.03)continue;
   // Painted tip on a shallow Y. Follow the tangent bisector and stop
   // short of the highway centre line, even at very narrow forks.
   const a=-from.d[0]-to.d[0],c=-from.d[2]-to.d[2],m=hypot(a,c),dx=a/m,dz=c/m;
   let front=points[0];
   for(const q of points)if((q[0]-front[0])*dx+(q[2]-front[2])*dz>0)front=q;
   const position=(along,across)=>shift(shift(front,along,dx,dz),across,-dz,dx);
   let reach=1;
   for(;reach<14;reach+=.5){
     const q=position(reach,0);
     if(!junctionHeight(faces,q[0],q[2])||axis.some(p=>len(p,q)<2.68))break;
   }
   if(reach<4)continue;
   const half=min(1.28,reach*.15);
   for(const s of [-1,1])stroke(position(.6,half*s),position(reach,0),paint,.165);
   for(let d=1.41;d<reach-2.14;d+=1.62){
     const h=half*(reach-d)/(reach-.6);
     for(const s of [-1,1])stroke(position(d,h*s),position(d+.6,0),paint,.207);
   }
 }
 b.flush();
}
