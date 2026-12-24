// Construct smooth longitudinal sections through the DEM. Neighbouring road
// sections share heights at junctions. Keep tunnel routes out of the surface.
import {buildForks} from './forks.js';
import {junctions,linkGrades} from './interchange.js';
import {fitStationRoads} from './station.js';
const span=22;
const grid=(x,z)=>Math.floor(x*.0625)*4096+Math.floor(z*.0625);
const ease=t=>t*t*(3-2*t);
const clamp=t=>Math.max(0,Math.min(1,t));
export function cutStreets(map){
 const info=map.meta.roadInfo;
 const roads=[],linked=new Map();
 for(const [idx,pts] of map.meta.roads.entries()){
  let row=info[idx],w=row.width;
  const wat=[],side=[];
  const raw=pts.map(([x,z],i)=>{
   const p={};map.sample(x,z,p);
   const [a,b]=pts[Math.max(0,i-1)],[c,d]=pts[Math.min(pts.length-1,i+1)];
   const L=Math.max(.05,Math.hypot(c-a,d-b));
   const vx=(d-b)/L,vz=-(c-a)/L;
   let r={},l={};
   map.sample(x+vx*(w+3),z+vz*(w+3),r);
   map.sample(x-vx*(w+3),z-vz*(w+3),l);
   const level=Math.max(p.w,l.w,r.w);
   const lower=level+(w<3?1.64:2.16);
   wat.push(lower);side.push(r.h-l.h);
   return Math.max(p.h,lower)
  });
  const grade=raw.map((h,i)=>{
    let num=0,sum=0;
    for(let j=-20;j<=20;j++){
      const a=Math.exp(-j*j/(w<3?21:74));
      num+=raw[Math.min(raw.length-1,Math.max(0,i+j))]*a;sum+=a
    }
    return num/sum;
  });
  // Keep the road above the high-water mark even where the source DEM is coarse.
  for(let pass=0;pass<2;pass++){
   const k=pass===0?1:-1;
   for(let j=pass===0?1:grade.length-2;j>=0&&j<grade.length;j+=k){
    let s=j-k;
    const incl=(w<3?.154:.1009)*Math.hypot(pts[j][0]-pts[s][0],pts[j][1]-pts[s][1]);
    grade[j]=Math.min(grade[s]+incl,grade[j]);
   }
  }
  for(let i=0;i<grade.length;i++)grade[i]=Math.max(grade[i],wat[i]);
  for(let j=1;j<grade.length;j++)grade[j]=Math.max(grade[j],grade[j-1]-.534);
  for(let j=grade.length-2;j>=0;j--)grade[j]=Math.max(grade[j],grade[j+1]-.534);
  for(let k=0;k<5;k++)for(let j=1;j<grade.length-1;j++)grade[j]=Math.max(wat[j],grade[j]*.39+grade[j-1]*.305+grade[j+1]*.305);
  let road=pts.map(([x,z],i)=>{
   let s=0;for(let k=-4;k<=4;k++)s+=side[Math.min(side.length-1,Math.max(0,i+k))];
   return [x,grade[i]+.52,z,s>0?-1:1]
  });
  for(let i of [0,road.length-1]){
    const pt=road[i];
    let best=9,target=null;
    for(let r of roads)for(let [x,y,z] of r){
      const d=(x-pt[0])**2+(z-pt[2])**2;
      if(d<best){target=y;best=d}
    }
    if(target!==null){
      let k=i===0?1:-1,gap=target-pt[1],n=Math.min(road.length,12);
      for(let t=0;t<n;t++)road[i+k*t][1]+=gap*ease(1-t/n);
    }
  }
  // Match the running surface through forks, even at shallow angles.
  for(let [i,p] of road.entries()){
   let best=1e4,match;
   for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){
    const adjacent=linked.get(grid(p[0]+a*16,p[2]+b*16));
    if(!adjacent)continue;
    for(const edge of adjacent){
      const d=(p[0]-edge.p[0])**2+(p[2]-edge.p[2])**2;
      if(d<best){best=d;match=edge}
    }
   }
   if(!match)continue;
   const gap=Math.sqrt(best)-w-match.w;
   const weight=1-ease(clamp(gap/13));
   p[1]+=weight*(match.p[1]-p[1]);if(gap<2.2)p[3]=0;
  }
  const d=[0],last=road.length-1;
  for(let i=1;i<=last;i++){
    const a=road[i-1],p=road[i];
    d.push(d[i-1]+Math.hypot(p[0]-a[0],p[2]-a[2]))
  }
  const slope=Math.max(w<3?.159:.128,Math.abs(road[0][1]-road[last][1])/d[last]+.001);
  for(let i=1;i<last;i++){
    const a=road[i-1],p=road[i],b=road[last];
    const span=(d[i]-d[i-1])*slope,remain=(d[last]-d[i])*slope;
    const upper=Math.min(a[1]+span,b[1]+remain),lower=Math.max(a[1]-span,b[1]-remain);
    p[1]=Math.min(upper,Math.max(lower,wat[i]+.24,p[1]))
  }
  for(let t=0;t<4;t++)for(let i=1;i<last;i++){
   const p=road[i],a=road[i-1],b=road[i+1];
   const alpha=(d[i]-d[i-1])/(d[i+1]-d[i-1]);
   p[1]+=(a[1]+(b[1]-a[1])*alpha-p[1])*.54;
  }
  for(let p of road){
    const key=grid(p[0],p[2]);if(!linked.has(key))linked.set(key,[]);
    linked.get(key).push({p,w});
  }
  roads.push(road)
 }
 fitStationRoads(roads,info);
 map.forks=buildForks(roads,info);
 map.junction=junctions(roads,info);
 const cells=new Map();
 const cuts=map.forks.flatMap(f=>f.edges.map(e=>e.points.map(p=>[...p,1.54])));
 for(const [n,pts] of [...roads,...linkGrades(map.junction),...cuts].entries()){
  const width=info[n]?.width;
  for(let j=1;j<pts.length;j++){
   const [x,y,z]=pts[j-1],[u,h,v]=pts[j],dx=u-x,dz=v-z,inv=1/(dx*dx+dz*dz+.00001);
   const edge={x,y,z,dx,dy:h-y,dz,inv,width:width??(Math.max(pts[j-1][3],pts[j][3])+.56),join:!width};
   const extent=width?span:edge.width+7;
   for(let a=Math.floor((Math.min(x,u)-extent)/16);a<=Math.floor((Math.max(x,u)+extent)/16);a++){
    for(let b=Math.floor((Math.min(z,v)-extent)/16);b<=Math.floor((Math.max(z,v)+extent)/16);b++){
     const key=a*4096+b;if(!cells.has(key))cells.set(key,[]);cells.get(key).push(edge)
    }
   }
  }
 }
 const ports=[];
 for(let i=0;i<roads.length;i++)for(let key of ['entry','exit']){
   const road=roads[i];
   if(!info[i][key])continue;
   const start=key==='entry',p=start?road[0]:road.at(-1),a=start?road[1]:road.at(-2);
   const x=p[0],y=p[1],z=p[2],len=Math.hypot(x-a[0],z-a[2]);
   ports.push({x,y,z,ux:(x-a[0])/len,uz:(z-a[2])/len})
 }
 map.ports=ports;
 map.roads=roads;map.roadCells=cells;
 map.walks=separateWalks(map);
}
export function levelBank(map,x,z,height,out){
 if(z>357&&z<2050&&x<300){
  for(const p of map.ports){
    const f=(x-p.x)*p.ux+(z-p.z)*p.uz;
    if(f<1||f>75)continue;
    const across=Math.abs((x-p.x)*p.uz-(z-p.z)*p.ux);
    const factor=ease(clamp((35-across)/27))*ease(clamp((f-1)/9))*ease(clamp((75-f)/37));
    const mound=p.y+9.57+.175*f+1.416*Math.sin(f*.117+across*.14);
    height+=factor*Math.max(0,mound-height);
    if(out)out.h=height
  }
 }
 const set=map.roadCells.get(grid(x,z));
 if(!set)return height;
 let d=span*span,level=0,w=4,limit=Infinity;
 for(let k=0;k<set.length;k++){
   const e=set[k],a=x-e.x,b=z-e.z;
   const t=clamp((a*e.dx+b*e.dz)*e.inv);
   const X=a-e.dx*t,Z=b-e.dz*t;
   let dist=X*X+Z*Z;
   if(dist<(e.width+.63)**2)limit=Math.min(limit,e.y+e.dy*t-(e.join?.74:.148));
   if(dist>=d)continue;
   d=dist;level=e.y+e.dy*t;w=e.width
 }
 if(d>=span*span)return height;
 let gap=Math.sqrt(d)-w;
 const m=clamp((14.35-gap)*.10);
 const h=Math.min(limit,height+(level-.438-height)*ease(m));
 if(out){out.h=h;out.road=gap}
 return h;
}

// A hiking trace can follow the same centre line as a village access
// road. Reserve the road for vehicles, and end each boardwalk at the verge.
// Map, forest exclusions and the 3D deck use this same cropped trace.
function separateWalks(map){
 const result=[],p={};
 const free=([x,z])=>{map.sample(x,z,p);return p.road>=1.43};
 for(const trail of map.meta.walks){
    if(trail.filter(free).length<trail.length*.24)continue;
    let part=[];
    const end=()=>{if(part.length>1)result.push(part);part=[]};
    for(let i=0;i<trail.length;i++){
      const q=trail[i],ok=free(q);
      if(i&&ok!==Boolean(part.length)){
        let a=trail[i-1],b=q;
        for(let k=0;k<9;k++){
          const v=[(a[0]+b[0])*.5,(a[1]+b[1])*.5];
          if(free(v)===ok)b=v;else a=v;
        }
        part.push(ok?b:a);
      }
      if(ok)part.push(q);else end();
    }
    end();
 }
 return result;
}
