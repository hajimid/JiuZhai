// Display-referred lighting. All environment terms are shared by the reflected and main cameras.
export const basic=/* glsl */`
uniform float uTime,uPass,uMirrorY,uHaze,uCover,uRain,uSnow,uEvening,uWind,uRange;
uniform vec4 uSeason;
uniform vec3 uSun,uEye;
uniform sampler2D tnoise,tshadow,tlight,tShelter;
float roofHeight(vec2 xz){
 vec2 xy=(xz+vec2(64.,80.))/vec2(128.,256.);
 if(any(lessThan(xy,vec2(0.)))||any(greaterThanEqual(xy,vec2(1.))))return 0.;
 return texture2D(tShelter,xy).r*21.25;
}
uniform mat4 uShadowMatrix;
uniform vec2 uShadowSize;
const float PI=3.141592653589793;
float sat(float a){return clamp(a,0.,1.);}
float inv(float a,float b,float v){return 1.-smoothstep(a,b,v);}
mat2 rot(float a){float s=sin(a),c=cos(a);return mat2(c,s,-s,c);}
float rand(vec2 p){
 vec3 p3=fract(p.xyx*.1031);p3+=dot(p3,p3.yzx+33.33);
 return fract((p3.x+p3.y)*p3.z);
}
float sq(float a){return a*a;}
float noiseM(vec2 p){return texture2D(tnoise,p).r;}
float noiseF(vec2 p){return texture2D(tnoise,p).g;}
float snowLine(){return dot(uSeason,vec4(3280.,4010.,3360.,2540.))+smoothstep(3820.,10300.,uEye.z)*191.*(uSeason.x+uSeason.z)-uSnow*233.;}
float snowDust(){return max(uSeason.w,uSnow*.41);}
float sunPower(){return 1.-uCover*.87;}
float lightPattern(vec3 p){
 float wide=noiseM(p.xz*.00062+vec2(.028,.01)+uTime*.00055);
 return .61+smoothstep(.17,.66,wide)*.39;
}
vec3 tintSun(){return mix(vec3(1.,.969,.876),vec3(1.13,.744,.46),uEvening);}
vec3 tintSky(){return mix(vec3(.74,.863,1.04),vec3(.62,.703,.929),uEvening);}
vec3 surround(vec3 color){
 vec3 twilight=color*vec3(1.09,.925,.866);
 twilight.b+=.047;
 color=mix(color,twilight,uEvening);
 return mix(color,mix(vec3(dot(color,vec3(.21,.73,.06))),color,.85)*vec3(.88,.94,.997),uCover);
}
vec3 fogColor(vec3 ray){
 float a=pow(max(dot(uSun,ray),0.),4.);
 vec3 f=mix(vec3(.477,.655,.828),vec3(.797,.864,.943),a);
 f=mix(f,vec3(.731,.779,.811)+vec3(.087,.094,.105)*uHaze,uCover*.91);
 return mix(f,mix(vec3(.751,.625,.691),vec3(1.,.764,.535),a),uEvening);
}
vec3 aerial(vec3 color,vec3 p){
 vec3 d=p-cameraPosition;float dist=max(1.,length(d));vec3 v=d/dist;
 float rate=(.000369+.000090*uCover+uHaze*.00285+uRain*.00052+uSnow*.00043);
 float h=exp(-max(0.,(p.y+cameraPosition.y)*.5-2630.)*.00044);
 float softLayer=exp(-abs(p.y-2740.)*.0055)*smoothstep(300.,2150.,dist);
 float l=dist*rate*h+softLayer*(.173+uHaze*.22);
 float mist=1.-exp(-l);
 vec3 shade=mix(color,fogColor(v),mist);
 return shade;
}
vec3 iceTone(float n){
 return mix(vec3(.699,.816,.917),vec3(1.,1.,.999),n);
}
vec3 needles(float seed){
 vec3 spring=mix(vec3(.128,.301,.21),vec3(.42,.562,.269),seed);
 vec3 summer=mix(vec3(.086,.226,.19),vec3(.258,.492,.267),seed);
 vec3 autumn=mix(vec3(.116,.221,.195),vec3(.355,.44,.239),seed);
 vec3 winter=mix(vec3(.109,.202,.213),vec3(.266,.378,.324),seed);
 return spring*uSeason.x+summer*uSeason.y+autumn*uSeason.z+winter*uSeason.w;
}
vec3 broadleaf(float t){
 vec3 spring=mix(vec3(.216,.457,.239),vec3(.763,.816,.267),t);
 spring=mix(spring,vec3(1.,.765,.779),smoothstep(.899,.962,t));
 vec3 summer=mix(vec3(.082,.301,.185),vec3(.585,.723,.164),t);
 vec3 autumn=mix(vec3(.218,.363,.202),vec3(.678,.639,.216),smoothstep(.104,.337,t));
 autumn=mix(autumn,vec3(.929,.623,.166),smoothstep(.33,.553,t));
 autumn=mix(autumn,vec3(.851,.371,.127),smoothstep(.518,.812,t));
 autumn=mix(autumn,vec3(.729,.221,.094),smoothstep(.758,.949,t));
 vec3 winter=mix(vec3(.272,.225,.193),vec3(.529,.465,.331),t);
 return uSeason.x*spring+uSeason.y*summer+uSeason.z*autumn+uSeason.w*winter;
}
`;
export const fs=basic+/* glsl */`
bool clipped(vec3 p){return uPass==1.&&p.y<uMirrorY-.075;}
float readShade(vec2 p,float z){
 vec4 s=texture2D(tshadow,p);float d=dot(s.rg,vec2(1.,1./255.));
 return 1.-smoothstep(.00016,.00131,z-d);
}
vec4 writeDepth(){
 float d=gl_FragCoord.z*255.;return vec4(floor(d)/255.,fract(d),0.,1.);
}
vec3 slopeShade(vec3 p){
 vec2 uv=(p.xz+vec2(3072.,13824.))/vec2(12288.,32768.);
 vec3 a=texture2D(tlight,vec2(uv.x,1.-uv.y)).rgb;
 float influence=1.-smoothstep(.456,.498,max(abs(uv.x-.5),abs(uv.y-.5)));
 return mix(vec3(1.),a,influence);
}
float localSun(vec3 p){
 vec3 q=(uShadowMatrix*vec4(p,1.)).xyz*.5+.5;
 vec2 delta=abs(q.xy-.5);
 float blend=1.-smoothstep(.39,.496,max(delta.x,delta.y));
 if(blend<=0.||q.z<0.||q.z>=1.)return 1.;
 vec2 v=q.xy*uShadowSize;
 vec2 b=floor(v-.5);
 vec2 f=fract(v-.5);
 float lit=readShade((b+.5)/uShadowSize,q.z)*(1.-f.x)*(1.-f.y)
     +readShade((b+vec2(.5,1.5))/uShadowSize,q.z)*(1.-f.x)*f.y
     +readShade((b+vec2(1.5,.5))/uShadowSize,q.z)*f.x*(1.-f.y)
     +readShade((b+1.5)/uShadowSize,q.z)*f.x*f.y;
 return mix(1.,lit,blend);
}
float caustic(vec2 uv){
 float s=uTime*.056;
 float a=noiseF(uv*.072+vec2(.16,s*.19));
 float b=noiseM(rot(.73)*uv*.092+vec2(s*.16,.01));
 float c=noiseF(uv*.048+vec2(-.12*s,.22*s));
 return pow(max(0.,1.-abs(a-.51)*5.),5.)*pow(sat(b*1.62),2.)+pow(max(0.,1.-abs(b-c)*4.9),7.)*.81;
}
vec3 bed(vec3 p,float depth,float flow,vec3 stone,float shadow){
 float f=noiseM(p.xz*.0027)+noiseF(p.xz*.006)*.28;
 float g=noiseM(p.zx*.012+f*.057)+noiseF(p.xz*.031)*.25;
 float n=noiseF(p.xz*.081);
 float grain=texture2D(tnoise,p.xz*.071).b;
 float speed=smoothstep(.06,.74,flow);
 float cyan=1.-smoothstep(.01,1.,speed);
 float d=max(0.,depth+f*.56+g*.48-.64);
 float mineral=smoothstep(.47,.96,g*1.02+f*.32+n*.19-.21);
 vec3 pale=mix(vec3(.562,.781,.527),vec3(.895,.884,.636),mineral);
 vec3 aqua=mix(vec3(.005,.576,.509),vec3(.214,.864,.779),sat(mineral*1.25-.08));
 vec3 deep=mix(vec3(.025,.254,.446),vec3(.021,.651,.773),sat((f-.27)*1.5));
 vec3 shallow=mix(pale,aqua,smoothstep(.0,1.15,d));
 vec3 v=mix(shallow,deep,smoothstep(1.0,4.8,d));
 v=mix(v,vec3(.012,.258,.416),smoothstep(4.1,11.,d));
 float weeds=smoothstep(.706,.96,(1.-g)*.63+(1.-n)*.32+f*.31+grain*.19);
 v=mix(v,vec3(.106,.426,.23),weeds*inv(1.3,4.8,d)*.79);
 float shoal=inv(.01,2.5,depth);
 v=mix(v,v*(.38+stone*1.56),shoal*.53);
 v=mix(v,mix(vec3(.521,.572,.443),vec3(.091,.566,.519),sat(depth*1.14))*(.59+stone),speed*.66);
 v*=.895+n*.108+grain*.09;
 float wave=caustic(p.xz)*.172*inv(.7,4.8,depth);
 v+=(vec3(.98,1.,.932)*wave*sunPower()*shadow);
 v*=mix(vec3(.65,.761,.879),vec3(1.014,1.025,1.04),mix(shadow*.9+.1*sat(depth),1.,smoothstep(6.,19.,depth)));
 return v*mix(vec3(1.),vec3(.79,.835,.91),uCover);
}
`;
export const objectVert=/* glsl */`
attribute vec3 ma;
varying vec3 vPos,vNormal,vMeta;
void main(){
 vPos=position;vNormal=normal;vMeta=ma;
 gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
}`;
export const earthFrag=fs+/* glsl */`
uniform sampler2D tstone,tstonen,tearth,tearthn,tleaf,tmoss,tcanopy,tcliff,tpebble;
varying vec3 vPos,vNormal,vMeta;
void main(){
 if(clipped(vPos))discard;
 if(uPass==2.){gl_FragColor=writeDepth();return;}
 float dist=distance(cameraPosition,vPos);
 vec3 nor=normalize(vNormal);
 vec3 p=vPos;
 vec2 xy=p.xz;
 vec2 st=p.xz+p.y*vec2(.42,.817);
 float slope=1.-sat(nor.y);
 float irr=noiseM(xy*.0025)+.25*noiseF(xy*.0069);
 vec3 bumps=texture2D(tnoise,st*.00154).rgb;
 float ledge=smoothstep(.289,.565,slope+.085*irr+.146*bumps.g-.138);
 float treeLine=inv(3510.,3890.,p.y-irr*258.);
 float plant=treeLine*(1.-ledge);
 float snow=smoothstep(snowLine()-98.,snowLine()+122.,p.y+irr*295.-165.+bumps.g*164.-73.-slope*457.);
 snow=max(snow,snowDust()*smoothstep(.11,.81,nor.y*.97+bumps.r*.88-.16));
 vec3 visibility=slopeShade(p);
 float skyExposure=mix(.64,1.02,visibility.b);
 float light=localSun(p+nor*.5)*mix(visibility.r,visibility.g,uEvening);
 vec3 stone=texture2D(tstone,st*.049).rgb;
 vec3 pebbles=texture2D(tpebble,xy*.21).rgb;
 stone=mix(stone,pebbles,inv(6.,17.,dist)*.84);
 vec3 dirt=texture2D(tearth,xy*.084).rgb;
 float depth=vMeta.x-p.y;
 if(depth>-.089&&vMeta.x>100.){
  vec3 water=bed(p,depth,vMeta.y,stone,light);
  if(depth>.01){gl_FragColor=vec4(aerial(surround(water),p),1.);return;}
 }
 vec3 rock=texture2D(tstone,st*.006).rgb;
 float castShade=lightPattern(p);
 float bedrock=dot(mix(stone,rock,.64),vec3(.381,.413,.206));
 vec3 basis=pow(abs(nor),vec3(5.));basis/=max(.02,basis.x+basis.y+basis.z);
 vec2 warp=vec2(bumps.r,bumps.g)*.087;
 vec3 cliff=texture2D(tcliff,p.zy*.0098+warp).rgb*basis.x+
 texture2D(tcliff,p.xz*.0098+warp).rgb*basis.y+texture2D(tcliff,p.xy*.0098+warp).rgb*basis.z;
 float greyCliff=(dot(cliff,vec3(.41,.46,.13))-.36)*1.62+.45;
 float hold=inv(.19,.56,slope);

 vec3 strata=vec3(.794,.797,.77)*mix(.67,1.46,bedrock);
 strata*=mix(vec3(.746,.709,.668),vec3(1.079,1.046,1.019),bumps.g);
 strata*=.76+bumps.b*.56;
 strata*=mix(.71,1.108,bumps.g);
 strata=mix(strata,vec3(.932,.941,.965)*greyCliff+vec3(.016,.037,.011),.84-.4*hold);

 vec3 terrain=mix(strata*.72+vec3(.107,.086,.078),vec3(.391,.395,.202),smoothstep(.24,.78,irr)*treeLine*.38);
 vec3 moss=texture2D(tmoss,xy*.0373).rgb;
 vec3 small=mix(texture2D(tleaf,xy*.274).rgb,dirt,.55);
 vec3 earth=mix(small,moss,(.15+bumps.r*.585)*treeLine);
 earth*=mix(vec3(.728,.924,.665),vec3(1.015,.867,.617),uSeason.z);
 earth*=.739+texture2D(tnoise,xy*.023).g*.529;
 vec3 woods=texture2D(tcanopy,xy*.00183).rgb;
 float tint=sat(.46*woods.b+irr*.61+.34*bumps.r-.274);
 vec3 trees=mix(needles(sat(.28+irr*.35)),broadleaf(tint),smoothstep(.327,.775,woods.g+bumps.g*.56-.31)*(.112+.655*inv(2660.,3150.,p.y)));
 trees*=1.33*(.132+woods.r*.93);
 float variance=noiseM(st*.00052)*.64+noiseF(st*.00162)*.32;
 trees*=.664+variance*.667;
 vec3 surface=mix(earth,trees,smoothstep(uRange*.34,uRange*.891,dist)*.99);
 surface=mix(surface,mix(trees,strata,.43),smoothstep(.31,.53,slope)*.69);
 surface*=mix(.81,1.,smoothstep(0.,1120.,dist));
 if(p.z< -11552. && p.x>3390. && p.x<3805.) {
   vec2 rel=p.xz-vec2(3552.,-11938.);
   float u=dot(rel,vec2(-.925,.38)),v=dot(rel,vec2(.38,.925));
   float turf=inv(65.,85.,abs(u+9.))*inv(151.,179.,abs(v-94.))*smoothstep(.54,.85,nor.y)*inv(-.87,-.18,depth);
   float grass=.531+dirt.g*.838+.421*bumps.r+.206*woods.r;
   surface=mix(surface,vec3(.204+.076*uSeason.z,.478-.033*uSeason.z,.168)*grass,turf*.972);
 }
 vec3 col=mix(terrain,surface,plant);
 // Eroded bands and dusting of snow on shaded spurs, at long viewing distances.
 float alpine=smoothstep(3270.,3830.,p.y);
 float blueRock=greyCliff*.81+bedrock*.31;
 terrain=mix(terrain,vec3(.626,.653,.695)*blueRock,alpine);
 col=mix(col,terrain,alpine);
 float ridge=noiseF(st*.0018)+.421*noiseM(st*.0063)+.14*noiseF(st*.021);
 snow*=1.-alpine*smoothstep(.256,.628,slope+.517*(ridge-.58))*inv(.14,.72,abs(irr-.54))*.84;
 
 // The small channel lies in a shallow cut with low gravel banks. Blend
 // out the pebbles before the water grid ends and break up the wet line.
 float shoreRange=(p.z< -11630.&&p.z> -12162.&&p.x>3526.&&p.x<3834.)
     ?1.09+.27*bumps.r+.19*dirt.g:3.;
 float shore=inv(.1,shoreRange,-depth)*step(100.,vMeta.x);
 col=mix(col,(stone+dirt*.48)*vec3(1.17,1.078,.961),shore*.89);
 col=mix(col,iceTone(woods.r*.42+bumps.g*.59),snow);
 vec3 detail=mix(texture2D(tstonen,st*.049).xyz,texture2D(tearthn,xy*.084).xyz,plant)*2.-1.;
 nor=normalize(nor+vec3(detail.x,0.,detail.y)*.52+vec3(bumps.g-.5,0.,bumps.b-.41)*.30);
 float diffuse=sat(dot(nor,uSun)*.91+.09);
 vec3 ambient=tintSky()*(.451+.072*plant+.196*uCover+.078*nor.y);
 vec3 direct=tintSun()*diffuse*sunPower()*light*castShade*.82;
 col*=ambient*skyExposure+direct;
 col*=1.-uRain*.15;
 gl_FragColor=vec4(aerial(surround(col),p),1.);
}`;
export const skyVert=/* glsl */`
varying vec3 vDirection;
void main(){
 vDirection=position;
 vec4 pos=projectionMatrix*viewMatrix*vec4(cameraPosition+position,1.);
 gl_Position=pos.xyww;
}`;
export const skyFrag=basic+/* glsl */`
uniform sampler2D tsunny,tcloud,tdusk;
varying vec3 vDirection;
void main(){
 vec3 v=normalize(vDirection);
 float h=asin(clamp(v.y,-1.,1.));
 float az=atan(v.x,-v.z),s=atan(uSun.x,-uSun.z);
 float theta=(az-s)/(2.*PI)+.60+uTime*.000046;
 vec3 sky=textureLod(tsunny,vec2(theta,.052+max(h,0.)*.602),.18).rgb;
 vec3 clouds=textureLod(tcloud,vec2(theta+uTime*.00029,.01+max(h,0.)*.63),.24).rgb;
 vec3 evening=textureLod(tdusk,vec2(theta,max(h,0.)*.528),.18).rgb;
 sky=mix(sky,clouds*(1.-.28*uRain-.16*uSnow),uCover);
 sky=mix(sky,evening*vec3(1.153,.915,.843),uEvening);
 float a=dot(v,uSun);
 sky+=vec3(1.,.919,.74)*pow(max(a,0.),42.)*.21*sunPower();
 sky=mix(fogColor(v),sky,smoothstep(.029,.196+uHaze*.42,h));
 gl_FragColor=vec4(sky,1.);
}`;
