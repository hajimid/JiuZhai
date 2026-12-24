// Portable terrain renderer for browsers without hardware rasterization.
// Local metres, linear view depth, RGBA8. No platform imports or filesystem.
#define EX extern "C" __attribute__((visibility("default")))
typedef unsigned int u32;
typedef unsigned short u16;
typedef unsigned char u8;
inline float mn(float a,float b){return a<b?a:b;}
inline float mx(float a,float b){return a>b?a:b;}
inline int imin(int a,int b){return a<b?a:b;}
inline int imax(int a,int b){return a>b?a:b;}
inline float sqrt(float a){return __builtin_sqrtf(a);}
inline float ab(float a){return __builtin_fabsf(a);}
inline float fl(float a){return __builtin_floorf(a);}
inline float mod1(float a){return a-fl(a);}
inline float sat(float a){return mn(1,mx(0,a));}
inline float mix(float a,float b,float t){return a+(b-a)*t;}
inline float sm(float a,float b,float t){float u=sat((t-a)/(b-a));return (3.f-2.f*u)*u*u;}
inline float sq(float a){return a*a;}
inline float fastSin(float t){float x=mod1(t*.15915494f+.5f)*2.f-1.f;float q=4*x*(1-ab(x));return q*(.775f+.225f*ab(q));}
inline float fastCos(float a){return fastSin(a+1.570796327f);}
inline float angle(float x,float y){
 float ax=ab(x),ay=ab(y),u=mn(ax,ay)/mx(mx(ax,ay),.000001f);
 float v=u*(.99973f+u*u*(-.32303f+u*u*(.1465f-.0374f*u*u)));
 if(ax>ay)v=1.570796327f-v;
 if(y<0)v=3.141592654f-v;
 return x<0?-v:v;
}
inline float atten(float a){return 1.f/(1+a*(1+a*(.51f+.2f*a)));}
struct V{
 float x,y,z;
 inline V operator*(float t)const{return {x*t,y*t,z*t};}
 inline V operator*(V c)const{return {x*c.x,y*c.y,z*c.z};}
 inline V operator+(V b)const{return {x+b.x,y+b.y,z+b.z};}
 inline V operator-(V b)const{return {x-b.x,y-b.y,z-b.z};}
 inline float dot(V b)const{return x*b.x+y*b.y+z*b.z;}
 inline float mag2()const{return dot(*this);}
 inline V norm()const{return *this*(1.f/sqrt(mx(mag2(),.001f)));}
};
inline V blend(V a,V b,float t){return a+(b-a)*t;}
inline V read(const float *p){return {p[0],p[1],p[2]};}
inline V rgb(u32 c){return V{(float)(c&255),(float)(c>>8&255),(float)(c>>16&255)}*(1.f/255.f);}
inline u32 pack(V v){return 0xff000000|u32(sat(v.x)*255.f)|(u32(sat(v.y)*255.f)<<8)|(u32(sat(v.z)*255.f)<<16);}
inline u32 hash(u32 x){x=(x^61)^(x>>16);x*=9;x^=x>>4;x*=0x27d4eb2d;x^=x>>15;return x;}
inline float rand(u32 x){return (hash(x)&0xFFFFFF)*(1.f/16777216.f);}
struct Image {
 u32* pixels;
 int w,h;
 inline u32 at(float x,float y)const{
  return pixels[(int(fl(x*w))&(w-1))+(int(fl(-y*h))&(h-1))*w];
 }
 inline V sample(float x,float y)const{return rgb(at(x,y));}
 inline V linear(float x,float y)const{
  float u=x*w-.5f,v=-y*h-.5f;
  int i=int(fl(u)),j=int(fl(v));
  float du=u-i,dv=v-j;
  int a=i&(w-1),b=(i+1)&(w-1),c=(j&(h-1))*w,d=((j+1)&(h-1))*w;
  return blend(blend(rgb(pixels[c+a]),rgb(pixels[c+b]),du),blend(rgb(pixels[d+a]),rgb(pixels[d+b]),du),dv);
 }
 inline V sky(float x,float y)const{return linear(x,mx(.003f,mn(.997f,y)));}
 inline u32 pix(int x,int y)const{return pixels[x+w*y];}
};
constexpr int maxPixels=2304000;
static u32 color[maxPixels],reflect[400000],*frame;
static float depth[maxPixels];
struct Surface{float d,flow;float light,slope;};
static Surface surf[maxPixels];
static Image imgs[21];
static u8 shelter[256*512];
EX int shelterBuffer(){return (int)shelter;}
inline float roofHeight(float u,float v){
 int a=int(fl(u*2))+128,b=int(fl(v*2))+160;
 if(unsigned(a)>=256||unsigned(b)>=512)return 0;
 return shelter[256*b+a]*(1.f/12.f);
}
static float settings[64];
static float vertexData[64000];
static unsigned char dataBuf[1184*1024];
static int heap;
extern "C" unsigned char __heap_base;
EX int init(){heap=(int)&__heap_base;return (int)settings;}
EX int getBuffer(){return (int)dataBuf;}
EX int setTexture(int n,int w,int h){
 imgs[n]={(u32*)heap,w,h};heap+=w*h*4;
 return (int)imgs[n].pixels;
}
static V pos,front,right,up,sun,fog,lightColor,ambient,vel;
static V season;
static int W,H,rw,rh,mirror,reduced,outW,outH;
static float cx,cy,focal,rFocal,clockT,clip,cover,haze,rain,snow,dusk,wind,winter,air,reach,storm,snowline;
static V rPos,rFront,rRight,rUp;
struct Proj{float u,v,z;};
inline Proj project(V world){
 V d=world-pos;
 float z=d.dot(front),scale=focal/mx(.01f,z);
 return {cx+d.dot(right)*scale,cy-d.dot(up)*scale,z};
}
inline V fogged(V a,float d){
 return blend(fog,a,atten(d*air));
}
inline V treeColor(bool pine,float t){
 V a;
 if(pine){
   a=blend({.087f,.202f,.164f},{.347f,.47f,.227f},t);
   a=a*V{1.f-season.y*.237f-winter*.15f,1.f+season.x*.21f,.98f+winter*.32f};
 }else{
   const V spring=blend(blend({.237f,.412f,.128f},{.763f,.819f,.262f},t),{.984f,.772f,.793f},sm(.875f,.983f,t));
   const V summer=blend({.072f,.284f,.133f},{.613f,.755f,.172f},t);
   V fall=blend({.253f,.369f,.197f},{.68f,.624f,.207f},sm(.082f,.331f,t));
   fall=blend(fall,{.984f,.671f,.177f},sm(.31f,.575f,t));
   fall=blend(fall,{.927f,.374f,.114f},sm(.54f,.79f,t));
   fall=blend(fall,{.733f,.152f,.099f},sm(.754f,.986f,t));
   a=spring*season.x+summer*season.y+fall*season.z+blend({.251f,.221f,.184f},{.54f,.462f,.362f},t)*winter;
 }
 return a;
}
inline V lightAt(float x,float z){
 return (x<-3072||x>9216||z< -13824||z>18944)?V{1,1,1}:imgs[7].sample((x+3072)/12288.f,1-(z+13824)/32768.f);
}
inline float noise(float u,float v){return (float)(imgs[0].at(u,v)&255)/255.f;}
inline float noiseF(float u,float v){return (float)(imgs[0].at(u,v)>>8&255)/255.f;}
EX int start(int w,int h,int r){
 W=w;H=h;mirror=r;reduced=int(settings[29]);
 pos=read(settings);front=read(settings+3);right=read(settings+6);up=read(settings+9);
 cx=.5f*w;cy=.5f*h;focal=settings[12]*cy;
 clockT=settings[13];season=read(settings+14);winter=settings[17];
 cover=settings[18];haze=settings[19];rain=settings[20];snow=settings[21];dusk=settings[22];wind=settings[23];
 clip=settings[24];reach=settings[25];vel=read(settings+26);
 storm=mx(winter,snow*.44f);
 snowline=3330*season.x+3990*season.y+3370*season.z+2531*winter-snow*212+sm(3820,10300,pos.z)*191.f*(season.x+season.z);
 sun=V{-.936f,.871f-dusk*.437f,.355f}.norm();
 air=(.000391f+.00011f*cover+haze*.00256f+rain*.00049f+snow*.00041f)*mx(.57f,1-mx(0,pos.y-2620)*.00027f);
 fog=blend(blend({.552f,.715f,.868f},{.766f,.811f,.837f},cover),{.91f,.707f,.634f},dusk);
 ambient=blend({.736f,.862f,1.034f},{.641f,.662f,.927f},dusk)*(.502f+.218f*cover);
 lightColor=blend({1.f,.964f,.887f},{1.235f,.734f,.421f},dusk)*(1.f-cover*.872f);
 frame=mirror?reflect:color;
 if(mirror){rw=W;rh=H;rFocal=focal;rPos=pos;rRight=right;rUp=up;rFront=front;}
 outW=W;outH=H;
 if(reduced){
   W=(w+1)/2;H=(h+1)/2;cx*=.5f;cy*=.5f;focal*=.5f;
 }
 __builtin_memset(depth,0,W*H*4);
 return (int)frame;
}
struct Vertex{
 float x,y,z,di;
 Surface shade;
 u32 flags;
};
static Vertex tmp[1100];
inline void projectVert(Vertex& a){
 float d=1.f/mx(a.z,.36f);
 a.x=cx+a.x*d*focal;a.y=cy-a.y*d*focal;a.di=d;
 a.flags=(a.x<0?1:0)|(a.x>W?2:0)|(a.y<0?4:0)|(a.y>H?8:0)|(a.z<.36f?16:0);
}
inline Surface mixAttr(Surface a,Surface b,float t){
 return {mix(a.d,b.d,t),mix(a.flow,b.flow,t),mix(a.light,b.light,t),mix(a.slope,b.slope,t)};
}
inline Vertex clipPt(const Vertex& a,const Vertex& b){
 float t=(.36f-a.z)/(b.z-a.z);
 Vertex v;
 v.z=.36f;v.di=1.f/.36f;
 v.x=cx+mix((a.x-cx)*mx(a.z,.36f),(b.x-cx)*mx(b.z,.36f),t)*v.di;
 v.y=cy+mix((a.y-cy)*mx(a.z,.36f),(b.y-cy)*mx(b.z,.36f),t)*v.di;
 v.shade=mixAttr(a.shade,b.shade,t);v.flags=0;
 return v;
}
static bool batchDraw=false,deferSurface=false;
inline float pavingLight(float x,float z,float y,int k){
 V light=imgs[19].linear(.5f+x/128.f,1.f-(z+80.f)/256.f);
 float factor=k==4?mix(light.x,1.f,sm(.07f,.41f,y)):k==17?mix(1.f,light.y,sm(5.61f,6.53f,y)):light.z;
 return mix(factor,1.f,.042f+cover*.21f+haze*.081f);
}
inline V decorate(V p,V c,int kind,float z,bool& show){
 float x=p.x,y=p.y,w=p.z;
 V tint=blend({1.f,1.f,1.f},{1.173f,.836f,.681f},dusk)*blend({1.f,1.f,1.f},{.804f,.881f,.952f},cover);
 if(kind==21)return fogged(imgs[18].linear(c.x,c.y)*c.z,z);
 if(kind==11){
  float u=x+.27f*w,v=y-.41f*w;
  V stone=imgs[8].sample(u*.125f,v*.081f);
  float block=imgs[3].sample(u*.23f,v*.144f).x;
  c=c*(.136f+stone.x*1.287f+block*.663f)*(.761f+noiseF(u*.094f,v*.094f)*.521f);
  c=blend(c,{.784f,.853f,.926f},storm*sm(.41f,.74f,block));
 }else if(kind==12||kind==13){
  float u=c.x,t=c.y,id=c.z,r=mod1(id);
  float turbulent=noise(((u-.5f)*(.12f+.17f*r)+id)*.87f,(t*.621f-clockT*.29f)*.39f)-.5f;
  float phase=t*1.94f+id-clockT*(.851f+.023f*r);
  float drift=fastSin(t*10.f+clockT*3.4f+id*181.f)*.016f+fastSin(phase*6.2f)*.022f;
  float col=u+drift+turbulent*(.052f+.15f*t);
  float strand=noiseF(id+col*.34f+.012f*turbulent,t*.117f-clockT*.061f);
  float fine=noise(id*.342f+col*.122f,phase*.089f);
  float aer=noiseF(id+u*.21f,phase*.38f);
  float fineFoam=reduced?.5f:noiseF(id*1.11f+col*.55f+turbulent*.09f,phase*.44f);
  float rim=ab(col-.5f)*2.f+(fineFoam-.5f)*(.18f+.34f*t);
  float filaments=noiseF(id*.43f+col*(.76f+r*.5f)+turbulent*.076f,phase*.158f);
  float rush=.36f*strand+.51f*filaments+.13f*fineFoam-.5f;
  float density=(kind==13?.61f:.928f)+.37f*(fine-.51f)+.25f*(aer-.5f)-.21f*rim;
  float fringe=density+.66f*rush+.354f*(strand-.49f)-.37f*rim-.131f*t;
  if(rim-rush>1.f||fringe<.217f){show=false;return c;}
  float air=sat(.216f+.33f*t+.356f*(fineFoam-.5f)+.845f*(fine-.45f)+.694f*(strand-.43f)+.384f*(aer-.5f)+sm(.64f,1.f,t)*.15f+.5f*rush);
  V a=blend({.228f,.351f,.379f},{.998f,1.f,.997f},air);
  c=blend(a,{.95f,.976f,1.f},sat(air+.22f)*(.24f+sm(.1f,.69f,density)*.22f));
  c=blend(c*(.843f+.154f*strand+.136f*(aer-.5f)+.184f*rush),{.876f,.942f,.971f},.094f+.114f*sat(t));
  c=blend(c,blend({.397f,.691f,.781f},{.973f,.99f,1.f},strand),.63f*winter);
 }else if(kind==14){
  float foam=noise(x*.033f,w*.033f+clockT*.019f)*.66f+noiseF(x*.13f+clockT*.03f,w*.13f+clockT*.03f)*.45f;
  if(foam<c.x){show=false;return c;}
  c=blend({.3f,.61f,.613f},{.97f,.987f,.99f},sm(.22f,.7f,foam))*.95f;
 }else if(kind==7)return fogged(c,z);
 else if(kind>=2){
  float u=x+y*.63f,v=w+y*.35f;
  float grain=noiseF(u*.071f,v*.071f);
  if(kind==2)c=c*(.736f+noise(u*.093f,v*.093f)*.45f);
  if(kind==3)c=c*(.935f+.126f*grain);
  if(kind==4){
   float qx=-(x-3552.f)*.925f+(w+11938.f)*.38f+2.25f,qy=(x-3552.f)*.38f+(w+11938.f)*.925f+35.75f;
   float r=sqrt(qx*qx+qy*qy);
   float a=angle(qy,qx)*fl(3.14159f*(fl(r/.19f)+.5f)*.19f/.39f)/3.14159f,b=r/.19f;
   a+=.5f*(int(b)&1);
   float mortar=mx(ab(mod1(a)-.5f),ab(mod1(b)-.5f));
   float f=sm(.89f,.1f,z/focal*5.f);
   c=c*(.81f+grain*.29f+.143f*(rand(int(a)*92+int(b))-.5f)*f);
   c=c*(1.f-.41f*f*sm(.424f,.497f,mortar));
   const float arc=ab(mod1(r*.57f)-.5f);
   const float stripe=sm(.054f,.018f,arc)*sm(.64f,.09f,z/focal)*sm(27.f,18.f,r);
   c=blend(c,{.77f,.79f,.796f},stripe*.53f);
   c=c*pavingLight(qx-2.25f,qy-35.75f,y-2002.45f,4);
   c=blend(c,{.786f,.845f,.87f},storm*.61f*sm(-7.f,-18.f,qy-35.75f));
  }
  if(kind>=17){
    const float qx=-(x-3552.f)*.925f+(w+11938.f)*.38f,qz=(x-3552.f)*.38f+(w+11938.f)*.925f,qy=y-2002.45f;
    float fine=reduced?.5f:imgs[3].sample(.239f*x,.239f*w).y;
    const float filter=sm(1.1f,.15f,z/focal*5.f);
    if(kind==17||kind==22){
      c=c*pavingLight(qx,qz,qy,kind);
      const float t=qx+.84f*fastSin(.16f*qz)+.0028f*sq(qz-64.f);
      float b=qz/.189f,a=t/.351f+.5f*(int(fl(b))&1);
      float edge=mx(ab(mod1(a)-.5f),ab(mod1(b)-.5f));
      c=c*(.765f+grain*.21f+fine*.316f+filter*(.135f*(rand(int(fl(a))*92+int(fl(b)))-.5f)-.29f*sm(.416f,.502f,edge)));
      if(kind==17){
        float r=sqrt(sq(qx-4.3f)+sq((qz-79.f)*.76f));
        float wave=.81f*(r+2.64f*fastSin(qx*.156f+fastSin(qz*.099f))+1.96f*fastCos(qz*.239f+.82f*fastSin(qx*.09f)));
        float width=mn(.27f,z/focal*.64f);
        float line=sm(.077f+width,.036f-width,ab(mod1(wave)-.5f));
        c=blend(c,{.899f,.911f,.892f},line*.72f*sm(1.67f,.26f,width*2.1f));
        if(qy+.19f>=roofHeight(qx,qz))c=blend(c*(1.f-.095f*rain),{.84f,.91f,.94f},storm*(.53f+.19f*grain));
      }else{
        float glint=sq(sq(sq(fastSin(.29f*qz+qx*.069f))));
        c=c+V{.089f,.067f,.038f}*(glint*(.49f+.81f*fine));
      }
    }
    if(kind==18){
      float a=(qx+.41f*fastSin(qz*.45f)+1.08f*fastSin(qz*.11f))*3.7f;
      float slat=sm(.06f,.17f,mod1(a))*sm(.87f,.51f,mod1(a));
      c=c*(.71f+.42f*grain+filter*(slat*.73f-.411f));
    }
    if(kind==19||kind==23||kind==25){
      float tint=.49f+.5f*fastSin(qx*.88f-qz*.59f+qy*.18f);
      float top=sm(.46f,.71f,noise((qx+qz*.7f)*.113f,qy*.113f)+.08f*tint);
      V glint=blend({.048f,.097f,.088f},{.31f,.494f,.59f},top);
      if(kind==25)c=c*(.8f+.34f*grain)+glint*.36f;
      else c=blend(c,glint,kind==19?.36f:.46f)+V{.034f,.036f,.041f}*tint;
    }
    if(kind==20){
      float b=qz/.286f,a=qx/.52f+.5f*(int(fl(b))&1);
      float edge=mx(ab(mod1(a)-.5f),ab(mod1(b)-.5f));
      float k=.793f+.228f*grain+.213f*fine+filter*(.092f*(rand(int(fl(a))*92+int(fl(b)))-.5f)-.227f*sm(.414f,.51f,edge));
      c=blend(c*k,{.9f,.943f,.96f},storm*.86f);
    }
    if(kind==24)c=c*(.917f+.25f*grain+.201f*sq(fastSin(qy*13.44f+qx*.14f)));
  }
  if(kind==5)c=blend(c*(.68f+grain*.67f),{.81f,.898f,.926f},storm*.92f);
  if(kind==6)c=blend(c,{.397f,.625f,.676f},.225f);
  if(kind==15)c=c*(.408f+imgs[8].sample((p.x+p.z)*.087f,p.y*.156f).y*1.33f+.25f*grain);
  if(kind==9)c=blend(c*(.803f+.28f*grain-.132f*rain+.071f*noise(u*.003f,v*.003f)),{.827f,.89f,.94f},storm*.67f);
  if(kind==16){
    const float side=ab(c.x),track=sm(.457f,.057f,ab(ab(side-.441f)*c.z-.813f)+.068f*(grain-.5f));
    const float sand=sm(.72f,1.f,side+.084f*(grain-.5f));
    const float grit=reduced?.5f:imgs[3].sample(x*.646f,w*.646f).x;
    float k=c.y*(.647f+.248f*grain+.206f*noise(x*.0043f,w*.0043f)+.251f*grit-.083f*track-.134f*rain);
    c=blend({.466f,.483f,.502f},{.627f,.612f,.564f},sand*.825f)*k;
    c=blend(c,{.827f,.89f,.94f},storm*(.42f+.31f*grain+.29f*sand-.38f*track));
  }
 }
 return fogged(c*tint,z);
}

