// Verify the actual 3D section edges. A flat screenshot can hide narrow
// gaps where the grade of a ramp differs from that of the through road.
import assert from 'node:assert/strict';
import {busRoads,lanes,world,local,gateY} from '../src/station.js';
import {gap,at,eastStart,eastEnd,northStart,northEnd} from '../src/interchange.js';
import {junctionHeight} from '../src/forks.js';
const {hypot,sin,cos,abs}=Math;
const det=(p,a,b)=>(a[0]-p[0])*(b[2]-p[2])-(a[2]-p[2])*(b[0]-p[0]);
const same=(a,b,why)=>assert.ok(hypot(gap(a,b),a[1]-b[1])<.001,why);
function roadEdge(road,i,w){
 const a=road[Math.max(0,i-1)],b=road[Math.min(road.length-1,i+1)];
 const [x,y,z]=road[i],distance=gap(a,b);
 const [u,v]=local(x+w*(b[2]-a[2])/distance,z-w*(b[0]-a[0])/distance);
 return [u,y-gateY,v];
}
function loopEdge(level,i,sign){
 const [x,h,z,a]=busRoads[level].at(i),w=sign*lanes[level];
 return [x-w*sin(a),h,z+w*cos(a)];
}
export function testRoads(map){
 const {roads,junction:j,forks,meta:{roadInfo}}=map;
 const {branches,side,trunk,eastEntry,eastTaper,eastSide,splitters}=j;
 const main=roads[0],west=roads[9],east=roads[7],w=roadInfo[0].width;
 assert.equal(roadInfo[9].width,w);
 assert.equal(w*2,8.8);
 same(main[0],west[0],'west road origin');
 for(let s of [-1,1])same(roadEdge(main,0,w*s),roadEdge(west,0,-w*s),'outer edge');
 // The entire main carriageway stays intact. Only the adjacent curb opens.
 const lip=side.concat(trunk.slice(1).map(q=>q[0]));
 assert.equal(lip.length,northStart+northEnd+1);
 for(let i=-northStart;i<=northEnd;i++){
   const road=i<0?west:main,sign=i<0?1:-1;
   same(lip[i+northStart],roadEdge(road,abs(i),sign*w),'open side '+i);
   if(i){
     assert.equal(road.openSide.get(abs(i)),sign);
     assert.notEqual(road[abs(i)][3],sign,'guardrail inside the join');
   }
 }
 assert.equal(branches.length,4);
 for(const [i,rows] of branches.entries()){
   const level=Number(i===0||i===3),start=i<2;
   for(let e=0;e<2;e++){
     same(rows[0][e],loopEdge(level,start?0:-1,(start?1:-1)*(2*e-1)),'bus ramp '+i);
     same(rows.at(-1)[e],at(trunk[0],(i+e)/4),'fan '+i);
   }
 }
 for(const e of [0,1]){
   same(eastEntry[0][e],roadEdge(east,east.length-1,(1-2*e)*roadInfo[7].width),'east road');
   same(eastEntry.at(-1)[e],eastTaper[0][e],'east merge');
 }
 const eastLip=eastSide.concat(eastTaper.slice(1).map(q=>q[0]));
 assert.equal(eastLip.length,eastEnd-eastStart+1);
 eastLip.forEach((p,i)=>same(p,loopEdge(1,i+eastStart,-1),'upper loop '+i));
 assert.equal(splitters.length,5);
 for(const q of [trunk,eastTaper]){
   for(let k=1;k<q.length;k++)assert.ok(gap(...q[k])<gap(...q[k-1]),'taper');
   same(...q.at(-1),'taper tip');
 }
 let sections=0;
 for(const rows of j.paths)for(const [i,q] of rows.entries()){
   const width=gap(...q);
   if(width>.25)assert.ok(abs(q[0][1]-q[1][1])<.05*width,'excessive crossfall');
   for(const t of [0,.25,.5,.75,1]){
     const p=at(q,t),[x,y,z]=world(...p);
     assert.ok(map.floor(x,z)<y-.1,'exposed terrain in ramp');
     if(i){
       const a=at(rows[i-1],t);
       assert.ok(abs(p[1]-a[1])<.165*gap(p,a)+.00001,'vertical step in ramp');
     }
     sections++;
   }
 }
 assert.equal(forks.length,10);
 for(const {name,p,ring,faces,ports} of forks){
   assert.equal(ports.length,3,name);
   const outline=ring.reduce((v,q,i)=>v+det(p,q,ring[(i+1)%ring.length]),0);
   let area=0;
   for(const [a,b,c] of faces){
     const size=abs(det(a,b,c));
     assert.ok(size>1e-8,name+' collapsed triangle');
     area+=size;
     const [x,h,z]=a.map((v,k)=>(v+b[k]+c[k])/3);
     assert.ok(abs(junctionHeight(faces,x,z)-h)<1e-5,name+' hidden face');
     assert.ok(map.floor(x,z)<h,name+' covered junction');
   }
   assert.ok(abs(abs(outline)-area)<1e-6,name+' overlap or hole');
   for(const {index,i,s,a,b,w} of ports){
     const road=roads[index];
     assert.ok(road.omit.has(i+(s<0?1:0)),name+' duplicate approach');
     assert.ok(abs(gap(a,b)-2*w)<1e-6,name+' width');
     for(const [x,h,z] of [a,b])assert.ok(abs(junctionHeight(faces,x,z)-h)<1e-5,name+' edge height');
   }
 }
 const p={};
 for(const trail of map.walks)for(let i=1;i<trail.length;i++){
   const [x,z]=trail[i],dx=trail[i-1][0]-x,dz=trail[i-1][1]-z;
   const n=Math.ceil(hypot(dx,dz)*2);
   for(let k=0;k<=n;k++){
     map.sample(x+dx*k/n,z+dz*k/n,p);
     assert.ok(p.road>1.4,'boardwalk on carriageway');
   }
 }
 console.log('Passed',sections,'station road samples, both tapers, the continuous 8.8 m road,',forks.length,'valley intersections and',map.walks.length,'walking paths.');
}
