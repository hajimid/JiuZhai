// Run with Node.js after the build. No network access.
import {readFileSync as read} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {strict as assert} from 'node:assert'
import {tracks} from '../src/music.js'
import {Pilot,places,nearViews,controls} from '../src/pilot.js'
import {Valley} from '../src/data.js'
import {testRoads} from './roads-test.mjs'
import {testTerminal} from './terminal-test.mjs'
import {signMesh} from '../src/sign.js'
const load=name=>read(new URL('../dist/'+name,import.meta.url));
const asset=name=>load('assets/'+name)
for(const html of ['index.html','sources.html','style.css']){
 for(const [,name] of load(html).toString().matchAll(/(?:src="|href="|url\(')([^"']+)/g)){
  if(name!=='./'&&!name.startsWith('https:'))assert.ok(load(name).length>30,name)
 }
}
for(let i=0;i<20;i++)assert.equal(asset('view'+i+'.webp').toString('ascii',8,12),'WEBP');
for(const key of ['trees','sunny','cloud','dusk','earth','earthn','stone','stonen','leaf','bark','moss','noise','canopy','cliff','light','pebble','sprays','boards','irradiance','terminal'])assert.ok(asset(key+'.webp').length>0)
assert.ok(WebAssembly.validate(asset('valley.wasm')))
assert.equal(asset('relief.webp').toString('ascii',8,12),'WEBP')
assert.deepEqual(tracks.map(v=>v[1]),['intro','01','02-2','02-6','02-9','ending'])
for(const [,name] of tracks){
 const buf=load('music/'+name+'.mp3')
 assert.ok(buf.length>700000)
 assert.equal(buf.toString('ascii',0,3),'ID3')
 let start=0;for(const n of buf.subarray(6,10))start=start*128+n;
 assert.equal(buf.readUInt16BE(start+10)&0xffe0,0xffe0)
}
assert.equal(signMesh.length,3);
for(const [points,indices,paths] of signMesh){
 assert.ok(points.length>80&&indices.length>120&&paths.length>1);
 assert.ok(indices.every(i=>i>=0&&i<points.length));
}
const map=new Valley(JSON.parse(asset('valley.json')),...['ridges','valley','shores'].map(k=>gunzipSync(asset(k+'.bin'))));
const pilot=new Pilot(map);
assert.equal(pilot.place,9);
testRoads(map);
testTerminal(map);
assert.equal(places.length,10);assert.equal(nearViews.length,places.length);
assert.equal(map.ports.length,4);assert.ok(map.roads.length>=12);
let total=0,sections=0;
for(const [idx,path] of map.roads.entries())for(let j=1;j<path.length;j++){
 const [x,y,z]=path[j],[a,h,b]=path[j-1],len=Math.hypot(x-a,z-b),p={};
 assert.ok(len>0&&Math.abs(h-y)/len<.168);
 for(let r of [0,1,-1]){
  const w=(map.meta.roadInfo[idx].width-.38)*r;
  map.sample(x+(z-b)*w/len,z+(a-x)*w/len,p)
  assert.ok(Math.max(p.w,p.h)<y+(r?.04:-.02),'covered road '+idx+' at '+j);
  sections++;
 }
 total+=len;
}
for(const near of [false,true])for(let i=0;i<places.length;i++){
 pilot.goto(i,near);assert.equal(pilot.closest(),i);
 assert.ok(pilot.pos.y>=pilot.minimum(pilot.pos));
 pilot.auto();
 const p=pilot.pos.clone();let last=0;
 for(let t=0;t<1200;t++){
  let h=pilot.pos.y;
  pilot.tick(1/60);
  const v=(pilot.pos.y-h)*60;
  assert.ok(Number.isFinite(pilot.yaw+pilot.pitch+pilot.speed));
  assert.ok(pilot.agl>=1.69);
  if(t<200)assert.ok(Math.abs(v-last)<2.5,'abrupt climb at '+places[i].name);
  last=v;
 }
 assert.ok(pilot.pos.distanceTo(p)>10);
 pilot.press('KeyW');assert.equal(pilot.glide,false);
}
// Both speed modifiers leave the route active and have no side effects
// on the base throttle or the smoothly ramped angular response.
assert.ok(controls.has('KeyI')&&controls.has('KeyO'))
for(const obsolete of ['ShiftLeft','ShiftRight','KeyC'])assert.ok(!controls.has(obsolete))
for(const [key,multiplier] of [['KeyI',1.56],['KeyO',.27]]){
 pilot.goto(0);pilot.press(key);pilot.press('ArrowUp');pilot.press('ArrowRight');
 for(let j=0;j<225;j++)pilot.tick(1/60)
 assert.ok(Math.abs(pilot.yawSpeed-20*multiplier)<.05&&Math.abs(pilot.pitchSpeed-14*multiplier)<.05)
}
pilot.goto(0);pilot.auto();pilot.press('KeyI')
for(let j=0;j<150;j++)pilot.tick(1/60)
let accelerated=pilot.speed
pilot.key.delete('KeyI');pilot.press('KeyO')
for(let j=0;j<150;j++)pilot.tick(1/60)
assert.ok(pilot.glide&&pilot.speed<accelerated*.5&&pilot.speedFactor===1)
pilot.goto(0);pilot.press('ArrowUp');pilot.press('ArrowRight');
for(let j=0;j<180;j++)pilot.tick(1/60)
assert.ok(Math.abs(pilot.yawSpeed-20)<.05&&Math.abs(pilot.pitchSpeed-14)<.05);
pilot.key.clear();for(let j=0;j<90;j++)pilot.tick(1/60);
assert.equal(pilot.pitchSpeed,0);assert.equal(pilot.yawSpeed,0);
pilot.goto(0);pilot.auto();
let visited=new Set();
for(let i=0;i<85000&&pilot.glide;i++){
 pilot.tick(.05);
 visited.add(pilot.place);assert.ok(pilot.agl>1.69);
}
assert.equal(visited.size,10);
assert.equal(pilot.glide,false);
console.log('Passed',places.length*2,'starts, all 10 sites,',map.lakes.length,'water bodies,',Math.round(total),'m of roads,',sections,'road samples, both turn axes, I/O and the six-track playlist.');
