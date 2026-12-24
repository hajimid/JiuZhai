import {Panorama} from './engine.js';
// Flight inputs stay on the main thread. A pending draw never blocks keyboard or touch events.
let scene,previousQ=-1,lastWidth,lastHeight;
function viewport(m){
 self.innerWidth=m.width;self.innerHeight=m.height;self.devicePixelRatio=m.ratio;
}
self.onmessage=async({data:m})=>{
 try{
  if(m.init){
   viewport(m);
   const canvas=new OffscreenCanvas(innerWidth,innerHeight);
   scene=new Panorama(canvas,true);
   await scene.init(p=>postMessage({progress:p}));
   postMessage({map:scene.map});
   return;
  }
  const a=scene;
  if(m.width!==lastWidth||m.height!==lastHeight||m.q!==previousQ){
    viewport(m);a.qualityIndex=m.q;a.resize();
    lastWidth=m.width;lastHeight=m.height;previousQ=m.q;
  }
  if(a.raster.still!==m.still){
   a.raster.scale(m.still);
   if(m.still)a.reflectFrame=-1;
  }
  a.camera.position.fromArray(m.pos);
  a.camera.quaternion.fromArray(m.quat);
  a.camera.fov=m.fov;
  a.camera.updateProjectionMatrix();a.camera.updateMatrixWorld(true);
  a.uniforms.uVelocity.value.fromArray(m.vel);
  if(a.season!==m.season||a.weather!==m.weather||m.update)a.reflectFrame=-1;
  a.setClimate(m.season,m.weather,true);
  a.clock=m.time;
  a.render(.001);
  const bmp=a.raster.canvas.transferToImageBitmap();
  postMessage({bmp,time:m.time,static:m.still,shot:m.shot},[bmp]);
 }catch(e){postMessage({error:String(e)})}
}
