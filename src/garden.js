import {CatmullRomCurve3,Vector3} from 'three';
import {C,scale} from './shapes.js';
import {random} from './data.js';
import {sitePoint as P,deck,wells} from './station.js';
import {disc,rimBand,part,steel,alloy,bronze} from './fittings.js';
import {plaza} from './visitors.js';
const {sin,cos,PI,abs}=Math;
const turn=2*PI;
function flowers(b,at,r,n,seed){
 const f=random(seed);
 const red=C(0x4a2418),earth=C(0x362824),leaf=C(0x416523),dark=C(0x182b19);
 const point=(a,l,h)=>at(l*cos(a),h,l*sin(a));
 const color=[0xd51445,0xdc3150,0xd31b2a,0x921234,0xf2a239,0xeac860,0xf34623];
 const edge=(a,h)=>point(a,r,h);
 rimBand(b,edge,-.05,.231,red,2,n);
 rimBand(b,(a,l)=>point(a,l,.239),r-.686,r,earth,1,n);
 rimBand(b,(a,h)=>point(a,r-.684,h),.012,.24,dark,2,n);
 for(let j=0;j<n;j++){
   const a=turn*j/n,A=turn*(j+1)/n;
   const u=scale(red,.71+.46*f());
   b.quad(point(a,r-.038,.017),point(A,r-.04,.017),point(A,r+.027,.279),point(a,r+.027,.279),u,2);
   if(!b.fast)b.beam(point(a,r+.038,.278),point(A,r+.038,.278),.023,.023,C(0xb25838),2,4);
 }
 if(!b.fast)for(let i=0;i<n;i++){
   const angle=(i+.5)*turn/n;
   const pot=(a,r0,h)=>at(r*cos(angle)+r0*cos(a),h,r*sin(angle)+r0*sin(a));
   const c=C(0x712f1f,.69+f()*.587);
   for(let j=0;j<9;j++){
     const a=turn*j/9,d=turn*(j+1)/9;
     const q=scale(c,.67+.362*cos(a+.61));
     b.quad(pot(a,.111,.004),pot(d,.111,.004),pot(d,.156,.289),pot(a,.156,.289),scale(q,.43),2,scale(q,.55),q,q);
     b.quad(pot(a,.169,.268),pot(d,.169,.268),pot(d,.173,.321),pot(a,.173,.321),scale(q,1.47),2);
   }
 }
 const count=n*(b.fast?5:18);
 for(let j=0;j<count;j++){
   let a=f()*turn,l=r-f()*.648,h=.328+f()*.192;
   let u=cos(a)*l,v=sin(a)*l;
   const at0=(x,y,z)=>at(u+x,y,v+z);
   const k=(b.fast?.163:.073)+.093*f();
   const c=C(color[Math.floor(f()*(l>r-.264?4:3))+(l>r-.264?0:4)],.77+.41*f());
   for(let i=0;i<3;i++){
     let w=a+i*turn/3;
     const p=at0(k*cos(w),h-.026,k*sin(w)),q=at0(k*cos(w+2.094),h-.026,k*sin(w+2.094));
     b.tri(at0(0,.21,0),p,q,dark,5,leaf,scale(leaf,.71+f()*.29));
     let t=.049*f()+k*.389;
     b.tri(at0(0,h+.069,0),at0(t*cos(w),h,t*sin(w)),at0(t*cos(w+2.094),h,t*sin(w+2.094)),scale(c,1.37),5,c,scale(c,.72));
   }
 }
}
function grove(b){
 const r=random(6203);
 for(const [x,z,h,rad] of wells){
    const point=(a,d,y)=>P(x+d*cos(a),y,z+d*sin(a));
    const n=b.fast?20:48;
    disc(b,(u,v)=>P(x+u,.16,z+v),rad,C(0x28251a),5,n,C(0x454626));
    rimBand(b,(a,y)=>point(a,rad,y),-.07,.325,C(0x646260),15,n);
    rimBand(b,(a,d)=>point(a,d,.335),rad-.273,rad+.049,C(0x9e9788),9,n);
    rimBand(b,(a,y)=>point(a,rad-.271,y),.131,.335,C(0x4a4933),3,n);
    // Tall ribbed trunks with separate leaders and rising silver branches.
    const root=(t,a)=>P(x+.173*sin(t*5.2)+a*.89*t,h*t,z-.247*sin(t*4.7)+.796*a*t);
    for(let i=0;i<12;i++){
      const t=i/12;
      const k=.303*(1-t*.967);
      const c=C(0x777268,.671+r()*.7);
      b.beam(root(t,0),root(t+1/12,0),k,k-.024,c,2,9);
      if(i>=2){
       const a=r()*turn,dx=cos(a),dz=sin(a),f=(1-t)*.219;
       const p=root(t+.219*(1-t),0);
       const tip=root(t+.87*(1-t),0);
       p.x+=dx*h*.032;p.z+=dz*h*.032;
       tip.x+=dx*h*.091;tip.z+=dz*h*.091;
       b.beam(root(t,0),p,f,.673*f,c,2,6);
       b.beam(p,tip,.673*f,.011,c,2,5);
      }
    }
    if(!b.fast){
     for(let i=0;i<9;i++){
       let angle=i*turn/9;
       for(let j=0;j<5;j++){
        const t=j/12,k=.298*(1-t*.965);
        const p=root(t,0),q=root(t+.071+r()*.046,0);
        p.x+=cos(angle)*k;p.z+=sin(angle)*k;
        q.x+=cos(angle)*(k-.033);q.z+=sin(angle)*(k-.033);
        b.beam(p,q,.021+r()*.018,.004,C(i%3===0?0x373b36:0xb5ae98),2,4);
       }
     }
    }
 }
 b.flush();
}
export function garden(b){
 grove(b);
 const at=(u,h,v)=>P(-2.25+u,h,-35.75+v);
 const rim=(a,r,h)=>at(r*cos(a),h,r*sin(a));
 disc(b,(u,v)=>at(u,.059,v),5.513,C(0x354646),3,64,C(0x182c2b));
 rimBand(b,(a,h)=>rim(a,4.454,h),.016,.191,alloy,3,76);
 rimBand(b,(a,r)=>rim(a,r,.193),4.37,4.59,steel,24,76);
 disc(b,(u,v)=>at(u,.128,v),4.38,C(0x194748),25,60,C(0x183c42));
 flowers(b,at,5.369,108,153);
 // The glass "water" sculpture has a real thick, rolled cross-section.
 // The third coordinate sets the changing width of the ribbon.
 const knots=[[-2.82,.654,.016],[-2.24,.851,.079],[-1.512,1.029,.136],[-.78,.898,.196],[-.08,.585,.19],
 [.477,.47,.173],[1.061,.489,.162],[1.575,.759,.186],[1.937,1.212,.243],[1.955,1.693,.295],
 [1.672,2.025,.316],[1.204,2.114,.333],[.756,1.994,.37],[.431,1.694,.386],[.36,1.315,.352],[.575,1.039,.254],[.881,1.012,.091],[1.043,1.227,.002]];
 const curve=new CatmullRomCurve3(knots.map(a=>new Vector3(...a)),false,'centripetal');
 const n=b.fast?63:114;
 const layer=(v,a)=>{
    const pt=curve.getPoint(v),t=curve.getTangent(v);
    const u=cos(a)*pt.z;
    return at(pt.x-u*t.y,pt.y+u*t.x+.029,.23*sin(a)+.48*sin(v*PI*2.18));
 };
 const depth=b.fast?8:16;
 const color=(t,i)=>{
    const a=i*turn/depth,d=abs(cos(a)),edge=d**11;
    const g=.499+.288*sin(a*1.88+t*5.13)+.117*sin(t*15.);
    return [.002+edge*.119,.255+.417*g+.162*edge,.279+.414*g+.188*edge];
 };
 for(let j=0;j<n;j++){
    let a=j/n,d=(j+1)/n;
    for(let i=0;i<depth;i++){
     const r=i*turn/depth,q=(i+1)*turn/depth;
     b.quad(layer(a,r),layer(d,r),layer(d,q),layer(a,q),color(a,i),25,color(d,i),color(d,i+1),color(a,i+1));
    }
    b.beam(layer(a,PI),layer(d,PI),.018,.017,C(0x98e9d8),24,4);
    b.beam(layer(a,0),layer(d,0),.028,.028,C(0x075956),24,4);
 }
 for(let u of [.215,.586,.844])b.beam(at(u,.11,.31),at(u,.39,.306),.055,.049,alloy,3,5);
 b.flush();
 const plazaTree=(u,h,v)=>P(6.4+u,deck+h,65.86+v);
 disc(b,(x,z)=>plazaTree(x,.164,z),3.524,C(0x3c592b),5,48);
 rimBand(b,(a,h)=>plazaTree(3.69*cos(a),h,3.69*sin(a)),0,.342,C(0x545e59),3,48);
 rimBand(b,(a,r)=>plazaTree(r*cos(a),.351,r*sin(a)),3.338,3.697,bronze,2,48);
 part(b,224,()=>plaza(b,P,[
   [9.74,-21.86,.976,-.424,0x383a49,0xddceb7,0x29333b,1,.75],
   [10.49,-21.38,.89,-.37,0x9b2f30,0x442b26,0xc7b495,.921,.4],
   [-12.2,-25.8,1.019,.186,0x182a3b,null,0x663729,.968,.92],
   [-11.34,-24.9,.969,-.122,0xcdbea2,0xe4d8bf,0x302c2b,.916,.58]
 ]));
}
