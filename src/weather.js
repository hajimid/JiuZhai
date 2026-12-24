import * as T from 'three';
import {basic} from './common.js';
import {random} from './data.js';
import {local,shelterTop,gateY} from './station.js';
const precipitation=basic+/* glsl */`
attribute vec4 seed;
uniform vec3 uVelocity;
varying float vAlpha,vRain;
varying vec2 vUV;
varying vec3 vCol;
void main(){
 float t=uTime;
 float id=seed.w;
 float rain=step(uSnow,uRain);
 float weather=mix(uSnow,uRain,rain);
 vec3 extent=mix(vec3(43.,34.,43.),vec3(41.,35.,41.),rain);
 vec3 v=mix(vec3(-1.8,-1.3-id*1.27,.92),vec3(-3.,-14.-4.*id,2.3),rain);
 vec3 p=seed.xyz*extent+v*t;
 p.x+=sin(id*100.+t*1.31)*.61*(1.-rain);
 p.z+=cos(id*317.+t*.87)*.52*(1.-rain);
 vec3 q=mod(p-cameraPosition+extent*.5,extent)-extent*.5;
 vec3 pos=cameraPosition+q;
 if(pos.z< -11727.&&pos.y<2019.){
   vec2 d=pos.xz-vec2(3552.,-11938.);
   float h=roofHeight(vec2(dot(d,vec2(-.925,.38)),dot(d,vec2(.38,.925))));
   if(h>0.&&pos.y-2002.45<h)weather=0.;
 }
 vec3 right=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]);
 vec3 up=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);
 float dist=length(q);
 vec3 speed=v-uVelocity;
 vec2 motion=vec2(dot(right,speed),dot(up,speed));
 vec2 axis=normalize(motion+vec2(.0,.00001));
 float w=mix(.019+.089*id*id,.028,rain)+dist*.00092;
 float h=w+length(motion)*mix(.0021,.043,rain);
 vec2 uv=position.xy;
 vec2 offset=vec2(axis.y,-axis.x)*uv.x*w+axis*uv.y*h;
 pos+=right*offset.x+up*offset.y;
 vAlpha=smoothstep(.65,3.7,dist)*inv(11.8,20.3,dist)*weather*(.38+.59*id)*mix(1.,.64,rain);
 vCol=mix(vec3(.999,1.,1.),vec3(.73,.851,.96),rain);
 vUV=uv;vRain=rain;
 gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
}`;
const flake=/* glsl */`
varying float vAlpha,vRain;
varying vec2 vUV;
varying vec3 vCol;
void main(){
 float d=length(vUV);
 float f=1.-smoothstep(.118,.49,d);
 f*=1.-vRain*(.48-vUV.y);
 gl_FragColor=vec4(vCol,vAlpha*f);
}`;
export class Air {
 constructor(scene){
   scene.uniforms.uVelocity={value:new T.Vector3()};
   const rnd=random(9231677),size=10300;
   const g=new T.InstancedBufferGeometry();
   g.setAttribute('position',new T.Float32BufferAttribute([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3));
   g.setIndex([0,1,2,0,2,3]);
   let seed=Float32Array.from({length:size*4},rnd);
   g.setAttribute('seed',new T.InstancedBufferAttribute(seed,4));
   g.instanceCount=size;
   this.mesh=new T.Mesh(g,scene.material(precipitation,flake,{transparent:true,depthWrite:false}));
   this.mesh.frustumCulled=false;this.mesh.renderOrder=8;this.mesh.visible=false;
   scene.world.add(this.mesh);
 }
 render(uniforms){
  this.mesh.visible=uniforms.uRain.value>.015||uniforms.uSnow.value>.015;
  this.mesh.geometry.instanceCount=uniforms.uRain.value>.1?10200:5470;
 }
}
// Generated soundscape, so the web page never needs a streaming audio connection.
export class Soundscape{
 constructor(){
  this.ctx=null;this.enabled=false;this.bird=0;
 }
 init(){
   const a=this.ctx=new (window.AudioContext||window.webkitAudioContext)();
   const bus=this.volume=a.createGain();bus.gain.value=0;
   let compressor=a.createDynamicsCompressor();compressor.connect(a.destination);bus.connect(compressor);
   const len=a.sampleRate*4;
   const buffer=a.createBuffer(2,len,a.sampleRate);
   let rng=random(173);
   for(let ch=0;ch<2;ch++){
    let dst=buffer.getChannelData(ch);for(let i=0;i<len;i++)dst[i]=rng()*2-1;
   }
   const voice=(type,freq,q,rate)=>{
    let source=a.createBufferSource();source.buffer=buffer;source.loop=true;source.playbackRate.value=rate;
    let f=a.createBiquadFilter();f.type=type;f.frequency.value=freq;f.Q.value=q;
    let gain=a.createGain();gain.gain.value=0;source.connect(f);f.connect(gain);gain.connect(bus);source.start();
    return {f,gain:gain.gain,source};
   };
   this.wind=voice('lowpass',490,.53,.75);
   this.canopy=voice('bandpass',1388,.47,.86);
   this.drops=voice('highpass',3440,.87,1.06);
   this.river=voice('bandpass',760,.4,1.189);
   this.rumble=voice('lowpass',152,.78,.93);
 }
 async toggle(){
   if(!this.ctx)this.init();
   const ctx=this.ctx;
   if(ctx.state==='suspended')await ctx.resume();
   this.enabled=!this.enabled;
   this.volume.gain.setTargetAtTime(this.enabled?.47:0,ctx.currentTime,.16);
   return this.enabled;
 }
 chirp(){
   const a=this.ctx;
   let base=1950+Math.random()*734,amount=Math.floor(2+Math.random()*3);
   const stereo=a.createStereoPanner();stereo.pan.value=Math.random()*1.8-.9;stereo.connect(this.volume);
   for(let i=0;i<amount;i++){
    const at=a.currentTime+.193*i,osc=a.createOscillator(),vol=a.createGain(),pitch=base*(1+Math.random()*.18);
    osc.frequency.setValueAtTime(pitch*.91,at);osc.frequency.exponentialRampToValueAtTime(pitch*1.24,at+.056);
    osc.frequency.exponentialRampToValueAtTime(pitch*.84,at+.138);
    vol.gain.setValueAtTime(.000001,at);vol.gain.exponentialRampToValueAtTime(.012,at+.024);
    vol.gain.exponentialRampToValueAtTime(.00001,at+.146);
    osc.connect(vol);vol.connect(stereo);osc.start(at);osc.stop(at+.16);
   }
 }
 update(pilot,world){
   if(!this.ctx||!this.enabled)return;
   const a=this.ctx,t=a.currentTime,p=pilot.pos,speed=Math.min(1.14,pilot.speed/59),m=world.meteo;
   const set=(v,level)=>v.gain.setTargetAtTime(level,t,.29);
   let near=Math.min(Math.hypot(p.x-575,p.z+813),Math.hypot(p.x-2410,p.z+417),Math.hypot(p.x+431,p.z-1135));
   let fall=1/(1+(near/88)**2);
   const under=p.z< -11727&&p.y-gateY<shelterTop(...local(p.x,p.z))&&p.y>gateY;
   const exposure=under?.28:1;
   let hush=(.9-world.seasonMix.w*.46)*exposure;
   this.wind.f.frequency.setTargetAtTime(237+speed*483+88*Math.sin(t*1.7)+54*m[5],t,.53);
   set(this.wind,exposure*(.146+.27*speed+.073*Math.sin(t*.89))*(.77+.38*m[5]));
   set(this.canopy,hush*(.042+.014*Math.sin(t*.66)+.12*m[2]));
   set(this.drops,exposure*.147*m[2]+.009*fall);
   set(this.river,.31*fall+.062*m[2]+hush*.038/(1+pilot.agl/21));
   set(this.rumble,speed*.29+.381*fall);
   if(t>this.bird&&hush>.67&&m[2]<.21&&m[3]<.13&&pilot.agl<132){
    this.chirp();this.bird=t+5.25+Math.random()*13;
   }
 }
}
