// Station lane geometry in the same (right, height, valley) metre grid as
// the bus stops. Each ribbon has two explicit boundaries. Adjacent ribbons
// meet along shared cross-sections, including the original valley-road edge.
import {local,gateY,world,busRoads,lanes} from './station.js';
const {cos,sin,min,max,hypot}=Math;
export const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
const add=(p,dir,d)=>p.map((u,i)=>u+dir[i]*d);
export const gap=(a,b)=>hypot(b[0]-a[0],b[2]-a[2]);
const heading=(a,b)=>a.map((v,i)=>(b[i]-v)/gap(a,b));
const normal=([u,,v])=>[v,0,-u];
const ease=t=>(t=min(1,max(0,t)),t*t*(3-2*t));
export const at=(r,t)=>mix(r[0],r[1],t);
const frame=(p,tangent)=>({p,tangent,offset:d=>add(p,normal(tangent),d)});
const roadFrame=(pts,i,dir=1)=>{
 const convert=([x,y,z])=>{const [u,v]=local(x,z);return [u,y-gateY,v]};
 const a=convert(pts[max(0,i-1)]),b=convert(pts[min(pts.length-1,i+1)]);
 const h=dir>0?heading(a,b):heading(b,a);
 // Station coordinates include the tiny scale of the local rotation matrix.
 const f=frame(convert(pts[i]),h);
 f.offset=d=>add(f.p,normal(h),d/Math.sqrt(1.000025));
 return f;
};
const busFrame=(k,i,dir=1)=>{
 const path=busRoads[k],[u,h,v,a]=path[i];
 const a0=path[max(0,i-1)],a1=path[min(path.length-1,i+1)];
 return frame([u,h,v],[dir*cos(a),dir*(a1[1]-a0[1])/gap(a0,a1),dir*sin(a)]);
};
// A Hermite transition between two centre lines. The initial and final
// tangents and transverse widths are exact, including on the uphill ramp.
function lane(start,w0,end,w1,len0,len1,n){
 const p=start.p,q=end.p,a=add(p,start.tangent,len0),b=add(q,end.tangent,-len1);
 const rows=[];
 for(let i=0;i<=n;i++){
   const t=i/n,r=mix(mix(p,a,t),mix(a,b,t),t),s=mix(mix(a,b,t),mix(b,q,t),t);
   const f=i===0?start:i===n?end:frame(mix(r,s,t),heading(r,s));
   const w=w0+(w1-w0)*ease(t*1.34);
   rows.push([f.offset(-w),f.offset(w)]);
 }
 return rows;
}
export const eastStart=82,eastEnd=112;
export const northStart=4,northEnd=33;
export function junctions(roads,info){
 const main=roads[0],west=roads[9],east=roads[7],w=info[0].width;
 const corridor=[];
 for(let j=northStart;j>0;j--)corridor.push(roadFrame(west,j,-1));
 for(let j=0;j<=northEnd;j++)corridor.push(roadFrame(main,j));
 const knee=12,split=corridor[knee+northStart],size=4.15;
 const feeder=(i,level,reverse,a,b)=>{
    const start=busFrame(level,reverse?0:busRoads[level].length-1,reverse?-1:1);
    const end=frame(split.offset(w+size*(i+.5)),split.tangent);
    return lane(start,lanes[level],end,size/2,a,b,64);
 };
 const branches=[
   feeder(0,1,true,23,22),
   feeder(1,0,true,23.5,16.5),
   feeder(2,0,false,17,18),
   feeder(3,1,false,17,14)
 ];
 const trunk=corridor.slice(knee+northStart).map((f,i)=>{
   const width=4*size*(1-ease((i/(northEnd-knee))**.9));
   return [f.offset(w),f.offset(w+width)];
 });
 const side=corridor.slice(0,northStart+knee+1).map(f=>f.offset(w));
 // A second, independent slip on the right, joining the upper loop by
 // the same smooth widening and taper as the northern fan.
 const right=Array.from({length:eastEnd-eastStart+1},(_,i)=>busFrame(1,eastStart+i));
 const mouth=13,finish=right[mouth],extra=4.73;
 const eastEntry=lane(roadFrame(east,east.length-1),info[7].width,
                      frame(finish.offset(lanes[1]+extra/2),finish.tangent),extra/2,16,12,44);
 const eastTaper=right.slice(mouth).map((f,i)=>[f.offset(lanes[1]),f.offset(lanes[1]+extra*(1-ease(i/(right.length-1-mouth))))]);
 const eastSide=right.slice(0,mouth+1).map(f=>f.offset(lanes[1]));
 // Keyed by segment end. The valley highway keeps its full width through
 // the fan. Only its inner curb opens, never its far shoulder or lane.
 main.openSide=new Map(Array.from({length:northEnd},(_,i)=>[i+1,-1]));
 west.openSide=new Map(Array.from({length:northStart},(_,i)=>[i+1,1]));
 crown(branches,eastEntry);
 const splitters=[
   splitter(side,branches[0].map(q=>q[0]),5,18,true),
   splitter(branches[0].map(q=>q[1]),branches[1].map(q=>q[0]),39,35),
   splitter(branches[1].map(q=>q[1]),branches[2].map(q=>q[0]),29,28),
   splitter(branches[2].map(q=>q[1]),branches[3].map(q=>q[0]),29,21),
   splitter(eastSide,eastEntry.map(q=>q[0]),1,23,true)
 ];
 const paths=[...branches,trunk,eastEntry,eastTaper,...splitters.map(s=>s.pavement)];
 return {branches,side,trunk,eastEntry,eastSide,eastTaper,splitters,paths};
}

