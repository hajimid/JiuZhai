import * as T from 'three';
import {Panorama} from './engine.js';
import {Valley} from './data.js';

export class Background{
 constructor(canvas){
   this.software=true;this.canvas=canvas;
   this.camera=new T.PerspectiveCamera(64,innerWidth/innerHeight,.37,22400);
   this.work=globalThis.__createSceneWorker?.()??new Worker('render.js');
   this.qualityIndex=0;this.clock=this.frames=this.reflectFrame=0;
   this.uniforms={uVelocity:{value:new T.Vector3()}};
   this.meteo=[0,0,0,0,0,.67];this.seasonMix=new T.Vector4(0,0,1,0);
   this.first=new Promise(r=>this.ready=r);
   this.promise=new Promise((resolve,reject)=>{
      const fail=err=>{
        reject(err);this.resume?.(false);this.resume=null;
        if(this.map)this.failure?.(err);
      };
      this.work.onerror=fail;
      this.work.onmessage=({data:m})=>{
        if(m.error){fail(Error(m.error));return}
        if(m.progress){this.report(m.progress);return}
        if(m.map){
          this.map=Object.assign(Object.create(Valley.prototype),m.map);
          this.ctx=canvas.getContext('2d',{alpha:false,desynchronized:true});resolve();return
        }
        if(!m.bmp)return;
        let b=m.bmp;
        if(b.width!==canvas.width||b.height!==canvas.height){
          canvas.width=b.width;canvas.height=b.height;
        }
        this.ctx.drawImage(b,0,0);
        b.close();
        this.lastShot=m.time;this.busy=false;
        this.resume?.(true);this.resume=null;
        if(!this.present){this.ready();this.present=true}
        if(m.shot)this.onShot?.()
      };
   })
 }
 // The main loop queues at most one image. A teleport waits for that
 // image and for its replacement, so the map never names a previous view.
 afterFrame(){
   if(!this.busy)return true;
   return new Promise(done=>{this.resume=done})
 }
 init(report){
   this.report=report;this.work.postMessage({init:true,...this.box});
   return this.promise
 }
 resize(){
   this.box={width:Math.max(30,innerWidth),height:Math.max(30,innerHeight),ratio:Math.min(2,devicePixelRatio||1)};
   this.camera.aspect=innerWidth/innerHeight;this.camera.updateProjectionMatrix();this.reflectFrame=-1;
 }
 setClimate(s,w,snap){Panorama.prototype.setClimate.call(this,s,w,snap)}
 atmosphere(dt){
   // The main thread only requires the acoustic components.
   this.seasonMix.w=this.season===3?1:0;
   this.meteo[2]=this.weather===3?1:0;this.meteo[3]=this.weather===4?1:0;
   this.meteo[5]=[.67,1.15,.33,1.84,.74,.37][this.weather];
 }
 render(dt){
   this.clock+=dt;
   if(this.busy)return;
   const still=this.still||this.shot;
   if(this.present&&this.still&&this.wasStill&&!this.shot&&this.reflectFrame>=0&&this.clock-this.lastShot<.118)return;
   const c=this.camera;
   this.work.postMessage({...this.box,still:Boolean(still),q:this.qualityIndex,time:this.clock,
     pos:c.position.toArray(),quat:c.quaternion.toArray(),fov:c.fov,vel:this.uniforms.uVelocity.value.toArray(),
     season:this.season,weather:this.weather,update:this.reflectFrame<0,shot:!!this.shot});
   this.busy=true;this.wasStill=still;this.frames++;this.shot=false;this.reflectFrame=1;
 }
}
