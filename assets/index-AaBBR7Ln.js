(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,k=1030,A=1031,j=1033,M=33776,N=33777,P=33778,F=33779,I=35840,L=35841,R=35842,ee=35843,te=36196,ne=37492,z=37496,B=37488,V=37489,re=37490,ie=37491,ae=37808,oe=37809,se=37810,ce=37811,le=37812,ue=37813,de=37814,fe=37815,pe=37816,me=37817,he=37818,ge=37819,_e=37820,ve=37821,ye=36492,be=36494,xe=36495,Se=36283,Ce=36284,we=36285,Te=36286,Ee=2300,et=2301,H=2302,tt=2303,nt=2400,rt=2401,U=2402,it=3200,at=3201,ot=`srgb`,st=`srgb-linear`,ct=`linear`,lt=`srgb`,ut=7680,dt=35044,ft=35048,pt=2e3;function mt(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function ht(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function gt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function _t(){let e=gt(`canvas`);return e.style.display=`block`,e}var vt={};function yt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function bt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function W(...e){e=bt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function xt(...e){e=bt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function St(...e){let t=e.join(` `);t in vt||(vt[t]=!0,W(...e))}function Ct(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var wt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Tt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},Et=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),en=Math.PI/180,tn=180/Math.PI;function nn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(Et[e&255]+Et[e>>8&255]+Et[e>>16&255]+Et[e>>24&255]+`-`+Et[t&255]+Et[t>>8&255]+`-`+Et[t>>16&15|64]+Et[t>>24&255]+`-`+Et[n&63|128]+Et[n>>8&255]+`-`+Et[n>>16&255]+Et[n>>24&255]+Et[r&255]+Et[r>>8&255]+Et[r>>16&255]+Et[r>>24&255]).toLowerCase()}function rn(e,t,n){return Math.max(t,Math.min(n,e))}function an(e,t){return(e%t+t)%t}function on(e,t,n){return(1-n)*e+n*t}function sn(e){return 2**Math.floor(Math.log2(e))}function cn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function ln(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=cn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function un(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=cn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var G=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rn(this.x,e.x,t.x),this.y=rn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rn(this.x,e,t),this.y=rn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},dn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:W(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rn(this.x,e.x,t.x),this.y=rn(this.y,e.y,t.y),this.z=rn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rn(this.x,e,t),this.y=rn(this.y,e,t),this.z=rn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return fn.copy(this).projectOnVector(e),this.sub(fn)}reflect(e){return this.sub(fn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fn=new K,pn=new dn,mn=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return St(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(hn.makeScale(e,t)),this}rotate(e){return St(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(hn.makeRotation(-e)),this}translate(e,t){return St(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(hn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},hn=new mn,gn=new mn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_n=new mn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),vn=function(){let e={enabled:!0,workingColorSpace:st,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=yn(e.r),e.g=yn(e.g),e.b=yn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=bn(e.r),e.g=bn(e.g),e.b=bn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ct:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[st]:{primaries:t,whitePoint:r,transfer:ct,toXYZ:gn,fromXYZ:_n,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ot},outputColorSpaceConfig:{drawingBufferColorSpace:ot}},[ot]:{primaries:t,whitePoint:r,transfer:lt,toXYZ:gn,fromXYZ:_n,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ot}}}),e}();function yn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function bn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var xn,Sn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{xn===void 0&&(xn=gt(`canvas`)),xn.width=e.width,xn.height=e.height;let t=xn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=xn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=gt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=yn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(yn(t[e]/255)*255):t[e]=yn(t[e]);return{data:t,width:e.width,height:e.height}}return W(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Cn=0,wn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Cn++}),this.uuid=nn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Tn(r[t].image)):e.push(Tn(r[t]))}else e=Tn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Tn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Sn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(W(`Texture: Unable to serialize Texture.`),{})}var En=0,er=new K,tr=class r extends Tt{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,s=o,u=c,d=w,f=l,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:En++}),this.uuid=nn(),this.name=``,this.source=new wn(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new G(0,0),this.repeat=new G(1,1),this.center=new G(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new mn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(er).x}get height(){return this.source.getSize(er).y}get depth(){return this.source.getSize(er).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){W(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?W(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};tr.DEFAULT_IMAGE=null,tr.DEFAULT_MAPPING=300,tr.DEFAULT_ANISOTROPY=1;var nr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=rn(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rn(this.x,e.x,t.x),this.y=rn(this.y,e.y,t.y),this.z=rn(this.z,e.z,t.z),this.w=rn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rn(this.x,e,t),this.y=rn(this.y,e,t),this.z=rn(this.z,e,t),this.w=rn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},rr=class extends Tt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new nr(0,0,e,t),this.scissorTest=!1,this.viewport=new nr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new tr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new wn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},ir=class extends rr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ar=class extends tr{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},or=class extends tr{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},sr=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/cr.setFromMatrixColumn(e,0).length(),i=1/cr.setFromMatrixColumn(e,1).length(),a=1/cr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ur,e,dr)}lookAt(e,t,n){let r=this.elements;return mr.subVectors(e,t),mr.lengthSq()===0&&(mr.z=1),mr.normalize(),fr.crossVectors(n,mr),fr.lengthSq()===0&&(Math.abs(n.z)===1?mr.x+=1e-4:mr.z+=1e-4,mr.normalize(),fr.crossVectors(n,mr)),fr.normalize(),pr.crossVectors(mr,fr),r[0]=fr.x,r[4]=pr.x,r[8]=mr.x,r[1]=fr.y,r[5]=pr.y,r[9]=mr.y,r[2]=fr.z,r[6]=pr.z,r[10]=mr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=cr.set(r[0],r[1],r[2]).length(),o=cr.set(r[4],r[5],r[6]).length(),s=cr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),lr.copy(this);let c=1/a,l=1/o,u=1/s;return lr.elements[0]*=c,lr.elements[1]*=c,lr.elements[2]*=c,lr.elements[4]*=l,lr.elements[5]*=l,lr.elements[6]*=l,lr.elements[8]*=u,lr.elements[9]*=u,lr.elements[10]*=u,t.setFromRotationMatrix(lr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=pt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=pt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},cr=new K,lr=new sr,ur=new K(0,0,0),dr=new K(1,1,1),fr=new K,pr=new K,mr=new K,hr=new sr,gr=new dn,_r=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(rn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-rn(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(rn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-rn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(rn(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-rn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:W(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return hr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gr.setFromEuler(this),this.setFromQuaternion(gr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_r.DEFAULT_ORDER=`XYZ`;var vr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},yr=0,br=new K,xr=new dn,Sr=new sr,Cr=new K,wr=new K,Tr=new K,Er=new dn,ei=new K(1,0,0),ti=new K(0,1,0),ni=new K(0,0,1),ri={type:`added`},ii={type:`removed`},ai={type:`childadded`,child:null},oi={type:`childremoved`,child:null},si=!0,ci=!0,li=class e extends Tt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yr++}),this.uuid=nn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new K,n=new _r,r=new dn,i=new K(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new sr},normalMatrix:{value:new mn}}),this.matrix=new sr,this.matrixWorld=new sr,this.matrixAutoUpdate=si,this.matrixWorldAutoUpdate=ci,this.matrixWorldNeedsUpdate=!1,this.layers=new vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.multiply(xr),this}rotateOnWorldAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.premultiply(xr),this}rotateX(e){return this.rotateOnAxis(ei,e)}rotateY(e){return this.rotateOnAxis(ti,e)}rotateZ(e){return this.rotateOnAxis(ni,e)}translateOnAxis(e,t){return br.copy(e).applyQuaternion(this.quaternion),this.position.add(br.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ei,e)}translateY(e){return this.translateOnAxis(ti,e)}translateZ(e){return this.translateOnAxis(ni,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Sr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Cr.copy(e):Cr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Sr.lookAt(wr,Cr,this.up):Sr.lookAt(Cr,wr,this.up),this.quaternion.setFromRotationMatrix(Sr),r&&(Sr.extractRotation(r.matrixWorld),xr.setFromRotationMatrix(Sr),this.quaternion.premultiply(xr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(xt(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ri),ai.child=e,this.dispatchEvent(ai),ai.child=null):xt(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ii),oi.child=e,this.dispatchEvent(oi),oi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Sr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Sr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Sr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ri),ai.child=e,this.dispatchEvent(ai),ai.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,e,Tr),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,Er,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return St(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),si}static set DEFAULT_MATRIX_AUTO_UPDATE(e){St(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),si=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return St(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ci}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){St(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ci=e}};li.DEFAULT_UP=new K(0,1,0);var ui=class extends li{constructor(){super(),this.isGroup=!0,this.type=`Group`}},di={type:`move`},fi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ui,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ui,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ui,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(di)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ui;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},pi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},mi={h:0,s:0,l:0},hi={h:0,s:0,l:0};function gi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var q=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ot){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=vn.workingColorSpace){return this.r=e,this.g=t,this.b=n,vn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=vn.workingColorSpace){if(e=an(e,1),t=rn(t,0,1),n=rn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=gi(i,r,e+1/3),this.g=gi(i,r,e),this.b=gi(i,r,e-1/3)}return vn.colorSpaceToWorking(this,r),this}setStyle(e,t=ot){function n(t){t!==void 0&&parseFloat(t)<1&&W(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:W(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);W(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ot){let n=pi[e.toLowerCase()];return n===void 0?W(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=yn(e.r),this.g=yn(e.g),this.b=yn(e.b),this}copyLinearToSRGB(e){return this.r=bn(e.r),this.g=bn(e.g),this.b=bn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ot){return vn.workingToColorSpace(_i.copy(this),e),Math.round(rn(_i.r*255,0,255))*65536+Math.round(rn(_i.g*255,0,255))*256+Math.round(rn(_i.b*255,0,255))}getHexString(e=ot){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vn.workingColorSpace){vn.workingToColorSpace(_i.copy(this),t);let n=_i.r,r=_i.g,i=_i.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=vn.workingColorSpace){return vn.workingToColorSpace(_i.copy(this),t),e.r=_i.r,e.g=_i.g,e.b=_i.b,e}getStyle(e=ot){vn.workingToColorSpace(_i.copy(this),e);let t=_i.r,n=_i.g,r=_i.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(mi),this.setHSL(mi.h+e,mi.s+t,mi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(mi),e.getHSL(hi),mi.s===0&&(mi.h=hi.h),hi.s===0&&(hi.h=mi.h);let n=on(mi.h,hi.h,t),r=on(mi.s,hi.s,t),i=on(mi.l,hi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_i=new q;q.NAMES=pi;var vi=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new q(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},yi=class extends li{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _r,this.environmentIntensity=1,this.environmentRotation=new _r,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},bi=new K,xi=new K,Si=new K,Ci=new K,wi=new K,Ti=new K,Ei=new K,ea=new K,ta=new K,na=new K,ra=new nr,ia=new nr,aa=new nr,oa=class e{constructor(e=new K,t=new K,n=new K){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),bi.subVectors(e,t),r.cross(bi);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){bi.subVectors(r,t),xi.subVectors(n,t),Si.subVectors(e,t);let a=bi.dot(bi),o=bi.dot(xi),s=bi.dot(Si),c=xi.dot(xi),l=xi.dot(Si),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ci)!==null&&Ci.x>=0&&Ci.y>=0&&Ci.x+Ci.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Ci)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Ci.x),s.addScaledVector(a,Ci.y),s.addScaledVector(o,Ci.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ra.setScalar(0),ia.setScalar(0),aa.setScalar(0),ra.fromBufferAttribute(e,t),ia.fromBufferAttribute(e,n),aa.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ra,i.x),a.addScaledVector(ia,i.y),a.addScaledVector(aa,i.z),a}static isFrontFacing(e,t,n,r){return bi.subVectors(n,t),xi.subVectors(e,t),bi.cross(xi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bi.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),bi.cross(xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;wi.subVectors(r,n),Ti.subVectors(i,n),ea.subVectors(e,n);let s=wi.dot(ea),c=Ti.dot(ea);if(s<=0&&c<=0)return t.copy(n);ta.subVectors(e,r);let l=wi.dot(ta),u=Ti.dot(ta);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(wi,a);na.subVectors(e,i);let f=wi.dot(na),p=Ti.dot(na);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Ti,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Ei.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Ei,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(wi,a).addScaledVector(Ti,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},sa=class{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(la.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(la.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=la.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,la):la.fromBufferAttribute(r,t),la.applyMatrix4(e.matrixWorld),this.expandByPoint(la);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ua.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ua.copy(e.boundingBox)),ua.applyMatrix4(e.matrixWorld),this.union(ua)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,la),la.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(_a),va.subVectors(this.max,_a),da.subVectors(e.a,_a),fa.subVectors(e.b,_a),pa.subVectors(e.c,_a),!Sa(xa,da,fa,pa,va)))return!1;ma.subVectors(fa,da),ha.subVectors(pa,fa),ga.subVectors(da,pa);let t=[0,-ma.z,ma.y,0,-ha.z,ha.y,0,-ga.z,ga.y,ma.z,0,-ma.x,ha.z,0,-ha.x,ga.z,0,-ga.x,-ma.y,ma.x,0,-ha.y,ha.x,0,-ga.y,ga.x,0];return Sa(t,da,fa,pa,va)?(ya.crossVectors(ma,ha),t=[ya.x,ya.y,ya.z],Sa(t,da,fa,pa,va)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,la).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(la).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ca[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ca[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ca[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ca[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ca[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ca[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ca[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ca[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ca)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ca=[new K,new K,new K,new K,new K,new K,new K,new K],la=new K,ua=new sa,da=new K,fa=new K,pa=new K,ma=new K,ha=new K,ga=new K,_a=new K,va=new K,ya=new K,ba=new K,xa=[1,0,0,0,1,0,0,0,1];function Sa(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ba.fromArray(e,a);let o=i.x*Math.abs(ba.x)+i.y*Math.abs(ba.y)+i.z*Math.abs(ba.z),s=t.dot(ba),c=n.dot(ba),l=r.dot(ba);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Ca=new K,wa=new G,Ta=0,Ea=class extends Tt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ta++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=dt,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:cn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.applyMatrix3(e),this.setXY(t,wa.x,wa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ca.fromBufferAttribute(this,t),Ca.applyMatrix3(e),this.setXYZ(t,Ca.x,Ca.y,Ca.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ca.fromBufferAttribute(this,t),Ca.applyMatrix4(e),this.setXYZ(t,Ca.x,Ca.y,Ca.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ca.fromBufferAttribute(this,t),Ca.applyNormalMatrix(e),this.setXYZ(t,Ca.x,Ca.y,Ca.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ca.fromBufferAttribute(this,t),Ca.transformDirection(e),this.setXYZ(t,Ca.x,Ca.y,Ca.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?ln(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?un(e,this.array):Math.round(e*t)}},eo=class extends Ea{constructor(e,t,n){super(new Uint16Array(e),t,n)}},to=class extends Ea{constructor(e,t,n){super(new Uint32Array(e),t,n)}},J=class extends Ea{constructor(e,t,n){super(new Float32Array(e),t,n)}},no=new sa,ro=new K,io=new K,ao=class{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?no.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ro.subVectors(e,this.center);let t=ro.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ro,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(io.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ro.copy(e.center).add(io)),this.expandByPoint(ro.copy(e.center).sub(io))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},oo=0,so=new sr,co=new li,lo=new K,uo=new sa,fo=new sa,po=new K,mo=new K,ho=new K,go=class e extends Tt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:oo++}),this.uuid=nn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(mt(e)?to:eo)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new mn().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return so.makeRotationFromQuaternion(e),this.applyMatrix4(so),this}rotateX(e){return so.makeRotationX(e),this.applyMatrix4(so),this}rotateY(e){return so.makeRotationY(e),this.applyMatrix4(so),this}rotateZ(e){return so.makeRotationZ(e),this.applyMatrix4(so),this}translate(e,t,n){return so.makeTranslation(e,t,n),this.applyMatrix4(so),this}scale(e,t,n){return so.makeScale(e,t,n),this.applyMatrix4(so),this}lookAt(e){return co.lookAt(e),co.updateMatrix(),this.applyMatrix4(co.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lo).negate(),this.translate(lo.x,lo.y,lo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new J(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&W(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)xt(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];uo.setFromBufferAttribute(n),this.morphTargetsRelative?(mo.addVectors(this.boundingBox.min,uo.min),ho.addVectors(this.boundingBox.max,uo.max),this.boundingBox.expandByPoint(mo),this.boundingBox.expandByPoint(ho)):(this.boundingBox.expandByPoint(uo.min),this.boundingBox.expandByPoint(uo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&xt(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ao);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)xt(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new K,1/0);else if(e){let n=this.boundingSphere.center;if(uo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];fo.setFromBufferAttribute(n),this.morphTargetsRelative?(mo.addVectors(uo.min,fo.min),ho.addVectors(uo.max,fo.max),uo.expandByPoint(mo),uo.expandByPoint(ho)):(uo.expandByPoint(fo.min),uo.expandByPoint(fo.max))}uo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)po.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(po));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)po.fromBufferAttribute(a,t),o&&(lo.fromBufferAttribute(e,t),po.add(lo)),r=Math.max(r,n.distanceToSquared(po))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&xt(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){xt(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Ea(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new K,s[e]=new K;let l=new K,u=new K,d=new K,f=new G,p=new G,m=new G,h=new K,g=new K;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new K,b=new K,x=new K,S=new K;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Ea(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new K,i=new K,a=new K,o=new K,s=new K,c=new K,l=new K,u=new K;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)po.fromBufferAttribute(e,t),po.normalize(),e.setXYZ(t,po.x,po.y,po.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Ea(a,r,i)}if(this.index===null)return W(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},_o=new K,vo=new K,yo=new mn,bo=class{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=_o.subVectors(n,t).cross(vo.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(_o),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||yo.getNormalMatrix(e),r=this.coplanarPoint(_o).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},xo=0,So=class extends Tt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xo++}),this.uuid=nn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new q(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ut,this.stencilZFail=ut,this.stencilZPass=ut,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){W(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?W(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new q().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new bo().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new G().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new G().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Co=new K,wo=new K,To=new K,Eo=new K,es=class{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Co)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Co.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Co.copy(this.origin).addScaledVector(this.direction,t),Co.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){wo.copy(e).add(t).multiplyScalar(.5),To.copy(t).sub(e).normalize(),Eo.copy(this.origin).sub(wo);let i=e.distanceTo(t)*.5,a=-this.direction.dot(To),o=Eo.dot(this.direction),s=-Eo.dot(To),c=Eo.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(wo).addScaledVector(To,d),f}intersectSphere(e,t){if(e.radius<0)return null;Co.subVectors(e.center,this.origin);let n=Co.dot(this.direction),r=Co.dot(Co)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Co)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,I=1/w,L=T-P*D,R=E-F*D,ee=O-P*A,te=k-F*A,ne=j-P*N,z=M-F*N,B=ne*te-z*ee,V=L*z-R*ne,re=ee*R-te*L;if(r){if(B<0||V<0||re<0)return null}else if((B<0||V<0||re<0)&&(B>0||V>0||re>0))return null;let ie=B+V+re;if(ie===0)return null;let ae=I*(B*D+V*A+re*N);return(ie>0?ae<0:ae>0)?null:this.at(ae/ie,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ts=class extends So{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new q(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _r,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ns=new sr,rs=new es,is=new ao,as=new K,os=new K,ss=new K,cs=new K,ls=new K,us=new K,ds=new K,fs=new G,ps=new G,ms=new G,hs=new nr,gs=new nr,_s=new K,vs=new K,ys=class extends li{constructor(e=new go,t=new ts){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){gs.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(hs.fromBufferAttribute(a[e],t),o?gs.addScaledVector(hs,r):gs.addScaledVector(hs.sub(n),r))}n.add(gs)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),is.copy(n.boundingSphere),is.applyMatrix4(i),rs.copy(e.ray).recast(e.near),is.containsPoint(rs.origin)===!1&&(rs.intersectSphere(is,as)===null||rs.origin.distanceToSquared(as)>(e.far-e.near)**2)||(ns.copy(i).invert(),rs.copy(e.ray).applyMatrix4(ns),(n.boundingBox===null||rs.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,rs)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=xs(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=xs(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=xs(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=xs(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function bs(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;vs.copy(s),vs.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(vs);return c<n.near||c>n.far?null:{distance:c,point:vs.clone(),object:e}}function xs(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,os),e.getVertexAttribute(`position`,c,ss),e.getVertexAttribute(`position`,l,cs);let u=bs(e,t,n,r,os,ss,cs,_s);if(u){let t=new K;oa.getBarycoord(_s,os,ss,cs,t),i&&(e.getVertexAttribute(`uv`,s,fs),e.getVertexAttribute(`uv`,c,ps),e.getVertexAttribute(`uv`,l,ms),u.uv=new G().addScaledVector(fs,t.x).addScaledVector(ps,t.y).addScaledVector(ms,t.z)),a&&(e.getVertexAttribute(`uv1`,s,fs),e.getVertexAttribute(`uv1`,c,ps),e.getVertexAttribute(`uv1`,l,ms),u.uv1=new G().addScaledVector(fs,t.x).addScaledVector(ps,t.y).addScaledVector(ms,t.z)),o&&(e.getVertexAttribute(`normal`,s,ls),e.getVertexAttribute(`normal`,c,us),e.getVertexAttribute(`normal`,l,ds),u.normal=new K().addScaledVector(ls,t.x).addScaledVector(us,t.y).addScaledVector(ds,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new K,materialIndex:0};oa.getNormal(os,ss,cs,n.normal),u.face=n,u.barycoord=t}return u}var Ss=class extends tr{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Cs=class extends Ea{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ws=new sr,Ts=new sr,Es=[],ec=new sa,tc=new sr,nc=new ys,rc=new ao,ic=class extends ys{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Cs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,tc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new sa),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ws),ec.copy(e.boundingBox).applyMatrix4(ws),this.boundingBox.union(ec)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ao),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ws),rc.copy(e.boundingSphere).applyMatrix4(ws),this.boundingSphere.union(rc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(nc.geometry=this.geometry,nc.material=this.material,nc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rc.copy(this.boundingSphere),rc.applyMatrix4(n),e.ray.intersectsSphere(rc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,ws),Ts.multiplyMatrices(n,ws),nc.matrixWorld=Ts,nc.raycast(e,Es);for(let e=0,n=Es.length;e<n;e++){let n=Es[e];n.instanceId=i,n.object=this,t.push(n)}Es.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Cs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ss(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ac=new ao,oc=new G(.5,.5),sc=new K,cc=class{constructor(e=new bo,t=new bo,n=new bo,r=new bo,i=new bo,a=new bo){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=pt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ac.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ac.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ac)}intersectsSprite(e){return ac.center.set(0,0,0),ac.radius=.7071067811865476+oc.distanceTo(e.center),ac.applyMatrix4(e.matrixWorld),this.intersectsSphere(ac)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(sc.x=r.normal.x>0?e.max.x:e.min.x,sc.y=r.normal.y>0?e.max.y:e.min.y,sc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(sc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},lc=new sr,uc=class e{constructor(){this.coordinateSystem=pt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];lc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new cc),n[e].setFromProjectionMatrix(lc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new cc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},dc=class extends tr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},fc=class extends tr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},pc=class extends tr{constructor(e,t,n=m,i,a,o,s=r,c=r,l,u=T,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},i,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},mc=class extends pc{constructor(e,t=m,n=301,i,a,o=r,s=r,c,l=T){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},hc=class extends tr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},gc=class e extends go{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new J(c,3)),this.setAttribute(`normal`,new J(l,3)),this.setAttribute(`uv`,new J(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new K;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},_c=class e extends go{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new K,g=new K;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new J(o,3)),this.setAttribute(`normal`,new J(s,3)),this.setAttribute(`uv`,new J(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},vc=class e extends go{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new K,l=new G;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new J(a,3)),this.setAttribute(`normal`,new J(o,3)),this.setAttribute(`uv`,new J(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},yc=class e extends go{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new K,_=new K,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new J(u,3)),this.setAttribute(`normal`,new J(d,3)),this.setAttribute(`uv`,new J(f,2));function _(n){let i=p,a=new G,m=new K,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},bc=class e extends yc{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},xc=class e extends go{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new K,r=new K,i=new K;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new K;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new K;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new J(i,3)),this.setAttribute(`normal`,new J(i.slice(),3)),this.setAttribute(`uv`,new J(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new K,t=new K,n=new K,r=new K,o=new G,s=new G,c=new G;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Sc=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){W(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new G:new K);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new K,r=[],i=[],a=[],o=new K,s=new sr;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new K)}i[0]=new K,a[0]=new K;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(rn(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(rn(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Cc=class extends Sc{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new G){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},wc=class extends Cc{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function Tc(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Ec=new K,el=new K,tl=new Tc,nl=new Tc,rl=new Tc,il=class extends Sc{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new K){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(el.subVectors(r[0],r[1]).add(r[0]),c=el);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(Ec.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=Ec),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),tl.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),nl.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),rl.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(tl.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),nl.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),rl.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(tl.calc(s),nl.calc(s),rl.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new K().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function al(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function ol(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function sl(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var cl=class extends Sc{constructor(e=new G,t=new G,n=new G,r=new G){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new G){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(sl(e,r.x,i.x,a.x,o.x),sl(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ll=class extends Sc{constructor(e=new K,t=new K,n=new K,r=new K){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new K){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(sl(e,r.x,i.x,a.x,o.x),sl(e,r.y,i.y,a.y,o.y),sl(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ul=class extends Sc{constructor(e=new G,t=new G){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new G){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dl=class extends Sc{constructor(e=new K,t=new K){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new K){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new K){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fl=class extends Sc{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ol(e,r.x,i.x,a.x),ol(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pl=class extends Sc{constructor(e=new K,t=new K,n=new K){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new K){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ol(e,r.x,i.x,a.x),ol(e,r.y,i.y,a.y),ol(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ml=class extends Sc{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new G){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(al(o,s.x,c.x,l.x,u.x),al(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new G().fromArray(n))}return this}},hl=Object.freeze({__proto__:null,ArcCurve:wc,CatmullRomCurve3:il,CubicBezierCurve:cl,CubicBezierCurve3:ll,EllipseCurve:Cc,LineCurve:ul,LineCurve3:dl,QuadraticBezierCurve:fl,QuadraticBezierCurve3:pl,SplineCurve:ml}),gl=class extends Sc{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new hl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new hl[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},_l=class extends gl{constructor(e){super(),this.type=`Path`,this.currentPoint=new G,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ul(this.currentPoint.clone(),new G(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new fl(this.currentPoint.clone(),new G(e,t),new G(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new cl(this.currentPoint.clone(),new G(e,t),new G(n,r),new G(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new ml([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new Cc(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},vl=class extends _l{constructor(e){super(e),this.uuid=nn(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new _l().fromJSON(n))}return this}};function yl(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=bl(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=eu(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return Sl(a,o,n,s,c,l,0),o}function bl(e,t,n,r,i){let a;if(i===wu(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=xu(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=xu(i/r|0,e[i],e[i+1],a);return a&&pu(a,a.next)&&(Su(a),a=a.next),a}function xl(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(pu(n,n.next)||fu(n.prev,n,n.next)===0)){if(Su(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function Sl(e,t,n,r,i,a,o){if(!e)return;!o&&a&&au(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?wl(e,r,i,a):Cl(e))t.push(c.i,e.i,l.i),Su(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=Tl(xl(e),t),Sl(e,t,n,r,i,a,2)):o===2&&El(e,t,n,r,i,a):Sl(xl(e),t,n,r,i,a,1);break}}}function Cl(e){let t=e.prev,n=e,r=e.next;if(fu(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&uu(i,s,a,c,o,l,m.x,m.y)&&fu(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function wl(e,t,n,r){let i=e.prev,a=e,o=e.next;if(fu(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=su(p,m,t,n,r),v=su(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&uu(s,u,c,d,l,f,y.x,y.y)&&fu(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&uu(s,u,c,d,l,f,b.x,b.y)&&fu(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&uu(s,u,c,d,l,f,y.x,y.y)&&fu(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&uu(s,u,c,d,l,f,b.x,b.y)&&fu(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Tl(e,t){let n=e;do{let r=n.prev,i=n.next.next;!pu(r,i)&&mu(r,n,n.next,i)&&vu(r,i)&&vu(i,r)&&(t.push(r.i,n.i,i.i),Su(n),Su(n.next),n=e=i),n=n.next}while(n!==e);return xl(n)}function El(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&du(o,e)){let s=bu(o,e);o=xl(o,o.next),s=xl(s,s.next),Sl(o,t,n,r,i,a,0),Sl(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function eu(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=bl(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(cu(o))}i.sort(tu);for(let e=0;e<i.length;e++)n=nu(i[e],n);return n}function tu(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function nu(e,t){let n=ru(e,t);if(!n)return t;let r=bu(n,e);return xl(r,r.next),xl(n,n.next)}function ru(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(pu(e,n))return n;do{if(pu(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&lu(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);vu(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&iu(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function iu(e,t){return fu(e.prev,e,t.prev)<0&&fu(t.next,e,e.next)<0}function au(e,t,n,r){let i=e;do i.z===0&&(i.z=su(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,ou(i)}function ou(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function su(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function cu(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function lu(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function uu(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&lu(e,t,n,r,i,a,o,s)}function du(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!_u(e,t)&&(vu(e,t)&&vu(t,e)&&yu(e,t)&&(fu(e.prev,e,t.prev)||fu(e,t.prev,t))||pu(e,t)&&fu(e.prev,e,e.next)>0&&fu(t.prev,t,t.next)>0)}function fu(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function pu(e,t){return e.x===t.x&&e.y===t.y}function mu(e,t,n,r){let i=gu(fu(e,t,n)),a=gu(fu(e,t,r)),o=gu(fu(n,r,e)),s=gu(fu(n,r,t));return!!(i!==a&&o!==s||i===0&&hu(e,n,t)||a===0&&hu(e,r,t)||o===0&&hu(n,e,r)||s===0&&hu(n,t,r))}function hu(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function gu(e){return e>0?1:e<0?-1:0}function _u(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&mu(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function vu(e,t){return fu(e.prev,e,e.next)<0?fu(e,t,e.next)>=0&&fu(e,e.prev,t)>=0:fu(e,t,e.prev)<0||fu(e,e.next,t)<0}function yu(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function bu(e,t){let n=Cu(e.i,e.x,e.y),r=Cu(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function xu(e,t,n,r){let i=Cu(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function Su(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Cu(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function wu(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var Tu=class{static triangulate(e,t,n=2){return yl(e,t,n)}},Eu=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];ed(e),td(n,e);let a=e.length;t.forEach(ed);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,td(n,t[e]);let o=Tu.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function ed(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function td(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var nd=class e extends go{constructor(e=new vl([new G(.5,.5),new G(-.5,.5),new G(-.5,-.5),new G(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new J(r,3)),this.setAttribute(`uv`,new J(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?rd:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new K,b=new K,x=new K}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;Eu.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];Eu.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||xt(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new G(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new G(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,P=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),P=P.concat(N)}let F;if(p===0)F=Eu.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);ee(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);ee(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}F=Eu.triangulateShape(e,t)}let I=F.length,L=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],P[e],L):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ee(x.x,x.y,x.z)):ee(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],P[t],L):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ee(x.x,x.y,x.z)):ee(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);ee(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?ee(i.x,i.y+g[s-1].y,g[s-1].x+n):ee(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<I;e++){let n=F[e];te(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<I;e++){let n=F[e];te(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<I;e++){let t=F[e];te(t[2],t[1],t[0])}for(let e=0;e<I;e++){let t=F[e];te(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;R(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];R(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function R(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ne(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ee(e,t,n){a.push(e),a.push(t),a.push(n)}function te(e,t,i){z(e),z(t),z(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);B(o[0]),B(o[1]),B(o[2])}function ne(e,t,i,a){z(e),z(t),z(a),z(t),z(i),z(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);B(s[0]),B(s[1]),B(s[3]),B(s[1]),B(s[2]),B(s[3])}function z(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function B(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return id(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new hl[i.type]().fromJSON(i)),new e(r,t.options)}},rd={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new G(a,o),new G(s,c),new G(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new G(o,1-c),new G(l,1-d),new G(f,1-m),new G(h,1-_)]:[new G(s,1-c),new G(u,1-d),new G(p,1-m),new G(g,1-_)]}};function id(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var ad=class e extends xc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},od=class e extends go{constructor(e=[new G(0,-.5),new G(.5,0),new G(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=rn(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new K,d=new G,f=new K,p=new K,m=new K,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new J(a,3)),this.setAttribute(`uv`,new J(o,2)),this.setAttribute(`normal`,new J(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},sd=class e extends go{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new J(p,3)),this.setAttribute(`normal`,new J(m,3)),this.setAttribute(`uv`,new J(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},cd=class e extends go{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new K,d=new K,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new J(p,3)),this.setAttribute(`normal`,new J(m,3)),this.setAttribute(`uv`,new J(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},ld=class e extends go{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new K,f=new K,p=new K;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new J(c,3)),this.setAttribute(`normal`,new J(l,3)),this.setAttribute(`uv`,new J(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},ud=class e extends go{constructor(e=new pl(new K(-1,-1,0),new K(-1,1,0),new K(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new K,s=new K,c=new G,l=new K,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),h()})(),this.setIndex(p),this.setAttribute(`position`,new J(u,3)),this.setAttribute(`normal`,new J(d,3)),this.setAttribute(`uv`,new J(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function h(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new hl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function dd(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(pd(i))i.isRenderTargetTexture?(W(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(pd(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function fd(e){let t={};for(let n=0;n<e.length;n++){let r=dd(e[n]);for(let e in r)t[e]=r[e]}return t}function pd(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function md(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function hd(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:vn.workingColorSpace}var gd={clone:dd,merge:fd},_d=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yd=class extends So{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_d,this.fragmentShader=vd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=dd(e.uniforms),this.uniformsGroups=md(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new q().setHex(r.value);break;case`v2`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new K().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new nr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new mn().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new sr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},bd=class extends yd{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},xd=class extends So{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new q(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new G(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _r,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Sd=class extends xd{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new G(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new q(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new q(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new q(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return rn(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return St(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){St(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Cd=class extends So{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=it,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wd=class extends So{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Td(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Ed(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var ef=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},tf=class extends ef{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nt,endingEnd:nt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case rt:i=e,o=2*t-n;break;case U:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case rt:a=e,s=2*n-t;break;case U:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},nf=class extends ef{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},rf=class extends ef{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},af=class extends ef{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=cf(n,t,g,y,r);i[p]=of(x,o,_,b,m)}return i}};function of(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function sf(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function cf(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=of(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=sf(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var lf=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Td(t,this.TimeBufferType),this.values=Td(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Td(e.times,Array),values:Td(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Ed(e.settings)&&(n.settings={inTangents:Td(e.settings.inTangents,Array),outTangents:Td(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new rf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new nf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new tf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new af(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ee:t=this.InterpolantFactoryMethodDiscrete;break;case et:t=this.InterpolantFactoryMethodLinear;break;case H:t=this.InterpolantFactoryMethodSmooth;break;case tt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return W(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ee;case this.InterpolantFactoryMethodLinear:return et;case this.InterpolantFactoryMethodSmooth:return H;case this.InterpolantFactoryMethodBezier:return tt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Ed(this.settings)&&(uf(this.settings.inTangents,e),uf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Ed(this.settings)&&(df(this.settings.inTangents,e),df(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(xt(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(xt(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){xt(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){xt(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ht(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){xt(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===H,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Ed(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function uf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function df(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}lf.prototype.ValueTypeName=``,lf.prototype.TimeBufferType=Float32Array,lf.prototype.ValueBufferType=Float32Array,lf.prototype.DefaultInterpolation=et;var ff=class extends lf{constructor(e,t,n){super(e,t,n)}};ff.prototype.ValueTypeName=`bool`,ff.prototype.ValueBufferType=Array,ff.prototype.DefaultInterpolation=Ee,ff.prototype.InterpolantFactoryMethodLinear=void 0,ff.prototype.InterpolantFactoryMethodSmooth=void 0;var pf=class extends lf{constructor(e,t,n,r){super(e,t,n,r)}};pf.prototype.ValueTypeName=`color`;var mf=class extends lf{constructor(e,t,n,r){super(e,t,n,r)}};mf.prototype.ValueTypeName=`number`;var hf=class extends ef{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)dn.slerpFlat(i,0,a,c-o,a,c,s);return i}},gf=class extends lf{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new hf(this.times,this.values,this.getValueSize(),e)}};gf.prototype.ValueTypeName=`quaternion`,gf.prototype.InterpolantFactoryMethodSmooth=void 0;var _f=class extends lf{constructor(e,t,n){super(e,t,n)}};_f.prototype.ValueTypeName=`string`,_f.prototype.ValueBufferType=Array,_f.prototype.DefaultInterpolation=Ee,_f.prototype.InterpolantFactoryMethodLinear=void 0,_f.prototype.InterpolantFactoryMethodSmooth=void 0;var vf=class extends lf{constructor(e,t,n,r){super(e,t,n,r)}};vf.prototype.ValueTypeName=`vector`;var yf={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(bf(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!bf(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function bf(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var xf=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},Sf=class{constructor(e){this.manager=e===void 0?xf:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Sf.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var Cf=new WeakMap,wf=class extends Sf{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=yf.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=Cf.get(a);e===void 0&&(e=[],Cf.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=gt(`img`);function s(){l(),t&&t(this);let n=Cf.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}Cf.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),yf.remove(`image:${e}`);let n=Cf.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}Cf.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),yf.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},Tf=class extends Sf{constructor(e){super(e)}load(e,t,n,r){let i=new tr,a=new wf(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},Ef=class extends li{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new q(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ep=new sr,tp=new K,np=new K,rp=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new G(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new sr,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cc,this._frameExtents=new G(1,1),this._viewportCount=1,this._viewports=[new nr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;tp.setFromMatrixPosition(e.matrixWorld),t.position.copy(tp),np.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(np),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){ep.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ep,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ep)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ip=new K,ap=new dn,op=new K,sp=class extends li{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new sr,this.projectionMatrix=new sr,this.projectionMatrixInverse=new sr,this.coordinateSystem=pt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ip,ap,op),op.x===1&&op.y===1&&op.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ip,ap,op.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ip,ap,op),op.x===1&&op.y===1&&op.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ip,ap,op.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},cp=new K,lp=new G,up=new G,dp=class extends sp{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=tn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(en*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return tn*2*Math.atan(Math.tan(en*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){cp.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(cp.x,cp.y).multiplyScalar(-e/cp.z),cp.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(cp.x,cp.y).multiplyScalar(-e/cp.z)}getViewSize(e,t){return this.getViewBounds(e,lp,up),t.subVectors(up,lp)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(en*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},fp=class extends sp{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},pp=class extends rp{constructor(){super(new fp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},mp=class extends Ef{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(li.DEFAULT_UP),this.updateMatrix(),this.target=new li,this.shadow=new pp}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},hp=class extends go{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},gp=-90,_p=1,vp=class extends li{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new dp(gp,_p,e,t);r.layers=this.layers,this.add(r);let i=new dp(gp,_p,e,t);i.layers=this.layers,this.add(i);let a=new dp(gp,_p,e,t);a.layers=this.layers,this.add(a);let o=new dp(gp,_p,e,t);o.layers=this.layers,this.add(o);let s=new dp(gp,_p,e,t);s.layers=this.layers,this.add(s);let c=new dp(gp,_p,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},yp=class extends dp{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},bp=RegExp(`[\\[\\]\\.:\\/]`,`g`),xp=`[^\\[\\]\\.:\\/]`,Sp=`((?:WC+[\\/:])*)`.replace(`WC`,xp),Cp=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,xp),wp=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,xp),Tp=RegExp(`^`+Sp+`([^\\[\\]:\\/]+)?`+Cp+wp+`$`),Ep=[`material`,`materials`,`bones`,`map`],em=[`__proto__`,`constructor`,`prototype`],tm=class{constructor(e,t,n){let r=n||nm.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},nm=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(bp,``)}static parseTrackName(e){let t=Tp.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Ep.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){W(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(em.includes(r)||em.includes(n.objectIndex)||em.includes(i)||em.includes(a)){xt(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){xt(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){xt(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){xt(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){xt(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){xt(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){xt(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){xt(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){xt(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){xt(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){xt(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){xt(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};nm.Composite=tm,nm.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},nm.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},nm.prototype.GetterByBindingType=[nm.prototype._getValue_direct,nm.prototype._getValue_array,nm.prototype._getValue_arrayElement,nm.prototype._getValue_toArray],nm.prototype.SetterByBindingTypeAndVersioning=[[nm.prototype._setValue_direct,nm.prototype._setValue_direct_setNeedsUpdate,nm.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[nm.prototype._setValue_array,nm.prototype._setValue_array_setNeedsUpdate,nm.prototype._setValue_array_setMatrixWorldNeedsUpdate],[nm.prototype._setValue_arrayElement,nm.prototype._setValue_arrayElement_setNeedsUpdate,nm.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[nm.prototype._setValue_fromArray,nm.prototype._setValue_fromArray_setNeedsUpdate,nm.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};var rm=function(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}();function im(e){Math.abs(e)>65504&&W(`DataUtils.toHalfFloat(): Value out of range.`),e=rn(e,-65504,65504),rm.floatView[0]=e;let t=rm.uint32View[0],n=t>>23&511;return rm.baseTable[n]+((t&8388607)>>rm.shiftTable[n])}function am(e){let t=e>>10;return rm.uint32View[0]=rm.mantissaTable[rm.offsetTable[t]+(e&1023)]+rm.exponentTable[t],rm.floatView[0]}var om=class{static toHalfFloat(e){return im(e)}static fromHalfFloat(e){return am(e)}};function sm(e,t,n,r){let i=cm(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case j:return e*t*4/i.components*i.byteLength;case M:case N:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case P:case F:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case L:case ee:return Math.max(e,16)*Math.max(t,8)/4;case I:case R:return Math.max(e,8)*Math.max(t,8)/2;case te:case ne:case B:case V:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case z:case re:case ie:case ae:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case oe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case se:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ce:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case le:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ue:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case de:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case fe:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case pe:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case me:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case he:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case ge:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case _e:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case ve:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ye:case be:case xe:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Se:case Ce:return Math.ceil(e/4)*Math.ceil(t/4)*8;case we:case Te:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function cm(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?W(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function lm(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function um(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var dm={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},fm=class extends ir{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new dc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new gc(5,5,5),i=new yd({name:`CubemapFromEquirect`,uniforms:dd(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new ys(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new vp(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},pm=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new vp(1,10,null),this._boxMesh=new ys(new gc(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=_m(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_m(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function mm(e,t,n){return new fm(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:st,depthBuffer:n})}function hm(e,t,n){return new yd({name:e,uniforms:t,vertexShader:dm.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function gm(e){return hm(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function _m(e){return hm(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var vm=256,ym=256,bm=512,xm=class{constructor(e){this._cubeMapGenerator=new pm(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(sn(6/i),16),vm),s=Math.min(2*a,ym),c=2/s,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=mm(a,!1,!1),n.texture.minFilter=o);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Sm());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/s),f.sourceSize.value=s,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(sn(n),ym),bm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=mm(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Sm(){return hm(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Y={common:{diffuse:{value:new q(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new mn},alphaMap:{value:null},alphaMapTransform:{value:new mn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new mn}},envmap:{envMap:{value:null},envMapRotation:{value:new mn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new mn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new mn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new mn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new mn},normalScale:{value:new G(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new mn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new mn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new mn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new mn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new q(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new q(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new mn},alphaTest:{value:0},uvTransform:{value:new mn}},sprite:{diffuse:{value:new q(0xffffff)},opacity:{value:1},center:{value:new G(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new mn},alphaMap:{value:null},alphaMapTransform:{value:new mn},alphaTest:{value:0}}},Cm={basic:{uniforms:fd([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.fog]),vertexShader:dm.meshbasic_vert,fragmentShader:dm.meshbasic_frag},lambert:{uniforms:fd([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new q(0)},envMapIntensity:{value:1}}]),vertexShader:dm.meshlambert_vert,fragmentShader:dm.meshlambert_frag},phong:{uniforms:fd([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new q(0)},specular:{value:new q(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:dm.meshphong_vert,fragmentShader:dm.meshphong_frag},standard:{uniforms:fd([Y.common,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.roughnessmap,Y.metalnessmap,Y.fog,Y.lights,{emissive:{value:new q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dm.meshphysical_vert,fragmentShader:dm.meshphysical_frag},toon:{uniforms:fd([Y.common,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.gradientmap,Y.fog,Y.lights,{emissive:{value:new q(0)}}]),vertexShader:dm.meshtoon_vert,fragmentShader:dm.meshtoon_frag},matcap:{uniforms:fd([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,{matcap:{value:null}}]),vertexShader:dm.meshmatcap_vert,fragmentShader:dm.meshmatcap_frag},points:{uniforms:fd([Y.points,Y.fog]),vertexShader:dm.points_vert,fragmentShader:dm.points_frag},dashed:{uniforms:fd([Y.common,Y.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dm.linedashed_vert,fragmentShader:dm.linedashed_frag},depth:{uniforms:fd([Y.common,Y.displacementmap]),vertexShader:dm.depth_vert,fragmentShader:dm.depth_frag},normal:{uniforms:fd([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,{opacity:{value:1}}]),vertexShader:dm.meshnormal_vert,fragmentShader:dm.meshnormal_frag},sprite:{uniforms:fd([Y.sprite,Y.fog]),vertexShader:dm.sprite_vert,fragmentShader:dm.sprite_frag},background:{uniforms:{uvTransform:{value:new mn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dm.background_vert,fragmentShader:dm.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new mn}},vertexShader:dm.backgroundCube_vert,fragmentShader:dm.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dm.cube_vert,fragmentShader:dm.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dm.equirect_vert,fragmentShader:dm.equirect_frag},distance:{uniforms:fd([Y.common,Y.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dm.distance_vert,fragmentShader:dm.distance_frag},shadow:{uniforms:fd([Y.lights,Y.fog,{color:{value:new q(0)},opacity:{value:1}}]),vertexShader:dm.shadow_vert,fragmentShader:dm.shadow_frag}};Cm.physical={uniforms:fd([Cm.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new mn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new mn},clearcoatNormalScale:{value:new G(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new mn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new mn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new mn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new mn},sheen:{value:0},sheenColor:{value:new q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new mn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new mn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new mn},transmissionSamplerSize:{value:new G},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new mn},attenuationDistance:{value:0},attenuationColor:{value:new q(0)},specularColor:{value:new q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new mn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new mn},anisotropyVector:{value:new G},anisotropyMap:{value:null},anisotropyMapTransform:{value:new mn}}]),vertexShader:dm.meshphysical_vert,fragmentShader:dm.meshphysical_frag};var wm={r:0,b:0,g:0},Tm=new sr,Em=new mn;Em.set(-1,0,0,0,1,0,0,0,1);function eh(e,t,n,r,i,a){let o=new q(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new xm(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(wm,hd(e)),n.buffers.color.setClear(wm.r,wm.g,wm.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new ys(new gc(1,1,1),new yd({name:`BackgroundCubeMaterial`,uniforms:dd(Cm.backgroundCube.uniforms),vertexShader:Cm.backgroundCube.vertexShader,fragmentShader:Cm.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Tm.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Em),l.material.toneMapped=vn.getTransfer(i.colorSpace)!==lt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new ys(new sd(2,2),new yd({name:`BackgroundMaterial`,uniforms:dd(Cm.background.uniforms),vertexShader:Cm.background.vertexShader,fragmentShader:Cm.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=vn.getTransfer(i.colorSpace)!==lt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function th(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function nh(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function rh(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(W(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&W(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&W(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function ih(e){let t=this,n=null,r=0,i=!1,a=!1,o=new bo,s=new mn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var ah=256,oh=3,sh=20,ch=256,lh=16,uh=3,dh=new K,fh=new q,ph=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new pm(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=dh}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(fh));let h=new vp(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ah,sn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?ah:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=mm(e,!1,!1),n=Math.log2(e)-oh;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=mm(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=mh(),this._integrationMaterial=hh());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/lh);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-uh)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(ch*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=gh());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function mh(){return hm(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ch}u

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
	`)}function hh(){return hm(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:lh}},`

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
	`)}function gh(){return hm(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${sh}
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
	`)}function _h(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new fm(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new ph(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new ph(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function vh(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&St(`WebGLRenderer: `+e+` extension not supported.`),t}}}function yh(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?to:eo)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function bh(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function xh(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:xt(`WebGLInfo: Unknown draw mode:`,r)}}}}function Sh(e,t,n){let r=new WeakMap,i=new nr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new ar(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new G(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function Ch(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var wh={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Th(e,t,n,r,i,a){let o=new ir(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new go;u.setAttribute(`position`,new J([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new J([0,2,0,0,2,0],2));let d=new bd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ys(u,d),p=new fp(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new ir(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new ir(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new pc(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,_=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},vn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=wh[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var Eh=new tr,eg=new pc(1,1),tg=new mc(1),ng=new ar,rg=new or,ig=new dc,ag=[],og=[],sg=new Float32Array(16),cg=new Float32Array(9),lg=new Float32Array(4);function ug(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=ag[i];if(a===void 0&&(a=new Float32Array(i),ag[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function dg(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function fg(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function pg(e,t){let n=og[t];n===void 0&&(n=new Int32Array(t),og[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function mg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function hg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(dg(n,t))return;e.uniform2fv(this.addr,t),fg(n,t)}}function gg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(dg(n,t))return;e.uniform3fv(this.addr,t),fg(n,t)}}function _g(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(dg(n,t))return;e.uniform4fv(this.addr,t),fg(n,t)}}function vg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(dg(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),fg(n,t)}else{if(dg(n,r))return;lg.set(r),e.uniformMatrix2fv(this.addr,!1,lg),fg(n,r)}}function yg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(dg(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),fg(n,t)}else{if(dg(n,r))return;cg.set(r),e.uniformMatrix3fv(this.addr,!1,cg),fg(n,r)}}function bg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(dg(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),fg(n,t)}else{if(dg(n,r))return;sg.set(r),e.uniformMatrix4fv(this.addr,!1,sg),fg(n,r)}}function xg(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Sg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(dg(n,t))return;e.uniform2iv(this.addr,t),fg(n,t)}}function Cg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(dg(n,t))return;e.uniform3iv(this.addr,t),fg(n,t)}}function wg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(dg(n,t))return;e.uniform4iv(this.addr,t),fg(n,t)}}function Tg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Eg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(dg(n,t))return;e.uniform2uiv(this.addr,t),fg(n,t)}}function e_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(dg(n,t))return;e.uniform3uiv(this.addr,t),fg(n,t)}}function t_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(dg(n,t))return;e.uniform4uiv(this.addr,t),fg(n,t)}}function n_(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function r_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?n_(eg):Eh,n.setTexture2D(t||a,i)}function i_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||rg,i)}function a_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?n_(tg):ig,n.setTextureCube(t||a,i)}function o_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||ng,i)}function s_(e){switch(e){case 5126:return mg;case 35664:return hg;case 35665:return gg;case 35666:return _g;case 35674:return vg;case 35675:return yg;case 35676:return bg;case 5124:case 35670:return xg;case 35667:case 35671:return Sg;case 35668:case 35672:return Cg;case 35669:case 35673:return wg;case 5125:return Tg;case 36294:return Eg;case 36295:return e_;case 36296:return t_;case 35678:case 36198:case 36298:case 36306:case 35682:return r_;case 35679:case 36299:case 36307:return i_;case 35680:case 36300:case 36308:case 36293:return a_;case 36289:case 36303:case 36311:case 36292:return o_}}function c_(e,t){e.uniform1fv(this.addr,t)}function l_(e,t){let n=ug(t,this.size,2);e.uniform2fv(this.addr,n)}function u_(e,t){let n=ug(t,this.size,3);e.uniform3fv(this.addr,n)}function d_(e,t){let n=ug(t,this.size,4);e.uniform4fv(this.addr,n)}function f_(e,t){let n=ug(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function p_(e,t){let n=ug(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function m_(e,t){let n=ug(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function h_(e,t){e.uniform1iv(this.addr,t)}function g_(e,t){e.uniform2iv(this.addr,t)}function __(e,t){e.uniform3iv(this.addr,t)}function v_(e,t){e.uniform4iv(this.addr,t)}function y_(e,t){e.uniform1uiv(this.addr,t)}function b_(e,t){e.uniform2uiv(this.addr,t)}function x_(e,t){e.uniform3uiv(this.addr,t)}function S_(e,t){e.uniform4uiv(this.addr,t)}function C_(e,t,n){let r=this.cache,i=t.length,a=pg(n,i),o;dg(r,a)||(e.uniform1iv(this.addr,a),fg(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?n_(eg):Eh;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function w_(e,t,n){let r=this.cache,i=t.length,a=pg(n,i);dg(r,a)||(e.uniform1iv(this.addr,a),fg(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||rg,a[e])}function T_(e,t,n){let r=this.cache,i=t.length,a=pg(n,i),o;dg(r,a)||(e.uniform1iv(this.addr,a),fg(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?n_(tg):ig;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function E_(e,t,n){let r=this.cache,i=t.length,a=pg(n,i);dg(r,a)||(e.uniform1iv(this.addr,a),fg(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||ng,a[e])}function e1(e){switch(e){case 5126:return c_;case 35664:return l_;case 35665:return u_;case 35666:return d_;case 35674:return f_;case 35675:return p_;case 35676:return m_;case 5124:case 35670:return h_;case 35667:case 35671:return g_;case 35668:case 35672:return __;case 35669:case 35673:return v_;case 5125:return y_;case 36294:return b_;case 36295:return x_;case 36296:return S_;case 35678:case 36198:case 36298:case 36306:case 35682:return C_;case 35679:case 36299:case 36307:return w_;case 35680:case 36300:case 36308:case 36293:return T_;case 36289:case 36303:case 36311:case 36292:return E_}}var t1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=s_(t.type)}},n1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=e1(t.type)}},r1=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},i1=/(\w+)(\])?(\[|\.)?/g;function a1(e,t){e.seq.push(t),e.map[t.id]=t}function o1(e,t,n){let r=e.name,i=r.length;for(i1.lastIndex=0;;){let a=i1.exec(r),o=i1.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){a1(n,l===void 0?new t1(s,e,t):new n1(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new r1(s),a1(n,e)),n=e}}}var s1=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);o1(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function c1(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var l1=37297,u1=0;function d1(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var f1=new mn;function p1(e){vn._getMatrix(f1,vn.workingColorSpace,e);let t=`mat3( ${f1.elements.map(e=>e.toFixed(4))} )`;switch(vn.getTransfer(e)){case ct:return[t,`LinearTransferOETF`];case lt:return[t,`sRGBTransferOETF`];default:return W(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function m1(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+d1(e.getShaderSource(t),r)}return i}var h1={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},g1=new K;function _1(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function v1(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function y1(e){return e!==``}function b1(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function x1(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var S1=/^[ \t]*#include +<([\w\d./]+)>/gm;function C1(e){return e.replace(S1,w1)}function w1(e,t){let n=dm[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return C1(n)}var T1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function E1(e){return e.replace(T1,e0)}function e0(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function t0(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var n0={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},r0={302:`ENVMAP_MODE_REFRACTION`},i0={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function a0(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return n0[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:r0[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:i0[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(y1).join(`
`),p=_1(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(y1).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(y1).join(`
`)).length>0&&(g+=`
`)):(h=[t0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(y1).join(`
`),g=[t0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:dm.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=h1[t];return n===void 0?(W(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,dm.colorspace_pars_fragment,function(e,t){let n=p1(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(vn.getLuminanceCoefficients(g1),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${g1.x.toFixed(4)}, ${g1.y.toFixed(4)}, ${g1.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(y1).join(`
`)),o=C1(o),o=b1(o,n),o=x1(o,n),s=C1(s),s=b1(s,n),s=x1(s,n),o=E1(o),s=E1(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=c1(i,i.VERTEX_SHADER,v),x=c1(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=m1(i,b,`vertex`),n=m1(i,x,`fragment`);xt(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):W(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new s1(i,m),w=v1(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,l1)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=u1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var o0=0,s0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new c0(e),t.set(e,n)),n}},c0=class{constructor(e){this.id=o0++,this.code=e,this.usedTimes=0}};function l0(e,t,n,r,i,a){let o=new vr,s=new s0,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&W(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=Cm[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,F=!!i.map,I=!!i.matcap,L=!!x,R=L&&x.isPMREMTexture===!0,ee=!!i.aoMap,te=!!i.lightMap,ne=!!i.bumpMap&&i.wireframe===!1,z=!!i.normalMap,B=!!i.displacementMap,V=!!i.emissiveMap,re=!!i.metalnessMap,ie=!!i.roughnessMap,ae=i.anisotropy>0,oe=i.clearcoat>0,se=i.diffuseRoughness>0,ce=i.dispersion>0,le=i.retroreflectivity>0,ue=i.iridescence>0,de=i.sheen>0,fe=i.transmission>0,pe=ae&&!!i.anisotropyMap,me=oe&&!!i.clearcoatMap,he=oe&&!!i.clearcoatNormalMap,ge=oe&&!!i.clearcoatRoughnessMap,_e=se&&!!i.diffuseRoughnessMap,ve=ue&&!!i.iridescenceMap,ye=ue&&!!i.iridescenceThicknessMap,be=de&&!!i.sheenColorMap,xe=de&&!!i.sheenRoughnessMap,Se=!!i.specularMap,Ce=!!i.specularColorMap,we=!!i.specularIntensityMap,Te=fe&&!!i.transmissionMap,Ee=fe&&!!i.thicknessMap,et=!!i.gradientMap,H=!!i.alphaMap,tt=i.alphaTest>0,nt=!!i.alphaHash,rt=!!i.extensions,U=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(U=e.toneMapping);let it=R?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,at={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:vn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:F,matcap:I,envMap:L,envMapMode:L&&x.mapping,envMapPMREM:R,envMapMaxLod:R?it.length-1:null,envMapSize:R?it[0].width:null,aoMap:ee,lightMap:te,bumpMap:ne,normalMap:z,displacementMap:B,emissiveMap:V,normalMapObjectSpace:z&&i.normalMapType===1,normalMapTangentSpace:z&&i.normalMapType===0,packedNormalMap:z&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:re,roughnessMap:ie,anisotropy:ae,anisotropyMap:pe,clearcoat:oe,clearcoatMap:me,clearcoatNormalMap:he,clearcoatRoughnessMap:ge,diffuseRoughness:se,diffuseRoughnessMap:_e,dispersion:ce,retroreflection:le,iridescence:ue,iridescenceMap:ve,iridescenceThicknessMap:ye,sheen:de,sheenColorMap:be,sheenRoughnessMap:xe,specularMap:Se,specularColorMap:Ce,specularIntensityMap:we,transmission:fe,transmissionMap:Te,thicknessMap:Ee,gradientMap:et,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:H,alphaTest:tt,alphaHash:nt,combine:i.combine,mapUv:F&&p(i.map.channel),aoMapUv:ee&&p(i.aoMap.channel),lightMapUv:te&&p(i.lightMap.channel),bumpMapUv:ne&&p(i.bumpMap.channel),normalMapUv:z&&p(i.normalMap.channel),displacementMapUv:B&&p(i.displacementMap.channel),emissiveMapUv:V&&p(i.emissiveMap.channel),metalnessMapUv:re&&p(i.metalnessMap.channel),roughnessMapUv:ie&&p(i.roughnessMap.channel),anisotropyMapUv:pe&&p(i.anisotropyMap.channel),clearcoatMapUv:me&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:he&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ge&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_e&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:ve&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:be&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:xe&&p(i.sheenRoughnessMap.channel),specularMapUv:Se&&p(i.specularMap.channel),specularColorMapUv:Ce&&p(i.specularColorMap.channel),specularIntensityMapUv:we&&p(i.specularIntensityMap.channel),transmissionMapUv:Te&&p(i.transmissionMap.channel),thicknessMapUv:Ee&&p(i.thicknessMap.channel),alphaMapUv:H&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(z||ae),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(F||H),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&z===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:U,decodeVideoTexture:F&&i.map.isVideoTexture===!0&&vn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:V&&i.emissiveMap.isVideoTexture===!0&&vn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:rt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(rt&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return at.vertexUv1s=c.has(1),at.vertexUv2s=c.has(2),at.vertexUv3s=c.has(3),c.clear(),at},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=Cm[t];n=gd.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new a0(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function u0(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function d0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function f0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function p0(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||d0),r.length>1&&r.sort(t||f0),i.length>1&&i.sort(t||f0)}}}function m0(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new p0,e.set(t,[i])):n>=r.length?(i=new p0,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function h0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new K,color:new q};break;case`SpotLight`:n={position:new K,direction:new K,color:new q,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new K,color:new q,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new K,skyColor:new q,groundColor:new q};break;case`RectAreaLight`:n={color:new q,position:new K,halfWidth:new K,halfHeight:new K}}return e[t.id]=n,n}}}function g0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var _0=0;function v0(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function y0(e){let t=new h0,n=g0(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new K,a=new sr,o=new sr;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(v0);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Y.LTC_FLOAT_1,r.rectAreaLTC2=Y.LTC_FLOAT_2):(r.rectAreaLTC1=Y.LTC_HALF_1,r.rectAreaLTC2=Y.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=_0++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function b0(e){let t=new y0(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function x0(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new b0(e),t.set(n,[a])):r>=i.length?(a=new b0(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var S0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,C0=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,w0=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],T0=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],E0=new sr,ev=new K,tv=new K;function nv(e,t,n){let i=new cc,a=new G,s=new G,c=new nr,l=new Cd,u=new wd,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},_=new yd({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new G},radius:{value:4}},vertexShader:S0,fragmentShader:C0}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new go;y.setAttribute(`position`,new Ea(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new ys(y,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(W(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){W(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),s.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(s.x=Math.floor(f/y.x),a.x=s.x*y.x,p.mapSize.x=s.x),a.y>f&&(s.y=Math.floor(f/y.y),a.y=s.y*y.y,p.mapSize.y=s.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){W(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new ir(a.x,a.y,{format:k,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new pc(a.x,a.y,h),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=T,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r}else d.isPointLight?(p.map=new fm(a.x),p.map.depthTexture=new mc(a.x,m)):(p.map=new ir(a.x,a.y),p.map.depthTexture=new pc(a.x,a.y,m)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=T,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let r=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),ev.setFromMatrixPosition(d.matrixWorld),e.position.copy(ev),tv.copy(e.position),tv.add(w0[t]),e.up.copy(T0[t]),e.lookAt(tv),e.updateMatrixWorld(),n.makeTranslation(-ev.x,-ev.y,-ev.z),E0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(E0,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),_.viewport(c)}i=p.getFrustum(t),E(n,l,r,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new ir(a.x,a.y,{format:k,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,_,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,r,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),s=n.material;if(Array.isArray(s)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)E(l[e],r,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function rv(e,t){let n=new function(){let t=!1,n=new nr,r=null,i=new nr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ne(e.DEPTH_TEST):z(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=wt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ne(e.STENCIL_TEST):z(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new q(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},F=e.getParameter(e.SCISSOR_BOX),I=e.getParameter(e.VIEWPORT),L=new nr().fromArray(F),R=new nr().fromArray(I);function ee(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let te={};te[e.TEXTURE_2D]=ee(e.TEXTURE_2D,e.TEXTURE_2D,1),te[e.TEXTURE_CUBE_MAP]=ee(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[e.TEXTURE_2D_ARRAY]=ee(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),te[e.TEXTURE_3D]=ee(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ne(e.DEPTH_TEST),r.setFunc(3),ie(!1),ae(1),ne(e.CULL_FACE),re(0);function ne(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function z(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let B={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};B[103]=e.MIN,B[104]=e.MAX;let V={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function re(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(z(e.BLEND),p=!1);else if(p===!1&&(ne(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:xt(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:xt(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:xt(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:xt(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(B[n],B[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(V[r],V[i],V[o],V[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ie(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function ae(t){t===0?z(e.CULL_FACE):(ne(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function oe(t,n,i){t?(ne(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):z(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ne,disable:z,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:re,setMaterial:function(t,a){t.side===2?z(e.CULL_FACE):ne(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ie(o),t.blending===1&&t.transparent===!1?re(0):re(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),oe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ne(e.SAMPLE_ALPHA_TO_COVERAGE):z(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ie,setCullFace:ae,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:oe,setScissorTest:function(t){t?ne(e.SCISSOR_TEST):z(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||te[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){xt(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){xt(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){xt(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){xt(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){xt(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){xt(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){xt(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){xt(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){xt(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){xt(`WebGLState:`,e)}},scissor:function(t){L.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),L.copy(t))},viewport:function(t){R.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),R.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new q(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,L.set(0,0,e.canvas.width,e.canvas.height),R.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function iv(l,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new G,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function D(e,t){return T?new OffscreenCanvas(e,t):gt(`canvas`)}function O(e,t,n){let r=1,i=Ce(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=D(n,a));let o=t?D(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),W(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&W(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.type===1015&&(u.has(`OES_texture_float_linear`)===!1||u.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function A(e){l.generateMipmap(e)}function j(e){return e.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?l.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function M(e,t,n,r,i,a=!1){if(e!==null){if(l[e]!==void 0)return l[e];W(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let o;r&&((o=u.get(`EXT_texture_norm16`))||W(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let s=t;if(t===l.RED&&(n===l.FLOAT&&(s=l.R32F),n===l.HALF_FLOAT&&(s=l.R16F),n===l.UNSIGNED_BYTE&&(s=l.R8),n===l.UNSIGNED_SHORT&&o&&(s=o.R16_EXT),n===l.SHORT&&o&&(s=o.R16_SNORM_EXT)),t===l.RED_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.R8UI),n===l.UNSIGNED_SHORT&&(s=l.R16UI),n===l.UNSIGNED_INT&&(s=l.R32UI),n===l.BYTE&&(s=l.R8I),n===l.SHORT&&(s=l.R16I),n===l.INT&&(s=l.R32I)),t===l.RG&&(n===l.FLOAT&&(s=l.RG32F),n===l.HALF_FLOAT&&(s=l.RG16F),n===l.UNSIGNED_BYTE&&(s=l.RG8),n===l.UNSIGNED_SHORT&&o&&(s=o.RG16_EXT),n===l.SHORT&&o&&(s=o.RG16_SNORM_EXT)),t===l.RG_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RG8UI),n===l.UNSIGNED_SHORT&&(s=l.RG16UI),n===l.UNSIGNED_INT&&(s=l.RG32UI),n===l.BYTE&&(s=l.RG8I),n===l.SHORT&&(s=l.RG16I),n===l.INT&&(s=l.RG32I)),t===l.RGB_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGB8UI),n===l.UNSIGNED_SHORT&&(s=l.RGB16UI),n===l.UNSIGNED_INT&&(s=l.RGB32UI),n===l.BYTE&&(s=l.RGB8I),n===l.SHORT&&(s=l.RGB16I),n===l.INT&&(s=l.RGB32I)),t===l.RGBA_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGBA8UI),n===l.UNSIGNED_SHORT&&(s=l.RGBA16UI),n===l.UNSIGNED_INT&&(s=l.RGBA32UI),n===l.BYTE&&(s=l.RGBA8I),n===l.SHORT&&(s=l.RGBA16I),n===l.INT&&(s=l.RGBA32I)),t===l.RGB&&(n===l.UNSIGNED_SHORT&&o&&(s=o.RGB16_EXT),n===l.SHORT&&o&&(s=o.RGB16_SNORM_EXT),n===l.UNSIGNED_INT_5_9_9_9_REV&&(s=l.RGB9_E5),n===l.UNSIGNED_INT_10F_11F_11F_REV&&(s=l.R11F_G11F_B10F)),t===l.RGBA){let e=a?ct:vn.getTransfer(i);n===l.FLOAT&&(s=l.RGBA32F),n===l.HALF_FLOAT&&(s=l.RGBA16F),n===l.UNSIGNED_BYTE&&(s=e===`srgb`?l.SRGB8_ALPHA8:l.RGBA8),n===l.UNSIGNED_SHORT&&o&&(s=o.RGBA16_EXT),n===l.SHORT&&o&&(s=o.RGBA16_SNORM_EXT),n===l.UNSIGNED_SHORT_4_4_4_4&&(s=l.RGBA4),n===l.UNSIGNED_SHORT_5_5_5_1&&(s=l.RGB5_A1)}return(s===l.R16F||s===l.R32F||s===l.RG16F||s===l.RG32F||s===l.RGBA16F||s===l.RGBA32F)&&u.get(`EXT_color_buffer_float`),s}function N(e,t){let n;return e?t===null||t===1014||t===1020?n=l.DEPTH24_STENCIL8:t===1015?n=l.DEPTH32F_STENCIL8:t===1012&&(n=l.DEPTH24_STENCIL8,W(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=l.DEPTH_COMPONENT24:t===1015?n=l.DEPTH_COMPONENT32F:t===1012&&(n=l.DEPTH_COMPONENT16),n}function P(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function F(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function I(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function L(e){ee(e.target)}function R(e){te(e.target)}function ee(e){e.removeEventListener(`dispose`,L),I(e),ne(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function te(e){e.removeEventListener(`dispose`,R),I(e),B(e)}function ne(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&z(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function z(e){let t=f.get(e);l.deleteTexture(t.__webglTexture);let n=e.source,r=S.get(n);delete r[t.__cacheKey],h.memory.textures--}function B(e){let t=f.get(e);t.__depthDisposeCallback&&t.__depthDisposeCallback();let n=e.depthTexture;if(n&&n.renderTarget===e&&ee(n),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)l.deleteFramebuffer(t.__webglFramebuffer[e][n]);else l.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)l.deleteFramebuffer(t.__webglFramebuffer[e]);else l.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&l.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&l.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&l.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let r=e.textures;for(let e=0,t=r.length;e<t;e++){let t=f.get(r[e]);t.__webglTexture&&(l.deleteTexture(t.__webglTexture),h.memory.textures--),f.remove(r[e])}f.remove(e)}let V=0;function re(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ie(e,t){let n=f.get(e);if(e.isVideoTexture&&function(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)W(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)W(`WebGLRenderer: Texture marked for update but image is incomplete`);else{pe(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);d.bindTexture(l.TEXTURE_2D,n.__webglTexture,l.TEXTURE0+t)}function ae(e,t){let n=f.get(e);e.version>0&&n.__version!==e.version?me(n,e,t):d.bindTexture(l.TEXTURE_CUBE_MAP,n.__webglTexture,l.TEXTURE0+t)}let oe={[e]:l.REPEAT,[t]:l.CLAMP_TO_EDGE,[n]:l.MIRRORED_REPEAT},se={[r]:l.NEAREST,[i]:l.NEAREST_MIPMAP_NEAREST,[a]:l.NEAREST_MIPMAP_LINEAR,[o]:l.LINEAR,[s]:l.LINEAR_MIPMAP_NEAREST,[c]:l.LINEAR_MIPMAP_LINEAR},ce={512:l.NEVER,519:l.ALWAYS,513:l.LESS,515:l.LEQUAL,514:l.EQUAL,518:l.GEQUAL,516:l.GREATER,517:l.NOTEQUAL};function le(e,t){let n=t.magFilter,a=t.minFilter;if(t.type===1015&&t.format!==1026&&t.format!==1027&&u.has(`OES_texture_float_linear`)===!1&&((n!==1003||a!==1003&&a!==1004)&&St(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),n=r,a=a!==1003&&a!==1006&&t.mipmaps.length>0?i:r),l.texParameteri(e,l.TEXTURE_WRAP_S,oe[t.wrapS]),l.texParameteri(e,l.TEXTURE_WRAP_T,oe[t.wrapT]),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,oe[t.wrapR]),l.texParameteri(e,l.TEXTURE_MAG_FILTER,se[n]),l.texParameteri(e,l.TEXTURE_MIN_FILTER,se[a]),t.compareFunction&&(l.texParameteri(e,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(e,l.TEXTURE_COMPARE_FUNC,ce[t.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||f.get(t).__currentAnisotropy){let n=u.get(`EXT_texture_filter_anisotropic`);l.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,p.getMaxAnisotropy())),f.get(t).__currentAnisotropy=t.anisotropy}}}function ue(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,L),F(t));let r=t.source,i=S.get(r);i===void 0&&(i={},S.set(r,i));let a=re(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:l.createTexture(),usedTimes:0},h.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&z(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function de(e,t,n){return Math.floor(Math.floor(e/n)/t)}function fe(e,t,n,r){let i=e.updateRanges;if(i.length===0)d.texSubImage2D(l.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=de(r.start,t.width,4),c=de(n.start,t.width,4);r.start<=o+1&&s===c&&de(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=d.getParameter(l.UNPACK_ROW_LENGTH),s=d.getParameter(l.UNPACK_SKIP_PIXELS),c=d.getParameter(l.UNPACK_SKIP_ROWS);d.pixelStorei(l.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),s=Math.ceil(a.count/4),c=o%t.width,u=Math.floor(o/t.width),f=s;d.pixelStorei(l.UNPACK_SKIP_PIXELS,c),d.pixelStorei(l.UNPACK_SKIP_ROWS,u),d.texSubImage2D(l.TEXTURE_2D,0,c,u,f,1,n,r,t.data)}e.clearUpdateRanges(),d.pixelStorei(l.UNPACK_ROW_LENGTH,o),d.pixelStorei(l.UNPACK_SKIP_PIXELS,s),d.pixelStorei(l.UNPACK_SKIP_ROWS,c)}}function pe(e,t,n){let r=l.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=l.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=l.TEXTURE_3D);let i=ue(e,t),a=t.source;d.bindTexture(r,e.__webglTexture,l.TEXTURE0+n);let o=f.get(a);if(a.version!==o.__version||i===!0){if(d.activeTexture(l.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=vn.getPrimaries(vn.workingColorSpace),n=t.colorSpace===``?null:vn.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment);let s=O(t.image,!1,p.maxTextureSize);s=Se(t,s);let c=m.convert(t.format,t.colorSpace),u=m.convert(t.type),f=M(t.internalFormat,c,u,t.normalized,t.colorSpace,t.isVideoTexture);le(r,t);let h,g=t.mipmaps,_=t.isVideoTexture!==!0,v=o.__version===void 0||i===!0,y=a.dataReady,x=P(t,s);if(t.isDepthTexture)f=N(t.format===E,t.type),v&&(_?d.texStorage2D(l.TEXTURE_2D,1,f,s.width,s.height):d.texImage2D(l.TEXTURE_2D,0,f,s.width,s.height,0,c,u,null));else if(t.isDataTexture){if(g.length>0){_&&v&&d.texStorage2D(l.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let e=0,t=g.length;e<t;e++)h=g[e],_?y&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,h.width,h.height,c,u,h.data):d.texImage2D(l.TEXTURE_2D,e,f,h.width,h.height,0,c,u,h.data);t.generateMipmaps=!1}else _?(v&&d.texStorage2D(l.TEXTURE_2D,x,f,s.width,s.height),y&&fe(t,s,c,u)):d.texImage2D(l.TEXTURE_2D,0,f,s.width,s.height,0,c,u,s.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){_&&v&&d.texStorage3D(l.TEXTURE_2D_ARRAY,x,f,g[0].width,g[0].height,s.depth);for(let e=0,n=g.length;e<n;e++)if(h=g[e],t.format!==1023){if(c!==null){if(_){if(y){if(t.layerUpdates.size>0){let n=sm(h.width,h.height,t.format,t.type);for(let r of t.layerUpdates){let t=h.data.subarray(r*n/h.data.BYTES_PER_ELEMENT,(r+1)*n/h.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,e,0,0,r,h.width,h.height,1,c,t)}}else d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,e,0,0,0,h.width,h.height,s.depth,c,h.data)}}else d.compressedTexImage3D(l.TEXTURE_2D_ARRAY,e,f,h.width,h.height,s.depth,0,h.data,0,0)}else W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&d.texSubImage3D(l.TEXTURE_2D_ARRAY,e,0,0,0,h.width,h.height,s.depth,c,u,h.data):d.texImage3D(l.TEXTURE_2D_ARRAY,e,f,h.width,h.height,s.depth,0,c,u,h.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{_&&v&&d.texStorage2D(l.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let e=0,n=g.length;e<n;e++)h=g[e],t.format===1023?_?y&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,h.width,h.height,c,u,h.data):d.texImage2D(l.TEXTURE_2D,e,f,h.width,h.height,0,c,u,h.data):c===null?W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&d.compressedTexSubImage2D(l.TEXTURE_2D,e,0,0,h.width,h.height,c,h.data):d.compressedTexImage2D(l.TEXTURE_2D,e,f,h.width,h.height,0,h.data)}}else if(t.isDataArrayTexture){if(_){if(v&&d.texStorage3D(l.TEXTURE_2D_ARRAY,x,f,s.width,s.height,s.depth),y){if(t.layerUpdates.size>0){let e=sm(s.width,s.height,t.format,t.type);for(let n of t.layerUpdates){let t=s.data.subarray(n*e/s.data.BYTES_PER_ELEMENT,(n+1)*e/s.data.BYTES_PER_ELEMENT);d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,n,s.width,s.height,1,c,u,t)}t.clearLayerUpdates()}else d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,s.width,s.height,s.depth,c,u,s.data)}}else d.texImage3D(l.TEXTURE_2D_ARRAY,0,f,s.width,s.height,s.depth,0,c,u,s.data)}else if(t.isData3DTexture)_?(v&&d.texStorage3D(l.TEXTURE_3D,x,f,s.width,s.height,s.depth),y&&d.texSubImage3D(l.TEXTURE_3D,0,0,0,0,s.width,s.height,s.depth,c,u,s.data)):d.texImage3D(l.TEXTURE_3D,0,f,s.width,s.height,s.depth,0,c,u,s.data);else if(t.isFramebufferTexture){if(v){if(_)d.texStorage2D(l.TEXTURE_2D,x,f,s.width,s.height);else{let e=s.width,t=s.height;for(let n=0;n<x;n++)d.texImage2D(l.TEXTURE_2D,n,f,e,t,0,c,u,null),e>>=1,t>>=1}}}else if(t.isHTMLTexture){if(typeof l.texElementSubImage2D==`function`){let n=l.canvas,r;if(n.getAttribute(`content`)!==`drawable`&&n.setAttribute(`content`,`drawable`),s.hasAttribute(`drawable`)||s.setAttribute(`drawable`,``),s.parentNode!==n){n.appendChild(s),b.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}try{r=n.getElementImageDefaultSize(s)}catch(e){if(e.name!==`InvalidStateError`)throw e;n.requestPaint();return}let i=Math.ceil(r.width),a=Math.ceil(r.height);if(i===0||a===0)return;(v||e.__width!==i||e.__height!==a)&&(d.texImage2D(l.TEXTURE_2D,0,l.RGBA8,i,a,0,l.RGBA,l.UNSIGNED_BYTE,null),e.__width=i,e.__height=a),l.texElementSubImage2D(l.TEXTURE_2D,0,0,0,s,{width:i,height:a}),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let e=Ce(g[0]);d.texStorage2D(l.TEXTURE_2D,x,f,e.width,e.height)}for(let e=0,t=g.length;e<t;e++)h=g[e],_?y&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,c,u,h):d.texImage2D(l.TEXTURE_2D,e,f,c,u,h);t.generateMipmaps=!1}else if(_){if(v){let e=Ce(s);d.texStorage2D(l.TEXTURE_2D,x,f,e.width,e.height)}y&&d.texSubImage2D(l.TEXTURE_2D,0,0,0,c,u,s)}else d.texImage2D(l.TEXTURE_2D,0,f,c,u,s);k(t)&&t.mipmapsAutoUpdate===!0&&A(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function me(e,t,n){if(t.image.length!==6)return;let r=ue(e,t),i=t.source;d.bindTexture(l.TEXTURE_CUBE_MAP,e.__webglTexture,l.TEXTURE0+n);let a=f.get(i);if(i.version!==a.__version||r===!0){d.activeTexture(l.TEXTURE0+n);let e=vn.getPrimaries(vn.workingColorSpace),o=t.colorSpace===``?null:vn.getPrimaries(t.colorSpace),s=t.colorSpace===``||e===o?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let c=t.isCompressedTexture||t.image[0].isCompressedTexture,u=t.image[0]&&t.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!c&&!u?f[e]=O(t.image[e],!0,p.maxCubemapSize):f[e]=u?t.image[e].image:t.image[e],f[e]=Se(t,f[e]);let h=f[0],g=m.convert(t.format,t.colorSpace),_=m.convert(t.type),v=M(t.internalFormat,g,_,t.normalized,t.colorSpace),y=t.isVideoTexture!==!0,b=a.__version===void 0||r===!0,x=i.dataReady,S=P(t,h),C;if(le(l.TEXTURE_CUBE_MAP,t),t.isDepthTexture){if(v=N(t.format===E,t.type),b){if(y)d.texStorage2D(l.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let e=0;e<6;e++)d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,h.width,h.height,0,g,_,null)}}else if(c){y&&b&&d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let e=0;e<6;e++){C=f[e].mipmaps;for(let n=0;n<C.length;n++){let r=C[n];t.format===1023?y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,_,r.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,g,_,r.data):g===null?W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):d.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,r.data)}}}else{if(C=t.mipmaps,y&&b){C.length>0&&S++;let e=Ce(f[0]);d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,e.width,e.height)}for(let e=0;e<6;e++)if(u){y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,f[e].width,f[e].height,g,_,f[e].data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,f[e].width,f[e].height,0,g,_,f[e].data);for(let t=0;t<C.length;t++){let n=C[t].image[e].image;y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,_,n.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,n.width,n.height,0,g,_,n.data)}}else{y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,f[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,f[e]);for(let t=0;t<C.length;t++){let n=C[t];y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,n.image[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,n.image[e])}}}k(t)&&t.mipmapsAutoUpdate===!0&&A(l.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function he(e,t,n,r,i,a){let o=m.convert(n.format,n.colorSpace),s=m.convert(n.type),c=M(n.internalFormat,o,s,n.normalized,n.colorSpace),u=f.get(t),p=f.get(n);if(p.__renderTarget=t,!u.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===l.TEXTURE_3D||i===l.TEXTURE_2D_ARRAY?d.texImage3D(i,a,c,e,n,t.depth,0,o,s,null):d.texImage2D(i,a,c,e,n,0,o,s,null)}d.bindFramebuffer(l.FRAMEBUFFER,e),xe(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,r,i,p.__webglTexture,0,be(t)):(i===l.TEXTURE_2D||i>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,r,i,p.__webglTexture,a),d.bindFramebuffer(l.FRAMEBUFFER,null)}function ge(e,t,n){if(l.bindRenderbuffer(l.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=N(t.stencilBuffer,i),o=t.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;xe(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,be(t),a,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,be(t),a,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,a,t.width,t.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,o,l.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=m.convert(i.format,i.colorSpace),o=m.convert(i.type),s=M(i.internalFormat,a,o,i.normalized,i.colorSpace);xe(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,be(t),s,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,be(t),s,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,s,t.width,t.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function _e(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(l.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=f.get(t.depthTexture);i.__renderTarget=t;let a=r?t.depthTexture.image[0]:t.depthTexture.image;i.__webglTexture&&a.width===t.width&&a.height===t.height||(a.width=t.width,a.height=t.height,t.depthTexture.needsUpdate=!0),r?ae(t.depthTexture,0):ie(t.depthTexture,0);let o=i.__webglTexture,s=be(t),c=r?l.TEXTURE_CUBE_MAP_POSITIVE_X+n:l.TEXTURE_2D,u=t.depthTexture.format===1027?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)xe(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else if(t.depthTexture.format===1027)xe(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ve(e){let t=f.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)_e(t.__webglFramebuffer[n],e,n);else e.texture.mipmaps.length>0?_e(t.__webglFramebuffer[0],e,0):_e(t.__webglFramebuffer,e,0)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=l.createRenderbuffer(),ge(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];l.bindRenderbuffer(l.RENDERBUFFER,i),l.framebufferRenderbuffer(l.FRAMEBUFFER,r,l.RENDERBUFFER,i)}}else if(e.texture.mipmaps.length>0?d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[0]):d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=l.createRenderbuffer(),ge(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,r),l.framebufferRenderbuffer(l.FRAMEBUFFER,n,l.RENDERBUFFER,r)}d.bindFramebuffer(l.FRAMEBUFFER,null)}let ye=[];function be(e){return Math.min(p.maxSamples,e.samples)}function xe(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function Se(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(vn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&W(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):xt(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ce(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=V;return e>=p.maxTextures&&W(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),V+=1,e},this.resetTextureUnits=function(){V=0},this.getTextureUnits=function(){return V},this.setTextureUnits=function(e){V=e},this.setTexture2D=ie,this.setTexture2DArray=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?pe(n,e,t):(e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),d.bindTexture(l.TEXTURE_2D_ARRAY,n.__webglTexture,l.TEXTURE0+t))},this.setTexture3D=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?pe(n,e,t):d.bindTexture(l.TEXTURE_3D,n.__webglTexture,l.TEXTURE0+t)},this.setTextureCube=ae,this.rebindTextures=function(e,t,n){let r=f.get(e);t!==void 0&&he(r.__webglFramebuffer,e,e.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),n!==void 0&&ve(e)},this.setupRenderTarget=function(e){let t=e.texture,n=f.get(e),r=f.get(t);e.addEventListener(`dispose`,R),F(e);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=l.createTexture()),r.__version=t.version,h.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=l.createFramebuffer()}else n.__webglFramebuffer[e]=l.createFramebuffer()}else{if(t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=l.createFramebuffer()}else n.__webglFramebuffer=l.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=f.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=l.createTexture(),h.memory.textures++)}if(e.samples>0&&xe(e)===!1){n.__webglMultisampledFramebuffer=l.createFramebuffer(),n.__webglColorRenderbuffer=[],d.bindFramebuffer(l.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=m.convert(r.format,r.colorSpace),o=m.convert(r.type),s=M(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),c=be(e);l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,e.width,e.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+t,l.RENDERBUFFER,n.__webglColorRenderbuffer[t])}l.bindRenderbuffer(l.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=l.createRenderbuffer(),ge(n.__webglDepthRenderbuffer,e,!0)),d.bindFramebuffer(l.FRAMEBUFFER,null)}}if(a){d.bindTexture(l.TEXTURE_CUBE_MAP,r.__webglTexture),le(l.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)he(n.__webglFramebuffer[r][i],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else he(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);k(t)?A(l.TEXTURE_CUBE_MAP):t.mipmaps.length>0&&l.texParameteri(l.TEXTURE_CUBE_MAP,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=f.get(r),o=l.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(o,a.__webglTexture),le(o,r),he(n.__webglFramebuffer,e,r,l.COLOR_ATTACHMENT0+t,o,0),k(r)&&A(o)}d.unbindTexture()}else{let i=l.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(i,r.__webglTexture),le(i,t),t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)he(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,i,r);else he(n.__webglFramebuffer,e,t,l.COLOR_ATTACHMENT0,i,0);k(t)?A(i):t.mipmaps.length>0&&l.texParameteri(i,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}e.depthBuffer&&ve(e)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=j(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(e){if(e.samples>0){if(xe(e)===!1){let t=e.textures,n=e.width,r=e.height,i=l.COLOR_BUFFER_BIT,a=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,o=f.get(e),s=t.length>1;if(s)for(let e=0;e<t.length;e++)d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,null),d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,null,0);d.bindFramebuffer(l.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer),e.texture.mipmaps.length>0?d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=l.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=l.STENCIL_BUFFER_BIT)),s){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,o.__webglColorRenderbuffer[c]);let e=f.get(t[c]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0)}l.blitFramebuffer(0,0,n,r,0,0,n,r,i,l.NEAREST),_===!0&&(ye.length=0,ye.push(l.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&ye.push(a),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,ye))}if(d.bindFramebuffer(l.READ_FRAMEBUFFER,null),d.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),s)for(let e=0;e<t.length;e++){d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=f.get(t[e]).__webglTexture;d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,n,0)}d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&_){let t=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[t])}}},this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=he,this.useMultisampledRTT=xe,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?te(t):ee(t))}C.clear(),b.clear()}}function av(e,t){return{convert:function(n,r=``){let i,a=vn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var ov=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sv=`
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

}`,cv=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new hc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new yd({vertexShader:ov,fragmentShader:sv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ys(new sd(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lv=class extends Tt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new cv,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new G,k=null,A=null,j=new dp;j.viewport=new nr;let M=new dp;M.viewport=new nr;let N=[j,M],P=new yp,F=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new fi,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new fi,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new fi,C[e]=t),t.getHandSpace()};function L(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function R(){r.removeEventListener(`select`,L),r.removeEventListener(`selectstart`,L),r.removeEventListener(`selectend`,L),r.removeEventListener(`squeeze`,L),r.removeEventListener(`squeezestart`,L),r.removeEventListener(`squeezeend`,L),r.removeEventListener(`end`,R),r.removeEventListener(`inputsourceschange`,ee);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}F=null,I=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,B.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&W(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&W(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if((r=u)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,L),r.addEventListener(`selectstart`,L),r.addEventListener(`selectend`,L),r.addEventListener(`squeeze`,L),r.addEventListener(`squeezestart`,L),r.addEventListener(`squeezeend`,L),r.addEventListener(`end`,R),r.addEventListener(`inputsourceschange`,ee),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new ir(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new pc(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new ir(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),B.setContext(r),B.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ee(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),P.near=M.near=j.near=t,P.far=M.far=j.far=n,(F!==P.near||I!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),F=P.near,I=P.far),P.layers.mask=e.layers.mask|6,j.layers.mask=P.layers.mask&-5,M.layers.mask=P.layers.mask&-3;let i=e.parent,a=P.cameras;te(P,i);for(let e=0;e<a.length;e++)te(a[e],i);P.projectionMatrix.copy(j.projectionMatrix),P.projectionMatrixInverse.copy(j.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),ne(e,P,i)};function ne(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=tn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(P)},this.getCameraTexture=function(e){return v[e]};let z=null,B=new lm;B.setAnimationLoop(function(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==P.cameras.length&&(P.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=N[n];o===void 0&&(o=new dp,o.layers.enable(n),o.viewport=new nr,N[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(P.matrix.copy(o.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),i===!0&&P.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new hc,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}z&&z(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}),this.setAnimationLoop=function(e){z=e},this.dispose=function(){}}},uv=new sr,dv=new mn;dv.set(-1,0,0,0,1,0,0,0,1);function fv(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(uv.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(dv),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,hd(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function pv(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?W(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):W(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var mv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hv=null;function gv(){return hv===null&&(hv=new Ss(mv,16,16,k,g),hv.name=`DFG_LUT`,hv.minFilter=o,hv.magFilter=o,hv.wrapS=t,hv.wrapT=t,hv.generateMipmaps=!1,hv.needsUpdate=!0),hv}var _v=class{constructor(e={}){let{canvas:t=_t(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:b=l}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=b,C=new Set([j,A,O]),w=new Set([l,m,f,y,_,v]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[],intensity:[]},k=null,M=null,N=[],P=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,L=!1,R=null,ee=null,te=null,ne=null;this._outputColorSpace=ot;let z=0,B=0,V=null,re=-1,ie=null,ae=new nr,oe=new nr,se=null,ce=new q(0),le=0,ue=t.width,de=t.height,fe=1,pe=null,me=null,he=new nr(0,0,ue,de),ge=new nr(0,0,ue,de),_e=!1,ve=new cc,ye=new uc,be=!1,xe=!1,Se=new sr,Ce=new K,we=new nr,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ee=!1;function et(){return V===null?fe:1}let H=n;function tt(e,n){return t.getContext(e,n)}let nt,rt,U,it,at,st,ct,lt,ut,dt,ft,mt,ht,gt,vt,bt,St,wt,Tt,Et,en,tn,nn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,on,!1),t.addEventListener(`webglcontextrestored`,sn,!1),t.addEventListener(`webglcontextcreationerror`,cn,!1),H===null){let t=`webgl2`;if((H=tt(t,e))===null)throw tt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}rn()}catch(e){throw t.removeEventListener(`webglcontextlost`,on,!1),t.removeEventListener(`webglcontextrestored`,sn,!1),t.removeEventListener(`webglcontextcreationerror`,cn,!1),xt(`WebGLRenderer: `+e.message),e}function rn(){nt=new vh(H),nt.init(),en=new av(H,nt),rt=new rh(H,nt,e,en),U=new rv(H,nt),rt.reversedDepthBuffer&&h&&U.buffers.depth.setReversed(!0),ee=H.createFramebuffer(),te=H.createFramebuffer(),ne=H.createFramebuffer(),it=new xh(H),at=new u0,st=new iv(H,nt,U,at,rt,en,it),ct=new _h(I),lt=new um(H),tn=new th(H,lt),ut=new yh(H,lt,it,tn),dt=new Ch(H,ut,lt,tn,it),wt=new Sh(H,rt,st),vt=new ih(at),ft=new l0(I,ct,nt,rt,tn,vt),mt=new fv(I,at),ht=new m0,gt=new x0(nt),St=new eh(I,ct,U,dt,x,s),bt=new nv(I,dt,rt),nn=new pv(H,it,rt,U),Tt=new nh(H,nt,it),Et=new bh(H,nt,it),it.programs=ft.programs,I.capabilities=rt,I.extensions=nt,I.properties=at,I.renderLists=ht,I.shadowMap=bt,I.state=U,I.info=it}S!==1009&&(F=new Th(S,t.width,t.height,o,r,i));let an=new lv(I,H);this.xr=an,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let e=nt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=nt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(e){e!==void 0&&e!==fe&&(fe=e,this.setSize(ue,de,!1))},this.getSize=function(e){return e.set(ue,de)},this.setSize=function(e,n,r=!0){an.isPresenting?W(`WebGLRenderer: Can't change size while VR device is presenting.`):(ue=e,de=n,t.width=Math.floor(e*fe),t.height=Math.floor(n*fe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ue*fe,de*fe).floor()},this.setDrawingBufferSize=function(e,n,r){ue=e,de=n,fe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)xt(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){W(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}F.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ae)},this.getViewport=function(e){return e.copy(he)},this.setViewport=function(e,t,n,r){e.isVector4?he.set(e.x,e.y,e.z,e.w):he.set(e,t,n,r),U.viewport(ae.copy(he).multiplyScalar(et()).round())},this.getScissor=function(e){return e.copy(ge)},this.setScissor=function(e,t,n,r){e.isVector4?ge.set(e.x,e.y,e.z,e.w):ge.set(e,t,n,r),U.scissor(oe.copy(ge).multiplyScalar(et()).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(e){U.setScissorTest(_e=e)},this.setOpaqueSort=function(e){pe=e},this.setTransparentSort=function(e){me=e},this.getClearColor=function(e){return e.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor(...arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(V!==null){let t=V.texture.format;e=C.has(t)}if(e){let e=V.texture.type,t=w.has(e),n=St.getClearColor(),r=St.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,H.clearBufferuiv(H.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,H.clearBufferiv(H.COLOR,0,E))}else r|=H.COLOR_BUFFER_BIT}t&&(r|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&H.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),R=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,on,!1),t.removeEventListener(`webglcontextrestored`,sn,!1),t.removeEventListener(`webglcontextcreationerror`,cn,!1),F!==null&&F.dispose(),St.dispose(),ht.dispose(),gt.dispose(),st.dispose(),at.dispose(),ct.dispose(),dt.dispose(),ut.dispose(),tn.dispose(),nn.dispose(),ft.dispose(),an.dispose(),an.removeEventListener(`sessionstart`,dn),an.removeEventListener(`sessionend`,fn),pn.stop()};function on(e){e.preventDefault(),yt(`WebGLRenderer: Context Lost.`),L=!0}function sn(){yt(`WebGLRenderer: Context Restored.`),L=!1;let e=it.autoReset,t=bt.enabled,n=bt.autoUpdate,r=bt.needsUpdate,i=bt.type;rn(),it.autoReset=e,bt.enabled=t,bt.autoUpdate=n,bt.needsUpdate=r,bt.type=i}function cn(e){xt(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ln(e){let t=e.target;t.removeEventListener(`dispose`,ln),function(e){(function(e){let t=at.get(e).programs;t!==void 0&&(t.forEach(function(e){ft.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&ft.releaseShaderCache(e)})(e),at.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Te);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Tn(e,t,n,r,i);U.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=ut.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;tn.setup(i,r,s,n,c);let h,g=Tt;if(c!==null&&(h=lt.get(c),(g=Et).setIndex(h)),i.isMesh)r.wireframe===!0?(U.setLineWidth(r.wireframeLinewidth*et()),g.setMode(H.LINES)):g.setMode(H.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),U.setLineWidth(e*et()),i.isLineSegments?g.setMode(H.LINES):i.isLineLoop?g.setMode(H.LINE_LOOP):g.setMode(H.LINE_STRIP)}else i.isPoints?g.setMode(H.POINTS):i.isSprite&&g.setMode(H.TRIANGLES);if(i.isBatchedMesh){if(nt.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?lt.get(c).bytesPerElement:1,o=at.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(H,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function un(e,t,n,r){R!==null&&e.isNodeMaterial&&R.setObject(r,e),be===!0&&vt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,xn(e,t,r),e.side=0,e.needsUpdate=!0,xn(e,t,r),e.side=2):xn(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),R!==null&&R.renderStart(e,t,n),M=gt.get(n),M.init(t),P.push(M),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),M.setupLights(),R!==null&&R.updateLights(M.state.lightsArray),xe=this.localClippingEnabled,(be=vt.init(this.clippingPlanes,xe))===!0&&vt.setGlobalState(this.clippingPlanes,t),R!==null&&bt.render(M.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];un(o,n,t,e),r.add(o)}else un(i,n,t,e),r.add(i)}}),M=P.pop(),R!==null&&R.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=at.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}nt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let G=null;function dn(){pn.stop()}function fn(){pn.start()}let pn=new lm;pn.setAnimationLoop(function(e){G&&G(e)}),typeof self<`u`&&pn.setContext(self),this.setAnimationLoop=function(e){G=e,an.setAnimationLoop(e),e===null?pn.stop():pn.start()},an.addEventListener(`sessionstart`,dn),an.addEventListener(`sessionend`,fn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){xt(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(L===!0)return;R!==null&&R.renderStart(e,t);let n=an.enabled===!0&&an.isPresenting===!0,r=F!==null&&(V===null||n)&&F.begin(I,V);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),an.enabled===!0&&an.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(an.cameraAutoUpdate===!0&&an.updateCamera(t),t=an.getCamera()),e.isScene===!0&&e.onBeforeRender(I,e,t,V),M=gt.get(e,P.length),M.init(t),M.state.textureUnits=st.getTextureUnits(),P.push(M),Se.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ye.setFromArrayCamera(t):ve.setFromProjectionMatrix(Se,pt,t.reversedDepth),xe=this.localClippingEnabled,be=vt.init(this.clippingPlanes,xe),k=ht.get(e,N.length),k.init(),N.push(k),this.info.render.frame++,an.enabled===!0&&an.isPresenting===!0){let e=I.xr.getDepthSensingMesh();e!==null&&mn(e,t,-1/0,I.sortObjects)}mn(e,t,0,I.sortObjects),k.finish(),R!==null&&R.updateLights(M.state.lightsArray),I.sortObjects===!0&&k.sort(pe,me),(Ee=an.enabled===!1||an.isPresenting===!1||an.hasDepthSensing()===!1)&&St.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),be===!0&&vt.beginShadows();let i=M.state.shadowsArray;if(bt.render(i,e,t),be===!0&&vt.endShadows(),(r&&F.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(M.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)gn(n,r,e,i[t]);Ee&&St.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];hn(k,e,n,n.viewport)}}else r.length>0&&gn(n,r,e,t),Ee&&St.render(e),hn(k,e,t)}V!==null&&B===0&&(st.updateMultisampleRenderTarget(V),st.updateRenderTargetMipmap(V)),r&&F.end(I),e.isScene===!0&&e.onAfterRender(I,e,t),tn.resetDefaultState(),re=-1,ie=null,P.pop(),P.length>0?(M=P[P.length-1],st.setTextureUnits(M.state.textureUnits),be===!0&&vt.setGlobalState(I.clippingPlanes,M.state.camera)):M=null,N.pop(),k=N.length>0?N[N.length-1]:null,R!==null&&R.renderEnd()};function mn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)M.pushLight(e),e.castShadow&&M.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ye:ve;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&we.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Se);let i=dt.update(e),a=e.material;a.visible&&k.push(e,i,a,n,we.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ye:ve;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=dt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),we.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),we.copy(e.boundingSphere.center)),we.applyMatrix4(e.matrixWorld).applyMatrix4(Se)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,we.z,s,t)}}else a.visible&&k.push(e,i,a,n,we.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)mn(i[e],t,n,r)}function hn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;M.setupLightsView(n),be===!0&&vt.setGlobalState(I.clippingPlanes,n),r&&U.viewport(ae.copy(r)),i.length>0&&_n(i,t,n),a.length>0&&_n(a,t,n),o.length>0&&_n(o,t,n),U.buffers.depth.setTest(!0),U.buffers.depth.setMask(!0),U.buffers.color.setMask(!0),U.setPolygonOffset(!1)}function gn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[r.id]===void 0){let e=nt.has(`EXT_color_buffer_half_float`)||nt.has(`EXT_color_buffer_float`);M.state.transmissionRenderTarget[r.id]=new ir(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,rt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:vn.workingColorSpace})}let a=M.state.transmissionRenderTarget[r.id],o=r.viewport||ae;a.setSize(o.z*I.transmissionResolutionScale,o.w*I.transmissionResolutionScale);let s=I.getRenderTarget(),u=I.getActiveCubeFace(),d=I.getActiveMipmapLevel();I.setRenderTarget(a),I.getClearColor(ce),(le=I.getClearAlpha())<1&&I.setClearColor(0xffffff,.5),I.clear(),Ee&&St.render(n);let f=I.toneMapping;I.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),M.setupLightsView(r),be===!0&&vt.setGlobalState(I.clippingPlanes,r),_n(e,n,r),st.updateMultisampleRenderTarget(a),st.updateRenderTargetMipmap(a),nt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,yn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(st.updateMultisampleRenderTarget(a),st.updateRenderTargetMipmap(a))}I.setRenderTarget(s,u,d),I.setClearColor(ce,le),p!==void 0&&(r.viewport=p),I.toneMapping=f}function _n(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&yn(o,t,n,s,l,c)}}function yn(e,t,n,r,i,a){R!==null&&i.isNodeMaterial&&R.setObject(e,i),e.onBeforeRender(I,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(I,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,I.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,I.renderBufferDirect(n,t,r,i,e,a),i.side=2):I.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(I,t,n,r,i,a)}function bn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function xn(e,t,n){t.isScene!==!0&&(t=Te);let r=at.get(e),i=M.state.lights,a=M.state.shadowsArray,o=i.state.version,s=ft.getParameters(e,i.state,a,t,n,M.state.lightProbeGridArray),c=ft.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ct.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ln),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return wn(e,s),d}else s.uniforms=ft.getUniforms(e),R!==null&&e.isNodeMaterial&&R.build(e,n,s),e.onBeforeCompile(s,I),d=ft.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=vt.uniform),wn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=bn(M.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Sn(e,t,n,r,i){let a=at.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=xn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Cn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=s1.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function wn(e,t){let n=at.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Tn(e,t,n,r,i){t.isScene!==!0&&(t=Te),st.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=V===null?I.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:vn.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ct.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(h=I.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=at.get(r),y=M.state.lights;if(be===!0&&(xe===!0||e!==ie)){let t=e===ie&&r.id===re;vt.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==vt.numPlanes||v.numIntersection!==vt.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===bn(M.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?Sn(r,t,i,s,h):xn(r,t,i),R&&r.isNodeMaterial&&R.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(U.useProgram(S.program)&&(T=w=C=!0),r.id!==re&&(re=r.id,w=!0),C||ie!==e){U.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(H,`projectionMatrix`,e.projectionMatrix),E.setValue(H,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(H,Ce.setFromMatrixPosition(e.matrixWorld)),rt.logarithmicDepthBuffer&&E.setValue(H,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(H,`isOrthographic`,e.isOrthographicCamera===!0),ie!==e&&(ie=e,T=w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(H,`sunShadowMap`,y.state.sunShadowMap,st),y.state.directionalShadowMap.length>0&&E.setValue(H,`directionalShadowMap`,y.state.directionalShadowMap,st),y.state.spotShadowMap.length>0&&E.setValue(H,`spotShadowMap`,y.state.spotShadowMap,st),y.state.pointShadowMap.length>0&&E.setValue(H,`pointShadowMap`,y.state.pointShadowMap,st)),i.isSkinnedMesh){E.setOptional(H,i,`bindMatrix`),E.setOptional(H,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(H,`boneTexture`,e.boneTexture,st))}i.isBatchedMesh&&(E.setOptional(H,i,`batchingTexture`),E.setValue(H,`batchingTexture`,i._matricesTexture,st),E.setOptional(H,i,`batchingIdTexture`),E.setValue(H,`batchingIdTexture`,i._indirectTexture,st),E.setOptional(H,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(H,`batchingColorTexture`,i._colorsTexture,st));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&wt.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(H,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=gv()),w){if(E.setValue(H,`toneMappingExposure`,I.toneMappingExposure),v.needsLights&&En(O,T),a&&r.fog===!0&&mt.refreshFogUniforms(O,a),mt.refreshMaterialUniforms(O,r,fe,de,M.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of M.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution,O.probesIntensity.value=e.intensity}s1.upload(H,Cn(v),O,st)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(s1.upload(H,Cn(v),O,st),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(H,`center`,i.center),E.setValue(H,`modelViewMatrix`,i.modelViewMatrix),E.setValue(H,`normalMatrix`,i.normalMatrix),E.setValue(H,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];nn.update(n,S),nn.bind(n,S)}}return S}function En(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(e,t,n){let r=at.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),at.get(e.texture).__webglTexture=t,at.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=at.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){V=e,z=t,B=n;let r=null,i=!1,a=!1;if(e){let o=at.get(e);if(o.__useDefaultFramebuffer!==void 0){U.bindFramebuffer(H.FRAMEBUFFER,o.__webglFramebuffer),ae.copy(e.viewport),oe.copy(e.scissor),se=e.scissorTest,U.viewport(ae),U.scissor(oe),U.setScissorTest(se),re=-1;return}if(o.__webglFramebuffer===void 0)st.setupRenderTarget(e);else if(o.__hasExternalTextures)st.rebindTextures(e,at.get(e.texture).__webglTexture,at.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&at.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);st.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=at.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&st.useMultisampledRTT(e)===!1?at.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ae.copy(e.viewport),oe.copy(e.scissor),se=e.scissorTest}else ae.copy(he).multiplyScalar(fe).round(),oe.copy(ge).multiplyScalar(fe).round(),se=_e;if(n!==0&&(r=ee),U.bindFramebuffer(H.FRAMEBUFFER,r)&&U.drawBuffers(e,r),U.viewport(ae),U.scissor(oe),U.setScissorTest(se),i){let r=at.get(e.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=at.get(e.textures[t]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=at.get(e.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,t.__webglTexture,n)}re=-1};function er(e){let t=at.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=rt.textureFormatReadable(e.format),t.__typeReadable=rt.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){xt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=at.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=U.getBoundFramebuffer(H.READ_FRAMEBUFFER);U.bindFramebuffer(H.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+s);let u=er(o);if(u.__formatReadable===!1){xt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){xt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&H.readPixels(t,n,r,i,en.convert(c),en.convert(l),a)}finally{U.bindFramebuffer(H.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=at.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=U.getBoundFramebuffer(H.READ_FRAMEBUFFER);U.bindFramebuffer(H.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+s);let f=er(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,p),H.bufferData(H.PIXEL_PACK_BUFFER,a.byteLength,H.STREAM_READ),H.readPixels(t,n,r,i,en.convert(u),en.convert(d),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),U.bindFramebuffer(H.READ_FRAMEBUFFER,o);let m=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Ct(H,m,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,p),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,a),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(p),H.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;st.setTexture2D(e,0),U.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,n,0,0,o,s,i,a),U.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=en.convert(t.format),_=en.convert(t.type),v;t.isData3DTexture?(st.setTexture3D(t,0),v=H.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(st.setTexture2DArray(t,0),v=H.TEXTURE_2D_ARRAY):(st.setTexture2D(t,0),v=H.TEXTURE_2D),U.activeTexture(H.TEXTURE0),U.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,t.flipY),U.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),U.pixelStorei(H.UNPACK_ALIGNMENT,t.unpackAlignment);let y=U.getParameter(H.UNPACK_ROW_LENGTH),b=U.getParameter(H.UNPACK_IMAGE_HEIGHT),x=U.getParameter(H.UNPACK_SKIP_PIXELS),S=U.getParameter(H.UNPACK_SKIP_ROWS),C=U.getParameter(H.UNPACK_SKIP_IMAGES);U.pixelStorei(H.UNPACK_ROW_LENGTH,h.width),U.pixelStorei(H.UNPACK_IMAGE_HEIGHT,h.height),U.pixelStorei(H.UNPACK_SKIP_PIXELS,l),U.pixelStorei(H.UNPACK_SKIP_ROWS,u),U.pixelStorei(H.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=at.get(e),r=at.get(t),h=at.get(n.__renderTarget),g=at.get(r.__renderTarget);U.bindFramebuffer(H.READ_FRAMEBUFFER,h.__webglFramebuffer),U.bindFramebuffer(H.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,at.get(e).__webglTexture,i,d+n),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,at.get(t).__webglTexture,a,m+n)),H.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,H.DEPTH_BUFFER_BIT,H.NEAREST);U.bindFramebuffer(H.READ_FRAMEBUFFER,null),U.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||at.has(e)){let n=at.get(e),r=at.get(t);U.bindFramebuffer(H.READ_FRAMEBUFFER,te),U.bindFramebuffer(H.DRAW_FRAMEBUFFER,ne);for(let e=0;e<c;e++)w?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,n.__webglTexture,i),T?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,r.__webglTexture,a),i===0?T?H.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):H.copyTexSubImage2D(v,a,f,p,l,u,o,s):H.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,H.COLOR_BUFFER_BIT,H.NEAREST);U.bindFramebuffer(H.READ_FRAMEBUFFER,null),U.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?H.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?H.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):H.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):H.texSubImage2D(H.TEXTURE_2D,a,f,p,o,s,g,_,h);U.pixelStorei(H.UNPACK_ROW_LENGTH,y),U.pixelStorei(H.UNPACK_IMAGE_HEIGHT,b),U.pixelStorei(H.UNPACK_SKIP_PIXELS,x),U.pixelStorei(H.UNPACK_SKIP_ROWS,S),U.pixelStorei(H.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&H.generateMipmap(v),U.unbindTexture()},this.initRenderTarget=function(e){at.get(e).__webglFramebuffer===void 0&&st.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?st.setTextureCube(e,0):e.isData3DTexture?st.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?st.setTexture2DArray(e,0):st.setTexture2D(e,0),U.unbindTexture()},this.resetState=function(){z=0,B=0,V=null,U.reset(),tn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return pt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=vn._getDrawingBufferColorSpace(e),t.unpackColorSpace=vn._getUnpackColorSpace()}},vv=e=>e%10==1&&e%100!=11?`круг`:e%10>1&&e%10<5&&(e%100<10||e%100>20)?`круга`:`кругов`,X=(e,t,n)=>e<t?t:e>n?n:e,Z=(e,t,n)=>e+(t-e)*n,yv=(e,t,n)=>{let r=X((n-e)/(t-e),0,1);return r*r*(3-2*r)};function bv(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}var xv=new Float32Array(65536);{let e=bv(1337);for(let t=0;t<xv.length;t++)xv[t]=e()*2-1}var Sv=(e,t)=>xv[Math.imul(e,7919)+Math.imul(t,104729)&65535];function Cv(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r;i=i*i*(3-2*i),a=a*a*(3-2*a);let o=Sv(n,r),s=Sv(n+1,r),c=Sv(n,r+1),l=Sv(n+1,r+1);return o+(s-o)*i+(c-o)*a+(o-s-c+l)*i*a}function wv(e,t=!1){if(e==null||!isFinite(e))return`–:––.–––`;let n=e<0;e=Math.round(Math.abs(e)*1e3);let r=Math.floor(e/6e4),i=Math.floor(e%6e4/1e3),a=e%1e3,o=r||!t?`${r}:${String(i).padStart(2,`0`)}.${String(a).padStart(3,`0`)}`:`${i}.${String(a).padStart(3,`0`)}`;return(t?n?`−`:`+`:``)+o}var Tv=class{constructor(e,t){Object.assign(this,e);let n=new Uint16Array(t);this.h=new Float32Array(n.length);for(let e=0;e<n.length;e++)this.h[e]=this.min+n[e]*this.scale;this.x1=this.x0+(this.nx-1)*this.step,this.z1=this.z0+(this.nz-1)*this.step,this.g=new Float64Array(3)}contains(e,t,n=0){return e>this.x0+n&&e<this.x1-n&&t>this.z0+n&&t<this.z1-n}bilinear(e,t){let n=X((e-this.x0)/this.step,0,this.nx-1.001),r=X((t-this.z0)/this.step,0,this.nz-1.001),i=n|0,a=r|0,o=n-i,s=r-a,c=this.h,l=a*this.nx+i;return(c[l]*(1-o)+c[l+1]*o)*(1-s)+(c[l+this.nx]*(1-o)+c[l+this.nx+1]*o)*s}sample(e,t){let n=X((e-this.x0)/this.step,1,this.nx-2.001),r=X((t-this.z0)/this.step,1,this.nz-2.001),i=n|0,a=r|0,o=n-i,s=r-a,c=this.h,l=this.nx,u=o*o,d=u*o,f=s*s,p=f*s,m=1/6,h=(1-3*o+3*u-d)*m,g=(4-6*u+3*d)*m,_=(1+3*o+3*u-3*d)*m,v=d*m,y=(-1+2*o-u)*.5,b=(-4*o+3*u)*.5,x=(1+2*o-3*u)*.5,S=u*.5,C=(1-3*s+3*f-p)*m,w=(4-6*f+3*p)*m,T=(1+3*s+3*f-3*p)*m,E=p*m,D=(-1+2*s-f)*.5,O=(-4*s+3*f)*.5,k=(1+2*s-3*f)*.5,A=f*.5,j=(a-1)*l+i-1,M=h*c[j]+g*c[j+1]+_*c[j+2]+v*c[j+3],N=y*c[j]+b*c[j+1]+x*c[j+2]+S*c[j+3];j+=l;let P=h*c[j]+g*c[j+1]+_*c[j+2]+v*c[j+3],F=y*c[j]+b*c[j+1]+x*c[j+2]+S*c[j+3];j+=l;let I=h*c[j]+g*c[j+1]+_*c[j+2]+v*c[j+3],L=y*c[j]+b*c[j+1]+x*c[j+2]+S*c[j+3];j+=l;let R=h*c[j]+g*c[j+1]+_*c[j+2]+v*c[j+3],ee=y*c[j]+b*c[j+1]+x*c[j+2]+S*c[j+3],te=this.g;return te[0]=C*M+w*P+T*I+E*R,te[1]=(C*N+w*F+T*L+E*ee)/this.step,te[2]=(D*M+O*P+k*I+A*R)/this.step,te}},Ev=class{constructor(e,t){let n=e.near;this.x0=n.x0,this.z0=n.z0,this.nx=Math.round((n.nx-1)*n.step)+1,this.nz=Math.round((n.nz-1)*n.step)+1;let r=this.nx*this.nz;this.asphalt=new Float32Array(r).fill(60),this.gravel=new Float32Array(r).fill(60),this.road=new Float32Array(r).fill(60);let i=[...e.network,...e.layouts.map(t=>({closed:!e.open,pts:t.pts,hw:t.hw}))];for(let e of i)this.#e(this.asphalt,e.pts,e.hw,e.closed,45);for(let t of e.polys)t.kind===`tarmac`?this.#t(this.asphalt,t.pts,45):t.kind===`gravel`&&this.#t(this.gravel,t.pts,45);for(let t of e.roads)t.paved&&this.#e(this.road,t.pts,t.pts.map(()=>t.w/2),!1,14);this.#n(e),this.n=new Float64Array(3)}#e(e,t,n,r,i){let a=t.length,o=r?a:a-1,{nx:s,nz:c,x0:l,z0:u}=this;for(let r=0;r<o;r++){let o=t[r],d=t[(r+1)%a],f=n[r],p=n[(r+1)%a],m=o[0]-l,h=o[1]-u,g=d[0]-l,_=d[1]-u,v=g-m,y=_-h,b=v*v+y*y||1e-9,x=Math.max(0,Math.floor(Math.min(m,g)-i)),S=Math.min(s-1,Math.ceil(Math.max(m,g)+i)),C=Math.max(0,Math.floor(Math.min(h,_)-i)),w=Math.min(c-1,Math.ceil(Math.max(h,_)+i));for(let t=C;t<=w;t++)for(let n=x;n<=S;n++){let r=((n-m)*v+(t-h)*y)/b;r=r<0?0:r>1?1:r;let i=n-m-v*r,a=t-h-y*r,o=Math.sqrt(i*i+a*a)-(f+(p-f)*r),c=t*s+n;o<e[c]&&(e[c]=o)}}}#t(e,t,n){let{nx:r,nz:i,x0:a,z0:o}=this,s=t.map(e=>[e[0]-a,e[1]-o]),c=s.length,l=s.map(e=>e[0]),u=s.map(e=>e[1]),d=Math.max(0,Math.floor(Math.min(...l)-n)),f=Math.min(r-1,Math.ceil(Math.max(...l)+n)),p=Math.max(0,Math.floor(Math.min(...u)-n)),m=Math.min(i-1,Math.ceil(Math.max(...u)+n));for(let t=p;t<=m;t++)for(let n=d;n<=f;n++){let i=1e9,a=!1;for(let e=0,r=c-1;e<c;r=e++){let o=s[e],c=s[r],l=c[0]-o[0],u=c[1]-o[1],d=((n-o[0])*l+(t-o[1])*u)/(l*l+u*u||1e-9);d=d<0?0:d>1?1:d;let f=n-o[0]-l*d,p=t-o[1]-u*d,m=f*f+p*p;m<i&&(i=m),o[1]>t!=c[1]>t&&n<(c[0]-o[0])*(t-o[1])/(c[1]-o[1])+o[0]&&(a=!a)}i=Math.sqrt(i),a&&(i=-i);let o=t*r+n;i<e[o]&&(e[o]=i)}}#n(e){let{nx:t,nz:n}=this,r=t*n,i=e.margin??(e.id===`arad`?9:15),a=new Uint8Array(r),o=e=>Math.min(this.asphalt[e]-i,this.gravel[e]-3)>0,s=[],c=e=>{!a[e]&&o(e)&&(a[e]=1,s.push(e))};for(let e=0;e<t;e++)c(e),c((n-1)*t+e);for(let e=0;e<n;e++)c(e*t),c(e*t+t-1);for(;s.length;){let e=s.pop(),r=e%t,i=e/t|0;r>0&&c(e-1),r<t-1&&c(e+1),i>0&&c(e-t),i<n-1&&c(e+t)}let l=Math.min(5,i*.8),u=ny(a,t,n);for(let e=0;e<r;e++)a[e]=u[e]>l?0:1;u=ny(a,t,n);for(let e=0;e<r;e++)a[e]=+(u[e]<-l);u=ny(a,t,n),ry(u,t,n,i<5?1:2),this.barrier=u,this.trees=iy(this,e);let d=Float32Array.from(u),f=(e,r,i)=>{let a=e-this.x0,o=r-this.z0;for(let e=Math.max(0,o-14|0);e<=Math.min(n-1,o+14);e++)for(let n=Math.max(0,a-14|0);n<=Math.min(t-1,a+14);n++){let r=Math.hypot(n-a,e-o)-i,s=e*t+n;r<d[s]&&(d[s]=r)}};for(let e of this.trees)e.solid&&u[Math.round(e.z-this.z0)*t+Math.round(e.x-this.x0)]>-2&&f(e.x,e.z,.45);for(let r of e.boxes){let e=Math.cos(r.rot*Math.PI/180),i=Math.sin(r.rot*Math.PI/180);for(let a=-22;a<=22;a++)for(let o=-22;o<=22;o++){let s=Math.round(r.x-this.x0)+o,c=Math.round(r.z-this.z0)+a;if(s<0||c<0||s>=t||c>=n)continue;let l=s+this.x0-r.x,u=c+this.z0-r.z,f=Math.abs(l*e+u*i)-r.w/2,p=Math.abs(-l*i+u*e)-r.d/2,m=f>0&&p>0?Math.hypot(f,p):Math.max(f,p),h=c*t+s;m<d[h]&&(d[h]=m)}}this.wall=d}at(e,t,n){let r=X(t-this.x0,0,this.nx-1.001),i=X(n-this.z0,0,this.nz-1.001),a=r|0,o=i|0,s=r-a,c=i-o,l=o*this.nx+a;return(e[l]*(1-s)+e[l+1]*s)*(1-c)+(e[l+this.nx]*(1-s)+e[l+this.nx+1]*s)*c}wallAt(e,t){let n=this.wall,r=this.at(n,e,t),i=this.n;if(i[0]=r,r>6)return i;let a=this.at(n,e+1,t)-this.at(n,e-1,t),o=this.at(n,e,t+1)-this.at(n,e,t-1),s=Math.hypot(a,o)||1;return i[1]=a/s,i[2]=o/s,i}};function ey(e,t,n,r,i){let a=0;r[0]=0,i[0]=-1e20,i[1]=1e20;for(let n=1;n<t;n++){let t;do{let i=r[a];t=(e[n]+n*n-e[i]-i*i)/(2*n-2*i)}while(t<=i[a]&&--a>-1);a++,r[a]=n,i[a]=t,i[a+1]=1e20}a=0;for(let o=0;o<t;o++){for(;i[a+1]<o;)a++;let t=r[a];n[o]=(o-t)*(o-t)+e[t]}}function ty(e,t,n,r){let i=new Float64Array(n*r),a=Math.max(n,r),o=new Float64Array(a),s=new Float64Array(a),c=new Int32Array(a),l=new Float64Array(a+1);for(let n=0;n<i.length;n++)i[n]=+!!e[n]===t?0:1e12;for(let e=0;e<n;e++){for(let t=0;t<r;t++)o[t]=i[t*n+e];ey(o,r,s,c,l);for(let t=0;t<r;t++)i[t*n+e]=s[t]}for(let e=0;e<r;e++){for(let t=0;t<n;t++)o[t]=i[e*n+t];ey(o,n,s,c,l);for(let t=0;t<n;t++)i[e*n+t]=Math.sqrt(s[t])}return i}function ny(e,t,n){let r=ty(e,1,t,n),i=ty(e,0,t,n),a=new Float32Array(t*n);for(let e=0;e<a.length;e++)a[e]=r[e]>0?r[e]-.5:.5-i[e];return a}function ry(e,t,n,r){let i=new Float32Array(e.length);for(let a=0;a<r;a++){for(let r=0;r<n;r++)for(let n=0;n<t;n++){let a=r*t+n,o=n>1?a-2:a,s=n>0?a-1:a,c=n<t-1?a+1:a,l=n<t-2?a+2:a;i[a]=(e[o]+4*e[s]+6*e[a]+4*e[c]+e[l])/16}for(let r=0;r<n;r++)for(let a=0;a<t;a++){let o=r*t+a,s=r>1?o-2*t:o,c=r>0?o-t:o,l=r<n-1?o+t:o,u=r<n-2?o+2*t:o;e[o]=(i[s]+4*i[c]+6*i[o]+4*i[l]+i[u])/16}}}function iy(e,t){let n=bv(t.scatter.seed*7919),r=[],i={oak:1,pine:1,acacia:1,cypress:1,tamarisk:1,orchard:1,bush:0},a=(t,a,o,s)=>{if(t<e.x0+4||a<e.z0+4||t>e.x0+e.nx-5||a>e.z0+e.nz-5||e.at(e.asphalt,t,a)<s||e.at(e.gravel,t,a)<1.5||e.at(e.road,t,a)<2)return;let c=e.at(e.barrier,t,a);Math.abs(c)<2.2||r.push({x:t,z:a,kind:o,s:.75+n()*.5,rot:n()*6.283,tint:n(),solid:i[o]})};for(let[a,o,s,c]of t.trees||[])e.at(e.asphalt,a,o)>2.5&&e.at(e.gravel,a,o)>1.5&&r.push({x:a,z:o,kind:s,s:c,rot:n()*6.283,tint:n(),solid:i[s]});for(let e of t.groves)for(let t=0;t<e.n;t++){let t=n()*6.283,r=Math.sqrt(n())*e.r;a(e.c[0]+Math.cos(t)*r,e.c[1]+Math.sin(t)*r,e.kind,e.kind===`bush`?5:7)}for(let e of t.rows)for(let t=0;t<e.n;t++){let r=(t+.5)/e.n;a(e.a[0]+(e.b[0]-e.a[0])*r+(n()-.5)*1.5,e.a[1]+(e.b[1]-e.a[1])*r+(n()-.5)*1.5,e.kind,6)}let o=t.scatter,s=0,c=0;for(;c<o.n&&s++<o.n*30;){let t=e.x0+n()*e.nx,i=e.z0+n()*e.nz,s=(t-e.x0)/e.nx,l=(i-e.z0)/e.nz,u=Math.exp(-((s-o.bias[0])**2+(l-o.bias[1])**2)*5);if(n()>u||e.at(e.barrier,t,i)>-4)continue;let d=r.length;a(t,i,o.kind,10),r.length>d&&c++}for(let t=0;t<520;t++)a(e.x0+n()*e.nx,e.z0+n()*e.nz,`shrub`,2.5);return r}var ay=class{constructor(e){this.T=e.tiles,this.step=e.step,this.size=e.tiles*e.step,this.list=e.list,this.count=e.list.length,this.atlas=e.atlas;let t=1e9,n=-1e9,r=1e9,i=-1e9;for(let[a,o]of e.list)t=Math.min(t,a),n=Math.max(n,a),r=Math.min(r,o),i=Math.max(i,o);this.i0=t,this.j0=r,this.w=n-t+1,this.h=i-r+1,this.id=new Int16Array(this.w*this.h).fill(-1),e.list.forEach(([e,n],i)=>{this.id[(n-r)*this.w+e-t]=i})}find(e,t){return this.cell(Math.floor(e/this.size),Math.floor(t/this.size))}cell(e,t){return e-=this.i0,t-=this.j0,e<0||t<0||e>=this.w||t>=this.h?-1:this.id[t*this.w+e]}origin(e){return[this.list[e][0]*this.size,this.list[e][1]*this.size]}},oy=class{constructor(e,t){let n=this.map=new ay(e),r=n.count,i=this.S=n.T+3,a=new Float32Array(t,0,r*2),o=new Uint16Array(t,r*8),s=i*i;this.step=n.step,this.h=new Float32Array(r*s),this.g=new Float64Array(3),this.base=null;for(let e=0;e<r;e++)for(let t=0;t<s;t++)this.h[e*s+t]=a[e*2]+o[e*s+t]*a[e*2+1]}contains(e,t,n=0){return this.map.find(e,t)>=0&&(!n||this.map.find(e-n,t-n)>=0&&this.map.find(e+n,t+n)>=0&&this.map.find(e-n,t+n)>=0&&this.map.find(e+n,t-n)>=0)}bilinear(e,t){return this.sample(e,t)[0]}sample(e,t){let n=this.map,r=this.g,i=n.find(e,t);if(i<0)return this.base&&(r[0]=this.base.bilinear(e,t)),r[1]=r[2]=0,r;let a=this.step,o=n.list[i],s=(e-o[0]*n.size)/a,c=(t-o[1]*n.size)/a,l=Math.min(n.T-1,s|0),u=Math.min(n.T-1,c|0),d=s-l,f=c-u,p=this.h,m=this.S,h=d*d,g=h*d,_=f*f,v=_*f,y=1/6,b=(1-3*d+3*h-g)*y,x=(4-6*h+3*g)*y,S=(1+3*d+3*h-3*g)*y,C=g*y,w=(-1+2*d-h)*.5,T=(-4*d+3*h)*.5,E=(1+2*d-3*h)*.5,D=h*.5,O=(1-3*f+3*_-v)*y,k=(4-6*_+3*v)*y,A=(1+3*f+3*_-3*v)*y,j=v*y,M=(-1+2*f-_)*.5,N=(-4*f+3*_)*.5,P=(1+2*f-3*_)*.5,F=_*.5,I=i*m*m+u*m+l,L=b*p[I]+x*p[I+1]+S*p[I+2]+C*p[I+3],R=w*p[I]+T*p[I+1]+E*p[I+2]+D*p[I+3];I+=m;let ee=b*p[I]+x*p[I+1]+S*p[I+2]+C*p[I+3],te=w*p[I]+T*p[I+1]+E*p[I+2]+D*p[I+3];I+=m;let ne=b*p[I]+x*p[I+1]+S*p[I+2]+C*p[I+3],z=w*p[I]+T*p[I+1]+E*p[I+2]+D*p[I+3];I+=m;let B=b*p[I]+x*p[I+1]+S*p[I+2]+C*p[I+3],V=w*p[I]+T*p[I+1]+E*p[I+2]+D*p[I+3];return r[0]=O*L+k*ee+A*ne+j*B,r[1]=(O*R+k*te+A*z+j*V)/a,r[2]=(M*L+N*ee+P*ne+F*B)/a,r}},sy=class{constructor(e,t){let n=this.map=new ay(e.near),r=n.count,i=this.S=n.T+1,a=r*i*i,o=(e,t)=>{let n=new Float32Array(a).fill(e);return n.out=t,n};this.asphalt=o(60,60),this.gravel=o(60,60),this.road=o(60,60),this.barrier=o(-16,-16),this.wall=this.barrier,this.trees=[],this.n=new Float64Array(3);let s=new Int8Array(t.cover,0,a),c=this.C=n.T/2;for(let e=0;e<a;e++)this.barrier[e]=s[e]/8;this.canopy=new Uint8Array(t.cover,a,r*c*c);for(let t of[...e.layouts.map(e=>({closed:!0,pts:e.pts,hw:e.hw})),...e.network])this.#t(this.asphalt,t.pts,t.hw,t.closed,42);for(let t of e.polys)this.#n(t.kind===`tarmac`?this.asphalt:this.gravel,t.pts,t.kind===`tarmac`?20:12);for(let t of e.roads)t.paved&&this.#t(this.road,t.pts,t.pts.map(()=>t.w/2),!1,6)}#e(e,t,n,r,i){let a=this.map,o=a.step,s=this.S;for(let c=Math.floor(t/a.size);c<=Math.floor(r/a.size);c++)for(let l=Math.floor(e/a.size);l<=Math.floor(n/a.size);l++){let u=a.cell(l,c);if(u<0)continue;let d=l*a.size,f=c*a.size;i(d,f,Math.max(0,Math.ceil((e-d)/o)),Math.min(s-1,Math.floor((n-d)/o)),Math.max(0,Math.ceil((t-f)/o)),Math.min(s-1,Math.floor((r-f)/o)),u*s*s)}}#t(e,t,n,r,i){let a=t.length,o=r?a:a-1,s=this.S,c=this.map.step;for(let r=0;r<o;r++){let o=t[r],l=t[(r+1)%a],u=n[r],d=n[(r+1)%a]-u,f=l[0]-o[0],p=l[1]-o[1],m=f*f+p*p||1e-9,h=r%4?14:i;this.#e(Math.min(o[0],l[0])-h,Math.min(o[1],l[1])-h,Math.max(o[0],l[0])+h,Math.max(o[1],l[1])+h,(t,n,r,i,a,l,h)=>{for(let g=a;g<=l;g++){let a=n+g*c-o[1];for(let n=r;n<=i;n++){let r=t+n*c-o[0],i=(r*f+a*p)/m;i=i<0?0:i>1?1:i;let l=r-f*i,_=a-p*i,v=Math.sqrt(l*l+_*_)-u-d*i,y=h+g*s+n;v<e[y]&&(e[y]=v)}}})}}#n(e,t,n){let r=t.length,i=this.S,a=this.map.step,o=1e9,s=-1e9,c=1e9,l=-1e9;for(let e of t)o=Math.min(o,e[0]),s=Math.max(s,e[0]),c=Math.min(c,e[1]),l=Math.max(l,e[1]);this.#e(o-n,c-n,s+n,l+n,(n,o,s,c,l,u,d)=>{for(let f=l;f<=u;f++)for(let l=s;l<=c;l++){let s=n+l*a,c=o+f*a,u=1e9,p=!1;for(let e=0,n=r-1;e<r;n=e++){let r=t[e],i=t[n],a=i[0]-r[0],o=i[1]-r[1],l=((s-r[0])*a+(c-r[1])*o)/(a*a+o*o||1e-9);l=l<0?0:l>1?1:l;let d=s-r[0]-a*l,f=c-r[1]-o*l,m=d*d+f*f;m<u&&(u=m),r[1]>c!=i[1]>c&&s<a*(c-r[1])/o+r[0]&&(p=!p)}u=Math.sqrt(u),p&&(u=-u);let m=d+f*i+l;u<e[m]&&(e[m]=u)}})}at(e,t,n){let r=this.map,i=r.find(t,n);if(i<0)return e.out;let a=r.list[i],o=this.S,s=X((t-a[0]*r.size)/r.step,0,o-1.001),c=X((n-a[1]*r.size)/r.step,0,o-1.001),l=s|0,u=c|0,d=s-l,f=c-u,p=i*o*o+u*o+l;return(e[p]*(1-d)+e[p+1]*d)*(1-f)+(e[p+o]*(1-d)+e[p+o+1]*d)*f}wallAt(e,t){let n=this.wall,r=this.at(n,e,t),i=this.n;if(i[0]=r,r>6)return i;let a=this.at(n,e+1,t)-this.at(n,e-1,t),o=this.at(n,e,t+1)-this.at(n,e,t-1),s=Math.hypot(a,o)||1;return i[1]=a/s,i[2]=o/s,i}canopyAt(e,t){let n=this.map,r=n.find(e,t);if(r<0)return 0;let i=n.list[r],a=this.C,o=Math.min(a-1,(e-i[0]*n.size)/4|0),s=Math.min(a-1,(t-i[1]*n.size)/4|0);return(this.canopy[r*a*a+s*a+o]&127)/3}},cy={ASPHALT:0,KERB:1,GRAVEL:2,DIRT:3},ly=[{mu:1,rr:.012,dig:0},{mu:.94,rr:.014,dig:0},{mu:.62,rr:.075,dig:.9},{mu:.66,rr:.035,dig:.25}],uy=1.15,dy=(e,t,n=1,r=!1)=>{let i=e.length,a=r?e=>e<0?0:e>=i?i-1:e:e=>(e+i)%i,o=Float64Array.from(e);for(let e=0;e<n;e++){let e=new Float64Array(i);for(let n=0;n<i;n++){let r=0;for(let e=-t;e<=t;e++)r+=o[a(n+e)];e[n]=r/(2*t+1)}o=e}return o},fy=class{constructor(e,t,n,r=!1){this.data=e,this.id=e.id,this.reverse=r;let i=this.open=!!e.open;this.tiled=!!e.near.tiles,this.grid=this.tiled?t.gridCache||=new oy(e.near,t.near):new Tv(e.near,t.near),this.fields=t.fieldsCache||=this.tiled?new sy(e,t):new Ev(e);let a=e.layouts.find(e=>e.id===n)||e.layouts[0];this.layout=a,this.layoutId=a.id;let o=a.pts,s=a.hw;r&&(o=i?[...o].reverse():[o[0],...o.slice(1).reverse()],s=i?[...s].reverse():[s[0],...s.slice(1).reverse()]);let c=this.n=o.length,l=this.w=i?e=>e<0?0:e>=c?c-1:e:e=>(e%c+c)%c;this.x=Float64Array.from(o,e=>e[0]),this.z=Float64Array.from(o,e=>e[1]),this.hw=Float64Array.from(s),this.s=new Float64Array(c+1),this.tx=new Float64Array(c),this.tz=new Float64Array(c);for(let e=0;e<c;e++){let t=l(e+1);this.s[e+1]=this.s[e]+Math.hypot(this.x[t]-this.x[e],this.z[t]-this.z[e])}this.length=this.s[c],this.ds=this.length/(i?c-1:c),this.startS=i?r?this.length-a.finish:a.start:0,this.finishS=i?r?this.length-a.start:a.finish:this.length,this.timed=this.finishS-this.startS;for(let e=0;e<c;e++){let t=l(e-1),n=l(e+1),r=this.x[n]-this.x[t],i=this.z[n]-this.z[t],a=Math.hypot(r,i);this.tx[e]=r/a,this.tz[e]=i/a}let u=new Float64Array(c);for(let e=0;e<c;e++){let t=l(e-1),n=l(e+1);u[e]=(this.tx[t]*this.tz[n]-this.tz[t]*this.tx[n])/(2*this.ds)}this.k=dy(u,2,2,i),this.h=Float64Array.from(o,e=>this.grid.sample(e[0],e[1])[0]),this.minH=Math.min(...this.h),this.maxH=Math.max(...this.h),this.#e(),this.#t(),this.#n(),this.#r(),this.names=(a.names||[]).map(([e,t],n,i)=>({s:r?this.length-(n+1<i.length?i[n+1][0]:this.length):e,name:t})).sort((e,t)=>e.s-t.s),this.sectors=[this.startS+this.timed/3,this.startS+this.timed*2/3],this._c={height:0,nx:0,ny:1,nz:0,mu:1,rr:0,dig:0,type:0,s:0,lat:0,i:0},this._l={i:0,s:0,lat:0,hw:5}}#e(){this.cell=24,this.hash=new Map;for(let e=0;e<this.n;e++){let t=`${Math.floor(this.x[e]/24)},${Math.floor(this.z[e]/24)}`;(this.hash.get(t)||this.hash.set(t,[]).get(t)).push(e)}}nearest(e,t){let n=this.cell,r=Math.floor(e/n),i=Math.floor(t/n),a=-1,o=1e18;for(let n=0;n<60&&(a<0||n<=1);n++)for(let s=-n;s<=n;s++)for(let c=-n;c<=n;c++){if(Math.max(Math.abs(s),Math.abs(c))!==n)continue;let l=this.hash.get(`${r+s},${i+c}`);if(l)for(let n of l){let r=(this.x[n]-e)**2+(this.z[n]-t)**2;r<o&&(o=r,a=n)}}return a}locate(e,t,n=-1){this.n;let r=n;if(r<0)r=this.nearest(e,t);else{let n=(this.x[r]-e)**2+(this.z[r]-t)**2;for(let i of[1,-1]){let a=r,o=0;for(let s=0;s<12;s++){a=this.w(a+i);let s=(this.x[a]-e)**2+(this.z[a]-t)**2;if(s<n)n=s,r=a,o=0;else if(++o>3)break}}}let i=e-this.x[r],a=t-this.z[r],o=i*this.tx[r]+a*this.tz[r],s=this._l;s.i=r,s.s=this.s[r]+o,this.open?s.s=X(s.s,0,this.length):(s.s<0&&(s.s+=this.length),s.s>=this.length&&(s.s-=this.length)),s.lat=-i*this.tz[r]+a*this.tx[r];let c=this.w(r+(o>0?1:-1)),l=Math.min(1,Math.abs(o)/this.ds);return s.hw=this.hw[r]*(1-l)+this.hw[c]*l,s}pointAt(e,t=0,n={}){e=this.open?X(e,0,this.length):(e%this.length+this.length)%this.length;let r=e/this.ds,i=Math.min(this.n-1,r|0),a=r-i,o=this.w(i+1),s=this.tx[i]*(1-a)+this.tx[o]*a,c=this.tz[i]*(1-a)+this.tz[o]*a,l=Math.hypot(s,c)||1;return s/=l,c/=l,n.x=this.x[i]*(1-a)+this.x[o]*a-c*t,n.z=this.z[i]*(1-a)+this.z[o]*a+s*t,n.tx=s,n.tz=c,n.i=i,n}#t(){let e=this.n,t=1/140,n=[],r=0;for(;r<e&&Math.abs(this.k[r])>t;)r++;for(let i=0;i<(this.open?e-r:e);){let a=(r+i)%e;if(Math.abs(this.k[a])<t){i++;continue}let o=Math.sign(this.k[a]),s=i,c=0,l=0,u=a,d=0,f=i;for(;s<(this.open?e-r:i+e);){let n=(r+s)%e,i=this.k[n]*o;if(i>t*.55)d=0,f=s;else if(++d>7||i<-.004285714285714285)break;c+=this.k[n]*this.ds,i>l&&(l=i,u=n),s++}Math.abs(c)>.2&&n.push({start:a,end:(r+f)%e,apex:u,dir:o,angle:Math.abs(c),radius:1/l,len:f-i+1}),i=Math.max(s,i+1)}n.sort((e,t)=>e.start-t.start),n.forEach((e,t)=>{e.no=t+1,e.name=`T${t+1}`}),this.corners=n}#n(){let e=this.n,t=this.kerb=[new Float64Array(e),new Float64Array(e)],n=this.fields,r=(n,r,i)=>{for(let a=0;a<i;a++)(!this.open||r+a>=0&&r+a<e)&&(t[n][(r+a+e*4)%e]=1)};if(!this.data.look?.stage){for(let e of this.corners){let t=+(e.dir>0),n=e.len;r(t,e.start+Math.floor(n*.12),Math.ceil(n*.8)+1),e.radius<90&&r(1-t,e.start+Math.floor(n*.72),Math.ceil(n*.28)+13),e.angle>.9&&r(1-t,e.start-9,10)}for(let r=0;r<2;r++){let i=r?1:-1,a=t[r];for(let t=0;t<e;t++)if(a[t]){let e=this.hw[t]+uy+.9,r=this.x[t]-this.tz[t]*i*e,o=this.z[t]+this.tx[t]*i*e;n.at(n.asphalt,r,o)<.35&&(a[t]=0)}let o=Float64Array.from(a);for(let t=0;t<e;t++){if(!o[t])continue;let e=0,n=0;for(;e<6&&o[this.w(t-e-1)];)e++;for(;n<6&&o[this.w(t+n+1)];)n++;a[t]=e+n<5?0:X((Math.min(e,n)+.4)/2,0,1)}}}}#r(){let e=this.n,t=this.w,n=this.line=new Float64Array(e),r=Float64Array.from(this.hw,e=>Math.max(.4,e-(this.open?1.15:this.length>9e3?1.5:1.3))),i=Float64Array.from(this.x),a=Float64Array.from(this.z),o=e=>{i[e]=this.x[e]-this.tz[e]*n[e],a[e]=this.z[e]+this.tx[e]*n[e]};for(let[s,c]of[[8,900],[4,500],[2,260],[1,120]]){for(let l=0;l<c;l++)for(let c=0;c<s;c+=Math.max(1,s>>1))for(let l=c;l<e;l+=s){let e=t(l-s),c=t(l+s),u=t(l-2*s),d=t(l+2*s),f=4*(i[e]+i[c])-i[u]-i[d],p=4*(a[e]+a[c])-a[u]-a[d],m=-this.tz[l],h=this.tx[l],g=(f/6-this.x[l])*m+(p/6-this.z[l])*h;n[l]=X(n[l]+(g-n[l])*1.2,-r[l],r[l]),o(l)}if(s>1){let i=s>>1;for(let a=0;a<e;a++)if(a%i){let e=a-a%i,s=t(e+i),c=a%i/i;n[a]=X(n[e]*(1-c)+n[s]*c,-r[a],r[a]),o(a)}}}let s=dy(n,2,2,this.open);for(let t=0;t<e;t++)n[t]=X(s[t],-r[t],r[t]),o(t);this.lx=i,this.lz=a;let c=new Float64Array(e),l=this.lds=new Float64Array(e);for(let n=0;n<e;n++){let e=t(n+1);l[n]=Math.hypot(i[e]-i[n],a[e]-a[n])}for(let n=0;n<e;n++){let e=t(n-2),r=t(n+2),o=i[n]-i[e],s=a[n]-a[e],l=i[r]-i[n],u=a[r]-a[n];c[n]=Math.atan2(o*u-s*l,o*l+s*u)/((Math.hypot(o,s)+Math.hypot(l,u))/2)}this.lk=dy(c,2,2,this.open)}speedProfile(e,t=1){let n=this.n,r=this.w,i=this.open,a=new Float64Array(n),o=9.81,s=e.mass,c=1.16,l=e.tyre.mu*.97*t,u=.5*c*(e.aero.clf+e.aero.clr),d=.5*c*e.aero.cd,f=new Float64Array(n),p=new Float64Array(n),m=Float64Array.from(this.lx,(e,t)=>this.grid.sample(e,this.lz[t])[0]);for(let e=0;e<n;e++)f[e]=(m[r(e+2)]-m[r(e-2)])/(4*this.ds);for(let e=0;e<n;e++)p[e]=(m[r(e+4)]-2*m[e]+m[r(e-4)])/(16*this.ds*this.ds);for(let e=0;e<n;e++){let t=s*(Math.abs(this.lk[e])+1e-5)-l*u-l*s*p[e];a[e]=t>0?Math.min(95,Math.sqrt(l*s*o/t)):95}let h=Math.max(...e.engine.curve.map(([e,t])=>t*e*Math.PI/30))*.84,g=e.drive===`fwd`?.52:.56,_=(e,t)=>{let n=s*o+u*t*t+s*p[e]*t*t,r=s*t*t*Math.abs(this.lk[e])/(l*Math.max(n,1));return{N:n,r:Math.sqrt(Math.max(0,1-Math.min(1,r*r)))}};if(i)for(let e=0;e<12;e++)a[n-1-e]=Math.min(a[n-1-e],3);let v=i?n-1:2*n,y=i?n-1:2*n;i&&(a[0]=Math.min(a[0],6));for(let e=0;e<2;e++){for(let e=v;e>0;e--){let t=(e-1)%n,r=a[e%n],{N:i,r:c}=_(t,Math.min(a[t],r+2)),u=l*i*c*.92/s+d*r*r/s+o*f[t];a[t]=Math.min(a[t],Math.sqrt(Math.max(9,r*r+2*Math.max(1,u)*this.lds[t])))}for(let e=0;e<y;e++){let t=e%n,r=(e+1)%n,i=a[t],{N:c,r:u}=_(t,i),p=(Math.min(l*c*g*u,h/Math.max(i,6))-d*i*i)/s-o*f[t]-.12;a[r]=Math.min(a[r],Math.sqrt(Math.max(9,i*i+2*p*this.lds[t])))}}let b=0;for(let e=0;e<n;e++)this.s[e]>=this.startS&&this.s[e]<this.finishS&&(b+=this.lds[e]/((a[e]+a[r(e+1)])/2));return{v:a,time:b}}nameAt(e){let t=null;for(let n of this.names)if(n.s<=e)t=n;else break;return t?.name||null}contact(e,t,n){let r=this._c,i=this.fields,a=this.locate(e,t,n),o=this.grid.sample(e,t),s=o[0],c=o[1],l=o[2];r.i=a.i,r.s=a.s,r.lat=a.lat;let u=Math.abs(a.lat)-a.hw,d=+(a.lat>0),f=this.kerb[d][a.i],p;if(u>0&&u<1.15&&f>0){p=cy.KERB;let e=yv(0,.35,u)*(1-yv(1.0299999999999998,uy,u)*.6);s+=f*e*(.042+.011*Math.sin(a.s*7.85))}else p=i.at(i.asphalt,e,t)<.12?cy.ASPHALT:i.at(i.gravel,e,t)<0?cy.GRAVEL:cy.DIRT;if(p===cy.ASPHALT)s+=.0028*Cv(e*.42,t*.42)+.0011*Cv(e*1.7,t*1.7);else if(p!==cy.KERB){let n=Math.min(1,Math.max(0,u)*.5+.2);s+=n*(.022*Cv(e*.33,t*.33)+.011*Cv(e*1.15,t*1.15))}let m=ly[p];r.type=p,r.mu=m.mu,r.rr=m.rr,r.dig=m.dig,r.height=s;let h=1/Math.sqrt(c*c+l*l+1);return r.nx=-c*h,r.ny=h,r.nz=-l*h,r}gridSlot(e,t={}){return this.pointAt(this.startS-6-e*8,(e%2?1:-1)*Math.min(2.6,this.hw[0]*.45),t)}ghostKey(e){return`${this.id}/${this.layoutId}${this.reverse?`-r`:``}/${e}`}},py={morning:{name:`Утро`,az:98,el:24,sun:0xffe2bd,sunI:4,zenith:3107763,mid:8828122,horizon:0xe9dcc6,glow:0xffcf96,amb:.62,fog:0xd9d2c4,fogD:1,exposure:.92,cloud:.42},noon:{name:`Полдень`,az:178,el:57,sun:0xfff4e2,sunI:4.7,zenith:2056110,mid:7317206,horizon:0xd6dfe2,glow:0xfff0d2,amb:.74,fog:0xccd3d3,fogD:.85,exposure:.8,cloud:.3},sunset:{name:`Закат`,az:268,el:11,sun:0xffb06a,sunI:3.9,zenith:3363726,mid:0x9a93b4,horizon:0xf4b27c,glow:0xff8f45,amb:.5,fog:0xdca982,fogD:1.35,exposure:1,cloud:.55}};function my(e){let t=e.az*Math.PI/180,n=e.el*Math.PI/180;return new K(Math.sin(t)*Math.cos(n),Math.sin(n),-Math.cos(t)*Math.cos(n))}var hy=class{constructor(e){this.renderer=e,this.mat=new yd({side:1,depthWrite:!1,depthTest:!1,fog:!1,toneMapped:!0,uniforms:{sun:{value:new K},cs:{value:new q},cz:{value:new q},cm:{value:new q},ch:{value:new q},cg:{value:new q},cover:{value:.4},time:{value:0},env:{value:0}},vertexShader:`varying vec3 d; void main(){ d = (modelMatrix*vec4(position,0.)).xyz; vec4 p = projectionMatrix*vec4((viewMatrix*vec4(d,0.)).xyz,1.); gl_Position = p.xyww; }`,fragmentShader:`varying vec3 d; uniform vec3 sun,cs,cz,cm,ch,cg; uniform float cover,time,env;
        float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);} float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
        float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<6;i++){s+=a*n(p);p=p*2.03+vec2(17.,9.);a*=.5;}return s;}
        void main(){ vec3 v=normalize(d); float y=max(v.y,0.), m=dot(v,sun);
          vec3 c=mix(ch,cm,1.-exp(-y*7.)); c=mix(c,cz,1.-exp(-max(y-.02,0.)*2.1));
          float az=max(0.,dot(normalize(v.xz+1e-5),normalize(sun.xz+1e-5))); c+=cg*(pow(max(m,0.),6.)*.28+pow(max(m,0.),48.)*.45)*(1.-y*.4)+cg*pow(az,3.)*exp(-y*9.)*.22;
          if(v.y>.015){ vec2 q=v.xz/(v.y+.09); float cl=fb(q*vec2(.55,1.25)+time*.004), hi=fb(q*vec2(1.9,.6)+7.); float k=smoothstep(1.-cover,1.35-cover*.6,cl*.95+hi*.33)*smoothstep(.015,.16,v.y); vec3 cc=mix(ch*1.03,cs*1.02+cg*pow(max(m,0.),8.)*.8,.5+.35*(1.-cl)); c=mix(c,cc,k*.72); }
          if(v.y<0.) c=mix(ch,ch*vec3(.62,.52,.42),smoothstep(0.,-.12,v.y)*(env>.5?1.:.35));
          float disc=smoothstep(.99990,.99996,m); if(env<.5) c+=cs*(disc*26.+pow(max(m,0.),1400.)*2.6); else c+=cs*pow(max(m,0.),900.)*14.;
          gl_FragColor=vec4(c,1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}),this.mesh=new ys(new cd(1,48,24),this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-100,this.pm=new ph(e)}set(e){let t=this.mat.uniforms;t.sun.value.copy(my(e)),t.cs.value.set(e.sun),t.cz.value.set(e.zenith),t.cm.value.set(e.mid),t.ch.value.set(e.horizon),t.cg.value.set(e.glow),t.cover.value=e.cloud,this.env?.dispose(),t.env.value=1;let n=new yi,r=new ys(this.mesh.geometry,this.mat);return r.frustumCulled=!1,n.add(r),this.env=this.pm.fromScene(n,.012,.1,10),t.env.value=0,this.env.texture}};function gy(e,t){let n=bv(t),r=new Float32Array(e*e);for(let e=0;e<r.length;e++)r[e]=n();return(t,n)=>{t=(t%e+e)%e,n=(n%e+e)%e;let i=t|0,a=n|0,o=t-i,s=n-a;o=o*o*(3-2*o),s=s*s*(3-2*s);let c=(i+1)%e,l=(a+1)%e;return(r[a*e+i]*(1-o)+r[a*e+c]*o)*(1-s)+(r[l*e+i]*(1-o)+r[l*e+c]*o)*s}}function _y(e,t,n,r){let i=[];for(let e=0;e<n;e++)i.push(gy(t<<e,r+e*17));return(r,a)=>{let o=0,s=.5,c=0;for(let l=0;l<n;l++){let n=(t<<l)/e;o+=i[l](r*n,a*n)*s,c+=s,s*=.55}return o/c}}function vy(e,t,n){let r=bv(n),i=[];for(let e=0;e<t*t;e++)i.push([r(),r(),r()]);let a=e/t,o=[0,0,0];return(e,n)=>{let r=e/a,s=n/a,c=Math.floor(r),l=Math.floor(s),u=9,d=9,f=0;for(let e=-1;e<2;e++)for(let n=-1;n<2;n++){let a=i[(l+e+t)%t*t+(c+n+t)%t],o=c+n+a[0]-r,p=l+e+a[1]-s,m=o*o+p*p;m<u?(d=u,u=m,f=a[2]):m<d&&(d=m)}return o[0]=Math.sqrt(u),o[1]=Math.sqrt(d),o[2]=f,o}}function yy(t,n,r,i=!0){let a=new Float32Array(t*t),s=new Uint8Array(t*t*4),l=new Uint8Array(t*t*4);for(let e=0;e<t;e++)for(let r=0;r<t;r++){let i=e*t+r,o=n(r,e);a[i]=o[0],s[i*4]=X(o[1],0,1)*255,s[i*4+1]=X(o[2],0,1)*255,s[i*4+2]=X(o[3],0,1)*255,s[i*4+3]=X(o[0],0,1)*255}for(let e=0;e<t;e++)for(let n=0;n<t;n++){let i=e*t+n,o=(a[e*t+(n+1)%t]-a[e*t+(n+t-1)%t])*r,s=(a[(e+1)%t*t+n]-a[(e+t-1)%t*t+n])*r,c=1/Math.hypot(o,s,1);l[i*4]=(-o*c*.5+.5)*255,l[i*4+1]=(-s*c*.5+.5)*255,l[i*4+2]=(c*.5+.5)*255,l[i*4+3]=255}let u=(n,r)=>{let i=new Ss(n,t,t,w);return i.wrapS=i.wrapT=e,i.generateMipmaps=!0,i.minFilter=c,i.magFilter=o,i.anisotropy=12,i.colorSpace=r?ot:``,i.needsUpdate=!0,i};return{map:u(s,i),normal:u(l,!1)}}var by=null;function xy(e=512){if(by)return by;let t=_y(e,4,6,11),n=_y(e,8,6,53),r=_y(e,32,4,97),i=vy(e,34,5),a=vy(e,78,9),o=vy(e,120,21),s=vy(e,20,77),c=bv(4242);return by={sand:yy(e,(e,o)=>{let l=t(e,o),u=n(e,o),d=r(e,o),f=i(e,o),p=f[2]>.62?Math.max(0,1-f[0]/(.16+f[2]*.16)):0,m=a(e,o),h=m[2]>.55?Math.max(0,1-m[0]/.3):0,g=Math.max(0,1-(s(e,o)[1]-s(e,o)[0])*14)*(l>.5?.5:0),_=.38+l*.25+u*.12+d*.1+p*.3+h*.12-g*.16,v=.47+(l-.5)*.28+(u-.5)*.2+(d-.5)*.2+p*.13*(f[2]-.55)*3+h*.05-g*.16+(c()-.5)*.05;return[_,v*1.02,v,v*.965]},5),gravel:yy(e,(e,t)=>{let n=i(e,t),o=Math.max(0,1-n[0]*1.35),s=n[2],c=a(e,t),l=Math.max(0,1-c[0]*1.3),u=c[2],d=r(e,t),f=s>.4,p=f?.4+o*.55:.15+l*.5,m=f?s:u,h=(.33+m*.3+(d-.5)*.16)*(.55+Math.min(1,p*1.1)*.55);return[p,h*(1.01+(m-.5)*.06),h,h*(.98-(m-.5)*.08)]},7),asphalt:yy(e,(e,n)=>{let i=a(e,n),s=o(e,n),c=r(e,n),l=t(e,n),u=Math.max(0,1-i[0]*1.5),d=Math.max(0,1-s[0]*1.45),f=.45+u*.35*(i[2]>.35?1:.3)+d*.16,p=.43+(i[2]-.5)*.2*u+(s[2]-.5)*.17*d+(c-.5)*.1+(l-.5)*.07-(1-Math.max(u,d))*.12;return[f,p,p,p]},3.2),rock:yy(e,(i,a)=>{let o=t(i,a),c=n(i,a),l=r(i,a),u=s(i,a),d=Math.min(1,(u[1]-u[0])*3.2),f=.5+.5*Math.sin(a/e*6.283*9+o*7),p=o*.4+c*.2+d*.28+f*.14+l*.05,m=.32+p*.32+(u[2]-.5)*.09;return[p,m*1.03,m,m*.94]},7)}}function Sy(e,t,n,{srgb:r=!0,aniso:i=8,mip:a=!0}={}){let s=document.createElement(`canvas`);s.width=e,s.height=t,n(s.getContext(`2d`),e,t);let c=new fc(s);return c.colorSpace=r?ot:``,c.anisotropy=i,c.generateMipmaps=a,a||(c.minFilter=o),c}function Cy(){return Sy(1024,1024,e=>{let t=bv(99);e.clearRect(0,0,1024,1024);let n=(t,n,r)=>{e.save(),e.beginPath(),e.rect(t*512,n*512,512,512),e.clip(),e.translate(t*512,n*512),r(),e.restore()},r=(n,r)=>{e.strokeStyle=r;for(let r=0;r<n;r++){e.lineWidth=1.5+t()*3,e.beginPath(),e.moveTo(256,317.44);let n=t()*6.28,r=512*(.2+t()*.24);e.quadraticCurveTo(256+Math.cos(n)*r*.5,256+Math.sin(n)*r*.3,256+Math.cos(n)*r,256+Math.sin(n)*r*.8),e.stroke()}},i=(n,r,i,a,o,s,c=.8)=>{for(let l=0;l<n;l++){let n=t()*6.28,l=Math.sqrt(t())*512*.44,u=256+Math.cos(n)*l,d=256+Math.sin(n)*l*c;e.save(),e.translate(u,d),e.rotate(t()*6.28),e.fillStyle=`hsl(${a+(t()-.5)*22},${o+(t()-.5)*14}%,${s+(t()-.3)*17-(d/512-.5)*16}%)`,e.beginPath(),e.ellipse(0,0,r*(.6+t()*.8),i*(.6+t()*.8),0,0,6.29),e.fill(),e.restore()}};n(0,0,()=>{r(22,`#4c3d2c`),i(2300,2.6,8.5,74,30,31,.62)}),n(1,0,()=>{r(16,`#3c2f22`),e.lineCap=`round`;for(let n=0;n<260;n++){let n=t()*6.28,r=Math.sqrt(t())*512*.38,i=256+Math.cos(n)*r,a=256+Math.sin(n)*r*.85;for(let n=0;n<18;n++){let n=t()*6.28,r=14+t()*24;e.strokeStyle=`hsl(${96+t()*26},${22+t()*16}%,${17+t()*17-(a/512-.5)*10}%)`,e.lineWidth=1.6,e.beginPath(),e.moveTo(i,a),e.lineTo(i+Math.cos(n)*r,a+Math.sin(n)*r),e.stroke()}}}),n(0,1,()=>{r(30,`#5a4a37`),i(1700,3.6,7,62,22,33,.9)}),n(1,1,()=>{for(let n=0;n<120;n++){let n=(t()+t())/2,r=512*(.3+n*.4),i=512*(.25+t()*.68)*(1-Math.abs(n-.5)*.9),a=(r/512-.5)*900+(t()-.5)*190;e.strokeStyle=`hsl(${40+t()*12},${34+t()*18}%,${46+t()*24}%)`,e.lineWidth=1.6+t()*2.2,e.beginPath(),e.moveTo(r,512),e.quadraticCurveTo(r+a*.15,512-i*.6,r+a*.6,512-i),e.stroke()}})},{aniso:4})}var wy=()=>Sy(128,128,e=>{let t=e.createRadialGradient(64,64,2,64,64,64);t.addColorStop(0,`rgba(255,255,255,.95)`),t.addColorStop(.35,`rgba(255,255,255,.55)`),t.addColorStop(.7,`rgba(255,255,255,.16)`),t.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=t,e.fillRect(0,0,128,128);let n=bv(8);e.globalCompositeOperation=`destination-out`;for(let t=0;t<60;t++){let t=n()*6.28,r=20+n()*40;e.fillStyle=`rgba(0,0,0,${n()*.13})`,e.beginPath(),e.arc(64+Math.cos(t)*r,64+Math.sin(t)*r,6+n()*16,0,7),e.fill()}},{aniso:1}),Ty={grade:`vec3 grade(vec3 c){ float l=dot(c,vec3(.3,.59,.11)); c=mix(vec3(l),c,.74); c=c/(1.+c*.55); return c*vec3(.86,.84,.86); }
    float hh(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);} float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}
    float fb3(vec2 p){return vn(p)*.55+vn(p*2.13+7.)*.3+vn(p*4.7+3.)*.15;}`};function Ey(e,t){let n=e.nx*e.nz,r=new Uint16Array(n*4),i=om.toHalfFloat,a=new Float32Array(n),s=my(t),c={oak:2.9,pine:2.6,acacia:3.4,cypress:1.3,tamarisk:2.4,orchard:1.8,bush:1.1,shrub:.45},l={oak:3.2,pine:5,acacia:3.6,cypress:6,tamarisk:3,orchard:2.2,bush:.8,shrub:.25},u=Math.min(4.2,Math.hypot(s.x,s.z)/Math.max(.05,s.y)),d=Math.hypot(s.x,s.z)||1,f=-s.x/d,p=-s.z/d;for(let t of e.trees){let n=c[t.kind]*t.s,r=l[t.kind]*t.s,i=n+r*u*.5,o=t.x-e.x0+f*r*u*.62,s=t.z-e.z0+p*r*u*.62,d=Math.ceil(i+2);for(let t=-d;t<=d;t++)for(let r=-d;r<=d;r++){let c=Math.round(o)+r,l=Math.round(s)+t;if(c<0||l<0||c>=e.nx||l>=e.nz)continue;let u=c-o,d=l-s,m=(u*f+d*p)/i,h=(-u*p+d*f)/n,g=m*m+h*h;if(g<1.4){let t=l*e.nx+c;a[t]=Math.max(a[t],Math.min(1,(1.4-g)*1.3))}}}for(let t=0;t<n;t++)r[t*4]=i(e.asphalt[t]),r[t*4+1]=i(e.gravel[t]),r[t*4+2]=i(e.road[t]),r[t*4+3]=i(a[t]);let m=new Ss(r,e.nx,e.nz,w,g);return m.minFilter=m.magFilter=o,m.needsUpdate=!0,m}function e2(e,t){let n=e.map,r=n.atlas,i=e.S,a=r*i,s=new Uint16Array(a*a*4),c=om.toHalfFloat,l=t2(e,t),u=c(0);for(let t=0;t<n.count;t++){let[o,d]=n.origin(t),f=t%r*i,p=(t/r|0)*i;for(let r=0;r<i;r++)for(let m=0;m<i;m++){let h=t*i*i+r*i+m,g=((p+r)*a+f+m)*4,_=l(o+m*n.step,d+r*n.step);s[g]=c(e.asphalt[h]),s[g+1]=c(e.gravel[h]),s[g+2]=c(e.road[h]),s[g+3]=_?c(_):u}}let d=new Ss(s,a,a,w,g);return d.minFilter=d.magFilter=o,d.needsUpdate=!0,d}function t2(e,t){let n=my(t),r=Math.hypot(n.x,n.z)||1,i=n.x/r,a=n.z/r,o=n.y/r,s=[3,7,12,18,26,38,56,80].filter(e=>e*o<26);return(t,n)=>{let r=0;for(let c of s){let s=e.canopyAt(t+i*c,n+a*c)-c*o;if(s>r&&(r=s)>3)return 1}return r/3}}var n2=null;function r2(){if(n2)return n2;let t=1024,n=document.createElement(`canvas`);n.width=n.height=t;let r=n.getContext(`2d`),i=bv(77);r.fillStyle=`#6c6c66`,r.fillRect(0,0,t,t),r.lineCap=`round`;let a=Array.from({length:260},()=>[i()*t,i()*t,20+i()*70,i()]);for(let[e,n,i,o]of a)for(let a of[-1024,0,t])for(let s of[-1024,0,t]){if(e+a<-i||e+a>t+i||n+s<-i||n+s>t+i)continue;let c=r.createRadialGradient(e+a,n+s,0,e+a,n+s,i),l=o>.5?`190,190,172`:`48,50,40`;c.addColorStop(0,`rgba(${l},.2)`),c.addColorStop(1,`rgba(${l},0)`),r.fillStyle=c,r.fillRect(e+a-i,n+s-i,2*i,2*i)}for(let e=0;e<3e4;e++){let n=i()*t,a=i()*t,o=i()*6.283,s=7+i()*15,c=60+e/3e4*80+i()*62;r.strokeStyle=`rgba(${c|0},${c|0},${c*.9|0},.75)`,r.lineWidth=1.3+i()*1.5,r.beginPath();for(let e of n<24?[0,t]:n>1e3?[0,-1024]:[0])for(let i of a<24?[0,t]:a>1e3?[0,-1024]:[0])r.moveTo(n+e,a+i),r.lineTo(n+e+Math.cos(o)*s,a+i+Math.sin(o)*s);r.stroke()}let o=n2=new fc(n);return o.colorSpace=ot,o.wrapS=o.wrapT=e,o.anisotropy=8,o}function i2(e,t,n,r,i,a){let o=xy(),s=e.fields,c=new xd({roughness:1,metalness:0,envMapIntensity:.55}),l=e.data.mid,u=c.userData.uniforms={tF:{value:t},tM:{value:n},tS:{value:e.data.look?.green?r2():o.sand.map},tSn:{value:o.sand.normal},tG:{value:o.gravel.map},tGn:{value:o.gravel.normal},tA:{value:o.asphalt.map},tAn:{value:o.asphalt.normal},tR:{value:o.rock.map},tRn:{value:o.rock.normal},fo:{value:e.tiled?new nr:new nr(s.x0-.5,s.z0-.5,1/s.nx,1/s.nz)},mo:{value:new nr(l.x0,l.z0,1/(-2*l.x0),1/(-2*l.z0))},shR:{value:70},inF:{value:1},tN:{value:a||n},no:{value:a&&!e.tiled?new nr(e.data.near.x0,e.data.near.z0,1/((e.data.near.nx-1)*e.data.near.step),1/((e.data.near.nz-1)*e.data.near.step)):new nr},lk:{value:new G(e.data.look?.grass||0,e.data.look?.stage||0)},green:{value:e.data.look?.green||0},atl:{value:e.tiled?e.grid.map.atlas:1}};return e.tiled&&(c.defines={...c.defines,TILED:``},Object.assign(u.no.value,{x:0,y:0,z:0,w:0})),c.onBeforeCompile=e=>{Object.assign(e.uniforms,u),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vW; varying vec3 vWN;
#ifdef TILED
attribute vec4 aT; varying vec4 vT;
#endif`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
 vW=(modelMatrix*vec4(position,1.)).xyz; vWN=normal;
#ifdef TILED
vT=aT;
#endif`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
      varying vec3 vW; varying vec3 vWN; uniform float green,atl; 
#ifdef TILED
 varying vec4 vT;
#endif
 uniform vec4 no; uniform vec2 lk; uniform sampler2D tN,tF,tM,tS,tSn,tG,tGn,tA,tAn,tR,tRn; uniform vec4 fo,mo; uniform float shR; ${Ty.grade} vec3 gN; float gR;
      vec3 two(sampler2D t, vec2 p, float k){ vec3 a=texture2D(t,p).rgb, b=texture2D(t,mat2(.8,.6,-.6,.8)*p*.27+.37).rgb; return mix(a,b,k); }`).replace(`#include <map_fragment>`,`
      vec2 P=vW.xz; float dist=length(vViewPosition); float far=smoothstep(40.,260.,dist); vec3 wn=normalize(vWN);
      #ifdef TILED
      vec2 tc=floor(vT.zw+.5); vec4 fd=texture2D(tF,(tc*65.+.5+vT.xy*64.)/(atl*65.));
      #else
      vec2 fu=(P-fo.xy)*fo.zw; vec4 fd = (fu.x>0.&&fu.x<1.&&fu.y>0.&&fu.y<1.)?texture2D(tF,fu):vec4(60.,60.,60.,0.);
      #endif
      vec2 mu=(P-mo.xy)*mo.zw; mu.y=1.-mu.y; vec3 mac=grade(texture2D(tM,mu).rgb); if(no.z>0.){ vec2 nu=(P-no.xy)*no.zw; float ni=smoothstep(0.,.05,min(min(nu.x,1.-nu.x),min(nu.y,1.-nu.y))); nu.y=1.-nu.y; mac=mix(mac,grade(texture2D(tN,nu).rgb),ni); }
      #ifdef TILED
      { vec2 nu=(tc*128.+clamp(vT.xy*128.,.5,127.5))/(atl*128.); nu.y=1.-nu.y; mac=grade(texture2D(tN,nu).rgb); }
      #endif
      float n1=fb3(P*.045), n2=fb3(P*.31), n3=vn(P*2.3), slope=1.-wn.y;
      float wood2=green*smoothstep(3.,9.,fd.r)*smoothstep(.3,1.,fd.a)*smoothstep(30.,0.,dist)*0.;
      // --- ground
      vec3 sd=mix(two(tS,P*.19,.42), texture2D(tS,P*.041).rgb, .25+.45*far)/.2; vec3 g=mac*sd; vec3 gn=mix(two(tSn,P*.19,.42), vec3(.5,.5,1.), far*.75);
      g*=.84+.34*n1; g=mix(g,g*vec3(1.1,.94,.78),smoothstep(.5,.72,n1)*.55);
      g=mix(g, mac*mix(vec3(1.22,1.02,.68),vec3(.98,.86,.6),n2)*(.55+.95*n3)*(sd*.5+.5), lk.x*.6*smoothstep(1.,4.,fd.r)*(1.-far*.6));
      float grass=smoothstep(.5,.74,fb3(P*.085+31.)+.16*(n2-.5)+(.36-dot(mac,vec3(.33)))*.5)*smoothstep(1.5,7.,fd.r); g=mix(g, mix(vec3(.30,.235,.115),vec3(.2,.19,.085),n2)*(.62+.8*n3)*(sd*.6+.4), grass*.62*(1.-smoothstep(.12,.3,slope)));
      if(lk.y>.5){ g*=mix(vec3(.80,.70,.585),vec3(.66,.565,.465),smoothstep(.35,.7,n1)); mac*=vec3(.74,.63,.52); float vr=smoothstep(.42,.7,fb3(P*.021+11.)+.25*(n2-.5)); g*=mix(vec3(1.),vec3(.74,.67,.60),vr*.8); mac*=mix(vec3(1.),vec3(.78,.71,.64),vr*.7); float pb=smoothstep(.6,.74,vn(P*5.3))*(1.-smoothstep(18.,70.,dist)); g*=1.-.42*pb*smoothstep(.3,1.6,fd.r)*(.5+vr); }
      if(green>.5){ vec3 lush=mix(vec3(.052,.078,.020),vec3(.092,.112,.034),n2); lush=mix(lush,vec3(.150,.135,.062),smoothstep(.5,.78,n1)*.5); vec3 tf=mix(two(tS,P*.21,.35),vec3(.2),far*.7)/.2; float ml=dot(mac,vec3(.33)); g=mix(mix(mac,vec3(ml)*vec3(1.02,1.16,.52),.5)*.92,lush,.55)*mix(vec3(1.),tf,.62)*(.8+.4*n1); gn=vec3(.5,.5,1.); gn.xy+=(tf.xy-1.)*.10*(1.-far); if(wood2>0.) g*=1.-.45*wood2; }
      float rs=mix(.11,.29,lk.y); vec3 rk=two(tR,vec2(P.x+P.y,vW.y*2.)*rs,.3)/.2; float rock=smoothstep(mix(.09,.028,lk.y),mix(.27,.15,lk.y),slope+.07*(n2-.5))*(1.-lk.x*.8)*(1.-green*.7); rk*=1.-.35*lk.y*smoothstep(.35,.65,vn(vec2((P.x+P.y)*.05,vW.y*1.9+n1*3.))); g=mix(g,mac*vec3(.82,.78,.76)*rk,rock); gn=mix(gn,two(tRn,P*rs,.3),rock*(1.-.45*lk.y));
      float rough=.96;
      // worn dusty verge next to tarmac
      float verge=(1.-smoothstep(.0,mix(4.5+3.*n1,.5+1.3*n1*n2,green),fd.r))*step(0.,fd.r)*(1.-.35*green); vec3 gv=two(tG,P*.42,.35)/.2; g=mix(g, mix(mac,vec3(.33,.29,.235),.55)*mix(sd,gv,.6)*(.8+.3*n2), verge*.75); gn=mix(gn,texture2D(tGn,P*.42).rgb,verge*.5*(1.-far));
      // gravel run-off
      float gr=1.-smoothstep(-.7,.5,fd.g+(n2-.5)*1.6); g=mix(g, mix(vec3(.40,.375,.325),vec3(.35,.33,.295),green)*(two(tG,P*.55,.3)/.2)*(.86+.28*n1)*(.93+.14*sin(P.x*.9+P.y*2.6+n1*5.)), gr); gn=mix(gn,mix(two(tGn,P*.55,.3),vec3(.5,.5,1.),far),gr);
      // public roads
      float rd=1.-smoothstep(-.35,.25,fd.b+(n3-.5)*.5); g=mix(g, vec3(.105,.104,.106)*(texture2D(tA,P*.33).rgb/.2)*(.9+.35*n1), rd); gn=mix(gn,texture2D(tAn,P*.33).rgb,rd);
      // circuit tarmac (links, paddock, pit lane)
      float ae=fd.r+(n3-.5)*.18, as=1.-smoothstep(-.07,.07,ae); vec3 ac=mix(vec3(.128,.126,.125),vec3(.088,.089,.093),smoothstep(.35,.7,n1))*(two(tA,P*.62,.3)/.17); ac=mix(ac, mac*.62+.05, .16+.38*smoothstep(-2.4,0.,fd.r)*n2+.2*smoothstep(.55,.8,n2)); g=mix(g,ac,as); gn=mix(gn,mix(two(tAn,P*.62,.3),vec3(.5,.5,1.),far),as); rough=mix(rough,.86,as);
      g*=1.-fd.a*.62*smoothstep(shR*.8,shR*1.1,dist);
      diffuseColor.rgb=g; gR=rough; vec3 t=gn*2.-1.; t.xy*=mix(.95,.35,far); gN=normalize(vec3(wn.x*t.z+t.x, wn.y*t.z, wn.z*t.z+t.y));`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor=gR;`).replace(`#include <normal_fragment_maps>`,`normal=normalize((viewMatrix*vec4(gN,0.)).xyz);`)},c}function a2(e,t){let n=e.grid,r=e.fields,i=new ui,a=o2(e);for(let e=0;e<n.nz-1;e+=32)for(let o=0;o<n.nx-1;o+=32){let s=Math.min(32,n.nx-1-o),c=Math.min(32,n.nz-1-e),l=1e9;for(let t=0;t<=c;t+=4)for(let i=0;i<=s;i+=4)l=Math.min(l,r.at(r.asphalt,n.x0+(o+i)*2,n.z0+(e+t)*2));let u=l<40?1:2,d=Math.ceil(s/u)+1,f=Math.ceil(c/u)+1,p=2*(d+f)-4,m=d*f+p,h=new Float32Array(m*3),g=new Float32Array(m*3),_=[];for(let t=0;t<f;t++)for(let r=0;r<d;r++){let i=Math.min(n.nx-1,o+Math.min(s,r*u)),l=Math.min(n.nz-1,e+Math.min(c,t*u)),p=n.x0+i*n.step,m=n.z0+l*n.step,v=n.sample(p,m),y=(t*d+r)*3;h[y]=p,h[y+1]=v[0]-a[l*n.nx+i],h[y+2]=m;let b=1/Math.hypot(v[1],1,v[2]);if(g[y]=-v[1]*b,g[y+1]=b,g[y+2]=-v[2]*b,r<d-1&&t<f-1){let e=t*d+r;r+t&1?_.push(e,e+d,e+1,e+1,e+d,e+d+1):_.push(e,e+d,e+d+1,e,e+d+1,e+1)}}let v=[];for(let e=0;e<d;e++)v.push(e);for(let e=1;e<f;e++)v.push(e*d+d-1);for(let e=d-2;e>=0;e--)v.push((f-1)*d+e);for(let e=f-2;e>0;e--)v.push(e*d);v.forEach((e,t)=>{let n=d*f+t;for(let t=0;t<3;t++)h[n*3+t]=h[e*3+t],g[n*3+t]=g[e*3+t];h[n*3+1]-=1.2;let r=(t+1)%v.length,i=v[r],a=d*f+r;_.push(e,i,n,i,a,n)});let y=new go;y.setAttribute(`position`,new Ea(h,3)),y.setAttribute(`normal`,new Ea(g,3)),y.setIndex(_),y.computeBoundingSphere();let b=new ys(y,t);b.receiveShadow=!0,b.matrixAutoUpdate=!1,i.add(b)}return i}function o2(e){let t=e.grid,n=e.fields,r=new Float32Array(t.nx*t.nz);for(let i=0;i<t.nz;i++)for(let a=0;a<t.nx;a++){let o=t.x0+a*t.step,s=t.z0+i*t.step;if(n.at(n.asphalt,o,s)>-.9)continue;let c=e.nearest(o,s);Math.hypot(e.x[c]-o,e.z[c]-s)<e.hw[c]-1&&(r[i*t.nx+a]=.11)}return r}function s2(e,t,n){let r=xy(),i=new xd({map:t,roughness:1,envMapIntensity:.5}),a=e.data.look?.green;return i.onBeforeCompile=t=>{t.uniforms.tS={value:r.sand.map},t.uniforms.tR={value:r.rock.map},t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vW; varying float vS;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vW=position; vS=1.-normal.y;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vW; varying float vS; uniform sampler2D tS,tR; ${Ty.grade}`).replace(`#include <map_fragment>`,a?`vec3 mc=grade(texture2D(map,vMapUv).rgb); float wd=length(vViewPosition), wood=1.-smoothstep(.035,.075,dot(mc,vec3(.33))); float cr=vn(vW.xz*.3+vW.y*.11)*.6+vn(vW.xz*.8+vW.y*.4)*.4; float ml=dot(mc,vec3(.33)); vec3 wd3=mix(vec3(.030,.052,.018),vec3(.050,.078,.024),fb3(vW.xz*.012))*(.55+ml*9.), fl=mix(mc,vec3(ml)*vec3(.98,1.14,.5),.62)*.95; mc=mix(fl,wd3,wood); diffuseColor.rgb=mc*mix(1.,mix(.35+1.35*cr,1.,smoothstep(250.,2200.,wd)),wood*.85+.15)*(.85+.3*fb3(vW.xz*.021));`:`vec3 mc=grade(texture2D(map,vMapUv).rgb); vec3 dt=mix(texture2D(tS,vW.xz*${n}).rgb,texture2D(tR,vW.xz*${n}*.6).rgb,smoothstep(.02,.15,vS))/.2; mc*=${e.open?`mix(vec3(.74,.64,.53),vec3(.56,.46,.37),.75*smoothstep(.42,.7,fb3(vW.xz*.021+11.)))`:`1.`}; diffuseColor.rgb=mc*mix(vec3(1.),dt,.6)*(.86+.3*fb3(vW.xz*${n}*1.7));`)},i}function c2(e,t,n,r,i,a,o){let s=new Tv(t,n),c=[],l=[],u=[],d=[],f=new Int32Array(s.nx*s.nz).fill(-1),p=(e,t)=>i&&e>i.x0&&e<i.x1&&t>i.z0&&t<i.z1,m=(e,t)=>{let n=t*s.nx+e;if(f[n]>=0)return f[n];let r=s.x0+e*s.step,o=s.z0+t*s.step,d=s.h,p=d[t*s.nx+Math.max(0,e-1)],m=d[t*s.nx+Math.min(s.nx-1,e+1)],h=d[Math.max(0,t-1)*s.nx+e],g=d[Math.min(s.nz-1,t+1)*s.nx+e],_=(m-p)/(2*s.step),v=(g-h)/(2*s.step),y=1/Math.hypot(_,1,v),b=i&&r>i.x0-s.step*2&&r<i.x1+s.step*2&&o>i.z0-s.step*2&&o<i.z1+s.step*2;return c.push(r,d[n]-(b?a:0),o),l.push(-_*y,y,-v*y),u.push(e/(s.nx-1),1-t/(s.nz-1)),f[n]=c.length/3-1};for(let e=0;e<s.nz-1;e++)for(let t=0;t<s.nx-1;t++){let n=s.x0+t*s.step,r=s.z0+e*s.step,i=s.step;if(p(n,r)&&p(n+i,r)&&p(n,r+i)&&p(n+i,r+i))continue;let a=m(t,e),o=m(t+1,e),c=m(t,e+1),l=m(t+1,e+1);d.push(a,c,o,o,c,l)}let h=new go;h.setAttribute(`position`,new J(c,3)),h.setAttribute(`normal`,new J(l,3)),h.setAttribute(`uv`,new J(u,2)),h.setIndex(d);let g=new ys(h,s2(e,r,o));return g.matrixAutoUpdate=!1,g.frustumCulled=!1,g.userData.grid=s,g}var l2={gt:{id:`gt`,name:`Ибекс GT`,cls:`GT-купе`,blurb:`Задний привод, слики, прижимная сила`,drive:`rwd`,hp:510,mass:1290,inertia:[1750,1950,480],cgH:.44,a:1.38,b:1.24,track:[1.68,1.66],radius:[.335,.352],size:[1.98,1.24,4.62],freq:[3,3.1],zeta:[.62,.8],arb:[62e3,34e3],travel:[.062,.072],rc:[.045,.085],tyre:{mu:1.5,muF:.985,muR:1.03,ks:.075,C:1.42,kp:.088,ap:[.122,.112],sigma:[.13,.42],topt:88,width:.3},engine:{curve:[[1e3,260],[2500,380],[4e3,470],[5500,520],[6500,528],[7300,495],[8200,440],[8800,380]],idle:1300,red:8500,shift:8250,inertia:.11,brake:[28,.062]},gears:[2.92,2.12,1.66,1.36,1.14,.97],final:3.95,reverse:2.9,eff:.93,shiftTime:.065,diff:{pre:90,power:.38,coast:.3},clutch:900,brakes:{torque:9400,bias:.585},steer:{max:.42,ratio:12},aero:{cd:1.02,clf:1.15,clr:1.62,h:.42},sound:{cyl:8,pulse:`cross`,gain:1},color:`#e8481c`},cup:{id:`cup`,name:`Фенек Cup`,cls:`Кубковый хэтчбек`,blurb:`Передний привод, любит работу газом в повороте`,drive:`fwd`,hp:182,mass:1075,inertia:[1330,1420,390],cgH:.49,a:.94,b:1.5,track:[1.46,1.44],radius:[.298,.298],size:[1.74,1.4,3.92],freq:[2.6,3],zeta:[.6,.78],arb:[9e3,34e3],travel:[.075,.075],rc:[.05,.11],tyre:{mu:1.24,muF:1.03,muR:1,ks:.085,C:1.38,kp:.098,ap:[.132,.122],sigma:[.14,.42],topt:78,width:.205},engine:{curve:[[1e3,105],[2500,158],[4e3,186],[5200,202],[6200,200],[7e3,182],[7600,158]],idle:950,red:7400,shift:7200,inertia:.085,brake:[15,.038]},gears:[3.1,2.12,1.62,1.3,1.09,.93],final:4.35,reverse:3.2,eff:.92,shiftTime:.1,diff:{pre:60,power:.3,coast:.12},clutch:420,brakes:{torque:6200,bias:.67},steer:{max:.5,ratio:14},aero:{cd:.7,clf:.06,clr:.22,h:.5},sound:{cyl:4,pulse:`even`,gain:.85},color:`#f2b705`},roadster:{id:`roadster`,name:`Газель RS`,cls:`Лёгкий родстер`,blurb:`Задний привод, малый вес, открытый верх`,drive:`rwd`,hp:184,mass:1040,inertia:[1220,1300,360],cgH:.44,a:1.12,b:1.19,track:[1.5,1.51],radius:[.305,.305],size:[1.74,1.2,3.93],freq:[1.95,2],zeta:[.52,.72],arb:[17e3,8500],travel:[.09,.095],rc:[.05,.08],tyre:{mu:1.13,muF:1,muR:1.035,ks:.08,C:1.32,kp:.105,ap:[.142,.132],sigma:[.15,.45],topt:70,width:.205},engine:{curve:[[1e3,120],[2500,172],[4e3,205],[5200,201],[6200,196],[7e3,187],[7700,160]],idle:900,red:7500,shift:7250,inertia:.09,brake:[15,.036]},gears:[4.1,2.62,1.92,1.5,1.2,1],final:3.1,reverse:4,eff:.92,shiftTime:.14,diff:{pre:45,power:.28,coast:.16},clutch:420,brakes:{torque:5200,bias:.6},steer:{max:.56,ratio:15},aero:{cd:.66,clf:-.03,clr:.02,h:.48},sound:{cyl:4,pulse:`even`,gain:.8},color:`#1f6f78`},gt3r:{id:`gt3r`,name:`Каракал GT3`,tag:`CARACAL`,cls:`GT3, мотор сзади`,blurb:`Мотор за задней осью: выстреливает из поворотов, но не прощает брошенный газ`,drive:`rwd`,hp:565,dry:1250,mass:1325,inertia:[1790,2050,490],cgH:.43,a:1.492,b:1.015,track:[1.7,1.68],radius:[.34,.355],size:[2,1.25,4.62],freq:[3,3.25],zeta:[.64,.82],arb:[5e4,42e3],travel:[.062,.072],rc:[.045,.08],tyre:{mu:1.52,muF:1,muR:1,ks:.075,C:1.42,kp:.088,ap:[.12,.108],sigma:[.13,.42],topt:88,width:.305},engine:{curve:[[1e3,240],[2500,350],[4e3,430],[5500,468],[7e3,490],[8e3,484],[8600,462],[9200,415],[9600,360]],idle:1400,red:9300,shift:9e3,inertia:.085,brake:[26,.056]},gears:[2.95,2.18,1.71,1.39,1.16,.985],final:4.16,reverse:2.9,eff:.93,shiftTime:.055,diff:{pre:80,power:.42,coast:.14},clutch:900,brakes:{torque:9900,bias:.53},steer:{max:.42,ratio:12},aero:{cd:1.06,clf:1.3,clr:2.1,h:.42},sound:{cyl:6,pulse:`even`,gain:.95,pipe:.0062},color:`#f4f1ea`},mx:{id:`mx`,name:`Даман Cup`,tag:`DAMAN CUP`,cls:`Кубковый родстер`,blurb:`Слики, каркас и всего 181 сила: скорость надо беречь в каждом повороте`,drive:`rwd`,hp:181,mass:1065,inertia:[1230,1290,350],cgH:.42,a:1.1,b:1.21,track:[1.52,1.53],radius:[.3,.3],size:[1.76,1.2,3.92],freq:[2.55,2.6],zeta:[.6,.78],arb:[26e3,11e3],travel:[.075,.08],rc:[.045,.075],tyre:{mu:1.33,muF:.995,muR:1.03,ks:.078,C:1.36,kp:.096,ap:[.132,.122],sigma:[.14,.42],topt:80,width:.215},engine:{curve:[[1e3,118],[2500,170],[4e3,204],[5200,201],[6200,196],[7e3,184],[7700,160]],idle:950,red:7550,shift:7300,inertia:.075,brake:[15,.036]},gears:[2.9,2.06,1.6,1.29,1.07,.92],final:4.1,reverse:3.2,eff:.92,shiftTime:.07,diff:{pre:70,power:.32,coast:.2},clutch:420,brakes:{torque:5900,bias:.6},steer:{max:.54,ratio:13.5},aero:{cd:.69,clf:.04,clr:.12,h:.46},sound:{cyl:4,pulse:`even`,gain:.9,pipe:.0052},color:`#c3142d`},clio:{id:`clio`,name:`Мангуст Cup`,tag:`MONGOOSE`,cls:`Кубковый хэтчбек, турбо`,blurb:`Маленький мотор с большой тягой, слики и пять передач: тормози поздно, газ открывай рано`,drive:`fwd`,hp:180,dry:1030,mass:1105,inertia:[1390,1530,410],cgH:.47,a:.97,b:1.609,track:[1.53,1.51],radius:[.303,.303],size:[1.8,1.4,4.05],freq:[2.7,3.2],zeta:[.6,.78],arb:[9e3,33e3],travel:[.072,.07],rc:[.05,.11],tyre:{mu:1.36,muF:1.02,muR:1.005,ks:.08,C:1.38,kp:.094,ap:[.128,.118],sigma:[.14,.42],topt:80,width:.215},engine:{curve:[[1e3,120],[1800,225],[2500,298],[4e3,300],[4400,287],[5e3,253],[5500,230],[6e3,208],[6500,180],[6900,140]],idle:1e3,red:6600,shift:6200,inertia:.09,brake:[14,.034]},gears:[2.85,1.98,1.47,1.13,.85],final:3.95,reverse:3.1,eff:.92,shiftTime:.07,diff:{pre:80,power:.34,coast:.1},clutch:520,brakes:{torque:6700,bias:.67},steer:{max:.5,ratio:13.5},aero:{cd:.72,clf:.08,clr:.34,h:.5},sound:{cyl:4,pulse:`even`,gain:.9,pipe:.0068},color:`#f4f1ea`},p206:{id:`p206`,name:`Геккон 16V`,tag:`GECKO 16V`,cls:`Дорожный хот-хэтч`,blurb:`Короткая база и дорожные шины: сбрось газ в повороте, и корма поедет сама`,drive:`fwd`,hp:177,dry:1100,mass:1175,inertia:[1420,1450,430],cgH:.51,a:.9,b:1.542,track:[1.44,1.43],radius:[.298,.298],size:[1.68,1.43,3.84],freq:[1.75,2.05],zeta:[.45,.62],arb:[11e3,16e3],travel:[.095,.095],rc:[.05,.1],tyre:{mu:1.05,muF:1,muR:1.02,ks:.085,C:1.3,kp:.108,ap:[.146,.134],sigma:[.16,.46],topt:66,width:.205},engine:{curve:[[1e3,130],[2500,170],[4e3,194],[4750,202],[6e3,196],[7e3,178],[7500,150]],idle:850,red:7300,shift:7050,inertia:.1,brake:[15,.038]},gears:[3.08,1.95,1.42,1.1,.86],final:4.29,reverse:3.4,eff:.92,shiftTime:.18,diff:{pre:20,power:.06,coast:.04},clutch:420,brakes:{torque:5600,bias:.68},steer:{max:.54,ratio:15},aero:{cd:.66,clf:-.03,clr:.04,h:.52},sound:{cyl:4,pulse:`even`,gain:.75,pipe:.0062},color:`#7f868e`},brz:{id:`brz`,name:`Орикс 24`,tag:`ORYX`,cls:`Дорожное купе, оппозитный мотор`,blurb:`Низкий центр масс и задний привод: без помощников легко уходит в управляемый занос`,drive:`rwd`,hp:234,dry:1279,mass:1354,inertia:[1640,1830,470],cgH:.456,a:1.19,b:1.385,track:[1.52,1.55],radius:[.315,.315],size:[1.775,1.31,4.265],freq:[1.85,1.95],zeta:[.5,.68],arb:[2e4,11e3],travel:[.09,.095],rc:[.05,.08],tyre:{mu:1.09,muF:1,muR:1.005,ks:.08,C:1.28,kp:.106,ap:[.142,.134],sigma:[.15,.45],topt:68,width:.215},engine:{curve:[[1e3,165],[2400,225],[3700,250],[4800,236],[6e3,244],[7e3,235],[7500,205],[7700,180]],idle:850,red:7500,shift:7250,inertia:.11,brake:[17,.04]},gears:[3.626,2.189,1.541,1.213,1,.767],final:4.1,reverse:3.438,eff:.92,shiftTime:.16,diff:{pre:60,power:.3,coast:.18},clutch:480,brakes:{torque:6500,bias:.62},steer:{max:.55,ratio:13.5},aero:{cd:.6,clf:-.02,clr:.03,h:.48},sound:{cyl:4,pulse:`cross`,gain:.85,pipe:.0074},color:`#1d4fb8`}},u2=Object.values(l2),d2={pezael:[0xf2f0e8,1863587],arad:[0xf2f0e8,0xc92a1f],motorcity:[0xf2f0e8,1931861]},f2=(e,t,n)=>[e.x[t]-e.tz[t]*n,e.z[t]+e.tx[t]*n];function p2(e,t){let n=e.n,r=[],i=[],a=[],o=[],s=[],c=[],l=e.tiled?t2(e.fields,t):null,u=e.speedProfile(l2.gt).v,d=new Float64Array(n);for(let t=0;t<n;t++){let n=e.w(t+3);d[t]=Math.max(0,Math.min(1,(u[t]**2-u[n]**2)/(6*e.ds)/11))}let f=e.open?n-1:n;for(let t=0;t<=f;t++){let u=t%n,p=t===n?e.length:e.s[u],m=e.hw[u]+.16,h=0;for(let t=-3;t<=3;t++)h+=d[e.w(u+t)]/7;for(let n=0;n<=10;n++){let d=Z(-m,m,n/10),[g,_]=f2(e,u,d),v=e.grid.sample(g,_),y=1/Math.hypot(v[1],1,v[2]);if(l&&s.push(l(g,_)),r.push(g,v[0]+.012,_),i.push(-v[1]*y,y,-v[2]*y),a.push(d,p),o.push(e.line[u],e.hw[u],h,Math.min(1,Math.abs(e.lk[u])*45)),t<f&&n<10){let e=t*11+n;c.push(e,e+1,e+10+1,e+1,e+10+2,e+10+1)}}}let p=new go;p.setAttribute(`position`,new J(r,3)),p.setAttribute(`normal`,new J(i,3)),p.setAttribute(`aS`,new J(a,2)),p.setAttribute(`aL`,new J(o,4)),l&&p.setAttribute(`aH`,new J(s,1)),p.setIndex(c);let m=xy(),h=new xd({roughness:.85,envMapIntensity:.7,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-8}),g=h.userData.uniforms={tA:{value:m.asphalt.map},tAn:{value:m.asphalt.normal},len:{value:e.length},grid:{value:0},stage:{value:+!!e.open},ends:{value:new G(e.startS,e.finishS)},shR:{value:70},green:{value:e.data.look?.green||0},nord:{value:+(e.names.length>20)},conc:{value:[0,1].map(t=>{let n=e.layout.conc?.[t];return n?new K(e.reverse?e.length-n[1]:n[0],e.reverse?e.length-n[0]:n[1],e.reverse?-n[2]:n[2]):new K(-9,-9,1)})},tW:{value:e.names.length>20?h2():null}};return e.names.length>20&&(h.defines={...h.defines,NORD:``}),h.onBeforeCompile=e=>{Object.assign(e.uniforms,g),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec2 aS; attribute vec4 aL; attribute float aH; varying float vH; varying vec2 vS; varying vec4 vL; varying vec3 vW; varying vec3 vWN;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vS=aS; vL=aL; vH=aH; vW=position; vWN=normal;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
      varying vec2 vS; varying vec4 vL; varying vec3 vW; varying vec3 vWN; uniform sampler2D tA,tAn; uniform float len,grid,stage,green,shR; uniform vec2 ends; uniform vec3 conc[2]; uniform sampler2D tW; varying float vH; vec3 gN; float gR;
      float hh(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);} float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}
      float fb3(vec2 p){return vn(p)*.55+vn(p*2.13+7.)*.3+vn(p*4.7+3.)*.15;} float box(vec2 p, vec2 c, vec2 h){ vec2 d=abs(p-c)-h; vec2 w=fwidth(p)*.75+.004; return (1.-smoothstep(-w.x,w.x,d.x))*(1.-smoothstep(-w.y,w.y,d.y)); }`).replace(`#include <map_fragment>`,`
      vec2 P=vW.xz; float dist=length(vViewPosition), far=smoothstep(25.,170.,dist), n1=fb3(P*.05), n2=fb3(P*.4), n3=vn(P*3.1);
      vec3 a1=texture2D(tA,P*.72).rgb, a2=texture2D(tA,mat2(.8,.6,-.6,.8)*P*.19).rgb; vec3 a=mix(a1,a2,.3)/.17; vec3 col=mix(vec3(.112,.111,.113),vec3(.084,.085,.09),smoothstep(.3,.75,n1))*mix(a,vec3(1.),far*.6);
      // resurfaced patches and sealed cracks
      float pid=floor(vS.y/37.); float pk=hh(vec2(pid,3.)); if(pk>.8){ float c=(hh(vec2(pid,9.))-.5)*vL.y; col*=1.-.24*box(vec2(vS.x,mod(vS.y,37.)),vec2(c,18.),vec2(1.7,4.+9.*hh(vec2(pid,5.)))); }
      float cr=abs(vS.x-(vn(vec2(vS.y*.13,4.))-.5)*1.3); col*=1.-.32*(1.-smoothstep(.012,.05+dist*.0006,cr))*step(.45,vn(vec2(vS.y*.02,8.)))*(1.-far);
      #ifdef NORD
      { float sg=floor(vS.y/170.+.4*vn(vec2(vS.y*.004,2.))); col*=mix(.86,1.42,hh(vec2(sg,17.)))*vec3(1.02,1.,.97); }
      #endif
      // rubbered line, braking streaks, marbles
      float d=vS.x-vL.x, st=vn(vec2(vS.x*7.,vS.y*.05)), wear=.38+.42*vL.z+.3*vL.w; float rub=exp(-d*d/3.4)*wear*(.72+.45*st);
      float tl=exp(-pow(abs(d)-.76,2.)*26.); rub+=tl*vL.z*.55*smoothstep(.38,.75,vn(vec2(vS.x*2.2,vS.y*.022)));
      rub*=1.-.55*stage; col=mix(col,col*vec3(1.42,1.34,1.22),stage*.8); col*=1.-clamp(rub,0.,.86)*.66; float dust=smoothstep(vL.y-1.7,vL.y+.1,abs(vS.x)+(n2-.5)*1.5); col=mix(col,mix(vec3(.31,.265,.205),vec3(.15,.14,.115),green)*(.7+.5*n3),dust*.5+(.05+.1*n2)*(1.-clamp(rub*2.,0.,1.)));
      #ifdef NORD
      for(int i=0;i<2;i++){ vec3 k=conc[i]; float a=smoothstep(k.x-1.,k.x+1.,vS.y)*(1.-smoothstep(k.y-1.,k.y+1.,vS.y))*smoothstep(-.06,.06,vS.x*k.z-.25); if(a>0.){ float j=min(abs(fract(vS.y/4.8)-.5)*4.8,9.); float jt=1.-smoothstep(.02,.07+dist*.0008,2.4-j); col=mix(col,vec3(.27,.262,.245)*(.78+.45*n2)*mix(a1/.17,vec3(1.),.6)*(1.-.45*jt)*(1.-.3*clamp(rub,0.,1.)),a); } }
      { float c=floor(vS.y/11.), h=hh(vec2(c,41.)); if(h>.42&&vS.y>1350.&&vS.y<17500.){ vec2 q=vec2((vS.x-(hh(vec2(c,7.))-.5)*2.6)/4.8+.5,(vS.y-c*11.-3.4)/2.5); if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.){ float w=floor(hh(vec2(c,23.))*8.); vec2 s=vec2(9.6,10.); float a=textureGrad(tW,(vec2(mod(w,2.),floor(w*.5))+q)/vec2(2.,4.),dFdx(vS)/s,dFdy(vS)/s).a; col=mix(col,vec3(.62,.61,.58),a*smoothstep(.22,.6,n3*.5+n2*.5)*.72); } } }
      #endif
      // paint
      float e=abs(vS.x), wr=smoothstep(.2,.55,n3*.4+n2*.6+.12); float paint=box(vec2(e,0.),vec2(vL.y-.21,0.),vec2(.07,9.))*wr*(1.-.72*stage);
      float s=vS.y>len*.5?vS.y-len:vS.y; if(stage>.5) s=abs(vS.y-ends.x)<abs(vS.y-ends.y)?vS.y-ends.x:vS.y-ends.y; if(abs(s)<.62&&e<vL.y-.1){ vec2 c=floor(vec2(vS.x/.4,(s+.6)/.4)); paint=max(paint,mod(c.x+c.y,2.)*box(vec2(0.,s),vec2(0.),vec2(9.,.6))); col=mix(col,vec3(.03),.7*box(vec2(0.,s),vec2(0.),vec2(9.,.6))); }
      if(grid>.5&&s<-4.&&s>-66.){ float k=floor((-s-4.)/8.); float side=mod(k,2.)>.5?1.:-1.; float cy=-(k*8.+6.)+2.55, cx=side*min(2.6,vL.y*.45); paint=max(paint,box(vec2(vS.x,s),vec2(cx,cy),vec2(1.15,.07))+box(vec2(vS.x,s),vec2(cx-1.1,cy-.5),vec2(.06,.55))+box(vec2(vS.x,s),vec2(cx+1.1,cy-.5),vec2(.06,.55))); }
      col=mix(col,vec3(.72,.71,.68)*(.8+.25*n3),clamp(paint,0.,1.)*.88);
      col*=1.-vH*.62*smoothstep(shR*.8,shR*1.1,dist);
      diffuseColor.rgb=col; gR=mix(.88,.6,clamp(rub,0.,1.)*.75); gR=mix(gR,.96,dust*.6); vec3 t=mix(texture2D(tAn,P*.72).rgb,vec3(.5,.5,1.),far)*2.-1.; t.xy*=.75*(1.-paint*.6); vec3 wn=normalize(vWN); gN=normalize(vec3(wn.x*t.z+t.x,wn.y*t.z,wn.z*t.z+t.y));`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor=gR;`).replace(`#include <normal_fragment_maps>`,`normal=normalize((viewMatrix*vec4(gN,0.)).xyz);`)},m2(p,h,1,7680)}function m2(e,t,n,r){let i=e.index,a=i.count,o=a<r*14,s=new ui;s.material=t;for(let c=0;c<a;c+=o?a:r){let l=o?e:new go;if(!o){for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);l.setIndex(i),l.setDrawRange(c,Math.min(r,a-c));let t=e.attributes.position,n=new sa,o=new K;for(let e=c;e<Math.min(a,c+r);e+=3)n.expandByPoint(o.fromBufferAttribute(t,i.getX(e)));l.boundingSphere=n.getBoundingSphere(new ao),l.boundingSphere.radius+=3,l.boundingBox=n}let u=new ys(l,t);u.receiveShadow=!0,u.renderOrder=n,u.matrixAutoUpdate=!1,s.add(u)}if(o){let n=s.children[0]||new ys(e,t);return n.removeFromParent(),n}return s}function h2(){let e=[`VOLLGAS`,`EIFEL`,`NUR MUT!`,`♥ RING ♥`,`MIDBAR GP`,`GRÜNE HÖLLE`,`FLAT OUT`,`20,8 km`];return Sy(1024,1024,t=>{t.clearRect(0,0,1024,1024),t.fillStyle=t.strokeStyle=`#fff`,t.textAlign=`center`,t.textBaseline=`middle`,t.lineJoin=`round`,e.forEach((e,n)=>{let r=n%2*512,i=(3-(n>>1))*256;t.save(),t.beginPath(),t.rect(r+4,i+4,504,248),t.clip(),t.translate(r+256,i+128),t.rotate((n%3-1)*.07),t.font=`700 ${Math.min(200,760/e.length)}px "Marker Felt","Comic Sans MS",Arial`,t.scale(1,1.5),t.fillText(e,0,0),t.restore()})})}function g2(e){if(e.data.look?.stage)return new ui;let t=e.data.look?.kerb||d2[e.id],n=[],r=[],i=[],a=[],o=new q(t[0]),s=new q(t[1]),c=[[-.05,0],[.06,.004],[.36,.036],[.75,.044],[1.03,.043],[uy,.016],[uy+.12,-.09]];for(let t=0;t<2;t++){let l=t?1:-1,u=e.kerb[t];for(let t=0;t<e.n;t++){let d=e.w(t+1);if(u[t]||u[d])for(let f=0;f<2;f++){let p=t*2+f&1?o:s,m=n.length/3;for(let a=0;a<2;a++){let o=(f+a)/2,s=Z(u[t],u[d],o),m=Z(e.hw[t],e.hw[d],o);for(let[a,u]of c){let c=f2(e,t,l*(m+a)),f=f2(e,d,l*(m+a)),h=Z(c[0],f[0],o),g=Z(c[1],f[1],o),_=e.grid.sample(h,g);n.push(h,_[0]+.014+(u<0?u:u*s),g);let v=a<.4?-.11*l:a>1?.3*l:0,y=-_[1]-e.tz[t]*v,b=-_[2]+e.tx[t]*v,x=1/Math.hypot(y,1,b);r.push(y*x,x,b*x);let S=.84+.16*Math.sin(t*12.9+a*40);i.push(p.r*S,p.g*S,p.b*S)}}for(let e=0;e<c.length-1;e++){let t=m+e,n=m+c.length+e;l>0?a.push(t,t+1,n,t+1,n+1,n):a.push(t,n,t+1,t+1,n,n+1)}}}}let l=new go;l.setAttribute(`position`,new J(n,3)),l.setAttribute(`normal`,new J(r,3)),l.setAttribute(`color`,new J(i,3)),l.setIndex(a);let u=xy(),d=new xd({vertexColors:!0,roughness:.62,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-10,envMapIntensity:.7});return d.onBeforeCompile=e=>{e.uniforms.tA={value:u.asphalt.map},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vW;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vW=position;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vW; uniform sampler2D tA;`).replace(`#include <color_fragment>`,`#include <color_fragment>
 float gr=texture2D(tA,vW.xz*.55).r/.17, g2=texture2D(tA,vW.xz*.06).r/.17; diffuseColor.rgb*=.62+.3*gr; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.075),clamp((g2-.86)*1.5,0.,.62)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.33,.28,.21),.13);`)},m2(l,d,2,9216)}function _2(e,t){let n=[],r=[],i=[],a=e.n,o=new q;for(let t=0;t<a;t++){let a=e.w(t+1),o=n.length/3;for(let i of[t,a])for(let t of[-.16,.16]){let[a,o]=f2(e,i,e.line[i]+t);n.push(a,e.grid.sample(a,o)[0]+.035,o),r.push(0,0,0)}t%2==0&&i.push(o,o+1,o+2,o+1,o+3,o+2)}let s=new go;s.setAttribute(`position`,new J(n,3)),s.setAttribute(`color`,new J(r,3)),s.setIndex(i);let c=new ys(s,new ts({vertexColors:!0,transparent:!0,opacity:.72,blending:2,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-20,depthWrite:!1}));return c.renderOrder=3,c.frustumCulled=!1,c.userData.update=(n,r)=>{let i=s.attributes.color;i.clearUpdateRanges();{let t=e.w(n-14);i.addUpdateRange(t*12,Math.min(106,a-t)*12),t+106>a&&i.addUpdateRange(0,(t+106-a)*12)}for(let t=-14;t<0;t++)for(let r=0;r<4;r++)i.setXYZ(e.w(n+t)*4+r,0,0,0);for(let s=0;s<90&&!(e.open&&n+s>=a);s++){let c=(n+s)%a,l=r-t[c]*.97>0?(r*r-(t[c]*.97)**2)/(2*Math.max(4,s*e.ds)):0;l>8.5?o.setRGB(1,.06,.03):l>4.5?o.setRGB(1,.55,.02):o.setRGB(.05,.8,.35);let u=yv(90,60,s);for(let e=0;e<4;e++)i.setXYZ(c*4+e,o.r*u,o.g*u,o.b*u)}i.needsUpdate=!0},c}function v2(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new go;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=y2(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=y2(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function y2(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?h:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new Ea(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);var b2=new sr,x2=new dn,S2=new K,C2=new K,w2=new K(0,1,0),T2=e=>new xd({roughness:.8,envMapIntensity:.7,...e}),E2=(e,t,n,r=0,i=0,a=0,o=0)=>{let s=new gc(e,t,n);return o&&s.rotateY(o),s.translate(r,i,a),s},e4=e=>e.index?e.toNonIndexed():e,t4=(e,t)=>{let n=new q(t),r=e.attributes.position.count,i=new Float32Array(r*3);for(let e=0;e<r;e++)n.toArray(i,e*3);return e.setAttribute(`color`,new Ea(i,3)),e},n4={value:0},r4=n4;function i4(e,t){let n=bv(t),r=[],i=[],a=[],o=[],s=[],c=[],l={oak:{n:36,cell:[1,0],w:2.3,R:[2.5,1.55,2.5],y:3.2},acacia:{n:26,cell:[0,0],w:2.7,R:[2.7,.62,2.7],y:3.5},pine:{n:24,cell:[1,0],w:2.1,R:[1.55,1.7,1.55],y:4.4},cypress:{n:46,cell:[1,0],w:1.45,R:[.42,2.9,.42],y:3.4},tamarisk:{n:22,cell:[0,1],w:2,R:[1.6,1.3,1.6],y:2.2},orchard:{n:16,cell:[0,0],w:1.7,R:[1.15,.85,1.15],y:1.8},bush:{n:11,cell:[0,1],w:1.15,R:[.65,.4,.65],y:.5},shrub:{n:5,cell:[0,1],w:.62,R:[.22,.13,.22],y:.2}}[e];for(let t=0;t<l.n;t++){let c=n()*6.283,u=Math.acos(1-2*n()),d=Math.cbrt(n())*.95,f=new K(Math.sin(u)*Math.cos(c)*l.R[0]*d,Math.cos(u)*l.R[1]*d,Math.sin(u)*Math.sin(c)*l.R[2]*d),p=l.w*(.75+n()*.5);e===`pine`&&(p*=X(1.25-f.y/l.R[1]*.5,.5,1.5)),e===`cypress`&&(p*=X(1-Math.abs(f.y+.8)/4.2,.35,1));let m=e===`acacia`?.9:.25,h=n()*6.283,g=(n()-.5)*(e===`acacia`?1.1:.9)+(e===`acacia`&&t%2?1.25:0),_=new dn().setFromEuler(new _r(g,h,(n()-.5)*.5,`YXZ`)),v=r.length/3,y=l.cell[0]*.5,b=l.cell[1]?0:.5;for(let[t,s]of[[0,0],[1,0],[1,1],[0,1]]){let c=new K((t-.5)*p,(s-.5)*p*(e===`cypress`?1.5:1),0).applyQuaternion(_).add(f);r.push(c.x,c.y+l.y,c.z);let u=c.clone().divide(new K(...l.R)).normalize().lerp(w2,m*.5).normalize();i.push(u.x,u.y,u.z),a.push(y+(n()<0?1-t:t)*.5,b+s*.5);let h=X(.62+.38*(c.y/l.R[1]*.6+.4)*(.6+.4*d),.4,1);o.push(h,h,h)}s.push(v,v+1,v+2,v,v+2,v+3)}let u=new go;if(u.setAttribute(`position`,new J(r,3)),u.setAttribute(`normal`,new J(i,3)),u.setAttribute(`uv`,new J(a,2)),u.setAttribute(`color`,new J(o,3)),u.setIndex(s),e!==`bush`&&e!==`shrub`){let t=l.y,r=(e,n,r,i)=>{let a=new yc(r*.5,r,t,6,3),o=a.attributes.position;for(let r=0;r<o.count;r++){let a=o.getY(r)/t+.5;o.setX(r,o.getX(r)+e*a*a*i),o.setZ(r,o.getZ(r)+n*a*a*i),o.setY(r,a*t-.2)}return a.computeVertexNormals(),a};if(e===`acacia`||e===`tamarisk`)for(let t=0;t<4;t++){let i=t*1.6+n();c.push(r(Math.cos(i),Math.sin(i),.13,e===`acacia`?1.5:.8))}else c.push(r(n()-.5,n()-.5,e===`pine`?.17:.11,.3))}return{leaf:u,trunk:c.length?v2(c):null}}function a4(e,t){let n=new ui,r=e.fields,i=Cy(),a=e.grid,o={},s=r.trees.length>1500?t.hi?400:t.grass>4e3?120:55:1e9;for(let e of r.trees)(s>300||r.at(r.asphalt,e.x,e.z)<s)&&(o[e.kind]||=[]).push(e);let c=T2({map:i,alphaTest:.34,side:2,vertexColors:!0,roughness:.95,envMapIntensity:.45});c.alphaToCoverage=!!t.msaa;let l=e=>{e.uniforms.wt=n4,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float wt;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
#ifdef USE_INSTANCING
 float ph=instanceMatrix[3].x*.21+instanceMatrix[3].z*.17; transformed.xz+=vec2(sin(wt*1.7+ph+position.y),cos(wt*1.3+ph*1.3+position.x))*.022*max(position.y,.0);
#endif`)};c.onBeforeCompile=e=>{l(e),e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
 normal=normalize(vNormal);`)};let u=T2({color:7035464,roughness:1}),d={oak:[.2,.3],acacia:[.17,.32],pine:[.27,.3],cypress:[.3,.3],tamarisk:[.19,.22],orchard:[.25,.4],bush:[.14,.2],shrub:[.12,.22]},f=new Cd({depthPacking:at,map:i,alphaTest:.42});for(let t in o)for(let r=0;r<2;r++){let i=o[t].filter((e,t)=>t%2===r);if(!i.length)continue;let{leaf:s,trunk:l}=i4(t,11+r*7+t.length),p=new ic(s,c,i.length),m=l&&new ic(l,u,i.length),h=new q;i.forEach((n,r)=>{let i=n.s*(t===`pine`&&e.id===`arad`?.95:1);x2.setFromAxisAngle(w2,n.rot),b2.compose(S2.set(n.x,a.sample(n.x,n.z)[0],n.z),x2,C2.set(i,i*(.9+n.tint*.25),i)),p.setMatrixAt(r,b2),m?.setMatrixAt(r,b2),h.setHSL(d[t][0]+(n.tint-.5)*.06,d[t][1],.62+n.tint*.2),p.setColorAt(r,h)}),p.castShadow=t!==`shrub`,p.receiveShadow=!0,p.customDepthMaterial=f,p.frustumCulled=!1,n.add(p),m&&(m.castShadow=!0,m.frustumCulled=!1,n.add(m))}let p=bv(77),m=[];{let e=e=>{let t=new sd(.95,.5);t.translate(0,.24,0),t.rotateY(e);let n=t.attributes.uv;for(let e=0;e<4;e++)n.setXY(e,.5+n.getX(e)*.5,n.getY(e)*.5);let r=t.attributes.normal;for(let e=0;e<4;e++)r.setXYZ(e,0,1,0);return t4(t,0xffffff)};m.push(e(0),e(1.05),e(2.1))}let h=t.grass,g=new ic(v2(m),c,h),_=new q,v=0,y=0;for(;v<h&&y++<h*14;){let t=Math.floor(p()*e.n),n=(p()<.5?-1:1)*(e.hw[t]+1.6+p()*p()*38),i=e.x[t]-e.tz[t]*n,o=e.z[t]+e.tx[t]*n;if(r.at(r.asphalt,i,o)<1.3||r.at(r.gravel,i,o)<.6||r.at(r.road,i,o)<.8||Math.sin(i*.13+Math.sin(o*.09)*2)+Math.sin(o*.17+i*.05)<p()*1.6-.5)continue;let s=.34+p()**2*.6;x2.setFromAxisAngle(w2,p()*6.28),b2.compose(S2.set(i,a.sample(i,o)[0]-.02,o),x2,C2.set(s,s*(.6+p()*.7),s)),g.setMatrixAt(v,b2),_.setHSL(.085+p()*.035,.22+p()*.16,.42+p()*.26),g.setColorAt(v++,_)}g.count=v,g.receiveShadow=!0,g.frustumCulled=!1,n.add(g);let b=new ad(.5,1),x=b.attributes.position;for(let e=0;e<x.count;e++){let t=1+.26*Math.sin(x.getX(e)*9+1)*Math.cos(x.getZ(e)*7)+.2*Math.sin(x.getY(e)*11);x.setXYZ(e,x.getX(e)*t,x.getY(e)*t*.62,x.getZ(e)*t)}b.computeVertexNormals();let S=e.open?t.rocks*4:t.rocks,C=new ic(b,T2({map:xy().rock.map,color:0xffffff,roughness:1}),S);for(y=v=0;v<S&&y++<S*20;){let t=r.x0+p()*r.nx,n=r.z0+p()*r.nz;if(r.at(r.asphalt,t,n)<7||r.at(r.gravel,t,n)<2||Math.abs(r.at(r.barrier,t,n))<1.4||r.at(r.road,t,n)<2)continue;let i=r.at(r.barrier,t,n)<0,o=e.open?.14+p()**5*2.6:.12+p()**3*(i?2.1:.4);x2.setFromEuler(new _r(p()*.6,p()*6.28,p()*.6)),b2.compose(S2.set(t,a.sample(t,n)[0]+o*.08,n),x2,C2.set(o*(1+p()*.5),o,o)),C.setMatrixAt(v,b2),_.setHSL(.085+p()*.03,.22,(.72+p()*.28)*(e.open?.8:1)),C.setColorAt(v++,_)}return C.count=v,C.castShadow=C.receiveShadow=!0,C.frustumCulled=!1,n.add(C),n}function o4(e){let t=Math.floor((e.nx-1)/2),n=Math.floor((e.nz-1)/2),r=e.barrier,i=(t,n)=>r[n*2*e.nx+t*2],a=new Map,o=e=>e.join(`,`),s=t=>{let[n,r,a]=t,o=i(n,r),s=o/(o-(a?i(n,r+1):i(n+1,r)));return[e.x0+(n+(a?0:s))*2,e.z0+(r+(a?s:0))*2]};for(let e=0;e<n;e++)for(let n=0;n<t;n++){let t=i(n,e)>0,r=i(n+1,e)>0,s=i(n+1,e+1)>0,c=i(n,e+1)>0,l=!!t|(r?2:0)|(s?4:0)|(c?8:0);if(!l||l===15)continue;let u=[n,e,0],d=[n+1,e,1],f=[n,e+1,0],p=[n,e,1],m=(e,t)=>a.set(o(e),[e,t]);({1:()=>m(u,p),2:()=>m(d,u),3:()=>m(d,p),4:()=>m(f,d),5:()=>{m(u,p),m(f,d)},6:()=>m(f,u),7:()=>m(f,p),8:()=>m(p,f),9:()=>m(u,f),10:()=>{m(d,u),m(p,f)},11:()=>m(d,f),12:()=>m(p,d),13:()=>m(u,d),14:()=>m(p,u)})[l]()}let c=[];for(;a.size;){let[e,t]=a.entries().next().value,n=[],r=e;for(;a.has(r);){let e=a.get(r);a.delete(r),n.push(s(e[0])),r=o(e[1])}if(n.length<40)continue;let i=n;for(let e=0;e<3;e++)i=i.map((e,t)=>{let n=i[(t+i.length-1)%i.length],r=i[(t+1)%i.length];return[(n[0]+2*e[0]+r[0])/4,(n[1]+2*e[1]+r[1])/4]});c.push(c4(i,2))}return c}var s4=(e,t)=>c4(e,t);function c4(e,t){let n=e.length,r=[0];for(let t=0;t<n;t++){let i=e[t],a=e[(t+1)%n];r.push(r[t]+Math.hypot(a[0]-i[0],a[1]-i[1]))}let i=r[n],a=Math.round(i/t),o=[],s=0;for(let t=0;t<a;t++){let c=t*i/a;for(;r[s+1]<c;)s++;let l=(c-r[s])/(r[s+1]-r[s]||1),u=e[s],d=e[(s+1)%n];o.push([u[0]+(d[0]-u[0])*l,u[1]+(d[1]-u[1])*l])}return o}var l4={nurburgring:[`NÜRBURGRING`,`NORDSCHLEIFE`,`EIFEL`],pezael:[`מסלול פצאל`,`PEZA'EL CIRCUIT`,`בקעת הירדן`],arad:[`מסלול מרוצים ערד`,`ARAD RACING TRACK`,`NEGEV`],motorcity:[`מוטור סיטי`,`MOTOR CITY`,`BEER SHEVA`],laguna:[`LAGUNA SECA`,`MONTEREY PENINSULA`,`CALIFORNIA`],akrabim:[`מעלה עקרבים`,`MA'ALE AKRABIM`,`כביש 227`]},u4=e=>e.layoutId===`gp`&&e.id===`nurburgring`?[`NÜRBURGRING`,`GRAND PRIX`,`EIFEL`]:l4[e.id];function d4(e){let t=u4(e),n=[[`#0f2a3f`,`#f6e7c8`],[`#d9481c`,`#fff6e6`],[`#f3ead7`,`#16202a`],[`#f2b705`,`#1b1b1b`]],r=[t[0],t[1],`MIDBAR GP`,t[2]];return Sy(1024,512,e=>{r.forEach((t,r)=>{let i=r*128;e.fillStyle=n[r][0],e.fillRect(0,i,1024,128),e.fillStyle=n[r][1],e.globalAlpha=.13;for(let t=0;t<9;t++)e.beginPath(),e.moveTo(t*130-60,i+128),e.lineTo(t*130+20,i),e.lineTo(t*130+50,i),e.lineTo(t*130-30,i+128),e.fill();e.globalAlpha=1,e.font=`800 ${t.length>15?74:88}px "Arial Hebrew","Arial Black",Arial,sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.direction=/[א-ת]/.test(t)?`rtl`:`ltr`,e.fillText(t,512,i+68)})})}function f4(e,t){if(e.data.look?.stage)return h4(e);let n=e.fields,r=e.grid,i=new ui,a=o4(n),o=[];for(let t of e.corners){if(t.radius>75)continue;let r=e.x[t.start],i=e.z[t.start],a=(t.start+2)%e.n,s=e.tx[a],c=e.tz[a];for(let e=0;e<90;e++)if(r+=s,i+=c,n.at(n.barrier,r,i)<.5){o.push([r,i,13+9*Math.min(1.4,t.angle)]);break}}let s=[[0,.36],[-.045,.43],[-0,.5],[-0,.56],[-.045,.63],[0,.7],[.03,.7]],c=[],l=[],u=[],d=[],f=[],p={P:[],U:[],N:[],I:[]},m=[];for(let t of a){let i=t.length,a=[],h=t.map(([e,t])=>r.sample(e,t)[0]);for(let e=0;e<i;e++){let r=t[(e+i-1)%i],o=t[(e+1)%i],s=o[0]-r[0],c=o[1]-r[1],l=Math.hypot(s,c)||1,u=c/l,d=-s/l;n.at(n.barrier,t[e][0]+u*2,t[e][1]+d*2)<n.at(n.barrier,t[e][0],t[e][1])&&(u=-u,d=-d),a.push([u,d,s/l,c/l])}let g=t.map(([e,t])=>o.some(n=>(n[0]-e)**2+(n[1]-t)**2<n[2]*n[2])),_=c.length/3,v=s.length;for(let e=0;e<=i;e++){let n=e%i,[r,o]=a[n];for(let[e,i]of s)c.push(t[n][0]-r*(.1+e),h[n]+i,t[n][1]-o*(.1+e)),(i-.53)*5,l.push(r,Math.cos(i*40)*.5,o);if(e<i)for(let t=0;t<v-1;t++){let n=_+e*v+t;u.push(n,n+1,n+v,n+1,n+v+1,n+v)}}for(let e=0;e<i;e+=2)d.push([t[e][0]-a[e][0]*.22,h[e],t[e][1]-a[e][1]*.22,Math.atan2(a[e][0],a[e][1])]);for(let e=0;e<i;e++)if(g[e])for(let n=0;n<3;n++){let r=n/3,o=(e+1)%i;f.push([Z(t[e][0],t[o][0],r)+a[e][0]*.36,Z(h[e],h[o],r),Z(t[e][1],t[o][1],r)+a[e][1]*.36,e])}for(let n=0;n<i;n+=2)if(!g[n]&&!g[(n+2)%i]){let r=Math.hypot(t[n][0]-e.x[0],t[n][1]-e.z[0]),o=n/2%14;(r<170?o<11:o<2)&&m.push([(t[n][0]+t[(n+1)%i][0])/2,h[n],(t[n][1]+t[(n+1)%i][1])/2,a[n],n/2|0])}{let e=p.P.length/3,n=0;for(let o=0;o<=i;o++){let s=o%i,c=t[s][0]-a[s][0]*2.2,l=t[s][1]-a[s][1]*2.2,u=r.sample(c,l)[0];if(p.P.push(c,u,l,c,u+2.3,l),p.U.push(n,0,n,2.3),p.N.push(a[s][0],0,a[s][1],a[s][0],0,a[s][1]),n+=2,o<i){let t=e+o*2;p.I.push(t,t+1,t+2,t+1,t+3,t+2)}}}}let h=new go;h.setAttribute(`position`,new J(c,3)),h.setAttribute(`normal`,new J(l,3)),h.setIndex(u);let g=new ys(h,T2({color:0xa9adae,metalness:.75,roughness:.46,side:2,envMapIntensity:1}));g.castShadow=g.receiveShadow=!0,i.add(g);let _=new ic(E2(.09,.78,.12,0,.34,0),T2({color:9146256,metalness:.6,roughness:.55}),d.length);d.forEach((e,t)=>{x2.setFromAxisAngle(w2,e[3]),b2.compose(S2.set(e[0],e[1],e[2]),x2,C2.set(1,1,1)),_.setMatrixAt(t,b2)}),_.castShadow=!0,_.frustumCulled=!1,i.add(_);let v=[];for(let e=0;e<4;e++)for(let[t,n]of[[.255,.01],[.32,.045],[.325,.15],[.255,.195]])v.push(new G(t,e*.205+n));v.push(new G(.12,.82));let y=new ic(new od(v,11),T2({color:0xffffff,roughness:.88}),Math.max(1,f.length)),b=new q,x=m4[e.id];f.forEach((e,t)=>{x2.setFromAxisAngle(w2,t*1.7),b2.compose(S2.set(e[0],e[1]-.03,e[2]),x2,C2.set(1,1,1)),y.setMatrixAt(t,b2);let n=Math.floor(t/9)%3;b.set(n===0?x:n===1?0xd8d4ca:1776412),y.setColorAt(t,b)}),y.count=f.length,y.castShadow=y.receiveShadow=!0,y.frustumCulled=!1,i.add(y);let S=p4(),C=new go;C.setAttribute(`position`,new J(p.P,3)),C.setAttribute(`normal`,new J(p.N,3)),C.setAttribute(`uv`,new J(p.U,2)),C.setIndex(p.I);let w=new ys(C,T2({map:S,transparent:!0,opacity:.55,side:2,metalness:.4,depthWrite:!1}));w.renderOrder=6,i.add(w);let T=d4(e),E=new go,D=[],O=[],k=[],A=[];for(let[e,t,n,i,a]of m){let t=1.88,o=D.length/3,s=1-(Math.floor(a/14)+(a%14>>1))%4*.25;a%2*.5;let c=a=>r.sample(e+i[2]*a*t,n+i[3]*a*t)[0],l=i[0]*i[3]-i[1]*i[2]>0?-1:1;for(let[r,a]of[[-1,.16],[1,.16],[1,.98],[-1,.98]])D.push(e+i[2]*r*t*l+i[0]*.1,c(r*l)+a,n+i[3]*r*t*l+i[1]*.1),O.push((r+1)/2,a>.5?s:s-.25),k.push(i[0],0,i[1]);A.push(o,o+1,o+2,o,o+2,o+3)}E.setAttribute(`position`,new J(D,3)),E.setAttribute(`uv`,new J(O,2)),E.setAttribute(`normal`,new J(k,3)),E.setIndex(A);let j=new ys(E,T2({map:T,roughness:.55,side:2}));return j.castShadow=j.receiveShadow=!0,i.add(j),i}function p4(){let t=Sy(256,256,e=>{e.clearRect(0,0,256,256),e.strokeStyle=`rgba(205,208,205,1)`,e.lineWidth=4.2;for(let t=-8;t<16;t++)e.beginPath(),e.moveTo(t*32,0),e.lineTo(t*32+256,256),e.stroke(),e.beginPath(),e.moveTo(t*32+256,0),e.lineTo(t*32,256),e.stroke()},{aniso:8});return t.wrapS=t.wrapT=e,t.repeat.set(1.6,1.6),t}var m4={nurburgring:0xc92a1f,pezael:1863587,arad:0xc92a1f,motorcity:1931861,laguna:0xc92a1f};function h4(e){let t=e.fields,n=e.grid,r=new ui,i=[],a=bv(227),o=(e,t)=>n.sample(e,t)[0],s=(e,t)=>i.every(n=>Math.abs(n[0]-e)>1.3||Math.abs(n[2]-t)>1.3||Math.hypot(n[0]-e,n[2]-t)>1.3);for(let n of[-1,1]){let r=0;for(let c=0;c<e.length;c+=.5){if(c<r)continue;let l=e.pointAt(c),u=e=>l.x-l.tz*e*n,d=e=>l.z+l.tx*e*n,f=e.hw[l.i]+.8;for(;f<12&&t.at(t.barrier,u(f),d(f))>-.25;)f+=.1;f>9||o(l.x,l.z)-o(u(f+5),d(f+5))<1.1||t.at(t.asphalt,u(f),d(f))<1.4||!s(u(f),d(f))||(i.push([u(f)+(a()-.5)*.12,o(u(f),d(f)),d(f)+(a()-.5)*.12,a()*6.28,a()]),r=c+2.6+(a()<.05?2.6:0))}}for(let[t,n]of[[0,-1],[e.n-1,1]])for(let r=-e.hw[t]-.8;r<=e.hw[t]+.8;r+=1.05){let s=e.x[t]-e.tz[t]*r+e.tx[t]*1.9*n,c=e.z[t]+e.tx[t]*r+e.tz[t]*1.9*n;i.push([s,o(s,c),c,a()*6.28,a()])}let c=new od([[0,.9],[.26,.9],[.292,.915],[.292,.895],[.283,.88],[.283,.62],[.296,.605],[.283,.59],[.283,.33],[.296,.315],[.283,.3],[.283,.03],[.292,.01],[.27,-.15]].map(e=>new G(e[0],e[1])).reverse(),16),l=Sy(256,256,e=>{let t=bv(9);e.fillStyle=`#e9e4d6`,e.fillRect(0,0,256,256),e.fillStyle=`#b5402c`,e.fillRect(0,92,256,62);for(let n=0;n<420;n++){let n=t()*256,r=1+t()*9,i=3+t()*44;e.fillStyle=`rgba(${96+t()*50|0},${52+t()*26|0},${26+t()*18|0},${.05+t()*.26})`,e.fillRect(n,t()*256,r,i)}e.fillStyle=`rgba(80,60,40,.35)`,e.fillRect(0,226,256,30)});c.computeBoundingBox();let u=c.attributes.position,d=c.attributes.uv;for(let e=0;e<u.count;e++)d.setY(e,X(u.getY(e)/.92,0,1));let f=new ic(c,T2({map:l,roughness:.78,metalness:.15}),i.length),p=new q;return i.forEach((e,t)=>{x2.setFromEuler(new _r((e[4]-.5)*.09,e[3],(e[4]*7%1-.5)*.09)),b2.compose(S2.set(e[0],e[1]-.02,e[2]),x2,C2.set(1,1,1)),f.setMatrixAt(t,b2);let n=e[4];p.setRGB(...n<.16?[.62,.42,.3]:n<.3?[.95,.82,.42]:[.98,.95,.9]).multiplyScalar(.82+n*13%1*.22),f.setColorAt(t,p)}),f.castShadow=f.receiveShadow=!0,f.frustumCulled=!1,r.add(f),r}function g4(t,n){let r=new ui,i=t.data,a=t.grid,o=(e,t)=>a.sample(e,t)[0],s=[],c=(e,t)=>s.push(t4(e.index?e.toNonIndexed():e,t)),l=u4(t),u=[];for(let e of t.open?[t.startS,t.finishS]:[0]){let n=t.pointAt(e),i=t.hw[n.i]+2.4,a=o(n.x,n.z),s=Math.atan2(-n.tx,-n.tz),d=(e,t)=>{e.rotateY(s),e.translate(n.x,a,n.z),c(e,t)};for(let e of[-1,1]){for(let[t,n]of[[-.25,-.25],[.25,-.25],[-.25,.25],[.25,.25]])d(E2(.07,6.6,.07,e*i+t,2.6,n),0xc9ccce);for(let t=0;t<9;t++)d(E2(.5,.045,.045,e*i,.2+t*.68,.25),0xb9bcbe),d(E2(.5,.045,.045,e*i,.2+t*.68,-.25),0xb9bcbe);d(E2(1.1,.5,1.1,e*i,-.05,0),9276036)}for(let[e,t]of[[5.2,-.25],[5.7,-.25],[5.2,.25],[5.7,.25]])d(E2(i*2+.6,.07,.07,0,e,t),0xc9ccce);let f=t.open&&e===t.finishS,p=Sy(2048,256,e=>{e.fillStyle=`#10212e`,e.fillRect(0,0,2048,256),e.fillStyle=`#e8481c`,e.fillRect(0,226,2048,30);for(let t=0;t<24;t++)for(let n=0;n<4;n++)e.fillStyle=t+n&1?`#fff`:`#111`,e.fillRect(t*26,n*26+10,26,26),e.fillRect(2022-t*26,n*26+10,26,26);e.fillStyle=`#10212e`,e.fillRect(420,0,1208,222),e.fillStyle=`#fff6e6`,e.textAlign=`center`,e.textBaseline=`middle`,e.direction=`rtl`,e.font=`800 104px "Arial Hebrew",Arial`,e.fillText(f?`סיום`:l[0],1024,74),e.direction=`ltr`,e.font=`700 64px Arial`,e.fillText(f?`FINISH`:l[1],1024,172)});for(let e of[1,-1]){let t=new ys(new sd(i*1.7,i*1.7/8),T2({map:p,roughness:.5}));t.position.set(n.x+n.tx*-.32*e,a+5.5,n.z+n.tz*-.32*e),t.rotation.y=s+(e>0?0:Math.PI),t.castShadow=!0,r.add(t)}if(!f)for(let e=0;e<5;e++){let t=(e-2)*.62,i=new ys(new vc(.2,20),new ts({color:2228995,toneMapped:!0}));i.position.set(n.x-n.tz*t-n.tx*.3,a+4.55,n.z+n.tx*t-n.tz*.3),i.rotation.y=s,u.push(i),r.add(i)}f||d(E2(3.5,.6,.18,0,4.55,0),789775)}r.userData.lamps=u;let d=t.speedProfile(l2.gt).v,f=T2({map:Sy(384,128,e=>{[`150`,`100`,`50`].forEach((t,n)=>{e.fillStyle=`#f7f5ee`,e.fillRect(n*128,0,128,128),e.fillStyle=`#c92a1f`;for(let t=0;t<3-n;t++)e.fillRect(n*128+10+t*14,88,9,30);e.fillStyle=`#141414`,e.font=`800 58px Arial`,e.textAlign=`center`,e.fillText(t,n*128+64,66)})}),roughness:.6});for(let e of t.open||t.names.length>20?[]:t.corners){let n=0;for(let r=0;r<75;r++)n=Math.max(n,d[t.w(e.start-r)]);if(n-d[e.apex]<14)continue;let i=-e.dir;[150,100,50].forEach((n,a)=>{let s=t.pointAt(t.s[e.start]-n+6),l=i*(t.hw[s.i]+3.2),u=s.x-s.tz*l,d=s.z+s.tx*l,p=t.fields;if(p.at(p.asphalt,u,d)<1||p.at(p.wall,u,d)<1)return;let m=new sd(.95,.95),h=m.attributes.uv;for(let e=0;e<4;e++)h.setX(e,(h.getX(e)+a)/3);let g=new ys(m,f);g.position.set(u,o(u,d)+.85,d),g.rotation.y=Math.atan2(-s.tx,-s.tz),g.castShadow=!0,r.add(g);let _=E2(.95,.95,.02,0,0,-.015,0);_.rotateY(g.rotation.y),_.translate(u,o(u,d)+.85,d),c(_,0xb9bcbd);let v=E2(.06,.5,.06,0,.22,0);v.translate(u,o(u,d),d),c(v,7829367)})}let p=T2({map:Sy(256,186,e=>{if(t.id===`nurburgring`)[`#16161a`,`#c8102e`,`#f2b705`].forEach((t,n)=>{e.fillStyle=t,e.fillRect(0,n*62,256,62)});else if(t.id===`laguna`){for(let t=0;t<13;t++)e.fillStyle=t&1?`#fbfbf8`:`#b22234`,e.fillRect(0,t*14.31,256,14.4);e.fillStyle=`#3c3b6e`,e.fillRect(0,0,104,100),e.fillStyle=`#fff`;for(let t=0;t<9;t++)for(let n=0;n<(t&1?5:6);n++)e.beginPath(),e.arc(9+n*17+(t&1?8.5:0),10+t*10,2.6,0,7),e.fill()}else{e.fillStyle=`#fbfbf8`,e.fillRect(0,0,256,186),e.fillStyle=`#1b4fb3`,e.fillRect(0,18,256,27),e.fillRect(0,141,256,27),e.strokeStyle=`#1b4fb3`,e.lineWidth=6;for(let t of[1,-1]){e.beginPath();for(let n=0;n<4;n++){let r=n*2.0944-t*Math.PI/2;e[n?`lineTo`:`moveTo`](128+Math.cos(r)*32,93+Math.sin(r)*32)}e.closePath(),e.stroke()}}}),side:2,roughness:.9});p.onBeforeCompile=e=>{e.uniforms.wt=n4,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float wt;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
 float f=uv.x; transformed.z+=sin(position.x*3.2-wt*6.+modelMatrix[3].x)*.17*f; transformed.y-=f*f*.18-sin(position.x*2.-wt*4.)*.04*f;`)};let m=new sd(1.7,1.2,14,3);m.translate(.85,0,0);for(let e=0;e<6;e++){let n=t.pointAt(t.startS-22+e*9),i=t.fields,a=0;for(let e of[1,-1]){let r=t.hw[n.i]+3;for(;r<60&&i.at(i.barrier,n.x-n.tz*r*e,n.z+n.tx*r*e)>-3.2;)r+=.5;r<60&&(!a||r<Math.abs(a))&&(a=r*e)}if(!a)continue;let s=n.x-n.tz*a,l=n.z+n.tx*a,u=o(s,l),d=new yc(.035,.055,7,8);d.translate(s,u+3.4,l),c(d,0xe8e8e4);let f=new ys(m,p);f.position.set(s,u+6.2,l),f.rotation.y=-.7,f.castShadow=!0,r.add(f)}let h=Sy(256,128,e=>{e.fillStyle=`#e9e6de`,e.fillRect(0,0,256,128),e.fillStyle=`rgba(0,0,0,.06)`;for(let t=0;t<64;t++)e.fillRect(t*4,0,1,128);e.fillStyle=`#26323b`;for(let t of[22,84,178])e.fillRect(t,34,40,34);e.fillStyle=`#4b4f52`,e.fillRect(134,34,30,92),e.fillStyle=`rgba(255,255,255,.25)`;for(let t of[22,84,178])e.fillRect(t,34,40,8)}),g=T2({map:h,roughness:.75});_4(t,n,r,c,o);for(let t of[...i.boxes,...(i.stands||[]).filter(e=>e.kind!==`stand`)]){let n=o(t.x,t.z),i=-t.rot*Math.PI/180,a=(e,r)=>{e.rotateY(i),e.translate(t.x,n,t.z),c(e,r)};if(t.kind===`canopy`){let e=Math.max(2,Math.round(t.d/5));for(let n=0;n<=e;n++)for(let r of[-1,1])a(E2(.1,t.h+1,.1,r*t.w/2,t.h/2-.5,-t.d/2+n*t.d/e),0xd5d5d0);a(E2(t.w+.6,.1,t.d+.6,0,t.h,0),0xe9dfc9);for(let n=0;n<e;n++)a(E2(t.w*.5,.75,1.6,0,.37,-t.d/2+(n+.5)*t.d/e),n&1?3233390:0xb9b1a2)}else if(t.kind===`tower`)a(E2(t.w*.5,t.h,t.d*.5,0,t.h/2,0),0xdcd8cd),a(E2(t.w*.72,1.7,t.d*.72,0,t.h+.7,0),2240827),a(E2(t.w*.9,.18,t.d*.9,0,t.h+1.65,0),0xe8481c);else if(t.kind===`red`){let e=Math.max(1,Math.round(t.w/6.2));for(let n=0;n<e;n++){let r=-t.w/2+(n+.5)*t.w/e;a(E2(t.w/e-.25,2.6,Math.min(t.d,2.5),r,1.2,0),[0xa8321f,2973051,0xc7c2b5][n%3])}}else{let o=new ys(new gc(t.w,t.h,t.d),g),s=o.geometry.attributes.uv;for(let e=0;e<8;e++)s.setX(e,s.getX(e)*t.d/7);for(let e=16;e<24;e++)s.setX(e,s.getX(e)*t.w/7);for(let e=8;e<16;e++)s.setXY(e,.01,.02);h.wrapS=e,o.position.set(t.x,n+t.h/2-.15,t.z),t.kind===`suite`&&a(E2(t.w-.1,5,t.d-.1,0,-2.6,0),0xb8b2a4),o.rotation.y=i,o.castShadow=o.receiveShadow=!0,r.add(o),a(E2(t.w+.5,.14,t.d+.5,0,t.h-.1,0),0xf3efe5);for(let e=0;e<t.w/7;e++)a(E2(1,.6,.8,-t.w/2+3+e*6,t.h+.25,0),0xb9bdbf)}}let _=[],v=bv(5),y=(e,n)=>a.contains(e,n,4)?o(e,n):t.midGrid?t.midGrid.bilinear(e,n):0;for(let e of t.tiled?[]:i.buildings){let n=0,r=0;for(let t of e.pts)n+=t[0]/e.pts.length,r+=t[1]/e.pts.length;if(a.contains(n,r,0)&&t.fields.at(t.fields.barrier,n,r)>-4)continue;let i=new nd(new vl(e.pts.map(e=>new G(e[0],-e[1]))),{depth:e.h+1.5,bevelEnabled:!1});i.rotateX(-Math.PI/2),i.translate(0,y(n,r)-1.5,0);let o=new q().setHSL(.09+v()*.03,.14+v()*.1,.62+v()*.2);_.push(t4(i.index?i.toNonIndexed():i,o))}if(_.length){let e=new ys(v2(_),T2({vertexColors:!0,roughness:.9}));r.add(e)}let b=new ys(v2(s.map(e=>(e.deleteAttribute(`uv`),e))),T2({vertexColors:!0,roughness:.62,metalness:.1}));b.castShadow=b.receiveShadow=!0,r.add(b);let x=new ic(v2([t4(e4(new _c(.17,.62,3,8).translate(0,1.12,0)),0xffffff),t4(e4(new _c(.13,.62,3,8).translate(0,.42,0)),3357252),t4(e4(new cd(.115,10,8).translate(0,1.68,0)),0xb98a66)]),T2({vertexColors:!0,roughness:.9}),90),S=new q,C=0,w=t.fields;for(let e=0;e<900&&C<90;e++){let e=t.pointAt(t.startS+v()*260-(t.open?40:170)),n=(v()<.5?-1:1)*(t.hw[e.i]+8+v()*40),r=e.x-e.tz*n,i=e.z+e.tx*n,a=w.at(w.barrier,r,i);if(a>-.9||a<-2.1)continue;let s=.92+v()*.16;x2.setFromAxisAngle(w2,Math.atan2(e.x-r,e.z-i)),b2.compose(S2.set(r,o(r,i),i),x2,C2.set(s,s,s)),x.setMatrixAt(C,b2),S.setHSL(v(),.5,.5),x.setColorAt(C++,S)}return x.count=C,x.castShadow=!0,x.frustumCulled=!1,r.add(x),r}function _4(e,t,n,r,i){let a=e.data,o=e.fields,s=bv(31),c=[];for(let n of a.stands||[])if(n.kind===`stand`){let a=-n.rot*Math.PI/180,l=Math.cos(a),u=Math.sin(a),d=(e,t)=>[n.x+e*l+t*u,n.z-e*u+t*l],f=o.at(o.asphalt,...d(0,n.d))<o.at(o.asphalt,...d(0,-n.d))?1:-1,p=Math.max(4,Math.round(n.d/1.05)),m=Math.max(i(...d(0,f*n.d/2)),i(...d(-n.w/2,f*n.d/2)),i(...d(n.w/2,f*n.d/2))),h=(e,t)=>{e.rotateY(a),e.translate(n.x,m,n.z),r(e,t)};for(let r=0;r<p;r++){let i=f*(n.d/2-(r+.5)*n.d/p),o=.5+r*.46;h(E2(n.w,o+.6,n.d/p,0,o/2-.3,i),r&1?0xa4a8aa:0xb0b4b5),h(E2(n.w,.06,.32,0,o+.42,i-f*.2),r%3?0x9ea4a8:0xc92a1f);for(let r=0;r<n.w/.62;r++)if(s()<(t.hi?.26:.1)*(e.tiled?.45:1)){let e=d(-n.w/2+r*.62+s()*.2,i-f*.1);c.push([e[0],m+o-.52,e[1],a+(f>0?0:Math.PI)])}}if(n.h>12){h(E2(n.w+1,.28,n.d+2,0,n.h,0),0xaeb3b6),h(E2(n.w,n.h,.4,0,n.h/2,-f*(n.d/2+.3)),0xc4c8ca);for(let e=0;e<=n.w/15;e++)h(E2(.4,n.h,.4,-n.w/2+Math.min(n.w,e*15),n.h/2,-f*n.d*.1),0xb4b9bc)}for(let e=0;e<=n.w/5;e++)for(let t=1;t<p;t+=3){let r=.5+t*.46+4;h(E2(.09,r,.09,-n.w/2+e*5,r/2-4,f*(n.d/2-(t+.5)*n.d/p)),9278102)}}if(c.length){let e=new ic(v2([t4(e4(new _c(.18,.42,2,6).translate(0,1.26,0)),0xffffff),t4(e4(new cd(.115,7,5).translate(0,1.72,0)),0xb98a66)]),T2({vertexColors:!0,roughness:.9}),c.length),t=new q;c.forEach((n,r)=>{x2.setFromAxisAngle(w2,n[3]),b2.compose(S2.set(n[0],n[1],n[2]),x2,C2.set(1,1,1)),e.setMatrixAt(r,b2),s()<.5?t.setHSL(.6,.06,.12+s()*.75):t.setHSL([0,.03,.09,.14,.58,.62,.35][Math.floor(s()*7)],.3+s()*.3,.25+s()*.35),e.setColorAt(r,t)}),e.frustumCulled=!1,n.add(e)}for(let t of a.bridges||[]){let[a,o]=t.a,[s,c]=t.b,l=(a+s)/2,u=(o+c)/2,d=Math.hypot(s-a,c-o),f=Math.atan2(-(c-o),s-a),p=e.nearest(l,u),m=(p>=0&&e.x[p]!==void 0?Math.max(i(e.x[p],e.z[p]),i(l,u)):i(l,u))+t.h,h=(e,t)=>{e.rotateY(f),e.translate(l,m,u),r(e,t)},g=t.kind===`road`;h(E2(d,g?.9:.3,t.w,0,.15,0),g?0xb9b4a8:7304827);for(let e of[-1,1])h(E2(d,g?.9:1.5,.12,0,g?1:1.05,e*t.w/2),t.c),g||(h(E2(d,.1,.14,0,1.85,e*t.w/2),0xe9e9e4),h(E2(d,.1,.14,0,.3,e*t.w/2),0xe9e9e4));for(let[e,n,r]of[[a,o,-1],[s,c,1]]){let a=m-(Math.min(i(e,n),m-1)-1.5);for(let e of[-1,1])h(E2(g?1.6:.5,a,g?1.6:.5,r*(d/2-.5),-a/2,e*(t.w/2-.4)),g?0xa9a498:8225928);if(!g)for(let e=0;e<Math.min(26,(a-1.5)/.3);e++)h(E2(.34,.07,1.5,r*(d/2+.2+e*.34),-.1-e*.3,0),9410202)}let _=Sy(1024,128,n=>{n.fillStyle=t.c,n.fillRect(0,0,1024,128),n.fillStyle=g?`#2b2b2b`:`#fff`,n.font=`800 84px "Arial Black",Arial`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(u4(e)[0],512,68)});for(let e of[-1,1]){let r=new ys(new sd(Math.min(d*.5,13),Math.min(d*.5,13)/8.6),T2({map:_,roughness:.6}));r.position.set(l+Math.sin(f)*e*(t.w/2+.09),m+1.05,u+Math.cos(f)*e*(t.w/2+.09)),r.rotation.y=f+(e>0?0:Math.PI),n.add(r)}}}var v4=new sr,y4=new dn,b4=new K,x4=new K,S4=new K(0,1,0),C4=new q,w4=(e,t)=>{let n=Math.imul(e,374761393)+Math.imul(t,668265263)|0;return(((n=Math.imul(n^n>>>13,0x4bf19f61))^n>>>16)>>>0)/4294967296},T4=(e,t,n,r)=>e.setAttribute(t,new Ea(n instanceof Float32Array?n:new Float32Array(n),r)),E4=(e,t)=>{let n=new go;for(let[t,r,i]of e)T4(n,t,r,i);return n.setIndex(t),n},e3=19,t3=class{constructor(e,t,n,r=!0){let i=this.mesh=new ic(e,t,n);i.instanceMatrix.setUsage(ft),i.instanceColor=new Cs(new Float32Array(n*3).fill(1),3),i.instanceColor.setUsage(ft),i.count=0,i.frustumCulled=!1,i.castShadow=r,i.receiveShadow=!0,this.cap=n,this.n=0}begin(){this.n=0}put(e,t=0,n=e.length/e3){let r=this.mesh.instanceMatrix.array,i=this.mesh.instanceColor.array;for(let a=t;a<n&&this.n<this.cap;a++){let t=a*e3,n=this.n++;for(let i=0;i<16;i++)r[n*16+i]=e[t+i];i[n*3]=e[t+16],i[n*3+1]=e[t+17],i[n*3+2]=e[t+18]}}end(){let e=this.mesh,t=(e,t)=>{e.clearUpdateRanges(),e.addUpdateRange(0,this.n*t),e.needsUpdate=!0};e.count=this.n,e.visible=this.n>0,this.n&&(t(e.instanceMatrix,16),t(e.instanceColor,3))}},n3=(e,t,n,r,i,a,o,s,c)=>{y4.setFromAxisAngle(S4,i),v4.compose(b4.set(t,n,r),y4,x4.set(a,o,s)),e.push(...v4.elements,c.r,c.g,c.b)};function r3(){return Sy(1536,1024,e=>{let t=bv(411);e.clearRect(0,0,1536,1024);let n=(t,n,r)=>{e.save(),e.beginPath(),e.rect(t*512,n*512,512,512),e.clip(),e.translate(t*512,n*512),r(),e.restore()},r=(n,r,i,a,o,s,c)=>{e.save(),e.translate(n,r),e.rotate(t()*6.28),e.fillStyle=`hsl(${o},${s}%,${c}%)`,e.beginPath(),e.ellipse(0,0,i,a,0,0,6.29),e.fill(),e.restore()};n(0,0,()=>{e.fillStyle=`#4a3b2c`,e.fillRect(252,40,8,472),e.lineCap=`round`;for(let n=0;n<62;n++){let r=n/61,i=14+r*440,a=8+148*r**.82*(.86+t()*.28);for(let n of[-1,1])for(let r=0;r<2;r++){let r=a*(.72+t()*.32),o=Math.max(4,r/5|0);for(let a=0;a<=o;a++){let s=a/o,c=256+n*s*r,l=i+s*r*.2+s*s*12+t()*4,u=7+13*(1-s*.5);for(let r=0;r<5;r++)e.strokeStyle=`hsl(${112+t()*34},${20+t()*16}%,${11+t()*10+s*9}%)`,e.lineWidth=2,e.beginPath(),e.moveTo(c,l),e.lineTo(c+n*(t()*12-3),l+3+t()*u),e.stroke()}}}}),n(1,0,()=>{e.strokeStyle=`#5b5046`,e.lineCap=`round`;let n=[],i=(r,a,o,s,c)=>{if(c<1.1){n.push([r,a]);return}let l=r+Math.cos(o)*s,u=a+Math.sin(o)*s;e.lineWidth=c,e.beginPath(),e.moveTo(r,a),e.lineTo(l,u),e.stroke(),c<5&&n.push([l,u]);for(let e=0;e<2+(t()<.45);e++)i(l,u,o+(t()-.5)*1.35,s*(.68+t()*.2),c*.66)};i(256,512,-1.57,104,17);let a=n.map(([e,n])=>[e+(t()-.5)*26,n+(t()-.5)*26,12+t()*20]);for(let e=0;e<70;e++){let e=t()*6.28,n=Math.sqrt(t());a.push([256+Math.cos(e)*n*140,200+Math.sin(e)*n*150,12+t()*22])}a.sort((e,n)=>n[1]-e[1]+(t()-.5)*60);for(let[e,n,i]of a){let a=t()*7,o=24+i*2.2;for(let s=0;s<o;s++){let o=t()*6.28,s=Math.sqrt(t())*i*(t()<.1?1.5:1),c=e+Math.cos(o)*s,l=n+Math.sin(o)*s*.6;l>440||((c-256)/218)**2+((l-222)/206)**2>.8+t()*.2||r(c,l,1.7,3.6,76+t()*24,24+t()*16,10+a+t()*9+(1-(l-n+i)/(2*i))*8+(1-l/420)*5)}}}),n(2,0,()=>{for(let n=0;n<300;n++){let n=(t()+t()+t())/3,r=512*(.1+n*.8),i=512*(.3+t()*.66)*(1-Math.abs(n-.5)*.9),a=(r/512-.5)*420+(t()-.5)*200;e.strokeStyle=`hsl(${62+t()*32},${26+t()*20}%,${17+t()*24}%)`;let o=r+a*.55,s=512-i,c=2.6+t()*3;e.fillStyle=e.strokeStyle,e.beginPath(),e.moveTo(r-c,512),e.quadraticCurveTo(r+a*.12-c*.7,512-i*.6,o,s),e.quadraticCurveTo(r+a*.12+c*.7,512-i*.6,r+c,512),e.fill()}}),n(0,1,()=>{e.lineCap=`round`;let n=(n,r,i,a,o)=>{e.strokeStyle=`#43372a`,e.lineWidth=o,e.beginPath(),e.moveTo(n,r),e.lineTo(n+Math.cos(i)*a,r+Math.sin(i)*a),e.stroke();let s=a/2.6;for(let o=0;o<s;o++){let c=o/s,l=n+Math.cos(i)*a*c,u=r+Math.sin(i)*a*c;for(let n of[-1,1]){if(t()<.16)continue;let r=i+n*(.55+t()*.7),a=(9+t()*11)*(1.1-c*.5);e.strokeStyle=`hsl(${92+t()*34},${18+t()*16}%,${12+t()*17+c*5}%)`,e.lineWidth=1.9,e.beginPath(),e.moveTo(l,u),e.lineTo(l+Math.cos(r)*a,u+Math.sin(r)*a),e.stroke()}}};for(let e=0;e<12;e++)for(let r of[-1,1]){let i=205*(1-e/13)*(.72+t()*.4),a=478-e*37+t()*14,o=-1.57+r*(1.05+t()*.25),s=256+Math.cos(o)*i*.5,c=a+Math.sin(o)*i*.5;n(256,a,o,i,3),n(s,c,o-r*.6,i*.42,2),n(s,c,o+r*.5,i*.36,2)}n(256,500,-1.57,450,5)}),n(1,1,()=>{let n=[];for(let r=0;r<15;r++){let i=r*.419+t()*.35,a=120+t()*120,o=256,s=256,c=i;for(let r=0;r<9;r++){let i=o+Math.cos(c)*a/9,l=s+Math.sin(c)*a/9;e.strokeStyle=`#4c4136`,e.lineWidth=3.4-r*.3,e.beginPath(),e.moveTo(o,s),e.lineTo(i,l),e.stroke(),o=i,s=l,c+=(t()-.5)*.5,r>1&&n.push([o,s,15+t()*17])}}for(let[e,i,a]of n){let n=t()*6;for(let o=0;o<11;o++){let o=t()*6.28,s=Math.sqrt(t())*a*1.25;r(e+Math.cos(o)*s,i+Math.sin(o)*s,4,8.4,74+t()*24,24+t()*18,14+n+t()*13+(1-i/512)*7)}}}),n(2,1,()=>{for(let e=0;e<62;e++){let e=t()*6.28,n=Math.sqrt(t())*196,i=256+Math.cos(e)*n,a=270+Math.sin(e)*n*.85,o=t()*7;for(let e=0;e<24;e++){let e=t()*6.28,n=Math.sqrt(t())*38,s=a+Math.sin(e)*n;r(i+Math.cos(e)*n,s,3,6.6,70+t()*32,22+t()*18,12+o+t()*13+(1-s/512)*8)}}})},{aniso:4})}var i3=(e,t,n,r)=>[(e+.004+n*.992)/3,(1-t+.004+r*.992)/2];function a3(e,t,n){let r=[],i=[],a=[],o=[],s=[];for(let c=0;c<3;c++){let l=c*Math.PI/3+.2,u=Math.cos(l),d=Math.sin(l),f=r.length/3;for(let[s,c]of[[0,0],[1,0],[1,1],[0,1]]){let l=(s-.5)*t;r.push(l*u,c*n-.3,l*d);let f=Math.hypot(l*.12,.7,.4);i.push(l*u*.12/f,(.35+.5*c)/f,l*d*.12/f),a.push(...i3(e,0,s,c));let p=.62+.38*c;o.push(p,p,p)}s.push(f,f+1,f+2,f,f+2,f+3)}return E4([[`position`,r,3],[`normal`,i,3],[`uv`,a,2],[`color`,o,3]],s)}function o3(e,t){let n=bv(t),r=[],i=[],a=[],o=[],s=[],c=e===`spruce`,l=e===`bush`,u=c?104:l?15:104,d=Array.from({length:9},(e,t)=>{let r=t*2.4+n(),i=Math.acos(1-2*(t+.5)/9);return[Math.sin(i)*Math.cos(r)*2.7,Math.cos(i)*3.9,Math.sin(i)*Math.sin(r)*2.7,1.7+n()*1.2]}),f=c?[0,1]:l?[2,1]:[1,1],p=(e,t,n,l,u,d)=>{let p=r.length/3;for(let[s,p]of[[0,0],[1,0],[1,1],[0,1]]){let m=new K((s-.5)*n,(c?p:p-.5)*l,0).applyQuaternion(t).add(e);r.push(m.x,m.y,m.z);let h=new K(m.x,d,m.z).normalize();i.push(h.x,h.y,h.z),a.push(...i3(...f,s,p));let g=X(u+(p-.5)*.16,.34,1);o.push(g,g,g)}s.push(p,p+1,p+2,p,p+2,p+3)};for(let e=0;e<u;e++){let t=e*2.399+n()*.5;if(c){let r=(e+.5)/u,i=1.9+17.4*r**.92,a=3.5*(1-r)**.8+.35,o=new dn().setFromEuler(new _r(Math.PI/2+.22+n()*.5,0,0)).premultiply(new dn().setFromAxisAngle(S4,t));o.multiply(new dn().setFromAxisAngle(new K(0,1,0),(n()-.5)*1.5)),p(new K(0,i,0),o,a*1.15,a*1.12,.5+.45*r,.55*a)}else{let r=Math.acos(1-2*n()),i=Math.cbrt(n())*.95,a=l?[1.3,.95,1.3]:[4.6,5.6,4.6],o=new K(Math.sin(r)*Math.cos(t)*a[0]*i,Math.cos(r)*a[1]*i,Math.sin(r)*Math.sin(t)*a[2]*i),s=(l?1.7:3.1)*(.7+n()*.6);if(!l){let i=d[e%9],a=.55+.5*n();o.set(i[0]+Math.sin(r)*Math.cos(t)*i[3]*a,i[1]+Math.cos(r)*i[3]*a,i[2]+Math.sin(r)*Math.sin(t)*i[3]*a)}let c=l?1.05:12.4;p(new K(o.x,o.y+c,o.z),new dn().setFromEuler(new _r((n()-.5)*1.1,n()*6.28,(n()-.5)*.6,`YXZ`)),s,s,.5+.42*(o.y/a[1]*.5+.5)*(.55+.45*i),(o.y/a[1]+1)*a[0]*.6)}}c&&p(new K(0,17.4,0),new dn,1.1,2.9,.95,1);let m=E4([[`position`,r,3],[`normal`,i,3],[`uv`,a,2],[`color`,o,3]],s);if(l)return{leaf:m};let h=(e,t,n,r=0,i=0,a=0,o=0,s=-.4)=>{let c=new yc(n,t,e,7,2),l=c.attributes.position;for(let t=0;t<l.count;t++){let n=l.getY(t)/e+.5;l.setXYZ(t,l.getX(t)+r+a*n,s+n*e,l.getZ(t)+i+o*n)}return c.computeVertexNormals(),c};return{leaf:m,trunk:v2(c?[h(18,.24,.04)]:[h(10.5,.27,.17),h(6,.13,.05,0,0,2.4,1,7),h(6,.13,.05,0,0,-2,1.6,7.6),h(6,.12,.05,0,0,.4,-2.4,8)])}}var s3=class{constructor(e,t,n,r,i,a){this.track=e,this.q=t,this.mat=n,this.group=new ui,this.map=e.grid.map;let o=this.map.count,s=t.hi,c=t.grass<4e3;this.R={tree:s?720:c?240:420,close:s?95:c?0:42,grass:s?78:52,post:s?230:130,tyre:s?420:240,fine:s?260:150,mid:s?720:480},this.idx={},this.tiles=Array.from({length:o},(e,t)=>({k:t,o:this.map.origin(t),geo:[null,null,null],lod:-1,trees:null,grass:null,post:null,tyre:null,near:null,far:null,mesh:null,wood:null}));for(let e of this.tiles)e.geo[2]=this.#t(e.k,4),e.mesh=new ys(e.geo[2],n),e.mesh.receiveShadow=!0,e.mesh.matrixAutoUpdate=!1,e.lod=2,this.group.add(e.mesh);this.#r(),this.#n(r,i,a),this.#l(),this.at=null}#e(e){if(this.idx[e])return this.idx[e];let t=[],n=e+1;for(let r=0;r<e;r++)for(let i=0;i<e;i++){let e=r*n+i;i+r&1?t.push(e,e+n,e+1,e+1,e+n,e+n+1):t.push(e,e+n,e+n+1,e,e+n+1,e+1)}let r=[];for(let e=0;e<n;e++)r.push(e);for(let t=1;t<n;t++)r.push(t*n+e);for(let t=e-1;t>=0;t--)r.push(e*n+t);for(let t=e-1;t>0;t--)r.push(t*n);return r.forEach((e,i)=>{let a=(i+1)%r.length,o=n*n+i;t.push(e,r[a],o,r[a],n*n+a,o)}),this.idx[e]={index:new Ea(new Uint16Array(t),1),rim:r}}#t(e,t){let n=this.track.grid,r=this.track.fields,i=this.track,a=this.map,o=a.T/t,s=o+1,{index:c,rim:l}=this.#e(o),u=s*s+l.length,d=new Float32Array(u*3),f=new Float32Array(u*3),p=new Float32Array(u*4),[m,h]=a.origin(e),g=e%a.atlas,_=e/a.atlas|0;for(let e=0;e<s;e++)for(let c=0;c<s;c++){let l=e*s+c,u=m+c*t*a.step,v=h+e*t*a.step,y=n.sample(u-(c===o?1e-6:0),v-(e===o?1e-6:0)),b=y[0],x=1/Math.hypot(y[1],1,y[2]);if(f[l*3]=-y[1]*x,f[l*3+1]=x,f[l*3+2]=-y[2]*x,r.at(r.asphalt,u,v)<(t===1?-.9:t===2?.8:4)){let e=i.nearest(u,v);Math.hypot(i.x[e]-u,i.z[e]-v)<i.hw[e]+(t===1?-1:t===2?.8:4)&&(b-=t===1?.11:t===2?.3:.9)}d[l*3]=u,d[l*3+1]=b,d[l*3+2]=v,p[l*4]=c/o,p[l*4+1]=e/o,p[l*4+2]=g,p[l*4+3]=_}l.forEach((e,t)=>{let n=s*s+t;for(let t=0;t<3;t++)d[n*3+t]=d[e*3+t],f[n*3+t]=f[e*3+t];for(let t=0;t<4;t++)p[n*4+t]=p[e*4+t];d[n*3+1]-=3});let v=new go;return T4(v,`position`,d,3),T4(v,`normal`,f,3),T4(v,`aT`,p,4),v.setIndex(c),v.computeBoundingSphere(),v}#n(e,t,n){let r=new Tv(e,t),i=this.map,a=r.nx,o=r.h,s=s2(this.track,n,.03);s.side=2,this.midMat=s;let c=this.midGroup=new ui,l=(e,t)=>i.find(e,t)>=0,u=(e,t,n)=>{for(let r=t-n;r<=t+512+n;r+=128)for(let t=e-n;t<=e+512+n;t+=128)if(l(t+1,r+1))return!0;return!1};for(let e=0;e<a-1;e+=32)for(let t=0;t<a-1;t+=32){let n=r.x0+t*r.step,i=r.z0+e*r.step,d=u(n,i,0)?1:u(n,i,512)?2:4,f=[],p=[],m=[],h=[],g=new Map,_=(e,t,n=0)=>{let i=(t*a+e)*2+ +!!n;if(g.has(i))return g.get(i);let s=t*a+e,c=o[t*a+Math.max(0,e-1)],l=o[t*a+Math.min(a-1,e+1)],u=o[Math.max(0,t-1)*a+e],d=o[Math.min(r.nz-1,t+1)*a+e],h=(l-c)/(2*r.step),_=(d-u)/(2*r.step),v=1/Math.hypot(h,1,_);return f.push(r.x0+e*r.step,o[s]-n,r.z0+t*r.step),p.push(-h*v,v,-_*v),m.push(e/(a-1),1-t/(r.nz-1)),g.set(i,f.length/3-1),f.length/3-1},v=(e,t,n,r,i)=>{let a=_(e,t),o=_(n,r),s=_(e,t,i),c=_(n,r,i);h.push(a,o,s,o,c,s)};for(let n=e;n<e+32;n+=d)for(let i=t;i<t+32;i+=d){let o=r.x0+i*r.step,s=r.z0+n*r.step,c=d*r.step;d===1&&l(o+8,s+8)||(h.push(_(i,n),_(i,n+d),_(i+d,n),_(i+d,n),_(i,n+d),_(i+d,n+d)),d===1&&(l(o-8,s+8)&&v(i,n,i,n+1,32),l(o+c+8,s+8)&&v(i+1,n,i+1,n+1,32),l(o+8,s-8)&&v(i,n,i+1,n,32),l(o+8,s+c+8)&&v(i,n+1,i+1,n+1,32)),i===t&&i&&v(i,n,i,n+d,14),i+d===t+32&&i+d<a-1&&v(i+d,n,i+d,n+d,14),n===e&&n&&v(i,n,i+d,n,14),n+d===e+32&&n+d<r.nz-1&&v(i,n+d,i+d,n+d,14))}if(!h.length)continue;let y=E4([[`position`,f,3],[`normal`,p,3],[`uv`,m,2]],h);y.computeBoundingSphere();let b=new ys(y,s);b.matrixAutoUpdate=!1,c.add(b)}this.group.add(c)}#r(){let e=r3(),t=T2({map:e,alphaTest:.4,side:2,vertexColors:!0,roughness:.95,envMapIntensity:.5});t.alphaToCoverage=!!this.q.msaa,t.onBeforeCompile=e=>{e.uniforms.wt=r4,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float wt;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
#ifdef USE_INSTANCING
 float ph=instanceMatrix[3].x*.21+instanceMatrix[3].z*.17; transformed.xz+=vec2(sin(wt*1.1+ph+position.y*.2),cos(wt*.9+ph*1.3+position.x*.3))*.0009*position.y*position.y;
#endif`),e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`#include <map_fragment>
 { vec2 a=dFdx(vMapUv)*vec2(1536.,1024.), b=dFdy(vMapUv)*vec2(1536.,1024.); diffuseColor.a*=1.+.1*max(0.,.5*log2(max(dot(a,a),dot(b,b)))); }`).replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
 normal=normalize(vNormal);`)};let n=new Cd({depthPacking:at,map:e,alphaTest:.42}),r=T2({color:6116168,roughness:1}),i=this.q.hi;this.pools={};let a=(e,r,i,a,o=!0)=>{let s=this.pools[e]=new t3(r,i,a,o);i===t&&(s.mesh.customDepthMaterial=n),this.group.add(s.mesh)},o=i?16e3:5200;for(let[e,n,i,s]of[[`spruce`,0,20.4,20.4],[`beech`,1,20,20]])if(a(e,a3(n,i*(e===`spruce`?.58:1),s),t,o),this.R.close){let n=o3(e,e.length*31);a(e+`N`,n.leaf,t,900),a(e+`T`,n.trunk,r,900)}a(`bush`,o3(`bush`,5).leaf,t,i?5e3:2200),a(`grass`,v2([0,1.05,2.1].map(e=>{let t=new sd(.95,.6);t.translate(0,.29,0),t.rotateY(e);let n=t.attributes.uv,r=t.attributes.normal;for(let e=0;e<4;e++)n.setXY(e,...i3(2,0,n.getX(e),n.getY(e))),r.setXYZ(e,0,1,0);return t4(t,0xffffff)})),t,i?15e3:this.q.grass>4e3?5200:1500,!1);let s=this.woodMat=T2({vertexColors:!0,roughness:1,envMapIntensity:.35,side:2});s.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vW;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vW=position;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vW; ${Ty.grade}`).replace(`#include <color_fragment>`,`#include <color_fragment>
 float wd=length(vViewPosition), wf=smoothstep(200.,900.,wd); vec3 dN=normalize(cross(dFdx(vW),dFdy(vW))); float up=smoothstep(.25,.7,abs(dN.y)); float a=vn(vW.xz*.34)*.6+vn(vW.xz*.9+3.)*.4, b=vn(vec2((vW.x+vW.z)*.9,vW.y*.22))*.55+vn(vec2((vW.x-vW.z)*1.7,vW.y*.6))*.45; diffuseColor.rgb*=mix(.1+1.9*pow(mix(b,a,up),1.4),1.,wf*.4);`)};for(let e of this.tiles)e.far=this.#a(e.k,2),e.far&&(e.wood=new ys(e.far,s),e.wood.matrixAutoUpdate=!1,e.wood.castShadow=!0,e.wood.receiveShadow=!0,this.group.add(e.wood))}#i(e,t){let n=this.track.fields;if(n.at(n.barrier,e,t)>-15.5)return!1;for(let[r,i]of[[9,0],[-9,0],[0,9],[0,-9]])if(n.canopyAt(e+r,t+i)<6&&this.map.find(e+r,t+i)>=0)return!1;return!0}#a(e,t){let n=this.track.fields,r=this.track.grid,i=this.map,a=32/t,o=4*t,[s,c]=i.origin(e),l=[],u=[],d=[],f=[],p=a+2,m=new Float32Array(p*p),h=new Uint8Array(p*p);for(let e=0;e<p;e++)for(let r=0;r<p;r++){let a=s+(r-.5)*o,l=c+(e-.5)*o,u=0;if(i.find(a,l)<0)u=-1;else if(t===1){let e=n.canopyAt(a,l);u=e>6&&this.#i(a,l)?e:0}else{let e=0,t=0;for(let[r,i]of[[-2,-2],[2,-2],[-2,2],[2,2]]){let o=n.canopyAt(a+r,l+i);o>4&&(e+=o,t++)}u=t>1?e/t:0}if(m[e*p+r]=u,u>0){let t=i.find(a,l),o=i.list[t];h[e*p+r]=n.canopy[t*1024+Math.min(31,(l-o[1]*128)/4|0)*32+Math.min(31,(a-o[0]*128)/4|0)]>>7}}let g=Math.round(s/o),_=Math.round(c/o),v=new Map,y=!1,b=(e,t,n,r,i,a,o,s)=>{let c=w4(Math.round(e),Math.round(n));return C4.setHSL(h[s]?.34:.29,h[s]?.3:.4,(h[s]?.062:.092)*(.8+.4*c)).multiplyScalar(o),l.push(e,t,n),u.push(r,i,a),d.push(C4.r,C4.g,C4.b),l.length/3-1},x=(e,n)=>{let i=n*64+e;if(v.has(i))return v.get(i);let l=0,u=0;for(let[t,r]of[[0,0],[1,0],[0,1],[1,1]]){let i=m[(n+r)*p+e+t];i>0&&(l+=i,u++)}let d=w4(g+e,_+n),f=w4(_+n+77,g+e),h=w4(g+e+31,_+n+13),y=e===0||n===0||e===a||n===a,b=s+e*o+(y?0:(d-.5)*o*.6),x=c+n*o+(y?0:(f-.5)*o*.6),S=r.sample(X(b,s,s+127.99),X(x,c,c+127.99))[0],C={x:b,z:x,y:S,h:S+l/Math.max(1,u)*(t===1?.52:.8)*(.9+.2*h),r1:d,r2:f};return v.set(i,C),C};for(let e=0;e<a;e++)for(let t=0;t<a;t++){let n=(e+1)*p+t+1;if(!(m[n]>0))continue;y=!0;let r=x(t,e),i=x(t+1,e),a=x(t,e+1),o=x(t+1,e+1),s=e=>{let t=(e.r1-.5)*.9,r=(e.r2-.5)*.9,i=1/Math.hypot(t,1,r);return b(e.x,e.h,e.z,t*i,i,r*i,1,n)},c=s(r),l=s(i),u=s(a),d=s(o);f.push(c,u,l,l,u,d);for(let[e,t,s,c]of[[-1,0,r,a],[1,0,o,i],[0,-1,i,r],[0,1,a,o]]){if(m[n+t*p+e]!==0)continue;let r=b(s.x,s.h,s.z,e,.25,t,.4,n),i=b(c.x,c.h,c.z,e,.25,t,.4,n),a=b(s.x,s.y-1,s.z,e,.1,t,.16,n),o=b(c.x,c.y-1,c.z,e,.1,t,.16,n);f.push(r,i,a,i,o,a)}}if(!y)return null;let S=E4([[`position`,l,3],[`normal`,u,3],[`color`,d,3]],f);return S.computeBoundingSphere(),S}#o(e){let t=this.track.fields,n=this.track.grid,r=bv(e.k*7919+3),i={spruce:[],beech:[],bush:[]},[a,o]=e.o;for(let s=0;s<32;s++)for(let c=0;c<32;c++){let l=t.canopy[e.k*1024+s*32+c],u=(l&127)/3;if(u<2.4)continue;let d=a+c*4+2,f=o+s*4+2,p=u>15?.5:u>8?.68:.85,m=r(),h=d+(r()-.5)*3.8,g=f+(r()-.5)*3.8,_=r(),v=r(),y=r();if(m>p||u>6&&y>(this.q.hi?.2:.06)&&this.#i(d,f)&&this.#i(d+8,f)&&this.#i(d-8,f)&&this.#i(d,f+8)&&this.#i(d,f-8))continue;let b=t.at(t.barrier,h,g);if(b>-1.1||t.at(t.asphalt,h,g)<3||t.at(t.gravel,h,g)<1.2||t.at(t.road,h,g)<1.4)continue;let x=n.sample(h,g)[0];if(u<5.5){let e=u/2.1*(.75+_*.4),t=e*(.62+y*.3);if(b>-.4-t*1.7)continue;C4.setHSL(.2+v*.1,.12+y*.1,.62+v*.26),n3(i.bush,h,x-.1,g,_*6.28,t,e,t,C4);continue}let S=l>>7!=+(_<.1),C=u/19.2*(.86+_*.3),w=C*(S?.85+v*.35:.82+v*.42);C4.setHSL(S?.26:.19+v*.1,.1+y*.12,S?.55+v*.24:.62+v*.3),n3(i[S?`spruce`:`beech`],h,x-.1,g,_*6.28,w,C,w,C4)}e.trees=Object.fromEntries(Object.entries(i).map(([e,t])=>[e,new Float32Array(t)]))}#s(e){let t=this.track.fields,n=this.track.grid,r=bv(e.k*104729+9),i=[],[a,o]=e.o,s=this.q.hi?8500:this.q.grass>4e3?2600:600,c=0,l=0;for(;l<s&&c++<s*9;){let e=a+r()*128,s=o+r()*128,c=t.at(t.barrier,e,s);if(c<-5||t.at(t.asphalt,e,s)<.5||t.at(t.gravel,e,s)<.5)continue;let u=Math.sin(e*.13+Math.sin(s*.09)*2)+Math.sin(s*.17+e*.05),d=Math.abs(c)<.9;if(c>5&&r()<.55||!d&&u<r()*2.4-1.6)continue;let f=(d?.5:.3)+r()**2*(d?.7:.35);C4.setHSL(.16+r()*.08,.1+r()*.14,.5+r()*.32),n3(i,e,n.sample(e,s)[0]-.03,s,r()*6.28,f*1.25,f*(d?.7+r()*.6:.4+r()*.4),f*1.25,C4),l++}e.grass=new Float32Array(i)}#c(){let e=this.map,t=this.track.fields.barrier,n=e.T+1,r=new Map,i=e=>(e[1]+4096)*32768+(e[0]+4096)*2+e[2],a=new Map,o=t=>{let[n,r]=a.get(i(t)),o=n/(n-r);return[(t[0]+(t[2]?0:o))*e.step,(t[1]+(t[2]?o:0))*e.step]};for(let o=0;o<e.count;o++){let s=e.list[o][0]*e.T,c=e.list[o][1]*e.T,l=o*n*n;for(let o=0;o<e.T;o++)for(let u=0;u<e.T;u++){let e=l+o*n+u,d=t[e],f=t[e+1],p=t[e+n],m=t[e+n+1],h=d>0|(f>0?2:0)|(m>0?4:0)|(p>0?8:0);if(!h||h===15)continue;let g=s+u,_=c+o,v=[g,_,0],y=[g+1,_,1],b=[g,_+1,0],x=[g,_,1];a.set(i(v),[d,f]),a.set(i(b),[p,m]),a.set(i(x),[d,p]),a.set(i(y),[f,m]);let S=(e,t)=>r.set(i(e),[e,t]);switch(h){case 1:S(v,x);break;case 2:S(y,v);break;case 3:S(y,x);break;case 4:S(b,y);break;case 5:S(v,x),S(b,y);break;case 6:S(b,v);break;case 7:S(b,x);break;case 8:S(x,b);break;case 9:S(v,b);break;case 10:S(y,v),S(x,b);break;case 11:S(y,b);break;case 12:S(x,y);break;case 13:S(v,y);break;case 14:S(x,v)}}}let s=[];for(;r.size;){let e=r.keys().next().value,t=[],n=e;for(;r.has(n);){let e=r.get(n);r.delete(n),t.push(o(e[0])),n=i(e[1])}if(n!==e||t.length<14)continue;let a=t;for(let e=0;e<3;e++)a=a.map((e,t)=>{let n=a[(t+a.length-1)%a.length],r=a[(t+1)%a.length];return[(n[0]+2*e[0]+r[0])/4,(n[1]+2*e[1]+r[1])/4]});s.push(s4(a,2))}return s}#l(){let e=this.track,t=e.fields,n=e.grid,r=this.map,i=this.loops=this.#c(),a=this.rails=new ui,o=e.data.layouts.find(e=>e.id===`gp`),s=new Set;for(let e of o.pts)for(let t=-2;t<=2;t++)for(let n=-2;n<=2;n++)s.add(Math.floor(e[0]/24)+t+`,`+(Math.floor(e[1]/24)+n));let c=(e,t)=>s.has(Math.floor(e/24)+`,`+Math.floor(t/24)),l=T2({color:0xa3a8a9,metalness:.72,roughness:.5,side:2,envMapIntensity:1}),u=T2({map:p4(),transparent:!0,opacity:.55,side:2,metalness:.4,depthWrite:!1}),d=[[0,.3,-.4],[-.05,.4,.3],[0,.5,0],[-.05,.6,-.3],[0,.7,.5],null,[0,.78,-.4],[-.05,.87,.3],[0,.95,0],[-.05,1.03,-.3],[0,1.12,.5]],f=d.length,p=[];for(let n of e.corners){if(n.radius>95)continue;let r=e.w(n.start+2),i=e.x[n.start],a=e.z[n.start],o=0;for(;o<110&&(i+=e.tx[r],a+=e.tz[r],!(t.at(t.barrier,i,a)<.5));o++);o<110&&t.at(t.asphalt,i,a)>6&&p.push([i,a,12+9*Math.min(1.4,n.angle)])}let m=[],h=(e,t,n,i)=>{let a=r.find(t,n);a<0||i(this.tiles[a][e]||=[])},g=0;for(let r of i){let i=r.length,o=r.map(([e,t])=>n.sample(e,t)[0]),s=r.map((e,n)=>{let a=r[(n+i-1)%i],o=r[(n+1)%i],s=o[0]-a[0],c=o[1]-a[1],l=Math.hypot(s,c)||1,u=c/l,d=-s/l;return t.at(t.barrier,e[0]+u,e[1]+d)<t.at(t.barrier,e[0]-u,e[1]-d)&&(u=-u,d=-d),[u,d,s/l,c/l]}),_=r.map(([e,t])=>p.some(n=>(n[0]-e)**2+(n[1]-t)**2<n[2]*n[2]));for(let e=0;e<i;e+=160){let t=Math.min(i,e+160),p=[],m=[],h=[],g=[],_=[],v=[],y=[];for(let a=e;a<=t;a++){let l=a%i,[u,b]=s[l];for(let e of d){let[t,n,i]=e||[0,.7,0];p.push(r[l][0]+u*t,o[l]+n,r[l][1]+b*t);let a=1/Math.hypot(1,i);m.push(u*a,i*a,b*a)}if(a<t)for(let t=0;t<f-1;t++){if(!d[t]||!d[t+1])continue;let n=(a-e)*f+t;h.push(n,n+1,n+f,n+1,n+f+1,n+f)}let x=r[l][0]-u*1.6,S=r[l][1]-b*1.6,C=n.sample(x,S)[0];if(g.push(x,C,S,x,C+2.6,S),_.push(u,0,b,u,0,b),v.push(a*2,0,a*2,2.6),a<t&&c(r[l][0],r[l][1])){let t=(a-e)*2;y.push(t,t+1,t+2,t+1,t+3,t+2)}}let b=E4([[`position`,p,3],[`normal`,m,3]],h);b.computeBoundingSphere();let x=new ys(b,l);if(x.castShadow=x.receiveShadow=!0,x.matrixAutoUpdate=!1,a.add(x),y.length){let e=E4([[`position`,g,3],[`normal`,_,3],[`uv`,v,2]],y);e.computeBoundingSphere();let t=new ys(e,u);t.renderOrder=6,t.matrixAutoUpdate=!1,a.add(t)}}for(let e=0;e<i;e+=2)C4.set(0xffffff),h(`post`,...r[e],t=>n3(t,r[e][0]-s[e][0]*.13,o[e],r[e][1]-s[e][1]*.13,Math.atan2(s[e][0],s[e][1]),1,1,1,C4));for(let t=0;t<i;t++)if(_[t])for(let n=0;n<3;n++){let a=n/3,c=(t+1)%i,l=Z(r[t][0],r[c][0],a)+s[t][0]*.4,u=Z(r[t][1],r[c][1],a)+s[t][1]*.4,d=Math.floor(g/9)%3;C4.set(d===0?m4[e.id]:d===1?0xd8d4ca:1776412),g++,h(`tyre`,l,u,e=>n3(e,l,Z(o[t],o[c],a)-.03,u,g*1.7,1,1,1,C4))}for(let t=0;t<i;t+=2)if(!_[t]&&!_[(t+2)%i]){let n=Math.hypot(r[t][0]-e.x[0],r[t][1]-e.z[0])<190,a=t/2%14;(n?a<11:c(...r[t])&&a<4)&&m.push([(r[t][0]+r[(t+1)%i][0])/2,(r[t][1]+r[(t+1)%i][1])/2,s[t],t/2|0])}}for(let e of this.tiles)for(let t of[`post`,`tyre`])e[t]=e[t]&&new Float32Array(e[t]);let _=(e,t,n,r)=>{let i=this.pools[e]=new t3(t,n,r);this.group.add(i.mesh)};_(`post`,E2(.09,1.3,.12,0,.5,0),T2({color:8751498,metalness:.6,roughness:.55}),this.q.hi?1400:700);let v=[];for(let e=0;e<4;e++)for(let[t,n]of[[.255,.01],[.32,.045],[.325,.15],[.255,.195]])v.push(new G(t,e*.205+n));v.push(new G(.12,.82)),_(`tyre`,new od(v,11),T2({roughness:.88}),this.q.hi?2600:1200);let y=[],b=[],x=[],S=[];for(let[e,t,r,i]of m){let a=1.88,o=y.length/3,s=1-(Math.floor(i/14)+(i%14>>1))%4*.25,c=r[0]*r[3]-r[1]*r[2]>0?-1:1;for(let[i,o]of[[-1,.16],[1,.16],[1,.98],[-1,.98]]){let l=e+r[2]*i*a*c,u=t+r[3]*i*a*c;y.push(l+r[0]*.12,n.sample(l,u)[0]+o,u+r[1]*.12),b.push((i+1)/2,o>.5?s:s-.25),x.push(r[0],0,r[1])}S.push(o,o+1,o+2,o,o+2,o+3)}if(S.length){let t=new ys(E4([[`position`,y,3],[`normal`,x,3],[`uv`,b,2]],S),T2({map:d4(e),roughness:.55,side:2}));t.castShadow=t.receiveShadow=!0,a.add(t)}this.group.add(a)}update(e,t=!1){if(!t&&this.at&&Math.hypot(e.x-this.at.x,e.z-this.at.z)<14){this.#u(e,1);return}this.at={x:e.x,z:e.z};let n=this.R,r=this.pools;for(let t of this.tiles){let n=Math.max(t.o[0]-e.x,0,e.x-t.o[0]-128),r=Math.max(t.o[1]-e.z,0,e.z-t.o[1]-128);t.d=Math.hypot(n,r)}this.#u(e,t?1e9:2);for(let e in r)r[e].begin();for(let t of this.tiles){let i=t.d<n.tree&&t.trees;if(t.wood||t.near){let e=i?t.near:t.far;if(!t.wood)continue;t.wood.visible=!!e,e&&(t.wood.geometry=e)}if(i){r.bush.put(t.trees.bush);for(let i of[`spruce`,`beech`]){let a=t.trees[i];if(!n.close||t.d>n.close)r[i].put(a);else for(let t=0;t<a.length/e3;t++){let o=t*e3;(a[o+12]-e.x)**2+(a[o+14]-e.z)**2<n.close*n.close?(r[i+`N`].put(a,t,t+1),r[i+`T`].put(a,t,t+1)):r[i].put(a,t,t+1)}}}if(t.d<n.grass&&t.grass){let i=t.grass,a=n.grass*n.grass;for(let t=0;t<i.length/e3;t++)(i[t*e3+12]-e.x)**2+(i[t*e3+14]-e.z)**2<a&&r.grass.put(i,t,t+1)}t.d<n.post&&t.post&&r.post.put(t.post),t.d<n.tyre&&t.tyre&&r.tyre.put(t.tyre)}for(let e in r)r[e].end()}#u(e,t){let n=this.R,r=null;t<1e9&&(r=this.tiles.filter(e=>e.d<n.mid+60)).sort((e,t)=>e.d-t.d);for(let e of r||this.tiles){let r=e.d<n.fine?0:e.d<n.mid?1:2;r<2&&!e.geo[r]&&t>0&&(e.geo[r]=this.#t(e.k,r+1),t--);let i=e.geo[r]?r:e.geo[1]&&r===0?1:r===1&&e.geo[0]?0:2;i!==e.lod&&(e.lod=i,e.mesh.geometry=e.geo[i]),e.d<n.tree+40&&!e.trees&&t>0&&(this.#o(e),e.near=this.#a(e.k,1),t--),e.d<n.grass+30&&!e.grass&&t>0&&(this.#s(e),t--)}if(t<1e9){for(let e of this.tiles)if(e.d>n.mid+500){for(let t of[0,1])e.geo[t]&&(e.geo[t].dispose(),e.geo[t]=null);e.near&&=(e.near.dispose(),null),e.trees=e.grass=null}}}dispose(){for(let e of this.tiles)e.geo.forEach(e=>e?.dispose()),e.near?.dispose(),e.far?.dispose()}};function c3(e){let t=e.data,n=bv(5),r=new Map,i=e.fields,a=new ui;for(let a of t.buildings){let t=0,o=0,s=0,c=0,l=a.pts,u=l.length;for(let e=0;e<u;e++){let n=l[e],r=l[(e+1)%u];t+=n[0]/u,o+=n[1]/u,s+=(n[0]*r[1]-r[0]*n[1])/2,c=Math.max(c,Math.hypot(n[0]-r[0],n[1]-r[1]))}if(i.at(i.barrier,t,o)>-1&&e.grid.contains(t,o))continue;let d=`${Math.floor(t/900)},${Math.floor(o/900)}`,f=r.get(d)||r.set(d,{P:[],N:[],K:[],U:[]}).get(d),p=Math.abs(s)>420,m=a.k===`castle`,h=p&&c>120&&e.grid.contains(t,o)&&i.at(i.asphalt,t,o)<40,g=p||m?0:Math.min(a.h*.42,3.4),_=a.y-1,v=a.y+a.h-g,y=m?0:h?3:p?2:1;m?C4.setHSL(.09,.08,.4+n()*.06):p?C4.setHSL(.58,.03,.5+n()*.2):C4.setHSL(.1,.1+n()*.16,.62+n()*.2);let b=C4.clone(),x=n()<.25,S=p?new q().setHSL(.58,.03,.22+n()*.12):new q().setHSL(x?.03:.6,x?.25:.05,.16+n()*.08),C=(e,t,n,r,i)=>{b4.set(t[0]-e[0],t[1]-e[1],t[2]-e[2]).cross(x4.set(n[0]-e[0],n[1]-e[1],n[2]-e[2])).normalize(),[e,t,n].forEach((e,t)=>{f.P.push(...e),f.N.push(b4.x,b4.y,b4.z),f.K.push(r.r,r.g,r.b),f.U.push(...i?i[t]:[0,0,0])})},w=s>0?l:[...l].reverse();for(let e=0;e<u;e++){let n=w[(e+1)%u],r=w[e],i=Math.hypot(n[0]-r[0],n[1]-r[1]),s=i<2.4?0:y,c=Math.max(1,Math.round(i/(y===3?6:y===2?5:2.9))),l=v-a.y;C([n[0],_,n[1]],[n[0],v,n[1]],[r[0],v,r[1]],b,[[0,-1,s],[0,l,s],[c,l,s]]),C([n[0],_,n[1]],[r[0],v,r[1]],[r[0],_,r[1]],b,[[0,-1,s],[c,l,s],[c,-1,s]]),g&&u<=8&&C([n[0],v,n[1]],[t,v+g,o],[r[0],v,r[1]],S)}if(!g||u>8)for(let e of Eu.triangulateShape(w.map(e=>new G(e[0],e[1])),[]))C([w[e[0]][0],v,w[e[0]][1]],[w[e[2]][0],v,w[e[2]][1]],[w[e[1]][0],v,w[e[1]][1]],S)}let o=T2({vertexColors:!0,roughness:.85,side:2,shadowSide:1});o.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 aW; varying vec3 vF;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vF=aW;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
      varying vec3 vF; float gls; float fh(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5); }
      float bx(float x,float a,float b){ float w=fwidth(x)*.75+.004; return smoothstep(a-w,a+w,x)*(1.-smoothstep(b-w,b+w,x)); }`).replace(`#include <color_fragment>`,`#include <color_fragment>
      gls=0.; { float k=vF.z, h=vF.y; vec3 gc=vec3(.035,.045,.055); if(k>2.5){ float u=fract(vF.x), w=bx(u,.07,.93); float door=w*bx(h,.05,3.5); vec3 dc=mix(vec3(.05,.052,.056),vec3(.42,.43,.44),step(.72,fh(vec2(floor(vF.x),3.)))); diffuseColor.rgb=mix(diffuseColor.rgb,dc*(.8+.2*step(.5,fract(h*3.))),door); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.42,.02,.02),bx(h,3.75,4.35)); float g=bx(fract(vF.x*2.),.03,.97)*(bx(h,4.8,7.6)+bx(h,8.4,11.2)+bx(h,12.,14.6)); gls=g; diffuseColor.rgb=mix(diffuseColor.rgb,gc,g); }
      else if(k>1.5){ float f=h/3.4; float g=bx(fract(vF.x*2.),.05,.95)*bx(fract(f),.36,.78)*step(.0,h); gls=g*.8; diffuseColor.rgb=mix(diffuseColor.rgb,gc,g*.85); }
      else if(k>.5){ vec2 c=vec2(floor(vF.x),floor(h/2.75)); float u=fract(vF.x), v=fract(h/2.75), on=step(.22,fh(c))*step(0.,h); float fr=bx(u,.26,.74)*bx(v,.28,.84)*on, g=bx(u,.31,.69)*bx(v,.33,.79)*on*(1.-bx(u,.485,.515)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.6),fr); diffuseColor.rgb=mix(diffuseColor.rgb,gc,g); gls=g*.7; diffuseColor.rgb*=1.-.35*bx(h,-1.,.5); } }`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
 roughnessFactor=mix(roughnessFactor,.12,gls);`)};for(let e of r.values()){let t=new go;T4(t,`position`,e.P,3),T4(t,`normal`,e.N,3),T4(t,`color`,e.K,3),T4(t,`aW`,e.U,3),t.computeBoundingSphere();let n=new ys(t,o);n.castShadow=n.receiveShadow=!0,n.matrixAutoUpdate=!1,a.add(n)}return a}function l3(e,t){let n=new ui,r=bv(12),i=e.fields,a=v2([t4(e4(new _c(.19,.5,2,6).translate(0,.62,0)),0xffffff),t4(e4(new cd(.115,7,5).translate(0,1.12,0)),0xb98a66)]),o=T2({vertexColors:!0,roughness:.9});for(let s of e.data.terraces||[]){let c=1e9,l=-1e9,u=1e9,d=-1e9,f=0;s.forEach((e,t)=>{let n=s[(t+1)%s.length];f+=(e[0]*n[1]-n[0]*e[1])/2,c=Math.min(c,e[0]),l=Math.max(l,e[0]),u=Math.min(u,e[1]),d=Math.max(d,e[1])});let p=Math.min(t.hi?420:140,Math.abs(f)/5|0),m=[],h=0;for(;m.length<p&&h++<p*40;){let t=c+r()*(l-c),n=u+r()*(d-u),a=!1;for(let e=0,r=s.length-1;e<s.length;r=e++)s[e][1]>n!=s[r][1]>n&&t<(s[r][0]-s[e][0])*(n-s[e][1])/(s[r][1]-s[e][1])+s[e][0]&&(a=!a);!a||!e.grid.contains(t,n)||i.at(i.barrier,t,n)>-1.5||m.push([t,n])}if(!m.length)continue;let g=new ic(a,o,m.length);m.forEach(([t,n],i)=>{let a=e.nearest(t,n);y4.setFromAxisAngle(S4,Math.atan2(e.x[a]-t,e.z[a]-n));let o=.9+r()*.25;v4.compose(b4.set(t,e.grid.sample(t,n)[0]-.1,n),y4,x4.set(o,o,o)),g.setMatrixAt(i,v4),C4.setHSL(r(),.1+r()*.4,.2+r()*.5),g.setColorAt(i,C4)}),g.computeBoundingSphere(),n.add(g)}return n}var u3=`./tracks/`,d3=new Map,f3=()=>new Promise(e=>setTimeout(e,0));function p3(e){return d3.has(e)||d3.set(e,(async()=>{let t=await(await fetch(`${u3}${e}.json`)).json(),[n,r]=await Promise.all([t.near.file,t.near.cover].map(e=>e&&fetch(u3+e).then(e=>e.arrayBuffer())));return{data:t,bufs:{near:n,cover:r}}})().catch(t=>{throw d3.delete(e),t})),d3.get(e)}var m3=e=>new Tf().loadAsync(u3+e).then(e=>(e.colorSpace=ot,e.anisotropy=8,e)),h3=class{constructor(e,t){this.renderer=e,this.q=t,this.scene=new yi,this.far=new yi,this.sky=new hy(e),this.far.add(this.sky.mesh),this.assets=new Map,this.sun=new mp(0xffffff,4);let n=this.sun;n.castShadow=!0,n.shadow.mapSize.set(t.shadow,t.shadow);let r=t.shR,i=n.shadow.camera;i.left=i.bottom=-r,i.right=i.top=r,i.near=10,i.far=420,n.shadow.bias=-12e-5,n.shadow.normalBias=.035,n.shadow.radius=1.6,this.scene.add(n,n.target),this.sunFar=new mp(0xffffff,4),this.far.add(this.sunFar,this.sunFar.target),this.group=null,this.farGroup=null,this.camFar=new dp(60,1,4,42e3),this.clock=0}async load({track:e,layout:t,reverse:n,time:r},i=()=>{}){let a=[e,t,!!n,r].join();if(this.key===a)return this.track.speed=null,this.track;i(.05,`Рельеф и трасса`);let{data:o,bufs:s}=await p3(e);await f3();let c=new fy(o,s,t,n);await f3(),i(.2,`Спутниковая съёмка`);let l=this.assets.get(e);if(!l){for(let[e,t]of this.assets)t.midT.dispose(),t.farT.dispose(),t.nearT?.dispose(),this.assets.delete(e);let t=e=>fetch(u3+e).then(e=>e.arrayBuffer()),[n,r,i,a,s]=await Promise.all([t(o.mid.file),t(o.far.file),m3(o.mid.tex),m3(o.far.tex),o.near.tex?m3(o.near.tex):null]);l={mid:n,far:r,midT:i,farT:a,nearT:s},this.assets.set(e,l)}i(.32,`Материалы поверхности`),await f3(),xy(),await f3(),this.clear();let u=this.time=py[r],d=this.group=new ui,f=this.farGroup=new ui,p=this.q;if(c.midGrid=new Tv(o.mid,l.mid),this.setTime(u),c.tiled)await this.#e(c,o,l,d,f,i);else{i(.5,`Ландшафт`),await f3();let e=o.near,t=o.mid,n={x0:e.x0+6,z0:e.z0+6,x1:-e.x0-6,z1:e.z0+(e.nz-1)*e.step-6};n.x1=e.x0+(e.nx-1)*e.step-6,f.add(c2(c,o.far,l.far,l.farT,{x0:t.x0+130,z0:t.z0+130,x1:-t.x0-130,z1:-t.z0-130},9,.004)),await f3(),f.add(c2(c,o.mid,l.mid,l.midT,n,.8,.03)),await f3();let r=i2(c,this.field=Ey(c.fields,u),l.midT,u,p,l.nearT);r.userData.uniforms.shR.value=p.shR*.9,d.add(a2(c,r)),i(.66,`Асфальт и поребрики`),await f3();let a=this.road=p2(c);d.add(a,g2(c)),this.line=null,i(.76,`Отбойники, паддок`),await f3(),d.add(f4(c,p)),await f3();let s=g4(c,p);this.lamps=s.userData.lamps,d.add(s),i(.88,`Растительность`),await f3(),d.add(a4(c,p))}return this.scene.add(d),this.far.add(f),this.track=c,this.key=a,i(.95,`Прогрев графики`),await f3(),c}async#e(e,t,n,r,i,a){let s=t.mid,c=this.q,l=this.time;e.grid.base=e.midGrid,a(.45,`Ландшафт`),await f3(),i.add(c2(e,t.far,n.far,n.farT,{x0:s.x0+130,z0:s.z0+130,x1:-s.x0-130,z1:-s.z0-130},9,.004));let u=i2(e,this.field=e2(e.fields,l),n.midT,l,c,n.nearT);u.userData.uniforms.shR.value=c.shR*.9,n.nearT.generateMipmaps=!1,n.nearT.minFilter=o,a(.55,`Лес и отбойники`),await f3(),this.stream=new s3(e,c,u,t.mid,n.mid,n.midT),r.add(this.stream.group),a(.74,`Асфальт и поребрики`),await f3();let d=this.road=p2(e,l);d.material.userData.uniforms.shR.value=c.shR*.9,r.add(d,g2(e)),this.line=null,a(.82,`Посёлки, трибуны`),await f3();let f=g4(e,c);this.lamps=f.userData.lamps,r.add(f,c3(e),l3(e,c)),a(.9,`Деревья у трассы`),await f3();let p=e.pointAt(e.startS-14);this.stream.update(p,!0)}setTime(e){let t=this.dir=my(e),n=this.sky.set(e);for(let t of[this.scene,this.far])t.environment=n,t.environmentIntensity=e.amb*.9,t.fog=new vi(e.fog,56e-6*e.fogD);for(let t of[this.sun,this.sunFar])t.color.set(e.sun),t.intensity=e.sunI;this.sunFar.position.copy(t).multiplyScalar(1e3),this.renderer.toneMappingExposure=e.exposure*1.16;let r=new K(0,1,0);this.lx=new K().crossVectors(r,t).normalize(),this.ly=new K().crossVectors(t,this.lx)}setLine(e,t){this.line&&=(this.group.remove(this.line),this.line.geometry.dispose(),null),e&&(this.prof=this.track.speedProfile(t).v,this.line=_2(this.track,this.prof),this.group.add(this.line))}setLights(e){this.lamps?.forEach((t,n)=>t.material.color.setRGB(...n<e?[7,.25,.12]:[.03,.004,.004]))}update(e,t,n){this.clock+=e,r4.value=this.clock,this.stream?.update(t);let r=this.q.shR,i=2*r/this.q.shadow,a=this._p||=new K;a.copy(t),n&&a.addScaledVector(n,r*.5);let o=Math.round(a.dot(this.lx)/i)*i-a.dot(this.lx),s=Math.round(a.dot(this.ly)/i)*i-a.dot(this.ly);a.addScaledVector(this.lx,o).addScaledVector(this.ly,s),this.sun.target.position.copy(a),this.sun.position.copy(a).addScaledVector(this.dir,200)}render(e,t=null,n=0,r=null){let i=this.renderer,a=this.camFar;a.fov=e.fov,a.aspect=e.aspect,a.updateProjectionMatrix(),e.updateMatrixWorld(),a.position.setFromMatrixPosition(e.matrixWorld),a.quaternion.setFromRotationMatrix(e.matrixWorld),i.setRenderTarget(t,n),i.autoClear=!1,i.clear(),r?(this.far.add(r),i.render(this.far,a),this.far.remove(r)):(i.render(this.far,a),i.clearDepth(),i.render(this.scene,e))}clear(){for(let e of[this.group,this.farGroup])e&&(e.parent?.remove(e),e.traverse(t=>{t.geometry?.dispose(),t.isInstancedMesh&&t.dispose();let n=t.material;if(n){for(let t of[`map`,`alphaMap`])n[t]&&!n[t].isDataTexture&&e!==this.farGroup&&n[t].dispose();n.dispose()}}));this.field?.dispose(),this.stream?.dispose(),this.stream=null,this.group=this.farGroup=this.line=null,this.key=null}},g3=`varying vec2 u; void main(){ u=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }`,_3=class{constructor(e){this.r=e,this.cam=new fp;let t=new go;t.setAttribute(`position`,new J([-1,-1,0,3,-1,0,-1,3,0],3)),this.tri=new ys(t),this.tri.frustumCulled=!1,this.sc=new yi,this.sc.add(this.tri);let n=(e,t,n={})=>new yd({vertexShader:g3,fragmentShader:e,uniforms:Object.fromEntries(Object.entries(t).map(([e,t])=>[e,{value:t}])),depthTest:!1,depthWrite:!1,toneMapped:!1,...n});this.down=n(`varying vec2 u; uniform sampler2D t; uniform vec2 px; uniform float first; vec3 s(vec2 o){ vec3 c=min(texture2D(t,u+o*px).rgb,vec3(40.)); return c; } float w(vec3 c){ return first>.5?1./(1.+max(c.r,max(c.g,c.b))):1.; }
      void main(){ vec3 a=s(vec2(-1,-1)),b=s(vec2(1,-1)),c=s(vec2(-1,1)),d=s(vec2(1,1)),e=s(vec2(0)); vec3 f=s(vec2(-2,0)),g=s(vec2(2,0)),h=s(vec2(0,-2)),i=s(vec2(0,2)); float wa=w(a),wb=w(b),wc=w(c),wd=w(d),we=w(e)*1.2,wf=w(f)*.5,wg=w(g)*.5,wh=w(h)*.5,wi=w(i)*.5; gl_FragColor=vec4((a*wa+b*wb+c*wc+d*wd+e*we+f*wf+g*wg+h*wh+i*wi)/(wa+wb+wc+wd+we+wf+wg+wh+wi),1.); }`,{t:null,px:new G,first:0}),this.up=n(`varying vec2 u; uniform sampler2D t; uniform vec2 px; uniform float k; void main(){ vec3 c=texture2D(t,u).rgb*4.; for(int i=0;i<4;i++){ float a=float(i)*1.5708; vec2 d=vec2(cos(a),sin(a)); c+=texture2D(t,u+d*px).rgb*2.; c+=texture2D(t,u+vec2(d.x-d.y,d.x+d.y)*px).rgb; } gl_FragColor=vec4(c/16.*k,1.); }`,{t:null,px:new G,k:1},{blending:5,blendSrc:201,blendDst:201,blendEquation:100,transparent:!0}),this.out=n(`varying vec2 u; uniform sampler2D t,b; uniform float sp,hit,time,asp; float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
      void main(){ vec2 d=u-.5; float r=dot(d*vec2(asp*.62,1.),d*vec2(asp*.62,1.)); vec3 c=texture2D(t,u).rgb; if(sp>.02){ float k=sp*.034*smoothstep(.05,.42,r); float j=h(gl_FragCoord.xy+time)*.9; vec3 s=c; for(int i=1;i<7;i++) s+=texture2D(t,u-d*k*(float(i)-j)).rgb; c=s/7.; }
        c=mix(c,texture2D(b,u).rgb,.055); c*=1.-.36*smoothstep(.1,.62,r); c=mix(c,vec3(dot(c,vec3(.4))),hit*.35); float l=dot(c,vec3(.2126,.7152,.0722)); c=max(vec3(0.),mix(vec3(l),c,1.16)); gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        gl_FragColor.rgb+=(h(gl_FragCoord.xy*.7+time*7.)-.5)*.012; }`,{t:null,b:null,sp:0,hit:0,time:0,asp:1.6},{toneMapped:!0}),this.mips=[]}setSize(e,t){if(this.w===e&&this.h===t)return;this.w=e,this.h=t,this.rt?.dispose(),this.mips.forEach(e=>e.dispose()),this.rt=new ir(e,t,{type:g,samples:4}),this.mips=[];let n=e,r=t;for(let e=0;e<6;e++)n=Math.max(2,n>>1),r=Math.max(2,r>>1),this.mips.push(new ir(n,r,{type:g,depthBuffer:!1}));this.out.uniforms.asp.value=e/t}pass(e,t){this.tri.material=e,this.r.setRenderTarget(t),this.r.render(this.sc,this.cam)}render(e,t,n){let r=this.r,i=this.mips;e.render(t,this.rt),r.autoClear=!1;let a=this.down.uniforms,o=this.up.uniforms,s=this.rt;i.forEach((e,t)=>{a.t.value=s.texture,a.px.value.set(1/s.width,1/s.height),a.first.value=+!t,this.pass(this.down,e),s=e});for(let e=i.length-1;e>0;e--)o.t.value=i[e].texture,o.px.value.set(1/i[e].width,1/i[e].height),o.k.value=1,this.pass(this.up,i[e-1]);let c=this.out.uniforms;c.t.value=this.rt.texture,c.b.value=i[0].texture,c.sp.value=n.speed||0,c.hit.value=n.hit||0,c.time.value=(n.time||0)%100,this.pass(this.out,null)}},v3=()=>new K,y3=new K(0,1,0),b3=[{id:`chase`,name:`Сзади`},{id:`far`,name:`Сзади выше`},{id:`hood`,name:`Капот`},{id:`cockpit`,name:`Кокпит`},{id:`tv`,name:`ТВ`}],x3=class{constructor(){this.cam=new dp(62,1.6,.12,4e3),this.mode=`chase`,this.yaw=0,this.pitch=0,this.dist=1,this.look=0,this.back=!1,this.shake=0,this.t=0,this.a=v3(),this.b=v3(),this.c=v3(),this.f=v3(),this.q=new dn,this.m=new sr,this.lean=v3(),this.reset=!0,this.orbit={az:.8,el:.14,r:6.4,y:.62}}set(e){this.mode=e,this.reset=!0}resize(e){this.cam.aspect=e}update(e,t,n,r){let i=this.cam,a=i.aspect,o=e=>a<1.2?e*1.2:a>2?e*.94:e;this.t+=e;let s=n.root,c=t.speed;this.shake=Math.max(this.shake*Math.exp(-e*6),X(t.impact*.05,0,.5));let l=60,u=.25,d=this.f.set(0,0,-1).applyQuaternion(s.quaternion),f=Math.max(...t.wheels.map(e=>e.fz>0?[0,.55,1,.75][e.type]:0))*X(c/35,0,1),p=e=>Math.sin(this.t*31*e+e*9)*.6+Math.sin(this.t*53*e+e)*.4;if(this.mode===`chase`||this.mode===`far`){let n=this.mode===`far`,a=(n?7.6:5.35)+c*.012+X(t.ax,-2,1.4)*.22,o=n?2.75:1.62,u=this.a.set(t.v[0],0,t.v[2]),m=Math.atan2(-d.x,-d.z);if(c>5){let e=Math.atan2(-u.x,-u.z)-m;e=Math.atan2(Math.sin(e),Math.cos(e)),Math.abs(e)<1.6&&(m+=e*.42)}this.back&&(m+=Math.PI),(this.reset||this.back!==this.pb)&&(this.yaw=m);let h=m-this.yaw;h=Math.atan2(Math.sin(h),Math.cos(h)),this.yaw+=h*(1-Math.exp(-e*7.5)),this.pb=this.back;let g=this.b.set(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),_=d.y;this.pitch=this.reset?_:Z(this.pitch,_,1-Math.exp(-e*5)),this.L=this.reset?a:Z(this.L,a,1-Math.exp(-e*6)),i.position.copy(s.position).addScaledVector(g,-this.L),i.position.y+=o-this.pitch*this.L*(this.back?-.8:.8);let v=r.grid.sample(i.position.x,i.position.z)[0]+.45;i.position.y<v&&(i.position.y=v);let y=this.c.copy(s.position).addScaledVector(g,4.5);y.y+=(n?.5:.85)+this.pitch*4.5,i.up.copy(y3),i.lookAt(y),l=56+c*.2,i.position.y+=p(1)*f*.012,i.rotateZ(X(t.ay,-1.5,1.5)*-.012)}else if(this.mode===`hood`||this.mode===`cockpit`){let r=this.mode===`cockpit`,a=this.a.copy(r?n.head:n.hood),o=1-Math.exp(-e*7);this.lean.x=Z(this.lean.x,-t.ay*.028,o),this.lean.z=Z(this.lean.z,-t.ax*-.02,o),this.lean.y=Z(this.lean.y,p(.7)*f*.008,.5),r&&a.add(this.lean),s.updateMatrixWorld(),i.position.copy(a).applyMatrix4(s.matrixWorld),this.q.copy(s.quaternion),u=r?.06:.3;let d=X(t.wheels[0].steer*.75,-.32,.32);this.look=Z(this.look,r?d:d*.2,1-Math.exp(-e*4)),i.quaternion.copy(this.q),this.back&&i.rotateY(Math.PI),i.rotateY(-this.look),i.rotateX(r?-.055:-.075),i.rotateZ(r?X(t.ay,-1.5,1.5)*.012:0),l=r?64+c*.05:62+c*.12}else if(this.mode===`tv`){let n=r.s[t.loc.i],o=Math.max(8,Math.round(r.length/175)),l=Math.floor(n/r.length*o);if(l!==this.tvk||this.reset){this.tvk=l;let e=r.pointAt((l+.62)*r.length/o),t=r.fields,n=null;for(let i of[1,-1])for(let a=r.hw[e.i]+5;a<34;a+=2){let r=e.x-e.tz*a*i,o=e.z+e.tx*a*i,s=t.at(t.barrier,r,o),c=t.at(t.asphalt,r,o),u=Math.min(6,c)+Math.min(3,s)-a*.05+(l%2?i:-i)*.8;(!n||u>n[0])&&(n=[u,r,o])}this.tvp=[n[1],r.grid.sample(n[1],n[2])[0]+2.2+l%3*1.5,n[2]],this.tvz=30}i.position.set(...this.tvp);let u=this.c.copy(s.position).addScaledVector(d,.4+c*.02);u.y+=.6;let f=i.position.distanceTo(u);i.up.copy(y3),i.lookAt(u),i.rotateX(p(.11)*.0016),i.rotateY(p(.13)*.0016);let m=X(2*Math.atan(4.6/f)*57.3,7,58);this.tvz=this.reset?m:Z(this.tvz,m,1-Math.exp(-e*3)),i.fov=this.tvz*(a<1.2?1.4:1),i.near=.5,i.updateProjectionMatrix(),this.reset=!1;return}else if(this.mode===`orbit`){let t=this.orbit;t.az+=e*.09;let n=Math.cos(t.el);i.position.set(s.position.x+Math.sin(t.az)*t.r*n,s.position.y+t.y+Math.sin(t.el)*t.r,s.position.z+Math.cos(t.az)*t.r*n);let o=r.grid.sample(i.position.x,i.position.z)[0]+.35;i.position.y<o&&(i.position.y=o);let c=this.c.copy(s.position);c.y+=t.y,i.up.copy(y3),i.lookAt(c),i.fov=a<1?52:38,i.near=.25,t.shift&&i.setViewOffset(1e3*a,1e3,t.shift[0]*1e3*a,t.shift[1]*1e3,1e3*a,1e3),i.updateProjectionMatrix(),this.reset=!1;return}i.view?.enabled&&i.clearViewOffset(),this.shake>.004&&(i.rotateX(p(1.3)*this.shake*.05),i.rotateZ(p(1.7)*this.shake*.06)),i.fov=o(this.reset?l:Z(i.fov/o(1),l,1-Math.exp(-e*5))),i.near=u,i.updateProjectionMatrix(),this.reset=!1}},S3=class{constructor(e=3600){this.max=e,this.i=0;let t=this.g=new go;this.P=new Float32Array(e*12),this.C=new Float32Array(e*16);let n=new Uint32Array(e*6);for(let t=0;t<e;t++)n.set([t*4,t*4+2,t*4+1,t*4+1,t*4+2,t*4+3],t*6);t.setAttribute(`position`,new Ea(this.P,3).setUsage(ft)),t.setAttribute(`color`,new Ea(this.C,4).setUsage(ft)),t.setIndex(new Ea(n,1)),this.mesh=new ys(t,new ts({vertexColors:!0,transparent:!0,depthWrite:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-16})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=3,this.last=new Map}update(e){let t=!1;for(let n of e)for(let e of n.wheels){let r=n.id*4+e.i,i=this.last.get(r),a=e.type>=2,o=e.slip,s=e.fz<100?0:a?X(n.speed/6,0,.42):X((o-.95)*.55,0,.62)*X(e.vs/3,0,1)*X(e.fz/e.load0,.3,1.2);if(s<.02||n.speed<.8){i&&this.last.delete(r);continue}let c=e.cx,l=e.cz,u=n.track.grid.sample(c,l)[0]+.022;if(!i){this.last.set(r,{x:c,y:u,z:l,a:0,lx:null});continue}let d=c-i.x,f=l-i.z,p=Math.hypot(d,f);if(p<.28)continue;if(p>6){this.last.delete(r);continue}let m=n.spec.tyre.width*(a?.55:.46),h=-f/p*m,g=d/p*m,_=this.i++%this.max,v=this.P,y=this.C,b=a?[.17,.135,.1]:[.018,.018,.02],x=i.lx?[i.lx,i.ly,i.lz,i.rx,i.ry,i.rz]:[i.x-h,i.y,i.z-g,i.x+h,i.y,i.z+g];v.set([...x,c-h,u,l-g,c+h,u,l+g],_*12);for(let e=0;e<4;e++)y.set([...b,e<2?i.a:s],_*16+e*4);Object.assign(i,{x:c,y:u,z:l,a:s,lx:c-h,ly:u,lz:l-g,rx:c+h,ry:u,rz:l+g}),t=!0}t&&(this.g.attributes.position.needsUpdate=!0,this.g.attributes.color.needsUpdate=!0)}clear(){this.P.fill(0),this.C.fill(0),this.last.clear(),this.g.attributes.position.needsUpdate=this.g.attributes.color.needsUpdate=!0}},C3=class{constructor(e){this.n=e,this.k=0,this.r=bv(9);let t=this.g=new hp;t.setAttribute(`position`,new J([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),t.setIndex([0,1,2,0,2,3]),this.A=new Float32Array(e*4),this.B=new Float32Array(e*4),t.setAttribute(`a`,new Cs(this.A,4).setUsage(ft)),t.setAttribute(`b`,new Cs(this.B,4).setUsage(ft)),t.instanceCount=e,this.p=Array.from({length:e},()=>({life:0,x:0,y:-999,z:0,vx:0,vy:0,vz:0,s:0,gs:0,a:0,T:1,kind:0,rot:0})),this.u={t:{value:wy()},lit:{value:new q(1,1,1)},amb:{value:new q(.5,.5,.5)}},this.mesh=new ys(t,new yd({uniforms:this.u,transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 a,b; varying vec2 vu; varying vec4 vb; void main(){ vu=(position.xy+.5); vb=b; float c=cos(b.w),s=sin(b.w); vec4 m=viewMatrix*vec4(a.xyz,1.); vec2 q=position.xy*a.w; m.xy+=mat2(c,s,-s,c)*q; m.z+=min(a.w*.4,.6); gl_Position=projectionMatrix*m; }`,fragmentShader:`uniform sampler2D t; uniform vec3 lit,amb; varying vec2 vu; varying vec4 vb; void main(){ float k=texture2D(t,vu).a; float al=k*vb.x; if(al<.004) discard; vec3 c; if(vb.y<.5) c=vec3(.8,.8,.82)*(amb+lit*(.35+.4*vu.y)); else if(vb.y<1.5) c=vec3(.62,.5,.36)*(amb+lit*(.35+.45*vu.y)); else c=vec3(9.,4.2,1.1)*k; gl_FragColor=vec4(c,al);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=9}setTime(e){this.u.lit.value.set(e.sun).multiplyScalar(e.sunI*.17),this.u.amb.value.set(e.mid).lerp(new q(1,1,1),.4).multiplyScalar(e.amb*.55)}emit(e,t,n,r,i,a,o,s,c,l,u){let d=this.p[this.k++%this.n];d.x=e,d.y=t,d.z=n,d.vx=r,d.vy=i,d.vz=a,d.s=o,d.gs=s,d.a=c,d.T=d.life=l,d.kind=u,d.rot=this.r()*6.28,d.w=(this.r()-.5)*1.2}update(e,t,n){let r=this.r;for(let i of t)if(!n||Math.hypot(i.p[0]-n.position.x,i.p[2]-n.position.z)<140){for(let t of i.wheels){if(t.fz<50)continue;let n=e=>(r()-.5)*e;if(t.type>=2){let a=i.speed,o=X(a/9+t.vs*.25,0,4)*26*e;a+t.vs>2&&r()<o&&this.emit(t.cx+n(.3),t.cy+.12,t.cz+n(.3),i.v[0]*.28+n(1.6),.8+r()*1.4,i.v[2]*.28+n(1.6),.35+r()*.3,2.2+a*.05,.3+r()*.16,1.1+r()*1.3,1)}else{let a=X((t.slip-1.5)*.5,0,1)*X((t.vs-2.5)/6,0,1);a>.03&&r()<a*46*e&&this.emit(t.cx+n(.2),t.cy+.1,t.cz+n(.2),i.v[0]*.2+n(.9),.5+r()*.7,i.v[2]*.2+n(.9),.3+r()*.2,1.9,.1+a*.24,.8+r()*1.1,0)}}if((i.scrape>.2||i.wallHit>.4&&i.speed>7)&&r()<e*90)for(let e=0;e<3;e++)this.emit(i.p[0]+(r()-.5)*1.8,i.p[1]-.25,i.p[2]+(r()-.5)*1.8,i.v[0]*.5+(r()-.5)*5,1+r()*2.4,i.v[2]*.5+(r()-.5)*5,.05,0,1,.3+r()*.4,2)}let i=0;for(let t of this.p)if(t.life>0){t.life-=e;let n=Math.exp(-e*(t.kind===2?.4:1.7));t.vx=t.vx*n+(t.kind===2?0:1.1*e),t.vz*=n,t.vy=t.kind===2?t.vy-9*e:t.vy*n,t.x+=t.vx*e,t.y+=t.vy*e,t.z+=t.vz*e,t.rot+=t.w*e;let r=1-t.life/t.T,a=i*4;this.A[a]=t.x,this.A[a+1]=t.y,this.A[a+2]=t.z,this.A[a+3]=t.s+t.gs*Math.sqrt(r),this.B[a]=t.life>0?t.a*(t.kind===2?1:Math.min(1,r*9)*(1-r)**1.4):0,this.B[a+1]=t.kind,this.B[a+3]=t.rot,i++}this.g.instanceCount=i,this.g.attributes.a.needsUpdate=this.g.attributes.b.needsUpdate=!0}clear(){this.p.forEach(e=>e.life=0),this.g.instanceCount=0}},w3=new K,T3=new dn,E3=new dn;function e6(e,t,n,r){T3.fromArray(t.pq),E3.fromArray(t.q),e.root.quaternion.slerpQuaternions(T3,E3,n),e.root.position.set(Z(t.pp[0],t.p[0],n),Z(t.pp[1],t.p[1],n),Z(t.pp[2],t.p[2],n)),w3.set(0,-t.spec.cgH,0).applyQuaternion(e.root.quaternion),e.root.position.add(w3),t.wheels.forEach((n,i)=>{let a=e.wheels[i];a.group.position.set(n.x,n.y-n.len+t.spec.cgH,n.z),a.group.rotation.y=-n.steer,a.spin.rotation.x=-(n.ang+n.spin*r);let o=Math.abs(n.spin),s=X((o-34)/40,0,1);a.blur.visible=s>.02,a.blur.material.opacity=s*.8,a.spokes.visible=s<.98,a.glow=Z(a.glow||0,X(n.brakeT*o/9e4,0,1),.02),a.disc.emissiveIntensity=a.glow>.35?(a.glow-.35)*2.6:0}),e.steer.rotation.z=-t.controls.steer*2.1,e.tail.emissiveIntensity=t.controls.brake>.05?3.2:.35,e.blob.visible=t.air<.05}function t6(e,t){T3.set(t[3],t[4],t[5],t[6]),e.root.quaternion.copy(T3),w3.set(0,-e.spec.cgH,0).applyQuaternion(T3),e.root.position.set(t[0],t[1],t[2]).add(w3),e.wheels.forEach((t,n)=>{let r=e.spec,i=n<2;t.group.position.set((n%2?1:-1)*r.track[+!i]/2,r.radius[+!i],i?-r.a:r.b)})}function n6(e){let t=new ts({color:8378111,transparent:!0,opacity:.2,depthWrite:!1,blending:2});return e.root.traverse(e=>{e.isMesh&&(e.material=t,e.castShadow=!1,e.receiveShadow=!1,e.renderOrder=7)}),e.driver.visible=!1,e.blob.visible=!1,e.fade=n=>{t.opacity=.24*n,e.root.visible=n>.02},e}function r6(e){return t=>{let n=0;for(;n<e.length-2&&t>e[n+1][0];)n++;let r=e[Math.max(0,n-1)],i=e[n],a=e[n+1],o=e[Math.min(e.length-1,n+2)],s=a[0]-i[0],c=X((t-i[0])/s,0,1),l=r===i?a[1]-i[1]:(a[1]-r[1])/(a[0]-r[0])*s,u=a===o?a[1]-i[1]:(o[1]-i[1])/(o[0]-i[0])*s,d=c*c,f=d*c;return(2*f-3*d+1)*i[1]+(f-2*d+c)*l+(3*d-2*f)*a[1]+(f-d)*u}}function i6(e,t,n){let r=[],i=e.length-1;for(let a=0;a<i;a++){let o=e[Math.max(0,a-1)],s=e[a],c=e[a+1],l=e[Math.min(i,a+2)],u=n[a],d=t[a]<.25,f=t[a+1]<.25;for(let e=0;e<u+ +(a===i-1);e++){let n=e/u;d&&f?n=n*n*(3-2*n):d?n**=1.55:f&&(n=1-(1-n)**1.55);let i=n*n,p=i*n,m=e=>(2*p-3*i+1)*s[e]+(p-2*i+n)*(c[e]-o[e])*t[a]+(3*i-2*p)*c[e]+(p-i)*(l[e]-s[e])*t[a+1];r.push([m(0),m(1)])}}return r}var a6=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],o6=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],s6=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],c6=e=>{let t=Math.hypot(...e)||1;return[e[0]/t,e[1]/t,e[2]/t]};function l6(e,t=!1){let n=e.length,r=e[0].length,i=e.map(e=>e.map(()=>[0,0,0])),a=t?r:r-1;for(let t=0;t<n-1;t++)for(let n=0;n<a;n++){let a=(n+1)%r,o=e[t][n],s=e[t][a],c=e[t+1][n],l=o6(a6(e[t+1][a],o),a6(s,c));for(let e of[i[t][n],i[t][a],i[t+1][n],i[t+1][a]])for(let t=0;t<3;t++)e[t]+=l[t]}for(let e of i)for(let t=0;t<r;t++)e[t]=c6(e[t]);return i}var u6={black:[789775,.5,0,0,.8],gloss:[526602,.12,0,0,1],matte:[197379,1,0,0,.08],dark:[657931,.8,0,0,.3],rubber:[1118482,.85,0,0,.8],carbon:[921361,.22,0,1,1],carbonIn:[1250327,.3,0,1,.55],chrome:[0xdfe1e3,.07,1,0,1],satin:[0x9a9da1,.3,1,0,1],alu:[0xb9bcc0,.34,1,0,.7],steel:[5921888,.38,1,0,.6],titan:[7169632,.3,1,0,.8],mesh:[1250326,.45,.5,2,.7],reflector:[0xc9ccd0,.16,1,0,.55],housing:[723982,.28,.3,0,.45],cloth:[2105895,.95,0,3,.6],clothIn:[2369067,.95,0,3,.5],cage:[8224900,.4,.1,0,.5],floorIn:[789774,.95,0,0,.3],red:[0xb3140c,.42,0,0,.8],yellow:[0xe0a800,.4,0,0,.8],blue:[1789870,.35,.4,0,.8],green:[1542716,.5,0,0,.8],white:[0xe9e7e0,.5,0,0,.8],suit:[2046550,.9,0,3,.75],helmet:[0xf1eee6,.14,0,0,1],visor:[526605,.05,.6,0,1],glove:[2895412,.85,0,3,.8],accent:[0xe8481c,.4,0,0,.8],leather:[5911584,.6,0,0,.7],mark:[0xe8481c,.6,0,0,.8]},d6=new q;function f6(e,t={}){let n=u6[e];return d6.set(t.color??n[0]),{c:[d6.r,d6.g,d6.b],r:[t.rough??n[1],t.metal??n[2],t.pat??n[3],t.occ??n[4]]}}var p6={},m6=e=>typeof e==`string`?p6[e]||=f6(e):e,h6=class{constructor(e,t=0){this.trim=e,this.low=t,this.p=[],this.n=[],this.u=[],this.c=[],this.r=[],this.i=[]}get count(){return this.p.length/3}v(e,t,n,r){this.p.push(e[0],e[1],e[2]),this.n.push(t[0],t[1],t[2]),this.u.push(n[0],n[1]),this.trim&&(this.c.push(...r.c),this.r.push(...r.r))}grid(e,{uv:t,closed:n=!1,from:r,out:i,skip:a,nrm:o,st:s,weld:c}={}){this.trim&&(s=m6(s||`black`));let l=e.length,u=e[0].length,d=n?u:u-1,f=o||l6(e,n),p=!1;if(c)for(let e of f){let t=c6([0,1,2].map(t=>e[0][t]+e[u-1][t]));e[0]=t,e[u-1]=t}let m=(t,n)=>{let r=(n+1)%u;return o6(a6(e[t+1][r],e[t][n]),a6(e[t][r],e[t+1][n]))};if(o||r||i){let t=0;for(let n=0;n<l-1;n++)for(let a=0;a<d;a++){let s=m(n,a);t+=s6(s,o?o[n][a]:r?a6(e[n][a],r):typeof i==`function`?i(n,a):i)}p=t<0}p&&!o&&(f=f.map(e=>e.map(e=>[-e[0],-e[1],-e[2]])));let h=this.count;for(let n=0;n<l;n++)for(let r=0;r<u;r++)this.v(e[n][r],f[n][r],t?t(n,r,e[n][r]):this.box(e[n][r],f[n][r]),typeof s==`function`?s(n,r):s);for(let e=0;e<l-1;e++)for(let t=0;t<d;t++){if(a?.(e,t))continue;let n=(t+1)%u,r=h+e*u+t,i=h+e*u+n,o=h+(e+1)*u+t,s=h+(e+1)*u+n;p?this.i.push(r,i,o,i,s,o):this.i.push(r,o,i,i,o,s)}return this}geo(e,t,n){n&&e.applyMatrix4(n),e.attributes.normal||e.computeVertexNormals();let r=typeof t==`function`?t:null;this.trim&&!r&&(t=m6(t||`black`));let i=e.attributes.position,a=e.attributes.normal,o=this.trim?null:e.attributes.uv,s=this.count;for(let e=0;e<i.count;e++){let n=[i.getX(e),i.getY(e),i.getZ(e)],s=[a.getX(e),a.getY(e),a.getZ(e)];this.v(n,s,o?[o.getX(e),o.getY(e)]:this.box(n,s),r?m6(r(n,s)):t)}if(e.index)for(let t of e.index.array)this.i.push(t+s);else for(let e=0;e<i.count;e++)this.i.push(e+s);return e.dispose(),this}box(e,t){let n=Math.abs(t[0]),r=Math.abs(t[1]),i=Math.abs(t[2]);return n>r&&n>i?[e[2],e[1]]:r>i?[e[0],e[2]]:[e[0],e[1]]}block(e,t,n,r,i,a,o,{rx:s=0,ry:c=0,rz:l=0,bevel:u=0}={}){this.low&&(u=0);let d;if(u){let r=new vl,i=e/2-u,a=t/2-u;r.moveTo(-i,-a),r.lineTo(i,-a),r.lineTo(i,a),r.lineTo(-i,a),d=new nd(r,{depth:Math.max(5e-4,n-2*u),bevelSize:u,bevelThickness:u,bevelSegments:2,steps:1}).translate(0,0,-n/2+u)}else d=new gc(e,t,n);return this.geo(d,o,new sr().compose(new K(r,i,a),new dn().setFromEuler(new _r(s,c,l)),new K(1,1,1)))}tube(e,t,n,{n:r,k:i=8,closed:a=!1,tension:o=.5}={}){let s=new il(e.map(e=>new K(...e)),a,`catmullrom`,o);return r||=Math.max(8,e.length*4),this.low&&(r=Math.ceil(r*.45),i=Math.min(i,5)),this.geo(new ud(s,r,t,i,a),n)}cyl(e,t,n,r,i,a,o,{axis:s=`y`,n:c=20,open:l=!1,rx:u=0}={}){this.low&&(c=Math.min(c,8));let d=new yc(e,t,n,c,1,l);return s===`x`&&d.rotateZ(-Math.PI/2),s===`z`&&d.rotateX(Math.PI/2),u&&d.rotateX(u),this.geo(d.translate(r,i,a),o)}build(){let e=new go,t=(e,t)=>new Ea(new Float32Array(e),t);return e.setAttribute(`position`,t(this.p,3)),e.setAttribute(`normal`,t(this.n,3)),e.setAttribute(`uv`,t(this.u,2)),this.trim&&(e.setAttribute(`color`,t(this.c,3)),e.setAttribute(`rm`,t(this.r,4))),e.setIndex(new Ea(this.count>65535?new Uint32Array(this.i):new Uint16Array(this.i),1)),e}};function g6(e,t=.03,n=4,r=.05){let i=[],a=e.length;for(let o=0;o<a;o++){let s=e[(o+a-1)%a],c=e[o],l=e[(o+1)%a],u=Math.hypot(s[0]-c[0],s[1]-c[1]),d=Math.hypot(l[0]-c[0],l[1]-c[1]),f=Math.min(t,u*.45,d*.45),p=[Z(c[0],s[0],f/u),Z(c[1],s[1],f/u)],m=[Z(c[0],l[0],f/d),Z(c[1],l[1],f/d)];for(let e=0;e<=n;e++){let t=e/n;i.push([0,1].map(e=>(1-t)**2*p[e]+2*t*(1-t)*c[e]+t*t*m[e]))}let h=e[(o+2)%a],g=Math.hypot(h[0]-l[0],h[1]-l[1]),_=Math.min(t,d*.45,g*.45),v=[Z(l[0],c[0],_/d),Z(l[1],c[1],_/d)],y=Math.hypot(v[0]-m[0],v[1]-m[1]),b=Math.floor(y/r);for(let e=1;e<b;e++)i.push([Z(m[0],v[0],e/b),Z(m[1],v[1],e/b)])}return i}function _6(e){let t=0,n=e.length;for(let r=0;r<n;r++){let i=e[r],a=e[(r+1)%n];t+=i[0]*a[1]-a[0]*i[1]}let r=t>0?1:-1;return e.map((t,i)=>{let a=e[(i+n-1)%n],o=e[(i+1)%n],s=(o[1]-a[1])*r,c=-(o[0]-a[0])*r,l=Math.hypot(s,c)||1;return[s/l,c/l]})}var v6=(e,t)=>{let n=_6(e);return e.map((e,r)=>[e[0]+n[r][0]*t,e[1]+n[r][1]*t])},y6={gt:{yb:[[0,.15],[.08,.1],[.9,.11],[1,.2]],sill:[[0,.8],[.07,.9],[.216,.93],[.4,.895],[.6,.895],[.784,.94],[1,.84]],wl:[[0,.84],[.05,.94],[.216,.975],[.36,.9],[.55,.895],[.784,.975],[.93,.955],[1,.885]],yl:[[0,.24],[1,.32]],wm:[[0,.82],[.03,.9],[.09,.955],[.216,.982],[.34,.93],[.5,.925],[.65,.955],[.784,.985],[.92,.965],[1,.9]],ym:[[0,.4],[.216,.54],[.5,.56],[.784,.62],[1,.6]],ws:[[0,.73],[.05,.815],[.216,.905],[.36,.865],[.55,.865],[.784,.915],[.95,.885],[1,.84]],ys:[[0,.5],[.05,.585],[.13,.69],[.216,.765],[.32,.74],[.45,.745],[.62,.81],[.784,.885],[.92,.875],[1,.845]],wd:[[0,.54],[.216,.66],[.5,.68],[.784,.7],[1,.66]],yd:[[0,.535],[.05,.615],[.13,.69],[.216,.75],[.33,.78],[.5,.8],[.7,.85],[.9,.9],[1,.91]],yc:[[0,.555],[.05,.64],[.13,.72],[.216,.785],[.33,.84],[.5,.85],[.75,.87],[.9,.915],[1,.93]],T:[.4,.42,.4,.13,.3,.42],bendF:.2,bendR:.09,rakeF:.2,rakeR:-.1,lip:[.05,.04],bul:[.05,.03],bumps:[[.21,.77,.07,.1,.035],[.79,.8,.075,.1,.03]],sculpt:[[.36,.66,.43,.11,-.022]],cab:{t:[.31,.93],y:[[.31,.82],[.345,.875],[.4,.985],[.46,1.105],[.52,1.195],[.58,1.235],[.64,1.228],[.72,1.17],[.82,1.055],[.93,.915]],b:[[.31,.68],[.4,.775],[.6,.795],[.72,.76],[.85,.65],[.93,.5]],r:[[.31,.62],[.42,.59],[.52,.55],[.62,.535],[.75,.49],[.93,.42]],bend:[.2,0],glass:{front:[[.322,1],[.335,.52],[.5,.505],[.512,1]],side:[[[.412,.1],[.51,.375],[.603,.385],[.606,.09]],[[.62,.09],[.62,.385],[.69,.36],[.75,.2],[.735,.1]]],rear:[[.672,1],[.68,.54],[.845,.53],[.862,1]]}},arch:[.378,.398],flare:[.03,.012],roll:.615,open:{front:[{p:[[-.47,.2],[.47,.2],[.55,.385],[-.55,.385]],r:.045,kind:`mesh`},{p:[[.6,.19],[.705,.21],[.72,.36],[.64,.4]],r:.025,kind:`duct`,both:!0}],rear:[{p:[[-.78,.665],[.78,.665],[.765,.79],[-.765,.79]],r:.03,kind:`tail`},{p:[[-.66,.19],[.66,.19],[.58,.43],[-.58,.43]],r:.04,kind:`open`},{p:[[.7,.32],[.79,.32],[.8,.57],[.72,.59]],r:.02,kind:`slats`,n:5,both:!0}],side:[{p:[[.012,.455],[.1,.56],[.142,.665],[.118,.672],[.014,.535]],r:.02,kind:`lamp`},{p:[[.306,.27],[.336,.27],[.35,.6],[.322,.64]],r:.02,kind:`slats`,n:4},{p:[[.648,.46],[.684,.6],[.682,.735],[.662,.73]],r:.02,kind:`duct`},{p:[[.905,.3],[.94,.3],[.945,.5],[.912,.54]],r:.02,kind:`slats`,n:4}],top:[{p:[[.17,.14],[.24,.12],[.255,.42],[.2,.47]],r:.03,kind:`slats`,n:5},...[0,1,2,3].map(e=>({p:[[.186+e*.0165,.71],[.195+e*.0165,.71],[.195+e*.0165,.83],[.186+e*.0165,.83]],r:.012,kind:`duct`,fine:!0}))]},rim:{n:10,col:2500652,type:`y`,lip:0x9a9da1,disc:.78},cal:0xd9a400,seat:[-.37,.42,.3],exhaust:{x:[-.11,.11],y:.438,r:.046,cut:!0},splitter:.1},cup:{yb:[[0,.19],[.1,.16],[.9,.17],[1,.25]],sill:[[0,.68],[.08,.77],[.19,.8],[.5,.785],[.81,.8],[1,.72]],wl:[[0,.72],[.05,.81],[.19,.858],[.36,.815],[.6,.815],[.81,.858],[.95,.835],[1,.78]],yl:[[0,.32],[1,.36]],wm:[[0,.71],[.04,.8],[.1,.84],[.19,.864],[.35,.838],[.6,.842],[.81,.866],[.95,.84],[1,.79]],ym:[[0,.47],[.19,.6],[.8,.64],[1,.62]],ws:[[0,.63],[.05,.73],[.19,.8],[.4,.795],[.7,.8],[.9,.785],[1,.725]],ys:[[0,.59],[.05,.675],[.12,.755],[.19,.81],[.3,.855],[.5,.885],[.8,.925],[1,.91]],wd:[[0,.46],[.19,.6],[.4,.67],[1,.61]],yd:[[0,.63],[.05,.72],[.12,.8],[.19,.855],[.28,.905],[.5,.925],[1,.94]],yc:[[0,.65],[.05,.745],[.12,.83],[.19,.885],[.28,.94],[.5,.945],[1,.95]],T:[.4,.42,.4,.15,.3,.42],bendF:.17,bendR:.1,rakeF:.16,rakeR:.1,lip:[.06,.06],bul:[.05,.035],bumps:[[.19,.66,.08,.12,.02]],sculpt:[[.3,.7,.46,.1,-.016]],cab:{t:[.215,.985],y:[[.215,.9],[.26,.98],[.33,1.13],[.4,1.275],[.46,1.355],[.54,1.395],[.7,1.39],[.84,1.345],[.9,1.27],[.94,1.14],[.985,.95]],b:[[.215,.62],[.3,.745],[.45,.775],[.8,.77],[.93,.72],[.985,.66]],r:[[.215,.58],[.33,.575],[.46,.55],[.8,.53],[.9,.53],[.985,.59]],bend:[.17,.05],glass:{front:[[.228,1],[.238,.52],[.432,.505],[.445,1]],side:[[[.322,.09],[.425,.375],[.578,.385],[.578,.09]],[[.598,.09],[.598,.385],[.8,.38],[.838,.27],[.83,.1]]],rear:[[.888,1],[.89,.55],[.962,.53],[.968,1]]}},arch:[.345,.345],flare:[.018,.01],roll:.6,open:{front:[{p:[[-.44,.25],[.44,.25],[.36,.42],[-.36,.42]],r:.04,kind:`mesh`},{p:[[-.4,.525],[.4,.525],[.42,.57],[-.42,.57]],r:.02,kind:`slats`,n:2},{p:[[.5,.25],[.625,.27],[.625,.41],[.47,.44]],r:.03,kind:`duct`,both:!0,led:!0}],rear:[{p:[[.49,.6],[.7,.6],[.7,.87],[.54,.87]],r:.035,kind:`tail`,both:!0},{p:[[-.46,.29],[.46,.29],[.42,.39],[-.42,.39]],r:.03,kind:`mesh`}],side:[{p:[[.014,.5],[.085,.575],[.128,.7],[.112,.745],[.045,.69],[.018,.625]],r:.03,kind:`lamp`,twin:!0},{p:[[.928,.36],[.952,.36],[.952,.5],[.93,.52]],r:.015,kind:`slats`,n:3}],top:[{p:[[.14,.16],[.162,.15],[.172,.4],[.152,.42]],r:.015,kind:`duct`}]},rim:{n:7,col:0xe8e6df,type:`twin`,lip:0xd8d6cf,disc:.74,lugs:4},cal:0xc4201a,seat:[-.34,.55,.28],exhaust:{x:[.36],y:.27,r:.04},splitter:.05},roadster:{yb:[[0,.19],[.1,.14],[.9,.15],[1,.23]],sill:[[0,.66],[.07,.76],[.2,.8],[.5,.77],[.79,.81],[1,.69]],wl:[[0,.7],[.05,.8],[.2,.855],[.36,.8],[.55,.795],[.79,.862],[.94,.825],[1,.74]],yl:[[0,.29],[1,.34]],wm:[[0,.69],[.04,.795],[.1,.838],[.2,.864],[.36,.822],[.55,.822],[.79,.868],[.94,.835],[1,.755]],ym:[[0,.41],[.2,.54],[.8,.59],[1,.56]],ws:[[0,.58],[.05,.7],[.2,.785],[.36,.765],[.55,.77],[.79,.805],[.94,.765],[1,.68]],ys:[[0,.485],[.05,.56],[.12,.65],[.2,.715],[.32,.715],[.5,.73],[.65,.765],[.79,.815],[.92,.79],[1,.745]],wd:[[0,.42],[.2,.56],[.4,.61],[.79,.58],[1,.48]],yd:[[0,.52],[.05,.6],[.12,.685],[.2,.74],[.33,.775],[.5,.785],[.65,.82],[.8,.85],[.92,.83],[1,.79]],yc:[[0,.535],[.05,.615],[.12,.705],[.2,.775],[.33,.82],[.5,.815],[.68,.845],[.8,.86],[.92,.84],[1,.8]],T:[.4,.42,.4,.17,.32,.42],bendF:.24,bendR:.14,rakeF:.16,rakeR:.06,lip:[.07,.06],bul:[.06,.045],bumps:[[.2,.64,.08,.11,.04],[.79,.66,.08,.12,.025],[.72,.34,.055,.13,.05]],sculpt:[[.3,.7,.42,.1,-.024]],hole:{t:[.41,.665],w:.59},arch:[.348,.352],flare:[.014,.012],open:{front:[{p:[[-.34,.235],[.34,.235],[.45,.325],[.34,.415],[-.34,.415],[-.45,.325]],r:.09,kind:`mesh`},{p:[[.52,.235],[.6,.25],[.61,.34],[.53,.36]],r:.035,kind:`duct`,both:!0}],rear:[...[.395,.545].map(e=>({p:Array.from({length:12},(t,n)=>[e+.06*Math.cos(n*Math.PI/6),.64+.06*Math.sin(n*Math.PI/6)]),r:.03,kind:`tail`,round:!0,both:!0})),{p:[[-.42,.27],[.42,.27],[.38,.36],[-.38,.36]],r:.03,kind:`mesh`}],side:[{p:[[.03,.43],[.085,.485],[.128,.6],[.115,.655],[.055,.59],[.03,.52]],r:.045,kind:`lamp`,twin:!0},{p:[[.312,.4],[.338,.4],[.35,.585],[.326,.605]],r:.02,kind:`slats`,n:3}],top:[{p:[[.14,.3],[.215,.27],[.222,.33],[.15,.37]],r:.02,kind:`slats`,n:3}]},rim:{n:8,col:0xb9bcc0,type:`fat`,lip:0xd2d4d6,disc:.7,lugs:4},cal:2763824,seat:[-.35,.4,.3],exhaust:{x:[-.06,.06],y:.3,r:.036},splitter:.035},gt3r:{fam:`gt`,slick:!0,pos:{tub:[.375,.7],seat:.55,dash:.392,dy:-.055,door:[.348,.592],mirror:.372,strip:.014},yb:[[0,.14],[.08,.095],[.9,.105],[1,.2]],sill:[[0,.78],[.07,.89],[.229,.925],[.4,.885],[.6,.885],[.771,.95],[1,.86]],wl:[[0,.81],[.05,.92],[.229,.965],[.36,.895],[.55,.89],[.771,.985],[.92,.97],[1,.9]],yl:[[0,.24],[1,.32]],wm:[[0,.79],[.03,.88],[.09,.94],[.229,.975],[.35,.92],[.52,.912],[.66,.955],[.771,.994],[.9,.985],[1,.915]],ym:[[0,.4],[.229,.55],[.5,.56],[.771,.62],[1,.58]],ws:[[0,.72],[.04,.8],[.12,.862],[.229,.895],[.36,.85],[.52,.845],[.67,.88],[.771,.91],[.92,.88],[1,.81]],ys:[[0,.59],[.035,.7],[.075,.785],[.12,.825],[.18,.842],[.229,.84],[.33,.8],[.45,.795],[.62,.835],[.771,.885],[.88,.865],[1,.8]],wd:[[0,.5],[.1,.53],[.229,.56],[.33,.64],[.5,.68],[.771,.66],[1,.58]],yd:[[0,.575],[.05,.655],[.12,.715],[.2,.765],[.27,.805],[.33,.83],[.5,.84],[.7,.885],[.85,.9],[.93,.875],[1,.825]],yc:[[0,.585],[.05,.662],[.12,.725],[.2,.78],[.27,.826],[.33,.86],[.5,.86],[.75,.92],[.88,.915],[.94,.89],[1,.84]],T:[.4,.42,.4,.3,.34,.42],bendF:.3,bendR:.15,rakeF:.1,rakeR:.02,lip:[.075,.06],bul:[.06,.05],bumps:[[.21,.77,.085,.1,.03],[.785,.79,.085,.11,.03]],sculpt:[[.36,.64,.42,.11,-.024],[.62,.7,.66,.09,-.02]],cab:{t:[.28,.95],y:[[.28,.82],[.315,.9],[.365,1.02],[.415,1.13],[.46,1.205],[.505,1.243],[.56,1.247],[.63,1.215],[.73,1.135],[.84,1.03],[.95,.9]],b:[[.28,.7],[.365,.785],[.55,.8],[.7,.765],[.83,.66],[.95,.5]],r:[[.28,.64],[.38,.6],[.48,.56],[.6,.545],[.75,.47],[.95,.36]],bend:[.21,0],glass:{front:[[.292,1],[.304,.52],[.458,.505],[.471,1]],side:[[[.378,.1],[.468,.375],[.583,.39],[.592,.09]],[[.607,.09],[.6,.385],[.67,.345],[.752,.16],[.738,.09]]],rear:[[.618,1],[.63,.54],[.79,.53],[.805,1]]}},arch:[.383,.402],flare:[.032,.014],roll:.592,lid:[.828,.915],open:{front:[{p:[[-.5,.175],[.5,.175],[.58,.37],[-.58,.37]],r:.05,kind:`mesh`},{p:[[.64,.18],[.735,.205],[.745,.36],[.675,.385]],r:.03,kind:`duct`,both:!0,led:!0}],rear:[{p:[[-.79,.675],[.79,.675],[.775,.745],[-.775,.745]],r:.025,kind:`tail`,bar:.71},{p:[[-.66,.19],[.66,.19],[.58,.43],[-.58,.43]],r:.04,kind:`open`},{p:[[.71,.3],[.8,.3],[.81,.56],[.74,.58]],r:.02,kind:`slats`,n:5,both:!0}],side:[{p:[[.03,.535],[.07,.54],[.108,.615],[.114,.725],[.078,.745],[.038,.66]],r:.075,kind:`lamp`,twin:!0,four:!0},{p:[[.322,.27],[.352,.27],[.366,.58],[.338,.62]],r:.02,kind:`slats`,n:4},{p:[[.652,.52],[.676,.56],[.686,.74],[.668,.76]],r:.02,kind:`duct`},{p:[[.898,.3],[.935,.3],[.94,.5],[.905,.55]],r:.02,kind:`slats`,n:4}],top:[{p:[[.142,.045],[.222,.045],[.238,.36],[.168,.43]],r:.03,kind:`slats`,n:6},...[0,1,2,3].map(e=>({p:[[.2+e*.0165,.7],[.209+e*.0165,.7],[.209+e*.0165,.82],[.2+e*.0165,.82]],r:.012,kind:`duct`,fine:!0}))]},rim:{n:12,col:0xb98d2c,type:`y`,lip:0xa8abaf,disc:.78},cal:0xc4201a,seat:[-.36,.385,.3],exhaust:{x:[-.075,.075],y:.425,r:.046,cut:!0},splitter:.1},mx:{fam:`roadster`,slick:!0,cage:!0,yb:[[0,.17],[.1,.12],[.9,.13],[1,.22]],sill:[[0,.68],[.07,.78],[.205,.815],[.5,.775],[.795,.82],[1,.7]],wl:[[0,.72],[.05,.815],[.205,.866],[.36,.795],[.55,.79],[.795,.872],[.94,.84],[1,.75]],yl:[[0,.28],[1,.33]],wm:[[0,.71],[.04,.805],[.1,.848],[.205,.874],[.36,.815],[.55,.815],[.795,.878],[.94,.845],[1,.765]],ym:[[0,.42],[.205,.55],[.8,.6],[1,.57]],ws:[[0,.6],[.05,.72],[.205,.795],[.36,.755],[.55,.76],[.795,.81],[.94,.775],[1,.69]],ys:[[0,.5],[.05,.585],[.12,.68],[.205,.745],[.33,.72],[.5,.735],[.65,.775],[.795,.83],[.92,.805],[1,.76]],wd:[[0,.42],[.205,.55],[.4,.6],[.795,.57],[1,.48]],yd:[[0,.535],[.05,.61],[.12,.69],[.205,.74],[.33,.775],[.5,.785],[.65,.82],[.8,.85],[.92,.835],[1,.8]],yc:[[0,.55],[.05,.625],[.12,.71],[.205,.775],[.33,.82],[.5,.815],[.68,.845],[.8,.862],[.92,.848],[1,.81]],T:[.4,.42,.4,.2,.32,.42],bendF:.26,bendR:.15,rakeF:.2,rakeR:.08,lip:[.06,.055],bul:[.06,.045],bumps:[[.205,.66,.085,.11,.055],[.795,.67,.08,.12,.035]],sculpt:[[.29,.7,.4,.12,-.034]],hole:{t:[.41,.665],w:.59},arch:[.342,.345],flare:[.02,.014],open:{front:[{p:[[-.4,.2],[.4,.2],[.56,.3],[.44,.395],[-.44,.395],[-.56,.3]],r:.07,kind:`mesh`},{p:[[.6,.215],[.675,.235],[.685,.37],[.63,.4]],r:.03,kind:`duct`,both:!0,led:!0}],rear:[...[.41,.585].map((e,t)=>({p:Array.from({length:12},(n,r)=>[e+(t?.066:.05)*Math.cos(r*Math.PI/6),.655+(t?.066:.05)*Math.sin(r*Math.PI/6)]),r:.03,kind:`tail`,round:!0,both:!0})),{p:[[-.44,.24],[.44,.24],[.4,.35],[-.4,.35]],r:.03,kind:`mesh`}],side:[{p:[[.028,.515],[.085,.558],[.142,.655],[.13,.69],[.07,.64],[.03,.572]],r:.03,kind:`lamp`,twin:!0},{p:[[.31,.36],[.335,.36],[.348,.57],[.322,.595]],r:.02,kind:`slats`,n:4}],top:[{p:[[.18,.16],[.222,.15],[.234,.4],[.196,.43]],r:.02,kind:`slats`,n:4}]},rim:{n:7,col:2763824,type:`twin`,lip:0xc9ccd0,disc:.74,lugs:4},cal:0xc4201a,seat:[-.35,.4,.3],exhaust:{x:[.3],y:.27,r:.042},splitter:.06}},b6=(e,t)=>Object.fromEntries([`sill`,`wl`,`wm`,`ws`,`wd`].map(n=>[n,e[n].map(([e,n])=>[e,n*t])]));y6.clio={...y6.cup,...b6(y6.cup,1.034),fam:`cup`,slick:!0,wing:{t:.872,y:1.325,w:1.24,ch:.34},ys:[[0,.635],[.05,.735],[.12,.805],[.182,.845],[.3,.868],[.5,.89],[.8,.945],[1,.925]],yd:[[0,.685],[.05,.785],[.12,.85],[.182,.888],[.28,.92],[.5,.935],[1,.955]],yc:[[0,.705],[.05,.81],[.12,.872],[.182,.91],[.28,.95],[.5,.955],[1,.965]],bendF:.19,bendR:.11,rakeF:.1,rakeR:.08,bumps:[[.182,.69,.08,.12,.02],[.815,.72,.08,.1,.012]],sculpt:[[.29,.7,.42,.12,-.032]],cab:{...y6.cup.cab,y:[[.215,.905],[.26,.985],[.33,1.125],[.4,1.265],[.46,1.345],[.54,1.385],[.68,1.372],[.82,1.31],[.89,1.23],[.935,1.115],[.985,.96]],glass:{...y6.cup.cab.glass,side:[[[.322,.09],[.425,.375],[.578,.385],[.578,.09]],[[.598,.09],[.598,.385],[.765,.37],[.818,.25],[.795,.12]]]}},arch:[.35,.35],flare:[.024,.01],open:{front:[{p:[[-.52,.2],[.52,.2],[.46,.4],[-.46,.4]],r:.04,kind:`mesh`},{p:[[-.4,.575],[.4,.575],[.44,.655],[-.44,.655]],r:.025,kind:`mesh`},{p:[[.58,.22],[.67,.24],[.665,.42],[.6,.44]],r:.025,kind:`duct`,both:!0,led:!0}],rear:[{p:[[.36,.725],[.75,.7],[.755,.82],[.385,.8]],r:.03,kind:`tail`,both:!0},{p:[[-.5,.27],[.5,.27],[.45,.39],[-.45,.39]],r:.03,kind:`mesh`}],side:[{p:[[.012,.6],[.075,.65],[.135,.752],[.122,.785],[.055,.745],[.014,.675]],r:.025,kind:`lamp`,twin:!0},{p:[[.93,.34],[.955,.34],[.955,.5],[.932,.53]],r:.015,kind:`slats`,n:4}],top:[{p:[[.13,.2],[.165,.18],[.176,.42],[.142,.44]],r:.015,kind:`slats`,n:3}]},rim:{n:6,col:1513499,type:`twin`,lip:9409432,disc:.76},cal:0xd9a400,exhaust:{x:[-.3],y:.24,r:.042},splitter:.065},y6.p206={...y6.cup,...b6(y6.cup,.966),fam:`cup`,street:!0,wing:{t:.872,y:1.352,w:1,ch:.2,paint:!0},ys:[[0,.525],[.05,.622],[.12,.72],[.182,.79],[.3,.862],[.5,.888],[.8,.925],[1,.905]],yd:[[0,.568],[.05,.668],[.12,.77],[.182,.842],[.26,.905],[.5,.93],[1,.945]],yc:[[0,.59],[.05,.695],[.12,.802],[.182,.876],[.26,.945],[.5,.955],[1,.96]],bendF:.25,bendR:.14,rakeF:.24,rakeR:.12,bumps:[[.182,.62,.08,.13,.012]],sculpt:[[.3,.7,.46,.1,-.012]],cab:{...y6.cup.cab,t:[.2,.985],y:[[.2,.895],[.25,.985],[.32,1.135],[.39,1.28],[.45,1.37],[.53,1.422],[.66,1.42],[.8,1.37],[.88,1.285],[.935,1.135],[.985,.95]],b:[[.2,.6],[.29,.725],[.45,.75],[.8,.745],[.93,.7],[.985,.64]],r:[[.2,.56],[.33,.555],[.46,.535],[.8,.515],[.9,.515],[.985,.57]],glass:{front:[[.213,1],[.224,.52],[.422,.505],[.435,1]],side:[[[.312,.09],[.415,.375],[.578,.385],[.578,.09]],[[.598,.09],[.598,.385],[.765,.372],[.82,.24],[.812,.1]]],rear:[[.886,1],[.888,.55],[.957,.53],[.964,1]]}},arch:[.342,.342],flare:[.013,.01],open:{front:[{p:[[-.47,.21],[.47,.21],[.4,.37],[-.4,.37]],r:.05,kind:`mesh`},{p:[[-.3,.51],[.3,.51],[.27,.55],[-.27,.55]],r:.015,kind:`slats`,n:1},{p:[[.53,.235],[.625,.255],[.615,.335],[.53,.335]],r:.03,kind:`duct`,both:!0}],rear:[{p:[[.52,.61],[.695,.6],[.715,.82],[.6,.87]],r:.035,kind:`tail`,both:!0},{p:[[-.4,.27],[.4,.27],[.36,.33],[-.36,.33]],r:.02,kind:`slats`,n:2}],side:[{p:[[.012,.495],[.09,.575],[.182,.712],[.168,.748],[.08,.672],[.018,.565]],r:.03,kind:`lamp`,twin:!0}],top:[]},rim:{n:5,col:0xb4b7bb,type:`fat`,lip:0xd2d4d6,disc:.7,lugs:4},cal:2763824,exhaust:{x:[.44],y:.265,r:.042},splitter:.02},y6.brz={fam:`coupe`,street:!0,pos:{tub:[.385,.735],seat:.588,dash:.418,dy:-.03,door:[.352,.615],mirror:.378},yb:[[0,.19],[.1,.14],[.9,.15],[1,.25]],sill:[[0,.7],[.07,.79],[.198,.83],[.5,.8],[.802,.84],[1,.73]],wl:[[0,.73],[.05,.83],[.198,.875],[.36,.825],[.55,.82],[.802,.885],[.94,.855],[1,.78]],yl:[[0,.28],[1,.34]],wm:[[0,.72],[.04,.815],[.1,.86],[.198,.882],[.36,.845],[.55,.845],[.802,.887],[.94,.86],[1,.79]],ym:[[0,.42],[.198,.56],[.8,.62],[1,.6]],ws:[[0,.63],[.05,.74],[.198,.805],[.36,.79],[.55,.795],[.802,.83],[.94,.8],[1,.74]],ys:[[0,.53],[.05,.62],[.12,.71],[.198,.775],[.33,.775],[.5,.8],[.65,.83],[.802,.87],[.92,.87],[1,.855]],wd:[[0,.46],[.198,.59],[.4,.65],[.802,.63],[1,.57]],yd:[[0,.565],[.05,.65],[.12,.73],[.198,.79],[.3,.83],[.5,.85],[.7,.88],[.802,.905],[.92,.915],[1,.905]],yc:[[0,.58],[.05,.665],[.12,.745],[.198,.805],[.3,.86],[.5,.87],[.75,.9],[.88,.925],[1,.92]],T:[.4,.42,.4,.17,.32,.42],bendF:.24,bendR:.13,rakeF:.18,rakeR:.04,lip:[.065,.055],bul:[.055,.04],bumps:[[.195,.69,.08,.1,.04],[.795,.71,.08,.11,.03]],sculpt:[[.3,.7,.44,.11,-.024]],cab:{t:[.285,.92],y:[[.285,.82],[.33,.91],[.39,1.045],[.45,1.17],[.51,1.262],[.57,1.3],[.64,1.294],[.73,1.225],[.83,1.085],[.92,.93]],b:[[.285,.66],[.38,.75],[.55,.775],[.7,.745],[.84,.65],[.92,.52]],r:[[.285,.6],[.4,.58],[.5,.545],[.62,.53],[.75,.48],[.92,.41]],bend:[.19,0],glass:{front:[[.298,1],[.31,.52],[.488,.505],[.5,1]],side:[[[.366,.1],[.466,.372],[.6,.385],[.602,.09]],[[.618,.09],[.617,.385],[.685,.35],[.745,.18],[.73,.1]]],rear:[[.655,1],[.665,.54],[.835,.53],[.85,1]]}},arch:[.358,.36],flare:[.014,.012],open:{front:[{p:[[-.42,.2],[.42,.2],[.52,.29],[.42,.395],[-.42,.395],[-.52,.29]],r:.05,kind:`mesh`},{p:[[.585,.22],[.675,.245],[.675,.37],[.61,.39]],r:.03,kind:`duct`,both:!0}],rear:[{p:[[.4,.7],[.5,.64],[.74,.63],[.745,.775],[.47,.8]],r:.03,kind:`tail`,both:!0},{p:[[-.34,.27],[.34,.27],[.3,.37],[-.3,.37]],r:.03,kind:`slats`,n:3}],side:[{p:[[.024,.52],[.08,.56],[.138,.645],[.128,.69],[.065,.655],[.026,.585]],r:.03,kind:`lamp`,twin:!0},{p:[[.312,.38],[.332,.38],[.345,.56],[.322,.585]],r:.015,kind:`slats`,n:3}],top:[]},rim:{n:5,col:3816770,type:`twin`,lip:0x9a9da1,disc:.74,lugs:5},cal:2763824,seat:[-.36,.42,.3],exhaust:{x:[-.47,.47],y:.3,r:.046},splitter:.03};var x6=9,S6=4,C6=9,w6=class{constructor(e,t,n){let r=this.C={};for(let[t,n]of Object.entries(e))Array.isArray(n)&&Array.isArray(n[0])&&n[0].length===2&&(r[t]=r6(n));this.sh=e,this.spec=t,this.L=t.size[2],this.zf=(t.b-t.a)/2-this.L/2;let i=this.NT=[58,116,168][n],a=[[2,4,6,3,3],[3,7,8,6,6],[4,9,11,8,8]][n];this.ns=a.reduce((e,t)=>e+t,0)+1,this.side=a[0]+a[1]+a[2],this.ts=[];for(let e=0;e<=i;e++){let t=e/i;this.ts.push(e===i?1:t-.0275*Math.sin(t*2*Math.PI))}this.w0=r.wm(0),this.w1=r.wm(1),this.G=this.ts.map(t=>i6([[r.sill(t),r.yb(t)],[r.wl(t),r.yl(t)],[r.wm(t),r.ym(t)],[r.ws(t),r.ys(t)],[r.wd(t),r.yd(t)],[0,r.yc(t)]],e.T,a).map(([n,r])=>{for(let[i,a,o,s,c]of e.bumps)r+=c*Math.exp(-(((t-i)/o)**2)-((n-a)/s)**2)*X((r-.55)/.1,0,1);for(let[i,a,o,s,c]of e.sculpt){let e=X((t-i)/.07,0,1)*X((a-t)/.07,0,1);n+=c*e*e*(3-2*e)*Math.exp(-(((r-o)/s)**2))}return[n,r,this.Zt(t)+this.bend(n,r,t)]}));let o=this.ns,s=l6(this.G.map(e=>[...e,...e.slice(0,o-1).reverse().map(e=>[-e[0],e[1],e[2]])])),c=s[i>>1][this.side>>1][0]<0?-1:1;this.N=s.map(e=>e.slice(0,o).map(e=>[e[0]*c,e[1]*c,e[2]*c])),e.cab&&this.cabin(e.cab,n),this.openings(e,t)}Zt(e){return this.zf+e*this.L}tz(e){return(e-this.zf)/this.L}bend(e,t,n){let r=this.sh;return n<.17?(1-n/.17)**2*(r.bendF*Math.abs(e/this.w0)**2.3+r.rakeF*(t-.35)):n>.87?-(((n-.87)/.13)**2)*(r.bendR*Math.abs(e/this.w1)**2.3+r.rakeR*(t-.55)):0}scanY(e,t){let n=this.G[e],r=this.N[e],i=this.ns-1,a=0;if(t<=n[0][1])return[n[0][0],t,n[0][2],...r[0]];for(;a<i&&n[a+1][1]<t;)a++;if(a>=i||n[a+1][0]<.4)return a=this.side,[n[a][0],t,n[a][2],...r[a]];let o=n[a],s=n[a+1],c=(t-o[1])/(s[1]-o[1]||1);return[Z(o[0],s[0],c),t,Z(o[2],s[2],c),Z(r[a][0],r[a+1][0],c),Z(r[a][1],r[a+1][1],c),Z(r[a][2],r[a+1][2],c)]}scanX(e,t){let n=this.G[e],r=this.N[e],i=this.ns-1;for(;i>1&&n[i-1][0]<t;)i--;let a=n[i],o=n[i-1],s=X((t-a[0])/(o[0]-a[0]||1),0,1);return[t,Z(a[1],o[1],s),Z(a[2],o[2],s),Z(r[i][0],r[i-1][0],s),Z(r[i][1],r[i-1][1],s),Z(r[i][2],r[i-1][2],s)]}at(e,t,n){let r=X(this.tz(t),0,1),i;for(let a=0;a<6;a++){let a=X(this.idx(r),0,this.NT-1),o=X((r-this.ts[a])/(this.ts[a+1]-this.ts[a]),0,1),s=this[e](a,n),c=this[e](a+1,n);i=s.map((e,t)=>Z(e,c[t],o));let l=t-i[2];if(Math.abs(l)<2e-4)break;r=X(r+l/this.L,0,1)}return i}zOf(e,t,n){let r=X(this.idx(t),0,this.NT-1),i=(t-this.ts[r])/(this.ts[r+1]-this.ts[r]);return Z(this[e](r,n)[2],this[e](r+1,n)[2],i)}idx(e){let t=0,n=this.NT;for(;n-t>1;){let r=t+n>>1;this.ts[r]<=e?t=r:n=r}return t}sideAt(e){return(t,n,r=0)=>{let i=this.at(`scanY`,t,n);return[(i[0]+i[3]*r)*e,n+i[4]*r,i[2]+i[5]*r]}}topAt(){return(e,t,n=0)=>{let r=t<0?-1:1,i=this.at(`scanX`,e,Math.abs(t));return[(i[0]+i[3]*n)*r,i[1]+i[4]*n,i[2]+i[5]*n]}}faceZ(e,t,n){let r=this.G[e?this.NT:0],i=r[0][1],a=r[this.ns-1][1],o=e?this.w1:this.w0,s=(n-(i+a)/2)/((a-i)/2);return this.Zt(e)+this.bend(t,n,e)+(e?1:-1)*(this.sh.lip[e]+this.sh.bul[e]*(1-(t/o)**2)*(1-s*s*.6))}faceAt(e){return(t,n,r=0)=>{let i=.01,a=this.faceZ(e,t,n),o=(this.faceZ(e,t+i,n)-this.faceZ(e,t-i,n))/(2*i),s=(this.faceZ(e,t,n+i)-this.faceZ(e,t,n-i))/(2*i),c=e?1:-1,l=c6([-o*c,-s*c,c]);return[t+l[0]*r,n+l[1]*r,a+l[2]*r]}}cabin(e,t){let n=r6(e.y),r=r6(e.b),i=r6(e.r),a=this.C,o=[28,60,96][t],[s,c]=e.t;this.ct=Array.from({length:o+1},(e,t)=>Z(s,c,t/o)),this.cr=22,this.cg=this.ct.map(t=>{let o=Math.min(a.yd(t),a.ys(t)+.06)-.05,l=n(t),u=r(t),d=i(t),f=Math.min(.045,Math.max(0,l-o)*.2),p=Math.max(o,l-f-.03),m=[];for(let e=0;e<=x6;e++){let t=e/x6;m.push([Z(u,d+.035,t)+Math.sin(t*Math.PI)*.026,Z(o,p,t)])}for(let e=1;e<=S6;e++){let t=e/S6*Math.PI/2;m.push([d+.035-(1-Math.cos(t))*.07,Z(p,l-f*.82,Math.sin(t))])}let[h,g]=m[m.length-1];for(let e=1;e<=C6;e++){let t=e/C6;m.push([h*(1-t),Z(g,l,1-(1-t)**2)])}let _=Math.max(0,1-(t-s)/.24)**2,v=Math.max(0,1-(c-t)/.16)**2;return m.map(([n,r])=>[n,r,this.Zt(t)+(_*e.bend[0]-v*e.bend[1])*Math.min(1.2,Math.abs(n/.62))**2])});let l=this.cr,u=l6(this.cg.map(e=>[...e,...e.slice(0,l).reverse().map(e=>[-e[0],e[1],e[2]])])),d=u[o>>1][4][0]<0?-1:1;this.cn=u.map(e=>e.slice(0,l+1).map(e=>[e[0]*d,e[1]*d,e[2]*d]))}rowW(e){return e<=x6?.4*e/x6:e<=13?.4+.1*(e-x6)/S6:.5+.5*(e-x6-S6)/C6}wRow(e){return e<=.4?e/.4*x6:e<=.5?x6+(e-.4)/.1*S6:13+(e-.5)/.5*C6}cabAt(e){return(t,n,r=0)=>{let i=this.sh.cab,a=this.ct.length-1,o=X((t-i.t[0])/(i.t[1]-i.t[0])*a,0,a-1e-6),s=Math.floor(o),c=X(this.wRow(n),0,this.cr-1e-6),l=Math.floor(c),u=o-s,d=c-l,f=(e,t)=>Z(Z(e[s][l][t],e[s][l+1][t],d),Z(e[s+1][l][t],e[s+1][l+1][t],d),u);return[(f(this.cg,0)+f(this.cn,0)*r)*e,f(this.cg,1)+f(this.cn,1)*r,f(this.cg,2)+f(this.cn,2)*r]}}openings(e,t){this.cuts=[];let n=(e,t,n,r)=>this.cuts.push({...t,on:e,s:n,q:r,out:g6(r,t.r,4,e===`side`||e===`top`?.06:.07)});for(let t of e.open.side)for(let e of[1,-1])n(`side`,t,e,t.p.map(([e,t])=>[this.zOf(`scanY`,e,t),t]));for(let t of e.open.top)for(let e of[1,-1])n(`top`,t,e,t.p.map(([t,n])=>[this.zOf(`scanX`,t,n),n*e]));for(let t of[`front`,`rear`])for(let r of e.open[t])for(let e of r.both?[1,-1]:[1])n(t,r,e,r.p.map(([t,n])=>[t*e,n]));this.wheelIn=Math.min(...t.track)/2-t.tyre.width/2-.015,this.wells=[0,1].map(n=>({z:n?t.b:-t.a,y:t.radius[n],R:e.arch[n]}))}on(e){return e.on===`side`?this.sideAt(e.s):e.on===`top`?this.topAt():this.faceAt(e.on===`front`?0:1)}},T6=2048,E6=3072;function eb(e){let{L:t,zf:n}=e,r=e.sh.cab?.t||[0,1];return{side:e=>(r,i)=>[(r-n)/t*T6,(e>0?512:1024)-i*512],top:(e,r)=>[(e-n)/t*T6,1280+r*256],front:(e,t)=>[512-e*512,2048-t*512],rear:(e,t)=>[1536+e*512,2048-t*512],cab:e=>(t,n)=>[(t-r[0])/(r[1]-r[0])*T6,2560-e*(1-n)*512],uv:e=>[e[0]/T6,1-e[1]/E6]}}var tb=(e,t)=>t.on===`side`?e.side(t.s):e[t.on];function nb(e,t,n,r,i,a){let o=e.sh,s=!!o.street,c=e.spec.id,l=e.spec.tag,u=eb(e),d=i/T6,f=new q(n).getHSL({}),p=f.l<.3,m=e=>e*T6,h=t===`cup`?0:.55,g={gt:{a:`#f4e9d4`,b:`#17191d`,c:`#f2b705`},cup:{a:p?`#f4e9d4`:`#14181d`,b:p?`#e8481c`:`#fbf8f0`,c:`#e8481c`},roadster:{a:`#f3ead7`,b:`#1b1d20`,c:`#d9a400`},gt3r:{a:p?`#f4e9d4`:`#c8102e`,b:`#15171b`,c:`#c8102e`},clio:{a:`#f2b705`,b:`#15171b`,c:`#f2b705`},p206:{a:f.l<.15?`#c9ccd0`:`#17191c`,b:`#15171b`,c:`#24272c`},brz:{a:p||f.l<.5?`#e9ebee`:`#24272c`,b:`#15171b`,c:`#24272c`},mx:{a:f.l>.7?`#c3142d`:`#fbf8f0`,b:`#15171b`,c:`#f2b705`}}[c]||{},_=(i,a)=>{i.setTransform(d,0,0,d,0,0),i.lineJoin=`round`,i.lineCap=`round`;let f=e=>a===0?e:a===1?`rgb(255,${h?88:110},${Math.round(h*255)})`:`#808080`,_=e=>a===0?e:a===1?`#ff6a00`:`#838383`,v=e=>a===0?e:a===1?`#208c00`:`#7c7c7c`,y=(e,t)=>{i.fillStyle=e,i.beginPath(),t(),i.fill()},b=(e,t)=>e.forEach((e,n)=>{let r=t?t(e[0],e[1]):e;i[n?`lineTo`:`moveTo`](r[0],r[1])}),x=(e,t)=>{a===1?(i.strokeStyle=`#309000`,i.lineWidth=3.4):a===0&&(i.strokeStyle=`rgba(4,4,6,.9)`,i.lineWidth=2.6);let n=()=>{i.beginPath(),b(e),t&&i.closePath(),i.stroke()};if(a===2)for(let[e,t]of[[11,`#8a8a8a`],[7.5,`#6a6a6a`],[4,`#101010`]])i.lineWidth=e,i.strokeStyle=t,n();else n()},S=(e,t,n)=>{if(a===2)for(let r=6;r>0;r--)i.strokeStyle=`rgba(${n>0?`255,255,255`:`0,0,0`},.05)`,i.lineWidth=t*r/6,i.beginPath(),b(e),i.stroke()},C=(e,t,n,r,o,{flip:s,rot:c=0,font:l=`900`,align:u=`center`,sx:d=1}={})=>{a!==2&&(i.save(),i.translate(t,n),i.rotate(c),i.scale((s?-1:1)*d,1),i.font=`${l} ${r}px "Arial Black",Arial,sans-serif`,i.fillStyle=_(o),i.textAlign=u,i.textBaseline=`middle`,i.fillText(e,0,0),i.restore())},w=(e,t,n,r,a)=>{i.save(),i.beginPath(),i.rect(e,t,n,r),i.clip(),a(),i.restore()};i.fillStyle=f(n),i.fillRect(0,0,T6,E6);for(let e of[1,-1]){let u=e>0?0:512,d=e=>u+512-e*512,p=e>0;w(0,u,T6,512,()=>{if(c===`gt3r`)y(_(g.b),()=>b([[m(.3),d(0)],[m(.36),d(.24)],[m(.62),d(.36)],[m(.75),d(.62)],[m(.84),d(1)],[m(1),d(1)],[m(1),d(0)]])),y(_(g.a),()=>b([[m(.3),d(.12)],[m(.355),d(.29)],[m(.61),d(.405)],[m(.735),d(.66)],[m(.815),d(1)],[m(.84),d(1)],[m(.755),d(.62)],[m(.625),d(.355)],[m(.365),d(.235)],[m(.325),d(.12)]])),y(_(g.b),()=>b([[0,d(0)],[0,d(.36)],[m(.05),d(.3)],[m(.16),d(.14)],[m(.2),d(0)]])),y(_(g.a),()=>b([[0,d(.36)],[m(.05),d(.3)],[m(.16),d(.14)],[m(.176),d(.14)],[m(.056),d(.335)],[0,d(.405)]]));else if(c===`mx`)y(_(g.a),()=>b([[0,d(0)],[0,d(.3)],[m(.32),d(.3)],[m(.5),d(.36)],[m(.7),d(.62)],[m(.79),d(1)],[m(1),d(1)],[m(1),d(0)]])),y(_(g.b),()=>b([[0,d(0)],[0,d(.235)],[m(.34),d(.235)],[m(.52),d(.285)],[m(.73),d(.56)],[m(.835),d(1)],[m(1),d(1)],[m(1),d(0)]])),y(_(n),()=>b([[m(.86),d(0)],[m(.945),d(1)],[m(1),d(1)],[m(1),d(0)]]));else if(c===`clio`){y(_(g.b),()=>b([[0,d(0)],[0,d(.3)],[m(.3),d(.27)],[m(.56),d(.34)],[m(.7),d(.6)],[m(.76),d(1)],[m(1),d(1)],[m(1),d(0)]]));for(let[e,t]of[[0,.035],[.055,.02],[.09,.01]])y(_(g.a),()=>b([[m(.6+e),d(.34)],[m(.6+e+t),d(.34)],[m(.755+e+t),d(1)],[m(.755+e),d(1)]]));y(_(g.a),()=>b([[0,d(.3)],[m(.3),d(.27)],[m(.56),d(.34)],[m(.6),d(.41)],[m(.555),d(.365)],[m(.3),d(.295)],[0,d(.325)]]))}else if(!s){if(t===`gt`)y(_(g.b),()=>b([[0,d(0)],[0,d(.2)],[m(.3),d(.2)],[m(.44),d(.25)],[m(.66),d(.44)],[m(.8),d(.86)],[m(.86),d(1)],[m(1),d(1)],[m(1),d(0)]])),y(_(g.a),()=>b([[0,d(.2)],[m(.3),d(.2)],[m(.44),d(.25)],[m(.66),d(.44)],[m(.8),d(.86)],[m(.86),d(1)],[m(.875),d(1)],[m(.812),d(.85)],[m(.668),d(.405)],[m(.445),d(.21)],[m(.3),d(.165)],[0,d(.165)]])),y(_(n),()=>b([[m(.7),d(.41)],[m(.725),d(.41)],[m(.86),d(1)],[m(.835),d(1)]].map(([e,t])=>[e+90,t])));else if(t===`cup`){y(_(g.a),()=>b([[0,d(0)],[0,d(.31)],[m(.3),d(.33)],[m(.62),d(.4)],[m(1),d(.62)],[m(1),d(0)]])),y(_(g.b),()=>b([[0,d(.31)],[m(.3),d(.33)],[m(.62),d(.4)],[m(1),d(.62)],[m(1),d(.58)],[m(.62),d(.375)],[m(.3),d(.31)],[0,d(.29)]]));for(let e=0;e<4;e++){let t=m(.655+e*.034),n=34-e*7;y(_(e===2?g.b:g.a),()=>b([[t,d(.42)],[t+n,d(.42)],[t+n+105,d(1)],[t+105,d(1)]]))}i.globalAlpha=1}else y(_(g.a),()=>i.rect(m(.27),d(.3),m(.44),12)),y(_(g.a),()=>i.rect(m(.27),d(.265),m(.44),5))}y(v(`#0b0c0e`),()=>i.rect(0,d(o.yb[1][1]+.05),T6,300));let u=m(o.pos?.door[0]??(t===`gt`?.375:o.cab?.325:.385)),h=m(o.pos?.door[1]??(t===`gt`?.625:o.cab?.595:.64)),w=d(.19),T=d(1);S([[m(.24),d(.6)],[h+120,d(.66)]],60,1),S([[m(.3),d(.3)],[h+60,d(.33)]],70,-1),x([[u+26,T],[u+6,d(.72)],[u,d(.5)],[u+10,d(.26)],[u+34,w],[h-40,w],[h-8,d(.3)],[h+12,d(.55)],[h+8,d(.74)],[h-10,T]]),x([[m(.088),d(.95)],[m(.093),d(.5)],[m(.115),d(.1)]]),x([[m(.895),d(1)],[m(.89),d(.5)],[m(.905),d(.1)]]);let E=h-100,D=d(t===`gt`?.655:o.cab?.76:.64);if(y(v(`#08090a`),()=>i.roundRect(E,D,74,15,7)),a===2&&y(`#303030`,()=>i.roundRect(E,D,74,15,7)),y(f(n),()=>i.roundRect(E+4,D+2,60,8,4)),e>0){let e=m(t===`gt`?.845:.865),n=d(t===`gt`?.77:o.cab?.78:.7);i.save(),i.translate(e,n);let r=Array.from({length:25},(e,t)=>[Math.cos(t/24*6.2832)*25,Math.sin(t/24*6.2832)*27]);x(r,!0),y(a===0?`#9b9da0`:a===1?`#0050ff`:`#909090`,()=>i.arc(0,0,12,0,7)),i.restore()}for(let[e,t]of[[m(.24),.2],[m(.29),.2],[m(.68),.2]])y(a===0?`#77797c`:a===1?`#0060ff`:`#a0a0a0`,()=>i.arc(e,d(t),4,0,7));let O=(u+h)/2+(t===`gt`?-16:0),k=d(t===`gt`?.515:t===`cup`?.585:.5),A=t===`gt`?76:72;s||(t===`gt`?(y(_(`#fbf8f0`),()=>i.roundRect(O-92,k-70,184,140,12)),y(_(g.b),()=>i.rect(O-92,k+42,184,28)),C(`GT · MIDBAR`,O,k+57,17,`#fbf8f0`,{flip:p}),C(String(r),O,k-10,104,`#14161a`,{flip:p})):(y(_(`#fbf8f0`),()=>i.arc(O,k,A,0,7)),a!==2&&(i.strokeStyle=_(`#14181c`),i.lineWidth=6,i.beginPath(),i.arc(O,k,A-5,0,7),i.stroke()),C(String(r),O,k+5,98,`#14161a`,{flip:p})));let j=`#f6efe2`;t===`gt`?(C(`NEGEV`,m(.925),d(.62),40,j,{flip:p,sx:1.1}),C(`MOTORSPORT`,m(.925),d(.555),17,j,{flip:p}),C(`DUNE TYRES`,m(.255),d(.86),20,g.a,{flip:p})):s?C(l,m(.8),d(c===`brz`?.74:.8),20,g.a,{flip:p,sx:1.2}):t===`cup`?c===`clio`&&(C(l,m(.42),d(.225),26,g.a,{flip:p,sx:1.1}),C(`NEGEV`,m(.915),d(.66),34,`#f6efe2`,{flip:p,sx:1.1})):C(c===`mx`?l:`GAZELLE RS`,m(c===`mx`?.46:.41),d(c===`mx`?.19:.225),26,g.a,{flip:p,sx:1.1})})}if(w(0,1024,T6,512,()=>{let e=e=>1280+e*256;if(!s){if(c===`clio`)y(_(g.b),()=>b([[0,e(-.3)],[m(.3),e(-.44)],[m(1),e(-.44)],[m(1),e(.1)],[m(.3),e(.1)],[0,e(-.04)]])),y(_(g.a),()=>b([[0,e(-.04)],[m(.3),e(.1)],[m(1),e(.1)],[m(1),e(.17)],[m(.3),e(.17)],[0,e(.03)]]));else if(c===`gt3r`){y(_(g.b),()=>i.rect(0,e(-.25),T6,128));for(let t of[-1,1])y(_(g.a),()=>i.rect(0,e(t*.285)-6,T6,12))}else c===`mx`?(y(_(g.a),()=>b([[0,e(-.36)],[m(.4),e(-.2)],[m(1),e(-.2)],[m(1),e(.2)],[m(.4),e(.2)],[0,e(.36)]])),y(_(g.b),()=>b([[0,e(-.2)],[m(.4),e(-.08)],[m(1),e(-.08)],[m(1),e(.08)],[m(.4),e(.08)],[0,e(.2)]]))):t===`gt`?(y(_(g.b),()=>i.rect(0,e(-.36),T6,76.8)),y(_(g.a),()=>i.rect(0,e(-.42),T6,11.52)),y(_(g.a),()=>i.rect(0,e(-.045),T6,6.4))):t===`cup`?(y(_(g.a),()=>b([[0,e(-.5)],[m(.3),e(-.24)],[m(1),e(-.24)],[m(1),e(.24)],[m(.3),e(.24)],[0,e(.5)]])),y(_(g.b),()=>i.rect(0,e(-.02),T6,10.24))):(y(_(g.a),()=>i.rect(0,e(-.17),T6,33.28)),y(_(g.a),()=>i.rect(0,e(.04),T6,33.28)))}let n=m(.055),r=m(c===`gt3r`?.285:o.cab?t===`cup`?.27:.345:.4),l=t===`gt`?.64:.58;x([[r,e(-l)],[m(.17),e(-l)],[m(.095),e(-l+.06)],[n+14,e(-l+.2)],[n,e(0)],[n+14,e(l-.2)],[m(.095),e(l-.06)],[m(.17),e(l)],[r,e(l)]]),t!==`cup`&&(x([[m(.975),e(-.6)],[m(.8),e(-.6)],[m(.72),e(-.52)]]),x([[m(.975),e(.6)],[m(.8),e(.6)],[m(.72),e(.52)]]),t===`roadster`&&x([[m(.71),e(-.56)],[m(.71),e(.56)]]));for(let n of[-1,1]){S([[m(.09),e(n*.3)],[r,e(n*.5)]],80,1);let o=m(t===`cup`?.085:.083),c=e(n*.42);s||y(a===0?`#b9bcc0`:a===1?`#0048ff`:`#a8a8a8`,()=>i.arc(o,c,9,0,7)),s||y(v(`#121315`),()=>i.arc(o,c,3.5,0,7))}}),w(0,1536,1024,512,()=>{let e=u.front,n=(t,n,r,a,o,s=6)=>{let c=e(t+r/2,n+a/2);y(o,()=>i.roundRect(c[0],c[1],r*512,a*512,s))};if(s)n(0,.1,2,.2,v(`#141517`));else if(c===`clio`)n(0,.1,2,.24,_(g.b)),n(0,.49,1.24,.05,_(g.a));else if(c===`gt3r`){n(0,.1,2,.16,_(g.b)),n(0,.6,.5,.4,_(g.b));for(let e of[-1,1])n(e*.285,.6,.047,.4,_(g.a))}else if(c===`mx`)n(0,.1,2,.3,_(g.b)),n(0,.62,.72,.4,_(g.a)),n(0,.62,.4,.4,_(g.b));else if(t===`gt`)n(0,.1,2,.16,_(g.b)),n(-.21,.6,.3,.5,_(g.b)),n(-.3975,.6,.045,.5,_(g.a)),n(-.0325,.6,.025,.5,_(g.a));else if(t===`cup`)n(0,.1,2,.28,_(g.a)),y(_(g.a),()=>b([[.5,.7],[.34,.43],[-.34,.43],[-.5,.7]],e));else for(let e of[-1,1])n(e*.105,.6,.13,.36,_(g.a));n(0,.1,2,.12,v(`#0b0c0e`));let a=e(t===`cup`?0:c===`gt`?.25:c===`gt3r`?.45:0,t===`gt`?.45:t===`cup`?.475:.465);t!==`roadster`&&!s&&C(t===`gt`?String(r):`MIDBAR`,a[0],a[1],t===`gt`?58:24,t===`cup`?g.b:c===`gt3r`&&!p?`#15171b`:`#fbf8f0`,{sx:1.1})}),w(1024,1536,1024,512,()=>{let e=u.rear,n=(t,n,r,a,o,s=6)=>{let c=e(t-r/2,n+a/2);y(o,()=>i.roundRect(c[0],c[1],r*512,a*512,s))};t===`gt`?(y(_(g.b),()=>b([[-1,0],[-1,1],[-.93,1],[-.86,.63],[.86,.63],[.93,1],[1,1],[1,0]],e)),C(l||`IBEX GT`,...e(-.52,.545),l?30:34,c===`gt3r`?`#fbf8f0`:g.a),C(`NEGEV`,...e(.53,.545),34,c===`gt3r`?`#fbf8f0`:g.a)):s?(y(v(`#141517`),()=>b(c===`brz`?[[-.72,.1],[-.6,.44],[.6,.44],[.72,.1]]:[[-1,.1],[-1,.27],[-.5,.33],[.5,.33],[1,.27],[1,.1]],e)),C(l,...e(c===`brz`?0:-.3,c===`brz`?.74:.82),c===`brz`?34:24,g.a,{sx:1.2})):c===`clio`?(n(0,.16,2,.72,_(g.b)),n(0,.54,2,.025,_(g.a)),C(l,...e(0,.88),40,p?g.a:`#14181d`,{sx:1.2})):t===`cup`?(n(0,.16,2,.62,_(g.a)),n(0,.475,2,.02,_(g.b)),C(`FENEC`,...e(0,.83),44,p?g.a:`#14181d`,{sx:1.2})):(c===`mx`&&(n(0,.2,2,.3,_(g.b)),n(0,.3,2,.03,_(g.a))),C(c===`mx`?l:`GAZELLE`,...e(0,.7),26,c===`mx`?`#fbf8f0`:g.a,{sx:1.2})),n(0,.16,2,t===`gt`?.28:.16,v(`#0b0c0e`)),x([e(-.9,t===`gt`?.47:.44),e(.9,t===`gt`?.47:.44)]);let r=t===`gt`?.555:t===`cup`?.62:.53;t===`cup`&&x([e(-.47,.98),e(-.46,.56),e(-.4,.54),e(.4,.54),e(.46,.56),e(.47,.98)]),n(0,r,.5,.105,v(`#0a0b0c`),8),n(0,r,.48,.09,_(`#f2b705`),6),C(`MIDBAR`,...e(0,r-.004),34,`#141414`,{sx:1.1})}),o.cab&&w(0,2048,T6,1024,()=>{let e=o.cab.glass,n=[],l=(e,t,r)=>n.push(g6(e.map(([e,n])=>u.cab(t)(e,n)),r,6,400)),d=e=>{let t=e.map(([e,t])=>u.cab(1)(e,t)),n=e.slice().reverse().map(([e,t])=>u.cab(-1)(e,t));return[...t.slice(1,-1),...n.slice(1,-1)]},f=e=>1-Math.abs(e)*.95,p=(e,t,n)=>y(_(n),()=>{let n=e=>(e<0?u.cab(-1):u.cab(1))(.5,f(e))[1];i.rect(0,Math.min(n(e),n(t)),T6,Math.abs(n(e)-n(t)))});c===`gt3r`?(p(-.25,.25,g.b),p(-.3,-.27,g.a),p(.27,.3,g.a)):t===`gt`?(p(-.36,-.06,g.b),p(-.42,-.375,g.a),p(-.045,-.02,g.a)):s||(c===`clio`?(p(-.44,.1,g.b),p(.1,.17,g.a)):y(_(g.a),()=>{let e=u.cab(1)(.43,.47)[1],t=u.cab(-1)(.43,.47)[1];i.rect(0,e,T6,t-e)})),n.push(g6(d(e.front),46,6,400),g6(d(e.rear),40,6,400));for(let t of[1,-1])for(let n of e.side)l(n,t,34);for(let e of n){let t=(t,n,r)=>{i.strokeStyle=r(n),i.lineWidth=t,i.beginPath(),b(e),i.closePath(),i.stroke()};t(34,`#07080a`,e=>a===0?e:a===1?`#c03000`:`#787878`),a===2&&t(6,`#303030`,e=>e)}let m=u.cab(1)(c===`gt3r`?.545:t===`gt`?.585:.62,1);if(a!==2&&!s&&(y(_(`#fbf8f0`),()=>i.arc(m[0],m[1]+(t===`gt`?-118:0),92,0,7)),C(String(r),m[0]+4,m[1]+(t===`gt`?-118:0),128,`#14161a`,{rot:-Math.PI/2})),a===0){i.globalCompositeOperation=`destination-out`;for(let e of n)y(`#000`,()=>b(e));i.globalCompositeOperation=`source-over`}let h=u.cab(1)(o.cab.glass.front[2][0]-(o.pos?.strip??(t===`gt`?.036:.03)),.5),v=u.cab(-1)(o.cab.glass.front[2][0]+.01,.5);s||(y(_(t===`gt`?`#0d0e11`:g.c),()=>i.rect(h[0],h[1]-8,v[0]-h[0],v[1]-h[1]+16)),C(`MIDBAR GP`,(h[0]+v[0])/2-6,2560,o.pos?.strip?34:46,`#fbf8f0`,{rot:Math.PI/2,sx:1.35}))}),a===0){i.globalCompositeOperation=`destination-out`;for(let t of e.cuts)y(`#000`,()=>b(t.out,tb(u,t)));for(let t of e.wells)for(let e of[1,-1]){let n=Array.from({length:64},(e,n)=>[t.z+Math.cos(n/32*Math.PI)*(t.R+.012),t.y+Math.sin(n/32*Math.PI)*(t.R+.012)]);y(`#000`,()=>b(n,u.side(e)))}let n=o.hole||{t:[.354,.745],w:.765},r=(n.t[0]+n.t[1])/2,a=(n.t[1]-n.t[0])/2,s=e=>Math.sign(e)*Math.abs(e)**(1/3);t===`cup`?y(`#000`,()=>b([[.29,-.765],[.88,-.765],[.88,.765],[.29,.765]].map(([t,n])=>[e.Zt(t),n]),u.top)):y(`#000`,()=>b(Array.from({length:72},(t,i)=>[e.Zt(r+s(Math.cos(i/36*Math.PI))*a),s(Math.sin(i/36*Math.PI))*n.w]),u.top)),i.globalCompositeOperation=`source-over`}},v=[i,i*E6/T6],y=[Sy(v[0],v[1],e=>_(e,0),{aniso:8}),Sy(v[0]/2,v[1]/2,e=>{let t=e.setTransform.bind(e);e.setTransform=()=>t(d/2,0,0,d/2,0,0),_(e,1)},{srgb:!1,aniso:4})];return a&&y.push(Sy(v[0],v[1],e=>_(e,2),{srgb:!1,aniso:8})),y}var rb={liveCube:{value:null},liveK:{value:0},liveSize:{value:128}},ib=dm.envmap_physical_pars_fragment.replace(`return PI * envMapColor.rgb * envMapIntensity;`,`return PI * envMapColor.rgb * envMapIntensity * skyOcc( worldNormal );`).replace(`return envMapColor.rgb * envMapIntensity;`,`vec3 e = envMapColor.rgb * envMapIntensity;
    if ( liveK > 0. && roughness < .6 ) { vec3 dx = dFdx( reflectVec ), dy = dFdy( reflectVec ); float l = max( roughness * 7.5, .5 * log2( max( dot( dx, dx ), dot( dy, dy ) ) * liveSize * liveSize * .3 + 1e-6 ) );
      e = mix( e, min( textureLod( liveCube, reflectVec, l ).rgb, vec3( 5. ) ) * REFL, liveK * ( 1. - smoothstep( .28, .6, roughness ) ) ); }
    return e * roadOcc( reflectVec );`);ib.includes(`liveCube`)&&ib.includes(`skyOcc`)||console.warn(`car reflections: three.js shader changed`);var ab=(e,t)=>`
#define REFL ${t}
 varying vec3 vB; varying vec2 vU; uniform samplerCube liveCube; uniform float liveK, liveSize; float gOcc = 1.;
  float h31( vec3 p ) { p = fract( p * vec3( .1031, .1130, .0977 ) ); p += dot( p, p.yzx + 33.33 ); return fract( ( p.x + p.y ) * p.z ); }
  float skyOcc( vec3 n ) { ${e?`float d = saturate( .5 - n.y * .5 ); return gOcc * mix( 1., .22 + .78 * smoothstep( 0., .9, vB.y ), d );`:`return gOcc;`} }
  float roadOcc( vec3 r ) { ${e?`float dn = smoothstep( .1, -.35, r.y ); return gOcc * mix( 1., .12 + .88 * smoothstep( .05, 1.3, vB.y * length( r.xz ) / max( -r.y, .04 ) ), dn );`:`return gOcc;`} }
`;function ob(e,t,{body:n=!0,refl:r=`1.`,vert:i=[``,``],frag:a=e=>e}={}){return e.onBeforeCompile=e=>{Object.assign(e.uniforms,rb),e.vertexShader=`varying vec3 vB; varying vec2 vU; ${i[0]}
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 vB = position; vU = uv; ${i[1]}`),e.fragmentShader=a(e.fragmentShader.replace(`#include <common>`,`#include <common>
`+ab(n,r)).replace(`#include <envmap_physical_pars_fragment>`,ib))},e.customProgramCacheKey=()=>`car-`+t,e}function sb(e,t,n,{flake:r=.075,dust:i=.2,alpha:a=!0}={}){let o=new Sd({map:e,roughnessMap:t,metalnessMap:t,clearcoatMap:t,bumpMap:n||null,bumpScale:.011,roughness:1,metalness:1,clearcoat:1,clearcoatRoughness:.025,side:2,shadowSide:2,alphaTest:a?.5:0});return o.alphaToCoverage=a,ob(o,`paint${r}${i}`,{refl:`.74`,frag:e=>e.replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
      float dirt = ${i.toFixed(2)} * smoothstep( .5, .12, vB.y ) * ( .55 + .45 * sin( vB.z * 9. + sin( vB.y * 31. ) * 1.7 ) ); diffuseColor.rgb = mix( diffuseColor.rgb, vec3( .30, .215, .135 ), dirt ); roughnessFactor = mix( roughnessFactor, .9, dirt );
      if ( ! gl_FrontFacing ) { float cabin = smoothstep( .8, .95, vB.y ); diffuseColor.rgb = vec3( mix( .006, .05, cabin ) ); roughnessFactor = 1.; metalnessFactor = 0.; gOcc = mix( .1, .42, cabin ); }`).replace(`#include <clearcoat_normal_fragment_begin>`,`vec3 clearcoatNormal = normal;
      { float px = length( fwidth( vB ) ), k = 1. - smoothstep( .0005, .0019, px ); if ( k > 0. && metalnessFactor > .1 ) { vec3 c = floor( vB * 900. ); vec3 h = vec3( h31( c ), h31( c + 17.3 ), h31( c + 41.7 ) ) - .5; normal = normalize( normal + h * ${r.toFixed(3)} * k * 2. ); } }`).replace(`#include <lights_physical_fragment>`,`#include <lights_physical_fragment>
 material.clearcoat *= gl_FrontFacing ? 1. - dirt : 0.;`)})}var cb=e=>e.replace(`#include <common>`,`#include <common>
 varying vec4 vRM;`).replace(`#include <color_fragment>`,`#include <color_fragment>
    gOcc = vRM.w; float pat = floor( vRM.z + .5 ), rgh = vRM.x, fw = length( fwidth( vU ) );
    if ( pat == 1. ) { vec2 g = vU / .0042; float k = 1. - smoothstep( .25, 1.1, fw / .0042 ), t = step( .5, fract( ( floor( g.x ) + floor( g.y ) ) * .25 ) ), a = abs( fract( mix( g.x, g.y, t ) ) - .5 ) * 2.; diffuseColor.rgb *= mix( 1.25, mix( .55, 2.3, t ) * ( 1.15 - .5 * a * a ), k ); }
    else if ( pat == 2. ) { vec2 q = vU / .015; q.x *= 1.1547; q.y += .5 * mod( floor( q.x ), 2. ); vec2 p = abs( fract( q ) - .5 ); float e = abs( max( p.x * 1.5 + p.y, p.y * 2. ) - 1. ), k = smoothstep( .012, .004, fw ); if ( e > .27 && k > .5 ) discard; diffuseColor.rgb *= mix( .4, 1., k ); }
    else if ( pat == 3. ) { vec2 g = vU / .0032; float k = 1. - smoothstep( .3, 1.2, fw / .0032 ); vec2 w = abs( fract( g ) - .5 ); diffuseColor.rgb *= 1. + k * ( .5 - 1.6 * w.x * w.y * 4. ) * .6; }`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = rgh;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = vRM.y;`),lb=[`attribute vec4 rm; varying vec4 vRM;`,`vRM = rm;`],ub=e=>e.replace(`#include <opaque_fragment>`,`vec3 sp = totalSpecular; float sa = clamp( max( sp.r, max( sp.g, sp.b ) ), 0., .96 ), al = 1. - ( 1. - diffuseColor.a ) * ( 1. - sa ); gl_FragColor = vec4( ( ( totalDiffuse + totalEmissiveRadiance ) * diffuseColor.a + sp ) / max( al, .001 ), al );`),db;function fb(){if(db)return db;db={},db.trim=ob(new xd({vertexColors:!0,side:2}),`trim`,{vert:lb,frag:cb}),db.trimW=ob(new xd({vertexColors:!0,side:2}),`trimW`,{body:!1,vert:lb,frag:cb});let e=(e,t)=>ob(new Sd({roughness:.02,metalness:0,transparent:!0,depthWrite:!1,...e}),t,{frag:ub});return db.glass=e({color:726290,opacity:.4,specularIntensity:1,ior:1.6},`glass`),db.screen=e({color:726290,opacity:.12,side:2,ior:1.6},`glass`),db.lens=e({color:0x9fb4c4,opacity:.05,ior:1.6},`glass`),db.lensRed=e({color:3801604,opacity:.5,ior:1.6},`glass`),db.led=new ts({color:new q(5.5,5.2,4.7),side:2}),db}var pb=Math.PI;function mb(e,t,n,r,i){let a=e.sh,o=eb(e),{G:s,N:c,NT:l,ns:u,side:d,ts:f,zf:p,L:m}=e;e.spec;for(let t of[1,-1]){let n=e=>[e[0]*t,e[1],e[2]],i=(e,t,i,a)=>{let l=s.map(r=>r.slice(e,t+1).map(n)),u=c.map(r=>r.slice(e,t+1).map(n));r.paint.grid(l,{nrm:u,uv:(e,t,n)=>o.uv(i(n)),skip:a&&((e,t)=>[l[e][t],l[e+1][t],l[e][t+1],l[e+1][t+1]].every(a))})};i(0,d,e=>o.side(t)(e[2],e[1]),t=>e.wells.some(e=>Math.hypot(t[2]-e.z,t[1]-e.y)<e.R)),i(d,u-1,e=>o.top(e[2],e[0]))}for(let t of[0,1]){let i=s[t?l:0],d=c[t?l:0],f=t?1:-1,p=a.lip[t],m=i[0][1],h=i[u-1][1],g=(m+h)/2,_=(h-m)/2,v=t?e.w1:e.w0,y=[];for(let e=0;e<u;e++)y.push([i[e][0],i[e][1],d[e],1]);for(let e=u-2;e>=0;e--)y.push([i[e][0],i[e][1],d[e],-1]);let b=[],x=n?6:3;e.faceAt(t);let S=t?o.rear:o.front,C=[];for(let n=0;n<=x;n++){let r=n/x*pb/2,i=p*(1-Math.cos(r)),a=Math.sin(r);b.push(y.map(([n,r,,o])=>{let s=n*(1-i/v)*o,c=g+(r-g)*(1-i/_);return[s,c,Z(e.Zt(t)+e.bend(s,c,t),e.faceZ(t,s,c),a)]}))}for(let n of[.86,.7,.52,.34,.16,.01])b.push(y.map(([r,i,,a])=>{let o=r*(1-p/v)*n*a,s=g+(i-g)*(1-p/_)*n;return[o,s,e.faceZ(t,o,s)]}));let w=new h6(!1);w.grid(b,{closed:!0,out:[0,0,f]});for(let e=0;e<b.length;e++)C.push(y.map((t,n)=>{let r=(e*y.length+n)*3,i=[w.n[r],w.n[r+1],w.n[r+2]];return e?i:c6([t[2][0]*t[3]+i[0]*.25,t[2][1]+i[1]*.25,t[2][2]+i[2]*.25])}));r.paint.grid(b,{closed:!0,nrm:C,uv:(e,t,n)=>o.uv(S(n[0],n[1]))})}for(let[i,s]of e.wells.entries())for(let i of[1,-1]){let c=e.sideAt(i),l=[18,28,44][n],u=a.flare[0],d=t===`gt`?1.25:1,f=e.C.yb(e.tz(s.z))+.035,p=Math.asin(X((f-s.y)/s.R,-.95,.3)),m=[[.062*d,-.001],[.05*d,u*.28],[.034*d,u*.72],[.018*d,u*.97],[.006,u],[-.001,u*.8],[-.004,u*.35],[-.004,-.03],[-.002,-.075]].filter((e,t)=>n||t%2==0||t===7),h=Array.from({length:l+1},(e,t)=>{let n=Z(p,pb-p,t/l);return m.map(([e,t])=>c(s.z+Math.cos(n)*(s.R+e),s.y+Math.sin(n)*(s.R+e),t))});r.paint.grid(h,{out:(e,t)=>t<m.length-3?[i,0,0]:[0,-1e-4,0],uv:(e,t)=>{let n=Z(p,pb-p,e/l),r=s.R+Math.max(.018,m[t][0]);return o.uv(o.side(i)(s.z+Math.cos(n)*r,s.y+Math.sin(n)*r))}});let g=e.C.wm(e.tz(s.z))-.02,_=Array.from({length:n?19:11},(e,t,r=n?18:10)=>{let a=Z(-.4,pb+.4,t/r),o=s.R+.008;return[g,g-.1,g-.34,g-.345].map((e,t)=>[e*i,s.y+Math.sin(a)*o*(t===3?.02:1),s.z+Math.cos(a)*o*(t===3?.02:1)])});r.trim.grid(_,{from:[g*i,s.y+5,s.z],st:`matte`})}let h=(e,t,n,r,i)=>{let a=n.map(([n,r])=>v6(t,n).map(t=>e(t[0],t[1],r)));r.grid(a,{closed:!0,...i})},g=(e,t,r,i,a,o=5,s=0)=>{n||(o=Math.min(o,2));let c=t.reduce((e,n)=>[e[0]+n[0]/t.length,e[1]+n[1]/t.length],[0,0]),l=Array.from({length:o+1},(n,i)=>{let a=1-i/o*.98;return t.map(t=>e(Z(c[0],t[0],a),Z(c[1],t[1],a),r+s*(1-a*a)))}),u=Array.from({length:o+1},(e,n)=>{let r=1-n/o*.98;return t.map(e=>[Z(c[0],e[0],r),Z(c[1],e[1],r)])});i.grid(l,{closed:!0,uv:(e,t)=>u[e][t],...a})},_=(e,t,n,r,i,a=.004)=>{let o=t.length,s=t.map((i,s)=>{let c=t[Math.max(0,s-1)],l=t[Math.min(o-1,s+1)],u=l[0]-c[0],d=l[1]-c[1],f=Math.hypot(u,d)||1,p=-d/f*n/2,m=u/f*n/2;return[[-1,0],[-.6,.8],[.6,.8],[1,0]].map(([t,n])=>e(i[0]+p*t,i[1]+m*t,r+n*a))}),c=a6(e(...t[0],.1),e(...t[0],0));i.grid(s,{out:c})},v=(e,t=14)=>{let n=[0];for(let t=1;t<e.length;t++)n.push(n[t-1]+Math.hypot(e[t][0]-e[t-1][0],e[t][1]-e[t-1][1]));return Array.from({length:t+1},(r,i)=>{let a=n[n.length-1]*i/t,o=1;for(;o<e.length-1&&n[o]<a;)o++;let s=(a-n[o-1])/(n[o]-n[o-1]||1);return[Z(e[o-1][0],e[o][0],s),Z(e[o-1][1],e[o][1],s)]})};for(let i of e.cuts){let a=e.on(i),s=tb(o,i),c=i.out,l=c.reduce((e,t)=>[e[0]+t[0]/c.length,e[1]+t[1]/c.length],[0,0]),u=a6(a(...l,.1),a(...l,0));a(...l,-.05);let d=v6(c,.014),f=i.fine?.018:i.kind===`duct`?.09:.045;if(h(a,c,n?[[.011,8e-4],[.005,.0036],[0,.0028],[-.004,-.004],[-.005,-.02]]:[[.01,.001],[-.003,-.001],[-.005,-.02]],r.paint,{out:e=>e<2?u:[0,0,0],uv:(e,t)=>o.uv(s(...d[t]))}),i.kind===`open`)continue;h(a,c,[[-.004,-.012],[-.004,-f]],r.trim,{from:void 0,st:`dark`});let p=(e,t,n)=>[Z(e[0],t[0],n),Z(e[1],t[1],n)];if(i.kind===`mesh`)g(a,c,-.022,r.trim,{out:u,st:`mesh`}),g(a,c,-.07,r.trim,{out:u,st:`matte`},2),t===`cup`&&_(a,v([p(i.q[0],i.q[3],.5),p(i.q[1],i.q[2],.5)]),.022,-.012,r.trim,.006);else if(i.kind===`duct`){if(g(a,c,-f,r.trim,{out:u,st:`matte`},2),i.led){let e=v6(c,-.02);_(a,[...e.slice(0,Math.floor(e.length*.55))],.009,-.016,r.led)}}else if(i.kind===`slats`){g(a,c,-f,r.trim,{out:u,st:`matte`},2);let e=i.q,n=Math.hypot(e[1][0]-e[0][0],e[1][1]-e[0][1])>Math.hypot(e[2][0]-e[1][0],e[2][1]-e[1][1])||i.on===`side`?[e[0],e[3],e[1],e[2]]:[e[0],e[1],e[3],e[2]];for(let e=0;e<i.n;e++){let o=(e+.35)/i.n,s=o+.62/i.n,c=[p(n[0],n[1],o),p(n[2],n[3],o)],l=[p(n[0],n[1],s),p(n[2],n[3],s)];r.trim.grid([0,.33,.67,1].map(e=>[a(...p(c[0],c[1],e),-.003),a(...p(l[0],l[1],e),-.026),a(...p(l[0],l[1],e),-.031)]),{out:u,st:t===`gt`?`carbon`:`black`})}}else if(i.kind===`lamp`){g(a,c,-.05,r.trim,{out:u,st:`housing`},4),h(a,c,[[-.006,-.006],[-.016,-.012],[-.018,-.03]],r.trim,{out:u,st:`gloss`});let e=i.q,t=e.length,o=[e[0],e[1],e[2]],s=t===5?[e[4],e[4],e[3]]:[e[5],e[4],e[3]],l=e=>{let t=t=>e<.5?p(t[0],t[1],e*2):p(t[1],t[2],e*2-1);return[t(o),t(s)]},d=i.twin?2:3;for(let e=0;e<d;e++){let[t,o]=l(i.twin?[.36,.7][e]:[.3,.52,.74][e]),s=p(t,o,i.twin?.5:.56),c=Math.abs(o[1]-t[1]),u=i.twin?Math.min(.05,c*.4)*(e?.8:1):.0185,d=a(...s,-.04),f=a6(a(...s,.1),a(...s,0)).map(e=>e*10),m=new sr().compose(new K(...d),new dn().setFromUnitVectors(new K(0,0,1),new K(f[0]*.75,f[1]*.4,f[2]*.75-.6).normalize()),new K(1,1,1)),h=[[u*1.24,-.012],[u*1.25,.003],[u*1.16,.009],[u*1.03,.002],[u*.98,-.012]].map(([e,t])=>new G(e,t));r.trim.geo(new od(h,n?24:10).rotateX(pb/2),`chrome`,m),r.trim.geo(new cd(u,n?20:10,n?8:4,0,pb*2,0,pb/2).scale(1,.5,1).rotateX(pb/2),f6(`visor`,{color:1712166,rough:.04,metal:.3}),m),r.led.geo(new vc(u*.3,14).translate(0,0,u*.52),null,m)}if(i.four){for(let[e,t]of[[.3,.17],[.3,.83],[.72,.17],[.72,.83]]){let[n,i]=l(e),o=p(n,i,t);g(a,g6([[o[0]-.017,o[1]-.011],[o[0]+.017,o[1]-.011],[o[0]+.017,o[1]+.011],[o[0]-.017,o[1]+.011]],.004,2),-.014,r.led,{out:u},2,.003)}g(a,v6(c,-.003),.001,r.lens,{out:u},4,.006);continue}_(a,v(i.twin?v6(c,-.02).slice(0,Math.floor(c.length*.56)):[p(e[4],e[0],.35),p(e[4],e[0],.72),p(e[0],e[1],.5),p(e[1],e[4],.12),p(e[2],e[3],.3)].map(e=>e),22),i.twin?.0085:.0095,-.016,r.led),g(a,v6(c,-.003),.001,r.lens,{out:u},4,.004)}else if(i.kind===`tail`){if(g(a,c,-.045,r.trim,{out:u,st:`gloss`},4),i.round){let e=e=>Array.from({length:25},(t,n)=>[l[0]+Math.cos(n/12*pb)*e,l[1]+Math.sin(n/12*pb)*e]);_(a,e(.042),.013,-.018,r.tail),g(a,e(.018).slice(0,24),-.018,r.tail,{out:u},2),_(a,e(.052),.006,-.01,r.trim)}else if(i.bar){_(a,v([[-.745,i.bar],[.745,i.bar]],30),.017,-.014,r.tail);for(let e of[1,-1])for(let t=0;t<3;t++)_(a,v([[e*(.56+t*.066),i.bar-.021],[e*(.61+t*.066),i.bar-.021]],3),.009,-.014,r.tail)}else if(t===`gt`){_(a,v([[-.7,.752],[.7,.752]],24),.011,-.016,r.tail);for(let e of[1,-1]){_(a,v([[e*.73,.752],[e*.735,.694],[e*.45,.694]],16),.011,-.016,r.tail);for(let t=0;t<4;t++)g(a,g6([[e*(.47+t*.062),.709],[e*(.515+t*.062),.709],[e*(.519+t*.062),.737],[e*(.474+t*.062),.737]],.005,2),-.018,r.tail,{out:u},2,.004)}}else{let e=v6(c,-.026);_(a,[...e,e[0]],.013,-.016,r.tail);let t=e=>p(p(i.q[0],i.q[3],e),p(i.q[1],i.q[2],e),.52);for(let e of[.36,.5,.64])_(a,v([p(p(i.q[0],i.q[3],e),t(e),.62),p(p(i.q[1],i.q[2],e),t(e),.5)],6),.02,-.02,r.tail)}g(a,v6(c,-.003),.001,r.lensRed,{out:u},4,.003)}}if(a.cab){hb(e,o,r,n);let t=a.cab.glass,i=1.2,s=e.cabAt(1),c=e.cabAt(-1),l=(e,t,n)=>(t<0?c:s)(e/m,1-Math.abs(t)/i,n),u=(e,t)=>e.map(([e,n])=>[e*m,t*(1-n)*i]),d=e=>[...u(e,1).slice(1,-1),...u(e,-1).slice(1,-1).reverse()],f=(e,t)=>h(l,g6(e,t,6,.05),[[.014,6e-4],[.004,.0035],[-.006,.003],[-.009,-.004],[-.006,-.014],[.012,-.014]],r.trim,{st:`rubber`});f(d(t.front),.066),f(d(t.rear),.057);for(let e of[1,-1])for(let n of t.side)f(u(n,e),.047)}gb(e,t,n,r,i,{strip:h,fan:g,ribbon:_,dense:v})}function hb(e,t,n,r){let i=e.ct.length,a=e.cr;for(let r of[1,-1]){let o=e=>[e[0]*r,e[1],e[2]],s=e.cg.map(e=>e.map(o)),c=e.cn.map(e=>e.map(o)),l=t.cab(r);n.paint.grid(s,{nrm:c,uv:(n,r)=>t.uv(l(e.ct[n],e.rowW(r)))}),n.glass.grid(s.map((e,t)=>e.map((e,n)=>[0,1,2].map(r=>e[r]-c[t][n][r]*.006))),{nrm:c,skip:(e,t)=>e<1||e>i-3||t<0||t>=a})}let o=e.cabAt(-1),s=e.cabAt(1),c=e.sh.cab.glass.front[0][0]+.006,l=(e,t)=>(t<0?o:s)(e,1-Math.abs(t)*.85,.012);r&&(n.trim.tube([l(c,.02),l(c+.045,.1),l(c+.09,.2)],.006,`black`,{k:5}),n.trim.tube([l(c+.03,.24),l(c+.09,.2),l(c+.148,.17)],.007,`rubber`,{k:5}))}function gb(e,t,n,r,i,{ribbon:a,dense:o}){let s=e.sh,c=e.C,l=t=>e.Zt(t),u=r.trim,d=e.spec,f=e.L,p=s.yb[1][1],m=[14,24,36][n],h=`carbon`,g=f6(`carbon`,{occ:.4});u.block(d.size[0]*.72,.05,f*.84,0,p+.06,l(.5),`dark`),u.block(d.size[0]*.62,.26,d.a+d.b-s.arch[0]-s.arch[1]-.1,0,.32,(d.b-d.a)/2+(s.arch[0]-s.arch[1])/2,`matte`);let _=e.faceZ.bind(e,0),v=s.yb[0][1]-.03,y=e.w0+.05,b=Array.from({length:m+1},(t,n)=>{let r=Z(-1,1,n/m),i=r*y,a=Math.min(Math.abs(i),e.w0*.97),o=_(a,.22)-s.splitter*(1-.35*r**8)+(Math.abs(i)>e.w0*.97?(Math.abs(i)-e.w0*.97)*2.4:0),c=o+.5;return[[i,v+.016,c],[i,v+.016,o+.014],[i,v+.008,o],[i,v-.004,o+.006],[i,v-.006,c]]});if(u.grid(b,{out:(e,t)=>[0,t<2?1:-1,t===1||t===2?-1:0],st:g}),t===`gt`)for(let t of[1,-1]){let n=e.sideAt(t);for(let[t,r,i]of[[.33,.24,.085],[.45,.19,.07]]){let a=Array.from({length:9},(a,o)=>{let s=o/8,c=.012+s*r/f*1.35,l=e.zOf(`scanY`,c,t),u=t+s*s*.075;return[n(l,u,-.01),n(l,u+.006,i*Math.sin(Math.min(1,s*1.6+.25)*pb/2)*.6),n(l,u+.02,i*Math.sin(Math.min(1,s*1.6+.25)*pb/2))]});u.grid(a,{out:[0,1,0],st:h})}u.tube([[t*.34,v+.01,_(.34,.2)-.07],[t*.34,.27,_(.34,.27)+.004]],.006,`steel`,{k:6})}let x=-d.a+s.arch[0]+.05,S=d.b-s.arch[1]-.05;for(let n of[1,-1]){let r=e.sideAt(n),i=Array.from({length:13},(e,i)=>{let a=i/12,o=Z(x,S,a),s=r(o,p+.075)[0]*n,c=.03+.035*Math.sin(pb*X(a*1.2,0,1))*(t===`gt`?1:.45),l=p-.012;return[[s-.03,l+.07],[s+.006,l+.06],[s+c*.7,l+.026],[s+c,l+.018],[s+c,l+.004],[s-.06,l]].map(([e,t])=>[e*n,t,o])});u.grid(i,{out:[n,.6,0],st:t===`gt`?g:f6(`black`,{occ:.5})}),t===`gt`&&u.block(.008,.1,.16,n*(r(S,p+.08)[0]*n+.035),p+.05,S-.07,h)}let C=(e,t,n,r=0)=>{let i=[];for(let n=0;n<=12;n++){let r=(1-Math.cos(n/12*pb))/2;i.push([r*e,t*1.5*(Math.sqrt(r)-r)+r*r*e*.2])}for(let n=11;n>=0;n--){let r=(1-Math.cos(n/12*pb))/2;i.push([r*e,-t*.85*(Math.sqrt(r)-r)+r*r*e*.2-.003])}return Array.from({length:17},(e,t)=>{let a=Z(-n/2,n/2,t/16),o=Math.abs(a/n*2);return i.map(([e,t])=>[a,t-r*o*o,e])})},w=(e,t,n)=>e.map(e=>e.map(e=>[e[0],e[1]+t,e[2]+n]));if(t===`gt`){let t=l(1)-.22,n=1.215,i=1.76;u.grid(w(C(.3,.042,i),n,t),{from:[0,1.225,t+.15],st:h}),u.grid(w(C(.1,.018,1.74),1.2870000000000001,t+.27).map(e=>e.map(e=>[e[0],e[1]+(e[2]-t-.27)*.55,e[2]])),{from:[0,1.3050000000000002,t+.32],st:h});for(let e of[1,-1]){let r=new vl;r.moveTo(-.05,-.12),r.lineTo(.3,-.16),r.quadraticCurveTo(.42,-.15,.42,-.05),r.lineTo(.42,.15),r.lineTo(.24,.15),r.quadraticCurveTo(-.05,.1,-.05,0),u.geo(new nd(r,{depth:.01,bevelEnabled:!1}).rotateY(-pb/2).translate(e*i/2+.005,n,t),h);let a=new il([[e*.42,.84,t+.02],[e*.42,1.05,t-.06],[e*.42,1.3,t-.035],[e*.42,1.3050000000000002,t+.06],[e*.42,1.25,t+.13]].map(e=>new K(...e))),o=Array.from({length:19},(e,t)=>{let n=a.getPoint(t/18),r=a.getTangent(t/18),i=Z(.065,.022,(t/18)**.7);return[[1,-r.z*i,r.y*i],[-1,-r.z*i,r.y*i],[-1,r.z*i,-r.y*i],[1,r.z*i,-r.y*i]].map(([e,t,r])=>[n.x+e*.007,n.y+t,n.z+r])});u.grid(o,{closed:!0,st:f6(`carbon`,{rough:.35})})}let a=e.faceZ(1,.3,.3),o=Array.from({length:9},(e,t)=>{let n=t/8,r=Z(a-.62,a+.045,n),i=Z(p+.02,.36,n*n*.45+n*.55);return[-.68,-.67,.67,.68].map((e,t)=>[e,t%3?i:i-.14,r])});u.grid(o,{out:[0,-1,0],st:h});for(let e=-3;e<=3;e++){let t=e*.185,n=Array.from({length:6},(e,n)=>{let r=n/5,i=Z(a-.45,a+.07,r),o=Z(p+.04,.37,r*r*.45+r*.55);return[[t-.005,o,i],[t-.005,Math.max(p-.01,o-.19),i],[t+.005,Math.max(p-.01,o-.19),i],[t+.005,o,i]]});u.grid(n,{closed:!0,st:h})}u.block(.07,.05,.03,0,.33,a+.062,`black`),r.tail.block(.052,.034,.01,0,.33,a+.08)}else if(t===`cup`){let{t:e,y:t,w:n,ch:a}=s.wing||{t:.885,y:1.345,w:1.12,ch:.3},o=l(e),c=s.wing?.paint?f6(`gloss`,{color:i,rough:.25}):`gloss`;u.grid(w(C(a,.035,n,.035),t,o-.02),{from:[0,t,o+a*.43],st:c});for(let e of[1,-1])u.block(.03,.09,a*.67,e*(n/2-.06),t-.055,o+a*.23,c,{bevel:.008});r.tail.block(.26,.012,.008,0,t+a*.1+.005,o+a-.015)}else{if(s.cage){let e=l(1)-.13;u.grid(w(C(.17,.02,1.3,.05),.985,e),{from:[0,.98,e+.08],st:h});for(let t of[1,-1])u.block(.012,.15,.1,t*.44,.92,e+.07,`gloss`,{rx:-.2,bevel:.003})}let t=e.topAt(),n=Array.from({length:21},(e,n)=>{let r=Z(-.62,.62,n/20),i=l(.985)-.03-r*r*.28,a=t(i-.05,r,.002),o=t(i,r,.004);return[a,[o[0],o[1]+.022,o[2]+.01],[o[0],o[1]+.026,o[2]+.03],[o[0],o[1]+.012,o[2]+.03],[o[0],o[1]-.02,o[2]+.01]]});u.grid(n,{out:[0,1,.4],st:`carbon`})}if(s.lid){let[t,n]=s.lid,r=(t,n,r)=>e.cabAt(n<0?-1:1)(t,1-Math.abs(n)*.62,r),i=Array.from({length:13},(e,t)=>t/6-1);u.grid(Array.from({length:9},(e,a)=>i.map(e=>r(Z(t,n,a/8),e,.003))),{out:[0,1,.3],st:`dark`});for(let e=0;e<7;e++){let a=Z(t,n,(e+.3)/7);u.grid([[0,.005],[.35,.019],[.7,.012]].map(([e,o])=>i.map(i=>r(a+e*(n-t)/7,i,o))),{out:[0,1,.2],st:h})}}let T=s.exhaust;for(let t of T.x){let r=e.faceZ(1,t,T.y),i=[[T.r*.82,-.1],[T.r*.84,.05],[T.r*.92,.062],[T.r,.055],[T.r,-.06]].map(([e,t])=>new G(e,t));u.geo(new od(i,n?26:12).rotateX(pb/2).translate(t,T.y,r),`titan`),u.cyl(T.r*.8,T.r*.8,.004,t,T.y,r-.02,`matte`,{axis:`z`});let o=e.faceAt(1);T.cut&&a(o,Array.from({length:21},(e,n)=>[t+Math.cos(n/10*pb)*T.r*1.18,T.y+Math.sin(n/10*pb)*T.r*1.18]),.016,.001,u,.004)}let E=(t,r,i)=>{let a=e.faceZ(t,r,i),o=t?1:-1;u.geo(new ld(.03,.007,n?8:5,n?20:12).rotateY(pb/2).translate(r,i,a+o*.03),`red`)};if(s.street){let n=t===`cup`?.43:.44,r=e.faceZ(0,0,n);if(u.block(.44,.1,.012,0,n,r-.012,`black`,{bevel:.004}),u.block(.42,.082,.004,0,n,r-.02,f6(`gloss`,{color:0xf2b705,rough:.5})),t===`cup`)for(let t of[1,-1]){let n=e.sideAt(t),r=Array.from({length:24},(e,t)=>{let r=Z(l(.315),l(.675),t/23);return[[.385,0],[.39,.014],[.43,.014],[.435,0]].map(([e,t])=>n(r,e,t))});u.grid(r,{out:[t,0,0],st:`matte`})}}else E(0,s.lid?-.62:t===`gt`?.5:-.42,t===`gt`?.43:t===`cup`?.48:.2),E(1,t===`gt`?-.6:.55,t===`gt`?.5:.43);for(let i of[1,-1]){let a=s.pos?.mirror??(s.cab?t===`gt`?.4:.335:.405),o=c.ys(a)+(s.cab?.13:.15),d=c.ws(a)+(t===`gt`?.1:.085),f=l(a),p=t===`gt`?.105:.095,m=t===`gt`?.056:.066,h=(e,t)=>[Math.sign(Math.cos(e))*Math.abs(Math.cos(e))**.62*p*t,Math.sign(Math.sin(e))*Math.abs(Math.sin(e))**.62*m*t],g=n?28:14,_=(e,t,n=0)=>Array.from({length:g},(r,a)=>{let[s,c]=h(a/g*2*pb,e);return[i*(d+s+n),o+c,f+t+s*.22]});r.paint.grid([[.05,-.1],[.42,-.09],[.68,-.07],[.86,-.04],[.96,-.005],[1,.035],[1,.05]].map(([e,t])=>_(e,t)),{closed:!0,from:[i*d,o,f+.02],uv:(t,n)=>{let r=yb(e);return r.uv(r.side(i)(l(.5),.72+n%2*.001))}}),u.grid([[1,.05],[.97,.056],[.93,.05],[.92,.038]].map(([e,t])=>_(e,t)),{closed:!0,st:`gloss`}),u.grid([.925,.5,.02].map(e=>_(e,.04)),{closed:!0,out:[0,0,1],st:f6(`chrome`,{rough:.015})});let v=e.sideAt(i),y=s.cab?e.cabAt(i)(a+.012,.1,0):v(f,c.ys(a)-.005,0);u.tube([[y[0]-i*.01,y[1],y[2]],[i*(d-p*.7),o-m*.75,f-.01],[i*(d-p*.2),o-m*.8,f-.01]],.013,`gloss`,{k:7})}}var _b,vb,yb=e=>e===_b?vb:(_b=e,vb=eb(e)),bb=Math.PI;function xb(e,t,n,r,i,a){let o=e.sh,s=e.C,c=t=>e.Zt(t),l=r.trim,u=!!o.hole,d=o.pos||{},f=!!o.cage,p=o.hole||{t:d.tub||(t===`gt`?[.4,.725]:[.33,.86]),w:t===`gt`?.585:.6},[m,h]=o.seat,g=c(d.seat??(u?.59:t===`gt`?.565:.56)),_=fb(),v=f?f6(`cloth`,{color:i,occ:.7}):u?f6(`leather`,{color:7225896,occ:.8}):f6(`cloth`,{color:i,occ:.45}),y=u?f6(`cloth`,{color:f?1908515:2235417,occ:.8}):f6(`cloth`),b=u?f6(`cloth`,{color:f?1711135:2760988,occ:.7}):`clothIn`,x=f6(`carbonIn`),S=f6(`helmet`,{color:i}),C=c(p.t[0])-.22,w=c(p.t[1])+.02,T=u?.66:.7,E=Math.min(s.yd(p.t[0]),s.yd(p.t[1]))-.005,D=.22,[O,k]=e.wells,A=Math.max(C,O.z+O.R+.03),j=Math.min(w,k.z-k.R-.02),M=e.wheelIn-.05,N=u?f6(`floorIn`,{color:1775638,occ:.6}):`floorIn`;if(l.block(T*2,.02,j-A,0,D,(A+j)/2,N),A>C&&l.block(M*2,.02,A-C,0,D,(C+A)/2,N),w>j){l.block(M*2,.02,w-j,0,D,(j+w)/2,N);for(let e of[1,-1])l.block(.02,k.y+k.R-D,w-j,e*M,(k.y+k.R+D)/2,(j+w)/2,b)}l.block(.2,.16,w-C,0,.3,(C+w)/2,t===`gt`?`carbonIn`:b,{bevel:.02}),l.block((w>j?M:T)*2,E-D+(t===`cup`?-.2:0),.02,0,(E+D)/2,w,b),l.block((A>C?M:T)*2,E-D,.02,0,(E+D)/2,C,`matte`);for(let n of[1,-1]){let r=t===`gt`?`carbonIn`:b,i=a?8:20;if(u)l.block(.03,E-D,w-C,n*(T+.01),(E+D)/2,(C+w)/2,b);else{let t=e.sideAt(n),a=Array.from({length:i+1},(e,r)=>{let a=Z(C-.03,w+.05,r/i),o=Math.min(...[E,E-.05].map(e=>Math.abs(t(a,e,-.005)[0]))),s=Math.min(T-.005,o-.02),c=D;for(let e of[O,k]){let t=Math.abs(a-e.z),n=e.R+.02;t<n&&(c=Math.max(c,e.y+Math.sqrt(n*n-t*t)))}return c=Math.min(c,E-.02),[[n*o,E-.006,a],[n*(s+.012),E,a],[n*s,E-.012,a],[n*s,c,a]]});l.grid(a.map(e=>e.slice(0,2)),{out:[0,1,0],st:r}),l.grid(a.map(e=>e.slice(1,3)),{out:[-n,1,0],st:r}),l.grid(a.map(e=>e.slice(2)),{out:[-n,0,0],st:r})}l.block(.03,.07,.42,n*(T-.02),E-.14,g-.2,v,{bevel:.012}),l.tube([[n*(T-.02),E-.22,g-.36],[n*(T-.05),E-.25,g-.26],[n*(T-.02),E-.22,g-.16]],.009,`red`,{k:6})}let P=new il([[-.3,-.02],[-.12,-.1],[.08,-.12],[.2,-.03],[.27,.16],[.34,.36],[.4,.52],[.42,.66]].map(([e,t])=>new K(0,t,e))),F=(e,t)=>{let n=a?10:22,r=a?6:14;for(let[t,i]of[[0,null],[.022,`black`]]){let a=Array.from({length:n+1},(i,a)=>{let o=a/n,s=P.getPoint(o),c=P.getTangent(o),l=o<.4?.225:o<.74?Z(.225,.24,Math.sin((o-.4)/.34*bb)):Z(.225,.13,X((o-.74)/.16,0,1)),u=o<.74?.1:o<.86?.02:.07;return Array.from({length:r+1},(n,i)=>{let a=i/r*2-1,o=u*Math.abs(a)**3.2-t;return[e+a*l,h+s.y+c.z*o,g+s.z-c.y*o]})});l.grid(a,{out:t?[0,-.3,1]:[0,.4,-1],st:i||((e,t)=>Math.abs(t/r*2-1)<.34&&e>n*.1&&e<n*.72?v:y)})}if(t)for(let t of[-1,1])l.grid(Array.from({length:12},(n,r)=>{let i=P.getPoint(.36+r/11*.4),a=P.getTangent(.36+r/11*.4),o=.012;return[-1,1].map(n=>[e+t*.1+n*.026,h+i.y+a.z*o,g+i.z-a.y*o])}),{out:[0,.3,-1],st:`red`})};F(m,!1),t!==`gt`&&!f?F(-m,!o.street):(l.block(.3,.2,.36,.36,.33999999999999997,g+.05,`carbonIn`,{bevel:.02}),l.cyl(.06,.06,.36,.36,.52,g-.28,`red`,{axis:`z`,n:16}));let I=c(d.dash??(u?.432:t===`gt`?.425:.37)),L=s.yc(.4)+(d.dy||0),R=u?.6:t===`gt`?.66:.68,ee=Array.from({length:a?13:41},(e,t,n=a?12:40)=>{let r=Z(-R,R,t/n),i=Math.exp(-(((r-m)/.17)**4)),o=-((r/R)**4)*.05;return[[-.34,-.05],[-.18,-.012],[-.04,.006+i*.03],[.08,0+i*.052],[.13,-.012+i*.05],[.142,-.03+i*.04],[.128-i*.05,-.045+i*.02],[.115-i*.05,-.1],[.13,-.15],[.1,-.21],[-.05,-.25]].map(([e,t])=>[r,L+t+o,I+e+(r/R)**2*.02])});if(l.grid(ee,{from:[0,L-.12,I-.1],st:t===`gt`?(e,t)=>t<6?y:x:b}),o.street){if(!a){let e=L-.1,t=I+.15;l.block(.25,.2,.03,0,e-.03,t-.004,`black`,{rx:-.3,bevel:.01}),l.block(.17,.085,.004,0,e+.012,t+.013,f6(`visor`,{rough:.12}),{rx:-.3,bevel:.002});for(let n of[-.07,0,.07])l.cyl(.021,.023,.02,n,e-.083,t+.038,`dark`,{axis:`z`,n:22,rx:-.3}),l.geo(new ld(.022,.0022,6,22).rotateX(-.3).translate(n,e-.08,t+.047),`satin`);for(let e of[-R+.1,R-.1]){l.geo(new ld(.036,.006,8,26).translate(e,L-.06,I+.15),`satin`),l.cyl(.034,.034,.01,e,L-.06,I+.142,`dark`,{axis:`z`,n:22});for(let t of[-.012,.012])l.block(.062,.003,.006,e,L-.06+t,I+.151,`black`)}}}else if(!a){let e=t===`gt`?.02:0,n=L-.1,r=I+.15;l.block(.24,.13,.03,e,n,r,`carbonIn`,{rx:-.3,bevel:.006});for(let t=0;t<10;t++){let i=t%5,a=Math.floor(t/5),o=e-.084+i*.042,s=n+.035-a*.045,c=r+.022-a*.012;a?l.block(.022,.026,.012,o,s,c,[`red`,`black`,`yellow`,`green`,`blue`][i],{rx:-.3,bevel:.003}):(l.cyl(.007,.007,.012,o,s,c,`alu`,{axis:`z`,n:10}),l.cyl(.003,.004,.03,o,s+.008,c+.014,`chrome`,{axis:`z`,n:8,rx:-.5}))}l.cyl(.017,.019,.018,e+.15,n+.02,r+.01,`red`,{axis:`z`,n:18}),l.geo(new ld(.022,.004,8,22).translate(e+.15,n+.02,r+.008),`chrome`);for(let e of u||t===`cup`?[-1,1]:[1])l.geo(new ld(.036,.007,8,26).translate(e*(R-.12),L-.06,I+.15),`satin`),l.cyl(.034,.034,.01,e*(R-.12),L-.06,I+.142,`dark`,{axis:`z`,n:22})}if(t!==`gt`){let e=g-.3;l.cyl(.012,.014,.2,0,.49,e,`alu`,{n:12,rx:.15}),l.geo(new cd(.026,16,12).translate(0,.6,e+.015),t===`cup`?`white`:`leather`),l.geo(new bc(.05,.07,14).translate(0,.41000000000000003,e),`cloth`),l.tube([[.09,.39,e+.2],[.09,.45999999999999996,e+.08],[.09,.49,e-.02]],.011,`black`,{k:7})}if(!a)for(let[e,t]of[[-.1,0],[0,0],[.1,.01]])l.block(.055,.085,.012,m+e,.38,I+.02-t,`alu`,{rx:-.5,bevel:.003});if(o.street){let t=e.cabAt(1)(o.cab.glass.front[2][0]-.02,1,-.075);l.block(.24,.055,.022,t[0],t[1],t[2],`black`,{bevel:.008,rx:.1}),l.block(.225,.042,.002,t[0],t[1],t[2]+.0125,f6(`chrome`,{rough:.02,occ:.8}),{rx:.1})}else if(!u){let n=o.roll,r=Sb(e,n),i=r[1]-.1,s=r[0]-.05,u=c(n),d=(e,t=.1)=>l.tube(e,.019,`cage`,{k:a?6:10,tension:t,n:a?12:20});d([[-.64,.3,u],[-.64,.75,u],[-s,i,u],[s,i,u],[.64,.75,u],[.64,.3,u]]),d([[-s,i,u],[.62,.32,u]]);for(let n of[-1,1]){d([[n*s,i,u],[n*.5,.7,c(t===`gt`?.8:.85)]]);let r=o.cab.glass.front[2][0],a=e.cabAt(n)(r+.015,.48,-.07),l=e.cabAt(n)(o.cab.glass.front[1][0]+.05,.44,-.05);d([[n*s,i,u],a,[l[0],l[1],l[2]+.02],[n*.66,.35,I+.02]],.25),d([[n*.66,.3,u],[n*.68,.62,I+.1]])}let f=e.cabAt(1)(o.cab.glass.front[2][0]-.02,1,-.075);l.block(.24,.055,.022,f[0],f[1],f[2],`black`,{bevel:.008,rx:.1}),l.block(.225,.042,.002,f[0],f[1],f[2]+.0125,f6(`chrome`,{rough:.02,occ:.8}),{rx:.1})}else if(f){let e=(e,t=.12,n=`cage`)=>l.tube(e,.0165,n,{k:a?6:10,tension:t,n:a?12:22}),t=c(.662),r=c(p.t[0])+.3,i=1.2;e([[-.6,.3,t],[-.6,.82,t],[-.45,i,t],[.45,i,t],[.6,.82,t],[.6,.3,t]]),e([[-.45,i,t],[.58,.4,t]]),e([[-.545,1.155,r+.15],[-.3,1.17,r+.06],[.3,1.17,r+.06],[.545,1.155,r+.15]],.3);for(let n of[-1,1])e([[n*.45,i,t],[n*.545,1.155,r+.15],[n*.625,.86,c(p.t[0])+.19],[n*.63,.4,c(p.t[0])+.1]],.2),e([[n*.45,1.18,t],[n*.43,.87,c(.8)]]),e([[n*.6,.34,t],[n*.63,.62,c(p.t[0])+.14]]),e([[n*.6,.7,t],[n*.63,.42,c(p.t[0])+.12]]);n&&l.tube([[m-.16,1.202,t],[m+.16,1.202,t]],.034,`black`,{k:10,n:4})}else for(let e of[-1,1]){let t=e*.35,r=c(.668);l.tube([[t-.18,.74,r+.02],[t-.17,1.02,r+.02],[t-.1,1.12,r+.02],[t+.1,1.12,r+.02],[t+.17,1.02,r+.02],[t+.18,.74,r+.02]],.022,`chrome`,{k:n?14:8,n:30,tension:.4}),l.tube([[t,1.115,r+.02],[t,.84,r+.3]],.016,`chrome`,{k:10}),l.block(.2,.1,.05,t,1.02,r-.005,`cloth`,{bevel:.02})}u&&Cb(e,r,p,n);let te=new K(m,L-(t===`gt`?.035:f?.12:.085),I+.33),ne=document.createElement(`canvas`);ne.width=320,ne.height=160;let z=new fc(ne);z.colorSpace=ot;let B=new ys(new sd(.2,.1),new ts({map:z,toneMapped:!1}));B.position.set(m,L+.078,I+.205),B.rotation.x=-.32,l.block(.222,.12,.026,m,L+.078-.0055,I+.205-.0165,`gloss`,{rx:-.32,bevel:.006}),l.tube([[m,L+.01,I+.19],[m,L-.06,I+.1]],.014,`alu`);let V=new ui,re=new ui;V.position.copy(te),V.rotation.x=-.36,V.add(re);let ie=new h6(!0,!n);a?ie.geo(new ld(wb,.015,6,18),`cloth`).block(.28,.03,.01,0,0,0,`black`):(Tb(ie,t,n,i,!f),Eb(ie,t,n));let ae=new ys(ie.build(),_.trimW);ae.receiveShadow=!0,re.add(ae);let oe=new h6(!0);oe.cyl(.03,.04,.24,0,0,-.14,`black`,{axis:`z`,n:18});let se=new ys(oe.build(),_.trimW);V.add(se);let ce=new ui,le=h+.62,ue=g+.13,de=new h6(!0,!n),fe=new _c(.17,.3,n?8:4,n?20:12).scale(1.18,1,.8).rotateX(.25).translate(m,h+.24,g+.12);de.geo(fe,e=>{let t=Math.abs(e[0]-m);return t>.07&&t<.125&&e[2]<g+.15?`red`:`suit`});let pe=new cd(.142,a?24:40,a?16:30),me=pe.attributes.position;for(let e=0;e<me.count;e++){let t=me.getX(e)*.95,n=me.getY(e)*1.02,r=me.getZ(e)*1.12,i=X(-r/.16,0,1),a=X(-(n+.01)/.1,0,1);r-=i*a*.022,n<-.09&&(n=-.09-(n+.09)*-.45),r>.05&&n>.06&&(r+=.012),me.setXYZ(e,t,n,r)}pe.computeVertexNormals(),pe.translate(m,le,ue),de.geo(pe,e=>{let t=Math.abs(e[0]-m),n=e[1]-le;return t<.02&&n>.03?S:t<.036&&n>.03?`suit`:n<-.055?S:`helmet`});let he=new cd(.146,a?14:32,a?5:10,bb*1.13,bb*.74,1.2,.56).scale(.96,1.02,1.135);de.geo(he.translate(m,le,ue),`visor`);for(let e of[-1,1])de.cyl(.018,.018,.012,m+e*.137,le+.012,ue-.02,`satin`,{axis:`x`,n:14});de.geo(new ld(.115,.03,10,24,bb*1.3).rotateX(bb/2).rotateY(bb*.15).translate(m,h+.47,g+.15),`carbonIn`);for(let e of[-1,1])de.tube([[m+e*.18,h+.42,g+.1],[m+e*.27,h+.2,g-.1],[m+e*.2,te.y-.05,te.z+.13],[m+e*.165,te.y-.01,te.z+.05]],.048,`suit`,{k:n?12:7,n:18});let ge=new ys(de.build(),_.trimW);return ge.castShadow=!0,ge.receiveShadow=!0,ce.add(ge),{steer:re,col:V,driver:ce,disp:ne,dispTex:z,ds:B,head:new K(m,le+(u?.03:t===`gt`?-.005:.02),ue-.09)}}var Sb=(e,t)=>{let n=e.cabAt(1)(t,.5,0),r=e.cabAt(1)(t,1,0);return[n[0],r[1]]};function Cb(e,t,n,r){let i=e.C,a=e.Zt(n.t[0]-.012),o=[],s=[];for(let e=0;e<=24;e++){let t=-1+2*e/24,r=t*.68,c=a+t*t*.13,l=i.yd(n.t[0])+.012-t*t*.03;o.push([r,l,c]),s.push([r*.86,Z(l,1.17,1-Math.abs(t)**4*.07),c+.3+t*t*.02])}let c=Array.from({length:7},(e,t)=>o.map((e,n)=>{let r=t/6,i=Math.sin(r*bb)*.012;return[Z(e[0],s[n][0],r),Z(e[1],s[n][1],r)+i,Z(e[2],s[n][2],r)-i]}));t.screen.grid(c,{out:[0,.5,-.86]}),t.trim.tube([o[0],...[.45,.8].map(e=>[0,1,2].map(t=>Z(o[0][t],s[0][t],e))),...s.slice(1,24),...[.8,.45].map(e=>[0,1,2].map(t=>Z(o[24][t],s[24][t],e))),o[24]],.0165,`gloss`,{k:r?10:6,n:130,tension:.5}),t.trim.tube(o,.011,`rubber`,{k:6,n:40}),t.trim.block(.2,.05,.02,0,1.115,a+.3,`black`,{bevel:.008,rx:.1}),t.trim.block(.186,.038,.002,0,1.115,a+.3115,f6(`chrome`,{rough:.02}),{rx:.1});let l=[];for(let t=0;t<56;t++){let r=t/56*2*bb,i=e=>Math.sign(e)*Math.abs(e)**(1/3),a=(n.t[0]+n.t[1])/2+i(Math.cos(r))*(n.t[1]-n.t[0])/2,o=i(Math.sin(r))*n.w,s=e.topAt()(e.Zt(a),o||1e-4,.003);l.push(s)}t.trim.tube(l,.017,e.sh.cage?`rubber`:`leather`,{closed:!0,k:r?10:6,n:110})}var wb=.155;function Tb(e,t,n,r,i=!0){let a=n?14:8,o=`cloth`;if(t===`gt`){let t=[[.09,.108],[.135,.098],[.162,.05],[.157,0],[.16,-.05],[.135,-.1],[.09,-.112]];for(let n of[1,-1])e.tube(t.map(([e,t])=>[n*e,t,0]),.0165,o,{k:a,n:40});let n=new vl;n.moveTo(-.105,.066),n.lineTo(.105,.066),n.quadraticCurveTo(.135,.02,.115,-.075),n.lineTo(.06,-.105),n.lineTo(-.06,-.105),n.lineTo(-.115,-.075),n.quadraticCurveTo(-.135,.02,-.105,.066),e.geo(new nd(n,{depth:.014,bevelSize:.004,bevelThickness:.004,bevelSegments:2}).translate(0,0,-.012),`carbonIn`),[[`red`,-.085,.045],[`yellow`,.085,.045],[`blue`,-.09,.008],[`green`,.09,.008],[`white`,-.075,-.03],[`red`,.075,-.03]].forEach(([t,n,r])=>{e.cyl(.0095,.0095,.012,n,r,.01,t,{axis:`z`,n:16}),e.geo(new ld(.0125,.0022,6,18).translate(n,r,.008),`satin`)});for(let t of[-.038,0,.038])e.cyl(.012,.014,.016,t,-.068,.012,`black`,{axis:`z`,n:18}),e.block(.003,.012,.004,t,-.063,.021,`white`);e.block(.08,.032,.004,0,.034,.008,f6(`visor`,{rough:.15}),{bevel:.0015});for(let t of[-1,1])e.block(.05,.07,.004,t*.1,.02,-.035,`carbonIn`,{bevel:.0015})}else{let n=Array.from({length:40},(e,n)=>{let r=n/40*2*bb;return[Math.sin(r)*wb,Math.max(t===`cup`?-.122:-1,Math.cos(r)*wb),0]});e.tube(n,.0155,t===`cup`||!i?o:`leather`,{closed:!0,k:a,n:90});for(let n of[bb/2,-bb/2,bb]){let r=new gc(.03,t===`cup`&&n===bb?.09:.115,.005).translate(0,.085,-.004);if(r.rotateZ(-n),e.geo(r,t===`cup`?`black`:`alu`),t!==`cup`)for(let t of[.075,.1])e.cyl(.007,.007,.0062,Math.sin(n)*t,Math.cos(n)*t,-.004,`matte`,{axis:`z`,n:12})}e.geo(new od([[.044,-.02],[.044,.004],[.036,.011],[.012,.013],[0,.013]].map(([e,t])=>new G(e,t)),26).rotateX(bb/2),`black`),e.cyl(.017,.017,.008,0,0,.013,f6(`accent`,{color:r}),{axis:`z`,n:20}),t===`cup`&&e.geo(new ld(wb,.0163,a,8,.16).rotateZ(bb/2-.08),`mark`)}}function Eb(e,t,n){let r=t===`gt`?.158:wb,i=n?9:6;for(let t of[1,-1]){for(let n=0;n<4;n++){let a=.032-n*.0215,o=.0275-(n===3?.002:0);t>0||bb-2.9+.4;let s=Array.from({length:9},(e,n)=>{let i=Z(-1.1,2.6,n/8),s=Math.cos(i)*o,c=-Math.sin(i)*o;return[t*(r+s),a-.004*n/8,c]});e.tube(s,n===3?.0095:.0108,`glove`,{k:i,n:14}),e.geo(new cd(.0108,i,6).translate(...s[8]),`glove`),e.geo(new cd(.0112,i,6).translate(...s[0]),`glove`)}e.tube([[t*(r+.018),.02,.026],[t*(r-.004),.034,.03],[t*(r-.024),.044,.018]],.0118,`glove`,{k:i}),e.geo(new cd(.0118,i,6).translate(t*(r-.024),.044,.018),`glove`),e.geo(new cd(.034,16,12).scale(.62,1.28,.98).translate(t*(r+.017),-.002,.022),`glove`),e.block(.014,.04,.026,t*(r+.036),0,.012,`accent`,{bevel:.005}),e.tube([[t*(r+.018),-.012,.04],[t*(r+.026),-.034,.085],[t*(r+.036),-.07,.15],[t*(r+.046),-.115,.23]],.031,`suit`,{k:n?14:8,n:12}),e.geo(new ld(.032,.0055,8,20).rotateX(-.45).translate(t*(r+.0245),-.03,.076),`red`)}}var e8=Math.PI,t8=(e,t)=>new G(e,t),n8={};function r8(t){if(n8[+t])return n8[+t];let n=2048,r=(e,r)=>{let i=bv(4);e.fillStyle=r?`#808080`:`#1b1b1c`,e.fillRect(0,0,n,256);for(let t=0;t<3;t++)e.fillStyle=r?`#a8a8a8`:`#202021`,e.fillRect(0,8+t*5,n,2);e.fillStyle=r?`#969696`:`#1f1f20`,e.fillRect(0,80,n,3);for(let i=0;i<2;i++){let a=i*n/2;e.textBaseline=`middle`,e.font=`900 52px "Arial Black",Arial`,e.fillStyle=r?`#c8c8c8`:t?`#3a3a3b`:`#d9d6cd`,e.fillText(`MIDBAR`,a+90,53),e.font=`700 22px Arial`,e.fillStyle=r?`#b0b0b0`:`#77756f`,e.fillText(`DUNE SPORT`,a+420,44),e.fillText(t?`ROAD SPORT`:`SOFT · RACING USE`,a+420,66),t||(e.fillStyle=r?`#b8b8b8`:`#e2ab00`,e.fillRect(a+720,34,190,7),e.fillRect(a+720,64,190,7))}e.fillStyle=r?`#808080`:`#151516`,e.fillRect(0,92,n,82);for(let t=0;t<900;t++){let t=i()*n,a=92+i()*82,o=i();e.fillStyle=r?o<.5?`rgba(200,200,200,.35)`:`rgba(40,40,40,.35)`:o<.5?`rgba(48,46,44,.5)`:`rgba(8,8,8,.5)`,e.fillRect(t,a,4+i()*26,1+i()*2)}for(let t=0;t<40;t++)for(let i of[112,133,154])e.fillStyle=r?`#303030`:`#060606`,e.beginPath(),e.arc(t*n/40+12,i,2.2,0,7),e.fill();e.fillStyle=r?`#a0a0a0`:`#19191a`,e.fillRect(0,174,n,82),e.fillStyle=e.strokeStyle=r?`#101010`:`#050505`;for(let t of[196,214,232])e.fillRect(0,t-2,n,5);e.lineWidth=4;for(let t=0;t<64;t++){let n=t*32;e.beginPath(),e.moveTo(n,174),e.lineTo(n+20,194),e.moveTo(n+12,216),e.lineTo(n+26,230),e.moveTo(n+30,256),e.lineTo(n+8,234),e.stroke()}},i=Sy(n,256,e=>r(e,0)),a=Sy(n,256,e=>r(e,1),{srgb:!1});for(let t of[i,a])t.wrapS=e;return n8[+t]=[0,1].map(e=>new xd({map:i,bumpMap:e?a:null,bumpScale:.0045,roughness:.82,envMapIntensity:.75})),n8[+t]}var i8,a8=()=>i8||=Sy(1024,128,e=>{let t=bv(6);e.fillStyle=`#8d8d90`,e.fillRect(0,0,1024,128);for(let n=0;n<260;n++)e.fillStyle=`rgba(${t()<.5?`30,30,32`:`200,200,205`},${t()*.22})`,e.fillRect(0,t()*128,1024,1+t()*1.5);for(let t=0;t<48;t++){e.fillStyle=`#0b0b0c`;for(let n=0;n<3;n++)e.beginPath(),e.ellipse((t+n/3)*21.33%1024,26+n*36,3.4,7,0,0,7),e.fill()}},{aniso:8}),o8,s8=()=>o8||=Sy(256,256,e=>{let t=e.createRadialGradient(128,128,20,128,128,126);[[0,.95],[.2,.85],[.35,.6],[.7,.42],[.88,.55],[.95,.95],[1,.95]].forEach(([e,n])=>t.addColorStop(e,`rgba(255,255,255,${n})`)),e.fillStyle=t,e.fillRect(0,0,256,256);for(let t=0;t<60;t++)e.strokeStyle=`rgba(${t%2?0:255},${t%2?0:255},${t%2?0:255},.07)`,e.beginPath(),e.arc(128,128,24+t*1.7,0,7),e.stroke()});function c8(e,t,n,r,i,a,o){let s=fb(),c=new ui,l=new ui,u=new ui;c.add(l),l.add(u);let d=t/2,f=e*.735,p=[20,40,64][i],m=i?40:16,h=n.rim,g=new sr().makeRotationY(r<0?e8:0),_=(e,t,n,r)=>{let i=new ys(e.applyMatrix4(g),t);return i.castShadow=!!r,i.receiveShadow=!0,n.add(i),i},v=(e,t,n,r=p)=>n.geo(new od(e,r).rotateZ(-e8/2),t),y=[[f-.003,.84,0],[f+.007,.92,.04],[e*.79,.995,.1],[e*.86,1.045,.2],[e*.925,1.03,.29],[e-.013,.965,.345],[e-.005,.9,.38],[e-.001,.76,.43],[e,.4,.48]],b=e=>a||e<.36?e:.68+(e-.36),x=[...y.map(([e,t,n])=>[e,t*d,b(n)]),[e,0,b(.52)],...y.slice().reverse().map(([e,t,n])=>[e,-t*d,b(n<.36?n:1.04-n)])],S=[],C=new h6(!1);for(let[e,t,n]of x)S.push(Array.from({length:p+1},(n,r)=>{let i=r/p*2*e8;return[t,Math.cos(i)*e,Math.sin(i)*e]}));C.grid(S,{weld:!0,uv:(e,t)=>[(e<x.length/2?1:-1)*t/p,1-x[e][2]],from:void 0,out:(e,t)=>[0,S[e][t][1],S[e][t][2]]}),_(C.build(),r8(!!n.street)[+(i>0)],u,!0);let w=new h6(!0,!i),T=f6(`satin`,{color:h.col,rough:.32,metal:.75,occ:.55}),E=f6(`satin`,{color:h.col,rough:.3,metal:.7,occ:.85}),D=f6(`chrome`,{color:h.lip,rough:.16,occ:.9});v([t8(f+.002,d*.86),t8(f+.003,d*.915),t8(f-.003,d*.94),t8(f-.009,d*.92),t8(f-.012,d*.86)],D,w),v([t8(f-.012,d*.86),t8(f-.02,d*.7),t8(f-.024,d*.3),t8(f-.03,-d*.4),t8(f-.012,-d*.9)],T,w,Math.max(i?24:14,p>>1));let O=f*h.disc,k=d*.02;{let e=o?.1:e8-.1-1.05,t=new vl,r=i?10:4,a=Math.min(f-.034,O+.02),s=O*.62;for(let n=0;n<=r;n++){let i=e+n/r*1.05;t[n?`lineTo`:`moveTo`](Math.cos(i)*a,Math.sin(i)*a)}for(let n=r;n>=0;n--){let i=e+.05+n/r*.95;t.lineTo(Math.cos(i)*s,Math.sin(i)*s)}let c=f6(`red`,{color:n.cal,rough:.3,occ:.75});if(w.geo(new nd(t,{depth:.05,bevelSize:.007,bevelThickness:.009,bevelSegments:i?2:1}).rotateY(e8/2).translate(k-.02,0,0),c),i)for(let t of[.28,.72]){let n=e+t*1.05,r=(s+a)/2;w.cyl(.013,.013,.006,k+.042,Math.sin(n)*r,-Math.cos(n)*r,`steel`,{axis:`x`,n:12})}}v([t8(.02,k+.022),t8(O*.46,k+.022),t8(O*.52,k+.014)],f6(`satin`,{color:a?9071132:5592922,occ:.55}),w,i?28:12),_(w.build(),s.trimW,l,!1);let A=new h6(!1),j=(e,t,n)=>A.grid([e,t].map(e=>Array.from({length:m+1},(t,r)=>[n,Math.cos(r/m*2*e8)*e,Math.sin(r/m*2*e8)*e])),{out:[Math.sign(n-k)||1,0,0],uv:(e,t)=>[t/m,e]});j(O*.5,O,k+.016),j(O*.5,O,k-.016),A.grid([k-.016,k+.016].map(e=>Array.from({length:m+1},(t,n)=>[e,Math.cos(n/m*2*e8)*O,Math.sin(n/m*2*e8)*O])),{out:(e,t)=>[0,Math.cos(t/m*2*e8),Math.sin(t/m*2*e8)],uv:(e,t)=>[t/m,.5]});let M=new xd({map:a8(),color:a?0x9a9690:0xc8c8cc,roughness:.34,metalness:.85,envMapIntensity:.8,emissive:0xff3a08,emissiveIntensity:0});_(A.build(),M,u,!1);let N=new h6(!0,!i),P=h.n,F=(e,{r0:t=f*.22,r1:n=f-.014,x0:r=d*.34,x1:a=d*.8,w0:o=.04,w1:s=.03,d:c=.03,pw:l=2,sweep:u=()=>0,bev:p=.006})=>{let m=i>1?8:i?6:3,h=i=>{let d=i/m,f=Z(t,n,d),h=Z(r,a,d**l),g=Z(o,s,d)/2*(1+.5*X((d-.86)/.14,0,1)),_=e+u(d),v=p,y=c*(1-.25*d),b=Math.cos(_),x=Math.sin(_),S=(e,t)=>[h+t,f*b-e*x,f*x+e*b];return[S(-g,-y),S(-g,-v),S(-g+v,0),S(g-v,0),S(g,-v),S(g,-y)]},g=Array.from({length:m+1},(e,t)=>h(t)),_=Math.cos(e),v=Math.sin(e),y=[[0,v,-_],[.7,v,-_],[1,0,0],[.7,-v,_],[0,-v,_]];for(let e=0;e<5;e++)N.grid(g.map(t=>[t[e],t[e+1]]),{out:y[e],st:E})};for(let e=0;e<P;e++){let t=e/P*2*e8+.1;if(h.type===`y`)for(let e of[-1,1])F(t,{w0:.024,w1:.017,d:.034,pw:2.2,x0:d*.22,x1:d*.82,sweep:t=>e*(.02+.15*t**1.2)});else if(h.type===`twin`)for(let e of[-1,1])F(t,{w0:.026,w1:.024,d:.032,pw:1.7,x0:d*.42,x1:d*.82,sweep:t=>e*(.13+.035*t)});else F(t,{w0:.056,w1:.036,d:.032,pw:1.4,x0:d*.5,x1:d*.8,bev:.009})}let I={y:.22,twin:.42,fat:.5}[h.type]*d;if(v([t8(f*.3,I-.03),t8(f*.3,I-.004),t8(f*.27,I+.004),t8(f*.16,I+.004),t8(f*.15,I+.002)],E,N,i?32:14),h.lugs){for(let e=0;e<h.lugs;e++){let t=e/h.lugs*2*e8+.4,n=f*.205;N.cyl(.0095,.011,.02,I+.012,Math.cos(t)*n,Math.sin(t)*n,`chrome`,{axis:`x`,n:6})}v([t8(f*.15,I),t8(f*.14,I+.012),t8(f*.1,I+.017),t8(0,I+.018)],f6(`gloss`),N,i?24:10)}else v([t8(f*.16,I+.002),t8(f*.15,I+.02),t8(f*.11,I+.024)],`alu`,N,i?28:12),N.cyl(f*.115,f*.125,.045,I+.03,0,0,r>0?`blue`:`red`,{axis:`x`,n:6}),N.cyl(f*.07,f*.07,.05,I+.032,0,0,`steel`,{axis:`x`,n:14});i&&N.cyl(.004,.004,.03,d*.84,f-.035,0,`black`,{axis:`x`,n:6});let L=_(N.build(),s.trimW,u,i>0),R=new ys(new vc(f-.012,48).rotateY(e8/2).applyMatrix4(g),new xd({alphaMap:null,map:s8(),color:new q(h.col).multiplyScalar(.75),roughness:.4,metalness:.6,transparent:!0,opacity:0,depthWrite:!1}));return R.position.x=r*d*.66,l.add(R),R.visible=!1,{group:c,hub:l,spin:u,spokes:L,blur:R,disc:M}}var l8,u8=()=>l8||=Sy(128,256,e=>{let t=e.createImageData(128,256);for(let e=0;e<256;e++)for(let n=0;n<128;n++){let r=(n-63.5)/64*1.5,i=(e-127.5)/128*1.22,a=Math.hypot(Math.max(0,Math.abs(r)-.62),Math.max(0,Math.abs(i)-.72)*2.2),o=Math.max(0,1-a/.5);t.data.set([0,0,0,255*o*o*(3-2*o)],(e*128+n)*4)}e.putImageData(t,0,0)},{aniso:1});function d8(e,{color:t=e.color,no:n=7,lod:r=2,simple:i=!1,texSize:a=2048}={}){let o=e.id,s=y6[o],c=s.fam||o,l=fb(),u=new w6(s,e,r),d=e.size[2],f=new ui,p=new ui;f.add(p);let m=nb(u,c,t,n,a,r>0),h=sb(m[0],m[1],m[2],m[2]?{}:{flake:0}),g=new xd({color:4850692,roughness:.3,emissive:0xff0a03,emissiveIntensity:.35,side:2}),_={paint:new h6(!1),trim:new h6(!0,!r),lens:new h6(!1),lensRed:new h6(!1),led:new h6(!1),tail:new h6(!1),glass:new h6(!1),screen:new h6(!1)};mb(u,c,r,_,t);let v=xb(u,c,r,_,t,i),y=null;for(let[e,t]of Object.entries(_)){if(!t.count)continue;let n=e===`paint`?h:e===`tail`?g:l[e],i=new ys(t.build(),n);i.castShadow=e===`paint`||e===`trim`&&r>0,i.receiveShadow=!n.transparent,n.transparent&&(i.renderOrder=e===`glass`||e===`screen`?8:6),p.add(i),(e===`glass`||e===`screen`)&&(y=i)}p.add(v.col,v.ds,v.driver);let b=[0,1,2,3].map(t=>{let n=t<2?0:1;return c8(e.radius[n],e.tyre.width*(n&&c===`gt`?1.08:1),s,t%2?1:-1,r,c===`gt`||!!s.slick,!n)});b.forEach(e=>f.add(e.group));let x=new ys(new sd(e.size[0]*1.5,d*1.22),new ts({map:u8(),transparent:!0,opacity:.72,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-30,color:0}));return x.geometry.rotateX(-Math.PI/2),x.geometry.translate(0,0,(e.b-e.a)/2),x.renderOrder=4,f.add(x),{root:f,body:p,wheels:b,steer:v.steer,driver:v.driver,tail:g,glass:y,disp:v.disp,dispTex:v.dispTex,blob:x,head:v.head,hood:new K(0,u.C.yc(.3)+.16,u.Zt(.3)),spec:e,dispose(){f.traverse(e=>e.geometry?.dispose()),m.forEach(e=>e.dispose()),h.dispose(),g.dispose(),v.dispTex.dispose(),b.forEach(e=>{e.disc.dispose(),e.blur.material.dispose()})}}}var f8=class{constructor(e,t){this.r=e,this.every=t;let n=t?256:128;if(this.rt=new fm(n,{type:g,generateMipmaps:!0,minFilter:c}),this.cam=new vp(.4,1500,this.rt),this.cam.coordinateSystem=e.coordinateSystem,this.cam.updateCoordinateSystem(),this.i=0,this.p=new K,rb.liveSize.value=n,rb.liveK.value=0,!t){let e=new vc(900,48,0,Math.PI*2).rotateX(-Math.PI/2);this.ground=new ys(e,new yd({depthTest:!1,depthWrite:!1,uniforms:{a:{value:new q},b:{value:new q}},vertexShader:`varying vec2 p; void main(){ p=position.xz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 p; uniform vec3 a,b; void main(){ float r=length(p); gl_FragColor=vec4(mix(a,b,smoothstep(7.,11.,r+sin(atan(p.x,p.y)*5.)*1.5)),1.); }`})),this.ground.renderOrder=50,this.ground.frustumCulled=!1}}reset(){this.i=0,this.done=!1}face(e,t,n){let r=this.r,i=this.i%6;i!==0&&this.every||(this.p.copy(t).y+=.85),this.cam.position.copy(this.p),this.cam.updateMatrixWorld(!0);let a=this.cam.children[i],o=n.map(e=>e.visible),s=r.shadowMap.autoUpdate;n.forEach(e=>e.visible=!1),r.shadowMap.autoUpdate=!1,this.rt.texture.generateMipmaps=i===5;let{liveCube:c,liveK:l}=rb,u=c.value,d=l.value;c.value=null,l.value=0,e.render(a,this.rt,i,this.ground?this.lit(e):null),c.value=u,l.value=d,r.shadowMap.autoUpdate=s,r.setRenderTarget(null),n.forEach((e,t)=>e.visible=o[t]),++this.i>=6&&(rb.liveCube.value=this.rt.texture,rb.liveK.value=1,this.done=!0)}lit(e){let t=this.ground,n=e.time,r=t.material.uniforms,i=Math.max(.2,e.dir.y);return t.position.set(this.p.x,this.p.y-.85,this.p.z),r.a.value.set(3815995).multiplyScalar(i*n.sunI*.3+n.amb*.4),r.b.value.set(0x9c8562).multiplyScalar(i*n.sunI*.3+n.amb*.4),t}update(e,t,n){if(this.done)this.every&&this.face(e,t,n);else for(let r=0;r<(this.every?6:1);r++)this.face(e,t,n)}full(e,t){this.reset();for(let n=0;n<6;n++)this.face(t.world,e.root.position,[e.root,t.fx.mesh,t.skids.mesh])}},p8=()=>matchMedia(`(pointer:coarse)`).matches&&(navigator.maxTouchPoints>0||`ontouchstart`in window||/iPhone|iPad|Android/.test(navigator.userAgent)),m8={low:{name:`Лёгкая`,pr:1.25,shadow:1024,shR:38,grass:1800,rocks:220,post:!1,msaa:!0,hi:!1,car:[1,0],tex:1024,particles:220,env:1},mid:{name:`Средняя`,pr:1.75,shadow:2048,shR:48,grass:8e3,rocks:500,post:!1,msaa:!0,hi:!1,car:[1,0],tex:1024,particles:380,env:1},high:{name:`Максимум`,pr:2,shadow:4096,shR:72,grass:24e3,rocks:1300,post:!0,msaa:!0,hi:!0,car:[2,1],tex:2048,particles:800,env:1}},h8=()=>p8()?`mid`:`high`,g8=1/480,_8=9.81,v8=1.16,y8=30/Math.PI,b8=(e,t,n)=>Math.sin(t*Math.atan(n*e)),x8=class{constructor(e,t,n=0){this.spec=e,this.track=t,this.id=n,this.p=[0,0,0],this.q=[0,0,0,1],this.v=[0,0,0],this.w=[0,0,0],this.pp=[0,0,0],this.pq=[0,0,0,1],this.R=new Float64Array(9);let r=e.a+e.b,i=e.mass,a=Math.tan(Math.PI/2/e.tyre.C);this.mfB=a,this.L=r,this.wheels=[0,1,2,3].map(t=>{let n=t<2,a=+!n,o=i*_8*(n?e.b:e.a)/r/2,s=o/_8,c=2*Math.PI*e.freq[a],l=s*c*c,u=o/l,d=e.radius[a],f=u+.06;return{i:t,front:n,ax:a,x:(t%2?1:-1)*e.track[a]/2,z:n?-e.a:e.b,y:f-u+d-e.cgH,r:d,k:l,cb:2*e.zeta[0]*Math.sqrt(l*s),cr:2*e.zeta[1]*Math.sqrt(l*s),load0:o,free:f,c0:u,comp:u,len:f-u,spin:0,ang:0,steer:0,ux:0,uy:0,fz:o,kappa:0,alpha:0,slip:0,fx:0,fy:0,type:0,hint:-1,abs:1,temp:62,brakeT:0,I:.5*(n?19:21)*d*d*1.15+.15,cx:0,cy:0,cz:0,ground:!0,vs:0,lat:0}}),this.controls={throttle:0,brake:0,steer:0,hand:0,up:!1,down:!1},this.assist={abs:!0,tc:!0,esc:!1,auto:!0},this.reset(0)}get speed(){return Math.hypot(this.v[0],this.v[1],this.v[2])}get forward(){let e=this.R;return[-e[2],-e[5],-e[8]]}get vx(){let e=this.R,t=this.v;return-(e[2]*t[0]+e[5]*t[1]+e[8]*t[2])}get rpm(){return this.we*y8}place(e,t,n,r){let i=this.track,a=i.grid.sample(e,t),o=i.contact(e,t,-1).height,s=Math.atan2(-n,-r),c=Math.sin(s/2),l=Math.cos(s/2);this.q=[0,c,0,l];let u=[-a[1],1,-a[2]],d=Math.hypot(...u),f=u[2]/d,p=-u[0]/d,m=Math.hypot(f,p);if(m>1e-5){let e=Math.asin(Math.min(1,m))/2,t=Math.sin(e)/m;this.q=S8([f*t,0,p*t,Math.cos(e)],this.q)}this.p=[e,o+this.spec.cgH+.01,t],this.v=[0,0,0],this.w=[0,0,0];for(let e of this.wheels)e.spin=e.ux=e.uy=0,e.comp=e.c0,e.hint=-1,e.abs=1;this.we=this.spec.engine.idle/y8,this.gear=1,this.shiftT=0,this.shiftTo=1,this.tcCut=1,this.revT=0,this.escOn=0,this.absOn=0,this.tcOn=0,this.clutch=0,this.impact=0,this.wallHit=0,this.thr=0,this.load=0,this.scrape=0,this.ax=this.ay=0,this.air=0,this.mats(),this.pp=[...this.p],this.pq=[...this.q],this.loc={...i.locate(e,t,-1)}}reset(e){let t=this.track.gridSlot(e);this.place(t.x,t.z,t.tx,t.tz)}recover(){let e=this.track.locate(this.p[0],this.p[2],this.loc.i),t=this.track.pointAt(e.s,X(e.lat,-e.hw*.5,e.hw*.5));this.place(t.x,t.z,t.tx,t.tz)}mats(){let[e,t,n,r]=this.q,i=this.R;i[0]=1-2*(t*t+n*n),i[1]=2*(e*t-n*r),i[2]=2*(e*n+t*r),i[3]=2*(e*t+n*r),i[4]=1-2*(e*e+n*n),i[5]=2*(t*n-e*r),i[6]=2*(e*n-t*r),i[7]=2*(t*n+e*r),i[8]=1-2*(e*e+t*t)}torqueAt(e){let t=this.spec.engine.curve;if(e<=t[0][0])return t[0][1]*Math.max(.3,e/t[0][0]);for(let n=1;n<t.length;n++)if(e<t[n][0])return Z(t[n-1][1],t[n][1],(e-t[n-1][0])/(t[n][0]-t[n-1][0]));return t[t.length-1][1]}ratio(e){let t=this.spec;return e>0?t.gears[e-1]*t.final:e<0?-t.reverse*t.final:0}shift(e){if(this.shiftT>0)return!1;let t=this.gear+e,n=this.spec;return t<-1||t>n.gears.length||t===-1&&this.vx>2.5||t===1&&this.gear===0&&this.vx<-2.5||e<0&&t>0&&Math.abs(this.vx)/n.radius[n.drive===`fwd`?0:1]*this.ratio(t)*y8>n.engine.red*1.03?!1:(this.shiftTo=t,this.shiftT=n.shiftTime,this.shifted=e,!0)}#e(e,t,n){let r=this.spec,i=r.engine,a=r.drive===`fwd`?0:2;if(this.shiftT>0){this.shiftT-=e,this.shiftT<=0&&(this.gear=this.shiftTo,this.sinceShift=0);return}if(this.sinceShift=(this.sinceShift||0)+e,!this.assist.auto||this.gear<1)return;let o=Math.max(0,this.vx)/r.radius[+!!a],s=e=>o*this.ratio(e)*y8,c=Math.max(this.wheels[a].kappa,this.wheels[a+1].kappa)>r.tyre.kp*2.2;if(this.rpm>i.shift&&!c&&t>.15&&this.gear<r.gears.length&&this.sinceShift>.12&&s(this.gear)>i.shift*.9)this.shift(1);else if(this.gear>1&&this.sinceShift>(n>.1?.1:.45)){let e=s(this.gear-1),r=n>.1?.86:t>.7?.74:.5;e<i.red*r&&this.shift(-1)}}step(e){let t=this.spec,n=t.tyre,r=this.R,i=this.p,a=this.v,o=this.w,s=this.wheels,c=this.controls,l=this.assist,u=this.track;for(let e=0;e<3;e++)this.pp[e]=i[e];for(let e=0;e<4;e++)this.pq[e]=this.q[e];let d=c.throttle,f=c.brake,p=this.vx,m=Math.abs(p);if(c.up&&=(this.shift(1),!1),c.down&&=(this.shift(-1),!1),l.auto){if(this.gear>=1&&m<.8&&f>.4&&d<.1)this.revT+=e,this.revT>.25&&this.shiftT<=0&&(this.gear=-1,this.revT=0);else if(this.gear<0){if(d>.2&&p>-.8)this.gear=1;else{let e=d;d=f,f=e}}else this.gear===0?this.gear=1:this.revT=0}this.#e(e,d,f),this.thr+=(d-this.thr)*Math.min(1,e*28);let h=c.steer*t.steer.max,g=t.track[0]/2/this.L;if(Math.abs(h)>1e-4){let e=Math.tan(h);s[0].steer=Z(h,Math.atan(e/(1+e*g)),.6),s[1].steer=Z(h,Math.atan(e/(1-e*g)),.6)}else s[0].steer=s[1].steer=h;let _=r[0]*o[0]+r[1]*o[1]+r[2]*o[2],v=r[3]*o[0]+r[4]*o[1]+r[5]*o[2],y=r[6]*o[0]+r[7]*o[1]+r[8]*o[2],b=0,x=-t.mass*_8,S=0,C=0,w=0,T=0,E=(e,t,n,r,a,o)=>{b+=e,x+=t,S+=n;let s=r-i[0],c=a-i[1],l=o-i[2];C+=c*n-l*t,w+=l*e-s*n,T+=s*t-c*e},D=r[1],O=r[4],k=r[7],A=0,j=0;for(let n of s){let a=i[0]+r[0]*n.x+r[1]*n.y+r[2]*n.z,o=i[1]+r[3]*n.x+r[4]*n.y+r[5]*n.z,s=i[2]+r[6]*n.x+r[7]*n.y+r[8]*n.z,c=a-D*(n.len+n.r),l=s-k*(n.len+n.r),d=u.contact(c,l,n.hint<0?this.loc.i:n.hint);n.hint=d.i,n.type=d.type,n.mu=d.mu,n.rr=d.rr,n.dig=d.dig,n.nx=d.nx,n.ny=d.ny,n.nz=d.nz,n.lat=d.lat;let f=Math.max(.25,D*d.nx+O*d.ny+k*d.nz),p=((a-c)*d.nx+(o-d.height)*d.ny+(s-l)*d.nz)/f-n.r,m=X(p,n.free-t.travel[n.ax]-n.c0-.02,n.free),h=n.free-p;n.rate=X((h-n.pc)/e||0,-4,4),n.pc=h,n.comp=Math.max(0,h),n.len=m,n.hit=h>0,n.cx=a-D*(m+n.r),n.cy=o-O*(m+n.r),n.cz=s-k*(m+n.r)}for(let e of s){if(!e.hit){e.fz=0;continue}let n=s[e.i^1],r=e.comp-e.c0-t.travel[e.ax],i=e.k*e.comp+(e.rate>0?e.cb:e.cr)*e.rate+t.arb[e.ax]*(e.comp-n.comp)*.5;r>0&&(i+=22e4*r+6e6*r*r),e.fz=X(i,0,e.load0*7),e.fz>0&&j++,A+=e.fz}this.air=j?0:this.air+e;let M=Math.max(0,1-this.speed/3),N=0;for(let o of s){o.fx=o.fy=0;let s=o.nx,c=o.ny,l=o.nz,u=o.cx-i[0],d=o.cy-i[1],f=o.cz-i[2],p=a[0]+v*f-y*d,m=a[1]+y*u-_*f,h=a[2]+_*d-v*u,g=Math.sin(o.steer),b=Math.cos(o.steer),x=-r[2]*b+r[0]*g,S=-r[5]*b+r[3]*g,C=-r[8]*b+r[6]*g,w=x*s+S*c+C*l;x-=s*w,S-=c*w,C-=l*w;let T=1/Math.hypot(x,S,C);x*=T,S*=T,C*=T;let D=S*l-C*c,O=C*s-x*l,k=x*c-S*s,A=p*x+m*S+h*C,j=p*D+m*O+h*k,N=o.spin*o.r-A,P=-j,F=Math.abs(A),I=n.kp,L=n.ap[o.ax],R=o.type>=cy.GRAVEL?2.1:1;if(o.fz<=0){o.ux*=.98,o.uy*=.98,o.kappa=o.alpha=o.slip=0,o.vs=0;continue}let ee=Math.exp(-F*e/n.sigma[0]),te=Math.exp(-F*e/n.sigma[1]);o.ux=o.ux*ee+N*(F>.05?(1-ee)*n.sigma[0]/F:e),o.uy=o.uy*te+P*(F>.05?(1-te)*n.sigma[1]/F:e);let ne=o.ux/n.sigma[0]/(I*R),z=o.uy/n.sigma[1]/(L*R),B=Math.hypot(ne,z);if(B>7){let e=7/B;o.ux*=e,o.uy*=e,ne*=e,z*=e,B=7}o.kappa=o.ux/n.sigma[0],o.alpha=o.uy/n.sigma[1],o.slip=B,M>0&&(ne+=N*.004*M/n.sigma[0]/I,z+=P*.01*M/n.sigma[1]/L,B=Math.hypot(ne,z));let V=B>1e-6?ne/B:0,re=B>1e-6?z/B:0,ie=Math.hypot(N,P);if(o.vs=ie,B>1&&ie>.3){let e=Math.min(1,(B-1)/3);V=Z(V,N/ie,e),re=Z(re,P/ie,e);let t=Math.hypot(V,re)||1;V/=t,re/=t}let ae=1-.045*Math.min(1,((o.temp-n.topt)/45)**2),oe=n.mu*(o.front?n.muF:n.muR)*o.mu*ae*X(1-n.ks*(o.fz/o.load0-1),.6,1.1),se=oe*o.fz*b8(B,n.C,this.mfB);if(o.fx=se*V,o.fy=se*re,o.cap=oe*o.fz,o.dig&&F>.2){let e=o.fz*o.dig*.16*Math.min(1,F/4)*Math.sign(A);E(-e*x,-e*S,-e*C,o.cx,o.cy,o.cz)}let ce=t.rc[o.ax];E(s*o.fz+x*o.fx,c*o.fz+S*o.fx,l*o.fz+C*o.fx,o.cx,o.cy,o.cz),E(D*o.fy,O*o.fy,k*o.fy,o.cx+s*ce,o.cy+c*ce,o.cz+l*ce),o.temp+=e*(Math.min(9e4,se*ie)*36e-5+F*o.fz*19e-6-(o.temp-30)*(.035+F*.0016))}let P=[1,1,1,1],F=[0,0,0,0];this.escOn=0;let I=-o[1];if(l.esc&&p>8){let e=n.mu*_8*.95/p,t=X(p*Math.tan(h)/(this.L*(1+(p/34)**2)),-e,e),i=I-t,o=.07+1.2/Math.max(p,12),s=Math.atan2(r[0]*a[0]+r[3]*a[1]+r[6]*a[2],p);if(Math.abs(I)>Math.abs(t)&&i*I>0&&Math.abs(i)>o||Math.abs(s)>.12){let e=X((Math.abs(i)-o)*4200+Math.max(0,Math.abs(s)-.1)*9e3,0,2600);F[I>0?0:1]=e,P[0]=X(1-e/1500,.1,1),this.escOn=+(e>60)}else Math.abs(i)>o*2&&Math.abs(I)<Math.abs(t)&&(F[t>0?3:2]=X((Math.abs(i)-o*2)*2600,0,900),P[0]=.7,this.escOn=1)}let L=t.engine,R=t.drive===`fwd`?0:2,ee=s[R],te=s[R+1],ne=this.ratio(this.gear),z=this.we*y8;if(l.tc&&p>1&&this.gear>0){let t=n.kp*(1.02+Math.max(0,1-p/9)*1.2),r=Math.max(ee.kappa,te.kappa)>t*(1-.35*Math.min(1,Math.max(Math.abs(ee.alpha),Math.abs(te.alpha))/n.ap[ee.ax]))?.12:1;this.tcCut+=(r-this.tcCut)*e*(r<1?26:9),this.tcOn=+(this.tcCut<.8&&d>.3)}else this.tcCut=1,this.tcOn=0;let B=this.thr*Math.min(this.tcCut,P[0]);this.shiftT>0&&(B=0),z>L.red&&(this.limiter=.035),this.limiter>0&&(this.limiter-=e,B=0);let V=this.torqueAt(z)*B-(L.brake[0]+L.brake[1]*this.we)*(1-B);z<L.idle&&(V+=(L.idle-z)*.35+L.brake[0]);let re=this.we+e*V/L.inertia,ie=[];for(let t of s)ie.push(t.spin),t.spin+=e/t.I*(-t.fx*t.r);let ae=0;if(this.shiftT>0){let t=Math.max(L.idle,Math.abs(p)/ee.r*Math.abs(this.ratio(this.shiftTo))*y8)/y8;re+=(t-re)*Math.min(1,e*34),this.clutch=0}else if(ne){let n=ne*(ee.spin+te.spin)/2,r=Math.abs(n)*y8,i=L.idle*1.05+d*L.red*.42,a=r>L.idle*1.25&&n*ne!==0&&r>i*.82?1:X((z-i)/(L.red*.16),0,1)*+(d>.02||r>L.idle*1.1);this.clutch=a>this.clutch?Math.min(a,this.clutch+e*9):a;let o=(re-n)/(e*(1/L.inertia+ne*ne/(2*ee.I))),s=t.clutch*this.clutch;ae=X(o,-s,s),re-=e*ae/L.inertia;let c=ae*ne*(ae>0?t.eff:1)/2;ee.spin+=e*c/ee.I,te.spin+=e*c/te.I;let l=X((ee.spin-te.spin)*ee.I/(2*e),-1e9,1e9),u=t.diff.pre+Math.abs(ae*ne)*(ae>0?t.diff.power:t.diff.coast),f=X(l,-u,u);ee.spin-=e*f/ee.I,te.spin+=e*f/te.I}this.we=X(re,20,L.red*1.12/y8),this.load=B;for(let r of s){let i=f*t.brakes.torque*(r.front?t.brakes.bias:1-t.brakes.bias)/2+F[r.i];if(l.abs&&m>2.5){let t=-n.kp*(r.type>=cy.GRAVEL?2.4:1.05);r.abs=r.kappa<t?Math.max(.08,r.abs-e*16):Math.min(1,r.abs+e*5.5),i*=r.abs,r.front||(i*=X(1.25-Math.abs(r.alpha)/n.ap[1]*.75,.25,1)),r.abs<.92&&f>.2&&(N=1)}else r.abs=1;r.front||(i+=c.hand*t.brakes.torque*.42),i+=r.rr*r.fz*r.r,r.brakeT=i;let a=e*i/r.I;r.spin=Math.abs(r.spin)<=a?0:r.spin-Math.sign(r.spin)*a,r.ang=(r.ang+r.spin*e)%6.283185307}this.absOn=N;let oe=p*p,se=.5*v8*Math.min(oe,9e3)*Math.sign(p),ce=this.speed,le=.5*v8*t.aero.cd*ce;if(E(-le*a[0],-le*a[1],-le*a[2],i[0],i[1]+(t.aero.h-t.cgH),i[2]),p>0)for(let e of[0,1]){let n=se*(e?t.aero.clr:t.aero.clf)*(this.wake??1),a=e?t.b:-t.a;E(-D*n,-O*n,-k*n,i[0]+r[2]*a,i[1]+r[5]*a,i[2]+r[8]*a)}let ue=t.size[0]/2,de=t.size[1],fe=t.size[2]/2,pe=-t.cgH+.085,me=0;if(O<.82||s.some(e=>e.comp>e.c0+t.travel[e.ax]))for(let e=0;e<8;e++){let n=e&1?ue*.92:-ue*.92,o=e&2?pe+de*.86:pe,s=(e&4?fe:-fe)*(e&2?.45:.96)+(t.b-t.a)/2,c=i[0]+r[0]*n+r[1]*o+r[2]*s,l=i[1]+r[3]*n+r[4]*o+r[5]*s,d=i[2]+r[6]*n+r[7]*o+r[8]*s,f=u.grid.sample(c,d)[0]-l;if(f<=0)continue;let p=c-i[0],m=l-i[1],h=d-i[2],g=a[0]+v*h-y*m,b=a[1]+y*p-_*h,x=a[2]+_*m-v*p,S=Math.max(0,f*16e4-b*9e3),C=Math.hypot(g,x),w=S*.45/Math.max(C,.6);E(-g*w,S,-x*w,c,l,d),me=Math.max(me,Math.min(1,C/15))}this.scrape=me;let he=e/t.mass,ge=b/t.mass,_e=S/t.mass,ve=x/t.mass;a[0]+=b*he,a[1]+=x*he,a[2]+=S*he;let ye=Math.min(1,e*18);this.ax+=(-(r[2]*ge+r[5]*(ve+_8)+r[8]*_e)/_8-this.ax)*ye,this.ay+=((r[0]*ge+r[3]*(ve+_8)+r[6]*_e)/_8-this.ay)*ye,this.gz=x/t.mass+_8;let be=t.inertia,xe=r[0]*C+r[3]*w+r[6]*T,Se=r[1]*C+r[4]*w+r[7]*T,Ce=r[2]*C+r[5]*w+r[8]*T,we=o[0]+e*(xe-(be[2]-be[1])*o[1]*o[2])/be[0],Te=o[1]+e*(Se-(be[0]-be[2])*o[2]*o[0])/be[1],Ee=o[2]+e*(Ce-(be[1]-be[0])*o[0]*o[1])/be[2];o[0]=we*(1-e*.05),o[1]=Te*(1-e*.05),o[2]=Ee*(1-e*.05),i[0]+=a[0]*e,i[1]+=a[1]*e,i[2]+=a[2]*e,this.#t(e),this.#n(),this.loc.i=u.locate(i[0],i[2],this.loc.i).i}#t(e){let t=this.q,n=this.w,r=e/2,[i,a,o,s]=t;t[0]+=r*(s*n[0]+a*n[2]-o*n[1]),t[1]+=r*(s*n[1]+o*n[0]-i*n[2]),t[2]+=r*(s*n[2]+i*n[1]-a*n[0]),t[3]+=r*(-i*n[0]-a*n[1]-o*n[2]);let c=1/Math.hypot(t[0],t[1],t[2],t[3]);t[0]*=c,t[1]*=c,t[2]*=c,t[3]*=c,this.mats()}impulse(e,t,n,r,i,a,o){let s=this.spec,c=this.v,l=this.R,u=this.p;c[0]+=r*o/s.mass,c[1]+=i*o/s.mass,c[2]+=a*o/s.mass;let d=e-u[0],f=t-u[1],p=n-u[2],m=(f*a-p*i)*o,h=(p*r-d*a)*o,g=(d*i-f*r)*o,_=s.inertia;this.w[0]+=(l[0]*m+l[3]*h+l[6]*g)/_[0],this.w[1]+=(l[1]*m+l[4]*h+l[7]*g)/_[1],this.w[2]+=(l[2]*m+l[5]*h+l[8]*g)/_[2]}velAt(e,t,n,r=[]){let i=this.R,a=this.w,o=this.v,s=this.p,c=i[0]*a[0]+i[1]*a[1]+i[2]*a[2],l=i[3]*a[0]+i[4]*a[1]+i[5]*a[2],u=i[6]*a[0]+i[7]*a[1]+i[8]*a[2],d=e-s[0],f=t-s[1],p=n-s[2];return r[0]=o[0]+l*p-u*f,r[1]=o[1]+u*d-c*p,r[2]=o[2]+c*f-l*d,r}invMass(e,t,n,r,i,a){let o=this.R,s=this.p,c=this.spec.inertia,l=e-s[0],u=t-s[1],d=n-s[2],f=u*a-d*i,p=d*r-l*a,m=l*i-u*r,h=o[0]*f+o[3]*p+o[6]*m,g=o[1]*f+o[4]*p+o[7]*m,_=o[2]*f+o[5]*p+o[8]*m;return 1/this.spec.mass+h*h/c[0]+g*g/c[1]+_*_/c[2]}#n(){let e=this.track.fields,t=this.p,n=this.R,r=this.spec;if(this.wallHit*=.97,e.at(e.wall,t[0],t[2])>4.2)return;let i=r.size[0]/2,a=r.size[2]/2,o=(r.b-r.a)/2;for(let r=0;r<6;r++){let s=r&1?i:-i,c=o+(r<2?-a:r<4?a:0),l=t[0]+n[0]*s+n[2]*c,u=t[1],d=t[2]+n[6]*s+n[8]*c,f=e.wallAt(l,d);if(f[0]>=0)continue;let p=f[1],m=f[2],h=-f[0];t[0]+=p*h*.35,t[2]+=m*h*.35;let g=this.velAt(l,u,d),_=g[0]*p+g[2]*m;if(_>=0)continue;let v=-1.18*_/this.invMass(l,u,d,p,0,m);this.impulse(l,u,d,p,0,m,v);let y=g[0]-_*p,b=g[2]-_*m,x=Math.hypot(y,b);if(x>.05){let e=Math.min(v*.38,x/this.invMass(l,u,d,y/x,0,b/x));this.impulse(l,u,d,-y/x,0,-b/x,e)}-_>.6&&(this.impact=Math.max(this.impact,-_),this.wallHit=1)}}};function S8(e,t){return[e[3]*t[0]+e[0]*t[3]+e[1]*t[2]-e[2]*t[1],e[3]*t[1]-e[0]*t[2]+e[1]*t[3]+e[2]*t[0],e[3]*t[2]+e[0]*t[1]-e[1]*t[0]+e[2]*t[3],e[3]*t[3]-e[0]*t[0]-e[1]*t[1]-e[2]*t[2]]}function C8(e,t){let n=t.p[0]-e.p[0],r=t.p[2]-e.p[2];if(n*n+r*r>32||Math.abs(e.p[1]-t.p[1])>1.6)return 0;let i=0;for(let n=-1;n<=1;n++)for(let r=-1;r<=1;r++){let a=e.spec.size[0]/2,o=t.spec.size[0]/2,s=(e.spec.size[2]/2-a)*n,c=(t.spec.size[2]/2-o)*r,l=e.p[0]+e.R[2]*s,u=e.p[2]+e.R[8]*s,d=t.p[0]+t.R[2]*c,f=t.p[2]+t.R[8]*c,p=d-l,m=f-u,h=Math.hypot(p,m),g=a+o-h;if(g<=0||h<1e-4)continue;p/=h,m/=h;let _=e.spec.mass/(e.spec.mass+t.spec.mass),v=g*.4;e.p[0]-=p*v*(1-_),e.p[2]-=m*v*(1-_),t.p[0]+=p*v*_,t.p[2]+=m*v*_;let y=l+p*a,b=u+m*a,x=(e.p[1]+t.p[1])/2,S=e.velAt(y,x,b),C=t.velAt(y,x,b),w=C[0]-S[0],T=C[2]-S[2],E=w*p+T*m;if(E>=0)continue;let D=-1.25*E/(e.invMass(y,x,b,p,0,m)+t.invMass(y,x,b,p,0,m));e.impulse(y,x,b,-p,0,-m,D),t.impulse(y,x,b,p,0,m,D);let O=w-E*p,k=T-E*m,A=Math.hypot(O,k);if(A>.1){let n=Math.min(D*.25,A/(e.invMass(y,x,b,O/A,0,k/A)+t.invMass(y,x,b,O/A,0,k/A)));e.impulse(y,x,b,O/A,0,k/A,n),t.impulse(y,x,b,-O/A,0,-k/A,n)}i=Math.max(i,-E)}return i>.4&&(e.impact=Math.max(e.impact,i),t.impact=Math.max(t.impact,i)),i}var w8=class{constructor(e,t,{skill:n=.95,seed:r=1}={}){this.car=e,this.t=t,this.skill=n,this.thin=t.length>9e3,this.prof=t.speedProfile(e.spec,this.thin?.885:1).v;let i=bv(r*977+5);this.seed=i()*99,this.off=0,this.offT=0,this.bias=(i()-.5)*.5,this.stuck=0,this.steer=0,this.time=0,this.margin=t.open?.945:1,Object.assign(e.assist,{abs:!0,tc:!0,esc:!0,auto:!0}),this.pace=1}update(e,t=[]){let n=this.car,r=this.t;r.n;let i=n.spec,a=Math.max(0,n.vx),o=n.loc.i,s=r.locate(n.p[0],n.p[2],o),c=s.lat,l=s.s;this.time+=e;let u=0,d=1/0;for(let e of t){if(e===n)continue;let t=r.s[e.loc.i]-l;if(r.open||(t>r.length/2&&(t-=r.length),t<-r.length/2&&(t+=r.length)),t<-6||t>12+a*1.1)continue;let f=r.locate(e.p[0],e.p[2],e.loc.i).lat,p=a-e.vx,m=(i.size[0]+e.spec.size[0])/2+.55;if(t>-5.5&&t<5.5)Math.abs(f-c)<m+.7&&(u+=Math.sign(c-f||1)*(m+.6-Math.abs(f-c)));else if(t>0&&(p>-1||t<12)){let n=-s.hw+1.2,a=s.hw-1.2,l=r.line[r.w(o+Math.round(t/r.ds))]+this.off;if(Math.abs(l-f)<m){let r=f-m,o=f+m,s=r>n,p=o<a,h=s&&p?Math.abs(r-c)<Math.abs(o-c)?r:o:s?r:p?o:null;h!==null&&(u+=h-l+this.off),Math.abs(f-c)<m-.25&&(d=Math.min(d,e.vx+Math.max(-3,(t-i.size[2]-2.2)*.9)))}}}this.offT=X(u,-7,7);let f=(Math.abs(u)>.01?3.6:1.3)*e;this.off+=X(this.offT-this.off,-f,f);let p=3.6+a*.235,m=r.w(o+Math.round(p/r.ds)),h=r.hw[m]-1,g=Cv(this.time*.35,this.seed)*(1-this.skill)*3.2,_=X(r.line[m]+this.off+g+this.bias*.4,-h,h),v=r.x[m]-r.tz[m]*_,y=r.z[m]+r.tx[m]*_,b=n.R,x=v-n.p[0],S=y-n.p[2],C=b[0]*x+b[6]*S,w=-(b[2]*x+b[8]*S),T=C*C+w*w,E=Math.atan2(2*n.L*C,T)*(1+(a/60)**2*.9),D=a>4?Math.atan2(b[0]*n.v[0]+b[6]*n.v[2],a):0;E+=D*.55,w<0&&(E=Math.sign(C)*i.steer.max);let O=i.tyre.ap[0]*1.15+Math.abs(Math.atan(n.L*-n.w[1]/Math.max(a,5)));a>8&&(E=X(E,-O,O));let k=X(E/i.steer.max,-1,1);this.steer+=X(k-this.steer,-e*5.5,e*5.5),n.controls.steer=this.steer;let A=this.skill*this.pace*this.margin,j=e=>this.prof[r.w(o+Math.round(e/r.ds))]*A,M=Math.min(j(a*.06),j(a*.16)+.4,j(a*.3)+2.4),N=Math.abs(c-r.line[o]);Math.abs(r.lk[r.w(o+5)])>.012&&(M*=1-Math.min(.09,Math.max(0,N-.8)*.022)),M=Math.min(M,Math.max(2,d)),Math.abs(c)>s.hw+.4?M=Math.min(M,19):(r.open||this.thin)&&Math.abs(c)>s.hw-i.size[0]/2-.1&&(M*=.9);let P=M-a,F=X(P*.55+.32,0,1),I=X(-P*.3-.06,0,1),L=Math.abs(n.ay)/i.tyre.mu;return F>.3&&(F*=X(1.35-L*(a<30?.62:.3),.3,1)),P>3&&Math.abs(this.steer)<.12&&(F=1),I>0&&(F=0),I*=X(1.25-L*.55,.35,1),n.controls.throttle=F,n.controls.brake=I,a<1.2&&n.gear>0?this.stuck+=e:a>3&&(this.stuck=0),this.stuck>3.2||n.R[4]<.25?(this.stuck=0,n.recover(),this.off=0,!0):!1}},T8=20,E8={easy:{skill:.84,name:`Любитель`},mid:{skill:.905,name:`Клубный`},hard:{skill:.955,name:`Профи`},alien:{skill:.995,name:`Инопланетянин`}},ex=[`Ноам`,`Итай`,`Майя`,`Йонатан`,`Дана`,`Омер`,`Шира`,`Лиор`,`Тамар`],tx=[`#2b59c3`,`#f4f1ea`,`#1f8a5b`,`#d7263d`,`#6a4c93`,`#f29e4c`,`#111418`,`#19a7ce`,`#8d99ae`],nx=class{constructor(e){this.t=e,this.lap=0,this.start=0,this.progress=0,this.last=null,this.best=null,this.valid=!0,this.sec=[null,null,null],this.sector=0,this.laps=[],this.trace=new Float32Array(e.n).fill(NaN),this.bestTrace=null,this.wrong=0,this.finished=!1,this.off=0,this.secStart=0,this.bestSec=[null,null,null]}begin(e){this.s=e.loc.s=this.t.locate(e.p[0],e.p[2],e.loc.i).s,this.progress=!this.t.open&&this.s>this.t.length/2?this.s-this.t.length:this.s}},rx=class{constructor(e,t,n={}){let r=this.o={mode:`time`,laps:5,opponents:5,diff:`mid`,assist:{},rivals:null,seed:1,...n};this.track=e,this.time=0,this.acc=0,this.alpha=0,this.events=[],this.over=!1,this.demo=!!r.demo;let i=bv(r.seed*31+7),a=r.mode===`race`?r.opponents:0;this.cars=[],this.meta=[],this.drivers=[];let o=r.mode===`race`?Math.min(a,r.gridPos??a):0;this.player=new x8(t,e,0),Object.assign(this.player.assist,r.assist),this.cars.push(this.player),this.meta.push({name:`Ты`,color:r.color||t.color,no:7,player:!0}),this.demo&&(this.drivers[0]=new w8(this.player,e,{skill:.93,seed:3}));let s=E8[r.diff].skill,c=[...ex].sort(()=>i()-.5);for(let n=0;n<a;n++){let a=new x8(t,e,n+1);this.cars.push(a),this.meta.push({name:c[n],color:tx[n%tx.length],no:11+Math.floor(i()*80)}),this.drivers[n+1]=new w8(a,e,{skill:s*(1.012-.009*n+(i()-.5)*.008),seed:n+2+r.seed})}let l=0;if(this.cars.forEach((e,t)=>{t===0?e.reset(o):(l===o&&l++,e.reset(l++))}),r.mode!==`race`){let t=e.pointAt(e.startS-(e.open?12:this.demo?30:60),0);this.player.place(t.x,t.z,t.tx,t.tz)}this.timers=this.cars.map(t=>{let n=new nx(e);return n.begin(t),n}),this.state=r.mode===`race`?`grid`:`run`,this.lights=0,this.hold=1.6,this.holdRnd=.6+i()*1.6,this.order=this.cars.map((e,t)=>t),this.rec=[],this.recT=0,this.ghost=null,this.bestGhost=null,this.finishT=null}setGhost(e){this.ghost=e;let t=this.timers[0];e&&(t.best=e.time,e.trace&&(t.bestTrace=Float32Array.from(e.trace)),e.sectors&&(t.bestSec=[...e.sectors]))}ghostPose(e){let t=this.ghost,n=this.timers[0];if(!t||n.lap<1)return!1;let r=(this.time-n.start)*t.hz,i=Math.floor(r),a=t.data.length/7;if(i<0||i>=a-1)return!1;let o=r-i,s=i*7,c=s+7,l=t.data;for(let t=0;t<7;t++)e[t]=l[s+t]+(l[c+t]-l[s+t])*o;let u=Math.hypot(e[3],e[4],e[5],e[6]);for(let t=3;t<7;t++)e[t]/=u;return!0}update(e){this.acc+=Math.min(e,.1);let t=0;for(;this.acc>=.0020833333333333333&&t++<60;)this.step(),this.acc-=g8;t>=60&&(this.acc=0),this.alpha=this.acc/g8}step(){let e=this.track;this.tick=(this.tick||0)+1,this.state===`grid`&&(this.hold-=g8,this.hold<=0&&(this.lights<5?(this.lights++,this.hold=this.lights===5?this.holdRnd:.85,this.events.push({type:`light`,n:this.lights})):(this.state=`run`,this.events.push({type:`go`}),this.timers.forEach(e=>{e.start=this.time,e.secStart=this.time}))));let t=this.state===`grid`;t||(this.time+=g8);let n=this.tick%4==0;for(let r=0;r<this.cars.length;r++){let i=this.cars[r],a=this.drivers[r];if(a&&e.open&&this.timers[r].finished&&this.timers[r].progress>e.length-26?(i.controls.throttle=0,i.controls.brake=.8):a&&n&&!t&&(this.timers[r].finished&&(a.pace=.72),a.update(.008333333333333333,this.cars)&&this.events.push({type:`recover`,car:r})),t){let e=i.controls.throttle,t=i.controls,n=[t.brake,t.hand];t.brake=1,t.hand=1,r&&(t.throttle=.55);let a=i.gear;i.gear=0;let o=i.assist.auto;i.assist.auto=!1,i.step(g8),i.assist.auto=o,i.gear=Math.max(1,a),t.brake=n[0],t.hand=n[1],t.throttle=e}else i.step(g8)}if(this.cars.length>1){for(let e=0;e<this.cars.length;e++)for(let t=e+1;t<this.cars.length;t++){let n=C8(this.cars[e],this.cars[t]);n>1&&e===0&&this.events.push({type:`contact`,v:n,with:t})}this.tick%24==0&&this.#e()}if(!t&&this.tick%2==0)for(let e=0;e<this.cars.length;e++)this.#t(e);this.tick%48==0&&this.#i(),!t&&this.o.mode!==`race`&&this.#r()}#e(){for(let e of this.cars){let t=1;for(let n of this.cars){if(n===e)continue;let r=n.p[0]-e.p[0],i=n.p[2]-e.p[2],a=e.forward,o=r*a[0]+i*a[2],s=Math.abs(r*a[2]-i*a[0]);o>3&&o<26&&s<1.8&&(t=Math.min(t,.72+o/26*.28))}e.wake=t}}#t(e){let t=this.cars[e],n=this.timers[e],r=this.track,i=r.locate(t.p[0],t.p[2],t.loc.i),a=n.s,o=i.s,s=o-a;r.open||(s<-r.length/2&&(s+=r.length),s>r.length/2&&(s-=r.length)),n.s=o;let c=n.progress;n.progress+=s;let l=t.forward;if(n.wrong=l[0]*r.tx[i.i]+l[2]*r.tz[i.i]<-.4&&t.speed>3?n.wrong+g8*2:0,t.wheels.every(e=>Math.abs(e.lat)>r.hw[e.hint<0?i.i:e.hint]+1.2)?(n.off+=g8*2,n.off>.12&&n.valid&&n.lap>0&&(n.valid=!1,e===0&&this.events.push({type:`invalid`}))):n.off=0,n.finished)return;let u=e=>r.open?e<r.startS?0:e<r.finishS?1:2:Math.floor(e/r.length),d=u(n.progress),f=u(c),p=r.open?d===2?r.finishS:r.startS:d*r.length;if(d>f&&d>n.maxLine||n.maxLine===void 0&&d>f){n.maxLine=d;let t=this.time-g8*2*(s>0?(n.progress-p)/s:0);n.lap>0&&this.#n(e,t),n.lap++,n.start=t,n.secStart=t,n.sector=0,n.valid=!0,n.trace.fill(NaN),n.off=0,e===0&&(this.rec=[],this.recT=0,n.lap===1&&this.events.push({type:`lapstart`})),!this.demo&&(r.open?this.o.mode===`time`&&n.lap>1:this.o.mode===`race`&&n.lap>this.o.laps)&&(n.finished=!0,n.total=t,this.events.push({type:`finish`,car:e,time:t}),e===0&&(this.over=!0,this.finishT=this.time))}if(n.lap>0){let t=this.time-n.start;if(isNaN(n.trace[i.i])&&(n.trace[i.i]=t),n.sector<2&&o>r.sectors[n.sector]&&o<r.sectors[n.sector]+60){let t=this.time-n.secStart,r=n.sector,i=n.bestSec[r];n.sec[r]=t,n.valid&&(i==null||t<i)&&(n.bestSec[r]=t),e===0&&this.events.push({type:`sector`,n:r+1,time:t,best:i}),n.sector++,n.secStart=this.time}n.delta=n.bestTrace&&!isNaN(n.bestTrace[i.i])?t-n.bestTrace[i.i]:null}}#n(e,t){let n=this.timers[e],r=t-n.start,i=t-n.secStart,a=n.valid&&n.sector===2,o=n.bestSec[2];n.sec[2]=i,a&&(o==null||i<o)&&(n.bestSec[2]=i),n.last=r,n.laps.push({time:r,valid:a,sec:[...n.sec]});let s=n.best,c=a&&(s==null||r<s);if(c){n.best=r;let t=Float32Array.from(n.trace);for(let e=1;e<t.length;e++)isNaN(t[e])&&(t[e]=t[e-1]);n.bestTrace=t,e===0&&this.o.mode!==`race`&&!this.demo&&(this.ghost={time:r,hz:T8,data:Float32Array.from(this.rec),trace:t,sectors:[...n.sec]},this.events.push({type:`ghost`,ghost:this.ghost}))}e===0&&this.events.push({type:`lap`,time:r,valid:a,best:c,prev:s,n:n.lap})}#r(){let e=this.timers[0];if(!(e.lap<1)&&this.time-e.start>=this.recT){let e=this.player;this.rec.push(...e.p,...e.q),this.recT+=1/T8}}#i(){let e=e=>{let t=this.timers[e];return t.finished?1e9-t.total:t.progress};this.order.sort((t,n)=>e(n)-e(t))}get position(){return this.order.indexOf(0)+1}gap(e,t){let n=this.timers[e],r=this.timers[t];return n.finished&&r.finished?n.total-r.total:(r.progress-n.progress)/Math.max(12,this.cars[e].speed)}recover(){this.player.recover();let e=this.timers[0];e.lap>0&&(e.valid=this.o.mode===`race`)}},ix=class{constructor(e,t){this.tier=t===`auto`||!m8[t]?h8():t;let n=this.q=m8[this.tier],r=this.renderer=new _v({canvas:e,antialias:!n.post&&n.msaa,powerPreference:`high-performance`,stencil:!1});r.shadowMap.enabled=!0,r.shadowMap.type=1,r.toneMapping=4,r.info.autoReset=!1,this.world=new h3(r,n),this.rig=new x3,this.post=n.post?new _3(r):null,this.skids=new S3(n.hi?4200:1800),this.fx=new C3(n.particles),this.world.scene.add(this.skids.mesh,this.fx.mesh),this.live=this.tier===`low`?null:new f8(r,n.post),this.models=[],this.ghost=null,this.session=null,this.paused=!0,this.scale=1,this.ft=16,this.time=0,this.onEvent=()=>{},this.control=null,this.resize(),addEventListener(`resize`,()=>this.resize())}resize(){let e=innerWidth,t=innerHeight,n=Math.min(devicePixelRatio||1,this.q.pr)*this.scale;this.renderer.setPixelRatio(n),this.renderer.setSize(e,t,!1),this.post?.setSize(Math.floor(e*n),Math.floor(t*n)),this.rig.resize(e/t)}async loadTrack(e,t){this.loading=!0;try{let n=await this.world.load(e,t);return this.fx.setTime(this.world.time),this.live?.reset(),this.track=n,this.rig.cam.far=n.tiled?9500:4e3,n}finally{this.loading=!1}}dropModels(){for(let e of this.models)this.world.scene.remove(e.root),e.dispose();this.ghost&&(this.world.scene.remove(this.ghost.root),this.ghost.dispose()),this.models=[],this.ghost=null,this.hidden=null,this.live?.reset(),this.skids.clear(),this.fx.clear()}showroom(e,t){let n=[e,t,this.world.key].join();if(this.showKey===n&&this.session?.show)return;this.showKey=n,this.dropModels();let r=this.session=new rx(this.track,l2[e],{mode:`free`,color:t});r.show=!0;let i=this.track.pointAt(this.track.startS-14,0);r.player.place(i.x,i.z,i.tx,i.tz),r.player.assist.auto=!1,r.player.controls.brake=1;for(let e=0;e<400;e++)r.player.step(g8);this.addModel(l2[e],{color:t,no:7}),this.world.setLine(!1),this.world.setLights(0),this.world.road.material.userData.uniforms.grid.value=+!this.track.open,this.rig.set(`orbit`),this.rig.orbit.az=Math.atan2(i.tx,i.tz)+.75,this.paused=!1}addModel(e,t){let n=d8(e,{lod:this.q.car[0],texSize:this.q.tex,...t});return this.world.scene.add(n.root),this.models.push(n),n}start(e){this.dropModels(),this.showKey=null;let t=l2[e.car],n=this.session=new rx(this.track,t,e);return n.cars.forEach((e,r)=>{let i=n.meta[r],a=d8(t,{color:i.color,no:i.no,lod:this.q.car[+!!r],simple:r>0,texSize:r?1024:this.q.tex});this.world.scene.add(a.root),this.models.push(a)}),e.mode!==`race`&&(this.ghost=n6(d8(t,{lod:0,simple:!0,texSize:64})),this.ghost.root.visible=!1,this.world.scene.add(this.ghost.root)),this.gp=new Float32Array(7),this.world.setLine(e.line,t),this.world.setLights(0),this.world.road.material.userData.uniforms.grid.value=+(e.mode===`race`),this.setCam(e.cam||`chase`),this.paused=!1,this.goT=0,n}setCam(e){this.rig.set(e),this.camId=e}nextCam(){let e=b3.findIndex(e=>e.id===this.camId);return this.setCam(b3[(e+1)%b3.length].id),this.camId}step(e){let t=this.session;if(!t)return;if(!this.paused&&!t.show){this.control?.(t.player,e),t.update(e);for(let e of t.events.splice(0))e.type===`light`&&this.world.setLights(e.n),e.type===`go`&&this.world.setLights(0),this.onEvent(e,t);this.skids.update(t.cars),this.fx.update(e,t.cars,this.rig.cam)}let n=t.show?1:t.alpha;t.cars.forEach((e,r)=>e6(this.models[r],e,n,t.acc));let r=this.models[0],i=this.rig.mode===`cockpit`||this.rig.mode===`hood`;if(r.driver.visible=!i,r.glass&&(r.glass.visible=this.rig.mode!==`cockpit`),r.body.visible=this.rig.mode!==`hood`,this.ghost){let e=this.showGhost!==!1&&t.ghostPose(this.gp);this.ghost.root.visible=e,e&&(t6(this.ghost,this.gp),this.ghost.fade(X((Math.hypot(this.gp[0]-t.player.p[0],this.gp[2]-t.player.p[2])-2.4)/5,0,1)))}this.rig.update(e,t.player,r,this.track),this.world.line&&this.world.line.userData.update(t.player.loc.i,t.player.speed),this.drawDash?.(r,t),t.cars.forEach(t=>{this.paused||(t.impact*=Math.exp(-e*8))}),this.focus||=new K,this.fw||=new K,this.focus.copy(r.root.position),this.fw.set(0,0,-1).applyQuaternion(this.rig.cam.quaternion),this.world.update(e,this.focus,t.show||this.rig.mode===`tv`?null:this.fw)}render(){if(!this.session||this.loading)return;this.renderer.info.reset(),this.live&&this.models[0]&&this.live.update(this.world,this.models[0].root.position,this.hidden||=[this.fx.mesh,this.skids.mesh,this.models[0].root]);let e=this.session,t=e.player.speed,n=this.rig.mode;this.post?this.post.render(this.world,this.rig.cam,{speed:e.show||n===`tv`?0:X((t-22)/50,0,1),hit:0,time:this.time}):this.world.render(this.rig.cam)}frame(e){this.time+=e,this.adapt(e),this.step(Math.min(e,.1)),this.render()}adapt(e){if(e>.2||document.hidden||(this.ft+=(e*1e3-this.ft)*.04,this.adT=(this.adT||0)+e,this.adT<1.8))return;this.adT=0;let t=this.scale,n=this.probe;n&&this.scale<n.scale&&(this.ft>n.ft*.93?++n.n>=3&&(this.scale=n.scale,this.probe=null,this.floor=this.ft*1.12):this.probe=null),this.scale<=t&&this.ft>Math.max(21,this.floor||0)&&this.scale>.55?(this.probe||={scale:this.scale,ft:this.ft,n:0},this.scale=Math.max(.55,this.scale*.87)):this.ft<17.2&&this.scale<1&&(this.good=(this.good||0)+1)>6&&(this.scale=Math.min(1,this.scale*1.08),this.good=0,this.floor=0),t!==this.scale&&this.resize()}},ax=`
class Eng extends AudioWorkletProcessor {
  static get parameterDescriptors(){ return [{name:'rpm',defaultValue:1000,minValue:0,maxValue:12000,automationRate:'k-rate'},{name:'load',defaultValue:0,minValue:0,maxValue:1,automationRate:'k-rate'}]; }
  constructor(o){ super(); const p=o.processorOptions; this.cyl=p.cyl; this.cross=p.pulse==='cross'; this.ph=0; this.k=0; this.e=0; this.r=1; this.l=0; this.cut=0; this.amp=Array.from({length:p.cyl},(_,i)=>.86+.28*((i*37%11)/11)); if(this.cross) this.amp=this.amp.map((a,i)=>a*(i%4===1||i%4===2?1.22:.84)); const sr=sampleRate; const mk=(len,fb,lp)=>({b:new Float32Array(Math.ceil(sr*len)),i:0,fb,lp,s:0}); this.P=[mk(p.pipe,.62,.34),mk(p.pipe*.618,.5,.45),mk(p.pipe*.27,.38,.6)]; this.n=0; this.d=0; this.dc=0; this.pop=0; this.rp=1000; }
  process(i,o,p){ const a=o[0][0], tr=p.rpm[0], tl=p.load[0], sr=sampleRate; for(let n=0;n<a.length;n++){ this.rp+=(tr-this.rp)*.0025; this.l+=(tl-this.l)*.0022; const f=this.rp/60*this.cyl/2; this.ph+=f/sr; if(this.ph>=1){ this.ph-=1; this.k=(this.k+1)%this.cyl; this.e=1; this.j=(Math.random()-.5)*.16; if(this.l<.08&&this.rp>3600&&Math.random()<.035) this.pop=1; }
      const w=this.ph, width=.34+.2*(1-this.l); let x=w<width?Math.sin(Math.PI*w/width):0; x=Math.pow(x,1.5)*this.amp[this.k]*(1+(this.j||0)); this.r=(this.r*16807)%2147483647; const nz=this.r/1073741823.5-1; this.n+=(nz-this.n)*.35; const lo=.2+.8*this.l; let s=x*lo+(w<width*.8?this.n*.36*x*(.35+this.l):0)+this.n*.012; if(this.pop>.001){ s+=this.n*this.pop*1.5; this.pop*=.9975; }
      let y=s*.55; for(const q of this.P){ const v=q.b[q.i]; q.s+=(v-q.s)*q.lp; q.b[q.i]=s-q.s*q.fb; if(++q.i>=q.b.length)q.i=0; y+=q.s*.5; } this.dc+=(y-this.dc)*.004; y-=this.dc; const dr=1.5+this.l*2.3; a[n]=Math.tanh(y*dr)*.62; } return true; } }
registerProcessor('eng',Eng);`,ox=class{constructor(){this.ctx=null,this.vol=.8,this.t=0}async init(){if(this.ctx)return this.ctx.resume(),this.boot;let e=window.AudioContext||window.webkitAudioContext;if(!e)return;try{navigator.audioSession&&(navigator.audioSession.type=`playback`)}catch{}let t=this.ctx=new e({latencyHint:`interactive`});this.master=t.createGain(),this.master.gain.value=0;let n=t.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=5,this.master.connect(n).connect(t.destination);let r=t.sampleRate*2,i=(this.noise=t.createBuffer(1,r,t.sampleRate)).getChannelData(0),a=bv(3);for(let e=0;e<r;e++)i[e]=a()*2-1;return this.boot=(async()=>{let e=URL.createObjectURL(new Blob([ax],{type:`text/javascript`}));try{await t.audioWorklet.addModule(e),this.ok=!0}catch{this.ok=!1}this.build(),t.resume()})()}loop(e,t,n,r=this.fx){let i=this.ctx,a=i.createBufferSource();a.buffer=this.noise,a.loop=!0,a.start(0,Math.random()*1.5);let o=i.createBiquadFilter();o.type=e,o.frequency.value=t,o.Q.value=n;let s=i.createGain();return s.gain.value=0,a.connect(o).connect(s).connect(r),{g:s.gain,f:o.frequency,rate:a.playbackRate,s:a}}build(){let e=this.ctx;this.fx=e.createGain(),this.fx.connect(this.master),this.wind=this.loop(`bandpass`,500,.5),this.roll=this.loop(`lowpass`,180,.4),this.gravel=this.loop(`bandpass`,1500,.6),this.rumble=this.loop(`lowpass`,120,2);let t=this.sq=e.createGain();t.gain.value=0;let n=e.createBiquadFilter();n.type=`bandpass`,n.frequency.value=1150,n.Q.value=3.2,n.connect(t).connect(this.fx),this.sqo=[840,853,1262].map(t=>{let r=e.createOscillator();r.type=`sawtooth`,r.frequency.value=t;let i=e.createGain();return i.gain.value=.22,r.connect(i).connect(n),r.start(),{o:r,f:t}}),this.sqn=this.loop(`bandpass`,1900,1.4),this.eng=[],this.ready=!0}engine(e,t){if(!this.ok)return null;let n=this.ctx,r=e.sound,i=new AudioWorkletNode(n,`eng`,{numberOfInputs:0,outputChannelCount:[1],processorOptions:{cyl:r.cyl,pulse:r.pulse,pipe:r.pipe||(r.cyl===8?.0072:.0058)}}),a=n.createBiquadFilter(),o=n.createGain(),s=n.createStereoPanner?n.createStereoPanner():n.createGain();return a.type=`lowpass`,a.frequency.value=3e3,o.gain.value=0,i.connect(a).connect(o).connect(s).connect(this.master),{node:i,lp:a,g:o,pan:s,rpm:i.parameters.get(`rpm`),load:i.parameters.get(`load`),gain:r.gain}}start(e){this.ready&&(this.stop(),this.eng=e.cars.slice(0,5).map((e,t)=>this.engine(e.spec,t===0)).filter(Boolean),this.fade(1))}stop(){for(let e of this.eng||[])e.node.disconnect(),e.g.disconnect(),e.pan.disconnect();this.eng=[],this.ready=!0}fade(e){this.ready&&(this.on=e,this.master.gain.setTargetAtTime(e?this.vol*.85:0,this.ctx.currentTime,.08))}volume(e){this.vol=e,this.on&&this.fade(1)}update(e,t,n){if(!this.ready||!this.on)return;let r=this.ctx.currentTime,i=(e,t,n=.04)=>e.setTargetAtTime(t,r,n),a=e.player,o=a.speed,s=n===`cockpit`,c=t.position,l=t.matrixWorld.elements,u=e.cars.map((e,t)=>({k:e,i:t,d:Math.hypot(e.p[0]-c.x,e.p[1]-c.y,e.p[2]-c.z)})).slice(1).sort((e,t)=>e.d-t.d),d=[{k:a,i:0,d:Math.hypot(a.p[0]-c.x,a.p[1]-c.y,a.p[2]-c.z)},...u];this.eng.forEach((e,t)=>{let r=d[t];if(!r){i(e.g.gain,0);return}let o=r.k,u=(o.p[0]-c.x)/Math.max(1,r.d),f=(o.p[2]-c.z)/Math.max(1,r.d),p=(o.p[1]-c.y)/Math.max(1,r.d),m=1;(n===`tv`||t)&&(m=X(343/(343+((o.v[0]-(n===`tv`?0:a.v[0]))*u+(o.v[2]-(n===`tv`?0:a.v[2]))*f)),.75,1.3));let h=t===0&&n!==`tv`?s?.5:.46:X(5/(3+r.d),0,1)*(t?.42:.8);i(e.rpm,X(o.rpm*m,300,11e3),.015),i(e.load,X(o.load*.92+.04,0,1),.02),i(e.g.gain,h*e.gain),i(e.lp.frequency,(s&&!t?1500:2300)+o.load*(s&&!t?2200:5200)*(t?X(18/r.d,.15,1):1)),e.pan.pan&&i(e.pan.pan,t||n===`tv`?X(u*l[0]+p*l[1]+f*l[2],-1,1)*.8:0)});let f=0,p=0,m=0;for(let e of a.wheels)e.fz<80||(e.type<2&&(f+=X((e.slip-.82)*1.25,0,1)*X(e.vs/5,0,1)*X(e.fz/e.load0,0,1.6)*.45),e.type>=2&&(p+=.25),e.type===1&&(m+=.3));f=Math.min(1,f);let h=n===`tv`?X(8/d[0].d,0,1):1;i(this.sq.gain,f*f*.2*h,.05),i(this.sqn.g,f*.085*h,.05),this.sqo.forEach((e,t)=>i(e.o.frequency,e.f*(.8+.16*X(o/45,0,1)+.12*f+.02*Math.sin(r*(17+t*5))),.03)),i(this.wind.g,X(o/75,0,1)**2*(s?.1:.2)*h,.1),i(this.wind.f,350+o*13,.1),i(this.roll.g,X(o/50,0,1)*.2*h,.1),i(this.roll.f,90+o*5,.1),i(this.gravel.g,p*X(o/16,0,1)*.34*h,.05);let g=X(o/20,0,1)*m;i(this.rumble.g,g*(.55+.45*Math.sign(Math.sin(r*o*6.28)))*.9*h,.008),a.impact>1.2&&r-(this.lastHit||0)>.16&&(this.lastHit=r,this.thud(X(a.impact/12,.1,1))),a.shifted&&(a.shifted=0,this.click(.07))}burst(e,t,n,r,i){if(!this.ready)return;let a=this.ctx,o=a.createBufferSource(),s=a.createBiquadFilter(),c=a.createGain(),l=a.currentTime;o.buffer=this.noise,s.type=e,s.frequency.value=t,s.Q.value=n,c.gain.setValueAtTime(i,l),c.gain.exponentialRampToValueAtTime(8e-4,l+r),o.connect(s).connect(c).connect(this.fx),o.start(l,Math.random(),r+.02)}thud(e){this.burst(`lowpass`,260,.8,.3,e*1.5),this.burst(`bandpass`,1700,.8,.16,e*.6),this.burst(`bandpass`,3900,5,.3,e*.16)}click(e){this.burst(`bandpass`,1300,1.2,.045,e*3)}tone(e,t=.12,n=.12,r=`triangle`,i=0){if(!this.ready)return;let a=this.ctx,o=a.createOscillator(),s=a.createGain(),c=a.currentTime+i;o.type=r,o.frequency.value=e,s.gain.setValueAtTime(0,c),s.gain.linearRampToValueAtTime(n,c+.006),s.gain.exponentialRampToValueAtTime(8e-4,c+t),o.connect(s).connect(this.fx),o.start(c),o.stop(c+t+.02)}cue(e){({light:()=>this.tone(440,.22,.16,`square`),go:()=>this.tone(880,.6,.2,`square`),best:()=>[660,880,1320].forEach((e,t)=>this.tone(e,.22,.14,`triangle`,t*.09)),lap:()=>this.tone(740,.18,.1),bad:()=>{this.tone(210,.25,.13,`sawtooth`),this.tone(170,.3,.13,`sawtooth`,.12)},ui:()=>this.tone(520,.05,.05)})[e]?.()}},sx={up:[`ArrowUp`,`KeyW`],down:[`Space`,`ArrowDown`,`KeyS`],left:[`ArrowLeft`,`KeyA`],right:[`ArrowRight`,`KeyD`],hand:[`MetaLeft`,`KeyX`]},cx=new Set(Object.values(sx).flat()),lx=class{constructor(e){this.keys=new Set,this.doubt=new Set,this.cmdUps=!1,this.on=e,this.steer=0,this.x=0,this.thr=0,this.brk=0,this.touch={steer:0,thr:0,brk:0,hand:0,active:!1},this.tilt={on:!1,v:0,zero:null},this.mode=`buttons`,this.sens=1,this.help=!0,this.gpPrev=[],this.enabled=!1,this.device=`keys`,addEventListener(`keydown`,e=>{let t=this.enabled&&(e.code===`MetaLeft`||this.keys.has(`MetaLeft`));if(e.ctrlKey||e.altKey||e.metaKey&&!t)return;if((t||this.enabled&&/^(Arrow|Space)/.test(e.code))&&e.preventDefault(),e.repeat){this.enabled&&cx.has(e.code)&&this.keys.add(e.code);return}this.press(e.code),this.device=`keys`;let n={KeyC:`cam`,KeyR:`recover`,Escape:`pause`,KeyP:`pause`,KeyE:`up`,ShiftLeft:`up`,KeyQ:`down`,ControlLeft:`down`,KeyH:`hud`,KeyL:`line`,KeyG:`ghost`,KeyM:`mute`,Backspace:`restart`}[e.code];n&&this.on(n)}),addEventListener(`keyup`,e=>{e.code===`MetaLeft`?this.releaseCmd():e.metaKey&&(this.cmdUps=!0),this.keys.delete(e.code),this.doubt.delete(e.code)}),addEventListener(`blur`,()=>{this.keys.clear(),this.doubt.clear()}),addEventListener(`beforeunload`,e=>{this.enabled&&this.keys.has(`MetaLeft`)&&e.preventDefault()})}async enableTilt(){try{return typeof DeviceOrientationEvent>`u`||DeviceOrientationEvent.requestPermission&&await DeviceOrientationEvent.requestPermission()!==`granted`?!1:(this.tilt.on||addEventListener(`deviceorientation`,this.onTilt),this.tilt.on=!0)}catch{return!1}}press(e){if(this.keys.add(e),this.doubt.delete(e),this.keys.has(`MetaLeft`)&&!this.cmdUps){for(let[t,n]of[[`left`,`right`],[`right`,`left`]])if(sx[t].includes(e))for(let e of sx[n])this.keys.delete(e)}if(sx.down.includes(e))for(let e of this.doubt)this.keys.delete(e),this.doubt.delete(e)}releaseCmd(){if(!this.cmdUps&&this.keys.has(`MetaLeft`)){for(let e of[`left`,`right`,`down`])for(let t of sx[e])this.keys.delete(t);for(let e of sx.up)this.keys.has(e)&&this.doubt.add(e)}}has(e){return sx[e].some(e=>this.keys.has(e))}pad(){let e=[...navigator.getGamepads?.()||[]].find(e=>e&&e.connected&&e.buttons.length>=8);if(!e)return null;let t=t=>e.buttons[t]?.value||0,n=e=>{let n=t(e)>.5,r=this.gpPrev[e];return this.gpPrev[e]=n,n&&!r},r=Object.entries({5:`up`,4:`down`,0:`up`,2:`down`,3:`cam`,9:`pause`,8:`recover`}).filter(([e])=>n(+e)).map(([,e])=>e),i=e.axes[0]||0,a=.06;return((i=Math.abs(i)<a?0:(i-Math.sign(i)*a)/.94)||t(7)>.05||t(6)>.05||r.length)&&(this.device=`pad`),{x:Math.sign(i)*Math.abs(i)**1.5,t:t(7),b:t(6),hand:t(1),look:t(11)>.5,fired:r}}update(e,t){let n=this.pad();if(n)for(let e of n.fired)this.on(e);if(!e)return;let r=e.controls,i=e.speed,a=e.spec,o,s,c,l=0;if(n&&this.device===`pad`)o=n.x,s=n.t,c=n.b,l=n.hand,this.thr=s,this.brk=c;else if(this.touch.active&&this.device===`touch`){let e=this.touch;this.mode===`tilt`&&this.tilt.on?(this.tilt.zero??=0,o=X((this.tilt.v-this.tilt.zero)/26,-1,1),o=Math.sign(o)*Math.abs(o)**1.2):o=this.mode===`slider`?Math.sign(e.steer)*Math.abs(e.steer)**1.35:e.steer;let n=(e,n,r,i)=>this[e]+=X(n-this[e],-i*t,r*t);s=n(`thr`,e.thr,5,9),c=n(`brk`,e.brk,5.5,10),l=e.hand}else{o=+!!this.has(`right`)-!!this.has(`left`);let e=+!!this.has(`up`),n=+!!this.has(`down`);this.thr+=X(e-this.thr,-9*t,4.2*t),this.brk+=X(n-this.brk,-10*t,4.6*t),s=this.thr,c=this.brk,l=+!!this.has(`hand`)}let u=this.device===`keys`||this.device===`touch`&&this.mode===`buttons`,d=Math.sign(o-this.x),f=o===0||this.x*o<0;this.x+=d*Math.min(Math.abs(o-this.x),t*(u?f?9:Z(4.4,2.8,X(i/40,0,1)):14));let p=e.R,m=e.w,h=p[0]*e.v[0]+p[3]*e.v[1]+p[6]*e.v[2],g=-(p[1]*m[0]+p[4]*m[1]+p[7]*m[2]),_=Math.max(e.vx,.1),v=Math.atan2(h+g*a.a,Math.max(_,4)),y=Math.abs(Math.atan2(h-g*a.b,Math.max(_,4))),b=a.tyre.ap[0],x=X((i-4)/6,0,1),S=Math.min(a.steer.max,Math.atan(e.L*a.tyre.mu*9.81/Math.max(9,i*i))+b*1.1),C=b*(u?.92:1.12);this.help&&Math.sign(this.x)===Math.sign(g)&&(C*=X(1.75-y/a.tyre.ap[1]*.85,.25,1));let w=this.help?1:u?.8:0,T=this.x*C+v*w,E=this.x*S,D=Z(E,u||this.help?T:E,x)*this.sens;D=X(D,-a.steer.max,a.steer.max)/a.steer.max;let O=u?7:12;this.steer+=X(D-this.steer,-O*t,O*t),r.steer=this.steer,r.throttle=s,r.brake=c,r.hand=l,this.look=this.keys.has(`KeyB`)||n?.look||this.touch.look}reset(){this.x=this.steer=this.thr=this.brk=0,this.keys.clear(),this.doubt.clear(),Object.assign(this.touch,{steer:0,thr:0,brk:0,hand:0,look:!1}),this.tilt.zero=null}},ux=e=>{let t=document.createElement(`template`);return t.innerHTML=e.trim(),t.content.firstChild},dx={cam:`<svg viewBox="0 0 24 24"><path d="M3 7h12v10H3zM15 11l6-3v8l-6-3"/></svg>`,pause:`<svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14"/></svg>`,back:`<svg viewBox="0 0 24 24"><path d="M4 9a8 8 0 1 1-.5 6M4 4v5h5"/></svg>`},fx=(e,t)=>{let n=X((e-(t-45))/45,0,1),r=X((e-t)/35,0,1);return`hsl(${210-75*n-135*r} 62% ${44+4*n}%)`},px=class{constructor(e,t){this.h=t;let n=this.el=ux(`<div class="hud num" hidden>
      <div class="times plate"><div class="cur">0:00.000</div><dl><dt>Прошлый</dt><dd class="last"></dd><dt>Лучший</dt><dd class="best"></dd></dl><div class="secs"><i></i><i></i><i></i></div><div class="where" hidden></div></div>
      <div class="delta plate" hidden></div><canvas class="map" width="300" height="300"></canvas>
      <div class="pos plate" hidden><span class="pp"></span><span class="ll"></span></div><div class="table plate" hidden></div>
      <div class="dash plate"><div class="leds">${`<i></i>`.repeat(15)}</div><div class="gear">N</div><div class="spd"><span>0</span><small>км/ч</small></div><div class="lamps"><span data-l="abs">ABS</span><span data-l="tc">TC</span><span data-l="esc">ESC</span></div></div>
      <div class="tyres plate"><div class="w"><i></i></div><div class="w"><i></i></div><div class="p b"><i></i></div><div class="p t"><i></i></div><div class="w"><i></i></div><div class="w"><i></i></div></div>
      <div class="tools"><button class="ib" data-a="recover" aria-label="Вернуться на трассу">${dx.back}</button><button class="ib" data-a="cam" aria-label="Сменить камеру">${dx.cam}</button><button class="ib" data-a="pause" aria-label="Пауза">${dx.pause}</button></div>
      <div class="lights plate" hidden>${`<i></i>`.repeat(5)}</div><div class="toast plate"></div><div class="help plate" hidden></div></div>`);e.append(n);let r=e=>n.querySelector(e),i=e=>[...n.querySelectorAll(e)];this.r={cur:r(`.cur`),last:r(`.last`),best:r(`.best`),secs:i(`.secs i`),delta:r(`.delta`),map:r(`.map`),pos:r(`.pos`),pp:r(`.pp`),ll:r(`.ll`),table:r(`.table`),leds:i(`.leds i`),gear:r(`.gear`),spd:r(`.spd span`),lamps:Object.fromEntries(i(`.lamps span`).map(e=>[e.dataset.l,e])),w:i(`.tyres .w`),pt:r(`.p.t i`),pb:r(`.p.b i`),lights:r(`.lights`),li:i(`.lights i`),toast:r(`.toast`),help:r(`.help`),times:r(`.times`),where:r(`.where`),dash:r(`.dash`)},n.addEventListener(`click`,e=>{let n=e.target.closest(`[data-a]`);n&&(t.act(n.dataset.a),n.blur())}),this.t=0,this.cache=new Map}set(e,t){this.cache.get(e)!==t&&(this.cache.set(e,t),e.textContent=t)}start(e,t,n){this.s=e,this.track=t,this.cfg=n,this.el.hidden=!1;let r=this.r;r.pos.hidden=r.table.hidden=n.mode!==`race`,r.times.hidden=n.mode===`free`,r.where.hidden=!t.names.length,this.el.classList.toggle(`named`,!r.where.hidden),r.delta.hidden=!0,r.lights.hidden=n.mode!==`race`,r.li.forEach(e=>e.classList.remove(`on`)),r.toast.classList.remove(`on`),r.secs.forEach(e=>e.className=``),r.help.hidden=!0;for(let t of[`abs`,`tc`,`esc`])r.lamps[t].classList.toggle(`off`,!e.player.assist[t]);let i=t.x,a=t.z,o=1e9,s=-1e9,c=1e9,l=-1e9;for(let e=0;e<t.n;e++)o=Math.min(o,i[e]),s=Math.max(s,i[e]),c=Math.min(c,a[e]),l=Math.max(l,a[e]);let u=268/Math.max(s-o,l-c);this.m=(e,t)=>[150+(e-(o+s)/2)*u,150+(t-(c+l)/2)*u];let d=this.bg=document.createElement(`canvas`);d.width=d.height=300;let f=d.getContext(`2d`);f.lineJoin=`round`;let p=()=>{f.beginPath();for(let e=0;e<t.n;e+=2)f[e?`lineTo`:`moveTo`](...this.m(i[e],a[e]));t.open||f.closePath()};p(),f.strokeStyle=`rgba(12,24,33,.8)`,f.lineWidth=15,f.stroke(),p(),f.strokeStyle=`#fff`,f.lineWidth=6,f.stroke();for(let[e,n]of t.open?[[t.startS,`#2fb573`],[t.finishS,`#e8481c`]]:[[0,`#e8481c`]]){let r=t.pointAt(e);f.save(),f.translate(...this.m(r.x,r.z)),f.rotate(Math.atan2(r.tz,r.tx)),f.fillStyle=n,f.fillRect(-3,-13,6,26),f.restore()}}hide(){this.el.hidden=!0}toast(e,t=``,n=``,r=2600){let i=this.r.toast;i.className=`toast plate on ${n}`,i.innerHTML=`<b>${e}</b>${t?`<span>${t}</span>`:``}`,clearTimeout(this.tt),this.tt=setTimeout(()=>i.classList.remove(`on`),r)}help(e,t){let n=this.r.help;n.innerHTML=e,n.hidden=!1,n.style.opacity=1,clearTimeout(this.th),this.th=setTimeout(()=>{n.style.opacity=0,setTimeout(()=>n.hidden=!0,400)},t)}event(e,t){e.type===`light`&&(this.r.lights.hidden=!1,this.r.li.forEach((t,n)=>t.classList.toggle(`on`,n<e.n))),e.type===`go`&&(this.r.li.forEach(e=>e.classList.remove(`on`)),this.r.lights.hidden=!0,this.toast(`Старт!`,``,`good`,1100)),this.cfg.mode!==`free`&&(e.type===`invalid`&&this.toast(this.track.open?`Заезд не засчитан`:`Круг не засчитан`,`все четыре колеса за пределами трассы`,`bad`),e.type===`lapstart`&&(this.r.secs.forEach(e=>e.className=``),this.cfg.mode===`time`&&this.toast(this.track.open?`Время пошло`:`Круг пошёл`,``,``,1200)),e.type===`sector`&&(this.r.secs[e.n-1].className=t.timers[0].valid?e.best==null||e.time<e.best?`g`:`y`:`a`),e.type===`lap`&&!this.track.open&&(this.r.secs.forEach(e=>e.className=``),this.toast(wv(e.time),e.valid?e.best?e.prev?`лучший круг, ${wv(e.time-e.prev,!0)}`:`первый зачётный круг`:`до лучшего ${wv(e.time-e.prev,!0)}`:`круг не засчитан`,e.valid?e.best?`good`:``:`bad`,3600)))}update(e,t){if(this.t+=e,this.t<1/30)return;this.t=0;let n=this.s,r=this.r,i=n.player,a=n.timers[0],o=i.spec.engine;r.dash.style.visibility=t===`cockpit`&&!this.h.touch()?`hidden`:``;let s=X((i.rpm/o.red-.52)/.47,0,1)*15,c=i.rpm>o.shift&&performance.now()%120<60;r.leds.forEach((e,t)=>{let n=c?`#5cc8ff`:t<s?t<6?`#2fb573`:t<11?`#f2b705`:`#ff4a36`:``;e._v!==n&&(e._v=n,e.style.background=n)}),this.set(r.gear,i.gear<0?`R`:i.gear===0?`N`:String(i.shiftT>0?i.shiftTo||`N`:i.gear)),this.set(r.spd,String(Math.round(Math.abs(i.vx)*3.6)));for(let[e,t]of[[`abs`,i.absOn],[`tc`,i.tcOn],[`esc`,i.escOn]])r.lamps[e].classList.toggle(`on`,!!t);if(this.h.touch()||(i.wheels.forEach((e,t)=>{r.w[t].style.background=fx(e.temp,i.spec.tyre.topt),r.w[t].firstChild.style.height=X(e.fz/e.load0/2.4,0,1)*100+`%`}),r.pt.style.transform=`scaleY(${i.controls.throttle})`,r.pb.style.transform=`scaleY(${i.controls.brake})`),!r.times.hidden){this.set(r.cur,a.finished&&this.track.open?wv(a.last):a.lap>0?wv(n.time-a.start):n.state===`grid`?`Решётка`:this.track.open?`Старт`:`Разгон`),r.cur.classList.toggle(`inv`,!a.valid),this.set(r.last,wv(a.last)),this.set(r.best,wv(a.best));let e=a.delta,t=e!=null&&a.lap>0&&!a.finished&&this.cfg.mode===`time`;r.delta.hidden=!t,t&&(this.set(r.delta,Math.abs(e)<.005?`0.00`:wv(e,!0).slice(0,-1)),r.delta.className=`delta plate ${e<-.005?`up`:e>.005?`dn`:``}`)}if(r.where.hidden||this.set(r.where,this.track.nameAt(this.track.s[i.loc.i])||`\xA0`),a.wrong>1.5&&this.toast(`Разворот!`,`едешь против направления`,`bad`,700),this.cfg.mode===`race`&&(r.pp.innerHTML=`${n.position}<small>из ${n.cars.length}</small>`,r.ll.innerHTML=`${X(a.lap,1,this.cfg.laps)}<small>из ${this.cfg.laps} кр.</small>`,this.tb=(this.tb||0)+1,this.tb%8==0)){let e=innerHeight<480,t=n.order.indexOf(0),i=e?X(t-1,0,Math.max(0,n.order.length-3)):0;r.table.innerHTML=n.order.map((t,r)=>{if(e&&(r<i||r>i+2))return``;let a=n.meta[t],o=t===0?``:n.gap(0,t);return`<div class="${t?``:`me`}"><span>${r+1}</span><i style="background:${a.color}"></i><span>${a.name}</span><em>${t===0?``:(o>0?`+`:`−`)+Math.min(99,Math.abs(o)).toFixed(1)}</em></div>`}).join(``)}let l=r.map.getContext(`2d`);l.clearRect(0,0,300,300),l.drawImage(this.bg,0,0);for(let e=n.cars.length-1;e>=0;e--){let t=n.cars[e],r=this.m(t.p[0],t.p[2]);l.beginPath(),l.arc(...r,e?9:12,0,7),l.fillStyle=e?n.meta[e].color:`#f2b705`,l.fill(),l.lineWidth=3.5,l.strokeStyle=`#10212e`,l.stroke()}}};function mx(e,t,n){if(n-(e.dt||0)<66)return;e.dt=n;let r=t.player,i=t.timers[0],a=e.disp.getContext(`2d`),o=r.spec.engine,s=X((r.rpm/o.red-.45)/.53,0,1);a.fillStyle=`#05080b`,a.fillRect(0,0,320,160);for(let e=0;e<12;e++)a.fillStyle=e/12<s?r.rpm>o.shift?`#49b9ff`:e<5?`#2fb573`:e<9?`#f2b705`:`#ff4a36`:`#1a242c`,a.fillRect(10+e*25.2,8,21,14);a.textAlign=`center`,a.fillStyle=`#fff`,a.font=`900 96px "Sofia Sans Extra Condensed Variable",Arial`,a.fillText(r.gear<0?`R`:r.gear||`N`,160,118),a.font=`800 48px "Sofia Sans Extra Condensed Variable",Arial`,a.fillText(Math.round(Math.abs(r.vx)*3.6),58,88),a.fillText(t.o.mode===`race`?`P${t.position}`:`${Math.round(r.rpm/100)/10}`,262,88),a.fillStyle=`#8fa3b0`,a.font=`600 20px "Sofia Sans Condensed Variable",Arial`,a.fillText(`км/ч`,58,112),a.fillText(t.o.mode===`race`?`позиция`:`тыс. об`,262,112),a.fillStyle=i.valid?`#f2b705`:`#ff6a55`,a.font=`700 25px "Sofia Sans Condensed Variable",Arial`,a.fillText(i.lap>0?wv(t.time-i.start).slice(0,-2):`–`,58,148),i.delta==null?(a.fillStyle=r.absOn||r.tcOn?`#f2b705`:`#33434e`,a.fillText(r.absOn?`ABS`:r.tcOn?`TC`:`•`,262,148)):(a.fillStyle=i.delta<0?`#46d58b`:`#ff6a55`,a.fillText(wv(i.delta,!0).slice(0,-1),262,148)),e.dispTex.needsUpdate=!0}var hx=class{constructor(e,t,n){this.i=t,this.act=n,this.el=document.createElement(`div`),this.el.className=`touch hud`,this.el.hidden=!0,e.append(this.el),this.el.addEventListener(`contextmenu`,e=>e.preventDefault())}show(e,t){let n=this.i.touch;this.el.hidden=!1,n.active=!0,this.i.device=`touch`,this.i.mode=e;let r=e=>`<svg viewBox="0 0 24 24"><path d="${e}"/></svg>`;this.el.innerHTML=`${e===`buttons`?`<div class="tb L" data-s="-1">${r(`M16 3L5 12l11 9z`)}</div><div class="tb R" data-s="1">${r(`M8 3l11 9-11 9z`)}</div>`:e===`slider`?`<div class="pad"><div class="rail"><i></i></div></div>`:``}<div class="tb brk">Тормоз</div><div class="tb gas">Газ</div>${t?`<div class="tb sh su">+</div><div class="tb sh sd">−</div>`:``}`;let i=e=>this.el.querySelector(e),a=(e,t,n)=>{if(!e)return;let r=new Set;e.addEventListener(`pointerdown`,n=>{n.preventDefault(),this.i.device=`touch`;try{e.setPointerCapture(n.pointerId)}catch{}r.add(n.pointerId),e.classList.add(`on`),t(n)});let i=t=>{r.delete(t.pointerId)&&!r.size&&(e.classList.remove(`on`),n(t))};e.addEventListener(`pointerup`,i),e.addEventListener(`pointercancel`,i),e.addEventListener(`lostpointercapture`,i)},o={L:0,R:0},s=()=>n.steer=o.R-o.L;a(i(`.L`),()=>{o.L=1,s()},()=>{o.L=0,s()}),a(i(`.R`),()=>{o.R=1,s()},()=>{o.R=0,s()});for(let e of[`.L`,`.R`])i(e)?.addEventListener(`pointermove`,e=>{if(!e.buttons&&e.pointerType===`mouse`||!o.L&&!o.R)return;let t=i(`.R`).getBoundingClientRect(),n=e.clientX>t.left-5;o.R===1!==n&&(o.R=+!!n,o.L=+!n,i(`.R`).classList.toggle(`on`,n),i(`.L`).classList.toggle(`on`,!n),s())});for(let e of[`.L`,`.R`])i(e)?.addEventListener(`pointerup`,()=>{o.L=o.R=0,i(`.L`).classList.remove(`on`),i(`.R`).classList.remove(`on`),s()});let c=i(`.pad`);if(c){let e=0,t=c.querySelector(`i`),r=e=>{n.steer=e,t.style.transform=`translateX(${e*82}px)`};a(c,t=>{e=t.clientX},()=>r(0)),c.addEventListener(`pointermove`,t=>{c.classList.contains(`on`)&&r(X((t.clientX-e)/82,-1,1))})}a(i(`.gas`),()=>n.thr=1,()=>n.thr=0),a(i(`.brk`),()=>n.brk=1,()=>n.brk=0),a(i(`.su`),()=>this.act(`up`),()=>{}),a(i(`.sd`),()=>this.act(`down`),()=>{})}hide(){this.el.hidden=!0,this.i.touch.active=!1,this.i.reset()}},gx=`midbar-gp:v1`,_x={settings:{track:`motorcity`,layout:`main`,reverse:!1,car:`gt`,colors:{},mode:`time`,laps:5,lapsLong:1,opponents:5,diff:`mid`,time:`noon`,preset:`novice`,assist:{abs:!0,tc:!0,esc:!0,auto:!0},line:!0,help:!0,cam:`chase`,quality:`auto`,vol:.8,touch:`buttons`,ghost:!0,hud:!0},best:{},races:{},seen:{}},vx;try{vx=JSON.parse(localStorage.getItem(gx))||{}}catch{vx={}}var yx={settings:{..._x.settings,...vx.settings,assist:{..._x.settings.assist,...vx.settings?.assist},colors:{...vx.settings?.colors}},best:vx.best||{},races:vx.races||{},seen:vx.seen||{},save(){try{localStorage.setItem(gx,JSON.stringify({settings:this.settings,best:this.best,races:this.races,seen:this.seen}))}catch{}}},bx=()=>new Promise((e,t)=>{let n=indexedDB.open(`midbar-gp`,1);n.onupgradeneeded=()=>n.result.createObjectStore(`ghosts`),n.onsuccess=()=>e(n.result),n.onerror=()=>t(n.error)});async function xx(e,t){try{let n=await bx();await new Promise((r,i)=>{let a=n.transaction(`ghosts`,`readwrite`);a.objectStore(`ghosts`).put(t,e),a.oncomplete=r,a.onerror=i}),n.close()}catch{}}async function Sx(e){try{let t=await bx(),n=await new Promise((n,r)=>{let i=t.transaction(`ghosts`).objectStore(`ghosts`).get(e);i.onsuccess=()=>n(i.result||null),i.onerror=r});return t.close(),n}catch{return null}}var Cx=[`pezael`,`arad`,`motorcity`,`akrabim`,`laguna`,`nurburgring`],wx={nurburgring:1};async function Tx(e){if(wx[e]){let t=await(await fetch(`./tracks/${e}-info.json`)).json(),n={};for(let e of t.layouts)n[e.id]={...e,open:!1,min:Math.min(...e.h),max:Math.max(...e.h)};return{...t,open:!1,layouts:n,first:t.layouts[0].id}}let{data:t,bufs:n}=await p3(e),r=new Tv(t.near,n.near),i={};for(let e of t.layouts){let n=e.pts.map(e=>r.sample(e[0],e[1])[0]);i[e.id]={...e,open:!!t.open,h:n,min:Math.min(...n),max:Math.max(...n)}}return{id:e,name:t.name,he:t.he,en:t.en,place:t.place,opened:t.opened,open:!!t.open,layouts:i,first:t.layouts[0].id}}function Ex(e,t,n,r,i=5){let a=e.pts.map(e=>e[0]),o=e.pts.map(e=>e[1]),s=Math.min(...a),c=Math.min(...o),l=Math.min((t-12)/(Math.max(...a)-s),(n-12)/(Math.max(...o)-c)),u=(t-(Math.max(...a)-s)*l)/2,d=(n-(Math.max(...o)-c)*l)/2,f=e=>`${((e[0]-s)*l+u).toFixed(1)} ${((e[1]-c)*l+d).toFixed(1)}`,p=f(e.pts[e.open?Math.round(e.start/2):0]).split(` `);return`<svg viewBox="0 0 ${t} ${n}" aria-hidden="true"><path d="M${e.pts.filter((e,t)=>t%2==0).map(f).join(`L`)}${e.open?``:`Z`}" fill="none" stroke="${r}" stroke-width="${i}" stroke-linejoin="round"/><circle cx="${p[0]}" cy="${p[1]}" r="${i*.95}" fill="#e8481c"/></svg>`}function e5(e){let t=Math.max(4,e.max-e.min),n=n=>50-(n-e.min)/t*34,r=Array.from({length:91},(t,r)=>`${(r/90*380).toFixed(1)} ${n(e.h[Math.floor(r/90*(e.h.length-1))]).toFixed(1)}`);return`<svg viewBox="0 0 380 64" preserveAspectRatio="none" aria-hidden="true"><path d="M0 64L${r.join(`L`)}L380 64Z" fill="rgba(242,183,5,.24)"/><path d="M${r.join(`L`)}" fill="none" stroke="#f2b705" stroke-width="2.5" vector-effect="non-scaling-stroke"/></svg>`}function t5(e){let t=e.length/7|0,n=new Uint8Array(12+t*14),r=new DataView(n.buffer),i=[0,1,2].map(t=>Math.round(e[t]*100));i.forEach((e,t)=>r.setInt32(t*4,e));for(let n=0;n<t;n++){let t=12+n*14;for(let a=0;a<3;a++){let o=Math.round(e[n*7+a]*100),s=Math.max(-32768,Math.min(32767,o-i[a]));r.setInt16(t+a*2,s),i[a]+=s}for(let i=0;i<4;i++)r.setInt16(t+6+i*2,Math.round(Math.max(-1,Math.min(1,e[n*7+3+i]))*32767))}let a=``;for(let e=0;e<n.length;e+=8192)a+=String.fromCharCode(...n.subarray(e,e+8192));return btoa(a)}function n5(e){let t=atob(e),n=new Uint8Array(t.length);for(let e=0;e<t.length;e++)n[e]=t.charCodeAt(e);if(n.length<26||(n.length-12)%14)throw Error(`lap format`);let r=new DataView(n.buffer),i=(n.length-12)/14,a=new Float32Array(i*7),o=[r.getInt32(0),r.getInt32(4),r.getInt32(8)];for(let e=0;e<i;e++){let t=12+e*14;for(let n=0;n<3;n++)o[n]+=r.getInt16(t+n*2),a[e*7+n]=o[n]/100;for(let n=0;n<4;n++)a[e*7+3+n]=r.getInt16(t+6+n*2)/32767}return a}var r5=`https://midbar-gp-api.avtosport-ru.workers.dev`,i5=`midbar-gp:online`,a5=`midbar-gp:v`,o5=(()=>{try{return JSON.parse(localStorage.getItem(i5))||{}}catch{return{}}})(),s5=()=>{try{localStorage.setItem(i5,JSON.stringify(o5))}catch{}},c5=e=>btoa(String.fromCharCode(...e)).replace(/\+/g,`-`).replace(/\//g,`_`).replace(/=+$/,``);async function l5(e,t,n){let r=new AbortController,i=setTimeout(()=>r.abort(),15e3),a=o5.token;try{let i=await fetch(r5+t,{method:e,signal:r.signal,headers:{...a&&{authorization:`Bearer `+a},...n&&{"content-type":`application/json`}},body:n&&JSON.stringify(n)}),o=await i.json();if(i.status===401&&a&&a===o5.token&&t!==`/auth/exchange`&&(delete o5.token,delete o5.me,s5(),p5.change()),!i.ok)throw Object.assign(Error(o.error||`server`),{status:i.status});return o}finally{clearTimeout(i)}}var u5=e=>{o5.me={id:e.id,name:e.name,nick:e.nick,hidden:e.hidden},o5.first??=e.id,s5();for(let t of e.laps){let e=p5.pre+t.board,n=yx.best[e];(!n||t.time<n.time-6e-4)&&(yx.best[e]={time:t.time,date:new Date(t.at*1e3).toISOString().slice(0,10)})}yx.save(),p5.server=Object.fromEntries(e.laps.map(e=>[e.board,e.time]))},d5=null,f5=!1,p5={server:null,change(){},get me(){return o5.token?o5.me:null},get pre(){return this.me&&this.me.id!==o5.first?`u${this.me.id}|`:``},async login(){if(!(await l5(`GET`,`/`)).login)throw Object.assign(Error(`off`),{off:!0});let e=c5(crypto.getRandomValues(new Uint8Array(32))),t=c5(new Uint8Array(await crypto.subtle.digest(`SHA-256`,new TextEncoder().encode(e))));localStorage.setItem(a5,e),location.href=`${r5}/auth/start?ch=${t}&to=${encodeURIComponent(location.origin+location.pathname.replace(/index\.html$/,``))}`},async finish(){let e=/^#login=([\w-]+)$/.exec(location.hash)?.[1];if(!e)return null;history.replaceState(null,``,location.pathname+location.search);let t=localStorage.getItem(a5);if(localStorage.removeItem(a5),e===`cancelled`)return{ok:!1,text:`Вход отменён.`};if(e===`expired`)return{ok:!1,text:`Вход занял слишком много времени. Попробуй ещё раз.`};if(e===`failed`)return{ok:!1,text:`Telegram не подтвердил вход. Попробуй ещё раз.`};if(!t)return{ok:!1,text:`Вход начался в другом браузере. Нажми «Войти» ещё раз здесь.`};try{let n=await l5(`POST`,`/auth/exchange`,{code:e,v:t});return o5.token=n.token,u5(n),this.sync(),{ok:!0}}catch(e){return{ok:!1,text:e.status===401?`Ссылка для входа устарела. Попробуй ещё раз.`:`Нет связи с сервером рейтинга. Попробуй ещё раз.`}}},async refresh(){if(o5.token)try{u5(await l5(`GET`,`/me`)),this.change(),await this.sync()}catch{}},async out(){try{await l5(`POST`,`/auth/out`)}catch{}delete o5.token,delete o5.me,this.server=null,s5()},async hide(e){u5(await l5(`PATCH`,`/me`,{hidden:e}))},async drop(){let e=this.pre;await l5(`DELETE`,`/me`);for(let t of Object.keys(o5.sent||{}))(e?t.startsWith(e):!t.includes(`|`))&&delete o5.sent[t];o5.first===o5.me?.id&&delete o5.first,delete o5.token,delete o5.me,this.server=null,s5()},board:(e,t)=>l5(`GET`,`/board?conf=${e}${t?`&car=`+t:``}`),total:()=>l5(`GET`,`/total`),sync(){return d5?(f5=!0,d5):d5=(async()=>{let e={};do{f5=!1;let t=this.pre,n=o5.token;if(!n)break;o5.sent??={};for(let r of Object.keys(yx.best)){if(t?!r.startsWith(t):r.includes(`|`))continue;let i=r.slice(t.length),a=await Sx(r);if(!a||o5.sent[r]===a.time||this.server?.[i]<=a.time+6e-4)continue;if(o5.token!==n)return e;let o=await l5(`POST`,`/laps`,{board:i,time:a.time,sectors:a.sectors,assist:a.assist,rec:t5(a.data)});o5.sent[r]=a.time,s5(),o.ok&&((this.server??={})[i]=o.time),e[i]=o}}while(f5);return e})().catch(()=>({})).finally(()=>{d5=null})},async ghost(e,t){let n=this.pre+e,r=await Sx(n),i=this.server?.[e];if(!this.me||!i||r&&r.time<=i+6e-4)return r;try{let r=await l5(`GET`,`/ghost?board=${e}`),i=n5(r.rec),a={time:r.time,hz:20,data:i,trace:m5(t,i),sectors:r.sectors};return(o5.sent??={})[n]=a.time,s5(),await xx(n,a),a}catch{return r}}};function m5(e,t){let n=new Float32Array(e.n).fill(NaN),r,i=null;for(let a=0;a<t.length/7;a++){let o=e.locate(t[a*7],t[a*7+2],r),s=a/20;if(r=o.i,i&&o.i!==i.i){let t=o.i-i.i;if(t<-e.n/2&&(t+=e.n),t>0&&t<60)for(let r=1;r<=t;r++){let a=(i.i+r)%e.n;isNaN(n[a])&&(n[a]=i.t+(s-i.t)*r/t)}}i||(n[o.i]=0),i&&o.i===i.i||(i={i:o.i,t:s})}for(let e=1;e<n.length;e++)isNaN(n[e])&&(n[e]=n[e-1]);return n}addEventListener(`online`,()=>p5.refresh());var h5=e=>String(e).replace(/[&<>"']/g,e=>`&#${e.charCodeAt(0)};`),g5=`<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path fill="currentColor" d="M21.6 3.6 2.9 10.8c-1 .4-1 1.3-.1 1.6l4.7 1.5 1.8 5.6c.2.7.9.8 1.4.3l2.6-2.4 4.8 3.5c.7.4 1.3.2 1.5-.7l3.2-15.2c.2-1.1-.4-1.7-1.2-1.4ZM8.6 13.5l9.2-5.8c.4-.3.8 0 .5.3l-7.6 7-.3 3.2-1.8-4.7Z"/></svg>`,_5=(e,t,n,r)=>`<button class="chip" data-r="${e}" data-v="${t}" aria-pressed="${r}">${n}</button>`,v5=e=>`<td class="who"><b>${h5(e.name)}</b>${e.nick?`<small>@${h5(e.nick)}</small>`:``}</td>`;function y5(e,t,n){let r=e=>`<tr class="${e.me?`me`:``}"><td>${e.pos}</td>${v5(e)}${n(e)}</tr>`;return`<table class="res rate num"><tr><th></th><th>Игрок</th>${t}</tr>${e.rows.map(r).join(``)}${e.own&&!e.rows.some(e=>e.me)?`<tr class="gap"><td colspan="4">…</td></tr>${r(e.own)}`:``}</table>`}function b5(e,t,{title:n,car:r},i){let a=p5.me,o=e.view===`here`,s=`${a?.id??``}|${e.view}|${o?t+e.car+(e.car===`one`?r.id:``):``}`;if(e.key!==s){e.key=s,e.data=null,e.err=!1;let n=t=>{e.key===s&&(Object.assign(e,t),i())};p5.sync().then(()=>o?p5.board(t,e.car===`one`?r.id:``):p5.total()).then(e=>n({data:e}),()=>n({err:!0}))}let c=a?``:`<button class="btn tg" data-r="login" ${e.wait?`disabled`:``}>${g5}${e.wait?`Открываю Telegram`:`Войти через Telegram`}</button><p class="hint">Твои имя и @username увидят все, кто откроет таблицу. Номер телефона игра не запрашивает, фото профиля не сохраняет.</p>`,l=e.err?`<p class="hint">Не удалось загрузить таблицу. Рекорды сохраняются на устройстве и уйдут в рейтинг, когда появится связь.</p><button class="btn alt" data-r="retry">Повторить</button>`:e.data?e.data.rows.length?o?y5(e.data,`${e.car===`any`?`<th>Машина</th>`:``}<th>Время</th>`,t=>`${e.car===`any`?`<td class="veh">${h5(l2[t.car]?.name??t.car)}</td>`:``}<td>${wv(t.time)}</td>`):y5(e.data,`<th>Побед</th><th>Очки</th>`,e=>`<td>${e.wins}</td><td>${e.points}</td>`):`<p class="hint">Здесь пока пусто. ${o?`Проедь чистый круг в режиме «На время» и стань первым.`:`Очки появятся после первых кругов в режиме «На время».`}</p>`:`<p class="hint" role="status">Загружаю таблицу</p>`;return`${e.msg?`<p class="note" role="status">${h5(e.msg)}</p>`:``}${c}<div class="chips">${_5(`view`,`here`,`Эта трасса`,o)}${_5(`view`,`all`,`Общий зачёт`,!o)}</div>
    ${o?`<h3>${n}</h3><div class="chips">${_5(`car`,`any`,`Все машины`,e.car===`any`)}${_5(`car`,`one`,r.name,e.car===`one`)}</div>`:``}${l}
    <p class="hint">${o?`В таблицу идут чистые круги из режима «На время».`:`Очки дают десять лучших времён на каждой конфигурации трассы в каждой машине: 25, 18, 15, 12, 10, 8, 6, 4, 2 и 1.`}</p>
    ${a?`<h3>Ты в рейтинге: ${h5(a.name)}${a.nick?`, @${h5(a.nick)}`:``}</h3><div class="chips">${_5(`hide`,0,`Виден всем`,!a.hidden)}${_5(`hide`,1,`Скрыт`,a.hidden)}</div><div class="chips acc">${e.ask?`<span>Удалить аккаунт и все времена?</span>${_5(`drop`,1,`Удалить`,!1)}${_5(`ask`,0,`Оставить`,!1)}`:`${_5(`out`,1,`Выйти`,!1)}${_5(`ask`,1,`Удалить мои результаты`,!1)}`}</div>`:``}`}var x5={novice:{name:`Новичок`,sub:`все помощники`,assist:{abs:!0,tc:!0,esc:!0,auto:!0},line:!0,help:!0},sport:{name:`Спорт`,sub:`ABS и трекшн`,assist:{abs:!0,tc:!0,esc:!1,auto:!0},line:!1,help:!0},pro:{name:`Про`,sub:`без помощников`,assist:{abs:!1,tc:!1,esc:!1,auto:!1},line:!1,help:!1}},S5={time:[`На время`,`с призраком лучшего круга`],race:[`Гонка`,`против соперников`],free:[`Свободная езда`,`без секундомера`]},C5=[`#e8481c`,`#f2b705`,`#1f6f78`,`#2b59c3`,`#1f8a5b`,`#f4f1ea`,`#20262b`,`#8a1c3a`],w5=(e,t,n,r,i)=>`<button class="chip" data-k="${e}" data-v="${t}" aria-pressed="${r}">${n}${i?`<small>${i}</small>`:``}</button>`,T5=(e,t,n)=>`<div class="chips">${t.map(([t,r,i])=>w5(e,t,r,String(n)===String(t),i)).join(``)}</div>`,E5=(e,t,n)=>w5(e,!n,t,n),e7=e=>e>1e4?`lapsLong`:`laps`,t7=(e,t)=>e.id===`nurburgring`?t.name:t.name.toLowerCase(),n7=e=>`${e.track}/${e.layout}${e.reverse?`-r`:``}/${e.car}`,r7=class{constructor(e,t,n){this.info=t,this.h=n,this.tab=`track`,this.rate={view:`here`,car:`any`},this.el=document.createElement(`div`),this.el.className=`menu`,e.append(this.el),this.el.addEventListener(`click`,e=>this.click(e)),this.render(!0)}show(e){this.el.hidden=!e,e&&(this.rate.key=null,this.render(!0))}back(e){this.tab=`rate`,this.rate.msg=e.ok?``:e.text,this.render(!0)}click(e){let t=e.target.closest(`button`);if(!t)return;let n=yx.settings,{k:r,v:i,tab:a,act:o,r:s}=t.dataset;if(this.h.ui?.(),s)return this.rateAct(s,i);if(a){this.rate.msg=``,this.rate.key=null,this.tab=a,this.render(!0);return}if(o===`go`)return this.h.go();if(o===`install`)return this.h.install();if(!r)return;let c=i===`true`||i!==`false`&&i,l=JSON.stringify([n.track,n.layout,n.reverse,n.time]),u=n.car+n.colors[n.car];if(r===`preset`){let e=x5[c];n.preset=c,Object.assign(n.assist,e.assist),n.line=e.line,n.help=e.help}else r.startsWith(`a.`)?(n.assist[r.slice(2)]=c,n.preset=`own`):r===`line`||r===`help`?(n[r]=c,n.preset=`own`):r===`color`?n.colors[n.car]=c:r===`track`?(n.track=c,this.info[c].layouts[n.layout]||(n.layout=this.info[c].first),this.info[c].open&&n.mode===`race`&&(n.mode=`time`)):n[r]=[`laps`,`lapsLong`,`opponents`,`vol`].includes(r)?+c:c;yx.save(),this.render(),r===`vol`&&this.h.volume(n.vol),r===`touch`&&this.h.touch(n.touch),r===`quality`&&this.h.quality(),l===JSON.stringify([n.track,n.layout,n.reverse,n.time])?u!==n.car+n.colors[n.car]&&this.h.car():this.h.world()}async rateAct(e,t){let n=this.rate;n.msg=``;try{if(e===`login`){n.wait=!0,this.render(),await p5.login(),setTimeout(()=>{n.wait=!1,this.render()},8e3);return}(e===`view`||e===`car`)&&(n[e]=t),e===`retry`&&(n.key=null),e===`ask`&&(n.ask=t===`1`),e===`out`&&(await p5.out(),n.key=null),e===`hide`&&(await p5.hide(t===`1`),n.key=null),e===`drop`&&(await p5.drop(),n.ask=!1,n.key=null,n.msg=`Аккаунт и результаты в рейтинге удалены. Рекорды на этом устройстве остались.`)}catch(e){n.wait=!1,n.msg=e.off?`Вход через Telegram ещё настраивается. Рекорды сохраняются на устройстве и попадут в рейтинг после входа.`:`Нет связи с сервером рейтинга. Попробуй ещё раз.`}this.render()}render(e){let t=yx.settings,n=this.info[t.track],r=n.layouts[t.layout]||n.layouts[n.first],i=this.el.querySelector(`.body`)?.scrollTop||0,a=l2[t.car],o=yx.best[p5.pre+n7(t)],s=document.activeElement?.dataset,c={track:()=>`<div class="cards">${Cx.map(e=>{let n=this.info[e],i=e===t.track?r:n.layouts[n.first];return`<button class="card" data-k="track" data-v="${e}" aria-pressed="${e===t.track}">${Ex(i,104,76,`#10212e`)}<span><span class="ttl">${n.name}<em>${n.he}</em></span><p>${n.place}<br><b>${(i.length/1e3).toFixed(2).replace(`.`,`,`)} км</b>, перепад <b>${Math.round(i.max-i.min)} м</b></p></span></button>`}).join(``)}</div>
        ${Object.keys(n.layouts).length>1?`<h3>Конфигурация</h3>${T5(`layout`,Object.values(n.layouts).map(e=>[e.id,e.name,(e.length/1e3).toFixed(2).replace(`.`,`,`)+` км`]),r.id)}`:``}<h3>Направление</h3>${T5(`reverse`,n.open?[[!1,`Подъём`],[!0,`Спуск`]]:[[!1,`Обычное`],[!0,`Обратное`]],t.reverse)}<h3>Время суток</h3>${T5(`time`,Object.entries(py).map(([e,t])=>[e,t.name]),t.time)}`,car:()=>`<div class="cards">${u2.map(e=>`<button class="card" data-k="car" data-v="${e.id}" aria-pressed="${e.id===t.car}">${i7(e,t.colors[e.id]||e.color)}<span><span class="ttl">${e.name}</span><p>${e.cls}. ${e.blurb}<br><b>${e.hp} л.с.</b>, <b>${e.dry||e.mass} кг</b></p></span></button>`).join(``)}</div><h3>Цвет</h3><div class="sw">${C5.map(e=>`<button data-k="color" data-v="${e}" style="background:${e}" aria-label="Цвет ${e}" aria-pressed="${(t.colors[t.car]||a.color)===e}"></button>`).join(``)}</div>`,run:()=>`<h3>Режим</h3>${T5(`mode`,Object.entries(S5).filter(([e])=>!(n.open&&e===`race`)).map(([e,t])=>[e,t[0],n.open&&e===`time`?`с призраком лучшего заезда`:t[1]]),t.mode)}${n.open?`<p class="hint">Это горная дорога от старта до финиша: на ней едут по одному, на время.</p>`:``}${t.mode===`race`?`<h3>Круги</h3>${r.length>1e4?T5(`lapsLong`,[1,2,3,5].map(e=>[e,e]),t.lapsLong):T5(`laps`,[3,5,10,15].map(e=>[e,e]),t.laps)}<h3>Соперники</h3>${T5(`opponents`,[1,3,5,7].map(e=>[e,e]),t.opponents)}<h3>Уровень соперников</h3>${T5(`diff`,Object.entries(E8).map(([e,t])=>[e,t.name]),t.diff)}`:``}
        <h3>Помощники</h3>${T5(`preset`,Object.entries(x5).map(([e,t])=>[e,t.name,t.sub]),t.preset)}<h3>По отдельности</h3><div class="chips">${E5(`a.abs`,`ABS`,t.assist.abs)}${E5(`a.tc`,`Трекшн-контроль`,t.assist.tc)}${E5(`a.esc`,`Стабилизация`,t.assist.esc)}${E5(`a.auto`,`Автомат`,t.assist.auto)}${E5(`help`,`Подруливание`,t.help)}${E5(`line`,`Траектория`,t.line)}</div>${t.mode===`time`?`<h3>Призрак</h3>${T5(`ghost`,[[!0,`Показывать`],[!1,`Скрыть`]],t.ghost)}`:``}`,rate:()=>b5(this.rate,`${t.track}/${r.id}${t.reverse?`-r`:``}`,{title:`${n.name}, ${t7(n,r)}, ${n.open?t.reverse?`спуск`:`подъём`:t.reverse?`обратное направление`:`обычное направление`}`,car:a},()=>this.tab===`rate`&&!this.el.hidden&&this.render()),set:()=>`<h3>Камера</h3>${T5(`cam`,b3.map(e=>[e.id,e.name]),t.cam)}<h3>Графика</h3>${T5(`quality`,[[`auto`,`Авто`],...Object.entries(m8).map(([e,t])=>[e,t.name])],t.quality)}<h3>Громкость</h3>${T5(`vol`,[[0,`Без звука`],[.35,`Тихо`],[.8,`Обычно`],[1.2,`Громко`]],t.vol)}${p8()?`<h3>Руль на телефоне</h3>${T5(`touch`,[[`buttons`,`Кнопки`],[`slider`,`Слайдер`],[`tilt`,`Наклон`]],t.touch)}`:``}${this.h.canInstall()?`<h3>Приложение</h3><button class="btn alt" data-act="install">Установить на устройство</button>`:``}
        ${p8()?``:`<h3>Клавиши</h3><div class="keys"><span><kbd>↑</kbd><kbd>↓</kbd><kbd>←</kbd><kbd>→</kbd></span><span>газ, тормоз, руль (или WASD)</span><span><kbd>Пробел</kbd></span><span>тормоз</span><span><kbd>⌘ левый</kbd><kbd>X</kbd></span><span>ручник</span><span><kbd>E</kbd><kbd>Q</kbd></span><span>передача вверх и вниз</span><span><kbd>C</kbd><kbd>B</kbd></span><span>камера, взгляд назад</span><span><kbd>R</kbd></span><span>вернуться на трассу</span><span><kbd>Esc</kbd></span><span>пауза</span></div><p class="hint">Геймпад подхватывается сам: стики и курки, A и X переключают передачи, Y меняет камеру.</p>`}
        <h3>О данных</h3><p class="credits">Геометрия трасс снята по OpenStreetMap и спутниковым снимкам. Рельеф: Copernicus DEM GLO-30, © DLR e.V. 2010–2014 и © Airbus Defence and Space GmbH 2014–2018, предоставлено в рамках программы Copernicus Европейским союзом и ESA. Лагуна Сека: лазерная съёмка USGS 3DEP и снимки USGS The National Map. Нюрбургринг: лазерная съёмка и снимки <a href="https://geobasis-rlp.de/data/" target="_blank" rel="noopener">©GeoBasis-DE / LVermGeoRP</a> (2026), <a href="https://www.govdata.de/dl-de/by-2-0" target="_blank" rel="noopener">dl-de/by-2-0</a>, www.lvermgeo.rlp.de [данные обработаны]. Карты: © участники OpenStreetMap, ODbL. Ландшафт вокруг: Sentinel-2 cloudless, s2maps.eu, EOX IT Services GmbH (изменённые данные Copernicus Sentinel 2016), CC BY 4.0. Шрифт Sofia Sans, SIL OFL. Машины вымышленные. Приложение не связано с владельцами трасс.</p>`};this.el.innerHTML=`<section class="panel"><header class="brand"><b>MIDBAR<i> GP</i></b><span>Израиль, Калифорния, Германия</span></header><nav class="tabs" role="tablist">${[[`track`,`Трасса`],[`car`,`Машина`],[`run`,`Заезд`],[`rate`,`Рейтинг`],[`set`,`Настройки`]].map(([e,t])=>`<button role="tab" data-tab="${e}" aria-selected="${e===this.tab}">${t}</button>`).join(``)}</nav><div class="body">${c[this.tab]()}</div>
      <div class="go"><p class="sum">${n.id===`nurburgring`?r.name:n.name}, ${a.name}, ${t.mode===`race`?`гонка, ${t[e7(r.length)]} ${vv(t[e7(r.length)])}`:S5[t.mode][0].toLowerCase()}</p><button class="btn" data-act="go">На трассу</button></div></section>
      <aside class="info"><h2>${n.name}<em>${n.he}</em></h2><p class="place">${n.place}, ${n.open?`проложена`:`открыта`} в ${n.opened}</p><div class="facts num"><div><b>${Math.round(r.length)} м</b><span>${t7(n,r)}</span></div><div><b>${Math.round(r.max-r.min)} м</b><span>перепад</span></div><div><b>${Math.round(r.min)}…${Math.round(r.max)}</b><span>высота, м</span></div><div><b>${o?wv(o.time):`–`}</b><span>твой рекорд</span></div></div>${e5(r)}</aside>`;let l=this.el.querySelector(`.body`),u=l.querySelector(`.card[aria-pressed="true"]`);if(!e)l.scrollTop=i;else if(u){let e=l.getBoundingClientRect(),t=u.getBoundingClientRect();t.bottom>e.bottom&&(l.scrollTop+=t.bottom-e.bottom+14)}s?.k&&this.el.querySelector(`[data-k="${s.k}"][data-v="${s.v}"]`)?.focus({preventScroll:!0})}};function i7(e,t){let n={gt:`M5 47Q6 38 16 36L34 33Q46 21 62 20Q78 21 88 32L98 33L99 47L95 50L10 50Z`,cup:`M7 48Q7 38 14 36L27 33Q36 19 48 18L82 18Q91 22 95 33L97 47L93 50L11 50Z`,roadster:`M6 48Q7 39 16 37L38 34L40 34L48 25L50 25L45 34L66 34Q70 28 74 33L92 35Q98 38 97 47L93 50L10 50Z`,gt3r:`M5 47Q5 39 11 34Q17 31 27 32L35 31Q44 20 56 19Q68 19 80 27Q92 33 97 36L99 47L95 50L10 50Z`,mx:`M6 48Q7 39 16 36L38 34L40 34L49 24L51 24L46 34L92 34Q98 38 97 47L93 50L10 50Z`,clio:`M7 48Q5 37 12 34L27 31Q36 19 48 18L78 19Q90 23 95 32L97 47L93 50L11 50Z`,p206:`M9 48Q9 41 17 36L28 31Q36 17 49 16L78 17Q90 21 93 33L95 47L91 50L12 50Z`,brz:`M5 48Q6 39 15 36L33 33Q46 21 60 20Q74 21 86 31L97 32L98 46L94 50L10 50Z`}[e.id],r={gt:`M41 32Q50 24 61 24Q72 25 80 32Z`,cup:`M34 32Q41 22 49 22L80 22Q86 25 88 32Z`,roadster:``,gt3r:`M39 31Q47 23 56 22Q66 22 77 29Z`,mx:``,clio:`M34 31Q41 22 49 22L75 22Q82 25 85 30Z`,p206:`M34 31Q41 20 50 20L76 20Q83 24 86 31Z`,brz:`M40 32Q49 24 60 24Q70 25 78 32Z`}[e.id];return`<svg viewBox="0 0 104 76" aria-hidden="true"><path d="${n}" fill="${t}" stroke="#10212e" stroke-width="1.6"/>${r?`<path d="${r}" fill="#10212e"/>`:``}${e.id.startsWith(`gt`)?`<path d="M88 22h13v3H88zM93 25h2v9h-2z" fill="#10212e"/>`:e.id===`clio`?`<path d="M80 16h15v3H80z" fill="#10212e"/>`:e.id===`mx`?`<path d="M50 25L70 24L74 34M70 24L84 34" fill="none" stroke="#10212e" stroke-width="2"/>`:``}<g fill="#10212e"><circle cx="${e.id,24}" cy="49" r="9"/><circle cx="81" cy="49" r="9"/></g><g fill="#e4d8bf"><circle cx="24" cy="49" r="4.4"/><circle cx="81" cy="49" r="4.4"/></g></svg>`}var a7=document.getElementById(`ui`),Q=yx.settings;document.documentElement.classList.toggle(`is-touch`,p8());var o7=e=>{let t=document.createElement(`template`);return t.innerHTML=e.trim(),t.content.firstChild},s7=o7(`<div class="load"><b>MIDBAR<i> GP</i></b><div class="bar"><i></i></div><span role="status">Загрузка</span></div>`),c7=o7(`<div class="rotate"><svg viewBox="0 0 24 24"><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M3 9a9 9 0 0 0 2 9M21 15a9 9 0 0 0-2-9"/></svg>Поверни телефон<br>горизонтально</div>`);a7.append(s7,c7);var l7=(e,t)=>{s7.querySelector(`.bar i`).style.transform=`scaleX(${e})`,s7.querySelector(`span`).textContent=t},u7=e=>{console.error(e),s7.className=`load`,s7.innerHTML=`<b>Не вышло</b><span>${/webgl/i.test(e?.message||``)?`Браузер не дал доступ к 3D-графике (WebGL). Обнови браузер или включи аппаратное ускорение.`:`Не удалось загрузить трассу. Проверь соединение и попробуй ещё раз.`}</span><button class="btn" style="max-width:280px">Повторить</button>`,s7.querySelector(`button`).onclick=()=>location.reload()},d7={prev:null},f7=()=>p5.pre+n7(Q),p7=null,$,m7,h7,g7,_7=new ox,v7,y7=`load`,b7=null,x7=null,S7=null,C7=!1,w7=0;addEventListener(`beforeinstallprompt`,e=>{e.preventDefault(),S7=e,y7===`menu`&&m7.render()});var T7=()=>({track:Q.track,layout:Q.layout,reverse:Q.reverse,time:Q.time});async function E7(){if($.loading)C7=!0;else{s7.classList.add(`soft`),s7.classList.remove(`off`),l7(.02,`Загрузка трассы`);try{do C7=!1,await $.loadTrack(T7(),l7);while(C7)}catch(e){return u7(e)}y7===`menu`&&$.showroom(Q.car,Q.colors[Q.car]||l2[Q.car].color),e9(),requestAnimationFrame(()=>requestAnimationFrame(()=>s7.classList.add(`off`)))}}function e9(){let e=document.querySelector(`.panel`)?.getBoundingClientRect(),t=$.rig.orbit;if(!e||!e.width){t.shift=null;return}let n=innerWidth,r=innerHeight;t.shift=e.width>n*.9?[0,(r-e.top)/r/2-.035]:[-(e.right/n)/2,r>700?.06:.04];let i=e.width>n*.9?n/e.top:(n-e.right)/r;t.r=Math.min(14,Math.max(6.2,8.6/i))*(e.width>n*.9?r/e.top*.74:1)}async function t9(){y7=`menu`,x7?.remove(),x7=null,document.body.classList.remove(`driving`),h7.hide(),g7.hide(),v7.enabled=!1,_7.fade(0),_7.stop(),m7.show(!0),$.showKey=null,await E7(),i9(!1)}async function n9(){if(_7.init().then(()=>y7===`drive`&&_7.start($.session)).catch(()=>{}),_7.volume(Q.vol),p8()){Q.touch===`tilt`&&!await v7.enableTilt()&&(Q.touch=`buttons`,yx.save());try{await document.documentElement.requestFullscreen?.({navigationUI:`hide`}),await screen.orientation?.lock?.(`landscape`)}catch{}}for(;$.loading;)await new Promise(e=>setTimeout(e,60));x7?.remove(),x7=null,w7=0,$.track.open&&Q.mode===`race`&&(Q.mode=`time`),d7.prev=yx.best[f7()]?.time??null,p7=null,b7={car:Q.car,mode:Q.mode,laps:Q[e7($.track.length)],opponents:Q.opponents,diff:Q.diff,assist:{...Q.assist},color:Q.colors[Q.car]||l2[Q.car].color,line:Q.line,cam:Q.cam,seed:Math.floor(Math.random()*1e6)};let e=$.start(b7);if($.showGhost=Q.ghost,v7.reset(),v7.help=Q.help,v7.enabled=!0,m7.show(!1),h7.start(e,$.track,b7),document.body.classList.add(`driving`),p8()&&g7.show(Q.touch,!Q.assist.auto),y7=`drive`,_7.start(e),b7.mode===`time`){let t=await Promise.race([p5.ghost(n7(Q),$.track),new Promise(e=>setTimeout(e,2500))])||await Sx(f7());t&&$.session===e&&e.timers[0].lap===0&&e.setGhost(t)}yx.seen.help||(h7.help(p8()?`Газ и тормоз справа, руль слева. Штрихи на асфальте подсказывают: на зелёных газ, на красных тормоз.`:`Газ и руль: стрелки или WASD. Тормоз: пробел или ↓. Ручник: левый ⌘. Камера: C. Вернуться на трассу: R. Пауза: Esc.<br>Штрихи на асфальте подсказывают: на зелёных газ, на красных тормоз.`,11e3),yx.seen.help=1,yx.save()),i9(!0)}var r9=null;async function i9(e){try{e?r9=await navigator.wakeLock?.request(`screen`):(r9?.release(),r9=null)}catch{}}function a9(e){y7===(e?`drive`:`pause`)&&(e?(y7=`pause`,$.paused=!0,_7.fade(0),v7.enabled=!1,x7=c9()):(x7?.remove(),x7=null,y7=`drive`,$.paused=!1,_7.fade(1),v7.reset(),v7.enabled=!0))}var o9=(e,t)=>{let n=o7(`<div class="over"><div class="sheet" role="dialog" aria-modal="true">${e}</div></div>`);return n.addEventListener(`click`,e=>{let n=e.target.closest(`button`);n&&(_7.cue(`ui`),t(n.dataset,n))}),a7.append(n),n.querySelector(`.btn`)?.focus({preventScroll:!0}),n};function s9(e){let t=e.timers[0].laps;if(!t.length)return``;let n=Math.min(...t.filter(e=>e.valid).map(e=>e.time));return`<table class="res num"><tr><th>Круг</th><th>С1</th><th>С2</th><th>С3</th><th>Время</th></tr>${t.slice(-6).map((e,r)=>`<tr class="${e.time===n?`best`:``} ${e.valid?``:`inv`}"><td>${Math.max(0,t.length-6)+r+1}</td>${e.sec.map(e=>`<td>${e?e.toFixed(2):`–`}</td>`).join(``)}<td>${wv(e.time)}${e.valid?``:` ✕`}</td></tr>`).join(``)}</table>`}function c9(){let e=$.session;return o9(`<h2>Пауза</h2><p class="sub">${$.track.data.name}, ${S5[b7.mode][0].toLowerCase()}</p>${b7.mode===`free`?``:s9(e)}<h3>Камера</h3><div class="chips">${b3.map(e=>`<button class="chip" data-cam="${e.id}" aria-pressed="${e.id===$.camId}">${e.name}</button>`).join(``)}</div><div class="row" style="margin-top:18px;grid-template-columns:1fr"><button class="btn" data-a="resume">Продолжить</button></div><div class="row"><button class="btn alt" data-a="restart">Заново</button><button class="btn alt" data-a="menu">В меню</button></div>`,(e,t)=>{e.cam&&($.setCam(e.cam),Q.cam=e.cam,yx.save(),t.parentNode.querySelectorAll(`.chip`).forEach(e=>e.setAttribute(`aria-pressed`,e===t))),e.a===`resume`&&a9(!1),e.a===`restart`&&n9(),e.a===`menu`&&t9()})}function l9(){let e=$.session.timers[0].laps.at(-1),t=yx.best[f7()],n=d7.prev,r=n?e.time-n:null,i=e.valid?r==null?`Первый зачётный заезд`:r<0?`Новый рекорд, быстрее на ${(-r).toFixed(3).replace(`.`,`,`)} с`:`До рекорда ${r.toFixed(3).replace(`.`,`,`)} с`:`Заезд не засчитан: машина была за пределами дороги`;x7=o9(`<h2 class="num">${wv(e.time)}</h2><p class="sub">${i}</p><p class="rank" role="status">${p7||``}</p><table class="res num"><tr><th>Участок 1</th><th>Участок 2</th><th>Участок 3</th><th>Рекорд</th></tr><tr class="me">${e.sec.map(e=>`<td>${e?e.toFixed(2):`–`}</td>`).join(``)}<td>${t?wv(t.time):`–`}</td></tr></table><div class="row"><button class="btn" data-a="again">Ещё раз</button><button class="btn alt" data-a="menu" style="min-height:58px">В меню</button></div>`,e=>e.a===`again`?n9():t9())}function u9(){if(y7!==`drive`)return;if(y7=`result`,v7.enabled=!1,g7.hide(),$.track.open)return l9();let e=$.session,t=e.timers,n=e.position,r=t[e.order[0]].total??e.time,i=(n,i)=>{let a=t[n];return`<tr class="${n?``:`me`}"><td>${i+1}</td><td>${e.meta[n].name}</td><td>${wv(a.best)}</td><td>${a.finished?i?`+`+(a.total-r).toFixed(3):wv(a.total):`едет`}</td></tr>`};x7=o9(`<h2>${n===1?`Победа!`:`Финиш, ${n}-е место`}</h2><p class="sub">${$.track.data.name}, ${b7.laps} ${vv(b7.laps)}</p><table class="res num"></table><div class="row"><button class="btn" data-a="again">Ещё раз</button><button class="btn alt" data-a="menu" style="min-height:58px">В меню</button></div>`,e=>e.a===`again`?n9():t9());let a=()=>{x7&&y7===`result`&&(x7.querySelector(`.res`).innerHTML=`<tr><th></th><th>Гонщик</th><th>Лучший круг</th><th>Итог</th></tr>${e.order.map(i).join(``)}`,t.some(e=>!e.finished)&&setTimeout(a,700))};a()}function d9(e){if(e===`pause`)return a9(y7===`drive`);if(e===`mute`)return Q.vol=Q.vol?0:.8,yx.save(),_7.volume(Q.vol);if(y7!==`drive`)return;let t=$.session.player;e===`up`&&(t.controls.up=!0),e===`down`&&(t.controls.down=!0),e===`recover`&&($.session.recover(),$.rig.reset=!0),e===`restart`&&n9(),e===`cam`&&(Q.cam=$.nextCam(),yx.save(),h7.toast(b3.find(e=>e.id===Q.cam).name,``,``,800)),e===`hud`&&h7.el.classList.toggle(`bare`),e===`line`&&(Q.line=!Q.line,yx.save(),$.world.setLine(Q.line,t.spec)),e===`ghost`&&(Q.ghost=!Q.ghost,yx.save(),$.showGhost=Q.ghost)}async function f9(e,t){let n=n7(Q),r=f7(),i=await Sx(r);if(i&&i.time<=t.time)return;if(await xx(r,t),!p5.me){yx.seen.rate||(yx.seen.rate=1,yx.save(),setTimeout(()=>y7===`drive`&&h7.toast(`Есть рейтинг игроков`,`вход через Telegram в меню`,``,3200),3600));return}let a=(await p5.sync())[n];if(!a||$.session!==e)return;p7=a.ok?`В рейтинге: ${a.pos}-е место из ${a.total}`:`Сервер не принял это время в рейтинг`;let o=x7?.querySelector(`.rank`);o?o.textContent=p7:y7===`drive`&&a.ok&&!$.track.open&&setTimeout(()=>y7===`drive`&&$.session===e&&h7.toast(`Рейтинг`,`${a.pos}-е место из ${a.total}`,`good`,2600),2600)}function p9(e,t){if(h7.event(e,t),e.type===`light`&&_7.cue(`light`),e.type===`go`&&_7.cue(`go`),e.type===`invalid`&&b7.mode!==`free`&&_7.cue(`bad`),e.type===`lap`&&b7.mode!==`free`&&_7.cue(e.best?`best`:`lap`),e.type===`lap`&&e.valid&&b7.mode!==`free`){let t=f7(),n=yx.best[t];(!n||e.time<n.time)&&(yx.best[t]={time:e.time,date:new Date().toISOString().slice(0,10)},yx.save())}if(e.type===`ghost`&&b7.mode===`time`&&f9(t,{...e.ghost,assist:b7.assist}),e.type===`finish`&&e.car===0){let e=t.position,n=t.timers[0].laps.at(-1);$.track.open?h7.toast(`Финиш!`,wv(n.time),n.valid?`good`:`bad`,2400):h7.toast(`Финиш!`,`${e}-е место`,e===1?`good`:``,2400),_7.cue(`best`),t.drivers[0]=new w8(t.player,$.track,{skill:.8,seed:5}),t.player.assist.auto=!0,$.setCam(`tv`),w7=2.6}}async function m9(){y7=`menu`,await E7()}function h9(e){y7===`pause`&&v7.pad()?.fired.forEach(d9);let t=p8()&&innerHeight>innerWidth&&y7===`drive`;t!==$.turned&&($.turned=t,$.paused=t||y7===`pause`,_7.fade(+(!t&&y7===`drive`)));let n=y7===`pause`||t?0:e;$.frame(n),(y7===`drive`||y7===`result`)&&(h7.update(e,$.rig.mode),_7.update($.session,$.rig.cam,$.rig.mode),w7>0&&(w7-=e)<=0&&u9())}(async function(){try{l7(.02,`Трассы`);let e=Object.fromEntries((await Promise.all(Cx.map(Tx))).map(e=>[e.id,e]));e[Q.track]?.layouts[Q.layout]||(Q.track=e[Q.track]?Q.track:`motorcity`,Q.layout=e[Q.track].first),$=new ix(document.getElementById(`gl`),Q.quality),v7=new lx(d9),h7=new px(a7,{act:d9,touch:p8}),g7=new hx(a7,v7,d9),m7=new r7(a7,e,{go:n9,ui:()=>_7.cue(`ui`),volume:e=>_7.volume(e),quality:()=>location.reload(),world:E7,car:()=>{$.showroom(Q.car,Q.colors[Q.car]||l2[Q.car].color),e9()},touch:()=>{},canInstall:()=>!!S7,install:async()=>{S7?.prompt(),await S7?.userChoice,S7=null,m7.render()}}),a7.append(s7,c7),$.onEvent=p9,$.control=(e,t)=>{$.session.timers[0].finished||(v7.update(e,t),$.rig.back=!!v7.look)},$.drawDash=(e,t)=>{$.rig.mode===`cockpit`&&mx(e,t,performance.now())},p5.change=()=>y7===`menu`&&m7.render();let t=await p5.finish();t?m7.back(t):p5.refresh(),await m9()}catch(e){return u7(e)}addEventListener(`resize`,()=>y7===`menu`&&e9()),document.addEventListener(`visibilitychange`,()=>{document.hidden?a9(!0):y7===`drive`&&i9(!0)});let e=performance.now(),t=n=>{requestAnimationFrame(t);let r=Math.min(.25,(n-e)/1e3);e=n,window.gpHold||h9(r)};requestAnimationFrame(t)})(),`serviceWorker`in navigator&&addEventListener(`load`,()=>navigator.serviceWorker.register(`./sw.js`).catch(()=>{}));