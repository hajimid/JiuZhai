// Road intersections in the valley. Port indices refer to the resampled
// centre lines in valley.json. No triangulation or clipping is done per frame.
import {ShapeUtils,Vector2} from 'three';
const {abs,min,max,hypot,atan2}=Math;
const dist=(a,b)=>hypot(a[0]-b[0],a[2]-b[2]);
const add=(p,v,d)=>[p[0]+d*v[0],p[1]+d*v[1],p[2]+d*v[2]];
const dir=(a,b)=>{const m=dist(a,b);return [(b[0]-a[0])/m,(b[1]-a[1])/m,(b[2]-a[2])/m]};
const cross=(a,b)=>a[0]*b[2]-a[2]*b[0];
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]];
const orient=(p,q,r)=>(q[0]-p[0])*(r[2]-p[2])-(q[2]-p[2])*(r[0]-p[0]);
const blend=(p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t,p[2]+(q[2]-p[2])*t];
const clamp=x=>min(1,max(0,x));
const ease=t=>(t=clamp(t),t*t*(3-2*t));
function recut(roads){
 // Keep the foot of the Five Flower Lake side road clear of the higher
 // hairpin. The portal and original highway survey do not move.
 const shift=(road,k,dist)=>{
   const p=road[k],a=dir(road[max(k-1,0)],road[min(k+1,road.length-1)]);
   p[0]-=a[2]*dist;p[2]+=a[0]*dist;
 };
 const bend=roads[8].map(p=>p.slice());
 for(let k=8;k<=35;k++){
   const d=4.25*ease((k-8)/14)*ease((35-k)/9);
   shift(bend,k,d);
 }
 roads[8]=bend;
 // Both village paths shared their first 20 m. Carry that distance only
 // once and give the wider path a proper fork at the end of the shared leg.
 const village=roads[11];
 village[4]=roads[10][155].slice();
 for(let k=5;k<11;k++){
   village[k][0]+=2.34*ease((k-4)/4)*ease((11-k)/2);
 }
 for(let k=49;k<67;k++){
   const d=5.2*ease((k-49)/9)*ease((67-k)/7);
   shift(village,k,-d);
 }
 village.splice(0,4);
 // Ease both uphill and downhill ramps into the local main-road grade
 // before their noses. Redistribute the climb by travelled, not plan, length.
 function profile(road,marks){
   for(let k=1;k<marks.length;k++){
     const [a,y]=marks[k-1],[b,h]=marks[k],s=[0];
     for(let i=a+1;i<=b;i++)s.push(s.at(-1)+dist(road[i-1],road[i]));
     for(let i=a;i<=b;i++)road[i][1]=y+(h-y)*s[i-a]/s.at(-1);
   }
 }
 const west=roads[10],link=roads[6],h=roads[0];
 profile(link,[[7,link[7][1]],[19,h[2835][1]+.19],[25,link[25][1]]]);
 profile(west,[[119,west[119][1]],[148,2290.97],[155,h[1866][1]+.41],[159,h[1871][1]]]);
 profile(village,[[0,west[155][1]],[6,2290.47],[12,village[12][1]]]);
 profile(village,[[32,village[32][1]],[56,h[1813][1]+.17],[63,h[1806][1]]]);
}
function port(roads,info,[index,i,s]){
 const road=roads[index],c=road[i],w=info[index].width;
 const d=dir(road[i-s],road[i+s]),n=[-d[2],0,d[0]];
 return {index,i,s,d,c,w,a:add(c,n,-w),b:add(c,n,w)};
}
function fillet(from,to){
 const p=from.b,q=to.a,x=from.d,y=to.d,len=dist(p,q);
 const det=cross(x,y),v=sub(q,p),angle=Math.acos(max(-1,min(1,x[0]*y[0]+x[2]*y[2])));
 const arm=m=>abs(det)<.03||!Number.isFinite(m)||m<0?len*.34:min(len*.89,max(.76,m*.58));
 const r=arm(-cross(v,y)/det),s=arm(-cross(v,x)/det);
 const a=add(p,x,-r),b=add(q,y,-s);
 const count=max(12,Math.ceil(len*.9)),points=[];
 for(let i=0;i<=count;i++){
   const t=i/count,u=blend(p,a,t),o=blend(a,b,t),w=blend(b,q,t);
   points.push(blend(blend(u,o,t),blend(o,w,t),t));
 }
 // Keep the run of the slope proportional to travelled distance. Even
 // a short, tightly rounded nose has no vertical steps in the curb.
 const run=[0];
 for(let i=1;i<points.length;i++)run.push(run[i-1]+dist(points[i-1],points[i]));
 for(let i=1;i<count;i++){
   const t=run[i]/run[count];
   points[i][1]=p[1]+(q[1]-p[1])*t;
 }
 // The edge facing the road is on the left as the ring is walked.
 return {points,from,to,angle};
}
// Flip a diagonal only inside a convex quadrilateral. This keeps long
// skinny triangles from cutting across the crown of a curved junction.
function triangulate(ring){
 const faces=ShapeUtils.triangulateShape(ring.map(p=>new Vector2(p[0],p[2])),[]);
 for(let pass=0;pass<40;pass++){
   const cache=new Map(),busy=new Set();
   let changed=false;
   for(let i=0;i<faces.length&&!busy.has(i);i++){
     const f=faces[i];
     for(let k=0;k<3;k++){
       const a=f[k],b=f[(k+1)%3],c=f[(k+2)%3],key=min(a,b)*ring.length+max(a,b);
       const other=cache.get(key);
       if(!other){cache.set(key,[i,c]);continue}
       const [j,d]=other;
       if(busy.has(j)||orient(ring[c],ring[d],ring[a])*orient(ring[c],ring[d],ring[b])>=-1e-8)continue;
       const cosine=p=>{const u=sub(ring[a],p),v=sub(ring[b],p);return (u[0]*v[0]+u[2]*v[2])/(dist(ring[a],p)*dist(ring[b],p))};
       if(cosine(ring[c])+cosine(ring[d])>=-1e-8)continue;
       faces[i]=[c,a,d];faces[j]=[c,d,b];
       busy.add(i);busy.add(j);changed=true;break;
     }
   }
   if(!changed)break;
 }
 return faces.map(f=>f.map(i=>ring[i]));
}
export function junctionHeight(mesh,x,z){
 for(const [p,a,b] of mesh){
   const ax=a[0]-p[0],az=a[2]-p[2],bx=b[0]-p[0],bz=b[2]-p[2],d=ax*bz-az*bx;
   if(abs(d)<1e-8)continue;
   const u=((x-p[0])*bz-(z-p[2])*bx)/d,t=(ax*(z-p[2])-az*(x-p[0]))/d;
   if(u>=-.00001&&t>=-.00001&&u+t<=1.00001)return p[1]+(a[1]-p[1])*u+(b[1]-p[1])*t;
 }
}
export function buildForks(roads,info){
 recut(roads);
 const joins=[];
 const close=(id,start,end)=>{
   const r=roads[id];r.omit??=new Set();
   for(let i=start+1;i<=end;i++)r.omit.add(i);
 };
 function join(name,id,first,last,turns,center){
   const p=roads[id][center],ports=[[id,first,-1],[id,last,1],...turns].map(q=>port(roads,info,q));
   close(id,first,last);
   for(let [j,k,s] of turns)close(j,s===1?0:k,s===1?k:roads[j].length-1);
   build(name,p,ports,roads[id].slice(first,last+1),info[id].width);
 }
 function build(name,p,ports,axis,w){
   const angle=port=>atan2(port.c[2]-p[2],port.c[0]-p[0]);
   ports.sort((a,b)=>angle(a)-angle(b));
   const edges=ports.map((a,i)=>fillet(a,ports[(i+1)%ports.length]));
   const ring=edges.flatMap(({points,from})=>[from.c.slice(0,3),...points]);
   const faces=triangulate(ring);
   joins.push({name,p,ports,edges,ring,faces,axis,w});
 }
 join('诺日朗南',0,2844,2851,[[1,3364,-1]],2847);
 join('诺日朗东',1,3359,3364,[[6,3,1]],3362);
 join('诺日朗北',0,2826,2835,[[6,19,-1]],2830);
 join('双龙海南',0,1581,1591,[[5,7,1]],1588);
 join('双龙海北',0,1519,1529,[[5,60,-1]],1522);
 join('五花海',0,3692,3697,[[8,3,1]],3694);
 join('树正寨南',0,1866,1874,[[10,155,-1]],1871);
 join('树正寨岔口',10,148,155,[[11,6,1]],153);
 join('树正寨北',0,1803,1813,[[11,56,-1]],1806);
 // The loop at Long Lake contributes two independent mouths. There is
 // no fourth road across the lake, so treat this as a three-way fork.
 const ports=[[1,4,1],[2,5,1],[2,109,-1]].map(q=>port(roads,info,q));
 close(1,0,4);close(2,0,5);close(2,109,114);
 build('长海回车道',roads[1][0],ports,[],0);
 return joins;
}
