// All entrance meshes, roads, navigation and map layers share this local frame.
// u is visitor's right, v is distance into the valley. h = 0 is the lower hall.
import {CatmullRomCurve3,Vector3} from 'three';
export const gateX=3552,gateZ=-11938,gateY=2002.45,deck=6.64;
export const world=(u,h,v)=>[gateX-.925*u+.38*v,gateY+h,gateZ+.38*u+.925*v];
export const sitePoint=(u,h,v)=>new Vector3(...world(u,h,v));
export const local=(x,z)=>[((gateX-x)*.925+(z-gateZ)*.38)/1.000025,((x-gateX)*.38+(z-gateZ)*.925)/1.000025];
export const sitePlan=(u,v)=>[gateX-.925*u+.38*v,gateZ+.38*u+.925*v];
const {sin,cos,exp,abs,max,min,hypot}=Math;
function fade(a,b,x){const t=min(1,max(0,(x-a)/(b-a)));return t*t*(3-2*t)}
const bell=(x,r)=>exp(-(x*x)/(r*r));
// Specimen trees share centres with the stone wells across all four seasons.
export const wells=[[15.62,-22.78,20.9,1.968],[25.37,-14.2,13.35,1.507],[-23.81,-30.84,14.758,2.17],
                    [-25.6,-61.9,11.5,1.918],[31.9,-47.7,17.62,2.87],[43.11,-27.79,13.45,1.89]];
export const rim=x=>-6.55+1.5*sin(x*.093)+.0039*x*x-1.9*bell(x+24,9);
export const archDepth=x=>17.68-7.81*bell(x-1,12.6)+6.36*bell(x-24,10.71)-10.4*fade(34,54,x);
export const foreEdge=x=>-70.21+5.14*sin(.097*x)+14.33*fade(16,64,abs(x))+1.986*sin(.186*x);
export const floorSide=(v,s)=>s<0?-60+7.19*fade(-33,-64,v)+2.68*sin(.088*v):55+6.45*cos(.094*v)-25.8*fade(-4,37,v);
export const courtyard=(t,s)=>{
 let x=(t-.5)*116-2;
 let v=foreEdge(x)+(37-foreEdge(x))*s;
 const a=floorSide(v,-1),b=floorSide(v,1);
 return [a+(b-a)*t,v];
};
export const height=(x,d)=>5.58+5.19*bell(x-3.36,18.45)+2.8*bell(x-35,17.5)+1.68*bell(x+35,16)
                         +.28*cos(x*.081+d*.13)+d*(.112*bell(x-.86,15)-.082)-.26*bell(d-8.2,5.6);
