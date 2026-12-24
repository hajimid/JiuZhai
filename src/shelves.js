// z increases upstream. The rock face and the hydraulic profile share the same rim.
export const falls=[
 {x:576,z:-807,y:2433,h:22.6,r:111,pearl:true},
 {x:2415,z:-415,y:2353,h:24.5,r:143,pearl:false}
];
export function margin(f,x){
 let i=x-f.x;
 return f.z+.00112*i*i+Math.sin(i*.114)*1.9+Math.sin(i*.049)*2.6
   +(f.pearl?Math.sin(.083*i+1.74)*4.52:Math.sin(.058*i-1.1)*2.16)
   +.75*Math.sin(.442*i+1.5)+.63*Math.cos(.247*i);
}
export function vein(f,x){
 let u=x-f.x;
 return (f.pearl?.52:.40)+.23*Math.sin(u*.192+.72)+.133*Math.cos(u*.378-.07)+.22*Math.sin(u*.73+1.41)+.14*Math.cos(u*1.179)+.084*Math.sin(u*2.28);
}
function smooth(a,b,t){let v=(t-a)/(b-a);v=v<0?0:v>1?1:v;return v*v*(3-2*v)}
export function grade(f,x,z,h,out){
 const u=Math.abs(x-f.x);
 if(u>=f.r+5)return h;
 const d=margin(f,x)-z;
 if(d< -16||d>36)return h;
 const mix=smooth(f.r+5,f.r-2,u)*smooth(-16,-7,d)*smooth(36,26,d);
 const v=vein(f,x);
 const y=f.y;
 let w=y+.15+.22*Math.sin(x*.22),g=y+.14-.44*v+.16*Math.sin(x*.78);
 let ground,level;
 if(d<=-2.66){
  // Emergent islands at the crest take low willows and divert the stream.
  let islet=(1-smooth(.02,.36,v))*(1-smooth(3,10,-d));
  ground=g-.62+islet*1.34+.19*Math.cos(x*.42+z*.898);
  level=w+.016*(-d);
 }else{
  ground=y-.62-f.h*smooth(-2.66,.97,d)-.96*smooth(10,29,d);
  level=d<11?ground-.12:y-f.h-.04+.25*Math.cos(.192*x+.04*d);
  if(d>11)ground=y-f.h-.64-.89*smooth(13,32,d);
 }
 if(out){
   out.w=out.w?out.w+(level-out.w)*mix:level;out.q=Math.max(out.q,.83*mix);
 }
 return h+(ground-h)*mix;
}
