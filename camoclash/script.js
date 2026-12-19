(()=>{var Ou=0,wc=1,Bu=2;var Yr=1,ku=2,tr=3,Ki=0,ln=1,cn=2,hs=0,nr=1,Tc=2,Ec=3,Ac=4,zu=5;var us=100,Hu=101,Gu=102,Vu=103,Wu=104,Xu=200,qu=201,Yu=202,Zu=203,Cc=204,Rc=205,Ju=206,$u=207,Ku=208,ju=209,Qu=210,ed=211,td=212,nd=213,id=214,jo=0,Qo=1,ea=2,zs=3,ta=4,na=5,ia=6,sa=7,Ra=0,sd=1,rd=2,ai=0,Pc=1,Ic=2,Dc=3,Lc=4,Nc=5,Uc=6,Fc=7;var Oc=300,ds=301,ir=302,Pa=303,Ia=304,Hs=1e3,ni=1001,ra=1002,sn=1003,od=1004;var Zr=1005;var an=1006,Da=1007;var Ri=1008;var Tn=1009,Bc=1010,kc=1011,sr=1012,La=1013,Xn=1014,qn=1015,Yn=1016,Na=1017,Ua=1018,fs=1020,zc=35902,Hc=35899,Gc=1021,Vc=1022,Zn=1023,wi=1026,Pi=1027,Wc=1028,Fa=1029,ji=1030,Oa=1031;var Ba=1033,Jr=33776,$r=33777,Kr=33778,jr=33779,ka=35840,za=35841,Ha=35842,Ga=35843,Va=36196,Wa=37492,Xa=37496,qa=37488,Ya=37489,Qr=37490,Za=37491,Ja=37808,$a=37809,Ka=37810,ja=37811,Qa=37812,el=37813,tl=37814,nl=37815,il=37816,sl=37817,rl=37818,ol=37819,al=37820,ll=37821,cl=36492,hl=36494,ul=36495,dl=36283,fl=36284,eo=36285,pl=36286;var Tr=2300,oa=2301,$o=2302,gc=2303,xc=2400,_c=2401,yc=2402;var ad=3200;var ml=0,ld=1,Ii="",Cn="srgb",cs="srgb-linear",Er="linear",pt="srgb";var Ko=7680;var cd=519,hd=512,ud=513,dd=514,Xc=515,fd=516,pd=517,qc=518,Yc=519,Zc=35044;var Jc="300 es",Un=2e3,Gs=2001;function fp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function pp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ar(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function md(){let n=Ar("canvas");return n.style.display="block",n}var lu={},Vs=null;function Cr(...n){let e="THREE."+n.shift();Vs?Vs("log",e,...n):console.log(e,...n)}function gd(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ke(...n){n=gd(n);let e="THREE."+n.shift();if(Vs)Vs("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function ze(...n){n=gd(n);let e="THREE."+n.shift();if(Vs)Vs("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Mr(...n){let e=n.join(" ");e in lu||(lu[e]=!0,ke(...n))}function xd(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var _d={[jo]:jo,[ea]:ia,[ta]:ta,[zs]:na,[Qo]:Qo,[ia]:ea,[sa]:sa,[na]:zs},ii=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],cu=1234567,Sr=Math.PI/180,Ws=180/Math.PI;function Qi(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]+"-"+dn[e&255]+dn[e>>8&255]+"-"+dn[e>>16&15|64]+dn[e>>24&255]+"-"+dn[t&63|128]+dn[t>>8&255]+"-"+dn[t>>16&255]+dn[t>>24&255]+dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]).toLowerCase()}function st(n,e,t){return Math.max(e,Math.min(t,n))}function $c(n,e){return(n%e+e)%e}function mp(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function gp(n,e,t){return n!==e?(t-n)/(e-n):0}function wr(n,e,t){return(1-t)*n+t*e}function xp(n,e,t,i){return wr(n,e,1-Math.exp(-t*i))}function _p(n,e=1){return e-Math.abs($c(n,e*2)-e)}function yp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function vp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function bp(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Mp(n,e){return n+Math.random()*(e-n)}function Sp(n){return n*(.5-Math.random())}function wp(n){n!==void 0&&(cu=n);let e=cu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Tp(n){return n*Sr}function Ep(n){return n*Ws}function Ap(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Cp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Kc(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Rp(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),h=o((e+i)/2),d=r((e-i)/2),u=o((e-i)/2),f=r((i-e)/2),x=o((i-e)/2);switch(s){case"XYX":n.set(a*h,l*d,l*u,a*c);break;case"YZY":n.set(l*u,a*h,l*d,a*c);break;case"ZXZ":n.set(l*d,l*u,a*h,a*c);break;case"XZX":n.set(a*h,l*x,l*f,a*c);break;case"YXY":n.set(l*f,a*h,l*x,a*c);break;case"ZYZ":n.set(l*x,l*f,a*h,a*c);break;default:ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function gl(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function jc(n,e){if(e.constructor===Float32Array)return n;let t=gl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Qc(n,e){if(e.constructor===Float32Array)return n;let t=gl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var eh={DEG2RAD:Sr,RAD2DEG:Ws,generateUUID:Qi,clamp:st,euclideanModulo:$c,mapLinear:mp,inverseLerp:gp,lerp:wr,damp:xp,pingpong:_p,smoothstep:yp,smootherstep:vp,randInt:bp,randFloat:Mp,randFloatSpread:Sp,seededRandom:wp,degToRad:Tp,radToDeg:Ep,isPowerOfTwo:Ap,ceilPowerOfTwo:Cp,floorPowerOfTwo:Kc,setQuaternionFromProperEuler:Rp,normalize:Qc,denormalize:jc},rh=class rh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(st(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};rh.prototype.isVector2=!0;var He=rh,si=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=r[o+0],f=r[o+1],x=r[o+2],v=r[o+3];if(d!==v||l!==u||c!==f||h!==x){let m=l*u+c*f+h*x+d*v;m<0&&(u=-u,f=-f,x=-x,v=-v,m=-m);let p=1-a;if(m<.9995){let b=Math.acos(m),A=Math.sin(b);p=Math.sin(p*b)/A,a=Math.sin(a*b)/A,l=l*p+u*a,c=c*p+f*a,h=h*p+x*a,d=d*p+v*a}else{l=l*p+u*a,c=c*p+f*a,h=h*p+x*a,d=d*p+v*a;let b=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=b,c*=b,h*=b,d*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[o],u=r[o+1],f=r[o+2],x=r[o+3];return e[t]=a*x+h*d+l*f-c*u,e[t+1]=l*x+h*u+c*d-a*f,e[t+2]=c*x+h*f+a*u-l*d,e[t+3]=h*x-a*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),d=a(r/2),u=l(i/2),f=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*x,this._y=c*f*d-u*h*x,this._z=c*h*x+u*f*d,this._w=c*h*d-u*f*x;break;case"YXZ":this._x=u*h*d+c*f*x,this._y=c*f*d-u*h*x,this._z=c*h*x-u*f*d,this._w=c*h*d+u*f*x;break;case"ZXY":this._x=u*h*d-c*f*x,this._y=c*f*d+u*h*x,this._z=c*h*x+u*f*d,this._w=c*h*d-u*f*x;break;case"ZYX":this._x=u*h*d-c*f*x,this._y=c*f*d+u*h*x,this._z=c*h*x-u*f*d,this._w=c*h*d+u*f*x;break;case"YZX":this._x=u*h*d+c*f*x,this._y=c*f*d+u*h*x,this._z=c*h*x-u*f*d,this._w=c*h*d-u*f*x;break;case"XZY":this._x=u*h*d-c*f*x,this._y=c*f*d-u*h*x,this._z=c*h*x+u*f*d,this._w=c*h*d+u*f*x;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=i+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>d){let f=2*Math.sqrt(1+i-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-i-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},oh=class oh{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),d=2*(r*i-o*t);return this.x=t+l*c+o*d-a*h,this.y=i+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Jl.copy(this).projectOnVector(e),this.sub(Jl)}reflect(e){return this.sub(Jl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(st(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};oh.prototype.isVector3=!0;var H=oh,Jl=new H,hu=new si,ah=class ah{constructor(e,t,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],x=i[8],v=s[0],m=s[3],p=s[6],b=s[1],A=s[4],S=s[7],E=s[2],T=s[5],g=s[8];return r[0]=o*v+a*b+l*E,r[3]=o*m+a*A+l*T,r[6]=o*p+a*S+l*g,r[1]=c*v+h*b+d*E,r[4]=c*m+h*A+d*T,r[7]=c*p+h*S+d*g,r[2]=u*v+f*b+x*E,r[5]=u*m+f*A+x*T,r[8]=u*p+f*S+x*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,x=t*d+i*u+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return e[0]=d*v,e[1]=(s*c-h*i)*v,e[2]=(a*i-s*o)*v,e[3]=u*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=f*v,e[7]=(i*l-c*t)*v,e[8]=(o*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Mr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply($l.makeScale(e,t)),this}rotate(e){return Mr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply($l.makeRotation(-e)),this}translate(e,t){return Mr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply($l.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};ah.prototype.isMatrix3=!0;var Ge=ah,$l=new Ge,uu=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),du=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pp(){let n={enabled:!0,workingColorSpace:cs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===pt&&(s.r=Si(s.r),s.g=Si(s.g),s.b=Si(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pt&&(s.r=ks(s.r),s.g=ks(s.g),s.b=ks(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ii?Er:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[cs]:{primaries:e,whitePoint:i,transfer:Er,toXYZ:uu,fromXYZ:du,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Cn},outputColorSpaceConfig:{drawingBufferColorSpace:Cn}},[Cn]:{primaries:e,whitePoint:i,transfer:pt,toXYZ:uu,fromXYZ:du,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Cn}}}),n}var tt=Pp();function Si(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ks(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ms,aa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ms===void 0&&(Ms=Ar("canvas")),Ms.width=e.width,Ms.height=e.height;let s=Ms.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ms}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ar("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Si(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Si(t[i]/255)*255):t[i]=Si(t[i]);return{data:t,width:e.width,height:e.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ip=0,Xs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=Qi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Kl(s[o].image)):r.push(Kl(s[o]))}else r=Kl(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Kl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?aa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}var Dp=0,jl=new H,vn=class n extends ii{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ni,s=ni,r=an,o=Ri,a=Zn,l=Tn,c=n.DEFAULT_ANISOTROPY,h=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=Qi(),this.name="",this.source=new Xs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new He(0,0),this.repeat=new He(1,1),this.center=new He(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(jl).x}get height(){return this.source.getSize(jl).y}get depth(){return this.source.getSize(jl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Oc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Hs:e.x=e.x-Math.floor(e.x);break;case ni:e.x=e.x<0?0:1;break;case ra:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Hs:e.y=e.y-Math.floor(e.y);break;case ni:e.y=e.y<0?0:1;break;case ra:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=Oc;vn.DEFAULT_ANISOTROPY=1;var lh=class lh{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],x=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(x+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,S=(f+1)/2,E=(p+1)/2,T=(h+u)/4,g=(d+v)/4,M=(x+m)/4;return A>S&&A>E?A<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(A),s=T/i,r=g/i):S>E?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=T/s,r=M/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=g/r,s=M/r),this.set(i,s,r,t),this}let b=Math.sqrt((m-x)*(m-x)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(m-x)/b,this.y=(d-v)/b,this.z=(u-h)/b,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};lh.prototype.isVector4=!0;var Ct=lh,la=class extends ii{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ct(0,0,e,t),this.scissorTest=!1,this.viewport=new Ct(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new vn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:an,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Xs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},bn=class extends la{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Rr=class extends vn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ca=class extends vn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ca=class Ca{constructor(e,t,i,s,r,o,a,l,c,h,d,u,f,x,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,d,u,f,x,v,m)}set(e,t,i,s,r,o,a,l,c,h,d,u,f,x,v,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=x,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ca().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Ss.setFromMatrixColumn(e,0).length(),r=1/Ss.setFromMatrixColumn(e,1).length(),o=1/Ss.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=o*h,f=o*d,x=a*h,v=a*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+x*c,t[5]=u-v*c,t[9]=-a*l,t[2]=v-u*c,t[6]=x+f*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,x=c*h,v=c*d;t[0]=u+v*a,t[4]=x*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=f*a-x,t[6]=v+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,x=c*h,v=c*d;t[0]=u-v*a,t[4]=-o*d,t[8]=x+f*a,t[1]=f+x*a,t[5]=o*h,t[9]=v-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,f=o*d,x=a*h,v=a*d;t[0]=l*h,t[4]=x*c-f,t[8]=u*c+v,t[1]=l*d,t[5]=v*c+u,t[9]=f*c-x,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,f=o*c,x=a*l,v=a*c;t[0]=l*h,t[4]=v-u*d,t[8]=x*d+f,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*d+x,t[10]=u-v*d}else if(e.order==="XZY"){let u=o*l,f=o*c,x=a*l,v=a*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+v,t[5]=o*h,t[9]=f*d-x,t[2]=x*d-f,t[6]=a*h,t[10]=v*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Lp,e,Np)}lookAt(e,t,i){let s=this.elements;return En.subVectors(e,t),En.lengthSq()===0&&(En.z=1),En.normalize(),ki.crossVectors(i,En),ki.lengthSq()===0&&(Math.abs(i.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),ki.crossVectors(i,En)),ki.normalize(),Ao.crossVectors(En,ki),s[0]=ki.x,s[4]=Ao.x,s[8]=En.x,s[1]=ki.y,s[5]=Ao.y,s[9]=En.y,s[2]=ki.z,s[6]=Ao.z,s[10]=En.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],x=i[2],v=i[6],m=i[10],p=i[14],b=i[3],A=i[7],S=i[11],E=i[15],T=s[0],g=s[4],M=s[8],F=s[12],C=s[1],O=s[5],V=s[9],K=s[13],D=s[2],R=s[6],L=s[10],U=s[14],Z=s[3],G=s[7],q=s[11],Q=s[15];return r[0]=o*T+a*C+l*D+c*Z,r[4]=o*g+a*O+l*R+c*G,r[8]=o*M+a*V+l*L+c*q,r[12]=o*F+a*K+l*U+c*Q,r[1]=h*T+d*C+u*D+f*Z,r[5]=h*g+d*O+u*R+f*G,r[9]=h*M+d*V+u*L+f*q,r[13]=h*F+d*K+u*U+f*Q,r[2]=x*T+v*C+m*D+p*Z,r[6]=x*g+v*O+m*R+p*G,r[10]=x*M+v*V+m*L+p*q,r[14]=x*F+v*K+m*U+p*Q,r[3]=b*T+A*C+S*D+E*Z,r[7]=b*g+A*O+S*R+E*G,r[11]=b*M+A*V+S*L+E*q,r[15]=b*F+A*K+S*U+E*Q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],x=e[3],v=e[7],m=e[11],p=e[15],b=l*f-c*u,A=a*f-c*d,S=a*u-l*d,E=o*f-c*h,T=o*u-l*h,g=o*d-a*h;return t*(v*b-m*A+p*S)-i*(x*b-m*E+p*T)+s*(x*A-v*E+p*g)-r*(x*S-v*T+m*g)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],x=e[12],v=e[13],m=e[14],p=e[15],b=t*a-i*o,A=t*l-s*o,S=t*c-r*o,E=i*l-s*a,T=i*c-r*a,g=s*c-r*l,M=h*v-d*x,F=h*m-u*x,C=h*p-f*x,O=d*m-u*v,V=d*p-f*v,K=u*p-f*m,D=b*K-A*V+S*O+E*C-T*F+g*M;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/D;return e[0]=(a*K-l*V+c*O)*R,e[1]=(s*V-i*K-r*O)*R,e[2]=(v*g-m*T+p*E)*R,e[3]=(u*T-d*g-f*E)*R,e[4]=(l*C-o*K-c*F)*R,e[5]=(t*K-s*C+r*F)*R,e[6]=(m*S-x*g-p*A)*R,e[7]=(h*g-u*S+f*A)*R,e[8]=(o*V-a*C+c*M)*R,e[9]=(i*C-t*V-r*M)*R,e[10]=(x*T-v*S+p*b)*R,e[11]=(d*S-h*T-f*b)*R,e[12]=(a*F-o*O-l*M)*R,e[13]=(t*O-i*F+s*M)*R,e[14]=(v*A-x*E-m*b)*R,e[15]=(h*E-d*A+u*b)*R,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,x=r*d,v=o*h,m=o*d,p=a*d,b=l*c,A=l*h,S=l*d,E=i.x,T=i.y,g=i.z;return s[0]=(1-(v+p))*E,s[1]=(f+S)*E,s[2]=(x-A)*E,s[3]=0,s[4]=(f-S)*T,s[5]=(1-(u+p))*T,s[6]=(m+b)*T,s[7]=0,s[8]=(x+A)*g,s[9]=(m-b)*g,s[10]=(1-(u+v))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=Ss.set(s[0],s[1],s[2]).length(),a=Ss.set(s[4],s[5],s[6]).length(),l=Ss.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Bn.copy(this);let c=1/o,h=1/a,d=1/l;return Bn.elements[0]*=c,Bn.elements[1]*=c,Bn.elements[2]*=c,Bn.elements[4]*=h,Bn.elements[5]*=h,Bn.elements[6]*=h,Bn.elements[8]*=d,Bn.elements[9]*=d,Bn.elements[10]*=d,t.setFromRotationMatrix(Bn),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,s,r,o,a=Un,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(i-s),u=(t+e)/(t-e),f=(i+s)/(i-s),x,v;if(l)x=r/(o-r),v=o*r/(o-r);else if(a===Un)x=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Gs)x=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Un,l=!1){let c=this.elements,h=2/(t-e),d=2/(i-s),u=-(t+e)/(t-e),f=-(i+s)/(i-s),x,v;if(l)x=1/(o-r),v=o/(o-r);else if(a===Un)x=-2/(o-r),v=-(o+r)/(o-r);else if(a===Gs)x=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Ca.prototype.isMatrix4=!0;var xt=Ca,Ss=new H,Bn=new xt,Lp=new H(0,0,0),Np=new H(1,1,1),ki=new H,Ao=new H,En=new H,fu=new xt,pu=new si,Ti=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-st(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(st(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-st(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(st(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return fu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return pu.setFromEuler(this),this.setFromQuaternion(pu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ti.DEFAULT_ORDER="XYZ";var qs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Up=0,mu=new H,ws=new si,xi=new xt,Co=new H,mr=new H,Fp=new H,Op=new si,gu=new H(1,0,0),xu=new H(0,1,0),_u=new H(0,0,1),yu={type:"added"},Bp={type:"removed"},Ts={type:"childadded",child:null},Ql={type:"childremoved",child:null},Jt=class n extends ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=Qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new H,t=new Ti,i=new si,s=new H(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xt},normalMatrix:{value:new Ge}}),this.matrix=new xt,this.matrixWorld=new xt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ws.setFromAxisAngle(e,t),this.quaternion.multiply(ws),this}rotateOnWorldAxis(e,t){return ws.setFromAxisAngle(e,t),this.quaternion.premultiply(ws),this}rotateX(e){return this.rotateOnAxis(gu,e)}rotateY(e){return this.rotateOnAxis(xu,e)}rotateZ(e){return this.rotateOnAxis(_u,e)}translateOnAxis(e,t){return mu.copy(e).applyQuaternion(this.quaternion),this.position.add(mu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(gu,e)}translateY(e){return this.translateOnAxis(xu,e)}translateZ(e){return this.translateOnAxis(_u,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Co.copy(e):Co.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(mr,Co,this.up):xi.lookAt(Co,mr,this.up),this.quaternion.setFromRotationMatrix(xi),s&&(xi.extractRotation(s.matrixWorld),ws.setFromRotationMatrix(xi),this.quaternion.premultiply(ws.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yu),Ts.child=e,this.dispatchEvent(Ts),Ts.child=null):ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Bp),Ql.child=e,this.dispatchEvent(Ql),Ql.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yu),Ts.child=e,this.dispatchEvent(Ts),Ts.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,e,Fp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,Op,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),u=o(e.skeletons),f=o(e.animations),x=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),x.length>0&&(i.nodes=x)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Jt.DEFAULT_UP=new H(0,1,0);Jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Zt=class extends Jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},kp={type:"move"},Ys=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,x=.005;c.inputState.pinching&&u>f+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(kp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Zt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},yd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},Ro={h:0,s:0,l:0};function ec(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var $e=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Cn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=tt.workingColorSpace){return this.r=e,this.g=t,this.b=i,tt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=tt.workingColorSpace){if(e=$c(e,1),t=st(t,0,1),i=st(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=ec(o,r,e+1/3),this.g=ec(o,r,e),this.b=ec(o,r,e-1/3)}return tt.colorSpaceToWorking(this,s),this}setStyle(e,t=Cn){function i(r){r!==void 0&&parseFloat(r)<1&&ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Cn){let i=yd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Si(e.r),this.g=Si(e.g),this.b=Si(e.b),this}copyLinearToSRGB(e){return this.r=ks(e.r),this.g=ks(e.g),this.b=ks(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Cn){return tt.workingToColorSpace(fn.copy(this),e),Math.round(st(fn.r*255,0,255))*65536+Math.round(st(fn.g*255,0,255))*256+Math.round(st(fn.b*255,0,255))}getHexString(e=Cn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(fn.copy(this),t);let i=fn.r,s=fn.g,r=fn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(fn.copy(this),t),e.r=fn.r,e.g=fn.g,e.b=fn.b,e}getStyle(e=Cn){tt.workingToColorSpace(fn.copy(this),e);let t=fn.r,i=fn.g,s=fn.b;return e!==Cn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(zi),this.setHSL(zi.h+e,zi.s+t,zi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(zi),e.getHSL(Ro);let i=wr(zi.h,Ro.h,t),s=wr(zi.s,Ro.s,t),r=wr(zi.l,Ro.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new $e;$e.NAMES=yd;var Pr=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new $e(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ir=class extends Jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ti,this.environmentIntensity=1,this.environmentRotation=new Ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},kn=new H,_i=new H,tc=new H,yi=new H,Es=new H,As=new H,vu=new H,nc=new H,ic=new H,sc=new H,rc=new Ct,oc=new Ct,ac=new Ct,Mi=class n{constructor(e=new H,t=new H,i=new H){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),kn.subVectors(e,t),s.cross(kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){kn.subVectors(s,t),_i.subVectors(i,t),tc.subVectors(e,t);let o=kn.dot(kn),a=kn.dot(_i),l=kn.dot(tc),c=_i.dot(_i),h=_i.dot(tc),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,x=(o*h-a*l)*u;return r.set(1-f-x,x,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,yi.x),l.addScaledVector(o,yi.y),l.addScaledVector(a,yi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return rc.setScalar(0),oc.setScalar(0),ac.setScalar(0),rc.fromBufferAttribute(e,t),oc.fromBufferAttribute(e,i),ac.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(rc,r.x),o.addScaledVector(oc,r.y),o.addScaledVector(ac,r.z),o}static isFrontFacing(e,t,i,s){return kn.subVectors(i,t),_i.subVectors(e,t),kn.cross(_i).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return kn.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),kn.cross(_i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Es.subVectors(s,i),As.subVectors(r,i),nc.subVectors(e,i);let l=Es.dot(nc),c=As.dot(nc);if(l<=0&&c<=0)return t.copy(i);ic.subVectors(e,s);let h=Es.dot(ic),d=As.dot(ic);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(i).addScaledVector(Es,o);sc.subVectors(e,r);let f=Es.dot(sc),x=As.dot(sc);if(x>=0&&f<=x)return t.copy(r);let v=f*c-l*x;if(v<=0&&c>=0&&x<=0)return a=c/(c-x),t.copy(i).addScaledVector(As,a);let m=h*x-f*d;if(m<=0&&d-h>=0&&f-x>=0)return vu.subVectors(r,s),a=(d-h)/(d-h+(f-x)),t.copy(s).addScaledVector(vu,a);let p=1/(m+v+u);return o=v*p,a=u*p,t.copy(i).addScaledVector(Es,o).addScaledVector(As,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Vn=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,zn):zn.fromBufferAttribute(r,o),zn.applyMatrix4(e.matrixWorld),this.expandByPoint(zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Po.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Po.copy(i.boundingBox)),Po.applyMatrix4(e.matrixWorld),this.union(Po)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,zn),zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(gr),Io.subVectors(this.max,gr),Cs.subVectors(e.a,gr),Rs.subVectors(e.b,gr),Ps.subVectors(e.c,gr),Hi.subVectors(Rs,Cs),Gi.subVectors(Ps,Rs),rs.subVectors(Cs,Ps);let t=[0,-Hi.z,Hi.y,0,-Gi.z,Gi.y,0,-rs.z,rs.y,Hi.z,0,-Hi.x,Gi.z,0,-Gi.x,rs.z,0,-rs.x,-Hi.y,Hi.x,0,-Gi.y,Gi.x,0,-rs.y,rs.x,0];return!lc(t,Cs,Rs,Ps,Io)||(t=[1,0,0,0,1,0,0,0,1],!lc(t,Cs,Rs,Ps,Io))?!1:(Do.crossVectors(Hi,Gi),t=[Do.x,Do.y,Do.z],lc(t,Cs,Rs,Ps,Io))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},vi=[new H,new H,new H,new H,new H,new H,new H,new H],zn=new H,Po=new Vn,Cs=new H,Rs=new H,Ps=new H,Hi=new H,Gi=new H,rs=new H,gr=new H,Io=new H,Do=new H,os=new H;function lc(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){os.fromArray(n,r);let a=s.x*Math.abs(os.x)+s.y*Math.abs(os.y)+s.z*Math.abs(os.z),l=e.dot(os),c=t.dot(os),h=i.dot(os);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Gt=new H,Lo=new He,zp=0,Gn=class extends ii{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Zc,this.updateRanges=[],this.gpuType=qn,this.version=0,this._normalizationScale=e!==void 0?gl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Lo.fromBufferAttribute(this,t),Lo.applyMatrix3(e),this.setXY(t,Lo.x,Lo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):jc(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Qc(e,this.array)}};var Dr=class extends Gn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Lr=class extends Gn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var bt=class extends Gn{constructor(e,t,i){super(new Float32Array(e),t,i)}},Hp=new Vn,xr=new H,cc=new H,Zs=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Hp.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xr.subVectors(e,this.center);let t=xr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(xr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(cc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xr.copy(e.center).add(cc)),this.expandByPoint(xr.copy(e.center).sub(cc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Gp=0,Nn=new xt,hc=new Jt,Is=new H,An=new Vn,_r=new Vn,nn=new H,wn=class n extends ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=Qi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(fp(e)?Lr:Dr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ge().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Nn.makeRotationFromQuaternion(e),this.applyMatrix4(Nn),this}rotateX(e){return Nn.makeRotationX(e),this.applyMatrix4(Nn),this}rotateY(e){return Nn.makeRotationY(e),this.applyMatrix4(Nn),this}rotateZ(e){return Nn.makeRotationZ(e),this.applyMatrix4(Nn),this}translate(e,t,i){return Nn.makeTranslation(e,t,i),this.applyMatrix4(Nn),this}scale(e,t,i){return Nn.makeScale(e,t,i),this.applyMatrix4(Nn),this}lookAt(e){return hc.lookAt(e),hc.updateMatrix(),this.applyMatrix4(hc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Is).negate(),this.translate(Is.x,Is.y,Is.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new bt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];An.setFromBufferAttribute(r),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,An.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let i=this.boundingSphere.center;if(An.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];_r.setFromBufferAttribute(a),this.morphTargetsRelative?(nn.addVectors(An.min,_r.min),An.expandByPoint(nn),nn.addVectors(An.max,_r.max),An.expandByPoint(nn)):(An.expandByPoint(_r.min),An.expandByPoint(_r.max))}An.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)nn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(nn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)nn.fromBufferAttribute(a,c),l&&(Is.fromBufferAttribute(e,c),nn.add(Is)),s=Math.max(s,i.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Gn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let F=0;F<i.count;F++)a[F]=new H,l[F]=new H;let h=new H,d=new H,u=new H,f=new He,x=new He,v=new He,m=new H,p=new H;function b(F,C,O){c[F]=c[C]=c[O]=1,h.fromBufferAttribute(i,F),d.fromBufferAttribute(i,C),u.fromBufferAttribute(i,O),f.fromBufferAttribute(r,F),x.fromBufferAttribute(r,C),v.fromBufferAttribute(r,O),d.sub(h),u.sub(h),x.sub(f),v.sub(f);let V=1/(x.x*v.y-v.x*x.y);isFinite(V)&&(m.copy(d).multiplyScalar(v.y).addScaledVector(u,-x.y).multiplyScalar(V),p.copy(u).multiplyScalar(x.x).addScaledVector(d,-v.x).multiplyScalar(V),a[F].add(m),a[C].add(m),a[O].add(m),l[F].add(p),l[C].add(p),l[O].add(p))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let F=0,C=A.length;F<C;++F){let O=A[F],V=O.start,K=O.count;for(let D=V,R=V+K;D<R;D+=3)b(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let S=new H,E=new H,T=new H,g=new H;function M(F){T.fromBufferAttribute(s,F),g.copy(T);let C=a[F];S.copy(C),S.sub(T.multiplyScalar(T.dot(C))).normalize(),E.crossVectors(g,C);let V=E.dot(l[F])<0?-1:1;o.setXYZW(F,S.x,S.y,S.z,V)}for(let F=0,C=i.count;F<C;++F)c[F]&&M(F);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Gn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new H,r=new H,o=new H,a=new H,l=new H,c=new H,h=new H,d=new H;if(e)for(let u=0,f=e.count;u<f;u+=3){let x=e.getX(u+0),v=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(i,x),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)nn.fromBufferAttribute(e,t),nn.normalize(),e.setXYZ(t,nn.x,nn.y,nn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,x=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let p=0;p<h;p++)u[x++]=c[f++]}return new Gn(u,h,d)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ha=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Zc,this.updateRanges=[],this.version=0,this.uuid=Qi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=bu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=bu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function bu(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Qi()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var _n=new H,Nr=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?gl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix4(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.applyNormalMatrix(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.transformDirection(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Cr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Gn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Cr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):jc(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Qc(e,this.data.array)}},uc=new H,Vp=new H,Wp=new Ge,Hn=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=uc.subVectors(i,t).cross(Vp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(uc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Wp.getNormalMatrix(e),s=this.coplanarPoint(uc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Xp=0,Ei=class extends ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=Qi(),this.name="",this.type="Material",this.blending=nr,this.side=Ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cc,this.blendDst=Rc,this.blendEquation=us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ko,this.stencilZFail=Ko,this.stencilZPass=Ko,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){ke(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new $e().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Hn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new He().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new He().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Js=class extends Ei{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new $e(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ds,yr=new H,Ls=new H,Ns=new H,Us=new He,vr=new He,vd=new xt,No=new H,br=new H,Uo=new H,Mu=new He,dc=new He,Su=new He,Ur=class extends Jt{constructor(e=new Js){if(super(),this.isSprite=!0,this.type="Sprite",Ds===void 0){Ds=new wn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ha(t,5);Ds.setIndex([0,1,2,0,2,3]),Ds.setAttribute("position",new Nr(i,3,0,!1)),Ds.setAttribute("uv",new Nr(i,2,3,!1))}this.geometry=Ds,this.material=e,this.center=new He(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ze('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ls.setFromMatrixScale(this.matrixWorld),vd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ns.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ls.multiplyScalar(-Ns.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Fo(No.set(-.5,-.5,0),Ns,o,Ls,s,r),Fo(br.set(.5,-.5,0),Ns,o,Ls,s,r),Fo(Uo.set(.5,.5,0),Ns,o,Ls,s,r),Mu.set(0,0),dc.set(1,0),Su.set(1,1);let a=e.ray.intersectTriangle(No,br,Uo,!1,yr);if(a===null&&(Fo(br.set(-.5,.5,0),Ns,o,Ls,s,r),dc.set(0,1),a=e.ray.intersectTriangle(No,Uo,br,!1,yr),a===null))return;let l=e.ray.origin.distanceTo(yr);l<e.near||l>e.far||t.push({distance:l,point:yr.clone(),uv:Mi.getInterpolation(yr,No,br,Uo,Mu,dc,Su,new He),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Fo(n,e,t,i,s,r){Us.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(vr.x=r*Us.x-s*Us.y,vr.y=s*Us.x+r*Us.y):vr.copy(Us),n.copy(e),n.x+=vr.x,n.y+=vr.y,n.applyMatrix4(vd)}var bi=new H,fc=new H,Oo=new H,Bo=new H,Fr=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bi.copy(this.origin).addScaledVector(this.direction,t),bi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){fc.copy(e).add(t).multiplyScalar(.5),Oo.copy(t).sub(e).normalize(),Bo.copy(this.origin).sub(fc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Oo),a=Bo.dot(this.direction),l=-Bo.dot(Oo),c=Bo.lengthSq(),h=Math.abs(1-o*o),d,u,f,x;if(h>0)if(d=o*l-a,u=o*a-l,x=r*h,d>=0)if(u>=-x)if(u<=x){let v=1/h;d*=v,u*=v,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-x?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=x?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(fc).addScaledVector(Oo,u),f}intersectSphere(e,t){if(e.radius<0)return null;bi.subVectors(e.center,this.origin);let i=bi.dot(this.direction),s=bi.dot(bi)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,bi)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=e.x-o.x,u=e.y-o.y,f=e.z-o.z,x=t.x-o.x,v=t.y-o.y,m=t.z-o.z,p=i.x-o.x,b=i.y-o.y,A=i.z-o.z,S=Math.abs(l),E=Math.abs(c),T=Math.abs(h),g,M,F,C,O,V,K,D,R,L,U,Z;if(S>=E&&S>=T?(F=l,V=d,R=x,Z=p,l>=0?(g=c,M=h,C=u,O=f,K=v,D=m,L=b,U=A):(g=h,M=c,C=f,O=u,K=m,D=v,L=A,U=b)):E>=T?(F=c,V=u,R=v,Z=b,c>=0?(g=h,M=l,C=f,O=d,K=m,D=x,L=A,U=p):(g=l,M=h,C=d,O=f,K=x,D=m,L=p,U=A)):(F=h,V=f,R=m,Z=A,h>=0?(g=l,M=c,C=d,O=u,K=x,D=v,L=p,U=b):(g=c,M=l,C=u,O=d,K=v,D=x,L=b,U=p)),F===0)return null;let G=g/F,q=M/F,Q=1/F,le=C-G*V,be=O-q*V,J=K-G*R,he=D-q*R,Se=L-G*Z,De=U-q*Z,pe=Se*he-De*J,Fe=le*De-be*Se,_t=J*be-he*le;if(s){if(pe<0||Fe<0||_t<0)return null}else if((pe<0||Fe<0||_t<0)&&(pe>0||Fe>0||_t>0))return null;let Oe=pe+Fe+_t;if(Oe===0)return null;let Ze=Q*(pe*V+Fe*R+_t*Z);return(Oe>0?Ze<0:Ze>0)?null:this.at(Ze/Oe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ot=class extends Ei{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.combine=Ra,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},wu=new xt,as=new Fr,ko=new Zs,Tu=new H,zo=new H,Ho=new H,Go=new H,pc=new H,Vo=new H,Eu=new H,Wo=new H,ct=class extends Jt{constructor(e=new wn,t=new Ot){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Vo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(pc.fromBufferAttribute(d,e),o?Vo.addScaledVector(pc,h):Vo.addScaledVector(pc.sub(t),h))}t.add(Vo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ko.copy(i.boundingSphere),ko.applyMatrix4(r),as.copy(e.ray).recast(e.near),!(ko.containsPoint(as.origin)===!1&&(as.intersectSphere(ko,Tu)===null||as.origin.distanceToSquared(Tu)>(e.far-e.near)**2))&&(wu.copy(r).invert(),as.copy(e.ray).applyMatrix4(wu),!(i.boundingBox!==null&&as.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,as)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,v=u.length;x<v;x++){let m=u[x],p=o[m.materialIndex],b=Math.max(m.start,f.start),A=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let S=b,E=A;S<E;S+=3){let T=a.getX(S),g=a.getX(S+1),M=a.getX(S+2);s=Xo(this,p,e,i,c,h,d,T,g,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=x,p=v;m<p;m+=3){let b=a.getX(m),A=a.getX(m+1),S=a.getX(m+2);s=Xo(this,o,e,i,c,h,d,b,A,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,v=u.length;x<v;x++){let m=u[x],p=o[m.materialIndex],b=Math.max(m.start,f.start),A=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let S=b,E=A;S<E;S+=3){let T=S,g=S+1,M=S+2;s=Xo(this,p,e,i,c,h,d,T,g,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=x,p=v;m<p;m+=3){let b=m,A=m+1,S=m+2;s=Xo(this,o,e,i,c,h,d,b,A,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function qp(n,e,t,i,s,r,o,a){let l;if(e.side===ln?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Ki,a),l===null)return null;Wo.copy(a),Wo.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Wo);return c<t.near||c>t.far?null:{distance:c,point:Wo.clone(),object:n}}function Xo(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,zo),n.getVertexPosition(l,Ho),n.getVertexPosition(c,Go);let h=qp(n,e,t,i,zo,Ho,Go,Eu);if(h){let d=new H;Mi.getBarycoord(Eu,zo,Ho,Go,d),s&&(h.uv=Mi.getInterpolatedAttribute(s,a,l,c,d,new He)),r&&(h.uv1=Mi.getInterpolatedAttribute(r,a,l,c,d,new He)),o&&(h.normal=Mi.getInterpolatedAttribute(o,a,l,c,d,new H),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new H,materialIndex:0};Mi.getNormal(zo,Ho,Go,u.normal),h.face=u,h.barycoord=d}return h}var ua=class extends vn{constructor(e=null,t=1,i=1,s,r,o,a,l,c=sn,h=sn,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ls=new Zs,Yp=new He(.5,.5),qo=new H,Wi=class{constructor(e=new Hn,t=new Hn,i=new Hn,s=new Hn,r=new Hn,o=new Hn){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Un,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],x=r[8],v=r[9],m=r[10],p=r[11],b=r[12],A=r[13],S=r[14],E=r[15];if(s[0].setComponents(c-o,f-h,p-x,E-b).normalize(),s[1].setComponents(c+o,f+h,p+x,E+b).normalize(),s[2].setComponents(c+a,f+d,p+v,E+A).normalize(),s[3].setComponents(c-a,f-d,p-v,E-A).normalize(),i)s[4].setComponents(l,u,m,S).normalize(),s[5].setComponents(c-l,f-u,p-m,E-S).normalize();else if(s[4].setComponents(c-l,f-u,p-m,E-S).normalize(),t===Un)s[5].setComponents(c+l,f+u,p+m,E+S).normalize();else if(t===Gs)s[5].setComponents(l,u,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ls.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ls.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ls)}intersectsSprite(e){ls.center.set(0,0,0);let t=Yp.distanceTo(e.center);return ls.radius=.7071067811865476+t,ls.applyMatrix4(e.matrixWorld),this.intersectsSphere(ls)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(qo.x=s.normal.x>0?e.max.x:e.min.x,qo.y=s.normal.y>0?e.max.y:e.min.y,qo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(qo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Au=new xt,da=class n{constructor(){this.coordinateSystem=Un,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Au.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Wi),i[s].setFromProjectionMatrix(Au,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Wi),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Or=class extends vn{constructor(e=[],t=ds,i,s,r,o,a,l,c,h){super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ai=class extends vn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ci=class extends vn{constructor(e,t,i=Xn,s,r,o,a=sn,l=sn,c,h=wi,d=1){if(h!==wi&&h!==Pi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Xs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Br=class extends Ci{constructor(e,t=Xn,i=ds,s,r,o=sn,a=sn,l,c=wi){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,i,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},kr=class extends vn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ri=class n extends wn{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;x("z","y","x",-1,-1,i,t,e,o,r,0),x("z","y","x",1,-1,i,t,-e,o,r,1),x("x","z","y",1,1,e,i,t,s,o,2),x("x","z","y",1,-1,e,i,-t,s,o,3),x("x","y","z",1,-1,e,t,i,s,r,4),x("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new bt(c,3)),this.setAttribute("normal",new bt(h,3)),this.setAttribute("uv",new bt(d,2));function x(v,m,p,b,A,S,E,T,g,M,F){let C=S/g,O=E/M,V=S/2,K=E/2,D=T/2,R=g+1,L=M+1,U=0,Z=0,G=new H;for(let q=0;q<L;q++){let Q=q*O-K;for(let le=0;le<R;le++){let be=le*C-V;G[v]=be*b,G[m]=Q*A,G[p]=D,c.push(G.x,G.y,G.z),G[v]=0,G[m]=0,G[p]=T>0?1:-1,h.push(G.x,G.y,G.z),d.push(le/g),d.push(1-q/M),U+=1}}for(let q=0;q<M;q++)for(let Q=0;Q<g;Q++){let le=u+Q+R*q,be=u+Q+R*(q+1),J=u+(Q+1)+R*(q+1),he=u+(Q+1)+R*q;l.push(le,be,he),l.push(be,J,he),Z+=6}a.addGroup(f,Z,F),f+=Z,u+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},$s=class n extends wn{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,d=Math.PI/2*e,u=t,f=2*d+u,x=i*2+r,v=s+1,m=new H,p=new H;for(let b=0;b<=x;b++){let A=0,S=0,E=0,T=0;if(b<=i){let F=b/i,C=F*Math.PI/2;S=-h-e*Math.cos(C),E=e*Math.sin(C),T=-e*Math.cos(C),A=F*d}else if(b<=i+r){let F=(b-i)/r;S=-h+F*t,E=e,T=0,A=d+F*u}else{let F=(b-i-r)/i,C=F*Math.PI/2;S=h+e*Math.sin(C),E=e*Math.cos(C),T=e*Math.sin(C),A=d+u+F*d}let g=Math.max(0,Math.min(1,A/f)),M=0;b===0?M=.5/s:b===x&&(M=-.5/s);for(let F=0;F<=s;F++){let C=F/s,O=C*Math.PI*2,V=Math.sin(O),K=Math.cos(O);p.x=-E*K,p.y=S,p.z=E*V,a.push(p.x,p.y,p.z),m.set(-E*K,T,E*V),m.normalize(),l.push(m.x,m.y,m.z),c.push(C+M,g)}if(b>0){let F=(b-1)*v;for(let C=0;C<s;C++){let O=F+C,V=F+C+1,K=b*v+C,D=b*v+C+1;o.push(O,V,K),o.push(V,D,K)}}}this.setIndex(o),this.setAttribute("position",new bt(a,3)),this.setAttribute("normal",new bt(l,3)),this.setAttribute("uv",new bt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}};var Xi=class n extends wn{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],x=0,v=[],m=i/2,p=0;b(),o===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new bt(d,3)),this.setAttribute("normal",new bt(u,3)),this.setAttribute("uv",new bt(f,2));function b(){let S=new H,E=new H,T=0,g=(t-e)/i;for(let M=0;M<=r;M++){let F=[],C=M/r,O=C*(t-e)+e;for(let V=0;V<=s;V++){let K=V/s,D=K*l+a,R=Math.sin(D),L=Math.cos(D);E.x=O*R,E.y=-C*i+m,E.z=O*L,d.push(E.x,E.y,E.z),S.set(R,g,L).normalize(),u.push(S.x,S.y,S.z),f.push(K,1-C),F.push(x++)}v.push(F)}for(let M=0;M<s;M++)for(let F=0;F<r;F++){let C=v[F][M],O=v[F+1][M],V=v[F+1][M+1],K=v[F][M+1];(e>0||F!==0)&&(h.push(C,O,K),T+=3),(t>0||F!==r-1)&&(h.push(O,V,K),T+=3)}c.addGroup(p,T,0),p+=T}function A(S){let E=x,T=new He,g=new H,M=0,F=S===!0?e:t,C=S===!0?1:-1;for(let V=1;V<=s;V++)d.push(0,m*C,0),u.push(0,C,0),f.push(.5,.5),x++;let O=x;for(let V=0;V<=s;V++){let D=V/s*l+a,R=Math.cos(D),L=Math.sin(D);g.x=F*L,g.y=m*C,g.z=F*R,d.push(g.x,g.y,g.z),u.push(0,C,0),T.x=R*.5+.5,T.y=L*.5*C+.5,f.push(T.x,T.y),x++}for(let V=0;V<s;V++){let K=E+V,D=O+V;S===!0?h.push(D,D+1,K):h.push(D+1,D,K),M+=3}c.addGroup(p,M,S===!0?1:2),p+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},zr=class n extends Xi{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var qi=class n extends wn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,d=e/a,u=t/l,f=[],x=[],v=[],m=[];for(let p=0;p<h;p++){let b=p*u-o;for(let A=0;A<c;A++){let S=A*d-r;x.push(S,-b,0),v.push(0,0,1),m.push(A/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<a;b++){let A=b+c*p,S=b+c*(p+1),E=b+1+c*(p+1),T=b+1+c*p;f.push(A,S,T),f.push(S,E,T)}this.setIndex(f),this.setAttribute("position",new bt(x,3)),this.setAttribute("normal",new bt(v,3)),this.setAttribute("uv",new bt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Hr=class n extends wn{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],d=e,u=(t-e)/s,f=new H,x=new He;for(let v=0;v<=s;v++){for(let m=0;m<=i;m++){let p=r+m/i*o;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),x.x=(f.x/t+1)/2,x.y=(f.y/t+1)/2,h.push(x.x,x.y)}d+=u}for(let v=0;v<s;v++){let m=v*(i+1);for(let p=0;p<i;p++){let b=p+m,A=b,S=b+i+1,E=b+i+2,T=b+1;a.push(A,S,T),a.push(S,E,T)}}this.setIndex(a),this.setAttribute("position",new bt(l,3)),this.setAttribute("normal",new bt(c,3)),this.setAttribute("uv",new bt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Wn=class n extends wn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new H,u=new H,f=[],x=[],v=[],m=[];for(let p=0;p<=i;p++){let b=[],A=p/i,S=o+A*a,E=e*Math.cos(S),T=Math.sqrt(e*e-E*E),g=0;p===0&&o===0?g=.5/t:p===i&&l===Math.PI&&(g=-.5/t);for(let M=0;M<=t;M++){let F=M/t,C=s+F*r;d.x=-T*Math.cos(C),d.y=E,d.z=T*Math.sin(C),x.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),m.push(F+g,1-A),b.push(c++)}h.push(b)}for(let p=0;p<i;p++)for(let b=0;b<t;b++){let A=h[p][b+1],S=h[p][b],E=h[p+1][b],T=h[p+1][b+1];(p!==0||o>0)&&f.push(A,S,T),(p!==i-1||l<Math.PI)&&f.push(S,E,T)}this.setIndex(f),this.setAttribute("position",new bt(x,3)),this.setAttribute("normal",new bt(v,3)),this.setAttribute("uv",new bt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Yi=class n extends wn{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new H,f=new H,x=new H;for(let v=0;v<=i;v++){let m=o+v/i*a;for(let p=0;p<=s;p++){let b=p/s*r;f.x=(e+t*Math.cos(m))*Math.cos(b),f.y=(e+t*Math.cos(m))*Math.sin(b),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),u.x=e*Math.cos(b),u.y=e*Math.sin(b),x.subVectors(f,u).normalize(),h.push(x.x,x.y,x.z),d.push(p/s),d.push(v/i)}}for(let v=1;v<=i;v++)for(let m=1;m<=s;m++){let p=(s+1)*v+m-1,b=(s+1)*(v-1)+m-1,A=(s+1)*(v-1)+m,S=(s+1)*v+m;l.push(p,b,S),l.push(b,A,S)}this.setIndex(l),this.setAttribute("position",new bt(c,3)),this.setAttribute("normal",new bt(h,3)),this.setAttribute("uv",new bt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function ps(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Cu(s))s.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Cu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function mn(n){let e={};for(let t=0;t<n.length;t++){let i=ps(n[t]);for(let s in i)e[s]=i[s]}return e}function Cu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Zp(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function th(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}var bd={clone:ps,merge:mn},Jp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$p=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,oi=class extends Ei{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jp,this.fragmentShader=$p,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ps(e.uniforms),this.uniformsGroups=Zp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new $e().setHex(s.value);break;case"v2":this.uniforms[i].value=new He().fromArray(s.value);break;case"v3":this.uniforms[i].value=new H().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ct().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ge().fromArray(s.value);break;case"m4":this.uniforms[i].value=new xt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},fa=class extends oi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var pn=class extends Ei{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ml,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.combine=Ra,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},pa=class extends Ei{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ad,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ma=class extends Ei{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Fs(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Yo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Zi=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ga=class extends Zi{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xc,endingEnd:xc}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case _c:r=e,a=2*t-i;break;case yc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case _c:o=e,l=2*i-t;break;case yc:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,x=(i-t)/(s-t),v=x*x,m=v*x,p=-u*m+2*u*v-u*x,b=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*x+1,A=(-1-f)*m+(1.5+f)*v+.5*x,S=f*m-f*v;for(let E=0;E!==a;++E)r[E]=p*o[h+E]+b*o[c+E]+A*o[l+E]+S*o[d+E];return r}},xa=class extends Zi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},_a=class extends Zi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ya=class extends Zi{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let x=(i-t)/(s-t),v=1-x;for(let m=0;m!==a;++m)r[m]=o[c+m]*v+o[l+m]*x;return r}let u=a*2,f=e-1;for(let x=0;x!==a;++x){let v=o[c+x],m=o[l+x],p=f*u+x*2,b=d[p],A=d[p+1],S=e*u+x*2,E=h[S],T=h[S+1],g=jp(i,t,b,E,s);r[x]=Md(g,v,A,T,m)}return r}};function Md(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Kp(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function jp(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=Md(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let l=Kp(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Rn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Fs(t,this.TimeBufferType),this.values=Fs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Fs(e.times,Array),values:Fs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Yo(e.settings)&&(i.settings={inTangents:Fs(e.settings.inTangents,Array),outTangents:Fs(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new _a(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ga(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ya(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Tr:t=this.InterpolantFactoryMethodDiscrete;break;case oa:t=this.InterpolantFactoryMethodLinear;break;case $o:t=this.InterpolantFactoryMethodSmooth;break;case gc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ke("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Tr;case this.InterpolantFactoryMethodLinear:return oa;case this.InterpolantFactoryMethodSmooth:return $o;case this.InterpolantFactoryMethodBezier:return gc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Yo(this.settings)&&(Ru(this.settings.inTangents,e),Ru(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Yo(this.settings)&&(Pu(this.settings.inTangents,e),Pu(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ze("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){ze("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){ze("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&pp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ze("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===$o,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let d=a*i,u=d-i,f=d+i;for(let x=0;x!==i;++x){let v=t[d+x];if(v!==t[u+x]||v!==t[f+x]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*i,u=o*i;for(let f=0;f!==i;++f)t[u+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Yo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ru(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Pu(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Rn.prototype.ValueTypeName="";Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=oa;var Ji=class extends Rn{constructor(e,t,i){super(e,t,i)}};Ji.prototype.ValueTypeName="bool";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Tr;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var va=class extends Rn{constructor(e,t,i,s){super(e,t,i,s)}};va.prototype.ValueTypeName="color";var ba=class extends Rn{constructor(e,t,i,s){super(e,t,i,s)}};ba.prototype.ValueTypeName="number";var Ma=class extends Zi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)si.slerpFlat(r,0,o,c-a,o,c,l);return r}},Gr=class extends Rn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Ma(this.times,this.values,this.getValueSize(),e)}};Gr.prototype.ValueTypeName="quaternion";Gr.prototype.InterpolantFactoryMethodSmooth=void 0;var $i=class extends Rn{constructor(e,t,i){super(e,t,i)}};$i.prototype.ValueTypeName="string";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=Tr;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var Sa=class extends Rn{constructor(e,t,i,s){super(e,t,i,s)}};Sa.prototype.ValueTypeName="vector";var wa=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],x=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Sd=new wa,Ta=class{constructor(e){this.manager=e!==void 0?e:Sd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ta.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ks=class extends Jt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Vr=class extends Ks{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},mc=new xt,Iu=new H,Du=new H,Ea=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new He(512,512),this.mapType=Tn,this.map=null,this.mapPass=null,this.matrix=new xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wi,this._frameExtents=new He(1,1),this._viewportCount=1,this._viewports=[new Ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Iu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Iu),Du.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Du),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){mc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(mc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Gs||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(mc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Zo=new H,Jo=new si,ti=new H,Wr=class extends Jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xt,this.projectionMatrix=new xt,this.projectionMatrixInverse=new xt,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Zo,Jo,ti),ti.x===1&&ti.y===1&&ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zo,Jo,ti.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Zo,Jo,ti),ti.x===1&&ti.y===1&&ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zo,Jo,ti.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Vi=new H,Lu=new He,Nu=new He,yn=class extends Wr{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ws*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Sr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ws*2*Math.atan(Math.tan(Sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Vi.x,Vi.y).multiplyScalar(-e/Vi.z),Vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Vi.x,Vi.y).multiplyScalar(-e/Vi.z)}getViewSize(e,t){return this.getViewBounds(e,Lu,Nu),t.subVectors(Nu,Lu)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Sr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Xr=class extends Wr{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},vc=class extends Ea{constructor(){super(new Xr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},js=class extends Ks{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.target=new Jt,this.shadow=new vc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},qr=class extends Ks{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var Os=-90,Bs=1,Qs=class extends Jt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn(Os,Bs,e,t);s.layers=this.layers,this.add(s);let r=new yn(Os,Bs,e,t);r.layers=this.layers,this.add(r);let o=new yn(Os,Bs,e,t);o.layers=this.layers,this.add(o);let a=new yn(Os,Bs,e,t);a.layers=this.layers,this.add(a);let l=new yn(Os,Bs,e,t);l.layers=this.layers,this.add(l);let c=new yn(Os,Bs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Un)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Gs)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},Aa=class extends yn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var nh="\\[\\]\\.:\\/",Qp=new RegExp("["+nh+"]","g"),ih="[^"+nh+"]",e0="[^"+nh.replace("\\.","")+"]",t0=/((?:WC+[\/:])*)/.source.replace("WC",ih),n0=/(WCOD+)?/.source.replace("WCOD",e0),i0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ih),s0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ih),r0=new RegExp("^"+t0+n0+i0+s0+"$"),o0=["material","materials","bones","map"],bc=class{constructor(e,t,i){let s=i||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},wt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Qp,"")}static parseTrackName(e){let t=r0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);o0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;ze("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=bc;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Gy=new Float32Array(1);var Uu=new xt,er=class{constructor(e,t,i=0,s=1/0){this.ray=new Fr(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new qs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ze("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Uu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Uu),this}intersectObject(e,t=!0,i=[]){return Mc(e,this,i,t),i.sort(Fu),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Mc(e[s],this,i,t);return i.sort(Fu),i}};function Fu(n,e){return n.distance-e.distance}function Mc(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Mc(r[o],e,t,!0)}}var ch=class ch{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};ch.prototype.isMatrix2=!0;var Sc=ch;function sh(n,e,t,i){let s=a0(i);switch(t){case Gc:return n*e;case Wc:return n*e/s.components*s.byteLength;case Fa:return n*e/s.components*s.byteLength;case ji:return n*e*2/s.components*s.byteLength;case Oa:return n*e*2/s.components*s.byteLength;case Vc:return n*e*3/s.components*s.byteLength;case Zn:return n*e*4/s.components*s.byteLength;case Ba:return n*e*4/s.components*s.byteLength;case Jr:case $r:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Kr:case jr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case za:case Ga:return Math.max(n,16)*Math.max(e,8)/4;case ka:case Ha:return Math.max(n,8)*Math.max(e,8)/2;case Va:case Wa:case qa:case Ya:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Xa:case Qr:case Za:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ja:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case $a:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ka:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ja:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Qa:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case el:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case tl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case nl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case il:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case sl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case rl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ol:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case al:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ll:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case cl:case hl:case ul:return Math.ceil(n/4)*Math.ceil(e/4)*16;case dl:case fl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case eo:case pl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function a0(n){switch(n){case Tn:case Bc:return{byteLength:1,components:1};case sr:case kc:case Yn:return{byteLength:2,components:1};case Na:case Ua:return{byteLength:2,components:4};case Xn:case La:case qn:return{byteLength:4,components:1};case zc:case Hc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Xd(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function c0(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){let h=l.array,d=l.updateRanges;if(n.bindBuffer(c,a),d.length===0)n.bufferSubData(c,0,h);else{d.sort((f,x)=>f.start-x.start);let u=0;for(let f=1;f<d.length;f++){let x=d[u],v=d[f];v.start<=x.start+x.count+1?x.count=Math.max(x.count,v.start+v.count-x.start):(++u,d[u]=v)}d.length=u+1;for(let f=0,x=d.length;f<x;f++){let v=d[f];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var h0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,u0=`#ifdef USE_ALPHAHASH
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
#endif`,d0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,f0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,p0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,m0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,g0=`#ifdef USE_AOMAP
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
#endif`,x0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_0=`#ifdef USE_BATCHING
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
#endif`,y0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,v0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,b0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,M0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,S0=`#ifdef USE_IRIDESCENCE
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
#endif`,w0=`#ifdef USE_BUMPMAP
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
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,A0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,C0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,R0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,P0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,I0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,D0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,L0=`#define PI 3.141592653589793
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
} // validated`,N0=`vec3 transformedNormal = objectNormal;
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
#endif`,U0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,F0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,O0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,B0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,k0="gl_FragColor = linearToOutputTexel( gl_FragColor );",z0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,H0=`#ifdef USE_ENVMAP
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
#endif`,G0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,V0=`#ifdef USE_ENVMAP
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
#endif`,W0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,X0=`#ifdef USE_ENVMAP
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
#endif`,q0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Y0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Z0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,J0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$0=`#ifdef USE_GRADIENTMAP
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
}`,K0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,j0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,em=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,tm=`#ifdef USE_ENVMAP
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
#endif`,nm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,om=`PhysicalMaterial material;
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
#endif`,am=`uniform sampler2D dfgLUT;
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
}`,lm=`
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
#endif`,cm=`#if defined( RE_IndirectDiffuse )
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
#endif`,hm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,um=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,dm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_m=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ym=`#if defined( USE_POINTS_UV )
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
#endif`,vm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sm=`#if defined( USE_MORPHCOLORS )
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
#endif`,wm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tm=`#ifdef USE_MORPHTARGETS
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
#endif`,Em=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Am=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Cm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Rm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Im=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Dm=`#ifdef USE_NORMALMAP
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
#endif`,Lm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Nm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Um=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Om=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,km=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ym=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zm=`float getShadowMask() {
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
}`,Jm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$m=`#ifdef USE_SKINNING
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
#endif`,Km=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jm=`#ifdef USE_SKINNING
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
#endif`,Qm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,eg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ng=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ig=`#ifdef USE_TRANSMISSION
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
#endif`,sg=`#ifdef USE_TRANSMISSION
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
#endif`,rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,cg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hg=`uniform sampler2D t2D;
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
}`,ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dg=`uniform float backgroundBlurriness;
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
}`,fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mg=`#include <common>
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
}`,gg=`#if DEPTH_PACKING == 3200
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
}`,xg=`#define DISTANCE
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
}`,_g=`#define DISTANCE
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
}`,yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bg=`uniform float scale;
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
}`,Mg=`uniform vec3 diffuse;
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
}`,Sg=`#include <common>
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
}`,wg=`uniform vec3 diffuse;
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
}`,Tg=`#define LAMBERT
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
}`,Eg=`#define LAMBERT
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
}`,Ag=`#define MATCAP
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
}`,Cg=`#define MATCAP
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
}`,Rg=`#define NORMAL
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
}`,Pg=`#define NORMAL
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
}`,Ig=`#define PHONG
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
}`,Dg=`#define PHONG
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
}`,Lg=`#define STANDARD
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
}`,Ng=`#define STANDARD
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
}`,Ug=`#define TOON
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
}`,Fg=`#define TOON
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
}`,Og=`uniform float size;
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
}`,Bg=`uniform vec3 diffuse;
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
}`,kg=`#include <common>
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
}`,zg=`uniform vec3 color;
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
}`,Hg=`uniform float rotation;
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
}`,Gg=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:h0,alphahash_pars_fragment:u0,alphamap_fragment:d0,alphamap_pars_fragment:f0,alphatest_fragment:p0,alphatest_pars_fragment:m0,aomap_fragment:g0,aomap_pars_fragment:x0,batching_pars_vertex:_0,batching_vertex:y0,begin_vertex:v0,beginnormal_vertex:b0,bsdfs:M0,iridescence_fragment:S0,bumpmap_pars_fragment:w0,clipping_planes_fragment:T0,clipping_planes_pars_fragment:E0,clipping_planes_pars_vertex:A0,clipping_planes_vertex:C0,color_fragment:R0,color_pars_fragment:P0,color_pars_vertex:I0,color_vertex:D0,common:L0,defaultnormal_vertex:N0,displacementmap_pars_vertex:U0,displacementmap_vertex:F0,emissivemap_fragment:O0,emissivemap_pars_fragment:B0,colorspace_fragment:k0,colorspace_pars_fragment:z0,envmap_fragment:H0,envmap_common_pars_fragment:G0,envmap_pars_fragment:V0,envmap_pars_vertex:W0,envmap_physical_pars_fragment:tm,envmap_vertex:X0,fog_vertex:q0,fog_pars_vertex:Y0,fog_fragment:Z0,fog_pars_fragment:J0,gradientmap_pars_fragment:$0,lightmap_pars_fragment:K0,lights_lambert_fragment:j0,lights_lambert_pars_fragment:Q0,lights_pars_begin:em,lights_toon_fragment:nm,lights_toon_pars_fragment:im,lights_phong_fragment:sm,lights_phong_pars_fragment:rm,lights_physical_fragment:om,lights_physical_pars_fragment:am,lights_fragment_begin:lm,lights_fragment_maps:cm,lights_fragment_end:hm,lightprobes_pars_fragment:um,logdepthbuf_fragment:dm,logdepthbuf_pars_fragment:fm,logdepthbuf_pars_vertex:pm,logdepthbuf_vertex:mm,map_fragment:gm,map_pars_fragment:xm,map_particle_fragment:_m,map_particle_pars_fragment:ym,metalnessmap_fragment:vm,metalnessmap_pars_fragment:bm,morphinstance_vertex:Mm,morphcolor_vertex:Sm,morphnormal_vertex:wm,morphtarget_pars_vertex:Tm,morphtarget_vertex:Em,normal_fragment_begin:Am,normal_fragment_maps:Cm,normal_pars_fragment:Rm,normal_pars_vertex:Pm,normal_vertex:Im,normalmap_pars_fragment:Dm,clearcoat_normal_fragment_begin:Lm,clearcoat_normal_fragment_maps:Nm,clearcoat_pars_fragment:Um,iridescence_pars_fragment:Fm,opaque_fragment:Om,packing:Bm,premultiplied_alpha_fragment:km,project_vertex:zm,dithering_fragment:Hm,dithering_pars_fragment:Gm,roughnessmap_fragment:Vm,roughnessmap_pars_fragment:Wm,shadowmap_pars_fragment:Xm,shadowmap_pars_vertex:qm,shadowmap_vertex:Ym,shadowmask_pars_fragment:Zm,skinbase_vertex:Jm,skinning_pars_vertex:$m,skinning_vertex:Km,skinnormal_vertex:jm,specularmap_fragment:Qm,specularmap_pars_fragment:eg,tonemapping_fragment:tg,tonemapping_pars_fragment:ng,transmission_fragment:ig,transmission_pars_fragment:sg,uv_pars_fragment:rg,uv_pars_vertex:og,uv_vertex:ag,worldpos_vertex:lg,background_vert:cg,background_frag:hg,backgroundCube_vert:ug,backgroundCube_frag:dg,cube_vert:fg,cube_frag:pg,depth_vert:mg,depth_frag:gg,distance_vert:xg,distance_frag:_g,equirect_vert:yg,equirect_frag:vg,linedashed_vert:bg,linedashed_frag:Mg,meshbasic_vert:Sg,meshbasic_frag:wg,meshlambert_vert:Tg,meshlambert_frag:Eg,meshmatcap_vert:Ag,meshmatcap_frag:Cg,meshnormal_vert:Rg,meshnormal_frag:Pg,meshphong_vert:Ig,meshphong_frag:Dg,meshphysical_vert:Lg,meshphysical_frag:Ng,meshtoon_vert:Ug,meshtoon_frag:Fg,points_vert:Og,points_frag:Bg,shadow_vert:kg,shadow_frag:zg,sprite_vert:Hg,sprite_frag:Gg},Te={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new He(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new He(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},ci={basic:{uniforms:mn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:mn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new $e(0)},envMapIntensity:{value:1}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:mn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:mn([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:mn([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new $e(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:mn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:mn([Te.points,Te.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:mn([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:mn([Te.common,Te.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:mn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:mn([Te.sprite,Te.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distance:{uniforms:mn([Te.common,Te.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distance_vert,fragmentShader:je.distance_frag},shadow:{uniforms:mn([Te.lights,Te.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};ci.physical={uniforms:mn([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new He(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ge},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new He},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new He},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var xl={r:0,b:0,g:0},Vg=new xt,qd=new Ge;qd.set(-1,0,0,0,1,0,0,0,1);function Wg(n,e,t,i,s,r){let o=new $e(0),a=s===!0?0:1,l,c,h=null,d=0,u=null;function f(b){let A=b.isScene===!0?b.background:null;if(A&&A.isTexture){let S=b.backgroundBlurriness>0;A=e.get(A,S)}return A}function x(b){let A=!1,S=f(b);S===null?m(o,a):S&&S.isColor&&(m(S,1),A=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(b,A){let S=f(A);S&&S.isCubeTexture?(c===void 0&&(c=new ct(new ri(1,1,1),new oi({name:"BackgroundCubeMaterial",uniforms:ps(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,T,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Vg.makeRotationFromEuler(A.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(qd),c.material.toneMapped=tt.getTransfer(S.colorSpace)!==pt,(h!==S||d!==S.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=S,d=S.version,u=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new ct(new qi(2,2),new oi({name:"BackgroundMaterial",uniforms:ps(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=tt.getTransfer(S.colorSpace)!==pt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||d!==S.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=S,d=S.version,u=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function m(b,A){b.getRGB(xl,th(n)),t.buffers.color.setClear(xl.r,xl.g,xl.b,A,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,A=1){o.set(b),a=A,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,m(o,a)},render:x,addToRenderList:v,dispose:p}}function Xg(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(O,V,K,D,R){let L=!1,U=d(O,D,K,V);r!==U&&(r=U,c(r.object)),L=f(O,D,K,R),L&&x(O,D,K,R),R!==null&&e.update(R,n.ELEMENT_ARRAY_BUFFER),(L||o)&&(o=!1,S(O,V,K,D),R!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(R).buffer))}function l(){return n.createVertexArray()}function c(O){return n.bindVertexArray(O)}function h(O){return n.deleteVertexArray(O)}function d(O,V,K,D){let R=D.wireframe===!0,L=i[V.id];L===void 0&&(L={},i[V.id]=L);let U=O.isInstancedMesh===!0?O.id:0,Z=L[U];Z===void 0&&(Z={},L[U]=Z);let G=Z[K.id];G===void 0&&(G={},Z[K.id]=G);let q=G[R];return q===void 0&&(q=u(l()),G[R]=q),q}function u(O){let V=[],K=[],D=[];for(let R=0;R<t;R++)V[R]=0,K[R]=0,D[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:K,attributeDivisors:D,object:O,attributes:{},index:null}}function f(O,V,K,D){let R=r.attributes,L=V.attributes,U=0,Z=K.getAttributes();for(let G in Z)if(Z[G].location>=0){let Q=R[G],le=L[G];if(le===void 0&&(G==="instanceMatrix"&&O.instanceMatrix&&(le=O.instanceMatrix),G==="instanceColor"&&O.instanceColor&&(le=O.instanceColor)),Q===void 0||Q.attribute!==le||le&&Q.data!==le.data)return!0;U++}return r.attributesNum!==U||r.index!==D}function x(O,V,K,D){let R={},L=V.attributes,U=0,Z=K.getAttributes();for(let G in Z)if(Z[G].location>=0){let Q=L[G];Q===void 0&&(G==="instanceMatrix"&&O.instanceMatrix&&(Q=O.instanceMatrix),G==="instanceColor"&&O.instanceColor&&(Q=O.instanceColor));let le={};le.attribute=Q,Q&&Q.data&&(le.data=Q.data),R[G]=le,U++}r.attributes=R,r.attributesNum=U,r.index=D}function v(){let O=r.newAttributes;for(let V=0,K=O.length;V<K;V++)O[V]=0}function m(O){p(O,0)}function p(O,V){let K=r.newAttributes,D=r.enabledAttributes,R=r.attributeDivisors;K[O]=1,D[O]===0&&(n.enableVertexAttribArray(O),D[O]=1),R[O]!==V&&(n.vertexAttribDivisor(O,V),R[O]=V)}function b(){let O=r.newAttributes,V=r.enabledAttributes;for(let K=0,D=V.length;K<D;K++)V[K]!==O[K]&&(n.disableVertexAttribArray(K),V[K]=0)}function A(O,V,K,D,R,L,U){U===!0?n.vertexAttribIPointer(O,V,K,R,L):n.vertexAttribPointer(O,V,K,D,R,L)}function S(O,V,K,D){v();let R=D.attributes,L=K.getAttributes(),U=V.defaultAttributeValues;for(let Z in L){let G=L[Z];if(G.location>=0){let q=R[Z];if(q===void 0&&(Z==="instanceMatrix"&&O.instanceMatrix&&(q=O.instanceMatrix),Z==="instanceColor"&&O.instanceColor&&(q=O.instanceColor)),q!==void 0){let Q=q.normalized,le=q.itemSize,be=e.get(q);if(be===void 0)continue;let J=be.buffer,he=be.type,Se=be.bytesPerElement,De=he===n.INT||he===n.UNSIGNED_INT||q.gpuType===La;if(q.isInterleavedBufferAttribute){let pe=q.data,Fe=pe.isInterleavedBuffer===!0?pe.stride:pe.itemSize,_t=q.offset;if(pe.isInstancedInterleavedBuffer||pe.isInstancedBufferAttribute){for(let Oe=0;Oe<G.locationSize;Oe++)p(G.location+Oe,pe.meshPerAttribute);O.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let Oe=0;Oe<G.locationSize;Oe++)m(G.location+Oe);n.bindBuffer(n.ARRAY_BUFFER,J);for(let Oe=0;Oe<G.locationSize;Oe++)A(G.location+Oe,le/G.locationSize,he,Q,Fe*Se,(_t+le/G.locationSize*Oe)*Se,De)}else{if(q.isInstancedBufferAttribute){for(let pe=0;pe<G.locationSize;pe++)p(G.location+pe,q.meshPerAttribute);O.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let pe=0;pe<G.locationSize;pe++)m(G.location+pe);n.bindBuffer(n.ARRAY_BUFFER,J);for(let pe=0;pe<G.locationSize;pe++)A(G.location+pe,le/G.locationSize,he,Q,le*Se,le/G.locationSize*pe*Se,De)}}else if(U!==void 0){let Q=U[Z];if(Q!==void 0)switch(Q.length){case 2:n.vertexAttrib2fv(G.location,Q);break;case 3:n.vertexAttrib3fv(G.location,Q);break;case 4:n.vertexAttrib4fv(G.location,Q);break;default:n.vertexAttrib1fv(G.location,Q)}}}}b()}function E(){F();for(let O in i){let V=i[O];for(let K in V){let D=V[K];for(let R in D){let L=D[R];for(let U in L)h(L[U].object),delete L[U];delete D[R]}}delete i[O]}}function T(O){if(i[O.id]===void 0)return;let V=i[O.id];for(let K in V){let D=V[K];for(let R in D){let L=D[R];for(let U in L)h(L[U].object),delete L[U];delete D[R]}}delete i[O.id]}function g(O){for(let V in i){let K=i[V];for(let D in K){let R=K[D];if(R[O.id]===void 0)continue;let L=R[O.id];for(let U in L)h(L[U].object),delete L[U];delete R[O.id]}}}function M(O){for(let V in i){let K=i[V],D=O.isInstancedMesh===!0?O.id:0,R=K[D];if(R!==void 0){for(let L in R){let U=R[L];for(let Z in U)h(U[Z].object),delete U[Z];delete R[L]}delete K[D],Object.keys(K).length===0&&delete i[V]}}}function F(){C(),o=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:F,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:M,releaseStatesOfProgram:g,initAttributes:v,enableAttribute:m,disableUnusedAttributes:b}}function qg(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Yg(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==Zn&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let M=g===Yn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==Tn&&g!==qn&&!M&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(ke("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:A,maxFragmentUniforms:S,maxSamples:E,samples:T}}function Zg(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Hn,a=new Ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let x=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,p=n.get(d);if(!s||x===null||x.length===0||r&&!m)r?h(null):c();else{let b=r?0:i,A=b*4,S=p.clippingState||null;l.value=S,S=h(x,u,A,f);for(let E=0;E!==A;++E)S[E]=t[E];p.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,u,f,x){let v=d!==null?d.length:0,m=null;if(v!==0){if(m=l.value,x!==!0||m===null){let p=f+v*4,b=u.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let A=0,S=f;A!==v;++A,S+=4)o.copy(d[A]).applyMatrix4(b,a),o.normal.toArray(m,S),m[S+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}var io=class extends bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Or(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ri(5,5,5),r=new oi({name:"CubemapFromEquirect",uniforms:ps(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ln,blending:hs});r.uniforms.tEquirect.value=t;let o=new ct(s,r),a=t.minFilter;return t.minFilter===Ri&&(t.minFilter=an),new Qs(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},wd=256,Jg=3,$g=20,Yd=256,Zd=16,Kg=3,jg=new H,Qg=new $e,yl=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Qs(1,10,null),this._boxMesh=new ct(new ri(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=jg}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,x=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(Qg));let m=new Qs(i,s,h);return m.position.copy(a),m.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=x,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ad(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ed(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(wd,Kc(e))}_fromTexture(e,t){e.mapping===ds||e.mapping===ir?this._setSize(e.image.length===0?wd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Td(e,!1,!1),i=Math.log2(e)-Jg;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Td(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ds||e.mapping===ir?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ad()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ed()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ex(),this._integrationMaterial=tx());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Zd);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-Kg)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Yd*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=nx());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function Td(n,e,t){return new io(n,{minFilter:Ri,generateMipmaps:e,type:Yn,colorSpace:cs,depthBuffer:t})}function so(n,e,t){return new oi({name:n,uniforms:e,vertexShader:je.cube_vert,fragmentShader:t,side:ln,blending:hs,depthTest:!1,depthWrite:!1})}function ex(){return so("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Yd}u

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
	`)}function tx(){return so("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Zd}},`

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
	`)}function nx(){return so("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${$g}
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
	`)}function Ed(){return so("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ad(){return so("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ix(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Pa||f===Ia)if(e.has(u)){let x=e.get(u).texture;return a(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let v=new io(x.height);return v.fromEquirectangularTexture(n,u),e.set(u,v),u.addEventListener("dispose",c),a(v.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,x=f===Pa||f===Ia,v=f===ds||f===ir;if(x||v){let m=t.get(u),p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return i===null&&(i=new yl(n)),m=x?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let b=u.image;return x&&b&&b.height>0||v&&b&&l(b)?(i===null&&(i=new yl(n)),m=x?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,f){return f===Pa?u.mapping=ds:f===Ia&&(u.mapping=ir),u}function l(u){let f=0,x=6;for(let v=0;v<x;v++)u[v]!==void 0&&f++;return f===x}function c(u){let f=u.target;f.removeEventListener("dispose",c);let x=e.get(f);x!==void 0&&(e.delete(f),x.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let x=t.get(f);x!==void 0&&(t.delete(f),x.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function sx(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Mr("WebGLRenderer: "+i+" extension not supported."),s}}}function rx(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(x=>delete s[x]);function a(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(let m in x.attributes)e.remove(x.attributes[m]);x.removeEventListener("dispose",a),delete s[x.id],o.unregister(x);let v=r.get(x);v&&(e.remove(v),r.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function c(x,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function h(x){let v=x.attributes;for(let m in v)e.update(v[m],n.ARRAY_BUFFER)}function d(x){let v=x.index,m=x.attributes.position,p=0;if(m===void 0)return;let b=v!==null?v.array.length:m.array.length/3-1,A=m.count>=65535?Lr:Dr,S=new A(Math.ceil(b/3)*6,1),E=S.array;if(v!==null){let g=v.array;p=v.version;for(let M=0,F=0;M<b;M+=3){let C=g[M+0],O=g[M+1],V=g[M+2];E[F++]=C,E[F++]=O,E[F++]=O,E[F++]=V,E[F++]=V,E[F++]=C}}else{p=m.version;for(let g=0,M=0;g<b;g+=3){let F=g+0,C=g+1,O=g+2;E[M++]=F,E[M++]=C,E[M++]=C,E[M++]=O,E[M++]=O,E[M++]=F}}S.version=p;let T=r.get(x);T&&e.remove(T),r.set(x,S)}function u(x){let v=r.get(x);if(v){let m=x.index;m!==null&&v.version<m.version&&d(x)}else d(x);return r.get(x)}function f(){for(let x in s){let v=s[x].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function ox(n,e,t){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){n.drawElements(i,u,r,d*o),t.update(u,i,1)}function c(d,u,f){f!==0&&(n.drawElementsInstanced(i,u,r,d*o,f),t.update(u,i,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let v=0;for(let m=0;m<f;m++)v+=u[m];t.update(v,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function ax(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:ze("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function lx(n,e,t){let i=new WeakMap,s=new Ct;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==d){let F=function(){g.dispose(),i.delete(a),a.removeEventListener("dispose",F)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],A=0;f===!0&&(A=1),x===!0&&(A=2),v===!0&&(A=3);let S=a.attributes.position.count*A,E=1;S>e.maxTextureSize&&(E=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let T=new Float32Array(S*E*4*d),g=new Rr(T,S,E,d);g.type=qn,g.needsUpdate=!0;let M=A*4;for(let C=0;C<d;C++){let O=m[C],V=p[C],K=b[C],D=S*E*4*C;for(let R=0;R<O.count;R++){let L=R*M;f===!0&&(s.fromBufferAttribute(O,R),T[D+L+0]=s.x,T[D+L+1]=s.y,T[D+L+2]=s.z,T[D+L+3]=0),x===!0&&(s.fromBufferAttribute(V,R),T[D+L+4]=s.x,T[D+L+5]=s.y,T[D+L+6]=s.z,T[D+L+7]=0),v===!0&&(s.fromBufferAttribute(K,R),T[D+L+8]=s.x,T[D+L+9]=s.y,T[D+L+10]=s.z,T[D+L+11]=K.itemSize===4?s.w:1)}}u={count:d,texture:g,size:new He(S,E)},i.set(a,u),a.addEventListener("dispose",F)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let x=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function cx(n,e,t,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var hx={[Pc]:"LINEAR_TONE_MAPPING",[Ic]:"REINHARD_TONE_MAPPING",[Dc]:"CINEON_TONE_MAPPING",[Lc]:"ACES_FILMIC_TONE_MAPPING",[Uc]:"AGX_TONE_MAPPING",[Fc]:"NEUTRAL_TONE_MAPPING",[Nc]:"CUSTOM_TONE_MAPPING"};function ux(n,e,t,i,s,r){let o=new bn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new wn;h.setAttribute("position",new bt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new bt([0,2,0,0,2,0],2));let d=new fa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ct(h,d),f=new Xr(-1,1,1,-1,0,1),x=null,v=null,m=!1,p,b=null,A=[],S=!1;this.setSize=function(E,T){o.setSize(E,T),a!==null&&a.setSize(E,T),l!==null&&l.setSize(E,T);for(let g=0;g<A.length;g++){let M=A[g];M.setSize&&M.setSize(E,T)}},this.setEffects=function(E){A=E,S=A.length>0&&A[0].isRenderPass===!0;let T=o.width,g=o.height;A.length>0&&a===null&&(a=new bn(T,g,{type:Yn,depthBuffer:!1,stencilBuffer:!1}),l=new bn(T,g,{type:Yn,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&A.some(F=>F.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&c===null&&(c=new Ci(T,g),r===!0&&(c.format=Pi,c.type=fs)),o.dispose(),o.depthTexture=M?c:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let F=0;F<A.length;F++){let C=A[F];C.setSize&&C.setSize(T,g),M&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(E,T){if(m||E.toneMapping===ai&&A.length===0)return!1;if(b=T,T!==null){let g=T.width,M=T.height;(o.width!==g||o.height!==M)&&this.setSize(g,M)}return S===!1&&E.setRenderTarget(o),p=E.toneMapping,E.toneMapping=ai,!0},this.hasRenderPass=function(){return S},this.end=function(E,T){E.toneMapping=p,m=!0;let g=o,M=a;for(let F=0;F<A.length;F++){let C=A[F];C.enabled!==!1&&(C.render(E,M,g,T),C.needsSwap!==!1&&(g=M,M=M===a?l:a))}if(x!==E.outputColorSpace||v!==E.toneMapping){x=E.outputColorSpace,v=E.toneMapping,d.defines={},tt.getTransfer(x)===pt&&(d.defines.SRGB_TRANSFER="");let F=hx[v];F&&(d.defines[F]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=g.texture,E.setRenderTarget(b),E.render(u,f),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var Jd=new vn,$d=new Ci(1,1),Kd=new Br(1),jd=new Rr,Qd=new ca,ef=new Or,Cd=[],Rd=[],Pd=new Float32Array(16),Id=new Float32Array(9),Dd=new Float32Array(4);function or(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Cd[s];if(r===void 0&&(r=new Float32Array(s),Cd[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function $t(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Kt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function bl(n,e){let t=Rd[e];t===void 0&&(t=new Int32Array(e),Rd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function dx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function fx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2fv(this.addr,e),Kt(t,e)}}function px(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;n.uniform3fv(this.addr,e),Kt(t,e)}}function mx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4fv(this.addr,e),Kt(t,e)}}function gx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Kt(t,e)}else{if($t(t,i))return;Dd.set(i),n.uniformMatrix2fv(this.addr,!1,Dd),Kt(t,i)}}function xx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Kt(t,e)}else{if($t(t,i))return;Id.set(i),n.uniformMatrix3fv(this.addr,!1,Id),Kt(t,i)}}function _x(n,e){let t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Kt(t,e)}else{if($t(t,i))return;Pd.set(i),n.uniformMatrix4fv(this.addr,!1,Pd),Kt(t,i)}}function yx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function vx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2iv(this.addr,e),Kt(t,e)}}function bx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;n.uniform3iv(this.addr,e),Kt(t,e)}}function Mx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4iv(this.addr,e),Kt(t,e)}}function Sx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function wx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2uiv(this.addr,e),Kt(t,e)}}function Tx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;n.uniform3uiv(this.addr,e),Kt(t,e)}}function Ex(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4uiv(this.addr,e),Kt(t,e)}}function Ml(n){return n.version===0&&(n.compareFunction=Yc,n.needsUpdate=!0),n}function Ax(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Ml($d):r=Jd,t.setTexture2D(e||r,s)}function Cx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Qd,s)}function Rx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Ml(Kd):r=ef,t.setTextureCube(e||r,s)}function Px(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||jd,s)}function Ix(n){switch(n){case 5126:return dx;case 35664:return fx;case 35665:return px;case 35666:return mx;case 35674:return gx;case 35675:return xx;case 35676:return _x;case 5124:case 35670:return yx;case 35667:case 35671:return vx;case 35668:case 35672:return bx;case 35669:case 35673:return Mx;case 5125:return Sx;case 36294:return wx;case 36295:return Tx;case 36296:return Ex;case 35678:case 36198:case 36298:case 36306:case 35682:return Ax;case 35679:case 36299:case 36307:return Cx;case 35680:case 36300:case 36308:case 36293:return Rx;case 36289:case 36303:case 36311:case 36292:return Px}}function Dx(n,e){n.uniform1fv(this.addr,e)}function Lx(n,e){let t=or(e,this.size,2);n.uniform2fv(this.addr,t)}function Nx(n,e){let t=or(e,this.size,3);n.uniform3fv(this.addr,t)}function Ux(n,e){let t=or(e,this.size,4);n.uniform4fv(this.addr,t)}function Fx(n,e){let t=or(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Ox(n,e){let t=or(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Bx(n,e){let t=or(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function kx(n,e){n.uniform1iv(this.addr,e)}function zx(n,e){n.uniform2iv(this.addr,e)}function Hx(n,e){n.uniform3iv(this.addr,e)}function Gx(n,e){n.uniform4iv(this.addr,e)}function Vx(n,e){n.uniform1uiv(this.addr,e)}function Wx(n,e){n.uniform2uiv(this.addr,e)}function Xx(n,e){n.uniform3uiv(this.addr,e)}function qx(n,e){n.uniform4uiv(this.addr,e)}function Yx(n,e,t){let i=this.cache,s=e.length,r=bl(t,s);$t(i,r)||(n.uniform1iv(this.addr,r),Kt(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Ml($d):o=Jd;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Zx(n,e,t){let i=this.cache,s=e.length,r=bl(t,s);$t(i,r)||(n.uniform1iv(this.addr,r),Kt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Qd,r[o])}function Jx(n,e,t){let i=this.cache,s=e.length,r=bl(t,s);$t(i,r)||(n.uniform1iv(this.addr,r),Kt(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Ml(Kd):o=ef;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function $x(n,e,t){let i=this.cache,s=e.length,r=bl(t,s);$t(i,r)||(n.uniform1iv(this.addr,r),Kt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||jd,r[o])}function Kx(n){switch(n){case 5126:return Dx;case 35664:return Lx;case 35665:return Nx;case 35666:return Ux;case 35674:return Fx;case 35675:return Ox;case 35676:return Bx;case 5124:case 35670:return kx;case 35667:case 35671:return zx;case 35668:case 35672:return Hx;case 35669:case 35673:return Gx;case 5125:return Vx;case 36294:return Wx;case 36295:return Xx;case 36296:return qx;case 35678:case 36198:case 36298:case 36306:case 35682:return Yx;case 35679:case 36299:case 36307:return Zx;case 35680:case 36300:case 36308:case 36293:return Jx;case 36289:case 36303:case 36311:case 36292:return $x}}var dh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Ix(t.type)}},fh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Kx(t.type)}},ph=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},hh=/(\w+)(\])?(\[|\.)?/g;function Ld(n,e){n.seq.push(e),n.map[e.id]=e}function jx(n,e,t){let i=n.name,s=i.length;for(hh.lastIndex=0;;){let r=hh.exec(i),o=hh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Ld(t,c===void 0?new dh(a,n,e):new fh(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new ph(a),Ld(t,d)),t=d}}}var rr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);jx(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Nd(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Qx=37297,e_=0;function t_(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Ud=new Ge;function n_(n){tt._getMatrix(Ud,tt.workingColorSpace,n);let e=`mat3( ${Ud.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(n)){case Er:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Fd(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+t_(n.getShaderSource(e),a)}else return r}function i_(n,e){let t=n_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var s_={[Pc]:"Linear",[Ic]:"Reinhard",[Dc]:"Cineon",[Lc]:"ACESFilmic",[Uc]:"AgX",[Fc]:"Neutral",[Nc]:"Custom"};function r_(n,e){let t=s_[e];return t===void 0?(ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var _l=new H;function o_(){tt.getLuminanceCoefficients(_l);let n=_l.x.toFixed(4),e=_l.y.toFixed(4),t=_l.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function a_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(no).join(`
`)}function l_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function c_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function no(n){return n!==""}function Od(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Bd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var h_=/^[ \t]*#include +<([\w\d./]+)>/gm;function mh(n){return n.replace(h_,u_)}function u_(n,e){let t=je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return mh(t)}var d_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kd(n){return n.replace(d_,f_)}function f_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zd(n){let e=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var p_={[Yr]:"SHADOWMAP_TYPE_PCF",[tr]:"SHADOWMAP_TYPE_VSM"};function m_(n){return p_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var g_={[ir]:"ENVMAP_MODE_REFRACTION"};function x_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":g_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var __={[Ra]:"ENVMAP_BLENDING_MULTIPLY",[sd]:"ENVMAP_BLENDING_MIX",[rd]:"ENVMAP_BLENDING_ADD"};function y_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":__[n.combine]||"ENVMAP_BLENDING_NONE"}function v_(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=m_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=x_(t),d=y_(t),u=a_(t),f=l_(r),x=s.createProgram(),v,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(no).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(no).join(`
`),m.length>0&&(m+=`
`)):(v=[zd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(no).join(`
`),m=[zd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ai?"#define TONE_MAPPING":"",t.toneMapping!==ai?je.tonemapping_pars_fragment:"",t.toneMapping!==ai?r_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,i_("linearToOutputTexel",t.outputColorSpace),o_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(no).join(`
`)),o=mh(o),o=Od(o,t),o=Bd(o,t),a=mh(a),a=Od(a,t),a=Bd(a,t),o=kd(o),a=kd(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===Jc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Jc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=p+v+o,A=p+m+a,S=Nd(s,s.VERTEX_SHADER,b),E=Nd(s,s.FRAGMENT_SHADER,A);s.attachShader(x,S),s.attachShader(x,E),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(C){if(n.debug.checkShaderErrors){let O=s.getProgramInfoLog(x)||"",V=s.getShaderInfoLog(S)||"",K=s.getShaderInfoLog(E)||"",D=O.trim(),R=V.trim(),L=K.trim(),U=!0,Z=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,S,E);else{let G=Fd(s,S,"vertex"),q=Fd(s,E,"fragment");ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+G+`
`+q)}else D!==""?ke("WebGLProgram: Program Info Log:",D):(R===""||L==="")&&(Z=!1);Z&&(C.diagnostics={runnable:U,programLog:D,vertexShader:{log:R,prefix:v},fragmentShader:{log:L,prefix:m}})}s.deleteShader(S),s.deleteShader(E),g=new rr(s,x),M=c_(s,x)}let g;this.getUniforms=function(){return g===void 0&&T(this),g};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(x,Qx)),F},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=e_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=E,this}var b_=0,gh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new xh(e),t.set(e,i)),i}},xh=class{constructor(e){this.id=b_++,this.code=e,this.usedTimes=0}};function M_(n){return n===ji||n===Qr||n===eo}function S_(n,e,t,i,s,r){let o=new qs,a=new gh,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return l.add(g),g===0?"uv":`uv${g}`}function x(g,M,F,C,O,V){let K=C.fog,D=O.geometry,R=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?C.environment:null,L=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,U=e.get(g.envMap||R,L),Z=u[g.type],G=i.precision;g.precision!==null&&(G=i.getMaxPrecision(g.precision),G!==g.precision&&ke("WebGLProgram.getParameters:",g.precision,"not supported, using",G,"instead."));let q=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,Q=q!==void 0?q.length:0,le=0;D.morphAttributes.position!==void 0&&(le=1),D.morphAttributes.normal!==void 0&&(le=2),D.morphAttributes.color!==void 0&&(le=3);let be,J,he,Se;if(Z){let we=ci[Z];be=we.vertexShader,J=we.fragmentShader}else{be=g.vertexShader,J=g.fragmentShader;let we=a.getVertexShaderStage(g),gt=a.getFragmentShaderStage(g);a.update(g,we,gt),he=we.id,Se=gt.id}let De=n.getRenderTarget(),pe=n.state.buffers.depth.getReversed(),Fe=O.isInstancedMesh===!0,_t=O.isBatchedMesh===!0,Oe=!!g.map,Ze=!!g.matcap,ft=!!U,Qe=ft&&U.isPMREMTexture===!0,zt=!!g.aoMap,Ut=!!g.lightMap,Sn=!!g.bumpMap&&g.wireframe===!1,Rt=!!g.normalMap,ei=!!g.displacementMap,Qt=!!g.emissiveMap,Pn=!!g.metalnessMap,In=!!g.roughnessMap,Dn=g.anisotropy>0,z=g.clearcoat>0,Ln=g.diffuseRoughness>0,Et=g.dispersion>0,At=g.retroreflectivity>0,Me=g.iridescence>0,Yt=g.sheen>0,Be=g.transmission>0,Ve=Dn&&!!g.anisotropyMap,w=z&&!!g.clearcoatMap,_=z&&!!g.clearcoatNormalMap,X=z&&!!g.clearcoatRoughnessMap,oe=Ln&&!!g.diffuseRoughnessMap,se=Me&&!!g.iridescenceMap,de=Me&&!!g.iridescenceThicknessMap,ye=Yt&&!!g.sheenColorMap,te=Yt&&!!g.sheenRoughnessMap,ne=!!g.specularMap,me=!!g.specularColorMap,P=!!g.specularIntensityMap,ie=Be&&!!g.transmissionMap,ee=Be&&!!g.thicknessMap,ge=!!g.gradientMap,ue=!!g.alphaMap,fe=g.alphaTest>0,Ne=!!g.alphaHash,Ke=!!g.extensions,ce=ai;g.toneMapped&&(De===null||De.isXRRenderTarget===!0)&&(ce=n.toneMapping);let Ue=Qe?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,Je={shaderID:Z,shaderType:g.type,shaderName:g.name,vertexShader:be,fragmentShader:J,defines:g.defines,customVertexShaderID:he,customFragmentShaderID:Se,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:G,batching:_t,batchingColor:_t&&O._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&O.instanceColor!==null,instancingMorph:Fe&&O.morphTexture!==null,outputColorSpace:De===null?n.outputColorSpace:De.isXRRenderTarget===!0?De.texture.colorSpace:tt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Oe,matcap:Ze,envMap:ft,envMapMode:ft&&U.mapping,envMapPMREM:Qe,envMapMaxLod:Qe?Ue.length-1:null,envMapSize:Qe?Ue[0].width:null,aoMap:zt,lightMap:Ut,bumpMap:Sn,normalMap:Rt,displacementMap:ei,emissiveMap:Qt,normalMapObjectSpace:Rt&&g.normalMapType===ld,normalMapTangentSpace:Rt&&g.normalMapType===ml,packedNormalMap:Rt&&g.normalMapType===ml&&M_(g.normalMap.format),metalnessMap:Pn,roughnessMap:In,anisotropy:Dn,anisotropyMap:Ve,clearcoat:z,clearcoatMap:w,clearcoatNormalMap:_,clearcoatRoughnessMap:X,diffuseRoughness:Ln,diffuseRoughnessMap:oe,dispersion:Et,retroreflection:At,iridescence:Me,iridescenceMap:se,iridescenceThicknessMap:de,sheen:Yt,sheenColorMap:ye,sheenRoughnessMap:te,specularMap:ne,specularColorMap:me,specularIntensityMap:P,transmission:Be,transmissionMap:ie,thicknessMap:ee,gradientMap:ge,opaque:g.transparent===!1&&g.blending===nr&&g.alphaToCoverage===!1,alphaMap:ue,alphaTest:fe,alphaHash:Ne,combine:g.combine,mapUv:Oe&&f(g.map.channel),aoMapUv:zt&&f(g.aoMap.channel),lightMapUv:Ut&&f(g.lightMap.channel),bumpMapUv:Sn&&f(g.bumpMap.channel),normalMapUv:Rt&&f(g.normalMap.channel),displacementMapUv:ei&&f(g.displacementMap.channel),emissiveMapUv:Qt&&f(g.emissiveMap.channel),metalnessMapUv:Pn&&f(g.metalnessMap.channel),roughnessMapUv:In&&f(g.roughnessMap.channel),anisotropyMapUv:Ve&&f(g.anisotropyMap.channel),clearcoatMapUv:w&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:_&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:se&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:de&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:te&&f(g.sheenRoughnessMap.channel),specularMapUv:ne&&f(g.specularMap.channel),specularColorMapUv:me&&f(g.specularColorMap.channel),specularIntensityMapUv:P&&f(g.specularIntensityMap.channel),transmissionMapUv:ie&&f(g.transmissionMap.channel),thicknessMapUv:ee&&f(g.thicknessMap.channel),alphaMapUv:ue&&f(g.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Rt||Dn),vertexNormals:!!D.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!D.attributes.uv&&(Oe||ue),fog:!!K,useFog:g.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||D.attributes.normal===void 0&&Rt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:pe,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:le,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:V.filter(we=>we.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&F.length>0,shadowMapType:n.shadowMap.type,toneMapping:ce,decodeVideoTexture:Oe&&g.map.isVideoTexture===!0&&tt.getTransfer(g.map.colorSpace)===pt,decodeVideoTextureEmissive:Qt&&g.emissiveMap.isVideoTexture===!0&&tt.getTransfer(g.emissiveMap.colorSpace)===pt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===cn,flipSided:g.side===ln,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Ke&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&g.extensions.multiDraw===!0||_t)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Je.vertexUv1s=l.has(1),Je.vertexUv2s=l.has(2),Je.vertexUv3s=l.has(3),l.clear(),Je}function v(g){let M=[];if(g.shaderID?M.push(g.shaderID):(M.push(g.customVertexShaderID),M.push(g.customFragmentShaderID)),g.defines!==void 0)for(let F in g.defines)M.push(F),M.push(g.defines[F]);return g.isRawShaderMaterial===!1&&(m(M,g),p(M,g),M.push(n.outputColorSpace)),M.push(g.customProgramCacheKey),M.join()}function m(g,M){g.push(M.precision),g.push(M.outputColorSpace),g.push(M.envMapMode),g.push(M.envMapPMREM),g.push(M.envMapMaxLod),g.push(M.envMapSize),g.push(M.mapUv),g.push(M.alphaMapUv),g.push(M.lightMapUv),g.push(M.aoMapUv),g.push(M.bumpMapUv),g.push(M.normalMapUv),g.push(M.displacementMapUv),g.push(M.emissiveMapUv),g.push(M.metalnessMapUv),g.push(M.roughnessMapUv),g.push(M.anisotropyMapUv),g.push(M.clearcoatMapUv),g.push(M.clearcoatNormalMapUv),g.push(M.clearcoatRoughnessMapUv),g.push(M.diffuseRoughnessMapUv),g.push(M.iridescenceMapUv),g.push(M.iridescenceThicknessMapUv),g.push(M.sheenColorMapUv),g.push(M.sheenRoughnessMapUv),g.push(M.specularMapUv),g.push(M.specularColorMapUv),g.push(M.specularIntensityMapUv),g.push(M.transmissionMapUv),g.push(M.thicknessMapUv),g.push(M.combine),g.push(M.fogExp2),g.push(M.sizeAttenuation),g.push(M.morphTargetsCount),g.push(M.numSunLights),g.push(M.numDirLights),g.push(M.numPointLights),g.push(M.numSpotLights),g.push(M.numSpotLightMaps),g.push(M.numHemiLights),g.push(M.numRectAreaLights),g.push(M.numSunLightShadows),g.push(M.numDirLightShadows),g.push(M.numPointLightShadows),g.push(M.numSpotLightShadows),g.push(M.numSpotLightShadowsWithMaps),g.push(M.numLightProbes),g.push(M.numLightProbeGrids),g.push(M.shadowMapType),g.push(M.toneMapping),g.push(M.numClippingPlanes),g.push(M.numClipIntersection),g.push(M.depthPacking)}function p(g,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function b(g){let M=u[g.type],F;if(M){let C=ci[M];F=bd.clone(C.uniforms)}else F=g.uniforms;return F}function A(g,M){let F=h.get(M);return F!==void 0?++F.usedTimes:(F=new v_(n,M,g,s),c.push(F),h.set(M,F)),F}function S(g){if(--g.usedTimes===0){let M=c.indexOf(g);c[M]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function E(g){a.remove(g)}function T(){a.dispose()}return{getParameters:x,getProgramCacheKey:v,getUniforms:b,acquireProgram:A,releaseProgram:S,releaseShaderCache:E,programs:c,dispose:T}}function w_(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function T_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Hd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Gd(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,x,v,m,p){let b=n[e];return b===void 0?(b={id:u.id,object:u,geometry:f,material:x,materialVariant:o(u),groupOrder:v,renderOrder:u.renderOrder,z:m,group:p},n[e]=b):(b.id=u.id,b.object=u,b.geometry=f,b.material=x,b.materialVariant=o(u),b.groupOrder=v,b.renderOrder=u.renderOrder,b.z=m,b.group=p),e++,b}function l(u,f,x,v,m,p,b){b.reversedDepth===!0&&(m=-m);let A=a(u,f,x,v,m,p);x.transmission>0?i.push(A):x.transparent===!0?s.push(A):t.push(A)}function c(u,f,x,v,m,p){let b=a(u,f,x,v,m,p);x.transmission>0?i.unshift(b):x.transparent===!0?s.unshift(b):t.unshift(b)}function h(u,f){t.length>1&&t.sort(u||T_),i.length>1&&i.sort(f||Hd),s.length>1&&s.sort(f||Hd)}function d(){for(let u=e,f=n.length;u<f;u++){let x=n[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function E_(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Gd,n.set(i,[o])):s>=r.length?(o=new Gd,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function A_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new H,color:new $e};break;case"SpotLight":t={position:new H,direction:new H,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new H,halfWidth:new H,halfHeight:new H};break}return n[e.id]=t,t}}}function C_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var R_=0;function P_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function I_(n){let e=new A_,t=C_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new H);let s=new H,r=new xt,o=new xt;function a(c){let h=0,d=0,u=0;for(let V=0;V<9;V++)i.probe[V].set(0,0,0);let f=0,x=0,v=0,m=0,p=0,b=0,A=0,S=0,E=0,T=0,g=0,M=0,F=0,C=0;c.sort(P_);for(let V=0,K=c.length;V<K;V++){let D=c[V],R=D.color,L=D.intensity,U=D.distance,Z=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===ji?Z=D.shadow.map.texture:Z=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=R.r*L,d+=R.g*L,u+=R.b*L;else if(D.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(D.sh.coefficients[G],L);C++}else if(D.isSunLight){let G=e.get(D);if(G.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let q=D.shadow,Q=t.get(D);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[x]=Q,i.sunShadowMap[x]=Z;let le=q.getViewportCount();for(let be=0;be<le;be++)i.sunShadowMatrix[v+be]=q.getMatrix(be),i.sunShadowCascade[v+be]=q._cascadeData[be];v+=le,x++}i.sun[f]=G,f++}else if(D.isDirectionalLight){let G=e.get(D);if(G.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let q=D.shadow,Q=t.get(D);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,i.directionalShadow[m]=Q,i.directionalShadowMap[m]=Z,i.directionalShadowMatrix[m]=D.shadow.matrix,E++}i.directional[m]=G,m++}else if(D.isSpotLight){let G=e.get(D);G.position.setFromMatrixPosition(D.matrixWorld),G.color.copy(R).multiplyScalar(L),G.distance=U,G.coneCos=Math.cos(D.angle),G.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),G.decay=D.decay,i.spot[b]=G;let q=D.shadow;if(D.map&&(i.spotLightMap[M]=D.map,M++,q.updateMatrices(D),D.castShadow&&F++),i.spotLightMatrix[b]=q.matrix,D.castShadow){let Q=t.get(D);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,i.spotShadow[b]=Q,i.spotShadowMap[b]=Z,g++}b++}else if(D.isRectAreaLight){let G=e.get(D);G.color.copy(R).multiplyScalar(L),G.halfWidth.set(D.width*.5,0,0),G.halfHeight.set(0,D.height*.5,0),i.rectArea[A]=G,A++}else if(D.isPointLight){let G=e.get(D);if(G.color.copy(D.color).multiplyScalar(D.intensity),G.distance=D.distance,G.decay=D.decay,D.castShadow){let q=D.shadow,Q=t.get(D);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,Q.shadowCameraNear=q.camera.near,Q.shadowCameraFar=q.camera.far,i.pointShadow[p]=Q,i.pointShadowMap[p]=Z,i.pointShadowMatrix[p]=D.shadow.matrix,T++}i.point[p]=G,p++}else if(D.isHemisphereLight){let G=e.get(D);G.skyColor.copy(D.color).multiplyScalar(L),G.groundColor.copy(D.groundColor).multiplyScalar(L),i.hemi[S]=G,S++}}A>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Te.LTC_FLOAT_1,i.rectAreaLTC2=Te.LTC_FLOAT_2):(i.rectAreaLTC1=Te.LTC_HALF_1,i.rectAreaLTC2=Te.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let O=i.hash;(O.sunLength!==f||O.directionalLength!==m||O.pointLength!==p||O.spotLength!==b||O.rectAreaLength!==A||O.hemiLength!==S||O.numSunShadows!==x||O.numDirectionalShadows!==E||O.numPointShadows!==T||O.numSpotShadows!==g||O.numSpotMaps!==M||O.numLightProbes!==C)&&(i.sun.length=f,i.directional.length=m,i.spot.length=b,i.rectArea.length=A,i.point.length=p,i.hemi.length=S,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+M-F,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=F,i.numLightProbes=C,O.sunLength=f,O.directionalLength=m,O.pointLength=p,O.spotLength=b,O.rectAreaLength=A,O.hemiLength=S,O.numSunShadows=x,O.numDirectionalShadows=E,O.numPointShadows=T,O.numSpotShadows=g,O.numSpotMaps=M,O.numLightProbes=C,i.version=R_++)}function l(c,h){let d=0,u=0,f=0,x=0,v=0,m=0,p=h.matrixWorldInverse;for(let b=0,A=c.length;b<A;b++){let S=c[b];if(S.isSunLight){let E=i.sun[d];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(p),d++}else if(S.isDirectionalLight){let E=i.directional[u];E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),u++}else if(S.isSpotLight){let E=i.spot[x];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),x++}else if(S.isRectAreaLight){let E=i.rectArea[v];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(p),o.identity(),r.copy(S.matrixWorld),r.premultiply(p),o.extractRotation(r),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),v++}else if(S.isPointLight){let E=i.point[f];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(p),f++}else if(S.isHemisphereLight){let E=i.hemi[m];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(p),m++}}}return{setup:a,setupView:l,state:i}}function Vd(n){let e=new I_(n),t=[],i=[],s=[];function r(d){h.camera=d,t.length=0,i.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):t.push(d)}function a(d){i.push(d)}function l(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function D_(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Vd(n),e.set(s,[a])):r>=o.length?(a=new Vd(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var L_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,N_=`uniform sampler2D shadow_pass;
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
}`,U_=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],F_=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Wd=new xt,to=new H,uh=new H;function O_(n,e,t){let i=new Wi,s=new He,r=new He,o=new Ct,a=new pa,l=new ma,c={},h=t.maxTextureSize,d={[Ki]:ln,[ln]:Ki,[cn]:cn},u=new oi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new He},radius:{value:4}},vertexShader:L_,fragmentShader:N_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let x=new wn;x.setAttribute("position",new Gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ct(x,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yr;let p=this.type;this.render=function(T,g,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===ku&&(ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Yr);let F=n.getRenderTarget(),C=n.getActiveCubeFace(),O=n.getActiveMipmapLevel(),V=n.state;V.setBlending(hs),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let K=p!==this.type;K&&g.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(R=>R.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,R=T.length;D<R;D++){let L=T[D],U=L.shadow;if(U===void 0){ke("WebGLShadowMap:",L,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let Z=U.getFrameExtents();s.multiply(Z),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,U.mapSize.y=r.y));let G=n.state.buffers.depth.getReversed();if(U.camera._reversedDepth=G,U.map===null||K===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===tr){if(L.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new bn(s.x,s.y,{format:ji,type:Yn,minFilter:an,magFilter:an,generateMipmaps:!1}),U.map.texture.name=L.name+".shadowMap",U.map.depthTexture=new Ci(s.x,s.y,qn),U.map.depthTexture.name=L.name+".shadowMapDepth",U.map.depthTexture.format=wi,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=sn,U.map.depthTexture.magFilter=sn}else L.isPointLight?(U.map=new io(s.x),U.map.depthTexture=new Br(s.x,Xn)):(U.map=new bn(s.x,s.y),U.map.depthTexture=new Ci(s.x,s.y,Xn)),U.map.depthTexture.name=L.name+".shadowMap",U.map.depthTexture.format=wi,this.type===Yr?(U.map.depthTexture.compareFunction=G?qc:Xc,U.map.depthTexture.minFilter=an,U.map.depthTexture.magFilter=an):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=sn,U.map.depthTexture.magFilter=sn);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let q=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();L.isPointLight!==!0&&U.updateMatrices(L,M);let Q=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:M.layers;for(let le=0;le<q;le++){let be=U.getCamera(le);if(L.isPointLight){let J=U.camera,he=U.matrix,Se=L.distance||J.far;Se!==J.far&&(J.far=Se,J.updateProjectionMatrix()),to.setFromMatrixPosition(L.matrixWorld),J.position.copy(to),uh.copy(J.position),uh.add(U_[le]),J.up.copy(F_[le]),J.lookAt(uh),J.updateMatrixWorld(),he.makeTranslation(-to.x,-to.y,-to.z),Wd.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Wd,J.coordinateSystem,J.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)n.setRenderTarget(U.map,le),n.clear();else{le===0&&(n.setRenderTarget(U.map),n.clear());let J=U.getViewport(le);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),V.viewport(o)}i=U.getFrustum(le),S(g,M,be,L,Q,this.type)}U.isPointLightShadow!==!0&&this.type===tr&&b(U,M),U.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(F,C,O)};function b(T,g){let M=e.update(v);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new bn(s.x,s.y,{format:ji,type:Yn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(g,null,M,u,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(g,null,M,f,v,null)}function A(T,g,M,F){let C=null,O=M.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(O!==void 0)C=O;else if(C=M.isPointLight===!0?l:a,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let V=C.uuid,K=g.uuid,D=c[V];D===void 0&&(D={},c[V]=D);let R=D[K];R===void 0&&(R=C.clone(),D[K]=R,g.addEventListener("dispose",E)),C=R}if(C.visible=g.visible,C.wireframe=g.wireframe,F===tr?C.side=g.shadowSide!==null?g.shadowSide:g.side:C.side=g.shadowSide!==null?g.shadowSide:d[g.side],C.alphaMap=g.alphaMap,C.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,C.map=g.map,C.clipShadows=g.clipShadows,C.clippingPlanes=g.clippingPlanes,C.clipIntersection=g.clipIntersection,C.displacementMap=g.displacementMap,C.displacementScale=g.displacementScale,C.displacementBias=g.displacementBias,C.wireframeLinewidth=g.wireframeLinewidth,C.linewidth=g.linewidth,M.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let V=n.properties.get(C);V.light=M}return C}function S(T,g,M,F,C,O){if(T.visible===!1)return;if(T.layers.test(C)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&O===tr)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,T.matrixWorld);let D=e.update(T),R=T.material;if(Array.isArray(R)){let L=D.groups;for(let U=0,Z=L.length;U<Z;U++){let G=L[U],q=R[G.materialIndex];if(q&&q.visible){let Q=A(T,q,F,O);T.onBeforeShadow(n,T,g,M,D,Q,G),n.renderBufferDirect(M,null,D,Q,T,G),T.onAfterShadow(n,T,g,M,D,Q,G)}}}else if(R.visible){let L=A(T,R,F,O);T.onBeforeShadow(n,T,g,M,D,L,null),n.renderBufferDirect(M,null,D,L,T,null),T.onAfterShadow(n,T,g,M,D,L,null)}}let K=T.children;for(let D=0,R=K.length;D<R;D++)S(K[D],g,M,F,C,O)}function E(T){T.target.removeEventListener("dispose",E);for(let M in c){let F=c[M],C=T.target.uuid;C in F&&(F[C].dispose(),delete F[C])}}}function B_(n,e){function t(){let P=!1,ie=new Ct,ee=null,ge=new Ct(0,0,0,0);return{setMask:function(ue){ee!==ue&&!P&&(n.colorMask(ue,ue,ue,ue),ee=ue)},setLocked:function(ue){P=ue},setClear:function(ue,fe,Ne,Ke,ce){ce===!0&&(ue*=Ke,fe*=Ke,Ne*=Ke),ie.set(ue,fe,Ne,Ke),ge.equals(ie)===!1&&(n.clearColor(ue,fe,Ne,Ke),ge.copy(ie))},reset:function(){P=!1,ee=null,ge.set(-1,0,0,0)}}}function i(){let P=!1,ie=!1,ee=null,ge=null,ue=null;return{setReversed:function(fe){if(ie!==fe){let Ne=e.get("EXT_clip_control");fe?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),ie=fe;let Ke=ue;ue=null,this.setClear(Ke)}},getReversed:function(){return ie},setTest:function(fe){fe?pe(n.DEPTH_TEST):Fe(n.DEPTH_TEST)},setMask:function(fe){ee!==fe&&!P&&(n.depthMask(fe),ee=fe)},setFunc:function(fe){if(ie&&(fe=_d[fe]),ge!==fe){switch(fe){case jo:n.depthFunc(n.NEVER);break;case Qo:n.depthFunc(n.ALWAYS);break;case ea:n.depthFunc(n.LESS);break;case zs:n.depthFunc(n.LEQUAL);break;case ta:n.depthFunc(n.EQUAL);break;case na:n.depthFunc(n.GEQUAL);break;case ia:n.depthFunc(n.GREATER);break;case sa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ge=fe}},setLocked:function(fe){P=fe},setClear:function(fe){ue!==fe&&(ue=fe,ie&&(fe=1-fe),n.clearDepth(fe))},reset:function(){P=!1,ee=null,ge=null,ue=null,ie=!1}}}function s(){let P=!1,ie=null,ee=null,ge=null,ue=null,fe=null,Ne=null,Ke=null,ce=null;return{setTest:function(Ue){P||(Ue?pe(n.STENCIL_TEST):Fe(n.STENCIL_TEST))},setMask:function(Ue){ie!==Ue&&!P&&(n.stencilMask(Ue),ie=Ue)},setFunc:function(Ue,Je,we){(ee!==Ue||ge!==Je||ue!==we)&&(n.stencilFunc(Ue,Je,we),ee=Ue,ge=Je,ue=we)},setOp:function(Ue,Je,we){(fe!==Ue||Ne!==Je||Ke!==we)&&(n.stencilOp(Ue,Je,we),fe=Ue,Ne=Je,Ke=we)},setLocked:function(Ue){P=Ue},setClear:function(Ue){ce!==Ue&&(n.clearStencil(Ue),ce=Ue)},reset:function(){P=!1,ie=null,ee=null,ge=null,ue=null,fe=null,Ne=null,Ke=null,ce=null}}}let r=new t,o=new i,a=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,x=[],v=null,m=!1,p=null,b=null,A=null,S=null,E=null,T=null,g=null,M=new $e(0,0,0),F=0,C=!1,O=null,V=null,K=null,D=null,R=null,L=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,Z=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(G)[1]),U=Z>=1):G.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),U=Z>=2);let q=null,Q={},le=n.getParameter(n.SCISSOR_BOX),be=n.getParameter(n.VIEWPORT),J=new Ct().fromArray(le),he=new Ct().fromArray(be);function Se(P,ie,ee,ge){let ue=new Uint8Array(4),fe=n.createTexture();n.bindTexture(P,fe),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ne=0;Ne<ee;Ne++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D(ie,0,n.RGBA,1,1,ge,0,n.RGBA,n.UNSIGNED_BYTE,ue):n.texImage2D(ie+Ne,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ue);return fe}let De={};De[n.TEXTURE_2D]=Se(n.TEXTURE_2D,n.TEXTURE_2D,1),De[n.TEXTURE_CUBE_MAP]=Se(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),De[n.TEXTURE_2D_ARRAY]=Se(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),De[n.TEXTURE_3D]=Se(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),pe(n.DEPTH_TEST),o.setFunc(zs),Sn(!1),Rt(wc),pe(n.CULL_FACE),zt(hs);function pe(P){h[P]!==!0&&(n.enable(P),h[P]=!0)}function Fe(P){h[P]!==!1&&(n.disable(P),h[P]=!1)}function _t(P,ie){return u[P]!==ie?(n.bindFramebuffer(P,ie),u[P]=ie,P===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ie),P===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ie),!0):!1}function Oe(P,ie){let ee=x,ge=!1;if(P){ee=f.get(ie),ee===void 0&&(ee=[],f.set(ie,ee));let ue=P.textures;if(ee.length!==ue.length||ee[0]!==n.COLOR_ATTACHMENT0){for(let fe=0,Ne=ue.length;fe<Ne;fe++)ee[fe]=n.COLOR_ATTACHMENT0+fe;ee.length=ue.length,ge=!0}}else ee[0]!==n.BACK&&(ee[0]=n.BACK,ge=!0);ge&&n.drawBuffers(ee)}function Ze(P){return v!==P?(n.useProgram(P),v=P,!0):!1}let ft={[us]:n.FUNC_ADD,[Hu]:n.FUNC_SUBTRACT,[Gu]:n.FUNC_REVERSE_SUBTRACT};ft[Vu]=n.MIN,ft[Wu]=n.MAX;let Qe={[Xu]:n.ZERO,[qu]:n.ONE,[Yu]:n.SRC_COLOR,[Cc]:n.SRC_ALPHA,[Qu]:n.SRC_ALPHA_SATURATE,[Ku]:n.DST_COLOR,[Ju]:n.DST_ALPHA,[Zu]:n.ONE_MINUS_SRC_COLOR,[Rc]:n.ONE_MINUS_SRC_ALPHA,[ju]:n.ONE_MINUS_DST_COLOR,[$u]:n.ONE_MINUS_DST_ALPHA,[ed]:n.CONSTANT_COLOR,[td]:n.ONE_MINUS_CONSTANT_COLOR,[nd]:n.CONSTANT_ALPHA,[id]:n.ONE_MINUS_CONSTANT_ALPHA};function zt(P,ie,ee,ge,ue,fe,Ne,Ke,ce,Ue){if(P===hs){m===!0&&(Fe(n.BLEND),m=!1);return}if(m===!1&&(pe(n.BLEND),m=!0),P!==zu){if(P!==p||Ue!==C){if((b!==us||E!==us)&&(n.blendEquation(n.FUNC_ADD),b=us,E=us),Ue)switch(P){case nr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Tc:n.blendFunc(n.ONE,n.ONE);break;case Ec:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ac:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ze("WebGLState: Invalid blending: ",P);break}else switch(P){case nr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Tc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ec:ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ac:ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ze("WebGLState: Invalid blending: ",P);break}A=null,S=null,T=null,g=null,M.set(0,0,0),F=0,p=P,C=Ue}return}ue=ue||ie,fe=fe||ee,Ne=Ne||ge,(ie!==b||ue!==E)&&(n.blendEquationSeparate(ft[ie],ft[ue]),b=ie,E=ue),(ee!==A||ge!==S||fe!==T||Ne!==g)&&(n.blendFuncSeparate(Qe[ee],Qe[ge],Qe[fe],Qe[Ne]),A=ee,S=ge,T=fe,g=Ne),(Ke.equals(M)===!1||ce!==F)&&(n.blendColor(Ke.r,Ke.g,Ke.b,ce),M.copy(Ke),F=ce),p=P,C=!1}function Ut(P,ie){P.side===cn?Fe(n.CULL_FACE):pe(n.CULL_FACE);let ee=P.side===ln;ie&&(ee=!ee),Sn(ee),P.blending===nr&&P.transparent===!1?zt(hs):zt(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),r.setMask(P.colorWrite);let ge=P.stencilWrite;a.setTest(ge),ge&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Qt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?pe(n.SAMPLE_ALPHA_TO_COVERAGE):Fe(n.SAMPLE_ALPHA_TO_COVERAGE)}function Sn(P){O!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),O=P)}function Rt(P){P!==Ou?(pe(n.CULL_FACE),P!==V&&(P===wc?n.cullFace(n.BACK):P===Bu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Fe(n.CULL_FACE),V=P}function ei(P){P!==K&&(U&&n.lineWidth(P),K=P)}function Qt(P,ie,ee){P?(pe(n.POLYGON_OFFSET_FILL),(D!==ie||R!==ee)&&(D=ie,R=ee,o.getReversed()&&(ie=-ie,ee=-ee),n.polygonOffset(ie,ee))):Fe(n.POLYGON_OFFSET_FILL)}function Pn(P){P?pe(n.SCISSOR_TEST):Fe(n.SCISSOR_TEST)}function In(P){P===void 0&&(P=n.TEXTURE0+L-1),q!==P&&(n.activeTexture(P),q=P)}function Dn(P,ie,ee){ee===void 0&&(q===null?ee=n.TEXTURE0+L-1:ee=q);let ge=Q[ee];ge===void 0&&(ge={type:void 0,texture:void 0},Q[ee]=ge),(ge.type!==P||ge.texture!==ie)&&(q!==ee&&(n.activeTexture(ee),q=ee),n.bindTexture(P,ie||De[P]),ge.type=P,ge.texture=ie)}function z(){let P=Q[q];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Ln(){try{n.compressedTexImage2D(...arguments)}catch(P){ze("WebGLState:",P)}}function Et(){try{n.compressedTexImage3D(...arguments)}catch(P){ze("WebGLState:",P)}}function At(){try{n.texSubImage2D(...arguments)}catch(P){ze("WebGLState:",P)}}function Me(){try{n.texSubImage3D(...arguments)}catch(P){ze("WebGLState:",P)}}function Yt(){try{n.compressedTexSubImage2D(...arguments)}catch(P){ze("WebGLState:",P)}}function Be(){try{n.compressedTexSubImage3D(...arguments)}catch(P){ze("WebGLState:",P)}}function Ve(){try{n.texStorage2D(...arguments)}catch(P){ze("WebGLState:",P)}}function w(){try{n.texStorage3D(...arguments)}catch(P){ze("WebGLState:",P)}}function _(){try{n.texImage2D(...arguments)}catch(P){ze("WebGLState:",P)}}function X(){try{n.texImage3D(...arguments)}catch(P){ze("WebGLState:",P)}}function oe(P){return d[P]!==void 0?d[P]:n.getParameter(P)}function se(P,ie){d[P]!==ie&&(n.pixelStorei(P,ie),d[P]=ie)}function de(P){J.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),J.copy(P))}function ye(P){he.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),he.copy(P))}function te(P,ie){let ee=c.get(ie);ee===void 0&&(ee=new WeakMap,c.set(ie,ee));let ge=ee.get(P);ge===void 0&&(ge=n.getUniformBlockIndex(ie,P.name),n.uniformBlockBinding(ie,ge,ge),ee.set(P,ge))}function ne(P,ie,ee){let ue=c.get(ie).get(P);l[ue]!==ee&&(n.bindBufferBase(n.UNIFORM_BUFFER,ue,ee),l[ue]=ee)}function me(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},q=null,Q={},u={},l={},f=new WeakMap,x=[],v=null,m=!1,p=null,b=null,A=null,S=null,E=null,T=null,g=null,M=new $e(0,0,0),F=0,C=!1,O=null,V=null,K=null,D=null,R=null,J.set(0,0,n.canvas.width,n.canvas.height),he.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:pe,disable:Fe,bindFramebuffer:_t,drawBuffers:Oe,useProgram:Ze,setBlending:zt,setMaterial:Ut,setFlipSided:Sn,setCullFace:Rt,setLineWidth:ei,setPolygonOffset:Qt,setScissorTest:Pn,activeTexture:In,bindTexture:Dn,unbindTexture:z,compressedTexImage2D:Ln,compressedTexImage3D:Et,texImage2D:_,texImage3D:X,pixelStorei:se,getParameter:oe,updateUBOMapping:te,uniformBlockBinding:ne,texStorage2D:Ve,texStorage3D:w,texSubImage2D:At,texSubImage3D:Me,compressedTexSubImage2D:Yt,compressedTexSubImage3D:Be,scissor:de,viewport:ye,reset:me}}function k_(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new He,h=new WeakMap,d=new Set,u,f=new WeakMap,x=new Set,v=new FinalizationRegistry(w=>x.delete(w)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(w,_){return m?new OffscreenCanvas(w,_):Ar("canvas")}function b(w,_,X){let oe=1,se=Ve(w);if((se.width>X||se.height>X)&&(oe=X/Math.max(se.width,se.height)),oe<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let de=Math.floor(oe*se.width),ye=Math.floor(oe*se.height);u===void 0&&(u=p(de,ye));let te=_?p(de,ye):u;return te.width=de,te.height=ye,te.getContext("2d").drawImage(w,0,0,de,ye),ke("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+de+"x"+ye+")."),te}else return"data"in w&&ke("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),w;return w}function A(w){return w.generateMipmaps}function S(w){n.generateMipmap(w)}function E(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(w,_,X,oe,se,de=!1){if(w!==null){if(n[w]!==void 0)return n[w];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ye;oe&&(ye=e.get("EXT_texture_norm16"),ye||ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=_;if(_===n.RED&&(X===n.FLOAT&&(te=n.R32F),X===n.HALF_FLOAT&&(te=n.R16F),X===n.UNSIGNED_BYTE&&(te=n.R8),X===n.UNSIGNED_SHORT&&ye&&(te=ye.R16_EXT),X===n.SHORT&&ye&&(te=ye.R16_SNORM_EXT)),_===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(te=n.R8UI),X===n.UNSIGNED_SHORT&&(te=n.R16UI),X===n.UNSIGNED_INT&&(te=n.R32UI),X===n.BYTE&&(te=n.R8I),X===n.SHORT&&(te=n.R16I),X===n.INT&&(te=n.R32I)),_===n.RG&&(X===n.FLOAT&&(te=n.RG32F),X===n.HALF_FLOAT&&(te=n.RG16F),X===n.UNSIGNED_BYTE&&(te=n.RG8),X===n.UNSIGNED_SHORT&&ye&&(te=ye.RG16_EXT),X===n.SHORT&&ye&&(te=ye.RG16_SNORM_EXT)),_===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(te=n.RG8UI),X===n.UNSIGNED_SHORT&&(te=n.RG16UI),X===n.UNSIGNED_INT&&(te=n.RG32UI),X===n.BYTE&&(te=n.RG8I),X===n.SHORT&&(te=n.RG16I),X===n.INT&&(te=n.RG32I)),_===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(te=n.RGB8UI),X===n.UNSIGNED_SHORT&&(te=n.RGB16UI),X===n.UNSIGNED_INT&&(te=n.RGB32UI),X===n.BYTE&&(te=n.RGB8I),X===n.SHORT&&(te=n.RGB16I),X===n.INT&&(te=n.RGB32I)),_===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(te=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(te=n.RGBA16UI),X===n.UNSIGNED_INT&&(te=n.RGBA32UI),X===n.BYTE&&(te=n.RGBA8I),X===n.SHORT&&(te=n.RGBA16I),X===n.INT&&(te=n.RGBA32I)),_===n.RGB&&(X===n.UNSIGNED_SHORT&&ye&&(te=ye.RGB16_EXT),X===n.SHORT&&ye&&(te=ye.RGB16_SNORM_EXT),X===n.UNSIGNED_INT_5_9_9_9_REV&&(te=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(te=n.R11F_G11F_B10F)),_===n.RGBA){let ne=de?Er:tt.getTransfer(se);X===n.FLOAT&&(te=n.RGBA32F),X===n.HALF_FLOAT&&(te=n.RGBA16F),X===n.UNSIGNED_BYTE&&(te=ne===pt?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT&&ye&&(te=ye.RGBA16_EXT),X===n.SHORT&&ye&&(te=ye.RGBA16_SNORM_EXT),X===n.UNSIGNED_SHORT_4_4_4_4&&(te=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(te=n.RGB5_A1)}return(te===n.R16F||te===n.R32F||te===n.RG16F||te===n.RG32F||te===n.RGBA16F||te===n.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function g(w,_){let X;return w?_===null||_===Xn||_===fs?X=n.DEPTH24_STENCIL8:_===qn?X=n.DEPTH32F_STENCIL8:_===sr&&(X=n.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Xn||_===fs?X=n.DEPTH_COMPONENT24:_===qn?X=n.DEPTH_COMPONENT32F:_===sr&&(X=n.DEPTH_COMPONENT16),X}function M(w,_){return A(w)===!0||w.isFramebufferTexture&&w.minFilter!==sn&&w.minFilter!==an?Math.log2(Math.max(_.width,_.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?_.mipmaps.length:1}function F(w){let _=new WeakRef(w);i.get(w).__ref=_,x.add(_),v.register(w,_,_)}function C(w){let _=i.get(w).__ref;_!==void 0&&(x.delete(_),v.unregister(_))}function O(w){K(w.target)}function V(w){D(w.target)}function K(w){w.removeEventListener("dispose",O),C(w),L(w),w.isVideoTexture&&h.delete(w),w.isHTMLTexture&&d.delete(w)}function D(w){w.removeEventListener("dispose",V),C(w),Z(w)}function R(){for(let w of x){let _=w.deref();_!==void 0&&(_.isRenderTarget===!0?D(_):K(_))}x.clear(),d.clear()}function L(w){let _=i.get(w);if(_.__webglInit===void 0)return;let X=w.source,oe=f.get(X);if(oe){let se=oe[_.__cacheKey];se.usedTimes--,se.usedTimes===0&&U(w),Object.keys(oe).length===0&&f.delete(X)}i.remove(w)}function U(w){let _=i.get(w);n.deleteTexture(_.__webglTexture);let X=w.source,oe=f.get(X);delete oe[_.__cacheKey],o.memory.textures--}function Z(w){let _=i.get(w);_.__depthDisposeCallback&&_.__depthDisposeCallback();let X=w.depthTexture;if(X&&X.renderTarget===w&&K(X),w.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(_.__webglFramebuffer[se]))for(let de=0;de<_.__webglFramebuffer[se].length;de++)n.deleteFramebuffer(_.__webglFramebuffer[se][de]);else n.deleteFramebuffer(_.__webglFramebuffer[se]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[se])}else{if(Array.isArray(_.__webglFramebuffer))for(let se=0;se<_.__webglFramebuffer.length;se++)n.deleteFramebuffer(_.__webglFramebuffer[se]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let se=0;se<_.__webglColorRenderbuffer.length;se++)_.__webglColorRenderbuffer[se]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[se]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let oe=w.textures;for(let se=0,de=oe.length;se<de;se++){let ye=i.get(oe[se]);ye.__webglTexture&&(n.deleteTexture(ye.__webglTexture),o.memory.textures--),i.remove(oe[se])}i.remove(w)}let G=0;function q(){G=0}function Q(){return G}function le(w){G=w}function be(){let w=G;return w>=s.maxTextures&&ke("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,w}function J(w){let _=[];return _.push(w.wrapS),_.push(w.wrapT),_.push(w.wrapR||0),_.push(w.magFilter),_.push(w.minFilter),_.push(w.anisotropy),_.push(w.internalFormat),_.push(w.format),_.push(w.type),_.push(w.generateMipmaps),_.push(w.mipmapsAutoUpdate),_.push(w.premultiplyAlpha),_.push(w.flipY),_.push(w.unpackAlignment),_.push(w.colorSpace),_.join()}function he(w,_){let X=i.get(w);if(w.isVideoTexture&&Yt(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&X.__version!==w.version){let oe=w.image;if(oe===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{Ut(X,w,_);return}}else w.isExternalTexture&&(X.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+_)}function Se(w,_){let X=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&X.__version!==w.version){Ut(X,w,_);return}else w.isExternalTexture&&(X.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+_)}function De(w,_){let X=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&X.__version!==w.version){Ut(X,w,_);return}t.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+_)}function pe(w,_){let X=i.get(w);if(w.version>0&&X.__version!==w.version){Sn(X,w,_);return}t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+_)}let Fe={[Hs]:n.REPEAT,[ni]:n.CLAMP_TO_EDGE,[ra]:n.MIRRORED_REPEAT},_t={[sn]:n.NEAREST,[od]:n.NEAREST_MIPMAP_NEAREST,[Zr]:n.NEAREST_MIPMAP_LINEAR,[an]:n.LINEAR,[Da]:n.LINEAR_MIPMAP_NEAREST,[Ri]:n.LINEAR_MIPMAP_LINEAR},Oe={[hd]:n.NEVER,[Yc]:n.ALWAYS,[ud]:n.LESS,[Xc]:n.LEQUAL,[dd]:n.EQUAL,[qc]:n.GEQUAL,[fd]:n.GREATER,[pd]:n.NOTEQUAL};function Ze(w,_){if(_.type===qn&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===an||_.magFilter===Da||_.magFilter===Zr||_.magFilter===Ri||_.minFilter===an||_.minFilter===Da||_.minFilter===Zr||_.minFilter===Ri)&&ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(w,n.TEXTURE_WRAP_S,Fe[_.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,Fe[_.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,Fe[_.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,_t[_.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,_t[_.minFilter]),_.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,Oe[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===sn||_.minFilter!==Zr&&_.minFilter!==Ri||_.type===qn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");n.texParameterf(w,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function ft(w,_){let X=!1;w.__webglInit===void 0&&(w.__webglInit=!0,_.addEventListener("dispose",O),F(_));let oe=_.source,se=f.get(oe);se===void 0&&(se={},f.set(oe,se));let de=J(_);if(de!==w.__cacheKey){se[de]===void 0&&(se[de]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,X=!0),se[de].usedTimes++;let ye=se[w.__cacheKey];ye!==void 0&&(se[w.__cacheKey].usedTimes--,ye.usedTimes===0&&U(_)),w.__cacheKey=de,w.__webglTexture=se[de].texture}return X}function Qe(w,_,X){return Math.floor(Math.floor(w/X)/_)}function zt(w,_,X,oe){let de=w.updateRanges;if(de.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,_.width,_.height,X,oe,_.data);else{de.sort((P,ie)=>P.start-ie.start);let ye=0;for(let P=1;P<de.length;P++){let ie=de[ye],ee=de[P],ge=ie.start+ie.count,ue=Qe(ee.start,_.width,4),fe=Qe(ie.start,_.width,4);ee.start<=ge+1&&ue===fe&&Qe(ee.start+ee.count-1,_.width,4)===ue?ie.count=Math.max(ie.count,ee.start+ee.count-ie.start):(++ye,de[ye]=ee)}de.length=ye+1;let te=t.getParameter(n.UNPACK_ROW_LENGTH),ne=t.getParameter(n.UNPACK_SKIP_PIXELS),me=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,_.width);for(let P=0,ie=de.length;P<ie;P++){let ee=de[P],ge=Math.floor(ee.start/4),ue=Math.ceil(ee.count/4),fe=ge%_.width,Ne=Math.floor(ge/_.width),Ke=ue,ce=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ne),t.texSubImage2D(n.TEXTURE_2D,0,fe,Ne,Ke,ce,X,oe,_.data)}w.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,te),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ne),t.pixelStorei(n.UNPACK_SKIP_ROWS,me)}}function Ut(w,_,X){let oe=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(oe=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(oe=n.TEXTURE_3D);let se=ft(w,_),de=_.source;t.bindTexture(oe,w.__webglTexture,n.TEXTURE0+X);let ye=i.get(de);if(de.version!==ye.__version||se===!0){if(t.activeTexture(n.TEXTURE0+X),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let ce=tt.getPrimaries(tt.workingColorSpace),Ue=_.colorSpace===Ii?null:tt.getPrimaries(_.colorSpace),Je=_.colorSpace===Ii||ce===Ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Je)}t.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment);let ne=b(_.image,!1,s.maxTextureSize);ne=Be(_,ne);let me=r.convert(_.format,_.colorSpace),P=r.convert(_.type),ie=T(_.internalFormat,me,P,_.normalized,_.colorSpace,_.isVideoTexture);Ze(oe,_);let ee,ge=_.mipmaps,ue=_.isVideoTexture!==!0,fe=ye.__version===void 0||se===!0,Ne=de.dataReady,Ke=M(_,ne);if(_.isDepthTexture)ie=g(_.format===Pi,_.type),fe&&(ue?t.texStorage2D(n.TEXTURE_2D,1,ie,ne.width,ne.height):t.texImage2D(n.TEXTURE_2D,0,ie,ne.width,ne.height,0,me,P,null));else if(_.isDataTexture)if(ge.length>0){ue&&fe&&t.texStorage2D(n.TEXTURE_2D,Ke,ie,ge[0].width,ge[0].height);for(let ce=0,Ue=ge.length;ce<Ue;ce++)ee=ge[ce],ue?Ne&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,ee.width,ee.height,me,P,ee.data):t.texImage2D(n.TEXTURE_2D,ce,ie,ee.width,ee.height,0,me,P,ee.data);_.generateMipmaps=!1}else ue?(fe&&t.texStorage2D(n.TEXTURE_2D,Ke,ie,ne.width,ne.height),Ne&&zt(_,ne,me,P)):t.texImage2D(n.TEXTURE_2D,0,ie,ne.width,ne.height,0,me,P,ne.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){ue&&fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ke,ie,ge[0].width,ge[0].height,ne.depth);for(let ce=0,Ue=ge.length;ce<Ue;ce++)if(ee=ge[ce],_.format!==Zn)if(me!==null)if(ue){if(Ne)if(_.layerUpdates.size>0){let Je=sh(ee.width,ee.height,_.format,_.type);for(let we of _.layerUpdates){let gt=ee.data.subarray(we*Je/ee.data.BYTES_PER_ELEMENT,(we+1)*Je/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,we,ee.width,ee.height,1,me,gt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,ee.width,ee.height,ne.depth,me,ee.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ce,ie,ee.width,ee.height,ne.depth,0,ee.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?Ne&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,ee.width,ee.height,ne.depth,me,P,ee.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ce,ie,ee.width,ee.height,ne.depth,0,me,P,ee.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{ue&&fe&&t.texStorage2D(n.TEXTURE_2D,Ke,ie,ge[0].width,ge[0].height);for(let ce=0,Ue=ge.length;ce<Ue;ce++)ee=ge[ce],_.format!==Zn?me!==null?ue?Ne&&t.compressedTexSubImage2D(n.TEXTURE_2D,ce,0,0,ee.width,ee.height,me,ee.data):t.compressedTexImage2D(n.TEXTURE_2D,ce,ie,ee.width,ee.height,0,ee.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?Ne&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,ee.width,ee.height,me,P,ee.data):t.texImage2D(n.TEXTURE_2D,ce,ie,ee.width,ee.height,0,me,P,ee.data)}else if(_.isDataArrayTexture)if(ue){if(fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ke,ie,ne.width,ne.height,ne.depth),Ne)if(_.layerUpdates.size>0){let ce=sh(ne.width,ne.height,_.format,_.type);for(let Ue of _.layerUpdates){let Je=ne.data.subarray(Ue*ce/ne.data.BYTES_PER_ELEMENT,(Ue+1)*ce/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ue,ne.width,ne.height,1,me,P,Je)}_.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,me,P,ne.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ie,ne.width,ne.height,ne.depth,0,me,P,ne.data);else if(_.isData3DTexture)ue?(fe&&t.texStorage3D(n.TEXTURE_3D,Ke,ie,ne.width,ne.height,ne.depth),Ne&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,me,P,ne.data)):t.texImage3D(n.TEXTURE_3D,0,ie,ne.width,ne.height,ne.depth,0,me,P,ne.data);else if(_.isFramebufferTexture){if(fe)if(ue)t.texStorage2D(n.TEXTURE_2D,Ke,ie,ne.width,ne.height);else{let ce=ne.width,Ue=ne.height;for(let Je=0;Je<Ke;Je++)t.texImage2D(n.TEXTURE_2D,Je,ie,ce,Ue,0,me,P,null),ce>>=1,Ue>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in n){let ce=n.canvas;if(ce.hasAttribute("layoutsubtree")||ce.setAttribute("layoutsubtree","true"),ne.parentNode!==ce){ce.appendChild(ne),d.add(_),ce.onpaint=Ue=>{let Je=Ue.changedElements;for(let we of d)Je.includes(we.image)&&(we.needsUpdate=!0)},ce.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ne);else{let Je=n.RGBA,we=n.RGBA,gt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Je,we,gt,ne)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ge.length>0){if(ue&&fe){let ce=Ve(ge[0]);t.texStorage2D(n.TEXTURE_2D,Ke,ie,ce.width,ce.height)}for(let ce=0,Ue=ge.length;ce<Ue;ce++)ee=ge[ce],ue?Ne&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,me,P,ee):t.texImage2D(n.TEXTURE_2D,ce,ie,me,P,ee);_.generateMipmaps=!1}else if(ue){if(fe){let ce=Ve(ne);t.texStorage2D(n.TEXTURE_2D,Ke,ie,ce.width,ce.height)}Ne&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,me,P,ne)}else t.texImage2D(n.TEXTURE_2D,0,ie,me,P,ne);A(_)&&_.mipmapsAutoUpdate===!0&&S(oe),ye.__version=de.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function Sn(w,_,X){if(_.image.length!==6)return;let oe=ft(w,_),se=_.source;t.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+X);let de=i.get(se);if(se.version!==de.__version||oe===!0){t.activeTexture(n.TEXTURE0+X);let ye=tt.getPrimaries(tt.workingColorSpace),te=_.colorSpace===Ii?null:tt.getPrimaries(_.colorSpace),ne=_.colorSpace===Ii||ye===te?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let me=_.isCompressedTexture||_.image[0].isCompressedTexture,P=_.image[0]&&_.image[0].isDataTexture,ie=[];for(let we=0;we<6;we++)!me&&!P?ie[we]=b(_.image[we],!0,s.maxCubemapSize):ie[we]=P?_.image[we].image:_.image[we],ie[we]=Be(_,ie[we]);let ee=ie[0],ge=r.convert(_.format,_.colorSpace),ue=r.convert(_.type),fe=T(_.internalFormat,ge,ue,_.normalized,_.colorSpace),Ne=_.isVideoTexture!==!0,Ke=de.__version===void 0||oe===!0,ce=se.dataReady,Ue=M(_,ee);Ze(n.TEXTURE_CUBE_MAP,_);let Je;if(_.isDepthTexture){if(fe=g(_.format===Pi,_.type),Ke)if(Ne)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,fe,ee.width,ee.height);else for(let we=0;we<6;we++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,fe,ee.width,ee.height,0,ge,ue,null)}else if(me){Ne&&Ke&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ue,fe,ee.width,ee.height);for(let we=0;we<6;we++){Je=ie[we].mipmaps;for(let gt=0;gt<Je.length;gt++){let en=Je[gt];_.format!==Zn?ge!==null?Ne?ce&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,gt,0,0,en.width,en.height,ge,en.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,gt,fe,en.width,en.height,0,en.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ne?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,gt,0,0,en.width,en.height,ge,ue,en.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,gt,fe,en.width,en.height,0,ge,ue,en.data)}}}else{if(Je=_.mipmaps,Ne&&Ke){Je.length>0&&Ue++;let we=Ve(ie[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ue,fe,we.width,we.height)}for(let we=0;we<6;we++)if(P){Ne?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,ie[we].width,ie[we].height,ge,ue,ie[we].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,fe,ie[we].width,ie[we].height,0,ge,ue,ie[we].data);for(let gt=0;gt<Je.length;gt++){let Oi=Je[gt].image[we].image;Ne?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,gt+1,0,0,Oi.width,Oi.height,ge,ue,Oi.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,gt+1,fe,Oi.width,Oi.height,0,ge,ue,Oi.data)}}else{Ne?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,ge,ue,ie[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,fe,ge,ue,ie[we]);for(let gt=0;gt<Je.length;gt++){let en=Je[gt];Ne?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,gt+1,0,0,ge,ue,en.image[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,gt+1,fe,ge,ue,en.image[we])}}}A(_)&&_.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),de.__version=se.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function Rt(w,_,X,oe,se,de){let ye=r.convert(X.format,X.colorSpace),te=r.convert(X.type),ne=T(X.internalFormat,ye,te,X.normalized,X.colorSpace),me=i.get(_),P=i.get(X);if(P.__renderTarget=_,!me.__hasExternalTextures){let ie=Math.max(1,_.width>>de),ee=Math.max(1,_.height>>de);se===n.TEXTURE_3D||se===n.TEXTURE_2D_ARRAY?t.texImage3D(se,de,ne,ie,ee,_.depth,0,ye,te,null):t.texImage2D(se,de,ne,ie,ee,0,ye,te,null)}t.bindFramebuffer(n.FRAMEBUFFER,w),Me(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,oe,se,P.__webglTexture,0,At(_)):(se===n.TEXTURE_2D||se>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,oe,se,P.__webglTexture,de),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ei(w,_,X){if(n.bindRenderbuffer(n.RENDERBUFFER,w),_.depthBuffer){let oe=_.depthTexture,se=oe&&oe.isDepthTexture?oe.type:null,de=g(_.stencilBuffer,se),ye=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Me(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,At(_),de,_.width,_.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,At(_),de,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,de,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ye,n.RENDERBUFFER,w)}else{let oe=_.textures;for(let se=0;se<oe.length;se++){let de=oe[se],ye=r.convert(de.format,de.colorSpace),te=r.convert(de.type),ne=T(de.internalFormat,ye,te,de.normalized,de.colorSpace);Me(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,At(_),ne,_.width,_.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,At(_),ne,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,ne,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Qt(w,_,X){let oe=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,w),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let se=i.get(_.depthTexture);se.__renderTarget=_;let de=oe?_.depthTexture.image[0]:_.depthTexture.image;(!se.__webglTexture||de.width!==_.width||de.height!==_.height)&&(de.width=_.width,de.height=_.height,_.depthTexture.needsUpdate=!0),oe?pe(_.depthTexture,0):he(_.depthTexture,0);let ye=se.__webglTexture,te=At(_),ne=oe?n.TEXTURE_CUBE_MAP_POSITIVE_X+X:n.TEXTURE_2D,me=_.depthTexture.format===Pi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(_.depthTexture.format===wi)Me(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,ne,ye,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,me,ne,ye,0);else if(_.depthTexture.format===Pi)Me(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,ne,ye,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,me,ne,ye,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Pn(w){let _=i.get(w),X=w.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==w.depthTexture){let oe=w.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),oe){let se=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,oe.removeEventListener("dispose",se)};oe.addEventListener("dispose",se),_.__depthDisposeCallback=se}_.__boundDepthTexture=oe}if(w.depthTexture&&!_.__autoAllocateDepthBuffer)if(X)for(let oe=0;oe<6;oe++)Qt(_.__webglFramebuffer[oe],w,oe);else w.texture.mipmaps.length>0?Qt(_.__webglFramebuffer[0],w,0):Qt(_.__webglFramebuffer,w,0);else if(X){_.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[oe]),_.__webglDepthbuffer[oe]===void 0)_.__webglDepthbuffer[oe]=n.createRenderbuffer(),ei(_.__webglDepthbuffer[oe],w,!1);else{let se=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=_.__webglDepthbuffer[oe];n.bindRenderbuffer(n.RENDERBUFFER,de),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,de)}}else if(w.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),ei(_.__webglDepthbuffer,w,!1);else{let se=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,de),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,de)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function In(w,_,X){let oe=i.get(w);_!==void 0&&Rt(oe.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&Pn(w)}function Dn(w){let _=w.texture,X=i.get(w),oe=i.get(_);w.addEventListener("dispose",V),F(w);let se=w.textures,de=w.isWebGLCubeRenderTarget===!0,ye=se.length>1;if(ye||(oe.__webglTexture===void 0&&(oe.__webglTexture=n.createTexture()),oe.__version=_.version,o.memory.textures++),de){X.__webglFramebuffer=[];for(let te=0;te<6;te++)if(_.mipmaps.length>0){X.__webglFramebuffer[te]=[];for(let ne=0;ne<_.mipmaps.length;ne++)X.__webglFramebuffer[te][ne]=n.createFramebuffer()}else X.__webglFramebuffer[te]=n.createFramebuffer()}else{if(_.mipmaps.length>0){X.__webglFramebuffer=[];for(let te=0;te<_.mipmaps.length;te++)X.__webglFramebuffer[te]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(ye)for(let te=0,ne=se.length;te<ne;te++){let me=i.get(se[te]);me.__webglTexture===void 0&&(me.__webglTexture=n.createTexture(),o.memory.textures++)}if(w.samples>0&&Me(w)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let te=0;te<se.length;te++){let ne=se[te];X.__webglColorRenderbuffer[te]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[te]);let me=r.convert(ne.format,ne.colorSpace),P=r.convert(ne.type),ie=T(ne.internalFormat,me,P,ne.normalized,ne.colorSpace,w.isXRRenderTarget===!0),ee=At(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,ee,ie,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+te,n.RENDERBUFFER,X.__webglColorRenderbuffer[te])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),ei(X.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(de){t.bindTexture(n.TEXTURE_CUBE_MAP,oe.__webglTexture),Ze(n.TEXTURE_CUBE_MAP,_);for(let te=0;te<6;te++)if(_.mipmaps.length>0)for(let ne=0;ne<_.mipmaps.length;ne++)Rt(X.__webglFramebuffer[te][ne],w,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ne);else Rt(X.__webglFramebuffer[te],w,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);A(_)?S(n.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}else if(ye){for(let te=0,ne=se.length;te<ne;te++){let me=se[te],P=i.get(me),ie=n.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ie=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ie,P.__webglTexture),Ze(ie,me),Rt(X.__webglFramebuffer,w,me,n.COLOR_ATTACHMENT0+te,ie,0),A(me)&&S(ie)}t.unbindTexture()}else{let te=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(te=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(te,oe.__webglTexture),Ze(te,_),_.mipmaps.length>0)for(let ne=0;ne<_.mipmaps.length;ne++)Rt(X.__webglFramebuffer[ne],w,_,n.COLOR_ATTACHMENT0,te,ne);else Rt(X.__webglFramebuffer,w,_,n.COLOR_ATTACHMENT0,te,0);A(_)?S(te):_.mipmaps.length>0&&n.texParameteri(te,n.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}w.depthBuffer&&Pn(w)}function z(w){let _=w.textures;for(let X=0,oe=_.length;X<oe;X++){let se=_[X];if(A(se)&&se.mipmapsAutoUpdate===!0){let de=E(w),ye=i.get(se).__webglTexture;t.bindTexture(de,ye),S(de),t.unbindTexture()}}}let Ln=[];function Et(w){if(w.samples>0){if(Me(w)===!1){let _=w.textures,X=w.width,oe=w.height,se=n.COLOR_BUFFER_BIT,de=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=i.get(w),te=_.length>1;if(te)for(let me=0;me<_.length;me++)t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let me=0;me<_.length;me++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(se|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(se|=n.STENCIL_BUFFER_BIT)),te){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ye.__webglColorRenderbuffer[me]);let P=i.get(_[me]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,P,0)}n.blitFramebuffer(0,0,X,oe,0,0,X,oe,se,n.NEAREST),l===!0&&(Ln.length=0,Ln.push(n.COLOR_ATTACHMENT0+me),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&Ln.push(de),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ln))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),te)for(let me=0;me<_.length;me++){t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,ye.__webglColorRenderbuffer[me]);let P=i.get(_[me]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,P,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let _=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function At(w){return Math.min(s.maxSamples,w.samples)}function Me(w){let _=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Yt(w){let _=o.render.frame;h.get(w)!==_&&(h.set(w,_),w.update())}function Be(w,_){let X=w.colorSpace,oe=w.format,se=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||X!==cs&&X!==Ii&&(tt.getTransfer(X)===pt?(oe!==Zn||se!==Tn)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ze("WebGLTextures: Unsupported texture color space:",X)),_}function Ve(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=be,this.resetTextureUnits=q,this.getTextureUnits=Q,this.setTextureUnits=le,this.setTexture2D=he,this.setTexture2DArray=Se,this.setTexture3D=De,this.setTextureCube=pe,this.rebindTextures=In,this.setupRenderTarget=Dn,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=Pn,this.setupFrameBufferTexture=Rt,this.useMultisampledRTT=Me,this.dispose=R}function z_(n,e){function t(i,s=Ii){let r,o=tt.getTransfer(s);if(i===Tn)return n.UNSIGNED_BYTE;if(i===Na)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ua)return n.UNSIGNED_SHORT_5_5_5_1;if(i===zc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Hc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Bc)return n.BYTE;if(i===kc)return n.SHORT;if(i===sr)return n.UNSIGNED_SHORT;if(i===La)return n.INT;if(i===Xn)return n.UNSIGNED_INT;if(i===qn)return n.FLOAT;if(i===Yn)return n.HALF_FLOAT;if(i===Gc)return n.ALPHA;if(i===Vc)return n.RGB;if(i===Zn)return n.RGBA;if(i===wi)return n.DEPTH_COMPONENT;if(i===Pi)return n.DEPTH_STENCIL;if(i===Wc)return n.RED;if(i===Fa)return n.RED_INTEGER;if(i===ji)return n.RG;if(i===Oa)return n.RG_INTEGER;if(i===Ba)return n.RGBA_INTEGER;if(i===Jr||i===$r||i===Kr||i===jr)if(o===pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Jr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Jr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===$r)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Kr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===jr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ka||i===za||i===Ha||i===Ga)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ka)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===za)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ha)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ga)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Va||i===Wa||i===Xa||i===qa||i===Ya||i===Qr||i===Za)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Va||i===Wa)return o===pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Xa)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===qa)return r.COMPRESSED_R11_EAC;if(i===Ya)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Qr)return r.COMPRESSED_RG11_EAC;if(i===Za)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ja||i===$a||i===Ka||i===ja||i===Qa||i===el||i===tl||i===nl||i===il||i===sl||i===rl||i===ol||i===al||i===ll)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ja)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===$a)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ka)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ja)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Qa)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===el)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===tl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===nl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===il)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===sl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===rl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ol)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===al)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ll)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===cl||i===hl||i===ul)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===cl)return o===pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===hl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ul)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===dl||i===fl||i===eo||i===pl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===dl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===fl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===eo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===pl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===fs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var H_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,G_=`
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

}`,_h=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new kr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new oi({vertexShader:H_,fragmentShader:G_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ct(new qi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yh=class extends ii{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,x=null,v=typeof XRWebGLBinding<"u",m=new _h,p={},b=t.getContextAttributes(),A=null,S=null,E=[],T=[],g=new He,M=null,F=null,C=new yn;C.viewport=new Ct;let O=new yn;O.viewport=new Ct;let V=[C,O],K=new Aa,D=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let he=E[J];return he===void 0&&(he=new Ys,E[J]=he),he.getTargetRaySpace()},this.getControllerGrip=function(J){let he=E[J];return he===void 0&&(he=new Ys,E[J]=he),he.getGripSpace()},this.getHand=function(J){let he=E[J];return he===void 0&&(he=new Ys,E[J]=he),he.getHandSpace()};function L(J){let he=T.indexOf(J.inputSource);if(he===-1)return;let Se=E[he];Se!==void 0&&(Se.update(J.inputSource,J.frame,c||o),Se.dispatchEvent({type:J.type,data:J.inputSource}))}function U(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",Z);for(let J=0;J<E.length;J++){let he=T[J];he!==null&&(T[J]=null,E[J].disconnect(he))}D=null,R=null,m.reset();for(let J in p)delete p[J];if(e.setRenderTarget(A),f=null,u=null,d=null,s=null,S=null,be.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(g.width,g.height,!1),F!==null){let J=F.camera;J.fov=F.fov,J.zoom=F.zoom,J.updateProjectionMatrix(),F=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",U),s.addEventListener("inputsourceschange",Z),b.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(g),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,De=null,pe=null;b.depth&&(pe=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=b.stencil?Pi:wi,De=b.stencil?fs:Xn);let Fe={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Fe),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),S=new bn(u.textureWidth,u.textureHeight,{format:Zn,type:Tn,depthTexture:new Ci(u.textureWidth,u.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Se={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Se),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new bn(f.framebufferWidth,f.framebufferHeight,{format:Zn,type:Tn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),be.setContext(s),be.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z(J){for(let he=0;he<J.removed.length;he++){let Se=J.removed[he],De=T.indexOf(Se);De>=0&&(T[De]=null,E[De].disconnect(Se))}for(let he=0;he<J.added.length;he++){let Se=J.added[he],De=T.indexOf(Se);if(De===-1){for(let Fe=0;Fe<E.length;Fe++)if(Fe>=T.length){T.push(Se),De=Fe;break}else if(T[Fe]===null){T[Fe]=Se,De=Fe;break}if(De===-1)break}let pe=E[De];pe&&pe.connect(Se)}}function G(J,he){he===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(he.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let he=J.near,Se=J.far;m.texture!==null&&(m.depthNear>0&&(he=m.depthNear),m.depthFar>0&&(Se=m.depthFar)),K.near=O.near=C.near=he,K.far=O.far=C.far=Se,(D!==K.near||R!==K.far)&&(s.updateRenderState({depthNear:K.near,depthFar:K.far}),D=K.near,R=K.far),K.layers.mask=J.layers.mask|6,C.layers.mask=K.layers.mask&-5,O.layers.mask=K.layers.mask&-3;let De=J.parent,pe=K.cameras;G(K,De);for(let Fe=0;Fe<pe.length;Fe++)G(pe[Fe],De);K.projectionMatrix.copy(C.projectionMatrix),K.projectionMatrixInverse.copy(C.projectionMatrixInverse),F===null&&J.isPerspectiveCamera&&(F={camera:J,fov:J.fov,zoom:J.zoom}),q(J,K,De)};function q(J,he,Se){Se===null?J.matrix.copy(he.matrixWorld):(J.matrix.copy(Se.matrixWorld),J.matrix.invert(),J.matrix.multiply(he.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(he.projectionMatrix),J.projectionMatrixInverse.copy(he.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Ws*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return K},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(K)},this.getCameraTexture=function(J){return p[J]};let Q=null;function le(J,he){if(h=he.getViewerPose(c||o),x=he,h!==null){let Se=h.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let De=!1;Se.length!==K.cameras.length&&(K.cameras.length=0,De=!0);for(let Oe=0;Oe<Se.length;Oe++){let Ze=Se[Oe],ft=null;if(f!==null)ft=f.getViewport(Ze);else{let zt=d.getViewSubImage(u,Ze);ft=zt.viewport,Oe===0&&(e.setRenderTargetTextures(S,zt.colorTexture,zt.depthStencilTexture),e.setRenderTarget(S))}let Qe=V[Oe];Qe===void 0&&(Qe=new yn,Qe.layers.enable(Oe),Qe.viewport=new Ct,V[Oe]=Qe),Qe.matrix.fromArray(Ze.transform.matrix),Qe.matrix.decompose(Qe.position,Qe.quaternion,Qe.scale),Qe.projectionMatrix.fromArray(Ze.projectionMatrix),Qe.projectionMatrixInverse.copy(Qe.projectionMatrix).invert(),Qe.viewport.set(ft.x,ft.y,ft.width,ft.height),Oe===0&&(K.matrix.copy(Qe.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale)),De===!0&&K.cameras.push(Qe)}let pe=s.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=i.getBinding();let Oe=d.getDepthInformation(Se[0]);Oe&&Oe.isValid&&Oe.texture&&m.init(Oe,s.renderState)}if(pe&&pe.includes("camera-access")&&v){e.state.unbindTexture(),d=i.getBinding();for(let Oe=0;Oe<Se.length;Oe++){let Ze=Se[Oe].camera;if(Ze){let ft=p[Ze];ft||(ft=new kr,p[Ze]=ft);let Qe=d.getCameraImage(Ze);ft.sourceTexture=Qe}}}}for(let Se=0;Se<E.length;Se++){let De=T[Se],pe=E[Se];De!==null&&pe!==void 0&&pe.update(De,he,c||o)}Q&&Q(J,he),he.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:he}),x=null}let be=new Xd;be.setAnimationLoop(le),this.setAnimationLoop=function(J){Q=J},this.dispose=function(){}}},V_=new xt,tf=new Ge;tf.set(-1,0,0,0,1,0,0,0,1);function W_(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,th(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,A,S){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,S)):p.isMeshMatcapMaterial?(r(m,p),x(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,b,A):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===ln&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===ln&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=e.get(p),A=b.envMap,S=b.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(V_.makeRotationFromEuler(S)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(tf),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,A){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=A*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,b){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ln&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let b=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function X_(n,e,t,i){let s={},r={};function o(b,A){let S=A.program;i.uniformBlockBinding(b,S,s[b.id])}function a(b,A){let S=s[b.id];S===void 0&&(x(b),S=l(b),s[b.id]=S,b.addEventListener("dispose",m));let E=A.program;i.updateUBOMapping(b,E);let T=e.render.frame;r[b.id]!==T&&(c(b),r[b.id]=T)}function l(b){let A=n.createBuffer(),S=b.__size,E=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,S,E),n.bindBuffer(n.UNIFORM_BUFFER,null),A}function c(b){let A=s[b.id],S=b.uniforms,E=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let T=0,g=S.length;T<g;T++){let M=S[T];if(Array.isArray(M))for(let F=0,C=M.length;F<C;F++)h(M[F],T,F,E);else h(M,T,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(b,A,S,E){if(u(b,A,S,E)===!0){let T=b.__offset,g=b.value;if(Array.isArray(g)){let M=0;for(let F=0;F<g.length;F++){let C=g[F],O=v(C,!0);d(C,b.__data,M),M+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,b.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,b.__data)}}function d(b,A,S){typeof b=="number"||typeof b=="boolean"?A[S]=b:b.isMatrix3?(A[S]=b.elements[0],A[S+1]=b.elements[1],A[S+2]=b.elements[2],A[S+3]=0,A[S+4]=b.elements[3],A[S+5]=b.elements[4],A[S+6]=b.elements[5],A[S+7]=0,A[S+8]=b.elements[6],A[S+9]=b.elements[7],A[S+10]=b.elements[8],A[S+11]=0):ArrayBuffer.isView(b)?A.set(b.subarray(0,A.length-S),S):b.toArray(A,S)}function u(b,A,S,E){let T=b.value,g=A+"_"+S;if(Array.isArray(T)){E[g]===void 0&&(E[g]=[]);let M=E[g],F=!1;for(let C=0;C<T.length;C++)f(T[C],M,C)===!0&&(F=!0);return F}return f(T,E,g)}function f(b,A,S){if(A[S]===void 0)return typeof b=="number"||typeof b=="boolean"?A[S]=b:ArrayBuffer.isView(b)?A[S]=b.slice():A[S]=b.clone(),!0;{let E=A[S];if(typeof b=="number"||typeof b=="boolean"){if(E!==b)return A[S]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(E.equals(b)===!1)return E.copy(b),!0}}return!1}function x(b){let A=b.uniforms,S=0,E=16;for(let g=0,M=A.length;g<M;g++){let F=Array.isArray(A[g])?A[g]:[A[g]];for(let C=0,O=F.length;C<O;C++){let V=F[C],K=Array.isArray(V.value)?V.value:[V.value],D=Array.isArray(A[g])||Array.isArray(V.value),R=S;for(let U=0,Z=K.length;U<Z;U++){let G=K[U],q=v(G,D),Q=S%E,le=Q%q.boundary,be=Q+le;S+=le,be!==0&&E-be<q.storage&&(S+=E-be),U===0&&(R=S),S+=q.storage}let L=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new L((S-R)/Float32Array.BYTES_PER_ELEMENT),V.__offset=R}}let T=S%E;return T>0&&(S+=E-T),b.__size=S,b.__cache={},this}function v(b,A){let S={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(S.boundary=4,S.storage=4):b.isVector2?(S.boundary=8,S.storage=8):b.isVector3||b.isColor?(S.boundary=16,S.storage=12):b.isVector4?(S.boundary=16,S.storage=16):b.isMatrix3?(S.boundary=16,S.storage=48):b.isMatrix4?(S.boundary=16,S.storage=64):b.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(S.boundary=16,S.storage=b.byteLength):ke("WebGLRenderer: Unsupported uniform value type.",b),A===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(b){let A=b.target;A.removeEventListener("dispose",m),n.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function p(){for(let b in s)n.deleteBuffer(s[b]);s={},r={}}return{bind:o,update:a,dispose:p}}var q_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),li=null;function Y_(){return li===null&&(li=new ua(q_,16,16,ji,Yn),li.name="DFG_LUT",li.minFilter=an,li.magFilter=an,li.wrapS=ni,li.wrapT=ni,li.generateMipmaps=!1,li.needsUpdate=!0),li}var vl=class{constructor(e={}){let{canvas:t=md(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Tn}=e;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=o;let v=f,m=new Set([Ba,Oa,Fa]),p=new Set([Tn,Xn,sr,fs,Na,Ua]),b=new Uint32Array(4),A=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},E=null,T=null,g=[],M=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,O=!1,V=null,K=null,D=null,R=null;this._outputColorSpace=Cn;let L=0,U=0,Z=null,G=-1,q=null,Q=new Ct,le=new Ct,be=null,J=new $e(0),he=0,Se=t.width,De=t.height,pe=1,Fe=null,_t=null,Oe=new Ct(0,0,Se,De),Ze=new Ct(0,0,Se,De),ft=!1,Qe=new Wi,zt=new da,Ut=!1,Sn=!1,Rt=new xt,ei=new H,Qt=new Ct,Pn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},In=!1;function Dn(){return Z===null?pe:1}let z=i;function Ln(y,N){return t.getContext(y,N)}let Et,At,Me,Yt,Be,Ve,w,_,X,oe,se,de,ye,te,ne,me,P,ie,ee,ge,ue,fe,Ne;try{let y={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ue,!1),t.addEventListener("webglcontextrestored",Je,!1),t.addEventListener("webglcontextcreationerror",we,!1),z===null){let N="webgl2";if(z=Ln(N,y),z===null)throw Ln(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ke()}catch(y){throw t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",Je,!1),t.removeEventListener("webglcontextcreationerror",we,!1),ze("WebGLRenderer: "+y.message),y}function Ke(){Et=new sx(z),Et.init(),ue=new z_(z,Et),At=new Yg(z,Et,e,ue),Me=new B_(z,Et),At.reversedDepthBuffer&&u&&Me.buffers.depth.setReversed(!0),K=z.createFramebuffer(),D=z.createFramebuffer(),R=z.createFramebuffer(),Yt=new ax(z),Be=new w_,Ve=new k_(z,Et,Me,Be,At,ue,Yt),w=new ix(C),_=new c0(z),fe=new Xg(z,_),X=new rx(z,_,Yt,fe),oe=new cx(z,X,_,fe,Yt),ie=new lx(z,At,Ve),ne=new Zg(Be),se=new S_(C,w,Et,At,fe,ne),de=new W_(C,Be),ye=new E_,te=new D_(Et),P=new Wg(C,w,Me,oe,x,l),me=new O_(C,oe,At),Ne=new X_(z,Yt,At,Me),ee=new qg(z,Et,Yt),ge=new ox(z,Et,Yt),Yt.programs=se.programs,C.capabilities=At,C.extensions=Et,C.properties=Be,C.renderLists=ye,C.shadowMap=me,C.state=Me,C.info=Yt}v!==Tn&&(F=new ux(v,t.width,t.height,a,s,r));let ce=new yh(C,z);this.xr=ce,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let y=Et.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=Et.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(y){y!==void 0&&(pe=y,this.setSize(Se,De,!1))},this.getSize=function(y){return y.set(Se,De)},this.setSize=function(y,N,$=!0){if(ce.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}Se=y,De=N,t.width=Math.floor(y*pe),t.height=Math.floor(N*pe),$===!0&&(t.style.width=y+"px",t.style.height=N+"px"),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,y,N)},this.getDrawingBufferSize=function(y){return y.set(Se*pe,De*pe).floor()},this.setDrawingBufferSize=function(y,N,$){Se=y,De=N,pe=$,t.width=Math.floor(y*$),t.height=Math.floor(N*$),this.setViewport(0,0,y,N)},this.setEffects=function(y){if(v===Tn){ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let N=0;N<y.length;N++)if(y[N].isOutputPass===!0){ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(Q)},this.getViewport=function(y){return y.copy(Oe)},this.setViewport=function(y,N,$,W){y.isVector4?Oe.set(y.x,y.y,y.z,y.w):Oe.set(y,N,$,W),Me.viewport(Q.copy(Oe).multiplyScalar(Dn()).round())},this.getScissor=function(y){return y.copy(Ze)},this.setScissor=function(y,N,$,W){y.isVector4?Ze.set(y.x,y.y,y.z,y.w):Ze.set(y,N,$,W),Me.scissor(le.copy(Ze).multiplyScalar(Dn()).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(y){Me.setScissorTest(ft=y)},this.setOpaqueSort=function(y){Fe=y},this.setTransparentSort=function(y){_t=y},this.getClearColor=function(y){return y.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(y=!0,N=!0,$=!0){let W=0;if(y){let Y=!1;if(Z!==null){let ve=Z.texture.format;Y=m.has(ve)}if(Y){let ve=Z.texture.type,Ce=p.has(ve),_e=P.getClearColor(),Ee=P.getClearAlpha(),Ie=_e.r,Xe=_e.g,nt=_e.b;Ce?(b[0]=Ie,b[1]=Xe,b[2]=nt,b[3]=Ee,z.clearBufferuiv(z.COLOR,0,b)):(A[0]=Ie,A[1]=Xe,A[2]=nt,A[3]=Ee,z.clearBufferiv(z.COLOR,0,A))}else W|=z.COLOR_BUFFER_BIT}N&&(W|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(W|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&z.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),V=y},this.dispose=function(){t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",Je,!1),t.removeEventListener("webglcontextcreationerror",we,!1),P.dispose(),ye.dispose(),te.dispose(),Ve.dispose(),Be.dispose(),w.dispose(),oe.dispose(),X.dispose(),fe.dispose(),Ne.dispose(),se.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",jh),ce.removeEventListener("sessionend",Qh),ns.stop()};function Ue(y){y.preventDefault(),Cr("WebGLRenderer: Context Lost."),O=!0}function Je(){Cr("WebGLRenderer: Context Restored."),O=!1;let y=Yt.autoReset,N=me.enabled,$=me.autoUpdate,W=me.needsUpdate,Y=me.type;Ke(),Yt.autoReset=y,me.enabled=N,me.autoUpdate=$,me.needsUpdate=W,me.type=Y}function we(y){ze("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function gt(y){let N=y.target;N.removeEventListener("dispose",gt),en(N)}function en(y){Oi(y),Be.remove(y)}function Oi(y){let N=Be.get(y).programs;N!==void 0&&(N.forEach(function($){se.releaseProgram($)}),y.isShaderMaterial&&se.releaseShaderCache(y))}this.renderBufferDirect=function(y,N,$,W,Y,ve){N===null&&(N=Pn);let Ce=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,_e=hp(y,N,$,W,Y);Me.setMaterial(W,Ce);let Ee=$.index,Ie=1;if(W.wireframe===!0){if(Ee=X.getWireframeAttribute($),Ee===void 0)return;Ie=2}let Xe=$.drawRange,nt=$.attributes.position,Re=Xe.start*Ie,it=(Xe.start+Xe.count)*Ie;ve!==null&&(Re=Math.max(Re,ve.start*Ie),it=Math.min(it,(ve.start+ve.count)*Ie)),Ee!==null?(Re=Math.max(Re,0),it=Math.min(it,Ee.count)):nt!=null&&(Re=Math.max(Re,0),it=Math.min(it,nt.count));let Ht=it-Re;if(Ht<0||Ht===1/0)return;fe.setup(Y,W,_e,$,Ee);let Mt,vt=ee;if(Ee!==null&&(Mt=_.get(Ee),vt=ge,vt.setIndex(Mt)),Y.isMesh)W.wireframe===!0?(Me.setLineWidth(W.wireframeLinewidth*Dn()),vt.setMode(z.LINES)):vt.setMode(z.TRIANGLES);else if(Y.isLine){let hn=W.linewidth;hn===void 0&&(hn=1),Me.setLineWidth(hn*Dn()),Y.isLineSegments?vt.setMode(z.LINES):Y.isLineLoop?vt.setMode(z.LINE_LOOP):vt.setMode(z.LINE_STRIP)}else Y.isPoints?vt.setMode(z.POINTS):Y.isSprite&&vt.setMode(z.TRIANGLES);if(Y.isBatchedMesh)if(Et.get("WEBGL_multi_draw"))vt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let hn=Y._multiDrawStarts,Pe=Y._multiDrawCounts,xn=Y._multiDrawCount,dt=Ee?_.get(Ee).bytesPerElement:1,is=Be.get(W).currentProgram.getUniforms();for(let un=0;un<xn;un++)is.setValue(z,"_gl_DrawID",un),vt.render(hn[un]/dt,Pe[un])}else if(Y.isInstancedMesh)vt.renderInstances(Re,Ht,Y.count);else if($.isInstancedBufferGeometry){let hn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Pe=Math.min($.instanceCount,hn);vt.renderInstances(Re,Ht,Pe)}else vt.render(Re,Ht)};function Kh(y,N,$,W){V!==null&&y.isNodeMaterial&&V.setObject(W,y),Ut===!0&&ne.setState(y,$,!1),y.transparent===!0&&y.side===cn&&y.forceSinglePass===!1?(y.side=ln,y.needsUpdate=!0,pr(y,N,W),y.side=Ki,y.needsUpdate=!0,pr(y,N,W),y.side=cn):pr(y,N,W)}this.compile=function(y,N,$=null){$===null&&($=y),V!==null&&V.renderStart(y,N,$),T=te.get($),T.init(N),M.push(T),$.traverseVisible(function(Y){Y.isLight&&Y.layers.test(N.layers)&&(T.pushLight(Y),Y.castShadow&&T.pushShadow(Y))}),y!==$&&y.traverseVisible(function(Y){Y.isLight&&Y.layers.test(N.layers)&&(T.pushLight(Y),Y.castShadow&&T.pushShadow(Y))}),T.setupLights(),V!==null&&V.updateLights(T.state.lightsArray),Sn=this.localClippingEnabled,Ut=ne.init(this.clippingPlanes,Sn),Ut===!0&&ne.setGlobalState(this.clippingPlanes,N),V!==null&&me.render(T.state.shadowsArray,$,N);let W=new Set;return y.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let ve=Y.material;if(ve)if(Array.isArray(ve))for(let Ce=0;Ce<ve.length;Ce++){let _e=ve[Ce];Kh(_e,$,N,Y),W.add(_e)}else Kh(ve,$,N,Y),W.add(ve)}),T=M.pop(),V!==null&&V.renderEnd(),W},this.compileAsync=function(y,N,$=null){let W=this.compile(y,N,$);return new Promise(Y=>{function ve(){if(W.forEach(function(Ce){let Ee=Be.get(Ce).currentProgram;(Ee===void 0||Ee.isReady())&&W.delete(Ce)}),W.size===0){Y(y);return}setTimeout(ve,10)}Et.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let Yl=null;function lp(y){Yl&&Yl(y)}function jh(){ns.stop()}function Qh(){ns.start()}let ns=new Xd;ns.setAnimationLoop(lp),typeof self<"u"&&ns.setContext(self),this.setAnimationLoop=function(y){Yl=y,ce.setAnimationLoop(y),y===null?ns.stop():ns.start()},ce.addEventListener("sessionstart",jh),ce.addEventListener("sessionend",Qh),this.render=function(y,N){if(N!==void 0&&N.isCamera!==!0){ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;V!==null&&V.renderStart(y,N);let $=ce.enabled===!0&&ce.isPresenting===!0,W=F!==null&&(Z===null||$)&&F.begin(C,Z);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(N),N=ce.getCamera()),y.isScene===!0&&y.onBeforeRender(C,y,N,Z),T=te.get(y,M.length),T.init(N),T.state.textureUnits=Ve.getTextureUnits(),M.push(T),Rt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?zt.setFromArrayCamera(N):Qe.setFromProjectionMatrix(Rt,Un,N.reversedDepth),Sn=this.localClippingEnabled,Ut=ne.init(this.clippingPlanes,Sn),E=ye.get(y,g.length),E.init(),g.push(E),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){let Ce=C.xr.getDepthSensingMesh();Ce!==null&&Zl(Ce,N,-1/0,C.sortObjects)}Zl(y,N,0,C.sortObjects),E.finish(),V!==null&&V.updateLights(T.state.lightsArray),C.sortObjects===!0&&E.sort(Fe,_t),In=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,In&&P.addToRenderList(E,y),this.info.autoReset===!0&&this.info.reset(),Ut===!0&&ne.beginShadows();let Y=T.state.shadowsArray;if(me.render(Y,y,N),Ut===!0&&ne.endShadows(),(W&&F.hasRenderPass())===!1){let Ce=E.opaque,_e=E.transmissive;if(T.setupLights(),N.isArrayCamera){let Ee=N.cameras;if(_e.length>0)for(let Ie=0,Xe=Ee.length;Ie<Xe;Ie++){let nt=Ee[Ie];tu(Ce,_e,y,nt)}In&&P.render(y);for(let Ie=0,Xe=Ee.length;Ie<Xe;Ie++){let nt=Ee[Ie];eu(E,y,nt,nt.viewport)}}else _e.length>0&&tu(Ce,_e,y,N),In&&P.render(y),eu(E,y,N)}Z!==null&&U===0&&(Ve.updateMultisampleRenderTarget(Z),Ve.updateRenderTargetMipmap(Z)),W&&F.end(C),y.isScene===!0&&y.onAfterRender(C,y,N),fe.resetDefaultState(),G=-1,q=null,M.pop(),M.length>0?(T=M[M.length-1],Ve.setTextureUnits(T.state.textureUnits),Ut===!0&&ne.setGlobalState(C.clippingPlanes,T.state.camera)):T=null,g.pop(),g.length>0?E=g[g.length-1]:E=null,V!==null&&V.renderEnd()};function Zl(y,N,$,W){if(y.visible===!1)return;if(y.layers.test(N.layers)){if(y.isGroup)$=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(N);else if(y.isLight)T.pushLight(y),y.castShadow&&T.pushShadow(y);else if(y.isSprite){let Ce=N.isArrayCamera?zt:Qe;if(!y.frustumCulled||y.intersectsFrustum(Ce)){W&&Qt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Rt);let _e=oe.update(y),Ee=y.material;Ee.visible&&E.push(y,_e,Ee,$,Qt.z,null,N)}}else if(y.isMesh||y.isLine||y.isPoints){let Ce=N.isArrayCamera?zt:Qe;if(!y.frustumCulled||y.intersectsFrustum(Ce)){let _e=oe.update(y),Ee=y.material;if(W&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Qt.copy(y.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),Qt.copy(_e.boundingSphere.center)),Qt.applyMatrix4(y.matrixWorld).applyMatrix4(Rt)),Array.isArray(Ee)){let Ie=_e.groups;for(let Xe=0,nt=Ie.length;Xe<nt;Xe++){let Re=Ie[Xe],it=Ee[Re.materialIndex];it&&it.visible&&E.push(y,_e,it,$,Qt.z,Re,N)}}else Ee.visible&&E.push(y,_e,Ee,$,Qt.z,null,N)}}}let ve=y.children;for(let Ce=0,_e=ve.length;Ce<_e;Ce++)Zl(ve[Ce],N,$,W)}function eu(y,N,$,W){let{opaque:Y,transmissive:ve,transparent:Ce}=y;T.setupLightsView($),Ut===!0&&ne.setGlobalState(C.clippingPlanes,$),W&&Me.viewport(Q.copy(W)),Y.length>0&&To(Y,N,$),ve.length>0&&To(ve,N,$),Ce.length>0&&To(Ce,N,$),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function tu(y,N,$,W){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[W.id]===void 0){let Re=Et.has("EXT_color_buffer_half_float")||Et.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[W.id]=new bn(1,1,{generateMipmaps:!0,type:Re?Yn:Tn,minFilter:Ri,samples:Math.max(4,At.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:tt.workingColorSpace})}let ve=T.state.transmissionRenderTarget[W.id],Ce=W.viewport||Q;ve.setSize(Ce.z*C.transmissionResolutionScale,Ce.w*C.transmissionResolutionScale);let _e=C.getRenderTarget(),Ee=C.getActiveCubeFace(),Ie=C.getActiveMipmapLevel();C.setRenderTarget(ve),C.getClearColor(J),he=C.getClearAlpha(),he<1&&C.setClearColor(16777215,.5),C.clear(),In&&P.render($);let Xe=C.toneMapping;C.toneMapping=ai;let nt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),T.setupLightsView(W),Ut===!0&&ne.setGlobalState(C.clippingPlanes,W),To(y,$,W),Ve.updateMultisampleRenderTarget(ve),Ve.updateRenderTargetMipmap(ve),Et.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let it=0,Ht=N.length;it<Ht;it++){let Mt=N[it],{object:vt,geometry:hn,material:Pe,group:xn}=Mt;if(Pe.side===cn&&vt.layers.test(W.layers)){let dt=Pe.side;Pe.side=ln,Pe.needsUpdate=!0,nu(vt,$,W,hn,Pe,xn),Pe.side=dt,Pe.needsUpdate=!0,Re=!0}}Re===!0&&(Ve.updateMultisampleRenderTarget(ve),Ve.updateRenderTargetMipmap(ve))}C.setRenderTarget(_e,Ee,Ie),C.setClearColor(J,he),nt!==void 0&&(W.viewport=nt),C.toneMapping=Xe}function To(y,N,$){let W=N.isScene===!0?N.overrideMaterial:null;for(let Y=0,ve=y.length;Y<ve;Y++){let Ce=y[Y],{object:_e,geometry:Ee,group:Ie}=Ce,Xe=Ce.material;Xe.allowOverride===!0&&W!==null&&(Xe=W),_e.layers.test($.layers)&&nu(_e,N,$,Ee,Xe,Ie)}}function nu(y,N,$,W,Y,ve){V!==null&&Y.isNodeMaterial&&V.setObject(y,Y),y.onBeforeRender(C,N,$,W,Y,ve),y.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),Y.onBeforeRender(C,N,$,W,y,ve),Y.transparent===!0&&Y.side===cn&&Y.forceSinglePass===!1?(Y.side=ln,Y.needsUpdate=!0,C.renderBufferDirect($,N,W,Y,y,ve),Y.side=Ki,Y.needsUpdate=!0,C.renderBufferDirect($,N,W,Y,y,ve),Y.side=cn):C.renderBufferDirect($,N,W,Y,y,ve),y.onAfterRender(C,N,$,W,Y,ve)}function iu(y){let N=0;for(let $ of y)$.texture!==null&&N++;return N}function pr(y,N,$){N.isScene!==!0&&(N=Pn);let W=Be.get(y),Y=T.state.lights,ve=T.state.shadowsArray,Ce=Y.state.version,_e=se.getParameters(y,Y.state,ve,N,$,T.state.lightProbeGridArray),Ee=se.getProgramCacheKey(_e),Ie=W.programs;W.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?N.environment:null,W.fog=N.fog;let Xe=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;W.envMap=w.get(y.envMap||W.environment,Xe),W.envMapRotation=W.environment!==null&&y.envMap===null?N.environmentRotation:y.envMapRotation,Ie===void 0&&(y.addEventListener("dispose",gt),Ie=new Map,W.programs=Ie,W.programVariants=new Map);let nt=Ie.get(Ee);if(nt!==void 0){if(W.currentProgram===nt&&W.lightsStateVersion===Ce)return ru(y,_e),nt}else _e.uniforms=se.getUniforms(y),V!==null&&y.isNodeMaterial&&V.build(y,$,_e),y.onBeforeCompile(_e,C),nt=se.acquireProgram(_e,Ee),Ie.set(Ee,nt),W.uniforms=_e.uniforms;let Re=W.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Re.clippingPlanes=ne.uniform),ru(y,_e),W.needsLights=dp(y),W.lightsStateVersion=Ce,W.needsLights&&(Re.ambientLightColor.value=Y.state.ambient,Re.lightProbe.value=Y.state.probe,Re.sunLights.value=Y.state.sun,Re.sunLightShadows.value=Y.state.sunShadow,Re.directionalLights.value=Y.state.directional,Re.directionalLightShadows.value=Y.state.directionalShadow,Re.spotLights.value=Y.state.spot,Re.spotLightShadows.value=Y.state.spotShadow,Re.rectAreaLights.value=Y.state.rectArea,Re.ltc_1.value=Y.state.rectAreaLTC1,Re.ltc_2.value=Y.state.rectAreaLTC2,Re.pointLights.value=Y.state.point,Re.pointLightShadows.value=Y.state.pointShadow,Re.hemisphereLights.value=Y.state.hemi,Re.sunShadowMatrix.value=Y.state.sunShadowMatrix,Re.sunShadowCascade.value=Y.state.sunShadowCascade,Re.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Re.spotLightMatrix.value=Y.state.spotLightMatrix,Re.spotLightMap.value=Y.state.spotLightMap,Re.pointShadowMatrix.value=Y.state.pointShadowMatrix),W.numLightProbeGrids=iu(T.state.lightProbeGridArray),W.currentProgram=nt,W.uniformsList=null,nt}function cp(y,N,$,W,Y){let ve=Be.get(y),Ce=ve.currentProgram.id+","+W+","+Y,_e=ve.programVariants.get(Ce);return _e===void 0?(_e=pr(y,N,$),ve.programVariants.set(Ce,_e)):(ve.currentProgram=_e,ve.uniformsList=null,ve.outputColorSpace=W,ve.toneMapping=Y),_e}function su(y){if(y.uniformsList===null){let N=y.currentProgram.getUniforms();y.uniformsList=rr.seqWithValue(N.seq,y.uniforms)}return y.uniformsList}function ru(y,N){let $=Be.get(y);$.outputColorSpace=N.outputColorSpace,$.batching=N.batching,$.batchingColor=N.batchingColor,$.instancing=N.instancing,$.instancingColor=N.instancingColor,$.instancingMorph=N.instancingMorph,$.skinning=N.skinning,$.morphTargets=N.morphTargets,$.morphNormals=N.morphNormals,$.morphColors=N.morphColors,$.morphTargetsCount=N.morphTargetsCount,$.numClippingPlanes=N.numClippingPlanes,$.numIntersection=N.numClipIntersection,$.vertexAlphas=N.vertexAlphas,$.vertexTangents=N.vertexTangents,$.toneMapping=N.toneMapping}function hp(y,N,$,W,Y){N.isScene!==!0&&(N=Pn),Ve.resetTextureUnits();let ve=N.fog,Ce=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?N.environment:null,_e=Z===null?C.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:tt.workingColorSpace,Ee=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ie=w.get(W.envMap||Ce,Ee),Xe=W.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,nt=!!$.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Re=!!$.morphAttributes.position,it=!!$.morphAttributes.normal,Ht=!!$.morphAttributes.color,Mt=ai;W.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Mt=C.toneMapping);let vt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,hn=vt!==void 0?vt.length:0,Pe=Be.get(W),xn=T.state.lights;if(Ut===!0&&(Sn===!0||y!==q)){let Pt=y===q&&W.id===G;ne.setState(W,y,Pt)}let dt=!1,is=!1;W.version===Pe.__version?Pe.needsLights&&Pe.lightsStateVersion!==xn.state.version||Y.isBatchedMesh&&Pe.batching===!1||!Y.isBatchedMesh&&Pe.batching===!0||Y.isBatchedMesh&&Pe.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Pe.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Pe.instancing===!1||!Y.isInstancedMesh&&Pe.instancing===!0||Y.isSkinnedMesh&&Pe.skinning===!1||!Y.isSkinnedMesh&&Pe.skinning===!0||Y.isInstancedMesh&&Pe.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Pe.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Pe.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Pe.instancingMorph===!1&&Y.morphTexture!==null||Pe.envMap!==Ie||W.fog===!0&&Pe.fog!==ve||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==ne.numPlanes||Pe.numIntersection!==ne.numIntersection)||Pe.vertexAlphas!==Xe||Pe.vertexTangents!==nt||Pe.morphTargets!==Re||Pe.morphNormals!==it||Pe.morphColors!==Ht||Pe.morphTargetsCount!==hn||Pe.numLightProbeGrids!==iu(T.state.lightProbeGridArray)?dt=!0:(Pe.outputColorSpace!==_e||Pe.toneMapping!==Mt)&&(is=!0):(dt=!0,Pe.__version=W.version);let un=Pe.currentProgram;(dt===!0||is===!0)&&(un=is===!0?cp(W,N,Y,_e,Mt):pr(W,N,Y),V&&W.isNodeMaterial&&V.onUpdateProgram(W,un,Pe));let Eo=!1,Bi=!1,ss=!1,lt=un.getUniforms(),on=Pe.uniforms;if(Me.useProgram(un.program)&&(Eo=!0,Bi=!0,ss=!0),W.id!==G&&(G=W.id,Bi=!0),Eo||q!==y){Me.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),lt.setValue(z,"projectionMatrix",y.projectionMatrix),lt.setValue(z,"viewMatrix",y.matrixWorldInverse);let tn=lt.map.cameraPosition;tn!==void 0&&tn.setValue(z,ei.setFromMatrixPosition(y.matrixWorld)),At.logarithmicDepthBuffer&&lt.setValue(z,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&lt.setValue(z,"isOrthographic",y.isOrthographicCamera===!0),q!==y&&(q=y,Bi=!0,ss=!0)}if(Pe.needsLights&&(xn.state.sunShadowMap.length>0&&lt.setValue(z,"sunShadowMap",xn.state.sunShadowMap,Ve),xn.state.directionalShadowMap.length>0&&lt.setValue(z,"directionalShadowMap",xn.state.directionalShadowMap,Ve),xn.state.spotShadowMap.length>0&&lt.setValue(z,"spotShadowMap",xn.state.spotShadowMap,Ve),xn.state.pointShadowMap.length>0&&lt.setValue(z,"pointShadowMap",xn.state.pointShadowMap,Ve)),Y.isSkinnedMesh){lt.setOptional(z,Y,"bindMatrix"),lt.setOptional(z,Y,"bindMatrixInverse");let Pt=Y.skeleton;Pt&&(Pt.boneTexture===null&&Pt.computeBoneTexture(),lt.setValue(z,"boneTexture",Pt.boneTexture,Ve))}Y.isBatchedMesh&&(lt.setOptional(z,Y,"batchingTexture"),lt.setValue(z,"batchingTexture",Y._matricesTexture,Ve),lt.setOptional(z,Y,"batchingIdTexture"),lt.setValue(z,"batchingIdTexture",Y._indirectTexture,Ve),lt.setOptional(z,Y,"batchingColorTexture"),Y._colorsTexture!==null&&lt.setValue(z,"batchingColorTexture",Y._colorsTexture,Ve));let On=$.morphAttributes;if((On.position!==void 0||On.normal!==void 0||On.color!==void 0)&&ie.update(Y,$,un),(Bi||Pe.receiveShadow!==Y.receiveShadow)&&(Pe.receiveShadow=Y.receiveShadow,lt.setValue(z,"receiveShadow",Y.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&N.environment!==null&&(on.envMapIntensity.value=N.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=Y_()),Bi){if(lt.setValue(z,"toneMappingExposure",C.toneMappingExposure),Pe.needsLights&&up(on,ss),ve&&W.fog===!0&&de.refreshFogUniforms(on,ve),de.refreshMaterialUniforms(on,W,pe,De,T.state.transmissionRenderTarget[y.id]),Pe.needsLights&&Pe.numLightProbeGrids>0){let Pt=S,tn=0;for(let gi of T.state.lightProbeGridArray)gi.texture!==null&&(Pt.textures[tn]=gi.texture,Pt.min[tn]=gi.boundingBox.min,Pt.max[tn]=gi.boundingBox.max,Pt.resolution[tn]=gi.resolution,tn++);for(let gi in Pt)Pt[gi].length=tn;on.probesSH.value=Pt.textures,on.probesMin.value=Pt.min,on.probesMax.value=Pt.max,on.probesResolution.value=Pt.resolution}rr.upload(z,su(Pe),on,Ve)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(rr.upload(z,su(Pe),on,Ve),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&lt.setValue(z,"center",Y.center),lt.setValue(z,"modelViewMatrix",Y.modelViewMatrix),lt.setValue(z,"normalMatrix",Y.normalMatrix),lt.setValue(z,"modelMatrix",Y.matrixWorld),W.uniformsGroups!==void 0){let Pt=W.uniformsGroups;for(let tn=0,gi=Pt.length;tn<gi;tn++){let au=Pt[tn];Ne.update(au,un),Ne.bind(au,un)}}return un}function up(y,N){y.ambientLightColor.needsUpdate=N,y.lightProbe.needsUpdate=N,y.sunLights.needsUpdate=N,y.sunLightShadows.needsUpdate=N,y.directionalLights.needsUpdate=N,y.directionalLightShadows.needsUpdate=N,y.pointLights.needsUpdate=N,y.pointLightShadows.needsUpdate=N,y.spotLights.needsUpdate=N,y.spotLightShadows.needsUpdate=N,y.rectAreaLights.needsUpdate=N,y.hemisphereLights.needsUpdate=N}function dp(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(y,N,$){let W=Be.get(y);W.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Be.get(y.texture).__webglTexture=N,Be.get(y.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:$,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,N){let $=Be.get(y);$.__webglFramebuffer=N,$.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(y,N=0,$=0){Z=y,L=N,U=$;let W=null,Y=!1,ve=!1;if(y){let _e=Be.get(y);if(_e.__useDefaultFramebuffer!==void 0){Me.bindFramebuffer(z.FRAMEBUFFER,_e.__webglFramebuffer),Q.copy(y.viewport),le.copy(y.scissor),be=y.scissorTest,Me.viewport(Q),Me.scissor(le),Me.setScissorTest(be),G=-1;return}else if(_e.__webglFramebuffer===void 0)Ve.setupRenderTarget(y);else if(_e.__hasExternalTextures)Ve.rebindTextures(y,Be.get(y.texture).__webglTexture,Be.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Xe=y.depthTexture;if(_e.__boundDepthTexture!==Xe){if(Xe!==null&&Be.has(Xe)&&(y.width!==Xe.image.width||y.height!==Xe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(y)}}let Ee=y.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(ve=!0);let Ie=Be.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Ie[N])?W=Ie[N][$]:W=Ie[N],Y=!0):y.samples>0&&Ve.useMultisampledRTT(y)===!1?W=Be.get(y).__webglMultisampledFramebuffer:Array.isArray(Ie)?W=Ie[$]:W=Ie,Q.copy(y.viewport),le.copy(y.scissor),be=y.scissorTest}else Q.copy(Oe).multiplyScalar(pe).floor(),le.copy(Ze).multiplyScalar(pe).floor(),be=ft;if($!==0&&(W=K),Me.bindFramebuffer(z.FRAMEBUFFER,W)&&Me.drawBuffers(y,W),Me.viewport(Q),Me.scissor(le),Me.setScissorTest(be),Y){let _e=Be.get(y.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+N,_e.__webglTexture,$)}else if(ve){let _e=N;for(let Ee=0;Ee<y.textures.length;Ee++){let Ie=Be.get(y.textures[Ee]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Ee,Ie.__webglTexture,$,_e)}}else if(y!==null&&$!==0){let _e=Be.get(y.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,_e.__webglTexture,$)}G=-1};function ou(y){let N=Be.get(y);return(N.__readFormat!==y.format||N.__readType!==y.type)&&(N.__readFormat=y.format,N.__readType=y.type,N.__formatReadable=At.textureFormatReadable(y.format),N.__typeReadable=At.textureTypeReadable(y.type)),N}this.readRenderTargetPixels=function(y,N,$,W,Y,ve,Ce,_e=0){if(!(y&&y.isWebGLRenderTarget)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Be.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ee=Ee[Ce],Array.isArray(Ee)&&(Ee=Ee[0])),Ee){Me.bindFramebuffer(z.FRAMEBUFFER,Ee);try{let Ie=y.textures[_e],Xe=Ie.format,nt=Ie.type;y.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+_e);let Re=ou(Ie);if(Re.__formatReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Re.__typeReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=y.width-W&&$>=0&&$<=y.height-Y&&z.readPixels(N,$,W,Y,ue.convert(Xe),ue.convert(nt),ve)}finally{let Ie=Z!==null?Be.get(Z).__webglFramebuffer:null;Me.bindFramebuffer(z.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(y,N,$,W,Y,ve,Ce,_e=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Be.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ee=Ee[Ce],Array.isArray(Ee)&&(Ee=Ee[0])),Ee)if(N>=0&&N<=y.width-W&&$>=0&&$<=y.height-Y){Me.bindFramebuffer(z.FRAMEBUFFER,Ee);let Ie=y.textures[_e],Xe=Ie.format,nt=Ie.type;y.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+_e);let Re=ou(Ie);if(Re.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Re.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let it=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,it),z.bufferData(z.PIXEL_PACK_BUFFER,ve.byteLength,z.STREAM_READ),z.readPixels(N,$,W,Y,ue.convert(Xe),ue.convert(nt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let Ht=Z!==null?Be.get(Z).__webglFramebuffer:null;Me.bindFramebuffer(z.FRAMEBUFFER,Ht);let Mt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await xd(z,Mt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,it),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,ve),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(it),z.deleteSync(Mt),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,N=null,$=0){let W=Math.pow(2,-$),Y=Math.floor(y.image.width*W),ve=Math.floor(y.image.height*W),Ce=N!==null?N.x:0,_e=N!==null?N.y:0;Ve.setTexture2D(y,0),z.copyTexSubImage2D(z.TEXTURE_2D,$,0,0,Ce,_e,Y,ve),Me.unbindTexture()},this.copyTextureToTexture=function(y,N,$=null,W=null,Y=0,ve=0){let Ce,_e,Ee,Ie,Xe,nt,Re,it,Ht,Mt=y.isCompressedTexture?y.mipmaps[ve]:y.image;if($!==null)Ce=$.max.x-$.min.x,_e=$.max.y-$.min.y,Ee=$.isBox3?$.max.z-$.min.z:1,Ie=$.min.x,Xe=$.min.y,nt=$.isBox3?$.min.z:0;else{let lt=Math.pow(2,-Y);Ce=Math.floor(Mt.width*lt),_e=Math.floor(Mt.height*lt),y.isDataArrayTexture?Ee=Mt.depth:y.isData3DTexture?Ee=Math.floor(Mt.depth*lt):Ee=1,Ie=0,Xe=0,nt=0}W!==null?(Re=W.x,it=W.y,Ht=W.z):(Re=0,it=0,Ht=0);let vt=ue.convert(N.format),hn=ue.convert(N.type),Pe;N.isData3DTexture?(Ve.setTexture3D(N,0),Pe=z.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Ve.setTexture2DArray(N,0),Pe=z.TEXTURE_2D_ARRAY):(Ve.setTexture2D(N,0),Pe=z.TEXTURE_2D),Me.activeTexture(z.TEXTURE0),Me.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,N.flipY),Me.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),Me.pixelStorei(z.UNPACK_ALIGNMENT,N.unpackAlignment);let xn=Me.getParameter(z.UNPACK_ROW_LENGTH),dt=Me.getParameter(z.UNPACK_IMAGE_HEIGHT),is=Me.getParameter(z.UNPACK_SKIP_PIXELS),un=Me.getParameter(z.UNPACK_SKIP_ROWS),Eo=Me.getParameter(z.UNPACK_SKIP_IMAGES);Me.pixelStorei(z.UNPACK_ROW_LENGTH,Mt.width),Me.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Mt.height),Me.pixelStorei(z.UNPACK_SKIP_PIXELS,Ie),Me.pixelStorei(z.UNPACK_SKIP_ROWS,Xe),Me.pixelStorei(z.UNPACK_SKIP_IMAGES,nt);let Bi=y.isDataArrayTexture||y.isData3DTexture,ss=N.isDataArrayTexture||N.isData3DTexture;if(y.isDepthTexture){let lt=Be.get(y),on=Be.get(N),On=Be.get(lt.__renderTarget),Pt=Be.get(on.__renderTarget);Me.bindFramebuffer(z.READ_FRAMEBUFFER,On.__webglFramebuffer),Me.bindFramebuffer(z.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let tn=0;tn<Ee;tn++)Bi&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Be.get(y).__webglTexture,Y,nt+tn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Be.get(N).__webglTexture,ve,Ht+tn)),z.blitFramebuffer(Ie,Xe,Ie+Ce,Xe+_e,Re,it,Re+Ce,it+_e,z.DEPTH_BUFFER_BIT,z.NEAREST);Me.bindFramebuffer(z.READ_FRAMEBUFFER,null),Me.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(Y!==0||y.isRenderTargetTexture||Be.has(y)){let lt=Be.get(y),on=Be.get(N);Me.bindFramebuffer(z.READ_FRAMEBUFFER,D),Me.bindFramebuffer(z.DRAW_FRAMEBUFFER,R);for(let On=0;On<Ee;On++)Bi?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,lt.__webglTexture,Y,nt+On):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,lt.__webglTexture,Y),ss?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,on.__webglTexture,ve,Ht+On):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,on.__webglTexture,ve),Y!==0?z.blitFramebuffer(Ie,Xe,Ie+Ce,Xe+_e,Re,it,Re+Ce,it+_e,z.COLOR_BUFFER_BIT,z.NEAREST):ss?z.copyTexSubImage3D(Pe,ve,Re,it,Ht+On,Ie,Xe,Ce,_e):z.copyTexSubImage2D(Pe,ve,Re,it,Ie,Xe,Ce,_e);Me.bindFramebuffer(z.READ_FRAMEBUFFER,null),Me.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else ss?y.isDataTexture||y.isData3DTexture?z.texSubImage3D(Pe,ve,Re,it,Ht,Ce,_e,Ee,vt,hn,Mt.data):N.isCompressedArrayTexture?z.compressedTexSubImage3D(Pe,ve,Re,it,Ht,Ce,_e,Ee,vt,Mt.data):z.texSubImage3D(Pe,ve,Re,it,Ht,Ce,_e,Ee,vt,hn,Mt):y.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,ve,Re,it,Ce,_e,vt,hn,Mt.data):y.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,ve,Re,it,Mt.width,Mt.height,vt,Mt.data):z.texSubImage2D(z.TEXTURE_2D,ve,Re,it,Ce,_e,vt,hn,Mt);Me.pixelStorei(z.UNPACK_ROW_LENGTH,xn),Me.pixelStorei(z.UNPACK_IMAGE_HEIGHT,dt),Me.pixelStorei(z.UNPACK_SKIP_PIXELS,is),Me.pixelStorei(z.UNPACK_SKIP_ROWS,un),Me.pixelStorei(z.UNPACK_SKIP_IMAGES,Eo),ve===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&z.generateMipmap(Pe),Me.unbindTexture()},this.initRenderTarget=function(y){Be.get(y).__webglFramebuffer===void 0&&Ve.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Ve.setTextureCube(y,0):y.isData3DTexture?Ve.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Ve.setTexture2DArray(y,0):Ve.setTexture2D(y,0),Me.unbindTexture()},this.resetState=function(){L=0,U=0,Z=null,Me.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}};function nf(n){let e=n>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function B(n,e=1,t=1){let i=Math.min(255,Math.max(0,Math.round((n>>16&255)*e))),s=Math.min(255,Math.max(0,Math.round((n>>8&255)*e))),r=Math.min(255,Math.max(0,Math.round((n&255)*e)));return t>=1?`rgb(${i},${s},${r})`:`rgba(${i},${s},${r},${t})`}function It(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e;let s=i.getContext("2d");return t(s,n,e),i}function Sl(n,e=!0){let t=new Ai(n);return e&&(t.wrapS=t.wrapT=Hs),t.anisotropy=8,t}function Fn(n,e,t,i,s,r=.06,o=3){for(let a=0;a<s;a++)n.fillStyle=i()<.5?`rgba(0,0,0,${r})`:`rgba(255,255,255,${r})`,n.fillRect(i()*e,i()*t,1+i()*o,1+i()*o)}var xe={planks(n,e=9067051,t=64){return It(512,512,(i,s,r)=>{let o=r/t;for(let a=0;a<o;a++){let l=-n()*220;for(;l<s;){let c=190+n()*230;i.fillStyle=B(e,.78+n()*.4),i.fillRect(l,a*t,c,t),i.strokeStyle="rgba(0,0,0,0.13)",i.lineWidth=1.5;for(let h=0;h<5;h++){let d=a*t+6+n()*(t-12);i.beginPath(),i.moveTo(l,d),i.bezierCurveTo(l+c*.3,d+n()*8-4,l+c*.6,d+n()*8-4,l+c,d+n()*6-3),i.stroke()}i.fillStyle="rgba(0,0,0,0.4)",i.fillRect(l,a*t,3,t),l+=c}i.fillStyle="rgba(0,0,0,0.45)",i.fillRect(0,a*t,s,3)}Fn(i,s,r,n,500,.05)})},stripes(n,e,t,i=14267244,s=8){return It(512,512,(r,o,a)=>{let l=o/s;for(let c=0;c<s;c++)r.fillStyle=B(c%2?e:t),r.fillRect(c*l,0,l,a);r.fillStyle=B(i);for(let c=0;c<s;c++)r.fillRect(c*l-2,0,4,a);for(let c=0;c<s;c+=2)for(let h=32;h<a;h+=64)r.save(),r.translate(c*l+l/2+l,h),r.rotate(Math.PI/4),r.fillStyle=B(i,1,.55),r.fillRect(-7,-7,14,14),r.restore();Fn(r,o,a,n,700,.045)})},dots(n,e,t,i=64){return It(512,512,(s,r,o)=>{s.fillStyle=B(e),s.fillRect(0,0,r,o);for(let a=0;a<o;a+=i)for(let l=0;l<r;l+=i)s.fillStyle=B(t),s.beginPath(),s.arc(l+(a/i%2?i/2:0),a+i/2,i*.2,0,7),s.fill();Fn(s,r,o,n,500,.04)})},bricks(n,e=9080714,t=3948348,i=0,s=8){return It(512,512,(r,o,a)=>{r.fillStyle=B(t),r.fillRect(0,0,o,a);let l=a/s;for(let c=0;c<s;c++){let h=3+c%2,d=o/h;for(let u=0;u<h;u++){let f=u*d+(c%2?-d*.25:0);r.fillStyle=B(e,.78+n()*.42),r.fillRect(f+3,c*l+3,d-6,l-6),r.fillStyle="rgba(255,255,255,0.08)",r.fillRect(f+3,c*l+3,d-6,4),r.fillStyle="rgba(0,0,0,0.12)",r.fillRect(f+3,c*l+l-7,d-6,4)}}if(i>0)for(let c=0;c<160*i;c++)r.fillStyle=B(5212730,.7+n()*.6,.35+n()*.3),r.beginPath(),r.arc(n()*o,n()*a,4+n()*16,0,7),r.fill();Fn(r,o,a,n,800,.06)})},checker(n,e,t,i=8){return It(512,512,(s,r,o)=>{let a=r/i;for(let l=0;l<i;l++)for(let c=0;c<i;c++)s.fillStyle=B((c+l)%2?e:t,.95+n()*.1),s.fillRect(c*a,l*a,a,a);s.strokeStyle="rgba(0,0,0,0.18)",s.lineWidth=2;for(let l=0;l<=i;l++)s.beginPath(),s.moveTo(l*a,0),s.lineTo(l*a,o),s.stroke(),s.beginPath(),s.moveTo(0,l*a),s.lineTo(r,l*a),s.stroke();Fn(s,r,o,n,400,.04)})},plaster(n,e){return It(256,256,(t,i,s)=>{t.fillStyle=B(e),t.fillRect(0,0,i,s),Fn(t,i,s,n,1500,.05,4)})},carpet(n,e,t,i){return It(512,512,(s,r,o)=>{s.fillStyle=B(e),s.fillRect(0,0,r,o);for(let a=0;a<o;a+=64)for(let l=0;l<r;l+=64)s.save(),s.translate(l+32,a+32),s.rotate(Math.PI/4),s.fillStyle=B(t),s.fillRect(-18,-18,36,36),s.fillStyle=B(i),s.fillRect(-8,-8,16,16),s.restore();s.strokeStyle=B(i),s.lineWidth=6,s.strokeRect(3,3,r-6,o-6),Fn(s,r,o,n,3e3,.07,2)})},neonGrid(n,e,t,i){return It(512,512,(s,r,o)=>{s.fillStyle=B(e),s.fillRect(0,0,r,o),s.shadowBlur=14,s.shadowColor=B(t),s.strokeStyle=B(t),s.lineWidth=3;for(let a=0;a<=8;a++)s.beginPath(),s.moveTo(a*64,0),s.lineTo(a*64,o),s.stroke(),s.beginPath(),s.moveTo(0,a*64),s.lineTo(r,a*64),s.stroke();s.shadowColor=B(i),s.strokeStyle=B(i),s.lineWidth=6,s.beginPath(),s.moveTo(0,0),s.lineTo(0,o),s.moveTo(0,0),s.lineTo(r,0),s.stroke(),s.shadowBlur=0,Fn(s,r,o,n,500,.05)})},neonWall(n,e,t,i){return It(512,512,(s,r,o)=>{s.fillStyle=B(e),s.fillRect(0,0,r,o),s.fillStyle=B(e,1.35);for(let a=0;a<r;a+=128)s.fillRect(a+4,4,120,o-8);s.shadowBlur=16,s.shadowColor=B(t),s.fillStyle=B(t),s.fillRect(0,96,r,8),s.shadowColor=B(i),s.fillStyle=B(i),s.fillRect(0,352,r,8),s.shadowBlur=0;for(let a=0;a<r;a+=128)s.fillStyle="rgba(0,0,0,0.35)",s.fillRect(a,0,4,o);Fn(s,r,o,n,700,.05)})},arcadeScreen(n){return It(128,128,(e,t,i)=>{let s=[1772106,270906,2755114,666132];e.fillStyle=B(s[Math.floor(n()*s.length)]),e.fillRect(0,0,t,i);let r=[16726925,3797759,16770363,8257359,16742959,11561983];for(let o=0;o<28;o++)e.fillStyle=B(r[Math.floor(n()*r.length)]),e.fillRect(Math.floor(n()*14)*8+8,Math.floor(n()*14)*8+8,8+Math.floor(n()*3)*8,8);e.fillStyle="rgba(0,0,0,0.25)";for(let o=0;o<i;o+=4)e.fillRect(0,o,t,2)})},diag(n,e,t,i=8){return It(512,512,(s,r,o)=>{s.fillStyle=B(e),s.fillRect(0,0,r,o),s.fillStyle=B(t);let a=r/i;for(let l=-i;l<i*2;l+=2)s.beginPath(),s.moveTo(l*a,0),s.lineTo(l*a+a,0),s.lineTo(l*a+a-o,o),s.lineTo(l*a-o,o),s.closePath(),s.fill();Fn(s,r,o,n,300,.04)})},swirl(n,e){return It(256,256,(t,i,s)=>{t.fillStyle=B(n),t.fillRect(0,0,i,s),t.translate(i/2,s/2),t.strokeStyle=B(e),t.lineWidth=16,t.lineCap="round",t.beginPath();for(let r=0;r<6*Math.PI;r+=.1){let o=4+r*6.2,a=Math.cos(r)*o,l=Math.sin(r)*o;r===0?t.moveTo(a,l):t.lineTo(a,l)}t.stroke()})},sprinkles(n,e){return It(256,256,(t,i,s)=>{t.fillStyle=B(e),t.fillRect(0,0,i,s);let r=[16726925,3782399,16770363,8257359,16777215,11561983];t.lineCap="round",t.lineWidth=4;for(let o=0;o<160;o++){t.strokeStyle=B(r[Math.floor(n()*r.length)]);let a=n()*i,l=n()*s,c=n()*6.28;t.beginPath(),t.moveTo(a,l),t.lineTo(a+Math.cos(c)*9,l+Math.sin(c)*9),t.stroke()}})},cookie(n){return It(256,256,(e,t,i)=>{e.fillStyle=B(14197850),e.fillRect(0,0,t,i),Fn(e,t,i,n,1200,.1,5);for(let s=0;s<40;s++)e.fillStyle=B(4860442,.8+n()*.5),e.beginPath(),e.ellipse(n()*t,n()*i,7+n()*8,5+n()*6,n()*3,0,7),e.fill()})},waffle(n,e=10115624){return It(256,256,(t,i,s)=>{t.fillStyle=B(e,.7),t.fillRect(0,0,i,s);for(let r=0;r<8;r++)for(let o=0;o<8;o++)t.fillStyle=B(e,1.05+n()*.15),t.fillRect(o*32+4,r*32+4,24,24),t.fillStyle="rgba(255,255,255,0.12)",t.fillRect(o*32+4,r*32+4,24,4)})},books(n){return It(512,512,(e,t,i)=>{e.fillStyle=B(4861464),e.fillRect(0,0,t,i);let s=5,r=i/s,o=[11744303,3108787,3840602,14262319,8077232,15261896,2050640,13197354,9051982,4868746];for(let a=0;a<s;a++){e.fillStyle=B(2758410),e.fillRect(8,a*r+8,t-16,r-8);let l=12;for(;l<t-24;){let c=12+n()*16,h=r*(.62+n()*.3),d=o[Math.floor(n()*o.length)];if(e.fillStyle=B(d,.85+n()*.3),n()<.08){e.save(),e.translate(l+h/2,a*r+r-8),e.rotate(-.25),e.fillRect(0,-h,c,h),e.restore(),l+=h*.6;continue}e.fillRect(l,a*r+r-8-h,c,h),e.fillStyle="rgba(255,255,255,0.35)",e.fillRect(l+2,a*r+r-8-h+8,c-4,3),e.fillRect(l+2,a*r+r-8-14,c-4,3),l+=c+1}e.fillStyle=B(6964262),e.fillRect(0,a*r+r-8,t,8)}})},painting(n){return It(256,192,(e,t,i)=>{let s=[15227471,15909198,5223359,4020864,10011097,15625293,6986062,16052702,9327986],r=e.createLinearGradient(0,0,t,i);r.addColorStop(0,B(s[Math.floor(n()*s.length)])),r.addColorStop(1,B(s[Math.floor(n()*s.length)])),e.fillStyle=r,e.fillRect(0,0,t,i);let o=5+Math.floor(n()*6);for(let a=0;a<o;a++){e.fillStyle=B(s[Math.floor(n()*s.length)],1,.9);let l=n();l<.4?(e.beginPath(),e.arc(n()*t,n()*i,15+n()*55,0,7),e.fill()):l<.75?e.fillRect(n()*t,n()*i,20+n()*90,14+n()*60):(e.beginPath(),e.moveTo(n()*t,n()*i),e.lineTo(n()*t,n()*i),e.lineTo(n()*t,n()*i),e.fill())}e.lineWidth=12,e.strokeStyle=B(12159548),e.strokeRect(0,0,t,i),e.lineWidth=3,e.strokeStyle=B(5913874),e.strokeRect(10,10,t-20,i-20)})},poster(n,e=!1){return It(256,256,(t,i,s)=>{let r=e?[16723858,3142655,16773167,9240378,11754751]:[16739179,16767293,7064439,5084927];t.fillStyle=B(e?657946:16774624),t.fillRect(0,0,i,s),e&&(t.shadowBlur=14);for(let o=0;o<6;o++){let a=r[Math.floor(n()*r.length)];t.shadowColor=B(a),t.fillStyle=B(a),t.strokeStyle=B(a),t.lineWidth=8;let l=n();l<.34?(t.beginPath(),t.arc(n()*i,n()*s,18+n()*40,0,7),e?t.stroke():t.fill()):l<.67?e?t.strokeRect(n()*i*.7,n()*s*.7,40+n()*80,30+n()*60):t.fillRect(n()*i*.7,n()*s*.7,40+n()*80,30+n()*60):(t.beginPath(),t.moveTo(n()*i,n()*s),t.lineTo(n()*i,n()*s),t.stroke())}t.shadowBlur=0})},leaves(n){return It(256,512,(e,t,i)=>{e.clearRect(0,0,t,i);for(let s=0;s<6;s++){let r=20+n()*(t-40);e.strokeStyle=B(2972190),e.lineWidth=3,e.beginPath(),e.moveTo(r,0);let o=0,a=[];for(;o<i*(.45+n()*.55);)r+=n()*16-8,o+=20,e.lineTo(r,o),a.push([r,o]);e.stroke();for(let[l,c]of a)for(let h of[-1,1])e.fillStyle=B(3967530,.7+n()*.7),e.beginPath(),e.ellipse(l+h*14,c,16,7,h*(.5+n()*.5),0,7),e.fill()}})},grass(n,e=4885050){return It(256,256,(t,i,s)=>{t.fillStyle=B(e),t.fillRect(0,0,i,s);for(let r=0;r<500;r++)t.fillStyle=B(e,.7+n()*.6,.6),t.beginPath(),t.arc(n()*i,n()*s,2+n()*9,0,7),t.fill()})},mushroom(n){return It(256,256,(e,t,i)=>{e.fillStyle=B(13647919),e.fillRect(0,0,t,i);for(let s=0;s<26;s++)e.fillStyle=B(16774109),e.beginPath(),e.arc(n()*t,n()*i,8+n()*14,0,7),e.fill()})},conveyor(n){return It(256,256,(e,t,i)=>{e.fillStyle=B(3158074),e.fillRect(0,0,t,i),e.fillStyle=B(16106776);for(let s=0;s<8;s++)e.fillRect(s*32+4,0,10,i);Fn(e,t,i,n,300,.1)})},circles(n,e){return It(256,256,(t,i,s)=>{t.fillStyle=B(n),t.fillRect(0,0,i,s),t.fillStyle=B(e),t.beginPath(),t.arc(128,128,90,0,7),t.fill(),t.fillStyle=B(n),t.beginPath(),t.arc(128,128,60,0,7),t.fill(),t.fillStyle=B(e),t.beginPath(),t.arc(128,128,22,0,7),t.fill()})}};function ht(n,e,t){let i=document.createElement("canvas");return i.width=n,i.height=e,t(i.getContext("2d"),n,e),i}function es(n,e,t,i,s,r=.06,o=3){for(let a=0;a<s;a++)n.fillStyle=i()<.5?`rgba(0,0,0,${r})`:`rgba(255,255,255,${r})`,n.fillRect(i()*e,i()*t,1+i()*o,1+i()*o)}var hi=(n,e,t,i=12159548,s=5913874)=>{n.lineWidth=12,n.strokeStyle=B(i),n.strokeRect(0,0,e,t),n.lineWidth=3,n.strokeStyle=B(s),n.strokeRect(10,10,e-20,t-20)},rt={damask(n,e,t){return ht(256,256,(i,s,r)=>{i.fillStyle=B(e),i.fillRect(0,0,s,r),i.fillStyle=B(t,1,.55);for(let o=0;o<4;o++)for(let a=0;a<4;a++){let l=a*64+32+o%2*0,c=o*64+32;i.beginPath(),i.moveTo(l,c-22),i.quadraticCurveTo(l+18,c-4,l,c+22),i.quadraticCurveTo(l-18,c-4,l,c-22),i.fill(),i.fillRect(l-2,c-30,4,60),i.fillRect(l-14,c-2,28,4)}es(i,s,r,n,1200,.06,3)})},cobble(n,e=6974064){return ht(512,512,(t,i,s)=>{t.fillStyle=B(1710622),t.fillRect(0,0,i,s);for(let r=0;r<8;r++)for(let o=0;o<8;o++){t.fillStyle=B(e,.7+n()*.5);let a=r%2*32+n()*4,l=n()*4;t.beginPath(),t.roundRect(o*64+a+3,r*64+l+3,58,58,14),t.fill()}es(t,i,s,n,900,.07,3)})},raked(n){return ht(512,512,(e,t,i)=>{e.fillStyle=B(15129796),e.fillRect(0,0,t,i);for(let s=0;s<24;s++){e.strokeStyle=s%2?"rgba(120,100,70,0.35)":"rgba(255,255,255,0.55)",e.lineWidth=3,e.beginPath();for(let r=0;r<=t;r+=16){let o=s*21.3+Math.sin(r/70+s*.4)*6;r?e.lineTo(r,o):e.moveTo(r,o)}e.stroke()}es(e,t,i,n,1200,.06,2)})},bamboo(n){return ht(256,256,(e,t,i)=>{e.fillStyle=B(14274698),e.fillRect(0,0,t,i);for(let s=0;s<8;s++){e.fillStyle=B(10137674,.85+n()*.3),e.fillRect(s*32+2,0,28,i),e.fillStyle="rgba(255,255,255,0.25)",e.fillRect(s*32+6,0,5,i),e.fillStyle=B(5925410);for(let o=30+n()*30;o<i;o+=70+n()*20)e.fillRect(s*32,o,32,5)}})},shoji(n){return ht(256,256,(e,t,i)=>{e.fillStyle=B(16446431),e.fillRect(0,0,t,i),es(e,t,i,n,700,.04,3),e.strokeStyle=B(6965802),e.lineWidth=6;for(let s=0;s<=4;s++)e.beginPath(),e.moveTo(s*64,0),e.lineTo(s*64,i),e.stroke(),e.beginPath(),e.moveTo(0,s*64),e.lineTo(t,s*64),e.stroke()})},road(n){return ht(512,512,(e,t,i)=>{e.fillStyle=B(3487034),e.fillRect(0,0,t,i),es(e,t,i,n,2500,.08,3),e.fillStyle=B(15254074);for(let s=0;s<i;s+=128)e.fillRect(t/2-6,s+20,12,70);e.fillStyle="rgba(255,255,255,0.8)",e.fillRect(14,0,6,i),e.fillRect(t-20,0,6,i),e.fillStyle="rgba(0,0,0,0.25)";for(let s=0;s<8;s++)e.beginPath(),e.ellipse(n()*t,n()*i,30+n()*40,8+n()*14,n()*3,0,7),e.fill()})},plate(n){return ht(256,256,(e,t,i)=>{e.fillStyle=B(5922662),e.fillRect(0,0,t,i);for(let s=0;s<8;s++)for(let r=0;r<8;r++)e.save(),e.translate(r*32+16,s*32+16),e.rotate(((r+s)%2?1:-1)*.75),e.fillStyle=B(9080984),e.fillRect(-11,-3,22,6),e.fillStyle="rgba(0,0,0,0.3)",e.fillRect(-11,3,22,2),e.restore();es(e,t,i,n,500,.06,3)})},facade(n){return ht(256,256,(e,t,i)=>{e.fillStyle=B(8014394),e.fillRect(0,0,t,i);for(let s=0;s<16;s++)for(let r=0;r<6;r++)e.fillStyle=B(9067078,.8+n()*.4),e.fillRect(r*44+s%2*22-22,s*16,42,14);for(let s=0;s<2;s++)for(let r=0;r<3;r++){let o=n()<.55;e.fillStyle=B(2759188),e.fillRect(r*86+14,s*120+22,62,86),e.fillStyle=o?B(16762976):B(3820138),e.fillRect(r*86+20,s*120+28,50,74),e.fillStyle=B(2759188),e.fillRect(r*86+43,s*120+28,4,74),e.fillRect(r*86+20,s*120+62,50,4)}es(e,t,i,n,700,.06,3)})},sunset(){return ht(256,256,(n,e,t)=>{let i=n.createLinearGradient(0,0,0,t);i.addColorStop(0,B(4860522)),i.addColorStop(.55,B(15233098)),i.addColorStop(1,B(16760944)),n.fillStyle=i,n.fillRect(0,0,e,t)})},skyday(){return ht(128,128,(n,e,t)=>{let i=n.createLinearGradient(0,0,0,t);i.addColorStop(0,B(9095408)),i.addColorStop(1,B(15267583)),n.fillStyle=i,n.fillRect(0,0,e,t),n.fillStyle="rgba(255,255,255,0.8)";for(let s=0;s<5;s++)n.beginPath(),n.ellipse(20+s*24,60+s%2*20,26,9,0,0,7),n.fill()})},canopy(n){return ht(256,256,(e,t,i)=>{e.fillStyle=B(1327134),e.fillRect(0,0,t,i);for(let s=0;s<260;s++)e.fillStyle=B(n()<.5?2058796:3115578,.6+n()*.6,.85),e.save(),e.translate(n()*t,n()*i),e.rotate(n()*6.28),e.beginPath(),e.ellipse(0,0,8+n()*22,4+n()*8,0,0,7),e.fill(),e.restore()})},meadow(n){return ht(256,256,(e,t,i)=>{e.fillStyle=B(8833130),e.fillRect(0,0,t,i);for(let r=0;r<400;r++)e.fillStyle=B(8833130,.75+n()*.5,.7),e.beginPath(),e.arc(n()*t,n()*i,2+n()*8,0,7),e.fill();let s=[16777215,16767293,16748472,11901951];for(let r=0;r<40;r++){e.fillStyle=B(s[Math.floor(n()*s.length)]);let o=n()*t,a=n()*i;e.beginPath(),e.arc(o,a,3.5,0,7),e.fill(),e.fillStyle=B(16767293),e.beginPath(),e.arc(o,a,1.4,0,7),e.fill()}})},snow(n){return ht(256,256,(e,t,i)=>{e.fillStyle=B(15660287),e.fillRect(0,0,t,i);for(let s=0;s<80;s++)e.fillStyle=`rgba(150,180,230,${.1+n()*.15})`,e.beginPath(),e.ellipse(n()*t,n()*i,6+n()*22,3+n()*8,0,0,7),e.fill();for(let s=0;s<300;s++)e.fillStyle="rgba(255,255,255,0.9)",e.fillRect(n()*t,n()*i,2,2)})},egg(n,e=16757713){let t=[16767293,8118527,16777215,11901951,9166986];return ht(256,256,(i,s,r)=>{i.fillStyle=B(e),i.fillRect(0,0,s,r);let o=Math.floor(n()*3);for(let a=0;a<6;a++){i.fillStyle=B(t[Math.floor(n()*t.length)]);let l=a*44+10;if(o===0){i.beginPath(),i.moveTo(0,l);for(let c=0;c<=s;c+=32)i.lineTo(c,l+(c/32%2?26:0));for(let c=s;c>=0;c-=32)i.lineTo(c,l+14+(c/32%2?26:0));i.fill()}else if(o===1)for(let c=0;c<s;c+=36)i.beginPath(),i.arc(c+a%2*18,l+14,9,0,7),i.fill();else i.fillRect(0,l,s,12)}es(i,s,r,n,300,.04,2)})},tartan(n,e,t){return ht(128,128,(i,s,r)=>{i.fillStyle=B(e),i.fillRect(0,0,s,r),i.fillStyle=B(t,1,.7);for(let o=0;o<4;o++)i.fillRect(o*32+8,0,8,r),i.fillRect(0,o*32+8,s,8);i.fillStyle="rgba(255,255,255,0.35)";for(let o=0;o<4;o++)i.fillRect(o*32+22,0,2,r),i.fillRect(0,o*32+22,s,2)})},web(){return ht(256,256,(n,e,t)=>{n.clearRect(0,0,e,t),n.strokeStyle="rgba(235,235,245,0.9)",n.lineWidth=2;for(let i=0;i<8;i++){let s=i/7*Math.PI/2;n.beginPath(),n.moveTo(0,0),n.lineTo(Math.cos(s)*340,Math.sin(s)*340),n.stroke()}for(let i=40;i<260;i+=36){n.beginPath();for(let s=0;s<8;s++){let r=s/7*Math.PI/2,o=Math.cos(r)*i,a=Math.sin(r)*i;s?n.quadraticCurveTo(Math.cos(r-.1)*i*.82,Math.sin(r-.1)*i*.82,o,a):n.moveTo(o,a)}n.stroke()}})},portrait(n){return ht(192,256,(e,t,i)=>{e.fillStyle=B(1709080),e.fillRect(0,0,t,i);let s=e.createRadialGradient(t/2,i*.4,10,t/2,i*.4,130);s.addColorStop(0,B(5917242)),s.addColorStop(1,B(1183248)),e.fillStyle=s,e.fillRect(0,0,t,i),e.fillStyle=B([2763322,3807770,1714730][Math.floor(n()*3)]),e.beginPath(),e.moveTo(20,i),e.quadraticCurveTo(t/2,i*.5,t-20,i),e.fill(),e.fillStyle=B(15127480),e.beginPath(),e.ellipse(t/2,i*.42,34,46,0,0,7),e.fill(),e.fillStyle=B(1183248),e.fillRect(t/2-20,i*.4,12,3),e.fillRect(t/2+8,i*.4,12,3),e.fillRect(t/2-12,i*.55,24,3),e.fillStyle=B(2760752),e.beginPath(),e.ellipse(t/2,i*.3,38,22,0,Math.PI,0),e.fill(),hi(e,t,i,8022586,2760720)})},wreath(){return ht(256,256,(n,e,t)=>{n.clearRect(0,0,e,t);for(let i=0;i<70;i++){let s=i/70*6.28;n.fillStyle=B(i%2?2062906:3119690),n.beginPath(),n.ellipse(128+Math.cos(s)*80,128+Math.sin(s)*80,22,10,s+1.57,0,7),n.fill()}for(let i=0;i<9;i++){let s=i/9*6.28;n.fillStyle=B(14160942),n.beginPath(),n.arc(128+Math.cos(s)*80,128+Math.sin(s)*80,7,0,7),n.fill()}n.fillStyle=B(14160942),n.beginPath(),n.moveTo(128,210),n.lineTo(90,250),n.lineTo(128,232),n.lineTo(166,250),n.fill(),n.beginPath(),n.arc(128,214,12,0,7),n.fill()})},stocking(n){return ht(128,192,(e,t,i)=>{e.clearRect(0,0,t,i),e.fillStyle=B(14160942),e.beginPath(),e.moveTo(34,10),e.lineTo(84,10),e.lineTo(84,110),e.quadraticCurveTo(120,130,108,168),e.quadraticCurveTo(70,190,40,150),e.lineTo(34,110),e.fill(),e.fillStyle=B(16777215),e.fillRect(28,6,62,24),e.fillStyle=B(3119690),e.beginPath(),e.arc(50,70,8,0,7),e.fill(),e.beginPath(),e.arc(68,90,8,0,7),e.fill()})},eggPoster(n){return ht(256,256,(e,t,i)=>{e.fillStyle=B(16774600),e.fillRect(0,0,t,i);let s=[16748472,8118527,16767293,11901951,9166986];for(let r=0;r<5;r++){let o=30+r*48,a=60+r%2*70;e.fillStyle=B(s[r]),e.beginPath(),e.ellipse(o,a+40,26,34,0,0,7),e.fill(),e.fillStyle="rgba(255,255,255,0.7)",e.fillRect(o-26,a+34,52,8)}e.fillStyle=B(9166986),e.fillRect(0,200,t,56),e.lineWidth=8,e.strokeStyle=B(16748472),e.strokeRect(4,4,t-8,i-8)})},kakemono(n){return ht(160,320,(e,t,i)=>{e.fillStyle=B(15260864),e.fillRect(0,0,t,i),e.fillStyle=B(8006186),e.fillRect(0,0,t,20),e.fillRect(0,i-20,t,20),e.strokeStyle=B(1710618),e.lineWidth=12,e.lineCap="round",e.beginPath(),e.arc(t/2,120,42,.5,5.8),e.stroke(),e.fillStyle="rgba(30,30,30,0.5)",e.beginPath(),e.moveTo(20,270),e.lineTo(60,220),e.lineTo(80,240),e.lineTo(110,200),e.lineTo(140,270),e.fill(),e.fillStyle=B(14160942),e.fillRect(t-38,286,16,16)})},jungleMural(n){return ht(256,192,(e,t,i)=>{e.fillStyle=B(3107376),e.fillRect(0,0,t,i);for(let s=0;s<30;s++)e.fillStyle=B(4890688,.6+n()*.7),e.beginPath(),e.ellipse(n()*t,n()*i,18,7,n()*6,0,7),e.fill();e.fillStyle=B(15254074),e.beginPath(),e.arc(t/2,i/2,34,0,7),e.fill(),e.fillStyle=B(2759178),e.fillRect(t/2-18,i/2-10,10,8),e.fillRect(t/2+8,i/2-10,10,8),e.fillRect(t/2-14,i/2+12,28,6),hi(e,t,i,6965794,2759178)})},actionPoster(n){return ht(256,320,(e,t,i)=>{let s=e.createLinearGradient(0,0,0,i);s.addColorStop(0,B(1710650)),s.addColorStop(.6,B(16742954)),s.addColorStop(1,B(16765024)),e.fillStyle=s,e.fillRect(0,0,t,i),e.fillStyle=B(16769162),e.beginPath(),e.arc(t/2,210,70,0,7),e.fill(),e.fillStyle=B(16730650),e.beginPath(),e.arc(t/2,214,46,0,7),e.fill(),e.fillStyle=B(657940),e.fillRect(40,230,36,90),e.fillRect(180,230,36,90),e.beginPath(),e.arc(58,220,15,0,7),e.fill(),e.beginPath(),e.arc(198,220,15,0,7),e.fill(),e.fillRect(76,250,40,6),e.fillRect(140,250,40,6),e.fillStyle=B(16777215);for(let r=0;r<40;r++)e.fillRect(n()*t,n()*120,2,2);e.lineWidth=8,e.strokeStyle=B(16765024),e.strokeRect(4,4,t-8,i-8)})},graffiti(n){return ht(256,192,(e,t,i)=>{e.clearRect(0,0,t,i);let s=[16723858,3142655,16773167,9240378];for(let r=0;r<5;r++)e.strokeStyle=B(s[r%4]),e.lineWidth=12,e.lineCap="round",e.beginPath(),e.moveTo(20+n()*40,30+r*30),e.bezierCurveTo(80,n()*i,150,n()*i,230,30+n()*130),e.stroke()})},monaLisa(){return ht(192,256,(n,e,t)=>{let i=n.createLinearGradient(0,0,0,t);i.addColorStop(0,B(11057296)),i.addColorStop(.5,B(8030810)),i.addColorStop(1,B(4868650)),n.fillStyle=i,n.fillRect(0,0,e,t),n.strokeStyle=B(9085088,1,.8),n.lineWidth=5,n.beginPath(),n.moveTo(0,110),n.bezierCurveTo(50,90,90,130,192,100),n.stroke(),n.fillStyle=B(3811866),n.beginPath(),n.moveTo(40,256),n.lineTo(46,90),n.quadraticCurveTo(96,20,146,90),n.lineTo(152,256),n.fill(),n.fillStyle=B(2761752),n.beginPath(),n.moveTo(30,256),n.quadraticCurveTo(96,150,162,256),n.fill(),n.fillStyle=B(14727306),n.beginPath(),n.ellipse(96,98,30,40,0,0,7),n.fill(),n.fillRect(86,130,20,30),n.fillStyle=B(6961706),n.fillRect(80,92,10,3),n.fillRect(102,92,10,3),n.fillRect(86,114,20,3),n.fillStyle=B(14727306),n.beginPath(),n.ellipse(70,232,22,12,.2,0,7),n.fill(),n.beginPath(),n.ellipse(120,236,22,12,-.2,0,7),n.fill(),hi(n,e,t)})},greatWave(){return ht(256,192,(n,e,t)=>{n.fillStyle=B(15984319),n.fillRect(0,0,e,t),n.fillStyle=B(14205578),n.fillRect(0,0,e,40),n.fillStyle=B(3824266),n.beginPath(),n.moveTo(0,t),n.lineTo(0,140),n.quadraticCurveTo(60,120,90,80),n.quadraticCurveTo(130,20,190,36),n.quadraticCurveTo(160,40,160,70),n.quadraticCurveTo(190,70,210,110),n.lineTo(256,130),n.lineTo(256,t),n.fill(),n.fillStyle=B(2046570),n.beginPath(),n.moveTo(0,t),n.lineTo(0,165),n.quadraticCurveTo(80,135,130,150),n.quadraticCurveTo(190,160,256,150),n.lineTo(256,t),n.fill(),n.fillStyle=B(16777215);for(let i=0;i<7;i++)n.beginPath(),n.arc(168+i*9,34+i%2*8+i*3,5,0,7),n.fill();n.fillStyle=B(6978202),n.beginPath(),n.moveTo(190,118),n.lineTo(224,96),n.lineTo(256,118),n.fill(),hi(n,e,t,4864546,1708552)})},starryNight(n){return ht(256,192,(e,t,i)=>{let s=e.createLinearGradient(0,0,0,i);s.addColorStop(0,B(1714794)),s.addColorStop(1,B(3828378)),e.fillStyle=s,e.fillRect(0,0,t,i),e.lineWidth=3;for(let r=0;r<14;r++){e.strokeStyle=B(r%2?9089248:2771610,1,.8),e.beginPath();for(let o=0;o<=t;o+=6){let a=40+r*7+Math.sin(o/22+r)*12;o?e.lineTo(o,a):e.moveTo(o,a)}e.stroke()}e.fillStyle=B(16769898),[[40,30],[100,22],[160,40],[210,24],[70,60]].forEach(([r,o])=>{e.beginPath(),e.arc(r,o,7,0,7),e.fill(),e.strokeStyle=B(16769898,1,.5),e.beginPath(),e.arc(r,o,13,0,7),e.stroke()}),e.fillStyle=B(16773280),e.beginPath(),e.arc(224,30,14,0,7),e.fill(),e.fillStyle=B(2771610),e.beginPath(),e.arc(230,26,12,0,7),e.fill(),e.fillStyle=B(1710612),e.beginPath(),e.moveTo(40,i),e.quadraticCurveTo(10,100,36,50),e.quadraticCurveTo(60,100,56,i),e.fill(),e.fillStyle=B(2767434),e.fillRect(80,150,170,42),e.fillStyle=B(16765024);for(let r=0;r<6;r++)e.fillRect(96+r*26,160,8,10);hi(e,t,i)})},scream(){return ht(256,192,(n,e,t)=>{for(let i=0;i<6;i++){n.fillStyle=B([15223338,15769648,15233098,3824266,2771578,1714778][i]),n.beginPath(),n.moveTo(0,i*22);for(let s=0;s<=e;s+=8)n.lineTo(s,i*22+14+Math.sin(s/18+i)*10);n.lineTo(e,i*22+50),n.lineTo(0,i*22+50),n.fill()}n.fillStyle=B(3815978),n.beginPath(),n.moveTo(0,t),n.lineTo(0,150),n.lineTo(e,110),n.lineTo(e,t),n.fill(),n.fillStyle=B(1315866),n.beginPath(),n.moveTo(150,170),n.quadraticCurveTo(160,100,172,80),n.quadraticCurveTo(186,100,194,170),n.fill(),n.fillStyle=B(15259816),n.beginPath(),n.ellipse(172,74,11,16,0,0,7),n.fill(),n.fillStyle=B(1315866),n.beginPath(),n.ellipse(172,80,4,6,0,0,7),n.fill(),n.fillRect(166,68,3,4),n.fillRect(175,68,3,4),hi(n,e,t,3811866,1182726)})},pearlGirl(){return ht(192,256,(n,e,t)=>{n.fillStyle=B(1183248),n.fillRect(0,0,e,t),n.fillStyle=B(14727306),n.beginPath(),n.ellipse(96,118,36,46,0,0,7),n.fill(),n.fillStyle=B(2775720),n.beginPath(),n.ellipse(96,66,42,28,0,Math.PI,0),n.fill(),n.fillRect(54,64,84,14),n.fillStyle=B(15254074),n.beginPath(),n.moveTo(138,70),n.quadraticCurveTo(170,90,150,160),n.lineTo(130,130),n.fill(),n.fillStyle=B(6961706),n.fillRect(80,112,10,3),n.fillRect(104,112,10,3),n.fillRect(88,140,20,4),n.fillStyle=B(15921902),n.beginPath(),n.arc(62,142,6,0,7),n.fill(),n.fillStyle=B(9071162),n.beginPath(),n.moveTo(30,t),n.quadraticCurveTo(96,170,162,t),n.fill(),hi(n,e,t,8022586,2760720)})},kiss(){return ht(192,256,(n,e,t)=>{n.fillStyle=B(9071138),n.fillRect(0,0,e,t);for(let i=0;i<60;i++)n.fillStyle=B(15254074,.7+i%5*.08,.9),n.beginPath(),n.arc(i*37%e,i*53%110,3+i%4,0,7),n.fill();n.fillStyle=B(15254074),n.beginPath(),n.moveTo(30,t),n.quadraticCurveTo(40,100,96,60),n.quadraticCurveTo(150,100,162,t),n.fill(),n.fillStyle=B(1710618);for(let i=0;i<9;i++)n.fillRect(60+i%3*22,150+Math.floor(i/3)*24,14,14);n.fillStyle=B(13124122);for(let i=0;i<6;i++)n.beginPath(),n.arc(110+i%3*14,170+Math.floor(i/3)*24,6,0,7),n.fill();n.fillStyle=B(14727306),n.beginPath(),n.ellipse(86,72,18,22,-.3,0,7),n.fill(),n.beginPath(),n.ellipse(112,78,14,18,.3,0,7),n.fill(),n.fillStyle=B(3811866),n.beginPath(),n.ellipse(84,58,22,14,0,Math.PI,0),n.fill(),hi(n,e,t,8018466,2759176)})},waterLilies(n){return ht(256,192,(e,t,i)=>{let s=e.createLinearGradient(0,0,t,i);s.addColorStop(0,B(5937848)),s.addColorStop(1,B(2779738)),e.fillStyle=s,e.fillRect(0,0,t,i);for(let r=0;r<18;r++)e.fillStyle=B([3836490,4890720,2783834][r%3],1,.9),e.beginPath(),e.ellipse(n()*t,30+n()*(i-40),24+n()*24,8+n()*8,0,0,7),e.fill();for(let r=0;r<9;r++)e.fillStyle=B(r%2?16751304:16777215),e.beginPath(),e.arc(n()*t,30+n()*(i-50),6+n()*4,0,7),e.fill();hi(e,t,i,9075274,2761232)})},sunflowers(){return ht(192,256,(n,e,t)=>{n.fillStyle=B(15257712),n.fillRect(0,0,e,t),n.fillStyle=B(13148208),n.fillRect(0,190,e,66),n.fillStyle=B(14196778),n.beginPath(),n.moveTo(66,256),n.lineTo(72,170),n.lineTo(120,170),n.lineTo(126,256),n.fill(),n.strokeStyle=B(5929506),n.lineWidth=5,[[96,60],[60,90],[132,96],[96,120],[72,130]].forEach(([i,s])=>{n.beginPath(),n.moveTo(96,170),n.lineTo(i,s),n.stroke(),n.fillStyle=B(15773728);for(let r=0;r<12;r++)n.beginPath(),n.ellipse(i+Math.cos(r/12*6.28)*18,s+Math.sin(r/12*6.28)*18,10,5,r/12*6.28,0,7),n.fill();n.fillStyle=B(5913108),n.beginPath(),n.arc(i,s,11,0,7),n.fill()}),hi(n,e,t,9071138,2759176)})}};var ts=4.6,Le=(n,e={})=>new pn({map:n,...e}),re=(n,e={})=>new pn({color:n,...e}),rn=n=>new Ot({color:n}),Ae=n=>Sl(n),at=(n,e)=>e[Math.floor(n()*e.length)],Jn=(n,e,t)=>e+n()*(t-e),wl=(n,e={})=>new pn({map:n,transparent:!0,alphaTest:.4,side:cn,...e}),Tl=n=>new pn({color:n,transparent:!0,opacity:.45}),sf=[],rf=["gothic","xmas","easter","museum","jungle","freeze","zen"],of={gothic:"Villa Gotica",xmas:"Villaggio di Natale",easter:"Prato di Pasqua",museum:"Museo dei Capolavori",jungle:"Giungla Misteriosa",freeze:"Fermo Immagine",zen:"Giardino Giapponese"};function Z_(n){let e={floors:{wood:Le(Ae(xe.planks(n,2890772,56))),marble:Le(Ae(xe.checker(n,2302763,4868693,6))),carpet:Le(Ae(xe.carpet(n,4853528,6953510,9071146))),cobble:Le(Ae(rt.cobble(n,5592414)))},wall:Le(Ae(rt.damask(n,2365476,5913170))),trim:re(1708052),ceil:Le(Ae(xe.plaster(n,1840672))),stone:Le(Ae(xe.bricks(n,4867664,1841696,.15,6))),dkWood:re(2759186),iron:re(2763312),steel:re(8028296),velvet:re(5902370),gold:re(13146682),flame:rn(16756800),ember:rn(16738848),bone:re(14472384),moss:re(3820090),books:new pn({map:Ae(xe.books(n))}),web:wl(Ae(rt.web())),portrait:[0,1,2,3].map(()=>Le(Ae(rt.portrait(n)))),glow:Tl(6970111)};return{M:e,P:{candle:{w:.7,d:.7,h:1.9,build(r){r.cyl(.22,.28,.1,0,0,0,e.iron),r.cyl(.04,.04,1.5,0,.1,0,e.iron);for(let o of[-.3,0,.3])r.cyl(.05,.05,.25,o,1.45+(o===0?.15:0),0,e.bone),r.cone(.05,.14,o,1.7+(o===0?.15:0),0,e.flame,6);r.box(.7,.05,.05,0,1.4,0,e.iron)},colliders:[{w:.4,h:1.9,d:.4,x:0,y0:0,z:0}]},armor:{w:.9,d:.9,h:2.4,build(r){r.box(.8,.15,.8,0,0,0,e.stone,1.5),r.cyl(.13,.15,.9,-.14,.15,0,e.steel),r.cyl(.13,.15,.9,.14,.15,0,e.steel),r.box(.55,.75,.32,0,1,0,e.steel),r.box(.18,.65,.18,-.4,1.05,0,e.steel),r.box(.18,.65,.18,.4,1.05,0,e.steel),r.sph(.22,0,1.98,0,e.steel),r.box(.2,.04,.3,0,1.98,.05,e.iron),r.cone(.04,.5,0,2.15,0,e.velvet,6),r.cyl(.03,.03,2.2,.5,.15,.1,e.iron),r.cone(.1,.3,.5,2.3,.1,e.steel,4)},colliders:[{w:.9,h:2.4,d:.9,x:0,y0:0,z:0}]},sofa:{w:2.2,d:1,h:1,build(r){r.box(2.2,.45,1,0,0,0,e.velvet),r.box(2.2,.6,.25,0,.45,-.375,e.velvet),r.box(.25,.35,.8,-.98,.45,.1,e.velvet),r.box(.25,.35,.8,.98,.45,.1,e.velvet),r.box(2.3,.1,.1,0,1,-.4,e.gold)}},dining:{w:3.4,d:1.3,h:1.6,build(r,o){r.box(3.4,.12,1.3,0,.78,0,e.dkWood);for(let a of[-1.5,1.5])for(let l of[-.5,.5])r.box(.14,.78,.14,a,0,l,e.dkWood);r.box(3.4,.02,.5,0,.9,0,e.velvet);for(let a of[-1.1,0,1.1])r.cyl(.04,.05,.5,a,.9,0,e.gold),r.cone(.04,.12,a,1.4,0,e.flame,6);r.sph(.12,.5,1,.3,e.bone)},colliders:[{w:3.4,h:.9,d:1.3,x:0,y0:0,z:0}]},fireplace:{w:2.8,d:.9,h:3,build(r){r.box(2.8,3,.9,0,0,0,e.stone,1.5),r.box(1.4,1.2,.2,0,.1,.35,re(656904)),r.plane(1.2,.5,0,.45,.46,e.ember),r.cone(.2,.5,-.3,.1,.45,e.flame,6),r.cone(.16,.4,.25,.1,.45,e.ember,6),r.box(3,.14,1,0,3,0,e.dkWood)}},organ:{w:3,d:1,h:3.6,build(r){r.box(3,1.1,1,0,0,0,e.dkWood),r.box(2.7,.08,.5,0,1.1,.35,e.bone);for(let o=0;o<9;o++)r.cyl(.11,.11,1.6+o%3*.7,-1.2+o*.3,1.1,-.3,e.steel,12)}},gargoyle:{w:1,d:1,h:1.9,build(r){r.box(1,.8,1,0,0,0,e.stone,1.5),r.box(.55,.6,.4,0,.8,0,e.stone,1.5),r.sph(.22,0,1.55,.08,e.stone),r.cone(.07,.3,-.14,1.65,.05,e.stone,5),r.cone(.07,.3,.14,1.65,.05,e.stone,5),r.box(.9,.5,.06,0,1,-.3,e.iron),r.box(.18,.08,.22,0,1.45,.28,e.stone)},colliders:[{w:1,h:1.9,d:1,x:0,y0:0,z:0}]},coffin:{w:2.2,d:1,h:.9,build(r){r.box(2.2,.75,1,0,0,0,e.dkWood),r.box(2.3,.1,1.1,0,.75,0,e.iron),r.box(.14,.02,.6,0,.86,0,e.gold),r.box(.6,.02,.14,.4,.86,0,e.gold)}},chandelier:{w:1.6,d:1.6,h:1.4,build(r){r.cyl(.02,.02,1,0,3.6,0,e.iron);let o=new ct(new Yi(.6,.04,8,24),e.iron);o.rotation.x=Math.PI/2,o.position.set(0,3.5,0),r.add(o);for(let a=0;a<6;a++){let l=a/6*6.28;r.cyl(.04,.04,.22,Math.cos(l)*.6,3.52,Math.sin(l)*.6,e.bone),r.cone(.045,.13,Math.cos(l)*.6,3.74,Math.sin(l)*.6,e.flame,6)}},colliders:sf},wardrobe:{w:1.7,d:.8,h:2.6,build(r){r.box(1.7,2.6,.8,0,0,0,e.dkWood),r.box(1.8,.12,.9,0,2.6,0,e.trim),r.box(.03,2.2,.04,0,.2,.41,e.gold),r.box(.05,.3,.05,-.12,1.1,.43,e.gold),r.box(.05,.3,.05,.12,1.1,.43,e.gold)}},bookcase:{w:2.4,d:.5,h:2.9,build(r){r.box(2.4,2.9,.5,0,0,0,e.dkWood),r.plane(2.2,2.6,0,1.45,.26,e.books),r.box(2.5,.14,.6,0,2.9,0,e.trim)}},tomb:{w:1.2,d:.5,h:1.4,build(r){r.box(1.2,.2,.5,0,0,0,e.stone,1.5),r.box(.9,1,.25,0,.2,0,e.stone,1.5),r.cone(.45,.25,0,1.2,0,e.stone,4).rotation.y=Math.PI/4,r.box(.06,.5,.04,0,.55,.14,e.moss),r.box(.3,.06,.04,0,.8,.14,e.moss)}}},recipes:[{floor:"wood",wall:[["bookcase",3],["wardrobe",2],["candle",2]],mid:[["dining",1],["sofa",1],["chandelier",1],["candle",2]]},{floor:"marble",wall:[["armor",3],["gargoyle",2],["fireplace",1]],mid:[["coffin",2],["tomb",2],["chandelier",1],["candle",2]]},{floor:"carpet",wall:[["fireplace",1],["bookcase",3],["sofa",1]],mid:[["organ",1],["sofa",1],["candle",3],["chandelier",1]]},{floor:"cobble",wall:[["armor",2],["tomb",3],["candle",3]],mid:[["gargoyle",2],["coffin",1],["tomb",2],["candle",2]]}],decor:(r,o,a)=>{r()<.5?a(e.web,1.3,1.3,3.8+r()*.2):a(at(r,e.portrait),1.2,1.6,2.1+r()*.4),a(at(r,e.portrait),1.2,1.6,2.1+r()*.4)},light:{sky:9078472,ground:2759226,hemi:1.5,dir:12103935,dirI:.7,amb:.5,bg:789014,fog:920090,fogFar:55}}}function J_(n){let i={floors:{snow:Le(Ae(rt.snow(n))),wood:Le(Ae(xe.planks(n,11565630,48))),carpet:Le(Ae(rt.tartan(n,12065836,2058800))),cane:Le(Ae(xe.diag(n,16777215,14166074,8)))},wall:Le(Ae(xe.dots(n,2054714,16773832,64))),trim:re(14166074),ceil:Le(Ae(xe.plaster(n,16774374))),red:re(14166074),green:re(2062906),dgreen:re(1335340),white:re(16777215),gold:re(15777856),brown:re(6962718),wood:re(9067051),star:rn(16769120),orn:[re(14166074),re(15777856),re(4885247),re(16777215)],lights:[rn(16730698),rn(16769120),rn(6340863),rn(7405440)],cane:Le(Ae(xe.diag(n,16777215,15214650,6))),coal:re(1710618),carrot:re(16747034),gifts:[re(14166074),re(3108824),re(15777856),re(3844170),re(11688664)],wreath:wl(Ae(rt.wreath())),stocking:wl(Ae(rt.stocking(n))),cookie:Le(Ae(xe.cookie(n)))};return i.cane.map=(()=>{let a=i.cane.map.clone();return a.needsUpdate=!0,a.repeat.set(1,3),a})(),{M:i,P:{tree:{w:2.2,d:2.2,h:3.9,build(a,l){a.cyl(.18,.22,.5,0,0,0,i.brown),a.cone(1.1,1.5,0,.4,0,i.dgreen,10),a.cone(.85,1.3,0,1.3,0,i.green,10),a.cone(.55,1.1,0,2.2,0,i.dgreen,10),a.cone(.1,.35,0,3.3,0,i.star,5);for(let c=0;c<14;c++){let h=l()*6.28,d=.7+l()*2,u=Math.max(.1,1.05-d*.3);a.sph(.09,Math.cos(h)*u,d,Math.sin(h)*u,at(l,i.lights))}for(let c=0;c<6;c++){let h=l()*6.28,d=.8+l()*1.6,u=Math.max(.1,.95-d*.3);a.sph(.12,Math.cos(h)*u,d,Math.sin(h)*u,at(l,i.orn))}},colliders:[{w:.5,h:.5,d:.5,x:0,y0:0,z:0},{w:1.6,h:3.9,d:1.6,x:0,y0:.5,z:0}]},gift:{w:1.1,d:1.1,h:1.2,build(a,l){let c=at(l,i.gifts);a.box(1,.9,1,0,0,0,c),a.box(1.04,.92,.16,0,0,0,i.white),a.box(.16,.92,1.04,0,0,0,i.white),a.box(.4,.2,.4,0,.9,0,i.white)}},giftBig:{w:1.8,d:1.8,h:2,build(a,l){let c=at(l,i.gifts);a.box(1.6,1.4,1.6,0,0,0,c),a.box(1.64,1.42,.22,0,0,0,i.gold),a.box(.22,1.42,1.64,0,0,0,i.gold),a.box(.7,.35,.18,-.25,1.4,0,i.gold),a.box(.7,.35,.18,.25,1.4,0,i.gold),a.box(.9,.5,.9,.2,1.4,.1,at(l,i.gifts))}},snowman:{w:1.5,d:1.5,h:2.4,build(a){a.sph(.62,0,.58,0,i.white),a.sph(.45,0,1.38,0,i.white),a.sph(.32,0,2,0,i.white),a.cone(.05,.3,0,1.96,.3,i.carrot,6).rotation.x=Math.PI/2,a.sph(.04,-.1,2.1,.28,i.coal),a.sph(.04,.1,2.1,.28,i.coal),a.cyl(.2,.2,.3,0,2.28,0,i.coal),a.cyl(.3,.3,.04,0,2.28,0,i.coal),a.cyl(.03,.03,.9,-.55,1.3,0,i.brown).rotation.z=.6,a.cyl(.03,.03,.9,.55,1.3,0,i.brown).rotation.z=-.6;for(let l=0;l<3;l++)a.sph(.05,0,1.55-l*.2,.42-l*.02,i.coal)},colliders:[{w:1.2,h:1.2,d:1.2,x:0,y0:0,z:0},{w:.8,h:2.4,d:.8,x:0,y0:0,z:0}]},chimney:{w:2.6,d:1,h:3,build(a){a.box(2.6,3,1,0,0,0,re(9062970),1.5),a.box(1.3,1.1,.2,0,.1,.4,re(1182216)),a.cone(.2,.5,0,.1,.4,rn(16752688),6),a.box(2.9,.16,1.2,0,3,0,i.wood),a.plane(.5,.8,-.9,2.5,.52,i.stocking),a.plane(.5,.8,.9,2.5,.52,i.stocking)}},sled:{w:2,d:.9,h:.9,build(a){a.box(1.8,.12,.7,0,.35,0,i.red),a.box(1.9,.05,.06,0,.12,-.3,i.gold),a.box(1.9,.05,.06,0,.12,.3,i.gold),a.box(.05,.25,.05,-.6,.12,-.3,i.gold),a.box(.05,.25,.05,.6,.12,-.3,i.gold),a.box(.05,.25,.05,-.6,.12,.3,i.gold),a.box(.05,.25,.05,.6,.12,.3,i.gold),a.box(.5,.4,.5,.4,.47,0,at(n,i.gifts)),a.box(.4,.3,.4,-.4,.47,0,at(n,i.gifts))},colliders:[{w:1.9,h:.9,d:.8,x:0,y0:0,z:0}]},deer:{w:1.8,d:.8,h:2.3,build(a){a.box(1.2,.6,.55,0,.9,0,i.brown);for(let l of[-.45,.45])for(let c of[-.18,.18])a.box(.12,.9,.12,l,0,c,i.brown);a.box(.3,.7,.3,.6,1.3,0,i.brown),a.box(.5,.35,.35,.85,1.85,0,i.brown),a.sph(.09,1.12,1.9,0,rn(16724016)),a.cyl(.03,.03,.5,.78,2.15,-.1,i.wood),a.cyl(.03,.03,.5,.78,2.15,.1,i.wood)},colliders:[{w:1.7,h:1.5,d:.6,x:0,y0:0,z:0}]},candycane:{w:.7,d:.7,h:ts,build(a){a.cyl(.28,.28,ts,0,0,0,i.cane,24)}},cocoa:{w:1.8,d:1,h:1.3,build(a,l){a.box(1.8,.1,1,0,.75,0,i.wood);for(let c of[-.8,.8])for(let h of[-.4,.4])a.box(.1,.75,.1,c,0,h,i.wood);a.cyl(.14,.11,.22,-.4,.85,0,i.white),a.cyl(.14,.11,.22,.2,.85,.1,i.red),a.cyl(.3,.3,.05,.6,.85,-.1,i.cookie),a.cone(.18,.4,.6,.9,-.1,i.green,8)},colliders:[{w:1.8,h:.85,d:1,x:0,y0:0,z:0}]},lamp:{w:.5,d:.5,h:3.2,build(a){a.cyl(.06,.08,3,0,0,0,i.coal),a.sph(.2,0,3.05,0,i.star),a.cyl(.18,.18,.08,0,2.8,0,i.coal)},colliders:[{w:.2,h:3.2,d:.2,x:0,y0:0,z:0}]}},recipes:[{floor:"snow",wall:[["tree",3],["lamp",2]],mid:[["snowman",2],["giftBig",2],["deer",1],["gift",3]]},{floor:"wood",wall:[["chimney",1],["tree",2],["gift",3]],mid:[["cocoa",2],["sled",1],["giftBig",2],["gift",3]]},{floor:"carpet",wall:[["tree",3],["gift",4]],mid:[["candycane",3],["giftBig",2],["snowman",1],["sled",1]]},{floor:"cane",wall:[["lamp",3],["gift",4],["tree",1]],mid:[["deer",2],["gift",4],["snowman",1],["giftBig",1],["cocoa",1]]}],decor:(a,l,c)=>{c(i.wreath,1.4,1.4,2.3+a()*.4),c(i.wreath,1.4,1.4,2.3+a()*.4),c(i.stocking,.7,1.05,1.6)},light:{sky:16773344,ground:12110079,hemi:1.25,dir:16771264,dirI:.55,bg:1452106,fog:1715282,fogFar:72}}}function $_(n){let e=[16757713,11789823,16774048,13218815,11796425,16765088],t={floors:{meadow:Le(Ae(rt.meadow(n))),pink:Le(Ae(xe.checker(n,16763358,16773366,8))),lilac:Le(Ae(xe.diag(n,14273023,16183551,10))),grass:Le(Ae(xe.grass(n,9097328)))},wall:Le(Ae(xe.stripes(n,13627135,16774864,16757713,6))),trim:re(16757713),ceil:Le(Ae(xe.plaster(n,15399167))),pastel:e.map(o=>re(o)),white:re(16777215),eggs:e.map(o=>Le(Ae(rt.egg(n,o)))),green:re(5221962),dgreen:re(3115578),carrot:re(16747034),straw:re(15253610),wood:re(12094034),pink:re(16752832),fur:re(16183530),furD:re(14209224),eye:re(2236962),petals:[re(16738970),re(16767293),re(11901951),re(16777215),re(7000319)],poster:[0,1,2].map(()=>Le(Ae(rt.eggPoster(n))))};return{M:t,P:{egg:{w:1.6,d:1.6,h:2,build(o,a){o.sph(.8,0,1,0,at(a,t.eggs)).scale.set(.9,1.22,.9)},colliders:[{w:1.3,h:2,d:1.3,x:0,y0:0,z:0}]},eggPile:{w:2.2,d:1.6,h:1,build(o,a){for(let l=0;l<7;l++){let c=o.sph(.34,-.8+l%4*.5+(l>3?.25:0),.34+(l>3?.4:0),l%2?.25:-.25,at(a,t.eggs));c.scale.y=1.2}},colliders:[{w:2,h:.8,d:1,x:0,y0:0,z:0}]},basket:{w:1.5,d:1.5,h:1.8,build(o,a){o.cyl(.75,.55,.7,0,0,0,t.straw,18);for(let c=0;c<6;c++){let h=o.sph(.22,Jn(a,-.3,.3),.75,Jn(a,-.3,.3),at(a,t.eggs));h.scale.y=1.2}let l=new ct(new Yi(.7,.05,8,24,Math.PI),t.wood);l.position.set(0,.7,0),o.add(l)},colliders:[{w:1.4,h:.8,d:1.4,x:0,y0:0,z:0}]},bunny:{w:1.5,d:1.4,h:2.3,build(o){o.sph(.62,0,.62,0,t.fur),o.sph(.4,0,1.4,.15,t.fur),o.sph(.22,0,.35,-.55,t.fur),o.cyl(.1,.12,.85,-.17,1.55,.1,t.fur).rotation.z=.12,o.cyl(.1,.12,.85,.17,1.55,.1,t.fur).rotation.z=-.12,o.sph(.05,-.15,1.5,.52,t.eye),o.sph(.05,.15,1.5,.52,t.eye),o.sph(.07,0,1.38,.55,t.pink),o.sph(.2,-.3,.2,.5,t.fur),o.sph(.2,.3,.2,.5,t.fur)},colliders:[{w:1.2,h:1.2,d:1.2,x:0,y0:0,z:0},{w:.8,h:2.3,d:.8,x:0,y0:0,z:.1}]},flower:{w:.9,d:.9,h:2.4,build(o,a){o.cyl(.05,.06,1.8,0,0,0,t.green);let l=at(a,t.petals);for(let c=0;c<8;c++){let h=c/8*6.28;o.sph(.2,Math.cos(h)*.3,1.95,Math.sin(h)*.3,l)}o.sph(.18,0,1.95,0,re(16762938)),o.box(.5,.05,.2,.2,.7,0,t.dgreen)},colliders:[{w:.25,h:2.4,d:.25,x:0,y0:0,z:0}]},carrot:{w:1,d:1,h:2.6,build(o){o.cone(.45,1.8,0,.1,0,t.carrot,10).rotation.x=Math.PI,o.cone(.45,1.8,0,.1,0,t.carrot,10).visible=!1;for(let a=0;a<4;a++){let l=o.cone(.12,.8,Math.cos(a*1.6)*.12,1.85,Math.sin(a*1.6)*.12,t.green,6);l.rotation.z=Math.cos(a*1.6)*.3,l.rotation.x=Math.sin(a*1.6)*.3}},colliders:[{w:.9,h:1.9,d:.9,x:0,y0:0,z:0}]},hay:{w:1.6,d:1.6,h:1.2,build(o){let a=o.cyl(.8,.8,1.2,0,0,0,t.straw,16);o.cyl(.82,.82,.05,0,.3,0,t.wood,16),o.cyl(.82,.82,.05,0,.8,0,t.wood,16)},colliders:[{w:1.5,h:1.2,d:1.5,x:0,y0:0,z:0}]},picnic:{w:2.4,d:1.4,h:1,build(o,a){o.box(2.4,.08,1.4,0,.7,0,t.wood);for(let c of[-1,1])for(let h of[-.5,.5])o.box(.1,.7,.1,c,0,h,t.wood);o.box(2.2,.02,1.2,0,.78,0,t.pastel[0]);let l=o.sph(.16,-.5,.95,0,at(a,t.eggs));l.scale.y=1.2,o.cyl(.18,.2,.3,.4,.78,.1,t.white)},colliders:[{w:2.4,h:.8,d:1.4,x:0,y0:0,z:0}]},hedge:{w:3,d:.9,h:1.7,build(o){o.box(3,1.6,.9,0,0,0,t.dgreen);for(let a=0;a<5;a++)o.sph(.2,-1.2+a*.6,1.6,0,t.green)}},tulips:{w:1.8,d:.7,h:.9,build(o,a){o.box(1.8,.3,.7,0,0,0,t.wood);for(let l=0;l<6;l++){let c=at(a,t.petals);o.cyl(.03,.03,.4,-.7+l*.28,.3,0,t.green),o.sph(.12,-.7+l*.28,.78,0,c)}}}},recipes:[{floor:"meadow",wall:[["hedge",3],["tulips",2]],mid:[["egg",3],["bunny",1],["flower",4],["basket",1]]},{floor:"pink",wall:[["tulips",2],["basket",2]],mid:[["egg",2],["eggPile",2],["picnic",1],["flower",2],["carrot",2]]},{floor:"lilac",wall:[["hedge",2],["flower",3]],mid:[["bunny",2],["egg",3],["hay",2],["carrot",1]]},{floor:"grass",wall:[["hedge",3],["flower",3]],mid:[["picnic",1],["hay",2],["basket",2],["eggPile",1],["flower",3],["egg",1]]}],decor:(o,a,l)=>{for(let c=0;c<3;c++)l(at(o,t.poster),1.4,1.4,2+o()*.5)},light:{sky:16777215,ground:13168816,hemi:1.4,dir:16774880,dirI:.5,bg:13495039,fog:14217215,fogFar:85}}}function K_(n){let e=[rt.monaLisa,rt.greatWave,rt.starryNight,rt.scream,rt.pearlGirl,rt.kiss,rt.waterLilies,rt.sunflowers].map(l=>Le(Ae(l(n)))),t=[e[0],e[4],e[5],e[7]],i=[e[1],e[2],e[3],e[6]],s={floors:{marble:Le(Ae(xe.checker(n,15261904,4868682,6))),parquet:Le(Ae(xe.planks(n,12094034,40))),stone:Le(Ae(xe.plaster(n,13483935))),carpet:Le(Ae(xe.carpet(n,2050616,3107408,13148240)))},wall:Le(Ae(xe.plaster(n,14273972))),trim:re(9071162),ceil:Le(Ae(xe.plaster(n,16051416))),marbleW:re(15657180),gold:re(14263354),wood:re(5913116),velvet:re(8002090),glass:Tl(10146024),stoneM:Le(Ae(xe.bricks(n,13156006,9076840,0,6))),black:re(1710622),sand:re(13148256),turq:re(3844256),arts:e,portrait:t,wide:i};return{M:s,P:{pedestal:{w:.9,d:.9,h:2.1,build(l,c){l.box(.8,1.1,.8,0,0,0,s.marbleW),l.box(.9,.08,.9,0,1.1,0,s.marbleW),l.box(.34,.5,.22,0,1.18,0,s.marbleW),l.sph(.2,0,1.9,0,s.marbleW),l.box(.12,.3,.12,-.26,1.35,0,s.marbleW),l.box(.12,.3,.12,.26,1.35,0,s.marbleW)},colliders:[{w:.9,h:2.1,d:.9,x:0,y0:0,z:0}]},statue:{w:1.4,d:1.4,h:3,build(l){l.box(1.2,.8,1.2,0,0,0,s.marbleW),l.cyl(.2,.26,1.3,0,.8,0,s.marbleW),l.sph(.3,0,2.3,0,s.marbleW),l.cyl(.08,.1,.9,-.4,1.4,0,s.marbleW).rotation.z=.5,l.cyl(.08,.1,.9,.35,1.55,0,s.marbleW).rotation.z=-1.1,l.cone(.2,.6,0,2.6,0,s.marbleW,8)},colliders:[{w:1.2,h:.8,d:1.2,x:0,y0:0,z:0},{w:.6,h:3,d:.6,x:0,y0:.8,z:0}]},column:{w:1,d:1,h:ts,build(l){l.box(1.1,.4,1.1,0,0,0,s.marbleW,1.5),l.cyl(.4,.42,ts-.8,0,.4,0,s.marbleW,20),l.box(1.1,.4,1.1,0,ts-.4,0,s.marbleW,1.5)}},bench:{w:2,d:.8,h:.55,build(l){l.box(2,.12,.8,0,.4,0,s.velvet),l.box(1.9,.4,.1,0,0,.3,s.wood),l.box(1.9,.4,.1,0,0,-.3,s.wood)},colliders:[{w:2,h:.55,d:.8,x:0,y0:0,z:0}]},case:{w:1.6,d:1,h:1.6,build(l,c){l.box(1.6,.9,1,0,0,0,s.wood),l.box(1.5,.7,.9,0,.9,0,s.glass),l.cyl(.14,.18,.3,-.3,.9,0,s.gold),l.sph(.2,.3,1.1,0,s.turq),l.box(.4,.04,.3,.3,.9,0,s.velvet)},colliders:[{w:1.6,h:1.6,d:1,x:0,y0:0,z:0}]},sarcophagus:{w:2.2,d:1,h:1.6,build(l){l.box(2.2,.5,1,0,0,0,s.stoneM,1.5),l.box(2,.7,.8,0,.5,0,s.gold),l.sph(.26,-.8,1.35,0,s.gold),l.box(.9,.05,.5,.2,1.2,0,s.turq),l.box(.4,.05,.4,.2,1.25,0,s.black)},colliders:[{w:2.2,h:1.2,d:1,x:0,y0:0,z:0}]},panel:{w:3,d:.3,h:2.8,build(l,c){l.box(3,2.8,.22,0,0,0,s.wood),l.plane(1.1,1.5,-.7,1.5,.12,at(c,s.portrait)),l.plane(1.1,1.5,.7,1.5,.12,at(c,s.portrait)),l.plane(1.5,1.1,-.5,1.5,-.12,at(c,s.wide),Math.PI),l.plane(1.1,1.5,.8,1.5,-.12,at(c,s.portrait),Math.PI)}},easel:{w:1.3,d:1.2,h:2.3,build(l,c){l.box(.07,2,.07,-.5,0,.2,s.wood).rotation.z=.1,l.box(.07,2,.07,.5,0,.2,s.wood).rotation.z=-.1,l.box(.07,1.8,.07,0,0,-.35,s.wood),l.box(1,.07,.15,0,.8,.3,s.wood),l.plane(1,1.4,0,1.55,.3,at(c,s.portrait))},colliders:[{w:1.1,h:2.3,d:.8,x:0,y0:0,z:0}]},rope:{w:3,d:.4,h:1,build(l){l.cyl(.05,.05,1,-1.4,0,0,s.gold),l.cyl(.05,.05,1,1.4,0,0,s.gold),l.box(2.8,.05,.05,0,.85,0,s.velvet)},colliders:[{w:3,h:.9,d:.2,x:0,y0:0,z:0}]},urn:{w:1,d:1,h:1.8,build(l){l.box(.8,.9,.8,0,0,0,s.stoneM,1.5);let c=l.sph(.42,0,1.3,0,s.turq);c.scale.y=1.2,l.cyl(.14,.2,.2,0,1.7,0,s.turq)},colliders:[{w:.9,h:1.8,d:.9,x:0,y0:0,z:0}]}},recipes:[{floor:"marble",wall:[["pedestal",3],["urn",2],["bench",1]],mid:[["statue",2],["column",2],["case",1],["rope",1]]},{floor:"parquet",wall:[["bench",2],["pedestal",2]],mid:[["panel",2],["easel",2],["bench",1],["rope",1]]},{floor:"stone",wall:[["sarcophagus",2],["pedestal",2],["urn",2]],mid:[["case",2],["sarcophagus",1],["column",2],["statue",1]]},{floor:"carpet",wall:[["bench",3],["urn",2]],mid:[["panel",2],["statue",1],["case",1],["easel",1],["column",1]]}],decor:(l,c,h)=>{h(at(l,s.portrait),1.2,1.6,2.2),h(at(l,s.wide),1.6,1.2,2.3),h(at(l,s.portrait),1.2,1.6,2.2),h(at(l,s.wide),1.6,1.2,2.3)},light:{sky:16774368,ground:10521194,hemi:1.2,dir:16771264,dirI:.55,bg:2761760,fog:2761760,fogFar:75}}}function j_(n){let e={floors:{grass:Le(Ae(xe.grass(n,3107370))),mud:Le(Ae(xe.plaster(n,5914664))),moss:Le(Ae(xe.bricks(n,6978138,2767394,.7,5))),wood:Le(Ae(xe.planks(n,5913116,48)))},wall:Le(Ae(rt.canopy(n))),trim:re(4861976),ceil:Le(Ae(rt.canopy(n))),trunk:Le(Ae(xe.planks(n,6964262,128))),bark:re(5913120),leaf:[re(3115576),re(4173384),re(2058800)],palm:re(2791994),stone:Le(Ae(xe.bricks(n,9080952,3817520,.8,5))),gold:re(15254074),red:re(14166074),orange:re(16747034),bamboo:Le(Ae(rt.bamboo(n))),vines:new pn({map:Ae(xe.leaves(n)),transparent:!0,alphaTest:.5,side:cn}),mural:[0,1].map(()=>Le(Ae(rt.jungleMural(n)))),mush:Le(Ae(xe.mushroom(n))),cream:re(15721160),rope:re(12098138),dark:re(2763298),water:re(3836576)};return{M:e,P:{tree:{w:2.6,d:2.6,h:ts,build(r,o){r.cyl(.7,.9,ts,0,0,0,e.trunk,14);for(let a=0;a<5;a++){let l=a/5*6.28,c=r.cone(.35,1.2,Math.cos(l)*.95,.4,Math.sin(l)*.95,e.bark,6);c.rotation.z=Math.cos(l)*.5,c.rotation.x=-Math.sin(l)*.5}},colliders:[{w:1.8,h:ts,d:1.8,x:0,y0:0,z:0}]},palm:{w:2.6,d:2.6,h:4,build(r,o){let a=r.cyl(.14,.22,3.3,0,0,0,e.bark,8);a.rotation.z=.08,a.position.x=.13;for(let l=0;l<7;l++){let c=l/7*6.28,h=r.cone(.28,1.8,.2+Math.cos(c)*.8,3.3,Math.sin(c)*.8,e.palm,4);h.rotation.z=-Math.cos(c)*1.25,h.rotation.x=Math.sin(c)*1.25}r.sph(.13,.15,3.25,.1,e.bark),r.sph(.13,.28,3.2,-.1,e.bark)},colliders:[{w:.5,h:3.4,d:.5,x:.1,y0:0,z:0}]},fern:{w:1.5,d:1.5,h:1.2,build(r,o){for(let a=0;a<9;a++){let l=r.cone(.35,Jn(o,.9,1.5),Jn(o,-.5,.5),0,Jn(o,-.5,.5),at(o,e.leaf),7);l.rotation.z=Jn(o,-.35,.35),l.rotation.x=Jn(o,-.35,.35)}},colliders:[{w:1,h:.9,d:1,x:0,y0:0,z:0}]},flower:{w:1.6,d:1.6,h:2.2,build(r,o){r.cyl(.07,.1,1.5,0,0,0,e.leaf[2]);let a=at(o,[e.red,e.orange,re(16739024)]);for(let l=0;l<6;l++){let c=l/6*6.28,h=r.cone(.35,1,Math.cos(c)*.35,1.5,Math.sin(c)*.35,a,5);h.rotation.z=-Math.cos(c)*.5,h.rotation.x=Math.sin(c)*.5}r.sph(.22,0,1.75,0,e.gold),r.box(.7,.05,.3,.4,.5,0,e.leaf[0])},colliders:[{w:.3,h:2.2,d:.3,x:0,y0:0,z:0}]},rock:{w:2,d:1.7,h:1.3,build(r){r.sph(.9,0,.55,0,e.stone).scale.set(1.1,.78,.95),r.sph(.5,.65,.35,.3,e.stone).scale.set(1,.8,1);for(let l=0;l<3;l++)r.sph(.25,-.4+l*.4,.85,0,e.leaf[l%3]).scale.y=.4},colliders:[{w:1.8,h:1,d:1.5,x:0,y0:0,z:0}]},totem:{w:1.1,d:1.1,h:3.2,build(r){for(let o=0;o<3;o++)r.box(.9-o*.1,.95,.9-o*.1,0,o*.95,0,e.stone,1.5),r.box(.5,.15,.06,0,o*.95+.55,.43-o*.05,e.dark),r.box(.14,.14,.06,-.18,o*.95+.3,.43-o*.05,e.gold),r.box(.14,.14,.06,.18,o*.95+.3,.43-o*.05,e.gold);r.cone(.3,.4,0,2.85,0,e.gold,4)},colliders:[{w:1,h:3.2,d:1,x:0,y0:0,z:0}]},bamboo:{w:1.8,d:1.8,h:4.2,build(r,o){for(let a=0;a<7;a++)r.cyl(.07,.08,3.4+o()*.8,Jn(o,-.6,.6),0,Jn(o,-.6,.6),e.bamboo,8)},colliders:[{w:1.3,h:4,d:1.3,x:0,y0:0,z:0}]},log:{w:3,d:1,h:1,build(r){let o=r.cyl(.45,.45,3,0,0,0,e.trunk,12);o.rotation.z=Math.PI/2,o.position.y=.45,r.cyl(.46,.46,.02,1.5,.45,0,e.cream,12).rotation.z=Math.PI/2},colliders:[{w:3,h:.9,d:.9,x:0,y0:0,z:0}]},shroom:{w:1.5,d:1.5,h:2.1,build(r){r.cyl(.25,.3,1.2,0,0,0,e.cream);let o=r.sph(.95,0,1.2,0,e.mush);o.scale.y=.55},colliders:[{w:.5,h:1.2,d:.5,x:0,y0:0,z:0},{w:1.5,h:.5,d:1.5,x:0,y0:1.2,z:0}]},hut:{w:3,d:2.4,h:3.2,build(r){r.box(.2,1.8,.2,-1.3,0,-1,e.bark),r.box(.2,1.8,.2,1.3,0,-1,e.bark),r.box(.2,1.8,.2,-1.3,0,1,e.bark),r.box(.2,1.8,.2,1.3,0,1,e.bark),r.box(3,.14,2.4,0,1.8,0,e.wood2||e.bark),r.cone(2.1,1.3,0,1.95,0,re(13148240),4).rotation.y=Math.PI/4},colliders:[{w:.3,h:1.9,d:.3,x:-1.3,y0:0,z:-1},{w:.3,h:1.9,d:.3,x:1.3,y0:0,z:-1},{w:.3,h:1.9,d:.3,x:-1.3,y0:0,z:1},{w:.3,h:1.9,d:.3,x:1.3,y0:0,z:1},{w:3,h:1.3,d:2.4,x:0,y0:1.9,z:0}]},pond:{w:3,d:2.6,h:.3,build(r){r.box(3,.1,2.6,0,0,0,e.water);for(let o=0;o<4;o++)r.cyl(.35,.35,.03,-.9+o*.6,.1,o%2?.4:-.3,e.leaf[0])}}},recipes:[{floor:"grass",wall:[["tree",3],["fern",3]],mid:[["palm",2],["flower",2],["rock",2],["fern",3],["log",1]]},{floor:"mud",wall:[["bamboo",3],["rock",2]],mid:[["hut",1],["totem",1],["log",2],["flower",2],["shroom",2]]},{floor:"moss",wall:[["tree",2],["totem",2]],mid:[["rock",3],["shroom",2],["pond",1],["palm",1],["fern",2]]},{floor:"wood",wall:[["bamboo",2],["fern",3]],mid:[["hut",1],["palm",2],["totem",1],["flower",2],["pond",1]]}],decor:(r,o,a)=>{for(let l=0;l<4;l++)a(e.vines,1.6,3.2,2.2+r()*.8,!0);a(at(r,e.mural),1.5,1.1,2)},light:{sky:13696976,ground:2771490,hemi:1.1,dir:16773296,dirI:.6,bg:993816,fog:1060634,fogFar:55}}}function Q_(n){let e={floors:{road:Le(Ae(rt.road(n))),plate:Le(Ae(rt.plate(n))),concrete:Le(Ae(xe.checker(n,9079440,7829376,4))),tile:Le(Ae(xe.bricks(n,8026752,3158074,0,6)))},wall:Le(Ae(rt.facade(n))),trim:re(2763312),ceil:Le(Ae(rt.sunset())),red:re(13115434),blue:re(2771624),white:re(15658734),black:re(1315866),dark:re(2763312),steel:re(9080984),rubber:re(1710618),yellow:re(15777840),orange:re(15229978),fire:rn(16742938),fireY:rn(16765514),fireR:rn(16726554),bullet:rn(16771216),flash:rn(16773280),sparks:rn(16762954),glass:Tl(10148080),water:Tl(5943551),siren:rn(16722474),sirenB:rn(3828479),skin:re(15251600),suit:re(1710628),shirt:re(16053492),vest:re(5913130),tie:re(12065836),asphalt:re(2763312),barrelR:re(12073498),crate:re(10119738),poster:[0,1,2].map(()=>Le(Ae(rt.actionPoster(n)))),graffiti:wl(Ae(rt.graffiti(n)))},t=(a,l,c,h,d)=>{a.box(.28*d,.07,.07,l,c,h,e.dark),a.box(.07,.14,.07,l-.08*d,c-.1,h,e.dark)},i=(a,l,c,h,d,u,f)=>{a.cyl(.07,.07,.85,l-.1,c,h,u).rotation.z=-d*.6,a.cyl(.07,.07,.85,l+.14,c+.02,h,u).rotation.z=d*.4,a.box(.34,.6,.2,l,c+.82,h,u).rotation.z=-d*.4,a.sph(.14,l-d*.18,c+1.58,h,e.skin),a.cyl(.05,.05,.75,l+f*.35,c+1.18,h,e.skin).rotation.z=Math.PI/2,t(a,l+f*.82,c+1.2,h,f),a.cyl(.05,.05,.55,l-f*.2,c+1,h-.2,e.skin).rotation.z=d*.8};return{M:e,P:{flipCar:{w:4.6,d:2.6,h:3.6,build(a){let l=a.sub(0,2,0,.35,.15,1.05);l.box(4.2,.7,1.9,0,0,0,e.red),l.box(2.2,.7,1.7,-.2,.7,0,e.red),l.box(2,.55,1.62,-.2,.74,0,e.glass),l.box(.5,.18,1.7,1.9,.3,0,e.white);for(let c of[-1.3,1.3])for(let h of[-1,1])l.cyl(.4,.4,.3,c,-.3,h,e.rubber,14).rotation.x=Math.PI/2;l.box(.2,.2,.5,2.1,.25,.6,e.fireY),l.box(.2,.2,.5,2.1,.25,-.6,e.fireY);for(let c=0;c<6;c++)a.box(.12,.12,.12,-1.6+c*.7,.4+c%3*.6,c%2?.9:-.9,e.glass);a.sph(.2,1.6,.35,.6,e.sparks),a.sph(.12,1.9,.7,-.4,e.sparks)},colliders:[{w:4.4,h:2.1,d:2.6,x:0,y0:1.5,z:0}]},shootout:{w:5,d:1.4,h:2.2,build(a){i(a,-2.1,0,0,.35,e.suit,1),i(a,2.1,0,0,-.35,e.vest,-1),a.cone(.1,.35,-1.3,1.17,0,e.flash,6).rotation.z=-Math.PI/2,a.cone(.1,.35,1.3,1.17,0,e.flash,6).rotation.z=Math.PI/2;for(let[l,c]of[[-.6,1.22],[.6,1.17],[0,1.2]])a.cyl(.03,.03,.3,l,c-0,0,e.bullet).rotation.z=Math.PI/2;a.box(.04,.04,.04,-1.5,1,.1,e.yellow),a.box(.04,.04,.04,1.6,.8,-.2,e.yellow)},colliders:[{w:.5,h:2,d:.5,x:-2.1,y0:0,z:0},{w:.5,h:2,d:.5,x:2.1,y0:0,z:0}]},fireball:{w:3,d:3,h:3.6,build(a,l){a.sph(.9,0,1,0,e.fire),a.sph(.65,.3,1.6,.1,e.fireY),a.sph(.55,-.55,.8,.2,e.fireR),a.sph(.5,.5,.55,-.4,e.fire),a.sph(.4,-.2,2.1,-.1,e.fireR),a.sph(.3,.4,2.4,.2,e.fireY);for(let c=0;c<12;c++){let h=l()*6.28,d=1+l()*.6;a.box(.15+l()*.2,.1+l()*.15,.15,Math.cos(h)*d,.3+l()*2.4,Math.sin(h)*d,at(l,[e.dark,e.steel,e.crate])).rotation.set(l()*3,l()*3,l()*3)}},colliders:[{w:2,h:2.6,d:2,x:0,y0:0,z:0}]},moto:{w:3,d:1.2,h:3,build(a){let l=a.sub(0,1.7,0,0,.3,-.45);l.cyl(.4,.4,.14,-.95,0,0,e.rubber,14).rotation.x=Math.PI/2,l.cyl(.4,.4,.14,.95,0,0,e.rubber,14).rotation.x=Math.PI/2,l.box(1.8,.25,.3,0,.25,0,e.blue),l.box(.6,.35,.34,-.1,.5,0,e.red),l.box(.5,.1,.4,-.5,.75,0,e.black),l.box(.08,.6,.08,.75,.3,0,e.steel).rotation.z=-.3,l.box(.08,.08,.7,.85,.85,0,e.steel),l.box(.3,.6,.22,-.55,.95,0,e.suit),l.sph(.17,-.45,1.45,0,e.red),a.cone(.14,.5,-1,1.4,.1,e.fire,6).rotation.z=Math.PI/2},colliders:[{w:2.4,h:1.8,d:.8,x:0,y0:1.2,z:0}]},hydrant:{w:1.6,d:1.6,h:3.2,build(a){a.cyl(.25,.3,.9,0,0,0,e.red),a.sph(.27,0,.95,0,e.red),a.cyl(.35,.35,.08,0,.5,0,e.red),a.cyl(.1,.1,.8,0,.55,.3,e.red).rotation.x=Math.PI/2,a.cone(.18,1.6,.1,1.15,.3,e.water,8),a.sph(.14,.2,2.8,.4,e.water),a.sph(.1,-.1,2.4,.5,e.water),a.sph(.12,.45,2,.2,e.water),a.sph(.08,.6,1.4,.7,e.water)},colliders:[{w:.7,h:1.2,d:.7,x:0,y0:0,z:0}]},barrels:{w:1.8,d:1.2,h:1.9,build(a,l){a.cyl(.4,.4,1,-.45,0,0,e.barrelR,14),a.cyl(.4,.4,1,.45,0,0,e.barrelR,14),a.cyl(.4,.4,1,0,1,0,e.barrelR,14),a.cyl(.41,.41,.06,-.45,.5,0,e.dark,14),a.cyl(.41,.41,.06,.45,.5,0,e.dark,14)},colliders:[{w:1.8,h:1,d:.9,x:0,y0:0,z:0},{w:.9,h:1.9,d:.9,x:0,y0:0,z:0}]},crates:{w:2,d:1.4,h:1.7,build(a){a.box(1,1,1,-.5,0,0,e.crate,1),a.box(1,1,1,.55,0,.1,e.crate,1),a.box(.9,.9,.9,0,1,.05,e.crate,1).rotation.y=.3,a.box(.5,.5,.5,.7,1,.4,e.crate,1).rotation.y=-.4}},dumpster:{w:2.6,d:1.3,h:1.5,build(a){a.box(2.6,1.2,1.3,0,.2,0,re(2779706)),a.box(2.7,.12,1.4,0,1.4,0,e.dark);for(let l of[-1,1])a.cyl(.14,.14,.1,l,0,.5,e.rubber,10).rotation.x=Math.PI/2},colliders:[{w:2.6,h:1.5,d:1.3,x:0,y0:0,z:0}]},policeCar:{w:4.4,d:1.9,h:1.7,build(a){a.box(4.2,.7,1.8,0,.3,0,e.white),a.box(2,.55,1.6,-.2,1,0,e.white),a.box(2,.45,1.64,-.2,1.05,0,e.glass),a.box(2.3,.28,1.84,0,.5,0,e.blue),a.box(.5,.15,.5,-.2,1.55,.35,e.siren),a.box(.5,.15,.5,-.2,1.55,-.35,e.sirenB);for(let l of[-1.3,1.3])for(let c of[-.9,.9])a.cyl(.35,.35,.25,l,0,c,e.rubber,14).rotation.x=Math.PI/2},colliders:[{w:4.2,h:1,d:1.8,x:0,y0:0,z:0},{w:2,h:1.7,d:1.6,x:-.2,y0:0,z:0}]},glassBurst:{w:2.4,d:2.4,h:3,build(a,l){for(let c=0;c<24;c++){let h=l()*6.28,d=l()*1.1;a.box(.1+l()*.25,.02,.1+l()*.2,Math.cos(h)*d,.3+l()*2.4,Math.sin(h)*d,e.glass).rotation.set(l()*3,l()*3,l()*3)}},colliders:sf},lamp:{w:.6,d:.6,h:3.4,build(a){a.cyl(.07,.1,3.2,0,0,0,e.dark),a.box(.6,.12,.2,.2,3.2,0,e.dark),a.box(.3,.08,.2,.42,3.12,0,e.fireY)},colliders:[{w:.25,h:3.4,d:.25,x:0,y0:0,z:0}]}},recipes:[{floor:"road",wall:[["policeCar",1],["lamp",2],["dumpster",1]],mid:[["flipCar",1],["hydrant",1],["glassBurst",1],["barrels",1]]},{floor:"concrete",wall:[["crates",2],["barrels",2],["dumpster",1]],mid:[["shootout",1],["crates",2],["glassBurst",1]]},{floor:"plate",wall:[["crates",3],["barrels",2],["lamp",1]],mid:[["fireball",1],["moto",1],["crates",1],["barrels",1]]},{floor:"tile",wall:[["dumpster",2],["policeCar",1],["lamp",2]],mid:[["shootout",1],["hydrant",1],["moto",1],["fireball",1]]}],decor:(a,l,c)=>{c(at(a,e.poster),1.2,1.5,2.2),c(e.graffiti,2.4,1.8,2),c(at(a,e.poster),1.2,1.5,2.2)},light:{sky:16766624,ground:4206634,hemi:1.15,dir:16756848,dirI:.8,bg:3809328,fog:4860472,fogFar:60}}}function ey(n){let e={floors:{sand:Le(Ae(rt.raked(n))),moss:Le(Ae(xe.grass(n,5933642))),stone:Le(Ae(rt.cobble(n,10132128))),wood:Le(Ae(xe.planks(n,11039802,56)))},wall:Le(Ae(rt.shoji(n))),trim:re(6963750),ceil:Le(Ae(rt.skyday())),red:re(13115434),dkred:re(9050658),wood:re(9067051),dkWood:re(5913116),stone:Le(Ae(xe.bricks(n,11053216,5921364,.4,5))),grey:re(10132120),black:re(2763312),pink:[re(16757713),re(16751296),re(16765152)],maple:[re(14170154),re(15229978),re(12593706)],green:[re(3111480),re(4168262)],pine:re(2054704),water:re(3836592),koi:[re(16742938),re(16777215),re(16726570)],bamboo:Le(Ae(rt.bamboo(n))),paper:rn(16771232),gold:re(14725184),scroll:[0,1].map(()=>Le(Ae(rt.kakemono(n)))),trunk:re(4861984),roof:re(3816004)};return{M:e,P:{sakura:{w:3.2,d:3.2,h:4.2,build(r,o){r.cyl(.18,.3,2.4,0,0,0,e.trunk,8),r.cyl(.08,.12,1.2,.4,1.8,0,e.trunk,6).rotation.z=-.8,r.cyl(.08,.12,1.2,-.4,1.9,0,e.trunk,6).rotation.z=.8;for(let a=0;a<9;a++){let l=a/9*6.28,c=a===0?0:.95;r.sph(.65+o()*.25,Math.cos(l)*c,2.9+a%3*.3,Math.sin(l)*c,at(o,e.pink))}},colliders:[{w:.6,h:2.6,d:.6,x:0,y0:0,z:0},{w:2.4,h:1.4,d:2.4,x:0,y0:2.6,z:0}]},maple:{w:2.6,d:2.6,h:3.6,build(r,o){r.cyl(.14,.22,1.9,0,0,0,e.trunk,8);for(let a=0;a<6;a++){let l=a/6*6.28;r.sph(.6,Math.cos(l)*.7,2.4+a%2*.35,Math.sin(l)*.7,at(o,e.maple))}r.sph(.7,0,2.9,0,e.maple[1])},colliders:[{w:.5,h:2,d:.5,x:0,y0:0,z:0},{w:1.9,h:1.6,d:1.9,x:0,y0:2,z:0}]},lantern:{w:.9,d:.9,h:2,build(r){r.box(.7,.2,.7,0,0,0,e.stone,1.5),r.cyl(.14,.14,.8,0,.2,0,e.stone,8),r.box(.6,.12,.6,0,1,0,e.stone,1.5),r.box(.4,.4,.4,0,1.12,0,e.paper),r.box(.2,.4,.02,0,1.12,.21,e.dkWood),r.cone(.5,.35,0,1.52,0,e.stone,4).rotation.y=Math.PI/4,r.sph(.1,0,1.92,0,e.stone)},colliders:[{w:.7,h:2,d:.7,x:0,y0:0,z:0}]},torii:{w:4.2,d:.9,h:4,build(r){r.cyl(.24,.28,3.4,-1.55,0,0,e.red,12),r.cyl(.24,.28,3.4,1.55,0,0,e.red,12),r.box(4.2,.32,.4,0,3.4,0,e.black),r.box(3.7,.2,.3,0,2.8,0,e.red),r.box(4.6,.12,.5,0,3.72,0,e.black),r.box(.5,.5,.3,0,2.95,0,e.dkred)},colliders:[{w:.6,h:3.4,d:.6,x:-1.55,y0:0,z:0},{w:.6,h:3.4,d:.6,x:1.55,y0:0,z:0},{w:4.4,h:.7,d:.5,x:0,y0:3.4,z:0}]},pond:{w:3.4,d:2.6,h:.5,build(r,o){r.box(3,.1,2.2,0,0,0,e.water);for(let[a,l,c,h]of[[0,-1.2,3.4,.3],[0,1.2,3.4,.3],[-1.6,0,.3,2.2],[1.6,0,.3,2.2]])r.box(c,.4,h,a,0,l,e.stone,1.5);for(let a=0;a<3;a++)r.sph(.14,-.8+a*.7,.12,a%2?.4:-.3,e.koi[a]).scale.set(1.6,.4,.7);r.cyl(.35,.35,.03,.7,.11,.5,e.green[1],14)},colliders:[{w:3.4,h:.4,d:.3,x:0,y0:0,z:-1.2},{w:3.4,h:.4,d:.3,x:0,y0:0,z:1.2},{w:.3,h:.4,d:2.2,x:-1.6,y0:0,z:0},{w:.3,h:.4,d:2.2,x:1.6,y0:0,z:0}]},bridge:{w:3.6,d:1.4,h:1.2,build(r){r.box(3.6,.18,1.2,0,.5,0,e.red),r.box(1.6,.18,1.2,0,.68,0,e.red);for(let o of[-.55,.55]){r.box(3.6,.07,.07,0,1.15,o,e.red);for(let a of[-1.7,-.6,.6,1.7])r.box(.08,.65,.08,a,.5,o,e.red)}r.box(.3,.5,.3,-1.65,0,0,e.stone,1.5),r.box(.3,.5,.3,1.65,0,0,e.stone,1.5)},colliders:[{w:3.6,h:.68,d:1.2,x:0,y0:0,z:0}]},rock:{w:2,d:1.7,h:1.4,build(r){r.sph(.9,0,.55,0,e.stone).scale.set(1.1,.8,.95),r.sph(.5,.65,.35,.3,e.stone).scale.set(1,.8,1),r.sph(.3,-.3,.95,0,e.green[0]).scale.y=.4},colliders:[{w:1.8,h:1.1,d:1.5,x:0,y0:0,z:0}]},bamboo:{w:1.8,d:1.8,h:4.2,build(r,o){for(let a=0;a<7;a++)r.cyl(.07,.08,3.4+o()*.8,Jn(o,-.6,.6),0,Jn(o,-.6,.6),e.bamboo,8)},colliders:[{w:1.3,h:4,d:1.3,x:0,y0:0,z:0}]},pine:{w:2.2,d:2.2,h:2.4,build(r,o){r.cyl(.12,.18,1.2,0,0,0,e.trunk,8);for(let a=0;a<3;a++){let l=r.sph(.65-a*.12,a*.15-.1,1.3+a*.4,0,e.pine);l.scale.y=.55}},colliders:[{w:1.3,h:2,d:1.3,x:0,y0:0,z:0}]},gazebo:{w:3.6,d:3.6,h:3.6,build(r){for(let o of[-1.5,1.5])for(let a of[-1.5,1.5])r.box(.22,2.6,.22,o,0,a,e.dkWood);r.box(3.6,.14,3.6,0,2.6,0,e.dkWood),r.cone(3,1,0,2.74,0,e.roof,4).rotation.y=Math.PI/4,r.box(3.2,.1,3.2,0,0,0,e.wood)},colliders:[{w:.3,h:2.7,d:.3,x:-1.5,y0:0,z:-1.5},{w:.3,h:2.7,d:.3,x:1.5,y0:0,z:-1.5},{w:.3,h:2.7,d:.3,x:-1.5,y0:0,z:1.5},{w:.3,h:2.7,d:.3,x:1.5,y0:0,z:1.5},{w:3.6,h:1,d:3.6,x:0,y0:2.6,z:0}]},bench:{w:2,d:.7,h:.8,build(r){r.box(2,.08,.6,0,.45,0,e.wood);for(let o of[-.85,.85])r.box(.1,.45,.5,o,0,0,e.dkWood)},colliders:[{w:2,h:.55,d:.6,x:0,y0:0,z:0}]},bonsai:{w:1.2,d:1.2,h:1.7,build(r){r.box(.9,.7,.9,0,0,0,e.dkWood),r.cyl(.25,.3,.2,0,.7,0,e.black),r.cyl(.05,.07,.45,0,.9,0,e.trunk,6);let o=r.sph(.32,.05,1.4,0,e.green[0]);o.scale.y=.6,r.sph(.2,-.25,1.25,0,e.green[1])},colliders:[{w:.9,h:1.7,d:.9,x:0,y0:0,z:0}]},gravel:{w:3.4,d:3.4,h:.12,flat:!0,build(r){r.box(3.4,.1,3.4,0,0,0,e.stone,1.5)}}},recipes:[{floor:"sand",wall:[["bamboo",3],["lantern",2]],mid:[["rock",3],["pine",2],["bonsai",1],["lantern",1]]},{floor:"moss",wall:[["maple",2],["lantern",2],["bamboo",1]],mid:[["sakura",2],["pond",1],["bridge",1],["rock",2]]},{floor:"stone",wall:[["bench",2],["bamboo",2],["pine",1]],mid:[["torii",1],["gazebo",1],["sakura",1],["lantern",2]]},{floor:"wood",wall:[["bonsai",2],["bench",2],["lantern",2]],mid:[["maple",2],["gazebo",1],["pond",1],["rock",2]]}],decor:(r,o,a)=>{for(let l=0;l<3;l++)a(at(r,e.scroll),.9,1.8,2.2)},light:{sky:15267071,ground:11061392,hemi:1.3,dir:16774880,dirI:.55,bg:12575988,fog:13626102,fogFar:80}}}var af={gothic:Z_,xmas:J_,easter:$_,museum:K_,jungle:j_,freeze:Q_,zen:ey};var ut=12,gn=4.6,Bt=.4,El=2.9,ar=["library","arcade","candy","temple",...rf],ty={library:"Biblioteca Incantata",arcade:"Sala Giochi Neon",candy:"Fabbrica di Caramelle",temple:"Tempio Perduto",...of},et=(n,e={})=>new pn({map:n,...e}),ot=(n,e={})=>new pn({color:n,...e}),oo=n=>new Ot({color:n}),qe=n=>Sl(n),mt=(n,e)=>e[Math.floor(n()*e.length)],$n=(n,e,t)=>e+n()*(t-e);function ny(n,e,t){let i=n.clone();return i.needsUpdate=!0,i.repeat.set(e,t),i}var Al=new Map;function lf(n,e,t,i){let s=[n,e,t,i].map(l=>l.toFixed(3)).join(",");if(Al.has(s))return Al.get(s);let r=new ri(n,e,t),o=r.attributes.uv,a=[[t,e],[t,e],[n,t],[n,t],[n,e],[n,e]];for(let l=0;l<6;l++)for(let c=0;c<4;c++){let h=l*4+c;o.setXY(h,o.getX(h)*a[l][0]/i,o.getY(h)*a[l][1]/i)}return Al.set(s,r),r}function cf(){Al.clear()}function iy(n){let e=qe(xe.planks(n,8014370)),t=qe(xe.planks(n,11565630,48)),i={floors:{wood:et(e),wood2:et(t),carpet:et(qe(xe.carpet(n,8003371,11680328,15253616))),marble:et(qe(xe.checker(n,15722198,6056811,6)))},wall:et(qe(xe.stripes(n,3103302,3894870,14267244,8))),trim:ot(7029282),ceil:et(qe(xe.plaster(n,15260864))),dkWood:ot(5911578),wood:ot(9067051),stone:et(qe(xe.bricks(n,12104354,6973018,0,6))),books:new pn({map:qe(xe.books(n))}),books2:new pn({map:qe(xe.books(n))}),leather:[ot(11022892),ot(3103370),ot(3832394),ot(13209647)],terracotta:ot(11886650),leaf:[ot(3111480),ot(4168262)],brass:ot(14263354),globe:et(qe(xe.swirl(3108787,4889178))),clockFace:et(qe(xe.circles(15985362,2236962))),paint:[0,1,2,3,4,5].map(()=>et(qe(xe.painting(n)))),bookCols:[11744303,3108787,3840602,14262319,8077232].map(a=>ot(a))};return{M:i,P:{shelf:{w:2.4,d:.55,h:2.7,build(a){a.box(2.4,2.7,.55,0,0,0,i.dkWood),a.box(2.5,.14,.64,0,2.7,0,i.trim),a.plane(2.2,2.5,0,1.35,.28,i.books)}},island:{w:2.4,d:.8,h:2.2,build(a){a.box(2.4,2.2,.8,0,0,0,i.dkWood),a.box(2.5,.12,.9,0,2.2,0,i.trim),a.plane(2.2,2,0,1.1,.41,i.books2),a.plane(2.2,2,0,1.1,-.41,i.books,Math.PI)}},table:{w:2,d:1.1,h:.85,build(a,l){a.box(2,.1,1.1,0,.75,0,i.wood);for(let c of[-.9,.9])for(let h of[-.45,.45])a.box(.12,.75,.12,c,0,h,i.dkWood);a.box(1.7,.12,.8,0,.6,0,i.dkWood),a.box(.4,.12,.3,-.5,.85,.1,mt(l,i.bookCols)),a.box(.35,.1,.28,-.5,.97,.1,mt(l,i.bookCols)),a.cyl(.12,.12,.05,.6,.85,-.1,i.brass),a.cyl(.03,.03,.35,.6,.9,-.1,i.brass),a.box(.3,.14,.14,.6,1.2,-.1,ot(3111504))},colliders:[{w:2,h:.85,d:1.1,x:0,y0:0,z:0}]},armchair:{w:1,d:1,h:.95,build(a,l){let c=mt(l,i.leather);a.box(1,.45,1,0,0,0,c),a.box(1,.5,.25,0,.45,-.375,c),a.box(.2,.3,.8,-.4,.45,.1,c),a.box(.2,.3,.8,.4,.45,.1,c),a.box(.6,.12,.7,0,.45,.1,ot(15324840))}},globe:{w:.9,d:.9,h:1.5,build(a){a.cyl(.35,.4,.1,0,0,0,i.dkWood),a.cyl(.05,.05,.7,0,.1,0,i.brass),a.sph(.45,0,1.05,0,i.globe),a.cyl(.02,.02,1,0,.55,0,i.brass)}},pillar:{w:1,d:1,h:gn,build(a){a.box(1.1,.35,1.1,0,0,0,i.stone,1.5),a.cyl(.42,.45,gn-.7,0,.35,0,i.stone),a.box(1.1,.35,1.1,0,gn-.35,0,i.stone,1.5)}},stack:{w:.6,d:.6,h:.5,build(a,l){for(let c=0;c<4;c++)a.box(.5-c*.03,.12,.38,$n(l,-.04,.04),c*.125,$n(l,-.04,.04),mt(l,i.bookCols))}},clock:{w:.7,d:.5,h:2.3,build(a){a.box(.7,2.3,.5,0,0,0,i.dkWood),a.plane(.42,.42,0,1.75,.26,i.clockFace),a.box(.3,.9,.04,0,.45,.26,i.brass)}},plant:{w:.8,d:.8,h:1.5,build(a,l){a.cyl(.3,.22,.5,0,0,0,i.terracotta);for(let c=0;c<5;c++)a.sph(.3,$n(l,-.2,.2),.8+l()*.5,$n(l,-.2,.2),mt(l,i.leaf))}},rug:{w:3.2,d:2.2,h:.03,flat:!0,build(a){a.box(3.2,.03,2.2,0,0,0,i.floors.carpet,2.5)}}},recipes:[{floor:"carpet",wall:[["shelf",5],["clock",1]],mid:[["island",3],["table",1],["stack",3]]},{floor:"wood",wall:[["shelf",3],["clock",1],["plant",2]],mid:[["rug",1],["table",2],["armchair",3],["globe",1],["plant",1]]},{floor:"marble",wall:[["plant",3],["armchair",2]],mid:[["pillar",4],["globe",1],["rug",1],["stack",2]]},{floor:"wood2",wall:[["shelf",4],["clock",1]],mid:[["table",1],["armchair",2],["stack",4],["island",1]]}],decor:(a,l,c)=>{for(let h=0;h<3;h++)c(mt(a,i.paint),1.5,1.05,1.9+a()*.6)},light:{sky:16773336,ground:8018496,hemi:1.15,dir:16769712,dirI:.55,bg:2759202,fog:2759202,fogFar:70}}}function sy(n){let e=[16723858,3142655,16773167,9240378,11754751,16742959],t={floors:{grid:et(qe(xe.neonGrid(n,1314858,3142655,16723858))),checker:et(qe(xe.checker(n,1710648,2891600,8))),carpet:et(qe(xe.carpet(n,1773370,5906314,3142655)))},wall:et(qe(xe.neonWall(n,1447470,16723858,3142655))),trim:oo(3142655),ceil:et(qe(xe.plaster(n,1447464))),dark:ot(1908016),dark2:ot(2829124),steel:ot(9081e3),black:ot(1052696),bodies:e.map(o=>ot(o,{emissive:0})),glows:e.map(o=>oo(o)),screens:[0,1,2,3].map(()=>oo(16777215)),poster:[0,1,2,3,4].map(()=>oo(16777215)),pinTop:et(qe(xe.poster(n,!0))),crates:[0,1,2].map(()=>et(qe(xe.poster(n,!0)))),speaker:et(qe(xe.circles(1381663,3816018))),couch:e.map(o=>ot(o))};return t.screens.forEach(o=>{o.map=qe(xe.arcadeScreen(n)),o.needsUpdate=!0}),t.poster.forEach(o=>{o.map=qe(xe.poster(n,!0)),o.needsUpdate=!0}),{M:t,P:{cabinet:{w:.95,d:.95,h:1.95,build(o,a){let l=mt(a,t.bodies);o.box(.95,1.7,.8,0,0,-.05,l),o.box(.95,.28,.85,0,1.67,-.03,mt(a,t.glows)),o.plane(.7,.55,0,1.2,.36,mt(a,t.screens)),o.box(.9,.1,.34,0,.92,.35,t.dark2),o.cyl(.025,.025,.14,-.15,1,.4,t.steel),o.sph(.05,-.15,1.16,.4,mt(a,t.glows))},colliders:[{w:.95,h:1.95,d:.95,x:0,y0:0,z:0}]},pinball:{w:.85,d:1.6,h:1.2,build(o,a){o.box(.8,.8,1.5,0,0,0,t.dark2),o.box(.82,.14,1.52,0,.8,0,t.dark),o.plane(.7,1.3,0,.88,0,t.pinTop,0,-Math.PI/2),o.box(.84,.3,.1,0,.9,-.74,mt(a,t.glows))}},couch:{w:2.2,d:.95,h:.95,build(o,a){let l=mt(a,t.couch);o.box(2.2,.45,.95,0,0,0,l),o.box(2.2,.5,.25,0,.45,-.35,l),o.box(.25,.3,.8,-.98,.45,.1,l),o.box(.25,.3,.8,.98,.45,.1,l)}},pillar:{w:.8,d:.8,h:gn,build(o,a){o.cyl(.3,.3,gn,0,0,0,t.dark2);for(let l=.6;l<gn;l+=1.1)o.cyl(.33,.33,.1,0,l,0,mt(a,t.glows))}},speakers:{w:1,d:.8,h:1.9,build(o){for(let a=0;a<3;a++)o.box(1,.62,.8,0,a*.63,0,t.dark),o.plane(.55,.55,0,a*.63+.31,.41,t.speaker)}},crate:{w:1.2,d:1.2,h:1.2,build(o,a){o.box(1.2,1.2,1.2,0,0,0,mt(a,t.crates),1.2)}},tires:{w:1.1,d:1.1,h:1.4,build(o,a){let l=mt(a,t.glows);for(let c=0;c<3;c++)o.cyl(.55,.55,.45,0,c*.46,0,t.black),o.cyl(.3,.3,.47,0,c*.46-.01,0,l)}},vending:{w:1.1,d:.9,h:1.95,build(o,a){o.box(1.1,1.95,.9,0,0,0,mt(a,t.bodies)),o.plane(.8,1.3,-.05,1.05,.46,mt(a,t.poster))}}},recipes:[{floor:"grid",wall:[["cabinet",8],["vending",1],["speakers",1]],mid:[["pinball",3],["couch",1],["pillar",2]]},{floor:"checker",wall:[["couch",2],["speakers",2],["cabinet",3]],mid:[["crate",4],["pillar",2],["tires",2]]},{floor:"carpet",wall:[["cabinet",4],["vending",1]],mid:[["tires",3],["crate",3],["pinball",2]]}],decor:(o,a,l)=>{for(let c=0;c<3;c++)l(mt(o,t.poster),1.8,1.8,2+o()*.7)},light:{sky:12101887,ground:3153994,hemi:1.25,dir:16751320,dirI:.5,bg:460570,fog:657954,fogFar:60,amb:.6}}}function ry(n){let e=[16736162,6279423,16767293,8118410,12028927,16751199],t={floors:{pink:et(qe(xe.checker(n,16752324,16774648,8))),mint:et(qe(xe.diag(n,10414288,16187387,10))),choco:et(qe(xe.waffle(n))),lemon:et(qe(xe.checker(n,16770442,16775645,6)))},wall:et(qe(xe.stripes(n,16761561,16773366,16777215,6))),trim:ot(16736162),ceil:et(qe(xe.plaster(n,16773366))),cols:e.map(o=>ot(o)),white:ot(16775152),choco:ot(6961694),swirl:e.map((o,a)=>et(qe(xe.swirl(o,e[(a+2)%e.length])))),cane:et(qe(xe.diag(n,16777215,15214650,6))),sprinkle:et(qe(xe.sprinkles(n,16757713))),sprinkle2:et(qe(xe.sprinkles(n,16774084))),cookie:et(qe(xe.cookie(n))),conveyor:et(qe(xe.conveyor(n))),cherry:ot(14160942),paint:[0,1,2,3].map(()=>et(qe(xe.poster(n,!1))))};return t.cane.map=ny(t.cane.map,1,3),{M:t,P:{lolli:{w:1.5,d:.5,h:2.6,build(o,a){o.cyl(.07,.07,1.9,0,0,0,t.white);let l=o.cyl(.75,.75,.14,0,1.9,0,mt(a,t.swirl));l.rotation.x=Math.PI/2,l.position.set(0,1.95,0)},colliders:[{w:.25,h:1.9,d:.25,x:0,y0:0,z:0},{w:1.5,h:1.5,d:.3,x:0,y0:1.2,z:0}]},cake:{w:2.3,d:2.3,h:2,build(o,a){o.cyl(1.15,1.15,.6,0,0,0,t.sprinkle),o.cyl(.8,.8,.6,0,.6,0,t.sprinkle2),o.cyl(.5,.5,.6,0,1.2,0,t.sprinkle),o.sph(.2,0,1.95,0,t.cherry)},colliders:[{w:2.2,h:.6,d:2.2,x:0,y0:0,z:0},{w:1.5,h:1.2,d:1.5,x:0,y0:0,z:0},{w:.95,h:1.8,d:.95,x:0,y0:0,z:0}]},cane:{w:.7,d:.7,h:gn,build(o){o.cyl(.3,.3,gn,0,0,0,t.cane,24)}},gumdrop:{w:1.5,d:1.5,h:.8,build(o,a){let l=o.sph(.78,0,0,0,mt(a,t.cols));l.scale.y=.95},colliders:[{w:1.3,h:.8,d:1.3,x:0,y0:0,z:0}]},cookie:{w:1.9,d:1.9,h:.85,build(o){o.cyl(.95,.95,.12,0,.72,0,t.cookie,28),o.cyl(.14,.2,.72,0,0,0,t.choco)},colliders:[{w:1.8,h:.85,d:1.8,x:0,y0:0,z:0}]},gift:{w:1.1,d:1.1,h:1.1,build(o,a){let l=mt(a,t.cols),c=mt(a,t.cols);o.box(1.1,1.1,1.1,0,0,0,l),o.box(1.14,1.14,.2,0,-.02,0,c),o.box(.2,1.14,1.14,0,-.02,0,c),o.box(.3,.2,.3,0,1.1,0,c)}},jelly:{w:1.9,d:1.9,h:1.7,build(o,a){for(let l=0;l<2;l++)for(let c=0;c<2;c++)o.box(.85,.85,.85,-.45+l*.9,0,-.45+c*.9,mt(a,t.cols));o.box(.85,.85,.85,0,.86,0,mt(a,t.cols))},colliders:[{w:1.8,h:.85,d:1.8,x:0,y0:0,z:0},{w:.85,h:1.7,d:.85,x:0,y0:0,z:0}]},donut:{w:2,d:2,h:.8,build(o,a){let l=new ct(new Yi(.7,.32,14,28),mt(a,t.swirl));l.rotation.x=Math.PI/2,l.position.set(0,.32,0),o.add(l)},colliders:[{w:1,h:.64,d:2,x:0,y0:0,z:0},{w:2,h:.64,d:1,x:0,y0:0,z:0}]},conveyor:{w:3.6,d:1,h:1.1,build(o,a){o.box(3.6,.8,1,0,0,0,t.conveyor,1),o.box(3.6,.1,.12,0,.8,.5,t.trim),o.box(3.6,.1,.12,0,.8,-.5,t.trim),o.box(.5,.4,.5,-1,.8,0,mt(a,t.cols)),o.box(.5,.3,.5,.5,.8,0,mt(a,t.cols))}},cone:{w:1.1,d:1.1,h:2,build(o,a){o.cone(.5,1.2,0,0,0,ot(14723168),16).rotation.x=Math.PI,o.sph(.5,0,1.45,0,mt(a,t.cols))}}},recipes:[{floor:"pink",wall:[["gift",5],["cane",2]],mid:[["cake",2],["lolli",3],["gumdrop",3]]},{floor:"mint",wall:[["conveyor",2],["gift",3]],mid:[["jelly",3],["cookie",2],["cone",2],["donut",1]]},{floor:"choco",wall:[["lolli",4],["gumdrop",3]],mid:[["cane",3],["donut",2],["gift",3],["cake",1]]},{floor:"lemon",wall:[["gift",4],["cone",2]],mid:[["gumdrop",5],["lolli",2],["cookie",2]]}],decor:(o,a,l)=>{for(let c=0;c<3;c++)l(mt(o,t.paint),1.4,1.4,2+o()*.5)},light:{sky:16777215,ground:15247560,hemi:1.35,dir:16777215,dirI:.5,bg:16766696,fog:16766696,fogFar:85}}}function oy(n){let e={floors:{stone:et(qe(xe.checker(n,9080708,7764848,6))),moss:et(qe(xe.grass(n,5209914))),sand:et(qe(xe.plaster(n,13217402))),tile:et(qe(xe.bricks(n,7309958,3820104,.5,4)))},wall:et(qe(xe.bricks(n,9212040,3948348,1))),trim:ot(14263354),ceil:et(qe(xe.bricks(n,6975078,3158831,.4))),stone:et(qe(xe.bricks(n,10133140,4869446,.6,6))),gold:ot(14725184),dark:ot(3816760),leaf:[ot(3111480),ot(4168262),ot(2058800)],cap:et(qe(xe.mushroom(n))),trunk:ot(15721160),flame:oo(16752688),wood:ot(6964262),vines:new pn({map:qe(xe.leaves(n)),transparent:!0,alphaTest:.5,side:cn}),jade:ot(4892810)};return{M:e,P:{pillar:{w:1.3,d:1.3,h:gn,build(r){r.box(1.3,.4,1.3,0,0,0,e.stone,1.5),r.cyl(.52,.56,gn-.8,0,.4,0,e.stone,16),r.box(1.3,.4,1.3,0,gn-.4,0,e.stone,1.5)}},statue:{w:1,d:1,h:2.6,build(r,o){r.box(1,1,1,0,0,0,e.stone,1.5),r.box(.6,.9,.4,0,1,0,e.jade),r.sph(.28,0,2.2,0,e.jade),r.box(.2,.7,.2,-.42,1.1,0,e.jade),r.box(.2,.7,.2,.42,1.1,0,e.jade)},colliders:[{w:1,h:1,d:1,x:0,y0:0,z:0},{w:.7,h:1.8,d:.5,x:0,y0:1,z:0}]},altar:{w:2.6,d:2,h:1.2,build(r){r.box(2.6,.4,2,0,0,0,e.stone,1.5),r.box(2,.4,1.5,0,.4,0,e.stone,1.5),r.box(1.4,.4,1,0,.8,0,e.stone,1.5),r.sph(.22,0,1.45,0,e.gold)},colliders:[{w:2.6,h:.4,d:2,x:0,y0:0,z:0},{w:2,h:.8,d:1.5,x:0,y0:0,z:0},{w:1.4,h:1.2,d:1,x:0,y0:0,z:0}]},fern:{w:1.5,d:1.5,h:1.2,build(r,o){for(let a=0;a<9;a++){let l=r.cone(.35,$n(o,.9,1.5),$n(o,-.5,.5),0,$n(o,-.5,.5),mt(o,e.leaf),7);l.rotation.z=$n(o,-.35,.35),l.rotation.x=$n(o,-.35,.35)}},colliders:[{w:1,h:.9,d:1,x:0,y0:0,z:0}]},boulder:{w:1.9,d:1.6,h:1.3,build(r,o){r.sph(.85,0,.55,0,e.stone).scale.set(1.1,.78,.95),r.sph(.5,.6,.35,.3,e.stone).scale.set(1,.8,1)},colliders:[{w:1.7,h:.95,d:1.5,x:0,y0:0,z:0}]},torch:{w:.5,d:.5,h:1.9,build(r){r.cyl(.07,.1,1.4,0,0,0,e.wood),r.cyl(.18,.1,.2,0,1.4,0,e.dark),r.cone(.16,.45,0,1.6,0,e.flame,8)},colliders:[{w:.3,h:1.9,d:.3,x:0,y0:0,z:0}]},arch:{w:3.6,d:1,h:3.6,build(r){r.box(.9,3,1,-1.35,0,0,e.stone,1.5),r.box(.9,3,1,1.35,0,0,e.stone,1.5),r.box(3.6,.6,1,0,3,0,e.stone,1.5)},colliders:[{w:.9,h:3,d:1,x:-1.35,y0:0,z:0},{w:.9,h:3,d:1,x:1.35,y0:0,z:0},{w:3.6,h:.6,d:1,x:0,y0:3,z:0}]},shroom:{w:1.5,d:1.5,h:2.1,build(r){r.cyl(.25,.3,1.2,0,0,0,e.trunk);let o=r.sph(.95,0,1.2,0,e.cap);o.scale.y=.55},colliders:[{w:.5,h:1.2,d:.5,x:0,y0:0,z:0},{w:1.5,h:.5,d:1.5,x:0,y0:1.2,z:0}]},sarco:{w:2.2,d:1,h:.95,build(r){r.box(2.2,.6,1,0,0,0,e.stone,1.5),r.box(2.3,.25,1.1,0,.6,0,e.jade,1.5),r.box(1.2,.1,.6,0,.85,0,e.gold)}},ruin:{w:3.2,d:.6,h:1.5,build(r,o){r.box(3.2,1,.6,0,0,0,e.stone,1.5),r.box(1.4,.5,.6,-.7,1,0,e.stone,1.5)},colliders:[{w:3.2,h:1,d:.6,x:0,y0:0,z:0},{w:1.4,h:1.5,d:.6,x:-.7,y0:0,z:0}]}},recipes:[{floor:"stone",wall:[["statue",3],["torch",3]],mid:[["pillar",4],["altar",1],["ruin",2]]},{floor:"moss",wall:[["fern",5],["boulder",2]],mid:[["shroom",3],["fern",4],["boulder",3],["ruin",1]]},{floor:"sand",wall:[["torch",2],["sarco",2],["statue",2]],mid:[["arch",1],["sarco",1],["boulder",3],["pillar",2]]},{floor:"tile",wall:[["fern",3],["torch",2]],mid:[["shroom",2],["statue",2],["arch",1],["fern",3]]}],decor:(r,o,a)=>{for(let l=0;l<4;l++)a(e.vines,1.6,3.2,2.2+r()*.8,!0)},light:{sky:14217471,ground:4872762,hemi:1.2,dir:16773312,dirI:.6,bg:1845794,fog:1845794,fogFar:65}}}var ay={library:iy,arcade:sy,candy:ry,temple:oy,...af};function Cl(n,e,t=4){let i=t>=6?3:2,s=2,r=nf(e),o=ay[n](r),{M:a,P:l}=o,c=new Zt,h=[],d=[],u=[];function f(R,L,U,Z,G,q,Q,le=3,be=!0){let J=new ct(lf(Z,G,q,le),Q);return J.position.set(R,L+G/2,U),c.add(J),h.push(J),be&&d.push({minX:R-Z/2,maxX:R+Z/2,minY:L,maxY:L+G,minZ:U-q/2,maxZ:U+q/2}),J}for(let R=0;R<s;R++)for(let L=0;L<i;L++)u.push({i:L,j:R,x0:L*ut,x1:(L+1)*ut,z0:R*ut,z1:(R+1)*ut,doors:[],occ:[],recipe:o.recipes[Math.floor(r()*o.recipes.length)]});let x=(R,L)=>u[L*i+R],v={},m={},p=new Set(["0,0"]),b=[[0,0]];for(;b.length;){let[R,L]=b[b.length-1],U=[[1,0],[-1,0],[0,1],[0,-1]].map(([le,be])=>[R+le,L+be,le,be]).filter(([le,be])=>le>=0&&be>=0&&le<i&&be<s&&!p.has(le+","+be));if(!U.length){b.pop();continue}let[Z,G,q,Q]=U[Math.floor(r()*U.length)];q===1?v[R+","+L]=1:q===-1?v[Z+","+G]=1:Q===1?m[R+","+L]=1:m[Z+","+G]=1,p.add(Z+","+G),b.push([Z,G])}for(let R=0;R<s;R++)for(let L=0;L<i;L++)L<i-1&&r()<.35&&(v[L+","+R]=1),R<s-1&&r()<.35&&(m[L+","+R]=1);let A=a.wall,S=a.trim,E=(R,L,U)=>f(R,0,(L+U)/2,Bt,gn,U-L,A,3),T=(R,L,U)=>f((L+U)/2,0,R,U-L,gn,Bt,A,3);T(0,-Bt/2,i*ut+Bt/2),T(s*ut,-Bt/2,i*ut+Bt/2),E(0,-Bt/2,s*ut+Bt/2),E(i*ut,-Bt/2,s*ut+Bt/2);for(let R=0;R<s;R++)for(let L=0;L<i-1;L++){let U=(L+1)*ut,Z=R*ut-Bt/2,G=(R+1)*ut+Bt/2,q=(R+.5)*ut;if(!v[L+","+R]){E(U,Z,G);continue}let Q=r()<.3?5:2.8;E(U,Z,q-Q/2),E(U,q+Q/2,G),f(U,El,q,Bt,gn-El,Q,S,2,!0),x(L,R).doors.push({side:"E",x:U,z:q,w:Q}),x(L+1,R).doors.push({side:"W",x:U,z:q,w:Q})}for(let R=0;R<s-1;R++)for(let L=0;L<i;L++){let U=(R+1)*ut,Z=L*ut-Bt/2,G=(L+1)*ut+Bt/2,q=(L+.5)*ut;if(!m[L+","+R]){T(U,Z,G);continue}let Q=r()<.3?5:2.8;T(U,Z,q-Q/2),T(U,q+Q/2,G),f(q,El,U,Q,gn-El,Bt,S,2,!0),x(L,R).doors.push({side:"S",x:q,z:U,w:Q}),x(L,R+1).doors.push({side:"N",x:q,z:U,w:Q})}for(let R of u){f((R.x0+R.x1)/2,-.3,(R.z0+R.z1)/2,ut,.3,ut,a.floors[R.recipe.floor],3,!1),f((R.x0+R.x1)/2,gn,(R.z0+R.z1)/2,ut,.3,ut,a.ceil,3,!1);for(let L of R.doors){let U=L.w/2+.7;L.side==="E"||L.side==="W"?R.occ.push([L.side==="E"?L.x-2.6:L.x,L.side==="E"?L.x:L.x+2.6,L.z-U,L.z+U]):R.occ.push([L.x-U,L.x+U,L.side==="S"?L.z-2.6:L.z,L.side==="S"?L.z:L.z+2.6])}}function g(R){let L=U=>(R.add(U),h.push(U),U);return{add:L,box(U,Z,G,q,Q,le,be,J=2){let he=new ct(lf(U,Z,G,J),be);return he.position.set(q,Q+Z/2,le),L(he)},cyl(U,Z,G,q,Q,le,be,J=20){let he=new ct(new Xi(U,Z,G,J),be);return he.position.set(q,Q+G/2,le),L(he)},sph(U,Z,G,q,Q){let le=new ct(new Wn(U,20,14),Q);return le.position.set(Z,G,q),L(le)},cone(U,Z,G,q,Q,le,be=12){let J=new ct(new zr(U,Z,be),le);return J.position.set(G,q+Z/2,Q),L(J)},sub(U,Z,G,q=0,Q=0,le=0){let be=new Zt;return be.position.set(U,Z,G),be.rotation.set(q,le,Q),R.add(be),g(be)},plane(U,Z,G,q,Q,le,be=0,J=0){let he=new ct(new qi(U,Z),le);return he.position.set(G,q,Q),he.rotation.set(J,be,0),R.add(he),he}}}function M(R,L){return R[0]<L[1]&&R[1]>L[0]&&R[2]<L[3]&&R[3]>L[2]}function F(R,L,U){let Z=l[L];for(let G=0;G<50;G++){let q=0,Q,le;if(U==="wall"&&!Z.flat){let Fe=Math.floor(r()*4);q=[0,Math.PI,Math.PI/2,-Math.PI/2][Fe];let _t=.06;Fe<2?(Q=R.x0+1.2+Z.w/2+r()*(ut-2.4-Z.w),le=Fe===0?R.z0+Bt/2+Z.d/2+_t:R.z1-Bt/2-Z.d/2-_t):(le=R.z0+1.2+Z.w/2+r()*(ut-2.4-Z.w),Q=Fe===2?R.x0+Bt/2+Z.d/2+_t:R.x1-Bt/2-Z.d/2-_t)}else q=r()<.5?0:Math.PI/2,Q=R.x0+2+r()*(ut-4),le=R.z0+2+r()*(ut-4);let be=Math.abs(Math.sin(q))>.5,J=be?Z.d:Z.w,he=be?Z.w:Z.d,Se=Z.flat?0:.35,De=[Q-J/2-Se,Q+J/2+Se,le-he/2-Se,le+he/2+Se];if(!Z.flat&&R.occ.some(Fe=>M(De,Fe)))continue;Z.flat||R.occ.push(De);let pe=new Zt;if(pe.position.set(Q,0,le),pe.rotation.y=q,Z.build(g(pe),r),c.add(pe),!Z.flat){let Fe=Z.colliders||[{w:Z.w,h:Z.h,d:Z.d,x:0,y0:0,z:0}],_t=Math.sin(q),Oe=Math.cos(q);for(let Ze of Fe){let ft=Q+Ze.x*Oe+Ze.z*_t,Qe=le-Ze.x*_t+Ze.z*Oe,zt=be?Ze.d:Ze.w,Ut=be?Ze.w:Ze.d;d.push({minX:ft-zt/2,maxX:ft+zt/2,minY:Ze.y0,maxY:Ze.y0+Ze.h,minZ:Qe-Ut/2,maxZ:Qe+Ut/2})}}return!0}return!1}for(let R of u){let L=R.recipe;for(let[U,Z]of L.mid){let G=Math.max(1,Math.round(Z*$n(r,.7,1.2)));for(let q=0;q<G;q++)F(R,U,"mid")}for(let[U,Z]of L.wall){let G=Math.max(1,Math.round(Z*$n(r,.7,1.2)));for(let q=0;q<G;q++)F(R,U,"wall")}o.decor(r,R,(U,Z,G,q,Q)=>{for(let le=0;le<10;le++){let be=Math.floor(r()*4),J=2+r()*(ut-4);if(R.doors.some(pe=>be===0&&pe.side==="N"||be===1&&pe.side==="S"||be===2&&pe.side==="W"||be===3&&pe.side==="E")&&Math.abs(J-ut/2)<3.4)continue;let Se=new ct(new qi(Z,G),U),De=Bt/2+.02;be===0?Se.position.set(R.x0+J,q,R.z0+De):be===1?(Se.position.set(R.x0+J,q,R.z1-De),Se.rotation.y=Math.PI):be===2?(Se.position.set(R.x0+De,q,R.z0+J),Se.rotation.y=Math.PI/2):(Se.position.set(R.x1-De,q,R.z0+J),Se.rotation.y=-Math.PI/2),c.add(Se);return}})}let C=o.light;c.add(new Vr(C.sky,C.ground,C.hemi)),c.add(new qr(16777215,C.amb??.45));let O=new js(C.dir,C.dirI);O.position.set(10,30,8),c.add(O);let V=new js(C.dir,C.dirI*.5);V.position.set(-12,20,-14),c.add(V),c.updateMatrixWorld(!0);function K(R,L,U=.5,Z=1.3){for(let G of d)if(!(G.minY>=Z||G.maxY<=0)&&R+U>G.minX&&R-U<G.maxX&&L+U>G.minZ&&L-U<G.maxZ)return!1;return!0}let D=[];for(let R of u){let L=0;for(let U=0;U<40&&L<4;U++){let Z=R.x0+1.5+r()*(ut-3),G=R.z0+1.5+r()*(ut-3);K(Z,G)&&(D.push({x:Z,z:G,room:R.j*i+R.i}),L++)}}return{themeId:n,name:ty[n],group:c,solids:h,colliders:d,spawns:D,rooms:u,light:C,bounds:{minX:.4,maxX:i*ut-.4,minZ:.4,maxZ:s*ut-.4},freeAt:K}}var ao={it:{"menu.sub":"Dipingiti per sparire nella stanza. Poi trova gli altri.","menu.devices":"Per computer e tablet (in orizzontale). Non per smartphone.","menu.add":"Aggiungi giocatore","menu.count":"da 3 a 8 giocatori, sullo stesso schermo","menu.map":"Mappa","menu.mapRandom":"Casuale: 4 mappe diverse","menu.hidetime":"Tempo per nascondersi","menu.play":"Gioca","menu.rule1":"Ogni round uno \xE8 il cacciatore, gli altri si nascondono a turno.","menu.rule2":"Cammina, scegli un posto, poi dipingi il corpo con pennello e contagocce.","menu.rule3":"Il cacciatore ha tempo e colpi limitati.","menu.inspired":"Ispirato a <b>Meccha Chameleon</b>. Il codice, la grafica e i suoni di Camo Clash sono tutti nostri.","menu.home":"Torna in Home","menu.lang":"Lingua","menu.remove":"Rimuovi","player.default":"Giocatore {n}",sec:"s","intro.round":"Round {n} di {m}","intro.hunter":"Cacciatore:","intro.hiders":"Gli altri si nascondono uno alla volta, <b>{s}</b> secondi a testa.",next:"Avanti","ho.hideKicker":"Nascondiglio {k} di {n}","ho.hideText":"Passa il controllo a <b>{name}</b>.<br>Tutti gli altri, <b>{hunter}</b> compreso: voltatevi, non guardate lo schermo!","ho.hideInfo":"Hai <b>{s} secondi</b>: cammina, scegli un posto, premi <b>F</b>, scegli la posa e dipingiti per sparire nella stanza.","ho.hideInfoTouch":"Hai <b>{s} secondi</b>: cammina, scegli un posto, tocca <b>Dipingi</b>, scegli la posa e dipingiti per sparire nella stanza.","ho.hideBtn":"Sono {name}, via!","ho.huntKicker":"Fase di caccia","ho.huntText":"<b>{name}</b> \xE8 il cacciatore. Tutti gli altri sono nascosti nella stanza.","ho.huntInfo":"Hai <b>{time}</b> e <b>{tries} colpi</b> per trovare <b>{n}</b> nascosti. Muovi il mouse per girare la visuale, click per sparare.","ho.huntInfoTouch":"Hai <b>{time}</b> e <b>{tries} colpi</b> per trovare <b>{n}</b> nascosti. Joystick a sinistra per muoverti, trascina a destra per guardare, tasto Spara per sparare.","ho.huntBtn":"Caccia!","hud.hiding":"{name} si nasconde","hud.hunting":"{name} caccia","hud.found":"Trovati","hud.shots":"Colpi","banner.time":"Tempo scaduto!","banner.tries":"Colpi finiti!","banner.all":"Trovati tutti!","toast.found":"Trovato: {name}!","toast.copied":"Colore copiato {hex}","toast.nolock":"Mouse non bloccabile: trascina col tasto sinistro per girare (o usa le frecce)",lockhint:"Clicca per riprendere il controllo","rv.was":"Era nascosto qui","rv.count":"{i} di {n} non trovati","rv.scores":"Vai ai punteggi","re.title":"Round {n} finito","re.player":"Giocatore","re.role":"Ruolo","re.result":"Risultato","re.round":"Round","re.total":"Totale","re.hider":"Nascosto","re.hunter":"Cacciatore","re.foundAt":"trovato dopo {s} s","re.never":"mai trovato","re.huntRes":"{f} su {n} trovati","re.end":"Termina partita","re.next":"Round successivo","re.final":"Classifica finale","fin.winner":"Vincitore","fin.again":"Nuova partita","tool.brush":"Pennello","tool.drop":"Contagocce","tool.bucket":"Riempi","tool.size":"Dimensione","tool.auto":"Colore automatico","tool.zoom":"Zoom","tool.undo":"Annulla","tool.reset":"Azzera","tool.walk":"Cammina","tool.done":"Fatto","tool.swatch":"Colore attuale","pose.label":"Posa","pose.stand":"Dritto","pose.tee":"Braccia aperte","pose.up":"Braccia su","pose.star":"Stella","pose.wave":"Saluto","pose.bow":"Inchino","pose.ball":"Pallina","pose.sit":"Seduto","pose.lie":"Disteso","pose.prone":"A pancia","pose.rotate":"Ruota","hint.walk":"<b>Mouse</b> o <b>frecce</b> girano la visuale &nbsp; <b>WASD</b> muovi &nbsp; <b>Spazio</b> salta; contro un muro ti attacchi e sali, <b>S</b> scendi, <b>C</b> ti stacchi &nbsp; <b>Maiusc</b> corri &nbsp; <b>F</b> dipingiti &nbsp; <b>Invio</b> fatto","hint.paint":"<b>Trascina sul corpo</b> dipingi &nbsp; <b>Trascina fuori</b> giri la vista &nbsp; <b>Rotella</b> zoom &nbsp; <b>Alt</b> o <b>tasto destro</b> contagocce &nbsp; <b>B</b> pennello &nbsp; <b>Q/E</b> ruota &nbsp; <b>R</b> posa &nbsp; <b>F</b> o <b>Esc</b> torna a camminare","hint.hunt":"<b>Mouse</b> o <b>frecce</b> girano la visuale &nbsp; <b>WASD</b> muovi &nbsp; <b>Spazio</b> salta; contro un muro ti attacchi e sali &nbsp; <b>C</b> ti sdrai per guardare sotto (e ti stacchi) &nbsp; <b>Maiusc</b> corri &nbsp; <b>Click</b> spara","hint.walkTouch":"<b>Joystick</b> a sinistra per muoverti &nbsp; <b>Trascina a destra</b> per guardare &nbsp; <b>Salta</b> contro un muro per attaccarti e salire, joystick in basso per scendere","hint.paintTouch":"<b>Trascina sul corpo</b> per dipingere &nbsp; <b>Trascina fuori</b> per girare la vista &nbsp; <b>Cammina</b> per muoverti ancora","hint.huntTouch":"<b>Joystick</b> a sinistra per muoverti &nbsp; <b>Trascina a destra</b> per guardare &nbsp; <b>Spara</b> per sparare &nbsp; <b>Sdraiati</b> per guardare sotto","touch.shoot":"Spara","touch.jump":"Salta","touch.prone":"Sdraiati","pause.title":"Pausa","pause.resume":"Riprendi","pause.round":"Ricomincia il match","pause.all":"Ricomincia tutto","pause.menu":"Menu principale","pause.sure":"Sicuro? Tocca di nuovo","pause.tip":"Il tempo \xE8 fermo. Esc o P per riprendere. \xABRicomincia il match\xBB rif\xE0 solo questo turno, \xABRicomincia tutto\xBB azzera i punti e riparte dal primo turno.","touch.paint":"Dipingi","touch.done":"Fatto","audio.on":"Audio attivo","audio.off":"Audio spento","audio.tap":"Tocca per audio","phone.title":"Camo Clash non \xE8 per smartphone","phone.text":"Serve uno schermo grande: giocalo da computer, oppure da tablet tenuto in orizzontale.","rotate.title":"Ruota il tablet in orizzontale","rotate.text":"Camo Clash si gioca con lo schermo in orizzontale.","theme.library":"Biblioteca Incantata","theme.arcade":"Sala Giochi Neon","theme.candy":"Fabbrica di Caramelle","theme.temple":"Tempio Perduto","theme.gothic":"Villa Gotica","theme.xmas":"Villaggio di Natale","theme.easter":"Prato di Pasqua","theme.museum":"Museo dei Capolavori","theme.jungle":"Giungla Misteriosa","theme.freeze":"Fermo Immagine","theme.zen":"Giardino Giapponese"},en:{"menu.sub":"Paint yourself to vanish into the room. Then find the others.","menu.devices":"For computer and tablet (landscape). Not for smartphones.","menu.add":"Add player","menu.count":"3 to 8 players, on the same screen","menu.map":"Map","menu.mapRandom":"Random: 4 different maps","menu.hidetime":"Time to hide","menu.play":"Play","menu.rule1":"Each round one player is the hunter, the others hide one at a time.","menu.rule2":"Walk, pick a spot, then paint your body with the brush and the dropper.","menu.rule3":"The hunter has limited time and shots.","menu.inspired":"Inspired by <b>Meccha Chameleon</b>. All of Camo Clash's code, graphics and sounds are our own.","menu.home":"Back to Home","menu.lang":"Language","menu.remove":"Remove","player.default":"Player {n}",sec:"s","intro.round":"Round {n} of {m}","intro.hunter":"Hunter:","intro.hiders":"The others hide one at a time, <b>{s}</b> seconds each.",next:"Next","ho.hideKicker":"Hiding spot {k} of {n}","ho.hideText":"Hand the controls to <b>{name}</b>.<br>Everyone else, <b>{hunter}</b> included: turn around and don't look at the screen!","ho.hideInfo":"You have <b>{s} seconds</b>: walk, pick a spot, press <b>F</b>, choose a pose and paint yourself to vanish into the room.","ho.hideInfoTouch":"You have <b>{s} seconds</b>: walk, pick a spot, tap <b>Paint</b>, choose a pose and paint yourself to vanish into the room.","ho.hideBtn":"I'm {name}, go!","ho.huntKicker":"Hunting time","ho.huntText":"<b>{name}</b> is the hunter. Everyone else is hidden in the room.","ho.huntInfo":"You have <b>{time}</b> and <b>{tries} shots</b> to find <b>{n}</b> hidden players. Move the mouse to look around, click to shoot.","ho.huntInfoTouch":"You have <b>{time}</b> and <b>{tries} shots</b> to find <b>{n}</b> hidden players. Joystick on the left to move, drag on the right to look, Shoot button to fire.","ho.huntBtn":"Hunt!","hud.hiding":"{name} is hiding","hud.hunting":"{name} is hunting","hud.found":"Found","hud.shots":"Shots","banner.time":"Time's up!","banner.tries":"Out of shots!","banner.all":"All found!","toast.found":"Found: {name}!","toast.copied":"Colour copied {hex}","toast.nolock":"Mouse can't be locked: drag with the left button to look around (or use the arrow keys)",lockhint:"Click to take control again","rv.was":"Was hiding here","rv.count":"{i} of {n} not found","rv.scores":"See the scores","re.title":"Round {n} over","re.player":"Player","re.role":"Role","re.result":"Result","re.round":"Round","re.total":"Total","re.hider":"Hider","re.hunter":"Hunter","re.foundAt":"found after {s} s","re.never":"never found","re.huntRes":"{f} of {n} found","re.end":"End game","re.next":"Next round","re.final":"Final ranking","fin.winner":"Winner","fin.again":"New game","tool.brush":"Brush","tool.drop":"Dropper","tool.bucket":"Fill","tool.size":"Size","tool.auto":"Auto colour","tool.zoom":"Zoom","tool.undo":"Undo","tool.reset":"Clear","tool.walk":"Walk","tool.done":"Done","tool.swatch":"Current colour","pose.label":"Pose","pose.stand":"Standing","pose.tee":"Arms out","pose.up":"Arms up","pose.star":"Star","pose.wave":"Wave","pose.bow":"Bow","pose.ball":"Ball","pose.sit":"Sitting","pose.lie":"Lying","pose.prone":"Face down","pose.rotate":"Turn","hint.walk":"<b>Mouse</b> or <b>arrows</b> look around &nbsp; <b>WASD</b> move &nbsp; <b>Space</b> jump; against a wall you cling and climb, <b>S</b> down, <b>C</b> let go &nbsp; <b>Shift</b> run &nbsp; <b>F</b> paint yourself &nbsp; <b>Enter</b> done","hint.paint":"<b>Drag on the body</b> to paint &nbsp; <b>Drag outside</b> to turn the view &nbsp; <b>Wheel</b> zoom &nbsp; <b>Alt</b> or <b>right click</b> dropper &nbsp; <b>B</b> brush &nbsp; <b>Q/E</b> turn &nbsp; <b>R</b> pose &nbsp; <b>F</b> or <b>Esc</b> back to walking","hint.hunt":"<b>Mouse</b> or <b>arrows</b> look around &nbsp; <b>WASD</b> move &nbsp; <b>Space</b> jump; against a wall you cling and climb &nbsp; <b>C</b> lie down to look underneath (or let go) &nbsp; <b>Shift</b> run &nbsp; <b>Click</b> shoot","hint.walkTouch":"<b>Joystick</b> on the left to move &nbsp; <b>Drag on the right</b> to look &nbsp; <b>Jump</b> against a wall to cling and climb, joystick down to descend","hint.paintTouch":"<b>Drag on the body</b> to paint &nbsp; <b>Drag outside</b> to turn the view &nbsp; <b>Walk</b> to move again","hint.huntTouch":"<b>Joystick</b> on the left to move &nbsp; <b>Drag on the right</b> to look &nbsp; <b>Shoot</b> to fire &nbsp; <b>Lie down</b> to look underneath","touch.shoot":"Shoot","touch.jump":"Jump","touch.prone":"Lie down","pause.title":"Paused","pause.resume":"Resume","pause.round":"Restart this match","pause.all":"Restart everything","pause.menu":"Main menu","pause.sure":"Sure? Tap again","pause.tip":"The clock is stopped. Esc or P to resume. \u201CRestart this match\u201D redoes only this turn, \u201CRestart everything\u201D clears the scores and starts from the first turn.","touch.paint":"Paint","touch.done":"Done","audio.on":"Audio on","audio.off":"Audio off","audio.tap":"Tap for sound","phone.title":"Camo Clash is not for smartphones","phone.text":"It needs a big screen: play it on a computer, or on a tablet held in landscape.","rotate.title":"Turn your tablet to landscape","rotate.text":"Camo Clash is played with the screen in landscape.","theme.library":"Enchanted Library","theme.arcade":"Neon Arcade","theme.candy":"Candy Factory","theme.temple":"Lost Temple","theme.gothic":"Gothic Manor","theme.xmas":"Christmas Village","theme.easter":"Easter Meadow","theme.museum":"Masterpiece Museum","theme.jungle":"Mystery Jungle","theme.freeze":"Freeze Frame","theme.zen":"Japanese Garden"},fr:{"menu.sub":"Peins-toi pour dispara\xEEtre dans la pi\xE8ce. Puis trouve les autres.","menu.devices":"Pour ordinateur et tablette (en paysage). Pas pour smartphone.","menu.add":"Ajouter un joueur","menu.count":"de 3 \xE0 8 joueurs, sur le m\xEAme \xE9cran","menu.map":"Carte","menu.mapRandom":"Al\xE9atoire : 4 cartes diff\xE9rentes","menu.hidetime":"Temps pour se cacher","menu.play":"Jouer","menu.rule1":"\xC0 chaque manche, un joueur est le chasseur, les autres se cachent \xE0 tour de r\xF4le.","menu.rule2":"Marche, choisis un endroit, puis peins ton corps avec le pinceau et la pipette.","menu.rule3":"Le chasseur a un temps et un nombre de tirs limit\xE9s.","menu.inspired":"Inspir\xE9 de <b>Meccha Chameleon</b>. Le code, les graphismes et les sons de Camo Clash sont enti\xE8rement les n\xF4tres.","menu.home":"Retour \xE0 l'accueil","menu.lang":"Langue","menu.remove":"Retirer","player.default":"Joueur {n}",sec:"s","intro.round":"Manche {n} sur {m}","intro.hunter":"Chasseur :","intro.hiders":"Les autres se cachent un par un, <b>{s}</b> secondes chacun.",next:"Suivant","ho.hideKicker":"Cachette {k} sur {n}","ho.hideText":"Passe les commandes \xE0 <b>{name}</b>.<br>Tous les autres, <b>{hunter}</b> compris : tournez-vous, ne regardez pas l'\xE9cran !","ho.hideInfo":"Tu as <b>{s} secondes</b> : marche, choisis un endroit, appuie sur <b>F</b>, choisis la pose et peins-toi pour dispara\xEEtre dans la pi\xE8ce.","ho.hideInfoTouch":"Tu as <b>{s} secondes</b> : marche, choisis un endroit, touche <b>Peindre</b>, choisis la pose et peins-toi pour dispara\xEEtre dans la pi\xE8ce.","ho.hideBtn":"Je suis {name}, go !","ho.huntKicker":"Phase de chasse","ho.huntText":"<b>{name}</b> est le chasseur. Tous les autres sont cach\xE9s dans la pi\xE8ce.","ho.huntInfo":"Tu as <b>{time}</b> et <b>{tries} tirs</b> pour trouver <b>{n}</b> joueurs cach\xE9s. Bouge la souris pour regarder autour de toi, clique pour tirer.","ho.huntInfoTouch":"Tu as <b>{time}</b> et <b>{tries} tirs</b> pour trouver <b>{n}</b> joueurs cach\xE9s. Joystick \xE0 gauche pour avancer, glisse \xE0 droite pour regarder, bouton Tirer pour tirer.","ho.huntBtn":"\xC0 la chasse !","hud.hiding":"{name} se cache","hud.hunting":"{name} chasse","hud.found":"Trouv\xE9s","hud.shots":"Tirs","banner.time":"Temps \xE9coul\xE9 !","banner.tries":"Plus de tirs !","banner.all":"Tous trouv\xE9s !","toast.found":"Trouv\xE9 : {name} !","toast.copied":"Couleur copi\xE9e {hex}","toast.nolock":"Souris non verrouillable : glisse avec le bouton gauche pour regarder (ou utilise les fl\xE8ches)",lockhint:"Clique pour reprendre le contr\xF4le","rv.was":"\xC9tait cach\xE9 ici","rv.count":"{i} sur {n} non trouv\xE9s","rv.scores":"Voir les scores","re.title":"Manche {n} termin\xE9e","re.player":"Joueur","re.role":"R\xF4le","re.result":"R\xE9sultat","re.round":"Manche","re.total":"Total","re.hider":"Cach\xE9","re.hunter":"Chasseur","re.foundAt":"trouv\xE9 apr\xE8s {s} s","re.never":"jamais trouv\xE9","re.huntRes":"{f} sur {n} trouv\xE9s","re.end":"Terminer la partie","re.next":"Manche suivante","re.final":"Classement final","fin.winner":"Vainqueur","fin.again":"Nouvelle partie","tool.brush":"Pinceau","tool.drop":"Pipette","tool.bucket":"Remplir","tool.size":"Taille","tool.auto":"Couleur auto","tool.zoom":"Zoom","tool.undo":"Annuler","tool.reset":"Effacer","tool.walk":"Marcher","tool.done":"Termin\xE9","tool.swatch":"Couleur actuelle","pose.label":"Pose","pose.stand":"Debout","pose.tee":"Bras \xE9cart\xE9s","pose.up":"Bras en l'air","pose.star":"\xC9toile","pose.wave":"Salut","pose.bow":"R\xE9v\xE9rence","pose.ball":"En boule","pose.sit":"Assis","pose.lie":"Allong\xE9","pose.prone":"Sur le ventre","pose.rotate":"Tourner","hint.walk":"<b>Souris</b> ou <b>fl\xE8ches</b> pour regarder &nbsp; <b>WASD</b> avancer &nbsp; <b>Espace</b> sauter; contre un mur tu t\u2019accroches et grimpes, <b>S</b> descendre, <b>C</b> l\xE2cher &nbsp; <b>Maj</b> courir &nbsp; <b>F</b> te peindre &nbsp; <b>Entr\xE9e</b> termin\xE9","hint.paint":"<b>Glisse sur le corps</b> pour peindre &nbsp; <b>Glisse \xE0 c\xF4t\xE9</b> pour tourner la vue &nbsp; <b>Molette</b> zoom &nbsp; <b>Alt</b> ou <b>clic droit</b> pipette &nbsp; <b>B</b> pinceau &nbsp; <b>Q/E</b> tourner &nbsp; <b>R</b> pose &nbsp; <b>F</b> ou <b>\xC9chap</b> reprendre la marche","hint.hunt":"<b>Souris</b> ou <b>fl\xE8ches</b> pour regarder &nbsp; <b>WASD</b> avancer &nbsp; <b>Espace</b> sauter; contre un mur tu t\u2019accroches et grimpes &nbsp; <b>C</b> t\u2019allonger pour regarder dessous (ou l\xE2cher) &nbsp; <b>Maj</b> courir &nbsp; <b>Clic</b> tirer","hint.walkTouch":"<b>Joystick</b> \xE0 gauche pour avancer &nbsp; <b>Glisse \xE0 droite</b> pour regarder &nbsp; <b>Saut</b> contre un mur pour t\u2019accrocher et grimper, joystick vers le bas pour descendre","hint.paintTouch":"<b>Glisse sur le corps</b> pour peindre &nbsp; <b>Glisse \xE0 c\xF4t\xE9</b> pour tourner la vue &nbsp; <b>Marcher</b> pour bouger encore","hint.huntTouch":"<b>Joystick</b> \xE0 gauche pour avancer &nbsp; <b>Glisse \xE0 droite</b> pour regarder &nbsp; <b>Tirer</b> pour tirer &nbsp; <b>Allonge-toi</b> pour regarder dessous","touch.shoot":"Tirer","touch.jump":"Saut","touch.prone":"Allonge-toi","pause.title":"Pause","pause.resume":"Reprendre","pause.round":"Recommencer ce match","pause.all":"Tout recommencer","pause.menu":"Menu principal","pause.sure":"S\xFBr ? Touche encore","pause.tip":"Le temps est arr\xEAt\xE9. \xC9chap ou P pour reprendre. \xAB Recommencer ce match \xBB refait seulement ce tour, \xAB Tout recommencer \xBB remet les scores \xE0 z\xE9ro et repart du premier tour.","touch.paint":"Peindre","touch.done":"Termin\xE9","audio.on":"Son activ\xE9","audio.off":"Son coup\xE9","audio.tap":"Touche pour le son","phone.title":"Camo Clash n'est pas pour smartphone","phone.text":"Il faut un grand \xE9cran : joue sur ordinateur, ou sur tablette tenue en paysage.","rotate.title":"Mets la tablette en paysage","rotate.text":"Camo Clash se joue avec l'\xE9cran en paysage.","theme.library":"Biblioth\xE8que Enchant\xE9e","theme.arcade":"Salle d'Arcade N\xE9on","theme.candy":"Usine de Bonbons","theme.temple":"Temple Perdu","theme.gothic":"Manoir Gothique","theme.xmas":"Village de No\xEBl","theme.easter":"Prairie de P\xE2ques","theme.museum":"Mus\xE9e des Chefs-d\u2019\u0153uvre","theme.jungle":"Jungle Myst\xE9rieuse","theme.freeze":"Arr\xEAt sur Image","theme.zen":"Jardin Japonais"}},hf="ffr-language",ms="it";try{let n=localStorage.getItem(hf);n&&ao[n]&&(ms=n)}catch{}function uf(n){if(ao[n]){ms=n;try{localStorage.setItem(hf,n)}catch{}document.documentElement.lang=n}}function We(n,e){let t=ao[ms]&&ao[ms][n]||ao.it[n]||n;if(e)for(let i in e)t=t.split("{"+i+"}").join(e[i]);return t}function Rl(){document.documentElement.lang=ms,document.querySelectorAll("[data-i18n]").forEach(n=>{n.textContent=We(n.dataset.i18n)}),document.querySelectorAll("[data-i18n-html]").forEach(n=>{n.innerHTML=We(n.dataset.i18nHtml)}),document.querySelectorAll("[data-i18n-title]").forEach(n=>{n.title=We(n.dataset.i18nTitle)})}var Mn=1024,gs=256,lo=2,Kn=252,co=.9,Di=Math.PI,ly=[["head","sph",[.075],2*Di*.075,Di*.075],["torso","cap",[.06,.22],2*Di*.06,.34],["aL","cap",[.03,.24],2*Di*.03,.3],["aR","cap",[.03,.24],2*Di*.03,.3],["lL","cap",[.042,.34],2*Di*.042,.424],["lR","cap",[.042,.34],2*Di*.042,.424]],cy={head:["sph",[.14]],torso:["cap",[.15,.2]],aL:["cap",[.09,.2]],aR:["cap",[.09,.2]],lL:["cap",[.1,.3]],lR:["cap",[.1,.3]]},df={stand:{n:"Dritto",shR:[0,.12],shL:[0,-.12],hpR:[0,.04],hpL:[0,-.04],pitch:0},tee:{n:"Braccia aperte",shR:[0,1.5],shL:[0,-1.5],hpR:[0,.1],hpL:[0,-.1],pitch:0},up:{n:"Braccia su",shR:[0,2.9],shL:[0,-2.9],hpR:[0,.03],hpL:[0,-.03],pitch:0},star:{n:"Stella",shR:[0,2.3],shL:[0,-2.3],hpR:[0,.55],hpL:[0,-.55],pitch:0},wave:{n:"Saluto",shR:[0,2.9],shL:[0,-.12],hpR:[0,.04],hpL:[0,-.04],pitch:0},bow:{n:"Inchino",shR:[1.2,.1],shL:[1.2,-.1],hpR:[1.25,.04],hpL:[1.25,-.04],pitch:-1.25},ball:{n:"Pallina",shR:[1.8,.1],shL:[1.8,-.1],hpR:[2.3,.08],hpL:[2.3,-.08],pitch:-1},sit:{n:"Seduto",shR:[.4,.2],shL:[.4,-.2],hpR:[1.55,.1],hpL:[1.55,-.1],pitch:0},lie:{n:"Disteso",shR:[0,.15],shL:[0,-.15],hpR:[0,.04],hpL:[0,-.04],pitch:Di/2},prone:{n:"A pancia",shR:[0,.15],shL:[0,-.15],hpR:[0,.04],hpL:[0,-.04],pitch:-Di/2}},ho=Object.keys(df);function hy(n,e){return n==="sph"?new Wn(e[0],18,14):new $s(e[0],e[1],5,14)}function uy(n,e,t){let i=n.attributes.uv;for(let s=0;s<i.count;s++){let r=i.getX(s),o=i.getY(s);i.setXY(s,(e*gs+lo+r*Kn)/Mn,1-(t*gs+lo+(1-o)*Kn)/Mn)}}var dy=new Ot({visible:!1}),vh=new H;function bh(n="#f4f4f4"){let e=document.createElement("canvas");e.width=e.height=Mn;let t=e.getContext("2d");t.fillStyle=n,t.fillRect(0,0,Mn,Mn);let i=new Ai(e);i.generateMipmaps=!1,i.minFilter=an,i.anisotropy=1;let s=new Ot({map:i}),r=new Zt,o=new Zt;o.scale.setScalar(co),r.add(o);let a=new Zt;a.position.set(0,.5,0),o.add(a);let l={},c=[],h=[];ly.forEach(([A,S,E,T,g],M)=>{let F=hy(S,E);uy(F,M%4,Math.floor(M/4));let C=new ct(F,s);C.userData={part:A,C:T,L:g};let O=cy[A],V=new ct(O[0]==="sph"?new Wn(O[1][0],8,6):new $s(O[1][0],O[1][1],3,8),dy);V.userData={proxyOf:A},C.add(V),l[A]=C,c.push(C),h.push(V)});let d=(A,S,E,T)=>{let g=new Zt;return g.position.set(S,E,T),A.add(g),g},u=(A,S,E,T,g)=>{l[S].position.set(E,T,g),A.add(l[S])};u(a,"torso",0,.17,0);let f=d(a,0,.33,0);u(f,"head",0,.07,0);let x=d(a,-.085,.29,0),v=d(a,.085,.29,0);u(x,"aL",0,-.15,0),u(v,"aR",0,-.15,0);let m=d(a,-.045,0,0),p=d(a,.045,0,0);u(m,"lL",0,-.212,0),u(p,"lR",0,-.212,0);let b={root:r,rig:o,body:a,joints:{shL:x,shR:v,hpL:m,hpR:p,neck:f},parts:l,meshes:c,proxies:h,canvas:e,ctx:t,tex:i,mat:s,halo:[],label:null,pose:"stand",yaw:void 0,baseY:0,animating:!1,eyes:[]};return ui(b,"stand"),i.needsUpdate=!0,b}function Mh(n){n.tex.needsUpdate=!0}function ui(n,e){let t=df[e];if(!t)return;n.pose=e,n.animating=!1;let i=n.joints;i.shR.rotation.set(t.shR[0],0,t.shR[1]),i.shL.rotation.set(t.shL[0],0,t.shL[1]),i.hpR.rotation.set(t.hpR[0],0,t.hpR[1]),i.hpL.rotation.set(t.hpL[0],0,t.hpL[1]),i.neck.rotation.set(0,0,0),n.body.rotation.set(t.pitch,0,0),n.gun&&(n.gun.visible=!1),n.rig.position.y=0,n.root.updateMatrixWorld(!0);let s=new xt().copy(n.root.matrixWorld).invert(),r=1/0;for(let o of n.meshes){let a=o.geometry.attributes.position,l=new xt().multiplyMatrices(s,o.matrixWorld);for(let c=0;c<a.count;c+=2)vh.fromBufferAttribute(a,c).applyMatrix4(l),vh.y<r&&(r=vh.y)}n.rig.position.y=-r,n.baseY=-r,n.root.updateMatrixWorld(!0)}function lr(n,e,t,i,s=0){let r=n.joints;i==="hunter"&&Pl(n,s),n.animating=!0;let o=e*(7+t*5),a=Math.sin(o),l=Math.cos(o);if(i==="climb"){let h=e*9;r.shR.rotation.set(2.9+Math.sin(h)*.35,0,.35),r.shL.rotation.set(2.9-Math.sin(h)*.35,0,-.35),r.hpR.rotation.set(Math.sin(h+1.6)*.8,0,.2),r.hpL.rotation.set(-Math.sin(h+1.6)*.8,0,-.2),n.body.rotation.set(.15,0,Math.sin(h)*.12),r.neck.rotation.set(.3,0,0),n.rig.position.y=n.baseY;return}let c=Math.min(1,t*1.4);r.hpR.rotation.set(a*1.25*c,0,.12+(.28+.25*Math.max(0,l))*c),r.hpL.rotation.set(-a*1.25*c,0,-.12-(.28+.25*Math.max(0,-l))*c),i==="hider"&&(r.shR.rotation.set(Math.sin(o*.9+2)*2.6*c,0,.5+.9*c+Math.sin(o*.5)*.5*c),r.shL.rotation.set(Math.sin(o*1.1)*2.6*c,0,-.5-.9*c-Math.cos(o*.5)*.5*c)),n.body.rotation.set(-.4*c,Math.sin(o*.5)*.35*c,a*.28*c),r.neck.rotation.set(Math.sin(o*2)*.2*c,0,Math.sin(o*.5+1)*.5*c),n.rig.position.y=n.baseY+(Math.abs(a)*.13+.04*Math.sin(o*2))*c}function fy(n){let e=new Zt;e.position.set(0,.29,0),n.body.add(e);let t=new Ot({color:2303534}),i=new Ot({color:4870238}),s=new Ot({color:9067051}),r=new Ot({color:16756782}),o=(l,c,h,d,u,f,x)=>{let v=new ct(new ri(l,c,h),d);return v.position.set(u,f,x),e.add(v),v};o(.034,.045,.46,t,0,-.09,-.3),o(.05,.06,.18,i,0,-.09,-.12),o(.04,.085,.14,s,0,-.105,.03),o(.03,.09,.04,t,0,-.16,-.14),o(.014,.03,.014,r,0,-.055,-.5);let a=new Jt;return a.position.set(0,-.09,-.54),e.add(a),n.gun=e,n.muzzle=a,e.visible=!0,n}function Pl(n,e){let t=n.joints;t.shR.rotation.set(1.45+e*.9,0,-.28),t.shL.rotation.set(1.45+e*.9,0,.28),n.gun&&(n.gun.visible=!0,n.gun.rotation.set(e*.9,0,0))}function ff(n){let e=bh(n),t=e.ctx;t.fillStyle="rgba(0,0,0,0.28)";for(let i=0;i<16;i++)t.fillRect(0,i*64,Mn,10);return e.tex.needsUpdate=!0,fy(e),Pl(e,0),e}function Sh(n,e){if(n.halo.length){n.halo.forEach(i=>{i.visible=!0,i.material.color.setHex(e)});return}let t=new Ot({color:e,side:ln,fog:!1});for(let i of n.meshes){let s=new ct(i.geometry,t);s.scale.setScalar(1.45),i.add(s),n.halo.push(s)}n.haloMat=t,n.halo.forEach(i=>{i.material=t})}function pf(n){n.halo.forEach(e=>{e.visible=!1})}tt.enabled=!1;var j=n=>document.querySelector(n),Ft=(n,e,t)=>Math.max(e,Math.min(t,n)),Df=(n,e)=>n+Math.random()*(e-n),Ch=n=>{for(let e=n.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[n[e],n[t]]=[n[t],n[e]]}return n},Wt=j("#c"),fi=new vl({canvas:Wt,antialias:!0});fi.outputColorSpace=cs;fi.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));var Xt=new Ir,St=new yn(78,1,.05,160);St.rotation.order="YXZ";function Lf(){fi.setSize(window.innerWidth,window.innerHeight,!1),St.aspect=window.innerWidth/window.innerHeight,St.updateProjectionMatrix()}window.addEventListener("resize",Lf);Lf();var Ye=null,mi=null,fo=null,hr=null,Ul=null,_s=!1;function vo(){if(!Ye)try{Ye=new(window.AudioContext||window.webkitAudioContext);let n=Ye.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=6,n.connect(Ye.destination),mi=Ye.createGain(),mi.gain.value=_s?0:1,mi.connect(n),fo=Ye.createGain(),fo.gain.value=1.7,fo.connect(mi),hr=Ye.createGain(),hr.gain.value=1.5,hr.connect(mi),Ye.onstatechange=kl,Ul=Ye.createBuffer(1,Ye.sampleRate,Ye.sampleRate);let e=Ul.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}catch{return Ye=null,null}return Ye.state!=="running"&&Ye.resume(),Ye}function Rh(n,e,t,i,s=0,r=null,o=0){let a=vo();if(!a)return;let l=a.currentTime+s+.01,c=a.createOscillator(),h=a.createGain();c.type=t,c.frequency.setValueAtTime(n,l),o&&c.frequency.exponentialRampToValueAtTime(o,l+e),h.gain.setValueAtTime(i,l),h.gain.exponentialRampToValueAtTime(1e-4,l+e),c.connect(h),h.connect(r||fo),c.start(l),c.stop(l+e+.03)}function py(n,e,t,i,s=0,r=null){let o=vo();if(!o)return;let a=o.currentTime+s+.01,l=o.createBufferSource();l.buffer=Ul,l.loop=!0;let c=o.createBiquadFilter();c.type=t,c.frequency.value=i;let h=o.createGain();h.gain.setValueAtTime(e,a),h.gain.exponentialRampToValueAtTime(1e-4,a+n),l.connect(c),c.connect(h),h.connect(r||fo),l.start(a),l.stop(a+n+.03)}function di(n,e=.12,t="sine",i=.1,s=0){Rh(n,e,t,i*2.6,s)}var Nt={hit(){[523,659,784,1047].forEach((n,e)=>di(n,.16,"triangle",.14,e*.07))},miss(){di(150,.25,"sawtooth",.1)},tick(){di(880,.07,"square",.06)},end(){[392,330,262].forEach((n,e)=>di(n,.25,"triangle",.14,e*.14))},ok(){di(660,.1,"triangle",.1),di(990,.12,"triangle",.1,.08)},click(){di(440,.06,"square",.05)},paint(){di(300+Math.random()*40,.04,"sine",.03)},pick(){di(1200,.09,"sine",.09)},shot(){py(.22,.9,"lowpass",1800),Rh(220,.18,"sawtooth",.45,0,null,55)},jump(){Rh(300,.14,"sine",.18,0,null,620)}},jt={on:!1,step:0,next:0,tempo:116,timer:0},my=[[45,[0,3,7]],[41,[0,4,7]],[48,[0,4,7]],[43,[0,4,7]]],gy=[0,3,5,7,10],xy=n=>440*Math.pow(2,(n-69)/12);function _y(n,e){let t=Ye,i=n%16,s=Math.floor(n/16)%4,[r,o]=my[s],a=(h,d,u,f,x)=>{let v=t.createOscillator(),m=t.createGain();v.type=u,v.frequency.setValueAtTime(xy(h),e),m.gain.setValueAtTime(f,e),m.gain.exponentialRampToValueAtTime(1e-4,e+d),v.connect(m),m.connect(hr),v.start(e),v.stop(e+d+.02)};(i%4===0||i===10||i===14)&&a(r+(i===10?12:0),.22,"triangle",.34);let l=[0,1,2,1,2,1,0,1][i%8];if(a(r+24+o[l%3]+(i%8>4?12:0),.1,"square",.07),(i%4===2||s%2===1&&i%8===5)&&a(69+gy[(n*3+s*2)%5]+(n>>3)%2*12,.2,"triangle",.13),i%4===0){let h=t.createOscillator(),d=t.createGain();h.frequency.setValueAtTime(150,e),h.frequency.exponentialRampToValueAtTime(40,e+.14),d.gain.setValueAtTime(.7,e),d.gain.exponentialRampToValueAtTime(1e-4,e+.16),h.connect(d),d.connect(hr),h.start(e),h.stop(e+.2)}let c=(h,d,u)=>{let f=t.createBufferSource();f.buffer=Ul;let x=t.createBiquadFilter();x.type="highpass",x.frequency.value=u;let v=t.createGain();v.gain.setValueAtTime(d,e),v.gain.exponentialRampToValueAtTime(1e-4,e+h),f.connect(x),x.connect(v),v.connect(hr),f.start(e,Math.random()),f.stop(e+h+.02)};i%2===0&&c(.04,.16,7e3),(i===4||i===12)&&c(.14,.3,1800)}function yy(){if(!Ye||_s){Ye&&(jt.next=Math.max(jt.next,Ye.currentTime));return}for(;jt.next<Ye.currentTime+.3;)jt.next<Ye.currentTime&&(jt.next=Ye.currentTime+.02),_y(jt.step++,jt.next),jt.next+=60/jt.tempo/4}function vy(){jt.on||!vo()||(jt.on=!0,jt.next=Ye.currentTime+.1,jt.timer=setInterval(yy,90))}function kl(){let n=j("#mute");n&&(n.textContent=We(_s?"audio.off":Ye&&Ye.state==="running"?"audio.on":"audio.tap"))}function by(){if(Ye&&Ye.state==="running"&&jt.on&&Ye.kicked)return;try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}let n=vo();if(vy(),n&&!n.kicked)try{let e=n.createBufferSource();e.buffer=n.createBuffer(1,1,22050),e.connect(n.destination),e.start(0),n.kicked=!0}catch{}kl()}for(let n of["pointerdown","pointerup","touchend","click","keydown"])window.addEventListener(n,by,{capture:!0});document.addEventListener("visibilitychange",()=>{!document.hidden&&Ye&&Ye.state!=="running"&&!k.paused&&Ye.resume()});var Nf=["#ff4f7b","#35e0ff","#ffd23f","#7cff6b","#b78bff","#ff9a3c","#4fffd0","#ff6bd6"],k={phase:"menu",names:["","",""],hideTime:60,paused:!1,players:[],mapChoice:"",round:0,themeQueue:[],lastTheme:null,rd:null};try{let n=JSON.parse(localStorage.getItem("camoclash")||"null");n&&(Array.isArray(n.names)&&n.names.length>=3&&(k.names=n.names.slice(0,8)),n.hideTime&&(k.hideTime=n.hideTime))}catch{}var qt=null,cr={x:0,z:0,yaw:0};function My(n){if(!n)return;Xt.remove(n.group);let e=new Set;n.group.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(Array.isArray(t.material)?t.material:[t.material]).forEach(i=>e.add(i))}),e.forEach(t=>{t.map&&t.map.dispose(),t.dispose()}),cf()}function Lh(n){My(qt),qt=n,Xt.add(n.group),Xt.background=new $e(n.light.bg),Xt.fog=new Pr(n.light.fog,8,n.light.fogFar)}var kt=.09,Nh=1.2,Uh=.65,ur=1,Ph=1,Uf=5.9,Lt=.001,Ff=2;function Fh(n){ur=n?Ff:1,kt=n?.2:.09,Nh=n?1.8:1.2,Uh=n?.55:.65,Of=n?3.2:1.9,Ph=n?1.2:1,Uf=n?6.4:5.9}var I={pos:new H,vy:0,yaw:0,pitch:0,onGround:!1,crouch:!1,eye:1.05,mantle:null,vx:0,vz:0,climbing:!1,climbT:0,cling:null},yt={},xo=!1,jn=!1,dr=window.matchMedia&&window.matchMedia("(pointer:coarse)").matches,Sy=dr&&Math.min(window.screen.width,window.screen.height)<600;dr&&(jn=!0,document.body.classList.add("touch"));var Tt={id:null,ox:0,oy:0,x:0,y:0,mag:0};function Oh(){return I.crouch?Uh:Nh}function Bh(n,e,t,i){for(let s of qt.colliders)if(n+kt>s.minX+Lt&&n-kt<s.maxX-Lt&&t+kt>s.minZ+Lt&&t-kt<s.maxZ-Lt&&e+i>s.minY+Lt&&e<s.maxY-Lt)return s;return null}function mf(n,e){return Bh(n,0,e,Nh)}function wy(){return Bh(I.pos.x,I.pos.y,I.pos.z,Oh())}function Il(n,e){if(e===0)return;I.pos[n]+=e;let t=Oh();for(let i of qt.colliders)I.pos.x+kt>i.minX+Lt&&I.pos.x-kt<i.maxX-Lt&&I.pos.z+kt>i.minZ+Lt&&I.pos.z-kt<i.maxZ-Lt&&I.pos.y+t>i.minY+Lt&&I.pos.y<i.maxY-Lt&&(n==="x"?I.pos.x=e>0?i.minX-kt-Lt:i.maxX+kt+Lt:I.pos.z=e>0?i.minZ-kt-Lt:i.maxZ+kt+Lt)}var Of=1.9;function gf(n,e){let t=n!==void 0?n:-Math.sin(I.yaw),i=e!==void 0?e:-Math.cos(I.yaw);for(let s of[kt+.16,kt+.45]){let r=I.pos.x+t*s,o=I.pos.z+i*s;for(let a of qt.colliders)if(!(r<a.minX||r>a.maxX||o<a.minZ||o>a.maxZ)&&!(a.maxY<I.pos.y+.3*ur||a.minY>I.pos.y+.9*ur)){if(n===void 0){let l=I.pos.x<a.minX?a.minX-I.pos.x:I.pos.x>a.maxX?I.pos.x-a.maxX:0,c=I.pos.z<a.minZ?a.minZ-I.pos.z:I.pos.z>a.maxZ?I.pos.z-a.maxZ:0;if(l>0||c>0)return l>=c?{c:a,px:r,pz:o,fx:I.pos.x<a.minX?1:-1,fz:0}:{c:a,px:r,pz:o,fx:0,fz:I.pos.z<a.minZ?1:-1}}return{c:a,px:r,pz:o,fx:t,fz:i}}}return null}function xf(n){let{c:e,px:t,pz:i,fx:s,fz:r}=n,o=e.maxY-I.pos.y;if(o>Of)return!1;let a=t+s*.32,l=i+r*.32;return a=e.maxX-e.minX<.5?(e.minX+e.maxX)/2:Ft(a,e.minX+.22,e.maxX-.22),l=e.maxZ-e.minZ<.5?(e.minZ+e.maxZ)/2:Ft(l,e.minZ+.22,e.maxZ-.22),Bh(a,e.maxY+.01,l,Uh+.05)?!1:(I.mantle={t:0,dur:.38+o*.08,from:I.pos.clone(),to:new H(a,e.maxY,l)},I.vy=0,I.climbing=!1,!0)}function _f(n){if(yt.ArrowLeft&&(I.yaw+=1.9*n),yt.ArrowRight&&(I.yaw-=1.9*n),yt.ArrowUp&&(I.pitch=Ft(I.pitch+1.4*n,-1.2,1.2)),yt.ArrowDown&&(I.pitch=Ft(I.pitch-1.4*n,-1.2,1.2)),I.vx=0,I.vz=0,I.climbing=!1,I.mantle){let i=I.mantle;i.t+=n;let s=Math.min(1,i.t/i.dur),r=s*s*(3-2*s);I.pos.lerpVectors(i.from,i.to,r),I.pos.y+=Math.sin(s*Math.PI)*.25,s>=1&&(I.mantle=null,I.pos.copy(i.to),I.vy=0,I.onGround=!0)}else{let i=(yt.KeyW?1:0)-(yt.KeyS?1:0),s=(yt.KeyD?1:0)-(yt.KeyA?1:0),r=(I.crouch?1.9:yt.ShiftLeft||yt.ShiftRight?6.2:3.9)*Ph;Tt.mag>.12&&(i=Tt.y,s=Tt.x,r=(I.crouch?1.9:Tt.mag>.92?6.2:3.9*Ft(Tt.mag/.7,.35,1))*Ph);let o=0,a=0;if(i||s){let h=Math.hypot(i,s),d=Math.sin(I.yaw),u=Math.cos(I.yaw);o=(-d*i+u*s)/h*r,a=(-u*i-d*s)/h*r}let l=I.pos.x,c=I.pos.z;if(I.cling){let h=I.cling,d=gf(h.nx,h.nz),u=(yt.KeyW?1:0)-(yt.KeyS?1:0)+(yt.Space?1:0),f=(yt.KeyD?1:0)-(yt.KeyA?1:0);if(Tt.mag>.12&&(u=Tt.y*1.4,f=Tt.x),u=Ft(u,-1,1),!d)I.cling=null;else if(u>0&&xf(d))I.cling=null;else{let x=-h.nz,v=h.nx,m=Math.cos(I.yaw),p=Math.sin(I.yaw),b=f*Ft((m*x-p*v)*2,-1,1)*2.3;Il("x",x*b*n),Il("z",v*b*n),I.vy=u*2.8,I.climbing=!0,I.onGround=!1,h.moving=u!==0||Math.abs(b)>.05,I.vx=0,I.vz=0}}else if(Il("x",o*n),Il("z",a*n),I.vx=(I.pos.x-l)/n,I.vz=(I.pos.z-c)/n,yt.Space&&!I.crouch){let h=gf();h&&xf(h)||(h&&(!I.onGround||h.c.maxY-I.pos.y>1*ur)?(I.cling={nx:h.fx,nz:h.fz,moving:!0},I.vy=2.8,I.climbing=!0,I.onGround=!1):I.onGround&&(I.vy=Uf,I.onGround=!1,Nt.jump()))}if(!I.mantle){I.climbing||(I.vy-=16*n),I.pos.y+=I.vy*n,I.onGround=!1;let h=Oh();I.pos.y<=0&&(I.pos.y=0,I.vy=0,I.onGround=!0);for(let d of qt.colliders)I.pos.x+kt>d.minX+Lt&&I.pos.x-kt<d.maxX-Lt&&I.pos.z+kt>d.minZ+Lt&&I.pos.z-kt<d.maxZ-Lt&&I.pos.y+h>d.minY+Lt&&I.pos.y<d.maxY-Lt&&(I.vy<=0?(I.pos.y=d.maxY,I.vy=0,I.onGround=!0):(I.pos.y=d.minY-h,I.vy=0));I.onGround&&I.cling&&I.vy<=0&&!yt.Space&&(I.cling=null)}}let e=qt.bounds,t=.2+kt+Lt;I.pos.x=Ft(I.pos.x,t,e.maxX+.4-t),I.pos.z=Ft(I.pos.z,t,e.maxZ+.4-t),Ty()}var uo=new H,xs=new H;function Ty(){let n=Math.cos(I.yaw),e=Math.sin(I.yaw),t=Math.cos(I.pitch),i=Math.sin(I.pitch),s=-e*t,r=i,o=-n*t,a=k.phase==="hunt";if(a){St.position.set(I.pos.x,I.pos.y+(I.crouch?.45:1.6),I.pos.z),St.rotation.set(I.pitch,I.yaw,0);return}let l=a?I.crouch?2.3:3.1:2.5,c=a?.8:0;uo.set(I.pos.x,I.pos.y+(a?I.crouch?.55:1.75:.75),I.pos.z),xs.set(-s*l+n*c,-r*l+(a?.35:.2),-o*l-e*c);let h=xs.length();xs.multiplyScalar(1/h),Vt.set(uo,xs),Vt.far=h+.3;let d=Vt.intersectObjects(qt.solids,!1)[0];Vt.far=1/0;let u=d?Ft(d.distance-.25,.15,h):h;St.position.set(uo.x+xs.x*u,Math.max(.2,uo.y+xs.y*u),uo.z+xs.z*u),St.rotation.set(I.pitch,I.yaw,0)}function Ey(n,e){let t=(e-n)%(Math.PI*2);return t>Math.PI&&(t-=Math.PI*2),t<-Math.PI&&(t+=Math.PI*2),t}var Li=0;function yf(n){let e=k.rd,t,i;if(k.phase==="hunt")t=e.hunterAv,i="hunter";else if(k.phase==="hide"&&e.mode==="walk")t=e.cur.av,i="hider";else return;if(I.cling){t.yaw=Ol(),ys(t,Fl(),t.yaw),I.cling.moving&&(Li+=n),lr(t,Li,1,"climb");return}let s=Math.hypot(I.vx,I.vz),r=Ft(s/5.5,0,1);if(i==="hunter"&&I.crouch){t.hprone||(ui(t,"prone"),t.hprone=!0),t.yaw=I.yaw,ys(t,I.pos,t.yaw),s>.2&&(Li+=n);let o=t.joints,a=Math.sin(Li*7)*Ft(s/2,0,1);Pl(t,1.8+I.pitch*.5),t.body.rotation.set(-Math.PI/2,0,a*.1),o.hpR.rotation.set(a*.5,0,.12),o.hpL.rotation.set(-a*.5,0,-.12),t.rig.position.y=t.baseY;return}i==="hunter"&&t.hprone&&(t.hprone=!1,ui(t,"stand")),i==="hunter"?t.yaw=I.yaw:(t.yaw===void 0&&(t.yaw=I.yaw),s>.3&&(t.yaw+=Ey(t.yaw,Math.atan2(-I.vx,-I.vz))*Math.min(1,n*12))),ys(t,I.pos,t.yaw),Li+=n*(I.climbing,1),I.climbing?lr(t,Li,1,"climb"):i==="hunter"?lr(t,Li,0,i,I.pitch):!I.onGround&&!I.mantle?lr(t,Li,Math.max(r,.6),i,I.pitch):r>.03?lr(t,Li,r,i,I.pitch):t.animating&&ui(t,e.cur?e.cur.pose:"stand")}function Ih(){if(I.cling){I.cling=null,I.vy=0;return}I.crouch?(I.crouch=!1,wy()&&(I.crouch=!0)):I.crouch=!0}var Vt=new er;function Ay(){let n=bh();return n.proxies.forEach(e=>{e.userData.av=n}),n}var Dl=new H;function Fl(){if(Dl.copy(I.pos),I.cling){let n=Cy(),e=Ft(n-.06*ur,0,.75);Dl.x+=I.cling.nx*e,Dl.z+=I.cling.nz*e}return Dl}var wh=new er,vf=new H,bf=new H;function Cy(){let n=I.cling,e=kt;bf.set(n.nx,0,n.nz);let t=!1,i=9;for(let s of[.25,.65,1.05]){vf.set(I.pos.x,I.pos.y+s*ur,I.pos.z),wh.set(vf,bf),wh.far=1.2;let r=wh.intersectObjects(qt.solids,!1)[0];r&&r.distance<i&&(i=r.distance,t=!0)}return t?i:e}function Ol(){return Math.atan2(-I.cling.nx,-I.cling.nz)}function ys(n,e,t){n.root.position.copy(e),n.root.rotation.y=t,n.root.updateMatrixWorld(!0)}var Th=new Vn,Mf=new Vn;function Bf(n){Th.makeEmpty();for(let e of n.meshes)e.geometry.boundingBox||e.geometry.computeBoundingBox(),Mf.copy(e.geometry.boundingBox).applyMatrix4(e.matrixWorld),Th.union(Mf);return Th}function zl(n,e){for(let i=0;i<8;i++){ys(n,Fl(),e);let s=Bf(n),r=!1;for(let o of qt.colliders){if(s.max.x<=o.minX+.012||s.min.x>=o.maxX-.012||s.max.z<=o.minZ+.012||s.min.z>=o.maxZ-.012||s.max.y<=o.minY+.012||s.min.y>=o.maxY-.03)continue;let a=[[s.max.x-o.minX,-1,0],[o.maxX-s.min.x,1,0],[s.max.z-o.minZ,0,-1],[o.maxZ-s.min.z,0,1]].sort((l,c)=>l[0]-c[0])[0];I.pos.x+=a[1]*(a[0]+.004),I.pos.z+=a[2]*(a[0]+.004),r=!0;break}if(!r)break}ys(n,Fl(),e)}function kh(n,e=new H){return n.parts.torso.getWorldPosition(e)}function Sf(n){if(k.rd)for(let e of k.rd.hiders)e.av&&(e.av.root.visible=n&&e.av.root.parent===Xt)}var ae={tool:"brush",color:[230,60,60],auto:!0,size:.03,recent:[],altDrop:!1,undo:[],stroking:!1,last:null,orbit:{yaw:0,pitch:.15,dist:1.7},dragging:null};function Hl(n){return`rgb(${n[0]},${n[1]},${n[2]})`}function zh(n){return"#"+n.map(e=>e.toString(16).padStart(2,"0")).join("")}function _o(n){j("#swatch").style.background=Hl(n)}function kf(n,e=!0){if(ae.color=n,_o(n),!e)return;let t=n.join(",");ae.recent=ae.recent.filter(s=>s.join(",")!==t),ae.recent.unshift(n),ae.recent=ae.recent.slice(0,8);let i=j("#recent");i.innerHTML="",ae.recent.forEach(s=>{let r=document.createElement("button");r.className="chip",r.style.background=Hl(s),r.title=zh(s),r.onclick=()=>{zf(!1),ae.color=s,_o(s)},i.appendChild(r)})}function zf(n){ae.auto=n,j("#auto").checked=n}function wf(n,e,t,i,s){let r=i.userData,o=ae.size*Kn/(r.C*co),a=ae.size*Kn/(r.L*co),l=Math.floor(e/gs),c=Math.floor(t/gs),h=n.ctx;h.save(),h.beginPath(),h.rect(l*gs+lo,c*gs+lo,Kn,Kn),h.clip();let d=`${s[0]},${s[1]},${s[2]}`;for(let u of[0,-Kn,Kn]){h.save(),h.translate(e+u,t),h.scale(1,a/o);let f=h.createRadialGradient(0,0,0,0,0,o);f.addColorStop(0,`rgba(${d},1)`),f.addColorStop(.75,`rgba(${d},1)`),f.addColorStop(1,`rgba(${d},0)`),h.fillStyle=f,h.beginPath(),h.arc(0,0,o,0,7),h.fill(),h.restore()}return h.restore(),o}function Hh(n){ae.undo.push(n.ctx.getImageData(0,0,Mn,Mn)),ae.undo.length>8&&ae.undo.shift()}function Hf(){let n=k.rd&&k.rd.cur&&k.rd.cur.av;!n||!ae.undo.length||(n.ctx.putImageData(ae.undo.pop(),0,0),n.tex.needsUpdate=!0)}function Ry(){let n=k.rd.cur.av;Hh(n),n.ctx.fillStyle="#f4f4f4",n.ctx.fillRect(0,0,Mn,Mn),Mh(n)}var Dt={rt:null,buf:null,w:0,h:0,ok:!1};function fr(){let n=fi.domElement.width,e=fi.domElement.height;(!Dt.rt||Dt.w!==n||Dt.h!==e)&&(Dt.rt&&Dt.rt.dispose(),Dt.rt=new bn(n,e),Dt.buf=new Uint8Array(n*e*4),Dt.w=n,Dt.h=e),Sf(!1),fi.setRenderTarget(Dt.rt),fi.render(Xt,St),fi.setRenderTarget(null),fi.readRenderTargetPixels(Dt.rt,0,0,n,e,Dt.buf),Sf(!0),Dt.ok=!0}function bo(n,e,t=1){if(!Dt.ok)return[128,128,128];let i=Math.round(n/window.innerWidth*Dt.w),s=Dt.h-1-Math.round(e/window.innerHeight*Dt.h),r=0,o=0,a=0,l=0;for(let c=-t;c<=t;c++)for(let h=-t;h<=t;h++){let d=Ft(i+h,0,Dt.w-1),u=Ft(s+c,0,Dt.h-1),f=(u*Dt.w+d)*4;r+=Dt.buf[f],o+=Dt.buf[f+1],a+=Dt.buf[f+2],l++}return[Math.round(r/l),Math.round(o/l),Math.round(a/l)]}var Tf=0;function Gf(){clearTimeout(Tf),Tf=setTimeout(()=>{k.phase==="hide"&&k.rd.mode==="paint"&&fr()},140)}function Gh(n){let e=k.rd.cur.av,t=new He(n.clientX/window.innerWidth*2-1,-(n.clientY/window.innerHeight)*2+1);return Vt.setFromCamera(t,St),Vt.intersectObjects(e.meshes,!1)[0]||null}function Vh(n,e){let t=k.rd.cur.av,i=e.object,s=ae.auto?bo(n.clientX,n.clientY):ae.color;ae.auto&&(ae.color=s,_o(s));let r=e.uv.x*Mn,o=(1-e.uv.y)*Mn,a=4;if(ae.last&&ae.last.mesh===i&&Math.abs(ae.last.px-r)<Kn/2){let l=r-ae.last.px,c=o-ae.last.py,h=Math.hypot(l,c);a=i.userData.C?ae.size*Kn/(i.userData.C*co):4;let d=Math.max(2,a*.22),u=Math.min(40,Math.floor(h/d));for(let f=1;f<u;f++)wf(t,ae.last.px+l*f/u,ae.last.py+c*f/u,i,s)}wf(t,r,o,i,s),ae.last={mesh:i,px:r,py:o},t.tex.needsUpdate=!0,Math.random()<.15&&Nt.paint()}function Py(n){let e=k.rd.cur.av,t=ae.auto?bo(n.clientX,n.clientY,3):ae.color;Hh(e),e.ctx.fillStyle=Hl(t),e.ctx.fillRect(0,0,Mn,Mn),Mh(e),ae.auto&&(ae.color=t,_o(t))}function Iy(n){let e=bo(n.clientX,n.clientY,1);zf(!1),kf(e),Nt.pick(),So(We("toast.copied",{hex:zh(e)}),1100)}function Wh(n){let e=j("#brushcursor"),t=j("#loupe");if(e.style.left=n.clientX+"px",e.style.top=n.clientY+"px",!(k.phase==="hide"&&k.rd.mode==="paint"))return;let i=ae.tool==="drop"||ae.altDrop,s=bo(n.clientX,n.clientY,1);if(e.classList.toggle("on",!i),t.classList.toggle("on",i),i)t.style.left=n.clientX+"px",t.style.top=n.clientY+"px",j("#loupe-c").style.background=Hl(s),j("#loupe-t").textContent=zh(s),Wt.style.cursor="crosshair";else{let r=ae.auto?s:ae.color;e.style.background=`rgba(${r[0]},${r[1]},${r[2]},0.55)`,ae.auto&&!ae.stroking&&_o(s),Wt.style.cursor="none"}}var Ni=new H;function bs(){let n=k.rd.cur.av,e=ae.orbit;kh(n,Ni);let t=new H(Math.sin(e.yaw)*Math.cos(e.pitch),Math.sin(e.pitch),Math.cos(e.yaw)*Math.cos(e.pitch)).normalize(),i=e.dist;Vt.set(Ni,t),Vt.far=i+.3;let s=Vt.intersectObjects(qt.solids,!1)[0];Vt.far=1/0,s&&(i=Math.max(.45,Math.min(i,s.distance-.2))),St.position.copy(Ni).addScaledVector(t,i),St.lookAt(Ni.x,Ni.y-.1*i,Ni.z);let r=ae.size*(window.innerHeight/2)/(Math.tan(eh.degToRad(St.fov/2))*i),o=j("#brushcursor");o.style.width=o.style.height=Math.max(6,r*2)+"px"}function Vf(){j("#poses").style.bottom=j("#toolbar").offsetHeight+22+"px"}window.addEventListener("resize",()=>{k.rd&&k.rd.mode==="paint"&&Vf()});function Mo(n){let e=k.rd.cur;ui(e.av,n),e.pose=n,k.rd.mode==="paint"&&zl(e.av,e.av.yaw??I.yaw),document.querySelectorAll("#poses .pose").forEach(t=>t.classList.toggle("sel",t.dataset.pose===n)),k.rd.mode==="paint"&&(bs(),fr())}function Dy(n){let e=ho.indexOf(k.rd.cur.pose||"stand");Mo(ho[(e+n+ho.length)%ho.length])}function yo(n){let e=k.rd.cur;e.av.yaw=(e.av.yaw??I.yaw)+n,zl(e.av,e.av.yaw),fr()}function Xh(){let n=k.rd,e=n.cur,t=e.av,i=I.cling;i?(t.yaw=Ol()+Math.PI,(!e.pose||e.pose==="stand")&&Mo("star")):t.yaw===void 0&&(t.yaw=I.yaw),ui(t,e.pose||"stand"),zl(t,t.yaw),Xt.add(t.root),n.avatarOn=!0,n.mode="paint",document.pointerLockElement&&document.exitPointerLock(),ae.orbit.yaw=i?Ol():I.yaw,ae.orbit.pitch=.12,ae.orbit.dist=1.7,j("#zoom").value=1.7,bs(),fr(),j("#toolbar").classList.add("on"),j("#poses").classList.add("on"),j("#brushcursor").classList.add("on"),Vf(),j("#crosshair").classList.remove("on"),j("#lockhint").classList.remove("on"),Fi()}function Bl(){let n=k.rd;n.mode="walk",j("#toolbar").classList.remove("on"),j("#poses").classList.remove("on"),j("#brushcursor").classList.remove("on"),j("#loupe").classList.remove("on"),Wt.style.cursor="",j("#crosshair").classList.add("on"),!jn&&Wt.requestPointerLock&&Wt.requestPointerLock(),Fi()}function Qn(n){document.querySelectorAll(".screen").forEach(e=>e.classList.toggle("on",e.id===n))}function Ui(n){j("#hud").classList.toggle("on",n),j("#pausebtn").classList.toggle("on",n)}function Fi(){let n=k.rd,e=j("#hint"),t=null;k.phase==="hide"?t=n.mode==="walk"?"hint.walk":"hint.paint":k.phase==="hunt"&&(t="hint.hunt"),t?(e.innerHTML=We(t+(dr?"Touch":"")),e.classList.add("on")):e.classList.remove("on")}function Dh(n){return n=Math.max(0,Math.ceil(n)),Math.floor(n/60)+":"+String(n%60).padStart(2,"0")}function Ef(n){let e=j("#flash");e.className="",e.offsetWidth,e.className=n}var Af=0;function So(n,e=1800){let t=j("#toast");t.textContent=n,t.classList.add("on"),clearTimeout(Af),Af=setTimeout(()=>t.classList.remove("on"),e)}function vs(n){return n.replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e])}function Gl(){let n=j("#plist");n.innerHTML="",k.names.forEach((e,t)=>{let i=document.createElement("div");i.className="prow";let s=document.createElement("span");s.className="pdot",s.style.background=Nf[t];let r=document.createElement("input");r.type="text",r.value=e,r.placeholder=We("player.default",{n:t+1}),r.maxLength=14,r.oninput=()=>{k.names[t]=r.value};let o=document.createElement("button");o.className="rm",o.textContent="x",o.title=We("menu.remove"),o.disabled=k.names.length<=3,o.onclick=()=>{k.names.splice(t,1),Gl()},i.append(s,r,o),n.appendChild(i)}),j("#addp").disabled=k.names.length>=8}function qh(){k.phase="menu",jt.tempo=116,Lh(Cl(ar[Math.floor(Math.random()*ar.length)],Math.floor(Math.random()*1e9)));let n=qt.spawns[Math.floor(Math.random()*qt.spawns.length)];cr={x:n.x,z:n.z,yaw:Math.random()*6},Ui(!1),j("#toolbar").classList.remove("on"),j("#poses").classList.remove("on"),j("#brushcursor").classList.remove("on"),j("#loupe").classList.remove("on"),j("#crosshair").classList.remove("on"),Fi(),Gl(),j("#htime").value=k.hideTime,j("#htimev").textContent=k.hideTime+" s",Qn("scr-menu")}function Wf(){let n=k.names.map((t,i)=>(t||"").trim()||We("player.default",{n:i+1})),e={};k.players=n.map((t,i)=>(e[t]=(e[t]||0)+1,{name:e[t]>1?t+" "+e[t]:t,score:0,color:Nf[i]}));try{localStorage.setItem("camoclash",JSON.stringify({names:k.names,hideTime:k.hideTime}))}catch{}Xf(),Vl()}var po=4;function Xf(){let n=k.players.length;k.round=0,k.matchThemes=ar.includes(k.mapChoice)?Array(po).fill(k.mapChoice):Ch(ar.slice()).slice(0,po);let e=Ch(k.players.map((t,i)=>i));k.hunters=[];for(let t=0;t<po;t++)k.hunters.push(e[t%n])}function Vl(){let n=k.players.length,e=k.hunters[k.round],t=[];for(let o=1;o<n;o++)t.push({pi:(e+o)%n,av:null,pos:null,yaw:0,pose:"stand",found:!1,foundAt:0});let i=k.matchThemes[k.round];Lh(Cl(i,Math.floor(Math.random()*1e9),n>=6?6:4)),k.rd={hunter:e,hiders:t,theme:i,hideIdx:0,mode:"walk",cur:null,avatarOn:!1,huntTime:60+25*t.length,tries:3*t.length,triesLeft:0,deadline:0,huntStart:0,usedSpawns:[],fx:[],revealIdx:0,revealList:[]},k.phase="intro",Ui(!1),Fi(),j("#crosshair").classList.remove("on"),j("#toolbar").classList.remove("on"),j("#poses").classList.remove("on");let s=k.players[e].name;j("#intro-round").textContent=We("intro.round",{n:k.round+1,m:po}),j("#intro-map").textContent=We("theme."+i),j("#intro-text").innerHTML=We("intro.hiders",{s:k.hideTime}),j("#intro-hunter").textContent=s;let r=qt.spawns[Math.floor(Math.random()*qt.spawns.length)];cr={x:r.x,z:r.z,yaw:Math.random()*6},Qn("scr-intro")}function qf(n){let e=k.rd;e.hideIdx=n,k.phase="handover";let t=e.hiders[n],i=k.players[t.pi];Ui(!1),j("#crosshair").classList.remove("on"),j("#ho-kicker").textContent=We("ho.hideKicker",{k:n+1,n:e.hiders.length}),j("#ho-name").textContent=i.name,j("#ho-name").style.color=i.color,j("#ho-text").innerHTML=We("ho.hideText",{name:vs(i.name),hunter:vs(k.players[e.hunter].name)}),j("#ho-info").innerHTML=We(dr?"ho.hideInfoTouch":"ho.hideInfo",{s:k.hideTime}),j("#ho-btn").textContent=We("ho.hideBtn",{name:i.name}),j("#ho-btn").onclick=()=>{Nt.click(),Ly(n)},Qn("scr-handover")}function Yf(n=[],e=0){let t=Ch(qt.spawns.slice());for(let i of t)if(n.every(s=>Math.hypot(s.x-i.x,s.z-i.z)>=e))return i;return t[0]}function Wl(){if(!(jn||!Wt.requestPointerLock))try{let n=Wt.requestPointerLock();n&&n.catch&&n.catch(()=>{jn=!0,j("#lockhint").classList.remove("on"),So(We("toast.nolock"),3500)})}catch{jn=!0}}function Ly(n){let e=k.rd,t=e.hiders[n];e.cur=t,t.av||(t.av=Ay()),t.pose="stand",ui(t.av,"stand"),t.av.yaw=void 0;let i=Yf(e.usedSpawns,7);e.usedSpawns.push(i),I.pos.set(i.x,0,i.z),I.vy=0,I.yaw=Df(0,6.28),I.pitch=0,I.crouch=!1,I.eye=1.05,I.mantle=null,I.cling=null,Fh(!1),e.mode="walk",e.avatarOn=!0,I.climbT=0,I.climbing=!1,I.vx=0,I.vz=0,t.av.yaw=I.yaw,ys(t.av,I.pos,I.yaw),Xt.add(t.av.root),ae.undo=[],ae.last=null,ae.stroking=!1,document.querySelectorAll("#poses .pose").forEach(r=>r.classList.toggle("sel",r.dataset.pose==="stand")),k.phase="hide",e.deadline=performance.now()+k.hideTime*1e3,e.lastTick=-1;let s=k.players[t.pi];j("#hud-role").innerHTML=We("hud.hiding",{name:`<span style="color:${s.color}">${vs(s.name)}</span>`}),j("#hud-info").textContent=We("theme."+e.theme),Ui(!0),j("#crosshair").classList.add("on"),Fi(),Qn(null),ae.recent.length||kf(ae.color),Wl(),St.fov=78,St.updateProjectionMatrix()}function wo(){let n=k.rd,e=n.cur;I.cling&&(e.av.yaw=Ol()+Math.PI,(!e.pose||e.pose==="stand")&&Mo("star")),ui(e.av,e.pose||"stand"),zl(e.av,e.av.yaw!==void 0?e.av.yaw:I.yaw),Xt.remove(e.av.root),n.avatarOn=!1,e.pos=Fl().clone(),e.yaw=e.av.yaw!==void 0?e.av.yaw:I.yaw,I.cling=null,n.mode="walk",j("#toolbar").classList.remove("on"),j("#poses").classList.remove("on"),j("#brushcursor").classList.remove("on"),j("#loupe").classList.remove("on"),Wt.style.cursor="",document.pointerLockElement&&document.exitPointerLock(),Nt.ok(),n.hideIdx+1<n.hiders.length?qf(n.hideIdx+1):Ny()}function Ny(){let n=k.rd;k.phase="handover";let e=k.players[n.hunter];Ui(!1),j("#crosshair").classList.remove("on"),Fi(),j("#ho-kicker").textContent=We("ho.huntKicker"),j("#ho-name").textContent=e.name,j("#ho-name").style.color=e.color,j("#ho-text").innerHTML=We("ho.huntText",{name:vs(e.name)}),j("#ho-info").innerHTML=We(dr?"ho.huntInfoTouch":"ho.huntInfo",{time:Dh(n.huntTime),tries:n.tries,n:n.hiders.length}),j("#ho-btn").textContent=We("ho.huntBtn"),j("#ho-btn").onclick=()=>{Nt.click(),Fy()},Qn("scr-handover")}function Uy(n,e="#ffffff",t=!0){let i=document.createElement("canvas");i.width=512,i.height=128;let s=i.getContext("2d");s.font='800 64px "Trebuchet MS",Arial,sans-serif',s.textAlign="center",s.textBaseline="middle",s.lineWidth=12,s.strokeStyle="rgba(0,0,0,0.85)",s.strokeText(n,256,64),s.fillStyle=e,s.fillText(n,256,64);let r=new Ai(i),o=new Ur(new Js({map:r,depthTest:t,transparent:!0,fog:!1}));return o.scale.set(1.5,.375,1),o}function Zf(n,e,t,i){let s=n.av;if(s.label){s.label.visible=!0;return}let r=Uy(e,t,i);s.parts.head.getWorldPosition(Ni),s.root.worldToLocal(Ni.add(new H(0,.4,0))),r.position.copy(Ni),s.root.add(r),s.label=r}function Fy(){let n=k.rd;for(let i of n.hiders)ys(i.av,i.pos,i.yaw),i.av.root.visible=!0,Xt.add(i.av.root);n.hunterAv||(n.hunterAv=ff(k.players[n.hunter].color),n.hunterAv.root.scale.setScalar(Ff)),n.hunterAv.hprone=!1,ui(n.hunterAv,"stand");for(let i of["head","torso","lL","lR"])n.hunterAv.parts[i].visible=!1;n.hunterAv.gun.position.set(.07,.4,0),n.bullets=[],Xt.add(n.hunterAv.root);let e=Yf(n.hiders.map(i=>i.pos),9);Fh(!0),I.pos.set(e.x,0,e.z);for(let i=0;i<4&&mf(I.pos.x,I.pos.z);i+=.25){let s=!1;for(let r=0;r<16&&!s;r++){let o=e.x+Math.cos(r*.3927)*i,a=e.z+Math.sin(r*.3927)*i;mf(o,a)||(I.pos.x=o,I.pos.z=a,s=!0)}if(s)break}I.vy=0,I.yaw=Df(0,6.28),I.pitch=0,I.crouch=!1,I.eye=1.05,I.mantle=null,I.cling=null,I.climbT=0,jt.tempo=138,n.triesLeft=n.tries,n.huntStart=performance.now(),n.deadline=n.huntStart+n.huntTime*1e3,n.lastTick=-1,n.endingTries=!1,k.phase="hunt";let t=k.players[n.hunter];j("#hud-role").innerHTML=We("hud.hunting",{name:`<span style="color:${t.color}">${vs(t.name)}</span>`}),Ui(!0),Fi(),Jf(),j("#crosshair").classList.add("on"),Qn(null),Wl()}function Jf(){let n=k.rd,e=n.hiders.filter(i=>i.found).length,t="";for(let i=0;i<n.tries;i++)t+=`<i class="${i<n.triesLeft?"full":""}"></i>`;j("#hud-info").innerHTML=`${We("hud.found")} <b>${e}/${n.hiders.length}</b> &nbsp; ${We("hud.shots")} <span class="dots">${t}</span>`}function Xl(){let n=k.rd;if(!n||k.phase!=="hunt"||n.triesLeft<=0)return;Vt.setFromCamera(new He(0,0),St),Vt.far=90;let e=Vt.intersectObjects(qt.solids,!1)[0],t=n.hiders.filter(o=>!o.found),i=Vt.intersectObjects(t.flatMap(o=>o.av.proxies),!1)[0],s=Vt.ray.at(70,new H);Vt.far=1/0,n.triesLeft--,Nt.shot();let r=n.hunterAv.muzzle.getWorldPosition(new H);if(Oy(r),i&&(!e||i.distance<e.distance+.01)){let o=t.find(l=>l.av===i.object.userData.av);o.found=!0,o.foundAt=(performance.now()-n.huntStart)/1e3,Sh(o.av,3735418),Zf(o,k.players[o.pi].name,"#9dffb6",!0);let a=i.point.clone();Cf(r,a,()=>{Rf(kh(o.av,new H),3735418,1.4),Nt.hit()}),Ef("hit"),So(We("toast.found",{name:k.players[o.pi].name}))}else{let o=e?e.point.clone():s;Cf(r,o,e?()=>{Rf(o,16731983,.5),Nt.miss()}:null),Ef("miss")}Jf()}var $f=new Ot({color:16773544,fog:!1}),Kf=new Ot({color:16756782,transparent:!0,opacity:.55,fog:!1,depthWrite:!1});function Cf(n,e,t){let i=new Zt;i.add(new ct(new Wn(.07,10,8),$f));let s=new ct(new Xi(.02,.05,1.1,8),Kf);s.rotation.x=Math.PI/2,s.position.z=.6,i.add(s),i.position.copy(n),i.lookAt(e),Xt.add(i);let r=e.clone().sub(n),o=r.length();r.normalize();let a=0;k.rd.fx.push({obj:i,update(l){let c=60*l;return a+=c,i.position.addScaledVector(r,c),a>=o?(t&&t(),!0):!1}})}function Oy(n){let e=new ct(new Wn(.16,10,8),new Ot({color:16769162,transparent:!0,opacity:.95,fog:!1}));e.position.copy(n),Xt.add(e);let t=0;k.rd.fx.push({obj:e,update(i){return t+=i,e.scale.setScalar(1+t*10),e.material.opacity=Math.max(0,.95-t*9),t>.1}})}function Rf(n,e,t){let i=new ct(new Hr(.18,.24,40),new Ot({color:e,transparent:!0,side:cn,depthTest:!1,fog:!1}));i.position.copy(n),i.renderOrder=10,Xt.add(i);let s=0;k.rd.fx.push({obj:i,update(r){s+=r;let o=s/.8;return i.scale.setScalar(1+o*t*4),i.material.opacity=1-o,i.quaternion.copy(St.quaternion),o>=1}})}function jf(n){Xt.remove(n.obj),n.obj.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&e.material!==Kf&&e.material!==$f&&e.material.dispose()})}function Eh(n){let e=k.rd;if(e)for(let t=e.fx.length-1;t>=0;t--)e.fx[t].update(n)&&(jf(e.fx[t]),e.fx.splice(t,1))}function Qf(){let n=k.rd;n&&(n.fx.forEach(jf),n.fx=[])}function mo(n){let e=k.rd;if(k.phase!=="hunt")return;if(k.paused){setTimeout(()=>mo(n),300);return}k.phase="huntEnd",document.pointerLockElement&&document.exitPointerLock(),j("#crosshair").classList.remove("on"),j("#lockhint").classList.remove("on");let t=We("banner."+n),i=j("#banner");i.textContent=t,i.classList.add("on"),n==="all"?Nt.hit():Nt.end(),setTimeout(()=>{i.classList.remove("on"),By()},1700)}function By(){let n=k.rd;if(n.revealList=n.hiders.filter(e=>!e.found),n.revealIdx=0,!n.revealList.length)return tp();ep()}var Nl=0;function ep(){let n=k.rd,e=n.revealList[n.revealIdx],t=k.players[e.pi];k.phase="reveal",Nl=Math.random()*6,Ui(!1),Fi(),Sh(e.av,16765503),Zf(e,t.name,"#ffe27a",!1),j("#rv-name").textContent=t.name,j("#rv-name").style.color=t.color,j("#rv-count").textContent=We("rv.count",{i:n.revealIdx+1,n:n.revealList.length}),j("#rv-btn").textContent=n.revealIdx+1<n.revealList.length?We("next"):We("rv.scores"),Qn("scr-reveal"),Nt.ok()}function Yh(){let n=k.rd;Nt.click();let e=n.revealList[n.revealIdx];pf(e.av),e.av.label&&(e.av.label.visible=!1),n.revealIdx++,n.revealIdx<n.revealList.length?ep():tp()}function tp(){let n=k.rd;k.phase="roundend";let e=[],t=0;for(let r of n.hiders){r.found&&(t+=100+Math.round(Math.max(0,n.huntTime-r.foundAt)));let a=(r.found?Math.round(r.foundAt):n.huntTime)+(r.found?0:50);k.players[r.pi].score+=a,e.push({pi:r.pi,role:We("re.hider"),res:r.found?We("re.foundAt",{s:Math.round(r.foundAt)}):We("re.never"),pts:a})}k.players[n.hunter].score+=t,e.unshift({pi:n.hunter,role:We("re.hunter"),res:We("re.huntRes",{f:n.hiders.filter(r=>r.found).length,n:n.hiders.length}),pts:t});let i=j("#re-rows");i.innerHTML="";for(let r of e){let o=k.players[r.pi],a=document.createElement("tr");a.innerHTML=`<td><span class="pdot" style="background:${o.color}"></span>${vs(o.name)}</td><td>${r.role}</td><td>${r.res}</td><td class="num">+${r.pts}</td><td class="num tot">${o.score}</td>`,i.appendChild(a)}let s=k.round+1>=po;j("#re-title").textContent=We("re.title",{n:k.round+1}),j("#re-next").textContent=s?We("re.final"):We("re.next"),j("#re-next").onclick=()=>{Nt.click(),k.round++,s?np():Vl()},j("#re-end").style.display=s?"none":"",Ui(!1),Qn("scr-roundend");for(let r of n.hiders)Xt.remove(r.av.root);n.hunterAv&&Xt.remove(n.hunterAv.root),Qf(),jt.tempo=116}function np(){k.phase="final";let n=k.players.slice().sort((t,i)=>i.score-t.score),e=j("#fin-list");e.innerHTML="",n.forEach((t,i)=>{let s=document.createElement("div");s.className="frow"+(i===0?" gold":i===1?" silver":i===2?" bronze":""),s.innerHTML=`<span class="pos">${i+1}</span><span class="pdot" style="background:${t.color}"></span><span class="fn">${vs(t.name)}</span><span class="fs">${t.score}</span>`,e.appendChild(s)}),j("#fin-win").textContent=n[0].name,Qn("scr-final"),[523,659,784,1047,1319].forEach((t,i)=>di(t,.2,"triangle",.1,i*.1))}var ip=0;function Zh(){if(!(k.paused||!(k.phase==="hide"||k.phase==="hunt"))){k.paused=!0,ip=performance.now(),document.pointerLockElement&&document.exitPointerLock();for(let n in yt)yt[n]=!1;ql(),ae.stroking=!1,ae.last=null,ae.altDrop=!1,j("#lockhint").classList.remove("on"),j("#loupe").classList.remove("on");try{Ye&&Ye.suspend()}catch{}ky(),Qn("scr-pause")}}function sp(){if(!k.paused)return;let n=k.rd,e=performance.now()-ip;k.paused=!1,n.deadline+=e,n.huntStart&&(n.huntStart+=e);try{Ye&&Ye.resume()}catch{}Qn(null),k.phase==="hide"&&n.mode==="paint"&&j("#brushcursor").classList.add("on"),!jn&&(k.phase==="hunt"||k.phase==="hide"&&n.mode==="walk")&&Wl()}function Jh(){let n=k.rd;if(n){for(let e of n.hiders)e.av&&Xt.remove(e.av.root);n.hunterAv&&Xt.remove(n.hunterAv.root),Qf()}document.pointerLockElement&&document.exitPointerLock(),k.paused=!1;try{Ye&&Ye.resume()}catch{}for(let e of["#toolbar","#poses","#brushcursor","#loupe","#crosshair","#lockhint","#banner"])j(e).classList.remove("on");Wt.style.cursor="";for(let e in yt)yt[e]=!1;ql(),I.cling=null,I.mantle=null,I.crouch=!1,I.vx=I.vz=0,Fh(!1),Ui(!1)}var Ah=0;function $h(n,e){if(n.dataset.sure==="1"){clearTimeout(Ah),e();return}document.querySelectorAll("#scr-pause .btn").forEach(i=>{i.dataset.sure=""});let t=n.textContent;n.dataset.sure="1",n.textContent=We("pause.sure"),clearTimeout(Ah),Ah=setTimeout(()=>{n.dataset.sure="",n.textContent=t},2600)}function ky(){document.querySelectorAll("#scr-pause .btn").forEach(n=>{n.dataset.sure=""}),Rl()}j("#pa-resume").onclick=()=>{Nt.click(),sp()};j("#pa-round").onclick=n=>$h(n.currentTarget,()=>{Jh(),Vl()});j("#pa-all").onclick=n=>$h(n.currentTarget,()=>{Jh(),k.players.forEach(e=>{e.score=0}),Xf(),Vl()});j("#pa-menu").onclick=n=>$h(n.currentTarget,()=>{Jh(),qh()});j("#pausebtn").addEventListener("pointerdown",n=>{n.preventDefault(),n.stopPropagation(),Zh()});function go(n){ae.tool=n,document.querySelectorAll("#toolbar .tool").forEach(e=>e.classList.toggle("sel",e.dataset.tool===n))}window.addEventListener("keydown",n=>{if(n.target&&n.target.tagName==="INPUT"&&n.target.type==="text")return;if(n.code==="KeyP"||n.code==="Escape"&&!(k.phase==="hide"&&k.rd&&k.rd.mode==="paint")){k.paused?sp():Zh();return}if(k.paused){(n.code==="Space"||n.code.startsWith("Arrow"))&&n.preventDefault();return}if(n.key==="Alt"){n.preventDefault(),ae.altDrop||(ae.altDrop=!0,k.phase==="hide"&&k.rd.mode==="paint"&&(j("#brushcursor").classList.remove("on"),j("#loupe").classList.add("on")));return}yt[n.code]=!0,["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(n.code)&&k.phase!=="menu"&&n.preventDefault();let e=k.rd;k.phase==="hide"?(n.code==="KeyC"&&e.mode==="walk"&&Ih(),n.code==="KeyF"&&(e.mode==="walk"?Xh():Bl()),n.code==="Escape"&&e.mode==="paint"&&Bl(),n.code==="Enter"&&wo(),e.mode==="paint"&&((n.code==="KeyB"||n.code==="Digit1")&&go("brush"),n.code==="Digit2"&&go("drop"),n.code==="Digit3"&&go("bucket"),n.code==="BracketLeft"&&(ae.size=Ft(ae.size-.004,.008,.08),j("#bsize").value=ae.size),n.code==="BracketRight"&&(ae.size=Ft(ae.size+.004,.008,.08),j("#bsize").value=ae.size),n.code==="KeyZ"&&(n.ctrlKey||n.metaKey)&&Hf(),n.code==="KeyQ"&&yo(.2),n.code==="KeyE"&&yo(-.2),n.code==="KeyR"&&Dy(n.shiftKey?-1:1))):k.phase==="hunt"?n.code==="KeyC"&&Ih():k.phase==="reveal"&&(n.code==="Space"||n.code==="Enter")&&Yh()});window.addEventListener("keyup",n=>{if(n.key==="Alt"){ae.altDrop=!1,k.phase==="hide"&&k.rd.mode==="paint"&&ae.tool!=="drop"&&(j("#loupe").classList.remove("on"),j("#brushcursor").classList.add("on"));return}yt[n.code]=!1});document.addEventListener("click",n=>{n.target.closest&&n.target.closest("#toolbar,#poses")&&n.target.blur&&n.target.blur()});document.addEventListener("change",n=>{n.target.blur&&n.target.type!=="text"&&n.target.blur()});window.addEventListener("blur",()=>{for(let n in yt)yt[n]=!1;ae.altDrop=!1});document.addEventListener("pointerlockchange",()=>{xo=document.pointerLockElement===Wt,!xo&&!jn&&!k.paused&&(k.phase==="hunt"||k.phase==="hide"&&k.rd.mode==="walk")&&Zh()});document.addEventListener("pointerlockerror",()=>{jn=!0,j("#lockhint").classList.remove("on"),So(We("toast.nolock"),4e3)});document.addEventListener("mousemove",n=>{xo&&(k.phase==="hunt"||k.phase==="hide"&&k.rd.mode==="walk")&&(I.yaw-=n.movementX*.0022,I.pitch=Ft(I.pitch-n.movementY*.0022,-1.5,1.5))});j("#lockhint").addEventListener("click",()=>{Wt.requestPointerLock(),setTimeout(()=>{xo||(jn=!0,j("#lockhint").classList.remove("on"),So(We("toast.nolock"),4e3))},700)});var pi=null;Wt.addEventListener("contextmenu",n=>n.preventDefault());Wt.addEventListener("pointerdown",n=>{if(k.phase==="hunt"||k.phase==="hide"&&k.rd.mode==="walk"){if(xo){k.phase==="hunt"&&n.button===0&&Xl();return}jn?(pi={x:n.clientX,y:n.clientY,moved:0},Wt.setPointerCapture(n.pointerId)):Wl();return}if(k.phase!=="hide")return;let e=k.rd;if(Wt.setPointerCapture(n.pointerId),n.button===2||n.button===0&&(ae.tool==="drop"||ae.altDrop)){ae.picking=!0,Wh(n);return}if(n.button!==0)return;let t=Gh(n);if(t&&ae.tool==="bucket"){Py(n);return}if(t&&ae.tool==="brush"){Hh(e.cur.av),ae.stroking=!0,ae.last=null,Vh(n,t);return}ae.dragging={x:n.clientX,y:n.clientY}});Wt.addEventListener("pointermove",n=>{if(pi){let e=n.clientX-pi.x,t=n.clientY-pi.y;pi.moved+=Math.abs(e)+Math.abs(t),pi.x=n.clientX,pi.y=n.clientY,I.yaw-=e*.0035,I.pitch=Ft(I.pitch-t*.0035,-1.5,1.5);return}if(!(k.phase!=="hide"||k.rd.mode!=="paint")){if(Wh(n),ae.stroking){let e=Gh(n);e?Vh(n,e):ae.last=null;return}if(ae.dragging){let e=ae.orbit;e.yaw-=(n.clientX-ae.dragging.x)*.006,e.pitch=Ft(e.pitch+(n.clientY-ae.dragging.y)*.005,-.6,1.3),ae.dragging={x:n.clientX,y:n.clientY}}}});function rp(n){if(pi){let t=pi;pi=null,k.phase==="hunt"&&t.moved<6&&n.button===0&&Xl();return}if(k.phase!=="hide"||k.rd.mode!=="paint")return;if(ae.picking){ae.picking=!1,Iy(n),ae.tool==="drop"&&go("brush"),Wh(n),!ae.altDrop&&!ae.keepLoupe&&j("#loupe").classList.remove("on");return}let e=!!ae.dragging;ae.stroking=!1,ae.last=null,ae.dragging=null,e&&(bs(),fr())}Wt.addEventListener("pointerup",rp);Wt.addEventListener("pointercancel",rp);Wt.addEventListener("wheel",n=>{k.phase!=="hide"||k.rd.mode!=="paint"||(n.preventDefault(),ae.orbit.dist=Ft(ae.orbit.dist*(n.deltaY>0?1.1:.9),.5,4),j("#zoom").value=ae.orbit.dist,Gf())},{passive:!1});j("#addp").onclick=()=>{k.names.length<8&&(k.names.push(""),Gl())};j("#htime").oninput=n=>{k.hideTime=+n.target.value,j("#htimev").textContent=k.hideTime+" s"};j("#start").onclick=()=>{Nt.click(),Wf()};j("#intro-btn").onclick=()=>{Nt.click(),qf(0)};j("#rv-btn").onclick=Yh;j("#re-end").onclick=()=>{Nt.click(),k.round++,np()};j("#fin-again").onclick=()=>{Nt.click(),qh()};j("#mute").onclick=()=>{_s=!_s,vo(),mi&&(mi.gain.value=_s?0:1),kl()};document.querySelectorAll("#toolbar .tool").forEach(n=>{n.onclick=()=>{Nt.click(),go(n.dataset.tool)}});document.querySelectorAll("#poses .pose").forEach(n=>{n.onclick=()=>{Nt.click(),Mo(n.dataset.pose)}});j("#rotl").onclick=()=>yo(.3);j("#rotr").onclick=()=>yo(-.3);j("#auto").onchange=n=>{ae.auto=n.target.checked};j("#bsize").oninput=n=>{ae.size=+n.target.value,bs()};j("#zoom").oninput=n=>{ae.orbit.dist=+n.target.value,bs(),Gf()};j("#undo").onclick=Hf;j("#reset").onclick=()=>{k.phase==="hide"&&Ry()};j("#walk").onclick=()=>{k.phase==="hide"&&k.rd.mode==="paint"&&Bl()};j("#done").onclick=()=>{k.phase==="hide"&&wo()};function ql(){Tt.id=null,Tt.x=Tt.y=Tt.mag=0,j("#joy").classList.remove("on")}var Pf="";function zy(){let n="";if(dr&&(k.phase==="hunt"?n="hunt":k.phase==="hide"&&k.rd.mode==="walk"&&(n="walk")),n===Pf)return;Pf=n;let e=j("#touch");e.classList.toggle("on",!!n),e.classList.toggle("hunt",n==="hunt"),e.classList.toggle("walk",n==="walk"),n||(ql(),yt.Space=!1)}(function(){let e=j("#joyzone"),t=j("#lookzone"),i=56;e.addEventListener("pointerdown",h=>{if(Tt.id!==null)return;Tt.id=h.pointerId,Tt.ox=h.clientX,Tt.oy=h.clientY,e.setPointerCapture(h.pointerId);let d=j("#joy");d.style.left=h.clientX+"px",d.style.top=h.clientY+"px",d.classList.add("on"),j("#joyknob").style.transform="translate(0,0)"}),e.addEventListener("pointermove",h=>{if(h.pointerId!==Tt.id)return;let d=h.clientX-Tt.ox,u=h.clientY-Tt.oy,f=Math.hypot(d,u);f>i&&(d=d/f*i,u=u/f*i),Tt.x=d/i,Tt.y=-u/i,Tt.mag=Math.hypot(Tt.x,Tt.y),j("#joyknob").style.transform=`translate(${d}px,${u}px)`});let s=h=>{h.pointerId===Tt.id&&ql()};e.addEventListener("pointerup",s),e.addEventListener("pointercancel",s);let r=null,o=0,a=0;t.addEventListener("pointerdown",h=>{r===null&&(r=h.pointerId,o=h.clientX,a=h.clientY,t.setPointerCapture(h.pointerId))}),t.addEventListener("pointermove",h=>{h.pointerId===r&&(I.yaw-=(h.clientX-o)*.005,I.pitch=Ft(I.pitch-(h.clientY-a)*.005,-1.2,1.2),o=h.clientX,a=h.clientY)});let l=h=>{h.pointerId===r&&(r=null)};t.addEventListener("pointerup",l),t.addEventListener("pointercancel",l);let c=(h,d)=>{let u=j(h);u.addEventListener("pointerdown",x=>{x.preventDefault(),d(!0),u.classList.add("down"),u.setPointerCapture(x.pointerId)});let f=()=>{d(!1),u.classList.remove("down")};u.addEventListener("pointerup",f),u.addEventListener("pointercancel",f)};c("#tb-jump",h=>{yt.Space=h}),c("#tb-shoot",h=>{h&&Xl()}),c("#tb-prone",h=>{h&&Ih()}),c("#tb-paint",h=>{h&&k.phase==="hide"&&k.rd.mode==="walk"&&Xh()}),c("#tb-done",h=>{h&&k.phase==="hide"&&wo()})})();function Hy(){let n=j("#mapsel");n.innerHTML="";let e=document.createElement("option");e.value="",e.textContent=We("menu.mapRandom"),n.appendChild(e);for(let t of ar){let i=document.createElement("option");i.value=t,i.textContent=We("theme."+t),n.appendChild(i)}n.value=k.mapChoice||""}j("#mapsel").onchange=n=>{k.mapChoice=n.target.value};function op(){Rl(),Hy(),document.querySelectorAll("#langs button").forEach(e=>e.classList.toggle("sel",e.dataset.lang===ms)),kl(),Gl();let n=k.phase;(n==="hide"||n==="hunt")&&Fi()}document.querySelectorAll("#langs button").forEach(n=>{n.onclick=()=>{uf(n.dataset.lang),op()}});var If=performance.now(),Ll=new H;function ap(n){let e=Math.min(.05,(n-If)/1e3);If=n,zy();let t=k.rd;if(!k.paused)if(k.phase==="menu"||k.phase==="intro")cr.yaw+=e*.12,St.position.set(cr.x,1.7,cr.z),St.rotation.set(-.08,cr.yaw,0),St.fov=70,St.updateProjectionMatrix();else if(k.phase==="hide"){let i=(t.deadline-n)/1e3;j("#hud-time").textContent=Dh(i),j("#hud-time").classList.toggle("low",i<=10),j("#hud-bar").style.width=Math.max(0,i/k.hideTime*100)+"%",i<=5&&Math.ceil(i)!==t.lastTick&&(t.lastTick=Math.ceil(i),Nt.tick()),t.mode==="walk"?(_f(e),yf(e)):bs(),i<=0&&wo()}else if(k.phase==="hunt"){let i=(t.deadline-n)/1e3;j("#hud-time").textContent=Dh(i),j("#hud-time").classList.toggle("low",i<=15),j("#hud-bar").style.width=Math.max(0,i/t.huntTime*100)+"%",i<=5&&Math.ceil(i)!==t.lastTick&&(t.lastTick=Math.ceil(i),Nt.tick()),_f(e),yf(e),t.hiders.every(s=>s.found)?mo("all"):i<=0?mo("time"):t.triesLeft<=0&&!t.endingTries&&(t.endingTries=!0,setTimeout(()=>{k.phase==="hunt"&&mo(t.hiders.every(s=>s.found)?"all":"tries")},900)),Eh(e)}else if(k.phase==="reveal"){let i=t.revealList[t.revealIdx];Nl+=e*.5,kh(i.av,Ll);let s=new H(Math.sin(Nl),.2,Math.cos(Nl)).normalize(),r=2;Vt.set(Ll,s),Vt.far=r+.3;let o=Vt.intersectObjects(qt.solids,!1)[0];Vt.far=1/0,o&&(r=Math.max(.6,Math.min(r,o.distance-.25))),St.position.copy(Ll).addScaledVector(s,r),St.lookAt(Ll),St.fov=70,St.updateProjectionMatrix(),Eh(e)}else k.phase==="huntEnd"&&Eh(e);fi.render(Xt,St),requestAnimationFrame(ap)}Rl();op();Sy?document.getElementById("scr-phone").classList.add("on"):(qh(),requestAnimationFrame(ap));document.getElementById("scr-rotate").classList.add("ok");window.__dbg={S:k,P:I,paint:ae,get level(){return qt},keys:yt,loadTheme(n,e=4){return Lh(Cl(n,Math.floor(Math.random()*1e9),e)),qt.rooms.length},quick(n,e){k.names=n,k.hideTime=e,Wf()},enterPaint:Xh,exitPaint:Bl,finishHide:wo,shoot:Xl,captureBD:fr,sampleBD:bo,strokeTo:Vh,avatarHit:Gh,paintCamera:bs,endHunt:mo,nextReveal:Yh,setPose:Mo,rotateAvatar:yo,look(n,e){I.yaw=n,I.pitch=e},tp(n,e){I.pos.set(n,0,e)},setNoLock(){jn=!0},gunInfo(){let n=k.rd.hunterAv,e=new H,t=new H;return n.muzzle.getWorldPosition(e),n.parts.head.getWorldPosition(t),{muzzle:e.toArray().map(i=>+i.toFixed(2)),head:t.toArray().map(i=>+i.toFixed(2)),cam:St.position.toArray().map(i=>+i.toFixed(2)),pos:I.pos.toArray().map(i=>+i.toFixed(2)),gunVis:n.gun.visible,armsVis:[n.parts.aL.visible,n.parts.aR.visible]}},abox(){let n=Bf(k.rd.cur.av);return[n.min.x,n.max.x,n.min.z,n.max.z,n.min.y,n.max.y].map(e=>+e.toFixed(3))},audio(){return Ye?{state:Ye.state,t:Ye.currentTime,muted:_s,gain:mi&&mi.gain.value,music:jt.on,step:jt.step}:null},rms(){if(!Ye)return null;window.__an||(window.__an=Ye.createAnalyser(),window.__an.fftSize=2048,mi.connect(window.__an));let n=new Float32Array(2048);window.__an.getFloatTimeDomainData(n);let e=0;for(let t of n)e+=t*t;return Math.sqrt(e/n.length)}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