export const deskFront=x=>7.57+11.4*bell(x-3.1,11.6)+4.2*bell(x+34,11.);
export const deskY=(x,z)=>{
 const h=5.47+.65*cos(x*.148+.17*z)+.65*bell(x,13)-1.67*fade(6,14,x)+.32*sin(z*.21);
 return h+(deck-h)*fade(23,37,z)
};
export const rampX=v=>1.45+13.95*fade(-20,22,v)+1.56*sin((v-15)*.083)*fade(-19,4,v)-5.2*fade(31,66,v);
export const rampH=v=>.023+(deck-.023)*fade(-18.4,66,v);
export const rampW=v=>10.6+1.72*fade(17,46,v);
export const leftEdge=v=>-26.9+3.7*sin(v*.068-.6)-3.2*fade(111,140,v);
export const rightEdge=v=>v<66?rampX(v):rampX(66)+12.32+4.48*sin((v-66)*.088)+5.2*fade(91,135,v);
export const bayFront=x=>119.8+6.61*bell(x+3,18.9)-.8*sin(x*.104);
export const bayBack=x=>139.33+7.72*(1-bell(x+3,21.9));
export const bayRoof=(x,v)=>deck+4.63+3.35*bell(x+3.9,21.4)+.43*cos((v-126)*.244)+.52*cos(x*.11+.6);
// Two separate U-shaped sweeps. The inner one passes under the upper bays,
// meets daylight below the retaining wall, then climbs to the same valley road.
export const curb=[166.4,148.6];
export const lanes=[5.6,5.4];
const trackKnots=[
 [[-84.4,13.54,266],[-71.2,11.93,255],[-55,10.23,244],[-44.5,8.18,230],[-37,5.34,212],[-35.5,2.4,193],[-34.5,1.1,183],[-31,.28,176.3],[-24,0,172.6],[-18,0,172],[-3,0,172],[12,0,172],[18,0,172.5],[24,.29,176.4],[28,1.01,184.5],[28.5,2.2,194],[26.8,4.2,212],[20.7,6.27,227],[9.1,7.9,239],[-5.8,9.12,247.1],[-29,10.53,252.8],[-52.2,11.94,257],[-69,12.88,264.4],[-84.4,13.54,266]],
 [[-77.12,12.16,243.32],[-65.4,10.72,230],[-55.7,9.19,212],[-51.8,7.83,192],[-50.3,7.18,177],[-46.3,6.8,166.7],[-39.2,deck,158.7],[-30.5,deck,154.9],[-22,deck,154],[-3,deck,154],[16,deck,154],[25,deck,155.2],[33.8,deck,159.4],[41.1,6.87,168.3],[44.7,7.2,180],[45,7.98,193],[43.2,8.93,213.5],[36,9.78,232.5],[22.6,10.48,247.8],[3.65,11.28,259.6],[-21.9,11.93,268.3],[-51.3,12.43,270.8],[-73,13.95,274],[-89.99,14.39,279.45]]
];
function localRoad(knots,n){
 const curve=new CatmullRomCurve3(knots.map(p=>new Vector3(...p)),false,'centripetal');
 curve.arcLengthDivisions=n*4;
 const pts=curve.getSpacedPoints(n);
 return pts.map((p,i)=>{
   const a=pts[max(0,i-1)],b=pts[min(n,i+1)],yaw=Math.atan2(b.z-a.z,b.x-a.x);
   return [p.x,p.y,p.z,yaw];
 });
}
// Stop at transverse cuts before the two pairs of ramps braid together.
// The four ends are joined by the same surface as the through road.
export const busRoads=trackKnots.map((k,i)=>localRoad(k,208).slice(i?20:32,i?181:177));
export function onRoad(level,metres,lateral=0){
 const path=busRoads[level];
 // Signed distance from the centre of the straight loading apron.
 let i=path.findIndex(p=>p[0]>=-3),p=path[i];
 let s=metres-(p[0]+3);
 const sign=s<0?-1:1;
 for(;i+sign>=0&&i+sign<path.length;i+=sign){
   const a=path[i],b=path[i+sign],d=hypot(b[0]-a[0],b[2]-a[2]);
   if(abs(s)<=d){
     const t=abs(s)/d,[u,y,v,angle]=a.map((x,j)=>x+t*(b[j]-x));
     return [u-sin(angle)*lateral,y,v+cos(angle)*lateral,angle];
   }
   s-=sign*d;
 }
 throw Error('Outside the terminal loop');
}
// [floor, metres along lane, offset across lane, vehicle type, facing, fleet no.]
export const coaches=[
 [1,-51,-1.81,0,1,6],[1,-31,-2.19,0,1,18],[1,-13.45,-2.54,0,1,9],
 [1,3.82,-2.54,0,1,22],[1,20.6,-2.31,0,1,37],[1,43.5,-1.55,0,1,12],
 [1,72,1.61,0,1,31],[1,109,-1.1,0,1,26],[1,-87,-2,0,1,5],
 [0,-37,-1.8,0,1,28],[0,-17,-2.54,0,1,17],[0,-2,-2.54,0,1,15],[0,14,-2.34,0,1,7],
 [0,31.5,-1.71,0,1,13],[0,64,1.91,0,1,24],[0,94,-.53,0,1,19],
 [1,-20,2.38,1,1,32],[1,-7.34,2.38,1,1,16],[1,6.14,2.38,1,1,21],[1,32.4,1.98,1,1,3],
 [0,48,-1.23,1,1,40],[0,-57,2.2,1,1,8]
].map(([level,m,l,type,dir,id])=>({level,m,l,type,dir,id,pose:onRoad(level,m,l)}));

