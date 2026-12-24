// Local departure paths for the same continuous visitor-centre model.
import {gateY,sitePoint,world,local,gateSite,deck,deskFront,deskY,rim,archDepth,height,rampX,rampH,rampW,leftEdge,rightEdge,bayFront,bayBack,bayRoof,coaches} from './station.js';
const {abs,min,max,hypot,sin,cos}=Math;
const heading=Math.atan2(.38,-.925)*180/Math.PI;
function camera(id,label,u,h,v,yaw,pitch,fov){
 return {id,label,view:[...world(u,h,v),(heading+yaw+360)%360,pitch,fov]};
}
export const stations=[
 camera('front','门前广场',-2.25,2.429,-52.7,0,1.97,46.84),
 camera('near','入口闸机',-2.25,2.06,16.54,0,4,61),
 camera('hall','一层候车厅',-2.25,1.91,99,0,4,62),
 camera('deck','二层平台',-2.25,16.39,54.7,0,-8.39,55),
 camera('boarding','一层乘车口',-1.7,2.16,158.9,-12.11,1.72,64),
 camera('dispatch','发车环道',-3.8,35.9,136.05,0,-42.32,66),
 camera('reverse','双层车站',-5.3,33.75,213.6,177,-33.91,56),
 camera('aerial','集散中心全景',-181,216,103,89,-52.5,52),
 camera('junction','车道汇流口',-14,98,182,-56.66,-44,52),
 camera('river','临溪公路',-49,32,64,-50,-29,56)
];
const concourse=[
 [-2.25,3.77,-35.4],[-2.25,2.57,-18],[-2.25,2.22,-4],[-2.25,2.02,11],
 [-2.25,1.948,24],[-2.25,2.13,38],[-2.25,2.14,59],[-2.25,1.98,86],
 [-2.25,2.03,108],[-2.25,1.954,128],[-2.25,1.966,145],[-2.25,2.217,152],
 [-2.25,3.829,158.75],[-1.82,6.48,166.41],[1,11.14,175]
];
// The alternative departure follows the curved public ramp from the same
// sculpture. It stays under the front arch before emerging into daylight.
const climb=[
 [-2.25,3.83,-35.71],[-.71,3.24,-27.63],[4.38,2.784,-18.311],
 [7.44,2.57,-9.674],[10.47,2.94,-.74],[14.94,3.73,7.3],[18.61,4.46,14.42],
 [21.15,5.36,22],[22.63,6.89,33],[20.41,8.594,45.12],[16.58,10.13,56.03],
 [14.76,12.736,66.91],[11.356,13.51,73.736],[4.13,12.737,80.431],
 [-1.27,11.02,89.31]
];
const upper=[
 [-2.25,13.2,71],[-2.25,10.38,91],[-2.25,9.21,108],[-2.25,8.735,126],
 [-2.25,8.545,137.9],[-2.25,9.362,143.11],[-2.25,12.14,150.1],[-1,16.36,164.8],[3,20.2,179]
];
// Arc over the planted island, turn back to see the station, then climb
// along the gorge. The last bend rejoins the through-valley itinerary.
const overfly=[
 [13.5,22.71,191.4],[16.8,30.2,210.7],[1,37,224.38],[-23.1,43.67,218.42],
 [-33.8,48.45,196.5],[-27.33,52.6,168.5],[-8.4,56.43,148],[14.9,59.7,153.6],
 [19.76,65.32,178.4],[3.9,72.56,213.3],[-30.1,82.32,249.4]
];
export const entryTrack=[...concourse,...overfly].map(a=>world(...a));
function ease(a,b,t){let u=min(1,max(0,(t-a)/(b-a)));return u*u*(3-2*u)}
export function departureAt(start,viaRamp=false){
 if(gateSite(start.x,start.z)>161)return null;
 const [u,v]=local(start.x,start.z),y=start.y-gateY;
 const path=[];
 const add=items=>{for(let q of items)path.push(sitePoint(...q))};
 const ramp=v>=-19&&v<66&&u>rampX(v)&&u<rampX(v)+rampW(v)&&y>=rampH(v)&&y<11.25;
 if(viaRamp||ramp){
   add(climb.filter(q=>q[2]>v+3.36));
   add(upper.slice(2));add(overfly);
 }else if(v<164.3&&y<6.09&&u>-24&&u<13.4){
   // Through the lower hall. Approaching the far curb from the ground
   // requires one extra climb to get above a parked vehicle.
   if(v>151&&v<164.3&&y<3.03)add([[u,3.42,v+2.05]]);
   add(concourse.filter(q=>q[2]>v+3.3));
   add(overfly);
 }else if(y<21.5&&v<150.1&&v>=32&&u>-28.2&&u<31){
   add(upper.filter(q=>q[2]>v+3.67));
   add(overfly);
 }else if(y>84&&abs(u)<53&&v>155&&v<220){
   add([[-39,82,205],[-62,69,231],[-79,64,261],[-83,73,286],[-76,89,308]]);
 }else if(u< -35&&u> -86&&v>33&&v<99&&y>23){
   add([[-67,30,83],[-78,28,109],[-80,27,136],[-73,31,169],[-57,36,196],[-49,52,223],[-47,76,252]]);
 }else if(y>64&&abs(u)>104){
   // The overhead view enters across the centre, above the leaf roof.
   let s=u<0?-1:1;
   add([[134*s,170,104],[74*s,109.4,103.1],[24*s,67.8,106.3],[-1.2,44.9,119.2],
     [-2.9,32.8,142.5],[1.3,25.6,168.45],...overfly]);
 }else if(v>189&&y>21&&y<81){
   add(overfly.slice(4));
 }else if(v<190&&y>=17){
   if(v<56)add([[u*.7,max(31,y*.82),72]]);
   if(v<116)add([[u*.29,37.52,119]]);
   if(v<155)add([[-2.29,max(28,.83*y),159]]);
   add(overfly);
 }else if(v>161&&v<241){
   add([[u,max(y+8,18),v+11],[u*.79,29.5,v+19.44]]);
   add(overfly.slice(v<186?1:4));
 }else if(y<10&&v<=-21){
   add(concourse.filter(q=>q[2]>v+3.3));add(overfly);
 }else return null;
 return {path};
}
// Use the authored camera path inside the two floor envelopes. Only
// blend in the terrain look-ahead again once the camera clears the structure.
export function placeOnTrack(q,originalY){
 if(originalY>gateY+86||gateSite(q.x,q.z)>69)return;
 const [u,v]=local(q.x,q.z);
 if(v< -94||v>232||abs(u)>80)return;
 const alpha=(1-ease(42,86,originalY-gateY))*ease(-94,-55,v)*(1-ease(194,232,v))*(1-ease(41,80,abs(u)));
 q.y+=(originalY-q.y)*alpha;
}
// Free flight retains the correct side of slabs when climbing or descending.
// Standoff is calculated before integrating the camera, so a held key cannot
// oscillate between floors, even at the highest throttle setting.
export function clearance(x,z,prevY){
 const [u,v]=local(x,z),y=prevY-gateY;
 let floor=-Infinity,top=Infinity;
 const roof=(h,thickness)=>{
   if(y>=h-thickness*.53)floor=max(floor,h+1.394);
   else top=min(top,h-thickness-.68);
 };
 if(v>=-72&&v<=37&&abs(u)<59)floor=1.564;
 if(v>=-19.2&&v<66&&u>=rampX(v)-.139&&u<=rampX(v)+rampW(v)+.17)floor=max(floor,rampH(v)+1.536);
 if(v< -30&&v> -42&&hypot(u+2.25,v+35.75)<5.57){
   const dist=hypot((u+2.25)*.463,v+35.75);
   floor=max(floor,2.042+1.289*(1-ease(.69,4.19,dist)));
 }
 if(u>-47&&u<53.04&&v>=rim(u)&&v<rim(u)+archDepth(u))roof(height(u,16.08*(v-rim(u))/archDepth(u)),1.28);
 if(v<=37&&u>-56&&u<12&&v>deskFront(u))roof(deskY(u,v),.9);
 if(v>=37&&v<=148.72&&u>=leftEdge(v)&&u<=rightEdge(v))roof(deck,1.014);
 if(v>148.72&&v<159.84&&u>=-30.3&&u<=23)roof(deck,1.01);
 if(v>=37&&v<166.78&&u>-24&&u<19&&y<deck-.53)floor=max(floor,1.567);
 if(v>=bayFront(u)&&v<bayBack(u)&&u>-35&&u<32)roof(bayRoof(u,v),1.084);
 // Ease into the lower hall before reaching the projecting metal fascia.
 // The upper approach and the ramp remain independent of this low corridor.
 if(v>-12&&v<25.46&&u>-22.9&&u<min(10.47,rampX(v)-.12)&&y<deck-.51){
    top=min(top,2.223+.00384*(v-25.46)**2);
 }
 if(v>15&&v<152&&u>-22.9&&u<12.46&&y<deck-.526){
    for(const [d,c] of [[25.46,2.223],[34.5,2.85],[52.66,2.679],[78.75,2.6],[113.2,2.668],[147.39,1.938]]){
      top=min(top,c+.043*(v-d)*(v-d));
    }
 }
 if(v>122&&v<146&&abs(u+2.25)<15.35&&y>deck-.52&&y<deck+5.8){
   top=min(top,deck+2.64+.064*(v-130.14)**2,deck+1.936+.082*(v-138.75)**2);
 }
 if(v>142&&v<264)for(let car of coaches){
   const [a,h,d,yaw]=car.pose,dx=u-a,dz=v-d;
   if(car.level&&y<deck-1&&v<164)continue;
   const along=abs(dx*cos(yaw)+dz*sin(yaw)),cross=abs(dz*cos(yaw)-dx*sin(yaw));
   const dist=hypot(max(0,along-(car.type?4.54:6.08)),max(0,cross-1.42));
   if(dist<4.43)floor=max(floor,h+1.46+(car.type?2.5:2.95)*(1-ease(0,4.43,dist)));
 }
 return [floor+gateY,max(floor,top)+gateY];
}

