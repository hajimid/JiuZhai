// Keep the camera a lens-length away from the actual gate, roof, queues
// and vehicles. Build a small local index so the check runs without WebGL.
import {Group,MeshBasicMaterial,Triangle,Vector3} from 'three';
import {Landmarks} from '../src/landmarks.js';
import {gateY,world,local,sitePoint,busRoads,lanes,coaches,shelterTop,streamAxis,sitePlan} from '../src/station.js';
import {stations,clearance} from '../src/stationFlight.js';
import {Pilot} from '../src/pilot.js';
import {strict as assert} from 'node:assert';
export function testTerminal(map){
 const lm=new Landmarks({map,world:new Group(),material:()=>new MeshBasicMaterial()});
 lm.update(sitePoint(0,3,50));
 const contacts=new Map(),tri=new Triangle(),pt=new Vector3(),cell=(x,z)=>Math.floor(x*.5)*65536+Math.floor(z*.5);
 let count=0;
 const {floor,min,max}=Math;
 for(const obj of lm.root.children){
   const g=obj.geometry,m=g.boundingSphere;
   if(m.center.distanceTo(sitePoint(0,0,100))>m.radius+341)continue;
   const attr=g.attributes.position.data.array;
   for(let i=0;i<attr.length;i+=21){
     const x=attr[i],y=attr[i+1],z=attr[i+2];
     const a=attr[i+7],b=attr[i+8],c=attr[i+9];
     const d=attr[i+14],e=attr[i+15],f=attr[i+16];
     assert.ok(Number.isFinite(x+y+z+a+b+c+d+e+f));
     const upper=max(y,b,e),lower=min(y,b,e);
     if(upper<gateY+.74||lower>gateY+84)continue;
     // Keep the stream and the west bank open, including former piers,
     // walkway and outbuilding footprints. Vegetation and bank stones
     // belong to separate meshes and can grow along the water.
     const [u,v]=local((x+a+d)/3,(z+c+f)/3);
     assert.ok(!(u< -72&&u> -131&&v>81&&v<126),'structure over west bank');
     const entry={attr,i,lower,upper};count++;
     for(let s=floor((min(x,a,d)-.784)*.5);s<=floor((max(x,a,d)+.784)*.5);s++){
       for(let t=floor((min(z,c,f)-.784)*.5);t<=floor((max(z,c,f)+.784)*.5);t++){
         const hash=s*65536+t;
         if(!contacts.has(hash))contacts.set(hash,[]);
         contacts.get(hash).push(entry);
       }
     }
   }
 }
 function nearest(q){
    let dist=.78,kind=-1;
    const list=contacts.get(cell(q.x,q.z));
    if(list)for(const {attr,i,lower,upper} of list){
      if(upper+dist<q.y||lower-dist>q.y)continue;
      tri.a.fromArray(attr,i);tri.b.fromArray(attr,i+7);tri.c.fromArray(attr,i+14);
      tri.closestPointToPoint(q,pt);
      const d=pt.distanceTo(q);
      if(d<dist){kind=attr[i+6];dist=d}
    }
    return [dist,kind];
 }
 assert.ok(shelterTop(-2.25,99)>6.5&&shelterTop(-2.25,99)<7);
 assert.ok(shelterTop(-2.25,130)>12);
 assert.equal(shelterTop(-2.25,-50),0);
 for(let v=-92;v<298;v+=3){
   const s={};
   map.sample(...sitePlan(streamAxis(v),v),s);
   assert.ok(s.w>s.h,'dry stream at '+v);
 }
 assert.equal(coaches.filter(x=>x.type===0).length,16);
 assert.equal(coaches.filter(x=>x.type===1).length,6);
 assert.equal(new Set(coaches.map(c=>c.id)).size,coaches.length);
 for(const [level,path] of busRoads.entries()){
    for(const [u,h,v,a] of path){
      for(const r of [-1,0,1]){
        const w=r*(lanes[level]-.08);
        const [x,y,z]=world(u-w*Math.sin(a),h,v+w*Math.cos(a));
        const road=map.floor(x,z);
        assert.ok(road<y,'covered loading road at '+[level,u,v,road-y].join('/'));
      }
    }
 }
 const p=new Pilot(map);
 assert.equal(p.place,9);
 assert.equal(p.station,0);
 assert.equal(stations.length,10);
 const failures=[];
 for(let i=0;i<stations.length+4;i++){
    const viaRamp=i===stations.length+3;
    const free=i>=stations.length&&!viaRamp,k=viaRamp?0:i%stations.length;
    p.goto(9,false,k);
    if(free)p.press('KeyW');else p.auto(viaRamp);
    let lastHeight=p.pos.y,closest=Infinity,hit=[],margins=0,seconds=0;
    for(let j=0;j<60*125;j++){
       p.tick(1/60);
       const q=p.camera().pos;
       const [u,v]=local(q.x,q.z);
       if(v>(free?181:269))break;
       seconds=j/60;
       const [lo,hi]=clearance(q.x,q.z,lastHeight);
       if(q.y<lo-.164||q.y>hi+.164)margins++;
       lastHeight=p.pos.y;
       const [dist,kind]=nearest(q);
       if(dist<closest){
         closest=dist;hit=[seconds,u,q.y-gateY,v,kind].map(n=>Number(n.toFixed(2)));
       }
    }
    let name=stations[k].id+(free?' W':viaRamp?' via ramp':' G');
    if(closest<.41||margins||seconds>123.99)failures.push({name,closest,hit,margins,seconds});
    if(process.env.TRACE)console.log(name,closest.toFixed(3),hit.join('/'),margins,Math.round(seconds));
 }
 assert.deepEqual(failures,[]);
 console.log('Terminal passed 11 automatic and 3 manual flights,',count,'triangles, both loop roads and',coaches.length,'coaches.');
}
