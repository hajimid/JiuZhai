import {C,scale} from './shapes.js';
import {sitePoint as P,onRoad} from './station.js';
import {boxAt,graphic,disc,rimBand} from './fittings.js';
const {sin,cos,PI}=Math;
const seal=C(0x10161a),trim=C(0x222c2e),alloy=C(0xb0b5b3),silver=C(0xd9e1df),tire=C(0x14161a);
const graphite=C(0x394348),red=C(0xec4126),amber=C(0xffad38),white=C(0xfff6dc);
export function coach(b,vehicle){
 const {level,m,type,pose,id}=vehicle;
 const [x,y,z,a]=pose,cs=cos(a),sn=sin(a);
 const slope=(onRoad(level,m+2)[1]-onRoad(level,m-2)[1])/4;
 const right=(u,h,v)=>P(x+u*cs-v*sn,y+h+slope*u,z+v*cs+u*sn);
 const box=boxAt(b,right);
 const w=type?1.123:1.274,L=type?4.39:5.88,H=type?2.94:3.199;
 const paint=C(type?0xcabdad:id%3?0x5ebf33:0x54b931);
 const roof=type?C(0xede9e0):C(0x8cdb56);
 const skirt=type?C(0x82776e):C(0x39892b);
 const glass=C(0x122324),rim=C(0x2a3632),waist=type?1.29:1.229;
 const door=type?[L-.94]:[.49,L-.918];
 const axes=[-L*.532,L*.556];
 // Contact and cast shadow follow the slope of the bay, including parked rows.
 const shadow=(u,v,h=.016)=>right(u,h,v);
 const len=L+.79,d=w+.57;
 const c0=C(0x242826),c1=C(0x595c5e),c2=C(0x727679);
 b.quad(shadow(-L,-w),shadow(L,-w),shadow(L,w),shadow(-L,w),c0,1);
 for(let s of [-1,1]){
   b.quad(shadow(-L,s*w),shadow(L,s*w),shadow(len,s*d),shadow(-len,s*d),c0,1,c0,c2,c2);
   b.quad(shadow(s*L,-w),shadow(s*L,w),shadow(s*len,d),shadow(s*len,-d),c0,1,c0,c1,c1);
 }
 // Rounded belt profiles, gently raked windscreen and a slightly crowned roof.
 const ring=(h,rx,rz,round=.223)=>{
   let pts=[];
   for(let i=0;i<4;i++){
     let u=i<2?1:-1,v=i===0||i===3?-1:1;
     for(let j=0;j<=3;j++){
       const t=(i-1)*PI*.5+j*PI/6;
       pts.push(right(u*(rx-round)+round*cos(t),h,v*(rz-round)+round*sin(t)));
     }
   }
   return pts;
 };
 let last;
 const profile=(h,lateral,along,c,k=3,r=.237)=>{
   const pts=ring(h,L+along,w+lateral,r);
   if(last)for(let j=0;j<pts.length;j++){
      let n=(j+1)%pts.length;
      const tone=scale(c,.898+.095*cos(.393*j+.461)+.061*sin(.393*j));
      b.quad(last[j],last[n],pts[n],pts[j],tone,k);
   }
   last=pts;
 };
 profile(.265,-.078,-.13,seal);
 profile(.352,-.015,-.032,seal);profile(.627,0,0,skirt);
 profile(waist,0,0,paint);profile(waist+.115,0,0,seal);
 profile(H-.376,0,-.036,glass,23);
 profile(H-.226,0,-.058,seal);profile(H-.125,-.046,-.083,paint);
 profile(H,-.174,-.184,roof);
 for(let i=0;i<last.length;i++)b.tri(last[i],last[(i+1)%last.length],right(0,H+.048,0),roof,3);
 // Dark windscreen, two-piece rear pane, bus route LED, plates and lamps.
 for(let s of [-1,1]){
   const panel=(l,r,y1,y2,c,k,off=.024)=>{
     const at=(v,h)=>right(s*(L+off-.033*(h-waist)),h,v);
     b.quad(at(l,y1),at(r,y1),at(r,y2),at(l,y2),c,k);
   };
   panel(.19-w,w-.19,.98,H-.267,seal,1,.033);
   panel(.224-w,w-.224,1.168,H-.399,C(s===1?0x173037:0x172226),23,.059);
   panel(-.302,.302,.441,.586,C(0xebbd37),3,.023);
   panel(-.73,.73,.748,.89,trim,3,.03);
   for(let side of [-1,1]){
     const v=side*(w-.392);
     panel(v-.152,v+.152,.606,.892,seal,3,.035);
     panel(v-.124,v+.124,.713,.831,s===1?white:red,7,.048);
     panel(v-.123,v+.123,.634,.687,s===1?amber:red,7,.048);
   }
   if(s===1){
     const led=(v,h)=>right(L+.028,h,v);
     graphic(b,led(-.808,H-.782),led(.808,H-.782),led(.808,H-.319),led(-.808,H-.319),1360,208,340,102,1.19);
     if(!b.fast)for(let j of [-.71,.235])b.beam(led(j,1.208),led(j+.34,1.554),.016,.02,seal,1,4);
   }else{
    panel(-.72,.72,1.95,2.12,scale(skirt,.9),3,.069);
    if(!b.fast)for(let j=0;j<6;j++)panel(-.68,.68,1.158+j*.096,1.193+j*.096,trim,3,.089);
   }
 }
 for(let side of [-1,1]){
   const at=(u,h,off=.008)=>right(u,h,side*(w+off));
   const pane=(a,v,g,t,c,k=1,off)=>b.quad(at(a,g,off),at(v,g,off),at(v,t,off),at(a,t,off),c,k);
   // Continuous tinted ribbon, individually gasketed panes and narrow sliding vents.
   const n=type?6:8;
   const start=-L+.27,pitch=(2*L-.54)/n;
   for(let i=0;i<n;i++){
     const u=start+i*pitch;
     pane(u,u+.048,waist+.032,H-.283,seal);
     const top=scale(C(0x334750),.79+.094*((i+id)%4));
     b.quad(at(u+.068,waist+.142),at(u+pitch-.019,waist+.142),at(u+pitch-.019,H-.409),at(u+.068,H-.409),C(0x0d1617),23,glass,top,top);
     if(!b.fast){
      pane(u+.062,u+pitch-.02,H-.833,H-.801,trim,3,.017);
      pane(u+pitch*.46,u+pitch*.48,H-.802,H-.421,trim,3,.017);
      pane(u+.139,u+.183,waist+.26,H-.926,scale(alloy,.24),3,.016);
      pane(u+.32,u+.736,waist+.15,waist+.237,C(0x283f48),1,.016);
     }
   }
   pane(.21-L,L-.21,waist-.063,waist-.035,scale(paint,1.19),3,.018);
   pane(.24-L,L-.24,.354,.417,skirt,3,.021);
   if(!type){
    const a=-3.83,k=-.15;
    let x1=side<0?a:k,x2=side<0?k:a;
    graphic(b,at(x1,.66,.025),at(x2,.66,.025),at(x2,waist-.067,.025),at(x1,waist-.067,.025),0,312,1200,200,.985);
   }
   // One non-door panel on the lower return bend, between the front
   // wheel arch and the existing livery. Anchor it to the local body slope.
   if(id===19&&side===1){
     const left=2.535,right=.295,top=waist-.009,bottom=top-(left-right)*290/720;
     const face=(u,h)=>at(u,h,.032);
     b.flush();
     b.quad(face(left,bottom),face(right,bottom),face(right,top),face(left,top),
            [0,0,1],26,[1,0,1],[1,1,1],[0,1,1]);
     b.flush(true);
   }
   if(side<0){
    for(const x of door){
     pane(x-.57,x+.57,.285,H-.284,seal,1,.036);
     for(let l of [-1,1]){
       let left=x+l*.261-.209;
       pane(left,left+.414,.626,H-.389,glass,23,.05);
       pane(left,left+.414,.411,.572,trim,3,.046);
       pane(left+.06,left+.38,1.381,1.41,scale(alloy,.6),24,.062);
     }
     pane(x-.528,x+.528,.271,.322,alloy,3,.032);
    }
   }
   for(let end of [-1,1])pane(end*(L-.414)-.06,end*(L-.414)+.06,.56,.65,amber,7,.029);
   if(!b.fast){
    for(let j=0;j<9;j++)pane(-L+.36,-L+1.7,.624+j*.059,.648+j*.059,scale(skirt,.76),3,.04);
    b.beam(at(L-.34,H-.45),at(L+.152,H-.53,.33),.045,.051,seal,1,5);
    box(L+.135,H-.752,side*(w+.339),.18,.552,.206,trim);
    pane(L-.54,L-.32,waist-.169,waist-.051,white,3,.02);
   }
   for(let x of axes){
    // Wheels: open arches, tyres, steel wheel dish, central hub and lug nuts.
    const r=type?.433:.5,n=b.fast?9:18;
    const circle=off=>(u,v)=>at(x+u,r+v,off);
    disc(b,circle(.041),r*1.073,seal,1,n);
    rimBand(b,(a,s)=>at(x+s*cos(a),r+s*sin(a),.047),r*.994,r*1.064,skirt,3,n);
    disc(b,circle(.058),r,tire,1,n,seal);
    disc(b,circle(.065),r*.598,alloy,24,n,graphite);
    if(!b.fast){
     rimBand(b,(a,s)=>at(x+s*cos(a),r+s*sin(a),.074),r*.48,r*.554,silver,24,n);
     disc(b,circle(.079),.123,graphite,3,12,silver);
     for(let i=0;i<7;i++){
       const a=2*PI*i/7;
       disc(b,(u,v)=>at(x+u+.169*cos(a),r+v+.169*sin(a),.089),.032,seal,1,5);
     }
    }
   }
 }
 // Air handling unit, twin emergency hatches and cooling fans on the roof.
 box(-.625,H+.116,0,3.24,.213,1.432,roof,3);
 for(let x of [-L+.91,L-1.37])box(x,H+.083,0,.746,.129,.597,scale(alloy,1.09),3);
 for(let i=0;i<3;i++){
  const ax=-1.823+i*.599;
  disc(b,(u,v)=>right(ax+u,H+.227,v),.235,graphite,3,b.fast?7:14);
  if(!b.fast){
    disc(b,(u,v)=>right(ax+u,H+.233,v),.091,alloy,3,9);
    for(let j=-2;j<=2;j++)b.beam(right(ax+.064*j,H+.241,-.19),right(ax+.064*j,H+.241,.19),.009,.009,alloy,3,3);
  }
 }
 if(!b.fast)for(let i=0;i<9;i++)box(-.208+i*.108,H+.227,.02,.041,.024,.981,scale(skirt,.67),3);
 b.flush();
}