static inline void triangle(const Vertex &a,const Vertex& b,const Vertex& c){
 float dx1=b.x-a.x,dx2=c.x-a.x,dy1=b.y-a.y,dy2=c.y-a.y;
 float det=dx1*dy2-dx2*dy1;
 if(ab(det)<.005f)return;
 int x0=mx(0,mn(mn(a.x,b.x),c.x)+.4994f),x1=mn(W,mx(mx(a.x,b.x),c.x)+.501f);
 int y0=mx(0,mn(mn(a.y,b.y),c.y)+.4994f),y1=mn(H,mx(mx(a.y,b.y),c.y)+.501f);
 if(x1<=x0||y1<=y0)return;
 float inv=1.f/det;
 float ux=dy2*inv,uy=-dx2*inv,vx=-dy1*inv,vy=dx1*inv;
 float u0=(x0+.5f-a.x)*ux+(y0+.5f-a.y)*uy,v0=(x0+.5f-a.x)*vx+(y0+.5f-a.y)*vy;
 for(int y=y0;y<y1;y++){
  float u=u0,v=v0;
  int xmin=x0,xmax=x1;
  if(x1-x0>15){
   float l=0,r=float(x1-x0);
   auto crop=[&](float w,float k){
    if(k<-.000001f)r=mn(r,(-.0006f-w)/k+1.001f);
    else if(k>.000001f)l=mx(l,(-.0006f-w)/k-.001f);
   };
   crop(u0,ux);crop(v0,vx);crop(1-u0-v0,-ux-vx);
   if(l>r||r<0||l>x1-x0){u0+=uy;v0+=vy;continue;}
   xmin+=int(l);xmax=x0+int(r);
   u+=int(l)*ux;v+=int(l)*vx;
  }
  for(int x=xmin,i=y*W+xmin;x<xmax;x++,i++,u+=ux,v+=vx){
   float w=1-u-v;
   if(u<-.0006f||v<-.0006f||w<-.0006f)continue;
   float d=a.di*w+b.di*u+c.di*v;
   if(d<depth[i])continue;
   float k=1.f/d;
   float U=u*b.di*k,V=v*c.di*k,A=1.f-U-V;
   if(batchDraw){
     ::V world=pos+(front+right*((x+.5f-cx)/focal)+up*((cy-.5f-y)/focal))*k;
     if(mirror&&world.y<clip-.075f)continue;
     ::V c0={A*a.shade.d+U*b.shade.d+V*c.shade.d,A*a.shade.flow+U*b.shade.flow+V*c.shade.flow,A*a.shade.light+U*b.shade.light+V*c.shade.light};
     if(a.shade.slope==26.f){
       // Filter each RGBA sample over the visible bodywork, preserving
       // the original alpha even on the thin antialiased strokes.
       const Image &ink=imgs[20];
       const float tx=c0.x*ink.w-.5f,ty=-c0.y*ink.h-.5f;
       const int ix=int(fl(tx)),iy=int(fl(ty));
       const ::V base=rgb(frame[i]);
       const auto over=[&](int ox,int oy){
         const u32 pixel=ink.pix((ix+ox)&(ink.w-1),(iy+oy)&(ink.h-1));
         return blend(base,fogged(rgb(pixel),k),float(pixel>>24)/255.f);
       };
       frame[i]=pack(blend(blend(over(0,0),over(1,0),tx-ix),
                           blend(over(0,1),over(1,1),tx-ix),ty-iy));
       continue;
     }
     // The terminal contains many opaque layers. Resolve the material only
     // for the nearest fragment, sharing the terrain's existing surface buffer.
     if(deferSurface){
       surf[i]={c0.x,c0.y,c0.z,-2.f-a.shade.slope};
       depth[i]=d;
       continue;
     }
     bool show=true;
     auto value=decorate(world,c0,int(a.shade.slope+.5f),k,show);
     if(show){frame[i]=pack(value);depth[i]=d;}
     continue;
   }
   depth[i]=d;
   surf[i]={A*a.shade.d+U*b.shade.d+V*c.shade.d,A*a.shade.flow+U*b.shade.flow+V*c.shade.flow,A*a.shade.light+U*b.shade.light+V*c.shade.light,A*a.shade.slope+U*b.shade.slope+V*c.shade.slope};
  }
  u0+=uy;v0+=vy;
 }
}
static void trim(const Vertex& a,const Vertex& b,const Vertex& c){
 const Vertex* vs[4]={&a,&b,&c,&a};Vertex o[4];int k=0;
 for(int i=0;i<3;i++){
  auto x=vs[i],y=vs[i+1];
  if(x->z>=.36f)o[k++]=*x;
  if((x->z>=.36f)!=(y->z>=.36f))o[k++]=clipPt(*x,*y);
 }
 if(k>=3)triangle(o[0],o[1],o[2]);
 if(k==4)triangle(o[2],o[3],o[0]);
}
EX void structures(int n,int defer){
  batchDraw=true;deferSurface=defer;
  const auto* d=(const float*)dataBuf;
  for(int i=0;i<n;i+=3){
    Vertex q[3];
    for(int j=0;j<3;j++,d+=7){
      V v=read(d)-pos;
      q[j].x=v.dot(right);q[j].y=v.dot(up);q[j].z=v.dot(front);
      q[j].shade={d[3],d[4],d[5],d[6]};projectVert(q[j]);
      if(mirror&&d[1]<clip-.075f)q[j].flags|=32;
    }
    if(q[0].flags&q[1].flags&q[2].flags)continue;
    if((q[0].flags|q[1].flags|q[2].flags)&16)trim(q[0],q[1],q[2]);
    else triangle(q[0],q[1],q[2]);
  }
  batchDraw=false;deferSurface=false;
}
EX void tile(int n,int indices){
 const float* points=(float*)dataBuf;
 const float* props=points+n*3;const short* normal=(short*)(props+3*n);
 const u16* idx=(u16*)(normal+3*n);
 for(int j=0;j<n;j++){
  V world=read(points+j*3);
  float water=props[j*3];
  float dh=water>1?mx(-3.f,water-world.y):-3.f;
  if(!mirror&&dh>0)world.y=water;
  V diff=world-pos;
  V N=V{float(normal[3*j]),float(normal[3*j+1]),float(normal[3*j+2])}*(1.f/32767.f);
  Vertex& v=tmp[j];
  v.x=diff.dot(right);v.y=diff.dot(up);v.z=diff.dot(front);
  v.shade={dh,props[j*3+1],sat(.12f+.88f*N.dot(sun)),N.y};
  projectVert(v);
  if(mirror&&world.y<clip-.4f)v.flags|=32;
 }
 for(int j=0;j<indices;j+=3){
  auto&a=tmp[idx[j]],&b=tmp[idx[j+1]],&c=tmp[idx[j+2]];
  if(a.flags&b.flags&c.flags)continue;
  if((b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x)>0.f&&((a.flags|b.flags|c.flags)&16)==0)continue;
  if((a.flags|b.flags|c.flags)&16){trim(a,b,c);continue;}
  triangle(a,b,c);
 }
}
inline V skyColor(V ray){
 float y=mx(0,ray.y/sqrt(ray.mag2()));
 float theta=angle(ray.x,-ray.z)*.15915494f+.9077f+clockT*.000046f;
 float h=y*(1.f+.171f*y*y+.186f*y*y*y*y);
 V col=imgs[4].sky(theta,.052f+h*.602f);
 if(cover>.01f)col=blend(col,imgs[5].sky(theta+.00024f*clockT,.01f+h*.63f)*(1.f-.27f*rain-.16f*snow),cover);
 if(dusk>.01f)col=blend(col,imgs[6].sky(theta,h*.532f)*V{1.12f,.92f,.79f},dusk);
 return blend(fog,col,sm(.027f,.191f+.42f*haze,h));
}
inline V reflected(V p,float t,V shift,float ripple){
 V d=p-rPos;
 float z=d.dot(rFront),s=rFocal/mx(1.f,z);
 float x=rw*(.5f+ripple*shift.x*.79f)+d.dot(rRight)*s-.5f;
 float y=rh*(.5f+ripple*shift.y)-d.dot(rUp)*s-.5f;
 if(z<=0||x<0||x>=rw-1||y<0||y>=rh-1||ab(p.y-clip)>4.4f)return blend({.112f,.283f,.294f},fog,.23f+.39f*t);
 int i=int(y)*rw+int(x);float u=x-int(x),v=y-int(y);
 return blend(blend(rgb(reflect[i]),rgb(reflect[i+1]),u),blend(rgb(reflect[i+rw]),rgb(reflect[i+rw+1]),u),v);
}
inline V paintWater(V p,Surface a,float d,V dir){
 float x=p.x,z=p.z;
 float t=clockT*wind;
 V ripple=imgs[(reduced||d>116)?16:0].linear(x*.018f+t*.00146f,z*.018f+t*.002f);
 V small=imgs[(reduced||d>62)?16:0].linear(-z*.033f+t*.0024f,x*.061f+t*.0028f);
 float mask=(ripple.x-.5f)*.75f+(small.y-.5f)*.53f,phase=(ripple.y-.5f)*.83f+(small.x-.5f)*.45f;
 float f=noise(x*.0027f,z*.0027f)+noiseF(x*.006f,z*.006f)*.28f;
 float g=noise(z*.012f+f*.057f,x*.012f+f*.057f)+ripple.y*.25f;
 float dep=mx(0,a.d+f*.56f+g*.48f-.64f);
 float mineral=sm(.47f,.96f,g+f*.32f+small.x*.19f-.2f);
 V shallow=blend({.546f,.748f,.534f},{.892f,.859f,.654f},mineral);
 V aqua=blend({.011f,.588f,.506f},{.208f,.898f,.81f},sat(mineral*1.23f-.08f));
 V deep=blend({.021f,.259f,.447f},{.016f,.647f,.783f},sat((f-.27f)*1.5f));
 V base=blend(blend(shallow,aqua,sm(0,1.12f,dep)),deep,sm(.84f,4.84f,dep));
 base=blend(base,{.016f,.263f,.432f},sm(4.25f,12.f,dep));
 if(z< -11330.f){
   V river=blend({.653f,.699f,.549f},{.288f,.587f,.502f},sm(-.26f,2.1f,dep));
   base=blend(base,river,.93f*sm(-11330.f,-11640.f,z));
 }
 float shade=mix(.878f,1.03f,lightAt(x,z).x);
 float grain=.876f+.171f*small.y+.19f*(small.z-.35f);
 base=base*((1-cover*.142f)*shade*grain);
 float gAngle=sat(1.f+dir.y+mask*.013f);
 float fresnel=.063f+sq(gAngle)*gAngle*.939f;
 V surface=reflected(p,gAngle,{mask,phase,0},(.0071f+.013f*sm(250.f,2.f,d))*wind);
 V c=blend(base,surface,sat(fresnel));
 if(dep<3.f){
  float line=sat(1-ab(noiseF(p.x*.057f+t*.008f,z*.064f)-.521f)*6.1f);
  c=c+V{.14f,.14f,.119f}*(sq(sq(line))*sm(2.8f,.4f,dep)*(1-cover));
 }
 if(a.flow>.03f){
  float fall=sm(.91f,.54f,a.slope);
  float streak=noiseF(x*.118f,p.y*.015f+clockT*.135f);
  float gaps=sm(.021f,.83f,streak*.43f+noise(x*.126f,p.y*.009f+clockT*.081f)*.75f);
  float f=sm(.33f,.92f,ripple.y*.51f+small.x*.58f+fall*.27f+sm(.76f,.01f,dep)*.23f);
  c=blend(c,{.876f,.934f,.943f},a.flow*f*.8f);
  c=blend(c,blend({.279f,.412f,.438f},{1.f,1.f,1.f},.12f+.83f*gaps),fall);
 }
 if(winter>.01f)c=blend(c,{.758f,.875f,.941f},sm(1.3f,.2f,dep)*winter*sm(.32f,.75f,g)*.78f);
 return c;
}
inline V paintGround(V p,Surface a,float d){
 float x=p.x,z=p.z;
 V axes=lightAt(x,z);
 float between=mn(1.f,mx(0.f,a.slope));
 float direct=mix(axes.x,axes.y,dusk)*a.light;
 V energy=ambient*(.75f+.25f*axes.z)+lightColor*(direct*.825f);
 float u=x*.00183f,v=z*.00183f;
 V field=imgs[(reduced||d>1320)?16:0].sample(u-.01f,v+.05f);
 V woods=imgs[(reduced||d>1420)?14:1].sample(u,v);
 float rate=sat(.58f*woods.z+field.x*.66f+.33f*field.y-.35f);
 float snowpack=sm(snowline-115,snowline+126,p.y+field.x*311-150-(1-between)*423);
 snowpack=mx(snowpack,storm*sm(.25f,1.12f,between+field.x*.58f));
 float cliff=mx(sm(.753f,.405f,between+.081f-field.y*.141f),sm(3370,3770,p.y-field.x*203));
 V trees=blend(treeColor(true,rate),treeColor(false,rate),sm(.28f,.774f,woods.y+field.y*.18f-.15f)*(.178f+.46f*sm(3260,2620,p.y)));
 trees=trees*(.202f+1.31f*woods.x);
 V ground=trees;
 if(d<reach*.95f){
  V soil=imgs[2].sample(x*.087f,z*.087f);
  ground=blend(soil*V{.632f+season.z*.224f,.768f,.616f},trees,sm(reach*.253f,reach*.83f,d));
  if(a.d>-.87f)ground=blend(ground,imgs[3].sample(x*.17f,z*.17f)*V{1.24f,1.11f,1.f},sm(-.81f,-.117f,a.d));
 }
 // The transit island and the verges around the concourse are lawn, not forest litter.
 if(z< -11552.f&&z> -12120.f&&x>3390.f&&x<3805.f){
   const float qx=-(x-3552.f)*.925f+(z+11938.f)*.38f,qv=(x-3552.f)*.38f+(z+11938.f)*.925f;
   const float turf=sm(85.f,65.f,ab(qx+9.f))*sm(179.f,151.f,ab(qv-94.f))*sm(.54f,.85f,between)*sm(-.18f,-.87f,a.d);
   if(turf>.001f){
     V paint=imgs[2].sample(x*.165f+z*.113f,z*.165f-x*.113f);
     const float grass=.284f+paint.y*.823f+field.y*.32f+woods.x*.194f;
     ground=blend(ground,V{.225f+.088f*season.z,.505f-.037f*season.z,.185f}*grass,turf*.976f);
   }
 }
 if(cliff>.01f){
  V rock=imgs[(reduced||d>820)?15:8].sample((x*.79f-z*.61f)*.0087f+field.x*.058f,(p.y+z*.09f)*.0095f+field.y*.081f);
  float g=.094f+rock.x*.694f+rock.y*.249f+field.y*.189f;
  ground=blend(ground,V{.918f,.94f,.93f}*g,cliff);
 }
 snowpack*=1-sm(3260,3870,p.y)*sm(.242f,.634f,1-between+.517f*(field.y+woods.x*.41f-.58f))*.86f;
 ground=blend(ground,V{.829f,.915f,.965f}*(.71f+.271f*field.y+.19f*woods.x),snowpack);
 return ground*energy;
}
EX void paint(){
 float f=1.f/focal;
 V sx=right*f;
 V tint=blend({1,1,1},{1.09f,.941f,.921f},dusk)*blend({1,1,1},{.89f,.967f,.992f},cover);
 const int step=1;
 for(int y=0;y<H;y+=step){
  V origin=front+up*((cy-.5f-y)*f)-sx*(cx-.5f);
  for(int x=0,k=y*W;x<W;x+=step,k+=step){
   auto fill=[&](u32 c){
    frame[k]=c;
    if(step==2){
     if(x+1<W)frame[k+1]=c;
     if(y+1<H){frame[k+W]=c;if(x+1<W)frame[k+W+1]=c;}
    }
   };
   V dir=origin+sx*float(x);
   if(depth[k]<=0.f){
    fill(pack(skyColor(dir)));continue;
   }
   float d=1.f/depth[k];
   V p=pos+dir*d;
   if(mirror&&p.y<clip-.48f){depth[k]=0;fill(pack(fog));continue;}
   Surface a=surf[k];
   if(a.slope< -1.5f){
     bool show=true;
     fill(pack(decorate(p,{a.d,a.flow,a.light},int(-a.slope-1.5f),d,show)));
     continue;
   }
   float len=sqrt(dir.mag2());
   V col=(!mirror&&a.d>.01f)?paintWater(p,a,d,dir*(1.f/len)):paintGround(p,a,d);
   float pf=sm(300,2100,d)*.124f*sm(823,0,ab(p.y-2740));
   V c=blend(fog,col*tint,atten(air*d*len+pf));
   fill(pack(c));
  }
 }
}
inline u32 mean2(u32 a,u32 b){return (a&b)+(((a^b)&0xfefefefeu)>>1);}
EX void expand(){
 if(!reduced)return;
 for(int y=H-1;y>=0;y--){
  for(int x=W-1;x>=0;x--){
   int k=y*W+x,i=y*2*outW+x*2;
   u32 base=frame[k];float z=depth[k];
   frame[i]=base;depth[i]=z;
   if(x*2+1<outW){
     frame[i+1]=x<W-1?mean2(base,frame[k+1]):base;
     depth[i+1]=z;
   }
   if(y*2+1<outH){
    u32 below=y<H-1?frame[i+outW*2]:base;
    frame[i+outW]=mean2(base,below);depth[i+outW]=z;
    if(x*2+1<outW){
     frame[i+outW+1]=mean2(frame[i+1],y<H-1?frame[i+outW*2+1]:base);
     depth[i+outW+1]=z;
    }
   }
  }
 }
 W=outW;H=outH;focal*=2;cx*=2;cy*=2;
}
static inline int level(float size){
 return size>=262.f?9:(size>=153.f?10:(size>=77.f?11:(size>=37.f?12:13)));
}
static float* branches[12];
static int limbs[12];
EX int prototype(int type,int size){
 branches[type]=(float*)heap;limbs[type]=size;heap+=size*40;
 return (int)branches[type];
}
static inline void segment(Proj a,Proj b,float radius,V col,float opacity=1.f);
static void closeTree(int kind,V p,float h,float w,float tone,float seed,float fade){
 const float cs=fastCos(seed*6.283f),sn=fastSin(seed*6.283f);
 auto point=[&](const float* f){
  return p+V{(f[0]*cs+f[2]*sn)*w,f[1],(f[2]*cs-f[0]*sn)*w}*h;
 };
 auto &atlas=imgs[17];
 V exposure=lightAt(p.x,p.z),albedo=treeColor(kind<4,tone)*(.81f+.36f*seed);
 float lit=mix(exposure.x,exposure.y,dusk);
 float frost=mx(storm,sm(snowline-62,snowline+180,p.y+seed*185));
 int cutoff=51+int((1-fade)*165);
 const float* data=branches[kind];
 float drift=fastSin(clockT*1.44f+p.x*.134f+p.z*.042f)*wind*.0041f*h;
 auto woodcol=V{.342f,.248f,.19f}*(ambient+lightColor*(.481f*lit));
 for(int i=0;i<limbs[kind];i++,data+=10){
   V a=point(data);a.x+=drift*sq(data[1]);
   auto v=project(a);if(v.z<.93f)continue;
   int page=data[8];
   if(page<0){
     float r=.5f*h*(data[3]+data[7]);
     if(r*focal/v.z<.25f)continue;
     V b=point(data+4);b.x+=drift*sq(data[5]);auto u=project(b);
     if(u.z>.42f)segment(v,u,r,woodcol*(.79f+data[9]*.41f));
     continue;
   }
   float px=focal*h/v.z;
   float sx=data[3]*px*w,sy=data[7]*px;
   float box=.49f*mx(sx,sy);if(box>H*.79f)continue;
   if(box<1.11f)continue;
   int l=imax(0,int(v.u-box)),r=imin(W,int(v.u+box+1));
   int t=imax(0,int(v.v-box)),b=imin(H,int(v.v+box+1));
   if(l>=r||t>=b)continue;
   float angle0=data[0]*61.31f+data[1]*93.1f+data[2]*20.88f;
   if(kind<4){V direction=point(data+4)-a;angle0=angle(-direction.dot(up)*.63f,direction.dot(right));}
   angle0+=wind*.027f*fastSin(clockT*3.27f+seed*64.31f+70*data[1]);
   float ct=fastCos(angle0),st=fastSin(angle0);
   float ux=ct*256.f/sx,vx=-st*256.f/sy,uy=st*256.f/sx,vy=ct*256.f/sy;
   int off=(page%4)*256+(page/4)*256*1024;
   float du=128.f+(l+.5f-v.u)*ux,dv=128.f+(l+.5f-v.u)*vx;
   float inv=1.f/v.z;
   V lights=ambient*(.57f+data[9]*.59f)+lightColor*(lit*data[9]*.862f);
   for(int y=t;y<b;y++){
    float u=du+(y+.5f-v.v)*uy,j=dv+(y+.5f-v.v)*vy;
    for(int x=l,k=y*W+l;x<r;x++,k++,u+=ux,j+=vx){
      if(inv<=depth[k]||u<0||j<0||u>=256||j>=256)continue;
      u32 a=atlas.pixels[off+int(u)+int(j)*1024];
      if(int(a>>24)<cutoff)continue;
      float val=float(a&255)/255.f;
      V raw=(a>>8&255)>72?albedo:V{.39f,.23f,.124f};
      if(frost>.01f)raw=blend(raw,{.86f,.904f,.956f},frost*sm(.34f,.78f,float(a>>16&255)/255.f));
      V c=raw*lights*(.29f+.789f*val);
      depth[k]=inv;frame[k]=pack(c);
    }
   }
 }
}

