import {Background} from './background.js';
import {needsSoftware} from './portable.js';
import {icon} from './icons.js';
import {Panorama,shoot} from './engine.js';
import {Pilot,places,nearViews,controls} from './pilot.js';
import {clamp,gateSite} from './data.js';
import {stations} from './stationFlight.js';
import {gateY,local,rampX,rampW} from './station.js';
import {Soundscape} from './weather.js';
import {soundtrack} from './music.js';
import {FlightMap} from './chart.js';
const by=id=>document.getElementById(id);
const all=s=>Array.from(document.querySelectorAll(s));
const on=(id,type,fn,opts)=>by(id).addEventListener(type,fn,opts);
const app=by('app'),canvas=by('stage');
const seasonNames=['春','夏','秋','冬'],seasonIcons=['spring','summer','autumn','winter'];
const weatherNames=['晴天','多云','山雾','降雨','飘雪','黄昏'],weatherIcons=['sun','cloud','fog','rain','snow','dusk'];
const sound=new Soundscape();
let music,chart;
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const isTouch=matchMedia('(pointer: coarse)').matches;
const pauseFor=ms=>new Promise(resolve=>setTimeout(resolve,ms));
const raf=()=>new Promise(requestAnimationFrame);
const set=(el,value)=>{if(el.textContent!==value)el.textContent=value};
const stored=k=>{try{return localStorage.getItem('rize.'+k)}catch{return null}};
const save=(k,v)=>{try{localStorage.setItem('rize.'+k,v)}catch{}};
const params=new URLSearchParams(location.search);
const spots=['wuhua','panda','arrow','pearl','mirror','nuorilang','rhino','shuzheng','changhai','entrance'];
const fromQuery=(key,items,fallback)=>{const index=items.indexOf(params.get(key));return index<0?fallback:index};
let sim=null,pilot=null,season=fromQuery('season',seasonIcons,2),weather=fromQuery('weather',weatherIcons,0),loading=true;
let climateOpen=false,busy=false,shown=-1,prev,prevHud,statsTime=0,prevSound,lastHeading;
let pendingPlace=fromQuery('spot',spots,9),pendingNear=params.get('view')==='near',galleryNear=pendingNear;
let pendingStation=pendingPlace===9?fromQuery('view',stations.map(s=>s.id),0):0;
let snapShot=false,mode='auto',toaster,flashTimer,hiddenUI=false,interacted=false;
const qu=['流畅','均衡','高清','超清'];
function toast(message,ms=1850){
 let t=by('toast');t.textContent=message;t.classList.add('visible');clearTimeout(toaster);toaster=setTimeout(()=>t.classList.remove('visible'),ms)
}
function hintIcon(id,label,name){
 let b=by(id);b.setAttribute('aria-label',label);b.innerHTML=icon(name)
}
function progress(v){
 const n=Math.round(v*100);by('percent').textContent=n+'%';
 by('loading').querySelector('i').style.width=n+'%';
 by('loadingText').textContent=n<76?'正在载入山谷':n<91?'正在生成彩林':'正在准备起飞';
}
function compose(){
 all('[data-ico]').forEach(x=>x.innerHTML=icon(x.dataset.ico));
 let tape='';
 const dirs=['N','NE','E','SE','S','SW','W','NW'];
 for(let i=-90;i<=450;i+=5){
  const v=(i+360)%360;
  tape+='<span class="'+(v%15===0?'long ':'')+(v%45===0?'c':'')+'" style="left:'+i*3+'px">'+(v%45===0?dirs[v/45]:v%15===0?v:'')+'</span>';
 }
 by('tape').innerHTML=tape;
 by('seasons').innerHTML=seasonNames.map((name,i)=>'<button data-season="'+i+'" aria-label="'+name+'季">'+icon(seasonIcons[i])+'<span>'+name+'</span></button>').join('');
 by('weather').innerHTML=weatherNames.map((name,i)=>'<button data-weather="'+i+'" data-hint="'+name+'" aria-label="'+name+'">'+icon(weatherIcons[i])+'</button>').join('');
 by('places').innerHTML=places.map((a,i)=>'<button data-place="'+i+'" aria-label="'+a.name+'" aria-keyshortcuts="'+((i+1)%10)+'"><img width="480" height="290" decoding="async" loading="lazy" alt=""><span>'+a.name+'</span><b>'+icon('check')+'</b></button>').join('');
 by('stationList').innerHTML=stations.map(({label,id},i)=>'<button type="button" data-station="'+id+'" aria-pressed="false"><i style="--u:'+(i%2*100)+'%;--v:'+Math.floor(i/2)*100/(Math.ceil(stations.length/2)-1)+'%"></i><span>'+label+'</span><b>'+icon('check')+'</b></button>').join('');
 all('[data-station]').forEach((e,i)=>e.onclick=()=>moveTo(9,i===1,i));
 by('stationList').insertAdjacentHTML('beforeend','<div class="departures"><span>广场起飞</span><button type="button" data-route="hall">'+icon('play')+'穿行一层</button><button type="button" data-route="ramp">'+icon('play')+'沿坡上楼</button></div>');
 all('[data-route]').forEach(e=>e.onclick=async()=>{
    if(busy||loading||!pilot)return;
    if(!await moveTo(9,false,0))return;
    pilot.auto(e.dataset.route==='ramp');
    hud(performance.now(),true);
 });
 on('stationToggle','click',()=>showStations(by('stationList').hidden));
 window.addEventListener('pointerdown',e=>{if(!by('stationPicker').contains(e.target))showStations(false)});
 by('stationPicker').addEventListener('focusout',e=>{if(!by('stationPicker').contains(e.relatedTarget))showStations(false)});
 const initial=pendingPlace===9?stations[pendingStation].view:pendingNear?nearViews[pendingPlace]:places[pendingPlace].view;
 chooseVantage(pendingNear);climateUI();heading(initial[3]);placeName(pendingPlace);
 set(by('alt'),Math.round(initial[1]).toLocaleString('en-US'));
 all('button[data-season]').forEach(e=>e.onclick=()=>chooseClimate(+e.dataset.season,weather));
 all('button[data-weather]').forEach(e=>e.onclick=()=>chooseClimate(season,+e.dataset.weather));
 all('button[data-vantage]').forEach(e=>e.onclick=()=>chooseVantage(e.dataset.vantage==='1'));
 all('button[data-place]').forEach(e=>e.onclick=()=>moveTo(+e.dataset.place,galleryNear));
 all('button[data-q]').forEach(e=>e.onclick=()=>setQuality(e.dataset.q,true));
 all('button[data-panel]').forEach(e=>e.onclick=()=>tab(e.dataset.panel));
 on('conditions','click',()=>showClimate(!climateOpen));
 by('spots').onclick=()=>{
   showClimate(false);
   by('spots').setAttribute('aria-expanded','true');
   chooseVantage(pilot?.closeView??pendingNear);
   by('gallery').showModal();
   by('gallery').querySelector('[aria-current=true]')?.focus({preventScroll:true})
 };
 by('help').onclick=()=>guide('manual');
 by('attribution').onclick=()=>guide('credits');
 all('.dismiss').forEach(b=>b.onclick=()=>b.closest('dialog').close());
 all('dialog').forEach(panel=>{
  panel.addEventListener('click',e=>{
   if(e.target!==panel)return;
   const a=panel.getBoundingClientRect();
   if(e.clientX<a.left||e.clientX>a.right||e.clientY<a.top||e.clientY>a.bottom)panel.close()
  });
  panel.addEventListener('close',()=>{by('spots').setAttribute('aria-expanded','false');canvas.focus({preventScroll:true});prev=performance.now()});
 });
 on('fly','click',toggleFlight);
 on('reset','click',()=>moveTo(pilot?.place??0));
 on('hideUI','click',()=>{by('guide').close();showUI(false)});
 on('showUI','click',()=>showUI(true));
 music=soundtrack({by,toast,stored,save});
 on('ambience','click',toggleAmbience);
 on('full','click',fullscreen);
 on('shoot','click',photo);
 on('retry','click',()=>location.reload());
 on('cruise','input',e=>setSpeed(+e.target.value,false));
 on('panSpeed','input',e=>setTurnSpeed(+e.target.value,true));
 setTurnSpeed(Number(stored('turnSpeed'))||1,false);
}
function showUI(visible){
 showStations(false);
 hiddenUI=!visible;
 app.classList.toggle('hiddenUi',!visible);
 by('ui').inert=!visible;
 if(visible)chart?.refresh();
 if(hiddenUI)toast('按 H 或轻触右上角恢复界面',1700);
}
function showStations(open){
 if(open)showClimate(false);
 if(by('stationList').hidden===!open)return;
 by('stationToggle').setAttribute('aria-expanded',String(open));
 by('stationList').hidden=!open;
}
function stationUI(force){
 const p=pilot.pos,show=pilot.place===9&&gateSite(p.x,p.z)<310;
 const picker=by('stationPicker');
 if(!show){
   if(!picker.hidden){showStations(false);picker.hidden=true}
   if(pilot.place===9)set(by('area'),'沟口');
   return;
 }
 if(force||picker.hidden){
   picker.hidden=false;
   all('[data-station]').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===pilot.station)));
 }
 const [u,v]=local(p.x,p.z),h=p.y-gateY;
 const ramp=v>-17&&v<65&&u>=rampX(v)&&u<=rampX(v)+rampW(v)&&h<14;
 const junction=u> -142&&u<25&&v>219&&v<362||pilot.station===8&&v>175&&v<219&&h>80;
 const area=junction?'车道汇流口':u< -46&&v>15&&v<183&&h<61?'临溪公路':ramp?'二层坡道':h>75||v>=285||u< -95||u>70?'沟口':v>169||v>129&&h>25?'发车环道':v>149&&h<6?'一层乘车口':v>129&&h>6?'二层乘车区':
   v>36?h>5.91?'二层平台':'一层候车厅':v>10?'检票通道':'沟口';
 set(by('area'),area);
}
function placeName(n){
 if(shown===n)return;
 shown=n;app.classList.toggle("longTitle",n===9);set(by('name'),places[n].name);set(by('area'),places[n].area);
 all('[data-place]').forEach(b=>b.setAttribute('aria-current',String(Number(b.dataset.place)===n)));
}
function verticalFov(fov){
 const ratio=innerWidth/innerHeight;
 if(ratio>=1)return fov;
 // A portrait screen needs a wider vertical angle to fit the architecture.
 const nearEntry=pilot?.place===9&&gateSite(pilot.pos.x,pilot.pos.z)<111;
 const extra=nearEntry?Math.min(30,13+(1-ratio)*29):12;
 return Math.min(nearEntry?96:84,fov+extra);
}
function heading(h){
 const a=((h%360)+360)%360;
 by('tape').style.transform='translate3d('+(-a*3)+'px,0,0)';
 set(by('direction'),Math.round(a)%360+'°');
}
function hud(time,force=false){
 if(!pilot)return;
 if(force||time-prevHud>32||prevHud===undefined){
  prevHud=time;heading(pilot.yaw);
  chart?.update(time,force,hiddenUI);
  set(by('alt'),Math.round(pilot.pos.y).toLocaleString('en-US'));
  set(by('speed'),String(Math.round(pilot.speed*3.6)));
  const pace=pilot.key.has('KeyI')?'加速':pilot.key.has('KeyO')?'慢飞':'';
  if(by('pace').textContent!==pace){by('pace').hidden=!pace;set(by('pace'),pace)}
  placeName(pilot.place);stationUI(force);
  const g=pilot.glide;
  if(force||(by('fly').getAttribute('aria-pressed')==='true')!==g){
    by('fly').setAttribute('aria-pressed',String(g));
    by('fly').querySelector('[data-ico]').innerHTML=icon(g?'pause':'play');
    set(by('action'),g?'暂停飞行':pilot.route?'继续飞行':'自动飞行');
    by('fly').dataset.hint=by('action').textContent+' · G';
    app.classList.toggle('gliding',g);
  }
  if(!pilot.route&&by('action').textContent==='继续飞行'){set(by('action'),'自动飞行');by('fly').dataset.hint='自动飞行 · G'}
  if(pilot.atEdge&&!pilot.warned)toast('已到漫游边界，请转向山谷');
  pilot.warned=pilot.atEdge;
 }
}
function showClimate(open){
 if(open)showStations(false);
 climateOpen=open;by('climate').classList.toggle('open',open);
 by('conditions').setAttribute('aria-expanded',String(open))
}
function climateUI(){
 all('button[data-season]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.season)===season)));
 all('button[data-weather]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.weather)===weather)));
 by('conditions').innerHTML=icon(seasonIcons[season])+seasonNames[season]+'<i></i>'+icon(weatherIcons[weather])+weatherNames[weather];
}
const cycleSeason=step=>chooseClimate((season+seasonNames.length+step)%seasonNames.length,weather);
const cycleWeather=step=>chooseClimate(season,(weather+weatherNames.length+step)%weatherNames.length);
function chooseClimate(s,w){
 if(s===season&&w===weather)return;
 season=s;weather=w;climateUI();sim?.setClimate(s,w,reduced||sim?.software);
 if(sim)sim.reflectFrame=-10;
 toast(seasonNames[s]+'季  ·  '+weatherNames[w],1150);
}
function modal(){return by('guide').open||by('gallery').open}
function guide(panel){
 showClimate(false);tab(panel);if(!by('guide').open)by('guide').showModal()
}
function tab(which){
 if(which==='settings'&&sim)qualityLabel();
 all('[data-panel]').forEach(b=>b.setAttribute('aria-selected',String(b.dataset.panel===which)));
 all('[role=tabpanel]').forEach(p=>p.hidden=p.id!==which);
 by('guide').scrollTop=0;
}
function clearMotion(){
 if(!pilot)return;
 pilot.key.clear();pilot.touch.x=pilot.touch.up=pilot.touch.forward=0;
 by('thumb').style.transform='translate(0,0)';
 if(!pilot.glide)pilot.vel.set(0,0,0);
}
function chooseVantage(near){
 galleryNear=near;
 all('[data-vantage]').forEach(button=>button.setAttribute('aria-pressed',String((button.dataset.vantage==='1')===near)));
 all('[data-place] img').forEach((img,k)=>{
   const i=k+(near?places.length:0);
   if(img.dataset.index===String(i))return;
   img.dataset.index=String(i);
   img.src=globalThis.__previews?.[i]??('assets/view'+i+'.webp');
 });
}
async function moveTo(n,near=false,station=near?1:0){
 if(busy||n<0||n>=places.length)return;
 pendingPlace=n;pendingNear=near;pendingStation=n===9?station:0;showStations(false);showClimate(false);
 if(by('gallery').open)by('gallery').close();
 if(by('guide').open)by('guide').close();
 if(!pilot||loading){toast('山谷载入后前往'+places[n].name);return}
 busy=true;pilot.stop();
 by('fade').style.opacity='.83';
 try{
   if(!reduced)await pauseFor(265);
   if(sim.work&&!await sim.afterFrame())return;
   pilot.goto(n,near,pendingStation);sim.reflectFrame=-1;
   const {pos,yaw,pitch,fov}=pilot.camera();
   shoot(sim.camera,pos,yaw,pitch,0,verticalFov(fov));
   sim.uniforms.uVelocity.value.copy(pilot.vel);
   if(sim.work)sim.still=false;
   else if(sim.software&&sim.raster.still)sim.raster.scale(false);
   sim.render(.0167);
   if(sim.work&&!await sim.afterFrame())return;
   chart?.reset();hud(performance.now(),true);
   await raf();
   canvas.focus({preventScroll:true});
   return true;
 }finally{
   prev=performance.now();busy=false;
   by('fade').style.opacity='0';
 }
}
function toggleMap(){
 if(!chart)return;
 if(hiddenUI)showUI(true);
 showStations(false);showClimate(false);
 chart.toggle();
 canvas.focus({preventScroll:true});
}
function toggleFlight(){
 if(busy)return;
 if(!pilot||loading){toast('正在准备飞行');return}
 showClimate(false);showStations(false);
 pilot.auto();hud(performance.now(),true);
 canvas.focus({preventScroll:true});
}
async function toggleAmbience(){
 try{
  const v=await sound.toggle();
  const b=by('ambience');
  b.querySelector('[data-ico]').innerHTML=icon(v?'sound':'mute');
  b.querySelector('strong').textContent=v?'开启':'关闭';
  b.setAttribute('aria-pressed',String(v));
 }catch{toast('浏览器暂时无法播放声音')}
}
async function fullscreen(){
 try{
  if(document.fullscreenElement)await document.exitFullscreen();
  else if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();
  else if(document.documentElement.webkitRequestFullscreen)document.documentElement.webkitRequestFullscreen();
  else showUI(hiddenUI)
 }catch{showUI(hiddenUI)}
}
document.addEventListener('fullscreenchange',()=>{
 hintIcon('full',document.fullscreenElement?'退出全屏':'进入全屏',document.fullscreenElement?'exit':'fullscreen')
});
function photo(){
 if(!pilot||loading){toast('请等待场景载入');return}
 snapShot=true;
}
function download(){
 snapShot=false;
 const label='九寨沟-'+places[pilot.place].name+'-'+seasonNames[season]+'季-'+weatherNames[weather];
 canvas.toBlob(blob=>{
   if(!blob)return toast('未能保存照片');
   const link=document.createElement('a');link.download=label+'.jpg';
   const url=URL.createObjectURL(blob);link.href=url;document.body.append(link);
   link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),15000);
   toast('已拍摄 · '+places[pilot.place].name);
 },'image/jpeg',.973);
 if(!reduced){by('flash').style.transition='none';by('flash').style.opacity='.65';clearTimeout(flashTimer);
 flashTimer=setTimeout(()=>{by('flash').style.transition='';by('flash').style.opacity='0'},54)}
}
function setSpeed(value,notice=true){
 const v=Math.round(clamp(value,.4,2)*10)/10;
 if(pilot)pilot.speedFactor=v;
 by('cruise').value=v;
 set(by('multiplier'),v.toFixed(1)+' ×');if(notice)toast('飞行速度 '+v.toFixed(1)+' ×',800)
}
function setTurnSpeed(v,persist){
 const ratio=Math.round(clamp(v,.3,1.6)*10)/10;
 by('panSpeed').value=ratio;
 set(by('turnLabel'),ratio.toFixed(1)+' ×');
 if(pilot)pilot.turnFactor=ratio;
 if(persist)save('turnSpeed',String(ratio))
}
function setQuality(q,shouldSave=false){
 if(!['auto','0','1','2','3'].includes(q))q='auto';
 mode=q;
 if(shouldSave)save('quality',q);
 all('[data-q]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.q===q)));
 if(sim){
   sim.qualityIndex=mode==='auto'?(sim.software?0:innerWidth<820?1:2):Number(q);
   sim.resize();
   qualityLabel()
 }
}
function qualityLabel(){
 set(by('qualityDetail'),(sim.software?'轻量渲染 · ':'')+(mode==='auto'?'自动调节 · ':'')+qu[sim.qualityIndex]+'    '+canvas.width+' × '+canvas.height);
}
function gestures(){
 let pointer=-1,px=0,py=0;
 on('stage','pointerdown',e=>{
   if(pointer>=0||!pilot||e.button!==0)return;
   showClimate(false);
   canvas.setPointerCapture(e.pointerId);
   pointer=e.pointerId;px=e.clientX;py=e.clientY;
   canvas.focus({preventScroll:true})
 });
 on('stage','pointermove',e=>{
   if(pointer!==e.pointerId||!pilot)return;
   let deltaX=e.clientX-px,deltaY=e.clientY-py;
   let f=Math.min(1.35,690/innerHeight);
   if(deltaX||deltaY)pilot.drag(deltaX*.177*f,deltaY*.153*f);
   px=e.clientX;py=e.clientY;
 });
 const release=e=>{if(e.pointerId===pointer)pointer=-1};
 ['pointerup','pointercancel','lostpointercapture'].forEach(t=>on('stage',t,release));
 on('stage','wheel',e=>{e.preventDefault();if(pilot)setSpeed(pilot.speedFactor-Math.sign(e.deltaY)*.1)},{passive:false});
 let stick=-1;
 function moveStick(e){
   if(stick!==e.pointerId||!pilot)return;
   const box=by('pad').getBoundingClientRect();
   const sx=e.clientX-box.left-box.width*.5,sy=e.clientY-box.top-box.height*.5;
   let r=box.width*.327;const l=Math.max(r,Math.hypot(sx,sy));
   pilot.touch.x=sx/l;pilot.touch.forward=-sy/l;
   by('thumb').style.transform='translate('+sx*r/l+'px,'+sy*r/l+'px)'
 }
 on('pad','pointerdown',e=>{
   if(!pilot||stick>=0)return;
   stick=e.pointerId;by('pad').setPointerCapture(stick);pilot.takeOver();moveStick(e)
 });
 on('pad','pointermove',moveStick);
 on('pad','lostpointercapture',e=>{if(stick===e.pointerId){stick=-1;pilot.touch.x=pilot.touch.forward=0;by('thumb').style.transform='translate(0,0)'}});
 for(let name of ['rise','descend']){
   on(name,'pointerdown',e=>{
     if(!pilot)return;by(name).setPointerCapture(e.pointerId);
     pilot.takeOver();pilot.touch.up=name==='rise'?1:-1;
   });
   on(name,'lostpointercapture',()=>{if(pilot)pilot.touch.up=0});
 }
}
window.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.altKey||e.metaKey||e.isComposing)return;
 if(e.code==='KeyN'){e.preventDefault();if(!e.repeat)music?.toggle();return}
 if(modal()){
  if(e.code==='Escape')return;
  if(by('gallery').open&&!e.repeat){
   if(/^Digit[0-9]$/.test(e.code))moveTo((Number(e.code.slice(-1))+9)%10,galleryNear);
   if(e.code==='KeyV')chooseVantage(!galleryNear);
  }
  return;
 }
 if(e.code==='Escape'&&!by('stationList').hidden){showStations(false);by('stationToggle').focus({preventScroll:true});return}
 if(e.code==='Escape'){showClimate(false);if(hiddenUI)showUI(true);else if(chart?.expanded)toggleMap();return}
 if(e.target.closest('button')&&(e.code==='Enter'||(e.code==='Space'&&e.target.matches(':focus-visible')&&!pilot?.glide&&!(pilot?.speed>.1))))return;
 if(!pilot||loading||busy)return;
 if(controls.has(e.code)){
   e.preventDefault();
   if(!e.repeat){
     if(e.code!=='KeyI'&&e.code!=='KeyO'&&document.activeElement!==canvas)canvas.focus({preventScroll:true});
     pilot.press(e.code);
     if(e.code==='Space')hud(performance.now(),true)
   }
   return;
 }
 if(e.repeat)return;
 if(/^Digit[0-9]$/.test(e.code))moveTo((Number(e.code.slice(-1))+9)%10);
 const run={
  KeyB:()=>{if(pilot.place===9){const i=(pilot.station+1)%stations.length;moveTo(9,i===1,i)}},
  KeyR:()=>moveTo(pilot.place),KeyV:()=>moveTo(pilot.place,!pilot.closeView),KeyF:fullscreen,KeyP:photo,KeyG:toggleFlight,
  KeyH:()=>showUI(hiddenUI),KeyM:toggleMap,Slash:()=>guide('manual'),
  Minus:()=>cycleSeason(-1),Equal:()=>cycleSeason(1),
  BracketLeft:()=>cycleWeather(-1),BracketRight:()=>cycleWeather(1)
 }[e.code];
 if(run){e.preventDefault();run()}
});
window.addEventListener('keyup',e=>pilot?.key.delete(e.code));
window.addEventListener('blur',clearMotion);
document.addEventListener('visibilitychange',()=>{
 clearMotion();prev=performance.now();
 if(sound.enabled){if(document.hidden)sound.ctx?.suspend();else sound.ctx?.resume().catch(()=>{})}
});
let resizeTimer;
window.addEventListener('resize',()=>{
 if(!sim)return;
 clearTimeout(resizeTimer);
 resizeTimer=setTimeout(()=>{sim.resize();qualityLabel()},70)
});
let frames=0,span=0,lastSwitch=-15,settle=0;
function adaptive(seconds){
 if(mode!=='auto'||sim.software||sim.frames<8||sim.clock-lastSwitch<5||seconds>.48)return;
 frames++;span+=seconds;
 if(span>2.4){
  let fps=frames/span;frames=span=0;
  const q=sim.qualityIndex;
  if(fps<21&&q>0)sim.qualityIndex--;
  if(fps>53&&q<2&&sim.clock-lastSwitch>12)sim.qualityIndex++;
  if(q!==sim.qualityIndex){lastSwitch=sim.clock;sim.resize();qualityLabel()}
 }
}
function fail(message){
 app.classList.add('failed');by('safety').hidden=false;by('err').textContent=message;
}
function loop(t){
 if(document.hidden||busy||modal()){prev=t;requestAnimationFrame(loop);return}
 const elapsed=Math.max(0,(t-prev)/1000);
 const active=pilot.key.size>0||pilot.glide||pilot.speed>.1||Math.abs(pilot.offsetX)+Math.abs(pilot.offsetY)>.03||pilot.touch.x||pilot.touch.forward||pilot.touch.up;
 if(!active&&!snapShot&&elapsed<(sim.software?.049:.032)){requestAnimationFrame(loop);return}
 prev=t;
 const dt=Math.min(.14,elapsed);
 // Equal steps keep readings stable at fractional refresh rates (59.94, 119.88 Hz).
 const steps=Math.ceil(dt*60);
 for(let n=0;n<steps;n++)pilot.tick(dt/steps);
 const {pos,yaw,pitch,roll,fov}=pilot.camera();
 const vertical=verticalFov(fov);
 shoot(sim.camera,pos,yaw,pitch,reduced?roll*.43:roll,vertical);
 sim.uniforms.uVelocity.value.copy(pilot.vel);
 if(sim.software){
  if(active||Math.abs(pilot.roll)>.47||Math.abs(pilot.yawSpeed)>.45||Math.abs(pilot.pitchSpeed)>.45)settle=t;
  const steady=!!snapShot||t-settle>263;
  if(sim.work){
   sim.still=steady;
   if(snapShot){sim.shot=true;snapShot=false}
  }else if(sim.raster.still!==steady)sim.raster.scale(steady);
 }
 sim.render(dt);
 if(snapShot)download();
 hud(t);adaptive(elapsed);
 if(sound.enabled&&(!prevSound||t-prevSound>.14*1000)){sound.update(pilot,sim);prevSound=t}
 requestAnimationFrame(loop);
}
async function init(){
 compose();gestures();progress(.02);
 const override=new URL(location.href).searchParams.get('render');
 const useCPU=override==='cpu'||override!=='webgl'&&needsSoftware();
 try{
   if(useCPU&&typeof OffscreenCanvas!=='undefined'&&typeof Worker!=='undefined'){
     try{sim=new Background(canvas)}catch{sim=new Panorama(canvas,true)}
   }else sim=new Panorama(canvas,useCPU)
 }
 catch(e){console.error(e);return fail('请在支持 WebGL 2 的浏览器中打开，开启硬件加速后重试。')}
 on('stage','webglcontextlost',e=>{e.preventDefault();fail('显卡连接已中断。关闭其他大型图形程序后可重新载入。')});
 on('stage','webglcontextrestored',()=>location.reload());
 setQuality(stored('quality')||'auto');
 sim.setClimate(season,weather,true);
 try{await sim.init(progress)}
 catch(e){
   if(!sim.work)throw e;
   sim.work.terminate();
   sim=new Panorama(canvas,true);setQuality(mode);await sim.init(progress);
 }
 if(sim.work){
   sim.onShot=download;
   sim.failure=()=>fail('轻量场景暂时中断，重新载入即可恢复。');
   sim.still=true;
 }else if(sim.software)sim.raster.scale(true);
 progress(.89);
 await raf();
 pilot=new Pilot(sim.map);pilot.goto(pendingPlace,pendingNear,pendingStation);
 chart=new FlightMap(by,pilot,toggleMap);
 setSpeed(Number(by('cruise').value),false);
 setTurnSpeed(Number(by('panSpeed').value),false);
 hud(performance.now(),true);
 const {pos,yaw,pitch,fov}=pilot.camera();
 shoot(sim.camera,pos,yaw,pitch,0,verticalFov(fov));
 progress(.94);await raf();
 sim.setClimate(season,weather,true);
 sim.render(.0167);
 if(sim.work)await sim.first;qualityLabel();
 progress(1);await raf();
 app.classList.add('ready');loading=false;prev=performance.now();
 if(pendingPlace!==pilot.place||pendingNear!==pilot.closeView||pendingStation!==pilot.station)moveTo(pendingPlace,pendingNear,pendingStation);
 requestAnimationFrame(loop)
}
init().catch(error=>{
 console.error(error);
 fail('场景资源未完整载入，请检查网络后重试。建议使用新版 Chrome、Edge 或 Safari。')
});
