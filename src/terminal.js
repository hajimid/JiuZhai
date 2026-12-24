import {sitePoint as P,deck,leftEdge,rightEdge,rampX,rampW,rampH,bayFront,bayBack,bayRoof} from './station.js';
import {C,scale} from './shapes.js';
import {steel,alloy,lamp,bronze,boxAt,rail,board,graphic,column,part,strip,rimBand,disc} from './fittings.js';
import {plaza,queuePeople} from './visitors.js';
import {random,smooth,lerp} from './data.js';
const {sin,cos,PI,exp,abs,min}=Math;
const bell=(x,r)=>exp(-x*x/(r*r));
const wood=C(0x865231),dark=C(0x47312b),fascia=C(0x354149),tile=C(0x5d686f),glass=C(0x253432);
const axis=-2.25,span=1.666,soffit=deck-.867;
function edge(v,side){return side<0?leftEdge(v):rightEdge(v)}
function terraces(b){
 // Wavy perimeter traced in metre steps. The ramp merges at the shoulder
 // at v=66. The underside is the ceiling of the lower waiting hall.
 const box=boxAt(b),f=random(23231);
 function slab(s,v,h=0){
   let x=lerp(leftEdge(v),rightEdge(v),s);
   return P(x,deck+h,v);
 }
 for(let v=37;v<149;v++){
   let z=Math.min(148.633,v+1);
   if(v===65)z=65.999;
   const n=b.fast?7:13;
   for(let j=0;j<n;j++){
     let s=j/n,t=(j+1)/n;
     const base=(v,u)=>{
       const shadow=.99-.161*smooth(125,138,v)-.247*bell(u-.04,.185);
       return C(0x969fa0,shadow+.039*cos(v*.17+u*9.1));
     };
     b.quad(slab(s,v),slab(t,v),slab(t,z),slab(s,z),base(v,s),17,base(v,t),base(z,t),base(z,s));
     const dim=.66+.13*cos(v*.69)+.1*cos(j*1.4);
     b.quad(slab(s,v,-.867),slab(t,v,-.867),slab(t,z,-.867),slab(s,z,-.867),scale(dark,dim+f()*.204),18);
   }
   for(let side of [-1,1]){
     const at=(k,h=0)=>P(edge(k,side),deck+h,k);
     b.quad(at(v),at(z),at(z,-.88),at(v,-.88),fascia,3);
     b.quad(at(v,-.084),at(z,-.084),at(z,-.215),at(v,-.215),steel,3);
     if(side>0&&v<66)continue;
     if(v>138)continue;
     if(side>0||v>120){
       const a=edge(v,side),d=edge(z,side);
       b.quad(P(a,.09,v),P(d,.09,z),P(d,soffit,z),P(a,soffit,v),C(0x1b3237),19);
       if(v%3===0)b.beam(P(a,0,v),P(a,soffit,v),.106,.111,alloy,3,5);
     }
   }
 }
 for(let s of [-1,1]){
   rail(b,(t,h)=>{const v=66+t*67;return P(edge(v,s)-s*.19,deck+h,v)},34,true);
   rail(b,(t,h)=>{const v=37+t*28.999;return P(edge(v,s)-s*.194,deck+h,v)},15,true);
 }
 // A continuous planter follows the scalloped edge opposite the visitor wing.
 for(let i=66;i<129;i++){
   const border=(t,u,h)=>P(rightEdge(i+t)+u,deck+h,i+t);
   const band=(a,b0,c,d,tint,k)=>b.quad(border(0,a,b0),border(0,c,d),border(1,c,d),border(1,a,b0),tint,k);
   band(0,.102,2.36,.102,C(0x3d5725),5);
   band(2.318,-1.03,2.318,.303,fascia,15);
   band(2.064,.341,2.398,.341,steel,3);
   band(2.062,.108,2.062,.341,bronze,2);
   band(0,-.92,2.298,-.92,dark,3);
   if(i===66||i===128){
      const at=i===66?0:1;
      b.quad(border(at,0,-.95),border(at,2.32,-.95),border(at,2.32,.313),border(at,0,.313),fascia,15);
   }
 }
 // A triangular strip of planting bridges the green roof and the open terrace.
 for(let u=-42;u<16;u++){
   let x1=min(u+1,rightEdge(37));
   if(u>=x1)continue;
   b.quad(P(u,deck,37),P(x1,deck,37),P(x1,deck-.83,37),P(u,deck-.83,37),fascia,3);
 }
 rail(b,(t,h)=>P(lerp(-25,rightEdge(37),t),deck+h,37.19),22,true);
 // Inlaid guide lights embedded in the cut stone above the hall.
 if(!b.fast)for(let i=0;i<14;i++)for(let j=0;j<16;j++){
    let z=38.5+j*5.97+sin(i*.81)*2.03,x=-24+i*3.384+1.52*sin(z*.17);
    if(x<leftEdge(z)+.9||x>rightEdge(z)-.9||z>129)continue;
    const a=(u,v)=>P(x+u,deck+.023,z+v);
    disc(b,a,.083,lamp,7,6,C(0xfff8cf));
 }
 // Shallow step lights and warm bronze sill below the planted edge.
 for(let i=0;i<14;i++){
    let s=39+i*6.87;
    box(rightEdge(s)-.287,deck+.155,s,.162,.135,.69,lamp,7);
 }
 b.flush();
}
function lowerHall(b){
 const box=boxAt(b);
 const f=random(427);
 // Flush stone runs from the open front through both banks of readers.
 for(let v=37;v<167;v+=2){
   const end=min(v+2,166.414);
   for(let u=-26;u<24;u+=2){
    const color=(x,z)=>{
      let l=.618+.21*bell(z-39,13)+.366*smooth(147,166,z);
      l+=.121*(1-bell(x+3,12))+.058*sin(x*.535+z*.099);
      return C(0x948776,l);
    };
    const at=(x,z)=>P(x,-.046,z);
    b.quad(at(u,v),at(u+2,v),at(u+2,end),at(u,end),color(u,v),22,color(u+2,v),color(u+2,end),color(u,end));
   }
 }
 for(let s of [-1,1]){
   const x=axis+6.665*s;
   for(let v=41;v<=141;v+=11){
     column(b,x,0,v,soffit,.961,true);
     column(b,axis+16.83*s,0,v,soffit,.835,true,.88);
   }
 }
 b.flush();
 // Walls with warm timber, window mullions, recessed counters and lit kick rails.
 for(let side of [-1,1]){
   const u=side>0?13.47:-20.93;
   for(let k=0;k<22;k++){
     const z=39.5+k*4.68;
     const window=k%8>2;
     box(u,2.86,z,.295,5.83,4.722,window?glass:C(0x865538),window?19:2);
     box(u,2.85,z-2.31,.49,5.73,.144,alloy,3);
     box(u-side*.193,.123,z,.186,.341,4.728,C(0x5c4731),3);
     box(u-side*.289,.292,z,.048,.035,4.707,lamp,7);
     if(!window){
       box(u-side*.178,2.105,z,.174,1.757,3.58,C(0x272d31),19);
       box(u-side*.532,1.13,z,.952,.14,3.856,C(0xb79969),2);
       box(u-side*.271,3.262,z,.212,.326,3.62,C(0xb57341),2);
     }
   }
 }
 b.flush();
 // Custom ceiling bays: arcs of light on walnut slats with a glowing three-
 // pointed junction and individual circular downlights. No floating light cards.
 for(let j=0;j<10;j++)for(let i=-1;i<=1;i++){
    const x=axis+i*11.22,z=43.2+j*11.12;
    const y=soffit-.134;
    if(i>0&&z<54)continue;
    const ceiling=(a,r,h=0)=>P(x+cos(a)*r,y+h,z+sin(a)*r*.887+.76*sin(a*2.));
    const steps=b.fast?22:45;
    for(let j=0;j<steps;j++){
      let a=2*PI*j/steps,d=2*PI*(j+1)/steps;
      const radius=a=>5.36+.496*sin(2*a);
      const w=a=>.065+.71*bell(sin(a-1.377),.268);
      const A=ceiling(a,radius(a)-w(a)),B=ceiling(d,radius(d)-w(d));
      const D=ceiling(a,radius(a)+.061),E=ceiling(d,radius(d)+.061);
      b.quad(A,B,E,D,lamp,7);
      if(!b.fast)b.quad(D,E,ceiling(d,radius(d)+.152,.031),ceiling(a,radius(a)+.152,.031),bronze,3);
    }
    if(!b.fast){
      for(let a=0;a<PI*2;a+=PI*.5){
        const p=ceiling(a+.48,2.77);
        disc(b,(u,v)=>p.clone().add(P(u,-.022,v).sub(P(0,0,0))),.088,lamp,7,6);
      }
      for(let s=-5;s<=5;s++){
        const at=(t,h)=>P(x+s*.974+.88*t,soffit-.05-.057*h,z+(t-.5)*11.14);
        strip(b,1,at,scale(wood,.676),2);
      }
    }
 }
 for(let z=41;z<150;z+=11){
   box(axis,soffit-.239,z,32.85,.149,.21,alloy,3);
   for(const x of [axis-6.7,axis+6.7])box(x,soffit-.128,z,.147,.152,11.1,C(0x483934),3);
 }
 b.flush();
 function header(z,y,row,ix,end,x=axis,w=27.6){
   box(x,y,z,w+.18,.98,.329,C(0x242b37),3);
   for(let s of [-1,1])box(x+s*.396*w,(soffit+y)*.5,z,.057,soffit-y,.081,alloy,3);
   board(b,x,y,z-.18,w,.864,row,ix,end);
 }
 header(52.66,3.755,0,0,6);header(78.75,3.64,2,0,2,axis,9.23);
 header(113.2,3.651,0,0,6);
 for(let x of [-15.6,11.1]){
  for(let i=0;i<4;i++){
    let v=64+i*14.25;
    box(x,1.27,v,1.53,2.54,.671,C(0x362c28),2);
    box(x,1.37,v-.363,1.38,2.18,.075,alloy,3);
    graphic(b,P(x-.567,.376,v-.421),P(x+.567,.376,v-.421),P(x+.567,2.29,v-.421),P(x-.567,2.29,v-.421),1622,312,200,200);
  }
 }
 b.flush();
}