// Only reroute the approach and the service road inside the modelled site.
// Preserve the surveyed road further up the valley and its branch elevations.
export function fitStationRoads(roads,info){
 info[9].width=info[0].width;
 const recut=(knots,n,side)=>localRoad(knots,n).map(([u,h,v],i)=>[...world(u,h,v),i<3||i>n-3?0:side]);
 roads[7]=[...roads[7].slice(0,26),...recut([
  [66.4,.63,5.2],[58.35,.68,13],[49.4,1.08,27],[42,1.92,46],[38.1,3.34,68],
  [39.5,4.81,90],[44.7,5.93,111],[50.43,6.48,130],[54.7,6.79,149]
 ],36,-1)];
 roads[9]=recut([[-73.14,11.03,224.54],[-71.5,9.82,208],[-68.54,7.5,185],[-64,5.17,156],
  [-62,3.3,123],[-64,2,93],[-67,1.02,65],[-71,.48,31],[-71,.33,3],[-65,.19,-24],[-52,.16,-41],[-34,.12,-48]],62,-1);
 // Use a common cross-section at the change of road ID. The same tangent,
 // elevation and width extend through the seam in both directions.
 const a=roads[0][0],b=roads[0][1],r=roads[9];
 r[0]=[...a.slice(0,3),-1];
 for(let i=1;i<=3;i++){
    const t=fade(1,4,i);
    for(let k=0;k<3;k++)r[i][k]+=(a[k]+(a[k]-b[k])*i-r[i][k])*(1-t);
 }
 for(let i=0;i<41;i++)roads[0][i][3]=1;
 for(let i=0;i<4;i++)r[i][3]=-1;
 for(let i=26;i<roads[7].length;i++)roads[7][i][3]=-1;
}
// A half-metre height mask follows both roofs. The same grid shelters the
// precipitation in the WebGL and portable renderers, including over the ramp.
export function shelterTop(u,v){
 if(v< -15||v>161||u< -57||u>54)return 0;
 let h=0;
 if(u>-47&&u<53&&v<32){
   const t=(v-rim(u))/archDepth(u);
   if(t>=0&&t<=1)h=height(u,t*16.08);
 }
 if(u>=-56&&u<=12&&v<=37&&v>=deskFront(u))h=max(h,deskY(u,v));
 if(v>=37&&v<148.65&&u>leftEdge(v)&&u<rightEdge(v))h=deck;
 if(v>=148.65&&v<159.46&&u>-32.9&&u<26.8)h=deck;
 if(u>=-35&&u<=32&&v>=bayFront(u)&&v<=bayBack(u))h=bayRoof(u,v);
 return h;
}
export function shelterGrid(){
 const mask=new Uint8Array(256*512);
 for(let i=0;i<mask.length;i++){
   mask[i]=Math.round(12*shelterTop((i%256)*.5-63.75,(i>>8)*.5-79.75));
 }
 return mask;
}
// The stream is completely hidden behind the west wing and the slabs
// in the low central aisle. Keep reflections in side views and in the air.
export function hiddenWater(p,forward){
 if(p.z> -11772||p.z< -12018||p.y>gateY+9.74)return false;
 const [x,z]=local(p.x,p.z);
 return x>-20&&x<21&&z>-59&&z<151&&.38*forward.x+.925*forward.z>.824;
}
// Ground shaping near the centre is independent of the transit deck height.
export function gateSite(x,z){
 if(abs(x-gateX)>307||abs(z-gateZ)>394)return 400;
 const [u,v]=local(x,z);
 const forecourt=max(abs(u+3)-74,abs(v+8)-67);
 const building=max(-70-u,u-51,27-v,v-159);
 const loop=max(-79-u,u-57,116-v,v-243);
 const bend=max(-91-u,u-49+.84*max(v-235,0),212-v,v-282);
 return min(forecourt,building,loop,bend)
}
export function siteGround(x,z,h,out){
 const [u,v]=local(x,z);
 const inside=gateSite(x,z);
 if(inside>47)return h;
 // The forecourt and lower hall share a datum below the floating terrace.
 const side=fade(26,52,u)+fade(-28,-64,u);
 const edge=fade(144,182,v);
 const bank=max(0,(v-163)*.112);
 const valley=bank+side*(1-edge)*6.6*fade(10,151,v);
 const grade=min(14.6,valley+fade(221,275,v)*.72);
 const w=1-fade(4,44,inside);
 h+=w*(gateY-.432+grade-h);
 if(out){
   out.h=h;
   if(w>.07){out.w=0;out.q=0}
 }
 return h;
}
// Restore the narrow river beside the visitor wing after the terrace grade.
// The downstream curve follows the site plan, the upstream end fades into the
// pre-existing river bed. Width is measured from the centre to a wet bank.
export const streamAxis=v=>-88.78+5.26*sin((v-19)*.0161)+1.904*cos(v*.059)-3.87*bell(v-98,39)-16.65*fade(136,238,v)-24.55*fade(247,321,v);
export const streamLevel=v=>gateY-2.69+.0252*v+3.68*fade(17,174,v)+3.66*fade(126,302,v)+1.995*fade(226,331,v);
export const streamWidth=v=>(6.28+1.025*sin(v*.077)+.487*cos(v*.168)+6.76*fade(163,251,v)
   +.342*sin(.382*v+1.14*sin(.165*v))+.144*cos(v*.671))*fade(-145,-95,v);
