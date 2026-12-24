import {Spray} from './spray.js';
import {Landmarks} from './landmarks.js';
import {Boughs} from './boughs.js';
import {Raster} from './portable.js';
import {Air} from './weather.js';
import {Details} from './details.js';
import * as T from 'three';
import {resources,clamp,lerp,damp,deg} from './data.js';
import {Terrain} from './mesh.js';
import {objectVert,earthFrag,skyVert,skyFrag} from './common.js';
import {hiddenWater,shelterGrid} from './station.js';
import {lakeFrag} from './water.js';
import {Forest,treeVert,treeFrag} from './forest.js';
const climates=[
 // cloud, ground haze, rain, snow, sunset, wind
 [0,0,0,0,0,.67],
 [.81,.039,0,0,0,1.15],
 [.91,.84,0,0,0,.33],
 [1,.113,1,0,0,1.84],
 [.92,.121,0,1,0,.74],
 [.04,.015,0,0,1,.37]
];
export const shoot=(cam,pos,yaw,pitch,roll=0,fov=64)=>{
 cam.position.copy(pos);
 cam.rotation.set(pitch*deg,-yaw*deg,-roll*deg,'YXZ');
 cam.fov=fov;
 cam.updateProjectionMatrix();cam.updateMatrixWorld(true)
};
export class Panorama {
 constructor(canvas,software=false){
  this.software=software;
  if(software)this.raster=new Raster(canvas);
  else this.renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance',stencil:false,preserveDrawingBuffer:false});
  this.world=new T.Scene();this.world.background=new T.Color(.28,.53,.71);
  this.camera=new T.PerspectiveCamera(64,1,.37,22400);
  this.mirror=new T.PerspectiveCamera(64,1,.35,22400);
  this.lightCam=new T.OrthographicCamera(-399,399,399,-399,7,2650);
  this.clock=0;this.frames=0;
  this.sun=new T.Vector3(-.936,.871,.355).normalize();
  this.station=new T.Vector3(0,-10000,0);
  this.season=2;this.weather=0;this.meteo=climates[0].slice();
  this.seasonMix=new T.Vector4(0,0,1,0);
  this.quality='auto';
  this.qualityIndex=innerWidth<700?1:2;
  if(software)this.refl={texture:null};else this.makeTargets();
  this.uniforms={
   uSun:{value:this.sun},uEye:{value:this.camera.position},
   uShadowSize:{value:new T.Vector2()},uShadowMatrix:{value:new T.Matrix4()},tshadow:{value:null},
   uPass:{value:0},uTime:{value:0},uCover:{value:0},uHaze:{value:0},
   uRain:{value:0},uSnow:{value:0},uWind:{value:.87},uEvening:{value:0},
   uSeason:{value:this.seasonMix},treflection:{value:this.refl.texture},
   uMirror:{value:new T.Matrix4()},uMirrorY:{value:2462},uRange:{value:1040}
  };
  this.resize();
 }
 makeTargets(){
   this.refl=new T.WebGLRenderTarget(64,64,{depthBuffer:true});
   this.shadow=new T.WebGLRenderTarget(64,64,{minFilter:T.NearestFilter,magFilter:T.NearestFilter,depthBuffer:true});
 }
 material(vertexShader,fragmentShader,other={}){
   return new T.ShaderMaterial({uniforms:this.uniforms,vertexShader,fragmentShader,...other});
 }
 resize(){
   let q=this.qualityIndex,w=innerWidth,h=innerHeight;
   if(this.software){this.raster.resize(q);this.camera.aspect=w/h;this.camera.updateProjectionMatrix();this.reflectFrame=-1;return;}
   const maxPixel=[640000,1300000,2310000,4300000][q];
   let ratio=Math.min(devicePixelRatio||1,Math.sqrt(maxPixel/(w*h)));
   this.renderer.setPixelRatio(ratio);this.renderer.setSize(w,h,false);
   this.camera.aspect=w/h;this.camera.updateProjectionMatrix();
   this.refl.setSize(Math.max(1,Math.floor(w*ratio*[.37,.51,.61,.79][q])),Math.max(1,Math.floor(h*ratio*[.37,.51,.61,.79][q])));
   const n=[1024,1536,2048,3072][q];this.shadow.setSize(n,n);
   this.uniforms.uShadowSize.value.set(n,n);
   this.station.setY(-10000);
   this.reflectFrame=-100;
 }
 async init(progress){
   const {data,textures,limbs}=await resources(progress);
   this.map=data;Object.assign(this.uniforms,textures);
   const shelter=shelterGrid();
   if(this.software)await this.raster.init(textures,limbs,shelter);
   else{
     const roof=new T.DataTexture(shelter,256,512,T.RedFormat);
     roof.needsUpdate=true;
     this.uniforms.tShelter={value:roof};
     this.closeForest=new Boughs(this,limbs);
   }
   let sky=this.sky=new T.Mesh(new T.SphereGeometry(5500,48,24),this.material(skyVert,skyFrag,{side:T.BackSide,depthWrite:false}));
   sky.frustumCulled=false;sky.renderOrder=5;
   this.world.add(sky);
   this.terrain=new Terrain(data,this.world,this.material(objectVert,earthFrag,{side:T.DoubleSide}),this.material(objectVert,lakeFrag,{transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true}));
   this.forest=new Forest(data,this.world,this.material(treeVert,treeFrag,{side:T.DoubleSide}));
   this.air=new Air(this);this.details=new Details(this);
   if(!this.software)this.spray=new Spray(this);
   this.landmarks=new Landmarks(this);progress(.81);
 }
 setClimate(season,weather,snap=false){
  this.season=season;this.weather=weather;
  if(snap)this.atmosphere(3)
 }
 atmosphere(dt){
   let a=this.seasonMix,b=this.meteo;
   for(let i=0;i<4;i++)a.setComponent(i,damp(a.getComponent(i),i===this.season?1:0,3.05,dt));
   for(let i=0;i<b.length;i++)b[i]=damp(b[i],climates[this.weather][i],3.17,dt);
   const u=this.uniforms;
   u.uCover.value=b[0];u.uHaze.value=b[1];u.uRain.value=b[2];u.uSnow.value=b[3];u.uEvening.value=b[4];u.uWind.value=b[5];
   this.sun.set(-.936,.871-b[4]*.437,.355).normalize();
   u.uTime.value=this.clock;
 }
 shadowPass(){
   const r=this.renderer,c=this.lightCam,p=this.camera.position;
   if(this.station.distanceToSquared(p)<66**2&&Math.abs(this.previousLight-this.sun.y)<.062&&Math.abs(this.previousWinter-this.seasonMix.w)<.18)return;
   this.station.copy(p);this.previousLight=this.sun.y;this.previousWinter=this.seasonMix.w;
   const center=new T.Vector3(p.x,this.map.floor(p.x,p.z),p.z);
   c.position.copy(center).addScaledVector(this.sun,1325);
   c.lookAt(center);c.updateMatrixWorld();
   const u=this.uniforms;
   u.uShadowMatrix.value.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse);
   u.uPass.value=2;u.tshadow.value=null;
   this.closeForest.group.visible=false;this.sky.visible=false;this.details.mist.visible=false;
   this.world.background=new T.Color(1,1,1);
   r.setRenderTarget(this.shadow);
   r.render(this.world,c);
   this.closeForest.group.visible=true;this.sky.visible=true;this.details.mist.visible=true;
   u.tshadow.value=this.shadow.texture;
   u.uPass.value=0;
 }
 mirrorPass(){
   const c=this.camera,m=this.mirror,r=this.renderer,p=c.position;
   if(hiddenWater(p,c.getWorldDirection(new T.Vector3()))){this.reflectFrame=-1;return;}
   let y=this.map.surface(p.x,p.z);
   if(this.reflectFrame>=0&&this.frames-this.reflectFrame<(this.qualityIndex<2?3:2)&&Math.abs(y-this.uniforms.uMirrorY.value)<.2)return;
   const u=this.uniforms;
   u.uMirrorY.value=y;
   const dir=c.getWorldDirection(new T.Vector3());
   m.position.set(p.x,2*y-p.y,p.z);
   m.up.set(0,1,0).applyQuaternion(c.quaternion);
   m.up.x*=-1;m.up.z*=-1;
   dir.y=-dir.y;
   m.lookAt(m.position.clone().add(dir));
   m.aspect=c.aspect;m.fov=Math.min(c.fov+9,112);
   m.updateProjectionMatrix();m.updateMatrixWorld();
   u.uMirror.value.multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse);
   u.uPass.value=1;
   r.setRenderTarget(this.refl);
   r.render(this.world,m);
   u.uPass.value=0;this.reflectFrame=this.frames;
 }
 render(dt=1/60){
   this.clock+=dt;this.frames++;
   const cam=this.camera,r=this.renderer,world=this.world;
   this.atmosphere(dt);
   let q=this.qualityIndex;
   const range=(this.software?[815,946,1152,1230]:[660,906,1152,1480])[q];
   this.uniforms.uRange.value=range;
   this.terrain.update(cam.position,(this.software?[.58,.68,.88,1.12]:[.76,.89,1.04,1.28])[q]);
   this.forest.update(cam.position,range);this.closeForest?.update(this);this.details.update(cam.position);this.landmarks.update(cam.position);
   this.spray?.update(cam.position,q);
   if(this.software){this.raster.render(this);return}
   this.terrain.liquid.visible=false;this.air.mesh.visible=false;
   this.shadowPass();
   this.mirrorPass();
   this.terrain.liquid.visible=true;this.air.render(this.uniforms);
   r.setRenderTarget(null);
   r.render(world,cam);
 }
}
