// Small groups in the public plaza, modelled in local metres. The centre lane is free.
import {C,scale} from './shapes.js';
import {random} from './data.js';
const {cos,sin,PI}=Math;
export function plaza(b,P,custom){
 const f=random(713042);
 function traveller(x,z,size,yaw,coat,hat,pack,weight,walk){
   const cs=cos(yaw),sn=sin(yaw);
   const w=size*weight;
   const at=(u,h,d)=>P(x+u*w*cs+d*size*sn,h*size-.039,z+d*size*cs-u*w*sn);
   const jacket=C(coat),jeans=C(f()<.54?0x202734:0x384553);
   const hair=C(0x221c19),skin=C(0xbb805b),shoes=C(f()<.38?0xe2dfd9:0x232528);
   const back=C(pack||coat);
   const limb=(u,v,r,t,c)=>b.beam(at(...u),at(...v),r*w,t*w,c,1,7);
   const layer=(u,y,d,rx,rz)=>({u,y,d,rx,rz});
   const rings=(rows,col,segs=9)=>{
    if(b.fast)segs=Math.min(segs,5);
    let last;
    for(const row of rows){
     let arr=[];
     for(let j=0;j<segs;j++){
       let a=2*PI*j/segs;
       const p=at(row.u+row.rx*cos(a),row.y,row.d+row.rz*sin(a));
       arr.push([p,scale(col,.688+.206*cos(a-.56)+.132*row.y)])
     }
     if(last)for(let j=0;j<segs;j++){
       const k=(j+1)%segs;
       b.quad(last[j][0],last[k][0],arr[k][0],arr[j][0],last[j][1],1,last[k][1],arr[k][1],arr[j][1])
     }
     last=arr;
    }
   };
   function round(u,y,d,rx,ry,rz,color,n=4){
     if(b.fast){if(rx<.093)return;n=2}
     const profile=[];
     for(let k=0;k<=n;k++){
       let t=(k/n-.5)*PI;
       profile.push(layer(u,y+ry*sin(t),d,rx*cos(t),rz*cos(t)));
     }
     rings(profile,color,8);
   }
   // Contact shadow on the paving.
   const center=at(.01,.009,0);
   for(let i=0;i<12;i++){
    let a=PI*i/6,l=PI*(i+1)/6;
    const base=C(0x313438),edge=C(z< -8?0x787b7c:0x414343);
    b.tri(center,at(.289*cos(a),.009,.46*sin(a)),at(.289*cos(l),.009,.46*sin(l)),base,1,edge,edge);
   }
   const stride=walk*(.147+f()*.172);
   for(let i of [-1,1]){
     let step=i*stride;
     let hip=[i*.097,.878,-.059],knee=[i*.106,.511,step*.46+.082],ankle=[i*.122,.113,step];
     limb(hip,knee,.102,.085,jeans);
     limb(knee,ankle,.085,.062,jeans);
     round(...knee,.084,.087,.084,jeans,3);
     round(i*.119,.07,step+.049,.077,.072,.151,shoes,4);
     limb([i*.121,.04,step-.054],[i*.121,.046,step+.17],.028,.035,C(0xd3cecb));
   }
   rings([layer(0,.807,-.033,.192,.154),layer(0,.88,-.034,.214,.155),layer(0,1.046,.001,.19,.142),layer(0,1.318,.032,.229,.143),layer(0,1.42,.049,.188,.124),layer(0,1.468,.043,.096,.09)],jacket);
   if(pack){
    round(0,1.143,-.16,.212,.294,.135,back,6);
    round(0,1.082,-.265,.166,.181,.056,scale(back,.82),4);
    for(let i of [-1,1]){
     limb([i*.14,1.36,-.151],[i*.128,1.439,.039],.027,.03,scale(back,.48));
     limb([i*.126,1.44,.036],[i*.15,1.154,.145],.026,.024,scale(back,.57));
    }
   }
   for(let i of [-1,1]){
     const sh=[i*.197,1.325,.029],ell=[i*.263,1.106,-.057-i*stride*.38],hand=[i*.235,.885,.093-i*stride*.73];
     round(...sh,.085,.092,.084,jacket,4);
     limb(sh,ell,.087,.076,jacket);
     round(...ell,.074,.074,.079,jacket,4);limb(ell,hand,.074,.055,jacket);
     round(hand[0],hand[1]-.043,hand[2]+.017,.044,.078,.054,skin,3)
   }
   limb([0,1.39,.046],[0,1.56,.062],.078,.076,skin);
   round(0,1.575,.067,.102,.145,.116,skin,5);
   round(0,1.615,.03,.112,.136,.116,hair,5);
   round(0,1.402,-.058,.156,.093,.161,scale(jacket,.77));
   if(hat){
    round(0,1.685,.056,.132,.094,.137,C(hat),5);
    round(0,1.656,.097,.158,.021,.201,C(hat),3)
   }
 }
 if(custom){for(let person of custom)traveller(...person);b.flush();return}
 const people=[
  [-8.34,-13.5,.99,.275,0x263443,0xdcdac8,0x36556c,1.01,1],
  [-9.49,-11.36,.92,.19,0x316781,0xc18d42,0x8abd47,.91,-.74],
  [-10.32,-12.1,.676,.34,0xbd2132,0xd62828,null,.96,.812],
  [-6.121,-10.77,1.037,.027,0x45505e,null,0x222d30,.93,.83],
  [-6.866,-10.86,.95,.35,0xe2c1a2,0x782935,0xa44833,1.03,-.64],
  [-11.004,-8.17,.917,.24,0xe3d1ba,null,0x432821,1,.22],
  [-12.472,-7.33,1.096,-.08,0x416856,0x2a302f,0x263248,1.15,.81],
  [-5.034,-1.221,.954,-.39,0x953541,0xe6e1c2,0x9c6638,.946,.67],
  [-4.1,.14,1,-.646,0x202437,null,0x636865,1.19,-.59],
  [-14.5,-4.33,1.05,.23,0xaba698,null,0x4f4f5b,1.04,.55],
  [-15.52,-3.71,.94,.46,0x4c7293,0x2e4d55,null,1.11,-.44],
  [-19.14,-2.4,.96,.55,0xcc622a,null,0x374861,1.11,.18]
 ];
 people.forEach(v=>traveller(...v));
 const palette=[0xc2ad8d,0x364258,0x91917d,0x31577a,0x605a6b,0x212339,0xbd3139,0x765048,0x66928a];
 for(let j=0;j<24;j++){
  let x=-8.69-3.22*(j%4);
  if(j===3||j===13)x=2.58;
  traveller(x,10.5+1.93*Math.floor(j/4)+f()*.36,.89+f()*.17,(f()-.5)*.84,palette[j%9],j%4===2?0xddddcd:null,j%3===0?0x394042:null,.83+.29*f(),f()-.5)
 }
 b.flush()
}

