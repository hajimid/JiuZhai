import {signMesh} from './sign.js';
import {plaza} from './visitors.js';
// Goukou visitor complex. Local coordinates are right, up and depth from the visitor plaza.
import {C,scale,V} from './shapes.js';
import {characters} from './lettering.js';
import {lerp,smooth,random,clamp} from './data.js';
import {sitePoint as P,deck,rim,archDepth,courtyard,height,deskFront,deskY,rampX,rampH,rampW,rightEdge} from './station.js';
import {boxAt,rail,board,part} from './fittings.js';
import {pavilion} from './pavilion.js';
import {terminal} from './terminal.js';
import {dispatch} from './dispatch.js';
import {garden} from './garden.js';
const {sin,cos,exp,abs,PI,max,min}=Math;
const bell=(d,s)=>exp(-d*d/(s*s));
function letter(b,text,x,y,d,size,pitch,col,thick){
 for(let n=0;n<text.length;n++){
  const [verts,front,rings]=text===signMesh?text[n]:characters[text[n]];
  const cx=x+(n-(text.length-1)*.5)*pitch;
  const pts=z=>verts.map(([u,v])=>P(cx+u*size*.001,y+v*size*.001,z));
  let a=pts(d),back=pts(d+thick);
  for(let j=0;j<front.length;j+=3){
   const i=front[j],k=front[j+1],m=front[j+2];
   b.tri(a[i],a[k],a[m],col,8);
   b.tri(back[i],back[m],back[k],scale(col,.63),8)
  }
  const edge=scale(col,.47);
  for(let ring of rings)for(let j=1;j<ring.length;j++){
   const i=ring[j-1],k=ring[j];b.quad(a[i],a[k],back[k],back[i],edge,8);
  }
 }
}
export function buildGate(b,map){
 const f=random(30489);
 plaza(b,P);
 const wood=C(0x835338),dark=C(0x35231c),stain=C(0x693e23),iron=C(0x333943),silver=C(0x8b9a9d);
 const ice=C(0x80a0a5),warm=C(0xffcd7b,1.11),glass=C(0x213a42);
 const box=boxAt(b);
 const post=(x,z,y,h,r,col,k=2,rs=r,n=7)=>b.beam(P(x,y,z),P(x,h,z),r,rs,col,k,n);
 // Paving is a curved set of tessellated little stones. Occlusion falls off at the eave.
 const ground=(x,z)=>{
    let roof=1-smooth(37,64,abs(x));
    let main=roof*smooth(rim(x)-5,rim(x)+4,z)*(1-smooth(6,14,z));
    let rear=smooth(deskFront(x)-3,deskFront(x)+3,z)*(1-smooth(10,18,x));
    let shade=1-.319*max(main,rear);
    shade*=1-.23*bell(z+3,7)*bell(x-16,5);
    let grad=.97+.086*sin(z*.073)+.044*cos(x*.11);
    return C(0x9ba2a5,shade*grad);
 };
 const grid=(i,j)=>courtyard(i/51,j/44);
 for(let i=0;i<51;i++)for(let j=0;j<44;j++){
   const points=[grid(i,j),grid(i+1,j),grid(i+1,j+1),grid(i,j+1)];
   const at=(p,h)=>P(p[0],h,p[1]);
   const pos=points.map(p=>at(p,-.046)),shade=points.map(p=>ground(...p));
   b.quad(...pos,shade[0],4,...shade.slice(1));
   function edge(a,d){
     b.quad(pos[a],pos[d],at(points[d],-1.35),at(points[a],-1.35),C(0x857f74),15);
     b.beam(at(points[a],-.027),at(points[d],-.027),.131,.127,silver,3,5);
   }
   if(j===0)edge(0,1);
   if(!i)edge(0,3);if(i===50)edge(1,2);
 }
 b.flush();
 function treeColumn(x,z,h,r,n=6,bright=1){
   const root=C(0x4d2c1c,bright),finish=C(0x97592e,bright);
   post(x,z,-.19,.31,r*1.18,C(0x33363b),3,r*1.12,12);
   let last=[];
   for(let i=0;i<=10;i++){
    const t=i/10,rr=r*(1.-.14*t+4.64*pow4(t)),y=t*h;
    let pts=[];
    for(let j=0;j<12;j++){
     let a=j*PI/6;
     let R=rr*(1+.19*cos(6*a)*t*t);
     pts.push(P(x+R*cos(a),y,z+R*sin(a)))
    }
    if(i>0)for(let j=0;j<12;j++){
     let k=(j+1)%12;
     let color=scale(root,(.83+.23*cos((j-.8)*.5236))*(.92+.21*t));
     b.quad(last[j],last[k],pts[k],pts[j],color,2);
    }
    last=pts;
   }
   if(b.fast)return;
   for(let j=0;j<n;j++){
    let a=j*PI*2/n+.16;
    const p=t=>P(x+r*(.63+4.26*pow4(t))*sin(a),h*(.125+.844*t),z+r*(.63+3.81*pow4(t))*cos(a));
    for(let i=0;i<6;i++){
      let t=i/6,r0=r*(.201+.21*t);
      b.beam(p(t),p(t+1/6),r0,r0+r*.049,scale(finish,.8+.14*cos(a)),2,6)
    }
   }
 }
 function pow4(x){const a=x*x;return a*a}
 // The entrance arch. A continuous bent metal fascia wraps the deep glulam lattice.
 const arch=(x,s,dy=0)=>P(x,height(x,s)+dy,rim(x)+archDepth(x)*s/16.08);
 const plank=C(0x613e2b);
 for(let i=-47;i<53;i++){
   const x=i,X=i+1;
   for(let j=0;j<12;j++){
    let d=j*1.34,D=d+1.34;
    const a=arch(x,d),q=arch(X,d),c=arch(X,D),r=arch(x,D);
    b.quad(a,q,c,r,scale(C(0x5c6068),.94+.056*sin(x*.31)),20);
    b.quad(arch(x,d,-.39),arch(X,d,-.39),arch(X,D,-.39),arch(x,D,-.39),scale(plank,.71+.047*cos(i*.41)+.11*sin(d*.35)),2);
    if(j===0){
     b.quad(a,q,arch(X,d,-1.27),arch(x,d,-1.27),C(0x2b3039),3);
     b.quad(arch(x,d,-1.27),arch(X,d,-1.27),arch(X,D,-.68),arch(x,D,-.68),C(0x422a20),2)
     b.beam(arch(x,d,.02),arch(X,d,.02),.066,.066,C(0x727d89),3,4)
    }
    if(j===11)b.quad(r,c,arch(X,D,-.9),arch(x,D,-.9),iron,3);
    if(i===52)b.quad(q,c,arch(X,D,-.92),arch(X,d,-.92),iron,3);
    if(!b.fast&&i%3===0&&j%3===1){
      const A=arch(x,d,-.68),B=arch(x,d,-1.04);
      b.beam(A,B,.056,.057,C(0x37251c),3,5);
      b.beam(B,arch(x,d,-1.115),.092,.082,C(0xffdf93,1.3),7,6);
    }
    if(!b.fast&&i%2===0)b.beam(arch(x,d,.017),arch(x,D,.017),.033,.033,iron,3,4)
   }
 }
 for(let i=-45;i<=49;i+=2){
   for(let j=0;j<8;j++){
    let a=.39+j*1.911,c=.39+(j+1)*1.911;
    for(let sign of [-1,1]){
      const x=i+j%2;
      b.beam(arch(x,a,-.546),arch(x+sign*2,c,-.546),.237,.238,sign===1?C(0x77462f):C(0x613522),2,4);
    }
   }
 }
 for(let j=0;j<=8;j++){
   let a=.37+j*1.914;
   for(let i=-47;i<53;i+=2)b.beam(arch(i,a,-.74),arch(i+2,a,-.74),.169,.167,C(j%2?0x603322:0x66422b),2,4);
 }
 for(const [x,d,r] of [[-34,12,1.09],[-17,9,1.147],[25.61,9,1.034],[35.75,6,1.059],[48.17,9,.696]]){
    treeColumn(x,rim(x)+archDepth(x)*d/16.08,height(x,d)-.834,r);
 }
 b.flush();
 // Curved lower hall shelters the inspection lanes. The roof rises into a planted bank.
 const roof=(x,s,dy=0)=>{
   let z=lerp(deskFront(x),37,s);
   return P(x,deskY(x,z)+dy,z)
 };
 for(let i=-56;i<12;i++){
   let x=i,X=i+1;
   for(let j=0;j<19;j++){
    let d=j/19,D=(j+1)/19;
    let A=roof(x,d),B=roof(X,d),C0=roof(X,D),E=roof(x,D);
    b.quad(A,B,C0,E,C(j<2?0x667178:0x777f45,.937+.144*f()),j<2?3:5);
    b.quad(roof(x,d,-.71),roof(X,d,-.71),roof(X,D,-.71),roof(x,D,-.71),scale(dark,.54+.08*f()),2);
    if(j===0||j===18){
     const t=j===0?0:1;
     b.quad(roof(x,t),roof(X,t),roof(X,t,-.75),roof(x,t,-.75),C(0x5b676c),3);
     b.beam(roof(x,t,.02),roof(X,t,.02),.069,.07,silver,3,4);
     b.beam(roof(x,t,-.69),roof(X,t,-.69),.049,.05,C(0xb2c1c4),3,4)
    }
    if(i===11||i===-56){
     let a=i===11?12:-56;
     b.quad(roof(a,d),roof(a,D),roof(a,D,-.83),roof(a,d,-.83),iron,3)
    }
    if(j<2&&!b.fast){
     let a=roof(x,d,.027),q=roof(X,d,.027);
     b.beam(a,roof(X,D,.024),.026,.026,silver,3,4);
     b.beam(q,roof(x,D,.026),.026,.026,silver,3,4);
    }
   }
 }
 // The planted roof has slender bent grass blades rising behind the letters.
 const grass=random(8313);
 for(let i=0;i<(b.fast?1100:7360);i++){
    let near=i%4!==0,x=near?grass()*29-18:grass()*66-55;
    let z=deskFront(x)+3.44+grass()*(near?6.2:15),h=deskY(x,z);
    const size=.193+grass()*.692,dx=(grass()-.63)*.213,r=(.022+grass()*.038)*(b.fast?2.48:1);
    const q=P(x+dx,h+size,z+.1*grass());
    const col=C(grass()>.56?0x989555:0x61713c,.66+.43*grass());
    b.tri(P(x-r,h-.08,z-.01),P(x+r,h-.08,z+.014),q,col,5,C(0x636d31),C(0xc5bd62,.71+grass()*.38));
 }
 b.flush();
 for(let x of [-51,-41,-31,-21,-11,6]){
  for(let z of [12,20,28,35]){
    if(z<deskFront(x)+1)continue;
    treeColumn(x,z,deskY(x,z)-.68,.48,6,.74);
  }
 }
 // Warm arcs of light under the service hall.
 for(let z=12;z<=34;z+=6.6)for(let x=-51;x<=9;x+=6.38){
   if(z<deskFront(x)+2.7)continue;
   const at=a=>{
     let X=x+cos(a)*2.87,Z=z+sin(a)*2.65;
     return P(X,deskY(X,Z)-.83,Z);
   };
   let start=f()*6.28;
   for(let i=0;i<20;i++){
    let a=start+i*.269,A=at(a),B=at(a+.27);
    b.beam(A,B,.049,.049,warm,7,4);
   }
 }
 // Freestanding red lettering and its feet.
 for(let [u,v] of [[143,261],[243,285],[747,363],[809,350],[1192,349],[1326,375]]){
   const x=-.346+(u-728)*.01015;
   let y=deskY(x,21.46);
   post(x,21.46,y-.1,6.43+(390-v)*.01015,.034,iron,3);
   box(x,y+.035,21.46,.244,.068,.251,iron,3);
 }
 letter(b,signMesh,-.346,6.43,21.39,1.015,0,C(0xd00620),.127);
 b.flush();
 // Lobby, lit check gates, access readers, counters and guide bars.
 box(-26.92,2.49,29.7,6.19,5.12,18.88,C(0x282321),2);
 box(-23.67,2.4,29.7,.19,4.53,18.88,glass,19);
 for(let i=0;i<6;i++)box(-23.53,2.42,20.7+i*3.12,.148,4.95,.145,iron,3);
 // A second bilingual fascia is recessed behind the red roof letters.
 box(-4.1,3.86,34.5,26.52,.812,.303,C(0x192b34),3);
 board(b,-4.1,3.86,34.33,26.38,.729,0);
 box(-8.5,3.46,25.49,24.6,.62,.41,C(0x1d282c),3);
 letter(b,'检票入口',-3.45,3.246,25.244,.426,.688,C(0xffeaaf,1.24),.024);
 for(let i=-12;i<=3;i++){
  let x=-2.25+(i+.5)*1.61;
  if(abs(x+2.25)<.68)continue;
  box(x,.516,26.3,.29,1.018,2.03,C(0x969f9e),3);
  box(x,.636,25.271,.293,.705,.019,C(0x293236),3);
  box(x,.419,25.249,.189,.006,.014,iron,3);
  for(let k=0;k<3;k++)box(x,.963-k*.025,25.248,.064+.055*k,.015,.017,C(0x72ff96),7);
  box(x,1.053,26.04,.3,.061,1.51,C(0x223744),6);
  box(x,1.076,25.5,.19,.023,.21,C(0x55efab),7);
  box(x,1.415,26.23,.068,.71,.088,silver,3);
  box(x,1.54,26.17,.258,.395,.135,C(0x303438),3);
  box(x,1.54,26.09,.214,.338,.036,C(0x337da8),7);
  box(x,1.578,26.069,.163,.149,.012,C(0x122f51),7);
  box(x,1.456,26.069,.104,.012,.012,C(0x98dda9),7);
  box(x,1.422,26.069,.146,.011,.012,C(0xfafcef),7);
  if(i%2===0){
    for(let j=0;j<5;j++){
     let z=10.2+3.36*j;
     post(x,z,0,1.01,.041,silver,3);
     post(x,z,.008,.079,.194,iron,3);
     if(j<4)b.beam(P(x,.9,z),P(x,.9,z+3.36),.029,.03,C(0x253c52),3,5)
    }
  }
 }
 for(let x of [-22,-13,7]){
   box(x,1.24,20.19,2.38,2.52,1.76,C(0x9a5929),2);
   box(x,1.63,19.28,2.17,1.04,.09,C(0x0d2739),6);
   box(x,2.59,20.17,2.68,.23,2.1,iron,3)
 }
 post(10.14,26.3,.07,13.7,.077,silver,3,.04);
 const flag=(x,y,off=0)=>P(10.14-2.39*x,13.58-1.59*y-.48*x,26.3+sin(x*7.8)*.23+off);
 for(let j=0;j<39;j++){
   let a=j/39,u=(j+1)/39;
   const light=C(0xd71823,.731+.241*cos(8.9*a));
   const right=C(0xd71823,.731+.241*cos(8.9*u));
   b.quad(flag(a,0),flag(u,0),flag(u,1),flag(a,1),light,8,right,right,light)
 }
 for(let [x,y,r] of [[5,5,3],[10,2,1],[12,4,1],[12,7,1],[10,9,1]]){
   let angle=x===5?-PI*.5:Math.atan2(5-y,5-x);
   const star=i=>flag((x+r*(i%2?.382:1)*cos(angle+i*PI/5))/30,(y+r*(i%2?.382:1)*sin(angle+i*PI/5))/20,-.026);
   for(let i=0;i<10;i++)b.tri(flag(x/30,y/20,-.026),star(i),star(i+1),C(0xfbd72b,.93),8)
 }
 b.flush();
 // Curving accessible path along the right side of the entrance.
 const ramp=(v,side=0,h=0)=>P(rampX(v)+rampW(v)*side,rampH(v)+h,v);
 for(let v=-19;v<66;v++){
    b.quad(ramp(v),ramp(v+1),ramp(v+1,1),ramp(v,1),C(0x9ca5a5,.981-.414*bell(v-1,9)),v<34?4:17);
    for(let s of [0,1]){
     b.quad(ramp(v,s),ramp(v+1,s),ramp(v+1,s,-7.46),ramp(v,s,-7.46),C(0x44504f),15);
     b.beam(ramp(v,s,.061),ramp(v+1,s,.061),.111,.11,iron,3,5);
    }
    if(v%3===1&&v>8)b.beam(ramp(v,.54,.021),ramp(v+1,.54,.021),.034,.036,C(0xe8e5d8),3,3);
 }
 for(let side of [0,1])rail(b,(t,h)=>ramp(-19+85*t,side,h),43,true);
 // Curved shear wall and planter define the edge of the open slot.
 for(let j=0;j<19;j++){
   const a=18+j;
   const edge=(v,side,dy=0)=>P(lerp(12,rampX(v),side),lerp(deskY(12,v),rampH(v),side)+dy,v);
   b.quad(edge(a,0),edge(a+1,0),edge(a+1,1),edge(a,1),C(0x47612e),5);
   b.quad(edge(a,0),edge(a+1,0),edge(a+1,0,-5),edge(a,0,-5),C(0x4f4332),2);
 }
 const planter=(x,y,z,ang)=>{
  const support=(k,v=0,h=0)=>P(x+cos(ang)*k+sin(ang)*v,y+h,z-sin(ang)*k+cos(ang)*v);
  box(x,y+.237,z,1.84,.422,.68,C(0xab5d26),2,ang);
  box(x,y+.468,z,1.942,.109,.769,C(0xc27a37),2,ang);
  box(x,y+.128,z,1.914,.098,.773,C(0x874319),2,ang);
  box(x,y+.512,z,1.754,.03,.618,C(0x493318),1,ang);
  for(let i=-5;i<=5;i++)b.beam(support(i*.17,-.356,.139),support(i*.17,-.356,.45),.011,.011,stain,2,4);
  for(let i=0;i<(b.fast?26:87);i++){
   let k=(f()-.5)*1.86,v=(f()-.5)*.684,tip=.693+.42*f();
   const q=support(k+.139*f()-.07,v+.18*f()-.09,tip);
   b.tri(support(k-.051,v,.49),support(k+.064,v,.5),q,C(0x1c4725),5,C(0x316026),C(0x919349));
   if(i%2===0){
    let t=.02+.083*f();
    const col=C(i%3===0?0xf0aa30:i%3===1?0xcf4051:0xe2382d,.65+.46*f());
    b.tri(q.clone().add(V(-t,0,0)),q.clone().add(V(t,0,0)),q.clone().add(V(.02,t*1.38,.034)),col,5)
   }
  }
 };
 for(let j=0;j<11;j++){
   let v=-18.31+j*1.884;
   planter(rampX(v)-.716,.012,v,-1.18);
 }
 for(let j=0;j<9;j++)planter(25+j*3.19,.02,-3.4+.23*j,-.065);
 for(let j=0;j<5;j++)planter(-26+j*2.29,.02,-9.1,.034*j);
 for(let j=0;j<6;j++){
   const v=81+j*2.94;
   planter(rightEdge(v)-1.12,deck+.027,v,-Math.atan2(2,rightEdge(v+1)-rightEdge(v-1)));
 }
 for(let k=0;k<5;k++){
    const x=-41+k*2.93;
    post(x,-28,0,5.72,.078,C(0x343e40),3,.049);
    box(x,5.55,-27.76,.16,.07,.79,iron,3);
    box(x,5.512,-27.54,.14,.031,.35,warm,7);
 }
 b.flush();
 garden(b);
 pavilion(b);
 terminal(b);
 dispatch(b,map);
}