EX void groves(int count){
 float* o=(float*)dataBuf;
 float* species=o+count*4;
 const float flip=(right.dot(sun)>0)?-1.f:1.f;
 float rx=sqrt(mx(.0001f,1-front.y*front.y));
 float c=up.y/rx,s=right.y/rx;
 float baseU=ab(c)+ab(s);
 for(int idx=0;idx<count;idx++,o+=4,species+=4){
   V base=read(o);float height=o[3];
   V p=base+V{0,height*.467f,0};
   if(mirror&&p.y+height*.5f<clip)continue;
   V d=p-pos;
   float z=d.dot(front);
   if(z< -height*.7f||z>reach)continue;
   float spread=mn(26.f,mx(9.5f,height*1.71f))*(reduced?.737f:1.f);
   float fade=1.f;
   if(!mirror&&d.mag2()<sq(1.16f*spread)){
     float dist=sqrt(d.mag2());
     int form=int(species[0]);float seed=species[1];
     if(winter>.72f&&form>=4&&form<10&&seed<.78f*winter)form=10+(int(seed*131.3f)%2);
     fade=sm(.78f,1.16f,dist/spread);
     if(ab(d.dot(right))*focal<=cx*mx(0,z)+height*focal&&ab(d.dot(up))*focal<=cy*mx(0,z)+height*focal)
       closeTree(form,base,height,species[3],species[2],seed,1.f-fade);
     if(fade<.03f)continue;
   }
   if(z<2.f)continue;
   float dist=sqrt(d.mag2());
   if(dist>reach||dist<3.f)continue;
   float inv=1.f/z,px=focal*inv;
   float scale=height*px;
   if(scale<(reduced?2.57f:1.25f))continue;
   float x=cx+d.dot(right)*px,y=cy-d.dot(up)*px;
   float extent=scale*.503f*baseU;
   if(x< -extent||x>W+extent||y< -extent||y>H+extent)continue;
   int type=int(species[0]);
   bool pine=type<4;
   float seed=species[1],tint=species[2],ratio=species[3];
   if(winter>.52f&&!pine&&type<10&&seed<.76f*winter)type=10+(seed>.32f?1:0);
   int view=(!mirror?-d.y:d.y)/dist>.815f?2:((!mirror?-d.y:d.y)/dist>.375f?1:0);
   int id=type+view*12;
   auto a=imgs[level(scale)];
   int side=a.w/6;
   int ox=(id%6)*side,oy=(id/6)*side;
   float halfW=.5f*scale*ratio*(pine?.743f:.979f);
   float boxX=ab(c)*halfW+ab(s)*.5f*scale,boxY=ab(s)*halfW+ab(c)*.5f*scale;
   int left=imax(0,int(x-boxX)),top=imax(0,int(y-boxY)),bottom=imin(H,int(y+boxY+1)),end=imin(W,int(x+boxX+1));
   if(bottom<=top||left>=end)continue;
   
   if(scale<(reduced?17.2f:9.1f)&&x>=0&&y>=0&&x<W&&y<H&&depth[int(y)*W+int(x)]>inv*1.026f)continue;
   V albedo=treeColor(pine,tint)*(.834f+.336f*seed);
   float sky=sat(1.f-(dist/reach-.78f)*4.54f)*sm(2,7,dist);
   int cutoff=60+int((1-sky*fade)*162);
   V lit=lightAt(base.x,base.z);
   float exposure=mix(lit.x,lit.y,dusk)*(.75f+noise(p.x*.00069f,p.z*.00069f)*.25f);
   V amb=ambient*(.68f+.32f*lit.z);
   V light=lightColor*exposure;
   float frost=mx(storm,sm(snowline-62,snowline+180,p.y+seed*185));
   float fogT=atten(air*dist);
   V fogB=fog*(1-fogT);
   float k=float(side)/scale;
   float ustep=c*flip*k/ratio,vstep=s*k;
   float xbase=float(side)*.5f+(left+.5f-x)*ustep, ybase=float(side)*.5f+(left+.5f-x)*vstep;
   for(int j=top;j<bottom;j++){
    float u=xbase-(j+.5f-y)*s*flip*k/ratio;
    float v=ybase+(j+.5f-y)*c*k;
    for(int i=left,ix=j*W+left;i<end;i++,ix++,u+=ustep,v+=vstep){
     if(depth[ix]>inv||u<0||u>=side||v<0||v>=side)continue;
     u32 sample=a.pix(ox+(int)u,oy+(int)v);
     if(int(sample>>24)<cutoff)continue;
     float val=(sample&255)/255.f;
     V leaf=((sample>>8)&255)>80?albedo:V{.461f,.347f,.283f};
     if(frost>.012f){
       float white=((sample>>16)&255)*(1.f/255.f);
       leaf=blend(leaf,{.864f,.927f,.968f},sm(.29f,.73f,white*1.21f+.38f*frost-.24f)*frost);
     }
     V color=leaf*(amb+light*(.282f+.548f*val))*(.254f+1.031f*val)+V{.016f,.019f,.023f};
     color.x-=mx(0,color.x-.781f)*.693f;
     color.y-=mx(0,color.y-.781f)*.693f;
     depth[ix]=inv;frame[ix]=pack(fogB+color*fogT);
    }
   }
 }
}
static inline void pixel(int i,float rz,V c,float amount){
 frame[i]=pack(blend(rgb(frame[i]),c,sat(amount)));
}
static void boulder(V p,float w,float h,float water,float seed){
 Proj c=project(p);
 if(c.z<.57f)return;
 float scale=focal/c.z;
 float r=mx(.55f,w*scale),s=mx(.55f,h*scale);
 int l=imax(0,int(c.u-r)),t=imax(0,int(c.v-s)),b=imin(H,int(c.v+s+1)),end=imin(W,int(c.u+r+1));
 V visibility=lightAt(p.x,p.z);
 float light=mix(visibility.x,visibility.y,dusk);
 for(int y=t;y<b;y++)for(int x=l,i=y*W+l;x<end;x++,i++){
  float a=(x+.5f-c.u)/r,b=(y+.5f-c.v)/s;
  float mask=1-a*a-b*b;
  if(mask<0)continue;
  float n=sqrt(mask);
  float z=1.f/mx(c.z-w*n,.2f);
  if(z<=depth[i])continue;
  float g=imgs[3].sample(seed+a*.28f,seed+b*.28f).x;
  if(mask<(g-.4f)*.49f)continue;
  V col=blend({.244f,.289f,.139f},{.557f,.504f,.453f},seed)*(.64f+g);
  col=blend(col,{.889f,.934f,.969f},storm*sm(-.02f,-.53f,b));
  col=col*(ambient+lightColor*(light*sat(sun.dot(right*a-up*b-front*n))));
  if(water>1)col=blend(col,{.051f,.341f,.322f},sm(-.23f,.74f,water-p.y+h*b));
  depth[i]=z;frame[i]=pack(fogged(col,c.z));
 }
}
static inline void segment(Proj a,Proj b,float radius,V col,float opacity){
 float x=b.u-a.u,y=b.v-a.v,len=sqrt(x*x+y*y);
 if(len<.1f)return;
 float r=mx(.6f,mn(34.f,radius*2*focal/(a.z+b.z)));
 float cos=x/len,sin=y/len;
 int n=imin(6400,int(1+len*1.22f));
 V color=fogged(col,a.z);
 for(int j=0;j<=n;j++){
   float u=j/float(n);
   float xx=a.u+u*x,yy=a.v+u*y;
   if(xx< -r||xx>W+r||yy< -r||yy>H+r)continue;
   float z=mix(1.f/a.z,1.f/b.z,u);
   for(int k=0;k<=int(2*r);k++){
    float s=k-r;
    int px=int(xx-s*sin+.5f),py=int(yy+s*cos+.5f);
    if(px<0||py<0||px>=W||py>=H)continue;
    int i=py*W+px;if(depth[i]>=z)continue;
    V core=color*(.71f+.28f*(1-sq(s/r)));
    if(opacity<.999f)core=blend(rgb(frame[i]),core,opacity);
    frame[i]=pack(core);depth[i]=z;
   }
 }
}
static void boards(V p,V a,V b,V c,float shade){
 V tone=blend(V{.526f,.378f,.248f}*shade,V{.847f,.89f,.91f},storm);
 if(c.y<0)c=c*(-1.f);
 a=a*.5f;b=b*.5f;c=c*.5f;
 batchDraw=true;
 auto face=[&](V l,V u,V v,float intensity){
   Vertex q[4];
   for(int k=0;k<4;k++){
    V m=l+u*((k==0||k==3)?-1.f:1.f)+v*(k<2?-1.f:1.f)-pos;
    q[k].x=m.dot(right);q[k].y=m.dot(up);q[k].z=m.dot(front);
    auto col=tone*intensity;
    q[k].shade={col.x,col.y,col.z,2.f};projectVert(q[k]);
   }
   if(q[0].flags&q[1].flags&q[2].flags&q[3].flags)return;
   if((q[0].flags|q[1].flags|q[2].flags|q[3].flags)&16){
     trim(q[0],q[1],q[2]);trim(q[2],q[3],q[0]);
   }else{triangle(q[0],q[1],q[2]);triangle(q[2],q[3],q[0]);}
 };
 face(p+c,a,b,1.f);
 if((pos-p).mag2()<sq(211.f)){
   face(p-a,b,c,.62f);face(p+a,b,c,.71f);
   if(b.mag2()>sq(3.1f)){face(p-b,a,c,.69f);face(p+b,a,c,.68f);}
 }
 batchDraw=false;
}
EX void objects(int n){
 const float* m=(float*)dataBuf;const float* props=m+n*16;
 for(int i=0;i<n;i++,m+=16,props+=3){
  V p=read(m+12),scale=read(m+4);float w=sqrt(read(m).mag2()),h=sqrt(scale.mag2());
  float z=(p-pos).dot(front);if(z<.7f||z>970)continue;
  float effect=mx(w,h)*focal/z;
  if(effect<.92f)continue;
  float level=props[1],seed=props[2];
  int kind=props[0];
  if(kind==0){boulder(p,w,h*.91f,level,seed);continue;}
  if(mirror&&p.y<clip-.11f)continue;
  if(kind==3){boards(p,read(m),scale,read(m+8),.811f+.346f*seed);continue;}
  bool log=kind==1;
  float underwater=level-p.y;
  if(log&&(underwater>3.95f||effect<1.f||w*focal/z<.23f))continue;
  auto renderEnd=[&](V v){
    if(!log||v.y>level-.008f||pos.y<=level)return project(v);
    // Bend sight lines at the clear surface; depth-test on the water plane.
    v.y=level+(v.y-level)*.752f;
    auto o=project(v);o.z*=mx(.01f,(pos.y-level-.041f)/(pos.y-v.y));return o;
  };
  auto a=renderEnd(p-scale*.5f),b=renderEnd(p+scale*.5f);
  if(a.z<.48f||b.z<.48f)continue;
  V c=log?V{.295f,.225f,.163f}:V{.499f,.36f,.223f};
  float alpha=1;
  if(log&&underwater>-.14f){
    float cosine=sat((pos.y-p.y)/sqrt((p-pos).mag2()));
    alpha=mx(.03f,(1-sq(sq(1-cosine)))*sm(3.95f,1.18f,underwater));
    c=blend({.326f,.337f,.226f},{.064f,.607f,.581f},.16f+sm(0,3.75f,underwater)*.58f);
  }
  segment(a,b,w*(log?.92f:.5f),c*(.765f+.47f*seed),alpha);
 }
}
EX void clouds(int n){
 auto data=(float*)dataBuf;const float* mi=data+4*n;
 for(int i=0;i<n;i++,data+=4,mi+=4){
  bool plumes=mi[3]>.5f;
  if(reduced&&plumes&&i%2==1)continue;
  if(!plumes&&cover<.04f)continue;
  V p=read(data);float width=data[3],height=mi[1];
  float t=mod1(clockT*mi[2]+mi[0]);
  p.y+=height*.41f*t;p.x+=(t-.5f)*width*.9f;
  auto a=project(p);if(a.z<2.f||a.z>(plumes?410:2620))continue;
  float rx=width*(.52f+t*.4f)*focal/a.z,ry=height*(.55f+t*.4f)*focal/a.z;
  if(rx<1.f||rx>W*.45f)continue;
  int x0=imax(0,int(a.u-rx)),x1=imin(W,int(a.u+rx+1)),y0=imax(0,int(a.v-ry)),y1=imin(H,int(a.v+ry+1));
  if(plumes&&a.z<175){
   for(int j=0;j<(reduced?28:114);j++){
    u32 id=i*1113+j;float u=mod1(rand(id)+clockT*(.57f+rand(id+16)*.71f));
    float speed=1.61f+rand(id+78)*5.79f,age=u*speed*.203874f;
    V m=read(data)+V{(rand(id+117)-.5f)*width+age*(rand(id+82)-.5f)*5.86f,
       speed*age-4.905f*age*age,1.26f-age*(1.34f+rand(id+112)*3.7f)};
    auto c=project(m);
    if(c.z<.76f||c.u<0||c.v<0||c.u>=W||c.v>=H)continue;
    int ix=int(c.v)*W+int(c.u);
    if(depth[ix]<1/c.z)pixel(ix,1/c.z,{.891f,.974f,.999f},(1-sq(2*u-1))*(.24f+.35f*rand(id+114)));
   }
  }
  float power=(plumes?(reduced?.39f:.313f):.11f*cover)*t*(1-t)*4;
  float d=1.f/a.z;
  for(int y=y0;y<y1;y++)for(int x=x0,j=y*W+x0;x<x1;x++,j++){
    if(depth[j]>d)continue;
    float mask=1-sq((x-a.u)/rx)-sq((y-a.v)/ry);if(mask<0)continue;
    pixel(j,d,{.934f,.967f,1.f},power*sq(mask));
  }
 }
}
EX void weather(){
 if(mirror||rain+snow<.02f)return;
 bool wet=rain>snow;float amount=wet?rain:snow;
 V motion=V{-1.6f,wet?-14.f:-1.9f,.82f}-vel;
 V c=wet?V{.789f,.864f,.942f}:V{1.f,1.f,1.f};
 for(int i=0;i<(wet?10900:7400);i++){
   V seed{rand(i*4),rand(i*4+1),rand(i*4+2)};float id=rand(i*4+3);
   V speed=wet?V{-3,-14-4*id,2.3f}:V{-1.8f,-1.3f-1.27f*id,.92f};
   V dir=seed+(speed*clockT-pos)*.025f;
   V delta=V{mod1(dir.x)-.5f,mod1(dir.y)-.5f,mod1(dir.z)-.5f}*40.f;
   if(!wet)delta.x+=fastSin(id*70+clockT*1.6f)*.34f;
   float dist=delta.mag2();if(dist<2||dist>402)continue;
   if(pos.z< -11704.f&&pos.y<2040.f){
     const V q=pos+delta;
     const float h=roofHeight((3552.f-q.x)*.925f+(q.z+11938.f)*.38f,(q.x-3552.f)*.38f+(q.z+11938.f)*.925f);
     if(h>0.f&&q.y-2002.45f<h)continue;
   }
   auto pp=project(pos+delta);
   if(pp.z<1||pp.u<0||pp.v<0||pp.v>=H||pp.u>=W)continue;
   float alpha=(1-sm(130,401,dist))*(.19f+.48f*id)*amount;
   float d=1/pp.z;
   if(wet){
     float x=-focal*d*motion.dot(right)*.037f,y=focal*d*motion.dot(up)*.037f;
     int n=imin(81,int(mx(ab(x),ab(y))+1));
     for(int k=0;k<n;k++){
      float u=k/float(n);int xx=pp.u+u*x,yy=pp.v+u*y;
      if(xx<0||xx>=W||yy<0||yy>=H)continue;
      pixel(yy*W+xx,d,c,alpha*.51f*(1-u));
     }
   }else{
    float r=mx(1.02f,mn(6,(id*.029f+.009f)*d*focal));
    for(int y=imax(0,int(pp.v-r));y<imin(H,int(pp.v+r+1));y++)for(int x=imax(0,int(pp.u-r));x<imin(W,int(pp.u+r+1));x++){
     float m=1-sat((sq(x-pp.u)+sq(y-pp.v))/(r*r));
     if(m>0)pixel(y*W+x,d,c,alpha*m);
    }
   }
 }
}