// Mid-distance queues use short radial profiles, with a contrasting shoulder
// yoke, separate boots, hats and packs. Place bodies on either floor datum.
export function queuePeople(b,P,people,seed){
 const r=random(seed);
 const palette=[0x292d41,0xc18d38,0xd84127,0x6b6559,0x20232c,0x476071,0x376486,0x68765e,0x933432,0xdfd7c3,0x242f34,0x1d3d49,0x241e29,0x732844,0x3a4345,0xc19874];
 for(let [x,y,z,turn] of people){
   let sz=.856+r()*.232;
   if(r()<.06)sz*=.74;
   const coat=C(palette[Math.floor(r()*palette.length)]),cap=r(),cs=cos(turn),sn=sin(turn);
   const body=sz*(.82+r()*.286);
   const pt=(u,h,d)=>P(x+u*body*cs+d*sz*sn,y+h*sz,z+d*sz*cs-u*body*sn);
   function profile(rows,c,n=6){
     let prev;
     for(let [h,w,d,off,brite] of rows){
       let here=[];
       for(let i=0;i<n;i++){
        let a=i*2*PI/n;here.push([pt(w*cos(a),h,off+d*sin(a)),scale(c,(.83+.187*cos(a-.47))*brite)]);
       }
       if(prev)for(let i=0;i<n;i++){
         let j=(i+1)%n;
         b.quad(prev[i][0],prev[j][0],here[j][0],here[i][0],prev[i][1],1,prev[j][1],here[j][1],here[i][1]);
       }
       prev=here;
     }
   }
   const jeans=C(r()<.63?0x242935:0x38414d);
   const shift=(r()-.5)*.18,hat=cap<.29?C(cap<.152?0xe9d6b7:0xc62f26):C(0x281f1c);
   const hasPack=r()<.45,pcol=C(r()<.68?0x2d3236:0x7b5738);
   const n=b.fast?4:6;
   for(let s of [-1,1]){
     b.beam(pt(.127*s,.023,s*shift),pt(.106*s,.88,-.026),.074*body,.102*body,jeans,1,n);
     if(!b.fast)b.beam(pt(.128*s,.067,s*shift-.04),pt(.13*s,.061,s*shift+.172),.092*body,.068*body,cap>.56?C(0xc9c7c1):C(0x17191f),1,5);
     b.beam(pt(.265*s,.92,.078+shift*s),pt(.198*s,1.38,0),.062*body,.1*body,coat,1,n);
   }
   profile([[.8,.23,.162,-.029,.75],[1.37,.251,.186,.02,1],[1.493,.103,.083,.051,1.13]],coat,n);
   const skin=C(0xc88d65);
   if(!b.fast){
     b.beam(pt(0,1.46,.089),pt(0,1.641,.094),sz*.081,sz*.126,skin,1,7);
     if(hasPack)profile([[.914,.148,.07,-.193,.79],[1.296,.193,.112,-.169,1.27],[1.362,.124,.035,-.187,1.25]],pcol,5);
     const root=pt(0,.018,0);
     for(let i=0;i<7;i++){
       const at=i=>pt(.31*cos(2*PI*i/7),.017,.378*sin(2*PI*i/7));
       b.tri(root,at(i),at(i+1),C(0x252825),1,C(0x60605c),C(0x60605c));
     }
   }
   profile([[1.469,.088,.092,-.007,.71],[1.636,.133,.143,.028,.991],[1.727,.072,.08,.043,1.17],[1.744,.004,.005,.05,1.2]],hat,n);
 }
 b.flush();
}