// The second canopy stands beyond the open plaza. The crown clears the
// passenger concourse. Its arms curl into planted banks at the two ends.
function topGate(b){
 const box=boxAt(b);
 const at=(x,t,h=0)=>{
   let v=lerp(bayFront(x),bayBack(x),t);
   return P(x,bayRoof(x,v)+h,v);
 };
 const step=b.fast?2:1;
 for(let x=-35;x<32;x+=step){
   const next=min(32,x+step);
   for(let k=0;k<8;k++){
     let t=k*.125,u=(k+1)*.125;
     b.quad(at(x,t),at(next,t),at(next,u),at(x,u),scale(tile,1+.095*sin(x*.157)),20);
     b.quad(at(x,t,-.64),at(next,t,-.64),at(next,u,-.64),at(x,u,-.64),dark,18);
     if(k===0||k===7){
       let j=k===0?0:1;
       b.quad(at(x,j),at(next,j),at(next,j,-.774),at(x,j,-.774),fascia,3);
       b.beam(at(x,j,.018),at(next,j,.018),.068,.068,steel,3,5);
       b.beam(at(x,j,-.737),at(next,j,-.737),.046,.046,bronze,2,4);
     }
     if(x===-35||next===32){
       const a=x===-35?-35:32;
       b.quad(at(a,u),at(a,t),at(a,t,-.791),at(a,u,-.791),fascia,3);
     }
     if(!b.fast&&x%2===0){
       const dx=k%2===0?1.34:-1.34;
       b.beam(at(x,t,-.693),at(x+dx,u,-.693),.108,.11,wood,2,4);
       b.beam(at(x,t,-.698),at(x-dx,u,-.698),.104,.104,wood,2,4);
     }
   }
 }
 for(const u of [-26.2,-17.45,13.1,23.4]){
   for(const v of [129.06,139.69]){
      const h=bayRoof(u,v);
      column(b,u,deck,v,h-.64,1.17,false,.83,bayRoof);
   }
 }
 // Soft bands of light on the underside and a continuous blue ticket sign.
 for(let i=-2;i<=2;i++){
   let x=axis+i*9.66;
   const band=(a,r)=>{
    let u=x+cos(a)*r,v=133.14+sin(a)*r+.49*sin(a*2.);
    return P(u,bayRoof(u,v)-.958,v);
   };
   rimBand(b,band,4.183,4.305,lamp,7,b.fast?20:40);
 }
 box(axis,deck+3.828,130.14,29.8,.952,.48,alloy,3);
 board(b,axis,deck+3.817,129.874,29.62,.829,1);
 for(let x of [-15.42,-7.1,3.13,10.92]){
   const y=bayRoof(x,130.14)-.75;
   b.beam(P(x,deck+4.042,130.14),P(x,y,130.14),.051,.051,steel,24,5);
 }
 b.flush();
}
function ticketLanes(b,k){
 const box=boxAt(b),base=k?deck:-.046,randomize=random(3621+k*71121);
 const end=k?137.82:146.5,start=k?91.47:82.1;
 const people=[],detailed=[];
 const mat=C(0x79382c),hand=C(0xb7b2a1);
 const panel=C(0x63443a),caseColor=C(0x939ba0);
 const light=C(0x57efa1);
 // Alternating wide bays line up with the tree columns. Reserve a clear camera
 // path down the middle of both halls and keep the scanner wings to each side.
 for(let i=-8;i<8;i++){
    const x=axis+span*(i+.5);
    const a=start+3.4*cos(i*.72)+(k?2.7*sin(i*.68):0.);
    const z=end;
    const less=b.fast;
    const railP=(h,v,dx=0)=>P(x+dx,base+h,v);
    const n=less?6:13;
    for(let j=0;j<n;j++){
       let v=lerp(a,end-1.9,j/n),w=lerp(a,end-1.9,(j+1)/n);
       b.beam(railP(.017,v),railP(1.009,v),.038,.039,steel,24,5);
       b.beam(railP(.964,v),railP(.964,w),.044,.044,hand,24,6);
       if(j%5===4)continue;
       b.quad(railP(.142,v+.103),railP(.142,w-.103),railP(.841,w-.103),railP(.841,v+.103),k?alloy:panel,k?3:2);
       if(!less){
        b.beam(railP(.169,v),railP(.169,w),.031,.03,steel,24,4);
        b.beam(railP(.803,v),railP(.803,w),.028,.029,hand,24,4);
        for(let l=1;l<=4;l++){
          const d=lerp(v,w,l/5);
          b.quad(railP(.169,d,-.028),railP(.169,d+.054,-.028),railP(.806,d+.054,-.028),railP(.806,d,-.028),k?steel:bronze,24);
          b.quad(railP(.169,d,.028),railP(.169,d+.054,.028),railP(.806,d+.054,.028),railP(.806,d,.028),k?steel:bronze,24);
        }
       }
    }
    if(!k&&i<7){
     const tint=i===-1?C(0xa1604b):mat;
     b.quad(railP(.014,a,.17),railP(.014,a,span-.17),railP(.014,z,span-.17),railP(.014,z,.17),tint,22);
    }
    box(x,base+.538,z,.317,1.16,2.347,caseColor,24);
    box(x,base+1.123,z,.328,.074,2.393,C(0x183037),19);
    box(x,base+.568,z-1.182,.287,.896,.061,C(0x112632),3);
    box(x,base+1.383,z-.394,.083,.719,.075,alloy,3);
    box(x,base+1.604,z-.437,.371,.381,.185,alloy,3);
    graphic(b,railP(1.431,z-.538,-.159),railP(1.431,z-.538,.159),railP(1.773,z-.538,.159),railP(1.773,z-.538,-.159),1622,312,200,200);
    if(!less){
     for(let i=0;i<4;i++){
       let h=.382+i*.149;
       for(let s of [-1,1])b.beam(railP(h,z-1.218,.087*s),railP(h+.089,z-1.219),.016,.017,light,7,4);
     }
     box(x,base+1.178,z-.858,.17,.031,.192,light,7);
     box(x,base+.913,z+1.214,.265,.132,.066,C(0xe45636),7);
    }
    if(i<7){
     const center=x+.5*span;
     const y=base+2.81;
     box(center,y,z+.933,1.234,.524,.15,C(0x19202a),1);
     graphic(b,P(center-.571,y-.238,z+.837),P(center+.571,y-.238,z+.837),P(center+.571,y+.237,z+.837),P(center-.571,y+.237,z+.837),1200,312,420,200,1.128);
     b.beam(P(center,y+.26,z+.933),P(center,k?bayRoof(center,z)-.764:soffit,z+.933),.031,.031,alloy,3,5);
    }
    if(i===-1||i>=7)continue;
    const amount=(k?17:9)+Math.floor(randomize()*7);
    for(let j=0;j<amount;j++){
      const v=end-2.91-j*1.553-1.91*randomize()-.3*sin(i+j);
      const x0=x+.84+(randomize()-.5)*.53;
      // Skip column bases and keep clusters separated.
      if(abs(abs(x0-axis)-6.665)<1.14&&!k&&abs((v-41+5.5)%11-5.5)<1.25)continue;
      if(people.some(q=>abs(q[2]-v)<.698&&abs(q[0]-x0)<.731))continue;
      people.push([x0,base,v,(randomize()-.5)*1.15]);
    }
 }
 for(let i=0;i<(k?96:66);i++){
    const x=axis+(randomize()-.5)*27.13;
    let z=start+3.4+randomize()*(k?25:43);
    if(abs(x-axis)<1.56||abs(abs(x-axis)-6.665)<1.12)continue;
    const lane=Math.round((x-axis)/span);
    const u=axis+span*lane+(randomize()-.5)*.424;
    if(abs(u-axis)<1.063||abs(u-axis)>12.3)continue;
    if(people.some(p=>abs(p[0]-u)<.88&&abs(p[2]-z)<1.322))continue;
    people.push([u,base,z,(randomize()-.5)*1.2]);
 }
 const colors=[0xe7d3b1,0x1a3e58,0x224331,0xe24131,0xccc8ba,0x247486,0x315ba1,0x20314b,0x964129,0x1d282e];
 for(let i=0;i<17;i++){
   let u=axis+(i%2===0?-1:1)*(2.64+randomize()*9.141);
   let v=start-6.5-randomize()*17.6;
   if(!k&&abs(abs(u-axis)-6.665)<1.29)u+=1.66;
   if(abs(u-axis)<1.21||detailed.some(p=>abs(p[0]-u)<.98&&abs(p[1]-v)<1.42))continue;
   detailed.push([u,v,.896+randomize()*.21,randomize()-.51,colors[i%10],i%4===2?0xcfc8b3:null,i%3?0x2e334a:null,1,randomize()]);
 }
 b.flush();
 part(b,285,()=>{
   queuePeople(b,P,people,k?724:913);
   plaza(b,(u,y,v)=>P(u,base+y+.041,v),detailed);
 });
}
export function terminal(b){
 terraces(b);
 b.storey=1;
 lowerHall(b);
 part(b,480,()=>ticketLanes(b,0));
 b.storey=2;
 topGate(b);
 part(b,480,()=>ticketLanes(b,1));
 b.storey=0;
}
