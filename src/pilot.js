import {falls,margin} from './shelves.js';
import * as T from 'three';
import {clamp,smooth,deg,lerp,damp,gateSite} from './data.js';
import {world as arch,gateY,local} from './station.js';
import {clearance,departureAt,entryTrack,placeOnTrack,stations} from './stationFlight.js';

// local coordinates: x east, y altitude in metres, z south. Headings are clockwise from north.
export const places=[
 {name:'五花海',area:'日则沟',view:[66,2542,-94,201,-6,68],center:[-38,113],tag:'湖心沉木'},
 {name:'熊猫海',area:'日则沟',view:[-445,2685,1134,201,-9,63],center:[-585,1451],tag:'峡谷深蓝'},
 {name:'箭竹海',area:'日则沟',view:[-722,2675,2263,173,-8,64],center:[-659,2639],tag:'竹林碧水'},
 {name:'珍珠滩瀑布',area:'日则沟',view:[625,2431,-887,203,0,60],center:[575,-805],tag:'钙华叠瀑'},
 {name:'镜海',area:'日则沟',view:[1475,2374,-55,82,1,62],center:[1610,-89],tag:'倒映雪峰'},
 {name:'诺日朗瀑布',area:'沟谷交汇处',view:[2382,2360,-484,155,-12,52],center:[2409,-415],tag:'林间飞瀑'},
 {name:'犀牛海',area:'树正沟',view:[1402,2359,-2190,342,-8,65],center:[1332,-2749],tag:'长湖映彩'},
 {name:'树正群海',area:'树正沟',view:[1734,2567,-4172,23,-34,52],center:[1844,-4487],tag:'树堤叠翠'},
 {name:'长海',area:'则查洼沟',view:[4905,3148,13038,179,-9,61],center:[4944,13994],tag:'高山冰湖'},
 {name:'游客检票入口',area:'沟口',view:stations[0].view,center:[3552,-11938],tag:'游客集散中心'}
];
// Eye-level compositions share one continuous model with the aerial views.
export const nearViews=[
 [-201,2467,144,286,-12,64],
 [-585,2579,1383,187,2,56],
 [-720,2632,2430,160,1,63],
 [515,2424,-868,144,-1,54],
 [1569,2371,-98,282,-2,56],
 [2476,2342,-477,207,1,64],
 [1256,2304,-2768,175,1,58],
 [1953,2227,-4547,33,-4,56],
 [4926,3106,13331,167,0,54],
 stations[1].view,
];
const P=(...a)=>new T.Vector3(...a);
const yawOf=v=>Math.atan2(v.x,-v.z)/deg;
const pitchOf=v=>Math.atan2(v.y,Math.hypot(v.x,v.z))/deg;
const delta=(a,b)=>((b-a+540)%360+360)%360-180;
const yawNorm=x=>((x%360)+360)%360;
const order=[0,1,2,3,4,5,6,7,9,8];
const itineraries=[
 // Across Five Flower Lake. The first descent levels off a few metres above the water.
 [[38,2532,-29],[9,2502,47],[-32,2473,112],[-73,2466.7,172],[-117,2468,224],[-163,2490,288],[-235,2514,373],[-314,2552,512],[-352,2593,737],[-408,2660,994]],
 [[-507,2640,1285],[-571,2593,1450],[-624,2580,1593],[-638,2591,1711],[-601,2634,1901],[-626,2665,2075]],
 [[-724,2641,2426],[-655,2636,2599],[-630,2652,2760],[-611,2714,2904],[-753,2795,3048],[-917,2865,3011],[-988,2895,2761],[-903,2860,2525],[-762,2821,2280],[-598,2771,1860],[-515,2716,1490],[-477,2670,1223],[-364,2638,926],[-288,2587,668],[-150,2555,391],[-78,2524,184],[32,2502,83],[144,2494,-42],[210,2496,-166],[346,2507,-302],[472,2496,-466],[536,2470,-634],[542,2450,-756],[525,2441,-813],[523,2438,-875],[559,2433,-907]],
 // A lateral sweep across the limestone shelves before the flight to Mirror Lake.
 [[670,2435,-859],[738,2456,-789],[829,2453,-655],[913,2427,-521],[1074,2412,-349],[1223,2396,-205],[1344,2380,-90]],
 [[1678,2371,-75],[1903,2378,-103],[2082,2400,-152],[2207,2395,-204],[2308,2381,-257],[2414,2371,-380],[2461,2361,-462],[2449,2355,-512]],
 [[2332,2357,-560],[2320,2383,-721],[2230,2393,-950],[2098,2395,-1205],[1890,2391,-1528],[1784,2370,-1867],[1612,2360,-2086]],
 [[1344,2316,-2378],[1313,2306,-2633],[1267,2314,-2892],[1173,2344,-3108],[1146,2356,-3352],[1252,2379,-3614],[1413,2452,-3892],[1586,2528,-4052]],
 // Aerial view of the tree-lined terraces, then down the reed channel to the park entrance.
 [[1848,2513,-4356],[1954,2422,-4616],[2022,2311,-4820],[1992,2249,-5048],[2074,2230,-5209],[2107,2241,-5403],[2268,2265,-5676],[2486,2251,-6064],[2642,2240,-6270],[2860,2262,-6618],[3016,2293,-6940],[3304,2307,-7187],[3580,2352,-7522],[3683,2406,-8103],[4046,2357,-9006],[4304,2325,-9944],[4281,2256,-10641],[4120,2188,-11274],[3901,2165,-11796],[3647,2140,-12178],[3470,2106,-12273],[3390,2087,-12214],arch(-3,61,-190),arch(-1,33,-112),arch(0,12.5,-79),arch(-1,5.6,-63.3)],
 // Follow the bend of Long Lake and sweep back along Zechawa.
 [[4968,3132,13332],[4987,3115,13552],[5012,3106,13795],[5052,3107,14071],[5086,3114,14334],[4923,3155,14656],[4708,3208,14951],[4572,3214,15243],[4300,3298,15701],[4159,3368,16164],[4249,3477,16624],[4458,3584,16934],[4685,3646,16989],[4735,3658,16792],[4590,3583,16424],[4445,3549,15961],[4677,3513,15442],[4960,3471,14579],[5062,3388,13914],[5021,3254,13207],[4807,3171,12594],[4568,3119,11828],[4336,3081,10803],[4070,3011,9514],[3933,2996,7954],[3824,3009,6527],[3620,2961,5290],[3691,2884,4234],[4056,2817,3398],[3846,2805,1807],[3232,2800,749],[2632,2797,190],[2135,2809,-209],[1485,2874,-517],[895,2808,-611],[477,2690,-519],[242,2609,-308],[124,2564,-202]],
 // Approach the ticket gates at walking height. The opening between the columns is kept clear.
 [...entryTrack,[3721,2110,-11667],[4042,2200,-11221],[4295,2300,-10600],[4129,2420,-9384],[3770,2451,-8220],[3517,2527,-7377],[2750,2577,-6333],[2248,2633,-5488],[1840,2690,-4174],[1488,2710,-2988],[1774,2636,-1653],[2187,2592,-834],[2698,2605,-138],[3363,2616,942],[3908,2651,2041],[4100,2677,3098],[3772,2673,4365],[3594,2750,5289],[3757,2815,6668],[3974,2861,7996],[4126,2913,9488],[4257,3041,10376],[4536,3053,11630],[4808,3100,12551],[4876,3157,12876],[4895,3152,12958]]
];
// Start at the close-up, then join the main itinerary in front of the lens.
// The turns on Mirror and Rhino Lakes fit within the water boundary.
const lowLaunch=[
 [5,[-202,2467.8,162],[-183,2468.9,192],[-162,2473,225]],
 [2,[-593,2578.4,1451]],
 [1,[-692,2633,2507]],
 [0,[546,2428,-877],[591,2431,-888],[632,2432,-881]],
 [0,[1522,2371,-106],[1478,2376,-93],[1465,2380,-55],[1504,2374,-34],[1574,2371,-46]],
 [0,[2448,2346,-499],[2385,2349,-507]],
 [2,[1265,2304,-2698],[1295,2307,-2651],[1344,2311,-2671],[1351,2307,-2729],[1312,2305,-2805]],
 [2,[1976,2226,-4586],[1994,2230,-4645],[1999,2262,-4738]],
 [1,[4951,3106,13444]]
];
function localMinimum(map,x,z,auto=false){
 let a={};map.sample(x,z,a);
 const site=gateSite(x,z);
 if(site<36)return Math.max(a.w,a.h)+1.73+((auto?22:16.2)+.09)*smooth(-5,36,site);
 let bank=a.w?smooth(-2.54,.815,a.h-a.w):1;
 let floor=Math.max(a.h,a.w);
 if(z< -359&&z> -907){
   const f=falls[x<1480?0:1];
   const d=margin(f,x)-z;
   if(Math.abs(x-f.x)<f.r+2&&d> -5&&d<31){
    const spout=f.y+1.57-f.h*smooth(5,27,d);
    floor=Math.max(floor,spout);
   }
 }
 let clearance=bank*(auto?22:16.2)+1.82;
 if(a.q>.35)clearance+=a.q*2.4*smooth(.35,.63,a.q);
 if(a.w&&a.q>0)clearance+=3.65*smooth(.067,.65,a.w-a.h)*smooth(0,.18,a.q);
 if(a.road<9&&!auto)clearance=lerp(2.34,clearance,smooth(-.63,8.4,a.road));
 return floor+clearance;
}
// A smooth envelope avoids climbs starting in the middle of a cliff.
function makeRoute(map,start,place,viaRamp){
  let raw=[start.clone()];
  const departureGate=place===9?departureAt(start,viaRamp):null;
  const departure=lowLaunch[place]&&start.distanceTo(P(...nearViews[place]))<7.5?lowLaunch[place]:null;
  for(let i=0;i<places.length;i++){
   const stage=(i+order.indexOf(place))%order.length,k=order[stage];
   const waypoints=(i===0&&departure)?[...departure.slice(1),...itineraries[k].slice(departure[0])]:itineraries[k];
   if(i===0&&departureGate){
     raw.push(...departureGate.path);
     for(const a of waypoints.slice(entryTrack.length))raw.push(P(...a));
   }else for(let item of waypoints)raw.push(P(...item));
   raw.push(P(...places[order[(stage+1)%order.length]].view));
  }
  // When taking off away from a preset, join at a nearby point along the route.
  if(!departureGate&&!departure&&start.distanceTo(P(...places[place].view))>110){
    let nearest=1,best=Infinity;
    for(let i=1;i<raw.length;i++){
     const d=raw[i].distanceToSquared(start);
     if(d<best){best=d;nearest=i}
    }
    raw=[start.clone(),...raw.slice(nearest),...raw.slice(1,nearest)];
    if(raw[1].distanceTo(start)<21)raw.splice(1,1);
  }
  const curve=new T.CatmullRomCurve3(raw,false,'centripetal');
  curve.arcLengthDivisions=raw.length*50;
  const n=Math.ceil(curve.getLength()/4);
  const pts=curve.getSpacedPoints(n);
  const ungraded=Float32Array.from(pts,q=>q.y);
  for(let i=0;i<pts.length;i++){
    const q=pts[i];
    let floor=localMinimum(map,q.x,q.z,true);
    for(let dx of [-8,0,8])for(let dz of [-8,0,8])floor=Math.max(floor,localMinimum(map,q.x+dx,q.z+dz,true)-.07*Math.hypot(dx,dz));
    q.y=Math.max(q.y,floor);
  }
  for(let i=n-1;i>=0;i--)pts[i].y=Math.max(pts[i].y,pts[i+1].y-2.19);
  for(let i=1;i<=n;i++)pts[i].y=Math.max(pts[i].y,pts[i-1].y-2.13);
  for(let t=0;t<28;t++){
    for(let i=1;i<n;i++){
      const q=pts[i];
      q.y=Math.max(q.y-.046,.27*(pts[i-1].y+pts[i+1].y)+q.y*.46);
    }
  }
  for(let i=0;i<26;i++)pts[i].y=lerp(start.y,pts[i].y,smooth(0,departure?12:26,i));
  for(let i=0;i<=n;i++)placeOnTrack(pts[i],ungraded[i]);
  // The plaza constraint must never snap a free-flight camera onto a rail.
  const shift=start.y-pts[0].y;
  if(shift)for(let i=0;i<8;i++)pts[i].y+=shift*(1-smooth(0,8,i));
  const path=new T.CatmullRomCurve3(pts,false,'catmullrom',.5);
  path.arcLengthDivisions=n*2;
  return path;
}
export const controls=new Set(['KeyW','KeyS','KeyA','KeyD','KeyQ','KeyE','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','KeyI','KeyO','Space','KeyZ','KeyX']);
export class Pilot{
 constructor(map){
   this.map=map;this.key=new Set();this.touch={x:0,y:0,up:0,forward:0};
   this.pos=P();this.vel=P();this.t=0;this.place=0;this.move=0;this.glide=false;this.speedFactor=1;this.turnFactor=1;
   this.goto(9)
 }
 get speed(){return this.vel.length()}
 get agl(){return this.pos.y-this.map.floor(this.pos.x,this.pos.z)}
 closest(){
   let best=1e8,num=this.place;
   for(let i=0;i<places.length;i++){
    const a=places[i],d=Math.hypot(a.center[0]-this.pos.x,a.center[1]-this.pos.z);
    if(d<best){best=d;num=i}
   }
   return num;
 }
 goto(k,near=false,station=near?1:0){
   this.station=k===9&&stations[station]?station:0;
   this.closeView=k===9?this.station===1:near;
   const a=k===9?stations[this.station].view:near?nearViews[k]:places[k].view;
   this.place=k;this.pos.set(...a);
   this.key.clear();this.stop();
   this.yaw=a[3];this.pitch=a[4];this.fov=this.baseFov=a[5]??65;this.roll=this.yawSpeed=this.pitchSpeed=this.offsetX=this.offsetY=0;
   this.angles();
 }
 angles(){
   const yaw=this.yaw*deg,pitch=this.pitch*deg;
   this.front=P(Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),-Math.cos(yaw)*Math.cos(pitch));
   this.right=P(Math.cos(yaw),0,Math.sin(yaw));
 }
 stop(){
   this.vel.set(0,0,0);this.glide=false;this.route=null;this.roll=0;this.yawSpeed=this.pitchSpeed=0;
   this.touch={x:0,y:0,up:0,forward:0};
 }
 takeOver(){this.glide=false;this.route=null}
 press(key){
  if(key!=='KeyI'&&key!=='KeyO')this.takeOver();
  if(key==='Space'){this.stop();this.offsetX=this.offsetY=0}
  this.key.add(key);
 }
 drag(dx,dy){
   this.takeOver();this.offsetX-=dx;this.offsetY+=dy;
 }
 auto(viaRamp=false){
   if(this.glide){this.glide=false;this.vel.setScalar(0);this.yawSpeed=this.pitchSpeed=0;return;}
   if(!this.route){
    this.route=makeRoute(this.map,this.pos,this.closest(),viaRamp);this.length=this.route.getLength();this.course=0;
   }
   this.offsetX=this.offsetY=0;
   for(const key of this.key)if(key!=='KeyI'&&key!=='KeyO')this.key.delete(key);
   this.glide=true;this.pathSpeed=0;
 }
 tick(dt){
   const previousAltitude=this.pos.y;
   this.t+=dt;
   const k=code=>this.key.has(code)?1:0;
   const fast=k('KeyI'),slow=k('KeyO');
   const ratio=fast?2.38:slow?.27:1;
   const maxSpeed=ratio*this.speedFactor;
   if(this.glide&&this.route){
    let path=this.route;
    let sampled=meters=>path.getPointAt(clamp(meters/this.length));
    let start=this.course,pre=this.yaw;
    let near=sampled(start+22),far=sampled(start+94);
    let shape=1-clamp((near.clone().sub(this.pos).normalize().dot(far.clone().sub(near).normalize())+.4)/1.4);
    let speed=(13.4+smooth(1.5,71,this.agl)*14.9+smooth(84,347,this.agl)*27.4)*maxSpeed*(1-clamp(shape*1.46,0,.5));
    speed=Math.min(speed,Math.sqrt(Math.max(0,2*(this.length-start)*10)));
    const gate=gateSite(this.pos.x,this.pos.z);
    const plaza=(1-smooth(-6,37,gate))*(1-smooth(2016,2054,this.pos.y));
    // Cruise through the indoor aisles and ease over the loading edge.
    // Avoid slowing to a crawl where the path curves back over the island.
    if(gate<41){
      const [,v]=local(this.pos.x,this.pos.z),h=this.pos.y-gateY;
      const aisle=3.65+1.29*smooth(22,62,v)-1.26*smooth(98,142,v);
      const pace=lerp(aisle,5.5,smooth(152,202,v))+.66*smooth(29,48,h);
      const influence=(1-smooth(-6,39,gate))*(1-smooth(32,64,h))*smooth(-122,-49,v)*(1-smooth(225,268,v));
      speed=lerp(speed,pace*maxSpeed,influence);
    }
    this.pathSpeed=damp(this.pathSpeed,speed,1.36,dt);
    this.course=clamp(start+this.pathSpeed*dt,0,this.length);
    const next=sampled(this.course);
    this.vel.copy(next).sub(this.pos).divideScalar(Math.max(.0000001,dt));
    this.pos.copy(next);
    let look=sampled(this.course+clamp(this.pathSpeed*2.45,31,94)*(gate<42&&this.pos.y<gateY+76?.572:1));
    let vector=look.sub(this.pos);
    
    let targetPitch=clamp(pitchOf(vector)*.81-2.4-smooth(100,310,this.agl)*9,-38,13);
    let targetYaw=yawOf(vector);
    if(plaza>.001){
     let [u,front]=local(this.pos.x,this.pos.z);
     let horizon=lerp(3.41,1.12,smooth(3,15,front))+1.59*smooth(30,57,front);
     const inside=1-smooth(5.1,9.25,this.pos.y-gateY);
     targetPitch=lerp(targetPitch,horizon,plaza*inside*(1-smooth(145,165,front)));
    }
    if(gate<40){
      const [u,v]=local(this.pos.x,this.pos.z),h=this.pos.y-gateY;
      // A moving point of interest pans across the green buses, down the
      // inside curve and back to the pair of stacked loading platforms.
      const weight=smooth(142,155,v)*(1-smooth(49,68,h))*(1-smooth(224,250,v));
      if(weight>.001){
        const returning=(1-smooth(-18,6,u))*smooth(32,45,h);
        const sweep=smooth(150,176,v)*(1-smooth(182,223,v))*(1-returning);
        const back=lerp(smooth(177,220,v),1,returning);
        const target=P(...arch(-3.3-33.61*sweep,2.28+4.32*back+1.94*sweep,
          169+12.34*sweep-20*back)).sub(this.pos);
        const tilt=clamp(pitchOf(target),-38,2.8);
        const dir=yawOf(target);
        // Enter the shot on the same side of the island at all speeds.
        targetYaw+=delta(targetYaw,dir)*weight;
        targetPitch=lerp(targetPitch,tilt,weight);
      }
    }
    const pearl=new T.Vector3(572,2420,-810),nuo=new T.Vector3(2417,2341,-426);
    for(let point of [pearl,nuo]){
     let toward=point.clone().sub(this.pos),w=(1-smooth(86,189,toward.length()))*smooth(13,60,toward.z);
     targetYaw+=delta(targetYaw,yawOf(toward))*w;targetPitch=lerp(targetPitch,pitchOf(toward)+2,w);
    }
    const panLimit=gate<38?lerp(20,33,smooth(36,94,this.pos.y-gateY)):33;
    const demand=clamp(delta(this.yaw,targetYaw)*1.83,-panLimit,panLimit);
    this.yawSpeed=damp(this.yawSpeed,demand,6.24,dt);
    this.yaw=yawNorm(this.yaw+this.yawSpeed*dt);
    this.pitch=damp(this.pitch,targetPitch,1.96,dt);
    const rate=clamp(delta(pre,this.yaw)/Math.max(dt,.001),-49,49);
    this.roll=damp(this.roll,clamp(rate*.287,-12,12),2.8,dt);
    if(this.course>=this.length-.29){this.stop();this.place=this.closest()}
   }else{
    const forward=k('KeyW')-k('KeyS')+this.touch.forward;
    const strafe=k('KeyD')-k('KeyA')+this.touch.x;
    const vertical=k('KeyE')-k('KeyQ')+this.touch.up;
    const yawAxis=k('ArrowRight')-k('ArrowLeft'),pitchAxis=k('ArrowUp')-k('ArrowDown');
    // In degrees per second, with the same throttle as WASD. The braking
    // time is shorter than the ease-in so a selected composition holds.
    const pan=clamp(maxSpeed,.125,1.56)*this.turnFactor;
    const ramp=(v,target)=>damp(v,target,target===0?5.94:target*v<0?4.27:2.78,dt);
    this.yawSpeed=ramp(this.yawSpeed,yawAxis*20*pan);
    this.pitchSpeed=ramp(this.pitchSpeed,pitchAxis*14*pan);
    if(!yawAxis&&Math.abs(this.yawSpeed)<.025)this.yawSpeed=0;
    if(!pitchAxis&&Math.abs(this.pitchSpeed)<.025)this.pitchSpeed=0;
    let s=1-Math.exp(-18*dt);
    this.yaw=yawNorm(this.yaw+this.yawSpeed*dt+this.offsetX*s);
    this.pitch=clamp(this.pitch+this.pitchSpeed*dt+this.offsetY*s,-85,84);
    this.offsetX*=1-s;this.offsetY*=1-s;
    this.angles();
    const desired=this.front.clone().multiplyScalar(forward).addScaledVector(this.right,strafe*.827);
    desired.y+=vertical*.702;
    desired.divideScalar(Math.max(1,desired.length()));
    const lift=1+.33*smooth(80,315,this.agl)-.759*(1-smooth(-16,4,gateSite(this.pos.x,this.pos.z)))*(1-smooth(2009,2022,this.pos.y));
    const dive=1+.22*clamp(-this.front.y*forward);
    desired.multiplyScalar(24.5*maxSpeed*lift*dive);
    if(k('Space'))desired.setScalar(0);
    let rate=k('Space')?12:desired.lengthSq()<.08?3.56:2.34;
    this.vel.lerp(desired,1-Math.exp(-rate*dt));
    if(this.vel.lengthSq()<.002)this.vel.set(0,0,0);
    const bank=(k('KeyX')-k('KeyZ'))*19+strafe*7.3+clamp((this.yawSpeed+this.offsetX*9)*.197,-13,13)*smooth(2,18,this.speed);
    this.roll=damp(this.roll,bank,4.31,dt);
    this.pos.addScaledVector(this.vel,dt);
   }
   let p=this.pos;
   let oldX=p.x,oldZ=p.z;
   p.x=clamp(p.x,-2450,8310);p.z=clamp(p.z,-13180,18300);
   if(oldX!==p.x)this.vel.x=0;
   if(oldZ!==p.z)this.vel.z=0;
   if((oldX!==p.x||oldZ!==p.z)&&!this.atEdge)this.atEdge=true;
   else if(p.x>-2442&&p.x<8302&&p.z>-13171&&p.z<18291)this.atEdge=false;
   let safe=this.minimum(p);
   if(!this.glide){
    let top=Infinity;
    if(gateSite(p.x,p.z)<10&&previousAltitude<gateY+31){
      const limits=clearance(p.x,p.z,previousAltitude);
      safe=Math.max(safe,limits[0]);top=Math.max(safe,limits[1]);
    }
    let future=safe;
    for(let t of [.23,.48,.75,1.1]){
     let q=p.clone().addScaledVector(this.vel,t);
     future=Math.max(future,this.minimum(q)-5*t*t);
     if(gateSite(q.x,q.z)<10&&previousAltitude<gateY+31){
       const limits=clearance(q.x,q.z,previousAltitude);
       future=Math.max(future,limits[0]-5*t*t);
       const ahead=limits[1]+3.3*t*t;
       if(ahead<p.y&&ahead>=safe)p.y=damp(p.y,ahead,3.26,dt);
     }
    }
    if(future>p.y)p.y=damp(p.y,Math.min(top,future),5.15,dt);
    if(p.y>top){p.y=top;this.vel.y=Math.min(0,this.vel.y)}
   }
   if(p.y<safe){p.y=safe;this.vel.y=Math.max(this.vel.y,0)}
   if(p.y>4630){p.y=4630;this.vel.y=Math.min(this.vel.y,0)}
   this.fov=damp(this.fov,this.baseFov+7.1*smooth(7,72,this.speed),2.4,dt);
   this.place=this.closest();
 }
 minimum(p){
  return localMinimum(this.map,p.x,p.z,false);
 }
 camera(){
   const e=clamp(this.speed/52);
   const wobble=.113*e;
   let pos=this.pos.clone();pos.y+=wobble*(Math.sin(2*this.t)+.34*Math.cos(4.71*this.t));
   return {pos,yaw:this.yaw+Math.cos(this.t*2.1)*wobble,pitch:this.pitch+.87*wobble*Math.sin(this.t*1.33),roll:this.roll+.64*wobble*Math.sin(this.t*2.73),fov:this.fov};
 }
}
