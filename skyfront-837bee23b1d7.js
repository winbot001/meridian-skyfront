/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Up=0,Lh=1,Fp=2;var xr=1,Op=2,po=3,Oi=0,an=1,tt=2,vr=0,Ds=1,dt=2,Dh=3,Nh=4,Bp=5;var _r=100,zp=101,kp=102,Vp=103,Gp=104,Hp=200,Wp=201,Xp=202,qp=203,Uh=204,Fh=205,Yp=206,Zp=207,Kp=208,Jp=209,$p=210,jp=211,Qp=212,em=213,tm=214,Gl=0,Hl=1,Wl=2,jr=3,Xl=4,ql=5,Yl=6,Zl=7,Oh=0,nm=1,im=2,Bi=0,Bh=1,zh=2,kh=3,Vh=4,Gh=5,Hh=6,Wh=7,gh="attached",sm="detached",Xh=300,yr=301,mo=302,xc=303,vc=304,Wn=1e3,oi=1001,Qr=1002,tn=1003,_c=1004;var Mr=1005;var Vt=1006,go=1007;var Sn=1008;var _n=1009,qh=1010,Yh=1011,xo=1012,yc=1013,bi=1014,ti=1015,zt=1016,Mc=1017,bc=1018,br=1020,Zh=35902,Kh=35899,Jh=1021,$h=1022,li=1023,ts=1026,ds=1027,Ns=1028,Sc=1029,Us=1030,Tc=1031;var wc=1033,Ia=33776,Pa=33777,La=33778,Da=33779,Ac=35840,Ec=35841,Rc=35842,Cc=35843,Ic=36196,Pc=37492,Lc=37496,Dc=37488,Nc=37489,Na=37490,Uc=37491,Fc=37808,Oc=37809,Bc=37810,zc=37811,kc=37812,Vc=37813,Gc=37814,Hc=37815,Wc=37816,Xc=37817,qc=37818,Yc=37819,Zc=37820,Kc=37821,Jc=36492,$c=36494,jc=36495,Qc=36283,eu=36284,Ua=36285,tu=36286;var lr=2300,cr=2301,kl=2302,xh=2303,vh=2400,_h=2401,yh=2402,rm=2500;var jh=0,Fa=1,vo=2,om=3200;var nu=0,am=1,fs="",ln="srgb",Nn="srgb-linear",jo="linear",Pt="srgb";var Vl=7680;var lm=519,cm=512,um=513,hm=514,Qh=515,dm=516,fm=517,ed=518,td=519,nd=35044,Bn=35048;var id="300 es",ai=2e3,eo=2001;function q0(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Y0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function to(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function pm(){let s=to("canvas");return s.style.display="block",s}var Hf={},no=null;function Qo(...s){let e="THREE."+s.shift();no?no("log",e,...s):console.log(e,...s)}function mm(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function $e(...s){s=mm(s);let e="THREE."+s.shift();if(no)no("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function st(...s){s=mm(s);let e="THREE."+s.shift();if(no)no("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function ar(...s){let e=s.join(" ");e in Hf||(Hf[e]=!0,$e(...s))}function gm(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var xm={[Gl]:Gl,[Wl]:Yl,[Xl]:Xl,[jr]:ql,[Hl]:Hl,[Yl]:Wl,[Zl]:Zl,[ql]:jr},Ii=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Wf=1234567,Zo=Math.PI/180,ur=180/Math.PI;function Si(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(En[s&255]+En[s>>8&255]+En[s>>16&255]+En[s>>24&255]+"-"+En[e&255]+En[e>>8&255]+"-"+En[e>>16&15|64]+En[e>>24&255]+"-"+En[t&63|128]+En[t>>8&255]+"-"+En[t>>16&255]+En[t>>24&255]+En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]).toLowerCase()}function mt(s,e,t){return Math.max(e,Math.min(t,s))}function sd(s,e){return(s%e+e)%e}function Z0(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function K0(s,e,t){return s!==e?(t-s)/(e-s):0}function Ko(s,e,t){return(1-t)*s+t*e}function J0(s,e,t,n){return Ko(s,e,1-Math.exp(-t*n))}function $0(s,e=1){return e-Math.abs(sd(s,e*2)-e)}function j0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Q0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function ex(s,e){return s+Math.floor(Math.random()*(e-s+1))}function tx(s,e){return s+Math.random()*(e-s)}function nx(s){return s*(.5-Math.random())}function ix(s){s!==void 0&&(Wf=s);let e=Wf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function sx(s){return s*Zo}function rx(s){return s*ur}function ox(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function ax(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function rd(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function lx(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(i){case"XYX":s.set(a*u,l*h,l*f,a*c);break;case"YZY":s.set(l*f,a*u,l*h,a*c);break;case"ZXZ":s.set(l*h,l*f,a*u,a*c);break;case"XZX":s.set(a*u,l*p,l*d,a*c);break;case"YXY":s.set(l*d,a*u,l*p,a*c);break;case"ZYZ":s.set(l*p,l*d,a*u,a*c);break;default:$e("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function iu(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function od(s,e){if(e.constructor===Float32Array)return s;let t=iu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function ad(s,e){if(e.constructor===Float32Array)return s;let t=iu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var At={DEG2RAD:Zo,RAD2DEG:ur,generateUUID:Si,clamp:mt,euclideanModulo:sd,mapLinear:Z0,inverseLerp:K0,lerp:Ko,damp:J0,pingpong:$0,smoothstep:j0,smootherstep:Q0,randInt:ex,randFloat:tx,randFloatSpread:nx,seededRandom:ix,degToRad:sx,radToDeg:rx,isPowerOfTwo:ox,ceilPowerOfTwo:ax,floorPowerOfTwo:rd,setQuaternionFromProperEuler:lx,normalize:ad,denormalize:od},be=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$t=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3],f=r[o+0],d=r[o+1],p=r[o+2],_=r[o+3];if(h!==_||l!==f||c!==d||u!==p){let g=l*f+c*d+u*p+h*_;g<0&&(f=-f,d=-d,p=-p,_=-_,g=-g);let m=1-a;if(g<.9995){let v=Math.acos(g),M=Math.sin(v);m=Math.sin(m*v)/M,a=Math.sin(a*v)/M,l=l*m+f*a,c=c*m+d*a,u=u*m+p*a,h=h*m+_*a}else{l=l*m+f*a,c=c*m+d*a,u=u*m+p*a,h=h*m+_*a;let v=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=v,c*=v,u*=v,h*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+u*h+l*d-c*f,e[t+1]=l*p+u*f+c*h-a*d,e[t+2]=c*p+u*d+a*f-l*h,e[t+3]=u*p-a*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),h=a(r/2),f=l(n/2),d=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"YZX":this._x=f*u*h+c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h-f*d*p;break;case"XZY":this._x=f*u*h-c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h+f*d*p;break;default:$e("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-i)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-i)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+i*c-r*l,this._y=i*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Xf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Xf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),u=2*(a*t-r*i),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=i+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Hu.copy(this).projectOnVector(e),this.sub(Hu)}reflect(e){return this.sub(Hu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Hu=new B,Xf=new $t,rt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],p=n[8],_=i[0],g=i[3],m=i[6],v=i[1],M=i[4],x=i[7],b=i[2],S=i[5],y=i[8];return r[0]=o*_+a*v+l*b,r[3]=o*g+a*M+l*S,r[6]=o*m+a*x+l*y,r[1]=c*_+u*v+h*b,r[4]=c*g+u*M+h*S,r[7]=c*m+u*x+h*y,r[2]=f*_+d*v+p*b,r[5]=f*g+d*M+p*S,r[8]=f*m+d*x+p*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*r,d=c*r-o*l,p=t*h+n*f+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=h*_,e[1]=(i*c-u*n)*_,e[2]=(a*n-i*o)*_,e[3]=f*_,e[4]=(u*t-i*l)*_,e[5]=(i*r-a*t)*_,e[6]=d*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return ar("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Wu.makeScale(e,t)),this}rotate(e){return ar("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Wu.makeRotation(-e)),this}translate(e,t){return ar("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Wu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Wu=new rt,qf=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yf=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cx(){let s={enabled:!0,workingColorSpace:Nn,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Pt&&(i.r=es(i.r),i.g=es(i.g),i.b=es(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Pt&&(i.r=$r(i.r),i.g=$r(i.g),i.b=$r(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===fs?jo:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Nn]:{primaries:e,whitePoint:n,transfer:jo,toXYZ:qf,fromXYZ:Yf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:e,whitePoint:n,transfer:Pt,toXYZ:qf,fromXYZ:Yf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),s}var pt=cx();function es(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function $r(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Or,Kl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Or===void 0&&(Or=to("canvas")),Or.width=e.width,Or.height=e.height;let i=Or.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Or}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=to("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=es(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(es(t[n]/255)*255):t[n]=es(t[n]);return{data:t,width:e.width,height:e.height}}else return $e("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ux=0,io=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ux++}),this.uuid=Si(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Xu(i[o].image)):r.push(Xu(i[o]))}else r=Xu(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Xu(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Kl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:($e("Texture: Unable to serialize Texture."),{})}var hx=0,qu=new B,vn=class s extends Ii{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=oi,i=oi,r=Vt,o=Sn,a=li,l=_n,c=s.DEFAULT_ANISOTROPY,u=fs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hx++}),this.uuid=Si(),this.name="",this.source=new io(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(qu).x}get height(){return this.source.getSize(qu).y}get depth(){return this.source.getSize(qu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){$e(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){$e(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Xh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Wn:e.x=e.x-Math.floor(e.x);break;case oi:e.x=e.x<0?0:1;break;case Qr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Wn:e.y=e.y-Math.floor(e.y);break;case oi:e.y=e.y<0?0:1;break;case Qr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=Xh;vn.DEFAULT_ANISOTROPY=1;var Ct=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],p=l[9],_=l[2],g=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+_)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,x=(d+1)/2,b=(m+1)/2,S=(u+f)/4,y=(h+_)/4,T=(p+g)/4;return M>x&&M>b?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=S/n,r=y/n):x>b?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=S/i,r=T/i):b<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(b),n=y/r,i=T/r),this.set(n,i,r,t),this}let v=Math.sqrt((g-p)*(g-p)+(h-_)*(h-_)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(h-_)/v,this.z=(f-u)/v,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this.w=mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this.w=mt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Jl=class extends Ii{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ct(0,0,e,t),this.scissorTest=!1,this.viewport=new Ct(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new vn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Vt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new io(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gt=class extends Jl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ea=class extends vn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=tn,this.minFilter=tn,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Cs=class extends vn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=tn,this.minFilter=tn,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var nt=class s{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,r,o,a,l,c,u,h,f,d,p,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,u,h,f,d,p,_,g)}set(e,t,n,i,r,o,a,l,c,u,h,f,d,p,_,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=p,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Br.setFromMatrixColumn(e,0).length(),r=1/Br.setFromMatrixColumn(e,1).length(),o=1/Br.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,p=a*u,_=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+p*c,t[5]=f-_*c,t[9]=-a*l,t[2]=_-f*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,p=c*u,_=c*h;t[0]=f+_*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-p,t[6]=_+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,p=c*u,_=c*h;t[0]=f-_*a,t[4]=-o*h,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*u,t[9]=_-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,d=o*h,p=a*u,_=a*h;t[0]=l*u,t[4]=p*c-d,t[8]=f*c+_,t[1]=l*h,t[5]=_*c+f,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,p=a*l,_=a*c;t[0]=l*u,t[4]=_-f*h,t[8]=p*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+p,t[10]=f-_*h}else if(e.order==="XZY"){let f=o*l,d=o*c,p=a*l,_=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+_,t[5]=o*u,t[9]=d*h-p,t[2]=p*h-d,t[6]=a*u,t[10]=_*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(dx,e,fx)}lookAt(e,t,n){let i=this.elements;return $n.subVectors(e,t),$n.lengthSq()===0&&($n.z=1),$n.normalize(),bs.crossVectors(n,$n),bs.lengthSq()===0&&(Math.abs(n.z)===1?$n.x+=1e-4:$n.z+=1e-4,$n.normalize(),bs.crossVectors(n,$n)),bs.normalize(),fl.crossVectors($n,bs),i[0]=bs.x,i[4]=fl.x,i[8]=$n.x,i[1]=bs.y,i[5]=fl.y,i[9]=$n.y,i[2]=bs.z,i[6]=fl.z,i[10]=$n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],p=n[2],_=n[6],g=n[10],m=n[14],v=n[3],M=n[7],x=n[11],b=n[15],S=i[0],y=i[4],T=i[8],E=i[12],C=i[1],I=i[5],F=i[9],O=i[13],A=i[2],V=i[6],z=i[10],U=i[14],J=i[3],Z=i[7],Q=i[11],D=i[15];return r[0]=o*S+a*C+l*A+c*J,r[4]=o*y+a*I+l*V+c*Z,r[8]=o*T+a*F+l*z+c*Q,r[12]=o*E+a*O+l*U+c*D,r[1]=u*S+h*C+f*A+d*J,r[5]=u*y+h*I+f*V+d*Z,r[9]=u*T+h*F+f*z+d*Q,r[13]=u*E+h*O+f*U+d*D,r[2]=p*S+_*C+g*A+m*J,r[6]=p*y+_*I+g*V+m*Z,r[10]=p*T+_*F+g*z+m*Q,r[14]=p*E+_*O+g*U+m*D,r[3]=v*S+M*C+x*A+b*J,r[7]=v*y+M*I+x*V+b*Z,r[11]=v*T+M*F+x*z+b*Q,r[15]=v*E+M*O+x*U+b*D,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],p=e[3],_=e[7],g=e[11],m=e[15],v=l*d-c*f,M=a*d-c*h,x=a*f-l*h,b=o*d-c*u,S=o*f-l*u,y=o*h-a*u;return t*(_*v-g*M+m*x)-n*(p*v-g*b+m*S)+i*(p*M-_*b+m*y)-r*(p*x-_*S+g*y)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+i*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],p=e[12],_=e[13],g=e[14],m=e[15],v=t*a-n*o,M=t*l-i*o,x=t*c-r*o,b=n*l-i*a,S=n*c-r*a,y=i*c-r*l,T=u*_-h*p,E=u*g-f*p,C=u*m-d*p,I=h*g-f*_,F=h*m-d*_,O=f*m-d*g,A=v*O-M*F+x*I+b*C-S*E+y*T;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/A;return e[0]=(a*O-l*F+c*I)*V,e[1]=(i*F-n*O-r*I)*V,e[2]=(_*y-g*S+m*b)*V,e[3]=(f*S-h*y-d*b)*V,e[4]=(l*C-o*O-c*E)*V,e[5]=(t*O-i*C+r*E)*V,e[6]=(g*x-p*y-m*M)*V,e[7]=(u*y-f*x+d*M)*V,e[8]=(o*F-a*C+c*T)*V,e[9]=(n*C-t*F-r*T)*V,e[10]=(p*S-_*x+m*v)*V,e[11]=(h*x-u*S-d*v)*V,e[12]=(a*E-o*I-l*T)*V,e[13]=(t*I-n*E+i*T)*V,e[14]=(_*M-p*b-g*v)*V,e[15]=(u*b-h*M+f*v)*V,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,f=r*c,d=r*u,p=r*h,_=o*u,g=o*h,m=a*h,v=l*c,M=l*u,x=l*h,b=n.x,S=n.y,y=n.z;return i[0]=(1-(_+m))*b,i[1]=(d+x)*b,i[2]=(p-M)*b,i[3]=0,i[4]=(d-x)*S,i[5]=(1-(f+m))*S,i[6]=(g+v)*S,i[7]=0,i[8]=(p+M)*y,i[9]=(g-v)*y,i[10]=(1-(f+_))*y,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Br.set(i[0],i[1],i[2]).length(),a=Br.set(i[4],i[5],i[6]).length(),l=Br.set(i[8],i[9],i[10]).length();r<0&&(o=-o),gi.copy(this);let c=1/o,u=1/a,h=1/l;return gi.elements[0]*=c,gi.elements[1]*=c,gi.elements[2]*=c,gi.elements[4]*=u,gi.elements[5]*=u,gi.elements[6]*=u,gi.elements[8]*=h,gi.elements[9]*=h,gi.elements[10]*=h,t.setFromRotationMatrix(gi),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,i,r,o,a=ai,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i),p,_;if(l)p=r/(o-r),_=o*r/(o-r);else if(a===ai)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===eo)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=ai,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i),p,_;if(l)p=1/(o-r),_=o/(o-r);else if(a===ai)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===eo)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Br=new B,gi=new nt,dx=new B(0,0,0),fx=new B(1,1,1),bs=new B,fl=new B,$n=new B,Zf=new nt,Kf=new $t,Un=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],h=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-mt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(mt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-mt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:$e("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Zf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Kf.setFromEuler(this),this.setFromQuaternion(Kf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Un.DEFAULT_ORDER="XYZ";var ta=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},px=0,Jf=new B,zr=new $t,Zi=new nt,pl=new B,Bo=new B,mx=new B,gx=new $t,$f=new B(1,0,0),jf=new B(0,1,0),Qf=new B(0,0,1),ep={type:"added"},xx={type:"removed"},kr={type:"childadded",child:null},Yu={type:"childremoved",child:null},ct=class s extends Ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:px++}),this.uuid=Si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new B,t=new Un,n=new $t,i=new B(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new nt},normalMatrix:{value:new rt}}),this.matrix=new nt,this.matrixWorld=new nt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ta,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return zr.setFromAxisAngle(e,t),this.quaternion.multiply(zr),this}rotateOnWorldAxis(e,t){return zr.setFromAxisAngle(e,t),this.quaternion.premultiply(zr),this}rotateX(e){return this.rotateOnAxis($f,e)}rotateY(e){return this.rotateOnAxis(jf,e)}rotateZ(e){return this.rotateOnAxis(Qf,e)}translateOnAxis(e,t){return Jf.copy(e).applyQuaternion(this.quaternion),this.position.add(Jf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($f,e)}translateY(e){return this.translateOnAxis(jf,e)}translateZ(e){return this.translateOnAxis(Qf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Zi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?pl.copy(e):pl.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Bo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zi.lookAt(Bo,pl,this.up):Zi.lookAt(pl,Bo,this.up),this.quaternion.setFromRotationMatrix(Zi),i&&(Zi.extractRotation(i.matrixWorld),zr.setFromRotationMatrix(Zi),this.quaternion.premultiply(zr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(st("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ep),kr.child=e,this.dispatchEvent(kr),kr.child=null):st("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xx),Yu.child=e,this.dispatchEvent(Yu),Yu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Zi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Zi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ep),kr.child=e,this.dispatchEvent(kr),kr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bo,e,mx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bo,gx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ct.DEFAULT_UP=new B(0,1,0);ct.DEFAULT_MATRIX_AUTO_UPDATE=!0;ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ot=class extends ct{constructor(){super(),this.isGroup=!0,this.type="Group"}},vx={type:"move"},so=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,n),m=this._getHandJoint(c,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(vx)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ot;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},vm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ss={h:0,s:0,l:0},ml={h:0,s:0,l:0};function Zu(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var ge=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ln){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,pt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=pt.workingColorSpace){if(e=sd(e,1),t=mt(t,0,1),n=mt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Zu(o,r,e+1/3),this.g=Zu(o,r,e),this.b=Zu(o,r,e-1/3)}return pt.colorSpaceToWorking(this,i),this}setStyle(e,t=ln){function n(r){r!==void 0&&parseFloat(r)<1&&$e("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:$e("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);$e("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ln){let n=vm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):$e("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=es(e.r),this.g=es(e.g),this.b=es(e.b),this}copyLinearToSRGB(e){return this.r=$r(e.r),this.g=$r(e.g),this.b=$r(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ln){return pt.workingToColorSpace(Rn.copy(this),e),Math.round(mt(Rn.r*255,0,255))*65536+Math.round(mt(Rn.g*255,0,255))*256+Math.round(mt(Rn.b*255,0,255))}getHexString(e=ln){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.workingToColorSpace(Rn.copy(this),t);let n=Rn.r,i=Rn.g,r=Rn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=pt.workingColorSpace){return pt.workingToColorSpace(Rn.copy(this),t),e.r=Rn.r,e.g=Rn.g,e.b=Rn.b,e}getStyle(e=ln){pt.workingToColorSpace(Rn.copy(this),e);let t=Rn.r,n=Rn.g,i=Rn.b;return e!==ln?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ss),this.setHSL(Ss.h+e,Ss.s+t,Ss.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ss),e.getHSL(ml);let n=Ko(Ss.h,ml.h,t),i=Ko(Ss.s,ml.s,t),r=Ko(Ss.l,ml.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Rn=new ge;ge.NAMES=vm;var yi=class extends ct{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},xi=new B,Ki=new B,Ku=new B,Ji=new B,Vr=new B,Gr=new B,tp=new B,Ju=new B,$u=new B,ju=new B,Qu=new Ct,eh=new Ct,th=new Ct,Rs=class s{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),xi.subVectors(e,t),i.cross(xi);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){xi.subVectors(i,t),Ki.subVectors(n,t),Ku.subVectors(e,t);let o=xi.dot(xi),a=xi.dot(Ki),l=xi.dot(Ku),c=Ki.dot(Ki),u=Ki.dot(Ku),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,p=(o*u-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Ji)===null?!1:Ji.x>=0&&Ji.y>=0&&Ji.x+Ji.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,Ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ji.x),l.addScaledVector(o,Ji.y),l.addScaledVector(a,Ji.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return Qu.setScalar(0),eh.setScalar(0),th.setScalar(0),Qu.fromBufferAttribute(e,t),eh.fromBufferAttribute(e,n),th.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Qu,r.x),o.addScaledVector(eh,r.y),o.addScaledVector(th,r.z),o}static isFrontFacing(e,t,n,i){return xi.subVectors(n,t),Ki.subVectors(e,t),xi.cross(Ki).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xi.subVectors(this.c,this.b),Ki.subVectors(this.a,this.b),xi.cross(Ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;Vr.subVectors(i,n),Gr.subVectors(r,n),Ju.subVectors(e,n);let l=Vr.dot(Ju),c=Gr.dot(Ju);if(l<=0&&c<=0)return t.copy(n);$u.subVectors(e,i);let u=Vr.dot($u),h=Gr.dot($u);if(u>=0&&h<=u)return t.copy(i);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(Vr,o);ju.subVectors(e,r);let d=Vr.dot(ju),p=Gr.dot(ju);if(p>=0&&d<=p)return t.copy(r);let _=d*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(Gr,a);let g=u*p-d*h;if(g<=0&&h-u>=0&&d-p>=0)return tp.subVectors(r,i),a=(h-u)/(h-u+(d-p)),t.copy(i).addScaledVector(tp,a);let m=1/(g+_+f);return o=_*m,a=f*m,t.copy(n).addScaledVector(Vr,o).addScaledVector(Gr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Fn=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(vi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(vi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=vi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,vi):vi.fromBufferAttribute(r,o),vi.applyMatrix4(e.matrixWorld),this.expandByPoint(vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),gl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),gl.copy(n.boundingBox)),gl.applyMatrix4(e.matrixWorld),this.union(gl)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vi),vi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(zo),xl.subVectors(this.max,zo),Hr.subVectors(e.a,zo),Wr.subVectors(e.b,zo),Xr.subVectors(e.c,zo),Ts.subVectors(Wr,Hr),ws.subVectors(Xr,Wr),nr.subVectors(Hr,Xr);let t=[0,-Ts.z,Ts.y,0,-ws.z,ws.y,0,-nr.z,nr.y,Ts.z,0,-Ts.x,ws.z,0,-ws.x,nr.z,0,-nr.x,-Ts.y,Ts.x,0,-ws.y,ws.x,0,-nr.y,nr.x,0];return!nh(t,Hr,Wr,Xr,xl)||(t=[1,0,0,0,1,0,0,0,1],!nh(t,Hr,Wr,Xr,xl))?!1:(vl.crossVectors(Ts,ws),t=[vl.x,vl.y,vl.z],nh(t,Hr,Wr,Xr,xl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},$i=[new B,new B,new B,new B,new B,new B,new B,new B],vi=new B,gl=new Fn,Hr=new B,Wr=new B,Xr=new B,Ts=new B,ws=new B,nr=new B,zo=new B,xl=new B,vl=new B,ir=new B;function nh(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){ir.fromArray(s,r);let a=i.x*Math.abs(ir.x)+i.y*Math.abs(ir.y)+i.z*Math.abs(ir.z),l=e.dot(ir),c=t.dot(ir),u=n.dot(ir);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var rn=new B,_l=new be,_x=0,Dt=class extends Ii{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_x++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=nd,this.updateRanges=[],this.gpuType=ti,this.version=0,this._normalizationScale=e!==void 0?iu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)_l.fromBufferAttribute(this,t),_l.applyMatrix3(e),this.setXY(t,_l.x,_l.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix3(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):od(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ad(e,this.array)}};var na=class extends Dt{constructor(e,t,n){super(new Uint8Array(e),t,n)}};var ia=class extends Dt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var sa=class extends Dt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var it=class extends Dt{constructor(e,t,n){super(new Float32Array(e),t,n)}},yx=new Fn,ko=new B,ih=new B,Cn=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):yx.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ko.subVectors(e,this.center);let t=ko.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ko,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ih.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ko.copy(e.center).add(ih)),this.expandByPoint(ko.copy(e.center).sub(ih))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Mx=0,ri=new nt,sh=new ct,qr=new B,jn=new Fn,Vo=new Fn,xn=new B,yt=class s extends Ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mx++}),this.uuid=Si(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(q0(e)?sa:ia)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new rt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ri.makeRotationFromQuaternion(e),this.applyMatrix4(ri),this}rotateX(e){return ri.makeRotationX(e),this.applyMatrix4(ri),this}rotateY(e){return ri.makeRotationY(e),this.applyMatrix4(ri),this}rotateZ(e){return ri.makeRotationZ(e),this.applyMatrix4(ri),this}translate(e,t,n){return ri.makeTranslation(e,t,n),this.applyMatrix4(ri),this}scale(e,t,n){return ri.makeScale(e,t,n),this.applyMatrix4(ri),this}lookAt(e){return sh.lookAt(e),sh.updateMatrix(),this.applyMatrix4(sh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qr).negate(),this.translate(qr.x,qr.y,qr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new it(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&$e("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];jn.setFromBufferAttribute(r),this.morphTargetsRelative?(xn.addVectors(this.boundingBox.min,jn.min),this.boundingBox.expandByPoint(xn),xn.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint(xn)):(this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&st('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let n=this.boundingSphere.center;if(jn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Vo.setFromBufferAttribute(a),this.morphTargetsRelative?(xn.addVectors(jn.min,Vo.min),jn.expandByPoint(xn),xn.addVectors(jn.max,Vo.max),jn.expandByPoint(xn)):(jn.expandByPoint(Vo.min),jn.expandByPoint(Vo.max))}jn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)xn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(xn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)xn.fromBufferAttribute(a,c),l&&(qr.fromBufferAttribute(e,c),xn.add(qr)),i=Math.max(i,n.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&st('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){st("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Dt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let E=0;E<n.count;E++)a[E]=new B,l[E]=new B;let u=new B,h=new B,f=new B,d=new be,p=new be,_=new be,g=new B,m=new B;function v(E,C,I){c[E]=c[C]=c[I]=1,u.fromBufferAttribute(n,E),h.fromBufferAttribute(n,C),f.fromBufferAttribute(n,I),d.fromBufferAttribute(r,E),p.fromBufferAttribute(r,C),_.fromBufferAttribute(r,I),h.sub(u),f.sub(u),p.sub(d),_.sub(d);let F=1/(p.x*_.y-_.x*p.y);isFinite(F)&&(g.copy(h).multiplyScalar(_.y).addScaledVector(f,-p.y).multiplyScalar(F),m.copy(f).multiplyScalar(p.x).addScaledVector(h,-_.x).multiplyScalar(F),a[E].add(g),a[C].add(g),a[I].add(g),l[E].add(m),l[C].add(m),l[I].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let E=0,C=M.length;E<C;++E){let I=M[E],F=I.start,O=I.count;for(let A=F,V=F+O;A<V;A+=3)v(e.getX(A+0),e.getX(A+1),e.getX(A+2))}let x=new B,b=new B,S=new B,y=new B;function T(E){S.fromBufferAttribute(i,E),y.copy(S);let C=a[E];x.copy(C),x.sub(S.multiplyScalar(S.dot(C))).normalize(),b.crossVectors(y,C);let F=b.dot(l[E])<0?-1:1;o.setXYZW(E,x.x,x.y,x.z,F)}for(let E=0,C=n.count;E<C;++E)c[E]&&T(E);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Dt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new B,r=new B,o=new B,a=new B,l=new B,c=new B,u=new B,h=new B;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),_=e.getX(f+1),g=e.getX(f+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,g),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)xn.fromBufferAttribute(e,t),xn.normalize(),e.setXYZ(t,xn.x,xn.y,xn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,p=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*u;for(let m=0;m<u;m++)f[p++]=c[d++]}return new Dt(f,u,h)}if(this.index===null)return $e("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ns=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=nd,this.updateRanges=[],this.version=0,this.uuid=Si()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=np(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=np(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function np(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Si()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Dn=new B,Pi=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?iu(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.applyMatrix4(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.applyNormalMatrix(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.transformDirection(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Qo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Dt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Qo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):od(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ad(e,this.data.array)}},rh=new B,bx=new B,Sx=new rt,_i=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=rh.subVectors(n,t).cross(bx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(rh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Sx.getNormalMatrix(e),i=this.coplanarPoint(rh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Tx=0,Xn=class extends Ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tx++}),this.uuid=Si(),this.name="",this.type="Material",this.blending=Ds,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Uh,this.blendDst=Fh,this.blendEquation=_r,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ge(0,0,0),this.blendAlpha=0,this.depthFunc=jr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vl,this.stencilZFail=Vl,this.stencilZPass=Vl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){$e(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){$e(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ge().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new _i().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new be().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new be().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ji=new B,oh=new B,yl=new B,Ml=new B,hr=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ji)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ji.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ji.copy(this.origin).addScaledVector(this.direction,t),ji.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){oh.copy(e).add(t).multiplyScalar(.5),yl.copy(t).sub(e).normalize(),Ml.copy(this.origin).sub(oh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(yl),a=Ml.dot(this.direction),l=-Ml.dot(yl),c=Ml.lengthSq(),u=Math.abs(1-o*o),h,f,d,p;if(u>0)if(h=o*l-a,f=o*a-l,p=r*u,h>=0)if(f>=-p)if(f<=p){let _=1/u;h*=_,f*=_,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-p?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=p?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(oh).addScaledVector(yl,f),d}intersectSphere(e,t){if(e.radius<0)return null;ji.subVectors(e.center,this.origin);let n=ji.dot(this.direction),i=ji.dot(ji)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ji)!==null}intersectTriangle(e,t,n,i,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=e.x-o.x,f=e.y-o.y,d=e.z-o.z,p=t.x-o.x,_=t.y-o.y,g=t.z-o.z,m=n.x-o.x,v=n.y-o.y,M=n.z-o.z,x=Math.abs(l),b=Math.abs(c),S=Math.abs(u),y,T,E,C,I,F,O,A,V,z,U,J;if(x>=b&&x>=S?(E=l,F=h,V=p,J=m,l>=0?(y=c,T=u,C=f,I=d,O=_,A=g,z=v,U=M):(y=u,T=c,C=d,I=f,O=g,A=_,z=M,U=v)):b>=S?(E=c,F=f,V=_,J=v,c>=0?(y=u,T=l,C=d,I=h,O=g,A=p,z=M,U=m):(y=l,T=u,C=h,I=d,O=p,A=g,z=m,U=M)):(E=u,F=d,V=g,J=M,u>=0?(y=l,T=c,C=h,I=f,O=p,A=_,z=m,U=v):(y=c,T=l,C=f,I=h,O=_,A=p,z=v,U=m)),E===0)return null;let Z=y/E,Q=T/E,D=1/E,X=C-Z*F,q=I-Q*F,k=O-Z*V,j=A-Q*V,oe=z-Z*J,pe=U-Q*J,de=oe*j-pe*k,fe=X*pe-q*oe,at=k*q-j*X;if(i){if(de<0||fe<0||at<0)return null}else if((de<0||fe<0||at<0)&&(de>0||fe>0||at>0))return null;let Be=de+fe+at;if(Be===0)return null;let We=D*(de*F+fe*V+at*J);return(Be>0?We<0:We>0)?null:this.at(We/Be,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wt=class extends Xn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=Oh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ip=new nt,sr=new hr,bl=new Cn,sp=new B,Sl=new B,Tl=new B,wl=new B,ah=new B,Al=new B,rp=new B,El=new B,ze=class extends ct{constructor(e=new yt,t=new wt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){Al.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(ah.fromBufferAttribute(h,e),o?Al.addScaledVector(ah,u):Al.addScaledVector(ah.sub(t),u))}t.add(Al)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),bl.copy(n.boundingSphere),bl.applyMatrix4(r),sr.copy(e.ray).recast(e.near),!(bl.containsPoint(sr.origin)===!1&&(sr.intersectSphere(bl,sp)===null||sr.origin.distanceToSquared(sp)>(e.far-e.near)**2))&&(ip.copy(r).invert(),sr.copy(e.ray).applyMatrix4(ip),!(n.boundingBox!==null&&sr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,sr)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){let g=f[p],m=o[g.materialIndex],v=Math.max(g.start,d.start),M=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let x=v,b=M;x<b;x+=3){let S=a.getX(x),y=a.getX(x+1),T=a.getX(x+2);i=Rl(this,m,e,n,c,u,h,S,y,T),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let p=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let g=p,m=_;g<m;g+=3){let v=a.getX(g),M=a.getX(g+1),x=a.getX(g+2);i=Rl(this,o,e,n,c,u,h,v,M,x),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){let g=f[p],m=o[g.materialIndex],v=Math.max(g.start,d.start),M=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let x=v,b=M;x<b;x+=3){let S=x,y=x+1,T=x+2;i=Rl(this,m,e,n,c,u,h,S,y,T),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let p=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let g=p,m=_;g<m;g+=3){let v=g,M=g+1,x=g+2;i=Rl(this,o,e,n,c,u,h,v,M,x),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function wx(s,e,t,n,i,r,o,a){let l;if(e.side===an?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===Oi,a),l===null)return null;El.copy(a),El.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(El);return c<t.near||c>t.far?null:{distance:c,point:El.clone(),object:s}}function Rl(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,Sl),s.getVertexPosition(l,Tl),s.getVertexPosition(c,wl);let u=wx(s,e,t,n,Sl,Tl,wl,rp);if(u){let h=new B;Rs.getBarycoord(rp,Sl,Tl,wl,h),i&&(u.uv=Rs.getInterpolatedAttribute(i,a,l,c,h,new be)),r&&(u.uv1=Rs.getInterpolatedAttribute(r,a,l,c,h,new be)),o&&(u.normal=Rs.getInterpolatedAttribute(o,a,l,c,h,new B),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new B,materialIndex:0};Rs.getNormal(Sl,Tl,wl,f.normal),u.face=f,u.barycoord=h}return u}var Go=new Ct,op=new Ct,ap=new Ct,Ax=new Ct,lp=new nt,Cl=new B,lh=new Cn,cp=new nt,ch=new hr,ra=class extends ze{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=gh,this.bindMatrix=new nt,this.bindMatrixInverse=new nt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Fn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Cl),this.boundingBox.expandByPoint(Cl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Cn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Cl),this.boundingSphere.expandByPoint(Cl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lh.copy(this.boundingSphere),lh.applyMatrix4(i),e.ray.intersectsSphere(lh)!==!1&&(cp.copy(i).invert(),ch.copy(e.ray).applyMatrix4(cp),!(this.boundingBox!==null&&ch.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ch)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ct,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===gh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===sm?this.bindMatrixInverse.copy(this.bindMatrix).invert():$e("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;op.fromBufferAttribute(i.attributes.skinIndex,e),ap.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(Go.copy(t),t.set(0,0,0,0)):(Go.set(t.x,t.y,t.z,1),t.set(0,0,0)),Go.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=ap.getComponent(r);if(o!==0){let a=op.getComponent(r);lp.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Ax.copy(Go).applyMatrix4(lp),o)}}return t.isVector4&&(t.w=Go.w),t.applyMatrix4(this.bindMatrixInverse)}},ro=class extends ct{constructor(){super(),this.isBone=!0,this.type="Bone"}},Is=class extends vn{constructor(e=null,t=1,n=1,i,r,o,a,l,c=tn,u=tn,h,f){super(null,o,a,l,c,u,i,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},up=new nt,Ex=new nt,oa=class s{constructor(e=[],t=[]){this.uuid=Si(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){$e("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new nt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new nt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Ex;up.multiplyMatrices(a,t[r]),up.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Is(t,e,e,li,ti);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&($e("Skeleton: No bone found with UUID:",r),o=new ro),this.bones.push(o),this.boneInverses.push(new nt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},on=class extends Dt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Yr=new nt,hp=new nt,Il=[],dp=new Fn,Rx=new nt,Ho=new ze,Wo=new Cn,Nt=class extends ze{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new on(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Rx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Fn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Yr),dp.copy(e.boundingBox).applyMatrix4(Yr),this.boundingBox.union(dp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Cn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Yr),Wo.copy(e.boundingSphere).applyMatrix4(Yr),this.boundingSphere.union(Wo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Ho.geometry=this.geometry,Ho.material=this.material,Ho.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wo.copy(this.boundingSphere),Wo.applyMatrix4(n),e.ray.intersectsSphere(Wo)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Yr),hp.multiplyMatrices(n,Yr),Ho.matrixWorld=hp,Ho.raycast(e,Il);for(let o=0,a=Il.length;o<a;o++){let l=Il[o];l.instanceId=r,l.object=this,t.push(l)}Il.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new on(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Is(new Float32Array(i*this.count),i,this.count,Ns,ti));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},rr=new Cn,Cx=new be(.5,.5),Pl=new B,Li=class{constructor(e=new _i,t=new _i,n=new _i,i=new _i,r=new _i,o=new _i){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ai,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],p=r[8],_=r[9],g=r[10],m=r[11],v=r[12],M=r[13],x=r[14],b=r[15];if(i[0].setComponents(c-o,d-u,m-p,b-v).normalize(),i[1].setComponents(c+o,d+u,m+p,b+v).normalize(),i[2].setComponents(c+a,d+h,m+_,b+M).normalize(),i[3].setComponents(c-a,d-h,m-_,b-M).normalize(),n)i[4].setComponents(l,f,g,x).normalize(),i[5].setComponents(c-l,d-f,m-g,b-x).normalize();else if(i[4].setComponents(c-l,d-f,m-g,b-x).normalize(),t===ai)i[5].setComponents(c+l,d+f,m+g,b+x).normalize();else if(t===eo)i[5].setComponents(l,f,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),rr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),rr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(rr)}intersectsSprite(e){rr.center.set(0,0,0);let t=Cx.distanceTo(e.center);return rr.radius=.7071067811865476+t,rr.applyMatrix4(e.matrixWorld),this.intersectsSphere(rr)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Pl.x=i.normal.x>0?e.max.x:e.min.x,Pl.y=i.normal.y>0?e.max.y:e.min.y,Pl.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Pl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},fp=new nt,$l=class s{constructor(){this.coordinateSystem=ai,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];fp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Li),n[i].setFromProjectionMatrix(fp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Li),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var oo=class extends Xn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},jl=new B,Ql=new B,pp=new nt,Xo=new hr,Ll=new Cn,uh=new B,mp=new B,dr=class extends ct{constructor(e=new yt,t=new oo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)jl.fromBufferAttribute(t,i-1),Ql.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=jl.distanceTo(Ql);e.setAttribute("lineDistance",new it(n,1))}else $e("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ll.copy(n.boundingSphere),Ll.applyMatrix4(i),Ll.radius+=r,e.ray.intersectsSphere(Ll)===!1)return;pp.copy(i).invert(),Xo.copy(e.ray).applyMatrix4(pp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let _=d,g=p-1;_<g;_+=c){let m=u.getX(_),v=u.getX(_+1),M=Dl(this,e,Xo,l,m,v,_);M&&t.push(M)}if(this.isLineLoop){let _=u.getX(p-1),g=u.getX(d),m=Dl(this,e,Xo,l,_,g,p-1);m&&t.push(m)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let _=d,g=p-1;_<g;_+=c){let m=Dl(this,e,Xo,l,_,_+1,_);m&&t.push(m)}if(this.isLineLoop){let _=Dl(this,e,Xo,l,p-1,d,p-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Dl(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(jl.fromBufferAttribute(a,i),Ql.fromBufferAttribute(a,r),t.distanceSqToSegment(jl,Ql,uh,mp)>n)return;uh.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(uh);if(!(c<e.near||c>e.far))return{distance:c,point:mp.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var gp=new B,xp=new B,aa=class extends dr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)gp.fromBufferAttribute(t,i),xp.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+gp.distanceTo(xp);e.setAttribute("lineDistance",new it(n,1))}else $e("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},la=class extends dr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ao=class extends Xn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},vp=new nt,Mh=new hr,Nl=new Cn,Ul=new B,Ps=class extends ct{constructor(e=new yt,t=new ao){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Nl.copy(n.boundingSphere),Nl.applyMatrix4(i),Nl.radius+=r,e.ray.intersectsSphere(Nl)===!1)return;vp.copy(i).invert(),Mh.copy(e.ray).applyMatrix4(vp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=f,_=d;p<_;p++){let g=c.getX(p);Ul.fromBufferAttribute(h,g),_p(Ul,g,l,i,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let p=f,_=d;p<_;p++)Ul.fromBufferAttribute(h,p),_p(Ul,p,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function _p(s,e,t,n,i,r,o){let a=Mh.distanceSqToPoint(s);if(a<t){let l=new B;Mh.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ca=class extends vn{constructor(e=[],t=yr,n,i,r,o,a,l,c,u){super(e,t,n,i,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var is=class extends vn{constructor(e,t,n=bi,i,r,o,a=tn,l=tn,c,u=ts,h=1){if(u!==ts&&u!==ds)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,i,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new io(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ua=class extends is{constructor(e,t=bi,n=yr,i,r,o=tn,a=tn,l,c=ts){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,i,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ha=class extends vn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Mt=class s extends yt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,i,o,2),p("x","z","y",1,-1,e,n,-t,i,o,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new it(c,3)),this.setAttribute("normal",new it(u,3)),this.setAttribute("uv",new it(h,2));function p(_,g,m,v,M,x,b,S,y,T,E){let C=x/y,I=b/T,F=x/2,O=b/2,A=S/2,V=y+1,z=T+1,U=0,J=0,Z=new B;for(let Q=0;Q<z;Q++){let D=Q*I-O;for(let X=0;X<V;X++){let q=X*C-F;Z[_]=q*v,Z[g]=D*M,Z[m]=A,c.push(Z.x,Z.y,Z.z),Z[_]=0,Z[g]=0,Z[m]=S>0?1:-1,u.push(Z.x,Z.y,Z.z),h.push(X/y),h.push(1-Q/T),U+=1}}for(let Q=0;Q<T;Q++)for(let D=0;D<y;D++){let X=f+D+V*Q,q=f+D+V*(Q+1),k=f+(D+1)+V*(Q+1),j=f+(D+1)+V*Q;l.push(X,q,j),l.push(q,k,j),J+=6}a.addGroup(d,J,E),d+=J,f+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var In=class s extends yt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let u=[],h=[],f=[],d=[],p=0,_=[],g=n/2,m=0;v(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new it(h,3)),this.setAttribute("normal",new it(f,3)),this.setAttribute("uv",new it(d,2));function v(){let x=new B,b=new B,S=0,y=(t-e)/n;for(let T=0;T<=r;T++){let E=[],C=T/r,I=C*(t-e)+e;for(let F=0;F<=i;F++){let O=F/i,A=O*l+a,V=Math.sin(A),z=Math.cos(A);b.x=I*V,b.y=-C*n+g,b.z=I*z,h.push(b.x,b.y,b.z),x.set(V,y,z).normalize(),f.push(x.x,x.y,x.z),d.push(O,1-C),E.push(p++)}_.push(E)}for(let T=0;T<i;T++)for(let E=0;E<r;E++){let C=_[E][T],I=_[E+1][T],F=_[E+1][T+1],O=_[E][T+1];(e>0||E!==0)&&(u.push(C,I,O),S+=3),(t>0||E!==r-1)&&(u.push(I,F,O),S+=3)}c.addGroup(m,S,0),m+=S}function M(x){let b=p,S=new be,y=new B,T=0,E=x===!0?e:t,C=x===!0?1:-1;for(let F=1;F<=i;F++)h.push(0,g*C,0),f.push(0,C,0),d.push(.5,.5),p++;let I=p;for(let F=0;F<=i;F++){let A=F/i*l+a,V=Math.cos(A),z=Math.sin(A);y.x=E*z,y.y=g*C,y.z=E*V,h.push(y.x,y.y,y.z),f.push(0,C,0),S.x=V*.5+.5,S.y=z*.5*C+.5,d.push(S.x,S.y),p++}for(let F=0;F<i;F++){let O=b+F,A=I+F;x===!0?u.push(A,A+1,O):u.push(A+1,A,O),T+=3}c.addGroup(m,T,x===!0?1:2),m+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var da=class s extends yt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],o=[];a(i),c(n),u(),this.setAttribute("position",new it(r,3)),this.setAttribute("normal",new it(r.slice(),3)),this.setAttribute("uv",new it(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let M=new B,x=new B,b=new B;for(let S=0;S<t.length;S+=3)d(t[S+0],M),d(t[S+1],x),d(t[S+2],b),l(M,x,b,v)}function l(v,M,x,b){let S=b+1,y=[];for(let T=0;T<=S;T++){y[T]=[];let E=v.clone().lerp(x,T/S),C=M.clone().lerp(x,T/S),I=S-T;for(let F=0;F<=I;F++)F===0&&T===S?y[T][F]=E:y[T][F]=E.clone().lerp(C,F/I)}for(let T=0;T<S;T++)for(let E=0;E<2*(S-T)-1;E++){let C=Math.floor(E/2);E%2===0?(f(y[T][C+1]),f(y[T+1][C]),f(y[T][C])):(f(y[T][C+1]),f(y[T+1][C+1]),f(y[T+1][C]))}}function c(v){let M=new B;for(let x=0;x<r.length;x+=3)M.x=r[x+0],M.y=r[x+1],M.z=r[x+2],M.normalize().multiplyScalar(v),r[x+0]=M.x,r[x+1]=M.y,r[x+2]=M.z}function u(){let v=new B;for(let M=0;M<r.length;M+=3){v.x=r[M+0],v.y=r[M+1],v.z=r[M+2];let x=g(v)/2/Math.PI+.5,b=m(v)/Math.PI+.5;o.push(x,1-b)}p(),h()}function h(){for(let v=0;v<o.length;v+=6){let M=o[v+0],x=o[v+2],b=o[v+4],S=Math.max(M,x,b),y=Math.min(M,x,b);S>.9&&y<.1&&(M<.2&&(o[v+0]+=1),x<.2&&(o[v+2]+=1),b<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,M){let x=v*3;M.x=e[x+0],M.y=e[x+1],M.z=e[x+2]}function p(){let v=new B,M=new B,x=new B,b=new B,S=new be,y=new be,T=new be;for(let E=0,C=0;E<r.length;E+=9,C+=6){v.set(r[E+0],r[E+1],r[E+2]),M.set(r[E+3],r[E+4],r[E+5]),x.set(r[E+6],r[E+7],r[E+8]),S.set(o[C+0],o[C+1]),y.set(o[C+2],o[C+3]),T.set(o[C+4],o[C+5]),b.copy(v).add(M).add(x).divideScalar(3);let I=g(b);_(S,C+0,v,I),_(y,C+2,M,I),_(T,C+4,x,I)}}function _(v,M,x,b){b<0&&v.x===1&&(o[M]=v.x-1),x.x===0&&x.z===0&&(o[M]=b/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.detail)}},fa=class s extends da{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var Qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){$e("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let u=n[i],f=n[i+1]-u,d=(o-u)/f;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new be:new B);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new B,i=[],r=[],o=[],a=new B,l=new nt;for(let d=0;d<=e;d++){let p=d/e;i[d]=this.getTangentAt(p,new B)}r[0]=new B,o[0]=new B;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),h=Math.abs(i[0].y),f=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(mt(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(mt(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],d*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},lo=class extends Qn{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new be){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ec=class extends lo{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ld(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let f=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,d*=u,i(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var yp=new B,Mp=new B,hh=new ld,dh=new ld,fh=new ld,tc=class extends Qn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new B){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%r]:(Mp.subVectors(i[0],i[1]).add(i[0]),c=Mp);let h=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(yp.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=yp),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),d),_=Math.pow(h.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d);_<1e-4&&(_=1),p<1e-4&&(p=_),g<1e-4&&(g=_),hh.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,p,_,g),dh.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,p,_,g),fh.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,p,_,g)}else this.curveType==="catmullrom"&&(hh.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),dh.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),fh.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(hh.calc(l),dh.calc(l),fh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new B().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function bp(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function Ix(s,e){let t=1-s;return t*t*e}function Px(s,e){return 2*(1-s)*s*e}function Lx(s,e){return s*s*e}function Jo(s,e,t,n){return Ix(s,e)+Px(s,t)+Lx(s,n)}function Dx(s,e){let t=1-s;return t*t*t*e}function Nx(s,e){let t=1-s;return 3*t*t*s*e}function Ux(s,e){return 3*(1-s)*s*s*e}function Fx(s,e){return s*s*s*e}function $o(s,e,t,n,i){return Dx(s,e)+Nx(s,t)+Ux(s,n)+Fx(s,i)}var pa=class extends Qn{constructor(e=new be,t=new be,n=new be,i=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new be){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set($o(e,i.x,r.x,o.x,a.x),$o(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},nc=class extends Qn{constructor(e=new B,t=new B,n=new B,i=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new B){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set($o(e,i.x,r.x,o.x,a.x),$o(e,i.y,r.y,o.y,a.y),$o(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ma=class extends Qn{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ic=class extends Qn{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ga=class extends Qn{constructor(e=new be,t=new be,n=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new be){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Jo(e,i.x,r.x,o.x),Jo(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sc=class extends Qn{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Jo(e,i.x,r.x,o.x),Jo(e,i.y,r.y,o.y),Jo(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xa=class extends Qn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],u=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(bp(a,l.x,c.x,u.x,h.x),bp(a,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new be().fromArray(i))}return this}},bh=Object.freeze({__proto__:null,ArcCurve:ec,CatmullRomCurve3:tc,CubicBezierCurve:pa,CubicBezierCurve3:nc,EllipseCurve:lo,LineCurve:ma,LineCurve3:ic,QuadraticBezierCurve:ga,QuadraticBezierCurve3:sc,SplineCurve:xa}),rc=class extends Qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new bh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new bh[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},va=class extends rc{constructor(e){super(),this.type="Path",this.currentPoint=new be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ma(this.currentPoint.clone(),new be(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new ga(this.currentPoint.clone(),new be(e,t),new be(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new pa(this.currentPoint.clone(),new be(e,t),new be(n,i),new be(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new xa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){let c=new lo(e,t,n,i,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},co=class extends va{constructor(e){super(e),this.uuid=Si(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new va().fromJSON(i))}return this}};function Ox(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=_m(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Gx(s,e,r,t)),s.length>80*t){a=s[0],l=s[1];let u=a,h=l;for(let f=t;f<i;f+=t){let d=s[f],p=s[f+1];d<a&&(a=d),p<l&&(l=p),d>u&&(u=d),p>h&&(h=p)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return _a(r,o,t,a,l,c,0),o}function _m(s,e,t,n,i){let r;if(i===Qx(s,e,t,n)>0)for(let o=e;o<t;o+=n)r=Sp(o/n|0,s[o],s[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Sp(o/n|0,s[o],s[o+1],r);return r&&uo(r,r.next)&&(Ma(r),r=r.next),r}function fr(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(uo(t,t.next)||Zt(t.prev,t,t.next)===0)){if(Ma(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function _a(s,e,t,n,i,r,o){if(!s)return;!o&&r&&Yx(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?zx(s,n,i,r):Bx(s)){e.push(l.i,s.i,c.i),Ma(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=kx(fr(s),e),_a(s,e,t,n,i,r,2)):o===2&&Vx(s,e,t,n,i,r):_a(fr(s),e,t,n,i,r,1);break}}}function Bx(s){let e=s.prev,t=s,n=s.next;if(Zt(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(i,r,o),h=Math.min(a,l,c),f=Math.max(i,r,o),d=Math.max(a,l,c),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=f&&p.y>=h&&p.y<=d&&qo(i,a,r,l,o,c,p.x,p.y)&&Zt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function zx(s,e,t,n){let i=s.prev,r=s,o=s.next;if(Zt(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,u=i.y,h=r.y,f=o.y,d=Math.min(a,l,c),p=Math.min(u,h,f),_=Math.max(a,l,c),g=Math.max(u,h,f),m=Sh(d,p,e,t,n),v=Sh(_,g,e,t,n),M=s.prevZ,x=s.nextZ;for(;M&&M.z>=m&&x&&x.z<=v;){if(M.x>=d&&M.x<=_&&M.y>=p&&M.y<=g&&M!==i&&M!==o&&qo(a,u,l,h,c,f,M.x,M.y)&&Zt(M.prev,M,M.next)>=0||(M=M.prevZ,x.x>=d&&x.x<=_&&x.y>=p&&x.y<=g&&x!==i&&x!==o&&qo(a,u,l,h,c,f,x.x,x.y)&&Zt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;M&&M.z>=m;){if(M.x>=d&&M.x<=_&&M.y>=p&&M.y<=g&&M!==i&&M!==o&&qo(a,u,l,h,c,f,M.x,M.y)&&Zt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;x&&x.z<=v;){if(x.x>=d&&x.x<=_&&x.y>=p&&x.y<=g&&x!==i&&x!==o&&qo(a,u,l,h,c,f,x.x,x.y)&&Zt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function kx(s,e){let t=s;do{let n=t.prev,i=t.next.next;!uo(n,i)&&Mm(n,t,t.next,i)&&ya(n,i)&&ya(i,n)&&(e.push(n.i,t.i,i.i),Ma(t),Ma(t.next),t=s=i),t=t.next}while(t!==s);return fr(t)}function Vx(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Jx(o,a)){let l=bm(o,a);o=fr(o,o.next),l=fr(l,l.next),_a(o,e,t,n,i,r,0),_a(l,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Gx(s,e,t,n){let i=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:s.length,c=_m(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Kx(c))}i.sort(Hx);for(let r=0;r<i.length;r++)t=Wx(i[r],t);return t}function Hx(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function Wx(s,e){let t=Xx(s,e);if(!t)return e;let n=bm(t,s);return fr(n,n.next),fr(t,t.next)}function Xx(s,e){let t=e,n=s.x,i=s.y,r=-1/0,o;if(uo(s,t))return t;do{if(uo(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let h=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&ym(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){let h=Math.abs(i-t.y)/(n-t.x);ya(t,s)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&qx(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function qx(s,e){return Zt(s.prev,s,e.prev)<0&&Zt(e.next,s,s.next)<0}function Yx(s,e,t,n){let i=s;do i.z===0&&(i.z=Sh(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Zx(i)}function Zx(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,t*=2}while(e>1);return s}function Sh(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Kx(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function ym(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function qo(s,e,t,n,i,r,o,a){return!(s===o&&e===a)&&ym(s,e,t,n,i,r,o,a)}function Jx(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!$x(s,e)&&(ya(s,e)&&ya(e,s)&&jx(s,e)&&(Zt(s.prev,s,e.prev)||Zt(s,e.prev,e))||uo(s,e)&&Zt(s.prev,s,s.next)>0&&Zt(e.prev,e,e.next)>0)}function Zt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function uo(s,e){return s.x===e.x&&s.y===e.y}function Mm(s,e,t,n){let i=Ol(Zt(s,e,t)),r=Ol(Zt(s,e,n)),o=Ol(Zt(t,n,s)),a=Ol(Zt(t,n,e));return!!(i!==r&&o!==a||i===0&&Fl(s,t,e)||r===0&&Fl(s,n,e)||o===0&&Fl(t,s,n)||a===0&&Fl(t,e,n))}function Fl(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Ol(s){return s>0?1:s<0?-1:0}function $x(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Mm(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function ya(s,e){return Zt(s.prev,s,s.next)<0?Zt(s,e,s.next)>=0&&Zt(s,s.prev,e)>=0:Zt(s,e,s.prev)<0||Zt(s,s.next,e)<0}function jx(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function bm(s,e){let t=Th(s.i,s.x,s.y),n=Th(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Sp(s,e,t,n){let i=Th(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ma(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Th(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Qx(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var wh=class{static triangulate(e,t,n=2){return Ox(e,t,n)}},or=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];Tp(e),wp(n,e);let o=e.length;t.forEach(Tp);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,wp(n,t[l]);let a=wh.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Tp(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function wp(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var ba=class s extends yt{constructor(e=new co([new be(.5,.5),new be(-.5,.5),new be(-.5,-.5),new be(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new it(i,3)),this.setAttribute("uv",new it(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:ev,M,x=!1,b,S,y,T;if(m){M=m.getSpacedPoints(u),x=!0,f=!1;let K=m.isCatmullRomCurve3?m.closed:!1;b=m.computeFrenetFrames(u,K),S=new B,y=new B,T=new B}f||(g=0,d=0,p=0,_=0);let E=a.extractPoints(c),C=E.shape,I=E.holes;if(!or.isClockWise(C)){C=C.reverse();for(let K=0,me=I.length;K<me;K++){let xe=I[K];or.isClockWise(xe)&&(I[K]=xe.reverse())}}function O(K){let xe=10000000000000001e-36,Ee=K[0];for(let Se=1;Se<=K.length;Se++){let ne=Se%K.length,ce=K[ne],N=ce.x-Ee.x,Y=ce.y-Ee.y,G=N*N+Y*Y,P=Math.max(Math.abs(ce.x),Math.abs(ce.y),Math.abs(Ee.x),Math.abs(Ee.y)),Me=xe*P*P;if(G<=Me){K.splice(ne,1),Se--;continue}Ee=ce}}O(C),I.forEach(O);let A=I.length,V=C;for(let K=0;K<A;K++){let me=I[K];C=C.concat(me)}function z(K,me,xe){return me||st("ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(me,xe)}let U=C.length;function J(K,me,xe){let Ee,Se,ne,ce=K.x-me.x,N=K.y-me.y,Y=xe.x-K.x,G=xe.y-K.y,P=ce*ce+N*N,Me=ce*G-N*Y;if(Math.abs(Me)>Number.EPSILON){let ye=Math.sqrt(P),we=Math.sqrt(Y*Y+G*G),he=me.x-N/ye,Xe=me.y+ce/ye,Ne=xe.x-G/we,Ue=xe.y+Y/we,L=((Ne-he)*G-(Ue-Xe)*Y)/(ce*G-N*Y);Ee=he+ce*L-K.x,Se=Xe+N*L-K.y;let w=Ee*Ee+Se*Se;if(w<=2)return new be(Ee,Se);ne=Math.sqrt(w/2)}else{let ye=!1;ce>Number.EPSILON?Y>Number.EPSILON&&(ye=!0):ce<-Number.EPSILON?Y<-Number.EPSILON&&(ye=!0):Math.sign(N)===Math.sign(G)&&(ye=!0),ye?(Ee=-N,Se=ce,ne=Math.sqrt(P)):(Ee=ce,Se=N,ne=Math.sqrt(P/2))}return new be(Ee/ne,Se/ne)}let Z=[];for(let K=0,me=V.length,xe=me-1,Ee=K+1;K<me;K++,xe++,Ee++)xe===me&&(xe=0),Ee===me&&(Ee=0),Z[K]=J(V[K],V[xe],V[Ee]);let Q=[],D,X=Z.concat();for(let K=0,me=A;K<me;K++){let xe=I[K];D=[];for(let Ee=0,Se=xe.length,ne=Se-1,ce=Ee+1;Ee<Se;Ee++,ne++,ce++)ne===Se&&(ne=0),ce===Se&&(ce=0),D[Ee]=J(xe[Ee],xe[ne],xe[ce]);Q.push(D),X=X.concat(D)}let q;if(g===0)q=or.triangulateShape(V,I);else{let K=[],me=[];for(let xe=0;xe<g;xe++){let Ee=xe/g,Se=d*Math.cos(Ee*Math.PI/2),ne=p*Math.sin(Ee*Math.PI/2)+_;for(let ce=0,N=V.length;ce<N;ce++){let Y=z(V[ce],Z[ce],ne);fe(Y.x,Y.y,-Se),Ee===0&&K.push(Y)}for(let ce=0,N=A;ce<N;ce++){let Y=I[ce];D=Q[ce];let G=[];for(let P=0,Me=Y.length;P<Me;P++){let ye=z(Y[P],D[P],ne);fe(ye.x,ye.y,-Se),Ee===0&&G.push(ye)}Ee===0&&me.push(G)}}q=or.triangulateShape(K,me)}let k=q.length,j=p+_;for(let K=0;K<U;K++){let me=f?z(C[K],X[K],j):C[K];x?(y.copy(b.normals[0]).multiplyScalar(me.x),S.copy(b.binormals[0]).multiplyScalar(me.y),T.copy(M[0]).add(y).add(S),fe(T.x,T.y,T.z)):fe(me.x,me.y,0)}for(let K=1;K<=u;K++)for(let me=0;me<U;me++){let xe=f?z(C[me],X[me],j):C[me];x?(y.copy(b.normals[K]).multiplyScalar(xe.x),S.copy(b.binormals[K]).multiplyScalar(xe.y),T.copy(M[K]).add(y).add(S),fe(T.x,T.y,T.z)):fe(xe.x,xe.y,h/u*K)}for(let K=g-1;K>=0;K--){let me=K/g,xe=d*Math.cos(me*Math.PI/2),Ee=p*Math.sin(me*Math.PI/2)+_;for(let Se=0,ne=V.length;Se<ne;Se++){let ce=z(V[Se],Z[Se],Ee);fe(ce.x,ce.y,h+xe)}for(let Se=0,ne=I.length;Se<ne;Se++){let ce=I[Se];D=Q[Se];for(let N=0,Y=ce.length;N<Y;N++){let G=z(ce[N],D[N],Ee);x?fe(G.x,G.y+M[u-1].y,M[u-1].x+xe):fe(G.x,G.y,h+xe)}}}oe(),pe();function oe(){let K=i.length/3;if(f){let me=0,xe=U*me;for(let Ee=0;Ee<k;Ee++){let Se=q[Ee];at(Se[2]+xe,Se[1]+xe,Se[0]+xe)}me=u+g*2,xe=U*me;for(let Ee=0;Ee<k;Ee++){let Se=q[Ee];at(Se[0]+xe,Se[1]+xe,Se[2]+xe)}}else{for(let me=0;me<k;me++){let xe=q[me];at(xe[2],xe[1],xe[0])}for(let me=0;me<k;me++){let xe=q[me];at(xe[0]+U*u,xe[1]+U*u,xe[2]+U*u)}}n.addGroup(K,i.length/3-K,0)}function pe(){let K=i.length/3,me=0;de(V,me),me+=V.length;for(let xe=0,Ee=I.length;xe<Ee;xe++){let Se=I[xe];de(Se,me),me+=Se.length}n.addGroup(K,i.length/3-K,1)}function de(K,me){let xe=K.length;for(;--xe>=0;){let Ee=xe,Se=xe-1;Se<0&&(Se=K.length-1);for(let ne=0,ce=u+g*2;ne<ce;ne++){let N=U*ne,Y=U*(ne+1),G=me+Ee+N,P=me+Se+N,Me=me+Se+Y,ye=me+Ee+Y;Be(G,P,Me,ye)}}}function fe(K,me,xe){l.push(K),l.push(me),l.push(xe)}function at(K,me,xe){We(K),We(me),We(xe);let Ee=i.length/3,Se=v.generateTopUV(n,i,Ee-3,Ee-2,Ee-1);Oe(Se[0]),Oe(Se[1]),Oe(Se[2])}function Be(K,me,xe,Ee){We(K),We(me),We(Ee),We(me),We(xe),We(Ee);let Se=i.length/3,ne=v.generateSideWallUV(n,i,Se-6,Se-3,Se-2,Se-1);Oe(ne[0]),Oe(ne[1]),Oe(ne[3]),Oe(ne[1]),Oe(ne[2]),Oe(ne[3])}function We(K){i.push(l[K*3+0]),i.push(l[K*3+1]),i.push(l[K*3+2])}function Oe(K){r.push(K.x),r.push(K.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return tv(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new bh[i.type]().fromJSON(i)),new s(n,e.options)}},ev={generateTopUV:function(s,e,t,n,i){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],u=e[i*3+1];return[new be(r,o),new be(a,l),new be(c,u)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[i*3],d=e[i*3+1],p=e[i*3+2],_=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new be(o,1-l),new be(c,1-h),new be(f,1-p),new be(_,1-m)]:[new be(a,1-l),new be(u,1-h),new be(d,1-p),new be(g,1-m)]}};function tv(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ei=class s extends da{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var Ht=class s extends yt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,h=e/a,f=t/l,d=[],p=[],_=[],g=[];for(let m=0;m<u;m++){let v=m*f-o;for(let M=0;M<c;M++){let x=M*h-r;p.push(x,-v,0),_.push(0,0,1),g.push(M/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<a;v++){let M=v+c*m,x=v+c*(m+1),b=v+1+c*(m+1),S=v+1+c*m;d.push(M,x,S),d.push(x,b,S)}this.setIndex(d),this.setAttribute("position",new it(p,3)),this.setAttribute("normal",new it(_,3)),this.setAttribute("uv",new it(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Di=class s extends yt{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],u=[],h=e,f=(t-e)/i,d=new B,p=new be;for(let _=0;_<=i;_++){for(let g=0;g<=n;g++){let m=r+g/n*o;d.x=h*Math.cos(m),d.y=h*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,u.push(p.x,p.y)}h+=f}for(let _=0;_<i;_++){let g=_*(n+1);for(let m=0;m<n;m++){let v=m+g,M=v,x=v+n+1,b=v+n+2,S=v+1;a.push(M,x,S),a.push(x,b,S)}}this.setIndex(a),this.setAttribute("position",new it(l,3)),this.setAttribute("normal",new it(c,3)),this.setAttribute("uv",new it(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var ss=class s extends yt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new B,f=new B,d=[],p=[],_=[],g=[];for(let m=0;m<=n;m++){let v=[],M=m/n,x=o+M*a,b=e*Math.cos(x),S=Math.sqrt(e*e-b*b),y=0;m===0&&o===0?y=.5/t:m===n&&l===Math.PI&&(y=-.5/t);for(let T=0;T<=t;T++){let E=T/t,C=i+E*r;h.x=-S*Math.cos(C),h.y=b,h.z=S*Math.sin(C),p.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),g.push(E+y,1-M),v.push(c++)}u.push(v)}for(let m=0;m<n;m++)for(let v=0;v<t;v++){let M=u[m][v+1],x=u[m][v],b=u[m+1][v],S=u[m+1][v+1];(m!==0||o>0)&&d.push(M,x,S),(m!==n-1||l<Math.PI)&&d.push(x,b,S)}this.setIndex(d),this.setAttribute("position",new it(p,3)),this.setAttribute("normal",new it(_,3)),this.setAttribute("uv",new it(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ni=class s extends yt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],u=[],h=[],f=new B,d=new B,p=new B;for(let _=0;_<=n;_++){let g=o+_/n*a;for(let m=0;m<=i;m++){let v=m/i*r;d.x=(e+t*Math.cos(g))*Math.cos(v),d.y=(e+t*Math.cos(g))*Math.sin(v),d.z=t*Math.sin(g),c.push(d.x,d.y,d.z),f.x=e*Math.cos(v),f.y=e*Math.sin(v),p.subVectors(d,f).normalize(),u.push(p.x,p.y,p.z),h.push(m/i),h.push(_/n)}}for(let _=1;_<=n;_++)for(let g=1;g<=i;g++){let m=(i+1)*_+g-1,v=(i+1)*(_-1)+g-1,M=(i+1)*(_-1)+g,x=(i+1)*_+g;l.push(m,v,x),l.push(v,M,x)}this.setIndex(l),this.setAttribute("position",new it(c,3)),this.setAttribute("normal",new it(u,3)),this.setAttribute("uv",new it(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Sr(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(Ap(i))i.isRenderTargetTexture?($e("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Ap(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Pn(s){let e={};for(let t=0;t<s.length;t++){let n=Sr(s[t]);for(let i in n)e[i]=n[i]}return e}function Ap(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function nv(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function cd(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}var Oa={clone:Sr,merge:Pn},iv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ge=class extends Xn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=iv,this.fragmentShader=sv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Sr(e.uniforms),this.uniformsGroups=nv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new ge().setHex(i.value);break;case"v2":this.uniforms[n].value=new be().fromArray(i.value);break;case"v3":this.uniforms[n].value=new B().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Ct().fromArray(i.value);break;case"m3":this.uniforms[n].value=new rt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new nt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},oc=class extends Ge{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Wt=class extends Xn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nu,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},On=class extends Wt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new be(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return mt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ge(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ge(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ge(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ar('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ar('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ac=class extends Xn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=om,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},lc=class extends Xn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Es(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Yo(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function rv(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Ep(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function ov(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var Ui=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},cc=class extends Ui{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vh,endingEnd:vh}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case _h:r=e,a=2*t-n;break;case yh:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case _h:o=e,l=2*n-t;break;case yh:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(i-t),_=p*p,g=_*p,m=-f*g+2*f*_-f*p,v=(1+f)*g+(-1.5-2*f)*_+(-.5+f)*p+1,M=(-1-d)*g+(1.5+d)*_+.5*p,x=d*g-d*_;for(let b=0;b!==a;++b)r[b]=m*o[u+b]+v*o[c+b]+M*o[l+b]+x*o[h+b];return r}},uc=class extends Ui{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(i-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},hc=class extends Ui{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},dc=class extends Ui{interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(n-t)/(i-t),_=1-p;for(let g=0;g!==a;++g)r[g]=o[c+g]*_+o[l+g]*p;return r}let f=a*2,d=e-1;for(let p=0;p!==a;++p){let _=o[c+p],g=o[l+p],m=d*f+p*2,v=h[m],M=h[m+1],x=e*f+p*2,b=u[x],S=u[x+1],y=lv(n,t,v,b,i);r[p]=Sm(y,_,M,S,g)}return r}};function Sm(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function av(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function lv(s,e,t,n,i){let r=(s-e)/(i-e);for(let o=0;o<8;o++){let a=Sm(r,e,t,n,i)-s;if(Math.abs(a)<1e-10)break;let l=av(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var qn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Es(t,this.TimeBufferType),this.values=Es(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Es(e.times,Array),values:Es(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Yo(e.settings)&&(n.settings={inTangents:Es(e.settings.inTangents,Array),outTangents:Es(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new hc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new uc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new cc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new dc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case lr:t=this.InterpolantFactoryMethodDiscrete;break;case cr:t=this.InterpolantFactoryMethodLinear;break;case kl:t=this.InterpolantFactoryMethodSmooth;break;case xh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return $e("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lr;case this.InterpolantFactoryMethodLinear:return cr;case this.InterpolantFactoryMethodSmooth:return kl;case this.InterpolantFactoryMethodBezier:return xh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Yo(this.settings)&&(Rp(this.settings.inTangents,e),Rp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Yo(this.settings)&&(Cp(this.settings.inTangents,e),Cp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(st("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(st("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){st("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){st("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&Y0(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){st("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===kl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(i)l=!0;else{let h=a*n,f=h-n,d=h+n;for(let p=0;p!==n;++p){let _=t[h+p];if(_!==t[f+p]||_!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Yo(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Rp(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function Cp(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}qn.prototype.ValueTypeName="";qn.prototype.TimeBufferType=Float32Array;qn.prototype.ValueBufferType=Float32Array;qn.prototype.DefaultInterpolation=cr;var rs=class extends qn{constructor(e,t,n){super(e,t,n)}};rs.prototype.ValueTypeName="bool";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=lr;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Sa=class extends qn{constructor(e,t,n,i){super(e,t,n,i)}};Sa.prototype.ValueTypeName="color";var os=class extends qn{constructor(e,t,n,i){super(e,t,n,i)}};os.prototype.ValueTypeName="number";var fc=class extends Ui{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let u=c+a;c!==u;c+=4)$t.slerpFlat(r,0,o,c-a,o,c,l);return r}},as=class extends qn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new fc(this.times,this.values,this.getValueSize(),e)}};as.prototype.ValueTypeName="quaternion";as.prototype.InterpolantFactoryMethodSmooth=void 0;var ls=class extends qn{constructor(e,t,n){super(e,t,n)}};ls.prototype.ValueTypeName="string";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=lr;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Ls=class extends qn{constructor(e,t,n,i){super(e,t,n,i)}};Ls.prototype.ValueTypeName="vector";var Ta=class{constructor(e="",t=-1,n=[],i=rm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Si(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(uv(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(qn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=rv(l);l=Ep(l,1,u),c=Ep(c,1,u),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new os(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let h=u[1],f=i[h];f||(i[h]=f=[]),f.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function cv(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return os;case"vector":case"vector2":case"vector3":case"vector4":return Ls;case"color":return Sa;case"quaternion":return as;case"bool":case"boolean":return rs;case"string":return ls}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function uv(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=cv(s.type);if(s.times===void 0){let n=[],i=[];ov(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),Yo(s.settings)&&(t.settings={inTangents:Es(s.settings.inTangents,Float32Array),outTangents:Es(s.settings.outTangents,Float32Array)}),t}var Ci={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(Ip(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!Ip(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Ip(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var pc=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],p=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Tm=new pc,Fi=class{constructor(e){this.manager=e!==void 0?e:Tm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Fi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qi={},Ah=class extends Error{constructor(e,t){super(e),this.response=t}},ho=class extends Fi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ci.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Qi[e]!==void 0){Qi[e].push({onLoad:t,onProgress:n,onError:i});return}Qi[e]=[],Qi[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&$e("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Qi[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,_=0,g=new ReadableStream({start(m){v();function v(){h.read().then(({done:M,value:x})=>{if(M)m.close();else{_+=x.byteLength;let b=new ProgressEvent("progress",{lengthComputable:p,loaded:_,total:d});for(let S=0,y=u.length;S<y;S++){let T=u[S];T.onProgress&&T.onProgress(b)}m.enqueue(x),v()}},M=>{m.error(M)})}}});return new Response(g)}else throw new Ah(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{Ci.add(`file:${e}`,c);let u=Qi[e];delete Qi[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(c)}}).catch(c=>{let u=Qi[e];if(u===void 0)throw this.manager.itemError(e),c;delete Qi[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Zr=new WeakMap,mc=class extends Fi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ci.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=Zr.get(o);h===void 0&&(h=[],Zr.set(o,h)),h.push({onLoad:t,onError:i})}return o}let a=to("img");function l(){u(),t&&t(this);let h=Zr.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}Zr.delete(this),r.manager.itemEnd(e)}function c(h){u(),i&&i(h),Ci.remove(`image:${e}`);let f=Zr.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(h)}Zr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ci.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var wa=class extends Fi{constructor(e){super(e)}load(e,t,n,i){let r=new vn,o=new mc(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},pr=class extends ct{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ge(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},mr=class extends pr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ct.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ph=new nt,Pp=new B,Lp=new B,fo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.mapType=_n,this.map=null,this.mapPass=null,this.matrix=new nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Li,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new Ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Pp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Pp),Lp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Lp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){ph.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ph,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===eo||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(ph)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Bl=new B,zl=new $t,Ri=new B,Aa=class extends ct{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nt,this.projectionMatrix=new nt,this.projectionMatrixInverse=new nt,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Bl,zl,Ri),Ri.x===1&&Ri.y===1&&Ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bl,zl,Ri.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Bl,zl,Ri),Ri.x===1&&Ri.y===1&&Ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bl,zl,Ri.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},As=new B,Dp=new be,Np=new be,en=class extends Aa{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ur*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Zo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ur*2*Math.atan(Math.tan(Zo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){As.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(As.x,As.y).multiplyScalar(-e/As.z),As.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(As.x,As.y).multiplyScalar(-e/As.z)}getViewSize(e,t){return this.getViewBounds(e,Dp,Np),t.subVectors(Np,Dp)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Zo*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Eh=class extends fo{constructor(){super(new en(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ur*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ea=class extends pr{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ct.DEFAULT_UP),this.updateMatrix(),this.target=new ct,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Eh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Rh=class extends fo{constructor(){super(new en(90,1,.5,500)),this.isPointLightShadow=!0}},gr=class extends pr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Rh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},cs=class extends Aa{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ch=class extends fo{constructor(){super(new cs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Mi=class extends pr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ct.DEFAULT_UP),this.updateMatrix(),this.target=new ct,this.shadow=new Ch}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var us=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Yn=class extends yt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var mh=new WeakMap,Ra=class extends Fi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&$e("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&$e("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ci.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{mh.has(o)===!0?(i&&i(mh.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ci.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),mh.set(l,c),Ci.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ci.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Kr=-90,Jr=1,hs=class extends ct{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new en(Kr,Jr,e,t);i.layers=this.layers,this.add(i);let r=new en(Kr,Jr,e,t);r.layers=this.layers,this.add(r);let o=new en(Kr,Jr,e,t);o.layers=this.layers,this.add(o);let a=new en(Kr,Jr,e,t);a.layers=this.layers,this.add(a);let l=new en(Kr,Jr,e,t);l.layers=this.layers,this.add(l);let c=new en(Kr,Jr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ai)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===eo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},gc=class extends en{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var ud="\\[\\]\\.:\\/",hv=new RegExp("["+ud+"]","g"),hd="[^"+ud+"]",dv="[^"+ud.replace("\\.","")+"]",fv=/((?:WC+[\/:])*)/.source.replace("WC",hd),pv=/(WCOD+)?/.source.replace("WCOD",dv),mv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hd),gv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hd),xv=new RegExp("^"+fv+pv+mv+gv+"$"),vv=["material","materials","bones","map"],Ih=class{constructor(e,t,n){let i=n||Ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ft=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(hv,"")}static parseTrackName(e){let t=xv.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);vv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){$e("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){st("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){st("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){st("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){st("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){st("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;st("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ft.Composite=Ih;Ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ft.prototype.GetterByBindingType=[Ft.prototype._getValue_direct,Ft.prototype._getValue_array,Ft.prototype._getValue_arrayElement,Ft.prototype._getValue_toArray];Ft.prototype.SetterByBindingTypeAndVersioning=[[Ft.prototype._setValue_direct,Ft.prototype._setValue_direct_setNeedsUpdate,Ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_array,Ft.prototype._setValue_array_setNeedsUpdate,Ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_arrayElement,Ft.prototype._setValue_arrayElement_setNeedsUpdate,Ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_fromArray,Ft.prototype._setValue_fromArray_setNeedsUpdate,Ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var FS=new Float32Array(1);var Ca=class extends ns{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};var Ph=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};function dd(s,e,t,n){let i=_v(n);switch(t){case Jh:return s*e;case Ns:return s*e/i.components*i.byteLength;case Sc:return s*e/i.components*i.byteLength;case Us:return s*e*2/i.components*i.byteLength;case Tc:return s*e*2/i.components*i.byteLength;case $h:return s*e*3/i.components*i.byteLength;case li:return s*e*4/i.components*i.byteLength;case wc:return s*e*4/i.components*i.byteLength;case Ia:case Pa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case La:case Da:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ec:case Cc:return Math.max(s,16)*Math.max(e,8)/4;case Ac:case Rc:return Math.max(s,8)*Math.max(e,8)/2;case Ic:case Pc:case Dc:case Nc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Lc:case Na:case Uc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Fc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Oc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Bc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case zc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case kc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Vc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Gc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Hc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Wc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Xc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case qc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Yc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Zc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Kc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Jc:case $c:case jc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Qc:case eu:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Ua:case tu:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function _v(s){switch(s){case _n:case qh:return{byteLength:1,components:1};case xo:case Yh:case zt:return{byteLength:2,components:1};case Mc:case bc:return{byteLength:2,components:4};case bi:case yc:case ti:return{byteLength:4,components:1};case Zh:case Kh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?$e("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function qm(){let s=null,e=!1,t=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),t(r,o)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Mv(s){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(s.bindBuffer(c,a),h.length===0)s.bufferSubData(c,0,u);else{h.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<h.length;d++){let p=h[f],_=h[d];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++f,h[f]=_)}h.length=f+1;for(let d=0,p=h.length;d<p;d++){let _=h[d];s.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var bv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sv=`#ifdef USE_ALPHAHASH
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
#endif`,Tv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Av=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ev=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rv=`#ifdef USE_AOMAP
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
#endif`,Cv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Iv=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Pv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Uv=`#ifdef USE_IRIDESCENCE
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
#endif`,Fv=`#ifdef USE_BUMPMAP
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
#endif`,Ov=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Gv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Hv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Wv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Xv=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,qv=`vec3 transformedNormal = objectNormal;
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
#endif`,Yv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Kv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$v="gl_FragColor = linearToOutputTexel( gl_FragColor );",jv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,e1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,t1=`#ifdef USE_ENVMAP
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
#endif`,n1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,i1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,s1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,r1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,o1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,a1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,l1=`#ifdef USE_GRADIENTMAP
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
}`,c1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,u1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,h1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,d1=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,f1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,p1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,m1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,g1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,x1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,v1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,_1=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,y1=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,M1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,b1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,S1=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,T1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,w1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,R1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,C1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,I1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,P1=`#if defined( USE_POINTS_UV )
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
#endif`,L1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,D1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,N1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,U1=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,F1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O1=`#ifdef USE_MORPHTARGETS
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
#endif`,B1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,z1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,k1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,V1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,H1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,W1=`#ifdef USE_NORMALMAP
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
#endif`,X1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,q1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Y1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Z1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,K1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,J1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,$1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,j1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Q1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,e_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,t_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,n_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,i_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,s_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,r_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,o_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,a_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,l_=`#ifdef USE_SKINNING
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
#endif`,c_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,u_=`#ifdef USE_SKINNING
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
#endif`,h_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,d_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,f_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,p_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,m_=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,g_=`#ifdef USE_TRANSMISSION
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
#endif`,x_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,v_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,__=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,y_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,M_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,b_=`uniform sampler2D t2D;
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
}`,S_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T_=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E_=`#include <common>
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
}`,R_=`#if DEPTH_PACKING == 3200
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
}`,C_=`#define DISTANCE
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
}`,I_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,P_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,L_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D_=`uniform float scale;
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
}`,N_=`uniform vec3 diffuse;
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
}`,U_=`#include <common>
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
}`,F_=`uniform vec3 diffuse;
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
}`,O_=`#define LAMBERT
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
}`,B_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,z_=`#define MATCAP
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
}`,k_=`#define MATCAP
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
}`,V_=`#define NORMAL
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
}`,G_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,H_=`#define PHONG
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
}`,W_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,X_=`#define STANDARD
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
}`,q_=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,Y_=`#define TOON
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
}`,Z_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,K_=`uniform float size;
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
}`,J_=`uniform vec3 diffuse;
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
}`,$_=`#include <common>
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
}`,j_=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,Q_=`uniform float rotation;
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
}`,ey=`uniform vec3 diffuse;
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
}`,ft={alphahash_fragment:bv,alphahash_pars_fragment:Sv,alphamap_fragment:Tv,alphamap_pars_fragment:wv,alphatest_fragment:Av,alphatest_pars_fragment:Ev,aomap_fragment:Rv,aomap_pars_fragment:Cv,batching_pars_vertex:Iv,batching_vertex:Pv,begin_vertex:Lv,beginnormal_vertex:Dv,bsdfs:Nv,iridescence_fragment:Uv,bumpmap_pars_fragment:Fv,clipping_planes_fragment:Ov,clipping_planes_pars_fragment:Bv,clipping_planes_pars_vertex:zv,clipping_planes_vertex:kv,color_fragment:Vv,color_pars_fragment:Gv,color_pars_vertex:Hv,color_vertex:Wv,common:Xv,defaultnormal_vertex:qv,displacementmap_pars_vertex:Yv,displacementmap_vertex:Zv,emissivemap_fragment:Kv,emissivemap_pars_fragment:Jv,colorspace_fragment:$v,colorspace_pars_fragment:jv,envmap_fragment:Qv,envmap_common_pars_fragment:e1,envmap_pars_fragment:t1,envmap_pars_vertex:n1,envmap_physical_pars_fragment:f1,envmap_vertex:i1,fog_vertex:s1,fog_pars_vertex:r1,fog_fragment:o1,fog_pars_fragment:a1,gradientmap_pars_fragment:l1,lightmap_pars_fragment:c1,lights_lambert_fragment:u1,lights_lambert_pars_fragment:h1,lights_pars_begin:d1,lights_toon_fragment:p1,lights_toon_pars_fragment:m1,lights_phong_fragment:g1,lights_phong_pars_fragment:x1,lights_physical_fragment:v1,lights_physical_pars_fragment:_1,lights_fragment_begin:y1,lights_fragment_maps:M1,lights_fragment_end:b1,lightprobes_pars_fragment:S1,logdepthbuf_fragment:T1,logdepthbuf_pars_fragment:w1,logdepthbuf_pars_vertex:A1,logdepthbuf_vertex:E1,map_fragment:R1,map_pars_fragment:C1,map_particle_fragment:I1,map_particle_pars_fragment:P1,metalnessmap_fragment:L1,metalnessmap_pars_fragment:D1,morphinstance_vertex:N1,morphcolor_vertex:U1,morphnormal_vertex:F1,morphtarget_pars_vertex:O1,morphtarget_vertex:B1,normal_fragment_begin:z1,normal_fragment_maps:k1,normal_pars_fragment:V1,normal_pars_vertex:G1,normal_vertex:H1,normalmap_pars_fragment:W1,clearcoat_normal_fragment_begin:X1,clearcoat_normal_fragment_maps:q1,clearcoat_pars_fragment:Y1,iridescence_pars_fragment:Z1,opaque_fragment:K1,packing:J1,premultiplied_alpha_fragment:$1,project_vertex:j1,dithering_fragment:Q1,dithering_pars_fragment:e_,roughnessmap_fragment:t_,roughnessmap_pars_fragment:n_,shadowmap_pars_fragment:i_,shadowmap_pars_vertex:s_,shadowmap_vertex:r_,shadowmask_pars_fragment:o_,skinbase_vertex:a_,skinning_pars_vertex:l_,skinning_vertex:c_,skinnormal_vertex:u_,specularmap_fragment:h_,specularmap_pars_fragment:d_,tonemapping_fragment:f_,tonemapping_pars_fragment:p_,transmission_fragment:m_,transmission_pars_fragment:g_,uv_pars_fragment:x_,uv_pars_vertex:v_,uv_vertex:__,worldpos_vertex:y_,background_vert:M_,background_frag:b_,backgroundCube_vert:S_,backgroundCube_frag:T_,cube_vert:w_,cube_frag:A_,depth_vert:E_,depth_frag:R_,distance_vert:C_,distance_frag:I_,equirect_vert:P_,equirect_frag:L_,linedashed_vert:D_,linedashed_frag:N_,meshbasic_vert:U_,meshbasic_frag:F_,meshlambert_vert:O_,meshlambert_frag:B_,meshmatcap_vert:z_,meshmatcap_frag:k_,meshnormal_vert:V_,meshnormal_frag:G_,meshphong_vert:H_,meshphong_frag:W_,meshphysical_vert:X_,meshphysical_frag:q_,meshtoon_vert:Y_,meshtoon_frag:Z_,points_vert:K_,points_frag:J_,shadow_vert:$_,shadow_frag:j_,sprite_vert:Q_,sprite_frag:ey},Ve={common:{diffuse:{value:new ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new ge(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},ki={basic:{uniforms:Pn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:Pn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new ge(0)},envMapIntensity:{value:1}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:Pn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new ge(0)},specular:{value:new ge(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:Pn([Ve.common,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.roughnessmap,Ve.metalnessmap,Ve.fog,Ve.lights,{emissive:{value:new ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:Pn([Ve.common,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.gradientmap,Ve.fog,Ve.lights,{emissive:{value:new ge(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:Pn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:Pn([Ve.points,Ve.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:Pn([Ve.common,Ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:Pn([Ve.common,Ve.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:Pn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:Pn([Ve.sprite,Ve.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distance:{uniforms:Pn([Ve.common,Ve.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distance_vert,fragmentShader:ft.distance_frag},shadow:{uniforms:Pn([Ve.lights,Ve.fog,{color:{value:new ge(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};ki.physical={uniforms:Pn([ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new rt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new ge(0)},specularColor:{value:new ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};var su={r:0,b:0,g:0},ty=new nt,Ym=new rt;Ym.set(-1,0,0,0,1,0,0,0,1);function ny(s,e,t,n,i,r){let o=new ge(0),a=i===!0?0:1,l,c,u=null,h=0,f=null;function d(v){let M=v.isScene===!0?v.background:null;if(M&&M.isTexture){let x=v.backgroundBlurriness>0;M=e.get(M,x)}return M}function p(v){let M=!1,x=d(v);x===null?g(o,a):x&&x.isColor&&(g(x,1),M=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(v,M){let x=d(M);x&&x.isCubeTexture?(c===void 0&&(c=new ze(new Mt(1,1,1),new Ge({name:"BackgroundCubeMaterial",uniforms:Sr(ki.backgroundCube.uniforms),vertexShader:ki.backgroundCube.vertexShader,fragmentShader:ki.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,S,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ty.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ym),c.material.toneMapped=pt.getTransfer(x.colorSpace)!==Pt,(u!==x||h!==x.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=x,h=x.version,f=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ze(new Ht(2,2),new Ge({name:"BackgroundMaterial",uniforms:Sr(ki.background.uniforms),vertexShader:ki.background.vertexShader,fragmentShader:ki.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=pt.getTransfer(x.colorSpace)!==Pt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||h!==x.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=x,h=x.version,f=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function g(v,M){v.getRGB(su,cd(s)),t.buffers.color.setClear(su.r,su.g,su.b,M,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,M=1){o.set(v),a=M,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,g(o,a)},render:p,addToRenderList:_,dispose:m}}function iy(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(I,F,O,A,V){let z=!1,U=h(I,A,O,F);r!==U&&(r=U,c(r.object)),z=d(I,A,O,V),z&&p(I,A,O,V),V!==null&&e.update(V,s.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,x(I,F,O,A),V!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return s.createVertexArray()}function c(I){return s.bindVertexArray(I)}function u(I){return s.deleteVertexArray(I)}function h(I,F,O,A){let V=A.wireframe===!0,z=n[F.id];z===void 0&&(z={},n[F.id]=z);let U=I.isInstancedMesh===!0?I.id:0,J=z[U];J===void 0&&(J={},z[U]=J);let Z=J[O.id];Z===void 0&&(Z={},J[O.id]=Z);let Q=Z[V];return Q===void 0&&(Q=f(l()),Z[V]=Q),Q}function f(I){let F=[],O=[],A=[];for(let V=0;V<t;V++)F[V]=0,O[V]=0,A[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:O,attributeDivisors:A,object:I,attributes:{},index:null}}function d(I,F,O,A){let V=r.attributes,z=F.attributes,U=0,J=O.getAttributes();for(let Z in J)if(J[Z].location>=0){let D=V[Z],X=z[Z];if(X===void 0&&(Z==="instanceMatrix"&&I.instanceMatrix&&(X=I.instanceMatrix),Z==="instanceColor"&&I.instanceColor&&(X=I.instanceColor)),D===void 0||D.attribute!==X||X&&D.data!==X.data)return!0;U++}return r.attributesNum!==U||r.index!==A}function p(I,F,O,A){let V={},z=F.attributes,U=0,J=O.getAttributes();for(let Z in J)if(J[Z].location>=0){let D=z[Z];D===void 0&&(Z==="instanceMatrix"&&I.instanceMatrix&&(D=I.instanceMatrix),Z==="instanceColor"&&I.instanceColor&&(D=I.instanceColor));let X={};X.attribute=D,D&&D.data&&(X.data=D.data),V[Z]=X,U++}r.attributes=V,r.attributesNum=U,r.index=A}function _(){let I=r.newAttributes;for(let F=0,O=I.length;F<O;F++)I[F]=0}function g(I){m(I,0)}function m(I,F){let O=r.newAttributes,A=r.enabledAttributes,V=r.attributeDivisors;O[I]=1,A[I]===0&&(s.enableVertexAttribArray(I),A[I]=1),V[I]!==F&&(s.vertexAttribDivisor(I,F),V[I]=F)}function v(){let I=r.newAttributes,F=r.enabledAttributes;for(let O=0,A=F.length;O<A;O++)F[O]!==I[O]&&(s.disableVertexAttribArray(O),F[O]=0)}function M(I,F,O,A,V,z,U){U===!0?s.vertexAttribIPointer(I,F,O,V,z):s.vertexAttribPointer(I,F,O,A,V,z)}function x(I,F,O,A){_();let V=A.attributes,z=O.getAttributes(),U=F.defaultAttributeValues;for(let J in z){let Z=z[J];if(Z.location>=0){let Q=V[J];if(Q===void 0&&(J==="instanceMatrix"&&I.instanceMatrix&&(Q=I.instanceMatrix),J==="instanceColor"&&I.instanceColor&&(Q=I.instanceColor)),Q!==void 0){let D=Q.normalized,X=Q.itemSize,q=e.get(Q);if(q===void 0)continue;let k=q.buffer,j=q.type,oe=q.bytesPerElement,pe=j===s.INT||j===s.UNSIGNED_INT||Q.gpuType===yc;if(Q.isInterleavedBufferAttribute){let de=Q.data,fe=de.isInterleavedBuffer===!0?de.stride:de.itemSize,at=Q.offset;if(de.isInstancedInterleavedBuffer||de.isInstancedBufferAttribute){for(let Be=0;Be<Z.locationSize;Be++)m(Z.location+Be,de.meshPerAttribute);I.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Be=0;Be<Z.locationSize;Be++)g(Z.location+Be);s.bindBuffer(s.ARRAY_BUFFER,k);for(let Be=0;Be<Z.locationSize;Be++)M(Z.location+Be,X/Z.locationSize,j,D,fe*oe,(at+X/Z.locationSize*Be)*oe,pe)}else{if(Q.isInstancedBufferAttribute){for(let de=0;de<Z.locationSize;de++)m(Z.location+de,Q.meshPerAttribute);I.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let de=0;de<Z.locationSize;de++)g(Z.location+de);s.bindBuffer(s.ARRAY_BUFFER,k);for(let de=0;de<Z.locationSize;de++)M(Z.location+de,X/Z.locationSize,j,D,X*oe,X/Z.locationSize*de*oe,pe)}}else if(U!==void 0){let D=U[J];if(D!==void 0)switch(D.length){case 2:s.vertexAttrib2fv(Z.location,D);break;case 3:s.vertexAttrib3fv(Z.location,D);break;case 4:s.vertexAttrib4fv(Z.location,D);break;default:s.vertexAttrib1fv(Z.location,D)}}}}v()}function b(){E();for(let I in n){let F=n[I];for(let O in F){let A=F[O];for(let V in A){let z=A[V];for(let U in z)u(z[U].object),delete z[U];delete A[V]}}delete n[I]}}function S(I){if(n[I.id]===void 0)return;let F=n[I.id];for(let O in F){let A=F[O];for(let V in A){let z=A[V];for(let U in z)u(z[U].object),delete z[U];delete A[V]}}delete n[I.id]}function y(I){for(let F in n){let O=n[F];for(let A in O){let V=O[A];if(V[I.id]===void 0)continue;let z=V[I.id];for(let U in z)u(z[U].object),delete z[U];delete V[I.id]}}}function T(I){for(let F in n){let O=n[F],A=I.isInstancedMesh===!0?I.id:0,V=O[A];if(V!==void 0){for(let z in V){let U=V[z];for(let J in U)u(U[J].object),delete U[J];delete V[z]}delete O[A],Object.keys(O).length===0&&delete n[F]}}}function E(){C(),o=!0,r!==i&&(r=i,c(r.object))}function C(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:E,resetDefaultState:C,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfObject:T,releaseStatesOfProgram:y,initAttributes:_,enableAttribute:g,disableUnusedAttributes:v}}function sy(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(s.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];t.update(f,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function ry(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(y){return!(y!==li&&n.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let T=y===zt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==_n&&y!==ti&&!T&&n.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&($e("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&$e("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&$e("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),b=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:x,maxSamples:b,samples:S}}function oy(s){let e=this,t=null,n=0,i=!1,r=!1,o=new _i,a=new rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||i;return i=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let p=h.clippingPlanes,_=h.clipIntersection,g=h.clipShadows,m=s.get(h);if(!i||p===null||p.length===0||r&&!g)r?u(null):c();else{let v=r?0:n,M=v*4,x=m.clippingState||null;l.value=x,x=u(p,f,M,d);for(let b=0;b!==M;++b)x[b]=t[b];m.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,p){let _=h!==null?h.length:0,g=null;if(_!==0){if(g=l.value,p!==!0||g===null){let m=d+_*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,x=d;M!==_;++M,x+=4)o.copy(h[M]).applyMatrix4(v,a),o.normal.toArray(g,x),g[x+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}var Fs=class extends Gt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new ca(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Mt(5,5,5),r=new Ge({name:"CubemapFromEquirect",uniforms:Sr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:vr});r.uniforms.tEquirect.value=t;let o=new ze(i,r),a=t.minFilter;return t.minFilter===Sn&&(t.minFilter=Vt),new hs(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},wm=256,ay=3,ly=20,Zm=256,Km=16,cy=3,uy=new B,hy=new ge,yo=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new hs(1,10,null),this._boxMesh=new ze(new Mt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=uy}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(hy));let g=new hs(n,i,u);return g.position.copy(a),g.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Em(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(wm,rd(e))}_fromTexture(e,t){e.mapping===yr||e.mapping===mo?this._setSize(e.image.length===0?wm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Am(e,!1,!1),n=Math.log2(e)-ay;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Am(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===yr||e.mapping===mo?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rm()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Em()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=dy(),this._integrationMaterial=fy());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Km);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-cy)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Zm*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=py());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(r,0,n)}};function Am(s,e,t){return new Fs(s,{minFilter:Sn,generateMipmaps:e,type:zt,colorSpace:Nn,depthBuffer:t})}function ka(s,e,t){return new Ge({name:s,uniforms:e,vertexShader:ft.cube_vert,fragmentShader:t,side:an,blending:vr,depthTest:!1,depthWrite:!1})}function dy(){return ka("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Zm}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function fy(){return ka("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Km}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function py(){return ka("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ly}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Em(){return ka("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Rm(){return ka("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function my(s){let e=new WeakMap,t=new WeakMap,n=null;function i(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===xc||d===vc)if(e.has(f)){let p=e.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let _=new Fs(p.height);return _.fromEquirectangularTexture(s,f),e.set(f,_),f.addEventListener("dispose",c),a(_.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===xc||d===vc,_=d===yr||d===mo;if(p||_){let g=t.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new yo(s)),g=p?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{let v=f.image;return p&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new yo(s)),g=p?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",u),g.texture):null}}}return f}function a(f,d){return d===xc?f.mapping=yr:d===vc&&(f.mapping=mo),f}function l(f){let d=0,p=6;for(let _=0;_<p;_++)f[_]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:h}}function gy(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&ar("WebGLRenderer: "+n+" extension not supported."),i}}}function xy(s,e,t,n){let i={},r=new WeakMap,o=new FinalizationRegistry(p=>delete i[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete i[p.id],o.unregister(p);let _=r.get(p);_&&(e.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,_){return i[_.id]!==void 0||(_.addEventListener("dispose",a),i[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function u(p){let _=p.attributes;for(let g in _)e.update(_[g],s.ARRAY_BUFFER)}function h(p){let _=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let v=_!==null?_.array.length:g.array.length/3-1,M=g.count>=65535?sa:ia,x=new M(Math.ceil(v/3)*6,1),b=x.array;if(_!==null){let y=_.array;m=_.version;for(let T=0,E=0;T<v;T+=3){let C=y[T+0],I=y[T+1],F=y[T+2];b[E++]=C,b[E++]=I,b[E++]=I,b[E++]=F,b[E++]=F,b[E++]=C}}else{m=g.version;for(let y=0,T=0;y<v;y+=3){let E=y+0,C=y+1,I=y+2;b[T++]=E,b[T++]=C,b[T++]=C,b[T++]=I,b[T++]=I,b[T++]=E}}x.version=m;let S=r.get(p);S&&e.remove(S),r.set(p,x)}function f(p){let _=r.get(p);if(_){let g=p.index;g!==null&&_.version<g.version&&h(p)}else h(p);return r.get(p)}function d(){for(let p in i){let _=i[p].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function vy(s,e,t){let n;function i(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,f){s.drawElements(n,f,r,h*o),t.update(f,n,1)}function c(h,f,d){d!==0&&(s.drawElementsInstanced(n,f,r,h*o,d),t.update(f,n,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,d);let _=0;for(let g=0;g<d;g++)_+=f[g];t.update(_,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function _y(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:st("WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function yy(s,e,t){let n=new WeakMap,i=new Ct;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let E=function(){y.dispose(),n.delete(a),a.removeEventListener("dispose",E)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),_===!0&&(M=3);let x=a.attributes.position.count*M,b=1;x>e.maxTextureSize&&(b=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let S=new Float32Array(x*b*4*h),y=new ea(S,x,b,h);y.type=ti,y.needsUpdate=!0;let T=M*4;for(let C=0;C<h;C++){let I=g[C],F=m[C],O=v[C],A=x*b*4*C;for(let V=0;V<I.count;V++){let z=V*T;d===!0&&(i.fromBufferAttribute(I,V),S[A+z+0]=i.x,S[A+z+1]=i.y,S[A+z+2]=i.z,S[A+z+3]=0),p===!0&&(i.fromBufferAttribute(F,V),S[A+z+4]=i.x,S[A+z+5]=i.y,S[A+z+6]=i.z,S[A+z+7]=0),_===!0&&(i.fromBufferAttribute(O,V),S[A+z+8]=i.x,S[A+z+9]=i.y,S[A+z+10]=i.z,S[A+z+11]=O.itemSize===4?i.w:1)}}f={count:h,texture:y,size:new be(x,b)},n.set(a,f),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function My(s,e,t,n,i){let r=new WeakMap;function o(c){let u=i.render.frame,h=c.geometry,f=e.get(c,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var by={[Bh]:"LINEAR_TONE_MAPPING",[zh]:"REINHARD_TONE_MAPPING",[kh]:"CINEON_TONE_MAPPING",[Vh]:"ACES_FILMIC_TONE_MAPPING",[Hh]:"AGX_TONE_MAPPING",[Wh]:"NEUTRAL_TONE_MAPPING",[Gh]:"CUSTOM_TONE_MAPPING"};function Sy(s,e,t,n,i,r){let o=new Gt(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new yt;u.setAttribute("position",new it([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new it([0,2,0,0,2,0],2));let h=new oc({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new ze(u,h),d=new cs(-1,1,1,-1,0,1),p=null,_=null,g=!1,m,v=null,M=[],x=!1;this.setSize=function(b,S){o.setSize(b,S),a!==null&&a.setSize(b,S),l!==null&&l.setSize(b,S);for(let y=0;y<M.length;y++){let T=M[y];T.setSize&&T.setSize(b,S)}},this.setEffects=function(b){M=b,x=M.length>0&&M[0].isRenderPass===!0;let S=o.width,y=o.height;M.length>0&&a===null&&(a=new Gt(S,y,{type:zt,depthBuffer:!1,stencilBuffer:!1}),l=new Gt(S,y,{type:zt,depthBuffer:!1,stencilBuffer:!1}));let T=i===!0&&M.some(E=>E.needsDepthTexture===!0);T!==(o.depthTexture!==null)&&(T===!0&&c===null&&(c=new is(S,y),r===!0&&(c.format=ds,c.type=br)),o.dispose(),o.depthTexture=T?c:null,o.resolveDepthBuffer=T,o.storeMultisampledDepthBuffer=T);for(let E=0;E<M.length;E++){let C=M[E];C.setSize&&C.setSize(S,y),T&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(b,S){if(g||b.toneMapping===Bi&&M.length===0)return!1;if(v=S,S!==null){let y=S.width,T=S.height;(o.width!==y||o.height!==T)&&this.setSize(y,T)}return x===!1&&b.setRenderTarget(o),m=b.toneMapping,b.toneMapping=Bi,!0},this.hasRenderPass=function(){return x},this.end=function(b,S){b.toneMapping=m,g=!0;let y=o,T=a;for(let E=0;E<M.length;E++){let C=M[E];C.enabled!==!1&&(C.render(b,T,y,S),C.needsSwap!==!1&&(y=T,T=T===a?l:a))}if(p!==b.outputColorSpace||_!==b.toneMapping){p=b.outputColorSpace,_=b.toneMapping,h.defines={},pt.getTransfer(p)===Pt&&(h.defines.SRGB_TRANSFER="");let E=by[_];E&&(h.defines[E]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=y.texture,b.setRenderTarget(v),b.render(f,d),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var Jm=new vn,$m=new is(1,1),jm=new ua(1),Qm=new ea,eg=new Cs,tg=new ca,Cm=[],Im=[],Pm=new Float32Array(16),Lm=new Float32Array(9),Dm=new Float32Array(4);function Mo(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Cm[i];if(r===void 0&&(r=new Float32Array(i),Cm[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function cn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function un(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function au(s,e){let t=Im[e];t===void 0&&(t=new Int32Array(e),Im[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Ty(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function wy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;s.uniform2fv(this.addr,e),un(t,e)}}function Ay(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(cn(t,e))return;s.uniform3fv(this.addr,e),un(t,e)}}function Ey(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;s.uniform4fv(this.addr,e),un(t,e)}}function Ry(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),un(t,e)}else{if(cn(t,n))return;Dm.set(n),s.uniformMatrix2fv(this.addr,!1,Dm),un(t,n)}}function Cy(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),un(t,e)}else{if(cn(t,n))return;Lm.set(n),s.uniformMatrix3fv(this.addr,!1,Lm),un(t,n)}}function Iy(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),un(t,e)}else{if(cn(t,n))return;Pm.set(n),s.uniformMatrix4fv(this.addr,!1,Pm),un(t,n)}}function Py(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Ly(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;s.uniform2iv(this.addr,e),un(t,e)}}function Dy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;s.uniform3iv(this.addr,e),un(t,e)}}function Ny(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;s.uniform4iv(this.addr,e),un(t,e)}}function Uy(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Fy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;s.uniform2uiv(this.addr,e),un(t,e)}}function Oy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;s.uniform3uiv(this.addr,e),un(t,e)}}function By(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;s.uniform4uiv(this.addr,e),un(t,e)}}function lu(s){return s.version===0&&(s.compareFunction=td,s.needsUpdate=!0),s}function zy(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=lu($m):r=Jm,t.setTexture2D(e||r,i)}function ky(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||eg,i)}function Vy(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=lu(jm):r=tg,t.setTextureCube(e||r,i)}function Gy(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Qm,i)}function Hy(s){switch(s){case 5126:return Ty;case 35664:return wy;case 35665:return Ay;case 35666:return Ey;case 35674:return Ry;case 35675:return Cy;case 35676:return Iy;case 5124:case 35670:return Py;case 35667:case 35671:return Ly;case 35668:case 35672:return Dy;case 35669:case 35673:return Ny;case 5125:return Uy;case 36294:return Fy;case 36295:return Oy;case 36296:return By;case 35678:case 36198:case 36298:case 36306:case 35682:return zy;case 35679:case 36299:case 36307:return ky;case 35680:case 36300:case 36308:case 36293:return Vy;case 36289:case 36303:case 36311:case 36292:return Gy}}function Wy(s,e){s.uniform1fv(this.addr,e)}function Xy(s,e){let t=Mo(e,this.size,2);s.uniform2fv(this.addr,t)}function qy(s,e){let t=Mo(e,this.size,3);s.uniform3fv(this.addr,t)}function Yy(s,e){let t=Mo(e,this.size,4);s.uniform4fv(this.addr,t)}function Zy(s,e){let t=Mo(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Ky(s,e){let t=Mo(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Jy(s,e){let t=Mo(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function $y(s,e){s.uniform1iv(this.addr,e)}function jy(s,e){s.uniform2iv(this.addr,e)}function Qy(s,e){s.uniform3iv(this.addr,e)}function eM(s,e){s.uniform4iv(this.addr,e)}function tM(s,e){s.uniform1uiv(this.addr,e)}function nM(s,e){s.uniform2uiv(this.addr,e)}function iM(s,e){s.uniform3uiv(this.addr,e)}function sM(s,e){s.uniform4uiv(this.addr,e)}function rM(s,e,t){let n=this.cache,i=e.length,r=au(t,i);cn(n,r)||(s.uniform1iv(this.addr,r),un(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=lu($m):o=Jm;for(let a=0;a!==i;++a)t.setTexture2D(e[a]||o,r[a])}function oM(s,e,t){let n=this.cache,i=e.length,r=au(t,i);cn(n,r)||(s.uniform1iv(this.addr,r),un(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||eg,r[o])}function aM(s,e,t){let n=this.cache,i=e.length,r=au(t,i);cn(n,r)||(s.uniform1iv(this.addr,r),un(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=lu(jm):o=tg;for(let a=0;a!==i;++a)t.setTextureCube(e[a]||o,r[a])}function lM(s,e,t){let n=this.cache,i=e.length,r=au(t,i);cn(n,r)||(s.uniform1iv(this.addr,r),un(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Qm,r[o])}function cM(s){switch(s){case 5126:return Wy;case 35664:return Xy;case 35665:return qy;case 35666:return Yy;case 35674:return Zy;case 35675:return Ky;case 35676:return Jy;case 5124:case 35670:return $y;case 35667:case 35671:return jy;case 35668:case 35672:return Qy;case 35669:case 35673:return eM;case 5125:return tM;case 36294:return nM;case 36295:return iM;case 36296:return sM;case 35678:case 36198:case 36298:case 36306:case 35682:return rM;case 35679:case 36299:case 36307:return oM;case 35680:case 36300:case 36308:case 36293:return aM;case 36289:case 36303:case 36311:case 36292:return lM}}var md=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Hy(t.type)}},gd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=cM(t.type)}},xd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},fd=/(\w+)(\])?(\[|\.)?/g;function Nm(s,e){s.seq.push(e),s.map[e.id]=e}function uM(s,e,t){let n=s.name,i=n.length;for(fd.lastIndex=0;;){let r=fd.exec(n),o=fd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Nm(t,c===void 0?new md(a,s,e):new gd(a,s,e));break}else{let h=t.map[a];h===void 0&&(h=new xd(a),Nm(t,h)),t=h}}}var _o=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);uM(a,l,this)}let i=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function Um(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var hM=37297,dM=0;function fM(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Fm=new rt;function pM(s){pt._getMatrix(Fm,pt.workingColorSpace,s);let e=`mat3( ${Fm.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(s)){case jo:return[e,"LinearTransferOETF"];case Pt:return[e,"sRGBTransferOETF"];default:return $e("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Om(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+fM(s.getShaderSource(e),a)}else return r}function mM(s,e){let t=pM(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var gM={[Bh]:"Linear",[zh]:"Reinhard",[kh]:"Cineon",[Vh]:"ACESFilmic",[Hh]:"AgX",[Wh]:"Neutral",[Gh]:"Custom"};function xM(s,e){let t=gM[e];return t===void 0?($e("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ru=new B;function vM(){pt.getLuminanceCoefficients(ru);let s=ru.x.toFixed(4),e=ru.y.toFixed(4),t=ru.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _M(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(za).join(`
`)}function yM(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function MM(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function za(s){return s!==""}function Bm(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function zm(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var bM=/^[ \t]*#include +<([\w\d./]+)>/gm;function vd(s){return s.replace(bM,SM)}function SM(s,e){let t=ft[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return vd(t)}var TM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function km(s){return s.replace(TM,wM)}function wM(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Vm(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var AM={[xr]:"SHADOWMAP_TYPE_PCF",[po]:"SHADOWMAP_TYPE_VSM"};function EM(s){return AM[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var RM={[mo]:"ENVMAP_MODE_REFRACTION"};function CM(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":RM[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var IM={[Oh]:"ENVMAP_BLENDING_MULTIPLY",[nm]:"ENVMAP_BLENDING_MIX",[im]:"ENVMAP_BLENDING_ADD"};function PM(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":IM[s.combine]||"ENVMAP_BLENDING_NONE"}function LM(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=EM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=CM(t),h=PM(t),f=_M(t),d=yM(r),p=i.createProgram(),_,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(za).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(za).join(`
`),g.length>0&&(g+=`
`)):(_=[Vm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(za).join(`
`),g=[Vm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Bi?"#define TONE_MAPPING":"",t.toneMapping!==Bi?ft.tonemapping_pars_fragment:"",t.toneMapping!==Bi?xM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,mM("linearToOutputTexel",t.outputColorSpace),vM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(za).join(`
`)),o=vd(o),o=Bm(o,t),o=zm(o,t),a=vd(a),a=Bm(a,t),a=zm(a,t),o=km(o),a=km(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",t.glslVersion===id?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===id?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=m+_+o,M=m+g+a,x=Um(i,i.VERTEX_SHADER,v),b=Um(i,i.FRAGMENT_SHADER,M);i.attachShader(p,x),i.attachShader(p,b),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function S(C){if(s.debug.checkShaderErrors){let I=i.getProgramInfoLog(p)||"",F=i.getShaderInfoLog(x)||"",O=i.getShaderInfoLog(b)||"",A=I.trim(),V=F.trim(),z=O.trim(),U=!0,J=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(U=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,x,b);else{let Z=Om(i,x,"vertex"),Q=Om(i,b,"fragment");st("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+A+`
`+Z+`
`+Q)}else A!==""?$e("WebGLProgram: Program Info Log:",A):(V===""||z==="")&&(J=!1);J&&(C.diagnostics={runnable:U,programLog:A,vertexShader:{log:V,prefix:_},fragmentShader:{log:z,prefix:g}})}i.deleteShader(x),i.deleteShader(b),y=new _o(i,p),T=MM(i,p)}let y;this.getUniforms=function(){return y===void 0&&S(this),y};let T;this.getAttributes=function(){return T===void 0&&S(this),T};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(p,hM)),E},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=dM++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=x,this.fragmentShader=b,this}var DM=0,_d=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new yd(e),t.set(e,n)),n}},yd=class{constructor(e){this.id=DM++,this.code=e,this.usedTimes=0}};function NM(s){return s===Us||s===Na||s===Ua}function UM(s,e,t,n,i,r){let o=new ta,a=new _d,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,T,E,C,I,F){let O=C.fog,A=I.geometry,V=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?C.environment:null,z=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,U=e.get(y.envMap||V,z),J=f[y.type],Z=n.precision;y.precision!==null&&(Z=n.getMaxPrecision(y.precision),Z!==y.precision&&$e("WebGLProgram.getParameters:",y.precision,"not supported, using",Z,"instead."));let Q=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,D=Q!==void 0?Q.length:0,X=0;A.morphAttributes.position!==void 0&&(X=1),A.morphAttributes.normal!==void 0&&(X=2),A.morphAttributes.color!==void 0&&(X=3);let q,k,j,oe;if(J){let ke=ki[J];q=ke.vertexShader,k=ke.fragmentShader}else{q=y.vertexShader,k=y.fragmentShader;let ke=a.getVertexShaderStage(y),Lt=a.getFragmentShaderStage(y);a.update(y,ke,Lt),j=ke.id,oe=Lt.id}let pe=s.getRenderTarget(),de=s.state.buffers.depth.getReversed(),fe=I.isInstancedMesh===!0,at=I.isBatchedMesh===!0,Be=!!y.map,We=!!y.matcap,Oe=!!U,K=Oe&&U.isPMREMTexture===!0,me=!!y.aoMap,xe=!!y.lightMap,Ee=!!y.bumpMap&&y.wireframe===!1,Se=!!y.normalMap,ne=!!y.displacementMap,ce=!!y.emissiveMap,N=!!y.metalnessMap,Y=!!y.roughnessMap,G=y.anisotropy>0,P=y.clearcoat>0,Me=y.diffuseRoughness>0,ye=y.dispersion>0,we=y.retroreflectivity>0,he=y.iridescence>0,Xe=y.sheen>0,Ne=y.transmission>0,Ue=G&&!!y.anisotropyMap,L=P&&!!y.clearcoatMap,w=P&&!!y.clearcoatNormalMap,$=P&&!!y.clearcoatRoughnessMap,_e=Me&&!!y.diffuseRoughnessMap,se=he&&!!y.iridescenceMap,Te=he&&!!y.iridescenceThicknessMap,Ce=Xe&&!!y.sheenColorMap,ae=Xe&&!!y.sheenRoughnessMap,le=!!y.specularMap,Pe=!!y.specularColorMap,H=!!y.specularIntensityMap,ue=Ne&&!!y.transmissionMap,re=Ne&&!!y.thicknessMap,Le=!!y.gradientMap,Ae=!!y.alphaMap,Ie=y.alphaTest>0,Ke=!!y.alphaHash,ht=!!y.extensions,Re=Bi;y.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(Re=s.toneMapping);let et=K?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,ut={shaderID:J,shaderType:y.type,shaderName:y.name,vertexShader:q,fragmentShader:k,defines:y.defines,customVertexShaderID:j,customFragmentShaderID:oe,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:Z,batching:at,batchingColor:at&&I._colorsTexture!==null,instancing:fe,instancingColor:fe&&I.instanceColor!==null,instancingMorph:fe&&I.morphTexture!==null,outputColorSpace:pe===null?s.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:pt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Be,matcap:We,envMap:Oe,envMapMode:Oe&&U.mapping,envMapPMREM:K,envMapMaxLod:K?et.length-1:null,envMapSize:K?et[0].width:null,aoMap:me,lightMap:xe,bumpMap:Ee,normalMap:Se,displacementMap:ne,emissiveMap:ce,normalMapObjectSpace:Se&&y.normalMapType===am,normalMapTangentSpace:Se&&y.normalMapType===nu,packedNormalMap:Se&&y.normalMapType===nu&&NM(y.normalMap.format),metalnessMap:N,roughnessMap:Y,anisotropy:G,anisotropyMap:Ue,clearcoat:P,clearcoatMap:L,clearcoatNormalMap:w,clearcoatRoughnessMap:$,diffuseRoughness:Me,diffuseRoughnessMap:_e,dispersion:ye,retroreflection:we,iridescence:he,iridescenceMap:se,iridescenceThicknessMap:Te,sheen:Xe,sheenColorMap:Ce,sheenRoughnessMap:ae,specularMap:le,specularColorMap:Pe,specularIntensityMap:H,transmission:Ne,transmissionMap:ue,thicknessMap:re,gradientMap:Le,opaque:y.transparent===!1&&y.blending===Ds&&y.alphaToCoverage===!1,alphaMap:Ae,alphaTest:Ie,alphaHash:Ke,combine:y.combine,mapUv:Be&&d(y.map.channel),aoMapUv:me&&d(y.aoMap.channel),lightMapUv:xe&&d(y.lightMap.channel),bumpMapUv:Ee&&d(y.bumpMap.channel),normalMapUv:Se&&d(y.normalMap.channel),displacementMapUv:ne&&d(y.displacementMap.channel),emissiveMapUv:ce&&d(y.emissiveMap.channel),metalnessMapUv:N&&d(y.metalnessMap.channel),roughnessMapUv:Y&&d(y.roughnessMap.channel),anisotropyMapUv:Ue&&d(y.anisotropyMap.channel),clearcoatMapUv:L&&d(y.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&d(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_e&&d(y.diffuseRoughnessMap.channel),iridescenceMapUv:se&&d(y.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&d(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&d(y.sheenColorMap.channel),sheenRoughnessMapUv:ae&&d(y.sheenRoughnessMap.channel),specularMapUv:le&&d(y.specularMap.channel),specularColorMapUv:Pe&&d(y.specularColorMap.channel),specularIntensityMapUv:H&&d(y.specularIntensityMap.channel),transmissionMapUv:ue&&d(y.transmissionMap.channel),thicknessMapUv:re&&d(y.thicknessMap.channel),alphaMapUv:Ae&&d(y.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(Se||G),vertexNormals:!!A.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!A.attributes.uv&&(Be||Ae),fog:!!O,useFog:y.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||A.attributes.normal===void 0&&Se===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:de,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:A.attributes.position!==void 0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:D,morphTextureStride:X,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:F.filter(ke=>ke.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&E.length>0,shadowMapType:s.shadowMap.type,toneMapping:Re,decodeVideoTexture:Be&&y.map.isVideoTexture===!0&&pt.getTransfer(y.map.colorSpace)===Pt,decodeVideoTextureEmissive:ce&&y.emissiveMap.isVideoTexture===!0&&pt.getTransfer(y.emissiveMap.colorSpace)===Pt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===tt,flipSided:y.side===an,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ht&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ht&&y.extensions.multiDraw===!0||at)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ut.vertexUv1s=l.has(1),ut.vertexUv2s=l.has(2),ut.vertexUv3s=l.has(3),l.clear(),ut}function _(y){let T=[];if(y.shaderID?T.push(y.shaderID):(T.push(y.customVertexShaderID),T.push(y.customFragmentShaderID)),y.defines!==void 0)for(let E in y.defines)T.push(E),T.push(y.defines[E]);return y.isRawShaderMaterial===!1&&(g(T,y),m(T,y),T.push(s.outputColorSpace)),T.push(y.customProgramCacheKey),T.join()}function g(y,T){y.push(T.precision),y.push(T.outputColorSpace),y.push(T.envMapMode),y.push(T.envMapPMREM),y.push(T.envMapMaxLod),y.push(T.envMapSize),y.push(T.mapUv),y.push(T.alphaMapUv),y.push(T.lightMapUv),y.push(T.aoMapUv),y.push(T.bumpMapUv),y.push(T.normalMapUv),y.push(T.displacementMapUv),y.push(T.emissiveMapUv),y.push(T.metalnessMapUv),y.push(T.roughnessMapUv),y.push(T.anisotropyMapUv),y.push(T.clearcoatMapUv),y.push(T.clearcoatNormalMapUv),y.push(T.clearcoatRoughnessMapUv),y.push(T.diffuseRoughnessMapUv),y.push(T.iridescenceMapUv),y.push(T.iridescenceThicknessMapUv),y.push(T.sheenColorMapUv),y.push(T.sheenRoughnessMapUv),y.push(T.specularMapUv),y.push(T.specularColorMapUv),y.push(T.specularIntensityMapUv),y.push(T.transmissionMapUv),y.push(T.thicknessMapUv),y.push(T.combine),y.push(T.fogExp2),y.push(T.sizeAttenuation),y.push(T.morphTargetsCount),y.push(T.numSunLights),y.push(T.numDirLights),y.push(T.numPointLights),y.push(T.numSpotLights),y.push(T.numSpotLightMaps),y.push(T.numHemiLights),y.push(T.numRectAreaLights),y.push(T.numSunLightShadows),y.push(T.numDirLightShadows),y.push(T.numPointLightShadows),y.push(T.numSpotLightShadows),y.push(T.numSpotLightShadowsWithMaps),y.push(T.numLightProbes),y.push(T.numLightProbeGrids),y.push(T.shadowMapType),y.push(T.toneMapping),y.push(T.numClippingPlanes),y.push(T.numClipIntersection),y.push(T.depthPacking)}function m(y,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function v(y){let T=f[y.type],E;if(T){let C=ki[T];E=Oa.clone(C.uniforms)}else E=y.uniforms;return E}function M(y,T){let E=u.get(T);return E!==void 0?++E.usedTimes:(E=new LM(s,T,y,i),c.push(E),u.set(T,E)),E}function x(y){if(--y.usedTimes===0){let T=c.indexOf(y);c[T]=c[c.length-1],c.pop(),u.delete(y.cacheKey),y.destroy()}}function b(y){a.remove(y)}function S(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:v,acquireProgram:M,releaseProgram:x,releaseShaderCache:b,programs:c,dispose:S}}function FM(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function OM(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Gm(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Hm(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,_,g,m){let v=s[e];return v===void 0?(v={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:_,renderOrder:f.renderOrder,z:g,group:m},s[e]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=p,v.materialVariant=o(f),v.groupOrder=_,v.renderOrder=f.renderOrder,v.z=g,v.group=m),e++,v}function l(f,d,p,_,g,m,v){v.reversedDepth===!0&&(g=-g);let M=a(f,d,p,_,g,m);p.transmission>0?n.push(M):p.transparent===!0?i.push(M):t.push(M)}function c(f,d,p,_,g,m){let v=a(f,d,p,_,g,m);p.transmission>0?n.unshift(v):p.transparent===!0?i.unshift(v):t.unshift(v)}function u(f,d){t.length>1&&t.sort(f||OM),n.length>1&&n.sort(d||Gm),i.length>1&&i.sort(d||Gm)}function h(){for(let f=e,d=s.length;f<d;f++){let p=s[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:h,sort:u}}function BM(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new Hm,s.set(n,[o])):i>=r.length?(o=new Hm,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function zM(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new B,color:new ge};break;case"SpotLight":t={position:new B,direction:new B,color:new ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new ge,groundColor:new ge};break;case"RectAreaLight":t={color:new ge,position:new B,halfWidth:new B,halfHeight:new B};break}return s[e.id]=t,t}}}function kM(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var VM=0;function GM(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function HM(s){let e=new zM,t=kM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new B);let i=new B,r=new nt,o=new nt;function a(c){let u=0,h=0,f=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let d=0,p=0,_=0,g=0,m=0,v=0,M=0,x=0,b=0,S=0,y=0,T=0,E=0,C=0;c.sort(GM);for(let F=0,O=c.length;F<O;F++){let A=c[F],V=A.color,z=A.intensity,U=A.distance,J=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===Us?J=A.shadow.map.texture:J=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)u+=V.r*z,h+=V.g*z,f+=V.b*z;else if(A.isLightProbe){for(let Z=0;Z<9;Z++)n.probe[Z].addScaledVector(A.sh.coefficients[Z],z);C++}else if(A.isSunLight){let Z=e.get(A);if(Z.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let Q=A.shadow,D=t.get(A);D.shadowIntensity=Q.intensity,D.shadowBias=Q.bias,D.shadowNormalBias=Q.normalBias,D.shadowRadius=Q.radius,D.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[p]=D,n.sunShadowMap[p]=J;let X=Q.getViewportCount();for(let q=0;q<X;q++)n.sunShadowMatrix[_+q]=Q.getMatrix(q),n.sunShadowCascade[_+q]=Q._cascadeData[q];_+=X,p++}n.sun[d]=Z,d++}else if(A.isDirectionalLight){let Z=e.get(A);if(Z.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let Q=A.shadow,D=t.get(A);D.shadowIntensity=Q.intensity,D.shadowBias=Q.bias,D.shadowNormalBias=Q.normalBias,D.shadowRadius=Q.radius,D.shadowMapSize=Q.mapSize,n.directionalShadow[g]=D,n.directionalShadowMap[g]=J,n.directionalShadowMatrix[g]=A.shadow.matrix,b++}n.directional[g]=Z,g++}else if(A.isSpotLight){let Z=e.get(A);Z.position.setFromMatrixPosition(A.matrixWorld),Z.color.copy(V).multiplyScalar(z),Z.distance=U,Z.coneCos=Math.cos(A.angle),Z.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),Z.decay=A.decay,n.spot[v]=Z;let Q=A.shadow;if(A.map&&(n.spotLightMap[T]=A.map,T++,Q.updateMatrices(A),A.castShadow&&E++),n.spotLightMatrix[v]=Q.matrix,A.castShadow){let D=t.get(A);D.shadowIntensity=Q.intensity,D.shadowBias=Q.bias,D.shadowNormalBias=Q.normalBias,D.shadowRadius=Q.radius,D.shadowMapSize=Q.mapSize,n.spotShadow[v]=D,n.spotShadowMap[v]=J,y++}v++}else if(A.isRectAreaLight){let Z=e.get(A);Z.color.copy(V).multiplyScalar(z),Z.halfWidth.set(A.width*.5,0,0),Z.halfHeight.set(0,A.height*.5,0),n.rectArea[M]=Z,M++}else if(A.isPointLight){let Z=e.get(A);if(Z.color.copy(A.color).multiplyScalar(A.intensity),Z.distance=A.distance,Z.decay=A.decay,A.castShadow){let Q=A.shadow,D=t.get(A);D.shadowIntensity=Q.intensity,D.shadowBias=Q.bias,D.shadowNormalBias=Q.normalBias,D.shadowRadius=Q.radius,D.shadowMapSize=Q.mapSize,D.shadowCameraNear=Q.camera.near,D.shadowCameraFar=Q.camera.far,n.pointShadow[m]=D,n.pointShadowMap[m]=J,n.pointShadowMatrix[m]=A.shadow.matrix,S++}n.point[m]=Z,m++}else if(A.isHemisphereLight){let Z=e.get(A);Z.skyColor.copy(A.color).multiplyScalar(z),Z.groundColor.copy(A.groundColor).multiplyScalar(z),n.hemi[x]=Z,x++}}M>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ve.LTC_FLOAT_1,n.rectAreaLTC2=Ve.LTC_FLOAT_2):(n.rectAreaLTC1=Ve.LTC_HALF_1,n.rectAreaLTC2=Ve.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let I=n.hash;(I.sunLength!==d||I.directionalLength!==g||I.pointLength!==m||I.spotLength!==v||I.rectAreaLength!==M||I.hemiLength!==x||I.numSunShadows!==p||I.numDirectionalShadows!==b||I.numPointShadows!==S||I.numSpotShadows!==y||I.numSpotMaps!==T||I.numLightProbes!==C)&&(n.sun.length=d,n.directional.length=g,n.spot.length=v,n.rectArea.length=M,n.point.length=m,n.hemi.length=x,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+T-E,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=C,I.sunLength=d,I.directionalLength=g,I.pointLength=m,I.spotLength=v,I.rectAreaLength=M,I.hemiLength=x,I.numSunShadows=p,I.numDirectionalShadows=b,I.numPointShadows=S,I.numSpotShadows=y,I.numSpotMaps=T,I.numLightProbes=C,n.version=VM++)}function l(c,u){let h=0,f=0,d=0,p=0,_=0,g=0,m=u.matrixWorldInverse;for(let v=0,M=c.length;v<M;v++){let x=c[v];if(x.isSunLight){let b=n.sun[h];b.direction.setFromMatrixPosition(x.matrixWorld),b.direction.transformDirection(m),h++}else if(x.isDirectionalLight){let b=n.directional[f];b.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(m),f++}else if(x.isSpotLight){let b=n.spot[p];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(m),p++}else if(x.isRectAreaLight){let b=n.rectArea[_];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),b.halfWidth.set(x.width*.5,0,0),b.halfHeight.set(0,x.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),_++}else if(x.isPointLight){let b=n.point[d];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){let b=n.hemi[g];b.direction.setFromMatrixPosition(x.matrixWorld),b.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:n}}function Wm(s){let e=new HM(s),t=[],n=[],i=[];function r(h){u.camera=h,t.length=0,n.length=0,i.length=0}function o(h){h.isLightProbeGrid?i.push(h):t.push(h)}function a(h){n.push(h)}function l(){e.setup(t),i.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function WM(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new Wm(s),e.set(i,[a])):r>=o.length?(a=new Wm(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var XM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,YM=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],ZM=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Xm=new nt,Ba=new B,pd=new B;function KM(s,e,t){let n=new Li,i=new be,r=new be,o=new Ct,a=new ac,l=new lc,c={},u=t.maxTextureSize,h={[Oi]:an,[an]:Oi,[tt]:tt},f=new Ge({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:XM,fragmentShader:qM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new yt;p.setAttribute("position",new Dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ze(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xr;let m=this.type;this.render=function(S,y,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===Op&&($e("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xr);let E=s.getRenderTarget(),C=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),F=s.state;F.setBlending(vr),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let O=m!==this.type;O&&y.traverse(function(A){A.material&&(Array.isArray(A.material)?A.material.forEach(V=>V.needsUpdate=!0):A.material.needsUpdate=!0)});for(let A=0,V=S.length;A<V;A++){let z=S[A],U=z.shadow;if(U===void 0){$e("WebGLShadowMap:",z,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;i.copy(U.mapSize);let J=U.getFrameExtents();i.multiply(J),r.copy(U.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/J.x),i.x=r.x*J.x,U.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/J.y),i.y=r.y*J.y,U.mapSize.y=r.y));let Z=s.state.buffers.depth.getReversed();if(U.camera._reversedDepth=Z,U.map===null||O===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===po){if(z.isPointLight){$e("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Gt(i.x,i.y,{format:Us,type:zt,minFilter:Vt,magFilter:Vt,generateMipmaps:!1}),U.map.texture.name=z.name+".shadowMap",U.map.depthTexture=new is(i.x,i.y,ti),U.map.depthTexture.name=z.name+".shadowMapDepth",U.map.depthTexture.format=ts,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=tn,U.map.depthTexture.magFilter=tn}else z.isPointLight?(U.map=new Fs(i.x),U.map.depthTexture=new ua(i.x,bi)):(U.map=new Gt(i.x,i.y),U.map.depthTexture=new is(i.x,i.y,bi)),U.map.depthTexture.name=z.name+".shadowMap",U.map.depthTexture.format=ts,this.type===xr?(U.map.depthTexture.compareFunction=Z?ed:Qh,U.map.depthTexture.minFilter=Vt,U.map.depthTexture.magFilter=Vt):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=tn,U.map.depthTexture.magFilter=tn);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==i.x||U.map.height!==i.y)&&U.map.setSize(i.x,i.y);let Q=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();z.isPointLight!==!0&&U.updateMatrices(z,T);let D=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:T.layers;for(let X=0;X<Q;X++){let q=U.getCamera(X);if(z.isPointLight){let k=U.camera,j=U.matrix,oe=z.distance||k.far;oe!==k.far&&(k.far=oe,k.updateProjectionMatrix()),Ba.setFromMatrixPosition(z.matrixWorld),k.position.copy(Ba),pd.copy(k.position),pd.add(YM[X]),k.up.copy(ZM[X]),k.lookAt(pd),k.updateMatrixWorld(),j.makeTranslation(-Ba.x,-Ba.y,-Ba.z),Xm.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Xm,k.coordinateSystem,k.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)s.setRenderTarget(U.map,X),s.clear();else{X===0&&(s.setRenderTarget(U.map),s.clear());let k=U.getViewport(X);o.set(r.x*k.x,r.y*k.y,r.x*k.z,r.y*k.w),F.viewport(o)}n=U.getFrustum(X),x(y,T,q,z,D,this.type)}U.isPointLightShadow!==!0&&this.type===po&&v(U,T),U.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(E,C,I)};function v(S,y){let T=e.update(_);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new Gt(i.x,i.y,{format:Us,type:zt}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(y,null,T,f,_,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(y,null,T,d,_,null)}function M(S,y,T,E){let C=null,I=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(I!==void 0)C=I;else if(C=T.isPointLight===!0?l:a,s.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let F=C.uuid,O=y.uuid,A=c[F];A===void 0&&(A={},c[F]=A);let V=A[O];V===void 0&&(V=C.clone(),A[O]=V,y.addEventListener("dispose",b)),C=V}if(C.visible=y.visible,C.wireframe=y.wireframe,E===po?C.side=y.shadowSide!==null?y.shadowSide:y.side:C.side=y.shadowSide!==null?y.shadowSide:h[y.side],C.alphaMap=y.alphaMap,C.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,C.map=y.map,C.clipShadows=y.clipShadows,C.clippingPlanes=y.clippingPlanes,C.clipIntersection=y.clipIntersection,C.displacementMap=y.displacementMap,C.displacementScale=y.displacementScale,C.displacementBias=y.displacementBias,C.wireframeLinewidth=y.wireframeLinewidth,C.linewidth=y.linewidth,T.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let F=s.properties.get(C);F.light=T}return C}function x(S,y,T,E,C,I){if(S.visible===!1)return;if(S.layers.test(C)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&I===po)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);let A=e.update(S),V=S.material;if(Array.isArray(V)){let z=A.groups;for(let U=0,J=z.length;U<J;U++){let Z=z[U],Q=V[Z.materialIndex];if(Q&&Q.visible){let D=M(S,Q,E,I);S.onBeforeShadow(s,S,y,T,A,D,Z),s.renderBufferDirect(T,null,A,D,S,Z),S.onAfterShadow(s,S,y,T,A,D,Z)}}}else if(V.visible){let z=M(S,V,E,I);S.onBeforeShadow(s,S,y,T,A,z,null),s.renderBufferDirect(T,null,A,z,S,null),S.onAfterShadow(s,S,y,T,A,z,null)}}let O=S.children;for(let A=0,V=O.length;A<V;A++)x(O[A],y,T,E,C,I)}function b(S){S.target.removeEventListener("dispose",b);for(let T in c){let E=c[T],C=S.target.uuid;C in E&&(E[C].dispose(),delete E[C])}}}function JM(s,e){function t(){let H=!1,ue=new Ct,re=null,Le=new Ct(0,0,0,0);return{setMask:function(Ae){re!==Ae&&!H&&(s.colorMask(Ae,Ae,Ae,Ae),re=Ae)},setLocked:function(Ae){H=Ae},setClear:function(Ae,Ie,Ke,ht,Re){Re===!0&&(Ae*=ht,Ie*=ht,Ke*=ht),ue.set(Ae,Ie,Ke,ht),Le.equals(ue)===!1&&(s.clearColor(Ae,Ie,Ke,ht),Le.copy(ue))},reset:function(){H=!1,re=null,Le.set(-1,0,0,0)}}}function n(){let H=!1,ue=!1,re=null,Le=null,Ae=null;return{setReversed:function(Ie){if(ue!==Ie){let Ke=e.get("EXT_clip_control");Ie?Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.ZERO_TO_ONE_EXT):Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.NEGATIVE_ONE_TO_ONE_EXT),ue=Ie;let ht=Ae;Ae=null,this.setClear(ht)}},getReversed:function(){return ue},setTest:function(Ie){Ie?de(s.DEPTH_TEST):fe(s.DEPTH_TEST)},setMask:function(Ie){re!==Ie&&!H&&(s.depthMask(Ie),re=Ie)},setFunc:function(Ie){if(ue&&(Ie=xm[Ie]),Le!==Ie){switch(Ie){case Gl:s.depthFunc(s.NEVER);break;case Hl:s.depthFunc(s.ALWAYS);break;case Wl:s.depthFunc(s.LESS);break;case jr:s.depthFunc(s.LEQUAL);break;case Xl:s.depthFunc(s.EQUAL);break;case ql:s.depthFunc(s.GEQUAL);break;case Yl:s.depthFunc(s.GREATER);break;case Zl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Le=Ie}},setLocked:function(Ie){H=Ie},setClear:function(Ie){Ae!==Ie&&(Ae=Ie,ue&&(Ie=1-Ie),s.clearDepth(Ie))},reset:function(){H=!1,re=null,Le=null,Ae=null,ue=!1}}}function i(){let H=!1,ue=null,re=null,Le=null,Ae=null,Ie=null,Ke=null,ht=null,Re=null;return{setTest:function(et){H||(et?de(s.STENCIL_TEST):fe(s.STENCIL_TEST))},setMask:function(et){ue!==et&&!H&&(s.stencilMask(et),ue=et)},setFunc:function(et,ut,ke){(re!==et||Le!==ut||Ae!==ke)&&(s.stencilFunc(et,ut,ke),re=et,Le=ut,Ae=ke)},setOp:function(et,ut,ke){(Ie!==et||Ke!==ut||ht!==ke)&&(s.stencilOp(et,ut,ke),Ie=et,Ke=ut,ht=ke)},setLocked:function(et){H=et},setClear:function(et){Re!==et&&(s.clearStencil(et),Re=et)},reset:function(){H=!1,ue=null,re=null,Le=null,Ae=null,Ie=null,Ke=null,ht=null,Re=null}}}let r=new t,o=new n,a=new i,l={},c=new WeakMap,u={},h={},f={},d=new WeakMap,p=[],_=null,g=!1,m=null,v=null,M=null,x=null,b=null,S=null,y=null,T=new ge(0,0,0),E=0,C=!1,I=null,F=null,O=null,A=null,V=null,z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,J=0,Z=s.getParameter(s.VERSION);Z.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(Z)[1]),U=J>=1):Z.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),U=J>=2);let Q=null,D={},X=s.getParameter(s.SCISSOR_BOX),q=s.getParameter(s.VIEWPORT),k=new Ct().fromArray(X),j=new Ct().fromArray(q);function oe(H,ue,re,Le){let Ae=new Uint8Array(4),Ie=s.createTexture();s.bindTexture(H,Ie),s.texParameteri(H,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(H,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ke=0;Ke<re;Ke++)H===s.TEXTURE_3D||H===s.TEXTURE_2D_ARRAY?s.texImage3D(ue,0,s.RGBA,1,1,Le,0,s.RGBA,s.UNSIGNED_BYTE,Ae):s.texImage2D(ue+Ke,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ae);return Ie}let pe={};pe[s.TEXTURE_2D]=oe(s.TEXTURE_2D,s.TEXTURE_2D,1),pe[s.TEXTURE_CUBE_MAP]=oe(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),pe[s.TEXTURE_2D_ARRAY]=oe(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),pe[s.TEXTURE_3D]=oe(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),de(s.DEPTH_TEST),o.setFunc(jr),Ee(!1),Se(Lh),de(s.CULL_FACE),me(vr);function de(H){u[H]!==!0&&(s.enable(H),u[H]=!0)}function fe(H){u[H]!==!1&&(s.disable(H),u[H]=!1)}function at(H,ue){return f[H]!==ue?(s.bindFramebuffer(H,ue),f[H]=ue,H===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=ue),H===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=ue),!0):!1}function Be(H,ue){let re=p,Le=!1;if(H){re=d.get(ue),re===void 0&&(re=[],d.set(ue,re));let Ae=H.textures;if(re.length!==Ae.length||re[0]!==s.COLOR_ATTACHMENT0){for(let Ie=0,Ke=Ae.length;Ie<Ke;Ie++)re[Ie]=s.COLOR_ATTACHMENT0+Ie;re.length=Ae.length,Le=!0}}else re[0]!==s.BACK&&(re[0]=s.BACK,Le=!0);Le&&s.drawBuffers(re)}function We(H){return _!==H?(s.useProgram(H),_=H,!0):!1}let Oe={[_r]:s.FUNC_ADD,[zp]:s.FUNC_SUBTRACT,[kp]:s.FUNC_REVERSE_SUBTRACT};Oe[Vp]=s.MIN,Oe[Gp]=s.MAX;let K={[Hp]:s.ZERO,[Wp]:s.ONE,[Xp]:s.SRC_COLOR,[Uh]:s.SRC_ALPHA,[$p]:s.SRC_ALPHA_SATURATE,[Kp]:s.DST_COLOR,[Yp]:s.DST_ALPHA,[qp]:s.ONE_MINUS_SRC_COLOR,[Fh]:s.ONE_MINUS_SRC_ALPHA,[Jp]:s.ONE_MINUS_DST_COLOR,[Zp]:s.ONE_MINUS_DST_ALPHA,[jp]:s.CONSTANT_COLOR,[Qp]:s.ONE_MINUS_CONSTANT_COLOR,[em]:s.CONSTANT_ALPHA,[tm]:s.ONE_MINUS_CONSTANT_ALPHA};function me(H,ue,re,Le,Ae,Ie,Ke,ht,Re,et){if(H===vr){g===!0&&(fe(s.BLEND),g=!1);return}if(g===!1&&(de(s.BLEND),g=!0),H!==Bp){if(H!==m||et!==C){if((v!==_r||b!==_r)&&(s.blendEquation(s.FUNC_ADD),v=_r,b=_r),et)switch(H){case Ds:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case dt:s.blendFunc(s.ONE,s.ONE);break;case Dh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Nh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:st("WebGLState: Invalid blending: ",H);break}else switch(H){case Ds:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case dt:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Dh:st("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nh:st("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:st("WebGLState: Invalid blending: ",H);break}M=null,x=null,S=null,y=null,T.set(0,0,0),E=0,m=H,C=et}return}Ae=Ae||ue,Ie=Ie||re,Ke=Ke||Le,(ue!==v||Ae!==b)&&(s.blendEquationSeparate(Oe[ue],Oe[Ae]),v=ue,b=Ae),(re!==M||Le!==x||Ie!==S||Ke!==y)&&(s.blendFuncSeparate(K[re],K[Le],K[Ie],K[Ke]),M=re,x=Le,S=Ie,y=Ke),(ht.equals(T)===!1||Re!==E)&&(s.blendColor(ht.r,ht.g,ht.b,Re),T.copy(ht),E=Re),m=H,C=!1}function xe(H,ue){H.side===tt?fe(s.CULL_FACE):de(s.CULL_FACE);let re=H.side===an;ue&&(re=!re),Ee(re),H.blending===Ds&&H.transparent===!1?me(vr):me(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let Le=H.stencilWrite;a.setTest(Le),Le&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),ce(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?de(s.SAMPLE_ALPHA_TO_COVERAGE):fe(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ee(H){I!==H&&(H?s.frontFace(s.CW):s.frontFace(s.CCW),I=H)}function Se(H){H!==Up?(de(s.CULL_FACE),H!==F&&(H===Lh?s.cullFace(s.BACK):H===Fp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):fe(s.CULL_FACE),F=H}function ne(H){H!==O&&(U&&s.lineWidth(H),O=H)}function ce(H,ue,re){H?(de(s.POLYGON_OFFSET_FILL),(A!==ue||V!==re)&&(A=ue,V=re,o.getReversed()&&(ue=-ue,re=-re),s.polygonOffset(ue,re))):fe(s.POLYGON_OFFSET_FILL)}function N(H){H?de(s.SCISSOR_TEST):fe(s.SCISSOR_TEST)}function Y(H){H===void 0&&(H=s.TEXTURE0+z-1),Q!==H&&(s.activeTexture(H),Q=H)}function G(H,ue,re){re===void 0&&(Q===null?re=s.TEXTURE0+z-1:re=Q);let Le=D[re];Le===void 0&&(Le={type:void 0,texture:void 0},D[re]=Le),(Le.type!==H||Le.texture!==ue)&&(Q!==re&&(s.activeTexture(re),Q=re),s.bindTexture(H,ue||pe[H]),Le.type=H,Le.texture=ue)}function P(){let H=D[Q];H!==void 0&&H.type!==void 0&&(s.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function Me(){try{s.compressedTexImage2D(...arguments)}catch(H){st("WebGLState:",H)}}function ye(){try{s.compressedTexImage3D(...arguments)}catch(H){st("WebGLState:",H)}}function we(){try{s.texSubImage2D(...arguments)}catch(H){st("WebGLState:",H)}}function he(){try{s.texSubImage3D(...arguments)}catch(H){st("WebGLState:",H)}}function Xe(){try{s.compressedTexSubImage2D(...arguments)}catch(H){st("WebGLState:",H)}}function Ne(){try{s.compressedTexSubImage3D(...arguments)}catch(H){st("WebGLState:",H)}}function Ue(){try{s.texStorage2D(...arguments)}catch(H){st("WebGLState:",H)}}function L(){try{s.texStorage3D(...arguments)}catch(H){st("WebGLState:",H)}}function w(){try{s.texImage2D(...arguments)}catch(H){st("WebGLState:",H)}}function $(){try{s.texImage3D(...arguments)}catch(H){st("WebGLState:",H)}}function _e(H){return h[H]!==void 0?h[H]:s.getParameter(H)}function se(H,ue){h[H]!==ue&&(s.pixelStorei(H,ue),h[H]=ue)}function Te(H){k.equals(H)===!1&&(s.scissor(H.x,H.y,H.z,H.w),k.copy(H))}function Ce(H){j.equals(H)===!1&&(s.viewport(H.x,H.y,H.z,H.w),j.copy(H))}function ae(H,ue){let re=c.get(ue);re===void 0&&(re=new WeakMap,c.set(ue,re));let Le=re.get(H);Le===void 0&&(Le=s.getUniformBlockIndex(ue,H.name),s.uniformBlockBinding(ue,Le,Le),re.set(H,Le))}function le(H,ue,re){let Ae=c.get(ue).get(H);l[Ae]!==re&&(s.bindBufferBase(s.UNIFORM_BUFFER,Ae,re),l[Ae]=re)}function Pe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},h={},Q=null,D={},f={},l={},d=new WeakMap,p=[],_=null,g=!1,m=null,v=null,M=null,x=null,b=null,S=null,y=null,T=new ge(0,0,0),E=0,C=!1,I=null,F=null,O=null,A=null,V=null,k.set(0,0,s.canvas.width,s.canvas.height),j.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:de,disable:fe,bindFramebuffer:at,drawBuffers:Be,useProgram:We,setBlending:me,setMaterial:xe,setFlipSided:Ee,setCullFace:Se,setLineWidth:ne,setPolygonOffset:ce,setScissorTest:N,activeTexture:Y,bindTexture:G,unbindTexture:P,compressedTexImage2D:Me,compressedTexImage3D:ye,texImage2D:w,texImage3D:$,pixelStorei:se,getParameter:_e,updateUBOMapping:ae,uniformBlockBinding:le,texStorage2D:Ue,texStorage3D:L,texSubImage2D:we,texSubImage3D:he,compressedTexSubImage2D:Xe,compressedTexSubImage3D:Ne,scissor:Te,viewport:Ce,reset:Pe}}function $M(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new be,u=new WeakMap,h=new Set,f,d=new WeakMap,p=new Set,_=new FinalizationRegistry(L=>p.delete(L)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,w){return g?new OffscreenCanvas(L,w):to("canvas")}function v(L,w,$){let _e=1,se=Ue(L);if((se.width>$||se.height>$)&&(_e=$/Math.max(se.width,se.height)),_e<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Te=Math.floor(_e*se.width),Ce=Math.floor(_e*se.height);f===void 0&&(f=m(Te,Ce));let ae=w?m(Te,Ce):f;return ae.width=Te,ae.height=Ce,ae.getContext("2d").drawImage(L,0,0,Te,Ce),$e("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+Te+"x"+Ce+")."),ae}else return"data"in L&&$e("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),L;return L}function M(L){return L.generateMipmaps}function x(L){s.generateMipmap(L)}function b(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(L,w,$,_e,se,Te=!1){if(L!==null){if(s[L]!==void 0)return s[L];$e("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Ce;_e&&(Ce=e.get("EXT_texture_norm16"),Ce||$e("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ae=w;if(w===s.RED&&($===s.FLOAT&&(ae=s.R32F),$===s.HALF_FLOAT&&(ae=s.R16F),$===s.UNSIGNED_BYTE&&(ae=s.R8),$===s.UNSIGNED_SHORT&&Ce&&(ae=Ce.R16_EXT),$===s.SHORT&&Ce&&(ae=Ce.R16_SNORM_EXT)),w===s.RED_INTEGER&&($===s.UNSIGNED_BYTE&&(ae=s.R8UI),$===s.UNSIGNED_SHORT&&(ae=s.R16UI),$===s.UNSIGNED_INT&&(ae=s.R32UI),$===s.BYTE&&(ae=s.R8I),$===s.SHORT&&(ae=s.R16I),$===s.INT&&(ae=s.R32I)),w===s.RG&&($===s.FLOAT&&(ae=s.RG32F),$===s.HALF_FLOAT&&(ae=s.RG16F),$===s.UNSIGNED_BYTE&&(ae=s.RG8),$===s.UNSIGNED_SHORT&&Ce&&(ae=Ce.RG16_EXT),$===s.SHORT&&Ce&&(ae=Ce.RG16_SNORM_EXT)),w===s.RG_INTEGER&&($===s.UNSIGNED_BYTE&&(ae=s.RG8UI),$===s.UNSIGNED_SHORT&&(ae=s.RG16UI),$===s.UNSIGNED_INT&&(ae=s.RG32UI),$===s.BYTE&&(ae=s.RG8I),$===s.SHORT&&(ae=s.RG16I),$===s.INT&&(ae=s.RG32I)),w===s.RGB_INTEGER&&($===s.UNSIGNED_BYTE&&(ae=s.RGB8UI),$===s.UNSIGNED_SHORT&&(ae=s.RGB16UI),$===s.UNSIGNED_INT&&(ae=s.RGB32UI),$===s.BYTE&&(ae=s.RGB8I),$===s.SHORT&&(ae=s.RGB16I),$===s.INT&&(ae=s.RGB32I)),w===s.RGBA_INTEGER&&($===s.UNSIGNED_BYTE&&(ae=s.RGBA8UI),$===s.UNSIGNED_SHORT&&(ae=s.RGBA16UI),$===s.UNSIGNED_INT&&(ae=s.RGBA32UI),$===s.BYTE&&(ae=s.RGBA8I),$===s.SHORT&&(ae=s.RGBA16I),$===s.INT&&(ae=s.RGBA32I)),w===s.RGB&&($===s.UNSIGNED_SHORT&&Ce&&(ae=Ce.RGB16_EXT),$===s.SHORT&&Ce&&(ae=Ce.RGB16_SNORM_EXT),$===s.UNSIGNED_INT_5_9_9_9_REV&&(ae=s.RGB9_E5),$===s.UNSIGNED_INT_10F_11F_11F_REV&&(ae=s.R11F_G11F_B10F)),w===s.RGBA){let le=Te?jo:pt.getTransfer(se);$===s.FLOAT&&(ae=s.RGBA32F),$===s.HALF_FLOAT&&(ae=s.RGBA16F),$===s.UNSIGNED_BYTE&&(ae=le===Pt?s.SRGB8_ALPHA8:s.RGBA8),$===s.UNSIGNED_SHORT&&Ce&&(ae=Ce.RGBA16_EXT),$===s.SHORT&&Ce&&(ae=Ce.RGBA16_SNORM_EXT),$===s.UNSIGNED_SHORT_4_4_4_4&&(ae=s.RGBA4),$===s.UNSIGNED_SHORT_5_5_5_1&&(ae=s.RGB5_A1)}return(ae===s.R16F||ae===s.R32F||ae===s.RG16F||ae===s.RG32F||ae===s.RGBA16F||ae===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function y(L,w){let $;return L?w===null||w===bi||w===br?$=s.DEPTH24_STENCIL8:w===ti?$=s.DEPTH32F_STENCIL8:w===xo&&($=s.DEPTH24_STENCIL8,$e("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===bi||w===br?$=s.DEPTH_COMPONENT24:w===ti?$=s.DEPTH_COMPONENT32F:w===xo&&($=s.DEPTH_COMPONENT16),$}function T(L,w){return M(L)===!0||L.isFramebufferTexture&&L.minFilter!==tn&&L.minFilter!==Vt?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function E(L){let w=new WeakRef(L);n.get(L).__ref=w,p.add(w),_.register(L,w,w)}function C(L){let w=n.get(L).__ref;w!==void 0&&(p.delete(w),_.unregister(w))}function I(L){O(L.target)}function F(L){A(L.target)}function O(L){L.removeEventListener("dispose",I),C(L),z(L),L.isVideoTexture&&u.delete(L),L.isHTMLTexture&&h.delete(L)}function A(L){L.removeEventListener("dispose",F),C(L),J(L)}function V(){for(let L of p){let w=L.deref();w!==void 0&&(w.isRenderTarget===!0?A(w):O(w))}p.clear(),h.clear()}function z(L){let w=n.get(L);if(w.__webglInit===void 0)return;let $=L.source,_e=d.get($);if(_e){let se=_e[w.__cacheKey];se.usedTimes--,se.usedTimes===0&&U(L),Object.keys(_e).length===0&&d.delete($)}n.remove(L)}function U(L){let w=n.get(L);s.deleteTexture(w.__webglTexture);let $=L.source,_e=d.get($);delete _e[w.__cacheKey],o.memory.textures--}function J(L){let w=n.get(L);w.__depthDisposeCallback&&w.__depthDisposeCallback();let $=L.depthTexture;if($&&$.renderTarget===L&&O($),L.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(w.__webglFramebuffer[se]))for(let Te=0;Te<w.__webglFramebuffer[se].length;Te++)s.deleteFramebuffer(w.__webglFramebuffer[se][Te]);else s.deleteFramebuffer(w.__webglFramebuffer[se]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[se])}else{if(Array.isArray(w.__webglFramebuffer))for(let se=0;se<w.__webglFramebuffer.length;se++)s.deleteFramebuffer(w.__webglFramebuffer[se]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let se=0;se<w.__webglColorRenderbuffer.length;se++)w.__webglColorRenderbuffer[se]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[se]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let _e=L.textures;for(let se=0,Te=_e.length;se<Te;se++){let Ce=n.get(_e[se]);Ce.__webglTexture&&(s.deleteTexture(Ce.__webglTexture),o.memory.textures--),n.remove(_e[se])}n.remove(L)}let Z=0;function Q(){Z=0}function D(){return Z}function X(L){Z=L}function q(){let L=Z;return L>=i.maxTextures&&$e("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+i.maxTextures),Z+=1,L}function k(L){let w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.mipmapsAutoUpdate),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function j(L,w){let $=n.get(L);if(L.isVideoTexture&&Xe(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&$.__version!==L.version){let _e=L.image;if(_e===null)$e("WebGLRenderer: Texture marked for update but no image data found.");else if(_e.complete===!1)$e("WebGLRenderer: Texture marked for update but image is incomplete");else{xe($,L,w);return}}else L.isExternalTexture&&($.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,$.__webglTexture,s.TEXTURE0+w)}function oe(L,w){let $=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&$.__version!==L.version){xe($,L,w);return}else L.isExternalTexture&&($.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,$.__webglTexture,s.TEXTURE0+w)}function pe(L,w){let $=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&$.__version!==L.version){xe($,L,w);return}t.bindTexture(s.TEXTURE_3D,$.__webglTexture,s.TEXTURE0+w)}function de(L,w){let $=n.get(L);if(L.version>0&&$.__version!==L.version){Ee($,L,w);return}t.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture,s.TEXTURE0+w)}let fe={[Wn]:s.REPEAT,[oi]:s.CLAMP_TO_EDGE,[Qr]:s.MIRRORED_REPEAT},at={[tn]:s.NEAREST,[_c]:s.NEAREST_MIPMAP_NEAREST,[Mr]:s.NEAREST_MIPMAP_LINEAR,[Vt]:s.LINEAR,[go]:s.LINEAR_MIPMAP_NEAREST,[Sn]:s.LINEAR_MIPMAP_LINEAR},Be={[cm]:s.NEVER,[td]:s.ALWAYS,[um]:s.LESS,[Qh]:s.LEQUAL,[hm]:s.EQUAL,[ed]:s.GEQUAL,[dm]:s.GREATER,[fm]:s.NOTEQUAL};function We(L,w){if(w.type===ti&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Vt||w.magFilter===go||w.magFilter===Mr||w.magFilter===Sn||w.minFilter===Vt||w.minFilter===go||w.minFilter===Mr||w.minFilter===Sn)&&$e("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(L,s.TEXTURE_WRAP_S,fe[w.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,fe[w.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,fe[w.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,at[w.magFilter]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,at[w.minFilter]),w.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,Be[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===tn||w.minFilter!==Mr&&w.minFilter!==Sn||w.type===ti&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");s.texParameterf(L,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Oe(L,w){let $=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",I),E(w));let _e=w.source,se=d.get(_e);se===void 0&&(se={},d.set(_e,se));let Te=k(w);if(Te!==L.__cacheKey){se[Te]===void 0&&(se[Te]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,$=!0),se[Te].usedTimes++;let Ce=se[L.__cacheKey];Ce!==void 0&&(se[L.__cacheKey].usedTimes--,Ce.usedTimes===0&&U(w)),L.__cacheKey=Te,L.__webglTexture=se[Te].texture}return $}function K(L,w,$){return Math.floor(Math.floor(L/$)/w)}function me(L,w,$,_e){let Te=L.updateRanges;if(Te.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,w.width,w.height,$,_e,w.data);else{Te.sort((H,ue)=>H.start-ue.start);let Ce=0;for(let H=1;H<Te.length;H++){let ue=Te[Ce],re=Te[H],Le=ue.start+ue.count,Ae=K(re.start,w.width,4),Ie=K(ue.start,w.width,4);re.start<=Le+1&&Ae===Ie&&K(re.start+re.count-1,w.width,4)===Ae?ue.count=Math.max(ue.count,re.start+re.count-ue.start):(++Ce,Te[Ce]=re)}Te.length=Ce+1;let ae=t.getParameter(s.UNPACK_ROW_LENGTH),le=t.getParameter(s.UNPACK_SKIP_PIXELS),Pe=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,w.width);for(let H=0,ue=Te.length;H<ue;H++){let re=Te[H],Le=Math.floor(re.start/4),Ae=Math.ceil(re.count/4),Ie=Le%w.width,Ke=Math.floor(Le/w.width),ht=Ae,Re=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Ie),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ke),t.texSubImage2D(s.TEXTURE_2D,0,Ie,Ke,ht,Re,$,_e,w.data)}L.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,ae),t.pixelStorei(s.UNPACK_SKIP_PIXELS,le),t.pixelStorei(s.UNPACK_SKIP_ROWS,Pe)}}function xe(L,w,$){let _e=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(_e=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(_e=s.TEXTURE_3D);let se=Oe(L,w),Te=w.source;t.bindTexture(_e,L.__webglTexture,s.TEXTURE0+$);let Ce=n.get(Te);if(Te.version!==Ce.__version||se===!0){if(t.activeTexture(s.TEXTURE0+$),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let Re=pt.getPrimaries(pt.workingColorSpace),et=w.colorSpace===fs?null:pt.getPrimaries(w.colorSpace),ut=w.colorSpace===fs||Re===et?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut)}t.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment);let le=v(w.image,!1,i.maxTextureSize);le=Ne(w,le);let Pe=r.convert(w.format,w.colorSpace),H=r.convert(w.type),ue=S(w.internalFormat,Pe,H,w.normalized,w.colorSpace,w.isVideoTexture);We(_e,w);let re,Le=w.mipmaps,Ae=w.isVideoTexture!==!0,Ie=Ce.__version===void 0||se===!0,Ke=Te.dataReady,ht=T(w,le);if(w.isDepthTexture)ue=y(w.format===ds,w.type),Ie&&(Ae?t.texStorage2D(s.TEXTURE_2D,1,ue,le.width,le.height):t.texImage2D(s.TEXTURE_2D,0,ue,le.width,le.height,0,Pe,H,null));else if(w.isDataTexture)if(Le.length>0){Ae&&Ie&&t.texStorage2D(s.TEXTURE_2D,ht,ue,Le[0].width,Le[0].height);for(let Re=0,et=Le.length;Re<et;Re++)re=Le[Re],Ae?Ke&&t.texSubImage2D(s.TEXTURE_2D,Re,0,0,re.width,re.height,Pe,H,re.data):t.texImage2D(s.TEXTURE_2D,Re,ue,re.width,re.height,0,Pe,H,re.data);w.generateMipmaps=!1}else Ae?(Ie&&t.texStorage2D(s.TEXTURE_2D,ht,ue,le.width,le.height),Ke&&me(w,le,Pe,H)):t.texImage2D(s.TEXTURE_2D,0,ue,le.width,le.height,0,Pe,H,le.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Ae&&Ie&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ht,ue,Le[0].width,Le[0].height,le.depth);for(let Re=0,et=Le.length;Re<et;Re++)if(re=Le[Re],w.format!==li)if(Pe!==null)if(Ae){if(Ke)if(w.layerUpdates.size>0){let ut=dd(re.width,re.height,w.format,w.type);for(let ke of w.layerUpdates){let Lt=re.data.subarray(ke*ut/re.data.BYTES_PER_ELEMENT,(ke+1)*ut/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Re,0,0,ke,re.width,re.height,1,Pe,Lt)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Re,0,0,0,re.width,re.height,le.depth,Pe,re.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Re,ue,re.width,re.height,le.depth,0,re.data,0,0);else $e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ae?Ke&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Re,0,0,0,re.width,re.height,le.depth,Pe,H,re.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Re,ue,re.width,re.height,le.depth,0,Pe,H,re.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Ae&&Ie&&t.texStorage2D(s.TEXTURE_2D,ht,ue,Le[0].width,Le[0].height);for(let Re=0,et=Le.length;Re<et;Re++)re=Le[Re],w.format!==li?Pe!==null?Ae?Ke&&t.compressedTexSubImage2D(s.TEXTURE_2D,Re,0,0,re.width,re.height,Pe,re.data):t.compressedTexImage2D(s.TEXTURE_2D,Re,ue,re.width,re.height,0,re.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ae?Ke&&t.texSubImage2D(s.TEXTURE_2D,Re,0,0,re.width,re.height,Pe,H,re.data):t.texImage2D(s.TEXTURE_2D,Re,ue,re.width,re.height,0,Pe,H,re.data)}else if(w.isDataArrayTexture)if(Ae){if(Ie&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ht,ue,le.width,le.height,le.depth),Ke)if(w.layerUpdates.size>0){let Re=dd(le.width,le.height,w.format,w.type);for(let et of w.layerUpdates){let ut=le.data.subarray(et*Re/le.data.BYTES_PER_ELEMENT,(et+1)*Re/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,et,le.width,le.height,1,Pe,H,ut)}w.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,Pe,H,le.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,ue,le.width,le.height,le.depth,0,Pe,H,le.data);else if(w.isData3DTexture)Ae?(Ie&&t.texStorage3D(s.TEXTURE_3D,ht,ue,le.width,le.height,le.depth),Ke&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,Pe,H,le.data)):t.texImage3D(s.TEXTURE_3D,0,ue,le.width,le.height,le.depth,0,Pe,H,le.data);else if(w.isFramebufferTexture){if(Ie)if(Ae)t.texStorage2D(s.TEXTURE_2D,ht,ue,le.width,le.height);else{let Re=le.width,et=le.height;for(let ut=0;ut<ht;ut++)t.texImage2D(s.TEXTURE_2D,ut,ue,Re,et,0,Pe,H,null),Re>>=1,et>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in s){let Re=s.canvas;if(Re.hasAttribute("layoutsubtree")||Re.setAttribute("layoutsubtree","true"),le.parentNode!==Re){Re.appendChild(le),h.add(w),Re.onpaint=et=>{let ut=et.changedElements;for(let ke of h)ut.includes(ke.image)&&(ke.needsUpdate=!0)},Re.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,le);else{let ut=s.RGBA,ke=s.RGBA,Lt=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,ut,ke,Lt,le)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Le.length>0){if(Ae&&Ie){let Re=Ue(Le[0]);t.texStorage2D(s.TEXTURE_2D,ht,ue,Re.width,Re.height)}for(let Re=0,et=Le.length;Re<et;Re++)re=Le[Re],Ae?Ke&&t.texSubImage2D(s.TEXTURE_2D,Re,0,0,Pe,H,re):t.texImage2D(s.TEXTURE_2D,Re,ue,Pe,H,re);w.generateMipmaps=!1}else if(Ae){if(Ie){let Re=Ue(le);t.texStorage2D(s.TEXTURE_2D,ht,ue,Re.width,Re.height)}Ke&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Pe,H,le)}else t.texImage2D(s.TEXTURE_2D,0,ue,Pe,H,le);M(w)&&w.mipmapsAutoUpdate===!0&&x(_e),Ce.__version=Te.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function Ee(L,w,$){if(w.image.length!==6)return;let _e=Oe(L,w),se=w.source;t.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+$);let Te=n.get(se);if(se.version!==Te.__version||_e===!0){t.activeTexture(s.TEXTURE0+$);let Ce=pt.getPrimaries(pt.workingColorSpace),ae=w.colorSpace===fs?null:pt.getPrimaries(w.colorSpace),le=w.colorSpace===fs||Ce===ae?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let Pe=w.isCompressedTexture||w.image[0].isCompressedTexture,H=w.image[0]&&w.image[0].isDataTexture,ue=[];for(let ke=0;ke<6;ke++)!Pe&&!H?ue[ke]=v(w.image[ke],!0,i.maxCubemapSize):ue[ke]=H?w.image[ke].image:w.image[ke],ue[ke]=Ne(w,ue[ke]);let re=ue[0],Le=r.convert(w.format,w.colorSpace),Ae=r.convert(w.type),Ie=S(w.internalFormat,Le,Ae,w.normalized,w.colorSpace),Ke=w.isVideoTexture!==!0,ht=Te.__version===void 0||_e===!0,Re=se.dataReady,et=T(w,re);We(s.TEXTURE_CUBE_MAP,w);let ut;if(w.isDepthTexture){if(Ie=y(w.format===ds,w.type),ht)if(Ke)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,Ie,re.width,re.height);else for(let ke=0;ke<6;ke++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Ie,re.width,re.height,0,Le,Ae,null)}else if(Pe){Ke&&ht&&t.texStorage2D(s.TEXTURE_CUBE_MAP,et,Ie,re.width,re.height);for(let ke=0;ke<6;ke++){ut=ue[ke].mipmaps;for(let Lt=0;Lt<ut.length;Lt++){let mn=ut[Lt];w.format!==li?Le!==null?Ke?Re&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Lt,0,0,mn.width,mn.height,Le,mn.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Lt,Ie,mn.width,mn.height,0,mn.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ke?Re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Lt,0,0,mn.width,mn.height,Le,Ae,mn.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Lt,Ie,mn.width,mn.height,0,Le,Ae,mn.data)}}}else{if(ut=w.mipmaps,Ke&&ht){ut.length>0&&et++;let ke=Ue(ue[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,et,Ie,ke.width,ke.height)}for(let ke=0;ke<6;ke++)if(H){Ke?Re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,ue[ke].width,ue[ke].height,Le,Ae,ue[ke].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Ie,ue[ke].width,ue[ke].height,0,Le,Ae,ue[ke].data);for(let Lt=0;Lt<ut.length;Lt++){let ys=ut[Lt].image[ke].image;Ke?Re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Lt+1,0,0,ys.width,ys.height,Le,Ae,ys.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Lt+1,Ie,ys.width,ys.height,0,Le,Ae,ys.data)}}else{Ke?Re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,Le,Ae,ue[ke]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Ie,Le,Ae,ue[ke]);for(let Lt=0;Lt<ut.length;Lt++){let mn=ut[Lt];Ke?Re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Lt+1,0,0,Le,Ae,mn.image[ke]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Lt+1,Ie,Le,Ae,mn.image[ke])}}}M(w)&&w.mipmapsAutoUpdate===!0&&x(s.TEXTURE_CUBE_MAP),Te.__version=se.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function Se(L,w,$,_e,se,Te){let Ce=r.convert($.format,$.colorSpace),ae=r.convert($.type),le=S($.internalFormat,Ce,ae,$.normalized,$.colorSpace),Pe=n.get(w),H=n.get($);if(H.__renderTarget=w,!Pe.__hasExternalTextures){let ue=Math.max(1,w.width>>Te),re=Math.max(1,w.height>>Te);se===s.TEXTURE_3D||se===s.TEXTURE_2D_ARRAY?t.texImage3D(se,Te,le,ue,re,w.depth,0,Ce,ae,null):t.texImage2D(se,Te,le,ue,re,0,Ce,ae,null)}t.bindFramebuffer(s.FRAMEBUFFER,L),he(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,_e,se,H.__webglTexture,0,we(w)):(se===s.TEXTURE_2D||se>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,_e,se,H.__webglTexture,Te),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ne(L,w,$){if(s.bindRenderbuffer(s.RENDERBUFFER,L),w.depthBuffer){let _e=w.depthTexture,se=_e&&_e.isDepthTexture?_e.type:null,Te=y(w.stencilBuffer,se),Ce=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;he(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,we(w),Te,w.width,w.height):$?s.renderbufferStorageMultisample(s.RENDERBUFFER,we(w),Te,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Te,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ce,s.RENDERBUFFER,L)}else{let _e=w.textures;for(let se=0;se<_e.length;se++){let Te=_e[se],Ce=r.convert(Te.format,Te.colorSpace),ae=r.convert(Te.type),le=S(Te.internalFormat,Ce,ae,Te.normalized,Te.colorSpace);he(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,we(w),le,w.width,w.height):$?s.renderbufferStorageMultisample(s.RENDERBUFFER,we(w),le,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,le,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ce(L,w,$){let _e=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let se=n.get(w.depthTexture);se.__renderTarget=w;let Te=_e?w.depthTexture.image[0]:w.depthTexture.image;(!se.__webglTexture||Te.width!==w.width||Te.height!==w.height)&&(Te.width=w.width,Te.height=w.height,w.depthTexture.needsUpdate=!0),_e?de(w.depthTexture,0):j(w.depthTexture,0);let Ce=se.__webglTexture,ae=we(w),le=_e?s.TEXTURE_CUBE_MAP_POSITIVE_X+$:s.TEXTURE_2D,Pe=w.depthTexture.format===ds?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(w.depthTexture.format===ts)he(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Pe,le,Ce,0,ae):s.framebufferTexture2D(s.FRAMEBUFFER,Pe,le,Ce,0);else if(w.depthTexture.format===ds)he(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Pe,le,Ce,0,ae):s.framebufferTexture2D(s.FRAMEBUFFER,Pe,le,Ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function N(L){let w=n.get(L),$=L.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==L.depthTexture){let _e=L.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),_e){let se=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,_e.removeEventListener("dispose",se)};_e.addEventListener("dispose",se),w.__depthDisposeCallback=se}w.__boundDepthTexture=_e}if(L.depthTexture&&!w.__autoAllocateDepthBuffer)if($)for(let _e=0;_e<6;_e++)ce(w.__webglFramebuffer[_e],L,_e);else L.texture.mipmaps.length>0?ce(w.__webglFramebuffer[0],L,0):ce(w.__webglFramebuffer,L,0);else if($){w.__webglDepthbuffer=[];for(let _e=0;_e<6;_e++)if(t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[_e]),w.__webglDepthbuffer[_e]===void 0)w.__webglDepthbuffer[_e]=s.createRenderbuffer(),ne(w.__webglDepthbuffer[_e],L,!1);else{let se=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Te=w.__webglDepthbuffer[_e];s.bindRenderbuffer(s.RENDERBUFFER,Te),s.framebufferRenderbuffer(s.FRAMEBUFFER,se,s.RENDERBUFFER,Te)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),ne(w.__webglDepthbuffer,L,!1);else{let se=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Te=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Te),s.framebufferRenderbuffer(s.FRAMEBUFFER,se,s.RENDERBUFFER,Te)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Y(L,w,$){let _e=n.get(L);w!==void 0&&Se(_e.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),$!==void 0&&N(L)}function G(L){let w=L.texture,$=n.get(L),_e=n.get(w);L.addEventListener("dispose",F),E(L);let se=L.textures,Te=L.isWebGLCubeRenderTarget===!0,Ce=se.length>1;if(Ce||(_e.__webglTexture===void 0&&(_e.__webglTexture=s.createTexture()),_e.__version=w.version,o.memory.textures++),Te){$.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(w.mipmaps.length>0){$.__webglFramebuffer[ae]=[];for(let le=0;le<w.mipmaps.length;le++)$.__webglFramebuffer[ae][le]=s.createFramebuffer()}else $.__webglFramebuffer[ae]=s.createFramebuffer()}else{if(w.mipmaps.length>0){$.__webglFramebuffer=[];for(let ae=0;ae<w.mipmaps.length;ae++)$.__webglFramebuffer[ae]=s.createFramebuffer()}else $.__webglFramebuffer=s.createFramebuffer();if(Ce)for(let ae=0,le=se.length;ae<le;ae++){let Pe=n.get(se[ae]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=s.createTexture(),o.memory.textures++)}if(L.samples>0&&he(L)===!1){$.__webglMultisampledFramebuffer=s.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let ae=0;ae<se.length;ae++){let le=se[ae];$.__webglColorRenderbuffer[ae]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,$.__webglColorRenderbuffer[ae]);let Pe=r.convert(le.format,le.colorSpace),H=r.convert(le.type),ue=S(le.internalFormat,Pe,H,le.normalized,le.colorSpace,L.isXRRenderTarget===!0),re=we(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,re,ue,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ae,s.RENDERBUFFER,$.__webglColorRenderbuffer[ae])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&($.__webglDepthRenderbuffer=s.createRenderbuffer(),ne($.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Te){t.bindTexture(s.TEXTURE_CUBE_MAP,_e.__webglTexture),We(s.TEXTURE_CUBE_MAP,w);for(let ae=0;ae<6;ae++)if(w.mipmaps.length>0)for(let le=0;le<w.mipmaps.length;le++)Se($.__webglFramebuffer[ae][le],L,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ae,le);else Se($.__webglFramebuffer[ae],L,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);M(w)?x(s.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(Ce){for(let ae=0,le=se.length;ae<le;ae++){let Pe=se[ae],H=n.get(Pe),ue=s.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ue=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ue,H.__webglTexture),We(ue,Pe),Se($.__webglFramebuffer,L,Pe,s.COLOR_ATTACHMENT0+ae,ue,0),M(Pe)&&x(ue)}t.unbindTexture()}else{let ae=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ae=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ae,_e.__webglTexture),We(ae,w),w.mipmaps.length>0)for(let le=0;le<w.mipmaps.length;le++)Se($.__webglFramebuffer[le],L,w,s.COLOR_ATTACHMENT0,ae,le);else Se($.__webglFramebuffer,L,w,s.COLOR_ATTACHMENT0,ae,0);M(w)?x(ae):w.mipmaps.length>0&&s.texParameteri(ae,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&N(L)}function P(L){let w=L.textures;for(let $=0,_e=w.length;$<_e;$++){let se=w[$];if(M(se)&&se.mipmapsAutoUpdate===!0){let Te=b(L),Ce=n.get(se).__webglTexture;t.bindTexture(Te,Ce),x(Te),t.unbindTexture()}}}let Me=[];function ye(L){if(L.samples>0){if(he(L)===!1){let w=L.textures,$=L.width,_e=L.height,se=s.COLOR_BUFFER_BIT,Te=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ce=n.get(L),ae=w.length>1;if(ae)for(let Pe=0;Pe<w.length;Pe++)t.bindFramebuffer(s.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ce.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Pe=0;Pe<w.length;Pe++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(se|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(se|=s.STENCIL_BUFFER_BIT)),ae){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ce.__webglColorRenderbuffer[Pe]);let H=n.get(w[Pe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,H,0)}s.blitFramebuffer(0,0,$,_e,0,0,$,_e,se,s.NEAREST),l===!0&&(Me.length=0,Me.push(s.COLOR_ATTACHMENT0+Pe),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Me.push(Te),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Me))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ae)for(let Pe=0;Pe<w.length;Pe++){t.bindFramebuffer(s.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.RENDERBUFFER,Ce.__webglColorRenderbuffer[Pe]);let H=n.get(w[Pe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ce.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.TEXTURE_2D,H,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let w=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function we(L){return Math.min(i.maxSamples,L.samples)}function he(L){let w=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Xe(L){let w=o.render.frame;u.get(L)!==w&&(u.set(L,w),L.update())}function Ne(L,w){let $=L.colorSpace,_e=L.format,se=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||$!==Nn&&$!==fs&&(pt.getTransfer($)===Pt?(_e!==li||se!==_n)&&$e("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):st("WebGLTextures: Unsupported texture color space:",$)),w}function Ue(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=q,this.resetTextureUnits=Q,this.getTextureUnits=D,this.setTextureUnits=X,this.setTexture2D=j,this.setTexture2DArray=oe,this.setTexture3D=pe,this.setTextureCube=de,this.rebindTextures=Y,this.setupRenderTarget=G,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=N,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=he,this.dispose=V}function jM(s,e){function t(n,i=fs){let r,o=pt.getTransfer(i);if(n===_n)return s.UNSIGNED_BYTE;if(n===Mc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===bc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Zh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Kh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===qh)return s.BYTE;if(n===Yh)return s.SHORT;if(n===xo)return s.UNSIGNED_SHORT;if(n===yc)return s.INT;if(n===bi)return s.UNSIGNED_INT;if(n===ti)return s.FLOAT;if(n===zt)return s.HALF_FLOAT;if(n===Jh)return s.ALPHA;if(n===$h)return s.RGB;if(n===li)return s.RGBA;if(n===ts)return s.DEPTH_COMPONENT;if(n===ds)return s.DEPTH_STENCIL;if(n===Ns)return s.RED;if(n===Sc)return s.RED_INTEGER;if(n===Us)return s.RG;if(n===Tc)return s.RG_INTEGER;if(n===wc)return s.RGBA_INTEGER;if(n===Ia||n===Pa||n===La||n===Da)if(o===Pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ia)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ia)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Pa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Da)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ac||n===Ec||n===Rc||n===Cc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ac)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ec)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Rc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Cc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ic||n===Pc||n===Lc||n===Dc||n===Nc||n===Na||n===Uc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ic||n===Pc)return o===Pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Lc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Dc)return r.COMPRESSED_R11_EAC;if(n===Nc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Na)return r.COMPRESSED_RG11_EAC;if(n===Uc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Fc||n===Oc||n===Bc||n===zc||n===kc||n===Vc||n===Gc||n===Hc||n===Wc||n===Xc||n===qc||n===Yc||n===Zc||n===Kc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Oc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Bc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===zc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===kc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Vc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Gc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Hc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===qc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Yc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Zc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Kc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Jc||n===$c||n===jc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Jc)return o===Pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$c)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Qc||n===eu||n===Ua||n===tu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Qc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===eu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ua)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===tu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===br?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var QM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,eb=`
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

}`,Md=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ha(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ge({vertexShader:QM,fragmentShader:eb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ze(new Ht(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bd=class extends Ii{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,p=null,_=typeof XRWebGLBinding<"u",g=new Md,m={},v=t.getContextAttributes(),M=null,x=null,b=[],S=[],y=new be,T=null,E=null,C=new en;C.viewport=new Ct;let I=new en;I.viewport=new Ct;let F=[C,I],O=new gc,A=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let j=b[k];return j===void 0&&(j=new so,b[k]=j),j.getTargetRaySpace()},this.getControllerGrip=function(k){let j=b[k];return j===void 0&&(j=new so,b[k]=j),j.getGripSpace()},this.getHand=function(k){let j=b[k];return j===void 0&&(j=new so,b[k]=j),j.getHandSpace()};function z(k){let j=S.indexOf(k.inputSource);if(j===-1)return;let oe=b[j];oe!==void 0&&(oe.update(k.inputSource,k.frame,c||o),oe.dispatchEvent({type:k.type,data:k.inputSource}))}function U(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",U),i.removeEventListener("inputsourceschange",J);for(let k=0;k<b.length;k++){let j=S[k];j!==null&&(S[k]=null,b[k].disconnect(j))}A=null,V=null,g.reset();for(let k in m)delete m[k];if(e.setRenderTarget(M),d=null,f=null,h=null,i=null,x=null,q.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(y.width,y.height,!1),E!==null){let k=E.camera;k.fov=E.fov,k.zoom=E.zoom,k.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&$e("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,n.isPresenting===!0&&$e("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(k){if(i=k,i!==null){if(M=e.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",U),i.addEventListener("inputsourceschange",J),v.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(y),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,pe=null,de=null;v.depth&&(de=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=v.stencil?ds:ts,pe=v.stencil?br:bi);let fe={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(fe),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new Gt(f.textureWidth,f.textureHeight,{format:li,type:_n,depthTexture:new is(f.textureWidth,f.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let oe={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,oe),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Gt(d.framebufferWidth,d.framebufferHeight,{format:li,type:_n,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),q.setContext(i),q.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function J(k){for(let j=0;j<k.removed.length;j++){let oe=k.removed[j],pe=S.indexOf(oe);pe>=0&&(S[pe]=null,b[pe].disconnect(oe))}for(let j=0;j<k.added.length;j++){let oe=k.added[j],pe=S.indexOf(oe);if(pe===-1){for(let fe=0;fe<b.length;fe++)if(fe>=S.length){S.push(oe),pe=fe;break}else if(S[fe]===null){S[fe]=oe,pe=fe;break}if(pe===-1)break}let de=b[pe];de&&de.connect(oe)}}function Z(k,j){j===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(j.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(i===null)return;let j=k.near,oe=k.far;g.texture!==null&&(g.depthNear>0&&(j=g.depthNear),g.depthFar>0&&(oe=g.depthFar)),O.near=I.near=C.near=j,O.far=I.far=C.far=oe,(A!==O.near||V!==O.far)&&(i.updateRenderState({depthNear:O.near,depthFar:O.far}),A=O.near,V=O.far),O.layers.mask=k.layers.mask|6,C.layers.mask=O.layers.mask&-5,I.layers.mask=O.layers.mask&-3;let pe=k.parent,de=O.cameras;Z(O,pe);for(let fe=0;fe<de.length;fe++)Z(de[fe],pe);O.projectionMatrix.copy(C.projectionMatrix),O.projectionMatrixInverse.copy(C.projectionMatrixInverse),E===null&&k.isPerspectiveCamera&&(E={camera:k,fov:k.fov,zoom:k.zoom}),Q(k,O,pe)};function Q(k,j,oe){oe===null?k.matrix.copy(j.matrixWorld):(k.matrix.copy(oe.matrixWorld),k.matrix.invert(),k.matrix.multiply(j.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(j.projectionMatrix),k.projectionMatrixInverse.copy(j.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=ur*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(k){l=k,f!==null&&(f.fixedFoveation=k),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=k)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(O)},this.getCameraTexture=function(k){return m[k]};let D=null;function X(k,j){if(u=j.getViewerPose(c||o),p=j,u!==null){let oe=u.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let pe=!1;oe.length!==O.cameras.length&&(O.cameras.length=0,pe=!0);for(let Be=0;Be<oe.length;Be++){let We=oe[Be],Oe=null;if(d!==null)Oe=d.getViewport(We);else{let me=h.getViewSubImage(f,We);Oe=me.viewport,Be===0&&(e.setRenderTargetTextures(x,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(x))}let K=F[Be];K===void 0&&(K=new en,K.layers.enable(Be),K.viewport=new Ct,F[Be]=K),K.matrix.fromArray(We.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(We.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),Be===0&&(O.matrix.copy(K.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),pe===!0&&O.cameras.push(K)}let de=i.enabledFeatures;if(de&&de.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let Be=h.getDepthInformation(oe[0]);Be&&Be.isValid&&Be.texture&&g.init(Be,i.renderState)}if(de&&de.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let Be=0;Be<oe.length;Be++){let We=oe[Be].camera;if(We){let Oe=m[We];Oe||(Oe=new ha,m[We]=Oe);let K=h.getCameraImage(We);Oe.sourceTexture=K}}}}for(let oe=0;oe<b.length;oe++){let pe=S[oe],de=b[oe];pe!==null&&de!==void 0&&de.update(pe,j,c||o)}D&&D(k,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),p=null}let q=new qm;q.setAnimationLoop(X),this.setAnimationLoop=function(k){D=k},this.dispose=function(){}}},tb=new nt,ng=new rt;ng.set(-1,0,0,0,1,0,0,0,1);function nb(s,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,cd(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,v,M,x){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,x)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,v,M):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===an&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===an&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=e.get(m),M=v.envMap,x=v.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(tb.makeRotationFromEuler(x)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(ng),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=M*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,v){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===an&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){let v=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function ib(s,e,t,n){let i={},r={};function o(v,M){let x=M.program;n.uniformBlockBinding(v,x,i[v.id])}function a(v,M){let x=i[v.id];x===void 0&&(p(v),x=l(v),i[v.id]=x,v.addEventListener("dispose",g));let b=M.program;n.updateUBOMapping(v,b);let S=e.render.frame;r[v.id]!==S&&(c(v),r[v.id]=S)}function l(v){let M=s.createBuffer(),x=v.__size,b=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,x,b),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function c(v){let M=i[v.id],x=v.uniforms,b=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let S=0,y=x.length;S<y;S++){let T=x[S];if(Array.isArray(T))for(let E=0,C=T.length;E<C;E++)u(T[E],S,E,b);else u(T,S,0,b)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(v,M,x,b){if(f(v,M,x,b)===!0){let S=v.__offset,y=v.value;if(Array.isArray(y)){let T=0;for(let E=0;E<y.length;E++){let C=y[E],I=_(C,!0);h(C,v.__data,T),T+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else h(y,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,S,v.__data)}}function h(v,M,x){typeof v=="number"||typeof v=="boolean"?M[x]=v:v.isMatrix3?(M[x]=v.elements[0],M[x+1]=v.elements[1],M[x+2]=v.elements[2],M[x+3]=0,M[x+4]=v.elements[3],M[x+5]=v.elements[4],M[x+6]=v.elements[5],M[x+7]=0,M[x+8]=v.elements[6],M[x+9]=v.elements[7],M[x+10]=v.elements[8],M[x+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-x),x):v.toArray(M,x)}function f(v,M,x,b){let S=v.value,y=M+"_"+x;if(Array.isArray(S)){b[y]===void 0&&(b[y]=[]);let T=b[y],E=!1;for(let C=0;C<S.length;C++)d(S[C],T,C)===!0&&(E=!0);return E}return d(S,b,y)}function d(v,M,x){if(M[x]===void 0)return typeof v=="number"||typeof v=="boolean"?M[x]=v:ArrayBuffer.isView(v)?M[x]=v.slice():M[x]=v.clone(),!0;{let b=M[x];if(typeof v=="number"||typeof v=="boolean"){if(b!==v)return M[x]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(b.equals(v)===!1)return b.copy(v),!0}}return!1}function p(v){let M=v.uniforms,x=0,b=16;for(let y=0,T=M.length;y<T;y++){let E=Array.isArray(M[y])?M[y]:[M[y]];for(let C=0,I=E.length;C<I;C++){let F=E[C],O=Array.isArray(F.value)?F.value:[F.value],A=Array.isArray(M[y])||Array.isArray(F.value),V=x;for(let U=0,J=O.length;U<J;U++){let Z=O[U],Q=_(Z,A),D=x%b,X=D%Q.boundary,q=D+X;x+=X,q!==0&&b-q<Q.storage&&(x+=b-q),U===0&&(V=x),x+=Q.storage}let z=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new z((x-V)/Float32Array.BYTES_PER_ELEMENT),F.__offset=V}}let S=x%b;return S>0&&(x+=b-S),v.__size=x,v.__cache={},this}function _(v,M){let x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=16,x.storage=48):v.isMatrix4?(x.boundary=16,x.storage=64):v.isTexture?$e("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(x.boundary=16,x.storage=v.byteLength):$e("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function g(v){let M=v.target;M.removeEventListener("dispose",g),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function m(){for(let v in i)s.deleteBuffer(i[v]);i={},r={}}return{bind:o,update:a,dispose:m}}var sb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),zi=null;function rb(){return zi===null&&(zi=new Is(sb,16,16,Us,zt),zi.name="DFG_LUT",zi.minFilter=Vt,zi.magFilter=Vt,zi.wrapS=oi,zi.wrapT=oi,zi.generateMipmaps=!1,zi.needsUpdate=!0),zi}var ou=class{constructor(e={}){let{canvas:t=pm(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=_n}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let _=d,g=new Set([wc,Tc,Sc]),m=new Set([_n,bi,xo,br,Mc,bc]),v=new Uint32Array(4),M=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},b=null,S=null,y=[],T=[],E=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,I=!1,F=null,O=null,A=null,V=null;this._outputColorSpace=ln;let z=0,U=0,J=null,Z=-1,Q=null,D=new Ct,X=new Ct,q=null,k=new ge(0),j=0,oe=t.width,pe=t.height,de=1,fe=null,at=null,Be=new Ct(0,0,oe,pe),We=new Ct(0,0,oe,pe),Oe=!1,K=new Li,me=new $l,xe=!1,Ee=!1,Se=new nt,ne=new B,ce=new Ct,N={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Y=!1;function G(){return J===null?de:1}let P=n;function Me(R,W){return t.getContext(R,W)}let ye,we,he,Xe,Ne,Ue,L,w,$,_e,se,Te,Ce,ae,le,Pe,H,ue,re,Le,Ae,Ie,Ke;try{let R={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",et,!1),t.addEventListener("webglcontextrestored",ut,!1),t.addEventListener("webglcontextcreationerror",ke,!1),P===null){let W="webgl2";if(P=Me(W,R),P===null)throw Me(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ht()}catch(R){throw t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",ut,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),st("WebGLRenderer: "+R.message),R}function ht(){ye=new gy(P),ye.init(),Ae=new jM(P,ye),we=new ry(P,ye,e,Ae),he=new JM(P,ye),we.reversedDepthBuffer&&f&&he.buffers.depth.setReversed(!0),O=P.createFramebuffer(),A=P.createFramebuffer(),V=P.createFramebuffer(),Xe=new _y(P),Ne=new FM,Ue=new $M(P,ye,he,Ne,we,Ae,Xe),L=new my(C),w=new Mv(P),Ie=new iy(P,w),$=new xy(P,w,Xe,Ie),_e=new My(P,$,w,Ie,Xe),ue=new yy(P,we,Ue),le=new oy(Ne),se=new UM(C,L,ye,we,Ie,le),Te=new nb(C,Ne),Ce=new BM,ae=new WM(ye),H=new ny(C,L,he,_e,p,l),Pe=new KM(C,_e,we),Ke=new ib(P,Xe,we,he),re=new sy(P,ye,Xe),Le=new vy(P,ye,Xe),Xe.programs=se.programs,C.capabilities=we,C.extensions=ye,C.properties=Ne,C.renderLists=Ce,C.shadowMap=Pe,C.state=he,C.info=Xe}_!==_n&&(E=new Sy(_,t.width,t.height,a,i,r));let Re=new bd(C,P);this.xr=Re,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let R=ye.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ye.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(R){R!==void 0&&(de=R,this.setSize(oe,pe,!1))},this.getSize=function(R){return R.set(oe,pe)},this.setSize=function(R,W,ie=!0){if(Re.isPresenting){$e("WebGLRenderer: Can't change size while VR device is presenting.");return}oe=R,pe=W,t.width=Math.floor(R*de),t.height=Math.floor(W*de),ie===!0&&(t.style.width=R+"px",t.style.height=W+"px"),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,R,W)},this.getDrawingBufferSize=function(R){return R.set(oe*de,pe*de).floor()},this.setDrawingBufferSize=function(R,W,ie){oe=R,pe=W,de=ie,t.width=Math.floor(R*ie),t.height=Math.floor(W*ie),this.setViewport(0,0,R,W)},this.setEffects=function(R){if(_===_n){st("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let W=0;W<R.length;W++)if(R[W].isOutputPass===!0){$e("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(D)},this.getViewport=function(R){return R.copy(Be)},this.setViewport=function(R,W,ie,ee){R.isVector4?Be.set(R.x,R.y,R.z,R.w):Be.set(R,W,ie,ee),he.viewport(D.copy(Be).multiplyScalar(G()).round())},this.getScissor=function(R){return R.copy(We)},this.setScissor=function(R,W,ie,ee){R.isVector4?We.set(R.x,R.y,R.z,R.w):We.set(R,W,ie,ee),he.scissor(X.copy(We).multiplyScalar(G()).round())},this.getScissorTest=function(){return Oe},this.setScissorTest=function(R){he.setScissorTest(Oe=R)},this.setOpaqueSort=function(R){fe=R},this.setTransparentSort=function(R){at=R},this.getClearColor=function(R){return R.copy(H.getClearColor())},this.setClearColor=function(){H.setClearColor(...arguments)},this.getClearAlpha=function(){return H.getClearAlpha()},this.setClearAlpha=function(){H.setClearAlpha(...arguments)},this.clear=function(R=!0,W=!0,ie=!0){let ee=0;if(R){let te=!1;if(J!==null){let Fe=J.texture.format;te=g.has(Fe)}if(te){let Fe=J.texture.type,qe=m.has(Fe),De=H.getClearColor(),He=H.getClearAlpha(),Je=De.r,lt=De.g,vt=De.b;qe?(v[0]=Je,v[1]=lt,v[2]=vt,v[3]=He,P.clearBufferuiv(P.COLOR,0,v)):(M[0]=Je,M[1]=lt,M[2]=vt,M[3]=He,P.clearBufferiv(P.COLOR,0,M))}else ee|=P.COLOR_BUFFER_BIT}W&&(ee|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ie&&(ee|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee!==0&&P.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),F=R},this.dispose=function(){t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",ut,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),H.dispose(),Ce.dispose(),ae.dispose(),Ue.dispose(),Ne.dispose(),L.dispose(),_e.dispose(),$.dispose(),Ie.dispose(),Ke.dispose(),se.dispose(),Re.dispose(),Re.removeEventListener("sessionstart",Df),Re.removeEventListener("sessionend",Nf),Qs.stop()};function et(R){R.preventDefault(),Qo("WebGLRenderer: Context Lost."),I=!0}function ut(){Qo("WebGLRenderer: Context Restored."),I=!1;let R=Xe.autoReset,W=Pe.enabled,ie=Pe.autoUpdate,ee=Pe.needsUpdate,te=Pe.type;ht(),Xe.autoReset=R,Pe.enabled=W,Pe.autoUpdate=ie,Pe.needsUpdate=ee,Pe.type=te}function ke(R){st("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Lt(R){let W=R.target;W.removeEventListener("dispose",Lt),mn(W)}function mn(R){ys(R),Ne.remove(R)}function ys(R){let W=Ne.get(R).programs;W!==void 0&&(W.forEach(function(ie){se.releaseProgram(ie)}),R.isShaderMaterial&&se.releaseShaderCache(R))}this.renderBufferDirect=function(R,W,ie,ee,te,Fe){W===null&&(W=N);let qe=te.isMesh&&te.matrixWorld.determinantAffine()<0,De=H0(R,W,ie,ee,te);he.setMaterial(ee,qe);let He=ie.index,Je=1;if(ee.wireframe===!0){if(He=$.getWireframeAttribute(ie),He===void 0)return;Je=2}let lt=ie.drawRange,vt=ie.attributes.position,Ye=lt.start*Je,_t=(lt.start+lt.count)*Je;Fe!==null&&(Ye=Math.max(Ye,Fe.start*Je),_t=Math.min(_t,(Fe.start+Fe.count)*Je)),He!==null?(Ye=Math.max(Ye,0),_t=Math.min(_t,He.count)):vt!=null&&(Ye=Math.max(Ye,0),_t=Math.min(_t,vt.count));let sn=_t-Ye;if(sn<0||sn===1/0)return;Ie.setup(te,ee,De,ie,He);let Bt,Ut=re;if(He!==null&&(Bt=w.get(He),Ut=Le,Ut.setIndex(Bt)),te.isMesh)ee.wireframe===!0?(he.setLineWidth(ee.wireframeLinewidth*G()),Ut.setMode(P.LINES)):Ut.setMode(P.TRIANGLES);else if(te.isLine){let wn=ee.linewidth;wn===void 0&&(wn=1),he.setLineWidth(wn*G()),te.isLineSegments?Ut.setMode(P.LINES):te.isLineLoop?Ut.setMode(P.LINE_LOOP):Ut.setMode(P.LINE_STRIP)}else te.isPoints?Ut.setMode(P.POINTS):te.isSprite&&Ut.setMode(P.TRIANGLES);if(te.isBatchedMesh)if(ye.get("WEBGL_multi_draw"))Ut.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{let wn=te._multiDrawStarts,Ze=te._multiDrawCounts,Ln=te._multiDrawCount,Rt=He?w.get(He).bytesPerElement:1,er=Ne.get(ee).currentProgram.getUniforms();for(let An=0;An<Ln;An++)er.setValue(P,"_gl_DrawID",An),Ut.render(wn[An]/Rt,Ze[An])}else if(te.isInstancedMesh)Ut.renderInstances(Ye,sn,te.count);else if(ie.isInstancedBufferGeometry){let wn=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,Ze=Math.min(ie.instanceCount,wn);Ut.renderInstances(Ye,sn,Ze)}else Ut.render(Ye,sn)};function Lf(R,W,ie,ee){F!==null&&R.isNodeMaterial&&F.setObject(ee,R),xe===!0&&le.setState(R,ie,!1),R.transparent===!0&&R.side===tt&&R.forceSinglePass===!1?(R.side=an,R.needsUpdate=!0,Oo(R,W,ee),R.side=Oi,R.needsUpdate=!0,Oo(R,W,ee),R.side=tt):Oo(R,W,ee)}this.compile=function(R,W,ie=null){ie===null&&(ie=R),F!==null&&F.renderStart(R,W,ie),S=ae.get(ie),S.init(W),T.push(S),ie.traverseVisible(function(te){te.isLight&&te.layers.test(W.layers)&&(S.pushLight(te),te.castShadow&&S.pushShadow(te))}),R!==ie&&R.traverseVisible(function(te){te.isLight&&te.layers.test(W.layers)&&(S.pushLight(te),te.castShadow&&S.pushShadow(te))}),S.setupLights(),F!==null&&F.updateLights(S.state.lightsArray),Ee=this.localClippingEnabled,xe=le.init(this.clippingPlanes,Ee),xe===!0&&le.setGlobalState(this.clippingPlanes,W),F!==null&&Pe.render(S.state.shadowsArray,ie,W);let ee=new Set;return R.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;let Fe=te.material;if(Fe)if(Array.isArray(Fe))for(let qe=0;qe<Fe.length;qe++){let De=Fe[qe];Lf(De,ie,W,te),ee.add(De)}else Lf(Fe,ie,W,te),ee.add(Fe)}),S=T.pop(),F!==null&&F.renderEnd(),ee},this.compileAsync=function(R,W,ie=null){let ee=this.compile(R,W,ie);return new Promise(te=>{function Fe(){if(ee.forEach(function(qe){let He=Ne.get(qe).currentProgram;(He===void 0||He.isReady())&&ee.delete(qe)}),ee.size===0){te(R);return}setTimeout(Fe,10)}ye.get("KHR_parallel_shader_compile")!==null?Fe():setTimeout(Fe,10)})};let Vu=null;function V0(R){Vu&&Vu(R)}function Df(){Qs.stop()}function Nf(){Qs.start()}let Qs=new qm;Qs.setAnimationLoop(V0),typeof self<"u"&&Qs.setContext(self),this.setAnimationLoop=function(R){Vu=R,Re.setAnimationLoop(R),R===null?Qs.stop():Qs.start()},Re.addEventListener("sessionstart",Df),Re.addEventListener("sessionend",Nf),this.render=function(R,W){if(W!==void 0&&W.isCamera!==!0){st("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;F!==null&&F.renderStart(R,W);let ie=Re.enabled===!0&&Re.isPresenting===!0,ee=E!==null&&(J===null||ie)&&E.begin(C,J);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),Re.enabled===!0&&Re.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(Re.cameraAutoUpdate===!0&&Re.updateCamera(W),W=Re.getCamera()),R.isScene===!0&&R.onBeforeRender(C,R,W,J),S=ae.get(R,T.length),S.init(W),S.state.textureUnits=Ue.getTextureUnits(),T.push(S),Se.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?me.setFromArrayCamera(W):K.setFromProjectionMatrix(Se,ai,W.reversedDepth),Ee=this.localClippingEnabled,xe=le.init(this.clippingPlanes,Ee),b=Ce.get(R,y.length),b.init(),y.push(b),this.info.render.frame++,Re.enabled===!0&&Re.isPresenting===!0){let qe=C.xr.getDepthSensingMesh();qe!==null&&Gu(qe,W,-1/0,C.sortObjects)}Gu(R,W,0,C.sortObjects),b.finish(),F!==null&&F.updateLights(S.state.lightsArray),C.sortObjects===!0&&b.sort(fe,at),Y=Re.enabled===!1||Re.isPresenting===!1||Re.hasDepthSensing()===!1,Y&&H.addToRenderList(b,R),this.info.autoReset===!0&&this.info.reset(),xe===!0&&le.beginShadows();let te=S.state.shadowsArray;if(Pe.render(te,R,W),xe===!0&&le.endShadows(),(ee&&E.hasRenderPass())===!1){let qe=b.opaque,De=b.transmissive;if(S.setupLights(),W.isArrayCamera){let He=W.cameras;if(De.length>0)for(let Je=0,lt=He.length;Je<lt;Je++){let vt=He[Je];Ff(qe,De,R,vt)}Y&&H.render(R);for(let Je=0,lt=He.length;Je<lt;Je++){let vt=He[Je];Uf(b,R,vt,vt.viewport)}}else De.length>0&&Ff(qe,De,R,W),Y&&H.render(R),Uf(b,R,W)}J!==null&&U===0&&(Ue.updateMultisampleRenderTarget(J),Ue.updateRenderTargetMipmap(J)),ee&&E.end(C),R.isScene===!0&&R.onAfterRender(C,R,W),Ie.resetDefaultState(),Z=-1,Q=null,T.pop(),T.length>0?(S=T[T.length-1],Ue.setTextureUnits(S.state.textureUnits),xe===!0&&le.setGlobalState(C.clippingPlanes,S.state.camera)):S=null,y.pop(),y.length>0?b=y[y.length-1]:b=null,F!==null&&F.renderEnd()};function Gu(R,W,ie,ee){if(R.visible===!1)return;if(R.layers.test(W.layers)){if(R.isGroup)ie=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(W);else if(R.isLight)S.pushLight(R),R.castShadow&&S.pushShadow(R);else if(R.isSprite){let qe=W.isArrayCamera?me:K;if(!R.frustumCulled||R.intersectsFrustum(qe)){ee&&ce.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Se);let De=_e.update(R),He=R.material;He.visible&&b.push(R,De,He,ie,ce.z,null,W)}}else if(R.isMesh||R.isLine||R.isPoints){let qe=W.isArrayCamera?me:K;if(!R.frustumCulled||R.intersectsFrustum(qe)){let De=_e.update(R),He=R.material;if(ee&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ce.copy(R.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),ce.copy(De.boundingSphere.center)),ce.applyMatrix4(R.matrixWorld).applyMatrix4(Se)),Array.isArray(He)){let Je=De.groups;for(let lt=0,vt=Je.length;lt<vt;lt++){let Ye=Je[lt],_t=He[Ye.materialIndex];_t&&_t.visible&&b.push(R,De,_t,ie,ce.z,Ye,W)}}else He.visible&&b.push(R,De,He,ie,ce.z,null,W)}}}let Fe=R.children;for(let qe=0,De=Fe.length;qe<De;qe++)Gu(Fe[qe],W,ie,ee)}function Uf(R,W,ie,ee){let{opaque:te,transmissive:Fe,transparent:qe}=R;S.setupLightsView(ie),xe===!0&&le.setGlobalState(C.clippingPlanes,ie),ee&&he.viewport(D.copy(ee)),te.length>0&&hl(te,W,ie),Fe.length>0&&hl(Fe,W,ie),qe.length>0&&hl(qe,W,ie),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function Ff(R,W,ie,ee){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[ee.id]===void 0){let Ye=ye.has("EXT_color_buffer_half_float")||ye.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[ee.id]=new Gt(1,1,{generateMipmaps:!0,type:Ye?zt:_n,minFilter:Sn,samples:Math.max(4,we.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pt.workingColorSpace})}let Fe=S.state.transmissionRenderTarget[ee.id],qe=ee.viewport||D;Fe.setSize(qe.z*C.transmissionResolutionScale,qe.w*C.transmissionResolutionScale);let De=C.getRenderTarget(),He=C.getActiveCubeFace(),Je=C.getActiveMipmapLevel();C.setRenderTarget(Fe),C.getClearColor(k),j=C.getClearAlpha(),j<1&&C.setClearColor(16777215,.5),C.clear(),Y&&H.render(ie);let lt=C.toneMapping;C.toneMapping=Bi;let vt=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),S.setupLightsView(ee),xe===!0&&le.setGlobalState(C.clippingPlanes,ee),hl(R,ie,ee),Ue.updateMultisampleRenderTarget(Fe),Ue.updateRenderTargetMipmap(Fe),ye.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let _t=0,sn=W.length;_t<sn;_t++){let Bt=W[_t],{object:Ut,geometry:wn,material:Ze,group:Ln}=Bt;if(Ze.side===tt&&Ut.layers.test(ee.layers)){let Rt=Ze.side;Ze.side=an,Ze.needsUpdate=!0,Of(Ut,ie,ee,wn,Ze,Ln),Ze.side=Rt,Ze.needsUpdate=!0,Ye=!0}}Ye===!0&&(Ue.updateMultisampleRenderTarget(Fe),Ue.updateRenderTargetMipmap(Fe))}C.setRenderTarget(De,He,Je),C.setClearColor(k,j),vt!==void 0&&(ee.viewport=vt),C.toneMapping=lt}function hl(R,W,ie){let ee=W.isScene===!0?W.overrideMaterial:null;for(let te=0,Fe=R.length;te<Fe;te++){let qe=R[te],{object:De,geometry:He,group:Je}=qe,lt=qe.material;lt.allowOverride===!0&&ee!==null&&(lt=ee),De.layers.test(ie.layers)&&Of(De,W,ie,He,lt,Je)}}function Of(R,W,ie,ee,te,Fe){F!==null&&te.isNodeMaterial&&F.setObject(R,te),R.onBeforeRender(C,W,ie,ee,te,Fe),R.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),te.onBeforeRender(C,W,ie,ee,R,Fe),te.transparent===!0&&te.side===tt&&te.forceSinglePass===!1?(te.side=an,te.needsUpdate=!0,C.renderBufferDirect(ie,W,ee,te,R,Fe),te.side=Oi,te.needsUpdate=!0,C.renderBufferDirect(ie,W,ee,te,R,Fe),te.side=tt):C.renderBufferDirect(ie,W,ee,te,R,Fe),R.onAfterRender(C,W,ie,ee,te,Fe)}function Bf(R){let W=0;for(let ie of R)ie.texture!==null&&W++;return W}function Oo(R,W,ie){W.isScene!==!0&&(W=N);let ee=Ne.get(R),te=S.state.lights,Fe=S.state.shadowsArray,qe=te.state.version,De=se.getParameters(R,te.state,Fe,W,ie,S.state.lightProbeGridArray),He=se.getProgramCacheKey(De),Je=ee.programs;ee.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?W.environment:null,ee.fog=W.fog;let lt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;ee.envMap=L.get(R.envMap||ee.environment,lt),ee.envMapRotation=ee.environment!==null&&R.envMap===null?W.environmentRotation:R.envMapRotation,Je===void 0&&(R.addEventListener("dispose",Lt),Je=new Map,ee.programs=Je,ee.programVariants=new Map);let vt=Je.get(He);if(vt!==void 0){if(ee.currentProgram===vt&&ee.lightsStateVersion===qe)return kf(R,De),vt}else De.uniforms=se.getUniforms(R),F!==null&&R.isNodeMaterial&&F.build(R,ie,De),R.onBeforeCompile(De,C),vt=se.acquireProgram(De,He),Je.set(He,vt),ee.uniforms=De.uniforms;let Ye=ee.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ye.clippingPlanes=le.uniform),kf(R,De),ee.needsLights=X0(R),ee.lightsStateVersion=qe,ee.needsLights&&(Ye.ambientLightColor.value=te.state.ambient,Ye.lightProbe.value=te.state.probe,Ye.sunLights.value=te.state.sun,Ye.sunLightShadows.value=te.state.sunShadow,Ye.directionalLights.value=te.state.directional,Ye.directionalLightShadows.value=te.state.directionalShadow,Ye.spotLights.value=te.state.spot,Ye.spotLightShadows.value=te.state.spotShadow,Ye.rectAreaLights.value=te.state.rectArea,Ye.ltc_1.value=te.state.rectAreaLTC1,Ye.ltc_2.value=te.state.rectAreaLTC2,Ye.pointLights.value=te.state.point,Ye.pointLightShadows.value=te.state.pointShadow,Ye.hemisphereLights.value=te.state.hemi,Ye.sunShadowMatrix.value=te.state.sunShadowMatrix,Ye.sunShadowCascade.value=te.state.sunShadowCascade,Ye.directionalShadowMatrix.value=te.state.directionalShadowMatrix,Ye.spotLightMatrix.value=te.state.spotLightMatrix,Ye.spotLightMap.value=te.state.spotLightMap,Ye.pointShadowMatrix.value=te.state.pointShadowMatrix),ee.numLightProbeGrids=Bf(S.state.lightProbeGridArray),ee.currentProgram=vt,ee.uniformsList=null,vt}function G0(R,W,ie,ee,te){let Fe=Ne.get(R),qe=Fe.currentProgram.id+","+ee+","+te,De=Fe.programVariants.get(qe);return De===void 0?(De=Oo(R,W,ie),Fe.programVariants.set(qe,De)):(Fe.currentProgram=De,Fe.uniformsList=null,Fe.outputColorSpace=ee,Fe.toneMapping=te),De}function zf(R){if(R.uniformsList===null){let W=R.currentProgram.getUniforms();R.uniformsList=_o.seqWithValue(W.seq,R.uniforms)}return R.uniformsList}function kf(R,W){let ie=Ne.get(R);ie.outputColorSpace=W.outputColorSpace,ie.batching=W.batching,ie.batchingColor=W.batchingColor,ie.instancing=W.instancing,ie.instancingColor=W.instancingColor,ie.instancingMorph=W.instancingMorph,ie.skinning=W.skinning,ie.morphTargets=W.morphTargets,ie.morphNormals=W.morphNormals,ie.morphColors=W.morphColors,ie.morphTargetsCount=W.morphTargetsCount,ie.numClippingPlanes=W.numClippingPlanes,ie.numIntersection=W.numClipIntersection,ie.vertexAlphas=W.vertexAlphas,ie.vertexTangents=W.vertexTangents,ie.toneMapping=W.toneMapping}function H0(R,W,ie,ee,te){W.isScene!==!0&&(W=N),Ue.resetTextureUnits();let Fe=W.fog,qe=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial?W.environment:null,De=J===null?C.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:pt.workingColorSpace,He=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial&&!ee.envMap||ee.isMeshPhongMaterial&&!ee.envMap,Je=L.get(ee.envMap||qe,He),lt=ee.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,vt=!!ie.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),Ye=!!ie.morphAttributes.position,_t=!!ie.morphAttributes.normal,sn=!!ie.morphAttributes.color,Bt=Bi;ee.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Bt=C.toneMapping);let Ut=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,wn=Ut!==void 0?Ut.length:0,Ze=Ne.get(ee),Ln=S.state.lights;if(xe===!0&&(Ee===!0||R!==Q)){let Yt=R===Q&&ee.id===Z;le.setState(ee,R,Yt)}let Rt=!1,er=!1;ee.version===Ze.__version?Ze.needsLights&&Ze.lightsStateVersion!==Ln.state.version||te.isBatchedMesh&&Ze.batching===!1||!te.isBatchedMesh&&Ze.batching===!0||te.isBatchedMesh&&Ze.batchingColor===!0&&te._colorsTexture===null||te.isBatchedMesh&&Ze.batchingColor===!1&&te._colorsTexture!==null||te.isInstancedMesh&&Ze.instancing===!1||!te.isInstancedMesh&&Ze.instancing===!0||te.isSkinnedMesh&&Ze.skinning===!1||!te.isSkinnedMesh&&Ze.skinning===!0||te.isInstancedMesh&&Ze.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&Ze.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&Ze.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&Ze.instancingMorph===!1&&te.morphTexture!==null||Ze.envMap!==Je||ee.fog===!0&&Ze.fog!==Fe||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==le.numPlanes||Ze.numIntersection!==le.numIntersection)||Ze.vertexAlphas!==lt||Ze.vertexTangents!==vt||Ze.morphTargets!==Ye||Ze.morphNormals!==_t||Ze.morphColors!==sn||Ze.morphTargetsCount!==wn||Ze.numLightProbeGrids!==Bf(S.state.lightProbeGridArray)?Rt=!0:(Ze.outputColorSpace!==De||Ze.toneMapping!==Bt)&&(er=!0):(Rt=!0,Ze.__version=ee.version);let An=Ze.currentProgram;(Rt===!0||er===!0)&&(An=er===!0?G0(ee,W,te,De,Bt):Oo(ee,W,te),F&&ee.isNodeMaterial&&F.onUpdateProgram(ee,An,Ze));let dl=!1,Ms=!1,tr=!1,Et=An.getUniforms(),bn=Ze.uniforms;if(he.useProgram(An.program)&&(dl=!0,Ms=!0,tr=!0),ee.id!==Z&&(Z=ee.id,Ms=!0),dl||Q!==R){he.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Et.setValue(P,"projectionMatrix",R.projectionMatrix),Et.setValue(P,"viewMatrix",R.matrixWorldInverse);let gn=Et.map.cameraPosition;gn!==void 0&&gn.setValue(P,ne.setFromMatrixPosition(R.matrixWorld)),we.logarithmicDepthBuffer&&Et.setValue(P,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&Et.setValue(P,"isOrthographic",R.isOrthographicCamera===!0),Q!==R&&(Q=R,Ms=!0,tr=!0)}if(Ze.needsLights&&(Ln.state.sunShadowMap.length>0&&Et.setValue(P,"sunShadowMap",Ln.state.sunShadowMap,Ue),Ln.state.directionalShadowMap.length>0&&Et.setValue(P,"directionalShadowMap",Ln.state.directionalShadowMap,Ue),Ln.state.spotShadowMap.length>0&&Et.setValue(P,"spotShadowMap",Ln.state.spotShadowMap,Ue),Ln.state.pointShadowMap.length>0&&Et.setValue(P,"pointShadowMap",Ln.state.pointShadowMap,Ue)),te.isSkinnedMesh){Et.setOptional(P,te,"bindMatrix"),Et.setOptional(P,te,"bindMatrixInverse");let Yt=te.skeleton;Yt&&(Yt.boneTexture===null&&Yt.computeBoneTexture(),Et.setValue(P,"boneTexture",Yt.boneTexture,Ue))}te.isBatchedMesh&&(Et.setOptional(P,te,"batchingTexture"),Et.setValue(P,"batchingTexture",te._matricesTexture,Ue),Et.setOptional(P,te,"batchingIdTexture"),Et.setValue(P,"batchingIdTexture",te._indirectTexture,Ue),Et.setOptional(P,te,"batchingColorTexture"),te._colorsTexture!==null&&Et.setValue(P,"batchingColorTexture",te._colorsTexture,Ue));let mi=ie.morphAttributes;if((mi.position!==void 0||mi.normal!==void 0||mi.color!==void 0)&&ue.update(te,ie,An),(Ms||Ze.receiveShadow!==te.receiveShadow)&&(Ze.receiveShadow=te.receiveShadow,Et.setValue(P,"receiveShadow",te.receiveShadow)),(ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial)&&ee.envMap===null&&W.environment!==null&&(bn.envMapIntensity.value=W.environmentIntensity),bn.dfgLUT!==void 0&&(bn.dfgLUT.value=rb()),Ms){if(Et.setValue(P,"toneMappingExposure",C.toneMappingExposure),Ze.needsLights&&W0(bn,tr),Fe&&ee.fog===!0&&Te.refreshFogUniforms(bn,Fe),Te.refreshMaterialUniforms(bn,ee,de,pe,S.state.transmissionRenderTarget[R.id]),Ze.needsLights&&Ze.numLightProbeGrids>0){let Yt=x,gn=0;for(let Yi of S.state.lightProbeGridArray)Yi.texture!==null&&(Yt.textures[gn]=Yi.texture,Yt.min[gn]=Yi.boundingBox.min,Yt.max[gn]=Yi.boundingBox.max,Yt.resolution[gn]=Yi.resolution,gn++);for(let Yi in Yt)Yt[Yi].length=gn;bn.probesSH.value=Yt.textures,bn.probesMin.value=Yt.min,bn.probesMax.value=Yt.max,bn.probesResolution.value=Yt.resolution}_o.upload(P,zf(Ze),bn,Ue)}if(ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(_o.upload(P,zf(Ze),bn,Ue),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&Et.setValue(P,"center",te.center),Et.setValue(P,"modelViewMatrix",te.modelViewMatrix),Et.setValue(P,"normalMatrix",te.normalMatrix),Et.setValue(P,"modelMatrix",te.matrixWorld),ee.uniformsGroups!==void 0){let Yt=ee.uniformsGroups;for(let gn=0,Yi=Yt.length;gn<Yi;gn++){let Gf=Yt[gn];Ke.update(Gf,An),Ke.bind(Gf,An)}}return An}function W0(R,W){R.ambientLightColor.needsUpdate=W,R.lightProbe.needsUpdate=W,R.sunLights.needsUpdate=W,R.sunLightShadows.needsUpdate=W,R.directionalLights.needsUpdate=W,R.directionalLightShadows.needsUpdate=W,R.pointLights.needsUpdate=W,R.pointLightShadows.needsUpdate=W,R.spotLights.needsUpdate=W,R.spotLightShadows.needsUpdate=W,R.rectAreaLights.needsUpdate=W,R.hemisphereLights.needsUpdate=W}function X0(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(R,W,ie){let ee=Ne.get(R);ee.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),Ne.get(R.texture).__webglTexture=W,Ne.get(R.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:ie,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,W){let ie=Ne.get(R);ie.__webglFramebuffer=W,ie.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(R,W=0,ie=0){J=R,z=W,U=ie;let ee=null,te=!1,Fe=!1;if(R){let De=Ne.get(R);if(De.__useDefaultFramebuffer!==void 0){he.bindFramebuffer(P.FRAMEBUFFER,De.__webglFramebuffer),D.copy(R.viewport),X.copy(R.scissor),q=R.scissorTest,he.viewport(D),he.scissor(X),he.setScissorTest(q),Z=-1;return}else if(De.__webglFramebuffer===void 0)Ue.setupRenderTarget(R);else if(De.__hasExternalTextures)Ue.rebindTextures(R,Ne.get(R.texture).__webglTexture,Ne.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let lt=R.depthTexture;if(De.__boundDepthTexture!==lt){if(lt!==null&&Ne.has(lt)&&(R.width!==lt.image.width||R.height!==lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ue.setupDepthRenderbuffer(R)}}let He=R.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(Fe=!0);let Je=Ne.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Je[W])?ee=Je[W][ie]:ee=Je[W],te=!0):R.samples>0&&Ue.useMultisampledRTT(R)===!1?ee=Ne.get(R).__webglMultisampledFramebuffer:Array.isArray(Je)?ee=Je[ie]:ee=Je,D.copy(R.viewport),X.copy(R.scissor),q=R.scissorTest}else D.copy(Be).multiplyScalar(de).floor(),X.copy(We).multiplyScalar(de).floor(),q=Oe;if(ie!==0&&(ee=O),he.bindFramebuffer(P.FRAMEBUFFER,ee)&&he.drawBuffers(R,ee),he.viewport(D),he.scissor(X),he.setScissorTest(q),te){let De=Ne.get(R.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+W,De.__webglTexture,ie)}else if(Fe){let De=W;for(let He=0;He<R.textures.length;He++){let Je=Ne.get(R.textures[He]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+He,Je.__webglTexture,ie,De)}}else if(R!==null&&ie!==0){let De=Ne.get(R.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,De.__webglTexture,ie)}Z=-1};function Vf(R){let W=Ne.get(R);return(W.__readFormat!==R.format||W.__readType!==R.type)&&(W.__readFormat=R.format,W.__readType=R.type,W.__formatReadable=we.textureFormatReadable(R.format),W.__typeReadable=we.textureTypeReadable(R.type)),W}this.readRenderTargetPixels=function(R,W,ie,ee,te,Fe,qe,De=0){if(!(R&&R.isWebGLRenderTarget)){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let He=Ne.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&qe!==void 0&&(He=He[qe],Array.isArray(He)&&(He=He[0])),He){he.bindFramebuffer(P.FRAMEBUFFER,He);try{let Je=R.textures[De],lt=Je.format,vt=Je.type;R.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+De);let Ye=Vf(Je);if(Ye.__formatReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ye.__typeReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=R.width-ee&&ie>=0&&ie<=R.height-te&&P.readPixels(W,ie,ee,te,Ae.convert(lt),Ae.convert(vt),Fe)}finally{let Je=J!==null?Ne.get(J).__webglFramebuffer:null;he.bindFramebuffer(P.FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(R,W,ie,ee,te,Fe,qe,De=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let He=Ne.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&qe!==void 0&&(He=He[qe],Array.isArray(He)&&(He=He[0])),He)if(W>=0&&W<=R.width-ee&&ie>=0&&ie<=R.height-te){he.bindFramebuffer(P.FRAMEBUFFER,He);let Je=R.textures[De],lt=Je.format,vt=Je.type;R.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+De);let Ye=Vf(Je);if(Ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _t=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,_t),P.bufferData(P.PIXEL_PACK_BUFFER,Fe.byteLength,P.STREAM_READ),P.readPixels(W,ie,ee,te,Ae.convert(lt),Ae.convert(vt),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null);let sn=J!==null?Ne.get(J).__webglFramebuffer:null;he.bindFramebuffer(P.FRAMEBUFFER,sn);let Bt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await gm(P,Bt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,_t),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,Fe),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(_t),P.deleteSync(Bt),Fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,W=null,ie=0){let ee=Math.pow(2,-ie),te=Math.floor(R.image.width*ee),Fe=Math.floor(R.image.height*ee),qe=W!==null?W.x:0,De=W!==null?W.y:0;Ue.setTexture2D(R,0),P.copyTexSubImage2D(P.TEXTURE_2D,ie,0,0,qe,De,te,Fe),he.unbindTexture()},this.copyTextureToTexture=function(R,W,ie=null,ee=null,te=0,Fe=0){let qe,De,He,Je,lt,vt,Ye,_t,sn,Bt=R.isCompressedTexture?R.mipmaps[Fe]:R.image;if(ie!==null)qe=ie.max.x-ie.min.x,De=ie.max.y-ie.min.y,He=ie.isBox3?ie.max.z-ie.min.z:1,Je=ie.min.x,lt=ie.min.y,vt=ie.isBox3?ie.min.z:0;else{let Et=Math.pow(2,-te);qe=Math.floor(Bt.width*Et),De=Math.floor(Bt.height*Et),R.isDataArrayTexture?He=Bt.depth:R.isData3DTexture?He=Math.floor(Bt.depth*Et):He=1,Je=0,lt=0,vt=0}ee!==null?(Ye=ee.x,_t=ee.y,sn=ee.z):(Ye=0,_t=0,sn=0);let Ut=Ae.convert(W.format),wn=Ae.convert(W.type),Ze;W.isData3DTexture?(Ue.setTexture3D(W,0),Ze=P.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(Ue.setTexture2DArray(W,0),Ze=P.TEXTURE_2D_ARRAY):(Ue.setTexture2D(W,0),Ze=P.TEXTURE_2D),he.activeTexture(P.TEXTURE0),he.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,W.flipY),he.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),he.pixelStorei(P.UNPACK_ALIGNMENT,W.unpackAlignment);let Ln=he.getParameter(P.UNPACK_ROW_LENGTH),Rt=he.getParameter(P.UNPACK_IMAGE_HEIGHT),er=he.getParameter(P.UNPACK_SKIP_PIXELS),An=he.getParameter(P.UNPACK_SKIP_ROWS),dl=he.getParameter(P.UNPACK_SKIP_IMAGES);he.pixelStorei(P.UNPACK_ROW_LENGTH,Bt.width),he.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Bt.height),he.pixelStorei(P.UNPACK_SKIP_PIXELS,Je),he.pixelStorei(P.UNPACK_SKIP_ROWS,lt),he.pixelStorei(P.UNPACK_SKIP_IMAGES,vt);let Ms=R.isDataArrayTexture||R.isData3DTexture,tr=W.isDataArrayTexture||W.isData3DTexture;if(R.isDepthTexture){let Et=Ne.get(R),bn=Ne.get(W),mi=Ne.get(Et.__renderTarget),Yt=Ne.get(bn.__renderTarget);he.bindFramebuffer(P.READ_FRAMEBUFFER,mi.__webglFramebuffer),he.bindFramebuffer(P.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer);for(let gn=0;gn<He;gn++)Ms&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ne.get(R).__webglTexture,te,vt+gn),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ne.get(W).__webglTexture,Fe,sn+gn)),P.blitFramebuffer(Je,lt,Je+qe,lt+De,Ye,_t,Ye+qe,_t+De,P.DEPTH_BUFFER_BIT,P.NEAREST);he.bindFramebuffer(P.READ_FRAMEBUFFER,null),he.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(te!==0||R.isRenderTargetTexture||Ne.has(R)){let Et=Ne.get(R),bn=Ne.get(W);he.bindFramebuffer(P.READ_FRAMEBUFFER,A),he.bindFramebuffer(P.DRAW_FRAMEBUFFER,V);for(let mi=0;mi<He;mi++)Ms?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Et.__webglTexture,te,vt+mi):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Et.__webglTexture,te),tr?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,bn.__webglTexture,Fe,sn+mi):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,bn.__webglTexture,Fe),te!==0?P.blitFramebuffer(Je,lt,Je+qe,lt+De,Ye,_t,Ye+qe,_t+De,P.COLOR_BUFFER_BIT,P.NEAREST):tr?P.copyTexSubImage3D(Ze,Fe,Ye,_t,sn+mi,Je,lt,qe,De):P.copyTexSubImage2D(Ze,Fe,Ye,_t,Je,lt,qe,De);he.bindFramebuffer(P.READ_FRAMEBUFFER,null),he.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else tr?R.isDataTexture||R.isData3DTexture?P.texSubImage3D(Ze,Fe,Ye,_t,sn,qe,De,He,Ut,wn,Bt.data):W.isCompressedArrayTexture?P.compressedTexSubImage3D(Ze,Fe,Ye,_t,sn,qe,De,He,Ut,Bt.data):P.texSubImage3D(Ze,Fe,Ye,_t,sn,qe,De,He,Ut,wn,Bt):R.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,Fe,Ye,_t,qe,De,Ut,wn,Bt.data):R.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,Fe,Ye,_t,Bt.width,Bt.height,Ut,Bt.data):P.texSubImage2D(P.TEXTURE_2D,Fe,Ye,_t,qe,De,Ut,wn,Bt);he.pixelStorei(P.UNPACK_ROW_LENGTH,Ln),he.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Rt),he.pixelStorei(P.UNPACK_SKIP_PIXELS,er),he.pixelStorei(P.UNPACK_SKIP_ROWS,An),he.pixelStorei(P.UNPACK_SKIP_IMAGES,dl),Fe===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&P.generateMipmap(Ze),he.unbindTexture()},this.initRenderTarget=function(R){Ne.get(R).__webglFramebuffer===void 0&&Ue.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Ue.setTextureCube(R,0):R.isData3DTexture?Ue.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Ue.setTexture2DArray(R,0):Ue.setTexture2D(R,0),he.unbindTexture()},this.resetState=function(){z=0,U=0,J=null,he.reset(),Ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}};var Va=new B(.391,.23,-1).normalize(),ig=174,ve=()=>((ig=Math.imul(ig,1664525)+1013904223|0)>>>0)/4294967296,cu=512,Sd=new Uint8Array(cu*cu*4);for(let s=0;s<Sd.length;s++)Sd[s]=ve()*256;var Tr=new Is(Sd,cu,cu);Tr.wrapS=Tr.wrapT=Wn;Tr.magFilter=Vt;Tr.minFilter=Sn;Tr.generateMipmaps=!0;Tr.needsUpdate=!0;var Qe={grain:{value:Tr},sun:{value:Va},clockT:{value:0},pilot:{value:new B},velocity:{value:0},skyMap:{value:null}},bt=`
 uniform sampler2D grain;
 uniform vec3 sun, pilot;
 uniform float clockT,velocity;
 uniform samplerCube skyMap;
 float sat(float x){return clamp(x,0.,1.);}
 float noise2(vec2 p){vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);return textureLod(grain,(i+f+.5)/512.,0.).x;}
 float fbm(vec2 p){
   float a=0.,f=.5;mat2 R=mat2(1.66,1.21,-1.21,1.66);
   for(int i=0;i<8;i++){a+=noise2(p)*f;f*=.51;p=R*p+4.14;}
   return a;
 }
 vec3 mist(vec3 c,vec3 P, float k){
    vec3 D=P-cameraPosition;float d=length(D);D/=d;
    float s=sat(dot(D,sun));
    float haze=exp(-max(0.,P.y)*.0014);
    vec3 fog=mix(vec3(.088,.18,.32),vec3(.122,.234,.324),haze);
    fog+=vec3(.39,.147,.058)*pow(s,7.)*(.57+.43*haze)+vec3(.87,.31,.082)*pow(s,64.);
    float density=(.000072+.000235*haze);
    return mix(c,fog,1.-exp(-d*density*k));
 }
`,ob=`
 varying vec3 world;
 ${bt}
 float hash(vec2 p){vec3 p3=fract(p.xyx*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
 vec3 planet(vec3 D,vec3 bg){
    vec3 C=normalize(vec3(-.465,.422,-1.));float rad=.262;
    float b=dot(C,D);float disc=b*b-1.+rad*rad;float h=sqrt(max(0.,1.-b*b))/rad;
    if(b<.3||h>2.6)return bg;
    vec3 axis=normalize(vec3(-.285,1.,.324));
    float z=dot(C,axis)/dot(D,axis);
    float r=length(D*z-C)/rad;
    if(disc>0.) {
       vec3 N=normalize(D*(b-sqrt(disc))-C);
       float f=sat(dot(N,axis)*.5+.5);
       float m=fbm(N.xy*6.);
       float t=f*134.+3.6*m;
       float band=fbm(vec2(t,.27*N.x));
       float l=dot(N,normalize(vec3(1.,-.27,.07)));
       float rim=pow(1.-sat(dot(-D,N)),4.);
       vec3 c=mix(vec3(.012,.046,.094),vec3(.217,.307,.42),smoothstep(-.18,.86,l));
       c*=.64+.68*band+.32*(m-.5);
       c+=vec3(.20,.173,.132)*smoothstep(.12,.9,l)*band;
       c+=vec3(.48,.715,.92)*rim*(.35+sat(l));
       bg=c*.57;
    }
    bg+=vec3(.093,.21,.42)*exp(-abs(h-1.)*65.)*(.6+sat(D.x+.6));
    if(r>1.17&&r<2.48&&z>0.&&(disc<0.||z<b)){
       float o=smoothstep(1.17,1.64,r)*(1.-smoothstep(1.75,2.48,r));
       float f=.43+.52*noise2(vec2(r*82.,1.))+.23*noise2(vec2(r*597.,3.));
       if(r>1.89&&r<1.96)o*=.12;
       if(r>2.23&&r<2.26)o+=.36;
       bg=mix(bg,vec3(.63,.637,.69)*f,o*.68);
    }
    return bg;
 }
 vec3 space(vec3 D){
    float h=max(.0,D.y);
    float s=max(0.,dot(D,sun));float a=length(D-sun);
    vec2 uv=vec2(atan(D.x,-D.z),asin(clamp(D.y,-1.,1.)));
    float d=fbm(uv*4.+8.);
    float fil=fbm(uv*13.-vec2(7.,16.)+d*3.);
    float mid=exp(-abs(uv.y-uv.x*.4-.164-.45*d)*6.);
    vec3 c=mix(vec3(.003,.008,.035),vec3(.018,.076,.173),d);
    c*=.62+.55*fil;
    c+=vec3(.146,.19,.28)*pow(fil+.23*d,3.)*mid;
    for(int i=0;i<3;i++){
      vec2 p=uv*(142.+float(i)*102.);
      float star=hash(floor(p));
      float v=length(fract(p)-.5);
      c+=vec3(.65,.8,1.)*pow(star,154.)*(exp(-v*v*70.)+exp(-v*8.)*.2)*(4.-float(i));
    }
    c=planet(D,c);
    float dens=exp(-h*7.);
    vec3 horizon=vec3(.223,.435,.72)+vec3(1.,.29,.067)*pow(s,6.);
    c=mix(c,horizon,dens*.75);
    c+=vec3(1.,.281,.057)*(.20*pow(s,9.)+.74*pow(s,68.)+1.15*exp(-a*15.));
    c+=vec3(1.,.56,.185)*(.00136/(a*a+.00035)+30.*(1.-smoothstep(.018,.0195,a)));
    return c;
 }
 float cloud(vec2 p){
    vec2 q=p*vec2(.9,2.4);
    float f=fbm(q+1.3*fbm(q-17.3));
    return f;
 }
 void main(){
    vec3 D=normalize(world);float a=length(D-sun);
    vec3 c=space(D);
    if(D.y>.001){
       vec2 p=D.xz/(D.y+.019);
       float v=cloud(p*.395);
       float w=cloud(p*.395+normalize(sun.xz)*.044);
       float high=fbm(p*vec2(.75,4.34)+v*4.);
       float mask=smoothstep(.448,.685,v);
       float m=smoothstep(.0,.19,D.y);
       vec3 q=mix(vec3(.37,.245,.236),vec3(.04,.052,.094),m);
       q+=vec3(1.,.48,.21)*(.48+sat(.52-v)*4.)*exp(-a*2.7);
       q+=vec3(.34,.233,.134)*sat((v-w)*7.+.23)*exp(-a*1.2);
       q+=vec3(1.,.61,.29)*exp(-a*13.)*(1.1+.34*high);
       c+=vec3(.17,.155,.163)*smoothstep(.527,.79,high)*(.7+exp(-a*2.));
       c=mix(c,q,mask*.88*smoothstep(.014,.061,D.y)*smoothstep(.015,.115,a));
       c+=vec3(1.,.71,.32)*(.006/(a+.015));
    }
    gl_FragColor=vec4(c,1.);
 }`,sg=`varying vec3 world;
void main(){world=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;}`;function rg(s,e,t){e.userData.sunGlare=!0;let n=new ze(new Mt(2,2,2),new Ge({uniforms:Qe,side:an,vertexShader:sg,fragmentShader:ob,depthWrite:!1}));n.frustumCulled=!1,n.renderOrder=-100;let i=new Fs(t,{type:zt,generateMipmaps:!0,minFilter:Sn}),r=new hs(.1,10,i),o=new yi;o.add(n),r.update(s,o),Qe.skyMap.value=i.texture,n.material.dispose(),n.material=new Ge({uniforms:{skyMap:Qe.skyMap},side:an,depthWrite:!1,vertexShader:sg,fragmentShader:"varying vec3 world;uniform samplerCube skyMap;void main(){gl_FragColor=textureCube(skyMap,normalize(world));}"}),e.add(n);let a=new yo(s),l=new Fs(256,{type:zt});new hs(.1,10,l).update(s,e),e.environment=a.fromCubemap(l.texture).texture,l.dispose(),a.dispose()}var Zn=7800,kt=s=>Math.sin(s/490)*118+Math.sin(s/263)*43,uu=Float32Array.from({length:65536},ve);function Ti(s,e){let t=Math.floor(s),n=Math.floor(e),i=s-t,r=e-n;i=i*i*(3-2*i),r=r*r*(3-2*r);let o=t+n*317;return(uu[o&65535]*(1-i)+uu[o+1&65535]*i)*(1-r)+(uu[o+317&65535]*(1-i)+uu[o+318&65535]*i)*r}var ab=new Ge({uniforms:Qe,side:tt,vertexShader:`
  varying vec3 wp, norm;
  void main(){norm=normal;wp=position;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,fragmentShader:`
  ${bt}
  varying vec3 wp,norm;
  float tri(vec3 p,vec3 w){return dot(w,vec3(texture2D(grain,p.zy).r,texture2D(grain,p.zx).g,texture2D(grain,p.xy).b));}
  void main(){
    if(wp.y<0.)discard;
    vec3 N=normalize(norm);
    vec3 w=pow(abs(N),vec3(4.));w/=dot(w,vec3(1.));
    vec3 P=wp*vec3(.00028,.000091,.00026);
    float f=tri(P,w)*.52+tri(P*3.,w)*.29+tri(P*9.,w)*.164+tri(P*28.,w)*.12;
    float strata=texture2D(grain,vec2(wp.y*.00075+f*.017+.00012*wp.z,wp.x*.000007+wp.z*.000011)).r;
    vec3 cliff=mix(vec3(.012,.018,.026),vec3(.19,.193,.205),smoothstep(.28,.86,f+.12*strata));
    vec3 V=normalize(cameraPosition-wp);
    vec3 face=normalize(cross(dFdx(wp),dFdy(wp)));face*=sign(dot(face,N));N=normalize(mix(N,face,.44));
    float snow=smoothstep(.88,1.12,N.y+f*.77+smoothstep(5.,430.,wp.y)*.54-.37)*smoothstep(6.,59.,wp.y);
    cliff=mix(cliff,vec3(.62,.77,.91)*(.46+.85*f),snow);
    float l=sat(dot(N,sun));
    vec3 lit=vec3(.125,.237,.402)*(.26+.68*max(N.y,.0)+.35*f)+vec3(1.55,.70,.32)*l;
    vec3 c=cliff*lit;
    c+=vec3(1.,.52,.297)*pow(sat(dot(N,normalize(V+sun))),17.)*(.154+.26*snow);
    c*=.43+.57*smoothstep(0.,13.,wp.y);
    c+=vec3(.045,.085,.097)*exp(-wp.y*.65);
    gl_FragColor=vec4(mist(c,wp,1.),1.);
  }`});function og(s){for(let e of[-1,1])for(let t=0;t<3;t++)for(let n=0;n<10;n++){let i=[76,52,37][t],r=[175,90,58][t],o=[],a=[];for(let u=0;u<=r;u++){let h=-1350+(n+u/r)*1260,f=h+e*4246+t*1605,d=.34+.75*Ti(f*.002,16)+.43*Ti(f*.006,53),p=e===1?1:0,_=[102+170*Ti(f*.003,23)+47*Ti(f*.011,16),568+314*Ti(f*.0019,5),1453+832*Ti(f*8e-4,6)][t];for(let g=0;g<=i;g++){let m=g/i,v=m*[472,1030,2270][t],M=f+v*.14,x=0,b=1;for(let F=0;F<6;F++){let O=2**F/(208+t*182);x+=b*(1-Math.abs(Ti(M*O,v*O)*2-1)),b*=.51}let S=v+_+(Ti(M*.027,v*.03)-.5)*8,y=[236,546,970][t]*d,T=.33+.26*Ti(M*.0013,17),E=Math.max(0,1-Math.abs(m-T)*1.81);E=Math.pow(E,.65),t===0&&(y*=.16+1.27*Ti(f*.0023,67)**1.4,e===1&&h<1200&&(y*=.56)),y*=.63+.17*t,h<2500&&e===1&&(y*=.43+.57*Math.min(1,Math.abs(h-1480)/1600));let C=y*(E*(x*.61+.22)+x*.31-.44)-10;(g===0||g===i)&&(C=-56);let I=kt(h)+e*(S+C*.16*Math.sin(f*.008));if(o.push(I,C,-h+7.5*Ti(M*.056,v*.052)),u&&g){let F=u*(i+1)+g;e===1?a.push(F-i-2,F-i-1,F,F-i-2,F,F-1):a.push(F-i-2,F,F-i-1,F-i-2,F-1,F)}}}let l=new yt;l.setAttribute("position",new it(o,3)),l.setIndex(a),l.computeVertexNormals();let c=new ze(l,ab);s.add(c)}}function ag(s){let e=new Gt(1600,900,{type:zt,generateMipmaps:!0,minFilter:Sn}),t=new en,n=new ze(new Ht(4e4,4e4).rotateX(-Math.PI*.5),new Ge({uniforms:{...Qe,reflected:{value:e.texture},mirrorM:{value:new nt}},vertexShader:"varying vec3 wp;void main(){wp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}",fragmentShader:`${bt}
  uniform mat4 mirrorM;
  uniform sampler2D reflected;varying vec3 wp;
  vec2 wave(vec2 p){
     float t=clockT*.041;
     vec2 w=texture2D(grain,p*.00023+vec2(t*.041,0.)).rg;
     w+=texture2D(grain,p*.00062+vec2(0.,t*.087)).gb*.652;
     w+=texture2D(grain,p*.00164-vec2(t*.22,t*.063)).rg*.45;
     w+=texture2D(grain,p*.009+vec2(t*.51,0.)).br*.34;
     w+=texture2D(grain,p*.023+vec2(0.,t)).rg*.21;
     return w-1.326;
  }
  void main(){
    vec3 V=cameraPosition-wp;float d=length(V);V/=d;
    vec2 o=wp.xz-pilot.xz;
    float tr=abs(abs(o.x)-1.45-max(o.y,0.)*.235);
    float wakes=exp(-tr*tr/(2.+abs(o.y)*.24))*smoothstep(-6.,7.,o.y)*exp(-abs(o.y)*.019)*exp(-max(pilot.y-6.,0.)*.125);
    vec2 w=wave(wp.xz*vec2(.57,2.36))*(1.+wakes*2.1);
    vec3 N=normalize(vec3(w.x*.115,1.,w.y*.174));
    vec4 proj=mirrorM*vec4(wp,1.);
    vec2 uv=proj.xy/proj.w*.5+.5;
    uv+=w*vec2(.026,.083)*(.36+.64*sat(55./d));
    vec3 ref=texture2D(reflected,clamp(uv,.002,.998),-.84).rgb;
    vec3 R=reflect(-V,N);
    float fres=.15+.85*pow(1.-sat(dot(N,V)),3.5);
    vec3 depth=mix(vec3(.007,.049,.063),vec3(.024,.154,.177),sat(.21+w.x*.6-w.y*.45));
    vec3 c=mix(depth,ref*.79,fres);
    float sp=sat(dot(R,sun));c+=vec3(2.,1.24,.56)*(pow(sp,768.)+.18*pow(sp,62.));
    c+=wakes*vec3(.56,.89,1.02)*smoothstep(.35,1.17,abs(w.x)+abs(w.y));
    c*=1.-.72*exp(-dot(o,o)*.032)*sat(9./pilot.y);
    c+=vec3(.005,.095,.225)*exp(-.126*length(o-vec2(0.,5.)))*sat(8./pilot.y);
    gl_FragColor=vec4(c,1.);
  }`}));s.add(n);let i=new B;function r(o,a){n.visible=!1,a.updateMatrixWorld(),t.projectionMatrix.copy(a.projectionMatrix),t.projectionMatrixInverse.copy(a.projectionMatrixInverse),t.position.copy(a.position),t.position.y*=-1,a.getWorldDirection(i),i.y*=-1,t.up.set(0,1,0).applyQuaternion(a.quaternion),t.up.y*=-1,t.lookAt(i.add(t.position)),t.updateMatrixWorld(),n.material.uniforms.mirrorM.value.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),o.setRenderTarget(e),o.render(s,t),o.setRenderTarget(null),n.visible=!0}return{draw:r,refl:e}}function wi(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new yt;l.morphTargetsRelative=a;let c=0;for(let u=0;u<s.length;++u){let h=s[u],f=0,d=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(h.morphAttributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0,h=[];for(let f=0;f<s.length;++f){let d=s[f].index;for(let p=0;p<d.count;++p)h.push(d.getX(p)+u);u+=s[f].attributes.position.count}l.setIndex(h)}for(let u in r){let h=lg(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let _=0;_<o[u].length;++_)d.push(o[u][_][f]);let p=lg(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function lg(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){let u=s[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new Dt(o,t,n),l=0;for(let c=0;c<s.length;++c){let u=s[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let f=0,d=u.count;f<d;f++)for(let p=0;p<t;p++){let _=u.getComponent(f,p);a.setComponent(f+h,p,_)}}else o.set(u.array,l);l+=u.count*t}return i!==void 0&&(a.gpuType=i),a}function Td(s,e){if(e===jh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===vo||e===Fa){let t=s.getIndex();if(t===null){let r=[],o=s.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===vo)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function cg(s){let e=new Map,t=new Map,n=s.clone();return ug(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,o=e.get(i),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function ug(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)ug(s.children[n],e.children[n],t)}var hu=class extends Fi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Pd(t)}),this.register(function(t){return new Ld(t)}),this.register(function(t){return new Dd(t)}),this.register(function(t){return new Gd(t)}),this.register(function(t){return new Hd(t)}),this.register(function(t){return new Wd(t)}),this.register(function(t){return new Ud(t)}),this.register(function(t){return new Fd(t)}),this.register(function(t){return new Od(t)}),this.register(function(t){return new Bd(t)}),this.register(function(t){return new Id(t)}),this.register(function(t){return new zd(t)}),this.register(function(t){return new Nd(t)}),this.register(function(t){return new Vd(t)}),this.register(function(t){return new kd(t)}),this.register(function(t){return new Rd(t)}),this.register(function(t){return new du(t,gt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new du(t,gt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Xd(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=us.extractUrlBase(e);o=us.resolveURL(c,this.path)}else o=us.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new ho(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===mg){try{o[gt.KHR_BINARY_GLTF]=new qd(e)}catch(h){i&&i(h);return}r=JSON.parse(o[gt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Qd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case gt.KHR_MATERIALS_UNLIT:o[h]=new Cd;break;case gt.KHR_DRACO_MESH_COMPRESSION:o[h]=new Yd(r,this.dracoLoader);break;case gt.KHR_TEXTURE_TRANSFORM:o[h]=new Zd;break;case gt.KHR_MESH_QUANTIZATION:o[h]=new Kd;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function lb(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function Kt(s,e,t){let n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var gt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Rd=class{constructor(e){this.parser=e,this.name=gt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new ge(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Nn);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Mi(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new gr(u),c.distance=h;break;case"spot":c=new Ea(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Vi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Cd=class{constructor(){this.name=gt.KHR_MATERIALS_UNLIT}getMaterialType(){return wt}extendParams(e,t,n){let i=[];e.color=new ge(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Nn),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,ln))}return Promise.all(i)}},Id=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Pd=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new be(r,r)}return Promise.all(i)}},Ld=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},Dd=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Nd=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},Ud=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new ge(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Nn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,ln)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},Fd=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},Od=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new ge().setRGB(r[0],r[1],r[2],Nn),Promise.all(i)}},Bd=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_IOR}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},zd=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new ge().setRGB(r[0],r[1],r[2],Nn),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,ln)),Promise.all(i)}},kd=class{constructor(e){this.parser=e,this.name=gt.EXT_MATERIALS_BUMP}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},Vd=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},Gd=class{constructor(e){this.parser=e,this.name=gt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Hd=class{constructor(e){this.parser=e,this.name=gt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Wd=class{constructor(e){this.parser=e,this.name=gt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},du=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,u=i.count,h=i.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,i.mode,i.filter),d})})}else return null}},Xd=class{constructor(e){this.name=gt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==ci.TRIANGLES&&c.mode!==ci.TRIANGLE_STRIP&&c.mode!==ci.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,d=[];for(let p of h){let _=new nt,g=new B,m=new $t,v=new B(1,1,1),M=new Nt(p.geometry,p.material,f);for(let b=0;b<f;b++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,b),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,b),l.SCALE&&v.fromBufferAttribute(l.SCALE,b),M.setMatrixAt(b,_.compose(g,m,v));let x=null;for(let b in l)if(b==="_COLOR_0"){let S=l[b];M.instanceColor=new on(S.array,S.itemSize,S.normalized)}else if(b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"){if(x===null){let y=M.geometry;x=new yt,x.name=y.name;for(let T in y.attributes)x.setAttribute(T,y.attributes[T]);for(let T in y.morphAttributes)x.morphAttributes[T]=y.morphAttributes[T];y.index!==null&&x.setIndex(y.index),x.morphTargetsRelative=y.morphTargetsRelative;for(let T of y.groups)x.addGroup(T.start,T.count,T.materialIndex);y.boundingBox!==null&&(x.boundingBox=y.boundingBox.clone()),y.boundingSphere!==null&&(x.boundingSphere=y.boundingSphere.clone()),x.drawRange.start=y.drawRange.start,x.drawRange.count=y.drawRange.count,x.userData=Object.assign({},y.userData),M.geometry=x}let S=l[b];x.setAttribute(b,new on(S.array,S.itemSize,S.normalized))}ct.prototype.copy.call(M,p),this.parser.assignFinalMaterial(M),d.push(M)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},mg="glTF",Ga=12,hg={JSON:1313821514,BIN:5130562},qd=class{constructor(e){this.name=gt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ga),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==mg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Ga,r=new DataView(e,Ga),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===hg.JSON){let c=new Uint8Array(e,Ga+o,a);this.content=n.decode(c)}else if(l===hg.BIN){let c=Ga+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Yd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=gt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=$d[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=$d[u]||u.toLowerCase();if(o[u]!==void 0){let f=n.accessors[e.attributes[u]],d=bo[f.componentType];c[h]=d.name,l[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){i.decodeDracoFile(u,function(d){for(let p in d.attributes){let _=d.attributes[p],g=l[p];g!==void 0&&(_.normalized=g)}h(d)},a,c,Nn,f)})})}},Zd=class{constructor(){this.name=gt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Kd=class{constructor(){this.name=gt.KHR_MESH_QUANTIZATION}},fu=class extends Ui{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=i-t,h=(n-t)/u,f=h*h,d=f*h,p=e*c,_=p-c,g=-2*d+3*f,m=d-f,v=1-g,M=m-f+h;for(let x=0;x!==a;x++){let b=o[_+x+a],S=o[_+x+l]*u,y=o[p+x+a],T=o[p+x]*u;r[x]=v*b+M*S+g*y+m*T}return r}},cb=new $t,Jd=class extends fu{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return cb.fromArray(r).normalize().toArray(r),r}},ci={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},bo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},dg={9728:tn,9729:Vt,9984:_c,9985:go,9986:Mr,9987:Sn},fg={33071:oi,33648:Qr,10497:Wn},wd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},$d={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Os={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},ub={CUBICSPLINE:void 0,LINEAR:cr,STEP:lr},Ad={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function hb(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Wt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Oi})),s.DefaultMaterial}function wr(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Vi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function db(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;o.push(f)}if(i){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;a.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],f=c[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function fb(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function pb(s){let e,t=s.extensions&&s.extensions[gt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ed(t.attributes):e=s.indices+":"+Ed(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Ed(s.targets[n]);return e}function Ed(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function jd(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function mb(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var gb=new nt,Qd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new lb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?(this.textureLoader=new wa(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Ra(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ho(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return wr(r,a,i),Vi(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[gt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(us.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=wd[i.type],a=bo[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new Dt(c,o,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=wd[i.type],c=bo[i.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0,_,g;if(d&&d!==h){let m=Math.floor(f/d),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count,M=t.cache.get(v);M||(_=new c(a,m*d,i.count*d/u),M=new ns(_,d/u),t.cache.add(v,M)),g=new Pi(M,l,f%d/u,p)}else a===null?_=new c(i.count*l):_=new c(a,f,i.count*l),g=new Dt(_,l,p);if(i.sparse!==void 0){let m=wd.SCALAR,v=bo[i.sparse.indices.componentType],M=i.sparse.indices.byteOffset||0,x=i.sparse.values.byteOffset||0,b=new v(o[1],M,i.sparse.count*m),S=new c(o[2],x,i.sparse.count*l);a!==null&&(g=new Dt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let y=0,T=b.length;y<T;y++){let E=b[y];if(g.setX(E,S[y*l]),l>=2&&g.setY(E,S[y*l+1]),l>=3&&g.setZ(E,S[y*l+2]),l>=4&&g.setW(E,S[y*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return u.magFilter=dg[f.magFilter]||Vt,u.minFilter=dg[f.minFilter]||Sn,u.wrapS=fg[f.wrapS]||Wn,u.wrapT=fg[f.wrapT]||Wn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==tn&&u.minFilter!==Vt,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let o=i.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=n.getDependency("bufferView",o.bufferView).then(function(f){return new Promise(function(d,p){t.parse(f,d,p)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(f){c=!0;let d=new Blob([f],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(f){return new Promise(function(d,p){let _=d;t.isImageBitmapLoader===!0&&(_=function(g){let m=new vn(g);m.needsUpdate=!0,d(m)}),t.load(us.resolveURL(f,r.path),_,void 0,p)})})}let h=u.then(function(f){return c===!0&&a.revokeObjectURL(l),Vi(f,o),f.userData.mimeType=o.mimeType||mb(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[gt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[gt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[gt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new ao,Xn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new oo,Xn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Wt}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[gt.KHR_MATERIALS_UNLIT]){let h=i[gt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new ge(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Nn),a.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,ln)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=tt);let u=r.alphaMode||Ad.OPAQUE;if(u===Ad.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Ad.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==wt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new be(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==wt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==wt){let h=r.emissiveFactor;a.emissive=new ge().setRGB(h[0],h[1],h[2],Nn)}return r.emissiveTexture!==void 0&&o!==wt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,ln)),Promise.all(c).then(function(){let h=new o(a);return r.name&&(h.name=r.name),Vi(h,r),t.associations.set(h,{materials:e}),r.extensions&&wr(i,h,r),h})}createUniqueName(e){let t=Ft.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[gt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return pg(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=pb(c),h=i[u];if(h)o.push(h.promise);else{let f;c.extensions&&c.extensions[gt.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=pg(new yt,c,t),c.mode===ci.TRIANGLE_STRIP?f=f.then(d=>Td(d,Fa)):c.mode===ci.TRIANGLE_FAN&&(f=f.then(d=>Td(d,vo))),i[u]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?hb(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let d=0,p=u.length;d<p;d++){let _=u[d],g=o[d],m,v=c[d];if(g.mode===ci.TRIANGLES||g.mode===ci.TRIANGLE_STRIP||g.mode===ci.TRIANGLE_FAN||g.mode===void 0){let M=r.isSkinnedMesh===!0,x=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");M&&x===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=M&&x?new ra(_,v):new ze(_,v),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===ci.LINES)m=new aa(_,v);else if(g.mode===ci.LINE_STRIP)m=new dr(_,v);else if(g.mode===ci.LINE_LOOP)m=new la(_,v);else if(g.mode===ci.POINTS)m=new Ps(_,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&fb(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Vi(m,r),g.extensions&&wr(i,m,g),t.assignFinalMaterial(m),h.push(m)}for(let d=0,p=h.length;d<p;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&wr(i,h[0],r),h[0];let f=new ot;r.extensions&&wr(i,f,r),t.associations.set(f,{meshes:e});for(let d=0,p=h.length;d<p;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new en(At.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new cs(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Vi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let f=new nt;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new oa(a,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,f=i.channels.length;h<f;h++){let d=i.channels[h],p=i.samplers[d.sampler],_=d.target,g=_.node,m=i.parameters!==void 0?i.parameters[p.input]:p.input,v=i.parameters!==void 0?i.parameters[p.output]:p.output;_.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",v)),c.push(p),u.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],p=h[2],_=h[3],g=h[4],m=[];for(let M=0,x=f.length;M<x;M++){let b=f[M],S=d[M],y=p[M],T=_[M],E=g[M];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();let C=n._createAnimationTracks(b,S,y,T,E);if(C)for(let I=0;I<C.length;I++)m.push(C[I])}let v=new Ta(r,void 0,m);return Vi(v,i),v})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,gb)});for(let d=0,p=h.length;d<p;d++)u.add(h[d]);if(u.userData.pivot!==void 0&&h.length>0){let d=u.userData.pivot,p=h[0];u.pivot=new B().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new ro:c.length>1?u=new ot:c.length===1?u=c[0]:u=new ct,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),Vi(u,r),r.extensions&&wr(n,u,r),r.matrix!==void 0){let h=new nt;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let h=i.associations.get(u);i.associations.set(u,{...h})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new ot;n.name&&(r.name=i.createUniqueName(n.name)),Vi(r,n),n.extensions&&wr(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++){let f=l[u];f.parent!==null?r.add(cg(f)):r.add(f)}let c=u=>{let h=new Map;for(let[f,d]of i.associations)(f instanceof Xn||f instanceof vn)&&h.set(f,d);return u.traverse(f=>{let d=i.associations.get(f);d!=null&&h.set(f,d)}),h};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}Os[r.path]===Os.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let u;switch(Os[r.path]){case Os.weights:u=os;break;case Os.rotation:u=as;break;case Os.translation:case Os.scale:u=Ls;break;default:n.itemSize===1?u=os:u=Ls;break}let h=i.interpolation!==void 0?ub[i.interpolation]:cr,f=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){let _=new u(l[d]+"."+Os[r.path],t.array,f,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),o.push(_)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=jd(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof as?Jd:fu;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function xb(s,e,t){let n=e.attributes,i=new Fn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new B(l[0],l[1],l[2]),new B(c[0],c[1],c[2])),a.normalized){let u=jd(bo[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new B,l=new B;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){let _=jd(bo[f.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new Cn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function pg(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(let o in n){let a=$d[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return pt.workingColorSpace!==Nn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${pt.workingColorSpace}" not supported.`),Vi(s,e),xb(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?db(s,e.targets,t):s})}var gg=globalThis.meridianBinaries["H07.glb"];var xg=globalThis.meridianBinaries["Helios.glb"];var vb=new hu;async function Ha(s){let{scene:e}=await vb.parseAsync(s.buffer,"");e.updateMatrixWorld();let t=new Map,n=new ot;e.traverse(i=>{if(!i.isMesh)return;let r=i.geometry.clone().applyMatrix4(i.matrixWorld);t.has(i.material)||t.set(i.material,[]),t.get(i.material).push(r)});for(let[i,r]of t){let o=wi(r);i.side=tt,n.add(new ze(o,i))}return n}var _b=new Ht;function St(s,e,t,n,i,r,o,a=1){let l=new ze(_b,new Ge({transparent:!0,depthWrite:!1,blending:dt,side:tt,uniforms:{col:{value:new ge(o).multiplyScalar(a)},size:{value:new be(i,r)}},vertexShader:`uniform vec2 size;varying vec2 v;void main(){
     v=uv*2.-1.;vec4 pos=modelViewMatrix*vec4(0.,0.,0.,1.);pos.xy+=position.xy*size;gl_Position=projectionMatrix*pos;
    }`,fragmentShader:"uniform vec3 col;varying vec2 v;void main(){float f=length(v);gl_FragColor=vec4(col,pow(max(0.,1.-f),3.));}"}));return l.position.set(e,t,n),l.frustumCulled=!1,s.add(l),l}async function vg(s){let e=await Ha(gg);s.add(e);for(let r of e.children){r.castShadow=!0,r.receiveShadow=!0;let o=r.material;o.envMapIntensity=.84,o.emissiveIntensity>2&&(o.emissiveIntensity*=.52),o.name==="Canopy"&&(o.color.set(2634051),o.metalness=.84,o.roughness=.135),o.onBeforeCompile=a=>{a.uniforms.grain=Qe.grain,a.vertexShader=`varying vec3 Obj;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
Obj=position;`),a.fragmentShader=`varying vec3 Obj;uniform sampler2D grain;
`+a.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
     vec2 st=Obj.xz+vec2(.478,.42)*Obj.y;
     vec3 stains=texture2D(grain,st*.016).rgb;
     float dirt=stains.r*.52+texture2D(grain,st*.115).g*.34+texture2D(grain,st*vec2(1.7,.069)).b*.25;
     roughnessFactor=clamp(roughnessFactor+.28*(dirt-.495),.07,1.);
     diffuseColor.rgb*=.81+.30*dirt;
     diffuseColor.rgb*=mix(.63,1.,smoothstep(-.55,.58,Obj.y));
     `)}}let t={value:0},n=new ot;e.add(n);let i=[];for(let r of[-1,1]){let o=1.933*r;St(n,o,0,4.31,4.4,4.4,47871,.45),St(n,o,0,4.64,9,.16,6676479,.84),St(n,o,0,4.26,1.7,1.7,7401215,.48),St(n,r*6.36,.04,3.63,1.4,1.4,2223615,1),St(n,r*3.43,1.846,4.04,1.37,1.37,16722705,1.3);let a=new Ge({uniforms:{...Qe,power:t},blending:dt,transparent:!0,depthWrite:!1,side:tt,vertexShader:"uniform float power;varying vec2 v;void main(){v=uv;vec3 q=position;q.xy*=1.+power*(.19*cos(uv.y*34.)+.32);gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);}",fragmentShader:`${bt}
       uniform float power;varying vec2 v;
       void main(){
         float a=v.y;float p=noise2(vec2(v.x*16.,v.y*8.-clockT*28.));
         vec3 c=mix(vec3(.06,.72,1.57),vec3(.003,.043,.45),a);
         c*=.57+.53*p+.17*cos(a*27.-clockT*6.);
         float k=abs(cos(v.x*6.2831853-0.83));
         float cell=pow(max(0.,cos(34.*a+.33*p)),4.);
         c+=power*vec3(.47,1.56,2.36)*(.16+.62*cell);
         gl_FragColor=vec4(c,pow(1.-a,3.1-1.39*power)*(.06+.94*pow(k,3.)));
       }`}),l=new In(.069,.483,1,32,52,!0);l.translate(0,.5,0),l.rotateX(Math.PI/2);let c=new ze(l,a);c.position.set(o,0,4.02),n.add(c),i.push(c)}return e.burn=(r,o)=>{t.value=Math.min(1,o);for(let a of i)a.scale.z=(4.3+o*10)*(1+Math.sin(r*47)*.079)},e}function pu(s,e,t=Va){s.add(new mr(13625087,5732772,.52));let n=new Mi(16761741,3.35);s.add(n,n.target),n.castShadow=!0,n.shadow.mapSize.set(1024,1024),Object.assign(n.shadow.camera,{top:9,bottom:-9,left:-9,right:9,near:1,far:50}),n.shadow.normalBias=.015,n.shadow.bias=-35e-5,n.shadow.camera.updateProjectionMatrix(),e.shadowMap.enabled=!0,e.shadowMap.type=xr;let i=new Mi(10084351,1.06);return i.position.set(-6,3,2),s.add(i),r=>{n.target.position.copy(r),n.position.copy(r).addScaledVector(t,22)}}async function _g(s){let e=await Ha(xg);e.scale.setScalar(16.75),e.position.set(0,920,-Zn),s.add(e);for(let n of e.children)n.material.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 P=(vec4(-vViewPosition,1.)*viewMatrix).xyz;
      float d=length(vViewPosition);
      outgoingLight=mix(outgoingLight,vec3(.099,.146,.232)+vec3(.15,.066,.032)*pow(max(0.,dot(normalize(P),vec3(.347,.129,-.92))),8.),1.-exp(-d*.000039));
      #include <opaque_fragment>`)},n.material.name==="Reactor"&&(n.material.emissiveIntensity=12);let t=new ze(new Ht(2,2),new Ge({uniforms:Qe,transparent:!0,depthWrite:!1,side:tt,vertexShader:"varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
    ${bt}
    varying vec2 v;
    void main(){
      vec2 p=v*1.4;float r=length(p),a=atan(p.y,p.x);
      float t=clockT*.116;
      float j=fbm(vec2(a*3.4+t-r*8.,r*17.-t));
      float e=fbm(vec2(a*6.+t-r*10.,r*36.+t+j*3.));
      float w=abs(1.-r);
      float x=exp(-w*11.);
      vec3 orange=vec3(1.,.224,.039);
      vec3 c=orange*(.16+.58*j+2.49*e*e)*x;
      c+=vec3(1.,.36,.068)*pow(e,4.)*4.*exp(-w*4.);
      c+=vec3(1.,.46,.158)*exp(-w*159.)*4.2;
      c+=orange*exp(-w*52.)*2.6;
      float beam=abs(p.x+.021);
      c+=vec3(1.,.51,.158)*(.67*exp(-beam*123.)+2.6*exp(-beam*642.));
      float core=length(p-vec2(-.021,0.));
      c+=vec3(1.,.39,.074)*(.019/(core+.006)+exp(-abs(p.y)*350.)*1.6*exp(-core*6.));
      c+=vec3(.009,.018,.058)*(.73+j);
      float op=(1.-smoothstep(.875,1.015,r))*.73;
      op=max(op,smoothstep(.0,1.,c.r)*.89);
      op*=1.-smoothstep(1.12,1.38,r);
      if(r<.982)op=max(op,.7);
      gl_FragColor=vec4(c,op);
    }`}));return t.scale.setScalar(2109),t.position.copy(e.position),t.position.z+=136,s.add(t),e}var Jt=3292744,zn=7174527,yg=12502726,Kn=1121833,Ar=16735501;function Mg(s){let e=new Mt,t=new Ge({uniforms:Qe,vertexShader:`varying vec3 wp,base,N;varying vec2 v;
 void main(){wp=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;N=mat3(instanceMatrix)*normal;base=instanceColor;v=uv;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,fragmentShader:`
 ${bt}
 varying vec3 wp,base,N;varying vec2 v;
 void main(){
  if(wp.y<0.)discard;
  vec3 norm=normalize(N);
  vec2 p=vec2(wp.x+.59*wp.z,wp.y+.3*wp.z);
  vec3 V=normalize(cameraPosition-wp);
  float f=texture2D(grain,p*.00056).x;
  float d=texture2D(grain,p*vec2(.006,.0005)).g;
  float occ=smoothstep(.0,.03,min(min(v.x,v.y),min(1.-v.x,1.-v.y)));
  float shine=pow(sat(dot(norm,normalize(V+sun))),15.);
  vec3 lit=vec3(.124,.213,.31)*(.89+.52*norm.y)+vec3(1.46,.78,.43)*sat(dot(norm,sun));
  vec3 c=base*(.68+.32*d+.22*f)*lit+vec3(.18,.12,.06)*shine;
  c*=.84+.16*occ;
  if(max(base.r,base.b)>1.01)c=base;
  gl_FragColor=vec4(mist(c,wp,.93),1.);
 }`}),n=new ge(4.9,.96,.12),i=new ge(.42,1.59,2.4),r=new ge(8,.12,.01),o=[];function a(f,d,p,_,g,m,v,M=0,x=0){o.push([f,d,p,_,g,m,v,M,x])}function l(f){let d=new Nt(e,t,o.length),p=new ct,_=0;for(let[g,m,v,M,x,b,S,y,T]of o)p.position.set(g,m,v),p.rotation.set(0,y,T),p.scale.set(M,x,b),p.updateMatrix(),d.setMatrixAt(_,p.matrix),d.setColorAt(_++,typeof S=="number"?new ge(S):S);return f.add(d),o=[],d}function c(f,d,p,_,g=1){let m=_*.104,v=(M,x,b,S,y,T,E,C=0)=>a(f+_*M*g,x*g,d+b*g,S*g,y*g,T*g,E,0,_*C);v(0,1,0,18,4,24,Jt),v(-.6,4,2,14,3,15,Kn),v(0,p*.5,0,5,p,7,Jt),v(.7,p*.495,.1,4,p+.4,9,Kn),v(-2.7,p*.44,1,1.7,p*.88,7,zn),v(.3,p*.73,4.4,1.5,p*.49,.34,n),v(2.22,p*.72,2.4,.41,p*.48,3.7,Ar);for(let M=0;M<3;M++)v(1.55,p*.45+M*1.5,4.7,2.1,.21,1.3,zn),v(-2.67,p*.786+1.46*M,4.62,1.62,.235,.39,i);for(let M=0;M<11;M++)v(-2.59,p*.47+M*1.26,4.05,1.47,.73,.81,M%3?Jt:Kn),v(-2.59,p*.47+M*1.26,4.52,1.25,.086,.19,M%3?zn:n),v(2.87,p*.27+M*1.26,2,.81,1.15,3.6,M%4?Jt:zn);for(let M=0;M<12;M++)v(-8.28+M*1.5,2.32,11.71,1.21,2.43,.72,Kn),v(-8.28+M*1.5,2.57,11.97,1.12,1.43,.54,Jt);v(-4,p*.42,0,1,p*.704,2,Kn,-.063),v(3.2,p*.637,.24,2,p*.54,3.4,Jt),v(-3,p*.86,3,2.5,.53,8,Ar),v(-3,p*.68,3,2.5,.24,8,zn),v(0,p+1,0,7,2,11,Jt),v(-.5,p+2.2,0,10,.57,14,Ar),v(1,p+4,0,4,5,5,Jt),v(2,p+9,0,.25,8,.27,zn),v(2,p+13,0,.55,.45,.53,r),v(-6,p*.204,1.5,2.6,p*.44,3,Jt,-.255);for(let M=0;M<4;M++)v(-7+M*4.225,2.42,11.94,.95,.19,.4,n)}function u(f,d,p,_){function g(v,M,x,b,S,y,T,E=0,C=0){a(f+_*v,p*M,d+x,b,p*S,y,T,C,E*_)}let m=p*.153;g(0,.04,0,m*3.17,.136,m*2.3,Jt),g(m*.23,.076,0,m*3.73,.047,m*2.42,Kn),g(0,.114,0,m*3.09,.016,m*1.97,zn),g(0,.452,0,m,.738,m*1.27,Kn),g(0,.906,0,m*.65,.289,m*.88,Jt,.21),g(-m*.43,.52,0,m*.39,.871,m*.91,zn,.046),g(-m*.71,.54,0,m*.19,.895,m*.51,Jt,.046),g(m*.53,.42,7,m*.44,.84,m*.82,zn),g(m*.64,.667,0,m*.354,.486,m*.85,Jt,-.103),g(0,.67,m*.65,m*.19,.61,m*.21,Jt,.064),g(-m*.2,.49,m*.65,m*.04,.56,1.42,n),g(-m*.346,.686,m*.658,m*.026,.21,1,n),g(-m*.067,.192,m*.658,m*.48,.076,2.1,Ar),g(m*.26,.658,m*.87,m*.34,.031,m*.64,Kn),g(m*.13,.69,m*.72,m*.44,.029,m*.72,yg),g(-.361*m,.965,0,m,.024,m*.631,Ar,.13);for(let v=0;v<18;v++){let M=.18+.039*v;g(m*.316,M,m*.656,m*.19,.017,1.07,zn),g(m*.32,M,m*.695,m*.15,.004,.73,v%4?Kn:i),g(-m*.57-M*7,M,m*.44,m*.07,.006,2.25,Jt)}for(let v=0;v<10;v++){let M=ve(),x=(ve()-.5)*m*1.1;g(x,1+M*.054,0,.14+.46*ve(),.034+.127*M,.38,Jt),M>.7&&g(x,1.015+M*.115,0,.79,.003,.83,r)}for(let v=0;v<13;v++){let M=(1.34+ve()*1.86)*m,x=.12+ve()*.33;v%2&&(M*=-.58);let b=(ve()-.5)*m*2.45;g(M,x*.5,b,m*.47,x,m*.48,Jt),g(M,x+.008,b,m*.42,.029,m*.35,zn);for(let S=0;S<7;S++)g(M,x*(.41+.075*S),b+m*.247,m*.24,.002,.73,ve()>.5?n:Kn);g(M,x+.042,b,m*.05,.09,.63,Kn)}}u(-271,-531,163,-1),u(415,-504,142,1),c(-144,-190,35,-1,1.32),c(131,-151,31,1,1.18);for(let f=0;f<8;f++){for(let d=0;d<6;d++){let p=550+f*930+ve()*870,_=ve()>.5?1:-1;c(kt(p)+_*(84+ve()*54),-p,28+ve()*54,_,.52+ve()*.87)}for(let d of[-1,1]){let p=1090+f*900+ve()*635;u(kt(p)+d*(352+ve()*143),-p,89+ve()*325,d)}if(f===2||f===4||f===6){let d=620+f*937,p=kt(d),_=88+ve()*67;for(let g of[-1,1]){for(let m=0;m<3;m++)a(p+g*(116+m*94),_*.5,-d,9,_,14,Jt);a(p+g*105,_*.68,-d,8,_*.69,11,zn,0,g*.295),a(p+g*78,_-9,-d+3,2,27,3,n)}a(p,_,-d,1100,6,11,Kn),a(p,_+4,-d,1100,3,12,zn);for(let g=-30;g<31;g++)a(p+g*11,_-1,-d+6,6,.68,.71,g%4?n:i),a(p+g*11,_+7,-d,10,4,5,g%3?Jt:Ar)}l(s)}let h=[];for(let f=0;f<11;f++){a(0,0,0,96,11,27,Jt),a(4,6,0,83,4,21,zn),a(-9,-6,0,60,5,17,Kn),a(24,10,0,14,5,13,Jt),a(26,14,0,16,3,13,yg);for(let g=0;g<12;g++)a(g*7-36,-2,13.96,5.4,9,4,g%4?Kn:Ar),a(g*7-36,1,16.03,3.8,1,.6,g%4?i:n),a(g*7-36,8.9,0,2,ve()*5,13,Jt),a(g*7-36,-6.89,7,1,ve()*6,3,Jt);for(let g of[-1,1])a(g*41,-7,12,12,2,6,i),a(g*42,5,13,2,.8,1,r),a(g*47,1,0,9,7,24,zn);let p=new ot;l(p);let _=f===0?785:1700+ve()*5890;p.position.set(f===0?427:(ve()>.5?1:-1)*(352+ve()*1120),f===0?265:154+ve()*535,-_),p.rotation.y=-.38+ve()*.37,p.rotation.z=-.053,p.scale.setScalar(f===0?1.12:ve()*1.64+.72),s.add(p),h.push(p)}return f=>{for(let d=0;d<h.length;d++)h[d].rotation.z=-.042+.024*Math.sin(.45*f+d),h[d].position.x=(h[d].userData.x??=h[d].position.x)+Math.sin(f*.05+d*.007)*95}}function bg(s){let e=new Ht(1,1),t=new Ge({uniforms:Qe,transparent:!0,depthWrite:!1,side:tt,vertexShader:`varying vec3 p;varying vec2 st;
    void main(){
      st=uv;p=(instanceMatrix*vec4(position,1.)).xyz;
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,fragmentShader:`
    ${bt}
    varying vec3 p;varying vec2 st;
    void main(){
      if(p.y<0.)discard;
      float d=length(p-cameraPosition);
      vec2 q=vec2(p.x+p.z*.3,p.y)*vec2(.015,.034);
      float a=fbm(q+vec2(clockT*.089,floor(p.z*.003)));
      vec2 u=st*2.-1.;
      float k=smoothstep(.0,.5,1.-length(u))*smoothstep(.0,32.,p.y)*smoothstep(.22,.73,a);
      k*=smoothstep(42.,162.,d)*(1.-smoothstep(1450.,4700.,d));
      vec3 c=mix(vec3(.19,.37,.54),vec3(1.,.59,.368),pow(max(0.,dot(normalize(p-cameraPosition),sun)),19.));
      gl_FragColor=vec4(c,k*.128);
    }`}),n=new Nt(e,t,116),i=new ct;for(let r=0;r<116;r++){let o=ve()*8542;i.position.set(kt(o)+(r%2?1:-1)*(148+ve()*266),15+ve()*81,-o),i.scale.set(ve()*393+242,ve()*146+48,1),i.rotation.y=(ve()-.5)*1.07,i.updateMatrix(),n.setMatrixAt(r,i.matrix)}s.add(n)}function Sg(s,e){let t=new yt,n=Float32Array.from({length:1450*3},ve);t.setAttribute("position",new Dt(n,3));let i={...Qe,anchor:{value:new B},flying:{value:0}},r=new Ps(t,new Ge({uniforms:i,blending:dt,depthWrite:!1,transparent:!0,vertexShader:`uniform vec3 pilot;uniform float clockT,velocity,flying;varying float glow;
 void main(){
   vec3 p=(position-.5)*vec3(172.,82.,210.);
   p.x+=sin(clockT*.66+p.z)*1.9;
   p.y+=cos(clockT*.91+p.x)*1.2;
   p.z=mod(p.z+clockT*3.-pilot.z,210.)-175.;
   vec4 vp=modelViewMatrix*vec4(p+pilot,1.);
   glow=(.29+.61*position.x)*smoothstep(1.,18.,-vp.z)*(1.-smoothstep(41.,159.,-vp.z));
   gl_Position=projectionMatrix*vp;
   gl_PointSize=clamp((74.+position.y*97.)/max(1.,-vp.z),1.,7.);
 }`,fragmentShader:`varying float glow;void main(){
    float f=max(0.,1.-length(gl_PointCoord-.5)*2.);
    gl_FragColor=vec4(1.2,1.6,2.,f*f*glow);
 }`}));s.add(r),r.frustumCulled=!1;let o=new Ps(t,new Ge({uniforms:i,transparent:!0,depthWrite:!1,blending:dt,vertexShader:`uniform vec3 pilot;uniform float clockT,velocity,flying;varying float glow;
   void main(){
     float t=fract(position.x+clockT*(.9+position.z*.47));
     float h=sin(t*3.14)*(.44+position.z*1.36)*(1.+velocity);
     vec3 p=vec3((position.y<.5?-1.:1.)*(1.+t*(8.+position.z*7.)+position.x*2.),h,.4+28.*t);
     p.x+=pilot.x;p.z+=pilot.z;
     vec4 v=modelViewMatrix*vec4(p,1.);
     gl_Position=projectionMatrix*v;
     gl_PointSize=clamp((36.+position.z*121.)/max(1.,-v.z),1.,8.);
     glow=exp(-max(0.,pilot.y-4.)*.16)*(1.-t)*(.12+flying*.51);
   }`,fragmentShader:`varying float glow;void main(){
     float f=max(0.,1.-length(gl_PointCoord-.5)*2.);
     gl_FragColor=vec4(.41,.65,.95,f*glow);
   }`}));o.frustumCulled=!1,s.add(o);let a=[];for(let h of[!1,!0])for(let f of[-1,1]){let d=new yt,p=new Float32Array(138),_=[],g=[];for(let v=0;v<23;v++){_.push(0,v/22,1,v/22);let M=v*2;v&&g.push(M-2,M-1,M+1,M-2,M+1,M)}d.setAttribute("position",new Dt(p,3).setUsage(Bn)),d.setAttribute("uv",new it(_,2)),d.setIndex(g);let m=new ze(d,new Ge({uniforms:i,side:tt,blending:dt,depthWrite:!1,transparent:!0,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float flying,velocity;
     void main(){
       float f=pow(max(0.,1.-abs(2.*v.x-1.)),1.5)*pow(1.-v.y,2.);
       gl_FragColor=vec4(.093,.64,1.7,f*flying*(.46+.52*velocity));}`}));m.frustumCulled=!1,s.add(m),a.push({wing:h,s:f,geom:d,arr:p,m,hist:[]})}let l=new B,c=new B,u=new B;return(h,f,d)=>{i.flying.value=d,e.updateMatrixWorld();for(let{wing:p,s:_,geom:g,arr:m,m:v,hist:M}of a){if(v.visible=d>.01,!v.visible){M.length=0;continue}let x=p?l.set(_*6.36,.04,3.58):l.set(_*1.933,0,4.16);x.applyMatrix4(e.matrixWorld),(h>0||!M.length)&&M.unshift(x.clone()),M.length>90&&M.pop();let b=0;for(let S=0;S<23;S++){let y=(p?.9:.56)*S;for(;b+1<M.length&&M[b+1].z-x.z<y;)b++;let T=M[b],E=M[b+1]||T,C=E.z-T.z;c.copy(T).lerp(E,C>1e-4?Math.min(1,(x.z+y-T.z)/C):0),u.copy(f.position).sub(c);let I=u.x;u.x=-u.y,u.y=I,u.z=0,u.normalize().multiplyScalar(p?.06+S*.004:.32+S*.015),c.clone().add(u).toArray(m,S*6),c.sub(u).toArray(m,S*6+3)}g.attributes.position.needsUpdate=!0}}}var mu=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},yb=new cs(-1,1,1,-1,0,1),ef=class extends yt{constructor(){super(),this.setAttribute("position",new it([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new it([0,2,0,0,2,0],2))}},Mb=new ef,Bs=class{constructor(e){this._mesh=new ze(Mb,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,yb)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Wa=new B(.44,.177,-1).normalize(),Tg=`varying vec2 st;
 void main(){st=uv;gl_Position=vec4(position.xy,1.,1.);}`,wg=`
 varying vec2 st;uniform mat3 rot;uniform vec2 lens;
 vec3 ray(){return normalize(rot*vec3((2.*st-1.)*lens,-1.));}
`;function bb(){let e=new Uint8Array(884736);for(let n=0;n<e.length;n++)e[n]=ve()*256;let t=new Cs(e,96,96,96);return t.format=Ns,t.type=_n,t.wrapR=t.wrapS=t.wrapT=Wn,t.minFilter=t.magFilter=Vt,t.needsUpdate=!0,t}var Sb=`
 ${bt}
 ${wg}
 precision highp sampler3D;
 uniform sampler3D field;uniform vec3 eye;uniform int steps;
 float n3(vec3 p){return textureLod(field,p/96.,0.).x;}
 float cover(vec3 p){
   float band=1.-smoothstep(105.,685.,p.y);
   float puff=n3(p*.00094+vec3(15.,.2,7.1));
   return .23+.48*band+.822*(puff-.49)-max(0.,p.y-665.)*.00043;
 }
 float density(vec3 p,int fine){
   float h=cover(p);
   if(h<.04)return 0.;
   vec3 q=p*vec3(.00213,.00296,.00213);
   float m=n3(q)*.52+n3(q*2.29)*.261+n3(q*4.53)*.14;
   if(fine==1)m+=n3(q*10.11)*.076+n3(q*24.17)*.04;
   else m+=.047;
   return max(0.,m+h-.927);
 }
 float hash(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
 void main(){
   vec3 D=ray();
   float h=eye.y;
   float start=0.,stop=14900.;
   if(h>1350.){if(D.y>-.001){gl_FragColor=vec4(0.);return;}start=(1350.-h)/D.y;}
   if(D.y<-.001)stop=min(stop,(-155.-h)/D.y);
   if(D.y>.001)stop=min(stop,(1350.-h)/D.y);
   if(stop<start){gl_FragColor=vec4(0.);return;}
   float s=sat(dot(D,sun));
   float len=stop-start;
   float stepSize=clamp(len/float(steps),10.,267.);
   float t=start+stepSize*hash(gl_FragCoord.xy)*.78;
   vec4 sum=vec4(0.);
   for(int i=0;i<74;i++){
     if(t>stop||sum.a>.989||i>=steps+3)break;
     vec3 p=eye+t*D+vec3(clockT*6.4,0.,clockT*3.1);
     float den=density(p,1);
     if(den>.004){
       float fade=exp(-t*.000091);
       float shade=density(p+sun*79.+vec3(0.,18.,0.),0)*4.6;
       shade+=density(p+sun*244.+vec3(0.,48.,0.),0)*5.73;
       float b=exp(-shade)*(.61+.51*smoothstep(0.,722.,p.y));
       float soft=exp(-den*6.);
       vec3 base=mix(vec3(.011,.042,.091),vec3(.151,.244,.357),smoothstep(-90.,619.,p.y));
       vec3 forward=vec3(1.,.48,.18)*(.56*pow(s,6.)+1.16*pow(s,48.));
       vec3 c=base*(.67+.51*soft)+(vec3(.88,.476,.198)+forward)*b*(.49+.89*soft);
       vec3 haze=vec3(.158,.27,.491)+vec3(.41,.14,.084)*pow(s,5.)+forward;
       c=mix(haze,c,fade);
       float a=1.-exp(-den*.055*stepSize);
       sum+=(1.-sum.a)*vec4(c*a,a);
     }
     t+=stepSize;
   }
   sum*=1.-smoothstep(-.029,.043,D.y);
   gl_FragColor=sum;
 }`,Tb=`
 ${bt}
 ${wg}
 uniform sampler2D clouds;uniform vec2 texel;
 float hash(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
 vec3 globe(vec3 d,vec3 bg,vec3 c,float radius,vec3 tint){
   float b=dot(c,d);if(b<.2)return bg;
   float D=b*b-1.+radius*radius;
   float h=sqrt(max(0.,1.-b*b))/radius;
   if(h>1.3)return bg;
   float view=0.;
   if(D>0.){
      vec3 n=normalize(d*(b-sqrt(D))-c);
      float a=dot(n,normalize(vec3(.91,.018,-.31)));
      float l=smoothstep(-.04,.85,a);
      float f=fbm(n.xy*7.57);
      float e=fbm(n.yz*34.+f*3.);
      vec3 land=mix(vec3(.037,.092,.177),vec3(.328,.465,.507),smoothstep(.45,.73,e*.47+f*.69));
      float strips=fbm(vec2(n.y*153.+6.*f,n.x*5.));
      vec3 body=mix(land,tint,strips*.81);
      bg=mix(vec3(.009,.024,.081),body,l);
      bg+=vec3(.23,.413,.71)*pow(1.-sat(dot(n,-d)),3.4)*(.14+l);
   }
   return bg+(vec3(.17,.536,.96)*exp(-abs(h-1.)*56.)+vec3(.039,.155,.39)*exp(-abs(h-1.)*14.))*(.46+sat(d.x+.46));
 }
 void main(){
   vec3 d=ray();
   float s=sat(dot(sun,d));float h=max(0.,d.y);
   vec2 uv=vec2(atan(d.x,-d.z),asin(clamp(d.y,-1.,1.)));
   float v=fbm(uv*4.36+vec2(12.,3.));
   float u=fbm(uv*17.+v*3.26);
   float dust=exp(-abs(uv.y+.34*uv.x+.1-.56*v)*6.6);
   vec3 col=vec3(.004,.013,.047)+vec3(.088,.19,.298)*dust*pow(u+v*.47,3.);
   for(int i=0;i<2;i++){
      vec2 a=uv*(231.+float(i)*111.);
      col+=vec3(.74,.81,1.)*pow(hash(floor(a)),126.)*exp(-length(fract(a)-.5)*16.)*4.;
   }
   vec3 center=normalize(vec3(-.374,.37,-1.));
   vec3 axis=normalize(vec3(-.37,1.,.353));
   float z=dot(center,axis)/dot(d,axis);
   float r=length(d*z-center)/.308;
   col=globe(d,col,center,.308,vec3(.257,.604,.713));
   if(z>0.&&r>1.1&&r<2.27&&(dot(center,d)<.951||z<.7)){
     float b=smoothstep(1.14,1.53,r)*(1.-smoothstep(1.79,2.27,r));
     if(r>1.65&&r<1.7)b*=.13;
     float m=noise2(vec2(r*93.,8.))*.83+.26*noise2(vec2(r*466.,6.));
     col=mix(col,vec3(.454,.618,.741)*(.42+m),b*.59);
   }
   col=globe(d,col,normalize(vec3(.105,.34,-1.)),.053,vec3(.476,.332,.266));
   col=globe(d,col,normalize(vec3(.39,.37,1.)),.174,vec3(.323,.207,.36));
   vec3 horizon=vec3(.278,.546,.841)+vec3(.92,.27,.084)*pow(s,5.);
   col=mix(col,horizon,exp(-h*8.)*.98);
   col+=vec3(.05,.168,.31)*exp(-h*2.44);
   float a=length(sun-d);
   col+=vec3(.97,.384,.113)*(.257*pow(s,6.)+1.11*pow(s,93.)+.919*exp(-a*22.));
   col+=vec3(1.,.653,.27)*(.0017/(a*a+.00035)+20.*(1.-smoothstep(.027,.028,a)));
   col+=vec3(.31,.431,.59)*smoothstep(.625,.819,fbm(uv*vec2(8.,74.)+u*4.))*exp(-h*4.);
   vec4 f=texture2D(clouds,st)*.4;
   f+=.15*(texture2D(clouds,st+texel)+texture2D(clouds,st-texel)+texture2D(clouds,st+texel*vec2(1.,-1.))+texture2D(clouds,st-texel*vec2(1.,-1.)));
   col=col*(1.-f.a)+f.rgb;
   gl_FragColor=vec4(col,1.);
 }`;function Ag(s,e,t){let n=new Gt(2,2,{type:zt,depthBuffer:!1}),i={...Qe,sun:{value:Wa},eye:{value:t.position},rot:{value:new rt},lens:{value:new be},clouds:{value:n.texture},field:{value:bb()},texel:{value:new be},steps:{value:52}},r=new Ge({uniforms:i,vertexShader:Tg,fragmentShader:Sb,depthWrite:!1,depthTest:!1}),o=new Bs(r),a=new Ge({uniforms:i,vertexShader:Tg,fragmentShader:Tb,depthWrite:!1,depthTest:!1}),l=new ze(new Ht(2,2),a);return l.frustumCulled=!1,l.renderOrder=-100,s.add(l),c=>{let u=c?1064:648,h=Math.min(740,Math.round(u/t.aspect));u=Math.min(u,Math.round(h*t.aspect)),n.setSize(u,h),i.texel.value.set(.59/u,.59/h),i.steps.value=c?60:38,t.updateMatrixWorld(),i.rot.value.setFromMatrix4(t.matrixWorld);let f=Math.tan(t.fov*Math.PI/360);i.lens.value.set(f*t.aspect,f),e.setRenderTarget(n),o.render(e),e.setRenderTarget(null)}}var Xa=(...s)=>new B(...s),wb=Xa(),Ab=Xa(),Eg=Xa(),tf=Xa(),Rg=Xa();function zs(s,e,t,n,i=1,r=108){let o=new yt,a=new Float32Array(r*6),l=new Float32Array(r*4),c=[];for(let _=1;_<r;_++){let g=_*2;c.push(g-2,g-1,g,g,g-1,g+1)}o.setIndex(c),o.setAttribute("position",new Dt(a,3).setUsage(Bn)),o.setAttribute("uv",new Dt(l,2).setUsage(Bn));let u=new Ge({uniforms:{colorA:{value:new ge(n)},intensity:{value:i}},transparent:!0,depthWrite:!1,side:tt,blending:dt,vertexShader:"varying vec2 s;void main(){s=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 s;uniform vec3 colorA;uniform float intensity;
  void main(){float k=abs(s.x*2.-1.);float u=clamp(1.-s.y,0.,1.);
   gl_FragColor=vec4(colorA,(.63*exp(-k*7.)+.49*(1.-k))*u*u*intensity);}`}),h=new ze(o,u);s.add(h),h.frustumCulled=!1,h.visible=!1;let f=[];function d(_,g,m=1){let v=f[0];if((!v||v.distanceTo(_)>t*.008)&&f.unshift(f.length>=r?f.pop().copy(_):_.clone()),f.length<2)return;h.visible=!0,u.uniforms.intensity.value=i*m;let M=0,x=0;for(let b=0;b<f.length;b++){let S=f[b],y=f[Math.max(0,b-1)],T=f[Math.min(b+1,f.length-1)];Rg.subVectors(T,y),Eg.subVectors(g.position,S),M+=S.distanceTo(y);let E=Math.min(M/t,1);if(tf.crossVectors(Rg,Eg).normalize().multiplyScalar(e*(.77+E*1.87)*(.8+.2*m)),wb.copy(S).add(tf).toArray(a,b*6),Ab.copy(S).sub(tf).toArray(a,b*6+3),l[b*4]=0,l[b*4+1]=E,l[b*4+2]=1,l[b*4+3]=E,x++,E>=1)break}o.setDrawRange(0,6*(x-1)),o.attributes.position.needsUpdate=o.attributes.uv.needsUpdate=!0}function p(){f.length=0,h.visible=!1}return{mesh:h,tick:d,clear:p}}function Cg(s){let e=new In(7.8,.16,8,96,1,!0);e.translate(0,4,0),e.rotateX(Math.PI/2);let t={value:0},n=new ze(e,new Ge({uniforms:{...Qe,pulse:t},transparent:!0,depthWrite:!1,side:tt,blending:dt,vertexShader:"varying vec2 s;void main(){s=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${bt}
    varying vec2 s;uniform float pulse;
    void main(){
     float n=noise2(vec2(s.x*146.,s.y*4.-clockT*8.));
     float k=smoothstep(.06,.74,s.y)*(1.-smoothstep(.61,.94,s.y));
     k*=.47+.53*n;
     gl_FragColor=vec4(.57,.855,1.15,k*pulse);
    }`}));return n.position.z=-3.4,s.add(n),i=>{n.visible=i>.01,t.value=i}}function gu(s){let e=new Yn;e.setIndex([0,1,2,0,2,3]),e.setAttribute("position",new it([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),e.setAttribute("seeds",new on(Float32Array.from({length:1050},ve),3));let t={value:0},n={value:new B},i=new Ge({uniforms:{...Qe,intensity:t,face:n},blending:dt,transparent:!0,depthWrite:!1,side:tt,vertexShader:`attribute vec3 seeds;uniform vec3 pilot,face;uniform float intensity;
    varying vec2 v;varying float weight;
    void main(){
     vec3 p=mod(seeds*170.+85.-pilot,170.)-85.;
     float d=length(p);
     float h=(.009+.044*seeds.y)*(.69+intensity*.71);
     vec3 perp=normalize(cross(p+pilot-cameraPosition,face));
     vec3 w=p+pilot-face*position.y*(.67+seeds.x*9.)*intensity+perp*position.x*h;
     v=position.xy;
     weight=(1.-smoothstep(41.,85.,d))*smoothstep(1.,11.,length(p+pilot-cameraPosition))*intensity;
     gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
    }`,fragmentShader:`varying vec2 v;varying float weight;
    void main(){gl_FragColor=vec4(.672,.861,1.28,(1.-abs(v.x))*(1.-v.y)*weight*.74);}`}),r=new ze(e,i);return r.frustumCulled=!1,s.add(r),(o,a)=>{n.value.copy(o),t.value=a,r.visible=a>.035}}var Ig=globalThis.meridianBinaries["Kite.glb"];var Pg=globalThis.meridianBinaries["Bastion.glb"];var{sin:xu,cos:qa,PI:Lg,max:o2,min:a2}=Math,nf=(...s)=>new B(...s);function sf(s,e=146e-6){for(let t of s.children){let n=t.material;n?.isMeshStandardMaterial&&(n.envMapIntensity=.82,n.onBeforeCompile=i=>{i.vertexShader=`varying vec3 obj;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
obj=position;`),i.uniforms.grain=Qe.grain,i.fragmentShader=`varying vec3 obj; uniform sampler2D grain;
`+i.fragmentShader.replace("#include <opaque_fragment>",`
       float d=length(vViewPosition);
       vec2 p=obj.xy+obj.z*vec2(.31,.83);
       float f=texture2D(grain,p*vec2(.004,.00049)).r;
       float m=texture2D(grain,p*.00081).b;
       float panel=min(fract(p.x*.14),fract(p.y*.217));
       outgoingLight*=.63+.26*f+.22*m;
       outgoingLight*=.77+.23*smoothstep(.005,.043,panel);
       outgoingLight=mix(outgoingLight,vec3(.26,.44,.653),1.-exp(-d*${e.toFixed(7)}));
       #include <opaque_fragment>`)},n.customProgramCacheKey=()=>"fogPBR"+e)}}function Eb(s,e){let t=new ot,n=new ot;e.traverse(u=>{if(u.isMesh){let h=u.clone();h.material=u.material.clone(),h.material.onBeforeCompile=()=>{},h.material.emissiveIntensity*=.25,n.add(h)}}),sf(n,93e-6);for(let u=0;u<3;u++){let h=u?n.clone():n,f=[31,27,23][u];h.scale.setScalar(f),h.rotation.set(...[[.46,-.78,.13],[.24,-.53,.28],[1.13,.2,.53]][u]),h.position.set(...[[-6440,65,-6900],[5730,588,4861],[-5043,315,3297]][u]),t.add(h)}s.add(t);let i=new Nt(new Mt,new Ge({uniforms:{...Qe,sun:{value:Wa}},transparent:!0,depthWrite:!1,vertexShader:`varying vec3 P,N,C;
    void main(){P=(instanceMatrix*vec4(position,1.)).xyz;N=mat3(instanceMatrix)*normal;C=instanceColor;
       gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
    }`,fragmentShader:`${bt}
    varying vec3 P,N,C;
    void main(){
      if(P.y<515.)discard;
      float h=P.y;
      float a=smoothstep(516.,1040.,h);
      vec2 p=vec2(P.x+P.z*.71,h);
      float f=.60+.37*texture2D(grain,p*vec2(.0006,.00016)).r;
      float w=texture2D(grain,floor(p/vec2(5.1,8.))*vec2(.14,.25)).r;
      vec3 c=C*f*(vec3(.193,.328,.47)+vec3(1.71,.78,.36)*sat(dot(normalize(N),sun)));
      if(C.r>1.)c=C;
      else if(w>.91&&fract(h*.24)>.79)c+=vec3(.88,.37,.19);
      c=mix(vec3(.38,.539,.716),c,a);
      gl_FragColor=vec4(mist(c,P,1.1),a);
    }`}),6400),r=new ct,o=0;function a(u,h,f,d,p,_,g,m=0){r.position.set(u,h,f),r.scale.set(d,p,_),r.rotation.z=m,r.updateMatrix(),i.setMatrixAt(o,r.matrix),i.setColorAt(o++,typeof g=="number"?new ge(g):g)}let l=new ge(6.1,.634,.084);for(let u=0;u<27;u++){let h=u*2.4+.39,f=4230+ve()*4860,d=f*xu(h),p=f*qa(h),_=(760+ve()*1766)*(qa(h)<-.88?.47:1);a(d,_*.49,p,126,_,156,1780280),a(d,_*.64,p,149,_*.71,101,5923947,.057),a(d-51,_*.57,p+72,9,_*.56,19,l),a(d,_,p,94,_*.041,124,2569797);for(let g=0;g<19;g++){let m=ve()*Lg*2,v=ve()*362,M=256+ve()*(_*.59-163);a(d+v*qa(m),M/2,p+v*xu(m),ve()*86+16,M,ve()*88+13,g%3?2569795:7504010),g%3===0&&a(d+v*qa(m),M,p+v*xu(m),12,12,12,l)}for(let g=0;g<13;g++){let m=ve()*129+4;a(d+ve()*81-40,_+m*.54,p+ve()*61-31,3,m,3,1188140)}}i.count=o,s.add(i);let c=new Nt(new ei(1,1),new Wt({color:3424336,metalness:.57,roughness:.65}),450);for(let u=0;u<c.count;u++){let h=ve()*2*Lg,f=3e3+ve()*3670,d=ve()**5*31+4;r.position.set(f*qa(h),620+ve()*1400,f*xu(h)),r.scale.set(d*1.5,d*.78,d),r.rotation.set(h*3,u,h*.66),r.updateMatrix(),c.setMatrixAt(u,r.matrix)}return s.add(c),u=>{n.rotation.z=.015*u,c.rotation.y=.0037*u}}function Rb(s){let e=new ot;e.add(s);let t=Dg(e,0,0,0,36),n=[[-171,0,87],[171,0,87],[0,112,54]].map(([r,o,a])=>Dg(e,r,o,a,15)),i=new ze(new ss(1,64,36),new Ge({uniforms:Qe,side:tt,depthWrite:!1,transparent:!0,blending:dt,vertexShader:`varying vec3 n,view;varying vec2 u;
    void main(){u=uv;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;view=-p.xyz;n=normalMatrix*normal;}`,fragmentShader:`varying vec3 n,view;varying vec2 u;uniform float clockT;
    void main(){
      float a=1.-abs(dot(normalize(n),normalize(view)));
      vec2 g=u*vec2(72.,38.);g.x+=.5*mod(floor(g.y),2.);
      float grid=1.-smoothstep(.0,.064,min(abs(fract(g.x)-.5),abs(fract(g.y)-.5)));
      float flash=exp(-abs(fract(u.y+clockT*.16)-.5)*49.);
      gl_FragColor=vec4(1.,.046,.011,.27*pow(a,3.)+.022*grid+.048*flash);
    }`}));i.scale.set(116,108,97),e.add(i);for(let r of[-1,1])St(e,r*245,3,75,116,22,16721929,.79),St(e,r*115,-3,78,130,13,16740644,.57);return{frame:e,nodes:n,core:t,shield:i}}function Dg(s,e,t,n,i){let r=new ot;r.position.set(e,t,n),r.scale.setScalar(i),r.add(new ze(new ei(.84,2),new Wt({color:7736839,emissive:16721412,emissiveIntensity:2.84,flatShading:!0}))),r.add(new ze(new ei(.91,1),new wt({color:16756050,wireframe:!0})));for(let a=0;a<3;a++){let l=new ze(new Ni(1.07,.047,6,52),new wt({color:new ge(7,1.18,.113)}));l.rotation.set(.44*a,a*.813,a),r.add(l)}let o=St(r,0,0,.95,i*7,i*7,16718336,1.87);return St(r,0,0,1,i*12,i*.7,16743444,2.36),s.add(r),r}async function Ng({renderer:s,camera:e,scene:t,ship:n,gate:i,fx:r}){let o=new yi;o.userData.sunGlare=!0,o.userData.sunDirection=Wa,o.environment=t.environment;let a=Ag(o,s,e),l=pu(o,s,Wa),[c,u]=await Promise.all([Ha(Ig),Ha(Pg)]);sf(c,263e-6),sf(u,139e-6);let h=Rb(u);o.add(h.frame);let f=Eb(o,i),d=gu(o),p=[];for(let v of[-1,1])p.push({r:zs(o,.26,211,12839423,.79),p:nf(v*6.36,.04,3.51)}),p.push({r:zs(o,.46,116,1620991,1.72),p:nf(v*1.933,0,4.33)});let _=nf();function g(){for(let{r:v}of p)v.clear()}function m(v,M,x,b,S){n.parent!==o&&o.add(n),Qe.clockT.value=v,n.updateMatrixWorld(),Qe.pilot.value.copy(n.position),l(n.position);for(let{r:y,p:T}of p)x<1||!n.visible?y.clear():y.tick(_.copy(T).applyMatrix4(n.matrixWorld),e,.84+b*.59);d(S,x>0?.95+b*.77:0),f(v),a(M),r.draw(o,e)}return{scene:o,draw:m,resetTrails:g,citadel:h,kite:c}}var Ug=globalThis.meridianBinaries["ignition.mp3"];var Fg=globalThis.meridianBinaries["skyfront.mp3"];var Og=globalThis.meridianBinaries["reactors.wav"];var Cb=new URLSearchParams(location.search),Hs=!1,{min:ps,max:$a,sin:af,PI:m2}=Math,Ib=s=>ps(1,$a(0,s)),Gs=()=>Hs?window.movieTime||0:Ot.currentTime,Pb=new OfflineAudioContext(2,1,32e3),[Lb,Db,kg]=await Promise.all([Ug,Fg,Og].map(s=>Pb.decodeAudioData(s.slice().buffer))),Vg={turbine:[0,6],exhaust:[6,3],cannon:[9,2],thrust:[11,6.9],mass:[17.9,5],steel:[22.9,7.7]},Ot,Ya,Gg,lf,Jn,Ja=!1,Za=!1,Ka=!1,To=!1,ja,Hg,cf,wo,vu=-10,rf=!1,of=-1,yu=0,uf=[],So={},Vn=(s,e)=>{let t=Ot.createGain();return t.gain.value=s,e&&t.connect(e),t},bu=(s,e)=>{let t=Ot.createStereoPanner();return t.pan.value=ps(1,$a(-1,s)),t.connect(e),t},Er=(s,e,t,n)=>{let i=Ot.createBiquadFilter();return i.type=s,i.frequency.value=e,i.Q.value=t,i.connect(n),i};function Nb(s){let e=Ot.createWaveShaper(),t=Float32Array.from({length:16385},(n,i)=>.967*Math.tanh((i/8192-1)*2.08));return e.curve=t,e.oversample="2x",e.connect(s),Vn(.56,e)}function Mu(s){let e=uf;return e.push(s),Hs||(s.onended=()=>{let t=e.indexOf(s);t>=0&&e.splice(t,1)}),s}function Bg(){if(Ot)return;Ot=Hs?new OfflineAudioContext(4,48e3*(Number(Cb.get("duration"))||104),48e3):new AudioContext({latencyHint:"interactive"}),Ya=Vn(Za?0:.94);let s=Nb(Ya),e=Er("highpass",29,.71,s),t=Er("lowpass",4750,.53,e);if(Gg=Vn(.839,t),lf=Vn(Ka?0:1,s),Hs){window.audioBus=Ot,window.cueSheet=[];let i=Ot.createChannelMerger(4);i.connect(Ot.destination);for(let[r,o]of[[Ya,0],[e,2]]){let a=Ot.createChannelSplitter(2);r.connect(a),a.connect(i,0,o),a.connect(i,1,o+1)}}else Ya.connect(Ot.destination);ja=Ot.createBuffer(2,Ot.sampleRate*4,Ot.sampleRate);let n=48474;for(let i=0;i<2;i++){let r=ja.getChannelData(i);for(let o=0;o<r.length;o++)n=Math.imul(n,1664525)+1013904223>>>0,r[o]=n/2147483648-1}}function Ao(s,e){let t=Mu(Ot.createBufferSource());return t.buffer=s,t.connect(e),t}function _u(s,e,t,n=1){let i=Vn(e,t),r=Ao(kg,i),[o,a]=Vg[s];return r.loop=!0,r.loopStart=o,r.loopEnd=o+a,r.playbackRate.value=n,r.start(Gs(),o),{g:i.gain,pitch:r.playbackRate}}function kn(s,e,t,n=.07){s.setTargetAtTime(e,t,n)}function hf(s,e,t,n,i=.04,r=0){let o=e+ps(i,n*.72);s.setValueAtTime(0,e),s.linearRampToValueAtTime(t,o),r>0&&s.linearRampToValueAtTime(t*.82,o+r),s.exponentialRampToValueAtTime(14e-5,e+n),s.linearRampToValueAtTime(0,e+n+.018)}function nn(s,e,t,n,i,r=.042){for(let[o,a]of[[1,1],[2.01,.302],[3.02,.083]]){let l=Vn(0,Jn),c=Mu(Ot.createOscillator());c.type="sine",c.frequency.setValueAtTime(e*o,s),c.frequency.exponentialRampToValueAtTime(t*o,s+n*.58),hf(l.gain,s,i*a,n,r,n*.064),c.connect(l),c.start(s),c.stop(s+n+.024)}}function ks(s,e,t,n,i,r=0,o=1){let a=Vn(0,bu(r,Jn)),l=Er("bandpass",e,o,a),c=Ao(ja,l);l.frequency.setValueAtTime(e,s),l.frequency.exponentialRampToValueAtTime(t,s+n*.84),hf(a.gain,s,i,n,n*.17,n*.13),c.loop=!0,c.start(s,yu*.131%2.9),c.stop(s+n+.02)}function Ai(s,e,t,n=1,i=0,r=i,o=0,a=0){let[l,c]=Vg[s],u=ps(a||20,(c-o)/n),h=bu(i,Jn),f=Vn(0,h),d=Ao(kg,f);h.pan.setValueAtTime(ps(1,$a(-1,i)),e),h.pan.linearRampToValueAtTime(ps(1,$a(-1,r)),e+u*.72),d.playbackRate.value=n,f.gain.setValueAtTime(0,e),f.gain.linearRampToValueAtTime(t,e+ps(.055,u*.102)),f.gain.linearRampToValueAtTime(t*.88,e+u*.32),f.gain.linearRampToValueAtTime(0,e+u),d.start(e,l+o),d.stop(e+u)}function Vs(s,e,t,n=0){let i=Er("lowpass",864,.68,bu(n,Jn));for(let[r,o,a]of[[0,.86,1],[.137,.44,.68],[.42,.28,.49]]){let l=Er("lowpass",a*677,.57,i),c=Ot.createGain();c.connect(l);let u=Ao(ja,c),h=s+r,f=t*(.76+r*.65);u.loop=!0,u.start(h,2.7*r),u.stop(h+f+.086),l.frequency.setValueAtTime((622+168*af(s*16))*a,h),l.frequency.exponentialRampToValueAtTime(88,h+f*.69),hf(c.gain,h,e*o*3.38,f,.043+r*.31,.071*t)}}function Ub(){let s=Gs(),e=bu(0,Jn),t=Er("bandpass",390,.78,e),n=Vn(0,t),i=Ao(ja,n);i.loop=!0,i.start(s);let r=_u("turbine",.14,Jn,.83),o=_u("exhaust",0,e,.8),a=Vn(0,Jn),l=[1,1.018,2.003,3.02].map((p,_)=>{let g=Mu(Ot.createOscillator());return g.frequency.value=42*p,g.connect(Vn([.49,.37,.28,.14][_],a)),g.start(s),{osc:g,r:p}});Hg={turbine:r,jet:o,rotor:a.gain,motor:l,wind:t.frequency,airPan:e.pan,gust:n.gain};let c=Vn(.69,Jn),u=Mu(Ot.createOscillator());u.frequency.value=To?13.34:8.51,u.connect(Vn(.345,c.gain)),u.start(s);let h=Er("lowpass",1180,.64,c),f=_u("cannon",0,h,1.13),d=_u("exhaust",0,h,.53);cf={gun:f,drive:d}}function zg(){if(!Ot||!Ja)return;Ja=!1;let s=Gs();for(let e of uf)try{e.stop(s+.54)}catch{}uf=[],Jn.gain.cancelScheduledValues(s),kn(Jn.gain,0,s,.092),wo.gain.cancelScheduledValues(s),kn(wo.gain,0,s,.08)}var xt={prime(){Hs||Bg()},start(s=!1){zg(),Bg(),To=s,Ja=!0,yu=0,So={},of=-1,vu=-10,rf=!1,Hs||Ot.resume();let e=Gs();Jn=Vn(.001,Gg),Jn.gain.linearRampToValueAtTime(1,e+.19),wo=Vn(To?.432:.6,lf);let t=Ao(To?Db:Lb,wo);t.loop=!0,t.start(e,To?0:16.8),Ub(),this.cue("launch")},toggle(){return Za=!Za,Ot&&kn(Ya.gain,Za?0:.94,Gs(),.034),Za},music(){return Ka=!Ka,Ot&&kn(lf.gain,Ka?0:1,Gs(),.136),Ka},pause(s){Ot&&!Hs&&(s?Ot.suspend():Ot.resume())},stop:zg,update(s,e,t=0,n=0){if(!Ja)return;let i=Gs(),r=Ib(s/(To?502:198)),o=i-vu<.169&&n===0;if(o!==rf&&(rf=o,kn(cf.gun.g,o?.93:0,i,o?.027:.075),kn(cf.drive.g,o?.292:0,i,o?.031:.115)),i-of<.024)return;of=i;let a=ps(1,Math.abs(t)*.54),l=n>0?.39:r,c=n>0?.04:e,u=Hg;kn(u.rotor,.031+.028*l+.025*c,i,.146);for(let{osc:h,r:f}of u.motor)kn(h.frequency,f*(38+l*18+10*c+a*3+af(1.7*i)*.84),i,.106);kn(u.turbine.pitch,.72+.47*l+.13*c,i,.181),kn(u.turbine.g,.17+.132*l,i,.193),kn(u.jet.pitch,.68+.42*l+.19*c,i,.091),kn(u.jet.g,.08+.126*l+.25*c+a*.056,i,.117),kn(u.wind,290+r*452+a*260+360*c,i,.176),kn(u.gust,.107+.111*r+.17*c+.077*a,i,.102),kn(u.airPan,ps(.64,$a(-.64,-.277*t)),i,.21)},cue(s,e=0,t=1){if(!Ja)return;let n=Gs();if(s==="shot"||s==="pulse"){let c=n-vu>.28;if(vu=n,!c&&n<(So.salvo||0)-.13||!c&&n<(So.guns||0))return;So.guns=n+.335,s=c?"attack":"hold"}if(n<(So[s]||0))return;So[s]=n+({flyby:1.16,pass:.56,impact:.34,distant:.74,boom:.25,barrage:.9,alarm:1.63,warn:1.32,splash:.58,boost:1.18}[s]||.122),Hs&&window.cueSheet.push([+n.toFixed(3),s]);let i=1+.065*af(++yu*12.658+1.33),r=t,o=e||(yu%2*2-1)*.73,a=(c,u=.91,h=1.6,f=0)=>Ai("mass",n+f,r*c,u*i,e,e,.046,h),l=(c,u,h=o,f=.61,d=2.47)=>Ai("thrust",n,c*r,u*i,h,-h*.61,f,d);switch(s){case"launch":l(.44,.76,-.23,.13,4.18),nn(n,69,37,2.26,.188,.093);break;case"sonic":nn(n,82,33,1.05,.27,.029),Vs(n,.67,1.52),ks(n,511,138,.83,.82);break;case"overdrive":Ai("thrust",n,.73,.91,-.43,.45,.96,3.25),nn(n+.024,96,34,1.59,.32);break;case"boost":l(.633,.89,.16,.72,2.31),nn(n,94,37,1.58,.279),ks(n,278,1560,1.31,.64,-.29);break;case"pass":case"flyby":l(s==="pass"?.571:.49,1.37,o,1.01,1.73),ks(n,1240,154,.93,.94,o*.66),nn(n+.07,107,44,1.12,.179*r);break;case"splash":case"gate":ks(n,920,192,.94,.75,o*.63),nn(n,s==="gate"?77:87,42,.94,.135,.071),s==="gate"&&l(.346,1.41,.12,.94,.99);break;case"roll":l(.47,1.35,o,1.73,1.32),nn(n,83,52,1.2,.176);break;case"attack":nn(n,94,52,.72,.232,.026),Vs(n,.43,.91,o*.15);break;case"hold":nn(n,68,51,.574,.115,.052);break;case"salvo":case"missile":for(let c of[-1,1])Ai("thrust",n+(c>0?.096:0),.45,1.42+c*.126,c*.46,c*.9,.94,1.526),ks(n+(c>0?.18:.043),341,1421,1.53,.83,c*.64);nn(n,103,39,1.59,.295,.032),a(.293,1.32,1.12,.23),Vs(n+.132,.56,1.28);break;case"barrage":l(.48,.78,o,1.45,2.02),nn(n,89,40,1.57,.22*r);break;case"warn":case"alarm":nn(n,152,115,.529,.071,.055),nn(n+.22,138,119,.548,.05,.054);break;case"impact":case"hit":a(.386,1.11,1.34),nn(n,97*i,43,.97,.232,.033),Vs(n,.54,1.49,o*.2);break;case"boom":a(.82,.97,2.7),Ai("steel",n,.55*i,1.66*i,o*.27,0,.51,1.99),Vs(n,.86,2.19,o*.31),nn(n,86*i,35,1.78,.369,.033);break;case"distant":a(.451,.84,1.75);break;case"wave":case"carrier":Ai("steel",n,s==="wave"?.54:1.01,.84,0,0,.16,3.26),nn(n+.13,61,37,2.82,.26,.18);break;case"charge":ks(n,170,841,1.62,1.07,0,2.1),Ai("steel",n,.77,1.12,-.23,.23,0,1.55);break;case"lance":a(.87,.85,2.48),l(.76,.78,-.4,1.27,2.08),Vs(n,1.09,2.55),nn(n,123,36,2.24,.376);break;case"fracture":Ai("steel",n,1.14,.764,-.39,.42,.32,5.49),Ai("steel",n+.48,.833,1.175,.67,-.15,1.1,3.26),nn(n,86,32,2.09,.325);for(let[c,u]of[[Jn.gain,1],[wo.gain,.432]])c.setValueAtTime(u,n+1.76),c.linearRampToValueAtTime(u*.086,n+2.11),c.setValueAtTime(u*.086,n+2.4),c.linearRampToValueAtTime(c===Jn.gain?1:u*.48,n+2.47),c===wo.gain&&c.linearRampToValueAtTime(u,n+5.73);break;case"detonate":a(1.48,.76,5.4),Vs(n,1.65,4.43),Vs(n+.83,1.27,3.2,-.3),nn(n,104,30,4.24,.59,.035),nn(n+.53,62,33,3.5,.42,.14),Ai("steel",n+.038,1.22,.62,.16,-.16,.48,5.41),Ai("thrust",n+.75,1.04,.638,-.4,.4,1.09,4.73),ks(n+.27,361,93,3.13,1.27,0,.64);break;case"jump":ks(n,119,1341,2.55,.76),l(1.05,.69,-.32,0,6.09),nn(n+1.18,97,39,3.14,.396);break}}};var{sin:Gi,cos:Su,PI:Xg,abs:Fb,max:ui,min:Eo,atan2:Ob}=Math,{smoothstep:hn,clamp:ms}=At,jt=(...s)=>new B(...s),df=2*Xg,wu=12,Au=4,Ws=5,qg=wu*Au*2+Ws*2,Yg=new ge(.075,1.87,3.25),Bb=new ge(3.31,.21,.033),zb=new ge(.29,2.96,1.94),Tu=new ge(4.62,1.27,.23),Wg=s=>s?Bb:Yg;function kb(s,e){let t=new Ge({side:tt,vertexShader:`
      attribute vec3 finish;
      varying vec3 c;
      void main(){
        vec3 p=(instanceMatrix*vec4(position,1.)).xyz;
        vec3 n=normalize(mat3(instanceMatrix)*normal);
        vec3 v=normalize(cameraPosition-p);
        vec3 light=normalize(vec3(.44,.177,-1.));
        float rim=pow(1.-abs(dot(v,n)),3.);
        float spec=pow(max(dot(normalize(v+light),n),0.),25.);
        float sun=max(0.,dot(n,light));
        float side=instanceColor.r;
        vec3 base=finish;
        if(side<.5){
          if(finish.r>finish.b*1.8)base=vec3(.012,.23,.57);
          else if(finish.r<.015)base=vec3(.46,.524,.58);
        }
        vec3 lightColor=vec3(.21,.355,.56)+vec3(1.77,1.09,.62)*sun;
        c=base*lightColor+rim*vec3(.051,.108,.154)+spec*vec3(1.13,.712,.44);
        if(finish.r>1.)c=mix(vec3(.15,3.81,6.),vec3(6.,.22,.012),side);
        c+=instanceColor.g*vec3(4.,1.,.083);
        c=mix(c,vec3(.247,.387,.52),1.-exp(-distance(cameraPosition,p)*.000127));
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,fragmentShader:"varying vec3 c;void main(){gl_FragColor=vec4(c,1.);}"});function n(h){let f=[],d=[],p=[],_=[];if(h)for(let v of e.children){if(!v.isMesh)continue;let M=v.geometry,x=f.length/3,b=v.material.emissive?.r>.1?[3,.17,.03]:v.material.color.toArray(),S=M.attributes.position,y=M.attributes.normal;for(let E=0;E<S.count;E++)f.push(S.getX(E),S.getY(E),S.getZ(E)),p.push(y.getX(E),y.getY(E),y.getZ(E)),d.push(...b);let T=M.index?.count||S.count;for(let E=0;E<T;E++)_.push(x+(M.index?M.index.getX(E):E))}else{let b=function(C,I,F,O){let A=f.length/3;f.push(...C,...I,...F),d.push(...O,...O,...O),_.push(A,A+1,A+2)},v=[.01,.02,.045],M=[.52,.03,.012],x=[.12,.16,.21],S=[0,.02,-9.3],y=[0,1.3,1.4],T=[0,-.99,1.8],E=[0,.01,5.4];for(let C of[-1,1]){let I=[C*3.7,0,1],F=[C*4.1,.19,5.6],O=[C*9.2,-.12,5.1],A=[C*7.3,.26,6.6];b(S,y,I,v),b(I,y,F,v),b(F,y,E,x),b(I,S,T,x),b(I,F,T,v),b(E,T,F,v),b([0,.07,-7.7],O,I,M),b(I,O,A,v),b(I,A,F,v),b(F,[C*5.8,3.2,5.92],[C*3,.88,1.34],M),b([C*1.42,.55,4.72],[C*3.7,.83,5.74],[C*3.42,-.88,5.69],[3,.07,.01])}}let g=new yt;g.setIndex(_),g.setAttribute("position",new it(f,3)),g.setAttribute("finish",new it(d,3)),h?g.setAttribute("normal",new it(p,3)):g.computeVertexNormals();let m=new Nt(g,t,qg+2);return m.instanceMatrix.setUsage(Bn),m.setColorAt(0,Yg),m.instanceColor.setUsage(Bn),m.frustumCulled=!1,m.count=0,s.add(m),m}let i=n(!0),r=n(!1),o=new ct,a=new ge;function l(h,f,d,p){let _=f<282?i:r;o.position.copy(h.p),o.quaternion.copy(p),o.scale.set(d*(h.team?1:1.15),d,d*(h.team?1:.92)),o.updateMatrix(),_.setMatrixAt(_.count,o.matrix),_.setColorAt(_.count++,a.setRGB(h.team,h.flash,1))}function c(){i.count=r.count=0}function u(){for(let h of[i,r])h.instanceMatrix.needsUpdate=!0,h.instanceColor.needsUpdate=!0}return{push:l,begin:c,end:u}}function Vb(s){let t=new ns(new Float32Array(163840),10).setUsage(Bn),n=new Dt(new Uint16Array(8192*6),1).setUsage(Bn),i=new yt;i.setIndex(n);for(let[f,d,p]of[["position",3,0],["tangentDir",3,3],["width",1,6],["tint",3,7]])i.setAttribute(f,new Pi(t,d,p));let r=new ze(i,new Ge({side:tt,transparent:!0,depthWrite:!1,blending:dt,forceSinglePass:!0,vertexShader:`
      attribute vec3 tangentDir,tint; attribute float width;
      varying vec3 c; varying float u;
      void main(){
        vec3 eye=position-cameraPosition;
        vec3 across=cross(eye,tangentDir);
        vec3 p=position+across*inversesqrt(max(1e-9,dot(across,across)))*width;
        u=sign(width);
        float d=length(eye);
        c=tint*smoothstep(7.,24.,d);
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,fragmentShader:`varying float u;varying vec3 c;
      void main(){float r=abs(u);gl_FragColor=vec4(c,exp(-r*6.)+.19*(1.-r));}`}));r.frustumCulled=!1,s.add(r);let o=0,a=0,l=t.array;function c(f,d,p,_,g,m){if(o>=8192)return;let v=o*20;for(let M=-1;M<=1;M+=2)l[v++]=f.x,l[v++]=f.y,l[v++]=f.z,l[v++]=d.x,l[v++]=d.y,l[v++]=d.z,l[v++]=p*M,l[v++]=_.r*g,l[v++]=_.g*g,l[v++]=_.b*g;if(!m){let M=o*2,x=n.array;x[a++]=M-2,x[a++]=M-1,x[a++]=M,x[a++]=M,x[a++]=M-1,x[a++]=M+1}o++}function u(){o=a=0}function h(){i.setDrawRange(0,a),t.clearUpdateRanges(),n.clearUpdateRanges(),a&&(t.addUpdateRange(0,o*20),n.addUpdateRange(0,a),t.needsUpdate=n.needsUpdate=!0)}return{point:c,begin:u,end:h}}function Gb(s){let e=new Yn;e.setAttribute("position",new it([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]);let t=new Ca(new Float32Array(512*8),8).setUsage(Bn);e.setAttribute("lamp",new Pi(t,4,0)),e.setAttribute("glow",new Pi(t,4,4));let n=new ze(e,new Ge({transparent:!0,depthWrite:!1,premultipliedAlpha:!0,vertexShader:`
      attribute vec4 lamp,glow;
      varying vec2 uv0; varying vec4 c;
      void main(){
        uv0=position.xy; c=glow;
        vec4 center=viewMatrix*vec4(lamp.xyz,1.);
        center.xy+=position.xy*lamp.w;
        gl_Position=projectionMatrix*center;
      }`,fragmentShader:`
      varying vec2 uv0; varying vec4 c;
      float hash(vec2 p){
        vec2 q=fract(p*vec2(.1751,.7391));
        q+=dot(q,q.yx+31.72);
        return fract(q.x*q.y);
      }
      float noise(vec2 st){
        vec2 p=floor(st),u=fract(st);u=u*u*(3.-2.*u);
        return mix(mix(hash(p),hash(p+vec2(1.,0.)),u.x),
                   mix(hash(p+vec2(0.,1.)),hash(p+1.),u.x),u.y);
      }
      void main(){
        float r=length(uv0);
        float spark=pow(max(0.,1.-r),3.);
        float blade=exp(-23.*abs(uv0.y))*max(0.,1.-abs(uv0.x));
        if(c.w<0.){
          gl_FragColor=vec4(c.rgb*(spark+.14*blade),0.);
          return;
        }
        float age=c.w;
        vec2 cell=uv0*vec2(7.,6.)-vec2(0.,age*4.);
        float h=noise(cell)*.41+noise(2.45*cell)*.25+noise(5.33*cell)*.14;
        float d=r+h-.16;
        float a=(1.-smoothstep(.57,.89,d))*(1.-smoothstep(.47,.98,age));
        vec3 hot=mix(vec3(.051,.064,.081),vec3(5.,.48,.017),1.-smoothstep(.29,.66,d*.69+age));
        hot+=vec3(4.,3.8,1.4)*(1.-smoothstep(.03,.79,d+age*1.5));
        gl_FragColor=vec4((hot*a+(spark+blade*.33)*exp(-age*8.)*c.rgb),a);
      }`}));n.frustumCulled=!1,e.instanceCount=0,s.add(n);function i(a,l,c,u,h=-1){let f=e.instanceCount*8,d=t.array;f>=d.length||(d[f++]=a.x,d[f++]=a.y,d[f++]=a.z,d[f++]=l,d[f++]=c.r*u,d[f++]=c.g*u,d[f++]=c.b*u,d[f++]=h,e.instanceCount++)}function r(){e.instanceCount=0}function o(){t.clearUpdateRanges(),e.instanceCount&&(t.addUpdateRange(0,e.instanceCount*8),t.needsUpdate=!0)}return{push:i,begin:r,end:o}}function Zg(s,e){let t=new ot;t.name="Interceptor wings",t.visible=!1,s.scene.add(t);let n=kb(t,s.kite),i=Vb(t),r=Gb(t),o=jt(),a=jt(),l=jt(),c=jt(),u=jt(),h=jt(),f=new $t,d=new Un(0,0,0,"YXZ"),p=[],_=[],g=[],m=[],v=jt(),M=jt(),x={base:jt(),nose:jt(),right:jt(),up:jt()},b=[-1,1].map(N=>({side:N,p:jt(),dir:jt(),right:jt(),up:jt(),base:jt(),course:jt(),team:0,serial:0,life:3,bank:0,turn:0,scale:0,flash:0,speed:0,breakTime:0})),S=-1/0,y=!1,T=wu*Au*2,E,C,I,F,O,A,V,z,U=()=>((C=Math.imul(C,1664525)+1013904223|0)>>>0)/4294967296;C=81489;for(let N=0;N<wu;N++){let Y=N*df/wu,G=730+U()*601;p.push({x:Gi(Y),z:-Su(Y),offset:U()*df,speed:(210+108*U())/G,reach:G,depth:409+U()*304,radius:875+U()*742,y:840+U()*710})}for(let N=0;N<qg;N++){let Y=N>=T,G=Y?Ws:Au,P=Y?N-T:N,Me=P%G;_.push({p:jt(),dir:jt(),id:N,team:Math.floor(P/G)%2,near:Y,slot:Me,wing:Me%2?1:-1,row:Math.ceil(Me/2),seed:U()*df,bank:0,turn:0,scale:0,flash:0,life:0,back:0,serial:0})}function J(N){N.back=0,N.life=3,N.flash=0,N.serial++,N.assignedUntil=-1,N.born=E}function Z(){t.visible=!1,C=18521,E=-1,g.length=m.length=0,S=-1/0,y=!1;for(let N of b)N.scale=0;for(let N of _)J(N),N.born=-2,N.scale=0;x.time=-10,x.index=0,O=0,I=.02,F=.78,A=z=V=0,v.set(0,1102,0),n.begin(),i.begin(),r.begin()}function Q(N,Y,G,P){o.subVectors(G,Y.p);let Me=ms(o.dot(Y.right)/ui(54,o.length()),-.97,.97);xt.cue(N,Me,P)}function D(N){let Y=p[Math.floor(N.id/(Au*2))],G=N.team?1:-1,P=G*Y.speed,Me=Y.offset+(E-N.row*.234)*P+(N.team?1.63:0),ye=Gi(Me),we=Su(Me),he=1.71*Me+Y.offset,Xe=Y.reach*ye,Ne=Y.radius+Y.depth*we,Ue=Y.reach*we*P,L=-Y.depth*ye*P;N.p.set(Y.x*Ne-Y.z*Xe,Y.y-1102+221*Gi(he)+G*62,Y.z*Ne+Y.x*Xe).add(v),N.dir.set(Y.x*L-Y.z*Ue,378*Su(he)*P,Y.z*L+Y.x*Ue).normalize();let w=N.wing*N.row*75;N.p.x-=N.dir.z*w,N.p.z+=N.dir.x*w,N.p.y+=Gi(N.seed+E*.71)*27+w*.19,N.turn=G*Y.speed*(.52+Fb(ye)),N.bank=-N.turn*1.75+.25*Gi(N.seed+E*.88),N.scale=1.26+.19*Gi(N.seed)}function X(N,Y){let G=x;G.time=Y?0:E,G.index++,G.mirror=G.index%2?1:-1,G.nose.copy(N.dir),G.right.copy(N.right),G.up.copy(N.normal),G.base.copy(N.p),G.speed=Y?535:ms(N.speed+193,365,532),G.incoming=1210+U()*335,G.bias=Y?0:U()*142-71,G.cross=Y?0:U()*92-46;for(let P=T;P<_.length;P++)J(_[P]);O=E+6.4+U()*2.15,G.chase=E+.57,G.retaliate=E+.29,G.cannon=E+.14}function q(N){let Y=x,G=E-Y.time,P=N.slot,Me=N.wing*Y.mirror,ye=N.team,we=ui(0,G-(ye?1.22:.89)-N.row*.14),he=ye?Y.incoming+63*N.row-G*344:(P===0?123:64-157*N.row-(P%2?19:-40))+Y.speed*G,Xe=ye?-344:Y.speed,Ne=(ye?58:52)*Me,L=(ye?Me*(79+69*N.row)+Y.mirror*(G-1.9)*195:Me*(P===0?86:N.row===1?26:38)+Me*G*11)+Ne*we*we+Y.cross*(ye?1:G*.26),w=ye?54+(P-2)*62+Gi(N.seed+G)*29+Y.bias:(P===0?28:P%2?6+N.row*6:-8+N.row*4)+Gi(N.seed+1.8*G)*5,$=(P%3===0?-1:1)*(ye?16:31);N.p.copy(Y.base).addScaledVector(Y.nose,he).addScaledVector(Y.right,L).addScaledVector(Y.up,w+$*we*we),N.dir.copy(Y.nose).multiplyScalar(Xe).addScaledVector(Y.right,(ye?Y.mirror*195:Me*11+Y.cross*.26)+2*Ne*we).addScaledVector(Y.up,Su(N.seed+(ye?1:1.8)*G)*(ye?29:9)+2*$*we).normalize(),N.bank=-Me*(.19+.72*hn(we,0,1))+.19*Gi(N.seed+G*3.3),N.turn=Me*.27,N.scale=(ye?1.32:.93)*(1-hn(G,3.37,5.1)),Y.index>1&&ye&&(N.scale*=hn(G,0,.46))}function k(N,Y){E>=O&&!N.detonating&&X(N,x.index===0),N.phase===3&&(M.set(N.boss.x,1102,N.boss.z),v.lerp(M,1-Math.exp(-.37*Y)));let G=N.detonating?1-hn(N.collapse,.1,1.87):1;for(let P of _){if(!P.life){if(P.near||E<P.back)continue;J(P)}P.near?q(P):D(P),P.flash=ui(0,P.flash-Y*4.11),P.scale*=G,P.near||(P.scale*=hn(E-P.born,0,1.04)),P.near&&E>=z&&P.scale>.6&&P.p.distanceToSquared(N.p)<4225&&!N.detonating&&(Q("flyby",N,P.p,.84),z=E+2.11)}}function j(N){return N&&N.life>0&&N.scale>.29}function oe(N){if(E<(N.supportReadyAt||0)||N.detonating)return;let Y=[];for(let P of _){if(!P.team||!j(P)||P.near&&E-x.time>1.28)continue;o.subVectors(P.p,N.p);let Me=o.length(),ye=o.dot(N.dir)/ui(1,Me);if(ye<=.04||Me<95)continue;let we=ye>.747?0:ye>.47?1:2;Y.push({f:P,distance:Me,tier:we})}Y.sort((P,Me)=>P.tier-Me.tier||P.distance-Me.distance);let G=Eo(5,Y.length);if(!(G<3)){S=E,y=!0,N.supportFiredAt=E,N.supportReadyAt=E+10,N.supportKills??=0;for(let P of b)P.serial++,P.breakTime=0;for(let P=0;P<G;P++){let{f:Me,distance:ye}=Y[P],we=ms(ye,446,1320),he=P/(G-1),Xe=E+.302+.053*P,Ne=ms(ye/1520,.72,1.8)+.044*P;Me.assignedUntil=Xe+Ne+.32;for(let Ue of b){let L=N.dir.clone().multiplyScalar(.42*we).addScaledVector(N.right,Ue.side*(.091+he*.199)*we).addScaledVector(N.normal,(.195-.32*he)*we),w=N.p.clone();g.push({f:Ue,target:Me,team:0,serial:Me.serial,id:Ue.serial,missiles:!0,support:!0,time:Xe+(Ue.side>0?.018:0),life:Ne+(Ue.side>0?.072:0),start:null,prev:w.clone(),p:w,dest:Me.p.clone(),bow:L,path:[],last:-1})}}xt.cue("hold",.16,.87)}}function pe(N){let Y=E-S;if(!(Y>3.2)){for(let G of b){let P=G.side;if(!G.breakTime)G.p.copy(N.p).addScaledVector(N.dir,-34+Y*132).addScaledVector(N.right,P*(16.3+Y*10)).addScaledVector(N.normal,3.71+Y*7.1),G.dir.copy(N.dir).addScaledVector(N.right,P*.073).addScaledVector(N.normal,.052).normalize(),Y>=.68&&(G.breakTime=E,G.base.copy(G.p),G.course.copy(G.dir),G.right.copy(N.right),G.up.copy(N.normal),G.speed=N.speed+123);else{let Me=E-G.breakTime;G.p.copy(G.base).addScaledVector(G.course,Me*G.speed).addScaledVector(G.right,P*171*Me*Me).addScaledVector(G.up,83*Me*Me),G.dir.copy(G.course).multiplyScalar(G.speed).addScaledVector(G.right,P*342*Me).addScaledVector(G.up,166*Me).normalize()}G.bank=-P*(.17+.96*hn(Y,.57,1.48)),G.turn=P*hn(Y,.63,1.13),G.scale=.813*(1-hn(Y,2.28,3.14))}y&&Y>=.3&&(y=!1,xt.cue("barrage",-.31,1),V=ui(V,E+1))}}function de(N,Y,G,P){o.subVectors(Y.p,N.p);let Me=o.length(),ye=ms(Me/(P?831:1490),.29,P?2.56:1.18),we=ms(Me*.176,59,242);for(let he=0;he<G&&g.length<112;he++){let Xe=(he-(G-1)*.5)/(G*.5),Ne=N.p.clone().addScaledVector(N.dir,6),Ue=Y.p.clone().addScaledVector(Y.dir,ye*(Y.near?364:192));P||(Ue.x+=26*Xe,Ue.y+=U()*31-15);let L=jt(-N.dir.z,0,N.dir.x).normalize().multiplyScalar(Xe*we);L.y=we*(.51+.87*U()-.64*Xe*Xe);let w=he*(P?.044:.073);g.push({f:N,target:Y,team:N.team,serial:Y.serial,id:N.serial,missiles:P,time:E+w,life:ye*(.9+U()*.21),start:null,prev:Ne.clone(),p:Ne,dest:Ue,bow:L,path:[],last:-1})}}function fe(N,Y){let G=null,P=null,Me=-1/0;for(let ye=0;ye<8;ye++){let we=_[Math.floor(U()*T)];if(!j(we))continue;o.subVectors(we.p,N.p);let he=o.dot(N.dir)/ui(1,o.length());for(let Xe=0;Xe<T;Xe++){let Ne=_[Xe];if(we.team===Ne.team||!j(Ne))continue;a.subVectors(Ne.p,we.p);let Ue=a.length();if(Ue<(Y?562:185)||Ue>(Y?1830:1330))continue;let L=a.dot(we.dir)/Ue;if(L<.52)continue;l.subVectors(Ne.p,N.p);let w=L*.92+l.dot(N.dir)/ui(1,l.length())*.63+he*.73-l.length()*21e-5+U()*.79;w>Me&&(Me=w,G=we,P=Ne)}}G&&de(G,P,Y?4:3,Y)}function at(N){if(N.detonating)return;E>=I&&(fe(N,!1),I=E+.11+U()*.119),E>=F&&(fe(N,!0),F=E+.82+U()*.51);let Y=x;if(E>=Y.cannon&&E-Y.time<1.79){for(let G=0;G<3;G++){let P=G%2?Ws:0,Me=Math.floor(U()*Ws),ye=_[T+P+Me],we=_[T+(Ws-P)+Math.floor(U()*Ws)];j(ye)&&j(we)&&de(ye,we,3,!1)}Y.cannon=E+.385}for(let G=0;G<2;G++){let P=G?"retaliate":"chase";if(E<Y[P])continue;Y[P]=1/0;let Me=T+G*Ws,ye=T+(1-G)*Ws;for(let we=0;we<2;we++){let he=_[Me+(G?we+1:we+2)],Xe=_[ye+(G?we:we+1)];j(he)&&j(Xe)&&de(he,Xe,G?3:4,!0)}!G&&E>=V&&(Q("barrage",N,_[Me+2].p,.52),V=E+2.8)}}function Be(N,Y){let G=N.target;if(G.life=ui(0,G.life-(N.missiles?2:1)),!N.support&&G.assignedUntil>=E&&(G.life=ui(1,G.life)),G.flash=.87,G.life||(N.support&&(Y.supportKills++,!Y.detonating&&E-A>-.84&&(Q("impact",Y,G.p,.63),A=E+1.31)),G.back=E+5.8+U()*3.4,m.length>=24))return;let P=[];for(let ye=0;ye<17;ye++){let we=jt(U()-.5,U()-.5,U()-.5).normalize().multiplyScalar(32+182*U());P.push(we)}m.push({time:E,p:G.p.clone(),v:G.dir.clone().multiplyScalar(63+U()*47),bits:P,radius:31+U()*15});let Me=G.p.distanceTo(Y.p);E>=A&&Me<1240&&!Y.detonating&&(Q("distant",Y,G.p,.82-.52*hn(Me,126,1160)),A=E+1.29)}function We(N){for(let Y=g.length-1;Y>=0;Y--){let G=g[Y],P=G.f,Me=G.target,ye=E-G.time;if(ye<0)continue;if(!G.start){if(!j(P)||G.id!==P.serial){g.splice(Y,1);continue}G.start=P.p.clone().addScaledVector(P.dir,6),G.p.copy(G.start),G.prev.copy(G.start),G.missiles&&G.path.push(G.p.clone())}let we=j(Me)&&G.serial===Me.serial;we&&G.missiles&&G.dest.copy(Me.p).addScaledVector(Me.dir,53*(1-Eo(1,ye/G.life))),G.prev.copy(G.p);let he=Eo(1,ye/G.life);G.p.lerpVectors(G.start,G.dest,G.support?he*he:he),G.missiles&&(G.p.addScaledVector(G.bow,Gi(Xg*he)),E-G.last>1/35&&(G.path.push(G.path.length>=(G.support?52:24)?G.path.shift().copy(G.p):G.p.clone()),G.last=E)),ye>=G.life&&(we&&G.p.distanceToSquared(Me.p)<1296&&Be(G,N),g.splice(Y,1))}for(let Y=m.length-1;Y>=0;Y--)E-m[Y].time>1.26&&m.splice(Y,1)}let Oe=new Li,K=new nt,me=new Cn;function xe(N,Y){return me.center.copy(N),me.radius=Y,Oe.intersectsSphere(me)}function Ee(N){if(N.life<=0||N.scale<.015||!xe(N.p,310))return;let Y=N.p.distanceTo(e.position),G=hn(Y,144,1600),P=N.scale*hn(Y,12,30)*(1+.49*G)*(1-hn(Y,3450,5e3));if(P<.015)return;let Me=Ob(-N.dir.x,-N.dir.z),ye=Math.asin(ms(N.dir.y,-1,1));f.setFromEuler(d.set(ye,Me,N.bank,"YXZ")),h.set(1,0,0).applyQuaternion(f),u.copy(N.dir),n.push(N,Y,P,f);let we=Wg(N.team),he=Y<379,Xe=P*(4.55+G*3.79),Ne=.21+.79*hn(o.subVectors(N.p,e.position).dot(N.dir)/Y,-.57,.79),Ue=P*(.97+G*.94);for(let L=-1;L<=1&&!(L>0&&!he);L+=2){let w=he?L*3.21:0;o.copy(N.p).addScaledVector(u,-P*6.2*(N.team?1:.92)).addScaledVector(h,w*P*(N.team?1:1.15)),r.push(o,Xe,we,(he?1.2:.88)*Ne),c.copy(u).negate(),i.point(o,c,Ue,we,he?.94:.81,!0);let $=he?139:228;for(let _e=1;_e<=4;_e++){let se=_e*.25;a.copy(o).addScaledVector(u,-$*se).addScaledVector(h,-N.turn*$*se*se*.375),c.copy(u).negate().addScaledVector(h,-N.turn*se*.75),i.point(a,c,Ue*(1+se*1.8),we,(1-se)*(1-se)*.69,!1)}}N.flash>.08&&r.push(N.p,26*P,Tu,N.flash)}function Se(N,Y){if(!N.start||!xe(N.p,N.support?3300:N.missiles?786:76))return;let G=N.support?zb:Wg(N.team),P=N.p.distanceTo(e.position),Me=(N.support?hn(P,11,39):hn(P,17,75))*Y;if(Me<.01)return;let ye=ms(.57+P*.0012,.57,3.76);if(c.subVectors(N.p,N.prev).normalize(),!N.missiles){o.copy(N.p).addScaledVector(c,-43),i.point(N.p,c,ye,G,Me*1.86,!0),i.point(o,c,ye*.74,G,Me*.36,!1);return}r.push(N.p,ye*(N.support?7.4:10),G,Me*2.1);let we=N.path,he=we.length;i.point(N.p,c,ye*1.3,G,Me*1.86,!0);for(let Xe=he-1;Xe>=0;Xe--){let Ne=(he-Xe)/he;if(!(Xe===he-1&&N.p.distanceToSquared(we[Xe])<.1))if(c.subVectors(Xe===he-1?N.p:we[Xe+1],we[ui(0,Xe-1)]),N.support){let Ue=ms(.43+we[Xe].distanceTo(e.position)*.0022,.48,4.68);i.point(we[Xe],c,Ue*(1.91+Ne),G,Me*(1-Ne)*1.55,!1)}else i.point(we[Xe],c,ye*(1.32+2.72*Ne),G,Me*(1-Ne)*(1-Ne)*1.09,!1)}}function ne(N,Y){let G=E-N.time;if(o.copy(N.p).addScaledVector(N.v,G*(1-.37*G)),o.y-=19*G*G,!xe(o,181))return;a.copy(o).applyMatrix4(e.matrixWorldInverse);let P=hn((a.x*a.x+a.y*a.y)/ui(1,a.z*a.z),.029,.34),Me=ui(0,-a.z)*(.238+P*.36),ye=N.radius*(1.28+1.17*hn(G,0,.52))*hn(-a.z,12,58);if(r.push(o,Eo(Me,ye),Tu,3.93*Y,G/1.26),!(G>.77))for(let we of N.bits){l.copy(o).addScaledVector(we,G*(1-.45*G)),a.copy(l).addScaledVector(we,-Eo(.104,G));let he=(1-G/.77)*Y;i.point(l,we,.92,Tu,he*1.66,!0),i.point(a,we,.73,Tu,he*.11,!1)}}function ce(N){let Y=N.supportRequest;if(Y&&(N.supportRequest=!1),!N.active||N.done||N.detonating&&N.collapse>=2.06){t.visible=!1;return}if(N.time<E&&Z(),t.visible=!0,E!==N.time){let P=E<0?0:Eo(.13,N.time-E);E=N.time,k(N,P),Y&&oe(N),pe(N),at(N),We(N)}else Y&&(oe(N),pe(N));Oe.setFromProjectionMatrix(K.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),n.begin(),i.begin(),r.begin();for(let P of _)Ee(P);if(E-S<3.2)for(let P of b)Ee(P);let G=N.detonating?1-hn(N.collapse,.21,1.87):1;for(let P of g)Se(P,G);for(let P of m)ne(P,G);n.end(),i.end(),r.end()}return Z(),{draw:ce,reset:Z}}function Kg(s){let e=378003,t=()=>((e=Math.imul(e,1664525)+1013904223|0)>>>0)/4294967296,n={value:-1};function i(a,l,c,u=dt){let h=new Yn;h.setIndex([0,1,2,0,2,3]),h.setAttribute("position",new it([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),h.setAttribute("seed",new on(Float32Array.from({length:4*a},t),4));let f=new ze(h,new Ge({uniforms:{...Qe,phase:n},transparent:!0,depthWrite:!1,side:tt,blending:u,vertexShader:bt+`
 attribute vec4 seed;uniform float phase; varying vec2 uv0; varying vec3 co;
`+l,fragmentShader:bt+`
 uniform float phase; varying vec2 uv0; varying vec3 co;
`+c}));return f.frustumCulled=!1,s.add(f),f}let r=i(87,`
    void main(){
       float theta=seed.x*6.2831853;
       vec3 radial=vec3(cos(theta),0.,sin(theta));
       vec3 across=vec3(radial.z,0.,-radial.x);
       float time=fract(clockT*(.048+.03*seed.y)+seed.w);
       float glide=time*2.85;
       float visible=1.-smoothstep(.76,1.,glide);
       float inc=.36+.53*seed.y;
       vec3 head=radial*(5060.+2990.*seed.z)+vec3(0.,3170.-glide*2450.,0.)+across*((glide-.5)*2900.*inc);
       vec3 axis=normalize(across*(2900.*inc)-vec3(0.,2450.,0.));
       vec3 acrossRay=normalize(cross(head-cameraPosition,axis));
       float width=25.+seed.z*40.;
       float len=810.+1370.*seed.y;
       float along=(position.y*.5+.5)*(len+width)-width;
       vec3 p=head-axis*along+acrossRay*position.x*width;
       uv0=vec2(position.x,along/width);
       float amp=smoothstep(0.,.14,glide)*visible;
       co=vec3(amp*(.67+seed.x*.91),max(along/len,0.),seed.z);
       gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,`
    void main(){
       float d=abs(uv0.x);
       float wave=noise2(vec2(uv0.y*2.+17.*clockT,123.*co.z));
       float tail=(1.-smoothstep(.02,1.,co.y))*smoothstep(-.12,.01,uv0.y);
       float flame=tail*tail*(exp(-d*32.)+.31*exp(-d*6.))*(.67+.45*wave);
       float tip=exp(-length(uv0)*5.)*6.;
       gl_FragColor=vec4(vec3(2.2,.43,.12)*flame+vec3(3.,1.9,1.12)*tip,co.x);
    }`),o=i(78,`
    void main(){
       float angle=seed.x*6.2831853;
       float u=clamp((phase-seed.z*.61-.37)*.28,0.,1.);
       float f=1.-pow(1.-u,2.);
       vec3 p=vec3(cos(angle),0.,sin(angle))*(95.+f*(495.+seed.z*463.));
       p.y=seed.w*71.+sin(3.14*u)*(99.+seed.y*204.)-74.;
       vec4 eye=modelViewMatrix*vec4(p,1.);
       eye.xy+=position.xy*(48.+seed.w*157.+92.*u)*vec2(1.62,1.);
       uv0=position.xy;
       co=vec3(u,seed.w,seed.y);
       gl_Position=projectionMatrix*eye;
    }`,`
    void main(){
       float u=co.x;
       vec2 p=uv0*2.9+vec2(co.y*703.,co.z*507.-u*3.);
       float n=.52*noise2(p)+.29*noise2(p*2.33)+.19*noise2(p*6.41);
       float a=1.-smoothstep(.29,.85,length(uv0)+.71*(.5-n));
       float fade=smoothstep(0.,.13,u)*(1.-smoothstep(.36,.94,u));
       vec3 color=mix(vec3(.21,.33,.45),vec3(1.28,1.13,1.04),sat(n+.34*uv0.y));
       color+=vec3(.46,.13,.01)*(1.-u);
       gl_FragColor=vec4(color,a*fade*.71);
    }`,Ds);return o.renderOrder=1,a=>{r.visible=!0,n.value=a?.phase===3?a.phaseClock:-1,o.visible=n.value>.36&&n.value<4.6,o.visible&&o.position.set(a.boss.x,552,a.boss.z)}}var{cos:Hb,sin:Wb,PI:Eu,abs:ff,atan2:Xb,exp:Jg,max:$g,min:M2}=Math,je=(...s)=>new B(...s),gf=je(),pf=new $t,mf=je(),qb=je(),xf=je(),Yb=new Un,Zb=je(1,1,1),Kb=3.55;function Jb(s){let e=s.attributes.position,t=e.count,n=s.index.array,i=new Uint32Array(t),r=new Map;function o(u){for(;u!==i[u];)i[u]=i[i[u]],u=i[u];return u}for(let u=0;u<t;u++){let h=Math.round(128*e.getX(u)),f=Math.round(128*e.getY(u)),d=Math.round(128*e.getZ(u)),p=h+131072*(f+65536*d);r.has(p)||r.set(p,u),i[u]=r.get(p)}for(let u=0;u<n.length;u+=3){let h=o(n[u]);i[o(n[u+1])]=h,i[o(n[u+2])]=h}let a=new Map;for(let u=0;u<t;u++){let h=o(u);a.has(h)||a.set(h,new Fn),a.get(h).expandByPoint(gf.fromBufferAttribute(e,u))}let l=new Map;for(let[u,h]of a){let{x:f,y:d,z:p}=h.getCenter(qb),{x:_,y:g}=h.getSize(gf),m=ff(f),v=f>0?1:0,M=14+8*v,x;m<73&&ff(d)<71&&h.max.y<82&&h.min.y>-80?x=_>117&&g>117?8:Math.floor((Xb(d,f)+Eu+.01)/(Eu/4))%8:m<83&&d>0?x=m<29?9:10+v:m<73?x=12+v:m>193&&ff(d)>38?x=M+(d>0?3:4):m>208&&d<-4&&p<15&&g>23?x=M+2:m>218?x=M+1:d<-13?x=M+5:p>36?x=M+6:d>21&&m<175?x=M+7:x=M,l.set(u,x)}let c=new Uint8Array(t);for(let u=0;u<t;u++)c[u]=l.get(o(u));return new na(c,1)}function $b(){let s=[],e=(t,n,i,r,o)=>{s.push({born:t,center:n,velocity:i,omega:r,kick:o,matrix:new nt})};for(let t=0;t<8;t++){let n=(t+.5)*Eu/4-Eu,i=Hb(n),r=Wb(n),o=t%2?1:-1;e(2.98+t*3%8*.068,je(52*i,52*r,0),je(85*i,87*r+31,32*o),je(1.33*r,-1.57*i,.82*o),je(157*i,147*r+42,96*o))}e(3.17,je(),je(-6,23,-18),je(.83,-.62,-.29),je(-61,27,-65)),e(1.85,je(0,120,0),je(21,81,-20),je(-.53,.32,-.46),je(88,94,-53));for(let t of[-1,1])e(1.74+.17*t,je(46*t,91,0),je(36*t,61,-10*t),je(.33*t,-.27,.63*t),je(76*t,62,26*t));for(let t of[-1,1])e(1.7+.21*t,je(34*t,-76,0),je(27*t,-46,28*t),je(.61,-.94*t,.88*t),je(62*t,-109,72*t));for(let t of[-1,1]){let n=t<0?1.1:1.39;e(n,je(161*t,4,0),je(63*t,21+34*t,-19*t),je(-.33*t,.24*t,.46),je(85*t,41+27*t,43*t)),e(n+.16,je(251*t,9,0),je(95*t,25+48*t,17*t),je(.64*t,-.21*t,.52),je(151*t,66+23*t,26*t)),e(n+.32,je(264*t,-11,0),je(108*t,8+24*t,34),je(-.31,.63*t,.79*t),je(147*t,23+43*t,62)),e(n+.07,je(252*t,61,-4),je(108*t,87+43*t,-39),je(1.11,-.33*t,.61),je(125*t,88,-63)),e(n+.22,je(252*t,-68,-4),je(106*t,-61+31*t,21),je(-.81,.47,-.73*t),je(119*t,-81,76)),e(n+.28,je(145*t,-21,6),je(79*t,-37+24*t,-13),je(.84,.45*t,-.56),je(89*t,-55,-44)),e(n+.06,je(163*t,0,55),je(52*t,38*t,48),je(-.47,.65,.76*t),je(59*t,6+19*t,85)),e(n+.26,je(108*t,34,0),je(69*t,58+19*t,-26),je(1.07,.63*t,-.49*t),je(91*t,79,-82))}return s}function jg(s,e,t){let{center:n,velocity:i,omega:r,kick:o,born:a}=s,l=$g(0,e-a),c=$g(0,e-Kb-6e-4*n.length());if(l<=0)return t.identity();let u=(1-Jg(-.21*l))/.21,h=(1-Jg(-.33*c))/.33,f=u+.82*h;return pf.setFromEuler(Yb.set(r.x*f,r.y*f,r.z*f,"YXZ")),mf.copy(n).addScaledVector(i,u).addScaledVector(o,h).addScaledVector(xf,18.25*l*l),mf.sub(gf.copy(n).applyQuaternion(pf)),t.compose(mf,pf,Zb)}function Qg(s,e){let t=$b(),n={value:t.map(l=>l.matrix)},i={value:0};for(let l of e.children){if(!l.isMesh)continue;let c=new yt;for(let f in l.geometry.attributes)c.setAttribute(f,l.geometry.attributes[f]);c.setIndex(l.geometry.index),c.setAttribute("sectionIndex",Jb(l.geometry));let u=l.material.clone();u.customProgramCacheKey=()=>l.material.customProgramCacheKey()+"-wreck",u.onBeforeCompile=(f,d)=>{l.material.onBeforeCompile(f,d),f.uniforms.sections=n,f.uniforms.tFailure=i,f.vertexShader="varying vec3 hullPoint; attribute float sectionIndex; uniform mat4 sections["+t.length+`];
`+f.vertexShader.replace("#include <beginnormal_vertex>",`
         #include <beginnormal_vertex>
         mat4 section=sections[int(sectionIndex)];
         objectNormal=mat3(section)*objectNormal;
       `).replace("#include <begin_vertex>",`
         #include <begin_vertex>
         hullPoint=position;
         transformed=(section*vec4(transformed,1.)).xyz;
       `),f.fragmentShader=`varying vec3 hullPoint; uniform float tFailure;
`+f.fragmentShader.replace("#include <opaque_fragment>",`
         float edge=abs(abs(hullPoint.x)-66.);
         float heat=exp(-edge*.085)+.72*exp(-abs(abs(hullPoint.x)-213.)*.12);
         float energy=smoothstep(1.,1.42,tFailure)*(1.-smoothstep(3.45,7.82,tFailure));
         float spark=.59+.41*sin(tFailure*11.+hullPoint.x*.63+hullPoint.y*.44);
         outgoingLight=outgoingLight*(1.-.54*smoothstep(3.55,6.,tFailure))
                     +vec3(3.2,.37,.016)*energy*heat*(.57+.79*spark);
         #include <opaque_fragment>
       `)};let h=new ze(c,u);h.frustumCulled=!1,s.add(h)}function r(l,c){i.value=l,c?xf.copy(c):xf.set(0,-1,0);for(let u=0;u<t.length;u++)jg(t[u],l,t[u].matrix)}let o=new nt;function a(l,c,u,h){let f=t[u],d=h==null?f.matrix:jg(f,h,o);return l.copy(c).applyMatrix4(d)}return{move:r,point:a,pieces:t}}var{sin:Ro,cos:vf,exp:el,PI:w2,min:e0,max:A2}=Math,{smoothstep:gs}=At,It=(...s)=>new B(...s),Rr=3.55,Ru=new Ht(2,2),tl={transparent:!0,depthWrite:!1,side:tt};function jb(s,e){let n=new Uint8Array(262144);for(let l=0;l<n.length;l++)n[l]=e()*256;let i=new Cs(n,64,64,64);i.format=Ns,i.type=_n,i.wrapS=i.wrapT=i.wrapR=Wn,i.minFilter=i.magFilter=Vt,i.needsUpdate=!0;let r={value:0},o={value:1},a=new ze(Ru,new Ge({...tl,uniforms:{age:r,size:o,field:{value:i}},premultipliedAlpha:!0,vertexShader:`varying vec2 st;uniform float size;
     void main(){
       st=position.xy*1.2;
       vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.);
       p.xy+=st*size;
       gl_Position=projectionMatrix*p;
     }`,fragmentShader:`precision highp sampler3D;
    uniform sampler3D field;
    varying vec2 st;
    uniform float age;
    float gas(vec3 p){return textureLod(field,p/64.,0.).x;}
    void main(){
      float radius=dot(st,st);
      if(radius>1.39)discard;
      float edge=sqrt(1.4-radius),stride=edge*.1;
      float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
      vec3 front=transpose(mat3(viewMatrix))*vec3(st,edge-stride*jitter);
      vec3 stepV=transpose(mat3(viewMatrix))*vec3(0.,0.,stride);
      float density=0.;
      vec3 outColor=vec3(0.);
      float heat=1.-smoothstep(.07,3.61,age);
      float speed=1.-exp(-.72*age);
      float plume=smoothstep(.15,4.,age);
      for(int i=0;i<20;i++){
        vec3 p=front-stepV*float(i);
        p.xz*=1.09-.32*plume;
        p.y*=1.22-.24*plume;
        p.y+=.19*dot(p.xz,p.xz);
        float r=length(p);
        vec3 q=p*(3.47+1.53*speed)+vec3(8.,14.-1.62*age,5.);
        float a=gas(q);
        float b=gas(q*2.21+a*1.82-.57*age);
        float c=gas(q*5.35+b*1.41-speed*3.);
        float f=.51*a+.32*b+.17*c;
        float coverage=.644+.89*(f-.46)-r;
        if(coverage<-.1)continue;
        float cook=gas(q*.886+vec3(19.,13.,21.)+a*.69);
        float glow=clamp(.78*(.78-r)+.97*(.57-b)+.61*(.54-c)+1.11*(.57-a)+heat-.724+1.17*(.5-cook),0.,1.);
        float hot=smoothstep(.13,.65,glow);
        vec3 shade=mix(vec3(.021,.018,.026),vec3(.323,.276,.273),clamp(.2+.7*f+.41*p.y,0.,1.));
        vec3 amber=vec3(2.7,.084,.012)*smoothstep(.03,.31,glow);
        vec3 light=amber+vec3(3.51,1.32,.126)*hot+vec3(1.5,2.09,1.84)*smoothstep(.73,1.,glow);
        float d=(1.-exp(-stride*9.*smoothstep(-.084,.164,coverage)))*(1.-density);
        outColor+=d*(shade+light);
        density+=d;
        if(density>.973)break;
      }
      gl_FragColor=vec4(outColor,density)*(1.-.61*smoothstep(3.65,5.25,age));
    }`}));return a.renderOrder=3,a.frustumCulled=!1,s.add(a),l=>{a.visible=l>=0,a.visible&&(r.value=l,o.value=53+293*(1-el(-l*3.71))+29*l,a.position.y=38*l)}}function Qb(s){let e={value:0},t={value:new ge},n=new ze(new Di(.68,1.12,192,6),new Ge({...tl,blending:dt,uniforms:{...Qe,age:e,tint:t},vertexShader:`varying vec2 coord;uniform float age;
      void main(){
        coord=position.xy;
        vec3 p=position;
        p.z+=.013*sin(21.*p.x-3.*age)*cos(8.*p.y+age*1.7);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,fragmentShader:bt+`
      varying vec2 coord;uniform float age;uniform vec3 tint;
      void main(){
        float n=noise2(coord*39.+vec2(1.6,1.1)*age);
        float f=noise2(coord*85.-age);
        float r=length(coord)+.037*(n-.5)+.022*(f-.5);
        float line=exp(-abs(r-1.)*181.)+.51*exp(-abs(r-.951)*94.);
        float cloud=(1.-smoothstep(.012,.189,abs(r-.936)))*(.16+.6*n*f);
        float a=(line+cloud)*(1.-smoothstep(.14,2.5,age));
        gl_FragColor=vec4(tint,a);
      }`}));n.frustumCulled=!1,n.rotation.set(-1.34,0,.46),n.renderOrder=4,s.add(n);let i=new ze(new ss(1,78,43),new Ge({transparent:!0,depthWrite:!1,blending:dt,uniforms:{age:e},vertexShader:`varying vec3 N,E;
      void main(){
        vec4 p=modelViewMatrix*vec4(position,1.);
        E=-p.xyz;N=normalMatrix*normal;
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:`uniform float age;varying vec3 N,E;
      void main(){
        float f=clamp(1.-abs(dot(normalize(N),normalize(E))),0.,1.);
        float a=(.66*pow(f,21.)+.13*pow(f,4.))*(1.-smoothstep(.05,1.2,age));
        gl_FragColor=vec4(1.27,.58,.23,a);
      }`}));return i.renderOrder=4,s.add(i),r=>{if(n.visible=r>0&&r<2.5,i.visible=r>0&&r<1.2,!n.visible)return;e.value=r;let o=87+1198*r;n.scale.setScalar(o),i.scale.setScalar(79+659*r);let a=gs(r,.09,1.6);t.value.setRGB(2.13-1.56*a,1.04-.33*a,.29+.49*a)}}function eS(s){let t=new Yn;t.setIndex(Ru.index),t.setAttribute("position",Ru.attributes.position);let n=["spot","params"].map(l=>{let c=new on(new Float32Array(4400),4).setUsage(Bn);return t.setAttribute(l,c),c}),[i,r]=n;t.instanceCount=1;let o=new ze(t,new Ge({...tl,uniforms:Qe,vertexShader:`attribute vec4 spot,params;
     varying vec2 uv0;varying vec4 color;
     void main(){
       uv0=position.xy;color=params;
       vec4 p=modelViewMatrix*vec4(spot.xyz,1.);
       p.xy+=uv0*spot.w;
       color.z*=smoothstep(44.,213.,-p.z);
       gl_Position=projectionMatrix*p;
     }`,fragmentShader:bt+`
     varying vec2 uv0;varying vec4 color;
     void main(){
       float r=length(uv0);
       if(r>1.)discard;
       float u=color.x;
       vec2 p=uv0*2.61+vec2(color.y*71.,color.y*13.-u*2.54);
       float a=noise2(p);
       float b=noise2(p*2.3+a*3.-u);
       float h=noise2(p*5.14+b*2.);
       float k=a*.45+.34*b+.21*h;
       float width=1.-smoothstep(.34,.84,r+.67*(.51-k));
       float f=color.w-.59*r+.34*(.55-k)+.23*(.55-h);
       vec3 smoke=mix(vec3(.014,.018,.03),vec3(.247,.212,.194),sat(k+.3*uv0.y));
       vec3 light=vec3(2.62,.104,.004)*smoothstep(.019,.25,f)
                +vec3(3.27,1.27,.19)*smoothstep(.25,.58,f)
                +vec3(1.6,2.22,2.02)*smoothstep(.72,.93,f);
       gl_FragColor=vec4(smoke+light,width*color.z);
     }`}));s.add(o),o.frustumCulled=!1,o.renderOrder=2;let a=0;return{start(){a=0},put(l,c,u,h,f,d){a>=1100||f<.005||(i.setXYZW(a,l.x,l.y,l.z,c),r.setXYZW(a,u,h,f,d),a++)},draw(){o.visible=a>0,t.instanceCount=a;for(let l of n)l.needsUpdate=!0}}}var Qa=[[.13,8,It(-23,25,49),54],[.57,22,It(98,6,51),48],[1.1,14,It(-72,7,30),89],[1.39,22,It(81,6,29),85],[1.85,9,It(0,108,32),73],[2.25,16,It(-267,-10,24),97],[2.68,24,It(248,-6,22),93],[3.15,8,It(13,-25,14),104],[Rr,8,It(),320],[4.3,14,It(-172,8,21),113],[5.1,23,It(228,-9,7),140],[5.69,9,It(4,133,3),68]],t0=[[14,It(-72,-4,22),38],[15,It(-220,-5,20),25],[17,It(-247,76,0),19],[19,It(-116,-22,8),16],[22,It(76,3,14),36],[23,It(218,11,-4),23],[26,It(263,-78,0),22],[28,It(183,7,63),18],[9,It(0,112,31),32],[12,It(-23,-57,0),21],[13,It(33,-76,-5),13]];function tS(s,e){let t=e.length,n=24,i=new Yn,r=[],o=[];for(let u=0;u<=n;u++)if(r.push(-1,u/n,0,1,u/n,0),u){let h=u*2;o.push(h-2,h-1,h,h,h-1,h+1)}i.setIndex(o),i.setAttribute("position",new it(r,3)),i.setAttribute("launch",new on(new Float32Array(e.flatMap(u=>u.offset.toArray())),3)),i.setAttribute("speed",new on(new Float32Array(e.flatMap(u=>u.speed.toArray())),3)),i.setAttribute("seed",new on(new Float32Array(e.map(u=>u.seed)),1)),i.instanceCount=t;let a={value:0},l={value:It()},c=new ze(i,new Ge({...tl,uniforms:{...Qe,elapsed:a,gravity:l},vertexShader:`attribute vec3 launch,speed;attribute float seed;
    uniform float elapsed;uniform vec3 gravity;
    varying vec3 flame;
    void main(){
      float span=.47+.42*seed;
      float dt=position.y*min(elapsed,span);
      float k=dt/span;
      float t=max(0.,elapsed-dt);
      vec3 d=launch+speed*((1.-exp(-.48*t))/.48)+gravity*(35.*t*t-33.*dt*dt);
      vec3 tangent=speed*exp(-.48*t)+gravity*(70.*t+66.*dt);
      vec4 eye=modelViewMatrix*vec4(d,1.);
      vec3 side=normalize(cross(mat3(modelViewMatrix)*tangent,eye.xyz));
      float wiggle=sin(t*42.+seed*128.)*.86+cos(seed*7.+37.*t);
      eye.xyz+=side*((3.8+14.*k+3.*seed)*position.x+wiggle*k*2.5);
      flame=vec3(position.x,k,seed);
      gl_Position=projectionMatrix*eye;
    }`,fragmentShader:bt+`
    varying vec3 flame;uniform float elapsed;
    void main(){
      float f=flame.y;
      float u=(elapsed-f*(.47+.42*flame.z))*31.;
      float n=noise2(vec2(flame.x*1.7+flame.z*375.,u));
      float m=noise2(vec2(flame.x*4.1+flame.z*172.,2.31*u));
      float edge=abs(flame.x)+.72*(.53-n)+.25*(.5-m);
      float fade=(1.-smoothstep(.36,.91,edge))*(1.-smoothstep(.52,.99,f));
      float burn=1.-smoothstep(.07,.62,f+.28*(.5-m)+.26*edge);
      vec3 c=vec3(.031,.023,.031)+vec3(.13,.084,.052)*n;
      c+=vec3(5.4,.92,.049)*burn*burn+vec3(3.,2.1,.86)*pow(burn,9.);
      gl_FragColor=vec4(c,fade*(1.-smoothstep(1.93,3.41,elapsed))*(.81+.18*n));
    }`}));return c.frustumCulled=!1,c.renderOrder=2,s.add(c),(u,h,f)=>{c.visible=u>0&&u<3.52,c.visible&&(c.position.copy(h),l.value.copy(f),a.value=u)}}function nS(s,e,t,n){let i=[],r=It(),o=It(),a=It(),l=new ct,c=new Nt(new ei(1,0),new Wt({roughness:.81,metalness:.69,side:tt}),1100),u=new Nt(new Mt,new wt,1800);for(let g of[c,u])g.instanceMatrix.setUsage(Bn),g.frustumCulled=!1,g.count=0,g.setColorAt(0,new ge),s.add(g);let h=new ge,f=new ge(4536621),d=It(0,0,1);for(let g=0;g<Qa.length;g++){let[m,,,v]=Qa[g],M=m===Rr,x=[],b=M?1040:114;for(let S=0;S<b;S++){let y=S%3===0,T=M&&S<41,E=(S+n()*.37)*2.39996,C=n()*1.64-.82,I=It(Ro(E),vf(E),C).normalize(),F=(.51+n()*1.13)*(M?487:213),O=y?(M?1.54:1.03)*(1+8*n()**4):.25+n()*.84;x.push({offset:I.clone().multiplyScalar(v*.32*n()),speed:I.multiplyScalar(F),spin:n()*4.91+.41,size:O,metal:y,comet:T,life:T?3.52:(y?2.88:1.46)*(.46+n()*.82),seed:n()})}i.push(x)}let p=tS(s,i[Qa.findIndex(g=>g[0]===Rr)].filter(g=>g.comet));function _(g,m,v){return r.copy(g.offset).add(o).addScaledVector(g.speed,(1-el(-.48*m))/.48).addScaledVector(v,35*m*m)}return(g,m)=>{let v=0,M=0;e.point(o,a,8,Rr),p(g-Rr,o,m);for(let x=0;x<Qa.length;x++){let[b,S,y,T]=Qa[x],E=g-b;if(E<0||E>4.12)continue;e.point(o,y,S,b);let C=E/1.61;if(C<1&&b!==Rr)for(let I=0;I<7;I++){let F=I*2.39,O=(I?1:0)*T*.53*(1-el(-4.9*E));r.set(O*Ro(F),O*vf(F)+E*17,O*Ro(x+I)*.47).add(o),t.put(r,T*(I?.34:.65)*(.36+.97*(1-el(-6*E))),C,I+x*.24,1-gs(C,.27,1),1.21-C*1.38)}for(let I of i[x]){if(E>I.life)continue;let F=E/I.life,O=(1-gs(F,.67,1))*I.size;if(I.comet)for(let A=1;A<11;A++){let V=.39+A*.04;if(V>E)break;_(I,E-V,m);let z=A/11;t.put(r,17+11*z,V,I.seed*3+z,.31*(1-z)*(1-gs(F,.43,1)),0)}if(l.position.copy(_(I,E,m)),I.metal&&!I.comet){let A=I.spin*E;l.rotation.set(A,1.57*A,I.seed*19-A*.46),l.scale.set(O*1.17,O*.26,O*.59),l.updateMatrix(),c.setMatrixAt(M,l.matrix),h.setRGB(3.1,.47,.068).lerp(f,gs(F,.07,.56)),c.setColorAt(M++,h)}else{l.quaternion.setFromUnitVectors(d,r.copy(I.speed).normalize());let A=I.comet?(1.19+I.seed*1.03)*(1-gs(F,.62,1)):O;l.scale.set(A,A,A*(I.comet?4.4:12)),l.updateMatrix(),u.setMatrixAt(v,l.matrix),h.setRGB(5,.33+1.54*(1-F),.247*(1-F)),u.setColorAt(v++,h)}}}c.count=M,u.count=v;for(let x of[c,u])x.instanceMatrix.needsUpdate=!0,x.instanceColor.needsUpdate=!0}}function _f(s,e){let t=93,n=()=>((t=Math.imul(t,1664525)+1013904223|0)>>>0)/4294967296,i=new ot,r=new ot;s.add(i),i.add(r),i.visible=!1;let o=Qg(r,e.frame.children[0]),a=jb(i,n),l=Qb(i),c=eS(i),u=nS(i,o,c,n),h=It(),f=It(),d=new $t,p=new gr(16741165,0,2400,2);s.add(p);let _=new ze(Ru,new Ge({...tl,blending:dt,uniforms:{gain:{value:0}},vertexShader:`varying vec2 st;
      void main(){
        st=position.xy;
        vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.);
        p.xy+=st*vec2(1482.,472.);
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:`varying vec2 st;uniform float gain;
      void main(){
        float streak=exp(-abs(st.y)*39.-abs(st.x)*2.3);
        float bloom=pow(max(0.,1.-length(st*vec2(1.91,1.))),4.);
        vec3 light=vec3(2.9,.98,.36)*streak+vec3(4.6,.61,.09)*bloom;
        gl_FragColor=vec4(light,gain*(1.-smoothstep(.71,1.,abs(st.x))));
      }`}));return _.frustumCulled=!1,_.renderOrder=5,i.add(_),g=>{if(i.visible=!!g.detonating,!i.visible){p.intensity=0;return}let m=g.collapse,v=m-Rr;i.position.copy(g.boss);let M=e0(m,1.1);i.rotation.set(.031*M,g.bossYaw,g.bossRoll+.055*M,"YXZ"),r.visible=m>=1.1,f.set(0,-1,0).applyQuaternion(d.copy(i.quaternion).invert()),o.move(m,f),c.start();for(let S=0;S<t0.length;S++){let[y,T,E]=t0[S],C=o.pieces[y].born;if(m<C)continue;let I=.038+S*6e-4;for(let F=0;F<43;F++){let O=C+(Math.floor((m-C)/I)-F)*I;if(O<C||O>7.1)continue;let A=m-O,V=A/1.62;o.point(h,T,y,O),h.x+=A*(7+13*Ro(S*17.31+O*8)),h.z+=A*12*vf(S*7+O*9),h.addScaledVector(f,-27*A),c.put(h,E*(.69+V*1.18),A,S+.25*O,.58*(1-gs(V,.39,1)),.9-1.79*V)}}u(m,f),c.draw(),a(v),l(v);let x=v<0?0:el(-2.28*v),b=gs(m,.1,1.2)*(1-gs(m,2.8,3.8))*(.76+.14*Ro(19*m)+.1*Ro(7*m));p.position.copy(i.position),p.position.y+=e0(46,m*11),p.intensity=312e3*b+54e5*x,_.visible=x+b>.006,_.material.uniforms.gain.value=x+.093*b}}var{min:iS}=Math,{smoothstep:sS}=At;function n0(s){let e=new Yn;e.setIndex([0,1,2,0,2,3]),e.setAttribute("position",new it([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setAttribute("seedA",new on(Float32Array.from({length:900},ve),4));let t={value:0},n=new ze(e,new Ge({uniforms:{...Qe,strength:t},transparent:!0,depthWrite:!1,side:tt,blending:dt,vertexShader:`uniform float clockT,strength;uniform vec3 pilot;attribute vec4 seedA;
  varying float power;varying vec2 st;
  void main(){
     vec3 scale=vec3(384.,225.,384.);
     vec3 pos=mod(seedA.xyz*scale+.5*scale-pilot+vec3(-clockT*14.,0.,0.),scale)-.5*scale;
     vec4 p=viewMatrix*vec4(pilot+pos,1.);
     float d=length(pos);
     float r=8.+seedA.w*23.;
     power=strength*(.16+.33*seedA.z)*(1.-smoothstep(105.,194.,d))*smoothstep(6.,33.,d);
     p.xy+=position.xy*vec2(r*1.54,r*.42);
     st=position.xy;
     gl_Position=projectionMatrix*p;
  }`,fragmentShader:`${bt}
    varying float power;varying vec2 st;
    void main(){
      float d=length(st);float a=noise2(st*vec2(3.,7.)+clockT*.36);
      gl_FragColor=vec4(.62,.84,1.,a*power*(1.-smoothstep(.07,.95,d)));
    }`}));n.frustumCulled=!1,s.add(n);let i=new Nt(new fa(1,0),new Wt({roughness:.72,metalness:.63,color:8885667}),672),r=new ct;for(let o=0;o<i.count;o++){let a=ve()**4*2.12+.11;r.position.set((ve()-.5)*5470,ve()*951+475,(ve()-.5)*5470),r.rotation.set(o,o*32.6,o*.87),r.scale.set(a*2.06,a*.55,a),r.updateMatrix(),i.setMatrixAt(o,r.matrix)}return s.add(i),(o,a=!1)=>{n.visible=i.visible=!a,t.value=.15+iS(.96,(o.boost||0)*.38+.61*(1-sS(414,776,o.p?.y||1200)))}}function Cu(s){let e={...Qe,age:{value:0}},t=new ze(new Ht(1,1),new Ge({uniforms:e,transparent:!0,depthWrite:!1,side:tt,vertexShader:`
   uniform float age;varying vec2 v;
   void main(){
     v=uv*2.-1.;
     vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.);
     p.xy+=position.xy*(29.+age*43.);p.y+=age*6.;
     gl_Position=projectionMatrix*p;
   }`,fragmentShader:`${bt}
   uniform float age;varying vec2 v;
   void main(){
     float r=length(v);
     vec2 w=v*4.-vec2(.0,age*3.6);
     float n=fbm(w+age+.86*fbm(w*1.12+age*2.4));
     float a=fbm(w*3.+n*3.-age);
     float f=n*.66+.34*a;
     float d=r-f*.67;
     float k=(1.-smoothstep(.27,.55,d))*(1.-smoothstep(.51,1.,age));
     float h=sat(.816+f*.824-.718*r-age);
     vec3 fire=mix(vec3(.061,.044,.037),vec3(4.18,.31,.03),smoothstep(.27,.56,h));
     fire+=vec3(3.2,1.9,.44)*smoothstep(.59,.76,h);
     fire+=vec3(2.1,2.3,2.2)*smoothstep(.79,.97,h);
     gl_FragColor=vec4(fire,k*(1.-smoothstep(.783,.965,r)));
   }`}));return s.add(t),n=>e.age.value=n}var{PI:yf,min:s0,max:rS,cos:k2,sin:V2,exp:G2}=Math,{clamp:oS,smoothstep:i0}=At,Co=(...s)=>new B(...s),Hi=new ct,H2=Co(),W2=Co(),Cr=Co(),Iu=Co(0,0,1);function aS(s){let e=[];for(let i=0;i<64;i++){let r=new ot;for(let c=0;c<2;c++){let u=new ze(new In(c?.07:.21,.21,c?1.1:2.89,8).rotateX(yf*.5),new Wt({color:c?16747058:12240583,metalness:.72,roughness:.28}));u.position.z=c?1.83:0,r.add(u)}for(let c=0;c<2;c++)r.add(new ze(new Mt(1.29,.13,.62).rotateZ(c*yf/2).translate(0,0,-1.18),new Wt({color:4604480})));let o=St(r,0,0,-1.54,12,12,16737047,3.7),a=St(r,0,0,-1.32,36,2.51,16741193,2.1);s.add(r),r.visible=!1;let l=zs(s,1.48,530,16741419,1.69,98);e.push({id:-1,g:r,glow:o,glow2:a,trail:l})}function t(){for(let i of e)i.id=-1,i.trail.clear(),i.g.visible=!1}function n(i,r){let o=new Set(i.bolts.filter(a=>a.missile).map(a=>a.id));for(let a of e)!o.has(a.id)&&a.id>=0&&(a.g.visible=!1,a.id=-1,a.trail.clear());for(let a of i.bolts){if(!a.missile)continue;let l=e.find(h=>h.id===a.id)||e.find(h=>h.id===-1);if(!l)continue;l.id=a.id,l.g.visible=!0,l.g.position.copy(a.p),l.g.quaternion.setFromUnitVectors(Iu,a.dir),l.trail.mesh.material.uniforms.colorA.value.set(a.hostile?16727833:9235199),l.trail.tick(a.p,r,a.barrage?1.22:a.salvo?1.42:1.7),l.glow.material.uniforms.col.value.set(a.hostile?16734236:10350591).multiplyScalar(a.barrage?5.6:3.7);let c=r.position.distanceTo(a.p),u=s0(31,rS(6,c*.051));l.glow.material.uniforms.size.value.set(u,u),l.glow2.material.uniforms.size.value.set(u*2.56,u*.164),l.glow2.material.uniforms.col.value.set(a.hostile?16717316:106495).multiplyScalar(2.7)}}return{tick:n,reset:t}}function lS(s){let e=[];for(let n=0;n<3;n++){let i=new ot;s.add(i);for(let r=0;r<4;r++){let o=new ze(new In(1,1,1,10,1,!0).translate(0,.5,0).rotateX(yf/2),new wt({color:r===0?new ge(8,2.29,.84):new ge(2,.075,.018),transparent:!0,depthWrite:!1,side:tt,blending:dt}));i.add(o)}St(i,0,0,0,420,284,16723976,5),St(i,0,0,0,966,66,16744551,4),i.visible=!1,e.push(i)}function t(n){for(let i=0;i<3;i++){let r=e[i],o=n[i];if(r.visible=!!o,!o)continue;r.position.copy(o.start),r.quaternion.setFromUnitVectors(Iu,o.dir);let a=i0(o.age,0,1.43),l=o.live?1-i0(o.age,1.81,2.03):.031+.041*a;for(let c=0;c<4;c++){let u=[4.3,11,21,43][c]*l,h=r.children[c];h.scale.set(u,u,5360),h.material.opacity=(o.live?1:.49)*[1,.319,.086,.033][c]}for(let c=4;c<6;c++){let u=l*.56+a*.44;r.children[c].material.uniforms.size.value.set(c===4?u*553:u*972,c===4?u*318:u*57)}}}return t}function cS(s){let e=new ot;s.add(e),e.visible=!1;let t=new Ge({transparent:!0,depthWrite:!1,side:tt,blending:dt,uniforms:{age:{value:0}},vertexShader:"varying vec2 s;void main(){s=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 s;uniform float age;void main(){
    float k=length(s);
    float w=exp(-abs(k-.941)*122.)+exp(-abs(k-.91)*51.)*.34+exp(-abs(k-.964)*48.)*.41;
    gl_FragColor=vec4(1.92,.62,.15,w*(1.-age));
  }`}),n=new ze(new Ht(2,2),t);n.rotation.set(-1.405,.015,.07),e.add(n);let i=-1;return{show(r,o){i=o,e.position.copy(r),e.visible=!0},step(r){if(i<0||r-i>2.75||r<i){e.visible=!1;return}e.visible=!0,e.scale.setScalar(130+1740*(r-i)),t.uniforms.age.value=(r-i)/2.75},reset(){i=-1,e.visible=!1}}}function r0(s,e,t,n){let i=s.scene,r=Zg(s,e),o=Kg(i),a=_f(i,s.citadel),l=n0(i),c=aS(i),u=lS(i),h=cS(i),f=new Nt(new Mt,new wt,1500);f.frustumCulled=!1,f.count=0,f.setColorAt(0,new ge(1,1,1)),i.add(f);let d=new Nt(new Ht(2,2),new Ge({depthWrite:!1,transparent:!0,side:tt,blending:dt,vertexShader:`varying vec2 uv0;
    void main(){
      vec4 center=modelViewMatrix*instanceMatrix[3];
      vec2 velocity=(mat3(modelViewMatrix)*instanceMatrix[2].xyz).xy;
      vec2 head=normalize(velocity+vec2(.0001,0.));
      float sz=length(instanceMatrix[0].xyz);
      vec2 side=vec2(-head.y,head.x);
      uv0=position.xy;
      center.xy+=sz*(head*(position.y*3.8-1.8)+side*position.x);
      gl_Position=projectionMatrix*center;
    }`,fragmentShader:`varying vec2 uv0;
    void main(){
      float x=abs(uv0.x),h=uv0.y-.475;
      float point=exp(-length(vec2(x,3.8*h))*5.);
      float line=(1.-smoothstep(0.,.19,h))*smoothstep(-1.47,0.,h);
      float plume=(exp(-x*4.)*.37+exp(-x*16.)*1.72)*line;
      gl_FragColor=vec4(vec3(1.9,.64,.083)*plume+vec3(5.1,3.7,2.)*point,1.);
    }`}),96);d.frustumCulled=!1,d.count=0,i.add(d);let p=[],_=[],g=[];for(let E=0;E<16;E++){let C=new ot;i.add(C);let I=Cu(C),F=St(C,0,0,0,84,84,16744743,3),O=St(C,0,0,0,171,4,16733463,3.6);C.visible=!1,p.push({group:C,burst:I,glare:F,streak:O,duration:0})}for(let E=0;E<7;E++){let C=s.kite.clone();i.add(C),C.visible=!1;let I=[];for(let O of[-1,1])St(C,O*3.21,0,6.01,8.3,6.8,16725014,2.61),St(C,O*3.21,0,6.24,15.6,.75,16733976,1.76),I.push({r:zs(i,.97,241,16732201,1.32),p:Co(O*3.21,.01,6.05)});let F=St(C,0,1,0,51,41,16749115,1.87);g.push({o:C,trails:I,flare:F})}let m=0,v=null;function M(E,C){let I=p.find(O=>!O.group.visible);!I&&C>=24&&(I=p.reduce((O,A)=>A.size<O.size?A:O,p[0])),I&&(I.group.position.copy(E),I.group.visible=!0,I.size=C,I.born=m,I.duration=C>180?3.4:C>45?1.21:C>16?.874:.29,I.group.scale.setScalar(C/23));let F=C>140?281:C>26?102:C>8?27:8;for(let O=0;O<F;O++){let A=Math.random(),V=Co().randomDirection().multiplyScalar(C*(.524+Math.random()*2)),z=A>.84?new ge(.11,.08,.05):new ge(3.9,1.74*A+.24,A*.335);_.push({p:E.clone(),dir:V,life:(C>24?1.03:.49)*(.47+Math.random()),width:Math.min(C,81)*(A>.84?.022:.0085),rgb:z})}C>18&&(v={p:E.clone(),born:m,size:C})}function x(E,C,I,F,O){for(let A=0;A<40;A++){let V=A%2?-1:1,z=E.clone().addScaledVector(C,-3.8).addScaledVector(I,V*(4.3+1.8*Math.random())),U=I.clone().multiplyScalar(V*(22+Math.random()*41)).addScaledVector(F,Math.random()*63-34).addScaledVector(C,(.67+Math.random()*.21)*O);_.push({p:z,dir:U,life:1.25+Math.random()*.6,width:.21+Math.random()*.31,flare:!0})}}let b={burst:M,flares:x,message:n,sound:E=>xt.cue(E),wave(E,C=!1){C||h.show(E,m)}};function S(){r.reset(),o(),_.length=0,v=null,a({detonating:!1}),l({},!0),c.reset(),u([]),h.reset(),m=0;for(let E of p)E.group.visible=!1;for(let E of g){E.o.visible=!1;for(let C of E.trails)C.r.clear()}d.count=f.count=0,t.u.shock.value.set(0,0,0,0)}function y(E,C){m=C;for(let I=_.length-1;I>=0;I--){let F=_[I];if(F.life-=E,F.life<0){_[I]=_.at(-1),_.pop();continue}F.p.addScaledVector(F.dir,E),F.dir.y-=E*(F.flare?41:23),F.dir.multiplyScalar(1-E*.33)}}function T(E){let C=E.time;r.draw(E),o(E),a(E),l(E);let I=0,F=(z,U,J,Z,Q)=>{I>=1500||(Hi.position.copy(z),Hi.quaternion.setFromUnitVectors(Iu,U),Hi.scale.set(J,J,Z),Hi.updateMatrix(),f.setMatrixAt(I,Hi.matrix),f.setColorAt(I++,Q))};for(let z of E.bolts)z.missile||F(z.p,z.dir,z.hostile?.52:.36,z.hostile?21:28,z.hostile?new ge(5,.077,.01):new ge(.126,3,5.2));let O=0;for(let z of _){let U=z.width*s0(1,z.life*2.8);z.flare?(Hi.position.copy(z.p),Hi.quaternion.setFromUnitVectors(Iu,Cr.copy(z.dir).normalize()),Hi.scale.set(U,U,1),Hi.updateMatrix(),d.setMatrixAt(O++,Hi.matrix)):F(z.p,Cr.copy(z.dir).normalize(),U,U*5.32,z.rgb)}d.count=O,d.instanceMatrix.needsUpdate=!0,f.count=I,f.instanceMatrix.needsUpdate=!0,f.instanceColor.needsUpdate=!0,u(E.lances),c.tick(E,e),h.step(C);for(let z of p){if(!z.group.visible)continue;let U=oS((C-z.born)/z.duration,0,1);if(U>=1){z.group.visible=!1;continue}z.burst(U);let J=z.size*(1-U);z.glare.material.uniforms.size.value.set(5.4*J,4.72*J),z.streak.material.uniforms.size.value.set(12*J,1.21*J)}for(let z=0;z<g.length;z++){let U=g[z],J=E.enemy[z],Z=U.o;if(Z.visible=!!J&&!J.dead,!Z.visible){for(let Q of U.trails)Q.r.clear();continue}Z.position.copy(J.p),Z.scale.setScalar(J.ace?1.39:1.056),Z.rotation.set(J.pitch,-J.yaw,J.bank,"YXZ"),Z.updateMatrixWorld(),U.flare.visible=J.lit>.028;for(let Q of U.trails)Q.r.tick(Cr.copy(Q.p).applyMatrix4(Z.matrixWorld),e,J.ace?1.54:.87)}let A=s.citadel;A.frame.visible=E.phase===3&&E.collapse<1.1,A.frame.position.copy(E.boss),A.frame.rotation.set(E.collapse*.031,E.bossYaw,E.bossRoll+E.collapse*.055,"YXZ"),A.shield.visible=E.hits<3,A.nodes.forEach((z,U)=>{z.visible=!E.nodes[U].dead,z.rotation.z=C*1.83+U}),A.core.visible=!0,A.core.rotation.z=C*(E.hits===3?1.85:.55);let V=t.u.shock.value;if(V.w=0,v){let z=v,U=C-z.born;if(U>.64){v=null;return}Cr.copy(z.p).project(e),Cr.z<=1&&V.set(Cr.x*.5+.5,Cr.y*.5+.5,.034+U*1.248,(1-U/.64)*.67)}}return{reset:S,events:b,draw:T,advance:y}}var{min:o0,max:q2,PI:Lr,cos:Ir,sin:Pr,atan2:a0,hypot:Y2,abs:Z2}=Math,Pu=At.clamp,Wi=s=>document.getElementById(s);function Xs(s,e){let t=Wi(s);t.textContent!==e&&(t.textContent=e)}var xs=new B,uS=new B,Mf=new B,nl="#98fbff",Lu="#ff7658",il="#ebf9ff",qs="#ffb861",Ys=2*Lr;function l0(s){let e=Wi("instruments"),t=e.getContext("2d"),n=(o,a,l,c=il,u=12)=>{t.fillStyle=c,t.font="600 "+u+'px Bahnschrift,"Microsoft Yahei",sans-serif',t.textAlign="center",t.fillText(o,a,l)},i=(o,a,l,c,u=0,h=Ys,f=1.5)=>{t.beginPath(),t.arc(o,a,l,u,h),t.lineWidth=f,t.strokeStyle=c,t.stroke()},r=(o,a,l=1.45)=>{t.beginPath(),t.moveTo(o[0],o[1]);for(let c=2;c<o.length;c+=2)t.lineTo(o[c],o[c+1]);t.lineWidth=l,t.strokeStyle=a,t.stroke()};return(o,a)=>{let l=innerWidth,c=innerHeight,u=Pu(l/1600,.78,1.38),h=o0(window.devicePixelRatio,1.5);(e.width!==Math.round(l*h)||e.height!==Math.round(c*h))&&(e.width=Math.round(l*h),e.height=Math.round(c*h)),t.setTransform(h,0,0,h,0,0),t.clearRect(0,0,l,c);let f=o.time,d=o.phase===3?o.hits===3?[o.core]:o.nodes:o.enemy,p=o.focus,_=o.impact>0,g=o.phase<3?"\u51FB\u843D\u654C\u673A\u3000"+o.kills+" / 7":o.hits<3?"\u6467\u6BC1\u62A4\u76FE\u53D1\u751F\u5668\u3000"+o.hits+" / 3":"\u51FB\u6BC1\u8981\u585E\u6838\u5FC3\u3000"+Math.ceil(o.core.hp/o.core.maxHp*100)+"%";Xs("phase",g),Xs("region",["","\u4E91 \u6D77 \u730E \u6740","\u738B \u724C \u7F16 \u961F","\u7A7A \u4E2D \u8981 \u585E"][o.phase]),Xs("km",o.phase<3?"WAVE\u30000"+o.phase:"BASTION"),Wi("pct").style.width=100*(o.phase<3?o.kills/7:o.hits<3?o.hits/3:o.core.hp/o.core.maxHp)+"%",Xs("speed",Math.round(o.speed*3.6)),Xs("score",String(o.score).padStart(6,"0")),Xs("auto",o.auto?"\u81EA\u52A8\u5DE1\u822A\u3000/\u3000C \u63A5\u7BA1":o.overdrive>.34?"\u4E8C\u7EA7\u52A0\u529B\u3000/\u3000MAX":"\u9AD8\u5EA6\u3000"+Math.round(o.p.y)+" M"),Xs("shield","\u62A4\u76FE "+Math.ceil(o.shield)+"%"),Wi("boostBar").style.width=o.energy*100+"%",Wi("shieldBar").style.width=o.shield+"%",Wi("shieldBar").style.background=o.shield<35?"#ff5824":"#9fffff",Wi("enemy").hidden=Wi("aim").hidden=!0;let m="";if(o.warning&&o.dangerRange<432&&!o.rolling?m=o.rollCd>0?"\u5BFC\u5F39\u63A5\u8FD1\u3000\u6025\u8F6C\u8131\u79BB":"\u5BFC\u5F39\u63A5\u8FD1\u3000Z / X \u7ACB\u5373\u6A2A\u6EDA":o.lances.some(O=>!O.live)?m="\u4E3B\u70AE\u9501\u5B9A\u3000\u7ACB\u523B\u6539\u53D8\u822A\u5411":o.warning&&!o.rolling?m="\u5BFC\u5F39\u6765\u88AD \xD7"+o.incoming+"\u3000"+Math.round(o.dangerRange)+" m":o.boundary>.21?m="\u63A5\u8FD1\u7A7A\u57DF\u8FB9\u754C\u3000\u81EA\u52A8\u8F6C\u5411":o.auto||(f<5?m="\u6309\u4F4F T \u8FFD\u8E2A\u76EE\u6807\u3000\u7A7A\u683C\u673A\u70AE\u3000E \u5BFC\u5F39\u9F50\u5C04":f<10?m="Z / X \u6A2A\u6EDA\u3000\u957F\u6309 Shift \u4E8C\u7EA7\u52A0\u529B\u3000B \u51CF\u901F\u6025\u8F6C":o.pinned?m="\u5DF2\u9009\u5B9A\u76EE\u6807\u3000\u6309\u4F4F T \u8FFD\u8E2A\u3000Tab \u5207\u6362":!p&&o.phase<3?m="\u6574\u961F\u3000\u51C6\u5907\u8FCE\u51FB":o.egress&&(m="\u8131\u79BB\u8230\u4F53\u3000\u62C9\u5F00\u8DDD\u79BB\u540E\u518D\u6B21\u653B\u51FB")),Wi("tip").hidden=!m,Xs("tip",m),Wi("tip").style.color=o.warning||o.lances.length?"#ff9d72":"white",o.detonating||o.done)return;t.shadowBlur=5,t.shadowColor="rgba(0,12,29,.87)",Mf.copy(o.p).addScaledVector(o.dir,471).project(s);let v=(Mf.x+1)*l*.5,M=(1-Mf.y)*c*.5,x=o.inRange?nl:il;for(let O=0;O<4;O++){let A=Lr*O/2;i(v,M,24*u,x,A+.218,A+1.317),r([v+Ir(A)*18*u,M+Pr(A)*18*u,v+Ir(A)*32*u,M+Pr(A)*32*u],x),_&&r([v+Ir(A+.785)*5*u,M+Pr(A+.785)*5*u,v+Ir(A+.785)*14*u,M+Pr(A+.785)*14*u],qs,3)}i(v,M,1.3,x,0,Ys,2),o.heat>.02&&i(v,M,38*u,o.overheated?Lu:qs,Lr*.7,Lr*(.7+.6*o.heat),3);let b=l*.5,S=c*.5;for(let O of d){if(O.dead)continue;let A=p===O,V=O.p.distanceTo(o.p);xs.copy(O.p).project(s);let z=(xs.x+1)*l*.5,U=(1-xs.y)*c*.5,J=xs.z<1&&xs.z>0&&z>l*.066&&z<l*.934&&U>c*.15&&U<c*.816,Z=o.targets.includes(O),Q=Z?qs:A?Lu:"#ffd1ad";if(J){let D=Pu(c*(O.radius*.85)/(V+19),A?23*u:9*u,A?86*u:27*u);if(A){for(let q of[-1,1])for(let k of[-1,1]){let j=z+q*D,oe=U+k*D*.76;r([j-q*D*.42,oe,j,oe,j,oe-k*D*.33],Q,2)}o.lock>.01&&i(z,U,D*1.16+4,Q,-Lr*.5,Ys*o.lock-Lr*.5,1.42);let X={ace:"\u738B\u724C",kite:"\u622A\u51FB\u673A",node:"\u53D1\u751F\u5668",core:"\u6838\u5FC3"}[O.kind];n(X+"    "+Math.round(V)+" m",z,U-D*1.17-18,Q,12*u),r([z-25*u,U-D*1.17-12,z+25*u,U-D*1.17-12],"#03152b99",4.5),r([z-25*u,U-D*1.17-12,z+(50*O.hp/O.maxHp-25)*u,U-D*1.17-12],Lu,3)}else if(r([z-D,U,z,U-D,z+D,U,z,U+D,z-D,U],Q,1.65),Z){i(z,U,2.4*u,qs,0,Ys,2);for(let X of[-1,1])r([z+X*(D+3*u),U,z+X*(D+10*u),U],qs,2)}}else{let D=uS.subVectors(O.p,o.p),X=D.dot(o.right),q=a0(-D.dot(o.normal),X);D.dot(o.dir)<0&&(q=(X<0?Lr:0)+Math.sin(q)*.29*Math.sign(X||1));let k=A?.353:.412,j=b+Ir(q)*l*k,oe=S+Pr(q)*c*k,pe=u*(A?13:8),de=Ir(q)*pe,fe=Pr(q)*pe;r([j-de*.8-fe*.66,oe-fe*.8+de*.66,j+de,oe+fe,j-de*.8+fe*.66,oe-fe*.8-de*.66],Q,A?3:1.66),A&&n(Math.round(V)+" m",j-2.75*de,oe-2.75*fe+4,Q,11*u)}}let y=c*(l<820?.826:.855),T=f-o.salvoTime<.55,E=o.targets.length>0,C=T?"\u9F50\u5C04 \xD7"+o.launched:o.missiles>0?"\u88C5\u586B\u3000"+o.missiles.toFixed(1)+" s":E?"E\u3000\u9F50\u5C04\u3000\u9501\u5B9A \xD7"+o.targets.length:"\u9F50\u5C04\u5F85\u9501\u5B9A";n(C,b,y,T?nl:o.missiles>0?il:E?qs:nl,13*u);let I=T?8-o.launched:8*(1-o.missiles/o.reload);for(let O=0;O<8;O++){let A=b+(O-3.5)*11*u,V=y+9*u;r([A-4*u,V,A+4*u,V],"#082135b8",4*u);let z=Pu(I-O,0,1);z>0&&r([A-4*u,V,A+(8*z-4)*u,V],E&&o.missiles===0?qs:nl,3*u)}let F=Pu(o.rollCd/2.32,0,1);for(let O of[-1,1])r([b+O*69*u,y-5,b+O*100*u,y-5],"#0821359e",4),r([b+O*69*u,y-5,b+O*(100-31*F)*u,y-5],nl,2);if(l>950&&c>520){let O=Math.max(0,o.supportReadyAt-f),A=O>0?"\u50DA\u673A\u91CD\u6574   "+Math.ceil(O)+" s":"G    \u50DA\u673A\u652F\u63F4",V=l*.077,z=c*.716,U=O<=0;t.shadowBlur=2,n(A,V+25*u,z,U?"#a6ffed":il,13*u);for(let D=-1;D<=1;D++){let X=V-42*u+D*12*u,q=z+(D===0?-9:-3)*u;r([X-4*u,q+3*u,X,q-3*u,X+4*u,q+3*u],U?"#9affe6":"#c9dcec",2.3*u)}r([V-59*u,z+9*u,V+65*u,z+9*u],"#051525ad",3.5),r([V-59*u,z+9*u,V+(-59+124*(1-O/10))*u,z+9*u],U?"#9affe6":"#a6e0f6",2),o.supportKills&&n("\u534F\u540C\u51FB\u843D    "+o.supportKills,V+2*u,z+30*u,"#d1ebee",11*u);let J=l*.927,Z=c*.694,Q=54*u;t.shadowBlur=0,t.beginPath(),t.arc(J,Z,Q,0,Ys),t.fillStyle="#03172e61",t.fill(),i(J,Z,Q,"#def8ff9e",0,Ys,1),i(J,Z,Q*.51,"#b4ffff55",0,Ys,1),r([J-Q*.65,Z-Q*.75,J,Z,J+Q*.65,Z-Q*.75],"#d4ecfb88",1),r([J-4,Z+5,J,Z-5,J+4,Z+5],il,2);for(let D of[...d,...o.bolts.filter(X=>X.hostile&&X.missile&&!X.lost)]){if(D.dead)continue;xs.subVectors(D.p,o.p);let X=o0(.93,xs.length()/1100)*Q,q=a0(xs.dot(o.right),xs.dot(o.dir)),k=J+X*Pr(q),j=Z-X*Ir(q);i(k,j,D===p?4:2,D.missile?Lu:D===p?qs:"#ff8979",0,Ys,2.1)}}}}var{PI:f0,min:hi,max:dn,sin:Gn,cos:Ks,atan2:vs,abs:c0,asin:hS,hypot:sl,exp:dS}=Math,{clamp:yn,damp:ni,smoothstep:Zs}=At,u0=f0*2,h0=3.9,fS=[[.86,.04,.93],[.54,-.39,.86],[.19,.76,1.15],[.57,.49,1.02]],fn=(...s)=>new B(...s),Po=(s,e)=>vs(Gn(s-e),Ks(s-e)),pS=(s,e,t)=>s+yn(Po(e,s),-t,t),Du=(s,e,t)=>s.set(Gn(e)*Ks(t),Gn(t),-Ks(e)*Ks(t)),Tt=fn(),rl=fn(),d0=fn(),Io=fn(0,1,0);function Nu(s,e,t,n){return{id:s,kind:e,p:t,vel:fn(),dir:fn(0,0,-1),hp:n,maxHp:n,dead:!1,seen:!1,radius:e==="core"?40:e==="node"?19:13,yaw:0,pitch:0,bank:0,lit:0}}function p0(s){let e=0,t=1,n=()=>((t=Math.imul(t,1664525)+1013904223|0)>>>0)/4294967296,i={},r=[],o=[],a=[],l=[],c=[],u=[],h=fn(),f=fn(),d=fn(),p=fn(),_=fn(),g=fn(),m=Nu(99,"core",fn(),860),v=(D,X="#b7fcff")=>s.message(D,X);function M(D){t=293,e=0,r.length=o.length=a.length=l.length=c.length=u.length=0,h.set(0,1102,1200),f.set(0,0,-1),p.set(0,1,0),d.set(1,0,0),_.set(-800,900,-3560),g.copy(f).multiplyScalar(166),Object.assign(i,{p:h,dir:f,right:d,normal:p,vel:g,boss:_,core:m,enemy:r,nodes:o,bolts:a,lances:l,auto:D,usedAuto:D,active:!0,done:!1,success:!1,elapsed:0,time:0,phase:1,stage:0,phaseClock:0,nextWave:0,pinned:null,pinTime:0,rollPending:0,targetPending:!1,rocketPending:!1,focus:null,lock:0,prevFocus:0,dash:1,reveal:0,dangerRange:1/0,yaw:0,pitch:0,bank:0,turnSpeed:0,climb:0,yawInput:0,pitchInput:0,roll:0,rollTime:-1,rollCd:0,rolling:!1,score:0,kills:0,hits:0,shield:100,energy:1,speed:166,boostTimer:0,overdrive:0,machTime:-10,boost:0,boosting:!1,exhausted:!1,throttle:0,targets:c,reload:h0,missiles:0,launched:0,salvoTime:-10,barrageTime:-10,incoming:0,nextDodgeSound:0,nextImpact:0,fire:0,shot:0,flash:0,shake:0,hurt:0,impact:0,burst:0,invuln:0,heat:0,overheated:!1,boundary:0,d:0,chain:0,streak:0,combo:0,avoid:0,near:0,nextHostile:4.65,warning:!1,attacks:0,dodges:0,supportRequest:!1,supportReadyAt:0,supportFiredAt:-10,supportKills:0,supportNext:0,bossYaw:0,bossRoll:0,nextLance:0,collapse:0,detonating:!1,cut:0,enemyFire:1.65,recentHit:0,radar:0,deathCam:null}),Object.assign(m,Nu(99,"core",fn(),860));for(let X=0;X<3;X++)o.push(Nu(70+X,"node",fn(),237));x(1)}function x(D){if(i.phase=D,i.phaseClock=0,i.focus=null,i.lock=0,i.stage=0,i.egress=!1,D<3){let X=D===1?[[27,35,683],[-310,71,439],[190,-106,553]]:[[55,-45,575],[-279,11,150],[275,120,-242],[-338,-65,-235]];for(let[q,k,j]of X){let oe=r.length,pe=h.clone().addScaledVector(d,q).addScaledVector(f,j);pe.y=yn(h.y+k,604,1670);let de=D===2&&(oe===6||oe===4),fe=Nu(oe,de?"ace":"kite",pe,de?265:D===1?153:191);fe.yaw=i.yaw+(j<0?0:q*.002),fe.pitch=.06,fe.speed=157,fe.run=0,fe.maneuver=n()*u0,fe.gun=1+n(),fe.cool=2.87+n()*3,fe.ace=de,fe.spawn=i.time,fe.color=oe%2,Du(fe.dir,fe.yaw,fe.pitch),fe.vel.copy(fe.dir).multiplyScalar(155),r.push(fe)}D===2&&(v("\u7B2C\u4E8C\u6CE2\u3000\u738B\u724C\u7F16\u961F\u5165\u573A","#ffbc7c"),s.sound("wave"))}else{let X=fn(-h.x,0,-h.z);X.length()<150&&X.copy(f),X.y=0,X.normalize();let q=vs(X.x,-X.z);sl(h.x,h.z)<1450&&(q=i.yaw+.21),Du(X,q,0),_.copy(h).addScaledVector(X,1530),_.y=1020,i.bossYaw=-q,i.bossRoll=-.054,i.nextLance=5.3,i.nextHostile=i.time+3.17,i.reveal=2.95,i.shield=hi(100,i.shield+34),i.energy=1,v("\u8981\u585E\u73B0\u8EAB\u3000\u51FB\u7834\u4E09\u4E2A\u62A4\u76FE\u53D1\u751F\u5668","#ffaf63"),s.sound("carrier")}}function b(D){return D&&!D.dead&&D.hp>0}function S(D=!1){if(i.phase===3&&i.hits===3)return m.dead?null:m;let X=i.phase<3?r:o;if(D){let j=X.filter(b);i.pinned=j[(j.indexOf(i.focus)+1)%j.length]||null,i.pinTime=i.time+6}if((i.auto||i.time>i.pinTime||!b(i.pinned))&&(i.pinned=null),i.pinned)return i.pinned;let q=-50,k=null;for(let j of X){if(!b(j))continue;Tt.subVectors(j.p,h);let oe=Tt.length(),de=Tt.dot(f)/oe*3-oe*43e-5+(j===i.focus?i.auto?1.56:.39:0);de>q&&(q=de,k=j)}return k}function y(D){if(c.length=0,!(!b(D)||i.lock<.94||i.reveal>0)&&(c.push(D),D!==m))for(let X of i.phase===3?o:r){if(X===D||!b(X))continue;Tt.subVectors(X.p,h);let q=Tt.length();q<1370&&q>43&&Tt.dot(f)>.39*q&&c.push(X)}}function T(){if(!c.length||i.missiles>0)return;i.missiles=h0,i.salvoTime=i.time,i.launched=0;let D=c.slice(1);D.sort((X,q)=>X.p.dot(d)-q.p.dot(d));for(let X=0;X<4;X++)for(let q of[-1,1]){let k=c[0];if(D.length&&X%2){let j=q<0?0:D.length-1;k=D.length===3&&X===3&&q===1?D[1]:D[j]}u.push({at:i.time+X*.112+(q>0?.025:0),side:q,row:X,target:k})}s.sound("salvo"),i.shake=dn(.31,i.shake)}function E(){let D=i.hits===3?8:6;for(let X=0;X<D;X++)for(let q of[-1,1])u.push({at:i.time+X*.081+(q>0?.033:0),side:q,row:X,hostile:!0});i.barrageTime=i.time,i.nextHostile=i.time+(i.hits===3?6.9:8.15),s.sound("barrage")}function C(){for(let D=u.length-1;D>=0;D--){let X=u[D];if(X.at>i.time+1e-7)continue;u.splice(D,1);let{row:q,side:k}=X,j=k*(q+1);if(X.hostile){let oe=fn(k*(116+q*18),26+14*Ks(q*1.8),74).applyAxisAngle(d0.set(0,0,1),i.bossRoll).applyAxisAngle(Io,i.bossYaw).add(_),pe=h.clone().sub(oe).normalize(),de=fn(k*(.19+.115*q),.76*Ks(q*1.05)+.48,0).applyAxisAngle(Io,i.bossYaw),fe=pe.add(de).normalize();a.push({id:e++,p:oe,dir:fe,target:i,life:5.9,duration:5.9,age:0,lane:j,barrage:!0,loft:.32+.075*q,speed:292,damage:12,missile:!0,hostile:!0}),i.attacks++}else{let[oe,pe,de]=fS[q],fe=b(X.target)?X.target:c[0],at=h.clone().addScaledVector(d,k*(5.5-.75*q)).addScaledVector(p,-.82).addScaledVector(f,.8),Be=fe?at.distanceTo(fe.p):280,We=f.clone().addScaledVector(d,k*oe).addScaledVector(p,pe).normalize();a.push({id:e++,p:at,dir:We,target:fe,life:3.9,duration:3.9,age:0,lane:j,salvo:!0,loft:yn(Be*53e-5,.038,.51)*de,speed:dn(340,i.speed+142),damage:15,missile:!0,hostile:!1}),i.launched++}}}function I(D){let X=h.clone().sub(D.p).normalize();a.push({id:e++,p:D.p.clone(),dir:X,target:i,life:5.4,duration:5.4,age:0,speed:258,damage:17,missile:!0,hostile:!0}),i.attacks++,i.nextHostile=i.time+4.8+n()*2.5,s.sound("alarm")}function F(D,X){if(i.fire>0||i.overheated)return;i.fire=.071,i.shot++,i.heat=hi(1,i.heat+.047),i.heat>=1&&(i.overheated=!0,v("\u673A\u70AE\u51B7\u5374","#ffb991"));let q=i.shot%2===0?1:-1,k=h.clone().addScaledVector(d,q*6.29).addScaledVector(f,.36),j=f.clone(),oe=null;if(b(D)&&X>.967&&D.p.distanceTo(h)<1120){let pe=D.p.distanceTo(h)/1320;j.copy(D.p).addScaledVector(D.vel,pe).sub(k).normalize(),oe=D}a.push({id:e++,p:k,dir:j,target:oe,life:1.05,duration:1.05,speed:1320,damage:8,hostile:!1}),s.sound("pulse")}function O(D){i.invuln>0||i.detonating||i.done||(i.shield=dn(0,i.shield-D),i.hurt=.87,i.invuln=.69,i.shake=.82,i.recentHit=4,s.sound("hit"),s.burst(h.clone().addScaledVector(f,5),4),i.shield<=0&&(i.done=!0,i.success=!1,s.burst(h,29),s.sound("boom")))}function A(D,X,q){if(!b(D))return;if(D.lit=.134,D.hp=dn(0,D.hp-X),i.impact=.13,D.hp>0){s.burst(D.p,q?12:3),q&&i.time>i.nextImpact&&(s.sound("impact"),i.nextImpact=i.time+.36);return}if(D.dead=!0,i.focus===D&&(i.lock=0,i.focus=null),D===m){i.score+=4500,i.detonating=!0,i.collapse=0,i.stage=4,i.shake=.8,i.flash=.033,i.nextBoom=.26,s.sound("carrier"),s.burst(_,61),i.deathCam={dir:f.clone(),p:h.clone(),side:d.clone()},a.length=l.length=u.length=c.length=0,i.warning=!1,i.incoming=0,i.dangerRange=1/0,v("\u53CD\u5E94\u5806\u5931\u7A33\u3000\u8131\u79BB\u7206\u5FC3","#ffbf7d");return}i.chain=i.combo>0?i.chain+1:1,i.combo=9,i.streak=dn(i.chain,i.streak);let k=D.kind==="node"?950:D.ace?880:520;k+=hi(4,i.chain-1)*130,i.score+=k,i.shield=hi(100,i.shield+9),i.energy=hi(1,i.energy+.35),D.kind==="node"?(i.hits++,v("\u62A4\u76FE\u53D1\u751F\u5668\u3000"+i.hits+" / 3\u3000+"+k,"#ffdbad")):(i.kills++,v((i.chain>1?"\u8FDE\u51FB \xD7"+i.chain:"\u51FB\u843D")+"\u3000+"+k)),s.burst(D.p,D.kind==="node"?51:35),s.sound("boom"),i.shake=dn(.16,i.shake,.68*(1-Zs(D.p.distanceTo(h),0,600))),(i.phase===1&&i.kills===3||i.phase===2&&i.kills===7)&&(i.nextWave=i.time+2.6),i.phase===3&&i.hits===3&&(i.stage=3,s.wave(_),v("\u62A4\u76FE\u74E6\u89E3\u3000\u96C6\u4E2D\u5C04\u51FB\u6838\u5FC3","#ffc084"),i.nextLance=i.phaseClock+1.5,s.sound("wave"))}function V(D,X){for(let q of r){if(!b(q))continue;let k=X-q.spawn;Tt.subVectors(h,q.p);let j=Tt.length(),oe=Tt.dot(q.dir)/dn(1,j),pe=q.id%2?1:-1,de=Tt.dot(f)<0,fe=oe>.3&&!de;j<170&&q.run<=0&&(q.run=1.47+n()*1.136),q.run-=D;let at=q===i.focus&&j<700&&de,Be=vs(Tt.x,-Tt.z),We=h.y+Gn(X*.92+q.maneuver)*107,Oe=q.ace?222:179;k<1.8&&q.id===0?(Be=.27*Gn(k*2.1),We=1070,Oe=123):q.run>0||at&&j<418?(Be=vs(-Tt.x,Tt.z)+pe*(.97+.64*Ks(X*1.45+q.id)),We=h.y+Gn(X*1.36+q.maneuver)*171,Oe=q.ace?241:202):(Be+=Gn(X*.84+q.maneuver)*.235,fe&&(We=h.y+19*Gn(X*1.5)),j>990&&(Oe=255)),sl(q.p.x,q.p.z)>2440&&(Be=vs(-q.p.x,q.p.z));let K=q.ace?1.68:1.24,me=Po(Be,q.yaw);if(q.bank=ni(q.bank,-yn(me*.98,-1.26,1.26),4,D),q.yaw=pS(q.yaw,Be,K*D),q.pitch=ni(q.pitch,yn((yn(We,474,1780)-q.p.y)*.0052,-.64,.64),2.68,D),q.speed=ni(q.speed,Oe,3,D),Du(q.dir,q.yaw,q.pitch),q.vel.copy(q.dir).multiplyScalar(q.speed),q.p.addScaledVector(q.vel,D),q.lit=dn(0,q.lit-D),i.time>i.nextHostile&&j<980&&j>243&&(oe>.33||q.ace||X-i.nextHostile>2.4)&&I(q),i.enemyFire<=0&&oe>.65&&j<680&&j>75&&q.gun<=0){q.gun=.94+n()*.69,i.enemyFire=.53;for(let xe=-1;xe<=1;xe++)rl.copy(h).addScaledVector(g,j/730).addScaledVector(d,12*xe).sub(q.p).normalize(),a.push({id:e++,p:q.p.clone(),dir:rl.clone(),life:1.33,speed:738,damage:6,hostile:!0})}q.gun-=D,j<65&&i.near<=0&&(i.near=1.1,i.shake=.32,s.sound("pass"))}}function z(D){let X=i.phaseClock;i.reveal=dn(0,2.95-X),i.bossRoll=-.059+.048*Gn(X*.57);let q=1020+Gn(X*.237)*54;_.y=q-741*(1-Zs(X,0,2.99));let k=i.bossYaw;for(let j=0;j<o.length;j++){let oe=o[j];oe.p.set(...[[-171,0,87],[171,0,87],[0,112,54]][j]).applyAxisAngle(d0.set(0,0,1),i.bossRoll).applyAxisAngle(Io,k).add(_),oe.lit=dn(0,oe.lit-D)}if(m.p.copy(_),m.lit=dn(0,m.lit-D),!(i.reveal>0)){if(X>i.nextLance){let j=h.clone().addScaledVector(g,1.42);i.nextLance=X+(i.hits===3?4.2:6.1);for(let oe of[-1,0,1]){let pe=fn(oe*201,0,68).applyAxisAngle(Io,k).add(_),fe=j.clone().addScaledVector(d,oe*77).clone().sub(pe).normalize();l.push({start:pe,dir:fe,age:0,live:!1})}s.sound("charge"),v("\u4E3B\u70AE\u84C4\u80FD\u3000\u6A2A\u6EDA\u89C4\u907F","#ffa787")}i.time>i.nextHostile&&_.distanceTo(h)>540&&E();for(let j=l.length-1;j>=0;j--){let oe=l[j];if(oe.age+=D,oe.age>1.43&&!oe.live&&(oe.live=!0,j===0&&(s.sound("lance"),i.shake=.39,i.flash=.036)),oe.live){Tt.subVectors(h,oe.start);let pe=Tt.dot(oe.dir);pe>0&&pe<5200&&Tt.addScaledVector(oe.dir,-pe).length()<27&&O(17)}oe.age>2.03&&l.splice(j,1)}}}function U(D){i.warning=!1,i.incoming=0;let X=1/0;for(let q=a.length-1;q>=0;q--){let k=a[q];if(!k)continue;if(k.life-=D,k.life<0){a.splice(q,1);continue}let j=k.hostile?h:b(k.target)?k.target.p:null;if(k.missile&&(k.age+=D,j||(k.life=hi(k.life,.39))),k.missile&&j&&!k.lost){Tt.subVectors(j,k.p);let pe=Tt.length();k.hostile?i.rolling&&pe<432||pe<94&&Tt.dot(k.dir)<0?(k.lost=!0,i.score+=k.barrage?17:130,i.dodges++,k.life=.61,i.time>i.nextDodgeSound&&(i.nextDodgeSound=i.time+1.35,s.sound("pass"),v(k.barrage?"\u8BF1\u9975\u751F\u6548\u3000\u7529\u8131\u5F39\u5E55":"\u7529\u8131\u5BFC\u5F39\u3000+130"))):(i.warning=!0,i.incoming++,X=hi(X,pe)):Tt.addScaledVector(k.target.vel,hi(.75,pe/660)*.88),k.speed=ni(k.speed,k.hostile?383:694,3,D);let de=k.loft||0,fe=de?Zs(k.age,.47*de,1.28*de):1,at=k.hostile?3.26:10.4+16*(1-Zs(pe,46,172));Tt.normalize(),k.dir.lerp(Tt,1-dS(-at*fe*D)).normalize()}else j&&!k.missile&&!k.hostile&&k.target&&(Tt.subVectors(j,k.p).addScaledVector(k.target.vel,k.p.distanceTo(j)/1320).normalize(),k.dir.lerp(Tt,hi(1,D*13)).normalize());let oe=k.speed*D;if(k.p.addScaledVector(k.dir,oe),j&&!k.lost){rl.subVectors(j,k.p);let pe=yn(-rl.dot(k.dir),0,oe),de=k.hostile?k.missile?9:6.7:k.target.radius;rl.addScaledVector(k.dir,pe).length()<de&&(a.splice(q,1),k.hostile?(O(k.damage),k.missile&&s.burst(k.p,11)):A(k.target,k.damage,k.missile))}}i.detonating||(i.dangerRange=X)}function J(D){i.rollCd>0||i.done||i.detonating||(i.rollTime=0,i.rolling=!0,i.rollSign=D,i.rollCd=2.32,i.invuln=1.03,i.dash=D,i.burst=.84,s.sound("roll"),s.flares(h,f,d,p,i.speed))}function Z(D){i.collapse+=D,i.collapse<3.22&&i.collapse>i.cut&&(Tt.set((n()-.5)*505,(n()-.5)*100,(n()-.5)*118).applyAxisAngle(Io,i.bossYaw).add(_),s.burst(Tt,24+n()*22),i.cut=i.collapse+.255,i.shake=.27,i.collapse>i.nextBoom&&(i.nextBoom=i.collapse+.6,s.sound("boom"))),i.collapse>=1.1&&i.stage===4&&(i.stage=5,i.shake=.64,s.sound("fracture")),i.collapse>=3.55&&i.stage===5&&(i.stage=6,i.flash=.067,i.shake=1.14,s.wave(_),s.sound("detonate")),i.collapse>=8.4&&(i.done=!0,i.success=!0,i.score+=Math.floor(i.shield*17+dn(0,150-i.elapsed)*24))}function Q(D,X){if(i.done)return;i.elapsed+=D,i.time+=D,i.phaseClock+=D;let q=i.time;for(let Y of["fire","rollCd","missiles","invuln","combo","near","recentHit","enemyFire","impact"])i[Y]=dn(0,i[Y]-D);if(i.shake=dn(0,i.shake-D*1.8),i.burst=dn(0,i.burst-D*2.3),i.hurt=dn(0,i.hurt-D*1.62),i.flash=dn(0,i.flash-D*1.5),i.detonating){Z(D);return}i.nextWave&&i.time>=i.nextWave&&(x(i.phase+1),i.nextWave=0),i.phase<3?V(D,q):z(D),X.assist&&i.pinned&&(i.pinTime=i.time+6);let k=i.focus=S(X.cycle);k&&k.id!==i.prevFocus&&(i.lock=0,i.prevFocus=k.id);let j=X.ax,oe=X.ay,pe=X.boost,de=X.shoot,fe=X.rocket,at=i.auto||X.assist||i.reveal>0,Be=-1,We=1e5,Oe=0,K=0;if(b(k)){Tt.subVectors(k.p,h),We=Tt.length(),Be=Tt.dot(f)/We;let Y=hi(.63,We/800);Tt.addScaledVector(k.vel,Y).normalize(),Oe=vs(Tt.x,-Tt.z),K=hS(yn(Tt.y,-1,1)),i.lock=yn(i.lock+D*(Be>.768&&We<1470?1.55:-1.83),0,1)}else i.lock=0;if(at&&(k?(j=yn(Po(Oe,i.yaw)*2.31,-1,1),oe=yn((K-i.pitch)*2.41,-1,1),i.auto&&i.reveal<=0&&(pe=We>852&&Be>.88||i.phase===1&&q>1.3&&q<2.85||i.phase<3&&We>449&&Be>.81&&Gn(q*1.3)>.1,de=Be>.955&&We<727&&i.phaseClock>2.34&&(i.phase===3||Gn(q*3.01)>-.69),fe=We>145&&We<1100&&i.lock>.966&&i.phaseClock>(i.phase===3?3.25:1.18))):(j=yn(Po(vs(-h.x,h.z),i.yaw)*1.06,-1,1),oe=-i.pitch*.9),i.auto&&(i.dangerRange<217||l.some(Y=>Y.age>.96&&!Y.live))&&J(Gn(q)>0?1:-1)),i.phase===3&&i.reveal<=0){let Y=h.distanceTo(_);Y<360&&!i.egress&&(i.egress=!0,i.escapeYaw=i.yaw,i.escapePitch=h.y<_.y?-.53:.53),Y>966&&(i.egress=!1),i.egress&&at&&(j=yn(Po(i.escapeYaw,i.yaw)*1.64,-1,1),oe=yn(((Y<398?i.escapePitch:0)-i.pitch)*3.74,-1,1),i.auto&&(pe=!0))}X.roll&&J(X.roll);let me=i.phase===3?sl(h.x-_.x,h.z-_.z):sl(h.x,h.z);if(i.boundary=Zs(me,2320,2700),i.boundary>0){let Y=i.phase===3?vs(_.x-h.x,h.z-_.z):vs(-h.x,h.z);j=At.lerp(j,yn(Po(Y,i.yaw)*2.16,-1,1),i.boundary),pe=!1}let xe=i.rolling?Gn(f0*i.rollTime/.84):0;i.rolling&&(i.rollTime+=D,i.roll=-i.dash*u0*Zs(i.rollTime,0,.84),i.rollTime>=.84&&(i.rolling=!1,i.roll=0)),i.reveal>0&&(pe=de=fe=!1);let Ee=pe&&i.energy>.01&&(!i.exhausted||i.energy>.27);Ee&&!i.boosting&&(i.burst=1,i.exhausted=!1,s.sound("boost"),s.wave(h,!0)),i.boosting=Ee,i.boost=ni(i.boost,Ee?1:0,Ee?10:4,D),i.boostTimer=Ee&&!i.auto&&!X.brake&&!X.assist?i.boostTimer+D:0;let Se=i.boostTimer>=1.45;Se&&i.overdrive===0&&(i.burst=1,s.sound("overdrive")),i.overdrive=ni(i.overdrive,Se?1:0,Se?7.8:5.2,D),!Se&&i.overdrive<.018&&(i.overdrive=0),i.energy=yn(i.energy+D*(Ee?-.215-.071*i.overdrive:.104),0,1),i.energy<=.011&&(i.exhausted=!0),i.heat=dn(0,i.heat-D*(i.overheated?.61:de?.262:.43)),i.heat<.22&&(i.overheated=!1);let ne=at&&We<275,ce=X.brake||ne?102:181,N=i.speed<343;if(i.speed=ni(i.speed,i.reveal>0?90:ce+i.boost*218+181*i.overdrive-c0(j)*21,4,D),N&&i.speed>=343&&q-i.machTime>2.4&&(i.machTime=q,s.sound("sonic")),i.turnSpeed=ni(i.turnSpeed,j*(ne||X.brake?2.24:1.59-.51*i.boost),7,D),i.climb=ni(i.climb,oe*1.16,7,D),i.bank=ni(i.bank,-j*1.105,5.2,D),i.yaw+=i.turnSpeed*D,i.pitch=yn(i.pitch+i.climb*D,-1.12,1.12),!at&&c0(oe)<.05&&(i.pitch=ni(i.pitch,0,.67,D)),h.y<523&&(i.pitch=ni(i.pitch,dn(.25,i.pitch),Zs(523-h.y,0,239)*10,D)),h.y>1710&&(i.pitch=ni(i.pitch,hi(-.29,i.pitch),Zs(h.y-1710,0,270)*10,D)),Du(f,i.yaw,i.pitch),d.set(Ks(i.yaw),0,Gn(i.yaw)),p.crossVectors(d,f).normalize(),g.copy(f).multiplyScalar(i.speed).addScaledVector(d,xe*i.dash*131),h.addScaledVector(g,D),h.y=yn(h.y,262,2070),i.d+=i.speed*D,i.phase===3&&i.reveal<=0){let Y=Tt.subVectors(h,_).applyAxisAngle(Io,-i.bossYaw);sl(Y.x/326,Y.y/73,Y.z/91)<1&&(O(9),h.y=_.y+(h.y<_.y?-1:1)*83,i.pitch=h.y<_.y?-.35:.35)}de&&F(k,Be),y(k),fe&&T(),C(),U(D),i.recentHit<=0&&(i.shield=hi(100,i.shield+D*1.2)),i.inRange=Be>.967&&We<1120}return{s:i,reset:M,advance:Q}}var{sin:Mn,cos:Tn,min:sA,max:rA,PI:mS,abs:bf}=Math,Lo=(...s)=>new B(...s);async function m0(s){let{ship:e,camera:t,fx:n}=s,i=await Ng(s),{scene:r,kite:o,citadel:a}=i,l=new ot;r.add(l);let c=[];for(let U=0;U<4;U++){let J=o.clone();J.scale.setScalar(U<2?.56:.81),l.add(J),c.push(J);for(let Z of[-3.2,3.2])St(J,Z,0,6,7,3,16725253,2.11)}let u=Lo(0,0,-1),h=[.13,16.29,28.34,40.14,55.42,66.06];function f(U,J=!1){l.visible=!J;let Z=At.smoothstep(1.65-t.aspect,0,1.04);e.visible=!0,e.position.set(0,1102,1200),e.rotation.set(.086,.426+.08*Mn(U*.37),-.235+.086*Tn(U*.39),"YXZ"),t.fov=52,t.position.set(-7.54+6.84*Z+.83*Mn(U*.35),1109.4+.38*Mn(U*.57)-4.21*Z,1220.4+18*Z),t.lookAt(t.position.clone().add(Lo(.021,-.078+.127*Z,-1))),t.updateProjectionMatrix(),t.updateMatrixWorld(),e.burn(U,.09);let Q=a.frame;Q.visible=!J,Q.position.set(-95,1200+11*Mn(U*.17),180),Q.rotation.set(.034,-.31,-.116+.014*Tn(U*.2)),a.shield.visible=!0,a.core.visible=!0;for(let D of a.nodes)D.visible=!0;return c.forEach((D,X)=>{let q=X*1.12+U*.17;D.position.set([108,66,-174,27][X]+16*Mn(q),[1106,1093,1152,1163][X]+6*Mn(1.7*q),[1040,995,903,956][X]+15*Tn(q)),D.rotation.set(-.08,.415+.217*Mn(q),-.28+.24*Tn(q),"YXZ")}),Qe.velocity.value=0,n.u.flash.value=n.u.kick.value=n.u.hit.value=n.u.shock.value.w=0,{time:U,air:!0,dir:u,speed:0,boost:0}}let d=l0(t),p=()=>{},_=0,g=r0(i,t,n,(...U)=>p(...U)),{s:m,advance:v,reset:M}=p0(g.events),{smoothstep:x,lerp:b}=At,S=Lo(),y=Lo(),T=Lo(),E=Lo(),C=new $t,I=new $t;function F(U,J){p=J,M(U),g.reset(),i.resetTrails(),_=0,l.visible=!1,a.frame.visible=!1}function O(){g.reset(),i.resetTrails(),l.visible=!0}function A(){F(!0,()=>{});for(let U of[.05,.16,.12]){V(U,{ax:0,ay:0});let J=z(0,!1,null);i.draw(J.time,!1,J.speed,J.boost,J.dir)}O(),m.active=!1}function V(U,J){J.roll&&(m.rollPending=J.roll),J.cycle&&(m.targetPending=!0),J.rocket&&(m.rocketPending=!0);let Z=J.rocket;_+=U;let Q=1/120;for(;_>=Q-1e-9&&!m.done;)J.roll=m.rollPending,J.cycle=m.targetPending,J.rocket=Z||m.rocketPending,v(Q,J),m.rollPending=0,m.targetPending=!1,m.rocketPending=!1,g.advance(Q,m.time),_-=Q;m.done&&(_=0),!m.detonating&&m.time>=h[m.supportNext]&&(m.auto&&m.time>=m.supportReadyAt&&(m.supportRequest=!0),m.supportNext++),xt.update(m.speed,m.boost,m.turnSpeed,m.collapse)}function z(U,J,Z){let Q=m.time,D=m.boost,X=m.overdrive,q=Q-m.machTime,k=q<.53?Math.sin(mS*q/.53):0,j=x(1.61-t.aspect,0,1.09),oe=x(Q,0,1.19);u.copy(m.dir);let pe=e.position.copy(m.p),de=m.detonating;e.visible=!U||J||de,!m.success&&m.done&&(e.visible=!1),e.rotation.set(m.pitch,-m.yaw,m.bank+m.roll,"YXZ");let fe=t.position,at=m.bank*.19+(m.rolling?.11*Mn(m.roll):0),Be=m.shake*.71+m.burst*.19+D*.093;if(de){let Oe=m.collapse;if(Oe<.93){let K=x(Oe,0,1.02);pe.copy(m.deathCam.p).addScaledVector(u,111*Oe).addScaledVector(m.right,57*Oe*Oe),pe.y+=63*Oe*Oe,e.rotation.set(m.pitch+.56*K,-m.yaw-.47*K,m.bank*(1-K)-K*1.05,"YXZ"),fe.copy(pe).addScaledVector(u,-21-16*K-j*10).addScaledVector(m.normal,6+K*4).addScaledVector(m.right,-13*K),t.fov=64+K*11,t.lookAt(S.copy(pe).addScaledVector(m.normal,5.3+3*K)),t.rotateZ(-K*.15)}else if(Oe<3.82){e.visible=!1;let K=Oe-.93,me=m.bossYaw-.505+.208*K,xe=672+73*K+248*j;fe.copy(m.boss).add(y.set(Mn(me)*xe,148-45*K,Tn(me)*xe));let Ee=.83*m.shake+4.5*Math.exp(-bf(Oe-3.59)*12);fe.y+=Ee*Mn(Oe*79),fe.x+=Ee*Tn(Oe*93),t.fov=46+4.4*K+8*x(Oe,3.53,3.86),t.lookAt(S.copy(m.boss).add(T.set(0,-3-10*K,0))),t.rotateZ(-.073+.042*K)}else{let K=Oe-3.82,me=m.bossYaw+.148,xe=x(K,0,1.15),Ee=y.set(Mn(me),.065,Tn(me)).normalize(),Se=T.crossVectors(Ee,E.set(0,1,0)).normalize();pe.copy(m.boss).addScaledVector(Ee,765+176*K+13*K*K).addScaledVector(Se,46+66*Mn(K*1.28)),pe.y+=39*Tn(K*1.37),u.copy(Ee).addScaledVector(Se,.26*Tn(K*1.28)).normalize(),e.rotation.set(Math.asin(u.y)-.08*Mn(1.37*K),-Math.atan2(u.x,-u.z),-.73*Tn(K*1.82)-6.28318*x(K,2.09,3.48),"YXZ");let ne=25+5.4*Tn(K*1.44)+14*j;fe.copy(pe).addScaledVector(Ee,ne).addScaledVector(Se,-6+10*x(K,.3,3.62)),fe.y+=3.8+1.4*Tn(K);let ce=1.23*Math.exp(-bf(K-.82)*7)+.41*(1-xe);fe.y+=ce*Mn(K*96),fe.x+=.72*ce*Tn(K*83),S.copy(pe).addScaledVector(Ee,-3).addScaledVector(Se,5.61-8.61*x(K,.3,3.62)),S.y+=6.45,t.fov=54+xe*8+ce*7,t.lookAt(S),t.rotateZ(.093*Mn(K*2.55))}}else if(J){let{r:Oe,az:K,el:me}=Z;fe.set(Oe*Mn(K)*Tn(me),Oe*Mn(me),Oe*Tn(K)*Tn(me)).add(pe),t.fov=48,t.lookAt(pe)}else{let Oe=m.auto&&m.reveal>0?x(m.reveal,0,1.1)*(1-x(m.reveal,1.67,2.95)):0,K=Q-m.salvoTime,me=m.salvoTime<2||m.salvoTime>34&&m.salvoTime<36||m.salvoTime>60,xe=U?0:x(K,0,.254)*(1-x(K,.562,1.236))*(m.auto?me?1:.44:.116),Ee=Q-m.supportFiredAt,Se=m.auto&&!U&&m.supportFiredAt>1&&m.supportFiredAt<65?x(Ee,0,.38)*(1-x(Ee,1.21,2.24)):0,ne=U?.6:19.3+D*4.9+X*3.1+k*2+j*9+2.4*m.burst+xe*61+Se*9,ce=U?1.65:5.81-D*.91+xe*11+Se*4.7;fe.copy(pe).addScaledVector(u,-ne).addScaledVector(m.normal,ce).addScaledVector(m.right,(U?0:-1.38*m.turnSpeed)-Oe*12+Se*6.4),S.copy(u).addScaledVector(m.normal,U?-.01:-.078).addScaledVector(m.right,m.turnSpeed*.049+Oe*.244-Se*.118),t.fov=(U?82:63)+D*18+X*8+k*3.8+m.burst*8-m.impact*9+5*j+xe*6,m.reveal>0&&(y.subVectors(m.boss,fe).normalize(),S.lerp(y,Oe*.45)),fe.x+=Be*Mn(Q*164),fe.y+=Be*Tn(Q*126),t.lookAt(S.add(fe)),t.rotateZ(at+(U?m.roll*.17:0)),oe<1&&(y.copy(pe).add(T.set(-7.52+6.84*j,7.4-4.21*j,20.4+18*j)),fe.lerp(y,1-oe),C.copy(t.quaternion),t.lookAt(S.copy(fe).add(T.set(.021,-.078+.127*j,-1))),t.quaternion.slerp(C,oe),t.fov=b(52,t.fov,oe),I.setFromEuler(new Un(.086,.426,-.235,"YXZ")),e.quaternion.slerp(I,1-oe))}e.burn(Q,de?.74:D+.09+m.burst*.32+X*.355),t.updateProjectionMatrix(),t.updateMatrixWorld(),n.u.hit.value=m.hurt,n.u.flash.value=m.flash,n.u.kick.value=J||de?0:.65*m.burst+D*.81+X*.43,n.u.flow.value.set(-m.turnSpeed*.094,m.climb*.118),Qe.velocity.value=J?0:de?m.collapse>3.82?.24+.57*Math.exp(-bf(m.collapse-4.64)*6):0:(.52+D*.95+.46*m.burst+X*.41)*oe;let We=m.supportRequest;if(g.draw(m),We&&!m.auto&&(m.supportFiredAt===m.time?p("\u50DA\u673A\u5165\u573A\u3000\u534F\u540C\u6253\u51FB","#8affec"):m.time>=m.supportReadyAt&&p("\u524D\u65B9\u76EE\u6807\u4E0D\u8DB3\u3000\u8C03\u6574\u822A\u5411","#ffcd91")),k>0&&!J&&!de){let Oe=y.copy(pe).project(t);n.u.shock.value.set(.5+.5*Oe.x,.5+.5*Oe.y,.04+q*1.93,.43*k)}return J||d(m,U),{time:Q,air:!0,dir:u,speed:m.speed,boost:D,cone:m.burst*.77+D*.123+.47*k+X*.18}}return{intro:f,world:i,s:m,begin:F,play:V,render:z,close:O,prime:A}}var{abs:gS,cos:g0,sin:Sf,PI:x0}=Math,{smoothstep:dA}=At,xS=new Ge({uniforms:Qe,vertexColors:!0,side:tt,vertexShader:`varying vec3 P,N,C,L;
 void main(){P=(modelMatrix*vec4(position,1.)).xyz;C=color;N=mat3(modelMatrix)*normal;L=position;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,fragmentShader:`${bt}
 varying vec3 P,N,C,L;
 void main(){
   vec3 n=normalize(N);
   vec2 p=L.xz+vec2(.1,1.)*L.y;
   vec3 t=texture2D(grain,p*.00065).rgb;
   vec3 t2=texture2D(grain,p*vec2(.003,.007)).rgb;
   float v=.51+.31*t.r+.24*t2.g;
   float lines=min(fract(p.x*.08),fract(p.y*.132));
   vec3 c=C*(vec3(.22,.38,.61)*(.43+.39*n.y)+vec3(1.32,.59,.31)*sat(dot(n,sun)))*v*(.6+.4*smoothstep(.0,.029,lines));
   if(max(C.r,C.b)>1.)c=C;
   c+=vec3(1.21,.14,.018)*exp(-length(L-vec3(0.,-38.,0.))*.022)*sat(-n.y);
   gl_FragColor=vec4(mist(c,P,1.),1.);
 }`});function v0(s){let e=new ot,t=[],n=3688280,i=2042929,r=8096138,o=12894902,a=14304024,l=new ge(5.6,.55,.081),c=new ge(.629,2.12,2.88);function u(x,b,S,y,T,E=0,C=0,I=0){let F=x.index?x.toNonIndexed():x;F.rotateX(E),F.rotateY(C),F.rotateZ(I),F.translate(S,y,T);let O=typeof b=="number"?new ge(b):b,A=new Float32Array(F.attributes.position.count*3);for(let V=0;V<A.length;V+=3)O.toArray(A,V);F.setAttribute("color",new Dt(A,3)),F.deleteAttribute("uv"),t.push(F)}let h=(x,b,S,y,T,E,C,I=0,F=0,O=0)=>u(new Mt(y,T,E),C,x,b,S,I,F,O);function f(x,b,S,y,T,E,C){let I=new co;I.moveTo(-y*.5,-T*.18),I.lineTo(-y*.36,-T*.5),I.lineTo(y*.37,-T*.5),I.lineTo(y*.5,-T*.29),I.lineTo(y*.5,T*.29),I.lineTo(y*.37,T*.5),I.lineTo(-y*.36,T*.5),I.lineTo(-y*.5,T*.18),I.closePath(),u(new ba(I,{depth:E,bevelSegments:1,bevelSize:E*.19,bevelThickness:E*.17}),C,x,b-E*.5,S,-x0/2)}f(0,0,0,421,126,28,i),f(-45,-19,0,322,95,12,n),f(10,19,0,386,116,11,r),f(64,29,0,222,108,7,n),f(24,34,0,97,74,5,o);for(let x of[-1,1]){f(-16,4,71*x,339,24,22,n),f(-70,16,68*x,221,32,6,o),f(48,-9,x*66,262,36,10,r),f(-11,-20,x*51,192,17,13,i);for(let b=0;b<48;b++){let S=-151+b*6.2;h(S,-.4,83.1*x,5.79,12+ve()*5,2.1,ve()>.6?r:i);for(let y=0;y<3;y++)h(S+y*1.6-1.6,1.7,84.34*x,1,.46,.37,ve()>.46?c:i);h(S,-4.6,84.54*x,5.05,.34,.27,l),h(S,9.71,83*x,5.1,4.58,4.2,b%8?n:a)}for(let b=0;b<13;b++){let S=-165+b*25;f(S,-19,x*51,22,24,6+ve()*6,b%5?n:o),h(S,-24,x*51,1.14,5,18,l),h(S,-27.5,x*50,17.4,3,12,i),h(S,-29.09,x*51,10,.51,2,c)}for(let b of[-161,136]){f(b,-6,x*102,97,34,19,n),f(b,7,x*106,84,41,9,o),f(b,-19,x*101,76,27,9,i);for(let S of[-1,1])h(b+S*17,-2,x*85,14,18,48,r,0,.23*x),h(b+S*19,-2,x*122,8,14,4,a);for(let S=-3;S<=3;S++)h(b+S*8,1,x*123,5,2,2,l);for(let S=0;S<4;S++)u(new In(12,12,1,24),S%2?c:i,b,-22-S*.94,x*101);St(e,b,-27,x*101,56,36,5165055,1.5)}for(let b=0;b<124;b++){let S=ve()*328-164,y=x*(7+ve()*38);h(S,-24-ve()*2,y,ve()*16+4,ve()*5+2,ve()*5+1,ve()>.5?r:n),h(S,23+ve()*7,y,ve()*18+2,ve()*9+2,ve()*11+2,ve()>.5?n:o)}}for(let x=0;x<5;x++)f(73+x*2,34+x*4.5,4,59-x*7,34-x*3,4.8,x===3?l:n);for(let x=0;x<12;x++)h(69+ve()*36,52,ve()*18-9,.53,15+ve()*25,.53,i);for(let x=0;x<9;x++)u(new In(31-x*1.91,30-x*1.91,2,48),x%3===1?l:x%2?n:i,0,-28-1.94*x,0);for(let x=0;x<16;x++){let b=x0*x/8;h(Sf(b)*26,-32,g0(b)*26,4,14,4,r,0,b),h(Sf(b)*26,-39,g0(b)*26,2,2,3,l,0,b)}e.add(new ze(wi(t),xS));let d=new ot;e.add(d),s.add(e);let p=new ze(new In(3.1,4.9,90,32),new Ge({uniforms:Qe,transparent:!0,blending:dt,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;
    void main(){gl_FragColor=vec4(5.,.631,.067,1.);}`}));p.position.y=-89,d.add(p),St(d,0,-42,0,165,45,16728851,4),St(d,0,-84,2,53,190,16720644,2),St(d,0,-129,1,175,72,16725510,6),St(d,0,-130,2,216,8,16746555,4);let _=new ze(new Ht(126,51),new Ge({uniforms:Qe,side:tt,transparent:!0,depthWrite:!1,blending:dt,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${bt}
    varying vec2 v;
    void main(){
       vec2 p=vec2(v.x*2.-1.,v.y);
       float t=clockT*1.8;
       float f=fbm(vec2(p.x*7.-sign(p.x)*t,p.y*4.-t));
       float h=p.y+abs(p.x)*.76;
       float a=smoothstep(.0,.25,f-h*.79)*smoothstep(0.,.19,1.-abs(p.x));
       gl_FragColor=vec4(mix(vec3(.63,.39,.25),vec3(4.51,.53,.096),exp(-abs(p.x)*4.)),a);
    }`}));_.position.set(0,-104,5),d.add(_);let g=3795,m=-12,v=!1,M=!1;return(x,b,S)=>{let y=g-x.d;if(x.d<100&&(v=M=!1),e.visible=y<2400&&y>-480,!e.visible)return;let T=kt(g)+m+Math.max(0,y-350)*.286;e.position.set(T,130,-g),e.rotation.y=.24,e.rotation.z=-.048,d.scale.x=d.scale.z=.98+.073*Sf(b*49),y<650&&!v&&(v=!0,xt.cue("carrier"),S("\u6BCD\u8230\u5C01\u9501\u3000\u907F\u5F00\u7EA2\u8272\u5149\u67F1","#ffb88b")),y<=0&&!M&&(M=!0,gS(x.x-m)<13?(x.shield=Math.max(0,x.shield-31),x.hurt=.93,x.shake=.97,S("\u4E3B\u70AE\u707C\u4F24\u3000\u221231","#ff9972"),xt.cue("hit")):(x.score+=500,S("\u7A81\u7834\u5C01\u9501\u3000+500","#91fafe")))}}var{sin:Do,cos:Tf,min:Uu,max:ol,abs:vS,PI:b0,hypot:_0}=Math,al=At.clamp,y0=At.smoothstep,Dr=(...s)=>new B(...s),_S=[[465,0,10],[1080,-31,16],[1670,38,31],[2260,-17,43],[2820,-41,13],[3420,17,25],[3960,43,40],[4570,-34,24],[5180,18,12],[5790,-38,39],[6380,44,28],[7030,0,14]],yS=[805,1340,1850,2145,2620,3110,3680,4210,4440,4890,5460,5740,6030,6620,6900,7330],S0=new wt({color:new ge(4,1.3,.14)}),ll=new wt({color:new ge(.084,3,3.27)}),wf=new wt({color:new ge(7,.06,.014)}),Af=new Wt({color:2700352,metalness:.74,roughness:.31,side:tt}),T0=new Wt({color:11712438,metalness:.58,roughness:.28});function di(s,e){return new ze(s,e)}var MS=2*b0;function bS(){let s=new ot,e=[],t=[],n=[];for(let o=0;o<12;o++){let a=MS*o/12;e.push(new Ni(16.9,.62,6,10,.478).rotateZ(a)),t.push(new Ni(16.53,.212,6,8,.433).rotateZ(a+.03).translate(0,0,.58)),t.push(new Ni(15.49,.105,4,8,.488).rotateZ(a)),n.push(new Mt(1.51,.72,1.29).translate(17,0,0).rotateZ(a-.022))}let i=o=>wi(o.map(a=>a.index?a.toNonIndexed():a));s.add(di(i(e),Af),di(i(t),ll),di(i(n),T0));for(let o of[-1,1]){let a=new ot;s.add(a);for(let l=0;l<3;l++){let c=di(new Mt(1.9,.36,.29),ll);c.rotation.z=o*b0*.25,c.position.set(o*(18.59+l*1.29),.61,0),a.add(c);let u=c.clone();u.rotation.z*=-1,u.position.y*=-1,a.add(u)}St(a,16*o,0,1,12,12,327676,1.12)}let r=di(new Di(.01,15.64,96),new Ge({transparent:!0,blending:dt,side:tt,depthWrite:!1,vertexShader:"varying vec2 p;void main(){p=position.xy/15.6;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p;void main(){float r=length(p);gl_FragColor=vec4(.02,.72,.9,.041+.51*pow(r,12.));}"}));return s.add(r),s}function SS(){let s=new ot,e=[],t=[],n=[];for(let i of[-1,1])e.push(new Mt(5,1.2,2.2).translate(3.3*i,0,0).rotateZ(.23*i)),n.push(new Mt(3.7,.85,1.93).translate(3.4*i,1,0).rotateZ(.23*i)),t.push(new Mt(4,.24,1.89).translate(3.8*i,-.47,.43).rotateZ(.23*i)),e.push(new Mt(1.32,5.25,2).translate(6.21*i,1.46,0).rotateZ(-.18*i)),t.push(new Mt(.57,3.85,.52).translate(6.29*i,1.46,1.06).rotateZ(-.18*i)),e.push(new Mt(1.2,4.91,2.12).translate(i*4.85,-.3,0).rotateZ(-i*.29)),t.push(new Mt(.516,3.16,1.116).translate(i*4.85,-.53,.78).rotateZ(-i*.29));return s.add(di(wi(e),Af),di(wi(t),wf),di(wi(n),T0)),s.add(di(new ei(2.85,1),Af),di(new Ni(1.86,.26,8,24).translate(0,0,2.26),wf),di(new ss(1.29).translate(0,0,2.15),S0)),St(s,0,0,3.52,16,14,16723466,1.54),St(s,0,0,3.72,34,1.1,16721418,1.7),s}var Fu=Dr(),M0=Dr(0,0,1),Xi=new ct;function w0(s,e,t,n){let i=new ot;s.add(i);let r=v0(i),o=_S.map(([x,b,S])=>{let y=bS();return y.position.set(kt(x)+b,S,-x),i.add(y),{o:y,d:x,x:b,y:S}}),a=yS.map((x,b)=>{let S=SS();return i.add(S),{o:S,d:x,x:Do(b*2.41)*36,y:24+Tf(b*3.67)*12}}),l=new Nt(new Mt(1,1,1),new wt,560);l.setColorAt(0,new ge),l.frustumCulled=!1,i.add(l);let c=new Nt(new Mt(1,1,1),new wt,96);c.setColorAt(0,new ge),c.frustumCulled=!1,i.add(c);let u=[],h=[],f=[];for(let x=0;x<6;x++){let b=new ot,S=di(new Di(.959,1,64),new wt({transparent:!0,opacity:.72,color:16749363,depthWrite:!1,blending:dt,side:tt}));b.add(S);let y=St(b,0,0,0,1,1,16744989,6);i.add(b);let T=Cu(b);f.push({g:b,ring:S,flare:y,fire:T,life:0})}function d(x,b=!1,S=!1){let y=S?18:96;for(let T=0;T<y;T++){let E=ve(),C=Dr(ve()-.5,ve()-.5,ve()-.5).normalize().multiplyScalar((S?17:72)*(.17+ve())),I=b?new ge(.15,1.76+E,2.6):new ge(3.2+E*4.3,.3+E*E*2.6,E*.5);u.push({p:x.clone(),dir:C,life:(S?.24:.56)*(.43+ve()),w:S?.094:.278,c:I})}if(!S){let T=f.find(E=>E.life<=0)||f[0];T.g.position.copy(x),T.life=.53,T.flare.material.uniforms.col.value.copy(b?new ge(.2,3,4):new ge(7,1.9,.25)),T.ring.material.color.copy(b?ll.color:S0.color)}}let p={active:!1,d:0,boost:0,kick:0};function _(x,b){Object.assign(p,{active:!0,auto:x,d:0,speed:0,x:0,y:b,dx:0,dy:0,energy:1,boost:0,boosting:!1,exhausted:!1,kick:0,jumping:!1,shield:100,score:0,hits:0,kills:0,chain:0,elapsed:0,fire:0,charge:0,next:o[0],enemy:null,flash:0,hurt:0,shake:0,timer:0,done:!1});for(let S of o)S.passed=!1;for(let S of a)Object.assign(S,{dead:!1,hp:S.d>3300?6:4,attacked:!1,locked:!1});for(let S of f)S.life=0;u=[],h=[],i.visible=!0}function g(x,b){let S=Dr(x*6.36,.09,-.62).applyMatrix4(e.matrixWorld),y=b?b.o.position.clone().sub(S).normalize():Dr(kt(p.d+300)-kt(p.d)-x*6,2,-300).normalize();h.push({origin:S,dir:y,target:b,life:.82})}function m(x,b,S){p.elapsed+=x,p.hurt=ol(0,p.hurt-x*1.66),p.flash=ol(0,p.flash-x*2.51),p.shake=ol(0,p.shake-x*1.38);let y=p.next=o.find(A=>!A.passed),T=b.ax,E=b.ay,C=b.boost;if(p.auto){let A=y?.x||0,V=y?.y||14,z=y?y.d-p.d:0,U=y0(z,90,476);T=al((A+U*16*Do(S*1.63)-p.x)*.077,-1,1),E=al((V+U*6*Tf(S*1.2)-p.y)*.107,-1,1),C=p.d>1310&&p.d<1990||p.d>4620&&p.d<5480||p.d>6900}let I=C&&p.energy>.001&&(!p.exhausted||p.energy>.28);I&&!p.boosting&&(xt.cue("boost"),p.exhausted=!1),p.kick=Math.max(0,(p.kick||0)-x*2.16),I&&!p.boosting&&(p.kick=1),p.boosting=I,p.boost=At.damp(p.boost,I?1:0,I?10:5.5,x),p.energy=al(p.energy+x*(I?-.19:.071),0,1),p.energy<=.001&&(p.exhausted=!0),p.speed=(107+86*p.boost)*(.26+.74*y0(p.elapsed,0,1.35)),p.dx=At.damp(p.dx,T*56,6.6,x),p.dy=At.damp(p.dy,E*37,7.2,x),p.x=al(p.x+p.dx*x,-62,62),p.y=al(p.y+p.dy*x,3.5,61),vS(p.x)>=62&&(p.dx*=.8),(p.y<=3.5||p.y>=61)&&(p.dy*=.8),p.d+=x*p.speed;let F=e.position;F.set(kt(p.d)+p.x,p.y+.145*Do(S*3.1),-p.d),r(p,S,n),p.enemy=null;for(let A of o){let V=A.d-p.d;if(A.o.visible=V<980&&V>-32,!!A.o.visible&&(A.o.children[0].rotation.z=A.o.children[1].rotation.z=A.o.children[2].rotation.z=S*.4,V<=0&&!A.passed))if(A.passed=!0,_0(p.x-A.x,p.y-A.y)<16){p.chain++,p.hits++;let U=500+Uu(5,p.chain-1)*100;p.score+=U,p.shield=Uu(100,p.shield+7),p.energy=Uu(1,p.energy+.28),p.flash=.038,p.kick=ol(p.kick,.52),xt.cue("gate"),n("\u7A7F\u73AF  \xD7"+p.chain+"\u3000+"+U,"#9afffe");for(let J of[-1,1])d(F.clone().add(Dr(J*6,0,-4)),!0,!0)}else p.chain=0,n("\u9519\u8FC7\u4FE1\u6807","#ffb887")}for(let A of a){let V=A.d-p.d;if(A.o.visible=!A.dead&&V>-26&&V<790,!A.o.visible)continue;let z=A.o.position;if(z.set(kt(A.d)+A.x+Do(S*1.65+A.d)*11,A.y+5*Do(S*2.24),-A.d),A.o.rotation.z=.31*Tf(S*1.73+A.d),A.o.rotation.y=.14*Do(S*.94),!p.enemy&&V>9&&V<355&&(p.enemy=A),!A.locked&&V<219&&V>0&&(A.locked=!0,A.tx=p.x,A.ty=p.y,xt.cue("warn")),A.locked&&!A.attacked&&V<67){A.attacked=!0;let U=Dr(kt(A.d-22)+A.tx,A.ty,-A.d+22),J=_0(A.tx-p.x,A.ty-p.y)<13;J&&U.copy(F);let Z=z.clone().lerp(U,.5);h.push({origin:Z,dir:U.clone().sub(z).normalize(),ray:U.distanceTo(z),life:.14}),J?(p.shield=ol(0,p.shield-24),p.shake=.74,p.hurt=.94,xt.cue("hit"),n("\u62A4\u76FE\u53D7\u51FB\u3000\u221224","#ff8d6d"),d(F.clone(),!1,!0)):(n("\u95EA\u907F\u3000+100","#c1f8ff"),p.score+=100)}}p.fire-=x,p.fire<=0&&(b.shoot||p.auto&&p.enemy&&p.enemy.d-p.d<(p.boost>.2?248:186))&&(e.updateMatrixWorld(),p.fire=.118,g(-1,p.enemy),g(1,p.enemy),xt.cue("shot"));let O=0;h=h.filter(A=>{if(A.life-=x,A.life<=0||O>=94)return!1;if(!A.ray){if(A.target&&!A.target.dead){if(Fu.subVectors(A.target.o.position,A.origin),Fu.length()<=x*695+3.7){let z=A.target;return--z.hp<=0?(z.dead=!0,z.o.visible=!1,p.kills++,p.shake=.23,p.score+=300,xt.cue("boom"),d(z.o.position),n("\u51FB\u7834\u3000+300","#ffe0a4")):d(z.o.position,!1,!0),!1}A.dir.copy(Fu.normalize())}A.origin.addScaledVector(A.dir,x*695)}Xi.position.copy(A.origin),Xi.quaternion.setFromUnitVectors(M0,A.dir);let V=A.ray?.86:.56;return Xi.scale.set(V,V,A.ray||10.3),Xi.updateMatrix(),c.setMatrixAt(O,Xi.matrix),c.setColorAt(O++,A.ray?wf.color:ll.color),!0}),v(c,O),O=0,u=u.filter(A=>{if(A.life-=x,O>=558||A.life<=0)return!1;A.p.addScaledVector(A.dir,x),A.dir.y-=x*18,A.dir.multiplyScalar(1-.83*x),Xi.position.copy(A.p),Xi.quaternion.setFromUnitVectors(M0,Fu.copy(A.dir).normalize());let V=A.w*Uu(1,A.life*4);return Xi.scale.set(V,V,V*(3+A.dir.length()*.11)),Xi.updateMatrix(),l.setMatrixAt(O,Xi.matrix),l.setColorAt(O++,A.c),!0}),v(l,O);for(let A of f){if(A.life-=x,A.g.visible=A.life>0,!A.g.visible)continue;let V=A.life/.53;A.fire(1-V),A.flare.material.uniforms.size.value.set(167*V,84*V),A.ring.scale.setScalar(5+(1-V)*41),A.ring.material.opacity=.51*V*V}!p.jumping&&Zn-p.d<242&&(p.jumping=!0,xt.cue("jump")),(!p.shield||p.d>=Zn)&&(p.done=!0,p.success=!!p.shield,p.success&&(p.score+=Math.max(0,Math.floor((95-p.elapsed)*50))+p.shield*15))}function v(x,b){x.count=b,x.instanceMatrix.needsUpdate=!0,b&&(x.instanceColor.needsUpdate=!0)}function M(x){i.visible=!0;for(let b of[l,c])b.count=1,b.setMatrixAt(0,new nt().makeTranslation(0,6,0)),b.setColorAt(0,ll.color);x(),l.count=c.count=0,i.visible=!1}return i.visible=!1,{prime:M,m:p,advance:m,reset:_,group:i,counts:[o.length,a.length]}}var{min:Ef,max:cl,sin:ii,cos:qi,atan2:A0,abs:TS}=Math,{smoothstep:_s,clamp:si,lerp:Ou}=At,qt=s=>document.getElementById(s),Js=qt("ui"),Nr=document.querySelector("canvas"),fi=new B;function Qt(s,e){let t=qt(s);t.textContent!==e&&(t.textContent=e)}var wS=s=>String(s).padStart(2,"0");function E0({scene:s,camera:e,ship:t,fx:n,quality:i,air:r}){let{m:o,reset:a,advance:l,group:c,counts:u,prime:h}=w0(s,t,n,Z),f=!new URLSearchParams(location.search).has("sea"),d=f?r.s:o,p=!1,_=0,g=!1;function m(ne){f=ne,d=f?r.s:o,Js.classList.toggle("air",f),Js.classList.toggle("sea",!f),qt("seaBtn").classList.toggle("active",!f),qt("skyBtn").classList.toggle("active",f),Qt("sortieTitle",f?"02\u3000/\u3000\u4E91\u6D77\u730E\u6740":"01\u3000/\u3000\u5CE1\u6E7E\u7A81\u56F4"),Qt("region",f?"\u4E91 \u6D77 \u730E \u6740":"\u971C \u6D77 \u5CE1 \u6E7E"),Qt("mobileHelp",f?"\u62D6\u52A8\u63A7\u5236\u65B9\u5411\u3000\xB7\u3000\u957F\u6309\u5F00\u706B\u3000\xB7\u3000\u6A2A\u6EDA\u89C4\u907F":"\u62D6\u52A8\u5C4F\u5E55\u98DE\u884C\u3000\xB7\u3000\u957F\u6309\u5F00\u706B\u6216\u52A0\u901F"),Qt("switch",f?"\u524D\u5F80\u5CE1\u6E7E":"\u524D\u5F80\u7A7A\u6218"),qt("tip").style.color="white",n.u.kick.value=0,n.u.shock.value.w=0,n.u.flow.value.set(0,0)}m(f);let v="menu",M=0,x="",b=-10,S=new Set,y=null,T={x:0,y:0},E=!1,C=!1,I={az:0,el:.2,r:20},F=0,O=0,A=e.position,V=new B,z=new B,U=new B,J=new B;function Z(ne,ce){b=M,Qt("notify",ne),qt("notify").style.color=ce}function Q(){S.clear(),_=0,g=p=!1,C=E=!1,y=null,T.x=T.y=0}function D(ne){v=ne,Js.dataset.mode=["pause","report"].includes(ne)?"panel":ne,Js.classList.remove("hide","transit"),Q()}function X(ne=!1){D("game"),f?r.begin(ne,Z):a(ne,6),d.usedAuto=ne,xt.start(f),O=F=0,b=-10}function q(){d.active=!1,c.visible=!1,r.close(),D("menu"),xt.stop(),m(f)}function k(ne){D(ne?"report":"pause");let ce=j();Qt("caption",ne?d.success?"FLIGHT   /   COMPLETE":"SIGNAL   /   LOST":"FLIGHT   /   HOLD"),Qt("heading",ne?d.success?"\u8DC3\u8FC1\u5B8C\u6210":"\u6218\u673A\u5931\u8054":"\u98DE\u884C\u6682\u505C");let N=ne?`${d.auto?"\u81EA\u52A8\u5DE1\u822A":d.usedAuto?"\u8F85\u52A9\u98DE\u884C":"\u624B\u52A8\u98DE\u884C"}\u3000 /\u3000 ${String(d.score).padStart(6,"0")} \u5206
\u4FE1\u6807\u3000${d.hits} / ${u[0]}\u3000\u3000 \u51FB\u7834\u3000${d.kills} / ${u[1]}
\u822A\u7A0B\u3000${(Ef(d.d,Zn)/1e3).toFixed(2)} km\u3000\u3000\u7528\u65F6\u3000${d.elapsed.toFixed(1)} s${!d.usedAuto&&ce?`
\u6700\u4F73\u6210\u7EE9\u3000`+ce:""}`:`\u7A7F\u8FC7\u9752\u8272\u4FE1\u6807\u6062\u590D\u62A4\u76FE\uFF0C\u8FDE\u7EED\u7A7F\u73AF\u83B7\u5F97\u52A0\u5206\u3002
\u654C\u673A\u9760\u8FD1\u540E\uFF0C\u6309\u4F4F\u7A7A\u683C\u81EA\u52A8\u9501\u5B9A\u5F00\u706B\u3002
W / S \u5347\u964D\u3000 A / D \u8F6C\u5411\u3000 Shift \u52A0\u901F
C \u5207\u6362\u5DE1\u822A\u3000 V \u5207\u6362\u89C6\u89D2\u3000 P \u6444\u5F71\u3000 R \u91CD\u98DE`;f&&(Qt("heading",ne?d.success?"\u8981\u585E\u9668\u843D":"\u6218\u673A\u5931\u8054":"\u7A7A\u6218\u6682\u505C"),N=ne?`${d.auto?"\u81EA\u52A8\u5DE1\u822A":d.usedAuto?"\u8F85\u52A9\u98DE\u884C":"\u624B\u52A8\u98DE\u884C"}\u3000 /\u3000 ${String(d.score).padStart(6,"0")} \u5206
\u51FB\u843D\u3000${d.kills} / 7\u3000\u3000 \u53D1\u751F\u5668\u3000${d.hits} / 3
\u50DA\u673A\u534F\u540C\u51FB\u843D\u3000${d.supportKills} \u67B6
\u89C4\u907F\u5BFC\u5F39\u3000${d.dodges}\u3000\u3000 \u6700\u9AD8\u8FDE\u51FB\u3000${d.streak}
\u822A\u7A0B\u3000${(d.d/1e3).toFixed(2)} km\u3000\u3000\u7528\u65F6\u3000${d.elapsed.toFixed(1)} s${!d.usedAuto&&ce?`
\u6700\u4F73\u6210\u7EE9\u3000`+ce:""}`:`\u51FB\u843D\u4E24\u6CE2\u622A\u51FB\u673A\uFF0C\u6467\u6BC1\u4E09\u5904\u62A4\u76FE\u53D1\u751F\u5668\uFF0C\u518D\u51FB\u6BC1\u8981\u585E\u6838\u5FC3\u3002
W / S \u4FEF\u4EF0\u3000 A / D \u8F6C\u5411\u3000 Shift \u52A0\u529B\u3000 B \u51CF\u901F\u6025\u8F6C
\u6309\u4F4F T \u8FFD\u8E2A\u3000 Tab \u5207\u76EE\u6807\u3000 \u7A7A\u683C\u673A\u70AE\u3000 E \u516B\u5F39\u9F50\u5C04
G \u547C\u53EB\u50DA\u673A\u3000 N \u5F00\u5173\u914D\u4E50
Z / X \u6A2A\u6EDA\u7529\u8131\u3000 C \u5DE1\u822A\u3000 V \u89C6\u89D2\u3000 P \u6444\u5F71\u3000 R \u91CD\u98DE`),Qt("recap",N),Qt("ok",ne?"\u91CD\u65B0\u98DE\u884C":"\u7EE7\u7EED\u98DE\u884C")}function j(){try{let ne=f?"meridian-sky-personal-best":"meridian-h07-personal-best",ce=Number(localStorage.getItem(ne)||0);return d.done&&!d.usedAuto&&d.score>ce?(localStorage.setItem(ne,String(d.score)),d.score):ce}catch{return 0}}function oe(){v==="game"&&!d.done?(k(!1),xt.pause(!0)):v==="pause"&&(D("game"),xt.pause(!1))}function pe(){if(v==="photo"){D(x),v==="game"&&xt.pause(!1);return}!["game","menu"].includes(v)||d.done&&v==="game"||(x=v,D("photo"),x==="game"&&xt.pause(!0),fi.copy(A).sub(t.position),I.az=A0(fi.x,fi.z),I.el=Math.asin(fi.y/fi.length()),I.r=fi.length())}function de(){if(!(!f||v!=="game"||d.done||d.detonating)){if(d.supportReadyAt>d.time){Z("\u50DA\u673A\u91CD\u6574\u3000"+Math.ceil(d.supportReadyAt-d.time)+" s","#b6d4ea");return}d.supportRequest=!0}}function fe(){d.done||d.detonating||(d.auto=!d.auto,d.usedAuto||=d.auto,Z(d.auto?"\u81EA\u52A8\u5DE1\u822A":"\u5207\u6362\u81F3\u624B\u52A8","#d4ffff"))}function at(){v==="menu"?X():v==="pause"?oe():v==="report"&&X(d.auto)}function Be(){let ne=xt.music();qt("music").setAttribute("aria-pressed",String(!ne)),qt("music").title=ne?"\u6062\u590D\u914D\u4E50 (N)":"\u4EC5\u542C\u98DE\u884C\u4E0E\u6218\u6597\u97F3\u6548 (N)",Z(ne?"\u914D\u4E50\u5173\u95ED\u3000\u4EC5\u542C\u97F3\u6548":"\u914D\u4E50\u5F00\u542F","#c9faff")}function We(){let ne=xt.toggle();qt("wave").setAttribute("d",ne?"M15 9l6 6m0-6l-6 6":"M15 9q3 3 0 6m3-9q6 6 0 12"),qt("sound").title=ne?"\u6062\u590D\u58F0\u97F3 (M)":"\u9759\u97F3 (M)"}function Oe(){(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>{})}function K(ne,ce){qt(ne).onclick=N=>{N.currentTarget.blur(),ce()}}K("seaBtn",()=>m(!1)),K("skyBtn",()=>m(!0)),K("switch",()=>{xt.pause(!1),q(),m(!f)}),K("start",()=>X()),K("cruise",()=>X(!0)),K("home",()=>{xt.pause(!1),q()}),K("ok",at),K("music",Be),K("sound",We),K("fullscreen",Oe),K("pause",oe),K("quality",i);function me(ne,ce){let N=qt(ne);N.onpointerdown=Y=>{N.setPointerCapture(Y.pointerId),ce(!0)},N.onpointerup=N.onlostpointercapture=()=>ce(!1)}me("assistWing",ne=>{ne&&de()}),me("rocket",ne=>p=ne),me("evade",ne=>{ne&&(_=1)}),me("fire",ne=>E=ne),me("turbo",ne=>C=ne),window.addEventListener("keydown",ne=>{let ce=ne.code;["Space","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Enter"].includes(ce)&&ne.preventDefault(),!(ne.repeat||ne.ctrlKey||ne.altKey||ne.metaKey)&&(S.add(ce),v==="menu"&&["Digit1","Digit2"].includes(ce)&&m(ce==="Digit2"),f&&v==="game"&&(ce==="KeyG"&&de(),(ce==="KeyZ"||ce==="KeyX")&&(_=ce==="KeyZ"?-1:1),ce==="Tab"&&(g=!0,ne.preventDefault())),ce==="Enter"&&at(),ce==="KeyF"&&Oe(),ce==="KeyQ"&&i(),ce==="KeyM"&&We(),ce==="KeyN"&&Be(),ce==="KeyV"&&v==="game"&&(O=1-O),ce==="KeyH"&&["menu","game","photo"].includes(v)&&Js.classList.toggle("hide"),ce==="KeyP"&&pe(),ce==="Escape"&&(v==="photo"?pe():v==="report"?q():oe()),ce==="KeyR"&&["game","pause","report"].includes(v)&&X(d.auto),ce==="KeyC"&&(v==="game"?fe():v==="menu"&&X(!0)))}),window.addEventListener("keyup",ne=>S.delete(ne.code)),window.addEventListener("blur",Q),document.addEventListener("visibilitychange",()=>{document.hidden&&v==="game"&&oe()}),Nr.oncontextmenu=ne=>ne.preventDefault(),Nr.onpointerdown=ne=>{if(v==="game"&&f&&ne.button===2){p=!0;return}y||!["photo","game"].includes(v)||(d.auto&&v==="game"&&fe(),y={x:ne.clientX,y:ne.clientY,az:I.az,el:I.el,id:ne.pointerId,fire:ne.pointerType==="mouse"},Nr.setPointerCapture(ne.pointerId))},Nr.onpointermove=ne=>{if(ne.pointerId!==y?.id)return;let ce=ne.clientX-y.x,N=ne.clientY-y.y;v==="photo"?(I.az=y.az-ce*.007,I.el=si(y.el+N*.007,-.64,1.48)):(T.x=si(ce/72,-1,1),T.y=si(-N/72,-1,1))},Nr.onlostpointercapture=Nr.onpointerup=ne=>{ne.pointerId===y?.id&&(y=null,T.x=T.y=0)},Nr.onwheel=ne=>{v==="photo"&&(I.r=si(I.r*Math.exp(ne.deltaY*84e-5),10.4,93))};function xe(ne,ce){let N=qt(ne);return fi.copy(ce).project(e),N.style.left=si(fi.x,-.91,.91)*50+50+"%",N.style.top=50-si(fi.y,-.8,.68)*50+"%",N}function Ee(){Qt("speed",String(Math.round(d.speed*3.6)).padStart(3,"0")),Qt("score",String(d.score).padStart(6,"0")),Qt("km",((Zn-Ef(Zn,d.d))/1e3).toFixed(2)+" KM"),Qt("auto",d.auto?"\u81EA\u52A8\u5DE1\u822A  /  C \u63A5\u7BA1":""),Qt("shield","\u62A4\u76FE "+d.shield+"%"),qt("boostBar").style.width=d.energy*100+"%",qt("pct").style.width=Ef(d.d/Zn*100,100)+"%",qt("shieldBar").style.width=d.shield+"%",qt("shieldBar").style.background=d.shield<35?"#ff5824":"#9fffff",Qt("region",d.d<2470?"\u971C \u6D77 \u5CE1 \u6E7E":d.d<5250?"\u5929 \u8F68 \u957F \u6865":"\u65E5 \u5195 \u4E4B \u95E8"),Qt("phase",d.d<7050?"\u4FE1\u6807\u3000"+wS(d.hits)+" / 12":"\u51C6\u5907\u8DC3\u8FC1");let ne=d.next,ce=d.enemy,N=ne?ne.d-d.d:0;if(qt("aim").hidden=!ne||N<12,qt("enemy").hidden=!ce||ce.dead,ne&&N>=12){let G=Math.hypot(d.x-ne.x,d.y-ne.y)<16,P=xe("aim",ne.o.position);P.lastElementChild.style.background=G?"#91fffa":"transparent",P.style.opacity=N>525?.61:1;let Me=ne.x-d.x,ye=ne.y-d.y,we=G?"":(Math.abs(Me)>10?Me>0?"\u2192 ":"\u2190 ":"")+(Math.abs(ye)>9?ye>0?"\u2191 ":"\u2193 ":"");Qt("meters",(d.auto?"":we)+Math.round(N)+" m"),qt("meters").style.bottom=si(innerHeight*14/(N+18)+13,25,innerHeight*.23)+"px",ce&&!ce.dead&&TS(ce.d-ne.d)<150&&N>140?qt("meters").hidden=!0:qt("meters").hidden=!1}if(ce&&!ce.dead){let G=xe("enemy",ce.o.position),P=si(17*innerHeight/(ce.d-d.d+24),42,180);G.style.width=P+"px",G.style.height=P*.67+"px",Qt("threat",ce.locked&&!ce.attacked?"\u5BFC\u5F39\u9501\u5B9A":"\u62E6\u622A\u673A")}qt("notify").style.opacity=si((b+1.42-M)*3,0,1);let Y=d.elapsed<5.6?"\u7A7F\u8FC7\u9752\u8272\u4FE1\u6807\uFF0C\u56DE\u590D\u62A4\u76FE\u4E0E\u80FD\u91CF":d.elapsed<10?"\u6309\u4F4F\u7A7A\u683C\u5F00\u706B\uFF0C\u6216\u6A2A\u79FB\u8EB2\u907F\u9501\u5B9A":d.jumping?"\u6B63\u5728\u8FDB\u5165\u8DC3\u8FC1\u901A\u9053":"";Qt("tip",d.auto?"":Y),qt("tip").hidden=!Y||d.auto}function Se(ne){let ce=f&&(v==="game"||v==="pause"||v==="photo"&&x==="game");if(f&&!ce&&v!=="photo")return M+=ne,v==="report"&&Qt("region",d.success?"\u7A7A \u57DF \u8083 \u6E05":"\u4E91 \u6D77 \u730E \u6740"),r.intro(M,v==="report"&&d.success);if(ce&&v==="pause")return r.render(O,!1,I);if(v==="pause")return{time:M,inSea:!0,flying:O?0:_s(d.elapsed,0,1.74),hold:!0};let N=v==="photo",Y=v==="game";if(!N){if(M+=ne,Y&&!d.done){let w=(Te,Ce)=>S.has(Te)||S.has(Ce),$=si(Number(w("KeyD","ArrowRight"))-Number(w("KeyA","ArrowLeft"))+T.x,-1,1),_e=si(Number(w("KeyW","ArrowUp"))-Number(w("KeyS","ArrowDown"))+T.y,-1,1),se={ax:$,ay:_e,boost:w("ShiftLeft","ShiftRight")||C,shoot:S.has("Space")||E||y?.fire};if(d.auto&&($||_e||se.boost||se.shoot||f&&(g||_||S.has("KeyB")||S.has("KeyE")||p||S.has("KeyT")))&&fe(),f)r.play(ne,{...se,roll:_,rocket:S.has("KeyE")||p,assist:S.has("KeyT")||E,brake:S.has("KeyB"),cycle:g}),_=0,g=!1;else{let Te=cl(1,Math.ceil(ne*90));for(let Ce=0;Ce<Te&&!d.done;Ce++)l(ne/Te,se,M-ne+ne*(Ce+1)/Te);xt.update(d.speed,d.boost,d.dx/38)}}else if(Y&&(F+=ne,F>(f?.91:d.success?6.92:.78)))return c.visible=!1,f&&r.close(),k(!0),xt.stop(),Se(0)}if(ce)return qt("notify").style.opacity=si((b+1.7-M)*3,0,1),Js.classList.toggle("transit",!!d.detonating),r.render(O,N,I);if(f&&N){let w=r.intro(M);return A.set(I.r*ii(I.az)*qi(I.el),I.r*ii(I.el),I.r*qi(I.az)*qi(I.el)).add(t.position),e.lookAt(t.position),e.updateMatrixWorld(),w}if((v==="report"||Y)&&d.done&&d.success)return Js.classList.toggle("transit",Y),v==="report"&&(F+=ne,Qt("region","\u8FDC \u661F \u8F68 \u9053")),{time:M,riftTime:F};let G=Y||N&&x==="game",P=G?_s(d.elapsed,0,1.74):0,Me=G?d.boost:0,ye=_s(1.61-e.aspect,.03,.96),we=G?_s(d.d,Zn-244,Zn):0,he=0,Xe=0;G||t.position.set(0,6+.235*ii(M*1.09),0),G&&(Xe=A0(kt(d.d+78)-kt(d.d-33),111),he=-(d.dx*.011+Xe*.4));let Ne=ii(M*.34);t.rotation.order="YXZ",t.rotation.set(Ou(.061,.02+(G?d.dy*.006:0),P),Ou(.461+.109*Ne,G?-Xe-d.dx*.005:0,P),Ou(-.193+.062*qi(M*.47),he,P)),t.visible=N||!(O&&G);let Ue=t.position;if(N)A.set(I.r*ii(I.az)*qi(I.el),I.r*ii(I.el),I.r*qi(I.az)*qi(I.el)).add(Ue),A.y=cl(1.55,A.y),e.fov=50,e.lookAt(Ue);else{if(z.set(-6.14+5.42*ye+.81*ii(.25*M),5.87-4.07*ye+.38*ii(M*.45),20.4+18*ye+.72*ii(M*.24)).add(Ue),V.copy(z).add(fi.set(.02+.019*ii(M*.21),-.028+.037*ye,-1)),e.fov=52+5*ye,A.copy(z),G){let w=d.shake*.49+Me*.117,$=O?1:20.3+Me*3.4+9*ye,_e=O?2.6:6.42;if(J.set(Ue.x-ii(Xe)*$-d.dx*.068+w*ii(M*112),Ue.y+_e-d.dy*.032+w*qi(M*97),Ue.z+qi(Xe)*$),U.copy(J).add(fi.set(Math.tan(Xe)+d.dx*.00124,O?d.dy*.004:-.052+d.dy*.002,-1)),A.lerp(J,P),V.lerp(U,P),e.fov=Ou(e.fov,(O?86:64)+Me*17+(d.kick||0)*7+we*26+7*ye,P),d.auto&&!O&&ye<.23){let se=(Le,Ae)=>{let Ie=(d.d-Le)/Ae;return _s(Ie,0,.32)*(1-_s(Ie,.66,1))},Te=se(1110,514),Ce=se(2650,604),ae=se(3550,475),le=se(5390,589),Pe=se(7080,529),H=1.42*Te-.72*Ce-.37*ae-.94*le+.69*Pe,ue=Math.max(Te,Ce,ae,le,Pe),re=Ce*7.1+le*9.1-ae*7.85-Pe*2.9;if(H||re){let Le=V.clone().sub(A),Ae=$-4*Te+6*le+6*ae+2*Pe;A.lerp(z.set(Ue.x+ii(H-Xe)*Ae,Ue.y+_e+re,Ue.z+qi(H-Xe)*Ae),_s(ue,0,.41));let Ie=fi.copy(Ue).sub(A).normalize(),Ke=U.copy(A).add(Ie);Ke.y+=.169-.096*Te-.154*ae,V.copy(A).add(Le).lerp(Ke,_s(ue,0,.41)),e.fov-=Te*10+le*9}}}e.lookAt(V),e.rotateZ(he*P*(O?.55:.132))}e.updateProjectionMatrix(),e.updateMatrixWorld();let L=G?P*(1-_s(d.d,Zn-190,Zn)):0;return Qe.velocity.value=cl((.425+Me*1.04+(d.kick||0)*.68)*L,we*1.69),n.u.kick.value=(Me+(d.kick||0)*.73)*L,n.u.flow.value.set(G?.06*he:0,.01),n.u.shock.value.set(0,0,0,0),n.u.flash.value=G?si(d.flash+we**16+(d.done&&!d.success?F*.37:0),0,1):v==="report"?cl(0,1-(F-.78)*4):0,v==="report"&&(F+=ne),n.u.hit.value=G?d.hurt:0,t.burn(M,cl(.034,Me,we)),Y&&Ee(),{time:M,inSea:G,flying:G&&!O?P:0,hold:N,cone:G&&!N?Me*(.17+.56*(1-Me))+(d.kick||0)*.66:0}}return Js.hidden=!1,{prime:h,get m(){return d},step:Se,mode:()=>v,begin:X,photo:pe,menu:q}}var{PI:R0,cos:AS}=Math,{smoothstep:C0,clamp:ES}=At,Rf=(...s)=>new B(...s);function I0(s,e,t,n){let i=new ot;i.visible=!1,s.add(i);let r=[],o=[],a=[],l=[],c=(_,g,m,v,M,x,b=0)=>new Mt(v,M,x).rotateZ(b).translate(_,g,m);for(let _=0;_<97;_++)for(let g of[-1,1]){let m=109+_*78.5,v=kt(m)+g*(_%3?73:76),M=_%6===2?17.1:3.2+ve()*1.72,x=g*M*.19;if(r.push(c(v,.41,-m,3.5,1,9),c(v+x*.5,M*.5,-m,1.94,M,4,-g*.19)),l.push(c(v-g*.53+x*.5,M*.51,-m+1.81,.8,M*.95,1,-g*.19)),a.push(c(v+x,M-.41,-m,2.15,.67,4.56,-g*.19)),o.push(c(v-g*1.02+x*.5,M*.52,-m+2.19,.29,M*.67,.47,-g*.19)),_%6===2)for(let b=0;b<3;b++){let S=-m+2.114;a.push(c(v+g*(1.92+b*2.52),M-4.52,S,2.68,.46,.6,g*.68),c(v+g*(1.92+b*2.52),M-6.21,S,2.68,.46,.6,-g*.68))}}for(let[_,g]of[[r,new Wt({color:2371905,metalness:.7,roughness:.35})],[l,new Wt({color:11977417,metalness:.61,roughness:.28})],[a,new wt({color:new ge(4.3,.72,.033)})],[o,new wt({color:new ge(.071,1.89,3.11)})]])i.add(new ze(wi(_),g));let u=[];for(let _=0;_<2;_++){let g=t.clone();g.scale.setScalar(.64),i.add(g);let m=[];for(let v of[-1,1])St(g,v*3.21,0,6,7,5,16731943,3.3),m.push({trail:zs(i,.55,223,16731411,1.76),local:Rf(v*3.21,0,6.16)});u.push({o:g,tails:m})}let h=Rf(),f=Rf(),d=[];for(let _=0;_<18;_++){let g=220+404*_+ve()*181,m=kt(g)+(_%2?1:-1)*(27+ve()*37),v=new ot;v.position.set(m,0,-g);let M={value:0},x=new Ge({uniforms:{...Qe,life:M},transparent:!0,depthWrite:!1,side:tt,vertexShader:`uniform float life;varying vec2 st;
      void main(){
        st=uv;
        vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.);
        p.x+=position.x*(11.+22.*life);
        p.y+=uv.y*(8.+29.*sin(life*2.42));
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:`${bt}
      uniform float life;varying vec2 st;
      void main(){
        vec2 p=vec2(2.*st.x-1.,st.y);
        float n=fbm(p*vec2(6.,3.)-vec2(0.,life*4.18));
        float r=length(p);
        float a=smoothstep(.3,.58,n+.29-r*.36);
        a*=1.-smoothstep(.65,.96,r);
        float center=smoothstep(.16,.67,n)*exp(-abs(p.x)*6.);
        vec3 c=mix(vec3(.247,.463,.567),vec3(1.56,1.71,1.79),n);
        c+=vec3(4.6,.944,.078)*exp(-life*6.)*(center+exp(-r*6.1));
        gl_FragColor=vec4(c,a*(1.-smoothstep(.28,.98,life)));
      }`}),b=new ze(new Ht,x);b.frustumCulled=!1,v.add(b);let S=new ze(new Di(.94,1,48).rotateX(-R0*.5),new wt({color:11724541,transparent:!0,depthWrite:!1,side:tt,blending:dt}));S.position.y=.132,v.add(S);let y=new ze(new In(.21,.133,96,6).translate(0,48,0),new wt({color:new ge(6,.31,.061)}));y.rotation.z=_%2?-.44:.44,v.add(y),i.add(v),d.push({d:g,item:v,life:M,ring:S,shot:y})}let p=0;return(_,g,m,v)=>{if(i.visible=m,!m){p=0;return}let M=_.d;for(let x=0;x<u.length;x++){let{o:b,tails:S}=u[x],y=M<1800?24:M<4080?2800:M<6100?4710:6240,T=M-y-x*57;if(b.visible=T>0&&T<563,!b.visible){for(let z of S)z.trail.clear();continue}let E=T/563,C=(x?1:-1)*(y>3e3?-1:1),I=C0(T,0,110),F=T*.57-50,O=C0(T,135,520),A=23-7*I+O*154;b.position.copy(e.position).add(f.set(C*A+F*.0019*(kt(M+120)-kt(M-120)),4+6*x+O*99,-F));let V=-Math.atan2(kt(M+67)-kt(M-68),135)-O*.52*C;b.rotation.set(.05+.34*O,V,.52*C*AS(E*R0),"YXZ"),b.updateMatrixWorld(),p<y+81+x*57&&T>=81&&!v&&xt.cue("pass",C*.74);for(let z of S)z.trail.tick(h.copy(z.local).applyMatrix4(b.matrixWorld),g)}for(let{d:x,item:b,life:S,shot:y,ring:T}of d){let E=M-x;b.visible=E>-213&&E<37,b.visible&&(y.visible=E<-120,y.position.y=(-120-E)*3.4,S.value=ES((E+120)/158,0,1),b.children[0].visible=E>-120,T.scale.setScalar(14*S.value+.31),T.material.opacity=E<-120?0:1-S.value,!v&&E>=-120&&p<x-120&&xt.cue("splash"))}p=M}}var{smoothstep:No,lerp:UA}=At,{sin:$s,cos:Uo,pow:FA}=Math;function P0(s,e,t,n){let i=new yi;i.environment=s.environment;let r=new Mi(9297151,3.6),o=new Mi(16746564,3.9);r.position.set(-7,4,3),o.position.set(3,1,-1),i.add(r,o,new mr(12966399,3752803,.64));let a={value:0},l=new ze(new Mt(1,1,1),new Ge({uniforms:{...Qe,warp:a},side:an,depthWrite:!1,vertexShader:`varying vec3 v;
   void main(){v=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;}`,fragmentShader:`
   varying vec3 v;uniform float warp;
   ${bt}
   float hash(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
   vec3 tunnel(vec2 p,float t){
     float r=length(p)+.0002;
     float a=atan(p.y,p.x);
     vec2 u=p/r;
     float z=.54/(r+.06)+3.72*t;
     float b=sin(z*.21+a*2.)*.08;
     mat2 M=mat2(cos(b),-sin(b),sin(b),cos(b));
     u=M*u;
     vec2 v1=u*4.3+vec2(z*.41,-z*.15);
     float g=fbm(v1*.76);
     float q=fbm(v1*2.4+g*2.3);
     float e=fbm(vec2(u.x+u.y*.81,z*.04)*39.+g*2.);
     float w=q*.61+g*.49+e*.26;
     vec3 c=mix(vec3(.003,.009,.027),vec3(.033,.052,.186),w);
     vec3 streak=mix(vec3(.0,.568,1.47),vec3(1.,.123,.055),smoothstep(-.35,.64,u.x+u.y*.3));
     float pulse=abs(fract(.212*z)-.5);
     float shell=pow(sat(1.-pulse*2.),32.)*.49;
     c+=streak*(pow(w,6.)*.82+shell*.795+(.009/(.03+r)));
     float d=length(p);
     for(int i=0;i<4;i++){
       float f=float(i);
       vec2 x=vec2((a/6.283185+.5)*(103.+43.*f),.226*z+f*2.43);
       vec2 l=fract(x)-.5;
       float H=hash(floor(x));
       float prog=abs(l.y);
       c+=vec3(.35,.798,1.26)*pow(H,9.)*exp(-abs(l.x)*19.)*exp(-prog*4.)*2.9;
     }
     c+=vec3(.27,.63,1.)*(.023/(.005+r*r)+.46*exp(-abs(p.y)*95.));
     c+=vec3(.23,.48,.94)*exp(-abs(r-.121)*85.);
     return c;
   }
   vec3 orbit(vec3 d){
     vec2 p=vec2(atan(d.x,-d.z),asin(d.y));
     vec2 w=vec2(p.x*.96,p.y-p.x*.41-.13);
     float cloud=fbm(w*vec2(3.,6.));
     float deep=fbm(w*13.+cloud*3.);
     float m=exp(-abs(w.y-cloud*.31+.13)*4.);
     vec3 c=vec3(.008,.011,.036)+mix(vec3(.025,.186,.48),vec3(.39,.134,.22),cloud)*m*pow(cloud+deep*.47,3.);
     for(int i=0;i<3;i++){
       vec2 a=p*(157.+110.*float(i));
       float b=hash(floor(a));
       c+=vec3(.69,.85,1.)*pow(b,72.)*exp(-length(fract(a)-.5)*14.)*(7.-2.*float(i));
     }
     vec3 center=normalize(vec3(-.16,-1.31,-1.));
     float b=dot(center,d),D=.765*.765-1.+b*b;
     vec3 L=normalize(vec3(.469,.029,-1.));
     float s=length(d-L);
     if(b>0.){
       if(D>0.){
         vec3 n=normalize(d*(b-sqrt(D))-center);
         float rim=pow(1.-sat(dot(-d,n)),3.);
         vec2 u=n.xz*12.+vec2(clockT*.025,.55);
         float mass=fbm(u);
         float w=fbm(u*2.3+mass*4.);
         float f=fbm(u*9.+2.1*w);
         float l=sat(dot(n,L));
         c=mix(vec3(.001,.026,.079),vec3(.063,.27,.47),mass*mass);
         c+=vec3(.338,.496,.58)*smoothstep(.48,.71,w+f*.13);
         c*=.19+.81*l;
         float city=pow(texture2D(grain,u*.71).r,8.)*smoothstep(.51,.71,f)*smoothstep(.47,.66,w);
         c+=vec3(1.14,.519,.12)*city*(1.-l);
         c+=vec3(.1,.466,1.24)*rim*(.72+l);
       }
       c+=vec3(.136,.57,1.25)*exp(-abs(D)*89.);
     }
     c+=vec3(1.,.49,.19)*(.039/(s+.007)+.084*exp(-abs(p.y-.03)*131.)+6.*exp(-s*102.));
     return c;
   }
   void main(){
     vec3 d=normalize(v);
     vec3 c;
     if(warp<5.)c=tunnel(d.xy/max(.01,-d.z),warp);
     else c=orbit(d);
     gl_FragColor=vec4(c,1.);
   }`}));l.frustumCulled=!1,l.renderOrder=-100,i.add(l);let c=new Nt(new Mt,new wt,470),u=new ct;for(let d=0;d<c.count;d++){let p=ve()*6.28,_=15+ve()*70,g=.017+.064*ve();u.position.set(Uo(p)*_,$s(p)*_,-ve()*436),u.scale.set(g,g,ve()*53+5),u.rotation.z=p,u.updateMatrix(),c.setMatrixAt(d,u.matrix),c.setColorAt(d,ve()<.25?new ge(4.1,1.51,.28):new ge(.346,1.33,3.52))}c.material.onBeforeCompile=d=>{d.uniforms.warp=a,d.vertexShader=`uniform float warp;
`+d.vertexShader.replace("#include <project_vertex>",`
      vec4 p=instanceMatrix*vec4(transformed,1.);
      p.z=mod(instanceMatrix[3].z+warp*251.,436.)-372.+p.z-instanceMatrix[3].z;
      gl_Position=projectionMatrix*modelViewMatrix*p;`)},c.frustumCulled=!1,i.add(c);function h(){let d=new ei(1,2),p=d.attributes.position;for(let _=0;_<p.count;_++){let g=p.getX(_),m=p.getY(_),v=p.getZ(_),M=1+.19*$s(g*9+m)*Uo(m*4+v*5)+.14*$s(v*8+g*6);p.setXYZ(_,M*g,M*m,M*v)}return d.computeVertexNormals(),d}let f=new Nt(h(),new Wt({color:5525074,roughness:.85}),260);for(let d=0;d<f.count;d++){let p=134+ve()*485,_=ve()**4*8+.45;u.position.set((ve()-.5)*p*2,ve()*p*.23+p*.24,p*-1),u.position.y+=u.position.x*.16,u.rotation.set(ve()*4,ve()*3,ve()*6),u.scale.set(_*1.48,_,_*.86),u.updateMatrix(),f.setMatrixAt(d,u.matrix)}return i.add(f),function(p){i.add(e),e.visible=!0,a.value=p;let _=No(p,3.67,5),g=p>=5;if(c.visible=!g,f.visible=g,f.position.x=-(p-5)*.96,g){let m=No(p,5,7.3);t.position.set(0,0,0),t.rotation.set(0,0,0),t.fov=54,e.position.set(4.6+1.53*m,-1.76+.21*$s(p*1.66),-27+11*m),t.aspect<1.3&&e.position.set(2,5,-24),e.rotation.set(.18+.037*$s(p),.82+.124*Uo(p*.52),-.41+.068*Uo(p)),e.burn(p,.063)}else t.position.set(0,0,0),t.rotation.set(0,0,.064*Uo(p*2.1)),t.fov=79+_*27,e.position.set(2.2*$s(p*1.67)*(1-_),-2.57+$s(p*2.13)*1.12,-16-181*_*_-Math.max(0,1.2-t.aspect)*14),e.rotation.set(.148,.19*Uo(p*1.64),-.47*$s(p*1.76)+Math.PI*2*No(p,1.2,2.64)),e.burn(p,1.19);t.updateProjectionMatrix(),t.updateMatrixWorld(),Qe.velocity.value=g?0:.44+_*1.54,n.u.flash.value=p<1?1-No(p,0,.53):g?1-No(p,5,5.74):No(p,4.56,5),n.u.hit.value=n.u.kick.value=n.u.shock.value.w=0,n.draw(i,t),s.add(e)}}var Bu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var L0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ge(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Fo=class s extends mu{constructor(e,t=1,n,i){super(),this.strength=t,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new be(e.x,e.y):new be(256,256),this.clearColor=new ge(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Gt(r,o,{type:zt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let h=new Gt(r,o,{type:zt,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);let f=new Gt(r,o,{type:zt,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=L0;this.highPassUniforms=Oa.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ge({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new be(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Oa.clone(Bu.uniforms),this.blendMaterial=new Ge({uniforms:this.copyUniforms,vertexShader:Bu.vertexShader,fragmentShader:Bu.fragmentShader,premultipliedAlpha:!0,blending:dt,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ge,this._oldClearAlpha=1,this._basic=new wt,this._fsQuad=new Bs(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new be(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let i=[],r=[];for(let o=1;o<e;o+=2){let a=t[o],l=o+1<e?t[o+1]:0,c=a+l;i.push((o*a+(o+1)*l)/c),r.push(c)}return new Ge({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new be(.5,.5)},direction:{value:new be(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:i},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Ge({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Fo.BlurDirectionX=new be(1,0);Fo.BlurDirectionY=new be(0,1);function D0(s){let e=new Gt(1,1,{type:zt,samples:0}),t=new Fo(new be(320,180),.128,.32,1.46),n={...Qe,inputTex:{value:e.texture},aspect:{value:1},kick:{value:0},flow:{value:new be},shock:{value:new Ct},flash:{value:0},hit:{value:0},flare:{value:new B}},i=new Bs(new Ge({uniforms:n,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
    varying vec2 v;uniform sampler2D inputTex,grain;uniform float aspect,clockT,flash,velocity,hit;uniform vec3 flare;uniform vec2 flow;uniform vec4 shock;uniform float kick;
    vec3 film(vec3 x){
      x=max(vec3(0.),x-.006);
      return clamp(x*(2.51*x+.03)/(x*(2.43*x+.59)+.14),0.,1.);
    }
    void main(){
      vec2 b=v-.5;float r=length(b);
      vec2 p=v-b*r*r*(.035+.044*kick);
      vec2 rad=(v-shock.xy)*vec2(aspect,1.);
      float dist=length(rad)-shock.z;
      float shockFront=shock.w*exp(-abs(dist)*51.);
      p-=rad*shockFront*.097;
      vec2 drift=b-flow;
      float width=length(drift);
      vec2 delta=b*r*(.0023+.004*velocity);
      vec3 c=vec3(texture2D(inputTex,p+delta).r,texture2D(inputTex,p).g,texture2D(inputTex,p-delta).b);
      if(velocity>.04){
        vec3 k=c;
        for(int i=1;i<10;i++)k+=texture2D(inputTex,p-drift*r*velocity*.016*float(i)).rgb;
        c=mix(c,k*.1,smoothstep(.224,.546,r));
        float a=atan(drift.y,drift.x);
        float streaks=0.;
        for(int j=0;j<3;j++){
          float scale=91.+float(j)*59.;
          float n=(a/6.283185+.5)*scale;
          vec3 g=texture2D(grain,vec2(floor(n)+.5,float(j)+.5)/512.).rgb;
          float f=abs(fract(n)-.5);
          float phase=fract(1.62*width+g.z-clockT*(1.79+g.y*1.04));
          streaks+=pow(g.x,5.)*exp(-f*(22.+g.z*38.))*exp(-abs(phase-.5)*13.);
        }
        c+=vec3(.47,.86,1.34)*streaks*(velocity*.87+kick)*smoothstep(.212,.451,r);
        c+=vec3(.032,.17,.26)*kick*smoothstep(.28,.68,r);
      }
      c+=vec3(.62,.83,1.)*shockFront*.37;
      vec2 s=(v-flare.xy)*vec2(aspect,1.);
      float l=length(s);
      float v1=exp(-abs(s.y)*275.)*exp(-abs(s.x)*3.);
      vec2 f=(flare.xy-.5)*vec2(aspect,1.);
      float gh=length(s+1.45*f);
      float z=length(s+2.1*f);
      c+=max(0.,flare.z)*(vec3(.97,.369,.105)*(v1*.38+.035*exp(-l*4.))+
        vec3(.092,.214,.332)*exp(-gh*24.)*.26+
        vec3(.26,.13,.073)*(.064*exp(-abs(z-.159)*195.)+.057*exp(-9.*z)));
      c*=1.02-1.19*dot(b,b);
      c+=hit*vec3(.84,.024,.0)*smoothstep(.15,.73,r);
      c=mix(c,vec3(4.8,6.4,8.),flash);
      c=film(c*.62);
      c=mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,1.14);
      c=pow(max(vec3(0.),c),vec3(.46));
      c+=vec3(.018,.036,.061)*(1.-c);
      c+=(texture2D(grain,gl_FragCoord.xy/512.+fract(clockT*4.)).x-.5)*.016;
      gl_FragColor=vec4(c,1.);
    }`}));function r(a,l,c){e.setSize(a,l),t.setSize(a*.68,l*.68),n.aspect.value=a/l}function o(a,l){s.setRenderTarget(e),s.render(a,l),t.render(s,null,e,0,!1);let c=n.flare.value.copy(a.userData.sunDirection||Va).multiplyScalar(1e3).add(l.position).project(l);c.set(c.x*.5+.5,c.y*.5+.5,c.z>1||!a.userData.sunGlare?0:1),s.setRenderTarget(null),i.render(s)}return{resize:r,draw:o,u:n}}var U0=document.querySelector("canvas"),F0=U0.getContext("webgl2",{preserveDrawingBuffer:!1,powerPreference:"high-performance"});if(!F0)throw document.getElementById("boot").innerHTML="<span>\u8BF7\u7528\u652F\u6301 WebGL 2 \u7684\u6D4F\u89C8\u5668\u6253\u5F00\uFF0C\u5E76\u5F00\u542F\u786C\u4EF6\u52A0\u901F</span>",new Error("WebGL 2 unavailable");U0.addEventListener("webglcontextlost",()=>{document.getElementById("boot").hidden=!1,document.getElementById("boot").textContent="\u56FE\u5F62\u8BBE\u5907\u8FDE\u63A5\u4E2D\u65AD\uFF0C\u8BF7\u5237\u65B0\u9875\u9762\u91CD\u65B0\u8F7D\u5165"});xt.prime();var pi=new ou({context:F0,preserveDrawingBuffer:!1,powerPreference:"high-performance",canvas:document.querySelector("canvas")}),pn=new yi,Hn=new en(52,1,.32,22500),RS=new URLSearchParams(location.search),js=!RS.has("low")&&!matchMedia("(pointer:coarse)").matches;rg(pi,pn,js?1536:768);og(pn);var CS=Mg(pn),O0=ag(pn),IS=pu(pn,pi),Ur=D0(pi),[Ei,PS]=await Promise.all([vg(pn),_g(pn)]),Fr=await m0({renderer:pi,camera:Hn,scene:pn,ship:Ei,gate:PS,fx:Ur}),LS=I0(pn,Ei,Fr.world.kite,Ur),ku=Cg(Ei),DS=gu(pn),NS=new B,If=P0(pn,Ei,Hn,Ur);bg(pn);var US=Sg(pn,Ei),Cf=!1;function Pf(){Cf=!1,document.getElementById("quality").textContent=js?"\u8D85\u6E05":"\u6D41\u7545";let s=Math.min(Math.max(js?1.44:1,devicePixelRatio),Math.sqrt((js?445e4:128e4)/innerWidth/innerHeight)),e=Math.round(innerWidth*s),t=Math.round(innerHeight*s);Hn.aspect=e/t,Hn.updateProjectionMatrix(),pi.setSize(e,t,!1),Ur.resize(e,t,js),O0.refl.setSize(Math.round(e*.71),Math.round(t*.71))}onresize=Pf;Pf();var ul=E0({scene:pn,camera:Hn,ship:Ei,fx:Ur,air:Fr,quality(){js=!js,Pf()}});function B0(s){if(ul.mode()==="pause"&&Cf)return;Cf=ul.mode()==="pause";let e=ul.step(s);if(!e)return;let{time:t,flying:n,hold:i}=e;if(Qe.clockT.value=t,e.riftTime!=null){ku(0),If(e.riftTime);return}if(ku(e.cone||0),e.air){Fr.world.draw(t,js,e.speed,e.boost,e.dir);return}Ei.parent!==pn&&pn.add(Ei),DS(NS.set(0,0,-1).applyQuaternion(Ei.quaternion),n*(.52+Ur.u.kick.value*.83)),CS(t),LS(ul.m,Hn,e.inSea,i),Qe.pilot.value.copy(Ei.position),IS(Ei.position),US(i?0:s,Hn,n),O0.draw(pi,Hn),Ur.draw(pn,Hn)}var z0=new Gt(128,72,{type:zt});pi.setRenderTarget(z0);await pi.compileAsync(pn,Hn);Hn.position.set(0,12,28);Hn.lookAt(0,8,-36);ul.prime(()=>pi.render(pn,Hn));var zu=[];Fr.world.scene.traverse(s=>{s.visible||(zu.push(()=>{s.visible=!1}),s.visible=!0),s.geometry?.isInstancedBufferGeometry&&s.geometry.instanceCount===0&&(zu.push(()=>{s.geometry.instanceCount=0}),s.geometry.instanceCount=1),s.isInstancedMesh&&s.count===0&&(zu.push(()=>{s.count=0}),s.count=1)});await pi.compileAsync(Fr.world.scene,Hn);pi.render(Fr.world.scene,Hn);for(let s of zu)s();pi.setRenderTarget(null);z0.dispose();var N0=performance.now();function k0(s){B0(Math.min(.05,(s-N0)/1e3)),N0=s,requestAnimationFrame(k0)}ku(.25);Fr.prime();ku(0);If(.9);If(5.7);B0(0);window.ready=!0;document.getElementById("boot").hidden=!0;requestAnimationFrame(k0);
