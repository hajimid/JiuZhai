import {clamp,smooth,noise,lerp,random} from './data.js';
import {margin,vein,falls} from './shelves.js';
import {C,V,scale} from './shapes.js';
export {falls};
const {sin,cos,abs,max,min,pow}=Math;
function depth(f,x,t){
 let u=x-f.x;
 let ramp=smooth(.46,.99,t);
 let mass=(.02+2.992*noise(x*.168,t*4.17)-1.36*noise(x*.49,t*13.7))*(.31+sin(t*3.14));
 const spine=noise(x*.075+1.43,t*.67);
 const fin=smooth(.32,.73,spine+.27*noise(x*.31,t*2.12)-.17);
 // A harder band of calcite forms a series of irregular shelves. Streams
 // split at the same 3-D ledges that form the exposed cliff.
 const band=smooth(.395,.72,noise(x*.12+9.2,142));
 const edgeHeight=.57+.23*noise(x*.06,148.);
 const kicker=smooth(edgeHeight-.063,edgeHeight+.061,t);
 mass+=band*(f.pearl?3.4:3.06)*kicker;
 const tier=smooth(.57,.92,t+noise(x*.16,t*.6)*.22);
 mass+=(f.pearl?3.89:2.41)*fin*smooth(.1,.6,t)+tier*(1.14+3.88*noise(x*.089,3.12));
 mass+=.41*sin(t*15.56+x*.25)+.16*sin(t*31.7+x*.71);
 let edge=sin(x*.914+1.6)*.56+sin(.232*x)*.84;
 if(f.pearl){
  return -1.34+3.82*Math.sqrt(t)+3.22*t+7.44*pow(t,4)+edge*(.11+t)+mass+smooth(.29,.39,t)*(.53+1.25*noise(x*.094,9.13));
 }
 return -1.35+4.29*Math.sqrt(t)+1.44*t+(.6+sin(.059*u)*.47)*ramp*3.77+4.67*pow(t,5)+edge*t+mass;
}
function surface(f,x,t){
 const n=noise(x*.21,t*.7);
 const d=depth(f,x,t);
 return V(x,f.y+(.66+.88*(n-.5)-vein(f,x)*.97)*(1-t)-f.h*t,margin(f,x)-d)
}
function shade(f,x,t){
 const a=noise(x*.34,t*6.54),m=noise(x*.103+3.17,t*1.713);
 const groove=sin(21*x+.31*sin(t*4));
 const warm=clamp(m*.83+sin(x*.56+t*1.4)*.22+noise(x*.89,t*12)*.37);
 const moss=t<.09||m<.21&&a>.3;
 const c=moss?C(0x676028):[.231+.42*warm,.228+.274*warm,.163+.181*warm];
 const sun=(margin(f,x+.24)-margin(f,x-.24))*.42;
 return scale(c,(.48+a*.77+.056*groove)*(.91+clamp(.54+sun)*.32)*(.79+.27*noise(x*.57,t*32)))
}
function rock(b,f,x,z,y,size,seed){
 const m=b.fast?5:7+Math.floor(seed*4);
 const tint=C(seed>.58?0x8c7052:seed>.21?0x75634f:0x655340,.71+seed*.49);
 const layers=b.fast?[[-1,.93],[.172,1.03],[.627,0]]:[[-1,.73],[-.18,1.11],[.283,.976],[.623,.57],[.66,.0]];
 let last=[];
 for(let i=0;i<layers.length;i++){
   let [h,r]=layers[i],row=[];
   for(let k=0;k<m;k++){
    let a=k*Math.PI*2/m;
    let rough=.71+noise(seed+k*3.17,h*1.47)*.46;
    let v=V(x+size*(r*cos(a)*rough+h*.231),y+size*(h+.314*(noise(k*1.7,seed*7.3)-.5)*(i===4?0:1)),z+size*r*sin(a)*rough*.81);
    let gray=clamp(.31+.72*h-.43*cos(a)+.05*sin(a));
    let col=scale(tint,.58+.64*gray);
    row.push([v,col])
   }
   if(i>0)for(let k=0;k<m;k++){
    const j=(k+1)%m;
    b.quad(last[k][0],last[j][0],row[j][0],row[k][0],last[k][1],11,last[j][1],row[j][1],row[k][1])
   }
   last=row;
 }
}
export function buildCascades(b,f,waterMaterial){
 const rnd=random(f.pearl?4400:8821);
 const start=f.x-f.r,end=f.x+f.r;
 // Ragged cliff, with overhangs and ledges in front of the recessed bed.
 let prev=null;
 let n=Math.ceil(2*f.r/.47);
 for(let i=0;i<=n;i++){
   const x=lerp(start,end,i/n);
   let col=[];
   for(let j=-1;j<=28;j++){
     if(b.fast&&((i%3!==0&&i!==n)||(j>0&&j<26&&j%2!==0))){
       if(j>0&&j<26){rnd();rnd();rnd()}continue;
     }
     let t=clamp(j/26);
     let p=surface(f,x,t);
     if(j<0){p.z+=4.78;p.y=f.y-.48+.15*sin(x*.8)}
     if(j>26){p.y-=.78*(j-26);p.z-=4.87*(j-26)}
     if(j>0&&j<26){p.x+=(rnd()-.5)*.31;p.y+=(rnd()-.5)*.47;p.z+=.22*(rnd()-.5)}
     col.push([p,shade(f,x,t)])
   }
   if(!col.length)continue;
   if(prev)for(let j=0;j<col.length-1;j++){
    const [a,ac]=prev[j],[q,qc]=prev[j+1],[s,sc]=col[j+1],[d,dc]=col[j];
    b.quad(a,q,s,d,ac,11,qc,sc,dc);
   }
   prev=col;
 }
 b.flush();
 // Individual streamlines follow a gravitational trajectory. The fan widens near impact.
 const stoneMaterial=b.mat;
 b.mat=waterMaterial;
 const stream=(x,w,id,type,spread,far,falloff,sign)=>{
  const cols=b.fast?(type===13?1:clamp(Math.ceil(w*.855),2,4)):clamp(Math.ceil(w*1.94),2,10),count=b.fast?12:26;
  const m=margin(f,x);
  const uplift=(.3+rnd()*.37),travel=far+(.61+rnd()*.66);
  const twist=rnd()*6.28;
  if(b.fast&&type===13&&w<.22)return;
  let last=[];
  for(let j=-2;j<=count;j++){
   let t=clamp(j/count),down=t*t;
   const side=spread*down+sign*.49*t*sin(t*9+twist)+t*(.18+.16*t)*sin(t*16.87+twist);
   const pulse=sin(t*10.+twist*3.3)*.14+sin(t*27.+twist)*.079;
   const half=w*(.383+.165*t+.36*down+pulse+.095*sin(t*8+twist))*(j<0?1.21:1)*(type===13?1.26:1.);
   const h=f.y+.31+uplift*.61+(.18*sin(twist))-.2*t-down*f.h*falloff;
   let row=[];
   for(let i=0;i<=cols;i++){
     let u=i/cols,bend=2*u-1;
     let X=x+side+bend*half+.65*down*sin(3.7*u+7.412*t+twist)+.08*sin(12.48*u+3.91*t+twist);
     let lip=margin(f,x+bend*half*.73);
     let Z=lerp(lip,m,.57*t);
     let d=j<0?j*1.715:travel*t+(f.pearl?3.23:2.2)*down*down;
     // A few streams collide with the rock and are redirected along the ledge.
     let wall=depth(f,X,clamp(down*falloff-.012));
     const flow=smooth(.09,1.1,vein(f,x));
     const lift=type===12?.694:1.185;
     const outside=Z-margin(f,X)+wall+lift+.39*flow+.49*sin(twist+down*8.916+5*u);
     d=max(d,outside*smooth(.05,.36,down)+(1-smooth(.05,.36,down))*min(d,outside));
     let z=Z-d-(1-bend*bend)*.268+sin(13*u+twist+down*9.4)*(.19+.58*down);
     let p=V(X,h+.21*sin(u*8+twist)*(1.-t)-(j===-2?.51:0),z);
     row.push([p,[u,j/count,id]]);
   }
   if(last.length)for(let i=0;i<cols;i++){
    const [a,ca]=last[i],[c,cc]=last[i+1],[d,cd]=row[i+1],[q,cq]=row[i];
    b.quad(a,c,d,q,ca,type,cc,cd,cq)
   }
   last=row;
  }
 };
 for(let i=start+.7;i<end-1;){
   const size=rnd(),veins=vein(f,i);
   let width=(f.pearl?.88:.391)+size*size*(f.pearl?4.14:3.39);
   let x=i+width*.5;
   let strength=vein(f,x);
   let dry=strength<(f.pearl?.243:.285);
   let advance=width*(.52+.41*rnd())+.081+1.055*(1-clamp(strength*1.16));
   if(!dry||rnd()<.135){
    let fan=(rnd()-.5)*8.63;
    let far=(f.pearl?6.57:4.27)+2.81*rnd()+1.42*strength;
    let id=rnd()*81.2;
    let count=1+Math.floor(rnd()*3.21);
    stream(x,width*(.662+.72*strength)*(f.pearl?1:.86),id,12,fan,far,1.112,1);
    for(let j=0;j<count;j++){
     let side=rnd()-.5;
     stream(x+width*side,width*(.061+.278*rnd()),id+j*3.478,13,fan+side*6.19,far*(1.04+.13*rnd()),1.082,side*2)
    }
   }
   i+=advance*(f.pearl?1.047:1.11);
 }
 b.flush();
 b.mat=stoneMaterial;
 let level=f.y-f.h;
 // Broken mineral shelves create small islands in the plunging water.
 const banks=random(f.pearl?2271:2297);
 for(let j=0;j<77;j++){
   let X=start+(end-start)*banks(),z=margin(f,X)-13-banks()*6;
   const band=noise(X*.12+9.2,142);
   let h=.71+pow(banks(),1.68)*2.68;
   if(band<.36)h*=.59;
   for(let l=0;l<6;l++){
    const u=X+(banks()-.5)*h*2.63,k=z+(.53-banks())*h*1.64;
    const size=h*(.51+.77*banks());
    const levelStep=level+size*(.468-(z-k)*.115);
    rock(b,f,u,k,levelStep,size,banks())
   }
 }
 for(let k=0;k<139;k++){
   const x=start+rnd()*(end-start),t=.547+.439*rnd();
   const p=surface(f,x,t);
   let size=.52+1.59*rnd()+1.76*smooth(.52,.91,t);
   rock(b,f,x,p.z+.37*size,p.y-.16*size,size,rnd());
 }
 b.flush();
 for(let i=0;i<147;i++){
   let X=start+rnd()*(end-start),r=.178+pow(rnd(),2.38)*3.05;
   let z=margin(f,X)-13.84-rnd()*24-r*.65;
   rock(b,f,X,z,level-.12-r*.148,r,rnd());
   if(r>1.25){
     for(let j=0;j<4;j++)rock(b,f,X+(rnd()-.5)*3*r,z-1.27*r*rnd(),level-.14,r*(.23+rnd()*.43),rnd())
   }
 }
 b.flush();
 b.mat=waterMaterial;
 for(let i=0;i<98;i++){
   let x=start+(end-start)*rnd();
   let m=margin(f,x);
   let w=11+rnd()*26,len=rnd()*26+13;
   let z=m-(f.pearl?17:15)-rnd()*5.1;
   for(let j=0;j<7;j++){
    let a=j*Math.PI*2/7,ang=(j+1)*Math.PI*2/7;
    let edge=q=>V(x+w*.5*cos(q),level+.08+.26*sin(x*.192+(z+len*.51*sin(q))*.04),z+len*.51*sin(q));
    b.tri(V(x,level+.148,z),edge(a),edge(ang),[.254,0,0],14,[.823,0,0],[.81,0,0]);
   }
 }
 b.flush();
 b.mat=stoneMaterial;
}
