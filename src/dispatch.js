import {eastStart,eastEnd} from './interchange.js';
import {drawJunction} from './roadPaint.js';
import {C} from './shapes.js';
import {busRoads,lanes,sitePoint as P,coaches,deck} from './station.js';
import {boxAt,column,part,rail,graphic,steel,alloy,lamp} from './fittings.js';
import {coach} from './coaches.js';
import {random} from './data.js';
import {queuePeople} from './visitors.js';
const {sin,cos,abs,max}=Math;
const paint=C(0xf1f0df),edge=C(0xabaea9),stone=C(0x74716c),blue=C(0x2584bb);
function horseshoe(b,level){
 const half=lanes[level],path=busRoads[level],r=random(436);
 const row=([x,h,z,a])=>(d,y=0)=>P(x-sin(a)*d,h+y,z+cos(a)*d);
 let prev=row(path[0]);
 for(let i=1;i<path.length;i++){
   const p=path[i],curr=row(p),[x,,z]=p;
   const band=(d,e,y,c,k=3)=>b.quad(prev(d,y),prev(e,y),curr(e,y),curr(d,y),c,k);
   const wall=(d,low,high,c,k=3)=>b.quad(prev(d,low),prev(d,high),curr(d,high),curr(d,low),c,k);
   // Dual running lanes, edge lines, drainage strips, dotted divider and curb.
   let f=.893+r()*.051;
   const left=[-1,f,half],right=[1,f,half];
   b.quad(prev(-half),prev(half),curr(half),curr(-half),left,16,right,right,left);
   const bay=z<(level?163:177.4)&&x>-39&&x<32,join=i<5||i>path.length-6;
   if(i%4<2&&!join)band(-.083,.083,.024,paint);
   for(let side of [1,-1]){
     const outer=side<0,at=half*side;
     const junction=level===1&&outer&&i>eastStart&&i<=eastEnd;
     if(junction)continue;
     band(at-side*.357,at-side*.211,.023,paint);
     band(at,at+side*.396,.147,edge);
     wall(at,-.017,.15,stone,9);
     wall(at+side*.39,-.21,.152,alloy,3);
     // The upper deck bridges a real opening to the inner curb below it.
     const bridge=level&&x>-33&&x<27&&z<158.1;
     if(bridge){
       wall(at,-.927,-.006,C(0x475252),3);
       wall(at,-.71,-.614,C(0xe4c988),7);
       if(side===1)band(-half,half,-.93,C(0x2f221d),18);
     }else{
       wall(at,-(level?8.05:5.85),-.019,stone,15);
       if(level&&side===1&&z<231){
         wall(at+.068,-3.02,-2.43,blue,3);
         wall(at+.069,-3.31,-3.19,C(0x9ecbd6),3);
       }
     }
     if(outer&&bay)continue;
     const l=at+side*.174;
     wall(l,.58,.791,steel,24);
     band(l-.103,l+.1,.805,paint);
     if(!b.fast){
       wall(l,.565,.631,alloy,3);
       wall(l,.899,.935,alloy,24);
       if(i%2===0)b.beam(curr(l,.149),curr(l,.929),.079,.079,alloy,3,4);
     }else if(i%2===0)wall(l,.109,.613,alloy,3);
   }
   if(!join&&(i%17===1)&&!bay){
     // Sample both neighbours so arrows follow the climb and the camber
     // at a bend, even where the two edges travel different distances.
     const next=row(path[i+1]);
     const mark=(u,t)=>{
       const a=curr(2.39+u,.042),b=(t<0?prev:next)(2.39+u,.042);
       return a.lerp(b,abs(t)/a.distanceTo(b));
     };
     b.tri(mark(0,1.36),mark(.648,-.06),mark(-.648,-.06),paint,3);
     b.quad(mark(-.142,-.05),mark(.142,-.05),mark(.142,-1.68),mark(-.142,-1.68),paint,3);
   }
   if(!join&&(i%13===3)&&!bay&&!(level===1&&i>eastStart-2&&i<eastEnd+2)){
     const a=-half-.68;
     b.beam(curr(a,-4),curr(a,5.76),.097,.058,alloy,3,7);
     b.beam(curr(a,5.71),curr(a+1.41,6.07),.069,.058,steel,3,5);
     b.beam(curr(a+1.15,6.04),curr(a+1.94,6.05),.133,.123,C(0x4b5351),3,5);
     b.beam(curr(a+1.22,5.954),curr(a+1.87,5.95),.084,.073,lamp,7,4);
   }
   prev=curr;
 }
 b.flush();
}
function platforms(b,k){
 const box=boxAt(b),r=random(2104+k*555);
 const y=k?deck:-.046,end=k?148.5:166.38;
 // Keep the central fly-through and the openings at the vehicle doors clear.
 // Each group has its own lane approaching the curb, with a staff member.
 const waiting=[];
 for(const x of [-19.5,-13.9,-7.2,2.3,8.74,14.6]){
   const line=(v,h=0)=>P(x+1.33*v,y+h,end-2.03-v*(k?4.1:9.831));
   const stop=(x,v)=>waiting.some(a=>abs(a[0]-x)<.693&&abs(a[2]-v)<.808);
   // A stanchion and a double guide strap break the queues into short runs.
   for(let j=0;j<=(k?1:3);j++){
     const s=j/(k?1:3);
     b.beam(line(s,.034),line(s,1.057),.046,.048,steel,24,6);
     b.beam(line(s,.01),line(s,.094),.213,.163,alloy,3,6);
   }
   for(let h of [.454,.93])b.quad(line(0,h),line(1,h),line(1,h+.104),line(0,h+.104),C(0x243d5d),3);
   const count=5+Math.floor(7*r());
   for(let i=0;i<count;i++){
     const t=(i+.49)/(count+.629);
     let u=x+1.43*t+.654+r()*1.28;
     let v=end-1.83-t*(k?5.264:11.69);
     if(stop(u,v)||abs(u+2.25)<1.94)continue;
     if(!k&&abs(v-155.6)<1.1&&[-22.3,-11.9,6.72,17.2].some(p=>abs(u-p)<.994))continue;
     if(!k&&abs(v-158.9)<.8&&abs(u+1.7)<2.3)continue;
     waiting.push([u,y,v,(r()-.5)*1.26]);
   }
 }
 for(let x of [-16.9,-7.39,4.9,15.42]){
   if(k||x!==15.42)waiting.push([x,y,end-1.69,2.74+r()*.86]);
 }
 if(!k){
   // Abutments frame the opening under the overhead carriageway.
   for(const side of [-1,1]){
     const x=side<0?-26:24,outer=side<0?-32.8:26.8;
     const u=(x+outer)/2,w=abs(x-outer)+.27;
     box(u,2.695,154.11,w,5.986,10.88,C(0x857f76),15);
     box(u,3.84,159.59,w,.595,.13,blue,3);
     box(u,3.41,159.59,w,.087,.144,paint,3);
     box(x-side*.15,2.81,154.33,.691,5.808,11.04,alloy,3);
     for(let j=0;j<8;j++){
       const z=149.3+j*1.35;
       box(x-side*.54,2.82,z,.16,5.786,.152,C(0x936440),2);
     }
     rail(b,(t,h)=>P(x-side*.45,y+h,160+t*6.16),3);
   }
   for(let u=-22;u<20;u+=6.83){
     const site=(t,h)=>P(u+5.76*t,deck-.987+h,159.32);
     b.beam(site(0,0),site(1,0),.146,.146,C(0x73503c),2,5);
     b.beam(site(.067,-.149),site(.933,-.149),.065,.065,lamp,7,4);
   }
 }
 part(b,360,()=>queuePeople(b,P,waiting,k?4328:13771));
}
export function dispatch(b,map){
 drawJunction(b,map.junction);
 const box=boxAt(b);
 // The curb is cut away between each pair of handrails so the doors of the
 // vehicles face actual waiting lanes on both levels.
 for(let k of [0,1]){
   horseshoe(b,k);
   platforms(b,k);
   const y=deck*k,z=k?148.5:166.38;
   const from=k?-28:-23,to=k?23:18;
   for(let x=from;x<to;x+=2.1){
     box(x+.983,y+.037,z-.374,1.973,.085,.425,C(0xc0b483),3);
     const lane=Math.floor((x-from)/2.1);
     if(lane%3===1||abs(x+2.25)<1.66)continue;
     rail(b,(t,h)=>P(x+2.1*t,y+h,z-.796),1);
   }
   for(let x of [-23,-10.4,5.72,17.04]){
    if(!k&&x===-23)continue;
    const sign=z-1.182;
    b.beam(P(x,y,sign),P(x,y+2.92,sign),.051,.051,steel,24,7);
    box(x,y+2.43,sign,.811,.773,.091,alloy,3);
    graphic(b,P(x-.389,y+2.064,sign-.065),P(x+.389,y+2.064,sign-.065),P(x+.389,y+2.797,sign-.065),P(x-.389,y+2.797,sign-.065),1824,312,224,200);
   }
   if(!k){
    for(let x of [-22.3,-11.9,6.72,17.2])column(b,x,0,155.6,deck-.91,.87,true,.76);
    for(let x of [-16,-4.1,11.85])box(x,deck-1.018,154,.114,.074,9.32,lamp,7);
   }
   // Buff tactile strips guide passengers to the boarding edge.
   for(let s of [-1,1])box(-2.4,y+.033,z-1.45+s*.095,k?44.7:38.12,.028,.045,C(0xd5bf79),3);
 }
 b.flush();
 // Small planted berms and a service crossing at the back of the island.
 const garden=(u,v)=>max(-.24,(v-163)*.112-.38);
 for(let x=-17;x<7;x+=3.2){
   const a=garden(x,216),d=garden(x+3.2,216);
   b.beam(P(x,a,216),P(x,a+1,216),.05,.051,alloy,3);
   b.beam(P(x,a+1,216),P(x+3.2,d+1,216),.041,.041,steel,24,5);
 }
 for(const [x,z] of [[-17,186],[-4.8,198],[15,189],[3.91,221],[-26,215]]){
   const h=garden(x,z);
   b.beam(P(x,h-.3,z),P(x,h+6.3,z),.09,.058,alloy,3);
   b.beam(P(x,h+6.3,z),P(x,h+6.56,z),.25,.118,paint,7);
 }
 b.flush();
 part(b,682,()=>{for(const vehicle of coaches)coach(b,vehicle)});
}