export function riverside(x,z,h,out){
 const [u,v]=local(x,z);
 if(v< -151||v>326||u> -62||u< -165)return h;
 const gap=abs(u-streamAxis(v))-streamWidth(v);
 if(gap>=10.08)return h;
 const level=streamLevel(v),edge=1-fade(273,323,v);
 const base=level-1.62+.11*cos(2.13*u+v)*sin(.517*v)+3.18*fade(-4.72,4.59,gap);
 const blend=(1-fade(5.04,10.08,gap))*edge*fade(-151,-105,v);
 h+=(base-h)*blend;
 if(out){
   out.h=h;
   if(gap<6.37&&v> -138&&v<309){
     out.w=out.w?out.w+(level-out.w)*edge:level;
     out.q=.354+.16*cos(v*.193+u*.14);
   }
 }
 return h;
}
// A tiny lookup grid keeps the road cut out of the main terrain sampler's
// hot path. It also keeps vegetation off the sloping approaches.
const shoulders=new Map(),cell=(x,z)=>Math.floor(x/12)*101+Math.floor(z/12);
busRoads.forEach((r,level)=>r.forEach(([u,h,v],i)=>{
 if(i===0)return;
 const [x,y,z]=r[i-1],dx=u-x,dz=v-z,inv=1/(dx*dx+dz*dz);
 const entry={x,y,z,dx,dy:h-y,dz,inv,w:lanes[level]};
 for(let a=-1;a<=1;a++)for(let j=-1;j<=1;j++){
   const key=cell(x+12*a,z+12*j);
   if(!shoulders.has(key))shoulders.set(key,[]);
   shoulders.get(key).push(entry);
 }
}));
export function underLanes(x,z,h,out){
 const [u,v]=local(x,z);
 const list=shoulders.get(cell(u,v));
 if(!list)return h;
 let gap=20,cap=Infinity;
 for(const e of list){
   const dx=u-e.x,dz=v-e.z;
   const t=max(0,min(1,(dx*e.dx+dz*e.dz)*e.inv));
   const d=Math.sqrt((dx-e.dx*t)**2+(dz-e.dz*t)**2)-e.w;
   gap=min(gap,d);
   cap=min(cap,gateY+e.y+e.dy*t-.54+max(0,d-2.1)*.87);
 }
 h=min(h,cap);
 if(out){out.h=h;out.road=min(out.road,gap)}
 return h;
}
