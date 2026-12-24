// Local, north-up cartography in the same metre grid as the flying camera.
import {clamp,lerp} from './data.js';
import {sitePlan as local,rim,archDepth,courtyard,leftEdge,rightEdge,bayFront,bayBack,busRoads,lanes,coaches,rampX,rampW,streamAxis,streamWidth} from './station.js';
import {falls,margin} from './shelves.js';
import {places} from './pilot.js';

function pathFor(points,closed=false){
 const line=new Path2D();
 for(const [x,z] of points)line.lineTo(x,z);
 if(closed)line.closePath();
 return line;
}
function stroke(c,path,color,pixels,s){
 c.strokeStyle=color;c.lineWidth=pixels/s;c.stroke(path);
}

// On close approaches add real contour lines, instead of enlarging a raster grid.
// Edge crossings are linearly interpolated at each elevation. Draw only the
// visible region and cache the result with the lake and road vectors.
function contours(c,map,x,z,w,h,s){
 if(s<.048)return;
 const stride=s>.24?12:s>.095?24:40;
 const interval=s>.24?25:s>.1?50:100;
 const thin=new Path2D(),heavy=new Path2D();
 const x0=Math.floor((x-w/(2*s))/stride)*stride,z0=Math.floor((z-h/(2*s))/stride)*stride;
 const nx=Math.ceil(w/(stride*s))+3,nz=Math.ceil(h/(stride*s))+3;
 const levels=new Float32Array(nx);
 const cross=(a,b,value)=>(a<value)!==(b<value);
 for(let k=0;k<nx;k++)levels[k]=map.sample(x0+k*stride,z0);
 for(let j=1;j<nz;j++){
  const B=z0+j*stride,T=B-stride;
  let ul=levels[0],ll=levels[0]=map.sample(x0,B);
  for(let i=1;i<nx;i++){
    const R=x0+i*stride,L=R-stride,ur=levels[i],lr=levels[i]=map.sample(R,B);
    const max=Math.max(ul,ll,ur,lr),min=Math.min(ul,ll,ur,lr);
    for(let v=Math.floor(min/interval+1)*interval;v<=max;v+=interval){
     const path=v%(interval*4)===0?heavy:thin;
     let prev=false;
     function emit(u,t){
       if(prev)path.lineTo(u,t);else path.moveTo(u,t);
       prev=!prev;
     }
     if(cross(ul,ur,v))emit(lerp(L,R,(v-ul)/(ur-ul)),T);
     if(cross(ur,lr,v))emit(R,lerp(T,B,(v-ur)/(lr-ur)));
     if(cross(lr,ll,v))emit(lerp(R,L,(v-lr)/(ll-lr)),B);
     if(cross(ll,ul,v))emit(L,lerp(B,T,(v-ll)/(ul-ll)));
    }
    ul=ur;ll=lr;
  }
 }
 stroke(c,thin,'rgba(210,242,208,.15)',.68,s);
 stroke(c,heavy,'rgba(210,242,208,.23)',.86,s)
}

