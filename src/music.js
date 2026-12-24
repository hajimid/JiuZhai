import {icon} from './icons.js';
export const tracks=[
 ['Intro','intro','1:30'],['01','01','2:10'],['02-2','02-2','3:04'],
 ['02-6','02-6','2:32'],['02-9','02-9','2:35'],['结尾钢琴','ending','0:44']
];

// Use one media element throughout the tour, including on mobile browsers.
// No audio URL is assigned until a key press or tap.
export function soundtrack({by,toast,stored,save}){
 const audio=by('musicPlayer'),list=by('trackList'),volume=by('volume');
 let index=0,requested=false,generation=0;
 const fmt=t=>Math.floor(t/60)+':'+('0'+Math.floor(t%60)).slice(-2);
 list.innerHTML=tracks.map(([name,,time],i)=>
   '<button data-track="'+i+'" type="button"><span class="index">'+String(i+1).padStart(2,'0')+'</span><span>'+name+'</span><time>'+time+'</time><span class="trackIcon"></span></button>'
 ).join('');
 function setVolume(){
   const v=Number(volume.value);
   try{audio.volume=v/100}catch{}
   by('volumeLabel').textContent=v+'%';
 }
 const remembered=stored('musicVolume');
 if(remembered!==null&&Number.isFinite(+remembered))volume.value=remembered;
 setVolume();
 volume.oninput=()=>{setVolume();save('musicVolume',volume.value)};
 function status(){
   const title=tracks[index][0];
   const playLabel=requested?'暂停':'播放';
   const button=by('audio');
   button.setAttribute('aria-label',playLabel+'音乐 · 航拍中国 '+title);
   button.dataset.hint=(requested?'暂停 · '+title:'播放音乐')+' · N';
   button.setAttribute('aria-pressed',String(requested));
   button.innerHTML=icon(requested?'equalizer':'music');
   audio.dataset.song=String(index);
   for(let i=0;i<tracks.length;i++){
     const b=list.children[i],active=i===index;
     b.setAttribute('aria-current',String(active));
     b.setAttribute('aria-label',(active?playLabel:'播放')+' '+tracks[i][0]);
     b.querySelector('.trackIcon').innerHTML=icon(active&&requested?'pause':'play');
   }
   by('musicStatus').textContent=(requested?'正在播放':audio.currentTime>0?'暂停':'待播放')+' · '+title;
 }
 function unavailable(){
   requested=false;status();
   by('musicStatus').textContent='加载失败，点按重试';
   toast('音乐暂时无法播放，按 N 重试');
 }
 async function start(i,manual=true){
   const request=++generation;
   try{
     if(index!==i||!audio.hasAttribute('src')||audio.error){
       index=i;
       const path='music/'+tracks[i][1]+'.mp3';
       audio.src=globalThis.__musicURL?.(path)??path;
     }
     requested=true;
     status();
     await audio.play();
     if(generation===request&&requested&&manual){
       toast('航拍中国  ·  '+tracks[index][0],1700);
     }
   }catch(e){
     // Rapid N,N or selecting another track legitimately cancels play().
     if(generation===request&&requested)unavailable();
   }
 }
 function toggle(){
   if(!requested)return start(index);
   ++generation;requested=false;audio.pause();status();toast('音乐已暂停',1100);
 }
 audio.addEventListener('ended',()=>{
   if(audio.ended&&requested)start((index+1)%tracks.length,false);
 });
 audio.addEventListener('pause',()=>{
   if(audio.paused&&!audio.ended&&requested&&!audio.error){
     ++generation;requested=false;status();
   }
 });
 audio.addEventListener('playing',()=>{if(!requested&&!audio.paused){requested=true;status()}});
 audio.addEventListener('error',()=>{if(audio.error&&requested){++generation;unavailable()}});
 audio.addEventListener('timeupdate',()=>{
   if(by('sounds').hidden||!by('guide').open)return;
   list.children[index].querySelector('time').textContent=fmt(audio.currentTime)+' / '+tracks[index][2];
 });
 audio.addEventListener('emptied',()=>{
   for(let i=0;i<tracks.length;i++)list.children[i].querySelector('time').textContent=tracks[i][2];
 });
 for(const b of list.children)b.onclick=()=>+b.dataset.track===index?toggle():start(+b.dataset.track);
 by('audio').onclick=toggle;
 status();
 return {toggle};
}