// Limit the bank on the inside of a bend. Transfer most of the height
// correction to the centre line ahead of the nose, retaining a small
// drainage fall across the asphalt. The entrance and exit sections stay put.
function crown([a,b,c],east){
 const rise=(lane,start,end,delta)=>{
   for(let i=1;i<lane.length-1;i++){
     const dy=delta*ease(i/start)*(1-ease((i-start)/(end-start)));
     for(const p of lane[i])p[1]+=dy;
   }
 };
 rise(a,19,63,.498);
 rise(b,25,61,.164);
 rise(c,24,62,.131);
 rise(east,18,40,-.29);
}
// A gore is bounded by *existing* vertices of both feeder strips. Retain
// those vertices, even when the two input curves have unequal sample counts.
function splitter(left,right,i,j,locked=false){
 const a=left.length-1,b=right.length-1;
 const sample=(list,t)=>{
   t=max(0,min(list.length-1,t));
   const k=Math.floor(t);
   return mix(list[k],list[min(k+1,list.length-1)],t-k);
 };
 // Ease out the height difference as the diverging ramps meet. The through
 // road and the transit deck stay fixed. The crossfall happens gradually on
 // the incoming asphalt, not in the last centimetres between pavements.
 for(let pass=0;pass<2;pass++){
   const l=left.map(p=>p.slice()),r=right.map(p=>p.slice());
   for(let k=1;k<a&&!locked;k++){
     const t=(k-i)/(a-i),h=sample(r,j+t*(b-j))[1];
     left[k][1]+=(h-l[k][1])*.5*ease((k-i+21)/23);
   }
   for(let k=1;k<b;k++){
     const t=(k-j)/(b-j),h=sample(l,i+t*(a-i))[1];
     right[k][1]+=(h-r[k][1])*(locked?1:.5)*ease((k-j+20)/22);
   }
 }
 const knots=[0,1];
 for(let k=i+1;k<a;k++)knots.push((k-i)/(a-i));
 for(let k=j+1;k<b;k++)knots.push((k-j)/(b-j));
 const pavement=[...new Set(knots)].sort((u,v)=>u-v).map(t=>[sample(left,i+t*(a-i)),sample(right,j+t*(b-j))]);
 const radius=gap(left[i],right[j])*.5;
 const back=at([left[i-1],right[j-1]],.5),middle=at(pavement[0],.5);
 const dir=heading(back,middle);
 const nose=Array.from({length:17},(_,k)=>{
   const angle=Math.PI*k/16;
   return add(at(pavement[0],.5-.5*cos(angle)),dir,radius*sin(angle));
 });
 const edge=[...left.slice(0,i),...nose,...right.slice(0,j).reverse()];
 return {pavement,edge,nose,cut:[i,j],radius};
}
// Terrain grading, map and both renderers follow the same set of joins.
// Keep cut widths local, especially around the planted central island.
export function linkGrades(junction){
 return junction.paths.map(rows=>rows.map(q=>[...world(...at(q,.5)),gap(...q)*.5]));
}
