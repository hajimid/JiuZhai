(()=>{var en=`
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
`,Rn=en+`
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
`,gl=`
attribute vec3 ma;
varying vec3 vPos,vNormal,vMeta;
void main(){
 vPos=position;vNormal=normal;vMeta=ma;
 gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
}`,yu=Rn+`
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
}`,Mu=`
varying vec3 vDirection;
void main(){
 vDirection=position;
 vec4 pos=projectionMatrix*viewMatrix*vec4(cameraPosition+position,1.);
 gl_Position=pos.xyww;
}`,Su=en+`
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
}`;var Yu=0,jl=1,Zu=2;var Ql=1,Ju=2,oi=3,Mi=0,Ze=1,Ue=2,bi=0,os=1,th=2,eh=3,nh=4,$u=5,Bi=100,Ku=101,ju=102,Qu=103,tf=104,ef=200,nf=201,sf=202,rf=203,ua=204,fa=205,of=206,af=207,cf=208,lf=209,hf=210,uf=211,ff=212,df=213,pf=214,Oa=0,Ba=1,za=2,as=3,ka=4,Va=5,Ha=6,Ga=7,ih=0,mf=1,gf=2,wi=0,xf=1,vf=2,_f=3,yf=4,Mf=5,Sf=6,bf=7;var sh=300,ps=301,ms=302,Wa=303,qa=304,co=306,Gs=1e3,Wn=1001,da=1002,Xe=1003,wf=1004;var lo=1005;var Xn=1006,Xa=1007;var Gi=1008;var ai=1009,rh=1010,oh=1011,js=1012,Ya=1013,Wi=1014,Jn=1015,Qs=1016,Za=1017,Ja=1018,tr=1020,ah=35902,ch=35899,lh=1021,hh=1022,Dn=1023,Ws=1026,er=1027,nr=1028,$a=1029,uh=1030,Ka=1031;var ja=1033,ho=33776,uo=33777,fo=33778,po=33779,Qa=35840,tc=35841,ec=35842,nc=35843,ic=36196,sc=37492,rc=37496,oc=37808,ac=37809,cc=37810,lc=37811,hc=37812,uc=37813,fc=37814,dc=37815,pc=37816,mc=37817,gc=37818,xc=37819,vc=37820,_c=37821,yc=36492,Mc=36494,Sc=36495,bc=36283,wc=36284,Tc=36285,Ec=36286;var Nr=2300,pa=2301,ha=2302,Gl=2400,Wl=2401,ql=2402;var Tf=3200,Ef=3201;var Af=0,Cf=1,Ti="",xn="srgb",cs="srgb-linear",Or="linear",re="srgb";var rs=7680;var Xl=519,Rf=512,Pf=513,If=514,fh=515,Df=516,Lf=517,Uf=518,Ff=519,ma=35044,dh=35048;var ph="300 es",qn=2e3,Br=2001;var Si=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},$e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var xl=Math.PI/180,ga=180/Math.PI;function Oi(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return($e[n&255]+$e[n>>8&255]+$e[n>>16&255]+$e[n>>24&255]+"-"+$e[t&255]+$e[t>>8&255]+"-"+$e[t>>16&15|64]+$e[t>>24&255]+"-"+$e[e&63|128]+$e[e>>8&255]+"-"+$e[e>>16&255]+$e[e>>24&255]+$e[i&255]+$e[i>>8&255]+$e[i>>16&255]+$e[i>>24&255]).toLowerCase()}function Xt(n,t,e){return Math.max(t,Math.min(e,n))}function Xp(n,t){return(n%t+t)%t}function vl(n,t,e){return(1-e)*n+e*t}function ri(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ce(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var qt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Xt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Xt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ye=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=u,t[e+1]=d,t[e+2]=p,t[e+3]=x;return}if(f!==x||l!==u||c!==d||h!==p){let m=1-a,g=l*u+c*d+h*p+f*x,M=g>=0?1:-1,v=1-g*g;if(v>Number.EPSILON){let w=Math.sqrt(v),E=Math.atan2(w,g*M);m=Math.sin(m*E)/w,a=Math.sin(a*E)/w}let _=a*M;if(l=l*m+u*_,c=c*m+d*_,h=h*m+p*_,f=f*m+x*_,m===1-a){let w=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=w,c*=w,h*=w,f*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[o],u=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*f+l*d-c*u,t[e+1]=l*p+h*u+c*f-a*d,t[e+2]=c*p+h*d+a*u-l*f,t[e+3]=h*p-a*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),f=a(r/2),u=l(i/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=i+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>f){let d=2*Math.sqrt(1+i-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-i-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Xt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*f+this._w*u,this._x=i*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(bu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(bu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+l*c+o*f-a*h,this.y=i+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Xt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return _l.copy(this).projectOnVector(t),this.sub(_l)}reflect(t){return this.sub(_l.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Xt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_l=new O,bu=new Ye,Vt=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],d=i[5],p=i[8],x=s[0],m=s[3],g=s[6],M=s[1],v=s[4],_=s[7],w=s[2],E=s[5],T=s[8];return r[0]=o*x+a*M+l*w,r[3]=o*m+a*v+l*E,r[6]=o*g+a*_+l*T,r[1]=c*x+h*M+f*w,r[4]=c*m+h*v+f*E,r[7]=c*g+h*_+f*T,r[2]=u*x+d*M+p*w,r[5]=u*m+d*v+p*E,r[8]=u*g+d*_+p*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,p=e*f+i*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=f*x,t[1]=(s*c-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=u*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(yl.makeScale(t,e)),this}rotate(t){return this.premultiply(yl.makeRotation(-t)),this}translate(t,e){return this.premultiply(yl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},yl=new Vt;function mh(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function zr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Nf(){let n=zr("canvas");return n.style.display="block",n}var wu={};function qs(n){n in wu||(wu[n]=!0,console.warn(n))}function Of(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Tu=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Eu=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yp(){let n={enabled:!0,workingColorSpace:cs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===re&&(s.r=yi(s.r),s.g=yi(s.g),s.b=yi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===re&&(s.r=Hs(s.r),s.g=Hs(s.g),s.b=Hs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ti?Or:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return qs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return qs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[cs]:{primaries:t,whitePoint:i,transfer:Or,toXYZ:Tu,fromXYZ:Eu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:xn},outputColorSpaceConfig:{drawingBufferColorSpace:xn}},[xn]:{primaries:t,whitePoint:i,transfer:re,toXYZ:Tu,fromXYZ:Eu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:xn}}}),n}var Kt=Yp();function yi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Hs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Rs,xa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Rs===void 0&&(Rs=zr("canvas")),Rs.width=t.width,Rs.height=t.height;let s=Rs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Rs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=zr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=yi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(yi(e[i]/255)*255):e[i]=yi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Zp=0,Xs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=Oi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ml(s[o].image)):r.push(Ml(s[o]))}else r=Ml(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Ml(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?xa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Jp=0,Sl=new O,je=class n extends Si{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Wn,s=Wn,r=Xn,o=Gi,a=Dn,l=ai,c=n.DEFAULT_ANISOTROPY,h=Ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=Oi(),this.name="",this.source=new Xs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new qt(0,0),this.repeat=new qt(1,1),this.center=new qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Sl).x}get height(){return this.source.getSize(Sl).y}get depth(){return this.source.getSize(Sl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==sh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Gs:t.x=t.x-Math.floor(t.x);break;case Wn:t.x=t.x<0?0:1;break;case da:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Gs:t.y=t.y-Math.floor(t.y);break;case Wn:t.y=t.y<0?0:1;break;case da:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};je.DEFAULT_IMAGE=null;je.DEFAULT_MAPPING=sh;je.DEFAULT_ANISOTROPY=1;var ye=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,_=(d+1)/2,w=(g+1)/2,E=(h+u)/4,T=(f+x)/4,S=(p+m)/4;return v>_&&v>w?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=E/i,r=T/i):_>w?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=E/s,r=S/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=T/r,s=S/r),this.set(i,s,r,e),this}let M=Math.sqrt((m-p)*(m-p)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(m-p)/M,this.y=(f-x)/M,this.z=(u-h)/M,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this.w=Xt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this.w=Xt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Xt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},va=class extends Si{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new je(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:Xn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Xs(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},vn=class extends va{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},kr=class extends je{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var _a=class extends je{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var In=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Vn):Vn.fromBufferAttribute(r,o),Vn.applyMatrix4(t.matrixWorld),this.expandByPoint(Vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ko.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ko.copy(i.boundingBox)),ko.applyMatrix4(t.matrixWorld),this.union(ko)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Vn),Vn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Rr),Vo.subVectors(this.max,Rr),Ps.subVectors(t.a,Rr),Is.subVectors(t.b,Rr),Ds.subVectors(t.c,Rr),Pi.subVectors(Is,Ps),Ii.subVectors(Ds,Is),es.subVectors(Ps,Ds);let e=[0,-Pi.z,Pi.y,0,-Ii.z,Ii.y,0,-es.z,es.y,Pi.z,0,-Pi.x,Ii.z,0,-Ii.x,es.z,0,-es.x,-Pi.y,Pi.x,0,-Ii.y,Ii.x,0,-es.y,es.x,0];return!bl(e,Ps,Is,Ds,Vo)||(e=[1,0,0,0,1,0,0,0,1],!bl(e,Ps,Is,Ds,Vo))?!1:(Ho.crossVectors(Pi,Ii),e=[Ho.x,Ho.y,Ho.z],bl(e,Ps,Is,Ds,Vo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},mi=[new O,new O,new O,new O,new O,new O,new O,new O],Vn=new O,ko=new In,Ps=new O,Is=new O,Ds=new O,Pi=new O,Ii=new O,es=new O,Rr=new O,Vo=new O,Ho=new O,ns=new O;function bl(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ns.fromArray(n,r);let a=s.x*Math.abs(ns.x)+s.y*Math.abs(ns.y)+s.z*Math.abs(ns.z),l=t.dot(ns),c=e.dot(ns),h=i.dot(ns);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var $p=new In,Pr=new O,wl=new O,Yn=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):$p.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Pr.subVectors(t,this.center);let e=Pr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Pr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Pr.copy(t.center).add(wl)),this.expandByPoint(Pr.copy(t.center).sub(wl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},gi=new O,Tl=new O,Go=new O,Di=new O,El=new O,Wo=new O,Al=new O,Vr=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,gi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=gi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(gi.copy(this.origin).addScaledVector(this.direction,e),gi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Tl.copy(t).add(e).multiplyScalar(.5),Go.copy(e).sub(t).normalize(),Di.copy(this.origin).sub(Tl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Go),a=Di.dot(this.direction),l=-Di.dot(Go),c=Di.lengthSq(),h=Math.abs(1-o*o),f,u,d,p;if(h>0)if(f=o*l-a,u=o*a-l,p=r*h,f>=0)if(u>=-p)if(u<=p){let x=1/h;f*=x,u*=x,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Tl).addScaledVector(Go,u),d}intersectSphere(t,e){gi.subVectors(t.center,this.origin);let i=gi.dot(this.direction),s=gi.dot(gi)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,gi)!==null}intersectTriangle(t,e,i,s,r){El.subVectors(e,t),Wo.subVectors(i,t),Al.crossVectors(El,Wo);let o=this.direction.dot(Al),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Di.subVectors(this.origin,t);let l=a*this.direction.dot(Wo.crossVectors(Di,Wo));if(l<0)return null;let c=a*this.direction.dot(El.cross(Di));if(c<0||l+c>o)return null;let h=-a*Di.dot(Al);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qt=class n{constructor(t,e,i,s,r,o,a,l,c,h,f,u,d,p,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,f,u,d,p,x,m)}set(t,e,i,s,r,o,a,l,c,h,f,u,d,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Ls.setFromMatrixColumn(t,0).length(),r=1/Ls.setFromMatrixColumn(t,1).length(),o=1/Ls.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,p=a*h,x=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+p*c,e[5]=u-x*c,e[9]=-a*l,e[2]=x-u*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,p=c*h,x=c*f;e[0]=u+x*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=x+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,p=c*h,x=c*f;e[0]=u-x*a,e[4]=-o*f,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,d=o*f,p=a*h,x=a*f;e[0]=l*h,e[4]=p*c-d,e[8]=u*c+x,e[1]=l*f,e[5]=x*c+u,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,d=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=x-u*f,e[8]=p*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*f+p,e[10]=u-x*f}else if(t.order==="XZY"){let u=o*l,d=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+x,e[5]=o*h,e[9]=d*f-p,e[2]=p*f-d,e[6]=a*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Kp,t,jp)}lookAt(t,e,i){let s=this.elements;return mn.subVectors(t,e),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),Li.crossVectors(i,mn),Li.lengthSq()===0&&(Math.abs(i.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),Li.crossVectors(i,mn)),Li.normalize(),qo.crossVectors(mn,Li),s[0]=Li.x,s[4]=qo.x,s[8]=mn.x,s[1]=Li.y,s[5]=qo.y,s[9]=mn.y,s[2]=Li.z,s[6]=qo.z,s[10]=mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],d=i[13],p=i[2],x=i[6],m=i[10],g=i[14],M=i[3],v=i[7],_=i[11],w=i[15],E=s[0],T=s[4],S=s[8],y=s[12],b=s[1],A=s[5],P=s[9],D=s[13],z=s[2],H=s[6],N=s[10],Z=s[14],L=s[3],q=s[7],V=s[11],K=s[15];return r[0]=o*E+a*b+l*z+c*L,r[4]=o*T+a*A+l*H+c*q,r[8]=o*S+a*P+l*N+c*V,r[12]=o*y+a*D+l*Z+c*K,r[1]=h*E+f*b+u*z+d*L,r[5]=h*T+f*A+u*H+d*q,r[9]=h*S+f*P+u*N+d*V,r[13]=h*y+f*D+u*Z+d*K,r[2]=p*E+x*b+m*z+g*L,r[6]=p*T+x*A+m*H+g*q,r[10]=p*S+x*P+m*N+g*V,r[14]=p*y+x*D+m*Z+g*K,r[3]=M*E+v*b+_*z+w*L,r[7]=M*T+v*A+_*H+w*q,r[11]=M*S+v*P+_*N+w*V,r[15]=M*y+v*D+_*Z+w*K,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],p=t[3],x=t[7],m=t[11],g=t[15];return p*(+r*l*f-s*c*f-r*a*u+i*c*u+s*a*d-i*l*d)+x*(+e*l*d-e*c*u+r*o*u-s*o*d+s*c*h-r*l*h)+m*(+e*c*f-e*a*d-r*o*f+i*o*d+r*a*h-i*c*h)+g*(-s*a*h-e*l*f+e*a*u+s*o*f-i*o*u+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],p=t[12],x=t[13],m=t[14],g=t[15],M=f*m*c-x*u*c+x*l*d-a*m*d-f*l*g+a*u*g,v=p*u*c-h*m*c-p*l*d+o*m*d+h*l*g-o*u*g,_=h*x*c-p*f*c+p*a*d-o*x*d-h*a*g+o*f*g,w=p*f*l-h*x*l-p*a*u+o*x*u+h*a*m-o*f*m,E=e*M+i*v+s*_+r*w;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/E;return t[0]=M*T,t[1]=(x*u*r-f*m*r-x*s*d+i*m*d+f*s*g-i*u*g)*T,t[2]=(a*m*r-x*l*r+x*s*c-i*m*c-a*s*g+i*l*g)*T,t[3]=(f*l*r-a*u*r-f*s*c+i*u*c+a*s*d-i*l*d)*T,t[4]=v*T,t[5]=(h*m*r-p*u*r+p*s*d-e*m*d-h*s*g+e*u*g)*T,t[6]=(p*l*r-o*m*r-p*s*c+e*m*c+o*s*g-e*l*g)*T,t[7]=(o*u*r-h*l*r+h*s*c-e*u*c-o*s*d+e*l*d)*T,t[8]=_*T,t[9]=(p*f*r-h*x*r-p*i*d+e*x*d+h*i*g-e*f*g)*T,t[10]=(o*x*r-p*a*r+p*i*c-e*x*c-o*i*g+e*a*g)*T,t[11]=(h*a*r-o*f*r-h*i*c+e*f*c+o*i*d-e*a*d)*T,t[12]=w*T,t[13]=(h*x*s-p*f*s+p*i*u-e*x*u-h*i*m+e*f*m)*T,t[14]=(p*a*s-o*x*s-p*i*l+e*x*l+o*i*m-e*a*m)*T,t[15]=(o*f*s-h*a*s+h*i*l-e*f*l-o*i*u+e*a*u)*T,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,p=r*f,x=o*h,m=o*f,g=a*f,M=l*c,v=l*h,_=l*f,w=i.x,E=i.y,T=i.z;return s[0]=(1-(x+g))*w,s[1]=(d+_)*w,s[2]=(p-v)*w,s[3]=0,s[4]=(d-_)*E,s[5]=(1-(u+g))*E,s[6]=(m+M)*E,s[7]=0,s[8]=(p+v)*T,s[9]=(m-M)*T,s[10]=(1-(u+x))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Ls.set(s[0],s[1],s[2]).length(),o=Ls.set(s[4],s[5],s[6]).length(),a=Ls.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Hn.copy(this);let c=1/r,h=1/o,f=1/a;return Hn.elements[0]*=c,Hn.elements[1]*=c,Hn.elements[2]*=c,Hn.elements[4]*=h,Hn.elements[5]*=h,Hn.elements[6]*=h,Hn.elements[8]*=f,Hn.elements[9]*=f,Hn.elements[10]*=f,e.setFromRotationMatrix(Hn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=qn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===qn)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Br)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=qn,l=!1){let c=this.elements,h=2/(e-t),f=2/(i-s),u=-(e+t)/(e-t),d=-(i+s)/(i-s),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===qn)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===Br)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ls=new O,Hn=new Qt,Kp=new O(0,0,0),jp=new O(1,1,1),Li=new O,qo=new O,mn=new O,Au=new Qt,Cu=new Ye,_n=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Xt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Au.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Au,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Cu.setFromEuler(this),this.setFromQuaternion(Cu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_n.DEFAULT_ORDER="XYZ";var Hr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Qp=0,Ru=new O,Us=new Ye,xi=new Qt,Xo=new O,Ir=new O,tm=new O,em=new Ye,Pu=new O(1,0,0),Iu=new O(0,1,0),Du=new O(0,0,1),Lu={type:"added"},nm={type:"removed"},Fs={type:"childadded",child:null},Cl={type:"childremoved",child:null},yn=class n extends Si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=Oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new O,e=new _n,i=new Ye,s=new O(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qt},normalMatrix:{value:new Vt}}),this.matrix=new Qt,this.matrixWorld=new Qt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Us.setFromAxisAngle(t,e),this.quaternion.multiply(Us),this}rotateOnWorldAxis(t,e){return Us.setFromAxisAngle(t,e),this.quaternion.premultiply(Us),this}rotateX(t){return this.rotateOnAxis(Pu,t)}rotateY(t){return this.rotateOnAxis(Iu,t)}rotateZ(t){return this.rotateOnAxis(Du,t)}translateOnAxis(t,e){return Ru.copy(t).applyQuaternion(this.quaternion),this.position.add(Ru.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Pu,t)}translateY(t){return this.translateOnAxis(Iu,t)}translateZ(t){return this.translateOnAxis(Du,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Xo.copy(t):Xo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(Ir,Xo,this.up):xi.lookAt(Xo,Ir,this.up),this.quaternion.setFromRotationMatrix(xi),s&&(xi.extractRotation(s.matrixWorld),Us.setFromRotationMatrix(xi),this.quaternion.premultiply(Us.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Lu),Fs.child=t,this.dispatchEvent(Fs),Fs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(nm),Cl.child=t,this.dispatchEvent(Cl),Cl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),xi.multiply(t.parent.matrixWorld)),t.applyMatrix4(xi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Lu),Fs.child=t,this.dispatchEvent(Fs),Fs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,t,tm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,em,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};yn.DEFAULT_UP=new O(0,1,0);yn.DEFAULT_MATRIX_AUTO_UPDATE=!0;yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Gn=new O,vi=new O,Rl=new O,_i=new O,Ns=new O,Os=new O,Uu=new O,Pl=new O,Il=new O,Dl=new O,Ll=new ye,Ul=new ye,Fl=new ye,Ni=class n{constructor(t=new O,e=new O,i=new O){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Gn.subVectors(t,e),s.cross(Gn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Gn.subVectors(s,e),vi.subVectors(i,e),Rl.subVectors(t,e);let o=Gn.dot(Gn),a=Gn.dot(vi),l=Gn.dot(Rl),c=vi.dot(vi),h=vi.dot(Rl),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,p=(o*h-a*l)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,_i)===null?!1:_i.x>=0&&_i.y>=0&&_i.x+_i.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,_i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,_i.x),l.addScaledVector(o,_i.y),l.addScaledVector(a,_i.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Ll.setScalar(0),Ul.setScalar(0),Fl.setScalar(0),Ll.fromBufferAttribute(t,e),Ul.fromBufferAttribute(t,i),Fl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ll,r.x),o.addScaledVector(Ul,r.y),o.addScaledVector(Fl,r.z),o}static isFrontFacing(t,e,i,s){return Gn.subVectors(i,e),vi.subVectors(t,e),Gn.cross(vi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Gn.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),Gn.cross(vi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Ns.subVectors(s,i),Os.subVectors(r,i),Pl.subVectors(t,i);let l=Ns.dot(Pl),c=Os.dot(Pl);if(l<=0&&c<=0)return e.copy(i);Il.subVectors(t,s);let h=Ns.dot(Il),f=Os.dot(Il);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(Ns,o);Dl.subVectors(t,r);let d=Ns.dot(Dl),p=Os.dot(Dl);if(p>=0&&d<=p)return e.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(i).addScaledVector(Os,a);let m=h*p-d*f;if(m<=0&&f-h>=0&&d-p>=0)return Uu.subVectors(r,s),a=(f-h)/(f-h+(d-p)),e.copy(s).addScaledVector(Uu,a);let g=1/(m+x+u);return o=x*g,a=u*g,e.copy(i).addScaledVector(Ns,o).addScaledVector(Os,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Bf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},Yo={h:0,s:0,l:0};function Nl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Yt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=xn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Kt.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Kt.workingColorSpace){if(t=Xp(t,1),e=Xt(e,0,1),i=Xt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Nl(o,r,t+1/3),this.g=Nl(o,r,t),this.b=Nl(o,r,t-1/3)}return Kt.colorSpaceToWorking(this,s),this}setStyle(t,e=xn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=xn){let i=Bf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=yi(t.r),this.g=yi(t.g),this.b=yi(t.b),this}copyLinearToSRGB(t){return this.r=Hs(t.r),this.g=Hs(t.g),this.b=Hs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=xn){return Kt.workingToColorSpace(Ke.copy(this),t),Math.round(Xt(Ke.r*255,0,255))*65536+Math.round(Xt(Ke.g*255,0,255))*256+Math.round(Xt(Ke.b*255,0,255))}getHexString(t=xn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.workingToColorSpace(Ke.copy(this),e);let i=Ke.r,s=Ke.g,r=Ke.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Kt.workingColorSpace){return Kt.workingToColorSpace(Ke.copy(this),e),t.r=Ke.r,t.g=Ke.g,t.b=Ke.b,t}getStyle(t=xn){Kt.workingToColorSpace(Ke.copy(this),t);let e=Ke.r,i=Ke.g,s=Ke.b;return t!==xn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ui),this.setHSL(Ui.h+t,Ui.s+e,Ui.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ui),t.getHSL(Yo);let i=vl(Ui.h,Yo.h,e),s=vl(Ui.s,Yo.s,e),r=vl(Ui.l,Yo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ke=new Yt;Yt.NAMES=Bf;var im=0,zi=class extends Si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=Oi(),this.name="",this.type="Material",this.blending=os,this.side=Mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ua,this.blendDst=fa,this.blendEquation=Bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=as,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rs,this.stencilZFail=rs,this.stencilZPass=rs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==os&&(i.blending=this.blending),this.side!==Mi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ua&&(i.blendSrc=this.blendSrc),this.blendDst!==fa&&(i.blendDst=this.blendDst),this.blendEquation!==Bi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==as&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Xl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==rs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==rs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==rs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Gr=class extends zi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=ih,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ie=new O,Zo=new qt,sm=0,Ae=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ma,this.updateRanges=[],this.gpuType=Jn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Zo.fromBufferAttribute(this,e),Zo.applyMatrix3(t),this.setXY(e,Zo.x,Zo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=ri(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ce(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ri(e,this.array)),e}setX(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ri(e,this.array)),e}setY(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ri(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ri(e,this.array)),e}setW(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),i=ce(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),i=ce(i,this.array),s=ce(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),i=ce(i,this.array),s=ce(s,this.array),r=ce(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ma&&(t.usage=this.usage),t}};var ls=class extends Ae{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Wr=class extends Ae{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ee=class extends Ae{constructor(t,e,i){super(new Float32Array(t),e,i)}},rm=0,Pn=new Qt,Ol=new yn,Bs=new O,gn=new In,Dr=new In,Ve=new O,De=class n extends Si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=Oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(mh(t)?Wr:ls)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Vt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Pn.makeRotationFromQuaternion(t),this.applyMatrix4(Pn),this}rotateX(t){return Pn.makeRotationX(t),this.applyMatrix4(Pn),this}rotateY(t){return Pn.makeRotationY(t),this.applyMatrix4(Pn),this}rotateZ(t){return Pn.makeRotationZ(t),this.applyMatrix4(Pn),this}translate(t,e,i){return Pn.makeTranslation(t,e,i),this.applyMatrix4(Pn),this}scale(t,e,i){return Pn.makeScale(t,e,i),this.applyMatrix4(Pn),this}lookAt(t){return Ol.lookAt(t),Ol.updateMatrix(),this.applyMatrix4(Ol.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bs).negate(),this.translate(Bs.x,Bs.y,Bs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ee(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new In);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];gn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ve.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint(Ve),Ve.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(Ve)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let i=this.boundingSphere.center;if(gn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Dr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ve.addVectors(gn.min,Dr.min),gn.expandByPoint(Ve),Ve.addVectors(gn.max,Dr.max),gn.expandByPoint(Ve)):(gn.expandByPoint(Dr.min),gn.expandByPoint(Dr.max))}gn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Ve.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ve));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ve.fromBufferAttribute(a,c),l&&(Bs.fromBufferAttribute(t,c),Ve.add(Bs)),s=Math.max(s,i.distanceToSquared(Ve))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ae(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let S=0;S<i.count;S++)a[S]=new O,l[S]=new O;let c=new O,h=new O,f=new O,u=new qt,d=new qt,p=new qt,x=new O,m=new O;function g(S,y,b){c.fromBufferAttribute(i,S),h.fromBufferAttribute(i,y),f.fromBufferAttribute(i,b),u.fromBufferAttribute(r,S),d.fromBufferAttribute(r,y),p.fromBufferAttribute(r,b),h.sub(c),f.sub(c),d.sub(u),p.sub(u);let A=1/(d.x*p.y-p.x*d.y);isFinite(A)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(f,-d.y).multiplyScalar(A),m.copy(f).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(A),a[S].add(x),a[y].add(x),a[b].add(x),l[S].add(m),l[y].add(m),l[b].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let S=0,y=M.length;S<y;++S){let b=M[S],A=b.start,P=b.count;for(let D=A,z=A+P;D<z;D+=3)g(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let v=new O,_=new O,w=new O,E=new O;function T(S){w.fromBufferAttribute(s,S),E.copy(w);let y=a[S];v.copy(y),v.sub(w.multiplyScalar(w.dot(y))).normalize(),_.crossVectors(E,y);let A=_.dot(l[S])<0?-1:1;o.setXYZW(S,v.x,v.y,v.z,A)}for(let S=0,y=M.length;S<y;++S){let b=M[S],A=b.start,P=b.count;for(let D=A,z=A+P;D<z;D+=3)T(t.getX(D+0)),T(t.getX(D+1)),T(t.getX(D+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ae(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new O,r=new O,o=new O,a=new O,l=new O,c=new O,h=new O,f=new O;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ve.fromBufferAttribute(t,e),Ve.normalize(),t.setXYZ(e,Ve.x,Ve.y,Ve.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let g=0;g<h;g++)u[p++]=c[d++]}return new Ae(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fu=new Qt,is=new Vr,Jo=new Yn,Nu=new O,$o=new O,Ko=new O,jo=new O,Bl=new O,Qo=new O,Ou=new O,ta=new O,oe=class extends yn{constructor(t=new De,e=new Gr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Qo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(Bl.fromBufferAttribute(f,t),o?Qo.addScaledVector(Bl,h):Qo.addScaledVector(Bl.sub(e),h))}e.add(Qo)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Jo.copy(i.boundingSphere),Jo.applyMatrix4(r),is.copy(t.ray).recast(t.near),!(Jo.containsPoint(is.origin)===!1&&(is.intersectSphere(Jo,Nu)===null||is.origin.distanceToSquared(Nu)>(t.far-t.near)**2))&&(Fu.copy(r).invert(),is.copy(t.ray).applyMatrix4(Fu),!(i.boundingBox!==null&&is.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,is)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=o[m.materialIndex],M=Math.max(m.start,d.start),v=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=M,w=v;_<w;_+=3){let E=a.getX(_),T=a.getX(_+1),S=a.getX(_+2);s=ea(this,g,t,i,c,h,f,E,T,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let M=a.getX(m),v=a.getX(m+1),_=a.getX(m+2);s=ea(this,o,t,i,c,h,f,M,v,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=o[m.materialIndex],M=Math.max(m.start,d.start),v=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let _=M,w=v;_<w;_+=3){let E=_,T=_+1,S=_+2;s=ea(this,g,t,i,c,h,f,E,T,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let M=m,v=m+1,_=m+2;s=ea(this,o,t,i,c,h,f,M,v,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function om(n,t,e,i,s,r,o,a){let l;if(t.side===Ze?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Mi,a),l===null)return null;ta.copy(a),ta.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(ta);return c<e.near||c>e.far?null:{distance:c,point:ta.clone(),object:n}}function ea(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,$o),n.getVertexPosition(l,Ko),n.getVertexPosition(c,jo);let h=om(n,t,e,i,$o,Ko,jo,Ou);if(h){let f=new O;Ni.getBarycoord(Ou,$o,Ko,jo,f),s&&(h.uv=Ni.getInterpolatedAttribute(s,a,l,c,f,new qt)),r&&(h.uv1=Ni.getInterpolatedAttribute(r,a,l,c,f,new qt)),o&&(h.normal=Ni.getInterpolatedAttribute(o,a,l,c,f,new O),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new O,materialIndex:0};Ni.getNormal($o,Ko,jo,u.normal),h.face=u,h.barycoord=f}return h}var ki=class n extends De{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,s,o,2),p("x","z","y",1,-1,t,i,-e,s,o,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(f,2));function p(x,m,g,M,v,_,w,E,T,S,y){let b=_/T,A=w/S,P=_/2,D=w/2,z=E/2,H=T+1,N=S+1,Z=0,L=0,q=new O;for(let V=0;V<N;V++){let K=V*A-D;for(let j=0;j<H;j++){let rt=j*b-P;q[x]=rt*M,q[m]=K*v,q[g]=z,c.push(q.x,q.y,q.z),q[x]=0,q[m]=0,q[g]=E>0?1:-1,h.push(q.x,q.y,q.z),f.push(j/T),f.push(1-V/S),Z+=1}}for(let V=0;V<S;V++)for(let K=0;K<T;K++){let j=u+K+H*V,rt=u+K+H*(V+1),Mt=u+(K+1)+H*(V+1),xt=u+(K+1)+H*V;l.push(j,rt,xt),l.push(rt,Mt,xt),L+=6}a.addGroup(d,L,y),d+=L,u+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function gs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Qe(n){let t={};for(let e=0;e<n.length;e++){let i=gs(n[e]);for(let s in i)t[s]=i[s]}return t}function am(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function gh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}var zf={clone:gs,merge:Qe},cm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mn=class extends zi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cm,this.fragmentShader=lm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=gs(t.uniforms),this.uniformsGroups=am(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},qr=class extends yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qt,this.projectionMatrix=new Qt,this.projectionMatrixInverse=new Qt,this.coordinateSystem=qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Fi=new O,Bu=new qt,zu=new qt,qe=class extends qr{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ga*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(xl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ga*2*Math.atan(Math.tan(xl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fi.x,Fi.y).multiplyScalar(-t/Fi.z),Fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Fi.x,Fi.y).multiplyScalar(-t/Fi.z)}getViewSize(t,e){return this.getViewBounds(t,Bu,zu),e.subVectors(zu,Bu)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(xl*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},zs=-90,ks=1,ya=class extends yn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qe(zs,ks,t,e);s.layers=this.layers,this.add(s);let r=new qe(zs,ks,t,e);r.layers=this.layers,this.add(r);let o=new qe(zs,ks,t,e);o.layers=this.layers,this.add(o);let a=new qe(zs,ks,t,e);a.layers=this.layers,this.add(a);let l=new qe(zs,ks,t,e);l.layers=this.layers,this.add(l);let c=new qe(zs,ks,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===qn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Br)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Xr=class extends je{constructor(t=[],e=ps,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ma=class extends vn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Xr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new ki(5,5,5),r=new Mn({name:"CubemapFromEquirect",uniforms:gs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ze,blending:bi});r.uniforms.tEquirect.value=e;let o=new oe(s,r),a=e.minFilter;return e.minFilter===Gi&&(e.minFilter=Xn),new ya(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Le=class extends yn{constructor(){super(),this.isGroup=!0,this.type="Group"}},hm={type:"move"},Ys=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(hm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Le;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var Yr=class extends yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Zr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ma,this.updateRanges=[],this.version=0,this.uuid=Oi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Oi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Oi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},nn=new O,Zs=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=ri(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ce(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ri(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ri(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ri(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ri(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),i=ce(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),i=ce(i,this.array),s=ce(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),i=ce(i,this.array),s=ce(s,this.array),r=ce(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ae(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Js=class extends je{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Xe,h=Xe,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var sn=class extends Ae{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Vs=new Qt,ku=new Qt,na=[],Vu=new In,um=new Qt,Lr=new oe,Ur=new Yn,Jr=class extends oe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new sn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,um)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new In),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Vs),Vu.copy(t.boundingBox).applyMatrix4(Vs),this.boundingBox.union(Vu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Vs),Ur.copy(t.boundingSphere).applyMatrix4(Vs),this.boundingSphere.union(Ur)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Lr.geometry=this.geometry,Lr.material=this.material,Lr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ur.copy(this.boundingSphere),Ur.applyMatrix4(i),t.ray.intersectsSphere(Ur)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Vs),ku.multiplyMatrices(i,Vs),Lr.matrixWorld=ku,Lr.raycast(t,na);for(let o=0,a=na.length;o<a;o++){let l=na[o];l.instanceId=r,l.object=this,e.push(l)}na.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new sn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Js(new Float32Array(s*this.count),s,this.count,nr,Jn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},zl=new O,fm=new O,dm=new Vt,si=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=zl.subVectors(i,e).cross(fm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(zl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||dm.getNormalMatrix(t),s=this.coplanarPoint(zl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ss=new Yn,pm=new qt(.5,.5),ia=new O,hs=class{constructor(t=new si,e=new si,i=new si,s=new si,r=new si,o=new si){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=qn,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],x=r[9],m=r[10],g=r[11],M=r[12],v=r[13],_=r[14],w=r[15];if(s[0].setComponents(c-o,d-h,g-p,w-M).normalize(),s[1].setComponents(c+o,d+h,g+p,w+M).normalize(),s[2].setComponents(c+a,d+f,g+x,w+v).normalize(),s[3].setComponents(c-a,d-f,g-x,w-v).normalize(),i)s[4].setComponents(l,u,m,_).normalize(),s[5].setComponents(c-l,d-u,g-m,w-_).normalize();else if(s[4].setComponents(c-l,d-u,g-m,w-_).normalize(),e===qn)s[5].setComponents(c+l,d+u,g+m,w+_).normalize();else if(e===Br)s[5].setComponents(l,u,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ss.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ss.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ss)}intersectsSprite(t){ss.center.set(0,0,0);let e=pm.distanceTo(t.center);return ss.radius=.7071067811865476+e,ss.applyMatrix4(t.matrixWorld),this.intersectsSphere(ss)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ia.x=s.normal.x>0?t.max.x:t.min.x,ia.y=s.normal.y>0?t.max.y:t.min.y,ia.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ia)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Sa=class extends zi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Hu=new Qt,Yl=new Vr,sa=new Yn,ra=new O,$r=class extends yn{constructor(t=new De,e=new Sa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),sa.copy(i.boundingSphere),sa.applyMatrix4(s),sa.radius+=r,t.ray.intersectsSphere(sa)===!1)return;Hu.copy(s).invert(),Yl.copy(t.ray).applyMatrix4(Hu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){let u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=u,x=d;p<x;p++){let m=c.getX(p);ra.fromBufferAttribute(f,m),Gu(ra,m,l,s,t,e,this)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let p=u,x=d;p<x;p++)ra.fromBufferAttribute(f,p),Gu(ra,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Gu(n,t,e,i,s,r,o){let a=Yl.distanceSqToPoint(n);if(a<e){let l=new O;Yl.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Kr=class extends je{constructor(t,e,i=Wi,s,r,o,a=Xe,l=Xe,c,h=Ws,f=1){if(h!==Ws&&h!==er)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Xs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},jr=class extends je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Qr=class n extends De{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,x=[],m=i/2,g=0;M(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new ee(f,3)),this.setAttribute("normal",new ee(u,3)),this.setAttribute("uv",new ee(d,2));function M(){let _=new O,w=new O,E=0,T=(e-t)/i;for(let S=0;S<=r;S++){let y=[],b=S/r,A=b*(e-t)+t;for(let P=0;P<=s;P++){let D=P/s,z=D*l+a,H=Math.sin(z),N=Math.cos(z);w.x=A*H,w.y=-b*i+m,w.z=A*N,f.push(w.x,w.y,w.z),_.set(H,T,N).normalize(),u.push(_.x,_.y,_.z),d.push(D,1-b),y.push(p++)}x.push(y)}for(let S=0;S<s;S++)for(let y=0;y<r;y++){let b=x[y][S],A=x[y+1][S],P=x[y+1][S+1],D=x[y][S+1];(t>0||y!==0)&&(h.push(b,A,D),E+=3),(e>0||y!==r-1)&&(h.push(A,P,D),E+=3)}c.addGroup(g,E,0),g+=E}function v(_){let w=p,E=new qt,T=new O,S=0,y=_===!0?t:e,b=_===!0?1:-1;for(let P=1;P<=s;P++)f.push(0,m*b,0),u.push(0,b,0),d.push(.5,.5),p++;let A=p;for(let P=0;P<=s;P++){let z=P/s*l+a,H=Math.cos(z),N=Math.sin(z);T.x=y*N,T.y=m*b,T.z=y*H,f.push(T.x,T.y,T.z),u.push(0,b,0),E.x=H*.5+.5,E.y=N*.5*b+.5,d.push(E.x,E.y),p++}for(let P=0;P<s;P++){let D=w+P,z=A+P;_===!0?h.push(z,z+1,D):h.push(z+1,z,D),S+=3}c.addGroup(g,S,_===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ba=class n extends De{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new ee(r,3)),this.setAttribute("normal",new ee(r.slice(),3)),this.setAttribute("uv",new ee(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let v=new O,_=new O,w=new O;for(let E=0;E<e.length;E+=3)d(e[E+0],v),d(e[E+1],_),d(e[E+2],w),l(v,_,w,M)}function l(M,v,_,w){let E=w+1,T=[];for(let S=0;S<=E;S++){T[S]=[];let y=M.clone().lerp(_,S/E),b=v.clone().lerp(_,S/E),A=E-S;for(let P=0;P<=A;P++)P===0&&S===E?T[S][P]=y:T[S][P]=y.clone().lerp(b,P/A)}for(let S=0;S<E;S++)for(let y=0;y<2*(E-S)-1;y++){let b=Math.floor(y/2);y%2===0?(u(T[S][b+1]),u(T[S+1][b]),u(T[S][b])):(u(T[S][b+1]),u(T[S+1][b+1]),u(T[S+1][b]))}}function c(M){let v=new O;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(M),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function h(){let M=new O;for(let v=0;v<r.length;v+=3){M.x=r[v+0],M.y=r[v+1],M.z=r[v+2];let _=m(M)/2/Math.PI+.5,w=g(M)/Math.PI+.5;o.push(_,1-w)}p(),f()}function f(){for(let M=0;M<o.length;M+=6){let v=o[M+0],_=o[M+2],w=o[M+4],E=Math.max(v,_,w),T=Math.min(v,_,w);E>.9&&T<.1&&(v<.2&&(o[M+0]+=1),_<.2&&(o[M+2]+=1),w<.2&&(o[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function d(M,v){let _=M*3;v.x=t[_+0],v.y=t[_+1],v.z=t[_+2]}function p(){let M=new O,v=new O,_=new O,w=new O,E=new qt,T=new qt,S=new qt;for(let y=0,b=0;y<r.length;y+=9,b+=6){M.set(r[y+0],r[y+1],r[y+2]),v.set(r[y+3],r[y+4],r[y+5]),_.set(r[y+6],r[y+7],r[y+8]),E.set(o[b+0],o[b+1]),T.set(o[b+2],o[b+3]),S.set(o[b+4],o[b+5]),w.copy(M).add(v).add(_).divideScalar(3);let A=m(w);x(E,b+0,M,A),x(T,b+2,v,A),x(S,b+4,_,A)}}function x(M,v,_,w){w<0&&M.x===1&&(o[v]=M.x-1),_.x===0&&_.z===0&&(o[v]=w/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function g(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var wa=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],u=i[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new qt:new O);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new O,s=[],r=[],o=[],a=new O,l=new Qt;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new O)}r[0]=new O,o[0]=new O;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Xt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Xt(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function xh(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var oa=new O,kl=new xh,Vl=new xh,Hl=new xh,us=class extends wa{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new O){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(oa.subVectors(s[0],s[1]).add(s[0]),c=oa);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(oa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=oa),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),kl.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,p,x,m),Vl.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,p,x,m),Hl.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(kl.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Vl.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Hl.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return i.set(kl.calc(l),Vl.calc(l),Hl.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function mm(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=kf(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=ym(n,t,r,e)),n.length>80*e){a=1/0,l=1/0;let h=-1/0,f=-1/0;for(let u=e;u<s;u+=e){let d=n[u],p=n[u+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>f&&(f=p)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return to(r,o,e,a,l,c,0),o}function kf(n,t,e,i,s){let r;if(s===Im(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=Wu(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=Wu(o/i|0,n[o],n[o+1],r);return r&&$s(r,r.next)&&(no(r),r=r.next),r}function fs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&($s(e,e.next)||be(e.prev,e,e.next)===0)){if(no(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function to(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Tm(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?xm(n,i,s,r):gm(n)){t.push(l.i,n.i,c.i),no(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=vm(fs(n),t),to(n,t,e,i,s,r,2)):o===2&&_m(n,t,e,i,s,r):to(fs(n),t,e,i,s,r,1);break}}}function gm(n){let t=n.prev,e=n,i=n.next;if(be(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),f=Math.min(a,l,c),u=Math.max(s,r,o),d=Math.max(a,l,c),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&Fr(s,a,r,l,o,c,p.x,p.y)&&be(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function xm(n,t,e,i){let s=n.prev,r=n,o=n.next;if(be(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,d=Math.min(a,l,c),p=Math.min(h,f,u),x=Math.max(a,l,c),m=Math.max(h,f,u),g=Zl(d,p,t,e,i),M=Zl(x,m,t,e,i),v=n.prevZ,_=n.nextZ;for(;v&&v.z>=g&&_&&_.z<=M;){if(v.x>=d&&v.x<=x&&v.y>=p&&v.y<=m&&v!==s&&v!==o&&Fr(a,h,l,f,c,u,v.x,v.y)&&be(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=d&&_.x<=x&&_.y>=p&&_.y<=m&&_!==s&&_!==o&&Fr(a,h,l,f,c,u,_.x,_.y)&&be(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=g;){if(v.x>=d&&v.x<=x&&v.y>=p&&v.y<=m&&v!==s&&v!==o&&Fr(a,h,l,f,c,u,v.x,v.y)&&be(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=M;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=m&&_!==s&&_!==o&&Fr(a,h,l,f,c,u,_.x,_.y)&&be(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function vm(n,t){let e=n;do{let i=e.prev,s=e.next.next;!$s(i,s)&&Hf(i,e,e.next,s)&&eo(i,s)&&eo(s,i)&&(t.push(i.i,e.i,s.i),no(e),no(e.next),e=n=s),e=e.next}while(e!==n);return fs(e)}function _m(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Cm(o,a)){let l=Gf(o,a);o=fs(o,o.next),l=fs(l,l.next),to(o,t,e,i,s,r,0),to(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function ym(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=kf(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Am(c))}s.sort(Mm);for(let r=0;r<s.length;r++)e=Sm(s[r],e);return e}function Mm(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Sm(n,t){let e=bm(n,t);if(!e)return t;let i=Gf(e,n);return fs(i,i.next),fs(e,e.next)}function bm(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if($s(n,e))return e;do{if($s(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Vf(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let f=Math.abs(s-e.y)/(i-e.x);eo(e,n)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&wm(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function wm(n,t){return be(n.prev,n,t.prev)<0&&be(t.next,n,n.next)<0}function Tm(n,t,e,i){let s=n;do s.z===0&&(s.z=Zl(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Em(s)}function Em(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Zl(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Am(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Vf(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Fr(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&Vf(n,t,e,i,s,r,o,a)}function Cm(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Rm(n,t)&&(eo(n,t)&&eo(t,n)&&Pm(n,t)&&(be(n.prev,n,t.prev)||be(n,t.prev,t))||$s(n,t)&&be(n.prev,n,n.next)>0&&be(t.prev,t,t.next)>0)}function be(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function $s(n,t){return n.x===t.x&&n.y===t.y}function Hf(n,t,e,i){let s=ca(be(n,t,e)),r=ca(be(n,t,i)),o=ca(be(e,i,n)),a=ca(be(e,i,t));return!!(s!==r&&o!==a||s===0&&aa(n,e,t)||r===0&&aa(n,i,t)||o===0&&aa(e,n,i)||a===0&&aa(e,t,i))}function aa(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function ca(n){return n>0?1:n<0?-1:0}function Rm(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Hf(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function eo(n,t){return be(n.prev,n,n.next)<0?be(n,t,n.next)>=0&&be(n,n.prev,t)>=0:be(n,t,n.prev)<0||be(n,n.next,t)<0}function Pm(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Gf(n,t){let e=Jl(n.i,n.x,n.y),i=Jl(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Wu(n,t,e,i){let s=Jl(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function no(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Jl(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Im(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var $l=class{static triangulate(t,e,i=2){return mm(t,e,i)}},io=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];qu(t),Xu(i,t);let o=t.length;e.forEach(qu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Xu(i,e[l]);let a=$l.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function qu(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Xu(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var so=class n extends ba{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var ro=class n extends De{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,d=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let M=g*u-o;for(let v=0;v<c;v++){let _=v*f-r;p.push(_,-M,0),x.push(0,0,1),m.push(v/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<a;M++){let v=M+c*g,_=M+c*(g+1),w=M+1+c*(g+1),E=M+1+c*g;d.push(v,_,E),d.push(_,w,E)}this.setIndex(d),this.setAttribute("position",new ee(p,3)),this.setAttribute("normal",new ee(x,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var oo=class n extends De{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new O,u=new O,d=[],p=[],x=[],m=[];for(let g=0;g<=i;g++){let M=[],v=g/i,_=0;g===0&&o===0?_=.5/e:g===i&&l===Math.PI&&(_=-.5/e);for(let w=0;w<=e;w++){let E=w/e;f.x=-t*Math.cos(s+E*r)*Math.sin(o+v*a),f.y=t*Math.cos(o+v*a),f.z=t*Math.sin(s+E*r)*Math.sin(o+v*a),p.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),m.push(E+_,1-v),M.push(c++)}h.push(M)}for(let g=0;g<i;g++)for(let M=0;M<e;M++){let v=h[g][M+1],_=h[g][M],w=h[g+1][M],E=h[g+1][M+1];(g!==0||o>0)&&d.push(v,_,E),(g!==i-1||l<Math.PI)&&d.push(_,w,E)}this.setIndex(d),this.setAttribute("position",new ee(p,3)),this.setAttribute("normal",new ee(x,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ta=class extends zi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ea=class extends zi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function la(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Dm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ds=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Aa=class extends ds{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gl,endingEnd:Gl}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Wl:r=t,a=2*e-i;break;case ql:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Wl:o=t,l=2*i-e;break;case ql:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(i-e)/(s-e),x=p*p,m=x*p,g=-u*m+2*u*x-u*p,M=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*p+1,v=(-1-d)*m+(1.5+d)*x+.5*p,_=d*m-d*x;for(let w=0;w!==a;++w)r[w]=g*o[h+w]+M*o[c+w]+v*o[l+w]+_*o[f+w];return r}},Ca=class extends ds{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},Ra=class extends ds{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Sn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=la(e,this.TimeBufferType),this.values=la(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:la(t.times,Array),values:la(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ra(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ca(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Aa(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Nr:e=this.InterpolantFactoryMethodDiscrete;break;case pa:e=this.InterpolantFactoryMethodLinear;break;case ha:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Nr;case this.InterpolantFactoryMethodLinear:return pa;case this.InterpolantFactoryMethodSmooth:return ha}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Dm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ha,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*i,u=f-i,d=f+i;for(let p=0;p!==i;++p){let x=e[f+p];if(x!==e[u+p]||x!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*i,u=o*i;for(let d=0;d!==i;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Sn.prototype.ValueTypeName="";Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=pa;var Vi=class extends Sn{constructor(t,e,i){super(t,e,i)}};Vi.prototype.ValueTypeName="bool";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=Nr;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Pa=class extends Sn{constructor(t,e,i,s){super(t,e,i,s)}};Pa.prototype.ValueTypeName="color";var Ia=class extends Sn{constructor(t,e,i,s){super(t,e,i,s)}};Ia.prototype.ValueTypeName="number";var Da=class extends ds{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ye.slerpFlat(r,0,o,c-a,o,c,l);return r}},ao=class extends Sn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Da(this.times,this.values,this.getValueSize(),t)}};ao.prototype.ValueTypeName="quaternion";ao.prototype.InterpolantFactoryMethodSmooth=void 0;var Hi=class extends Sn{constructor(t,e,i){super(t,e,i)}};Hi.prototype.ValueTypeName="string";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=Nr;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var La=class extends Sn{constructor(t,e,i,s){super(t,e,i,s)}};La.prototype.ValueTypeName="vector";var Ua=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Wf=new Ua,Fa=class{constructor(t){this.manager=t!==void 0?t:Wf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Fa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ks=class extends qr{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Zn=class extends De{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Na=class extends qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var vh="\\[\\]\\.:\\/",Lm=new RegExp("["+vh+"]","g"),_h="[^"+vh+"]",Um="[^"+vh.replace("\\.","")+"]",Fm=/((?:WC+[\/:])*)/.source.replace("WC",_h),Nm=/(WCOD+)?/.source.replace("WCOD",Um),Om=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_h),Bm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_h),zm=new RegExp("^"+Fm+Nm+Om+Bm+"$"),km=["material","materials","bones","map"],Kl=class{constructor(t,e,i){let s=i||xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},xe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Lm,"")}static parseTrackName(t){let e=zm.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);km.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xe.Composite=Kl;xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xe.prototype.GetterByBindingType=[xe.prototype._getValue_direct,xe.prototype._getValue_array,xe.prototype._getValue_arrayElement,xe.prototype._getValue_toArray];xe.prototype.SetterByBindingTypeAndVersioning=[[xe.prototype._setValue_direct,xe.prototype._setValue_direct_setNeedsUpdate,xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_array,xe.prototype._setValue_array_setNeedsUpdate,xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_arrayElement,xe.prototype._setValue_arrayElement_setNeedsUpdate,xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_fromArray,xe.prototype._setValue_fromArray_setNeedsUpdate,xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Tv=new Float32Array(1);function yh(n,t,e,i){let s=Vm(i);switch(e){case lh:return n*t;case nr:return n*t/s.components*s.byteLength;case $a:return n*t/s.components*s.byteLength;case uh:return n*t*2/s.components*s.byteLength;case Ka:return n*t*2/s.components*s.byteLength;case hh:return n*t*3/s.components*s.byteLength;case Dn:return n*t*4/s.components*s.byteLength;case ja:return n*t*4/s.components*s.byteLength;case ho:case uo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case fo:case po:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case tc:case nc:return Math.max(n,16)*Math.max(t,8)/4;case Qa:case ec:return Math.max(n,8)*Math.max(t,8)/2;case ic:case sc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case rc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case oc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ac:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case cc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case lc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case hc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case uc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case fc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case dc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case pc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case mc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case gc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case xc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case vc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case _c:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case yc:case Mc:case Sc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case bc:case wc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Tc:case Ec:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Vm(n){switch(n){case ai:case rh:return{byteLength:1,components:1};case js:case oh:case Qs:return{byteLength:2,components:1};case Za:case Ja:return{byteLength:2,components:4};case Wi:case Ya:case Jn:return{byteLength:4,components:1};case ah:case ch:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function pd(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Gm(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){let h=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,h);else{f.sort((d,p)=>d.start-p.start);let u=0;for(let d=1;d<f.length;d++){let p=f[u],x=f[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++u,f[u]=x)}f.length=u+1;for(let d=0,p=f.length;d<p;d++){let x=f[d];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Wm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qm=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Xm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ym=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$m=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Km=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jm=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Qm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,t1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,e1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,n1=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,i1=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,s1=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,r1=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,o1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,a1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,c1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,l1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,h1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,u1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,f1=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,d1=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,p1=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,m1=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,g1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,x1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,v1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,y1="gl_FragColor = linearToOutputTexel( gl_FragColor );",M1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,S1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,b1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,w1=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,T1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,E1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,A1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,C1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,R1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,P1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,I1=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,D1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,L1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,U1=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,F1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,N1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,O1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,B1=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,z1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,k1=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,V1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,H1=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,G1=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,W1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,q1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,X1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Y1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Z1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,J1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,K1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,j1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Q1=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,t0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,e0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,n0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,i0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,s0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,o0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,c0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,l0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,u0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,f0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,d0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,p0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,m0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,g0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,x0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,v0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,_0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,y0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,M0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,S0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,b0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,w0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,T0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,E0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,A0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,C0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,R0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,P0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,I0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,D0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,L0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,U0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,F0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,N0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,O0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,B0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,k0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,V0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,H0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,G0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,W0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,$0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,K0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,j0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ng=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ig=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,sg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,og=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ag=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,cg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,hg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ug=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,fg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,pg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,gg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,vg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,_g=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,yg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Mg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Sg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Wt={alphahash_fragment:Wm,alphahash_pars_fragment:qm,alphamap_fragment:Xm,alphamap_pars_fragment:Ym,alphatest_fragment:Zm,alphatest_pars_fragment:Jm,aomap_fragment:$m,aomap_pars_fragment:Km,batching_pars_vertex:jm,batching_vertex:Qm,begin_vertex:t1,beginnormal_vertex:e1,bsdfs:n1,iridescence_fragment:i1,bumpmap_pars_fragment:s1,clipping_planes_fragment:r1,clipping_planes_pars_fragment:o1,clipping_planes_pars_vertex:a1,clipping_planes_vertex:c1,color_fragment:l1,color_pars_fragment:h1,color_pars_vertex:u1,color_vertex:f1,common:d1,cube_uv_reflection_fragment:p1,defaultnormal_vertex:m1,displacementmap_pars_vertex:g1,displacementmap_vertex:x1,emissivemap_fragment:v1,emissivemap_pars_fragment:_1,colorspace_fragment:y1,colorspace_pars_fragment:M1,envmap_fragment:S1,envmap_common_pars_fragment:b1,envmap_pars_fragment:w1,envmap_pars_vertex:T1,envmap_physical_pars_fragment:N1,envmap_vertex:E1,fog_vertex:A1,fog_pars_vertex:C1,fog_fragment:R1,fog_pars_fragment:P1,gradientmap_pars_fragment:I1,lightmap_pars_fragment:D1,lights_lambert_fragment:L1,lights_lambert_pars_fragment:U1,lights_pars_begin:F1,lights_toon_fragment:O1,lights_toon_pars_fragment:B1,lights_phong_fragment:z1,lights_phong_pars_fragment:k1,lights_physical_fragment:V1,lights_physical_pars_fragment:H1,lights_fragment_begin:G1,lights_fragment_maps:W1,lights_fragment_end:q1,logdepthbuf_fragment:X1,logdepthbuf_pars_fragment:Y1,logdepthbuf_pars_vertex:Z1,logdepthbuf_vertex:J1,map_fragment:$1,map_pars_fragment:K1,map_particle_fragment:j1,map_particle_pars_fragment:Q1,metalnessmap_fragment:t0,metalnessmap_pars_fragment:e0,morphinstance_vertex:n0,morphcolor_vertex:i0,morphnormal_vertex:s0,morphtarget_pars_vertex:r0,morphtarget_vertex:o0,normal_fragment_begin:a0,normal_fragment_maps:c0,normal_pars_fragment:l0,normal_pars_vertex:h0,normal_vertex:u0,normalmap_pars_fragment:f0,clearcoat_normal_fragment_begin:d0,clearcoat_normal_fragment_maps:p0,clearcoat_pars_fragment:m0,iridescence_pars_fragment:g0,opaque_fragment:x0,packing:v0,premultiplied_alpha_fragment:_0,project_vertex:y0,dithering_fragment:M0,dithering_pars_fragment:S0,roughnessmap_fragment:b0,roughnessmap_pars_fragment:w0,shadowmap_pars_fragment:T0,shadowmap_pars_vertex:E0,shadowmap_vertex:A0,shadowmask_pars_fragment:C0,skinbase_vertex:R0,skinning_pars_vertex:P0,skinning_vertex:I0,skinnormal_vertex:D0,specularmap_fragment:L0,specularmap_pars_fragment:U0,tonemapping_fragment:F0,tonemapping_pars_fragment:N0,transmission_fragment:O0,transmission_pars_fragment:B0,uv_pars_fragment:z0,uv_pars_vertex:k0,uv_vertex:V0,worldpos_vertex:H0,background_vert:G0,background_frag:W0,backgroundCube_vert:q0,backgroundCube_frag:X0,cube_vert:Y0,cube_frag:Z0,depth_vert:J0,depth_frag:$0,distanceRGBA_vert:K0,distanceRGBA_frag:j0,equirect_vert:Q0,equirect_frag:tg,linedashed_vert:eg,linedashed_frag:ng,meshbasic_vert:ig,meshbasic_frag:sg,meshlambert_vert:rg,meshlambert_frag:og,meshmatcap_vert:ag,meshmatcap_frag:cg,meshnormal_vert:lg,meshnormal_frag:hg,meshphong_vert:ug,meshphong_frag:fg,meshphysical_vert:dg,meshphysical_frag:pg,meshtoon_vert:mg,meshtoon_frag:gg,points_vert:xg,points_frag:vg,shadow_vert:_g,shadow_frag:yg,sprite_vert:Mg,sprite_frag:Sg},dt={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},ci={basic:{uniforms:Qe([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:Qe([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:Qe([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:Qe([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:Qe([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:Qe([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:Qe([dt.points,dt.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:Qe([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:Qe([dt.common,dt.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:Qe([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:Qe([dt.sprite,dt.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distanceRGBA:{uniforms:Qe([dt.common,dt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distanceRGBA_vert,fragmentShader:Wt.distanceRGBA_frag},shadow:{uniforms:Qe([dt.lights,dt.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};ci.physical={uniforms:Qe([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};var Ac={r:0,b:0,g:0},xs=new _n,bg=new Qt;function wg(n,t,e,i,s,r,o){let a=new Yt(0),l=r===!0?0:1,c,h,f=null,u=0,d=null;function p(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?e:t).get(_)),_}function x(v){let _=!1,w=p(v);w===null?g(a,l):w&&w.isColor&&(g(w,1),_=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(v,_){let w=p(_);w&&(w.isCubeTexture||w.mapping===co)?(h===void 0&&(h=new oe(new ki(1,1,1),new Mn({name:"BackgroundCubeMaterial",uniforms:gs(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:Ze,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,T,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),xs.copy(_.backgroundRotation),xs.x*=-1,xs.y*=-1,xs.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(xs.y*=-1,xs.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(bg.makeRotationFromEuler(xs)),h.material.toneMapped=Kt.getTransfer(w.colorSpace)!==re,(f!==w||u!==w.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,f=w,u=w.version,d=n.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new oe(new ro(2,2),new Mn({name:"BackgroundMaterial",uniforms:gs(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Kt.getTransfer(w.colorSpace)!==re,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(f!==w||u!==w.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,f=w,u=w.version,d=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function g(v,_){v.getRGB(Ac,gh(n)),i.buffers.color.setClear(Ac.r,Ac.g,Ac.b,_,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),l=_,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,g(a,l)},render:x,addToRenderList:m,dispose:M}}function Tg(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(b,A,P,D,z){let H=!1,N=f(D,P,A);r!==N&&(r=N,c(r.object)),H=d(b,D,P,z),H&&p(b,D,P,z),z!==null&&t.update(z,n.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,_(b,A,P,D),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return n.createVertexArray()}function c(b){return n.bindVertexArray(b)}function h(b){return n.deleteVertexArray(b)}function f(b,A,P){let D=P.wireframe===!0,z=i[b.id];z===void 0&&(z={},i[b.id]=z);let H=z[A.id];H===void 0&&(H={},z[A.id]=H);let N=H[D];return N===void 0&&(N=u(l()),H[D]=N),N}function u(b){let A=[],P=[],D=[];for(let z=0;z<e;z++)A[z]=0,P[z]=0,D[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:P,attributeDivisors:D,object:b,attributes:{},index:null}}function d(b,A,P,D){let z=r.attributes,H=A.attributes,N=0,Z=P.getAttributes();for(let L in Z)if(Z[L].location>=0){let V=z[L],K=H[L];if(K===void 0&&(L==="instanceMatrix"&&b.instanceMatrix&&(K=b.instanceMatrix),L==="instanceColor"&&b.instanceColor&&(K=b.instanceColor)),V===void 0||V.attribute!==K||K&&V.data!==K.data)return!0;N++}return r.attributesNum!==N||r.index!==D}function p(b,A,P,D){let z={},H=A.attributes,N=0,Z=P.getAttributes();for(let L in Z)if(Z[L].location>=0){let V=H[L];V===void 0&&(L==="instanceMatrix"&&b.instanceMatrix&&(V=b.instanceMatrix),L==="instanceColor"&&b.instanceColor&&(V=b.instanceColor));let K={};K.attribute=V,V&&V.data&&(K.data=V.data),z[L]=K,N++}r.attributes=z,r.attributesNum=N,r.index=D}function x(){let b=r.newAttributes;for(let A=0,P=b.length;A<P;A++)b[A]=0}function m(b){g(b,0)}function g(b,A){let P=r.newAttributes,D=r.enabledAttributes,z=r.attributeDivisors;P[b]=1,D[b]===0&&(n.enableVertexAttribArray(b),D[b]=1),z[b]!==A&&(n.vertexAttribDivisor(b,A),z[b]=A)}function M(){let b=r.newAttributes,A=r.enabledAttributes;for(let P=0,D=A.length;P<D;P++)A[P]!==b[P]&&(n.disableVertexAttribArray(P),A[P]=0)}function v(b,A,P,D,z,H,N){N===!0?n.vertexAttribIPointer(b,A,P,z,H):n.vertexAttribPointer(b,A,P,D,z,H)}function _(b,A,P,D){x();let z=D.attributes,H=P.getAttributes(),N=A.defaultAttributeValues;for(let Z in H){let L=H[Z];if(L.location>=0){let q=z[Z];if(q===void 0&&(Z==="instanceMatrix"&&b.instanceMatrix&&(q=b.instanceMatrix),Z==="instanceColor"&&b.instanceColor&&(q=b.instanceColor)),q!==void 0){let V=q.normalized,K=q.itemSize,j=t.get(q);if(j===void 0)continue;let rt=j.buffer,Mt=j.type,xt=j.bytesPerElement,W=Mt===n.INT||Mt===n.UNSIGNED_INT||q.gpuType===Ya;if(q.isInterleavedBufferAttribute){let X=q.data,it=X.stride,mt=q.offset;if(X.isInstancedInterleavedBuffer){for(let ft=0;ft<L.locationSize;ft++)g(L.location+ft,X.meshPerAttribute);b.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let ft=0;ft<L.locationSize;ft++)m(L.location+ft);n.bindBuffer(n.ARRAY_BUFFER,rt);for(let ft=0;ft<L.locationSize;ft++)v(L.location+ft,K/L.locationSize,Mt,V,it*xt,(mt+K/L.locationSize*ft)*xt,W)}else{if(q.isInstancedBufferAttribute){for(let X=0;X<L.locationSize;X++)g(L.location+X,q.meshPerAttribute);b.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let X=0;X<L.locationSize;X++)m(L.location+X);n.bindBuffer(n.ARRAY_BUFFER,rt);for(let X=0;X<L.locationSize;X++)v(L.location+X,K/L.locationSize,Mt,V,K*xt,K/L.locationSize*X*xt,W)}}else if(N!==void 0){let V=N[Z];if(V!==void 0)switch(V.length){case 2:n.vertexAttrib2fv(L.location,V);break;case 3:n.vertexAttrib3fv(L.location,V);break;case 4:n.vertexAttrib4fv(L.location,V);break;default:n.vertexAttrib1fv(L.location,V)}}}}M()}function w(){S();for(let b in i){let A=i[b];for(let P in A){let D=A[P];for(let z in D)h(D[z].object),delete D[z];delete A[P]}delete i[b]}}function E(b){if(i[b.id]===void 0)return;let A=i[b.id];for(let P in A){let D=A[P];for(let z in D)h(D[z].object),delete D[z];delete A[P]}delete i[b.id]}function T(b){for(let A in i){let P=i[A];if(P[b.id]===void 0)continue;let D=P[b.id];for(let z in D)h(D[z].object),delete D[z];delete P[b.id]}}function S(){y(),o=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:S,resetDefaultState:y,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function Eg(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,f){f!==0&&(n.drawArraysInstanced(i,c,h,f),e.update(h,i,f))}function a(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let d=0;for(let p=0;p<f;p++)d+=h[p];e.update(d,i,1)}function l(c,h,f,u){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)o(c[p],h[p],u[p]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,f);let p=0;for(let x=0;x<f;x++)p+=h[x]*u[x];e.update(p,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Ag(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==Dn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let S=T===Qs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==ai&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Jn&&!S)}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=p>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:w,maxSamples:E}}function Cg(n){let t=this,e=null,i=0,s=!1,r=!1,o=new si,a=new Vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,g=n.get(f);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let M=r?0:i,v=M*4,_=g.clippingState||null;l.value=_,_=h(p,u,v,d);for(let w=0;w!==v;++w)_[w]=e[w];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,d,p){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=d+x*4,M=u.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<g)&&(m=new Float32Array(g));for(let v=0,_=d;v!==x;++v,_+=4)o.copy(f[v]).applyMatrix4(M,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Rg(n){let t=new WeakMap;function e(o,a){return a===Wa?o.mapping=ps:a===qa&&(o.mapping=ms),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Wa||a===qa)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ma(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var sr=4,qf=[.125,.215,.35,.446,.526,.582],ys=20,Mh=new Ks,Xf=new Yt,Sh=null,bh=0,wh=0,Th=!1,_s=(1+Math.sqrt(5))/2,ir=1/_s,Yf=[new O(-_s,ir,0),new O(_s,ir,0),new O(-ir,0,_s),new O(ir,0,_s),new O(0,_s,-ir),new O(0,_s,ir),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],Pg=new O,Pc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=Pg}=r;Sh=this._renderer.getRenderTarget(),bh=this._renderer.getActiveCubeFace(),wh=this._renderer.getActiveMipmapLevel(),Th=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$f(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Sh,bh,wh),this._renderer.xr.enabled=Th,t.scissorTest=!1,Cc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ps||t.mapping===ms?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Sh=this._renderer.getRenderTarget(),bh=this._renderer.getActiveCubeFace(),wh=this._renderer.getActiveMipmapLevel(),Th=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Xn,minFilter:Xn,generateMipmaps:!1,type:Qs,format:Dn,colorSpace:cs,depthBuffer:!1},s=Zf(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zf(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ig(r)),this._blurMaterial=Dg(r,t,e)}return s}_compileMaterial(t){let e=new oe(this._lodPlanes[0],t);this._renderer.compile(e,Mh)}_sceneToCubeUV(t,e,i,s,r){let l=new qe(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,d=f.toneMapping;f.getClearColor(Xf),f.toneMapping=wi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let x=new Gr({name:"PMREM.Background",side:Ze,depthWrite:!1,depthTest:!1}),m=new oe(new ki,x),g=!1,M=t.background;M?M.isColor&&(x.color.copy(M),t.background=null,g=!0):(x.color.copy(Xf),g=!0);for(let v=0;v<6;v++){let _=v%3;_===0?(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[v],r.y,r.z)):_===1?(l.up.set(0,0,c[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[v],r.z)):(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[v]));let w=this._cubeSize;Cc(s,_*w,v>2?w:0,w,w),f.setRenderTarget(s),g&&f.render(m,l),f.render(t,l)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=d,f.autoClear=u,t.background=M}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===ps||t.mapping===ms;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=$f()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new oe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Cc(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Mh)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Yf[(s-r-1)%Yf.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new oe(this._lodPlanes[s],c),u=c.uniforms,d=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ys-1),x=r/p,m=isFinite(r)?1+Math.floor(h*x):ys;m>ys&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ys}`);let g=[],M=0;for(let T=0;T<ys;++T){let S=T/x,y=Math.exp(-S*S/2);g.push(y),T===0?M+=y:T<m&&(M+=2*y)}for(let T=0;T<g.length;T++)g[T]=g[T]/M;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=g,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:v}=this;u.dTheta.value=p,u.mipInt.value=v-i;let _=this._sizeLods[s],w=3*_*(s>v-sr?s-v+sr:0),E=4*(this._cubeSize-_);Cc(e,w,E,3*_,2*_),l.setRenderTarget(e),l.render(f,Mh)}};function Ig(n){let t=[],e=[],i=[],s=n,r=n-sr+1+qf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-sr?l=qf[o-n+sr-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,p=6,x=3,m=2,g=1,M=new Float32Array(x*p*d),v=new Float32Array(m*p*d),_=new Float32Array(g*p*d);for(let E=0;E<d;E++){let T=E%3*2/3-1,S=E>2?0:-1,y=[T,S,0,T+2/3,S,0,T+2/3,S+1,0,T,S,0,T+2/3,S+1,0,T,S+1,0];M.set(y,x*p*E),v.set(u,m*p*E);let b=[E,E,E,E,E,E];_.set(b,g*p*E)}let w=new De;w.setAttribute("position",new Ae(M,x)),w.setAttribute("uv",new Ae(v,m)),w.setAttribute("faceIndex",new Ae(_,g)),t.push(w),s>sr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Zf(n,t,e){let i=new vn(n,t,e);return i.texture.mapping=co,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Cc(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Dg(n,t,e){let i=new Float32Array(ys),s=new O(0,1,0);return new Mn({name:"SphericalGaussianBlur",defines:{n:ys,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Fh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:bi,depthTest:!1,depthWrite:!1})}function Jf(){return new Mn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:bi,depthTest:!1,depthWrite:!1})}function $f(){return new Mn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:bi,depthTest:!1,depthWrite:!1})}function Fh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Lg(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Wa||l===qa,h=l===ps||l===ms;if(c||h){let f=t.get(a),u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Pc(n)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Pc(n)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Ug(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&qs("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Fg(n,t,e,i){let s={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let p in u.attributes)t.remove(u.attributes[p]);u.removeEventListener("dispose",o),delete s[u.id];let d=r.get(u);d&&(t.remove(d),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(f){let u=f.attributes;for(let d in u)t.update(u[d],n.ARRAY_BUFFER)}function c(f){let u=[],d=f.index,p=f.attributes.position,x=0;if(d!==null){let M=d.array;x=d.version;for(let v=0,_=M.length;v<_;v+=3){let w=M[v+0],E=M[v+1],T=M[v+2];u.push(w,E,E,T,T,w)}}else if(p!==void 0){let M=p.array;x=p.version;for(let v=0,_=M.length/3-1;v<_;v+=3){let w=v+0,E=v+1,T=v+2;u.push(w,E,E,T,T,w)}}else return;let m=new(mh(u)?Wr:ls)(u,1);m.version=x;let g=r.get(f);g&&t.remove(g),r.set(f,m)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function Ng(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*o),e.update(d,i,1)}function c(u,d,p){p!==0&&(n.drawElementsInstanced(i,d,r,u*o,p),e.update(d,i,p))}function h(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,p);let m=0;for(let g=0;g<p;g++)m+=d[g];e.update(m,i,1)}function f(u,d,p,x){if(p===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<u.length;g++)c(u[g]/o,d[g],x[g]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,u,0,x,0,p);let g=0;for(let M=0;M<p;M++)g+=d[M]*x[M];e.update(g,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Og(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Bg(n,t,e){let i=new WeakMap,s=new ye;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==f){let y=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",y)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],v=0;d===!0&&(v=1),p===!0&&(v=2),x===!0&&(v=3);let _=a.attributes.position.count*v,w=1;_>t.maxTextureSize&&(w=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let E=new Float32Array(_*w*4*f),T=new kr(E,_,w,f);T.type=Jn,T.needsUpdate=!0;let S=v*4;for(let b=0;b<f;b++){let A=m[b],P=g[b],D=M[b],z=_*w*4*b;for(let H=0;H<A.count;H++){let N=H*S;d===!0&&(s.fromBufferAttribute(A,H),E[z+N+0]=s.x,E[z+N+1]=s.y,E[z+N+2]=s.z,E[z+N+3]=0),p===!0&&(s.fromBufferAttribute(P,H),E[z+N+4]=s.x,E[z+N+5]=s.y,E[z+N+6]=s.z,E[z+N+7]=0),x===!0&&(s.fromBufferAttribute(D,H),E[z+N+8]=s.x,E[z+N+9]=s.y,E[z+N+10]=s.z,E[z+N+11]=D.itemSize===4?s.w:1)}}u={count:f,texture:T,size:new qt(_,w)},i.set(a,u),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function zg(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var md=new je,Kf=new Kr(1,1),gd=new kr,xd=new _a,vd=new Xr,jf=[],Qf=[],td=new Float32Array(16),ed=new Float32Array(9),nd=new Float32Array(4);function or(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=jf[s];if(r===void 0&&(r=new Float32Array(s),jf[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Fe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ne(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Dc(n,t){let e=Qf[t];e===void 0&&(e=new Int32Array(t),Qf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function kg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Vg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;n.uniform2fv(this.addr,t),Ne(e,t)}}function Hg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Fe(e,t))return;n.uniform3fv(this.addr,t),Ne(e,t)}}function Gg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;n.uniform4fv(this.addr,t),Ne(e,t)}}function Wg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Fe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(Fe(e,i))return;nd.set(i),n.uniformMatrix2fv(this.addr,!1,nd),Ne(e,i)}}function qg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Fe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(Fe(e,i))return;ed.set(i),n.uniformMatrix3fv(this.addr,!1,ed),Ne(e,i)}}function Xg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Fe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(Fe(e,i))return;td.set(i),n.uniformMatrix4fv(this.addr,!1,td),Ne(e,i)}}function Yg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Zg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;n.uniform2iv(this.addr,t),Ne(e,t)}}function Jg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;n.uniform3iv(this.addr,t),Ne(e,t)}}function $g(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;n.uniform4iv(this.addr,t),Ne(e,t)}}function Kg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function jg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;n.uniform2uiv(this.addr,t),Ne(e,t)}}function Qg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;n.uniform3uiv(this.addr,t),Ne(e,t)}}function t2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;n.uniform4uiv(this.addr,t),Ne(e,t)}}function e2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Kf.compareFunction=fh,r=Kf):r=md,e.setTexture2D(t||r,s)}function n2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||xd,s)}function i2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||vd,s)}function s2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||gd,s)}function r2(n){switch(n){case 5126:return kg;case 35664:return Vg;case 35665:return Hg;case 35666:return Gg;case 35674:return Wg;case 35675:return qg;case 35676:return Xg;case 5124:case 35670:return Yg;case 35667:case 35671:return Zg;case 35668:case 35672:return Jg;case 35669:case 35673:return $g;case 5125:return Kg;case 36294:return jg;case 36295:return Qg;case 36296:return t2;case 35678:case 36198:case 36298:case 36306:case 35682:return e2;case 35679:case 36299:case 36307:return n2;case 35680:case 36300:case 36308:case 36293:return i2;case 36289:case 36303:case 36311:case 36292:return s2}}function o2(n,t){n.uniform1fv(this.addr,t)}function a2(n,t){let e=or(t,this.size,2);n.uniform2fv(this.addr,e)}function c2(n,t){let e=or(t,this.size,3);n.uniform3fv(this.addr,e)}function l2(n,t){let e=or(t,this.size,4);n.uniform4fv(this.addr,e)}function h2(n,t){let e=or(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function u2(n,t){let e=or(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function f2(n,t){let e=or(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function d2(n,t){n.uniform1iv(this.addr,t)}function p2(n,t){n.uniform2iv(this.addr,t)}function m2(n,t){n.uniform3iv(this.addr,t)}function g2(n,t){n.uniform4iv(this.addr,t)}function x2(n,t){n.uniform1uiv(this.addr,t)}function v2(n,t){n.uniform2uiv(this.addr,t)}function _2(n,t){n.uniform3uiv(this.addr,t)}function y2(n,t){n.uniform4uiv(this.addr,t)}function M2(n,t,e){let i=this.cache,s=t.length,r=Dc(e,s);Fe(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||md,r[o])}function S2(n,t,e){let i=this.cache,s=t.length,r=Dc(e,s);Fe(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||xd,r[o])}function b2(n,t,e){let i=this.cache,s=t.length,r=Dc(e,s);Fe(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||vd,r[o])}function w2(n,t,e){let i=this.cache,s=t.length,r=Dc(e,s);Fe(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||gd,r[o])}function T2(n){switch(n){case 5126:return o2;case 35664:return a2;case 35665:return c2;case 35666:return l2;case 35674:return h2;case 35675:return u2;case 35676:return f2;case 5124:case 35670:return d2;case 35667:case 35671:return p2;case 35668:case 35672:return m2;case 35669:case 35673:return g2;case 5125:return x2;case 36294:return v2;case 36295:return _2;case 36296:return y2;case 35678:case 36198:case 36298:case 36306:case 35682:return M2;case 35679:case 36299:case 36307:return S2;case 35680:case 36300:case 36308:case 36293:return b2;case 36289:case 36303:case 36311:case 36292:return w2}}var Ah=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=r2(e.type)}},Ch=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=T2(e.type)}},Rh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Eh=/(\w+)(\])?(\[|\.)?/g;function id(n,t){n.seq.push(t),n.map[t.id]=t}function E2(n,t,e){let i=n.name,s=i.length;for(Eh.lastIndex=0;;){let r=Eh.exec(i),o=Eh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){id(e,c===void 0?new Ah(a,n,t):new Ch(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new Rh(a),id(e,f)),e=f}}}var rr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);E2(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function sd(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var A2=37297,C2=0;function R2(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var rd=new Vt;function P2(n){Kt._getMatrix(rd,Kt.workingColorSpace,n);let t=`mat3( ${rd.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(n)){case Or:return[t,"LinearTransferOETF"];case re:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function od(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+R2(n.getShaderSource(t),a)}else return r}function I2(n,t){let e=P2(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function D2(n,t){let e;switch(t){case xf:e="Linear";break;case vf:e="Reinhard";break;case _f:e="Cineon";break;case yf:e="ACESFilmic";break;case Sf:e="AgX";break;case bf:e="Neutral";break;case Mf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Rc=new O;function L2(){Kt.getLuminanceCoefficients(Rc);let n=Rc.x.toFixed(4),t=Rc.y.toFixed(4),e=Rc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function U2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mo).join(`
`)}function F2(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function N2(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function mo(n){return n!==""}function ad(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function cd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var O2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ph(n){return n.replace(O2,z2)}var B2=new Map;function z2(n,t){let e=Wt[t];if(e===void 0){let i=B2.get(t);if(i!==void 0)e=Wt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Ph(e)}var k2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ld(n){return n.replace(k2,V2)}function V2(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hd(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function H2(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ql?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ju?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===oi&&(t="SHADOWMAP_TYPE_VSM"),t}function G2(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ps:case ms:t="ENVMAP_TYPE_CUBE";break;case co:t="ENVMAP_TYPE_CUBE_UV";break}return t}function W2(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case ms:t="ENVMAP_MODE_REFRACTION";break}return t}function q2(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ih:t="ENVMAP_BLENDING_MULTIPLY";break;case mf:t="ENVMAP_BLENDING_MIX";break;case gf:t="ENVMAP_BLENDING_ADD";break}return t}function X2(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Y2(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=H2(e),c=G2(e),h=W2(e),f=q2(e),u=X2(e),d=U2(e),p=F2(r),x=s.createProgram(),m,g,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(mo).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(mo).join(`
`),g.length>0&&(g+=`
`)):(m=[hd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mo).join(`
`),g=[hd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==wi?"#define TONE_MAPPING":"",e.toneMapping!==wi?Wt.tonemapping_pars_fragment:"",e.toneMapping!==wi?D2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,I2("linearToOutputTexel",e.outputColorSpace),L2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(mo).join(`
`)),o=Ph(o),o=ad(o,e),o=cd(o,e),a=Ph(a),a=ad(a,e),a=cd(a,e),o=ld(o),a=ld(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",e.glslVersion===ph?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ph?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=M+m+o,_=M+g+a,w=sd(s,s.VERTEX_SHADER,v),E=sd(s,s.FRAGMENT_SHADER,_);s.attachShader(x,w),s.attachShader(x,E),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(A){if(n.debug.checkShaderErrors){let P=s.getProgramInfoLog(x)||"",D=s.getShaderInfoLog(w)||"",z=s.getShaderInfoLog(E)||"",H=P.trim(),N=D.trim(),Z=z.trim(),L=!0,q=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(L=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,w,E);else{let V=od(s,w,"vertex"),K=od(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+H+`
`+V+`
`+K)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(N===""||Z==="")&&(q=!1);q&&(A.diagnostics={runnable:L,programLog:H,vertexShader:{log:N,prefix:m},fragmentShader:{log:Z,prefix:g}})}s.deleteShader(w),s.deleteShader(E),S=new rr(s,x),y=N2(s,x)}let S;this.getUniforms=function(){return S===void 0&&T(this),S};let y;this.getAttributes=function(){return y===void 0&&T(this),y};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,A2)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=C2++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=E,this}var Z2=0,Ih=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Dh(t),e.set(t,i)),i}},Dh=class{constructor(t){this.id=Z2++,this.code=t,this.usedTimes=0}};function J2(n,t,e,i,s,r,o){let a=new Hr,l=new Ih,c=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,b,A,P,D){let z=P.fog,H=D.geometry,N=y.isMeshStandardMaterial?P.environment:null,Z=(y.isMeshStandardMaterial?e:t).get(y.envMap||N),L=Z&&Z.mapping===co?Z.image.height:null,q=p[y.type];y.precision!==null&&(d=s.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));let V=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,K=V!==void 0?V.length:0,j=0;H.morphAttributes.position!==void 0&&(j=1),H.morphAttributes.normal!==void 0&&(j=2),H.morphAttributes.color!==void 0&&(j=3);let rt,Mt,xt,W;if(q){let ie=ci[q];rt=ie.vertexShader,Mt=ie.fragmentShader}else rt=y.vertexShader,Mt=y.fragmentShader,l.update(y),xt=l.getVertexShaderID(y),W=l.getFragmentShaderID(y);let X=n.getRenderTarget(),it=n.state.buffers.depth.getReversed(),mt=D.isInstancedMesh===!0,ft=D.isBatchedMesh===!0,It=!!y.map,le=!!y.matcap,F=!!Z,ve=!!y.aoMap,kt=!!y.lightMap,Ot=!!y.bumpMap,wt=!!y.normalMap,_e=!!y.displacementMap,Tt=!!y.emissiveMap,Gt=!!y.metalnessMap,ke=!!y.roughnessMap,Ce=y.anisotropy>0,I=y.clearcoat>0,C=y.dispersion>0,Y=y.iridescence>0,tt=y.sheen>0,st=y.transmission>0,Q=Ce&&!!y.anisotropyMap,Rt=I&&!!y.clearcoatMap,ht=I&&!!y.clearcoatNormalMap,Et=I&&!!y.clearcoatRoughnessMap,At=Y&&!!y.iridescenceMap,ct=Y&&!!y.iridescenceThicknessMap,vt=tt&&!!y.sheenColorMap,Nt=tt&&!!y.sheenRoughnessMap,Ct=!!y.specularMap,pt=!!y.specularColorMap,Ht=!!y.specularIntensityMap,B=st&&!!y.transmissionMap,lt=st&&!!y.thicknessMap,ut=!!y.gradientMap,yt=!!y.alphaMap,ot=y.alphaTest>0,et=!!y.alphaHash,bt=!!y.extensions,zt=wi;y.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(zt=n.toneMapping);let de={shaderID:q,shaderType:y.type,shaderName:y.name,vertexShader:rt,fragmentShader:Mt,defines:y.defines,customVertexShaderID:xt,customFragmentShaderID:W,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:ft,batchingColor:ft&&D._colorsTexture!==null,instancing:mt,instancingColor:mt&&D.instanceColor!==null,instancingMorph:mt&&D.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:X===null?n.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:cs,alphaToCoverage:!!y.alphaToCoverage,map:It,matcap:le,envMap:F,envMapMode:F&&Z.mapping,envMapCubeUVHeight:L,aoMap:ve,lightMap:kt,bumpMap:Ot,normalMap:wt,displacementMap:u&&_e,emissiveMap:Tt,normalMapObjectSpace:wt&&y.normalMapType===Cf,normalMapTangentSpace:wt&&y.normalMapType===Af,metalnessMap:Gt,roughnessMap:ke,anisotropy:Ce,anisotropyMap:Q,clearcoat:I,clearcoatMap:Rt,clearcoatNormalMap:ht,clearcoatRoughnessMap:Et,dispersion:C,iridescence:Y,iridescenceMap:At,iridescenceThicknessMap:ct,sheen:tt,sheenColorMap:vt,sheenRoughnessMap:Nt,specularMap:Ct,specularColorMap:pt,specularIntensityMap:Ht,transmission:st,transmissionMap:B,thicknessMap:lt,gradientMap:ut,opaque:y.transparent===!1&&y.blending===os&&y.alphaToCoverage===!1,alphaMap:yt,alphaTest:ot,alphaHash:et,combine:y.combine,mapUv:It&&x(y.map.channel),aoMapUv:ve&&x(y.aoMap.channel),lightMapUv:kt&&x(y.lightMap.channel),bumpMapUv:Ot&&x(y.bumpMap.channel),normalMapUv:wt&&x(y.normalMap.channel),displacementMapUv:_e&&x(y.displacementMap.channel),emissiveMapUv:Tt&&x(y.emissiveMap.channel),metalnessMapUv:Gt&&x(y.metalnessMap.channel),roughnessMapUv:ke&&x(y.roughnessMap.channel),anisotropyMapUv:Q&&x(y.anisotropyMap.channel),clearcoatMapUv:Rt&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:ht&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Et&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:At&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:Nt&&x(y.sheenRoughnessMap.channel),specularMapUv:Ct&&x(y.specularMap.channel),specularColorMapUv:pt&&x(y.specularColorMap.channel),specularIntensityMapUv:Ht&&x(y.specularIntensityMap.channel),transmissionMapUv:B&&x(y.transmissionMap.channel),thicknessMapUv:lt&&x(y.thicknessMap.channel),alphaMapUv:yt&&x(y.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(wt||Ce),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!H.attributes.uv&&(It||yt),fog:!!z,useFog:y.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:it,skinning:D.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:j,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:zt,decodeVideoTexture:It&&y.map.isVideoTexture===!0&&Kt.getTransfer(y.map.colorSpace)===re,decodeVideoTextureEmissive:Tt&&y.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(y.emissiveMap.colorSpace)===re,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ue,flipSided:y.side===Ze,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:bt&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(bt&&y.extensions.multiDraw===!0||ft)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return de.vertexUv1s=c.has(1),de.vertexUv2s=c.has(2),de.vertexUv3s=c.has(3),c.clear(),de}function g(y){let b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(let A in y.defines)b.push(A),b.push(y.defines[A]);return y.isRawShaderMaterial===!1&&(M(b,y),v(b,y),b.push(n.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function M(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapCubeUVHeight),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.morphAttributeCount),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function v(y,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),y.push(a.mask)}function _(y){let b=p[y.type],A;if(b){let P=ci[b];A=zf.clone(P.uniforms)}else A=y.uniforms;return A}function w(y,b){let A;for(let P=0,D=h.length;P<D;P++){let z=h[P];if(z.cacheKey===b){A=z,++A.usedTimes;break}}return A===void 0&&(A=new Y2(n,b,y,r),h.push(A)),A}function E(y){if(--y.usedTimes===0){let b=h.indexOf(y);h[b]=h[h.length-1],h.pop(),y.destroy()}}function T(y){l.remove(y)}function S(){l.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:_,acquireProgram:w,releaseProgram:E,releaseShaderCache:T,programs:h,dispose:S}}function $2(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function K2(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function ud(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function fd(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f,u,d,p,x,m){let g=n[t];return g===void 0?(g={id:f.id,object:f,geometry:u,material:d,groupOrder:p,renderOrder:f.renderOrder,z:x,group:m},n[t]=g):(g.id=f.id,g.object=f,g.geometry=u,g.material=d,g.groupOrder=p,g.renderOrder=f.renderOrder,g.z=x,g.group=m),t++,g}function a(f,u,d,p,x,m){let g=o(f,u,d,p,x,m);d.transmission>0?i.push(g):d.transparent===!0?s.push(g):e.push(g)}function l(f,u,d,p,x,m){let g=o(f,u,d,p,x,m);d.transmission>0?i.unshift(g):d.transparent===!0?s.unshift(g):e.unshift(g)}function c(f,u){e.length>1&&e.sort(f||K2),i.length>1&&i.sort(u||ud),s.length>1&&s.sort(u||ud)}function h(){for(let f=t,u=n.length;f<u;f++){let d=n[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function j2(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new fd,n.set(i,[o])):s>=r.length?(o=new fd,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Q2(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new Yt};break;case"SpotLight":e={position:new O,direction:new O,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new O,halfWidth:new O,halfHeight:new O};break}return n[t.id]=e,e}}}function tx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var ex=0;function nx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function ix(n){let t=new Q2,e=tx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new O);let s=new O,r=new Qt,o=new Qt;function a(c){let h=0,f=0,u=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let d=0,p=0,x=0,m=0,g=0,M=0,v=0,_=0,w=0,E=0,T=0;c.sort(nx);for(let y=0,b=c.length;y<b;y++){let A=c[y],P=A.color,D=A.intensity,z=A.distance,H=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=P.r*D,f+=P.g*D,u+=P.b*D;else if(A.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(A.sh.coefficients[N],D);T++}else if(A.isDirectionalLight){let N=t.get(A);if(N.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let Z=A.shadow,L=e.get(A);L.shadowIntensity=Z.intensity,L.shadowBias=Z.bias,L.shadowNormalBias=Z.normalBias,L.shadowRadius=Z.radius,L.shadowMapSize=Z.mapSize,i.directionalShadow[d]=L,i.directionalShadowMap[d]=H,i.directionalShadowMatrix[d]=A.shadow.matrix,M++}i.directional[d]=N,d++}else if(A.isSpotLight){let N=t.get(A);N.position.setFromMatrixPosition(A.matrixWorld),N.color.copy(P).multiplyScalar(D),N.distance=z,N.coneCos=Math.cos(A.angle),N.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),N.decay=A.decay,i.spot[x]=N;let Z=A.shadow;if(A.map&&(i.spotLightMap[w]=A.map,w++,Z.updateMatrices(A),A.castShadow&&E++),i.spotLightMatrix[x]=Z.matrix,A.castShadow){let L=e.get(A);L.shadowIntensity=Z.intensity,L.shadowBias=Z.bias,L.shadowNormalBias=Z.normalBias,L.shadowRadius=Z.radius,L.shadowMapSize=Z.mapSize,i.spotShadow[x]=L,i.spotShadowMap[x]=H,_++}x++}else if(A.isRectAreaLight){let N=t.get(A);N.color.copy(P).multiplyScalar(D),N.halfWidth.set(A.width*.5,0,0),N.halfHeight.set(0,A.height*.5,0),i.rectArea[m]=N,m++}else if(A.isPointLight){let N=t.get(A);if(N.color.copy(A.color).multiplyScalar(A.intensity),N.distance=A.distance,N.decay=A.decay,A.castShadow){let Z=A.shadow,L=e.get(A);L.shadowIntensity=Z.intensity,L.shadowBias=Z.bias,L.shadowNormalBias=Z.normalBias,L.shadowRadius=Z.radius,L.shadowMapSize=Z.mapSize,L.shadowCameraNear=Z.camera.near,L.shadowCameraFar=Z.camera.far,i.pointShadow[p]=L,i.pointShadowMap[p]=H,i.pointShadowMatrix[p]=A.shadow.matrix,v++}i.point[p]=N,p++}else if(A.isHemisphereLight){let N=t.get(A);N.skyColor.copy(A.color).multiplyScalar(D),N.groundColor.copy(A.groundColor).multiplyScalar(D),i.hemi[g]=N,g++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=dt.LTC_FLOAT_1,i.rectAreaLTC2=dt.LTC_FLOAT_2):(i.rectAreaLTC1=dt.LTC_HALF_1,i.rectAreaLTC2=dt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let S=i.hash;(S.directionalLength!==d||S.pointLength!==p||S.spotLength!==x||S.rectAreaLength!==m||S.hemiLength!==g||S.numDirectionalShadows!==M||S.numPointShadows!==v||S.numSpotShadows!==_||S.numSpotMaps!==w||S.numLightProbes!==T)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=m,i.point.length=p,i.hemi.length=g,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=_+w-E,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=T,S.directionalLength=d,S.pointLength=p,S.spotLength=x,S.rectAreaLength=m,S.hemiLength=g,S.numDirectionalShadows=M,S.numPointShadows=v,S.numSpotShadows=_,S.numSpotMaps=w,S.numLightProbes=T,i.version=ex++)}function l(c,h){let f=0,u=0,d=0,p=0,x=0,m=h.matrixWorldInverse;for(let g=0,M=c.length;g<M;g++){let v=c[g];if(v.isDirectionalLight){let _=i.directional[f];_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(v.isSpotLight){let _=i.spot[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(v.isRectAreaLight){let _=i.rectArea[p];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),p++}else if(v.isPointLight){let _=i.point[u];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),u++}else if(v.isHemisphereLight){let _=i.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:i}}function dd(n){let t=new ix(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function sx(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new dd(n),t.set(s,[a])):r>=o.length?(a=new dd(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var rx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ox=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function ax(n,t,e){let i=new hs,s=new qt,r=new qt,o=new ye,a=new Ta({depthPacking:Ef}),l=new Ea,c={},h=e.maxTextureSize,f={[Mi]:Ze,[Ze]:Mi,[Ue]:Ue},u=new Mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qt},radius:{value:4}},vertexShader:rx,fragmentShader:ox}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new De;p.setAttribute("position",new Ae(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new oe(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ql;let g=this.type;this.render=function(E,T,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let y=n.getRenderTarget(),b=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),P=n.state;P.setBlending(bi),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let D=g!==oi&&this.type===oi,z=g===oi&&this.type!==oi;for(let H=0,N=E.length;H<N;H++){let Z=E[H],L=Z.shadow;if(L===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let q=L.getFrameExtents();if(s.multiply(q),r.copy(L.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/q.x),s.x=r.x*q.x,L.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/q.y),s.y=r.y*q.y,L.mapSize.y=r.y)),L.map===null||D===!0||z===!0){let K=this.type!==oi?{minFilter:Xe,magFilter:Xe}:{};L.map!==null&&L.map.dispose(),L.map=new vn(s.x,s.y,K),L.map.texture.name=Z.name+".shadowMap",L.camera.updateProjectionMatrix()}n.setRenderTarget(L.map),n.clear();let V=L.getViewportCount();for(let K=0;K<V;K++){let j=L.getViewport(K);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),P.viewport(o),L.updateMatrices(Z,K),i=L.getFrustum(),_(T,S,L.camera,Z,this.type)}L.isPointLightShadow!==!0&&this.type===oi&&M(L,S),L.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(y,b,A)};function M(E,T){let S=t.update(x);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new vn(s.x,s.y)),u.uniforms.shadow_pass.value=E.map.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(T,null,S,u,x,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(T,null,S,d,x,null)}function v(E,T,S,y){let b=null,A=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(A!==void 0)b=A;else if(b=S.isPointLight===!0?l:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let P=b.uuid,D=T.uuid,z=c[P];z===void 0&&(z={},c[P]=z);let H=z[D];H===void 0&&(H=b.clone(),z[D]=H,T.addEventListener("dispose",w)),b=H}if(b.visible=T.visible,b.wireframe=T.wireframe,y===oi?b.side=T.shadowSide!==null?T.shadowSide:T.side:b.side=T.shadowSide!==null?T.shadowSide:f[T.side],b.alphaMap=T.alphaMap,b.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,b.map=T.map,b.clipShadows=T.clipShadows,b.clippingPlanes=T.clippingPlanes,b.clipIntersection=T.clipIntersection,b.displacementMap=T.displacementMap,b.displacementScale=T.displacementScale,b.displacementBias=T.displacementBias,b.wireframeLinewidth=T.wireframeLinewidth,b.linewidth=T.linewidth,S.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let P=n.properties.get(b);P.light=S}return b}function _(E,T,S,y,b){if(E.visible===!1)return;if(E.layers.test(T.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&b===oi)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);let D=t.update(E),z=E.material;if(Array.isArray(z)){let H=D.groups;for(let N=0,Z=H.length;N<Z;N++){let L=H[N],q=z[L.materialIndex];if(q&&q.visible){let V=v(E,q,y,b);E.onBeforeShadow(n,E,T,S,D,V,L),n.renderBufferDirect(S,null,D,V,E,L),E.onAfterShadow(n,E,T,S,D,V,L)}}}else if(z.visible){let H=v(E,z,y,b);E.onBeforeShadow(n,E,T,S,D,H,null),n.renderBufferDirect(S,null,D,H,E,null),E.onAfterShadow(n,E,T,S,D,H,null)}}let P=E.children;for(let D=0,z=P.length;D<z;D++)_(P[D],T,S,y,b)}function w(E){E.target.removeEventListener("dispose",w);for(let S in c){let y=c[S],b=E.target.uuid;b in y&&(y[b].dispose(),delete y[b])}}}var cx={[Oa]:Ba,[za]:Ha,[ka]:Ga,[as]:Va,[Ba]:Oa,[Ha]:za,[Ga]:ka,[Va]:as};function lx(n,t){function e(){let B=!1,lt=new ye,ut=null,yt=new ye(0,0,0,0);return{setMask:function(ot){ut!==ot&&!B&&(n.colorMask(ot,ot,ot,ot),ut=ot)},setLocked:function(ot){B=ot},setClear:function(ot,et,bt,zt,de){de===!0&&(ot*=zt,et*=zt,bt*=zt),lt.set(ot,et,bt,zt),yt.equals(lt)===!1&&(n.clearColor(ot,et,bt,zt),yt.copy(lt))},reset:function(){B=!1,ut=null,yt.set(-1,0,0,0)}}}function i(){let B=!1,lt=!1,ut=null,yt=null,ot=null;return{setReversed:function(et){if(lt!==et){let bt=t.get("EXT_clip_control");et?bt.clipControlEXT(bt.LOWER_LEFT_EXT,bt.ZERO_TO_ONE_EXT):bt.clipControlEXT(bt.LOWER_LEFT_EXT,bt.NEGATIVE_ONE_TO_ONE_EXT),lt=et;let zt=ot;ot=null,this.setClear(zt)}},getReversed:function(){return lt},setTest:function(et){et?X(n.DEPTH_TEST):it(n.DEPTH_TEST)},setMask:function(et){ut!==et&&!B&&(n.depthMask(et),ut=et)},setFunc:function(et){if(lt&&(et=cx[et]),yt!==et){switch(et){case Oa:n.depthFunc(n.NEVER);break;case Ba:n.depthFunc(n.ALWAYS);break;case za:n.depthFunc(n.LESS);break;case as:n.depthFunc(n.LEQUAL);break;case ka:n.depthFunc(n.EQUAL);break;case Va:n.depthFunc(n.GEQUAL);break;case Ha:n.depthFunc(n.GREATER);break;case Ga:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}yt=et}},setLocked:function(et){B=et},setClear:function(et){ot!==et&&(lt&&(et=1-et),n.clearDepth(et),ot=et)},reset:function(){B=!1,ut=null,yt=null,ot=null,lt=!1}}}function s(){let B=!1,lt=null,ut=null,yt=null,ot=null,et=null,bt=null,zt=null,de=null;return{setTest:function(ie){B||(ie?X(n.STENCIL_TEST):it(n.STENCIL_TEST))},setMask:function(ie){lt!==ie&&!B&&(n.stencilMask(ie),lt=ie)},setFunc:function(ie,pi,ii){(ut!==ie||yt!==pi||ot!==ii)&&(n.stencilFunc(ie,pi,ii),ut=ie,yt=pi,ot=ii)},setOp:function(ie,pi,ii){(et!==ie||bt!==pi||zt!==ii)&&(n.stencilOp(ie,pi,ii),et=ie,bt=pi,zt=ii)},setLocked:function(ie){B=ie},setClear:function(ie){de!==ie&&(n.clearStencil(ie),de=ie)},reset:function(){B=!1,lt=null,ut=null,yt=null,ot=null,et=null,bt=null,zt=null,de=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},f={},u=new WeakMap,d=[],p=null,x=!1,m=null,g=null,M=null,v=null,_=null,w=null,E=null,T=new Yt(0,0,0),S=0,y=!1,b=null,A=null,P=null,D=null,z=null,H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,Z=0,L=n.getParameter(n.VERSION);L.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(L)[1]),N=Z>=1):L.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),N=Z>=2);let q=null,V={},K=n.getParameter(n.SCISSOR_BOX),j=n.getParameter(n.VIEWPORT),rt=new ye().fromArray(K),Mt=new ye().fromArray(j);function xt(B,lt,ut,yt){let ot=new Uint8Array(4),et=n.createTexture();n.bindTexture(B,et),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let bt=0;bt<ut;bt++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(lt,0,n.RGBA,1,1,yt,0,n.RGBA,n.UNSIGNED_BYTE,ot):n.texImage2D(lt+bt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ot);return et}let W={};W[n.TEXTURE_2D]=xt(n.TEXTURE_2D,n.TEXTURE_2D,1),W[n.TEXTURE_CUBE_MAP]=xt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[n.TEXTURE_2D_ARRAY]=xt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),W[n.TEXTURE_3D]=xt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),X(n.DEPTH_TEST),o.setFunc(as),Ot(!1),wt(jl),X(n.CULL_FACE),ve(bi);function X(B){h[B]!==!0&&(n.enable(B),h[B]=!0)}function it(B){h[B]!==!1&&(n.disable(B),h[B]=!1)}function mt(B,lt){return f[B]!==lt?(n.bindFramebuffer(B,lt),f[B]=lt,B===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=lt),B===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=lt),!0):!1}function ft(B,lt){let ut=d,yt=!1;if(B){ut=u.get(lt),ut===void 0&&(ut=[],u.set(lt,ut));let ot=B.textures;if(ut.length!==ot.length||ut[0]!==n.COLOR_ATTACHMENT0){for(let et=0,bt=ot.length;et<bt;et++)ut[et]=n.COLOR_ATTACHMENT0+et;ut.length=ot.length,yt=!0}}else ut[0]!==n.BACK&&(ut[0]=n.BACK,yt=!0);yt&&n.drawBuffers(ut)}function It(B){return p!==B?(n.useProgram(B),p=B,!0):!1}let le={[Bi]:n.FUNC_ADD,[Ku]:n.FUNC_SUBTRACT,[ju]:n.FUNC_REVERSE_SUBTRACT};le[Qu]=n.MIN,le[tf]=n.MAX;let F={[ef]:n.ZERO,[nf]:n.ONE,[sf]:n.SRC_COLOR,[ua]:n.SRC_ALPHA,[hf]:n.SRC_ALPHA_SATURATE,[cf]:n.DST_COLOR,[of]:n.DST_ALPHA,[rf]:n.ONE_MINUS_SRC_COLOR,[fa]:n.ONE_MINUS_SRC_ALPHA,[lf]:n.ONE_MINUS_DST_COLOR,[af]:n.ONE_MINUS_DST_ALPHA,[uf]:n.CONSTANT_COLOR,[ff]:n.ONE_MINUS_CONSTANT_COLOR,[df]:n.CONSTANT_ALPHA,[pf]:n.ONE_MINUS_CONSTANT_ALPHA};function ve(B,lt,ut,yt,ot,et,bt,zt,de,ie){if(B===bi){x===!0&&(it(n.BLEND),x=!1);return}if(x===!1&&(X(n.BLEND),x=!0),B!==$u){if(B!==m||ie!==y){if((g!==Bi||_!==Bi)&&(n.blendEquation(n.FUNC_ADD),g=Bi,_=Bi),ie)switch(B){case os:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case th:n.blendFunc(n.ONE,n.ONE);break;case eh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case nh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case os:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case th:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case eh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}M=null,v=null,w=null,E=null,T.set(0,0,0),S=0,m=B,y=ie}return}ot=ot||lt,et=et||ut,bt=bt||yt,(lt!==g||ot!==_)&&(n.blendEquationSeparate(le[lt],le[ot]),g=lt,_=ot),(ut!==M||yt!==v||et!==w||bt!==E)&&(n.blendFuncSeparate(F[ut],F[yt],F[et],F[bt]),M=ut,v=yt,w=et,E=bt),(zt.equals(T)===!1||de!==S)&&(n.blendColor(zt.r,zt.g,zt.b,de),T.copy(zt),S=de),m=B,y=!1}function kt(B,lt){B.side===Ue?it(n.CULL_FACE):X(n.CULL_FACE);let ut=B.side===Ze;lt&&(ut=!ut),Ot(ut),B.blending===os&&B.transparent===!1?ve(bi):ve(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let yt=B.stencilWrite;a.setTest(yt),yt&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Tt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?X(n.SAMPLE_ALPHA_TO_COVERAGE):it(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ot(B){b!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),b=B)}function wt(B){B!==Yu?(X(n.CULL_FACE),B!==A&&(B===jl?n.cullFace(n.BACK):B===Zu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):it(n.CULL_FACE),A=B}function _e(B){B!==P&&(N&&n.lineWidth(B),P=B)}function Tt(B,lt,ut){B?(X(n.POLYGON_OFFSET_FILL),(D!==lt||z!==ut)&&(n.polygonOffset(lt,ut),D=lt,z=ut)):it(n.POLYGON_OFFSET_FILL)}function Gt(B){B?X(n.SCISSOR_TEST):it(n.SCISSOR_TEST)}function ke(B){B===void 0&&(B=n.TEXTURE0+H-1),q!==B&&(n.activeTexture(B),q=B)}function Ce(B,lt,ut){ut===void 0&&(q===null?ut=n.TEXTURE0+H-1:ut=q);let yt=V[ut];yt===void 0&&(yt={type:void 0,texture:void 0},V[ut]=yt),(yt.type!==B||yt.texture!==lt)&&(q!==ut&&(n.activeTexture(ut),q=ut),n.bindTexture(B,lt||W[B]),yt.type=B,yt.texture=lt)}function I(){let B=V[q];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function C(){try{n.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Y(){try{n.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function tt(){try{n.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function st(){try{n.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Q(){try{n.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Rt(){try{n.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ht(){try{n.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Et(){try{n.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function At(){try{n.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ct(){try{n.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function vt(B){rt.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),rt.copy(B))}function Nt(B){Mt.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),Mt.copy(B))}function Ct(B,lt){let ut=c.get(lt);ut===void 0&&(ut=new WeakMap,c.set(lt,ut));let yt=ut.get(B);yt===void 0&&(yt=n.getUniformBlockIndex(lt,B.name),ut.set(B,yt))}function pt(B,lt){let yt=c.get(lt).get(B);l.get(lt)!==yt&&(n.uniformBlockBinding(lt,yt,B.__bindingPointIndex),l.set(lt,yt))}function Ht(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},q=null,V={},f={},u=new WeakMap,d=[],p=null,x=!1,m=null,g=null,M=null,v=null,_=null,w=null,E=null,T=new Yt(0,0,0),S=0,y=!1,b=null,A=null,P=null,D=null,z=null,rt.set(0,0,n.canvas.width,n.canvas.height),Mt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:X,disable:it,bindFramebuffer:mt,drawBuffers:ft,useProgram:It,setBlending:ve,setMaterial:kt,setFlipSided:Ot,setCullFace:wt,setLineWidth:_e,setPolygonOffset:Tt,setScissorTest:Gt,activeTexture:ke,bindTexture:Ce,unbindTexture:I,compressedTexImage2D:C,compressedTexImage3D:Y,texImage2D:At,texImage3D:ct,updateUBOMapping:Ct,uniformBlockBinding:pt,texStorage2D:ht,texStorage3D:Et,texSubImage2D:tt,texSubImage3D:st,compressedTexSubImage2D:Q,compressedTexSubImage3D:Rt,scissor:vt,viewport:Nt,reset:Ht}}function hx(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new qt,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(I,C){return d?new OffscreenCanvas(I,C):zr("canvas")}function x(I,C,Y){let tt=1,st=Ce(I);if((st.width>Y||st.height>Y)&&(tt=Y/Math.max(st.width,st.height)),tt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Q=Math.floor(tt*st.width),Rt=Math.floor(tt*st.height);f===void 0&&(f=p(Q,Rt));let ht=C?p(Q,Rt):f;return ht.width=Q,ht.height=Rt,ht.getContext("2d").drawImage(I,0,0,Q,Rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+Q+"x"+Rt+")."),ht}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),I;return I}function m(I){return I.generateMipmaps}function g(I){n.generateMipmap(I)}function M(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(I,C,Y,tt,st=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Q=C;if(C===n.RED&&(Y===n.FLOAT&&(Q=n.R32F),Y===n.HALF_FLOAT&&(Q=n.R16F),Y===n.UNSIGNED_BYTE&&(Q=n.R8)),C===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(Q=n.R8UI),Y===n.UNSIGNED_SHORT&&(Q=n.R16UI),Y===n.UNSIGNED_INT&&(Q=n.R32UI),Y===n.BYTE&&(Q=n.R8I),Y===n.SHORT&&(Q=n.R16I),Y===n.INT&&(Q=n.R32I)),C===n.RG&&(Y===n.FLOAT&&(Q=n.RG32F),Y===n.HALF_FLOAT&&(Q=n.RG16F),Y===n.UNSIGNED_BYTE&&(Q=n.RG8)),C===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(Q=n.RG8UI),Y===n.UNSIGNED_SHORT&&(Q=n.RG16UI),Y===n.UNSIGNED_INT&&(Q=n.RG32UI),Y===n.BYTE&&(Q=n.RG8I),Y===n.SHORT&&(Q=n.RG16I),Y===n.INT&&(Q=n.RG32I)),C===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),Y===n.UNSIGNED_INT&&(Q=n.RGB32UI),Y===n.BYTE&&(Q=n.RGB8I),Y===n.SHORT&&(Q=n.RGB16I),Y===n.INT&&(Q=n.RGB32I)),C===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),Y===n.UNSIGNED_INT&&(Q=n.RGBA32UI),Y===n.BYTE&&(Q=n.RGBA8I),Y===n.SHORT&&(Q=n.RGBA16I),Y===n.INT&&(Q=n.RGBA32I)),C===n.RGB&&(Y===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),Y===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),C===n.RGBA){let Rt=st?Or:Kt.getTransfer(tt);Y===n.FLOAT&&(Q=n.RGBA32F),Y===n.HALF_FLOAT&&(Q=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(Q=Rt===re?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function _(I,C){let Y;return I?C===null||C===Wi||C===tr?Y=n.DEPTH24_STENCIL8:C===Jn?Y=n.DEPTH32F_STENCIL8:C===js&&(Y=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Wi||C===tr?Y=n.DEPTH_COMPONENT24:C===Jn?Y=n.DEPTH_COMPONENT32F:C===js&&(Y=n.DEPTH_COMPONENT16),Y}function w(I,C){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==Xe&&I.minFilter!==Xn?Math.log2(Math.max(C.width,C.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?C.mipmaps.length:1}function E(I){let C=I.target;C.removeEventListener("dispose",E),S(C),C.isVideoTexture&&h.delete(C)}function T(I){let C=I.target;C.removeEventListener("dispose",T),b(C)}function S(I){let C=i.get(I);if(C.__webglInit===void 0)return;let Y=I.source,tt=u.get(Y);if(tt){let st=tt[C.__cacheKey];st.usedTimes--,st.usedTimes===0&&y(I),Object.keys(tt).length===0&&u.delete(Y)}i.remove(I)}function y(I){let C=i.get(I);n.deleteTexture(C.__webglTexture);let Y=I.source,tt=u.get(Y);delete tt[C.__cacheKey],o.memory.textures--}function b(I){let C=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(C.__webglFramebuffer[tt]))for(let st=0;st<C.__webglFramebuffer[tt].length;st++)n.deleteFramebuffer(C.__webglFramebuffer[tt][st]);else n.deleteFramebuffer(C.__webglFramebuffer[tt]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[tt])}else{if(Array.isArray(C.__webglFramebuffer))for(let tt=0;tt<C.__webglFramebuffer.length;tt++)n.deleteFramebuffer(C.__webglFramebuffer[tt]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let tt=0;tt<C.__webglColorRenderbuffer.length;tt++)C.__webglColorRenderbuffer[tt]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[tt]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let Y=I.textures;for(let tt=0,st=Y.length;tt<st;tt++){let Q=i.get(Y[tt]);Q.__webglTexture&&(n.deleteTexture(Q.__webglTexture),o.memory.textures--),i.remove(Y[tt])}i.remove(I)}let A=0;function P(){A=0}function D(){let I=A;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),A+=1,I}function z(I){let C=[];return C.push(I.wrapS),C.push(I.wrapT),C.push(I.wrapR||0),C.push(I.magFilter),C.push(I.minFilter),C.push(I.anisotropy),C.push(I.internalFormat),C.push(I.format),C.push(I.type),C.push(I.generateMipmaps),C.push(I.premultiplyAlpha),C.push(I.flipY),C.push(I.unpackAlignment),C.push(I.colorSpace),C.join()}function H(I,C){let Y=i.get(I);if(I.isVideoTexture&&Gt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&Y.__version!==I.version){let tt=I.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(Y,I,C);return}}else I.isExternalTexture&&(Y.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+C)}function N(I,C){let Y=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Y.__version!==I.version){W(Y,I,C);return}e.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+C)}function Z(I,C){let Y=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Y.__version!==I.version){W(Y,I,C);return}e.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+C)}function L(I,C){let Y=i.get(I);if(I.version>0&&Y.__version!==I.version){X(Y,I,C);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+C)}let q={[Gs]:n.REPEAT,[Wn]:n.CLAMP_TO_EDGE,[da]:n.MIRRORED_REPEAT},V={[Xe]:n.NEAREST,[wf]:n.NEAREST_MIPMAP_NEAREST,[lo]:n.NEAREST_MIPMAP_LINEAR,[Xn]:n.LINEAR,[Xa]:n.LINEAR_MIPMAP_NEAREST,[Gi]:n.LINEAR_MIPMAP_LINEAR},K={[Rf]:n.NEVER,[Ff]:n.ALWAYS,[Pf]:n.LESS,[fh]:n.LEQUAL,[If]:n.EQUAL,[Uf]:n.GEQUAL,[Df]:n.GREATER,[Lf]:n.NOTEQUAL};function j(I,C){if(C.type===Jn&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===Xn||C.magFilter===Xa||C.magFilter===lo||C.magFilter===Gi||C.minFilter===Xn||C.minFilter===Xa||C.minFilter===lo||C.minFilter===Gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,q[C.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,q[C.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,q[C.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,V[C.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,V[C.minFilter]),C.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,K[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Xe||C.minFilter!==lo&&C.minFilter!==Gi||C.type===Jn&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");n.texParameterf(I,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function rt(I,C){let Y=!1;I.__webglInit===void 0&&(I.__webglInit=!0,C.addEventListener("dispose",E));let tt=C.source,st=u.get(tt);st===void 0&&(st={},u.set(tt,st));let Q=z(C);if(Q!==I.__cacheKey){st[Q]===void 0&&(st[Q]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),st[Q].usedTimes++;let Rt=st[I.__cacheKey];Rt!==void 0&&(st[I.__cacheKey].usedTimes--,Rt.usedTimes===0&&y(C)),I.__cacheKey=Q,I.__webglTexture=st[Q].texture}return Y}function Mt(I,C,Y){return Math.floor(Math.floor(I/Y)/C)}function xt(I,C,Y,tt){let Q=I.updateRanges;if(Q.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,C.width,C.height,Y,tt,C.data);else{Q.sort((ct,vt)=>ct.start-vt.start);let Rt=0;for(let ct=1;ct<Q.length;ct++){let vt=Q[Rt],Nt=Q[ct],Ct=vt.start+vt.count,pt=Mt(Nt.start,C.width,4),Ht=Mt(vt.start,C.width,4);Nt.start<=Ct+1&&pt===Ht&&Mt(Nt.start+Nt.count-1,C.width,4)===pt?vt.count=Math.max(vt.count,Nt.start+Nt.count-vt.start):(++Rt,Q[Rt]=Nt)}Q.length=Rt+1;let ht=n.getParameter(n.UNPACK_ROW_LENGTH),Et=n.getParameter(n.UNPACK_SKIP_PIXELS),At=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,C.width);for(let ct=0,vt=Q.length;ct<vt;ct++){let Nt=Q[ct],Ct=Math.floor(Nt.start/4),pt=Math.ceil(Nt.count/4),Ht=Ct%C.width,B=Math.floor(Ct/C.width),lt=pt,ut=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ht),n.pixelStorei(n.UNPACK_SKIP_ROWS,B),e.texSubImage2D(n.TEXTURE_2D,0,Ht,B,lt,ut,Y,tt,C.data)}I.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ht),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Et),n.pixelStorei(n.UNPACK_SKIP_ROWS,At)}}function W(I,C,Y){let tt=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(tt=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(tt=n.TEXTURE_3D);let st=rt(I,C),Q=C.source;e.bindTexture(tt,I.__webglTexture,n.TEXTURE0+Y);let Rt=i.get(Q);if(Q.version!==Rt.__version||st===!0){e.activeTexture(n.TEXTURE0+Y);let ht=Kt.getPrimaries(Kt.workingColorSpace),Et=C.colorSpace===Ti?null:Kt.getPrimaries(C.colorSpace),At=C.colorSpace===Ti||ht===Et?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);let ct=x(C.image,!1,s.maxTextureSize);ct=ke(C,ct);let vt=r.convert(C.format,C.colorSpace),Nt=r.convert(C.type),Ct=v(C.internalFormat,vt,Nt,C.colorSpace,C.isVideoTexture);j(tt,C);let pt,Ht=C.mipmaps,B=C.isVideoTexture!==!0,lt=Rt.__version===void 0||st===!0,ut=Q.dataReady,yt=w(C,ct);if(C.isDepthTexture)Ct=_(C.format===er,C.type),lt&&(B?e.texStorage2D(n.TEXTURE_2D,1,Ct,ct.width,ct.height):e.texImage2D(n.TEXTURE_2D,0,Ct,ct.width,ct.height,0,vt,Nt,null));else if(C.isDataTexture)if(Ht.length>0){B&&lt&&e.texStorage2D(n.TEXTURE_2D,yt,Ct,Ht[0].width,Ht[0].height);for(let ot=0,et=Ht.length;ot<et;ot++)pt=Ht[ot],B?ut&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,pt.width,pt.height,vt,Nt,pt.data):e.texImage2D(n.TEXTURE_2D,ot,Ct,pt.width,pt.height,0,vt,Nt,pt.data);C.generateMipmaps=!1}else B?(lt&&e.texStorage2D(n.TEXTURE_2D,yt,Ct,ct.width,ct.height),ut&&xt(C,ct,vt,Nt)):e.texImage2D(n.TEXTURE_2D,0,Ct,ct.width,ct.height,0,vt,Nt,ct.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){B&&lt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,yt,Ct,Ht[0].width,Ht[0].height,ct.depth);for(let ot=0,et=Ht.length;ot<et;ot++)if(pt=Ht[ot],C.format!==Dn)if(vt!==null)if(B){if(ut)if(C.layerUpdates.size>0){let bt=yh(pt.width,pt.height,C.format,C.type);for(let zt of C.layerUpdates){let de=pt.data.subarray(zt*bt/pt.data.BYTES_PER_ELEMENT,(zt+1)*bt/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,zt,pt.width,pt.height,1,vt,de)}C.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,0,pt.width,pt.height,ct.depth,vt,pt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ot,Ct,pt.width,pt.height,ct.depth,0,pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?ut&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,0,pt.width,pt.height,ct.depth,vt,Nt,pt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ot,Ct,pt.width,pt.height,ct.depth,0,vt,Nt,pt.data)}else{B&&lt&&e.texStorage2D(n.TEXTURE_2D,yt,Ct,Ht[0].width,Ht[0].height);for(let ot=0,et=Ht.length;ot<et;ot++)pt=Ht[ot],C.format!==Dn?vt!==null?B?ut&&e.compressedTexSubImage2D(n.TEXTURE_2D,ot,0,0,pt.width,pt.height,vt,pt.data):e.compressedTexImage2D(n.TEXTURE_2D,ot,Ct,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?ut&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,pt.width,pt.height,vt,Nt,pt.data):e.texImage2D(n.TEXTURE_2D,ot,Ct,pt.width,pt.height,0,vt,Nt,pt.data)}else if(C.isDataArrayTexture)if(B){if(lt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,yt,Ct,ct.width,ct.height,ct.depth),ut)if(C.layerUpdates.size>0){let ot=yh(ct.width,ct.height,C.format,C.type);for(let et of C.layerUpdates){let bt=ct.data.subarray(et*ot/ct.data.BYTES_PER_ELEMENT,(et+1)*ot/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,et,ct.width,ct.height,1,vt,Nt,bt)}C.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,vt,Nt,ct.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ct,ct.width,ct.height,ct.depth,0,vt,Nt,ct.data);else if(C.isData3DTexture)B?(lt&&e.texStorage3D(n.TEXTURE_3D,yt,Ct,ct.width,ct.height,ct.depth),ut&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,vt,Nt,ct.data)):e.texImage3D(n.TEXTURE_3D,0,Ct,ct.width,ct.height,ct.depth,0,vt,Nt,ct.data);else if(C.isFramebufferTexture){if(lt)if(B)e.texStorage2D(n.TEXTURE_2D,yt,Ct,ct.width,ct.height);else{let ot=ct.width,et=ct.height;for(let bt=0;bt<yt;bt++)e.texImage2D(n.TEXTURE_2D,bt,Ct,ot,et,0,vt,Nt,null),ot>>=1,et>>=1}}else if(Ht.length>0){if(B&&lt){let ot=Ce(Ht[0]);e.texStorage2D(n.TEXTURE_2D,yt,Ct,ot.width,ot.height)}for(let ot=0,et=Ht.length;ot<et;ot++)pt=Ht[ot],B?ut&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,vt,Nt,pt):e.texImage2D(n.TEXTURE_2D,ot,Ct,vt,Nt,pt);C.generateMipmaps=!1}else if(B){if(lt){let ot=Ce(ct);e.texStorage2D(n.TEXTURE_2D,yt,Ct,ot.width,ot.height)}ut&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,vt,Nt,ct)}else e.texImage2D(n.TEXTURE_2D,0,Ct,vt,Nt,ct);m(C)&&g(tt),Rt.__version=Q.version,C.onUpdate&&C.onUpdate(C)}I.__version=C.version}function X(I,C,Y){if(C.image.length!==6)return;let tt=rt(I,C),st=C.source;e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+Y);let Q=i.get(st);if(st.version!==Q.__version||tt===!0){e.activeTexture(n.TEXTURE0+Y);let Rt=Kt.getPrimaries(Kt.workingColorSpace),ht=C.colorSpace===Ti?null:Kt.getPrimaries(C.colorSpace),Et=C.colorSpace===Ti||Rt===ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let At=C.isCompressedTexture||C.image[0].isCompressedTexture,ct=C.image[0]&&C.image[0].isDataTexture,vt=[];for(let et=0;et<6;et++)!At&&!ct?vt[et]=x(C.image[et],!0,s.maxCubemapSize):vt[et]=ct?C.image[et].image:C.image[et],vt[et]=ke(C,vt[et]);let Nt=vt[0],Ct=r.convert(C.format,C.colorSpace),pt=r.convert(C.type),Ht=v(C.internalFormat,Ct,pt,C.colorSpace),B=C.isVideoTexture!==!0,lt=Q.__version===void 0||tt===!0,ut=st.dataReady,yt=w(C,Nt);j(n.TEXTURE_CUBE_MAP,C);let ot;if(At){B&&lt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,yt,Ht,Nt.width,Nt.height);for(let et=0;et<6;et++){ot=vt[et].mipmaps;for(let bt=0;bt<ot.length;bt++){let zt=ot[bt];C.format!==Dn?Ct!==null?B?ut&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,bt,0,0,zt.width,zt.height,Ct,zt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,bt,Ht,zt.width,zt.height,0,zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,bt,0,0,zt.width,zt.height,Ct,pt,zt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,bt,Ht,zt.width,zt.height,0,Ct,pt,zt.data)}}}else{if(ot=C.mipmaps,B&&lt){ot.length>0&&yt++;let et=Ce(vt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,yt,Ht,et.width,et.height)}for(let et=0;et<6;et++)if(ct){B?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,vt[et].width,vt[et].height,Ct,pt,vt[et].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Ht,vt[et].width,vt[et].height,0,Ct,pt,vt[et].data);for(let bt=0;bt<ot.length;bt++){let de=ot[bt].image[et].image;B?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,bt+1,0,0,de.width,de.height,Ct,pt,de.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,bt+1,Ht,de.width,de.height,0,Ct,pt,de.data)}}else{B?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Ct,pt,vt[et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Ht,Ct,pt,vt[et]);for(let bt=0;bt<ot.length;bt++){let zt=ot[bt];B?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,bt+1,0,0,Ct,pt,zt.image[et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,bt+1,Ht,Ct,pt,zt.image[et])}}}m(C)&&g(n.TEXTURE_CUBE_MAP),Q.__version=st.version,C.onUpdate&&C.onUpdate(C)}I.__version=C.version}function it(I,C,Y,tt,st,Q){let Rt=r.convert(Y.format,Y.colorSpace),ht=r.convert(Y.type),Et=v(Y.internalFormat,Rt,ht,Y.colorSpace),At=i.get(C),ct=i.get(Y);if(ct.__renderTarget=C,!At.__hasExternalTextures){let vt=Math.max(1,C.width>>Q),Nt=Math.max(1,C.height>>Q);st===n.TEXTURE_3D||st===n.TEXTURE_2D_ARRAY?e.texImage3D(st,Q,Et,vt,Nt,C.depth,0,Rt,ht,null):e.texImage2D(st,Q,Et,vt,Nt,0,Rt,ht,null)}e.bindFramebuffer(n.FRAMEBUFFER,I),Tt(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,tt,st,ct.__webglTexture,0,_e(C)):(st===n.TEXTURE_2D||st>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,tt,st,ct.__webglTexture,Q),e.bindFramebuffer(n.FRAMEBUFFER,null)}function mt(I,C,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,I),C.depthBuffer){let tt=C.depthTexture,st=tt&&tt.isDepthTexture?tt.type:null,Q=_(C.stencilBuffer,st),Rt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=_e(C);Tt(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht,Q,C.width,C.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,ht,Q,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,Q,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Rt,n.RENDERBUFFER,I)}else{let tt=C.textures;for(let st=0;st<tt.length;st++){let Q=tt[st],Rt=r.convert(Q.format,Q.colorSpace),ht=r.convert(Q.type),Et=v(Q.internalFormat,Rt,ht,Q.colorSpace),At=_e(C);Y&&Tt(C)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,At,Et,C.width,C.height):Tt(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,At,Et,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,Et,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ft(I,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,I),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let tt=i.get(C.depthTexture);tt.__renderTarget=C,(!tt.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),H(C.depthTexture,0);let st=tt.__webglTexture,Q=_e(C);if(C.depthTexture.format===Ws)Tt(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,st,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,st,0);else if(C.depthTexture.format===er)Tt(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,st,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function It(I){let C=i.get(I),Y=I.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==I.depthTexture){let tt=I.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),tt){let st=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,tt.removeEventListener("dispose",st)};tt.addEventListener("dispose",st),C.__depthDisposeCallback=st}C.__boundDepthTexture=tt}if(I.depthTexture&&!C.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");let tt=I.texture.mipmaps;tt&&tt.length>0?ft(C.__webglFramebuffer[0],I):ft(C.__webglFramebuffer,I)}else if(Y){C.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[tt]),C.__webglDepthbuffer[tt]===void 0)C.__webglDepthbuffer[tt]=n.createRenderbuffer(),mt(C.__webglDepthbuffer[tt],I,!1);else{let st=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=C.__webglDepthbuffer[tt];n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,Q)}}else{let tt=I.texture.mipmaps;if(tt&&tt.length>0?e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),mt(C.__webglDepthbuffer,I,!1);else{let st=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,Q)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function le(I,C,Y){let tt=i.get(I);C!==void 0&&it(tt.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&It(I)}function F(I){let C=I.texture,Y=i.get(I),tt=i.get(C);I.addEventListener("dispose",T);let st=I.textures,Q=I.isWebGLCubeRenderTarget===!0,Rt=st.length>1;if(Rt||(tt.__webglTexture===void 0&&(tt.__webglTexture=n.createTexture()),tt.__version=C.version,o.memory.textures++),Q){Y.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(C.mipmaps&&C.mipmaps.length>0){Y.__webglFramebuffer[ht]=[];for(let Et=0;Et<C.mipmaps.length;Et++)Y.__webglFramebuffer[ht][Et]=n.createFramebuffer()}else Y.__webglFramebuffer[ht]=n.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){Y.__webglFramebuffer=[];for(let ht=0;ht<C.mipmaps.length;ht++)Y.__webglFramebuffer[ht]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(Rt)for(let ht=0,Et=st.length;ht<Et;ht++){let At=i.get(st[ht]);At.__webglTexture===void 0&&(At.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&Tt(I)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let ht=0;ht<st.length;ht++){let Et=st[ht];Y.__webglColorRenderbuffer[ht]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[ht]);let At=r.convert(Et.format,Et.colorSpace),ct=r.convert(Et.type),vt=v(Et.internalFormat,At,ct,Et.colorSpace,I.isXRRenderTarget===!0),Nt=_e(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,Nt,vt,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,Y.__webglColorRenderbuffer[ht])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),mt(Y.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Q){e.bindTexture(n.TEXTURE_CUBE_MAP,tt.__webglTexture),j(n.TEXTURE_CUBE_MAP,C);for(let ht=0;ht<6;ht++)if(C.mipmaps&&C.mipmaps.length>0)for(let Et=0;Et<C.mipmaps.length;Et++)it(Y.__webglFramebuffer[ht][Et],I,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Et);else it(Y.__webglFramebuffer[ht],I,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);m(C)&&g(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let ht=0,Et=st.length;ht<Et;ht++){let At=st[ht],ct=i.get(At),vt=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(vt=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(vt,ct.__webglTexture),j(vt,At),it(Y.__webglFramebuffer,I,At,n.COLOR_ATTACHMENT0+ht,vt,0),m(At)&&g(vt)}e.unbindTexture()}else{let ht=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ht=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ht,tt.__webglTexture),j(ht,C),C.mipmaps&&C.mipmaps.length>0)for(let Et=0;Et<C.mipmaps.length;Et++)it(Y.__webglFramebuffer[Et],I,C,n.COLOR_ATTACHMENT0,ht,Et);else it(Y.__webglFramebuffer,I,C,n.COLOR_ATTACHMENT0,ht,0);m(C)&&g(ht),e.unbindTexture()}I.depthBuffer&&It(I)}function ve(I){let C=I.textures;for(let Y=0,tt=C.length;Y<tt;Y++){let st=C[Y];if(m(st)){let Q=M(I),Rt=i.get(st).__webglTexture;e.bindTexture(Q,Rt),g(Q),e.unbindTexture()}}}let kt=[],Ot=[];function wt(I){if(I.samples>0){if(Tt(I)===!1){let C=I.textures,Y=I.width,tt=I.height,st=n.COLOR_BUFFER_BIT,Q=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Rt=i.get(I),ht=C.length>1;if(ht)for(let At=0;At<C.length;At++)e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer);let Et=I.texture.mipmaps;Et&&Et.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let At=0;At<C.length;At++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(st|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(st|=n.STENCIL_BUFFER_BIT)),ht){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Rt.__webglColorRenderbuffer[At]);let ct=i.get(C[At]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ct,0)}n.blitFramebuffer(0,0,Y,tt,0,0,Y,tt,st,n.NEAREST),l===!0&&(kt.length=0,Ot.length=0,kt.push(n.COLOR_ATTACHMENT0+At),I.depthBuffer&&I.resolveDepthBuffer===!1&&(kt.push(Q),Ot.push(Q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ot)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,kt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ht)for(let At=0;At<C.length;At++){e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.RENDERBUFFER,Rt.__webglColorRenderbuffer[At]);let ct=i.get(C[At]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.TEXTURE_2D,ct,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let C=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function _e(I){return Math.min(s.maxSamples,I.samples)}function Tt(I){let C=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Gt(I){let C=o.render.frame;h.get(I)!==C&&(h.set(I,C),I.update())}function ke(I,C){let Y=I.colorSpace,tt=I.format,st=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Y!==cs&&Y!==Ti&&(Kt.getTransfer(Y)===re?(tt!==Dn||st!==ai)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),C}function Ce(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=P,this.setTexture2D=H,this.setTexture2DArray=N,this.setTexture3D=Z,this.setTextureCube=L,this.rebindTextures=le,this.setupRenderTarget=F,this.updateRenderTargetMipmap=ve,this.updateMultisampleRenderTarget=wt,this.setupDepthRenderbuffer=It,this.setupFrameBufferTexture=it,this.useMultisampledRTT=Tt}function ux(n,t){function e(i,s=Ti){let r,o=Kt.getTransfer(s);if(i===ai)return n.UNSIGNED_BYTE;if(i===Za)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ja)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ah)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ch)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===rh)return n.BYTE;if(i===oh)return n.SHORT;if(i===js)return n.UNSIGNED_SHORT;if(i===Ya)return n.INT;if(i===Wi)return n.UNSIGNED_INT;if(i===Jn)return n.FLOAT;if(i===Qs)return n.HALF_FLOAT;if(i===lh)return n.ALPHA;if(i===hh)return n.RGB;if(i===Dn)return n.RGBA;if(i===Ws)return n.DEPTH_COMPONENT;if(i===er)return n.DEPTH_STENCIL;if(i===nr)return n.RED;if(i===$a)return n.RED_INTEGER;if(i===uh)return n.RG;if(i===Ka)return n.RG_INTEGER;if(i===ja)return n.RGBA_INTEGER;if(i===ho||i===uo||i===fo||i===po)if(o===re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ho)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ho)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===uo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===fo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===po)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Qa||i===tc||i===ec||i===nc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Qa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===tc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ec)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===nc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ic||i===sc||i===rc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ic||i===sc)return o===re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===rc)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===oc||i===ac||i===cc||i===lc||i===hc||i===uc||i===fc||i===dc||i===pc||i===mc||i===gc||i===xc||i===vc||i===_c)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===oc)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ac)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===cc)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===lc)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===hc)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===uc)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===fc)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===dc)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===pc)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===mc)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===gc)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===xc)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===vc)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===_c)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===yc||i===Mc||i===Sc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===yc)return o===re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Mc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Sc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===bc||i===wc||i===Tc||i===Ec)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===bc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===wc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Tc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ec)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===tr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var fx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dx=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Lh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new jr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Mn({vertexShader:fx,fragmentShader:dx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new oe(new ro(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Uh=class extends Si{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null,x=typeof XRWebGLBinding<"u",m=new Lh,g={},M=e.getContextAttributes(),v=null,_=null,w=[],E=[],T=new qt,S=null,y=new qe;y.viewport=new ye;let b=new qe;b.viewport=new ye;let A=[y,b],P=new Na,D=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let X=w[W];return X===void 0&&(X=new Ys,w[W]=X),X.getTargetRaySpace()},this.getControllerGrip=function(W){let X=w[W];return X===void 0&&(X=new Ys,w[W]=X),X.getGripSpace()},this.getHand=function(W){let X=w[W];return X===void 0&&(X=new Ys,w[W]=X),X.getHandSpace()};function H(W){let X=E.indexOf(W.inputSource);if(X===-1)return;let it=w[X];it!==void 0&&(it.update(W.inputSource,W.frame,c||o),it.dispatchEvent({type:W.type,data:W.inputSource}))}function N(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",Z);for(let W=0;W<w.length;W++){let X=E[W];X!==null&&(E[W]=null,w[W].disconnect(X))}D=null,z=null,m.reset();for(let W in g)delete g[W];t.setRenderTarget(v),d=null,u=null,f=null,s=null,_=null,xt.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",N),s.addEventListener("inputsourceschange",Z),M.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(T),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let it=null,mt=null,ft=null;M.depth&&(ft=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=M.stencil?er:Ws,mt=M.stencil?tr:Wi);let It={colorFormat:e.RGBA8,depthFormat:ft,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(It),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new vn(u.textureWidth,u.textureHeight,{format:Dn,type:ai,depthTexture:new Kr(u.textureWidth,u.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let it={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,it),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new vn(d.framebufferWidth,d.framebufferHeight,{format:Dn,type:ai,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),xt.setContext(s),xt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z(W){for(let X=0;X<W.removed.length;X++){let it=W.removed[X],mt=E.indexOf(it);mt>=0&&(E[mt]=null,w[mt].disconnect(it))}for(let X=0;X<W.added.length;X++){let it=W.added[X],mt=E.indexOf(it);if(mt===-1){for(let It=0;It<w.length;It++)if(It>=E.length){E.push(it),mt=It;break}else if(E[It]===null){E[It]=it,mt=It;break}if(mt===-1)break}let ft=w[mt];ft&&ft.connect(it)}}let L=new O,q=new O;function V(W,X,it){L.setFromMatrixPosition(X.matrixWorld),q.setFromMatrixPosition(it.matrixWorld);let mt=L.distanceTo(q),ft=X.projectionMatrix.elements,It=it.projectionMatrix.elements,le=ft[14]/(ft[10]-1),F=ft[14]/(ft[10]+1),ve=(ft[9]+1)/ft[5],kt=(ft[9]-1)/ft[5],Ot=(ft[8]-1)/ft[0],wt=(It[8]+1)/It[0],_e=le*Ot,Tt=le*wt,Gt=mt/(-Ot+wt),ke=Gt*-Ot;if(X.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(ke),W.translateZ(Gt),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),ft[10]===-1)W.projectionMatrix.copy(X.projectionMatrix),W.projectionMatrixInverse.copy(X.projectionMatrixInverse);else{let Ce=le+Gt,I=F+Gt,C=_e-ke,Y=Tt+(mt-ke),tt=ve*F/I*Ce,st=kt*F/I*Ce;W.projectionMatrix.makePerspective(C,Y,tt,st,Ce,I),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function K(W,X){X===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(X.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let X=W.near,it=W.far;m.texture!==null&&(m.depthNear>0&&(X=m.depthNear),m.depthFar>0&&(it=m.depthFar)),P.near=b.near=y.near=X,P.far=b.far=y.far=it,(D!==P.near||z!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),D=P.near,z=P.far),P.layers.mask=W.layers.mask|6,y.layers.mask=P.layers.mask&3,b.layers.mask=P.layers.mask&5;let mt=W.parent,ft=P.cameras;K(P,mt);for(let It=0;It<ft.length;It++)K(ft[It],mt);ft.length===2?V(P,y,b):P.projectionMatrix.copy(y.projectionMatrix),j(W,P,mt)};function j(W,X,it){it===null?W.matrix.copy(X.matrixWorld):(W.matrix.copy(it.matrixWorld),W.matrix.invert(),W.matrix.multiply(X.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(X.projectionMatrix),W.projectionMatrixInverse.copy(X.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=ga*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(W){l=W,u!==null&&(u.fixedFoveation=W),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=W)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(W){return g[W]};let rt=null;function Mt(W,X){if(h=X.getViewerPose(c||o),p=X,h!==null){let it=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let mt=!1;it.length!==P.cameras.length&&(P.cameras.length=0,mt=!0);for(let F=0;F<it.length;F++){let ve=it[F],kt=null;if(d!==null)kt=d.getViewport(ve);else{let wt=f.getViewSubImage(u,ve);kt=wt.viewport,F===0&&(t.setRenderTargetTextures(_,wt.colorTexture,wt.depthStencilTexture),t.setRenderTarget(_))}let Ot=A[F];Ot===void 0&&(Ot=new qe,Ot.layers.enable(F),Ot.viewport=new ye,A[F]=Ot),Ot.matrix.fromArray(ve.transform.matrix),Ot.matrix.decompose(Ot.position,Ot.quaternion,Ot.scale),Ot.projectionMatrix.fromArray(ve.projectionMatrix),Ot.projectionMatrixInverse.copy(Ot.projectionMatrix).invert(),Ot.viewport.set(kt.x,kt.y,kt.width,kt.height),F===0&&(P.matrix.copy(Ot.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),mt===!0&&P.cameras.push(Ot)}let ft=s.enabledFeatures;if(ft&&ft.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let F=f.getDepthInformation(it[0]);F&&F.isValid&&F.texture&&m.init(F,s.renderState)}if(ft&&ft.includes("camera-access")&&x){t.state.unbindTexture(),f=i.getBinding();for(let F=0;F<it.length;F++){let ve=it[F].camera;if(ve){let kt=g[ve];kt||(kt=new jr,g[ve]=kt);let Ot=f.getCameraImage(ve);kt.sourceTexture=Ot}}}}for(let it=0;it<w.length;it++){let mt=E[it],ft=w[it];mt!==null&&ft!==void 0&&ft.update(mt,X,c||o)}rt&&rt(W,X),X.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:X}),p=null}let xt=new pd;xt.setAnimationLoop(Mt),this.setAnimationLoop=function(W){rt=W},this.dispose=function(){}}},vs=new _n,px=new Qt;function mx(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,gh(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,M,v,_){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(m,g):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&d(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,M,v):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Ze&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Ze&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let M=t.get(g),v=M.envMap,_=M.envMapRotation;v&&(m.envMap.value=v,vs.copy(_),vs.x*=-1,vs.y*=-1,vs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(vs.y*=-1,vs.z*=-1),m.envMapRotation.value.setFromMatrix4(px.makeRotationFromEuler(vs)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,M,v){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*M,m.scale.value=v*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,M){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ze&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let M=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function gx(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,v){let _=v.program;i.uniformBlockBinding(M,_)}function c(M,v){let _=s[M.id];_===void 0&&(p(M),_=h(M),s[M.id]=_,M.addEventListener("dispose",m));let w=v.program;i.updateUBOMapping(M,w);let E=t.render.frame;r[M.id]!==E&&(u(M),r[M.id]=E)}function h(M){let v=f();M.__bindingPointIndex=v;let _=n.createBuffer(),w=M.__size,E=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,w,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,_),_}function f(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){let v=s[M.id],_=M.uniforms,w=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let E=0,T=_.length;E<T;E++){let S=Array.isArray(_[E])?_[E]:[_[E]];for(let y=0,b=S.length;y<b;y++){let A=S[y];if(d(A,E,y,w)===!0){let P=A.__offset,D=Array.isArray(A.value)?A.value:[A.value],z=0;for(let H=0;H<D.length;H++){let N=D[H],Z=x(N);typeof N=="number"||typeof N=="boolean"?(A.__data[0]=N,n.bufferSubData(n.UNIFORM_BUFFER,P+z,A.__data)):N.isMatrix3?(A.__data[0]=N.elements[0],A.__data[1]=N.elements[1],A.__data[2]=N.elements[2],A.__data[3]=0,A.__data[4]=N.elements[3],A.__data[5]=N.elements[4],A.__data[6]=N.elements[5],A.__data[7]=0,A.__data[8]=N.elements[6],A.__data[9]=N.elements[7],A.__data[10]=N.elements[8],A.__data[11]=0):(N.toArray(A.__data,z),z+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,P,A.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(M,v,_,w){let E=M.value,T=v+"_"+_;if(w[T]===void 0)return typeof E=="number"||typeof E=="boolean"?w[T]=E:w[T]=E.clone(),!0;{let S=w[T];if(typeof E=="number"||typeof E=="boolean"){if(S!==E)return w[T]=E,!0}else if(S.equals(E)===!1)return S.copy(E),!0}return!1}function p(M){let v=M.uniforms,_=0,w=16;for(let T=0,S=v.length;T<S;T++){let y=Array.isArray(v[T])?v[T]:[v[T]];for(let b=0,A=y.length;b<A;b++){let P=y[b],D=Array.isArray(P.value)?P.value:[P.value];for(let z=0,H=D.length;z<H;z++){let N=D[z],Z=x(N),L=_%w,q=L%Z.boundary,V=L+q;_+=q,V!==0&&w-V<Z.storage&&(_+=w-V),P.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=_,_+=Z.storage}}}let E=_%w;return E>0&&(_+=w-E),M.__size=_,M.__cache={},this}function x(M){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function m(M){let v=M.target;v.removeEventListener("dispose",m);let _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function g(){for(let M in s)n.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:c,dispose:g}}var Ic=class{constructor(t={}){let{canvas:e=Nf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let p=new Uint32Array(4),x=new Int32Array(4),m=null,g=null,M=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,w=!1;this._outputColorSpace=xn;let E=0,T=0,S=null,y=-1,b=null,A=new ye,P=new ye,D=null,z=new Yt(0),H=0,N=e.width,Z=e.height,L=1,q=null,V=null,K=new ye(0,0,N,Z),j=new ye(0,0,N,Z),rt=!1,Mt=new hs,xt=!1,W=!1,X=new Qt,it=new O,mt=new ye,ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},It=!1;function le(){return S===null?L:1}let F=i;function ve(R,k){return e.getContext(R,k)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",ut,!1),e.addEventListener("webglcontextrestored",yt,!1),e.addEventListener("webglcontextcreationerror",ot,!1),F===null){let k="webgl2";if(F=ve(k,R),F===null)throw ve(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let kt,Ot,wt,_e,Tt,Gt,ke,Ce,I,C,Y,tt,st,Q,Rt,ht,Et,At,ct,vt,Nt,Ct,pt,Ht;function B(){kt=new Ug(F),kt.init(),Ct=new ux(F,kt),Ot=new Ag(F,kt,t,Ct),wt=new lx(F,kt),Ot.reversedDepthBuffer&&u&&wt.buffers.depth.setReversed(!0),_e=new Og(F),Tt=new $2,Gt=new hx(F,kt,wt,Tt,Ot,Ct,_e),ke=new Rg(_),Ce=new Lg(_),I=new Gm(F),pt=new Tg(F,I),C=new Fg(F,I,_e,pt),Y=new zg(F,C,I,_e),ct=new Bg(F,Ot,Gt),ht=new Cg(Tt),tt=new J2(_,ke,Ce,kt,Ot,pt,ht),st=new mx(_,Tt),Q=new j2,Rt=new sx(kt),At=new wg(_,ke,Ce,wt,Y,d,l),Et=new ax(_,Y,Ot),Ht=new gx(F,_e,Ot,wt),vt=new Eg(F,kt,_e),Nt=new Ng(F,kt,_e),_e.programs=tt.programs,_.capabilities=Ot,_.extensions=kt,_.properties=Tt,_.renderLists=Q,_.shadowMap=Et,_.state=wt,_.info=_e}B();let lt=new Uh(_,F);this.xr=lt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let R=kt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=kt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(R){R!==void 0&&(L=R,this.setSize(N,Z,!1))},this.getSize=function(R){return R.set(N,Z)},this.setSize=function(R,k,J=!0){if(lt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=R,Z=k,e.width=Math.floor(R*L),e.height=Math.floor(k*L),J===!0&&(e.style.width=R+"px",e.style.height=k+"px"),this.setViewport(0,0,R,k)},this.getDrawingBufferSize=function(R){return R.set(N*L,Z*L).floor()},this.setDrawingBufferSize=function(R,k,J){N=R,Z=k,L=J,e.width=Math.floor(R*J),e.height=Math.floor(k*J),this.setViewport(0,0,R,k)},this.getCurrentViewport=function(R){return R.copy(A)},this.getViewport=function(R){return R.copy(K)},this.setViewport=function(R,k,J,$){R.isVector4?K.set(R.x,R.y,R.z,R.w):K.set(R,k,J,$),wt.viewport(A.copy(K).multiplyScalar(L).round())},this.getScissor=function(R){return R.copy(j)},this.setScissor=function(R,k,J,$){R.isVector4?j.set(R.x,R.y,R.z,R.w):j.set(R,k,J,$),wt.scissor(P.copy(j).multiplyScalar(L).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(R){wt.setScissorTest(rt=R)},this.setOpaqueSort=function(R){q=R},this.setTransparentSort=function(R){V=R},this.getClearColor=function(R){return R.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor(...arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha(...arguments)},this.clear=function(R=!0,k=!0,J=!0){let $=0;if(R){let G=!1;if(S!==null){let at=S.texture.format;G=at===ja||at===Ka||at===$a}if(G){let at=S.texture.type,gt=at===ai||at===Wi||at===js||at===tr||at===Za||at===Ja,St=At.getClearColor(),_t=At.getClearAlpha(),Ft=St.r,Bt=St.g,Dt=St.b;gt?(p[0]=Ft,p[1]=Bt,p[2]=Dt,p[3]=_t,F.clearBufferuiv(F.COLOR,0,p)):(x[0]=Ft,x[1]=Bt,x[2]=Dt,x[3]=_t,F.clearBufferiv(F.COLOR,0,x))}else $|=F.COLOR_BUFFER_BIT}k&&($|=F.DEPTH_BUFFER_BIT),J&&($|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ut,!1),e.removeEventListener("webglcontextrestored",yt,!1),e.removeEventListener("webglcontextcreationerror",ot,!1),At.dispose(),Q.dispose(),Rt.dispose(),Tt.dispose(),ke.dispose(),Ce.dispose(),Y.dispose(),pt.dispose(),Ht.dispose(),tt.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",ii),lt.removeEventListener("sessionend",pu),Qi.stop()};function ut(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function yt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let R=_e.autoReset,k=Et.enabled,J=Et.autoUpdate,$=Et.needsUpdate,G=Et.type;B(),_e.autoReset=R,Et.enabled=k,Et.autoUpdate=J,Et.needsUpdate=$,Et.type=G}function ot(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function et(R){let k=R.target;k.removeEventListener("dispose",et),bt(k)}function bt(R){zt(R),Tt.remove(R)}function zt(R){let k=Tt.get(R).programs;k!==void 0&&(k.forEach(function(J){tt.releaseProgram(J)}),R.isShaderMaterial&&tt.releaseShaderCache(R))}this.renderBufferDirect=function(R,k,J,$,G,at){k===null&&(k=ft);let gt=G.isMesh&&G.matrixWorld.determinant()<0,St=kp(R,k,J,$,G);wt.setMaterial($,gt);let _t=J.index,Ft=1;if($.wireframe===!0){if(_t=C.getWireframeAttribute(J),_t===void 0)return;Ft=2}let Bt=J.drawRange,Dt=J.attributes.position,Zt=Bt.start*Ft,ae=(Bt.start+Bt.count)*Ft;at!==null&&(Zt=Math.max(Zt,at.start*Ft),ae=Math.min(ae,(at.start+at.count)*Ft)),_t!==null?(Zt=Math.max(Zt,0),ae=Math.min(ae,_t.count)):Dt!=null&&(Zt=Math.max(Zt,0),ae=Math.min(ae,Dt.count));let Ee=ae-Zt;if(Ee<0||Ee===1/0)return;pt.setup(G,$,St,J,_t);let ge,he=vt;if(_t!==null&&(ge=I.get(_t),he=Nt,he.setIndex(ge)),G.isMesh)$.wireframe===!0?(wt.setLineWidth($.wireframeLinewidth*le()),he.setMode(F.LINES)):he.setMode(F.TRIANGLES);else if(G.isLine){let Ut=$.linewidth;Ut===void 0&&(Ut=1),wt.setLineWidth(Ut*le()),G.isLineSegments?he.setMode(F.LINES):G.isLineLoop?he.setMode(F.LINE_LOOP):he.setMode(F.LINE_STRIP)}else G.isPoints?he.setMode(F.POINTS):G.isSprite&&he.setMode(F.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)qs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),he.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(kt.get("WEBGL_multi_draw"))he.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Ut=G._multiDrawStarts,Me=G._multiDrawCounts,jt=G._multiDrawCount,dn=_t?I.get(_t).bytesPerElement:1,Cs=Tt.get($).currentProgram.getUniforms();for(let pn=0;pn<jt;pn++)Cs.setValue(F,"_gl_DrawID",pn),he.render(Ut[pn]/dn,Me[pn])}else if(G.isInstancedMesh)he.renderInstances(Zt,Ee,G.count);else if(J.isInstancedBufferGeometry){let Ut=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Me=Math.min(J.instanceCount,Ut);he.renderInstances(Zt,Ee,Me)}else he.render(Zt,Ee)};function de(R,k,J){R.transparent===!0&&R.side===Ue&&R.forceSinglePass===!1?(R.side=Ze,R.needsUpdate=!0,zo(R,k,J),R.side=Mi,R.needsUpdate=!0,zo(R,k,J),R.side=Ue):zo(R,k,J)}this.compile=function(R,k,J=null){J===null&&(J=R),g=Rt.get(J),g.init(k),v.push(g),J.traverseVisible(function(G){G.isLight&&G.layers.test(k.layers)&&(g.pushLight(G),G.castShadow&&g.pushShadow(G))}),R!==J&&R.traverseVisible(function(G){G.isLight&&G.layers.test(k.layers)&&(g.pushLight(G),G.castShadow&&g.pushShadow(G))}),g.setupLights();let $=new Set;return R.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let at=G.material;if(at)if(Array.isArray(at))for(let gt=0;gt<at.length;gt++){let St=at[gt];de(St,J,G),$.add(St)}else de(at,J,G),$.add(at)}),g=v.pop(),$},this.compileAsync=function(R,k,J=null){let $=this.compile(R,k,J);return new Promise(G=>{function at(){if($.forEach(function(gt){Tt.get(gt).currentProgram.isReady()&&$.delete(gt)}),$.size===0){G(R);return}setTimeout(at,10)}kt.get("KHR_parallel_shader_compile")!==null?at():setTimeout(at,10)})};let ie=null;function pi(R){ie&&ie(R)}function ii(){Qi.stop()}function pu(){Qi.start()}let Qi=new pd;Qi.setAnimationLoop(pi),typeof self<"u"&&Qi.setContext(self),this.setAnimationLoop=function(R){ie=R,lt.setAnimationLoop(R),R===null?Qi.stop():Qi.start()},lt.addEventListener("sessionstart",ii),lt.addEventListener("sessionend",pu),this.render=function(R,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(k),k=lt.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,k,S),g=Rt.get(R,v.length),g.init(k),v.push(g),X.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),Mt.setFromProjectionMatrix(X,qn,k.reversedDepth),W=this.localClippingEnabled,xt=ht.init(this.clippingPlanes,W),m=Q.get(R,M.length),m.init(),M.push(m),lt.enabled===!0&&lt.isPresenting===!0){let at=_.xr.getDepthSensingMesh();at!==null&&pl(at,k,-1/0,_.sortObjects)}pl(R,k,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(q,V),It=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,It&&At.addToRenderList(m,R),this.info.render.frame++,xt===!0&&ht.beginShadows();let J=g.state.shadowsArray;Et.render(J,R,k),xt===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=m.opaque,G=m.transmissive;if(g.setupLights(),k.isArrayCamera){let at=k.cameras;if(G.length>0)for(let gt=0,St=at.length;gt<St;gt++){let _t=at[gt];gu($,G,R,_t)}It&&At.render(R);for(let gt=0,St=at.length;gt<St;gt++){let _t=at[gt];mu(m,R,_t,_t.viewport)}}else G.length>0&&gu($,G,R,k),It&&At.render(R),mu(m,R,k);S!==null&&T===0&&(Gt.updateMultisampleRenderTarget(S),Gt.updateRenderTargetMipmap(S)),R.isScene===!0&&R.onAfterRender(_,R,k),pt.resetDefaultState(),y=-1,b=null,v.pop(),v.length>0?(g=v[v.length-1],xt===!0&&ht.setGlobalState(_.clippingPlanes,g.state.camera)):g=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function pl(R,k,J,$){if(R.visible===!1)return;if(R.layers.test(k.layers)){if(R.isGroup)J=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(k);else if(R.isLight)g.pushLight(R),R.castShadow&&g.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Mt.intersectsSprite(R)){$&&mt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(X);let gt=Y.update(R),St=R.material;St.visible&&m.push(R,gt,St,J,mt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Mt.intersectsObject(R))){let gt=Y.update(R),St=R.material;if($&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),mt.copy(R.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),mt.copy(gt.boundingSphere.center)),mt.applyMatrix4(R.matrixWorld).applyMatrix4(X)),Array.isArray(St)){let _t=gt.groups;for(let Ft=0,Bt=_t.length;Ft<Bt;Ft++){let Dt=_t[Ft],Zt=St[Dt.materialIndex];Zt&&Zt.visible&&m.push(R,gt,Zt,J,mt.z,Dt)}}else St.visible&&m.push(R,gt,St,J,mt.z,null)}}let at=R.children;for(let gt=0,St=at.length;gt<St;gt++)pl(at[gt],k,J,$)}function mu(R,k,J,$){let G=R.opaque,at=R.transmissive,gt=R.transparent;g.setupLightsView(J),xt===!0&&ht.setGlobalState(_.clippingPlanes,J),$&&wt.viewport(A.copy($)),G.length>0&&Bo(G,k,J),at.length>0&&Bo(at,k,J),gt.length>0&&Bo(gt,k,J),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function gu(R,k,J,$){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[$.id]===void 0&&(g.state.transmissionRenderTarget[$.id]=new vn(1,1,{generateMipmaps:!0,type:kt.has("EXT_color_buffer_half_float")||kt.has("EXT_color_buffer_float")?Qs:ai,minFilter:Gi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Kt.workingColorSpace}));let at=g.state.transmissionRenderTarget[$.id],gt=$.viewport||A;at.setSize(gt.z*_.transmissionResolutionScale,gt.w*_.transmissionResolutionScale);let St=_.getRenderTarget(),_t=_.getActiveCubeFace(),Ft=_.getActiveMipmapLevel();_.setRenderTarget(at),_.getClearColor(z),H=_.getClearAlpha(),H<1&&_.setClearColor(16777215,.5),_.clear(),It&&At.render(J);let Bt=_.toneMapping;_.toneMapping=wi;let Dt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),g.setupLightsView($),xt===!0&&ht.setGlobalState(_.clippingPlanes,$),Bo(R,J,$),Gt.updateMultisampleRenderTarget(at),Gt.updateRenderTargetMipmap(at),kt.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let ae=0,Ee=k.length;ae<Ee;ae++){let ge=k[ae],he=ge.object,Ut=ge.geometry,Me=ge.material,jt=ge.group;if(Me.side===Ue&&he.layers.test($.layers)){let dn=Me.side;Me.side=Ze,Me.needsUpdate=!0,xu(he,J,$,Ut,Me,jt),Me.side=dn,Me.needsUpdate=!0,Zt=!0}}Zt===!0&&(Gt.updateMultisampleRenderTarget(at),Gt.updateRenderTargetMipmap(at))}_.setRenderTarget(St,_t,Ft),_.setClearColor(z,H),Dt!==void 0&&($.viewport=Dt),_.toneMapping=Bt}function Bo(R,k,J){let $=k.isScene===!0?k.overrideMaterial:null;for(let G=0,at=R.length;G<at;G++){let gt=R[G],St=gt.object,_t=gt.geometry,Ft=gt.group,Bt=gt.material;Bt.allowOverride===!0&&$!==null&&(Bt=$),St.layers.test(J.layers)&&xu(St,k,J,_t,Bt,Ft)}}function xu(R,k,J,$,G,at){R.onBeforeRender(_,k,J,$,G,at),R.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),G.onBeforeRender(_,k,J,$,R,at),G.transparent===!0&&G.side===Ue&&G.forceSinglePass===!1?(G.side=Ze,G.needsUpdate=!0,_.renderBufferDirect(J,k,$,G,R,at),G.side=Mi,G.needsUpdate=!0,_.renderBufferDirect(J,k,$,G,R,at),G.side=Ue):_.renderBufferDirect(J,k,$,G,R,at),R.onAfterRender(_,k,J,$,G,at)}function zo(R,k,J){k.isScene!==!0&&(k=ft);let $=Tt.get(R),G=g.state.lights,at=g.state.shadowsArray,gt=G.state.version,St=tt.getParameters(R,G.state,at,k,J),_t=tt.getProgramCacheKey(St),Ft=$.programs;$.environment=R.isMeshStandardMaterial?k.environment:null,$.fog=k.fog,$.envMap=(R.isMeshStandardMaterial?Ce:ke).get(R.envMap||$.environment),$.envMapRotation=$.environment!==null&&R.envMap===null?k.environmentRotation:R.envMapRotation,Ft===void 0&&(R.addEventListener("dispose",et),Ft=new Map,$.programs=Ft);let Bt=Ft.get(_t);if(Bt!==void 0){if($.currentProgram===Bt&&$.lightsStateVersion===gt)return _u(R,St),Bt}else St.uniforms=tt.getUniforms(R),R.onBeforeCompile(St,_),Bt=tt.acquireProgram(St,_t),Ft.set(_t,Bt),$.uniforms=St.uniforms;let Dt=$.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Dt.clippingPlanes=ht.uniform),_u(R,St),$.needsLights=Hp(R),$.lightsStateVersion=gt,$.needsLights&&(Dt.ambientLightColor.value=G.state.ambient,Dt.lightProbe.value=G.state.probe,Dt.directionalLights.value=G.state.directional,Dt.directionalLightShadows.value=G.state.directionalShadow,Dt.spotLights.value=G.state.spot,Dt.spotLightShadows.value=G.state.spotShadow,Dt.rectAreaLights.value=G.state.rectArea,Dt.ltc_1.value=G.state.rectAreaLTC1,Dt.ltc_2.value=G.state.rectAreaLTC2,Dt.pointLights.value=G.state.point,Dt.pointLightShadows.value=G.state.pointShadow,Dt.hemisphereLights.value=G.state.hemi,Dt.directionalShadowMap.value=G.state.directionalShadowMap,Dt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Dt.spotShadowMap.value=G.state.spotShadowMap,Dt.spotLightMatrix.value=G.state.spotLightMatrix,Dt.spotLightMap.value=G.state.spotLightMap,Dt.pointShadowMap.value=G.state.pointShadowMap,Dt.pointShadowMatrix.value=G.state.pointShadowMatrix),$.currentProgram=Bt,$.uniformsList=null,Bt}function vu(R){if(R.uniformsList===null){let k=R.currentProgram.getUniforms();R.uniformsList=rr.seqWithValue(k.seq,R.uniforms)}return R.uniformsList}function _u(R,k){let J=Tt.get(R);J.outputColorSpace=k.outputColorSpace,J.batching=k.batching,J.batchingColor=k.batchingColor,J.instancing=k.instancing,J.instancingColor=k.instancingColor,J.instancingMorph=k.instancingMorph,J.skinning=k.skinning,J.morphTargets=k.morphTargets,J.morphNormals=k.morphNormals,J.morphColors=k.morphColors,J.morphTargetsCount=k.morphTargetsCount,J.numClippingPlanes=k.numClippingPlanes,J.numIntersection=k.numClipIntersection,J.vertexAlphas=k.vertexAlphas,J.vertexTangents=k.vertexTangents,J.toneMapping=k.toneMapping}function kp(R,k,J,$,G){k.isScene!==!0&&(k=ft),Gt.resetTextureUnits();let at=k.fog,gt=$.isMeshStandardMaterial?k.environment:null,St=S===null?_.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:cs,_t=($.isMeshStandardMaterial?Ce:ke).get($.envMap||gt),Ft=$.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Bt=!!J.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Dt=!!J.morphAttributes.position,Zt=!!J.morphAttributes.normal,ae=!!J.morphAttributes.color,Ee=wi;$.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(Ee=_.toneMapping);let ge=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,he=ge!==void 0?ge.length:0,Ut=Tt.get($),Me=g.state.lights;if(xt===!0&&(W===!0||R!==b)){let tn=R===b&&$.id===y;ht.setState($,R,tn)}let jt=!1;$.version===Ut.__version?(Ut.needsLights&&Ut.lightsStateVersion!==Me.state.version||Ut.outputColorSpace!==St||G.isBatchedMesh&&Ut.batching===!1||!G.isBatchedMesh&&Ut.batching===!0||G.isBatchedMesh&&Ut.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Ut.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Ut.instancing===!1||!G.isInstancedMesh&&Ut.instancing===!0||G.isSkinnedMesh&&Ut.skinning===!1||!G.isSkinnedMesh&&Ut.skinning===!0||G.isInstancedMesh&&Ut.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ut.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ut.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ut.instancingMorph===!1&&G.morphTexture!==null||Ut.envMap!==_t||$.fog===!0&&Ut.fog!==at||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==ht.numPlanes||Ut.numIntersection!==ht.numIntersection)||Ut.vertexAlphas!==Ft||Ut.vertexTangents!==Bt||Ut.morphTargets!==Dt||Ut.morphNormals!==Zt||Ut.morphColors!==ae||Ut.toneMapping!==Ee||Ut.morphTargetsCount!==he)&&(jt=!0):(jt=!0,Ut.__version=$.version);let dn=Ut.currentProgram;jt===!0&&(dn=zo($,k,G));let Cs=!1,pn=!1,Cr=!1,Se=dn.getUniforms(),An=Ut.uniforms;if(wt.useProgram(dn.program)&&(Cs=!0,pn=!0,Cr=!0),$.id!==y&&(y=$.id,pn=!0),Cs||b!==R){wt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Se.setValue(F,"projectionMatrix",R.projectionMatrix),Se.setValue(F,"viewMatrix",R.matrixWorldInverse);let ln=Se.map.cameraPosition;ln!==void 0&&ln.setValue(F,it.setFromMatrixPosition(R.matrixWorld)),Ot.logarithmicDepthBuffer&&Se.setValue(F,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Se.setValue(F,"isOrthographic",R.isOrthographicCamera===!0),b!==R&&(b=R,pn=!0,Cr=!0)}if(G.isSkinnedMesh){Se.setOptional(F,G,"bindMatrix"),Se.setOptional(F,G,"bindMatrixInverse");let tn=G.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),Se.setValue(F,"boneTexture",tn.boneTexture,Gt))}G.isBatchedMesh&&(Se.setOptional(F,G,"batchingTexture"),Se.setValue(F,"batchingTexture",G._matricesTexture,Gt),Se.setOptional(F,G,"batchingIdTexture"),Se.setValue(F,"batchingIdTexture",G._indirectTexture,Gt),Se.setOptional(F,G,"batchingColorTexture"),G._colorsTexture!==null&&Se.setValue(F,"batchingColorTexture",G._colorsTexture,Gt));let Cn=J.morphAttributes;if((Cn.position!==void 0||Cn.normal!==void 0||Cn.color!==void 0)&&ct.update(G,J,dn),(pn||Ut.receiveShadow!==G.receiveShadow)&&(Ut.receiveShadow=G.receiveShadow,Se.setValue(F,"receiveShadow",G.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(An.envMap.value=_t,An.flipEnvMap.value=_t.isCubeTexture&&_t.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&k.environment!==null&&(An.envMapIntensity.value=k.environmentIntensity),pn&&(Se.setValue(F,"toneMappingExposure",_.toneMappingExposure),Ut.needsLights&&Vp(An,Cr),at&&$.fog===!0&&st.refreshFogUniforms(An,at),st.refreshMaterialUniforms(An,$,L,Z,g.state.transmissionRenderTarget[R.id]),rr.upload(F,vu(Ut),An,Gt)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(rr.upload(F,vu(Ut),An,Gt),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Se.setValue(F,"center",G.center),Se.setValue(F,"modelViewMatrix",G.modelViewMatrix),Se.setValue(F,"normalMatrix",G.normalMatrix),Se.setValue(F,"modelMatrix",G.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let tn=$.uniformsGroups;for(let ln=0,ml=tn.length;ln<ml;ln++){let ts=tn[ln];Ht.update(ts,dn),Ht.bind(ts,dn)}}return dn}function Vp(R,k){R.ambientLightColor.needsUpdate=k,R.lightProbe.needsUpdate=k,R.directionalLights.needsUpdate=k,R.directionalLightShadows.needsUpdate=k,R.pointLights.needsUpdate=k,R.pointLightShadows.needsUpdate=k,R.spotLights.needsUpdate=k,R.spotLightShadows.needsUpdate=k,R.rectAreaLights.needsUpdate=k,R.hemisphereLights.needsUpdate=k}function Hp(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(R,k,J){let $=Tt.get(R);$.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Tt.get(R.texture).__webglTexture=k,Tt.get(R.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:J,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,k){let J=Tt.get(R);J.__webglFramebuffer=k,J.__useDefaultFramebuffer=k===void 0};let Gp=F.createFramebuffer();this.setRenderTarget=function(R,k=0,J=0){S=R,E=k,T=J;let $=!0,G=null,at=!1,gt=!1;if(R){let _t=Tt.get(R);if(_t.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(F.FRAMEBUFFER,null),$=!1;else if(_t.__webglFramebuffer===void 0)Gt.setupRenderTarget(R);else if(_t.__hasExternalTextures)Gt.rebindTextures(R,Tt.get(R.texture).__webglTexture,Tt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Dt=R.depthTexture;if(_t.__boundDepthTexture!==Dt){if(Dt!==null&&Tt.has(Dt)&&(R.width!==Dt.image.width||R.height!==Dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(R)}}let Ft=R.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(gt=!0);let Bt=Tt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Bt[k])?G=Bt[k][J]:G=Bt[k],at=!0):R.samples>0&&Gt.useMultisampledRTT(R)===!1?G=Tt.get(R).__webglMultisampledFramebuffer:Array.isArray(Bt)?G=Bt[J]:G=Bt,A.copy(R.viewport),P.copy(R.scissor),D=R.scissorTest}else A.copy(K).multiplyScalar(L).floor(),P.copy(j).multiplyScalar(L).floor(),D=rt;if(J!==0&&(G=Gp),wt.bindFramebuffer(F.FRAMEBUFFER,G)&&$&&wt.drawBuffers(R,G),wt.viewport(A),wt.scissor(P),wt.setScissorTest(D),at){let _t=Tt.get(R.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+k,_t.__webglTexture,J)}else if(gt){let _t=k;for(let Ft=0;Ft<R.textures.length;Ft++){let Bt=Tt.get(R.textures[Ft]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Ft,Bt.__webglTexture,J,_t)}}else if(R!==null&&J!==0){let _t=Tt.get(R.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,_t.__webglTexture,J)}y=-1},this.readRenderTargetPixels=function(R,k,J,$,G,at,gt,St=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=Tt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&gt!==void 0&&(_t=_t[gt]),_t){wt.bindFramebuffer(F.FRAMEBUFFER,_t);try{let Ft=R.textures[St],Bt=Ft.format,Dt=Ft.type;if(!Ot.textureFormatReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ot.textureTypeReadable(Dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=R.width-$&&J>=0&&J<=R.height-G&&(R.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+St),F.readPixels(k,J,$,G,Ct.convert(Bt),Ct.convert(Dt),at))}finally{let Ft=S!==null?Tt.get(S).__webglFramebuffer:null;wt.bindFramebuffer(F.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(R,k,J,$,G,at,gt,St=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=Tt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&gt!==void 0&&(_t=_t[gt]),_t)if(k>=0&&k<=R.width-$&&J>=0&&J<=R.height-G){wt.bindFramebuffer(F.FRAMEBUFFER,_t);let Ft=R.textures[St],Bt=Ft.format,Dt=Ft.type;if(!Ot.textureFormatReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ot.textureTypeReadable(Dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Zt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Zt),F.bufferData(F.PIXEL_PACK_BUFFER,at.byteLength,F.STREAM_READ),R.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+St),F.readPixels(k,J,$,G,Ct.convert(Bt),Ct.convert(Dt),0);let ae=S!==null?Tt.get(S).__webglFramebuffer:null;wt.bindFramebuffer(F.FRAMEBUFFER,ae);let Ee=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Of(F,Ee,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Zt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,at),F.deleteBuffer(Zt),F.deleteSync(Ee),at}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,k=null,J=0){let $=Math.pow(2,-J),G=Math.floor(R.image.width*$),at=Math.floor(R.image.height*$),gt=k!==null?k.x:0,St=k!==null?k.y:0;Gt.setTexture2D(R,0),F.copyTexSubImage2D(F.TEXTURE_2D,J,0,0,gt,St,G,at),wt.unbindTexture()};let Wp=F.createFramebuffer(),qp=F.createFramebuffer();this.copyTextureToTexture=function(R,k,J=null,$=null,G=0,at=null){at===null&&(G!==0?(qs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),at=G,G=0):at=0);let gt,St,_t,Ft,Bt,Dt,Zt,ae,Ee,ge=R.isCompressedTexture?R.mipmaps[at]:R.image;if(J!==null)gt=J.max.x-J.min.x,St=J.max.y-J.min.y,_t=J.isBox3?J.max.z-J.min.z:1,Ft=J.min.x,Bt=J.min.y,Dt=J.isBox3?J.min.z:0;else{let Cn=Math.pow(2,-G);gt=Math.floor(ge.width*Cn),St=Math.floor(ge.height*Cn),R.isDataArrayTexture?_t=ge.depth:R.isData3DTexture?_t=Math.floor(ge.depth*Cn):_t=1,Ft=0,Bt=0,Dt=0}$!==null?(Zt=$.x,ae=$.y,Ee=$.z):(Zt=0,ae=0,Ee=0);let he=Ct.convert(k.format),Ut=Ct.convert(k.type),Me;k.isData3DTexture?(Gt.setTexture3D(k,0),Me=F.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Gt.setTexture2DArray(k,0),Me=F.TEXTURE_2D_ARRAY):(Gt.setTexture2D(k,0),Me=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,k.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,k.unpackAlignment);let jt=F.getParameter(F.UNPACK_ROW_LENGTH),dn=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Cs=F.getParameter(F.UNPACK_SKIP_PIXELS),pn=F.getParameter(F.UNPACK_SKIP_ROWS),Cr=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,ge.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ge.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Ft),F.pixelStorei(F.UNPACK_SKIP_ROWS,Bt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Dt);let Se=R.isDataArrayTexture||R.isData3DTexture,An=k.isDataArrayTexture||k.isData3DTexture;if(R.isDepthTexture){let Cn=Tt.get(R),tn=Tt.get(k),ln=Tt.get(Cn.__renderTarget),ml=Tt.get(tn.__renderTarget);wt.bindFramebuffer(F.READ_FRAMEBUFFER,ln.__webglFramebuffer),wt.bindFramebuffer(F.DRAW_FRAMEBUFFER,ml.__webglFramebuffer);for(let ts=0;ts<_t;ts++)Se&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Tt.get(R).__webglTexture,G,Dt+ts),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Tt.get(k).__webglTexture,at,Ee+ts)),F.blitFramebuffer(Ft,Bt,gt,St,Zt,ae,gt,St,F.DEPTH_BUFFER_BIT,F.NEAREST);wt.bindFramebuffer(F.READ_FRAMEBUFFER,null),wt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(G!==0||R.isRenderTargetTexture||Tt.has(R)){let Cn=Tt.get(R),tn=Tt.get(k);wt.bindFramebuffer(F.READ_FRAMEBUFFER,Wp),wt.bindFramebuffer(F.DRAW_FRAMEBUFFER,qp);for(let ln=0;ln<_t;ln++)Se?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Cn.__webglTexture,G,Dt+ln):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Cn.__webglTexture,G),An?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,tn.__webglTexture,at,Ee+ln):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,tn.__webglTexture,at),G!==0?F.blitFramebuffer(Ft,Bt,gt,St,Zt,ae,gt,St,F.COLOR_BUFFER_BIT,F.NEAREST):An?F.copyTexSubImage3D(Me,at,Zt,ae,Ee+ln,Ft,Bt,gt,St):F.copyTexSubImage2D(Me,at,Zt,ae,Ft,Bt,gt,St);wt.bindFramebuffer(F.READ_FRAMEBUFFER,null),wt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else An?R.isDataTexture||R.isData3DTexture?F.texSubImage3D(Me,at,Zt,ae,Ee,gt,St,_t,he,Ut,ge.data):k.isCompressedArrayTexture?F.compressedTexSubImage3D(Me,at,Zt,ae,Ee,gt,St,_t,he,ge.data):F.texSubImage3D(Me,at,Zt,ae,Ee,gt,St,_t,he,Ut,ge):R.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,at,Zt,ae,gt,St,he,Ut,ge.data):R.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,at,Zt,ae,ge.width,ge.height,he,ge.data):F.texSubImage2D(F.TEXTURE_2D,at,Zt,ae,gt,St,he,Ut,ge);F.pixelStorei(F.UNPACK_ROW_LENGTH,jt),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,dn),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Cs),F.pixelStorei(F.UNPACK_SKIP_ROWS,pn),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Cr),at===0&&k.generateMipmaps&&F.generateMipmap(Me),wt.unbindTexture()},this.initRenderTarget=function(R){Tt.get(R).__webglFramebuffer===void 0&&Gt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Gt.setTextureCube(R,0):R.isData3DTexture?Gt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Gt.setTexture2DArray(R,0):Gt.setTexture2D(R,0),wt.unbindTexture()},this.resetState=function(){E=0,T=0,S=null,wt.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}};var{abs:Md,min:go,max:lr,hypot:xx,atan2:vx}=Math,hr=(n,t)=>xx(n[0]-t[0],n[2]-t[2]),Lc=(n,t,e)=>[n[0]+e*t[0],n[1]+e*t[1],n[2]+e*t[2]],Sd=(n,t)=>{let e=hr(n,t);return[(t[0]-n[0])/e,(t[1]-n[1])/e,(t[2]-n[2])/e]},Nh=(n,t)=>n[0]*t[2]-n[2]*t[0],Oh=(n,t)=>[n[0]-t[0],n[1]-t[1],n[2]-t[2]],_d=(n,t,e)=>(t[0]-n[0])*(e[2]-n[2])-(t[2]-n[2])*(e[0]-n[0]),ar=(n,t,e)=>[n[0]+(t[0]-n[0])*e,n[1]+(t[1]-n[1])*e,n[2]+(t[2]-n[2])*e],_x=n=>go(1,lr(0,n)),cr=n=>(n=_x(n),n*n*(3-2*n));function yx(n){let t=(l,c,h)=>{let f=l[c],u=Sd(l[lr(c-1,0)],l[go(c+1,l.length-1)]);f[0]-=u[2]*h,f[2]+=u[0]*h},e=n[8].map(l=>l.slice());for(let l=8;l<=35;l++){let c=4.25*cr((l-8)/14)*cr((35-l)/9);t(e,l,c)}n[8]=e;let i=n[11];i[4]=n[10][155].slice();for(let l=5;l<11;l++)i[l][0]+=2.34*cr((l-4)/4)*cr((11-l)/2);for(let l=49;l<67;l++){let c=5.2*cr((l-49)/9)*cr((67-l)/7);t(i,l,-c)}i.splice(0,4);function s(l,c){for(let h=1;h<c.length;h++){let[f,u]=c[h-1],[d,p]=c[h],x=[0];for(let m=f+1;m<=d;m++)x.push(x.at(-1)+hr(l[m-1],l[m]));for(let m=f;m<=d;m++)l[m][1]=u+(p-u)*x[m-f]/x.at(-1)}}let r=n[10],o=n[6],a=n[0];s(o,[[7,o[7][1]],[19,a[2835][1]+.19],[25,o[25][1]]]),s(r,[[119,r[119][1]],[148,2290.97],[155,a[1866][1]+.41],[159,a[1871][1]]]),s(i,[[0,r[155][1]],[6,2290.47],[12,i[12][1]]]),s(i,[[32,i[32][1]],[56,a[1813][1]+.17],[63,a[1806][1]]])}function yd(n,t,[e,i,s]){let r=n[e],o=r[i],a=t[e].width,l=Sd(r[i-s],r[i+s]),c=[-l[2],0,l[0]];return{index:e,i,s,d:l,c:o,w:a,a:Lc(o,c,-a),b:Lc(o,c,a)}}function Mx(n,t){let e=n.b,i=t.a,s=n.d,r=t.d,o=hr(e,i),a=Nh(s,r),l=Oh(i,e),c=Math.acos(lr(-1,go(1,s[0]*r[0]+s[2]*r[2]))),h=M=>Md(a)<.03||!Number.isFinite(M)||M<0?o*.34:go(o*.89,lr(.76,M*.58)),f=h(-Nh(l,r)/a),u=h(-Nh(l,s)/a),d=Lc(e,s,-f),p=Lc(i,r,-u),x=lr(12,Math.ceil(o*.9)),m=[];for(let M=0;M<=x;M++){let v=M/x,_=ar(e,d,v),w=ar(d,p,v),E=ar(p,i,v);m.push(ar(ar(_,w,v),ar(w,E,v),v))}let g=[0];for(let M=1;M<m.length;M++)g.push(g[M-1]+hr(m[M-1],m[M]));for(let M=1;M<x;M++){let v=g[M]/g[x];m[M][1]=e[1]+(i[1]-e[1])*v}return{points:m,from:n,to:t,angle:c}}function Sx(n){let t=io.triangulateShape(n.map(e=>new qt(e[0],e[2])),[]);for(let e=0;e<40;e++){let i=new Map,s=new Set,r=!1;for(let o=0;o<t.length&&!s.has(o);o++){let a=t[o];for(let l=0;l<3;l++){let c=a[l],h=a[(l+1)%3],f=a[(l+2)%3],u=go(c,h)*n.length+lr(c,h),d=i.get(u);if(!d){i.set(u,[o,f]);continue}let[p,x]=d;if(s.has(p)||_d(n[f],n[x],n[c])*_d(n[f],n[x],n[h])>=-1e-8)continue;let m=g=>{let M=Oh(n[c],g),v=Oh(n[h],g);return(M[0]*v[0]+M[2]*v[2])/(hr(n[c],g)*hr(n[h],g))};if(!(m(n[f])+m(n[x])>=-1e-8)){t[o]=[f,c,x],t[p]=[f,x,h],s.add(o),s.add(p),r=!0;break}}}if(!r)break}return t.map(e=>e.map(i=>n[i]))}function Bh(n,t,e){for(let[i,s,r]of n){let o=s[0]-i[0],a=s[2]-i[2],l=r[0]-i[0],c=r[2]-i[2],h=o*c-a*l;if(Md(h)<1e-8)continue;let f=((t-i[0])*c-(e-i[2])*l)/h,u=(o*(e-i[2])-a*(t-i[0]))/h;if(f>=-1e-5&&u>=-1e-5&&f+u<=1.00001)return i[1]+(s[1]-i[1])*f+(r[1]-i[1])*u}}function bd(n,t){yx(n);let e=[],i=(a,l,c)=>{let h=n[a];h.omit??(h.omit=new Set);for(let f=l+1;f<=c;f++)h.omit.add(f)};function s(a,l,c,h,f,u){let d=n[l][u],p=[[l,c,-1],[l,h,1],...f].map(x=>yd(n,t,x));i(l,c,h);for(let[x,m,g]of f)i(x,g===1?0:m,g===1?m:n[x].length-1);r(a,d,p,n[l].slice(c,h+1),t[l].width)}function r(a,l,c,h,f){let u=m=>vx(m.c[2]-l[2],m.c[0]-l[0]);c.sort((m,g)=>u(m)-u(g));let d=c.map((m,g)=>Mx(m,c[(g+1)%c.length])),p=d.flatMap(({points:m,from:g})=>[g.c.slice(0,3),...m]),x=Sx(p);e.push({name:a,p:l,ports:c,edges:d,ring:p,faces:x,axis:h,w:f})}s("\u8BFA\u65E5\u6717\u5357",0,2844,2851,[[1,3364,-1]],2847),s("\u8BFA\u65E5\u6717\u4E1C",1,3359,3364,[[6,3,1]],3362),s("\u8BFA\u65E5\u6717\u5317",0,2826,2835,[[6,19,-1]],2830),s("\u53CC\u9F99\u6D77\u5357",0,1581,1591,[[5,7,1]],1588),s("\u53CC\u9F99\u6D77\u5317",0,1519,1529,[[5,60,-1]],1522),s("\u4E94\u82B1\u6D77",0,3692,3697,[[8,3,1]],3694),s("\u6811\u6B63\u5BE8\u5357",0,1866,1874,[[10,155,-1]],1871),s("\u6811\u6B63\u5BE8\u5C94\u53E3",10,148,155,[[11,6,1]],153),s("\u6811\u6B63\u5BE8\u5317",0,1803,1813,[[11,56,-1]],1806);let o=[[1,4,1],[2,5,1],[2,109,-1]].map(a=>yd(n,t,a));return i(1,0,4),i(2,0,5),i(2,109,114),r("\u957F\u6D77\u56DE\u8F66\u9053",n[1][0],o,[],0),e}var ur=3552,fr=-11938,Qn=2002.45,Lt=6.64,Nc=(n,t,e)=>[ur-.925*n+.38*e,Qn+t,fr+.38*n+.925*e],nt=(n,t,e)=>new O(...Nc(n,t,e)),Ln=(n,t)=>[((ur-n)*.925+(t-fr)*.38)/1.000025,((n-ur)*.38+(t-fr)*.925)/1.000025],wd=(n,t)=>[ur-.925*n+.38*t,fr+.38*n+.925*t],{sin:on,cos:jn,exp:bx,abs:qi,max:Kn,min:Ei,hypot:wx}=Math;function ne(n,t,e){let i=Ei(1,Kn(0,(e-n)/(t-n)));return i*i*(3-2*i)}var rn=(n,t)=>bx(-(n*n)/(t*t)),Oc=[[15.62,-22.78,20.9,1.968],[25.37,-14.2,13.35,1.507],[-23.81,-30.84,14.758,2.17],[-25.6,-61.9,11.5,1.918],[31.9,-47.7,17.62,2.87],[43.11,-27.79,13.45,1.89]],pr=n=>-6.55+1.5*on(n*.093)+.0039*n*n-1.9*rn(n+24,9),Bc=n=>17.68-7.81*rn(n-1,12.6)+6.36*rn(n-24,10.71)-10.4*ne(34,54,n),Fc=n=>-70.21+5.14*on(.097*n)+14.33*ne(16,64,qi(n))+1.986*on(.186*n),xo=(n,t)=>t<0?-60+7.19*ne(-33,-64,n)+2.68*on(.088*n):55+6.45*jn(.094*n)-25.8*ne(-4,37,n),Td=(n,t)=>{let e=(n-.5)*116-2,i=Fc(e)+(37-Fc(e))*t,s=xo(i,-1),r=xo(i,1);return[s+(r-s)*n,i]},zc=(n,t)=>5.58+5.19*rn(n-3.36,18.45)+2.8*rn(n-35,17.5)+1.68*rn(n+35,16)+.28*jn(n*.081+t*.13)+t*(.112*rn(n-.86,15)-.082)-.26*rn(t-8.2,5.6),Xi=n=>7.57+11.4*rn(n-3.1,11.6)+4.2*rn(n+34,11),li=(n,t)=>{let e=5.47+.65*jn(n*.148+.17*t)+.65*rn(n,13)-1.67*ne(6,14,n)+.32*on(t*.21);return e+(Lt-e)*ne(23,37,t)},dr=n=>1.45+13.95*ne(-20,22,n)+1.56*on((n-15)*.083)*ne(-19,4,n)-5.2*ne(31,66,n),zh=n=>.023+(Lt-.023)*ne(-18.4,66,n),Ed=n=>10.6+1.72*ne(17,46,n),vo=n=>-26.9+3.7*on(n*.068-.6)-3.2*ne(111,140,n),an=n=>n<66?dr(n):dr(66)+12.32+4.48*on((n-66)*.088)+5.2*ne(91,135,n),kh=n=>119.8+6.61*rn(n+3,18.9)-.8*on(n*.104),Vh=n=>139.33+7.72*(1-rn(n+3,21.9)),Yi=(n,t)=>Lt+4.63+3.35*rn(n+3.9,21.4)+.43*jn((t-126)*.244)+.52*jn(n*.11+.6);var Ai=[5.6,5.4],Tx=[[[-84.4,13.54,266],[-71.2,11.93,255],[-55,10.23,244],[-44.5,8.18,230],[-37,5.34,212],[-35.5,2.4,193],[-34.5,1.1,183],[-31,.28,176.3],[-24,0,172.6],[-18,0,172],[-3,0,172],[12,0,172],[18,0,172.5],[24,.29,176.4],[28,1.01,184.5],[28.5,2.2,194],[26.8,4.2,212],[20.7,6.27,227],[9.1,7.9,239],[-5.8,9.12,247.1],[-29,10.53,252.8],[-52.2,11.94,257],[-69,12.88,264.4],[-84.4,13.54,266]],[[-77.12,12.16,243.32],[-65.4,10.72,230],[-55.7,9.19,212],[-51.8,7.83,192],[-50.3,7.18,177],[-46.3,6.8,166.7],[-39.2,Lt,158.7],[-30.5,Lt,154.9],[-22,Lt,154],[-3,Lt,154],[16,Lt,154],[25,Lt,155.2],[33.8,Lt,159.4],[41.1,6.87,168.3],[44.7,7.2,180],[45,7.98,193],[43.2,8.93,213.5],[36,9.78,232.5],[22.6,10.48,247.8],[3.65,11.28,259.6],[-21.9,11.93,268.3],[-51.3,12.43,270.8],[-73,13.95,274],[-89.99,14.39,279.45]]];function Ad(n,t){let e=new us(n.map(s=>new O(...s)),!1,"centripetal");e.arcLengthDivisions=t*4;let i=e.getSpacedPoints(t);return i.map((s,r)=>{let o=i[Kn(0,r-1)],a=i[Ei(t,r+1)],l=Math.atan2(a.z-o.z,a.x-o.x);return[s.x,s.y,s.z,l]})}var Ms=Tx.map((n,t)=>Ad(n,208).slice(t?20:32,t?181:177));function kc(n,t,e=0){let i=Ms[n],s=i.findIndex(l=>l[0]>=-3),r=i[s],o=t-(r[0]+3),a=o<0?-1:1;for(;s+a>=0&&s+a<i.length;s+=a){let l=i[s],c=i[s+a],h=wx(c[0]-l[0],c[2]-l[2]);if(qi(o)<=h){let f=qi(o)/h,[u,d,p,x]=l.map((m,g)=>m+f*(c[g]-m));return[u-on(x)*e,d,p+jn(x)*e,x]}o-=a*h}throw Error("Outside the terminal loop")}var Cd=[[1,-51,-1.81,0,1,6],[1,-31,-2.19,0,1,18],[1,-13.45,-2.54,0,1,9],[1,3.82,-2.54,0,1,22],[1,20.6,-2.31,0,1,37],[1,43.5,-1.55,0,1,12],[1,72,1.61,0,1,31],[1,109,-1.1,0,1,26],[1,-87,-2,0,1,5],[0,-37,-1.8,0,1,28],[0,-17,-2.54,0,1,17],[0,-2,-2.54,0,1,15],[0,14,-2.34,0,1,7],[0,31.5,-1.71,0,1,13],[0,64,1.91,0,1,24],[0,94,-.53,0,1,19],[1,-20,2.38,1,1,32],[1,-7.34,2.38,1,1,16],[1,6.14,2.38,1,1,21],[1,32.4,1.98,1,1,3],[0,48,-1.23,1,1,40],[0,-57,2.2,1,1,8]].map(([n,t,e,i,s,r])=>({level:n,m:t,l:e,type:i,dir:s,id:r,pose:kc(n,t,e)}));function Rd(n,t){t[9].width=t[0].width;let e=(o,a,l)=>Ad(o,a).map(([c,h,f],u)=>[...Nc(c,h,f),u<3||u>a-3?0:l]);n[7]=[...n[7].slice(0,26),...e([[66.4,.63,5.2],[58.35,.68,13],[49.4,1.08,27],[42,1.92,46],[38.1,3.34,68],[39.5,4.81,90],[44.7,5.93,111],[50.43,6.48,130],[54.7,6.79,149]],36,-1)],n[9]=e([[-73.14,11.03,224.54],[-71.5,9.82,208],[-68.54,7.5,185],[-64,5.17,156],[-62,3.3,123],[-64,2,93],[-67,1.02,65],[-71,.48,31],[-71,.33,3],[-65,.19,-24],[-52,.16,-41],[-34,.12,-48]],62,-1);let i=n[0][0],s=n[0][1],r=n[9];r[0]=[...i.slice(0,3),-1];for(let o=1;o<=3;o++){let a=ne(1,4,o);for(let l=0;l<3;l++)r[o][l]+=(i[l]+(i[l]-s[l])*o-r[o][l])*(1-a)}for(let o=0;o<41;o++)n[0][o][3]=1;for(let o=0;o<4;o++)r[o][3]=-1;for(let o=26;o<n[7].length;o++)n[7][o][3]=-1}function Pd(n,t){if(t<-15||t>161||n<-57||n>54)return 0;let e=0;if(n>-47&&n<53&&t<32){let i=(t-pr(n))/Bc(n);i>=0&&i<=1&&(e=zc(n,i*16.08))}return n>=-56&&n<=12&&t<=37&&t>=Xi(n)&&(e=Kn(e,li(n,t))),t>=37&&t<148.65&&n>vo(t)&&n<an(t)&&(e=Lt),t>=148.65&&t<159.46&&n>-32.9&&n<26.8&&(e=Lt),n>=-35&&n<=32&&t>=kh(n)&&t<=Vh(n)&&(e=Yi(n,t)),e}function Id(){let n=new Uint8Array(131072);for(let t=0;t<n.length;t++)n[t]=Math.round(12*Pd(t%256*.5-63.75,(t>>8)*.5-79.75));return n}function Vc(n,t){if(n.z>-11772||n.z<-12018||n.y>Qn+9.74)return!1;let[e,i]=Ln(n.x,n.z);return e>-20&&e<21&&i>-59&&i<151&&.38*t.x+.925*t.z>.824}function _o(n,t){if(qi(n-ur)>307||qi(t-fr)>394)return 400;let[e,i]=Ln(n,t),s=Kn(qi(e+3)-74,qi(i+8)-67),r=Kn(-70-e,e-51,27-i,i-159),o=Kn(-79-e,e-57,116-i,i-243),a=Kn(-91-e,e-49+.84*Kn(i-235,0),212-i,i-282);return Ei(s,r,o,a)}function Dd(n,t,e,i){let[s,r]=Ln(n,t),o=_o(n,t);if(o>47)return e;let a=ne(26,52,s)+ne(-28,-64,s),l=ne(144,182,r),h=Kn(0,(r-163)*.112)+a*(1-l)*6.6*ne(10,151,r),f=Ei(14.6,h+ne(221,275,r)*.72),u=1-ne(4,44,o);return e+=u*(Qn-.432+f-e),i&&(i.h=e,u>.07&&(i.w=0,i.q=0)),e}var yo=n=>-88.78+5.26*on((n-19)*.0161)+1.904*jn(n*.059)-3.87*rn(n-98,39)-16.65*ne(136,238,n)-24.55*ne(247,321,n),Hh=n=>Qn-2.69+.0252*n+3.68*ne(17,174,n)+3.66*ne(126,302,n)+1.995*ne(226,331,n),Mo=n=>(6.28+1.025*on(n*.077)+.487*jn(n*.168)+6.76*ne(163,251,n)+.342*on(.382*n+1.14*on(.165*n))+.144*jn(n*.671))*ne(-145,-95,n);function Ld(n,t,e,i){let[s,r]=Ln(n,t);if(r<-151||r>326||s>-62||s<-165)return e;let o=qi(s-yo(r))-Mo(r);if(o>=10.08)return e;let a=Hh(r),l=1-ne(273,323,r),c=a-1.62+.11*jn(2.13*s+r)*on(.517*r)+3.18*ne(-4.72,4.59,o),h=(1-ne(5.04,10.08,o))*l*ne(-151,-105,r);return e+=(c-e)*h,i&&(i.h=e,o<6.37&&r>-138&&r<309&&(i.w=i.w?i.w+(a-i.w)*l:a,i.q=.354+.16*jn(r*.193+s*.14))),e}var Uc=new Map,Ud=(n,t)=>Math.floor(n/12)*101+Math.floor(t/12);Ms.forEach((n,t)=>n.forEach(([e,i,s],r)=>{if(r===0)return;let[o,a,l]=n[r-1],c=e-o,h=s-l,f=1/(c*c+h*h),u={x:o,y:a,z:l,dx:c,dy:i-a,dz:h,inv:f,w:Ai[t]};for(let d=-1;d<=1;d++)for(let p=-1;p<=1;p++){let x=Ud(o+12*d,l+12*p);Uc.has(x)||Uc.set(x,[]),Uc.get(x).push(u)}}));function Fd(n,t,e,i){let[s,r]=Ln(n,t),o=Uc.get(Ud(s,r));if(!o)return e;let a=20,l=1/0;for(let c of o){let h=s-c.x,f=r-c.z,u=Kn(0,Ei(1,(h*c.dx+f*c.dz)*c.inv)),d=Math.sqrt((h-c.dx*u)**2+(f-c.dz*u)**2)-c.w;a=Ei(a,d),l=Ei(l,Qn+c.y+c.dy*u-.54+Kn(0,d-2.1)*.87)}return e=Ei(e,l),i&&(i.h=e,i.road=Ei(i.road,a)),e}var{cos:Bd,sin:zd,min:wo,max:Gc,hypot:Ex}=Math,Un=(n,t,e)=>n.map((i,s)=>i+(t[s]-i)*e),To=(n,t,e)=>n.map((i,s)=>i+t[s]*e),ti=(n,t)=>Ex(t[0]-n[0],t[2]-n[2]),Hc=(n,t)=>n.map((e,i)=>(t[i]-e)/ti(n,t)),kd=([n,,t])=>[t,0,-n],Ss=n=>(n=wo(1,Gc(0,n)),n*n*(3-2*n)),hi=(n,t)=>Un(n[0],n[1],t),Eo=(n,t)=>({p:n,tangent:t,offset:e=>To(n,kd(t),e)}),Gh=(n,t,e=1)=>{let i=([l,c,h])=>{let[f,u]=Ln(l,h);return[f,c-Qn,u]},s=i(n[Gc(0,t-1)]),r=i(n[wo(n.length-1,t+1)]),o=e>0?Hc(s,r):Hc(r,s),a=Eo(i(n[t]),o);return a.offset=l=>To(a.p,kd(o),l/Math.sqrt(1.000025)),a},Nd=(n,t,e=1)=>{let i=Ms[n],[s,r,o,a]=i[t],l=i[Gc(0,t-1)],c=i[wo(i.length-1,t+1)];return Eo([s,r,o],[e*Bd(a),e*(c[1]-l[1])/ti(l,c),e*zd(a)])};function Od(n,t,e,i,s,r,o){let a=n.p,l=e.p,c=To(a,n.tangent,s),h=To(l,e.tangent,-r),f=[];for(let u=0;u<=o;u++){let d=u/o,p=Un(Un(a,c,d),Un(c,h,d),d),x=Un(Un(c,h,d),Un(h,l,d),d),m=u===0?n:u===o?e:Eo(Un(p,x,d),Hc(p,x)),g=t+(i-t)*Ss(d*1.34);f.push([m.offset(-g),m.offset(g)])}return f}var Ao=82,Wc=112,So=4,Wh=33;function Vd(n,t){let e=n[0],i=n[9],s=n[7],r=t[0].width,o=[];for(let T=So;T>0;T--)o.push(Gh(i,T,-1));for(let T=0;T<=Wh;T++)o.push(Gh(e,T));let a=12,l=o[a+So],c=4.15,h=(T,S,y,b,A)=>{let P=Nd(S,y?0:Ms[S].length-1,y?-1:1),D=Eo(l.offset(r+c*(T+.5)),l.tangent);return Od(P,Ai[S],D,c/2,b,A,64)},f=[h(0,1,!0,23,22),h(1,0,!0,23.5,16.5),h(2,0,!1,17,18),h(3,1,!1,17,14)],u=o.slice(a+So).map((T,S)=>{let y=4*c*(1-Ss((S/(Wh-a))**.9));return[T.offset(r),T.offset(r+y)]}),d=o.slice(0,So+a+1).map(T=>T.offset(r)),p=Array.from({length:Wc-Ao+1},(T,S)=>Nd(1,Ao+S)),x=13,m=p[x],g=4.73,M=Od(Gh(s,s.length-1),t[7].width,Eo(m.offset(Ai[1]+g/2),m.tangent),g/2,16,12,44),v=p.slice(x).map((T,S)=>[T.offset(Ai[1]),T.offset(Ai[1]+g*(1-Ss(S/(p.length-1-x))))]),_=p.slice(0,x+1).map(T=>T.offset(Ai[1]));e.openSide=new Map(Array.from({length:Wh},(T,S)=>[S+1,-1])),i.openSide=new Map(Array.from({length:So},(T,S)=>[S+1,1])),Ax(f,M);let w=[bo(d,f[0].map(T=>T[0]),5,18,!0),bo(f[0].map(T=>T[1]),f[1].map(T=>T[0]),39,35),bo(f[1].map(T=>T[1]),f[2].map(T=>T[0]),29,28),bo(f[2].map(T=>T[1]),f[3].map(T=>T[0]),29,21),bo(_,M.map(T=>T[0]),1,23,!0)],E=[...f,u,M,v,...w.map(T=>T.pavement)];return{branches:f,side:d,trunk:u,eastEntry:M,eastSide:_,eastTaper:v,splitters:w,paths:E}}function Ax([n,t,e],i){let s=(r,o,a,l)=>{for(let c=1;c<r.length-1;c++){let h=l*Ss(c/o)*(1-Ss((c-o)/(a-o)));for(let f of r[c])f[1]+=h}};s(n,19,63,.498),s(t,25,61,.164),s(e,24,62,.131),s(i,18,40,-.29)}function bo(n,t,e,i,s=!1){let r=n.length-1,o=t.length-1,a=(m,g)=>{g=Gc(0,wo(m.length-1,g));let M=Math.floor(g);return Un(m[M],m[wo(M+1,m.length-1)],g-M)};for(let m=0;m<2;m++){let g=n.map(v=>v.slice()),M=t.map(v=>v.slice());for(let v=1;v<r&&!s;v++){let _=(v-e)/(r-e),w=a(M,i+_*(o-i))[1];n[v][1]+=(w-g[v][1])*.5*Ss((v-e+21)/23)}for(let v=1;v<o;v++){let _=(v-i)/(o-i),w=a(g,e+_*(r-e))[1];t[v][1]+=(w-M[v][1])*(s?1:.5)*Ss((v-i+20)/22)}}let l=[0,1];for(let m=e+1;m<r;m++)l.push((m-e)/(r-e));for(let m=i+1;m<o;m++)l.push((m-i)/(o-i));let c=[...new Set(l)].sort((m,g)=>m-g).map(m=>[a(n,e+m*(r-e)),a(t,i+m*(o-i))]),h=ti(n[e],t[i])*.5,f=hi([n[e-1],t[i-1]],.5),u=hi(c[0],.5),d=Hc(f,u),p=Array.from({length:17},(m,g)=>{let M=Math.PI*g/16;return To(hi(c[0],.5-.5*Bd(M)),d,h*zd(M))}),x=[...n.slice(0,e),...p,...t.slice(0,i).reverse()];return{pavement:c,edge:x,nose:p,cut:[e,i],radius:h}}function Hd(n){return n.paths.map(t=>t.map(e=>[...Nc(...hi(e,.5)),ti(...e)*.5]))}var Co=22,qh=(n,t)=>Math.floor(n*.0625)*4096+Math.floor(t*.0625),gr=n=>n*n*(3-2*n),mr=n=>Math.max(0,Math.min(1,n));function Gd(n){let t=n.meta.roadInfo,e=[],i=new Map;for(let[a,l]of n.meta.roads.entries()){let c=t[a],h=c.width,f=[],u=[],d=l.map(([v,_],w)=>{let E={};n.sample(v,_,E);let[T,S]=l[Math.max(0,w-1)],[y,b]=l[Math.min(l.length-1,w+1)],A=Math.max(.05,Math.hypot(y-T,b-S)),P=(b-S)/A,D=-(y-T)/A,z={},H={};n.sample(v+P*(h+3),_+D*(h+3),z),n.sample(v-P*(h+3),_-D*(h+3),H);let Z=Math.max(E.w,H.w,z.w)+(h<3?1.64:2.16);return f.push(Z),u.push(z.h-H.h),Math.max(E.h,Z)}),p=d.map((v,_)=>{let w=0,E=0;for(let T=-20;T<=20;T++){let S=Math.exp(-T*T/(h<3?21:74));w+=d[Math.min(d.length-1,Math.max(0,_+T))]*S,E+=S}return w/E});for(let v=0;v<2;v++){let _=v===0?1:-1;for(let w=v===0?1:p.length-2;w>=0&&w<p.length;w+=_){let E=w-_,T=(h<3?.154:.1009)*Math.hypot(l[w][0]-l[E][0],l[w][1]-l[E][1]);p[w]=Math.min(p[E]+T,p[w])}}for(let v=0;v<p.length;v++)p[v]=Math.max(p[v],f[v]);for(let v=1;v<p.length;v++)p[v]=Math.max(p[v],p[v-1]-.534);for(let v=p.length-2;v>=0;v--)p[v]=Math.max(p[v],p[v+1]-.534);for(let v=0;v<5;v++)for(let _=1;_<p.length-1;_++)p[_]=Math.max(f[_],p[_]*.39+p[_-1]*.305+p[_+1]*.305);let x=l.map(([v,_],w)=>{let E=0;for(let T=-4;T<=4;T++)E+=u[Math.min(u.length-1,Math.max(0,w+T))];return[v,p[w]+.52,_,E>0?-1:1]});for(let v of[0,x.length-1]){let _=x[v],w=9,E=null;for(let T of e)for(let[S,y,b]of T){let A=(S-_[0])**2+(b-_[2])**2;A<w&&(E=y,w=A)}if(E!==null){let T=v===0?1:-1,S=E-_[1],y=Math.min(x.length,12);for(let b=0;b<y;b++)x[v+T*b][1]+=S*gr(1-b/y)}}for(let[v,_]of x.entries()){let w=1e4,E;for(let y=-1;y<=1;y++)for(let b=-1;b<=1;b++){let A=i.get(qh(_[0]+y*16,_[2]+b*16));if(A)for(let P of A){let D=(_[0]-P.p[0])**2+(_[2]-P.p[2])**2;D<w&&(w=D,E=P)}}if(!E)continue;let T=Math.sqrt(w)-h-E.w,S=1-gr(mr(T/13));_[1]+=S*(E.p[1]-_[1]),T<2.2&&(_[3]=0)}let m=[0],g=x.length-1;for(let v=1;v<=g;v++){let _=x[v-1],w=x[v];m.push(m[v-1]+Math.hypot(w[0]-_[0],w[2]-_[2]))}let M=Math.max(h<3?.159:.128,Math.abs(x[0][1]-x[g][1])/m[g]+.001);for(let v=1;v<g;v++){let _=x[v-1],w=x[v],E=x[g],T=(m[v]-m[v-1])*M,S=(m[g]-m[v])*M,y=Math.min(_[1]+T,E[1]+S),b=Math.max(_[1]-T,E[1]-S);w[1]=Math.min(y,Math.max(b,f[v]+.24,w[1]))}for(let v=0;v<4;v++)for(let _=1;_<g;_++){let w=x[_],E=x[_-1],T=x[_+1],S=(m[_]-m[_-1])/(m[_+1]-m[_-1]);w[1]+=(E[1]+(T[1]-E[1])*S-w[1])*.54}for(let v of x){let _=qh(v[0],v[2]);i.has(_)||i.set(_,[]),i.get(_).push({p:v,w:h})}e.push(x)}Rd(e,t),n.forks=bd(e,t),n.junction=Vd(e,t);let s=new Map,r=n.forks.flatMap(a=>a.edges.map(l=>l.points.map(c=>[...c,1.54])));for(let[a,l]of[...e,...Hd(n.junction),...r].entries()){let c=t[a]?.width;for(let h=1;h<l.length;h++){let[f,u,d]=l[h-1],[p,x,m]=l[h],g=p-f,M=m-d,v=1/(g*g+M*M+1e-5),_={x:f,y:u,z:d,dx:g,dy:x-u,dz:M,inv:v,width:c??Math.max(l[h-1][3],l[h][3])+.56,join:!c},w=c?Co:_.width+7;for(let E=Math.floor((Math.min(f,p)-w)/16);E<=Math.floor((Math.max(f,p)+w)/16);E++)for(let T=Math.floor((Math.min(d,m)-w)/16);T<=Math.floor((Math.max(d,m)+w)/16);T++){let S=E*4096+T;s.has(S)||s.set(S,[]),s.get(S).push(_)}}}let o=[];for(let a=0;a<e.length;a++)for(let l of["entry","exit"]){let c=e[a];if(!t[a][l])continue;let h=l==="entry",f=h?c[0]:c.at(-1),u=h?c[1]:c.at(-2),d=f[0],p=f[1],x=f[2],m=Math.hypot(d-u[0],x-u[2]);o.push({x:d,y:p,z:x,ux:(d-u[0])/m,uz:(x-u[2])/m})}n.ports=o,n.roads=e,n.roadCells=s,n.walks=Cx(n)}function Wd(n,t,e,i,s){if(e>357&&e<2050&&t<300)for(let d of n.ports){let p=(t-d.x)*d.ux+(e-d.z)*d.uz;if(p<1||p>75)continue;let x=Math.abs((t-d.x)*d.uz-(e-d.z)*d.ux),m=gr(mr((35-x)/27))*gr(mr((p-1)/9))*gr(mr((75-p)/37)),g=d.y+9.57+.175*p+1.416*Math.sin(p*.117+x*.14);i+=m*Math.max(0,g-i),s&&(s.h=i)}let r=n.roadCells.get(qh(t,e));if(!r)return i;let o=Co*Co,a=0,l=4,c=1/0;for(let d=0;d<r.length;d++){let p=r[d],x=t-p.x,m=e-p.z,g=mr((x*p.dx+m*p.dz)*p.inv),M=x-p.dx*g,v=m-p.dz*g,_=M*M+v*v;_<(p.width+.63)**2&&(c=Math.min(c,p.y+p.dy*g-(p.join?.74:.148))),!(_>=o)&&(o=_,a=p.y+p.dy*g,l=p.width)}if(o>=Co*Co)return i;let h=Math.sqrt(o)-l,f=mr((14.35-h)*.1),u=Math.min(c,i+(a-.438-i)*gr(f));return s&&(s.h=u,s.road=h),u}function Cx(n){let t=[],e={},i=([s,r])=>(n.sample(s,r,e),e.road>=1.43);for(let s of n.meta.walks){if(s.filter(i).length<s.length*.24)continue;let r=[],o=()=>{r.length>1&&t.push(r),r=[]};for(let a=0;a<s.length;a++){let l=s[a],c=i(l);if(a&&c!==!!r.length){let h=s[a-1],f=l;for(let u=0;u<9;u++){let d=[(h[0]+f[0])*.5,(h[1]+f[1])*.5];i(d)===c?f=d:h=d}r.push(c?f:h)}c?r.push(l):o()}o()}return t}var hn=[{x:576,z:-807,y:2433,h:22.6,r:111,pearl:!0},{x:2415,z:-415,y:2353,h:24.5,r:143,pearl:!1}];function Oe(n,t){let e=t-n.x;return n.z+.00112*e*e+Math.sin(e*.114)*1.9+Math.sin(e*.049)*2.6+(n.pearl?Math.sin(.083*e+1.74)*4.52:Math.sin(.058*e-1.1)*2.16)+.75*Math.sin(.442*e+1.5)+.63*Math.cos(.247*e)}function Fn(n,t){let e=t-n.x;return(n.pearl?.52:.4)+.23*Math.sin(e*.192+.72)+.133*Math.cos(e*.378-.07)+.22*Math.sin(e*.73+1.41)+.14*Math.cos(e*1.179)+.084*Math.sin(e*2.28)}function Zi(n,t,e){let i=(e-n)/(t-n);return i=i<0?0:i>1?1:i,i*i*(3-2*i)}function qd(n,t,e,i,s){let r=Math.abs(t-n.x);if(r>=n.r+5)return i;let o=Oe(n,t)-e;if(o<-16||o>36)return i;let a=Zi(n.r+5,n.r-2,r)*Zi(-16,-7,o)*Zi(36,26,o),l=Fn(n,t),c=n.y,h=c+.15+.22*Math.sin(t*.22),f=c+.14-.44*l+.16*Math.sin(t*.78),u,d;if(o<=-2.66){let p=(1-Zi(.02,.36,l))*(1-Zi(3,10,-o));u=f-.62+p*1.34+.19*Math.cos(t*.42+e*.898),d=h+.016*-o}else u=c-.62-n.h*Zi(-2.66,.97,o)-.96*Zi(10,29,o),d=o<11?u-.12:c-n.h-.04+.25*Math.cos(.192*t+.04*o),o>11&&(u=c-n.h-.64-.89*Zi(13,32,o));return s&&(s.w=s.w?s.w+(d-s.w)*a:d,s.q=Math.max(s.q,.83*a)),i+(u-i)*a}function Xd(n){let t=new Int16Array(n.buffer,n.byteOffset,n.byteLength/2),e=0;return Array.from({length:12},()=>{let i=t[e++],s=new Float32Array(i*10);for(let r=0;r<i*10;r++){let o=r%10;if(s[r]=t[e++]/(o===8?1:o===3||o===7?64e3:16e3),o===8&&s[r]>=0){let a=s[r]<4?.91:.78;s[r-5]*=a,s[r-1]*=a}}return s})}var Rx=en+`
attribute vec4 startA,endB,origin,species;
attribute vec2 tuft;
varying vec3 vPos,vTint;
varying vec4 vSpray;
varying vec3 vData;
void main(){
 float seed=species.y,h=origin.w;
 bool pine=species.x<3.5;
 float variant=tuft.x;
 float dist=distance(origin.xyz+vec3(0.,h*.46,0.),uEye);
 float scale=min(26.,max(9.5,1.71*h));
 float fade=inv(scale*.78,scale*1.16,dist)*smoothstep(.48,1.73,distance(cameraPosition,origin.xyz+startA.xyz*h));
 float w=species.w;
 mat2 turn=rot(seed*6.283185);
 vec3 a=startA.xyz,b=endB.xyz;
 a.xz=turn*a.xz*w;b.xz=turn*b.xz*w;
 float bend=sin(uTime*1.44+origin.x*.134+origin.z*.042);
 vec3 sway=vec3(.0041,0.,.002)*bend*uWind;
 a+=sway*sq(a.y);b+=sway*sq(b.y);
 vec3 stem=origin.xyz+a*h;
 vec3 toCam=normalize(cameraPosition-stem+vec3(0.,.001,0.));
 vec3 across=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]);
 vec3 top=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);
 vec2 q=position.xy;
 vec3 p;
 vec2 attr=position.xy+.5;
 if(variant<0.){
  vec3 lengthwise=b-a;
  vec3 side=normalize(cross(lengthwise,toCam)+vec3(.0000001));
  float radius=mix(startA.w,endB.w,attr.y);
  p=stem+(lengthwise*(attr.y*1.04-.02)+side*radius*2.19*q.x)*h;
 }else{
  vec3 d=normalize(b-a);
  float angle=pine?atan(dot(d,top)*.63,dot(d,across)+.0001):dot(a,vec3(61.31,93.1,20.88));
  angle+=uWind*.027*sin(uTime*3.27+seed*64.31+70.*a.y);
  vec2 offset=rot(angle)*(q*vec2(startA.w*w,endB.w));
  p=stem+(across*offset.x+top*offset.y)*h;
  attr=(attr+vec2(mod(variant,4.),3.-floor(variant*.25)))*.25;
 }
 vSpray=vec4(attr,variant,tuft.y);
 vTint=(pine?needles(species.z):broadleaf(species.z))*(.812+.36*seed);
 vPos=p;vData=vec3(fade,h,seed);
 gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,Px=Rn+`
uniform sampler2D tsprays,tbark;
varying vec3 vPos,vTint;
varying vec4 vSpray;
varying vec3 vData;
void main(){
 if(uPass==2.||clipped(vPos)||vData.x<.02)discard;
 vec3 c;
 float sun=localSun(vPos+uSun*.53+vec3(0.,.27,0.));
 vec3 vis=slopeShade(vPos);
 float light=sunPower()*lightPattern(vPos)*mix(vis.r,vis.g,uEvening);
 float occlusion=vSpray.w;
 float white=0.;
 if(vSpray.z<0.){
   if(vData.x<.27)discard;
   vec3 grain=texture2D(tbark,vec2(vSpray.x*.72+vData.z,vPos.y*.56)).rgb;
   c=grain*vec3(.958,.801,.718)*(.41+.69*sqrt(max(.0,1.-sq(vSpray.x*2.-1.))));
   white=.25*inv(.26,.5,abs(vSpray.x-.5));
 }else{
   vec4 col=texture2D(tsprays,vSpray.xy);
   if(col.a<.21+.68*(1.-vData.x))discard;
   c=mix(vec3(.36,.245,.159),vTint,smoothstep(.13,.61,col.g))*(.315+.73*col.r);
   occlusion*=.607+.466*col.r;
   white=smoothstep(.37,.78,col.b*(1.3-vData.z*.19));
 }
 float frost=max(snowDust(),smoothstep(snowLine()-32.,snowLine()+188.,vPos.y+vData.z*162.));
 c=mix(c,iceTone(occlusion),frost*white);
 c*=tintSky()*(.322+.222*uCover+.149*vis.b)*(.46+occlusion*.64)+
      tintSun()*light*(.13+.87*sun)*occlusion;
 gl_FragColor=vec4(aerial(surround(c*(1.-uRain*.11)),vPos),1.);
}`,Yd=240;function Ix(n){let t=new Zn,e=[],i=[],s=[],r=[],o=[];for(let a=0,l=0;a<n.length;a+=10,l+=4){for(let c=0;c<4;c++)e.push(c===0||c===3?-.5:.5,c<2?-.5:.5,0),i.push(...n.subarray(a,a+4)),s.push(...n.subarray(a+4,a+8)),r.push(n[a+8],n[a+9]);o.push(l,l+1,l+2,l,l+2,l+3)}t.setIndex(o);for(let[a,l,c]of[["position",e,3],["startA",i,4],["endB",s,4],["tuft",r,2]])t.setAttribute(a,new ee(l,c));for(let a of["origin","species"])t.setAttribute(a,new sn(new Float32Array(Yd*4),4).setUsage(dh));return t.instanceCount=0,t}var qc=class{constructor(t,e){this.mat=t.material(Rx,Px,{side:Ue}),this.group=new Le,t.world.add(this.group),this.models=e.map(i=>{let s=new oe(Ix(i),this.mat);return s.frustumCulled=!1,s.renderOrder=1,this.group.add(s),s}),this.last=new O(1e5,1e5,1e5)}update(t){let e=t.camera.position,i=t.seasonMix.w>.72;if(!(this.last.distanceToSquared(e)<5&&i===this.winter)){this.last.copy(e),this.winter=i;for(let s of this.models)s.geometry.instanceCount=0;for(let s of t.forest.group.children){let r=s.geometry;if(r.boundingSphere.distanceToPoint(e)>47)continue;let o=r.attributes.origin.array,a=r.attributes.species.array;for(let l=0;l<o.length;l+=4){let c=o[l+3],h=Math.min(26,Math.max(9.5,1.71*c))*1.16+3.6;if((o[l]-e.x)**2+(o[l+1]+c*.46-e.y)**2+(o[l+2]-e.z)**2>h*h)continue;let f=a[l];i&&f>=4&&f<10&&a[l+1]<.78&&(f=10+Math.floor(a[l+1]*131.3)%2);let u=this.models[f].geometry;if(u.instanceCount>=Yd)continue;let d=u.instanceCount++*4;u.attributes.origin.array.set(o.subarray(l,l+4),d),u.attributes.species.array.set(a.subarray(l,l+4),d)}}for(let s of this.models){let r=s.geometry;s.visible=r.instanceCount>0,s.visible&&(r.attributes.origin.needsUpdate=!0,r.attributes.species.needsUpdate=!0)}}}};var pe=(n,t=0,e=1)=>Math.max(t,Math.min(e,n)),Jt=(n,t,e)=>(e=pe((e-n)/(t-n)),e*e*(3-2*e)),ue=(n,t,e)=>n+(t-n)*e,Yh=(n,t,e,i)=>ue(n,t,1-Math.exp(-i*e)),Dx=Math.PI/180;function $t(n){let t=n|0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var xr=new Float32Array(512*512),Lx=$t(135);for(let n=0;n<xr.length;n++)xr[n]=Lx();function te(n,t){let e=Math.floor(n),i=Math.floor(t),s=e+1&511,r=e&511,o=(i&511)*512,a=(i+1&511)*512,l=n-e,c=t-i;return l=l*l*(3-2*l),c=c*c*(3-2*c),ue(ue(xr[o+r],xr[o+s],l),ue(xr[a+r],xr[a+s],l),c)}async function Zd(n){let t=["trees","sunny","cloud","dusk","earth","earthn","stone","stonen","leaf","bark","moss","noise","canopy","cliff","light","pebble","sprays","boards","irradiance","ysj"],e=0;async function i(f,u){let d="assets/"+f,p=await fetch(d);if(!p.ok)throw Error("\u8D44\u6E90\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6 "+f);let x=await u(p);return n(.07+.68*++e/(t.length+5)),x}let s=f=>i(f+".bin",async u=>{let d=await u.arrayBuffer();return new Uint8Array(d)[0]!=31?new Uint8Array(d):new Uint8Array(await new Response(new Blob([d]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}),[r,o,a,l,c,h]=await Promise.all([i("valley.json",f=>f.json()),s("ridges"),s("valley"),s("shores"),s("limbs"),Promise.all(t.map(f=>i(f+".webp",async u=>{let d=await u.blob();if(typeof document>"u")return["t"+f,{value:{image:await createImageBitmap(d)}}];let p=new Image,x=URL.createObjectURL(d);p.src=x;try{await p.decode()}finally{URL.revokeObjectURL(x)}let m=new je(p);return m.wrapS=m.wrapT=Gs,(f==="trees"||f==="sprays"||f==="boards"||f==="irradiance"||f==="ysj")&&(m.wrapS=m.wrapT=Wn),(f==="sunny"||f==="cloud"||f==="dusk")&&(m.wrapT=Wn),f==="ysj"&&(m.premultiplyAlpha=!0),m.needsUpdate=!0,m.anisotropy=f==="stone"||f==="bark"||f==="earth"?4:1,["t"+f,{value:m}]})))]);return{limbs:Xd(c),data:new Xh(r,o,a,l),textures:Object.fromEntries(h)}}function Ro(n,t,e,i){let s=new Int16Array(e*i),r=t,o=t+s.length,a=0;for(let l=0;l<i;l++){let c=0;for(let h=0;h<e;h++)s[a++]=c=c+(n[r++]|n[o++]<<8)<<16>>16}return s}function Xc(n,t,e,i,s){return ue(ue(n[t],n[t+1],i),ue(n[t+e],n[t+e+1],i),s)}var Xh=class{constructor(t,e,i,s){this.meta=t,this.far=Ro(e,0,1025,1793);let r=769*2049;this.base=Ro(i,0,769,2049),this.river=Ro(i,2*r,769,2049),this.rapids=i.subarray(4*r);let o=0;this.detail=t.detail.map(([a,l,c,h,f])=>{let u=1+(c-a)/f,d=1+(h-l)/f,p=u*d,x=Ro(s,o,u,d),m=Ro(s,o+2*p,u,d),g=s.subarray(o+p*4,o+p*5);return o+=5*p,{x:a,z:l,r:c,b:h,w:u,y:x,a:m,q:g,scale:1/f}}),Gd(this),this.lakes=t.lakes.map(([a,l,c,h,f])=>{let u=1/0,d=-1/0,p=1/0,x=-1/0;for(let[m,g]of f)u=Math.min(u,m),d=Math.max(d,m),p=Math.min(p,g),x=Math.max(x,g);return{id:a,y:l,d:c,title:h,points:f,minX:u,maxX:d,minZ:p,maxZ:x}})}sample(t,e,i){i&&(i.road=99);let s=(t+3072)*.0625,r=(e+13824)*.0625,o=Math.min(s,r,768-s,2048-r),a=0;if(o<35){let d=pe(t/32+512,.001,1023.999),p=pe(e/32+768,.001,1791.999);if(a=Xc(this.far,(p|0)*1025+(d|0),1025,d-(d|0),p-(p|0))*.5,o<=0)return i&&(i.h=a,i.w=i.q=0),a}let l=769,c=(r|0)*l+(s|0);s-=s|0,r-=r|0;let h=2800+.05*Xc(this.base,c,l,s,r);o<35&&(h=ue(a,h,Jt(0,35,o)));let f=this.river,u=this.rapids;if(t>=-1280&&t<=5696&&e>=-12288&&e<=17792)for(let d=0;d<this.detail.length;d++){let p=this.detail[d];if(!(t<p.x||t>=p.r||e<p.z||e>=p.b)){s=(t-p.x)*p.scale,r=(e-p.z)*p.scale,l=p.w,c=(r|0)*l+(s|0),s-=s|0,r-=r|0,h+=.05*Xc(p.y,c,l,s,r),f=p.a,u=p.q;break}}if(i){i.h=h,i.w=0,i.q=0;let d=c+(s>=.5?1:0)+(r>=.5?l:0);if(f[d]>-31e3){let p=Xc(f,c,l,s,r);i.w=2600+.025*(Math.abs(p-f[d])>500?f[d]:p),i.q=u[d]/255}}if(e<-340&&e>-900){let d=t<1480?hn[0]:hn[1];Math.abs(t-d.x)<d.r+6&&Math.abs(e-d.z)<87&&(h=qd(d,t,e,h,i),i&&(i.h=h))}return this.roadCells&&e<-11543&&e>-12161&&t>3244&&t<3860&&(h=Dd(t,e,h,i)),t>-879&&t<5280&&e>-12120&&e<13157&&this.roadCells&&(h=Wd(this,t,e,h,i),e<-11540&&e>-11868&&t>3490&&t<3830&&(h=Fd(t,e,h,i))),e<-11630&&e>-12162&&t>3526&&t<3834&&this.roadCells&&(h=Ld(t,e,h,i)),h}floor(t,e){let i={};return this.sample(t,e,i),Math.max(i.h,i.w)}surface(t,e){let i={};if(this.sample(t,e,i),e<-340&&e>-1010){let o=hn[t<1480?0:1];if(Math.abs(t-o.x)<o.r+35&&e>o.z-138&&e<o.z+36&&i.w<o.y-13)return o.y-o.h}if(i.w&&i.w>i.h-.8)return i.w;if(t>3270&&t<3990&&e>-12229&&e<-11539)return Hh(pe(Ln(t,e)[1],-121,311));let{target:s,dist:r}=this.nearest(t,e);return Math.hypot(t-576,e+825)<229?e<-807?2410.4:2433:Math.hypot(t-2415,e+426)<246?e<-415?2328.5:2353:s.y}nearest(t,e){let i,s=1/0;for(let r of this.lakes){let o=Math.hypot(t-pe(t,r.minX,r.maxX),e-pe(e,r.minZ,r.maxZ));o<s&&(s=o,i=r)}return{target:i,dist:s}}};var Ux=en+`
attribute vec4 launch;
attribute vec2 life;
varying float alpha;
varying vec3 tone;
void main(){
 if(uPass>.5){alpha=0.;gl_PointSize=1.;gl_Position=vec4(2.,2.,2.,1.);return;}
 float u=fract(life.x+uTime/launch.w);
 float age=u*launch.w;
 vec3 p=position+launch.xyz*age;
 p.x+=uWind*.4*age*age;
 p.y-=4.905*age*age;
 vec4 eye=viewMatrix*vec4(p,1.);
 gl_Position=projectionMatrix*eye;
 gl_PointSize=clamp((.021+life.y*.083)*1210./max(1.,-eye.z),1.17,8.);
 alpha=sin(u*3.14159)*(.23+.61*life.y)*inv(84.,278.,-eye.z)*smoothstep(.68,6.,-eye.z);
 tone=surround(mix(vec3(.696,.849,.894),vec3(.978,.999,1.),life.y));
}`,Fx=`
varying float alpha;varying vec3 tone;
void main(){
 float m=1.-smoothstep(.18,.49,length(gl_PointCoord-.5));
 gl_FragColor=vec4(tone,m*alpha);
}`,Yc=class{constructor(t){let e=$t(781),i=t.material(Ux,Fx,{transparent:!0,depthWrite:!1});this.items=hn.map(s=>{let r=[],o=[],a=[];for(let h=0;h<59500;h++){let f=s.x+(e()-.5)*2*s.r;if(Fn(s,f)<.17&&e()<.83)continue;let u=s.y-s.h+.19;if(e()<.384){let M=.153+e()*.583,v=Oe(s,f)-(s.pearl?11.41:9.6)*Math.sqrt(M)-e()*2.08,_=s.h*(1-M),w=-(.64+e()*7.65),E=(w+Math.sqrt(w*w+2*9.81*_))/9.81;r.push(f,u+_,v),o.push((e()-.5)*4.93,w,-1.72-4.49*e(),E),a.push(e(),e()*.79);continue}let d=Oe(s,f)-(s.pearl?21.5:18.24)+2.49*e()-e()*5.12,p=e()<.23,x=p?1.45+e()*3.02:.16+e()*.44,m=1.07+6.68*e(),g=(m+Math.sqrt(m*m+2*9.81*x))/9.81;r.push(f,u+x,d+(p?2.68:0)),o.push((e()-.5)*6.61,m,-.87-4*e(),g),a.push(e(),e())}let l=new De;l.setAttribute("position",new ee(r,3)),l.setAttribute("launch",new ee(o,4)),l.setAttribute("life",new ee(a,2)),l.computeBoundingSphere(),l.boundingSphere.radius+=16;let c=new $r(l,i);return c.renderOrder=3,t.world.add(c),c})}update(t,e){for(let i of this.items){let s=i.geometry,r=s.boundingSphere;i.visible=t.distanceToSquared(r.center)<(r.radius+296)**2,i.visible&&s.setDrawRange(0,Math.round(s.attributes.position.count*[.38,.643,.878,1][e]))}}};var U=(n,t=1)=>[(n>>>16&255)*t/255,(n>>>8&255)*t/255,(n&255)*t/255],Pt=(n,t)=>[n[0]*t,n[1]*t,n[2]*t],we=(n,t,e)=>new O(n,t,e);var Jd=U(8554635),ei=U(15657694),vr=U(15908707),_r=U(11186870),Po=U(7433315);function $d(n,t,e,i,s,r){let o,a,l=s.width,c=l>3.77,h=r===8||r===10||r===11,f=U(11179642),u=U(9604998),d=x=>{let[m,g,M]=t[x],[v,,_]=t[Math.max(0,x-1)],[w,,E]=t[Math.min(t.length-1,x+1)],T=Math.max(.1,Math.hypot(w-v,E-_));return(S,y)=>we(m+S*(E-_)/T,g+y,M-S*(w-v)/T)},p=n.range;for(let x=e;x<=i;x++){let[m,g,M,v]=t[x],_=d(x),w=c&&v!==0;if(o&&!t.omit?.has(x)){let E=(b,A,P,D,z=3)=>n.quad(o(b,P),o(A,P),_(A,P),_(b,P),D,z),T=(b,A,P,D,z)=>n.quad(o(b,A),o(b,P),_(b,P),_(b,A),D,z),S=t.openSide?.get(x),y=S?.935:.958+.093*te(m*.032,M*.032);if(h)E(-l,l,0,Pt(f,y),9);else{let b=[-1,y,l],A=[1,y,l];n.quad(o(-l,0),o(l,0),_(l,0),_(-l,0),b,16,A,A,b)}for(let b of[-1,1])b!==S&&(h||E(b*(l-.665),b*(l-.51),.036,ei),E(b*l,b*(l+.58),-.057,u,9),T(b*(l+.58),-.057,-1.41,Po,15),!(a===0||v===0)&&(T(b*(l+.45),.01,-2.25,Po,15),T(b*l,.084,-.175,Po,9),E(b*l,b*(l+.47),.085,_r)));if(w&&(x%2===0||r===3||r===4)&&E(-.082,.082,.039,vr),v&&a&&(!h||r===11)){let b=(l+.16)*v;T(b,.527,.817,_r,3),E(b-.129,b+.109,.829,ei),n.fast||(T(b-.053*v,.57,.687,U(7436926),3),n.quad(o(b,.12),o(b,.8),o(b-.137,.8),o(b-.137,.12),U(6187371),3),T(b-.107*v,.093,.157,U(8357252),3))}}o=_,a=v}if(n.flush(),r===9&&i===t.length-1){let x=d(i),m=t[i],g=t[i-1],M=Math.hypot(m[0]-g[0],m[2]-g[2]),v=(w,E,T=0)=>x(w,T).add(we(E*(m[0]-g[0])/M,E*(m[1]-g[1])/M,E*(m[2]-g[2])/M)),_=(w,E,T,S,y,b,A=3)=>n.quad(v(w,T,y),v(E,T,y),v(E,S,y),v(w,S,y),b,A);for(let w=-4;w<=4;w++)_(w*.84-.212,w*.84+.212,-4.69,-1.55,.044,ei);_(-l+.6,l-.6,-6.21,-5.86,.05,ei),_(-l-.58,l+.58,0,.44,.019,U(9277578),9),n.quad(v(-l-.58,.44,.019),v(l+.58,.44,.019),v(l+.58,1.73,-.156),v(-l-.58,1.73,-.156),U(9013892),9);for(let w=-4.32;w<=4.33;w+=1.44)n.beam(v(w,.31,.012),v(w,.31,.704),.104,.091,U(4278337),3,8),n.beam(v(w,.31,.536),v(w,.31,.633),.102,.099,vr,3,8),n.beam(v(w,.31,.709),v(w,.31,.742),.097,.071,_r,24,8);n.flush()}if(!(n.fast||h||!c)){n.range=407;for(let x=e;x<i;x+=2){let m=t[x][3];if(!m||!t[x+1][3]||t.omit?.has(x+1))continue;let g=d(x),M=(l+.15)*m;if(n.beam(g(M,.084),g(M,.848),.093,.093,U(9344919),3,4),x%4===0&&(n.beam(g(M,.83),g(M,1.205),.054,.053,ei,3,4),n.beam(g(M,1.078),g(M,1.214),.065,.066,vr,3,4)),x%10===0&&!t.openSide?.get(x+1)){let v=-(l+.62)*m;n.beam(g(v,-.56),g(v,.404),.093,.093,ei,3,4),n.beam(g(v,.28),g(v,.447),.105,.105,U(10303780),3,4)}}n.flush(),n.range=p}}function Kd(n,t){let{x:e,y:i,z:s,ux:r,uz:o}=t,a=(u,d,p)=>we(e+u*o+r*p,i+d,s-u*r+o*p),l=U(1054491),c=U(2698797),h=U(9275521),f=(u,d,p)=>{let x=d*Math.PI/26;return a(u*Math.cos(x),2.69+.838*u*Math.sin(x),p)};for(let u=0;u<26;u++){let d=Pt(h,u%2?.957:1.03);n.quad(f(4.59,u,-.46),f(4.59,u+1,-.46),f(5.91,u+1,-.46),f(5.91,u,-.46),d,15),n.quad(f(4.59,u,-.46),f(4.59,u+1,-.46),f(4.59,u+1,10),f(4.59,u,10),c,9),n.quad(f(5.91,u,-.46),f(5.91,u+1,-.46),f(5.91,u+1,12),f(5.91,u,12),h,15),n.tri(a(0,2.68,6.3),f(4.59,u,6.3),f(4.59,u+1,6.3),l)}for(let u of[-1,1]){n.quad(a(u*4.59,-.32,-.46),a(u*4.59,2.69,-.46),a(u*5.91,2.69,-.46),a(u*5.91,-.32,-.46),h,15),n.quad(a(u*4.59,-.3,-.46),a(u*4.59,2.69,-.46),a(u*4.59,2.69,9),a(u*4.59,-.3,9),c,9),n.quad(a(u*5.91,-1,-.46),a(u*5.91,2.69,-.46),a(u*5.91,2.69,12),a(u*5.91,-1,12),h,15),n.quad(a(u*5.91,-11,-.45),a(u*5.91,2.69,-.45),a(u*9.81,.32,-3.2),a(u*9.81,-11,-3.2),h,15),n.quad(a(u*9.81,-11,-3.2),a(u*9.81,.32,-3.2),a(u*9.81,1.82,9),a(u*9.81,-11,9),h,15),n.quad(a(u*5.91,2.69,-.45),a(u*9.81,.32,-3.2),a(u*9.81,1.82,9),a(u*5.91,2.69,9),h,15);for(let d=0;d<8;d++){let p=.082+d*.271;n.quad(a(u*4.64,p,-.49),a(u*5.224,p+.204,-.49),a(u*5.224,p+.479,-.49),a(u*4.64,p+.275,-.49),d%2===0?U(3619114):U(14789433),3)}for(let d=1;d<6;d+=2)n.beam(a(u*3.52,4.9,d),a(u*3.52,4.9,d+.869),.072,.072,U(16772524),7,5)}n.quad(a(-4.59,-.16,6.3),a(4.59,-.16,6.3),a(4.59,2.7,6.3),a(-4.59,2.7,6.3),l),n.quad(a(-4.59,0,-.42),a(4.59,0,-.42),a(4.59,.016,6.36),a(-4.59,.016,6.36),Jd,9,Jd,l,l);for(let u of[-3.83,0,3.83]){let d=u===0?vr:ei;n.quad(a(u-.086,.034,-.31),a(u+.086,.034,-.31),a(u+.086,.04,6.29),a(u-.086,.04,6.29),d,3,d,c,c)}}function jd(n,t){let{faces:e,edges:i,axis:s,w:r}=t,o=t.ports.every(m=>m.w<2.6);for(let[m,g,M]of e)n.tri(we(...m),we(...g),we(...M),o?U(11179642):[0,.958,4.4],o?9:16);let{min:a,max:l,hypot:c,floor:h}=Math,f=(m,g,M)=>m.slice(0,3).map((v,_)=>v+(g[_]-v)*M),u=(m,g)=>c(m[0]-g[0],m[2]-g[2]),d=(m,g=.043)=>{let M=Bh(e,m[0],m[2]);return we(m[0],(M??m[1])+g,m[2])},p=(m,g,M,v)=>[m[0]+M*g,m[1],m[2]+v*g];function x(m,g,M,v){let _=u(m,g);if(_<.001)return;let w=(m[2]-g[2])/_,E=(g[0]-m[0])/_,T=(y,b)=>d(p(y,v*b/2,w,E)),S=Math.ceil(_/.76);for(let y=0;y<S;y++){let b=f(m,g,y/S),A=f(m,g,(y+1)/S);n.quad(T(b,-1),T(b,1),T(A,1),T(A,-1),M,3)}}if(r>3.77)for(let m=1;m<s.length;m+=2)x(s[m-1],s[m],vr,.161);for(let{points:m,from:g,to:M,angle:v}of i){let _=L=>{let q=m[l(L-1,0)],V=m[a(m.length-1,L+1)],K=u(q,V),j=m[L],rt=(V[2]-q[2])/K,Mt=(q[0]-V[0])/K;return L===0&&(rt=-g.d[2],Mt=g.d[0]),L===m.length-1&&(rt=M.d[2],Mt=-M.d[0]),(xt,W)=>{let X=p(j,xt,rt,Mt);return xt<0?d(X,W):we(X[0],X[1]+W,X[2])}},w=g.w>2.6&&M.w>2.6,E=v>2.24&&!o,T=_(0),S=0;for(let L=1;L<m.length;L++){let q=_(L),V=(rt,Mt,xt,W,X)=>n.quad(T(rt,xt),T(Mt,xt),q(Mt,xt),q(rt,xt),W,X),K=(rt,Mt,xt,W,X)=>n.quad(T(rt,xt),T(rt,Mt),q(rt,Mt),q(rt,xt),W,X);(w||g.w>2.6&&L<m.length*.62||M.w>2.6&&L>m.length*.38)&&V(-.665,-.51,.046,ei,3);let j=v<1.08?.26:.51;K(j,-3.1,.071,Po,15),K(0,-.21,.073,Po,9),V(0,j,.073,E?_r:v<1.08&&L%4<2?vr:U(10263701),9),E&&(K(.171,.532,.821,_r,24),V(.055,.277,.825,ei,3),u(m[L],m[S])>3.46&&(n.beam(q(.17,.073),q(.17,.834),.083,.078,_r,3,4),S=L)),T=q}if(!w||v>1.03)continue;let y=-g.d[0]-M.d[0],b=-g.d[2]-M.d[2],A=c(y,b),P=y/A,D=b/A,z=m[0];for(let L of m)(L[0]-z[0])*P+(L[2]-z[2])*D>0&&(z=L);let H=(L,q)=>p(p(z,L,P,D),q,-D,P),N=1;for(;N<14;N+=.5){let L=H(N,0);if(!Bh(e,L[0],L[2])||s.some(q=>u(q,L)<2.68))break}if(N<4)continue;let Z=a(1.28,N*.15);for(let L of[-1,1])x(H(.6,Z*L),H(N,0),ei,.165);for(let L=1.41;L<N-2.14;L+=1.62){let q=Z*(N-L)/(N-.6);for(let V of[-1,1])x(H(L,q*V),H(L+.6,0),ei,.207)}}n.flush()}var{cos:ni,sin:Ji,PI:bs}=Math;function $i(n,t,e){let i=$t(713042);function s(a,l,c,h,f,u,d,p,x){let m=ni(h),g=Ji(h),M=c*p,v=(N,Z,L)=>t(a+N*M*m+L*c*g,Z*c-.039,l+L*c*m-N*M*g),_=U(f),w=U(i()<.54?2107188:3687763),E=U(2235417),T=U(12288091),S=U(i()<.38?14868441:2303272),y=U(d||f),b=(N,Z,L,q,V)=>n.beam(v(...N),v(...Z),L*M,q*M,V,1,7),A=(N,Z,L,q,V)=>({u:N,y:Z,d:L,rx:q,rz:V}),P=(N,Z,L=9)=>{n.fast&&(L=Math.min(L,5));let q;for(let V of N){let K=[];for(let j=0;j<L;j++){let rt=2*bs*j/L,Mt=v(V.u+V.rx*ni(rt),V.y,V.d+V.rz*Ji(rt));K.push([Mt,Pt(Z,.688+.206*ni(rt-.56)+.132*V.y)])}if(q)for(let j=0;j<L;j++){let rt=(j+1)%L;n.quad(q[j][0],q[rt][0],K[rt][0],K[j][0],q[j][1],1,q[rt][1],K[rt][1],K[j][1])}q=K}};function D(N,Z,L,q,V,K,j,rt=4){if(n.fast){if(q<.093)return;rt=2}let Mt=[];for(let xt=0;xt<=rt;xt++){let W=(xt/rt-.5)*bs;Mt.push(A(N,Z+V*Ji(W),L,q*ni(W),K*ni(W)))}P(Mt,j,8)}let z=v(.01,.009,0);for(let N=0;N<12;N++){let Z=bs*N/6,L=bs*(N+1)/6,q=U(3224632),V=U(l<-8?7895932:4277059);n.tri(z,v(.289*ni(Z),.009,.46*Ji(Z)),v(.289*ni(L),.009,.46*Ji(L)),q,1,V,V)}let H=x*(.147+i()*.172);for(let N of[-1,1]){let Z=N*H,L=[N*.097,.878,-.059],q=[N*.106,.511,Z*.46+.082],V=[N*.122,.113,Z];b(L,q,.102,.085,w),b(q,V,.085,.062,w),D(...q,.084,.087,.084,w,3),D(N*.119,.07,Z+.049,.077,.072,.151,S,4),b([N*.121,.04,Z-.054],[N*.121,.046,Z+.17],.028,.035,U(13881035))}if(P([A(0,.807,-.033,.192,.154),A(0,.88,-.034,.214,.155),A(0,1.046,.001,.19,.142),A(0,1.318,.032,.229,.143),A(0,1.42,.049,.188,.124),A(0,1.468,.043,.096,.09)],_),d){D(0,1.143,-.16,.212,.294,.135,y,6),D(0,1.082,-.265,.166,.181,.056,Pt(y,.82),4);for(let N of[-1,1])b([N*.14,1.36,-.151],[N*.128,1.439,.039],.027,.03,Pt(y,.48)),b([N*.126,1.44,.036],[N*.15,1.154,.145],.026,.024,Pt(y,.57))}for(let N of[-1,1]){let Z=[N*.197,1.325,.029],L=[N*.263,1.106,-.057-N*H*.38],q=[N*.235,.885,.093-N*H*.73];D(...Z,.085,.092,.084,_,4),b(Z,L,.087,.076,_),D(...L,.074,.074,.079,_,4),b(L,q,.074,.055,_),D(q[0],q[1]-.043,q[2]+.017,.044,.078,.054,T,3)}b([0,1.39,.046],[0,1.56,.062],.078,.076,T),D(0,1.575,.067,.102,.145,.116,T,5),D(0,1.615,.03,.112,.136,.116,E,5),D(0,1.402,-.058,.156,.093,.161,Pt(_,.77)),u&&(D(0,1.685,.056,.132,.094,.137,U(u),5),D(0,1.656,.097,.158,.021,.201,U(u),3))}if(e){for(let a of e)s(...a);n.flush();return}[[-8.34,-13.5,.99,.275,2503747,14473928,3560812,1.01,1],[-9.49,-11.36,.92,.19,3237761,12684610,9092423,.91,-.74],[-10.32,-12.1,.676,.34,12394802,14034984,null,.96,.812],[-6.121,-10.77,1.037,.027,4542558,null,2239792,.93,.83],[-6.866,-10.86,.95,.35,14860706,7874869,10766387,1.03,-.64],[-11.004,-8.17,.917,.24,14930362,null,4401185,1,.22],[-12.472,-7.33,1.096,-.08,4286550,2764847,2503240,1.15,.81],[-5.034,-1.221,.954,-.39,9778497,15131074,10249784,.946,.67],[-4.1,.14,1,-.646,2106423,null,6514789,1.19,-.59],[-14.5,-4.33,1.05,.23,11249304,null,5197659,1.04,.55],[-15.52,-3.71,.94,.46,5010067,3034453,null,1.11,-.44],[-19.14,-2.4,.96,.55,13394474,null,3623009,1.11,.18]].forEach(a=>s(...a));let o=[12758413,3555928,9539965,3233658,6314603,2171705,12398905,7753800,6722186];for(let a=0;a<24;a++){let l=-8.69-3.22*(a%4);(a===3||a===13)&&(l=2.58),s(l,10.5+1.93*Math.floor(a/4)+i()*.36,.89+i()*.17,(i()-.5)*.84,o[a%9],a%4===2?14540237:null,a%3===0?3752002:null,.83+.29*i(),i()-.5)}n.flush()}function Zc(n,t,e,i){let s=$t(i),r=[2698561,12684600,14172455,7038297,2106156,4677745,3630214,6846046,9647154,14669763,2371380,1916233,2367017,7546948,3818309,12687476];for(let[o,a,l,c]of e){let g=function(y,b,A=6){let P;for(let[D,z,H,N,Z]of y){let L=[];for(let q=0;q<A;q++){let V=q*2*bs/A;L.push([m(z*ni(V),D,N+H*Ji(V)),Pt(b,(.83+.187*ni(V-.47))*Z)])}if(P)for(let q=0;q<A;q++){let V=(q+1)%A;n.quad(P[q][0],P[V][0],L[V][0],L[q][0],P[q][1],1,P[V][1],L[V][1],L[q][1])}P=L}},h=.856+s()*.232;s()<.06&&(h*=.74);let f=U(r[Math.floor(s()*r.length)]),u=s(),d=ni(c),p=Ji(c),x=h*(.82+s()*.286),m=(y,b,A)=>t(o+y*x*d+A*h*p,a+b*h,l+A*h*d-y*x*p),M=U(s()<.63?2369845:3686733),v=(s()-.5)*.18,_=u<.29?U(u<.152?15324855:12988198):U(2629404),w=s()<.45,E=U(s()<.68?2961974:8083256),T=n.fast?4:6;for(let y of[-1,1])n.beam(m(.127*y,.023,y*v),m(.106*y,.88,-.026),.074*x,.102*x,M,1,T),n.fast||n.beam(m(.128*y,.067,y*v-.04),m(.13*y,.061,y*v+.172),.092*x,.068*x,u>.56?U(13223873):U(1513759),1,5),n.beam(m(.265*y,.92,.078+v*y),m(.198*y,1.38,0),.062*x,.1*x,f,1,T);g([[.8,.23,.162,-.029,.75],[1.37,.251,.186,.02,1],[1.493,.103,.083,.051,1.13]],f,T);let S=U(13143397);if(!n.fast){n.beam(m(0,1.46,.089),m(0,1.641,.094),h*.081,h*.126,S,1,7),w&&g([[.914,.148,.07,-.193,.79],[1.296,.193,.112,-.169,1.27],[1.362,.124,.035,-.187,1.25]],E,5);let y=m(0,.018,0);for(let b=0;b<7;b++){let A=P=>m(.31*ni(2*bs*P/7),.017,.378*Ji(2*bs*P/7));n.tri(y,A(b),A(b+1),U(2435109),1,U(6316124),U(6316124))}}g([[1.469,.088,.092,-.007,.71],[1.636,.133,.143,.028,.991],[1.727,.072,.08,.043,1.17],[1.744,.004,.005,.05,1.2]],_,T)}n.flush()}var{sin:me,cos:Zh,abs:TM,max:Nx,min:Ox,pow:$c}=Math;function tp(n,t,e){let i=t-n.x,s=Jt(.46,.99,e),r=(.02+2.992*te(t*.168,e*4.17)-1.36*te(t*.49,e*13.7))*(.31+me(e*3.14)),o=te(t*.075+1.43,e*.67),a=Jt(.32,.73,o+.27*te(t*.31,e*2.12)-.17),l=Jt(.395,.72,te(t*.12+9.2,142)),c=.57+.23*te(t*.06,148),h=Jt(c-.063,c+.061,e);r+=l*(n.pearl?3.4:3.06)*h;let f=Jt(.57,.92,e+te(t*.16,e*.6)*.22);r+=(n.pearl?3.89:2.41)*a*Jt(.1,.6,e)+f*(1.14+3.88*te(t*.089,3.12)),r+=.41*me(e*15.56+t*.25)+.16*me(e*31.7+t*.71);let u=me(t*.914+1.6)*.56+me(.232*t)*.84;return n.pearl?-1.34+3.82*Math.sqrt(e)+3.22*e+7.44*$c(e,4)+u*(.11+e)+r+Jt(.29,.39,e)*(.53+1.25*te(t*.094,9.13)):-1.35+4.29*Math.sqrt(e)+1.44*e+(.6+me(.059*i)*.47)*s*3.77+4.67*$c(e,5)+u*e+r}function Qd(n,t,e){let i=te(t*.21,e*.7),s=tp(n,t,e);return we(t,n.y+(.66+.88*(i-.5)-Fn(n,t)*.97)*(1-e)-n.h*e,Oe(n,t)-s)}function Bx(n,t,e){let i=te(t*.34,e*6.54),s=te(t*.103+3.17,e*1.713),r=me(21*t+.31*me(e*4)),o=pe(s*.83+me(t*.56+e*1.4)*.22+te(t*.89,e*12)*.37),l=e<.09||s<.21&&i>.3?U(6774824):[.231+.42*o,.228+.274*o,.163+.181*o],c=(Oe(n,t+.24)-Oe(n,t-.24))*.42;return Pt(l,(.48+i*.77+.056*r)*(.91+pe(.54+c)*.32)*(.79+.27*te(t*.57,e*32)))}function Jc(n,t,e,i,s,r,o){let a=n.fast?5:7+Math.floor(o*4),l=U(o>.58?9203794:o>.21?7693135:6640448,.71+o*.49),c=n.fast?[[-1,.93],[.172,1.03],[.627,0]]:[[-1,.73],[-.18,1.11],[.283,.976],[.623,.57],[.66,0]],h=[];for(let f=0;f<c.length;f++){let[u,d]=c[f],p=[];for(let x=0;x<a;x++){let m=x*Math.PI*2/a,g=.71+te(o+x*3.17,u*1.47)*.46,M=we(e+r*(d*Zh(m)*g+u*.231),s+r*(u+.314*(te(x*1.7,o*7.3)-.5)*(f===4?0:1)),i+r*d*me(m)*g*.81),v=pe(.31+.72*u-.43*Zh(m)+.05*me(m)),_=Pt(l,.58+.64*v);p.push([M,_])}if(f>0)for(let x=0;x<a;x++){let m=(x+1)%a;n.quad(h[x][0],h[m][0],p[m][0],p[x][0],h[x][1],11,h[m][1],p[m][1],p[x][1])}h=p}}function ep(n,t,e){let i=$t(t.pearl?4400:8821),s=t.x-t.r,r=t.x+t.r,o=null,a=Math.ceil(2*t.r/.47);for(let u=0;u<=a;u++){let d=ue(s,r,u/a),p=[];for(let x=-1;x<=28;x++){if(n.fast&&(u%3!==0&&u!==a||x>0&&x<26&&x%2!==0)){x>0&&x<26&&(i(),i(),i());continue}let m=pe(x/26),g=Qd(t,d,m);x<0&&(g.z+=4.78,g.y=t.y-.48+.15*me(d*.8)),x>26&&(g.y-=.78*(x-26),g.z-=4.87*(x-26)),x>0&&x<26&&(g.x+=(i()-.5)*.31,g.y+=(i()-.5)*.47,g.z+=.22*(i()-.5)),p.push([g,Bx(t,d,m)])}if(p.length){if(o)for(let x=0;x<p.length-1;x++){let[m,g]=o[x],[M,v]=o[x+1],[_,w]=p[x+1],[E,T]=p[x];n.quad(m,M,_,E,g,11,v,w,T)}o=p}}n.flush();let l=n.mat;n.mat=e;let c=(u,d,p,x,m,g,M,v)=>{let _=n.fast?x===13?1:pe(Math.ceil(d*.855),2,4):pe(Math.ceil(d*1.94),2,10),w=n.fast?12:26,E=Oe(t,u),T=.3+i()*.37,S=g+(.61+i()*.66),y=i()*6.28;if(n.fast&&x===13&&d<.22)return;let b=[];for(let A=-2;A<=w;A++){let P=pe(A/w),D=P*P,z=m*D+v*.49*P*me(P*9+y)+P*(.18+.16*P)*me(P*16.87+y),H=me(P*10+y*3.3)*.14+me(P*27+y)*.079,N=d*(.383+.165*P+.36*D+H+.095*me(P*8+y))*(A<0?1.21:1)*(x===13?1.26:1),Z=t.y+.31+T*.61+.18*me(y)-.2*P-D*t.h*M,L=[];for(let q=0;q<=_;q++){let V=q/_,K=2*V-1,j=u+z+K*N+.65*D*me(3.7*V+7.412*P+y)+.08*me(12.48*V+3.91*P+y),rt=Oe(t,u+K*N*.73),Mt=ue(rt,E,.57*P),xt=A<0?A*1.715:S*P+(t.pearl?3.23:2.2)*D*D,W=tp(t,j,pe(D*M-.012)),X=Jt(.09,1.1,Fn(t,u)),it=x===12?.694:1.185,mt=Mt-Oe(t,j)+W+it+.39*X+.49*me(y+D*8.916+5*V);xt=Nx(xt,mt*Jt(.05,.36,D)+(1-Jt(.05,.36,D))*Ox(xt,mt));let ft=Mt-xt-(1-K*K)*.268+me(13*V+y+D*9.4)*(.19+.58*D),It=we(j,Z+.21*me(V*8+y)*(1-P)-(A===-2?.51:0),ft);L.push([It,[V,A/w,p]])}if(b.length)for(let q=0;q<_;q++){let[V,K]=b[q],[j,rt]=b[q+1],[Mt,xt]=L[q+1],[W,X]=L[q];n.quad(V,j,Mt,W,K,x,rt,xt,X)}b=L}};for(let u=s+.7;u<r-1;){let d=i(),p=Fn(t,u),x=(t.pearl?.88:.391)+d*d*(t.pearl?4.14:3.39),m=u+x*.5,g=Fn(t,m),M=g<(t.pearl?.243:.285),v=x*(.52+.41*i())+.081+1.055*(1-pe(g*1.16));if(!M||i()<.135){let _=(i()-.5)*8.63,w=(t.pearl?6.57:4.27)+2.81*i()+1.42*g,E=i()*81.2,T=1+Math.floor(i()*3.21);c(m,x*(.662+.72*g)*(t.pearl?1:.86),E,12,_,w,1.112,1);for(let S=0;S<T;S++){let y=i()-.5;c(m+x*y,x*(.061+.278*i()),E+S*3.478,13,_+y*6.19,w*(1.04+.13*i()),1.082,y*2)}}u+=v*(t.pearl?1.047:1.11)}n.flush(),n.mat=l;let h=t.y-t.h,f=$t(t.pearl?2271:2297);for(let u=0;u<77;u++){let d=s+(r-s)*f(),p=Oe(t,d)-13-f()*6,x=te(d*.12+9.2,142),m=.71+$c(f(),1.68)*2.68;x<.36&&(m*=.59);for(let g=0;g<6;g++){let M=d+(f()-.5)*m*2.63,v=p+(.53-f())*m*1.64,_=m*(.51+.77*f()),w=h+_*(.468-(p-v)*.115);Jc(n,t,M,v,w,_,f())}}for(let u=0;u<139;u++){let d=s+i()*(r-s),p=.547+.439*i(),x=Qd(t,d,p),m=.52+1.59*i()+1.76*Jt(.52,.91,p);Jc(n,t,d,x.z+.37*m,x.y-.16*m,m,i())}n.flush();for(let u=0;u<147;u++){let d=s+i()*(r-s),p=.178+$c(i(),2.38)*3.05,x=Oe(t,d)-13.84-i()*24-p*.65;if(Jc(n,t,d,x,h-.12-p*.148,p,i()),p>1.25)for(let m=0;m<4;m++)Jc(n,t,d+(i()-.5)*3*p,x-1.27*p*i(),h-.14,p*(.23+i()*.43),i())}n.flush(),n.mat=e;for(let u=0;u<98;u++){let d=s+(r-s)*i(),p=Oe(t,d),x=11+i()*26,m=i()*26+13,g=p-(t.pearl?17:15)-i()*5.1;for(let M=0;M<7;M++){let v=M*Math.PI*2/7,_=(M+1)*Math.PI*2/7,w=E=>we(d+x*.5*Zh(E),h+.08+.26*me(d*.192+(g+m*.51*me(E))*.04),g+m*.51*me(E));n.tri(we(d,h+.148,g),w(v),w(_),[.254,0,0],14,[.823,0,0],[.81,0,0])}}n.flush(),n.mat=l}var Jh=[[[[-6684,1125],[-6700,1207],[-6652,1293],[-6562,1380],[-6450,1463],[-6336,1536],[-6046,1715],[-6013,1730],[-6e3,1738],[-6007,1739],[-6033,1732],[-6078,1717],[-6126,1736],[-6153,1764],[-6159,1801],[-6143,1849],[-6106,1905],[-6017,2024],[-5919,2113],[-5803,2177],[-5661,2217],[-5486,2235],[-5327,2266],[-5199,2280],[-5092,2271],[-4999,2235],[-4911,2166],[-4736,2125],[-4753,2179],[-4755,2221],[-4742,2249],[-4716,2265],[-4674,2268],[-4500,2249],[-4334,2183],[-4185,2087],[-4062,1977],[-3974,1870],[-3948,1825],[-3942,1773],[-3954,1715],[-3985,1650],[-4035,1579],[-4180,1395],[-4323,1230],[-4471,1092],[-4631,994],[-4809,944],[-4895,944],[-4960,960],[-5007,995],[-5039,1050],[-5058,1126],[-5068,1247],[-5080,1366],[-5094,1484],[-5111,1601],[-5131,1716],[-5348,1550],[-5574,1388],[-5806,1241],[-6038,1120],[-6267,1035],[-6389,1016],[-6491,1015],[-6575,1032],[-6640,1067],[-6686,1120],[-6220,1390],[-6134,1469],[-6022,1545],[-5882,1619],[-5714,1691],[-5520,1760],[-5673,1626],[-5819,1520],[-5959,1442],[-6093,1392],[-6220,1370],[-5950,1820],[-5862,1858],[-5757,1896],[-5640,1932],[-5516,1961],[-5390,1980],[-5496,1927],[-5604,1881],[-5716,1841],[-5832,1807],[-5950,1780],[-4680,2100],[-4533,2051],[-4412,1986],[-4326,1898],[-4289,1785],[-4310,1640],[-4348,1542],[-4408,1454],[-4488,1378],[-4588,1314],[-4710,1260],[-4740,1326],[-4728,1478],[-4698,1680],[-4674,1899]],[54,101,100,90,104,103,102,101,54,57,58,59,59,60,61,61,62,63,63,64,65,65,66,67,0,1,2,2,3,68,69,68,3,3,4,5,5,6,7,10,11,12,12,13,14,14,79,89,80,79,14,14,15,16,16,17,18,18,19,20,21,22,23,23,24,25,27,28,29,29,30,31,31,32,33,33,34,35,35,36,37,37,38,39,39,40,41,41,42,43,43,44,45,45,46,47,47,48,49,49,50,51,51,52,53,53,54,100,90,103,102,102,54,55,57,59,61,61,63,65,65,67,0,0,2,68,70,69,3,3,5,7,9,10,12,12,14,89,81,80,14,14,16,18,18,20,21,21,23,25,27,29,31,31,33,35,35,37,39,39,41,43,43,45,47,47,49,51,51,53,100,90,102,55,57,61,65,65,0,68,71,70,3,3,7,8,9,12,89,82,81,14,14,18,21,21,25,26,27,31,35,35,39,43,43,47,51,51,100,99,90,55,56,65,68,78,72,71,3,8,9,89,82,14,21,21,26,27,43,51,99,90,56,57,65,78,77,72,3,8,8,89,88,83,82,21,43,99,98,90,57,65,65,77,76,73,72,8,8,88,87,84,83,21,43,98,97,90,65,76,73,8,87,84,21,27,43,97,96,90,76,75,73,87,86,85,84,27,43,96,95,90,75,74,73,86,85,35,43,95,90,74,73,73,85,27,35,95,94,90,73,27,35,94,93,91,90,27,35,93,92,91,27,35,35,92,91],[[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,0],[68,69,70,71,72,73,74,75,76,77,78,68],[79,80,81,82,83,84,85,86,87,88,89,79],[90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,90]]],[[[-753,2103],[-767,2201],[-732,2319],[-660,2442],[-560,2556],[-443,2645],[-387,2667],[-325,2681],[-257,2688],[-183,2686],[-104,2677],[-79,2622],[-118,2610],[-159,2594],[-202,2573],[-246,2549],[-292,2520],[-184,2537],[-92,2560],[-15,2595],[48,2651],[99,2735],[157,2822],[227,2878],[310,2905],[406,2902],[514,2869],[605,2814],[773,2802],[932,2784],[1073,2757],[1186,2721],[1263,2676],[1309,2601],[1323,2539],[1306,2489],[1257,2452],[1177,2427],[847,2383],[804,2368],[785,2351],[790,2331],[819,2309],[872,2284],[909,2253],[922,2217],[911,2176],[877,2130],[819,2079],[706,2038],[744,1991],[790,1933],[822,1869],[814,1805],[744,1745],[641,1685],[698,1662],[736,1630],[754,1590],[752,1540],[731,1482],[737,1394],[868,1298],[1015,1219],[1149,1130],[1238,1008],[1253,827],[822,885],[788,893],[768,884],[763,860],[771,820],[793,764],[780,609],[839,544],[888,480],[922,419],[937,365],[928,320],[866,306],[844,253],[822,215],[798,192],[774,185],[750,193],[702,233],[665,274],[633,314],[600,350],[559,378],[418,365],[388,305],[373,233],[360,166],[334,117],[280,103],[219,88],[164,86],[117,97],[77,121],[44,159],[-97,174],[-211,168],[-302,161],[-372,174],[-427,227],[-439,266],[-431,306],[-401,346],[-351,386],[-280,427],[-67,468],[-127,497],[-192,510],[-262,506],[-337,486],[-416,449],[-556,398],[-674,409],[-758,476],[-794,591],[-771,749],[-723,908],[-647,1024],[-552,1110],[-448,1181],[-344,1254],[-301,1372],[-281,1522],[-278,1681],[-285,1826],[-295,1936],[-357,1959],[-386,1997],[-385,2045],[-356,2098],[-301,2152],[-259,2267],[-325,2229],[-396,2159],[-474,2084],[-562,2030],[-661,2025],[-686,2030],[-707,2040],[-724,2055],[-738,2076],[-748,2102],[-200,2300],[-97,2363],[7,2394],[110,2409],[212,2426],[310,2460],[490,2550],[510,2420],[358,2353],[212,2328],[72,2320],[-62,2302],[-190,2250],[610,2610],[860,2570],[800,2539],[746,2511],[700,2485],[662,2461],[630,2440],[180,2100],[204,2137],[238,2167],[280,2191],[330,2209],[390,2220],[400,2140],[366,2116],[326,2100],[282,2092],[234,2092],[90,1910],[127,1938],[173,1960],[229,1974],[295,1980],[370,1980],[337,1944],[295,1914],[243,1892],[181,1878],[110,1870],[90,1620],[118,1652],[156,1674],[202,1688],[256,1694],[320,1690],[288,1658],[250,1632],[204,1614],[150,1604],[90,1600],[60,1300],[97,1337],[145,1367],[203,1391],[271,1409],[350,1420],[307,1372],[257,1332],[201,1300],[139,1276],[70,1260],[420,1130],[477,1129],[529,1119],[575,1099],[615,1069],[650,1030],[599,1034],[551,1046],[505,1066],[461,1094],[-570,630],[-518,714],[-458,790],[-390,858],[-314,918],[-230,970],[-266,896],[-318,824],[-386,756],[-470,692],[-30,530],[28,559],[76,567],[112,553],[136,517],[150,460],[140,360],[72,373],[22,397],[-12,431],[-30,475],[410,590],[439,615],[477,641],[525,669],[583,699],[650,730],[604,666],[572,602],[552,538],[544,474],[550,410],[480,410]],[167,166,165,165,164,163,161,19,20,20,21,22,22,23,24,24,25,26,27,28,29,29,30,31,31,32,33,33,34,35,35,36,37,42,43,44,44,45,46,46,47,48,49,50,51,51,52,53,53,54,55,55,56,57,57,58,59,62,63,64,64,65,66,66,67,68,71,72,73,73,74,75,75,76,77,77,78,79,79,80,81,81,82,83,83,84,85,85,86,87,92,93,94,94,95,96,96,97,98,98,99,100,102,103,104,104,105,106,106,107,108,108,109,110,115,116,117,117,118,119,119,120,232,233,232,120,253,252,251,251,250,249,244,243,120,222,120,121,121,122,123,212,124,125,125,126,201,202,201,126,127,128,190,191,190,128,130,131,179,180,179,131,131,132,133,133,134,135,135,168,178,169,168,135,138,139,140,140,141,142,142,143,144,144,145,146,147,0,1,160,159,158,154,153,152,152,151,150,149,148,1,1,2,3,3,4,5,5,6,7,7,8,9,9,10,11,167,165,163,161,20,22,22,24,26,27,29,31,31,33,35,35,37,38,42,44,46,46,48,49,49,51,53,55,57,59,62,64,66,70,71,73,73,75,77,79,81,83,83,85,87,91,92,94,94,96,98,101,102,104,104,106,108,108,110,111,115,117,119,234,233,120,253,251,249,245,244,120,222,121,123,123,124,212,213,212,125,125,201,211,203,202,126,126,127,190,192,191,128,129,130,179,181,180,131,131,133,135,170,169,135,138,140,142,142,144,146,146,147,1,160,158,157,154,152,150,150,149,1,1,3,5,5,7,9,9,11,12,18,19,161,167,163,162,162,161,22,22,26,27,27,31,35,41,42,46,49,53,55,55,59,60,61,62,66,73,77,79,79,83,87,91,94,98,101,104,108,114,115,119,234,120,243,253,249,248,246,245,120,123,212,221,213,125,211,204,203,126,126,190,200,192,128,129,129,179,189,182,181,131,131,135,178,171,170,135,138,142,146,146,1,148,160,157,156,154,150,1,1,5,9,9,12,13,17,18,161,162,22,27,41,46,49,55,60,61,61,66,68,73,79,87,90,91,98,100,101,108,114,119,232,235,234,243,247,246,120,123,221,220,214,213,211,205,204,126,126,200,199,193,192,129,129,189,188,183,182,131,131,178,177,172,171,135,137,138,146,9,13,14,16,17,161,162,27,35,40,41,49,55,61,68,70,73,87,90,98,100,100,108,111,113,114,232,236,235,243,248,247,120,123,220,219,214,211,210,205,126,199,194,193,129,129,188,187,183,131,177,173,172,135,137,146,148,9,14,15,167,162,35,55,68,69,70,87,88,112,113,232,237,236,243,248,120,222,223,222,123,123,219,218,214,210,209,206,205,199,194,129,187,184,183,177,173,135,136,136,137,148,9,15,16,167,35,38,55,69,70,70,88,89,111,112,232,238,237,243,248,222,231,224,223,123,123,218,217,215,214,209,206,199,198,195,194,187,184,177,176,136,148,160,1,9,16,167,38,39,111,232,242,238,243,254,248,231,230,225,224,123,215,209,208,206,198,197,195,187,186,184,176,175,173,136,160,154,1,16,167,39,40,100,111,242,238,254,253,248,230,229,226,225,123,216,215,208,206,197,196,195,186,185,184,175,174,173,160,156,154,16,161,167,40,49,100,242,241,248,229,228,227,226,123,216,208,207,206,196,195,195,185,184,173,156,155,155,154,161,167,49,55,100,241,240,248,228,227,227,123,217,216,207,206,206,195,184,174,173,155,155,161,167,100,240,239,248,227,217,217,216,206,206,184,174,174,155,167,100,239,238,217,206,174,174,167,55,90,100,238,217,174,55,89,90,238,217,55,70,89,238,253,248,217,70,70,89,253,253,248,70],[[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,0],[148,149,150,151,152,153,154,155,156,157,158,159,160,148],[161,162,163,164,165,166,167,161],[168,169,170,171,172,173,174,175,176,177,178,168],[179,180,181,182,183,184,185,186,187,188,189,179],[190,191,192,193,194,195,196,197,198,199,200,190],[201,202,203,204,205,206,207,208,209,210,211,201],[212,213,214,215,216,217,218,219,220,221,212],[222,223,224,225,226,227,228,229,230,231,222],[232,233,234,235,236,237,238,239,240,241,242,232],[243,244,245,246,247,248,249,250,251,252,253,254,243]]],[[[4353,684],[4398,961],[4455,1246],[4524,1539],[4604,1841],[4696,2151],[4715,2227],[4761,2255],[4815,2241],[4858,2187],[4872,2100],[4884,2029],[4868,1967],[4843,1911],[4824,1859],[4831,1809],[4853,1801],[4878,1814],[4907,1848],[4939,1901],[4974,1976],[4993,1995],[5014,2007],[5038,2011],[5065,2007],[5095,1996],[5213,1990],[5240,2004],[5261,2031],[5277,2071],[5287,2125],[5292,2193],[5227,2372],[5217,2399],[5228,2423],[5258,2442],[5308,2456],[5378,2467],[5407,2472],[5431,2467],[5449,2453],[5461,2429],[5467,2396],[5581,2097],[5647,2094],[5713,2101],[5779,2116],[5847,2140],[5915,2173],[6010,2328],[6068,2407],[6140,2447],[6213,2447],[6272,2407],[6302,2327],[6314,2299],[6334,2281],[6360,2272],[6394,2272],[6435,2281],[6539,2302],[6616,2297],[6660,2268],[6668,2218],[6636,2150],[6588,2105],[6504,2068],[6406,2029],[6313,1979],[6245,1908],[6192,1821],[6141,1725],[6092,1621],[6046,1508],[6001,1387],[6034,1323],[6062,1248],[6083,1164],[6098,1069],[6107,964],[6206,673],[6276,628],[6320,583],[6339,538],[6333,492],[6302,446],[6173,298],[6149,221],[6136,154],[6118,96],[6078,51],[5999,19],[5942,9],[5891,12],[5849,27],[5814,55],[5786,96],[5850,268],[5798,304],[5746,318],[5696,308],[5646,276],[5598,220],[5550,166],[5498,142],[5445,148],[5395,184],[5352,252],[5226,373],[5128,443],[5086,510],[5099,572],[5168,632],[5293,687],[5365,795],[5433,914],[5497,1043],[5558,1183],[5614,1333],[5516,1273],[5427,1231],[5348,1209],[5279,1205],[5219,1220],[5187,1259],[5195,1305],[5238,1353],[5313,1394],[5415,1421],[5440,1504],[5250,1518],[5236,1612],[5207,1680],[5163,1718],[5103,1719],[5026,1681],[4970,1565],[4919,1435],[4873,1292],[4832,1135],[4796,965],[4787,558],[4805,471],[4807,401],[4791,350],[4759,317],[4709,302],[4650,282],[4605,296],[4568,336],[4531,396],[4488,470],[4660,1010],[4677,1196],[4702,1368],[4731,1519],[4758,1645],[4780,1740],[4817,1713],[4841,1679],[4851,1639],[4847,1593],[4830,1540],[4807,1394],[4779,1268],[4745,1162],[4705,1076],[5630,1800],[5683,1865],[5751,1903],[5823,1915],[5886,1901],[5930,1860],[5900,1750],[5790,1160],[5900,1120],[5930,1040],[5899,1045],[5869,1059],[5841,1083],[5815,1117],[5600,710],[5612,740],[5630,768],[5656,792],[5690,812],[5730,830],[5710,730],[5650,700],[5850,650],[5883,650],[5909,642],[5929,626],[5943,602],[5950,570],[5924,560],[5900,564],[5880,580],[5864,608]],[189,112,113,113,181,188,182,181,113,174,116,117,118,119,120,120,121,122,122,123,124,124,125,126,126,127,128,129,130,131,141,142,143,143,144,145,146,147,148,148,149,150,151,0,1,163,162,161,157,167,173,168,167,157,152,1,2,2,3,4,5,6,7,7,8,9,10,11,12,19,20,21,21,22,23,23,24,25,31,32,33,33,34,35,35,36,37,37,38,39,39,40,41,48,49,50,50,51,52,52,53,54,58,59,60,60,61,62,62,63,64,64,65,66,74,75,76,76,77,78,80,81,82,82,83,84,84,85,86,87,88,89,89,90,91,91,92,93,93,94,95,95,96,97,101,102,103,103,104,105,105,106,107,108,109,110,110,111,112,112,189,198,190,189,113,183,182,113,174,117,118,118,120,122,122,124,126,129,131,132,141,143,145,145,146,148,148,150,151,151,1,152,169,168,157,153,152,2,2,4,5,5,7,9,9,10,12,19,21,23,31,33,35,35,37,39,39,41,42,48,50,52,52,54,55,58,60,62,62,64,66,74,76,78,80,82,84,87,89,91,91,93,95,101,103,105,107,108,110,110,112,198,190,113,188,184,183,113,115,116,174,175,174,118,118,122,126,129,132,133,140,141,145,145,148,151,151,152,166,154,153,2,2,5,9,9,12,13,18,19,23,31,35,39,39,42,43,48,52,55,57,58,62,62,66,67,74,78,79,80,84,86,86,87,91,91,95,97,100,101,105,107,110,198,190,188,187,185,184,113,114,115,174,118,126,128,140,145,151,151,166,165,155,154,2,2,9,13,18,23,25,30,31,39,47,48,55,57,62,67,79,80,86,86,91,97,100,105,107,107,198,197,191,190,187,186,185,113,113,114,174,118,128,129,139,140,151,156,155,2,2,13,14,17,18,25,29,30,39,46,47,55,56,57,67,74,79,86,86,97,98,99,100,107,107,197,196,191,187,186,186,113,174,175,118,129,138,139,151,157,156,2,17,25,26,28,29,39,46,55,56,56,67,68,86,98,99,99,107,196,192,191,186,186,174,180,137,138,151,157,2,14,17,26,27,28,39,43,46,56,68,86,99,196,192,186,180,136,137,151,158,157,173,157,14,15,27,28,43,45,46,68,86,196,195,193,192,180,136,151,165,157,15,16,17,27,43,44,45,68,86,195,194,193,180,179,135,136,165,169,157,16,16,17,43,43,44,68,74,86,194,194,193,179,135,165,164,170,169,16,16,43,68,194,179,178,135,164,163,170,16,68,194,178,177,135,163,161,171,170,68,194,177,176,134,135,161,172,171,68,74,194,176,134,161,160,173,172,68,74,176,175,134,160,159,173,68,69,73,74,175,134,159,158,173,69,70,73,175,129,134,158,173,173,70,71,72,73,129,133,134,173,173,71,72,72,129,133,133,173,72],[[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,0],[152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,152],[167,168,169,170,171,172,173,167],[174,175,176,177,178,179,180,174],[181,182,183,184,185,186,187,188,181],[189,190,191,192,193,194,195,196,197,198,189]]]];var np={\u68C0:[[[-38,564],[-38,640],[-17,660],[331,564],[318,660],[331,649],[-118,712],[-148,551],[-213,644],[214,957],[193,920],[169,950],[53,892],[136,834],[83,766],[-38,660],[20,696],[116,994],[-27,797],[87,895],[408,729],[500,674],[474,632],[446,566],[331,660],[282,690],[253,856],[219,748],[339,780],[461,44],[291,143],[461,143],[189,128],[-167,44],[-167,143],[197,143],[270,105],[274,309],[359,280],[344,502],[442,479],[127,238],[206,351],[220,253],[112,360],[87,489],[174,501],[-55,205],[22,308],[37,231],[-73,305],[-115,459],[-28,481],[-361,715],[-359,790],[-359,714],[-367,686],[-486,686],[-486,790],[-391,587],[-359,686],[-359,432],[-471,279],[-400,316],[-448,221],[-500,335],[-467,391],[-426,483],[-256,686],[-256,648],[-260,654],[-256,509],[-256,0],[-359,0],[-300,686],[-324,564],[-312,613],[-136,467],[-201,390],[-256,790],[-165,790],[-165,686],[-299,692],[-359,983],[-256,983]],[0,1,2,3,4,5,2,3,0,3,2,4,6,7,8,9,10,11,12,13,14,15,16,2,7,6,1,17,9,11,18,14,16,1,6,15,19,17,11,18,16,15,15,6,18,17,19,12,12,14,18,13,12,19,20,21,22,22,23,5,24,4,25,26,27,13,13,10,26,24,20,22,22,5,24,28,25,27,27,26,28,20,24,28,25,28,24,29,30,31,32,33,34,34,35,32,30,29,36,36,33,32,33,36,29,30,35,37,38,39,40,37,38,30,39,38,37,41,42,43,42,41,44,44,45,46,42,44,46,47,48,49,48,47,50,50,51,52,48,50,52,53,54,55,53,56,57,54,53,58,53,57,58,59,60,61,62,63,64,63,65,66,60,59,56,65,63,62,61,66,67,67,59,61,66,61,63,68,69,70,61,71,72,72,73,61,74,68,70,71,61,75,74,70,76,71,75,76,75,74,76,71,69,77,77,78,71,68,79,80,80,81,68,82,60,55,60,82,74,54,83,84,84,79,54],[[0,1,2,4,5,3,0],[1,7,8,6,18,12,17,9,10,11,19,13,14,16,2,15,1],[10,26,28,20,21,22,23,5,24,4,25,27,13,10],[32,36,30,31,29,33,34,35,32],[30,35,37,39,40,38,30],[46,42,43,41,44,45,46],[52,48,49,47,50,51,52],[58,54,55,53,56,57,58],[56,60,61,63,64,62,65,66,67,59,56],[61,75,74,68,69,70,76,71,72,73,61],[71,69,77,78,71],[68,79,80,81,68],[74,60,55,82,74],[54,83,84,79,54]]],\u7968:[[[63,348],[500,272],[63,272],[-56,348],[-56,272],[-492,272],[500,366],[-492,366],[-60,107],[57,65],[27,24],[47,42],[-92,103],[-56,3],[-167,53],[-153,0],[-189,105],[-56,120],[62,97],[-18,8],[396,159],[492,88],[399,21],[287,108],[148,196],[234,255],[351,62],[-304,743],[-177,828],[-177,743],[-304,649],[-177,649],[-177,598],[-69,598],[-69,649],[62,649],[173,598],[173,649],[305,649],[305,743],[173,743],[173,828],[-413,828],[62,598],[422,828],[-413,563],[422,563],[-177,894],[-69,894],[-69,828],[-69,743],[62,828],[62,743],[-177,951],[-477,894],[173,951],[478,894],[173,894],[62,951],[62,894],[-477,987],[478,987],[-69,951],[-360,420],[-360,510],[367,510],[367,420],[-435,122],[-322,68],[-412,10],[-500,88],[-233,141],[-268,258],[-160,221],[-371,163],[-314,209]],[0,1,2,3,4,5,1,0,6,3,5,7,7,6,0,0,3,7,8,9,10,9,11,10,12,13,14,13,15,14,14,16,12,17,4,2,9,8,18,8,13,12,13,8,19,18,17,2,19,8,10,17,18,8,20,21,22,23,24,25,26,20,22,20,23,25,23,20,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,28,27,42,33,35,43,39,41,44,30,42,27,38,39,44,42,30,45,38,44,46,45,30,32,36,38,46,33,45,32,43,36,46,43,45,33,45,43,46,28,47,48,48,49,28,29,50,34,34,31,29,50,49,51,51,52,50,53,47,54,55,56,57,58,59,48,53,54,60,56,55,61,58,48,62,62,53,60,58,61,55,58,62,60,61,58,60,57,41,51,51,59,57,40,37,35,35,52,40,63,64,65,65,66,63,67,68,69,69,70,67,71,72,73,74,71,68,68,67,74,72,71,75,71,74,75],[[5,7,6,1,2,0,3,4,5],[2,18,9,11,10,19,13,15,14,16,12,8,17,4,2],[20,21,22,26,23,24,25,20],[45,42,28,29,27,30,31,32,33,34,35,43,36,37,38,39,40,41,44,46,45],[28,47,48,49,28],[29,50,34,31,29],[50,49,51,52,50],[48,62,53,47,54,60,61,56,57,55,58,59,48],[57,41,51,59,57],[40,37,35,52,40],[63,64,65,66,63],[71,68,69,70,67,74,75,72,73,71]]],\u5165:[[[-68,731],[-43,861],[30,768],[296,318],[122,363],[216,443],[399,205],[500,131],[462,55],[444,0],[372,47],[205,225],[344,260],[280,130],[20,556],[90,672],[62,707],[-73,709],[-149,799],[-135,946],[-241,875],[-170,974],[339,73],[-170,429],[-38,407],[-106,282],[-341,201],[-234,123],[-284,79],[-416,143],[-338,38],[-395,1],[-444,49],[-500,94],[-95,622],[-30,644],[-129,521],[-275,268],[-188,172],[-218,344]],[0,1,2,3,4,5,6,7,8,8,9,10,11,12,13,5,14,15,15,14,16,0,17,18,19,20,21,18,19,1,10,6,8,6,10,22,14,5,4,1,0,18,20,19,18,13,6,22,0,2,16,6,13,12,15,16,2,12,11,3,4,3,11,23,24,25,26,27,28,29,28,30,30,31,32,32,33,29,34,17,35,36,24,23,27,37,38,30,32,29,14,34,35,37,25,38,28,29,26,34,14,36,27,26,37,24,36,14,25,37,39,23,25,39],[[19,1,2,15,5,3,12,6,7,8,9,10,22,13,11,4,14,16,0,17,18,20,21,19],[14,24,25,38,27,28,30,31,32,33,29,26,37,39,23,36,34,17,35,14]]],\u53E3:[[[-341,102],[-341,237],[335,237],[335,102],[-414,102],[-341,0],[-479,0],[427,102],[335,3],[427,237],[335,866],[-341,866],[-414,237],[479,3],[-479,1e3],[479,1e3]],[0,1,2,2,3,0,4,5,6,7,8,3,9,2,10,11,1,12,5,4,0,8,7,13,12,4,6,9,13,7,14,12,6,13,9,15,12,14,11,15,9,10,10,11,14,14,15,10],[[0,1,2,3,0],[0,5,6,14,15,13,8,3,7,9,2,10,11,1,12,4,0]]]};var{cos:Io,sin:Do,PI:$h}=Math,fe=U(10530484),se=U(5660776),un=U(9725768),fn=U(16772027,1.17);function Nn(n,t=nt){return function(i,s,r,o,a,l,c,h=1,f=0){let u=Do(f),d=Io(f),p=(M,v,_)=>t(i+o*M*d+l*_*u,s+a*v,r+l*_*d-o*M*u),x=M=>[p(-.5,M,-.5),p(.5,M,-.5),p(.5,M,.5),p(-.5,M,.5)],m=x(-.5),g=x(.5);for(let M=0;M<4;M++){let v=(M+1)%4,_=h===7?1:[.87,1.03,.76,.67][M];n.quad(m[M],m[v],g[v],g[M],Pt(c,_),h)}n.quad(...g,Pt(c,h===7?1:1.134),h),(!n.fast||s>a)&&n.quad(...m,Pt(c,.48),h)}}function ui(n,t,e,i,s,r,o,a,l,c=1){let h=(f,u)=>[(r+1.5+f*(a-3))/2048,1-(o+1.5+u*(l-3))/512,c];n.quad(t,e,i,s,h(0,1),21,h(1,1),h(1,0),h(0,0))}function Lo(n,t,e,i,s,r,o,a=0,l=6){let c=(h,f)=>nt(t+h*s,e+f*r,i);ui(n,c(-.5,-.5),c(.5,-.5),c(.5,.5),c(-.5,.5),340*a,o*104,340*(l-a),102,1.11)}function He(n,t,e,i,s=1,r=24,o=i){let a=t(0,0),l=h=>t(e*Io(h),e*Do(h)),c=l(0);for(let h=1;h<=r;h++){let f=l(2*$h*h/r);n.tri(a,c,f,i,s,o,o),c=f}}function Be(n,t,e,i,s,r=3,o=36){let a=t(0,e),l=t(0,i);for(let c=1;c<=o;c++){let h=2*$h*c/o,f=t(h,e),u=t(h,i);n.quad(a,f,u,l,s,r),a=f,l=u}}function ip(n,t,e,i,s=1){let r=e(0,0),o=e(0,1);for(let a=1;a<=t;a++){let l=e(a/t,0),c=e(a/t,1);n.quad(r,l,c,o,typeof i=="function"?i((a-.5)/t):i,s),r=l,o=c}}function Ci(n,t,e,i=!1,s=1.12){let r=i?un:fe;for(let o=0;o<e;o++){let a=(c,h=0)=>t(o/e,c,h),l=(c,h=0)=>t((o+1)/e,c,h);n.beam(a(.037),a(s),.049,.045,fe,24,5),n.quad(a(.038),l(.038),l(.142),a(.142),se,3),n.beam(a(s),l(s),.061,.061,r,i?2:24,6),n.quad(a(s*.31),l(s*.31),l(s*.35),a(s*.35),fe,24),n.fast||(n.quad(a(s*.76),l(s*.76),l(s*.788),a(s*.788),fe,24),n.quad(a(s*.929),l(s*.929),l(s*.947),a(s*.947),se,24))}}function yr(n,t,e,i,s,r=1,o=!0,a=1,l=null){let c=s-e,h=o?U(4472123):U(6830113),f=o?U(10125680):U(11036466),u=r*.421,d=(x,m,g)=>nt(t+x,e+m,i+g);n.beam(d(0,-.089,0),d(0,.214,0),u*1.21,u*1.16,U(3884103),3,8),n.beam(d(0,.18,0),d(0,c*.599,0),u,u*.87,h,2,8);let p=n.fast?4:7;for(let x=0;x<4;x++){let m=x*$h*.5,g=Io(m),M=Do(m),v=(_,w,E)=>{let T=_/p,S=1.463*T,y=u*.35+(x%2?2.91*a:3.73)*r*(1-Io(S))+w*(.278+.24*T)*Do(S),b=E*(.202+.079*T)*r,A=g*y-M*b,P=M*y+g*b,D=l?(l(t+A,i+P)-l(t,i))*T*T:0;return d(A,c*(.37+.63*Do(S))-w*Io(S)*.29+D,P)};for(let _=0;_<p;_++){for(let w of[-1,1])n.quad(v(_,-1,w),v(_+1,-1,w),v(_+1,1,w),v(_,1,w),Pt(h,.94+.18*w),2);n.quad(v(_,1,-1),v(_+1,1,-1),v(_+1,1,1),v(_,1,1),f,2),n.fast||(n.quad(v(_,-1,-1),v(_+1,-1,-1),v(_+1,-1,1),v(_,-1,1),Pt(h,.79),2),n.beam(v(_,1,1),v(_+1,1,1),.041,.041,o?U(8683123):un,3,4))}}}function Ri(n,t,e){n.flush();let i=n.range;n.range=t,e(),n.flush(),n.range=i}var{PI:zx,cos:ws,sin:Ki,sqrt:sp,max:rp,pow:kx}=Math,ap=U(6912386),cp=U(4007708),Kh=U(3226692),lp=U(3426378),Kc=U(9393973),Vx=U(12047327),op=2*zx;function Hx(n){let t=n.fast?64:121,e=(s,r,o=0)=>{let a=1+.064*ws(s*3+.48),l=-45.3+r*(17.54*a*ws(s)-2.8*Ki(s)),c=-8.9+r*22.04*a*Ki(s),h=7.59+10.87*kx(1-r,.81)+3.86*(1-r*.39)*Ki(s+.4)+2.25*ws(2*s-.71)*(1-r);return h+=.536*Jt(.82,.69,r),nt(l,h+o,c)},i=(s,r,o)=>{let a=e(s,r);return a.y=nt(0,o,0).y,a};for(let s=0;s<t;s++){let r=op*s/t,o=op*(s+1)/t,a=[.229,.266,.33,.411,.49,.583,.675,.696,.747,.819,.902,1];for(let c=0;c<a.length-1;c++){let h=a[c],f=a[c+1],u=c===7&&Ki(r+.71)<.67,d=u?Vx:Pt(ap,.997+.153*ws(r-.76)-.16*h);n.quad(e(r,h),e(o,h),e(o,f),e(r,f),d,u?19:20),n.quad(e(r,h,-.498),e(o,h,-.498),e(o,f,-.498),e(r,f,-.498),cp,2),c===7&&!n.fast&&n.beam(e(r,h,.04),e(r,f,.04),.045,.047,fe,3,4)}for(let c of[.229,.673,1])n.quad(e(r,c),e(o,c),e(o,c,-.584),e(r,c,-.584),Kh,3),n.beam(e(r,c,.017),e(o,c,.017),.076,.076,fe,3,5);let l=.935;n.quad(e(r,l,-.49),e(o,l,-.49),i(o,l,-.34),i(r,l,-.34),lp,19),n.quad(e(r,.237,-.49),e(o,.237,-.49),i(o,.237,-.3),i(r,.237,-.3),Kc,2),n.quad(i(r,l,3.12),i(o,l,3.12),i(o,l+.004,3.723),i(r,l+.004,3.723),Kc,2),s%2===0&&n.beam(e(r,l,-.41),i(r,l,-.21),.128,.137,un,2,5),n.fast||n.beam(e(r,.949,-.74),e(o,.949,-.74),.054,.05,fn,7,4)}for(let s=0;s<4;s++){let r=.936+.027*s,o=.841-s*.24;Be(n,(a,l)=>i(a,l,o),r,r+.027,fe,3,t),Be(n,(a,l)=>i(a,r+.027,l),o-.266,o,Kh,3,t)}He(n,(s,r)=>nt(-45.3+s,.073,-8.9+1.24*r),4.32,U(3886900),5,36),n.flush()}function Gx(n){let t=c=>-40.68+4.16*Ki((c-4)*.054)+1.31*ws(c*.081),e=c=>.11+17.08*sp(rp(0,1-((c-65)/62)**2))*(.954+.075*ws(c*.081)),i=c=>c<27||c>96?0:6.1*sp(rp(0,1-((c-61.5)/34.5)**2))*(1.25-.67*(c-27)/69),s=(c,h)=>8.8+3.41*(1-h*h)+.91*ws(c*.078)+.49*Ki(c*.175+h*3)+1.85*(1-Jt(5,64,c)),r=(c,h,f,u=0)=>{let d=ue(i(c),e(c),f);return nt(t(c)+d*h,s(c,d/e(c))+u,c)},o=(c,h,f,u)=>{let d=r(c,h,f);return d.y=nt(0,u,0).y,d},a=n.fast?2:1,l=[0,.135,.275,.408,.521,.645,.782,.888,1];for(let c=3;c<127;c+=a){let h=c,f=c+a;for(let u of[-1,1]){for(let d=0;d<l.length-1;d++){let p=l[d],x=l[d+1],m=u===1&&c>=20&&c<113&&d===5,g=m?U(14018546):Pt(ap,.98+.065*Ki(c*.122)+.097*u*x);n.quad(r(h,u,p),r(h,u,x),r(f,u,x),r(f,u,p),g,m?19:20),n.quad(r(h,u,p,-.58),r(h,u,x,-.58),r(f,u,x,-.58),r(f,u,p,-.58),cp,2),m&&!n.fast&&(n.beam(r(h,u,p,.042),r(h,u,x,.042),.066,.071,fe,3,4),n.beam(r(h,u,p,.037),r(f,u,p,.037),.088,.088,se,3,4))}for(let d of[0,1]){if(!d&&!(f>=27&&h<=96))continue;n.quad(r(h,u,d),r(f,u,d),r(f,u,d,-.7),r(h,u,d,-.7),Kh,3),n.beam(r(h,u,d,.068),r(f,u,d,.068),.079,.079,fe,3,5);let p=d?.909:.074,x=u===1&&Ki(c*.124)>.643?Kc:lp;n.quad(r(h,u,p,-.52),r(f,u,p,-.52),o(f,u,p,-.32),o(h,u,p,-.32),x,x===Kc?2:19),c%3===0&&n.beam(r(h,u,p,-.539),o(h,u,p,0),.153,.147,un,2,5),d&&(n.beam(r(h,u,.962,-.793),r(f,u,.962,-.793),.058,.058,fn,7,5),n.quad(o(h,u,.932,Lt+.087),o(f,u,.932,Lt+.087),o(f,u,.932,Lt+.29),o(h,u,.932,Lt+.29),un,2))}}}for(let c=28;c<95;c++)n.quad(o(c,-1,.062,Lt-.38),o(c,1,.062,Lt-.38),o(c+1,1,.062,Lt-.38),o(c+1,-1,.062,Lt-.38),U(3231790),5);n.flush()}function hp(n){Hx(n),Gx(n)}var{sin:Bn,cos:br,PI:jc,exp:Wx,abs:Je,min:tu}=Math,Qc=(n,t)=>Wx(-n*n/(t*t)),jh=U(8802865),Qh=U(4665643),Sr=U(3490121),qx=U(6121583),Xx=U(2438194),Te=-2.25,Mr=1.666,On=Lt-.867;function Uo(n,t){return t<0?vo(n):an(n)}function Yx(n){let t=Nn(n),e=$t(23231);function i(s,r,o=0){let a=ue(vo(r),an(r),s);return nt(a,Lt+o,r)}for(let s=37;s<149;s++){let r=Math.min(148.633,s+1);s===65&&(r=65.999);let o=n.fast?7:13;for(let a=0;a<o;a++){let l=a/o,c=(a+1)/o,h=(u,d)=>{let p=.99-.161*Jt(125,138,u)-.247*Qc(d-.04,.185);return U(9871264,p+.039*br(u*.17+d*9.1))};n.quad(i(l,s),i(c,s),i(c,r),i(l,r),h(s,l),17,h(s,c),h(r,c),h(r,l));let f=.66+.13*br(s*.69)+.1*br(a*1.4);n.quad(i(l,s,-.867),i(c,s,-.867),i(c,r,-.867),i(l,r,-.867),Pt(Qh,f+e()*.204),18)}for(let a of[-1,1]){let l=(c,h=0)=>nt(Uo(c,a),Lt+h,c);if(n.quad(l(s),l(r),l(r,-.88),l(s,-.88),Sr,3),n.quad(l(s,-.084),l(r,-.084),l(r,-.215),l(s,-.215),fe,3),!(a>0&&s<66)&&!(s>138)&&(a>0||s>120)){let c=Uo(s,a),h=Uo(r,a);n.quad(nt(c,.09,s),nt(h,.09,r),nt(h,On,r),nt(c,On,s),U(1782327),19),s%3===0&&n.beam(nt(c,0,s),nt(c,On,s),.106,.111,se,3,5)}}}for(let s of[-1,1])Ci(n,(r,o)=>{let a=66+r*67;return nt(Uo(a,s)-s*.19,Lt+o,a)},34,!0),Ci(n,(r,o)=>{let a=37+r*28.999;return nt(Uo(a,s)-s*.194,Lt+o,a)},15,!0);for(let s=66;s<129;s++){let r=(a,l,c)=>nt(an(s+a)+l,Lt+c,s+a),o=(a,l,c,h,f,u)=>n.quad(r(0,a,l),r(0,c,h),r(1,c,h),r(1,a,l),f,u);if(o(0,.102,2.36,.102,U(4020005),5),o(2.318,-1.03,2.318,.303,Sr,15),o(2.064,.341,2.398,.341,fe,3),o(2.062,.108,2.062,.341,un,2),o(0,-.92,2.298,-.92,Qh,3),s===66||s===128){let a=s===66?0:1;n.quad(r(a,0,-.95),r(a,2.32,-.95),r(a,2.32,.313),r(a,0,.313),Sr,15)}}for(let s=-42;s<16;s++){let r=tu(s+1,an(37));s>=r||n.quad(nt(s,Lt,37),nt(r,Lt,37),nt(r,Lt-.83,37),nt(s,Lt-.83,37),Sr,3)}if(Ci(n,(s,r)=>nt(ue(-25,an(37),s),Lt+r,37.19),22,!0),!n.fast)for(let s=0;s<14;s++)for(let r=0;r<16;r++){let o=38.5+r*5.97+Bn(s*.81)*2.03,a=-24+s*3.384+1.52*Bn(o*.17);if(a<vo(o)+.9||a>an(o)-.9||o>129)continue;He(n,(c,h)=>nt(a+c,Lt+.023,o+h),.083,fn,7,6,U(16775375))}for(let s=0;s<14;s++){let r=39+s*6.87;t(an(r)-.287,Lt+.155,r,.162,.135,.69,fn,7)}n.flush()}function Zx(n){let t=Nn(n),e=$t(427);for(let s=37;s<167;s+=2){let r=tu(s+2,166.414);for(let o=-26;o<24;o+=2){let a=(c,h)=>{let f=.618+.21*Qc(h-39,13)+.366*Jt(147,166,h);return f+=.121*(1-Qc(c+3,12))+.058*Bn(c*.535+h*.099),U(9734006,f)},l=(c,h)=>nt(c,-.046,h);n.quad(l(o,s),l(o+2,s),l(o+2,r),l(o,r),a(o,s),22,a(o+2,s),a(o+2,r),a(o,r))}}for(let s of[-1,1]){let r=Te+6.665*s;for(let o=41;o<=141;o+=11)yr(n,r,0,o,On,.961,!0),yr(n,Te+16.83*s,0,o,On,.835,!0,.88)}n.flush();for(let s of[-1,1]){let r=s>0?13.47:-20.93;for(let o=0;o<22;o++){let a=39.5+o*4.68,l=o%8>2;t(r,2.86,a,.295,5.83,4.722,l?Xx:U(8803640),l?19:2),t(r,2.85,a-2.31,.49,5.73,.144,se,3),t(r-s*.193,.123,a,.186,.341,4.728,U(6047537),3),t(r-s*.289,.292,a,.048,.035,4.707,fn,7),l||(t(r-s*.178,2.105,a,.174,1.757,3.58,U(2567473),19),t(r-s*.532,1.13,a,.952,.14,3.856,U(12032361),2),t(r-s*.271,3.262,a,.212,.326,3.62,U(11891521),2))}}n.flush();for(let s=0;s<10;s++)for(let r=-1;r<=1;r++){let o=Te+r*11.22,a=43.2+s*11.12,l=On-.134;if(r>0&&a<54)continue;let c=(f,u,d=0)=>nt(o+br(f)*u,l+d,a+Bn(f)*u*.887+.76*Bn(f*2)),h=n.fast?22:45;for(let f=0;f<h;f++){let u=2*jc*f/h,d=2*jc*(f+1)/h,p=_=>5.36+.496*Bn(2*_),x=_=>.065+.71*Qc(Bn(_-1.377),.268),m=c(u,p(u)-x(u)),g=c(d,p(d)-x(d)),M=c(u,p(u)+.061),v=c(d,p(d)+.061);n.quad(m,g,v,M,fn,7),n.fast||n.quad(M,v,c(d,p(d)+.152,.031),c(u,p(u)+.152,.031),un,3)}if(!n.fast){for(let f=0;f<jc*2;f+=jc*.5){let u=c(f+.48,2.77);He(n,(d,p)=>u.clone().add(nt(d,-.022,p).sub(nt(0,0,0))),.088,fn,7,6)}for(let f=-5;f<=5;f++)ip(n,1,(d,p)=>nt(o+f*.974+.88*d,On-.05-.057*p,a+(d-.5)*11.14),Pt(jh,.676),2)}}for(let s=41;s<150;s+=11){t(Te,On-.239,s,32.85,.149,.21,se,3);for(let r of[Te-6.7,Te+6.7])t(r,On-.128,s,.147,.152,11.1,U(4733236),3)}n.flush();function i(s,r,o,a,l,c=Te,h=27.6){t(c,r,s,h+.18,.98,.329,U(2370359),3);for(let f of[-1,1])t(c+f*.396*h,(On+r)*.5,s,.057,On-r,.081,se,3);Lo(n,c,r,s-.18,h,.864,o,a,l)}i(52.66,3.755,0,0,6),i(78.75,3.64,2,0,2,Te,9.23),i(113.2,3.651,0,0,6);for(let s of[-15.6,11.1])for(let r=0;r<4;r++){let o=64+r*14.25;t(s,1.27,o,1.53,2.54,.671,U(3550248),2),t(s,1.37,o-.363,1.38,2.18,.075,se,3),ui(n,nt(s-.567,.376,o-.421),nt(s+.567,.376,o-.421),nt(s+.567,2.29,o-.421),nt(s-.567,2.29,o-.421),1622,312,200,200)}n.flush()}function Jx(n){let t=Nn(n),e=(s,r,o=0)=>{let a=ue(kh(s),Vh(s),r);return nt(s,Yi(s,a)+o,a)},i=n.fast?2:1;for(let s=-35;s<32;s+=i){let r=tu(32,s+i);for(let o=0;o<8;o++){let a=o*.125,l=(o+1)*.125;if(n.quad(e(s,a),e(r,a),e(r,l),e(s,l),Pt(qx,1+.095*Bn(s*.157)),20),n.quad(e(s,a,-.64),e(r,a,-.64),e(r,l,-.64),e(s,l,-.64),Qh,18),o===0||o===7){let c=o===0?0:1;n.quad(e(s,c),e(r,c),e(r,c,-.774),e(s,c,-.774),Sr,3),n.beam(e(s,c,.018),e(r,c,.018),.068,.068,fe,3,5),n.beam(e(s,c,-.737),e(r,c,-.737),.046,.046,un,2,4)}if(s===-35||r===32){let c=s===-35?-35:32;n.quad(e(c,l),e(c,a),e(c,a,-.791),e(c,l,-.791),Sr,3)}if(!n.fast&&s%2===0){let c=o%2===0?1.34:-1.34;n.beam(e(s,a,-.693),e(s+c,l,-.693),.108,.11,jh,2,4),n.beam(e(s,a,-.698),e(s-c,l,-.698),.104,.104,jh,2,4)}}}for(let s of[-26.2,-17.45,13.1,23.4])for(let r of[129.06,139.69]){let o=Yi(s,r);yr(n,s,Lt,r,o-.64,1.17,!1,.83,Yi)}for(let s=-2;s<=2;s++){let r=Te+s*9.66;Be(n,(a,l)=>{let c=r+br(a)*l,h=133.14+Bn(a)*l+.49*Bn(a*2);return nt(c,Yi(c,h)-.958,h)},4.183,4.305,fn,7,n.fast?20:40)}t(Te,Lt+3.828,130.14,29.8,.952,.48,se,3),Lo(n,Te,Lt+3.817,129.874,29.62,.829,1);for(let s of[-15.42,-7.1,3.13,10.92]){let r=Yi(s,130.14)-.75;n.beam(nt(s,Lt+4.042,130.14),nt(s,r,130.14),.051,.051,fe,24,5)}n.flush()}function up(n,t){let e=Nn(n),i=t?Lt:-.046,s=$t(3621+t*71121),r=t?137.82:146.5,o=t?91.47:82.1,a=[],l=[],c=U(7944236),h=U(12038817),f=U(6505530),u=U(9673632),d=U(5762977);for(let x=-8;x<8;x++){let m=Te+Mr*(x+.5),g=o+3.4*br(x*.72)+(t?2.7*Bn(x*.68):0),M=r,v=n.fast,_=(T,S,y=0)=>nt(m+y,i+T,S),w=v?6:13;for(let T=0;T<w;T++){let S=ue(g,r-1.9,T/w),y=ue(g,r-1.9,(T+1)/w);if(n.beam(_(.017,S),_(1.009,S),.038,.039,fe,24,5),n.beam(_(.964,S),_(.964,y),.044,.044,h,24,6),T%5!==4&&(n.quad(_(.142,S+.103),_(.142,y-.103),_(.841,y-.103),_(.841,S+.103),t?se:f,t?3:2),!v)){n.beam(_(.169,S),_(.169,y),.031,.03,fe,24,4),n.beam(_(.803,S),_(.803,y),.028,.029,h,24,4);for(let b=1;b<=4;b++){let A=ue(S,y,b/5);n.quad(_(.169,A,-.028),_(.169,A+.054,-.028),_(.806,A+.054,-.028),_(.806,A,-.028),t?fe:un,24),n.quad(_(.169,A,.028),_(.169,A+.054,.028),_(.806,A+.054,.028),_(.806,A,.028),t?fe:un,24)}}}if(!t&&x<7){let T=x===-1?U(10575947):c;n.quad(_(.014,g,.17),_(.014,g,Mr-.17),_(.014,M,Mr-.17),_(.014,M,.17),T,22)}if(e(m,i+.538,M,.317,1.16,2.347,u,24),e(m,i+1.123,M,.328,.074,2.393,U(1585207),19),e(m,i+.568,M-1.182,.287,.896,.061,U(1123890),3),e(m,i+1.383,M-.394,.083,.719,.075,se,3),e(m,i+1.604,M-.437,.371,.381,.185,se,3),ui(n,_(1.431,M-.538,-.159),_(1.431,M-.538,.159),_(1.773,M-.538,.159),_(1.773,M-.538,-.159),1622,312,200,200),!v){for(let T=0;T<4;T++){let S=.382+T*.149;for(let y of[-1,1])n.beam(_(S,M-1.218,.087*y),_(S+.089,M-1.219),.016,.017,d,7,4)}e(m,i+1.178,M-.858,.17,.031,.192,d,7),e(m,i+.913,M+1.214,.265,.132,.066,U(14964278),7)}if(x<7){let T=m+.5*Mr,S=i+2.81;e(T,S,M+.933,1.234,.524,.15,U(1646634),1),ui(n,nt(T-.571,S-.238,M+.837),nt(T+.571,S-.238,M+.837),nt(T+.571,S+.237,M+.837),nt(T-.571,S+.237,M+.837),1200,312,420,200,1.128),n.beam(nt(T,S+.26,M+.933),nt(T,t?Yi(T,M)-.764:On,M+.933),.031,.031,se,3,5)}if(x===-1||x>=7)continue;let E=(t?17:9)+Math.floor(s()*7);for(let T=0;T<E;T++){let S=r-2.91-T*1.553-1.91*s()-.3*Bn(x+T),y=m+.84+(s()-.5)*.53;Je(Je(y-Te)-6.665)<1.14&&!t&&Je((S-41+5.5)%11-5.5)<1.25||a.some(b=>Je(b[2]-S)<.698&&Je(b[0]-y)<.731)||a.push([y,i,S,(s()-.5)*1.15])}}for(let x=0;x<(t?96:66);x++){let m=Te+(s()-.5)*27.13,g=o+3.4+s()*(t?25:43);if(Je(m-Te)<1.56||Je(Je(m-Te)-6.665)<1.12)continue;let M=Math.round((m-Te)/Mr),v=Te+Mr*M+(s()-.5)*.424;Je(v-Te)<1.063||Je(v-Te)>12.3||a.some(_=>Je(_[0]-v)<.88&&Je(_[2]-g)<1.322)||a.push([v,i,g,(s()-.5)*1.2])}let p=[15193009,1719896,2245425,14827825,13420730,2389126,3234721,2109771,9847081,1910830];for(let x=0;x<17;x++){let m=Te+(x%2===0?-1:1)*(2.64+s()*9.141),g=o-6.5-s()*17.6;!t&&Je(Je(m-Te)-6.665)<1.29&&(m+=1.66),!(Je(m-Te)<1.21||l.some(M=>Je(M[0]-m)<.98&&Je(M[1]-g)<1.42))&&l.push([m,g,.896+s()*.21,s()-.51,p[x%10],x%4===2?13617331:null,x%3?3027786:null,1,s()])}n.flush(),Ri(n,285,()=>{Zc(n,nt,a,t?724:913),$i(n,(x,m,g)=>nt(x,i+m+.041,g),l)})}function fp(n){Yx(n),n.storey=1,Zx(n),Ri(n,480,()=>up(n,0)),n.storey=2,Jx(n),Ri(n,480,()=>up(n,1)),n.storey=0}var{min:nl,max:Fo,hypot:$x,abs:dp}=Math,cn=U(16316137),wr=U(16236376),pp=U(16165155),Kx=U(10791334),su=U(4211782),ru=U(7631211),eu=U(7898249),jx=U(12831949),Qx=U(6316352),Re=(n,t=0)=>nt(n[0],n[1]+t,n[2]),cu=n=>(n=Fo(0,nl(1,n)),n*n*(3-2*n)),tl=n=>n.map(t=>t[0]),nu=n=>n.map(t=>t[1]),Ts=(n,t)=>n.map((e,i)=>hi(e,typeof t=="number"?t:t(e,i)));function ou(n,t,e){let i;for(let s=0;s<t.length;s++){let r=t[s],o=e(s,r);if(s){let a=t[s-1];n.quad(Re(a[0]),Re(a[1]),Re(r[1]),Re(r[0]),i[0],16,i[1],o[1],o[0])}i=o}}var au=(n,t,e=4.4)=>[[n,.935,e],[t,.935,e]];function No(n,t){let e=n[Fo(0,t-1)],i=n[nl(n.length-1,t+1)],s=Fo(1e-4,ti(e,i)),r=(i[2]-e[2])/s,o=(e[0]-i[0])/s,[a,l,c]=n[t];return(h,f)=>nt(a+h*r,l+f,c+h*o)}function el(n){let t=[0];for(let e=1;e<n.length;e++)t.push(t[e-1]+ti(n[e],n[e-1]));return t}function bn(n,t,e=cn,i=.161,s=0,r=0,o=0){if(t.length<2)return;let a=el(t),l=No(t,0);for(let c=1;c<t.length;c++){let h=No(t,c),f=a[c]-a[c-1],u=s-i/2,d=s+i/2;if(f>1e-4){let p=l(u,.041),x=l(d,.041),m=h(u,.041),g=h(d,.041);if(!r)n.quad(p,x,g,m,e,3);else for(let M=Math.floor(a[c-1]/r)*r;M<a[c];M+=r){let v=Fo(0,(M-a[c-1])/f),_=nl(1,(M+o-a[c-1])/f);v<_&&n.quad(p.clone().lerp(m,v),x.clone().lerp(g,v),x.clone().lerp(g,_),p.clone().lerp(m,_),e,3)}}l=h}}function iu(n,t,e,i=1,s=.5){let r=hi(t[e],s),o=hi(t[e-1],s),a=hi(t[e+1],s),l=i/ti(o,a),c=(a[0]-o[0])*l,h=(a[2]-o[2])*l,f=(a[1]-o[1])*l,u=(t[e][1][1]-t[e][0][1])/ti(...t[e])*i,d=(p,x)=>nt(r[0]+c*x+h*p,r[1]+f*x+u*p+.068,r[2]+h*x-c*p);n.tri(d(0,1.92),d(-.686,.075),d(.686,.075),cn,3),n.quad(d(-.164,.08),d(-.164,-1.67),d(.164,-1.67),d(.164,.08),cn,3)}function mp(n,t,e=-1e3){let i=el(t),s=No(t,0),r=-3,o=a=>.147+.676*cu((dp(a-e)-2.35)/2.77);for(let a=1;a<t.length;a++){let l=No(t,a),c=dp(i[a]-e),h=o(i[a-1]),f=o(i[a]),u=(p,x,m,g,M=3)=>n.quad(s(p,m),s(x,m),l(x,m),l(p,m),g,M),d=(p,x,m,g,M=3)=>n.quad(s(p,x),s(p,m),l(p,m),l(p,x),g,M);d(0,-6,.149,ru,15),d(.39,-.36,.148,eu),u(0,.392,.148,c<3.8?Math.floor(i[a]*1.9)%2?pp:su:Kx),c>2.32&&(n.quad(s(.171,h-.23),s(.171,h),l(.171,f),l(.171,f-.23),jx,24),n.quad(s(.171-.097,h),s(.171+.095,h),l(.171+.095,f),l(.171-.097,f),cn,3),n.fast||n.quad(s(.171-.03,h-.152),s(.171-.03,h-.09),l(.171-.03,f-.09),l(.171-.03,f-.152),eu,3),i[a]-r>2.42&&f>.36&&(n.beam(l(.171,.11),l(.171,f),.08,.08,eu,3,4),!n.fast&&f>.78&&n.beam(l(.171,f),l(.171,f+.142),.058,.048,cn,3,4),r=i[a])),s=l}}function tv(n,t,e){let{pavement:i,edge:s,nose:r,cut:[o],radius:a}=t,l=hi(i[0],.5);ou(n,i,()=>au(.06,.06));for(let x=1;x<r.length;x++)n.tri(Re(l,.146),Re(r[x-1],.146),Re(r[x],.146),Qx,5),n.quad(Re(r[x-1]),Re(r[x-1],.146),Re(r[x],.146),Re(r[x]),ru,3);let c=el(s);mp(n,s,c[o+8]),n.quad(Re(r[0],-.081),Re(r[0],.146),Re(r[16],.146),Re(r[16],-.081),ru,3);let h=Ts(i,.5),f=el(h),u=e===2?wr:cn,d=a+.27;for(let x=1;x<i.length-1;x++){let m=ti(...i[x]);if(f[x]<d+1.57||m<.37)continue;let g=f.findIndex(v=>v>f[x]+nl(.8,.42*m)),M=g<0?h[x]:h[g];for(let v of[0,1])bn(n,[i[x][v],M],u,.227);d=f[x]}let p=Un(l,r[8],.51);n.beam(Re(p,.126),Re(p,.269),.158,.14,su,3,8);for(let x=0;x<6;x++){let m=.269+x*.137;n.beam(Re(p,m),Re(p,m+.137),.091,.091,x%2?pp:su,3,8)}n.beam(Re(p,1.091),Re(p,1.174),.093,.059,cn,3,8)}function ev(n,t,e,i,s,r=.78){let[o,a]=t,l=(u,d,p)=>{let x=Math.round((u.length-1-d)*r)+d,m=u.slice(0,x+1).map((g,M)=>{let v=.327*(1-cu((M-d)/(x-d)));return No(u,M)(p*v,0)});for(let g=0;g<m.length-1;g++){let M=m[g],v=m[g+1],_=v.clone().sub(M),w=.085/Fo(1e-4,$x(_.z,_.x));_.set(_.z*w,0,-_.x*w),M.y+=.041;let E=v.clone();E.y+=.041,n.quad(M.clone().sub(_),M.clone().add(_),E.clone().add(_),E.clone().sub(_),s,3)}return x},c=l(o,e,-1),h=l(a,i,1),f=Un(o[c],a[h],.5);bn(n,[o[c],f,a[h]],s,.155),bn(n,[f,...o.slice(c+1)],s,.152,0,s===wr?0:5,2.61)}function gp(n,t){if(!t)return;let{branches:e,side:i,trunk:s,eastEntry:r,eastSide:o,eastTaper:a,splitters:l}=t,c=[...e,r];for(let h=0;h<c.length;h++){let f=c[h],u=f.length-1;ou(n,f,(d,p)=>{let x=cu(d/(u*.8));return au(-1+.56*x,h===3||h===4?1:1-.56*x,ti(...p)*.5)}),h!==4?(bn(n,Ts(f.slice(0,14),.5),cn,.158,0,5.4,2.63),iu(n,f,49,h<2?-1:1)):bn(n,Ts(f.slice(0,18),.5),wr,.155,0,5,2.33)}for(let[h,f]of l.entries()){tv(n,f,h);let u=h===0?i:h===4?o:nu(c[h-1]),d=tl(c[h]);ev(n,[u,d],...f.cut,h===2?wr:cn)}for(let[h,f]of[[3,s],[4,a]]){let u=[...nu(c[h]),...nu(f).slice(1)];ou(n,f,()=>au(-.33,1)),mp(n,u),bn(n,u,cn,.154,-.337)}bn(n,Ts(s.slice(0,8),.25),cn,.147,0,5.8,2.84),bn(n,Ts(s.slice(0,8),.75),cn,.147,0,5.8,2.84),bn(n,Ts(s.slice(0,8),.5),wr,.164),bn(n,Ts(s.slice(7,11),.5),wr,.164,0,4.7,2.19),bn(n,tl(s).slice(0,10),cn,.156,0,5.1,2.72),bn(n,tl(s).slice(10,16),cn,.154,0,3.44,1.45),bn(n,tl(a).slice(0,10),cn,.15,0,4.24,2.21),iu(n,s,8,-1,.24),iu(n,s,8,1,.76),n.flush()}var{sin:Tr,cos:Er,PI:lu}=Math,wn=U(1054234),Ar=U(2239534),Es=U(11580851),xp=U(14279135),nv=U(1316378),hu=U(3752776),vp=U(15483174),_p=U(16756024),yp=U(16774876);function Mp(n,t){let{level:e,m:i,type:s,pose:r,id:o}=t,[a,l,c,h]=r,f=Er(h),u=Tr(h),d=(kc(e,i+2)[1]-kc(e,i-2)[1])/4,p=(V,K,j)=>nt(a+V*f-j*u,l+K+d*V,c+j*f+V*u),x=Nn(n,p),m=s?1.123:1.274,g=s?4.39:5.88,M=s?2.94:3.199,v=U(s?13286829:o%3?6209331:5552433),_=s?U(15591904):U(9231190),w=s?U(8550254):U(3770667),E=U(1188644),T=U(2766386),S=s?1.29:1.229,y=s?[g-.94]:[.49,g-.918],b=[-g*.532,g*.556],A=(V,K,j=.016)=>p(V,j,K),P=g+.79,D=m+.57,z=U(2369574),H=U(5856350),N=U(7501433);n.quad(A(-g,-m),A(g,-m),A(g,m),A(-g,m),z,1);for(let V of[-1,1])n.quad(A(-g,V*m),A(g,V*m),A(P,V*D),A(-P,V*D),z,1,z,N,N),n.quad(A(V*g,-m),A(V*g,m),A(V*P,D),A(V*P,-D),z,1,z,H,H);let Z=(V,K,j,rt=.223)=>{let Mt=[];for(let xt=0;xt<4;xt++){let W=xt<2?1:-1,X=xt===0||xt===3?-1:1;for(let it=0;it<=3;it++){let mt=(xt-1)*lu*.5+it*lu/6;Mt.push(p(W*(K-rt)+rt*Er(mt),V,X*(j-rt)+rt*Tr(mt)))}}return Mt},L,q=(V,K,j,rt,Mt=3,xt=.237)=>{let W=Z(V,g+j,m+K,xt);if(L)for(let X=0;X<W.length;X++){let it=(X+1)%W.length,mt=Pt(rt,.898+.095*Er(.393*X+.461)+.061*Tr(.393*X));n.quad(L[X],L[it],W[it],W[X],mt,Mt)}L=W};q(.265,-.078,-.13,wn),q(.352,-.015,-.032,wn),q(.627,0,0,w),q(S,0,0,v),q(S+.115,0,0,wn),q(M-.376,0,-.036,E,23),q(M-.226,0,-.058,wn),q(M-.125,-.046,-.083,v),q(M,-.174,-.184,_);for(let V=0;V<L.length;V++)n.tri(L[V],L[(V+1)%L.length],p(0,M+.048,0),_,3);for(let V of[-1,1]){let K=(j,rt,Mt,xt,W,X,it=.024)=>{let mt=(ft,It)=>p(V*(g+it-.033*(It-S)),It,ft);n.quad(mt(j,Mt),mt(rt,Mt),mt(rt,xt),mt(j,xt),W,X)};K(.19-m,m-.19,.98,M-.267,wn,1,.033),K(.224-m,m-.224,1.168,M-.399,U(V===1?1519671:1516070),23,.059),K(-.302,.302,.441,.586,U(15449399),3,.023),K(-.73,.73,.748,.89,Ar,3,.03);for(let j of[-1,1]){let rt=j*(m-.392);K(rt-.152,rt+.152,.606,.892,wn,3,.035),K(rt-.124,rt+.124,.713,.831,V===1?yp:vp,7,.048),K(rt-.123,rt+.123,.634,.687,V===1?_p:vp,7,.048)}if(V===1){let j=(rt,Mt)=>p(g+.028,Mt,rt);if(ui(n,j(-.808,M-.782),j(.808,M-.782),j(.808,M-.319),j(-.808,M-.319),1360,208,340,102,1.19),!n.fast)for(let rt of[-.71,.235])n.beam(j(rt,1.208),j(rt+.34,1.554),.016,.02,wn,1,4)}else if(K(-.72,.72,1.95,2.12,Pt(w,.9),3,.069),!n.fast)for(let j=0;j<6;j++)K(-.68,.68,1.158+j*.096,1.193+j*.096,Ar,3,.089)}for(let V of[-1,1]){let K=(W,X,it=.008)=>p(W,X,V*(m+it)),j=(W,X,it,mt,ft,It=1,le)=>n.quad(K(W,it,le),K(X,it,le),K(X,mt,le),K(W,mt,le),ft,It),rt=s?6:8,Mt=-g+.27,xt=(2*g-.54)/rt;for(let W=0;W<rt;W++){let X=Mt+W*xt;j(X,X+.048,S+.032,M-.283,wn);let it=Pt(U(3360592),.79+.094*((W+o)%4));n.quad(K(X+.068,S+.142),K(X+xt-.019,S+.142),K(X+xt-.019,M-.409),K(X+.068,M-.409),U(857623),23,E,it,it),n.fast||(j(X+.062,X+xt-.02,M-.833,M-.801,Ar,3,.017),j(X+xt*.46,X+xt*.48,M-.802,M-.421,Ar,3,.017),j(X+.139,X+.183,S+.26,M-.926,Pt(Es,.24),3,.016),j(X+.32,X+.736,S+.15,S+.237,U(2637640),1,.016))}if(j(.21-g,g-.21,S-.063,S-.035,Pt(v,1.19),3,.018),j(.24-g,g-.24,.354,.417,w,3,.021),!s){let it=V<0?-3.83:-.15,mt=V<0?-.15:-3.83;ui(n,K(it,.66,.025),K(mt,.66,.025),K(mt,S-.067,.025),K(it,S-.067,.025),0,312,1200,200,.985)}if(o===19&&V===1){let it=S-.009,mt=it-(2.535-.295)*290/720,ft=(It,le)=>K(It,le,.032);n.flush(),n.quad(ft(2.535,mt),ft(.295,mt),ft(.295,it),ft(2.535,it),[0,0,1],26,[1,0,1],[1,1,1],[0,1,1]),n.flush(!0)}if(V<0)for(let W of y){j(W-.57,W+.57,.285,M-.284,wn,1,.036);for(let X of[-1,1]){let it=W+X*.261-.209;j(it,it+.414,.626,M-.389,E,23,.05),j(it,it+.414,.411,.572,Ar,3,.046),j(it+.06,it+.38,1.381,1.41,Pt(Es,.6),24,.062)}j(W-.528,W+.528,.271,.322,Es,3,.032)}for(let W of[-1,1])j(W*(g-.414)-.06,W*(g-.414)+.06,.56,.65,_p,7,.029);if(!n.fast){for(let W=0;W<9;W++)j(-g+.36,-g+1.7,.624+W*.059,.648+W*.059,Pt(w,.76),3,.04);n.beam(K(g-.34,M-.45),K(g+.152,M-.53,.33),.045,.051,wn,1,5),x(g+.135,M-.752,V*(m+.339),.18,.552,.206,Ar),j(g-.54,g-.32,S-.169,S-.051,yp,3,.02)}for(let W of b){let X=s?.433:.5,it=n.fast?9:18,mt=ft=>(It,le)=>K(W+It,X+le,ft);if(He(n,mt(.041),X*1.073,wn,1,it),Be(n,(ft,It)=>K(W+It*Er(ft),X+It*Tr(ft),.047),X*.994,X*1.064,w,3,it),He(n,mt(.058),X,nv,1,it,wn),He(n,mt(.065),X*.598,Es,24,it,hu),!n.fast){Be(n,(ft,It)=>K(W+It*Er(ft),X+It*Tr(ft),.074),X*.48,X*.554,xp,24,it),He(n,mt(.079),.123,hu,3,12,xp);for(let ft=0;ft<7;ft++){let It=2*lu*ft/7;He(n,(le,F)=>K(W+le+.169*Er(It),X+F+.169*Tr(It),.089),.032,wn,1,5)}}}}x(-.625,M+.116,0,3.24,.213,1.432,_,3);for(let V of[-g+.91,g-1.37])x(V,M+.083,0,.746,.129,.597,Pt(Es,1.09),3);for(let V=0;V<3;V++){let K=-1.823+V*.599;if(He(n,(j,rt)=>p(K+j,M+.227,rt),.235,hu,3,n.fast?7:14),!n.fast){He(n,(j,rt)=>p(K+j,M+.233,rt),.091,Es,3,9);for(let j=-2;j<=2;j++)n.beam(p(K+.064*j,M+.241,-.19),p(K+.064*j,M+.241,.19),.009,.009,Es,3,3)}}if(!n.fast)for(let V=0;V<9;V++)x(-.208+V*.108,M+.227,.02,.041,.024,.981,Pt(w,.67),3);n.flush()}var{sin:iv,cos:sv,abs:fi,max:rv}=Math,As=U(15855839),ov=U(11251369),Sp=U(7631212),bp=U(2458811);function av(n,t){let e=Ai[t],i=Ms[t],s=$t(436),r=([a,l,c,h])=>(f,u=0)=>nt(a-iv(h)*f,l+u,c+sv(h)*f),o=r(i[0]);for(let a=1;a<i.length;a++){let l=i[a],c=r(l),[h,,f]=l,u=(v,_,w,E,T=3)=>n.quad(o(v,w),o(_,w),c(_,w),c(v,w),E,T),d=(v,_,w,E,T=3)=>n.quad(o(v,_),o(v,w),c(v,w),c(v,_),E,T),p=.893+s()*.051,x=[-1,p,e],m=[1,p,e];n.quad(o(-e),o(e),c(e),c(-e),x,16,m,m,x);let g=f<(t?163:177.4)&&h>-39&&h<32,M=a<5||a>i.length-6;a%4<2&&!M&&u(-.083,.083,.024,As);for(let v of[1,-1]){let _=v<0,w=e*v;if(t===1&&_&&a>Ao&&a<=Wc||(u(w-v*.357,w-v*.211,.023,As),u(w,w+v*.396,.147,ov),d(w,-.017,.15,Sp,9),d(w+v*.39,-.21,.152,se,3),t&&h>-33&&h<27&&f<158.1?(d(w,-.927,-.006,U(4674130),3),d(w,-.71,-.614,U(14993800),7),v===1&&u(-e,e,-.93,U(3088925),18)):(d(w,-(t?8.05:5.85),-.019,Sp,15),t&&v===1&&f<231&&(d(w+.068,-3.02,-2.43,bp,3),d(w+.069,-3.31,-3.19,U(10406870),3))),_&&g))continue;let S=w+v*.174;d(S,.58,.791,fe,24),u(S-.103,S+.1,.805,As),n.fast?a%2===0&&d(S,.109,.613,se,3):(d(S,.565,.631,se,3),d(S,.899,.935,se,24),a%2===0&&n.beam(c(S,.149),c(S,.929),.079,.079,se,3,4))}if(!M&&a%17===1&&!g){let v=r(i[a+1]),_=(w,E)=>{let T=c(2.39+w,.042),S=(E<0?o:v)(2.39+w,.042);return T.lerp(S,fi(E)/T.distanceTo(S))};n.tri(_(0,1.36),_(.648,-.06),_(-.648,-.06),As,3),n.quad(_(-.142,-.05),_(.142,-.05),_(.142,-1.68),_(-.142,-1.68),As,3)}if(!M&&a%13===3&&!g&&!(t===1&&a>Ao-2&&a<Wc+2)){let v=-e-.68;n.beam(c(v,-4),c(v,5.76),.097,.058,se,3,7),n.beam(c(v,5.71),c(v+1.41,6.07),.069,.058,fe,3,5),n.beam(c(v+1.15,6.04),c(v+1.94,6.05),.133,.123,U(4936529),3,5),n.beam(c(v+1.22,5.954),c(v+1.87,5.95),.084,.073,fn,7,4)}o=c}n.flush()}function cv(n,t){let e=Nn(n),i=$t(2104+t*555),s=t?Lt:-.046,r=t?148.5:166.38,o=[];for(let a of[-19.5,-13.9,-7.2,2.3,8.74,14.6]){let l=(f,u=0)=>nt(a+1.33*f,s+u,r-2.03-f*(t?4.1:9.831)),c=(f,u)=>o.some(d=>fi(d[0]-f)<.693&&fi(d[2]-u)<.808);for(let f=0;f<=(t?1:3);f++){let u=f/(t?1:3);n.beam(l(u,.034),l(u,1.057),.046,.048,fe,24,6),n.beam(l(u,.01),l(u,.094),.213,.163,se,3,6)}for(let f of[.454,.93])n.quad(l(0,f),l(1,f),l(1,f+.104),l(0,f+.104),U(2375005),3);let h=5+Math.floor(7*i());for(let f=0;f<h;f++){let u=(f+.49)/(h+.629),d=a+1.43*u+.654+i()*1.28,p=r-1.83-u*(t?5.264:11.69);c(d,p)||fi(d+2.25)<1.94||!t&&fi(p-155.6)<1.1&&[-22.3,-11.9,6.72,17.2].some(x=>fi(d-x)<.994)||!t&&fi(p-158.9)<.8&&fi(d+1.7)<2.3||o.push([d,s,p,(i()-.5)*1.26])}}for(let a of[-16.9,-7.39,4.9,15.42])(t||a!==15.42)&&o.push([a,s,r-1.69,2.74+i()*.86]);if(!t){for(let a of[-1,1]){let l=a<0?-26:24,c=a<0?-32.8:26.8,h=(l+c)/2,f=fi(l-c)+.27;e(h,2.695,154.11,f,5.986,10.88,U(8748918),15),e(h,3.84,159.59,f,.595,.13,bp,3),e(h,3.41,159.59,f,.087,.144,As,3),e(l-a*.15,2.81,154.33,.691,5.808,11.04,se,3);for(let u=0;u<8;u++){let d=149.3+u*1.35;e(l-a*.54,2.82,d,.16,5.786,.152,U(9659456),2)}Ci(n,(u,d)=>nt(l-a*.45,s+d,160+u*6.16),3)}for(let a=-22;a<20;a+=6.83){let l=(c,h)=>nt(a+5.76*c,Lt-.987+h,159.32);n.beam(l(0,0),l(1,0),.146,.146,U(7557180),2,5),n.beam(l(.067,-.149),l(.933,-.149),.065,.065,fn,7,4)}}Ri(n,360,()=>Zc(n,nt,o,t?4328:13771))}function wp(n,t){gp(n,t.junction);let e=Nn(n);for(let s of[0,1]){av(n,s),cv(n,s);let r=Lt*s,o=s?148.5:166.38,a=s?-28:-23,l=s?23:18;for(let c=a;c<l;c+=2.1)e(c+.983,r+.037,o-.374,1.973,.085,.425,U(12629123),3),!(Math.floor((c-a)/2.1)%3===1||fi(c+2.25)<1.66)&&Ci(n,(f,u)=>nt(c+2.1*f,r+u,o-.796),1);for(let c of[-23,-10.4,5.72,17.04]){if(!s&&c===-23)continue;let h=o-1.182;n.beam(nt(c,r,h),nt(c,r+2.92,h),.051,.051,fe,24,7),e(c,r+2.43,h,.811,.773,.091,se,3),ui(n,nt(c-.389,r+2.064,h-.065),nt(c+.389,r+2.064,h-.065),nt(c+.389,r+2.797,h-.065),nt(c-.389,r+2.797,h-.065),1824,312,224,200)}if(!s){for(let c of[-22.3,-11.9,6.72,17.2])yr(n,c,0,155.6,Lt-.91,.87,!0,.76);for(let c of[-16,-4.1,11.85])e(c,Lt-1.018,154,.114,.074,9.32,fn,7)}for(let c of[-1,1])e(-2.4,r+.033,o-1.45+c*.095,s?44.7:38.12,.028,.045,U(14008185),3)}n.flush();let i=(s,r)=>rv(-.24,(r-163)*.112-.38);for(let s=-17;s<7;s+=3.2){let r=i(s,216),o=i(s+3.2,216);n.beam(nt(s,r,216),nt(s,r+1,216),.05,.051,se,3),n.beam(nt(s,r+1,216),nt(s+3.2,o+1,216),.041,.041,fe,24,5)}for(let[s,r]of[[-17,186],[-4.8,198],[15,189],[3.91,221],[-26,215]]){let o=i(s,r);n.beam(nt(s,o-.3,r),nt(s,o+6.3,r),.09,.058,se,3),n.beam(nt(s,o+6.3,r),nt(s,o+6.56,r),.25,.118,As,7)}n.flush(),Ri(n,682,()=>{for(let s of Cd)Mp(n,s)})}var{sin:Pe,cos:Ge,PI:il,abs:lv}=Math,zn=2*il;function hv(n,t,e,i,s){let r=$t(s),o=U(4858904),a=U(3549220),l=U(4285731),c=U(1583897),h=(p,x,m)=>t(x*Ge(p),m,x*Pe(p)),f=[13964357,14430544,13835050,9572916,15901241,15386720,15943203];Be(n,(p,x)=>h(p,e,x),-.05,.231,o,2,i),Be(n,(p,x)=>h(p,x,.239),e-.686,e,a,1,i),Be(n,(p,x)=>h(p,e-.684,x),.012,.24,c,2,i);for(let p=0;p<i;p++){let x=zn*p/i,m=zn*(p+1)/i,g=Pt(o,.71+.46*r());n.quad(h(x,e-.038,.017),h(m,e-.04,.017),h(m,e+.027,.279),h(x,e+.027,.279),g,2),n.fast||n.beam(h(x,e+.038,.278),h(m,e+.038,.278),.023,.023,U(11687992),2,4)}if(!n.fast)for(let p=0;p<i;p++){let x=(p+.5)*zn/i,m=(M,v,_)=>t(e*Ge(x)+v*Ge(M),_,e*Pe(x)+v*Pe(M)),g=U(7417631,.69+r()*.587);for(let M=0;M<9;M++){let v=zn*M/9,_=zn*(M+1)/9,w=Pt(g,.67+.362*Ge(v+.61));n.quad(m(v,.111,.004),m(_,.111,.004),m(_,.156,.289),m(v,.156,.289),Pt(w,.43),2,Pt(w,.55),w,w),n.quad(m(v,.169,.268),m(_,.169,.268),m(_,.173,.321),m(v,.173,.321),Pt(w,1.47),2)}}let d=i*(n.fast?5:18);for(let p=0;p<d;p++){let x=r()*zn,m=e-r()*.648,g=.328+r()*.192,M=Ge(x)*m,v=Pe(x)*m,_=(T,S,y)=>t(M+T,S,v+y),w=(n.fast?.163:.073)+.093*r(),E=U(f[Math.floor(r()*(m>e-.264?4:3))+(m>e-.264?0:4)],.77+.41*r());for(let T=0;T<3;T++){let S=x+T*zn/3,y=_(w*Ge(S),g-.026,w*Pe(S)),b=_(w*Ge(S+2.094),g-.026,w*Pe(S+2.094));n.tri(_(0,.21,0),y,b,c,5,l,Pt(l,.71+r()*.29));let A=.049*r()+w*.389;n.tri(_(0,g+.069,0),_(A*Ge(S),g,A*Pe(S)),_(A*Ge(S+2.094),g,A*Pe(S+2.094)),Pt(E,1.37),5,E,Pt(E,.72))}}}function uv(n){let t=$t(6203);for(let[e,i,s,r]of Oc){let o=(c,h,f)=>nt(e+h*Ge(c),f,i+h*Pe(c)),a=n.fast?20:48;He(n,(c,h)=>nt(e+c,.16,i+h),r,U(2630938),5,a,U(4539942)),Be(n,(c,h)=>o(c,r,h),-.07,.325,U(6578784),15,a),Be(n,(c,h)=>o(c,h,.335),r-.273,r+.049,U(10393480),9,a),Be(n,(c,h)=>o(c,r-.271,h),.131,.335,U(4868403),3,a);let l=(c,h)=>nt(e+.173*Pe(c*5.2)+h*.89*c,s*c,i-.247*Pe(c*4.7)+.796*h*c);for(let c=0;c<12;c++){let h=c/12,f=.303*(1-h*.967),u=U(7828072,.671+t()*.7);if(n.beam(l(h,0),l(h+1/12,0),f,f-.024,u,2,9),c>=2){let d=t()*zn,p=Ge(d),x=Pe(d),m=(1-h)*.219,g=l(h+.219*(1-h),0),M=l(h+.87*(1-h),0);g.x+=p*s*.032,g.z+=x*s*.032,M.x+=p*s*.091,M.z+=x*s*.091,n.beam(l(h,0),g,m,.673*m,u,2,6),n.beam(g,M,.673*m,.011,u,2,5)}}if(!n.fast)for(let c=0;c<9;c++){let h=c*zn/9;for(let f=0;f<5;f++){let u=f/12,d=.298*(1-u*.965),p=l(u,0),x=l(u+.071+t()*.046,0);p.x+=Ge(h)*d,p.z+=Pe(h)*d,x.x+=Ge(h)*(d-.033),x.z+=Pe(h)*(d-.033),n.beam(p,x,.021+t()*.018,.004,U(c%3===0?3619638:11906712),2,4)}}}n.flush()}function Tp(n){uv(n);let t=(h,f,u)=>nt(-2.25+h,f,-35.75+u),e=(h,f,u)=>t(f*Ge(h),u,f*Pe(h));He(n,(h,f)=>t(h,.059,f),5.513,U(3491398),3,64,U(1584171)),Be(n,(h,f)=>e(h,4.454,f),.016,.191,se,3,76),Be(n,(h,f)=>e(h,f,.193),4.37,4.59,fe,24,76),He(n,(h,f)=>t(h,.128,f),4.38,U(1656648),25,60,U(1588290)),hv(n,t,5.369,108,153);let i=[[-2.82,.654,.016],[-2.24,.851,.079],[-1.512,1.029,.136],[-.78,.898,.196],[-.08,.585,.19],[.477,.47,.173],[1.061,.489,.162],[1.575,.759,.186],[1.937,1.212,.243],[1.955,1.693,.295],[1.672,2.025,.316],[1.204,2.114,.333],[.756,1.994,.37],[.431,1.694,.386],[.36,1.315,.352],[.575,1.039,.254],[.881,1.012,.091],[1.043,1.227,.002]],s=new us(i.map(h=>new O(...h)),!1,"centripetal"),r=n.fast?63:114,o=(h,f)=>{let u=s.getPoint(h),d=s.getTangent(h),p=Ge(f)*u.z;return t(u.x-p*d.y,u.y+p*d.x+.029,.23*Pe(f)+.48*Pe(h*il*2.18))},a=n.fast?8:16,l=(h,f)=>{let u=f*zn/a,d=lv(Ge(u)),p=d**11,x=.499+.288*Pe(u*1.88+h*5.13)+.117*Pe(h*15);return[.002+p*.119,.255+.417*x+.162*p,.279+.414*x+.188*p]};for(let h=0;h<r;h++){let f=h/r,u=(h+1)/r;for(let d=0;d<a;d++){let p=d*zn/a,x=(d+1)*zn/a;n.quad(o(f,p),o(u,p),o(u,x),o(f,x),l(f,d),25,l(u,d),l(u,d+1),l(f,d+1))}n.beam(o(f,il),o(u,il),.018,.017,U(10021336),24,4),n.beam(o(f,0),o(u,0),.028,.028,U(481622),24,4)}for(let h of[.215,.586,.844])n.beam(t(h,.11,.31),t(h,.39,.306),.055,.049,se,3,5);n.flush();let c=(h,f,u)=>nt(6.4+h,Lt+f,65.86+u);He(n,(h,f)=>c(h,.164,f),3.524,U(3954987),5,48),Be(n,(h,f)=>c(3.69*Ge(h),f,3.69*Pe(h)),0,.342,U(5529177),3,48),Be(n,(h,f)=>c(f*Ge(h),.351,f*Pe(h)),3.338,3.697,un,2,48),Ri(n,224,()=>$i(n,nt,[[9.74,-21.86,.976,-.424,3684937,14536375,2700091,1,.75],[10.49,-21.38,.89,-.37,10170160,4467494,13087893,.921,.4],[-12.2,-25.8,1.019,.186,1583675,null,6698793,.968,.92],[-11.34,-24.9,.969,-.122,13483682,14997695,3157035,.916,.58]]))}var{sin:di,cos:Tn,exp:fv,abs:Ep,PI:Oo,max:dv,min:RS}=Math,uu=(n,t)=>fv(-n*n/(t*t));function Ap(n,t,e,i,s,r,o,a,l){for(let c=0;c<t.length;c++){let[h,f,u]=t===Jh?t[c]:np[t[c]],d=e+(c-(t.length-1)*.5)*o,p=M=>h.map(([v,_])=>nt(d+v*r*.001,i+_*r*.001,M)),x=p(s),m=p(s+l);for(let M=0;M<f.length;M+=3){let v=f[M],_=f[M+1],w=f[M+2];n.tri(x[v],x[_],x[w],a,8),n.tri(m[v],m[w],m[_],Pt(a,.63),8)}let g=Pt(a,.47);for(let M of u)for(let v=1;v<M.length;v++){let _=M[v-1],w=M[v];n.quad(x[_],x[w],m[w],m[_],g,8)}}}function Cp(n,t){let e=$t(30489);$i(n,nt);let i=U(8606520),s=U(3482396),r=U(6897187),o=U(3356995),a=U(9149085),l=U(8429733),c=U(16764283,1.11),h=U(2177602),f=Nn(n),u=(S,y,b,A,P,D,z=2,H=P,N=7)=>n.beam(nt(S,b,y),nt(S,A,y),P,H,D,z,N),d=(S,y)=>{let A=(1-Jt(37,64,Ep(S)))*Jt(pr(S)-5,pr(S)+4,y)*(1-Jt(6,14,y)),P=Jt(Xi(S)-3,Xi(S)+3,y)*(1-Jt(10,18,S)),D=1-.319*dv(A,P);D*=1-.23*uu(y+3,7)*uu(S-16,5);let z=.97+.086*di(y*.073)+.044*Tn(S*.11);return U(10199717,D*z)},p=(S,y)=>Td(S/51,y/44);for(let S=0;S<51;S++)for(let y=0;y<44;y++){let z=function(H,N){n.quad(P[H],P[N],A(b[N],-1.35),A(b[H],-1.35),U(8748916),15),n.beam(A(b[H],-.027),A(b[N],-.027),.131,.127,a,3,5)},b=[p(S,y),p(S+1,y),p(S+1,y+1),p(S,y+1)],A=(H,N)=>nt(H[0],N,H[1]),P=b.map(H=>A(H,-.046)),D=b.map(H=>d(...H));n.quad(...P,D[0],4,...D.slice(1)),y===0&&z(0,1),S||z(0,3),S===50&&z(1,2)}n.flush();function x(S,y,b,A,P=6,D=1){let z=U(5057564,D),H=U(9918766,D);u(S,y,-.19,.31,A*1.18,U(3356219),3,A*1.12,12);let N=[];for(let Z=0;Z<=10;Z++){let L=Z/10,q=A*(1-.14*L+4.64*m(L)),V=L*b,K=[];for(let j=0;j<12;j++){let rt=j*Oo/6,Mt=q*(1+.19*Tn(6*rt)*L*L);K.push(nt(S+Mt*Tn(rt),V,y+Mt*di(rt)))}if(Z>0)for(let j=0;j<12;j++){let rt=(j+1)%12,Mt=Pt(z,(.83+.23*Tn((j-.8)*.5236))*(.92+.21*L));n.quad(N[j],N[rt],K[rt],K[j],Mt,2)}N=K}if(!n.fast)for(let Z=0;Z<P;Z++){let L=Z*Oo*2/P+.16,q=V=>nt(S+A*(.63+4.26*m(V))*di(L),b*(.125+.844*V),y+A*(.63+3.81*m(V))*Tn(L));for(let V=0;V<6;V++){let K=V/6,j=A*(.201+.21*K);n.beam(q(K),q(K+1/6),j,j+A*.049,Pt(H,.8+.14*Tn(L)),2,6)}}}function m(S){let y=S*S;return y*y}let g=(S,y,b=0)=>nt(S,zc(S,y)+b,pr(S)+Bc(S)*y/16.08),M=U(6372907);for(let S=-47;S<53;S++){let y=S,b=S+1;for(let A=0;A<12;A++){let P=A*1.34,D=P+1.34,z=g(y,P),H=g(b,P),N=g(b,D),Z=g(y,D);if(n.quad(z,H,N,Z,Pt(U(6053992),.94+.056*di(y*.31)),20),n.quad(g(y,P,-.39),g(b,P,-.39),g(b,D,-.39),g(y,D,-.39),Pt(M,.71+.047*Tn(S*.41)+.11*di(P*.35)),2),A===0&&(n.quad(z,H,g(b,P,-1.27),g(y,P,-1.27),U(2830393),3),n.quad(g(y,P,-1.27),g(b,P,-1.27),g(b,D,-.68),g(y,D,-.68),U(4336160),2),n.beam(g(y,P,.02),g(b,P,.02),.066,.066,U(7503241),3,4)),A===11&&n.quad(Z,N,g(b,D,-.9),g(y,D,-.9),o,3),S===52&&n.quad(H,N,g(b,D,-.92),g(b,P,-.92),o,3),!n.fast&&S%3===0&&A%3===1){let L=g(y,P,-.68),q=g(y,P,-1.04);n.beam(L,q,.056,.057,U(3613980),3,5),n.beam(q,g(y,P,-1.115),.092,.082,U(16768915,1.3),7,6)}!n.fast&&S%2===0&&n.beam(g(y,P,.017),g(y,D,.017),.033,.033,o,3,4)}}for(let S=-45;S<=49;S+=2)for(let y=0;y<8;y++){let b=.39+y*1.911,A=.39+(y+1)*1.911;for(let P of[-1,1]){let D=S+y%2;n.beam(g(D,b,-.546),g(D+P*2,A,-.546),.237,.238,P===1?U(7816751):U(6370594),2,4)}}for(let S=0;S<=8;S++){let y=.37+S*1.914;for(let b=-47;b<53;b+=2)n.beam(g(b,y,-.74),g(b+2,y,-.74),.169,.167,U(S%2?6304546:6701611),2,4)}for(let[S,y,b]of[[-34,12,1.09],[-17,9,1.147],[25.61,9,1.034],[35.75,6,1.059],[48.17,9,.696]])x(S,pr(S)+Bc(S)*y/16.08,zc(S,y)-.834,b);n.flush();let v=(S,y,b=0)=>{let A=ue(Xi(S),37,y);return nt(S,li(S,A)+b,A)};for(let S=-56;S<12;S++){let y=S,b=S+1;for(let A=0;A<19;A++){let P=A/19,D=(A+1)/19,z=v(y,P),H=v(b,P),N=v(b,D),Z=v(y,D);if(n.quad(z,H,N,Z,U(A<2?6713720:7831365,.937+.144*e()),A<2?3:5),n.quad(v(y,P,-.71),v(b,P,-.71),v(b,D,-.71),v(y,D,-.71),Pt(s,.54+.08*e()),2),A===0||A===18){let L=A===0?0:1;n.quad(v(y,L),v(b,L),v(b,L,-.75),v(y,L,-.75),U(5990252),3),n.beam(v(y,L,.02),v(b,L,.02),.069,.07,a,3,4),n.beam(v(y,L,-.69),v(b,L,-.69),.049,.05,U(11715012),3,4)}if(S===11||S===-56){let L=S===11?12:-56;n.quad(v(L,P),v(L,D),v(L,D,-.83),v(L,P,-.83),o,3)}if(A<2&&!n.fast){let L=v(y,P,.027),q=v(b,P,.027);n.beam(L,v(b,D,.024),.026,.026,a,3,4),n.beam(q,v(y,D,.026),.026,.026,a,3,4)}}}let _=$t(8313);for(let S=0;S<(n.fast?1100:7360);S++){let y=S%4!==0,b=y?_()*29-18:_()*66-55,A=Xi(b)+3.44+_()*(y?6.2:15),P=li(b,A),D=.193+_()*.692,z=(_()-.63)*.213,H=(.022+_()*.038)*(n.fast?2.48:1),N=nt(b+z,P+D,A+.1*_()),Z=U(_()>.56?9999701:6385980,.66+.43*_());n.tri(nt(b-H,P-.08,A-.01),nt(b+H,P-.08,A+.014),N,Z,5,U(6516017),U(12959074,.71+_()*.38))}n.flush();for(let S of[-51,-41,-31,-21,-11,6])for(let y of[12,20,28,35])y<Xi(S)+1||x(S,y,li(S,y)-.68,.48,6,.74);for(let S=12;S<=34;S+=6.6)for(let y=-51;y<=9;y+=6.38){if(S<Xi(y)+2.7)continue;let b=P=>{let D=y+Tn(P)*2.87,z=S+di(P)*2.65;return nt(D,li(D,z)-.83,z)},A=e()*6.28;for(let P=0;P<20;P++){let D=A+P*.269,z=b(D),H=b(D+.27);n.beam(z,H,.049,.049,c,7,4)}}for(let[S,y]of[[143,261],[243,285],[747,363],[809,350],[1192,349],[1326,375]]){let b=-.346+(S-728)*.01015,A=li(b,21.46);u(b,21.46,A-.1,6.43+(390-y)*.01015,.034,o,3),f(b,A+.035,21.46,.244,.068,.251,o,3)}Ap(n,Jh,-.346,6.43,21.39,1.015,0,U(13633056),.127),n.flush(),f(-26.92,2.49,29.7,6.19,5.12,18.88,U(2630433),2),f(-23.67,2.4,29.7,.19,4.53,18.88,h,19);for(let S=0;S<6;S++)f(-23.53,2.42,20.7+S*3.12,.148,4.95,.145,o,3);f(-4.1,3.86,34.5,26.52,.812,.303,U(1649460),3),Lo(n,-4.1,3.86,34.33,26.38,.729,0),f(-8.5,3.46,25.49,24.6,.62,.41,U(1910828),3),Ap(n,"\u68C0\u7968\u5165\u53E3",-3.45,3.246,25.244,.426,.688,U(16771759,1.24),.024);for(let S=-12;S<=3;S++){let y=-2.25+(S+.5)*1.61;if(!(Ep(y+2.25)<.68)){f(y,.516,26.3,.29,1.018,2.03,U(9871262),3),f(y,.636,25.271,.293,.705,.019,U(2699830),3),f(y,.419,25.249,.189,.006,.014,o,3);for(let b=0;b<3;b++)f(y,.963-b*.025,25.248,.064+.055*b,.015,.017,U(7536534),7);if(f(y,1.053,26.04,.3,.061,1.51,U(2242372),6),f(y,1.076,25.5,.19,.023,.21,U(5631915),7),f(y,1.415,26.23,.068,.71,.088,a,3),f(y,1.54,26.17,.258,.395,.135,U(3159096),3),f(y,1.54,26.09,.214,.338,.036,U(3374504),7),f(y,1.578,26.069,.163,.149,.012,U(1191761),7),f(y,1.456,26.069,.104,.012,.012,U(10018217),7),f(y,1.422,26.069,.146,.011,.012,U(16448751),7),S%2===0)for(let b=0;b<5;b++){let A=10.2+3.36*b;u(y,A,0,1.01,.041,a,3),u(y,A,.008,.079,.194,o,3),b<4&&n.beam(nt(y,.9,A),nt(y,.9,A+3.36),.029,.03,U(2440274),3,5)}}}for(let S of[-22,-13,7])f(S,1.24,20.19,2.38,2.52,1.76,U(10115369),2),f(S,1.63,19.28,2.17,1.04,.09,U(862009),6),f(S,2.59,20.17,2.68,.23,2.1,o,3);u(10.14,26.3,.07,13.7,.077,a,3,.04);let w=(S,y,b=0)=>nt(10.14-2.39*S,13.58-1.59*y-.48*S,26.3+di(S*7.8)*.23+b);for(let S=0;S<39;S++){let y=S/39,b=(S+1)/39,A=U(14096419,.731+.241*Tn(8.9*y)),P=U(14096419,.731+.241*Tn(8.9*b));n.quad(w(y,0),w(b,0),w(b,1),w(y,1),A,8,P,P,A)}for(let[S,y,b]of[[5,5,3],[10,2,1],[12,4,1],[12,7,1],[10,9,1]]){let A=S===5?-Oo*.5:Math.atan2(5-y,5-S),P=D=>w((S+b*(D%2?.382:1)*Tn(A+D*Oo/5))/30,(y+b*(D%2?.382:1)*di(A+D*Oo/5))/20,-.026);for(let D=0;D<10;D++)n.tri(w(S/30,y/20,-.026),P(D),P(D+1),U(16504619,.93),8)}n.flush();let E=(S,y=0,b=0)=>nt(dr(S)+Ed(S)*y,zh(S)+b,S);for(let S=-19;S<66;S++){n.quad(E(S),E(S+1),E(S+1,1),E(S,1),U(10266021,.981-.414*uu(S-1,9)),S<34?4:17);for(let y of[0,1])n.quad(E(S,y),E(S+1,y),E(S+1,y,-7.46),E(S,y,-7.46),U(4477007),15),n.beam(E(S,y,.061),E(S+1,y,.061),.111,.11,o,3,5);S%3===1&&S>8&&n.beam(E(S,.54,.021),E(S+1,.54,.021),.034,.036,U(15263192),3,3)}for(let S of[0,1])Ci(n,(y,b)=>E(-19+85*y,S,b),43,!0);for(let S=0;S<19;S++){let y=18+S,b=(A,P,D=0)=>nt(ue(12,dr(A),P),ue(li(12,A),zh(A),P)+D,A);n.quad(b(y,0),b(y+1,0),b(y+1,1),b(y,1),U(4677934),5),n.quad(b(y,0),b(y+1,0),b(y+1,0,-5),b(y,0,-5),U(5194546),2)}let T=(S,y,b,A)=>{let P=(D,z=0,H=0)=>nt(S+Tn(A)*D+di(A)*z,y+H,b-di(A)*D+Tn(A)*z);f(S,y+.237,b,1.84,.422,.68,U(11230502),2,A),f(S,y+.468,b,1.942,.109,.769,U(12745271),2,A),f(S,y+.128,b,1.914,.098,.773,U(8864537),2,A),f(S,y+.512,b,1.754,.03,.618,U(4797208),1,A);for(let D=-5;D<=5;D++)n.beam(P(D*.17,-.356,.139),P(D*.17,-.356,.45),.011,.011,r,2,4);for(let D=0;D<(n.fast?26:87);D++){let z=(e()-.5)*1.86,H=(e()-.5)*.684,N=.693+.42*e(),Z=P(z+.139*e()-.07,H+.18*e()-.09,N);if(n.tri(P(z-.051,H,.49),P(z+.064,H,.5),Z,U(1853221),5,U(3235878),U(9540425)),D%2===0){let L=.02+.083*e(),q=U(D%3===0?15772208:D%3===1?13582417:14825517,.65+.46*e());n.tri(Z.clone().add(we(-L,0,0)),Z.clone().add(we(L,0,0)),Z.clone().add(we(.02,L*1.38,.034)),q,5)}}};for(let S=0;S<11;S++){let y=-18.31+S*1.884;T(dr(y)-.716,.012,y,-1.18)}for(let S=0;S<9;S++)T(25+S*3.19,.02,-3.4+.23*S,-.065);for(let S=0;S<5;S++)T(-26+S*2.29,.02,-9.1,.034*S);for(let S=0;S<6;S++){let y=81+S*2.94;T(an(y)-1.12,Lt+.027,y,-Math.atan2(2,an(y+1)-an(y-1)))}for(let S=0;S<5;S++){let y=-41+S*2.93;u(y,-28,0,5.72,.078,U(3423808),3,.049),f(y,5.55,-27.76,.16,.07,.79,o,3),f(y,5.512,-27.54,.14,.031,.35,c,7)}n.flush(),Tp(n),hp(n),fp(n),wp(n,t)}var Rp=en+`
attribute vec4 params;
varying vec3 vPos;
varying vec4 vData;
void main(){
 vData=params;vPos=position;
 gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
}`,Pp=Rn+`
uniform sampler2D tstone,tbark,tcliff,tmoss,tpebble,tboards,tirradiance,tysj;
varying vec3 vPos;
varying vec4 vData;
float randomCell(vec2 p){return rand(floor(p));}
float pavingLight(vec2 q,float y,int kind){
 vec3 map=texture2D(tirradiance,vec2(.5+q.x/128.,1.-(q.y+80.)/256.)).rgb;
 float occlusion=kind==4?mix(map.r,1.,smoothstep(.07,.41,y)):kind==17?mix(1.,map.g,smoothstep(5.61,6.53,y)):map.b;
 return mix(occlusion,1.,.11+uCover*.21+uHaze*.08);
}
void main(){
 vec3 p=vPos;
 if(clipped(p))discard;
 if(uPass==2.){if(vData.w>25.5&&vData.w<26.5)discard;gl_FragColor=writeDepth();return;}
 vec3 c=vData.xyz;
 float coverage=1.;
 int k=int(floor(vData.w+.5));
 vec3 n=normalize(cross(dFdx(p),dFdy(p)));
 float shadow=localSun(p+n*.21);
 float frost=snowDust();
 if(k==26){
   vec4 ink=texture2D(tysj,c.xy);
   if(ink.a<.001)discard;
   gl_FragColor=vec4(aerial(ink.rgb/ink.a,p),ink.a);return;
 }
 if(k==21){
   gl_FragColor=vec4(aerial(texture2D(tboards,c.xy).rgb*c.z,p),1.);return;
 }
 if(k==11){
  vec2 uv=vec2(p.x+.27*p.z,p.y-.41*p.z);
  vec3 cliff=texture2D(tcliff,uv*vec2(.125,.081)).rgb;
  float chunk=texture2D(tstone,uv*vec2(.23,.144)).r;
  float moss=texture2D(tmoss,p.xz*.225).g;
  c*=.165+cliff*1.14+chunk*.692;
  c*=.67+noiseF(uv*.094)*.63;
  c=mix(c,c*vec3(.93,1.08,.89)*(.775+moss*.46),smoothstep(.48,.873,n.y+.21*noiseM(uv*.19))*.79);
  c*=.74+.39*shadow;
  c=mix(c,iceTone(chunk),frost*smoothstep(.28,.96,n.y+.46*chunk));
 }else if(k==12||k==13){
  float u=c.x,t=c.y,id=c.z;
  float r=fract(id);
  vec2 st=vec2((u-.5)*(.12+.17*r)+id,t*.621-uTime*.29);
  float turbulent=noiseM(st*vec2(1.24,.68))-.5;
  float phase=t*1.94+id-uTime*(.851+.023*r);
  float drift=sin(t*10.+uTime*3.4+id*181.)*.035+sin(phase*6.2)*.034;
  float column=u+drift+turbulent*(.052+.15*t);
  float strand=texture2D(tnoise,vec2(id+column*.34+.012*turbulent,t*.117-uTime*.061)).g;
  float fine=texture2D(tnoise,vec2(id*.342+column*.122,phase*.089)).r;
  float aeration=texture2D(tnoise,vec2(id+u*.21,phase*.38)).g;
  vec2 foamUV=vec2(1.11*id+column*.55+turbulent*.09,phase*.44);
  float bubbles=noiseF(foamUV);
  float froth=noiseM(foamUV*vec2(.48,1.07));
  // Rip the borders into accelerated filaments. Each layer carries its
  // own velocity and breaks into droplets independently at shelf height.
  vec2 slip=vec2(id*.43+column*(.76+r*.5)+turbulent*.076,phase*.158);
  float threads=noiseF(slip);
  float spray=noiseF(slip*vec2(1.32,3.74)+.025*vec2(turbulent,bubbles));
  float rim=abs(column-.5)*2.+(bubbles-.5)*(.18+.34*t);
  float density=(k==13?.61:.928)+.37*(fine-.51)+.25*(aeration-.5)-.21*rim;
  float broad=smoothstep(.64,1.,t);
  float rush=.274*strand+.461*threads+.265*spray-.5;
  float fringe=density+.66*rush+.354*(strand-.49)-.37*rim-.131*t;
  coverage=smoothstep(-.031,.572,fringe)*inv(.736,1.104,rim-rush*.81);
  coverage*=k==13?.48+.36*threads:.758+.27*spray;
  if(coverage<.034)discard;
  float air=sat(.212+.363*t+.82*(fine-.45)+.691*(strand-.43)+.362*(aeration-.5)+broad*.151+.426*(froth-.48)+.367*(bubbles-.5)+.51*rush);
  vec3 tone=mix(vec3(.228,.351,.379),vec3(.998,1.,.997),air);
  tone=mix(tone,vec3(.95,.976,1.),sat(air+.22)*(.24+smoothstep(.1,.69,density)*.22));
  c=tone*(.744+.154*shadow+.174*strand+.145*(aeration-.5)+.14*(bubbles-.49)+rush*.218);
  c=mix(c,vec3(.876,.942,.971),.094+.114*sat(t));
  c=mix(c,mix(vec3(.397,.691,.781),vec3(.973,.99,1.),strand),.63*uSeason.w);
 }else if(k==14){
   float foam=noiseM(p.xz*.033+vec2(.0,uTime*.019))*.66+noiseF(p.xz*.13+uTime*.03)*.45;
   coverage=smoothstep(c.r-.094,c.r+.249,foam)*.932;
   if(coverage<.029)discard;
   c=mix(vec3(.3,.61,.613),vec3(.97,.987,.99),smoothstep(.22,.7,foam))*(.864+.087*shadow);
 }else{
   vec2 st=p.xz+p.y*vec2(.63,.35);
   float grain=texture2D(tnoise,st*.071).g;
   if(k==2)c*=.637+texture2D(tbark,st*.286).r*.84;
   if(k==3)c*=.94+grain*.125;
   if(k==4){
    vec2 q=vec2(dot(p.xz-vec2(3552.,-11938.),vec2(-.925,.38)),dot(p.xz-vec2(3552.,-11938.),vec2(.38,.925)));
    float r=length(q-vec2(-2.25,-35.75));
    float row=floor(r/.19);
    vec2 tile=vec2(atan(q.y+35.75,q.x+2.25)*floor(3.14159*(row+.5)*.19/.39)/3.14159,r/.19);
    tile.x+=mod(floor(tile.y),2.)*.5;
    vec2 width=fwidth(tile),f=abs(fract(tile)-.5);
    float edge=1.-(1.-smoothstep(.421,.497,f.x))*(1.-smoothstep(.422,.5,f.y));
    float aa=inv(.22,1.12,length(cameraPosition-p)*.0066);
    c*=.81+grain*.29+.115*(randomCell(tile)-.5)*aa;
    c*=1.-.43*aa*edge;
    c*=.90+.127*shadow;
    float arc=abs(fract(r*.57)-.5);
    float stripe=inv(.018,.054,arc)*inv(.14,.79,fwidth(r))*inv(18.,27.,r);
    c=mix(c,vec3(.77,.79,.796),stripe*.53);
    c*=pavingLight(q,p.y-2002.45,4);
    c=mix(c,vec3(.786,.845,.87),frost*.64*inv(-18.,-7.,q.y));
   }
   if((k>=17&&k<=20)||k>=22){
     vec2 uv=p.xz-vec2(3552.,-11938.);
     float x=dot(uv,vec2(-.925,.38)),z=dot(uv,vec2(.38,.925)),y=p.y-2002.45;
     float d=length(cameraPosition-p);
     float r=length(vec2(x-4.3,(z-79.)*.76));
     float fine=texture2D(tstone,p.xz*.239).g;
     if(k==17||k==22){
       c*=pavingLight(vec2(x,z),y,k);
       float t=x+.84*sin(.16*z)+.0028*(z-64.)*(z-64.);
       vec2 cell=vec2(t/.351,z/.189);
       cell.x+=.5*mod(floor(cell.y),2.);
       float edge=max(abs(fract(cell.x)-.5),abs(fract(cell.y)-.5));
       float aa=inv(.17,1.07,max(fwidth(cell.x),fwidth(cell.y)));
       c*=.761+.21*grain+.316*fine+aa*(.135*(randomCell(cell)-.5)-.27*smoothstep(.421,.502,edge));
       if(k==17){
        float wave=.81*(r+2.64*sin(x*.156+sin(z*.099))+1.96*cos(z*.239+.82*sin(x*.09)));
        float width=min(.27,.52*fwidth(wave));
        float line=inv(.036-width,.077+width,abs(fract(wave)-.5));
        c=mix(c,vec3(.899,.911,.892),line*.79*inv(.26,1.67,width*2.1));
        float exposed=step(roofHeight(vec2(x,z)),y+.19);
        c*=.87+.16*shadow-.095*uRain*exposed;
        c=mix(c,vec3(.84,.91,.94),exposed*frost*(.53+.19*grain));
       }else{
        float glint=pow(abs(sin(.29*z+x*.069)),8.);
        c+=vec3(.089,.067,.038)*glint*(.49+.81*fine);
       }
     }
     if(k==18){
       float a=(x+.41*sin(z*.45)+1.08*sin(z*.11))*3.7;
       float slat=smoothstep(.06,.17,fract(a))*inv(.51,.87,fract(a));
       c*=.71+.42*grain+inv(.19,1.32,fwidth(a))*(slat*.73-.411);
     }
     if(k==19||k==23||k==25){
       vec3 ray=normalize(p-cameraPosition);
       float edge=pow(1.-abs(dot(ray,n)),3.);
       float band=.49+.5*sin(x*.88-z*.59+y*.18);
       float change=noiseM(vec2(x+z*.7,y)*.113);
       float top=smoothstep(.46,.71,change+.08*band);
       vec3 glint=mix(vec3(.048,.097,.088),vec3(.31,.494,.59),top);
       if(k==25)c=c*(.8+.34*grain)+glint*.36+vec3(.12,.35,.37)*edge;
       else c=mix(c,glint,k==19?.36:.46)+edge*vec3(.085,.121,.158)+.036*band;
     }
     if(k==20){
       vec2 tile=vec2(x/.52,z/.286);
       tile.x+=mod(floor(tile.y),2.)*.5;
       float edge=max(abs(fract(tile.y)-.5),abs(fract(tile.x)-.5));
       c*=.793+.228*grain+.213*fine+inv(.12,.934,max(fwidth(tile.x),fwidth(tile.y)))*(.092*(randomCell(tile)-.5)-.227*smoothstep(.414,.51,edge));
       c=mix(c,vec3(.9,.943,.96),frost*.86);
     }
     if(k==24)c*=.81+.25*grain+.442*pow(abs(dot(n,normalize(cameraPosition-p))),6.);
   }
   if(k==5)c=mix(c*(.68+grain*.67),vec3(.81,.898,.926),frost*.92);
   if(k==6)c=mix(c,vec3(.397,.625,.676),.225+.34*pow(1.-abs(dot(n,normalize(cameraPosition-p))),3.));
   if(k==9){
     float grit=texture2D(tstone,p.xz*.51).g;
     float worn=noiseM(st*.005+vec2(.27,.22));
     c*=.618+.21*grain+.44*grit+.173*worn;
     c*=.81+.25*shadow-.125*uRain;
     c=mix(c,vec3(.827,.89,.94),frost*(.49+.24*grain));
   }
   if(k==16){
     float density=c.y;
     float crossRoad=abs(c.x);
     float worn=abs(abs(crossRoad-.441)*c.z-.813);
     float track=inv(.057,.457,worn+.068*(grain-.5));
     float sand=smoothstep(.72,1.,crossRoad+.084*(grain-.5));
     float macro=noiseM(p.xz*.0043);
     float fine=texture2D(tstone,p.xz*.616).x;
     float salt=texture2D(tnoise,p.xz*.413).g;
     c=mix(vec3(.466,.483,.502),vec3(.627,.612,.564),sand*.825);
     c*=density*(.679+.18*grain+.21*macro+.248*fine+.26*(salt-.51)-.089*track);
     c*=.756+.258*shadow-.16*uRain;
     c+=.098*uRain*(.33+track*.67)*pow(1.-abs(dot(n,normalize(cameraPosition-p))),3.);
     c=mix(c,vec3(.827,.89,.94),frost*(.42+.31*grain+.29*sand-.38*track));
   }
   if(k==15){
     vec2 q=vec2(.59*p.x+.638*p.z,p.y);
     vec3 rock=texture2D(tcliff,q*.156).rgb;
     float mortar=smoothstep(.423,.502,abs(fract(q.y*2.22)-.5))*inv(.08,.41,fwidth(q.y));
     c*=.44+rock*1.269+.36*grain-.233*mortar;
     c*=.77+.24*shadow;
   }
   if(k!=7&&k!=8)c*=.85+.15*shadow;
   if(k==7){gl_FragColor=vec4(aerial(c,p),1.);return;}
 }
 float wet=k<7||k==11?1.-uRain*.12:1.;
 vec3 tint=mix(vec3(1.),vec3(1.089,.862,.693),uEvening);
 gl_FragColor=vec4(aerial(surround(c*tint*wet),p),coverage);
}`,pv=we(0,1,0),sl=class{constructor(t,e,i,s=!1){this.fast=s,this.mat=t,this.root=e,this.range=i,this.arr=[]}tri(t,e,i,s,r=1,o=s,a=s){this.arr.length>=168e3&&this.flush(),this.arr.push(t.x,t.y,t.z,s[0],s[1],s[2],r,e.x,e.y,e.z,o[0],o[1],o[2],r,i.x,i.y,i.z,a[0],a[1],a[2],r)}quad(t,e,i,s,r,o=1,a=r,l=r,c=r){this.tri(t,e,i,r,o,a,l),this.tri(i,s,t,l,o,c,r)}beam(t,e,i,s,r,o=2,a=6,l=pv){if(this.fast){if(i<.024)return;a=Math.min(4,a)}let c=e.clone().sub(t);if(c.lengthSq()<1e-7)return;c.normalize();let h=(Math.abs(c.dot(l))>.973?we(0,0,1):l).clone().cross(c).normalize(),f=c.clone().cross(h),u,d;for(let p=0;p<=a;p++){let x=2*Math.PI*p/a+Math.PI/a,m=h.clone().multiplyScalar(Math.cos(x)).addScaledVector(f,Math.sin(x)),g=t.clone().addScaledVector(m,i),M=e.clone().addScaledVector(m,s);if(p){let v=o===7?1:.82+.205*m.y-.17*m.x+.096*m.z;this.quad(u,d,M,g,Pt(r,v),o)}u=g,d=M}}flush(t=!1){if(!this.arr.length)return;let e=new De,i=new Zr(new Float32Array(this.arr),7);e.setAttribute("position",new Zs(i,3,0)),e.setAttribute("params",new Zs(i,4,3)),e.computeBoundingSphere(),e.computeBoundingBox();let s=new oe(e,t?this.overlay:this.mat);t&&(s.userData.decal=!0),s.userData.range=this.range,s.userData.storey=this.storey,s.renderOrder=s.material.transparent?2.04:0,this.root.add(s),this.arr.length=0}},rl=class{constructor(t){this.mat=t.material(Rp,Pp,{side:Ue}),this.root=new Le,this.liquid=t.material(Rp,Pp,{side:Ue,transparent:!0,depthWrite:!1,forceSinglePass:!0}),t.world.add(this.root),this.map=t.map,t.software&&(this.moving=new Le),this.sites=[...hn.map(e=>({x:e.x,z:e.z,range:1360,generate:i=>ep(i,e,this.liquid)})),{x:3552,z:-11938,range:1730,generate:e=>{e.overlay=this.liquid,Cp(e,this.map)}}];for(let[e,i,s]of[[-34,-3,.18],[-231,132,-.62]]){let r=(o,a,l)=>we(e+o*Math.cos(s)-l*Math.sin(s),2463.306+a,i+l*Math.cos(s)+o*Math.sin(s));this.sites.push({x:e,z:i,range:226,generate:o=>{let a=[[-6.04,.14,.99,.54,3299716,14594919,3491685,.91,1],[-5.21,1.19,.88,.928,13447725,11745313,4536104,1.15,0],[-4.48,1.45,1.037,.35,4014140,null,3293781,1.13,0],[-.423,1.56,1.06,.097,12017698,null,1382947,1.17,0],[.311,1.72,.915,-.77,14143673,13479273,null,.95,0],[2.733,-.414,.946,2.31,3505793,2959400,null,1.1,.74],[4.46,1.52,1.04,.42,4400934,null,null,.96,0],[5.177,1.48,.94,-.27,14792742,11087928,4472378,1,0]];$i(o,r,e===-34?a:a.slice(2,6))}})}for(let e of this.map.forks||[])this.sites.push({x:e.p[0],z:e.p[2],range:1660,generate:i=>jd(i,e)});for(let e of this.map.ports)this.sites.push({x:e.x,z:e.z,range:912,generate:i=>Kd(i,e)});for(let[e,i]of this.map.roads.entries())for(let s=0;s<i.length-1;s+=68){let r=Math.min(i.length-1,s+68),[o,,a]=i[s+r>>1];this.sites.push({x:o,z:a,range:1660,generate:l=>$d(l,i,s,r,this.map.meta.roadInfo[e],e)})}}update(t){for(let e of this.sites)if(!e.ready&&Math.hypot(t.x-e.x,t.z-e.z)<e.range+326){let i=new sl(this.mat,this.root,e.range);if(e.generate(i),i.flush(),e.ready=!0,this.moving){let s=new sl(this.mat,this.moving,e.range,!0);e.generate(s),s.flush()}}for(let e of this.moving?[this.root,this.moving]:[this.root])for(let i of e.children){let s=i.geometry.boundingSphere;i.visible=s.center.distanceToSquared(t)<(s.radius+i.userData.range)**2}}};var mv=[["noise",1024,1024],["canopy",1024,1024],["earth",512,512],["stone",512,512],["sunny",2048,512],["cloud",1024,256],["dusk",1024,256],["light",1024,1024],["cliff",512,512],...[2688,1344,672,336,168].map(n=>["trees",n,n]),["canopy",128,128],["cliff",256,256],["noise",256,256],["sprays",1024,1024],["boards",2048,512],["irradiance",1024,1024],["ysj",512,256]],fu=new O,Ip=new O,gv=new O,XS=new Float32Array(64);var ol=class{constructor(t){this.canvas=t,this.ctx=t.getContext("2d",{alpha:!1,desynchronized:!0}),this.frustum=new hs,this.mat=new Qt,this.mirrorPosition=new O(1e5,1e5,1e5),this.mirrorRotation=new Ye,this.source=fetch("assets/valley.wasm").then(e=>e.arrayBuffer()).then(e=>WebAssembly.instantiate(e,{}))}async init(t,e,i){let{instance:s}=await this.source,r=this.e=s.exports;this.cfg=new Float32Array(r.memory.buffer,r.init(),64),new Uint8Array(r.memory.buffer,r.shelterBuffer(),i.length).set(i);let o=r.getBuffer();this.f32=new Float32Array(r.memory.buffer,o,1184*256),this.s16=new Int16Array(r.memory.buffer,o,1184*512),this.u16=new Uint16Array(r.memory.buffer,o,1184*512);let a=typeof document>"u"?new OffscreenCanvas(2,2):document.createElement("canvas"),l=a.getContext("2d",{willReadFrequently:!0}),c=0;for(let[h,f,u]of mv){let d=t["t"+h].value.image;a.width=f,a.height=u,l.imageSmoothingQuality="high",l.drawImage(d,0,0,f,u);let p=r.setTexture(c++,f,u);new Uint8Array(r.memory.buffer,p,f*u*4).set(l.getImageData(0,0,f,u).data)}e.forEach((h,f)=>{let u=r.prototype(f,h.length/10);new Float32Array(r.memory.buffer,u,h.length).set(h)}),a.width=a.height=1,this.output=new Uint8ClampedArray(r.memory.buffer,r.start(1,1,0),2304e3*4)}resize(t){this.q=t,this.px=innerWidth,this.py=innerHeight,this.scale(!1),this.mirrorPosition.set(1e5,1e5,1e5)}scale(t){this.still=t;let e=(t?[167e4,178e4,204e4,229e4]:[314e3,497e3,802e3,122e4])[this.q],i=Math.min(t?Math.min(2,devicePixelRatio):1,Math.sqrt(e/(this.px*this.py))),s=Math.max(8,Math.floor(this.px*i)),r=Math.max(8,Math.floor(this.py*i));(s!==this.width||r!==this.height)&&(this.canvas.width=this.width=s,this.canvas.height=this.height=r,this.image=null)}draw(t,e,i,s){let r=this.e,o=this.width,a=this.height;if(i){let S=Math.min(this.still?.678:.588,Math.sqrt((this.still?382500:255e3)/(o*a)));o=Math.max(2,o*S|0),a=Math.max(2,a*S|0)}let l=e.matrixWorld;e.position.toArray(this.cfg,0),e.getWorldDirection(fu).toArray(this.cfg,3),Ip.setFromMatrixColumn(l,0).toArray(this.cfg,6),gv.setFromMatrixColumn(l,1).toArray(this.cfg,9),this.cfg[12]=1/Math.tan(e.fov*Math.PI/360),this.cfg[29]=this.still?0:1,this.cfg[13]=t.clock,t.seasonMix.toArray(this.cfg,14),this.cfg.set(t.meteo,18),this.cfg[24]=s,this.cfg[25]=t.uniforms.uRange.value,t.uniforms.uVelocity.value.toArray(this.cfg,26),r.start(o,a,+i);let c=this.frustum.setFromProjectionMatrix(this.mat.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),h=S=>!(i&&S.center.y+S.radius<s-.2)&&c.intersectsSphere(S),f=performance.now();for(let S of t.terrain.group.children){let y=S.geometry,b=y.attributes;if(!h(y.boundingSphere))continue;let A=b.position.count;this.f32.set(b.position.array),this.f32.set(b.ma.array,3*A),this.s16.set(b.normal.array,12*A),this.u16.set(y.index.array,15*A),r.tile(A,y.index.array.length)}let u=performance.now(),d=!this.still&&(i||this.q<2),p=e.position.z<-11266,x=p&&(this.still||d),m=0;if(p&&!i){let[S,y]=Ln(e.position.x,e.position.z),b=e.position.y-Qn;S>-18&&S<10&&y>45&&y<136&&(m=b<Lt-.9?2:b>Lt+.1?1:0)}let g,M=()=>{for(let S of(this.still?t.landmarks.root:t.landmarks.moving).children){if(!S.visible||m&&S.userData.storey===m||!h(S.geometry.boundingSphere)||!c.intersectsBox(S.geometry.boundingBox))continue;let y=S.geometry.attributes.position;if(S.userData.decal){g=y;continue}this.f32.set(y.data.array),r.structures(y.count,+x)}};x&&M(),r.paint(),d||r.expand();let v=performance.now();if(x||M(),g&&(this.f32.set(g.data.array),r.structures(g.count,0)),d&&r.expand(),!i||this.q>0)for(let S of t.details.root.children)!S.visible||!h(S.boundingSphere)||(this.f32.set(S.instanceMatrix.array),this.f32.set(S.instanceColor.array,S.count*16),r.objects(S.count));let _=performance.now(),w=[];for(let S of t.forest.group.children){let y=S.geometry;!h(y.boundingSphere)||y.instanceCount===0||(S.renderOrder=y.boundingSphere.center.distanceToSquared(e.position),w.push(S))}w.sort((S,y)=>S.renderOrder-y.renderOrder);for(let S of w){let y=S.geometry;this.f32.set(y.attributes.origin.array),this.f32.set(y.attributes.species.array,y.instanceCount*4),r.groves(y.instanceCount)}let E=performance.now();if(!i){let S=t.details.mist.geometry;this.f32.set(S.attributes.cloud.array),this.f32.set(S.attributes.misc.array,S.instanceCount*4),r.clouds(S.instanceCount),r.weather(),this.image??(this.image=new ImageData(this.output.subarray(0,o*a*4),o,a)),this.ctx.putImageData(this.image,0,0)}let T=performance.now();this.last=[u-f,v-u,_-v,E-_,T-E].map(S=>Math.round(S*10)/10)}render(t){let e=t.camera,i=t.mirror,s=e.position,r=t.map.surface(s.x,s.z);if(Vc(s,e.getWorldDirection(fu)))t.reflectFrame=-1;else if(t.reflectFrame<0||Math.abs(r-this.water)>.71||this.mirrorPosition.distanceToSquared(s)>(this.still?25:146)||this.mirrorRotation.angleTo(e.quaternion)>.146||t.frames-t.reflectFrame>29){let o=e.getWorldDirection(fu);i.position.set(s.x,2*r-s.y,s.z),i.up.set(0,1,0).applyQuaternion(e.quaternion),i.up.x*=-1,i.up.z*=-1,o.y=-o.y,i.lookAt(Ip.copy(i.position).add(o)),i.aspect=e.aspect,i.fov=e.fov+12,i.updateProjectionMatrix(),i.updateMatrixWorld(),this.draw(t,i,!0,r),this.mirrorPosition.copy(s),this.mirrorRotation.copy(e.quaternion),this.water=r,t.reflectFrame=t.frames}this.draw(t,e,!1,r)}};var xv=en+`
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
}`,vv=`
varying float vAlpha,vRain;
varying vec2 vUV;
varying vec3 vCol;
void main(){
 float d=length(vUV);
 float f=1.-smoothstep(.118,.49,d);
 f*=1.-vRain*(.48-vUV.y);
 gl_FragColor=vec4(vCol,vAlpha*f);
}`,al=class{constructor(t){t.uniforms.uVelocity={value:new O};let e=$t(9231677),i=10300,s=new Zn;s.setAttribute("position",new ee([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),s.setIndex([0,1,2,0,2,3]);let r=Float32Array.from({length:i*4},e);s.setAttribute("seed",new sn(r,4)),s.instanceCount=i,this.mesh=new oe(s,t.material(xv,vv,{transparent:!0,depthWrite:!1})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=8,this.mesh.visible=!1,t.world.add(this.mesh)}render(t){this.mesh.visible=t.uRain.value>.015||t.uSnow.value>.015,this.mesh.geometry.instanceCount=t.uRain.value>.1?10200:5470}};var _v=en+`
varying vec3 vNormal,vPos,vData,vLocal;
varying vec2 vUV;
void main(){
 vec3 pt=position;
 if(instanceColor.x<.5){
  float f=.88+.26*rand((pt.xy+pt.z*vec2(.23,.61))*1.442+instanceColor.z);
  pt*=f;
  pt.y*=1.03-.27*abs(pt.y);
  pt.x+=pt.y*.118;
 }
 mat3 m=mat3(instanceMatrix);
 vec3 localN=normal/vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2]));
 vNormal=normalize(m*localN);
 vPos=(instanceMatrix*vec4(pt,1.)).xyz;
 vData=instanceColor;
 vUV=uv*vec2(1.,length(m[1]));
 vLocal=pt*vec3(length(m[0]),length(m[1]),length(m[2]));
 gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
}`,yv=Rn+`
uniform sampler2D tstone,tbark,tmoss,tcliff;
varying vec3 vNormal,vPos,vData,vLocal;
varying vec2 vUV;
void main(){
 vec3 p=vPos;
 if(clipped(p))discard;
 if(uPass==2.){gl_FragColor=writeDepth();return;}
 float depth=vData.y-p.y,seed=vData.z;
 vec3 n=normalize(vNormal);
 float shore=smoothstep(-1.05,.05,depth);
 vec3 color;
 if(vData.x<.5){
   vec3 basis=pow(abs(n),vec3(3.));basis/=max(.02,basis.x+basis.y+basis.z);
   vec3 local=p*.223+seed;
   vec3 stone=texture2D(tstone,local.xy).rgb*basis.z+texture2D(tstone,local.xz).rgb*basis.y+texture2D(tstone,local.yz).rgb*basis.x;
   float lichens=noiseF(local.xy*.13+local.z*.105);
   vec3 moss=texture2D(tmoss,local.xz).rgb;
   vec3 cliff=texture2D(tcliff,p.zy*.093+p.xy*.076).rgb;
   color=mix(stone*vec3(1.297,1.17,1.1),cliff*1.23,.39)*(.84+.41*seed);
   float amt=smoothstep(.31,.84,lichens+n.y*.39)*(.87-.36*seed)*inv(-.27,.15,depth);
   color=mix(color,moss*vec3(1.03,1.1,.924),amt);
   n=normalize(n+.43*(stone-.5));
 }
 else if(vData.x<1.5){
    vec3 bark=texture2D(tbark,vec2(vUV.x+seed,vUV.y*.37+seed)).rgb;
    float patina=texture2D(tmoss,p.xz*.34+seed).g;
    float ochre=smoothstep(.26,.74,patina+.19*n.y+.29*(seed-.5));
    color=bark*mix(vec3(.85,.758,.632),vec3(1.43,1.32,1.13),seed);
    color=mix(color,vec3(.48,.482,.322)*(.54+patina*.82),ochre*.536*smoothstep(-.28,.94,depth));
    n=normalize(n+.26*(bark-.5));
 }
 else{
    vec2 q=vec2(vLocal.x*.34+vLocal.z*.5,vLocal.y*.36);
    if(vData.x>2.5)q=q.yx;
    float grain=texture2D(tbark,q+seed).r;
    color=vec3(.521,.365,.211)*(.727+grain*.65)*(.81+.29*seed);
    if(vData.x>2.5){
      float seam=abs(fract(vLocal.y*5.)-.5);
      if(fwidth(vLocal.y)<.094)color*=1.-smoothstep(.429,.49,seam)*.594;
      color*=1.+.185*(rand(vec2(floor(vLocal.y*5.),seed))-.5);
    }
 }
 vec3 vis=slopeShade(p);
 float shadow=localSun(p+n*.26)*mix(vis.r,vis.g,uEvening);
 float dif=sat(dot(uSun,n)*.847+.153);
 float frost=snowDust()*smoothstep(.15,.75,n.y+seed*.2)*inv(-.24,.11,depth);
 color*=1.-shore*.32;
 color=mix(color,iceTone(.65+.23*seed),frost);
 color*=tintSky()*(.436+.14*uCover+.087*n.y)+tintSun()*shadow*sunPower()*dif*.803;
 if(depth>0.){
   vec3 core=mix(color*vec3(.82,1.067,1.176),vec3(.052,.382,.364),smoothstep(.0,3.2,depth)*.68);
   color=mix(core,vec3(.016,.378,.502),smoothstep(1.,9.,depth));
   if(vData.x>.5)color=mix(color,vec3(.082,.452,.439),.132+.146*smoothstep(0.,2.82,depth));
   color+=caustic(p.xz)*.186*inv(.27,5.,depth)*shadow*sunPower();
 }
 gl_FragColor=vec4(aerial(surround(color),p),1.);
}`,Mv=en+`
attribute vec4 cloud;
attribute vec4 misc;
varying vec3 vPos;
varying vec2 vUv;
varying float vAmount,vSeed;
void main(){
 float t=fract(uTime*misc.z+misc.x);
 float power=sin(t*3.1415926);
 float plumes=step(.55,misc.w);
 vec3 anchor=cloud.xyz+vec3((t-.5)*cloud.w*.872,cloud.w*.39*t,-t*misc.y*.41);
 vec3 right=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]);
 vec3 up=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);
 vec3 p=anchor+(right*position.x*cloud.w+up*position.y*misc.y)*(.94+.896*t);
 vPos=p;vUv=position.xy+.5;vSeed=misc.x;
 vAmount=mix(.093+uCover*.23+uHaze*.61,.48,plumes)*power*smoothstep(2.,16.,distance(p,cameraPosition));
 gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,Sv=Rn+`
varying vec3 vPos;
varying vec2 vUv;
varying float vAmount,vSeed;
void main(){
 if(clipped(vPos))discard;
 vec2 q=vUv-.5;
 float radius=dot(q,q)*4.;
 float amount=pow(sat(1.-radius),2.);
 float n=noiseM(vUv*.27+vec2(vSeed,uTime*.006))+.36*noiseF(vUv*.25-uTime*.008);
 vec3 color=mix(vec3(.827,.907,.984),vec3(1.,.98,.957),sat(n));
 gl_FragColor=vec4(aerial(surround(color),vPos),sat(amount*vAmount*n));
}`,We=(n,t,e)=>new O(n,t,e),s4=new Ye,ze=We(0,1,0),cl=class{constructor(t){this.map=t.map,this.root=new Le,t.world.add(this.root),this.mat=t.material(_v,yv),this.parts=[new so(1,1),new Qr(.857,1,1,8,1),new ki(1,1,1)],this.bins=new Map,this.clouds=[],this.misc=[],this.rand=$t(172887),this.shore(),this.falls(),this.trails(),this.driftwood(),this.verges(),this.riverbank();for(let[e,i]of this.bins){let s=new Jr(this.parts[i.type],this.mat,i.items.length),r=0;for(let[o,a]of i.items)s.setMatrixAt(r,o),s.setColorAt(r,a),r++;s.computeBoundingSphere(),s.userData.range=i.range,this.root.add(s)}this.bins.clear(),this.piledMist(t)}put(t,e,i,s,r,o,a,l,c=0,h=620){let f=Math.min(t,2),u=[f,Math.floor(e/194),Math.floor(s/194),h].join(","),d=this.bins.get(u);d||(d={type:f,items:[],range:h},this.bins.set(u,d));let p=t===1&&this.barkSeed!=null?pe(this.barkSeed+(this.rand()-.5)*.115):this.rand();d.items.push([new Qt().compose(We(e,i,s),r,We(o,a,l)),new Yt().setRGB(t,c,p)])}rock(t,e,i,s,r,o=1){let a=this.rand,l=new Ye().setFromEuler(new _n((a()-.5)*.69,6.28*a(),(a()-.5)*.63));this.put(0,t,e,i,l,s*(.83+a()*.56),s*(.67+a()*.7)*o,s*(.64+a()*.44),r,s>.97?750:260)}line(t,e,i,s=1,r=0){let o=e.distanceTo(t);if(o<.001)return;let a=new Ye().setFromUnitVectors(ze,e.clone().sub(t).normalize()),l=t.clone().lerp(e,.5);this.put(s,l.x,l.y,l.z,a,i,o+(s===1?.41*i:.018),i,r,s===1?385:600)}wood(t,e,i,s,r,o){let a=this.rand,l=this.map,c=We(Math.sin(r),0,Math.cos(r)),h=We(t,Math.min(i+.97,l.sample(t,e)+o*.45),e),f=h.clone().addScaledVector(c,s);if(Math.abs(h.y-i)>5.9||(f.y=Math.min(i+1.4,l.sample(f.x,f.z)+o*.52),f.y>i&&h.y>i))return;Math.abs(f.y-h.y)>s*.49&&(f.y=h.y+s*.49*Math.sign(f.y-h.y));let u=a()-.5,d=h.clone();for(let p=1;p<=4;p++){let x=p*.25,m=h.clone().lerp(f,x).add(We(Math.cos(r)*u,.142,-Math.sin(r)*u).multiplyScalar(Math.sin(x*Math.PI)));if(this.line(d,m,o*(1.2-x*.631),1,i),p<4){let g=d.clone().lerp(m,a()),M=g.clone().addScaledVector(c,s*(.037+a()*.17)).add(We(a()-.5,.087+a()*.273,a()-.5).multiplyScalar(s*(.13+a()*.29)));this.line(g,M,o*.393,1,i)}d=m}if(a()<.33)for(let p=0;p<7;p++){let x=p*2.398,m=h.clone().add(We(Math.cos(x),.12+Math.sin(x),Math.sin(x*.97)).multiplyScalar(o*(2.7+a()*4.7))).addScaledVector(c,-o*3.5);this.line(h,m,o*.39,1,i)}}shore(){let t=this.rand,e=this.map,i={};for(let s of e.lakes){let r=s.points;for(let o=1;o<r.length;o++){let[a,l]=r[o],c=s.y,h=r[o-1],f=Math.atan2(a-h[0],l-h[1]);if(t()<(s.id===60076753?.277:.063)){let u=f+(t()-.5)*2.681;for(let d=0;d<(s.id===60076753?2:1);d++)this.wood(a+(t()-.5)*39,l+(t()-.5)*39,c,5+t()*15,u+t()*3.14,.119+t()*.183)}if(t()<.61){let u=.12+t()**2*1.12;for(let d=0;d<3;d++){let p=a+(t()-.5)*17,x=l+(t()-.5)*19;e.sample(p,x,i),Math.abs(i.h-c)<1.8&&this.rock(p,i.h-.064,x,u*(.46+t()*.89),c,.72)}}}}for(let s=0;s<63;s++){let r=t()*392-244,o=t()*291-8;e.sample(r,o,i),!(!i.w||i.h>i.w-.28||i.h<i.w-5.17)&&this.wood(r,o,i.w,t()*18+7,t()*6.28,.156+t()*.25)}}riverbank(){let t=$t(156471),e={};for(let i of[-1,1])for(let s=-94;s<285;s+=1.4+t()*3.47){let r=yo(s)+i*(Mo(s)+t()*2.48-1.46),o=.24+.92*t()**2;for(let a=0;a<4;a++){let[l,c]=wd(r+(t()-.5)*2.76,s+(t()-.5)*3.96);this.map.sample(l,c,e);let h=o*(a?.25+.45*t():1);e.road>h+1.6&&e.w&&e.h>e.w-h*.8&&e.h<e.w+1.46&&this.rock(l,e.h-.18*h,c,h,e.w,.69)}}}verges(){let t=$t(679103),e={};for(let[i,s]of this.map.roads.entries()){let r=this.map.meta.roadInfo[i].width;for(let o=1;o<s.length;o++){let[a,,l]=s[o-1],[c,,h,f]=s[o];if(!f||t()>.38)continue;let u=Math.hypot(c-a,h-l);if(u<.01)continue;let d=r+1.67+t()**1.46*8.45,p=t()<.29?f:-f,x=c+p*d*(h-l)/u,m=h-p*d*(c-a)/u,g=.2+t()**2*.75,M=t()<.56?3:5;for(let v=0;v<M;v++){let _=x+(t()-.5)*4,w=m+(t()-.5)*4,E=this.map.sample(_,w,e);e.road<1.1||E<e.w+.11||e.road>15||this.rock(_,E-g*.16,w,g*(v===0?1:.17+.69*t()),0,.71)}}}}driftwood(){let t=$t(6685),e=[[-47,18,-59,5,.365],[-37,22,-64,18,.246],[-53,35,-60,21,.177],[-46,4,-33,22,.206],[-62,38,-43,19,.24],[-79,9,-65,14,.31],[24,88,41,104,.386],[40,101,57,90,.216],[35,96,29,114,.231],[19,101,45,95,.189],[24,96,14,111,.164],[36,96,58,99,.276],[-209,146,-222,128,.297],[-210,115,-216,135,.261],[-228,129,-202,123,.29],[-212,155,-237,151,.223],[-208,137,-230,145,.322],[-191,146,-206,139,.191]],i=(s,r,o)=>{let a=s,l=9,c=r.clone().sub(s),h=c.clone().cross(ze).normalize(),f=t()*1.63-.815,u=t()*6.28;this.barkSeed=.46+.509*t();for(let d=0;d<l;d++){let p=(d+1)/l,x=s.clone().lerp(r,p),m=Math.sin(3.14159*p);if(x.addScaledVector(h,m*(f+.295*Math.sin(p*7.8+u)+t()*.251)),x.y+=m*(.224+.124*Math.sin(p*10+u)+.142*t()),x.y=Math.min(2462.14,x.y),this.line(a,x,o*(1.31-p*.827)*(1.05-.081*t()),1,2462),d>0&&t()<.68){let g=a.clone().lerp(x,t()),M=.135*t()+.026,v=g.clone().addScaledVector(c,M).addScaledVector(h,(t()-.5)*(2.15+5.86*t()));v.y=Math.min(2462.47,v.y+1.4*t()-.28);let _=g.clone().lerp(v,.346).addScaledVector(h,(t()-.5)*.647);_.y+=.19*(t()-.27);let w=_.clone().lerp(v,.65).addScaledVector(h,(t()-.5)*.279);if(this.line(g,_,o*.336,1,2462),this.line(_,w,o*.222,1,2462),this.line(w,v,o*.155,1,2462),t()<.74){let E=_.clone().addScaledVector(c,M*.72).add(We(t()-.5,t()*.236,t()-.5).multiplyScalar(2.31));this.line(_,E,o*.137,1,2462),this.line(E,E.clone().addScaledVector(h,.48*t()-.24).addScaledVector(c,.027),o*.071,1,2462)}}a=x}};for(let[s,r,o,a,l]of e){let c=We(s,Math.max(2459.68,Math.min(2461.92,this.map.sample(s,r)+l*.72)),r),h=We(o,Math.max(2459.92,Math.min(2461.87,this.map.sample(o,a)+l*.89)),a);i(c,h,l);for(let f=0;f<9;f++){let u=6.28*f/9,d=c.clone().add(We(Math.sin(u),.71*Math.cos(u*2),Math.cos(u)).multiplyScalar(l*(2.7+t()*2.1))),p=c.clone().lerp(d,.39);p.y+=l*t()*.72,this.line(c,p,l*(.29+.245*t()),1,2462),this.line(p,d,l*(.13+.225*t()),1,2462)}}this.barkSeed=null}trails(){let t=this.map,e=(i,s=2.28,r=.62)=>{let o=[];for(let c=1;c<i.length;c++){let[h,f]=i[c-1],[u,d]=i[c],p=Math.max(1,Math.round(Math.hypot(u-h,d-f)/3.12));for(let x=0;x<p;x++){let m=ue(h,u,x/p),g=ue(f,d,x/p);o.push(We(m,t.floor(m,g)+r,g))}}let[a,l]=i[i.length-1];o.push(We(a,t.floor(a,l)+r,l));for(let c=0;c<5;c++)for(let h=1;h<o.length-1;h++)o[h].y=Math.max(o[h].y-.016,o[h-1].y*.34+o[h].y*.32+o[h+1].y*.34);for(let c=1;c<o.length;c++){let h=o[c-1],f=o[c],u=f.clone().sub(h).normalize(),d=u.clone().cross(ze).normalize(),p=new Qt().makeBasis(d,u,d.clone().cross(u).normalize()),x=new Ye().setFromRotationMatrix(p),m=h.clone().lerp(f,.5);this.put(3,m.x,m.y,m.z,x,s,h.distanceTo(f)+.18,.204,0,728);for(let g of[-1,1]){let M=h.clone().addScaledVector(d,g*(s*.5-.067)),v=f.clone().addScaledVector(d,g*(s*.5-.067));this.line(We(M.x,Math.min(t.sample(M.x,M.z)-.24,M.y-.28),M.z),M.clone().addScaledVector(ze,1.124),.138,2),this.line(M.clone().addScaledVector(ze,1.08),v.clone().addScaledVector(ze,1.08),.122,2),this.line(M.clone().addScaledVector(ze,.377),v.clone().addScaledVector(ze,.377),.091,2),(M.x<256&&M.z<398||M.z>12982)&&(this.line(M.clone().addScaledVector(ze,.41),v.clone().addScaledVector(ze,1.01),.071,2),this.line(v.clone().addScaledVector(ze,.41),M.clone().addScaledVector(ze,1.01),.071,2))}}};for(let i of t.walks)e(i);e([[-34,-30],[-36,-20],[-36,-5]],2.48,.95),e([[-230,115],[-230,123],[-231,132]],2.48,.98);for(let[i,s,r,o]of[[-231,132,16,-.62],[-34,-3,26,.18],[3,296,22,-.13],[133,120,22,-.12],[-122,310,25,.23]]){let a=We(Math.cos(o),0,Math.sin(o)),l=2463.1;this.put(3,i,l,s,new Ye().setFromEuler(new _n(Math.PI*.5,0,o-Math.PI*.5,"YXZ")),5,r,.32,0,720);for(let c of[-1,1]){let h=null;for(let f=0;f<=6;f++){let u=We(i-a.z*2.337*c,l,s+a.x*2.337*c).addScaledVector(a,r*(f/6-.5)),d=u.clone().addScaledVector(ze,1.1);this.line(We(u.x,Math.min(t.sample(u.x,u.z)-.34,l-.3),u.z),d,.177,2),h&&(this.line(h,d,.13,2),this.line(h.clone().addScaledVector(ze,-.811),d.clone().addScaledVector(ze,-.811),.096,2),this.line(h.clone().addScaledVector(ze,-.785),d.clone().addScaledVector(ze,-.111),.095,2),this.line(d.clone().addScaledVector(ze,-.785),h.clone().addScaledVector(ze,-.111),.095,2)),h=d}}}}falls(){let t=this.rand;for(let e of hn)for(let i=-e.r;i<e.r;i+=.72+t()*2.6){let s=i+e.x,r=Oe(e,s),o=e.y-e.h;Fn(e,s)>.14&&(this.cloud(s,o+.21,r-(e.pearl?21:18)-t()*5,5+t()*9,5+t()*6,.31+t()*.42,1),t()<.88&&this.cloud(s,o+.84,r-16-t()*9,5+t()*11,4.9+t()*6,.43+t()*.48,1))}}cloud(t,e,i,s,r,o,a){this.clouds.push(t,e,i,s),this.misc.push(this.rand(),r,o,a)}piledMist(t){let e=this.rand;for(let s=0;s<385;s++){let r=(e()-.5)*6310+461,o=(e()-.5)*7190-29,a=this.map.floor(r,o)+22+e()*145;this.cloud(r,a,o,224+e()*668,36+e()*98,.003+e()*.011,0)}for(let s=0;s<161;s++){let r=(e()-.5)*3220+4825,o=12917+e()*4070,a=this.map.floor(r,o)+31+e()*163;this.cloud(r,a,o,286+e()*578,59+e()*120,.0028+e()*.008,0)}let i=new Zn;i.setAttribute("position",new ee([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),i.setIndex([0,1,2,0,2,3]),i.setAttribute("cloud",new sn(new Float32Array(this.clouds),4)),i.setAttribute("misc",new sn(new Float32Array(this.misc),4)),i.instanceCount=this.clouds.length/4,this.mist=new oe(i,t.material(Mv,Sv,{transparent:!0,depthWrite:!1})),this.mist.frustumCulled=!1,this.mist.renderOrder=4,t.world.add(this.mist)}update(t){for(let e of this.root.children){let i=e.boundingSphere;e.visible=i.center.distanceToSquared(t)<(i.radius+e.userData.range)**2}}};var kn=32,En=kn+1,ll=En*En,du=[];function bv(n){if(du[n])return du[n];function t(s,r){return(n&1&&s===0||n&2&&s===kn)&&(r-=r&1),(n&4&&r===0||n&8&&r===kn)&&(s-=s&1),r*En+s}let e=[];function i(s,r,o){s!==r&&r!==o&&s!==o&&e.push(s,r,o)}for(let s=0;s<kn;s++)for(let r=0;r<kn;r++){let o=t(r,s),a=t(r+1,s),l=t(r,s+1),c=t(r+1,s+1);r+s&1?(i(o,l,c),i(o,c,a)):(i(o,l,a),i(a,l,c))}return du[n]=new ls(e,1)}var hl=class{constructor(t,e,i,s){this.map=t,this.group=new Le,this.liquid=new Le,this.ground=i,this.water=s,e.add(this.group,this.liquid),this.cache=new Map,this.frame=0,this.lastX=1e7,this.lastZ=1e7}create(t,e,i){let s=i/kn,r=new Float32Array(ll*3),o=new Float32Array(ll*3),a={},l=this.map,c=!1;for(let p=0,x=0;p<En;p++)for(let m=0;m<En;m++,x+=3){let g=t+s*m,M=e+s*p;l.sample(g,M,a),r[x]=g,r[x+1]=a.h,r[x+2]=M,o[x]=a.w,o[x+1]=a.q,o[x+2]=s,a.w>a.h-.1&&(c=!0)}let h=new Int16Array(ll*3);for(let p=0,x=0;p<En;p++)for(let m=0;m<En;m++,x+=3){let g=r[x],M=r[x+2],v=(m===0?l.sample(g-s,M):r[x-2])-(m===kn?l.sample(g+s,M):r[x+4]),_=(p===0?l.sample(g,M-s):r[x-3*En+1])-(p===kn?l.sample(g,M+s):r[x+3*En+1]),w=32767/Math.hypot(v,2*s,_);h[x]=v*w,h[x+1]=2*s*w,h[x+2]=_*w}let f=new De;f.setAttribute("position",new Ae(r,3)),f.setAttribute("ma",new Ae(o,3)),f.setAttribute("normal",new Ae(h,3,!0)),f.computeBoundingSphere();let u=new oe(f,this.ground),d=null;if(c){let p=new De,x=r.slice(),m=o.slice(),g=new Float32Array(x.length);for(let _=0,w=0;_<En;_++)for(let E=0;E<En;E++,w+=3){let T=r[w],S=r[w+2],y=o[w];if(m[w]=y-r[w+1],x[w+1]=y,y<1)continue;let b=E>0?o[w-3]:0,A=E<kn?o[w+3]:0,P=_>0?o[w-3*En]:0,D=_<kn?o[w+3*En]:0;E===0&&(l.sample(T-s,S,ji),b=ji.w),E===kn&&(l.sample(T+s,S,ji),A=ji.w),_===0&&(l.sample(T,S-s,ji),P=ji.w),_===kn&&(l.sample(T,S+s,ji),D=ji.w),g[w]=((b||y)-(A||y))*.5/s,g[w+1]=1,g[w+2]=((P||y)-(D||y))*.5/s}p.setAttribute("position",new Ae(x,3)),p.setAttribute("ma",new Ae(m,3)),p.setAttribute("normal",new Ae(g,3));let M=f.boundingSphere,v=new O;for(let _=0;_<ll;_++){let w=_*3;x[w+1]>100&&m[w]>-.25&&M.expandByPoint(v.fromArray(x,w))}M.radius+=s*1.5,p.boundingSphere=M.clone(),d=new oe(p,this.water),d.renderOrder=2}return{groundMesh:u,lake:d,flags:-1,frame:0}}update(t,e=1){let i=t.x,s=t.z;if(Math.hypot(i-this.lastX,s-this.lastZ)<10&&this.lod===e&&Math.abs(t.y-this.lastY)<75)return;this.lod=e,this.lastX=i,this.lastZ=s,this.lastY=t.y,this.group.clear(),this.liquid.clear();let r=++this.frame,o=Math.max(0,t.y-this.map.floor(i,s)-190)*.43,a=(c,h,f)=>Math.max(Math.abs(i-c-f*.5),Math.abs(s-h-f*.5),o)<(2.38*e+.47)*f,l=(c,h,f)=>{if(f>(e>.94?32:64)&&a(c,h,f)){let M=f/2;l(c,h,M),l(c+M,h,M),l(c,h+M,M),l(c+M,h+M,M);return}let u=c+","+h+","+f,d=this.cache.get(u);d||(d=this.create(c,h,f),this.cache.set(u,d));let p=f*2,x=Math.floor(c/p)*p,m=Math.floor(h/p)*p,g=0;if(c===x?a(x-p,m,p)||(g|=1):a(x+p,m,p)||(g|=2),h===m?a(x,m-p,p)||(g|=4):a(x,m+p,p)||(g|=8),g!==d.flags){d.flags=g;let M=bv(g);if(d.groundMesh.geometry.setIndex(M.clone()),d.lake){let v=d.lake.geometry,_=v.attributes.position.array,w=v.attributes.ma.array,E=M.array,T=[];for(let S=0;S<E.length;S+=3){let y=E[S]*3,b=E[S+1]*3,A=E[S+2]*3;_[y+1]>0&&_[b+1]>0&&_[A+1]>0&&Math.max(w[y],w[b],w[A])>-.1&&T.push(E[S],E[S+1],E[S+2])}v.setIndex(T)}}d.frame=r,this.group.add(d.groundMesh),d.lake&&this.liquid.add(d.lake)};for(let c=-16384;c<16384;c+=4096)for(let h=-24576;h<32768;h+=4096)Math.abs(i-c-2048)<19e3&&Math.abs(s-h-2048)<19e3&&l(c,h,4096);for(let[c,h]of this.cache)(h.frame<r-4||this.cache.size>540&&h.frame<r-1)&&(h.groundMesh.geometry.dispose(),h.lake?.geometry.dispose(),this.cache.delete(c))}},ji={};var Dp=Rn+`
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
`;var Lp=en+`
attribute vec4 origin;
attribute vec4 species;
varying vec4 vUV;
varying vec3 vP,vColor;
varying vec4 vMisc;
void main(){
 vec3 base=origin.xyz;
 float h=origin.w;
 float variant=species.x;
 float seed=species.y;
 float leafT=species.z;
 float width=species.w;
 bool pine=variant<3.5;
 vec3 color=pine?needles(leafT):broadleaf(leafT);
 float winter=smoothstep(.53,.89,uSeason.w);
 if(!pine&&variant<9.5&&seed<.78*winter)variant=10.+mod(floor(seed*131.3),2.);
 float power=1.+(seed-.5)*.34;
 vec3 eye=(uPass==2.?base+uSun*1111.:uEye);
 vec3 center=base+vec3(0.,h*.46,0.);
 vec3 d=eye-center;
 float dist=max(.01,length(d));
 vec3 front=normalize(vec3(d.x,.0,d.z)+vec3(.00001,0.,0.));
 vec3 axis=vec3(front.z,0.,-front.x);
 float tilt=asin(clamp(d.y/dist,0.,1.));
 float view=smoothstep(.237,.495,tilt)+smoothstep(.934,1.21,tilt);
 float tile=floor(view);
 float f=fract(view);
 vec3 lift=vec3(0.,cos(tilt),0.)-front*sin(tilt);
 vec2 q=position.xy;
 float crop=pine?(variant>1.5&&variant<2.5?.49:.79):(variant>4.5&&variant<5.5?.62:.99);
 q.x*=crop;
 float flip=dot(axis,uSun)>0.?-1.:1.;
 vec2 uv=q*vec2(flip,1.)+.5;
 vec2 address=vec2(mod(variant,6.),5.-floor(variant/6.)-tile*2.);
 vUV=vec4((uv+address)/6.,f,tile);
 float s=sin(seed*25.+uTime*1.68+base.x*.19)+.53*sin(uTime*3.16+base.z*.12);
 vec3 wind=(uPass==2.?vec3(0.):vec3(.0064,0.,.0022))*uWind*h*s*pow(sat(q.y+.5),2.);
 vec3 world=center+axis*q.x*h*width+lift*q.y*h+wind;
 vP=world;
 float farFade=1.-smoothstep(uRange*.78,uRange,dist);
 float closeFade=smoothstep(.78,1.16,dist/min(26.,max(9.5,h*1.71)));
 vColor=color*power;
 vMisc=vec4(seed,h,closeFade*farFade,float(pine));
 if(uPass==2.)vMisc.z=1.;
 gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,Up=Rn+`
uniform sampler2D ttrees;
varying vec4 vUV,vMisc;
varying vec3 vP,vColor;
void main(){
 if(clipped(vP)||vMisc.z<.01)discard;
 vec4 s=texture2D(ttrees,vUV.xy);
 if(vUV.z>.002){
   vec4 b=texture2D(ttrees,vUV.xy-vec2(0.,1./3.));
   s=mix(s,b,vUV.z);
 }
 float threshold=mix(.89,.247,vMisc.z);
 if(s.a<threshold)discard;
 if(uPass==2.){gl_FragColor=writeDepth();return;}
 float leaf=smoothstep(.06,.52,s.g);
 float luminance=s.r;
 vec3 albedo=mix(vec3(.46,.365,.293),vColor,leaf);
 float snow=max(snowDust(),smoothstep(snowLine()-55.,snowLine()+180.,vP.y+vMisc.x*185.));
 float frost=smoothstep(.29,.71,s.b*1.21+snow*.38-.24)*snow;
 albedo=mix(albedo,iceTone(s.b),frost);
 float sunny=localSun(vP+vec3(0.,.10*vMisc.y,0.)+uSun*vMisc.y*.123);
 vec3 vis=slopeShade(vP);
 float lit=sunny*sunPower()*lightPattern(vP)*mix(vis.r,vis.g,uEvening);
 vec3 shade=tintSky()*(.47+.214*uCover+uSeason.w*.05)*(.69+.31*vis.b);
 vec3 sun=tintSun()*(.323+.632*luminance);
 vec3 col=albedo*(shade+sun*lit)*(.255+1.056*luminance);
 col*=1.-uRain*.13;
 vec3 bright=max(col-vec3(.739),vec3(0.));
 col=min(col,vec3(.739))+.261*(1.-exp(-bright/.261));
 col+=vec3(.017,.022,.024)*(1.-luminance);
 gl_FragColor=vec4(aerial(surround(col),vP),1.);
}`,ul=class{constructor(t,e,i){this.group=new Le,e.add(this.group),this.cache=new Map,this.map=t,this.material=i,this.frame=0,this.last=new O(9999,9999,9999),this.passage=new Set;for(let s of[...t.walks,[[-34,-30],[-36,-13],[-36,-5]],[[-47,-5],[-21,-1]],[[-238,137],[-224,127]],[[-230,115],[-231,132]]])for(let r=1;r<s.length;r++){let[o,a]=s[r-1],[l,c]=s[r],h=Math.ceil(Math.hypot(o-l,a-c)/1.8);for(let f=0;f<=h;f++){let u=Math.round((o+(l-o)*f/h)/2),d=Math.round((a+(c-a)*f/h)/2);for(let p=-1;p<=1;p++)for(let x=-1;x<=1;x++)this.passage.add((u+p)*32768+d+x)}}}chunk(t,e){let i={},s=[],r=[],o=$t(Math.imul(t,163467)^Math.imul(e,888853)^16330911),a=this.map,l=128/29;for(let u=0;u<841;u++){let d=t+(u%29+.5+(o()-.5)*1.37)*l,p=e+(Math.floor(u/29)+.5+(o()-.5)*1.37)*l,x=a.sample(d,p,i),m=te(d*.00883,p*.00883),g=te(d*.026,p*.026),M=te(d*.003,p*.003),v=i.w>1,_=v?x-i.w:38,w=i.road,E=Jt(2740,3290,x),T=te(16.94+d*.018,p*.018-4.15),S=1-Jt(1.1,13.2,_);if(w<2.96+.9*g||w<17&&T<.42+(.35-.025*w)||te(d*.391+18.3,p*.391-82.6)<.058+.139*(1-T)+.45*S*(1-Jt(.19,.74,T)))continue;if(p<-335&&p>-893){let K=hn[d<1450?0:1];if(Math.abs(d-K.x)<K.r+2&&p<Oe(K,d)+8)continue}if(_o(d,p)<1.2||_<=.05||x>3530+M*330||this.passage.has(Math.round(d*.5)*32768+Math.round(p*.5)))continue;let b=a.sample(d+3.75,p)-x,A=a.sample(d,p+3.75)-x,P=(b*b+A*A)/14.06,D=Jt(1.28,3.21,P);if(o()<D*.996||o()<Jt(3310,3770,x)*.83||m<.086&&g<.32)continue;let z=te(3.71+d*.0126,p*.0126+4.027),H=o()<pe(.198+.8*Jt(.29,.77,z)*.82+E*.6+(M-.5)*.42-.16*(1-Jt(.4,3,_)),.066,.978);p<-10300&&d>2850&&d<4690&&(H=o()<.851);let N=o()<(w<7.42?.94:_<.41?.76:.135);N&&(H=!1);let Z=H?Math.floor(o()*4):N?8+Math.floor(o()*2):4+Math.floor(o()*6),L=(N?2.2+o()*5.4:H?10+o()*13:6.1+o()*10.6)*(.85+.32*m)*(.85+.33*g)*(1-D*.36),q=H?pe(m*.45+.55*o()):pe(.463+(te(d*.019+38,p*.019+28)-.5)*.92+(m-.5)*.53+(o()-.5)*.56),V=.77+o()*.52;if(o()<.012&&(Z=10+Math.floor(o()*2),L*=.86),s.push(d,x-L*.015-.17,p,L),r.push(Z,o(),q,V),_<1.8&&T>.46||o()<.196){let K=d+o()*3.5-1.75,j=p+o()*4.1-2.05,rt=a.sample(K,j,i);rt>i.w-.08&&i.road>2.89&&(s.push(K,rt-.17,j,1.61+o()*3.7),r.push(8+Math.floor(o()*2),o(),pe(q+(o()-.5)*.65),1.5+o()*.69))}}for(let u=e;u<e+128;u+=16)for(let d=t;d<t+128;d+=16){if(!a.roadCells.has(d/16*4096+u/16))continue;let p=$t(Math.imul(d,18634)^Math.imul(u,2171331)^7335901);for(let x=0;x<21;x++){let m=d+p()*16,g=u+p()*16;if(_o(m,g)<6||this.passage.has(Math.round(m*.5)*32768+Math.round(g*.5)))continue;let M=a.sample(m,g,i);if(i.road<1.12||i.road>14.5||M<i.w+.16)continue;let v=te(m*.097+115.6,g*.097-18.074);if(v<.25+p()*.37)continue;let _=(.52+(v-.21)*1.54+p()*.81)*(.58+.44*Jt(1.5,6.3,i.road)),w=pe(.006+te(m*.056,g*.056)*.47+.29*(p()-.5)),E=v>.56?3:1;for(let T=0;T<E;T++){let S=m+(T?3.7*p()-1.85:0),y=g+(T?3.7*p()-1.85:0),b=T?a.sample(S,y,i):M;i.road<1.12||b<i.w+.173||Math.abs(b-M)>1.27||i.road<3.6&&_>1.2&&p()>.46||(s.push(S,b-.197,y,_*(T?.49+p()*.36:1)),r.push(8+Math.floor(p()*2),p(),pe(w+.28*(p()-.5)),1.52+p()*.98))}}}if(e<-11550&&e>-12260&&t>3210&&t<3950){let d=function(p,x,m,g,M,v){let _=3552-.925*p+.38*x,w=-11938+.38*p+.925*x,E=u(),T=.087+.541*u(),S=1.19+.647*u();_<t||_>=t+128||w<e||w>=e+128||(a.sample(_,w,i),!(M===void 0&&(i.road<1.946||i.h<i.w+.164||x<37&&x>Fc(p)&&p>xo(x,-1)-1.4&&p<xo(x,1)+1.4))&&(M===void 0&&x>145&&m>3&&i.road<.34*m*S+.58&&(g=8+g%2,m=1.04+E*1.21),s.push(_,(M!==void 0?2002.45+M:i.h)-.117,w,m),r.push(g,E,T,v??S)))},u=$t(233);for(let p=0;p<1068;p++){let x=u()>.5?1:-1,m=u(),g=u(),M=x*(62+u()*23),v=-71+337*m;if(p<143){if(M=x*(32+u()*31),v=-53+g*65,x<0&&v>-34&&M<-25)continue}else if(p<311){if(M=-3+24*(u()-.5)*2,v=181+m*51,(M+3)**2/525+(v-205)**2/693>1)continue}else p<445?(M=28.5+u()*5.6,v=7+g*133):p<520&&(M=x*(29+u()*18),v=211+m*54);if(v<145&&v>2&&M<0&&M>-61||v>64&&v<136&&M>0&&M<29)continue;let _=g<.59||p>=311&&p<445;d(M,v,_?.812+u()*2.19:4.09+u()*10.8,_?8+Math.floor(u()*2):Math.floor(u()*4))}d(6.4,65.86,6.67,3,6.795),d(6.73,65.21,4.14,5,6.788);for(let p=0;p<68;p++){let x=u()*6.283,m=u()*2.96;d(6.4+m*Math.cos(x),65.86+m*Math.sin(x),.438+u()*.419,8+p%2,6.795)}for(let p=0;p<74;p++){let x=31+57*u(),m=-40.68+4.16*Math.sin((x-4)*.054)+1.31*Math.cos(x*.081);d(m+u()*3.34-1.67,x,1.29+u()*5.41,Math.floor(u()*6),6.23)}for(let p=0;p<52;p++)d(-45.31+u()*4.64-2.32,-11.1+u()*4.89,3.7+u()*7.38,Math.floor(u()*4),.071);for(let p=0;p<147;p++){let x=67+u()*60.33;d(an(x)+.46+u()*1.32,x,.69+u()*1.41,8+p%2,6.784)}for(let p=0;p<288;p++){let x=-119+u()*366,m=p%2?1:-1,g=yo(x)+m*(Mo(x)+1.09+u()*3.08);d(g,x,p%4===1?3.436+u()*6.99:.56+u()*1.944,p%4===1?p%6:8+p%2)}for(let p=0;p<110;p++){let x=-22.73+u()*32,m=31.2+u()*5.27;Math.abs(x-10.14)<1.64||d(x,m,.44+u()*.73,8+p%2,li(x,m))}for(let[p,x,m,g]of Oc){d(p,x,m*.74,5,m*.275,.46);for(let M=0;M<6;M++){let v=M*2.41,_=m*(.235+u()*.32),w=m*(.382+u()*.246);d(p+.037*m*Math.cos(v),x+.044*m*Math.sin(v),_,5,w,.557)}for(let M=0;M<28;M++){let v=M*2.4,_=(g-.178)*Math.sqrt(u());d(p+_*Math.cos(v),x+_*Math.sin(v),.26+.411*u(),8+M%2,.177,1.171)}}for(let p=0;p<117;p++){let x=p%2?1:-1,m=x<0?-27.2:23.78,g=160.4+u()*11.667;d(m+x*u()*4,g,.64+u()*1.33,8+p%2)}}for(let u of hn)if(!(u.x+u.r+4<t||u.x-u.r-4>t+128||u.z<e-44||u.z>e+168))for(let d=-u.r+1;d<u.r-1;d+=.598){let p=d+u.x;if(p<t||p>=t+128)continue;let x=te(p*.097,u.x*.018),m=$t(Math.floor((p+112)*32)*1531);if(!(Fn(u,p)>(u.pearl?.418:.626)+.269*x&&x<.67))for(let g=0;g<(u.pearl?2:4);g++){let M=p+m()-.5,v=Oe(u,M)+.88+m()*(u.pearl?5.9:10.2);if(v<e||v>=e+128)continue;let _=m(),w=.93+(u.pearl?3.44:6.54)*x*(.52+.8*_);g===0&&x>.51&&m()>.84&&(w*=1.887),s.push(M,u.y-.34,v,w),r.push(g===0&&_>.918?2:8+Math.floor(m()*2),m(),pe(.16+te(M*.12,v*.2)*.69+(m()-.5)*.37),1.18+m()*.82)}}let c=new Zn;c.setAttribute("position",new ee([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),c.setIndex([0,1,2,0,2,3]),c.setAttribute("origin",new sn(new Float32Array(s),4)),c.setAttribute("species",new sn(new Float32Array(r),4)),c.instanceCount=s.length/4;let h=new In;h.setFromBufferAttribute(c.attributes.origin),h.expandByScalar(33),c.boundingSphere=h.getBoundingSphere(new Yn);let f=new oe(c,this.material);return f.renderOrder=1,{mesh:f,frame:0}}update(t,e){if(this.last.distanceToSquared(t)<1024&&e===this.range)return;this.last.copy(t),this.range=e;let i=Math.floor(t.x/128),s=Math.floor(t.z/128),r=Math.ceil(e/128)+1,o=++this.frame;this.group.clear();for(let a=s-r;a<=s+r;a++)for(let l=i-r;l<=i+r;l++){let c=l*128,h=a*128,f=c+64-t.x,u=h+64-t.z;if(f*f+u*u>(e+116)**2)continue;let d=this.map.sample(c+64,h+64);if((t.y-d)**2+f**2+u**2>(e+233)**2)continue;let p=l*1024+a,x=this.cache.get(p);x||(x=this.chunk(c,h),this.cache.set(p,x)),x.frame=o,this.group.add(x.mesh)}for(let[a,l]of this.cache)(l.frame<o-4||this.cache.size>570&&l.frame<o-1)&&(this.cache.delete(a),l.mesh.geometry.dispose())}};var Fp=[[0,0,0,0,0,.67],[.81,.039,0,0,0,1.15],[.91,.84,0,0,0,.33],[1,.113,1,0,0,1.84],[.92,.121,0,1,0,.74],[.04,.015,0,0,1,.37]];var fl=class{constructor(t,e=!1){this.software=e,e?this.raster=new ol(t):this.renderer=new Ic({canvas:t,antialias:!0,alpha:!1,powerPreference:"high-performance",stencil:!1,preserveDrawingBuffer:!1}),this.world=new Yr,this.world.background=new Yt(.28,.53,.71),this.camera=new qe(64,1,.37,22400),this.mirror=new qe(64,1,.35,22400),this.lightCam=new Ks(-399,399,399,-399,7,2650),this.clock=0,this.frames=0,this.sun=new O(-.936,.871,.355).normalize(),this.station=new O(0,-1e4,0),this.season=2,this.weather=0,this.meteo=Fp[0].slice(),this.seasonMix=new ye(0,0,1,0),this.quality="auto",this.qualityIndex=innerWidth<700?1:2,e?this.refl={texture:null}:this.makeTargets(),this.uniforms={uSun:{value:this.sun},uEye:{value:this.camera.position},uShadowSize:{value:new qt},uShadowMatrix:{value:new Qt},tshadow:{value:null},uPass:{value:0},uTime:{value:0},uCover:{value:0},uHaze:{value:0},uRain:{value:0},uSnow:{value:0},uWind:{value:.87},uEvening:{value:0},uSeason:{value:this.seasonMix},treflection:{value:this.refl.texture},uMirror:{value:new Qt},uMirrorY:{value:2462},uRange:{value:1040}},this.resize()}makeTargets(){this.refl=new vn(64,64,{depthBuffer:!0}),this.shadow=new vn(64,64,{minFilter:Xe,magFilter:Xe,depthBuffer:!0})}material(t,e,i={}){return new Mn({uniforms:this.uniforms,vertexShader:t,fragmentShader:e,...i})}resize(){let t=this.qualityIndex,e=innerWidth,i=innerHeight;if(this.software){this.raster.resize(t),this.camera.aspect=e/i,this.camera.updateProjectionMatrix(),this.reflectFrame=-1;return}let s=[64e4,13e5,231e4,43e5][t],r=Math.min(devicePixelRatio||1,Math.sqrt(s/(e*i)));this.renderer.setPixelRatio(r),this.renderer.setSize(e,i,!1),this.camera.aspect=e/i,this.camera.updateProjectionMatrix(),this.refl.setSize(Math.max(1,Math.floor(e*r*[.37,.51,.61,.79][t])),Math.max(1,Math.floor(i*r*[.37,.51,.61,.79][t])));let o=[1024,1536,2048,3072][t];this.shadow.setSize(o,o),this.uniforms.uShadowSize.value.set(o,o),this.station.setY(-1e4),this.reflectFrame=-100}async init(t){let{data:e,textures:i,limbs:s}=await Zd(t);this.map=e,Object.assign(this.uniforms,i);let r=Id();if(this.software)await this.raster.init(i,s,r);else{let a=new Js(r,256,512,nr);a.needsUpdate=!0,this.uniforms.tShelter={value:a},this.closeForest=new qc(this,s)}let o=this.sky=new oe(new oo(5500,48,24),this.material(Mu,Su,{side:Ze,depthWrite:!1}));o.frustumCulled=!1,o.renderOrder=5,this.world.add(o),this.terrain=new hl(e,this.world,this.material(gl,yu,{side:Ue}),this.material(gl,Dp,{transparent:!0,depthWrite:!1,side:Ue,forceSinglePass:!0})),this.forest=new ul(e,this.world,this.material(Lp,Up,{side:Ue})),this.air=new al(this),this.details=new cl(this),this.software||(this.spray=new Yc(this)),this.landmarks=new rl(this),t(.81)}setClimate(t,e,i=!1){this.season=t,this.weather=e,i&&this.atmosphere(3)}atmosphere(t){let e=this.seasonMix,i=this.meteo;for(let r=0;r<4;r++)e.setComponent(r,Yh(e.getComponent(r),r===this.season?1:0,3.05,t));for(let r=0;r<i.length;r++)i[r]=Yh(i[r],Fp[this.weather][r],3.17,t);let s=this.uniforms;s.uCover.value=i[0],s.uHaze.value=i[1],s.uRain.value=i[2],s.uSnow.value=i[3],s.uEvening.value=i[4],s.uWind.value=i[5],this.sun.set(-.936,.871-i[4]*.437,.355).normalize(),s.uTime.value=this.clock}shadowPass(){let t=this.renderer,e=this.lightCam,i=this.camera.position;if(this.station.distanceToSquared(i)<66**2&&Math.abs(this.previousLight-this.sun.y)<.062&&Math.abs(this.previousWinter-this.seasonMix.w)<.18)return;this.station.copy(i),this.previousLight=this.sun.y,this.previousWinter=this.seasonMix.w;let s=new O(i.x,this.map.floor(i.x,i.z),i.z);e.position.copy(s).addScaledVector(this.sun,1325),e.lookAt(s),e.updateMatrixWorld();let r=this.uniforms;r.uShadowMatrix.value.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),r.uPass.value=2,r.tshadow.value=null,this.closeForest.group.visible=!1,this.sky.visible=!1,this.details.mist.visible=!1,this.world.background=new Yt(1,1,1),t.setRenderTarget(this.shadow),t.render(this.world,e),this.closeForest.group.visible=!0,this.sky.visible=!0,this.details.mist.visible=!0,r.tshadow.value=this.shadow.texture,r.uPass.value=0}mirrorPass(){let t=this.camera,e=this.mirror,i=this.renderer,s=t.position;if(Vc(s,t.getWorldDirection(new O))){this.reflectFrame=-1;return}let r=this.map.surface(s.x,s.z);if(this.reflectFrame>=0&&this.frames-this.reflectFrame<(this.qualityIndex<2?3:2)&&Math.abs(r-this.uniforms.uMirrorY.value)<.2)return;let o=this.uniforms;o.uMirrorY.value=r;let a=t.getWorldDirection(new O);e.position.set(s.x,2*r-s.y,s.z),e.up.set(0,1,0).applyQuaternion(t.quaternion),e.up.x*=-1,e.up.z*=-1,a.y=-a.y,e.lookAt(e.position.clone().add(a)),e.aspect=t.aspect,e.fov=Math.min(t.fov+9,112),e.updateProjectionMatrix(),e.updateMatrixWorld(),o.uMirror.value.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),o.uPass.value=1,i.setRenderTarget(this.refl),i.render(this.world,e),o.uPass.value=0,this.reflectFrame=this.frames}render(t=1/60){this.clock+=t,this.frames++;let e=this.camera,i=this.renderer,s=this.world;this.atmosphere(t);let r=this.qualityIndex,o=(this.software?[815,946,1152,1230]:[660,906,1152,1480])[r];if(this.uniforms.uRange.value=o,this.terrain.update(e.position,(this.software?[.58,.68,.88,1.12]:[.76,.89,1.04,1.28])[r]),this.forest.update(e.position,o),this.closeForest?.update(this),this.details.update(e.position),this.landmarks.update(e.position),this.spray?.update(e.position,r),this.software){this.raster.render(this);return}this.terrain.liquid.visible=!1,this.air.mesh.visible=!1,this.shadowPass(),this.mirrorPass(),this.terrain.liquid.visible=!0,this.air.render(this.uniforms),i.setRenderTarget(null),i.render(s,e)}};var dl,Np=-1,Op,Bp;function zp(n){self.innerWidth=n.width,self.innerHeight=n.height,self.devicePixelRatio=n.ratio}self.onmessage=async({data:n})=>{try{if(n.init){zp(n);let i=new OffscreenCanvas(innerWidth,innerHeight);dl=new fl(i,!0),await dl.init(s=>postMessage({progress:s})),postMessage({map:dl.map});return}let t=dl;(n.width!==Op||n.height!==Bp||n.q!==Np)&&(zp(n),t.qualityIndex=n.q,t.resize(),Op=n.width,Bp=n.height,Np=n.q),t.raster.still!==n.still&&(t.raster.scale(n.still),n.still&&(t.reflectFrame=-1)),t.camera.position.fromArray(n.pos),t.camera.quaternion.fromArray(n.quat),t.camera.fov=n.fov,t.camera.updateProjectionMatrix(),t.camera.updateMatrixWorld(!0),t.uniforms.uVelocity.value.fromArray(n.vel),(t.season!==n.season||t.weather!==n.weather||n.update)&&(t.reflectFrame=-1),t.setClimate(n.season,n.weather,!0),t.clock=n.time,t.render(.001);let e=t.raster.canvas.transferToImageBitmap();postMessage({bmp:e,time:n.time,static:n.still,shot:n.shot},[e])}catch(t){postMessage({error:String(t)})}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
