// The visitor service wing is a pair of changing-radius shells, linked by
// a sweeping roof ridge. Both courtyards stay open through the full height.
import {C,scale} from './shapes.js';
import {sitePoint as P,deck} from './station.js';
import {rimBand,disc,steel,alloy,bronze,lamp} from './fittings.js';
import {smooth,lerp} from './data.js';
const {PI,cos,sin,sqrt,max,pow}=Math;
const slate=C(0x697982),soffit=C(0x3d271c),dark=C(0x313c44),pane=C(0x34484a),wood=C(0x8f5735),glass=C(0xb7d3df);
const turn=2*PI;
function rotunda(b){
 const n=b.fast?64:121;
 const at=(a,r,h=0)=>{
   const radius=1+.064*cos(a*3+.48);
   const x=-45.3+r*(17.54*radius*cos(a)-2.8*sin(a));
   const z=-8.9+r*22.04*radius*sin(a);
   let y=7.59+10.87*pow(1-r,.81)+3.86*(1-r*.39)*sin(a+.4)+2.25*cos(2*a-.71)*(1-r);
   y+=.536*smooth(.82,.69,r);
   return P(x,y+h,z);
 };
 const base=(a,r,h)=>{const p=at(a,r);p.y=P(0,h,0).y;return p};
 for(let i=0;i<n;i++){
   const a=turn*i/n,d=turn*(i+1)/n;
   const ring=[.229,.266,.33,.411,.49,.583,.675,.696,.747,.819,.902,1];
   for(let j=0;j<ring.length-1;j++){
     const r=ring[j],s=ring[j+1],sun=j===7&&sin(a+.71)<.67;
     const col=sun?glass:scale(slate,.997+.153*cos(a-.76)-.16*r);
     b.quad(at(a,r),at(d,r),at(d,s),at(a,s),col,sun?19:20);
     b.quad(at(a,r,-.498),at(d,r,-.498),at(d,s,-.498),at(a,s,-.498),soffit,2);
     if(j===7&&!b.fast)b.beam(at(a,r,.04),at(a,s,.04),.045,.047,steel,3,4);
   }
   for(let r of [.229,.673,1]){
     b.quad(at(a,r),at(d,r),at(d,r,-.584),at(a,r,-.584),dark,3);
     b.beam(at(a,r,.017),at(d,r,.017),.076,.076,steel,3,5);
   }
   const r=.935;
   b.quad(at(a,r,-.49),at(d,r,-.49),base(d,r,-.34),base(a,r,-.34),pane,19);
   b.quad(at(a,.237,-.49),at(d,.237,-.49),base(d,.237,-.3),base(a,.237,-.3),wood,2);
   b.quad(base(a,r,3.12),base(d,r,3.12),base(d,r+.004,3.723),base(a,r+.004,3.723),wood,2);
   if(i%2===0)b.beam(at(a,r,-.41),base(a,r,-.21),.128,.137,bronze,2,5);
   if(!b.fast)b.beam(at(a,.949,-.74),at(d,.949,-.74),.054,.05,lamp,7,4);
 }
 // Stepped foundation and the concentric parapet around the open light well.
 for(let k=0;k<4;k++){
   let r=.936+.027*k,h=.841-k*.24;
   rimBand(b,(a,s)=>base(a,s,h),r,r+.027,steel,3,n);
   rimBand(b,(a,y)=>base(a,r+.027,y),h-.266,h,dark,3,n);
 }
 disc(b,(u,v)=>P(-45.3+u,.073,-8.9+1.24*v),4.32,C(0x3b4f34),5,36);
 b.flush();
}
function tearDrop(b){
 const center=v=>-40.68+4.16*sin((v-4)*.054)+1.31*cos(v*.081);
 const radius=v=>.11+17.08*sqrt(max(0,1-((v-65)/62)**2))*(.954+.075*cos(v*.081));
 const hole=v=>v<27||v>96?0:6.1*sqrt(max(0,1-((v-61.5)/34.5)**2))*(1.25-.67*(v-27)/69);
 const h=(v,r)=>8.8+3.41*(1-r*r)+.91*cos(v*.078)+.49*sin(v*.175+r*3)+1.85*(1-smooth(5,64,v));
 const at=(v,side,r,dh=0)=>{
   const x=lerp(hole(v),radius(v),r);
   return P(center(v)+x*side,h(v,x/radius(v))+dh,v);
 };
 const base=(v,side,r,y)=>{let p=at(v,side,r);p.y=P(0,y,0).y;return p};
 const inc=b.fast?2:1;
 const portions=[0,.135,.275,.408,.521,.645,.782,.888,1];
 for(let i=3;i<127;i+=inc){
    const a=i,d=i+inc;
    for(let s of [-1,1]){
      for(let j=0;j<portions.length-1;j++){
        const r=portions[j],t=portions[j+1],sky=s===1&&i>=20&&i<113&&j===5;
        const c=sky?C(0xd5e7f2):scale(slate,.98+.065*sin(i*.122)+.097*s*t);
        b.quad(at(a,s,r),at(a,s,t),at(d,s,t),at(d,s,r),c,sky?19:20);
        b.quad(at(a,s,r,-.58),at(a,s,t,-.58),at(d,s,t,-.58),at(d,s,r,-.58),soffit,2);
        if(sky&&!b.fast){
          b.beam(at(a,s,r,.042),at(a,s,t,.042),.066,.071,steel,3,4);
          b.beam(at(a,s,r,.037),at(d,s,r,.037),.088,.088,alloy,3,4);
        }
      }
      for(let r of [0,1]){
        if(!r&&!(d>=27&&a<=96))continue;
        b.quad(at(a,s,r),at(d,s,r),at(d,s,r,-.7),at(a,s,r,-.7),dark,3);
        b.beam(at(a,s,r,.068),at(d,s,r,.068),.079,.079,steel,3,5);
        const inset=r?.909:.074;
        const tint=s===1&&sin(i*.124)>.643?wood:pane;
        b.quad(at(a,s,inset,-.52),at(d,s,inset,-.52),base(d,s,inset,-.32),base(a,s,inset,-.32),tint,tint===wood?2:19);
        if(i%3===0)b.beam(at(a,s,inset,-.539),base(a,s,inset,0),.153,.147,bronze,2,5);
        if(r){
         b.beam(at(a,s,.962,-.793),at(d,s,.962,-.793),.058,.058,lamp,7,5);
         b.quad(base(a,s,.932,deck+.087),base(d,s,.932,deck+.087),base(d,s,.932,deck+.29),base(a,s,.932,deck+.29),bronze,2);
        }
      }
    }
 }
 // Reflecting courtyard glazing and planting on the inside of the leaf.
 for(let v=28;v<95;v++){
   b.quad(base(v,-1,.062,deck-.38),base(v,1,.062,deck-.38),base(v+1,1,.062,deck-.38),base(v+1,-1,.062,deck-.38),C(0x31502e),5);
 }
 b.flush();
}
export function pavilion(b){rotunda(b);tearDrop(b)}
