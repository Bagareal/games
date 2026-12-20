(()=>{var Hu=0,Ec=1,Gu=2;var Yr=1,Vu=2,nr=3,Qi=0,Kt=1,hn=2,us=0,ir=1,Ac=2,Cc=3,Rc=4,Wu=5;var ds=100,Xu=101,qu=102,Yu=103,Zu=104,Ju=200,$u=201,Ku=202,ju=203,Pc=204,Ic=205,Qu=206,ed=207,td=208,nd=209,id=210,sd=211,rd=212,od=213,ad=214,jo=0,Qo=1,ea=2,Hs=3,ta=4,na=5,ia=6,sa=7,Ra=0,ld=1,cd=2,li=0,Dc=1,Nc=2,Lc=3,Uc=4,Fc=5,Oc=6,Bc=7;var zc=300,fs=301,sr=302,Pa=303,Ia=304,Gs=1e3,ii=1001,ra=1002,on=1003,hd=1004;var Zr=1005;var cn=1006,Da=1007;var Pi=1008;var An=1009,kc=1010,Hc=1011,rr=1012,Na=1013,Yn=1014,Zn=1015,Jn=1016,La=1017,Ua=1018,ps=1020,Gc=35902,Vc=35899,Wc=1021,Xc=1022,$n=1023,wi=1026,Ii=1027,qc=1028,Fa=1029,es=1030,Oa=1031;var Ba=1033,Jr=33776,$r=33777,Kr=33778,jr=33779,za=35840,ka=35841,Ha=35842,Ga=35843,Va=36196,Wa=37492,Xa=37496,qa=37488,Ya=37489,Qr=37490,Za=37491,Ja=37808,$a=37809,Ka=37810,ja=37811,Qa=37812,el=37813,tl=37814,nl=37815,il=37816,sl=37817,rl=37818,ol=37819,al=37820,ll=37821,cl=36492,hl=36494,ul=36495,dl=36283,fl=36284,eo=36285,pl=36286;var Tr=2300,oa=2301,$o=2302,_c=2303,yc=2400,vc=2401,bc=2402;var ud=3200;var ml=0,dd=1,Di="",Pn="srgb",hs="srgb-linear",Er="linear",ft="srgb";var Ko=7680;var fd=519,pd=512,md=513,gd=514,Yc=515,xd=516,_d=517,Zc=518,Jc=519,$c=35044;var Kc="300 es",Bn=2e3,Vs=2001;function xp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function _p(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ar(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function yd(){let n=Ar("canvas");return n.style.display="block",n}var du={},Ws=null;function Cr(...n){let e="THREE."+n.shift();Ws?Ws("log",e,...n):console.log(e,...n)}function vd(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Oe(...n){n=vd(n);let e="THREE."+n.shift();if(Ws)Ws("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function ze(...n){n=vd(n);let e="THREE."+n.shift();if(Ws)Ws("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Mr(...n){let e=n.join(" ");e in du||(du[e]=!0,Oe(...n))}function bd(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Md={[jo]:jo,[ea]:ia,[ta]:ta,[Hs]:na,[Qo]:Qo,[ia]:ea,[sa]:sa,[na]:Hs},si=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fu=1234567,Sr=Math.PI/180,Xs=180/Math.PI;function ts(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]+"-"+pn[e&255]+pn[e>>8&255]+"-"+pn[e>>16&15|64]+pn[e>>24&255]+"-"+pn[t&63|128]+pn[t>>8&255]+"-"+pn[t>>16&255]+pn[t>>24&255]+pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]).toLowerCase()}function at(n,e,t){return Math.max(e,Math.min(t,n))}function jc(n,e){return(n%e+e)%e}function yp(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function vp(n,e,t){return n!==e?(t-n)/(e-n):0}function wr(n,e,t){return(1-t)*n+t*e}function bp(n,e,t,i){return wr(n,e,1-Math.exp(-t*i))}function Mp(n,e=1){return e-Math.abs(jc(n,e*2)-e)}function Sp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function wp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Tp(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Ep(n,e){return n+Math.random()*(e-n)}function Ap(n){return n*(.5-Math.random())}function Cp(n){n!==void 0&&(fu=n);let e=fu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Rp(n){return n*Sr}function Pp(n){return n*Xs}function Ip(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Dp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Qc(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Np(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),d=o((e-i)/2),f=r((i-e)/2),x=o((i-e)/2);switch(s){case"XYX":n.set(a*h,l*u,l*d,a*c);break;case"YZY":n.set(l*d,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*d,a*h,a*c);break;case"XZX":n.set(a*h,l*x,l*f,a*c);break;case"YXY":n.set(l*f,a*h,l*x,a*c);break;case"ZYZ":n.set(l*x,l*f,a*h,a*c);break;default:Oe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function gl(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function eh(n,e){if(e.constructor===Float32Array)return n;let t=gl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function th(n,e){if(e.constructor===Float32Array)return n;let t=gl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var nh={DEG2RAD:Sr,RAD2DEG:Xs,generateUUID:ts,clamp:at,euclideanModulo:jc,mapLinear:yp,inverseLerp:vp,lerp:wr,damp:bp,pingpong:Mp,smoothstep:Sp,smootherstep:wp,randInt:Tp,randFloat:Ep,randFloatSpread:Ap,seededRandom:Cp,degToRad:Rp,radToDeg:Pp,isPowerOfTwo:Ip,ceilPowerOfTwo:Dp,floorPowerOfTwo:Qc,setQuaternionFromProperEuler:Np,normalize:th,denormalize:eh},ah=class ah{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ah.prototype.isVector2=!0;var ke=ah,ri=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],f=r[o+1],x=r[o+2],v=r[o+3];if(u!==v||l!==d||c!==f||h!==x){let m=l*d+c*f+h*x+u*v;m<0&&(d=-d,f=-f,x=-x,v=-v,m=-m);let p=1-a;if(m<.9995){let b=Math.acos(m),I=Math.sin(b);p=Math.sin(p*b)/I,a=Math.sin(a*b)/I,l=l*p+d*a,c=c*p+f*a,h=h*p+x*a,u=u*p+v*a}else{l=l*p+d*a,c=c*p+f*a,h=h*p+x*a,u=u*p+v*a;let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],x=r[o+3];return e[t]=a*x+h*u+l*f-c*d,e[t+1]=l*x+h*d+c*u-a*f,e[t+2]=c*x+h*f+a*d-l*u,e[t+3]=h*x-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),f=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u-d*f*x;break;case"YXZ":this._x=d*h*u+c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u+d*f*x;break;case"ZXY":this._x=d*h*u-c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u-d*f*x;break;case"ZYX":this._x=d*h*u-c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u+d*f*x;break;case"YZX":this._x=d*h*u+c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u-d*f*x;break;case"XZY":this._x=d*h*u-c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u+d*f*x;break;default:Oe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},lh=class lh{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Kl.copy(this).projectOnVector(e),this.sub(Kl)}reflect(e){return this.sub(Kl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};lh.prototype.isVector3=!0;var V=lh,Kl=new V,pu=new ri,ch=class ch{constructor(e,t,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],x=i[8],v=s[0],m=s[3],p=s[6],b=s[1],I=s[4],M=s[7],P=s[2],T=s[5],g=s[8];return r[0]=o*v+a*b+l*P,r[3]=o*m+a*I+l*T,r[6]=o*p+a*M+l*g,r[1]=c*v+h*b+u*P,r[4]=c*m+h*I+u*T,r[7]=c*p+h*M+u*g,r[2]=d*v+f*b+x*P,r[5]=d*m+f*I+x*T,r[8]=d*p+f*M+x*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,x=t*u+i*d+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return e[0]=u*v,e[1]=(s*c-h*i)*v,e[2]=(a*i-s*o)*v,e[3]=d*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=f*v,e[7]=(i*l-c*t)*v,e[8]=(o*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Mr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jl.makeScale(e,t)),this}rotate(e){return Mr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jl.makeRotation(-e)),this}translate(e,t){return Mr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};ch.prototype.isMatrix3=!0;var Ge=ch,jl=new Ge,mu=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gu=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lp(){let n={enabled:!0,workingColorSpace:hs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ft&&(s.r=Si(s.r),s.g=Si(s.g),s.b=Si(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ft&&(s.r=ks(s.r),s.g=ks(s.g),s.b=ks(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Di?Er:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[hs]:{primaries:e,whitePoint:i,transfer:Er,toXYZ:mu,fromXYZ:gu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Pn},outputColorSpaceConfig:{drawingBufferColorSpace:Pn}},[Pn]:{primaries:e,whitePoint:i,transfer:ft,toXYZ:mu,fromXYZ:gu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Pn}}}),n}var it=Lp();function Si(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ks(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ss,aa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ss===void 0&&(Ss=Ar("canvas")),Ss.width=e.width,Ss.height=e.height;let s=Ss.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ss}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ar("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Si(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Si(t[i]/255)*255):t[i]=Si(t[i]);return{data:t,width:e.width,height:e.height}}else return Oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Up=0,qs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=ts(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ql(s[o].image)):r.push(Ql(s[o]))}else r=Ql(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Ql(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?aa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Oe("Texture: Unable to serialize Texture."),{})}var Fp=0,ec=new V,bn=class n extends si{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ii,s=ii,r=cn,o=Pi,a=$n,l=An,c=n.DEFAULT_ANISOTROPY,h=Di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=ts(),this.name="",this.source=new qs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ke(0,0),this.repeat=new ke(1,1),this.center=new ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ec).x}get height(){return this.source.getSize(ec).y}get depth(){return this.source.getSize(ec).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Oe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Oe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==zc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Gs:e.x=e.x-Math.floor(e.x);break;case ii:e.x=e.x<0?0:1;break;case ra:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Gs:e.y=e.y-Math.floor(e.y);break;case ii:e.y=e.y<0?0:1;break;case ra:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=zc;bn.DEFAULT_ANISOTROPY=1;var hh=class hh{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],x=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(x+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let I=(c+1)/2,M=(f+1)/2,P=(p+1)/2,T=(h+d)/4,g=(u+v)/4,S=(x+m)/4;return I>M&&I>P?I<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(I),s=T/i,r=g/i):M>P?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=T/s,r=S/s):P<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),i=g/r,s=S/r),this.set(i,s,r,t),this}let b=Math.sqrt((m-x)*(m-x)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(m-x)/b,this.y=(u-v)/b,this.z=(d-h)/b,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};hh.prototype.isVector4=!0;var Rt=hh,la=class extends si{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new bn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new qs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mn=class extends la{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Rr=class extends bn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ca=class extends bn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ca=class Ca{constructor(e,t,i,s,r,o,a,l,c,h,u,d,f,x,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,u,d,f,x,v,m)}set(e,t,i,s,r,o,a,l,c,h,u,d,f,x,v,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=x,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ca().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/ws.setFromMatrixColumn(e,0).length(),r=1/ws.setFromMatrixColumn(e,1).length(),o=1/ws.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,x=a*h,v=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+x*c,t[5]=d-v*c,t[9]=-a*l,t[2]=v-d*c,t[6]=x+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,x=c*h,v=c*u;t[0]=d+v*a,t[4]=x*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-x,t[6]=v+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,x=c*h,v=c*u;t[0]=d-v*a,t[4]=-o*u,t[8]=x+f*a,t[1]=f+x*a,t[5]=o*h,t[9]=v-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,x=a*h,v=a*u;t[0]=l*h,t[4]=x*c-f,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=f*c-x,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,x=a*l,v=a*c;t[0]=l*h,t[4]=v-d*u,t[8]=x*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+x,t[10]=d-v*u}else if(e.order==="XZY"){let d=o*l,f=o*c,x=a*l,v=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=o*h,t[9]=f*u-x,t[2]=x*u-f,t[6]=a*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Op,e,Bp)}lookAt(e,t,i){let s=this.elements;return Cn.subVectors(e,t),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),Gi.crossVectors(i,Cn),Gi.lengthSq()===0&&(Math.abs(i.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),Gi.crossVectors(i,Cn)),Gi.normalize(),Ao.crossVectors(Cn,Gi),s[0]=Gi.x,s[4]=Ao.x,s[8]=Cn.x,s[1]=Gi.y,s[5]=Ao.y,s[9]=Cn.y,s[2]=Gi.z,s[6]=Ao.z,s[10]=Cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],x=i[2],v=i[6],m=i[10],p=i[14],b=i[3],I=i[7],M=i[11],P=i[15],T=s[0],g=s[4],S=s[8],C=s[12],E=s[1],L=s[5],D=s[9],k=s[13],R=s[2],W=s[6],Y=s[10],U=s[14],H=s[3],G=s[7],J=s[11],te=s[15];return r[0]=o*T+a*E+l*R+c*H,r[4]=o*g+a*L+l*W+c*G,r[8]=o*S+a*D+l*Y+c*J,r[12]=o*C+a*k+l*U+c*te,r[1]=h*T+u*E+d*R+f*H,r[5]=h*g+u*L+d*W+f*G,r[9]=h*S+u*D+d*Y+f*J,r[13]=h*C+u*k+d*U+f*te,r[2]=x*T+v*E+m*R+p*H,r[6]=x*g+v*L+m*W+p*G,r[10]=x*S+v*D+m*Y+p*J,r[14]=x*C+v*k+m*U+p*te,r[3]=b*T+I*E+M*R+P*H,r[7]=b*g+I*L+M*W+P*G,r[11]=b*S+I*D+M*Y+P*J,r[15]=b*C+I*k+M*U+P*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],x=e[3],v=e[7],m=e[11],p=e[15],b=l*f-c*d,I=a*f-c*u,M=a*d-l*u,P=o*f-c*h,T=o*d-l*h,g=o*u-a*h;return t*(v*b-m*I+p*M)-i*(x*b-m*P+p*T)+s*(x*I-v*P+p*g)-r*(x*M-v*T+m*g)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],x=e[12],v=e[13],m=e[14],p=e[15],b=t*a-i*o,I=t*l-s*o,M=t*c-r*o,P=i*l-s*a,T=i*c-r*a,g=s*c-r*l,S=h*v-u*x,C=h*m-d*x,E=h*p-f*x,L=u*m-d*v,D=u*p-f*v,k=d*p-f*m,R=b*k-I*D+M*L+P*E-T*C+g*S;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/R;return e[0]=(a*k-l*D+c*L)*W,e[1]=(s*D-i*k-r*L)*W,e[2]=(v*g-m*T+p*P)*W,e[3]=(d*T-u*g-f*P)*W,e[4]=(l*E-o*k-c*C)*W,e[5]=(t*k-s*E+r*C)*W,e[6]=(m*M-x*g-p*I)*W,e[7]=(h*g-d*M+f*I)*W,e[8]=(o*D-a*E+c*S)*W,e[9]=(i*E-t*D-r*S)*W,e[10]=(x*T-v*M+p*b)*W,e[11]=(u*M-h*T-f*b)*W,e[12]=(a*C-o*L-l*S)*W,e[13]=(t*L-i*C+s*S)*W,e[14]=(v*I-x*P-m*b)*W,e[15]=(h*P-u*I+d*b)*W,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,x=r*u,v=o*h,m=o*u,p=a*u,b=l*c,I=l*h,M=l*u,P=i.x,T=i.y,g=i.z;return s[0]=(1-(v+p))*P,s[1]=(f+M)*P,s[2]=(x-I)*P,s[3]=0,s[4]=(f-M)*T,s[5]=(1-(d+p))*T,s[6]=(m+b)*T,s[7]=0,s[8]=(x+I)*g,s[9]=(m-b)*g,s[10]=(1-(d+v))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=ws.set(s[0],s[1],s[2]).length(),a=ws.set(s[4],s[5],s[6]).length(),l=ws.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Hn.copy(this);let c=1/o,h=1/a,u=1/l;return Hn.elements[0]*=c,Hn.elements[1]*=c,Hn.elements[2]*=c,Hn.elements[4]*=h,Hn.elements[5]*=h,Hn.elements[6]*=h,Hn.elements[8]*=u,Hn.elements[9]*=u,Hn.elements[10]*=u,t.setFromRotationMatrix(Hn),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,s,r,o,a=Bn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s),x,v;if(l)x=r/(o-r),v=o*r/(o-r);else if(a===Bn)x=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Vs)x=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Bn,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s),x,v;if(l)x=1/(o-r),v=o/(o-r);else if(a===Bn)x=-2/(o-r),v=-(o+r)/(o-r);else if(a===Vs)x=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Ca.prototype.isMatrix4=!0;var gt=Ca,ws=new V,Hn=new gt,Op=new V(0,0,0),Bp=new V(1,1,1),Gi=new V,Ao=new V,Cn=new V,xu=new gt,_u=new ri,Ti=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-at(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(at(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-at(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return xu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _u.setFromEuler(this),this.setFromQuaternion(_u,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ti.DEFAULT_ORDER="XYZ";var Ys=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},zp=0,yu=new V,Ts=new ri,xi=new gt,Co=new V,mr=new V,kp=new V,Hp=new ri,vu=new V(1,0,0),bu=new V(0,1,0),Mu=new V(0,0,1),Su={type:"added"},Gp={type:"removed"},Es={type:"childadded",child:null},tc={type:"childremoved",child:null},$t=class n extends si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new V,t=new Ti,i=new ri,s=new V(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new gt},normalMatrix:{value:new Ge}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ys,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ts.setFromAxisAngle(e,t),this.quaternion.multiply(Ts),this}rotateOnWorldAxis(e,t){return Ts.setFromAxisAngle(e,t),this.quaternion.premultiply(Ts),this}rotateX(e){return this.rotateOnAxis(vu,e)}rotateY(e){return this.rotateOnAxis(bu,e)}rotateZ(e){return this.rotateOnAxis(Mu,e)}translateOnAxis(e,t){return yu.copy(e).applyQuaternion(this.quaternion),this.position.add(yu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vu,e)}translateY(e){return this.translateOnAxis(bu,e)}translateZ(e){return this.translateOnAxis(Mu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Co.copy(e):Co.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(mr,Co,this.up):xi.lookAt(Co,mr,this.up),this.quaternion.setFromRotationMatrix(xi),s&&(xi.extractRotation(s.matrixWorld),Ts.setFromRotationMatrix(xi),this.quaternion.premultiply(Ts.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Su),Es.child=e,this.dispatchEvent(Es),Es.child=null):ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Gp),tc.child=e,this.dispatchEvent(tc),tc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Su),Es.child=e,this.dispatchEvent(Es),Es.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,e,kp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,Hp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),x=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),x.length>0&&(i.nodes=x)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};$t.DEFAULT_UP=new V(0,1,0);$t.DEFAULT_MATRIX_AUTO_UPDATE=!0;$t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Vt=class extends $t{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vp={type:"move"},Zs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,x=.005;c.inputState.pinching&&d>f+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Vp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Vt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Sd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vi={h:0,s:0,l:0},Ro={h:0,s:0,l:0};function nc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ke=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=i,it.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=it.workingColorSpace){if(e=jc(e,1),t=at(t,0,1),i=at(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=nc(o,r,e+1/3),this.g=nc(o,r,e),this.b=nc(o,r,e-1/3)}return it.colorSpaceToWorking(this,s),this}setStyle(e,t=Pn){function i(r){r!==void 0&&parseFloat(r)<1&&Oe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Oe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Oe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pn){let i=Sd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Oe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Si(e.r),this.g=Si(e.g),this.b=Si(e.b),this}copyLinearToSRGB(e){return this.r=ks(e.r),this.g=ks(e.g),this.b=ks(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pn){return it.workingToColorSpace(mn.copy(this),e),Math.round(at(mn.r*255,0,255))*65536+Math.round(at(mn.g*255,0,255))*256+Math.round(at(mn.b*255,0,255))}getHexString(e=Pn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(mn.copy(this),t);let i=mn.r,s=mn.g,r=mn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(mn.copy(this),t),e.r=mn.r,e.g=mn.g,e.b=mn.b,e}getStyle(e=Pn){it.workingToColorSpace(mn.copy(this),e);let t=mn.r,i=mn.g,s=mn.b;return e!==Pn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Vi),this.setHSL(Vi.h+e,Vi.s+t,Vi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Vi),e.getHSL(Ro);let i=wr(Vi.h,Ro.h,t),s=wr(Vi.s,Ro.s,t),r=wr(Vi.l,Ro.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new Ke;Ke.NAMES=Sd;var Pr=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ke(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ir=class extends $t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ti,this.environmentIntensity=1,this.environmentRotation=new Ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Gn=new V,_i=new V,ic=new V,yi=new V,As=new V,Cs=new V,wu=new V,sc=new V,rc=new V,oc=new V,ac=new Rt,lc=new Rt,cc=new Rt,Mi=class n{constructor(e=new V,t=new V,i=new V){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Gn.subVectors(e,t),s.cross(Gn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Gn.subVectors(s,t),_i.subVectors(i,t),ic.subVectors(e,t);let o=Gn.dot(Gn),a=Gn.dot(_i),l=Gn.dot(ic),c=_i.dot(_i),h=_i.dot(ic),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,x=(o*h-a*l)*d;return r.set(1-f-x,x,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,yi.x),l.addScaledVector(o,yi.y),l.addScaledVector(a,yi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return ac.setScalar(0),lc.setScalar(0),cc.setScalar(0),ac.fromBufferAttribute(e,t),lc.fromBufferAttribute(e,i),cc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ac,r.x),o.addScaledVector(lc,r.y),o.addScaledVector(cc,r.z),o}static isFrontFacing(e,t,i,s){return Gn.subVectors(i,t),_i.subVectors(e,t),Gn.cross(_i).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gn.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),Gn.cross(_i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;As.subVectors(s,i),Cs.subVectors(r,i),sc.subVectors(e,i);let l=As.dot(sc),c=Cs.dot(sc);if(l<=0&&c<=0)return t.copy(i);rc.subVectors(e,s);let h=As.dot(rc),u=Cs.dot(rc);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(i).addScaledVector(As,o);oc.subVectors(e,r);let f=As.dot(oc),x=Cs.dot(oc);if(x>=0&&f<=x)return t.copy(r);let v=f*c-l*x;if(v<=0&&c>=0&&x<=0)return a=c/(c-x),t.copy(i).addScaledVector(Cs,a);let m=h*x-f*u;if(m<=0&&u-h>=0&&f-x>=0)return wu.subVectors(r,s),a=(u-h)/(u-h+(f-x)),t.copy(s).addScaledVector(wu,a);let p=1/(m+v+d);return o=v*p,a=d*p,t.copy(i).addScaledVector(As,o).addScaledVector(Cs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},qn=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Vn):Vn.fromBufferAttribute(r,o),Vn.applyMatrix4(e.matrixWorld),this.expandByPoint(Vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Po.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Po.copy(i.boundingBox)),Po.applyMatrix4(e.matrixWorld),this.union(Po)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Vn),Vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(gr),Io.subVectors(this.max,gr),Rs.subVectors(e.a,gr),Ps.subVectors(e.b,gr),Is.subVectors(e.c,gr),Wi.subVectors(Ps,Rs),Xi.subVectors(Is,Ps),os.subVectors(Rs,Is);let t=[0,-Wi.z,Wi.y,0,-Xi.z,Xi.y,0,-os.z,os.y,Wi.z,0,-Wi.x,Xi.z,0,-Xi.x,os.z,0,-os.x,-Wi.y,Wi.x,0,-Xi.y,Xi.x,0,-os.y,os.x,0];return!hc(t,Rs,Ps,Is,Io)||(t=[1,0,0,0,1,0,0,0,1],!hc(t,Rs,Ps,Is,Io))?!1:(Do.crossVectors(Wi,Xi),t=[Do.x,Do.y,Do.z],hc(t,Rs,Ps,Is,Io))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},vi=[new V,new V,new V,new V,new V,new V,new V,new V],Vn=new V,Po=new qn,Rs=new V,Ps=new V,Is=new V,Wi=new V,Xi=new V,os=new V,gr=new V,Io=new V,Do=new V,as=new V;function hc(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){as.fromArray(n,r);let a=s.x*Math.abs(as.x)+s.y*Math.abs(as.y)+s.z*Math.abs(as.z),l=e.dot(as),c=t.dot(as),h=i.dot(as);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Gt=new V,No=new ke,Wp=0,Xn=class extends si{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=$c,this.updateRanges=[],this.gpuType=Zn,this.version=0,this._normalizationScale=e!==void 0?gl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)No.fromBufferAttribute(this,t),No.applyMatrix3(e),this.setXY(t,No.x,No.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):eh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):th(e,this.array)}};var Dr=class extends Xn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Nr=class extends Xn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var yt=class extends Xn{constructor(e,t,i){super(new Float32Array(e),t,i)}},Xp=new qn,xr=new V,uc=new V,Js=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Xp.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xr.subVectors(e,this.center);let t=xr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(xr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(uc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xr.copy(e.center).add(uc)),this.expandByPoint(xr.copy(e.center).sub(uc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},qp=0,On=new gt,dc=new $t,Ds=new V,Rn=new qn,_r=new qn,rn=new V,En=class n extends si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=ts(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(xp(e)?Nr:Dr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ge().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return On.makeRotationFromQuaternion(e),this.applyMatrix4(On),this}rotateX(e){return On.makeRotationX(e),this.applyMatrix4(On),this}rotateY(e){return On.makeRotationY(e),this.applyMatrix4(On),this}rotateZ(e){return On.makeRotationZ(e),this.applyMatrix4(On),this}translate(e,t,i){return On.makeTranslation(e,t,i),this.applyMatrix4(On),this}scale(e,t,i){return On.makeScale(e,t,i),this.applyMatrix4(On),this}lookAt(e){return dc.lookAt(e),dc.updateMatrix(),this.applyMatrix4(dc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ds).negate(),this.translate(Ds.x,Ds.y,Ds.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new yt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Js);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let i=this.boundingSphere.center;if(Rn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];_r.setFromBufferAttribute(a),this.morphTargetsRelative?(rn.addVectors(Rn.min,_r.min),Rn.expandByPoint(rn),rn.addVectors(Rn.max,_r.max),Rn.expandByPoint(rn)):(Rn.expandByPoint(_r.min),Rn.expandByPoint(_r.max))}Rn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)rn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(rn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)rn.fromBufferAttribute(a,c),l&&(Ds.fromBufferAttribute(e,c),rn.add(Ds)),s=Math.max(s,i.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Xn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)a[C]=new V,l[C]=new V;let h=new V,u=new V,d=new V,f=new ke,x=new ke,v=new ke,m=new V,p=new V;function b(C,E,L){c[C]=c[E]=c[L]=1,h.fromBufferAttribute(i,C),u.fromBufferAttribute(i,E),d.fromBufferAttribute(i,L),f.fromBufferAttribute(r,C),x.fromBufferAttribute(r,E),v.fromBufferAttribute(r,L),u.sub(h),d.sub(h),x.sub(f),v.sub(f);let D=1/(x.x*v.y-v.x*x.y);isFinite(D)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(d,-x.y).multiplyScalar(D),p.copy(d).multiplyScalar(x.x).addScaledVector(u,-v.x).multiplyScalar(D),a[C].add(m),a[E].add(m),a[L].add(m),l[C].add(p),l[E].add(p),l[L].add(p))}let I=this.groups;I.length===0&&(I=[{start:0,count:e.count}]);for(let C=0,E=I.length;C<E;++C){let L=I[C],D=L.start,k=L.count;for(let R=D,W=D+k;R<W;R+=3)b(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let M=new V,P=new V,T=new V,g=new V;function S(C){T.fromBufferAttribute(s,C),g.copy(T);let E=a[C];M.copy(E),M.sub(T.multiplyScalar(T.dot(E))).normalize(),P.crossVectors(g,E);let D=P.dot(l[C])<0?-1:1;o.setXYZW(C,M.x,M.y,M.z,D)}for(let C=0,E=i.count;C<E;++C)c[C]&&S(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Xn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new V,r=new V,o=new V,a=new V,l=new V,c=new V,h=new V,u=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let x=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,x),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)rn.fromBufferAttribute(e,t),rn.normalize(),e.setXYZ(t,rn.x,rn.y,rn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,x=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let p=0;p<h;p++)d[x++]=c[f++]}return new Xn(d,h,u)}if(this.index===null)return Oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ha=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=$c,this.updateRanges=[],this.version=0,this.uuid=ts()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Tu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Tu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Tu(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=ts()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var yn=new V,Lr=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?gl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)yn.fromBufferAttribute(this,t),yn.applyMatrix4(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)yn.fromBufferAttribute(this,t),yn.applyNormalMatrix(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)yn.fromBufferAttribute(this,t),yn.transformDirection(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Cr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Xn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Cr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):eh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):th(e,this.data.array)}},fc=new V,Yp=new V,Zp=new Ge,Wn=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=fc.subVectors(i,t).cross(Yp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(fc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Zp.getNormalMatrix(e),s=this.coplanarPoint(fc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Jp=0,Ei=class extends si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=ts(),this.name="",this.type="Material",this.blending=ir,this.side=Qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pc,this.blendDst=Ic,this.blendEquation=ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=Hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ko,this.stencilZFail=Ko,this.stencilZPass=Ko,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Oe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Oe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Wn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ke().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ke().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},$s=class extends Ei{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ns,yr=new V,Ls=new V,Us=new V,Fs=new ke,vr=new ke,wd=new gt,Lo=new V,br=new V,Uo=new V,Eu=new ke,pc=new ke,Au=new ke,Ur=class extends $t{constructor(e=new $s){if(super(),this.isSprite=!0,this.type="Sprite",Ns===void 0){Ns=new En;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ha(t,5);Ns.setIndex([0,1,2,0,2,3]),Ns.setAttribute("position",new Lr(i,3,0,!1)),Ns.setAttribute("uv",new Lr(i,2,3,!1))}this.geometry=Ns,this.material=e,this.center=new ke(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ze('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ls.setFromMatrixScale(this.matrixWorld),wd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Us.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ls.multiplyScalar(-Us.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Fo(Lo.set(-.5,-.5,0),Us,o,Ls,s,r),Fo(br.set(.5,-.5,0),Us,o,Ls,s,r),Fo(Uo.set(.5,.5,0),Us,o,Ls,s,r),Eu.set(0,0),pc.set(1,0),Au.set(1,1);let a=e.ray.intersectTriangle(Lo,br,Uo,!1,yr);if(a===null&&(Fo(br.set(-.5,.5,0),Us,o,Ls,s,r),pc.set(0,1),a=e.ray.intersectTriangle(Lo,Uo,br,!1,yr),a===null))return;let l=e.ray.origin.distanceTo(yr);l<e.near||l>e.far||t.push({distance:l,point:yr.clone(),uv:Mi.getInterpolation(yr,Lo,br,Uo,Eu,pc,Au,new ke),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Fo(n,e,t,i,s,r){Fs.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(vr.x=r*Fs.x-s*Fs.y,vr.y=s*Fs.x+r*Fs.y):vr.copy(Fs),n.copy(e),n.x+=vr.x,n.y+=vr.y,n.applyMatrix4(wd)}var bi=new V,mc=new V,Oo=new V,Bo=new V,Fr=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bi.copy(this.origin).addScaledVector(this.direction,t),bi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){mc.copy(e).add(t).multiplyScalar(.5),Oo.copy(t).sub(e).normalize(),Bo.copy(this.origin).sub(mc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Oo),a=Bo.dot(this.direction),l=-Bo.dot(Oo),c=Bo.lengthSq(),h=Math.abs(1-o*o),u,d,f,x;if(h>0)if(u=o*l-a,d=o*a-l,x=r*h,u>=0)if(d>=-x)if(d<=x){let v=1/h;u*=v,d*=v,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-x?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=x?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(mc).addScaledVector(Oo,d),f}intersectSphere(e,t){if(e.radius<0)return null;bi.subVectors(e.center,this.origin);let i=bi.dot(this.direction),s=bi.dot(bi)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,bi)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,d=e.y-o.y,f=e.z-o.z,x=t.x-o.x,v=t.y-o.y,m=t.z-o.z,p=i.x-o.x,b=i.y-o.y,I=i.z-o.z,M=Math.abs(l),P=Math.abs(c),T=Math.abs(h),g,S,C,E,L,D,k,R,W,Y,U,H;if(M>=P&&M>=T?(C=l,D=u,W=x,H=p,l>=0?(g=c,S=h,E=d,L=f,k=v,R=m,Y=b,U=I):(g=h,S=c,E=f,L=d,k=m,R=v,Y=I,U=b)):P>=T?(C=c,D=d,W=v,H=b,c>=0?(g=h,S=l,E=f,L=u,k=m,R=x,Y=I,U=p):(g=l,S=h,E=u,L=f,k=x,R=m,Y=p,U=I)):(C=h,D=f,W=m,H=I,h>=0?(g=l,S=c,E=u,L=d,k=x,R=v,Y=p,U=b):(g=c,S=l,E=d,L=u,k=v,R=x,Y=b,U=p)),C===0)return null;let G=g/C,J=S/C,te=1/C,oe=E-G*D,be=L-J*D,Q=k-G*W,ue=R-J*W,Se=Y-G*H,Le=U-J*H,Me=Se*ue-Le*Q,He=oe*Le-be*Se,It=Q*be-ue*oe;if(s){if(Me<0||He<0||It<0)return null}else if((Me<0||He<0||It<0)&&(Me>0||He>0||It>0))return null;let Be=Me+He+It;if(Be===0)return null;let pt=te*(Me*D+He*W+It*H);return(Be>0?pt<0:pt>0)?null:this.at(pt/Be,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ft=class extends Ei{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.combine=Ra,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Cu=new gt,ls=new Fr,zo=new Js,Ru=new V,ko=new V,Ho=new V,Go=new V,gc=new V,Vo=new V,Pu=new V,Wo=new V,lt=class extends $t{constructor(e=new En,t=new Ft){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Vo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(gc.fromBufferAttribute(u,e),o?Vo.addScaledVector(gc,h):Vo.addScaledVector(gc.sub(t),h))}t.add(Vo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),zo.copy(i.boundingSphere),zo.applyMatrix4(r),ls.copy(e.ray).recast(e.near),!(zo.containsPoint(ls.origin)===!1&&(ls.intersectSphere(zo,Ru)===null||ls.origin.distanceToSquared(Ru)>(e.far-e.near)**2))&&(Cu.copy(r).invert(),ls.copy(e.ray).applyMatrix4(Cu),!(i.boundingBox!==null&&ls.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ls)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,v=d.length;x<v;x++){let m=d[x],p=o[m.materialIndex],b=Math.max(m.start,f.start),I=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let M=b,P=I;M<P;M+=3){let T=a.getX(M),g=a.getX(M+1),S=a.getX(M+2);s=Xo(this,p,e,i,c,h,u,T,g,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=x,p=v;m<p;m+=3){let b=a.getX(m),I=a.getX(m+1),M=a.getX(m+2);s=Xo(this,o,e,i,c,h,u,b,I,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,v=d.length;x<v;x++){let m=d[x],p=o[m.materialIndex],b=Math.max(m.start,f.start),I=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=b,P=I;M<P;M+=3){let T=M,g=M+1,S=M+2;s=Xo(this,p,e,i,c,h,u,T,g,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=x,p=v;m<p;m+=3){let b=m,I=m+1,M=m+2;s=Xo(this,o,e,i,c,h,u,b,I,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function $p(n,e,t,i,s,r,o,a){let l;if(e.side===Kt?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Qi,a),l===null)return null;Wo.copy(a),Wo.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Wo);return c<t.near||c>t.far?null:{distance:c,point:Wo.clone(),object:n}}function Xo(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,ko),n.getVertexPosition(l,Ho),n.getVertexPosition(c,Go);let h=$p(n,e,t,i,ko,Ho,Go,Pu);if(h){let u=new V;Mi.getBarycoord(Pu,ko,Ho,Go,u),s&&(h.uv=Mi.getInterpolatedAttribute(s,a,l,c,u,new ke)),r&&(h.uv1=Mi.getInterpolatedAttribute(r,a,l,c,u,new ke)),o&&(h.normal=Mi.getInterpolatedAttribute(o,a,l,c,u,new V),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new V,materialIndex:0};Mi.getNormal(ko,Ho,Go,d.normal),h.face=d,h.barycoord=u}return h}var ua=class extends bn{constructor(e=null,t=1,i=1,s,r,o,a,l,c=on,h=on,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var cs=new Js,Kp=new ke(.5,.5),qo=new V,Yi=class{constructor(e=new Wn,t=new Wn,i=new Wn,s=new Wn,r=new Wn,o=new Wn){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Bn,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],x=r[8],v=r[9],m=r[10],p=r[11],b=r[12],I=r[13],M=r[14],P=r[15];if(s[0].setComponents(c-o,f-h,p-x,P-b).normalize(),s[1].setComponents(c+o,f+h,p+x,P+b).normalize(),s[2].setComponents(c+a,f+u,p+v,P+I).normalize(),s[3].setComponents(c-a,f-u,p-v,P-I).normalize(),i)s[4].setComponents(l,d,m,M).normalize(),s[5].setComponents(c-l,f-d,p-m,P-M).normalize();else if(s[4].setComponents(c-l,f-d,p-m,P-M).normalize(),t===Bn)s[5].setComponents(c+l,f+d,p+m,P+M).normalize();else if(t===Vs)s[5].setComponents(l,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),cs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),cs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(cs)}intersectsSprite(e){cs.center.set(0,0,0);let t=Kp.distanceTo(e.center);return cs.radius=.7071067811865476+t,cs.applyMatrix4(e.matrixWorld),this.intersectsSphere(cs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(qo.x=s.normal.x>0?e.max.x:e.min.x,qo.y=s.normal.y>0?e.max.y:e.min.y,qo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(qo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Iu=new gt,da=class n{constructor(){this.coordinateSystem=Bn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Iu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Yi),i[s].setFromProjectionMatrix(Iu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Yi),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Or=class extends bn{constructor(e=[],t=fs,i,s,r,o,a,l,c,h){super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ai=class extends bn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ci=class extends bn{constructor(e,t,i=Yn,s,r,o,a=on,l=on,c,h=wi,u=1){if(h!==wi&&h!==Ii)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new qs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Br=class extends Ci{constructor(e,t=Yn,i=fs,s,r,o=on,a=on,l,c=wi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},zr=class extends bn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},oi=class n extends En{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;x("z","y","x",-1,-1,i,t,e,o,r,0),x("z","y","x",1,-1,i,t,-e,o,r,1),x("x","z","y",1,1,e,i,t,s,o,2),x("x","z","y",1,-1,e,i,-t,s,o,3),x("x","y","z",1,-1,e,t,i,s,r,4),x("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new yt(c,3)),this.setAttribute("normal",new yt(h,3)),this.setAttribute("uv",new yt(u,2));function x(v,m,p,b,I,M,P,T,g,S,C){let E=M/g,L=P/S,D=M/2,k=P/2,R=T/2,W=g+1,Y=S+1,U=0,H=0,G=new V;for(let J=0;J<Y;J++){let te=J*L-k;for(let oe=0;oe<W;oe++){let be=oe*E-D;G[v]=be*b,G[m]=te*I,G[p]=R,c.push(G.x,G.y,G.z),G[v]=0,G[m]=0,G[p]=T>0?1:-1,h.push(G.x,G.y,G.z),u.push(oe/g),u.push(1-J/S),U+=1}}for(let J=0;J<S;J++)for(let te=0;te<g;te++){let oe=d+te+W*J,be=d+te+W*(J+1),Q=d+(te+1)+W*(J+1),ue=d+(te+1)+W*J;l.push(oe,be,ue),l.push(be,Q,ue),H+=6}a.addGroup(f,H,C),f+=H,d+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Ks=class n extends En{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,x=i*2+r,v=s+1,m=new V,p=new V;for(let b=0;b<=x;b++){let I=0,M=0,P=0,T=0;if(b<=i){let C=b/i,E=C*Math.PI/2;M=-h-e*Math.cos(E),P=e*Math.sin(E),T=-e*Math.cos(E),I=C*u}else if(b<=i+r){let C=(b-i)/r;M=-h+C*t,P=e,T=0,I=u+C*d}else{let C=(b-i-r)/i,E=C*Math.PI/2;M=h+e*Math.sin(E),P=e*Math.cos(E),T=e*Math.sin(E),I=u+d+C*u}let g=Math.max(0,Math.min(1,I/f)),S=0;b===0?S=.5/s:b===x&&(S=-.5/s);for(let C=0;C<=s;C++){let E=C/s,L=E*Math.PI*2,D=Math.sin(L),k=Math.cos(L);p.x=-P*k,p.y=M,p.z=P*D,a.push(p.x,p.y,p.z),m.set(-P*k,T,P*D),m.normalize(),l.push(m.x,m.y,m.z),c.push(E+S,g)}if(b>0){let C=(b-1)*v;for(let E=0;E<s;E++){let L=C+E,D=C+E+1,k=b*v+E,R=b*v+E+1;o.push(L,D,k),o.push(D,R,k)}}}this.setIndex(o),this.setAttribute("position",new yt(a,3)),this.setAttribute("normal",new yt(l,3)),this.setAttribute("uv",new yt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}};var Zi=class n extends En{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],x=0,v=[],m=i/2,p=0;b(),o===!1&&(e>0&&I(!0),t>0&&I(!1)),this.setIndex(h),this.setAttribute("position",new yt(u,3)),this.setAttribute("normal",new yt(d,3)),this.setAttribute("uv",new yt(f,2));function b(){let M=new V,P=new V,T=0,g=(t-e)/i;for(let S=0;S<=r;S++){let C=[],E=S/r,L=E*(t-e)+e;for(let D=0;D<=s;D++){let k=D/s,R=k*l+a,W=Math.sin(R),Y=Math.cos(R);P.x=L*W,P.y=-E*i+m,P.z=L*Y,u.push(P.x,P.y,P.z),M.set(W,g,Y).normalize(),d.push(M.x,M.y,M.z),f.push(k,1-E),C.push(x++)}v.push(C)}for(let S=0;S<s;S++)for(let C=0;C<r;C++){let E=v[C][S],L=v[C+1][S],D=v[C+1][S+1],k=v[C][S+1];(e>0||C!==0)&&(h.push(E,L,k),T+=3),(t>0||C!==r-1)&&(h.push(L,D,k),T+=3)}c.addGroup(p,T,0),p+=T}function I(M){let P=x,T=new ke,g=new V,S=0,C=M===!0?e:t,E=M===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,m*E,0),d.push(0,E,0),f.push(.5,.5),x++;let L=x;for(let D=0;D<=s;D++){let R=D/s*l+a,W=Math.cos(R),Y=Math.sin(R);g.x=C*Y,g.y=m*E,g.z=C*W,u.push(g.x,g.y,g.z),d.push(0,E,0),T.x=W*.5+.5,T.y=Y*.5*E+.5,f.push(T.x,T.y),x++}for(let D=0;D<s;D++){let k=P+D,R=L+D;M===!0?h.push(R,R+1,k):h.push(R+1,R,k),S+=3}c.addGroup(p,S,M===!0?1:2),p+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},kr=class n extends Zi{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ji=class n extends En{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,f=[],x=[],v=[],m=[];for(let p=0;p<h;p++){let b=p*d-o;for(let I=0;I<c;I++){let M=I*u-r;x.push(M,-b,0),v.push(0,0,1),m.push(I/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<a;b++){let I=b+c*p,M=b+c*(p+1),P=b+1+c*(p+1),T=b+1+c*p;f.push(I,M,T),f.push(M,P,T)}this.setIndex(f),this.setAttribute("position",new yt(x,3)),this.setAttribute("normal",new yt(v,3)),this.setAttribute("uv",new yt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Hr=class n extends En{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,d=(t-e)/s,f=new V,x=new ke;for(let v=0;v<=s;v++){for(let m=0;m<=i;m++){let p=r+m/i*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),x.x=(f.x/t+1)/2,x.y=(f.y/t+1)/2,h.push(x.x,x.y)}u+=d}for(let v=0;v<s;v++){let m=v*(i+1);for(let p=0;p<i;p++){let b=p+m,I=b,M=b+i+1,P=b+i+2,T=b+1;a.push(I,M,T),a.push(M,P,T)}}this.setIndex(a),this.setAttribute("position",new yt(l,3)),this.setAttribute("normal",new yt(c,3)),this.setAttribute("uv",new yt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var In=class n extends En{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new V,d=new V,f=[],x=[],v=[],m=[];for(let p=0;p<=i;p++){let b=[],I=p/i,M=o+I*a,P=e*Math.cos(M),T=Math.sqrt(e*e-P*P),g=0;p===0&&o===0?g=.5/t:p===i&&l===Math.PI&&(g=-.5/t);for(let S=0;S<=t;S++){let C=S/t,E=s+C*r;u.x=-T*Math.cos(E),u.y=P,u.z=T*Math.sin(E),x.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(C+g,1-I),b.push(c++)}h.push(b)}for(let p=0;p<i;p++)for(let b=0;b<t;b++){let I=h[p][b+1],M=h[p][b],P=h[p+1][b],T=h[p+1][b+1];(p!==0||o>0)&&f.push(I,M,T),(p!==i-1||l<Math.PI)&&f.push(M,P,T)}this.setIndex(f),this.setAttribute("position",new yt(x,3)),this.setAttribute("normal",new yt(v,3)),this.setAttribute("uv",new yt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ri=class n extends En{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new V,f=new V,x=new V;for(let v=0;v<=i;v++){let m=o+v/i*a;for(let p=0;p<=s;p++){let b=p/s*r;f.x=(e+t*Math.cos(m))*Math.cos(b),f.y=(e+t*Math.cos(m))*Math.sin(b),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(b),d.y=e*Math.sin(b),x.subVectors(f,d).normalize(),h.push(x.x,x.y,x.z),u.push(p/s),u.push(v/i)}}for(let v=1;v<=i;v++)for(let m=1;m<=s;m++){let p=(s+1)*v+m-1,b=(s+1)*(v-1)+m-1,I=(s+1)*(v-1)+m,M=(s+1)*v+m;l.push(p,b,M),l.push(b,I,M)}this.setIndex(l),this.setAttribute("position",new yt(c,3)),this.setAttribute("normal",new yt(h,3)),this.setAttribute("uv",new yt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function ms(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Du(s))s.isRenderTargetTexture?(Oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Du(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function gn(n){let e={};for(let t=0;t<n.length;t++){let i=ms(n[t]);for(let s in i)e[s]=i[s]}return e}function Du(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function jp(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ih(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}var Td={clone:ms,merge:gn},Qp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,e0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ai=class extends Ei{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qp,this.fragmentShader=e0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ms(e.uniforms),this.uniformsGroups=jp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ke().setHex(s.value);break;case"v2":this.uniforms[i].value=new ke().fromArray(s.value);break;case"v3":this.uniforms[i].value=new V().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Rt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ge().fromArray(s.value);break;case"m4":this.uniforms[i].value=new gt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},fa=class extends ai{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Wt=class extends Ei{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ml,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.combine=Ra,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},pa=class extends Ei{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ud,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ma=class extends Ei{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Os(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Yo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var $i=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ga=class extends $i{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yc,endingEnd:yc}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case vc:r=e,a=2*t-i;break;case bc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case vc:o=e,l=2*i-t;break;case bc:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,x=(i-t)/(s-t),v=x*x,m=v*x,p=-d*m+2*d*v-d*x,b=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*x+1,I=(-1-f)*m+(1.5+f)*v+.5*x,M=f*m-f*v;for(let P=0;P!==a;++P)r[P]=p*o[h+P]+b*o[c+P]+I*o[l+P]+M*o[u+P];return r}},xa=class extends $i{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},_a=class extends $i{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ya=class extends $i{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let x=(i-t)/(s-t),v=1-x;for(let m=0;m!==a;++m)r[m]=o[c+m]*v+o[l+m]*x;return r}let d=a*2,f=e-1;for(let x=0;x!==a;++x){let v=o[c+x],m=o[l+x],p=f*d+x*2,b=u[p],I=u[p+1],M=e*d+x*2,P=h[M],T=h[M+1],g=n0(i,t,b,P,s);r[x]=Ed(g,v,I,T,m)}return r}};function Ed(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function t0(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function n0(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=Ed(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let l=t0(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Dn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Os(t,this.TimeBufferType),this.values=Os(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Os(e.times,Array),values:Os(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Yo(e.settings)&&(i.settings={inTangents:Os(e.settings.inTangents,Array),outTangents:Os(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new _a(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ga(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ya(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Tr:t=this.InterpolantFactoryMethodDiscrete;break;case oa:t=this.InterpolantFactoryMethodLinear;break;case $o:t=this.InterpolantFactoryMethodSmooth;break;case _c:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Oe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Tr;case this.InterpolantFactoryMethodLinear:return oa;case this.InterpolantFactoryMethodSmooth:return $o;case this.InterpolantFactoryMethodBezier:return _c}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Yo(this.settings)&&(Nu(this.settings.inTangents,e),Nu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Yo(this.settings)&&(Lu(this.settings.inTangents,e),Lu(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ze("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){ze("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){ze("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&_p(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ze("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===$o,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*i,d=u-i,f=u+i;for(let x=0;x!==i;++x){let v=t[u+x];if(v!==t[d+x]||v!==t[f+x]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Yo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Nu(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Lu(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Dn.prototype.ValueTypeName="";Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=oa;var Ki=class extends Dn{constructor(e,t,i){super(e,t,i)}};Ki.prototype.ValueTypeName="bool";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=Tr;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var va=class extends Dn{constructor(e,t,i,s){super(e,t,i,s)}};va.prototype.ValueTypeName="color";var ba=class extends Dn{constructor(e,t,i,s){super(e,t,i,s)}};ba.prototype.ValueTypeName="number";var Ma=class extends $i{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)ri.slerpFlat(r,0,o,c-a,o,c,l);return r}},Gr=class extends Dn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Ma(this.times,this.values,this.getValueSize(),e)}};Gr.prototype.ValueTypeName="quaternion";Gr.prototype.InterpolantFactoryMethodSmooth=void 0;var ji=class extends Dn{constructor(e,t,i){super(e,t,i)}};ji.prototype.ValueTypeName="string";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=Tr;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Sa=class extends Dn{constructor(e,t,i,s){super(e,t,i,s)}};Sa.prototype.ValueTypeName="vector";var wa=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],x=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ad=new wa,Ta=class{constructor(e){this.manager=e!==void 0?e:Ad,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ta.DEFAULT_MATERIAL_NAME="__DEFAULT";var js=class extends $t{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ke(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Vr=class extends js{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},xc=new gt,Uu=new V,Fu=new V,Ea=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ke(512,512),this.mapType=An,this.map=null,this.mapPass=null,this.matrix=new gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yi,this._frameExtents=new ke(1,1),this._viewportCount=1,this._viewports=[new Rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Uu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Uu),Fu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Fu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){xc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(xc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Vs||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(xc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Zo=new V,Jo=new ri,ni=new V,Wr=class extends $t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=Bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Zo,Jo,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zo,Jo,ni.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Zo,Jo,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zo,Jo,ni.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},qi=new V,Ou=new ke,Bu=new ke,vn=class extends Wr{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Xs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Sr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Xs*2*Math.atan(Math.tan(Sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qi.x,qi.y).multiplyScalar(-e/qi.z),qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(qi.x,qi.y).multiplyScalar(-e/qi.z)}getViewSize(e,t){return this.getViewBounds(e,Ou,Bu),t.subVectors(Bu,Ou)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Sr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Xr=class extends Wr{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Mc=class extends Ea{constructor(){super(new Xr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qs=class extends js{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.target=new $t,this.shadow=new Mc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},qr=class extends js{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var Bs=-90,zs=1,er=class extends $t{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new vn(Bs,zs,e,t);s.layers=this.layers,this.add(s);let r=new vn(Bs,zs,e,t);r.layers=this.layers,this.add(r);let o=new vn(Bs,zs,e,t);o.layers=this.layers,this.add(o);let a=new vn(Bs,zs,e,t);a.layers=this.layers,this.add(a);let l=new vn(Bs,zs,e,t);l.layers=this.layers,this.add(l);let c=new vn(Bs,zs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Bn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Vs)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},Aa=class extends vn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var sh="\\[\\]\\.:\\/",i0=new RegExp("["+sh+"]","g"),rh="[^"+sh+"]",s0="[^"+sh.replace("\\.","")+"]",r0=/((?:WC+[\/:])*)/.source.replace("WC",rh),o0=/(WCOD+)?/.source.replace("WCOD",s0),a0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rh),l0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rh),c0=new RegExp("^"+r0+o0+a0+l0+"$"),h0=["material","materials","bones","map"],Sc=class{constructor(e,t,i){let s=i||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},wt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(i0,"")}static parseTrackName(e){let t=c0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);h0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Oe("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;ze("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=Sc;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Zy=new Float32Array(1);var zu=new gt,tr=class{constructor(e,t,i=0,s=1/0){this.ray=new Fr(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Ys,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ze("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return zu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(zu),this}intersectObject(e,t=!0,i=[]){return wc(e,this,i,t),i.sort(ku),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)wc(e[s],this,i,t);return i.sort(ku),i}};function ku(n,e){return n.distance-e.distance}function wc(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)wc(r[o],e,t,!0)}}var uh=class uh{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};uh.prototype.isMatrix2=!0;var Tc=uh;function oh(n,e,t,i){let s=u0(i);switch(t){case Wc:return n*e;case qc:return n*e/s.components*s.byteLength;case Fa:return n*e/s.components*s.byteLength;case es:return n*e*2/s.components*s.byteLength;case Oa:return n*e*2/s.components*s.byteLength;case Xc:return n*e*3/s.components*s.byteLength;case $n:return n*e*4/s.components*s.byteLength;case Ba:return n*e*4/s.components*s.byteLength;case Jr:case $r:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Kr:case jr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ka:case Ga:return Math.max(n,16)*Math.max(e,8)/4;case za:case Ha:return Math.max(n,8)*Math.max(e,8)/2;case Va:case Wa:case qa:case Ya:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Xa:case Qr:case Za:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ja:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case $a:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ka:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ja:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Qa:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case el:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case tl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case nl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case il:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case sl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case rl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ol:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case al:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ll:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case cl:case hl:case ul:return Math.ceil(n/4)*Math.ceil(e/4)*16;case dl:case fl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case eo:case pl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function u0(n){switch(n){case An:case kc:return{byteLength:1,components:1};case rr:case Hc:case Jn:return{byteLength:2,components:1};case La:case Ua:return{byteLength:2,components:4};case Yn:case Na:case Zn:return{byteLength:4,components:1};case Gc:case Vc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Jd(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function f0(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,x)=>f.start-x.start);let d=0;for(let f=1;f<u.length;f++){let x=u[d],v=u[f];v.start<=x.start+x.count+1?x.count=Math.max(x.count,v.start+v.count-x.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,x=u.length;f<x;f++){let v=u[f];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var p0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,m0=`#ifdef USE_ALPHAHASH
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
#endif`,g0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,x0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,y0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,v0=`#ifdef USE_AOMAP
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
#endif`,b0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,M0=`#ifdef USE_BATCHING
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
#endif`,S0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,w0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,T0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,E0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,A0=`#ifdef USE_IRIDESCENCE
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
#endif`,C0=`#ifdef USE_BUMPMAP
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
#endif`,R0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,I0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,D0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,N0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,L0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,U0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,F0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,O0=`#define PI 3.141592653589793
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
} // validated`,B0=`vec3 transformedNormal = objectNormal;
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
#endif`,z0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,k0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,H0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,G0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,V0="gl_FragColor = linearToOutputTexel( gl_FragColor );",W0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,X0=`#ifdef USE_ENVMAP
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
#endif`,q0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Y0=`#ifdef USE_ENVMAP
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
#endif`,Z0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,J0=`#ifdef USE_ENVMAP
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
#endif`,$0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,K0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,j0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Q0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,em=`#ifdef USE_GRADIENTMAP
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
}`,tm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,rm=`#ifdef USE_ENVMAP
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
#endif`,om=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hm=`PhysicalMaterial material;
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
#endif`,um=`uniform sampler2D dfgLUT;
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
}`,dm=`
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
#endif`,fm=`#if defined( RE_IndirectDiffuse )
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
#endif`,pm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,gm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_m=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ym=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sm=`#if defined( USE_POINTS_UV )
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
#endif`,wm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Tm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Em=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Am=`#if defined( USE_MORPHCOLORS )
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
#endif`,Cm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rm=`#ifdef USE_MORPHTARGETS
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
#endif`,Pm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Im=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Dm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Nm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Um=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Fm=`#ifdef USE_NORMALMAP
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
#endif`,Om=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,km=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ym=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$m=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Km=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jm=`float getShadowMask() {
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
}`,Qm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,eg=`#ifdef USE_SKINNING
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
#endif`,tg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ng=`#ifdef USE_SKINNING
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
#endif`,ig=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,og=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ag=`#ifdef USE_TRANSMISSION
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
#endif`,lg=`#ifdef USE_TRANSMISSION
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
#endif`,cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pg=`uniform sampler2D t2D;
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
}`,mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gg=`uniform float backgroundBlurriness;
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
}`,xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_g=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yg=`#include <common>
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
}`,vg=`#if DEPTH_PACKING == 3200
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
}`,bg=`#define DISTANCE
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
}`,Mg=`#define DISTANCE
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
}`,Sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tg=`uniform float scale;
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
}`,Eg=`uniform vec3 diffuse;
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
}`,Ag=`#include <common>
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
}`,Cg=`uniform vec3 diffuse;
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
}`,Rg=`#define LAMBERT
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
}`,Pg=`#define LAMBERT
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
}`,Ig=`#define MATCAP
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
}`,Dg=`#define MATCAP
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
}`,Ng=`#define NORMAL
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
}`,Lg=`#define NORMAL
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
}`,Ug=`#define PHONG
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
}`,Fg=`#define PHONG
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
}`,Og=`#define STANDARD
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
}`,Bg=`#define STANDARD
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
}`,zg=`#define TOON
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
}`,kg=`#define TOON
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
}`,Hg=`uniform float size;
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
}`,Gg=`uniform vec3 diffuse;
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
}`,Vg=`#include <common>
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
}`,Wg=`uniform vec3 color;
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
}`,Xg=`uniform float rotation;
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
}`,qg=`uniform vec3 diffuse;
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
}`,Qe={alphahash_fragment:p0,alphahash_pars_fragment:m0,alphamap_fragment:g0,alphamap_pars_fragment:x0,alphatest_fragment:_0,alphatest_pars_fragment:y0,aomap_fragment:v0,aomap_pars_fragment:b0,batching_pars_vertex:M0,batching_vertex:S0,begin_vertex:w0,beginnormal_vertex:T0,bsdfs:E0,iridescence_fragment:A0,bumpmap_pars_fragment:C0,clipping_planes_fragment:R0,clipping_planes_pars_fragment:P0,clipping_planes_pars_vertex:I0,clipping_planes_vertex:D0,color_fragment:N0,color_pars_fragment:L0,color_pars_vertex:U0,color_vertex:F0,common:O0,defaultnormal_vertex:B0,displacementmap_pars_vertex:z0,displacementmap_vertex:k0,emissivemap_fragment:H0,emissivemap_pars_fragment:G0,colorspace_fragment:V0,colorspace_pars_fragment:W0,envmap_fragment:X0,envmap_common_pars_fragment:q0,envmap_pars_fragment:Y0,envmap_pars_vertex:Z0,envmap_physical_pars_fragment:rm,envmap_vertex:J0,fog_vertex:$0,fog_pars_vertex:K0,fog_fragment:j0,fog_pars_fragment:Q0,gradientmap_pars_fragment:em,lightmap_pars_fragment:tm,lights_lambert_fragment:nm,lights_lambert_pars_fragment:im,lights_pars_begin:sm,lights_toon_fragment:om,lights_toon_pars_fragment:am,lights_phong_fragment:lm,lights_phong_pars_fragment:cm,lights_physical_fragment:hm,lights_physical_pars_fragment:um,lights_fragment_begin:dm,lights_fragment_maps:fm,lights_fragment_end:pm,lightprobes_pars_fragment:mm,logdepthbuf_fragment:gm,logdepthbuf_pars_fragment:xm,logdepthbuf_pars_vertex:_m,logdepthbuf_vertex:ym,map_fragment:vm,map_pars_fragment:bm,map_particle_fragment:Mm,map_particle_pars_fragment:Sm,metalnessmap_fragment:wm,metalnessmap_pars_fragment:Tm,morphinstance_vertex:Em,morphcolor_vertex:Am,morphnormal_vertex:Cm,morphtarget_pars_vertex:Rm,morphtarget_vertex:Pm,normal_fragment_begin:Im,normal_fragment_maps:Dm,normal_pars_fragment:Nm,normal_pars_vertex:Lm,normal_vertex:Um,normalmap_pars_fragment:Fm,clearcoat_normal_fragment_begin:Om,clearcoat_normal_fragment_maps:Bm,clearcoat_pars_fragment:zm,iridescence_pars_fragment:km,opaque_fragment:Hm,packing:Gm,premultiplied_alpha_fragment:Vm,project_vertex:Wm,dithering_fragment:Xm,dithering_pars_fragment:qm,roughnessmap_fragment:Ym,roughnessmap_pars_fragment:Zm,shadowmap_pars_fragment:Jm,shadowmap_pars_vertex:$m,shadowmap_vertex:Km,shadowmask_pars_fragment:jm,skinbase_vertex:Qm,skinning_pars_vertex:eg,skinning_vertex:tg,skinnormal_vertex:ng,specularmap_fragment:ig,specularmap_pars_fragment:sg,tonemapping_fragment:rg,tonemapping_pars_fragment:og,transmission_fragment:ag,transmission_pars_fragment:lg,uv_pars_fragment:cg,uv_pars_vertex:hg,uv_vertex:ug,worldpos_vertex:dg,background_vert:fg,background_frag:pg,backgroundCube_vert:mg,backgroundCube_frag:gg,cube_vert:xg,cube_frag:_g,depth_vert:yg,depth_frag:vg,distance_vert:bg,distance_frag:Mg,equirect_vert:Sg,equirect_frag:wg,linedashed_vert:Tg,linedashed_frag:Eg,meshbasic_vert:Ag,meshbasic_frag:Cg,meshlambert_vert:Rg,meshlambert_frag:Pg,meshmatcap_vert:Ig,meshmatcap_frag:Dg,meshnormal_vert:Ng,meshnormal_frag:Lg,meshphong_vert:Ug,meshphong_frag:Fg,meshphysical_vert:Og,meshphysical_frag:Bg,meshtoon_vert:zg,meshtoon_frag:kg,points_vert:Hg,points_frag:Gg,shadow_vert:Vg,shadow_frag:Wg,sprite_vert:Xg,sprite_frag:qg},Te={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},hi={basic:{uniforms:gn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:gn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Ke(0)},envMapIntensity:{value:1}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:gn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:gn([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:gn([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new Ke(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:gn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:gn([Te.points,Te.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:gn([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:gn([Te.common,Te.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:gn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:gn([Te.sprite,Te.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distance:{uniforms:gn([Te.common,Te.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distance_vert,fragmentShader:Qe.distance_frag},shadow:{uniforms:gn([Te.lights,Te.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};hi.physical={uniforms:gn([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ge},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};var xl={r:0,b:0,g:0},Yg=new gt,$d=new Ge;$d.set(-1,0,0,0,1,0,0,0,1);function Zg(n,e,t,i,s,r){let o=new Ke(0),a=s===!0?0:1,l,c,h=null,u=0,d=null;function f(b){let I=b.isScene===!0?b.background:null;if(I&&I.isTexture){let M=b.backgroundBlurriness>0;I=e.get(I,M)}return I}function x(b){let I=!1,M=f(b);M===null?m(o,a):M&&M.isColor&&(m(M,1),I=!0);let P=n.xr.getEnvironmentBlendMode();P==="additive"?t.buffers.color.setClear(0,0,0,1,r):P==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||I)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(b,I){let M=f(I);M&&M.isCubeTexture?(c===void 0&&(c=new lt(new oi(1,1,1),new ai({name:"BackgroundCubeMaterial",uniforms:ms(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(P,T,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Yg.makeRotationFromEuler(I.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply($d),c.material.toneMapped=it.getTransfer(M.colorSpace)!==ft,(h!==M||u!==M.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,d=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new lt(new Ji(2,2),new ai({name:"BackgroundMaterial",uniforms:ms(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:Qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,l.material.toneMapped=it.getTransfer(M.colorSpace)!==ft,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,d=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function m(b,I){b.getRGB(xl,ih(n)),t.buffers.color.setClear(xl.r,xl.g,xl.b,I,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,I=1){o.set(b),a=I,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,m(o,a)},render:x,addToRenderList:v,dispose:p}}function Jg(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(L,D,k,R,W){let Y=!1,U=u(L,R,k,D);r!==U&&(r=U,c(r.object)),Y=f(L,R,k,W),Y&&x(L,R,k,W),W!==null&&e.update(W,n.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,M(L,D,k,R),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return n.createVertexArray()}function c(L){return n.bindVertexArray(L)}function h(L){return n.deleteVertexArray(L)}function u(L,D,k,R){let W=R.wireframe===!0,Y=i[D.id];Y===void 0&&(Y={},i[D.id]=Y);let U=L.isInstancedMesh===!0?L.id:0,H=Y[U];H===void 0&&(H={},Y[U]=H);let G=H[k.id];G===void 0&&(G={},H[k.id]=G);let J=G[W];return J===void 0&&(J=d(l()),G[W]=J),J}function d(L){let D=[],k=[],R=[];for(let W=0;W<t;W++)D[W]=0,k[W]=0,R[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:k,attributeDivisors:R,object:L,attributes:{},index:null}}function f(L,D,k,R){let W=r.attributes,Y=D.attributes,U=0,H=k.getAttributes();for(let G in H)if(H[G].location>=0){let te=W[G],oe=Y[G];if(oe===void 0&&(G==="instanceMatrix"&&L.instanceMatrix&&(oe=L.instanceMatrix),G==="instanceColor"&&L.instanceColor&&(oe=L.instanceColor)),te===void 0||te.attribute!==oe||oe&&te.data!==oe.data)return!0;U++}return r.attributesNum!==U||r.index!==R}function x(L,D,k,R){let W={},Y=D.attributes,U=0,H=k.getAttributes();for(let G in H)if(H[G].location>=0){let te=Y[G];te===void 0&&(G==="instanceMatrix"&&L.instanceMatrix&&(te=L.instanceMatrix),G==="instanceColor"&&L.instanceColor&&(te=L.instanceColor));let oe={};oe.attribute=te,te&&te.data&&(oe.data=te.data),W[G]=oe,U++}r.attributes=W,r.attributesNum=U,r.index=R}function v(){let L=r.newAttributes;for(let D=0,k=L.length;D<k;D++)L[D]=0}function m(L){p(L,0)}function p(L,D){let k=r.newAttributes,R=r.enabledAttributes,W=r.attributeDivisors;k[L]=1,R[L]===0&&(n.enableVertexAttribArray(L),R[L]=1),W[L]!==D&&(n.vertexAttribDivisor(L,D),W[L]=D)}function b(){let L=r.newAttributes,D=r.enabledAttributes;for(let k=0,R=D.length;k<R;k++)D[k]!==L[k]&&(n.disableVertexAttribArray(k),D[k]=0)}function I(L,D,k,R,W,Y,U){U===!0?n.vertexAttribIPointer(L,D,k,W,Y):n.vertexAttribPointer(L,D,k,R,W,Y)}function M(L,D,k,R){v();let W=R.attributes,Y=k.getAttributes(),U=D.defaultAttributeValues;for(let H in Y){let G=Y[H];if(G.location>=0){let J=W[H];if(J===void 0&&(H==="instanceMatrix"&&L.instanceMatrix&&(J=L.instanceMatrix),H==="instanceColor"&&L.instanceColor&&(J=L.instanceColor)),J!==void 0){let te=J.normalized,oe=J.itemSize,be=e.get(J);if(be===void 0)continue;let Q=be.buffer,ue=be.type,Se=be.bytesPerElement,Le=ue===n.INT||ue===n.UNSIGNED_INT||J.gpuType===Na;if(J.isInterleavedBufferAttribute){let Me=J.data,He=Me.isInterleavedBuffer===!0?Me.stride:Me.itemSize,It=J.offset;if(Me.isInstancedInterleavedBuffer||Me.isInstancedBufferAttribute){for(let Be=0;Be<G.locationSize;Be++)p(G.location+Be,Me.meshPerAttribute);L.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let Be=0;Be<G.locationSize;Be++)m(G.location+Be);n.bindBuffer(n.ARRAY_BUFFER,Q);for(let Be=0;Be<G.locationSize;Be++)I(G.location+Be,oe/G.locationSize,ue,te,He*Se,(It+oe/G.locationSize*Be)*Se,Le)}else{if(J.isInstancedBufferAttribute){for(let Me=0;Me<G.locationSize;Me++)p(G.location+Me,J.meshPerAttribute);L.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Me=0;Me<G.locationSize;Me++)m(G.location+Me);n.bindBuffer(n.ARRAY_BUFFER,Q);for(let Me=0;Me<G.locationSize;Me++)I(G.location+Me,oe/G.locationSize,ue,te,oe*Se,oe/G.locationSize*Me*Se,Le)}}else if(U!==void 0){let te=U[H];if(te!==void 0)switch(te.length){case 2:n.vertexAttrib2fv(G.location,te);break;case 3:n.vertexAttrib3fv(G.location,te);break;case 4:n.vertexAttrib4fv(G.location,te);break;default:n.vertexAttrib1fv(G.location,te)}}}}b()}function P(){C();for(let L in i){let D=i[L];for(let k in D){let R=D[k];for(let W in R){let Y=R[W];for(let U in Y)h(Y[U].object),delete Y[U];delete R[W]}}delete i[L]}}function T(L){if(i[L.id]===void 0)return;let D=i[L.id];for(let k in D){let R=D[k];for(let W in R){let Y=R[W];for(let U in Y)h(Y[U].object),delete Y[U];delete R[W]}}delete i[L.id]}function g(L){for(let D in i){let k=i[D];for(let R in k){let W=k[R];if(W[L.id]===void 0)continue;let Y=W[L.id];for(let U in Y)h(Y[U].object),delete Y[U];delete W[L.id]}}}function S(L){for(let D in i){let k=i[D],R=L.isInstancedMesh===!0?L.id:0,W=k[R];if(W!==void 0){for(let Y in W){let U=W[Y];for(let H in U)h(U[H].object),delete U[H];delete W[Y]}delete k[R],Object.keys(k).length===0&&delete i[D]}}}function C(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:E,dispose:P,releaseStatesOfGeometry:T,releaseStatesOfObject:S,releaseStatesOfProgram:g,initAttributes:v,enableAttribute:m,disableUnusedAttributes:b}}function $g(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Kg(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==$n&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let S=g===Jn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==An&&g!==Zn&&!S&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Oe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),I=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:I,maxFragmentUniforms:M,maxSamples:P,samples:T}}function jg(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Wn,a=new Ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let x=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||x===null||x.length===0||r&&!m)r?h(null):c();else{let b=r?0:i,I=b*4,M=p.clippingState||null;l.value=M,M=h(x,d,I,f);for(let P=0;P!==I;++P)M[P]=t[P];p.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,x){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,x!==!0||m===null){let p=f+v*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let I=0,M=f;I!==v;++I,M+=4)o.copy(u[I]).applyMatrix4(b,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}var io=class extends Mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Or(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new oi(5,5,5),r=new ai({name:"CubemapFromEquirect",uniforms:ms(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Kt,blending:us});r.uniforms.tEquirect.value=t;let o=new lt(s,r),a=t.minFilter;return t.minFilter===Pi&&(t.minFilter=cn),new er(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Cd=256,Qg=3,ex=20,Kd=256,jd=16,tx=3,nx=new V,ix=new Ke,yl=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new er(1,10,null),this._boxMesh=new lt(new oi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=nx}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,x=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(ix));let m=new er(i,s,h);return m.position.copy(a),m.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=x,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Id(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Cd,Qc(e))}_fromTexture(e,t){e.mapping===fs||e.mapping===sr?this._setSize(e.image.length===0?Cd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Rd(e,!1,!1),i=Math.log2(e)-Qg;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Rd(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===fs||e.mapping===sr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Id()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Pd()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=sx(),this._integrationMaterial=rx());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/jd);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-tx)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Kd*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ox());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function Rd(n,e,t){return new io(n,{minFilter:Pi,generateMipmaps:e,type:Jn,colorSpace:hs,depthBuffer:t})}function so(n,e,t){return new ai({name:n,uniforms:e,vertexShader:Qe.cube_vert,fragmentShader:t,side:Kt,blending:us,depthTest:!1,depthWrite:!1})}function sx(){return so("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Kd}u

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
	`)}function rx(){return so("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:jd}},`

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
	`)}function ox(){return so("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ex}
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
	`)}function Pd(){return so("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Id(){return so("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ax(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Pa||f===Ia)if(e.has(d)){let x=e.get(d).texture;return a(x,d.mapping)}else{let x=d.image;if(x&&x.height>0){let v=new io(x.height);return v.fromEquirectangularTexture(n,d),e.set(d,v),d.addEventListener("dispose",c),a(v.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,x=f===Pa||f===Ia,v=f===fs||f===sr;if(x||v){let m=t.get(d),p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return i===null&&(i=new yl(n)),m=x?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let b=d.image;return x&&b&&b.height>0||v&&b&&l(b)?(i===null&&(i=new yl(n)),m=x?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function a(d,f){return f===Pa?d.mapping=fs:f===Ia&&(d.mapping=sr),d}function l(d){let f=0,x=6;for(let v=0;v<x;v++)d[v]!==void 0&&f++;return f===x}function c(d){let f=d.target;f.removeEventListener("dispose",c);let x=e.get(f);x!==void 0&&(e.delete(f),x.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let x=t.get(f);x!==void 0&&(t.delete(f),x.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function lx(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Mr("WebGLRenderer: "+i+" extension not supported."),s}}}function cx(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(x=>delete s[x]);function a(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(let m in x.attributes)e.remove(x.attributes[m]);x.removeEventListener("dispose",a),delete s[x.id],o.unregister(x);let v=r.get(x);v&&(e.remove(v),r.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function c(x,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function h(x){let v=x.attributes;for(let m in v)e.update(v[m],n.ARRAY_BUFFER)}function u(x){let v=x.index,m=x.attributes.position,p=0;if(m===void 0)return;let b=v!==null?v.array.length:m.array.length/3-1,I=m.count>=65535?Nr:Dr,M=new I(Math.ceil(b/3)*6,1),P=M.array;if(v!==null){let g=v.array;p=v.version;for(let S=0,C=0;S<b;S+=3){let E=g[S+0],L=g[S+1],D=g[S+2];P[C++]=E,P[C++]=L,P[C++]=L,P[C++]=D,P[C++]=D,P[C++]=E}}else{p=m.version;for(let g=0,S=0;g<b;g+=3){let C=g+0,E=g+1,L=g+2;P[S++]=C,P[S++]=E,P[S++]=E,P[S++]=L,P[S++]=L,P[S++]=C}}M.version=p;let T=r.get(x);T&&e.remove(T),r.set(x,M)}function d(x){let v=r.get(x);if(v){let m=x.index;m!==null&&v.version<m.version&&u(x)}else u(x);return r.get(x)}function f(){for(let x in s){let v=s[x].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function hx(n,e,t){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*o),t.update(d,i,1)}function c(u,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,u*o,f),t.update(d,i,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let v=0;for(let m=0;m<f;m++)v+=d[m];t.update(v,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function ux(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:ze("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function dx(n,e,t){let i=new WeakMap,s=new Rt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let C=function(){g.dispose(),i.delete(a),a.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],I=0;f===!0&&(I=1),x===!0&&(I=2),v===!0&&(I=3);let M=a.attributes.position.count*I,P=1;M>e.maxTextureSize&&(P=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let T=new Float32Array(M*P*4*u),g=new Rr(T,M,P,u);g.type=Zn,g.needsUpdate=!0;let S=I*4;for(let E=0;E<u;E++){let L=m[E],D=p[E],k=b[E],R=M*P*4*E;for(let W=0;W<L.count;W++){let Y=W*S;f===!0&&(s.fromBufferAttribute(L,W),T[R+Y+0]=s.x,T[R+Y+1]=s.y,T[R+Y+2]=s.z,T[R+Y+3]=0),x===!0&&(s.fromBufferAttribute(D,W),T[R+Y+4]=s.x,T[R+Y+5]=s.y,T[R+Y+6]=s.z,T[R+Y+7]=0),v===!0&&(s.fromBufferAttribute(k,W),T[R+Y+8]=s.x,T[R+Y+9]=s.y,T[R+Y+10]=s.z,T[R+Y+11]=k.itemSize===4?s.w:1)}}d={count:u,texture:g,size:new ke(M,P)},i.set(a,d),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let x=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function fx(n,e,t,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var px={[Dc]:"LINEAR_TONE_MAPPING",[Nc]:"REINHARD_TONE_MAPPING",[Lc]:"CINEON_TONE_MAPPING",[Uc]:"ACES_FILMIC_TONE_MAPPING",[Oc]:"AGX_TONE_MAPPING",[Bc]:"NEUTRAL_TONE_MAPPING",[Fc]:"CUSTOM_TONE_MAPPING"};function mx(n,e,t,i,s,r){let o=new Mn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new En;h.setAttribute("position",new yt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new yt([0,2,0,0,2,0],2));let u=new fa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new lt(h,u),f=new Xr(-1,1,1,-1,0,1),x=null,v=null,m=!1,p,b=null,I=[],M=!1;this.setSize=function(P,T){o.setSize(P,T),a!==null&&a.setSize(P,T),l!==null&&l.setSize(P,T);for(let g=0;g<I.length;g++){let S=I[g];S.setSize&&S.setSize(P,T)}},this.setEffects=function(P){I=P,M=I.length>0&&I[0].isRenderPass===!0;let T=o.width,g=o.height;I.length>0&&a===null&&(a=new Mn(T,g,{type:Jn,depthBuffer:!1,stencilBuffer:!1}),l=new Mn(T,g,{type:Jn,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&I.some(C=>C.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new Ci(T,g),r===!0&&(c.format=Ii,c.type=ps)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let C=0;C<I.length;C++){let E=I[C];E.setSize&&E.setSize(T,g),S&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(P,T){if(m||P.toneMapping===li&&I.length===0)return!1;if(b=T,T!==null){let g=T.width,S=T.height;(o.width!==g||o.height!==S)&&this.setSize(g,S)}return M===!1&&P.setRenderTarget(o),p=P.toneMapping,P.toneMapping=li,!0},this.hasRenderPass=function(){return M},this.end=function(P,T){P.toneMapping=p,m=!0;let g=o,S=a;for(let C=0;C<I.length;C++){let E=I[C];E.enabled!==!1&&(E.render(P,S,g,T),E.needsSwap!==!1&&(g=S,S=S===a?l:a))}if(x!==P.outputColorSpace||v!==P.toneMapping){x=P.outputColorSpace,v=P.toneMapping,u.defines={},it.getTransfer(x)===ft&&(u.defines.SRGB_TRANSFER="");let C=px[v];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=g.texture,P.setRenderTarget(b),P.render(d,f),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Qd=new bn,ef=new Ci(1,1),tf=new Br(1),nf=new Rr,sf=new ca,rf=new Or,Dd=[],Nd=[],Ld=new Float32Array(16),Ud=new Float32Array(9),Fd=new Float32Array(4);function ar(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Dd[s];if(r===void 0&&(r=new Float32Array(s),Dd[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function jt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Qt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function bl(n,e){let t=Nd[e];t===void 0&&(t=new Int32Array(e),Nd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function gx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function xx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;n.uniform2fv(this.addr,e),Qt(t,e)}}function _x(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;n.uniform3fv(this.addr,e),Qt(t,e)}}function yx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;n.uniform4fv(this.addr,e),Qt(t,e)}}function vx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Qt(t,e)}else{if(jt(t,i))return;Fd.set(i),n.uniformMatrix2fv(this.addr,!1,Fd),Qt(t,i)}}function bx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Qt(t,e)}else{if(jt(t,i))return;Ud.set(i),n.uniformMatrix3fv(this.addr,!1,Ud),Qt(t,i)}}function Mx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Qt(t,e)}else{if(jt(t,i))return;Ld.set(i),n.uniformMatrix4fv(this.addr,!1,Ld),Qt(t,i)}}function Sx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function wx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;n.uniform2iv(this.addr,e),Qt(t,e)}}function Tx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;n.uniform3iv(this.addr,e),Qt(t,e)}}function Ex(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;n.uniform4iv(this.addr,e),Qt(t,e)}}function Ax(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Cx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;n.uniform2uiv(this.addr,e),Qt(t,e)}}function Rx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;n.uniform3uiv(this.addr,e),Qt(t,e)}}function Px(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;n.uniform4uiv(this.addr,e),Qt(t,e)}}function Ml(n){return n.version===0&&(n.compareFunction=Jc,n.needsUpdate=!0),n}function Ix(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Ml(ef):r=Qd,t.setTexture2D(e||r,s)}function Dx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||sf,s)}function Nx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Ml(tf):r=rf,t.setTextureCube(e||r,s)}function Lx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||nf,s)}function Ux(n){switch(n){case 5126:return gx;case 35664:return xx;case 35665:return _x;case 35666:return yx;case 35674:return vx;case 35675:return bx;case 35676:return Mx;case 5124:case 35670:return Sx;case 35667:case 35671:return wx;case 35668:case 35672:return Tx;case 35669:case 35673:return Ex;case 5125:return Ax;case 36294:return Cx;case 36295:return Rx;case 36296:return Px;case 35678:case 36198:case 36298:case 36306:case 35682:return Ix;case 35679:case 36299:case 36307:return Dx;case 35680:case 36300:case 36308:case 36293:return Nx;case 36289:case 36303:case 36311:case 36292:return Lx}}function Fx(n,e){n.uniform1fv(this.addr,e)}function Ox(n,e){let t=ar(e,this.size,2);n.uniform2fv(this.addr,t)}function Bx(n,e){let t=ar(e,this.size,3);n.uniform3fv(this.addr,t)}function zx(n,e){let t=ar(e,this.size,4);n.uniform4fv(this.addr,t)}function kx(n,e){let t=ar(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Hx(n,e){let t=ar(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Gx(n,e){let t=ar(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Vx(n,e){n.uniform1iv(this.addr,e)}function Wx(n,e){n.uniform2iv(this.addr,e)}function Xx(n,e){n.uniform3iv(this.addr,e)}function qx(n,e){n.uniform4iv(this.addr,e)}function Yx(n,e){n.uniform1uiv(this.addr,e)}function Zx(n,e){n.uniform2uiv(this.addr,e)}function Jx(n,e){n.uniform3uiv(this.addr,e)}function $x(n,e){n.uniform4uiv(this.addr,e)}function Kx(n,e,t){let i=this.cache,s=e.length,r=bl(t,s);jt(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Ml(ef):o=Qd;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function jx(n,e,t){let i=this.cache,s=e.length,r=bl(t,s);jt(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||sf,r[o])}function Qx(n,e,t){let i=this.cache,s=e.length,r=bl(t,s);jt(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Ml(tf):o=rf;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function e_(n,e,t){let i=this.cache,s=e.length,r=bl(t,s);jt(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||nf,r[o])}function t_(n){switch(n){case 5126:return Fx;case 35664:return Ox;case 35665:return Bx;case 35666:return zx;case 35674:return kx;case 35675:return Hx;case 35676:return Gx;case 5124:case 35670:return Vx;case 35667:case 35671:return Wx;case 35668:case 35672:return Xx;case 35669:case 35673:return qx;case 5125:return Yx;case 36294:return Zx;case 36295:return Jx;case 36296:return $x;case 35678:case 36198:case 36298:case 36306:case 35682:return Kx;case 35679:case 36299:case 36307:return jx;case 35680:case 36300:case 36308:case 36293:return Qx;case 36289:case 36303:case 36311:case 36292:return e_}}var ph=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Ux(t.type)}},mh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=t_(t.type)}},gh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},dh=/(\w+)(\])?(\[|\.)?/g;function Od(n,e){n.seq.push(e),n.map[e.id]=e}function n_(n,e,t){let i=n.name,s=i.length;for(dh.lastIndex=0;;){let r=dh.exec(i),o=dh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Od(t,c===void 0?new ph(a,n,e):new mh(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new gh(a),Od(t,u)),t=u}}}var or=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);n_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Bd(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var i_=37297,s_=0;function r_(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var zd=new Ge;function o_(n){it._getMatrix(zd,it.workingColorSpace,n);let e=`mat3( ${zd.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(n)){case Er:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return Oe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function kd(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+r_(n.getShaderSource(e),a)}else return r}function a_(n,e){let t=o_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var l_={[Dc]:"Linear",[Nc]:"Reinhard",[Lc]:"Cineon",[Uc]:"ACESFilmic",[Oc]:"AgX",[Bc]:"Neutral",[Fc]:"Custom"};function c_(n,e){let t=l_[e];return t===void 0?(Oe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var _l=new V;function h_(){it.getLuminanceCoefficients(_l);let n=_l.x.toFixed(4),e=_l.y.toFixed(4),t=_l.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function u_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(no).join(`
`)}function d_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function f_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function no(n){return n!==""}function Hd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Gd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var p_=/^[ \t]*#include +<([\w\d./]+)>/gm;function xh(n){return n.replace(p_,m_)}function m_(n,e){let t=Qe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return xh(t)}var g_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vd(n){return n.replace(g_,x_)}function x_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wd(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var __={[Yr]:"SHADOWMAP_TYPE_PCF",[nr]:"SHADOWMAP_TYPE_VSM"};function y_(n){return __[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var v_={[sr]:"ENVMAP_MODE_REFRACTION"};function b_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":v_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var M_={[Ra]:"ENVMAP_BLENDING_MULTIPLY",[ld]:"ENVMAP_BLENDING_MIX",[cd]:"ENVMAP_BLENDING_ADD"};function S_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":M_[n.combine]||"ENVMAP_BLENDING_NONE"}function w_(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=y_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=b_(t),u=S_(t),d=u_(t),f=d_(r),x=s.createProgram(),v,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(no).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(no).join(`
`),m.length>0&&(m+=`
`)):(v=[Wd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(no).join(`
`),m=[Wd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==li?"#define TONE_MAPPING":"",t.toneMapping!==li?Qe.tonemapping_pars_fragment:"",t.toneMapping!==li?c_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,a_("linearToOutputTexel",t.outputColorSpace),h_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(no).join(`
`)),o=xh(o),o=Hd(o,t),o=Gd(o,t),a=xh(a),a=Hd(a,t),a=Gd(a,t),o=Vd(o),a=Vd(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===Kc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Kc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=p+v+o,I=p+m+a,M=Bd(s,s.VERTEX_SHADER,b),P=Bd(s,s.FRAGMENT_SHADER,I);s.attachShader(x,M),s.attachShader(x,P),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(E){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(x)||"",D=s.getShaderInfoLog(M)||"",k=s.getShaderInfoLog(P)||"",R=L.trim(),W=D.trim(),Y=k.trim(),U=!0,H=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,M,P);else{let G=kd(s,M,"vertex"),J=kd(s,P,"fragment");ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+R+`
`+G+`
`+J)}else R!==""?Oe("WebGLProgram: Program Info Log:",R):(W===""||Y==="")&&(H=!1);H&&(E.diagnostics={runnable:U,programLog:R,vertexShader:{log:W,prefix:v},fragmentShader:{log:Y,prefix:m}})}s.deleteShader(M),s.deleteShader(P),g=new or(s,x),S=f_(s,x)}let g;this.getUniforms=function(){return g===void 0&&T(this),g};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(x,i_)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=s_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=P,this}var T_=0,_h=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new yh(e),t.set(e,i)),i}},yh=class{constructor(e){this.id=T_++,this.code=e,this.usedTimes=0}};function E_(n){return n===es||n===Qr||n===eo}function A_(n,e,t,i,s,r){let o=new Ys,a=new _h,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return l.add(g),g===0?"uv":`uv${g}`}function x(g,S,C,E,L,D){let k=E.fog,R=L.geometry,W=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?E.environment:null,Y=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,U=e.get(g.envMap||W,Y),H=d[g.type],G=i.precision;g.precision!==null&&(G=i.getMaxPrecision(g.precision),G!==g.precision&&Oe("WebGLProgram.getParameters:",g.precision,"not supported, using",G,"instead."));let J=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,te=J!==void 0?J.length:0,oe=0;R.morphAttributes.position!==void 0&&(oe=1),R.morphAttributes.normal!==void 0&&(oe=2),R.morphAttributes.color!==void 0&&(oe=3);let be,Q,ue,Se;if(H){let we=hi[H];be=we.vertexShader,Q=we.fragmentShader}else{be=g.vertexShader,Q=g.fragmentShader;let we=a.getVertexShaderStage(g),mt=a.getFragmentShaderStage(g);a.update(g,we,mt),ue=we.id,Se=mt.id}let Le=n.getRenderTarget(),Me=n.state.buffers.depth.getReversed(),He=L.isInstancedMesh===!0,It=L.isBatchedMesh===!0,Be=!!g.map,pt=!!g.matcap,xt=!!U,st=xt&&U.isPMREMTexture===!0,an=!!g.aoMap,Zt=!!g.lightMap,Tn=!!g.bumpMap&&g.wireframe===!1,Dt=!!g.normalMap,ti=!!g.displacementMap,tn=!!g.emissiveMap,Nn=!!g.metalnessMap,Ln=!!g.roughnessMap,Un=g.anisotropy>0,z=g.clearcoat>0,Fn=g.diffuseRoughness>0,At=g.dispersion>0,Ct=g.retroreflectivity>0,ve=g.iridescence>0,Jt=g.sheen>0,Fe=g.transmission>0,Ve=Un&&!!g.anisotropyMap,w=z&&!!g.clearcoatMap,_=z&&!!g.clearcoatNormalMap,q=z&&!!g.clearcoatRoughnessMap,ae=Fn&&!!g.diffuseRoughnessMap,re=ve&&!!g.iridescenceMap,de=ve&&!!g.iridescenceThicknessMap,_e=Jt&&!!g.sheenColorMap,ne=Jt&&!!g.sheenRoughnessMap,ie=!!g.specularMap,pe=!!g.specularColorMap,N=!!g.specularIntensityMap,se=Fe&&!!g.transmissionMap,ee=Fe&&!!g.thicknessMap,me=!!g.gradientMap,he=!!g.alphaMap,fe=g.alphaTest>0,Ne=!!g.alphaHash,je=!!g.extensions,ce=li;g.toneMapped&&(Le===null||Le.isXRRenderTarget===!0)&&(ce=n.toneMapping);let Ue=st?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,$e={shaderID:H,shaderType:g.type,shaderName:g.name,vertexShader:be,fragmentShader:Q,defines:g.defines,customVertexShaderID:ue,customFragmentShaderID:Se,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:G,batching:It,batchingColor:It&&L._colorsTexture!==null,instancing:He,instancingColor:He&&L.instanceColor!==null,instancingMorph:He&&L.morphTexture!==null,outputColorSpace:Le===null?n.outputColorSpace:Le.isXRRenderTarget===!0?Le.texture.colorSpace:it.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Be,matcap:pt,envMap:xt,envMapMode:xt&&U.mapping,envMapPMREM:st,envMapMaxLod:st?Ue.length-1:null,envMapSize:st?Ue[0].width:null,aoMap:an,lightMap:Zt,bumpMap:Tn,normalMap:Dt,displacementMap:ti,emissiveMap:tn,normalMapObjectSpace:Dt&&g.normalMapType===dd,normalMapTangentSpace:Dt&&g.normalMapType===ml,packedNormalMap:Dt&&g.normalMapType===ml&&E_(g.normalMap.format),metalnessMap:Nn,roughnessMap:Ln,anisotropy:Un,anisotropyMap:Ve,clearcoat:z,clearcoatMap:w,clearcoatNormalMap:_,clearcoatRoughnessMap:q,diffuseRoughness:Fn,diffuseRoughnessMap:ae,dispersion:At,retroreflection:Ct,iridescence:ve,iridescenceMap:re,iridescenceThicknessMap:de,sheen:Jt,sheenColorMap:_e,sheenRoughnessMap:ne,specularMap:ie,specularColorMap:pe,specularIntensityMap:N,transmission:Fe,transmissionMap:se,thicknessMap:ee,gradientMap:me,opaque:g.transparent===!1&&g.blending===ir&&g.alphaToCoverage===!1,alphaMap:he,alphaTest:fe,alphaHash:Ne,combine:g.combine,mapUv:Be&&f(g.map.channel),aoMapUv:an&&f(g.aoMap.channel),lightMapUv:Zt&&f(g.lightMap.channel),bumpMapUv:Tn&&f(g.bumpMap.channel),normalMapUv:Dt&&f(g.normalMap.channel),displacementMapUv:ti&&f(g.displacementMap.channel),emissiveMapUv:tn&&f(g.emissiveMap.channel),metalnessMapUv:Nn&&f(g.metalnessMap.channel),roughnessMapUv:Ln&&f(g.roughnessMap.channel),anisotropyMapUv:Ve&&f(g.anisotropyMap.channel),clearcoatMapUv:w&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:_&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:re&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:de&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:ne&&f(g.sheenRoughnessMap.channel),specularMapUv:ie&&f(g.specularMap.channel),specularColorMapUv:pe&&f(g.specularColorMap.channel),specularIntensityMapUv:N&&f(g.specularIntensityMap.channel),transmissionMapUv:se&&f(g.transmissionMap.channel),thicknessMapUv:ee&&f(g.thicknessMap.channel),alphaMapUv:he&&f(g.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(Dt||Un),vertexNormals:!!R.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!R.attributes.uv&&(Be||he),fog:!!k,useFog:g.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||R.attributes.normal===void 0&&Dt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Me,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:oe,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:D.filter(we=>we.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:ce,decodeVideoTexture:Be&&g.map.isVideoTexture===!0&&it.getTransfer(g.map.colorSpace)===ft,decodeVideoTextureEmissive:tn&&g.emissiveMap.isVideoTexture===!0&&it.getTransfer(g.emissiveMap.colorSpace)===ft,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===hn,flipSided:g.side===Kt,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:je&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&g.extensions.multiDraw===!0||It)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return $e.vertexUv1s=l.has(1),$e.vertexUv2s=l.has(2),$e.vertexUv3s=l.has(3),l.clear(),$e}function v(g){let S=[];if(g.shaderID?S.push(g.shaderID):(S.push(g.customVertexShaderID),S.push(g.customFragmentShaderID)),g.defines!==void 0)for(let C in g.defines)S.push(C),S.push(g.defines[C]);return g.isRawShaderMaterial===!1&&(m(S,g),p(S,g),S.push(n.outputColorSpace)),S.push(g.customProgramCacheKey),S.join()}function m(g,S){g.push(S.precision),g.push(S.outputColorSpace),g.push(S.envMapMode),g.push(S.envMapPMREM),g.push(S.envMapMaxLod),g.push(S.envMapSize),g.push(S.mapUv),g.push(S.alphaMapUv),g.push(S.lightMapUv),g.push(S.aoMapUv),g.push(S.bumpMapUv),g.push(S.normalMapUv),g.push(S.displacementMapUv),g.push(S.emissiveMapUv),g.push(S.metalnessMapUv),g.push(S.roughnessMapUv),g.push(S.anisotropyMapUv),g.push(S.clearcoatMapUv),g.push(S.clearcoatNormalMapUv),g.push(S.clearcoatRoughnessMapUv),g.push(S.diffuseRoughnessMapUv),g.push(S.iridescenceMapUv),g.push(S.iridescenceThicknessMapUv),g.push(S.sheenColorMapUv),g.push(S.sheenRoughnessMapUv),g.push(S.specularMapUv),g.push(S.specularColorMapUv),g.push(S.specularIntensityMapUv),g.push(S.transmissionMapUv),g.push(S.thicknessMapUv),g.push(S.combine),g.push(S.fogExp2),g.push(S.sizeAttenuation),g.push(S.morphTargetsCount),g.push(S.numSunLights),g.push(S.numDirLights),g.push(S.numPointLights),g.push(S.numSpotLights),g.push(S.numSpotLightMaps),g.push(S.numHemiLights),g.push(S.numRectAreaLights),g.push(S.numSunLightShadows),g.push(S.numDirLightShadows),g.push(S.numPointLightShadows),g.push(S.numSpotLightShadows),g.push(S.numSpotLightShadowsWithMaps),g.push(S.numLightProbes),g.push(S.numLightProbeGrids),g.push(S.shadowMapType),g.push(S.toneMapping),g.push(S.numClippingPlanes),g.push(S.numClipIntersection),g.push(S.depthPacking)}function p(g,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function b(g){let S=d[g.type],C;if(S){let E=hi[S];C=Td.clone(E.uniforms)}else C=g.uniforms;return C}function I(g,S){let C=h.get(S);return C!==void 0?++C.usedTimes:(C=new w_(n,S,g,s),c.push(C),h.set(S,C)),C}function M(g){if(--g.usedTimes===0){let S=c.indexOf(g);c[S]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function P(g){a.remove(g)}function T(){a.dispose()}return{getParameters:x,getProgramCacheKey:v,getUniforms:b,acquireProgram:I,releaseProgram:M,releaseShaderCache:P,programs:c,dispose:T}}function C_(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function R_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Xd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function qd(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,x,v,m,p){let b=n[e];return b===void 0?(b={id:d.id,object:d,geometry:f,material:x,materialVariant:o(d),groupOrder:v,renderOrder:d.renderOrder,z:m,group:p},n[e]=b):(b.id=d.id,b.object=d,b.geometry=f,b.material=x,b.materialVariant=o(d),b.groupOrder=v,b.renderOrder=d.renderOrder,b.z=m,b.group=p),e++,b}function l(d,f,x,v,m,p,b){b.reversedDepth===!0&&(m=-m);let I=a(d,f,x,v,m,p);x.transmission>0?i.push(I):x.transparent===!0?s.push(I):t.push(I)}function c(d,f,x,v,m,p){let b=a(d,f,x,v,m,p);x.transmission>0?i.unshift(b):x.transparent===!0?s.unshift(b):t.unshift(b)}function h(d,f){t.length>1&&t.sort(d||R_),i.length>1&&i.sort(f||Xd),s.length>1&&s.sort(f||Xd)}function u(){for(let d=e,f=n.length;d<f;d++){let x=n[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function P_(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new qd,n.set(i,[o])):s>=r.length?(o=new qd,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function I_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new Ke};break;case"SpotLight":t={position:new V,direction:new V,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":t={color:new Ke,position:new V,halfWidth:new V,halfHeight:new V};break}return n[e.id]=t,t}}}function D_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var N_=0;function L_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function U_(n){let e=new I_,t=D_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new V);let s=new V,r=new gt,o=new gt;function a(c){let h=0,u=0,d=0;for(let D=0;D<9;D++)i.probe[D].set(0,0,0);let f=0,x=0,v=0,m=0,p=0,b=0,I=0,M=0,P=0,T=0,g=0,S=0,C=0,E=0;c.sort(L_);for(let D=0,k=c.length;D<k;D++){let R=c[D],W=R.color,Y=R.intensity,U=R.distance,H=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===es?H=R.shadow.map.texture:H=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=W.r*Y,u+=W.g*Y,d+=W.b*Y;else if(R.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(R.sh.coefficients[G],Y);E++}else if(R.isSunLight){let G=e.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let J=R.shadow,te=t.get(R);te.shadowIntensity=J.intensity,te.shadowBias=J.bias,te.shadowNormalBias=J.normalBias,te.shadowRadius=J.radius,te.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),i.sunShadow[x]=te,i.sunShadowMap[x]=H;let oe=J.getViewportCount();for(let be=0;be<oe;be++)i.sunShadowMatrix[v+be]=J.getMatrix(be),i.sunShadowCascade[v+be]=J._cascadeData[be];v+=oe,x++}i.sun[f]=G,f++}else if(R.isDirectionalLight){let G=e.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let J=R.shadow,te=t.get(R);te.shadowIntensity=J.intensity,te.shadowBias=J.bias,te.shadowNormalBias=J.normalBias,te.shadowRadius=J.radius,te.shadowMapSize=J.mapSize,i.directionalShadow[m]=te,i.directionalShadowMap[m]=H,i.directionalShadowMatrix[m]=R.shadow.matrix,P++}i.directional[m]=G,m++}else if(R.isSpotLight){let G=e.get(R);G.position.setFromMatrixPosition(R.matrixWorld),G.color.copy(W).multiplyScalar(Y),G.distance=U,G.coneCos=Math.cos(R.angle),G.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),G.decay=R.decay,i.spot[b]=G;let J=R.shadow;if(R.map&&(i.spotLightMap[S]=R.map,S++,J.updateMatrices(R),R.castShadow&&C++),i.spotLightMatrix[b]=J.matrix,R.castShadow){let te=t.get(R);te.shadowIntensity=J.intensity,te.shadowBias=J.bias,te.shadowNormalBias=J.normalBias,te.shadowRadius=J.radius,te.shadowMapSize=J.mapSize,i.spotShadow[b]=te,i.spotShadowMap[b]=H,g++}b++}else if(R.isRectAreaLight){let G=e.get(R);G.color.copy(W).multiplyScalar(Y),G.halfWidth.set(R.width*.5,0,0),G.halfHeight.set(0,R.height*.5,0),i.rectArea[I]=G,I++}else if(R.isPointLight){let G=e.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),G.distance=R.distance,G.decay=R.decay,R.castShadow){let J=R.shadow,te=t.get(R);te.shadowIntensity=J.intensity,te.shadowBias=J.bias,te.shadowNormalBias=J.normalBias,te.shadowRadius=J.radius,te.shadowMapSize=J.mapSize,te.shadowCameraNear=J.camera.near,te.shadowCameraFar=J.camera.far,i.pointShadow[p]=te,i.pointShadowMap[p]=H,i.pointShadowMatrix[p]=R.shadow.matrix,T++}i.point[p]=G,p++}else if(R.isHemisphereLight){let G=e.get(R);G.skyColor.copy(R.color).multiplyScalar(Y),G.groundColor.copy(R.groundColor).multiplyScalar(Y),i.hemi[M]=G,M++}}I>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Te.LTC_FLOAT_1,i.rectAreaLTC2=Te.LTC_FLOAT_2):(i.rectAreaLTC1=Te.LTC_HALF_1,i.rectAreaLTC2=Te.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let L=i.hash;(L.sunLength!==f||L.directionalLength!==m||L.pointLength!==p||L.spotLength!==b||L.rectAreaLength!==I||L.hemiLength!==M||L.numSunShadows!==x||L.numDirectionalShadows!==P||L.numPointShadows!==T||L.numSpotShadows!==g||L.numSpotMaps!==S||L.numLightProbes!==E)&&(i.sun.length=f,i.directional.length=m,i.spot.length=b,i.rectArea.length=I,i.point.length=p,i.hemi.length=M,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=P,i.directionalShadowMap.length=P,i.directionalShadowMatrix.length=P,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+S-C,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=E,L.sunLength=f,L.directionalLength=m,L.pointLength=p,L.spotLength=b,L.rectAreaLength=I,L.hemiLength=M,L.numSunShadows=x,L.numDirectionalShadows=P,L.numPointShadows=T,L.numSpotShadows=g,L.numSpotMaps=S,L.numLightProbes=E,i.version=N_++)}function l(c,h){let u=0,d=0,f=0,x=0,v=0,m=0,p=h.matrixWorldInverse;for(let b=0,I=c.length;b<I;b++){let M=c[b];if(M.isSunLight){let P=i.sun[u];P.direction.setFromMatrixPosition(M.matrixWorld),P.direction.transformDirection(p),u++}else if(M.isDirectionalLight){let P=i.directional[d];P.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(p),d++}else if(M.isSpotLight){let P=i.spot[x];P.position.setFromMatrixPosition(M.matrixWorld),P.position.applyMatrix4(p),P.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(p),x++}else if(M.isRectAreaLight){let P=i.rectArea[v];P.position.setFromMatrixPosition(M.matrixWorld),P.position.applyMatrix4(p),o.identity(),r.copy(M.matrixWorld),r.premultiply(p),o.extractRotation(r),P.halfWidth.set(M.width*.5,0,0),P.halfHeight.set(0,M.height*.5,0),P.halfWidth.applyMatrix4(o),P.halfHeight.applyMatrix4(o),v++}else if(M.isPointLight){let P=i.point[f];P.position.setFromMatrixPosition(M.matrixWorld),P.position.applyMatrix4(p),f++}else if(M.isHemisphereLight){let P=i.hemi[m];P.direction.setFromMatrixPosition(M.matrixWorld),P.direction.transformDirection(p),m++}}}return{setup:a,setupView:l,state:i}}function Yd(n){let e=new U_(n),t=[],i=[],s=[];function r(u){h.camera=u,t.length=0,i.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){i.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function F_(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Yd(n),e.set(s,[a])):r>=o.length?(a=new Yd(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var O_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,B_=`uniform sampler2D shadow_pass;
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
}`,z_=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],k_=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Zd=new gt,to=new V,fh=new V;function H_(n,e,t){let i=new Yi,s=new ke,r=new ke,o=new Rt,a=new pa,l=new ma,c={},h=t.maxTextureSize,u={[Qi]:Kt,[Kt]:Qi,[hn]:hn},d=new ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ke},radius:{value:4}},vertexShader:O_,fragmentShader:B_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let x=new En;x.setAttribute("position",new Xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new lt(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yr;let p=this.type;this.render=function(T,g,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===Vu&&(Oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Yr);let C=n.getRenderTarget(),E=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),D=n.state;D.setBlending(us),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let k=p!==this.type;k&&g.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(W=>W.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,W=T.length;R<W;R++){let Y=T[R],U=Y.shadow;if(U===void 0){Oe("WebGLShadowMap:",Y,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let H=U.getFrameExtents();s.multiply(H),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/H.x),s.x=r.x*H.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/H.y),s.y=r.y*H.y,U.mapSize.y=r.y));let G=n.state.buffers.depth.getReversed();if(U.camera._reversedDepth=G,U.map===null||k===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===nr){if(Y.isPointLight){Oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Mn(s.x,s.y,{format:es,type:Jn,minFilter:cn,magFilter:cn,generateMipmaps:!1}),U.map.texture.name=Y.name+".shadowMap",U.map.depthTexture=new Ci(s.x,s.y,Zn),U.map.depthTexture.name=Y.name+".shadowMapDepth",U.map.depthTexture.format=wi,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=on,U.map.depthTexture.magFilter=on}else Y.isPointLight?(U.map=new io(s.x),U.map.depthTexture=new Br(s.x,Yn)):(U.map=new Mn(s.x,s.y),U.map.depthTexture=new Ci(s.x,s.y,Yn)),U.map.depthTexture.name=Y.name+".shadowMap",U.map.depthTexture.format=wi,this.type===Yr?(U.map.depthTexture.compareFunction=G?Zc:Yc,U.map.depthTexture.minFilter=cn,U.map.depthTexture.magFilter=cn):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=on,U.map.depthTexture.magFilter=on);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let J=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();Y.isPointLight!==!0&&U.updateMatrices(Y,S);let te=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:S.layers;for(let oe=0;oe<J;oe++){let be=U.getCamera(oe);if(Y.isPointLight){let Q=U.camera,ue=U.matrix,Se=Y.distance||Q.far;Se!==Q.far&&(Q.far=Se,Q.updateProjectionMatrix()),to.setFromMatrixPosition(Y.matrixWorld),Q.position.copy(to),fh.copy(Q.position),fh.add(z_[oe]),Q.up.copy(k_[oe]),Q.lookAt(fh),Q.updateMatrixWorld(),ue.makeTranslation(-to.x,-to.y,-to.z),Zd.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Zd,Q.coordinateSystem,Q.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)n.setRenderTarget(U.map,oe),n.clear();else{oe===0&&(n.setRenderTarget(U.map),n.clear());let Q=U.getViewport(oe);o.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),D.viewport(o)}i=U.getFrustum(oe),M(g,S,be,Y,te,this.type)}U.isPointLightShadow!==!0&&this.type===nr&&b(U,S),U.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(C,E,L)};function b(T,g){let S=e.update(v);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new Mn(s.x,s.y,{format:es,type:Jn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(g,null,S,d,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(g,null,S,f,v,null)}function I(T,g,S,C){let E=null,L=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)E=L;else if(E=S.isPointLight===!0?l:a,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let D=E.uuid,k=g.uuid,R=c[D];R===void 0&&(R={},c[D]=R);let W=R[k];W===void 0&&(W=E.clone(),R[k]=W,g.addEventListener("dispose",P)),E=W}if(E.visible=g.visible,E.wireframe=g.wireframe,C===nr?E.side=g.shadowSide!==null?g.shadowSide:g.side:E.side=g.shadowSide!==null?g.shadowSide:u[g.side],E.alphaMap=g.alphaMap,E.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,E.map=g.map,E.clipShadows=g.clipShadows,E.clippingPlanes=g.clippingPlanes,E.clipIntersection=g.clipIntersection,E.displacementMap=g.displacementMap,E.displacementScale=g.displacementScale,E.displacementBias=g.displacementBias,E.wireframeLinewidth=g.wireframeLinewidth,E.linewidth=g.linewidth,S.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let D=n.properties.get(E);D.light=S}return E}function M(T,g,S,C,E,L){if(T.visible===!1)return;if(T.layers.test(E)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&L===nr)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);let R=e.update(T),W=T.material;if(Array.isArray(W)){let Y=R.groups;for(let U=0,H=Y.length;U<H;U++){let G=Y[U],J=W[G.materialIndex];if(J&&J.visible){let te=I(T,J,C,L);T.onBeforeShadow(n,T,g,S,R,te,G),n.renderBufferDirect(S,null,R,te,T,G),T.onAfterShadow(n,T,g,S,R,te,G)}}}else if(W.visible){let Y=I(T,W,C,L);T.onBeforeShadow(n,T,g,S,R,Y,null),n.renderBufferDirect(S,null,R,Y,T,null),T.onAfterShadow(n,T,g,S,R,Y,null)}}let k=T.children;for(let R=0,W=k.length;R<W;R++)M(k[R],g,S,C,E,L)}function P(T){T.target.removeEventListener("dispose",P);for(let S in c){let C=c[S],E=T.target.uuid;E in C&&(C[E].dispose(),delete C[E])}}}function G_(n,e){function t(){let N=!1,se=new Rt,ee=null,me=new Rt(0,0,0,0);return{setMask:function(he){ee!==he&&!N&&(n.colorMask(he,he,he,he),ee=he)},setLocked:function(he){N=he},setClear:function(he,fe,Ne,je,ce){ce===!0&&(he*=je,fe*=je,Ne*=je),se.set(he,fe,Ne,je),me.equals(se)===!1&&(n.clearColor(he,fe,Ne,je),me.copy(se))},reset:function(){N=!1,ee=null,me.set(-1,0,0,0)}}}function i(){let N=!1,se=!1,ee=null,me=null,he=null;return{setReversed:function(fe){if(se!==fe){let Ne=e.get("EXT_clip_control");fe?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),se=fe;let je=he;he=null,this.setClear(je)}},getReversed:function(){return se},setTest:function(fe){fe?Me(n.DEPTH_TEST):He(n.DEPTH_TEST)},setMask:function(fe){ee!==fe&&!N&&(n.depthMask(fe),ee=fe)},setFunc:function(fe){if(se&&(fe=Md[fe]),me!==fe){switch(fe){case jo:n.depthFunc(n.NEVER);break;case Qo:n.depthFunc(n.ALWAYS);break;case ea:n.depthFunc(n.LESS);break;case Hs:n.depthFunc(n.LEQUAL);break;case ta:n.depthFunc(n.EQUAL);break;case na:n.depthFunc(n.GEQUAL);break;case ia:n.depthFunc(n.GREATER);break;case sa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}me=fe}},setLocked:function(fe){N=fe},setClear:function(fe){he!==fe&&(he=fe,se&&(fe=1-fe),n.clearDepth(fe))},reset:function(){N=!1,ee=null,me=null,he=null,se=!1}}}function s(){let N=!1,se=null,ee=null,me=null,he=null,fe=null,Ne=null,je=null,ce=null;return{setTest:function(Ue){N||(Ue?Me(n.STENCIL_TEST):He(n.STENCIL_TEST))},setMask:function(Ue){se!==Ue&&!N&&(n.stencilMask(Ue),se=Ue)},setFunc:function(Ue,$e,we){(ee!==Ue||me!==$e||he!==we)&&(n.stencilFunc(Ue,$e,we),ee=Ue,me=$e,he=we)},setOp:function(Ue,$e,we){(fe!==Ue||Ne!==$e||je!==we)&&(n.stencilOp(Ue,$e,we),fe=Ue,Ne=$e,je=we)},setLocked:function(Ue){N=Ue},setClear:function(Ue){ce!==Ue&&(n.clearStencil(Ue),ce=Ue)},reset:function(){N=!1,se=null,ee=null,me=null,he=null,fe=null,Ne=null,je=null,ce=null}}}let r=new t,o=new i,a=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,x=[],v=null,m=!1,p=null,b=null,I=null,M=null,P=null,T=null,g=null,S=new Ke(0,0,0),C=0,E=!1,L=null,D=null,k=null,R=null,W=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,H=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(G)[1]),U=H>=1):G.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),U=H>=2);let J=null,te={},oe=n.getParameter(n.SCISSOR_BOX),be=n.getParameter(n.VIEWPORT),Q=new Rt().fromArray(oe),ue=new Rt().fromArray(be);function Se(N,se,ee,me){let he=new Uint8Array(4),fe=n.createTexture();n.bindTexture(N,fe),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ne=0;Ne<ee;Ne++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(se,0,n.RGBA,1,1,me,0,n.RGBA,n.UNSIGNED_BYTE,he):n.texImage2D(se+Ne,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,he);return fe}let Le={};Le[n.TEXTURE_2D]=Se(n.TEXTURE_2D,n.TEXTURE_2D,1),Le[n.TEXTURE_CUBE_MAP]=Se(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Le[n.TEXTURE_2D_ARRAY]=Se(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Le[n.TEXTURE_3D]=Se(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Me(n.DEPTH_TEST),o.setFunc(Hs),Tn(!1),Dt(Ec),Me(n.CULL_FACE),an(us);function Me(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function He(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function It(N,se){return d[N]!==se?(n.bindFramebuffer(N,se),d[N]=se,N===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=se),N===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=se),!0):!1}function Be(N,se){let ee=x,me=!1;if(N){ee=f.get(se),ee===void 0&&(ee=[],f.set(se,ee));let he=N.textures;if(ee.length!==he.length||ee[0]!==n.COLOR_ATTACHMENT0){for(let fe=0,Ne=he.length;fe<Ne;fe++)ee[fe]=n.COLOR_ATTACHMENT0+fe;ee.length=he.length,me=!0}}else ee[0]!==n.BACK&&(ee[0]=n.BACK,me=!0);me&&n.drawBuffers(ee)}function pt(N){return v!==N?(n.useProgram(N),v=N,!0):!1}let xt={[ds]:n.FUNC_ADD,[Xu]:n.FUNC_SUBTRACT,[qu]:n.FUNC_REVERSE_SUBTRACT};xt[Yu]=n.MIN,xt[Zu]=n.MAX;let st={[Ju]:n.ZERO,[$u]:n.ONE,[Ku]:n.SRC_COLOR,[Pc]:n.SRC_ALPHA,[id]:n.SRC_ALPHA_SATURATE,[td]:n.DST_COLOR,[Qu]:n.DST_ALPHA,[ju]:n.ONE_MINUS_SRC_COLOR,[Ic]:n.ONE_MINUS_SRC_ALPHA,[nd]:n.ONE_MINUS_DST_COLOR,[ed]:n.ONE_MINUS_DST_ALPHA,[sd]:n.CONSTANT_COLOR,[rd]:n.ONE_MINUS_CONSTANT_COLOR,[od]:n.CONSTANT_ALPHA,[ad]:n.ONE_MINUS_CONSTANT_ALPHA};function an(N,se,ee,me,he,fe,Ne,je,ce,Ue){if(N===us){m===!0&&(He(n.BLEND),m=!1);return}if(m===!1&&(Me(n.BLEND),m=!0),N!==Wu){if(N!==p||Ue!==E){if((b!==ds||P!==ds)&&(n.blendEquation(n.FUNC_ADD),b=ds,P=ds),Ue)switch(N){case ir:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ac:n.blendFunc(n.ONE,n.ONE);break;case Cc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Rc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ze("WebGLState: Invalid blending: ",N);break}else switch(N){case ir:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ac:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Cc:ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rc:ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ze("WebGLState: Invalid blending: ",N);break}I=null,M=null,T=null,g=null,S.set(0,0,0),C=0,p=N,E=Ue}return}he=he||se,fe=fe||ee,Ne=Ne||me,(se!==b||he!==P)&&(n.blendEquationSeparate(xt[se],xt[he]),b=se,P=he),(ee!==I||me!==M||fe!==T||Ne!==g)&&(n.blendFuncSeparate(st[ee],st[me],st[fe],st[Ne]),I=ee,M=me,T=fe,g=Ne),(je.equals(S)===!1||ce!==C)&&(n.blendColor(je.r,je.g,je.b,ce),S.copy(je),C=ce),p=N,E=!1}function Zt(N,se){N.side===hn?He(n.CULL_FACE):Me(n.CULL_FACE);let ee=N.side===Kt;se&&(ee=!ee),Tn(ee),N.blending===ir&&N.transparent===!1?an(us):an(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let me=N.stencilWrite;a.setTest(me),me&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),tn(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Me(n.SAMPLE_ALPHA_TO_COVERAGE):He(n.SAMPLE_ALPHA_TO_COVERAGE)}function Tn(N){L!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),L=N)}function Dt(N){N!==Hu?(Me(n.CULL_FACE),N!==D&&(N===Ec?n.cullFace(n.BACK):N===Gu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):He(n.CULL_FACE),D=N}function ti(N){N!==k&&(U&&n.lineWidth(N),k=N)}function tn(N,se,ee){N?(Me(n.POLYGON_OFFSET_FILL),(R!==se||W!==ee)&&(R=se,W=ee,o.getReversed()&&(se=-se,ee=-ee),n.polygonOffset(se,ee))):He(n.POLYGON_OFFSET_FILL)}function Nn(N){N?Me(n.SCISSOR_TEST):He(n.SCISSOR_TEST)}function Ln(N){N===void 0&&(N=n.TEXTURE0+Y-1),J!==N&&(n.activeTexture(N),J=N)}function Un(N,se,ee){ee===void 0&&(J===null?ee=n.TEXTURE0+Y-1:ee=J);let me=te[ee];me===void 0&&(me={type:void 0,texture:void 0},te[ee]=me),(me.type!==N||me.texture!==se)&&(J!==ee&&(n.activeTexture(ee),J=ee),n.bindTexture(N,se||Le[N]),me.type=N,me.texture=se)}function z(){let N=te[J];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Fn(){try{n.compressedTexImage2D(...arguments)}catch(N){ze("WebGLState:",N)}}function At(){try{n.compressedTexImage3D(...arguments)}catch(N){ze("WebGLState:",N)}}function Ct(){try{n.texSubImage2D(...arguments)}catch(N){ze("WebGLState:",N)}}function ve(){try{n.texSubImage3D(...arguments)}catch(N){ze("WebGLState:",N)}}function Jt(){try{n.compressedTexSubImage2D(...arguments)}catch(N){ze("WebGLState:",N)}}function Fe(){try{n.compressedTexSubImage3D(...arguments)}catch(N){ze("WebGLState:",N)}}function Ve(){try{n.texStorage2D(...arguments)}catch(N){ze("WebGLState:",N)}}function w(){try{n.texStorage3D(...arguments)}catch(N){ze("WebGLState:",N)}}function _(){try{n.texImage2D(...arguments)}catch(N){ze("WebGLState:",N)}}function q(){try{n.texImage3D(...arguments)}catch(N){ze("WebGLState:",N)}}function ae(N){return u[N]!==void 0?u[N]:n.getParameter(N)}function re(N,se){u[N]!==se&&(n.pixelStorei(N,se),u[N]=se)}function de(N){Q.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),Q.copy(N))}function _e(N){ue.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),ue.copy(N))}function ne(N,se){let ee=c.get(se);ee===void 0&&(ee=new WeakMap,c.set(se,ee));let me=ee.get(N);me===void 0&&(me=n.getUniformBlockIndex(se,N.name),n.uniformBlockBinding(se,me,me),ee.set(N,me))}function ie(N,se,ee){let he=c.get(se).get(N);l[he]!==ee&&(n.bindBufferBase(n.UNIFORM_BUFFER,he,ee),l[he]=ee)}function pe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},J=null,te={},d={},l={},f=new WeakMap,x=[],v=null,m=!1,p=null,b=null,I=null,M=null,P=null,T=null,g=null,S=new Ke(0,0,0),C=0,E=!1,L=null,D=null,k=null,R=null,W=null,Q.set(0,0,n.canvas.width,n.canvas.height),ue.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Me,disable:He,bindFramebuffer:It,drawBuffers:Be,useProgram:pt,setBlending:an,setMaterial:Zt,setFlipSided:Tn,setCullFace:Dt,setLineWidth:ti,setPolygonOffset:tn,setScissorTest:Nn,activeTexture:Ln,bindTexture:Un,unbindTexture:z,compressedTexImage2D:Fn,compressedTexImage3D:At,texImage2D:_,texImage3D:q,pixelStorei:re,getParameter:ae,updateUBOMapping:ne,uniformBlockBinding:ie,texStorage2D:Ve,texStorage3D:w,texSubImage2D:Ct,texSubImage3D:ve,compressedTexSubImage2D:Jt,compressedTexSubImage3D:Fe,scissor:de,viewport:_e,reset:pe}}function V_(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ke,h=new WeakMap,u=new Set,d,f=new WeakMap,x=new Set,v=new FinalizationRegistry(w=>x.delete(w)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(w,_){return m?new OffscreenCanvas(w,_):Ar("canvas")}function b(w,_,q){let ae=1,re=Ve(w);if((re.width>q||re.height>q)&&(ae=q/Math.max(re.width,re.height)),ae<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let de=Math.floor(ae*re.width),_e=Math.floor(ae*re.height);d===void 0&&(d=p(de,_e));let ne=_?p(de,_e):d;return ne.width=de,ne.height=_e,ne.getContext("2d").drawImage(w,0,0,de,_e),Oe("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+de+"x"+_e+")."),ne}else return"data"in w&&Oe("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),w;return w}function I(w){return w.generateMipmaps}function M(w){n.generateMipmap(w)}function P(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(w,_,q,ae,re,de=!1){if(w!==null){if(n[w]!==void 0)return n[w];Oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let _e;ae&&(_e=e.get("EXT_texture_norm16"),_e||Oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=_;if(_===n.RED&&(q===n.FLOAT&&(ne=n.R32F),q===n.HALF_FLOAT&&(ne=n.R16F),q===n.UNSIGNED_BYTE&&(ne=n.R8),q===n.UNSIGNED_SHORT&&_e&&(ne=_e.R16_EXT),q===n.SHORT&&_e&&(ne=_e.R16_SNORM_EXT)),_===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(ne=n.R8UI),q===n.UNSIGNED_SHORT&&(ne=n.R16UI),q===n.UNSIGNED_INT&&(ne=n.R32UI),q===n.BYTE&&(ne=n.R8I),q===n.SHORT&&(ne=n.R16I),q===n.INT&&(ne=n.R32I)),_===n.RG&&(q===n.FLOAT&&(ne=n.RG32F),q===n.HALF_FLOAT&&(ne=n.RG16F),q===n.UNSIGNED_BYTE&&(ne=n.RG8),q===n.UNSIGNED_SHORT&&_e&&(ne=_e.RG16_EXT),q===n.SHORT&&_e&&(ne=_e.RG16_SNORM_EXT)),_===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(ne=n.RG8UI),q===n.UNSIGNED_SHORT&&(ne=n.RG16UI),q===n.UNSIGNED_INT&&(ne=n.RG32UI),q===n.BYTE&&(ne=n.RG8I),q===n.SHORT&&(ne=n.RG16I),q===n.INT&&(ne=n.RG32I)),_===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(ne=n.RGB8UI),q===n.UNSIGNED_SHORT&&(ne=n.RGB16UI),q===n.UNSIGNED_INT&&(ne=n.RGB32UI),q===n.BYTE&&(ne=n.RGB8I),q===n.SHORT&&(ne=n.RGB16I),q===n.INT&&(ne=n.RGB32I)),_===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(ne=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(ne=n.RGBA16UI),q===n.UNSIGNED_INT&&(ne=n.RGBA32UI),q===n.BYTE&&(ne=n.RGBA8I),q===n.SHORT&&(ne=n.RGBA16I),q===n.INT&&(ne=n.RGBA32I)),_===n.RGB&&(q===n.UNSIGNED_SHORT&&_e&&(ne=_e.RGB16_EXT),q===n.SHORT&&_e&&(ne=_e.RGB16_SNORM_EXT),q===n.UNSIGNED_INT_5_9_9_9_REV&&(ne=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(ne=n.R11F_G11F_B10F)),_===n.RGBA){let ie=de?Er:it.getTransfer(re);q===n.FLOAT&&(ne=n.RGBA32F),q===n.HALF_FLOAT&&(ne=n.RGBA16F),q===n.UNSIGNED_BYTE&&(ne=ie===ft?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT&&_e&&(ne=_e.RGBA16_EXT),q===n.SHORT&&_e&&(ne=_e.RGBA16_SNORM_EXT),q===n.UNSIGNED_SHORT_4_4_4_4&&(ne=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(ne=n.RGB5_A1)}return(ne===n.R16F||ne===n.R32F||ne===n.RG16F||ne===n.RG32F||ne===n.RGBA16F||ne===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function g(w,_){let q;return w?_===null||_===Yn||_===ps?q=n.DEPTH24_STENCIL8:_===Zn?q=n.DEPTH32F_STENCIL8:_===rr&&(q=n.DEPTH24_STENCIL8,Oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Yn||_===ps?q=n.DEPTH_COMPONENT24:_===Zn?q=n.DEPTH_COMPONENT32F:_===rr&&(q=n.DEPTH_COMPONENT16),q}function S(w,_){return I(w)===!0||w.isFramebufferTexture&&w.minFilter!==on&&w.minFilter!==cn?Math.log2(Math.max(_.width,_.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?_.mipmaps.length:1}function C(w){let _=new WeakRef(w);i.get(w).__ref=_,x.add(_),v.register(w,_,_)}function E(w){let _=i.get(w).__ref;_!==void 0&&(x.delete(_),v.unregister(_))}function L(w){k(w.target)}function D(w){R(w.target)}function k(w){w.removeEventListener("dispose",L),E(w),Y(w),w.isVideoTexture&&h.delete(w),w.isHTMLTexture&&u.delete(w)}function R(w){w.removeEventListener("dispose",D),E(w),H(w)}function W(){for(let w of x){let _=w.deref();_!==void 0&&(_.isRenderTarget===!0?R(_):k(_))}x.clear(),u.clear()}function Y(w){let _=i.get(w);if(_.__webglInit===void 0)return;let q=w.source,ae=f.get(q);if(ae){let re=ae[_.__cacheKey];re.usedTimes--,re.usedTimes===0&&U(w),Object.keys(ae).length===0&&f.delete(q)}i.remove(w)}function U(w){let _=i.get(w);n.deleteTexture(_.__webglTexture);let q=w.source,ae=f.get(q);delete ae[_.__cacheKey],o.memory.textures--}function H(w){let _=i.get(w);_.__depthDisposeCallback&&_.__depthDisposeCallback();let q=w.depthTexture;if(q&&q.renderTarget===w&&k(q),w.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(_.__webglFramebuffer[re]))for(let de=0;de<_.__webglFramebuffer[re].length;de++)n.deleteFramebuffer(_.__webglFramebuffer[re][de]);else n.deleteFramebuffer(_.__webglFramebuffer[re]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[re])}else{if(Array.isArray(_.__webglFramebuffer))for(let re=0;re<_.__webglFramebuffer.length;re++)n.deleteFramebuffer(_.__webglFramebuffer[re]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let re=0;re<_.__webglColorRenderbuffer.length;re++)_.__webglColorRenderbuffer[re]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[re]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let ae=w.textures;for(let re=0,de=ae.length;re<de;re++){let _e=i.get(ae[re]);_e.__webglTexture&&(n.deleteTexture(_e.__webglTexture),o.memory.textures--),i.remove(ae[re])}i.remove(w)}let G=0;function J(){G=0}function te(){return G}function oe(w){G=w}function be(){let w=G;return w>=s.maxTextures&&Oe("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,w}function Q(w){let _=[];return _.push(w.wrapS),_.push(w.wrapT),_.push(w.wrapR||0),_.push(w.magFilter),_.push(w.minFilter),_.push(w.anisotropy),_.push(w.internalFormat),_.push(w.format),_.push(w.type),_.push(w.generateMipmaps),_.push(w.mipmapsAutoUpdate),_.push(w.premultiplyAlpha),_.push(w.flipY),_.push(w.unpackAlignment),_.push(w.colorSpace),_.join()}function ue(w,_){let q=i.get(w);if(w.isVideoTexture&&Jt(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&q.__version!==w.version){let ae=w.image;if(ae===null)Oe("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)Oe("WebGLRenderer: Texture marked for update but image is incomplete");else{Zt(q,w,_);return}}else w.isExternalTexture&&(q.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+_)}function Se(w,_){let q=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&q.__version!==w.version){Zt(q,w,_);return}else w.isExternalTexture&&(q.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+_)}function Le(w,_){let q=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&q.__version!==w.version){Zt(q,w,_);return}t.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+_)}function Me(w,_){let q=i.get(w);if(w.version>0&&q.__version!==w.version){Tn(q,w,_);return}t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+_)}let He={[Gs]:n.REPEAT,[ii]:n.CLAMP_TO_EDGE,[ra]:n.MIRRORED_REPEAT},It={[on]:n.NEAREST,[hd]:n.NEAREST_MIPMAP_NEAREST,[Zr]:n.NEAREST_MIPMAP_LINEAR,[cn]:n.LINEAR,[Da]:n.LINEAR_MIPMAP_NEAREST,[Pi]:n.LINEAR_MIPMAP_LINEAR},Be={[pd]:n.NEVER,[Jc]:n.ALWAYS,[md]:n.LESS,[Yc]:n.LEQUAL,[gd]:n.EQUAL,[Zc]:n.GEQUAL,[xd]:n.GREATER,[_d]:n.NOTEQUAL};function pt(w,_){if(_.type===Zn&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===cn||_.magFilter===Da||_.magFilter===Zr||_.magFilter===Pi||_.minFilter===cn||_.minFilter===Da||_.minFilter===Zr||_.minFilter===Pi)&&Oe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(w,n.TEXTURE_WRAP_S,He[_.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,He[_.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,He[_.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,It[_.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,It[_.minFilter]),_.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,Be[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===on||_.minFilter!==Zr&&_.minFilter!==Pi||_.type===Zn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(w,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function xt(w,_){let q=!1;w.__webglInit===void 0&&(w.__webglInit=!0,_.addEventListener("dispose",L),C(_));let ae=_.source,re=f.get(ae);re===void 0&&(re={},f.set(ae,re));let de=Q(_);if(de!==w.__cacheKey){re[de]===void 0&&(re[de]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,q=!0),re[de].usedTimes++;let _e=re[w.__cacheKey];_e!==void 0&&(re[w.__cacheKey].usedTimes--,_e.usedTimes===0&&U(_)),w.__cacheKey=de,w.__webglTexture=re[de].texture}return q}function st(w,_,q){return Math.floor(Math.floor(w/q)/_)}function an(w,_,q,ae){let de=w.updateRanges;if(de.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,_.width,_.height,q,ae,_.data);else{de.sort((N,se)=>N.start-se.start);let _e=0;for(let N=1;N<de.length;N++){let se=de[_e],ee=de[N],me=se.start+se.count,he=st(ee.start,_.width,4),fe=st(se.start,_.width,4);ee.start<=me+1&&he===fe&&st(ee.start+ee.count-1,_.width,4)===he?se.count=Math.max(se.count,ee.start+ee.count-se.start):(++_e,de[_e]=ee)}de.length=_e+1;let ne=t.getParameter(n.UNPACK_ROW_LENGTH),ie=t.getParameter(n.UNPACK_SKIP_PIXELS),pe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,_.width);for(let N=0,se=de.length;N<se;N++){let ee=de[N],me=Math.floor(ee.start/4),he=Math.ceil(ee.count/4),fe=me%_.width,Ne=Math.floor(me/_.width),je=he,ce=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ne),t.texSubImage2D(n.TEXTURE_2D,0,fe,Ne,je,ce,q,ae,_.data)}w.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ne),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(n.UNPACK_SKIP_ROWS,pe)}}function Zt(w,_,q){let ae=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(ae=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(ae=n.TEXTURE_3D);let re=xt(w,_),de=_.source;t.bindTexture(ae,w.__webglTexture,n.TEXTURE0+q);let _e=i.get(de);if(de.version!==_e.__version||re===!0){if(t.activeTexture(n.TEXTURE0+q),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let ce=it.getPrimaries(it.workingColorSpace),Ue=_.colorSpace===Di?null:it.getPrimaries(_.colorSpace),$e=_.colorSpace===Di||ce===Ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e)}t.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment);let ie=b(_.image,!1,s.maxTextureSize);ie=Fe(_,ie);let pe=r.convert(_.format,_.colorSpace),N=r.convert(_.type),se=T(_.internalFormat,pe,N,_.normalized,_.colorSpace,_.isVideoTexture);pt(ae,_);let ee,me=_.mipmaps,he=_.isVideoTexture!==!0,fe=_e.__version===void 0||re===!0,Ne=de.dataReady,je=S(_,ie);if(_.isDepthTexture)se=g(_.format===Ii,_.type),fe&&(he?t.texStorage2D(n.TEXTURE_2D,1,se,ie.width,ie.height):t.texImage2D(n.TEXTURE_2D,0,se,ie.width,ie.height,0,pe,N,null));else if(_.isDataTexture)if(me.length>0){he&&fe&&t.texStorage2D(n.TEXTURE_2D,je,se,me[0].width,me[0].height);for(let ce=0,Ue=me.length;ce<Ue;ce++)ee=me[ce],he?Ne&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,ee.width,ee.height,pe,N,ee.data):t.texImage2D(n.TEXTURE_2D,ce,se,ee.width,ee.height,0,pe,N,ee.data);_.generateMipmaps=!1}else he?(fe&&t.texStorage2D(n.TEXTURE_2D,je,se,ie.width,ie.height),Ne&&an(_,ie,pe,N)):t.texImage2D(n.TEXTURE_2D,0,se,ie.width,ie.height,0,pe,N,ie.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){he&&fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,je,se,me[0].width,me[0].height,ie.depth);for(let ce=0,Ue=me.length;ce<Ue;ce++)if(ee=me[ce],_.format!==$n)if(pe!==null)if(he){if(Ne)if(_.layerUpdates.size>0){let $e=oh(ee.width,ee.height,_.format,_.type);for(let we of _.layerUpdates){let mt=ee.data.subarray(we*$e/ee.data.BYTES_PER_ELEMENT,(we+1)*$e/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,we,ee.width,ee.height,1,pe,mt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,ee.width,ee.height,ie.depth,pe,ee.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ce,se,ee.width,ee.height,ie.depth,0,ee.data,0,0);else Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?Ne&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,ee.width,ee.height,ie.depth,pe,N,ee.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ce,se,ee.width,ee.height,ie.depth,0,pe,N,ee.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{he&&fe&&t.texStorage2D(n.TEXTURE_2D,je,se,me[0].width,me[0].height);for(let ce=0,Ue=me.length;ce<Ue;ce++)ee=me[ce],_.format!==$n?pe!==null?he?Ne&&t.compressedTexSubImage2D(n.TEXTURE_2D,ce,0,0,ee.width,ee.height,pe,ee.data):t.compressedTexImage2D(n.TEXTURE_2D,ce,se,ee.width,ee.height,0,ee.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?Ne&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,ee.width,ee.height,pe,N,ee.data):t.texImage2D(n.TEXTURE_2D,ce,se,ee.width,ee.height,0,pe,N,ee.data)}else if(_.isDataArrayTexture)if(he){if(fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,je,se,ie.width,ie.height,ie.depth),Ne)if(_.layerUpdates.size>0){let ce=oh(ie.width,ie.height,_.format,_.type);for(let Ue of _.layerUpdates){let $e=ie.data.subarray(Ue*ce/ie.data.BYTES_PER_ELEMENT,(Ue+1)*ce/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ue,ie.width,ie.height,1,pe,N,$e)}_.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,pe,N,ie.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,se,ie.width,ie.height,ie.depth,0,pe,N,ie.data);else if(_.isData3DTexture)he?(fe&&t.texStorage3D(n.TEXTURE_3D,je,se,ie.width,ie.height,ie.depth),Ne&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,pe,N,ie.data)):t.texImage3D(n.TEXTURE_3D,0,se,ie.width,ie.height,ie.depth,0,pe,N,ie.data);else if(_.isFramebufferTexture){if(fe)if(he)t.texStorage2D(n.TEXTURE_2D,je,se,ie.width,ie.height);else{let ce=ie.width,Ue=ie.height;for(let $e=0;$e<je;$e++)t.texImage2D(n.TEXTURE_2D,$e,se,ce,Ue,0,pe,N,null),ce>>=1,Ue>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in n){let ce=n.canvas;if(ce.hasAttribute("layoutsubtree")||ce.setAttribute("layoutsubtree","true"),ie.parentNode!==ce){ce.appendChild(ie),u.add(_),ce.onpaint=Ue=>{let $e=Ue.changedElements;for(let we of u)$e.includes(we.image)&&(we.needsUpdate=!0)},ce.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ie);else{let $e=n.RGBA,we=n.RGBA,mt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,$e,we,mt,ie)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(me.length>0){if(he&&fe){let ce=Ve(me[0]);t.texStorage2D(n.TEXTURE_2D,je,se,ce.width,ce.height)}for(let ce=0,Ue=me.length;ce<Ue;ce++)ee=me[ce],he?Ne&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,pe,N,ee):t.texImage2D(n.TEXTURE_2D,ce,se,pe,N,ee);_.generateMipmaps=!1}else if(he){if(fe){let ce=Ve(ie);t.texStorage2D(n.TEXTURE_2D,je,se,ce.width,ce.height)}Ne&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,pe,N,ie)}else t.texImage2D(n.TEXTURE_2D,0,se,pe,N,ie);I(_)&&_.mipmapsAutoUpdate===!0&&M(ae),_e.__version=de.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function Tn(w,_,q){if(_.image.length!==6)return;let ae=xt(w,_),re=_.source;t.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+q);let de=i.get(re);if(re.version!==de.__version||ae===!0){t.activeTexture(n.TEXTURE0+q);let _e=it.getPrimaries(it.workingColorSpace),ne=_.colorSpace===Di?null:it.getPrimaries(_.colorSpace),ie=_.colorSpace===Di||_e===ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let pe=_.isCompressedTexture||_.image[0].isCompressedTexture,N=_.image[0]&&_.image[0].isDataTexture,se=[];for(let we=0;we<6;we++)!pe&&!N?se[we]=b(_.image[we],!0,s.maxCubemapSize):se[we]=N?_.image[we].image:_.image[we],se[we]=Fe(_,se[we]);let ee=se[0],me=r.convert(_.format,_.colorSpace),he=r.convert(_.type),fe=T(_.internalFormat,me,he,_.normalized,_.colorSpace),Ne=_.isVideoTexture!==!0,je=de.__version===void 0||ae===!0,ce=re.dataReady,Ue=S(_,ee);pt(n.TEXTURE_CUBE_MAP,_);let $e;if(_.isDepthTexture){if(fe=g(_.format===Ii,_.type),je)if(Ne)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,fe,ee.width,ee.height);else for(let we=0;we<6;we++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,fe,ee.width,ee.height,0,me,he,null)}else if(pe){Ne&&je&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ue,fe,ee.width,ee.height);for(let we=0;we<6;we++){$e=se[we].mipmaps;for(let mt=0;mt<$e.length;mt++){let nn=$e[mt];_.format!==$n?me!==null?Ne?ce&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,mt,0,0,nn.width,nn.height,me,nn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,mt,fe,nn.width,nn.height,0,nn.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ne?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,mt,0,0,nn.width,nn.height,me,he,nn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,mt,fe,nn.width,nn.height,0,me,he,nn.data)}}}else{if($e=_.mipmaps,Ne&&je){$e.length>0&&Ue++;let we=Ve(se[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ue,fe,we.width,we.height)}for(let we=0;we<6;we++)if(N){Ne?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,se[we].width,se[we].height,me,he,se[we].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,fe,se[we].width,se[we].height,0,me,he,se[we].data);for(let mt=0;mt<$e.length;mt++){let ki=$e[mt].image[we].image;Ne?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,mt+1,0,0,ki.width,ki.height,me,he,ki.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,mt+1,fe,ki.width,ki.height,0,me,he,ki.data)}}else{Ne?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,me,he,se[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,fe,me,he,se[we]);for(let mt=0;mt<$e.length;mt++){let nn=$e[mt];Ne?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,mt+1,0,0,me,he,nn.image[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,mt+1,fe,me,he,nn.image[we])}}}I(_)&&_.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),de.__version=re.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function Dt(w,_,q,ae,re,de){let _e=r.convert(q.format,q.colorSpace),ne=r.convert(q.type),ie=T(q.internalFormat,_e,ne,q.normalized,q.colorSpace),pe=i.get(_),N=i.get(q);if(N.__renderTarget=_,!pe.__hasExternalTextures){let se=Math.max(1,_.width>>de),ee=Math.max(1,_.height>>de);re===n.TEXTURE_3D||re===n.TEXTURE_2D_ARRAY?t.texImage3D(re,de,ie,se,ee,_.depth,0,_e,ne,null):t.texImage2D(re,de,ie,se,ee,0,_e,ne,null)}t.bindFramebuffer(n.FRAMEBUFFER,w),ve(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ae,re,N.__webglTexture,0,Ct(_)):(re===n.TEXTURE_2D||re>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ae,re,N.__webglTexture,de),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ti(w,_,q){if(n.bindRenderbuffer(n.RENDERBUFFER,w),_.depthBuffer){let ae=_.depthTexture,re=ae&&ae.isDepthTexture?ae.type:null,de=g(_.stencilBuffer,re),_e=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ve(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ct(_),de,_.width,_.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ct(_),de,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,de,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,_e,n.RENDERBUFFER,w)}else{let ae=_.textures;for(let re=0;re<ae.length;re++){let de=ae[re],_e=r.convert(de.format,de.colorSpace),ne=r.convert(de.type),ie=T(de.internalFormat,_e,ne,de.normalized,de.colorSpace);ve(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ct(_),ie,_.width,_.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ct(_),ie,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,ie,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function tn(w,_,q){let ae=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,w),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let re=i.get(_.depthTexture);re.__renderTarget=_;let de=ae?_.depthTexture.image[0]:_.depthTexture.image;(!re.__webglTexture||de.width!==_.width||de.height!==_.height)&&(de.width=_.width,de.height=_.height,_.depthTexture.needsUpdate=!0),ae?Me(_.depthTexture,0):ue(_.depthTexture,0);let _e=re.__webglTexture,ne=Ct(_),ie=ae?n.TEXTURE_CUBE_MAP_POSITIVE_X+q:n.TEXTURE_2D,pe=_.depthTexture.format===Ii?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(_.depthTexture.format===wi)ve(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,ie,_e,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,pe,ie,_e,0);else if(_.depthTexture.format===Ii)ve(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,ie,_e,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,pe,ie,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Nn(w){let _=i.get(w),q=w.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==w.depthTexture){let ae=w.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),ae){let re=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,ae.removeEventListener("dispose",re)};ae.addEventListener("dispose",re),_.__depthDisposeCallback=re}_.__boundDepthTexture=ae}if(w.depthTexture&&!_.__autoAllocateDepthBuffer)if(q)for(let ae=0;ae<6;ae++)tn(_.__webglFramebuffer[ae],w,ae);else w.texture.mipmaps.length>0?tn(_.__webglFramebuffer[0],w,0):tn(_.__webglFramebuffer,w,0);else if(q){_.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[ae]),_.__webglDepthbuffer[ae]===void 0)_.__webglDepthbuffer[ae]=n.createRenderbuffer(),ti(_.__webglDepthbuffer[ae],w,!1);else{let re=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=_.__webglDepthbuffer[ae];n.bindRenderbuffer(n.RENDERBUFFER,de),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,de)}}else if(w.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),ti(_.__webglDepthbuffer,w,!1);else{let re=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,de),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,de)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ln(w,_,q){let ae=i.get(w);_!==void 0&&Dt(ae.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&Nn(w)}function Un(w){let _=w.texture,q=i.get(w),ae=i.get(_);w.addEventListener("dispose",D),C(w);let re=w.textures,de=w.isWebGLCubeRenderTarget===!0,_e=re.length>1;if(_e||(ae.__webglTexture===void 0&&(ae.__webglTexture=n.createTexture()),ae.__version=_.version,o.memory.textures++),de){q.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(_.mipmaps.length>0){q.__webglFramebuffer[ne]=[];for(let ie=0;ie<_.mipmaps.length;ie++)q.__webglFramebuffer[ne][ie]=n.createFramebuffer()}else q.__webglFramebuffer[ne]=n.createFramebuffer()}else{if(_.mipmaps.length>0){q.__webglFramebuffer=[];for(let ne=0;ne<_.mipmaps.length;ne++)q.__webglFramebuffer[ne]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(_e)for(let ne=0,ie=re.length;ne<ie;ne++){let pe=i.get(re[ne]);pe.__webglTexture===void 0&&(pe.__webglTexture=n.createTexture(),o.memory.textures++)}if(w.samples>0&&ve(w)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ne=0;ne<re.length;ne++){let ie=re[ne];q.__webglColorRenderbuffer[ne]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[ne]);let pe=r.convert(ie.format,ie.colorSpace),N=r.convert(ie.type),se=T(ie.internalFormat,pe,N,ie.normalized,ie.colorSpace,w.isXRRenderTarget===!0),ee=Ct(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,ee,se,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ne,n.RENDERBUFFER,q.__webglColorRenderbuffer[ne])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),ti(q.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(de){t.bindTexture(n.TEXTURE_CUBE_MAP,ae.__webglTexture),pt(n.TEXTURE_CUBE_MAP,_);for(let ne=0;ne<6;ne++)if(_.mipmaps.length>0)for(let ie=0;ie<_.mipmaps.length;ie++)Dt(q.__webglFramebuffer[ne][ie],w,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ie);else Dt(q.__webglFramebuffer[ne],w,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);I(_)?M(n.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}else if(_e){for(let ne=0,ie=re.length;ne<ie;ne++){let pe=re[ne],N=i.get(pe),se=n.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(se=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(se,N.__webglTexture),pt(se,pe),Dt(q.__webglFramebuffer,w,pe,n.COLOR_ATTACHMENT0+ne,se,0),I(pe)&&M(se)}t.unbindTexture()}else{let ne=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ne=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ne,ae.__webglTexture),pt(ne,_),_.mipmaps.length>0)for(let ie=0;ie<_.mipmaps.length;ie++)Dt(q.__webglFramebuffer[ie],w,_,n.COLOR_ATTACHMENT0,ne,ie);else Dt(q.__webglFramebuffer,w,_,n.COLOR_ATTACHMENT0,ne,0);I(_)?M(ne):_.mipmaps.length>0&&n.texParameteri(ne,n.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}w.depthBuffer&&Nn(w)}function z(w){let _=w.textures;for(let q=0,ae=_.length;q<ae;q++){let re=_[q];if(I(re)&&re.mipmapsAutoUpdate===!0){let de=P(w),_e=i.get(re).__webglTexture;t.bindTexture(de,_e),M(de),t.unbindTexture()}}}let Fn=[];function At(w){if(w.samples>0){if(ve(w)===!1){let _=w.textures,q=w.width,ae=w.height,re=n.COLOR_BUFFER_BIT,de=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=i.get(w),ne=_.length>1;if(ne)for(let pe=0;pe<_.length;pe++)t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let pe=0;pe<_.length;pe++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(re|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(re|=n.STENCIL_BUFFER_BIT)),ne){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_e.__webglColorRenderbuffer[pe]);let N=i.get(_[pe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,N,0)}n.blitFramebuffer(0,0,q,ae,0,0,q,ae,re,n.NEAREST),l===!0&&(Fn.length=0,Fn.push(n.COLOR_ATTACHMENT0+pe),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&Fn.push(de),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Fn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ne)for(let pe=0;pe<_.length;pe++){t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,_e.__webglColorRenderbuffer[pe]);let N=i.get(_[pe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,N,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let _=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function Ct(w){return Math.min(s.maxSamples,w.samples)}function ve(w){let _=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Jt(w){let _=o.render.frame;h.get(w)!==_&&(h.set(w,_),w.update())}function Fe(w,_){let q=w.colorSpace,ae=w.format,re=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||q!==hs&&q!==Di&&(it.getTransfer(q)===ft?(ae!==$n||re!==An)&&Oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ze("WebGLTextures: Unsupported texture color space:",q)),_}function Ve(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=be,this.resetTextureUnits=J,this.getTextureUnits=te,this.setTextureUnits=oe,this.setTexture2D=ue,this.setTexture2DArray=Se,this.setTexture3D=Le,this.setTextureCube=Me,this.rebindTextures=Ln,this.setupRenderTarget=Un,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=Nn,this.setupFrameBufferTexture=Dt,this.useMultisampledRTT=ve,this.dispose=W}function W_(n,e){function t(i,s=Di){let r,o=it.getTransfer(s);if(i===An)return n.UNSIGNED_BYTE;if(i===La)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ua)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Gc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Vc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===kc)return n.BYTE;if(i===Hc)return n.SHORT;if(i===rr)return n.UNSIGNED_SHORT;if(i===Na)return n.INT;if(i===Yn)return n.UNSIGNED_INT;if(i===Zn)return n.FLOAT;if(i===Jn)return n.HALF_FLOAT;if(i===Wc)return n.ALPHA;if(i===Xc)return n.RGB;if(i===$n)return n.RGBA;if(i===wi)return n.DEPTH_COMPONENT;if(i===Ii)return n.DEPTH_STENCIL;if(i===qc)return n.RED;if(i===Fa)return n.RED_INTEGER;if(i===es)return n.RG;if(i===Oa)return n.RG_INTEGER;if(i===Ba)return n.RGBA_INTEGER;if(i===Jr||i===$r||i===Kr||i===jr)if(o===ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Jr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Jr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===$r)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Kr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===jr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===za||i===ka||i===Ha||i===Ga)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===za)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ka)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ha)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ga)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Va||i===Wa||i===Xa||i===qa||i===Ya||i===Qr||i===Za)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Va||i===Wa)return o===ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Xa)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===qa)return r.COMPRESSED_R11_EAC;if(i===Ya)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Qr)return r.COMPRESSED_RG11_EAC;if(i===Za)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ja||i===$a||i===Ka||i===ja||i===Qa||i===el||i===tl||i===nl||i===il||i===sl||i===rl||i===ol||i===al||i===ll)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ja)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===$a)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ka)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ja)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Qa)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===el)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===tl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===nl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===il)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===sl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===rl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ol)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===al)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ll)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===cl||i===hl||i===ul)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===cl)return o===ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===hl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ul)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===dl||i===fl||i===eo||i===pl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===dl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===fl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===eo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===pl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ps?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var X_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,q_=`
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

}`,vh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new zr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new ai({vertexShader:X_,fragmentShader:q_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new lt(new Ji(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bh=class extends si{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,x=null,v=typeof XRWebGLBinding<"u",m=new vh,p={},b=t.getContextAttributes(),I=null,M=null,P=[],T=[],g=new ke,S=null,C=null,E=new vn;E.viewport=new Rt;let L=new vn;L.viewport=new Rt;let D=[E,L],k=new Aa,R=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ue=P[Q];return ue===void 0&&(ue=new Zs,P[Q]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(Q){let ue=P[Q];return ue===void 0&&(ue=new Zs,P[Q]=ue),ue.getGripSpace()},this.getHand=function(Q){let ue=P[Q];return ue===void 0&&(ue=new Zs,P[Q]=ue),ue.getHandSpace()};function Y(Q){let ue=T.indexOf(Q.inputSource);if(ue===-1)return;let Se=P[ue];Se!==void 0&&(Se.update(Q.inputSource,Q.frame,c||o),Se.dispatchEvent({type:Q.type,data:Q.inputSource}))}function U(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",H);for(let Q=0;Q<P.length;Q++){let ue=T[Q];ue!==null&&(T[Q]=null,P[Q].disconnect(ue))}R=null,W=null,m.reset();for(let Q in p)delete p[Q];if(e.setRenderTarget(I),f=null,d=null,u=null,s=null,M=null,be.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(g.width,g.height,!1),C!==null){let Q=C.camera;Q.fov=C.fov,Q.zoom=C.zoom,Q.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,i.isPresenting===!0&&Oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,i.isPresenting===!0&&Oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(I=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",U),s.addEventListener("inputsourceschange",H),b.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(g),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,Le=null,Me=null;b.depth&&(Me=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=b.stencil?Ii:wi,Le=b.stencil?ps:Yn);let He={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(He),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Mn(d.textureWidth,d.textureHeight,{format:$n,type:An,depthTexture:new Ci(d.textureWidth,d.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Se={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Se),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Mn(f.framebufferWidth,f.framebufferHeight,{format:$n,type:An,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),be.setContext(s),be.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H(Q){for(let ue=0;ue<Q.removed.length;ue++){let Se=Q.removed[ue],Le=T.indexOf(Se);Le>=0&&(T[Le]=null,P[Le].disconnect(Se))}for(let ue=0;ue<Q.added.length;ue++){let Se=Q.added[ue],Le=T.indexOf(Se);if(Le===-1){for(let He=0;He<P.length;He++)if(He>=T.length){T.push(Se),Le=He;break}else if(T[He]===null){T[He]=Se,Le=He;break}if(Le===-1)break}let Me=P[Le];Me&&Me.connect(Se)}}function G(Q,ue){ue===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ue.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let ue=Q.near,Se=Q.far;m.texture!==null&&(m.depthNear>0&&(ue=m.depthNear),m.depthFar>0&&(Se=m.depthFar)),k.near=L.near=E.near=ue,k.far=L.far=E.far=Se,(R!==k.near||W!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),R=k.near,W=k.far),k.layers.mask=Q.layers.mask|6,E.layers.mask=k.layers.mask&-5,L.layers.mask=k.layers.mask&-3;let Le=Q.parent,Me=k.cameras;G(k,Le);for(let He=0;He<Me.length;He++)G(Me[He],Le);k.projectionMatrix.copy(E.projectionMatrix),k.projectionMatrixInverse.copy(E.projectionMatrixInverse),C===null&&Q.isPerspectiveCamera&&(C={camera:Q,fov:Q.fov,zoom:Q.zoom}),J(Q,k,Le)};function J(Q,ue,Se){Se===null?Q.matrix.copy(ue.matrixWorld):(Q.matrix.copy(Se.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ue.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ue.projectionMatrix),Q.projectionMatrixInverse.copy(ue.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Xs*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Q){l=Q,d!==null&&(d.fixedFoveation=Q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(Q){return p[Q]};let te=null;function oe(Q,ue){if(h=ue.getViewerPose(c||o),x=ue,h!==null){let Se=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let Le=!1;Se.length!==k.cameras.length&&(k.cameras.length=0,Le=!0);for(let Be=0;Be<Se.length;Be++){let pt=Se[Be],xt=null;if(f!==null)xt=f.getViewport(pt);else{let an=u.getViewSubImage(d,pt);xt=an.viewport,Be===0&&(e.setRenderTargetTextures(M,an.colorTexture,an.depthStencilTexture),e.setRenderTarget(M))}let st=D[Be];st===void 0&&(st=new vn,st.layers.enable(Be),st.viewport=new Rt,D[Be]=st),st.matrix.fromArray(pt.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(pt.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(xt.x,xt.y,xt.width,xt.height),Be===0&&(k.matrix.copy(st.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Le===!0&&k.cameras.push(st)}let Me=s.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let Be=u.getDepthInformation(Se[0]);Be&&Be.isValid&&Be.texture&&m.init(Be,s.renderState)}if(Me&&Me.includes("camera-access")&&v){e.state.unbindTexture(),u=i.getBinding();for(let Be=0;Be<Se.length;Be++){let pt=Se[Be].camera;if(pt){let xt=p[pt];xt||(xt=new zr,p[pt]=xt);let st=u.getCameraImage(pt);xt.sourceTexture=st}}}}for(let Se=0;Se<P.length;Se++){let Le=T[Se],Me=P[Se];Le!==null&&Me!==void 0&&Me.update(Le,ue,c||o)}te&&te(Q,ue),ue.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ue}),x=null}let be=new Jd;be.setAnimationLoop(oe),this.setAnimationLoop=function(Q){te=Q},this.dispose=function(){}}},Y_=new gt,of=new Ge;of.set(-1,0,0,0,1,0,0,0,1);function Z_(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,ih(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,I,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),x(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,b,I):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Kt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Kt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=e.get(p),I=b.envMap,M=b.envMapRotation;I&&(m.envMap.value=I,m.envMapRotation.value.setFromMatrix4(Y_.makeRotationFromEuler(M)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(of),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,I){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=I*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,b){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Kt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let b=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function J_(n,e,t,i){let s={},r={};function o(b,I){let M=I.program;i.uniformBlockBinding(b,M,s[b.id])}function a(b,I){let M=s[b.id];M===void 0&&(x(b),M=l(b),s[b.id]=M,b.addEventListener("dispose",m));let P=I.program;i.updateUBOMapping(b,P);let T=e.render.frame;r[b.id]!==T&&(c(b),r[b.id]=T)}function l(b){let I=n.createBuffer(),M=b.__size,P=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,I),n.bufferData(n.UNIFORM_BUFFER,M,P),n.bindBuffer(n.UNIFORM_BUFFER,null),I}function c(b){let I=s[b.id],M=b.uniforms,P=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,I);for(let T=0,g=M.length;T<g;T++){let S=M[T];if(Array.isArray(S))for(let C=0,E=S.length;C<E;C++)h(S[C],T,C,P);else h(S,T,0,P)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(b,I,M,P){if(d(b,I,M,P)===!0){let T=b.__offset,g=b.value;if(Array.isArray(g)){let S=0;for(let C=0;C<g.length;C++){let E=g[C],L=v(E,!0);u(E,b.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,b.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,b.__data)}}function u(b,I,M){typeof b=="number"||typeof b=="boolean"?I[M]=b:b.isMatrix3?(I[M]=b.elements[0],I[M+1]=b.elements[1],I[M+2]=b.elements[2],I[M+3]=0,I[M+4]=b.elements[3],I[M+5]=b.elements[4],I[M+6]=b.elements[5],I[M+7]=0,I[M+8]=b.elements[6],I[M+9]=b.elements[7],I[M+10]=b.elements[8],I[M+11]=0):ArrayBuffer.isView(b)?I.set(b.subarray(0,I.length-M),M):b.toArray(I,M)}function d(b,I,M,P){let T=b.value,g=I+"_"+M;if(Array.isArray(T)){P[g]===void 0&&(P[g]=[]);let S=P[g],C=!1;for(let E=0;E<T.length;E++)f(T[E],S,E)===!0&&(C=!0);return C}return f(T,P,g)}function f(b,I,M){if(I[M]===void 0)return typeof b=="number"||typeof b=="boolean"?I[M]=b:ArrayBuffer.isView(b)?I[M]=b.slice():I[M]=b.clone(),!0;{let P=I[M];if(typeof b=="number"||typeof b=="boolean"){if(P!==b)return I[M]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(P.equals(b)===!1)return P.copy(b),!0}}return!1}function x(b){let I=b.uniforms,M=0,P=16;for(let g=0,S=I.length;g<S;g++){let C=Array.isArray(I[g])?I[g]:[I[g]];for(let E=0,L=C.length;E<L;E++){let D=C[E],k=Array.isArray(D.value)?D.value:[D.value],R=Array.isArray(I[g])||Array.isArray(D.value),W=M;for(let U=0,H=k.length;U<H;U++){let G=k[U],J=v(G,R),te=M%P,oe=te%J.boundary,be=te+oe;M+=oe,be!==0&&P-be<J.storage&&(M+=P-be),U===0&&(W=M),M+=J.storage}let Y=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new Y((M-W)/Float32Array.BYTES_PER_ELEMENT),D.__offset=W}}let T=M%P;return T>0&&(M+=P-T),b.__size=M,b.__cache={},this}function v(b,I){let M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=16,M.storage=48):b.isMatrix4?(M.boundary=16,M.storage=64):b.isTexture?Oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(M.boundary=16,M.storage=b.byteLength):Oe("WebGLRenderer: Unsupported uniform value type.",b),I===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(b){let I=b.target;I.removeEventListener("dispose",m),n.deleteBuffer(s[I.id]),delete s[I.id],delete r[I.id]}function p(){for(let b in s)n.deleteBuffer(s[b]);s={},r={}}return{bind:o,update:a,dispose:p}}var $_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ci=null;function K_(){return ci===null&&(ci=new ua($_,16,16,es,Jn),ci.name="DFG_LUT",ci.minFilter=cn,ci.magFilter=cn,ci.wrapS=ii,ci.wrapT=ii,ci.generateMipmaps=!1,ci.needsUpdate=!0),ci}var vl=class{constructor(e={}){let{canvas:t=yd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=An}=e;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=o;let v=f,m=new Set([Ba,Oa,Fa]),p=new Set([An,Yn,rr,ps,La,Ua]),b=new Uint32Array(4),I=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},P=null,T=null,g=[],S=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,L=!1,D=null,k=null,R=null,W=null;this._outputColorSpace=Pn;let Y=0,U=0,H=null,G=-1,J=null,te=new Rt,oe=new Rt,be=null,Q=new Ke(0),ue=0,Se=t.width,Le=t.height,Me=1,He=null,It=null,Be=new Rt(0,0,Se,Le),pt=new Rt(0,0,Se,Le),xt=!1,st=new Yi,an=new da,Zt=!1,Tn=!1,Dt=new gt,ti=new V,tn=new Rt,Nn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ln=!1;function Un(){return H===null?Me:1}let z=i;function Fn(y,F){return t.getContext(y,F)}let At,Ct,ve,Jt,Fe,Ve,w,_,q,ae,re,de,_e,ne,ie,pe,N,se,ee,me,he,fe,Ne;try{let y={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ue,!1),t.addEventListener("webglcontextrestored",$e,!1),t.addEventListener("webglcontextcreationerror",we,!1),z===null){let F="webgl2";if(z=Fn(F,y),z===null)throw Fn(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}je()}catch(y){throw t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",we,!1),ze("WebGLRenderer: "+y.message),y}function je(){At=new lx(z),At.init(),he=new W_(z,At),Ct=new Kg(z,At,e,he),ve=new G_(z,At),Ct.reversedDepthBuffer&&d&&ve.buffers.depth.setReversed(!0),k=z.createFramebuffer(),R=z.createFramebuffer(),W=z.createFramebuffer(),Jt=new ux(z),Fe=new C_,Ve=new V_(z,At,ve,Fe,Ct,he,Jt),w=new ax(E),_=new f0(z),fe=new Jg(z,_),q=new cx(z,_,Jt,fe),ae=new fx(z,q,_,fe,Jt),se=new dx(z,Ct,Ve),ie=new jg(Fe),re=new A_(E,w,At,Ct,fe,ie),de=new Z_(E,Fe),_e=new P_,ne=new F_(At),N=new Zg(E,w,ve,ae,x,l),pe=new H_(E,ae,Ct),Ne=new J_(z,Jt,Ct,ve),ee=new $g(z,At,Jt),me=new hx(z,At,Jt),Jt.programs=re.programs,E.capabilities=Ct,E.extensions=At,E.properties=Fe,E.renderLists=_e,E.shadowMap=pe,E.state=ve,E.info=Jt}v!==An&&(C=new mx(v,t.width,t.height,a,s,r));let ce=new bh(E,z);this.xr=ce,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let y=At.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=At.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return Me},this.setPixelRatio=function(y){y!==void 0&&(Me=y,this.setSize(Se,Le,!1))},this.getSize=function(y){return y.set(Se,Le)},this.setSize=function(y,F,$=!0){if(ce.isPresenting){Oe("WebGLRenderer: Can't change size while VR device is presenting.");return}Se=y,Le=F,t.width=Math.floor(y*Me),t.height=Math.floor(F*Me),$===!0&&(t.style.width=y+"px",t.style.height=F+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,y,F)},this.getDrawingBufferSize=function(y){return y.set(Se*Me,Le*Me).floor()},this.setDrawingBufferSize=function(y,F,$){Se=y,Le=F,Me=$,t.width=Math.floor(y*$),t.height=Math.floor(F*$),this.setViewport(0,0,y,F)},this.setEffects=function(y){if(v===An){ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let F=0;F<y.length;F++)if(y[F].isOutputPass===!0){Oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(te)},this.getViewport=function(y){return y.copy(Be)},this.setViewport=function(y,F,$,X){y.isVector4?Be.set(y.x,y.y,y.z,y.w):Be.set(y,F,$,X),ve.viewport(te.copy(Be).multiplyScalar(Un()).round())},this.getScissor=function(y){return y.copy(pt)},this.setScissor=function(y,F,$,X){y.isVector4?pt.set(y.x,y.y,y.z,y.w):pt.set(y,F,$,X),ve.scissor(oe.copy(pt).multiplyScalar(Un()).round())},this.getScissorTest=function(){return xt},this.setScissorTest=function(y){ve.setScissorTest(xt=y)},this.setOpaqueSort=function(y){He=y},this.setTransparentSort=function(y){It=y},this.getClearColor=function(y){return y.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(y=!0,F=!0,$=!0){let X=0;if(y){let Z=!1;if(H!==null){let ye=H.texture.format;Z=m.has(ye)}if(Z){let ye=H.texture.type,Ce=p.has(ye),xe=N.getClearColor(),Ee=N.getClearAlpha(),De=xe.r,Ye=xe.g,rt=xe.b;Ce?(b[0]=De,b[1]=Ye,b[2]=rt,b[3]=Ee,z.clearBufferuiv(z.COLOR,0,b)):(I[0]=De,I[1]=Ye,I[2]=rt,I[3]=Ee,z.clearBufferiv(z.COLOR,0,I))}else X|=z.COLOR_BUFFER_BIT}F&&(X|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(X|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&z.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),D=y},this.dispose=function(){t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",we,!1),N.dispose(),_e.dispose(),ne.dispose(),Ve.dispose(),Fe.dispose(),w.dispose(),ae.dispose(),q.dispose(),fe.dispose(),Ne.dispose(),re.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",nu),ce.removeEventListener("sessionend",iu),is.stop()};function Ue(y){y.preventDefault(),Cr("WebGLRenderer: Context Lost."),L=!0}function $e(){Cr("WebGLRenderer: Context Restored."),L=!1;let y=Jt.autoReset,F=pe.enabled,$=pe.autoUpdate,X=pe.needsUpdate,Z=pe.type;je(),Jt.autoReset=y,pe.enabled=F,pe.autoUpdate=$,pe.needsUpdate=X,pe.type=Z}function we(y){ze("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function mt(y){let F=y.target;F.removeEventListener("dispose",mt),nn(F)}function nn(y){ki(y),Fe.remove(y)}function ki(y){let F=Fe.get(y).programs;F!==void 0&&(F.forEach(function($){re.releaseProgram($)}),y.isShaderMaterial&&re.releaseShaderCache(y))}this.renderBufferDirect=function(y,F,$,X,Z,ye){F===null&&(F=Nn);let Ce=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,xe=pp(y,F,$,X,Z);ve.setMaterial(X,Ce);let Ee=$.index,De=1;if(X.wireframe===!0){if(Ee=q.getWireframeAttribute($),Ee===void 0)return;De=2}let Ye=$.drawRange,rt=$.attributes.position,Re=Ye.start*De,ot=(Ye.start+Ye.count)*De;ye!==null&&(Re=Math.max(Re,ye.start*De),ot=Math.min(ot,(ye.start+ye.count)*De)),Ee!==null?(Re=Math.max(Re,0),ot=Math.min(ot,Ee.count)):rt!=null&&(Re=Math.max(Re,0),ot=Math.min(ot,rt.count));let Ht=ot-Re;if(Ht<0||Ht===1/0)return;fe.setup(Z,X,xe,$,Ee);let bt,_t=ee;if(Ee!==null&&(bt=_.get(Ee),_t=me,_t.setIndex(bt)),Z.isMesh)X.wireframe===!0?(ve.setLineWidth(X.wireframeLinewidth*Un()),_t.setMode(z.LINES)):_t.setMode(z.TRIANGLES);else if(Z.isLine){let dn=X.linewidth;dn===void 0&&(dn=1),ve.setLineWidth(dn*Un()),Z.isLineSegments?_t.setMode(z.LINES):Z.isLineLoop?_t.setMode(z.LINE_LOOP):_t.setMode(z.LINE_STRIP)}else Z.isPoints?_t.setMode(z.POINTS):Z.isSprite&&_t.setMode(z.TRIANGLES);if(Z.isBatchedMesh)if(At.get("WEBGL_multi_draw"))_t.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let dn=Z._multiDrawStarts,Pe=Z._multiDrawCounts,_n=Z._multiDrawCount,dt=Ee?_.get(Ee).bytesPerElement:1,ss=Fe.get(X).currentProgram.getUniforms();for(let fn=0;fn<_n;fn++)ss.setValue(z,"_gl_DrawID",fn),_t.render(dn[fn]/dt,Pe[fn])}else if(Z.isInstancedMesh)_t.renderInstances(Re,Ht,Z.count);else if($.isInstancedBufferGeometry){let dn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Pe=Math.min($.instanceCount,dn);_t.renderInstances(Re,Ht,Pe)}else _t.render(Re,Ht)};function tu(y,F,$,X){D!==null&&y.isNodeMaterial&&D.setObject(X,y),Zt===!0&&ie.setState(y,$,!1),y.transparent===!0&&y.side===hn&&y.forceSinglePass===!1?(y.side=Kt,y.needsUpdate=!0,pr(y,F,X),y.side=Qi,y.needsUpdate=!0,pr(y,F,X),y.side=hn):pr(y,F,X)}this.compile=function(y,F,$=null){$===null&&($=y),D!==null&&D.renderStart(y,F,$),T=ne.get($),T.init(F),S.push(T),$.traverseVisible(function(Z){Z.isLight&&Z.layers.test(F.layers)&&(T.pushLight(Z),Z.castShadow&&T.pushShadow(Z))}),y!==$&&y.traverseVisible(function(Z){Z.isLight&&Z.layers.test(F.layers)&&(T.pushLight(Z),Z.castShadow&&T.pushShadow(Z))}),T.setupLights(),D!==null&&D.updateLights(T.state.lightsArray),Tn=this.localClippingEnabled,Zt=ie.init(this.clippingPlanes,Tn),Zt===!0&&ie.setGlobalState(this.clippingPlanes,F),D!==null&&pe.render(T.state.shadowsArray,$,F);let X=new Set;return y.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let ye=Z.material;if(ye)if(Array.isArray(ye))for(let Ce=0;Ce<ye.length;Ce++){let xe=ye[Ce];tu(xe,$,F,Z),X.add(xe)}else tu(ye,$,F,Z),X.add(ye)}),T=S.pop(),D!==null&&D.renderEnd(),X},this.compileAsync=function(y,F,$=null){let X=this.compile(y,F,$);return new Promise(Z=>{function ye(){if(X.forEach(function(Ce){let Ee=Fe.get(Ce).currentProgram;(Ee===void 0||Ee.isReady())&&X.delete(Ce)}),X.size===0){Z(y);return}setTimeout(ye,10)}At.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let Jl=null;function dp(y){Jl&&Jl(y)}function nu(){is.stop()}function iu(){is.start()}let is=new Jd;is.setAnimationLoop(dp),typeof self<"u"&&is.setContext(self),this.setAnimationLoop=function(y){Jl=y,ce.setAnimationLoop(y),y===null?is.stop():is.start()},ce.addEventListener("sessionstart",nu),ce.addEventListener("sessionend",iu),this.render=function(y,F){if(F!==void 0&&F.isCamera!==!0){ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;D!==null&&D.renderStart(y,F);let $=ce.enabled===!0&&ce.isPresenting===!0,X=C!==null&&(H===null||$)&&C.begin(E,H);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(F),F=ce.getCamera()),y.isScene===!0&&y.onBeforeRender(E,y,F,H),T=ne.get(y,S.length),T.init(F),T.state.textureUnits=Ve.getTextureUnits(),S.push(T),Dt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?an.setFromArrayCamera(F):st.setFromProjectionMatrix(Dt,Bn,F.reversedDepth),Tn=this.localClippingEnabled,Zt=ie.init(this.clippingPlanes,Tn),P=_e.get(y,g.length),P.init(),g.push(P),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){let Ce=E.xr.getDepthSensingMesh();Ce!==null&&$l(Ce,F,-1/0,E.sortObjects)}$l(y,F,0,E.sortObjects),P.finish(),D!==null&&D.updateLights(T.state.lightsArray),E.sortObjects===!0&&P.sort(He,It),Ln=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,Ln&&N.addToRenderList(P,y),this.info.autoReset===!0&&this.info.reset(),Zt===!0&&ie.beginShadows();let Z=T.state.shadowsArray;if(pe.render(Z,y,F),Zt===!0&&ie.endShadows(),(X&&C.hasRenderPass())===!1){let Ce=P.opaque,xe=P.transmissive;if(T.setupLights(),F.isArrayCamera){let Ee=F.cameras;if(xe.length>0)for(let De=0,Ye=Ee.length;De<Ye;De++){let rt=Ee[De];ru(Ce,xe,y,rt)}Ln&&N.render(y);for(let De=0,Ye=Ee.length;De<Ye;De++){let rt=Ee[De];su(P,y,rt,rt.viewport)}}else xe.length>0&&ru(Ce,xe,y,F),Ln&&N.render(y),su(P,y,F)}H!==null&&U===0&&(Ve.updateMultisampleRenderTarget(H),Ve.updateRenderTargetMipmap(H)),X&&C.end(E),y.isScene===!0&&y.onAfterRender(E,y,F),fe.resetDefaultState(),G=-1,J=null,S.pop(),S.length>0?(T=S[S.length-1],Ve.setTextureUnits(T.state.textureUnits),Zt===!0&&ie.setGlobalState(E.clippingPlanes,T.state.camera)):T=null,g.pop(),g.length>0?P=g[g.length-1]:P=null,D!==null&&D.renderEnd()};function $l(y,F,$,X){if(y.visible===!1)return;if(y.layers.test(F.layers)){if(y.isGroup)$=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(F);else if(y.isLight)T.pushLight(y),y.castShadow&&T.pushShadow(y);else if(y.isSprite){let Ce=F.isArrayCamera?an:st;if(!y.frustumCulled||y.intersectsFrustum(Ce)){X&&tn.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Dt);let xe=ae.update(y),Ee=y.material;Ee.visible&&P.push(y,xe,Ee,$,tn.z,null,F)}}else if(y.isMesh||y.isLine||y.isPoints){let Ce=F.isArrayCamera?an:st;if(!y.frustumCulled||y.intersectsFrustum(Ce)){let xe=ae.update(y),Ee=y.material;if(X&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),tn.copy(y.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),tn.copy(xe.boundingSphere.center)),tn.applyMatrix4(y.matrixWorld).applyMatrix4(Dt)),Array.isArray(Ee)){let De=xe.groups;for(let Ye=0,rt=De.length;Ye<rt;Ye++){let Re=De[Ye],ot=Ee[Re.materialIndex];ot&&ot.visible&&P.push(y,xe,ot,$,tn.z,Re,F)}}else Ee.visible&&P.push(y,xe,Ee,$,tn.z,null,F)}}}let ye=y.children;for(let Ce=0,xe=ye.length;Ce<xe;Ce++)$l(ye[Ce],F,$,X)}function su(y,F,$,X){let{opaque:Z,transmissive:ye,transparent:Ce}=y;T.setupLightsView($),Zt===!0&&ie.setGlobalState(E.clippingPlanes,$),X&&ve.viewport(te.copy(X)),Z.length>0&&To(Z,F,$),ye.length>0&&To(ye,F,$),Ce.length>0&&To(Ce,F,$),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function ru(y,F,$,X){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[X.id]===void 0){let Re=At.has("EXT_color_buffer_half_float")||At.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[X.id]=new Mn(1,1,{generateMipmaps:!0,type:Re?Jn:An,minFilter:Pi,samples:Math.max(4,Ct.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:it.workingColorSpace})}let ye=T.state.transmissionRenderTarget[X.id],Ce=X.viewport||te;ye.setSize(Ce.z*E.transmissionResolutionScale,Ce.w*E.transmissionResolutionScale);let xe=E.getRenderTarget(),Ee=E.getActiveCubeFace(),De=E.getActiveMipmapLevel();E.setRenderTarget(ye),E.getClearColor(Q),ue=E.getClearAlpha(),ue<1&&E.setClearColor(16777215,.5),E.clear(),Ln&&N.render($);let Ye=E.toneMapping;E.toneMapping=li;let rt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),T.setupLightsView(X),Zt===!0&&ie.setGlobalState(E.clippingPlanes,X),To(y,$,X),Ve.updateMultisampleRenderTarget(ye),Ve.updateRenderTargetMipmap(ye),At.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let ot=0,Ht=F.length;ot<Ht;ot++){let bt=F[ot],{object:_t,geometry:dn,material:Pe,group:_n}=bt;if(Pe.side===hn&&_t.layers.test(X.layers)){let dt=Pe.side;Pe.side=Kt,Pe.needsUpdate=!0,ou(_t,$,X,dn,Pe,_n),Pe.side=dt,Pe.needsUpdate=!0,Re=!0}}Re===!0&&(Ve.updateMultisampleRenderTarget(ye),Ve.updateRenderTargetMipmap(ye))}E.setRenderTarget(xe,Ee,De),E.setClearColor(Q,ue),rt!==void 0&&(X.viewport=rt),E.toneMapping=Ye}function To(y,F,$){let X=F.isScene===!0?F.overrideMaterial:null;for(let Z=0,ye=y.length;Z<ye;Z++){let Ce=y[Z],{object:xe,geometry:Ee,group:De}=Ce,Ye=Ce.material;Ye.allowOverride===!0&&X!==null&&(Ye=X),xe.layers.test($.layers)&&ou(xe,F,$,Ee,Ye,De)}}function ou(y,F,$,X,Z,ye){D!==null&&Z.isNodeMaterial&&D.setObject(y,Z),y.onBeforeRender(E,F,$,X,Z,ye),y.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),Z.onBeforeRender(E,F,$,X,y,ye),Z.transparent===!0&&Z.side===hn&&Z.forceSinglePass===!1?(Z.side=Kt,Z.needsUpdate=!0,E.renderBufferDirect($,F,X,Z,y,ye),Z.side=Qi,Z.needsUpdate=!0,E.renderBufferDirect($,F,X,Z,y,ye),Z.side=hn):E.renderBufferDirect($,F,X,Z,y,ye),y.onAfterRender(E,F,$,X,Z,ye)}function au(y){let F=0;for(let $ of y)$.texture!==null&&F++;return F}function pr(y,F,$){F.isScene!==!0&&(F=Nn);let X=Fe.get(y),Z=T.state.lights,ye=T.state.shadowsArray,Ce=Z.state.version,xe=re.getParameters(y,Z.state,ye,F,$,T.state.lightProbeGridArray),Ee=re.getProgramCacheKey(xe),De=X.programs;X.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?F.environment:null,X.fog=F.fog;let Ye=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;X.envMap=w.get(y.envMap||X.environment,Ye),X.envMapRotation=X.environment!==null&&y.envMap===null?F.environmentRotation:y.envMapRotation,De===void 0&&(y.addEventListener("dispose",mt),De=new Map,X.programs=De,X.programVariants=new Map);let rt=De.get(Ee);if(rt!==void 0){if(X.currentProgram===rt&&X.lightsStateVersion===Ce)return cu(y,xe),rt}else xe.uniforms=re.getUniforms(y),D!==null&&y.isNodeMaterial&&D.build(y,$,xe),y.onBeforeCompile(xe,E),rt=re.acquireProgram(xe,Ee),De.set(Ee,rt),X.uniforms=xe.uniforms;let Re=X.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Re.clippingPlanes=ie.uniform),cu(y,xe),X.needsLights=gp(y),X.lightsStateVersion=Ce,X.needsLights&&(Re.ambientLightColor.value=Z.state.ambient,Re.lightProbe.value=Z.state.probe,Re.sunLights.value=Z.state.sun,Re.sunLightShadows.value=Z.state.sunShadow,Re.directionalLights.value=Z.state.directional,Re.directionalLightShadows.value=Z.state.directionalShadow,Re.spotLights.value=Z.state.spot,Re.spotLightShadows.value=Z.state.spotShadow,Re.rectAreaLights.value=Z.state.rectArea,Re.ltc_1.value=Z.state.rectAreaLTC1,Re.ltc_2.value=Z.state.rectAreaLTC2,Re.pointLights.value=Z.state.point,Re.pointLightShadows.value=Z.state.pointShadow,Re.hemisphereLights.value=Z.state.hemi,Re.sunShadowMatrix.value=Z.state.sunShadowMatrix,Re.sunShadowCascade.value=Z.state.sunShadowCascade,Re.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Re.spotLightMatrix.value=Z.state.spotLightMatrix,Re.spotLightMap.value=Z.state.spotLightMap,Re.pointShadowMatrix.value=Z.state.pointShadowMatrix),X.numLightProbeGrids=au(T.state.lightProbeGridArray),X.currentProgram=rt,X.uniformsList=null,rt}function fp(y,F,$,X,Z){let ye=Fe.get(y),Ce=ye.currentProgram.id+","+X+","+Z,xe=ye.programVariants.get(Ce);return xe===void 0?(xe=pr(y,F,$),ye.programVariants.set(Ce,xe)):(ye.currentProgram=xe,ye.uniformsList=null,ye.outputColorSpace=X,ye.toneMapping=Z),xe}function lu(y){if(y.uniformsList===null){let F=y.currentProgram.getUniforms();y.uniformsList=or.seqWithValue(F.seq,y.uniforms)}return y.uniformsList}function cu(y,F){let $=Fe.get(y);$.outputColorSpace=F.outputColorSpace,$.batching=F.batching,$.batchingColor=F.batchingColor,$.instancing=F.instancing,$.instancingColor=F.instancingColor,$.instancingMorph=F.instancingMorph,$.skinning=F.skinning,$.morphTargets=F.morphTargets,$.morphNormals=F.morphNormals,$.morphColors=F.morphColors,$.morphTargetsCount=F.morphTargetsCount,$.numClippingPlanes=F.numClippingPlanes,$.numIntersection=F.numClipIntersection,$.vertexAlphas=F.vertexAlphas,$.vertexTangents=F.vertexTangents,$.toneMapping=F.toneMapping}function pp(y,F,$,X,Z){F.isScene!==!0&&(F=Nn),Ve.resetTextureUnits();let ye=F.fog,Ce=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?F.environment:null,xe=H===null?E.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:it.workingColorSpace,Ee=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,De=w.get(X.envMap||Ce,Ee),Ye=X.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,rt=!!$.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Re=!!$.morphAttributes.position,ot=!!$.morphAttributes.normal,Ht=!!$.morphAttributes.color,bt=li;X.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(bt=E.toneMapping);let _t=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,dn=_t!==void 0?_t.length:0,Pe=Fe.get(X),_n=T.state.lights;if(Zt===!0&&(Tn===!0||y!==J)){let Nt=y===J&&X.id===G;ie.setState(X,y,Nt)}let dt=!1,ss=!1;X.version===Pe.__version?Pe.needsLights&&Pe.lightsStateVersion!==_n.state.version||Z.isBatchedMesh&&Pe.batching===!1||!Z.isBatchedMesh&&Pe.batching===!0||Z.isBatchedMesh&&Pe.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Pe.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Pe.instancing===!1||!Z.isInstancedMesh&&Pe.instancing===!0||Z.isSkinnedMesh&&Pe.skinning===!1||!Z.isSkinnedMesh&&Pe.skinning===!0||Z.isInstancedMesh&&Pe.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Pe.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Pe.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Pe.instancingMorph===!1&&Z.morphTexture!==null||Pe.envMap!==De||X.fog===!0&&Pe.fog!==ye||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==ie.numPlanes||Pe.numIntersection!==ie.numIntersection)||Pe.vertexAlphas!==Ye||Pe.vertexTangents!==rt||Pe.morphTargets!==Re||Pe.morphNormals!==ot||Pe.morphColors!==Ht||Pe.morphTargetsCount!==dn||Pe.numLightProbeGrids!==au(T.state.lightProbeGridArray)?dt=!0:(Pe.outputColorSpace!==xe||Pe.toneMapping!==bt)&&(ss=!0):(dt=!0,Pe.__version=X.version);let fn=Pe.currentProgram;(dt===!0||ss===!0)&&(fn=ss===!0?fp(X,F,Z,xe,bt):pr(X,F,Z),D&&X.isNodeMaterial&&D.onUpdateProgram(X,fn,Pe));let Eo=!1,Hi=!1,rs=!1,ut=fn.getUniforms(),ln=Pe.uniforms;if(ve.useProgram(fn.program)&&(Eo=!0,Hi=!0,rs=!0),X.id!==G&&(G=X.id,Hi=!0),Eo||J!==y){ve.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),ut.setValue(z,"projectionMatrix",y.projectionMatrix),ut.setValue(z,"viewMatrix",y.matrixWorldInverse);let sn=ut.map.cameraPosition;sn!==void 0&&sn.setValue(z,ti.setFromMatrixPosition(y.matrixWorld)),Ct.logarithmicDepthBuffer&&ut.setValue(z,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ut.setValue(z,"isOrthographic",y.isOrthographicCamera===!0),J!==y&&(J=y,Hi=!0,rs=!0)}if(Pe.needsLights&&(_n.state.sunShadowMap.length>0&&ut.setValue(z,"sunShadowMap",_n.state.sunShadowMap,Ve),_n.state.directionalShadowMap.length>0&&ut.setValue(z,"directionalShadowMap",_n.state.directionalShadowMap,Ve),_n.state.spotShadowMap.length>0&&ut.setValue(z,"spotShadowMap",_n.state.spotShadowMap,Ve),_n.state.pointShadowMap.length>0&&ut.setValue(z,"pointShadowMap",_n.state.pointShadowMap,Ve)),Z.isSkinnedMesh){ut.setOptional(z,Z,"bindMatrix"),ut.setOptional(z,Z,"bindMatrixInverse");let Nt=Z.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),ut.setValue(z,"boneTexture",Nt.boneTexture,Ve))}Z.isBatchedMesh&&(ut.setOptional(z,Z,"batchingTexture"),ut.setValue(z,"batchingTexture",Z._matricesTexture,Ve),ut.setOptional(z,Z,"batchingIdTexture"),ut.setValue(z,"batchingIdTexture",Z._indirectTexture,Ve),ut.setOptional(z,Z,"batchingColorTexture"),Z._colorsTexture!==null&&ut.setValue(z,"batchingColorTexture",Z._colorsTexture,Ve));let kn=$.morphAttributes;if((kn.position!==void 0||kn.normal!==void 0||kn.color!==void 0)&&se.update(Z,$,fn),(Hi||Pe.receiveShadow!==Z.receiveShadow)&&(Pe.receiveShadow=Z.receiveShadow,ut.setValue(z,"receiveShadow",Z.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&F.environment!==null&&(ln.envMapIntensity.value=F.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=K_()),Hi){if(ut.setValue(z,"toneMappingExposure",E.toneMappingExposure),Pe.needsLights&&mp(ln,rs),ye&&X.fog===!0&&de.refreshFogUniforms(ln,ye),de.refreshMaterialUniforms(ln,X,Me,Le,T.state.transmissionRenderTarget[y.id]),Pe.needsLights&&Pe.numLightProbeGrids>0){let Nt=M,sn=0;for(let gi of T.state.lightProbeGridArray)gi.texture!==null&&(Nt.textures[sn]=gi.texture,Nt.min[sn]=gi.boundingBox.min,Nt.max[sn]=gi.boundingBox.max,Nt.resolution[sn]=gi.resolution,sn++);for(let gi in Nt)Nt[gi].length=sn;ln.probesSH.value=Nt.textures,ln.probesMin.value=Nt.min,ln.probesMax.value=Nt.max,ln.probesResolution.value=Nt.resolution}or.upload(z,lu(Pe),ln,Ve)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(or.upload(z,lu(Pe),ln,Ve),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ut.setValue(z,"center",Z.center),ut.setValue(z,"modelViewMatrix",Z.modelViewMatrix),ut.setValue(z,"normalMatrix",Z.normalMatrix),ut.setValue(z,"modelMatrix",Z.matrixWorld),X.uniformsGroups!==void 0){let Nt=X.uniformsGroups;for(let sn=0,gi=Nt.length;sn<gi;sn++){let uu=Nt[sn];Ne.update(uu,fn),Ne.bind(uu,fn)}}return fn}function mp(y,F){y.ambientLightColor.needsUpdate=F,y.lightProbe.needsUpdate=F,y.sunLights.needsUpdate=F,y.sunLightShadows.needsUpdate=F,y.directionalLights.needsUpdate=F,y.directionalLightShadows.needsUpdate=F,y.pointLights.needsUpdate=F,y.pointLightShadows.needsUpdate=F,y.spotLights.needsUpdate=F,y.spotLightShadows.needsUpdate=F,y.rectAreaLights.needsUpdate=F,y.hemisphereLights.needsUpdate=F}function gp(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(y,F,$){let X=Fe.get(y);X.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Fe.get(y.texture).__webglTexture=F,Fe.get(y.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:$,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,F){let $=Fe.get(y);$.__webglFramebuffer=F,$.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(y,F=0,$=0){H=y,Y=F,U=$;let X=null,Z=!1,ye=!1;if(y){let xe=Fe.get(y);if(xe.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(z.FRAMEBUFFER,xe.__webglFramebuffer),te.copy(y.viewport),oe.copy(y.scissor),be=y.scissorTest,ve.viewport(te),ve.scissor(oe),ve.setScissorTest(be),G=-1;return}else if(xe.__webglFramebuffer===void 0)Ve.setupRenderTarget(y);else if(xe.__hasExternalTextures)Ve.rebindTextures(y,Fe.get(y.texture).__webglTexture,Fe.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Ye=y.depthTexture;if(xe.__boundDepthTexture!==Ye){if(Ye!==null&&Fe.has(Ye)&&(y.width!==Ye.image.width||y.height!==Ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(y)}}let Ee=y.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(ye=!0);let De=Fe.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(De[F])?X=De[F][$]:X=De[F],Z=!0):y.samples>0&&Ve.useMultisampledRTT(y)===!1?X=Fe.get(y).__webglMultisampledFramebuffer:Array.isArray(De)?X=De[$]:X=De,te.copy(y.viewport),oe.copy(y.scissor),be=y.scissorTest}else te.copy(Be).multiplyScalar(Me).floor(),oe.copy(pt).multiplyScalar(Me).floor(),be=xt;if($!==0&&(X=k),ve.bindFramebuffer(z.FRAMEBUFFER,X)&&ve.drawBuffers(y,X),ve.viewport(te),ve.scissor(oe),ve.setScissorTest(be),Z){let xe=Fe.get(y.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+F,xe.__webglTexture,$)}else if(ye){let xe=F;for(let Ee=0;Ee<y.textures.length;Ee++){let De=Fe.get(y.textures[Ee]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Ee,De.__webglTexture,$,xe)}}else if(y!==null&&$!==0){let xe=Fe.get(y.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,xe.__webglTexture,$)}G=-1};function hu(y){let F=Fe.get(y);return(F.__readFormat!==y.format||F.__readType!==y.type)&&(F.__readFormat=y.format,F.__readType=y.type,F.__formatReadable=Ct.textureFormatReadable(y.format),F.__typeReadable=Ct.textureTypeReadable(y.type)),F}this.readRenderTargetPixels=function(y,F,$,X,Z,ye,Ce,xe=0){if(!(y&&y.isWebGLRenderTarget)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Fe.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ee=Ee[Ce],Array.isArray(Ee)&&(Ee=Ee[0])),Ee){ve.bindFramebuffer(z.FRAMEBUFFER,Ee);try{let De=y.textures[xe],Ye=De.format,rt=De.type;y.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+xe);let Re=hu(De);if(Re.__formatReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Re.__typeReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=y.width-X&&$>=0&&$<=y.height-Z&&z.readPixels(F,$,X,Z,he.convert(Ye),he.convert(rt),ye)}finally{let De=H!==null?Fe.get(H).__webglFramebuffer:null;ve.bindFramebuffer(z.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(y,F,$,X,Z,ye,Ce,xe=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Fe.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ee=Ee[Ce],Array.isArray(Ee)&&(Ee=Ee[0])),Ee)if(F>=0&&F<=y.width-X&&$>=0&&$<=y.height-Z){ve.bindFramebuffer(z.FRAMEBUFFER,Ee);let De=y.textures[xe],Ye=De.format,rt=De.type;y.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+xe);let Re=hu(De);if(Re.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Re.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ot=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,ot),z.bufferData(z.PIXEL_PACK_BUFFER,ye.byteLength,z.STREAM_READ),z.readPixels(F,$,X,Z,he.convert(Ye),he.convert(rt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let Ht=H!==null?Fe.get(H).__webglFramebuffer:null;ve.bindFramebuffer(z.FRAMEBUFFER,Ht);let bt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await bd(z,bt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,ot),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,ye),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(ot),z.deleteSync(bt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,F=null,$=0){let X=Math.pow(2,-$),Z=Math.floor(y.image.width*X),ye=Math.floor(y.image.height*X),Ce=F!==null?F.x:0,xe=F!==null?F.y:0;Ve.setTexture2D(y,0),z.copyTexSubImage2D(z.TEXTURE_2D,$,0,0,Ce,xe,Z,ye),ve.unbindTexture()},this.copyTextureToTexture=function(y,F,$=null,X=null,Z=0,ye=0){let Ce,xe,Ee,De,Ye,rt,Re,ot,Ht,bt=y.isCompressedTexture?y.mipmaps[ye]:y.image;if($!==null)Ce=$.max.x-$.min.x,xe=$.max.y-$.min.y,Ee=$.isBox3?$.max.z-$.min.z:1,De=$.min.x,Ye=$.min.y,rt=$.isBox3?$.min.z:0;else{let ut=Math.pow(2,-Z);Ce=Math.floor(bt.width*ut),xe=Math.floor(bt.height*ut),y.isDataArrayTexture?Ee=bt.depth:y.isData3DTexture?Ee=Math.floor(bt.depth*ut):Ee=1,De=0,Ye=0,rt=0}X!==null?(Re=X.x,ot=X.y,Ht=X.z):(Re=0,ot=0,Ht=0);let _t=he.convert(F.format),dn=he.convert(F.type),Pe;F.isData3DTexture?(Ve.setTexture3D(F,0),Pe=z.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Ve.setTexture2DArray(F,0),Pe=z.TEXTURE_2D_ARRAY):(Ve.setTexture2D(F,0),Pe=z.TEXTURE_2D),ve.activeTexture(z.TEXTURE0),ve.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,F.flipY),ve.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),ve.pixelStorei(z.UNPACK_ALIGNMENT,F.unpackAlignment);let _n=ve.getParameter(z.UNPACK_ROW_LENGTH),dt=ve.getParameter(z.UNPACK_IMAGE_HEIGHT),ss=ve.getParameter(z.UNPACK_SKIP_PIXELS),fn=ve.getParameter(z.UNPACK_SKIP_ROWS),Eo=ve.getParameter(z.UNPACK_SKIP_IMAGES);ve.pixelStorei(z.UNPACK_ROW_LENGTH,bt.width),ve.pixelStorei(z.UNPACK_IMAGE_HEIGHT,bt.height),ve.pixelStorei(z.UNPACK_SKIP_PIXELS,De),ve.pixelStorei(z.UNPACK_SKIP_ROWS,Ye),ve.pixelStorei(z.UNPACK_SKIP_IMAGES,rt);let Hi=y.isDataArrayTexture||y.isData3DTexture,rs=F.isDataArrayTexture||F.isData3DTexture;if(y.isDepthTexture){let ut=Fe.get(y),ln=Fe.get(F),kn=Fe.get(ut.__renderTarget),Nt=Fe.get(ln.__renderTarget);ve.bindFramebuffer(z.READ_FRAMEBUFFER,kn.__webglFramebuffer),ve.bindFramebuffer(z.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let sn=0;sn<Ee;sn++)Hi&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Fe.get(y).__webglTexture,Z,rt+sn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Fe.get(F).__webglTexture,ye,Ht+sn)),z.blitFramebuffer(De,Ye,De+Ce,Ye+xe,Re,ot,Re+Ce,ot+xe,z.DEPTH_BUFFER_BIT,z.NEAREST);ve.bindFramebuffer(z.READ_FRAMEBUFFER,null),ve.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(Z!==0||y.isRenderTargetTexture||Fe.has(y)){let ut=Fe.get(y),ln=Fe.get(F);ve.bindFramebuffer(z.READ_FRAMEBUFFER,R),ve.bindFramebuffer(z.DRAW_FRAMEBUFFER,W);for(let kn=0;kn<Ee;kn++)Hi?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ut.__webglTexture,Z,rt+kn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ut.__webglTexture,Z),rs?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ln.__webglTexture,ye,Ht+kn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ln.__webglTexture,ye),Z!==0?z.blitFramebuffer(De,Ye,De+Ce,Ye+xe,Re,ot,Re+Ce,ot+xe,z.COLOR_BUFFER_BIT,z.NEAREST):rs?z.copyTexSubImage3D(Pe,ye,Re,ot,Ht+kn,De,Ye,Ce,xe):z.copyTexSubImage2D(Pe,ye,Re,ot,De,Ye,Ce,xe);ve.bindFramebuffer(z.READ_FRAMEBUFFER,null),ve.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else rs?y.isDataTexture||y.isData3DTexture?z.texSubImage3D(Pe,ye,Re,ot,Ht,Ce,xe,Ee,_t,dn,bt.data):F.isCompressedArrayTexture?z.compressedTexSubImage3D(Pe,ye,Re,ot,Ht,Ce,xe,Ee,_t,bt.data):z.texSubImage3D(Pe,ye,Re,ot,Ht,Ce,xe,Ee,_t,dn,bt):y.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,ye,Re,ot,Ce,xe,_t,dn,bt.data):y.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,ye,Re,ot,bt.width,bt.height,_t,bt.data):z.texSubImage2D(z.TEXTURE_2D,ye,Re,ot,Ce,xe,_t,dn,bt);ve.pixelStorei(z.UNPACK_ROW_LENGTH,_n),ve.pixelStorei(z.UNPACK_IMAGE_HEIGHT,dt),ve.pixelStorei(z.UNPACK_SKIP_PIXELS,ss),ve.pixelStorei(z.UNPACK_SKIP_ROWS,fn),ve.pixelStorei(z.UNPACK_SKIP_IMAGES,Eo),ye===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&z.generateMipmap(Pe),ve.unbindTexture()},this.initRenderTarget=function(y){Fe.get(y).__webglFramebuffer===void 0&&Ve.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Ve.setTextureCube(y,0):y.isData3DTexture?Ve.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Ve.setTexture2DArray(y,0):Ve.setTexture2D(y,0),ve.unbindTexture()},this.resetState=function(){Y=0,U=0,H=null,ve.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}};function af(n){let e=n>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function O(n,e=1,t=1){let i=Math.min(255,Math.max(0,Math.round((n>>16&255)*e))),s=Math.min(255,Math.max(0,Math.round((n>>8&255)*e))),r=Math.min(255,Math.max(0,Math.round((n&255)*e)));return t>=1?`rgb(${i},${s},${r})`:`rgba(${i},${s},${r},${t})`}function Lt(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e;let s=i.getContext("2d");return t(s,n,e),i}function Sl(n,e=!0){let t=new Ai(n);return e&&(t.wrapS=t.wrapT=Gs),t.anisotropy=8,t}function zn(n,e,t,i,s,r=.06,o=3){for(let a=0;a<s;a++)n.fillStyle=i()<.5?`rgba(0,0,0,${r})`:`rgba(255,255,255,${r})`,n.fillRect(i()*e,i()*t,1+i()*o,1+i()*o)}var ge={planks(n,e=9067051,t=64){return Lt(512,512,(i,s,r)=>{let o=r/t;for(let a=0;a<o;a++){let l=-n()*220;for(;l<s;){let c=190+n()*230;i.fillStyle=O(e,.78+n()*.4),i.fillRect(l,a*t,c,t),i.strokeStyle="rgba(0,0,0,0.13)",i.lineWidth=1.5;for(let h=0;h<5;h++){let u=a*t+6+n()*(t-12);i.beginPath(),i.moveTo(l,u),i.bezierCurveTo(l+c*.3,u+n()*8-4,l+c*.6,u+n()*8-4,l+c,u+n()*6-3),i.stroke()}i.fillStyle="rgba(0,0,0,0.4)",i.fillRect(l,a*t,3,t),l+=c}i.fillStyle="rgba(0,0,0,0.45)",i.fillRect(0,a*t,s,3)}zn(i,s,r,n,500,.05)})},stripes(n,e,t,i=14267244,s=8){return Lt(512,512,(r,o,a)=>{let l=o/s;for(let c=0;c<s;c++)r.fillStyle=O(c%2?e:t),r.fillRect(c*l,0,l,a);r.fillStyle=O(i);for(let c=0;c<s;c++)r.fillRect(c*l-2,0,4,a);for(let c=0;c<s;c+=2)for(let h=32;h<a;h+=64)r.save(),r.translate(c*l+l/2+l,h),r.rotate(Math.PI/4),r.fillStyle=O(i,1,.55),r.fillRect(-7,-7,14,14),r.restore();zn(r,o,a,n,700,.045)})},dots(n,e,t,i=64){return Lt(512,512,(s,r,o)=>{s.fillStyle=O(e),s.fillRect(0,0,r,o);for(let a=0;a<o;a+=i)for(let l=0;l<r;l+=i)s.fillStyle=O(t),s.beginPath(),s.arc(l+(a/i%2?i/2:0),a+i/2,i*.2,0,7),s.fill();zn(s,r,o,n,500,.04)})},bricks(n,e=9080714,t=3948348,i=0,s=8){return Lt(512,512,(r,o,a)=>{r.fillStyle=O(t),r.fillRect(0,0,o,a);let l=a/s;for(let c=0;c<s;c++){let h=3+c%2,u=o/h;for(let d=0;d<h;d++){let f=d*u+(c%2?-u*.25:0);r.fillStyle=O(e,.78+n()*.42),r.fillRect(f+3,c*l+3,u-6,l-6),r.fillStyle="rgba(255,255,255,0.08)",r.fillRect(f+3,c*l+3,u-6,4),r.fillStyle="rgba(0,0,0,0.12)",r.fillRect(f+3,c*l+l-7,u-6,4)}}if(i>0)for(let c=0;c<160*i;c++)r.fillStyle=O(5212730,.7+n()*.6,.35+n()*.3),r.beginPath(),r.arc(n()*o,n()*a,4+n()*16,0,7),r.fill();zn(r,o,a,n,800,.06)})},checker(n,e,t,i=8){return Lt(512,512,(s,r,o)=>{let a=r/i;for(let l=0;l<i;l++)for(let c=0;c<i;c++)s.fillStyle=O((c+l)%2?e:t,.95+n()*.1),s.fillRect(c*a,l*a,a,a);s.strokeStyle="rgba(0,0,0,0.18)",s.lineWidth=2;for(let l=0;l<=i;l++)s.beginPath(),s.moveTo(l*a,0),s.lineTo(l*a,o),s.stroke(),s.beginPath(),s.moveTo(0,l*a),s.lineTo(r,l*a),s.stroke();zn(s,r,o,n,400,.04)})},plaster(n,e){return Lt(256,256,(t,i,s)=>{t.fillStyle=O(e),t.fillRect(0,0,i,s),zn(t,i,s,n,1500,.05,4)})},carpet(n,e,t,i){return Lt(512,512,(s,r,o)=>{s.fillStyle=O(e),s.fillRect(0,0,r,o);for(let a=0;a<o;a+=64)for(let l=0;l<r;l+=64)s.save(),s.translate(l+32,a+32),s.rotate(Math.PI/4),s.fillStyle=O(t),s.fillRect(-18,-18,36,36),s.fillStyle=O(i),s.fillRect(-8,-8,16,16),s.restore();s.strokeStyle=O(i),s.lineWidth=6,s.strokeRect(3,3,r-6,o-6),zn(s,r,o,n,3e3,.07,2)})},neonGrid(n,e,t,i){return Lt(512,512,(s,r,o)=>{s.fillStyle=O(e),s.fillRect(0,0,r,o),s.shadowBlur=14,s.shadowColor=O(t),s.strokeStyle=O(t),s.lineWidth=3;for(let a=0;a<=8;a++)s.beginPath(),s.moveTo(a*64,0),s.lineTo(a*64,o),s.stroke(),s.beginPath(),s.moveTo(0,a*64),s.lineTo(r,a*64),s.stroke();s.shadowColor=O(i),s.strokeStyle=O(i),s.lineWidth=6,s.beginPath(),s.moveTo(0,0),s.lineTo(0,o),s.moveTo(0,0),s.lineTo(r,0),s.stroke(),s.shadowBlur=0,zn(s,r,o,n,500,.05)})},neonWall(n,e,t,i){return Lt(512,512,(s,r,o)=>{s.fillStyle=O(e),s.fillRect(0,0,r,o),s.fillStyle=O(e,1.35);for(let a=0;a<r;a+=128)s.fillRect(a+4,4,120,o-8);s.shadowBlur=16,s.shadowColor=O(t),s.fillStyle=O(t),s.fillRect(0,96,r,8),s.shadowColor=O(i),s.fillStyle=O(i),s.fillRect(0,352,r,8),s.shadowBlur=0;for(let a=0;a<r;a+=128)s.fillStyle="rgba(0,0,0,0.35)",s.fillRect(a,0,4,o);zn(s,r,o,n,700,.05)})},arcadeScreen(n){return Lt(128,128,(e,t,i)=>{let s=[1772106,270906,2755114,666132];e.fillStyle=O(s[Math.floor(n()*s.length)]),e.fillRect(0,0,t,i);let r=[16726925,3797759,16770363,8257359,16742959,11561983];for(let o=0;o<28;o++)e.fillStyle=O(r[Math.floor(n()*r.length)]),e.fillRect(Math.floor(n()*14)*8+8,Math.floor(n()*14)*8+8,8+Math.floor(n()*3)*8,8);e.fillStyle="rgba(0,0,0,0.25)";for(let o=0;o<i;o+=4)e.fillRect(0,o,t,2)})},diag(n,e,t,i=8){return Lt(512,512,(s,r,o)=>{s.fillStyle=O(e),s.fillRect(0,0,r,o),s.fillStyle=O(t);let a=r/i;for(let l=-i;l<i*2;l+=2)s.beginPath(),s.moveTo(l*a,0),s.lineTo(l*a+a,0),s.lineTo(l*a+a-o,o),s.lineTo(l*a-o,o),s.closePath(),s.fill();zn(s,r,o,n,300,.04)})},swirl(n,e){return Lt(256,256,(t,i,s)=>{t.fillStyle=O(n),t.fillRect(0,0,i,s),t.translate(i/2,s/2),t.strokeStyle=O(e),t.lineWidth=16,t.lineCap="round",t.beginPath();for(let r=0;r<6*Math.PI;r+=.1){let o=4+r*6.2,a=Math.cos(r)*o,l=Math.sin(r)*o;r===0?t.moveTo(a,l):t.lineTo(a,l)}t.stroke()})},sprinkles(n,e){return Lt(256,256,(t,i,s)=>{t.fillStyle=O(e),t.fillRect(0,0,i,s);let r=[16726925,3782399,16770363,8257359,16777215,11561983];t.lineCap="round",t.lineWidth=4;for(let o=0;o<160;o++){t.strokeStyle=O(r[Math.floor(n()*r.length)]);let a=n()*i,l=n()*s,c=n()*6.28;t.beginPath(),t.moveTo(a,l),t.lineTo(a+Math.cos(c)*9,l+Math.sin(c)*9),t.stroke()}})},cookie(n){return Lt(256,256,(e,t,i)=>{e.fillStyle=O(14197850),e.fillRect(0,0,t,i),zn(e,t,i,n,1200,.1,5);for(let s=0;s<40;s++)e.fillStyle=O(4860442,.8+n()*.5),e.beginPath(),e.ellipse(n()*t,n()*i,7+n()*8,5+n()*6,n()*3,0,7),e.fill()})},waffle(n,e=10115624){return Lt(256,256,(t,i,s)=>{t.fillStyle=O(e,.7),t.fillRect(0,0,i,s);for(let r=0;r<8;r++)for(let o=0;o<8;o++)t.fillStyle=O(e,1.05+n()*.15),t.fillRect(o*32+4,r*32+4,24,24),t.fillStyle="rgba(255,255,255,0.12)",t.fillRect(o*32+4,r*32+4,24,4)})},books(n){return Lt(512,512,(e,t,i)=>{e.fillStyle=O(4861464),e.fillRect(0,0,t,i);let s=5,r=i/s,o=[11744303,3108787,3840602,14262319,8077232,15261896,2050640,13197354,9051982,4868746];for(let a=0;a<s;a++){e.fillStyle=O(2758410),e.fillRect(8,a*r+8,t-16,r-8);let l=12;for(;l<t-24;){let c=12+n()*16,h=r*(.62+n()*.3),u=o[Math.floor(n()*o.length)];if(e.fillStyle=O(u,.85+n()*.3),n()<.08){e.save(),e.translate(l+h/2,a*r+r-8),e.rotate(-.25),e.fillRect(0,-h,c,h),e.restore(),l+=h*.6;continue}e.fillRect(l,a*r+r-8-h,c,h),e.fillStyle="rgba(255,255,255,0.35)",e.fillRect(l+2,a*r+r-8-h+8,c-4,3),e.fillRect(l+2,a*r+r-8-14,c-4,3),l+=c+1}e.fillStyle=O(6964262),e.fillRect(0,a*r+r-8,t,8)}})},painting(n){return Lt(256,192,(e,t,i)=>{let s=[15227471,15909198,5223359,4020864,10011097,15625293,6986062,16052702,9327986],r=e.createLinearGradient(0,0,t,i);r.addColorStop(0,O(s[Math.floor(n()*s.length)])),r.addColorStop(1,O(s[Math.floor(n()*s.length)])),e.fillStyle=r,e.fillRect(0,0,t,i);let o=5+Math.floor(n()*6);for(let a=0;a<o;a++){e.fillStyle=O(s[Math.floor(n()*s.length)],1,.9);let l=n();l<.4?(e.beginPath(),e.arc(n()*t,n()*i,15+n()*55,0,7),e.fill()):l<.75?e.fillRect(n()*t,n()*i,20+n()*90,14+n()*60):(e.beginPath(),e.moveTo(n()*t,n()*i),e.lineTo(n()*t,n()*i),e.lineTo(n()*t,n()*i),e.fill())}e.lineWidth=12,e.strokeStyle=O(12159548),e.strokeRect(0,0,t,i),e.lineWidth=3,e.strokeStyle=O(5913874),e.strokeRect(10,10,t-20,i-20)})},poster(n,e=!1){return Lt(256,256,(t,i,s)=>{let r=e?[16723858,3142655,16773167,9240378,11754751]:[16739179,16767293,7064439,5084927];t.fillStyle=O(e?657946:16774624),t.fillRect(0,0,i,s),e&&(t.shadowBlur=14);for(let o=0;o<6;o++){let a=r[Math.floor(n()*r.length)];t.shadowColor=O(a),t.fillStyle=O(a),t.strokeStyle=O(a),t.lineWidth=8;let l=n();l<.34?(t.beginPath(),t.arc(n()*i,n()*s,18+n()*40,0,7),e?t.stroke():t.fill()):l<.67?e?t.strokeRect(n()*i*.7,n()*s*.7,40+n()*80,30+n()*60):t.fillRect(n()*i*.7,n()*s*.7,40+n()*80,30+n()*60):(t.beginPath(),t.moveTo(n()*i,n()*s),t.lineTo(n()*i,n()*s),t.stroke())}t.shadowBlur=0})},leaves(n){return Lt(256,512,(e,t,i)=>{e.clearRect(0,0,t,i);for(let s=0;s<6;s++){let r=20+n()*(t-40);e.strokeStyle=O(2972190),e.lineWidth=3,e.beginPath(),e.moveTo(r,0);let o=0,a=[];for(;o<i*(.45+n()*.55);)r+=n()*16-8,o+=20,e.lineTo(r,o),a.push([r,o]);e.stroke();for(let[l,c]of a)for(let h of[-1,1])e.fillStyle=O(3967530,.7+n()*.7),e.beginPath(),e.ellipse(l+h*14,c,16,7,h*(.5+n()*.5),0,7),e.fill()}})},grass(n,e=4885050){return Lt(256,256,(t,i,s)=>{t.fillStyle=O(e),t.fillRect(0,0,i,s);for(let r=0;r<500;r++)t.fillStyle=O(e,.7+n()*.6,.6),t.beginPath(),t.arc(n()*i,n()*s,2+n()*9,0,7),t.fill()})},mushroom(n){return Lt(256,256,(e,t,i)=>{e.fillStyle=O(13647919),e.fillRect(0,0,t,i);for(let s=0;s<26;s++)e.fillStyle=O(16774109),e.beginPath(),e.arc(n()*t,n()*i,8+n()*14,0,7),e.fill()})},conveyor(n){return Lt(256,256,(e,t,i)=>{e.fillStyle=O(3158074),e.fillRect(0,0,t,i),e.fillStyle=O(16106776);for(let s=0;s<8;s++)e.fillRect(s*32+4,0,10,i);zn(e,t,i,n,300,.1)})},circles(n,e){return Lt(256,256,(t,i,s)=>{t.fillStyle=O(n),t.fillRect(0,0,i,s),t.fillStyle=O(e),t.beginPath(),t.arc(128,128,90,0,7),t.fill(),t.fillStyle=O(n),t.beginPath(),t.arc(128,128,60,0,7),t.fill(),t.fillStyle=O(e),t.beginPath(),t.arc(128,128,22,0,7),t.fill()})}};function ht(n,e,t){let i=document.createElement("canvas");return i.width=n,i.height=e,t(i.getContext("2d"),n,e),i}function Ni(n,e,t,i,s,r=.06,o=3){for(let a=0;a<s;a++)n.fillStyle=i()<.5?`rgba(0,0,0,${r})`:`rgba(255,255,255,${r})`,n.fillRect(i()*e,i()*t,1+i()*o,1+i()*o)}var ui=(n,e,t,i=12159548,s=5913874)=>{n.lineWidth=12,n.strokeStyle=O(i),n.strokeRect(0,0,e,t),n.lineWidth=3,n.strokeStyle=O(s),n.strokeRect(10,10,e-20,t-20)},Ze={damask(n,e,t){return ht(256,256,(i,s,r)=>{i.fillStyle=O(e),i.fillRect(0,0,s,r),i.fillStyle=O(t,1,.55);for(let o=0;o<4;o++)for(let a=0;a<4;a++){let l=a*64+32+o%2*0,c=o*64+32;i.beginPath(),i.moveTo(l,c-22),i.quadraticCurveTo(l+18,c-4,l,c+22),i.quadraticCurveTo(l-18,c-4,l,c-22),i.fill(),i.fillRect(l-2,c-30,4,60),i.fillRect(l-14,c-2,28,4)}Ni(i,s,r,n,1200,.06,3)})},cobble(n,e=6974064){return ht(512,512,(t,i,s)=>{t.fillStyle=O(1710622),t.fillRect(0,0,i,s);for(let r=0;r<8;r++)for(let o=0;o<8;o++){t.fillStyle=O(e,.7+n()*.5);let a=r%2*32+n()*4,l=n()*4;t.beginPath(),t.roundRect(o*64+a+3,r*64+l+3,58,58,14),t.fill()}Ni(t,i,s,n,900,.07,3)})},raked(n){return ht(512,512,(e,t,i)=>{e.fillStyle=O(15129796),e.fillRect(0,0,t,i);for(let s=0;s<24;s++){e.strokeStyle=s%2?"rgba(120,100,70,0.35)":"rgba(255,255,255,0.55)",e.lineWidth=3,e.beginPath();for(let r=0;r<=t;r+=16){let o=s*21.3+Math.sin(r/70+s*.4)*6;r?e.lineTo(r,o):e.moveTo(r,o)}e.stroke()}Ni(e,t,i,n,1200,.06,2)})},bamboo(n){return ht(256,256,(e,t,i)=>{e.fillStyle=O(14274698),e.fillRect(0,0,t,i);for(let s=0;s<8;s++){e.fillStyle=O(10137674,.85+n()*.3),e.fillRect(s*32+2,0,28,i),e.fillStyle="rgba(255,255,255,0.25)",e.fillRect(s*32+6,0,5,i),e.fillStyle=O(5925410);for(let o=30+n()*30;o<i;o+=70+n()*20)e.fillRect(s*32,o,32,5)}})},shoji(n){return ht(256,256,(e,t,i)=>{e.fillStyle=O(16446431),e.fillRect(0,0,t,i),Ni(e,t,i,n,700,.04,3),e.strokeStyle=O(6965802),e.lineWidth=6;for(let s=0;s<=4;s++)e.beginPath(),e.moveTo(s*64,0),e.lineTo(s*64,i),e.stroke(),e.beginPath(),e.moveTo(0,s*64),e.lineTo(t,s*64),e.stroke()})},road(n){return ht(512,512,(e,t,i)=>{e.fillStyle=O(3487034),e.fillRect(0,0,t,i),Ni(e,t,i,n,2500,.08,3),e.fillStyle=O(15254074);for(let s=0;s<i;s+=128)e.fillRect(t/2-6,s+20,12,70);e.fillStyle="rgba(255,255,255,0.8)",e.fillRect(14,0,6,i),e.fillRect(t-20,0,6,i),e.fillStyle="rgba(0,0,0,0.25)";for(let s=0;s<8;s++)e.beginPath(),e.ellipse(n()*t,n()*i,30+n()*40,8+n()*14,n()*3,0,7),e.fill()})},plate(n){return ht(256,256,(e,t,i)=>{e.fillStyle=O(5922662),e.fillRect(0,0,t,i);for(let s=0;s<8;s++)for(let r=0;r<8;r++)e.save(),e.translate(r*32+16,s*32+16),e.rotate(((r+s)%2?1:-1)*.75),e.fillStyle=O(9080984),e.fillRect(-11,-3,22,6),e.fillStyle="rgba(0,0,0,0.3)",e.fillRect(-11,3,22,2),e.restore();Ni(e,t,i,n,500,.06,3)})},facade(n){return ht(256,256,(e,t,i)=>{e.fillStyle=O(8014394),e.fillRect(0,0,t,i);for(let s=0;s<16;s++)for(let r=0;r<6;r++)e.fillStyle=O(9067078,.8+n()*.4),e.fillRect(r*44+s%2*22-22,s*16,42,14);for(let s=0;s<2;s++)for(let r=0;r<3;r++){let o=n()<.55;e.fillStyle=O(2759188),e.fillRect(r*86+14,s*120+22,62,86),e.fillStyle=o?O(16762976):O(3820138),e.fillRect(r*86+20,s*120+28,50,74),e.fillStyle=O(2759188),e.fillRect(r*86+43,s*120+28,4,74),e.fillRect(r*86+20,s*120+62,50,4)}Ni(e,t,i,n,700,.06,3)})},sunset(){return ht(256,256,(n,e,t)=>{let i=n.createLinearGradient(0,0,0,t);i.addColorStop(0,O(4860522)),i.addColorStop(.55,O(15233098)),i.addColorStop(1,O(16760944)),n.fillStyle=i,n.fillRect(0,0,e,t)})},skyday(){return ht(128,128,(n,e,t)=>{let i=n.createLinearGradient(0,0,0,t);i.addColorStop(0,O(9095408)),i.addColorStop(1,O(15267583)),n.fillStyle=i,n.fillRect(0,0,e,t),n.fillStyle="rgba(255,255,255,0.8)";for(let s=0;s<5;s++)n.beginPath(),n.ellipse(20+s*24,60+s%2*20,26,9,0,0,7),n.fill()})},canopy(n){return ht(256,256,(e,t,i)=>{e.fillStyle=O(1327134),e.fillRect(0,0,t,i);for(let s=0;s<260;s++)e.fillStyle=O(n()<.5?2058796:3115578,.6+n()*.6,.85),e.save(),e.translate(n()*t,n()*i),e.rotate(n()*6.28),e.beginPath(),e.ellipse(0,0,8+n()*22,4+n()*8,0,0,7),e.fill(),e.restore()})},meadow(n){return ht(256,256,(e,t,i)=>{e.fillStyle=O(8833130),e.fillRect(0,0,t,i);for(let r=0;r<400;r++)e.fillStyle=O(8833130,.75+n()*.5,.7),e.beginPath(),e.arc(n()*t,n()*i,2+n()*8,0,7),e.fill();let s=[16777215,16767293,16748472,11901951];for(let r=0;r<40;r++){e.fillStyle=O(s[Math.floor(n()*s.length)]);let o=n()*t,a=n()*i;e.beginPath(),e.arc(o,a,3.5,0,7),e.fill(),e.fillStyle=O(16767293),e.beginPath(),e.arc(o,a,1.4,0,7),e.fill()}})},snow(n){return ht(256,256,(e,t,i)=>{e.fillStyle=O(15660287),e.fillRect(0,0,t,i);for(let s=0;s<80;s++)e.fillStyle=`rgba(150,180,230,${.1+n()*.15})`,e.beginPath(),e.ellipse(n()*t,n()*i,6+n()*22,3+n()*8,0,0,7),e.fill();for(let s=0;s<300;s++)e.fillStyle="rgba(255,255,255,0.9)",e.fillRect(n()*t,n()*i,2,2)})},egg(n,e=16757713){let t=[16767293,8118527,16777215,11901951,9166986];return ht(256,256,(i,s,r)=>{i.fillStyle=O(e),i.fillRect(0,0,s,r);let o=Math.floor(n()*3);for(let a=0;a<6;a++){i.fillStyle=O(t[Math.floor(n()*t.length)]);let l=a*44+10;if(o===0){i.beginPath(),i.moveTo(0,l);for(let c=0;c<=s;c+=32)i.lineTo(c,l+(c/32%2?26:0));for(let c=s;c>=0;c-=32)i.lineTo(c,l+14+(c/32%2?26:0));i.fill()}else if(o===1)for(let c=0;c<s;c+=36)i.beginPath(),i.arc(c+a%2*18,l+14,9,0,7),i.fill();else i.fillRect(0,l,s,12)}Ni(i,s,r,n,300,.04,2)})},tartan(n,e,t){return ht(128,128,(i,s,r)=>{i.fillStyle=O(e),i.fillRect(0,0,s,r),i.fillStyle=O(t,1,.7);for(let o=0;o<4;o++)i.fillRect(o*32+8,0,8,r),i.fillRect(0,o*32+8,s,8);i.fillStyle="rgba(255,255,255,0.35)";for(let o=0;o<4;o++)i.fillRect(o*32+22,0,2,r),i.fillRect(0,o*32+22,s,2)})},web(){return ht(256,256,(n,e,t)=>{n.clearRect(0,0,e,t),n.strokeStyle="rgba(235,235,245,0.9)",n.lineWidth=2;for(let i=0;i<8;i++){let s=i/7*Math.PI/2;n.beginPath(),n.moveTo(0,0),n.lineTo(Math.cos(s)*340,Math.sin(s)*340),n.stroke()}for(let i=40;i<260;i+=36){n.beginPath();for(let s=0;s<8;s++){let r=s/7*Math.PI/2,o=Math.cos(r)*i,a=Math.sin(r)*i;s?n.quadraticCurveTo(Math.cos(r-.1)*i*.82,Math.sin(r-.1)*i*.82,o,a):n.moveTo(o,a)}n.stroke()}})},portrait(n){return ht(192,256,(e,t,i)=>{e.fillStyle=O(1709080),e.fillRect(0,0,t,i);let s=e.createRadialGradient(t/2,i*.4,10,t/2,i*.4,130);s.addColorStop(0,O(5917242)),s.addColorStop(1,O(1183248)),e.fillStyle=s,e.fillRect(0,0,t,i),e.fillStyle=O([2763322,3807770,1714730][Math.floor(n()*3)]),e.beginPath(),e.moveTo(20,i),e.quadraticCurveTo(t/2,i*.5,t-20,i),e.fill(),e.fillStyle=O(15127480),e.beginPath(),e.ellipse(t/2,i*.42,34,46,0,0,7),e.fill(),e.fillStyle=O(1183248),e.fillRect(t/2-20,i*.4,12,3),e.fillRect(t/2+8,i*.4,12,3),e.fillRect(t/2-12,i*.55,24,3),e.fillStyle=O(2760752),e.beginPath(),e.ellipse(t/2,i*.3,38,22,0,Math.PI,0),e.fill(),ui(e,t,i,8022586,2760720)})},wreath(){return ht(256,256,(n,e,t)=>{n.clearRect(0,0,e,t);for(let i=0;i<70;i++){let s=i/70*6.28;n.fillStyle=O(i%2?2062906:3119690),n.beginPath(),n.ellipse(128+Math.cos(s)*80,128+Math.sin(s)*80,22,10,s+1.57,0,7),n.fill()}for(let i=0;i<9;i++){let s=i/9*6.28;n.fillStyle=O(14160942),n.beginPath(),n.arc(128+Math.cos(s)*80,128+Math.sin(s)*80,7,0,7),n.fill()}n.fillStyle=O(14160942),n.beginPath(),n.moveTo(128,210),n.lineTo(90,250),n.lineTo(128,232),n.lineTo(166,250),n.fill(),n.beginPath(),n.arc(128,214,12,0,7),n.fill()})},stocking(n){return ht(128,192,(e,t,i)=>{e.clearRect(0,0,t,i),e.fillStyle=O(14160942),e.beginPath(),e.moveTo(34,10),e.lineTo(84,10),e.lineTo(84,110),e.quadraticCurveTo(120,130,108,168),e.quadraticCurveTo(70,190,40,150),e.lineTo(34,110),e.fill(),e.fillStyle=O(16777215),e.fillRect(28,6,62,24),e.fillStyle=O(3119690),e.beginPath(),e.arc(50,70,8,0,7),e.fill(),e.beginPath(),e.arc(68,90,8,0,7),e.fill()})},eggPoster(n){return ht(256,256,(e,t,i)=>{e.fillStyle=O(16774600),e.fillRect(0,0,t,i);let s=[16748472,8118527,16767293,11901951,9166986];for(let r=0;r<5;r++){let o=30+r*48,a=60+r%2*70;e.fillStyle=O(s[r]),e.beginPath(),e.ellipse(o,a+40,26,34,0,0,7),e.fill(),e.fillStyle="rgba(255,255,255,0.7)",e.fillRect(o-26,a+34,52,8)}e.fillStyle=O(9166986),e.fillRect(0,200,t,56),e.lineWidth=8,e.strokeStyle=O(16748472),e.strokeRect(4,4,t-8,i-8)})},kakemono(n){return ht(160,320,(e,t,i)=>{e.fillStyle=O(15260864),e.fillRect(0,0,t,i),e.fillStyle=O(8006186),e.fillRect(0,0,t,20),e.fillRect(0,i-20,t,20),e.strokeStyle=O(1710618),e.lineWidth=12,e.lineCap="round",e.beginPath(),e.arc(t/2,120,42,.5,5.8),e.stroke(),e.fillStyle="rgba(30,30,30,0.5)",e.beginPath(),e.moveTo(20,270),e.lineTo(60,220),e.lineTo(80,240),e.lineTo(110,200),e.lineTo(140,270),e.fill(),e.fillStyle=O(14160942),e.fillRect(t-38,286,16,16)})},jungleMural(n){return ht(256,192,(e,t,i)=>{e.fillStyle=O(3107376),e.fillRect(0,0,t,i);for(let s=0;s<30;s++)e.fillStyle=O(4890688,.6+n()*.7),e.beginPath(),e.ellipse(n()*t,n()*i,18,7,n()*6,0,7),e.fill();e.fillStyle=O(15254074),e.beginPath(),e.arc(t/2,i/2,34,0,7),e.fill(),e.fillStyle=O(2759178),e.fillRect(t/2-18,i/2-10,10,8),e.fillRect(t/2+8,i/2-10,10,8),e.fillRect(t/2-14,i/2+12,28,6),ui(e,t,i,6965794,2759178)})},actionPoster(n){return ht(256,320,(e,t,i)=>{let s=e.createLinearGradient(0,0,0,i);s.addColorStop(0,O(1710650)),s.addColorStop(.6,O(16742954)),s.addColorStop(1,O(16765024)),e.fillStyle=s,e.fillRect(0,0,t,i),e.fillStyle=O(16769162),e.beginPath(),e.arc(t/2,210,70,0,7),e.fill(),e.fillStyle=O(16730650),e.beginPath(),e.arc(t/2,214,46,0,7),e.fill(),e.fillStyle=O(657940),e.fillRect(40,230,36,90),e.fillRect(180,230,36,90),e.beginPath(),e.arc(58,220,15,0,7),e.fill(),e.beginPath(),e.arc(198,220,15,0,7),e.fill(),e.fillRect(76,250,40,6),e.fillRect(140,250,40,6),e.fillStyle=O(16777215);for(let r=0;r<40;r++)e.fillRect(n()*t,n()*120,2,2);e.lineWidth=8,e.strokeStyle=O(16765024),e.strokeRect(4,4,t-8,i-8)})},graffiti(n){return ht(256,192,(e,t,i)=>{e.clearRect(0,0,t,i);let s=[16723858,3142655,16773167,9240378];for(let r=0;r<5;r++)e.strokeStyle=O(s[r%4]),e.lineWidth=12,e.lineCap="round",e.beginPath(),e.moveTo(20+n()*40,30+r*30),e.bezierCurveTo(80,n()*i,150,n()*i,230,30+n()*130),e.stroke()})},monaLisa(){return ht(192,256,(n,e,t)=>{let i=n.createLinearGradient(0,0,0,t);i.addColorStop(0,O(11057296)),i.addColorStop(.5,O(8030810)),i.addColorStop(1,O(4868650)),n.fillStyle=i,n.fillRect(0,0,e,t),n.strokeStyle=O(9085088,1,.8),n.lineWidth=5,n.beginPath(),n.moveTo(0,110),n.bezierCurveTo(50,90,90,130,192,100),n.stroke(),n.fillStyle=O(3811866),n.beginPath(),n.moveTo(40,256),n.lineTo(46,90),n.quadraticCurveTo(96,20,146,90),n.lineTo(152,256),n.fill(),n.fillStyle=O(2761752),n.beginPath(),n.moveTo(30,256),n.quadraticCurveTo(96,150,162,256),n.fill(),n.fillStyle=O(14727306),n.beginPath(),n.ellipse(96,98,30,40,0,0,7),n.fill(),n.fillRect(86,130,20,30),n.fillStyle=O(6961706),n.fillRect(80,92,10,3),n.fillRect(102,92,10,3),n.fillRect(86,114,20,3),n.fillStyle=O(14727306),n.beginPath(),n.ellipse(70,232,22,12,.2,0,7),n.fill(),n.beginPath(),n.ellipse(120,236,22,12,-.2,0,7),n.fill(),ui(n,e,t)})},greatWave(){return ht(256,192,(n,e,t)=>{n.fillStyle=O(15984319),n.fillRect(0,0,e,t),n.fillStyle=O(14205578),n.fillRect(0,0,e,40),n.fillStyle=O(3824266),n.beginPath(),n.moveTo(0,t),n.lineTo(0,140),n.quadraticCurveTo(60,120,90,80),n.quadraticCurveTo(130,20,190,36),n.quadraticCurveTo(160,40,160,70),n.quadraticCurveTo(190,70,210,110),n.lineTo(256,130),n.lineTo(256,t),n.fill(),n.fillStyle=O(2046570),n.beginPath(),n.moveTo(0,t),n.lineTo(0,165),n.quadraticCurveTo(80,135,130,150),n.quadraticCurveTo(190,160,256,150),n.lineTo(256,t),n.fill(),n.fillStyle=O(16777215);for(let i=0;i<7;i++)n.beginPath(),n.arc(168+i*9,34+i%2*8+i*3,5,0,7),n.fill();n.fillStyle=O(6978202),n.beginPath(),n.moveTo(190,118),n.lineTo(224,96),n.lineTo(256,118),n.fill(),ui(n,e,t,4864546,1708552)})},starryNight(n){return ht(256,192,(e,t,i)=>{let s=e.createLinearGradient(0,0,0,i);s.addColorStop(0,O(1714794)),s.addColorStop(1,O(3828378)),e.fillStyle=s,e.fillRect(0,0,t,i),e.lineWidth=3;for(let r=0;r<14;r++){e.strokeStyle=O(r%2?9089248:2771610,1,.8),e.beginPath();for(let o=0;o<=t;o+=6){let a=40+r*7+Math.sin(o/22+r)*12;o?e.lineTo(o,a):e.moveTo(o,a)}e.stroke()}e.fillStyle=O(16769898),[[40,30],[100,22],[160,40],[210,24],[70,60]].forEach(([r,o])=>{e.beginPath(),e.arc(r,o,7,0,7),e.fill(),e.strokeStyle=O(16769898,1,.5),e.beginPath(),e.arc(r,o,13,0,7),e.stroke()}),e.fillStyle=O(16773280),e.beginPath(),e.arc(224,30,14,0,7),e.fill(),e.fillStyle=O(2771610),e.beginPath(),e.arc(230,26,12,0,7),e.fill(),e.fillStyle=O(1710612),e.beginPath(),e.moveTo(40,i),e.quadraticCurveTo(10,100,36,50),e.quadraticCurveTo(60,100,56,i),e.fill(),e.fillStyle=O(2767434),e.fillRect(80,150,170,42),e.fillStyle=O(16765024);for(let r=0;r<6;r++)e.fillRect(96+r*26,160,8,10);ui(e,t,i)})},scream(){return ht(256,192,(n,e,t)=>{for(let i=0;i<6;i++){n.fillStyle=O([15223338,15769648,15233098,3824266,2771578,1714778][i]),n.beginPath(),n.moveTo(0,i*22);for(let s=0;s<=e;s+=8)n.lineTo(s,i*22+14+Math.sin(s/18+i)*10);n.lineTo(e,i*22+50),n.lineTo(0,i*22+50),n.fill()}n.fillStyle=O(3815978),n.beginPath(),n.moveTo(0,t),n.lineTo(0,150),n.lineTo(e,110),n.lineTo(e,t),n.fill(),n.fillStyle=O(1315866),n.beginPath(),n.moveTo(150,170),n.quadraticCurveTo(160,100,172,80),n.quadraticCurveTo(186,100,194,170),n.fill(),n.fillStyle=O(15259816),n.beginPath(),n.ellipse(172,74,11,16,0,0,7),n.fill(),n.fillStyle=O(1315866),n.beginPath(),n.ellipse(172,80,4,6,0,0,7),n.fill(),n.fillRect(166,68,3,4),n.fillRect(175,68,3,4),ui(n,e,t,3811866,1182726)})},pearlGirl(){return ht(192,256,(n,e,t)=>{n.fillStyle=O(1183248),n.fillRect(0,0,e,t),n.fillStyle=O(14727306),n.beginPath(),n.ellipse(96,118,36,46,0,0,7),n.fill(),n.fillStyle=O(2775720),n.beginPath(),n.ellipse(96,66,42,28,0,Math.PI,0),n.fill(),n.fillRect(54,64,84,14),n.fillStyle=O(15254074),n.beginPath(),n.moveTo(138,70),n.quadraticCurveTo(170,90,150,160),n.lineTo(130,130),n.fill(),n.fillStyle=O(6961706),n.fillRect(80,112,10,3),n.fillRect(104,112,10,3),n.fillRect(88,140,20,4),n.fillStyle=O(15921902),n.beginPath(),n.arc(62,142,6,0,7),n.fill(),n.fillStyle=O(9071162),n.beginPath(),n.moveTo(30,t),n.quadraticCurveTo(96,170,162,t),n.fill(),ui(n,e,t,8022586,2760720)})},kiss(){return ht(192,256,(n,e,t)=>{n.fillStyle=O(9071138),n.fillRect(0,0,e,t);for(let i=0;i<60;i++)n.fillStyle=O(15254074,.7+i%5*.08,.9),n.beginPath(),n.arc(i*37%e,i*53%110,3+i%4,0,7),n.fill();n.fillStyle=O(15254074),n.beginPath(),n.moveTo(30,t),n.quadraticCurveTo(40,100,96,60),n.quadraticCurveTo(150,100,162,t),n.fill(),n.fillStyle=O(1710618);for(let i=0;i<9;i++)n.fillRect(60+i%3*22,150+Math.floor(i/3)*24,14,14);n.fillStyle=O(13124122);for(let i=0;i<6;i++)n.beginPath(),n.arc(110+i%3*14,170+Math.floor(i/3)*24,6,0,7),n.fill();n.fillStyle=O(14727306),n.beginPath(),n.ellipse(86,72,18,22,-.3,0,7),n.fill(),n.beginPath(),n.ellipse(112,78,14,18,.3,0,7),n.fill(),n.fillStyle=O(3811866),n.beginPath(),n.ellipse(84,58,22,14,0,Math.PI,0),n.fill(),ui(n,e,t,8018466,2759176)})},waterLilies(n){return ht(256,192,(e,t,i)=>{let s=e.createLinearGradient(0,0,t,i);s.addColorStop(0,O(5937848)),s.addColorStop(1,O(2779738)),e.fillStyle=s,e.fillRect(0,0,t,i);for(let r=0;r<18;r++)e.fillStyle=O([3836490,4890720,2783834][r%3],1,.9),e.beginPath(),e.ellipse(n()*t,30+n()*(i-40),24+n()*24,8+n()*8,0,0,7),e.fill();for(let r=0;r<9;r++)e.fillStyle=O(r%2?16751304:16777215),e.beginPath(),e.arc(n()*t,30+n()*(i-50),6+n()*4,0,7),e.fill();ui(e,t,i,9075274,2761232)})},sunflowers(){return ht(192,256,(n,e,t)=>{n.fillStyle=O(15257712),n.fillRect(0,0,e,t),n.fillStyle=O(13148208),n.fillRect(0,190,e,66),n.fillStyle=O(14196778),n.beginPath(),n.moveTo(66,256),n.lineTo(72,170),n.lineTo(120,170),n.lineTo(126,256),n.fill(),n.strokeStyle=O(5929506),n.lineWidth=5,[[96,60],[60,90],[132,96],[96,120],[72,130]].forEach(([i,s])=>{n.beginPath(),n.moveTo(96,170),n.lineTo(i,s),n.stroke(),n.fillStyle=O(15773728);for(let r=0;r<12;r++)n.beginPath(),n.ellipse(i+Math.cos(r/12*6.28)*18,s+Math.sin(r/12*6.28)*18,10,5,r/12*6.28,0,7),n.fill();n.fillStyle=O(5913108),n.beginPath(),n.arc(i,s,11,0,7),n.fill()}),ui(n,e,t,9071138,2759176)})}};Ze.terrain=function(n,e){return ht(512,512,(t,i,s)=>{t.fillStyle=O(e.base),t.fillRect(0,0,i,s);for(let r=0;r<70;r++){let o=n()*i,a=n()*s,l=30+n()*70,c=e.blobs[Math.floor(n()*e.blobs.length)];for(let[h,u]of[[0,0],[-i,0],[i,0],[0,-s],[0,s]]){let d=t.createRadialGradient(o+h,a+u,2,o+h,a+u,l);d.addColorStop(0,O(c,1,.75)),d.addColorStop(1,O(c,1,0)),t.fillStyle=d,t.fillRect(o+h-l,a+u-l,l*2,l*2)}}if(Ni(t,i,s,n,1800,.07,3),e.dots)for(let r=0;r<(e.dotN||60);r++)t.fillStyle=O(e.dots[Math.floor(n()*e.dots.length)]),t.beginPath(),t.arc(n()*i,n()*s,2+n()*2.5,0,7),t.fill();if(e.stones)for(let r=0;r<9;r++){let o=30+r%3*170+n()*40,a=30+Math.floor(r/3)*170+n()*40;t.fillStyle=O(10132128,.8+n()*.4),t.beginPath(),t.ellipse(o,a,26+n()*10,20+n()*8,n()*3,0,7),t.fill(),t.strokeStyle="rgba(0,0,0,0.25)",t.lineWidth=3,t.stroke()}if(e.leaves)for(let r=0;r<70;r++)t.fillStyle=O(e.leaves[Math.floor(n()*e.leaves.length)],1,.85),t.save(),t.translate(n()*i,n()*s),t.rotate(n()*6.28),t.beginPath(),t.ellipse(0,0,10+n()*14,4+n()*4,0,0,7),t.fill(),t.restore()})};Ze.skyDome=function(n,e,t,i){return ht(8,256,(s,r,o)=>{let a=s.createLinearGradient(0,0,0,o);a.addColorStop(0,O(e)),a.addColorStop(.5,O(t)),a.addColorStop(1,O(t)),s.fillStyle=a,s.fillRect(0,0,r,o)})};var ns=4.6,Ie=(n,e={})=>new Wt({map:n,...e}),K=(n,e={})=>new Wt({color:n,...e}),Bt=n=>new Ft({color:n}),Ae=n=>Sl(n),tt=(n,e)=>e[Math.floor(n()*e.length)],Sn=(n,e,t)=>e+n()*(t-e),wl=(n,e={})=>new Wt({map:n,transparent:!0,alphaTest:.4,side:hn,...e}),Tl=n=>new Wt({color:n,transparent:!0,opacity:.45}),lf=[],cf=["gothic","xmas","easter","museum","jungle","freeze","zen"],hf={gothic:"Villa Gotica",xmas:"Villaggio di Natale",easter:"Prato di Pasqua",museum:"Museo dei Capolavori",jungle:"Giungla Misteriosa",freeze:"Fermo Immagine",zen:"Giardino Giapponese"};function j_(n){let e={floors:{wood:Ie(Ae(ge.planks(n,2890772,56))),marble:Ie(Ae(ge.checker(n,2302763,4868693,6))),carpet:Ie(Ae(ge.carpet(n,4853528,6953510,9071146))),cobble:Ie(Ae(Ze.cobble(n,5592414)))},wall:Ie(Ae(Ze.damask(n,2365476,5913170))),trim:K(1708052),ceil:Ie(Ae(ge.plaster(n,1840672))),stone:Ie(Ae(ge.bricks(n,4867664,1841696,.15,6))),dkWood:K(2759186),iron:K(2763312),steel:K(8028296),velvet:K(5902370),gold:K(13146682),flame:Bt(16756800),ember:Bt(16738848),bone:K(14472384),moss:K(3820090),books:new Wt({map:Ae(ge.books(n))}),web:wl(Ae(Ze.web())),portrait:[0,1,2,3].map(()=>Ie(Ae(Ze.portrait(n)))),glow:Tl(6970111)};return{M:e,P:{candle:{w:.7,d:.7,h:1.9,build(r){r.cyl(.22,.28,.1,0,0,0,e.iron),r.cyl(.04,.04,1.5,0,.1,0,e.iron);for(let o of[-.3,0,.3])r.cyl(.05,.05,.25,o,1.45+(o===0?.15:0),0,e.bone),r.cone(.05,.14,o,1.7+(o===0?.15:0),0,e.flame,6);r.box(.7,.05,.05,0,1.4,0,e.iron)},colliders:[{w:.4,h:1.9,d:.4,x:0,y0:0,z:0}]},armor:{w:.9,d:.9,h:2.4,build(r){r.box(.8,.15,.8,0,0,0,e.stone,1.5),r.cyl(.13,.15,.9,-.14,.15,0,e.steel),r.cyl(.13,.15,.9,.14,.15,0,e.steel),r.box(.55,.75,.32,0,1,0,e.steel),r.box(.18,.65,.18,-.4,1.05,0,e.steel),r.box(.18,.65,.18,.4,1.05,0,e.steel),r.sph(.22,0,1.98,0,e.steel),r.box(.2,.04,.3,0,1.98,.05,e.iron),r.cone(.04,.5,0,2.15,0,e.velvet,6),r.cyl(.03,.03,2.2,.5,.15,.1,e.iron),r.cone(.1,.3,.5,2.3,.1,e.steel,4)},colliders:[{w:.9,h:2.4,d:.9,x:0,y0:0,z:0}]},sofa:{w:2.2,d:1,h:1,build(r){r.box(2.2,.45,1,0,0,0,e.velvet),r.box(2.2,.6,.25,0,.45,-.375,e.velvet),r.box(.25,.35,.8,-.98,.45,.1,e.velvet),r.box(.25,.35,.8,.98,.45,.1,e.velvet),r.box(2.3,.1,.1,0,1,-.4,e.gold)}},dining:{w:3.4,d:1.3,h:1.6,build(r,o){r.box(3.4,.12,1.3,0,.78,0,e.dkWood);for(let a of[-1.5,1.5])for(let l of[-.5,.5])r.box(.14,.78,.14,a,0,l,e.dkWood);r.box(3.4,.02,.5,0,.9,0,e.velvet);for(let a of[-1.1,0,1.1])r.cyl(.04,.05,.5,a,.9,0,e.gold),r.cone(.04,.12,a,1.4,0,e.flame,6);r.sph(.12,.5,1,.3,e.bone)},colliders:[{w:3.4,h:.9,d:1.3,x:0,y0:0,z:0}]},fireplace:{w:2.8,d:.9,h:3,build(r){r.box(2.8,3,.9,0,0,0,e.stone,1.5),r.box(1.4,1.2,.2,0,.1,.35,K(656904)),r.plane(1.2,.5,0,.45,.46,e.ember),r.cone(.2,.5,-.3,.1,.45,e.flame,6),r.cone(.16,.4,.25,.1,.45,e.ember,6),r.box(3,.14,1,0,3,0,e.dkWood)}},organ:{w:3,d:1,h:3.6,build(r){r.box(3,1.1,1,0,0,0,e.dkWood),r.box(2.7,.08,.5,0,1.1,.35,e.bone);for(let o=0;o<9;o++)r.cyl(.11,.11,1.6+o%3*.7,-1.2+o*.3,1.1,-.3,e.steel,12)}},gargoyle:{w:1,d:1,h:1.9,build(r){r.box(1,.8,1,0,0,0,e.stone,1.5),r.box(.55,.6,.4,0,.8,0,e.stone,1.5),r.sph(.22,0,1.55,.08,e.stone),r.cone(.07,.3,-.14,1.65,.05,e.stone,5),r.cone(.07,.3,.14,1.65,.05,e.stone,5),r.box(.9,.5,.06,0,1,-.3,e.iron),r.box(.18,.08,.22,0,1.45,.28,e.stone)},colliders:[{w:1,h:1.9,d:1,x:0,y0:0,z:0}]},coffin:{w:2.2,d:1,h:.9,build(r){r.box(2.2,.75,1,0,0,0,e.dkWood),r.box(2.3,.1,1.1,0,.75,0,e.iron),r.box(.14,.02,.6,0,.86,0,e.gold),r.box(.6,.02,.14,.4,.86,0,e.gold)}},chandelier:{w:1.6,d:1.6,h:1.4,build(r){r.cyl(.02,.02,1,0,3.6,0,e.iron);let o=new lt(new Ri(.6,.04,8,24),e.iron);o.rotation.x=Math.PI/2,o.position.set(0,3.5,0),r.add(o);for(let a=0;a<6;a++){let l=a/6*6.28;r.cyl(.04,.04,.22,Math.cos(l)*.6,3.52,Math.sin(l)*.6,e.bone),r.cone(.045,.13,Math.cos(l)*.6,3.74,Math.sin(l)*.6,e.flame,6)}},colliders:lf},wardrobe:{w:1.7,d:.8,h:2.6,build(r){r.box(1.7,2.6,.8,0,0,0,e.dkWood),r.box(1.8,.12,.9,0,2.6,0,e.trim),r.box(.03,2.2,.04,0,.2,.41,e.gold),r.box(.05,.3,.05,-.12,1.1,.43,e.gold),r.box(.05,.3,.05,.12,1.1,.43,e.gold)}},bookcase:{w:2.4,d:.5,h:2.9,build(r){r.box(2.4,2.9,.5,0,0,0,e.dkWood),r.plane(2.2,2.6,0,1.45,.26,e.books),r.box(2.5,.14,.6,0,2.9,0,e.trim)}},tomb:{w:1.2,d:.5,h:1.4,build(r){r.box(1.2,.2,.5,0,0,0,e.stone,1.5),r.box(.9,1,.25,0,.2,0,e.stone,1.5),r.cone(.45,.25,0,1.2,0,e.stone,4).rotation.y=Math.PI/4,r.box(.06,.5,.04,0,.55,.14,e.moss),r.box(.3,.06,.04,0,.8,.14,e.moss)}},cauldron:{w:1.4,d:1.4,h:1.5,build(r){let o=K(1842210);r.sph(.62,0,.62,0,o).scale.y=.85,r.cyl(.55,.55,.06,0,.95,0,Bt(7012170),18),r.cyl(.7,.7,.1,0,.9,0,o,20);for(let[a,l]of[[-.35,-.3],[.35,-.3],[0,.4]])r.cyl(.05,.05,.3,a,0,l,o,8)},colliders:[{w:1.3,h:1,d:1.3,x:0,y0:0,z:0}]},spiderweb:{w:1.6,d:1.6,h:2.4,build(r){let o=K(3810328),a=Bt(14540253);r.cyl(.12,.16,2.4,-.7,0,0,o,8),r.cyl(.12,.16,2.4,.7,0,0,o,8),r.box(1.6,.14,.14,0,2.3,0,o);for(let l=0;l<5;l++)r.box(1.3-l*.2,.015,.015,0,.5+l*.35,0,a);r.sph(.12,.2,1.4,0,K(1118481)),r.box(.015,1.8,.015,0,.5,0,a)},colliders:[{w:.3,h:2.4,d:.3,x:-.7,y0:0,z:0},{w:.3,h:2.4,d:.3,x:.7,y0:0,z:0}]}},recipes:[{floor:"wood",wall:[["bookcase",3],["wardrobe",2],["candle",2]],mid:[["dining",1],["sofa",1],["chandelier",1],["cauldron",1]]},{floor:"marble",wall:[["armor",3],["gargoyle",2],["fireplace",1]],mid:[["coffin",2],["tomb",2],["chandelier",1],["spiderweb",1],["candle",2]]},{floor:"carpet",wall:[["fireplace",1],["bookcase",3],["sofa",1]],mid:[["organ",1],["sofa",1],["candle",3],["chandelier",1],["cauldron",1]]},{floor:"cobble",wall:[["armor",2],["tomb",3],["candle",3]],mid:[["gargoyle",2],["coffin",1],["tomb",2],["spiderweb",1],["cauldron",1]]}],decor:(r,o,a)=>{r()<.5?a(e.web,1.3,1.3,3.8+r()*.2):a(tt(r,e.portrait),1.2,1.6,2.1+r()*.4),a(tt(r,e.portrait),1.2,1.6,2.1+r()*.4)},light:{sky:9078472,ground:2759226,hemi:1.5,dir:12103935,dirI:.7,amb:.5,bg:789014,fog:920090,fogFar:55}}}function Q_(n){let i={floors:{snow:Ie(Ae(Ze.snow(n))),wood:Ie(Ae(ge.planks(n,11565630,48))),carpet:Ie(Ae(Ze.tartan(n,12065836,2058800))),cane:Ie(Ae(ge.diag(n,16777215,14166074,8)))},wall:Ie(Ae(ge.dots(n,2054714,16773832,64))),trim:K(14166074),ceil:Ie(Ae(ge.plaster(n,16774374))),red:K(14166074),green:K(2062906),dgreen:K(1335340),white:K(16777215),gold:K(15777856),brown:K(6962718),wood:K(9067051),star:Bt(16769120),orn:[K(14166074),K(15777856),K(4885247),K(16777215)],lights:[Bt(16730698),Bt(16769120),Bt(6340863),Bt(7405440)],cane:Ie(Ae(ge.diag(n,16777215,15214650,6))),coal:K(1710618),carrot:K(16747034),gifts:[K(14166074),K(3108824),K(15777856),K(3844170),K(11688664)],wreath:wl(Ae(Ze.wreath())),stocking:wl(Ae(Ze.stocking(n))),cookie:Ie(Ae(ge.cookie(n)))};return i.cane.map=(()=>{let a=i.cane.map.clone();return a.needsUpdate=!0,a.repeat.set(1,3),a})(),{M:i,P:{tree:{w:2.2,d:2.2,h:3.9,build(a,l){a.cyl(.18,.22,.5,0,0,0,i.brown),a.cone(1.1,1.5,0,.4,0,i.dgreen,10),a.cone(.85,1.3,0,1.3,0,i.green,10),a.cone(.55,1.1,0,2.2,0,i.dgreen,10),a.cone(.1,.35,0,3.3,0,i.star,5);for(let c=0;c<14;c++){let h=l()*6.28,u=.7+l()*2,d=Math.max(.1,1.05-u*.3);a.sph(.09,Math.cos(h)*d,u,Math.sin(h)*d,tt(l,i.lights))}for(let c=0;c<6;c++){let h=l()*6.28,u=.8+l()*1.6,d=Math.max(.1,.95-u*.3);a.sph(.12,Math.cos(h)*d,u,Math.sin(h)*d,tt(l,i.orn))}},colliders:[{w:.5,h:.5,d:.5,x:0,y0:0,z:0},{w:1.6,h:3.9,d:1.6,x:0,y0:.5,z:0}]},gift:{w:1.1,d:1.1,h:1.2,build(a,l){let c=tt(l,i.gifts);a.box(1,.9,1,0,0,0,c),a.box(1.04,.92,.16,0,0,0,i.white),a.box(.16,.92,1.04,0,0,0,i.white),a.box(.4,.2,.4,0,.9,0,i.white)}},giftBig:{w:1.8,d:1.8,h:2,build(a,l){let c=tt(l,i.gifts);a.box(1.6,1.4,1.6,0,0,0,c),a.box(1.64,1.42,.22,0,0,0,i.gold),a.box(.22,1.42,1.64,0,0,0,i.gold),a.box(.7,.35,.18,-.25,1.4,0,i.gold),a.box(.7,.35,.18,.25,1.4,0,i.gold),a.box(.9,.5,.9,.2,1.4,.1,tt(l,i.gifts))}},snowman:{w:1.5,d:1.5,h:2.4,build(a){a.sph(.62,0,.58,0,i.white),a.sph(.45,0,1.38,0,i.white),a.sph(.32,0,2,0,i.white),a.cone(.05,.3,0,1.96,.3,i.carrot,6).rotation.x=Math.PI/2,a.sph(.04,-.1,2.1,.28,i.coal),a.sph(.04,.1,2.1,.28,i.coal),a.cyl(.2,.2,.3,0,2.28,0,i.coal),a.cyl(.3,.3,.04,0,2.28,0,i.coal),a.cyl(.03,.03,.9,-.55,1.3,0,i.brown).rotation.z=.6,a.cyl(.03,.03,.9,.55,1.3,0,i.brown).rotation.z=-.6;for(let l=0;l<3;l++)a.sph(.05,0,1.55-l*.2,.42-l*.02,i.coal)},colliders:[{w:1.2,h:1.2,d:1.2,x:0,y0:0,z:0},{w:.8,h:2.4,d:.8,x:0,y0:0,z:0}]},chimney:{w:2.6,d:1,h:3,build(a){a.box(2.6,3,1,0,0,0,K(9062970),1.5),a.box(1.3,1.1,.2,0,.1,.4,K(1182216)),a.cone(.2,.5,0,.1,.4,Bt(16752688),6),a.box(2.9,.16,1.2,0,3,0,i.wood),a.plane(.5,.8,-.9,2.5,.52,i.stocking),a.plane(.5,.8,.9,2.5,.52,i.stocking)}},sled:{w:2,d:.9,h:.9,build(a){a.box(1.8,.12,.7,0,.35,0,i.red),a.box(1.9,.05,.06,0,.12,-.3,i.gold),a.box(1.9,.05,.06,0,.12,.3,i.gold),a.box(.05,.25,.05,-.6,.12,-.3,i.gold),a.box(.05,.25,.05,.6,.12,-.3,i.gold),a.box(.05,.25,.05,-.6,.12,.3,i.gold),a.box(.05,.25,.05,.6,.12,.3,i.gold),a.box(.5,.4,.5,.4,.47,0,tt(n,i.gifts)),a.box(.4,.3,.4,-.4,.47,0,tt(n,i.gifts))},colliders:[{w:1.9,h:.9,d:.8,x:0,y0:0,z:0}]},deer:{w:1.8,d:.8,h:2.3,build(a){a.box(1.2,.6,.55,0,.9,0,i.brown);for(let l of[-.45,.45])for(let c of[-.18,.18])a.box(.12,.9,.12,l,0,c,i.brown);a.box(.3,.7,.3,.6,1.3,0,i.brown),a.box(.5,.35,.35,.85,1.85,0,i.brown),a.sph(.09,1.12,1.9,0,Bt(16724016)),a.cyl(.03,.03,.5,.78,2.15,-.1,i.wood),a.cyl(.03,.03,.5,.78,2.15,.1,i.wood)},colliders:[{w:1.7,h:1.5,d:.6,x:0,y0:0,z:0}]},candycane:{w:.7,d:.7,h:ns,build(a){a.cyl(.28,.28,ns,0,0,0,i.cane,24)}},cocoa:{w:1.8,d:1,h:1.3,build(a,l){a.box(1.8,.1,1,0,.75,0,i.wood);for(let c of[-.8,.8])for(let h of[-.4,.4])a.box(.1,.75,.1,c,0,h,i.wood);a.cyl(.14,.11,.22,-.4,.85,0,i.white),a.cyl(.14,.11,.22,.2,.85,.1,i.red),a.cyl(.3,.3,.05,.6,.85,-.1,i.cookie),a.cone(.18,.4,.6,.9,-.1,i.green,8)},colliders:[{w:1.8,h:.85,d:1,x:0,y0:0,z:0}]},lamp:{w:.5,d:.5,h:3.2,build(a){a.cyl(.06,.08,3,0,0,0,i.coal),a.sph(.2,0,3.05,0,i.star),a.cyl(.18,.18,.08,0,2.8,0,i.coal)},colliders:[{w:.2,h:3.2,d:.2,x:0,y0:0,z:0}]},nutcracker:{w:.9,d:.8,h:3,build(a,l){let c=K(2050728);a.box(.7,.9,.5,0,0,0,c),a.box(.74,.12,.54,0,.55,0,i.gold),a.box(.7,1,.5,0,.9,0,i.red),a.box(.12,1,.04,0,.9,.27,i.gold),a.box(.14,.7,.14,-.45,1.1,0,i.red),a.box(.14,.7,.14,.45,1.1,0,i.red),a.sph(.3,0,2.15,0,K(15911328)),a.cyl(.32,.32,.7,0,2.3,0,i.red),a.box(.16,.07,.05,0,2.05,.3,i.coal)},colliders:[{w:.7,h:3,d:.5,x:0,y0:0,z:0}]},gingerbread:{w:2.4,d:2,h:2.2,build(a,l){a.box(2.2,1.2,1.8,0,0,0,i.cookie),a.cone(1.6,1,0,1.2,0,i.white,4).rotation.y=Math.PI/4,a.box(.5,.8,.06,0,0,.91,i.brown),a.box(.35,.35,.06,-.7,.6,.91,i.star),a.box(.35,.35,.06,.7,.6,.91,i.star);for(let c=0;c<7;c++)a.sph(.1,Sn(l,-.9,.9),1.25+l()*.2,.93,tt(l,i.orn))},colliders:[{w:2.2,h:1.2,d:1.8,x:0,y0:0,z:0},{w:1,h:1,d:1,x:0,y0:1.2,z:0}]},ornament:{w:1.4,d:1.4,h:2.2,build(a,l){a.cyl(.5,.55,.3,0,0,0,i.wood),a.sph(.85,0,1.15,0,tt(l,i.orn)),a.cyl(.88,.88,.05,0,1.1,0,i.gold),a.cyl(.18,.18,.2,0,1.95,0,i.gold)},colliders:[{w:1.4,h:2.1,d:1.4,x:0,y0:0,z:0}]},snowpile:{w:2.2,d:1.8,h:1,build(a,l){for(let c=0;c<5;c++)a.sph(Sn(l,.5,.8),Sn(l,-.7,.7),.2,Sn(l,-.5,.5),i.white).scale.y=.7},colliders:[{w:1.6,h:.7,d:1.3,x:0,y0:0,z:0}]}},recipes:[{floor:"snow",wall:[["tree",3],["lamp",2]],mid:[["snowman",2],["snowpile",2],["deer",1],["ornament",1],["gift",1]]},{floor:"wood",wall:[["chimney",1],["tree",2],["nutcracker",2]],mid:[["cocoa",2],["sled",1],["gingerbread",1],["ornament",2]]},{floor:"carpet",wall:[["tree",3],["nutcracker",2]],mid:[["candycane",3],["gingerbread",1],["snowman",1],["sled",1]]},{floor:"cane",wall:[["lamp",3],["tree",2]],mid:[["deer",2],["snowpile",2],["snowman",1],["ornament",1],["cocoa",1]]}],decor:(a,l,c)=>{c(i.wreath,1.4,1.4,2.3+a()*.4),c(i.wreath,1.4,1.4,2.3+a()*.4),c(i.stocking,.7,1.05,1.6)},light:{sky:16773344,ground:12110079,hemi:1.25,dir:16771264,dirI:.55,bg:1452106,fog:1715282,fogFar:72},open:!0,edge:["tree","tree","tree","lamp"],hill:14674168,sky:[727610,3955340],ground:Ie(Ae(Ze.terrain(n,{base:15660287,blobs:[13689083,16777215,12900082],dots:[16777215,12571903],dotN:120})))}}function ey(n){let e=[16757713,11789823,16774048,13218815,11796425,16765088],t={floors:{meadow:Ie(Ae(Ze.meadow(n))),pink:Ie(Ae(ge.checker(n,16763358,16773366,8))),lilac:Ie(Ae(ge.diag(n,14273023,16183551,10))),grass:Ie(Ae(ge.grass(n,9097328)))},wall:Ie(Ae(ge.stripes(n,13627135,16774864,16757713,6))),trim:K(16757713),ceil:Ie(Ae(ge.plaster(n,15399167))),pastel:e.map(o=>K(o)),white:K(16777215),eggs:e.map(o=>Ie(Ae(Ze.egg(n,o)))),green:K(5221962),dgreen:K(3115578),carrot:K(16747034),straw:K(15253610),wood:K(12094034),pink:K(16752832),fur:K(16183530),furD:K(14209224),eye:K(2236962),petals:[K(16738970),K(16767293),K(11901951),K(16777215),K(7000319)],poster:[0,1,2].map(()=>Ie(Ae(Ze.eggPoster(n))))};return{M:t,P:{egg:{w:1.6,d:1.6,h:2,build(o,a){o.sph(.8,0,1,0,tt(a,t.eggs)).scale.set(.9,1.22,.9)},colliders:[{w:1.3,h:2,d:1.3,x:0,y0:0,z:0}]},eggPile:{w:2.2,d:1.6,h:1,build(o,a){for(let l=0;l<7;l++){let c=o.sph(.34,-.8+l%4*.5+(l>3?.25:0),.34+(l>3?.4:0),l%2?.25:-.25,tt(a,t.eggs));c.scale.y=1.2}},colliders:[{w:2,h:.8,d:1,x:0,y0:0,z:0}]},basket:{w:1.5,d:1.5,h:1.8,build(o,a){o.cyl(.75,.55,.7,0,0,0,t.straw,18);for(let c=0;c<6;c++){let h=o.sph(.22,Sn(a,-.3,.3),.75,Sn(a,-.3,.3),tt(a,t.eggs));h.scale.y=1.2}let l=new lt(new Ri(.7,.05,8,24,Math.PI),t.wood);l.position.set(0,.7,0),o.add(l)},colliders:[{w:1.4,h:.8,d:1.4,x:0,y0:0,z:0}]},bunny:{w:1.5,d:1.4,h:2.3,build(o){o.sph(.62,0,.62,0,t.fur),o.sph(.4,0,1.4,.15,t.fur),o.sph(.22,0,.35,-.55,t.fur),o.cyl(.1,.12,.85,-.17,1.55,.1,t.fur).rotation.z=.12,o.cyl(.1,.12,.85,.17,1.55,.1,t.fur).rotation.z=-.12,o.sph(.05,-.15,1.5,.52,t.eye),o.sph(.05,.15,1.5,.52,t.eye),o.sph(.07,0,1.38,.55,t.pink),o.sph(.2,-.3,.2,.5,t.fur),o.sph(.2,.3,.2,.5,t.fur)},colliders:[{w:1.2,h:1.2,d:1.2,x:0,y0:0,z:0},{w:.8,h:2.3,d:.8,x:0,y0:0,z:.1}]},flower:{w:.9,d:.9,h:2.4,build(o,a){o.cyl(.05,.06,1.8,0,0,0,t.green);let l=tt(a,t.petals);for(let c=0;c<8;c++){let h=c/8*6.28;o.sph(.2,Math.cos(h)*.3,1.95,Math.sin(h)*.3,l)}o.sph(.18,0,1.95,0,K(16762938)),o.box(.5,.05,.2,.2,.7,0,t.dgreen)},colliders:[{w:.25,h:2.4,d:.25,x:0,y0:0,z:0}]},carrot:{w:1,d:1,h:2.6,build(o){o.cone(.45,1.8,0,.1,0,t.carrot,10).rotation.x=Math.PI,o.cone(.45,1.8,0,.1,0,t.carrot,10).visible=!1;for(let a=0;a<4;a++){let l=o.cone(.12,.8,Math.cos(a*1.6)*.12,1.85,Math.sin(a*1.6)*.12,t.green,6);l.rotation.z=Math.cos(a*1.6)*.3,l.rotation.x=Math.sin(a*1.6)*.3}},colliders:[{w:.9,h:1.9,d:.9,x:0,y0:0,z:0}]},hay:{w:1.6,d:1.6,h:1.2,build(o){let a=o.cyl(.8,.8,1.2,0,0,0,t.straw,16);o.cyl(.82,.82,.05,0,.3,0,t.wood,16),o.cyl(.82,.82,.05,0,.8,0,t.wood,16)},colliders:[{w:1.5,h:1.2,d:1.5,x:0,y0:0,z:0}]},picnic:{w:2.4,d:1.4,h:1,build(o,a){o.box(2.4,.08,1.4,0,.7,0,t.wood);for(let c of[-1,1])for(let h of[-.5,.5])o.box(.1,.7,.1,c,0,h,t.wood);o.box(2.2,.02,1.2,0,.78,0,t.pastel[0]);let l=o.sph(.16,-.5,.95,0,tt(a,t.eggs));l.scale.y=1.2,o.cyl(.18,.2,.3,.4,.78,.1,t.white)},colliders:[{w:2.4,h:.8,d:1.4,x:0,y0:0,z:0}]},hedge:{w:3,d:.9,h:1.7,build(o){o.box(3,1.6,.9,0,0,0,t.dgreen);for(let a=0;a<5;a++)o.sph(.2,-1.2+a*.6,1.6,0,t.green)}},tree2:{w:2.4,d:2.4,h:4.2,build(o,a){o.cyl(.18,.26,2.2,0,0,0,t.wood);for(let l=0;l<6;l++){let c=l/6*6.28;o.sph(.8,Math.cos(c)*.7,2.7+l%2*.35,Math.sin(c)*.7,t.green)}o.sph(.9,0,3.2,0,t.dgreen);for(let l=0;l<6;l++){let c=a()*6.28;o.sph(.12,Math.cos(c)*1.1,2.5+a()*1.2,Math.sin(c)*1.1,tt(a,t.pastel))}},colliders:[{w:.5,h:2.4,d:.5,x:0,y0:0,z:0}]},tulips:{w:1.8,d:.7,h:.9,build(o,a){o.box(1.8,.3,.7,0,0,0,t.wood);for(let l=0;l<6;l++){let c=tt(a,t.petals);o.cyl(.03,.03,.4,-.7+l*.28,.3,0,t.green),o.sph(.12,-.7+l*.28,.78,0,c)}}},windmill:{w:2,d:2,h:4,build(o,a){let l=K(16052454),c=K(14176314),h=K(9067051);o.cyl(.8,1,2.6,0,0,0,l,12),o.cone(1,1,0,2.6,0,c,12),o.box(.5,.8,.05,0,0,.95,h);for(let u=0;u<4;u++){let d=o.box(.25,1.7,.04,0,0,0,h);d.position.set(Math.sin(u*1.5708)*.85,2.3+Math.cos(u*1.5708)*.85,1.1),d.rotation.z=-u*1.5708}},colliders:[{w:1.8,h:2.6,d:1.8,x:0,y0:0,z:0}]},chick:{w:1.4,d:1.4,h:1.6,build(o){let a=K(16769610);o.sph(.65,0,.7,0,a),o.sph(.38,0,1.4,.1,a),o.cone(.1,.25,0,1.4,.5,K(16751146),6).rotation.x=Math.PI/2,o.sph(.05,-.15,1.5,.42,K(1118481)),o.sph(.05,.15,1.5,.42,K(1118481)),o.box(.1,.2,.2,-.2,0,.2,K(16751146)),o.box(.1,.2,.2,.2,0,.2,K(16751146))},colliders:[{w:1.2,h:1.3,d:1.2,x:0,y0:0,z:0},{w:.7,h:.5,d:.7,x:0,y0:1.2,z:0}]}},recipes:[{floor:"meadow",wall:[["hedge",3],["tulips",2]],mid:[["egg",3],["bunny",1],["flower",4],["basket",1],["windmill",1]]},{floor:"pink",wall:[["tulips",2],["basket",2]],mid:[["egg",2],["eggPile",2],["picnic",1],["flower",2],["carrot",2],["chick",2]]},{floor:"lilac",wall:[["hedge",2],["flower",3]],mid:[["bunny",2],["egg",3],["hay",2],["carrot",1],["chick",1],["windmill",1]]},{floor:"grass",wall:[["hedge",3],["flower",3]],mid:[["picnic",1],["hay",2],["basket",2],["eggPile",1],["flower",3],["egg",1],["chick",1]]}],decor:(o,a,l)=>{for(let c=0;c<3;c++)l(tt(o,t.poster),1.4,1.4,2+o()*.5)},light:{sky:16777215,ground:13168816,hemi:1.4,dir:16774880,dirI:.5,bg:13495039,fog:14217215,fogFar:85},open:!0,edge:["hedge","hedge","flower","tree2"],hill:9425008,sky:[6994160,14479871],ground:Ie(Ae(Ze.terrain(n,{base:8833130,blobs:[7321690,10934400,8045664],dots:[16777215,16767293,16748472,11901951],dotN:90})))}}function ty(n){let e=[Ze.monaLisa,Ze.greatWave,Ze.starryNight,Ze.scream,Ze.pearlGirl,Ze.kiss,Ze.waterLilies,Ze.sunflowers].map(l=>Ie(Ae(l(n)))),t=[e[0],e[4],e[5],e[7]],i=[e[1],e[2],e[3],e[6]],s={floors:{marble:Ie(Ae(ge.checker(n,15261904,4868682,6))),parquet:Ie(Ae(ge.planks(n,12094034,40))),stone:Ie(Ae(ge.plaster(n,13483935))),carpet:Ie(Ae(ge.carpet(n,2050616,3107408,13148240)))},wall:Ie(Ae(ge.plaster(n,14273972))),trim:K(9071162),ceil:Ie(Ae(ge.plaster(n,16051416))),marbleW:K(15657180),gold:K(14263354),wood:K(5913116),velvet:K(8002090),glass:Tl(10146024),stoneM:Ie(Ae(ge.bricks(n,13156006,9076840,0,6))),black:K(1710622),sand:K(13148256),turq:K(3844256),arts:e,portrait:t,wide:i};return{M:s,P:{pedestal:{w:.9,d:.9,h:2.1,build(l,c){l.box(.8,1.1,.8,0,0,0,s.marbleW),l.box(.9,.08,.9,0,1.1,0,s.marbleW),l.box(.34,.5,.22,0,1.18,0,s.marbleW),l.sph(.2,0,1.9,0,s.marbleW),l.box(.12,.3,.12,-.26,1.35,0,s.marbleW),l.box(.12,.3,.12,.26,1.35,0,s.marbleW)},colliders:[{w:.9,h:2.1,d:.9,x:0,y0:0,z:0}]},statue:{w:1.4,d:1.4,h:3,build(l){l.box(1.2,.8,1.2,0,0,0,s.marbleW),l.cyl(.2,.26,1.3,0,.8,0,s.marbleW),l.sph(.3,0,2.3,0,s.marbleW),l.cyl(.08,.1,.9,-.4,1.4,0,s.marbleW).rotation.z=.5,l.cyl(.08,.1,.9,.35,1.55,0,s.marbleW).rotation.z=-1.1,l.cone(.2,.6,0,2.6,0,s.marbleW,8)},colliders:[{w:1.2,h:.8,d:1.2,x:0,y0:0,z:0},{w:.6,h:3,d:.6,x:0,y0:.8,z:0}]},column:{w:1,d:1,h:ns,build(l){l.box(1.1,.4,1.1,0,0,0,s.marbleW,1.5),l.cyl(.4,.42,ns-.8,0,.4,0,s.marbleW,20),l.box(1.1,.4,1.1,0,ns-.4,0,s.marbleW,1.5)}},bench:{w:2,d:.8,h:.55,build(l){l.box(2,.12,.8,0,.4,0,s.velvet),l.box(1.9,.4,.1,0,0,.3,s.wood),l.box(1.9,.4,.1,0,0,-.3,s.wood)},colliders:[{w:2,h:.55,d:.8,x:0,y0:0,z:0}]},case:{w:1.6,d:1,h:1.6,build(l,c){l.box(1.6,.9,1,0,0,0,s.wood),l.box(1.5,.7,.9,0,.9,0,s.glass),l.cyl(.14,.18,.3,-.3,.9,0,s.gold),l.sph(.2,.3,1.1,0,s.turq),l.box(.4,.04,.3,.3,.9,0,s.velvet)},colliders:[{w:1.6,h:1.6,d:1,x:0,y0:0,z:0}]},sarcophagus:{w:2.2,d:1,h:1.6,build(l){l.box(2.2,.5,1,0,0,0,s.stoneM,1.5),l.box(2,.7,.8,0,.5,0,s.gold),l.sph(.26,-.8,1.35,0,s.gold),l.box(.9,.05,.5,.2,1.2,0,s.turq),l.box(.4,.05,.4,.2,1.25,0,s.black)},colliders:[{w:2.2,h:1.2,d:1,x:0,y0:0,z:0}]},panel:{w:3,d:.3,h:2.8,build(l,c){l.box(3,2.8,.22,0,0,0,s.wood),l.plane(1.1,1.5,-.7,1.5,.12,tt(c,s.portrait)),l.plane(1.1,1.5,.7,1.5,.12,tt(c,s.portrait)),l.plane(1.5,1.1,-.5,1.5,-.12,tt(c,s.wide),Math.PI),l.plane(1.1,1.5,.8,1.5,-.12,tt(c,s.portrait),Math.PI)}},easel:{w:1.3,d:1.2,h:2.3,build(l,c){l.box(.07,2,.07,-.5,0,.2,s.wood).rotation.z=.1,l.box(.07,2,.07,.5,0,.2,s.wood).rotation.z=-.1,l.box(.07,1.8,.07,0,0,-.35,s.wood),l.box(1,.07,.15,0,.8,.3,s.wood),l.plane(1,1.4,0,1.55,.3,tt(c,s.portrait))},colliders:[{w:1.1,h:2.3,d:.8,x:0,y0:0,z:0}]},rope:{w:3,d:.4,h:1,build(l){l.cyl(.05,.05,1,-1.4,0,0,s.gold),l.cyl(.05,.05,1,1.4,0,0,s.gold),l.box(2.8,.05,.05,0,.85,0,s.velvet)},colliders:[{w:3,h:.9,d:.2,x:0,y0:0,z:0}]},urn:{w:1,d:1,h:1.8,build(l){l.box(.8,.9,.8,0,0,0,s.stoneM,1.5);let c=l.sph(.42,0,1.3,0,s.turq);c.scale.y=1.2,l.cyl(.14,.2,.2,0,1.7,0,s.turq)},colliders:[{w:.9,h:1.8,d:.9,x:0,y0:0,z:0}]},dino:{w:2.6,d:1.4,h:2.2,build(l,c){let h=K(15261896);l.box(2.6,.1,1.2,0,0,0,s.dark??K(2763312)),l.box(2.4,.12,.12,0,1,0,h);for(let u=0;u<6;u++){let d=new lt(new Ri(.55-Math.abs(u-2.5)*.04,.04,8,18,Math.PI),h);d.position.set(-.9+u*.36,1,0),d.rotation.y=Math.PI/2,l.add(d)}l.sph(.3,1.45,1.35,0,h).scale.set(1.6,.8,.8);for(let u of[-.5,.5])l.cyl(.05,.05,1,u,.1,0,h,8)},colliders:[{w:2.6,h:1.7,d:1,x:0,y0:0,z:0}]},bust:{w:.8,d:.8,h:2,build(l){let c=K(14209732);l.box(.7,1.3,.7,0,0,0,c,1.5),l.box(.8,.1,.8,0,1.3,0,c,1.5),l.box(.5,.35,.3,0,1.4,0,c),l.sph(.2,0,1.85,0,c),l.box(.08,.1,.1,0,1.8,.2,c)}}},recipes:[{floor:"marble",wall:[["pedestal",3],["urn",2],["bench",1],["bust",1]],mid:[["statue",2],["column",2],["case",1],["rope",1],["dino",1]]},{floor:"parquet",wall:[["bench",2],["pedestal",2],["bust",2]],mid:[["panel",2],["easel",2],["bench",1],["rope",1]]},{floor:"stone",wall:[["sarcophagus",2],["pedestal",2],["urn",2]],mid:[["case",2],["sarcophagus",1],["column",2],["statue",1],["dino",1]]},{floor:"carpet",wall:[["bench",3],["urn",2],["bust",1]],mid:[["panel",2],["statue",1],["case",1],["easel",1],["column",1],["dino",1]]}],decor:(l,c,h)=>{h(tt(l,s.portrait),1.2,1.6,2.2),h(tt(l,s.wide),1.6,1.2,2.3),h(tt(l,s.portrait),1.2,1.6,2.2),h(tt(l,s.wide),1.6,1.2,2.3)},light:{sky:16774368,ground:10521194,hemi:1.2,dir:16771264,dirI:.55,bg:2761760,fog:2761760,fogFar:75}}}function ny(n){let e={floors:{grass:Ie(Ae(ge.grass(n,3107370))),mud:Ie(Ae(ge.plaster(n,5914664))),moss:Ie(Ae(ge.bricks(n,6978138,2767394,.7,5))),wood:Ie(Ae(ge.planks(n,5913116,48)))},wall:Ie(Ae(Ze.canopy(n))),trim:K(4861976),ceil:Ie(Ae(Ze.canopy(n))),trunk:Ie(Ae(ge.planks(n,6964262,128))),bark:K(5913120),leaf:[K(3115576),K(4173384),K(2058800)],palm:K(2791994),stone:Ie(Ae(ge.bricks(n,9080952,3817520,.8,5))),gold:K(15254074),red:K(14166074),orange:K(16747034),bamboo:Ie(Ae(Ze.bamboo(n))),vines:new Wt({map:Ae(ge.leaves(n)),transparent:!0,alphaTest:.5,side:hn}),mural:[0,1].map(()=>Ie(Ae(Ze.jungleMural(n)))),mush:Ie(Ae(ge.mushroom(n))),cream:K(15721160),rope:K(12098138),dark:K(2763298),water:K(3836576)};return{M:e,P:{tree:{w:2.6,d:2.6,h:ns,build(r,o){r.cyl(.7,.9,ns,0,0,0,e.trunk,14);for(let a=0;a<5;a++){let l=a/5*6.28,c=r.cone(.35,1.2,Math.cos(l)*.95,.4,Math.sin(l)*.95,e.bark,6);c.rotation.z=Math.cos(l)*.5,c.rotation.x=-Math.sin(l)*.5}},colliders:[{w:1.8,h:ns,d:1.8,x:0,y0:0,z:0}]},palm:{w:2.6,d:2.6,h:4,build(r,o){let a=r.cyl(.14,.22,3.3,0,0,0,e.bark,8);a.rotation.z=.08,a.position.x=.13;for(let l=0;l<7;l++){let c=l/7*6.28,h=r.cone(.28,1.8,.2+Math.cos(c)*.8,3.3,Math.sin(c)*.8,e.palm,4);h.rotation.z=-Math.cos(c)*1.25,h.rotation.x=Math.sin(c)*1.25}r.sph(.13,.15,3.25,.1,e.bark),r.sph(.13,.28,3.2,-.1,e.bark)},colliders:[{w:.5,h:3.4,d:.5,x:.1,y0:0,z:0}]},fern:{w:1.5,d:1.5,h:1.2,build(r,o){for(let a=0;a<9;a++){let l=r.cone(.35,Sn(o,.9,1.5),Sn(o,-.5,.5),0,Sn(o,-.5,.5),tt(o,e.leaf),7);l.rotation.z=Sn(o,-.35,.35),l.rotation.x=Sn(o,-.35,.35)}},colliders:[{w:1,h:.9,d:1,x:0,y0:0,z:0}]},flower:{w:1.6,d:1.6,h:2.2,build(r,o){r.cyl(.07,.1,1.5,0,0,0,e.leaf[2]);let a=tt(o,[e.red,e.orange,K(16739024)]);for(let l=0;l<6;l++){let c=l/6*6.28,h=r.cone(.35,1,Math.cos(c)*.35,1.5,Math.sin(c)*.35,a,5);h.rotation.z=-Math.cos(c)*.5,h.rotation.x=Math.sin(c)*.5}r.sph(.22,0,1.75,0,e.gold),r.box(.7,.05,.3,.4,.5,0,e.leaf[0])},colliders:[{w:.3,h:2.2,d:.3,x:0,y0:0,z:0}]},rock:{w:2,d:1.7,h:1.3,build(r){r.sph(.9,0,.55,0,e.stone).scale.set(1.1,.78,.95),r.sph(.5,.65,.35,.3,e.stone).scale.set(1,.8,1);for(let l=0;l<3;l++)r.sph(.25,-.4+l*.4,.85,0,e.leaf[l%3]).scale.y=.4},colliders:[{w:1.8,h:1,d:1.5,x:0,y0:0,z:0}]},totem:{w:1.1,d:1.1,h:3.2,build(r){for(let o=0;o<3;o++)r.box(.9-o*.1,.95,.9-o*.1,0,o*.95,0,e.stone,1.5),r.box(.5,.15,.06,0,o*.95+.55,.43-o*.05,e.dark),r.box(.14,.14,.06,-.18,o*.95+.3,.43-o*.05,e.gold),r.box(.14,.14,.06,.18,o*.95+.3,.43-o*.05,e.gold);r.cone(.3,.4,0,2.85,0,e.gold,4)},colliders:[{w:1,h:3.2,d:1,x:0,y0:0,z:0}]},bamboo:{w:1.8,d:1.8,h:4.2,build(r,o){for(let a=0;a<7;a++)r.cyl(.07,.08,3.4+o()*.8,Sn(o,-.6,.6),0,Sn(o,-.6,.6),e.bamboo,8)},colliders:[{w:1.3,h:4,d:1.3,x:0,y0:0,z:0}]},log:{w:3,d:1,h:1,build(r){let o=r.cyl(.45,.45,3,0,0,0,e.trunk,12);o.rotation.z=Math.PI/2,o.position.y=.45,r.cyl(.46,.46,.02,1.5,.45,0,e.cream,12).rotation.z=Math.PI/2},colliders:[{w:3,h:.9,d:.9,x:0,y0:0,z:0}]},shroom:{w:1.5,d:1.5,h:2.1,build(r){r.cyl(.25,.3,1.2,0,0,0,e.cream);let o=r.sph(.95,0,1.2,0,e.mush);o.scale.y=.55},colliders:[{w:.5,h:1.2,d:.5,x:0,y0:0,z:0},{w:1.5,h:.5,d:1.5,x:0,y0:1.2,z:0}]},hut:{w:3,d:2.4,h:3.2,build(r){r.box(.2,1.8,.2,-1.3,0,-1,e.bark),r.box(.2,1.8,.2,1.3,0,-1,e.bark),r.box(.2,1.8,.2,-1.3,0,1,e.bark),r.box(.2,1.8,.2,1.3,0,1,e.bark),r.box(3,.14,2.4,0,1.8,0,e.wood2||e.bark),r.cone(2.1,1.3,0,1.95,0,K(13148240),4).rotation.y=Math.PI/4},colliders:[{w:.3,h:1.9,d:.3,x:-1.3,y0:0,z:-1},{w:.3,h:1.9,d:.3,x:1.3,y0:0,z:-1},{w:.3,h:1.9,d:.3,x:-1.3,y0:0,z:1},{w:.3,h:1.9,d:.3,x:1.3,y0:0,z:1},{w:3,h:1.3,d:2.4,x:0,y0:1.9,z:0}]},pond:{w:3,d:2.6,h:.3,build(r){r.box(3,.1,2.6,0,0,0,e.water);for(let o=0;o<4;o++)r.cyl(.35,.35,.03,-.9+o*.6,.1,o%2?.4:-.3,e.leaf[0])}},hammock:{w:2.6,d:1,h:1.6,build(r,o){let a=K(6965802);r.cyl(.1,.12,1.6,-1.2,0,0,a,8),r.cyl(.1,.12,1.6,1.2,0,0,a,8),r.box(2.3,.08,.6,0,.75,0,K(14176314)),r.box(.5,.12,.35,-.8,.83,0,K(15917232))},colliders:[{w:.25,h:1.6,d:.25,x:-1.2,y0:0,z:0},{w:.25,h:1.6,d:.25,x:1.2,y0:0,z:0},{w:2.3,h:.15,d:.6,x:0,y0:.7,z:0}]},waterfall:{w:2.6,d:1.6,h:3.4,build(r,o){let a=K(6974050),l=new Wt({color:8048895,transparent:!0,opacity:.7});for(let[c,h,u,d]of[[-.6,.6,0,.8],[.7,.5,.1,.7],[0,1.6,-.3,.9],[-.4,2.4,-.4,.6]])r.sph(d,c,h,u,a).scale.y=.9;r.box(.8,2.6,.12,0,.5,.35,l),r.cyl(.9,.9,.08,0,.02,.7,l,20)},colliders:[{w:2.2,h:1.4,d:1.2,x:0,y0:0,z:0},{w:1.4,h:2,d:1,x:0,y0:1.4,z:-.3}]}},recipes:[{floor:"grass",wall:[["tree",3],["fern",3]],mid:[["palm",2],["flower",2],["rock",2],["fern",3],["log",1],["hammock",1]]},{floor:"mud",wall:[["bamboo",3],["rock",2]],mid:[["hut",1],["totem",1],["log",2],["flower",2],["shroom",2],["waterfall",1]]},{floor:"moss",wall:[["tree",2],["totem",2]],mid:[["rock",3],["shroom",2],["pond",1],["palm",1],["fern",2],["waterfall",1]]},{floor:"wood",wall:[["bamboo",2],["fern",3]],mid:[["hut",1],["palm",2],["totem",1],["flower",2],["pond",1],["hammock",1]]}],decor:(r,o,a)=>{for(let l=0;l<4;l++)a(e.vines,1.6,3.2,2.2+r()*.8,!0);a(tt(r,e.mural),1.5,1.1,2)},light:{sky:13696976,ground:2771490,hemi:1.1,dir:16773296,dirI:.6,bg:993816,fog:1060634,fogFar:55},open:!0,edge:["tree","palm","bamboo","tree","fern"],hill:2054698,sky:[2779738,11065512],ground:Ie(Ae(Ze.terrain(n,{base:3107370,blobs:[2379552,5914664,4164150],leaves:[2058800,4173384,2787896]})))}}function iy(n){let e={floors:{road:Ie(Ae(Ze.road(n))),plate:Ie(Ae(Ze.plate(n))),concrete:Ie(Ae(ge.checker(n,9079440,7829376,4))),tile:Ie(Ae(ge.bricks(n,8026752,3158074,0,6)))},wall:Ie(Ae(Ze.facade(n))),trim:K(2763312),ceil:Ie(Ae(Ze.sunset())),red:K(13115434),blue:K(2771624),white:K(15658734),black:K(1315866),dark:K(2763312),steel:K(9080984),rubber:K(1710618),yellow:K(15777840),orange:K(15229978),fire:Bt(16742938),fireY:Bt(16765514),fireR:Bt(16726554),bullet:Bt(16771216),flash:Bt(16773280),sparks:Bt(16762954),glass:Tl(10148080),water:Tl(5943551),siren:Bt(16722474),sirenB:Bt(3828479),skin:K(15251600),suit:K(1710628),shirt:K(16053492),vest:K(5913130),tie:K(12065836),asphalt:K(2763312),barrelR:K(12073498),crate:K(10119738),poster:[0,1,2].map(()=>Ie(Ae(Ze.actionPoster(n)))),graffiti:wl(Ae(Ze.graffiti(n)))},t=(a,l,c,h,u)=>{a.box(.28*u,.07,.07,l,c,h,e.dark),a.box(.07,.14,.07,l-.08*u,c-.1,h,e.dark)},i=(a,l,c,h,u,d,f)=>{a.cyl(.07,.07,.85,l-.1,c,h,d).rotation.z=-u*.6,a.cyl(.07,.07,.85,l+.14,c+.02,h,d).rotation.z=u*.4,a.box(.34,.6,.2,l,c+.82,h,d).rotation.z=-u*.4,a.sph(.14,l-u*.18,c+1.58,h,e.skin),a.cyl(.05,.05,.75,l+f*.35,c+1.18,h,e.skin).rotation.z=Math.PI/2,t(a,l+f*.82,c+1.2,h,f),a.cyl(.05,.05,.55,l-f*.2,c+1,h-.2,e.skin).rotation.z=u*.8};return{M:e,P:{flipCar:{w:4.6,d:2.6,h:3.6,build(a){let l=a.sub(0,2,0,.35,.15,1.05);l.box(4.2,.7,1.9,0,0,0,e.red),l.box(2.2,.7,1.7,-.2,.7,0,e.red),l.box(2,.55,1.62,-.2,.74,0,e.glass),l.box(.5,.18,1.7,1.9,.3,0,e.white);for(let c of[-1.3,1.3])for(let h of[-1,1])l.cyl(.4,.4,.3,c,-.3,h,e.rubber,14).rotation.x=Math.PI/2;l.box(.2,.2,.5,2.1,.25,.6,e.fireY),l.box(.2,.2,.5,2.1,.25,-.6,e.fireY);for(let c=0;c<6;c++)a.box(.12,.12,.12,-1.6+c*.7,.4+c%3*.6,c%2?.9:-.9,e.glass);a.sph(.2,1.6,.35,.6,e.sparks),a.sph(.12,1.9,.7,-.4,e.sparks)},colliders:[{w:4.4,h:2.1,d:2.6,x:0,y0:1.5,z:0}]},shootout:{w:5,d:1.4,h:2.2,build(a){i(a,-2.1,0,0,.35,e.suit,1),i(a,2.1,0,0,-.35,e.vest,-1),a.cone(.1,.35,-1.3,1.17,0,e.flash,6).rotation.z=-Math.PI/2,a.cone(.1,.35,1.3,1.17,0,e.flash,6).rotation.z=Math.PI/2;for(let[l,c]of[[-.6,1.22],[.6,1.17],[0,1.2]])a.cyl(.03,.03,.3,l,c-0,0,e.bullet).rotation.z=Math.PI/2;a.box(.04,.04,.04,-1.5,1,.1,e.yellow),a.box(.04,.04,.04,1.6,.8,-.2,e.yellow)},colliders:[{w:.5,h:2,d:.5,x:-2.1,y0:0,z:0},{w:.5,h:2,d:.5,x:2.1,y0:0,z:0}]},fireball:{w:3,d:3,h:3.6,build(a,l){a.sph(.9,0,1,0,e.fire),a.sph(.65,.3,1.6,.1,e.fireY),a.sph(.55,-.55,.8,.2,e.fireR),a.sph(.5,.5,.55,-.4,e.fire),a.sph(.4,-.2,2.1,-.1,e.fireR),a.sph(.3,.4,2.4,.2,e.fireY);for(let c=0;c<12;c++){let h=l()*6.28,u=1+l()*.6;a.box(.15+l()*.2,.1+l()*.15,.15,Math.cos(h)*u,.3+l()*2.4,Math.sin(h)*u,tt(l,[e.dark,e.steel,e.crate])).rotation.set(l()*3,l()*3,l()*3)}},colliders:[{w:2,h:2.6,d:2,x:0,y0:0,z:0}]},moto:{w:3,d:1.2,h:3,build(a){let l=a.sub(0,1.7,0,0,.3,-.45);l.cyl(.4,.4,.14,-.95,0,0,e.rubber,14).rotation.x=Math.PI/2,l.cyl(.4,.4,.14,.95,0,0,e.rubber,14).rotation.x=Math.PI/2,l.box(1.8,.25,.3,0,.25,0,e.blue),l.box(.6,.35,.34,-.1,.5,0,e.red),l.box(.5,.1,.4,-.5,.75,0,e.black),l.box(.08,.6,.08,.75,.3,0,e.steel).rotation.z=-.3,l.box(.08,.08,.7,.85,.85,0,e.steel),l.box(.3,.6,.22,-.55,.95,0,e.suit),l.sph(.17,-.45,1.45,0,e.red),a.cone(.14,.5,-1,1.4,.1,e.fire,6).rotation.z=Math.PI/2},colliders:[{w:2.4,h:1.8,d:.8,x:0,y0:1.2,z:0}]},hydrant:{w:1.6,d:1.6,h:3.2,build(a){a.cyl(.25,.3,.9,0,0,0,e.red),a.sph(.27,0,.95,0,e.red),a.cyl(.35,.35,.08,0,.5,0,e.red),a.cyl(.1,.1,.8,0,.55,.3,e.red).rotation.x=Math.PI/2,a.cone(.18,1.6,.1,1.15,.3,e.water,8),a.sph(.14,.2,2.8,.4,e.water),a.sph(.1,-.1,2.4,.5,e.water),a.sph(.12,.45,2,.2,e.water),a.sph(.08,.6,1.4,.7,e.water)},colliders:[{w:.7,h:1.2,d:.7,x:0,y0:0,z:0}]},barrels:{w:1.8,d:1.2,h:1.9,build(a,l){a.cyl(.4,.4,1,-.45,0,0,e.barrelR,14),a.cyl(.4,.4,1,.45,0,0,e.barrelR,14),a.cyl(.4,.4,1,0,1,0,e.barrelR,14),a.cyl(.41,.41,.06,-.45,.5,0,e.dark,14),a.cyl(.41,.41,.06,.45,.5,0,e.dark,14)},colliders:[{w:1.8,h:1,d:.9,x:0,y0:0,z:0},{w:.9,h:1.9,d:.9,x:0,y0:0,z:0}]},crates:{w:2,d:1.4,h:1.7,build(a){a.box(1,1,1,-.5,0,0,e.crate,1),a.box(1,1,1,.55,0,.1,e.crate,1),a.box(.9,.9,.9,0,1,.05,e.crate,1).rotation.y=.3,a.box(.5,.5,.5,.7,1,.4,e.crate,1).rotation.y=-.4}},dumpster:{w:2.6,d:1.3,h:1.5,build(a){a.box(2.6,1.2,1.3,0,.2,0,K(2779706)),a.box(2.7,.12,1.4,0,1.4,0,e.dark);for(let l of[-1,1])a.cyl(.14,.14,.1,l,0,.5,e.rubber,10).rotation.x=Math.PI/2},colliders:[{w:2.6,h:1.5,d:1.3,x:0,y0:0,z:0}]},policeCar:{w:4.4,d:1.9,h:1.7,build(a){a.box(4.2,.7,1.8,0,.3,0,e.white),a.box(2,.55,1.6,-.2,1,0,e.white),a.box(2,.45,1.64,-.2,1.05,0,e.glass),a.box(2.3,.28,1.84,0,.5,0,e.blue),a.box(.5,.15,.5,-.2,1.55,.35,e.siren),a.box(.5,.15,.5,-.2,1.55,-.35,e.sirenB);for(let l of[-1.3,1.3])for(let c of[-.9,.9])a.cyl(.35,.35,.25,l,0,c,e.rubber,14).rotation.x=Math.PI/2},colliders:[{w:4.2,h:1,d:1.8,x:0,y0:0,z:0},{w:2,h:1.7,d:1.6,x:-.2,y0:0,z:0}]},glassBurst:{w:2.4,d:2.4,h:3,build(a,l){for(let c=0;c<24;c++){let h=l()*6.28,u=l()*1.1;a.box(.1+l()*.25,.02,.1+l()*.2,Math.cos(h)*u,.3+l()*2.4,Math.sin(h)*u,e.glass).rotation.set(l()*3,l()*3,l()*3)}},colliders:lf},lamp:{w:.6,d:.6,h:3.4,build(a){a.cyl(.07,.1,3.2,0,0,0,e.dark),a.box(.6,.12,.2,.2,3.2,0,e.dark),a.box(.3,.08,.2,.42,3.12,0,e.fireY)},colliders:[{w:.25,h:3.4,d:.25,x:0,y0:0,z:0}]},phonebooth:{w:1,d:1,h:2.5,build(a){a.box(1,.1,1,0,0,0,e.red),a.box(1,.2,1,0,2.3,0,e.red);for(let l of[-.45,.45])for(let c of[-.45,.45])a.box(.1,2.2,.1,l,.1,c,e.red);a.box(.8,1.9,.04,0,.3,-.46,e.glass),a.box(.04,1.9,.8,-.46,.3,0,e.glass),a.box(.04,1.9,.8,.46,.3,0,e.glass),a.box(.3,.4,.15,0,1.2,-.38,e.dark)}},busstop:{w:3.2,d:.9,h:2.6,build(a){a.box(3,.1,.9,0,2.4,0,e.dark),a.box(.1,2.4,.1,-1.4,0,-.35,e.steel),a.box(.1,2.4,.1,1.4,0,-.35,e.steel),a.box(2.8,1.5,.04,0,.7,-.4,e.glass),a.box(2,.1,.5,0,.5,-.1,e.dark),a.box(.7,1,.04,1,.9,-.36,tt(n,e.poster))},colliders:[{w:3,h:.6,d:.5,x:0,y0:0,z:-.1},{w:3,h:.2,d:.9,x:0,y0:2.4,z:0},{w:.15,h:2.4,d:.15,x:-1.4,y0:0,z:-.35},{w:.15,h:2.4,d:.15,x:1.4,y0:0,z:-.35}]},newsstand:{w:2,d:1.4,h:2.2,build(a,l){a.box(2,1,1,0,0,.2,e.blue),a.box(2.1,.08,1.1,0,1,.2,e.dark);for(let c=0;c<4;c++)a.box(.35,.45,.04,-.7+c*.47,1.1,.5,tt(l,e.poster));a.box(.08,1.2,.08,-.95,1.1,-.25,e.steel),a.box(.08,1.2,.08,.95,1.1,-.25,e.steel),a.box(2.2,.1,1.2,0,2.2,.15,e.yellow)},colliders:[{w:2,h:1,d:1,x:0,y0:0,z:.2},{w:2.2,h:.1,d:1.2,x:0,y0:2.2,z:.15}]},cones:{w:1.6,d:1.6,h:1,build(a,l){for(let c=0;c<3;c++){let h=-.45+c*.5,u=c%2*.4-.2;a.cone(.2,.7,h,0,u,e.orange,12),a.cyl(.14,.14,.12,h,.3,u,e.white,12),a.box(.4,.05,.4,h,0,u,e.dark)}},colliders:[{w:1.4,h:.7,d:.9,x:0,y0:0,z:0}]}},recipes:[{floor:"road",wall:[["policeCar",1],["lamp",2],["dumpster",1]],mid:[["flipCar",1],["hydrant",1],["glassBurst",1],["cones",2]]},{floor:"concrete",wall:[["newsstand",1],["barrels",2],["dumpster",1]],mid:[["shootout",1],["phonebooth",2],["glassBurst",1],["cones",1]]},{floor:"plate",wall:[["busstop",1],["barrels",2],["lamp",1]],mid:[["fireball",1],["moto",1],["phonebooth",1],["barrels",1]]},{floor:"tile",wall:[["dumpster",2],["policeCar",1],["lamp",2],["newsstand",1]],mid:[["shootout",1],["hydrant",1],["moto",1],["fireball",1],["cones",1]]}],decor:(a,l,c)=>{c(tt(a,e.poster),1.2,1.5,2.2),c(e.graffiti,2.4,1.8,2),c(tt(a,e.poster),1.2,1.5,2.2)},light:{sky:16766624,ground:4206634,hemi:1.15,dir:16756848,dirI:.8,bg:3809328,fog:4860472,fogFar:60}}}function sy(n){let e={floors:{sand:Ie(Ae(Ze.raked(n))),moss:Ie(Ae(ge.grass(n,5933642))),stone:Ie(Ae(Ze.cobble(n,10132128))),wood:Ie(Ae(ge.planks(n,11039802,56)))},wall:Ie(Ae(Ze.shoji(n))),trim:K(6963750),ceil:Ie(Ae(Ze.skyday())),red:K(13115434),dkred:K(9050658),wood:K(9067051),dkWood:K(5913116),stone:Ie(Ae(ge.bricks(n,11053216,5921364,.4,5))),grey:K(10132120),black:K(2763312),pink:[K(16757713),K(16751296),K(16765152)],maple:[K(14170154),K(15229978),K(12593706)],green:[K(3111480),K(4168262)],pine:K(2054704),water:K(3836592),koi:[K(16742938),K(16777215),K(16726570)],bamboo:Ie(Ae(Ze.bamboo(n))),paper:Bt(16771232),gold:K(14725184),scroll:[0,1].map(()=>Ie(Ae(Ze.kakemono(n)))),trunk:K(4861984),roof:K(3816004)};return{M:e,P:{sakura:{w:3.2,d:3.2,h:4.2,build(r,o){r.cyl(.18,.3,2.4,0,0,0,e.trunk,8),r.cyl(.08,.12,1.2,.4,1.8,0,e.trunk,6).rotation.z=-.8,r.cyl(.08,.12,1.2,-.4,1.9,0,e.trunk,6).rotation.z=.8;for(let a=0;a<9;a++){let l=a/9*6.28,c=a===0?0:.95;r.sph(.65+o()*.25,Math.cos(l)*c,2.9+a%3*.3,Math.sin(l)*c,tt(o,e.pink))}},colliders:[{w:.6,h:2.6,d:.6,x:0,y0:0,z:0},{w:2.4,h:1.4,d:2.4,x:0,y0:2.6,z:0}]},maple:{w:2.6,d:2.6,h:3.6,build(r,o){r.cyl(.14,.22,1.9,0,0,0,e.trunk,8);for(let a=0;a<6;a++){let l=a/6*6.28;r.sph(.6,Math.cos(l)*.7,2.4+a%2*.35,Math.sin(l)*.7,tt(o,e.maple))}r.sph(.7,0,2.9,0,e.maple[1])},colliders:[{w:.5,h:2,d:.5,x:0,y0:0,z:0},{w:1.9,h:1.6,d:1.9,x:0,y0:2,z:0}]},lantern:{w:.9,d:.9,h:2,build(r){r.box(.7,.2,.7,0,0,0,e.stone,1.5),r.cyl(.14,.14,.8,0,.2,0,e.stone,8),r.box(.6,.12,.6,0,1,0,e.stone,1.5),r.box(.4,.4,.4,0,1.12,0,e.paper),r.box(.2,.4,.02,0,1.12,.21,e.dkWood),r.cone(.5,.35,0,1.52,0,e.stone,4).rotation.y=Math.PI/4,r.sph(.1,0,1.92,0,e.stone)},colliders:[{w:.7,h:2,d:.7,x:0,y0:0,z:0}]},torii:{w:4.2,d:.9,h:4,build(r){r.cyl(.24,.28,3.4,-1.55,0,0,e.red,12),r.cyl(.24,.28,3.4,1.55,0,0,e.red,12),r.box(4.2,.32,.4,0,3.4,0,e.black),r.box(3.7,.2,.3,0,2.8,0,e.red),r.box(4.6,.12,.5,0,3.72,0,e.black),r.box(.5,.5,.3,0,2.95,0,e.dkred)},colliders:[{w:.6,h:3.4,d:.6,x:-1.55,y0:0,z:0},{w:.6,h:3.4,d:.6,x:1.55,y0:0,z:0},{w:4.4,h:.7,d:.5,x:0,y0:3.4,z:0}]},pond:{w:3.4,d:2.6,h:.5,build(r,o){r.box(3,.1,2.2,0,0,0,e.water);for(let[a,l,c,h]of[[0,-1.2,3.4,.3],[0,1.2,3.4,.3],[-1.6,0,.3,2.2],[1.6,0,.3,2.2]])r.box(c,.4,h,a,0,l,e.stone,1.5);for(let a=0;a<3;a++)r.sph(.14,-.8+a*.7,.12,a%2?.4:-.3,e.koi[a]).scale.set(1.6,.4,.7);r.cyl(.35,.35,.03,.7,.11,.5,e.green[1],14)},colliders:[{w:3.4,h:.4,d:.3,x:0,y0:0,z:-1.2},{w:3.4,h:.4,d:.3,x:0,y0:0,z:1.2},{w:.3,h:.4,d:2.2,x:-1.6,y0:0,z:0},{w:.3,h:.4,d:2.2,x:1.6,y0:0,z:0}]},bridge:{w:3.6,d:1.4,h:1.2,build(r){r.box(3.6,.18,1.2,0,.5,0,e.red),r.box(1.6,.18,1.2,0,.68,0,e.red);for(let o of[-.55,.55]){r.box(3.6,.07,.07,0,1.15,o,e.red);for(let a of[-1.7,-.6,.6,1.7])r.box(.08,.65,.08,a,.5,o,e.red)}r.box(.3,.5,.3,-1.65,0,0,e.stone,1.5),r.box(.3,.5,.3,1.65,0,0,e.stone,1.5)},colliders:[{w:3.6,h:.68,d:1.2,x:0,y0:0,z:0}]},rock:{w:2,d:1.7,h:1.4,build(r){r.sph(.9,0,.55,0,e.stone).scale.set(1.1,.8,.95),r.sph(.5,.65,.35,.3,e.stone).scale.set(1,.8,1),r.sph(.3,-.3,.95,0,e.green[0]).scale.y=.4},colliders:[{w:1.8,h:1.1,d:1.5,x:0,y0:0,z:0}]},bamboo:{w:1.8,d:1.8,h:4.2,build(r,o){for(let a=0;a<7;a++)r.cyl(.07,.08,3.4+o()*.8,Sn(o,-.6,.6),0,Sn(o,-.6,.6),e.bamboo,8)},colliders:[{w:1.3,h:4,d:1.3,x:0,y0:0,z:0}]},pine:{w:2.2,d:2.2,h:2.4,build(r,o){r.cyl(.12,.18,1.2,0,0,0,e.trunk,8);for(let a=0;a<3;a++){let l=r.sph(.65-a*.12,a*.15-.1,1.3+a*.4,0,e.pine);l.scale.y=.55}},colliders:[{w:1.3,h:2,d:1.3,x:0,y0:0,z:0}]},gazebo:{w:3.6,d:3.6,h:3.6,build(r){for(let o of[-1.5,1.5])for(let a of[-1.5,1.5])r.box(.22,2.6,.22,o,0,a,e.dkWood);r.box(3.6,.14,3.6,0,2.6,0,e.dkWood),r.cone(3,1,0,2.74,0,e.roof,4).rotation.y=Math.PI/4,r.box(3.2,.1,3.2,0,0,0,e.wood)},colliders:[{w:.3,h:2.7,d:.3,x:-1.5,y0:0,z:-1.5},{w:.3,h:2.7,d:.3,x:1.5,y0:0,z:-1.5},{w:.3,h:2.7,d:.3,x:-1.5,y0:0,z:1.5},{w:.3,h:2.7,d:.3,x:1.5,y0:0,z:1.5},{w:3.6,h:1,d:3.6,x:0,y0:2.6,z:0}]},bench:{w:2,d:.7,h:.8,build(r){r.box(2,.08,.6,0,.45,0,e.wood);for(let o of[-.85,.85])r.box(.1,.45,.5,o,0,0,e.dkWood)},colliders:[{w:2,h:.55,d:.6,x:0,y0:0,z:0}]},bonsai:{w:1.2,d:1.2,h:1.7,build(r){r.box(.9,.7,.9,0,0,0,e.dkWood),r.cyl(.25,.3,.2,0,.7,0,e.black),r.cyl(.05,.07,.45,0,.9,0,e.trunk,6);let o=r.sph(.32,.05,1.4,0,e.green[0]);o.scale.y=.6,r.sph(.2,-.25,1.25,0,e.green[1])},colliders:[{w:.9,h:1.7,d:.9,x:0,y0:0,z:0}]},gravel:{w:3.4,d:3.4,h:.12,flat:!0,build(r){r.box(3.4,.1,3.4,0,0,0,e.stone,1.5)}},drum:{w:1.4,d:1,h:1.6,build(r){let o=K(12067612),a=K(4860440),l=K(15259824);r.box(.12,1.2,.8,-.6,0,0,a),r.box(.12,1.2,.8,.6,0,0,a),r.box(1.4,.1,.8,0,1.2,0,a);let c=r.cyl(.5,.5,.8,0,.6,0,o,22);c.rotation.z=Math.PI/2,c.position.set(0,.7,0);let h=r.cyl(.52,.52,.02,.4,.7,0,l,22);h.rotation.z=Math.PI/2,h.position.set(.41,.7,0)},colliders:[{w:1.4,h:1.3,d:.8,x:0,y0:0,z:0}]},shrine:{w:1.4,d:1.4,h:1.8,build(r){let o=K(10132114),a=K(12067612);r.box(1.2,.25,1.2,0,0,0,o,1.5),r.box(.7,.7,.7,0,.25,0,o,1.5),r.box(1,.12,1,0,.95,0,a),r.cone(.8,.5,0,1.07,0,a,4).rotation.y=Math.PI/4,r.box(.3,.3,.05,0,.45,.36,Bt(16765024))},colliders:[{w:1.2,h:.25,d:1.2,x:0,y0:0,z:0},{w:.7,h:1.7,d:.7,x:0,y0:.25,z:0}]}},recipes:[{floor:"sand",wall:[["bamboo",3],["lantern",2]],mid:[["rock",3],["pine",2],["bonsai",1],["lantern",1],["drum",1]]},{floor:"moss",wall:[["maple",2],["lantern",2],["bamboo",1]],mid:[["sakura",2],["pond",1],["bridge",1],["rock",2],["shrine",1]]},{floor:"stone",wall:[["bench",2],["bamboo",2],["pine",1]],mid:[["torii",1],["gazebo",1],["sakura",1],["lantern",2],["drum",1]]},{floor:"wood",wall:[["bonsai",2],["bench",2],["lantern",2]],mid:[["maple",2],["gazebo",1],["pond",1],["rock",2],["shrine",1]]}],decor:(r,o,a)=>{for(let l=0;l<3;l++)a(tt(r,e.scroll),.9,1.8,2.2)},light:{sky:15267071,ground:11061392,hemi:1.3,dir:16774880,dirI:.55,bg:12575988,fog:13626102,fogFar:80},open:!0,edge:["sakura","maple","pine","bamboo","sakura"],hill:8036464,sky:[8044782,15398655],ground:Ie(Ae(Ze.terrain(n,{base:6986328,blobs:[5933642,15129796,8039014],stones:!0})))}}var uf={gothic:j_,xmas:Q_,easter:ey,museum:ty,jungle:ny,freeze:iy,zen:sy};var ct=12,xn=4.6,zt=.4,El=2.9,lr=["library","arcade","candy","temple",...cf],ry={library:"Biblioteca Incantata",arcade:"Sala Giochi Neon",candy:"Fabbrica di Caramelle",temple:"Tempio Perduto",...hf},nt=(n,e={})=>new Wt({map:n,...e}),et=(n,e={})=>new Wt({color:n,...e}),oo=n=>new Ft({color:n}),Xe=n=>Sl(n),We=(n,e)=>e[Math.floor(n()*e.length)],un=(n,e,t)=>e+n()*(t-e);function oy(n,e,t){let i=n.clone();return i.needsUpdate=!0,i.repeat.set(e,t),i}var Al=new Map;function Mh(n,e,t,i){let s=[n,e,t,i].map(l=>l.toFixed(3)).join(",");if(Al.has(s))return Al.get(s);let r=new oi(n,e,t),o=r.attributes.uv,a=[[t,e],[t,e],[n,t],[n,t],[n,e],[n,e]];for(let l=0;l<6;l++)for(let c=0;c<4;c++){let h=l*4+c;o.setXY(h,o.getX(h)*a[l][0]/i,o.getY(h)*a[l][1]/i)}return Al.set(s,r),r}function df(){Al.clear()}function ay(n){let e=Xe(ge.planks(n,8014370)),t=Xe(ge.planks(n,11565630,48)),i={floors:{wood:nt(e),wood2:nt(t),carpet:nt(Xe(ge.carpet(n,8003371,11680328,15253616))),marble:nt(Xe(ge.checker(n,15722198,6056811,6)))},wall:nt(Xe(ge.stripes(n,3103302,3894870,14267244,8))),trim:et(7029282),ceil:nt(Xe(ge.plaster(n,15260864))),dkWood:et(5911578),wood:et(9067051),stone:nt(Xe(ge.bricks(n,12104354,6973018,0,6))),books:new Wt({map:Xe(ge.books(n))}),books2:new Wt({map:Xe(ge.books(n))}),leather:[et(11022892),et(3103370),et(3832394),et(13209647)],terracotta:et(11886650),leaf:[et(3111480),et(4168262)],brass:et(14263354),globe:nt(Xe(ge.swirl(3108787,4889178))),clockFace:nt(Xe(ge.circles(15985362,2236962))),paint:[0,1,2,3,4,5].map(()=>nt(Xe(ge.painting(n)))),bookCols:[11744303,3108787,3840602,14262319,8077232].map(a=>et(a))};return{M:i,P:{shelf:{w:2.4,d:.55,h:2.7,build(a){a.box(2.4,2.7,.55,0,0,0,i.dkWood),a.box(2.5,.14,.64,0,2.7,0,i.trim),a.plane(2.2,2.5,0,1.35,.28,i.books)}},island:{w:2.4,d:.8,h:2.2,build(a){a.box(2.4,2.2,.8,0,0,0,i.dkWood),a.box(2.5,.12,.9,0,2.2,0,i.trim),a.plane(2.2,2,0,1.1,.41,i.books2),a.plane(2.2,2,0,1.1,-.41,i.books,Math.PI)}},table:{w:2,d:1.1,h:.85,build(a,l){a.box(2,.1,1.1,0,.75,0,i.wood);for(let c of[-.9,.9])for(let h of[-.45,.45])a.box(.12,.75,.12,c,0,h,i.dkWood);a.box(1.7,.12,.8,0,.6,0,i.dkWood),a.box(.4,.12,.3,-.5,.85,.1,We(l,i.bookCols)),a.box(.35,.1,.28,-.5,.97,.1,We(l,i.bookCols)),a.cyl(.12,.12,.05,.6,.85,-.1,i.brass),a.cyl(.03,.03,.35,.6,.9,-.1,i.brass),a.box(.3,.14,.14,.6,1.2,-.1,et(3111504))},colliders:[{w:2,h:.85,d:1.1,x:0,y0:0,z:0}]},armchair:{w:1,d:1,h:.95,build(a,l){let c=We(l,i.leather);a.box(1,.45,1,0,0,0,c),a.box(1,.5,.25,0,.45,-.375,c),a.box(.2,.3,.8,-.4,.45,.1,c),a.box(.2,.3,.8,.4,.45,.1,c),a.box(.6,.12,.7,0,.45,.1,et(15324840))}},globe:{w:.9,d:.9,h:1.5,build(a){a.cyl(.35,.4,.1,0,0,0,i.dkWood),a.cyl(.05,.05,.7,0,.1,0,i.brass),a.sph(.45,0,1.05,0,i.globe),a.cyl(.02,.02,1,0,.55,0,i.brass)}},pillar:{w:1,d:1,h:xn,build(a){a.box(1.1,.35,1.1,0,0,0,i.stone,1.5),a.cyl(.42,.45,xn-.7,0,.35,0,i.stone),a.box(1.1,.35,1.1,0,xn-.35,0,i.stone,1.5)}},stack:{w:.6,d:.6,h:.5,build(a,l){for(let c=0;c<4;c++)a.box(.5-c*.03,.12,.38,un(l,-.04,.04),c*.125,un(l,-.04,.04),We(l,i.bookCols))}},clock:{w:.7,d:.5,h:2.3,build(a){a.box(.7,2.3,.5,0,0,0,i.dkWood),a.plane(.42,.42,0,1.75,.26,i.clockFace),a.box(.3,.9,.04,0,.45,.26,i.brass)}},plant:{w:.8,d:.8,h:1.5,build(a,l){a.cyl(.3,.22,.5,0,0,0,i.terracotta);for(let c=0;c<5;c++)a.sph(.3,un(l,-.2,.2),.8+l()*.5,un(l,-.2,.2),We(l,i.leaf))}},rug:{w:3.2,d:2.2,h:.03,flat:!0,build(a){a.box(3.2,.03,2.2,0,0,0,i.floors.carpet,2.5)}},lectern:{w:.7,d:.6,h:1.3,build(a,l){a.box(.5,1,.45,0,0,0,i.dkWood),a.box(.74,.08,.55,0,1,0,i.wood).rotation.x=-.35,a.box(.42,.06,.34,0,1.12,0,We(l,i.bookCols)).rotation.x=-.35},colliders:[{w:.6,h:1.3,d:.6,x:0,y0:0,z:0}]},telescope:{w:1.2,d:1.2,h:2,build(a){for(let c=0;c<3;c++){let h=c*2.094;a.cyl(.03,.03,1.3,Math.cos(h)*.28,0,Math.sin(h)*.28,i.brass,8).rotation.set(Math.sin(h)*.2,0,-Math.cos(h)*.2)}let l=a.cyl(.11,.15,1.5,0,1.15,0,i.brass,14);l.rotation.z=.9,l.position.set(.25,1.65,0),a.cyl(.15,.15,.25,.25,1.2,0,i.dkWood,12)},colliders:[{w:.7,h:1.4,d:.7,x:0,y0:0,z:0},{w:1.2,h:.5,d:.4,x:.2,y0:1.5,z:0}]},ladder:{w:1,d:.5,h:2.8,build(a){a.box(.08,2.8,.08,-.4,0,0,i.wood),a.box(.08,2.8,.08,.4,0,0,i.wood);for(let l=.3;l<2.7;l+=.35)a.box(.8,.06,.1,0,l,0,i.wood)},colliders:[{w:.9,h:2.8,d:.2,x:0,y0:0,z:0}]}},recipes:[{floor:"carpet",wall:[["shelf",5],["clock",1],["ladder",1]],mid:[["island",3],["table",1],["stack",3],["lectern",1]]},{floor:"wood",wall:[["shelf",3],["clock",1],["plant",2]],mid:[["rug",1],["table",2],["armchair",3],["globe",1],["telescope",1]]},{floor:"marble",wall:[["plant",3],["armchair",2],["ladder",1]],mid:[["pillar",4],["globe",1],["rug",1],["stack",2],["lectern",1]]},{floor:"wood2",wall:[["shelf",4],["clock",1]],mid:[["table",1],["armchair",2],["stack",4],["island",1],["telescope",1]]}],decor:(a,l,c)=>{for(let h=0;h<3;h++)c(We(a,i.paint),1.5,1.05,1.9+a()*.6)},light:{sky:16773336,ground:8018496,hemi:1.15,dir:16769712,dirI:.55,bg:2759202,fog:2759202,fogFar:70}}}function ly(n){let e=[16723858,3142655,16773167,9240378,11754751,16742959],t={floors:{grid:nt(Xe(ge.neonGrid(n,1314858,3142655,16723858))),checker:nt(Xe(ge.checker(n,1710648,2891600,8))),carpet:nt(Xe(ge.carpet(n,1773370,5906314,3142655)))},wall:nt(Xe(ge.neonWall(n,1447470,16723858,3142655))),trim:oo(3142655),ceil:nt(Xe(ge.plaster(n,1447464))),dark:et(1908016),dark2:et(2829124),steel:et(9081e3),black:et(1052696),bodies:e.map(o=>et(o,{emissive:0})),glows:e.map(o=>oo(o)),screens:[0,1,2,3].map(()=>oo(16777215)),poster:[0,1,2,3,4].map(()=>oo(16777215)),pinTop:nt(Xe(ge.poster(n,!0))),crates:[0,1,2].map(()=>nt(Xe(ge.poster(n,!0)))),speaker:nt(Xe(ge.circles(1381663,3816018))),couch:e.map(o=>et(o))};return t.screens.forEach(o=>{o.map=Xe(ge.arcadeScreen(n)),o.needsUpdate=!0}),t.poster.forEach(o=>{o.map=Xe(ge.poster(n,!0)),o.needsUpdate=!0}),{M:t,P:{cabinet:{w:.95,d:.95,h:1.95,build(o,a){let l=We(a,t.bodies);o.box(.95,1.7,.8,0,0,-.05,l),o.box(.95,.28,.85,0,1.67,-.03,We(a,t.glows)),o.plane(.7,.55,0,1.2,.36,We(a,t.screens)),o.box(.9,.1,.34,0,.92,.35,t.dark2),o.cyl(.025,.025,.14,-.15,1,.4,t.steel),o.sph(.05,-.15,1.16,.4,We(a,t.glows))},colliders:[{w:.95,h:1.95,d:.95,x:0,y0:0,z:0}]},pinball:{w:.85,d:1.6,h:1.2,build(o,a){o.box(.8,.8,1.5,0,0,0,t.dark2),o.box(.82,.14,1.52,0,.8,0,t.dark),o.plane(.7,1.3,0,.88,0,t.pinTop,0,-Math.PI/2),o.box(.84,.3,.1,0,.9,-.74,We(a,t.glows))}},couch:{w:2.2,d:.95,h:.95,build(o,a){let l=We(a,t.couch);o.box(2.2,.45,.95,0,0,0,l),o.box(2.2,.5,.25,0,.45,-.35,l),o.box(.25,.3,.8,-.98,.45,.1,l),o.box(.25,.3,.8,.98,.45,.1,l)}},pillar:{w:.8,d:.8,h:xn,build(o,a){o.cyl(.3,.3,xn,0,0,0,t.dark2);for(let l=.6;l<xn;l+=1.1)o.cyl(.33,.33,.1,0,l,0,We(a,t.glows))}},speakers:{w:1,d:.8,h:1.9,build(o){for(let a=0;a<3;a++)o.box(1,.62,.8,0,a*.63,0,t.dark),o.plane(.55,.55,0,a*.63+.31,.41,t.speaker)}},crate:{w:1.2,d:1.2,h:1.2,build(o,a){o.box(1.2,1.2,1.2,0,0,0,We(a,t.crates),1.2)}},tires:{w:1.1,d:1.1,h:1.4,build(o,a){let l=We(a,t.glows);for(let c=0;c<3;c++)o.cyl(.55,.55,.45,0,c*.46,0,t.black),o.cyl(.3,.3,.47,0,c*.46-.01,0,l)}},vending:{w:1.1,d:.9,h:1.95,build(o,a){o.box(1.1,1.95,.9,0,0,0,We(a,t.bodies)),o.plane(.8,1.3,-.05,1.05,.46,We(a,t.poster))}},claw:{w:1.3,d:1.1,h:2.4,build(o,a){let l=new Wt({color:13627135,transparent:!0,opacity:.38}),c=We(a,t.bodies);o.box(1.3,.9,1.1,0,0,0,c),o.box(1.3,.12,1.1,0,2.28,0,c);for(let h of[-.6,.6])for(let u of[-.5,.5])o.box(.1,1.38,.1,h,.9,u,t.dark2);o.box(1.15,1.38,.95,0,.9,0,l);for(let h=0;h<9;h++)o.sph(.14,un(a,-.45,.45),1.05,un(a,-.35,.35),We(a,t.glows));o.cyl(.02,.02,.5,.1,1.7,0,t.steel),o.cone(.12,.2,.1,1.5,0,t.steel,6)}},airhockey:{w:2.2,d:1.1,h:.95,build(o,a){let l=We(a,t.glows);o.box(2.2,.8,1.1,0,0,0,t.dark2),o.box(2,.05,.9,0,.8,0,t.glows[1]),o.box(2.2,.15,.1,0,.8,.5,l),o.box(2.2,.15,.1,0,.8,-.5,l),o.box(.1,.15,1.1,1.05,.8,0,l),o.box(.1,.15,1.1,-1.05,.8,0,l),o.cyl(.1,.1,.06,-.5,.85,.1,t.glows[0]),o.cyl(.14,.14,.1,.6,.85,-.1,t.glows[2])}},jukebox:{w:1.1,d:.8,h:1.9,build(o,a){let l=We(a,t.bodies);o.box(1,1.4,.7,0,0,0,l);let c=o.cyl(.5,.5,.7,0,1.4,0,l);c.rotation.x=Math.PI/2,c.position.set(0,1.4,0),o.box(.6,.8,.05,0,.5,.36,t.glows[2]),o.box(.5,.12,.05,0,1.45,.36,t.glows[1])}},dancepad:{w:2.4,d:2.4,h:.04,flat:!0,build(o,a){for(let l=0;l<3;l++)for(let c=0;c<3;c++)o.box(.76,.04,.76,-.8+l*.8,0,-.8+c*.8,(l+c)%2?t.dark2:We(a,t.glows),1)}},neontower:{w:.9,d:.9,h:3.6,build(o,a){o.box(.9,.3,.9,0,0,0,t.dark2),o.box(.4,3,.4,0,.3,0,t.dark);for(let l=.7;l<3.3;l+=.55)o.box(.9,.14,.9,0,l,0,We(a,t.glows));o.cone(.35,.4,0,3.3,0,t.glows[0],4)},colliders:[{w:.9,h:.3,d:.9,x:0,y0:0,z:0},{w:.5,h:3.3,d:.5,x:0,y0:.3,z:0}]}},recipes:[{floor:"grid",wall:[["cabinet",8],["vending",1],["speakers",1]],mid:[["pinball",3],["couch",1],["pillar",2],["dancepad",1],["neontower",1]]},{floor:"checker",wall:[["couch",2],["speakers",2],["cabinet",3]],mid:[["claw",3],["pillar",2],["tires",2],["airhockey",1],["neontower",1]]},{floor:"carpet",wall:[["cabinet",4],["vending",1],["jukebox",2]],mid:[["tires",3],["airhockey",2],["claw",1],["pinball",2],["dancepad",1],["neontower",1]]}],decor:(o,a,l)=>{for(let c=0;c<3;c++)l(We(o,t.poster),1.8,1.8,2+o()*.7)},light:{sky:12101887,ground:3153994,hemi:1.25,dir:16751320,dirI:.5,bg:460570,fog:657954,fogFar:60,amb:.6}}}function cy(n){let e=[16736162,6279423,16767293,8118410,12028927,16751199],t={floors:{pink:nt(Xe(ge.checker(n,16752324,16774648,8))),mint:nt(Xe(ge.diag(n,10414288,16187387,10))),choco:nt(Xe(ge.waffle(n))),lemon:nt(Xe(ge.checker(n,16770442,16775645,6)))},wall:nt(Xe(ge.stripes(n,16761561,16773366,16777215,6))),trim:et(16736162),ceil:nt(Xe(ge.plaster(n,16773366))),cols:e.map(o=>et(o)),white:et(16775152),choco:et(6961694),swirl:e.map((o,a)=>nt(Xe(ge.swirl(o,e[(a+2)%e.length])))),cane:nt(Xe(ge.diag(n,16777215,15214650,6))),sprinkle:nt(Xe(ge.sprinkles(n,16757713))),sprinkle2:nt(Xe(ge.sprinkles(n,16774084))),cookie:nt(Xe(ge.cookie(n))),conveyor:nt(Xe(ge.conveyor(n))),cherry:et(14160942),paint:[0,1,2,3].map(()=>nt(Xe(ge.poster(n,!1))))};return t.cane.map=oy(t.cane.map,1,3),{M:t,P:{lolli:{w:1.5,d:.5,h:2.6,build(o,a){o.cyl(.07,.07,1.9,0,0,0,t.white);let l=o.cyl(.75,.75,.14,0,1.9,0,We(a,t.swirl));l.rotation.x=Math.PI/2,l.position.set(0,1.95,0)},colliders:[{w:.25,h:1.9,d:.25,x:0,y0:0,z:0},{w:1.5,h:1.5,d:.3,x:0,y0:1.2,z:0}]},cake:{w:2.3,d:2.3,h:2,build(o,a){o.cyl(1.15,1.15,.6,0,0,0,t.sprinkle),o.cyl(.8,.8,.6,0,.6,0,t.sprinkle2),o.cyl(.5,.5,.6,0,1.2,0,t.sprinkle),o.sph(.2,0,1.95,0,t.cherry)},colliders:[{w:2.2,h:.6,d:2.2,x:0,y0:0,z:0},{w:1.5,h:1.2,d:1.5,x:0,y0:0,z:0},{w:.95,h:1.8,d:.95,x:0,y0:0,z:0}]},cane:{w:.7,d:.7,h:xn,build(o){o.cyl(.3,.3,xn,0,0,0,t.cane,24)}},gumdrop:{w:1.5,d:1.5,h:.8,build(o,a){let l=o.sph(.78,0,0,0,We(a,t.cols));l.scale.y=.95},colliders:[{w:1.3,h:.8,d:1.3,x:0,y0:0,z:0}]},cookie:{w:1.9,d:1.9,h:.85,build(o){o.cyl(.95,.95,.12,0,.72,0,t.cookie,28),o.cyl(.14,.2,.72,0,0,0,t.choco)},colliders:[{w:1.8,h:.85,d:1.8,x:0,y0:0,z:0}]},jelly:{w:1.9,d:1.9,h:1.7,build(o,a){for(let l=0;l<2;l++)for(let c=0;c<2;c++)o.box(.85,.85,.85,-.45+l*.9,0,-.45+c*.9,We(a,t.cols));o.box(.85,.85,.85,0,.86,0,We(a,t.cols))},colliders:[{w:1.8,h:.85,d:1.8,x:0,y0:0,z:0},{w:.85,h:1.7,d:.85,x:0,y0:0,z:0}]},donut:{w:2,d:2,h:.8,build(o,a){let l=new lt(new Ri(.7,.32,14,28),We(a,t.swirl));l.rotation.x=Math.PI/2,l.position.set(0,.32,0),o.add(l)},colliders:[{w:1,h:.64,d:2,x:0,y0:0,z:0},{w:2,h:.64,d:1,x:0,y0:0,z:0}]},conveyor:{w:3.6,d:1,h:1.1,build(o,a){o.box(3.6,.8,1,0,0,0,t.conveyor,1),o.box(3.6,.1,.12,0,.8,.5,t.trim),o.box(3.6,.1,.12,0,.8,-.5,t.trim),o.box(.5,.4,.5,-1,.8,0,We(a,t.cols)),o.box(.5,.3,.5,.5,.8,0,We(a,t.cols))}},cone:{w:1.1,d:1.1,h:2,build(o,a){o.cone(.5,1.2,0,0,0,et(14723168),16).rotation.x=Math.PI,o.sph(.5,0,1.45,0,We(a,t.cols))}},jar:{w:1.3,d:1.3,h:1.7,build(o,a){let l=new Wt({color:13627135,transparent:!0,opacity:.38});for(let c=0;c<18;c++)o.sph(.12,un(a,-.33,.33),.15+a()*.95,un(a,-.33,.33),We(a,t.cols));o.cyl(.52,.52,1.25,0,0,0,l),o.cyl(.42,.42,.14,0,1.25,0,t.trim),o.sph(.12,0,1.55,0,t.cherry)},colliders:[{w:1,h:1.5,d:1,x:0,y0:0,z:0}]},cupcake:{w:1.6,d:1.6,h:2.2,build(o,a){o.cyl(.8,.55,.8,0,0,0,We(a,t.cols),20),o.sph(.82,0,1,0,t.white).scale.y=.75,o.sph(.55,0,1.55,0,We(a,t.swirl)).scale.y=.8,o.sph(.17,0,2.05,0,t.cherry)},colliders:[{w:1.3,h:.8,d:1.3,x:0,y0:0,z:0},{w:1.1,h:1.4,d:1.1,x:0,y0:.8,z:0}]},macarons:{w:1.3,d:1.3,h:1.3,build(o,a){for(let l=0;l<4;l++){let c=We(a,t.cols),h=l*.32;o.cyl(.55,.55,.12,0,h,0,c,24),o.cyl(.5,.5,.1,0,h+.12,0,t.white,24),o.cyl(.55,.55,.1,0,h+.22,0,c,24)}},colliders:[{w:1.1,h:1.28,d:1.1,x:0,y0:0,z:0}]},gummy:{w:1.5,d:1.2,h:2.2,build(o,a){let l=We(a,t.cols);o.sph(.6,0,.85,0,l).scale.set(1,1.15,.8),o.sph(.38,0,1.75,0,l).scale.set(1,.95,.85),o.sph(.16,-.3,2.05,0,l),o.sph(.16,.3,2.05,0,l),o.sph(.22,-.62,1.1,0,l),o.sph(.22,.62,1.1,0,l),o.sph(.24,-.3,.25,0,l),o.sph(.24,.3,.25,0,l),o.sph(.05,-.12,1.8,.3,t.choco),o.sph(.05,.12,1.8,.3,t.choco)},colliders:[{w:1.3,h:1.4,d:.8,x:0,y0:0,z:0},{w:.8,h:.8,d:.7,x:0,y0:1.4,z:0}]}},recipes:[{floor:"pink",wall:[["jar",4],["cane",2]],mid:[["cake",2],["lolli",3],["gumdrop",3],["cupcake",1]]},{floor:"mint",wall:[["conveyor",2],["macarons",3]],mid:[["jelly",2],["cookie",2],["cone",2],["donut",1],["gummy",1]]},{floor:"choco",wall:[["lolli",4],["gumdrop",3]],mid:[["cane",3],["donut",2],["cupcake",2],["cake",1],["gummy",1]]},{floor:"lemon",wall:[["jar",3],["cone",2]],mid:[["gumdrop",4],["lolli",2],["cookie",2],["macarons",2]]}],decor:(o,a,l)=>{for(let c=0;c<3;c++)l(We(o,t.paint),1.4,1.4,2+o()*.5)},light:{sky:16777215,ground:15247560,hemi:1.35,dir:16777215,dirI:.5,bg:16766696,fog:16766696,fogFar:85}}}function hy(n){let e={floors:{stone:nt(Xe(ge.checker(n,9080708,7764848,6))),moss:nt(Xe(ge.grass(n,5209914))),sand:nt(Xe(ge.plaster(n,13217402))),tile:nt(Xe(ge.bricks(n,7309958,3820104,.5,4)))},wall:nt(Xe(ge.bricks(n,9212040,3948348,1))),trim:et(14263354),ceil:nt(Xe(ge.bricks(n,6975078,3158831,.4))),stone:nt(Xe(ge.bricks(n,10133140,4869446,.6,6))),gold:et(14725184),dark:et(3816760),leaf:[et(3111480),et(4168262),et(2058800)],cap:nt(Xe(ge.mushroom(n))),trunk:et(15721160),flame:oo(16752688),wood:et(6964262),vines:new Wt({map:Xe(ge.leaves(n)),transparent:!0,alphaTest:.5,side:hn}),jade:et(4892810)};return{M:e,P:{pillar:{w:1.3,d:1.3,h:xn,build(r){r.box(1.3,.4,1.3,0,0,0,e.stone,1.5),r.cyl(.52,.56,xn-.8,0,.4,0,e.stone,16),r.box(1.3,.4,1.3,0,xn-.4,0,e.stone,1.5)}},statue:{w:1,d:1,h:2.6,build(r,o){r.box(1,1,1,0,0,0,e.stone,1.5),r.box(.6,.9,.4,0,1,0,e.jade),r.sph(.28,0,2.2,0,e.jade),r.box(.2,.7,.2,-.42,1.1,0,e.jade),r.box(.2,.7,.2,.42,1.1,0,e.jade)},colliders:[{w:1,h:1,d:1,x:0,y0:0,z:0},{w:.7,h:1.8,d:.5,x:0,y0:1,z:0}]},altar:{w:2.6,d:2,h:1.2,build(r){r.box(2.6,.4,2,0,0,0,e.stone,1.5),r.box(2,.4,1.5,0,.4,0,e.stone,1.5),r.box(1.4,.4,1,0,.8,0,e.stone,1.5),r.sph(.22,0,1.45,0,e.gold)},colliders:[{w:2.6,h:.4,d:2,x:0,y0:0,z:0},{w:2,h:.8,d:1.5,x:0,y0:0,z:0},{w:1.4,h:1.2,d:1,x:0,y0:0,z:0}]},fern:{w:1.5,d:1.5,h:1.2,build(r,o){for(let a=0;a<9;a++){let l=r.cone(.35,un(o,.9,1.5),un(o,-.5,.5),0,un(o,-.5,.5),We(o,e.leaf),7);l.rotation.z=un(o,-.35,.35),l.rotation.x=un(o,-.35,.35)}},colliders:[{w:1,h:.9,d:1,x:0,y0:0,z:0}]},boulder:{w:1.9,d:1.6,h:1.3,build(r,o){r.sph(.85,0,.55,0,e.stone).scale.set(1.1,.78,.95),r.sph(.5,.6,.35,.3,e.stone).scale.set(1,.8,1)},colliders:[{w:1.7,h:.95,d:1.5,x:0,y0:0,z:0}]},torch:{w:.5,d:.5,h:1.9,build(r){r.cyl(.07,.1,1.4,0,0,0,e.wood),r.cyl(.18,.1,.2,0,1.4,0,e.dark),r.cone(.16,.45,0,1.6,0,e.flame,8)},colliders:[{w:.3,h:1.9,d:.3,x:0,y0:0,z:0}]},arch:{w:3.6,d:1,h:3.6,build(r){r.box(.9,3,1,-1.35,0,0,e.stone,1.5),r.box(.9,3,1,1.35,0,0,e.stone,1.5),r.box(3.6,.6,1,0,3,0,e.stone,1.5)},colliders:[{w:.9,h:3,d:1,x:-1.35,y0:0,z:0},{w:.9,h:3,d:1,x:1.35,y0:0,z:0},{w:3.6,h:.6,d:1,x:0,y0:3,z:0}]},shroom:{w:1.5,d:1.5,h:2.1,build(r){r.cyl(.25,.3,1.2,0,0,0,e.trunk);let o=r.sph(.95,0,1.2,0,e.cap);o.scale.y=.55},colliders:[{w:.5,h:1.2,d:.5,x:0,y0:0,z:0},{w:1.5,h:.5,d:1.5,x:0,y0:1.2,z:0}]},sarco:{w:2.2,d:1,h:.95,build(r){r.box(2.2,.6,1,0,0,0,e.stone,1.5),r.box(2.3,.25,1.1,0,.6,0,e.jade,1.5),r.box(1.2,.1,.6,0,.85,0,e.gold)}},ruin:{w:3.2,d:.6,h:1.5,build(r,o){r.box(3.2,1,.6,0,0,0,e.stone,1.5),r.box(1.4,.5,.6,-.7,1,0,e.stone,1.5)},colliders:[{w:3.2,h:1,d:.6,x:0,y0:0,z:0},{w:1.4,h:1.5,d:.6,x:-.7,y0:0,z:0}]},obelisk:{w:1.1,d:1.1,h:3.6,build(r){let o=et(13154448);r.box(1.1,.3,1.1,0,0,0,o,1.5),r.cone(.62,3,0,.3,0,o,4).rotation.y=Math.PI/4,r.cone(.1,.3,0,3.3,0,et(15253568),4)},colliders:[{w:1.1,h:.3,d:1.1,x:0,y0:0,z:0},{w:.8,h:3,d:.8,x:0,y0:.3,z:0}]},pots:{w:1.6,d:1.4,h:1.2,build(r,o){let a=[et(11886650),et(9062954),et(13201466)];for(let[l,c,h,u]of[[-.4,.1,.38,.9],[.4,-.2,.3,.75],[.05,.45,.25,.6]])r.cyl(h*.6,h*.55,u,l,0,c,We(o,a),14),r.sph(h,l,u*.55,c,We(o,a)).scale.y=1.1,r.cyl(h*.45,h*.5,.15,l,u*.55+h*.8,c,We(o,a),14)},colliders:[{w:1.5,h:1,d:1.3,x:0,y0:0,z:0}]}},recipes:[{floor:"stone",wall:[["statue",3],["torch",3]],mid:[["pillar",4],["altar",1],["ruin",2],["obelisk",1]]},{floor:"moss",wall:[["fern",5],["boulder",2]],mid:[["shroom",3],["fern",4],["boulder",3],["ruin",1],["pots",1],["obelisk",1]]},{floor:"sand",wall:[["torch",2],["sarco",2],["statue",2]],mid:[["arch",1],["sarco",1],["boulder",3],["pillar",2],["obelisk",2],["pots",2]]},{floor:"tile",wall:[["fern",3],["torch",2]],mid:[["shroom",2],["statue",2],["arch",1],["fern",3],["pots",1],["obelisk",1]]}],decor:(r,o,a)=>{for(let l=0;l<4;l++)a(e.vines,1.6,3.2,2.2+r()*.8,!0)},light:{sky:14217471,ground:4872762,hemi:1.2,dir:16773312,dirI:.6,bg:1845794,fog:1845794,fogFar:65}}}var uy={library:ay,arcade:ly,candy:cy,temple:hy,...uf};function Cl(n,e,t=4){let i=t>=6?3:2,s=2,r=af(e),o=uy[n](r),{M:a,P:l}=o,c=new Vt,h=[],u=[],d=[],f=[];function x(C,E,L,D,k,R,W,Y=3,U=!0){let H=new lt(Mh(D,k,R,Y),W);return H.position.set(C,E+k/2,L),c.add(H),h.push(H),U&&u.push({minX:C-D/2,maxX:C+D/2,minY:E,maxY:E+k,minZ:L-R/2,maxZ:L+R/2}),H}for(let C=0;C<s;C++)for(let E=0;E<i;E++)d.push({i:E,j:C,x0:E*ct,x1:(E+1)*ct,z0:C*ct,z1:(C+1)*ct,doors:[],occ:[],recipe:o.recipes[Math.floor(r()*o.recipes.length)]});let v=(C,E)=>d[E*i+C],m=!!o.open;if(m){let C=i*ct,E=s*ct,L=new lt(Mh(320,.3,320,10),o.ground);L.position.set(C/2,-.15,E/2),c.add(L),h.push(L);for(let D of d)D.recipe=D.recipe}else{let C={},E={},L=new Set(["0,0"]),D=[[0,0]];for(;D.length;){let[U,H]=D[D.length-1],G=[[1,0],[-1,0],[0,1],[0,-1]].map(([Q,ue])=>[U+Q,H+ue,Q,ue]).filter(([Q,ue])=>Q>=0&&ue>=0&&Q<i&&ue<s&&!L.has(Q+","+ue));if(!G.length){D.pop();continue}let[J,te,oe,be]=G[Math.floor(r()*G.length)];oe===1?C[U+","+H]=1:oe===-1?C[J+","+te]=1:be===1?E[U+","+H]=1:E[J+","+te]=1,L.add(J+","+te),D.push([J,te])}for(let U=0;U<s;U++)for(let H=0;H<i;H++)H<i-1&&r()<.35&&(C[H+","+U]=1),U<s-1&&r()<.35&&(E[H+","+U]=1);let k=a.wall,R=a.trim,W=(U,H,G)=>x(U,0,(H+G)/2,zt,xn,G-H,k,3),Y=(U,H,G)=>x((H+G)/2,0,U,G-H,xn,zt,k,3);Y(0,-zt/2,i*ct+zt/2),Y(s*ct,-zt/2,i*ct+zt/2),W(0,-zt/2,s*ct+zt/2),W(i*ct,-zt/2,s*ct+zt/2);for(let U=0;U<s;U++)for(let H=0;H<i-1;H++){let G=(H+1)*ct,J=U*ct-zt/2,te=(U+1)*ct+zt/2,oe=(U+.5)*ct;if(!C[H+","+U]){W(G,J,te);continue}let be=r()<.3?5:2.8;W(G,J,oe-be/2),W(G,oe+be/2,te),x(G,El,oe,zt,xn-El,be,R,2,!0),v(H,U).doors.push({side:"E",x:G,z:oe,w:be}),v(H+1,U).doors.push({side:"W",x:G,z:oe,w:be})}for(let U=0;U<s-1;U++)for(let H=0;H<i;H++){let G=(U+1)*ct,J=H*ct-zt/2,te=(H+1)*ct+zt/2,oe=(H+.5)*ct;if(!E[H+","+U]){Y(G,J,te);continue}let be=r()<.3?5:2.8;Y(G,J,oe-be/2),Y(G,oe+be/2,te),x(oe,El,G,be,xn-El,zt,R,2,!0),v(H,U).doors.push({side:"S",x:oe,z:G,w:be}),v(H,U+1).doors.push({side:"N",x:oe,z:G,w:be})}for(let U of d){x((U.x0+U.x1)/2,-.3,(U.z0+U.z1)/2,ct,.3,ct,a.floors[U.recipe.floor],3,!1),x((U.x0+U.x1)/2,xn,(U.z0+U.z1)/2,ct,.3,ct,a.ceil,3,!1);for(let H of U.doors){let G=H.w/2+.7;H.side==="E"||H.side==="W"?U.occ.push([H.side==="E"?H.x-2.6:H.x,H.side==="E"?H.x:H.x+2.6,H.z-G,H.z+G]):U.occ.push([H.x-G,H.x+G,H.side==="S"?H.z-2.6:H.z,H.side==="S"?H.z:H.z+2.6])}}}function p(C,E=!0){let L=D=>(C.add(D),E&&h.push(D),D);return{add:L,box(D,k,R,W,Y,U,H,G=2){let J=new lt(Mh(D,k,R,G),H);return J.position.set(W,Y+k/2,U),L(J)},cyl(D,k,R,W,Y,U,H,G=20){let J=new lt(new Zi(D,k,R,G),H);return J.position.set(W,Y+R/2,U),L(J)},sph(D,k,R,W,Y){let U=new lt(new In(D,20,14),Y);return U.position.set(k,R,W),L(U)},cone(D,k,R,W,Y,U,H=12){let G=new lt(new kr(D,k,H),U);return G.position.set(R,W+k/2,Y),L(G)},sub(D,k,R,W=0,Y=0,U=0){let H=new Vt;return H.position.set(D,k,R),H.rotation.set(W,U,Y),C.add(H),p(H,E)},plane(D,k,R,W,Y,U,H=0,G=0){let J=new lt(new Ji(D,k),U);return J.position.set(R,W,Y),J.rotation.set(G,H,0),C.add(J),J}}}function b(C,E){return C[0]<E[1]&&C[1]>E[0]&&C[2]<E[3]&&C[3]>E[2]}function I(C,E,L){let D=l[E];for(let k=0;k<50;k++){let R=0,W,Y;if(L==="wall"&&!D.flat&&!m){let be=Math.floor(r()*4);R=[0,Math.PI,Math.PI/2,-Math.PI/2][be];let Q=.06;be<2?(W=C.x0+1.2+D.w/2+r()*(ct-2.4-D.w),Y=be===0?C.z0+zt/2+D.d/2+Q:C.z1-zt/2-D.d/2-Q):(Y=C.z0+1.2+D.w/2+r()*(ct-2.4-D.w),W=be===2?C.x0+zt/2+D.d/2+Q:C.x1-zt/2-D.d/2-Q)}else R=r()<.5?0:Math.PI/2,W=C.x0+2+r()*(ct-4),Y=C.z0+2+r()*(ct-4);let U=Math.abs(Math.sin(R))>.5,H=U?D.d:D.w,G=U?D.w:D.d,J=D.flat?0:.35,te=[W-H/2-J,W+H/2+J,Y-G/2-J,Y+G/2+J];if(!D.flat&&C.occ.some(be=>b(te,be)))continue;D.flat||C.occ.push(te);let oe=new Vt;if(oe.position.set(W,0,Y),oe.rotation.y=R,D.build(p(oe),r),c.add(oe),f.push({name:E,room:C.j*i+C.i,h:D.h}),!D.flat){let be=D.colliders||[{w:D.w,h:D.h,d:D.d,x:0,y0:0,z:0}],Q=Math.sin(R),ue=Math.cos(R);for(let Se of be){let Le=W+Se.x*ue+Se.z*Q,Me=Y-Se.x*Q+Se.z*ue,He=U?Se.d:Se.w,It=U?Se.w:Se.d;u.push({minX:Le-He/2,maxX:Le+He/2,minY:Se.y0,maxY:Se.y0+Se.h,minZ:Me-It/2,maxZ:Me+It/2})}}return!0}return!1}for(let C of d){let E=C.recipe;for(let[L,D]of E.mid){let k=Math.max(1,Math.round(D*un(r,.7,1.2)));for(let R=0;R<k;R++)I(C,L,"mid")}for(let[L,D]of E.wall){let k=Math.max(1,Math.round(D*un(r,.7,1.2)));for(let R=0;R<k;R++)I(C,L,"wall")}m||o.decor(r,C,(L,D,k,R,W)=>{for(let Y=0;Y<10;Y++){let U=Math.floor(r()*4),H=2+r()*(ct-4);if(C.doors.some(oe=>U===0&&oe.side==="N"||U===1&&oe.side==="S"||U===2&&oe.side==="W"||U===3&&oe.side==="E")&&Math.abs(H-ct/2)<3.4)continue;let J=new lt(new Ji(D,k),L),te=zt/2+.02;U===0?J.position.set(C.x0+H,R,C.z0+te):U===1?(J.position.set(C.x0+H,R,C.z1-te),J.rotation.y=Math.PI):U===2?(J.position.set(C.x0+te,R,C.z0+H),J.rotation.y=Math.PI/2):(J.position.set(C.x1-te,R,C.z0+H),J.rotation.y=-Math.PI/2),c.add(J);return}})}let M=o.light;if(m){let C=i*ct,E=s*ct,L=C/2,D=E/2,[k,R]=o.sky;M={...o.light,bg:R,fog:R,fogFar:125};let W=new lt(new In(125,24,14),new Ft({map:Xe(Ze.skyDome(r,k,R)),side:Kt,fog:!1,depthWrite:!1}));W.position.set(L,0,D),c.add(W);let Y=new Wt({color:o.hill});for(let H=0;H<14;H++){let G=H/14*Math.PI*2+r()*.3,J=58+r()*28,te=14+r()*18,oe=new lt(new In(te,16,10),Y);oe.scale.y=.45+r()*.3,oe.position.set(L+Math.cos(G)*J,-te*.1,D+Math.sin(G)*J),c.add(oe)}let U=(H,G,J,te,oe)=>{let be=new Vt;be.position.set(G,0,J),be.rotation.y=te,be.scale.setScalar(oe),l[H].build(p(be,!1),r),c.add(be)};for(let H=0;H<2;H++){let G=H?5.5:3.4,J=H?5+r()*2:1+r()*1.2;for(let te=-2;te<C+2;te+=G)for(let[oe,be]of[[-J,0],[E+J,0]])U(We(r,o.edge),te+r()*1.2,oe+r()*.8,be,un(r,1.1,1.7));for(let te=0;te<E;te+=G)for(let[oe,be]of[[-J,Math.PI/2],[C+J,Math.PI/2]])U(We(r,o.edge),oe+r()*.8,te+r()*1.2,be,un(r,1.1,1.7))}}c.add(new Vr(M.sky,M.ground,M.hemi)),c.add(new qr(16777215,M.amb??.45));let P=new Qs(M.dir,M.dirI);P.position.set(10,30,8),c.add(P);let T=new Qs(M.dir,M.dirI*.5);T.position.set(-12,20,-14),c.add(T),c.updateMatrixWorld(!0);function g(C,E,L=.5,D=1.3){for(let k of u)if(!(k.minY>=D||k.maxY<=0)&&C+L>k.minX&&C-L<k.maxX&&E+L>k.minZ&&E-L<k.maxZ)return!1;return!0}let S=[];for(let C of d){let E=0;for(let L=0;L<40&&E<4;L++){let D=C.x0+1.5+r()*(ct-3),k=C.z0+1.5+r()*(ct-3);g(D,k)&&(S.push({x:D,z:k,room:C.j*i+C.i}),E++)}}return{themeId:n,name:ry[n],group:c,solids:h,colliders:u,spawns:S,rooms:d,light:M,open:m,props:f,bounds:{minX:.4,maxX:i*ct-.4,minZ:.4,maxZ:s*ct-.4},freeAt:g}}var ao={it:{"menu.sub":"Dipingiti per sparire nella stanza. Poi trova gli altri.","menu.devices":"Per computer e tablet (in orizzontale). Non per smartphone.","menu.add":"Aggiungi giocatore","menu.count":"da 3 a 8 giocatori, sullo stesso schermo","menu.map":"Mappa","menu.mapRandom":"Casuale: 4 mappe diverse","menu.hidetime":"Tempo per nascondersi","menu.play":"Gioca","menu.rule1":"Ogni round uno \xE8 il cacciatore, gli altri si nascondono a turno.","menu.rule2":"Cammina, scegli un posto, poi dipingi il corpo con pennello e contagocce.","menu.rule3":"Il cacciatore ha tempo e colpi limitati.","menu.inspired":"Ispirato a <b>Meccha Chameleon</b>. Il codice, la grafica e i suoni di Camo Clash sono tutti nostri.","menu.home":"Torna in Home","menu.lang":"Lingua","menu.remove":"Rimuovi","player.default":"Giocatore {n}",sec:"s","intro.round":"Round {n} di {m}","intro.hunter":"Cacciatore:","intro.hiders":"Gli altri si nascondono uno alla volta, <b>{s}</b> secondi a testa.",next:"Avanti","ho.hideKicker":"Nascondiglio {k} di {n}","ho.hideText":"Passa il controllo a <b>{name}</b>.<br>Tutti gli altri, <b>{hunter}</b> compreso: voltatevi, non guardate lo schermo!","ho.hideInfo":"Hai <b>{s} secondi</b>: cammina, scegli un posto, premi <b>F</b>, scegli la posa e dipingiti per sparire nella stanza.","ho.hideInfoTouch":"Hai <b>{s} secondi</b>: cammina, scegli un posto, tocca <b>Dipingi</b>, scegli la posa e dipingiti per sparire nella stanza.","ho.hideBtn":"Sono {name}, via!","ho.huntKicker":"Fase di caccia","ho.huntText":"<b>{name}</b> \xE8 il cacciatore. Tutti gli altri sono nascosti nella stanza.","ho.huntInfo":"Hai <b>{time}</b> e <b>{tries} colpi</b> per trovare <b>{n}</b> nascosti. Muovi il mouse per girare la visuale, click per sparare.","ho.huntInfoTouch":"Hai <b>{time}</b> e <b>{tries} colpi</b> per trovare <b>{n}</b> nascosti. Joystick a sinistra per muoverti, trascina a destra per guardare, tasto Spara per sparare.","ho.huntBtn":"Caccia!","hud.hiding":"{name} si nasconde","hud.hunting":"{name} caccia","hud.found":"Trovati","hud.shots":"Colpi","banner.time":"Tempo scaduto!","banner.tries":"Colpi finiti!","banner.all":"Trovati tutti!","toast.found":"Trovato: {name}!","toast.copied":"Colore copiato {hex}","toast.nolock":"Mouse non bloccabile: trascina col tasto sinistro per girare (o usa le frecce)",lockhint:"Clicca per riprendere il controllo","rv.was":"Era nascosto qui","rv.count":"{i} di {n} non trovati","rv.scores":"Vai ai punteggi","re.title":"Round {n} finito","re.player":"Giocatore","re.role":"Ruolo","re.result":"Risultato","re.round":"Round","re.total":"Totale","re.hider":"Nascosto","re.hunter":"Cacciatore","re.foundAt":"trovato dopo {s} s","re.never":"mai trovato","re.huntRes":"{f} su {n} trovati","re.end":"Termina partita","re.next":"Round successivo","re.final":"Classifica finale","fin.winner":"Vincitore","fin.again":"Nuova partita","tool.brush":"Pennello","tool.drop":"Contagocce","tool.bucket":"Riempi","tool.size":"Dimensione","tool.auto":"Colore automatico","tool.zoom":"Zoom","tool.undo":"Annulla","tool.reset":"Azzera","tool.walk":"Cammina","tool.done":"Fatto","tool.swatch":"Colore attuale","pose.label":"Posa","pose.stand":"Dritto","pose.tee":"Braccia aperte","pose.up":"Braccia su","pose.star":"Stella","pose.wave":"Saluto","pose.bow":"Inchino","pose.ball":"Pallina","pose.sit":"Seduto","pose.lie":"Disteso","pose.prone":"A pancia","pose.rotate":"Ruota","hint.walk":"<b>Mouse</b> o <b>frecce</b> girano la visuale &nbsp; <b>WASD</b> muovi &nbsp; <b>Spazio</b> salta o sali sopra &nbsp; <b>E</b> ti attacchi a qualsiasi oggetto o muro (di nuovo per staccarti), <b>S</b> scendi &nbsp; <b>Maiusc</b> corri &nbsp; <b>F</b> dipingiti &nbsp; <b>Invio</b> fatto","hint.paint":"<b>Trascina sul corpo</b> dipingi &nbsp; <b>Trascina fuori</b> giri la vista &nbsp; <b>Rotella</b> zoom &nbsp; <b>Alt</b> o <b>tasto destro</b> contagocce &nbsp; <b>B</b> pennello &nbsp; <b>Q/E</b> ruota &nbsp; <b>R</b> posa &nbsp; <b>F</b> o <b>Esc</b> torna a camminare","hint.hunt":"<b>Mouse</b> o <b>frecce</b> girano la visuale &nbsp; <b>WASD</b> muovi &nbsp; <b>Spazio</b> salta; contro un muro ti attacchi e sali &nbsp; <b>C</b> ti sdrai per guardare sotto (e ti stacchi) &nbsp; <b>Maiusc</b> corri &nbsp; <b>Click</b> spara","hint.walkTouch":"<b>Joystick</b> a sinistra per muoverti &nbsp; <b>Trascina a destra</b> per guardare &nbsp; <b>Attaccati</b> vicino a qualsiasi oggetto o muro, joystick in basso per scendere","hint.paintTouch":"<b>Trascina sul corpo</b> per dipingere &nbsp; <b>Trascina fuori</b> per girare la vista &nbsp; <b>Cammina</b> per muoverti ancora","hint.huntTouch":"<b>Joystick</b> a sinistra per muoverti &nbsp; <b>Trascina a destra</b> per guardare &nbsp; <b>Spara</b> per sparare &nbsp; <b>Sdraiati</b> per guardare sotto","touch.shoot":"Spara","touch.jump":"Salta","touch.prone":"Sdraiati","touch.cling":"Attaccati","pause.title":"Pausa","pause.resume":"Riprendi","pause.round":"Ricomincia il match","pause.all":"Ricomincia tutto","pause.menu":"Menu principale","pause.home":"Torna alla homepage","pause.sure":"Sicuro? Tocca di nuovo","pause.tip":"Il tempo \xE8 fermo. Esc o P per riprendere. \xABRicomincia il match\xBB rif\xE0 solo questo turno, \xABRicomincia tutto\xBB azzera i punti e riparte dal primo turno.","touch.paint":"Dipingi","touch.done":"Fatto","audio.on":"Audio attivo","audio.off":"Audio spento","audio.tap":"Tocca per audio","phone.title":"Camo Clash non \xE8 per smartphone","phone.text":"Serve uno schermo grande: giocalo da computer, oppure da tablet tenuto in orizzontale.","rotate.title":"Ruota il tablet in orizzontale","rotate.text":"Camo Clash si gioca con lo schermo in orizzontale.","theme.library":"Biblioteca Incantata","theme.arcade":"Sala Giochi Neon","theme.candy":"Fabbrica di Caramelle","theme.temple":"Tempio Perduto","theme.gothic":"Villa Gotica","theme.xmas":"Villaggio di Natale","theme.easter":"Prato di Pasqua","theme.museum":"Museo dei Capolavori","theme.jungle":"Giungla Misteriosa","theme.freeze":"Fermo Immagine","theme.zen":"Giardino Giapponese"},en:{"menu.sub":"Paint yourself to vanish into the room. Then find the others.","menu.devices":"For computer and tablet (landscape). Not for smartphones.","menu.add":"Add player","menu.count":"3 to 8 players, on the same screen","menu.map":"Map","menu.mapRandom":"Random: 4 different maps","menu.hidetime":"Time to hide","menu.play":"Play","menu.rule1":"Each round one player is the hunter, the others hide one at a time.","menu.rule2":"Walk, pick a spot, then paint your body with the brush and the dropper.","menu.rule3":"The hunter has limited time and shots.","menu.inspired":"Inspired by <b>Meccha Chameleon</b>. All of Camo Clash's code, graphics and sounds are our own.","menu.home":"Back to Home","menu.lang":"Language","menu.remove":"Remove","player.default":"Player {n}",sec:"s","intro.round":"Round {n} of {m}","intro.hunter":"Hunter:","intro.hiders":"The others hide one at a time, <b>{s}</b> seconds each.",next:"Next","ho.hideKicker":"Hiding spot {k} of {n}","ho.hideText":"Hand the controls to <b>{name}</b>.<br>Everyone else, <b>{hunter}</b> included: turn around and don't look at the screen!","ho.hideInfo":"You have <b>{s} seconds</b>: walk, pick a spot, press <b>F</b>, choose a pose and paint yourself to vanish into the room.","ho.hideInfoTouch":"You have <b>{s} seconds</b>: walk, pick a spot, tap <b>Paint</b>, choose a pose and paint yourself to vanish into the room.","ho.hideBtn":"I'm {name}, go!","ho.huntKicker":"Hunting time","ho.huntText":"<b>{name}</b> is the hunter. Everyone else is hidden in the room.","ho.huntInfo":"You have <b>{time}</b> and <b>{tries} shots</b> to find <b>{n}</b> hidden players. Move the mouse to look around, click to shoot.","ho.huntInfoTouch":"You have <b>{time}</b> and <b>{tries} shots</b> to find <b>{n}</b> hidden players. Joystick on the left to move, drag on the right to look, Shoot button to fire.","ho.huntBtn":"Hunt!","hud.hiding":"{name} is hiding","hud.hunting":"{name} is hunting","hud.found":"Found","hud.shots":"Shots","banner.time":"Time's up!","banner.tries":"Out of shots!","banner.all":"All found!","toast.found":"Found: {name}!","toast.copied":"Colour copied {hex}","toast.nolock":"Mouse can't be locked: drag with the left button to look around (or use the arrow keys)",lockhint:"Click to take control again","rv.was":"Was hiding here","rv.count":"{i} of {n} not found","rv.scores":"See the scores","re.title":"Round {n} over","re.player":"Player","re.role":"Role","re.result":"Result","re.round":"Round","re.total":"Total","re.hider":"Hider","re.hunter":"Hunter","re.foundAt":"found after {s} s","re.never":"never found","re.huntRes":"{f} of {n} found","re.end":"End game","re.next":"Next round","re.final":"Final ranking","fin.winner":"Winner","fin.again":"New game","tool.brush":"Brush","tool.drop":"Dropper","tool.bucket":"Fill","tool.size":"Size","tool.auto":"Auto colour","tool.zoom":"Zoom","tool.undo":"Undo","tool.reset":"Clear","tool.walk":"Walk","tool.done":"Done","tool.swatch":"Current colour","pose.label":"Pose","pose.stand":"Standing","pose.tee":"Arms out","pose.up":"Arms up","pose.star":"Star","pose.wave":"Wave","pose.bow":"Bow","pose.ball":"Ball","pose.sit":"Sitting","pose.lie":"Lying","pose.prone":"Face down","pose.rotate":"Turn","hint.walk":"<b>Mouse</b> or <b>arrows</b> look around &nbsp; <b>WASD</b> move &nbsp; <b>Space</b> jump or climb on top &nbsp; <b>E</b> cling to any object or wall (again to let go), <b>S</b> down &nbsp; <b>Shift</b> run &nbsp; <b>F</b> paint yourself &nbsp; <b>Enter</b> done","hint.paint":"<b>Drag on the body</b> to paint &nbsp; <b>Drag outside</b> to turn the view &nbsp; <b>Wheel</b> zoom &nbsp; <b>Alt</b> or <b>right click</b> dropper &nbsp; <b>B</b> brush &nbsp; <b>Q/E</b> turn &nbsp; <b>R</b> pose &nbsp; <b>F</b> or <b>Esc</b> back to walking","hint.hunt":"<b>Mouse</b> or <b>arrows</b> look around &nbsp; <b>WASD</b> move &nbsp; <b>Space</b> jump; against a wall you cling and climb &nbsp; <b>C</b> lie down to look underneath (or let go) &nbsp; <b>Shift</b> run &nbsp; <b>Click</b> shoot","hint.walkTouch":"<b>Joystick</b> on the left to move &nbsp; <b>Drag on the right</b> to look &nbsp; <b>Cling</b> next to any object or wall, joystick down to descend","hint.paintTouch":"<b>Drag on the body</b> to paint &nbsp; <b>Drag outside</b> to turn the view &nbsp; <b>Walk</b> to move again","hint.huntTouch":"<b>Joystick</b> on the left to move &nbsp; <b>Drag on the right</b> to look &nbsp; <b>Shoot</b> to fire &nbsp; <b>Lie down</b> to look underneath","touch.shoot":"Shoot","touch.jump":"Jump","touch.prone":"Lie down","touch.cling":"Cling","pause.title":"Paused","pause.resume":"Resume","pause.round":"Restart this match","pause.all":"Restart everything","pause.menu":"Main menu","pause.home":"Back to homepage","pause.sure":"Sure? Tap again","pause.tip":"The clock is stopped. Esc or P to resume. \u201CRestart this match\u201D redoes only this turn, \u201CRestart everything\u201D clears the scores and starts from the first turn.","touch.paint":"Paint","touch.done":"Done","audio.on":"Audio on","audio.off":"Audio off","audio.tap":"Tap for sound","phone.title":"Camo Clash is not for smartphones","phone.text":"It needs a big screen: play it on a computer, or on a tablet held in landscape.","rotate.title":"Turn your tablet to landscape","rotate.text":"Camo Clash is played with the screen in landscape.","theme.library":"Enchanted Library","theme.arcade":"Neon Arcade","theme.candy":"Candy Factory","theme.temple":"Lost Temple","theme.gothic":"Gothic Manor","theme.xmas":"Christmas Village","theme.easter":"Easter Meadow","theme.museum":"Masterpiece Museum","theme.jungle":"Mystery Jungle","theme.freeze":"Freeze Frame","theme.zen":"Japanese Garden"},fr:{"menu.sub":"Peins-toi pour dispara\xEEtre dans la pi\xE8ce. Puis trouve les autres.","menu.devices":"Pour ordinateur et tablette (en paysage). Pas pour smartphone.","menu.add":"Ajouter un joueur","menu.count":"de 3 \xE0 8 joueurs, sur le m\xEAme \xE9cran","menu.map":"Carte","menu.mapRandom":"Al\xE9atoire : 4 cartes diff\xE9rentes","menu.hidetime":"Temps pour se cacher","menu.play":"Jouer","menu.rule1":"\xC0 chaque manche, un joueur est le chasseur, les autres se cachent \xE0 tour de r\xF4le.","menu.rule2":"Marche, choisis un endroit, puis peins ton corps avec le pinceau et la pipette.","menu.rule3":"Le chasseur a un temps et un nombre de tirs limit\xE9s.","menu.inspired":"Inspir\xE9 de <b>Meccha Chameleon</b>. Le code, les graphismes et les sons de Camo Clash sont enti\xE8rement les n\xF4tres.","menu.home":"Retour \xE0 l'accueil","menu.lang":"Langue","menu.remove":"Retirer","player.default":"Joueur {n}",sec:"s","intro.round":"Manche {n} sur {m}","intro.hunter":"Chasseur :","intro.hiders":"Les autres se cachent un par un, <b>{s}</b> secondes chacun.",next:"Suivant","ho.hideKicker":"Cachette {k} sur {n}","ho.hideText":"Passe les commandes \xE0 <b>{name}</b>.<br>Tous les autres, <b>{hunter}</b> compris : tournez-vous, ne regardez pas l'\xE9cran !","ho.hideInfo":"Tu as <b>{s} secondes</b> : marche, choisis un endroit, appuie sur <b>F</b>, choisis la pose et peins-toi pour dispara\xEEtre dans la pi\xE8ce.","ho.hideInfoTouch":"Tu as <b>{s} secondes</b> : marche, choisis un endroit, touche <b>Peindre</b>, choisis la pose et peins-toi pour dispara\xEEtre dans la pi\xE8ce.","ho.hideBtn":"Je suis {name}, go !","ho.huntKicker":"Phase de chasse","ho.huntText":"<b>{name}</b> est le chasseur. Tous les autres sont cach\xE9s dans la pi\xE8ce.","ho.huntInfo":"Tu as <b>{time}</b> et <b>{tries} tirs</b> pour trouver <b>{n}</b> joueurs cach\xE9s. Bouge la souris pour regarder autour de toi, clique pour tirer.","ho.huntInfoTouch":"Tu as <b>{time}</b> et <b>{tries} tirs</b> pour trouver <b>{n}</b> joueurs cach\xE9s. Joystick \xE0 gauche pour avancer, glisse \xE0 droite pour regarder, bouton Tirer pour tirer.","ho.huntBtn":"\xC0 la chasse !","hud.hiding":"{name} se cache","hud.hunting":"{name} chasse","hud.found":"Trouv\xE9s","hud.shots":"Tirs","banner.time":"Temps \xE9coul\xE9 !","banner.tries":"Plus de tirs !","banner.all":"Tous trouv\xE9s !","toast.found":"Trouv\xE9 : {name} !","toast.copied":"Couleur copi\xE9e {hex}","toast.nolock":"Souris non verrouillable : glisse avec le bouton gauche pour regarder (ou utilise les fl\xE8ches)",lockhint:"Clique pour reprendre le contr\xF4le","rv.was":"\xC9tait cach\xE9 ici","rv.count":"{i} sur {n} non trouv\xE9s","rv.scores":"Voir les scores","re.title":"Manche {n} termin\xE9e","re.player":"Joueur","re.role":"R\xF4le","re.result":"R\xE9sultat","re.round":"Manche","re.total":"Total","re.hider":"Cach\xE9","re.hunter":"Chasseur","re.foundAt":"trouv\xE9 apr\xE8s {s} s","re.never":"jamais trouv\xE9","re.huntRes":"{f} sur {n} trouv\xE9s","re.end":"Terminer la partie","re.next":"Manche suivante","re.final":"Classement final","fin.winner":"Vainqueur","fin.again":"Nouvelle partie","tool.brush":"Pinceau","tool.drop":"Pipette","tool.bucket":"Remplir","tool.size":"Taille","tool.auto":"Couleur auto","tool.zoom":"Zoom","tool.undo":"Annuler","tool.reset":"Effacer","tool.walk":"Marcher","tool.done":"Termin\xE9","tool.swatch":"Couleur actuelle","pose.label":"Pose","pose.stand":"Debout","pose.tee":"Bras \xE9cart\xE9s","pose.up":"Bras en l'air","pose.star":"\xC9toile","pose.wave":"Salut","pose.bow":"R\xE9v\xE9rence","pose.ball":"En boule","pose.sit":"Assis","pose.lie":"Allong\xE9","pose.prone":"Sur le ventre","pose.rotate":"Tourner","hint.walk":"<b>Souris</b> ou <b>fl\xE8ches</b> pour regarder &nbsp; <b>WASD</b> avancer &nbsp; <b>Espace</b> sauter ou monter dessus &nbsp; <b>E</b> t\u2019accrocher \xE0 n\u2019importe quel objet ou mur (encore pour l\xE2cher), <b>S</b> descendre &nbsp; <b>Maj</b> courir &nbsp; <b>F</b> te peindre &nbsp; <b>Entr\xE9e</b> termin\xE9","hint.paint":"<b>Glisse sur le corps</b> pour peindre &nbsp; <b>Glisse \xE0 c\xF4t\xE9</b> pour tourner la vue &nbsp; <b>Molette</b> zoom &nbsp; <b>Alt</b> ou <b>clic droit</b> pipette &nbsp; <b>B</b> pinceau &nbsp; <b>Q/E</b> tourner &nbsp; <b>R</b> pose &nbsp; <b>F</b> ou <b>\xC9chap</b> reprendre la marche","hint.hunt":"<b>Souris</b> ou <b>fl\xE8ches</b> pour regarder &nbsp; <b>WASD</b> avancer &nbsp; <b>Espace</b> sauter; contre un mur tu t\u2019accroches et grimpes &nbsp; <b>C</b> t\u2019allonger pour regarder dessous (ou l\xE2cher) &nbsp; <b>Maj</b> courir &nbsp; <b>Clic</b> tirer","hint.walkTouch":"<b>Joystick</b> \xE0 gauche pour avancer &nbsp; <b>Glisse \xE0 droite</b> pour regarder &nbsp; <b>Accroche</b> pr\xE8s de n\u2019importe quel objet ou mur, joystick vers le bas pour descendre","hint.paintTouch":"<b>Glisse sur le corps</b> pour peindre &nbsp; <b>Glisse \xE0 c\xF4t\xE9</b> pour tourner la vue &nbsp; <b>Marcher</b> pour bouger encore","hint.huntTouch":"<b>Joystick</b> \xE0 gauche pour avancer &nbsp; <b>Glisse \xE0 droite</b> pour regarder &nbsp; <b>Tirer</b> pour tirer &nbsp; <b>Allonge-toi</b> pour regarder dessous","touch.shoot":"Tirer","touch.jump":"Saut","touch.prone":"Allonge-toi","touch.cling":"Accroche","pause.title":"Pause","pause.resume":"Reprendre","pause.round":"Recommencer ce match","pause.all":"Tout recommencer","pause.menu":"Menu principal","pause.home":"Retour \xE0 l\u2019accueil","pause.sure":"S\xFBr ? Touche encore","pause.tip":"Le temps est arr\xEAt\xE9. \xC9chap ou P pour reprendre. \xAB Recommencer ce match \xBB refait seulement ce tour, \xAB Tout recommencer \xBB remet les scores \xE0 z\xE9ro et repart du premier tour.","touch.paint":"Peindre","touch.done":"Termin\xE9","audio.on":"Son activ\xE9","audio.off":"Son coup\xE9","audio.tap":"Touche pour le son","phone.title":"Camo Clash n'est pas pour smartphone","phone.text":"Il faut un grand \xE9cran : joue sur ordinateur, ou sur tablette tenue en paysage.","rotate.title":"Mets la tablette en paysage","rotate.text":"Camo Clash se joue avec l'\xE9cran en paysage.","theme.library":"Biblioth\xE8que Enchant\xE9e","theme.arcade":"Salle d'Arcade N\xE9on","theme.candy":"Usine de Bonbons","theme.temple":"Temple Perdu","theme.gothic":"Manoir Gothique","theme.xmas":"Village de No\xEBl","theme.easter":"Prairie de P\xE2ques","theme.museum":"Mus\xE9e des Chefs-d\u2019\u0153uvre","theme.jungle":"Jungle Myst\xE9rieuse","theme.freeze":"Arr\xEAt sur Image","theme.zen":"Jardin Japonais"}},ff="ffr-language",gs="it";try{let n=localStorage.getItem(ff);n&&ao[n]&&(gs=n)}catch{}function pf(n){if(ao[n]){gs=n;try{localStorage.setItem(ff,n)}catch{}document.documentElement.lang=n}}function qe(n,e){let t=ao[gs]&&ao[gs][n]||ao.it[n]||n;if(e)for(let i in e)t=t.split("{"+i+"}").join(e[i]);return t}function Rl(){document.documentElement.lang=gs,document.querySelectorAll("[data-i18n]").forEach(n=>{n.textContent=qe(n.dataset.i18n)}),document.querySelectorAll("[data-i18n-html]").forEach(n=>{n.innerHTML=qe(n.dataset.i18nHtml)}),document.querySelectorAll("[data-i18n-title]").forEach(n=>{n.title=qe(n.dataset.i18nTitle)})}var wn=1024,xs=256,lo=2,Kn=252,co=.9,Li=Math.PI,dy=[["head","sph",[.075],2*Li*.075,Li*.075],["torso","cap",[.06,.22],2*Li*.06,.34],["aL","cap",[.03,.24],2*Li*.03,.3],["aR","cap",[.03,.24],2*Li*.03,.3],["lL","cap",[.042,.34],2*Li*.042,.424],["lR","cap",[.042,.34],2*Li*.042,.424]],fy={head:["sph",[.14]],torso:["cap",[.15,.2]],aL:["cap",[.09,.2]],aR:["cap",[.09,.2]],lL:["cap",[.1,.3]],lR:["cap",[.1,.3]]},mf={stand:{n:"Dritto",shR:[0,.12],shL:[0,-.12],hpR:[0,.04],hpL:[0,-.04],pitch:0},tee:{n:"Braccia aperte",shR:[0,1.5],shL:[0,-1.5],hpR:[0,.1],hpL:[0,-.1],pitch:0},up:{n:"Braccia su",shR:[0,2.9],shL:[0,-2.9],hpR:[0,.03],hpL:[0,-.03],pitch:0},star:{n:"Stella",shR:[0,2.3],shL:[0,-2.3],hpR:[0,.55],hpL:[0,-.55],pitch:0},wave:{n:"Saluto",shR:[0,2.9],shL:[0,-.12],hpR:[0,.04],hpL:[0,-.04],pitch:0},bow:{n:"Inchino",shR:[1.2,.1],shL:[1.2,-.1],hpR:[1.25,.04],hpL:[1.25,-.04],pitch:-1.25},ball:{n:"Pallina",shR:[1.8,.1],shL:[1.8,-.1],hpR:[2.3,.08],hpL:[2.3,-.08],pitch:-1},sit:{n:"Seduto",shR:[.4,.2],shL:[.4,-.2],hpR:[1.55,.1],hpL:[1.55,-.1],pitch:0},lie:{n:"Disteso",shR:[0,.15],shL:[0,-.15],hpR:[0,.04],hpL:[0,-.04],pitch:Li/2},prone:{n:"A pancia",shR:[0,.15],shL:[0,-.15],hpR:[0,.04],hpL:[0,-.04],pitch:-Li/2}},ho=Object.keys(mf);function py(n,e){return n==="sph"?new In(e[0],18,14):new Ks(e[0],e[1],5,14)}function my(n,e,t){let i=n.attributes.uv;for(let s=0;s<i.count;s++){let r=i.getX(s),o=i.getY(s);i.setXY(s,(e*xs+lo+r*Kn)/wn,1-(t*xs+lo+(1-o)*Kn)/wn)}}var gy=new Ft({visible:!1}),Sh=new V;function wh(n="#f4f4f4"){let e=document.createElement("canvas");e.width=e.height=wn;let t=e.getContext("2d");t.fillStyle=n,t.fillRect(0,0,wn,wn);let i=new Ai(e);i.generateMipmaps=!1,i.minFilter=cn,i.anisotropy=1;let s=new Ft({map:i}),r=new Vt,o=new Vt;o.scale.setScalar(co),r.add(o);let a=new Vt;a.position.set(0,.5,0),o.add(a);let l={},c=[],h=[];dy.forEach(([I,M,P,T,g],S)=>{let C=py(M,P);my(C,S%4,Math.floor(S/4));let E=new lt(C,s);E.userData={part:I,C:T,L:g};let L=fy[I],D=new lt(L[0]==="sph"?new In(L[1][0],8,6):new Ks(L[1][0],L[1][1],3,8),gy);D.userData={proxyOf:I},E.add(D),l[I]=E,c.push(E),h.push(D)});let u=(I,M,P,T)=>{let g=new Vt;return g.position.set(M,P,T),I.add(g),g},d=(I,M,P,T,g)=>{l[M].position.set(P,T,g),I.add(l[M])};d(a,"torso",0,.17,0);let f=u(a,0,.33,0);d(f,"head",0,.07,0);let x=u(a,-.085,.29,0),v=u(a,.085,.29,0);d(x,"aL",0,-.15,0),d(v,"aR",0,-.15,0);let m=u(a,-.045,0,0),p=u(a,.045,0,0);d(m,"lL",0,-.212,0),d(p,"lR",0,-.212,0);let b={root:r,rig:o,body:a,joints:{shL:x,shR:v,hpL:m,hpR:p,neck:f},parts:l,meshes:c,proxies:h,canvas:e,ctx:t,tex:i,mat:s,halo:[],label:null,pose:"stand",yaw:void 0,baseY:0,animating:!1,eyes:[]};return di(b,"stand"),i.needsUpdate=!0,b}function Th(n){n.tex.needsUpdate=!0}function di(n,e){let t=mf[e];if(!t)return;n.pose=e,n.animating=!1;let i=n.joints;i.shR.rotation.set(t.shR[0],0,t.shR[1]),i.shL.rotation.set(t.shL[0],0,t.shL[1]),i.hpR.rotation.set(t.hpR[0],0,t.hpR[1]),i.hpL.rotation.set(t.hpL[0],0,t.hpL[1]),i.neck.rotation.set(0,0,0),n.body.rotation.set(t.pitch,0,0),n.gun&&(n.gun.visible=!1),n.rig.position.y=0,n.root.updateMatrixWorld(!0);let s=new gt().copy(n.root.matrixWorld).invert(),r=1/0;for(let o of n.meshes){let a=o.geometry.attributes.position,l=new gt().multiplyMatrices(s,o.matrixWorld);for(let c=0;c<a.count;c+=2)Sh.fromBufferAttribute(a,c).applyMatrix4(l),Sh.y<r&&(r=Sh.y)}n.rig.position.y=-r,n.baseY=-r,n.root.updateMatrixWorld(!0)}function cr(n,e,t,i,s=0){let r=n.joints;i==="hunter"&&Pl(n,s),n.animating=!0;let o=e*(7+t*5),a=Math.sin(o),l=Math.cos(o);if(i==="climb"){let h=e*9;r.shR.rotation.set(2.9+Math.sin(h)*.35,0,.35),r.shL.rotation.set(2.9-Math.sin(h)*.35,0,-.35),r.hpR.rotation.set(Math.sin(h+1.6)*.8,0,.2),r.hpL.rotation.set(-Math.sin(h+1.6)*.8,0,-.2),n.body.rotation.set(.15,0,Math.sin(h)*.12),r.neck.rotation.set(.3,0,0),n.rig.position.y=n.baseY;return}let c=Math.min(1,t*1.4);r.hpR.rotation.set(a*1.25*c,0,.12+(.28+.25*Math.max(0,l))*c),r.hpL.rotation.set(-a*1.25*c,0,-.12-(.28+.25*Math.max(0,-l))*c),i==="hider"&&(r.shR.rotation.set(Math.sin(o*.9+2)*2.6*c,0,.5+.9*c+Math.sin(o*.5)*.5*c),r.shL.rotation.set(Math.sin(o*1.1)*2.6*c,0,-.5-.9*c-Math.cos(o*.5)*.5*c)),n.body.rotation.set(-.4*c,Math.sin(o*.5)*.35*c,a*.28*c),r.neck.rotation.set(Math.sin(o*2)*.2*c,0,Math.sin(o*.5+1)*.5*c),n.rig.position.y=n.baseY+(Math.abs(a)*.13+.04*Math.sin(o*2))*c}function xy(n){let e=new Vt;e.position.set(0,.29,0),n.body.add(e);let t=new Ft({color:2303534}),i=new Ft({color:4870238}),s=new Ft({color:9067051}),r=new Ft({color:16756782}),o=(l,c,h,u,d,f,x)=>{let v=new lt(new oi(l,c,h),u);return v.position.set(d,f,x),e.add(v),v};o(.034,.045,.46,t,0,-.09,-.3),o(.05,.06,.18,i,0,-.09,-.12),o(.04,.085,.14,s,0,-.105,.03),o(.03,.09,.04,t,0,-.16,-.14),o(.014,.03,.014,r,0,-.055,-.5);let a=new $t;return a.position.set(0,-.09,-.54),e.add(a),n.gun=e,n.muzzle=a,e.visible=!0,n}function Pl(n,e){let t=n.joints;t.shR.rotation.set(1.45+e*.9,0,-.28),t.shL.rotation.set(1.45+e*.9,0,.28),n.gun&&(n.gun.visible=!0,n.gun.rotation.set(e*.9,0,0))}function gf(n){let e=wh(n),t=e.ctx;t.fillStyle="rgba(0,0,0,0.28)";for(let i=0;i<16;i++)t.fillRect(0,i*64,wn,10);return e.tex.needsUpdate=!0,xy(e),Pl(e,0),e}function Eh(n,e){if(n.halo.length){n.halo.forEach(i=>{i.visible=!0,i.material.color.setHex(e)});return}let t=new Ft({color:e,side:Kt,fog:!1});for(let i of n.meshes){let s=new lt(i.geometry,t);s.scale.setScalar(1.45),i.add(s),n.halo.push(s)}n.haloMat=t,n.halo.forEach(i=>{i.material=t})}function xf(n){n.halo.forEach(e=>{e.visible=!1})}it.enabled=!1;var j=n=>document.querySelector(n),Ot=(n,e,t)=>Math.max(e,Math.min(t,n)),Lf=(n,e)=>n+Math.random()*(e-n),Ih=n=>{for(let e=n.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[n[e],n[t]]=[n[t],n[e]]}return n},qt=j("#c"),fi=new vl({canvas:qt,antialias:!0});fi.outputColorSpace=hs;fi.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));var Yt=new Ir,Mt=new vn(78,1,.05,160);Mt.rotation.order="YXZ";function Uf(){fi.setSize(window.innerWidth,window.innerHeight,!1),Mt.aspect=window.innerWidth/window.innerHeight,Mt.updateProjectionMatrix()}window.addEventListener("resize",Uf);Uf();var Je=null,mi=null,fo=null,ur=null,Fl=null,ys=!1;function vo(){if(!Je)try{Je=new(window.AudioContext||window.webkitAudioContext);let n=Je.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=6,n.connect(Je.destination),mi=Je.createGain(),mi.gain.value=ys?0:1,mi.connect(n),fo=Je.createGain(),fo.gain.value=1.7,fo.connect(mi),ur=Je.createGain(),ur.gain.value=1.5,ur.connect(mi),Je.onstatechange=Hl,Fl=Je.createBuffer(1,Je.sampleRate,Je.sampleRate);let e=Fl.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}catch{return Je=null,null}return Je.state!=="running"&&Je.resume(),Je}function Ll(n,e,t,i,s=0,r=null,o=0){let a=vo();if(!a)return;let l=a.currentTime+s+.01,c=a.createOscillator(),h=a.createGain();c.type=t,c.frequency.setValueAtTime(n,l),o&&c.frequency.exponentialRampToValueAtTime(o,l+e),h.gain.setValueAtTime(i,l),h.gain.exponentialRampToValueAtTime(1e-4,l+e),c.connect(h),h.connect(r||fo),c.start(l),c.stop(l+e+.03)}function _y(n,e,t,i,s=0,r=null){let o=vo();if(!o)return;let a=o.currentTime+s+.01,l=o.createBufferSource();l.buffer=Fl,l.loop=!0;let c=o.createBiquadFilter();c.type=t,c.frequency.value=i;let h=o.createGain();h.gain.setValueAtTime(e,a),h.gain.exponentialRampToValueAtTime(1e-4,a+n),l.connect(c),c.connect(h),h.connect(r||fo),l.start(a),l.stop(a+n+.03)}function jn(n,e=.12,t="sine",i=.1,s=0){Ll(n,e,t,i*2.6,s)}var Pt={hit(){[523,659,784,1047].forEach((n,e)=>jn(n,.16,"triangle",.14,e*.07))},miss(){jn(150,.25,"sawtooth",.1)},tick(){jn(880,.07,"square",.06)},end(){[392,330,262].forEach((n,e)=>jn(n,.25,"triangle",.14,e*.14))},ok(){jn(660,.1,"triangle",.1),jn(990,.12,"triangle",.1,.08)},click(){jn(440,.06,"square",.05)},paint(){jn(300+Math.random()*40,.04,"sine",.03)},pick(){jn(1200,.09,"sine",.09)},shot(){_y(.22,.9,"lowpass",1800),Ll(220,.18,"sawtooth",.45,0,null,55)},jump(){Ll(300,.14,"sine",.18,0,null,620)},cling(){Ll(180,.09,"sine",.2,0,null,120),jn(740,.05,"triangle",.05,.03)}},en={on:!1,step:0,next:0,tempo:116,timer:0},yy=[[45,[0,3,7]],[41,[0,4,7]],[48,[0,4,7]],[43,[0,4,7]]],vy=[0,3,5,7,10],by=n=>440*Math.pow(2,(n-69)/12);function My(n,e){let t=Je,i=n%16,s=Math.floor(n/16)%4,[r,o]=yy[s],a=(h,u,d,f,x)=>{let v=t.createOscillator(),m=t.createGain();v.type=d,v.frequency.setValueAtTime(by(h),e),m.gain.setValueAtTime(f,e),m.gain.exponentialRampToValueAtTime(1e-4,e+u),v.connect(m),m.connect(ur),v.start(e),v.stop(e+u+.02)};(i%4===0||i===10||i===14)&&a(r+(i===10?12:0),.22,"triangle",.34);let l=[0,1,2,1,2,1,0,1][i%8];if(a(r+24+o[l%3]+(i%8>4?12:0),.1,"square",.07),(i%4===2||s%2===1&&i%8===5)&&a(69+vy[(n*3+s*2)%5]+(n>>3)%2*12,.2,"triangle",.13),i%4===0){let h=t.createOscillator(),u=t.createGain();h.frequency.setValueAtTime(150,e),h.frequency.exponentialRampToValueAtTime(40,e+.14),u.gain.setValueAtTime(.7,e),u.gain.exponentialRampToValueAtTime(1e-4,e+.16),h.connect(u),u.connect(ur),h.start(e),h.stop(e+.2)}let c=(h,u,d)=>{let f=t.createBufferSource();f.buffer=Fl;let x=t.createBiquadFilter();x.type="highpass",x.frequency.value=d;let v=t.createGain();v.gain.setValueAtTime(u,e),v.gain.exponentialRampToValueAtTime(1e-4,e+h),f.connect(x),x.connect(v),v.connect(ur),f.start(e,Math.random()),f.stop(e+h+.02)};i%2===0&&c(.04,.16,7e3),(i===4||i===12)&&c(.14,.3,1800)}function Sy(){if(!Je||ys){Je&&(en.next=Math.max(en.next,Je.currentTime));return}for(;en.next<Je.currentTime+.3;)en.next<Je.currentTime&&(en.next=Je.currentTime+.02),My(en.step++,en.next),en.next+=60/en.tempo/4}function wy(){en.on||!vo()||(en.on=!0,en.next=Je.currentTime+.1,en.timer=setInterval(Sy,90))}function Hl(){let n=j("#mute");n&&(n.textContent=qe(ys?"audio.off":Je&&Je.state==="running"?"audio.on":"audio.tap"))}function Ty(){if(Je&&Je.state==="running"&&en.on&&Je.kicked)return;try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}let n=vo();if(wy(),n&&!n.kicked)try{let e=n.createBufferSource();e.buffer=n.createBuffer(1,1,22050),e.connect(n.destination),e.start(0),n.kicked=!0}catch{}Hl()}for(let n of["pointerdown","pointerup","touchend","click","keydown"])window.addEventListener(n,Ty,{capture:!0});document.addEventListener("visibilitychange",()=>{!document.hidden&&Je&&Je.state!=="running"&&!B.paused&&Je.resume()});var Ff=["#ff4f7b","#35e0ff","#ffd23f","#7cff6b","#b78bff","#ff9a3c","#4fffd0","#ff6bd6"],B={phase:"menu",names:["","",""],hideTime:60,paused:!1,players:[],mapChoice:"",round:0,themeQueue:[],lastTheme:null,rd:null};try{let n=JSON.parse(localStorage.getItem("camoclash")||"null");n&&(Array.isArray(n.names)&&n.names.length>=3&&(B.names=n.names.slice(0,8)),n.hideTime&&(B.hideTime=n.hideTime))}catch{}var kt=null,hr={x:0,z:0,yaw:0};function Ey(n){if(!n)return;Yt.remove(n.group);let e=new Set;n.group.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(Array.isArray(t.material)?t.material:[t.material]).forEach(i=>e.add(i))}),e.forEach(t=>{t.map&&t.map.dispose(),t.dispose()}),df()}function Oh(n){Ey(kt),kt=n,Yt.add(n.group),Yt.background=new Ke(n.light.bg),Yt.fog=new Pr(n.light.fog,8,n.light.fogFar)}var St=.09,Bh=1.2,zh=.65,Oi=1,Dh=1,Of=5.9,Et=.001,Bf=2;function kh(n){Oi=n?Bf:1,St=n?.2:.09,Bh=n?1.8:1.2,zh=n?.55:.65,kf=n?3.2:1.9,Dh=n?1.2:1,Of=n?6.4:5.9}var A={pos:new V,vy:0,yaw:0,pitch:0,onGround:!1,crouch:!1,eye:1.05,mantle:null,vx:0,vz:0,climbing:!1,climbT:0,cling:null,pop:0},vt={},xo=!1,Qn=!1,dr=window.matchMedia&&window.matchMedia("(pointer:coarse)").matches,Ay=dr&&Math.min(window.screen.width,window.screen.height)<600;dr&&(Qn=!0,document.body.classList.add("touch"));var Tt={id:null,ox:0,oy:0,x:0,y:0,mag:0};function Hh(){return A.crouch?zh:Bh}function Gh(n,e,t,i){for(let s of kt.colliders)if(n+St>s.minX+Et&&n-St<s.maxX-Et&&t+St>s.minZ+Et&&t-St<s.maxZ-Et&&e+i>s.minY+Et&&e<s.maxY-Et)return s;return null}function _f(n,e){return Gh(n,0,e,Bh)}function zf(){return Gh(A.pos.x,A.pos.y,A.pos.z,Hh())}function Il(n,e){if(e===0)return;A.pos[n]+=e;let t=Hh();for(let i of kt.colliders)A.pos.x+St>i.minX+Et&&A.pos.x-St<i.maxX-Et&&A.pos.z+St>i.minZ+Et&&A.pos.z-St<i.maxZ-Et&&A.pos.y+t>i.minY+Et&&A.pos.y<i.maxY-Et&&(n==="x"?A.pos.x=e>0?i.minX-St-Et:i.maxX+St+Et:A.pos.z=e>0?i.minZ-St-Et:i.maxZ+St+Et)}var kf=1.9;function yf(n,e){let t=n!==void 0?n:-Math.sin(A.yaw),i=e!==void 0?e:-Math.cos(A.yaw);for(let s of[St+.03,St+.16,St+.45]){let r=A.pos.x+t*s,o=A.pos.z+i*s;for(let a of kt.colliders)if(!(r<a.minX||r>a.maxX||o<a.minZ||o>a.maxZ)&&!(a.maxY<A.pos.y+.3*Oi||a.minY>A.pos.y+.9*Oi)){if(n===void 0){let l=A.pos.x<a.minX?a.minX-A.pos.x:A.pos.x>a.maxX?A.pos.x-a.maxX:0,c=A.pos.z<a.minZ?a.minZ-A.pos.z:A.pos.z>a.maxZ?A.pos.z-a.maxZ:0;if(l>0||c>0)return l>=c?{c:a,px:r,pz:o,fx:A.pos.x<a.minX?1:-1,fz:0}:{c:a,px:r,pz:o,fx:0,fz:A.pos.z<a.minZ?1:-1}}return{c:a,px:r,pz:o,fx:t,fz:i}}}return null}function Cy(n){let e=-Math.sin(A.yaw),t=-Math.cos(A.yaw),i=A.pos.y+.3*Oi,s=A.pos.y+.9*Oi,r=null,o=1e9;for(let a of kt.colliders){if(a.maxY<i||a.minY>s)continue;let l=A.pos.x<a.minX?a.minX-A.pos.x:A.pos.x>a.maxX?A.pos.x-a.maxX:0,c=A.pos.z<a.minZ?a.minZ-A.pos.z:A.pos.z>a.maxZ?A.pos.z-a.maxZ:0;if(l===0&&c===0||Math.min(l,c)>St*.6)continue;let h=Math.max(l,c)-St;if(h>n)continue;let u=l>=c?A.pos.x<a.minX?1:-1:0,d=l>=c?0:A.pos.z<a.minZ?1:-1,f=h-.2*(u*e+d*t);f<o&&(o=f,r={c:a,nx:u,nz:d})}return r}function Ry(){if(A.mantle)return!1;let n=Cy(.8*Oi);if(!n)return!1;let e=A.pos.x,t=A.pos.z,{c:i,nx:s,nz:r}=n;return s?A.pos.x=(s>0?i.minX:i.maxX)-s*(St+Et*2):A.pos.z=(r>0?i.minZ:i.maxZ)-r*(St+Et*2),zf()?(A.pos.x=e,A.pos.z=t,!1):(A.cling={nx:s,nz:r,moving:!1},A.vy=0,A.climbing=!0,A.onGround=!1,A.crouch=!1,!0)}function Hf(){if(A.cling){A.cling=null,A.vy=0;return}Ry()}function vf(n){let{c:e,px:t,pz:i,fx:s,fz:r}=n,o=e.maxY-A.pos.y;if(o>kf)return!1;let a=t+s*.32,l=i+r*.32;return a=e.maxX-e.minX<.5?(e.minX+e.maxX)/2:Ot(a,e.minX+.22,e.maxX-.22),l=e.maxZ-e.minZ<.5?(e.minZ+e.maxZ)/2:Ot(l,e.minZ+.22,e.maxZ-.22),Gh(a,e.maxY+.01,l,zh+.05)?!1:(A.mantle={t:0,dur:.38+o*.08,from:A.pos.clone(),to:new V(a,e.maxY,l)},A.vy=0,A.climbing=!1,!0)}function Nh(n){if(vt.ArrowLeft&&(A.yaw+=1.9*n),vt.ArrowRight&&(A.yaw-=1.9*n),vt.ArrowUp&&(A.pitch=Ot(A.pitch+1.4*n,-1.2,1.2)),vt.ArrowDown&&(A.pitch=Ot(A.pitch-1.4*n,-1.2,1.2)),A.vx=0,A.vz=0,A.climbing=!1,A.mantle){let i=A.mantle;i.t+=n;let s=Math.min(1,i.t/i.dur),r=s*s*(3-2*s);A.pos.lerpVectors(i.from,i.to,r),A.pos.y+=Math.sin(s*Math.PI)*.25,s>=1&&(A.mantle=null,A.pos.copy(i.to),A.vy=0,A.onGround=!0)}else{let i=(vt.KeyW?1:0)-(vt.KeyS?1:0),s=(vt.KeyD?1:0)-(vt.KeyA?1:0),r=(A.crouch?1.9:vt.ShiftLeft||vt.ShiftRight?6.2:3.9)*Dh;Tt.mag>.12&&(i=Tt.y,s=Tt.x,r=(A.crouch?1.9:Tt.mag>.92?6.2:3.9*Ot(Tt.mag/.7,.35,1))*Dh);let o=0,a=0;if(i||s){let h=Math.hypot(i,s),u=Math.sin(A.yaw),d=Math.cos(A.yaw);o=(-u*i+d*s)/h*r,a=(-d*i-u*s)/h*r}let l=A.pos.x,c=A.pos.z;if(A.cling){let h=A.cling,u=yf(h.nx,h.nz),d=(vt.KeyW?1:0)-(vt.KeyS?1:0)+(vt.Space?1:0),f=(vt.KeyD?1:0)-(vt.KeyA?1:0);if(Tt.mag>.12&&(d=Tt.y*1.4,f=Tt.x),d=Ot(d,-1,1),!u)A.cling=null;else if(d>0&&vf(u))A.cling=null;else{let x=-h.nz,v=h.nx,m=Math.cos(A.yaw),p=Math.sin(A.yaw),b=f*Ot((m*x-p*v)*2,-1,1)*2.3;Il("x",x*b*n),Il("z",v*b*n),A.vy=d*2.8,A.climbing=!0,A.onGround=!1,h.moving=d!==0||Math.abs(b)>.05,h.down=d<0,A.vx=0,A.vz=0}}else if(Il("x",o*n),Il("z",a*n),A.vx=(A.pos.x-l)/n,A.vz=(A.pos.z-c)/n,vt.Space&&!A.crouch){let h=yf();h&&vf(h)||(h&&(!A.onGround||h.c.maxY-A.pos.y>1*Oi)?(A.cling={nx:h.fx,nz:h.fz,moving:!0},A.vy=2.8,A.climbing=!0,A.onGround=!1):A.onGround&&(A.vy=Of,A.onGround=!1,Pt.jump()))}if(!A.mantle){A.climbing||(A.vy-=16*n),A.pos.y+=A.vy*n,A.onGround=!1;let h=Hh();A.pos.y<=0&&(A.pos.y=0,A.vy=0,A.onGround=!0);for(let u of kt.colliders)A.pos.x+St>u.minX+Et&&A.pos.x-St<u.maxX-Et&&A.pos.z+St>u.minZ+Et&&A.pos.z-St<u.maxZ-Et&&A.pos.y+h>u.minY+Et&&A.pos.y<u.maxY-Et&&(A.vy<=0?(A.pos.y=u.maxY,A.vy=0,A.onGround=!0):(A.pos.y=u.minY-h,A.vy=0));A.onGround&&A.cling&&A.cling.down&&(A.cling=null)}}let e=kt.bounds,t=.2+St+Et;A.pos.x=Ot(A.pos.x,t,e.maxX+.4-t),A.pos.z=Ot(A.pos.z,t,e.maxZ+.4-t),Py()}var uo=new V,_s=new V;function Py(){let n=Math.cos(A.yaw),e=Math.sin(A.yaw),t=Math.cos(A.pitch),i=Math.sin(A.pitch),s=-e*t,r=i,o=-n*t,a=B.phase==="hunt";if(a){Mt.position.set(A.pos.x,A.pos.y+(A.crouch?.45:1.6),A.pos.z),Mt.rotation.set(A.pitch,A.yaw,0);return}let l=a?A.crouch?2.3:3.1:2.5,c=a?.8:0;uo.set(A.pos.x,A.pos.y+(a?A.crouch?.55:1.75:.75),A.pos.z),_s.set(-s*l+n*c,-r*l+(a?.35:.2),-o*l-e*c);let h=_s.length();_s.multiplyScalar(1/h),Xt.set(uo,_s),Xt.far=h+.3;let u=Xt.intersectObjects(kt.solids,!1)[0];Xt.far=1/0;let d=u?Ot(u.distance-.25,.15,h):h;Mt.position.set(uo.x+_s.x*d,Math.max(.2,uo.y+_s.y*d),uo.z+_s.z*d),Mt.rotation.set(A.pitch,A.yaw,0)}function Iy(n,e){let t=(e-n)%(Math.PI*2);return t>Math.PI&&(t-=Math.PI*2),t<-Math.PI&&(t+=Math.PI*2),t}var Ui=0,bf=.18,Ol=!1;function Dy(n,e){let t=!!A.cling;if(t&&!Ol&&(A.pop=bf,Pt.cling()),Ol=t,A.pop>0){A.pop=Math.max(0,A.pop-e);let i=1-A.pop/bf-1,s=1+2.70158*i*i*i+1.70158*i*i;n.root.scale.set(1.25+(1-1.25)*s,.8+(1-.8)*s,1.25+(1-1.25)*s)}else(n.root.scale.x!==1||n.root.scale.y!==1)&&n.root.scale.set(1,1,1)}function Lh(n){let e=B.rd,t,i;if(B.phase==="hunt")t=e.hunterAv,i="hunter";else if(B.phase==="hide"&&e.mode==="walk")t=e.cur.av,i="hider";else return;if(Dy(t,n),A.cling){t.yaw=zl(),vs(t,Bl(),t.yaw),A.cling.moving&&(Ui+=n),cr(t,Ui,1,"climb");return}let s=Math.hypot(A.vx,A.vz),r=Ot(s/5.5,0,1);if(i==="hunter"&&A.crouch){t.hprone||(di(t,"prone"),t.hprone=!0),t.yaw=A.yaw,vs(t,A.pos,t.yaw),s>.2&&(Ui+=n);let o=t.joints,a=Math.sin(Ui*7)*Ot(s/2,0,1);Pl(t,1.8+A.pitch*.5),t.body.rotation.set(-Math.PI/2,0,a*.1),o.hpR.rotation.set(a*.5,0,.12),o.hpL.rotation.set(-a*.5,0,-.12),t.rig.position.y=t.baseY;return}i==="hunter"&&t.hprone&&(t.hprone=!1,di(t,"stand")),i==="hunter"?t.yaw=A.yaw:(t.yaw===void 0&&(t.yaw=A.yaw),s>.3&&(t.yaw+=Iy(t.yaw,Math.atan2(-A.vx,-A.vz))*Math.min(1,n*12))),vs(t,A.pos,t.yaw),Ui+=n*(A.climbing,1),A.climbing?cr(t,Ui,1,"climb"):i==="hunter"?cr(t,Ui,0,i,A.pitch):!A.onGround&&!A.mantle?cr(t,Ui,Math.max(r,.6),i,A.pitch):r>.03?cr(t,Ui,r,i,A.pitch):t.animating&&di(t,e.cur?e.cur.pose:"stand")}function Uh(){if(A.cling){A.cling=null,A.vy=0;return}A.crouch?(A.crouch=!1,zf()&&(A.crouch=!0)):A.crouch=!0}var Xt=new tr;function Ny(){let n=wh();return n.proxies.forEach(e=>{e.userData.av=n}),n}var Dl=new V;function Bl(){if(Dl.copy(A.pos),A.cling){let n=Ly(),e=Ot(n-.06*Oi,0,.75);Dl.x+=A.cling.nx*e,Dl.z+=A.cling.nz*e}return Dl}var Ah=new tr,Mf=new V,Sf=new V;function Ly(){let n=A.cling,e=St;Sf.set(n.nx,0,n.nz);let t=!1,i=9;for(let s of[.25,.65,1.05]){Mf.set(A.pos.x,A.pos.y+s*Oi,A.pos.z),Ah.set(Mf,Sf),Ah.far=1.2;let r=Ah.intersectObjects(kt.solids,!1)[0];r&&r.distance<i&&(i=r.distance,t=!0)}return t?i:e}function zl(){return Math.atan2(-A.cling.nx,-A.cling.nz)}function vs(n,e,t){n.root.position.copy(e),n.root.rotation.y=t,n.root.updateMatrixWorld(!0)}var Ch=new qn,wf=new qn;function Gf(n){Ch.makeEmpty();for(let e of n.meshes)e.geometry.boundingBox||e.geometry.computeBoundingBox(),wf.copy(e.geometry.boundingBox).applyMatrix4(e.matrixWorld),Ch.union(wf);return Ch}function Gl(n,e){for(let i=0;i<8;i++){vs(n,Bl(),e);let s=Gf(n),r=!1;for(let o of kt.colliders){if(s.max.x<=o.minX+.012||s.min.x>=o.maxX-.012||s.max.z<=o.minZ+.012||s.min.z>=o.maxZ-.012||s.max.y<=o.minY+.012||s.min.y>=o.maxY-.03)continue;let a=[[s.max.x-o.minX,-1,0],[o.maxX-s.min.x,1,0],[s.max.z-o.minZ,0,-1],[o.maxZ-s.min.z,0,1]].sort((l,c)=>l[0]-c[0])[0];A.pos.x+=a[1]*(a[0]+.004),A.pos.z+=a[2]*(a[0]+.004),r=!0;break}if(!r)break}vs(n,Bl(),e)}function Vh(n,e=new V){return n.parts.torso.getWorldPosition(e)}function Tf(n){if(B.rd)for(let e of B.rd.hiders)e.av&&(e.av.root.visible=n&&e.av.root.parent===Yt)}var le={tool:"brush",color:[230,60,60],auto:!0,size:.03,recent:[],altDrop:!1,undo:[],stroking:!1,last:null,orbit:{yaw:0,pitch:.15,dist:1.7},dragging:null};function Vl(n){return`rgb(${n[0]},${n[1]},${n[2]})`}function Wh(n){return"#"+n.map(e=>e.toString(16).padStart(2,"0")).join("")}function _o(n){j("#swatch").style.background=Vl(n)}function Vf(n,e=!0){if(le.color=n,_o(n),!e)return;let t=n.join(",");le.recent=le.recent.filter(s=>s.join(",")!==t),le.recent.unshift(n),le.recent=le.recent.slice(0,8);let i=j("#recent");i.innerHTML="",le.recent.forEach(s=>{let r=document.createElement("button");r.className="chip",r.style.background=Vl(s),r.title=Wh(s),r.onclick=()=>{Wf(!1),le.color=s,_o(s)},i.appendChild(r)})}function Wf(n){le.auto=n,j("#auto").checked=n}function Ef(n,e,t,i,s){let r=i.userData,o=le.size*Kn/(r.C*co),a=le.size*Kn/(r.L*co),l=Math.floor(e/xs),c=Math.floor(t/xs),h=n.ctx;h.save(),h.beginPath(),h.rect(l*xs+lo,c*xs+lo,Kn,Kn),h.clip();let u=`${s[0]},${s[1]},${s[2]}`;for(let d of[0,-Kn,Kn]){h.save(),h.translate(e+d,t),h.scale(1,a/o);let f=h.createRadialGradient(0,0,0,0,0,o);f.addColorStop(0,`rgba(${u},1)`),f.addColorStop(.75,`rgba(${u},1)`),f.addColorStop(1,`rgba(${u},0)`),h.fillStyle=f,h.beginPath(),h.arc(0,0,o,0,7),h.fill(),h.restore()}return h.restore(),o}function Xh(n){le.undo.push(n.ctx.getImageData(0,0,wn,wn)),le.undo.length>8&&le.undo.shift()}function Xf(){let n=B.rd&&B.rd.cur&&B.rd.cur.av;!n||!le.undo.length||(n.ctx.putImageData(le.undo.pop(),0,0),n.tex.needsUpdate=!0)}function Uy(){let n=B.rd.cur.av;Xh(n),n.ctx.fillStyle="#f4f4f4",n.ctx.fillRect(0,0,wn,wn),Th(n)}var Ut={rt:null,buf:null,w:0,h:0,ok:!1};function fr(){let n=fi.domElement.width,e=fi.domElement.height;(!Ut.rt||Ut.w!==n||Ut.h!==e)&&(Ut.rt&&Ut.rt.dispose(),Ut.rt=new Mn(n,e),Ut.buf=new Uint8Array(n*e*4),Ut.w=n,Ut.h=e),Tf(!1),fi.setRenderTarget(Ut.rt),fi.render(Yt,Mt),fi.setRenderTarget(null),fi.readRenderTargetPixels(Ut.rt,0,0,n,e,Ut.buf),Tf(!0),Ut.ok=!0}function bo(n,e,t=1){if(!Ut.ok)return[128,128,128];let i=Math.round(n/window.innerWidth*Ut.w),s=Ut.h-1-Math.round(e/window.innerHeight*Ut.h),r=0,o=0,a=0,l=0;for(let c=-t;c<=t;c++)for(let h=-t;h<=t;h++){let u=Ot(i+h,0,Ut.w-1),d=Ot(s+c,0,Ut.h-1),f=(d*Ut.w+u)*4;r+=Ut.buf[f],o+=Ut.buf[f+1],a+=Ut.buf[f+2],l++}return[Math.round(r/l),Math.round(o/l),Math.round(a/l)]}var Af=0;function qf(){clearTimeout(Af),Af=setTimeout(()=>{B.phase==="hide"&&B.rd.mode==="paint"&&fr()},140)}function qh(n){let e=B.rd.cur.av,t=new ke(n.clientX/window.innerWidth*2-1,-(n.clientY/window.innerHeight)*2+1);return Xt.setFromCamera(t,Mt),Xt.intersectObjects(e.meshes,!1)[0]||null}function Yh(n,e){let t=B.rd.cur.av,i=e.object,s=le.auto?bo(n.clientX,n.clientY):le.color;le.auto&&(le.color=s,_o(s));let r=e.uv.x*wn,o=(1-e.uv.y)*wn,a=4;if(le.last&&le.last.mesh===i&&Math.abs(le.last.px-r)<Kn/2){let l=r-le.last.px,c=o-le.last.py,h=Math.hypot(l,c);a=i.userData.C?le.size*Kn/(i.userData.C*co):4;let u=Math.max(2,a*.22),d=Math.min(40,Math.floor(h/u));for(let f=1;f<d;f++)Ef(t,le.last.px+l*f/d,le.last.py+c*f/d,i,s)}Ef(t,r,o,i,s),le.last={mesh:i,px:r,py:o},t.tex.needsUpdate=!0,Math.random()<.15&&Pt.paint()}function Fy(n){let e=B.rd.cur.av,t=le.auto?bo(n.clientX,n.clientY,3):le.color;Xh(e),e.ctx.fillStyle=Vl(t),e.ctx.fillRect(0,0,wn,wn),Th(e),le.auto&&(le.color=t,_o(t))}function Oy(n){let e=bo(n.clientX,n.clientY,1);Wf(!1),Vf(e),Pt.pick(),So(qe("toast.copied",{hex:Wh(e)}),1100)}function Zh(n){let e=j("#brushcursor"),t=j("#loupe");if(e.style.left=n.clientX+"px",e.style.top=n.clientY+"px",!(B.phase==="hide"&&B.rd.mode==="paint"))return;let i=le.tool==="drop"||le.altDrop,s=bo(n.clientX,n.clientY,1);if(e.classList.toggle("on",!i),t.classList.toggle("on",i),i)t.style.left=n.clientX+"px",t.style.top=n.clientY+"px",j("#loupe-c").style.background=Vl(s),j("#loupe-t").textContent=Wh(s),qt.style.cursor="crosshair";else{let r=le.auto?s:le.color;e.style.background=`rgba(${r[0]},${r[1]},${r[2]},0.55)`,le.auto&&!le.stroking&&_o(s),qt.style.cursor="none"}}var Fi=new V;function Ms(){let n=B.rd.cur.av,e=le.orbit;Vh(n,Fi);let t=new V(Math.sin(e.yaw)*Math.cos(e.pitch),Math.sin(e.pitch),Math.cos(e.yaw)*Math.cos(e.pitch)).normalize(),i=e.dist;Xt.set(Fi,t),Xt.far=i+.3;let s=Xt.intersectObjects(kt.solids,!1)[0];Xt.far=1/0,s&&(i=Math.max(.45,Math.min(i,s.distance-.2))),Mt.position.copy(Fi).addScaledVector(t,i),Mt.lookAt(Fi.x,Fi.y-.1*i,Fi.z);let r=le.size*(window.innerHeight/2)/(Math.tan(nh.degToRad(Mt.fov/2))*i),o=j("#brushcursor");o.style.width=o.style.height=Math.max(6,r*2)+"px"}function Yf(){j("#poses").style.bottom=j("#toolbar").offsetHeight+22+"px"}window.addEventListener("resize",()=>{B.rd&&B.rd.mode==="paint"&&Yf()});function Mo(n){let e=B.rd.cur;di(e.av,n),e.pose=n,B.rd.mode==="paint"&&Gl(e.av,e.av.yaw??A.yaw),document.querySelectorAll("#poses .pose").forEach(t=>t.classList.toggle("sel",t.dataset.pose===n)),B.rd.mode==="paint"&&(Ms(),fr())}function By(n){let e=ho.indexOf(B.rd.cur.pose||"stand");Mo(ho[(e+n+ho.length)%ho.length])}function yo(n){let e=B.rd.cur;e.av.yaw=(e.av.yaw??A.yaw)+n,Gl(e.av,e.av.yaw),fr()}function Jh(){let n=B.rd,e=n.cur,t=e.av;A.pop=0,Ol=!!A.cling,t.root.scale.set(1,1,1);let i=A.cling;i?(t.yaw=zl()+Math.PI,(!e.pose||e.pose==="stand")&&Mo("star")):t.yaw===void 0&&(t.yaw=A.yaw),di(t,e.pose||"stand"),Gl(t,t.yaw),Yt.add(t.root),n.avatarOn=!0,n.mode="paint",document.pointerLockElement&&document.exitPointerLock(),le.orbit.yaw=i?zl():A.yaw,le.orbit.pitch=.12,le.orbit.dist=1.7,j("#zoom").value=1.7,Ms(),fr(),j("#toolbar").classList.add("on"),j("#poses").classList.add("on"),j("#brushcursor").classList.add("on"),Yf(),j("#crosshair").classList.remove("on"),j("#lockhint").classList.remove("on"),zi()}function kl(){let n=B.rd;n.mode="walk",j("#toolbar").classList.remove("on"),j("#poses").classList.remove("on"),j("#brushcursor").classList.remove("on"),j("#loupe").classList.remove("on"),qt.style.cursor="",j("#crosshair").classList.add("on"),!Qn&&qt.requestPointerLock&&qt.requestPointerLock(),zi()}function ei(n){document.querySelectorAll(".screen").forEach(e=>e.classList.toggle("on",e.id===n))}function Bi(n){j("#hud").classList.toggle("on",n),j("#pausebtn").classList.toggle("on",n)}function zi(){let n=B.rd,e=j("#hint"),t=null;B.phase==="hide"?t=n.mode==="walk"?"hint.walk":"hint.paint":B.phase==="hunt"&&(t="hint.hunt"),t?(e.innerHTML=qe(t+(dr?"Touch":"")),e.classList.add("on")):e.classList.remove("on")}function Fh(n){return n=Math.max(0,Math.ceil(n)),Math.floor(n/60)+":"+String(n%60).padStart(2,"0")}function Cf(n){let e=j("#flash");e.className="",e.offsetWidth,e.className=n}var Rf=0;function So(n,e=1800){let t=j("#toast");t.textContent=n,t.classList.add("on"),clearTimeout(Rf),Rf=setTimeout(()=>t.classList.remove("on"),e)}function bs(n){return n.replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e])}function Wl(){let n=j("#plist");n.innerHTML="",B.names.forEach((e,t)=>{let i=document.createElement("div");i.className="prow";let s=document.createElement("span");s.className="pdot",s.style.background=Ff[t];let r=document.createElement("input");r.type="text",r.value=e,r.placeholder=qe("player.default",{n:t+1}),r.maxLength=14,r.oninput=()=>{B.names[t]=r.value};let o=document.createElement("button");o.className="rm",o.textContent="x",o.title=qe("menu.remove"),o.disabled=B.names.length<=3,o.onclick=()=>{B.names.splice(t,1),Wl()},i.append(s,r,o),n.appendChild(i)}),j("#addp").disabled=B.names.length>=8}function $h(){B.phase="menu",en.tempo=116,Oh(Cl(lr[Math.floor(Math.random()*lr.length)],Math.floor(Math.random()*1e9)));let n=kt.spawns[Math.floor(Math.random()*kt.spawns.length)];hr={x:n.x,z:n.z,yaw:Math.random()*6},Bi(!1),j("#toolbar").classList.remove("on"),j("#poses").classList.remove("on"),j("#brushcursor").classList.remove("on"),j("#loupe").classList.remove("on"),j("#crosshair").classList.remove("on"),zi(),Wl(),j("#htime").value=B.hideTime,j("#htimev").textContent=B.hideTime+" s",ei("scr-menu")}function Zf(){let n=B.names.map((t,i)=>(t||"").trim()||qe("player.default",{n:i+1})),e={};B.players=n.map((t,i)=>(e[t]=(e[t]||0)+1,{name:e[t]>1?t+" "+e[t]:t,score:0,color:Ff[i]}));try{localStorage.setItem("camoclash",JSON.stringify({names:B.names,hideTime:B.hideTime}))}catch{}Jf(),Xl()}var po=4;function Jf(){let n=B.players.length;B.round=0,B.matchThemes=lr.includes(B.mapChoice)?Array(po).fill(B.mapChoice):Ih(lr.slice()).slice(0,po);let e=Ih(B.players.map((t,i)=>i));B.hunters=[];for(let t=0;t<po;t++)B.hunters.push(e[t%n])}function Xl(){let n=B.players.length,e=B.hunters[B.round],t=[];for(let o=1;o<n;o++)t.push({pi:(e+o)%n,av:null,pos:null,yaw:0,pose:"stand",found:!1,foundAt:0});let i=B.matchThemes[B.round];Oh(Cl(i,Math.floor(Math.random()*1e9),n>=6?6:4)),B.rd={hunter:e,hiders:t,theme:i,hideIdx:0,mode:"walk",cur:null,avatarOn:!1,huntTime:60+25*t.length,tries:3*t.length,triesLeft:0,deadline:0,huntStart:0,usedSpawns:[],fx:[],revealIdx:0,revealList:[]},B.phase="intro",Bi(!1),zi(),j("#crosshair").classList.remove("on"),j("#toolbar").classList.remove("on"),j("#poses").classList.remove("on");let s=B.players[e].name;j("#intro-round").textContent=qe("intro.round",{n:B.round+1,m:po}),j("#intro-map").textContent=qe("theme."+i),j("#intro-text").innerHTML=qe("intro.hiders",{s:B.hideTime}),j("#intro-hunter").textContent=s;let r=kt.spawns[Math.floor(Math.random()*kt.spawns.length)];hr={x:r.x,z:r.z,yaw:Math.random()*6},ei("scr-intro")}function $f(n){let e=B.rd;e.hideIdx=n,B.phase="handover";let t=e.hiders[n],i=B.players[t.pi];Bi(!1),j("#crosshair").classList.remove("on"),j("#ho-kicker").textContent=qe("ho.hideKicker",{k:n+1,n:e.hiders.length}),j("#ho-name").textContent=i.name,j("#ho-name").style.color=i.color,j("#ho-text").innerHTML=qe("ho.hideText",{name:bs(i.name),hunter:bs(B.players[e.hunter].name)}),j("#ho-info").innerHTML=qe(dr?"ho.hideInfoTouch":"ho.hideInfo",{s:B.hideTime}),j("#ho-btn").textContent=qe("ho.hideBtn",{name:i.name}),j("#ho-btn").onclick=()=>{Pt.click(),zy(n)},ei("scr-handover")}function Kf(n=[],e=0){let t=Ih(kt.spawns.slice());for(let i of t)if(n.every(s=>Math.hypot(s.x-i.x,s.z-i.z)>=e))return i;return t[0]}function ql(){if(!(Qn||!qt.requestPointerLock))try{let n=qt.requestPointerLock();n&&n.catch&&n.catch(()=>{Qn=!0,j("#lockhint").classList.remove("on"),So(qe("toast.nolock"),3500)})}catch{Qn=!0}}function zy(n){let e=B.rd,t=e.hiders[n];e.cur=t,t.av||(t.av=Ny()),t.pose="stand",di(t.av,"stand"),t.av.yaw=void 0;let i=Kf(e.usedSpawns,7);e.usedSpawns.push(i),A.pos.set(i.x,0,i.z),A.vy=0,A.yaw=Lf(0,6.28),A.pitch=0,A.crouch=!1,A.eye=1.05,A.mantle=null,A.cling=null,kh(!1),e.mode="walk",e.avatarOn=!0,A.climbT=0,A.climbing=!1,A.vx=0,A.vz=0,t.av.yaw=A.yaw,vs(t.av,A.pos,A.yaw),Yt.add(t.av.root),le.undo=[],le.last=null,le.stroking=!1,document.querySelectorAll("#poses .pose").forEach(r=>r.classList.toggle("sel",r.dataset.pose==="stand")),B.phase="hide",e.deadline=performance.now()+B.hideTime*1e3,e.lastTick=-1;let s=B.players[t.pi];j("#hud-role").innerHTML=qe("hud.hiding",{name:`<span style="color:${s.color}">${bs(s.name)}</span>`}),j("#hud-info").textContent=qe("theme."+e.theme),Bi(!0),j("#crosshair").classList.add("on"),zi(),ei(null),le.recent.length||Vf(le.color),ql(),Mt.fov=78,Mt.updateProjectionMatrix()}function wo(){let n=B.rd,e=n.cur;A.pop=0,Ol=!1,e.av.root.scale.set(1,1,1),A.cling&&(e.av.yaw=zl()+Math.PI,(!e.pose||e.pose==="stand")&&Mo("star")),di(e.av,e.pose||"stand"),Gl(e.av,e.av.yaw!==void 0?e.av.yaw:A.yaw),Yt.remove(e.av.root),n.avatarOn=!1,e.pos=Bl().clone(),e.yaw=e.av.yaw!==void 0?e.av.yaw:A.yaw,A.cling=null,n.mode="walk",j("#toolbar").classList.remove("on"),j("#poses").classList.remove("on"),j("#brushcursor").classList.remove("on"),j("#loupe").classList.remove("on"),qt.style.cursor="",document.pointerLockElement&&document.exitPointerLock(),Pt.ok(),n.hideIdx+1<n.hiders.length?$f(n.hideIdx+1):ky()}function ky(){let n=B.rd;B.phase="handover";let e=B.players[n.hunter];Bi(!1),j("#crosshair").classList.remove("on"),zi(),j("#ho-kicker").textContent=qe("ho.huntKicker"),j("#ho-name").textContent=e.name,j("#ho-name").style.color=e.color,j("#ho-text").innerHTML=qe("ho.huntText",{name:bs(e.name)}),j("#ho-info").innerHTML=qe(dr?"ho.huntInfoTouch":"ho.huntInfo",{time:Fh(n.huntTime),tries:n.tries,n:n.hiders.length}),j("#ho-btn").textContent=qe("ho.huntBtn"),j("#ho-btn").onclick=()=>{Pt.click(),Gy()},ei("scr-handover")}function Hy(n,e="#ffffff",t=!0){let i=document.createElement("canvas");i.width=512,i.height=128;let s=i.getContext("2d");s.font='800 64px "Trebuchet MS",Arial,sans-serif',s.textAlign="center",s.textBaseline="middle",s.lineWidth=12,s.strokeStyle="rgba(0,0,0,0.85)",s.strokeText(n,256,64),s.fillStyle=e,s.fillText(n,256,64);let r=new Ai(i),o=new Ur(new $s({map:r,depthTest:t,transparent:!0,fog:!1}));return o.scale.set(1.5,.375,1),o}function jf(n,e,t,i){let s=n.av;if(s.label){s.label.visible=!0;return}let r=Hy(e,t,i);s.parts.head.getWorldPosition(Fi),s.root.worldToLocal(Fi.add(new V(0,.4,0))),r.position.copy(Fi),s.root.add(r),s.label=r}function Gy(){let n=B.rd;for(let i of n.hiders)vs(i.av,i.pos,i.yaw),i.av.root.visible=!0,Yt.add(i.av.root);n.hunterAv||(n.hunterAv=gf(B.players[n.hunter].color),n.hunterAv.root.scale.setScalar(Bf)),n.hunterAv.hprone=!1,di(n.hunterAv,"stand");for(let i of["head","torso","lL","lR"])n.hunterAv.parts[i].visible=!1;n.hunterAv.gun.position.set(.07,.4,0),n.bullets=[],Yt.add(n.hunterAv.root);let e=Kf(n.hiders.map(i=>i.pos),9);kh(!0),A.pos.set(e.x,0,e.z);for(let i=0;i<4&&_f(A.pos.x,A.pos.z);i+=.25){let s=!1;for(let r=0;r<16&&!s;r++){let o=e.x+Math.cos(r*.3927)*i,a=e.z+Math.sin(r*.3927)*i;_f(o,a)||(A.pos.x=o,A.pos.z=a,s=!0)}if(s)break}A.vy=0,A.yaw=Lf(0,6.28),A.pitch=0,A.crouch=!1,A.eye=1.05,A.mantle=null,A.cling=null,A.climbT=0,en.tempo=138,n.triesLeft=n.tries,n.huntStart=performance.now(),n.deadline=n.huntStart+n.huntTime*1e3,n.lastTick=-1,n.endingTries=!1,B.phase="hunt";let t=B.players[n.hunter];j("#hud-role").innerHTML=qe("hud.hunting",{name:`<span style="color:${t.color}">${bs(t.name)}</span>`}),Bi(!0),zi(),Qf(),j("#crosshair").classList.add("on"),ei(null),ql()}function Qf(){let n=B.rd,e=n.hiders.filter(i=>i.found).length,t="";for(let i=0;i<n.tries;i++)t+=`<i class="${i<n.triesLeft?"full":""}"></i>`;j("#hud-info").innerHTML=`${qe("hud.found")} <b>${e}/${n.hiders.length}</b> &nbsp; ${qe("hud.shots")} <span class="dots">${t}</span>`}function Yl(){let n=B.rd;if(!n||B.phase!=="hunt"||n.triesLeft<=0)return;Xt.setFromCamera(new ke(0,0),Mt),Xt.far=90;let e=Xt.intersectObjects(kt.solids,!1)[0],t=n.hiders.filter(o=>!o.found),i=Xt.intersectObjects(t.flatMap(o=>o.av.proxies),!1)[0],s=Xt.ray.at(70,new V);Xt.far=1/0,n.triesLeft--,Pt.shot();let r=n.hunterAv.muzzle.getWorldPosition(new V);if(Vy(r),i&&(!e||i.distance<e.distance+.01)){let o=t.find(l=>l.av===i.object.userData.av);o.found=!0,o.foundAt=(performance.now()-n.huntStart)/1e3,Eh(o.av,3735418),jf(o,B.players[o.pi].name,"#9dffb6",!0);let a=i.point.clone();Pf(r,a,()=>{If(Vh(o.av,new V),3735418,1.4),Pt.hit()}),Cf("hit"),So(qe("toast.found",{name:B.players[o.pi].name}))}else{let o=e?e.point.clone():s;Pf(r,o,e?()=>{If(o,16731983,.5),Pt.miss()}:null),Cf("miss")}Qf()}var ep=new Ft({color:16773544,fog:!1}),tp=new Ft({color:16756782,transparent:!0,opacity:.55,fog:!1,depthWrite:!1});function Pf(n,e,t){let i=new Vt;i.add(new lt(new In(.07,10,8),ep));let s=new lt(new Zi(.02,.05,1.1,8),tp);s.rotation.x=Math.PI/2,s.position.z=.6,i.add(s),i.position.copy(n),i.lookAt(e),Yt.add(i);let r=e.clone().sub(n),o=r.length();r.normalize();let a=0;B.rd.fx.push({obj:i,update(l){let c=60*l;return a+=c,i.position.addScaledVector(r,c),a>=o?(t&&t(),!0):!1}})}function Vy(n){let e=new lt(new In(.16,10,8),new Ft({color:16769162,transparent:!0,opacity:.95,fog:!1}));e.position.copy(n),Yt.add(e);let t=0;B.rd.fx.push({obj:e,update(i){return t+=i,e.scale.setScalar(1+t*10),e.material.opacity=Math.max(0,.95-t*9),t>.1}})}function If(n,e,t){let i=new lt(new Hr(.18,.24,40),new Ft({color:e,transparent:!0,side:hn,depthTest:!1,fog:!1}));i.position.copy(n),i.renderOrder=10,Yt.add(i);let s=0;B.rd.fx.push({obj:i,update(r){s+=r;let o=s/.8;return i.scale.setScalar(1+o*t*4),i.material.opacity=1-o,i.quaternion.copy(Mt.quaternion),o>=1}})}function np(n){Yt.remove(n.obj),n.obj.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&e.material!==tp&&e.material!==ep&&e.material.dispose()})}function Rh(n){let e=B.rd;if(e)for(let t=e.fx.length-1;t>=0;t--)e.fx[t].update(n)&&(np(e.fx[t]),e.fx.splice(t,1))}function ip(){let n=B.rd;n&&(n.fx.forEach(np),n.fx=[])}function mo(n){let e=B.rd;if(B.phase!=="hunt")return;if(B.paused){setTimeout(()=>mo(n),300);return}B.phase="huntEnd",document.pointerLockElement&&document.exitPointerLock(),j("#crosshair").classList.remove("on"),j("#lockhint").classList.remove("on");let t=qe("banner."+n),i=j("#banner");i.textContent=t,i.classList.add("on"),n==="all"?Pt.hit():Pt.end(),setTimeout(()=>{i.classList.remove("on"),Wy()},1700)}function Wy(){let n=B.rd;if(n.revealList=n.hiders.filter(e=>!e.found),n.revealIdx=0,!n.revealList.length)return rp();sp()}var Ul=0;function sp(){let n=B.rd,e=n.revealList[n.revealIdx],t=B.players[e.pi];B.phase="reveal",Ul=Math.random()*6,Bi(!1),zi(),Eh(e.av,16765503),jf(e,t.name,"#ffe27a",!1),j("#rv-name").textContent=t.name,j("#rv-name").style.color=t.color,j("#rv-count").textContent=qe("rv.count",{i:n.revealIdx+1,n:n.revealList.length}),j("#rv-btn").textContent=n.revealIdx+1<n.revealList.length?qe("next"):qe("rv.scores"),ei("scr-reveal"),Pt.ok()}function Kh(){let n=B.rd;Pt.click();let e=n.revealList[n.revealIdx];xf(e.av),e.av.label&&(e.av.label.visible=!1),n.revealIdx++,n.revealIdx<n.revealList.length?sp():rp()}function rp(){let n=B.rd;B.phase="roundend";let e=[],t=0;for(let r of n.hiders){r.found&&(t+=100+Math.round(Math.max(0,n.huntTime-r.foundAt)));let a=(r.found?Math.round(r.foundAt):n.huntTime)+(r.found?0:50);B.players[r.pi].score+=a,e.push({pi:r.pi,role:qe("re.hider"),res:r.found?qe("re.foundAt",{s:Math.round(r.foundAt)}):qe("re.never"),pts:a})}B.players[n.hunter].score+=t,e.unshift({pi:n.hunter,role:qe("re.hunter"),res:qe("re.huntRes",{f:n.hiders.filter(r=>r.found).length,n:n.hiders.length}),pts:t});let i=j("#re-rows");i.innerHTML="";for(let r of e){let o=B.players[r.pi],a=document.createElement("tr");a.innerHTML=`<td><span class="pdot" style="background:${o.color}"></span>${bs(o.name)}</td><td>${r.role}</td><td>${r.res}</td><td class="num">+${r.pts}</td><td class="num tot">${o.score}</td>`,i.appendChild(a)}let s=B.round+1>=po;j("#re-title").textContent=qe("re.title",{n:B.round+1}),j("#re-next").textContent=s?qe("re.final"):qe("re.next"),j("#re-next").onclick=()=>{Pt.click(),B.round++,s?op():Xl()},j("#re-end").style.display=s?"none":"",Bi(!1),ei("scr-roundend");for(let r of n.hiders)Yt.remove(r.av.root);n.hunterAv&&Yt.remove(n.hunterAv.root),ip(),en.tempo=116}function op(){B.phase="final";let n=B.players.slice().sort((t,i)=>i.score-t.score),e=j("#fin-list");e.innerHTML="",n.forEach((t,i)=>{let s=document.createElement("div");s.className="frow"+(i===0?" gold":i===1?" silver":i===2?" bronze":""),s.innerHTML=`<span class="pos">${i+1}</span><span class="pdot" style="background:${t.color}"></span><span class="fn">${bs(t.name)}</span><span class="fs">${t.score}</span>`,e.appendChild(s)}),j("#fin-win").textContent=n[0].name,ei("scr-final"),[523,659,784,1047,1319].forEach((t,i)=>jn(t,.2,"triangle",.1,i*.1))}var ap=0;function jh(){if(!(B.paused||!(B.phase==="hide"||B.phase==="hunt"))){B.paused=!0,ap=performance.now(),document.pointerLockElement&&document.exitPointerLock();for(let n in vt)vt[n]=!1;Zl(),le.stroking=!1,le.last=null,le.altDrop=!1,j("#lockhint").classList.remove("on"),j("#loupe").classList.remove("on");try{Je&&Je.suspend()}catch{}Xy(),ei("scr-pause")}}function lp(){if(!B.paused)return;let n=B.rd,e=performance.now()-ap;B.paused=!1,n.deadline+=e,n.huntStart&&(n.huntStart+=e);try{Je&&Je.resume()}catch{}ei(null),B.phase==="hide"&&n.mode==="paint"&&j("#brushcursor").classList.add("on"),!Qn&&(B.phase==="hunt"||B.phase==="hide"&&n.mode==="walk")&&ql()}function Qh(){let n=B.rd;if(n){for(let e of n.hiders)e.av&&Yt.remove(e.av.root);n.hunterAv&&Yt.remove(n.hunterAv.root),ip()}document.pointerLockElement&&document.exitPointerLock(),B.paused=!1;try{Je&&Je.resume()}catch{}for(let e of["#toolbar","#poses","#brushcursor","#loupe","#crosshair","#lockhint","#banner"])j(e).classList.remove("on");qt.style.cursor="";for(let e in vt)vt[e]=!1;Zl(),A.cling=null,A.mantle=null,A.crouch=!1,A.vx=A.vz=0,kh(!1),Bi(!1)}var Ph=0;function eu(n,e){if(n.dataset.sure==="1"){clearTimeout(Ph),e();return}document.querySelectorAll("#scr-pause .btn").forEach(i=>{i.dataset.sure=""});let t=n.textContent;n.dataset.sure="1",n.textContent=qe("pause.sure"),clearTimeout(Ph),Ph=setTimeout(()=>{n.dataset.sure="",n.textContent=t},2600)}function Xy(){document.querySelectorAll("#scr-pause .btn").forEach(n=>{n.dataset.sure=""}),Rl()}j("#pa-resume").onclick=()=>{Pt.click(),lp()};j("#pa-round").onclick=n=>eu(n.currentTarget,()=>{Qh(),Xl()});j("#pa-all").onclick=n=>eu(n.currentTarget,()=>{Qh(),B.players.forEach(e=>{e.score=0}),Jf(),Xl()});j("#pa-menu").onclick=n=>eu(n.currentTarget,()=>{Qh(),$h()});j("#pausebtn").addEventListener("pointerdown",n=>{n.preventDefault(),n.stopPropagation(),jh()});function go(n){le.tool=n,document.querySelectorAll("#toolbar .tool").forEach(e=>e.classList.toggle("sel",e.dataset.tool===n))}window.addEventListener("keydown",n=>{if(n.target&&n.target.tagName==="INPUT"&&n.target.type==="text")return;if(n.code==="KeyP"||n.code==="Escape"&&!(B.phase==="hide"&&B.rd&&B.rd.mode==="paint")){B.paused?lp():jh();return}if(B.paused){(n.code==="Space"||n.code.startsWith("Arrow"))&&n.preventDefault();return}if(n.key==="Alt"){n.preventDefault(),le.altDrop||(le.altDrop=!0,B.phase==="hide"&&B.rd.mode==="paint"&&(j("#brushcursor").classList.remove("on"),j("#loupe").classList.add("on")));return}vt[n.code]=!0,["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(n.code)&&B.phase!=="menu"&&n.preventDefault();let e=B.rd;B.phase==="hide"?(n.code==="KeyC"&&e.mode==="walk"&&Uh(),n.code==="KeyE"&&e.mode==="walk"&&Hf(),n.code==="KeyF"&&(e.mode==="walk"?Jh():kl()),n.code==="Escape"&&e.mode==="paint"&&kl(),n.code==="Enter"&&wo(),e.mode==="paint"&&((n.code==="KeyB"||n.code==="Digit1")&&go("brush"),n.code==="Digit2"&&go("drop"),n.code==="Digit3"&&go("bucket"),n.code==="BracketLeft"&&(le.size=Ot(le.size-.004,.008,.08),j("#bsize").value=le.size),n.code==="BracketRight"&&(le.size=Ot(le.size+.004,.008,.08),j("#bsize").value=le.size),n.code==="KeyZ"&&(n.ctrlKey||n.metaKey)&&Xf(),n.code==="KeyQ"&&yo(.2),n.code==="KeyE"&&yo(-.2),n.code==="KeyR"&&By(n.shiftKey?-1:1))):B.phase==="hunt"?n.code==="KeyC"&&Uh():B.phase==="reveal"&&(n.code==="Space"||n.code==="Enter")&&Kh()});window.addEventListener("keyup",n=>{if(n.key==="Alt"){le.altDrop=!1,B.phase==="hide"&&B.rd.mode==="paint"&&le.tool!=="drop"&&(j("#loupe").classList.remove("on"),j("#brushcursor").classList.add("on"));return}vt[n.code]=!1});document.addEventListener("click",n=>{n.target.closest&&n.target.closest("#toolbar,#poses")&&n.target.blur&&n.target.blur()});document.addEventListener("change",n=>{n.target.blur&&n.target.type!=="text"&&n.target.blur()});window.addEventListener("blur",()=>{for(let n in vt)vt[n]=!1;le.altDrop=!1});document.addEventListener("pointerlockchange",()=>{xo=document.pointerLockElement===qt,!xo&&!Qn&&!B.paused&&(B.phase==="hunt"||B.phase==="hide"&&B.rd.mode==="walk")&&jh()});document.addEventListener("pointerlockerror",()=>{Qn=!0,j("#lockhint").classList.remove("on"),So(qe("toast.nolock"),4e3)});document.addEventListener("mousemove",n=>{xo&&(B.phase==="hunt"||B.phase==="hide"&&B.rd.mode==="walk")&&(A.yaw-=n.movementX*.0022,A.pitch=Ot(A.pitch-n.movementY*.0022,-1.5,1.5))});j("#lockhint").addEventListener("click",()=>{qt.requestPointerLock(),setTimeout(()=>{xo||(Qn=!0,j("#lockhint").classList.remove("on"),So(qe("toast.nolock"),4e3))},700)});var pi=null;qt.addEventListener("contextmenu",n=>n.preventDefault());qt.addEventListener("pointerdown",n=>{if(B.phase==="hunt"||B.phase==="hide"&&B.rd.mode==="walk"){if(xo){B.phase==="hunt"&&n.button===0&&Yl();return}Qn?(pi={x:n.clientX,y:n.clientY,moved:0},qt.setPointerCapture(n.pointerId)):ql();return}if(B.phase!=="hide")return;let e=B.rd;if(qt.setPointerCapture(n.pointerId),n.button===2||n.button===0&&(le.tool==="drop"||le.altDrop)){le.picking=!0,Zh(n);return}if(n.button!==0)return;let t=qh(n);if(t&&le.tool==="bucket"){Fy(n);return}if(t&&le.tool==="brush"){Xh(e.cur.av),le.stroking=!0,le.last=null,Yh(n,t);return}le.dragging={x:n.clientX,y:n.clientY}});qt.addEventListener("pointermove",n=>{if(pi){let e=n.clientX-pi.x,t=n.clientY-pi.y;pi.moved+=Math.abs(e)+Math.abs(t),pi.x=n.clientX,pi.y=n.clientY,A.yaw-=e*.0035,A.pitch=Ot(A.pitch-t*.0035,-1.5,1.5);return}if(!(B.phase!=="hide"||B.rd.mode!=="paint")){if(Zh(n),le.stroking){let e=qh(n);e?Yh(n,e):le.last=null;return}if(le.dragging){let e=le.orbit;e.yaw-=(n.clientX-le.dragging.x)*.006,e.pitch=Ot(e.pitch+(n.clientY-le.dragging.y)*.005,-.6,1.3),le.dragging={x:n.clientX,y:n.clientY}}}});function cp(n){if(pi){let t=pi;pi=null,B.phase==="hunt"&&t.moved<6&&n.button===0&&Yl();return}if(B.phase!=="hide"||B.rd.mode!=="paint")return;if(le.picking){le.picking=!1,Oy(n),le.tool==="drop"&&go("brush"),Zh(n),!le.altDrop&&!le.keepLoupe&&j("#loupe").classList.remove("on");return}let e=!!le.dragging;le.stroking=!1,le.last=null,le.dragging=null,e&&(Ms(),fr())}qt.addEventListener("pointerup",cp);qt.addEventListener("pointercancel",cp);qt.addEventListener("wheel",n=>{B.phase!=="hide"||B.rd.mode!=="paint"||(n.preventDefault(),le.orbit.dist=Ot(le.orbit.dist*(n.deltaY>0?1.1:.9),.5,4),j("#zoom").value=le.orbit.dist,qf())},{passive:!1});j("#addp").onclick=()=>{B.names.length<8&&(B.names.push(""),Wl())};j("#htime").oninput=n=>{B.hideTime=+n.target.value,j("#htimev").textContent=B.hideTime+" s"};j("#start").onclick=()=>{Pt.click(),Zf()};j("#intro-btn").onclick=()=>{Pt.click(),$f(0)};j("#rv-btn").onclick=Kh;j("#re-end").onclick=()=>{Pt.click(),B.round++,op()};j("#fin-again").onclick=()=>{Pt.click(),$h()};j("#mute").onclick=()=>{ys=!ys,vo(),mi&&(mi.gain.value=ys?0:1),Hl()};document.querySelectorAll("#toolbar .tool").forEach(n=>{n.onclick=()=>{Pt.click(),go(n.dataset.tool)}});document.querySelectorAll("#poses .pose").forEach(n=>{n.onclick=()=>{Pt.click(),Mo(n.dataset.pose)}});j("#rotl").onclick=()=>yo(.3);j("#rotr").onclick=()=>yo(-.3);j("#auto").onchange=n=>{le.auto=n.target.checked};j("#bsize").oninput=n=>{le.size=+n.target.value,Ms()};j("#zoom").oninput=n=>{le.orbit.dist=+n.target.value,Ms(),qf()};j("#undo").onclick=Xf;j("#reset").onclick=()=>{B.phase==="hide"&&Uy()};j("#walk").onclick=()=>{B.phase==="hide"&&B.rd.mode==="paint"&&kl()};j("#done").onclick=()=>{B.phase==="hide"&&wo()};function Zl(){Tt.id=null,Tt.x=Tt.y=Tt.mag=0,j("#joy").classList.remove("on")}var Df="";function qy(){let n="";if(dr&&(B.phase==="hunt"?n="hunt":B.phase==="hide"&&B.rd.mode==="walk"&&(n="walk")),n===Df)return;Df=n;let e=j("#touch");e.classList.toggle("on",!!n),e.classList.toggle("hunt",n==="hunt"),e.classList.toggle("walk",n==="walk"),n||(Zl(),vt.Space=!1)}(function(){let e=j("#joyzone"),t=j("#lookzone"),i=56;e.addEventListener("pointerdown",h=>{if(Tt.id!==null)return;Tt.id=h.pointerId,Tt.ox=h.clientX,Tt.oy=h.clientY,e.setPointerCapture(h.pointerId);let u=j("#joy");u.style.left=h.clientX+"px",u.style.top=h.clientY+"px",u.classList.add("on"),j("#joyknob").style.transform="translate(0,0)"}),e.addEventListener("pointermove",h=>{if(h.pointerId!==Tt.id)return;let u=h.clientX-Tt.ox,d=h.clientY-Tt.oy,f=Math.hypot(u,d);f>i&&(u=u/f*i,d=d/f*i),Tt.x=u/i,Tt.y=-d/i,Tt.mag=Math.hypot(Tt.x,Tt.y),j("#joyknob").style.transform=`translate(${u}px,${d}px)`});let s=h=>{h.pointerId===Tt.id&&Zl()};e.addEventListener("pointerup",s),e.addEventListener("pointercancel",s);let r=null,o=0,a=0;t.addEventListener("pointerdown",h=>{r===null&&(r=h.pointerId,o=h.clientX,a=h.clientY,t.setPointerCapture(h.pointerId))}),t.addEventListener("pointermove",h=>{h.pointerId===r&&(A.yaw-=(h.clientX-o)*.005,A.pitch=Ot(A.pitch-(h.clientY-a)*.005,-1.2,1.2),o=h.clientX,a=h.clientY)});let l=h=>{h.pointerId===r&&(r=null)};t.addEventListener("pointerup",l),t.addEventListener("pointercancel",l);let c=(h,u)=>{let d=j(h);d.addEventListener("pointerdown",x=>{x.preventDefault(),u(!0),d.classList.add("down"),d.setPointerCapture(x.pointerId)});let f=()=>{u(!1),d.classList.remove("down")};d.addEventListener("pointerup",f),d.addEventListener("pointercancel",f)};c("#tb-jump",h=>{vt.Space=h}),c("#tb-shoot",h=>{h&&Yl()}),c("#tb-prone",h=>{h&&Uh()}),c("#tb-cling",h=>{h&&B.phase==="hide"&&B.rd.mode==="walk"&&Hf()}),c("#tb-paint",h=>{h&&B.phase==="hide"&&B.rd.mode==="walk"&&Jh()}),c("#tb-done",h=>{h&&B.phase==="hide"&&wo()})})();function Yy(){let n=j("#mapsel");n.innerHTML="";let e=document.createElement("option");e.value="",e.textContent=qe("menu.mapRandom"),n.appendChild(e);for(let t of lr){let i=document.createElement("option");i.value=t,i.textContent=qe("theme."+t),n.appendChild(i)}n.value=B.mapChoice||""}j("#mapsel").onchange=n=>{B.mapChoice=n.target.value};function hp(){Rl(),Yy(),document.querySelectorAll("#langs button").forEach(e=>e.classList.toggle("sel",e.dataset.lang===gs)),Hl(),Wl();let n=B.phase;(n==="hide"||n==="hunt")&&zi()}document.querySelectorAll("#langs button").forEach(n=>{n.onclick=()=>{pf(n.dataset.lang),hp()}});var Nf=performance.now(),Nl=new V;function up(n){let e=Math.min(.05,(n-Nf)/1e3);Nf=n,qy();let t=B.rd;if(!B.paused)if(B.phase==="menu"||B.phase==="intro")hr.yaw+=e*.12,Mt.position.set(hr.x,1.7,hr.z),Mt.rotation.set(-.08,hr.yaw,0),Mt.fov=70,Mt.updateProjectionMatrix();else if(B.phase==="hide"){let i=(t.deadline-n)/1e3;j("#hud-time").textContent=Fh(i),j("#hud-time").classList.toggle("low",i<=10),j("#hud-bar").style.width=Math.max(0,i/B.hideTime*100)+"%",i<=5&&Math.ceil(i)!==t.lastTick&&(t.lastTick=Math.ceil(i),Pt.tick()),t.mode==="walk"?(Nh(e),Lh(e)):Ms(),i<=0&&wo()}else if(B.phase==="hunt"){let i=(t.deadline-n)/1e3;j("#hud-time").textContent=Fh(i),j("#hud-time").classList.toggle("low",i<=15),j("#hud-bar").style.width=Math.max(0,i/t.huntTime*100)+"%",i<=5&&Math.ceil(i)!==t.lastTick&&(t.lastTick=Math.ceil(i),Pt.tick()),Nh(e),Lh(e),t.hiders.every(s=>s.found)?mo("all"):i<=0?mo("time"):t.triesLeft<=0&&!t.endingTries&&(t.endingTries=!0,setTimeout(()=>{B.phase==="hunt"&&mo(t.hiders.every(s=>s.found)?"all":"tries")},900)),Rh(e)}else if(B.phase==="reveal"){let i=t.revealList[t.revealIdx];Ul+=e*.5,Vh(i.av,Nl);let s=new V(Math.sin(Ul),.2,Math.cos(Ul)).normalize(),r=2;Xt.set(Nl,s),Xt.far=r+.3;let o=Xt.intersectObjects(kt.solids,!1)[0];Xt.far=1/0,o&&(r=Math.max(.6,Math.min(r,o.distance-.25))),Mt.position.copy(Nl).addScaledVector(s,r),Mt.lookAt(Nl),Mt.fov=70,Mt.updateProjectionMatrix(),Rh(e)}else B.phase==="huntEnd"&&Rh(e);fi.render(Yt,Mt),requestAnimationFrame(up)}Rl();hp();Ay?document.getElementById("scr-phone").classList.add("on"):($h(),requestAnimationFrame(up));document.getElementById("scr-rotate").classList.add("ok");window.__dbg={S:B,P:A,paint:le,get level(){return kt},keys:vt,movePlayer:Nh,updatePlayerAvatar:Lh,loadTheme(n,e=4){return Oh(Cl(n,Math.floor(Math.random()*1e9),e)),kt.rooms.length},quick(n,e){B.names=n,B.hideTime=e,Zf()},enterPaint:Jh,exitPaint:kl,finishHide:wo,shoot:Yl,captureBD:fr,sampleBD:bo,strokeTo:Yh,avatarHit:qh,paintCamera:Ms,endHunt:mo,nextReveal:Kh,setPose:Mo,rotateAvatar:yo,look(n,e){A.yaw=n,A.pitch=e},tp(n,e){A.pos.set(n,0,e)},setNoLock(){Qn=!0},gunInfo(){let n=B.rd.hunterAv,e=new V,t=new V;return n.muzzle.getWorldPosition(e),n.parts.head.getWorldPosition(t),{muzzle:e.toArray().map(i=>+i.toFixed(2)),head:t.toArray().map(i=>+i.toFixed(2)),cam:Mt.position.toArray().map(i=>+i.toFixed(2)),pos:A.pos.toArray().map(i=>+i.toFixed(2)),gunVis:n.gun.visible,armsVis:[n.parts.aL.visible,n.parts.aR.visible]}},abox(){let n=Gf(B.rd.cur.av);return[n.min.x,n.max.x,n.min.z,n.max.z,n.min.y,n.max.y].map(e=>+e.toFixed(3))},audio(){return Je?{state:Je.state,t:Je.currentTime,muted:ys,gain:mi&&mi.gain.value,music:en.on,step:en.step}:null},rms(){if(!Je)return null;window.__an||(window.__an=Je.createAnalyser(),window.__an.fftSize=2048,mi.connect(window.__an));let n=new Float32Array(2048);window.__an.getFloatTimeDomainData(n);let e=0;for(let t of n)e+=t*t;return Math.sqrt(e/n.length)}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
