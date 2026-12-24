import {Atlas} from './atlas.js';
import {clamp,deg,gateSite} from './data.js';
import {icon} from './icons.js';
import {places} from './pilot.js';

const tau=Math.PI*2;
const north=heading=>(Math.round(heading)%360+360)%360;
const distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const dot=(c,u,v,r,color)=>{
 c.fillStyle=color;c.beginPath();c.arc(u,v,r,0,tau);c.fill();
};
function text(c,str,x,y,color='#ffffff',size=12,align='center',font='Valley, sans-serif'){
 c.font='560 '+size+'px '+font;c.lineJoin='round';
 c.textAlign=align;c.textBaseline='middle';c.lineWidth=3.15;
 c.strokeStyle='rgba(7,34,38,.87)';c.strokeText(str,x,y);
 c.fillStyle=color;c.fillText(str,x,y);
}

export class FlightMap {
 constructor(by,pilot,toggle){
   this.by=by;this.pilot=pilot;
   this.box=by('flightMap');this.canvas=by('mapCanvas');
   this.ctx=this.canvas.getContext('2d',{alpha:false,willReadFrequently:true});
   this.expanded=false;this.mode='follow';this.span=this.autoSpan();this.manualScale=false;
   this.trail=[];this.count=0;this.visited=new Path2D();
   this.atlas=new Atlas(pilot.map,()=>this.refresh());
   this.box.hidden=false;
   by('mapSwitch').onclick=toggle;
   // Mobile browsers only synthesise click for the primary pointer. While
   // the first thumb flies, still accept a tap on a map control with another.
   const taps=new Map();
   this.box.addEventListener('pointerdown',e=>{
     const button=e.target.closest('button');
     if(!button||e.pointerType!=='touch'||e.isPrimary)return;
     e.preventDefault();
     taps.set(e.pointerId,{button,x:e.clientX,y:e.clientY});
   });
   this.box.addEventListener('pointercancel',e=>taps.delete(e.pointerId));
   this.box.addEventListener('pointerup',e=>{
     const down=taps.get(e.pointerId);taps.delete(e.pointerId);
     if(down&&Math.hypot(e.clientX-down.x,e.clientY-down.y)<14){
       e.preventDefault();down.button.click()
     }
   });
   const allow=(id,fn)=>by(id).onclick=()=>{
     fn();this.refresh();by('stage').focus({preventScroll:true});
   };
   allow('mapAll',()=>this.mode='valley');
   allow('mapFollow',()=>{this.manualScale=false;this.span=this.autoSpan();this.mode='follow'});
   allow('mapIn',()=>this.zoom(.55));allow('mapOut',()=>this.zoom(1/.55));
   this.dragControls();
   this.observer=new ResizeObserver(()=>this.refresh());
   this.observer.observe(this.canvas);
   document.fonts?.ready.then(()=>this.refresh());
 }
 autoSpan(){
   const p=this.pilot.pos;
   return gateSite(p.x,p.z)<145?478:2950;
 }
 reset(){
   this.trail=[];this.visited=new Path2D();this.count=0;
   this.manualScale=false;this.span=this.autoSpan();
   this.mode='follow';this.refresh()
 }
 toggle(){
   if(this.mode!=='follow'||!this.manualScale){this.span=this.autoSpan();this.manualScale=false}
   this.expanded=!this.expanded;this.mode='follow';
   const state=this.expanded,btn=this.by('mapSwitch');
   this.box.classList.toggle('expanded',state);btn.setAttribute('aria-expanded',String(state));
   btn.setAttribute('aria-label',(state?'收起':'展开')+'实时地图');
   btn.querySelector('i').innerHTML=icon(state?'collapse':'expand');
   this.refresh()
 }
 zoom(ratio,u=this.w/2,v=this.h/2){
   if(this.mode==='valley'&&ratio>1)return;
   if(this.mode==='valley')this.mode='pan';
   const last=this.scale;
   this.manualScale=true;
   this.span=clamp(this.w/last*ratio,172,Math.max(17000,this.w/this.fit));
   const s=this.w/this.span;
   if(this.mode==='pan'){
     this.x+=(u-this.w/2)*(1/last-1/s);this.z+=(v-this.h/2)*(1/last-1/s);
   }
 }
 dragControls(){
   const cv=this.canvas;
   const pointers=new Map();
   const touch=e=>({x:e.offsetX,z:e.offsetY});
   const centre=()=>{
     const [a,b]=pointers.values();
     return b?{x:(a.x+b.x)/2,z:(a.z+b.z)/2,gap:Math.max(12,distance(a,b))}:a;
   };
   cv.addEventListener('wheel',e=>{
     if(!this.expanded||!e.deltaY)return;
     e.preventDefault();
     this.zoom(Math.exp(clamp(e.deltaY*(e.deltaMode===1?.05:.003),-.49,.49)),e.offsetX,e.offsetY);
     this.refresh();
   },{passive:false});
   cv.addEventListener('pointerdown',e=>{
     if(!this.expanded||pointers.size>=2||e.button!==0)return;
     cv.setPointerCapture(e.pointerId);pointers.set(e.pointerId,touch(e));
   });
   cv.addEventListener('pointermove',e=>{
     if(!pointers.has(e.pointerId)||!this.expanded)return;
     const from=centre();pointers.set(e.pointerId,touch(e));
     const to=centre();
     if(from.x===to.x&&from.z===to.z&&from.gap===to.gap)return;
     // The point underneath a two-finger pinch stays pinned to its centre.
     this.mode='pan';this.span=this.w/this.scale;
     if(from.gap)this.zoom(from.gap/to.gap,from.x,from.z);
     this.x-=(to.x-from.x)*this.span/this.w;
     this.z-=(to.z-from.z)*this.span/this.w;this.refresh()
   });
   const release=e=>pointers.delete(e.pointerId);
   for(const evt of ['pointerup','lostpointercapture','pointercancel'])cv.addEventListener(evt,release);
 }
 refresh(){
   const cv=this.canvas;
   this.w=cv.clientWidth;this.h=cv.clientHeight;
   const d=this.dpr=clamp(devicePixelRatio||1,this.expanded?1.25:1.5,2);
   if(!this.w||!this.h)return;
   const w=Math.ceil(this.w*d),h=Math.ceil(this.h*d);
   if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;this.atlas.s=0}
   this.by('mapFollow').setAttribute('aria-pressed',String(this.mode==='follow'));
   this.by('mapAll').setAttribute('aria-pressed',String(this.mode==='valley'));
   this.update(performance.now(),true);
 }
 record(p){
   const last=this.trail.at(-1);
   if(last&&distance(p,last)<3)return;
   if(this.trail.length>3800){
     // Simplify older samples while keeping the entire journey in memory.
     this.trail=this.trail.filter((v,i)=>i>3000||!(i%2));
     this.visited=new Path2D();
     for(const q of this.trail)this.visited.lineTo(q.x,q.z);
   }
   this.trail.push({x:p.x,z:p.z});this.visited.lineTo(p.x,p.z);this.count++;
 }
 update(time,force=false,hidden=false){
   if(!force&&time-this.last<48)return;
   const p=this.pilot,loc=p.pos,w=this.w,h=this.h,big=this.expanded;
   this.last=time;
   this.record(loc);
   if(hidden||!w||!h)return;
   if(!force&&this.oldX===loc.x&&this.oldZ===loc.z&&this.oldYaw===p.yaw&&this.oldRoute===p.route&&this.oldAuto===p.glide)return;
   this.oldX=loc.x;this.oldZ=loc.z;this.oldYaw=p.yaw;this.oldRoute=p.route;this.oldAuto=p.glide;
   const fit=this.fit=Math.min((h-50)/31480,(w-54)/10760);
   const local=gateSite(loc.x,loc.z)<145;
   if(!this.manualScale&&this.mode==='follow')this.span=local?478:2950;
   let s=big?w/this.span:w/(local?436:1140);
   if(this.mode==='valley'){
     this.x=2930;this.z=2560;s=fit;
   }else if(this.mode==='follow'){
     this.x=loc.x;this.z=loc.z;
   }else{
     this.x=clamp(this.x,-2450,8310);this.z=clamp(this.z,-13180,18300);
   }
   this.scale=s;
   const c=this.ctx;
   const u=x=>w*.5+(x-this.x)*s,v=z=>h*.5+(z-this.z)*s;
   const px=u(loc.x),py=v(loc.z);
   const summary=(big?'大':'小')+'地图，上方为北，'+places[p.place].name+'附近，航向 '+north(p.yaw)+'°';
   if(this.label!==summary){this.label=summary;this.canvas.setAttribute('aria-label',summary)}
   this.canvas.dataset.east=loc.x.toFixed(1);this.canvas.dataset.south=loc.z.toFixed(1);
   this.canvas.dataset.heading=north(p.yaw);this.canvas.dataset.trail=this.count;
   this.canvas.dataset.span=(w/s).toFixed(1);
   c.setTransform(this.dpr,0,0,this.dpr,0,0);
   this.atlas.draw(c,this.x,this.z,w,h,s,this.dpr);
   if(!big){
     const mask=c.createRadialGradient(w*.5,h*.5,w*.19,w*.5,h*.5,w*.5);
     mask.addColorStop(0,'#041d2100');mask.addColorStop(.77,'#031c251b');mask.addColorStop(1,'#031a25aa');
     c.fillStyle=mask;c.fillRect(0,0,w,h);
   }
   this.route(c,px,py);
   const onChart=px>=8&&py>=8&&px<=w-8&&py<=h-8;
   if(onChart)this.sight(c,px,py);
   this.labels(c,u,v,px,py);
   if(onChart)this.marker(c,px,py,p.yaw);
   else{
     const edge=Math.min((w*.5-16)/Math.abs(px-w*.5),(h*.5-16)/Math.abs(py-h*.5));
     this.marker(c,w*.5+(px-w*.5)*edge,h*.5+(py-h*.5)*edge,Math.atan2(px-w*.5,h*.5-py)/deg,true);
   }
   this.furniture(c);
 }
 route(c,px,py){
   const p=this.pilot,s=this.scale;
   c.save();c.translate(px,py);c.scale(s,s);c.translate(-p.pos.x,-p.pos.z);
   c.lineJoin='round';c.lineCap='round';
   if(p.route){
     const end=Math.min(p.length,p.course+Math.max(2500,this.h*2.2/s));
     const interval=Math.max(9,1.5/s);
     c.beginPath();c.moveTo(p.pos.x,p.pos.z);
     for(let r=p.course+interval;r<end;r+=interval){
       const q=p.route.getPointAt(r/p.length);c.lineTo(q.x,q.z)
     }
     const tail=p.route.getPointAt(end/p.length);c.lineTo(tail.x,tail.z);
     c.setLineDash([4.5/s,4.2/s]);c.lineWidth=3.75/s;c.strokeStyle='#05292b99';c.stroke();
     c.lineWidth=1.85/s;c.strokeStyle=p.glide?'#fff5cd':'#fff6cd99';c.stroke();c.setLineDash([]);
   }
   if(this.count>1){
     c.lineWidth=4.3/s;c.strokeStyle='#162d3399';c.stroke(this.visited);
     c.lineWidth=2.5/s;c.strokeStyle='#ffb34d';c.stroke(this.visited);
   }
   c.restore();
 }
 sight(c,x,y){
   const r=this.expanded?79:this.w*.32;
   const beam=c.createRadialGradient(x,y,4,x,y,r);
   beam.addColorStop(0,'#fff4b899');beam.addColorStop(1,'#ffec9900');
   const angle=this.pilot.yaw*deg-Math.PI/2;
   c.fillStyle=beam;c.beginPath();c.moveTo(x,y);
   c.arc(x,y,r,angle-.61,angle+.61);c.closePath();c.fill();
 }
 marker(c,x,y,yaw,offscreen=false){
   c.save();c.translate(x,y);c.rotate(yaw*deg);
   const r=offscreen?6:this.expanded?(this.scale<.03?7.6:10):this.w<110?7:8.5;
   c.scale(r,r);
   c.beginPath();c.moveTo(0,-1.44);c.lineTo(.92,1.06);c.lineTo(0,.61);c.lineTo(-.92,1.06);c.closePath();
   c.lineJoin='round';c.lineWidth=.48;c.strokeStyle='rgba(5,34,40,.8)';c.stroke();
   c.lineWidth=.22;c.strokeStyle='#fffdf5';c.stroke();
   c.fillStyle=offscreen?'#fff7d4':'#ffa937';c.fill();c.restore()
 }

 labels(c,u,v,px,py){
   const {w,h,expanded:big,pilot:p,scale:s}=this;
   const nodes=this.atlas.pois.map(o=>({...o,a:u(o.x),b:v(o.z)}))
     .filter(o=>o.a>=5&&o.b>=5&&o.a<=w-5&&o.b<=h-5&&(o.idx>=0||s>(o.idx===-2?.53:.096)&&big));
   if(!big){
     const site=nodes.find(o=>o.idx===p.place);
     if(!site||w<118||site.name.length>5)return;
     const r=w/2,x=clamp(site.a,r*.85,r*1.15);
     const y=site.b>py?clamp(site.b+10,py+23,w-28):clamp(site.b-10,28,py-23);
     text(c,site.name,x,y,'#f8fff9',11);
     return;
   }
   if(s<.029&&nodes.length>2){
     // Reserve independent left and right label columns at valley scale.
     // This keeps all ten stops legible at the three-valley junction.
     for(const side of [-1,1]){
       const group=nodes.filter(n=>([3,0,1,2,6].includes(n.idx)?-1:1)===side).sort((a,b)=>a.b-b.b);
       if(!group.length)continue;
       const gap=Math.min(23,(h-43)/group.length),mid=group.reduce((sum,o)=>sum+o.a,0)/group.length;
       const col=side===-1?clamp(mid-34,84,w*.39):clamp(mid+40,w*.568,w-(w<350?125:104));
       let y=12;
       for(const n of group){n.y=Math.max(n.b,y);y=n.y+gap}
       y=h-39;
       for(let i=group.length-1;i>=0;i--){const n=group[i];n.y=Math.min(n.y,y);y=n.y-gap}
       // Redistribute clusters around their geographic centre.
       for(let i=0;i<group.length;i++){
         const n=group[i];
         if(n.y<n.b)continue;
         let k=i;
         while(k+1<group.length&&group[k+1].y-group[k].y<=gap+.5)k++;
         const shift=clamp((group[k].y-group[k].b)/2,0,Math.max(0,n.y-(i?group[i-1].y+gap:12)));
         for(let a=i;a<=k;a++)group[a].y-=shift;
         i=k;
       }
       for(const n of group){
         const active=n.idx===p.place;
         c.beginPath();c.moveTo(n.a,n.b);c.lineTo(col-7*side,n.y);c.lineTo(col,n.y);
         c.lineWidth=1;c.strokeStyle=active?'#ffd38c':'#e6f7fa9c';c.stroke();
         dot(c,n.a,n.b,3.7,'#0b2f34');dot(c,n.a,n.b,2.25,active?'#ffc263':'#efffff');
         text(c,n.name,col+side*4,n.y,active?'#ffdc97':'#efffff',Math.min(13,Math.max(10,gap-2)),side===1?'left':'right');
       }
     }
     return;
   }
   const boxes=[[px-16,py-18,px+16,py+18],[0,0,43,56],[w-54,h-136,w,h],[0,h-35,w,h]];
   const overlaps=(a,b)=>a[0]<b[2]&&a[2]>b[0]&&a[1]<b[3]&&a[3]>b[1];
   const score=o=>o.idx===p.place?0:o.idx>=0?1:2;
   for(const n of nodes.sort((a,b)=>score(a)-score(b))){
     const {a,b,name}=n,primary=n.idx>=0,active=n.idx===p.place;
     const size=primary?14:11.5,len=size*name.length;
     if(primary){dot(c,a,b,4.4,'#09292d');dot(c,a,b,2.8,active?'#ffcc6b':'#edffff')}
     const right=a+len+20<w&&a>w*.25,clearance=active&&Math.hypot(a-px,b-py)<37?30:11;
     for(const [dx,dy] of [[right?1:-1,0],[right?-1:1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]]){
       const x=a+(len*.5+clearance)*dx,y=b+dy*(clearance+12);
       const rect=[x-len*.5-4,y-11,x+len*.5+4,y+11];
       if(rect[0]<5||rect[2]>w-5||rect[1]<5||rect[3]>h-5||boxes.some(box=>overlaps(rect,box)))continue;
       text(c,name,x,y,active?'#ffe0a5':primary?'#f5ffff':'#cffaf9',size);
       boxes.push(rect);break
     }
   }
 }
 furniture(c){
   const {w,h,scale:s}=this;
   if(!this.expanded){
     const r=w/2;
     c.save();c.translate(r,r);
     c.strokeStyle='#ffffff90';c.lineWidth=1.35;
     for(let i=0;i<36;i++){
       if(i!==0){c.beginPath();c.moveTo(0,4-r);c.lineTo(0,(i%9?6:10)-r);c.stroke()}
       c.rotate(tau/36)
     }
     c.restore();
     text(c,'N',r,11.5,'#fffbed',w<112?9:11,'center','Arial,sans-serif');
     return;
   }
   // Scale in metres in the scene's horizontal plane.
   const span=[10,20,50,100,200,500,1000,2000,5000,10000,20000].filter(d=>d*s<w*.225).at(-1)??10;
   const width=span*s;
   const fade=c.createLinearGradient(0,h-54,0,h);fade.addColorStop(0,'#031f2500');fade.addColorStop(1,'#031f25df');
   c.fillStyle=fade;c.fillRect(0,h-54,w,54);
   c.beginPath();c.moveTo(15,h-16);c.lineTo(15,h-12);c.lineTo(15+width,h-12);c.lineTo(15+width,h-16);
   c.strokeStyle='#effbfa';c.lineWidth=1.4;c.stroke();
   text(c,span>=1000?span/1000+' km':span+' m',15,h-25,'#f0fcf9',10.5,'left','Arial,sans-serif');
   let x=w-14;
   for(const [label,color,dash] of [['航迹','#ffbb52',false],['航线','#fff6d3',true],['公路','#e8d8ae',false]]){
     if(dash&&!this.pilot.route)continue;
     text(c,label,x,h-18,'#f2fcfa',11,'right');
     c.beginPath();c.moveTo(x-45,h-18);c.lineTo(x-28,h-18);
     c.strokeStyle=color;c.lineWidth=2.4;c.setLineDash(dash?[4,2.5]:[]);c.stroke();c.setLineDash([]);
     x-=58
   }
   text(c,'N',23,16,'#fffcf0',12,'center','Arial,sans-serif');
   c.beginPath();c.moveTo(23,24);c.lineTo(28,39);c.lineTo(23,36);c.lineTo(18,39);c.closePath();
   c.fillStyle='#fffdfa';c.strokeStyle='#142b2c';c.lineWidth=1.6;c.stroke();c.fill();
 }
}
