(()=>{var Ad=0,gu=1,Cd=2;var xu=1,Rd=2,Ii=3,ji=0,cn=1,qe=2,ts=0,Zs=1,vu=2,yu=3,_u=4,Pd=5,Ss=100,Id=101,Dd=102,Ld=103,Ud=104,Fd=200,Nd=201,Od=202,Bd=203,xl=204,vl=205,zd=206,kd=207,Vd=208,Hd=209,Gd=210,Wd=211,qd=212,Xd=213,Yd=214,Gl=0,Wl=1,ql=2,Js=3,Xl=4,Yl=5,Zl=6,Jl=7,Mu=0,Zd=1,Jd=2,es=0,Kd=1,$d=2,jd=3,Qd=4,tp=5,ep=6,np=7;var Su=300,er=301,nr=302,Kl=303,$l=304,pa=306,Or=1e3,ui=1001,yl=1002,an=1003,ip=1004;var ma=1005;var di=1006,jl=1007;var As=1008;var Di=1009,bu=1010,wu=1011,Xr=1012,Ql=1013,Cs=1014,gi=1015,Yr=1016,tc=1017,ec=1018,Zr=1020,Tu=35902,Eu=35899,Au=1021,Cu=1022,Kn=1023,Br=1026,Jr=1027,Kr=1028,nc=1029,Ru=1030,ic=1031;var sc=1033,ga=33776,xa=33777,va=33778,ya=33779,rc=35840,oc=35841,ac=35842,lc=35843,cc=36196,hc=37492,uc=37496,fc=37808,dc=37809,pc=37810,mc=37811,gc=37812,xc=37813,vc=37814,yc=37815,_c=37816,Mc=37817,Sc=37818,bc=37819,wc=37820,Tc=37821,Ec=36492,Ac=36494,Cc=36495,Rc=36283,Pc=36284,Ic=36285,Dc=36286;var Ho=2300,_l=2301,gl=2302,au=2400,lu=2401,cu=2402;var sp=3200,rp=3201;var op=0,ap=1,ns="",In="srgb",Ks="srgb-linear",Go="linear",ue="srgb";var Ys=7680;var hu=519,lp=512,cp=513,hp=514,Pu=515,up=516,fp=517,dp=518,pp=519,Ml=35044,Iu=35048;var Du="300 es",fi=2e3,Wo=2001;var Qi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Fh=Math.PI/180,Sl=180/Math.PI;function Ms(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]+"-"+un[t&255]+un[t>>8&255]+"-"+un[t>>16&15|64]+un[t>>24&255]+"-"+un[e&63|128]+un[e>>8&255]+"-"+un[e>>16&255]+un[e>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function jt(i,t,e){return Math.max(t,Math.min(e,i))}function Qm(i,t){return(i%t+t)%t}function Nh(i,t,e){return(1-e)*i+e*t}function Ri(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function pe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var $t=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ln=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],m=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=u,t[e+1]=d,t[e+2]=m,t[e+3]=x;return}if(f!==x||l!==u||c!==d||h!==m){let p=1-a,g=l*u+c*d+h*m+f*x,M=g>=0?1:-1,v=1-g*g;if(v>Number.EPSILON){let w=Math.sqrt(v),E=Math.atan2(w,g*M);p=Math.sin(p*E)/w,a=Math.sin(a*E)/w}let y=a*M;if(l=l*p+u*y,c=c*p+d*y,h=h*p+m*y,f=f*p+x*y,p===1-a){let w=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=w,c*=w,h*=w,f*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+h*f+l*d-c*u,t[e+1]=l*m+h*u+c*f-a*d,t[e+2]=c*m+h*d+a*u-l*f,t[e+3]=h*m-a*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"YXZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"ZXY":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"ZYX":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"YZX":this._x=u*h*f+c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f-u*d*m;break;case"XZY":this._x=u*h*f-c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f+u*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(jt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(id.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(id.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Oh.copy(this).projectOnVector(t),this.sub(Oh)}reflect(t){return this.sub(Oh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Oh=new O,id=new ln,Yt=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],m=n[8],x=s[0],p=s[3],g=s[6],M=s[1],v=s[4],y=s[7],w=s[2],E=s[5],T=s[8];return r[0]=o*x+a*M+l*w,r[3]=o*p+a*v+l*E,r[6]=o*g+a*y+l*T,r[1]=c*x+h*M+f*w,r[4]=c*p+h*v+f*E,r[7]=c*g+h*y+f*T,r[2]=u*x+d*M+m*w,r[5]=u*p+d*v+m*E,r[8]=u*g+d*y+m*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,m=e*f+n*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=f*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=u*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Bh.makeScale(t,e)),this}rotate(t){return this.premultiply(Bh.makeRotation(-t)),this}translate(t,e){return this.premultiply(Bh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Bh=new Yt;function Lu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function qo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function mp(){let i=qo("canvas");return i.style.display="block",i}var sd={};function zr(i){i in sd||(sd[i]=!0,console.warn(i))}function gp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var rd=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),od=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function t0(){let i={enabled:!0,workingColorSpace:Ks,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ue&&(s.r=$i(s.r),s.g=$i(s.g),s.b=$i(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ue&&(s.r=Nr(s.r),s.g=Nr(s.g),s.b=Nr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ns?Go:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return zr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return zr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ks]:{primaries:t,whitePoint:n,transfer:Go,toXYZ:rd,fromXYZ:od,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:In},outputColorSpaceConfig:{drawingBufferColorSpace:In}},[In]:{primaries:t,whitePoint:n,transfer:ue,toXYZ:rd,fromXYZ:od,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:In}}}),i}var ne=t0();function $i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Nr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var br,bl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{br===void 0&&(br=qo("canvas")),br.width=t.width,br.height=t.height;let s=br.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=br}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=qo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=$i(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor($i(e[n]/255)*255):e[n]=$i(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},e0=0,kr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=Ms(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(zh(s[o].image)):r.push(zh(s[o]))}else r=zh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function zh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?bl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var n0=0,kh=new O,dn=class i extends Qi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ui,s=ui,r=di,o=As,a=Kn,l=Di,c=i.DEFAULT_ANISOTROPY,h=ns){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=Ms(),this.name="",this.source=new kr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new $t(0,0),this.repeat=new $t(1,1),this.center=new $t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(kh).x}get height(){return this.source.getSize(kh).y}get depth(){return this.source.getSize(kh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Su)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Or:t.x=t.x-Math.floor(t.x);break;case ui:t.x=t.x<0?0:1;break;case yl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Or:t.y=t.y-Math.floor(t.y);break;case ui:t.y=t.y<0?0:1;break;case yl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=Su;dn.DEFAULT_ANISOTROPY=1;var ye=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],m=l[9],x=l[2],p=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(m+p)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,y=(d+1)/2,w=(g+1)/2,E=(h+u)/4,T=(f+x)/4,S=(m+p)/4;return v>y&&v>w?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=E/n,r=T/n):y>w?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=E/s,r=S/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=T/r,s=S/r),this.set(n,s,r,e),this}let M=Math.sqrt((p-m)*(p-m)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(p-m)/M,this.y=(f-x)/M,this.z=(u-h)/M,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this.w=jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this.w=jt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},wl=class extends Qi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:di,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new dn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:di,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new kr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dn=class extends wl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Xo=class extends dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Tl=class extends dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Jn=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(li.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(li.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=li.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,li):li.fromBufferAttribute(r,o),li.applyMatrix4(t.matrixWorld),this.expandByPoint(li);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Xa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xa.copy(n.boundingBox)),Xa.applyMatrix4(t.matrixWorld),this.union(Xa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,li),li.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Fo),Ya.subVectors(this.max,Fo),wr.subVectors(t.a,Fo),Tr.subVectors(t.b,Fo),Er.subVectors(t.c,Fo),ps.subVectors(Tr,wr),ms.subVectors(Er,Tr),Gs.subVectors(wr,Er);let e=[0,-ps.z,ps.y,0,-ms.z,ms.y,0,-Gs.z,Gs.y,ps.z,0,-ps.x,ms.z,0,-ms.x,Gs.z,0,-Gs.x,-ps.y,ps.x,0,-ms.y,ms.x,0,-Gs.y,Gs.x,0];return!Vh(e,wr,Tr,Er,Ya)||(e=[1,0,0,0,1,0,0,0,1],!Vh(e,wr,Tr,Er,Ya))?!1:(Za.crossVectors(ps,ms),e=[Za.x,Za.y,Za.z],Vh(e,wr,Tr,Er,Ya))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,li).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(li).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Xi=[new O,new O,new O,new O,new O,new O,new O,new O],li=new O,Xa=new Jn,wr=new O,Tr=new O,Er=new O,ps=new O,ms=new O,Gs=new O,Fo=new O,Ya=new O,Za=new O,Ws=new O;function Vh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ws.fromArray(i,r);let a=s.x*Math.abs(Ws.x)+s.y*Math.abs(Ws.y)+s.z*Math.abs(Ws.z),l=t.dot(Ws),c=e.dot(Ws),h=n.dot(Ws);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var i0=new Jn,No=new O,Hh=new O,pi=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):i0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;No.subVectors(t,this.center);let e=No.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(No,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Hh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(No.copy(t.center).add(Hh)),this.expandByPoint(No.copy(t.center).sub(Hh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Yi=new O,Gh=new O,Ja=new O,gs=new O,Wh=new O,Ka=new O,qh=new O,Yo=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Yi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Yi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Yi.copy(this.origin).addScaledVector(this.direction,e),Yi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Gh.copy(t).add(e).multiplyScalar(.5),Ja.copy(e).sub(t).normalize(),gs.copy(this.origin).sub(Gh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ja),a=gs.dot(this.direction),l=-gs.dot(Ja),c=gs.lengthSq(),h=Math.abs(1-o*o),f,u,d,m;if(h>0)if(f=o*l-a,u=o*a-l,m=r*h,f>=0)if(u>=-m)if(u<=m){let x=1/h;f*=x,u*=x,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-m?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=m?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Gh).addScaledVector(Ja,u),d}intersectSphere(t,e){Yi.subVectors(t.center,this.origin);let n=Yi.dot(this.direction),s=Yi.dot(Yi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Yi)!==null}intersectTriangle(t,e,n,s,r){Wh.subVectors(e,t),Ka.subVectors(n,t),qh.crossVectors(Wh,Ka);let o=this.direction.dot(qh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;gs.subVectors(this.origin,t);let l=a*this.direction.dot(Ka.crossVectors(gs,Ka));if(l<0)return null;let c=a*this.direction.dot(Wh.cross(gs));if(c<0||l+c>o)return null;let h=-a*gs.dot(qh);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},se=class i{constructor(t,e,n,s,r,o,a,l,c,h,f,u,d,m,x,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,u,d,m,x,p)}set(t,e,n,s,r,o,a,l,c,h,f,u,d,m,x,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ar.setFromMatrixColumn(t,0).length(),r=1/Ar.setFromMatrixColumn(t,1).length(),o=1/Ar.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,m=a*h,x=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+m*c,e[5]=u-x*c,e[9]=-a*l,e[2]=x-u*c,e[6]=m+d*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,m=c*h,x=c*f;e[0]=u+x*a,e[4]=m*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=x+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,m=c*h,x=c*f;e[0]=u-x*a,e[4]=-o*f,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,d=o*f,m=a*h,x=a*f;e[0]=l*h,e[4]=m*c-d,e[8]=u*c+x,e[1]=l*f,e[5]=x*c+u,e[9]=d*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,d=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=x-u*f,e[8]=m*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*f+m,e[10]=u-x*f}else if(t.order==="XZY"){let u=o*l,d=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+x,e[5]=o*h,e[9]=d*f-m,e[2]=m*f-d,e[6]=a*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(s0,t,r0)}lookAt(t,e,n){let s=this.elements;return Rn.subVectors(t,e),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),xs.crossVectors(n,Rn),xs.lengthSq()===0&&(Math.abs(n.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),xs.crossVectors(n,Rn)),xs.normalize(),$a.crossVectors(Rn,xs),s[0]=xs.x,s[4]=$a.x,s[8]=Rn.x,s[1]=xs.y,s[5]=$a.y,s[9]=Rn.y,s[2]=xs.z,s[6]=$a.z,s[10]=Rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],m=n[2],x=n[6],p=n[10],g=n[14],M=n[3],v=n[7],y=n[11],w=n[15],E=s[0],T=s[4],S=s[8],_=s[12],b=s[1],A=s[5],P=s[9],I=s[13],z=s[2],V=s[6],N=s[10],X=s[14],L=s[3],H=s[7],k=s[11],J=s[15];return r[0]=o*E+a*b+l*z+c*L,r[4]=o*T+a*A+l*V+c*H,r[8]=o*S+a*P+l*N+c*k,r[12]=o*_+a*I+l*X+c*J,r[1]=h*E+f*b+u*z+d*L,r[5]=h*T+f*A+u*V+d*H,r[9]=h*S+f*P+u*N+d*k,r[13]=h*_+f*I+u*X+d*J,r[2]=m*E+x*b+p*z+g*L,r[6]=m*T+x*A+p*V+g*H,r[10]=m*S+x*P+p*N+g*k,r[14]=m*_+x*I+p*X+g*J,r[3]=M*E+v*b+y*z+w*L,r[7]=M*T+v*A+y*V+w*H,r[11]=M*S+v*P+y*N+w*k,r[15]=M*_+v*I+y*X+w*J,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],m=t[3],x=t[7],p=t[11],g=t[15];return m*(+r*l*f-s*c*f-r*a*u+n*c*u+s*a*d-n*l*d)+x*(+e*l*d-e*c*u+r*o*u-s*o*d+s*c*h-r*l*h)+p*(+e*c*f-e*a*d-r*o*f+n*o*d+r*a*h-n*c*h)+g*(-s*a*h-e*l*f+e*a*u+s*o*f-n*o*u+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],m=t[12],x=t[13],p=t[14],g=t[15],M=f*p*c-x*u*c+x*l*d-a*p*d-f*l*g+a*u*g,v=m*u*c-h*p*c-m*l*d+o*p*d+h*l*g-o*u*g,y=h*x*c-m*f*c+m*a*d-o*x*d-h*a*g+o*f*g,w=m*f*l-h*x*l-m*a*u+o*x*u+h*a*p-o*f*p,E=e*M+n*v+s*y+r*w;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/E;return t[0]=M*T,t[1]=(x*u*r-f*p*r-x*s*d+n*p*d+f*s*g-n*u*g)*T,t[2]=(a*p*r-x*l*r+x*s*c-n*p*c-a*s*g+n*l*g)*T,t[3]=(f*l*r-a*u*r-f*s*c+n*u*c+a*s*d-n*l*d)*T,t[4]=v*T,t[5]=(h*p*r-m*u*r+m*s*d-e*p*d-h*s*g+e*u*g)*T,t[6]=(m*l*r-o*p*r-m*s*c+e*p*c+o*s*g-e*l*g)*T,t[7]=(o*u*r-h*l*r+h*s*c-e*u*c-o*s*d+e*l*d)*T,t[8]=y*T,t[9]=(m*f*r-h*x*r-m*n*d+e*x*d+h*n*g-e*f*g)*T,t[10]=(o*x*r-m*a*r+m*n*c-e*x*c-o*n*g+e*a*g)*T,t[11]=(h*a*r-o*f*r-h*n*c+e*f*c+o*n*d-e*a*d)*T,t[12]=w*T,t[13]=(h*x*s-m*f*s+m*n*u-e*x*u-h*n*p+e*f*p)*T,t[14]=(m*a*s-o*x*s-m*n*l+e*x*l+o*n*p-e*a*p)*T,t[15]=(o*f*s-h*a*s+h*n*l-e*f*l-o*n*u+e*a*u)*T,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,m=r*f,x=o*h,p=o*f,g=a*f,M=l*c,v=l*h,y=l*f,w=n.x,E=n.y,T=n.z;return s[0]=(1-(x+g))*w,s[1]=(d+y)*w,s[2]=(m-v)*w,s[3]=0,s[4]=(d-y)*E,s[5]=(1-(u+g))*E,s[6]=(p+M)*E,s[7]=0,s[8]=(m+v)*T,s[9]=(p-M)*T,s[10]=(1-(u+x))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ar.set(s[0],s[1],s[2]).length(),o=Ar.set(s[4],s[5],s[6]).length(),a=Ar.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ci.copy(this);let c=1/r,h=1/o,f=1/a;return ci.elements[0]*=c,ci.elements[1]*=c,ci.elements[2]*=c,ci.elements[4]*=h,ci.elements[5]*=h,ci.elements[6]*=h,ci.elements[8]*=f,ci.elements[9]*=f,ci.elements[10]*=f,e.setFromRotationMatrix(ci),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=fi,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),m,x;if(l)m=r/(o-r),x=o*r/(o-r);else if(a===fi)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Wo)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=fi,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),m,x;if(l)m=1/(o-r),x=o/(o-r);else if(a===fi)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===Wo)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ar=new O,ci=new se,s0=new O(0,0,0),r0=new O(1,1,1),xs=new O,$a=new O,Rn=new O,ad=new se,ld=new ln,Ln=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(jt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-jt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ad.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ad,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ld.setFromEuler(this),this.setFromQuaternion(ld,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ln.DEFAULT_ORDER="XYZ";var Zo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},o0=0,cd=new O,Cr=new ln,Zi=new se,ja=new O,Oo=new O,a0=new O,l0=new ln,hd=new O(1,0,0),ud=new O(0,1,0),fd=new O(0,0,1),dd={type:"added"},c0={type:"removed"},Rr={type:"childadded",child:null},Xh={type:"childremoved",child:null},Un=class i extends Qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=Ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new O,e=new Ln,n=new ln,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new se},normalMatrix:{value:new Yt}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Cr.setFromAxisAngle(t,e),this.quaternion.multiply(Cr),this}rotateOnWorldAxis(t,e){return Cr.setFromAxisAngle(t,e),this.quaternion.premultiply(Cr),this}rotateX(t){return this.rotateOnAxis(hd,t)}rotateY(t){return this.rotateOnAxis(ud,t)}rotateZ(t){return this.rotateOnAxis(fd,t)}translateOnAxis(t,e){return cd.copy(t).applyQuaternion(this.quaternion),this.position.add(cd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(hd,t)}translateY(t){return this.translateOnAxis(ud,t)}translateZ(t){return this.translateOnAxis(fd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Zi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ja.copy(t):ja.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Oo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zi.lookAt(Oo,ja,this.up):Zi.lookAt(ja,Oo,this.up),this.quaternion.setFromRotationMatrix(Zi),s&&(Zi.extractRotation(s.matrixWorld),Cr.setFromRotationMatrix(Zi),this.quaternion.premultiply(Cr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(dd),Rr.child=t,this.dispatchEvent(Rr),Rr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(c0),Xh.child=t,this.dispatchEvent(Xh),Xh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Zi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Zi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Zi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(dd),Rr.child=t,this.dispatchEvent(Rr),Rr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oo,t,a0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oo,l0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Un.DEFAULT_UP=new O(0,1,0);Un.DEFAULT_MATRIX_AUTO_UPDATE=!0;Un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var hi=new O,Ji=new O,Yh=new O,Ki=new O,Pr=new O,Ir=new O,pd=new O,Zh=new O,Jh=new O,Kh=new O,$h=new ye,jh=new ye,Qh=new ye,_s=class i{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),hi.subVectors(t,e),s.cross(hi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){hi.subVectors(s,e),Ji.subVectors(n,e),Yh.subVectors(t,e);let o=hi.dot(hi),a=hi.dot(Ji),l=hi.dot(Yh),c=Ji.dot(Ji),h=Ji.dot(Yh),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,m=(o*h-a*l)*u;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ki.x),l.addScaledVector(o,Ki.y),l.addScaledVector(a,Ki.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return $h.setScalar(0),jh.setScalar(0),Qh.setScalar(0),$h.fromBufferAttribute(t,e),jh.fromBufferAttribute(t,n),Qh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector($h,r.x),o.addScaledVector(jh,r.y),o.addScaledVector(Qh,r.z),o}static isFrontFacing(t,e,n,s){return hi.subVectors(n,e),Ji.subVectors(t,e),hi.cross(Ji).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hi.subVectors(this.c,this.b),Ji.subVectors(this.a,this.b),hi.cross(Ji).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Pr.subVectors(s,n),Ir.subVectors(r,n),Zh.subVectors(t,n);let l=Pr.dot(Zh),c=Ir.dot(Zh);if(l<=0&&c<=0)return e.copy(n);Jh.subVectors(t,s);let h=Pr.dot(Jh),f=Ir.dot(Jh);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Pr,o);Kh.subVectors(t,r);let d=Pr.dot(Kh),m=Ir.dot(Kh);if(m>=0&&d<=m)return e.copy(r);let x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(Ir,a);let p=h*m-d*f;if(p<=0&&f-h>=0&&d-m>=0)return pd.subVectors(r,s),a=(f-h)/(f-h+(d-m)),e.copy(s).addScaledVector(pd,a);let g=1/(p+x+u);return o=x*g,a=u*g,e.copy(n).addScaledVector(Pr,o).addScaledVector(Ir,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},xp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vs={h:0,s:0,l:0},Qa={h:0,s:0,l:0};function tu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Qt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=In){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ne.workingColorSpace){if(t=Qm(t,1),e=jt(e,0,1),n=jt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=tu(o,r,t+1/3),this.g=tu(o,r,t),this.b=tu(o,r,t-1/3)}return ne.colorSpaceToWorking(this,s),this}setStyle(t,e=In){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=In){let n=xp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=$i(t.r),this.g=$i(t.g),this.b=$i(t.b),this}copyLinearToSRGB(t){return this.r=Nr(t.r),this.g=Nr(t.g),this.b=Nr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=In){return ne.workingToColorSpace(fn.copy(this),t),Math.round(jt(fn.r*255,0,255))*65536+Math.round(jt(fn.g*255,0,255))*256+Math.round(jt(fn.b*255,0,255))}getHexString(t=In){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.workingToColorSpace(fn.copy(this),e);let n=fn.r,s=fn.g,r=fn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ne.workingColorSpace){return ne.workingToColorSpace(fn.copy(this),e),t.r=fn.r,t.g=fn.g,t.b=fn.b,t}getStyle(t=In){ne.workingToColorSpace(fn.copy(this),t);let e=fn.r,n=fn.g,s=fn.b;return t!==In?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(vs),this.setHSL(vs.h+t,vs.s+e,vs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(vs),t.getHSL(Qa);let n=Nh(vs.h,Qa.h,e),s=Nh(vs.s,Qa.s,e),r=Nh(vs.l,Qa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new Qt;Qt.NAMES=xp;var h0=0,bs=class extends Qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:h0++}),this.uuid=Ms(),this.name="",this.type="Material",this.blending=Zs,this.side=ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xl,this.blendDst=vl,this.blendEquation=Ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qt(0,0,0),this.blendAlpha=0,this.depthFunc=Js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ys,this.stencilZFail=Ys,this.stencilZPass=Ys,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Zs&&(n.blending=this.blending),this.side!==ji&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==xl&&(n.blendSrc=this.blendSrc),this.blendDst!==vl&&(n.blendDst=this.blendDst),this.blendEquation!==Ss&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Js&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ys&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ys&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ys&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Jo=class extends bs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=Mu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Be=new O,tl=new $t,u0=0,Ue=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:u0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ml,this.updateRanges=[],this.gpuType=gi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)tl.fromBufferAttribute(this,e),tl.applyMatrix3(t),this.setXY(e,tl.x,tl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix3(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ri(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ri(e,this.array)),e}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ri(e,this.array)),e}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ri(e,this.array)),e}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ri(e,this.array)),e}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),s=pe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),s=pe(s,this.array),r=pe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ml&&(t.usage=this.usage),t}};var $s=class extends Ue{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ko=class extends Ue{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var oe=class extends Ue{constructor(t,e,n){super(new Float32Array(t),e,n)}},f0=0,Zn=new se,eu=new Un,Dr=new O,Pn=new Jn,Bo=new Jn,je=new O,ze=class i extends Qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=Ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Lu(t)?Ko:$s)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Zn.makeRotationFromQuaternion(t),this.applyMatrix4(Zn),this}rotateX(t){return Zn.makeRotationX(t),this.applyMatrix4(Zn),this}rotateY(t){return Zn.makeRotationY(t),this.applyMatrix4(Zn),this}rotateZ(t){return Zn.makeRotationZ(t),this.applyMatrix4(Zn),this}translate(t,e,n){return Zn.makeTranslation(t,e,n),this.applyMatrix4(Zn),this}scale(t,e,n){return Zn.makeScale(t,e,n),this.applyMatrix4(Zn),this}lookAt(t){return eu.lookAt(t),eu.updateMatrix(),this.applyMatrix4(eu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Dr).negate(),this.translate(Dr.x,Dr.y,Dr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new oe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?(je.addVectors(this.boundingBox.min,Pn.min),this.boundingBox.expandByPoint(je),je.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(je)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(Pn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Bo.setFromBufferAttribute(a),this.morphTargetsRelative?(je.addVectors(Pn.min,Bo.min),Pn.expandByPoint(je),je.addVectors(Pn.max,Bo.max),Pn.expandByPoint(je)):(Pn.expandByPoint(Bo.min),Pn.expandByPoint(Bo.max))}Pn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)je.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(je));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)je.fromBufferAttribute(a,c),l&&(Dr.fromBufferAttribute(t,c),je.add(Dr)),s=Math.max(s,n.distanceToSquared(je))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ue(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let S=0;S<n.count;S++)a[S]=new O,l[S]=new O;let c=new O,h=new O,f=new O,u=new $t,d=new $t,m=new $t,x=new O,p=new O;function g(S,_,b){c.fromBufferAttribute(n,S),h.fromBufferAttribute(n,_),f.fromBufferAttribute(n,b),u.fromBufferAttribute(r,S),d.fromBufferAttribute(r,_),m.fromBufferAttribute(r,b),h.sub(c),f.sub(c),d.sub(u),m.sub(u);let A=1/(d.x*m.y-m.x*d.y);isFinite(A)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(f,-d.y).multiplyScalar(A),p.copy(f).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(A),a[S].add(x),a[_].add(x),a[b].add(x),l[S].add(p),l[_].add(p),l[b].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let S=0,_=M.length;S<_;++S){let b=M[S],A=b.start,P=b.count;for(let I=A,z=A+P;I<z;I+=3)g(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let v=new O,y=new O,w=new O,E=new O;function T(S){w.fromBufferAttribute(s,S),E.copy(w);let _=a[S];v.copy(_),v.sub(w.multiplyScalar(w.dot(_))).normalize(),y.crossVectors(E,_);let A=y.dot(l[S])<0?-1:1;o.setXYZW(S,v.x,v.y,v.z,A)}for(let S=0,_=M.length;S<_;++S){let b=M[S],A=b.start,P=b.count;for(let I=A,z=A+P;I<z;I+=3)T(t.getX(I+0)),T(t.getX(I+1)),T(t.getX(I+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ue(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new O,r=new O,o=new O,a=new O,l=new O,c=new O,h=new O,f=new O;if(t)for(let u=0,d=t.count;u<d;u+=3){let m=t.getX(u+0),x=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)je.fromBufferAttribute(t,e),je.normalize(),t.setXYZ(e,je.x,je.y,je.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,m=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let g=0;g<h;g++)u[m++]=c[d++]}return new Ue(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},md=new se,qs=new Yo,el=new pi,gd=new O,nl=new O,il=new O,sl=new O,nu=new O,rl=new O,xd=new O,ol=new O,fe=class extends Un{constructor(t=new ze,e=new Jo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){rl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(nu.fromBufferAttribute(f,t),o?rl.addScaledVector(nu,h):rl.addScaledVector(nu.sub(e),h))}e.add(rl)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),el.copy(n.boundingSphere),el.applyMatrix4(r),qs.copy(t.ray).recast(t.near),!(el.containsPoint(qs.origin)===!1&&(qs.intersectSphere(el,gd)===null||qs.origin.distanceToSquared(gd)>(t.far-t.near)**2))&&(md.copy(r).invert(),qs.copy(t.ray).applyMatrix4(md),!(n.boundingBox!==null&&qs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,qs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){let p=u[m],g=o[p.materialIndex],M=Math.max(p.start,d.start),v=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let y=M,w=v;y<w;y+=3){let E=a.getX(y),T=a.getX(y+1),S=a.getX(y+2);s=al(this,g,t,n,c,h,f,E,T,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let p=m,g=x;p<g;p+=3){let M=a.getX(p),v=a.getX(p+1),y=a.getX(p+2);s=al(this,o,t,n,c,h,f,M,v,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){let p=u[m],g=o[p.materialIndex],M=Math.max(p.start,d.start),v=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let y=M,w=v;y<w;y+=3){let E=y,T=y+1,S=y+2;s=al(this,g,t,n,c,h,f,E,T,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let p=m,g=x;p<g;p+=3){let M=p,v=p+1,y=p+2;s=al(this,o,t,n,c,h,f,M,v,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function d0(i,t,e,n,s,r,o,a){let l;if(t.side===cn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===ji,a),l===null)return null;ol.copy(a),ol.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ol);return c<e.near||c>e.far?null:{distance:c,point:ol.clone(),object:i}}function al(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,nl),i.getVertexPosition(l,il),i.getVertexPosition(c,sl);let h=d0(i,t,e,n,nl,il,sl,xd);if(h){let f=new O;_s.getBarycoord(xd,nl,il,sl,f),s&&(h.uv=_s.getInterpolatedAttribute(s,a,l,c,f,new $t)),r&&(h.uv1=_s.getInterpolatedAttribute(r,a,l,c,f,new $t)),o&&(h.normal=_s.getInterpolatedAttribute(o,a,l,c,f,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new O,materialIndex:0};_s.getNormal(nl,il,sl,u.normal),h.face=u,h.barycoord=f}return h}var ws=class i extends ze{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(f,2));function m(x,p,g,M,v,y,w,E,T,S,_){let b=y/T,A=w/S,P=y/2,I=w/2,z=E/2,V=T+1,N=S+1,X=0,L=0,H=new O;for(let k=0;k<N;k++){let J=k*A-I;for(let j=0;j<V;j++){let rt=j*b-P;H[x]=rt*M,H[p]=J*v,H[g]=z,c.push(H.x,H.y,H.z),H[x]=0,H[p]=0,H[g]=E>0?1:-1,h.push(H.x,H.y,H.z),f.push(j/T),f.push(1-k/S),X+=1}}for(let k=0;k<S;k++)for(let J=0;J<T;J++){let j=u+J+V*k,rt=u+J+V*(k+1),Et=u+(J+1)+V*(k+1),xt=u+(J+1)+V*k;l.push(j,rt,xt),l.push(rt,Et,xt),L+=6}a.addGroup(d,L,_),d+=L,u+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ir(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function pn(i){let t={};for(let e=0;e<i.length;e++){let n=ir(i[e]);for(let s in n)t[s]=n[s]}return t}function p0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Uu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}var vp={clone:ir,merge:pn},m0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,g0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fn=class extends bs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=m0,this.fragmentShader=g0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ir(t.uniforms),this.uniformsGroups=p0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},$o=class extends Un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ys=new O,vd=new $t,yd=new $t,Ge=class extends $o{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Sl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Fh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Sl*2*Math.atan(Math.tan(Fh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ys.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ys.x,ys.y).multiplyScalar(-t/ys.z),ys.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ys.x,ys.y).multiplyScalar(-t/ys.z)}getViewSize(t,e){return this.getViewBounds(t,vd,yd),e.subVectors(yd,vd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Fh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Lr=-90,Ur=1,El=class extends Un{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ge(Lr,Ur,t,e);s.layers=this.layers,this.add(s);let r=new Ge(Lr,Ur,t,e);r.layers=this.layers,this.add(r);let o=new Ge(Lr,Ur,t,e);o.layers=this.layers,this.add(o);let a=new Ge(Lr,Ur,t,e);a.layers=this.layers,this.add(a);let l=new Ge(Lr,Ur,t,e);l.layers=this.layers,this.add(l);let c=new Ge(Lr,Ur,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===fi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Wo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},jo=class extends dn{constructor(t=[],e=er,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Al=class extends Dn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new jo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ws(5,5,5),r=new Fn({name:"CubemapFromEquirect",uniforms:ir(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:ts});r.uniforms.tEquirect.value=e;let o=new fe(s,r),a=e.minFilter;return e.minFilter===As&&(e.minFilter=di),new El(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},We=class extends Un{constructor(){super(),this.isGroup=!0,this.type="Group"}},x0={type:"move"},Vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new We,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new We,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new We,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),g=this._getHandJoint(c,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&u>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(x0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new We;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var Qo=class extends Un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ln,this.environmentIntensity=1,this.environmentRotation=new Ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},ta=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ml,this.updateRanges=[],this.version=0,this.uuid=Ms()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ms()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ms()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},gn=new O,Hr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix4(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyNormalMatrix(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.transformDirection(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Ri(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ri(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ri(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ri(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ri(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),s=pe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),s=pe(s,this.array),r=pe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ue(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Gr=class extends dn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=an,h=an,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xn=class extends Ue{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Fr=new se,_d=new se,ll=[],Md=new Jn,v0=new se,zo=new fe,ko=new pi,ea=class extends fe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new xn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,v0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Jn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Fr),Md.copy(t.boundingBox).applyMatrix4(Fr),this.boundingBox.union(Md)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new pi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Fr),ko.copy(t.boundingSphere).applyMatrix4(Fr),this.boundingSphere.union(ko)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(zo.geometry=this.geometry,zo.material=this.material,zo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ko.copy(this.boundingSphere),ko.applyMatrix4(n),t.ray.intersectsSphere(ko)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Fr),_d.multiplyMatrices(n,Fr),zo.matrixWorld=_d,zo.raycast(t,ll);for(let o=0,a=ll.length;o<a;o++){let l=ll[o];l.instanceId=r,l.object=this,e.push(l)}ll.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new xn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Gr(new Float32Array(s*this.count),s,this.count,Kr,gi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},iu=new O,y0=new O,_0=new Yt,Ci=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=iu.subVectors(n,e).cross(y0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(iu),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||_0.getNormalMatrix(t),s=this.coplanarPoint(iu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Xs=new pi,M0=new $t(.5,.5),cl=new O,js=class{constructor(t=new Ci,e=new Ci,n=new Ci,s=new Ci,r=new Ci,o=new Ci){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=fi,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],m=r[8],x=r[9],p=r[10],g=r[11],M=r[12],v=r[13],y=r[14],w=r[15];if(s[0].setComponents(c-o,d-h,g-m,w-M).normalize(),s[1].setComponents(c+o,d+h,g+m,w+M).normalize(),s[2].setComponents(c+a,d+f,g+x,w+v).normalize(),s[3].setComponents(c-a,d-f,g-x,w-v).normalize(),n)s[4].setComponents(l,u,p,y).normalize(),s[5].setComponents(c-l,d-u,g-p,w-y).normalize();else if(s[4].setComponents(c-l,d-u,g-p,w-y).normalize(),e===fi)s[5].setComponents(c+l,d+u,g+p,w+y).normalize();else if(e===Wo)s[5].setComponents(l,u,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xs)}intersectsSprite(t){Xs.center.set(0,0,0);let e=M0.distanceTo(t.center);return Xs.radius=.7071067811865476+e,Xs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(cl.x=s.normal.x>0?t.max.x:t.min.x,cl.y=s.normal.y>0?t.max.y:t.min.y,cl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(cl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Cl=class extends bs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Qt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Sd=new se,uu=new Yo,hl=new pi,ul=new O,na=class extends Un{constructor(t=new ze,e=new Cl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hl.copy(n.boundingSphere),hl.applyMatrix4(s),hl.radius+=r,t.ray.intersectsSphere(hl)===!1)return;Sd.copy(s).invert(),uu.copy(t.ray).applyMatrix4(Sd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=u,x=d;m<x;m++){let p=c.getX(m);ul.fromBufferAttribute(f,p),bd(ul,p,l,s,t,e,this)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let m=u,x=d;m<x;m++)ul.fromBufferAttribute(f,m),bd(ul,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function bd(i,t,e,n,s,r,o){let a=uu.distanceSqToPoint(i);if(a<e){let l=new O;uu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ia=class extends dn{constructor(t,e,n=Cs,s,r,o,a=an,l=an,c,h=Br,f=1){if(h!==Br&&h!==Jr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new kr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},sa=class extends dn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var ra=class i extends ze{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],m=0,x=[],p=n/2,g=0;M(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new oe(f,3)),this.setAttribute("normal",new oe(u,3)),this.setAttribute("uv",new oe(d,2));function M(){let y=new O,w=new O,E=0,T=(e-t)/n;for(let S=0;S<=r;S++){let _=[],b=S/r,A=b*(e-t)+t;for(let P=0;P<=s;P++){let I=P/s,z=I*l+a,V=Math.sin(z),N=Math.cos(z);w.x=A*V,w.y=-b*n+p,w.z=A*N,f.push(w.x,w.y,w.z),y.set(V,T,N).normalize(),u.push(y.x,y.y,y.z),d.push(I,1-b),_.push(m++)}x.push(_)}for(let S=0;S<s;S++)for(let _=0;_<r;_++){let b=x[_][S],A=x[_+1][S],P=x[_+1][S+1],I=x[_][S+1];(t>0||_!==0)&&(h.push(b,A,I),E+=3),(e>0||_!==r-1)&&(h.push(A,P,I),E+=3)}c.addGroup(g,E,0),g+=E}function v(y){let w=m,E=new $t,T=new O,S=0,_=y===!0?t:e,b=y===!0?1:-1;for(let P=1;P<=s;P++)f.push(0,p*b,0),u.push(0,b,0),d.push(.5,.5),m++;let A=m;for(let P=0;P<=s;P++){let z=P/s*l+a,V=Math.cos(z),N=Math.sin(z);T.x=_*N,T.y=p*b,T.z=_*V,f.push(T.x,T.y,T.z),u.push(0,b,0),E.x=V*.5+.5,E.y=N*.5*b+.5,d.push(E.x,E.y),m++}for(let P=0;P<s;P++){let I=w+P,z=A+P;y===!0?h.push(z,z+1,I):h.push(z+1,z,I),S+=3}c.addGroup(g,S,y===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Rl=class i extends ze{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new oe(r,3)),this.setAttribute("normal",new oe(r.slice(),3)),this.setAttribute("uv",new oe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let v=new O,y=new O,w=new O;for(let E=0;E<e.length;E+=3)d(e[E+0],v),d(e[E+1],y),d(e[E+2],w),l(v,y,w,M)}function l(M,v,y,w){let E=w+1,T=[];for(let S=0;S<=E;S++){T[S]=[];let _=M.clone().lerp(y,S/E),b=v.clone().lerp(y,S/E),A=E-S;for(let P=0;P<=A;P++)P===0&&S===E?T[S][P]=_:T[S][P]=_.clone().lerp(b,P/A)}for(let S=0;S<E;S++)for(let _=0;_<2*(E-S)-1;_++){let b=Math.floor(_/2);_%2===0?(u(T[S][b+1]),u(T[S+1][b]),u(T[S][b])):(u(T[S][b+1]),u(T[S+1][b+1]),u(T[S+1][b]))}}function c(M){let v=new O;for(let y=0;y<r.length;y+=3)v.x=r[y+0],v.y=r[y+1],v.z=r[y+2],v.normalize().multiplyScalar(M),r[y+0]=v.x,r[y+1]=v.y,r[y+2]=v.z}function h(){let M=new O;for(let v=0;v<r.length;v+=3){M.x=r[v+0],M.y=r[v+1],M.z=r[v+2];let y=p(M)/2/Math.PI+.5,w=g(M)/Math.PI+.5;o.push(y,1-w)}m(),f()}function f(){for(let M=0;M<o.length;M+=6){let v=o[M+0],y=o[M+2],w=o[M+4],E=Math.max(v,y,w),T=Math.min(v,y,w);E>.9&&T<.1&&(v<.2&&(o[M+0]+=1),y<.2&&(o[M+2]+=1),w<.2&&(o[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function d(M,v){let y=M*3;v.x=t[y+0],v.y=t[y+1],v.z=t[y+2]}function m(){let M=new O,v=new O,y=new O,w=new O,E=new $t,T=new $t,S=new $t;for(let _=0,b=0;_<r.length;_+=9,b+=6){M.set(r[_+0],r[_+1],r[_+2]),v.set(r[_+3],r[_+4],r[_+5]),y.set(r[_+6],r[_+7],r[_+8]),E.set(o[b+0],o[b+1]),T.set(o[b+2],o[b+3]),S.set(o[b+4],o[b+5]),w.copy(M).add(v).add(y).divideScalar(3);let A=p(w);x(E,b+0,M,A),x(T,b+2,v,A),x(S,b+4,y,A)}}function x(M,v,y,w){w<0&&M.x===1&&(o[v]=M.x-1),y.x===0&&y.z===0&&(o[v]=w/2/Math.PI+.5)}function p(M){return Math.atan2(M.z,-M.x)}function g(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Pl=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new $t:new O);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new O,s=[],r=[],o=[],a=new O,l=new se;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new O)}r[0]=new O,o[0]=new O;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(jt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(jt(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function Fu(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var fl=new O,su=new Fu,ru=new Fu,ou=new Fu,Pi=class extends Pl{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new O){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(fl.subVectors(s[0],s[1]).add(s[0]),c=fl);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(fl.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=fl),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(u),d),p=Math.pow(u.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),p<1e-4&&(p=x),su.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,m,x,p),ru.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,m,x,p),ou.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,m,x,p)}else this.curveType==="catmullrom"&&(su.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),ru.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),ou.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(su.calc(l),ru.calc(l),ou.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function S0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=yp(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=A0(i,t,r,e)),i.length>80*e){a=1/0,l=1/0;let h=-1/0,f=-1/0;for(let u=e;u<s;u+=e){let d=i[u],m=i[u+1];d<a&&(a=d),m<l&&(l=m),d>h&&(h=d),m>f&&(f=m)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return oa(r,o,e,a,l,c,0),o}function yp(i,t,e,n,s){let r;if(s===B0(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=wd(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=wd(o/n|0,i[o],i[o+1],r);return r&&Wr(r,r.next)&&(la(r),r=r.next),r}function Qs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Wr(e,e.next)||Ae(e.prev,e,e.next)===0)){if(la(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function oa(i,t,e,n,s,r,o){if(!i)return;!o&&r&&D0(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?w0(i,n,s,r):b0(i)){t.push(l.i,i.i,c.i),la(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=T0(Qs(i),t),oa(i,t,e,n,s,r,2)):o===2&&E0(i,t,e,n,s,r):oa(Qs(i),t,e,n,s,r,1);break}}}function b0(i){let t=i.prev,e=i,n=i.next;if(Ae(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),f=Math.min(a,l,c),u=Math.max(s,r,o),d=Math.max(a,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=f&&m.y<=d&&Vo(s,a,r,l,o,c,m.x,m.y)&&Ae(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function w0(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ae(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,d=Math.min(a,l,c),m=Math.min(h,f,u),x=Math.max(a,l,c),p=Math.max(h,f,u),g=fu(d,m,t,e,n),M=fu(x,p,t,e,n),v=i.prevZ,y=i.nextZ;for(;v&&v.z>=g&&y&&y.z<=M;){if(v.x>=d&&v.x<=x&&v.y>=m&&v.y<=p&&v!==s&&v!==o&&Vo(a,h,l,f,c,u,v.x,v.y)&&Ae(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=d&&y.x<=x&&y.y>=m&&y.y<=p&&y!==s&&y!==o&&Vo(a,h,l,f,c,u,y.x,y.y)&&Ae(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=d&&v.x<=x&&v.y>=m&&v.y<=p&&v!==s&&v!==o&&Vo(a,h,l,f,c,u,v.x,v.y)&&Ae(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=M;){if(y.x>=d&&y.x<=x&&y.y>=m&&y.y<=p&&y!==s&&y!==o&&Vo(a,h,l,f,c,u,y.x,y.y)&&Ae(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function T0(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Wr(n,s)&&Mp(n,e,e.next,s)&&aa(n,s)&&aa(s,n)&&(t.push(n.i,e.i,s.i),la(e),la(e.next),e=i=s),e=e.next}while(e!==i);return Qs(e)}function E0(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&F0(o,a)){let l=Sp(o,a);o=Qs(o,o.next),l=Qs(l,l.next),oa(o,t,e,n,s,r,0),oa(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function A0(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=yp(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(U0(c))}s.sort(C0);for(let r=0;r<s.length;r++)e=R0(s[r],e);return e}function C0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function R0(i,t){let e=P0(i,t);if(!e)return t;let n=Sp(e,i);return Qs(n,n.next),Qs(e,e.next)}function P0(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Wr(i,e))return e;do{if(Wr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&_p(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);aa(e,i)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&I0(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function I0(i,t){return Ae(i.prev,i,t.prev)<0&&Ae(t.next,i,i.next)<0}function D0(i,t,e,n){let s=i;do s.z===0&&(s.z=fu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,L0(s)}function L0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function fu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function U0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function _p(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Vo(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&_p(i,t,e,n,s,r,o,a)}function F0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!N0(i,t)&&(aa(i,t)&&aa(t,i)&&O0(i,t)&&(Ae(i.prev,i,t.prev)||Ae(i,t.prev,t))||Wr(i,t)&&Ae(i.prev,i,i.next)>0&&Ae(t.prev,t,t.next)>0)}function Ae(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Wr(i,t){return i.x===t.x&&i.y===t.y}function Mp(i,t,e,n){let s=pl(Ae(i,t,e)),r=pl(Ae(i,t,n)),o=pl(Ae(e,n,i)),a=pl(Ae(e,n,t));return!!(s!==r&&o!==a||s===0&&dl(i,e,t)||r===0&&dl(i,n,t)||o===0&&dl(e,i,n)||a===0&&dl(e,t,n))}function dl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function pl(i){return i>0?1:i<0?-1:0}function N0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Mp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function aa(i,t){return Ae(i.prev,i,i.next)<0?Ae(i,t,i.next)>=0&&Ae(i,i.prev,t)>=0:Ae(i,t,i.prev)<0||Ae(i,i.next,t)<0}function O0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Sp(i,t){let e=du(i.i,i.x,i.y),n=du(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function wd(i,t,e,n){let s=du(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function la(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function du(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function B0(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var pu=class{static triangulate(t,e,n=2){return S0(t,e,n)}},ca=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Td(t),Ed(n,t);let o=t.length;e.forEach(Td);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Ed(n,e[l]);let a=pu.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Td(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Ed(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ha=class i extends Rl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var ua=class i extends ze{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,d=[],m=[],x=[],p=[];for(let g=0;g<h;g++){let M=g*u-o;for(let v=0;v<c;v++){let y=v*f-r;m.push(y,-M,0),x.push(0,0,1),p.push(v/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<a;M++){let v=M+c*g,y=M+c*(g+1),w=M+1+c*(g+1),E=M+1+c*g;d.push(v,y,E),d.push(y,w,E)}this.setIndex(d),this.setAttribute("position",new oe(m,3)),this.setAttribute("normal",new oe(x,3)),this.setAttribute("uv",new oe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var fa=class i extends ze{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new O,u=new O,d=[],m=[],x=[],p=[];for(let g=0;g<=n;g++){let M=[],v=g/n,y=0;g===0&&o===0?y=.5/e:g===n&&l===Math.PI&&(y=-.5/e);for(let w=0;w<=e;w++){let E=w/e;f.x=-t*Math.cos(s+E*r)*Math.sin(o+v*a),f.y=t*Math.cos(o+v*a),f.z=t*Math.sin(s+E*r)*Math.sin(o+v*a),m.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),p.push(E+y,1-v),M.push(c++)}h.push(M)}for(let g=0;g<n;g++)for(let M=0;M<e;M++){let v=h[g][M+1],y=h[g][M],w=h[g+1][M],E=h[g+1][M+1];(g!==0||o>0)&&d.push(v,y,E),(g!==n-1||l<Math.PI)&&d.push(y,w,E)}this.setIndex(d),this.setAttribute("position",new oe(m,3)),this.setAttribute("normal",new oe(x,3)),this.setAttribute("uv",new oe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Il=class extends bs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Dl=class extends bs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ml(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function z0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var tr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ll=class extends tr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:au,endingEnd:au}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case lu:r=t,a=2*e-n;break;case cu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case lu:o=t,l=2*n-e;break;case cu:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),x=m*m,p=x*m,g=-u*p+2*u*x-u*m,M=(1+u)*p+(-1.5-2*u)*x+(-.5+u)*m+1,v=(-1-d)*p+(1.5+d)*x+.5*m,y=d*p-d*x;for(let w=0;w!==a;++w)r[w]=g*o[h+w]+M*o[c+w]+v*o[l+w]+y*o[f+w];return r}},Ul=class extends tr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},Fl=class extends tr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Nn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ml(e,this.TimeBufferType),this.values=ml(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ml(t.times,Array),values:ml(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Fl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ul(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ll(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ho:e=this.InterpolantFactoryMethodDiscrete;break;case _l:e=this.InterpolantFactoryMethodLinear;break;case gl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ho;case this.InterpolantFactoryMethodLinear:return _l;case this.InterpolantFactoryMethodSmooth:return gl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&z0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===gl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,u=f-n,d=f+n;for(let m=0;m!==n;++m){let x=e[f+m];if(x!==e[u+m]||x!==e[d+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Nn.prototype.ValueTypeName="";Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=_l;var Ts=class extends Nn{constructor(t,e,n){super(t,e,n)}};Ts.prototype.ValueTypeName="bool";Ts.prototype.ValueBufferType=Array;Ts.prototype.DefaultInterpolation=Ho;Ts.prototype.InterpolantFactoryMethodLinear=void 0;Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Nl=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}};Nl.prototype.ValueTypeName="color";var Ol=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}};Ol.prototype.ValueTypeName="number";var Bl=class extends tr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)ln.slerpFlat(r,0,o,c-a,o,c,l);return r}},da=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Bl(this.times,this.values,this.getValueSize(),t)}};da.prototype.ValueTypeName="quaternion";da.prototype.InterpolantFactoryMethodSmooth=void 0;var Es=class extends Nn{constructor(t,e,n){super(t,e,n)}};Es.prototype.ValueTypeName="string";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=Ho;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;var zl=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}};zl.prototype.ValueTypeName="vector";var kl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],m=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},bp=new kl,Vl=class{constructor(t){this.manager=t!==void 0?t:bp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Vl.DEFAULT_MATERIAL_NAME="__DEFAULT";var qr=class extends $o{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var mi=class extends ze{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Hl=class extends Ge{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Nu="\\[\\]\\.:\\/",k0=new RegExp("["+Nu+"]","g"),Ou="[^"+Nu+"]",V0="[^"+Nu.replace("\\.","")+"]",H0=/((?:WC+[\/:])*)/.source.replace("WC",Ou),G0=/(WCOD+)?/.source.replace("WCOD",V0),W0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ou),q0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ou),X0=new RegExp("^"+H0+G0+W0+q0+"$"),Y0=["material","materials","bones","map"],mu=class{constructor(t,e,n){let s=n||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Se=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(k0,"")}static parseTrackName(t){let e=X0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Y0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=mu;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qy=new Float32Array(1);function Bu(i,t,e,n){let s=Z0(n);switch(e){case Au:return i*t;case Kr:return i*t/s.components*s.byteLength;case nc:return i*t/s.components*s.byteLength;case Ru:return i*t*2/s.components*s.byteLength;case ic:return i*t*2/s.components*s.byteLength;case Cu:return i*t*3/s.components*s.byteLength;case Kn:return i*t*4/s.components*s.byteLength;case sc:return i*t*4/s.components*s.byteLength;case ga:case xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case va:case ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case oc:case lc:return Math.max(i,16)*Math.max(t,8)/4;case rc:case ac:return Math.max(i,8)*Math.max(t,8)/2;case cc:case hc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case uc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case dc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case pc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case mc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case gc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case xc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case vc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case yc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case _c:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Mc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Sc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case bc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case wc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Tc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ec:case Ac:case Cc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Rc:case Pc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ic:case Dc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Z0(i){switch(i){case Di:case bu:return{byteLength:1,components:1};case Xr:case wu:case Yr:return{byteLength:2,components:1};case tc:case ec:return{byteLength:2,components:4};case Cs:case Ql:case gi:return{byteLength:4,components:1};case Tu:case Eu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Yp(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function K0(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,m)=>d.start-m.start);let u=0;for(let d=1;d<f.length;d++){let m=f[u],x=f[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++u,f[u]=x)}f.length=u+1;for(let d=0,m=f.length;d<m;d++){let x=f[d];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var $0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,j0=`#ifdef USE_ALPHAHASH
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
#endif`,Q0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,t2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,e2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,n2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,i2=`#ifdef USE_AOMAP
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
#endif`,s2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,r2=`#ifdef USE_BATCHING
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
#endif`,o2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,a2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,l2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,c2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,h2=`#ifdef USE_IRIDESCENCE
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
#endif`,u2=`#ifdef USE_BUMPMAP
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
#endif`,f2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,d2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,p2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,m2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,g2=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,x2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,v2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,y2=`#if defined( USE_COLOR_ALPHA )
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
#endif`,_2=`#define PI 3.141592653589793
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
} // validated`,M2=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,S2=`vec3 transformedNormal = objectNormal;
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
#endif`,b2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,w2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,T2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,E2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,A2="gl_FragColor = linearToOutputTexel( gl_FragColor );",C2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,R2=`#ifdef USE_ENVMAP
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
#endif`,P2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,I2=`#ifdef USE_ENVMAP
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
#endif`,D2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,L2=`#ifdef USE_ENVMAP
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
#endif`,U2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,F2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,N2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,O2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,B2=`#ifdef USE_GRADIENTMAP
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
}`,z2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,k2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,V2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,H2=`uniform bool receiveShadow;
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
#endif`,G2=`#ifdef USE_ENVMAP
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
#endif`,W2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,q2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,X2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Y2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Z2=`PhysicalMaterial material;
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
#endif`,J2=`struct PhysicalMaterial {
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
}`,K2=`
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
#endif`,$2=`#if defined( RE_IndirectDiffuse )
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
#endif`,j2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Q2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ng=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ig=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,og=`#if defined( USE_POINTS_UV )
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
#endif`,ag=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ug=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fg=`#ifdef USE_MORPHTARGETS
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
#endif`,dg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,yg=`#ifdef USE_NORMALMAP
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
#endif`,_g=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Eg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ag=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Pg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ig=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ug=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fg=`float getShadowMask() {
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
}`,Ng=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Og=`#ifdef USE_SKINNING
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
#endif`,Bg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zg=`#ifdef USE_SKINNING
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
#endif`,kg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wg=`#ifdef USE_TRANSMISSION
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
#endif`,qg=`#ifdef USE_TRANSMISSION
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
#endif`,Xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Kg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$g=`uniform sampler2D t2D;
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
}`,jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ex=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nx=`#include <common>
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
}`,ix=`#if DEPTH_PACKING == 3200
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
}`,sx=`#define DISTANCE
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
}`,rx=`#define DISTANCE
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
}`,ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ax=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lx=`uniform float scale;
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
}`,cx=`uniform vec3 diffuse;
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
}`,hx=`#include <common>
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
}`,ux=`uniform vec3 diffuse;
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
}`,fx=`#define LAMBERT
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
}`,dx=`#define LAMBERT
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
}`,px=`#define MATCAP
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
}`,mx=`#define MATCAP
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
}`,gx=`#define NORMAL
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
}`,xx=`#define NORMAL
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
}`,vx=`#define PHONG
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
}`,yx=`#define PHONG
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
}`,_x=`#define STANDARD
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
}`,Mx=`#define STANDARD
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
}`,Sx=`#define TOON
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
}`,bx=`#define TOON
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
}`,wx=`uniform float size;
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
}`,Tx=`uniform vec3 diffuse;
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
}`,Ex=`#include <common>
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
}`,Ax=`uniform vec3 color;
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
}`,Cx=`uniform float rotation;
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
}`,Rx=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:$0,alphahash_pars_fragment:j0,alphamap_fragment:Q0,alphamap_pars_fragment:t2,alphatest_fragment:e2,alphatest_pars_fragment:n2,aomap_fragment:i2,aomap_pars_fragment:s2,batching_pars_vertex:r2,batching_vertex:o2,begin_vertex:a2,beginnormal_vertex:l2,bsdfs:c2,iridescence_fragment:h2,bumpmap_pars_fragment:u2,clipping_planes_fragment:f2,clipping_planes_pars_fragment:d2,clipping_planes_pars_vertex:p2,clipping_planes_vertex:m2,color_fragment:g2,color_pars_fragment:x2,color_pars_vertex:v2,color_vertex:y2,common:_2,cube_uv_reflection_fragment:M2,defaultnormal_vertex:S2,displacementmap_pars_vertex:b2,displacementmap_vertex:w2,emissivemap_fragment:T2,emissivemap_pars_fragment:E2,colorspace_fragment:A2,colorspace_pars_fragment:C2,envmap_fragment:R2,envmap_common_pars_fragment:P2,envmap_pars_fragment:I2,envmap_pars_vertex:D2,envmap_physical_pars_fragment:G2,envmap_vertex:L2,fog_vertex:U2,fog_pars_vertex:F2,fog_fragment:N2,fog_pars_fragment:O2,gradientmap_pars_fragment:B2,lightmap_pars_fragment:z2,lights_lambert_fragment:k2,lights_lambert_pars_fragment:V2,lights_pars_begin:H2,lights_toon_fragment:W2,lights_toon_pars_fragment:q2,lights_phong_fragment:X2,lights_phong_pars_fragment:Y2,lights_physical_fragment:Z2,lights_physical_pars_fragment:J2,lights_fragment_begin:K2,lights_fragment_maps:$2,lights_fragment_end:j2,logdepthbuf_fragment:Q2,logdepthbuf_pars_fragment:tg,logdepthbuf_pars_vertex:eg,logdepthbuf_vertex:ng,map_fragment:ig,map_pars_fragment:sg,map_particle_fragment:rg,map_particle_pars_fragment:og,metalnessmap_fragment:ag,metalnessmap_pars_fragment:lg,morphinstance_vertex:cg,morphcolor_vertex:hg,morphnormal_vertex:ug,morphtarget_pars_vertex:fg,morphtarget_vertex:dg,normal_fragment_begin:pg,normal_fragment_maps:mg,normal_pars_fragment:gg,normal_pars_vertex:xg,normal_vertex:vg,normalmap_pars_fragment:yg,clearcoat_normal_fragment_begin:_g,clearcoat_normal_fragment_maps:Mg,clearcoat_pars_fragment:Sg,iridescence_pars_fragment:bg,opaque_fragment:wg,packing:Tg,premultiplied_alpha_fragment:Eg,project_vertex:Ag,dithering_fragment:Cg,dithering_pars_fragment:Rg,roughnessmap_fragment:Pg,roughnessmap_pars_fragment:Ig,shadowmap_pars_fragment:Dg,shadowmap_pars_vertex:Lg,shadowmap_vertex:Ug,shadowmask_pars_fragment:Fg,skinbase_vertex:Ng,skinning_pars_vertex:Og,skinning_vertex:Bg,skinnormal_vertex:zg,specularmap_fragment:kg,specularmap_pars_fragment:Vg,tonemapping_fragment:Hg,tonemapping_pars_fragment:Gg,transmission_fragment:Wg,transmission_pars_fragment:qg,uv_pars_fragment:Xg,uv_pars_vertex:Yg,uv_vertex:Zg,worldpos_vertex:Jg,background_vert:Kg,background_frag:$g,backgroundCube_vert:jg,backgroundCube_frag:Qg,cube_vert:tx,cube_frag:ex,depth_vert:nx,depth_frag:ix,distanceRGBA_vert:sx,distanceRGBA_frag:rx,equirect_vert:ox,equirect_frag:ax,linedashed_vert:lx,linedashed_frag:cx,meshbasic_vert:hx,meshbasic_frag:ux,meshlambert_vert:fx,meshlambert_frag:dx,meshmatcap_vert:px,meshmatcap_frag:mx,meshnormal_vert:gx,meshnormal_frag:xx,meshphong_vert:vx,meshphong_frag:yx,meshphysical_vert:_x,meshphysical_frag:Mx,meshtoon_vert:Sx,meshtoon_frag:bx,points_vert:wx,points_frag:Tx,shadow_vert:Ex,shadow_frag:Ax,sprite_vert:Cx,sprite_frag:Rx},gt={common:{diffuse:{value:new Qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new $t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Qt(16777215)},opacity:{value:1},center:{value:new $t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},Li={basic:{uniforms:pn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:pn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Qt(0)}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:pn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Qt(0)},specular:{value:new Qt(1118481)},shininess:{value:30}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:pn([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new Qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:pn([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new Qt(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:pn([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:pn([gt.points,gt.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:pn([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:pn([gt.common,gt.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:pn([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:pn([gt.sprite,gt.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distanceRGBA:{uniforms:pn([gt.common,gt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distanceRGBA_vert,fragmentShader:Kt.distanceRGBA_frag},shadow:{uniforms:pn([gt.lights,gt.fog,{color:{value:new Qt(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};Li.physical={uniforms:pn([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new $t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new $t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Qt(0)},specularColor:{value:new Qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new $t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};var Lc={r:0,b:0,g:0},sr=new Ln,Px=new se;function Ix(i,t,e,n,s,r,o){let a=new Qt(0),l=r===!0?0:1,c,h,f=null,u=0,d=null;function m(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?e:t).get(y)),y}function x(v){let y=!1,w=m(v);w===null?g(a,l):w&&w.isColor&&(g(w,1),y=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(v,y){let w=m(y);w&&(w.isCubeTexture||w.mapping===pa)?(h===void 0&&(h=new fe(new ws(1,1,1),new Fn({name:"BackgroundCubeMaterial",uniforms:ir(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,T,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),sr.copy(y.backgroundRotation),sr.x*=-1,sr.y*=-1,sr.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(sr.y*=-1,sr.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Px.makeRotationFromEuler(sr)),h.material.toneMapped=ne.getTransfer(w.colorSpace)!==ue,(f!==w||u!==w.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=w,u=w.version,d=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new fe(new ua(2,2),new Fn({name:"BackgroundMaterial",uniforms:ir(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ne.getTransfer(w.colorSpace)!==ue,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(f!==w||u!==w.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=w,u=w.version,d=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function g(v,y){v.getRGB(Lc,Uu(i)),n.buffers.color.setClear(Lc.r,Lc.g,Lc.b,y,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),l=y,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,g(a,l)},render:x,addToRenderList:p,dispose:M}}function Dx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(b,A,P,I,z){let V=!1,N=f(I,P,A);r!==N&&(r=N,c(r.object)),V=d(b,I,P,z),V&&m(b,I,P,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,y(b,A,P,I),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function f(b,A,P){let I=P.wireframe===!0,z=n[b.id];z===void 0&&(z={},n[b.id]=z);let V=z[A.id];V===void 0&&(V={},z[A.id]=V);let N=V[I];return N===void 0&&(N=u(l()),V[I]=N),N}function u(b){let A=[],P=[],I=[];for(let z=0;z<e;z++)A[z]=0,P[z]=0,I[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:P,attributeDivisors:I,object:b,attributes:{},index:null}}function d(b,A,P,I){let z=r.attributes,V=A.attributes,N=0,X=P.getAttributes();for(let L in X)if(X[L].location>=0){let k=z[L],J=V[L];if(J===void 0&&(L==="instanceMatrix"&&b.instanceMatrix&&(J=b.instanceMatrix),L==="instanceColor"&&b.instanceColor&&(J=b.instanceColor)),k===void 0||k.attribute!==J||J&&k.data!==J.data)return!0;N++}return r.attributesNum!==N||r.index!==I}function m(b,A,P,I){let z={},V=A.attributes,N=0,X=P.getAttributes();for(let L in X)if(X[L].location>=0){let k=V[L];k===void 0&&(L==="instanceMatrix"&&b.instanceMatrix&&(k=b.instanceMatrix),L==="instanceColor"&&b.instanceColor&&(k=b.instanceColor));let J={};J.attribute=k,k&&k.data&&(J.data=k.data),z[L]=J,N++}r.attributes=z,r.attributesNum=N,r.index=I}function x(){let b=r.newAttributes;for(let A=0,P=b.length;A<P;A++)b[A]=0}function p(b){g(b,0)}function g(b,A){let P=r.newAttributes,I=r.enabledAttributes,z=r.attributeDivisors;P[b]=1,I[b]===0&&(i.enableVertexAttribArray(b),I[b]=1),z[b]!==A&&(i.vertexAttribDivisor(b,A),z[b]=A)}function M(){let b=r.newAttributes,A=r.enabledAttributes;for(let P=0,I=A.length;P<I;P++)A[P]!==b[P]&&(i.disableVertexAttribArray(P),A[P]=0)}function v(b,A,P,I,z,V,N){N===!0?i.vertexAttribIPointer(b,A,P,z,V):i.vertexAttribPointer(b,A,P,I,z,V)}function y(b,A,P,I){x();let z=I.attributes,V=P.getAttributes(),N=A.defaultAttributeValues;for(let X in V){let L=V[X];if(L.location>=0){let H=z[X];if(H===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(H=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(H=b.instanceColor)),H!==void 0){let k=H.normalized,J=H.itemSize,j=t.get(H);if(j===void 0)continue;let rt=j.buffer,Et=j.type,xt=j.bytesPerElement,q=Et===i.INT||Et===i.UNSIGNED_INT||H.gpuType===Ql;if(H.isInterleavedBufferAttribute){let Y=H.data,it=Y.stride,yt=H.offset;if(Y.isInstancedInterleavedBuffer){for(let pt=0;pt<L.locationSize;pt++)g(L.location+pt,Y.meshPerAttribute);b.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let pt=0;pt<L.locationSize;pt++)p(L.location+pt);i.bindBuffer(i.ARRAY_BUFFER,rt);for(let pt=0;pt<L.locationSize;pt++)v(L.location+pt,J/L.locationSize,Et,k,it*xt,(yt+J/L.locationSize*pt)*xt,q)}else{if(H.isInstancedBufferAttribute){for(let Y=0;Y<L.locationSize;Y++)g(L.location+Y,H.meshPerAttribute);b.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let Y=0;Y<L.locationSize;Y++)p(L.location+Y);i.bindBuffer(i.ARRAY_BUFFER,rt);for(let Y=0;Y<L.locationSize;Y++)v(L.location+Y,J/L.locationSize,Et,k,J*xt,J/L.locationSize*Y*xt,q)}}else if(N!==void 0){let k=N[X];if(k!==void 0)switch(k.length){case 2:i.vertexAttrib2fv(L.location,k);break;case 3:i.vertexAttrib3fv(L.location,k);break;case 4:i.vertexAttrib4fv(L.location,k);break;default:i.vertexAttrib1fv(L.location,k)}}}}M()}function w(){S();for(let b in n){let A=n[b];for(let P in A){let I=A[P];for(let z in I)h(I[z].object),delete I[z];delete A[P]}delete n[b]}}function E(b){if(n[b.id]===void 0)return;let A=n[b.id];for(let P in A){let I=A[P];for(let z in I)h(I[z].object),delete I[z];delete A[P]}delete n[b.id]}function T(b){for(let A in n){let P=n[A];if(P[b.id]===void 0)continue;let I=P[b.id];for(let z in I)h(I[z].object),delete I[z];delete P[b.id]}}function S(){_(),o=!0,r!==s&&(r=s,c(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:S,resetDefaultState:_,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:p,disableUnusedAttributes:M}}function Lx(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function a(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let d=0;for(let m=0;m<f;m++)d+=h[m];e.update(d,n,1)}function l(c,h,f,u){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],h[m],u[m]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,f);let m=0;for(let x=0;x<f;x++)m+=h[x]*u[x];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Ux(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==Kn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let S=T===Yr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Di&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==gi&&!S)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=m>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:w,maxSamples:E}}function Fx(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Ci,a=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let m=f.clippingPlanes,x=f.clipIntersection,p=f.clipShadows,g=i.get(f);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let M=r?0:n,v=M*4,y=g.clippingState||null;l.value=y,y=h(m,u,v,d);for(let w=0;w!==v;++w)y[w]=e[w];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,m){let x=f!==null?f.length:0,p=null;if(x!==0){if(p=l.value,m!==!0||p===null){let g=d+x*4,M=u.matrixWorldInverse;a.getNormalMatrix(M),(p===null||p.length<g)&&(p=new Float32Array(g));for(let v=0,y=d;v!==x;++v,y+=4)o.copy(f[v]).applyMatrix4(M,a),o.normal.toArray(p,y),p[y+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function Nx(i){let t=new WeakMap;function e(o,a){return a===Kl?o.mapping=er:a===$l&&(o.mapping=nr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Kl||a===$l)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Al(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var jr=4,wp=[.125,.215,.35,.446,.526,.582],ar=20,zu=new qr,Tp=new Qt,ku=null,Vu=0,Hu=0,Gu=!1,or=(1+Math.sqrt(5))/2,$r=1/or,Ep=[new O(-or,$r,0),new O(or,$r,0),new O(-$r,0,or),new O($r,0,or),new O(0,or,-$r),new O(0,or,$r),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],Ox=new O,Nc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Ox}=r;ku=this._renderer.getRenderTarget(),Vu=this._renderer.getActiveCubeFace(),Hu=this._renderer.getActiveMipmapLevel(),Gu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ku,Vu,Hu),this._renderer.xr.enabled=Gu,t.scissorTest=!1,Uc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===er||t.mapping===nr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ku=this._renderer.getRenderTarget(),Vu=this._renderer.getActiveCubeFace(),Hu=this._renderer.getActiveMipmapLevel(),Gu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:di,minFilter:di,generateMipmaps:!1,type:Yr,format:Kn,colorSpace:Ks,depthBuffer:!1},s=Ap(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ap(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Bx(r)),this._blurMaterial=zx(r,t,e)}return s}_compileMaterial(t){let e=new fe(this._lodPlanes[0],t);this._renderer.compile(e,zu)}_sceneToCubeUV(t,e,n,s,r){let l=new Ge(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,d=f.toneMapping;f.getClearColor(Tp),f.toneMapping=es,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let x=new Jo({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),p=new fe(new ws,x),g=!1,M=t.background;M?M.isColor&&(x.color.copy(M),t.background=null,g=!0):(x.color.copy(Tp),g=!0);for(let v=0;v<6;v++){let y=v%3;y===0?(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[v],r.y,r.z)):y===1?(l.up.set(0,0,c[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[v],r.z)):(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[v]));let w=this._cubeSize;Uc(s,y*w,v>2?w:0,w,w),f.setRenderTarget(s),g&&f.render(p,l),f.render(t,l)}p.geometry.dispose(),p.material.dispose(),f.toneMapping=d,f.autoClear=u,t.background=M}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===er||t.mapping===nr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Cp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new fe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Uc(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,zu)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ep[(s-r-1)%Ep.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new fe(this._lodPlanes[s],c),u=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ar-1),x=r/m,p=isFinite(r)?1+Math.floor(h*x):ar;p>ar&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ar}`);let g=[],M=0;for(let T=0;T<ar;++T){let S=T/x,_=Math.exp(-S*S/2);g.push(_),T===0?M+=_:T<p&&(M+=2*_)}for(let T=0;T<g.length;T++)g[T]=g[T]/M;u.envMap.value=t.texture,u.samples.value=p,u.weights.value=g,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:v}=this;u.dTheta.value=m,u.mipInt.value=v-n;let y=this._sizeLods[s],w=3*y*(s>v-jr?s-v+jr:0),E=4*(this._cubeSize-y);Uc(e,w,E,3*y,2*y),l.setRenderTarget(e),l.render(f,zu)}};function Bx(i){let t=[],e=[],n=[],s=i,r=i-jr+1+wp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-jr?l=wp[o-i+jr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,m=6,x=3,p=2,g=1,M=new Float32Array(x*m*d),v=new Float32Array(p*m*d),y=new Float32Array(g*m*d);for(let E=0;E<d;E++){let T=E%3*2/3-1,S=E>2?0:-1,_=[T,S,0,T+2/3,S,0,T+2/3,S+1,0,T,S,0,T+2/3,S+1,0,T,S+1,0];M.set(_,x*m*E),v.set(u,p*m*E);let b=[E,E,E,E,E,E];y.set(b,g*m*E)}let w=new ze;w.setAttribute("position",new Ue(M,x)),w.setAttribute("uv",new Ue(v,p)),w.setAttribute("faceIndex",new Ue(y,g)),t.push(w),s>jr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ap(i,t,e){let n=new Dn(i,t,e);return n.texture.mapping=pa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Uc(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function zx(i,t,e){let n=new Float32Array(ar),s=new O(0,1,0);return new Fn({name:"SphericalGaussianBlur",defines:{n:ar,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Qu(),fragmentShader:`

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
		`,blending:ts,depthTest:!1,depthWrite:!1})}function Cp(){return new Fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qu(),fragmentShader:`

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
		`,blending:ts,depthTest:!1,depthWrite:!1})}function Rp(){return new Fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ts,depthTest:!1,depthWrite:!1})}function Qu(){return`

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
	`}function kx(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Kl||l===$l,h=l===er||l===nr;if(c||h){let f=t.get(a),u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Nc(i)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Nc(i)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Vx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&zr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Hx(i,t,e,n){let s={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let m in u.attributes)t.remove(u.attributes[m]);u.removeEventListener("dispose",o),delete s[u.id];let d=r.get(u);d&&(t.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(f){let u=f.attributes;for(let d in u)t.update(u[d],i.ARRAY_BUFFER)}function c(f){let u=[],d=f.index,m=f.attributes.position,x=0;if(d!==null){let M=d.array;x=d.version;for(let v=0,y=M.length;v<y;v+=3){let w=M[v+0],E=M[v+1],T=M[v+2];u.push(w,E,E,T,T,w)}}else if(m!==void 0){let M=m.array;x=m.version;for(let v=0,y=M.length/3-1;v<y;v+=3){let w=v+0,E=v+1,T=v+2;u.push(w,E,E,T,T,w)}}else return;let p=new(Lu(u)?Ko:$s)(u,1);p.version=x;let g=r.get(f);g&&t.remove(g),r.set(f,p)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function Gx(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function c(u,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,u*o,m),e.update(d,n,m))}function h(u,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,m);let p=0;for(let g=0;g<m;g++)p+=d[g];e.update(p,n,1)}function f(u,d,m,x){if(m===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<u.length;g++)c(u[g]/o,d[g],x[g]);else{p.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,x,0,m);let g=0;for(let M=0;M<m;M++)g+=d[M]*x[M];e.update(g,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Wx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function qx(i,t,e){let n=new WeakMap,s=new ye;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let _=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",_)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],v=0;d===!0&&(v=1),m===!0&&(v=2),x===!0&&(v=3);let y=a.attributes.position.count*v,w=1;y>t.maxTextureSize&&(w=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let E=new Float32Array(y*w*4*f),T=new Xo(E,y,w,f);T.type=gi,T.needsUpdate=!0;let S=v*4;for(let b=0;b<f;b++){let A=p[b],P=g[b],I=M[b],z=y*w*4*b;for(let V=0;V<A.count;V++){let N=V*S;d===!0&&(s.fromBufferAttribute(A,V),E[z+N+0]=s.x,E[z+N+1]=s.y,E[z+N+2]=s.z,E[z+N+3]=0),m===!0&&(s.fromBufferAttribute(P,V),E[z+N+4]=s.x,E[z+N+5]=s.y,E[z+N+6]=s.z,E[z+N+7]=0),x===!0&&(s.fromBufferAttribute(I,V),E[z+N+8]=s.x,E[z+N+9]=s.y,E[z+N+10]=s.z,E[z+N+11]=I.itemSize===4?s.w:1)}}u={count:f,texture:T,size:new $t(y,w)},n.set(a,u),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Xx(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Zp=new dn,Pp=new ia(1,1),Jp=new Xo,Kp=new Tl,$p=new jo,Ip=[],Dp=[],Lp=new Float32Array(16),Up=new Float32Array(9),Fp=new Float32Array(4);function to(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ip[s];if(r===void 0&&(r=new Float32Array(s),Ip[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Xe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ye(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Bc(i,t){let e=Dp[t];e===void 0&&(e=new Int32Array(t),Dp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Yx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Zx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2fv(this.addr,t),Ye(e,t)}}function Jx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;i.uniform3fv(this.addr,t),Ye(e,t)}}function Kx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4fv(this.addr,t),Ye(e,t)}}function $x(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if(Xe(e,n))return;Fp.set(n),i.uniformMatrix2fv(this.addr,!1,Fp),Ye(e,n)}}function jx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if(Xe(e,n))return;Up.set(n),i.uniformMatrix3fv(this.addr,!1,Up),Ye(e,n)}}function Qx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if(Xe(e,n))return;Lp.set(n),i.uniformMatrix4fv(this.addr,!1,Lp),Ye(e,n)}}function t3(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function e3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2iv(this.addr,t),Ye(e,t)}}function n3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3iv(this.addr,t),Ye(e,t)}}function i3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4iv(this.addr,t),Ye(e,t)}}function s3(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function r3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2uiv(this.addr,t),Ye(e,t)}}function o3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3uiv(this.addr,t),Ye(e,t)}}function a3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4uiv(this.addr,t),Ye(e,t)}}function l3(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Pp.compareFunction=Pu,r=Pp):r=Zp,e.setTexture2D(t||r,s)}function c3(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Kp,s)}function h3(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||$p,s)}function u3(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Jp,s)}function f3(i){switch(i){case 5126:return Yx;case 35664:return Zx;case 35665:return Jx;case 35666:return Kx;case 35674:return $x;case 35675:return jx;case 35676:return Qx;case 5124:case 35670:return t3;case 35667:case 35671:return e3;case 35668:case 35672:return n3;case 35669:case 35673:return i3;case 5125:return s3;case 36294:return r3;case 36295:return o3;case 36296:return a3;case 35678:case 36198:case 36298:case 36306:case 35682:return l3;case 35679:case 36299:case 36307:return c3;case 35680:case 36300:case 36308:case 36293:return h3;case 36289:case 36303:case 36311:case 36292:return u3}}function d3(i,t){i.uniform1fv(this.addr,t)}function p3(i,t){let e=to(t,this.size,2);i.uniform2fv(this.addr,e)}function m3(i,t){let e=to(t,this.size,3);i.uniform3fv(this.addr,e)}function g3(i,t){let e=to(t,this.size,4);i.uniform4fv(this.addr,e)}function x3(i,t){let e=to(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function v3(i,t){let e=to(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function y3(i,t){let e=to(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function _3(i,t){i.uniform1iv(this.addr,t)}function M3(i,t){i.uniform2iv(this.addr,t)}function S3(i,t){i.uniform3iv(this.addr,t)}function b3(i,t){i.uniform4iv(this.addr,t)}function w3(i,t){i.uniform1uiv(this.addr,t)}function T3(i,t){i.uniform2uiv(this.addr,t)}function E3(i,t){i.uniform3uiv(this.addr,t)}function A3(i,t){i.uniform4uiv(this.addr,t)}function C3(i,t,e){let n=this.cache,s=t.length,r=Bc(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Zp,r[o])}function R3(i,t,e){let n=this.cache,s=t.length,r=Bc(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Kp,r[o])}function P3(i,t,e){let n=this.cache,s=t.length,r=Bc(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||$p,r[o])}function I3(i,t,e){let n=this.cache,s=t.length,r=Bc(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Jp,r[o])}function D3(i){switch(i){case 5126:return d3;case 35664:return p3;case 35665:return m3;case 35666:return g3;case 35674:return x3;case 35675:return v3;case 35676:return y3;case 5124:case 35670:return _3;case 35667:case 35671:return M3;case 35668:case 35672:return S3;case 35669:case 35673:return b3;case 5125:return w3;case 36294:return T3;case 36295:return E3;case 36296:return A3;case 35678:case 36198:case 36298:case 36306:case 35682:return C3;case 35679:case 36299:case 36307:return R3;case 35680:case 36300:case 36308:case 36293:return P3;case 36289:case 36303:case 36311:case 36292:return I3}}var qu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=f3(e.type)}},Xu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=D3(e.type)}},Yu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Wu=/(\w+)(\])?(\[|\.)?/g;function Np(i,t){i.seq.push(t),i.map[t.id]=t}function L3(i,t,e){let n=i.name,s=n.length;for(Wu.lastIndex=0;;){let r=Wu.exec(n),o=Wu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Np(e,c===void 0?new qu(a,i,t):new Xu(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Yu(a),Np(e,f)),e=f}}}var Qr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);L3(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Op(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var U3=37297,F3=0;function N3(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Bp=new Yt;function O3(i){ne._getMatrix(Bp,ne.workingColorSpace,i);let t=`mat3( ${Bp.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(i)){case Go:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function zp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+N3(i.getShaderSource(t),a)}else return r}function B3(i,t){let e=O3(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function z3(i,t){let e;switch(t){case Kd:e="Linear";break;case $d:e="Reinhard";break;case jd:e="Cineon";break;case Qd:e="ACESFilmic";break;case ep:e="AgX";break;case np:e="Neutral";break;case tp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Fc=new O;function k3(){ne.getLuminanceCoefficients(Fc);let i=Fc.x.toFixed(4),t=Fc.y.toFixed(4),e=Fc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function V3(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_a).join(`
`)}function H3(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function G3(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function _a(i){return i!==""}function kp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Vp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var W3=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zu(i){return i.replace(W3,X3)}var q3=new Map;function X3(i,t){let e=Kt[t];if(e===void 0){let n=q3.get(t);if(n!==void 0)e=Kt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Zu(e)}var Y3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hp(i){return i.replace(Y3,Z3)}function Z3(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Gp(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function J3(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===xu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Rd?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ii&&(t="SHADOWMAP_TYPE_VSM"),t}function K3(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case er:case nr:t="ENVMAP_TYPE_CUBE";break;case pa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function $3(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case nr:t="ENVMAP_MODE_REFRACTION";break}return t}function j3(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Mu:t="ENVMAP_BLENDING_MULTIPLY";break;case Zd:t="ENVMAP_BLENDING_MIX";break;case Jd:t="ENVMAP_BLENDING_ADD";break}return t}function Q3(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function tv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=J3(e),c=K3(e),h=$3(e),f=j3(e),u=Q3(e),d=V3(e),m=H3(r),x=s.createProgram(),p,g,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(_a).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(_a).join(`
`),g.length>0&&(g+=`
`)):(p=[Gp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_a).join(`
`),g=[Gp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==es?"#define TONE_MAPPING":"",e.toneMapping!==es?Kt.tonemapping_pars_fragment:"",e.toneMapping!==es?z3("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,B3("linearToOutputTexel",e.outputColorSpace),k3(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_a).join(`
`)),o=Zu(o),o=kp(o,e),o=Vp(o,e),a=Zu(a),a=kp(a,e),a=Vp(a,e),o=Hp(o),a=Hp(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",e.glslVersion===Du?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Du?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=M+p+o,y=M+g+a,w=Op(s,s.VERTEX_SHADER,v),E=Op(s,s.FRAGMENT_SHADER,y);s.attachShader(x,w),s.attachShader(x,E),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(A){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(x)||"",I=s.getShaderInfoLog(w)||"",z=s.getShaderInfoLog(E)||"",V=P.trim(),N=I.trim(),X=z.trim(),L=!0,H=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(L=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,w,E);else{let k=zp(s,w,"vertex"),J=zp(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+V+`
`+k+`
`+J)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(N===""||X==="")&&(H=!1);H&&(A.diagnostics={runnable:L,programLog:V,vertexShader:{log:N,prefix:p},fragmentShader:{log:X,prefix:g}})}s.deleteShader(w),s.deleteShader(E),S=new Qr(s,x),_=G3(s,x)}let S;this.getUniforms=function(){return S===void 0&&T(this),S};let _;this.getAttributes=function(){return _===void 0&&T(this),_};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,U3)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=F3++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=E,this}var ev=0,Ju=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ku(t),e.set(t,n)),n}},Ku=class{constructor(t){this.id=ev++,this.code=t,this.usedTimes=0}};function nv(i,t,e,n,s,r,o){let a=new Zo,l=new Ju,c=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return c.add(_),_===0?"uv":`uv${_}`}function p(_,b,A,P,I){let z=P.fog,V=I.geometry,N=_.isMeshStandardMaterial?P.environment:null,X=(_.isMeshStandardMaterial?e:t).get(_.envMap||N),L=X&&X.mapping===pa?X.image.height:null,H=m[_.type];_.precision!==null&&(d=s.getMaxPrecision(_.precision),d!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",d,"instead."));let k=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,J=k!==void 0?k.length:0,j=0;V.morphAttributes.position!==void 0&&(j=1),V.morphAttributes.normal!==void 0&&(j=2),V.morphAttributes.color!==void 0&&(j=3);let rt,Et,xt,q;if(H){let le=Li[H];rt=le.vertexShader,Et=le.fragmentShader}else rt=_.vertexShader,Et=_.fragmentShader,l.update(_),xt=l.getVertexShaderID(_),q=l.getFragmentShaderID(_);let Y=i.getRenderTarget(),it=i.state.buffers.depth.getReversed(),yt=I.isInstancedMesh===!0,pt=I.isBatchedMesh===!0,Ot=!!_.map,me=!!_.matcap,F=!!X,be=!!_.aoMap,Xt=!!_.lightMap,Ht=!!_.bumpMap,Pt=!!_.normalMap,we=!!_.displacementMap,It=!!_.emissiveMap,Jt=!!_.metalnessMap,$e=!!_.roughnessMap,Fe=_.anisotropy>0,D=_.clearcoat>0,C=_.dispersion>0,Z=_.iridescence>0,tt=_.sheen>0,st=_.transmission>0,Q=Fe&&!!_.anisotropyMap,Ft=D&&!!_.clearcoatMap,ft=D&&!!_.clearcoatNormalMap,Dt=D&&!!_.clearcoatRoughnessMap,Lt=Z&&!!_.iridescenceMap,ht=Z&&!!_.iridescenceThicknessMap,Mt=tt&&!!_.sheenColorMap,Vt=tt&&!!_.sheenRoughnessMap,Ut=!!_.specularMap,vt=!!_.specularColorMap,Zt=!!_.specularIntensityMap,B=st&&!!_.transmissionMap,ut=st&&!!_.thicknessMap,dt=!!_.gradientMap,At=!!_.alphaMap,at=_.alphaTest>0,et=!!_.alphaHash,Rt=!!_.extensions,qt=es;_.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(qt=i.toneMapping);let ve={shaderID:H,shaderType:_.type,shaderName:_.name,vertexShader:rt,fragmentShader:Et,defines:_.defines,customVertexShaderID:xt,customFragmentShaderID:q,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:d,batching:pt,batchingColor:pt&&I._colorsTexture!==null,instancing:yt,instancingColor:yt&&I.instanceColor!==null,instancingMorph:yt&&I.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:Y===null?i.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Ks,alphaToCoverage:!!_.alphaToCoverage,map:Ot,matcap:me,envMap:F,envMapMode:F&&X.mapping,envMapCubeUVHeight:L,aoMap:be,lightMap:Xt,bumpMap:Ht,normalMap:Pt,displacementMap:u&&we,emissiveMap:It,normalMapObjectSpace:Pt&&_.normalMapType===ap,normalMapTangentSpace:Pt&&_.normalMapType===op,metalnessMap:Jt,roughnessMap:$e,anisotropy:Fe,anisotropyMap:Q,clearcoat:D,clearcoatMap:Ft,clearcoatNormalMap:ft,clearcoatRoughnessMap:Dt,dispersion:C,iridescence:Z,iridescenceMap:Lt,iridescenceThicknessMap:ht,sheen:tt,sheenColorMap:Mt,sheenRoughnessMap:Vt,specularMap:Ut,specularColorMap:vt,specularIntensityMap:Zt,transmission:st,transmissionMap:B,thicknessMap:ut,gradientMap:dt,opaque:_.transparent===!1&&_.blending===Zs&&_.alphaToCoverage===!1,alphaMap:At,alphaTest:at,alphaHash:et,combine:_.combine,mapUv:Ot&&x(_.map.channel),aoMapUv:be&&x(_.aoMap.channel),lightMapUv:Xt&&x(_.lightMap.channel),bumpMapUv:Ht&&x(_.bumpMap.channel),normalMapUv:Pt&&x(_.normalMap.channel),displacementMapUv:we&&x(_.displacementMap.channel),emissiveMapUv:It&&x(_.emissiveMap.channel),metalnessMapUv:Jt&&x(_.metalnessMap.channel),roughnessMapUv:$e&&x(_.roughnessMap.channel),anisotropyMapUv:Q&&x(_.anisotropyMap.channel),clearcoatMapUv:Ft&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:ft&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Dt&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Lt&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:Vt&&x(_.sheenRoughnessMap.channel),specularMapUv:Ut&&x(_.specularMap.channel),specularColorMapUv:vt&&x(_.specularColorMap.channel),specularIntensityMapUv:Zt&&x(_.specularIntensityMap.channel),transmissionMapUv:B&&x(_.transmissionMap.channel),thicknessMapUv:ut&&x(_.thicknessMap.channel),alphaMapUv:At&&x(_.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Pt||Fe),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!V.attributes.uv&&(Ot||At),fog:!!z,useFog:_.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:it,skinning:I.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:j,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:qt,decodeVideoTexture:Ot&&_.map.isVideoTexture===!0&&ne.getTransfer(_.map.colorSpace)===ue,decodeVideoTextureEmissive:It&&_.emissiveMap.isVideoTexture===!0&&ne.getTransfer(_.emissiveMap.colorSpace)===ue,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===qe,flipSided:_.side===cn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Rt&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Rt&&_.extensions.multiDraw===!0||pt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ve.vertexUv1s=c.has(1),ve.vertexUv2s=c.has(2),ve.vertexUv3s=c.has(3),c.clear(),ve}function g(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let A in _.defines)b.push(A),b.push(_.defines[A]);return _.isRawShaderMaterial===!1&&(M(b,_),v(b,_),b.push(i.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function M(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapCubeUVHeight),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.morphAttributeCount),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function v(_,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),_.push(a.mask)}function y(_){let b=m[_.type],A;if(b){let P=Li[b];A=vp.clone(P.uniforms)}else A=_.uniforms;return A}function w(_,b){let A;for(let P=0,I=h.length;P<I;P++){let z=h[P];if(z.cacheKey===b){A=z,++A.usedTimes;break}}return A===void 0&&(A=new tv(i,b,_,r),h.push(A)),A}function E(_){if(--_.usedTimes===0){let b=h.indexOf(_);h[b]=h[h.length-1],h.pop(),_.destroy()}}function T(_){l.remove(_)}function S(){l.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:y,acquireProgram:w,releaseProgram:E,releaseShaderCache:T,programs:h,dispose:S}}function iv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function sv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Wp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function qp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,u,d,m,x,p){let g=i[t];return g===void 0?(g={id:f.id,object:f,geometry:u,material:d,groupOrder:m,renderOrder:f.renderOrder,z:x,group:p},i[t]=g):(g.id=f.id,g.object=f,g.geometry=u,g.material=d,g.groupOrder=m,g.renderOrder=f.renderOrder,g.z=x,g.group=p),t++,g}function a(f,u,d,m,x,p){let g=o(f,u,d,m,x,p);d.transmission>0?n.push(g):d.transparent===!0?s.push(g):e.push(g)}function l(f,u,d,m,x,p){let g=o(f,u,d,m,x,p);d.transmission>0?n.unshift(g):d.transparent===!0?s.unshift(g):e.unshift(g)}function c(f,u){e.length>1&&e.sort(f||sv),n.length>1&&n.sort(u||Wp),s.length>1&&s.sort(u||Wp)}function h(){for(let f=t,u=i.length;f<u;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function rv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new qp,i.set(n,[o])):s>=r.length?(o=new qp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function ov(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new Qt};break;case"SpotLight":e={position:new O,direction:new O,color:new Qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Qt,groundColor:new Qt};break;case"RectAreaLight":e={color:new Qt,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function av(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var lv=0;function cv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function hv(i){let t=new ov,e=av(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);let s=new O,r=new se,o=new se;function a(c){let h=0,f=0,u=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let d=0,m=0,x=0,p=0,g=0,M=0,v=0,y=0,w=0,E=0,T=0;c.sort(cv);for(let _=0,b=c.length;_<b;_++){let A=c[_],P=A.color,I=A.intensity,z=A.distance,V=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=P.r*I,f+=P.g*I,u+=P.b*I;else if(A.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(A.sh.coefficients[N],I);T++}else if(A.isDirectionalLight){let N=t.get(A);if(N.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let X=A.shadow,L=e.get(A);L.shadowIntensity=X.intensity,L.shadowBias=X.bias,L.shadowNormalBias=X.normalBias,L.shadowRadius=X.radius,L.shadowMapSize=X.mapSize,n.directionalShadow[d]=L,n.directionalShadowMap[d]=V,n.directionalShadowMatrix[d]=A.shadow.matrix,M++}n.directional[d]=N,d++}else if(A.isSpotLight){let N=t.get(A);N.position.setFromMatrixPosition(A.matrixWorld),N.color.copy(P).multiplyScalar(I),N.distance=z,N.coneCos=Math.cos(A.angle),N.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),N.decay=A.decay,n.spot[x]=N;let X=A.shadow;if(A.map&&(n.spotLightMap[w]=A.map,w++,X.updateMatrices(A),A.castShadow&&E++),n.spotLightMatrix[x]=X.matrix,A.castShadow){let L=e.get(A);L.shadowIntensity=X.intensity,L.shadowBias=X.bias,L.shadowNormalBias=X.normalBias,L.shadowRadius=X.radius,L.shadowMapSize=X.mapSize,n.spotShadow[x]=L,n.spotShadowMap[x]=V,y++}x++}else if(A.isRectAreaLight){let N=t.get(A);N.color.copy(P).multiplyScalar(I),N.halfWidth.set(A.width*.5,0,0),N.halfHeight.set(0,A.height*.5,0),n.rectArea[p]=N,p++}else if(A.isPointLight){let N=t.get(A);if(N.color.copy(A.color).multiplyScalar(A.intensity),N.distance=A.distance,N.decay=A.decay,A.castShadow){let X=A.shadow,L=e.get(A);L.shadowIntensity=X.intensity,L.shadowBias=X.bias,L.shadowNormalBias=X.normalBias,L.shadowRadius=X.radius,L.shadowMapSize=X.mapSize,L.shadowCameraNear=X.camera.near,L.shadowCameraFar=X.camera.far,n.pointShadow[m]=L,n.pointShadowMap[m]=V,n.pointShadowMatrix[m]=A.shadow.matrix,v++}n.point[m]=N,m++}else if(A.isHemisphereLight){let N=t.get(A);N.skyColor.copy(A.color).multiplyScalar(I),N.groundColor.copy(A.groundColor).multiplyScalar(I),n.hemi[g]=N,g++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=gt.LTC_FLOAT_1,n.rectAreaLTC2=gt.LTC_FLOAT_2):(n.rectAreaLTC1=gt.LTC_HALF_1,n.rectAreaLTC2=gt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let S=n.hash;(S.directionalLength!==d||S.pointLength!==m||S.spotLength!==x||S.rectAreaLength!==p||S.hemiLength!==g||S.numDirectionalShadows!==M||S.numPointShadows!==v||S.numSpotShadows!==y||S.numSpotMaps!==w||S.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=p,n.point.length=m,n.hemi.length=g,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=y+w-E,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=T,S.directionalLength=d,S.pointLength=m,S.spotLength=x,S.rectAreaLength=p,S.hemiLength=g,S.numDirectionalShadows=M,S.numPointShadows=v,S.numSpotShadows=y,S.numSpotMaps=w,S.numLightProbes=T,n.version=lv++)}function l(c,h){let f=0,u=0,d=0,m=0,x=0,p=h.matrixWorldInverse;for(let g=0,M=c.length;g<M;g++){let v=c[g];if(v.isDirectionalLight){let y=n.directional[f];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),f++}else if(v.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),d++}else if(v.isRectAreaLight){let y=n.rectArea[m];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(p),o.identity(),r.copy(v.matrixWorld),r.premultiply(p),o.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(v.isPointLight){let y=n.point[u];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(p),u++}else if(v.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(p),x++}}}return{setup:a,setupView:l,state:n}}function Xp(i){let t=new hv(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function uv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Xp(i),t.set(s,[a])):r>=o.length?(a=new Xp(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var fv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dv=`uniform sampler2D shadow_pass;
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
}`;function pv(i,t,e){let n=new js,s=new $t,r=new $t,o=new ye,a=new Il({depthPacking:rp}),l=new Dl,c={},h=e.maxTextureSize,f={[ji]:cn,[cn]:ji,[qe]:qe},u=new Fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $t},radius:{value:4}},vertexShader:fv,fragmentShader:dv}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new ze;m.setAttribute("position",new Ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new fe(m,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xu;let g=this.type;this.render=function(E,T,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;let _=i.getRenderTarget(),b=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),P=i.state;P.setBlending(ts),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let I=g!==Ii&&this.type===Ii,z=g===Ii&&this.type!==Ii;for(let V=0,N=E.length;V<N;V++){let X=E[V],L=X.shadow;if(L===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let H=L.getFrameExtents();if(s.multiply(H),r.copy(L.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/H.x),s.x=r.x*H.x,L.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/H.y),s.y=r.y*H.y,L.mapSize.y=r.y)),L.map===null||I===!0||z===!0){let J=this.type!==Ii?{minFilter:an,magFilter:an}:{};L.map!==null&&L.map.dispose(),L.map=new Dn(s.x,s.y,J),L.map.texture.name=X.name+".shadowMap",L.camera.updateProjectionMatrix()}i.setRenderTarget(L.map),i.clear();let k=L.getViewportCount();for(let J=0;J<k;J++){let j=L.getViewport(J);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),P.viewport(o),L.updateMatrices(X,J),n=L.getFrustum(),y(T,S,L.camera,X,this.type)}L.isPointLightShadow!==!0&&this.type===Ii&&M(L,S),L.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(_,b,A)};function M(E,T){let S=t.update(x);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Dn(s.x,s.y)),u.uniforms.shadow_pass.value=E.map.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(T,null,S,u,x,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(T,null,S,d,x,null)}function v(E,T,S,_){let b=null,A=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(A!==void 0)b=A;else if(b=S.isPointLight===!0?l:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let P=b.uuid,I=T.uuid,z=c[P];z===void 0&&(z={},c[P]=z);let V=z[I];V===void 0&&(V=b.clone(),z[I]=V,T.addEventListener("dispose",w)),b=V}if(b.visible=T.visible,b.wireframe=T.wireframe,_===Ii?b.side=T.shadowSide!==null?T.shadowSide:T.side:b.side=T.shadowSide!==null?T.shadowSide:f[T.side],b.alphaMap=T.alphaMap,b.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,b.map=T.map,b.clipShadows=T.clipShadows,b.clippingPlanes=T.clippingPlanes,b.clipIntersection=T.clipIntersection,b.displacementMap=T.displacementMap,b.displacementScale=T.displacementScale,b.displacementBias=T.displacementBias,b.wireframeLinewidth=T.wireframeLinewidth,b.linewidth=T.linewidth,S.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let P=i.properties.get(b);P.light=S}return b}function y(E,T,S,_,b){if(E.visible===!1)return;if(E.layers.test(T.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&b===Ii)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);let I=t.update(E),z=E.material;if(Array.isArray(z)){let V=I.groups;for(let N=0,X=V.length;N<X;N++){let L=V[N],H=z[L.materialIndex];if(H&&H.visible){let k=v(E,H,_,b);E.onBeforeShadow(i,E,T,S,I,k,L),i.renderBufferDirect(S,null,I,k,E,L),E.onAfterShadow(i,E,T,S,I,k,L)}}}else if(z.visible){let V=v(E,z,_,b);E.onBeforeShadow(i,E,T,S,I,V,null),i.renderBufferDirect(S,null,I,V,E,null),E.onAfterShadow(i,E,T,S,I,V,null)}}let P=E.children;for(let I=0,z=P.length;I<z;I++)y(P[I],T,S,_,b)}function w(E){E.target.removeEventListener("dispose",w);for(let S in c){let _=c[S],b=E.target.uuid;b in _&&(_[b].dispose(),delete _[b])}}}var mv={[Gl]:Wl,[ql]:Zl,[Xl]:Jl,[Js]:Yl,[Wl]:Gl,[Zl]:ql,[Jl]:Xl,[Yl]:Js};function gv(i,t){function e(){let B=!1,ut=new ye,dt=null,At=new ye(0,0,0,0);return{setMask:function(at){dt!==at&&!B&&(i.colorMask(at,at,at,at),dt=at)},setLocked:function(at){B=at},setClear:function(at,et,Rt,qt,ve){ve===!0&&(at*=qt,et*=qt,Rt*=qt),ut.set(at,et,Rt,qt),At.equals(ut)===!1&&(i.clearColor(at,et,Rt,qt),At.copy(ut))},reset:function(){B=!1,dt=null,At.set(-1,0,0,0)}}}function n(){let B=!1,ut=!1,dt=null,At=null,at=null;return{setReversed:function(et){if(ut!==et){let Rt=t.get("EXT_clip_control");et?Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.ZERO_TO_ONE_EXT):Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.NEGATIVE_ONE_TO_ONE_EXT),ut=et;let qt=at;at=null,this.setClear(qt)}},getReversed:function(){return ut},setTest:function(et){et?Y(i.DEPTH_TEST):it(i.DEPTH_TEST)},setMask:function(et){dt!==et&&!B&&(i.depthMask(et),dt=et)},setFunc:function(et){if(ut&&(et=mv[et]),At!==et){switch(et){case Gl:i.depthFunc(i.NEVER);break;case Wl:i.depthFunc(i.ALWAYS);break;case ql:i.depthFunc(i.LESS);break;case Js:i.depthFunc(i.LEQUAL);break;case Xl:i.depthFunc(i.EQUAL);break;case Yl:i.depthFunc(i.GEQUAL);break;case Zl:i.depthFunc(i.GREATER);break;case Jl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}At=et}},setLocked:function(et){B=et},setClear:function(et){at!==et&&(ut&&(et=1-et),i.clearDepth(et),at=et)},reset:function(){B=!1,dt=null,At=null,at=null,ut=!1}}}function s(){let B=!1,ut=null,dt=null,At=null,at=null,et=null,Rt=null,qt=null,ve=null;return{setTest:function(le){B||(le?Y(i.STENCIL_TEST):it(i.STENCIL_TEST))},setMask:function(le){ut!==le&&!B&&(i.stencilMask(le),ut=le)},setFunc:function(le,qi,Ai){(dt!==le||At!==qi||at!==Ai)&&(i.stencilFunc(le,qi,Ai),dt=le,At=qi,at=Ai)},setOp:function(le,qi,Ai){(et!==le||Rt!==qi||qt!==Ai)&&(i.stencilOp(le,qi,Ai),et=le,Rt=qi,qt=Ai)},setLocked:function(le){B=le},setClear:function(le){ve!==le&&(i.clearStencil(le),ve=le)},reset:function(){B=!1,ut=null,dt=null,At=null,at=null,et=null,Rt=null,qt=null,ve=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},f={},u=new WeakMap,d=[],m=null,x=!1,p=null,g=null,M=null,v=null,y=null,w=null,E=null,T=new Qt(0,0,0),S=0,_=!1,b=null,A=null,P=null,I=null,z=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,X=0,L=i.getParameter(i.VERSION);L.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(L)[1]),N=X>=1):L.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),N=X>=2);let H=null,k={},J=i.getParameter(i.SCISSOR_BOX),j=i.getParameter(i.VIEWPORT),rt=new ye().fromArray(J),Et=new ye().fromArray(j);function xt(B,ut,dt,At){let at=new Uint8Array(4),et=i.createTexture();i.bindTexture(B,et),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Rt=0;Rt<dt;Rt++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(ut,0,i.RGBA,1,1,At,0,i.RGBA,i.UNSIGNED_BYTE,at):i.texImage2D(ut+Rt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,at);return et}let q={};q[i.TEXTURE_2D]=xt(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=xt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=xt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=xt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Y(i.DEPTH_TEST),o.setFunc(Js),Ht(!1),Pt(gu),Y(i.CULL_FACE),be(ts);function Y(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function it(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function yt(B,ut){return f[B]!==ut?(i.bindFramebuffer(B,ut),f[B]=ut,B===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ut),B===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ut),!0):!1}function pt(B,ut){let dt=d,At=!1;if(B){dt=u.get(ut),dt===void 0&&(dt=[],u.set(ut,dt));let at=B.textures;if(dt.length!==at.length||dt[0]!==i.COLOR_ATTACHMENT0){for(let et=0,Rt=at.length;et<Rt;et++)dt[et]=i.COLOR_ATTACHMENT0+et;dt.length=at.length,At=!0}}else dt[0]!==i.BACK&&(dt[0]=i.BACK,At=!0);At&&i.drawBuffers(dt)}function Ot(B){return m!==B?(i.useProgram(B),m=B,!0):!1}let me={[Ss]:i.FUNC_ADD,[Id]:i.FUNC_SUBTRACT,[Dd]:i.FUNC_REVERSE_SUBTRACT};me[Ld]=i.MIN,me[Ud]=i.MAX;let F={[Fd]:i.ZERO,[Nd]:i.ONE,[Od]:i.SRC_COLOR,[xl]:i.SRC_ALPHA,[Gd]:i.SRC_ALPHA_SATURATE,[Vd]:i.DST_COLOR,[zd]:i.DST_ALPHA,[Bd]:i.ONE_MINUS_SRC_COLOR,[vl]:i.ONE_MINUS_SRC_ALPHA,[Hd]:i.ONE_MINUS_DST_COLOR,[kd]:i.ONE_MINUS_DST_ALPHA,[Wd]:i.CONSTANT_COLOR,[qd]:i.ONE_MINUS_CONSTANT_COLOR,[Xd]:i.CONSTANT_ALPHA,[Yd]:i.ONE_MINUS_CONSTANT_ALPHA};function be(B,ut,dt,At,at,et,Rt,qt,ve,le){if(B===ts){x===!0&&(it(i.BLEND),x=!1);return}if(x===!1&&(Y(i.BLEND),x=!0),B!==Pd){if(B!==p||le!==_){if((g!==Ss||y!==Ss)&&(i.blendEquation(i.FUNC_ADD),g=Ss,y=Ss),le)switch(B){case Zs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vu:i.blendFunc(i.ONE,i.ONE);break;case yu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case _u:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Zs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case yu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _u:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}M=null,v=null,w=null,E=null,T.set(0,0,0),S=0,p=B,_=le}return}at=at||ut,et=et||dt,Rt=Rt||At,(ut!==g||at!==y)&&(i.blendEquationSeparate(me[ut],me[at]),g=ut,y=at),(dt!==M||At!==v||et!==w||Rt!==E)&&(i.blendFuncSeparate(F[dt],F[At],F[et],F[Rt]),M=dt,v=At,w=et,E=Rt),(qt.equals(T)===!1||ve!==S)&&(i.blendColor(qt.r,qt.g,qt.b,ve),T.copy(qt),S=ve),p=B,_=!1}function Xt(B,ut){B.side===qe?it(i.CULL_FACE):Y(i.CULL_FACE);let dt=B.side===cn;ut&&(dt=!dt),Ht(dt),B.blending===Zs&&B.transparent===!1?be(ts):be(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let At=B.stencilWrite;a.setTest(At),At&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),It(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?Y(i.SAMPLE_ALPHA_TO_COVERAGE):it(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ht(B){b!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),b=B)}function Pt(B){B!==Ad?(Y(i.CULL_FACE),B!==A&&(B===gu?i.cullFace(i.BACK):B===Cd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):it(i.CULL_FACE),A=B}function we(B){B!==P&&(N&&i.lineWidth(B),P=B)}function It(B,ut,dt){B?(Y(i.POLYGON_OFFSET_FILL),(I!==ut||z!==dt)&&(i.polygonOffset(ut,dt),I=ut,z=dt)):it(i.POLYGON_OFFSET_FILL)}function Jt(B){B?Y(i.SCISSOR_TEST):it(i.SCISSOR_TEST)}function $e(B){B===void 0&&(B=i.TEXTURE0+V-1),H!==B&&(i.activeTexture(B),H=B)}function Fe(B,ut,dt){dt===void 0&&(H===null?dt=i.TEXTURE0+V-1:dt=H);let At=k[dt];At===void 0&&(At={type:void 0,texture:void 0},k[dt]=At),(At.type!==B||At.texture!==ut)&&(H!==dt&&(i.activeTexture(dt),H=dt),i.bindTexture(B,ut||q[B]),At.type=B,At.texture=ut)}function D(){let B=k[H];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function C(){try{i.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Z(){try{i.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function tt(){try{i.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function st(){try{i.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Q(){try{i.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ft(){try{i.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ft(){try{i.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Dt(){try{i.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Lt(){try{i.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ht(){try{i.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Mt(B){rt.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),rt.copy(B))}function Vt(B){Et.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),Et.copy(B))}function Ut(B,ut){let dt=c.get(ut);dt===void 0&&(dt=new WeakMap,c.set(ut,dt));let At=dt.get(B);At===void 0&&(At=i.getUniformBlockIndex(ut,B.name),dt.set(B,At))}function vt(B,ut){let At=c.get(ut).get(B);l.get(ut)!==At&&(i.uniformBlockBinding(ut,At,B.__bindingPointIndex),l.set(ut,At))}function Zt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},H=null,k={},f={},u=new WeakMap,d=[],m=null,x=!1,p=null,g=null,M=null,v=null,y=null,w=null,E=null,T=new Qt(0,0,0),S=0,_=!1,b=null,A=null,P=null,I=null,z=null,rt.set(0,0,i.canvas.width,i.canvas.height),Et.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Y,disable:it,bindFramebuffer:yt,drawBuffers:pt,useProgram:Ot,setBlending:be,setMaterial:Xt,setFlipSided:Ht,setCullFace:Pt,setLineWidth:we,setPolygonOffset:It,setScissorTest:Jt,activeTexture:$e,bindTexture:Fe,unbindTexture:D,compressedTexImage2D:C,compressedTexImage3D:Z,texImage2D:Lt,texImage3D:ht,updateUBOMapping:Ut,uniformBlockBinding:vt,texStorage2D:ft,texStorage3D:Dt,texSubImage2D:tt,texSubImage3D:st,compressedTexSubImage2D:Q,compressedTexSubImage3D:Ft,scissor:Mt,viewport:Vt,reset:Zt}}function xv(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new $t,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,C){return d?new OffscreenCanvas(D,C):qo("canvas")}function x(D,C,Z){let tt=1,st=Fe(D);if((st.width>Z||st.height>Z)&&(tt=Z/Math.max(st.width,st.height)),tt<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let Q=Math.floor(tt*st.width),Ft=Math.floor(tt*st.height);f===void 0&&(f=m(Q,Ft));let ft=C?m(Q,Ft):f;return ft.width=Q,ft.height=Ft,ft.getContext("2d").drawImage(D,0,0,Q,Ft),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+Q+"x"+Ft+")."),ft}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),D;return D}function p(D){return D.generateMipmaps}function g(D){i.generateMipmap(D)}function M(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(D,C,Z,tt,st=!1){if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Q=C;if(C===i.RED&&(Z===i.FLOAT&&(Q=i.R32F),Z===i.HALF_FLOAT&&(Q=i.R16F),Z===i.UNSIGNED_BYTE&&(Q=i.R8)),C===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(Q=i.R8UI),Z===i.UNSIGNED_SHORT&&(Q=i.R16UI),Z===i.UNSIGNED_INT&&(Q=i.R32UI),Z===i.BYTE&&(Q=i.R8I),Z===i.SHORT&&(Q=i.R16I),Z===i.INT&&(Q=i.R32I)),C===i.RG&&(Z===i.FLOAT&&(Q=i.RG32F),Z===i.HALF_FLOAT&&(Q=i.RG16F),Z===i.UNSIGNED_BYTE&&(Q=i.RG8)),C===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(Q=i.RG8UI),Z===i.UNSIGNED_SHORT&&(Q=i.RG16UI),Z===i.UNSIGNED_INT&&(Q=i.RG32UI),Z===i.BYTE&&(Q=i.RG8I),Z===i.SHORT&&(Q=i.RG16I),Z===i.INT&&(Q=i.RG32I)),C===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),Z===i.UNSIGNED_INT&&(Q=i.RGB32UI),Z===i.BYTE&&(Q=i.RGB8I),Z===i.SHORT&&(Q=i.RGB16I),Z===i.INT&&(Q=i.RGB32I)),C===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),Z===i.UNSIGNED_INT&&(Q=i.RGBA32UI),Z===i.BYTE&&(Q=i.RGBA8I),Z===i.SHORT&&(Q=i.RGBA16I),Z===i.INT&&(Q=i.RGBA32I)),C===i.RGB&&(Z===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),C===i.RGBA){let Ft=st?Go:ne.getTransfer(tt);Z===i.FLOAT&&(Q=i.RGBA32F),Z===i.HALF_FLOAT&&(Q=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(Q=Ft===ue?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function y(D,C){let Z;return D?C===null||C===Cs||C===Zr?Z=i.DEPTH24_STENCIL8:C===gi?Z=i.DEPTH32F_STENCIL8:C===Xr&&(Z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Cs||C===Zr?Z=i.DEPTH_COMPONENT24:C===gi?Z=i.DEPTH_COMPONENT32F:C===Xr&&(Z=i.DEPTH_COMPONENT16),Z}function w(D,C){return p(D)===!0||D.isFramebufferTexture&&D.minFilter!==an&&D.minFilter!==di?Math.log2(Math.max(C.width,C.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?C.mipmaps.length:1}function E(D){let C=D.target;C.removeEventListener("dispose",E),S(C),C.isVideoTexture&&h.delete(C)}function T(D){let C=D.target;C.removeEventListener("dispose",T),b(C)}function S(D){let C=n.get(D);if(C.__webglInit===void 0)return;let Z=D.source,tt=u.get(Z);if(tt){let st=tt[C.__cacheKey];st.usedTimes--,st.usedTimes===0&&_(D),Object.keys(tt).length===0&&u.delete(Z)}n.remove(D)}function _(D){let C=n.get(D);i.deleteTexture(C.__webglTexture);let Z=D.source,tt=u.get(Z);delete tt[C.__cacheKey],o.memory.textures--}function b(D){let C=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(C.__webglFramebuffer[tt]))for(let st=0;st<C.__webglFramebuffer[tt].length;st++)i.deleteFramebuffer(C.__webglFramebuffer[tt][st]);else i.deleteFramebuffer(C.__webglFramebuffer[tt]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[tt])}else{if(Array.isArray(C.__webglFramebuffer))for(let tt=0;tt<C.__webglFramebuffer.length;tt++)i.deleteFramebuffer(C.__webglFramebuffer[tt]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let tt=0;tt<C.__webglColorRenderbuffer.length;tt++)C.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[tt]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let Z=D.textures;for(let tt=0,st=Z.length;tt<st;tt++){let Q=n.get(Z[tt]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),o.memory.textures--),n.remove(Z[tt])}n.remove(D)}let A=0;function P(){A=0}function I(){let D=A;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),A+=1,D}function z(D){let C=[];return C.push(D.wrapS),C.push(D.wrapT),C.push(D.wrapR||0),C.push(D.magFilter),C.push(D.minFilter),C.push(D.anisotropy),C.push(D.internalFormat),C.push(D.format),C.push(D.type),C.push(D.generateMipmaps),C.push(D.premultiplyAlpha),C.push(D.flipY),C.push(D.unpackAlignment),C.push(D.colorSpace),C.join()}function V(D,C){let Z=n.get(D);if(D.isVideoTexture&&Jt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&Z.__version!==D.version){let tt=D.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(Z,D,C);return}}else D.isExternalTexture&&(Z.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+C)}function N(D,C){let Z=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Z.__version!==D.version){q(Z,D,C);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+C)}function X(D,C){let Z=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Z.__version!==D.version){q(Z,D,C);return}e.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+C)}function L(D,C){let Z=n.get(D);if(D.version>0&&Z.__version!==D.version){Y(Z,D,C);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+C)}let H={[Or]:i.REPEAT,[ui]:i.CLAMP_TO_EDGE,[yl]:i.MIRRORED_REPEAT},k={[an]:i.NEAREST,[ip]:i.NEAREST_MIPMAP_NEAREST,[ma]:i.NEAREST_MIPMAP_LINEAR,[di]:i.LINEAR,[jl]:i.LINEAR_MIPMAP_NEAREST,[As]:i.LINEAR_MIPMAP_LINEAR},J={[lp]:i.NEVER,[pp]:i.ALWAYS,[cp]:i.LESS,[Pu]:i.LEQUAL,[hp]:i.EQUAL,[dp]:i.GEQUAL,[up]:i.GREATER,[fp]:i.NOTEQUAL};function j(D,C){if(C.type===gi&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===di||C.magFilter===jl||C.magFilter===ma||C.magFilter===As||C.minFilter===di||C.minFilter===jl||C.minFilter===ma||C.minFilter===As)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,H[C.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,H[C.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,H[C.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,k[C.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,k[C.minFilter]),C.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,J[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===an||C.minFilter!==ma&&C.minFilter!==As||C.type===gi&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let Z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function rt(D,C){let Z=!1;D.__webglInit===void 0&&(D.__webglInit=!0,C.addEventListener("dispose",E));let tt=C.source,st=u.get(tt);st===void 0&&(st={},u.set(tt,st));let Q=z(C);if(Q!==D.__cacheKey){st[Q]===void 0&&(st[Q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),st[Q].usedTimes++;let Ft=st[D.__cacheKey];Ft!==void 0&&(st[D.__cacheKey].usedTimes--,Ft.usedTimes===0&&_(C)),D.__cacheKey=Q,D.__webglTexture=st[Q].texture}return Z}function Et(D,C,Z){return Math.floor(Math.floor(D/Z)/C)}function xt(D,C,Z,tt){let Q=D.updateRanges;if(Q.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,Z,tt,C.data);else{Q.sort((ht,Mt)=>ht.start-Mt.start);let Ft=0;for(let ht=1;ht<Q.length;ht++){let Mt=Q[Ft],Vt=Q[ht],Ut=Mt.start+Mt.count,vt=Et(Vt.start,C.width,4),Zt=Et(Mt.start,C.width,4);Vt.start<=Ut+1&&vt===Zt&&Et(Vt.start+Vt.count-1,C.width,4)===vt?Mt.count=Math.max(Mt.count,Vt.start+Vt.count-Mt.start):(++Ft,Q[Ft]=Vt)}Q.length=Ft+1;let ft=i.getParameter(i.UNPACK_ROW_LENGTH),Dt=i.getParameter(i.UNPACK_SKIP_PIXELS),Lt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let ht=0,Mt=Q.length;ht<Mt;ht++){let Vt=Q[ht],Ut=Math.floor(Vt.start/4),vt=Math.ceil(Vt.count/4),Zt=Ut%C.width,B=Math.floor(Ut/C.width),ut=vt,dt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Zt),i.pixelStorei(i.UNPACK_SKIP_ROWS,B),e.texSubImage2D(i.TEXTURE_2D,0,Zt,B,ut,dt,Z,tt,C.data)}D.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ft),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Dt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Lt)}}function q(D,C,Z){let tt=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(tt=i.TEXTURE_3D);let st=rt(D,C),Q=C.source;e.bindTexture(tt,D.__webglTexture,i.TEXTURE0+Z);let Ft=n.get(Q);if(Q.version!==Ft.__version||st===!0){e.activeTexture(i.TEXTURE0+Z);let ft=ne.getPrimaries(ne.workingColorSpace),Dt=C.colorSpace===ns?null:ne.getPrimaries(C.colorSpace),Lt=C.colorSpace===ns||ft===Dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let ht=x(C.image,!1,s.maxTextureSize);ht=$e(C,ht);let Mt=r.convert(C.format,C.colorSpace),Vt=r.convert(C.type),Ut=v(C.internalFormat,Mt,Vt,C.colorSpace,C.isVideoTexture);j(tt,C);let vt,Zt=C.mipmaps,B=C.isVideoTexture!==!0,ut=Ft.__version===void 0||st===!0,dt=Q.dataReady,At=w(C,ht);if(C.isDepthTexture)Ut=y(C.format===Jr,C.type),ut&&(B?e.texStorage2D(i.TEXTURE_2D,1,Ut,ht.width,ht.height):e.texImage2D(i.TEXTURE_2D,0,Ut,ht.width,ht.height,0,Mt,Vt,null));else if(C.isDataTexture)if(Zt.length>0){B&&ut&&e.texStorage2D(i.TEXTURE_2D,At,Ut,Zt[0].width,Zt[0].height);for(let at=0,et=Zt.length;at<et;at++)vt=Zt[at],B?dt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,vt.width,vt.height,Mt,Vt,vt.data):e.texImage2D(i.TEXTURE_2D,at,Ut,vt.width,vt.height,0,Mt,Vt,vt.data);C.generateMipmaps=!1}else B?(ut&&e.texStorage2D(i.TEXTURE_2D,At,Ut,ht.width,ht.height),dt&&xt(C,ht,Mt,Vt)):e.texImage2D(i.TEXTURE_2D,0,Ut,ht.width,ht.height,0,Mt,Vt,ht.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){B&&ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,Ut,Zt[0].width,Zt[0].height,ht.depth);for(let at=0,et=Zt.length;at<et;at++)if(vt=Zt[at],C.format!==Kn)if(Mt!==null)if(B){if(dt)if(C.layerUpdates.size>0){let Rt=Bu(vt.width,vt.height,C.format,C.type);for(let qt of C.layerUpdates){let ve=vt.data.subarray(qt*Rt/vt.data.BYTES_PER_ELEMENT,(qt+1)*Rt/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,qt,vt.width,vt.height,1,Mt,ve)}C.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,vt.width,vt.height,ht.depth,Mt,vt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,at,Ut,vt.width,vt.height,ht.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?dt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,vt.width,vt.height,ht.depth,Mt,Vt,vt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,at,Ut,vt.width,vt.height,ht.depth,0,Mt,Vt,vt.data)}else{B&&ut&&e.texStorage2D(i.TEXTURE_2D,At,Ut,Zt[0].width,Zt[0].height);for(let at=0,et=Zt.length;at<et;at++)vt=Zt[at],C.format!==Kn?Mt!==null?B?dt&&e.compressedTexSubImage2D(i.TEXTURE_2D,at,0,0,vt.width,vt.height,Mt,vt.data):e.compressedTexImage2D(i.TEXTURE_2D,at,Ut,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?dt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,vt.width,vt.height,Mt,Vt,vt.data):e.texImage2D(i.TEXTURE_2D,at,Ut,vt.width,vt.height,0,Mt,Vt,vt.data)}else if(C.isDataArrayTexture)if(B){if(ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,Ut,ht.width,ht.height,ht.depth),dt)if(C.layerUpdates.size>0){let at=Bu(ht.width,ht.height,C.format,C.type);for(let et of C.layerUpdates){let Rt=ht.data.subarray(et*at/ht.data.BYTES_PER_ELEMENT,(et+1)*at/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,ht.width,ht.height,1,Mt,Vt,Rt)}C.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,Mt,Vt,ht.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ut,ht.width,ht.height,ht.depth,0,Mt,Vt,ht.data);else if(C.isData3DTexture)B?(ut&&e.texStorage3D(i.TEXTURE_3D,At,Ut,ht.width,ht.height,ht.depth),dt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,Mt,Vt,ht.data)):e.texImage3D(i.TEXTURE_3D,0,Ut,ht.width,ht.height,ht.depth,0,Mt,Vt,ht.data);else if(C.isFramebufferTexture){if(ut)if(B)e.texStorage2D(i.TEXTURE_2D,At,Ut,ht.width,ht.height);else{let at=ht.width,et=ht.height;for(let Rt=0;Rt<At;Rt++)e.texImage2D(i.TEXTURE_2D,Rt,Ut,at,et,0,Mt,Vt,null),at>>=1,et>>=1}}else if(Zt.length>0){if(B&&ut){let at=Fe(Zt[0]);e.texStorage2D(i.TEXTURE_2D,At,Ut,at.width,at.height)}for(let at=0,et=Zt.length;at<et;at++)vt=Zt[at],B?dt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,Mt,Vt,vt):e.texImage2D(i.TEXTURE_2D,at,Ut,Mt,Vt,vt);C.generateMipmaps=!1}else if(B){if(ut){let at=Fe(ht);e.texStorage2D(i.TEXTURE_2D,At,Ut,at.width,at.height)}dt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Mt,Vt,ht)}else e.texImage2D(i.TEXTURE_2D,0,Ut,Mt,Vt,ht);p(C)&&g(tt),Ft.__version=Q.version,C.onUpdate&&C.onUpdate(C)}D.__version=C.version}function Y(D,C,Z){if(C.image.length!==6)return;let tt=rt(D,C),st=C.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+Z);let Q=n.get(st);if(st.version!==Q.__version||tt===!0){e.activeTexture(i.TEXTURE0+Z);let Ft=ne.getPrimaries(ne.workingColorSpace),ft=C.colorSpace===ns?null:ne.getPrimaries(C.colorSpace),Dt=C.colorSpace===ns||Ft===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);let Lt=C.isCompressedTexture||C.image[0].isCompressedTexture,ht=C.image[0]&&C.image[0].isDataTexture,Mt=[];for(let et=0;et<6;et++)!Lt&&!ht?Mt[et]=x(C.image[et],!0,s.maxCubemapSize):Mt[et]=ht?C.image[et].image:C.image[et],Mt[et]=$e(C,Mt[et]);let Vt=Mt[0],Ut=r.convert(C.format,C.colorSpace),vt=r.convert(C.type),Zt=v(C.internalFormat,Ut,vt,C.colorSpace),B=C.isVideoTexture!==!0,ut=Q.__version===void 0||tt===!0,dt=st.dataReady,At=w(C,Vt);j(i.TEXTURE_CUBE_MAP,C);let at;if(Lt){B&&ut&&e.texStorage2D(i.TEXTURE_CUBE_MAP,At,Zt,Vt.width,Vt.height);for(let et=0;et<6;et++){at=Mt[et].mipmaps;for(let Rt=0;Rt<at.length;Rt++){let qt=at[Rt];C.format!==Kn?Ut!==null?B?dt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Rt,0,0,qt.width,qt.height,Ut,qt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Rt,Zt,qt.width,qt.height,0,qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Rt,0,0,qt.width,qt.height,Ut,vt,qt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Rt,Zt,qt.width,qt.height,0,Ut,vt,qt.data)}}}else{if(at=C.mipmaps,B&&ut){at.length>0&&At++;let et=Fe(Mt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,At,Zt,et.width,et.height)}for(let et=0;et<6;et++)if(ht){B?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Mt[et].width,Mt[et].height,Ut,vt,Mt[et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Zt,Mt[et].width,Mt[et].height,0,Ut,vt,Mt[et].data);for(let Rt=0;Rt<at.length;Rt++){let ve=at[Rt].image[et].image;B?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Rt+1,0,0,ve.width,ve.height,Ut,vt,ve.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Rt+1,Zt,ve.width,ve.height,0,Ut,vt,ve.data)}}else{B?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Ut,vt,Mt[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Zt,Ut,vt,Mt[et]);for(let Rt=0;Rt<at.length;Rt++){let qt=at[Rt];B?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Rt+1,0,0,Ut,vt,qt.image[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Rt+1,Zt,Ut,vt,qt.image[et])}}}p(C)&&g(i.TEXTURE_CUBE_MAP),Q.__version=st.version,C.onUpdate&&C.onUpdate(C)}D.__version=C.version}function it(D,C,Z,tt,st,Q){let Ft=r.convert(Z.format,Z.colorSpace),ft=r.convert(Z.type),Dt=v(Z.internalFormat,Ft,ft,Z.colorSpace),Lt=n.get(C),ht=n.get(Z);if(ht.__renderTarget=C,!Lt.__hasExternalTextures){let Mt=Math.max(1,C.width>>Q),Vt=Math.max(1,C.height>>Q);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,Q,Dt,Mt,Vt,C.depth,0,Ft,ft,null):e.texImage2D(st,Q,Dt,Mt,Vt,0,Ft,ft,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),It(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,st,ht.__webglTexture,0,we(C)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,st,ht.__webglTexture,Q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function yt(D,C,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,D),C.depthBuffer){let tt=C.depthTexture,st=tt&&tt.isDepthTexture?tt.type:null,Q=y(C.stencilBuffer,st),Ft=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=we(C);It(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft,Q,C.width,C.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,Q,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,Q,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ft,i.RENDERBUFFER,D)}else{let tt=C.textures;for(let st=0;st<tt.length;st++){let Q=tt[st],Ft=r.convert(Q.format,Q.colorSpace),ft=r.convert(Q.type),Dt=v(Q.internalFormat,Ft,ft,Q.colorSpace),Lt=we(C);Z&&It(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt,Dt,C.width,C.height):It(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Lt,Dt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,Dt,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function pt(D,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let tt=n.get(C.depthTexture);tt.__renderTarget=C,(!tt.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),V(C.depthTexture,0);let st=tt.__webglTexture,Q=we(C);if(C.depthTexture.format===Br)It(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0);else if(C.depthTexture.format===Jr)It(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function Ot(D){let C=n.get(D),Z=D.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==D.depthTexture){let tt=D.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),tt){let st=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,tt.removeEventListener("dispose",st)};tt.addEventListener("dispose",st),C.__depthDisposeCallback=st}C.__boundDepthTexture=tt}if(D.depthTexture&&!C.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");let tt=D.texture.mipmaps;tt&&tt.length>0?pt(C.__webglFramebuffer[0],D):pt(C.__webglFramebuffer,D)}else if(Z){C.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[tt]),C.__webglDepthbuffer[tt]===void 0)C.__webglDepthbuffer[tt]=i.createRenderbuffer(),yt(C.__webglDepthbuffer[tt],D,!1);else{let st=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=C.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,Q)}}else{let tt=D.texture.mipmaps;if(tt&&tt.length>0?e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),yt(C.__webglDepthbuffer,D,!1);else{let st=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,Q)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function me(D,C,Z){let tt=n.get(D);C!==void 0&&it(tt.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&Ot(D)}function F(D){let C=D.texture,Z=n.get(D),tt=n.get(C);D.addEventListener("dispose",T);let st=D.textures,Q=D.isWebGLCubeRenderTarget===!0,Ft=st.length>1;if(Ft||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=C.version,o.memory.textures++),Q){Z.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(C.mipmaps&&C.mipmaps.length>0){Z.__webglFramebuffer[ft]=[];for(let Dt=0;Dt<C.mipmaps.length;Dt++)Z.__webglFramebuffer[ft][Dt]=i.createFramebuffer()}else Z.__webglFramebuffer[ft]=i.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){Z.__webglFramebuffer=[];for(let ft=0;ft<C.mipmaps.length;ft++)Z.__webglFramebuffer[ft]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(Ft)for(let ft=0,Dt=st.length;ft<Dt;ft++){let Lt=n.get(st[ft]);Lt.__webglTexture===void 0&&(Lt.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&It(D)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let ft=0;ft<st.length;ft++){let Dt=st[ft];Z.__webglColorRenderbuffer[ft]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[ft]);let Lt=r.convert(Dt.format,Dt.colorSpace),ht=r.convert(Dt.type),Mt=v(Dt.internalFormat,Lt,ht,Dt.colorSpace,D.isXRRenderTarget===!0),Vt=we(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,Vt,Mt,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,Z.__webglColorRenderbuffer[ft])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),yt(Z.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),j(i.TEXTURE_CUBE_MAP,C);for(let ft=0;ft<6;ft++)if(C.mipmaps&&C.mipmaps.length>0)for(let Dt=0;Dt<C.mipmaps.length;Dt++)it(Z.__webglFramebuffer[ft][Dt],D,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Dt);else it(Z.__webglFramebuffer[ft],D,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);p(C)&&g(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ft){for(let ft=0,Dt=st.length;ft<Dt;ft++){let Lt=st[ft],ht=n.get(Lt),Mt=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Mt=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Mt,ht.__webglTexture),j(Mt,Lt),it(Z.__webglFramebuffer,D,Lt,i.COLOR_ATTACHMENT0+ft,Mt,0),p(Lt)&&g(Mt)}e.unbindTexture()}else{let ft=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ft=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,tt.__webglTexture),j(ft,C),C.mipmaps&&C.mipmaps.length>0)for(let Dt=0;Dt<C.mipmaps.length;Dt++)it(Z.__webglFramebuffer[Dt],D,C,i.COLOR_ATTACHMENT0,ft,Dt);else it(Z.__webglFramebuffer,D,C,i.COLOR_ATTACHMENT0,ft,0);p(C)&&g(ft),e.unbindTexture()}D.depthBuffer&&Ot(D)}function be(D){let C=D.textures;for(let Z=0,tt=C.length;Z<tt;Z++){let st=C[Z];if(p(st)){let Q=M(D),Ft=n.get(st).__webglTexture;e.bindTexture(Q,Ft),g(Q),e.unbindTexture()}}}let Xt=[],Ht=[];function Pt(D){if(D.samples>0){if(It(D)===!1){let C=D.textures,Z=D.width,tt=D.height,st=i.COLOR_BUFFER_BIT,Q=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ft=n.get(D),ft=C.length>1;if(ft)for(let Lt=0;Lt<C.length;Lt++)e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer);let Dt=D.texture.mipmaps;Dt&&Dt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let Lt=0;Lt<C.length;Lt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),ft){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ft.__webglColorRenderbuffer[Lt]);let ht=n.get(C[Lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ht,0)}i.blitFramebuffer(0,0,Z,tt,0,0,Z,tt,st,i.NEAREST),l===!0&&(Xt.length=0,Ht.length=0,Xt.push(i.COLOR_ATTACHMENT0+Lt),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Xt.push(Q),Ht.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ht)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Xt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ft)for(let Lt=0;Lt<C.length;Lt++){e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,Ft.__webglColorRenderbuffer[Lt]);let ht=n.get(C[Lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,ht,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){let C=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function we(D){return Math.min(s.maxSamples,D.samples)}function It(D){let C=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Jt(D){let C=o.render.frame;h.get(D)!==C&&(h.set(D,C),D.update())}function $e(D,C){let Z=D.colorSpace,tt=D.format,st=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||Z!==Ks&&Z!==ns&&(ne.getTransfer(Z)===ue?(tt!==Kn||st!==Di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),C}function Fe(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=P,this.setTexture2D=V,this.setTexture2DArray=N,this.setTexture3D=X,this.setTextureCube=L,this.rebindTextures=me,this.setupRenderTarget=F,this.updateRenderTargetMipmap=be,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=it,this.useMultisampledRTT=It}function vv(i,t){function e(n,s=ns){let r,o=ne.getTransfer(s);if(n===Di)return i.UNSIGNED_BYTE;if(n===tc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ec)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Tu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Eu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===bu)return i.BYTE;if(n===wu)return i.SHORT;if(n===Xr)return i.UNSIGNED_SHORT;if(n===Ql)return i.INT;if(n===Cs)return i.UNSIGNED_INT;if(n===gi)return i.FLOAT;if(n===Yr)return i.HALF_FLOAT;if(n===Au)return i.ALPHA;if(n===Cu)return i.RGB;if(n===Kn)return i.RGBA;if(n===Br)return i.DEPTH_COMPONENT;if(n===Jr)return i.DEPTH_STENCIL;if(n===Kr)return i.RED;if(n===nc)return i.RED_INTEGER;if(n===Ru)return i.RG;if(n===ic)return i.RG_INTEGER;if(n===sc)return i.RGBA_INTEGER;if(n===ga||n===xa||n===va||n===ya)if(o===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ga)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ga)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===va)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ya)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===rc||n===oc||n===ac||n===lc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===rc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===oc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ac)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===lc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===cc||n===hc||n===uc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===cc||n===hc)return o===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===uc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===fc||n===dc||n===pc||n===mc||n===gc||n===xc||n===vc||n===yc||n===_c||n===Mc||n===Sc||n===bc||n===wc||n===Tc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===fc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===dc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===pc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===mc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===gc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===xc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===yc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_c)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Mc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Sc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Tc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ec||n===Ac||n===Cc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ec)return o===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ac)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Cc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Rc||n===Pc||n===Ic||n===Dc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Rc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Pc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ic)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Dc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var yv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_v=`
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

}`,$u=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new sa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Fn({vertexShader:yv,fragmentShader:_v,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new fe(new ua(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ju=class extends Qi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,m=null,x=typeof XRWebGLBinding<"u",p=new $u,g={},M=e.getContextAttributes(),v=null,y=null,w=[],E=[],T=new $t,S=null,_=new Ge;_.viewport=new ye;let b=new Ge;b.viewport=new ye;let A=[_,b],P=new Hl,I=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let Y=w[q];return Y===void 0&&(Y=new Vr,w[q]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(q){let Y=w[q];return Y===void 0&&(Y=new Vr,w[q]=Y),Y.getGripSpace()},this.getHand=function(q){let Y=w[q];return Y===void 0&&(Y=new Vr,w[q]=Y),Y.getHandSpace()};function V(q){let Y=E.indexOf(q.inputSource);if(Y===-1)return;let it=w[Y];it!==void 0&&(it.update(q.inputSource,q.frame,c||o),it.dispatchEvent({type:q.type,data:q.inputSource}))}function N(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",X);for(let q=0;q<w.length;q++){let Y=E[q];Y!==null&&(E[q]=null,w[q].disconnect(Y))}I=null,z=null,p.reset();for(let q in g)delete g[q];t.setRenderTarget(v),d=null,u=null,f=null,s=null,y=null,xt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",N),s.addEventListener("inputsourceschange",X),M.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(T),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let it=null,yt=null,pt=null;M.depth&&(pt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=M.stencil?Jr:Br,yt=M.stencil?Zr:Cs);let Ot={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Ot),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new Dn(u.textureWidth,u.textureHeight,{format:Kn,type:Di,depthTexture:new ia(u.textureWidth,u.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let it={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,it),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Dn(d.framebufferWidth,d.framebufferHeight,{format:Kn,type:Di,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),xt.setContext(s),xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function X(q){for(let Y=0;Y<q.removed.length;Y++){let it=q.removed[Y],yt=E.indexOf(it);yt>=0&&(E[yt]=null,w[yt].disconnect(it))}for(let Y=0;Y<q.added.length;Y++){let it=q.added[Y],yt=E.indexOf(it);if(yt===-1){for(let Ot=0;Ot<w.length;Ot++)if(Ot>=E.length){E.push(it),yt=Ot;break}else if(E[Ot]===null){E[Ot]=it,yt=Ot;break}if(yt===-1)break}let pt=w[yt];pt&&pt.connect(it)}}let L=new O,H=new O;function k(q,Y,it){L.setFromMatrixPosition(Y.matrixWorld),H.setFromMatrixPosition(it.matrixWorld);let yt=L.distanceTo(H),pt=Y.projectionMatrix.elements,Ot=it.projectionMatrix.elements,me=pt[14]/(pt[10]-1),F=pt[14]/(pt[10]+1),be=(pt[9]+1)/pt[5],Xt=(pt[9]-1)/pt[5],Ht=(pt[8]-1)/pt[0],Pt=(Ot[8]+1)/Ot[0],we=me*Ht,It=me*Pt,Jt=yt/(-Ht+Pt),$e=Jt*-Ht;if(Y.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX($e),q.translateZ(Jt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),pt[10]===-1)q.projectionMatrix.copy(Y.projectionMatrix),q.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{let Fe=me+Jt,D=F+Jt,C=we-$e,Z=It+(yt-$e),tt=be*F/D*Fe,st=Xt*F/D*Fe;q.projectionMatrix.makePerspective(C,Z,tt,st,Fe,D),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function J(q,Y){Y===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(Y.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let Y=q.near,it=q.far;p.texture!==null&&(p.depthNear>0&&(Y=p.depthNear),p.depthFar>0&&(it=p.depthFar)),P.near=b.near=_.near=Y,P.far=b.far=_.far=it,(I!==P.near||z!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),I=P.near,z=P.far),P.layers.mask=q.layers.mask|6,_.layers.mask=P.layers.mask&3,b.layers.mask=P.layers.mask&5;let yt=q.parent,pt=P.cameras;J(P,yt);for(let Ot=0;Ot<pt.length;Ot++)J(pt[Ot],yt);pt.length===2?k(P,_,b):P.projectionMatrix.copy(_.projectionMatrix),j(q,P,yt)};function j(q,Y,it){it===null?q.matrix.copy(Y.matrixWorld):(q.matrix.copy(it.matrixWorld),q.matrix.invert(),q.matrix.multiply(Y.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(Y.projectionMatrix),q.projectionMatrixInverse.copy(Y.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Sl*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(q){l=q,u!==null&&(u.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(P)},this.getCameraTexture=function(q){return g[q]};let rt=null;function Et(q,Y){if(h=Y.getViewerPose(c||o),m=Y,h!==null){let it=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let yt=!1;it.length!==P.cameras.length&&(P.cameras.length=0,yt=!0);for(let F=0;F<it.length;F++){let be=it[F],Xt=null;if(d!==null)Xt=d.getViewport(be);else{let Pt=f.getViewSubImage(u,be);Xt=Pt.viewport,F===0&&(t.setRenderTargetTextures(y,Pt.colorTexture,Pt.depthStencilTexture),t.setRenderTarget(y))}let Ht=A[F];Ht===void 0&&(Ht=new Ge,Ht.layers.enable(F),Ht.viewport=new ye,A[F]=Ht),Ht.matrix.fromArray(be.transform.matrix),Ht.matrix.decompose(Ht.position,Ht.quaternion,Ht.scale),Ht.projectionMatrix.fromArray(be.projectionMatrix),Ht.projectionMatrixInverse.copy(Ht.projectionMatrix).invert(),Ht.viewport.set(Xt.x,Xt.y,Xt.width,Xt.height),F===0&&(P.matrix.copy(Ht.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),yt===!0&&P.cameras.push(Ht)}let pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let F=f.getDepthInformation(it[0]);F&&F.isValid&&F.texture&&p.init(F,s.renderState)}if(pt&&pt.includes("camera-access")&&x){t.state.unbindTexture(),f=n.getBinding();for(let F=0;F<it.length;F++){let be=it[F].camera;if(be){let Xt=g[be];Xt||(Xt=new sa,g[be]=Xt);let Ht=f.getCameraImage(be);Xt.sourceTexture=Ht}}}}for(let it=0;it<w.length;it++){let yt=E[it],pt=w[it];yt!==null&&pt!==void 0&&pt.update(yt,Y,c||o)}rt&&rt(q,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),m=null}let xt=new Yp;xt.setAnimationLoop(Et),this.setAnimationLoop=function(q){rt=q},this.dispose=function(){}}},rr=new Ln,Mv=new se;function Sv(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Uu(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,M,v,y){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(p,g):g.isMeshToonMaterial?(r(p,g),f(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g)):g.isMeshStandardMaterial?(r(p,g),u(p,g),g.isMeshPhysicalMaterial&&d(p,g,y)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,M,v):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===cn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===cn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let M=t.get(g),v=M.envMap,y=M.envMapRotation;v&&(p.envMap.value=v,rr.copy(y),rr.x*=-1,rr.y*=-1,rr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(rr.y*=-1,rr.z*=-1),p.envMapRotation.value.setFromMatrix4(Mv.makeRotationFromEuler(rr)),p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,M,v){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*M,p.scale.value=v*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function f(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function u(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,M){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===cn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let M=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function bv(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,v){let y=v.program;n.uniformBlockBinding(M,y)}function c(M,v){let y=s[M.id];y===void 0&&(m(M),y=h(M),s[M.id]=y,M.addEventListener("dispose",p));let w=v.program;n.updateUBOMapping(M,w);let E=t.render.frame;r[M.id]!==E&&(u(M),r[M.id]=E)}function h(M){let v=f();M.__bindingPointIndex=v;let y=i.createBuffer(),w=M.__size,E=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,w,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,y),y}function f(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){let v=s[M.id],y=M.uniforms,w=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let E=0,T=y.length;E<T;E++){let S=Array.isArray(y[E])?y[E]:[y[E]];for(let _=0,b=S.length;_<b;_++){let A=S[_];if(d(A,E,_,w)===!0){let P=A.__offset,I=Array.isArray(A.value)?A.value:[A.value],z=0;for(let V=0;V<I.length;V++){let N=I[V],X=x(N);typeof N=="number"||typeof N=="boolean"?(A.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,P+z,A.__data)):N.isMatrix3?(A.__data[0]=N.elements[0],A.__data[1]=N.elements[1],A.__data[2]=N.elements[2],A.__data[3]=0,A.__data[4]=N.elements[3],A.__data[5]=N.elements[4],A.__data[6]=N.elements[5],A.__data[7]=0,A.__data[8]=N.elements[6],A.__data[9]=N.elements[7],A.__data[10]=N.elements[8],A.__data[11]=0):(N.toArray(A.__data,z),z+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,v,y,w){let E=M.value,T=v+"_"+y;if(w[T]===void 0)return typeof E=="number"||typeof E=="boolean"?w[T]=E:w[T]=E.clone(),!0;{let S=w[T];if(typeof E=="number"||typeof E=="boolean"){if(S!==E)return w[T]=E,!0}else if(S.equals(E)===!1)return S.copy(E),!0}return!1}function m(M){let v=M.uniforms,y=0,w=16;for(let T=0,S=v.length;T<S;T++){let _=Array.isArray(v[T])?v[T]:[v[T]];for(let b=0,A=_.length;b<A;b++){let P=_[b],I=Array.isArray(P.value)?P.value:[P.value];for(let z=0,V=I.length;z<V;z++){let N=I[z],X=x(N),L=y%w,H=L%X.boundary,k=L+H;y+=H,k!==0&&w-k<X.storage&&(y+=w-k),P.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=y,y+=X.storage}}}let E=y%w;return E>0&&(y+=w-E),M.__size=y,M.__cache={},this}function x(M){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function p(M){let v=M.target;v.removeEventListener("dispose",p);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function g(){for(let M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:c,dispose:g}}var Oc=class{constructor(t={}){let{canvas:e=mp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),x=new Int32Array(4),p=null,g=null,M=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=es,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,w=!1;this._outputColorSpace=In;let E=0,T=0,S=null,_=-1,b=null,A=new ye,P=new ye,I=null,z=new Qt(0),V=0,N=e.width,X=e.height,L=1,H=null,k=null,J=new ye(0,0,N,X),j=new ye(0,0,N,X),rt=!1,Et=new js,xt=!1,q=!1,Y=new se,it=new O,yt=new ye,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ot=!1;function me(){return S===null?L:1}let F=n;function be(R,G){return e.getContext(R,G)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",dt,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",at,!1),F===null){let G="webgl2";if(F=be(G,R),F===null)throw be(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Xt,Ht,Pt,we,It,Jt,$e,Fe,D,C,Z,tt,st,Q,Ft,ft,Dt,Lt,ht,Mt,Vt,Ut,vt,Zt;function B(){Xt=new Vx(F),Xt.init(),Ut=new vv(F,Xt),Ht=new Ux(F,Xt,t,Ut),Pt=new gv(F,Xt),Ht.reversedDepthBuffer&&u&&Pt.buffers.depth.setReversed(!0),we=new Wx(F),It=new iv,Jt=new xv(F,Xt,Pt,It,Ht,Ut,we),$e=new Nx(y),Fe=new kx(y),D=new K0(F),vt=new Dx(F,D),C=new Hx(F,D,we,vt),Z=new Xx(F,C,D,we),ht=new qx(F,Ht,Jt),ft=new Fx(It),tt=new nv(y,$e,Fe,Xt,Ht,vt,ft),st=new Sv(y,It),Q=new rv,Ft=new uv(Xt),Lt=new Ix(y,$e,Fe,Pt,Z,d,l),Dt=new pv(y,Z,Ht),Zt=new bv(F,we,Ht,Pt),Mt=new Lx(F,Xt,we),Vt=new Gx(F,Xt,we),we.programs=tt.programs,y.capabilities=Ht,y.extensions=Xt,y.properties=It,y.renderLists=Q,y.shadowMap=Dt,y.state=Pt,y.info=we}B();let ut=new ju(y,F);this.xr=ut,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let R=Xt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Xt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(R){R!==void 0&&(L=R,this.setSize(N,X,!1))},this.getSize=function(R){return R.set(N,X)},this.setSize=function(R,G,K=!0){if(ut.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=R,X=G,e.width=Math.floor(R*L),e.height=Math.floor(G*L),K===!0&&(e.style.width=R+"px",e.style.height=G+"px"),this.setViewport(0,0,R,G)},this.getDrawingBufferSize=function(R){return R.set(N*L,X*L).floor()},this.setDrawingBufferSize=function(R,G,K){N=R,X=G,L=K,e.width=Math.floor(R*K),e.height=Math.floor(G*K),this.setViewport(0,0,R,G)},this.getCurrentViewport=function(R){return R.copy(A)},this.getViewport=function(R){return R.copy(J)},this.setViewport=function(R,G,K,$){R.isVector4?J.set(R.x,R.y,R.z,R.w):J.set(R,G,K,$),Pt.viewport(A.copy(J).multiplyScalar(L).round())},this.getScissor=function(R){return R.copy(j)},this.setScissor=function(R,G,K,$){R.isVector4?j.set(R.x,R.y,R.z,R.w):j.set(R,G,K,$),Pt.scissor(P.copy(j).multiplyScalar(L).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(R){Pt.setScissorTest(rt=R)},this.setOpaqueSort=function(R){H=R},this.setTransparentSort=function(R){k=R},this.getClearColor=function(R){return R.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(R=!0,G=!0,K=!0){let $=0;if(R){let W=!1;if(S!==null){let ct=S.texture.format;W=ct===sc||ct===ic||ct===nc}if(W){let ct=S.texture.type,_t=ct===Di||ct===Cs||ct===Xr||ct===Zr||ct===tc||ct===ec,Ct=Lt.getClearColor(),wt=Lt.getClearAlpha(),kt=Ct.r,Gt=Ct.g,Bt=Ct.b;_t?(m[0]=kt,m[1]=Gt,m[2]=Bt,m[3]=wt,F.clearBufferuiv(F.COLOR,0,m)):(x[0]=kt,x[1]=Gt,x[2]=Bt,x[3]=wt,F.clearBufferiv(F.COLOR,0,x))}else $|=F.COLOR_BUFFER_BIT}G&&($|=F.DEPTH_BUFFER_BIT),K&&($|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",dt,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",at,!1),Lt.dispose(),Q.dispose(),Ft.dispose(),It.dispose(),$e.dispose(),Fe.dispose(),Z.dispose(),vt.dispose(),Zt.dispose(),tt.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",Ai),ut.removeEventListener("sessionend",$f),Vs.stop()};function dt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function At(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let R=we.autoReset,G=Dt.enabled,K=Dt.autoUpdate,$=Dt.needsUpdate,W=Dt.type;B(),we.autoReset=R,Dt.enabled=G,Dt.autoUpdate=K,Dt.needsUpdate=$,Dt.type=W}function at(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function et(R){let G=R.target;G.removeEventListener("dispose",et),Rt(G)}function Rt(R){qt(R),It.remove(R)}function qt(R){let G=It.get(R).programs;G!==void 0&&(G.forEach(function(K){tt.releaseProgram(K)}),R.isShaderMaterial&&tt.releaseShaderCache(R))}this.renderBufferDirect=function(R,G,K,$,W,ct){G===null&&(G=pt);let _t=W.isMesh&&W.matrixWorld.determinant()<0,Ct=Ym(R,G,K,$,W);Pt.setMaterial($,_t);let wt=K.index,kt=1;if($.wireframe===!0){if(wt=C.getWireframeAttribute(K),wt===void 0)return;kt=2}let Gt=K.drawRange,Bt=K.attributes.position,te=Gt.start*kt,de=(Gt.start+Gt.count)*kt;ct!==null&&(te=Math.max(te,ct.start*kt),de=Math.min(de,(ct.start+ct.count)*kt)),wt!==null?(te=Math.max(te,0),de=Math.min(de,wt.count)):Bt!=null&&(te=Math.max(te,0),de=Math.min(de,Bt.count));let Le=de-te;if(Le<0||Le===1/0)return;vt.setup(W,$,Ct,K,wt);let Me,ge=Mt;if(wt!==null&&(Me=D.get(wt),ge=Vt,ge.setIndex(Me)),W.isMesh)$.wireframe===!0?(Pt.setLineWidth($.wireframeLinewidth*me()),ge.setMode(F.LINES)):ge.setMode(F.TRIANGLES);else if(W.isLine){let zt=$.linewidth;zt===void 0&&(zt=1),Pt.setLineWidth(zt*me()),W.isLineSegments?ge.setMode(F.LINES):W.isLineLoop?ge.setMode(F.LINE_LOOP):ge.setMode(F.LINE_STRIP)}else W.isPoints?ge.setMode(F.POINTS):W.isSprite&&ge.setMode(F.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)zr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ge.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(Xt.get("WEBGL_multi_draw"))ge.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let zt=W._multiDrawStarts,Te=W._multiDrawCounts,ie=W._multiDrawCount,An=wt?D.get(wt).bytesPerElement:1,Sr=It.get($).currentProgram.getUniforms();for(let Cn=0;Cn<ie;Cn++)Sr.setValue(F,"_gl_DrawID",Cn),ge.render(zt[Cn]/An,Te[Cn])}else if(W.isInstancedMesh)ge.renderInstances(te,Le,W.count);else if(K.isInstancedBufferGeometry){let zt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Te=Math.min(K.instanceCount,zt);ge.renderInstances(te,Le,Te)}else ge.render(te,Le)};function ve(R,G,K){R.transparent===!0&&R.side===qe&&R.forceSinglePass===!1?(R.side=cn,R.needsUpdate=!0,qa(R,G,K),R.side=ji,R.needsUpdate=!0,qa(R,G,K),R.side=qe):qa(R,G,K)}this.compile=function(R,G,K=null){K===null&&(K=R),g=Ft.get(K),g.init(G),v.push(g),K.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(g.pushLight(W),W.castShadow&&g.pushShadow(W))}),R!==K&&R.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(g.pushLight(W),W.castShadow&&g.pushShadow(W))}),g.setupLights();let $=new Set;return R.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ct=W.material;if(ct)if(Array.isArray(ct))for(let _t=0;_t<ct.length;_t++){let Ct=ct[_t];ve(Ct,K,W),$.add(Ct)}else ve(ct,K,W),$.add(ct)}),g=v.pop(),$},this.compileAsync=function(R,G,K=null){let $=this.compile(R,G,K);return new Promise(W=>{function ct(){if($.forEach(function(_t){It.get(_t).currentProgram.isReady()&&$.delete(_t)}),$.size===0){W(R);return}setTimeout(ct,10)}Xt.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let le=null;function qi(R){le&&le(R)}function Ai(){Vs.stop()}function $f(){Vs.start()}let Vs=new Yp;Vs.setAnimationLoop(qi),typeof self<"u"&&Vs.setContext(self),this.setAnimationLoop=function(R){le=R,ut.setAnimationLoop(R),R===null?Vs.stop():Vs.start()},ut.addEventListener("sessionstart",Ai),ut.addEventListener("sessionend",$f),this.render=function(R,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(G),G=ut.getCamera()),R.isScene===!0&&R.onBeforeRender(y,R,G,S),g=Ft.get(R,v.length),g.init(G),v.push(g),Y.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),Et.setFromProjectionMatrix(Y,fi,G.reversedDepth),q=this.localClippingEnabled,xt=ft.init(this.clippingPlanes,q),p=Q.get(R,M.length),p.init(),M.push(p),ut.enabled===!0&&ut.isPresenting===!0){let ct=y.xr.getDepthSensingMesh();ct!==null&&Lh(ct,G,-1/0,y.sortObjects)}Lh(R,G,0,y.sortObjects),p.finish(),y.sortObjects===!0&&p.sort(H,k),Ot=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,Ot&&Lt.addToRenderList(p,R),this.info.render.frame++,xt===!0&&ft.beginShadows();let K=g.state.shadowsArray;Dt.render(K,R,G),xt===!0&&ft.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=p.opaque,W=p.transmissive;if(g.setupLights(),G.isArrayCamera){let ct=G.cameras;if(W.length>0)for(let _t=0,Ct=ct.length;_t<Ct;_t++){let wt=ct[_t];Qf($,W,R,wt)}Ot&&Lt.render(R);for(let _t=0,Ct=ct.length;_t<Ct;_t++){let wt=ct[_t];jf(p,R,wt,wt.viewport)}}else W.length>0&&Qf($,W,R,G),Ot&&Lt.render(R),jf(p,R,G);S!==null&&T===0&&(Jt.updateMultisampleRenderTarget(S),Jt.updateRenderTargetMipmap(S)),R.isScene===!0&&R.onAfterRender(y,R,G),vt.resetDefaultState(),_=-1,b=null,v.pop(),v.length>0?(g=v[v.length-1],xt===!0&&ft.setGlobalState(y.clippingPlanes,g.state.camera)):g=null,M.pop(),M.length>0?p=M[M.length-1]:p=null};function Lh(R,G,K,$){if(R.visible===!1)return;if(R.layers.test(G.layers)){if(R.isGroup)K=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(G);else if(R.isLight)g.pushLight(R),R.castShadow&&g.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Et.intersectsSprite(R)){$&&yt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Y);let _t=Z.update(R),Ct=R.material;Ct.visible&&p.push(R,_t,Ct,K,yt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Et.intersectsObject(R))){let _t=Z.update(R),Ct=R.material;if($&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),yt.copy(R.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),yt.copy(_t.boundingSphere.center)),yt.applyMatrix4(R.matrixWorld).applyMatrix4(Y)),Array.isArray(Ct)){let wt=_t.groups;for(let kt=0,Gt=wt.length;kt<Gt;kt++){let Bt=wt[kt],te=Ct[Bt.materialIndex];te&&te.visible&&p.push(R,_t,te,K,yt.z,Bt)}}else Ct.visible&&p.push(R,_t,Ct,K,yt.z,null)}}let ct=R.children;for(let _t=0,Ct=ct.length;_t<Ct;_t++)Lh(ct[_t],G,K,$)}function jf(R,G,K,$){let W=R.opaque,ct=R.transmissive,_t=R.transparent;g.setupLightsView(K),xt===!0&&ft.setGlobalState(y.clippingPlanes,K),$&&Pt.viewport(A.copy($)),W.length>0&&Wa(W,G,K),ct.length>0&&Wa(ct,G,K),_t.length>0&&Wa(_t,G,K),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function Qf(R,G,K,$){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[$.id]===void 0&&(g.state.transmissionRenderTarget[$.id]=new Dn(1,1,{generateMipmaps:!0,type:Xt.has("EXT_color_buffer_half_float")||Xt.has("EXT_color_buffer_float")?Yr:Di,minFilter:As,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ne.workingColorSpace}));let ct=g.state.transmissionRenderTarget[$.id],_t=$.viewport||A;ct.setSize(_t.z*y.transmissionResolutionScale,_t.w*y.transmissionResolutionScale);let Ct=y.getRenderTarget(),wt=y.getActiveCubeFace(),kt=y.getActiveMipmapLevel();y.setRenderTarget(ct),y.getClearColor(z),V=y.getClearAlpha(),V<1&&y.setClearColor(16777215,.5),y.clear(),Ot&&Lt.render(K);let Gt=y.toneMapping;y.toneMapping=es;let Bt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),g.setupLightsView($),xt===!0&&ft.setGlobalState(y.clippingPlanes,$),Wa(R,K,$),Jt.updateMultisampleRenderTarget(ct),Jt.updateRenderTargetMipmap(ct),Xt.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let de=0,Le=G.length;de<Le;de++){let Me=G[de],ge=Me.object,zt=Me.geometry,Te=Me.material,ie=Me.group;if(Te.side===qe&&ge.layers.test($.layers)){let An=Te.side;Te.side=cn,Te.needsUpdate=!0,td(ge,K,$,zt,Te,ie),Te.side=An,Te.needsUpdate=!0,te=!0}}te===!0&&(Jt.updateMultisampleRenderTarget(ct),Jt.updateRenderTargetMipmap(ct))}y.setRenderTarget(Ct,wt,kt),y.setClearColor(z,V),Bt!==void 0&&($.viewport=Bt),y.toneMapping=Gt}function Wa(R,G,K){let $=G.isScene===!0?G.overrideMaterial:null;for(let W=0,ct=R.length;W<ct;W++){let _t=R[W],Ct=_t.object,wt=_t.geometry,kt=_t.group,Gt=_t.material;Gt.allowOverride===!0&&$!==null&&(Gt=$),Ct.layers.test(K.layers)&&td(Ct,G,K,wt,Gt,kt)}}function td(R,G,K,$,W,ct){R.onBeforeRender(y,G,K,$,W,ct),R.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),W.onBeforeRender(y,G,K,$,R,ct),W.transparent===!0&&W.side===qe&&W.forceSinglePass===!1?(W.side=cn,W.needsUpdate=!0,y.renderBufferDirect(K,G,$,W,R,ct),W.side=ji,W.needsUpdate=!0,y.renderBufferDirect(K,G,$,W,R,ct),W.side=qe):y.renderBufferDirect(K,G,$,W,R,ct),R.onAfterRender(y,G,K,$,W,ct)}function qa(R,G,K){G.isScene!==!0&&(G=pt);let $=It.get(R),W=g.state.lights,ct=g.state.shadowsArray,_t=W.state.version,Ct=tt.getParameters(R,W.state,ct,G,K),wt=tt.getProgramCacheKey(Ct),kt=$.programs;$.environment=R.isMeshStandardMaterial?G.environment:null,$.fog=G.fog,$.envMap=(R.isMeshStandardMaterial?Fe:$e).get(R.envMap||$.environment),$.envMapRotation=$.environment!==null&&R.envMap===null?G.environmentRotation:R.envMapRotation,kt===void 0&&(R.addEventListener("dispose",et),kt=new Map,$.programs=kt);let Gt=kt.get(wt);if(Gt!==void 0){if($.currentProgram===Gt&&$.lightsStateVersion===_t)return nd(R,Ct),Gt}else Ct.uniforms=tt.getUniforms(R),R.onBeforeCompile(Ct,y),Gt=tt.acquireProgram(Ct,wt),kt.set(wt,Gt),$.uniforms=Ct.uniforms;let Bt=$.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Bt.clippingPlanes=ft.uniform),nd(R,Ct),$.needsLights=Jm(R),$.lightsStateVersion=_t,$.needsLights&&(Bt.ambientLightColor.value=W.state.ambient,Bt.lightProbe.value=W.state.probe,Bt.directionalLights.value=W.state.directional,Bt.directionalLightShadows.value=W.state.directionalShadow,Bt.spotLights.value=W.state.spot,Bt.spotLightShadows.value=W.state.spotShadow,Bt.rectAreaLights.value=W.state.rectArea,Bt.ltc_1.value=W.state.rectAreaLTC1,Bt.ltc_2.value=W.state.rectAreaLTC2,Bt.pointLights.value=W.state.point,Bt.pointLightShadows.value=W.state.pointShadow,Bt.hemisphereLights.value=W.state.hemi,Bt.directionalShadowMap.value=W.state.directionalShadowMap,Bt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Bt.spotShadowMap.value=W.state.spotShadowMap,Bt.spotLightMatrix.value=W.state.spotLightMatrix,Bt.spotLightMap.value=W.state.spotLightMap,Bt.pointShadowMap.value=W.state.pointShadowMap,Bt.pointShadowMatrix.value=W.state.pointShadowMatrix),$.currentProgram=Gt,$.uniformsList=null,Gt}function ed(R){if(R.uniformsList===null){let G=R.currentProgram.getUniforms();R.uniformsList=Qr.seqWithValue(G.seq,R.uniforms)}return R.uniformsList}function nd(R,G){let K=It.get(R);K.outputColorSpace=G.outputColorSpace,K.batching=G.batching,K.batchingColor=G.batchingColor,K.instancing=G.instancing,K.instancingColor=G.instancingColor,K.instancingMorph=G.instancingMorph,K.skinning=G.skinning,K.morphTargets=G.morphTargets,K.morphNormals=G.morphNormals,K.morphColors=G.morphColors,K.morphTargetsCount=G.morphTargetsCount,K.numClippingPlanes=G.numClippingPlanes,K.numIntersection=G.numClipIntersection,K.vertexAlphas=G.vertexAlphas,K.vertexTangents=G.vertexTangents,K.toneMapping=G.toneMapping}function Ym(R,G,K,$,W){G.isScene!==!0&&(G=pt),Jt.resetTextureUnits();let ct=G.fog,_t=$.isMeshStandardMaterial?G.environment:null,Ct=S===null?y.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:Ks,wt=($.isMeshStandardMaterial?Fe:$e).get($.envMap||_t),kt=$.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Gt=!!K.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Bt=!!K.morphAttributes.position,te=!!K.morphAttributes.normal,de=!!K.morphAttributes.color,Le=es;$.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(Le=y.toneMapping);let Me=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,ge=Me!==void 0?Me.length:0,zt=It.get($),Te=g.state.lights;if(xt===!0&&(q===!0||R!==b)){let mn=R===b&&$.id===_;ft.setState($,R,mn)}let ie=!1;$.version===zt.__version?(zt.needsLights&&zt.lightsStateVersion!==Te.state.version||zt.outputColorSpace!==Ct||W.isBatchedMesh&&zt.batching===!1||!W.isBatchedMesh&&zt.batching===!0||W.isBatchedMesh&&zt.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&zt.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&zt.instancing===!1||!W.isInstancedMesh&&zt.instancing===!0||W.isSkinnedMesh&&zt.skinning===!1||!W.isSkinnedMesh&&zt.skinning===!0||W.isInstancedMesh&&zt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&zt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&zt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&zt.instancingMorph===!1&&W.morphTexture!==null||zt.envMap!==wt||$.fog===!0&&zt.fog!==ct||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==ft.numPlanes||zt.numIntersection!==ft.numIntersection)||zt.vertexAlphas!==kt||zt.vertexTangents!==Gt||zt.morphTargets!==Bt||zt.morphNormals!==te||zt.morphColors!==de||zt.toneMapping!==Le||zt.morphTargetsCount!==ge)&&(ie=!0):(ie=!0,zt.__version=$.version);let An=zt.currentProgram;ie===!0&&(An=qa($,G,W));let Sr=!1,Cn=!1,Uo=!1,Ee=An.getUniforms(),Xn=zt.uniforms;if(Pt.useProgram(An.program)&&(Sr=!0,Cn=!0,Uo=!0),$.id!==_&&(_=$.id,Cn=!0),Sr||b!==R){Pt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Ee.setValue(F,"projectionMatrix",R.projectionMatrix),Ee.setValue(F,"viewMatrix",R.matrixWorldInverse);let bn=Ee.map.cameraPosition;bn!==void 0&&bn.setValue(F,it.setFromMatrixPosition(R.matrixWorld)),Ht.logarithmicDepthBuffer&&Ee.setValue(F,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Ee.setValue(F,"isOrthographic",R.isOrthographicCamera===!0),b!==R&&(b=R,Cn=!0,Uo=!0)}if(W.isSkinnedMesh){Ee.setOptional(F,W,"bindMatrix"),Ee.setOptional(F,W,"bindMatrixInverse");let mn=W.skeleton;mn&&(mn.boneTexture===null&&mn.computeBoneTexture(),Ee.setValue(F,"boneTexture",mn.boneTexture,Jt))}W.isBatchedMesh&&(Ee.setOptional(F,W,"batchingTexture"),Ee.setValue(F,"batchingTexture",W._matricesTexture,Jt),Ee.setOptional(F,W,"batchingIdTexture"),Ee.setValue(F,"batchingIdTexture",W._indirectTexture,Jt),Ee.setOptional(F,W,"batchingColorTexture"),W._colorsTexture!==null&&Ee.setValue(F,"batchingColorTexture",W._colorsTexture,Jt));let Yn=K.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)&&ht.update(W,K,An),(Cn||zt.receiveShadow!==W.receiveShadow)&&(zt.receiveShadow=W.receiveShadow,Ee.setValue(F,"receiveShadow",W.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Xn.envMap.value=wt,Xn.flipEnvMap.value=wt.isCubeTexture&&wt.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&G.environment!==null&&(Xn.envMapIntensity.value=G.environmentIntensity),Cn&&(Ee.setValue(F,"toneMappingExposure",y.toneMappingExposure),zt.needsLights&&Zm(Xn,Uo),ct&&$.fog===!0&&st.refreshFogUniforms(Xn,ct),st.refreshMaterialUniforms(Xn,$,L,X,g.state.transmissionRenderTarget[R.id]),Qr.upload(F,ed(zt),Xn,Jt)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Qr.upload(F,ed(zt),Xn,Jt),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Ee.setValue(F,"center",W.center),Ee.setValue(F,"modelViewMatrix",W.modelViewMatrix),Ee.setValue(F,"normalMatrix",W.normalMatrix),Ee.setValue(F,"modelMatrix",W.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let mn=$.uniformsGroups;for(let bn=0,Uh=mn.length;bn<Uh;bn++){let Hs=mn[bn];Zt.update(Hs,An),Zt.bind(Hs,An)}}return An}function Zm(R,G){R.ambientLightColor.needsUpdate=G,R.lightProbe.needsUpdate=G,R.directionalLights.needsUpdate=G,R.directionalLightShadows.needsUpdate=G,R.pointLights.needsUpdate=G,R.pointLightShadows.needsUpdate=G,R.spotLights.needsUpdate=G,R.spotLightShadows.needsUpdate=G,R.rectAreaLights.needsUpdate=G,R.hemisphereLights.needsUpdate=G}function Jm(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(R,G,K){let $=It.get(R);$.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),It.get(R.texture).__webglTexture=G,It.get(R.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:K,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,G){let K=It.get(R);K.__webglFramebuffer=G,K.__useDefaultFramebuffer=G===void 0};let Km=F.createFramebuffer();this.setRenderTarget=function(R,G=0,K=0){S=R,E=G,T=K;let $=!0,W=null,ct=!1,_t=!1;if(R){let wt=It.get(R);if(wt.__useDefaultFramebuffer!==void 0)Pt.bindFramebuffer(F.FRAMEBUFFER,null),$=!1;else if(wt.__webglFramebuffer===void 0)Jt.setupRenderTarget(R);else if(wt.__hasExternalTextures)Jt.rebindTextures(R,It.get(R.texture).__webglTexture,It.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Bt=R.depthTexture;if(wt.__boundDepthTexture!==Bt){if(Bt!==null&&It.has(Bt)&&(R.width!==Bt.image.width||R.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(R)}}let kt=R.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(_t=!0);let Gt=It.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Gt[G])?W=Gt[G][K]:W=Gt[G],ct=!0):R.samples>0&&Jt.useMultisampledRTT(R)===!1?W=It.get(R).__webglMultisampledFramebuffer:Array.isArray(Gt)?W=Gt[K]:W=Gt,A.copy(R.viewport),P.copy(R.scissor),I=R.scissorTest}else A.copy(J).multiplyScalar(L).floor(),P.copy(j).multiplyScalar(L).floor(),I=rt;if(K!==0&&(W=Km),Pt.bindFramebuffer(F.FRAMEBUFFER,W)&&$&&Pt.drawBuffers(R,W),Pt.viewport(A),Pt.scissor(P),Pt.setScissorTest(I),ct){let wt=It.get(R.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+G,wt.__webglTexture,K)}else if(_t){let wt=G;for(let kt=0;kt<R.textures.length;kt++){let Gt=It.get(R.textures[kt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+kt,Gt.__webglTexture,K,wt)}}else if(R!==null&&K!==0){let wt=It.get(R.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,wt.__webglTexture,K)}_=-1},this.readRenderTargetPixels=function(R,G,K,$,W,ct,_t,Ct=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=It.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&_t!==void 0&&(wt=wt[_t]),wt){Pt.bindFramebuffer(F.FRAMEBUFFER,wt);try{let kt=R.textures[Ct],Gt=kt.format,Bt=kt.type;if(!Ht.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ht.textureTypeReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=R.width-$&&K>=0&&K<=R.height-W&&(R.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ct),F.readPixels(G,K,$,W,Ut.convert(Gt),Ut.convert(Bt),ct))}finally{let kt=S!==null?It.get(S).__webglFramebuffer:null;Pt.bindFramebuffer(F.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(R,G,K,$,W,ct,_t,Ct=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=It.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&_t!==void 0&&(wt=wt[_t]),wt)if(G>=0&&G<=R.width-$&&K>=0&&K<=R.height-W){Pt.bindFramebuffer(F.FRAMEBUFFER,wt);let kt=R.textures[Ct],Gt=kt.format,Bt=kt.type;if(!Ht.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ht.textureTypeReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let te=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,te),F.bufferData(F.PIXEL_PACK_BUFFER,ct.byteLength,F.STREAM_READ),R.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ct),F.readPixels(G,K,$,W,Ut.convert(Gt),Ut.convert(Bt),0);let de=S!==null?It.get(S).__webglFramebuffer:null;Pt.bindFramebuffer(F.FRAMEBUFFER,de);let Le=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await gp(F,Le,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,te),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ct),F.deleteBuffer(te),F.deleteSync(Le),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,G=null,K=0){let $=Math.pow(2,-K),W=Math.floor(R.image.width*$),ct=Math.floor(R.image.height*$),_t=G!==null?G.x:0,Ct=G!==null?G.y:0;Jt.setTexture2D(R,0),F.copyTexSubImage2D(F.TEXTURE_2D,K,0,0,_t,Ct,W,ct),Pt.unbindTexture()};let $m=F.createFramebuffer(),jm=F.createFramebuffer();this.copyTextureToTexture=function(R,G,K=null,$=null,W=0,ct=null){ct===null&&(W!==0?(zr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ct=W,W=0):ct=0);let _t,Ct,wt,kt,Gt,Bt,te,de,Le,Me=R.isCompressedTexture?R.mipmaps[ct]:R.image;if(K!==null)_t=K.max.x-K.min.x,Ct=K.max.y-K.min.y,wt=K.isBox3?K.max.z-K.min.z:1,kt=K.min.x,Gt=K.min.y,Bt=K.isBox3?K.min.z:0;else{let Yn=Math.pow(2,-W);_t=Math.floor(Me.width*Yn),Ct=Math.floor(Me.height*Yn),R.isDataArrayTexture?wt=Me.depth:R.isData3DTexture?wt=Math.floor(Me.depth*Yn):wt=1,kt=0,Gt=0,Bt=0}$!==null?(te=$.x,de=$.y,Le=$.z):(te=0,de=0,Le=0);let ge=Ut.convert(G.format),zt=Ut.convert(G.type),Te;G.isData3DTexture?(Jt.setTexture3D(G,0),Te=F.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Jt.setTexture2DArray(G,0),Te=F.TEXTURE_2D_ARRAY):(Jt.setTexture2D(G,0),Te=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,G.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,G.unpackAlignment);let ie=F.getParameter(F.UNPACK_ROW_LENGTH),An=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Sr=F.getParameter(F.UNPACK_SKIP_PIXELS),Cn=F.getParameter(F.UNPACK_SKIP_ROWS),Uo=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Me.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Me.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,kt),F.pixelStorei(F.UNPACK_SKIP_ROWS,Gt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Bt);let Ee=R.isDataArrayTexture||R.isData3DTexture,Xn=G.isDataArrayTexture||G.isData3DTexture;if(R.isDepthTexture){let Yn=It.get(R),mn=It.get(G),bn=It.get(Yn.__renderTarget),Uh=It.get(mn.__renderTarget);Pt.bindFramebuffer(F.READ_FRAMEBUFFER,bn.__webglFramebuffer),Pt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Uh.__webglFramebuffer);for(let Hs=0;Hs<wt;Hs++)Ee&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,It.get(R).__webglTexture,W,Bt+Hs),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,It.get(G).__webglTexture,ct,Le+Hs)),F.blitFramebuffer(kt,Gt,_t,Ct,te,de,_t,Ct,F.DEPTH_BUFFER_BIT,F.NEAREST);Pt.bindFramebuffer(F.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(W!==0||R.isRenderTargetTexture||It.has(R)){let Yn=It.get(R),mn=It.get(G);Pt.bindFramebuffer(F.READ_FRAMEBUFFER,$m),Pt.bindFramebuffer(F.DRAW_FRAMEBUFFER,jm);for(let bn=0;bn<wt;bn++)Ee?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Yn.__webglTexture,W,Bt+bn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Yn.__webglTexture,W),Xn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,mn.__webglTexture,ct,Le+bn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,mn.__webglTexture,ct),W!==0?F.blitFramebuffer(kt,Gt,_t,Ct,te,de,_t,Ct,F.COLOR_BUFFER_BIT,F.NEAREST):Xn?F.copyTexSubImage3D(Te,ct,te,de,Le+bn,kt,Gt,_t,Ct):F.copyTexSubImage2D(Te,ct,te,de,kt,Gt,_t,Ct);Pt.bindFramebuffer(F.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Xn?R.isDataTexture||R.isData3DTexture?F.texSubImage3D(Te,ct,te,de,Le,_t,Ct,wt,ge,zt,Me.data):G.isCompressedArrayTexture?F.compressedTexSubImage3D(Te,ct,te,de,Le,_t,Ct,wt,ge,Me.data):F.texSubImage3D(Te,ct,te,de,Le,_t,Ct,wt,ge,zt,Me):R.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ct,te,de,_t,Ct,ge,zt,Me.data):R.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ct,te,de,Me.width,Me.height,ge,Me.data):F.texSubImage2D(F.TEXTURE_2D,ct,te,de,_t,Ct,ge,zt,Me);F.pixelStorei(F.UNPACK_ROW_LENGTH,ie),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,An),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Sr),F.pixelStorei(F.UNPACK_SKIP_ROWS,Cn),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Uo),ct===0&&G.generateMipmaps&&F.generateMipmap(Te),Pt.unbindTexture()},this.initRenderTarget=function(R){It.get(R).__webglFramebuffer===void 0&&Jt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Jt.setTextureCube(R,0):R.isData3DTexture?Jt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Jt.setTexture2DArray(R,0):Jt.setTexture2D(R,0),Pt.unbindTexture()},this.resetState=function(){E=0,T=0,S=null,Pt.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}};var vn=`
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
`,$n=vn+`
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
`,tf=`
attribute vec3 ma;
varying vec3 vPos,vNormal,vMeta;
void main(){
 vPos=position;vNormal=normal;vMeta=ma;
 gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
}`,jp=$n+`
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
}`,Qp=`
varying vec3 vDirection;
void main(){
 vDirection=position;
 vec4 pos=projectionMatrix*viewMatrix*vec4(cameraPosition+position,1.);
 gl_Position=pos.xyww;
}`,t1=vn+`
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
}`;var{abs:i1,min:Ma,max:io,hypot:wv,atan2:Tv}=Math,so=(i,t)=>wv(i[0]-t[0],i[2]-t[2]),zc=(i,t,e)=>[i[0]+e*t[0],i[1]+e*t[1],i[2]+e*t[2]],s1=(i,t)=>{let e=so(i,t);return[(t[0]-i[0])/e,(t[1]-i[1])/e,(t[2]-i[2])/e]},ef=(i,t)=>i[0]*t[2]-i[2]*t[0],nf=(i,t)=>[i[0]-t[0],i[1]-t[1],i[2]-t[2]],e1=(i,t,e)=>(t[0]-i[0])*(e[2]-i[2])-(t[2]-i[2])*(e[0]-i[0]),eo=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e],Ev=i=>Ma(1,io(0,i)),no=i=>(i=Ev(i),i*i*(3-2*i));function Av(i){let t=(l,c,h)=>{let f=l[c],u=s1(l[io(c-1,0)],l[Ma(c+1,l.length-1)]);f[0]-=u[2]*h,f[2]+=u[0]*h},e=i[8].map(l=>l.slice());for(let l=8;l<=35;l++){let c=4.25*no((l-8)/14)*no((35-l)/9);t(e,l,c)}i[8]=e;let n=i[11];n[4]=i[10][155].slice();for(let l=5;l<11;l++)n[l][0]+=2.34*no((l-4)/4)*no((11-l)/2);for(let l=49;l<67;l++){let c=5.2*no((l-49)/9)*no((67-l)/7);t(n,l,-c)}n.splice(0,4);function s(l,c){for(let h=1;h<c.length;h++){let[f,u]=c[h-1],[d,m]=c[h],x=[0];for(let p=f+1;p<=d;p++)x.push(x.at(-1)+so(l[p-1],l[p]));for(let p=f;p<=d;p++)l[p][1]=u+(m-u)*x[p-f]/x.at(-1)}}let r=i[10],o=i[6],a=i[0];s(o,[[7,o[7][1]],[19,a[2835][1]+.19],[25,o[25][1]]]),s(r,[[119,r[119][1]],[148,2290.97],[155,a[1866][1]+.41],[159,a[1871][1]]]),s(n,[[0,r[155][1]],[6,2290.47],[12,n[12][1]]]),s(n,[[32,n[32][1]],[56,a[1813][1]+.17],[63,a[1806][1]]])}function n1(i,t,[e,n,s]){let r=i[e],o=r[n],a=t[e].width,l=s1(r[n-s],r[n+s]),c=[-l[2],0,l[0]];return{index:e,i:n,s,d:l,c:o,w:a,a:zc(o,c,-a),b:zc(o,c,a)}}function Cv(i,t){let e=i.b,n=t.a,s=i.d,r=t.d,o=so(e,n),a=ef(s,r),l=nf(n,e),c=Math.acos(io(-1,Ma(1,s[0]*r[0]+s[2]*r[2]))),h=M=>i1(a)<.03||!Number.isFinite(M)||M<0?o*.34:Ma(o*.89,io(.76,M*.58)),f=h(-ef(l,r)/a),u=h(-ef(l,s)/a),d=zc(e,s,-f),m=zc(n,r,-u),x=io(12,Math.ceil(o*.9)),p=[];for(let M=0;M<=x;M++){let v=M/x,y=eo(e,d,v),w=eo(d,m,v),E=eo(m,n,v);p.push(eo(eo(y,w,v),eo(w,E,v),v))}let g=[0];for(let M=1;M<p.length;M++)g.push(g[M-1]+so(p[M-1],p[M]));for(let M=1;M<x;M++){let v=g[M]/g[x];p[M][1]=e[1]+(n[1]-e[1])*v}return{points:p,from:i,to:t,angle:c}}function Rv(i){let t=ca.triangulateShape(i.map(e=>new $t(e[0],e[2])),[]);for(let e=0;e<40;e++){let n=new Map,s=new Set,r=!1;for(let o=0;o<t.length&&!s.has(o);o++){let a=t[o];for(let l=0;l<3;l++){let c=a[l],h=a[(l+1)%3],f=a[(l+2)%3],u=Ma(c,h)*i.length+io(c,h),d=n.get(u);if(!d){n.set(u,[o,f]);continue}let[m,x]=d;if(s.has(m)||e1(i[f],i[x],i[c])*e1(i[f],i[x],i[h])>=-1e-8)continue;let p=g=>{let M=nf(i[c],g),v=nf(i[h],g);return(M[0]*v[0]+M[2]*v[2])/(so(i[c],g)*so(i[h],g))};if(!(p(i[f])+p(i[x])>=-1e-8)){t[o]=[f,c,x],t[m]=[f,x,h],s.add(o),s.add(m),r=!0;break}}}if(!r)break}return t.map(e=>e.map(n=>i[n]))}function sf(i,t,e){for(let[n,s,r]of i){let o=s[0]-n[0],a=s[2]-n[2],l=r[0]-n[0],c=r[2]-n[2],h=o*c-a*l;if(i1(h)<1e-8)continue;let f=((t-n[0])*c-(e-n[2])*l)/h,u=(o*(e-n[2])-a*(t-n[0]))/h;if(f>=-1e-5&&u>=-1e-5&&f+u<=1.00001)return n[1]+(s[1]-n[1])*f+(r[1]-n[1])*u}}function r1(i,t){Av(i);let e=[],n=(a,l,c)=>{let h=i[a];h.omit??(h.omit=new Set);for(let f=l+1;f<=c;f++)h.omit.add(f)};function s(a,l,c,h,f,u){let d=i[l][u],m=[[l,c,-1],[l,h,1],...f].map(x=>n1(i,t,x));n(l,c,h);for(let[x,p,g]of f)n(x,g===1?0:p,g===1?p:i[x].length-1);r(a,d,m,i[l].slice(c,h+1),t[l].width)}function r(a,l,c,h,f){let u=p=>Tv(p.c[2]-l[2],p.c[0]-l[0]);c.sort((p,g)=>u(p)-u(g));let d=c.map((p,g)=>Cv(p,c[(g+1)%c.length])),m=d.flatMap(({points:p,from:g})=>[g.c.slice(0,3),...p]),x=Rv(m);e.push({name:a,p:l,ports:c,edges:d,ring:m,faces:x,axis:h,w:f})}s("\u8BFA\u65E5\u6717\u5357",0,2844,2851,[[1,3364,-1]],2847),s("\u8BFA\u65E5\u6717\u4E1C",1,3359,3364,[[6,3,1]],3362),s("\u8BFA\u65E5\u6717\u5317",0,2826,2835,[[6,19,-1]],2830),s("\u53CC\u9F99\u6D77\u5357",0,1581,1591,[[5,7,1]],1588),s("\u53CC\u9F99\u6D77\u5317",0,1519,1529,[[5,60,-1]],1522),s("\u4E94\u82B1\u6D77",0,3692,3697,[[8,3,1]],3694),s("\u6811\u6B63\u5BE8\u5357",0,1866,1874,[[10,155,-1]],1871),s("\u6811\u6B63\u5BE8\u5C94\u53E3",10,148,155,[[11,6,1]],153),s("\u6811\u6B63\u5BE8\u5317",0,1803,1813,[[11,56,-1]],1806);let o=[[1,4,1],[2,5,1],[2,109,-1]].map(a=>n1(i,t,a));return n(1,0,4),n(2,0,5),n(2,109,114),r("\u957F\u6D77\u56DE\u8F66\u9053",i[1][0],o,[],0),e}var ro=3552,oo=-11938,ce=2002.45,Tt=6.64,Bn=(i,t,e)=>[ro-.925*i+.38*e,ce+t,oo+.38*i+.925*e],nt=(i,t,e)=>new O(...Bn(i,t,e)),Ce=(i,t)=>[((ro-i)*.925+(t-oo)*.38)/1.000025,((i-ro)*.38+(t-oo)*.925)/1.000025],ss=(i,t)=>[ro-.925*i+.38*t,oo+.38*i+.925*t],{sin:_n,cos:vi,exp:Pv,abs:Rs,max:xi,min:is,hypot:Iv}=Math;function ae(i,t,e){let n=is(1,xi(0,(e-i)/(t-i)));return n*n*(3-2*n)}var yn=(i,t)=>Pv(-(i*i)/(t*t)),Hc=[[15.62,-22.78,20.9,1.968],[25.37,-14.2,13.35,1.507],[-23.81,-30.84,14.758,2.17],[-25.6,-61.9,11.5,1.918],[31.9,-47.7,17.62,2.87],[43.11,-27.79,13.45,1.89]],zn=i=>-6.55+1.5*_n(i*.093)+.0039*i*i-1.9*yn(i+24,9),rs=i=>17.68-7.81*yn(i-1,12.6)+6.36*yn(i-24,10.71)-10.4*ae(34,54,i),Vc=i=>-70.21+5.14*_n(.097*i)+14.33*ae(16,64,Rs(i))+1.986*_n(.186*i),Sa=(i,t)=>t<0?-60+7.19*ae(-33,-64,i)+2.68*_n(.088*i):55+6.45*vi(.094*i)-25.8*ae(-4,37,i),ao=(i,t)=>{let e=(i-.5)*116-2,n=Vc(e)+(37-Vc(e))*t,s=Sa(n,-1),r=Sa(n,1);return[s+(r-s)*i,n]},lo=(i,t)=>5.58+5.19*yn(i-3.36,18.45)+2.8*yn(i-35,17.5)+1.68*yn(i+35,16)+.28*vi(i*.081+t*.13)+t*(.112*yn(i-.86,15)-.082)-.26*yn(t-8.2,5.6),Ui=i=>7.57+11.4*yn(i-3.1,11.6)+4.2*yn(i+34,11),jn=(i,t)=>{let e=5.47+.65*vi(i*.148+.17*t)+.65*yn(i,13)-1.67*ae(6,14,i)+.32*_n(t*.21);return e+(Tt-e)*ae(23,37,t)},Qe=i=>1.45+13.95*ae(-20,22,i)+1.56*_n((i-15)*.083)*ae(-19,4,i)-5.2*ae(31,66,i),co=i=>.023+(Tt-.023)*ae(-18.4,66,i),os=i=>10.6+1.72*ae(17,46,i),as=i=>-26.9+3.7*_n(i*.068-.6)-3.2*ae(111,140,i),Ze=i=>i<66?Qe(i):Qe(66)+12.32+4.48*_n((i-66)*.088)+5.2*ae(91,135,i),lr=i=>119.8+6.61*yn(i+3,18.9)-.8*_n(i*.104),cr=i=>139.33+7.72*(1-yn(i+3,21.9)),Fi=(i,t)=>Tt+4.63+3.35*yn(i+3.9,21.4)+.43*vi((t-126)*.244)+.52*vi(i*.11+.6);var yi=[5.6,5.4],Dv=[[[-84.4,13.54,266],[-71.2,11.93,255],[-55,10.23,244],[-44.5,8.18,230],[-37,5.34,212],[-35.5,2.4,193],[-34.5,1.1,183],[-31,.28,176.3],[-24,0,172.6],[-18,0,172],[-3,0,172],[12,0,172],[18,0,172.5],[24,.29,176.4],[28,1.01,184.5],[28.5,2.2,194],[26.8,4.2,212],[20.7,6.27,227],[9.1,7.9,239],[-5.8,9.12,247.1],[-29,10.53,252.8],[-52.2,11.94,257],[-69,12.88,264.4],[-84.4,13.54,266]],[[-77.12,12.16,243.32],[-65.4,10.72,230],[-55.7,9.19,212],[-51.8,7.83,192],[-50.3,7.18,177],[-46.3,6.8,166.7],[-39.2,Tt,158.7],[-30.5,Tt,154.9],[-22,Tt,154],[-3,Tt,154],[16,Tt,154],[25,Tt,155.2],[33.8,Tt,159.4],[41.1,6.87,168.3],[44.7,7.2,180],[45,7.98,193],[43.2,8.93,213.5],[36,9.78,232.5],[22.6,10.48,247.8],[3.65,11.28,259.6],[-21.9,11.93,268.3],[-51.3,12.43,270.8],[-73,13.95,274],[-89.99,14.39,279.45]]];function o1(i,t){let e=new Pi(i.map(s=>new O(...s)),!1,"centripetal");e.arcLengthDivisions=t*4;let n=e.getSpacedPoints(t);return n.map((s,r)=>{let o=n[xi(0,r-1)],a=n[is(t,r+1)],l=Math.atan2(a.z-o.z,a.x-o.x);return[s.x,s.y,s.z,l]})}var ls=Dv.map((i,t)=>o1(i,208).slice(t?20:32,t?181:177));function Gc(i,t,e=0){let n=ls[i],s=n.findIndex(l=>l[0]>=-3),r=n[s],o=t-(r[0]+3),a=o<0?-1:1;for(;s+a>=0&&s+a<n.length;s+=a){let l=n[s],c=n[s+a],h=Iv(c[0]-l[0],c[2]-l[2]);if(Rs(o)<=h){let f=Rs(o)/h,[u,d,m,x]=l.map((p,g)=>p+f*(c[g]-p));return[u-_n(x)*e,d,m+vi(x)*e,x]}o-=a*h}throw Error("Outside the terminal loop")}var ho=[[1,-51,-1.81,0,1,6],[1,-31,-2.19,0,1,18],[1,-13.45,-2.54,0,1,9],[1,3.82,-2.54,0,1,22],[1,20.6,-2.31,0,1,37],[1,43.5,-1.55,0,1,12],[1,72,1.61,0,1,31],[1,109,-1.1,0,1,26],[1,-87,-2,0,1,5],[0,-37,-1.8,0,1,28],[0,-17,-2.54,0,1,17],[0,-2,-2.54,0,1,15],[0,14,-2.34,0,1,7],[0,31.5,-1.71,0,1,13],[0,64,1.91,0,1,24],[0,94,-.53,0,1,19],[1,-20,2.38,1,1,32],[1,-7.34,2.38,1,1,16],[1,6.14,2.38,1,1,21],[1,32.4,1.98,1,1,3],[0,48,-1.23,1,1,40],[0,-57,2.2,1,1,8]].map(([i,t,e,n,s,r])=>({level:i,m:t,l:e,type:n,dir:s,id:r,pose:Gc(i,t,e)}));function a1(i,t){t[9].width=t[0].width;let e=(o,a,l)=>o1(o,a).map(([c,h,f],u)=>[...Bn(c,h,f),u<3||u>a-3?0:l]);i[7]=[...i[7].slice(0,26),...e([[66.4,.63,5.2],[58.35,.68,13],[49.4,1.08,27],[42,1.92,46],[38.1,3.34,68],[39.5,4.81,90],[44.7,5.93,111],[50.43,6.48,130],[54.7,6.79,149]],36,-1)],i[9]=e([[-73.14,11.03,224.54],[-71.5,9.82,208],[-68.54,7.5,185],[-64,5.17,156],[-62,3.3,123],[-64,2,93],[-67,1.02,65],[-71,.48,31],[-71,.33,3],[-65,.19,-24],[-52,.16,-41],[-34,.12,-48]],62,-1);let n=i[0][0],s=i[0][1],r=i[9];r[0]=[...n.slice(0,3),-1];for(let o=1;o<=3;o++){let a=ae(1,4,o);for(let l=0;l<3;l++)r[o][l]+=(n[l]+(n[l]-s[l])*o-r[o][l])*(1-a)}for(let o=0;o<41;o++)i[0][o][3]=1;for(let o=0;o<4;o++)r[o][3]=-1;for(let o=26;o<i[7].length;o++)i[7][o][3]=-1}function rf(i,t){if(t<-15||t>161||i<-57||i>54)return 0;let e=0;if(i>-47&&i<53&&t<32){let n=(t-zn(i))/rs(i);n>=0&&n<=1&&(e=lo(i,n*16.08))}return i>=-56&&i<=12&&t<=37&&t>=Ui(i)&&(e=xi(e,jn(i,t))),t>=37&&t<148.65&&i>as(t)&&i<Ze(t)&&(e=Tt),t>=148.65&&t<159.46&&i>-32.9&&i<26.8&&(e=Tt),i>=-35&&i<=32&&t>=lr(i)&&t<=cr(i)&&(e=Fi(i,t)),e}function l1(){let i=new Uint8Array(131072);for(let t=0;t<i.length;t++)i[t]=Math.round(12*rf(t%256*.5-63.75,(t>>8)*.5-79.75));return i}function Wc(i,t){if(i.z>-11772||i.z<-12018||i.y>ce+9.74)return!1;let[e,n]=Ce(i.x,i.z);return e>-20&&e<21&&n>-59&&n<151&&.38*t.x+.925*t.z>.824}function ke(i,t){if(Rs(i-ro)>307||Rs(t-oo)>394)return 400;let[e,n]=Ce(i,t),s=xi(Rs(e+3)-74,Rs(n+8)-67),r=xi(-70-e,e-51,27-n,n-159),o=xi(-79-e,e-57,116-n,n-243),a=xi(-91-e,e-49+.84*xi(n-235,0),212-n,n-282);return is(s,r,o,a)}function c1(i,t,e,n){let[s,r]=Ce(i,t),o=ke(i,t);if(o>47)return e;let a=ae(26,52,s)+ae(-28,-64,s),l=ae(144,182,r),h=xi(0,(r-163)*.112)+a*(1-l)*6.6*ae(10,151,r),f=is(14.6,h+ae(221,275,r)*.72),u=1-ae(4,44,o);return e+=u*(ce-.432+f-e),n&&(n.h=e,u>.07&&(n.w=0,n.q=0)),e}var Ps=i=>-88.78+5.26*_n((i-19)*.0161)+1.904*vi(i*.059)-3.87*yn(i-98,39)-16.65*ae(136,238,i)-24.55*ae(247,321,i),of=i=>ce-2.69+.0252*i+3.68*ae(17,174,i)+3.66*ae(126,302,i)+1.995*ae(226,331,i),Is=i=>(6.28+1.025*_n(i*.077)+.487*vi(i*.168)+6.76*ae(163,251,i)+.342*_n(.382*i+1.14*_n(.165*i))+.144*vi(i*.671))*ae(-145,-95,i);function h1(i,t,e,n){let[s,r]=Ce(i,t);if(r<-151||r>326||s>-62||s<-165)return e;let o=Rs(s-Ps(r))-Is(r);if(o>=10.08)return e;let a=of(r),l=1-ae(273,323,r),c=a-1.62+.11*vi(2.13*s+r)*_n(.517*r)+3.18*ae(-4.72,4.59,o),h=(1-ae(5.04,10.08,o))*l*ae(-151,-105,r);return e+=(c-e)*h,n&&(n.h=e,o<6.37&&r>-138&&r<309&&(n.w=n.w?n.w+(a-n.w)*l:a,n.q=.354+.16*vi(r*.193+s*.14))),e}var kc=new Map,u1=(i,t)=>Math.floor(i/12)*101+Math.floor(t/12);ls.forEach((i,t)=>i.forEach(([e,n,s],r)=>{if(r===0)return;let[o,a,l]=i[r-1],c=e-o,h=s-l,f=1/(c*c+h*h),u={x:o,y:a,z:l,dx:c,dy:n-a,dz:h,inv:f,w:yi[t]};for(let d=-1;d<=1;d++)for(let m=-1;m<=1;m++){let x=u1(o+12*d,l+12*m);kc.has(x)||kc.set(x,[]),kc.get(x).push(u)}}));function f1(i,t,e,n){let[s,r]=Ce(i,t),o=kc.get(u1(s,r));if(!o)return e;let a=20,l=1/0;for(let c of o){let h=s-c.x,f=r-c.z,u=xi(0,is(1,(h*c.dx+f*c.dz)*c.inv)),d=Math.sqrt((h-c.dx*u)**2+(f-c.dz*u)**2)-c.w;a=is(a,d),l=is(l,ce+c.y+c.dy*u-.54+xi(0,d-2.1)*.87)}return e=is(e,l),n&&(n.h=e,n.road=is(n.road,a)),e}var{cos:m1,sin:g1,min:Ta,max:Xc,hypot:Lv}=Math,Qn=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e),Ea=(i,t,e)=>i.map((n,s)=>n+t[s]*e),_i=(i,t)=>Lv(t[0]-i[0],t[2]-i[2]),qc=(i,t)=>i.map((e,n)=>(t[n]-e)/_i(i,t)),x1=([i,,t])=>[t,0,-i],hr=i=>(i=Ta(1,Xc(0,i)),i*i*(3-2*i)),Ni=(i,t)=>Qn(i[0],i[1],t),Aa=(i,t)=>({p:i,tangent:t,offset:e=>Ea(i,x1(t),e)}),af=(i,t,e=1)=>{let n=([l,c,h])=>{let[f,u]=Ce(l,h);return[f,c-ce,u]},s=n(i[Xc(0,t-1)]),r=n(i[Ta(i.length-1,t+1)]),o=e>0?qc(s,r):qc(r,s),a=Aa(n(i[t]),o);return a.offset=l=>Ea(a.p,x1(o),l/Math.sqrt(1.000025)),a},d1=(i,t,e=1)=>{let n=ls[i],[s,r,o,a]=n[t],l=n[Xc(0,t-1)],c=n[Ta(n.length-1,t+1)];return Aa([s,r,o],[e*m1(a),e*(c[1]-l[1])/_i(l,c),e*g1(a)])};function p1(i,t,e,n,s,r,o){let a=i.p,l=e.p,c=Ea(a,i.tangent,s),h=Ea(l,e.tangent,-r),f=[];for(let u=0;u<=o;u++){let d=u/o,m=Qn(Qn(a,c,d),Qn(c,h,d),d),x=Qn(Qn(c,h,d),Qn(h,l,d),d),p=u===0?i:u===o?e:Aa(Qn(m,x,d),qc(m,x)),g=t+(n-t)*hr(d*1.34);f.push([p.offset(-g),p.offset(g)])}return f}var Ca=82,Yc=112,ba=4,lf=33;function v1(i,t){let e=i[0],n=i[9],s=i[7],r=t[0].width,o=[];for(let T=ba;T>0;T--)o.push(af(n,T,-1));for(let T=0;T<=lf;T++)o.push(af(e,T));let a=12,l=o[a+ba],c=4.15,h=(T,S,_,b,A)=>{let P=d1(S,_?0:ls[S].length-1,_?-1:1),I=Aa(l.offset(r+c*(T+.5)),l.tangent);return p1(P,yi[S],I,c/2,b,A,64)},f=[h(0,1,!0,23,22),h(1,0,!0,23.5,16.5),h(2,0,!1,17,18),h(3,1,!1,17,14)],u=o.slice(a+ba).map((T,S)=>{let _=4*c*(1-hr((S/(lf-a))**.9));return[T.offset(r),T.offset(r+_)]}),d=o.slice(0,ba+a+1).map(T=>T.offset(r)),m=Array.from({length:Yc-Ca+1},(T,S)=>d1(1,Ca+S)),x=13,p=m[x],g=4.73,M=p1(af(s,s.length-1),t[7].width,Aa(p.offset(yi[1]+g/2),p.tangent),g/2,16,12,44),v=m.slice(x).map((T,S)=>[T.offset(yi[1]),T.offset(yi[1]+g*(1-hr(S/(m.length-1-x))))]),y=m.slice(0,x+1).map(T=>T.offset(yi[1]));e.openSide=new Map(Array.from({length:lf},(T,S)=>[S+1,-1])),n.openSide=new Map(Array.from({length:ba},(T,S)=>[S+1,1])),Uv(f,M);let w=[wa(d,f[0].map(T=>T[0]),5,18,!0),wa(f[0].map(T=>T[1]),f[1].map(T=>T[0]),39,35),wa(f[1].map(T=>T[1]),f[2].map(T=>T[0]),29,28),wa(f[2].map(T=>T[1]),f[3].map(T=>T[0]),29,21),wa(y,M.map(T=>T[0]),1,23,!0)],E=[...f,u,M,v,...w.map(T=>T.pavement)];return{branches:f,side:d,trunk:u,eastEntry:M,eastSide:y,eastTaper:v,splitters:w,paths:E}}function Uv([i,t,e],n){let s=(r,o,a,l)=>{for(let c=1;c<r.length-1;c++){let h=l*hr(c/o)*(1-hr((c-o)/(a-o)));for(let f of r[c])f[1]+=h}};s(i,19,63,.498),s(t,25,61,.164),s(e,24,62,.131),s(n,18,40,-.29)}function wa(i,t,e,n,s=!1){let r=i.length-1,o=t.length-1,a=(p,g)=>{g=Xc(0,Ta(p.length-1,g));let M=Math.floor(g);return Qn(p[M],p[Ta(M+1,p.length-1)],g-M)};for(let p=0;p<2;p++){let g=i.map(v=>v.slice()),M=t.map(v=>v.slice());for(let v=1;v<r&&!s;v++){let y=(v-e)/(r-e),w=a(M,n+y*(o-n))[1];i[v][1]+=(w-g[v][1])*.5*hr((v-e+21)/23)}for(let v=1;v<o;v++){let y=(v-n)/(o-n),w=a(g,e+y*(r-e))[1];t[v][1]+=(w-M[v][1])*(s?1:.5)*hr((v-n+20)/22)}}let l=[0,1];for(let p=e+1;p<r;p++)l.push((p-e)/(r-e));for(let p=n+1;p<o;p++)l.push((p-n)/(o-n));let c=[...new Set(l)].sort((p,g)=>p-g).map(p=>[a(i,e+p*(r-e)),a(t,n+p*(o-n))]),h=_i(i[e],t[n])*.5,f=Ni([i[e-1],t[n-1]],.5),u=Ni(c[0],.5),d=qc(f,u),m=Array.from({length:17},(p,g)=>{let M=Math.PI*g/16;return Ea(Ni(c[0],.5-.5*m1(M)),d,h*g1(M))}),x=[...i.slice(0,e),...m,...t.slice(0,n).reverse()];return{pavement:c,edge:x,nose:m,cut:[e,n],radius:h}}function y1(i){return i.paths.map(t=>t.map(e=>[...Bn(...Ni(e,.5)),_i(...e)*.5]))}var Ra=22,cf=(i,t)=>Math.floor(i*.0625)*4096+Math.floor(t*.0625),fo=i=>i*i*(3-2*i),uo=i=>Math.max(0,Math.min(1,i));function _1(i){let t=i.meta.roadInfo,e=[],n=new Map;for(let[a,l]of i.meta.roads.entries()){let c=t[a],h=c.width,f=[],u=[],d=l.map(([v,y],w)=>{let E={};i.sample(v,y,E);let[T,S]=l[Math.max(0,w-1)],[_,b]=l[Math.min(l.length-1,w+1)],A=Math.max(.05,Math.hypot(_-T,b-S)),P=(b-S)/A,I=-(_-T)/A,z={},V={};i.sample(v+P*(h+3),y+I*(h+3),z),i.sample(v-P*(h+3),y-I*(h+3),V);let X=Math.max(E.w,V.w,z.w)+(h<3?1.64:2.16);return f.push(X),u.push(z.h-V.h),Math.max(E.h,X)}),m=d.map((v,y)=>{let w=0,E=0;for(let T=-20;T<=20;T++){let S=Math.exp(-T*T/(h<3?21:74));w+=d[Math.min(d.length-1,Math.max(0,y+T))]*S,E+=S}return w/E});for(let v=0;v<2;v++){let y=v===0?1:-1;for(let w=v===0?1:m.length-2;w>=0&&w<m.length;w+=y){let E=w-y,T=(h<3?.154:.1009)*Math.hypot(l[w][0]-l[E][0],l[w][1]-l[E][1]);m[w]=Math.min(m[E]+T,m[w])}}for(let v=0;v<m.length;v++)m[v]=Math.max(m[v],f[v]);for(let v=1;v<m.length;v++)m[v]=Math.max(m[v],m[v-1]-.534);for(let v=m.length-2;v>=0;v--)m[v]=Math.max(m[v],m[v+1]-.534);for(let v=0;v<5;v++)for(let y=1;y<m.length-1;y++)m[y]=Math.max(f[y],m[y]*.39+m[y-1]*.305+m[y+1]*.305);let x=l.map(([v,y],w)=>{let E=0;for(let T=-4;T<=4;T++)E+=u[Math.min(u.length-1,Math.max(0,w+T))];return[v,m[w]+.52,y,E>0?-1:1]});for(let v of[0,x.length-1]){let y=x[v],w=9,E=null;for(let T of e)for(let[S,_,b]of T){let A=(S-y[0])**2+(b-y[2])**2;A<w&&(E=_,w=A)}if(E!==null){let T=v===0?1:-1,S=E-y[1],_=Math.min(x.length,12);for(let b=0;b<_;b++)x[v+T*b][1]+=S*fo(1-b/_)}}for(let[v,y]of x.entries()){let w=1e4,E;for(let _=-1;_<=1;_++)for(let b=-1;b<=1;b++){let A=n.get(cf(y[0]+_*16,y[2]+b*16));if(A)for(let P of A){let I=(y[0]-P.p[0])**2+(y[2]-P.p[2])**2;I<w&&(w=I,E=P)}}if(!E)continue;let T=Math.sqrt(w)-h-E.w,S=1-fo(uo(T/13));y[1]+=S*(E.p[1]-y[1]),T<2.2&&(y[3]=0)}let p=[0],g=x.length-1;for(let v=1;v<=g;v++){let y=x[v-1],w=x[v];p.push(p[v-1]+Math.hypot(w[0]-y[0],w[2]-y[2]))}let M=Math.max(h<3?.159:.128,Math.abs(x[0][1]-x[g][1])/p[g]+.001);for(let v=1;v<g;v++){let y=x[v-1],w=x[v],E=x[g],T=(p[v]-p[v-1])*M,S=(p[g]-p[v])*M,_=Math.min(y[1]+T,E[1]+S),b=Math.max(y[1]-T,E[1]-S);w[1]=Math.min(_,Math.max(b,f[v]+.24,w[1]))}for(let v=0;v<4;v++)for(let y=1;y<g;y++){let w=x[y],E=x[y-1],T=x[y+1],S=(p[y]-p[y-1])/(p[y+1]-p[y-1]);w[1]+=(E[1]+(T[1]-E[1])*S-w[1])*.54}for(let v of x){let y=cf(v[0],v[2]);n.has(y)||n.set(y,[]),n.get(y).push({p:v,w:h})}e.push(x)}a1(e,t),i.forks=r1(e,t),i.junction=v1(e,t);let s=new Map,r=i.forks.flatMap(a=>a.edges.map(l=>l.points.map(c=>[...c,1.54])));for(let[a,l]of[...e,...y1(i.junction),...r].entries()){let c=t[a]?.width;for(let h=1;h<l.length;h++){let[f,u,d]=l[h-1],[m,x,p]=l[h],g=m-f,M=p-d,v=1/(g*g+M*M+1e-5),y={x:f,y:u,z:d,dx:g,dy:x-u,dz:M,inv:v,width:c??Math.max(l[h-1][3],l[h][3])+.56,join:!c},w=c?Ra:y.width+7;for(let E=Math.floor((Math.min(f,m)-w)/16);E<=Math.floor((Math.max(f,m)+w)/16);E++)for(let T=Math.floor((Math.min(d,p)-w)/16);T<=Math.floor((Math.max(d,p)+w)/16);T++){let S=E*4096+T;s.has(S)||s.set(S,[]),s.get(S).push(y)}}}let o=[];for(let a=0;a<e.length;a++)for(let l of["entry","exit"]){let c=e[a];if(!t[a][l])continue;let h=l==="entry",f=h?c[0]:c.at(-1),u=h?c[1]:c.at(-2),d=f[0],m=f[1],x=f[2],p=Math.hypot(d-u[0],x-u[2]);o.push({x:d,y:m,z:x,ux:(d-u[0])/p,uz:(x-u[2])/p})}i.ports=o,i.roads=e,i.roadCells=s,i.walks=Fv(i)}function M1(i,t,e,n,s){if(e>357&&e<2050&&t<300)for(let d of i.ports){let m=(t-d.x)*d.ux+(e-d.z)*d.uz;if(m<1||m>75)continue;let x=Math.abs((t-d.x)*d.uz-(e-d.z)*d.ux),p=fo(uo((35-x)/27))*fo(uo((m-1)/9))*fo(uo((75-m)/37)),g=d.y+9.57+.175*m+1.416*Math.sin(m*.117+x*.14);n+=p*Math.max(0,g-n),s&&(s.h=n)}let r=i.roadCells.get(cf(t,e));if(!r)return n;let o=Ra*Ra,a=0,l=4,c=1/0;for(let d=0;d<r.length;d++){let m=r[d],x=t-m.x,p=e-m.z,g=uo((x*m.dx+p*m.dz)*m.inv),M=x-m.dx*g,v=p-m.dz*g,y=M*M+v*v;y<(m.width+.63)**2&&(c=Math.min(c,m.y+m.dy*g-(m.join?.74:.148))),!(y>=o)&&(o=y,a=m.y+m.dy*g,l=m.width)}if(o>=Ra*Ra)return n;let h=Math.sqrt(o)-l,f=uo((14.35-h)*.1),u=Math.min(c,n+(a-.438-n)*fo(f));return s&&(s.h=u,s.road=h),u}function Fv(i){let t=[],e={},n=([s,r])=>(i.sample(s,r,e),e.road>=1.43);for(let s of i.meta.walks){if(s.filter(n).length<s.length*.24)continue;let r=[],o=()=>{r.length>1&&t.push(r),r=[]};for(let a=0;a<s.length;a++){let l=s[a],c=n(l);if(a&&c!==!!r.length){let h=s[a-1],f=l;for(let u=0;u<9;u++){let d=[(h[0]+f[0])*.5,(h[1]+f[1])*.5];n(d)===c?f=d:h=d}r.push(c?f:h)}c?r.push(l):o()}o()}return t}var tn=[{x:576,z:-807,y:2433,h:22.6,r:111,pearl:!0},{x:2415,z:-415,y:2353,h:24.5,r:143,pearl:!1}];function Re(i,t){let e=t-i.x;return i.z+.00112*e*e+Math.sin(e*.114)*1.9+Math.sin(e*.049)*2.6+(i.pearl?Math.sin(.083*e+1.74)*4.52:Math.sin(.058*e-1.1)*2.16)+.75*Math.sin(.442*e+1.5)+.63*Math.cos(.247*e)}function ti(i,t){let e=t-i.x;return(i.pearl?.52:.4)+.23*Math.sin(e*.192+.72)+.133*Math.cos(e*.378-.07)+.22*Math.sin(e*.73+1.41)+.14*Math.cos(e*1.179)+.084*Math.sin(e*2.28)}function Ds(i,t,e){let n=(e-i)/(t-i);return n=n<0?0:n>1?1:n,n*n*(3-2*n)}function S1(i,t,e,n,s){let r=Math.abs(t-i.x);if(r>=i.r+5)return n;let o=Re(i,t)-e;if(o<-16||o>36)return n;let a=Ds(i.r+5,i.r-2,r)*Ds(-16,-7,o)*Ds(36,26,o),l=ti(i,t),c=i.y,h=c+.15+.22*Math.sin(t*.22),f=c+.14-.44*l+.16*Math.sin(t*.78),u,d;if(o<=-2.66){let m=(1-Ds(.02,.36,l))*(1-Ds(3,10,-o));u=f-.62+m*1.34+.19*Math.cos(t*.42+e*.898),d=h+.016*-o}else u=c-.62-i.h*Ds(-2.66,.97,o)-.96*Ds(10,29,o),d=o<11?u-.12:c-i.h-.04+.25*Math.cos(.192*t+.04*o),o>11&&(u=c-i.h-.64-.89*Ds(13,32,o));return s&&(s.w=s.w?s.w+(d-s.w)*a:d,s.q=Math.max(s.q,.83*a)),n+(u-n)*a}function b1(i){let t=new Int16Array(i.buffer,i.byteOffset,i.byteLength/2),e=0;return Array.from({length:12},()=>{let n=t[e++],s=new Float32Array(n*10);for(let r=0;r<n*10;r++){let o=r%10;if(s[r]=t[e++]/(o===8?1:o===3||o===7?64e3:16e3),o===8&&s[r]>=0){let a=s[r]<4?.91:.78;s[r-5]*=a,s[r-1]*=a}}return s})}var Nv=vn+`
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
}`,Ov=$n+`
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
}`,w1=240;function Bv(i){let t=new mi,e=[],n=[],s=[],r=[],o=[];for(let a=0,l=0;a<i.length;a+=10,l+=4){for(let c=0;c<4;c++)e.push(c===0||c===3?-.5:.5,c<2?-.5:.5,0),n.push(...i.subarray(a,a+4)),s.push(...i.subarray(a+4,a+8)),r.push(i[a+8],i[a+9]);o.push(l,l+1,l+2,l,l+2,l+3)}t.setIndex(o);for(let[a,l,c]of[["position",e,3],["startA",n,4],["endB",s,4],["tuft",r,2]])t.setAttribute(a,new oe(l,c));for(let a of["origin","species"])t.setAttribute(a,new xn(new Float32Array(w1*4),4).setUsage(Iu));return t.instanceCount=0,t}var Zc=class{constructor(t,e){this.mat=t.material(Nv,Ov,{side:qe}),this.group=new We,t.world.add(this.group),this.models=e.map(n=>{let s=new fe(Bv(n),this.mat);return s.frustumCulled=!1,s.renderOrder=1,this.group.add(s),s}),this.last=new O(1e5,1e5,1e5)}update(t){let e=t.camera.position,n=t.seasonMix.w>.72;if(!(this.last.distanceToSquared(e)<5&&n===this.winter)){this.last.copy(e),this.winter=n;for(let s of this.models)s.geometry.instanceCount=0;for(let s of t.forest.group.children){let r=s.geometry;if(r.boundingSphere.distanceToPoint(e)>47)continue;let o=r.attributes.origin.array,a=r.attributes.species.array;for(let l=0;l<o.length;l+=4){let c=o[l+3],h=Math.min(26,Math.max(9.5,1.71*c))*1.16+3.6;if((o[l]-e.x)**2+(o[l+1]+c*.46-e.y)**2+(o[l+2]-e.z)**2>h*h)continue;let f=a[l];n&&f>=4&&f<10&&a[l+1]<.78&&(f=10+Math.floor(a[l+1]*131.3)%2);let u=this.models[f].geometry;if(u.instanceCount>=w1)continue;let d=u.instanceCount++*4;u.attributes.origin.array.set(o.subarray(l,l+4),d),u.attributes.species.array.set(a.subarray(l,l+4),d)}}for(let s of this.models){let r=s.geometry;s.visible=r.instanceCount>0,s.visible&&(r.attributes.origin.needsUpdate=!0,r.attributes.species.needsUpdate=!0)}}}};var St=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),mt=(i,t,e)=>(e=St((e-i)/(t-i)),e*e*(3-2*e)),Wt=(i,t,e)=>i+(t-i)*e,kn=(i,t,e,n)=>Wt(i,t,1-Math.exp(-n*e)),Vn=Math.PI/180;function ee(i){let t=i|0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var po=new Float32Array(512*512),zv=ee(135);for(let i=0;i<po.length;i++)po[i]=zv();function re(i,t){let e=Math.floor(i),n=Math.floor(t),s=e+1&511,r=e&511,o=(n&511)*512,a=(n+1&511)*512,l=i-e,c=t-n;return l=l*l*(3-2*l),c=c*c*(3-2*c),Wt(Wt(po[o+r],po[o+s],l),Wt(po[a+r],po[a+s],l),c)}async function T1(i){let t=["trees","sunny","cloud","dusk","earth","earthn","stone","stonen","leaf","bark","moss","noise","canopy","cliff","light","pebble","sprays","boards","irradiance","ysj"],e=0;async function n(f,u){let d="assets/"+f,m=await fetch(d);if(!m.ok)throw Error("\u8D44\u6E90\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6 "+f);let x=await u(m);return i(.07+.68*++e/(t.length+5)),x}let s=f=>n(f+".bin",async u=>{let d=await u.arrayBuffer();return new Uint8Array(d)[0]!=31?new Uint8Array(d):new Uint8Array(await new Response(new Blob([d]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}),[r,o,a,l,c,h]=await Promise.all([n("valley.json",f=>f.json()),s("ridges"),s("valley"),s("shores"),s("limbs"),Promise.all(t.map(f=>n(f+".webp",async u=>{let d=await u.blob();if(typeof document>"u")return["t"+f,{value:{image:await createImageBitmap(d)}}];let m=new Image,x=URL.createObjectURL(d);m.src=x;try{await m.decode()}finally{URL.revokeObjectURL(x)}let p=new dn(m);return p.wrapS=p.wrapT=Or,(f==="trees"||f==="sprays"||f==="boards"||f==="irradiance"||f==="ysj")&&(p.wrapS=p.wrapT=ui),(f==="sunny"||f==="cloud"||f==="dusk")&&(p.wrapT=ui),f==="ysj"&&(p.premultiplyAlpha=!0),p.needsUpdate=!0,p.anisotropy=f==="stone"||f==="bark"||f==="earth"?4:1,["t"+f,{value:p}]})))]);return{limbs:b1(c),data:new Ia(r,o,a,l),textures:Object.fromEntries(h)}}function Pa(i,t,e,n){let s=new Int16Array(e*n),r=t,o=t+s.length,a=0;for(let l=0;l<n;l++){let c=0;for(let h=0;h<e;h++)s[a++]=c=c+(i[r++]|i[o++]<<8)<<16>>16}return s}function Jc(i,t,e,n,s){return Wt(Wt(i[t],i[t+1],n),Wt(i[t+e],i[t+e+1],n),s)}var Ia=class{constructor(t,e,n,s){this.meta=t,this.far=Pa(e,0,1025,1793);let r=769*2049;this.base=Pa(n,0,769,2049),this.river=Pa(n,2*r,769,2049),this.rapids=n.subarray(4*r);let o=0;this.detail=t.detail.map(([a,l,c,h,f])=>{let u=1+(c-a)/f,d=1+(h-l)/f,m=u*d,x=Pa(s,o,u,d),p=Pa(s,o+2*m,u,d),g=s.subarray(o+m*4,o+m*5);return o+=5*m,{x:a,z:l,r:c,b:h,w:u,y:x,a:p,q:g,scale:1/f}}),_1(this),this.lakes=t.lakes.map(([a,l,c,h,f])=>{let u=1/0,d=-1/0,m=1/0,x=-1/0;for(let[p,g]of f)u=Math.min(u,p),d=Math.max(d,p),m=Math.min(m,g),x=Math.max(x,g);return{id:a,y:l,d:c,title:h,points:f,minX:u,maxX:d,minZ:m,maxZ:x}})}sample(t,e,n){n&&(n.road=99);let s=(t+3072)*.0625,r=(e+13824)*.0625,o=Math.min(s,r,768-s,2048-r),a=0;if(o<35){let d=St(t/32+512,.001,1023.999),m=St(e/32+768,.001,1791.999);if(a=Jc(this.far,(m|0)*1025+(d|0),1025,d-(d|0),m-(m|0))*.5,o<=0)return n&&(n.h=a,n.w=n.q=0),a}let l=769,c=(r|0)*l+(s|0);s-=s|0,r-=r|0;let h=2800+.05*Jc(this.base,c,l,s,r);o<35&&(h=Wt(a,h,mt(0,35,o)));let f=this.river,u=this.rapids;if(t>=-1280&&t<=5696&&e>=-12288&&e<=17792)for(let d=0;d<this.detail.length;d++){let m=this.detail[d];if(!(t<m.x||t>=m.r||e<m.z||e>=m.b)){s=(t-m.x)*m.scale,r=(e-m.z)*m.scale,l=m.w,c=(r|0)*l+(s|0),s-=s|0,r-=r|0,h+=.05*Jc(m.y,c,l,s,r),f=m.a,u=m.q;break}}if(n){n.h=h,n.w=0,n.q=0;let d=c+(s>=.5?1:0)+(r>=.5?l:0);if(f[d]>-31e3){let m=Jc(f,c,l,s,r);n.w=2600+.025*(Math.abs(m-f[d])>500?f[d]:m),n.q=u[d]/255}}if(e<-340&&e>-900){let d=t<1480?tn[0]:tn[1];Math.abs(t-d.x)<d.r+6&&Math.abs(e-d.z)<87&&(h=S1(d,t,e,h,n),n&&(n.h=h))}return this.roadCells&&e<-11543&&e>-12161&&t>3244&&t<3860&&(h=c1(t,e,h,n)),t>-879&&t<5280&&e>-12120&&e<13157&&this.roadCells&&(h=M1(this,t,e,h,n),e<-11540&&e>-11868&&t>3490&&t<3830&&(h=f1(t,e,h,n))),e<-11630&&e>-12162&&t>3526&&t<3834&&this.roadCells&&(h=h1(t,e,h,n)),h}floor(t,e){let n={};return this.sample(t,e,n),Math.max(n.h,n.w)}surface(t,e){let n={};if(this.sample(t,e,n),e<-340&&e>-1010){let o=tn[t<1480?0:1];if(Math.abs(t-o.x)<o.r+35&&e>o.z-138&&e<o.z+36&&n.w<o.y-13)return o.y-o.h}if(n.w&&n.w>n.h-.8)return n.w;if(t>3270&&t<3990&&e>-12229&&e<-11539)return of(St(Ce(t,e)[1],-121,311));let{target:s,dist:r}=this.nearest(t,e);return Math.hypot(t-576,e+825)<229?e<-807?2410.4:2433:Math.hypot(t-2415,e+426)<246?e<-415?2328.5:2353:s.y}nearest(t,e){let n,s=1/0;for(let r of this.lakes){let o=Math.hypot(t-St(t,r.minX,r.maxX),e-St(e,r.minZ,r.maxZ));o<s&&(s=o,n=r)}return{target:n,dist:s}}};var kv=vn+`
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
}`,Vv=`
varying float alpha;varying vec3 tone;
void main(){
 float m=1.-smoothstep(.18,.49,length(gl_PointCoord-.5));
 gl_FragColor=vec4(tone,m*alpha);
}`,Kc=class{constructor(t){let e=ee(781),n=t.material(kv,Vv,{transparent:!0,depthWrite:!1});this.items=tn.map(s=>{let r=[],o=[],a=[];for(let h=0;h<59500;h++){let f=s.x+(e()-.5)*2*s.r;if(ti(s,f)<.17&&e()<.83)continue;let u=s.y-s.h+.19;if(e()<.384){let M=.153+e()*.583,v=Re(s,f)-(s.pearl?11.41:9.6)*Math.sqrt(M)-e()*2.08,y=s.h*(1-M),w=-(.64+e()*7.65),E=(w+Math.sqrt(w*w+2*9.81*y))/9.81;r.push(f,u+y,v),o.push((e()-.5)*4.93,w,-1.72-4.49*e(),E),a.push(e(),e()*.79);continue}let d=Re(s,f)-(s.pearl?21.5:18.24)+2.49*e()-e()*5.12,m=e()<.23,x=m?1.45+e()*3.02:.16+e()*.44,p=1.07+6.68*e(),g=(p+Math.sqrt(p*p+2*9.81*x))/9.81;r.push(f,u+x,d+(m?2.68:0)),o.push((e()-.5)*6.61,p,-.87-4*e(),g),a.push(e(),e())}let l=new ze;l.setAttribute("position",new oe(r,3)),l.setAttribute("launch",new oe(o,4)),l.setAttribute("life",new oe(a,2)),l.computeBoundingSphere(),l.boundingSphere.radius+=16;let c=new na(l,n);return c.renderOrder=3,t.world.add(c),c})}update(t,e){for(let n of this.items){let s=n.geometry,r=s.boundingSphere;n.visible=t.distanceToSquared(r.center)<(r.radius+296)**2,n.visible&&s.setDrawRange(0,Math.round(s.attributes.position.count*[.38,.643,.878,1][e]))}}};var U=(i,t=1)=>[(i>>>16&255)*t/255,(i>>>8&255)*t/255,(i&255)*t/255],Nt=(i,t)=>[i[0]*t,i[1]*t,i[2]*t],Pe=(i,t,e)=>new O(i,t,e);var E1=U(8554635),Mi=U(15657694),mo=U(15908707),go=U(11186870),Da=U(7433315);function A1(i,t,e,n,s,r){let o,a,l=s.width,c=l>3.77,h=r===8||r===10||r===11,f=U(11179642),u=U(9604998),d=x=>{let[p,g,M]=t[x],[v,,y]=t[Math.max(0,x-1)],[w,,E]=t[Math.min(t.length-1,x+1)],T=Math.max(.1,Math.hypot(w-v,E-y));return(S,_)=>Pe(p+S*(E-y)/T,g+_,M-S*(w-v)/T)},m=i.range;for(let x=e;x<=n;x++){let[p,g,M,v]=t[x],y=d(x),w=c&&v!==0;if(o&&!t.omit?.has(x)){let E=(b,A,P,I,z=3)=>i.quad(o(b,P),o(A,P),y(A,P),y(b,P),I,z),T=(b,A,P,I,z)=>i.quad(o(b,A),o(b,P),y(b,P),y(b,A),I,z),S=t.openSide?.get(x),_=S?.935:.958+.093*re(p*.032,M*.032);if(h)E(-l,l,0,Nt(f,_),9);else{let b=[-1,_,l],A=[1,_,l];i.quad(o(-l,0),o(l,0),y(l,0),y(-l,0),b,16,A,A,b)}for(let b of[-1,1])b!==S&&(h||E(b*(l-.665),b*(l-.51),.036,Mi),E(b*l,b*(l+.58),-.057,u,9),T(b*(l+.58),-.057,-1.41,Da,15),!(a===0||v===0)&&(T(b*(l+.45),.01,-2.25,Da,15),T(b*l,.084,-.175,Da,9),E(b*l,b*(l+.47),.085,go)));if(w&&(x%2===0||r===3||r===4)&&E(-.082,.082,.039,mo),v&&a&&(!h||r===11)){let b=(l+.16)*v;T(b,.527,.817,go,3),E(b-.129,b+.109,.829,Mi),i.fast||(T(b-.053*v,.57,.687,U(7436926),3),i.quad(o(b,.12),o(b,.8),o(b-.137,.8),o(b-.137,.12),U(6187371),3),T(b-.107*v,.093,.157,U(8357252),3))}}o=y,a=v}if(i.flush(),r===9&&n===t.length-1){let x=d(n),p=t[n],g=t[n-1],M=Math.hypot(p[0]-g[0],p[2]-g[2]),v=(w,E,T=0)=>x(w,T).add(Pe(E*(p[0]-g[0])/M,E*(p[1]-g[1])/M,E*(p[2]-g[2])/M)),y=(w,E,T,S,_,b,A=3)=>i.quad(v(w,T,_),v(E,T,_),v(E,S,_),v(w,S,_),b,A);for(let w=-4;w<=4;w++)y(w*.84-.212,w*.84+.212,-4.69,-1.55,.044,Mi);y(-l+.6,l-.6,-6.21,-5.86,.05,Mi),y(-l-.58,l+.58,0,.44,.019,U(9277578),9),i.quad(v(-l-.58,.44,.019),v(l+.58,.44,.019),v(l+.58,1.73,-.156),v(-l-.58,1.73,-.156),U(9013892),9);for(let w=-4.32;w<=4.33;w+=1.44)i.beam(v(w,.31,.012),v(w,.31,.704),.104,.091,U(4278337),3,8),i.beam(v(w,.31,.536),v(w,.31,.633),.102,.099,mo,3,8),i.beam(v(w,.31,.709),v(w,.31,.742),.097,.071,go,24,8);i.flush()}if(!(i.fast||h||!c)){i.range=407;for(let x=e;x<n;x+=2){let p=t[x][3];if(!p||!t[x+1][3]||t.omit?.has(x+1))continue;let g=d(x),M=(l+.15)*p;if(i.beam(g(M,.084),g(M,.848),.093,.093,U(9344919),3,4),x%4===0&&(i.beam(g(M,.83),g(M,1.205),.054,.053,Mi,3,4),i.beam(g(M,1.078),g(M,1.214),.065,.066,mo,3,4)),x%10===0&&!t.openSide?.get(x+1)){let v=-(l+.62)*p;i.beam(g(v,-.56),g(v,.404),.093,.093,Mi,3,4),i.beam(g(v,.28),g(v,.447),.105,.105,U(10303780),3,4)}}i.flush(),i.range=m}}function C1(i,t){let{x:e,y:n,z:s,ux:r,uz:o}=t,a=(u,d,m)=>Pe(e+u*o+r*m,n+d,s-u*r+o*m),l=U(1054491),c=U(2698797),h=U(9275521),f=(u,d,m)=>{let x=d*Math.PI/26;return a(u*Math.cos(x),2.69+.838*u*Math.sin(x),m)};for(let u=0;u<26;u++){let d=Nt(h,u%2?.957:1.03);i.quad(f(4.59,u,-.46),f(4.59,u+1,-.46),f(5.91,u+1,-.46),f(5.91,u,-.46),d,15),i.quad(f(4.59,u,-.46),f(4.59,u+1,-.46),f(4.59,u+1,10),f(4.59,u,10),c,9),i.quad(f(5.91,u,-.46),f(5.91,u+1,-.46),f(5.91,u+1,12),f(5.91,u,12),h,15),i.tri(a(0,2.68,6.3),f(4.59,u,6.3),f(4.59,u+1,6.3),l)}for(let u of[-1,1]){i.quad(a(u*4.59,-.32,-.46),a(u*4.59,2.69,-.46),a(u*5.91,2.69,-.46),a(u*5.91,-.32,-.46),h,15),i.quad(a(u*4.59,-.3,-.46),a(u*4.59,2.69,-.46),a(u*4.59,2.69,9),a(u*4.59,-.3,9),c,9),i.quad(a(u*5.91,-1,-.46),a(u*5.91,2.69,-.46),a(u*5.91,2.69,12),a(u*5.91,-1,12),h,15),i.quad(a(u*5.91,-11,-.45),a(u*5.91,2.69,-.45),a(u*9.81,.32,-3.2),a(u*9.81,-11,-3.2),h,15),i.quad(a(u*9.81,-11,-3.2),a(u*9.81,.32,-3.2),a(u*9.81,1.82,9),a(u*9.81,-11,9),h,15),i.quad(a(u*5.91,2.69,-.45),a(u*9.81,.32,-3.2),a(u*9.81,1.82,9),a(u*5.91,2.69,9),h,15);for(let d=0;d<8;d++){let m=.082+d*.271;i.quad(a(u*4.64,m,-.49),a(u*5.224,m+.204,-.49),a(u*5.224,m+.479,-.49),a(u*4.64,m+.275,-.49),d%2===0?U(3619114):U(14789433),3)}for(let d=1;d<6;d+=2)i.beam(a(u*3.52,4.9,d),a(u*3.52,4.9,d+.869),.072,.072,U(16772524),7,5)}i.quad(a(-4.59,-.16,6.3),a(4.59,-.16,6.3),a(4.59,2.7,6.3),a(-4.59,2.7,6.3),l),i.quad(a(-4.59,0,-.42),a(4.59,0,-.42),a(4.59,.016,6.36),a(-4.59,.016,6.36),E1,9,E1,l,l);for(let u of[-3.83,0,3.83]){let d=u===0?mo:Mi;i.quad(a(u-.086,.034,-.31),a(u+.086,.034,-.31),a(u+.086,.04,6.29),a(u-.086,.04,6.29),d,3,d,c,c)}}function R1(i,t){let{faces:e,edges:n,axis:s,w:r}=t,o=t.ports.every(p=>p.w<2.6);for(let[p,g,M]of e)i.tri(Pe(...p),Pe(...g),Pe(...M),o?U(11179642):[0,.958,4.4],o?9:16);let{min:a,max:l,hypot:c,floor:h}=Math,f=(p,g,M)=>p.slice(0,3).map((v,y)=>v+(g[y]-v)*M),u=(p,g)=>c(p[0]-g[0],p[2]-g[2]),d=(p,g=.043)=>{let M=sf(e,p[0],p[2]);return Pe(p[0],(M??p[1])+g,p[2])},m=(p,g,M,v)=>[p[0]+M*g,p[1],p[2]+v*g];function x(p,g,M,v){let y=u(p,g);if(y<.001)return;let w=(p[2]-g[2])/y,E=(g[0]-p[0])/y,T=(_,b)=>d(m(_,v*b/2,w,E)),S=Math.ceil(y/.76);for(let _=0;_<S;_++){let b=f(p,g,_/S),A=f(p,g,(_+1)/S);i.quad(T(b,-1),T(b,1),T(A,1),T(A,-1),M,3)}}if(r>3.77)for(let p=1;p<s.length;p+=2)x(s[p-1],s[p],mo,.161);for(let{points:p,from:g,to:M,angle:v}of n){let y=L=>{let H=p[l(L-1,0)],k=p[a(p.length-1,L+1)],J=u(H,k),j=p[L],rt=(k[2]-H[2])/J,Et=(H[0]-k[0])/J;return L===0&&(rt=-g.d[2],Et=g.d[0]),L===p.length-1&&(rt=M.d[2],Et=-M.d[0]),(xt,q)=>{let Y=m(j,xt,rt,Et);return xt<0?d(Y,q):Pe(Y[0],Y[1]+q,Y[2])}},w=g.w>2.6&&M.w>2.6,E=v>2.24&&!o,T=y(0),S=0;for(let L=1;L<p.length;L++){let H=y(L),k=(rt,Et,xt,q,Y)=>i.quad(T(rt,xt),T(Et,xt),H(Et,xt),H(rt,xt),q,Y),J=(rt,Et,xt,q,Y)=>i.quad(T(rt,xt),T(rt,Et),H(rt,Et),H(rt,xt),q,Y);(w||g.w>2.6&&L<p.length*.62||M.w>2.6&&L>p.length*.38)&&k(-.665,-.51,.046,Mi,3);let j=v<1.08?.26:.51;J(j,-3.1,.071,Da,15),J(0,-.21,.073,Da,9),k(0,j,.073,E?go:v<1.08&&L%4<2?mo:U(10263701),9),E&&(J(.171,.532,.821,go,24),k(.055,.277,.825,Mi,3),u(p[L],p[S])>3.46&&(i.beam(H(.17,.073),H(.17,.834),.083,.078,go,3,4),S=L)),T=H}if(!w||v>1.03)continue;let _=-g.d[0]-M.d[0],b=-g.d[2]-M.d[2],A=c(_,b),P=_/A,I=b/A,z=p[0];for(let L of p)(L[0]-z[0])*P+(L[2]-z[2])*I>0&&(z=L);let V=(L,H)=>m(m(z,L,P,I),H,-I,P),N=1;for(;N<14;N+=.5){let L=V(N,0);if(!sf(e,L[0],L[2])||s.some(H=>u(H,L)<2.68))break}if(N<4)continue;let X=a(1.28,N*.15);for(let L of[-1,1])x(V(.6,X*L),V(N,0),Mi,.165);for(let L=1.41;L<N-2.14;L+=1.62){let H=X*(N-L)/(N-.6);for(let k of[-1,1])x(V(L,H*k),V(L+.6,0),Mi,.207)}}i.flush()}var{cos:Si,sin:Ls,PI:ur}=Math;function Us(i,t,e){let n=ee(713042);function s(a,l,c,h,f,u,d,m,x){let p=Si(h),g=Ls(h),M=c*m,v=(N,X,L)=>t(a+N*M*p+L*c*g,X*c-.039,l+L*c*p-N*M*g),y=U(f),w=U(n()<.54?2107188:3687763),E=U(2235417),T=U(12288091),S=U(n()<.38?14868441:2303272),_=U(d||f),b=(N,X,L,H,k)=>i.beam(v(...N),v(...X),L*M,H*M,k,1,7),A=(N,X,L,H,k)=>({u:N,y:X,d:L,rx:H,rz:k}),P=(N,X,L=9)=>{i.fast&&(L=Math.min(L,5));let H;for(let k of N){let J=[];for(let j=0;j<L;j++){let rt=2*ur*j/L,Et=v(k.u+k.rx*Si(rt),k.y,k.d+k.rz*Ls(rt));J.push([Et,Nt(X,.688+.206*Si(rt-.56)+.132*k.y)])}if(H)for(let j=0;j<L;j++){let rt=(j+1)%L;i.quad(H[j][0],H[rt][0],J[rt][0],J[j][0],H[j][1],1,H[rt][1],J[rt][1],J[j][1])}H=J}};function I(N,X,L,H,k,J,j,rt=4){if(i.fast){if(H<.093)return;rt=2}let Et=[];for(let xt=0;xt<=rt;xt++){let q=(xt/rt-.5)*ur;Et.push(A(N,X+k*Ls(q),L,H*Si(q),J*Si(q)))}P(Et,j,8)}let z=v(.01,.009,0);for(let N=0;N<12;N++){let X=ur*N/6,L=ur*(N+1)/6,H=U(3224632),k=U(l<-8?7895932:4277059);i.tri(z,v(.289*Si(X),.009,.46*Ls(X)),v(.289*Si(L),.009,.46*Ls(L)),H,1,k,k)}let V=x*(.147+n()*.172);for(let N of[-1,1]){let X=N*V,L=[N*.097,.878,-.059],H=[N*.106,.511,X*.46+.082],k=[N*.122,.113,X];b(L,H,.102,.085,w),b(H,k,.085,.062,w),I(...H,.084,.087,.084,w,3),I(N*.119,.07,X+.049,.077,.072,.151,S,4),b([N*.121,.04,X-.054],[N*.121,.046,X+.17],.028,.035,U(13881035))}if(P([A(0,.807,-.033,.192,.154),A(0,.88,-.034,.214,.155),A(0,1.046,.001,.19,.142),A(0,1.318,.032,.229,.143),A(0,1.42,.049,.188,.124),A(0,1.468,.043,.096,.09)],y),d){I(0,1.143,-.16,.212,.294,.135,_,6),I(0,1.082,-.265,.166,.181,.056,Nt(_,.82),4);for(let N of[-1,1])b([N*.14,1.36,-.151],[N*.128,1.439,.039],.027,.03,Nt(_,.48)),b([N*.126,1.44,.036],[N*.15,1.154,.145],.026,.024,Nt(_,.57))}for(let N of[-1,1]){let X=[N*.197,1.325,.029],L=[N*.263,1.106,-.057-N*V*.38],H=[N*.235,.885,.093-N*V*.73];I(...X,.085,.092,.084,y,4),b(X,L,.087,.076,y),I(...L,.074,.074,.079,y,4),b(L,H,.074,.055,y),I(H[0],H[1]-.043,H[2]+.017,.044,.078,.054,T,3)}b([0,1.39,.046],[0,1.56,.062],.078,.076,T),I(0,1.575,.067,.102,.145,.116,T,5),I(0,1.615,.03,.112,.136,.116,E,5),I(0,1.402,-.058,.156,.093,.161,Nt(y,.77)),u&&(I(0,1.685,.056,.132,.094,.137,U(u),5),I(0,1.656,.097,.158,.021,.201,U(u),3))}if(e){for(let a of e)s(...a);i.flush();return}[[-8.34,-13.5,.99,.275,2503747,14473928,3560812,1.01,1],[-9.49,-11.36,.92,.19,3237761,12684610,9092423,.91,-.74],[-10.32,-12.1,.676,.34,12394802,14034984,null,.96,.812],[-6.121,-10.77,1.037,.027,4542558,null,2239792,.93,.83],[-6.866,-10.86,.95,.35,14860706,7874869,10766387,1.03,-.64],[-11.004,-8.17,.917,.24,14930362,null,4401185,1,.22],[-12.472,-7.33,1.096,-.08,4286550,2764847,2503240,1.15,.81],[-5.034,-1.221,.954,-.39,9778497,15131074,10249784,.946,.67],[-4.1,.14,1,-.646,2106423,null,6514789,1.19,-.59],[-14.5,-4.33,1.05,.23,11249304,null,5197659,1.04,.55],[-15.52,-3.71,.94,.46,5010067,3034453,null,1.11,-.44],[-19.14,-2.4,.96,.55,13394474,null,3623009,1.11,.18]].forEach(a=>s(...a));let o=[12758413,3555928,9539965,3233658,6314603,2171705,12398905,7753800,6722186];for(let a=0;a<24;a++){let l=-8.69-3.22*(a%4);(a===3||a===13)&&(l=2.58),s(l,10.5+1.93*Math.floor(a/4)+n()*.36,.89+n()*.17,(n()-.5)*.84,o[a%9],a%4===2?14540237:null,a%3===0?3752002:null,.83+.29*n(),n()-.5)}i.flush()}function $c(i,t,e,n){let s=ee(n),r=[2698561,12684600,14172455,7038297,2106156,4677745,3630214,6846046,9647154,14669763,2371380,1916233,2367017,7546948,3818309,12687476];for(let[o,a,l,c]of e){let g=function(_,b,A=6){let P;for(let[I,z,V,N,X]of _){let L=[];for(let H=0;H<A;H++){let k=H*2*ur/A;L.push([p(z*Si(k),I,N+V*Ls(k)),Nt(b,(.83+.187*Si(k-.47))*X)])}if(P)for(let H=0;H<A;H++){let k=(H+1)%A;i.quad(P[H][0],P[k][0],L[k][0],L[H][0],P[H][1],1,P[k][1],L[k][1],L[H][1])}P=L}},h=.856+s()*.232;s()<.06&&(h*=.74);let f=U(r[Math.floor(s()*r.length)]),u=s(),d=Si(c),m=Ls(c),x=h*(.82+s()*.286),p=(_,b,A)=>t(o+_*x*d+A*h*m,a+b*h,l+A*h*d-_*x*m),M=U(s()<.63?2369845:3686733),v=(s()-.5)*.18,y=u<.29?U(u<.152?15324855:12988198):U(2629404),w=s()<.45,E=U(s()<.68?2961974:8083256),T=i.fast?4:6;for(let _ of[-1,1])i.beam(p(.127*_,.023,_*v),p(.106*_,.88,-.026),.074*x,.102*x,M,1,T),i.fast||i.beam(p(.128*_,.067,_*v-.04),p(.13*_,.061,_*v+.172),.092*x,.068*x,u>.56?U(13223873):U(1513759),1,5),i.beam(p(.265*_,.92,.078+v*_),p(.198*_,1.38,0),.062*x,.1*x,f,1,T);g([[.8,.23,.162,-.029,.75],[1.37,.251,.186,.02,1],[1.493,.103,.083,.051,1.13]],f,T);let S=U(13143397);if(!i.fast){i.beam(p(0,1.46,.089),p(0,1.641,.094),h*.081,h*.126,S,1,7),w&&g([[.914,.148,.07,-.193,.79],[1.296,.193,.112,-.169,1.27],[1.362,.124,.035,-.187,1.25]],E,5);let _=p(0,.018,0);for(let b=0;b<7;b++){let A=P=>p(.31*Si(2*ur*P/7),.017,.378*Ls(2*ur*P/7));i.tri(_,A(b),A(b+1),U(2435109),1,U(6316124),U(6316124))}}g([[1.469,.088,.092,-.007,.71],[1.636,.133,.143,.028,.991],[1.727,.072,.08,.043,1.17],[1.744,.004,.005,.05,1.2]],y,T)}i.flush()}var{sin:_e,cos:hf,abs:X5,max:Hv,min:Gv,pow:Qc}=Math;function I1(i,t,e){let n=t-i.x,s=mt(.46,.99,e),r=(.02+2.992*re(t*.168,e*4.17)-1.36*re(t*.49,e*13.7))*(.31+_e(e*3.14)),o=re(t*.075+1.43,e*.67),a=mt(.32,.73,o+.27*re(t*.31,e*2.12)-.17),l=mt(.395,.72,re(t*.12+9.2,142)),c=.57+.23*re(t*.06,148),h=mt(c-.063,c+.061,e);r+=l*(i.pearl?3.4:3.06)*h;let f=mt(.57,.92,e+re(t*.16,e*.6)*.22);r+=(i.pearl?3.89:2.41)*a*mt(.1,.6,e)+f*(1.14+3.88*re(t*.089,3.12)),r+=.41*_e(e*15.56+t*.25)+.16*_e(e*31.7+t*.71);let u=_e(t*.914+1.6)*.56+_e(.232*t)*.84;return i.pearl?-1.34+3.82*Math.sqrt(e)+3.22*e+7.44*Qc(e,4)+u*(.11+e)+r+mt(.29,.39,e)*(.53+1.25*re(t*.094,9.13)):-1.35+4.29*Math.sqrt(e)+1.44*e+(.6+_e(.059*n)*.47)*s*3.77+4.67*Qc(e,5)+u*e+r}function P1(i,t,e){let n=re(t*.21,e*.7),s=I1(i,t,e);return Pe(t,i.y+(.66+.88*(n-.5)-ti(i,t)*.97)*(1-e)-i.h*e,Re(i,t)-s)}function Wv(i,t,e){let n=re(t*.34,e*6.54),s=re(t*.103+3.17,e*1.713),r=_e(21*t+.31*_e(e*4)),o=St(s*.83+_e(t*.56+e*1.4)*.22+re(t*.89,e*12)*.37),l=e<.09||s<.21&&n>.3?U(6774824):[.231+.42*o,.228+.274*o,.163+.181*o],c=(Re(i,t+.24)-Re(i,t-.24))*.42;return Nt(l,(.48+n*.77+.056*r)*(.91+St(.54+c)*.32)*(.79+.27*re(t*.57,e*32)))}function jc(i,t,e,n,s,r,o){let a=i.fast?5:7+Math.floor(o*4),l=U(o>.58?9203794:o>.21?7693135:6640448,.71+o*.49),c=i.fast?[[-1,.93],[.172,1.03],[.627,0]]:[[-1,.73],[-.18,1.11],[.283,.976],[.623,.57],[.66,0]],h=[];for(let f=0;f<c.length;f++){let[u,d]=c[f],m=[];for(let x=0;x<a;x++){let p=x*Math.PI*2/a,g=.71+re(o+x*3.17,u*1.47)*.46,M=Pe(e+r*(d*hf(p)*g+u*.231),s+r*(u+.314*(re(x*1.7,o*7.3)-.5)*(f===4?0:1)),n+r*d*_e(p)*g*.81),v=St(.31+.72*u-.43*hf(p)+.05*_e(p)),y=Nt(l,.58+.64*v);m.push([M,y])}if(f>0)for(let x=0;x<a;x++){let p=(x+1)%a;i.quad(h[x][0],h[p][0],m[p][0],m[x][0],h[x][1],11,h[p][1],m[p][1],m[x][1])}h=m}}function D1(i,t,e){let n=ee(t.pearl?4400:8821),s=t.x-t.r,r=t.x+t.r,o=null,a=Math.ceil(2*t.r/.47);for(let u=0;u<=a;u++){let d=Wt(s,r,u/a),m=[];for(let x=-1;x<=28;x++){if(i.fast&&(u%3!==0&&u!==a||x>0&&x<26&&x%2!==0)){x>0&&x<26&&(n(),n(),n());continue}let p=St(x/26),g=P1(t,d,p);x<0&&(g.z+=4.78,g.y=t.y-.48+.15*_e(d*.8)),x>26&&(g.y-=.78*(x-26),g.z-=4.87*(x-26)),x>0&&x<26&&(g.x+=(n()-.5)*.31,g.y+=(n()-.5)*.47,g.z+=.22*(n()-.5)),m.push([g,Wv(t,d,p)])}if(m.length){if(o)for(let x=0;x<m.length-1;x++){let[p,g]=o[x],[M,v]=o[x+1],[y,w]=m[x+1],[E,T]=m[x];i.quad(p,M,y,E,g,11,v,w,T)}o=m}}i.flush();let l=i.mat;i.mat=e;let c=(u,d,m,x,p,g,M,v)=>{let y=i.fast?x===13?1:St(Math.ceil(d*.855),2,4):St(Math.ceil(d*1.94),2,10),w=i.fast?12:26,E=Re(t,u),T=.3+n()*.37,S=g+(.61+n()*.66),_=n()*6.28;if(i.fast&&x===13&&d<.22)return;let b=[];for(let A=-2;A<=w;A++){let P=St(A/w),I=P*P,z=p*I+v*.49*P*_e(P*9+_)+P*(.18+.16*P)*_e(P*16.87+_),V=_e(P*10+_*3.3)*.14+_e(P*27+_)*.079,N=d*(.383+.165*P+.36*I+V+.095*_e(P*8+_))*(A<0?1.21:1)*(x===13?1.26:1),X=t.y+.31+T*.61+.18*_e(_)-.2*P-I*t.h*M,L=[];for(let H=0;H<=y;H++){let k=H/y,J=2*k-1,j=u+z+J*N+.65*I*_e(3.7*k+7.412*P+_)+.08*_e(12.48*k+3.91*P+_),rt=Re(t,u+J*N*.73),Et=Wt(rt,E,.57*P),xt=A<0?A*1.715:S*P+(t.pearl?3.23:2.2)*I*I,q=I1(t,j,St(I*M-.012)),Y=mt(.09,1.1,ti(t,u)),it=x===12?.694:1.185,yt=Et-Re(t,j)+q+it+.39*Y+.49*_e(_+I*8.916+5*k);xt=Hv(xt,yt*mt(.05,.36,I)+(1-mt(.05,.36,I))*Gv(xt,yt));let pt=Et-xt-(1-J*J)*.268+_e(13*k+_+I*9.4)*(.19+.58*I),Ot=Pe(j,X+.21*_e(k*8+_)*(1-P)-(A===-2?.51:0),pt);L.push([Ot,[k,A/w,m]])}if(b.length)for(let H=0;H<y;H++){let[k,J]=b[H],[j,rt]=b[H+1],[Et,xt]=L[H+1],[q,Y]=L[H];i.quad(k,j,Et,q,J,x,rt,xt,Y)}b=L}};for(let u=s+.7;u<r-1;){let d=n(),m=ti(t,u),x=(t.pearl?.88:.391)+d*d*(t.pearl?4.14:3.39),p=u+x*.5,g=ti(t,p),M=g<(t.pearl?.243:.285),v=x*(.52+.41*n())+.081+1.055*(1-St(g*1.16));if(!M||n()<.135){let y=(n()-.5)*8.63,w=(t.pearl?6.57:4.27)+2.81*n()+1.42*g,E=n()*81.2,T=1+Math.floor(n()*3.21);c(p,x*(.662+.72*g)*(t.pearl?1:.86),E,12,y,w,1.112,1);for(let S=0;S<T;S++){let _=n()-.5;c(p+x*_,x*(.061+.278*n()),E+S*3.478,13,y+_*6.19,w*(1.04+.13*n()),1.082,_*2)}}u+=v*(t.pearl?1.047:1.11)}i.flush(),i.mat=l;let h=t.y-t.h,f=ee(t.pearl?2271:2297);for(let u=0;u<77;u++){let d=s+(r-s)*f(),m=Re(t,d)-13-f()*6,x=re(d*.12+9.2,142),p=.71+Qc(f(),1.68)*2.68;x<.36&&(p*=.59);for(let g=0;g<6;g++){let M=d+(f()-.5)*p*2.63,v=m+(.53-f())*p*1.64,y=p*(.51+.77*f()),w=h+y*(.468-(m-v)*.115);jc(i,t,M,v,w,y,f())}}for(let u=0;u<139;u++){let d=s+n()*(r-s),m=.547+.439*n(),x=P1(t,d,m),p=.52+1.59*n()+1.76*mt(.52,.91,m);jc(i,t,d,x.z+.37*p,x.y-.16*p,p,n())}i.flush();for(let u=0;u<147;u++){let d=s+n()*(r-s),m=.178+Qc(n(),2.38)*3.05,x=Re(t,d)-13.84-n()*24-m*.65;if(jc(i,t,d,x,h-.12-m*.148,m,n()),m>1.25)for(let p=0;p<4;p++)jc(i,t,d+(n()-.5)*3*m,x-1.27*m*n(),h-.14,m*(.23+n()*.43),n())}i.flush(),i.mat=e;for(let u=0;u<98;u++){let d=s+(r-s)*n(),m=Re(t,d),x=11+n()*26,p=n()*26+13,g=m-(t.pearl?17:15)-n()*5.1;for(let M=0;M<7;M++){let v=M*Math.PI*2/7,y=(M+1)*Math.PI*2/7,w=E=>Pe(d+x*.5*hf(E),h+.08+.26*_e(d*.192+(g+p*.51*_e(E))*.04),g+p*.51*_e(E));i.tri(Pe(d,h+.148,g),w(v),w(y),[.254,0,0],14,[.823,0,0],[.81,0,0])}}i.flush(),i.mat=l}var uf=[[[[-6684,1125],[-6700,1207],[-6652,1293],[-6562,1380],[-6450,1463],[-6336,1536],[-6046,1715],[-6013,1730],[-6e3,1738],[-6007,1739],[-6033,1732],[-6078,1717],[-6126,1736],[-6153,1764],[-6159,1801],[-6143,1849],[-6106,1905],[-6017,2024],[-5919,2113],[-5803,2177],[-5661,2217],[-5486,2235],[-5327,2266],[-5199,2280],[-5092,2271],[-4999,2235],[-4911,2166],[-4736,2125],[-4753,2179],[-4755,2221],[-4742,2249],[-4716,2265],[-4674,2268],[-4500,2249],[-4334,2183],[-4185,2087],[-4062,1977],[-3974,1870],[-3948,1825],[-3942,1773],[-3954,1715],[-3985,1650],[-4035,1579],[-4180,1395],[-4323,1230],[-4471,1092],[-4631,994],[-4809,944],[-4895,944],[-4960,960],[-5007,995],[-5039,1050],[-5058,1126],[-5068,1247],[-5080,1366],[-5094,1484],[-5111,1601],[-5131,1716],[-5348,1550],[-5574,1388],[-5806,1241],[-6038,1120],[-6267,1035],[-6389,1016],[-6491,1015],[-6575,1032],[-6640,1067],[-6686,1120],[-6220,1390],[-6134,1469],[-6022,1545],[-5882,1619],[-5714,1691],[-5520,1760],[-5673,1626],[-5819,1520],[-5959,1442],[-6093,1392],[-6220,1370],[-5950,1820],[-5862,1858],[-5757,1896],[-5640,1932],[-5516,1961],[-5390,1980],[-5496,1927],[-5604,1881],[-5716,1841],[-5832,1807],[-5950,1780],[-4680,2100],[-4533,2051],[-4412,1986],[-4326,1898],[-4289,1785],[-4310,1640],[-4348,1542],[-4408,1454],[-4488,1378],[-4588,1314],[-4710,1260],[-4740,1326],[-4728,1478],[-4698,1680],[-4674,1899]],[54,101,100,90,104,103,102,101,54,57,58,59,59,60,61,61,62,63,63,64,65,65,66,67,0,1,2,2,3,68,69,68,3,3,4,5,5,6,7,10,11,12,12,13,14,14,79,89,80,79,14,14,15,16,16,17,18,18,19,20,21,22,23,23,24,25,27,28,29,29,30,31,31,32,33,33,34,35,35,36,37,37,38,39,39,40,41,41,42,43,43,44,45,45,46,47,47,48,49,49,50,51,51,52,53,53,54,100,90,103,102,102,54,55,57,59,61,61,63,65,65,67,0,0,2,68,70,69,3,3,5,7,9,10,12,12,14,89,81,80,14,14,16,18,18,20,21,21,23,25,27,29,31,31,33,35,35,37,39,39,41,43,43,45,47,47,49,51,51,53,100,90,102,55,57,61,65,65,0,68,71,70,3,3,7,8,9,12,89,82,81,14,14,18,21,21,25,26,27,31,35,35,39,43,43,47,51,51,100,99,90,55,56,65,68,78,72,71,3,8,9,89,82,14,21,21,26,27,43,51,99,90,56,57,65,78,77,72,3,8,8,89,88,83,82,21,43,99,98,90,57,65,65,77,76,73,72,8,8,88,87,84,83,21,43,98,97,90,65,76,73,8,87,84,21,27,43,97,96,90,76,75,73,87,86,85,84,27,43,96,95,90,75,74,73,86,85,35,43,95,90,74,73,73,85,27,35,95,94,90,73,27,35,94,93,91,90,27,35,93,92,91,27,35,35,92,91],[[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,0],[68,69,70,71,72,73,74,75,76,77,78,68],[79,80,81,82,83,84,85,86,87,88,89,79],[90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,90]]],[[[-753,2103],[-767,2201],[-732,2319],[-660,2442],[-560,2556],[-443,2645],[-387,2667],[-325,2681],[-257,2688],[-183,2686],[-104,2677],[-79,2622],[-118,2610],[-159,2594],[-202,2573],[-246,2549],[-292,2520],[-184,2537],[-92,2560],[-15,2595],[48,2651],[99,2735],[157,2822],[227,2878],[310,2905],[406,2902],[514,2869],[605,2814],[773,2802],[932,2784],[1073,2757],[1186,2721],[1263,2676],[1309,2601],[1323,2539],[1306,2489],[1257,2452],[1177,2427],[847,2383],[804,2368],[785,2351],[790,2331],[819,2309],[872,2284],[909,2253],[922,2217],[911,2176],[877,2130],[819,2079],[706,2038],[744,1991],[790,1933],[822,1869],[814,1805],[744,1745],[641,1685],[698,1662],[736,1630],[754,1590],[752,1540],[731,1482],[737,1394],[868,1298],[1015,1219],[1149,1130],[1238,1008],[1253,827],[822,885],[788,893],[768,884],[763,860],[771,820],[793,764],[780,609],[839,544],[888,480],[922,419],[937,365],[928,320],[866,306],[844,253],[822,215],[798,192],[774,185],[750,193],[702,233],[665,274],[633,314],[600,350],[559,378],[418,365],[388,305],[373,233],[360,166],[334,117],[280,103],[219,88],[164,86],[117,97],[77,121],[44,159],[-97,174],[-211,168],[-302,161],[-372,174],[-427,227],[-439,266],[-431,306],[-401,346],[-351,386],[-280,427],[-67,468],[-127,497],[-192,510],[-262,506],[-337,486],[-416,449],[-556,398],[-674,409],[-758,476],[-794,591],[-771,749],[-723,908],[-647,1024],[-552,1110],[-448,1181],[-344,1254],[-301,1372],[-281,1522],[-278,1681],[-285,1826],[-295,1936],[-357,1959],[-386,1997],[-385,2045],[-356,2098],[-301,2152],[-259,2267],[-325,2229],[-396,2159],[-474,2084],[-562,2030],[-661,2025],[-686,2030],[-707,2040],[-724,2055],[-738,2076],[-748,2102],[-200,2300],[-97,2363],[7,2394],[110,2409],[212,2426],[310,2460],[490,2550],[510,2420],[358,2353],[212,2328],[72,2320],[-62,2302],[-190,2250],[610,2610],[860,2570],[800,2539],[746,2511],[700,2485],[662,2461],[630,2440],[180,2100],[204,2137],[238,2167],[280,2191],[330,2209],[390,2220],[400,2140],[366,2116],[326,2100],[282,2092],[234,2092],[90,1910],[127,1938],[173,1960],[229,1974],[295,1980],[370,1980],[337,1944],[295,1914],[243,1892],[181,1878],[110,1870],[90,1620],[118,1652],[156,1674],[202,1688],[256,1694],[320,1690],[288,1658],[250,1632],[204,1614],[150,1604],[90,1600],[60,1300],[97,1337],[145,1367],[203,1391],[271,1409],[350,1420],[307,1372],[257,1332],[201,1300],[139,1276],[70,1260],[420,1130],[477,1129],[529,1119],[575,1099],[615,1069],[650,1030],[599,1034],[551,1046],[505,1066],[461,1094],[-570,630],[-518,714],[-458,790],[-390,858],[-314,918],[-230,970],[-266,896],[-318,824],[-386,756],[-470,692],[-30,530],[28,559],[76,567],[112,553],[136,517],[150,460],[140,360],[72,373],[22,397],[-12,431],[-30,475],[410,590],[439,615],[477,641],[525,669],[583,699],[650,730],[604,666],[572,602],[552,538],[544,474],[550,410],[480,410]],[167,166,165,165,164,163,161,19,20,20,21,22,22,23,24,24,25,26,27,28,29,29,30,31,31,32,33,33,34,35,35,36,37,42,43,44,44,45,46,46,47,48,49,50,51,51,52,53,53,54,55,55,56,57,57,58,59,62,63,64,64,65,66,66,67,68,71,72,73,73,74,75,75,76,77,77,78,79,79,80,81,81,82,83,83,84,85,85,86,87,92,93,94,94,95,96,96,97,98,98,99,100,102,103,104,104,105,106,106,107,108,108,109,110,115,116,117,117,118,119,119,120,232,233,232,120,253,252,251,251,250,249,244,243,120,222,120,121,121,122,123,212,124,125,125,126,201,202,201,126,127,128,190,191,190,128,130,131,179,180,179,131,131,132,133,133,134,135,135,168,178,169,168,135,138,139,140,140,141,142,142,143,144,144,145,146,147,0,1,160,159,158,154,153,152,152,151,150,149,148,1,1,2,3,3,4,5,5,6,7,7,8,9,9,10,11,167,165,163,161,20,22,22,24,26,27,29,31,31,33,35,35,37,38,42,44,46,46,48,49,49,51,53,55,57,59,62,64,66,70,71,73,73,75,77,79,81,83,83,85,87,91,92,94,94,96,98,101,102,104,104,106,108,108,110,111,115,117,119,234,233,120,253,251,249,245,244,120,222,121,123,123,124,212,213,212,125,125,201,211,203,202,126,126,127,190,192,191,128,129,130,179,181,180,131,131,133,135,170,169,135,138,140,142,142,144,146,146,147,1,160,158,157,154,152,150,150,149,1,1,3,5,5,7,9,9,11,12,18,19,161,167,163,162,162,161,22,22,26,27,27,31,35,41,42,46,49,53,55,55,59,60,61,62,66,73,77,79,79,83,87,91,94,98,101,104,108,114,115,119,234,120,243,253,249,248,246,245,120,123,212,221,213,125,211,204,203,126,126,190,200,192,128,129,129,179,189,182,181,131,131,135,178,171,170,135,138,142,146,146,1,148,160,157,156,154,150,1,1,5,9,9,12,13,17,18,161,162,22,27,41,46,49,55,60,61,61,66,68,73,79,87,90,91,98,100,101,108,114,119,232,235,234,243,247,246,120,123,221,220,214,213,211,205,204,126,126,200,199,193,192,129,129,189,188,183,182,131,131,178,177,172,171,135,137,138,146,9,13,14,16,17,161,162,27,35,40,41,49,55,61,68,70,73,87,90,98,100,100,108,111,113,114,232,236,235,243,248,247,120,123,220,219,214,211,210,205,126,199,194,193,129,129,188,187,183,131,177,173,172,135,137,146,148,9,14,15,167,162,35,55,68,69,70,87,88,112,113,232,237,236,243,248,120,222,223,222,123,123,219,218,214,210,209,206,205,199,194,129,187,184,183,177,173,135,136,136,137,148,9,15,16,167,35,38,55,69,70,70,88,89,111,112,232,238,237,243,248,222,231,224,223,123,123,218,217,215,214,209,206,199,198,195,194,187,184,177,176,136,148,160,1,9,16,167,38,39,111,232,242,238,243,254,248,231,230,225,224,123,215,209,208,206,198,197,195,187,186,184,176,175,173,136,160,154,1,16,167,39,40,100,111,242,238,254,253,248,230,229,226,225,123,216,215,208,206,197,196,195,186,185,184,175,174,173,160,156,154,16,161,167,40,49,100,242,241,248,229,228,227,226,123,216,208,207,206,196,195,195,185,184,173,156,155,155,154,161,167,49,55,100,241,240,248,228,227,227,123,217,216,207,206,206,195,184,174,173,155,155,161,167,100,240,239,248,227,217,217,216,206,206,184,174,174,155,167,100,239,238,217,206,174,174,167,55,90,100,238,217,174,55,89,90,238,217,55,70,89,238,253,248,217,70,70,89,253,253,248,70],[[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,0],[148,149,150,151,152,153,154,155,156,157,158,159,160,148],[161,162,163,164,165,166,167,161],[168,169,170,171,172,173,174,175,176,177,178,168],[179,180,181,182,183,184,185,186,187,188,189,179],[190,191,192,193,194,195,196,197,198,199,200,190],[201,202,203,204,205,206,207,208,209,210,211,201],[212,213,214,215,216,217,218,219,220,221,212],[222,223,224,225,226,227,228,229,230,231,222],[232,233,234,235,236,237,238,239,240,241,242,232],[243,244,245,246,247,248,249,250,251,252,253,254,243]]],[[[4353,684],[4398,961],[4455,1246],[4524,1539],[4604,1841],[4696,2151],[4715,2227],[4761,2255],[4815,2241],[4858,2187],[4872,2100],[4884,2029],[4868,1967],[4843,1911],[4824,1859],[4831,1809],[4853,1801],[4878,1814],[4907,1848],[4939,1901],[4974,1976],[4993,1995],[5014,2007],[5038,2011],[5065,2007],[5095,1996],[5213,1990],[5240,2004],[5261,2031],[5277,2071],[5287,2125],[5292,2193],[5227,2372],[5217,2399],[5228,2423],[5258,2442],[5308,2456],[5378,2467],[5407,2472],[5431,2467],[5449,2453],[5461,2429],[5467,2396],[5581,2097],[5647,2094],[5713,2101],[5779,2116],[5847,2140],[5915,2173],[6010,2328],[6068,2407],[6140,2447],[6213,2447],[6272,2407],[6302,2327],[6314,2299],[6334,2281],[6360,2272],[6394,2272],[6435,2281],[6539,2302],[6616,2297],[6660,2268],[6668,2218],[6636,2150],[6588,2105],[6504,2068],[6406,2029],[6313,1979],[6245,1908],[6192,1821],[6141,1725],[6092,1621],[6046,1508],[6001,1387],[6034,1323],[6062,1248],[6083,1164],[6098,1069],[6107,964],[6206,673],[6276,628],[6320,583],[6339,538],[6333,492],[6302,446],[6173,298],[6149,221],[6136,154],[6118,96],[6078,51],[5999,19],[5942,9],[5891,12],[5849,27],[5814,55],[5786,96],[5850,268],[5798,304],[5746,318],[5696,308],[5646,276],[5598,220],[5550,166],[5498,142],[5445,148],[5395,184],[5352,252],[5226,373],[5128,443],[5086,510],[5099,572],[5168,632],[5293,687],[5365,795],[5433,914],[5497,1043],[5558,1183],[5614,1333],[5516,1273],[5427,1231],[5348,1209],[5279,1205],[5219,1220],[5187,1259],[5195,1305],[5238,1353],[5313,1394],[5415,1421],[5440,1504],[5250,1518],[5236,1612],[5207,1680],[5163,1718],[5103,1719],[5026,1681],[4970,1565],[4919,1435],[4873,1292],[4832,1135],[4796,965],[4787,558],[4805,471],[4807,401],[4791,350],[4759,317],[4709,302],[4650,282],[4605,296],[4568,336],[4531,396],[4488,470],[4660,1010],[4677,1196],[4702,1368],[4731,1519],[4758,1645],[4780,1740],[4817,1713],[4841,1679],[4851,1639],[4847,1593],[4830,1540],[4807,1394],[4779,1268],[4745,1162],[4705,1076],[5630,1800],[5683,1865],[5751,1903],[5823,1915],[5886,1901],[5930,1860],[5900,1750],[5790,1160],[5900,1120],[5930,1040],[5899,1045],[5869,1059],[5841,1083],[5815,1117],[5600,710],[5612,740],[5630,768],[5656,792],[5690,812],[5730,830],[5710,730],[5650,700],[5850,650],[5883,650],[5909,642],[5929,626],[5943,602],[5950,570],[5924,560],[5900,564],[5880,580],[5864,608]],[189,112,113,113,181,188,182,181,113,174,116,117,118,119,120,120,121,122,122,123,124,124,125,126,126,127,128,129,130,131,141,142,143,143,144,145,146,147,148,148,149,150,151,0,1,163,162,161,157,167,173,168,167,157,152,1,2,2,3,4,5,6,7,7,8,9,10,11,12,19,20,21,21,22,23,23,24,25,31,32,33,33,34,35,35,36,37,37,38,39,39,40,41,48,49,50,50,51,52,52,53,54,58,59,60,60,61,62,62,63,64,64,65,66,74,75,76,76,77,78,80,81,82,82,83,84,84,85,86,87,88,89,89,90,91,91,92,93,93,94,95,95,96,97,101,102,103,103,104,105,105,106,107,108,109,110,110,111,112,112,189,198,190,189,113,183,182,113,174,117,118,118,120,122,122,124,126,129,131,132,141,143,145,145,146,148,148,150,151,151,1,152,169,168,157,153,152,2,2,4,5,5,7,9,9,10,12,19,21,23,31,33,35,35,37,39,39,41,42,48,50,52,52,54,55,58,60,62,62,64,66,74,76,78,80,82,84,87,89,91,91,93,95,101,103,105,107,108,110,110,112,198,190,113,188,184,183,113,115,116,174,175,174,118,118,122,126,129,132,133,140,141,145,145,148,151,151,152,166,154,153,2,2,5,9,9,12,13,18,19,23,31,35,39,39,42,43,48,52,55,57,58,62,62,66,67,74,78,79,80,84,86,86,87,91,91,95,97,100,101,105,107,110,198,190,188,187,185,184,113,114,115,174,118,126,128,140,145,151,151,166,165,155,154,2,2,9,13,18,23,25,30,31,39,47,48,55,57,62,67,79,80,86,86,91,97,100,105,107,107,198,197,191,190,187,186,185,113,113,114,174,118,128,129,139,140,151,156,155,2,2,13,14,17,18,25,29,30,39,46,47,55,56,57,67,74,79,86,86,97,98,99,100,107,107,197,196,191,187,186,186,113,174,175,118,129,138,139,151,157,156,2,17,25,26,28,29,39,46,55,56,56,67,68,86,98,99,99,107,196,192,191,186,186,174,180,137,138,151,157,2,14,17,26,27,28,39,43,46,56,68,86,99,196,192,186,180,136,137,151,158,157,173,157,14,15,27,28,43,45,46,68,86,196,195,193,192,180,136,151,165,157,15,16,17,27,43,44,45,68,86,195,194,193,180,179,135,136,165,169,157,16,16,17,43,43,44,68,74,86,194,194,193,179,135,165,164,170,169,16,16,43,68,194,179,178,135,164,163,170,16,68,194,178,177,135,163,161,171,170,68,194,177,176,134,135,161,172,171,68,74,194,176,134,161,160,173,172,68,74,176,175,134,160,159,173,68,69,73,74,175,134,159,158,173,69,70,73,175,129,134,158,173,173,70,71,72,73,129,133,134,173,173,71,72,72,129,133,133,173,72],[[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,0],[152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,152],[167,168,169,170,171,172,173,167],[174,175,176,177,178,179,180,174],[181,182,183,184,185,186,187,188,181],[189,190,191,192,193,194,195,196,197,198,189]]]];var L1={\u68C0:[[[-38,564],[-38,640],[-17,660],[331,564],[318,660],[331,649],[-118,712],[-148,551],[-213,644],[214,957],[193,920],[169,950],[53,892],[136,834],[83,766],[-38,660],[20,696],[116,994],[-27,797],[87,895],[408,729],[500,674],[474,632],[446,566],[331,660],[282,690],[253,856],[219,748],[339,780],[461,44],[291,143],[461,143],[189,128],[-167,44],[-167,143],[197,143],[270,105],[274,309],[359,280],[344,502],[442,479],[127,238],[206,351],[220,253],[112,360],[87,489],[174,501],[-55,205],[22,308],[37,231],[-73,305],[-115,459],[-28,481],[-361,715],[-359,790],[-359,714],[-367,686],[-486,686],[-486,790],[-391,587],[-359,686],[-359,432],[-471,279],[-400,316],[-448,221],[-500,335],[-467,391],[-426,483],[-256,686],[-256,648],[-260,654],[-256,509],[-256,0],[-359,0],[-300,686],[-324,564],[-312,613],[-136,467],[-201,390],[-256,790],[-165,790],[-165,686],[-299,692],[-359,983],[-256,983]],[0,1,2,3,4,5,2,3,0,3,2,4,6,7,8,9,10,11,12,13,14,15,16,2,7,6,1,17,9,11,18,14,16,1,6,15,19,17,11,18,16,15,15,6,18,17,19,12,12,14,18,13,12,19,20,21,22,22,23,5,24,4,25,26,27,13,13,10,26,24,20,22,22,5,24,28,25,27,27,26,28,20,24,28,25,28,24,29,30,31,32,33,34,34,35,32,30,29,36,36,33,32,33,36,29,30,35,37,38,39,40,37,38,30,39,38,37,41,42,43,42,41,44,44,45,46,42,44,46,47,48,49,48,47,50,50,51,52,48,50,52,53,54,55,53,56,57,54,53,58,53,57,58,59,60,61,62,63,64,63,65,66,60,59,56,65,63,62,61,66,67,67,59,61,66,61,63,68,69,70,61,71,72,72,73,61,74,68,70,71,61,75,74,70,76,71,75,76,75,74,76,71,69,77,77,78,71,68,79,80,80,81,68,82,60,55,60,82,74,54,83,84,84,79,54],[[0,1,2,4,5,3,0],[1,7,8,6,18,12,17,9,10,11,19,13,14,16,2,15,1],[10,26,28,20,21,22,23,5,24,4,25,27,13,10],[32,36,30,31,29,33,34,35,32],[30,35,37,39,40,38,30],[46,42,43,41,44,45,46],[52,48,49,47,50,51,52],[58,54,55,53,56,57,58],[56,60,61,63,64,62,65,66,67,59,56],[61,75,74,68,69,70,76,71,72,73,61],[71,69,77,78,71],[68,79,80,81,68],[74,60,55,82,74],[54,83,84,79,54]]],\u7968:[[[63,348],[500,272],[63,272],[-56,348],[-56,272],[-492,272],[500,366],[-492,366],[-60,107],[57,65],[27,24],[47,42],[-92,103],[-56,3],[-167,53],[-153,0],[-189,105],[-56,120],[62,97],[-18,8],[396,159],[492,88],[399,21],[287,108],[148,196],[234,255],[351,62],[-304,743],[-177,828],[-177,743],[-304,649],[-177,649],[-177,598],[-69,598],[-69,649],[62,649],[173,598],[173,649],[305,649],[305,743],[173,743],[173,828],[-413,828],[62,598],[422,828],[-413,563],[422,563],[-177,894],[-69,894],[-69,828],[-69,743],[62,828],[62,743],[-177,951],[-477,894],[173,951],[478,894],[173,894],[62,951],[62,894],[-477,987],[478,987],[-69,951],[-360,420],[-360,510],[367,510],[367,420],[-435,122],[-322,68],[-412,10],[-500,88],[-233,141],[-268,258],[-160,221],[-371,163],[-314,209]],[0,1,2,3,4,5,1,0,6,3,5,7,7,6,0,0,3,7,8,9,10,9,11,10,12,13,14,13,15,14,14,16,12,17,4,2,9,8,18,8,13,12,13,8,19,18,17,2,19,8,10,17,18,8,20,21,22,23,24,25,26,20,22,20,23,25,23,20,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,28,27,42,33,35,43,39,41,44,30,42,27,38,39,44,42,30,45,38,44,46,45,30,32,36,38,46,33,45,32,43,36,46,43,45,33,45,43,46,28,47,48,48,49,28,29,50,34,34,31,29,50,49,51,51,52,50,53,47,54,55,56,57,58,59,48,53,54,60,56,55,61,58,48,62,62,53,60,58,61,55,58,62,60,61,58,60,57,41,51,51,59,57,40,37,35,35,52,40,63,64,65,65,66,63,67,68,69,69,70,67,71,72,73,74,71,68,68,67,74,72,71,75,71,74,75],[[5,7,6,1,2,0,3,4,5],[2,18,9,11,10,19,13,15,14,16,12,8,17,4,2],[20,21,22,26,23,24,25,20],[45,42,28,29,27,30,31,32,33,34,35,43,36,37,38,39,40,41,44,46,45],[28,47,48,49,28],[29,50,34,31,29],[50,49,51,52,50],[48,62,53,47,54,60,61,56,57,55,58,59,48],[57,41,51,59,57],[40,37,35,52,40],[63,64,65,66,63],[71,68,69,70,67,74,75,72,73,71]]],\u5165:[[[-68,731],[-43,861],[30,768],[296,318],[122,363],[216,443],[399,205],[500,131],[462,55],[444,0],[372,47],[205,225],[344,260],[280,130],[20,556],[90,672],[62,707],[-73,709],[-149,799],[-135,946],[-241,875],[-170,974],[339,73],[-170,429],[-38,407],[-106,282],[-341,201],[-234,123],[-284,79],[-416,143],[-338,38],[-395,1],[-444,49],[-500,94],[-95,622],[-30,644],[-129,521],[-275,268],[-188,172],[-218,344]],[0,1,2,3,4,5,6,7,8,8,9,10,11,12,13,5,14,15,15,14,16,0,17,18,19,20,21,18,19,1,10,6,8,6,10,22,14,5,4,1,0,18,20,19,18,13,6,22,0,2,16,6,13,12,15,16,2,12,11,3,4,3,11,23,24,25,26,27,28,29,28,30,30,31,32,32,33,29,34,17,35,36,24,23,27,37,38,30,32,29,14,34,35,37,25,38,28,29,26,34,14,36,27,26,37,24,36,14,25,37,39,23,25,39],[[19,1,2,15,5,3,12,6,7,8,9,10,22,13,11,4,14,16,0,17,18,20,21,19],[14,24,25,38,27,28,30,31,32,33,29,26,37,39,23,36,34,17,35,14]]],\u53E3:[[[-341,102],[-341,237],[335,237],[335,102],[-414,102],[-341,0],[-479,0],[427,102],[335,3],[427,237],[335,866],[-341,866],[-414,237],[479,3],[-479,1e3],[479,1e3]],[0,1,2,2,3,0,4,5,6,7,8,3,9,2,10,11,1,12,5,4,0,8,7,13,12,4,6,9,13,7,14,12,6,13,9,15,12,14,11,15,9,10,10,11,14,14,15,10],[[0,1,2,3,0],[0,5,6,14,15,13,8,3,7,9,2,10,11,1,12,4,0]]]};var{cos:La,sin:Ua,PI:ff}=Math,xe=U(10530484),he=U(5660776),wn=U(9725768),Tn=U(16772027,1.17);function ei(i,t=nt){return function(n,s,r,o,a,l,c,h=1,f=0){let u=Ua(f),d=La(f),m=(M,v,y)=>t(n+o*M*d+l*y*u,s+a*v,r+l*y*d-o*M*u),x=M=>[m(-.5,M,-.5),m(.5,M,-.5),m(.5,M,.5),m(-.5,M,.5)],p=x(-.5),g=x(.5);for(let M=0;M<4;M++){let v=(M+1)%4,y=h===7?1:[.87,1.03,.76,.67][M];i.quad(p[M],p[v],g[v],g[M],Nt(c,y),h)}i.quad(...g,Nt(c,h===7?1:1.134),h),(!i.fast||s>a)&&i.quad(...p,Nt(c,.48),h)}}function Oi(i,t,e,n,s,r,o,a,l,c=1){let h=(f,u)=>[(r+1.5+f*(a-3))/2048,1-(o+1.5+u*(l-3))/512,c];i.quad(t,e,n,s,h(0,1),21,h(1,1),h(1,0),h(0,0))}function Fa(i,t,e,n,s,r,o,a=0,l=6){let c=(h,f)=>nt(t+h*s,e+f*r,n);Oi(i,c(-.5,-.5),c(.5,-.5),c(.5,.5),c(-.5,.5),340*a,o*104,340*(l-a),102,1.11)}function en(i,t,e,n,s=1,r=24,o=n){let a=t(0,0),l=h=>t(e*La(h),e*Ua(h)),c=l(0);for(let h=1;h<=r;h++){let f=l(2*ff*h/r);i.tri(a,c,f,n,s,o,o),c=f}}function Je(i,t,e,n,s,r=3,o=36){let a=t(0,e),l=t(0,n);for(let c=1;c<=o;c++){let h=2*ff*c/o,f=t(h,e),u=t(h,n);i.quad(a,f,u,l,s,r),a=f,l=u}}function U1(i,t,e,n,s=1){let r=e(0,0),o=e(0,1);for(let a=1;a<=t;a++){let l=e(a/t,0),c=e(a/t,1);i.quad(r,l,c,o,typeof n=="function"?n((a-.5)/t):n,s),r=l,o=c}}function cs(i,t,e,n=!1,s=1.12){let r=n?wn:xe;for(let o=0;o<e;o++){let a=(c,h=0)=>t(o/e,c,h),l=(c,h=0)=>t((o+1)/e,c,h);i.beam(a(.037),a(s),.049,.045,xe,24,5),i.quad(a(.038),l(.038),l(.142),a(.142),he,3),i.beam(a(s),l(s),.061,.061,r,n?2:24,6),i.quad(a(s*.31),l(s*.31),l(s*.35),a(s*.35),xe,24),i.fast||(i.quad(a(s*.76),l(s*.76),l(s*.788),a(s*.788),xe,24),i.quad(a(s*.929),l(s*.929),l(s*.947),a(s*.947),he,24))}}function xo(i,t,e,n,s,r=1,o=!0,a=1,l=null){let c=s-e,h=o?U(4472123):U(6830113),f=o?U(10125680):U(11036466),u=r*.421,d=(x,p,g)=>nt(t+x,e+p,n+g);i.beam(d(0,-.089,0),d(0,.214,0),u*1.21,u*1.16,U(3884103),3,8),i.beam(d(0,.18,0),d(0,c*.599,0),u,u*.87,h,2,8);let m=i.fast?4:7;for(let x=0;x<4;x++){let p=x*ff*.5,g=La(p),M=Ua(p),v=(y,w,E)=>{let T=y/m,S=1.463*T,_=u*.35+(x%2?2.91*a:3.73)*r*(1-La(S))+w*(.278+.24*T)*Ua(S),b=E*(.202+.079*T)*r,A=g*_-M*b,P=M*_+g*b,I=l?(l(t+A,n+P)-l(t,n))*T*T:0;return d(A,c*(.37+.63*Ua(S))-w*La(S)*.29+I,P)};for(let y=0;y<m;y++){for(let w of[-1,1])i.quad(v(y,-1,w),v(y+1,-1,w),v(y+1,1,w),v(y,1,w),Nt(h,.94+.18*w),2);i.quad(v(y,1,-1),v(y+1,1,-1),v(y+1,1,1),v(y,1,1),f,2),i.fast||(i.quad(v(y,-1,-1),v(y+1,-1,-1),v(y+1,-1,1),v(y,-1,1),Nt(h,.79),2),i.beam(v(y,1,1),v(y+1,1,1),.041,.041,o?U(8683123):wn,3,4))}}}function hs(i,t,e){i.flush();let n=i.range;i.range=t,e(),i.flush(),i.range=n}var{PI:qv,cos:fr,sin:Fs,sqrt:F1,max:N1,pow:Xv}=Math,B1=U(6912386),z1=U(4007708),df=U(3226692),k1=U(3426378),th=U(9393973),Yv=U(12047327),O1=2*qv;function Zv(i){let t=i.fast?64:121,e=(s,r,o=0)=>{let a=1+.064*fr(s*3+.48),l=-45.3+r*(17.54*a*fr(s)-2.8*Fs(s)),c=-8.9+r*22.04*a*Fs(s),h=7.59+10.87*Xv(1-r,.81)+3.86*(1-r*.39)*Fs(s+.4)+2.25*fr(2*s-.71)*(1-r);return h+=.536*mt(.82,.69,r),nt(l,h+o,c)},n=(s,r,o)=>{let a=e(s,r);return a.y=nt(0,o,0).y,a};for(let s=0;s<t;s++){let r=O1*s/t,o=O1*(s+1)/t,a=[.229,.266,.33,.411,.49,.583,.675,.696,.747,.819,.902,1];for(let c=0;c<a.length-1;c++){let h=a[c],f=a[c+1],u=c===7&&Fs(r+.71)<.67,d=u?Yv:Nt(B1,.997+.153*fr(r-.76)-.16*h);i.quad(e(r,h),e(o,h),e(o,f),e(r,f),d,u?19:20),i.quad(e(r,h,-.498),e(o,h,-.498),e(o,f,-.498),e(r,f,-.498),z1,2),c===7&&!i.fast&&i.beam(e(r,h,.04),e(r,f,.04),.045,.047,xe,3,4)}for(let c of[.229,.673,1])i.quad(e(r,c),e(o,c),e(o,c,-.584),e(r,c,-.584),df,3),i.beam(e(r,c,.017),e(o,c,.017),.076,.076,xe,3,5);let l=.935;i.quad(e(r,l,-.49),e(o,l,-.49),n(o,l,-.34),n(r,l,-.34),k1,19),i.quad(e(r,.237,-.49),e(o,.237,-.49),n(o,.237,-.3),n(r,.237,-.3),th,2),i.quad(n(r,l,3.12),n(o,l,3.12),n(o,l+.004,3.723),n(r,l+.004,3.723),th,2),s%2===0&&i.beam(e(r,l,-.41),n(r,l,-.21),.128,.137,wn,2,5),i.fast||i.beam(e(r,.949,-.74),e(o,.949,-.74),.054,.05,Tn,7,4)}for(let s=0;s<4;s++){let r=.936+.027*s,o=.841-s*.24;Je(i,(a,l)=>n(a,l,o),r,r+.027,xe,3,t),Je(i,(a,l)=>n(a,r+.027,l),o-.266,o,df,3,t)}en(i,(s,r)=>nt(-45.3+s,.073,-8.9+1.24*r),4.32,U(3886900),5,36),i.flush()}function Jv(i){let t=c=>-40.68+4.16*Fs((c-4)*.054)+1.31*fr(c*.081),e=c=>.11+17.08*F1(N1(0,1-((c-65)/62)**2))*(.954+.075*fr(c*.081)),n=c=>c<27||c>96?0:6.1*F1(N1(0,1-((c-61.5)/34.5)**2))*(1.25-.67*(c-27)/69),s=(c,h)=>8.8+3.41*(1-h*h)+.91*fr(c*.078)+.49*Fs(c*.175+h*3)+1.85*(1-mt(5,64,c)),r=(c,h,f,u=0)=>{let d=Wt(n(c),e(c),f);return nt(t(c)+d*h,s(c,d/e(c))+u,c)},o=(c,h,f,u)=>{let d=r(c,h,f);return d.y=nt(0,u,0).y,d},a=i.fast?2:1,l=[0,.135,.275,.408,.521,.645,.782,.888,1];for(let c=3;c<127;c+=a){let h=c,f=c+a;for(let u of[-1,1]){for(let d=0;d<l.length-1;d++){let m=l[d],x=l[d+1],p=u===1&&c>=20&&c<113&&d===5,g=p?U(14018546):Nt(B1,.98+.065*Fs(c*.122)+.097*u*x);i.quad(r(h,u,m),r(h,u,x),r(f,u,x),r(f,u,m),g,p?19:20),i.quad(r(h,u,m,-.58),r(h,u,x,-.58),r(f,u,x,-.58),r(f,u,m,-.58),z1,2),p&&!i.fast&&(i.beam(r(h,u,m,.042),r(h,u,x,.042),.066,.071,xe,3,4),i.beam(r(h,u,m,.037),r(f,u,m,.037),.088,.088,he,3,4))}for(let d of[0,1]){if(!d&&!(f>=27&&h<=96))continue;i.quad(r(h,u,d),r(f,u,d),r(f,u,d,-.7),r(h,u,d,-.7),df,3),i.beam(r(h,u,d,.068),r(f,u,d,.068),.079,.079,xe,3,5);let m=d?.909:.074,x=u===1&&Fs(c*.124)>.643?th:k1;i.quad(r(h,u,m,-.52),r(f,u,m,-.52),o(f,u,m,-.32),o(h,u,m,-.32),x,x===th?2:19),c%3===0&&i.beam(r(h,u,m,-.539),o(h,u,m,0),.153,.147,wn,2,5),d&&(i.beam(r(h,u,.962,-.793),r(f,u,.962,-.793),.058,.058,Tn,7,5),i.quad(o(h,u,.932,Tt+.087),o(f,u,.932,Tt+.087),o(f,u,.932,Tt+.29),o(h,u,.932,Tt+.29),wn,2))}}}for(let c=28;c<95;c++)i.quad(o(c,-1,.062,Tt-.38),o(c,1,.062,Tt-.38),o(c+1,1,.062,Tt-.38),o(c+1,-1,.062,Tt-.38),U(3231790),5);i.flush()}function V1(i){Zv(i),Jv(i)}var{sin:ii,cos:_o,PI:eh,exp:Kv,abs:hn,min:gf}=Math,nh=(i,t)=>Kv(-i*i/(t*t)),pf=U(8802865),mf=U(4665643),yo=U(3490121),$v=U(6121583),jv=U(2438194),Ie=-2.25,vo=1.666,ni=Tt-.867;function Na(i,t){return t<0?as(i):Ze(i)}function Qv(i){let t=ei(i),e=ee(23231);function n(s,r,o=0){let a=Wt(as(r),Ze(r),s);return nt(a,Tt+o,r)}for(let s=37;s<149;s++){let r=Math.min(148.633,s+1);s===65&&(r=65.999);let o=i.fast?7:13;for(let a=0;a<o;a++){let l=a/o,c=(a+1)/o,h=(u,d)=>{let m=.99-.161*mt(125,138,u)-.247*nh(d-.04,.185);return U(9871264,m+.039*_o(u*.17+d*9.1))};i.quad(n(l,s),n(c,s),n(c,r),n(l,r),h(s,l),17,h(s,c),h(r,c),h(r,l));let f=.66+.13*_o(s*.69)+.1*_o(a*1.4);i.quad(n(l,s,-.867),n(c,s,-.867),n(c,r,-.867),n(l,r,-.867),Nt(mf,f+e()*.204),18)}for(let a of[-1,1]){let l=(c,h=0)=>nt(Na(c,a),Tt+h,c);if(i.quad(l(s),l(r),l(r,-.88),l(s,-.88),yo,3),i.quad(l(s,-.084),l(r,-.084),l(r,-.215),l(s,-.215),xe,3),!(a>0&&s<66)&&!(s>138)&&(a>0||s>120)){let c=Na(s,a),h=Na(r,a);i.quad(nt(c,.09,s),nt(h,.09,r),nt(h,ni,r),nt(c,ni,s),U(1782327),19),s%3===0&&i.beam(nt(c,0,s),nt(c,ni,s),.106,.111,he,3,5)}}}for(let s of[-1,1])cs(i,(r,o)=>{let a=66+r*67;return nt(Na(a,s)-s*.19,Tt+o,a)},34,!0),cs(i,(r,o)=>{let a=37+r*28.999;return nt(Na(a,s)-s*.194,Tt+o,a)},15,!0);for(let s=66;s<129;s++){let r=(a,l,c)=>nt(Ze(s+a)+l,Tt+c,s+a),o=(a,l,c,h,f,u)=>i.quad(r(0,a,l),r(0,c,h),r(1,c,h),r(1,a,l),f,u);if(o(0,.102,2.36,.102,U(4020005),5),o(2.318,-1.03,2.318,.303,yo,15),o(2.064,.341,2.398,.341,xe,3),o(2.062,.108,2.062,.341,wn,2),o(0,-.92,2.298,-.92,mf,3),s===66||s===128){let a=s===66?0:1;i.quad(r(a,0,-.95),r(a,2.32,-.95),r(a,2.32,.313),r(a,0,.313),yo,15)}}for(let s=-42;s<16;s++){let r=gf(s+1,Ze(37));s>=r||i.quad(nt(s,Tt,37),nt(r,Tt,37),nt(r,Tt-.83,37),nt(s,Tt-.83,37),yo,3)}if(cs(i,(s,r)=>nt(Wt(-25,Ze(37),s),Tt+r,37.19),22,!0),!i.fast)for(let s=0;s<14;s++)for(let r=0;r<16;r++){let o=38.5+r*5.97+ii(s*.81)*2.03,a=-24+s*3.384+1.52*ii(o*.17);if(a<as(o)+.9||a>Ze(o)-.9||o>129)continue;en(i,(c,h)=>nt(a+c,Tt+.023,o+h),.083,Tn,7,6,U(16775375))}for(let s=0;s<14;s++){let r=39+s*6.87;t(Ze(r)-.287,Tt+.155,r,.162,.135,.69,Tn,7)}i.flush()}function ty(i){let t=ei(i),e=ee(427);for(let s=37;s<167;s+=2){let r=gf(s+2,166.414);for(let o=-26;o<24;o+=2){let a=(c,h)=>{let f=.618+.21*nh(h-39,13)+.366*mt(147,166,h);return f+=.121*(1-nh(c+3,12))+.058*ii(c*.535+h*.099),U(9734006,f)},l=(c,h)=>nt(c,-.046,h);i.quad(l(o,s),l(o+2,s),l(o+2,r),l(o,r),a(o,s),22,a(o+2,s),a(o+2,r),a(o,r))}}for(let s of[-1,1]){let r=Ie+6.665*s;for(let o=41;o<=141;o+=11)xo(i,r,0,o,ni,.961,!0),xo(i,Ie+16.83*s,0,o,ni,.835,!0,.88)}i.flush();for(let s of[-1,1]){let r=s>0?13.47:-20.93;for(let o=0;o<22;o++){let a=39.5+o*4.68,l=o%8>2;t(r,2.86,a,.295,5.83,4.722,l?jv:U(8803640),l?19:2),t(r,2.85,a-2.31,.49,5.73,.144,he,3),t(r-s*.193,.123,a,.186,.341,4.728,U(6047537),3),t(r-s*.289,.292,a,.048,.035,4.707,Tn,7),l||(t(r-s*.178,2.105,a,.174,1.757,3.58,U(2567473),19),t(r-s*.532,1.13,a,.952,.14,3.856,U(12032361),2),t(r-s*.271,3.262,a,.212,.326,3.62,U(11891521),2))}}i.flush();for(let s=0;s<10;s++)for(let r=-1;r<=1;r++){let o=Ie+r*11.22,a=43.2+s*11.12,l=ni-.134;if(r>0&&a<54)continue;let c=(f,u,d=0)=>nt(o+_o(f)*u,l+d,a+ii(f)*u*.887+.76*ii(f*2)),h=i.fast?22:45;for(let f=0;f<h;f++){let u=2*eh*f/h,d=2*eh*(f+1)/h,m=y=>5.36+.496*ii(2*y),x=y=>.065+.71*nh(ii(y-1.377),.268),p=c(u,m(u)-x(u)),g=c(d,m(d)-x(d)),M=c(u,m(u)+.061),v=c(d,m(d)+.061);i.quad(p,g,v,M,Tn,7),i.fast||i.quad(M,v,c(d,m(d)+.152,.031),c(u,m(u)+.152,.031),wn,3)}if(!i.fast){for(let f=0;f<eh*2;f+=eh*.5){let u=c(f+.48,2.77);en(i,(d,m)=>u.clone().add(nt(d,-.022,m).sub(nt(0,0,0))),.088,Tn,7,6)}for(let f=-5;f<=5;f++)U1(i,1,(d,m)=>nt(o+f*.974+.88*d,ni-.05-.057*m,a+(d-.5)*11.14),Nt(pf,.676),2)}}for(let s=41;s<150;s+=11){t(Ie,ni-.239,s,32.85,.149,.21,he,3);for(let r of[Ie-6.7,Ie+6.7])t(r,ni-.128,s,.147,.152,11.1,U(4733236),3)}i.flush();function n(s,r,o,a,l,c=Ie,h=27.6){t(c,r,s,h+.18,.98,.329,U(2370359),3);for(let f of[-1,1])t(c+f*.396*h,(ni+r)*.5,s,.057,ni-r,.081,he,3);Fa(i,c,r,s-.18,h,.864,o,a,l)}n(52.66,3.755,0,0,6),n(78.75,3.64,2,0,2,Ie,9.23),n(113.2,3.651,0,0,6);for(let s of[-15.6,11.1])for(let r=0;r<4;r++){let o=64+r*14.25;t(s,1.27,o,1.53,2.54,.671,U(3550248),2),t(s,1.37,o-.363,1.38,2.18,.075,he,3),Oi(i,nt(s-.567,.376,o-.421),nt(s+.567,.376,o-.421),nt(s+.567,2.29,o-.421),nt(s-.567,2.29,o-.421),1622,312,200,200)}i.flush()}function ey(i){let t=ei(i),e=(s,r,o=0)=>{let a=Wt(lr(s),cr(s),r);return nt(s,Fi(s,a)+o,a)},n=i.fast?2:1;for(let s=-35;s<32;s+=n){let r=gf(32,s+n);for(let o=0;o<8;o++){let a=o*.125,l=(o+1)*.125;if(i.quad(e(s,a),e(r,a),e(r,l),e(s,l),Nt($v,1+.095*ii(s*.157)),20),i.quad(e(s,a,-.64),e(r,a,-.64),e(r,l,-.64),e(s,l,-.64),mf,18),o===0||o===7){let c=o===0?0:1;i.quad(e(s,c),e(r,c),e(r,c,-.774),e(s,c,-.774),yo,3),i.beam(e(s,c,.018),e(r,c,.018),.068,.068,xe,3,5),i.beam(e(s,c,-.737),e(r,c,-.737),.046,.046,wn,2,4)}if(s===-35||r===32){let c=s===-35?-35:32;i.quad(e(c,l),e(c,a),e(c,a,-.791),e(c,l,-.791),yo,3)}if(!i.fast&&s%2===0){let c=o%2===0?1.34:-1.34;i.beam(e(s,a,-.693),e(s+c,l,-.693),.108,.11,pf,2,4),i.beam(e(s,a,-.698),e(s-c,l,-.698),.104,.104,pf,2,4)}}}for(let s of[-26.2,-17.45,13.1,23.4])for(let r of[129.06,139.69]){let o=Fi(s,r);xo(i,s,Tt,r,o-.64,1.17,!1,.83,Fi)}for(let s=-2;s<=2;s++){let r=Ie+s*9.66;Je(i,(a,l)=>{let c=r+_o(a)*l,h=133.14+ii(a)*l+.49*ii(a*2);return nt(c,Fi(c,h)-.958,h)},4.183,4.305,Tn,7,i.fast?20:40)}t(Ie,Tt+3.828,130.14,29.8,.952,.48,he,3),Fa(i,Ie,Tt+3.817,129.874,29.62,.829,1);for(let s of[-15.42,-7.1,3.13,10.92]){let r=Fi(s,130.14)-.75;i.beam(nt(s,Tt+4.042,130.14),nt(s,r,130.14),.051,.051,xe,24,5)}i.flush()}function H1(i,t){let e=ei(i),n=t?Tt:-.046,s=ee(3621+t*71121),r=t?137.82:146.5,o=t?91.47:82.1,a=[],l=[],c=U(7944236),h=U(12038817),f=U(6505530),u=U(9673632),d=U(5762977);for(let x=-8;x<8;x++){let p=Ie+vo*(x+.5),g=o+3.4*_o(x*.72)+(t?2.7*ii(x*.68):0),M=r,v=i.fast,y=(T,S,_=0)=>nt(p+_,n+T,S),w=v?6:13;for(let T=0;T<w;T++){let S=Wt(g,r-1.9,T/w),_=Wt(g,r-1.9,(T+1)/w);if(i.beam(y(.017,S),y(1.009,S),.038,.039,xe,24,5),i.beam(y(.964,S),y(.964,_),.044,.044,h,24,6),T%5!==4&&(i.quad(y(.142,S+.103),y(.142,_-.103),y(.841,_-.103),y(.841,S+.103),t?he:f,t?3:2),!v)){i.beam(y(.169,S),y(.169,_),.031,.03,xe,24,4),i.beam(y(.803,S),y(.803,_),.028,.029,h,24,4);for(let b=1;b<=4;b++){let A=Wt(S,_,b/5);i.quad(y(.169,A,-.028),y(.169,A+.054,-.028),y(.806,A+.054,-.028),y(.806,A,-.028),t?xe:wn,24),i.quad(y(.169,A,.028),y(.169,A+.054,.028),y(.806,A+.054,.028),y(.806,A,.028),t?xe:wn,24)}}}if(!t&&x<7){let T=x===-1?U(10575947):c;i.quad(y(.014,g,.17),y(.014,g,vo-.17),y(.014,M,vo-.17),y(.014,M,.17),T,22)}if(e(p,n+.538,M,.317,1.16,2.347,u,24),e(p,n+1.123,M,.328,.074,2.393,U(1585207),19),e(p,n+.568,M-1.182,.287,.896,.061,U(1123890),3),e(p,n+1.383,M-.394,.083,.719,.075,he,3),e(p,n+1.604,M-.437,.371,.381,.185,he,3),Oi(i,y(1.431,M-.538,-.159),y(1.431,M-.538,.159),y(1.773,M-.538,.159),y(1.773,M-.538,-.159),1622,312,200,200),!v){for(let T=0;T<4;T++){let S=.382+T*.149;for(let _ of[-1,1])i.beam(y(S,M-1.218,.087*_),y(S+.089,M-1.219),.016,.017,d,7,4)}e(p,n+1.178,M-.858,.17,.031,.192,d,7),e(p,n+.913,M+1.214,.265,.132,.066,U(14964278),7)}if(x<7){let T=p+.5*vo,S=n+2.81;e(T,S,M+.933,1.234,.524,.15,U(1646634),1),Oi(i,nt(T-.571,S-.238,M+.837),nt(T+.571,S-.238,M+.837),nt(T+.571,S+.237,M+.837),nt(T-.571,S+.237,M+.837),1200,312,420,200,1.128),i.beam(nt(T,S+.26,M+.933),nt(T,t?Fi(T,M)-.764:ni,M+.933),.031,.031,he,3,5)}if(x===-1||x>=7)continue;let E=(t?17:9)+Math.floor(s()*7);for(let T=0;T<E;T++){let S=r-2.91-T*1.553-1.91*s()-.3*ii(x+T),_=p+.84+(s()-.5)*.53;hn(hn(_-Ie)-6.665)<1.14&&!t&&hn((S-41+5.5)%11-5.5)<1.25||a.some(b=>hn(b[2]-S)<.698&&hn(b[0]-_)<.731)||a.push([_,n,S,(s()-.5)*1.15])}}for(let x=0;x<(t?96:66);x++){let p=Ie+(s()-.5)*27.13,g=o+3.4+s()*(t?25:43);if(hn(p-Ie)<1.56||hn(hn(p-Ie)-6.665)<1.12)continue;let M=Math.round((p-Ie)/vo),v=Ie+vo*M+(s()-.5)*.424;hn(v-Ie)<1.063||hn(v-Ie)>12.3||a.some(y=>hn(y[0]-v)<.88&&hn(y[2]-g)<1.322)||a.push([v,n,g,(s()-.5)*1.2])}let m=[15193009,1719896,2245425,14827825,13420730,2389126,3234721,2109771,9847081,1910830];for(let x=0;x<17;x++){let p=Ie+(x%2===0?-1:1)*(2.64+s()*9.141),g=o-6.5-s()*17.6;!t&&hn(hn(p-Ie)-6.665)<1.29&&(p+=1.66),!(hn(p-Ie)<1.21||l.some(M=>hn(M[0]-p)<.98&&hn(M[1]-g)<1.42))&&l.push([p,g,.896+s()*.21,s()-.51,m[x%10],x%4===2?13617331:null,x%3?3027786:null,1,s()])}i.flush(),hs(i,285,()=>{$c(i,nt,a,t?724:913),Us(i,(x,p,g)=>nt(x,n+p+.041,g),l)})}function G1(i){Qv(i),i.storey=1,ty(i),hs(i,480,()=>H1(i,0)),i.storey=2,ey(i),hs(i,480,()=>H1(i,1)),i.storey=0}var{min:rh,max:Oa,hypot:ny,abs:W1}=Math,Mn=U(16316137),Mo=U(16236376),q1=U(16165155),iy=U(10791334),_f=U(4211782),Mf=U(7631211),xf=U(7898249),sy=U(12831949),ry=U(6316352),Ne=(i,t=0)=>nt(i[0],i[1]+t,i[2]),wf=i=>(i=Oa(0,rh(1,i)),i*i*(3-2*i)),ih=i=>i.map(t=>t[0]),vf=i=>i.map(t=>t[1]),dr=(i,t)=>i.map((e,n)=>Ni(e,typeof t=="number"?t:t(e,n)));function Sf(i,t,e){let n;for(let s=0;s<t.length;s++){let r=t[s],o=e(s,r);if(s){let a=t[s-1];i.quad(Ne(a[0]),Ne(a[1]),Ne(r[1]),Ne(r[0]),n[0],16,n[1],o[1],o[0])}n=o}}var bf=(i,t,e=4.4)=>[[i,.935,e],[t,.935,e]];function Ba(i,t){let e=i[Oa(0,t-1)],n=i[rh(i.length-1,t+1)],s=Oa(1e-4,_i(e,n)),r=(n[2]-e[2])/s,o=(e[0]-n[0])/s,[a,l,c]=i[t];return(h,f)=>nt(a+h*r,l+f,c+h*o)}function sh(i){let t=[0];for(let e=1;e<i.length;e++)t.push(t[e-1]+_i(i[e],i[e-1]));return t}function Hn(i,t,e=Mn,n=.161,s=0,r=0,o=0){if(t.length<2)return;let a=sh(t),l=Ba(t,0);for(let c=1;c<t.length;c++){let h=Ba(t,c),f=a[c]-a[c-1],u=s-n/2,d=s+n/2;if(f>1e-4){let m=l(u,.041),x=l(d,.041),p=h(u,.041),g=h(d,.041);if(!r)i.quad(m,x,g,p,e,3);else for(let M=Math.floor(a[c-1]/r)*r;M<a[c];M+=r){let v=Oa(0,(M-a[c-1])/f),y=rh(1,(M+o-a[c-1])/f);v<y&&i.quad(m.clone().lerp(p,v),x.clone().lerp(g,v),x.clone().lerp(g,y),m.clone().lerp(p,y),e,3)}}l=h}}function yf(i,t,e,n=1,s=.5){let r=Ni(t[e],s),o=Ni(t[e-1],s),a=Ni(t[e+1],s),l=n/_i(o,a),c=(a[0]-o[0])*l,h=(a[2]-o[2])*l,f=(a[1]-o[1])*l,u=(t[e][1][1]-t[e][0][1])/_i(...t[e])*n,d=(m,x)=>nt(r[0]+c*x+h*m,r[1]+f*x+u*m+.068,r[2]+h*x-c*m);i.tri(d(0,1.92),d(-.686,.075),d(.686,.075),Mn,3),i.quad(d(-.164,.08),d(-.164,-1.67),d(.164,-1.67),d(.164,.08),Mn,3)}function X1(i,t,e=-1e3){let n=sh(t),s=Ba(t,0),r=-3,o=a=>.147+.676*wf((W1(a-e)-2.35)/2.77);for(let a=1;a<t.length;a++){let l=Ba(t,a),c=W1(n[a]-e),h=o(n[a-1]),f=o(n[a]),u=(m,x,p,g,M=3)=>i.quad(s(m,p),s(x,p),l(x,p),l(m,p),g,M),d=(m,x,p,g,M=3)=>i.quad(s(m,x),s(m,p),l(m,p),l(m,x),g,M);d(0,-6,.149,Mf,15),d(.39,-.36,.148,xf),u(0,.392,.148,c<3.8?Math.floor(n[a]*1.9)%2?q1:_f:iy),c>2.32&&(i.quad(s(.171,h-.23),s(.171,h),l(.171,f),l(.171,f-.23),sy,24),i.quad(s(.171-.097,h),s(.171+.095,h),l(.171+.095,f),l(.171-.097,f),Mn,3),i.fast||i.quad(s(.171-.03,h-.152),s(.171-.03,h-.09),l(.171-.03,f-.09),l(.171-.03,f-.152),xf,3),n[a]-r>2.42&&f>.36&&(i.beam(l(.171,.11),l(.171,f),.08,.08,xf,3,4),!i.fast&&f>.78&&i.beam(l(.171,f),l(.171,f+.142),.058,.048,Mn,3,4),r=n[a])),s=l}}function oy(i,t,e){let{pavement:n,edge:s,nose:r,cut:[o],radius:a}=t,l=Ni(n[0],.5);Sf(i,n,()=>bf(.06,.06));for(let x=1;x<r.length;x++)i.tri(Ne(l,.146),Ne(r[x-1],.146),Ne(r[x],.146),ry,5),i.quad(Ne(r[x-1]),Ne(r[x-1],.146),Ne(r[x],.146),Ne(r[x]),Mf,3);let c=sh(s);X1(i,s,c[o+8]),i.quad(Ne(r[0],-.081),Ne(r[0],.146),Ne(r[16],.146),Ne(r[16],-.081),Mf,3);let h=dr(n,.5),f=sh(h),u=e===2?Mo:Mn,d=a+.27;for(let x=1;x<n.length-1;x++){let p=_i(...n[x]);if(f[x]<d+1.57||p<.37)continue;let g=f.findIndex(v=>v>f[x]+rh(.8,.42*p)),M=g<0?h[x]:h[g];for(let v of[0,1])Hn(i,[n[x][v],M],u,.227);d=f[x]}let m=Qn(l,r[8],.51);i.beam(Ne(m,.126),Ne(m,.269),.158,.14,_f,3,8);for(let x=0;x<6;x++){let p=.269+x*.137;i.beam(Ne(m,p),Ne(m,p+.137),.091,.091,x%2?q1:_f,3,8)}i.beam(Ne(m,1.091),Ne(m,1.174),.093,.059,Mn,3,8)}function ay(i,t,e,n,s,r=.78){let[o,a]=t,l=(u,d,m)=>{let x=Math.round((u.length-1-d)*r)+d,p=u.slice(0,x+1).map((g,M)=>{let v=.327*(1-wf((M-d)/(x-d)));return Ba(u,M)(m*v,0)});for(let g=0;g<p.length-1;g++){let M=p[g],v=p[g+1],y=v.clone().sub(M),w=.085/Oa(1e-4,ny(y.z,y.x));y.set(y.z*w,0,-y.x*w),M.y+=.041;let E=v.clone();E.y+=.041,i.quad(M.clone().sub(y),M.clone().add(y),E.clone().add(y),E.clone().sub(y),s,3)}return x},c=l(o,e,-1),h=l(a,n,1),f=Qn(o[c],a[h],.5);Hn(i,[o[c],f,a[h]],s,.155),Hn(i,[f,...o.slice(c+1)],s,.152,0,s===Mo?0:5,2.61)}function Y1(i,t){if(!t)return;let{branches:e,side:n,trunk:s,eastEntry:r,eastSide:o,eastTaper:a,splitters:l}=t,c=[...e,r];for(let h=0;h<c.length;h++){let f=c[h],u=f.length-1;Sf(i,f,(d,m)=>{let x=wf(d/(u*.8));return bf(-1+.56*x,h===3||h===4?1:1-.56*x,_i(...m)*.5)}),h!==4?(Hn(i,dr(f.slice(0,14),.5),Mn,.158,0,5.4,2.63),yf(i,f,49,h<2?-1:1)):Hn(i,dr(f.slice(0,18),.5),Mo,.155,0,5,2.33)}for(let[h,f]of l.entries()){oy(i,f,h);let u=h===0?n:h===4?o:vf(c[h-1]),d=ih(c[h]);ay(i,[u,d],...f.cut,h===2?Mo:Mn)}for(let[h,f]of[[3,s],[4,a]]){let u=[...vf(c[h]),...vf(f).slice(1)];Sf(i,f,()=>bf(-.33,1)),X1(i,u),Hn(i,u,Mn,.154,-.337)}Hn(i,dr(s.slice(0,8),.25),Mn,.147,0,5.8,2.84),Hn(i,dr(s.slice(0,8),.75),Mn,.147,0,5.8,2.84),Hn(i,dr(s.slice(0,8),.5),Mo,.164),Hn(i,dr(s.slice(7,11),.5),Mo,.164,0,4.7,2.19),Hn(i,ih(s).slice(0,10),Mn,.156,0,5.1,2.72),Hn(i,ih(s).slice(10,16),Mn,.154,0,3.44,1.45),Hn(i,ih(a).slice(0,10),Mn,.15,0,4.24,2.21),yf(i,s,8,-1,.24),yf(i,s,8,1,.76),i.flush()}var{sin:So,cos:bo,PI:Tf}=Math,Gn=U(1054234),wo=U(2239534),pr=U(11580851),Z1=U(14279135),ly=U(1316378),Ef=U(3752776),J1=U(15483174),K1=U(16756024),$1=U(16774876);function j1(i,t){let{level:e,m:n,type:s,pose:r,id:o}=t,[a,l,c,h]=r,f=bo(h),u=So(h),d=(Gc(e,n+2)[1]-Gc(e,n-2)[1])/4,m=(k,J,j)=>nt(a+k*f-j*u,l+J+d*k,c+j*f+k*u),x=ei(i,m),p=s?1.123:1.274,g=s?4.39:5.88,M=s?2.94:3.199,v=U(s?13286829:o%3?6209331:5552433),y=s?U(15591904):U(9231190),w=s?U(8550254):U(3770667),E=U(1188644),T=U(2766386),S=s?1.29:1.229,_=s?[g-.94]:[.49,g-.918],b=[-g*.532,g*.556],A=(k,J,j=.016)=>m(k,j,J),P=g+.79,I=p+.57,z=U(2369574),V=U(5856350),N=U(7501433);i.quad(A(-g,-p),A(g,-p),A(g,p),A(-g,p),z,1);for(let k of[-1,1])i.quad(A(-g,k*p),A(g,k*p),A(P,k*I),A(-P,k*I),z,1,z,N,N),i.quad(A(k*g,-p),A(k*g,p),A(k*P,I),A(k*P,-I),z,1,z,V,V);let X=(k,J,j,rt=.223)=>{let Et=[];for(let xt=0;xt<4;xt++){let q=xt<2?1:-1,Y=xt===0||xt===3?-1:1;for(let it=0;it<=3;it++){let yt=(xt-1)*Tf*.5+it*Tf/6;Et.push(m(q*(J-rt)+rt*bo(yt),k,Y*(j-rt)+rt*So(yt)))}}return Et},L,H=(k,J,j,rt,Et=3,xt=.237)=>{let q=X(k,g+j,p+J,xt);if(L)for(let Y=0;Y<q.length;Y++){let it=(Y+1)%q.length,yt=Nt(rt,.898+.095*bo(.393*Y+.461)+.061*So(.393*Y));i.quad(L[Y],L[it],q[it],q[Y],yt,Et)}L=q};H(.265,-.078,-.13,Gn),H(.352,-.015,-.032,Gn),H(.627,0,0,w),H(S,0,0,v),H(S+.115,0,0,Gn),H(M-.376,0,-.036,E,23),H(M-.226,0,-.058,Gn),H(M-.125,-.046,-.083,v),H(M,-.174,-.184,y);for(let k=0;k<L.length;k++)i.tri(L[k],L[(k+1)%L.length],m(0,M+.048,0),y,3);for(let k of[-1,1]){let J=(j,rt,Et,xt,q,Y,it=.024)=>{let yt=(pt,Ot)=>m(k*(g+it-.033*(Ot-S)),Ot,pt);i.quad(yt(j,Et),yt(rt,Et),yt(rt,xt),yt(j,xt),q,Y)};J(.19-p,p-.19,.98,M-.267,Gn,1,.033),J(.224-p,p-.224,1.168,M-.399,U(k===1?1519671:1516070),23,.059),J(-.302,.302,.441,.586,U(15449399),3,.023),J(-.73,.73,.748,.89,wo,3,.03);for(let j of[-1,1]){let rt=j*(p-.392);J(rt-.152,rt+.152,.606,.892,Gn,3,.035),J(rt-.124,rt+.124,.713,.831,k===1?$1:J1,7,.048),J(rt-.123,rt+.123,.634,.687,k===1?K1:J1,7,.048)}if(k===1){let j=(rt,Et)=>m(g+.028,Et,rt);if(Oi(i,j(-.808,M-.782),j(.808,M-.782),j(.808,M-.319),j(-.808,M-.319),1360,208,340,102,1.19),!i.fast)for(let rt of[-.71,.235])i.beam(j(rt,1.208),j(rt+.34,1.554),.016,.02,Gn,1,4)}else if(J(-.72,.72,1.95,2.12,Nt(w,.9),3,.069),!i.fast)for(let j=0;j<6;j++)J(-.68,.68,1.158+j*.096,1.193+j*.096,wo,3,.089)}for(let k of[-1,1]){let J=(q,Y,it=.008)=>m(q,Y,k*(p+it)),j=(q,Y,it,yt,pt,Ot=1,me)=>i.quad(J(q,it,me),J(Y,it,me),J(Y,yt,me),J(q,yt,me),pt,Ot),rt=s?6:8,Et=-g+.27,xt=(2*g-.54)/rt;for(let q=0;q<rt;q++){let Y=Et+q*xt;j(Y,Y+.048,S+.032,M-.283,Gn);let it=Nt(U(3360592),.79+.094*((q+o)%4));i.quad(J(Y+.068,S+.142),J(Y+xt-.019,S+.142),J(Y+xt-.019,M-.409),J(Y+.068,M-.409),U(857623),23,E,it,it),i.fast||(j(Y+.062,Y+xt-.02,M-.833,M-.801,wo,3,.017),j(Y+xt*.46,Y+xt*.48,M-.802,M-.421,wo,3,.017),j(Y+.139,Y+.183,S+.26,M-.926,Nt(pr,.24),3,.016),j(Y+.32,Y+.736,S+.15,S+.237,U(2637640),1,.016))}if(j(.21-g,g-.21,S-.063,S-.035,Nt(v,1.19),3,.018),j(.24-g,g-.24,.354,.417,w,3,.021),!s){let it=k<0?-3.83:-.15,yt=k<0?-.15:-3.83;Oi(i,J(it,.66,.025),J(yt,.66,.025),J(yt,S-.067,.025),J(it,S-.067,.025),0,312,1200,200,.985)}if(o===19&&k===1){let it=S-.009,yt=it-(2.535-.295)*290/720,pt=(Ot,me)=>J(Ot,me,.032);i.flush(),i.quad(pt(2.535,yt),pt(.295,yt),pt(.295,it),pt(2.535,it),[0,0,1],26,[1,0,1],[1,1,1],[0,1,1]),i.flush(!0)}if(k<0)for(let q of _){j(q-.57,q+.57,.285,M-.284,Gn,1,.036);for(let Y of[-1,1]){let it=q+Y*.261-.209;j(it,it+.414,.626,M-.389,E,23,.05),j(it,it+.414,.411,.572,wo,3,.046),j(it+.06,it+.38,1.381,1.41,Nt(pr,.6),24,.062)}j(q-.528,q+.528,.271,.322,pr,3,.032)}for(let q of[-1,1])j(q*(g-.414)-.06,q*(g-.414)+.06,.56,.65,K1,7,.029);if(!i.fast){for(let q=0;q<9;q++)j(-g+.36,-g+1.7,.624+q*.059,.648+q*.059,Nt(w,.76),3,.04);i.beam(J(g-.34,M-.45),J(g+.152,M-.53,.33),.045,.051,Gn,1,5),x(g+.135,M-.752,k*(p+.339),.18,.552,.206,wo),j(g-.54,g-.32,S-.169,S-.051,$1,3,.02)}for(let q of b){let Y=s?.433:.5,it=i.fast?9:18,yt=pt=>(Ot,me)=>J(q+Ot,Y+me,pt);if(en(i,yt(.041),Y*1.073,Gn,1,it),Je(i,(pt,Ot)=>J(q+Ot*bo(pt),Y+Ot*So(pt),.047),Y*.994,Y*1.064,w,3,it),en(i,yt(.058),Y,ly,1,it,Gn),en(i,yt(.065),Y*.598,pr,24,it,Ef),!i.fast){Je(i,(pt,Ot)=>J(q+Ot*bo(pt),Y+Ot*So(pt),.074),Y*.48,Y*.554,Z1,24,it),en(i,yt(.079),.123,Ef,3,12,Z1);for(let pt=0;pt<7;pt++){let Ot=2*Tf*pt/7;en(i,(me,F)=>J(q+me+.169*bo(Ot),Y+F+.169*So(Ot),.089),.032,Gn,1,5)}}}}x(-.625,M+.116,0,3.24,.213,1.432,y,3);for(let k of[-g+.91,g-1.37])x(k,M+.083,0,.746,.129,.597,Nt(pr,1.09),3);for(let k=0;k<3;k++){let J=-1.823+k*.599;if(en(i,(j,rt)=>m(J+j,M+.227,rt),.235,Ef,3,i.fast?7:14),!i.fast){en(i,(j,rt)=>m(J+j,M+.233,rt),.091,pr,3,9);for(let j=-2;j<=2;j++)i.beam(m(J+.064*j,M+.241,-.19),m(J+.064*j,M+.241,.19),.009,.009,pr,3,3)}}if(!i.fast)for(let k=0;k<9;k++)x(-.208+k*.108,M+.227,.02,.041,.024,.981,Nt(w,.67),3);i.flush()}var{sin:cy,cos:hy,abs:Bi,max:uy}=Math,mr=U(15855839),fy=U(11251369),Q1=U(7631212),tm=U(2458811);function dy(i,t){let e=yi[t],n=ls[t],s=ee(436),r=([a,l,c,h])=>(f,u=0)=>nt(a-cy(h)*f,l+u,c+hy(h)*f),o=r(n[0]);for(let a=1;a<n.length;a++){let l=n[a],c=r(l),[h,,f]=l,u=(v,y,w,E,T=3)=>i.quad(o(v,w),o(y,w),c(y,w),c(v,w),E,T),d=(v,y,w,E,T=3)=>i.quad(o(v,y),o(v,w),c(v,w),c(v,y),E,T),m=.893+s()*.051,x=[-1,m,e],p=[1,m,e];i.quad(o(-e),o(e),c(e),c(-e),x,16,p,p,x);let g=f<(t?163:177.4)&&h>-39&&h<32,M=a<5||a>n.length-6;a%4<2&&!M&&u(-.083,.083,.024,mr);for(let v of[1,-1]){let y=v<0,w=e*v;if(t===1&&y&&a>Ca&&a<=Yc||(u(w-v*.357,w-v*.211,.023,mr),u(w,w+v*.396,.147,fy),d(w,-.017,.15,Q1,9),d(w+v*.39,-.21,.152,he,3),t&&h>-33&&h<27&&f<158.1?(d(w,-.927,-.006,U(4674130),3),d(w,-.71,-.614,U(14993800),7),v===1&&u(-e,e,-.93,U(3088925),18)):(d(w,-(t?8.05:5.85),-.019,Q1,15),t&&v===1&&f<231&&(d(w+.068,-3.02,-2.43,tm,3),d(w+.069,-3.31,-3.19,U(10406870),3))),y&&g))continue;let S=w+v*.174;d(S,.58,.791,xe,24),u(S-.103,S+.1,.805,mr),i.fast?a%2===0&&d(S,.109,.613,he,3):(d(S,.565,.631,he,3),d(S,.899,.935,he,24),a%2===0&&i.beam(c(S,.149),c(S,.929),.079,.079,he,3,4))}if(!M&&a%17===1&&!g){let v=r(n[a+1]),y=(w,E)=>{let T=c(2.39+w,.042),S=(E<0?o:v)(2.39+w,.042);return T.lerp(S,Bi(E)/T.distanceTo(S))};i.tri(y(0,1.36),y(.648,-.06),y(-.648,-.06),mr,3),i.quad(y(-.142,-.05),y(.142,-.05),y(.142,-1.68),y(-.142,-1.68),mr,3)}if(!M&&a%13===3&&!g&&!(t===1&&a>Ca-2&&a<Yc+2)){let v=-e-.68;i.beam(c(v,-4),c(v,5.76),.097,.058,he,3,7),i.beam(c(v,5.71),c(v+1.41,6.07),.069,.058,xe,3,5),i.beam(c(v+1.15,6.04),c(v+1.94,6.05),.133,.123,U(4936529),3,5),i.beam(c(v+1.22,5.954),c(v+1.87,5.95),.084,.073,Tn,7,4)}o=c}i.flush()}function py(i,t){let e=ei(i),n=ee(2104+t*555),s=t?Tt:-.046,r=t?148.5:166.38,o=[];for(let a of[-19.5,-13.9,-7.2,2.3,8.74,14.6]){let l=(f,u=0)=>nt(a+1.33*f,s+u,r-2.03-f*(t?4.1:9.831)),c=(f,u)=>o.some(d=>Bi(d[0]-f)<.693&&Bi(d[2]-u)<.808);for(let f=0;f<=(t?1:3);f++){let u=f/(t?1:3);i.beam(l(u,.034),l(u,1.057),.046,.048,xe,24,6),i.beam(l(u,.01),l(u,.094),.213,.163,he,3,6)}for(let f of[.454,.93])i.quad(l(0,f),l(1,f),l(1,f+.104),l(0,f+.104),U(2375005),3);let h=5+Math.floor(7*n());for(let f=0;f<h;f++){let u=(f+.49)/(h+.629),d=a+1.43*u+.654+n()*1.28,m=r-1.83-u*(t?5.264:11.69);c(d,m)||Bi(d+2.25)<1.94||!t&&Bi(m-155.6)<1.1&&[-22.3,-11.9,6.72,17.2].some(x=>Bi(d-x)<.994)||!t&&Bi(m-158.9)<.8&&Bi(d+1.7)<2.3||o.push([d,s,m,(n()-.5)*1.26])}}for(let a of[-16.9,-7.39,4.9,15.42])(t||a!==15.42)&&o.push([a,s,r-1.69,2.74+n()*.86]);if(!t){for(let a of[-1,1]){let l=a<0?-26:24,c=a<0?-32.8:26.8,h=(l+c)/2,f=Bi(l-c)+.27;e(h,2.695,154.11,f,5.986,10.88,U(8748918),15),e(h,3.84,159.59,f,.595,.13,tm,3),e(h,3.41,159.59,f,.087,.144,mr,3),e(l-a*.15,2.81,154.33,.691,5.808,11.04,he,3);for(let u=0;u<8;u++){let d=149.3+u*1.35;e(l-a*.54,2.82,d,.16,5.786,.152,U(9659456),2)}cs(i,(u,d)=>nt(l-a*.45,s+d,160+u*6.16),3)}for(let a=-22;a<20;a+=6.83){let l=(c,h)=>nt(a+5.76*c,Tt-.987+h,159.32);i.beam(l(0,0),l(1,0),.146,.146,U(7557180),2,5),i.beam(l(.067,-.149),l(.933,-.149),.065,.065,Tn,7,4)}}hs(i,360,()=>$c(i,nt,o,t?4328:13771))}function em(i,t){Y1(i,t.junction);let e=ei(i);for(let s of[0,1]){dy(i,s),py(i,s);let r=Tt*s,o=s?148.5:166.38,a=s?-28:-23,l=s?23:18;for(let c=a;c<l;c+=2.1)e(c+.983,r+.037,o-.374,1.973,.085,.425,U(12629123),3),!(Math.floor((c-a)/2.1)%3===1||Bi(c+2.25)<1.66)&&cs(i,(f,u)=>nt(c+2.1*f,r+u,o-.796),1);for(let c of[-23,-10.4,5.72,17.04]){if(!s&&c===-23)continue;let h=o-1.182;i.beam(nt(c,r,h),nt(c,r+2.92,h),.051,.051,xe,24,7),e(c,r+2.43,h,.811,.773,.091,he,3),Oi(i,nt(c-.389,r+2.064,h-.065),nt(c+.389,r+2.064,h-.065),nt(c+.389,r+2.797,h-.065),nt(c-.389,r+2.797,h-.065),1824,312,224,200)}if(!s){for(let c of[-22.3,-11.9,6.72,17.2])xo(i,c,0,155.6,Tt-.91,.87,!0,.76);for(let c of[-16,-4.1,11.85])e(c,Tt-1.018,154,.114,.074,9.32,Tn,7)}for(let c of[-1,1])e(-2.4,r+.033,o-1.45+c*.095,s?44.7:38.12,.028,.045,U(14008185),3)}i.flush();let n=(s,r)=>uy(-.24,(r-163)*.112-.38);for(let s=-17;s<7;s+=3.2){let r=n(s,216),o=n(s+3.2,216);i.beam(nt(s,r,216),nt(s,r+1,216),.05,.051,he,3),i.beam(nt(s,r+1,216),nt(s+3.2,o+1,216),.041,.041,xe,24,5)}for(let[s,r]of[[-17,186],[-4.8,198],[15,189],[3.91,221],[-26,215]]){let o=n(s,r);i.beam(nt(s,o-.3,r),nt(s,o+6.3,r),.09,.058,he,3),i.beam(nt(s,o+6.3,r),nt(s,o+6.56,r),.25,.118,mr,7)}i.flush(),hs(i,682,()=>{for(let s of ho)j1(i,s)})}var{sin:Oe,cos:nn,PI:oh,abs:my}=Math,si=2*oh;function gy(i,t,e,n,s){let r=ee(s),o=U(4858904),a=U(3549220),l=U(4285731),c=U(1583897),h=(m,x,p)=>t(x*nn(m),p,x*Oe(m)),f=[13964357,14430544,13835050,9572916,15901241,15386720,15943203];Je(i,(m,x)=>h(m,e,x),-.05,.231,o,2,n),Je(i,(m,x)=>h(m,x,.239),e-.686,e,a,1,n),Je(i,(m,x)=>h(m,e-.684,x),.012,.24,c,2,n);for(let m=0;m<n;m++){let x=si*m/n,p=si*(m+1)/n,g=Nt(o,.71+.46*r());i.quad(h(x,e-.038,.017),h(p,e-.04,.017),h(p,e+.027,.279),h(x,e+.027,.279),g,2),i.fast||i.beam(h(x,e+.038,.278),h(p,e+.038,.278),.023,.023,U(11687992),2,4)}if(!i.fast)for(let m=0;m<n;m++){let x=(m+.5)*si/n,p=(M,v,y)=>t(e*nn(x)+v*nn(M),y,e*Oe(x)+v*Oe(M)),g=U(7417631,.69+r()*.587);for(let M=0;M<9;M++){let v=si*M/9,y=si*(M+1)/9,w=Nt(g,.67+.362*nn(v+.61));i.quad(p(v,.111,.004),p(y,.111,.004),p(y,.156,.289),p(v,.156,.289),Nt(w,.43),2,Nt(w,.55),w,w),i.quad(p(v,.169,.268),p(y,.169,.268),p(y,.173,.321),p(v,.173,.321),Nt(w,1.47),2)}}let d=n*(i.fast?5:18);for(let m=0;m<d;m++){let x=r()*si,p=e-r()*.648,g=.328+r()*.192,M=nn(x)*p,v=Oe(x)*p,y=(T,S,_)=>t(M+T,S,v+_),w=(i.fast?.163:.073)+.093*r(),E=U(f[Math.floor(r()*(p>e-.264?4:3))+(p>e-.264?0:4)],.77+.41*r());for(let T=0;T<3;T++){let S=x+T*si/3,_=y(w*nn(S),g-.026,w*Oe(S)),b=y(w*nn(S+2.094),g-.026,w*Oe(S+2.094));i.tri(y(0,.21,0),_,b,c,5,l,Nt(l,.71+r()*.29));let A=.049*r()+w*.389;i.tri(y(0,g+.069,0),y(A*nn(S),g,A*Oe(S)),y(A*nn(S+2.094),g,A*Oe(S+2.094)),Nt(E,1.37),5,E,Nt(E,.72))}}}function xy(i){let t=ee(6203);for(let[e,n,s,r]of Hc){let o=(c,h,f)=>nt(e+h*nn(c),f,n+h*Oe(c)),a=i.fast?20:48;en(i,(c,h)=>nt(e+c,.16,n+h),r,U(2630938),5,a,U(4539942)),Je(i,(c,h)=>o(c,r,h),-.07,.325,U(6578784),15,a),Je(i,(c,h)=>o(c,h,.335),r-.273,r+.049,U(10393480),9,a),Je(i,(c,h)=>o(c,r-.271,h),.131,.335,U(4868403),3,a);let l=(c,h)=>nt(e+.173*Oe(c*5.2)+h*.89*c,s*c,n-.247*Oe(c*4.7)+.796*h*c);for(let c=0;c<12;c++){let h=c/12,f=.303*(1-h*.967),u=U(7828072,.671+t()*.7);if(i.beam(l(h,0),l(h+1/12,0),f,f-.024,u,2,9),c>=2){let d=t()*si,m=nn(d),x=Oe(d),p=(1-h)*.219,g=l(h+.219*(1-h),0),M=l(h+.87*(1-h),0);g.x+=m*s*.032,g.z+=x*s*.032,M.x+=m*s*.091,M.z+=x*s*.091,i.beam(l(h,0),g,p,.673*p,u,2,6),i.beam(g,M,.673*p,.011,u,2,5)}}if(!i.fast)for(let c=0;c<9;c++){let h=c*si/9;for(let f=0;f<5;f++){let u=f/12,d=.298*(1-u*.965),m=l(u,0),x=l(u+.071+t()*.046,0);m.x+=nn(h)*d,m.z+=Oe(h)*d,x.x+=nn(h)*(d-.033),x.z+=Oe(h)*(d-.033),i.beam(m,x,.021+t()*.018,.004,U(c%3===0?3619638:11906712),2,4)}}}i.flush()}function nm(i){xy(i);let t=(h,f,u)=>nt(-2.25+h,f,-35.75+u),e=(h,f,u)=>t(f*nn(h),u,f*Oe(h));en(i,(h,f)=>t(h,.059,f),5.513,U(3491398),3,64,U(1584171)),Je(i,(h,f)=>e(h,4.454,f),.016,.191,he,3,76),Je(i,(h,f)=>e(h,f,.193),4.37,4.59,xe,24,76),en(i,(h,f)=>t(h,.128,f),4.38,U(1656648),25,60,U(1588290)),gy(i,t,5.369,108,153);let n=[[-2.82,.654,.016],[-2.24,.851,.079],[-1.512,1.029,.136],[-.78,.898,.196],[-.08,.585,.19],[.477,.47,.173],[1.061,.489,.162],[1.575,.759,.186],[1.937,1.212,.243],[1.955,1.693,.295],[1.672,2.025,.316],[1.204,2.114,.333],[.756,1.994,.37],[.431,1.694,.386],[.36,1.315,.352],[.575,1.039,.254],[.881,1.012,.091],[1.043,1.227,.002]],s=new Pi(n.map(h=>new O(...h)),!1,"centripetal"),r=i.fast?63:114,o=(h,f)=>{let u=s.getPoint(h),d=s.getTangent(h),m=nn(f)*u.z;return t(u.x-m*d.y,u.y+m*d.x+.029,.23*Oe(f)+.48*Oe(h*oh*2.18))},a=i.fast?8:16,l=(h,f)=>{let u=f*si/a,d=my(nn(u)),m=d**11,x=.499+.288*Oe(u*1.88+h*5.13)+.117*Oe(h*15);return[.002+m*.119,.255+.417*x+.162*m,.279+.414*x+.188*m]};for(let h=0;h<r;h++){let f=h/r,u=(h+1)/r;for(let d=0;d<a;d++){let m=d*si/a,x=(d+1)*si/a;i.quad(o(f,m),o(u,m),o(u,x),o(f,x),l(f,d),25,l(u,d),l(u,d+1),l(f,d+1))}i.beam(o(f,oh),o(u,oh),.018,.017,U(10021336),24,4),i.beam(o(f,0),o(u,0),.028,.028,U(481622),24,4)}for(let h of[.215,.586,.844])i.beam(t(h,.11,.31),t(h,.39,.306),.055,.049,he,3,5);i.flush();let c=(h,f,u)=>nt(6.4+h,Tt+f,65.86+u);en(i,(h,f)=>c(h,.164,f),3.524,U(3954987),5,48),Je(i,(h,f)=>c(3.69*nn(h),f,3.69*Oe(h)),0,.342,U(5529177),3,48),Je(i,(h,f)=>c(f*nn(h),.351,f*Oe(h)),3.338,3.697,wn,2,48),hs(i,224,()=>Us(i,nt,[[9.74,-21.86,.976,-.424,3684937,14536375,2700091,1,.75],[10.49,-21.38,.89,-.37,10170160,4467494,13087893,.921,.4],[-12.2,-25.8,1.019,.186,1583675,null,6698793,.968,.92],[-11.34,-24.9,.969,-.122,13483682,14997695,3157035,.916,.58]]))}var{sin:zi,cos:Wn,exp:vy,abs:im,PI:za,max:yy,min:KS}=Math,Af=(i,t)=>vy(-i*i/(t*t));function sm(i,t,e,n,s,r,o,a,l){for(let c=0;c<t.length;c++){let[h,f,u]=t===uf?t[c]:L1[t[c]],d=e+(c-(t.length-1)*.5)*o,m=M=>h.map(([v,y])=>nt(d+v*r*.001,n+y*r*.001,M)),x=m(s),p=m(s+l);for(let M=0;M<f.length;M+=3){let v=f[M],y=f[M+1],w=f[M+2];i.tri(x[v],x[y],x[w],a,8),i.tri(p[v],p[w],p[y],Nt(a,.63),8)}let g=Nt(a,.47);for(let M of u)for(let v=1;v<M.length;v++){let y=M[v-1],w=M[v];i.quad(x[y],x[w],p[w],p[y],g,8)}}}function rm(i,t){let e=ee(30489);Us(i,nt);let n=U(8606520),s=U(3482396),r=U(6897187),o=U(3356995),a=U(9149085),l=U(8429733),c=U(16764283,1.11),h=U(2177602),f=ei(i),u=(S,_,b,A,P,I,z=2,V=P,N=7)=>i.beam(nt(S,b,_),nt(S,A,_),P,V,I,z,N),d=(S,_)=>{let A=(1-mt(37,64,im(S)))*mt(zn(S)-5,zn(S)+4,_)*(1-mt(6,14,_)),P=mt(Ui(S)-3,Ui(S)+3,_)*(1-mt(10,18,S)),I=1-.319*yy(A,P);I*=1-.23*Af(_+3,7)*Af(S-16,5);let z=.97+.086*zi(_*.073)+.044*Wn(S*.11);return U(10199717,I*z)},m=(S,_)=>ao(S/51,_/44);for(let S=0;S<51;S++)for(let _=0;_<44;_++){let z=function(V,N){i.quad(P[V],P[N],A(b[N],-1.35),A(b[V],-1.35),U(8748916),15),i.beam(A(b[V],-.027),A(b[N],-.027),.131,.127,a,3,5)},b=[m(S,_),m(S+1,_),m(S+1,_+1),m(S,_+1)],A=(V,N)=>nt(V[0],N,V[1]),P=b.map(V=>A(V,-.046)),I=b.map(V=>d(...V));i.quad(...P,I[0],4,...I.slice(1)),_===0&&z(0,1),S||z(0,3),S===50&&z(1,2)}i.flush();function x(S,_,b,A,P=6,I=1){let z=U(5057564,I),V=U(9918766,I);u(S,_,-.19,.31,A*1.18,U(3356219),3,A*1.12,12);let N=[];for(let X=0;X<=10;X++){let L=X/10,H=A*(1-.14*L+4.64*p(L)),k=L*b,J=[];for(let j=0;j<12;j++){let rt=j*za/6,Et=H*(1+.19*Wn(6*rt)*L*L);J.push(nt(S+Et*Wn(rt),k,_+Et*zi(rt)))}if(X>0)for(let j=0;j<12;j++){let rt=(j+1)%12,Et=Nt(z,(.83+.23*Wn((j-.8)*.5236))*(.92+.21*L));i.quad(N[j],N[rt],J[rt],J[j],Et,2)}N=J}if(!i.fast)for(let X=0;X<P;X++){let L=X*za*2/P+.16,H=k=>nt(S+A*(.63+4.26*p(k))*zi(L),b*(.125+.844*k),_+A*(.63+3.81*p(k))*Wn(L));for(let k=0;k<6;k++){let J=k/6,j=A*(.201+.21*J);i.beam(H(J),H(J+1/6),j,j+A*.049,Nt(V,.8+.14*Wn(L)),2,6)}}}function p(S){let _=S*S;return _*_}let g=(S,_,b=0)=>nt(S,lo(S,_)+b,zn(S)+rs(S)*_/16.08),M=U(6372907);for(let S=-47;S<53;S++){let _=S,b=S+1;for(let A=0;A<12;A++){let P=A*1.34,I=P+1.34,z=g(_,P),V=g(b,P),N=g(b,I),X=g(_,I);if(i.quad(z,V,N,X,Nt(U(6053992),.94+.056*zi(_*.31)),20),i.quad(g(_,P,-.39),g(b,P,-.39),g(b,I,-.39),g(_,I,-.39),Nt(M,.71+.047*Wn(S*.41)+.11*zi(P*.35)),2),A===0&&(i.quad(z,V,g(b,P,-1.27),g(_,P,-1.27),U(2830393),3),i.quad(g(_,P,-1.27),g(b,P,-1.27),g(b,I,-.68),g(_,I,-.68),U(4336160),2),i.beam(g(_,P,.02),g(b,P,.02),.066,.066,U(7503241),3,4)),A===11&&i.quad(X,N,g(b,I,-.9),g(_,I,-.9),o,3),S===52&&i.quad(V,N,g(b,I,-.92),g(b,P,-.92),o,3),!i.fast&&S%3===0&&A%3===1){let L=g(_,P,-.68),H=g(_,P,-1.04);i.beam(L,H,.056,.057,U(3613980),3,5),i.beam(H,g(_,P,-1.115),.092,.082,U(16768915,1.3),7,6)}!i.fast&&S%2===0&&i.beam(g(_,P,.017),g(_,I,.017),.033,.033,o,3,4)}}for(let S=-45;S<=49;S+=2)for(let _=0;_<8;_++){let b=.39+_*1.911,A=.39+(_+1)*1.911;for(let P of[-1,1]){let I=S+_%2;i.beam(g(I,b,-.546),g(I+P*2,A,-.546),.237,.238,P===1?U(7816751):U(6370594),2,4)}}for(let S=0;S<=8;S++){let _=.37+S*1.914;for(let b=-47;b<53;b+=2)i.beam(g(b,_,-.74),g(b+2,_,-.74),.169,.167,U(S%2?6304546:6701611),2,4)}for(let[S,_,b]of[[-34,12,1.09],[-17,9,1.147],[25.61,9,1.034],[35.75,6,1.059],[48.17,9,.696]])x(S,zn(S)+rs(S)*_/16.08,lo(S,_)-.834,b);i.flush();let v=(S,_,b=0)=>{let A=Wt(Ui(S),37,_);return nt(S,jn(S,A)+b,A)};for(let S=-56;S<12;S++){let _=S,b=S+1;for(let A=0;A<19;A++){let P=A/19,I=(A+1)/19,z=v(_,P),V=v(b,P),N=v(b,I),X=v(_,I);if(i.quad(z,V,N,X,U(A<2?6713720:7831365,.937+.144*e()),A<2?3:5),i.quad(v(_,P,-.71),v(b,P,-.71),v(b,I,-.71),v(_,I,-.71),Nt(s,.54+.08*e()),2),A===0||A===18){let L=A===0?0:1;i.quad(v(_,L),v(b,L),v(b,L,-.75),v(_,L,-.75),U(5990252),3),i.beam(v(_,L,.02),v(b,L,.02),.069,.07,a,3,4),i.beam(v(_,L,-.69),v(b,L,-.69),.049,.05,U(11715012),3,4)}if(S===11||S===-56){let L=S===11?12:-56;i.quad(v(L,P),v(L,I),v(L,I,-.83),v(L,P,-.83),o,3)}if(A<2&&!i.fast){let L=v(_,P,.027),H=v(b,P,.027);i.beam(L,v(b,I,.024),.026,.026,a,3,4),i.beam(H,v(_,I,.026),.026,.026,a,3,4)}}}let y=ee(8313);for(let S=0;S<(i.fast?1100:7360);S++){let _=S%4!==0,b=_?y()*29-18:y()*66-55,A=Ui(b)+3.44+y()*(_?6.2:15),P=jn(b,A),I=.193+y()*.692,z=(y()-.63)*.213,V=(.022+y()*.038)*(i.fast?2.48:1),N=nt(b+z,P+I,A+.1*y()),X=U(y()>.56?9999701:6385980,.66+.43*y());i.tri(nt(b-V,P-.08,A-.01),nt(b+V,P-.08,A+.014),N,X,5,U(6516017),U(12959074,.71+y()*.38))}i.flush();for(let S of[-51,-41,-31,-21,-11,6])for(let _ of[12,20,28,35])_<Ui(S)+1||x(S,_,jn(S,_)-.68,.48,6,.74);for(let S=12;S<=34;S+=6.6)for(let _=-51;_<=9;_+=6.38){if(S<Ui(_)+2.7)continue;let b=P=>{let I=_+Wn(P)*2.87,z=S+zi(P)*2.65;return nt(I,jn(I,z)-.83,z)},A=e()*6.28;for(let P=0;P<20;P++){let I=A+P*.269,z=b(I),V=b(I+.27);i.beam(z,V,.049,.049,c,7,4)}}for(let[S,_]of[[143,261],[243,285],[747,363],[809,350],[1192,349],[1326,375]]){let b=-.346+(S-728)*.01015,A=jn(b,21.46);u(b,21.46,A-.1,6.43+(390-_)*.01015,.034,o,3),f(b,A+.035,21.46,.244,.068,.251,o,3)}sm(i,uf,-.346,6.43,21.39,1.015,0,U(13633056),.127),i.flush(),f(-26.92,2.49,29.7,6.19,5.12,18.88,U(2630433),2),f(-23.67,2.4,29.7,.19,4.53,18.88,h,19);for(let S=0;S<6;S++)f(-23.53,2.42,20.7+S*3.12,.148,4.95,.145,o,3);f(-4.1,3.86,34.5,26.52,.812,.303,U(1649460),3),Fa(i,-4.1,3.86,34.33,26.38,.729,0),f(-8.5,3.46,25.49,24.6,.62,.41,U(1910828),3),sm(i,"\u68C0\u7968\u5165\u53E3",-3.45,3.246,25.244,.426,.688,U(16771759,1.24),.024);for(let S=-12;S<=3;S++){let _=-2.25+(S+.5)*1.61;if(!(im(_+2.25)<.68)){f(_,.516,26.3,.29,1.018,2.03,U(9871262),3),f(_,.636,25.271,.293,.705,.019,U(2699830),3),f(_,.419,25.249,.189,.006,.014,o,3);for(let b=0;b<3;b++)f(_,.963-b*.025,25.248,.064+.055*b,.015,.017,U(7536534),7);if(f(_,1.053,26.04,.3,.061,1.51,U(2242372),6),f(_,1.076,25.5,.19,.023,.21,U(5631915),7),f(_,1.415,26.23,.068,.71,.088,a,3),f(_,1.54,26.17,.258,.395,.135,U(3159096),3),f(_,1.54,26.09,.214,.338,.036,U(3374504),7),f(_,1.578,26.069,.163,.149,.012,U(1191761),7),f(_,1.456,26.069,.104,.012,.012,U(10018217),7),f(_,1.422,26.069,.146,.011,.012,U(16448751),7),S%2===0)for(let b=0;b<5;b++){let A=10.2+3.36*b;u(_,A,0,1.01,.041,a,3),u(_,A,.008,.079,.194,o,3),b<4&&i.beam(nt(_,.9,A),nt(_,.9,A+3.36),.029,.03,U(2440274),3,5)}}}for(let S of[-22,-13,7])f(S,1.24,20.19,2.38,2.52,1.76,U(10115369),2),f(S,1.63,19.28,2.17,1.04,.09,U(862009),6),f(S,2.59,20.17,2.68,.23,2.1,o,3);u(10.14,26.3,.07,13.7,.077,a,3,.04);let w=(S,_,b=0)=>nt(10.14-2.39*S,13.58-1.59*_-.48*S,26.3+zi(S*7.8)*.23+b);for(let S=0;S<39;S++){let _=S/39,b=(S+1)/39,A=U(14096419,.731+.241*Wn(8.9*_)),P=U(14096419,.731+.241*Wn(8.9*b));i.quad(w(_,0),w(b,0),w(b,1),w(_,1),A,8,P,P,A)}for(let[S,_,b]of[[5,5,3],[10,2,1],[12,4,1],[12,7,1],[10,9,1]]){let A=S===5?-za*.5:Math.atan2(5-_,5-S),P=I=>w((S+b*(I%2?.382:1)*Wn(A+I*za/5))/30,(_+b*(I%2?.382:1)*zi(A+I*za/5))/20,-.026);for(let I=0;I<10;I++)i.tri(w(S/30,_/20,-.026),P(I),P(I+1),U(16504619,.93),8)}i.flush();let E=(S,_=0,b=0)=>nt(Qe(S)+os(S)*_,co(S)+b,S);for(let S=-19;S<66;S++){i.quad(E(S),E(S+1),E(S+1,1),E(S,1),U(10266021,.981-.414*Af(S-1,9)),S<34?4:17);for(let _ of[0,1])i.quad(E(S,_),E(S+1,_),E(S+1,_,-7.46),E(S,_,-7.46),U(4477007),15),i.beam(E(S,_,.061),E(S+1,_,.061),.111,.11,o,3,5);S%3===1&&S>8&&i.beam(E(S,.54,.021),E(S+1,.54,.021),.034,.036,U(15263192),3,3)}for(let S of[0,1])cs(i,(_,b)=>E(-19+85*_,S,b),43,!0);for(let S=0;S<19;S++){let _=18+S,b=(A,P,I=0)=>nt(Wt(12,Qe(A),P),Wt(jn(12,A),co(A),P)+I,A);i.quad(b(_,0),b(_+1,0),b(_+1,1),b(_,1),U(4677934),5),i.quad(b(_,0),b(_+1,0),b(_+1,0,-5),b(_,0,-5),U(5194546),2)}let T=(S,_,b,A)=>{let P=(I,z=0,V=0)=>nt(S+Wn(A)*I+zi(A)*z,_+V,b-zi(A)*I+Wn(A)*z);f(S,_+.237,b,1.84,.422,.68,U(11230502),2,A),f(S,_+.468,b,1.942,.109,.769,U(12745271),2,A),f(S,_+.128,b,1.914,.098,.773,U(8864537),2,A),f(S,_+.512,b,1.754,.03,.618,U(4797208),1,A);for(let I=-5;I<=5;I++)i.beam(P(I*.17,-.356,.139),P(I*.17,-.356,.45),.011,.011,r,2,4);for(let I=0;I<(i.fast?26:87);I++){let z=(e()-.5)*1.86,V=(e()-.5)*.684,N=.693+.42*e(),X=P(z+.139*e()-.07,V+.18*e()-.09,N);if(i.tri(P(z-.051,V,.49),P(z+.064,V,.5),X,U(1853221),5,U(3235878),U(9540425)),I%2===0){let L=.02+.083*e(),H=U(I%3===0?15772208:I%3===1?13582417:14825517,.65+.46*e());i.tri(X.clone().add(Pe(-L,0,0)),X.clone().add(Pe(L,0,0)),X.clone().add(Pe(.02,L*1.38,.034)),H,5)}}};for(let S=0;S<11;S++){let _=-18.31+S*1.884;T(Qe(_)-.716,.012,_,-1.18)}for(let S=0;S<9;S++)T(25+S*3.19,.02,-3.4+.23*S,-.065);for(let S=0;S<5;S++)T(-26+S*2.29,.02,-9.1,.034*S);for(let S=0;S<6;S++){let _=81+S*2.94;T(Ze(_)-1.12,Tt+.027,_,-Math.atan2(2,Ze(_+1)-Ze(_-1)))}for(let S=0;S<5;S++){let _=-41+S*2.93;u(_,-28,0,5.72,.078,U(3423808),3,.049),f(_,5.55,-27.76,.16,.07,.79,o,3),f(_,5.512,-27.54,.14,.031,.35,c,7)}i.flush(),nm(i),V1(i),G1(i),em(i,t)}var om=vn+`
attribute vec4 params;
varying vec3 vPos;
varying vec4 vData;
void main(){
 vData=params;vPos=position;
 gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
}`,am=$n+`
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
}`,_y=Pe(0,1,0),ah=class{constructor(t,e,n,s=!1){this.fast=s,this.mat=t,this.root=e,this.range=n,this.arr=[]}tri(t,e,n,s,r=1,o=s,a=s){this.arr.length>=168e3&&this.flush(),this.arr.push(t.x,t.y,t.z,s[0],s[1],s[2],r,e.x,e.y,e.z,o[0],o[1],o[2],r,n.x,n.y,n.z,a[0],a[1],a[2],r)}quad(t,e,n,s,r,o=1,a=r,l=r,c=r){this.tri(t,e,n,r,o,a,l),this.tri(n,s,t,l,o,c,r)}beam(t,e,n,s,r,o=2,a=6,l=_y){if(this.fast){if(n<.024)return;a=Math.min(4,a)}let c=e.clone().sub(t);if(c.lengthSq()<1e-7)return;c.normalize();let h=(Math.abs(c.dot(l))>.973?Pe(0,0,1):l).clone().cross(c).normalize(),f=c.clone().cross(h),u,d;for(let m=0;m<=a;m++){let x=2*Math.PI*m/a+Math.PI/a,p=h.clone().multiplyScalar(Math.cos(x)).addScaledVector(f,Math.sin(x)),g=t.clone().addScaledVector(p,n),M=e.clone().addScaledVector(p,s);if(m){let v=o===7?1:.82+.205*p.y-.17*p.x+.096*p.z;this.quad(u,d,M,g,Nt(r,v),o)}u=g,d=M}}flush(t=!1){if(!this.arr.length)return;let e=new ze,n=new ta(new Float32Array(this.arr),7);e.setAttribute("position",new Hr(n,3,0)),e.setAttribute("params",new Hr(n,4,3)),e.computeBoundingSphere(),e.computeBoundingBox();let s=new fe(e,t?this.overlay:this.mat);t&&(s.userData.decal=!0),s.userData.range=this.range,s.userData.storey=this.storey,s.renderOrder=s.material.transparent?2.04:0,this.root.add(s),this.arr.length=0}},lh=class{constructor(t){this.mat=t.material(om,am,{side:qe}),this.root=new We,this.liquid=t.material(om,am,{side:qe,transparent:!0,depthWrite:!1,forceSinglePass:!0}),t.world.add(this.root),this.map=t.map,t.software&&(this.moving=new We),this.sites=[...tn.map(e=>({x:e.x,z:e.z,range:1360,generate:n=>D1(n,e,this.liquid)})),{x:3552,z:-11938,range:1730,generate:e=>{e.overlay=this.liquid,rm(e,this.map)}}];for(let[e,n,s]of[[-34,-3,.18],[-231,132,-.62]]){let r=(o,a,l)=>Pe(e+o*Math.cos(s)-l*Math.sin(s),2463.306+a,n+l*Math.cos(s)+o*Math.sin(s));this.sites.push({x:e,z:n,range:226,generate:o=>{let a=[[-6.04,.14,.99,.54,3299716,14594919,3491685,.91,1],[-5.21,1.19,.88,.928,13447725,11745313,4536104,1.15,0],[-4.48,1.45,1.037,.35,4014140,null,3293781,1.13,0],[-.423,1.56,1.06,.097,12017698,null,1382947,1.17,0],[.311,1.72,.915,-.77,14143673,13479273,null,.95,0],[2.733,-.414,.946,2.31,3505793,2959400,null,1.1,.74],[4.46,1.52,1.04,.42,4400934,null,null,.96,0],[5.177,1.48,.94,-.27,14792742,11087928,4472378,1,0]];Us(o,r,e===-34?a:a.slice(2,6))}})}for(let e of this.map.forks||[])this.sites.push({x:e.p[0],z:e.p[2],range:1660,generate:n=>R1(n,e)});for(let e of this.map.ports)this.sites.push({x:e.x,z:e.z,range:912,generate:n=>C1(n,e)});for(let[e,n]of this.map.roads.entries())for(let s=0;s<n.length-1;s+=68){let r=Math.min(n.length-1,s+68),[o,,a]=n[s+r>>1];this.sites.push({x:o,z:a,range:1660,generate:l=>A1(l,n,s,r,this.map.meta.roadInfo[e],e)})}}update(t){for(let e of this.sites)if(!e.ready&&Math.hypot(t.x-e.x,t.z-e.z)<e.range+326){let n=new ah(this.mat,this.root,e.range);if(e.generate(n),n.flush(),e.ready=!0,this.moving){let s=new ah(this.mat,this.moving,e.range,!0);e.generate(s),s.flush()}}for(let e of this.moving?[this.root,this.moving]:[this.root])for(let n of e.children){let s=n.geometry.boundingSphere;n.visible=s.center.distanceToSquared(t)<(s.radius+n.userData.range)**2}}};var My=[["noise",1024,1024],["canopy",1024,1024],["earth",512,512],["stone",512,512],["sunny",2048,512],["cloud",1024,256],["dusk",1024,256],["light",1024,1024],["cliff",512,512],...[2688,1344,672,336,168].map(i=>["trees",i,i]),["canopy",128,128],["cliff",256,256],["noise",256,256],["sprays",1024,1024],["boards",2048,512],["irradiance",1024,1024],["ysj",512,256]],Cf=new O,lm=new O,Sy=new O,db=new Float32Array(64);function cm(){if(typeof WebAssembly>"u")return!1;let i;try{if(i=document.createElement("canvas").getContext("webgl2",{antialias:!1}),!i)return!0;let t=i.getExtension("WEBGL_debug_renderer_info"),e=t?i.getParameter(t.UNMASKED_RENDERER_WEBGL):"";return/swiftshader|llvmpipe|softpipe|software|microsoft basic render|warp\s*\(/i.test(e)}catch{return!0}finally{i?.getExtension("WEBGL_lose_context")?.loseContext()}}var ch=class{constructor(t){this.canvas=t,this.ctx=t.getContext("2d",{alpha:!1,desynchronized:!0}),this.frustum=new js,this.mat=new se,this.mirrorPosition=new O(1e5,1e5,1e5),this.mirrorRotation=new ln,this.source=fetch("assets/valley.wasm").then(e=>e.arrayBuffer()).then(e=>WebAssembly.instantiate(e,{}))}async init(t,e,n){let{instance:s}=await this.source,r=this.e=s.exports;this.cfg=new Float32Array(r.memory.buffer,r.init(),64),new Uint8Array(r.memory.buffer,r.shelterBuffer(),n.length).set(n);let o=r.getBuffer();this.f32=new Float32Array(r.memory.buffer,o,1184*256),this.s16=new Int16Array(r.memory.buffer,o,1184*512),this.u16=new Uint16Array(r.memory.buffer,o,1184*512);let a=typeof document>"u"?new OffscreenCanvas(2,2):document.createElement("canvas"),l=a.getContext("2d",{willReadFrequently:!0}),c=0;for(let[h,f,u]of My){let d=t["t"+h].value.image;a.width=f,a.height=u,l.imageSmoothingQuality="high",l.drawImage(d,0,0,f,u);let m=r.setTexture(c++,f,u);new Uint8Array(r.memory.buffer,m,f*u*4).set(l.getImageData(0,0,f,u).data)}e.forEach((h,f)=>{let u=r.prototype(f,h.length/10);new Float32Array(r.memory.buffer,u,h.length).set(h)}),a.width=a.height=1,this.output=new Uint8ClampedArray(r.memory.buffer,r.start(1,1,0),2304e3*4)}resize(t){this.q=t,this.px=innerWidth,this.py=innerHeight,this.scale(!1),this.mirrorPosition.set(1e5,1e5,1e5)}scale(t){this.still=t;let e=(t?[167e4,178e4,204e4,229e4]:[314e3,497e3,802e3,122e4])[this.q],n=Math.min(t?Math.min(2,devicePixelRatio):1,Math.sqrt(e/(this.px*this.py))),s=Math.max(8,Math.floor(this.px*n)),r=Math.max(8,Math.floor(this.py*n));(s!==this.width||r!==this.height)&&(this.canvas.width=this.width=s,this.canvas.height=this.height=r,this.image=null)}draw(t,e,n,s){let r=this.e,o=this.width,a=this.height;if(n){let S=Math.min(this.still?.678:.588,Math.sqrt((this.still?382500:255e3)/(o*a)));o=Math.max(2,o*S|0),a=Math.max(2,a*S|0)}let l=e.matrixWorld;e.position.toArray(this.cfg,0),e.getWorldDirection(Cf).toArray(this.cfg,3),lm.setFromMatrixColumn(l,0).toArray(this.cfg,6),Sy.setFromMatrixColumn(l,1).toArray(this.cfg,9),this.cfg[12]=1/Math.tan(e.fov*Math.PI/360),this.cfg[29]=this.still?0:1,this.cfg[13]=t.clock,t.seasonMix.toArray(this.cfg,14),this.cfg.set(t.meteo,18),this.cfg[24]=s,this.cfg[25]=t.uniforms.uRange.value,t.uniforms.uVelocity.value.toArray(this.cfg,26),r.start(o,a,+n);let c=this.frustum.setFromProjectionMatrix(this.mat.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),h=S=>!(n&&S.center.y+S.radius<s-.2)&&c.intersectsSphere(S),f=performance.now();for(let S of t.terrain.group.children){let _=S.geometry,b=_.attributes;if(!h(_.boundingSphere))continue;let A=b.position.count;this.f32.set(b.position.array),this.f32.set(b.ma.array,3*A),this.s16.set(b.normal.array,12*A),this.u16.set(_.index.array,15*A),r.tile(A,_.index.array.length)}let u=performance.now(),d=!this.still&&(n||this.q<2),m=e.position.z<-11266,x=m&&(this.still||d),p=0;if(m&&!n){let[S,_]=Ce(e.position.x,e.position.z),b=e.position.y-ce;S>-18&&S<10&&_>45&&_<136&&(p=b<Tt-.9?2:b>Tt+.1?1:0)}let g,M=()=>{for(let S of(this.still?t.landmarks.root:t.landmarks.moving).children){if(!S.visible||p&&S.userData.storey===p||!h(S.geometry.boundingSphere)||!c.intersectsBox(S.geometry.boundingBox))continue;let _=S.geometry.attributes.position;if(S.userData.decal){g=_;continue}this.f32.set(_.data.array),r.structures(_.count,+x)}};x&&M(),r.paint(),d||r.expand();let v=performance.now();if(x||M(),g&&(this.f32.set(g.data.array),r.structures(g.count,0)),d&&r.expand(),!n||this.q>0)for(let S of t.details.root.children)!S.visible||!h(S.boundingSphere)||(this.f32.set(S.instanceMatrix.array),this.f32.set(S.instanceColor.array,S.count*16),r.objects(S.count));let y=performance.now(),w=[];for(let S of t.forest.group.children){let _=S.geometry;!h(_.boundingSphere)||_.instanceCount===0||(S.renderOrder=_.boundingSphere.center.distanceToSquared(e.position),w.push(S))}w.sort((S,_)=>S.renderOrder-_.renderOrder);for(let S of w){let _=S.geometry;this.f32.set(_.attributes.origin.array),this.f32.set(_.attributes.species.array,_.instanceCount*4),r.groves(_.instanceCount)}let E=performance.now();if(!n){let S=t.details.mist.geometry;this.f32.set(S.attributes.cloud.array),this.f32.set(S.attributes.misc.array,S.instanceCount*4),r.clouds(S.instanceCount),r.weather(),this.image??(this.image=new ImageData(this.output.subarray(0,o*a*4),o,a)),this.ctx.putImageData(this.image,0,0)}let T=performance.now();this.last=[u-f,v-u,y-v,E-y,T-E].map(S=>Math.round(S*10)/10)}render(t){let e=t.camera,n=t.mirror,s=e.position,r=t.map.surface(s.x,s.z);if(Wc(s,e.getWorldDirection(Cf)))t.reflectFrame=-1;else if(t.reflectFrame<0||Math.abs(r-this.water)>.71||this.mirrorPosition.distanceToSquared(s)>(this.still?25:146)||this.mirrorRotation.angleTo(e.quaternion)>.146||t.frames-t.reflectFrame>29){let o=e.getWorldDirection(Cf);n.position.set(s.x,2*r-s.y,s.z),n.up.set(0,1,0).applyQuaternion(e.quaternion),n.up.x*=-1,n.up.z*=-1,o.y=-o.y,n.lookAt(lm.copy(n.position).add(o)),n.aspect=e.aspect,n.fov=e.fov+12,n.updateProjectionMatrix(),n.updateMatrixWorld(),this.draw(t,n,!0,r),this.mirrorPosition.copy(s),this.mirrorRotation.copy(e.quaternion),this.water=r,t.reflectFrame=t.frames}this.draw(t,e,!1,r)}};var by=vn+`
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
}`,wy=`
varying float vAlpha,vRain;
varying vec2 vUV;
varying vec3 vCol;
void main(){
 float d=length(vUV);
 float f=1.-smoothstep(.118,.49,d);
 f*=1.-vRain*(.48-vUV.y);
 gl_FragColor=vec4(vCol,vAlpha*f);
}`,hh=class{constructor(t){t.uniforms.uVelocity={value:new O};let e=ee(9231677),n=10300,s=new mi;s.setAttribute("position",new oe([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),s.setIndex([0,1,2,0,2,3]);let r=Float32Array.from({length:n*4},e);s.setAttribute("seed",new xn(r,4)),s.instanceCount=n,this.mesh=new fe(s,t.material(by,wy,{transparent:!0,depthWrite:!1})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=8,this.mesh.visible=!1,t.world.add(this.mesh)}render(t){this.mesh.visible=t.uRain.value>.015||t.uSnow.value>.015,this.mesh.geometry.instanceCount=t.uRain.value>.1?10200:5470}},uh=class{constructor(){this.ctx=null,this.enabled=!1,this.bird=0}init(){let t=this.ctx=new(window.AudioContext||window.webkitAudioContext),e=this.volume=t.createGain();e.gain.value=0;let n=t.createDynamicsCompressor();n.connect(t.destination),e.connect(n);let s=t.sampleRate*4,r=t.createBuffer(2,s,t.sampleRate),o=ee(173);for(let l=0;l<2;l++){let c=r.getChannelData(l);for(let h=0;h<s;h++)c[h]=o()*2-1}let a=(l,c,h,f)=>{let u=t.createBufferSource();u.buffer=r,u.loop=!0,u.playbackRate.value=f;let d=t.createBiquadFilter();d.type=l,d.frequency.value=c,d.Q.value=h;let m=t.createGain();return m.gain.value=0,u.connect(d),d.connect(m),m.connect(e),u.start(),{f:d,gain:m.gain,source:u}};this.wind=a("lowpass",490,.53,.75),this.canopy=a("bandpass",1388,.47,.86),this.drops=a("highpass",3440,.87,1.06),this.river=a("bandpass",760,.4,1.189),this.rumble=a("lowpass",152,.78,.93)}async toggle(){this.ctx||this.init();let t=this.ctx;return t.state==="suspended"&&await t.resume(),this.enabled=!this.enabled,this.volume.gain.setTargetAtTime(this.enabled?.47:0,t.currentTime,.16),this.enabled}chirp(){let t=this.ctx,e=1950+Math.random()*734,n=Math.floor(2+Math.random()*3),s=t.createStereoPanner();s.pan.value=Math.random()*1.8-.9,s.connect(this.volume);for(let r=0;r<n;r++){let o=t.currentTime+.193*r,a=t.createOscillator(),l=t.createGain(),c=e*(1+Math.random()*.18);a.frequency.setValueAtTime(c*.91,o),a.frequency.exponentialRampToValueAtTime(c*1.24,o+.056),a.frequency.exponentialRampToValueAtTime(c*.84,o+.138),l.gain.setValueAtTime(1e-6,o),l.gain.exponentialRampToValueAtTime(.012,o+.024),l.gain.exponentialRampToValueAtTime(1e-5,o+.146),a.connect(l),l.connect(s),a.start(o),a.stop(o+.16)}}update(t,e){if(!this.ctx||!this.enabled)return;let n=this.ctx,s=n.currentTime,r=t.pos,o=Math.min(1.14,t.speed/59),a=e.meteo,l=(m,x)=>m.gain.setTargetAtTime(x,s,.29),h=1/(1+(Math.min(Math.hypot(r.x-575,r.z+813),Math.hypot(r.x-2410,r.z+417),Math.hypot(r.x+431,r.z-1135))/88)**2),u=r.z<-11727&&r.y-ce<rf(...Ce(r.x,r.z))&&r.y>ce?.28:1,d=(.9-e.seasonMix.w*.46)*u;this.wind.f.frequency.setTargetAtTime(237+o*483+88*Math.sin(s*1.7)+54*a[5],s,.53),l(this.wind,u*(.146+.27*o+.073*Math.sin(s*.89))*(.77+.38*a[5])),l(this.canopy,d*(.042+.014*Math.sin(s*.66)+.12*a[2])),l(this.drops,u*.147*a[2]+.009*h),l(this.river,.31*h+.062*a[2]+d*.038/(1+t.agl/21)),l(this.rumble,o*.29+.381*h),s>this.bird&&d>.67&&a[2]<.21&&a[3]<.13&&t.agl<132&&(this.chirp(),this.bird=s+5.25+Math.random()*13)}};var Ty=vn+`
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
}`,Ey=$n+`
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
}`,Ay=vn+`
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
}`,Cy=$n+`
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
}`,sn=(i,t,e)=>new O(i,t,e),Tb=new ln,Ke=sn(0,1,0),fh=class{constructor(t){this.map=t.map,this.root=new We,t.world.add(this.root),this.mat=t.material(Ty,Ey),this.parts=[new ha(1,1),new ra(.857,1,1,8,1),new ws(1,1,1)],this.bins=new Map,this.clouds=[],this.misc=[],this.rand=ee(172887),this.shore(),this.falls(),this.trails(),this.driftwood(),this.verges(),this.riverbank();for(let[e,n]of this.bins){let s=new ea(this.parts[n.type],this.mat,n.items.length),r=0;for(let[o,a]of n.items)s.setMatrixAt(r,o),s.setColorAt(r,a),r++;s.computeBoundingSphere(),s.userData.range=n.range,this.root.add(s)}this.bins.clear(),this.piledMist(t)}put(t,e,n,s,r,o,a,l,c=0,h=620){let f=Math.min(t,2),u=[f,Math.floor(e/194),Math.floor(s/194),h].join(","),d=this.bins.get(u);d||(d={type:f,items:[],range:h},this.bins.set(u,d));let m=t===1&&this.barkSeed!=null?St(this.barkSeed+(this.rand()-.5)*.115):this.rand();d.items.push([new se().compose(sn(e,n,s),r,sn(o,a,l)),new Qt().setRGB(t,c,m)])}rock(t,e,n,s,r,o=1){let a=this.rand,l=new ln().setFromEuler(new Ln((a()-.5)*.69,6.28*a(),(a()-.5)*.63));this.put(0,t,e,n,l,s*(.83+a()*.56),s*(.67+a()*.7)*o,s*(.64+a()*.44),r,s>.97?750:260)}line(t,e,n,s=1,r=0){let o=e.distanceTo(t);if(o<.001)return;let a=new ln().setFromUnitVectors(Ke,e.clone().sub(t).normalize()),l=t.clone().lerp(e,.5);this.put(s,l.x,l.y,l.z,a,n,o+(s===1?.41*n:.018),n,r,s===1?385:600)}wood(t,e,n,s,r,o){let a=this.rand,l=this.map,c=sn(Math.sin(r),0,Math.cos(r)),h=sn(t,Math.min(n+.97,l.sample(t,e)+o*.45),e),f=h.clone().addScaledVector(c,s);if(Math.abs(h.y-n)>5.9||(f.y=Math.min(n+1.4,l.sample(f.x,f.z)+o*.52),f.y>n&&h.y>n))return;Math.abs(f.y-h.y)>s*.49&&(f.y=h.y+s*.49*Math.sign(f.y-h.y));let u=a()-.5,d=h.clone();for(let m=1;m<=4;m++){let x=m*.25,p=h.clone().lerp(f,x).add(sn(Math.cos(r)*u,.142,-Math.sin(r)*u).multiplyScalar(Math.sin(x*Math.PI)));if(this.line(d,p,o*(1.2-x*.631),1,n),m<4){let g=d.clone().lerp(p,a()),M=g.clone().addScaledVector(c,s*(.037+a()*.17)).add(sn(a()-.5,.087+a()*.273,a()-.5).multiplyScalar(s*(.13+a()*.29)));this.line(g,M,o*.393,1,n)}d=p}if(a()<.33)for(let m=0;m<7;m++){let x=m*2.398,p=h.clone().add(sn(Math.cos(x),.12+Math.sin(x),Math.sin(x*.97)).multiplyScalar(o*(2.7+a()*4.7))).addScaledVector(c,-o*3.5);this.line(h,p,o*.39,1,n)}}shore(){let t=this.rand,e=this.map,n={};for(let s of e.lakes){let r=s.points;for(let o=1;o<r.length;o++){let[a,l]=r[o],c=s.y,h=r[o-1],f=Math.atan2(a-h[0],l-h[1]);if(t()<(s.id===60076753?.277:.063)){let u=f+(t()-.5)*2.681;for(let d=0;d<(s.id===60076753?2:1);d++)this.wood(a+(t()-.5)*39,l+(t()-.5)*39,c,5+t()*15,u+t()*3.14,.119+t()*.183)}if(t()<.61){let u=.12+t()**2*1.12;for(let d=0;d<3;d++){let m=a+(t()-.5)*17,x=l+(t()-.5)*19;e.sample(m,x,n),Math.abs(n.h-c)<1.8&&this.rock(m,n.h-.064,x,u*(.46+t()*.89),c,.72)}}}}for(let s=0;s<63;s++){let r=t()*392-244,o=t()*291-8;e.sample(r,o,n),!(!n.w||n.h>n.w-.28||n.h<n.w-5.17)&&this.wood(r,o,n.w,t()*18+7,t()*6.28,.156+t()*.25)}}riverbank(){let t=ee(156471),e={};for(let n of[-1,1])for(let s=-94;s<285;s+=1.4+t()*3.47){let r=Ps(s)+n*(Is(s)+t()*2.48-1.46),o=.24+.92*t()**2;for(let a=0;a<4;a++){let[l,c]=ss(r+(t()-.5)*2.76,s+(t()-.5)*3.96);this.map.sample(l,c,e);let h=o*(a?.25+.45*t():1);e.road>h+1.6&&e.w&&e.h>e.w-h*.8&&e.h<e.w+1.46&&this.rock(l,e.h-.18*h,c,h,e.w,.69)}}}verges(){let t=ee(679103),e={};for(let[n,s]of this.map.roads.entries()){let r=this.map.meta.roadInfo[n].width;for(let o=1;o<s.length;o++){let[a,,l]=s[o-1],[c,,h,f]=s[o];if(!f||t()>.38)continue;let u=Math.hypot(c-a,h-l);if(u<.01)continue;let d=r+1.67+t()**1.46*8.45,m=t()<.29?f:-f,x=c+m*d*(h-l)/u,p=h-m*d*(c-a)/u,g=.2+t()**2*.75,M=t()<.56?3:5;for(let v=0;v<M;v++){let y=x+(t()-.5)*4,w=p+(t()-.5)*4,E=this.map.sample(y,w,e);e.road<1.1||E<e.w+.11||e.road>15||this.rock(y,E-g*.16,w,g*(v===0?1:.17+.69*t()),0,.71)}}}}driftwood(){let t=ee(6685),e=[[-47,18,-59,5,.365],[-37,22,-64,18,.246],[-53,35,-60,21,.177],[-46,4,-33,22,.206],[-62,38,-43,19,.24],[-79,9,-65,14,.31],[24,88,41,104,.386],[40,101,57,90,.216],[35,96,29,114,.231],[19,101,45,95,.189],[24,96,14,111,.164],[36,96,58,99,.276],[-209,146,-222,128,.297],[-210,115,-216,135,.261],[-228,129,-202,123,.29],[-212,155,-237,151,.223],[-208,137,-230,145,.322],[-191,146,-206,139,.191]],n=(s,r,o)=>{let a=s,l=9,c=r.clone().sub(s),h=c.clone().cross(Ke).normalize(),f=t()*1.63-.815,u=t()*6.28;this.barkSeed=.46+.509*t();for(let d=0;d<l;d++){let m=(d+1)/l,x=s.clone().lerp(r,m),p=Math.sin(3.14159*m);if(x.addScaledVector(h,p*(f+.295*Math.sin(m*7.8+u)+t()*.251)),x.y+=p*(.224+.124*Math.sin(m*10+u)+.142*t()),x.y=Math.min(2462.14,x.y),this.line(a,x,o*(1.31-m*.827)*(1.05-.081*t()),1,2462),d>0&&t()<.68){let g=a.clone().lerp(x,t()),M=.135*t()+.026,v=g.clone().addScaledVector(c,M).addScaledVector(h,(t()-.5)*(2.15+5.86*t()));v.y=Math.min(2462.47,v.y+1.4*t()-.28);let y=g.clone().lerp(v,.346).addScaledVector(h,(t()-.5)*.647);y.y+=.19*(t()-.27);let w=y.clone().lerp(v,.65).addScaledVector(h,(t()-.5)*.279);if(this.line(g,y,o*.336,1,2462),this.line(y,w,o*.222,1,2462),this.line(w,v,o*.155,1,2462),t()<.74){let E=y.clone().addScaledVector(c,M*.72).add(sn(t()-.5,t()*.236,t()-.5).multiplyScalar(2.31));this.line(y,E,o*.137,1,2462),this.line(E,E.clone().addScaledVector(h,.48*t()-.24).addScaledVector(c,.027),o*.071,1,2462)}}a=x}};for(let[s,r,o,a,l]of e){let c=sn(s,Math.max(2459.68,Math.min(2461.92,this.map.sample(s,r)+l*.72)),r),h=sn(o,Math.max(2459.92,Math.min(2461.87,this.map.sample(o,a)+l*.89)),a);n(c,h,l);for(let f=0;f<9;f++){let u=6.28*f/9,d=c.clone().add(sn(Math.sin(u),.71*Math.cos(u*2),Math.cos(u)).multiplyScalar(l*(2.7+t()*2.1))),m=c.clone().lerp(d,.39);m.y+=l*t()*.72,this.line(c,m,l*(.29+.245*t()),1,2462),this.line(m,d,l*(.13+.225*t()),1,2462)}}this.barkSeed=null}trails(){let t=this.map,e=(n,s=2.28,r=.62)=>{let o=[];for(let c=1;c<n.length;c++){let[h,f]=n[c-1],[u,d]=n[c],m=Math.max(1,Math.round(Math.hypot(u-h,d-f)/3.12));for(let x=0;x<m;x++){let p=Wt(h,u,x/m),g=Wt(f,d,x/m);o.push(sn(p,t.floor(p,g)+r,g))}}let[a,l]=n[n.length-1];o.push(sn(a,t.floor(a,l)+r,l));for(let c=0;c<5;c++)for(let h=1;h<o.length-1;h++)o[h].y=Math.max(o[h].y-.016,o[h-1].y*.34+o[h].y*.32+o[h+1].y*.34);for(let c=1;c<o.length;c++){let h=o[c-1],f=o[c],u=f.clone().sub(h).normalize(),d=u.clone().cross(Ke).normalize(),m=new se().makeBasis(d,u,d.clone().cross(u).normalize()),x=new ln().setFromRotationMatrix(m),p=h.clone().lerp(f,.5);this.put(3,p.x,p.y,p.z,x,s,h.distanceTo(f)+.18,.204,0,728);for(let g of[-1,1]){let M=h.clone().addScaledVector(d,g*(s*.5-.067)),v=f.clone().addScaledVector(d,g*(s*.5-.067));this.line(sn(M.x,Math.min(t.sample(M.x,M.z)-.24,M.y-.28),M.z),M.clone().addScaledVector(Ke,1.124),.138,2),this.line(M.clone().addScaledVector(Ke,1.08),v.clone().addScaledVector(Ke,1.08),.122,2),this.line(M.clone().addScaledVector(Ke,.377),v.clone().addScaledVector(Ke,.377),.091,2),(M.x<256&&M.z<398||M.z>12982)&&(this.line(M.clone().addScaledVector(Ke,.41),v.clone().addScaledVector(Ke,1.01),.071,2),this.line(v.clone().addScaledVector(Ke,.41),M.clone().addScaledVector(Ke,1.01),.071,2))}}};for(let n of t.walks)e(n);e([[-34,-30],[-36,-20],[-36,-5]],2.48,.95),e([[-230,115],[-230,123],[-231,132]],2.48,.98);for(let[n,s,r,o]of[[-231,132,16,-.62],[-34,-3,26,.18],[3,296,22,-.13],[133,120,22,-.12],[-122,310,25,.23]]){let a=sn(Math.cos(o),0,Math.sin(o)),l=2463.1;this.put(3,n,l,s,new ln().setFromEuler(new Ln(Math.PI*.5,0,o-Math.PI*.5,"YXZ")),5,r,.32,0,720);for(let c of[-1,1]){let h=null;for(let f=0;f<=6;f++){let u=sn(n-a.z*2.337*c,l,s+a.x*2.337*c).addScaledVector(a,r*(f/6-.5)),d=u.clone().addScaledVector(Ke,1.1);this.line(sn(u.x,Math.min(t.sample(u.x,u.z)-.34,l-.3),u.z),d,.177,2),h&&(this.line(h,d,.13,2),this.line(h.clone().addScaledVector(Ke,-.811),d.clone().addScaledVector(Ke,-.811),.096,2),this.line(h.clone().addScaledVector(Ke,-.785),d.clone().addScaledVector(Ke,-.111),.095,2),this.line(d.clone().addScaledVector(Ke,-.785),h.clone().addScaledVector(Ke,-.111),.095,2)),h=d}}}}falls(){let t=this.rand;for(let e of tn)for(let n=-e.r;n<e.r;n+=.72+t()*2.6){let s=n+e.x,r=Re(e,s),o=e.y-e.h;ti(e,s)>.14&&(this.cloud(s,o+.21,r-(e.pearl?21:18)-t()*5,5+t()*9,5+t()*6,.31+t()*.42,1),t()<.88&&this.cloud(s,o+.84,r-16-t()*9,5+t()*11,4.9+t()*6,.43+t()*.48,1))}}cloud(t,e,n,s,r,o,a){this.clouds.push(t,e,n,s),this.misc.push(this.rand(),r,o,a)}piledMist(t){let e=this.rand;for(let s=0;s<385;s++){let r=(e()-.5)*6310+461,o=(e()-.5)*7190-29,a=this.map.floor(r,o)+22+e()*145;this.cloud(r,a,o,224+e()*668,36+e()*98,.003+e()*.011,0)}for(let s=0;s<161;s++){let r=(e()-.5)*3220+4825,o=12917+e()*4070,a=this.map.floor(r,o)+31+e()*163;this.cloud(r,a,o,286+e()*578,59+e()*120,.0028+e()*.008,0)}let n=new mi;n.setAttribute("position",new oe([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),n.setIndex([0,1,2,0,2,3]),n.setAttribute("cloud",new xn(new Float32Array(this.clouds),4)),n.setAttribute("misc",new xn(new Float32Array(this.misc),4)),n.instanceCount=this.clouds.length/4,this.mist=new fe(n,t.material(Ay,Cy,{transparent:!0,depthWrite:!1})),this.mist.frustumCulled=!1,this.mist.renderOrder=4,t.world.add(this.mist)}update(t){for(let e of this.root.children){let n=e.boundingSphere;e.visible=n.center.distanceToSquared(t)<(n.radius+e.userData.range)**2}}};var ri=32,qn=ri+1,dh=qn*qn,Rf=[];function Ry(i){if(Rf[i])return Rf[i];function t(s,r){return(i&1&&s===0||i&2&&s===ri)&&(r-=r&1),(i&4&&r===0||i&8&&r===ri)&&(s-=s&1),r*qn+s}let e=[];function n(s,r,o){s!==r&&r!==o&&s!==o&&e.push(s,r,o)}for(let s=0;s<ri;s++)for(let r=0;r<ri;r++){let o=t(r,s),a=t(r+1,s),l=t(r,s+1),c=t(r+1,s+1);r+s&1?(n(o,l,c),n(o,c,a)):(n(o,l,a),n(a,l,c))}return Rf[i]=new $s(e,1)}var ph=class{constructor(t,e,n,s){this.map=t,this.group=new We,this.liquid=new We,this.ground=n,this.water=s,e.add(this.group,this.liquid),this.cache=new Map,this.frame=0,this.lastX=1e7,this.lastZ=1e7}create(t,e,n){let s=n/ri,r=new Float32Array(dh*3),o=new Float32Array(dh*3),a={},l=this.map,c=!1;for(let m=0,x=0;m<qn;m++)for(let p=0;p<qn;p++,x+=3){let g=t+s*p,M=e+s*m;l.sample(g,M,a),r[x]=g,r[x+1]=a.h,r[x+2]=M,o[x]=a.w,o[x+1]=a.q,o[x+2]=s,a.w>a.h-.1&&(c=!0)}let h=new Int16Array(dh*3);for(let m=0,x=0;m<qn;m++)for(let p=0;p<qn;p++,x+=3){let g=r[x],M=r[x+2],v=(p===0?l.sample(g-s,M):r[x-2])-(p===ri?l.sample(g+s,M):r[x+4]),y=(m===0?l.sample(g,M-s):r[x-3*qn+1])-(m===ri?l.sample(g,M+s):r[x+3*qn+1]),w=32767/Math.hypot(v,2*s,y);h[x]=v*w,h[x+1]=2*s*w,h[x+2]=y*w}let f=new ze;f.setAttribute("position",new Ue(r,3)),f.setAttribute("ma",new Ue(o,3)),f.setAttribute("normal",new Ue(h,3,!0)),f.computeBoundingSphere();let u=new fe(f,this.ground),d=null;if(c){let m=new ze,x=r.slice(),p=o.slice(),g=new Float32Array(x.length);for(let y=0,w=0;y<qn;y++)for(let E=0;E<qn;E++,w+=3){let T=r[w],S=r[w+2],_=o[w];if(p[w]=_-r[w+1],x[w+1]=_,_<1)continue;let b=E>0?o[w-3]:0,A=E<ri?o[w+3]:0,P=y>0?o[w-3*qn]:0,I=y<ri?o[w+3*qn]:0;E===0&&(l.sample(T-s,S,Ns),b=Ns.w),E===ri&&(l.sample(T+s,S,Ns),A=Ns.w),y===0&&(l.sample(T,S-s,Ns),P=Ns.w),y===ri&&(l.sample(T,S+s,Ns),I=Ns.w),g[w]=((b||_)-(A||_))*.5/s,g[w+1]=1,g[w+2]=((P||_)-(I||_))*.5/s}m.setAttribute("position",new Ue(x,3)),m.setAttribute("ma",new Ue(p,3)),m.setAttribute("normal",new Ue(g,3));let M=f.boundingSphere,v=new O;for(let y=0;y<dh;y++){let w=y*3;x[w+1]>100&&p[w]>-.25&&M.expandByPoint(v.fromArray(x,w))}M.radius+=s*1.5,m.boundingSphere=M.clone(),d=new fe(m,this.water),d.renderOrder=2}return{groundMesh:u,lake:d,flags:-1,frame:0}}update(t,e=1){let n=t.x,s=t.z;if(Math.hypot(n-this.lastX,s-this.lastZ)<10&&this.lod===e&&Math.abs(t.y-this.lastY)<75)return;this.lod=e,this.lastX=n,this.lastZ=s,this.lastY=t.y,this.group.clear(),this.liquid.clear();let r=++this.frame,o=Math.max(0,t.y-this.map.floor(n,s)-190)*.43,a=(c,h,f)=>Math.max(Math.abs(n-c-f*.5),Math.abs(s-h-f*.5),o)<(2.38*e+.47)*f,l=(c,h,f)=>{if(f>(e>.94?32:64)&&a(c,h,f)){let M=f/2;l(c,h,M),l(c+M,h,M),l(c,h+M,M),l(c+M,h+M,M);return}let u=c+","+h+","+f,d=this.cache.get(u);d||(d=this.create(c,h,f),this.cache.set(u,d));let m=f*2,x=Math.floor(c/m)*m,p=Math.floor(h/m)*m,g=0;if(c===x?a(x-m,p,m)||(g|=1):a(x+m,p,m)||(g|=2),h===p?a(x,p-m,m)||(g|=4):a(x,p+m,m)||(g|=8),g!==d.flags){d.flags=g;let M=Ry(g);if(d.groundMesh.geometry.setIndex(M.clone()),d.lake){let v=d.lake.geometry,y=v.attributes.position.array,w=v.attributes.ma.array,E=M.array,T=[];for(let S=0;S<E.length;S+=3){let _=E[S]*3,b=E[S+1]*3,A=E[S+2]*3;y[_+1]>0&&y[b+1]>0&&y[A+1]>0&&Math.max(w[_],w[b],w[A])>-.1&&T.push(E[S],E[S+1],E[S+2])}v.setIndex(T)}}d.frame=r,this.group.add(d.groundMesh),d.lake&&this.liquid.add(d.lake)};for(let c=-16384;c<16384;c+=4096)for(let h=-24576;h<32768;h+=4096)Math.abs(n-c-2048)<19e3&&Math.abs(s-h-2048)<19e3&&l(c,h,4096);for(let[c,h]of this.cache)(h.frame<r-4||this.cache.size>540&&h.frame<r-1)&&(h.groundMesh.geometry.dispose(),h.lake?.geometry.dispose(),this.cache.delete(c))}},Ns={};var hm=$n+`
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
`;var um=vn+`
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
}`,fm=$n+`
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
}`,mh=class{constructor(t,e,n){this.group=new We,e.add(this.group),this.cache=new Map,this.map=t,this.material=n,this.frame=0,this.last=new O(9999,9999,9999),this.passage=new Set;for(let s of[...t.walks,[[-34,-30],[-36,-13],[-36,-5]],[[-47,-5],[-21,-1]],[[-238,137],[-224,127]],[[-230,115],[-231,132]]])for(let r=1;r<s.length;r++){let[o,a]=s[r-1],[l,c]=s[r],h=Math.ceil(Math.hypot(o-l,a-c)/1.8);for(let f=0;f<=h;f++){let u=Math.round((o+(l-o)*f/h)/2),d=Math.round((a+(c-a)*f/h)/2);for(let m=-1;m<=1;m++)for(let x=-1;x<=1;x++)this.passage.add((u+m)*32768+d+x)}}}chunk(t,e){let n={},s=[],r=[],o=ee(Math.imul(t,163467)^Math.imul(e,888853)^16330911),a=this.map,l=128/29;for(let u=0;u<841;u++){let d=t+(u%29+.5+(o()-.5)*1.37)*l,m=e+(Math.floor(u/29)+.5+(o()-.5)*1.37)*l,x=a.sample(d,m,n),p=re(d*.00883,m*.00883),g=re(d*.026,m*.026),M=re(d*.003,m*.003),v=n.w>1,y=v?x-n.w:38,w=n.road,E=mt(2740,3290,x),T=re(16.94+d*.018,m*.018-4.15),S=1-mt(1.1,13.2,y);if(w<2.96+.9*g||w<17&&T<.42+(.35-.025*w)||re(d*.391+18.3,m*.391-82.6)<.058+.139*(1-T)+.45*S*(1-mt(.19,.74,T)))continue;if(m<-335&&m>-893){let J=tn[d<1450?0:1];if(Math.abs(d-J.x)<J.r+2&&m<Re(J,d)+8)continue}if(ke(d,m)<1.2||y<=.05||x>3530+M*330||this.passage.has(Math.round(d*.5)*32768+Math.round(m*.5)))continue;let b=a.sample(d+3.75,m)-x,A=a.sample(d,m+3.75)-x,P=(b*b+A*A)/14.06,I=mt(1.28,3.21,P);if(o()<I*.996||o()<mt(3310,3770,x)*.83||p<.086&&g<.32)continue;let z=re(3.71+d*.0126,m*.0126+4.027),V=o()<St(.198+.8*mt(.29,.77,z)*.82+E*.6+(M-.5)*.42-.16*(1-mt(.4,3,y)),.066,.978);m<-10300&&d>2850&&d<4690&&(V=o()<.851);let N=o()<(w<7.42?.94:y<.41?.76:.135);N&&(V=!1);let X=V?Math.floor(o()*4):N?8+Math.floor(o()*2):4+Math.floor(o()*6),L=(N?2.2+o()*5.4:V?10+o()*13:6.1+o()*10.6)*(.85+.32*p)*(.85+.33*g)*(1-I*.36),H=V?St(p*.45+.55*o()):St(.463+(re(d*.019+38,m*.019+28)-.5)*.92+(p-.5)*.53+(o()-.5)*.56),k=.77+o()*.52;if(o()<.012&&(X=10+Math.floor(o()*2),L*=.86),s.push(d,x-L*.015-.17,m,L),r.push(X,o(),H,k),y<1.8&&T>.46||o()<.196){let J=d+o()*3.5-1.75,j=m+o()*4.1-2.05,rt=a.sample(J,j,n);rt>n.w-.08&&n.road>2.89&&(s.push(J,rt-.17,j,1.61+o()*3.7),r.push(8+Math.floor(o()*2),o(),St(H+(o()-.5)*.65),1.5+o()*.69))}}for(let u=e;u<e+128;u+=16)for(let d=t;d<t+128;d+=16){if(!a.roadCells.has(d/16*4096+u/16))continue;let m=ee(Math.imul(d,18634)^Math.imul(u,2171331)^7335901);for(let x=0;x<21;x++){let p=d+m()*16,g=u+m()*16;if(ke(p,g)<6||this.passage.has(Math.round(p*.5)*32768+Math.round(g*.5)))continue;let M=a.sample(p,g,n);if(n.road<1.12||n.road>14.5||M<n.w+.16)continue;let v=re(p*.097+115.6,g*.097-18.074);if(v<.25+m()*.37)continue;let y=(.52+(v-.21)*1.54+m()*.81)*(.58+.44*mt(1.5,6.3,n.road)),w=St(.006+re(p*.056,g*.056)*.47+.29*(m()-.5)),E=v>.56?3:1;for(let T=0;T<E;T++){let S=p+(T?3.7*m()-1.85:0),_=g+(T?3.7*m()-1.85:0),b=T?a.sample(S,_,n):M;n.road<1.12||b<n.w+.173||Math.abs(b-M)>1.27||n.road<3.6&&y>1.2&&m()>.46||(s.push(S,b-.197,_,y*(T?.49+m()*.36:1)),r.push(8+Math.floor(m()*2),m(),St(w+.28*(m()-.5)),1.52+m()*.98))}}}if(e<-11550&&e>-12260&&t>3210&&t<3950){let d=function(m,x,p,g,M,v){let y=3552-.925*m+.38*x,w=-11938+.38*m+.925*x,E=u(),T=.087+.541*u(),S=1.19+.647*u();y<t||y>=t+128||w<e||w>=e+128||(a.sample(y,w,n),!(M===void 0&&(n.road<1.946||n.h<n.w+.164||x<37&&x>Vc(m)&&m>Sa(x,-1)-1.4&&m<Sa(x,1)+1.4))&&(M===void 0&&x>145&&p>3&&n.road<.34*p*S+.58&&(g=8+g%2,p=1.04+E*1.21),s.push(y,(M!==void 0?2002.45+M:n.h)-.117,w,p),r.push(g,E,T,v??S)))},u=ee(233);for(let m=0;m<1068;m++){let x=u()>.5?1:-1,p=u(),g=u(),M=x*(62+u()*23),v=-71+337*p;if(m<143){if(M=x*(32+u()*31),v=-53+g*65,x<0&&v>-34&&M<-25)continue}else if(m<311){if(M=-3+24*(u()-.5)*2,v=181+p*51,(M+3)**2/525+(v-205)**2/693>1)continue}else m<445?(M=28.5+u()*5.6,v=7+g*133):m<520&&(M=x*(29+u()*18),v=211+p*54);if(v<145&&v>2&&M<0&&M>-61||v>64&&v<136&&M>0&&M<29)continue;let y=g<.59||m>=311&&m<445;d(M,v,y?.812+u()*2.19:4.09+u()*10.8,y?8+Math.floor(u()*2):Math.floor(u()*4))}d(6.4,65.86,6.67,3,6.795),d(6.73,65.21,4.14,5,6.788);for(let m=0;m<68;m++){let x=u()*6.283,p=u()*2.96;d(6.4+p*Math.cos(x),65.86+p*Math.sin(x),.438+u()*.419,8+m%2,6.795)}for(let m=0;m<74;m++){let x=31+57*u(),p=-40.68+4.16*Math.sin((x-4)*.054)+1.31*Math.cos(x*.081);d(p+u()*3.34-1.67,x,1.29+u()*5.41,Math.floor(u()*6),6.23)}for(let m=0;m<52;m++)d(-45.31+u()*4.64-2.32,-11.1+u()*4.89,3.7+u()*7.38,Math.floor(u()*4),.071);for(let m=0;m<147;m++){let x=67+u()*60.33;d(Ze(x)+.46+u()*1.32,x,.69+u()*1.41,8+m%2,6.784)}for(let m=0;m<288;m++){let x=-119+u()*366,p=m%2?1:-1,g=Ps(x)+p*(Is(x)+1.09+u()*3.08);d(g,x,m%4===1?3.436+u()*6.99:.56+u()*1.944,m%4===1?m%6:8+m%2)}for(let m=0;m<110;m++){let x=-22.73+u()*32,p=31.2+u()*5.27;Math.abs(x-10.14)<1.64||d(x,p,.44+u()*.73,8+m%2,jn(x,p))}for(let[m,x,p,g]of Hc){d(m,x,p*.74,5,p*.275,.46);for(let M=0;M<6;M++){let v=M*2.41,y=p*(.235+u()*.32),w=p*(.382+u()*.246);d(m+.037*p*Math.cos(v),x+.044*p*Math.sin(v),y,5,w,.557)}for(let M=0;M<28;M++){let v=M*2.4,y=(g-.178)*Math.sqrt(u());d(m+y*Math.cos(v),x+y*Math.sin(v),.26+.411*u(),8+M%2,.177,1.171)}}for(let m=0;m<117;m++){let x=m%2?1:-1,p=x<0?-27.2:23.78,g=160.4+u()*11.667;d(p+x*u()*4,g,.64+u()*1.33,8+m%2)}}for(let u of tn)if(!(u.x+u.r+4<t||u.x-u.r-4>t+128||u.z<e-44||u.z>e+168))for(let d=-u.r+1;d<u.r-1;d+=.598){let m=d+u.x;if(m<t||m>=t+128)continue;let x=re(m*.097,u.x*.018),p=ee(Math.floor((m+112)*32)*1531);if(!(ti(u,m)>(u.pearl?.418:.626)+.269*x&&x<.67))for(let g=0;g<(u.pearl?2:4);g++){let M=m+p()-.5,v=Re(u,M)+.88+p()*(u.pearl?5.9:10.2);if(v<e||v>=e+128)continue;let y=p(),w=.93+(u.pearl?3.44:6.54)*x*(.52+.8*y);g===0&&x>.51&&p()>.84&&(w*=1.887),s.push(M,u.y-.34,v,w),r.push(g===0&&y>.918?2:8+Math.floor(p()*2),p(),St(.16+re(M*.12,v*.2)*.69+(p()-.5)*.37),1.18+p()*.82)}}let c=new mi;c.setAttribute("position",new oe([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),c.setIndex([0,1,2,0,2,3]),c.setAttribute("origin",new xn(new Float32Array(s),4)),c.setAttribute("species",new xn(new Float32Array(r),4)),c.instanceCount=s.length/4;let h=new Jn;h.setFromBufferAttribute(c.attributes.origin),h.expandByScalar(33),c.boundingSphere=h.getBoundingSphere(new pi);let f=new fe(c,this.material);return f.renderOrder=1,{mesh:f,frame:0}}update(t,e){if(this.last.distanceToSquared(t)<1024&&e===this.range)return;this.last.copy(t),this.range=e;let n=Math.floor(t.x/128),s=Math.floor(t.z/128),r=Math.ceil(e/128)+1,o=++this.frame;this.group.clear();for(let a=s-r;a<=s+r;a++)for(let l=n-r;l<=n+r;l++){let c=l*128,h=a*128,f=c+64-t.x,u=h+64-t.z;if(f*f+u*u>(e+116)**2)continue;let d=this.map.sample(c+64,h+64);if((t.y-d)**2+f**2+u**2>(e+233)**2)continue;let m=l*1024+a,x=this.cache.get(m);x||(x=this.chunk(c,h),this.cache.set(m,x)),x.frame=o,this.group.add(x.mesh)}for(let[a,l]of this.cache)(l.frame<o-4||this.cache.size>570&&l.frame<o-1)&&(this.cache.delete(a),l.mesh.geometry.dispose())}};var dm=[[0,0,0,0,0,.67],[.81,.039,0,0,0,1.15],[.91,.84,0,0,0,.33],[1,.113,1,0,0,1.84],[.92,.121,0,1,0,.74],[.04,.015,0,0,1,.37]],gh=(i,t,e,n,s=0,r=64)=>{i.position.copy(t),i.rotation.set(n*Vn,-e*Vn,-s*Vn,"YXZ"),i.fov=r,i.updateProjectionMatrix(),i.updateMatrixWorld(!0)},Os=class{constructor(t,e=!1){this.software=e,e?this.raster=new ch(t):this.renderer=new Oc({canvas:t,antialias:!0,alpha:!1,powerPreference:"high-performance",stencil:!1,preserveDrawingBuffer:!1}),this.world=new Qo,this.world.background=new Qt(.28,.53,.71),this.camera=new Ge(64,1,.37,22400),this.mirror=new Ge(64,1,.35,22400),this.lightCam=new qr(-399,399,399,-399,7,2650),this.clock=0,this.frames=0,this.sun=new O(-.936,.871,.355).normalize(),this.station=new O(0,-1e4,0),this.season=2,this.weather=0,this.meteo=dm[0].slice(),this.seasonMix=new ye(0,0,1,0),this.quality="auto",this.qualityIndex=innerWidth<700?1:2,e?this.refl={texture:null}:this.makeTargets(),this.uniforms={uSun:{value:this.sun},uEye:{value:this.camera.position},uShadowSize:{value:new $t},uShadowMatrix:{value:new se},tshadow:{value:null},uPass:{value:0},uTime:{value:0},uCover:{value:0},uHaze:{value:0},uRain:{value:0},uSnow:{value:0},uWind:{value:.87},uEvening:{value:0},uSeason:{value:this.seasonMix},treflection:{value:this.refl.texture},uMirror:{value:new se},uMirrorY:{value:2462},uRange:{value:1040}},this.resize()}makeTargets(){this.refl=new Dn(64,64,{depthBuffer:!0}),this.shadow=new Dn(64,64,{minFilter:an,magFilter:an,depthBuffer:!0})}material(t,e,n={}){return new Fn({uniforms:this.uniforms,vertexShader:t,fragmentShader:e,...n})}resize(){let t=this.qualityIndex,e=innerWidth,n=innerHeight;if(this.software){this.raster.resize(t),this.camera.aspect=e/n,this.camera.updateProjectionMatrix(),this.reflectFrame=-1;return}let s=[64e4,13e5,231e4,43e5][t],r=Math.min(devicePixelRatio||1,Math.sqrt(s/(e*n)));this.renderer.setPixelRatio(r),this.renderer.setSize(e,n,!1),this.camera.aspect=e/n,this.camera.updateProjectionMatrix(),this.refl.setSize(Math.max(1,Math.floor(e*r*[.37,.51,.61,.79][t])),Math.max(1,Math.floor(n*r*[.37,.51,.61,.79][t])));let o=[1024,1536,2048,3072][t];this.shadow.setSize(o,o),this.uniforms.uShadowSize.value.set(o,o),this.station.setY(-1e4),this.reflectFrame=-100}async init(t){let{data:e,textures:n,limbs:s}=await T1(t);this.map=e,Object.assign(this.uniforms,n);let r=l1();if(this.software)await this.raster.init(n,s,r);else{let a=new Gr(r,256,512,Kr);a.needsUpdate=!0,this.uniforms.tShelter={value:a},this.closeForest=new Zc(this,s)}let o=this.sky=new fe(new fa(5500,48,24),this.material(Qp,t1,{side:cn,depthWrite:!1}));o.frustumCulled=!1,o.renderOrder=5,this.world.add(o),this.terrain=new ph(e,this.world,this.material(tf,jp,{side:qe}),this.material(tf,hm,{transparent:!0,depthWrite:!1,side:qe,forceSinglePass:!0})),this.forest=new mh(e,this.world,this.material(um,fm,{side:qe})),this.air=new hh(this),this.details=new fh(this),this.software||(this.spray=new Kc(this)),this.landmarks=new lh(this),t(.81)}setClimate(t,e,n=!1){this.season=t,this.weather=e,n&&this.atmosphere(3)}atmosphere(t){let e=this.seasonMix,n=this.meteo;for(let r=0;r<4;r++)e.setComponent(r,kn(e.getComponent(r),r===this.season?1:0,3.05,t));for(let r=0;r<n.length;r++)n[r]=kn(n[r],dm[this.weather][r],3.17,t);let s=this.uniforms;s.uCover.value=n[0],s.uHaze.value=n[1],s.uRain.value=n[2],s.uSnow.value=n[3],s.uEvening.value=n[4],s.uWind.value=n[5],this.sun.set(-.936,.871-n[4]*.437,.355).normalize(),s.uTime.value=this.clock}shadowPass(){let t=this.renderer,e=this.lightCam,n=this.camera.position;if(this.station.distanceToSquared(n)<66**2&&Math.abs(this.previousLight-this.sun.y)<.062&&Math.abs(this.previousWinter-this.seasonMix.w)<.18)return;this.station.copy(n),this.previousLight=this.sun.y,this.previousWinter=this.seasonMix.w;let s=new O(n.x,this.map.floor(n.x,n.z),n.z);e.position.copy(s).addScaledVector(this.sun,1325),e.lookAt(s),e.updateMatrixWorld();let r=this.uniforms;r.uShadowMatrix.value.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),r.uPass.value=2,r.tshadow.value=null,this.closeForest.group.visible=!1,this.sky.visible=!1,this.details.mist.visible=!1,this.world.background=new Qt(1,1,1),t.setRenderTarget(this.shadow),t.render(this.world,e),this.closeForest.group.visible=!0,this.sky.visible=!0,this.details.mist.visible=!0,r.tshadow.value=this.shadow.texture,r.uPass.value=0}mirrorPass(){let t=this.camera,e=this.mirror,n=this.renderer,s=t.position;if(Wc(s,t.getWorldDirection(new O))){this.reflectFrame=-1;return}let r=this.map.surface(s.x,s.z);if(this.reflectFrame>=0&&this.frames-this.reflectFrame<(this.qualityIndex<2?3:2)&&Math.abs(r-this.uniforms.uMirrorY.value)<.2)return;let o=this.uniforms;o.uMirrorY.value=r;let a=t.getWorldDirection(new O);e.position.set(s.x,2*r-s.y,s.z),e.up.set(0,1,0).applyQuaternion(t.quaternion),e.up.x*=-1,e.up.z*=-1,a.y=-a.y,e.lookAt(e.position.clone().add(a)),e.aspect=t.aspect,e.fov=Math.min(t.fov+9,112),e.updateProjectionMatrix(),e.updateMatrixWorld(),o.uMirror.value.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),o.uPass.value=1,n.setRenderTarget(this.refl),n.render(this.world,e),o.uPass.value=0,this.reflectFrame=this.frames}render(t=1/60){this.clock+=t,this.frames++;let e=this.camera,n=this.renderer,s=this.world;this.atmosphere(t);let r=this.qualityIndex,o=(this.software?[815,946,1152,1230]:[660,906,1152,1480])[r];if(this.uniforms.uRange.value=o,this.terrain.update(e.position,(this.software?[.58,.68,.88,1.12]:[.76,.89,1.04,1.28])[r]),this.forest.update(e.position,o),this.closeForest?.update(this),this.details.update(e.position),this.landmarks.update(e.position),this.spray?.update(e.position,r),this.software){this.raster.render(this);return}this.terrain.liquid.visible=!1,this.air.mesh.visible=!1,this.shadowPass(),this.mirrorPass(),this.terrain.liquid.visible=!0,this.air.render(this.uniforms),n.setRenderTarget(null),n.render(s,e)}};var xh=class{constructor(t){this.software=!0,this.canvas=t,this.camera=new Ge(64,innerWidth/innerHeight,.37,22400),this.work=globalThis.__createSceneWorker?.()??new Worker("render.js"),this.qualityIndex=0,this.clock=this.frames=this.reflectFrame=0,this.uniforms={uVelocity:{value:new O}},this.meteo=[0,0,0,0,0,.67],this.seasonMix=new ye(0,0,1,0),this.first=new Promise(e=>this.ready=e),this.promise=new Promise((e,n)=>{let s=r=>{n(r),this.resume?.(!1),this.resume=null,this.map&&this.failure?.(r)};this.work.onerror=s,this.work.onmessage=({data:r})=>{if(r.error){s(Error(r.error));return}if(r.progress){this.report(r.progress);return}if(r.map){this.map=Object.assign(Object.create(Ia.prototype),r.map),this.ctx=t.getContext("2d",{alpha:!1,desynchronized:!0}),e();return}if(!r.bmp)return;let o=r.bmp;(o.width!==t.width||o.height!==t.height)&&(t.width=o.width,t.height=o.height),this.ctx.drawImage(o,0,0),o.close(),this.lastShot=r.time,this.busy=!1,this.resume?.(!0),this.resume=null,this.present||(this.ready(),this.present=!0),r.shot&&this.onShot?.()}})}afterFrame(){return this.busy?new Promise(t=>{this.resume=t}):!0}init(t){return this.report=t,this.work.postMessage({init:!0,...this.box}),this.promise}resize(){this.box={width:Math.max(30,innerWidth),height:Math.max(30,innerHeight),ratio:Math.min(2,devicePixelRatio||1)},this.camera.aspect=innerWidth/innerHeight,this.camera.updateProjectionMatrix(),this.reflectFrame=-1}setClimate(t,e,n){Os.prototype.setClimate.call(this,t,e,n)}atmosphere(t){this.seasonMix.w=this.season===3?1:0,this.meteo[2]=this.weather===3?1:0,this.meteo[3]=this.weather===4?1:0,this.meteo[5]=[.67,1.15,.33,1.84,.74,.37][this.weather]}render(t){if(this.clock+=t,this.busy)return;let e=this.still||this.shot;if(this.present&&this.still&&this.wasStill&&!this.shot&&this.reflectFrame>=0&&this.clock-this.lastShot<.118)return;let n=this.camera;this.work.postMessage({...this.box,still:!!e,q:this.qualityIndex,time:this.clock,pos:n.position.toArray(),quat:n.quaternion.toArray(),fov:n.fov,vel:this.uniforms.uVelocity.value.toArray(),season:this.season,weather:this.weather,update:this.reflectFrame<0,shot:!!this.shot}),this.busy=!0,this.wasStill=e,this.frames++,this.shot=!1,this.reflectFrame=1}};var Py={layers:'<path d="M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5"/>',down:'<path d="m6 9 6 6 6-6"/>',music:'<path d="M9 17.4V5.7L20.5 3v12.1M9 9.2l11.5-2.7"/><ellipse cx="5.9" cy="17.9" rx="3.1" ry="2.55" transform="rotate(-16 5.9 17.9)"/><ellipse cx="17.4" cy="15.6" rx="3.1" ry="2.55" transform="rotate(-16 17.4 15.6)"/>',equalizer:'<path stroke-width="2.2" d="M3 10v4m4.5-7.25v10.5M12 3v18m4.5-13v8M21 10v4"/>',locate:'<circle cx="12" cy="12" r="7.4"/><circle cx="12" cy="12" r="2.2" fill="currentColor"/><path d="M12 1v4m0 14v4M1 12h4m14 0h4"/>',expand:'<path d="M14 4h6v6m0-6-6.8 6.8M10 20H4v-6m0 6 6.8-6.8"/>',collapse:'<path d="M20 4l-6.5 6.5V4M13.5 10.5H20M4 20l6.5-6.5V20m0-6.5H4"/>',sound:'<path d="m3 9 5 0 5-4v14l-5-4H3zM16.5 8.7a5 5 0 0 1 0 6.6M19 5.2a9.6 9.6 0 0 1 0 13.6"/>',mute:'<path d="m3 9 4.5 0 5-4v14l-5-4H3zM16.6 9.6l5 5m0-5-5 5"/>',fullscreen:'<path d="M9 4H5a1 1 0 0 0-1 1v4m11-5h4a1 1 0 0 1 1 1v4M4 15v4a1 1 0 0 0 1 1h4m6 0h4a1 1 0 0 0 1-1v-4"/>',exit:'<path d="M4 9h4a1 1 0 0 0 1-1V4m6 0v4a1 1 0 0 0 1 1h4M4 15h4a1 1 0 0 1 1 1v4m6 0v-4a1 1 0 0 1 1-1h4"/>',camera:'<path d="M4 7h3.4l1.4-2.4h6.4L16.6 7H20a2 2 0 0 1 2 2v8.3a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Z"/><circle cx="12" cy="13" r="3.85"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.36 9a2.75 2.75 0 0 1 5.5.15c0 2.45-2.86 2.39-2.86 4.66"/><circle cx="12" cy="17" r=".89" fill="currentColor" stroke="none"/>',close:'<path d="m6 6 12 12m0-12L6 18"/>',map:'<path d="m2.6 5.9 6.18-2.4 6.44 2.4 6.18-2.4v14.6l-6.18 2.4-6.44-2.4-6.18 2.4zM8.78 3.5v14.6M15.22 5.9v14.6"/>',pin:'<path d="M19.4 10c0 5.1-7.4 11.8-7.4 11.8S4.6 15.1 4.6 10a7.4 7.4 0 1 1 14.8 0Z"/><circle cx="12" cy="10" r="2.66"/>',play:'<path fill="currentColor" stroke="none" d="M6.2 4.73A1.53 1.53 0 0 1 8.5 3.4l12.16 7.27a1.54 1.54 0 0 1 0 2.66L8.5 20.6a1.53 1.53 0 0 1-2.3-1.33Z"/>',pause:'<g fill="currentColor" stroke="none"><rect x="5" y="4" width="5" height="16" rx="1.4"/><rect x="14" y="4" width="5" height="16" rx="1.4"/></g>',altitude:'<path d="M1.5 19.5 10.2 4.8a1 1 0 0 1 1.7 0l4.3 7.4 1.4-2.3a.85.85 0 0 1 1.5 0l4.4 9.6zM6.1 11.8l3.2 1.7 2-3.3 2.7 2 1.2-1"/>',speed:'<path d="M1 8h11.7a2.7 2.7 0 1 0-2.67-3.1M3.7 12h15.5A2.8 2.8 0 1 0 16.5 8M1.6 16h11.6a2.7 2.7 0 1 1-2.6 3.3"/>',reset:'<path d="M3 11a9 9 0 1 1 2.5 7.3M3 4.8V11h6.2"/>',keyboard:'<rect x="1.5" y="5.2" width="21" height="13.6" rx="2.3"/><path d="M5 9h.2M8.5 9h.2M12 9h.2M15.5 9h.2M19 9h.2M5 12h.2M8.5 12h.2M12 12h.2M15.5 12h.2M19 12h.2M8.3 15h7.4"/>',eye:'<path d="M1.6 12S5.1 4.8 12 4.8 22.4 12 22.4 12 19 19.2 12 19.2 1.6 12 1.6 12Z"/><circle cx="12" cy="12" r="3.3"/>',home:'<path d="M3 12 12 4l9 8M5 11v9h14v-9M10 20v-6h4v6"/>',spring:'<path d="M12 20v-5.6c0-3.6-2-5.8-5.3-6.6l-4-.8c.2 5.6 3.8 8.5 9.3 7.4ZM12 13c-.1-6.1 3.7-9 9.5-9-.5 6-3 8.7-9.5 9ZM6 20h12"/>',summer:'<path d="M6.6 18.2C-1 6.2 15.7 8.6 20.3 3.4c2.3 13.3-4.9 19.3-13.7 14.8ZM3.6 21.1 15 10.5"/>',autumn:'<path d="M12 2.1 14.4 7l2.35-1.7L16 10l4.7-1.7-.6 3 2.4.4-5.6 4.5.7 2.6-5.6-.9-5.6.9.7-2.6-5.6-4.5 2.4-.4-.6-3L8 10l-.75-4.7L9.6 7zM12 17.6V22"/>',winter:'<path d="M12 1.6v20.8M3 6.8l18 10.4M3 17.2 21 6.8M9 4l3 2.6L15 4M9 20l3-2.6 3 2.6M4.1 10.5l3.7-1.3-.6-3.6M16.8 18.4l-.6-3.6 3.7-1.3M4.1 13.5l3.7 1.3-.6 3.6M16.8 5.6l-.6 3.6 3.7 1.3"/>',sun:'<circle cx="12" cy="12" r="4.52"/><path d="M12 1.3V4M12 20v2.7M1.3 12H4m16 0h2.7M4.4 4.4l1.9 1.9m11.4 11.4 1.9 1.9M4.4 19.6l1.9-1.9M17.7 6.3l1.9-1.9"/>',cloud:'<path d="M5.1 18.9a4 4 0 0 1-.45-7.94 6 6 0 0 1 11.9-.82 4.4 4.4 0 1 1 1.3 8.76Z"/>',fog:'<path d="M5.1 12.15a3.48 3.48 0 1 1 1-6.86 5.1 5.1 0 0 1 9.68 1.38 2.86 2.86 0 1 1 1.3 5.48H9M2 16.4h11.4m3.7 0H22m-16.6 4H18"/>',rain:'<path d="M5.1 14.6a3.44 3.44 0 1 1 .54-6.82 5.59 5.59 0 0 1 10.97-.41 3.74 3.74 0 1 1 1.6 7.23M8.6 14.9 6.8 19m6.1-2.1L11 21m6.2-6.1L15.5 19"/>',snow:'<path d="M5.1 13.4a3.36 3.36 0 1 1 .21-6.71A5.64 5.64 0 0 1 16.5 6a3.89 3.89 0 1 1 2.18 7.4M12 12.8v8.8M8.4 15.1l7.2 4.2m0-4.2-7.2 4.2M4 17.4h.1M20 17.4h.1"/>',dusk:'<path d="M2 16.2h20m-16 4h12M7 16a5 5 0 1 1 10 0M12 3.1v3.2M4.7 7.1l2 2m12.6-2-2 2M2 12l1.5.4m18.5-.4-1.5.4"/>',check:'<path d="M4.3 12.8 9.24 18 20 6.4"/>',drag:'<rect x="5.1" y="2" width="13.8" height="20" rx="6.9"/><path d="M12 6.2v3.2"/>',info:'<circle cx="12" cy="12" r="9.5"/><path d="M11 11h1v6m-1 0h2"/><circle cx="12" cy="7.4" r=".98" fill="currentColor" stroke="none"/>',plus:'<path d="M12 4v16M4 12h16"/>',minus:'<path d="M4 12h16"/>',compass:'<path d="m20 3.9-4.9 15.7-3.4-7.4-7.5-3.4Z"/>',plane:'<path d="M12 2c-.85 0-1.5 1.2-1.5 2.6L10.3 9 2 14v2.3l8.35-2.62.28 4.85-2.56 1.93V22l3.93-1 3.93 1v-1.54l-2.56-1.93.28-4.85L22 16.3V14l-8.3-5-.2-4.4C13.5 3.2 12.85 2 12 2Z"/>'},rn=i=>'<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(Py[i]??"")+"</svg>";var{abs:Bs,min:To,max:oi,hypot:Pf,sin:pm,cos:mm}=Math,Iy=Math.atan2(.38,-.925)*180/Math.PI;function ki(i,t,e,n,s,r,o,a){return{id:i,label:t,view:[...Bn(e,n,s),(Iy+r+360)%360,o,a]}}var bi=[ki("front","\u95E8\u524D\u5E7F\u573A",-2.25,2.429,-52.7,0,1.97,46.84),ki("near","\u5165\u53E3\u95F8\u673A",-2.25,2.06,16.54,0,4,61),ki("hall","\u4E00\u5C42\u5019\u8F66\u5385",-2.25,1.91,99,0,4,62),ki("deck","\u4E8C\u5C42\u5E73\u53F0",-2.25,16.39,54.7,0,-8.39,55),ki("boarding","\u4E00\u5C42\u4E58\u8F66\u53E3",-1.7,2.16,158.9,-12.11,1.72,64),ki("dispatch","\u53D1\u8F66\u73AF\u9053",-3.8,35.9,136.05,0,-42.32,66),ki("reverse","\u53CC\u5C42\u8F66\u7AD9",-5.3,33.75,213.6,177,-33.91,56),ki("aerial","\u96C6\u6563\u4E2D\u5FC3\u5168\u666F",-181,216,103,89,-52.5,52),ki("junction","\u8F66\u9053\u6C47\u6D41\u53E3",-14,98,182,-56.66,-44,52),ki("river","\u4E34\u6EAA\u516C\u8DEF",-49,32,64,-50,-29,56)],If=[[-2.25,3.77,-35.4],[-2.25,2.57,-18],[-2.25,2.22,-4],[-2.25,2.02,11],[-2.25,1.948,24],[-2.25,2.13,38],[-2.25,2.14,59],[-2.25,1.98,86],[-2.25,2.03,108],[-2.25,1.954,128],[-2.25,1.966,145],[-2.25,2.217,152],[-2.25,3.829,158.75],[-1.82,6.48,166.41],[1,11.14,175]],Dy=[[-2.25,3.83,-35.71],[-.71,3.24,-27.63],[4.38,2.784,-18.311],[7.44,2.57,-9.674],[10.47,2.94,-.74],[14.94,3.73,7.3],[18.61,4.46,14.42],[21.15,5.36,22],[22.63,6.89,33],[20.41,8.594,45.12],[16.58,10.13,56.03],[14.76,12.736,66.91],[11.356,13.51,73.736],[4.13,12.737,80.431],[-1.27,11.02,89.31]],gm=[[-2.25,13.2,71],[-2.25,10.38,91],[-2.25,9.21,108],[-2.25,8.735,126],[-2.25,8.545,137.9],[-2.25,9.362,143.11],[-2.25,12.14,150.1],[-1,16.36,164.8],[3,20.2,179]],us=[[13.5,22.71,191.4],[16.8,30.2,210.7],[1,37,224.38],[-23.1,43.67,218.42],[-33.8,48.45,196.5],[-27.33,52.6,168.5],[-8.4,56.43,148],[14.9,59.7,153.6],[19.76,65.32,178.4],[3.9,72.56,213.3],[-30.1,82.32,249.4]],Df=[...If,...us].map(i=>Bn(...i));function Eo(i,t,e){let n=To(1,oi(0,(e-i)/(t-i)));return n*n*(3-2*n)}function xm(i,t=!1){if(ke(i.x,i.z)>161)return null;let[e,n]=Ce(i.x,i.z),s=i.y-ce,r=[],o=l=>{for(let c of l)r.push(nt(...c))},a=n>=-19&&n<66&&e>Qe(n)&&e<Qe(n)+os(n)&&s>=co(n)&&s<11.25;if(t||a)o(Dy.filter(l=>l[2]>n+3.36)),o(gm.slice(2)),o(us);else if(n<164.3&&s<6.09&&e>-24&&e<13.4)n>151&&n<164.3&&s<3.03&&o([[e,3.42,n+2.05]]),o(If.filter(l=>l[2]>n+3.3)),o(us);else if(s<21.5&&n<150.1&&n>=32&&e>-28.2&&e<31)o(gm.filter(l=>l[2]>n+3.67)),o(us);else if(s>84&&Bs(e)<53&&n>155&&n<220)o([[-39,82,205],[-62,69,231],[-79,64,261],[-83,73,286],[-76,89,308]]);else if(e<-35&&e>-86&&n>33&&n<99&&s>23)o([[-67,30,83],[-78,28,109],[-80,27,136],[-73,31,169],[-57,36,196],[-49,52,223],[-47,76,252]]);else if(s>64&&Bs(e)>104){let l=e<0?-1:1;o([[134*l,170,104],[74*l,109.4,103.1],[24*l,67.8,106.3],[-1.2,44.9,119.2],[-2.9,32.8,142.5],[1.3,25.6,168.45],...us])}else if(n>189&&s>21&&s<81)o(us.slice(4));else if(n<190&&s>=17)n<56&&o([[e*.7,oi(31,s*.82),72]]),n<116&&o([[e*.29,37.52,119]]),n<155&&o([[-2.29,oi(28,.83*s),159]]),o(us);else if(n>161&&n<241)o([[e,oi(s+8,18),n+11],[e*.79,29.5,n+19.44]]),o(us.slice(n<186?1:4));else if(s<10&&n<=-21)o(If.filter(l=>l[2]>n+3.3)),o(us);else return null;return{path:r}}function vm(i,t){if(t>ce+86||ke(i.x,i.z)>69)return;let[e,n]=Ce(i.x,i.z);if(n<-94||n>232||Bs(e)>80)return;let s=(1-Eo(42,86,t-ce))*Eo(-94,-55,n)*(1-Eo(194,232,n))*(1-Eo(41,80,Bs(e)));i.y+=(t-i.y)*s}function Lf(i,t,e){let[n,s]=Ce(i,t),r=e-ce,o=-1/0,a=1/0,l=(c,h)=>{r>=c-h*.53?o=oi(o,c+1.394):a=To(a,c-h-.68)};if(s>=-72&&s<=37&&Bs(n)<59&&(o=1.564),s>=-19.2&&s<66&&n>=Qe(s)-.139&&n<=Qe(s)+os(s)+.17&&(o=oi(o,co(s)+1.536)),s<-30&&s>-42&&Pf(n+2.25,s+35.75)<5.57){let c=Pf((n+2.25)*.463,s+35.75);o=oi(o,2.042+1.289*(1-Eo(.69,4.19,c)))}if(n>-47&&n<53.04&&s>=zn(n)&&s<zn(n)+rs(n)&&l(lo(n,16.08*(s-zn(n))/rs(n)),1.28),s<=37&&n>-56&&n<12&&s>Ui(n)&&l(jn(n,s),.9),s>=37&&s<=148.72&&n>=as(s)&&n<=Ze(s)&&l(Tt,1.014),s>148.72&&s<159.84&&n>=-30.3&&n<=23&&l(Tt,1.01),s>=37&&s<166.78&&n>-24&&n<19&&r<Tt-.53&&(o=oi(o,1.567)),s>=lr(n)&&s<cr(n)&&n>-35&&n<32&&l(Fi(n,s),1.084),s>-12&&s<25.46&&n>-22.9&&n<To(10.47,Qe(s)-.12)&&r<Tt-.51&&(a=To(a,2.223+.00384*(s-25.46)**2)),s>15&&s<152&&n>-22.9&&n<12.46&&r<Tt-.526)for(let[c,h]of[[25.46,2.223],[34.5,2.85],[52.66,2.679],[78.75,2.6],[113.2,2.668],[147.39,1.938]])a=To(a,h+.043*(s-c)*(s-c));if(s>122&&s<146&&Bs(n+2.25)<15.35&&r>Tt-.52&&r<Tt+5.8&&(a=To(a,Tt+2.64+.064*(s-130.14)**2,Tt+1.936+.082*(s-138.75)**2)),s>142&&s<264)for(let c of ho){let[h,f,u,d]=c.pose,m=n-h,x=s-u;if(c.level&&r<Tt-1&&s<164)continue;let p=Bs(m*mm(d)+x*pm(d)),g=Bs(x*mm(d)-m*pm(d)),M=Pf(oi(0,p-(c.type?4.54:6.08)),oi(0,g-1.42));M<4.43&&(o=oi(o,f+1.46+(c.type?2.5:2.95)*(1-Eo(0,4.43,M))))}return[o+ce,oi(o,a)+ce]}var Ve=[{name:"\u4E94\u82B1\u6D77",area:"\u65E5\u5219\u6C9F",view:[66,2542,-94,201,-6,68],center:[-38,113],tag:"\u6E56\u5FC3\u6C89\u6728"},{name:"\u718A\u732B\u6D77",area:"\u65E5\u5219\u6C9F",view:[-445,2685,1134,201,-9,63],center:[-585,1451],tag:"\u5CE1\u8C37\u6DF1\u84DD"},{name:"\u7BAD\u7AF9\u6D77",area:"\u65E5\u5219\u6C9F",view:[-722,2675,2263,173,-8,64],center:[-659,2639],tag:"\u7AF9\u6797\u78A7\u6C34"},{name:"\u73CD\u73E0\u6EE9\u7011\u5E03",area:"\u65E5\u5219\u6C9F",view:[625,2431,-887,203,0,60],center:[575,-805],tag:"\u9499\u534E\u53E0\u7011"},{name:"\u955C\u6D77",area:"\u65E5\u5219\u6C9F",view:[1475,2374,-55,82,1,62],center:[1610,-89],tag:"\u5012\u6620\u96EA\u5CF0"},{name:"\u8BFA\u65E5\u6717\u7011\u5E03",area:"\u6C9F\u8C37\u4EA4\u6C47\u5904",view:[2382,2360,-484,155,-12,52],center:[2409,-415],tag:"\u6797\u95F4\u98DE\u7011"},{name:"\u7280\u725B\u6D77",area:"\u6811\u6B63\u6C9F",view:[1402,2359,-2190,342,-8,65],center:[1332,-2749],tag:"\u957F\u6E56\u6620\u5F69"},{name:"\u6811\u6B63\u7FA4\u6D77",area:"\u6811\u6B63\u6C9F",view:[1734,2567,-4172,23,-34,52],center:[1844,-4487],tag:"\u6811\u5824\u53E0\u7FE0"},{name:"\u957F\u6D77",area:"\u5219\u67E5\u6D3C\u6C9F",view:[4905,3148,13038,179,-9,61],center:[4944,13994],tag:"\u9AD8\u5C71\u51B0\u6E56"},{name:"\u6E38\u5BA2\u68C0\u7968\u5165\u53E3",area:"\u6C9F\u53E3",view:bi[0].view,center:[3552,-11938],tag:"\u6E38\u5BA2\u96C6\u6563\u4E2D\u5FC3"}],_h=[[-201,2467,144,286,-12,64],[-585,2579,1383,187,2,56],[-720,2632,2430,160,1,63],[515,2424,-868,144,-1,54],[1569,2371,-98,282,-2,56],[2476,2342,-477,207,1,64],[1256,2304,-2768,175,1,58],[1953,2227,-4547,33,-4,56],[4926,3106,13331,167,0,54],bi[1].view],Vi=(...i)=>new O(...i),Uf=i=>Math.atan2(i.x,-i.z)/Vn,Ff=i=>Math.atan2(i.y,Math.hypot(i.x,i.z))/Vn,vh=(i,t)=>((t-i+540)%360+360)%360-180,ym=i=>(i%360+360)%360,ka=[0,1,2,3,4,5,6,7,9,8],_m=[[[38,2532,-29],[9,2502,47],[-32,2473,112],[-73,2466.7,172],[-117,2468,224],[-163,2490,288],[-235,2514,373],[-314,2552,512],[-352,2593,737],[-408,2660,994]],[[-507,2640,1285],[-571,2593,1450],[-624,2580,1593],[-638,2591,1711],[-601,2634,1901],[-626,2665,2075]],[[-724,2641,2426],[-655,2636,2599],[-630,2652,2760],[-611,2714,2904],[-753,2795,3048],[-917,2865,3011],[-988,2895,2761],[-903,2860,2525],[-762,2821,2280],[-598,2771,1860],[-515,2716,1490],[-477,2670,1223],[-364,2638,926],[-288,2587,668],[-150,2555,391],[-78,2524,184],[32,2502,83],[144,2494,-42],[210,2496,-166],[346,2507,-302],[472,2496,-466],[536,2470,-634],[542,2450,-756],[525,2441,-813],[523,2438,-875],[559,2433,-907]],[[670,2435,-859],[738,2456,-789],[829,2453,-655],[913,2427,-521],[1074,2412,-349],[1223,2396,-205],[1344,2380,-90]],[[1678,2371,-75],[1903,2378,-103],[2082,2400,-152],[2207,2395,-204],[2308,2381,-257],[2414,2371,-380],[2461,2361,-462],[2449,2355,-512]],[[2332,2357,-560],[2320,2383,-721],[2230,2393,-950],[2098,2395,-1205],[1890,2391,-1528],[1784,2370,-1867],[1612,2360,-2086]],[[1344,2316,-2378],[1313,2306,-2633],[1267,2314,-2892],[1173,2344,-3108],[1146,2356,-3352],[1252,2379,-3614],[1413,2452,-3892],[1586,2528,-4052]],[[1848,2513,-4356],[1954,2422,-4616],[2022,2311,-4820],[1992,2249,-5048],[2074,2230,-5209],[2107,2241,-5403],[2268,2265,-5676],[2486,2251,-6064],[2642,2240,-6270],[2860,2262,-6618],[3016,2293,-6940],[3304,2307,-7187],[3580,2352,-7522],[3683,2406,-8103],[4046,2357,-9006],[4304,2325,-9944],[4281,2256,-10641],[4120,2188,-11274],[3901,2165,-11796],[3647,2140,-12178],[3470,2106,-12273],[3390,2087,-12214],Bn(-3,61,-190),Bn(-1,33,-112),Bn(0,12.5,-79),Bn(-1,5.6,-63.3)],[[4968,3132,13332],[4987,3115,13552],[5012,3106,13795],[5052,3107,14071],[5086,3114,14334],[4923,3155,14656],[4708,3208,14951],[4572,3214,15243],[4300,3298,15701],[4159,3368,16164],[4249,3477,16624],[4458,3584,16934],[4685,3646,16989],[4735,3658,16792],[4590,3583,16424],[4445,3549,15961],[4677,3513,15442],[4960,3471,14579],[5062,3388,13914],[5021,3254,13207],[4807,3171,12594],[4568,3119,11828],[4336,3081,10803],[4070,3011,9514],[3933,2996,7954],[3824,3009,6527],[3620,2961,5290],[3691,2884,4234],[4056,2817,3398],[3846,2805,1807],[3232,2800,749],[2632,2797,190],[2135,2809,-209],[1485,2874,-517],[895,2808,-611],[477,2690,-519],[242,2609,-308],[124,2564,-202]],[...Df,[3721,2110,-11667],[4042,2200,-11221],[4295,2300,-10600],[4129,2420,-9384],[3770,2451,-8220],[3517,2527,-7377],[2750,2577,-6333],[2248,2633,-5488],[1840,2690,-4174],[1488,2710,-2988],[1774,2636,-1653],[2187,2592,-834],[2698,2605,-138],[3363,2616,942],[3908,2651,2041],[4100,2677,3098],[3772,2673,4365],[3594,2750,5289],[3757,2815,6668],[3974,2861,7996],[4126,2913,9488],[4257,3041,10376],[4536,3053,11630],[4808,3100,12551],[4876,3157,12876],[4895,3152,12958]]],Mm=[[5,[-202,2467.8,162],[-183,2468.9,192],[-162,2473,225]],[2,[-593,2578.4,1451]],[1,[-692,2633,2507]],[0,[546,2428,-877],[591,2431,-888],[632,2432,-881]],[0,[1522,2371,-106],[1478,2376,-93],[1465,2380,-55],[1504,2374,-34],[1574,2371,-46]],[0,[2448,2346,-499],[2385,2349,-507]],[2,[1265,2304,-2698],[1295,2307,-2651],[1344,2311,-2671],[1351,2307,-2729],[1312,2305,-2805]],[2,[1976,2226,-4586],[1994,2230,-4645],[1999,2262,-4738]],[1,[4951,3106,13444]]];function Nf(i,t,e,n=!1){let s={};i.sample(t,e,s);let r=ke(t,e);if(r<36)return Math.max(s.w,s.h)+1.73+((n?22:16.2)+.09)*mt(-5,36,r);let o=s.w?mt(-2.54,.815,s.h-s.w):1,a=Math.max(s.h,s.w);if(e<-359&&e>-907){let c=tn[t<1480?0:1],h=Re(c,t)-e;if(Math.abs(t-c.x)<c.r+2&&h>-5&&h<31){let f=c.y+1.57-c.h*mt(5,27,h);a=Math.max(a,f)}}let l=o*(n?22:16.2)+1.82;return s.q>.35&&(l+=s.q*2.4*mt(.35,.63,s.q)),s.w&&s.q>0&&(l+=3.65*mt(.067,.65,s.w-s.h)*mt(0,.18,s.q)),s.road<9&&!n&&(l=Wt(2.34,l,mt(-.63,8.4,s.road))),a+l}function Ly(i,t,e,n){let s=[t.clone()],r=e===9?xm(t,n):null,o=Mm[e]&&t.distanceTo(Vi(..._h[e]))<7.5?Mm[e]:null;for(let d=0;d<Ve.length;d++){let m=(d+ka.indexOf(e))%ka.length,x=ka[m],p=d===0&&o?[...o.slice(1),..._m[x].slice(o[0])]:_m[x];if(d===0&&r){s.push(...r.path);for(let g of p.slice(Df.length))s.push(Vi(...g))}else for(let g of p)s.push(Vi(...g));s.push(Vi(...Ve[ka[(m+1)%ka.length]].view))}if(!r&&!o&&t.distanceTo(Vi(...Ve[e].view))>110){let d=1,m=1/0;for(let x=1;x<s.length;x++){let p=s[x].distanceToSquared(t);p<m&&(m=p,d=x)}s=[t.clone(),...s.slice(d),...s.slice(1,d)],s[1].distanceTo(t)<21&&s.splice(1,1)}let a=new Pi(s,!1,"centripetal");a.arcLengthDivisions=s.length*50;let l=Math.ceil(a.getLength()/4),c=a.getSpacedPoints(l),h=Float32Array.from(c,d=>d.y);for(let d=0;d<c.length;d++){let m=c[d],x=Nf(i,m.x,m.z,!0);for(let p of[-8,0,8])for(let g of[-8,0,8])x=Math.max(x,Nf(i,m.x+p,m.z+g,!0)-.07*Math.hypot(p,g));m.y=Math.max(m.y,x)}for(let d=l-1;d>=0;d--)c[d].y=Math.max(c[d].y,c[d+1].y-2.19);for(let d=1;d<=l;d++)c[d].y=Math.max(c[d].y,c[d-1].y-2.13);for(let d=0;d<28;d++)for(let m=1;m<l;m++){let x=c[m];x.y=Math.max(x.y-.046,.27*(c[m-1].y+c[m+1].y)+x.y*.46)}for(let d=0;d<26;d++)c[d].y=Wt(t.y,c[d].y,mt(0,o?12:26,d));for(let d=0;d<=l;d++)vm(c[d],h[d]);let f=t.y-c[0].y;if(f)for(let d=0;d<8;d++)c[d].y+=f*(1-mt(0,8,d));let u=new Pi(c,!1,"catmullrom",.5);return u.arcLengthDivisions=l*2,u}var Sm=new Set(["KeyW","KeyS","KeyA","KeyD","KeyQ","KeyE","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","KeyI","KeyO","Space","KeyZ","KeyX"]),yh=class{constructor(t){this.map=t,this.key=new Set,this.touch={x:0,y:0,up:0,forward:0},this.pos=Vi(),this.vel=Vi(),this.t=0,this.place=0,this.move=0,this.glide=!1,this.speedFactor=1,this.turnFactor=1,this.goto(9)}get speed(){return this.vel.length()}get agl(){return this.pos.y-this.map.floor(this.pos.x,this.pos.z)}closest(){let t=1e8,e=this.place;for(let n=0;n<Ve.length;n++){let s=Ve[n],r=Math.hypot(s.center[0]-this.pos.x,s.center[1]-this.pos.z);r<t&&(t=r,e=n)}return e}goto(t,e=!1,n=e?1:0){this.station=t===9&&bi[n]?n:0,this.closeView=t===9?this.station===1:e;let s=t===9?bi[this.station].view:e?_h[t]:Ve[t].view;this.place=t,this.pos.set(...s),this.key.clear(),this.stop(),this.yaw=s[3],this.pitch=s[4],this.fov=this.baseFov=s[5]??65,this.roll=this.yawSpeed=this.pitchSpeed=this.offsetX=this.offsetY=0,this.angles()}angles(){let t=this.yaw*Vn,e=this.pitch*Vn;this.front=Vi(Math.sin(t)*Math.cos(e),Math.sin(e),-Math.cos(t)*Math.cos(e)),this.right=Vi(Math.cos(t),0,Math.sin(t))}stop(){this.vel.set(0,0,0),this.glide=!1,this.route=null,this.roll=0,this.yawSpeed=this.pitchSpeed=0,this.touch={x:0,y:0,up:0,forward:0}}takeOver(){this.glide=!1,this.route=null}press(t){t!=="KeyI"&&t!=="KeyO"&&this.takeOver(),t==="Space"&&(this.stop(),this.offsetX=this.offsetY=0),this.key.add(t)}drag(t,e){this.takeOver(),this.offsetX-=t,this.offsetY+=e}auto(t=!1){if(this.glide){this.glide=!1,this.vel.setScalar(0),this.yawSpeed=this.pitchSpeed=0;return}this.route||(this.route=Ly(this.map,this.pos,this.closest(),t),this.length=this.route.getLength(),this.course=0),this.offsetX=this.offsetY=0;for(let e of this.key)e!=="KeyI"&&e!=="KeyO"&&this.key.delete(e);this.glide=!0,this.pathSpeed=0}tick(t){let e=this.pos.y;this.t+=t;let n=u=>this.key.has(u)?1:0,s=n("KeyI"),r=n("KeyO"),a=(s?2.38:r?.27:1)*this.speedFactor;if(this.glide&&this.route){let u=this.route,d=N=>u.getPointAt(St(N/this.length)),m=this.course,x=this.yaw,p=d(m+22),g=d(m+94),M=1-St((p.clone().sub(this.pos).normalize().dot(g.clone().sub(p).normalize())+.4)/1.4),v=(13.4+mt(1.5,71,this.agl)*14.9+mt(84,347,this.agl)*27.4)*a*(1-St(M*1.46,0,.5));v=Math.min(v,Math.sqrt(Math.max(0,2*(this.length-m)*10)));let y=ke(this.pos.x,this.pos.z),w=(1-mt(-6,37,y))*(1-mt(2016,2054,this.pos.y));if(y<41){let[,N]=Ce(this.pos.x,this.pos.z),X=this.pos.y-ce,L=3.65+1.29*mt(22,62,N)-1.26*mt(98,142,N),H=Wt(L,5.5,mt(152,202,N))+.66*mt(29,48,X),k=(1-mt(-6,39,y))*(1-mt(32,64,X))*mt(-122,-49,N)*(1-mt(225,268,N));v=Wt(v,H*a,k)}this.pathSpeed=kn(this.pathSpeed,v,1.36,t),this.course=St(m+this.pathSpeed*t,0,this.length);let E=d(this.course);this.vel.copy(E).sub(this.pos).divideScalar(Math.max(1e-7,t)),this.pos.copy(E);let S=d(this.course+St(this.pathSpeed*2.45,31,94)*(y<42&&this.pos.y<ce+76?.572:1)).sub(this.pos),_=St(Ff(S)*.81-2.4-mt(100,310,this.agl)*9,-38,13),b=Uf(S);if(w>.001){let[N,X]=Ce(this.pos.x,this.pos.z),L=Wt(3.41,1.12,mt(3,15,X))+1.59*mt(30,57,X),H=1-mt(5.1,9.25,this.pos.y-ce);_=Wt(_,L,w*H*(1-mt(145,165,X)))}if(y<40){let[N,X]=Ce(this.pos.x,this.pos.z),L=this.pos.y-ce,H=mt(142,155,X)*(1-mt(49,68,L))*(1-mt(224,250,X));if(H>.001){let k=(1-mt(-18,6,N))*mt(32,45,L),J=mt(150,176,X)*(1-mt(182,223,X))*(1-k),j=Wt(mt(177,220,X),1,k),rt=Vi(...Bn(-3.3-33.61*J,2.28+4.32*j+1.94*J,169+12.34*J-20*j)).sub(this.pos),Et=St(Ff(rt),-38,2.8),xt=Uf(rt);b+=vh(b,xt)*H,_=Wt(_,Et,H)}}let A=new O(572,2420,-810),P=new O(2417,2341,-426);for(let N of[A,P]){let X=N.clone().sub(this.pos),L=(1-mt(86,189,X.length()))*mt(13,60,X.z);b+=vh(b,Uf(X))*L,_=Wt(_,Ff(X)+2,L)}let I=y<38?Wt(20,33,mt(36,94,this.pos.y-ce)):33,z=St(vh(this.yaw,b)*1.83,-I,I);this.yawSpeed=kn(this.yawSpeed,z,6.24,t),this.yaw=ym(this.yaw+this.yawSpeed*t),this.pitch=kn(this.pitch,_,1.96,t);let V=St(vh(x,this.yaw)/Math.max(t,.001),-49,49);this.roll=kn(this.roll,St(V*.287,-12,12),2.8,t),this.course>=this.length-.29&&(this.stop(),this.place=this.closest())}else{let u=n("KeyW")-n("KeyS")+this.touch.forward,d=n("KeyD")-n("KeyA")+this.touch.x,m=n("KeyE")-n("KeyQ")+this.touch.up,x=n("ArrowRight")-n("ArrowLeft"),p=n("ArrowUp")-n("ArrowDown"),g=St(a,.125,1.56)*this.turnFactor,M=(_,b)=>kn(_,b,b===0?5.94:b*_<0?4.27:2.78,t);this.yawSpeed=M(this.yawSpeed,x*20*g),this.pitchSpeed=M(this.pitchSpeed,p*14*g),!x&&Math.abs(this.yawSpeed)<.025&&(this.yawSpeed=0),!p&&Math.abs(this.pitchSpeed)<.025&&(this.pitchSpeed=0);let v=1-Math.exp(-18*t);this.yaw=ym(this.yaw+this.yawSpeed*t+this.offsetX*v),this.pitch=St(this.pitch+this.pitchSpeed*t+this.offsetY*v,-85,84),this.offsetX*=1-v,this.offsetY*=1-v,this.angles();let y=this.front.clone().multiplyScalar(u).addScaledVector(this.right,d*.827);y.y+=m*.702,y.divideScalar(Math.max(1,y.length()));let w=1+.33*mt(80,315,this.agl)-.759*(1-mt(-16,4,ke(this.pos.x,this.pos.z)))*(1-mt(2009,2022,this.pos.y)),E=1+.22*St(-this.front.y*u);y.multiplyScalar(24.5*a*w*E),n("Space")&&y.setScalar(0);let T=n("Space")?12:y.lengthSq()<.08?3.56:2.34;this.vel.lerp(y,1-Math.exp(-T*t)),this.vel.lengthSq()<.002&&this.vel.set(0,0,0);let S=(n("KeyX")-n("KeyZ"))*19+d*7.3+St((this.yawSpeed+this.offsetX*9)*.197,-13,13)*mt(2,18,this.speed);this.roll=kn(this.roll,S,4.31,t),this.pos.addScaledVector(this.vel,t)}let l=this.pos,c=l.x,h=l.z;l.x=St(l.x,-2450,8310),l.z=St(l.z,-13180,18300),c!==l.x&&(this.vel.x=0),h!==l.z&&(this.vel.z=0),(c!==l.x||h!==l.z)&&!this.atEdge?this.atEdge=!0:l.x>-2442&&l.x<8302&&l.z>-13171&&l.z<18291&&(this.atEdge=!1);let f=this.minimum(l);if(!this.glide){let u=1/0;if(ke(l.x,l.z)<10&&e<ce+31){let m=Lf(l.x,l.z,e);f=Math.max(f,m[0]),u=Math.max(f,m[1])}let d=f;for(let m of[.23,.48,.75,1.1]){let x=l.clone().addScaledVector(this.vel,m);if(d=Math.max(d,this.minimum(x)-5*m*m),ke(x.x,x.z)<10&&e<ce+31){let p=Lf(x.x,x.z,e);d=Math.max(d,p[0]-5*m*m);let g=p[1]+3.3*m*m;g<l.y&&g>=f&&(l.y=kn(l.y,g,3.26,t))}}d>l.y&&(l.y=kn(l.y,Math.min(u,d),5.15,t)),l.y>u&&(l.y=u,this.vel.y=Math.min(0,this.vel.y))}l.y<f&&(l.y=f,this.vel.y=Math.max(this.vel.y,0)),l.y>4630&&(l.y=4630,this.vel.y=Math.min(this.vel.y,0)),this.fov=kn(this.fov,this.baseFov+7.1*mt(7,72,this.speed),2.4,t),this.place=this.closest()}minimum(t){return Nf(this.map,t.x,t.z,!1)}camera(){let e=.113*St(this.speed/52),n=this.pos.clone();return n.y+=e*(Math.sin(2*this.t)+.34*Math.cos(4.71*this.t)),{pos:n,yaw:this.yaw+Math.cos(this.t*2.1)*e,pitch:this.pitch+.87*e*Math.sin(this.t*1.33),roll:this.roll+.64*e*Math.sin(this.t*2.73),fov:this.fov}}};var Hi=[["Intro","intro","1:30"],["01","01","2:10"],["02-2","02-2","3:04"],["02-6","02-6","2:32"],["02-9","02-9","2:35"],["\u7ED3\u5C3E\u94A2\u7434","ending","0:44"]];function bm({by:i,toast:t,stored:e,save:n}){let s=i("musicPlayer"),r=i("trackList"),o=i("volume"),a=0,l=!1,c=0,h=g=>Math.floor(g/60)+":"+("0"+Math.floor(g%60)).slice(-2);r.innerHTML=Hi.map(([g,,M],v)=>'<button data-track="'+v+'" type="button"><span class="index">'+String(v+1).padStart(2,"0")+"</span><span>"+g+"</span><time>"+M+'</time><span class="trackIcon"></span></button>').join("");function f(){let g=Number(o.value);try{s.volume=g/100}catch{}i("volumeLabel").textContent=g+"%"}let u=e("musicVolume");u!==null&&Number.isFinite(+u)&&(o.value=u),f(),o.oninput=()=>{f(),n("musicVolume",o.value)};function d(){let g=Hi[a][0],M=l?"\u6682\u505C":"\u64AD\u653E",v=i("audio");v.setAttribute("aria-label",M+"\u97F3\u4E50 \xB7 \u822A\u62CD\u4E2D\u56FD "+g),v.dataset.hint=(l?"\u6682\u505C \xB7 "+g:"\u64AD\u653E\u97F3\u4E50")+" \xB7 N",v.setAttribute("aria-pressed",String(l)),v.innerHTML=rn(l?"equalizer":"music"),s.dataset.song=String(a);for(let y=0;y<Hi.length;y++){let w=r.children[y],E=y===a;w.setAttribute("aria-current",String(E)),w.setAttribute("aria-label",(E?M:"\u64AD\u653E")+" "+Hi[y][0]),w.querySelector(".trackIcon").innerHTML=rn(E&&l?"pause":"play")}i("musicStatus").textContent=(l?"\u6B63\u5728\u64AD\u653E":s.currentTime>0?"\u6682\u505C":"\u5F85\u64AD\u653E")+" \xB7 "+g}function m(){l=!1,d(),i("musicStatus").textContent="\u52A0\u8F7D\u5931\u8D25\uFF0C\u70B9\u6309\u91CD\u8BD5",t("\u97F3\u4E50\u6682\u65F6\u65E0\u6CD5\u64AD\u653E\uFF0C\u6309 N \u91CD\u8BD5")}async function x(g,M=!0){let v=++c;try{if(a!==g||!s.hasAttribute("src")||s.error){a=g;let y="music/"+Hi[g][1]+".mp3";s.src=globalThis.__musicURL?.(y)??y}l=!0,d(),await s.play(),c===v&&l&&M&&t("\u822A\u62CD\u4E2D\u56FD  \xB7  "+Hi[a][0],1700)}catch{c===v&&l&&m()}}function p(){if(!l)return x(a);++c,l=!1,s.pause(),d(),t("\u97F3\u4E50\u5DF2\u6682\u505C",1100)}s.addEventListener("ended",()=>{s.ended&&l&&x((a+1)%Hi.length,!1)}),s.addEventListener("pause",()=>{s.paused&&!s.ended&&l&&!s.error&&(++c,l=!1,d())}),s.addEventListener("playing",()=>{!l&&!s.paused&&(l=!0,d())}),s.addEventListener("error",()=>{s.error&&l&&(++c,m())}),s.addEventListener("timeupdate",()=>{i("sounds").hidden||!i("guide").open||(r.children[a].querySelector("time").textContent=h(s.currentTime)+" / "+Hi[a][2])}),s.addEventListener("emptied",()=>{for(let g=0;g<Hi.length;g++)r.children[g].querySelector("time").textContent=Hi[g][2]});for(let g of r.children)g.onclick=()=>+g.dataset.track===a?p():x(+g.dataset.track);return i("audio").onclick=p,d(),{toggle:p}}function ai(i,t=!1){let e=new Path2D;for(let[n,s]of i)e.lineTo(n,s);return t&&e.closePath(),e}function on(i,t,e,n,s){i.strokeStyle=e,i.lineWidth=n/s,i.stroke(t)}function Uy(i,t,e,n,s,r,o){if(o<.048)return;let a=o>.24?12:o>.095?24:40,l=o>.24?25:o>.1?50:100,c=new Path2D,h=new Path2D,f=Math.floor((e-s/(2*o))/a)*a,u=Math.floor((n-r/(2*o))/a)*a,d=Math.ceil(s/(a*o))+3,m=Math.ceil(r/(a*o))+3,x=new Float32Array(d),p=(g,M,v)=>g<v!=M<v;for(let g=0;g<d;g++)x[g]=t.sample(f+g*a,u);for(let g=1;g<m;g++){let M=u+g*a,v=M-a,y=x[0],w=x[0]=t.sample(f,M);for(let E=1;E<d;E++){let T=f+E*a,S=T-a,_=x[E],b=x[E]=t.sample(T,M),A=Math.max(y,w,_,b),P=Math.min(y,w,_,b);for(let I=Math.floor(P/l+1)*l;I<=A;I+=l){let N=function(X,L){V?z.lineTo(X,L):z.moveTo(X,L),V=!V},z=I%(l*4)===0?h:c,V=!1;p(y,_,I)&&N(Wt(S,T,(I-y)/(_-y)),v),p(_,b,I)&&N(T,Wt(v,M,(I-_)/(b-_))),p(b,w,I)&&N(Wt(T,S,(I-b)/(w-b)),M),p(w,y,I)&&N(S,Wt(M,v,(I-w)/(y-w)))}y=_,w=b}}on(i,c,"rgba(210,242,208,.15)",.68,o),on(i,h,"rgba(210,242,208,.23)",.86,o)}var Mh=class{constructor(t,e){this.map=t,this.back=document.createElement("canvas"),this.ctx=this.back.getContext("2d",{alpha:!1,willReadFrequently:!0}),this.lakes=new Path2D;for(let a of t.lakes)this.lakes.addPath(ai(a.points,!0));this.roads=t.roads.map((a,l)=>{let c=ai(a.map(([f,,u])=>[f,u])),h=c;return a.omit&&(h=new Path2D,a.forEach(([f,,u],d)=>{!d||a.omit.has(d)?h.moveTo(f,u):h.lineTo(f,u)})),{width:t.meta.roadInfo[l].width*2,path:c,detail:h}}),this.walks=new Path2D,this.tunnels=new Path2D;for(let a of t.walks)this.walks.addPath(ai(a));for(let a of t.meta.tunnels)this.tunnels.addPath(ai(a));this.cascades=tn.map(a=>{let l=[];for(let c=a.x-a.r;c<=a.x+a.r;c+=2)l.push([c,Re(a,c)]);return ai(l)});let n=(a,l,c,h)=>Array.from({length:c+1},(f,u)=>ss(...h(Wt(a,l,u/c)))),s=(a,l,c,h,f)=>ai([...n(a,l,c,h),...n(l,a,c,f)],!0),r=(a,l,c,h)=>ai(n(0,Math.PI*2,64,f=>[a+c*Math.cos(f),l+h*Math.sin(f)]),!0);this.stream=s(-135,338,94,a=>[Ps(a)-Is(a),a],a=>[Ps(a)+Is(a),a]),this.gate=s(-47,53,48,a=>[a,zn(a)],a=>[a,zn(a)+rs(a)]),this.gate.addPath(s(-35,32,48,a=>[a,lr(a)],a=>[a,cr(a)])),this.wing=r(-45.3,-8.9,17.59,22.4),this.wing.addPath(r(-40.55,65,17.44,62)),this.well=r(-45.3,-8.9,4.09,5.2),this.well.addPath(r(-40.55,59,5.7,34)),this.plaza=ai([...n(0,1,32,a=>ao(a,0)),...n(0,1,32,a=>ao(1,a)),...n(1,0,32,a=>ao(0,a))],!0),this.plaza.addPath(s(37,149,86,a=>[as(a),a],a=>[Ze(a),a])),this.plaza.addPath(s(-19,66,56,a=>[Qe(a),a],a=>[Qe(a)+os(a),a])),this.flower=r(-2.25,-35.75,5.5,5.5),this.buses=ho.map(({pose:[a,,l,c],type:h})=>{let f=(d,m)=>ss(a+d*Math.cos(c)-m*Math.sin(c),l+d*Math.sin(c)+m*Math.cos(c)),u=h?4.31:5.89;return{path:ai([f(-u,-1.34),f(u,-1.34),f(u,1.34),f(-u,1.34)],!0),type:h}}),ls.forEach((a,l)=>this.roads.push({width:2*yi[l],path:ai(a.map(([c,,h])=>ss(c,h)))})),this.forks=t.forks.map(a=>ai(a.ring.map(([l,,c])=>[l,c]),!0)),this.aprons=t.junction.paths.map(a=>ai([...a.map(l=>ss(l[0][0],l[0][2])),...a.slice().reverse().map(l=>ss(l[1][0],l[1][2]))],!0)),this.pois=Ve.map(({center:[a,l],name:c},h)=>({x:a,z:l,name:c,idx:h}));for(let[a,l,c]of[["\u95E8\u524D\u5E7F\u573A",-4,-50],["\u6E38\u5BA2\u4E2D\u5FC3",-46,47],["\u4E8C\u5C42\u5E73\u53F0",-3,81],["\u5019\u8F66\u5385",-5,116],["\u4E58\u8F66\u53E3",-3,151],["\u53D1\u8F66\u73AF\u9053",-2,201],["\u8F66\u9053\u6C47\u6D41\u53E3",-74,273],["\u4E34\u6EAA\u516C\u8DEF",-64,88]]){let[h,f]=ss(l,c);this.pois.push({name:a,x:h,z:f,idx:-2})}let o=new Set(["\u82A6\u82C7\u6D77","\u5367\u9F99\u6D77","\u706B\u82B1\u6D77","\u53CC\u9F99\u6D77","\u8001\u864E\u6D77","\u4E0B\u5B63\u8282\u6D77","\u4E0A\u5B63\u8282\u6D77","\u4E94\u5F69\u6C60","\u91D1\u94C3\u6D77"]);for(let a of t.lakes)o.delete(a.title)&&this.pois.push({name:a.title,x:(a.minX+a.maxX)/2,z:(a.minZ+a.maxZ)/2,idx:-1});this.image().then(a=>{this.relief=a,this.s=0,e()}).catch(()=>{})}async image(){let t=await fetch("assets/relief.webp");if(!t.ok)throw Error("map");let e=new Image,n=URL.createObjectURL(await t.blob());try{return e.src=n,await e.decode(),e}finally{URL.revokeObjectURL(n)}}bake(t,e,n,s,r,o){this.x=t,this.z=e,this.s=r;let a=this.ctx,l=this.back,c=Math.ceil(n*o),h=Math.ceil(s*o);if((l.width!==c||l.height!==h)&&(l.width=c,l.height=h),a.setTransform(o,0,0,o,0,0),a.fillStyle="#173d3e",a.fillRect(0,0,n,s),a.translate(n/2,s/2),a.scale(r,r),a.translate(-t,-e),a.lineJoin="round",a.lineCap="round",this.relief){a.imageSmoothingEnabled=!0,a.imageSmoothingQuality="medium";let d=St(Math.floor((t-n/(2*r)+16384)/16),0,2048),m=St(Math.floor((e-s/(2*r)+24576)/16),0,3584),x=St(Math.ceil((t+n/(2*r)+16384)/16),0,2048),p=St(Math.ceil((e+s/(2*r)+24576)/16),0,3584);x>d&&p>m&&a.drawImage(this.relief,d,m,x-d,p-m,d*16-16384,m*16-24576,(x-d)*16,(p-m)*16)}if(Uy(a,this.map,t,e,n,s,r),a.fillStyle="#168895",a.fill(this.lakes),r>.035&&(a.save(),a.clip(this.lakes),on(a,this.lakes,"#3ee3cb40",St(r*70,4,36),r),on(a,this.lakes,"#56ffd955",St(r*26,2,16),r),a.restore()),on(a,this.lakes,"#87e3d7",St(r*4,.75,1.5),r),r>.04){a.fillStyle="#399f9a",a.fill(this.stream),on(a,this.stream,"#8bded1",.64,r);for(let d of this.cascades)on(a,d,"#1ca5ac",St(r*19,2.8,19),r),on(a,d,"#bcffff",St(r*9,1.36,8),r);a.fillStyle="#99adaa99",a.fill(this.plaza),a.fillStyle="#8f8370",a.fill(this.gate),a.fill(this.wing),on(a,this.gate,"#ece5d6",1.13,r),on(a,this.wing,"#e4d9c2",1.14,r),r>.221&&(a.fillStyle="#275647",a.fill(this.well),a.fill(this.flower))}r>.14&&(on(a,this.walks,"#06191990",1.65,r),a.setLineDash([3/r,2.2/r]),on(a,this.walks,"#efe3ba",1,r),a.setLineDash([]));let f=r<.037?1.16:r<.085?1.45:1.9,u=r>.16;u&&(a.lineCap="butt");for(let d of[!0,!1])for(let m of this.roads){let x=Math.max(f,m.width*r);on(a,u?m.detail??m.path:m.path,d?"rgba(13,32,31,.62)":"#e8d8ae",x+(d?1.7:0),r)}if(a.lineCap="round",u)for(let d of this.forks)a.fillStyle="#e8d8ae",a.fill(d),on(a,d,"#e8d8ae",.5,r);for(let d of this.aprons)r>.1&&(a.fillStyle="#e8d8ae",a.fill(d),on(a,d,"#e8d8ae",.4,r));if(r>.42)for(let d of this.buses)a.fillStyle=d.type?"#f4eece":"#66da71",a.fill(d.path),on(a,d.path,"#114641",.71,r);if(a.setLineDash([4/r,3/r]),on(a,this.tunnels,"#ffe7ac",1.6,r),a.setLineDash([]),a.fillStyle="rgba(4,25,34,.29)",a.beginPath(),a.rect(-12e4,-12e4,24e4,24e4),a.rect(-2450,-13180,10760,31480),a.fill("evenodd"),a.strokeStyle="#e8faff4a",a.setLineDash([4/r,4/r]),a.lineWidth=1/r,a.strokeRect(-2450,-13180,10760,31480),a.setLineDash([]),r<.08){let d=[[-4100,0,-16383,0],[9100,0,16383,0],[0,-13800,0,-24575],[0,19e3,0,32767]];for(let p of d){let g=a.createLinearGradient(...p);g.addColorStop(0,"#10323900"),g.addColorStop(.6,"#103239b0"),g.addColorStop(1,"#103239"),a.fillStyle=g,a.fillRect(-12e4,-12e4,24e4,24e4)}let m=new Path2D,x=r<.01?5e3:2e3;for(let p=-1e5;p<=1e5;p+=x)m.moveTo(p,-1e5),m.lineTo(p,1e5),m.moveTo(-1e5,p),m.lineTo(1e5,p);on(a,m,"rgba(175,223,211,.082)",.68,r)}}draw(t,e,n,s,r,o,a){(this.s!==o||this.back.width!==Math.ceil((s+108)*a)||this.back.height!==Math.ceil((r+108)*a)||Math.abs(e-this.x)*o>51||Math.abs(n-this.z)*o>51)&&this.bake(e,n,s+108,r+108,o,a),t.drawImage(this.back,(this.x-e)*o-54,(this.z-n)*o-54,this.back.width/a,this.back.height/a)}};var Em=Math.PI*2,wm=i=>(Math.round(i)%360+360)%360,Tm=(i,t)=>Math.hypot(i.x-t.x,i.z-t.z),Sh=(i,t,e,n,s)=>{i.fillStyle=s,i.beginPath(),i.arc(t,e,n,0,Em),i.fill()};function gr(i,t,e,n,s="#ffffff",r=12,o="center",a="Valley, sans-serif"){i.font="560 "+r+"px "+a,i.lineJoin="round",i.textAlign=o,i.textBaseline="middle",i.lineWidth=3.15,i.strokeStyle="rgba(7,34,38,.87)",i.strokeText(t,e,n),i.fillStyle=s,i.fillText(t,e,n)}var bh=class{constructor(t,e,n){this.by=t,this.pilot=e,this.box=t("flightMap"),this.canvas=t("mapCanvas"),this.ctx=this.canvas.getContext("2d",{alpha:!1,willReadFrequently:!0}),this.expanded=!1,this.mode="follow",this.span=this.autoSpan(),this.manualScale=!1,this.trail=[],this.count=0,this.visited=new Path2D,this.atlas=new Mh(e.map,()=>this.refresh()),this.box.hidden=!1,t("mapSwitch").onclick=n;let s=new Map;this.box.addEventListener("pointerdown",o=>{let a=o.target.closest("button");!a||o.pointerType!=="touch"||o.isPrimary||(o.preventDefault(),s.set(o.pointerId,{button:a,x:o.clientX,y:o.clientY}))}),this.box.addEventListener("pointercancel",o=>s.delete(o.pointerId)),this.box.addEventListener("pointerup",o=>{let a=s.get(o.pointerId);s.delete(o.pointerId),a&&Math.hypot(o.clientX-a.x,o.clientY-a.y)<14&&(o.preventDefault(),a.button.click())});let r=(o,a)=>t(o).onclick=()=>{a(),this.refresh(),t("stage").focus({preventScroll:!0})};r("mapAll",()=>this.mode="valley"),r("mapFollow",()=>{this.manualScale=!1,this.span=this.autoSpan(),this.mode="follow"}),r("mapIn",()=>this.zoom(.55)),r("mapOut",()=>this.zoom(1/.55)),this.dragControls(),this.observer=new ResizeObserver(()=>this.refresh()),this.observer.observe(this.canvas),document.fonts?.ready.then(()=>this.refresh())}autoSpan(){let t=this.pilot.pos;return ke(t.x,t.z)<145?478:2950}reset(){this.trail=[],this.visited=new Path2D,this.count=0,this.manualScale=!1,this.span=this.autoSpan(),this.mode="follow",this.refresh()}toggle(){(this.mode!=="follow"||!this.manualScale)&&(this.span=this.autoSpan(),this.manualScale=!1),this.expanded=!this.expanded,this.mode="follow";let t=this.expanded,e=this.by("mapSwitch");this.box.classList.toggle("expanded",t),e.setAttribute("aria-expanded",String(t)),e.setAttribute("aria-label",(t?"\u6536\u8D77":"\u5C55\u5F00")+"\u5B9E\u65F6\u5730\u56FE"),e.querySelector("i").innerHTML=rn(t?"collapse":"expand"),this.refresh()}zoom(t,e=this.w/2,n=this.h/2){if(this.mode==="valley"&&t>1)return;this.mode==="valley"&&(this.mode="pan");let s=this.scale;this.manualScale=!0,this.span=St(this.w/s*t,172,Math.max(17e3,this.w/this.fit));let r=this.w/this.span;this.mode==="pan"&&(this.x+=(e-this.w/2)*(1/s-1/r),this.z+=(n-this.h/2)*(1/s-1/r))}dragControls(){let t=this.canvas,e=new Map,n=o=>({x:o.offsetX,z:o.offsetY}),s=()=>{let[o,a]=e.values();return a?{x:(o.x+a.x)/2,z:(o.z+a.z)/2,gap:Math.max(12,Tm(o,a))}:o};t.addEventListener("wheel",o=>{!this.expanded||!o.deltaY||(o.preventDefault(),this.zoom(Math.exp(St(o.deltaY*(o.deltaMode===1?.05:.003),-.49,.49)),o.offsetX,o.offsetY),this.refresh())},{passive:!1}),t.addEventListener("pointerdown",o=>{!this.expanded||e.size>=2||o.button!==0||(t.setPointerCapture(o.pointerId),e.set(o.pointerId,n(o)))}),t.addEventListener("pointermove",o=>{if(!e.has(o.pointerId)||!this.expanded)return;let a=s();e.set(o.pointerId,n(o));let l=s();a.x===l.x&&a.z===l.z&&a.gap===l.gap||(this.mode="pan",this.span=this.w/this.scale,a.gap&&this.zoom(a.gap/l.gap,a.x,a.z),this.x-=(l.x-a.x)*this.span/this.w,this.z-=(l.z-a.z)*this.span/this.w,this.refresh())});let r=o=>e.delete(o.pointerId);for(let o of["pointerup","lostpointercapture","pointercancel"])t.addEventListener(o,r)}refresh(){let t=this.canvas;this.w=t.clientWidth,this.h=t.clientHeight;let e=this.dpr=St(devicePixelRatio||1,this.expanded?1.25:1.5,2);if(!this.w||!this.h)return;let n=Math.ceil(this.w*e),s=Math.ceil(this.h*e);(t.width!==n||t.height!==s)&&(t.width=n,t.height=s,this.atlas.s=0),this.by("mapFollow").setAttribute("aria-pressed",String(this.mode==="follow")),this.by("mapAll").setAttribute("aria-pressed",String(this.mode==="valley")),this.update(performance.now(),!0)}record(t){let e=this.trail.at(-1);if(!(e&&Tm(t,e)<3)){if(this.trail.length>3800){this.trail=this.trail.filter((n,s)=>s>3e3||!(s%2)),this.visited=new Path2D;for(let n of this.trail)this.visited.lineTo(n.x,n.z)}this.trail.push({x:t.x,z:t.z}),this.visited.lineTo(t.x,t.z),this.count++}}update(t,e=!1,n=!1){if(!e&&t-this.last<48)return;let s=this.pilot,r=s.pos,o=this.w,a=this.h,l=this.expanded;if(this.last=t,this.record(r),n||!o||!a||!e&&this.oldX===r.x&&this.oldZ===r.z&&this.oldYaw===s.yaw&&this.oldRoute===s.route&&this.oldAuto===s.glide)return;this.oldX=r.x,this.oldZ=r.z,this.oldYaw=s.yaw,this.oldRoute=s.route,this.oldAuto=s.glide;let c=this.fit=Math.min((a-50)/31480,(o-54)/10760),h=ke(r.x,r.z)<145;!this.manualScale&&this.mode==="follow"&&(this.span=h?478:2950);let f=l?o/this.span:o/(h?436:1140);this.mode==="valley"?(this.x=2930,this.z=2560,f=c):this.mode==="follow"?(this.x=r.x,this.z=r.z):(this.x=St(this.x,-2450,8310),this.z=St(this.z,-13180,18300)),this.scale=f;let u=this.ctx,d=v=>o*.5+(v-this.x)*f,m=v=>a*.5+(v-this.z)*f,x=d(r.x),p=m(r.z),g=(l?"\u5927":"\u5C0F")+"\u5730\u56FE\uFF0C\u4E0A\u65B9\u4E3A\u5317\uFF0C"+Ve[s.place].name+"\u9644\u8FD1\uFF0C\u822A\u5411 "+wm(s.yaw)+"\xB0";if(this.label!==g&&(this.label=g,this.canvas.setAttribute("aria-label",g)),this.canvas.dataset.east=r.x.toFixed(1),this.canvas.dataset.south=r.z.toFixed(1),this.canvas.dataset.heading=wm(s.yaw),this.canvas.dataset.trail=this.count,this.canvas.dataset.span=(o/f).toFixed(1),u.setTransform(this.dpr,0,0,this.dpr,0,0),this.atlas.draw(u,this.x,this.z,o,a,f,this.dpr),!l){let v=u.createRadialGradient(o*.5,a*.5,o*.19,o*.5,a*.5,o*.5);v.addColorStop(0,"#041d2100"),v.addColorStop(.77,"#031c251b"),v.addColorStop(1,"#031a25aa"),u.fillStyle=v,u.fillRect(0,0,o,a)}this.route(u,x,p);let M=x>=8&&p>=8&&x<=o-8&&p<=a-8;if(M&&this.sight(u,x,p),this.labels(u,d,m,x,p),M)this.marker(u,x,p,s.yaw);else{let v=Math.min((o*.5-16)/Math.abs(x-o*.5),(a*.5-16)/Math.abs(p-a*.5));this.marker(u,o*.5+(x-o*.5)*v,a*.5+(p-a*.5)*v,Math.atan2(x-o*.5,a*.5-p)/Vn,!0)}this.furniture(u)}route(t,e,n){let s=this.pilot,r=this.scale;if(t.save(),t.translate(e,n),t.scale(r,r),t.translate(-s.pos.x,-s.pos.z),t.lineJoin="round",t.lineCap="round",s.route){let o=Math.min(s.length,s.course+Math.max(2500,this.h*2.2/r)),a=Math.max(9,1.5/r);t.beginPath(),t.moveTo(s.pos.x,s.pos.z);for(let c=s.course+a;c<o;c+=a){let h=s.route.getPointAt(c/s.length);t.lineTo(h.x,h.z)}let l=s.route.getPointAt(o/s.length);t.lineTo(l.x,l.z),t.setLineDash([4.5/r,4.2/r]),t.lineWidth=3.75/r,t.strokeStyle="#05292b99",t.stroke(),t.lineWidth=1.85/r,t.strokeStyle=s.glide?"#fff5cd":"#fff6cd99",t.stroke(),t.setLineDash([])}this.count>1&&(t.lineWidth=4.3/r,t.strokeStyle="#162d3399",t.stroke(this.visited),t.lineWidth=2.5/r,t.strokeStyle="#ffb34d",t.stroke(this.visited)),t.restore()}sight(t,e,n){let s=this.expanded?79:this.w*.32,r=t.createRadialGradient(e,n,4,e,n,s);r.addColorStop(0,"#fff4b899"),r.addColorStop(1,"#ffec9900");let o=this.pilot.yaw*Vn-Math.PI/2;t.fillStyle=r,t.beginPath(),t.moveTo(e,n),t.arc(e,n,s,o-.61,o+.61),t.closePath(),t.fill()}marker(t,e,n,s,r=!1){t.save(),t.translate(e,n),t.rotate(s*Vn);let o=r?6:this.expanded?this.scale<.03?7.6:10:this.w<110?7:8.5;t.scale(o,o),t.beginPath(),t.moveTo(0,-1.44),t.lineTo(.92,1.06),t.lineTo(0,.61),t.lineTo(-.92,1.06),t.closePath(),t.lineJoin="round",t.lineWidth=.48,t.strokeStyle="rgba(5,34,40,.8)",t.stroke(),t.lineWidth=.22,t.strokeStyle="#fffdf5",t.stroke(),t.fillStyle=r?"#fff7d4":"#ffa937",t.fill(),t.restore()}labels(t,e,n,s,r){let{w:o,h:a,expanded:l,pilot:c,scale:h}=this,f=this.atlas.pois.map(x=>({...x,a:e(x.x),b:n(x.z)})).filter(x=>x.a>=5&&x.b>=5&&x.a<=o-5&&x.b<=a-5&&(x.idx>=0||h>(x.idx===-2?.53:.096)&&l));if(!l){let x=f.find(v=>v.idx===c.place);if(!x||o<118||x.name.length>5)return;let p=o/2,g=St(x.a,p*.85,p*1.15),M=x.b>r?St(x.b+10,r+23,o-28):St(x.b-10,28,r-23);gr(t,x.name,g,M,"#f8fff9",11);return}if(h<.029&&f.length>2){for(let x of[-1,1]){let p=f.filter(w=>([3,0,1,2,6].includes(w.idx)?-1:1)===x).sort((w,E)=>w.b-E.b);if(!p.length)continue;let g=Math.min(23,(a-43)/p.length),M=p.reduce((w,E)=>w+E.a,0)/p.length,v=x===-1?St(M-34,84,o*.39):St(M+40,o*.568,o-(o<350?125:104)),y=12;for(let w of p)w.y=Math.max(w.b,y),y=w.y+g;y=a-39;for(let w=p.length-1;w>=0;w--){let E=p[w];E.y=Math.min(E.y,y),y=E.y-g}for(let w=0;w<p.length;w++){let E=p[w];if(E.y<E.b)continue;let T=w;for(;T+1<p.length&&p[T+1].y-p[T].y<=g+.5;)T++;let S=St((p[T].y-p[T].b)/2,0,Math.max(0,E.y-(w?p[w-1].y+g:12)));for(let _=w;_<=T;_++)p[_].y-=S;w=T}for(let w of p){let E=w.idx===c.place;t.beginPath(),t.moveTo(w.a,w.b),t.lineTo(v-7*x,w.y),t.lineTo(v,w.y),t.lineWidth=1,t.strokeStyle=E?"#ffd38c":"#e6f7fa9c",t.stroke(),Sh(t,w.a,w.b,3.7,"#0b2f34"),Sh(t,w.a,w.b,2.25,E?"#ffc263":"#efffff"),gr(t,w.name,v+x*4,w.y,E?"#ffdc97":"#efffff",Math.min(13,Math.max(10,g-2)),x===1?"left":"right")}}return}let u=[[s-16,r-18,s+16,r+18],[0,0,43,56],[o-54,a-136,o,a],[0,a-35,o,a]],d=(x,p)=>x[0]<p[2]&&x[2]>p[0]&&x[1]<p[3]&&x[3]>p[1],m=x=>x.idx===c.place?0:x.idx>=0?1:2;for(let x of f.sort((p,g)=>m(p)-m(g))){let{a:p,b:g,name:M}=x,v=x.idx>=0,y=x.idx===c.place,w=v?14:11.5,E=w*M.length;v&&(Sh(t,p,g,4.4,"#09292d"),Sh(t,p,g,2.8,y?"#ffcc6b":"#edffff"));let T=p+E+20<o&&p>o*.25,S=y&&Math.hypot(p-s,g-r)<37?30:11;for(let[_,b]of[[T?1:-1,0],[T?-1:1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]]){let A=p+(E*.5+S)*_,P=g+b*(S+12),I=[A-E*.5-4,P-11,A+E*.5+4,P+11];if(!(I[0]<5||I[2]>o-5||I[1]<5||I[3]>a-5||u.some(z=>d(I,z)))){gr(t,M,A,P,y?"#ffe0a5":v?"#f5ffff":"#cffaf9",w),u.push(I);break}}}}furniture(t){let{w:e,h:n,scale:s}=this;if(!this.expanded){let c=e/2;t.save(),t.translate(c,c),t.strokeStyle="#ffffff90",t.lineWidth=1.35;for(let h=0;h<36;h++)h!==0&&(t.beginPath(),t.moveTo(0,4-c),t.lineTo(0,(h%9?6:10)-c),t.stroke()),t.rotate(Em/36);t.restore(),gr(t,"N",c,11.5,"#fffbed",e<112?9:11,"center","Arial,sans-serif");return}let r=[10,20,50,100,200,500,1e3,2e3,5e3,1e4,2e4].filter(c=>c*s<e*.225).at(-1)??10,o=r*s,a=t.createLinearGradient(0,n-54,0,n);a.addColorStop(0,"#031f2500"),a.addColorStop(1,"#031f25df"),t.fillStyle=a,t.fillRect(0,n-54,e,54),t.beginPath(),t.moveTo(15,n-16),t.lineTo(15,n-12),t.lineTo(15+o,n-12),t.lineTo(15+o,n-16),t.strokeStyle="#effbfa",t.lineWidth=1.4,t.stroke(),gr(t,r>=1e3?r/1e3+" km":r+" m",15,n-25,"#f0fcf9",10.5,"left","Arial,sans-serif");let l=e-14;for(let[c,h,f]of[["\u822A\u8FF9","#ffbb52",!1],["\u822A\u7EBF","#fff6d3",!0],["\u516C\u8DEF","#e8d8ae",!1]])f&&!this.pilot.route||(gr(t,c,l,n-18,"#f2fcfa",11,"right"),t.beginPath(),t.moveTo(l-45,n-18),t.lineTo(l-28,n-18),t.strokeStyle=h,t.lineWidth=2.4,t.setLineDash(f?[4,2.5]:[]),t.stroke(),t.setLineDash([]),l-=58);gr(t,"N",23,16,"#fffcf0",12,"center","Arial,sans-serif"),t.beginPath(),t.moveTo(23,24),t.lineTo(28,39),t.lineTo(23,36),t.lineTo(18,39),t.closePath(),t.fillStyle="#fffdfa",t.strokeStyle="#142b2c",t.lineWidth=1.6,t.stroke(),t.fill()}};var lt=i=>document.getElementById(i),He=i=>Array.from(document.querySelectorAll(i)),De=(i,t,e,n)=>lt(i).addEventListener(t,e,n),Ha=lt("app"),Sn=lt("stage"),Po=["\u6625","\u590F","\u79CB","\u51AC"],Xf=["spring","summer","autumn","winter"],Io=["\u6674\u5929","\u591A\u4E91","\u5C71\u96FE","\u964D\u96E8","\u98D8\u96EA","\u9EC4\u660F"],Yf=["sun","cloud","fog","rain","snow","dusk"],Co=new uh,Um,_r,Ih=matchMedia("(prefers-reduced-motion: reduce)").matches,Uw=matchMedia("(pointer: coarse)").matches,Fy=i=>new Promise(t=>setTimeout(t,i)),Th=()=>new Promise(requestAnimationFrame),En=(i,t)=>{i.textContent!==t&&(i.textContent=t)},Vf=i=>{try{return localStorage.getItem("rize."+i)}catch{return null}},Zf=(i,t)=>{try{localStorage.setItem("rize."+i,t)}catch{}},Fm=new URLSearchParams(location.search),Ny=["wuhua","panda","arrow","pearl","mirror","nuorilang","rhino","shuzheng","changhai","entrance"],Dh=(i,t,e)=>{let n=t.indexOf(Fm.get(i));return n<0?e:n},bt=null,ot=null,wi=Dh("season",Xf,2),Ti=Dh("weather",Yf,0),Do=!0,Nm=!1,vr=!1,Am=-1,yr,Of;var Bf;var fs=Dh("spot",Ny,9),zs=Fm.get("view")==="near",Rh=zs,Ro=fs===9?Dh("view",bi.map(i=>i.id),0):0,xr=!1,Va="auto",Cm,Rm,ks=!1;var Oy=["\u6D41\u7545","\u5747\u8861","\u9AD8\u6E05","\u8D85\u6E05"];function Ei(i,t=1850){let e=lt("toast");e.textContent=i,e.classList.add("visible"),clearTimeout(Cm),Cm=setTimeout(()=>e.classList.remove("visible"),t)}function By(i,t,e){let n=lt(i);n.setAttribute("aria-label",t),n.innerHTML=rn(e)}function Ao(i){let t=Math.round(i*100);lt("percent").textContent=t+"%",lt("loading").querySelector("i").style.width=t+"%",lt("loadingText").textContent=t<76?"\u6B63\u5728\u8F7D\u5165\u5C71\u8C37":t<91?"\u6B63\u5728\u751F\u6210\u5F69\u6797":"\u6B63\u5728\u51C6\u5907\u8D77\u98DE"}function zy(){He("[data-ico]").forEach(n=>n.innerHTML=rn(n.dataset.ico));let i="",t=["N","NE","E","SE","S","SW","W","NW"];for(let n=-90;n<=450;n+=5){let s=(n+360)%360;i+='<span class="'+(s%15===0?"long ":"")+(s%45===0?"c":"")+'" style="left:'+n*3+'px">'+(s%45===0?t[s/45]:s%15===0?s:"")+"</span>"}lt("tape").innerHTML=i,lt("seasons").innerHTML=Po.map((n,s)=>'<button data-season="'+s+'" aria-label="'+n+'\u5B63">'+rn(Xf[s])+"<span>"+n+"</span></button>").join(""),lt("weather").innerHTML=Io.map((n,s)=>'<button data-weather="'+s+'" data-hint="'+n+'" aria-label="'+n+'">'+rn(Yf[s])+"</button>").join(""),lt("places").innerHTML=Ve.map((n,s)=>'<button data-place="'+s+'" aria-label="'+n.name+'" aria-keyshortcuts="'+(s+1)%10+'"><img width="480" height="290" decoding="async" loading="lazy" alt=""><span>'+n.name+"</span><b>"+rn("check")+"</b></button>").join(""),lt("stationList").innerHTML=bi.map(({label:n,id:s},r)=>'<button type="button" data-station="'+s+'" aria-pressed="false"><i style="--u:'+r%2*100+"%;--v:"+Math.floor(r/2)*100/(Math.ceil(bi.length/2)-1)+'%"></i><span>'+n+"</span><b>"+rn("check")+"</b></button>").join(""),He("[data-station]").forEach((n,s)=>n.onclick=()=>Gi(9,s===1,s)),lt("stationList").insertAdjacentHTML("beforeend",'<div class="departures"><span>\u5E7F\u573A\u8D77\u98DE</span><button type="button" data-route="hall">'+rn("play")+'\u7A7F\u884C\u4E00\u5C42</button><button type="button" data-route="ramp">'+rn("play")+"\u6CBF\u5761\u4E0A\u697C</button></div>"),He("[data-route]").forEach(n=>n.onclick=async()=>{vr||Do||!ot||await Gi(9,!1,0)&&(ot.auto(n.dataset.route==="ramp"),Lo(performance.now(),!0))}),De("stationToggle","click",()=>Wi(lt("stationList").hidden)),window.addEventListener("pointerdown",n=>{lt("stationPicker").contains(n.target)||Wi(!1)}),lt("stationPicker").addEventListener("focusout",n=>{lt("stationPicker").contains(n.relatedTarget)||Wi(!1)});let e=fs===9?bi[Ro].view:zs?_h[fs]:Ve[fs].view;Eh(zs),zm(),Bm(e[3]),Om(fs),En(lt("alt"),Math.round(e[1]).toLocaleString("en-US")),He("button[data-season]").forEach(n=>n.onclick=()=>Ph(+n.dataset.season,Ti)),He("button[data-weather]").forEach(n=>n.onclick=()=>Ph(wi,+n.dataset.weather)),He("button[data-vantage]").forEach(n=>n.onclick=()=>Eh(n.dataset.vantage==="1")),He("button[data-place]").forEach(n=>n.onclick=()=>Gi(+n.dataset.place,Rh)),He("button[data-q]").forEach(n=>n.onclick=()=>qf(n.dataset.q,!0)),He("button[data-panel]").forEach(n=>n.onclick=()=>Vm(n.dataset.panel)),De("conditions","click",()=>ds(!Nm)),lt("spots").onclick=()=>{ds(!1),lt("spots").setAttribute("aria-expanded","true"),Eh(ot?.closeView??zs),lt("gallery").showModal(),lt("gallery").querySelector("[aria-current=true]")?.focus({preventScroll:!0})},lt("help").onclick=()=>Hf("manual"),lt("attribution").onclick=()=>Hf("credits"),He(".dismiss").forEach(n=>n.onclick=()=>n.closest("dialog").close()),He("dialog").forEach(n=>{n.addEventListener("click",s=>{if(s.target!==n)return;let r=n.getBoundingClientRect();(s.clientX<r.left||s.clientX>r.right||s.clientY<r.top||s.clientY>r.bottom)&&n.close()}),n.addEventListener("close",()=>{lt("spots").setAttribute("aria-expanded","false"),Sn.focus({preventScroll:!0}),yr=performance.now()})}),De("fly","click",Gm),De("reset","click",()=>Gi(ot?.place??0)),De("hideUI","click",()=>{lt("guide").close(),Mr(!1)}),De("showUI","click",()=>Mr(!0)),Um=bm({by:lt,toast:Ei,stored:Vf,save:Zf}),De("ambience","click",Vy),De("full","click",Wm),De("shoot","click",qm),De("retry","click",()=>location.reload()),De("cruise","input",n=>Kf(+n.target.value,!1)),De("panSpeed","input",n=>Wf(+n.target.value,!0)),Wf(Number(Vf("turnSpeed"))||1,!1)}function Mr(i){Wi(!1),ks=!i,Ha.classList.toggle("hiddenUi",!i),lt("ui").inert=!i,i&&_r?.refresh(),ks&&Ei("\u6309 H \u6216\u8F7B\u89E6\u53F3\u4E0A\u89D2\u6062\u590D\u754C\u9762",1700)}function Wi(i){i&&ds(!1),lt("stationList").hidden!==!i&&(lt("stationToggle").setAttribute("aria-expanded",String(i)),lt("stationList").hidden=!i)}function ky(i){let t=ot.pos,e=ot.place===9&&ke(t.x,t.z)<310,n=lt("stationPicker");if(!e){n.hidden||(Wi(!1),n.hidden=!0),ot.place===9&&En(lt("area"),"\u6C9F\u53E3");return}(i||n.hidden)&&(n.hidden=!1,He("[data-station]").forEach((h,f)=>h.setAttribute("aria-pressed",String(f===ot.station))));let[s,r]=Ce(t.x,t.z),o=t.y-ce,a=r>-17&&r<65&&s>=Qe(r)&&s<=Qe(r)+os(r)&&o<14,c=s>-142&&s<25&&r>219&&r<362||ot.station===8&&r>175&&r<219&&o>80?"\u8F66\u9053\u6C47\u6D41\u53E3":s<-46&&r>15&&r<183&&o<61?"\u4E34\u6EAA\u516C\u8DEF":a?"\u4E8C\u5C42\u5761\u9053":o>75||r>=285||s<-95||s>70?"\u6C9F\u53E3":r>169||r>129&&o>25?"\u53D1\u8F66\u73AF\u9053":r>149&&o<6?"\u4E00\u5C42\u4E58\u8F66\u53E3":r>129&&o>6?"\u4E8C\u5C42\u4E58\u8F66\u533A":r>36?o>5.91?"\u4E8C\u5C42\u5E73\u53F0":"\u4E00\u5C42\u5019\u8F66\u5385":r>10?"\u68C0\u7968\u901A\u9053":"\u6C9F\u53E3";En(lt("area"),c)}function Om(i){Am!==i&&(Am=i,Ha.classList.toggle("longTitle",i===9),En(lt("name"),Ve[i].name),En(lt("area"),Ve[i].area),He("[data-place]").forEach(t=>t.setAttribute("aria-current",String(Number(t.dataset.place)===i))))}function Jf(i){let t=innerWidth/innerHeight;if(t>=1)return i;let e=ot?.place===9&&ke(ot.pos.x,ot.pos.z)<111,n=e?Math.min(30,13+(1-t)*29):12;return Math.min(e?96:84,i+n)}function Bm(i){let t=(i%360+360)%360;lt("tape").style.transform="translate3d("+-t*3+"px,0,0)",En(lt("direction"),Math.round(t)%360+"\xB0")}function Lo(i,t=!1){if(ot&&(t||i-Of>32||Of===void 0)){Of=i,Bm(ot.yaw),_r?.update(i,t,ks),En(lt("alt"),Math.round(ot.pos.y).toLocaleString("en-US")),En(lt("speed"),String(Math.round(ot.speed*3.6)));let e=ot.key.has("KeyI")?"\u52A0\u901F":ot.key.has("KeyO")?"\u6162\u98DE":"";lt("pace").textContent!==e&&(lt("pace").hidden=!e,En(lt("pace"),e)),Om(ot.place),ky(t);let n=ot.glide;(t||lt("fly").getAttribute("aria-pressed")==="true"!==n)&&(lt("fly").setAttribute("aria-pressed",String(n)),lt("fly").querySelector("[data-ico]").innerHTML=rn(n?"pause":"play"),En(lt("action"),n?"\u6682\u505C\u98DE\u884C":ot.route?"\u7EE7\u7EED\u98DE\u884C":"\u81EA\u52A8\u98DE\u884C"),lt("fly").dataset.hint=lt("action").textContent+" \xB7 G",Ha.classList.toggle("gliding",n)),!ot.route&&lt("action").textContent==="\u7EE7\u7EED\u98DE\u884C"&&(En(lt("action"),"\u81EA\u52A8\u98DE\u884C"),lt("fly").dataset.hint="\u81EA\u52A8\u98DE\u884C \xB7 G"),ot.atEdge&&!ot.warned&&Ei("\u5DF2\u5230\u6F2B\u6E38\u8FB9\u754C\uFF0C\u8BF7\u8F6C\u5411\u5C71\u8C37"),ot.warned=ot.atEdge}}function ds(i){i&&Wi(!1),Nm=i,lt("climate").classList.toggle("open",i),lt("conditions").setAttribute("aria-expanded",String(i))}function zm(){He("button[data-season]").forEach(i=>i.setAttribute("aria-pressed",String(Number(i.dataset.season)===wi))),He("button[data-weather]").forEach(i=>i.setAttribute("aria-pressed",String(Number(i.dataset.weather)===Ti))),lt("conditions").innerHTML=rn(Xf[wi])+Po[wi]+"<i></i>"+rn(Yf[Ti])+Io[Ti]}var Pm=i=>Ph((wi+Po.length+i)%Po.length,Ti),Im=i=>Ph(wi,(Ti+Io.length+i)%Io.length);function Ph(i,t){i===wi&&t===Ti||(wi=i,Ti=t,zm(),bt?.setClimate(i,t,Ih||bt?.software),bt&&(bt.reflectFrame=-10),Ei(Po[i]+"\u5B63  \xB7  "+Io[t],1150))}function km(){return lt("guide").open||lt("gallery").open}function Hf(i){ds(!1),Vm(i),lt("guide").open||lt("guide").showModal()}function Vm(i){i==="settings"&&bt&&Ga(),He("[data-panel]").forEach(t=>t.setAttribute("aria-selected",String(t.dataset.panel===i))),He("[role=tabpanel]").forEach(t=>t.hidden=t.id!==i),lt("guide").scrollTop=0}function Hm(){ot&&(ot.key.clear(),ot.touch.x=ot.touch.up=ot.touch.forward=0,lt("thumb").style.transform="translate(0,0)",ot.glide||ot.vel.set(0,0,0))}function Eh(i){Rh=i,He("[data-vantage]").forEach(t=>t.setAttribute("aria-pressed",String(t.dataset.vantage==="1"===i))),He("[data-place] img").forEach((t,e)=>{let n=e+(i?Ve.length:0);t.dataset.index!==String(n)&&(t.dataset.index=String(n),t.src=globalThis.__previews?.[n]??"assets/view"+n+".webp")})}async function Gi(i,t=!1,e=t?1:0){if(!(vr||i<0||i>=Ve.length)){if(fs=i,zs=t,Ro=i===9?e:0,Wi(!1),ds(!1),lt("gallery").open&&lt("gallery").close(),lt("guide").open&&lt("guide").close(),!ot||Do){Ei("\u5C71\u8C37\u8F7D\u5165\u540E\u524D\u5F80"+Ve[i].name);return}vr=!0,ot.stop(),lt("fade").style.opacity=".83";try{if(Ih||await Fy(265),bt.work&&!await bt.afterFrame())return;ot.goto(i,t,Ro),bt.reflectFrame=-1;let{pos:n,yaw:s,pitch:r,fov:o}=ot.camera();return gh(bt.camera,n,s,r,0,Jf(o)),bt.uniforms.uVelocity.value.copy(ot.vel),bt.work?bt.still=!1:bt.software&&bt.raster.still&&bt.raster.scale(!1),bt.render(.0167),bt.work&&!await bt.afterFrame()?void 0:(_r?.reset(),Lo(performance.now(),!0),await Th(),Sn.focus({preventScroll:!0}),!0)}finally{yr=performance.now(),vr=!1,lt("fade").style.opacity="0"}}}function Gf(){_r&&(ks&&Mr(!0),Wi(!1),ds(!1),_r.toggle(),Sn.focus({preventScroll:!0}))}function Gm(){if(!vr){if(!ot||Do){Ei("\u6B63\u5728\u51C6\u5907\u98DE\u884C");return}ds(!1),Wi(!1),ot.auto(),Lo(performance.now(),!0),Sn.focus({preventScroll:!0})}}async function Vy(){try{let i=await Co.toggle(),t=lt("ambience");t.querySelector("[data-ico]").innerHTML=rn(i?"sound":"mute"),t.querySelector("strong").textContent=i?"\u5F00\u542F":"\u5173\u95ED",t.setAttribute("aria-pressed",String(i))}catch{Ei("\u6D4F\u89C8\u5668\u6682\u65F6\u65E0\u6CD5\u64AD\u653E\u58F0\u97F3")}}async function Wm(){try{document.fullscreenElement?await document.exitFullscreen():document.documentElement.requestFullscreen?await document.documentElement.requestFullscreen():document.documentElement.webkitRequestFullscreen?document.documentElement.webkitRequestFullscreen():Mr(ks)}catch{Mr(ks)}}document.addEventListener("fullscreenchange",()=>{By("full",document.fullscreenElement?"\u9000\u51FA\u5168\u5C4F":"\u8FDB\u5165\u5168\u5C4F",document.fullscreenElement?"exit":"fullscreen")});function qm(){if(!ot||Do){Ei("\u8BF7\u7B49\u5F85\u573A\u666F\u8F7D\u5165");return}xr=!0}function Xm(){xr=!1;let i="\u4E5D\u5BE8\u6C9F-"+Ve[ot.place].name+"-"+Po[wi]+"\u5B63-"+Io[Ti];Sn.toBlob(t=>{if(!t)return Ei("\u672A\u80FD\u4FDD\u5B58\u7167\u7247");let e=document.createElement("a");e.download=i+".jpg";let n=URL.createObjectURL(t);e.href=n,document.body.append(e),e.click(),e.remove(),setTimeout(()=>URL.revokeObjectURL(n),15e3),Ei("\u5DF2\u62CD\u6444 \xB7 "+Ve[ot.place].name)},"image/jpeg",.973),Ih||(lt("flash").style.transition="none",lt("flash").style.opacity=".65",clearTimeout(Rm),Rm=setTimeout(()=>{lt("flash").style.transition="",lt("flash").style.opacity="0"},54))}function Kf(i,t=!0){let e=Math.round(St(i,.4,2)*10)/10;ot&&(ot.speedFactor=e),lt("cruise").value=e,En(lt("multiplier"),e.toFixed(1)+" \xD7"),t&&Ei("\u98DE\u884C\u901F\u5EA6 "+e.toFixed(1)+" \xD7",800)}function Wf(i,t){let e=Math.round(St(i,.3,1.6)*10)/10;lt("panSpeed").value=e,En(lt("turnLabel"),e.toFixed(1)+" \xD7"),ot&&(ot.turnFactor=e),t&&Zf("turnSpeed",String(e))}function qf(i,t=!1){["auto","0","1","2","3"].includes(i)||(i="auto"),Va=i,t&&Zf("quality",i),He("[data-q]").forEach(e=>e.setAttribute("aria-pressed",String(e.dataset.q===i))),bt&&(bt.qualityIndex=Va==="auto"?bt.software?0:innerWidth<820?1:2:Number(i),bt.resize(),Ga())}function Ga(){En(lt("qualityDetail"),(bt.software?"\u8F7B\u91CF\u6E32\u67D3 \xB7 ":"")+(Va==="auto"?"\u81EA\u52A8\u8C03\u8282 \xB7 ":"")+Oy[bt.qualityIndex]+"    "+Sn.width+" \xD7 "+Sn.height)}function Hy(){let i=-1,t=0,e=0;De("stage","pointerdown",o=>{i>=0||!ot||o.button!==0||(ds(!1),Sn.setPointerCapture(o.pointerId),i=o.pointerId,t=o.clientX,e=o.clientY,Sn.focus({preventScroll:!0}))}),De("stage","pointermove",o=>{if(i!==o.pointerId||!ot)return;let a=o.clientX-t,l=o.clientY-e,c=Math.min(1.35,690/innerHeight);(a||l)&&ot.drag(a*.177*c,l*.153*c),t=o.clientX,e=o.clientY});let n=o=>{o.pointerId===i&&(i=-1)};["pointerup","pointercancel","lostpointercapture"].forEach(o=>De("stage",o,n)),De("stage","wheel",o=>{o.preventDefault(),ot&&Kf(ot.speedFactor-Math.sign(o.deltaY)*.1)},{passive:!1});let s=-1;function r(o){if(s!==o.pointerId||!ot)return;let a=lt("pad").getBoundingClientRect(),l=o.clientX-a.left-a.width*.5,c=o.clientY-a.top-a.height*.5,h=a.width*.327,f=Math.max(h,Math.hypot(l,c));ot.touch.x=l/f,ot.touch.forward=-c/f,lt("thumb").style.transform="translate("+l*h/f+"px,"+c*h/f+"px)"}De("pad","pointerdown",o=>{!ot||s>=0||(s=o.pointerId,lt("pad").setPointerCapture(s),ot.takeOver(),r(o))}),De("pad","pointermove",r),De("pad","lostpointercapture",o=>{s===o.pointerId&&(s=-1,ot.touch.x=ot.touch.forward=0,lt("thumb").style.transform="translate(0,0)")});for(let o of["rise","descend"])De(o,"pointerdown",a=>{ot&&(lt(o).setPointerCapture(a.pointerId),ot.takeOver(),ot.touch.up=o==="rise"?1:-1)}),De(o,"lostpointercapture",()=>{ot&&(ot.touch.up=0)})}window.addEventListener("keydown",i=>{if(i.ctrlKey||i.altKey||i.metaKey||i.isComposing)return;if(i.code==="KeyN"){i.preventDefault(),i.repeat||Um?.toggle();return}if(km()){if(i.code==="Escape")return;lt("gallery").open&&!i.repeat&&(/^Digit[0-9]$/.test(i.code)&&Gi((Number(i.code.slice(-1))+9)%10,Rh),i.code==="KeyV"&&Eh(!Rh));return}if(i.code==="Escape"&&!lt("stationList").hidden){Wi(!1),lt("stationToggle").focus({preventScroll:!0});return}if(i.code==="Escape"){ds(!1),ks?Mr(!0):_r?.expanded&&Gf();return}if(i.target.closest("button")&&(i.code==="Enter"||i.code==="Space"&&i.target.matches(":focus-visible")&&!ot?.glide&&!(ot?.speed>.1))||!ot||Do||vr)return;if(Sm.has(i.code)){i.preventDefault(),i.repeat||(i.code!=="KeyI"&&i.code!=="KeyO"&&document.activeElement!==Sn&&Sn.focus({preventScroll:!0}),ot.press(i.code),i.code==="Space"&&Lo(performance.now(),!0));return}if(i.repeat)return;/^Digit[0-9]$/.test(i.code)&&Gi((Number(i.code.slice(-1))+9)%10);let t={KeyB:()=>{if(ot.place===9){let e=(ot.station+1)%bi.length;Gi(9,e===1,e)}},KeyR:()=>Gi(ot.place),KeyV:()=>Gi(ot.place,!ot.closeView),KeyF:Wm,KeyP:qm,KeyG:Gm,KeyH:()=>Mr(ks),KeyM:Gf,Slash:()=>Hf("manual"),Minus:()=>Pm(-1),Equal:()=>Pm(1),BracketLeft:()=>Im(-1),BracketRight:()=>Im(1)}[i.code];t&&(i.preventDefault(),t())});window.addEventListener("keyup",i=>ot?.key.delete(i.code));window.addEventListener("blur",Hm);document.addEventListener("visibilitychange",()=>{Hm(),yr=performance.now(),Co.enabled&&(document.hidden?Co.ctx?.suspend():Co.ctx?.resume().catch(()=>{}))});var Dm;window.addEventListener("resize",()=>{bt&&(clearTimeout(Dm),Dm=setTimeout(()=>{bt.resize(),Ga()},70))});var zf=0,wh=0,kf=-15,Lm=0;function Gy(i){if(!(Va!=="auto"||bt.software||bt.frames<8||bt.clock-kf<5||i>.48)&&(zf++,wh+=i,wh>2.4)){let t=zf/wh;zf=wh=0;let e=bt.qualityIndex;t<21&&e>0&&bt.qualityIndex--,t>53&&e<2&&bt.clock-kf>12&&bt.qualityIndex++,e!==bt.qualityIndex&&(kf=bt.clock,bt.resize(),Ga())}}function Ah(i){Ha.classList.add("failed"),lt("safety").hidden=!1,lt("err").textContent=i}function Ch(i){if(document.hidden||vr||km()){yr=i,requestAnimationFrame(Ch);return}let t=Math.max(0,(i-yr)/1e3),e=ot.key.size>0||ot.glide||ot.speed>.1||Math.abs(ot.offsetX)+Math.abs(ot.offsetY)>.03||ot.touch.x||ot.touch.forward||ot.touch.up;if(!e&&!xr&&t<(bt.software?.049:.032)){requestAnimationFrame(Ch);return}yr=i;let n=Math.min(.14,t),s=Math.ceil(n*60);for(let f=0;f<s;f++)ot.tick(n/s);let{pos:r,yaw:o,pitch:a,roll:l,fov:c}=ot.camera(),h=Jf(c);if(gh(bt.camera,r,o,a,Ih?l*.43:l,h),bt.uniforms.uVelocity.value.copy(ot.vel),bt.software){(e||Math.abs(ot.roll)>.47||Math.abs(ot.yawSpeed)>.45||Math.abs(ot.pitchSpeed)>.45)&&(Lm=i);let f=!!xr||i-Lm>263;bt.work?(bt.still=f,xr&&(bt.shot=!0,xr=!1)):bt.raster.still!==f&&bt.raster.scale(f)}bt.render(n),xr&&Xm(),Lo(i),Gy(t),Co.enabled&&(!Bf||i-Bf>.14*1e3)&&(Co.update(ot,bt),Bf=i),requestAnimationFrame(Ch)}async function Wy(){zy(),Hy(),Ao(.02);let i=new URL(location.href).searchParams.get("render"),t=i==="cpu"||i!=="webgl"&&cm();try{if(t&&typeof OffscreenCanvas<"u"&&typeof Worker<"u")try{bt=new xh(Sn)}catch{bt=new Os(Sn,!0)}else bt=new Os(Sn,t)}catch(o){return console.error(o),Ah("\u8BF7\u5728\u652F\u6301 WebGL 2 \u7684\u6D4F\u89C8\u5668\u4E2D\u6253\u5F00\uFF0C\u5F00\u542F\u786C\u4EF6\u52A0\u901F\u540E\u91CD\u8BD5\u3002")}De("stage","webglcontextlost",o=>{o.preventDefault(),Ah("\u663E\u5361\u8FDE\u63A5\u5DF2\u4E2D\u65AD\u3002\u5173\u95ED\u5176\u4ED6\u5927\u578B\u56FE\u5F62\u7A0B\u5E8F\u540E\u53EF\u91CD\u65B0\u8F7D\u5165\u3002")}),De("stage","webglcontextrestored",()=>location.reload()),qf(Vf("quality")||"auto"),bt.setClimate(wi,Ti,!0);try{await bt.init(Ao)}catch(o){if(!bt.work)throw o;bt.work.terminate(),bt=new Os(Sn,!0),qf(Va),await bt.init(Ao)}bt.work?(bt.onShot=Xm,bt.failure=()=>Ah("\u8F7B\u91CF\u573A\u666F\u6682\u65F6\u4E2D\u65AD\uFF0C\u91CD\u65B0\u8F7D\u5165\u5373\u53EF\u6062\u590D\u3002"),bt.still=!0):bt.software&&bt.raster.scale(!0),Ao(.89),await Th(),ot=new yh(bt.map),ot.goto(fs,zs,Ro),_r=new bh(lt,ot,Gf),Kf(Number(lt("cruise").value),!1),Wf(Number(lt("panSpeed").value),!1),Lo(performance.now(),!0);let{pos:e,yaw:n,pitch:s,fov:r}=ot.camera();gh(bt.camera,e,n,s,0,Jf(r)),Ao(.94),await Th(),bt.setClimate(wi,Ti,!0),bt.render(.0167),bt.work&&await bt.first,Ga(),Ao(1),await Th(),Ha.classList.add("ready"),Do=!1,yr=performance.now(),(fs!==ot.place||zs!==ot.closeView||Ro!==ot.station)&&Gi(fs,zs,Ro),requestAnimationFrame(Ch)}Wy().catch(i=>{console.error(i),Ah("\u573A\u666F\u8D44\u6E90\u672A\u5B8C\u6574\u8F7D\u5165\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u540E\u91CD\u8BD5\u3002\u5EFA\u8BAE\u4F7F\u7528\u65B0\u7248 Chrome\u3001Edge \u6216 Safari\u3002")});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
