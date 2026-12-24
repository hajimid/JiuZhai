import {fs} from './common.js';
export const lakeFrag=fs+/* glsl */`
uniform sampler2D treflection;
uniform mat4 uMirror;
varying vec3 vPos,vNormal,vMeta;
vec2 ripple(vec2 uv,float time){
 vec3 p=texture2D(tnoise,uv+vec2(.0013,.0026)*time).rgb;
 vec3 q=texture2D(tnoise,rot(.72)*uv*1.136-vec2(.0017,.00087)*time).rgb;
 return (p.xy+q.yx-1.)*.76+(p.zx+q.zy-vec2(.815,1.))*.24;
}
void main(){
 vec3 p=vPos;
 float deep=max(vMeta.x,0.);
 vec3 V=(cameraPosition-p);
 float dist=length(V); V/=max(.01,dist);
 vec2 xy=p.xz;
 float t=uTime,flow=vMeta.y;
 vec2 dir=normalize(vNormal.xz+vec2(.0004,-.0006));
 vec2 uv=xy+vec2(-.552,.833)*p.y;
 float calm=smoothstep(.01,.41,flow);
 float fall=smoothstep(.41,1.34,length(vNormal.xz));
 float speed=uWind+.47*uRain;
 vec2 n1=ripple(xy*.014+vec2(.021,.03),t*speed);
 vec2 n2=ripple(xy*vec2(.061,.113)+.018*n1,t*1.47*speed);
 vec2 delta=n1*.49+n2*.36+ripple(xy*.0028,t*.75)*.16;
 float near=inv(75.,640.,dist);
 vec2 grid=xy*.78;
 vec2 rain=vec2(0.);
 if(uRain>.01){
   vec2 cell=floor(grid);float s=fract(t*1.61+rand(cell));
   vec2 v=fract(grid)-.5;
   rain=normalize(v+.0001)*cos((length(v)-s*.44)*92.)*inv(.02,.093,abs(length(v)-s*.44))*(1.-s)*uRain*.095;
 }
 vec3 N=normalize(vNormal+vec3(delta.x,0.,delta.y)*(.021*speed+.010*near+.12*calm)+vec3(rain.x,0.,rain.y));
 float glancing=1.-sat(dot(N,V));
 float fresnel=.051+.94*pow(glancing,3.25);
 vec4 coord=uMirror*vec4(p,1.);
 vec2 st=coord.xy/coord.w*.5+.5;
 // Fine wind rows elongate the reflected colour horizontally at grazing angles.
 float row=noiseF(vec2(dot(xy,V.zx*vec2(-1.,1.))*.021,dot(xy,V.xz)*.16+t*.016))-.5;
 st+=(delta*vec2(.84,1.)+row*vec2(.142,.31)*near)*(.0071+.0124*near)*speed+rain*.25;
 float good=smoothstep(0.,.039,min(min(st.x,st.y),min(1.-st.x,1.-st.y)))*inv(.8,7.,abs(uMirrorY-p.y));
 vec3 refl=texture2D(treflection,clamp(st,.002,.998)).rgb;
 vec3 fallback=mix(vec3(.097,.29,.307),fogColor(-V),.25+.35*glancing);
 refl=mix(fallback,refl,good);
 float shine=pow(sat(dot(reflect(-uSun,N),V)),1433.);
 float scatter=smoothstep(.76,.998,dot(reflect(-uSun,N),V));
 float shade=localSun(p+vec3(0.,.13,0.));
 vec3 tint=mix(vec3(.029,.548,.596),vec3(.014,.431,.575),smoothstep(.1,5.,deep));
 float mirror=smoothstep(1010.,1170.,p.x)*inv(-300.,-170.,p.z)*.12;
 float alpha=sat(fresnel+.04+mirror+calm*.23+.064*uRain);
 if(p.z< -11330.){
   float gorge=inv(-11640.,-11330.,p.z);
   tint=mix(tint,vec3(.312,.589,.501),gorge*.94);
   alpha=mix(alpha,.82,gorge*.81);
 }
 vec3 water=mix(tint,refl,sat(fresnel/(.01+alpha)*1.27));
 water+=(pow(max(0.,delta.y*1.67),3.)*.093+shine*.87+scatter*.21)*shade*tintSun()*sunPower();
 if(flow>.01){
   vec2 rd=vec2(dot(dir,xy),dot(vec2(-dir.y,dir.x),xy));
   rd=mix(rd,vec2(-p.y,p.x),fall);
   float a=noiseF((uv-dir*mod(t,750.)*1.61)*.054);
   float b=noiseM((uv-dir*mod(t,750.)*.98)*.053);
   float streak=noiseF(vec2(rd.y*.078,rd.x*.016-t*.123));
   float foamy=smoothstep(.44,.89,a*.49+b*.38+streak*.49+.24*fall+.16*inv(.0,.7,deep));
   float foam=sat(flow*foamy*.91+fall*.21);
   float w=smoothstep(.14,.6,fall);
   float striation=noiseF(vec2(p.x*.118,p.y*.013+t*.13));
   float striation2=noiseM(vec2(p.x*.126,p.y*.009+t*.081));
   float gaps=smoothstep(.021,.83,striation*.43+striation2*.76);
   foam=mix(foam,.45+.53*gaps,w);
   foam*=.81+.19*noiseF(xy*.061);
   vec3 bubbles=vec3(.837,.917,.953)*(.671+shade*.288)+vec3(streak*.081);
   water=mix(water,bubbles,foam);alpha=mix(alpha,.942,foam);
   water=mix(water,mix(vec3(.221,.361,.395),vec3(.97,1.,1.),.12+gaps*.821)*(.849+.171*shade)+vec3(.093*striation),w*.907);
   alpha=mix(alpha,.971,w);
   water=mix(water,mix(vec3(.383,.683,.825),vec3(.944,.98,1.),striation2),uSeason.w*w*.748);
 }
 float ice=uSeason.w*(1.-flow)*inv(.1,1.11,deep)*smoothstep(.17,.68,noiseM(xy*.032));
 water=mix(water,vec3(.688,.846,.907)*(.86+shade*.14),ice);
 alpha=mix(alpha,.75,ice);
 gl_FragColor=vec4(aerial(surround(water),p),alpha);
}
`;