export class Atlas{
 constructor(map,refresh){
   this.map=map;
   this.back=document.createElement('canvas');
   this.ctx=this.back.getContext('2d',{alpha:false,willReadFrequently:true});
   this.lakes=new Path2D();
   for(const lake of map.lakes)this.lakes.addPath(pathFor(lake.points,true));
   this.roads=map.roads.map((p,i)=>{
     const path=pathFor(p.map(([x,,z])=>[x,z]));
     // At street scale stop at the same cross-sections as the 3D mesh.
     // At valley scale keep a single thin connected line for legibility.
     let detail=path;
     if(p.omit){
       detail=new Path2D();
       p.forEach(([x,,z],i)=>{
         if(!i||p.omit.has(i))detail.moveTo(x,z);else detail.lineTo(x,z);
       });
     }
     return {width:map.meta.roadInfo[i].width*2,path,detail};
   });
   this.walks=new Path2D();this.tunnels=new Path2D();
   for(const path of map.walks)this.walks.addPath(pathFor(path));
   for(const path of map.meta.tunnels)this.tunnels.addPath(pathFor(path));
   this.cascades=falls.map(f=>{
     const lip=[];
     for(let x=f.x-f.r;x<=f.x+f.r;x+=2)lip.push([x,margin(f,x)]);
     return pathFor(lip);
   });
   const between=(a,b,n,fn)=>Array.from({length:n+1},(_,i)=>local(...fn(lerp(a,b,i/n))));
   const shape=(a,b,n,lf,rt)=>pathFor([...between(a,b,n,lf),...between(b,a,n,rt)],true);
   const oval=(x,z,w,d)=>pathFor(between(0,Math.PI*2,64,a=>[x+w*Math.cos(a),z+d*Math.sin(a)]),true);
   this.stream=shape(-135,338,94,v=>[streamAxis(v)-streamWidth(v),v],v=>[streamAxis(v)+streamWidth(v),v]);
   this.gate=shape(-47,53,48,u=>[u,rim(u)],u=>[u,rim(u)+archDepth(u)]);
   this.gate.addPath(shape(-35,32,48,u=>[u,bayFront(u)],u=>[u,bayBack(u)]));
   this.wing=oval(-45.3,-8.9,17.59,22.4);
   this.wing.addPath(oval(-40.55,65,17.44,62));
   this.well=oval(-45.3,-8.9,4.09,5.2);
   this.well.addPath(oval(-40.55,59,5.7,34));
   this.plaza=pathFor([...between(0,1,32,t=>courtyard(t,0)),...between(0,1,32,s=>courtyard(1,s)),...between(1,0,32,s=>courtyard(0,s))],true);
   this.plaza.addPath(shape(37,149,86,v=>[leftEdge(v),v],v=>[rightEdge(v),v]));
   this.plaza.addPath(shape(-19,66,56,v=>[rampX(v),v],v=>[rampX(v)+rampW(v),v]));
   this.flower=oval(-2.25,-35.75,5.5,5.5);
   this.buses=coaches.map(({pose:[x,,z,a],type})=>{
    const at=(u,v)=>local(x+u*Math.cos(a)-v*Math.sin(a),z+u*Math.sin(a)+v*Math.cos(a));
    const l=type?4.31:5.89;
    return {path:pathFor([at(-l,-1.34),at(l,-1.34),at(l,1.34),at(-l,1.34)],true),type};
   });
   busRoads.forEach((r,k)=>this.roads.push({width:2*lanes[k],path:pathFor(r.map(([x,,z])=>local(x,z)))}));
   this.forks=map.forks.map(f=>pathFor(f.ring.map(([x,,z])=>[x,z]),true));
   this.aprons=map.junction.paths.map(r=>pathFor([...r.map(q=>local(q[0][0],q[0][2])),...r.slice().reverse().map(q=>local(q[1][0],q[1][2]))],true));
   this.pois=places.map(({center:[x,z],name},idx)=>({x,z,name,idx}));
   for(const [name,u,v] of [['门前广场',-4,-50],['游客中心',-46,47],['二层平台',-3,81],['候车厅',-5,116],['乘车口',-3,151],['发车环道',-2,201],['车道汇流口',-74,273],['临溪公路',-64,88]]){
      const [x,z]=local(u,v);this.pois.push({name,x,z,idx:-2});
   }
   const secondary=new Set(['芦苇海','卧龙海','火花海','双龙海','老虎海','下季节海','上季节海','五彩池','金铃海']);
   for(const lake of map.lakes){
    if(secondary.delete(lake.title))
     this.pois.push({name:lake.title,x:(lake.minX+lake.maxX)/2,z:(lake.minZ+lake.maxZ)/2,idx:-1});
   }
   this.image().then(img=>{this.relief=img;this.s=0;refresh()}).catch(()=>{});
 }
 async image(){
   const r=await fetch('assets/relief.webp');
   if(!r.ok)throw Error('map');
   const img=new Image(),url=URL.createObjectURL(await r.blob());
   try{img.src=url;await img.decode();return img}finally{URL.revokeObjectURL(url)}
 }
 bake(x,z,w,h,s,dpr){
   this.x=x;this.z=z;this.s=s;
   const c=this.ctx,b=this.back;
   const W=Math.ceil(w*dpr),H=Math.ceil(h*dpr);
   if(b.width!==W||b.height!==H){b.width=W;b.height=H}
   c.setTransform(dpr,0,0,dpr,0,0);c.fillStyle='#173d3e';c.fillRect(0,0,w,h);
   c.translate(w/2,h/2);c.scale(s,s);c.translate(-x,-z);
   c.lineJoin='round';c.lineCap='round';
   if(this.relief){
     c.imageSmoothingEnabled=true;c.imageSmoothingQuality='medium';
     // Clip manually so the browser never allocates an upscaled 32 km texture.
     const a=clamp(Math.floor((x-w/(2*s)+16384)/16),0,2048);
     const b=clamp(Math.floor((z-h/(2*s)+24576)/16),0,3584);
     const r=clamp(Math.ceil((x+w/(2*s)+16384)/16),0,2048);
     const t=clamp(Math.ceil((z+h/(2*s)+24576)/16),0,3584);
     if(r>a&&t>b)c.drawImage(this.relief,a,b,r-a,t-b,a*16-16384,b*16-24576,(r-a)*16,(t-b)*16);
   }
   contours(c,this.map,x,z,w,h,s);
   c.fillStyle='#168895';c.fill(this.lakes);
   if(s>.035){
     c.save();c.clip(this.lakes);
     stroke(c,this.lakes,'#3ee3cb40',clamp(s*70,4,36),s);
     stroke(c,this.lakes,'#56ffd955',clamp(s*26,2,16),s);
     c.restore();
   }
   stroke(c,this.lakes,'#87e3d7',clamp(s*4,.75,1.5),s);
   if(s>.04){
     c.fillStyle='#399f9a';c.fill(this.stream);
     stroke(c,this.stream,'#8bded1',.64,s);
     for(const lip of this.cascades){
       stroke(c,lip,'#1ca5ac',clamp(s*19,2.8,19),s);
       stroke(c,lip,'#bcffff',clamp(s*9,1.36,8),s);
     }
     c.fillStyle='#99adaa99';c.fill(this.plaza);
     c.fillStyle='#8f8370';c.fill(this.gate);c.fill(this.wing);
     stroke(c,this.gate,'#ece5d6',1.13,s);stroke(c,this.wing,'#e4d9c2',1.14,s);
     if(s>.221){c.fillStyle='#275647';c.fill(this.well);c.fill(this.flower)}
   }
   if(s>.14){
     stroke(c,this.walks,'#06191990',1.65,s);
     c.setLineDash([3/s,2.2/s]);stroke(c,this.walks,'#efe3ba',1,s);c.setLineDash([]);
   }
   const base=s<.037?1.16:s<.085?1.45:1.9;
   const detail=s>.16;
   if(detail)c.lineCap='butt';
   for(const border of [true,false])for(const road of this.roads){
     const width=Math.max(base,road.width*s);
     stroke(c,detail?(road.detail??road.path):road.path,border?'rgba(13,32,31,.62)':'#e8d8ae',width+(border?1.7:0),s);
   }
   c.lineCap='round';
   if(detail)for(const part of this.forks){
     c.fillStyle='#e8d8ae';c.fill(part);stroke(c,part,'#e8d8ae',.5,s);
   }
   for(const path of this.aprons){
     if(s>.1){c.fillStyle='#e8d8ae';c.fill(path);stroke(c,path,'#e8d8ae',.4,s)}
   }
   if(s>.42)for(let bus of this.buses){
      c.fillStyle=bus.type?'#f4eece':'#66da71';c.fill(bus.path);
      stroke(c,bus.path,'#114641',.71,s);
   }
   c.setLineDash([4/s,3/s]);stroke(c,this.tunnels,'#ffe7ac',1.6,s);c.setLineDash([]);
   // Mark the modelled envelope, so the edge warning can be anticipated.
   c.fillStyle='rgba(4,25,34,.29)';c.beginPath();
   c.rect(-120000,-120000,240000,240000);c.rect(-2450,-13180,10760,31480);c.fill('evenodd');
   c.strokeStyle='#e8faff4a';c.setLineDash([4/s,4/s]);c.lineWidth=1/s;
   c.strokeRect(-2450,-13180,10760,31480);c.setLineDash([]);
   if(s<.08){
     // The 3D model ends outside the valley. Feather only the peripheral
     // terrain, keeping the whole flyable rectangle at full contrast.
     const edges=[[-4100,0,-16383,0],[9100,0,16383,0],[0,-13800,0,-24575],[0,19000,0,32767]];
     for(const edge of edges){
       const fill=c.createLinearGradient(...edge);
       fill.addColorStop(0,'#10323900');fill.addColorStop(.6,'#103239b0');fill.addColorStop(1,'#103239');
       c.fillStyle=fill;c.fillRect(-120000,-120000,240000,240000);
     }
     const grid=new Path2D(),step=s<.01?5000:2000;
     for(let i=-100000;i<=100000;i+=step){
       grid.moveTo(i,-100000);grid.lineTo(i,100000);grid.moveTo(-100000,i);grid.lineTo(100000,i);
     }
     stroke(c,grid,'rgba(175,223,211,.082)',.68,s)
   }
 }
 draw(c,x,z,w,h,s,dpr){
   const pad=54;
   if(this.s!==s||this.back.width!==Math.ceil((w+2*pad)*dpr)||this.back.height!==Math.ceil((h+2*pad)*dpr)||
     Math.abs(x-this.x)*s>pad-3||Math.abs(z-this.z)*s>pad-3)
      this.bake(x,z,w+2*pad,h+2*pad,s,dpr);
   c.drawImage(this.back,(this.x-x)*s-pad,(this.z-z)*s-pad,this.back.width/dpr,this.back.height/dpr);
 }
}
