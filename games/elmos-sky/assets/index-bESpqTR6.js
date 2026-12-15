(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,k=1030,A=1031,ee=1033,j=33776,M=33777,N=33778,te=33779,P=35840,ne=35841,re=35842,ie=35843,ae=36196,oe=37492,se=37496,ce=37488,F=37489,le=37490,ue=37491,de=37808,fe=37809,pe=37810,me=37811,he=37812,ge=37813,_e=37814,ve=37815,ye=37816,be=37817,xe=37818,Se=37819,Ce=37820,we=37821,Te=36492,Ee=36494,De=36495,Oe=36283,ke=36284,Ae=36285,je=36286,Me=2300,Ne=2301,I=2302,Pe=2303,Fe=2400,Ie=2401,L=2402,Le=3200,Re=`srgb`,ze=`srgb-linear`,Be=`linear`,Ve=`srgb`,He=7680,Ue=35044,We=2e3;function Ge(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ke(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function qe(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Je(){let e=qe(`canvas`);return e.style.display=`block`,e}var Ye={};function Xe(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Ze(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function Qe(...e){e=Ze(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function $e(...e){e=Ze(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function et(...e){let t=e.join(` `);t in Ye||(Ye[t]=!0,Qe(...e))}function tt(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var nt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},rt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},it=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),at=Math.PI/180,ot=180/Math.PI;function st(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(it[e&255]+it[e>>8&255]+it[e>>16&255]+it[e>>24&255]+`-`+it[t&255]+it[t>>8&255]+`-`+it[t>>16&15|64]+it[t>>24&255]+`-`+it[n&63|128]+it[n>>8&255]+`-`+it[n>>16&255]+it[n>>24&255]+it[r&255]+it[r>>8&255]+it[r>>16&255]+it[r>>24&255]).toLowerCase()}function ct(e,t,n){return Math.max(t,Math.min(n,e))}function lt(e,t){return(e%t+t)%t}function ut(e,t,n){return(1-n)*e+n*t}function dt(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function ft(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function pt(e,t){if(t.constructor===Float32Array)return e;let n=ft(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function mt(e,t){if(t.constructor===Float32Array)return e;let n=ft(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var R=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ht=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:Qe(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_t.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_t.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return gt.copy(this).projectOnVector(e),this.sub(gt)}reflect(e){return this.sub(gt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gt=new z,_t=new ht,vt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return et(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(yt.makeScale(e,t)),this}rotate(e){return et(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(yt.makeRotation(-e)),this}translate(e,t){return et(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(yt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},yt=new vt,bt=new vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xt=new vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function St(){let e={enabled:!0,workingColorSpace:ze,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=wt(e.r),e.g=wt(e.g),e.b=wt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Tt(e.r),e.g=Tt(e.g),e.b=Tt(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Be:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ze]:{primaries:t,whitePoint:r,transfer:Be,toXYZ:bt,fromXYZ:xt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Re},outputColorSpaceConfig:{drawingBufferColorSpace:Re}},[Re]:{primaries:t,whitePoint:r,transfer:Ve,toXYZ:bt,fromXYZ:xt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Re}}}),e}var Ct=St();function wt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Tt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Et,Dt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Et===void 0&&(Et=qe(`canvas`)),Et.width=e.width,Et.height=e.height;let t=Et.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Et}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=qe(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=wt(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(wt(t[e]/255)*255):t[e]=wt(t[e]);return{data:t,width:e.width,height:e.height}}return Qe(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Ot=0,kt=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ot++}),this.uuid=st(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(At(r[t].image)):e.push(At(r[t]))}else e=At(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function At(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Dt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Qe(`Texture: Unable to serialize Texture.`),{})}var jt=0,Mt=new z,Nt=class r extends rt{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,s=o,u=c,d=w,f=l,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jt++}),this.uuid=st(),this.name=``,this.source=new kt(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new R(0,0),this.repeat=new R(1,1),this.center=new R(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new vt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Mt).x}get height(){return this.source.getSize(Mt).y}get depth(){return this.source.getSize(Mt).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?Qe(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Nt.DEFAULT_IMAGE=null,Nt.DEFAULT_MAPPING=300,Nt.DEFAULT_ANISOTROPY=1;var Pt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ft=class extends rt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Pt(0,0,e,t),this.scissorTest=!1,this.viewport=new Pt(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Nt({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new kt(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},It=class extends Ft{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Lt=class extends Nt{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Rt=class extends Nt{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},zt=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Bt.setFromMatrixColumn(e,0).length(),i=1/Bt.setFromMatrixColumn(e,1).length(),a=1/Bt.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ht,e,Ut)}lookAt(e,t,n){let r=this.elements;return Kt.subVectors(e,t),Kt.lengthSq()===0&&(Kt.z=1),Kt.normalize(),Wt.crossVectors(n,Kt),Wt.lengthSq()===0&&(Math.abs(n.z)===1?Kt.x+=1e-4:Kt.z+=1e-4,Kt.normalize(),Wt.crossVectors(n,Kt)),Wt.normalize(),Gt.crossVectors(Kt,Wt),r[0]=Wt.x,r[4]=Gt.x,r[8]=Kt.x,r[1]=Wt.y,r[5]=Gt.y,r[9]=Kt.y,r[2]=Wt.z,r[6]=Gt.z,r[10]=Kt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],j=r[14],M=r[3],N=r[7],te=r[11],P=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*N,i[8]=a*C+o*D+s*ee+c*te,i[12]=a*w+o*O+s*j+c*P,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*N,i[9]=l*C+u*D+d*ee+f*te,i[13]=l*w+u*O+d*j+f*P,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*N,i[10]=p*C+m*D+h*ee+g*te,i[14]=p*w+m*O+h*j+g*P,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*N,i[11]=_*C+v*D+y*ee+b*te,i[15]=_*w+v*O+y*j+b*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Bt.set(r[0],r[1],r[2]).length(),o=Bt.set(r[4],r[5],r[6]).length(),s=Bt.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Vt.copy(this);let c=1/a,l=1/o,u=1/s;return Vt.elements[0]*=c,Vt.elements[1]*=c,Vt.elements[2]*=c,Vt.elements[4]*=l,Vt.elements[5]*=l,Vt.elements[6]*=l,Vt.elements[8]*=u,Vt.elements[9]*=u,Vt.elements[10]*=u,t.setFromRotationMatrix(Vt),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=We,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=We,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Bt=new z,Vt=new zt,Ht=new z(0,0,0),Ut=new z(1,1,1),Wt=new z,Gt=new z,Kt=new z,qt=new zt,Jt=new ht,Yt=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-ct(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(ct(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-ct(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(ct(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:Qe(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return qt.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qt,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Jt.setFromEuler(this),this.setFromQuaternion(Jt,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yt.DEFAULT_ORDER=`XYZ`;var Xt=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Zt=0,Qt=new z,$t=new ht,en=new zt,tn=new z,nn=new z,rn=new z,an=new ht,on=new z(1,0,0),sn=new z(0,1,0),cn=new z(0,0,1),ln={type:`added`},un={type:`removed`},dn={type:`childadded`,child:null},fn={type:`childremoved`,child:null},pn=class e extends rt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zt++}),this.uuid=st(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new z,n=new Yt,r=new ht,i=new z(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new zt},normalMatrix:{value:new vt}}),this.matrix=new zt,this.matrixWorld=new zt,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xt,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $t.setFromAxisAngle(e,t),this.quaternion.multiply($t),this}rotateOnWorldAxis(e,t){return $t.setFromAxisAngle(e,t),this.quaternion.premultiply($t),this}rotateX(e){return this.rotateOnAxis(on,e)}rotateY(e){return this.rotateOnAxis(sn,e)}rotateZ(e){return this.rotateOnAxis(cn,e)}translateOnAxis(e,t){return Qt.copy(e).applyQuaternion(this.quaternion),this.position.add(Qt.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(on,e)}translateY(e){return this.translateOnAxis(sn,e)}translateZ(e){return this.translateOnAxis(cn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(en.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?tn.copy(e):tn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),nn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?en.lookAt(nn,tn,this.up):en.lookAt(tn,nn,this.up),this.quaternion.setFromRotationMatrix(en),r&&(en.extractRotation(r.matrixWorld),$t.setFromRotationMatrix(en),this.quaternion.premultiply($t.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?($e(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ln),dn.child=e,this.dispatchEvent(dn),dn.child=null):$e(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(un),fn.child=e,this.dispatchEvent(fn),fn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),en.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),en.multiply(e.parent.matrixWorld)),e.applyMatrix4(en),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ln),dn.child=e,this.dispatchEvent(dn),dn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nn,e,rn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nn,an,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};pn.DEFAULT_UP=new z(0,1,0),pn.DEFAULT_MATRIX_AUTO_UPDATE=!0,pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var B=class extends pn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},mn={type:`move`},hn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new B,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new B,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new B,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(mn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new B;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},gn={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},_n={h:0,s:0,l:0},vn={h:0,s:0,l:0};function yn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var V=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Re){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ct.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Ct.workingColorSpace){if(e=lt(e,1),t=ct(t,0,1),n=ct(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=yn(i,r,e+1/3),this.g=yn(i,r,e),this.b=yn(i,r,e-1/3)}return Ct.colorSpaceToWorking(this,r),this}setStyle(e,t=Re){function n(t){t!==void 0&&parseFloat(t)<1&&Qe(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:Qe(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);Qe(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Re){let n=gn[e.toLowerCase()];return n===void 0?Qe(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wt(e.r),this.g=wt(e.g),this.b=wt(e.b),this}copyLinearToSRGB(e){return this.r=Tt(e.r),this.g=Tt(e.g),this.b=Tt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Re){return Ct.workingToColorSpace(bn.copy(this),e),Math.round(ct(bn.r*255,0,255))*65536+Math.round(ct(bn.g*255,0,255))*256+Math.round(ct(bn.b*255,0,255))}getHexString(e=Re){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ct.workingColorSpace){Ct.workingToColorSpace(bn.copy(this),t);let n=bn.r,r=bn.g,i=bn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Ct.workingColorSpace){return Ct.workingToColorSpace(bn.copy(this),t),e.r=bn.r,e.g=bn.g,e.b=bn.b,e}getStyle(e=Re){Ct.workingToColorSpace(bn.copy(this),e);let t=bn.r,n=bn.g,r=bn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(_n),this.setHSL(_n.h+e,_n.s+t,_n.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(_n),e.getHSL(vn);let n=ut(_n.h,vn.h,t),r=ut(_n.s,vn.s,t),i=ut(_n.l,vn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new V;V.NAMES=gn;var xn=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new V(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Sn=class extends pn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yt,this.environmentIntensity=1,this.environmentRotation=new Yt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Cn=new z,wn=new z,Tn=new z,En=new z,Dn=new z,On=new z,kn=new z,An=new z,jn=new z,Mn=new z,Nn=new Pt,Pn=new Pt,Fn=new Pt,In=class e{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Cn.subVectors(e,t),r.cross(Cn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Cn.subVectors(r,t),wn.subVectors(n,t),Tn.subVectors(e,t);let a=Cn.dot(Cn),o=Cn.dot(wn),s=Cn.dot(Tn),c=wn.dot(wn),l=wn.dot(Tn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,En)!==null&&En.x>=0&&En.y>=0&&En.x+En.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,En)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,En.x),s.addScaledVector(a,En.y),s.addScaledVector(o,En.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Nn.setScalar(0),Pn.setScalar(0),Fn.setScalar(0),Nn.fromBufferAttribute(e,t),Pn.fromBufferAttribute(e,n),Fn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Nn,i.x),a.addScaledVector(Pn,i.y),a.addScaledVector(Fn,i.z),a}static isFrontFacing(e,t,n,r){return Cn.subVectors(n,t),wn.subVectors(e,t),Cn.cross(wn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Cn.subVectors(this.c,this.b),wn.subVectors(this.a,this.b),Cn.cross(wn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Dn.subVectors(r,n),On.subVectors(i,n),An.subVectors(e,n);let s=Dn.dot(An),c=On.dot(An);if(s<=0&&c<=0)return t.copy(n);jn.subVectors(e,r);let l=Dn.dot(jn),u=On.dot(jn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Dn,a);Mn.subVectors(e,i);let f=Dn.dot(Mn),p=On.dot(Mn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(On,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return kn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(kn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Dn,a).addScaledVector(On,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ln=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,zn):zn.fromBufferAttribute(r,t),zn.applyMatrix4(e.matrixWorld),this.expandByPoint(zn);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Bn.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Bn.copy(e.boundingBox)),Bn.applyMatrix4(e.matrixWorld),this.union(Bn)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,zn),zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qn),Jn.subVectors(this.max,qn),Vn.subVectors(e.a,qn),Hn.subVectors(e.b,qn),Un.subVectors(e.c,qn),Wn.subVectors(Hn,Vn),Gn.subVectors(Un,Hn),Kn.subVectors(Vn,Un);let t=[0,-Wn.z,Wn.y,0,-Gn.z,Gn.y,0,-Kn.z,Kn.y,Wn.z,0,-Wn.x,Gn.z,0,-Gn.x,Kn.z,0,-Kn.x,-Wn.y,Wn.x,0,-Gn.y,Gn.x,0,-Kn.y,Kn.x,0];return!Zn(t,Vn,Hn,Un,Jn)||(t=[1,0,0,0,1,0,0,0,1],!Zn(t,Vn,Hn,Un,Jn))?!1:(Yn.crossVectors(Wn,Gn),t=[Yn.x,Yn.y,Yn.z],Zn(t,Vn,Hn,Un,Jn))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Rn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Rn=[new z,new z,new z,new z,new z,new z,new z,new z],zn=new z,Bn=new Ln,Vn=new z,Hn=new z,Un=new z,Wn=new z,Gn=new z,Kn=new z,qn=new z,Jn=new z,Yn=new z,Xn=new z;function Zn(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Xn.fromArray(e,a);let o=i.x*Math.abs(Xn.x)+i.y*Math.abs(Xn.y)+i.z*Math.abs(Xn.z),s=t.dot(Xn),c=n.dot(Xn),l=r.dot(Xn);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Qn=new z,$n=new R,er=0,tr=class extends rt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:er++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Ue,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:ft(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)$n.fromBufferAttribute(this,t),$n.applyMatrix3(e),this.setXY(t,$n.x,$n.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Qn.fromBufferAttribute(this,t),Qn.applyMatrix3(e),this.setXYZ(t,Qn.x,Qn.y,Qn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Qn.fromBufferAttribute(this,t),Qn.applyMatrix4(e),this.setXYZ(t,Qn.x,Qn.y,Qn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qn.fromBufferAttribute(this,t),Qn.applyNormalMatrix(e),this.setXYZ(t,Qn.x,Qn.y,Qn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qn.fromBufferAttribute(this,t),Qn.transformDirection(e),this.setXYZ(t,Qn.x,Qn.y,Qn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?pt(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?mt(e,this.array):Math.round(e*t)}},nr=class extends tr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},rr=class extends tr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ir=class extends tr{constructor(e,t,n){super(new Float32Array(e),t,n)}},ar=new Ln,or=new z,sr=new z,cr=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ar.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;or.subVectors(e,this.center);let t=or.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(or,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(sr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(or.copy(e.center).add(sr)),this.expandByPoint(or.copy(e.center).sub(sr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},lr=0,ur=new zt,dr=new pn,fr=new z,pr=new Ln,mr=new Ln,hr=new z,gr=class e extends rt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lr++}),this.uuid=st(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Ge(e)?rr:nr)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new vt().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ur.makeRotationFromQuaternion(e),this.applyMatrix4(ur),this}rotateX(e){return ur.makeRotationX(e),this.applyMatrix4(ur),this}rotateY(e){return ur.makeRotationY(e),this.applyMatrix4(ur),this}rotateZ(e){return ur.makeRotationZ(e),this.applyMatrix4(ur),this}translate(e,t,n){return ur.makeTranslation(e,t,n),this.applyMatrix4(ur),this}scale(e,t,n){return ur.makeScale(e,t,n),this.applyMatrix4(ur),this}lookAt(e){return dr.lookAt(e),dr.updateMatrix(),this.applyMatrix4(dr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fr).negate(),this.translate(fr.x,fr.y,fr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new ir(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&Qe(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)$e(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];pr.setFromBufferAttribute(n),this.morphTargetsRelative?(hr.addVectors(this.boundingBox.min,pr.min),this.boundingBox.expandByPoint(hr),hr.addVectors(this.boundingBox.max,pr.max),this.boundingBox.expandByPoint(hr)):(this.boundingBox.expandByPoint(pr.min),this.boundingBox.expandByPoint(pr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$e(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)$e(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new z,1/0);else if(e){let n=this.boundingSphere.center;if(pr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];mr.setFromBufferAttribute(n),this.morphTargetsRelative?(hr.addVectors(pr.min,mr.min),pr.expandByPoint(hr),hr.addVectors(pr.max,mr.max),pr.expandByPoint(hr)):(pr.expandByPoint(mr.min),pr.expandByPoint(mr.max))}pr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)hr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(hr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)hr.fromBufferAttribute(a,t),o&&(fr.fromBufferAttribute(e,t),hr.add(fr)),r=Math.max(r,n.distanceToSquared(hr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&$e(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){$e(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new tr(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new z,s[e]=new z;let l=new z,u=new z,d=new z,f=new R,p=new R,m=new R,h=new z,g=new z;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new z,b=new z,x=new z,S=new z;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new tr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new z,i=new z,a=new z,o=new z,s=new z,c=new z,l=new z,u=new z;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)hr.fromBufferAttribute(e,t),hr.normalize(),e.setXYZ(t,hr.x,hr.y,hr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new tr(a,r,i)}if(this.index===null)return Qe(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},_r=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Ue,this.updateRanges=[],this.version=0,this.uuid=st()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=vr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=vr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function vr(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=st()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var yr=new z,br=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:ft(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)yr.fromBufferAttribute(this,t),yr.applyMatrix4(e),this.setXYZ(t,yr.x,yr.y,yr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yr.fromBufferAttribute(this,t),yr.applyNormalMatrix(e),this.setXYZ(t,yr.x,yr.y,yr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yr.fromBufferAttribute(this,t),yr.transformDirection(e),this.setXYZ(t,yr.x,yr.y,yr.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Xe(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new tr(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Xe(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?pt(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?mt(e,this.data.array):Math.round(e*t)}},xr=new z,Sr=new z,Cr=new vt,wr=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=xr.subVectors(n,t).cross(Sr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(xr),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Cr.getNormalMatrix(e),r=this.coplanarPoint(xr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Tr=0,Er=class extends rt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tr++}),this.uuid=st(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new V(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=He,this.stencilZFail=He,this.stencilZPass=He,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Qe(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?Qe(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new V().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new wr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new R().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new R().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Dr=class extends Er{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new V(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Or,kr=new z,Ar=new z,jr=new z,Mr=new R,Nr=new R,Pr=new zt,Fr=new z,Ir=new z,Lr=new z,Rr=new R,zr=new R,Br=new R,Vr=class extends pn{constructor(e=new Dr){if(super(),this.isSprite=!0,this.type=`Sprite`,Or===void 0){Or=new gr;let e=new _r(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);Or.setIndex([0,1,2,0,2,3]),Or.setAttribute(`position`,new br(e,3,0,!1)),Or.setAttribute(`uv`,new br(e,2,3,!1))}this.geometry=Or,this.material=e,this.center=new R(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&$e(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),Ar.setFromMatrixScale(this.matrixWorld),Pr.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),jr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ar.multiplyScalar(-jr.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;Hr(Fr.set(-.5,-.5,0),jr,a,Ar,r,i),Hr(Ir.set(.5,-.5,0),jr,a,Ar,r,i),Hr(Lr.set(.5,.5,0),jr,a,Ar,r,i),Rr.set(0,0),zr.set(1,0),Br.set(1,1);let o=e.ray.intersectTriangle(Fr,Ir,Lr,!1,kr);if(o===null&&(Hr(Ir.set(-.5,.5,0),jr,a,Ar,r,i),zr.set(0,1),o=e.ray.intersectTriangle(Fr,Lr,Ir,!1,kr),o===null))return;let s=e.ray.origin.distanceTo(kr);s<e.near||s>e.far||t.push({distance:s,point:kr.clone(),uv:In.getInterpolation(kr,Fr,Ir,Lr,Rr,zr,Br,new R),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Hr(e,t,n,r,i,a){Mr.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?Nr.copy(Mr):(Nr.x=a*Mr.x-i*Mr.y,Nr.y=i*Mr.x+a*Mr.y),e.copy(t),e.x+=Nr.x,e.y+=Nr.y,e.applyMatrix4(Pr)}var Ur=new z,Wr=new z,Gr=new z,Kr=new z,qr=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ur)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ur.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ur.copy(this.origin).addScaledVector(this.direction,t),Ur.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Wr.copy(e).add(t).multiplyScalar(.5),Gr.copy(t).sub(e).normalize(),Kr.copy(this.origin).sub(Wr);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Gr),o=Kr.dot(this.direction),s=-Kr.dot(Gr),c=Kr.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Wr).addScaledVector(Gr,d),f}intersectSphere(e,t){if(e.radius<0)return null;Ur.subVectors(e.center,this.origin);let n=Ur.dot(this.direction),r=Ur.dot(Ur)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ur)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,ee,j,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,ee=_,j=v):(S=l,C=c,T=f,E=d,O=h,k=m,ee=v,j=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,ee=v,j=g):(S=s,C=l,T=u,E=f,O=p,k=h,ee=g,j=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,ee=g,j=_):(S=c,C=s,T=d,E=u,O=m,k=p,ee=_,j=g)),w===0)return null;let N=S/w,te=C/w,P=1/w,ne=T-N*D,re=E-te*D,ie=O-N*A,ae=k-te*A,oe=ee-N*M,se=j-te*M,ce=oe*ae-se*ie,F=ne*se-re*oe,le=ie*re-ae*ne;if(r){if(ce<0||F<0||le<0)return null}else if((ce<0||F<0||le<0)&&(ce>0||F>0||le>0))return null;let ue=ce+F+le;if(ue===0)return null;let de=P*(ce*D+F*A+le*M);return(ue>0?de<0:de>0)?null:this.at(de/ue,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Jr=class extends Er{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new V(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Yr=new zt,Xr=new qr,Zr=new cr,Qr=new z,$r=new z,ei=new z,ti=new z,ni=new z,ri=new z,ii=new z,ai=new z,H=class extends pn{constructor(e=new gr,t=new Jr){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){ri.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(ni.fromBufferAttribute(s,e),a?ri.addScaledVector(ni,r):ri.addScaledVector(ni.sub(t),r))}t.add(ri)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zr.copy(n.boundingSphere),Zr.applyMatrix4(i),Xr.copy(e.ray).recast(e.near),Zr.containsPoint(Xr.origin)===!1&&(Xr.intersectSphere(Zr,Qr)===null||Xr.origin.distanceToSquared(Qr)>(e.far-e.near)**2)||(Yr.copy(i).invert(),Xr.copy(e.ray).applyMatrix4(Yr),(n.boundingBox===null||Xr.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Xr)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=si(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=si(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=si(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=si(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function oi(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;ai.copy(s),ai.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(ai);return l<n.near||l>n.far?null:{distance:l,point:ai.clone(),object:e}}function si(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,$r),e.getVertexPosition(c,ei),e.getVertexPosition(l,ti);let u=oi(e,t,n,r,$r,ei,ti,ii);if(u){let e=new z;In.getBarycoord(ii,$r,ei,ti,e),i&&(u.uv=In.getInterpolatedAttribute(i,s,c,l,e,new R)),a&&(u.uv1=In.getInterpolatedAttribute(a,s,c,l,e,new R)),o&&(u.normal=In.getInterpolatedAttribute(o,s,c,l,e,new z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new z,materialIndex:0};In.getNormal($r,ei,ti,t.normal),u.face=t,u.barycoord=e}return u}var ci=class extends Nt{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},li=class extends tr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ui=new zt,di=new zt,fi=[],pi=new Ln,mi=new zt,hi=new H,gi=new cr,_i=class extends H{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new li(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,mi)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ln),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ui),pi.copy(e.boundingBox).applyMatrix4(ui),this.boundingBox.union(pi)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new cr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ui),gi.copy(e.boundingSphere).applyMatrix4(ui),this.boundingSphere.union(gi)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(hi.geometry=this.geometry,hi.material=this.material,hi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gi.copy(this.boundingSphere),gi.applyMatrix4(n),e.ray.intersectsSphere(gi)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,ui),di.multiplyMatrices(n,ui),hi.matrixWorld=di,hi.raycast(e,fi);for(let e=0,n=fi.length;e<n;e++){let n=fi[e];n.instanceId=i,n.object=this,t.push(n)}fi.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new li(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ci(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},vi=new cr,yi=new R(.5,.5),bi=new z,xi=class{constructor(e=new wr,t=new wr,n=new wr,r=new wr,i=new wr,a=new wr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=We,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),vi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vi)}intersectsSprite(e){return vi.center.set(0,0,0),vi.radius=.7071067811865476+yi.distanceTo(e.center),vi.applyMatrix4(e.matrixWorld),this.intersectsSphere(vi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(bi.x=r.normal.x>0?e.max.x:e.min.x,bi.y=r.normal.y>0?e.max.y:e.min.y,bi.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(bi)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Si=new zt,Ci=class e{constructor(){this.coordinateSystem=We,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Si.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new xi),n[e].setFromProjectionMatrix(Si,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new xi),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},wi=class extends Er{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new V(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ti=new z,Ei=new z,Di=new zt,Oi=new qr,ki=new cr,Ai=new z,ji=new z,Mi=class extends pn{constructor(e=new gr,t=new wi){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)Ti.fromBufferAttribute(t,e-1),Ei.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=Ti.distanceTo(Ei);e.setAttribute(`lineDistance`,new ir(n,1))}else Qe(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ki.copy(n.boundingSphere),ki.applyMatrix4(r),ki.radius+=i,e.ray.intersectsSphere(ki)===!1)return;Di.copy(r).invert(),Oi.copy(e.ray).applyMatrix4(Di);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=Ni(this,e,Oi,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=Ni(this,e,Oi,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=Ni(this,e,Oi,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=Ni(this,e,Oi,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Ni(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(Ti.fromBufferAttribute(s,i),Ei.fromBufferAttribute(s,a),n.distanceSqToSegment(Ti,Ei,Ai,ji)>r)return;Ai.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Ai);if(!(c<t.near||c>t.far))return{distance:c,point:ji.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var Pi=class extends Er{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new V(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Fi=new zt,Ii=new qr,Li=new cr,Ri=new z,zi=class extends pn{constructor(e=new gr,t=new Pi){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Li.copy(n.boundingSphere),Li.applyMatrix4(r),Li.radius+=i,e.ray.intersectsSphere(Li)===!1)return;Fi.copy(r).invert(),Ii.copy(e.ray).applyMatrix4(Fi);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Ri.fromBufferAttribute(l,n),Bi(Ri,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Ri.fromBufferAttribute(l,a),Bi(Ri,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Bi(e,t,n,r,i,a,o){let s=Ii.distanceSqToPoint(e);if(s<n){let n=new z;Ii.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Vi=class extends Nt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Hi=class extends Nt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ui=class extends Nt{constructor(e,t,n=m,i,a,o,s=r,c=r,l,u=T,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},i,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new kt(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Wi=class extends Ui{constructor(e,t=m,n=301,i,a,o=r,s=r,c,l=T){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Gi=class extends Nt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ki=class e extends gr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new ir(c,3)),this.setAttribute(`normal`,new ir(l,3)),this.setAttribute(`uv`,new ir(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new z;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},qi=class e extends gr{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new z,g=new z;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=.5/r:_===p&&(C=-.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new ir(o,3)),this.setAttribute(`normal`,new ir(s,3)),this.setAttribute(`uv`,new ir(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},U=class e extends gr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new ir(u,3)),this.setAttribute(`normal`,new ir(d,3)),this.setAttribute(`uv`,new ir(f,2));function _(){let a=new z,_=new z,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new R,m=new z,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ji=class e extends U{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Yi=class e extends gr{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new ir(i,3)),this.setAttribute(`normal`,new ir(i.slice(),3)),this.setAttribute(`uv`,new ir(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new z,r=new z,i=new z;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new z;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new z;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new z,t=new z,n=new z,r=new z,o=new R,s=new R,c=new R;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Xi=class e extends Yi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Zi=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qe(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new R:new z);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new z,r=[],i=[],a=[],o=new z,s=new zt;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new z)}i[0]=new z,a[0]=new z;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(ct(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(ct(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Qi=class extends Zi{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new R){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},$i=class extends Qi{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function ea(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var ta=new z,na=new z,ra=new ea,ia=new ea,aa=new ea,oa=class extends Zi{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new z){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(na.subVectors(r[0],r[1]).add(r[0]),c=na);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(ta.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=ta),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),ra.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),ia.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),aa.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(ra.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),ia.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),aa.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(ra.calc(s),ia.calc(s),aa.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new z().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function sa(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function ca(e,t){let n=1-e;return n*n*t}function la(e,t){return 2*(1-e)*e*t}function ua(e,t){return e*e*t}function da(e,t,n,r){return ca(e,t)+la(e,n)+ua(e,r)}function fa(e,t){let n=1-e;return n*n*n*t}function pa(e,t){let n=1-e;return 3*n*n*e*t}function ma(e,t){return 3*(1-e)*e*e*t}function ha(e,t){return e*e*e*t}function ga(e,t,n,r,i){return fa(e,t)+pa(e,n)+ma(e,r)+ha(e,i)}var _a=class extends Zi{constructor(e=new R,t=new R,n=new R,r=new R){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new R){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ga(e,r.x,i.x,a.x,o.x),ga(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},va=class extends Zi{constructor(e=new z,t=new z,n=new z,r=new z){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new z){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ga(e,r.x,i.x,a.x,o.x),ga(e,r.y,i.y,a.y,o.y),ga(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ya=class extends Zi{constructor(e=new R,t=new R){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new R){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ba=class extends Zi{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xa=class extends Zi{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(da(e,r.x,i.x,a.x),da(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sa=class extends Zi{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(da(e,r.x,i.x,a.x),da(e,r.y,i.y,a.y),da(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ca=class extends Zi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new R){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(sa(o,s.x,c.x,l.x,u.x),sa(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new R().fromArray(n))}return this}},wa=Object.freeze({__proto__:null,ArcCurve:$i,CatmullRomCurve3:oa,CubicBezierCurve:_a,CubicBezierCurve3:va,EllipseCurve:Qi,LineCurve:ya,LineCurve3:ba,QuadraticBezierCurve:xa,QuadraticBezierCurve3:Sa,SplineCurve:Ca}),Ta=class extends Zi{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new wa[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new wa[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},Ea=class extends Ta{constructor(e){super(),this.type=`Path`,this.currentPoint=new R,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ya(this.currentPoint.clone(),new R(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new xa(this.currentPoint.clone(),new R(e,t),new R(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new _a(this.currentPoint.clone(),new R(e,t),new R(n,r),new R(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new Ca([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new Qi(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Da=class extends Ea{constructor(e){super(e),this.uuid=st(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new Ea().fromJSON(n))}return this}};function Oa(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=ka(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=Ia(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return ja(a,o,n,s,c,l,0),o}function ka(e,t,n,r,i){let a;if(i===oo(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=ro(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=ro(i/r|0,e[i],e[i+1],a);return a&&Ya(a,a.next)&&(io(a),a=a.next),a}function Aa(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(Ya(n,n.next)||Ja(n.prev,n,n.next)===0)){if(io(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function ja(e,t,n,r,i,a,o){if(!e)return;!o&&a&&Va(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?Na(e,r,i,a):Ma(e))t.push(c.i,e.i,l.i),io(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=Pa(Aa(e),t),ja(e,t,n,r,i,a,2)):o===2&&Fa(e,t,n,r,i,a):ja(Aa(e),t,n,r,i,a,1);break}}}function Ma(e){let t=e.prev,n=e,r=e.next;if(Ja(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&Ka(i,s,a,c,o,l,m.x,m.y)&&Ja(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Na(e,t,n,r){let i=e.prev,a=e,o=e.next;if(Ja(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=Ua(p,m,t,n,r),v=Ua(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Ka(s,u,c,d,l,f,y.x,y.y)&&Ja(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Ka(s,u,c,d,l,f,b.x,b.y)&&Ja(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Ka(s,u,c,d,l,f,y.x,y.y)&&Ja(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Ka(s,u,c,d,l,f,b.x,b.y)&&Ja(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Pa(e,t){let n=e;do{let r=n.prev,i=n.next.next;!Ya(r,i)&&Xa(r,n,n.next,i)&&eo(r,i)&&eo(i,r)&&(t.push(r.i,n.i,i.i),io(n),io(n.next),n=e=i),n=n.next}while(n!==e);return Aa(n)}function Fa(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&qa(o,e)){let s=no(o,e);o=Aa(o,o.next),s=Aa(s,s.next),ja(o,t,n,r,i,a,0),ja(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Ia(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=ka(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Wa(o))}i.sort(La);for(let e=0;e<i.length;e++)n=Ra(i[e],n);return n}function La(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function Ra(e,t){let n=za(e,t);if(!n)return t;let r=no(n,e);return Aa(r,r.next),Aa(n,n.next)}function za(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(Ya(e,n))return n;do{if(Ya(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Ga(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);eo(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&Ba(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function Ba(e,t){return Ja(e.prev,e,t.prev)<0&&Ja(t.next,e,e.next)<0}function Va(e,t,n,r){let i=e;do i.z===0&&(i.z=Ua(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,Ha(i)}function Ha(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function Ua(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function Wa(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Ga(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Ka(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&Ga(e,t,n,r,i,a,o,s)}function qa(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!$a(e,t)&&(eo(e,t)&&eo(t,e)&&to(e,t)&&(Ja(e.prev,e,t.prev)||Ja(e,t.prev,t))||Ya(e,t)&&Ja(e.prev,e,e.next)>0&&Ja(t.prev,t,t.next)>0)}function Ja(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Ya(e,t){return e.x===t.x&&e.y===t.y}function Xa(e,t,n,r){let i=Qa(Ja(e,t,n)),a=Qa(Ja(e,t,r)),o=Qa(Ja(n,r,e)),s=Qa(Ja(n,r,t));return!!(i!==a&&o!==s||i===0&&Za(e,n,t)||a===0&&Za(e,r,t)||o===0&&Za(n,e,r)||s===0&&Za(n,t,r))}function Za(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Qa(e){return e>0?1:e<0?-1:0}function $a(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Xa(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function eo(e,t){return Ja(e.prev,e,e.next)<0?Ja(e,t,e.next)>=0&&Ja(e,e.prev,t)>=0:Ja(e,t,e.prev)<0||Ja(e,e.next,t)<0}function to(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function no(e,t){let n=ao(e.i,e.x,e.y),r=ao(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function ro(e,t,n,r){let i=ao(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function io(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function ao(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function oo(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var so=class{static triangulate(e,t,n=2){return Oa(e,t,n)}},co=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];lo(e),uo(n,e);let a=e.length;t.forEach(lo);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,uo(n,t[e]);let o=so.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function lo(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function uo(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var fo=class e extends gr{constructor(e=new Da([new R(.5,.5),new R(-.5,.5),new R(-.5,-.5),new R(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new ir(r,3)),this.setAttribute(`uv`,new ir(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?po:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new z,b=new z,x=new z}l||(p=0,u=0,d=0,f=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!co.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];co.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||$e(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new R(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new R(r/a,i/a)}let ee=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),ee[e]=A(D[e],D[n],D[r]);let j=[],M,N=ee.concat();for(let e=0,t=E;e<t;e++){let t=w[e];M=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),M[e]=A(t[e],t[r],t[i]);j.push(M),N=N.concat(M)}let te;if(p===0)te=co.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],ee[t],a);oe(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];M=j[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],M[e],a);oe(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}te=co.triangulateShape(e,t)}let P=te.length,ne=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],N[e],ne):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),oe(x.x,x.y,x.z)):oe(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],N[t],ne):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),oe(x.x,x.y,x.z)):oe(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],ee[e],r);oe(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];M=j[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],M[e],r);_?oe(i.x,i.y+g[s-1].y,g[s-1].x+n):oe(i.x,i.y,c+n)}}}re(),ie();function re(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<P;e++){let n=te[e];se(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<P;e++){let n=te[e];se(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<P;e++){let t=te[e];se(t[2],t[1],t[0])}for(let e=0;e<P;e++){let t=te[e];se(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)}function ie(){let e=r.length/3,t=0;ae(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ae(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}function ae(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ce(t+r+n,t+i+n,t+i+a,t+r+a)}}}function oe(e,t,n){a.push(e),a.push(t),a.push(n)}function se(e,t,i){F(e),F(t),F(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);le(o[0]),le(o[1]),le(o[2])}function ce(e,t,i,a){F(e),F(t),F(a),F(t),F(i),F(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);le(s[0]),le(s[1]),le(s[3]),le(s[1]),le(s[2]),le(s[3])}function F(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function le(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return mo(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new wa[i.type]().fromJSON(i)),new e(r,t.options)}},po={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new R(a,o),new R(s,c),new R(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new R(o,1-c),new R(l,1-d),new R(f,1-m),new R(h,1-_)]:[new R(s,1-c),new R(u,1-d),new R(p,1-m),new R(g,1-_)]}};function mo(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var ho=class e extends Yi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},go=class e extends gr{constructor(e=[new R(0,-.5),new R(.5,0),new R(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=ct(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new z,d=new R,f=new z,p=new z,m=new z,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new ir(a,3)),this.setAttribute(`uv`,new ir(o,2)),this.setAttribute(`normal`,new ir(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},_o=class e extends Yi{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},vo=class e extends gr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new ir(p,3)),this.setAttribute(`normal`,new ir(m,3)),this.setAttribute(`uv`,new ir(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},yo=class e extends gr{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new z,p=new R;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new ir(s,3)),this.setAttribute(`normal`,new ir(c,3)),this.setAttribute(`uv`,new ir(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},W=class e extends gr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new z,d=new z,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new ir(p,3)),this.setAttribute(`normal`,new ir(m,3)),this.setAttribute(`uv`,new ir(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},bo=class e extends Yi{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type=`TetrahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},xo=class e extends gr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new z,f=new z,p=new z;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new ir(c,3)),this.setAttribute(`normal`,new ir(l,3)),this.setAttribute(`uv`,new ir(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function So(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(wo(i))i.isRenderTargetTexture?(Qe(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(wo(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Co(e){let t={};for(let n=0;n<e.length;n++){let r=So(e[n]);for(let e in r)t[e]=r[e]}return t}function wo(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function To(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Eo(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ct.workingColorSpace}var Do={clone:So,merge:Co},Oo=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ko=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ao=class extends Er{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Oo,this.fragmentShader=ko,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=So(e.uniforms),this.uniformsGroups=To(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new V().setHex(r.value);break;case`v2`:this.uniforms[n].value=new R().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new z().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Pt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new vt().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new zt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},jo=class extends Ao{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Mo=class extends Er{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:``},this.type=`MeshToonMaterial`,this.color=new V(0xffffff),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new V(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new R(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},No=class extends Er{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Le,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Po=class extends Er{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Fo(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Io(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Lo=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Ro=class extends Lo{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fe,endingEnd:Fe}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ie:i=e,o=2*t-n;break;case L:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Ie:a=e,s=2*n-t;break;case L:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},zo=class extends Lo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Bo=class extends Lo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Vo=class extends Lo{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Wo(n,t,g,y,r);i[p]=Ho(x,o,_,b,m)}return i}};function Ho(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Uo(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Wo(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Ho(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Uo(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Go=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Fo(t,this.TimeBufferType),this.values=Fo(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Fo(e.times,Array),values:Fo(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Io(e.settings)&&(n.settings={inTangents:Fo(e.settings.inTangents,Array),outTangents:Fo(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Bo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new zo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ro(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Vo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Me:t=this.InterpolantFactoryMethodDiscrete;break;case Ne:t=this.InterpolantFactoryMethodLinear;break;case I:t=this.InterpolantFactoryMethodSmooth;break;case Pe:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return Qe(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Me;case this.InterpolantFactoryMethodLinear:return Ne;case this.InterpolantFactoryMethodSmooth:return I;case this.InterpolantFactoryMethodBezier:return Pe}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Io(this.settings)&&(Ko(this.settings.inTangents,e),Ko(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Io(this.settings)&&(qo(this.settings.inTangents,e),qo(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&($e(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&($e(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){$e(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){$e(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Ke(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){$e(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===I,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Io(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Ko(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function qo(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Go.prototype.ValueTypeName=``,Go.prototype.TimeBufferType=Float32Array,Go.prototype.ValueBufferType=Float32Array,Go.prototype.DefaultInterpolation=Ne;var Jo=class extends Go{constructor(e,t,n){super(e,t,n)}};Jo.prototype.ValueTypeName=`bool`,Jo.prototype.ValueBufferType=Array,Jo.prototype.DefaultInterpolation=Me,Jo.prototype.InterpolantFactoryMethodLinear=void 0,Jo.prototype.InterpolantFactoryMethodSmooth=void 0;var Yo=class extends Go{constructor(e,t,n,r){super(e,t,n,r)}};Yo.prototype.ValueTypeName=`color`;var Xo=class extends Go{constructor(e,t,n,r){super(e,t,n,r)}};Xo.prototype.ValueTypeName=`number`;var Zo=class extends Lo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)ht.slerpFlat(i,0,a,c-o,a,c,s);return i}},Qo=class extends Go{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Zo(this.times,this.values,this.getValueSize(),e)}};Qo.prototype.ValueTypeName=`quaternion`,Qo.prototype.InterpolantFactoryMethodSmooth=void 0;var $o=class extends Go{constructor(e,t,n){super(e,t,n)}};$o.prototype.ValueTypeName=`string`,$o.prototype.ValueBufferType=Array,$o.prototype.DefaultInterpolation=Me,$o.prototype.InterpolantFactoryMethodLinear=void 0,$o.prototype.InterpolantFactoryMethodSmooth=void 0;var es=class extends Go{constructor(e,t,n,r){super(e,t,n,r)}};es.prototype.ValueTypeName=`vector`;var ts=class extends pn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new V(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ns=class extends ts{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new V(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},rs=new zt,is=new z,as=new z,os=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new R(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xi,this._frameExtents=new R(1,1),this._viewportCount=1,this._viewports=[new Pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;is.setFromMatrixPosition(e.matrixWorld),t.position.copy(is),as.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(as),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){rs.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(rs,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(rs)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ss=new z,cs=new ht,ls=new z,us=class extends pn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new zt,this.projectionMatrix=new zt,this.projectionMatrixInverse=new zt,this.coordinateSystem=We,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ss,cs,ls),ls.x===1&&ls.y===1&&ls.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ss,cs,ls.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ss,cs,ls),ls.x===1&&ls.y===1&&ls.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ss,cs,ls.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ds=new z,fs=new R,ps=new R,ms=class extends us{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ot*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(at*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ot*2*Math.atan(Math.tan(at*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ds.x,ds.y).multiplyScalar(-e/ds.z),ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ds.x,ds.y).multiplyScalar(-e/ds.z)}getViewSize(e,t){return this.getViewBounds(e,fs,ps),t.subVectors(ps,fs)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(at*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},hs=class extends us{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},gs=class extends os{constructor(){super(new hs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_s=class extends ts{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.shadow=new gs}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},vs=-90,ys=1,bs=class extends pn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ms(vs,ys,e,t);r.layers=this.layers,this.add(r);let i=new ms(vs,ys,e,t);i.layers=this.layers,this.add(i);let a=new ms(vs,ys,e,t);a.layers=this.layers,this.add(a);let o=new ms(vs,ys,e,t);o.layers=this.layers,this.add(o);let s=new ms(vs,ys,e,t);s.layers=this.layers,this.add(s);let c=new ms(vs,ys,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},xs=class extends ms{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Ss=`\\[\\]\\.:\\/`,Cs=RegExp(`[\\[\\]\\.:\\/]`,`g`),ws=`[^\\[\\]\\.:\\/]`,Ts=`[^`+Ss.replace(`\\.`,``)+`]`,Es=`((?:WC+[\\/:])*)`.replace(`WC`,ws),Ds=`(WCOD+)?`.replace(`WCOD`,Ts),Os=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,ws),ks=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,ws),As=RegExp(`^`+Es+Ds+Os+ks+`$`),js=[`material`,`materials`,`bones`,`map`],Ms=class{constructor(e,t,n){let r=n||Ns.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ns=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Cs,``)}static parseTrackName(e){let t=As.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);js.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Qe(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){$e(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){$e(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){$e(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){$e(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){$e(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){$e(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){$e(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){$e(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){$e(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){$e(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ns.Composite=Ms,Ns.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Ns.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Ns.prototype.GetterByBindingType=[Ns.prototype._getValue_direct,Ns.prototype._getValue_array,Ns.prototype._getValue_arrayElement,Ns.prototype._getValue_toArray],Ns.prototype.SetterByBindingTypeAndVersioning=[[Ns.prototype._setValue_direct,Ns.prototype._setValue_direct_setNeedsUpdate,Ns.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ns.prototype._setValue_array,Ns.prototype._setValue_array_setNeedsUpdate,Ns.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ns.prototype._setValue_arrayElement,Ns.prototype._setValue_arrayElement_setNeedsUpdate,Ns.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ns.prototype._setValue_fromArray,Ns.prototype._setValue_fromArray_setNeedsUpdate,Ns.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function Ps(e,t,n,r){let i=Fs(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case ee:return e*t*4/i.components*i.byteLength;case j:case M:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case N:case te:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ne:case ie:return Math.max(e,16)*Math.max(t,8)/4;case P:case re:return Math.max(e,8)*Math.max(t,8)/2;case ae:case oe:case ce:case F:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case se:case le:case ue:case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case fe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case pe:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case me:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ge:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ye:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ce:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case we:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Te:case Ee:case De:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Oe:case ke:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Ae:case je:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Fs(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?Qe(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function Is(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Ls(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Rs={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
		return vec3( texture2D( gradientMap, coord ).r );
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
}`},G={common:{diffuse:{value:new V(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new vt}},envmap:{envMap:{value:null},envMapRotation:{value:new vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new vt},normalScale:{value:new R(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new V(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new V(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0},uvTransform:{value:new vt}},sprite:{diffuse:{value:new V(0xffffff)},opacity:{value:1},center:{value:new R(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}}},zs={basic:{uniforms:Co([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.fog]),vertexShader:Rs.meshbasic_vert,fragmentShader:Rs.meshbasic_frag},lambert:{uniforms:Co([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new V(0)},envMapIntensity:{value:1}}]),vertexShader:Rs.meshlambert_vert,fragmentShader:Rs.meshlambert_frag},phong:{uniforms:Co([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new V(0)},specular:{value:new V(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Rs.meshphong_vert,fragmentShader:Rs.meshphong_frag},standard:{uniforms:Co([G.common,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.roughnessmap,G.metalnessmap,G.fog,G.lights,{emissive:{value:new V(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Rs.meshphysical_vert,fragmentShader:Rs.meshphysical_frag},toon:{uniforms:Co([G.common,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.gradientmap,G.fog,G.lights,{emissive:{value:new V(0)}}]),vertexShader:Rs.meshtoon_vert,fragmentShader:Rs.meshtoon_frag},matcap:{uniforms:Co([G.common,G.bumpmap,G.normalmap,G.displacementmap,G.fog,{matcap:{value:null}}]),vertexShader:Rs.meshmatcap_vert,fragmentShader:Rs.meshmatcap_frag},points:{uniforms:Co([G.points,G.fog]),vertexShader:Rs.points_vert,fragmentShader:Rs.points_frag},dashed:{uniforms:Co([G.common,G.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Rs.linedashed_vert,fragmentShader:Rs.linedashed_frag},depth:{uniforms:Co([G.common,G.displacementmap]),vertexShader:Rs.depth_vert,fragmentShader:Rs.depth_frag},normal:{uniforms:Co([G.common,G.bumpmap,G.normalmap,G.displacementmap,{opacity:{value:1}}]),vertexShader:Rs.meshnormal_vert,fragmentShader:Rs.meshnormal_frag},sprite:{uniforms:Co([G.sprite,G.fog]),vertexShader:Rs.sprite_vert,fragmentShader:Rs.sprite_frag},background:{uniforms:{uvTransform:{value:new vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Rs.background_vert,fragmentShader:Rs.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new vt}},vertexShader:Rs.backgroundCube_vert,fragmentShader:Rs.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Rs.cube_vert,fragmentShader:Rs.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Rs.equirect_vert,fragmentShader:Rs.equirect_frag},distance:{uniforms:Co([G.common,G.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Rs.distance_vert,fragmentShader:Rs.distance_frag},shadow:{uniforms:Co([G.lights,G.fog,{color:{value:new V(0)},opacity:{value:1}}]),vertexShader:Rs.shadow_vert,fragmentShader:Rs.shadow_frag}};zs.physical={uniforms:Co([zs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new vt},clearcoatNormalScale:{value:new R(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new vt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new vt},sheen:{value:0},sheenColor:{value:new V(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new vt},transmissionSamplerSize:{value:new R},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new vt},attenuationDistance:{value:0},attenuationColor:{value:new V(0)},specularColor:{value:new V(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new vt},anisotropyVector:{value:new R},anisotropyMap:{value:null},anisotropyMapTransform:{value:new vt}}]),vertexShader:Rs.meshphysical_vert,fragmentShader:Rs.meshphysical_frag};var Bs={r:0,b:0,g:0},Vs=new zt,Hs=new vt;Hs.set(-1,0,0,0,1,0,0,0,1);function Us(e,t,n,r,i,a){let o=new V(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new H(new Ki(1,1,1),new Ao({name:`BackgroundCubeMaterial`,uniforms:So(zs.backgroundCube.uniforms),vertexShader:zs.backgroundCube.vertexShader,fragmentShader:zs.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Vs.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Hs),l.material.toneMapped=Ct.getTransfer(i.colorSpace)!==Ve,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new H(new vo(2,2),new Ao({name:`BackgroundMaterial`,uniforms:So(zs.background.uniforms),vertexShader:zs.background.vertexShader,fragmentShader:zs.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Ct.getTransfer(i.colorSpace)!==Ve,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Bs,Eo(e)),n.buffers.color.setClear(Bs.r,Bs.g,Bs.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Ws(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Gs(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Ks(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(Qe(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&Qe(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&Qe(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function qs(e){let t=this,n=null,r=0,i=!1,a=!1,o=new wr,s=new vt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Js=class extends It{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Vi(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ki(5,5,5),i=new Ao({name:`CubemapFromEquirect`,uniforms:So(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new H(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new bs(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Ys=256,Xs=3,Zs=20,Qs=256,$s=16,ec=3,tc=new z,nc=new V,rc=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new bs(1,10,null),this._boxMesh=new H(new Ki(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=tc}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(nc));let h=new bs(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ys,dt(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Ys:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ic(e,!1,!1),n=Math.log2(e)-Xs;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ic(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=uc()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=lc()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=oc(),this._integrationMaterial=sc());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/$s);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-ec)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Qs*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=cc());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function ic(e,t,n){return new Js(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:ze,depthBuffer:n})}function ac(e,t,n){return new Ao({name:e,uniforms:t,vertexShader:Rs.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function oc(){return ac(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Qs}u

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
	`)}function sc(){return ac(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:$s}},`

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
	`)}function cc(){return ac(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Zs}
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
	`)}function lc(){return ac(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function uc(){return ac(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function dc(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Js(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new rc(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new rc(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function fc(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&et(`WebGLRenderer: `+e+` extension not supported.`),t}}}function pc(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?rr:nr)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function mc(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function hc(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:$e(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function gc(e,t,n){let r=new WeakMap,i=new Pt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new Lt(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new R(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function _c(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var vc={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function yc(e,t,n,r,i,a){let o=new It(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new gr;u.setAttribute(`position`,new ir([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new ir([0,2,0,0,2,0],2));let d=new jo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new H(u,d),p=new hs(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new It(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new It(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Ui(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=v,_=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Ct.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=vc[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var bc=new Nt,xc=new Ui(1,1),Sc=new Wi(1),Cc=new Lt,wc=new Rt,Tc=new Vi,Ec=[],Dc=[],Oc=new Float32Array(16),kc=new Float32Array(9),Ac=new Float32Array(4);function jc(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Ec[i];if(a===void 0&&(a=new Float32Array(i),Ec[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Mc(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Nc(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Pc(e,t){let n=Dc[t];n===void 0&&(n=new Int32Array(t),Dc[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Fc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Ic(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Mc(n,t))return;e.uniform2fv(this.addr,t),Nc(n,t)}}function Lc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Mc(n,t))return;e.uniform3fv(this.addr,t),Nc(n,t)}}function Rc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Mc(n,t))return;e.uniform4fv(this.addr,t),Nc(n,t)}}function zc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Mc(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Nc(n,t)}else{if(Mc(n,r))return;Ac.set(r),e.uniformMatrix2fv(this.addr,!1,Ac),Nc(n,r)}}function Bc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Mc(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Nc(n,t)}else{if(Mc(n,r))return;kc.set(r),e.uniformMatrix3fv(this.addr,!1,kc),Nc(n,r)}}function Vc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Mc(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Nc(n,t)}else{if(Mc(n,r))return;Oc.set(r),e.uniformMatrix4fv(this.addr,!1,Oc),Nc(n,r)}}function Hc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Uc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Mc(n,t))return;e.uniform2iv(this.addr,t),Nc(n,t)}}function Wc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Mc(n,t))return;e.uniform3iv(this.addr,t),Nc(n,t)}}function Gc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Mc(n,t))return;e.uniform4iv(this.addr,t),Nc(n,t)}}function Kc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function qc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Mc(n,t))return;e.uniform2uiv(this.addr,t),Nc(n,t)}}function Jc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Mc(n,t))return;e.uniform3uiv(this.addr,t),Nc(n,t)}}function Yc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Mc(n,t))return;e.uniform4uiv(this.addr,t),Nc(n,t)}}function Xc(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Zc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Xc(xc):bc,n.setTexture2D(t||a,i)}function Qc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||wc,i)}function $c(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Xc(Sc):Tc,n.setTextureCube(t||a,i)}function el(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Cc,i)}function tl(e){switch(e){case 5126:return Fc;case 35664:return Ic;case 35665:return Lc;case 35666:return Rc;case 35674:return zc;case 35675:return Bc;case 35676:return Vc;case 5124:case 35670:return Hc;case 35667:case 35671:return Uc;case 35668:case 35672:return Wc;case 35669:case 35673:return Gc;case 5125:return Kc;case 36294:return qc;case 36295:return Jc;case 36296:return Yc;case 35678:case 36198:case 36298:case 36306:case 35682:return Zc;case 35679:case 36299:case 36307:return Qc;case 35680:case 36300:case 36308:case 36293:return $c;case 36289:case 36303:case 36311:case 36292:return el}}function nl(e,t){e.uniform1fv(this.addr,t)}function rl(e,t){let n=jc(t,this.size,2);e.uniform2fv(this.addr,n)}function il(e,t){let n=jc(t,this.size,3);e.uniform3fv(this.addr,n)}function al(e,t){let n=jc(t,this.size,4);e.uniform4fv(this.addr,n)}function ol(e,t){let n=jc(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function sl(e,t){let n=jc(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function cl(e,t){let n=jc(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function ll(e,t){e.uniform1iv(this.addr,t)}function ul(e,t){e.uniform2iv(this.addr,t)}function dl(e,t){e.uniform3iv(this.addr,t)}function fl(e,t){e.uniform4iv(this.addr,t)}function pl(e,t){e.uniform1uiv(this.addr,t)}function ml(e,t){e.uniform2uiv(this.addr,t)}function hl(e,t){e.uniform3uiv(this.addr,t)}function gl(e,t){e.uniform4uiv(this.addr,t)}function _l(e,t,n){let r=this.cache,i=t.length,a=Pc(n,i);Mc(r,a)||(e.uniform1iv(this.addr,a),Nc(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Xc(xc):bc;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function vl(e,t,n){let r=this.cache,i=t.length,a=Pc(n,i);Mc(r,a)||(e.uniform1iv(this.addr,a),Nc(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||wc,a[e])}function yl(e,t,n){let r=this.cache,i=t.length,a=Pc(n,i);Mc(r,a)||(e.uniform1iv(this.addr,a),Nc(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Xc(Sc):Tc;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function bl(e,t,n){let r=this.cache,i=t.length,a=Pc(n,i);Mc(r,a)||(e.uniform1iv(this.addr,a),Nc(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Cc,a[e])}function xl(e){switch(e){case 5126:return nl;case 35664:return rl;case 35665:return il;case 35666:return al;case 35674:return ol;case 35675:return sl;case 35676:return cl;case 5124:case 35670:return ll;case 35667:case 35671:return ul;case 35668:case 35672:return dl;case 35669:case 35673:return fl;case 5125:return pl;case 36294:return ml;case 36295:return hl;case 36296:return gl;case 35678:case 36198:case 36298:case 36306:case 35682:return _l;case 35679:case 36299:case 36307:return vl;case 35680:case 36300:case 36308:case 36293:return yl;case 36289:case 36303:case 36311:case 36292:return bl}}var Sl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=tl(t.type)}},Cl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=xl(t.type)}},wl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Tl=/(\w+)(\])?(\[|\.)?/g;function El(e,t){e.seq.push(t),e.map[t.id]=t}function Dl(e,t,n){let r=e.name,i=r.length;for(Tl.lastIndex=0;;){let a=Tl.exec(r),o=Tl.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){El(n,l===void 0?new Sl(s,e,t):new Cl(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new wl(s),El(n,e)),n=e}}}var Ol=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Dl(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function kl(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Al=37297,jl=0;function Ml(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Nl=new vt;function Pl(e){Ct._getMatrix(Nl,Ct.workingColorSpace,e);let t=`mat3( ${Nl.elements.map(e=>e.toFixed(4))} )`;switch(Ct.getTransfer(e)){case Be:return[t,`LinearTransferOETF`];case Ve:return[t,`sRGBTransferOETF`];default:return Qe(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Fl(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Ml(e.getShaderSource(t),r)}return i}function Il(e,t){let n=Pl(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Ll={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Rl(e,t){let n=Ll[t];return n===void 0?(Qe(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var zl=new z;function Bl(){return Ct.getLuminanceCoefficients(zl),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${zl.x.toFixed(4)}, ${zl.y.toFixed(4)}, ${zl.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Vl(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Wl).join(`
`)}function Hl(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Ul(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Wl(e){return e!==``}function Gl(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Kl(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ql=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jl(e){return e.replace(ql,Yl)}function Yl(e,t){let n=Rs[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Jl(n)}var Xl=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zl(e){return e.replace(Xl,Ql)}function Ql(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function $l(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var eu={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function tu(e){return eu[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var nu={302:`ENVMAP_MODE_REFRACTION`};function ru(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:nu[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var iu={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function au(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:iu[e.combine]||`ENVMAP_BLENDING_NONE`}function ou(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=tu(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=ru(n),d=au(n),f=Vl(n),p=Hl(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Wl).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Wl).join(`
`),g.length>0&&(g+=`
`)):(h=[$l(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Wl).join(`
`),g=[$l(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Rs.tonemapping_pars_fragment,n.toneMapping===0?``:Rl(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Rs.colorspace_pars_fragment,Il(`linearToOutputTexel`,n.outputColorSpace),Bl(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Wl).join(`
`)),o=Jl(o),o=Gl(o,n),o=Kl(o,n),s=Jl(s),s=Gl(s,n),s=Kl(s,n),o=Zl(o),s=Zl(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=kl(i,i.VERTEX_SHADER,v),x=kl(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Fl(i,b,`vertex`),n=Fl(i,x,`fragment`);$e(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):Qe(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Ol(i,m),w=Ul(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Al)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=jl++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var su=0,cu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new lu(e),t.set(e,n)),n}},lu=class{constructor(e){this.id=su++,this.code=e,this.usedTimes=0}};function uu(e){return e===1030||e===37490||e===36285}function du(e,t,n,r,i,a){let o=new Xt,s=new cu,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&Qe(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=zs[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),j=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,N=!!i.map,te=!!i.matcap,P=!!b,ne=P&&b.isPMREMTexture===!0,re=!!i.aoMap,ie=!!i.lightMap,ae=!!i.bumpMap&&i.wireframe===!1,oe=!!i.normalMap,se=!!i.displacementMap,ce=!!i.emissiveMap,F=!!i.metalnessMap,le=!!i.roughnessMap,ue=i.anisotropy>0,de=i.clearcoat>0,fe=i.diffuseRoughness>0,pe=i.dispersion>0,me=i.retroreflectivity>0,he=i.iridescence>0,ge=i.sheen>0,_e=i.transmission>0,ve=ue&&!!i.anisotropyMap,ye=de&&!!i.clearcoatMap,be=de&&!!i.clearcoatNormalMap,xe=de&&!!i.clearcoatRoughnessMap,Se=fe&&!!i.diffuseRoughnessMap,Ce=he&&!!i.iridescenceMap,we=he&&!!i.iridescenceThicknessMap,Te=ge&&!!i.sheenColorMap,Ee=ge&&!!i.sheenRoughnessMap,De=!!i.specularMap,Oe=!!i.specularColorMap,ke=!!i.specularIntensityMap,Ae=_e&&!!i.transmissionMap,je=_e&&!!i.thicknessMap,Me=!!i.gradientMap,Ne=!!i.alphaMap,I=i.alphaTest>0,Pe=!!i.alphaHash,Fe=!!i.extensions,Ie=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ie=e.toneMapping);let L=ne?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Le={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:j,instancingColor:j&&m.instanceColor!==null,instancingMorph:j&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Ct.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:N,matcap:te,envMap:P,envMapMode:P&&b.mapping,envMapPMREM:ne,envMapMaxLod:ne?L.length-1:null,envMapSize:ne?L[0].width:null,aoMap:re,lightMap:ie,bumpMap:ae,normalMap:oe,displacementMap:se,emissiveMap:ce,normalMapObjectSpace:oe&&i.normalMapType===1,normalMapTangentSpace:oe&&i.normalMapType===0,packedNormalMap:oe&&i.normalMapType===0&&uu(i.normalMap.format),metalnessMap:F,roughnessMap:le,anisotropy:ue,anisotropyMap:ve,clearcoat:de,clearcoatMap:ye,clearcoatNormalMap:be,clearcoatRoughnessMap:xe,diffuseRoughness:fe,diffuseRoughnessMap:Se,dispersion:pe,retroreflection:me,iridescence:he,iridescenceMap:Ce,iridescenceThicknessMap:we,sheen:ge,sheenColorMap:Te,sheenRoughnessMap:Ee,specularMap:De,specularColorMap:Oe,specularIntensityMap:ke,transmission:_e,transmissionMap:Ae,thicknessMap:je,gradientMap:Me,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Ne,alphaTest:I,alphaHash:Pe,combine:i.combine,mapUv:N&&p(i.map.channel),aoMapUv:re&&p(i.aoMap.channel),lightMapUv:ie&&p(i.lightMap.channel),bumpMapUv:ae&&p(i.bumpMap.channel),normalMapUv:oe&&p(i.normalMap.channel),displacementMapUv:se&&p(i.displacementMap.channel),emissiveMapUv:ce&&p(i.emissiveMap.channel),metalnessMapUv:F&&p(i.metalnessMap.channel),roughnessMapUv:le&&p(i.roughnessMap.channel),anisotropyMapUv:ve&&p(i.anisotropyMap.channel),clearcoatMapUv:ye&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:be&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ce&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&p(i.sheenRoughnessMap.channel),specularMapUv:De&&p(i.specularMap.channel),specularColorMapUv:Oe&&p(i.specularColorMap.channel),specularIntensityMapUv:ke&&p(i.specularIntensityMap.channel),transmissionMapUv:Ae&&p(i.transmissionMap.channel),thicknessMapUv:je&&p(i.thicknessMap.channel),alphaMapUv:Ne&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(oe||ue),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(N||Ne),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&oe===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ie,decodeVideoTexture:N&&i.map.isVideoTexture===!0&&Ct.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&i.emissiveMap.isVideoTexture===!0&&Ct.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Fe&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Fe&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Le.vertexUv1s=c.has(1),Le.vertexUv2s=c.has(2),Le.vertexUv3s=c.has(3),c.clear(),Le}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=zs[t];n=Do.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new ou(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function fu(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function pu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function mu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function hu(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||pu),r.length>1&&r.sort(t||mu),i.length>1&&i.sort(t||mu)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function gu(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new hu,e.set(t,[i])):n>=r.length?(i=new hu,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function _u(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new z,color:new V};break;case`SpotLight`:n={position:new z,direction:new z,color:new V,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new z,color:new V,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new z,skyColor:new V,groundColor:new V};break;case`RectAreaLight`:n={color:new V,position:new z,halfWidth:new z,halfHeight:new z}}return e[t.id]=n,n}}}function vu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var yu=0;function bu(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function xu(e){let t=new _u,n=vu(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new z);let i=new z,a=new zt,o=new zt;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(bu);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=G.LTC_FLOAT_1,r.rectAreaLTC2=G.LTC_FLOAT_2):(r.rectAreaLTC1=G.LTC_HALF_1,r.rectAreaLTC2=G.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=yu++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Su(e){let t=new xu(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Cu(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Su(e),t.set(n,[a])):r>=i.length?(a=new Su(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var wu=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Tu=`uniform sampler2D shadow_pass;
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
}`,Eu=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],Du=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Ou=new zt,ku=new z,Au=new z;function ju(e,t,n){let i=new xi,a=new R,s=new R,c=new Pt,l=new No,u=new Po,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},_=new Ao({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new R},radius:{value:4}},vertexShader:wu,fragmentShader:Tu}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new gr;y.setAttribute(`position`,new tr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new H(y,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(Qe(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){Qe(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),s.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(s.x=Math.floor(f/y.x),a.x=s.x*y.x,p.mapSize.x=s.x),a.y>f&&(s.y=Math.floor(f/y.y),a.y=s.y*y.y,p.mapSize.y=s.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){Qe(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new It(a.x,a.y,{format:k,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new Ui(a.x,a.y,h),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=T,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r}else d.isPointLight?(p.map=new Js(a.x),p.map.depthTexture=new Wi(a.x,m)):(p.map=new It(a.x,a.y),p.map.depthTexture=new Ui(a.x,a.y,m)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=T,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let r=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),ku.setFromMatrixPosition(d.matrixWorld),e.position.copy(ku),Au.copy(e.position),Au.add(Eu[t]),e.up.copy(Du[t]),e.lookAt(Au),e.updateMatrixWorld(),n.makeTranslation(-ku.x,-ku.y,-ku.z),Ou.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(Ou,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),_.viewport(c)}i=p.getFrustum(t),E(n,l,r,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new It(a.x,a.y,{format:k,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,_,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,r,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),s=n.material;if(Array.isArray(s)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)E(l[e],r,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Mu(e,t){function n(){let t=!1,n=new Pt,r=null,i=new Pt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?F(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=nt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?F(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new V(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),M=!1,N=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),M=N>=2):(N=parseFloat(/^WebGL (\d)/.exec(te)[1]),M=N>=1);let P=null,ne={},re=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),ae=new Pt().fromArray(re),oe=new Pt().fromArray(ie);function se(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};ce[e.TEXTURE_2D]=se(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),F(e.DEPTH_TEST),o.setFunc(3),_e(!1),ve(1),F(e.CULL_FACE),he(0);function F(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function le(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function ue(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function de(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function fe(t){return h!==t&&(e.useProgram(t),h=t,!0)}let pe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};pe[103]=e.MIN,pe[104]=e.MAX;let me={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function he(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(le(e.BLEND),g=!1);else if(g===!1&&(F(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:$e(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:$e(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:$e(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:$e(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(pe[n],pe[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(me[r],me[i],me[o],me[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function ge(t,n){t.side===2?le(e.CULL_FACE):F(e.CULL_FACE);let r=t.side===1;n&&(r=!r),_e(r),t.blending===1&&t.transparent===!1?he(0):he(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),be(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?F(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)}function _e(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ve(t){t===0?le(e.CULL_FACE):(F(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function ye(t){t!==k&&(M&&e.lineWidth(t),k=t)}function be(t,n,r){t?(F(e.POLYGON_OFFSET_FILL),(A!==n||ee!==r)&&(A=n,ee=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):le(e.POLYGON_OFFSET_FILL)}function xe(t){t?F(e.SCISSOR_TEST):le(e.SCISSOR_TEST)}function Se(t){t===void 0&&(t=e.TEXTURE0+j-1),P!==t&&(e.activeTexture(t),P=t)}function Ce(t,n,r){r===void 0&&(r=P===null?e.TEXTURE0+j-1:P);let i=ne[r];i===void 0&&(i={type:void 0,texture:void 0},ne[r]=i),(i.type!==t||i.texture!==n)&&(P!==r&&(e.activeTexture(r),P=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)}function we(){let t=ne[P];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Te(){try{e.compressedTexImage2D(...arguments)}catch(e){$e(`WebGLState:`,e)}}function Ee(){try{e.compressedTexImage3D(...arguments)}catch(e){$e(`WebGLState:`,e)}}function De(){try{e.texSubImage2D(...arguments)}catch(e){$e(`WebGLState:`,e)}}function Oe(){try{e.texSubImage3D(...arguments)}catch(e){$e(`WebGLState:`,e)}}function ke(){try{e.compressedTexSubImage2D(...arguments)}catch(e){$e(`WebGLState:`,e)}}function Ae(){try{e.compressedTexSubImage3D(...arguments)}catch(e){$e(`WebGLState:`,e)}}function je(){try{e.texStorage2D(...arguments)}catch(e){$e(`WebGLState:`,e)}}function Me(){try{e.texStorage3D(...arguments)}catch(e){$e(`WebGLState:`,e)}}function Ne(){try{e.texImage2D(...arguments)}catch(e){$e(`WebGLState:`,e)}}function I(){try{e.texImage3D(...arguments)}catch(e){$e(`WebGLState:`,e)}}function Pe(t){return d[t]===void 0?e.getParameter(t):d[t]}function Fe(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Ie(t){ae.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ae.copy(t))}function L(t){oe.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),oe.copy(t))}function Le(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Re(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function ze(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},P=null,ne={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new V(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,ae.set(0,0,e.canvas.width,e.canvas.height),oe.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:F,disable:le,bindFramebuffer:ue,drawBuffers:de,useProgram:fe,setBlending:he,setMaterial:ge,setFlipSided:_e,setCullFace:ve,setLineWidth:ye,setPolygonOffset:be,setScissorTest:xe,activeTexture:Se,bindTexture:Ce,unbindTexture:we,compressedTexImage2D:Te,compressedTexImage3D:Ee,texImage2D:Ne,texImage3D:I,pixelStorei:Fe,getParameter:Pe,updateUBOMapping:Le,uniformBlockBinding:Re,texStorage2D:je,texStorage3D:Me,texSubImage2D:De,texSubImage3D:Oe,compressedTexSubImage2D:ke,compressedTexSubImage3D:Ae,scissor:Ie,viewport:L,reset:ze}}function Nu(l,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new R,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function D(e,t){return T?new OffscreenCanvas(e,t):qe(`canvas`)}function O(e,t,n){let r=1,i=Ae(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=D(n,a));let o=t?D(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),Qe(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&Qe(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.generateMipmaps}function A(e){l.generateMipmap(e)}function ee(e){return e.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?l.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function j(e,t,n,r,i,a=!1){if(e!==null){if(l[e]!==void 0)return l[e];Qe(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let o;r&&(o=u.get(`EXT_texture_norm16`),o||Qe(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let s=t;if(t===l.RED&&(n===l.FLOAT&&(s=l.R32F),n===l.HALF_FLOAT&&(s=l.R16F),n===l.UNSIGNED_BYTE&&(s=l.R8),n===l.UNSIGNED_SHORT&&o&&(s=o.R16_EXT),n===l.SHORT&&o&&(s=o.R16_SNORM_EXT)),t===l.RED_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.R8UI),n===l.UNSIGNED_SHORT&&(s=l.R16UI),n===l.UNSIGNED_INT&&(s=l.R32UI),n===l.BYTE&&(s=l.R8I),n===l.SHORT&&(s=l.R16I),n===l.INT&&(s=l.R32I)),t===l.RG&&(n===l.FLOAT&&(s=l.RG32F),n===l.HALF_FLOAT&&(s=l.RG16F),n===l.UNSIGNED_BYTE&&(s=l.RG8),n===l.UNSIGNED_SHORT&&o&&(s=o.RG16_EXT),n===l.SHORT&&o&&(s=o.RG16_SNORM_EXT)),t===l.RG_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RG8UI),n===l.UNSIGNED_SHORT&&(s=l.RG16UI),n===l.UNSIGNED_INT&&(s=l.RG32UI),n===l.BYTE&&(s=l.RG8I),n===l.SHORT&&(s=l.RG16I),n===l.INT&&(s=l.RG32I)),t===l.RGB_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGB8UI),n===l.UNSIGNED_SHORT&&(s=l.RGB16UI),n===l.UNSIGNED_INT&&(s=l.RGB32UI),n===l.BYTE&&(s=l.RGB8I),n===l.SHORT&&(s=l.RGB16I),n===l.INT&&(s=l.RGB32I)),t===l.RGBA_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGBA8UI),n===l.UNSIGNED_SHORT&&(s=l.RGBA16UI),n===l.UNSIGNED_INT&&(s=l.RGBA32UI),n===l.BYTE&&(s=l.RGBA8I),n===l.SHORT&&(s=l.RGBA16I),n===l.INT&&(s=l.RGBA32I)),t===l.RGB&&(n===l.UNSIGNED_SHORT&&o&&(s=o.RGB16_EXT),n===l.SHORT&&o&&(s=o.RGB16_SNORM_EXT),n===l.UNSIGNED_INT_5_9_9_9_REV&&(s=l.RGB9_E5),n===l.UNSIGNED_INT_10F_11F_11F_REV&&(s=l.R11F_G11F_B10F)),t===l.RGBA){let e=a?Be:Ct.getTransfer(i);n===l.FLOAT&&(s=l.RGBA32F),n===l.HALF_FLOAT&&(s=l.RGBA16F),n===l.UNSIGNED_BYTE&&(s=e===`srgb`?l.SRGB8_ALPHA8:l.RGBA8),n===l.UNSIGNED_SHORT&&o&&(s=o.RGBA16_EXT),n===l.SHORT&&o&&(s=o.RGBA16_SNORM_EXT),n===l.UNSIGNED_SHORT_4_4_4_4&&(s=l.RGBA4),n===l.UNSIGNED_SHORT_5_5_5_1&&(s=l.RGB5_A1)}return(s===l.R16F||s===l.R32F||s===l.RG16F||s===l.RG32F||s===l.RGBA16F||s===l.RGBA32F)&&u.get(`EXT_color_buffer_float`),s}function M(e,t){let n;return e?t===null||t===1014||t===1020?n=l.DEPTH24_STENCIL8:t===1015?n=l.DEPTH32F_STENCIL8:t===1012&&(n=l.DEPTH24_STENCIL8,Qe(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=l.DEPTH_COMPONENT24:t===1015?n=l.DEPTH_COMPONENT32F:t===1012&&(n=l.DEPTH_COMPONENT16),n}function N(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function P(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function ne(e){ie(e.target)}function re(e){ae(e.target)}function ie(e){e.removeEventListener(`dispose`,ne),P(e),oe(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function ae(e){e.removeEventListener(`dispose`,re),P(e),ce(e)}function oe(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&se(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function se(e){let t=f.get(e);l.deleteTexture(t.__webglTexture);let n=e.source,r=S.get(n);delete r[t.__cacheKey],h.memory.textures--}function ce(e){let t=f.get(e);t.__depthDisposeCallback&&t.__depthDisposeCallback();let n=e.depthTexture;if(n&&n.renderTarget===e&&ie(n),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)l.deleteFramebuffer(t.__webglFramebuffer[e][n]);else l.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)l.deleteFramebuffer(t.__webglFramebuffer[e]);else l.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&l.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&l.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&l.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let r=e.textures;for(let e=0,t=r.length;e<t;e++){let t=f.get(r[e]);t.__webglTexture&&(l.deleteTexture(t.__webglTexture),h.memory.textures--),f.remove(r[e])}f.remove(e)}let F=0;function le(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ue(e,t){let n=f.get(e);if(e.isVideoTexture&&Oe(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)Qe(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)Qe(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ye(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);d.bindTexture(l.TEXTURE_2D,n.__webglTexture,l.TEXTURE0+t)}function de(e,t){let n=f.get(e);e.version>0&&n.__version!==e.version?be(n,e,t):d.bindTexture(l.TEXTURE_CUBE_MAP,n.__webglTexture,l.TEXTURE0+t)}let fe={[e]:l.REPEAT,[t]:l.CLAMP_TO_EDGE,[n]:l.MIRRORED_REPEAT},pe={[r]:l.NEAREST,[i]:l.NEAREST_MIPMAP_NEAREST,[a]:l.NEAREST_MIPMAP_LINEAR,[o]:l.LINEAR,[s]:l.LINEAR_MIPMAP_NEAREST,[c]:l.LINEAR_MIPMAP_LINEAR},me={512:l.NEVER,519:l.ALWAYS,513:l.LESS,515:l.LEQUAL,514:l.EQUAL,518:l.GEQUAL,516:l.GREATER,517:l.NOTEQUAL};function he(e,t){if(t.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(t.magFilter===1006||t.magFilter===1007||t.magFilter===1005||t.magFilter===1008||t.minFilter===1006||t.minFilter===1007||t.minFilter===1005||t.minFilter===1008)&&Qe(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),l.texParameteri(e,l.TEXTURE_WRAP_S,fe[t.wrapS]),l.texParameteri(e,l.TEXTURE_WRAP_T,fe[t.wrapT]),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,fe[t.wrapR]),l.texParameteri(e,l.TEXTURE_MAG_FILTER,pe[t.magFilter]),l.texParameteri(e,l.TEXTURE_MIN_FILTER,pe[t.minFilter]),t.compareFunction&&(l.texParameteri(e,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(e,l.TEXTURE_COMPARE_FUNC,me[t.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||f.get(t).__currentAnisotropy){let n=u.get(`EXT_texture_filter_anisotropic`);l.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,p.getMaxAnisotropy())),f.get(t).__currentAnisotropy=t.anisotropy}}}function ge(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,ne),te(t));let r=t.source,i=S.get(r);i===void 0&&(i={},S.set(r,i));let a=le(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:l.createTexture(),usedTimes:0},h.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&se(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function _e(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ve(e,t,n,r){let i=e.updateRanges;if(i.length===0)d.texSubImage2D(l.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=_e(r.start,t.width,4),c=_e(n.start,t.width,4);r.start<=o+1&&s===c&&_e(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=d.getParameter(l.UNPACK_ROW_LENGTH),s=d.getParameter(l.UNPACK_SKIP_PIXELS),c=d.getParameter(l.UNPACK_SKIP_ROWS);d.pixelStorei(l.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),s=Math.ceil(a.count/4),c=o%t.width,u=Math.floor(o/t.width),f=s;d.pixelStorei(l.UNPACK_SKIP_PIXELS,c),d.pixelStorei(l.UNPACK_SKIP_ROWS,u),d.texSubImage2D(l.TEXTURE_2D,0,c,u,f,1,n,r,t.data)}e.clearUpdateRanges(),d.pixelStorei(l.UNPACK_ROW_LENGTH,o),d.pixelStorei(l.UNPACK_SKIP_PIXELS,s),d.pixelStorei(l.UNPACK_SKIP_ROWS,c)}}function ye(e,t,n){let r=l.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=l.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=l.TEXTURE_3D);let i=ge(e,t),a=t.source;d.bindTexture(r,e.__webglTexture,l.TEXTURE0+n);let o=f.get(a);if(a.version!==o.__version||i===!0){if(d.activeTexture(l.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=Ct.getPrimaries(Ct.workingColorSpace),n=t.colorSpace===``?null:Ct.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment);let e=O(t.image,!1,p.maxTextureSize);e=ke(t,e);let s=m.convert(t.format,t.colorSpace),c=m.convert(t.type),u=j(t.internalFormat,s,c,t.normalized,t.colorSpace,t.isVideoTexture);he(r,t);let f,h=t.mipmaps,g=t.isVideoTexture!==!0,_=o.__version===void 0||i===!0,v=a.dataReady,y=N(t,e);if(t.isDepthTexture)u=M(t.format===E,t.type),_&&(g?d.texStorage2D(l.TEXTURE_2D,1,u,e.width,e.height):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,null));else if(t.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data);t.generateMipmaps=!1}else g?(_&&d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height),v&&ve(t,e,s,c)):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,e.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){g&&_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,e.depth);for(let n=0,r=h.length;n<r;n++)if(f=h[n],t.format!==1023){if(s!==null){if(g){if(v){if(t.layerUpdates.size>0){let e=Ps(f.width,f.height,t.format,t.type);for(let r of t.layerUpdates){let t=f.data.subarray(r*e/f.data.BYTES_PER_ELEMENT,(r+1)*e/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,r,f.width,f.height,1,s,t)}}else d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,f.data)}}else d.compressedTexImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,f.data,0,0)}else Qe(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,c,f.data):d.texImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,s,c,f.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,n=h.length;e<n;e++)f=h[e],t.format===1023?g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data):s===null?Qe(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,f.data):d.compressedTexImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,f.data)}}else if(t.isDataArrayTexture){if(g){if(_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,e.width,e.height,e.depth),v){if(t.layerUpdates.size>0){let n=Ps(e.width,e.height,t.format,t.type);for(let r of t.layerUpdates){let t=e.data.subarray(r*n/e.data.BYTES_PER_ELEMENT,(r+1)*n/e.data.BYTES_PER_ELEMENT);d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,r,e.width,e.height,1,s,c,t)}t.clearLayerUpdates()}else d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)}}else d.texImage3D(l.TEXTURE_2D_ARRAY,0,u,e.width,e.height,e.depth,0,s,c,e.data)}else if(t.isData3DTexture)g?(_&&d.texStorage3D(l.TEXTURE_3D,y,u,e.width,e.height,e.depth),v&&d.texSubImage3D(l.TEXTURE_3D,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)):d.texImage3D(l.TEXTURE_3D,0,u,e.width,e.height,e.depth,0,s,c,e.data);else if(t.isFramebufferTexture){if(_){if(g)d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height);else{let t=e.width,n=e.height;for(let e=0;e<y;e++)d.texImage2D(l.TEXTURE_2D,e,u,t,n,0,s,c,null),t>>=1,n>>=1}}}else if(t.isHTMLTexture){if(`texElementImage2D`in l){let n=l.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),e.parentNode!==n){n.appendChild(e),b.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(l.texElementImage2D.length===3)l.texElementImage2D(l.TEXTURE_2D,l.RGBA8,e);else{let t=l.RGBA,n=l.RGBA,r=l.UNSIGNED_BYTE;l.texElementImage2D(l.TEXTURE_2D,0,t,n,r,e)}l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let e=Ae(h[0]);d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height)}for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,s,c,f):d.texImage2D(l.TEXTURE_2D,e,u,s,c,f);t.generateMipmaps=!1}else if(g){if(_){let t=Ae(e);d.texStorage2D(l.TEXTURE_2D,y,u,t.width,t.height)}v&&d.texSubImage2D(l.TEXTURE_2D,0,0,0,s,c,e)}else d.texImage2D(l.TEXTURE_2D,0,u,s,c,e);k(t)&&t.mipmapsAutoUpdate===!0&&A(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function be(e,t,n){if(t.image.length!==6)return;let r=ge(e,t),i=t.source;d.bindTexture(l.TEXTURE_CUBE_MAP,e.__webglTexture,l.TEXTURE0+n);let a=f.get(i);if(i.version!==a.__version||r===!0){d.activeTexture(l.TEXTURE0+n);let e=Ct.getPrimaries(Ct.workingColorSpace),o=t.colorSpace===``?null:Ct.getPrimaries(t.colorSpace),s=t.colorSpace===``||e===o?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let c=t.isCompressedTexture||t.image[0].isCompressedTexture,u=t.image[0]&&t.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!c&&!u?f[e]=O(t.image[e],!0,p.maxCubemapSize):f[e]=u?t.image[e].image:t.image[e],f[e]=ke(t,f[e]);let h=f[0],g=m.convert(t.format,t.colorSpace),_=m.convert(t.type),v=j(t.internalFormat,g,_,t.normalized,t.colorSpace),y=t.isVideoTexture!==!0,b=a.__version===void 0||r===!0,x=i.dataReady,S=N(t,h);he(l.TEXTURE_CUBE_MAP,t);let C;if(t.isDepthTexture){if(v=M(t.format===E,t.type),b){if(y)d.texStorage2D(l.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let e=0;e<6;e++)d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,h.width,h.height,0,g,_,null)}}else if(c){y&&b&&d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let e=0;e<6;e++){C=f[e].mipmaps;for(let n=0;n<C.length;n++){let r=C[n];t.format===1023?y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,_,r.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,g,_,r.data):g===null?Qe(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):d.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,r.data)}}}else{if(C=t.mipmaps,y&&b){C.length>0&&S++;let e=Ae(f[0]);d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,e.width,e.height)}for(let e=0;e<6;e++)if(u){y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,f[e].width,f[e].height,g,_,f[e].data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,f[e].width,f[e].height,0,g,_,f[e].data);for(let t=0;t<C.length;t++){let n=C[t].image[e].image;y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,_,n.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,n.width,n.height,0,g,_,n.data)}}else{y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,f[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,f[e]);for(let t=0;t<C.length;t++){let n=C[t];y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,n.image[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,n.image[e])}}}k(t)&&t.mipmapsAutoUpdate===!0&&A(l.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function xe(e,t,n,r,i,a){let o=m.convert(n.format,n.colorSpace),s=m.convert(n.type),c=j(n.internalFormat,o,s,n.normalized,n.colorSpace),u=f.get(t),p=f.get(n);if(p.__renderTarget=t,!u.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===l.TEXTURE_3D||i===l.TEXTURE_2D_ARRAY?d.texImage3D(i,a,c,e,n,t.depth,0,o,s,null):d.texImage2D(i,a,c,e,n,0,o,s,null)}d.bindFramebuffer(l.FRAMEBUFFER,e),De(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,r,i,p.__webglTexture,0,Ee(t)):(i===l.TEXTURE_2D||i>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,r,i,p.__webglTexture,a),d.bindFramebuffer(l.FRAMEBUFFER,null)}function Se(e,t,n){if(l.bindRenderbuffer(l.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=M(t.stencilBuffer,i),o=t.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;De(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Ee(t),a,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,Ee(t),a,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,a,t.width,t.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,o,l.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=m.convert(i.format,i.colorSpace),o=m.convert(i.type),s=j(i.internalFormat,a,o,i.normalized,i.colorSpace);De(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Ee(t),s,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,Ee(t),s,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,s,t.width,t.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function Ce(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(l.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=f.get(t.depthTexture);i.__renderTarget=t;let a=r?t.depthTexture.image[0]:t.depthTexture.image;i.__webglTexture&&a.width===t.width&&a.height===t.height||(a.width=t.width,a.height=t.height,t.depthTexture.needsUpdate=!0),r?de(t.depthTexture,0):ue(t.depthTexture,0);let o=i.__webglTexture,s=Ee(t),c=r?l.TEXTURE_CUBE_MAP_POSITIVE_X+n:l.TEXTURE_2D,u=t.depthTexture.format===1027?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)De(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else if(t.depthTexture.format===1027)De(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function we(e){let t=f.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)Ce(t.__webglFramebuffer[n],e,n);else e.texture.mipmaps.length>0?Ce(t.__webglFramebuffer[0],e,0):Ce(t.__webglFramebuffer,e,0)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=l.createRenderbuffer(),Se(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];l.bindRenderbuffer(l.RENDERBUFFER,i),l.framebufferRenderbuffer(l.FRAMEBUFFER,r,l.RENDERBUFFER,i)}}else if(e.texture.mipmaps.length>0?d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[0]):d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=l.createRenderbuffer(),Se(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,r),l.framebufferRenderbuffer(l.FRAMEBUFFER,n,l.RENDERBUFFER,r)}d.bindFramebuffer(l.FRAMEBUFFER,null)}let Te=[];function Ee(e){return Math.min(p.maxSamples,e.samples)}function De(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function Oe(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function ke(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Ct.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&Qe(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):$e(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ae(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=F;return e>=p.maxTextures&&Qe(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),F+=1,e},this.resetTextureUnits=function(){F=0},this.getTextureUnits=function(){return F},this.setTextureUnits=function(e){F=e},this.setTexture2D=ue,this.setTexture2DArray=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?ye(n,e,t):(e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),d.bindTexture(l.TEXTURE_2D_ARRAY,n.__webglTexture,l.TEXTURE0+t))},this.setTexture3D=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?ye(n,e,t):d.bindTexture(l.TEXTURE_3D,n.__webglTexture,l.TEXTURE0+t)},this.setTextureCube=de,this.rebindTextures=function(e,t,n){let r=f.get(e);t!==void 0&&xe(r.__webglFramebuffer,e,e.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),n!==void 0&&we(e)},this.setupRenderTarget=function(e){let t=e.texture,n=f.get(e),r=f.get(t);e.addEventListener(`dispose`,re),te(e);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=l.createTexture()),r.__version=t.version,h.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=l.createFramebuffer()}else n.__webglFramebuffer[e]=l.createFramebuffer()}else{if(t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=l.createFramebuffer()}else n.__webglFramebuffer=l.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=f.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=l.createTexture(),h.memory.textures++)}if(e.samples>0&&De(e)===!1){n.__webglMultisampledFramebuffer=l.createFramebuffer(),n.__webglColorRenderbuffer=[],d.bindFramebuffer(l.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=m.convert(r.format,r.colorSpace),o=m.convert(r.type),s=j(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),c=Ee(e);l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,e.width,e.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+t,l.RENDERBUFFER,n.__webglColorRenderbuffer[t])}l.bindRenderbuffer(l.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=l.createRenderbuffer(),Se(n.__webglDepthRenderbuffer,e,!0)),d.bindFramebuffer(l.FRAMEBUFFER,null)}}if(a){d.bindTexture(l.TEXTURE_CUBE_MAP,r.__webglTexture),he(l.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)xe(n.__webglFramebuffer[r][i],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else xe(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);k(t)?A(l.TEXTURE_CUBE_MAP):t.mipmaps.length>0&&l.texParameteri(l.TEXTURE_CUBE_MAP,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=f.get(r),o=l.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(o,a.__webglTexture),he(o,r),xe(n.__webglFramebuffer,e,r,l.COLOR_ATTACHMENT0+t,o,0),k(r)&&A(o)}d.unbindTexture()}else{let i=l.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(i,r.__webglTexture),he(i,t),t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)xe(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,i,r);else xe(n.__webglFramebuffer,e,t,l.COLOR_ATTACHMENT0,i,0);k(t)?A(i):t.mipmaps.length>0&&l.texParameteri(i,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}e.depthBuffer&&we(e)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=ee(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(e){if(e.samples>0){if(De(e)===!1){let t=e.textures,n=e.width,r=e.height,i=l.COLOR_BUFFER_BIT,a=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,o=f.get(e),s=t.length>1;if(s)for(let e=0;e<t.length;e++)d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,null),d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,null,0);d.bindFramebuffer(l.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer),e.texture.mipmaps.length>0?d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=l.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=l.STENCIL_BUFFER_BIT)),s){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,o.__webglColorRenderbuffer[c]);let e=f.get(t[c]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0)}l.blitFramebuffer(0,0,n,r,0,0,n,r,i,l.NEAREST),_===!0&&(Te.length=0,Te.push(l.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&Te.push(a),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,Te))}if(d.bindFramebuffer(l.READ_FRAMEBUFFER,null),d.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),s)for(let e=0;e<t.length;e++){d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=f.get(t[e]).__webglTexture;d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,n,0)}d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&_){let t=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[t])}}},this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=De,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ae(t):ie(t))}C.clear(),b.clear()}}function Pu(e,t){function n(n,r=``){let i,a=Ct.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Fu=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Iu=`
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

}`,Lu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Gi(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ao({vertexShader:Fu,fragmentShader:Iu,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new H(new vo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ru=class extends rt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new Lu,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new R,k=null,A=null,ee=new ms;ee.viewport=new Pt;let j=new ms;j.viewport=new Pt;let M=[ee,j],N=new xs,te=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new hn,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new hn,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new hn,C[e]=t),t.getHandSpace()};function ne(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function re(){r.removeEventListener(`select`,ne),r.removeEventListener(`selectstart`,ne),r.removeEventListener(`selectend`,ne),r.removeEventListener(`squeeze`,ne),r.removeEventListener(`squeezestart`,ne),r.removeEventListener(`squeezeend`,ne),r.removeEventListener(`end`,re),r.removeEventListener(`inputsourceschange`,ie);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}te=null,P=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,F.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&Qe(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&Qe(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if(r=u,r!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,ne),r.addEventListener(`selectstart`,ne),r.addEventListener(`selectend`,ne),r.addEventListener(`squeeze`,ne),r.addEventListener(`squeezestart`,ne),r.addEventListener(`squeezeend`,ne),r.addEventListener(`end`,re),r.addEventListener(`inputsourceschange`,ie),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new It(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new Ui(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new It(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),F.setContext(r),F.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ie(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function ae(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),N.near=j.near=ee.near=t,N.far=j.far=ee.far=n,(te!==N.near||P!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),te=N.near,P=N.far),N.layers.mask=e.layers.mask|6,ee.layers.mask=N.layers.mask&-5,j.layers.mask=N.layers.mask&-3;let i=e.parent,a=N.cameras;ae(N,i);for(let e=0;e<a.length;e++)ae(a[e],i);N.projectionMatrix.copy(ee.projectionMatrix),N.projectionMatrixInverse.copy(ee.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),oe(e,N,i)};function oe(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ot*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(N)},this.getCameraTexture=function(e){return v[e]};let se=null;function ce(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==N.cameras.length&&(N.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=M[n];o===void 0&&(o=new ms,o.layers.enable(n),o.viewport=new Pt,M[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(N.matrix.copy(o.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),i===!0&&N.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new Gi,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}se&&se(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}let F=new Is;F.setAnimationLoop(ce),this.setAnimationLoop=function(e){se=e},this.dispose=function(){}}},zu=new zt,Bu=new vt;Bu.set(-1,0,0,0,1,0,0,0,1);function Vu(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Eo(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(zu.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Bu),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Hu(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?Qe(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):Qe(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Uu=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Wu=null;function Gu(){return Wu===null&&(Wu=new ci(Uu,16,16,k,g),Wu.name=`DFG_LUT`,Wu.minFilter=o,Wu.magFilter=o,Wu.wrapS=t,Wu.wrapT=t,Wu.generateMipmaps=!1,Wu.needsUpdate=!0),Wu}var Ku=class{constructor(e={}){let{canvas:t=Je(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:b=l}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=b,C=new Set([ee,A,O]),w=new Set([l,m,f,y,_,v]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},k=null,j=null,M=[],N=[],te=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,ne=!1,re=null,ie=null,ae=null,oe=null;this._outputColorSpace=Re;let se=0,ce=0,F=null,le=-1,ue=null,de=new Pt,fe=new Pt,pe=null,me=new V(0),he=0,ge=t.width,_e=t.height,ve=1,ye=null,be=null,xe=new Pt(0,0,ge,_e),Se=new Pt(0,0,ge,_e),Ce=!1,we=new xi,Te=new Ci,Ee=!1,De=!1,Oe=new zt,ke=new z,Ae=new Pt,je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Me=!1;function Ne(){return F===null?ve:1}let I=n;function Pe(e,n){return t.getContext(e,n)}let Fe,Ie,L,Le,ze,Be,Ve,He,Ue,Ge,Ke,qe,Ye,Ze,et,nt,rt,it,at,ot,st,ct,lt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,ft,!1),t.addEventListener(`webglcontextrestored`,pt,!1),t.addEventListener(`webglcontextcreationerror`,mt,!1),I===null){let t=`webgl2`;if(I=Pe(t,e),I===null)throw Pe(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ut()}catch(e){throw t.removeEventListener(`webglcontextlost`,ft,!1),t.removeEventListener(`webglcontextrestored`,pt,!1),t.removeEventListener(`webglcontextcreationerror`,mt,!1),$e(`WebGLRenderer: `+e.message),e}function ut(){Fe=new fc(I),Fe.init(),st=new Pu(I,Fe),Ie=new Ks(I,Fe,e,st),L=new Mu(I,Fe),Ie.reversedDepthBuffer&&h&&L.buffers.depth.setReversed(!0),ie=I.createFramebuffer(),ae=I.createFramebuffer(),oe=I.createFramebuffer(),Le=new hc(I),ze=new fu,Be=new Nu(I,Fe,L,ze,Ie,st,Le),Ve=new dc(P),He=new Ls(I),ct=new Ws(I,He),Ue=new pc(I,He,Le,ct),Ge=new _c(I,Ue,He,ct,Le),it=new gc(I,Ie,Be),et=new qs(ze),Ke=new du(P,Ve,Fe,Ie,ct,et),qe=new Vu(P,ze),Ye=new gu,Ze=new Cu(Fe),rt=new Us(P,Ve,L,Ge,x,s),nt=new ju(P,Ge,Ie),lt=new Hu(I,Le,Ie,L),at=new Gs(I,Fe,Le),ot=new mc(I,Fe,Le),Le.programs=Ke.programs,P.capabilities=Ie,P.extensions=Fe,P.properties=ze,P.renderLists=Ye,P.shadowMap=nt,P.state=L,P.info=Le}S!==1009&&(te=new yc(S,t.width,t.height,o,r,i));let dt=new Ru(P,I);this.xr=dt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=Fe.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Fe.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(e){e!==void 0&&(ve=e,this.setSize(ge,_e,!1))},this.getSize=function(e){return e.set(ge,_e)},this.setSize=function(e,n,r=!0){dt.isPresenting?Qe(`WebGLRenderer: Can't change size while VR device is presenting.`):(ge=e,_e=n,t.width=Math.floor(e*ve),t.height=Math.floor(n*ve),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),te!==null&&te.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ge*ve,_e*ve).floor()},this.setDrawingBufferSize=function(e,n,r){ge=e,_e=n,ve=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)$e(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){Qe(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}te.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(de)},this.getViewport=function(e){return e.copy(xe)},this.setViewport=function(e,t,n,r){e.isVector4?xe.set(e.x,e.y,e.z,e.w):xe.set(e,t,n,r),L.viewport(de.copy(xe).multiplyScalar(Ne()).round())},this.getScissor=function(e){return e.copy(Se)},this.setScissor=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),L.scissor(fe.copy(Se).multiplyScalar(Ne()).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(e){L.setScissorTest(Ce=e)},this.setOpaqueSort=function(e){ye=e},this.setTransparentSort=function(e){be=e},this.getClearColor=function(e){return e.copy(rt.getClearColor())},this.setClearColor=function(){rt.setClearColor(...arguments)},this.getClearAlpha=function(){return rt.getClearAlpha()},this.setClearAlpha=function(){rt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(F!==null){let t=F.texture.format;e=C.has(t)}if(e){let e=F.texture.type,t=w.has(e),n=rt.getClearColor(),r=rt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,I.clearBufferuiv(I.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,I.clearBufferiv(I.COLOR,0,E))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),re=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ft,!1),t.removeEventListener(`webglcontextrestored`,pt,!1),t.removeEventListener(`webglcontextcreationerror`,mt,!1),rt.dispose(),Ye.dispose(),Ze.dispose(),Be.dispose(),ze.dispose(),Ve.dispose(),Ge.dispose(),Ue.dispose(),ct.dispose(),lt.dispose(),Ke.dispose(),dt.dispose(),dt.removeEventListener(`sessionstart`,bt),dt.removeEventListener(`sessionend`,xt),St.stop()};function ft(e){e.preventDefault(),Xe(`WebGLRenderer: Context Lost.`),ne=!0}function pt(){Xe(`WebGLRenderer: Context Restored.`),ne=!1;let e=Le.autoReset,t=nt.enabled,n=nt.autoUpdate,r=nt.needsUpdate,i=nt.type;ut(),Le.autoReset=e,nt.enabled=t,nt.autoUpdate=n,nt.needsUpdate=r,nt.type=i}function mt(e){$e(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function R(e){let t=e.target;t.removeEventListener(`dispose`,R),ht(t)}function ht(e){gt(e),ze.remove(e)}function gt(e){let t=ze.get(e).programs;t!==void 0&&(t.forEach(function(e){Ke.releaseProgram(e)}),e.isShaderMaterial&&Ke.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=je);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Ft(e,t,n,r,i);L.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ue.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ct.setup(i,r,s,n,c);let h,g=at;if(c!==null&&(h=He.get(c),g=ot,g.setIndex(h)),i.isMesh)r.wireframe===!0?(L.setLineWidth(r.wireframeLinewidth*Ne()),g.setMode(I.LINES)):g.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),L.setLineWidth(e*Ne()),i.isLineSegments?g.setMode(I.LINES):i.isLineLoop?g.setMode(I.LINE_LOOP):g.setMode(I.LINE_STRIP)}else i.isPoints?g.setMode(I.POINTS):i.isSprite&&g.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(Fe.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?He.get(c).bytesPerElement:1,o=ze.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function _t(e,t,n,r){re!==null&&e.isNodeMaterial&&re.setObject(r,e),Ee===!0&&et.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,At(e,t,r),e.side=0,e.needsUpdate=!0,At(e,t,r),e.side=2):At(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),re!==null&&re.renderStart(e,t,n),j=Ze.get(n),j.init(t),N.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),re!==null&&re.updateLights(j.state.lightsArray),De=this.localClippingEnabled,Ee=et.init(this.clippingPlanes,De),Ee===!0&&et.setGlobalState(this.clippingPlanes,t),re!==null&&nt.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];_t(o,n,t,e),r.add(o)}else _t(i,n,t,e),r.add(i)}}),j=N.pop(),re!==null&&re.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=ze.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Fe.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let vt=null;function yt(e){vt&&vt(e)}function bt(){St.stop()}function xt(){St.start()}let St=new Is;St.setAnimationLoop(yt),typeof self<`u`&&St.setContext(self),this.setAnimationLoop=function(e){vt=e,dt.setAnimationLoop(e),e===null?St.stop():St.start()},dt.addEventListener(`sessionstart`,bt),dt.addEventListener(`sessionend`,xt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){$e(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ne===!0)return;re!==null&&re.renderStart(e,t);let n=dt.enabled===!0&&dt.isPresenting===!0,r=te!==null&&(F===null||n)&&te.begin(P,F);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(te===null||te.isCompositing()===!1)&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(t),t=dt.getCamera()),e.isScene===!0&&e.onBeforeRender(P,e,t,F),j=Ze.get(e,N.length),j.init(t),j.state.textureUnits=Be.getTextureUnits(),N.push(j),Oe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Te.setFromArrayCamera(t):we.setFromProjectionMatrix(Oe,We,t.reversedDepth),De=this.localClippingEnabled,Ee=et.init(this.clippingPlanes,De),k=Ye.get(e,M.length),k.init(),M.push(k),this.info.render.frame++,dt.enabled===!0&&dt.isPresenting===!0){let e=P.xr.getDepthSensingMesh();e!==null&&wt(e,t,-1/0,P.sortObjects)}wt(e,t,0,P.sortObjects),k.finish(),re!==null&&re.updateLights(j.state.lightsArray),P.sortObjects===!0&&k.sort(ye,be),Me=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,Me&&rt.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),Ee===!0&&et.beginShadows();let i=j.state.shadowsArray;if(nt.render(i,e,t),Ee===!0&&et.endShadows(),(r&&te.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Et(n,r,e,i[t]);Me&&rt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Tt(k,e,n,n.viewport)}}else r.length>0&&Et(n,r,e,t),Me&&rt.render(e),Tt(k,e,t)}F!==null&&ce===0&&(Be.updateMultisampleRenderTarget(F),Be.updateRenderTargetMipmap(F)),r&&te.end(P),e.isScene===!0&&e.onAfterRender(P,e,t),ct.resetDefaultState(),le=-1,ue=null,N.pop(),N.length>0?(j=N[N.length-1],Be.setTextureUnits(j.state.textureUnits),Ee===!0&&et.setGlobalState(P.clippingPlanes,j.state.camera)):j=null,M.pop(),k=M.length>0?M[M.length-1]:null,re!==null&&re.renderEnd()};function wt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Te:we;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Ae.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Oe);let i=Ge.update(e),a=e.material;a.visible&&k.push(e,i,a,n,Ae.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Te:we;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ge.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Ae.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Ae.copy(e.boundingSphere.center)),Ae.applyMatrix4(e.matrixWorld).applyMatrix4(Oe)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,Ae.z,s,t)}}else a.visible&&k.push(e,i,a,n,Ae.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)wt(i[e],t,n,r)}function Tt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),Ee===!0&&et.setGlobalState(P.clippingPlanes,n),r&&L.viewport(de.copy(r)),i.length>0&&Dt(i,t,n),a.length>0&&Dt(a,t,n),o.length>0&&Dt(o,t,n),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function Et(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=Fe.has(`EXT_color_buffer_half_float`)||Fe.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new It(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,Ie.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ct.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||de;a.setSize(o.z*P.transmissionResolutionScale,o.w*P.transmissionResolutionScale);let s=P.getRenderTarget(),u=P.getActiveCubeFace(),d=P.getActiveMipmapLevel();P.setRenderTarget(a),P.getClearColor(me),he=P.getClearAlpha(),he<1&&P.setClearColor(0xffffff,.5),P.clear(),Me&&rt.render(n);let f=P.toneMapping;P.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),Ee===!0&&et.setGlobalState(P.clippingPlanes,r),Dt(e,n,r),Be.updateMultisampleRenderTarget(a),Be.updateRenderTargetMipmap(a),Fe.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Ot(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Be.updateMultisampleRenderTarget(a),Be.updateRenderTargetMipmap(a))}P.setRenderTarget(s,u,d),P.setClearColor(me,he),p!==void 0&&(r.viewport=p),P.toneMapping=f}function Dt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Ot(o,t,n,s,l,c)}}function Ot(e,t,n,r,i,a){re!==null&&i.isNodeMaterial&&re.setObject(e,i),e.onBeforeRender(P,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(P,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=2):P.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(P,t,n,r,i,a)}function kt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function At(e,t,n){t.isScene!==!0&&(t=je);let r=ze.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=Ke.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=Ke.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ve.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,R),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Nt(e,s),d}else s.uniforms=Ke.getUniforms(e),re!==null&&e.isNodeMaterial&&re.build(e,n,s),e.onBeforeCompile(s,P),d=Ke.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=et.uniform),Nt(e,s),r.needsLights=Rt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=kt(j.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function jt(e,t,n,r,i){let a=ze.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=At(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Mt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Ol.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Nt(e,t){let n=ze.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Ft(e,t,n,r,i){t.isScene!==!0&&(t=je),Be.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=F===null?P.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Ct.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ve.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(h=P.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=ze.get(r),y=j.state.lights;if(Ee===!0&&(De===!0||e!==ue)){let t=e===ue&&r.id===le;et.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==et.numPlanes||v.numIntersection!==et.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===kt(j.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?jt(r,t,i,s,h):At(r,t,i),re&&r.isNodeMaterial&&re.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(L.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==le&&(le=r.id,w=!0),C||ue!==e){L.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(I,`projectionMatrix`,e.projectionMatrix),E.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(I,ke.setFromMatrixPosition(e.matrixWorld)),Ie.logarithmicDepthBuffer&&E.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),ue!==e&&(ue=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(I,`sunShadowMap`,y.state.sunShadowMap,Be),y.state.directionalShadowMap.length>0&&E.setValue(I,`directionalShadowMap`,y.state.directionalShadowMap,Be),y.state.spotShadowMap.length>0&&E.setValue(I,`spotShadowMap`,y.state.spotShadowMap,Be),y.state.pointShadowMap.length>0&&E.setValue(I,`pointShadowMap`,y.state.pointShadowMap,Be)),i.isSkinnedMesh){E.setOptional(I,i,`bindMatrix`),E.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(I,`boneTexture`,e.boneTexture,Be))}i.isBatchedMesh&&(E.setOptional(I,i,`batchingTexture`),E.setValue(I,`batchingTexture`,i._matricesTexture,Be),E.setOptional(I,i,`batchingIdTexture`),E.setValue(I,`batchingIdTexture`,i._indirectTexture,Be),E.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(I,`batchingColorTexture`,i._colorsTexture,Be));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&it.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=Gu()),w){if(E.setValue(I,`toneMappingExposure`,P.toneMappingExposure),v.needsLights&&Lt(O,T),a&&r.fog===!0&&qe.refreshFogUniforms(O,a),qe.refreshMaterialUniforms(O,r,ve,_e,j.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of j.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}Ol.upload(I,Mt(v),O,Be)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Ol.upload(I,Mt(v),O,Be),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(I,`center`,i.center),E.setValue(I,`modelViewMatrix`,i.modelViewMatrix),E.setValue(I,`normalMatrix`,i.normalMatrix),E.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];lt.update(n,S),lt.bind(n,S)}}return S}function Lt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Rt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return se},this.getActiveMipmapLevel=function(){return ce},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(e,t,n){let r=ze.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),ze.get(e.texture).__webglTexture=t,ze.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=ze.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){F=e,se=t,ce=n;let r=null,i=!1,a=!1;if(e){let o=ze.get(e);if(o.__useDefaultFramebuffer!==void 0){L.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest,L.viewport(de),L.scissor(fe),L.setScissorTest(pe),le=-1;return}if(o.__webglFramebuffer===void 0)Be.setupRenderTarget(e);else if(o.__hasExternalTextures)Be.rebindTextures(e,ze.get(e.texture).__webglTexture,ze.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&ze.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Be.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=ze.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Be.useMultisampledRTT(e)===!1?ze.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest}else de.copy(xe).multiplyScalar(ve).floor(),fe.copy(Se).multiplyScalar(ve).floor(),pe=Ce;if(n!==0&&(r=ie),L.bindFramebuffer(I.FRAMEBUFFER,r)&&L.drawBuffers(e,r),L.viewport(de),L.scissor(fe),L.setScissorTest(pe),i){let r=ze.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=ze.get(e.textures[t]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=ze.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}le=-1};function Bt(e){let t=ze.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ie.textureFormatReadable(e.format),t.__typeReadable=Ie.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){$e(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=ze.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){L.bindFramebuffer(I.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=Bt(o);if(u.__formatReadable===!1){$e(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){$e(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,st.convert(c),st.convert(l),a)}finally{let e=F===null?null:ze.get(F).__webglFramebuffer;L.bindFramebuffer(I.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=ze.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){L.bindFramebuffer(I.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let d=Bt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,f),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,st.convert(l),st.convert(u),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);let p=F===null?null:ze.get(F).__webglFramebuffer;L.bindFramebuffer(I.FRAMEBUFFER,p);let m=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await tt(I,m,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,f),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(f),I.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Be.setTexture2D(e,0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),L.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=st.convert(t.format),_=st.convert(t.type),v;t.isData3DTexture?(Be.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Be.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(Be.setTexture2D(t,0),v=I.TEXTURE_2D),L.activeTexture(I.TEXTURE0),L.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),L.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),L.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=L.getParameter(I.UNPACK_ROW_LENGTH),b=L.getParameter(I.UNPACK_IMAGE_HEIGHT),x=L.getParameter(I.UNPACK_SKIP_PIXELS),S=L.getParameter(I.UNPACK_SKIP_ROWS),C=L.getParameter(I.UNPACK_SKIP_IMAGES);L.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),L.pixelStorei(I.UNPACK_SKIP_PIXELS,l),L.pixelStorei(I.UNPACK_SKIP_ROWS,u),L.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=ze.get(e),r=ze.get(t),h=ze.get(n.__renderTarget),g=ze.get(r.__renderTarget);L.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ze.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ze.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.DEPTH_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||ze.has(e)){let n=ze.get(e),r=ze.get(t);L.bindFramebuffer(I.READ_FRAMEBUFFER,ae),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,oe);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.COLOR_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);L.pixelStorei(I.UNPACK_ROW_LENGTH,y),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),L.pixelStorei(I.UNPACK_SKIP_PIXELS,x),L.pixelStorei(I.UNPACK_SKIP_ROWS,S),L.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&I.generateMipmap(v),L.unbindTexture()},this.initRenderTarget=function(e){ze.get(e).__webglFramebuffer===void 0&&Be.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Be.setTextureCube(e,0):e.isData3DTexture?Be.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Be.setTexture2DArray(e,0):Be.setTexture2D(e,0),L.unbindTexture()},this.resetState=function(){se=0,ce=0,F=null,L.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return We}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ct._getUnpackColorSpace()}},qu=(e,t)=>e+Math.random()*(t-e),Ju=e=>e[Math.floor(Math.random()*e.length)],Yu=class{ctx;noise;style;bus;shell;out;wind;leaves;surf;cicada;trem;gust=.5;gustAt=0;nextCall=0;nextPing=0;nextHoot=0;lastSwell=0;crickets=[];world;constructor(e,t,n,r=`A`){this.ctx=e,this.noise=n,this.style=r,this.out=e.createGain(),this.out.connect(t),this.shell=e.createBiquadFilter(),this.shell.type=`lowpass`,this.shell.frequency.value=16e3,this.shell.connect(this.out),this.bus=e.createGain(),this.bus.connect(this.shell),this.wind=this.bed(`bandpass`,350,.5,.6),this.leaves=this.bed(`highpass`,2600,.5,1.1),this.surf=this.bed(`lowpass`,500,.6,.5),this.cicada=this.bed(`bandpass`,5200,7,1);let i=e.createGain();i.gain.value=.5,this.cicada.gain.disconnect(),this.cicada.gain.connect(i).connect(this.bus),this.trem=e.createOscillator(),this.trem.type=`square`,this.trem.frequency.value=42;let a=e.createGain();a.gain.value=.5,this.trem.connect(a).connect(i.gain),this.trem.start();for(let e=0;e<3;e++)this.crickets.push({next:0,period:qu(.55,.9),hz:qu(4300,4900),pan:-.7+e*.7+qu(-.15,.15)})}bed(e,t,n,r){let i=this.ctx,a=i.createBufferSource();a.buffer=this.noise,a.loop=!0,a.playbackRate.value=r*qu(.9,1.1);let o=i.createBiquadFilter();o.type=e,o.frequency.value=t,o.Q.value=n;let s=i.createGain();return s.gain.value=0,a.connect(o).connect(s).connect(this.bus),a.start(0,Math.random()*2),{filter:o,gain:s}}setStyle(e){this.style=e}update(e){let t=this.ctx.currentTime,n=e.air*e.near;if(this.shell.frequency.setTargetAtTime(e.inShip?650:16e3,t,.15),this.out.gain.setTargetAtTime(e.inShip?.45:1,t,.15),this.world){this.scenic(e,t);return}this.gusts(t);let r=this.gust;this.wind.gain.gain.setTargetAtTime(e.air*(.03+.06*r)*(.7+1.1*(1-e.near)),t,1.2),this.wind.filter.frequency.setTargetAtTime(260+300*r+200*(1-e.near),t,1.5);let i=n*e.lush*(.004+.03*r*r);this.leaves.gain.gain.setTargetAtTime(i*qu(.5,1.4),t,.06);let a=7.3,o=t%a/a,s=.5-.5*Math.cos(o*Math.PI*2),c=e.coast*e.air*(.4+.6*e.near);this.surf.gain.gain.setTargetAtTime(c*(.025+.09*s*s),t,.3),this.surf.filter.frequency.setTargetAtTime(280+800*s,t,.3),this.lastSwell<.6&&o>=.6&&c>.02&&this.wash(t,c),this.lastSwell=o;let l=n*e.dry*e.day,u=.55+.45*Math.sin(t*.35);this.cicada.gain.gain.setTargetAtTime(l*u*(this.style===`A`?.05:.045),t,.4),this.cicada.filter.frequency.setTargetAtTime(this.style===`A`?5200:1900,t,.2),this.cicada.filter.Q.setTargetAtTime(this.style===`A`?7:4,t,.2),this.trem.frequency.setTargetAtTime(this.style===`A`?42:13,t,.2);let d=n*e.day*Math.min(1,.35+.9*e.lush+.3*(1-e.dry)-.25*e.coast);t>=this.nextCall&&(d>.04&&Math.random()<.4+.6*d&&(this.style===`A`?this.bird:this.warble).call(this,t+.05,d),this.nextCall=t+qu(.8,3.5)/(.3+d));let f=n*(1-e.day)*(1-.5*e.coast);if(this.style===`A`)for(let e of this.crickets)for(e.next<t&&(e.next=t+qu(0,e.period));e.next<t+.25;)f>.03&&this.chirp(e.next,e,f),e.next+=e.period*qu(.93,1.07);else t>=this.nextPing&&(f>.05&&this.ping(t+.05,f),this.nextPing=t+qu(.7,3.2)),t>=this.nextHoot&&(f>.1&&e.lush+(1-e.dry)>.6&&this.hoot(t+.05,f),this.nextHoot=t+qu(5,13))}setWorld(e){this.world=e}gusts(e){e>=this.gustAt&&(this.gust=qu(.15,1),this.gustAt=e+qu(1.5,5))}scenic(e,t){let n=this.world;this.gusts(t);let r=this.gust,i=e.near,a=e.air,o=n===`eis`?1.2:n===`wueste`?1.5:.8;this.wind.gain.gain.setTargetAtTime(a*(.04+.07*r)*o*(.6+.6*(1-i)),t,1.2),this.wind.filter.frequency.setTargetAtTime(n===`eis`?1e3+400*r:n===`wueste`?320+200*r:160+120*r,t,1.5);let s=n===`wueste`?a*i*(.004+.035*r*r):0;this.leaves.filter.frequency.setTargetAtTime(3600,t,.5),this.leaves.gain.gain.setTargetAtTime(s*qu(.5,1.4),t,.06);let c=.6+.4*Math.sin(t*.23);this.surf.gain.gain.setTargetAtTime(n===`vulkan`?a*(.1+.05*c):0,t,.5),this.surf.filter.frequency.setTargetAtTime(90+40*r,t,.5),this.cicada.gain.gain.setTargetAtTime(0,t,.4),n===`eis`&&t>=this.nextPing&&(a*i>.05&&this.ping(t+.05,1),this.nextPing=t+qu(3,9)),n===`vulkan`&&t>=this.nextHoot&&(a*i>.05&&this.crack(t+.05,a*i),this.nextHoot=t+qu(2,6))}crack(e,t){let n=this.ctx,r=n.createBufferSource();r.buffer=this.noise,r.playbackRate.value=qu(.8,1.6);let i=n.createBiquadFilter();i.type=`highpass`,i.frequency.value=qu(900,1800);let a=n.createGain();a.gain.setValueAtTime(1e-4,e),a.gain.exponentialRampToValueAtTime(.05*t,e+.004),a.gain.exponentialRampToValueAtTime(1e-4,e+qu(.08,.2)),r.connect(i).connect(a).connect(this.voice(qu(-.8,.8),Math.random()*.5)),r.start(e,Math.random()*1.5),r.stop(e+.25)}silence(){let e=this.ctx.currentTime;this.out.gain.setTargetAtTime(0,e,.1)}voice(e,t){let n=this.ctx,r=n.createBiquadFilter();r.type=`lowpass`,r.frequency.value=9e3-t*6e3;let i=n.createStereoPanner();return i.pan.value=e,r.connect(i).connect(this.bus),r}note(e,t,n,r,i,a,o=`sine`,s=.01){let c=this.ctx,l=c.createOscillator();l.type=o,l.frequency.setValueAtTime(n,t),l.frequency.exponentialRampToValueAtTime(r,t+i);let u=c.createGain();return u.gain.setValueAtTime(1e-4,t),u.gain.exponentialRampToValueAtTime(a,t+Math.min(s,i*.4)),u.gain.exponentialRampToValueAtTime(1e-4,t+i),l.connect(u).connect(e),l.start(t),l.stop(t+i+.02),l}wash(e,t){let n=this.ctx,r=n.createBufferSource();r.buffer=this.noise,r.loop=!0;let i=n.createBiquadFilter();i.type=`bandpass`,i.Q.value=.6,i.frequency.setValueAtTime(2600,e),i.frequency.exponentialRampToValueAtTime(800,e+2.4);let a=n.createGain();a.gain.setValueAtTime(1e-4,e),a.gain.exponentialRampToValueAtTime(.05*t,e+.5),a.gain.exponentialRampToValueAtTime(1e-4,e+2.6),r.connect(i).connect(a).connect(this.bus),r.start(e,Math.random()),r.stop(e+2.7)}bird(e,t){let n=Math.random(),r=this.voice(qu(-.8,.8),n),i=(.035+.035*t)*(1-.6*n),a=Math.floor(Math.random()*3),o=qu(.9,1.15);if(a===0){let t=3+Math.floor(Math.random()*4);for(let n=0;n<t;n++)this.note(r,e+n*.11,4300*o,3e3*o,.07,i)}else if(a===1)this.note(r,e,2350*o,2450*o,.18,i,`sine`,.03),this.note(r,e+.24,2900*o,3150*o,.3,i,`sine`,.03),Math.random()<.5&&this.note(r,e+.62,2900*o,3150*o,.3,i*.8,`sine`,.03);else{let t=10+Math.floor(Math.random()*6);for(let n=0;n<t;n++)this.note(r,e+n*.045,(n%2?3300:3700)*o,(n%2,3500*o),.032,i*(1-n/(t*1.6)))}}chirp(e,t,n){let r=this.ctx,i=this.voice(t.pan,.2),a=r.createOscillator();a.frequency.value=t.hz;let o=r.createGain(),s=.012+.016*n;o.gain.setValueAtTime(0,e);for(let t=0;t<3;t++){let n=e+t*.045;o.gain.setValueAtTime(0,n),o.gain.linearRampToValueAtTime(s,n+.006),o.gain.linearRampToValueAtTime(0,n+.022)}a.connect(o).connect(i),a.start(e),a.stop(e+.16)}warble(e,t){let n=this.ctx,r=Math.random(),i=this.voice(qu(-.8,.8),r),a=(.03+.03*t)*(1-.6*r),o=Math.floor(Math.random()*3);if(o===0){let t=qu(700,1200),r=qu(.5,.9),o=this.note(i,e,t,t*qu(1.3,1.7),r,a,`triangle`,.08),s=n.createOscillator(),c=n.createGain();s.frequency.value=qu(9,14),c.gain.value=t*.07,s.connect(c).connect(o.frequency),s.start(e),s.stop(e+r+.02)}else if(o===1){let t=2+Math.floor(Math.random()*2),n=qu(1300,1800);for(let r=0;r<t;r++)this.note(i,e+r*.42,n*(1+r*.12),n*.4*(1+r*.12),.34,a,`sine`,.02)}else{let t=4+Math.floor(Math.random()*4),n=qu(900,1400);for(let r=0;r<t;r++)this.note(i,e+r*.08+qu(0,.03),n*qu(.9,1.1),n*2.2,.06,a*.8,`sine`,.005)}}ping(e,t){let n=this.voice(qu(-.9,.9),Math.random()*.6),r=Ju([1568,1760,2093,2349,2637,3136]),i=.012+.02*t;this.note(n,e,r,r*.995,qu(1.4,2.4),i,`sine`,.004),this.note(n,e,r*2.76,r*2.74,.7,i*.3,`sine`,.004)}hoot(e,t){let n=this.voice(qu(-.7,.7),.5),r=qu(280,360),i=.03+.03*t;this.note(n,e,r*1.04,r,.38,i,`sine`,.08),this.note(n,e+.6,r*1.04,r*.94,.5,i*.9,`sine`,.08)}},Xu=(e,t)=>e+Math.random()*(t-e),Zu=class{ctx;noise;style;sources=[];out;run;nextPop=0;constructor(e,t,n,r=`A`){this.ctx=e,this.noise=n,this.style=r,this.out=e.createGain(),this.out.connect(t),this.run=r===`A`?this.buildA():r===`B`?this.buildB():this.buildC()}update(e){this.run(e,this.ctx.currentTime)}dispose(){let e=this.ctx.currentTime;this.out.gain.setTargetAtTime(0,e,.05);for(let t of this.sources)t.stop(e+.3);setTimeout(()=>this.out.disconnect(),400)}loop(e,t,n,r=1){let i=this.ctx,a=i.createBufferSource();a.buffer=this.noise,a.loop=!0,a.playbackRate.value=r*Xu(.85,1.15);let o=i.createBiquadFilter();o.type=e,o.frequency.value=t,o.Q.value=n;let s=i.createGain();return s.gain.value=0,a.connect(o).connect(s).connect(this.out),a.start(0,Math.random()*2),this.sources.push(a),{filter:o,gain:s}}osc(e,t,n){let r=this.ctx.createOscillator();r.type=e,r.frequency.value=t;let i=this.ctx.createGain();return i.gain.value=0,r.connect(i).connect(n),r.start(),this.sources.push(r),{o:r,g:i}}lowpass(e,t=this.out){let n=this.ctx.createBiquadFilter();return n.type=`lowpass`,n.frequency.value=e,n.connect(t),n}buildA(){let e=this.loop(`lowpass`,300,1.1,1),t=this.osc(`sawtooth`,48,this.lowpass(240)),n=this.osc(`triangle`,600,this.lowpass(3e3));return(r,i)=>{let a=r.engine,o=.1,s=r.carry;e.gain.gain.setTargetAtTime(a*.35*s,i,o),e.filter.frequency.setTargetAtTime((r.hover?200:300)+a*1400,i,o),t.o.frequency.setTargetAtTime((r.hover?52:42)+a*50,i,o),t.g.gain.setTargetAtTime(a*.09*s,i,o),n.o.frequency.setTargetAtTime(500+a*900,i,.3),n.g.gain.setTargetAtTime(a*.018*s,i,o)}}buildB(){let e=this.ctx,t=e.createGain();t.gain.value=.78;let n=this.lowpass(900,t);t.connect(this.out);let r=e.createOscillator(),i=e.createGain();r.frequency.value=5,i.gain.value=.22,r.connect(i).connect(t.gain),r.start(),this.sources.push(r);let a=this.osc(`sine`,90,n),o=this.osc(`sine`,90.6,n),s=this.osc(`triangle`,135,n),c=this.osc(`sine`,45,this.out),l=this.loop(`highpass`,3500,.7,1);return(e,t)=>{let i=e.engine,u=.12,d=e.carry,f=(e.hover?96:84)+i*70;a.o.frequency.setTargetAtTime(f,t,u),o.o.frequency.setTargetAtTime(f*1.007,t,u),s.o.frequency.setTargetAtTime(f*1.5,t,u),c.o.frequency.setTargetAtTime(f/2,t,u),a.g.gain.setTargetAtTime(i*.1*d,t,u),o.g.gain.setTargetAtTime(i*.1*d,t,u),s.g.gain.setTargetAtTime(i*i*.05*d,t,u),c.g.gain.setTargetAtTime(i*.12*d,t,u),n.frequency.setTargetAtTime((e.hover?700:1e3)+i*1600,t,u),r.frequency.setTargetAtTime(4+i*11,t,.2),l.gain.gain.setTargetAtTime(i*(e.hover?.02:.012)*d,t,u)}}buildC(){let e=this.ctx,t=this.loop(`lowpass`,200,.6,.5),n=this.loop(`bandpass`,700,.8,.8),r=this.osc(`sine`,34,this.out),i=e.createGain();i.gain.value=.5;let a=this.loop(`bandpass`,1800,1,1.2);a.gain.disconnect(),a.gain.connect(i).connect(this.out);let o=e.createOscillator(),s=e.createGain();return o.type=`sawtooth`,o.frequency.value=17,s.gain.value=.5,o.connect(s).connect(i.gain),o.start(),this.sources.push(o),(e,i)=>{let s=e.engine,c=.12,l=e.carry;t.gain.gain.setTargetAtTime(s*.3*l,i,c),t.filter.frequency.setTargetAtTime((e.hover?150:230)+s*1100,i,c),n.gain.gain.setTargetAtTime(s*s*.06*l,i,c),n.filter.frequency.setTargetAtTime((e.hover?500:750)+s*900,i,c),r.o.frequency.setTargetAtTime(32+s*24,i,c),r.g.gain.setTargetAtTime(s*.1*l,i,c),a.gain.gain.setTargetAtTime(s**1.6*.05*l,i,c),o.frequency.setTargetAtTime(Xu(12,26),i,.05),i>=this.nextPop&&(s>.25&&l>.05&&this.pop(i+.02,s*l),this.nextPop=i+Xu(.04,.4)/(.2+s))}}pop(e,t){let n=this.ctx,r=n.createBufferSource();r.buffer=this.noise;let i=n.createBiquadFilter();i.type=`highpass`,i.frequency.value=Xu(1200,2400);let a=n.createGain();a.gain.value=0,a.gain.setValueAtTime(0,e),a.gain.linearRampToValueAtTime(.03*t,e+.002),a.gain.linearRampToValueAtTime(0,e+.02),r.connect(i).connect(a).connect(this.out),r.start(e,Math.random()*1.5),r.stop(e+.03)}},Qu=e=>440*2**((e-69)/12),$u=[[45,52,59,60,64],[41,48,52,57,59],[40,47,54,55,62],[42,50,57,64,66]],ed=[69,72,76,79,81,83,88],td=[76,83,81],nd=11,rd=class{ctx;out;pad;send;timer=null;nextChord=0;nextBell=0;nextSignal=0;chord=0;droneGain;constructor(e,t){this.ctx=e,this.out=e.createGain(),this.out.gain.value=0,this.out.connect(t);let n=Math.floor(e.sampleRate*4.5),r=e.createBuffer(2,n,e.sampleRate);for(let e=0;e<2;e++){let t=r.getChannelData(e);for(let e=0;e<n;e++)t[e]=(Math.random()*2-1)*(1-e/n)**2.2}let i=e.createConvolver();i.buffer=r;let a=e.createGain();a.gain.value=.7,i.connect(a).connect(this.out);let o=e.createDelay(2);o.delayTime.value=.86;let s=e.createGain();s.gain.value=.38;let c=e.createBiquadFilter();c.type=`lowpass`,c.frequency.value=1500,o.connect(c).connect(s).connect(o),c.connect(this.out),this.send=e.createGain(),this.send.connect(i),this.send.connect(o),this.pad=e.createBiquadFilter(),this.pad.type=`lowpass`,this.pad.frequency.value=1100,this.pad.connect(this.out),this.pad.connect(this.send),this.droneGain=e.createGain(),this.droneGain.gain.value=0;let l=e.createBiquadFilter();l.type=`lowpass`,l.frequency.value=260;let u=e.createOscillator();u.frequency.value=.05;let d=e.createGain();d.gain.value=120,u.connect(d).connect(l.frequency),u.start();for(let[t,n]of[[33,`sawtooth`],[40,`triangle`]]){let r=e.createOscillator();r.type=n,r.frequency.value=Qu(t),r.connect(l),r.start()}l.connect(this.droneGain).connect(this.out),this.droneGain.connect(this.send)}setVolume(e){this.out.gain.setTargetAtTime(e*.55,this.ctx.currentTime,1.2)}start(){if(this.timer!==null)return;let e=this.ctx.currentTime+.2;this.nextChord=e,this.nextBell=e+4,this.nextSignal=e+25+Math.random()*30,this.droneGain.gain.setTargetAtTime(.035,e,3),this.timer=window.setInterval(()=>this.tick(),250)}stop(){this.timer!==null&&(clearInterval(this.timer),this.timer=null,this.droneGain.gain.setTargetAtTime(0,this.ctx.currentTime,1))}tick(){let e=this.ctx.currentTime;for(;this.nextChord<e+1;)this.playChord($u[this.chord],this.nextChord),this.chord=(this.chord+(Math.random()<.75?1:3))%$u.length,this.nextChord+=nd;for(;this.nextBell<e+1;)this.playBell(ed[Math.random()*ed.length|0],this.nextBell,.04),this.nextBell+=2.5+Math.random()*6;for(;this.nextSignal<e+1;)td.forEach((e,t)=>this.playBell(e,this.nextSignal+t*.42,.05,!0)),this.nextSignal+=50+Math.random()*60}playChord(e,t){let n=this.ctx;e.forEach((e,r)=>{let i=n.createGain(),a=t+r*.35;i.gain.setValueAtTime(0,a),i.gain.linearRampToValueAtTime(.04,a+3.5),i.gain.setValueAtTime(.04,t+nd-1),i.gain.linearRampToValueAtTime(0,t+16),i.connect(this.pad);for(let[r,o]of[[`triangle`,-7],[`sine`,5]]){let s=n.createOscillator();s.type=r,s.frequency.value=Qu(e),s.detune.value=o,s.connect(i),s.start(a),s.stop(t+16+.1)}})}playBell(e,t,n,r=!1){let i=this.ctx,a=i.createGain(),o=r?5:3.8;a.gain.setValueAtTime(1e-4,t),a.gain.exponentialRampToValueAtTime(n,t+.02),a.gain.exponentialRampToValueAtTime(1e-4,t+o),a.connect(this.send),a.connect(this.out);let s=r?[[1,1],[2.76,.3],[5.4,.12]]:[[1,1],[2.01,.25],[3.98,.08]];for(let[n,r]of s){let s=i.createOscillator();s.frequency.value=Qu(e)*n;let c=i.createGain();c.gain.value=r,s.connect(c).connect(a),s.start(t),s.stop(t+o+.1)}}},id=(e,t)=>e+Math.random()*(t-e),ad=class{ctx;out;noise;style;foot=1;constructor(e,t,n,r=`A`){this.ctx=e,this.out=t,this.noise=n,this.style=r}step(e,t,n=!1,r=this.ctx.currentTime){let i=r;if(this.style===`heute`){t>.05&&this.thump(i,.06+Math.random()*.05,900+Math.random()*500);return}if(e!==`suit`&&t<.05)return;this.foot=-this.foot;let a=this.foot*.08,o=this.style===`B`,s=(o?3:1.8)*(n?1.25:1)*id(.8,1.15)*(e===`suit`?1:Math.min(1,t*1.2)),c=id(.88,1.12);switch(e){case`grass`:if(this.burst(i,`bandpass`,1500*c,.7,.006,.09,.05*s,a),this.burst(i+.025,`highpass`,4200*c,.7,.004,.07,.016*s,a),this.thud(i,85*c,.09,.03*s,a),o)for(let e=0;e<3;e++)this.burst(i+id(.01,.07),`bandpass`,id(2800,4200),4,.001,.012,.03*s,a);break;case`sand`:if(this.burst(i,`lowpass`,1300*c,.5,.02,.17,.07*s,a),this.thud(i,70*c,.08,.018*s,a),o)for(let e=0;e<9;e++)this.burst(i+id(.01,.13),`highpass`,id(4500,6500),.7,.001,.008,.016*s,a);break;case`rock`:this.burst(i,`bandpass`,2700*c,2,.001,.03,.06*s,a),this.thud(i,140*c,.08,.05*s,a,60),o&&(this.tock(i,720*c,.05,.018*s,a),this.burst(i+.045,`bandpass`,1200*c,1.2,.01,.07,.02*s,a));break;case`snow`:{let e=o?12:6;for(let t=0;t<e;t++)this.burst(i+id(0,.14),`bandpass`,id(900,1900),3,.002,.016,.1*s,a);this.burst(i,`lowpass`,600*c,.6,.01,.12,.06*s,a);break}case`suit`:this.thud(i,55*c,.16,.06*s,0,30),this.burst(i,`lowpass`,260*c,.7,.004,.07,.04*s,0),o&&this.tock(i+.02,180*c,.04,.012*s,0)}}burst(e,t,n,r,i,a,o,s){let c=this.ctx,l=c.createBufferSource();l.buffer=this.noise,l.playbackRate.value=id(.8,1.2);let u=c.createBiquadFilter();u.type=t,u.frequency.value=n,u.Q.value=r;let d=c.createGain();d.gain.setValueAtTime(1e-4,e),d.gain.exponentialRampToValueAtTime(Math.max(2e-4,o),e+i),d.gain.exponentialRampToValueAtTime(1e-4,e+i+a);let f=c.createStereoPanner();f.pan.value=s,l.connect(u).connect(d).connect(f).connect(this.out),l.start(e,Math.random()*1.5),l.stop(e+i+a+.02)}thud(e,t,n,r,i,a=35){let o=this.ctx,s=o.createOscillator();s.frequency.setValueAtTime(t,e),s.frequency.exponentialRampToValueAtTime(a,e+n);let c=o.createGain();c.gain.setValueAtTime(1e-4,e),c.gain.exponentialRampToValueAtTime(Math.max(2e-4,r),e+.006),c.gain.exponentialRampToValueAtTime(1e-4,e+n);let l=o.createStereoPanner();l.pan.value=i,s.connect(c).connect(l).connect(this.out),s.start(e),s.stop(e+n+.02)}tock(e,t,n,r,i){let a=this.ctx,o=a.createOscillator();o.type=`triangle`,o.frequency.value=t;let s=a.createGain();s.gain.setValueAtTime(1e-4,e),s.gain.exponentialRampToValueAtTime(Math.max(2e-4,r),e+.002),s.gain.exponentialRampToValueAtTime(1e-4,e+n);let c=a.createStereoPanner();c.pan.value=i,o.connect(s).connect(c).connect(this.out),o.start(e),o.stop(e+n+.02)}thump(e,t,n){let r=this.ctx,i=r.createBufferSource();i.buffer=this.noise,i.playbackRate.value=.6+Math.random()*.5;let a=r.createBiquadFilter();a.type=`lowpass`,a.frequency.value=n+t*1500;let o=r.createGain();o.gain.setValueAtTime(1e-4,e),o.gain.exponentialRampToValueAtTime(.05+t*.5,e+.008),o.gain.exponentialRampToValueAtTime(1e-4,e+.08+t*.35),i.connect(a).connect(o).connect(this.out),i.start(e,Math.random()),i.stop(e+.6);let s=r.createOscillator();s.frequency.setValueAtTime(90+t*40,e),s.frequency.exponentialRampToValueAtTime(35,e+.25);let c=r.createGain();c.gain.setValueAtTime(1e-4,e),c.gain.exponentialRampToValueAtTime(.04+t*.5,e+.01),c.gain.exponentialRampToValueAtTime(1e-4,e+.3),s.connect(c).connect(this.out),s.start(e),s.stop(e+.35)}},od={ambience:`A`,steps:`A`,engine:`B`},sd=class{ctx=null;sfx;musicBus;noise;engine;ambience;steps;wind;muffle;music=null;soundOn=!0;musicOn=!0;soundVolume=1;musicVolume=1;init(){if(this.ctx){this.ctx.resume();return}let e=window.AudioContext;if(!e)return;let t=this.ctx=new e({latencyHint:`interactive`}),n=t.createGain();n.gain.value=.8,this.muffle=t.createBiquadFilter(),this.muffle.type=`lowpass`,this.muffle.frequency.value=2e4,this.muffle.Q.value=.7,n.connect(this.muffle).connect(t.destination),this.sfx=t.createGain(),this.sfx.connect(n),this.musicBus=t.createGain(),this.musicBus.connect(n),this.noise=t.createBuffer(1,t.sampleRate*2,t.sampleRate);let r=this.noise.getChannelData(0);for(let e=0;e<r.length;e++)r[e]=Math.random()*2-1;let i=(e,n,r=.7)=>{let i=t.createBufferSource();i.buffer=this.noise,i.loop=!0,i.playbackRate.value=.7+Math.random()*.6;let a=t.createBiquadFilter();a.type=e,a.frequency.value=n,a.Q.value=r;let o=t.createGain();return o.gain.value=0,i.connect(a).connect(o).connect(this.sfx),i.start(),{gain:o,filter:a}};this.engine=new Zu(t,this.sfx,this.noise,od.engine),this.ambience=new Yu(t,this.sfx,this.noise,od.ambience),this.steps=new ad(t,this.sfx,this.noise,od.steps),this.wind=i(`bandpass`,400,.6),this.music=new rd(t,this.musicBus),this.apply()}configure(e,t,n=1,r=1){this.soundOn=e,this.musicOn=t,this.soundVolume=n,this.musicVolume=r,this.apply()}apply(){this.ctx&&(this.sfx.gain.setTargetAtTime(this.soundOn?this.soundVolume**2:0,this.ctx.currentTime,.05),this.music?.setVolume(this.musicOn?this.musicVolume**2:0),this.musicOn?this.music?.start():this.music?.stop())}setPaused(e){this.ctx&&(e?this.ctx.suspend():this.ctx.resume())}update(e){if(!this.ctx)return;let t=this.ctx.currentTime;this.muffle.frequency.setTargetAtTime(2e4-19200*e.submerged,t,.25);let n=e.inShip?.35+.65*e.air:e.air*.6;this.engine.update({engine:e.engine,hover:e.hover,carry:n}),this.ambience.setWorld(e.scenery),this.ambience.update({air:e.air,day:e.day,near:e.near,coast:e.coast,lush:e.lush,dry:e.dry,inShip:e.inShip});let r=Math.min(1,e.airSpeed/60);this.wind.gain.gain.setTargetAtTime(r*r*.35*e.air,t,.2),this.wind.filter.frequency.setTargetAtTime(250+e.airSpeed*12,t,.2)}thump(e,t=600){if(!this.ctx||!this.soundOn)return;let n=this.ctx,r=n.currentTime,i=Math.min(1,e),a=n.createBufferSource();a.buffer=this.noise,a.playbackRate.value=.6+Math.random()*.5;let o=n.createBiquadFilter();o.type=`lowpass`,o.frequency.value=t+i*1500;let s=n.createGain();s.gain.setValueAtTime(1e-4,r),s.gain.exponentialRampToValueAtTime(.05+i*.5,r+.008),s.gain.exponentialRampToValueAtTime(1e-4,r+.08+i*.35),a.connect(o).connect(s).connect(this.sfx),a.start(r,Math.random()),a.stop(r+.6);let c=n.createOscillator();c.frequency.setValueAtTime(90+i*40,r),c.frequency.exponentialRampToValueAtTime(35,r+.25);let l=n.createGain();l.gain.setValueAtTime(1e-4,r),l.gain.exponentialRampToValueAtTime(.04+i*.5,r+.01),l.gain.exponentialRampToValueAtTime(1e-4,r+.3),c.connect(l).connect(this.sfx),c.start(r),c.stop(r+.35)}explode(e){if(!this.ctx||!this.soundOn)return;let t=this.ctx,n=t.currentTime,r=.25+.75*e,i=t.createBufferSource();i.buffer=this.noise,i.loop=!0,i.playbackRate.value=.5;let a=t.createBiquadFilter();a.type=`lowpass`,a.frequency.setValueAtTime(4e3,n),a.frequency.exponentialRampToValueAtTime(500,n+.4),a.frequency.exponentialRampToValueAtTime(70,n+3.5);let o=t.createGain();o.gain.setValueAtTime(1e-4,n),o.gain.exponentialRampToValueAtTime(.9*r,n+.01),o.gain.exponentialRampToValueAtTime(.35*r,n+.5),o.gain.exponentialRampToValueAtTime(1e-4,n+4),i.connect(a).connect(o).connect(this.sfx),i.start(n),i.stop(n+4.1);let s=t.createOscillator();s.frequency.setValueAtTime(70,n),s.frequency.exponentialRampToValueAtTime(24,n+1.2);let c=t.createGain();c.gain.setValueAtTime(1e-4,n),c.gain.exponentialRampToValueAtTime(.8*r,n+.02),c.gain.exponentialRampToValueAtTime(1e-4,n+1.5),s.connect(c).connect(this.sfx),s.start(n),s.stop(n+1.6);for(let e=0;e<4;e++)setTimeout(()=>this.thump(.25+Math.random()*.3,1200),500+e*350+Math.random()*300)}hop(){if(!this.ctx||!this.soundOn)return;let e=this.ctx,t=e.currentTime,n=e.createOscillator();n.type=`triangle`,n.frequency.setValueAtTime(230,t),n.frequency.exponentialRampToValueAtTime(720,t+.2),n.frequency.exponentialRampToValueAtTime(560,t+.32);let r=e.createOscillator(),i=e.createGain();r.frequency.value=22,i.gain.value=30,r.connect(i).connect(n.frequency);let a=e.createGain();a.gain.setValueAtTime(1e-4,t),a.gain.exponentialRampToValueAtTime(.11,t+.02),a.gain.exponentialRampToValueAtTime(1e-4,t+.34),n.connect(a).connect(this.sfx),n.start(t),r.start(t),n.stop(t+.36),r.stop(t+.36)}hiss(e){if(!this.ctx||!this.soundOn)return;let t=this.ctx,n=t.currentTime,r=t.createBufferSource();r.buffer=this.noise;let i=t.createBiquadFilter();i.type=`bandpass`,i.Q.value=.9,i.frequency.setValueAtTime(e?1800:3200,n),i.frequency.exponentialRampToValueAtTime(e?3600:1500,n+.35);let a=t.createGain();a.gain.setValueAtTime(1e-4,n),a.gain.exponentialRampToValueAtTime(.07,n+.05),a.gain.exponentialRampToValueAtTime(1e-4,n+.4),r.connect(i).connect(a).connect(this.sfx),r.start(n,Math.random()),r.stop(n+.45),setTimeout(()=>this.thump(.08,2500),420)}step(e,t,n){this.ctx&&this.soundOn&&this.steps.step(e,t,n)}pulse(){if(!this.ctx||!this.soundOn)return;let e=this.ctx,t=e.currentTime,n=e.createOscillator();n.type=`sine`,n.frequency.setValueAtTime(150,t),n.frequency.exponentialRampToValueAtTime(75,t+.9);let r=e.createGain();r.gain.setValueAtTime(1e-4,t),r.gain.exponentialRampToValueAtTime(.22,t+.04),r.gain.exponentialRampToValueAtTime(1e-4,t+1.1),n.connect(r).connect(this.sfx),n.start(t),n.stop(t+1.15);let i=e.createBufferSource();i.buffer=this.noise;let a=e.createBiquadFilter();a.type=`bandpass`,a.Q.value=2,a.frequency.setValueAtTime(500,t),a.frequency.exponentialRampToValueAtTime(2600,t+1.2);let o=e.createGain();o.gain.setValueAtTime(1e-4,t),o.gain.exponentialRampToValueAtTime(.05,t+.1),o.gain.exponentialRampToValueAtTime(1e-4,t+1.2),i.connect(a).connect(o).connect(this.sfx),i.start(t,Math.random()),i.stop(t+1.25)}chime(e,t,n=1.2){if(!this.ctx||!this.soundOn||t<=.01)return;let r=this.ctx,i=r.currentTime;e.forEach((a,o)=>{for(let[s,c]of[[1,1],[2.01,.25]]){let l=r.createOscillator();l.type=`sine`,l.frequency.value=a*s;let u=r.createGain(),d=i+o*.04;u.gain.setValueAtTime(1e-4,d),u.gain.exponentialRampToValueAtTime(.1*t*c/Math.sqrt(e.length),d+.02),u.gain.exponentialRampToValueAtTime(1e-4,d+n*(s>1?.5:1)),l.connect(u).connect(this.sfx),l.start(d),l.stop(d+n+.05)}})}tick(e){if(!this.ctx||!this.soundOn)return;let t=this.ctx,n=t.currentTime,r=t.createOscillator();r.type=`triangle`,r.frequency.value=520+e*700;let i=t.createGain();i.gain.setValueAtTime(1e-4,n),i.gain.exponentialRampToValueAtTime(.04,n+.005),i.gain.exponentialRampToValueAtTime(1e-4,n+.07),r.connect(i).connect(this.sfx),r.start(n),r.stop(n+.08)}tone(e){if(!this.ctx||!this.soundOn)return;let t=this.ctx,n=t.currentTime,r={info:[988,1319],land:[659,880,1319],warn:[494,370],found:[784,1175,1568],insight:[523,659,784,1047,1319]}[e],i=e===`insight`?.13:.1,a=e===`insight`?.7:.18;r.forEach((r,o)=>{let s=t.createOscillator();s.type=e===`warn`?`triangle`:`sine`,s.frequency.value=r;let c=t.createGain(),l=n+o*i;c.gain.setValueAtTime(1e-4,l),c.gain.exponentialRampToValueAtTime(.08,l+.01),c.gain.exponentialRampToValueAtTime(1e-4,l+a),s.connect(c).connect(this.sfx),s.start(l),s.stop(l+a+.02)})}},cd=class{handlers=new Map;on(e,t){let n=this.handlers.get(e)??[];return n.push(t),this.handlers.set(e,n),()=>{let n=this.handlers.get(e);n&&n.splice(n.indexOf(t),1)}}emit(e,t){for(let n of[...this.handlers.get(e)??[]])n(t)}},ld=()=>new cd,ud=class{canvas;keys;down=new Set;hits=new Set;dx=0;dy=0;wheelY=0;constructor(e,t){this.canvas=e,this.keys=t,addEventListener(`keydown`,e=>{e.metaKey||((e.code===`Tab`||e.code===`Space`||e.code===`F2`||e.code.startsWith(`Arrow`))&&e.preventDefault(),e.repeat||this.hits.add(e.code),this.down.add(e.code))}),addEventListener(`keyup`,e=>this.down.delete(e.code)),addEventListener(`blur`,()=>this.down.clear()),addEventListener(`wheel`,e=>{document.pointerLockElement===this.canvas&&(this.wheelY+=e.deltaY)},{passive:!0}),addEventListener(`mousedown`,e=>{document.pointerLockElement===this.canvas&&this.hits.add(`Mouse${e.button}`)}),addEventListener(`mousemove`,e=>{document.pointerLockElement===this.canvas&&(this.dx+=e.movementX,this.dy+=e.movementY)})}held(e){return this.keys.codes(e).some(e=>this.down.has(e))}axis(e,t){return+!!this.held(t)-!!this.held(e)}hit(e){return this.keys.codes(e).some(e=>this.hits.has(e))}hitKey(e){return this.hits.has(e)}mouse(){let e={dx:this.dx,dy:this.dy};return this.dx=this.dy=0,e}wheel(){let e=this.wheelY;return this.wheelY=0,e}endFrame(){this.hits.clear()}},dd=[{id:`fuss`,label:`Zu Fuß`},{id:`schiff`,label:`Im Schiff`},{id:`flug`,label:`Flug und All`},{id:`karte`,label:`Karten`},{id:`ueberall`,label:`Überall`}],fd=[`fuss`,`schiff`,`flug`,`karte`],pd=[`fuss`,`schiff`],md=[`schiff`,`flug`],hd=[`fuss`,`schiff`,`flug`],gd=[{id:`vor`,label:`Vorwärts, Schub, Karte hoch`,group:`fuss`,where:[`fuss`,`schiff`,`flug`,`karte`],key:`KeyW`,fixed:[`ArrowUp`]},{id:`zurueck`,label:`Zurück, Schub zurück, Karte runter`,group:`fuss`,where:[`fuss`,`schiff`,`flug`,`karte`],key:`KeyS`,fixed:[`ArrowDown`]},{id:`links`,label:`Links drehen, seitwärts links`,group:`fuss`,where:hd,key:`KeyA`,fixed:[`ArrowLeft`]},{id:`rechts`,label:`Rechts drehen, seitwärts rechts`,group:`fuss`,where:hd,key:`KeyD`,fixed:[`ArrowRight`]},{id:`rennen`,label:`Rennen`,group:`fuss`,where:[`fuss`],key:`ShiftLeft`,fixed:[`ShiftRight`]},{id:`boost`,label:`Boost, im All der Pulsantrieb`,group:`schiff`,where:md,key:`ShiftLeft`,fixed:[`ShiftRight`]},{id:`hoch`,label:`Springen, auftauchen, steigen`,group:`fuss`,where:hd,key:`Space`},{id:`runter`,label:`Tauchen, sinken`,group:`fuss`,where:hd,key:`KeyC`},{id:`einsteigen`,label:`Einsteigen, aussteigen`,group:`fuss`,where:pd,key:`KeyE`,teilt:[`analysieren`]},{id:`analysieren`,label:`Analysieren (halten)`,group:`fuss`,where:[`fuss`],key:`KeyE`,teilt:[`einsteigen`]},{id:`abbauen`,label:`Abbauen (halten)`,group:`fuss`,where:[`fuss`],key:`KeyB`},{id:`modul`,label:`Modul aufstellen`,group:`fuss`,where:[`fuss`],key:`KeyP`},{id:`ansicht`,label:`Ansicht wechseln, Cockpit`,group:`fuss`,where:pd,key:`KeyV`},{id:`rollen-links`,label:`Rollen links`,group:`schiff`,where:[`flug`],key:`KeyQ`},{id:`rollen-rechts`,label:`Rollen rechts`,group:`schiff`,where:[`flug`],key:`KeyE`},{id:`bremsen`,label:`Bremsen bis zum Stillstand`,group:`schiff`,where:md,key:`KeyX`},{id:`landen`,label:`Starten, landen`,group:`schiff`,where:[`schiff`],key:`KeyG`},{id:`automatik`,label:`Landeautomatik`,group:`schiff`,where:[`schiff`],key:`KeyL`},{id:`horizont`,label:`Künstlicher Horizont`,group:`schiff`,where:md,key:`KeyH`},{id:`vorspulen`,label:`Eine Minute vorspulen (gelandet im Schiff)`,group:`schiff`,where:[`schiff`],key:`KeyZ`},{id:`abstimmen-rauf`,label:`Empfänger höher abstimmen`,group:`schiff`,where:[`schiff`],key:`BracketRight`},{id:`abstimmen-runter`,label:`Empfänger tiefer abstimmen`,group:`schiff`,where:[`schiff`],key:`BracketLeft`},{id:`scan`,label:`Scan-Puls`,group:`ueberall`,where:fd.slice(0,3),key:`KeyF`},{id:`foto`,label:`Foto vom Fund`,group:`ueberall`,where:fd.slice(0,3),key:`KeyR`},{id:`notruf`,label:`Notruf (zweimal drücken)`,group:`ueberall`,where:fd.slice(0,3),key:`KeyN`},{id:`ziel`,label:`Ziel wählen`,group:`flug`,where:fd,key:`KeyT`,fixed:[`Enter`,`Mouse0`]},{id:`karte`,label:`Planeten- oder Systemkarte`,group:`ueberall`,where:fd,key:`KeyM`},{id:`system`,label:`Systemkarte von überall`,group:`ueberall`,where:fd,key:`KeyO`},{id:`kodex`,label:`Codex`,group:`ueberall`,where:fd,key:`Tab`},{id:`inventar`,label:`Inventar`,group:`ueberall`,where:fd,key:`KeyK`},{id:`station`,label:`Forschungsstation (im Schiff)`,group:`ueberall`,where:fd,key:`KeyI`}],_d=[`Escape`,`F2`,`F5`,`F11`,`F12`,`MetaLeft`,`MetaRight`,`ControlLeft`,`ControlRight`,`AltLeft`,`AltRight`,`ContextMenu`];function vd(e){return!e||_d.includes(e)?!1:/^(Key[A-Z]|Digit[0-9]|Numpad[0-9]|Shift(Left|Right)|Space|Tab|Enter|Backspace|Bracket(Left|Right)|Semicolon|Quote|Comma|Period|Slash|Backslash|Minus|Equal|Backquote|F([3-9]|10))$/.test(e)}function yd(e){let t={Space:`Leertaste`,Tab:`Tab`,Enter:`Enter`,Backspace:`⌫`,Escape:`Esc`,ShiftLeft:`Shift`,ShiftRight:`Shift`,ControlLeft:`Strg`,ControlRight:`Strg`,AltLeft:`Alt`,AltRight:`Alt`,ArrowUp:`↑`,ArrowDown:`↓`,ArrowLeft:`←`,ArrowRight:`→`,BracketLeft:`[`,BracketRight:`]`,Semicolon:`;`,Quote:`'`,Comma:`,`,Period:`.`,Slash:`/`,Backslash:`\\`,Minus:`-`,Equal:`=`,Backquote:"`",Mouse0:`Linke Maustaste`};return t[e]?t[e]:e.startsWith(`Key`)?e.slice(3):e.startsWith(`Digit`)?e.slice(5):e.startsWith(`Numpad`)?`Ziffernblock ${e.slice(6)}`:e}var bd=e=>gd.find(t=>t.id===e);function xd(e,t){return[t,...e.fixed??[]]}function Sd(e,t){return e.where.some(e=>t.where.includes(e))}var Cd=class{keys=new Map;constructor(e={}){for(let e of gd)this.keys.set(e.id,e.key);for(let[t,n]of Object.entries(e))bd(t)&&n&&vd(n)&&this.keys.set(t,n)}key(e){return this.keys.get(e)??bd(e)?.key??``}codes(e){let t=bd(e);return t?xd(t,this.key(e)):[]}check(e,t){let n=bd(e);if(!n||!vd(t))return{ok:!1,reason:`reserved`};let r=[];for(let i of gd)i.id!==e&&Sd(n,i)&&(n.teilt?.includes(i.id)||i.teilt?.includes(n.id)||xd(i,this.key(i.id)).includes(t)&&r.push(i));return r.length?{ok:!1,reason:`belegt`,with:r}:{ok:!0}}set(e,t,n=!1){let r=this.check(e,t);if(r.ok)return this.keys.set(e,t),r;if(r.reason===`belegt`&&n&&r.with.length===1){let n=r.with[0],i=this.key(e);return this.keys.set(n.id,i),this.keys.set(e,t),{ok:!0}}return r}reset(e){for(let t of gd)e&&t.id!==e||this.keys.set(t.id,t.key)}changed(){let e={};for(let t of gd)this.key(t.id)!==t.key&&(e[t.id]=this.key(t.id));return e}},wd=[{id:`stele`,name:`Stele der Kartografen`,category:`struktur`,text:`Ein Block aus dunklem, fremdem Stein, glatt geschliffen und älter als alles um ihn herum. Auf der Vorderseite laufen drei leuchtende Linien in einem Punkt zusammen. Beim Scan-Puls summt die Stele kurz und tief.`,photoText:`Auf dem Foto sind die drei Linien klar zu sehen, und man erkennt, dass sie auf einen Punkt zulaufen.`},{id:`kristallader`,name:`Kristallader`,category:`mineral`,text:`Blaue Kristalle wachsen in einer Linie aus dem Boden, wie eine Naht im Fels. Alle Spitzen neigen sich in dieselbe Richtung. Beim Scan-Puls summen sie, und nicht alle gleich: zu den Spitzen hin lauter und heller.`,photoText:`Auf dem Foto neigen alle Spitzen in dieselbe Richtung, und das ist gut zu erkennen.`},{id:`vermessungspunkt`,name:`Vermessungspunkt`,category:`struktur`,text:`Eine Kugel aus dem Stein der Stele, halb im Boden, in einem Kreis aus Platten. Sie antwortet auf den Puls mit einem Akkord. In ihre Oberfläche sind Reihen aus Strichen geschnitten: Abstände und Winkel.`,photoText:`Auf dem Foto liegen die Striche in Reihen, und die Kugel steht im Kreis aus Platten.`},{id:`steinring`,name:`Steinring`,category:`struktur`,text:`Aufrechte Platten aus rotbraunem Stein, zu einem Kreis gesetzt. Der Sand hat sich an einer Seite angehäuft, an der anderen ist er weggeweht. Beim Scan-Puls klingt der Ring leise nach.`,photoText:`Auf dem Foto sieht man, dass der Sand an einer Seite des Rings liegt und an der anderen fehlt.`},{id:`sandglas`,name:`Sandglas`,category:`mineral`,text:`Glasige Krusten, dort wo der Sand im Blitz geschmolzen ist. Die Krusten sind dünn und hart und klingen beim Scan-Puls hell.`,photoText:`Auf dem Foto zeigen sich die glasigen Krusten als helle Flecken im Sand.`},{id:`aschesaeule`,name:`Aschesäule`,category:`struktur`,text:`Eine Säule aus verbackener Asche, schwarz und löchrig, wie ein erstarrter Strom. Oben trägt sie eine Kruste aus Schwefel. Beim Scan-Puls knackt sie.`,photoText:`Auf dem Foto erkennt man die Löcher in der Asche und die gelbe Kruste oben.`},{id:`glutkristall`,name:`Glutkristall`,category:`mineral`,text:`Kristalle, die auch am Tag von innen glühen. Ihr Licht flackert, wenn der Scan-Puls sie trifft, und wird stärker, je näher man ihnen kommt.`,photoText:`Auf dem Foto leuchten die Kristalle im Schatten stärker als im Licht.`},{id:`frostsaeule`,name:`Frostsäule`,category:`struktur`,text:`Eine klare Säule aus Eis, die gerade nach oben wächst. Sie ist kälter als die Luft um sie herum, und beim Scan-Puls hallt sie tief.`,photoText:`Auf dem Foto sieht man, dass die Säule klar ist und das Licht durch sie hindurchbricht.`},{id:`eiswrack`,name:`Eiswrack`,category:`struktur`,text:`Die Reste eines Fahrzeugs, halb im Eis eingefroren. Die Hülle ist dünn und trägt die gleiche Bauart wie das Schiff. Beim Scan-Puls knackt das Eis um die Trümmer.`,photoText:`Auf dem Foto ist das Eis um das Wrack milchig und voller Risse.`},{id:`eisstele`,name:`Eisstele`,category:`struktur`,text:`Eine Stele der Kartografen, zur Hälfte im Eis. Ihre leuchtenden Linien laufen auch hier auf einen Punkt zu. Beim Scan-Puls summt sie tiefer als die auf Dorn.`,photoText:`Auf dem Foto sind die Linien unter dem Eis als blasse Bahnen zu sehen.`},{id:`waermekristall`,name:`Wärmekristall`,category:`mineral`,text:`Ein Kristall aus dem Sand, der die Hitze des Tages in sich speichert und sie nachts langsam wieder abgibt. Beim Scan-Puls ist er warm, auch wenn die Luft um ihn kalt ist.`,photoText:`Auf dem Foto liegt der Kristall im Schatten, und an seinen Kanten glänzt es matt.`},{id:`eiskristall`,name:`Eiskristall`,category:`mineral`,text:`Ein Kristall aus Eis mit scharfen Kanten, der das Licht in Streifen zerlegt. Beim Scan-Puls singt er einen einzelnen hohen Ton.`,photoText:`Auf dem Foto zerlegt der Kristall das Licht in Streifen.`},{id:`schwefelkruste`,name:`Schwefelkruste`,category:`mineral`,text:`Eine gelbe, brüchige Kruste auf dunklem Stein, dort, wo Dämpfe aus einer Spalte aufsteigen. Sie riecht scharf, wenn man sie berührt, und klingt beim Scan-Puls dumpf.`,photoText:`Auf dem Foto ist die gelbe Kruste auf dem dunklen Stein gut zu sehen.`},{id:`tiefenmarke`,name:`Tiefenmarke`,category:`struktur`,text:`Eine Platte aus dem Stein der Stele, auf dem Grund eines Grabens unter dem Meer. Ihre Striche zeigen in drei Richtungen: eine zum Vermessungspunkt an Land, zwei ins flache Meer. Das Wasser hat die Ränder rund geschliffen.`,photoText:`Auf dem Foto liegt die Platte im blauen Licht, und die Striche sind trotz des Wassers gut zu lesen.`},{id:`felsbogen`,name:`Felsbogen`,category:`struktur`,text:`Ein Bogen aus Stein im flachen Meer, zwei Pfeiler und ein Querstück. Das Wasser hat ihn nicht geformt: Seine Kanten sind zu regelmäßig. Oben sitzt ein Kristall, der schwach leuchtet.`,photoText:`Auf dem Foto steht der Bogen im Blau des Meeres, und der Kristall oben gibt ein kleines Licht.`},{id:`riff`,name:`Riff`,category:`struktur`,text:`Ein Riff aus Stein und Korallen, dicht unter der Oberfläche. Zwischen den Brocken glüht ein Stück Kristall, schwach und ruhig. Es liegt auf einer der Linien der Tiefenmarke.`,photoText:`Auf dem Foto brechen die Brocken das Licht von oben, und das Kristallstück glüht unter Wasser.`},{id:`observatorium`,name:`Die Anlage auf Pip`,category:`struktur`,text:`Vier Pfeiler aus glattem Stein stehen im Kreis um eine Säule mit einem Schlitz. Blickt man durch den Schlitz auf Dorn, wenn der Planet über dem Horizont steht, leuchten die Pfeiler auf. Die Anlage hat eine Frequenz: 62, die Frequenz von Dorns Signal.`,photoText:`Auf dem Foto sieht man die Pfeiler im Kreis und den Schlitz der Säule, der auf den Planeten zeigt.`},{id:`schattenzeichen`,name:`Das Schattenzeichen`,category:`struktur`,text:`Auf dem Sand liegt ein Zeichen aus fünf Strichen, das nur im Schatten einer hohen Säule zu sehen ist. Es erscheint, wenn die Sonne tief genug steht und der Schatten den Sand trifft, und verschwindet, wenn er weiterwandert.`,photoText:`Auf dem Foto zeichnet sich das Zeichen im Schatten deutlich ab, im Licht ist es unsichtbar.`},{id:`signalfragment-dorn`,name:`Signalfragment von Dorn`,category:`signal`,text:`Ein Bruchstück aus dem Sand, mit einer Platine, die auf der Frequenz 62 summt. Die Anlage auf Pip hat sie genannt.`,photoText:`Auf dem Foto liegt das Bruchstück schräg im Sand, und die Platine glüht auf.`},{id:`signalfragment-schatten`,name:`Signalfragment aus dem Schatten`,category:`signal`,text:`Ein Bruchstück, das im Sand unter dem Schattenzeichen lag. Es gehört zum selben Gerät wie die anderen Fragmente.`,photoText:`Auf dem Foto liegt das Bruchstück im Sand, dort wo das Zeichen war.`},{id:`resonanzfeld`,name:`Das Resonanzfeld`,category:`struktur`,text:`Vier Kristalle stehen im Kreis auf dem Eis. Regt der Scan-Puls sie einzeln an, klingt jeder mit seinem eigenen Ton, und wer sie in der richtigen Reihe anregt, bringt alle vier zusammen zum Klingen. Das Feld antwortet mit einer Frequenz, die zu den Bruchstücken passt.`,photoText:`Auf dem Foto stehen die vier Kristalle im Kreis, und ihr Licht sammelt sich in der Mitte.`},{id:`signalfragment-glas`,name:`Signalfragment von Glas`,category:`signal`,text:`Ein Bruchstück aus dem Eis am Fuß des Kristallrings. Es gehört zum Gerät, dessen Teile die anderen Fragmente sind. Die Platine summt auf Frequenz 81.`,photoText:`Auf dem Foto liegt das Bruchstück im Eis, und die Platine schimmert hellblau.`},{id:`signalfragment`,name:`Signalfragment`,category:`signal`,text:`Ein Bruchstück aus dem Gehäuse eines fremden Geräts, halb im Sand vergraben. Eine Platine darin summt auf einer einzigen Frequenz, und der Ton wird klar, wenn man sie trifft. Wer den Empfänger im Schiff auf sie stimmt, kann sie aus der Luft finden.`,photoText:`Auf dem Foto liegt das Bruchstück schräg im Sand, und die Platine glüht schwach.`}],Td={mineral:`Mineral`,pflanze:`Pflanze`,tier:`Tier`,struktur:`Struktur`,signal:`Signal`},Ed=[{id:`absturzstelle`,name:`Absturzstelle`,body:`mira`,kind:`start`,dir:{x:-.8272469872445737,y:.16961278997126905,z:-.5356247973842684},flatRadius:30,blend:40},{id:`stele-1`,name:`Stele`,body:`mira`,kind:`spawn`,dir:{x:-.7889149780552994,y:.13899761510674363,z:-.5985756597078135},flatRadius:6,blend:14},{id:`ufer-1`,name:`Ufer`,body:`mira`,kind:`spawn`,dir:{x:-.8135238779374331,y:.29423988012633995,z:-.501599235414965},flatRadius:20,blend:30}],Dd=Ed.find(e=>e.id===`stele-1`),Od=[{id:`stele-1`,body:`mira`,entry:`stele`,shape:`stele`,dir:Dd.dir},{id:`vermessungspunkt-1`,body:`mira`,entry:`vermessungspunkt`,shape:`marker`,dir:{x:-.7709216635464828,y:.1108916580824503,z:-.6272023826823749}},{id:`ader-stele`,body:`mira`,entry:`kristallader`,shape:`vein`,toward:`vermessungspunkt-1`,dir:Dd.dir,skip:10},{id:`ader-sued`,body:`mira`,entry:`kristallader`,shape:`vein`,toward:`vermessungspunkt-1`,dir:{x:-.7778383254366588,y:.07367384781874992,z:-.6241311589958269}},{id:`ader-west`,body:`mira`,entry:`kristallader`,shape:`vein`,toward:`vermessungspunkt-1`,dir:{x:-.7467101084781825,y:.12358414413077096,z:-.6535678795779101}},{id:`tiefenmarke-1`,body:`mira`,entry:`tiefenmarke`,shape:`marker`,dir:{x:-.7635017022306801,y:.41555042632828254,z:-.4943510836128881}},{id:`felsbogen-1`,body:`mira`,entry:`felsbogen`,shape:`arch`,dir:{x:-.8214534442579524,y:.3774084681115384,z:-.4275243701994647}},{id:`riff-1`,body:`mira`,entry:`riff`,shape:`reef`,dir:{x:-.8432744673381506,y:.3251227772171854,z:-.42799924353921803}},{id:`fragment-1`,body:`mira`,entry:`signalfragment`,shape:`wreck`,freq:37,hidden:!0,dir:{x:-.799358,y:.181391,z:-.57282}}],kd=[{id:`mineral-1`,body:`mira`,resource:`mineral`,east:14,north:9},{id:`mineral-2`,body:`mira`,resource:`mineral`,east:-22,north:18},{id:`bio-1`,body:`mira`,resource:`bio`,east:26,north:-14},{id:`kristall-1`,body:`mira`,resource:`kristall`,east:-12,north:-24}],Ad=[{id:`glas-mineral-1`,body:`glas`,resource:`mineral`,east:10,north:4},{id:`glas-mineral-2`,body:`glas`,resource:`mineral`,east:12,north:-6},{id:`glas-bio-1`,body:`glas`,resource:`bio`,east:-4,north:-8},{id:`glas-kristall-1`,body:`glas`,resource:`kristall`,east:-6,north:12}],jd=[{id:`hoehle-1`,body:`mira`,east:-100,north:25,room:5,machine:3}];function Md(e,t,n){let r=Math.max(-1,Math.min(1,t.dot(e.up))),i=Math.sqrt(1-r*r);if(i<1e-9)return{x:0,y:0};let a=Math.acos(r)*n/i;return{x:a*t.dot(e.east),y:a*t.dot(e.north)}}function Nd(e,t,n){let r=Math.hypot(t.x,t.y);if(r<1e-9)return e.up.clone();let i=r/n,a=new z().addScaledVector(e.east,t.x/r).addScaledVector(e.north,t.y/r);return e.up.clone().multiplyScalar(Math.cos(i)).addScaledVector(a,Math.sin(i))}var Pd=280,Fd=[1,2,4,8];function Id(e,t,n){let r=t-t/n,i=e=>Math.max(-r,Math.min(r,e))+0;return{x:i(e.x),y:i(e.y)}}function Ld(e){for(let t of[25,50,100,200,500])if(t*4>=e)return t;return 1e3}var Rd={start:`Startplatz`,site:`Ort`,deposit:`Vorkommen`,find:`Fund`,cave:`Höhle`};function zd(e,t,n){let r=e-t;if(r<0){let e=Math.min(1,-r/60);return[Math.round(40-25*e),Math.round(120-80*e),Math.round(170-90*e)]}let i=Math.min(1,r/90),a=95+85*i,o=160+-10*i,s=90+30*i,c=Math.max(.55,Math.min(1.25,n));return[Math.round(a*c),Math.round(o*c),Math.round(s*c)]}var Bd=class{el;canvas;side;ground=new Map;fogCanvas=document.createElement(`canvas`);zoomStep=0;open=!1;constructor(e){this.el=document.createElement(`div`),this.el.id=`planetmap`,this.el.className=`hidden`;let t=document.createElement(`div`);t.className=`planetmap-card`,this.canvas=document.createElement(`canvas`),this.canvas.width=800,this.canvas.height=800,this.side=document.createElement(`div`),this.side.className=`planetmap-side`,t.append(this.canvas,this.side),this.el.append(t),e.append(this.el);let n=0;addEventListener(`wheel`,e=>{this.open&&(n+=e.deltaY,Math.abs(n)<40||(this.zoomBy(-Math.sign(n)),n=0))},{passive:!0})}toggle(e=!this.open){this.open=e,this.el.classList.toggle(`hidden`,!e)}zoomBy(e){this.zoomStep=Math.max(0,Math.min(Fd.length-1,this.zoomStep+Math.sign(e)))}groundOf(e){let t=this.ground.get(e.key);if(t)return t;let n=document.createElement(`canvas`);n.width=n.height=Pd;let r=n.getContext(`2d`),i=r.createImageData(Pd,Pd),a=2*e.half/Pd,o=new Float32Array(79524);for(let t=0;t<282;t++)for(let n=0;n<282;n++)o[t*282+n]=e.height({x:-e.half+(n-.5)*a,y:e.half-(t-.5)*a});let s=(e,t)=>o[(t+1)*282+(e+1)];for(let t=0;t<Pd;t++)for(let n=0;n<Pd;n++){let r=s(n,t),o=(s(n+1,t)-s(n-1,t))/(2*a),c=(s(n,t-1)-s(n,t+1))/(2*a),l=1+.6*(o-c)/Math.sqrt(1+o*o+c*c),[u,d,f]=zd(r,e.seaLevel,l),p=(t*Pd+n)*4;i.data[p]=u,i.data[p+1]=d,i.data[p+2]=f,i.data[p+3]=255}return r.putImageData(i,0,0),this.ground.set(e.key,n),n}draw(e){let t=this.canvas.getContext(`2d`),n=this.canvas.width,r=this.canvas.height,i=Fd[this.zoomStep],a=e.half/i,o=Id(e.player.at,e.half,i),s=n/(2*a),c=e=>n/2+(e.x-o.x)*s,l=e=>r/2-(e.y-o.y)*s,u=e=>Math.abs(e.x-o.x)<=a&&Math.abs(e.y-o.y)<=a;t.clearRect(0,0,n,r),t.imageSmoothingEnabled=!0;let d=this.groundOf(e),f=Pd/(2*e.half);t.drawImage(d,(o.x-a+e.half)*f,(e.half-o.y-a)*f,2*a*f,2*a*f,0,0,n,r);let p=e.fog.side;this.fogCanvas.width!==p&&(this.fogCanvas.width=this.fogCanvas.height=p);let m=this.fogCanvas.getContext(`2d`),h=m.createImageData(p,p);for(let t=0;t<p;t++)for(let n=0;n<p;n++){let r=((p-1-t)*p+n)*4;h.data[r]=12,h.data[r+1]=20,h.data[r+2]=32,h.data[r+3]=e.fog.seen(n,t)?0:235}m.putImageData(h,0,0);let g=p/(2*e.half);t.drawImage(this.fogCanvas,(o.x-a+e.half)*g,(e.half-o.y-a)*g,2*a*g,2*a*g,0,0,n,r),t.strokeStyle=`rgba(255,255,255,0.28)`,t.fillStyle=`rgba(255,255,255,0.7)`,t.lineWidth=1,t.font=`13px system-ui, sans-serif`;let _=Ld(a);for(let n=_;n<=e.half*1.5;n+=_)t.beginPath(),t.arc(c({x:0,y:0}),l({x:0,y:0}),n*s,0,Math.PI*2),t.stroke(),u({x:0,y:n})&&t.fillText(`${n} m`,c({x:0,y:0})+4,l({x:0,y:n})-3);t.fillStyle=`#fff`,t.fillText(`N`,n-24,26),t.beginPath(),t.moveTo(n-20,34),t.lineTo(n-20,60),t.stroke(),t.font=`600 14px system-ui, sans-serif`;for(let n of e.marks){if(!u(n.at))continue;let e=c(n.at),r=l(n.at);t.fillStyle=n.color,t.strokeStyle=`#0b1320`,t.lineWidth=3,t.beginPath(),n.kind===`start`?t.rect(e-7,r-7,14,14):n.kind===`cave`?t.arc(e,r,7,0,Math.PI*2):t.arc(e,r,6,0,Math.PI*2),t.fill(),t.stroke(),(n.kind!==`deposit`||i>=4)&&(t.strokeText(n.name,e+10,r+5),t.fillText(n.name,e+10,r+5))}let v=c(e.player.at),y=l(e.player.at);if(e.player.look){let n=Math.hypot(e.player.look.x,e.player.look.y)||1,r=e.player.look.x/n,i=e.player.look.y/n;t.fillStyle=`#fff`,t.beginPath(),t.moveTo(v+r*24,y-i*24),t.lineTo(v-i*9,y-r*9),t.lineTo(v+i*9,y+r*9),t.closePath(),t.fill()}t.fillStyle=`#7fe9ff`,t.strokeStyle=`#0b1320`,t.lineWidth=3,t.beginPath(),t.arc(v,y,9,0,Math.PI*2),t.fill(),t.stroke();let b=e.marks.map(t=>({m:t,d:Math.hypot(t.at.x-e.player.at.x,t.at.y-e.player.at.y)})).sort((e,t)=>e.d-t.d),x=e=>e.replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]),S=e=>e<1e3?`${Math.round(e)} m`:`${(e/1e3).toFixed(1)} km`,C=`<h2>Planetenkarte</h2>`;C+=`<p class="dim">Du: ${Math.round(e.player.at.x)} m östlich, ${Math.round(e.player.at.y)} m nördlich des Startplatzes. Zoom ${i}×, Ausschnitt ${Math.round(2*a)} m.</p>`,b.every(e=>e.m.kind===`start`)&&(C+=`<p class="dim">Noch nichts entdeckt. Der Scan-Puls (F) findet Vorkommen, Tiere und Pflanzen; was du gesehen hast, lichtet den Nebel.</p>`),C+=`<table>`;for(let{m:t,d:n}of b){let r=Math.abs(t.at.x)<=e.half&&Math.abs(t.at.y)<=e.half;C+=`<tr><td><span class="dot" style="background:${t.color}"></span></td><td>${x(t.name)}</td><td class="dim">${Rd[t.kind]}</td><td class="num">${r?S(n):`außerhalb · ${S(n)}`}</td></tr>`}C+=`</table>`,C+=`<p class="dim foot">Mausrad oder + / − zoomt · M schließt · O Systemkarte</p>`,this.side.innerHTML=C}},Vd={cell:20,half:700},Hd=Math.ceil(2*Vd.half/Vd.cell);function Ud(e,t){let n=Math.floor((e+Vd.half)/Vd.cell),r=Math.floor((t+Vd.half)/Vd.cell);return n<0||r<0||n>=Hd||r>=Hd?-1:r*Hd+n}var Wd=class{seen=new Map;found=new Set;onChange=()=>{};static side=Hd;see(e,t,n,r){let i=this.seen.get(e);i||this.seen.set(e,i=new Set);let a=Vd.cell,o=r*r,s=!1,c=Math.floor((t-r+Vd.half)/a),l=Math.floor((t+r+Vd.half)/a),u=Math.floor((n-r+Vd.half)/a),d=Math.floor((n+r+Vd.half)/a);for(let e=Math.max(0,u);e<=Math.min(Hd-1,d);e++)for(let r=Math.max(0,c);r<=Math.min(Hd-1,l);r++){let c=-Vd.half+(r+.5)*a-t,l=-Vd.half+(e+.5)*a-n;if(c*c+l*l>o)continue;let u=e*Hd+r;i.has(u)||(i.add(u),s=!0)}return s&&this.onChange(),s}hasSeen(e,t,n){let r=Ud(t,n);return r>=0&&(this.seen.get(e)?.has(r)??!1)}cellSeen(e,t,n){return this.seen.get(e)?.has(n*Hd+t)??!1}find(e){return!this.found.has(e)&&(this.found.add(e),this.onChange(),!0)}knows(e){return this.found.has(e)}snapshot(){let e={};for(let[t,n]of this.seen)e[t]=[...n].sort((e,t)=>e-t);return{saveVersion:1,seen:e,found:[...this.found].sort()}}restore(e){if(this.seen.clear(),this.found.clear(),e){for(let[t,n]of Object.entries(e.seen??{}))Array.isArray(n)&&this.seen.set(t,new Set(n.filter(e=>Number.isInteger(e)&&e>=0&&e<Hd*Hd)));for(let t of e.found??[])typeof t==`string`&&this.found.add(t)}}},Gd={besucher:`Schiffsbesucher`,dieb:`Kristalldieb`,krebs:`Krebs`,schnecke:`Schnecke`,echse:`Echse`,skarabaeus:`Skarabäus`,pinguin:`Pinguin`,eiskaefer:`Eiskäfer`,robbe:`Robbe`,eisrabe:`Eisrabe`},Kd={sporenpilz:`Sporenpilz`,sprungpflanze:`Sprungpflanze`,signalpflanze:`Signalpflanze`,wuestenblume:`Wüstenblume`,frostblume:`Frostblume`},qd=new z(0,1,0);function Jd(e,t){let n=t.find(t=>t.body===e.id&&t.kind===`start`)??t.find(t=>t.body===e.id&&t.kind===`spawn`);if(!n)return null;let r=new z(n.dir.x,n.dir.y,n.dir.z).normalize(),i=Math.abs(r.y)>.9?new z(1,0,0):qd,a=new z().crossVectors(i,r).normalize();return{up:r,east:a,north:new z().crossVectors(r,a).normalize()}}function Yd(e,t,n,r,i){let a=n,o=a.up.clone().multiplyScalar(e.radius).addScaledVector(a.east,r).addScaledVector(a.north,i).normalize(),s=t.height({x:o.x,y:o.y,z:o.z});return{dir:o,pos:o.clone().multiplyScalar(e.radius+s)}}var Xd=[{id:`mineral`,name:`Mineral`,plural:`Mineralien`,description:`Gestein mit Adern, aus dem sich Metall und Bauteile gewinnen lassen.`,color:0x9c8f7a},{id:`bio`,name:`Bioprobe`,plural:`Bioproben`,description:`Ein Stück lebendes Gewebe in einer Hülle. Für die Forschung im Schiff.`,color:7323482},{id:`kristall`,name:`Energiekristall`,plural:`Energiekristalle`,description:`Ein Kristall, der Licht speichert. Er gibt Anlagen Strom.`,color:9433343}],Zd=e=>Xd.find(t=>t.id===e),Qd={dorn:[{id:`dorn-ring`,body:`dorn`,entry:`steinring`,shape:`marker`,dir:{x:.52,y:.41,z:.75}},{id:`dorn-glas`,body:`dorn`,entry:`sandglas`,shape:`marker`,dir:{x:.49,y:.44,z:.76}},{id:`dorn-waerme`,body:`dorn`,entry:`waermekristall`,shape:`marker`,dir:{x:.583022447,y:.753028992,z:-.305011743}},{id:`dorn-signal`,body:`dorn`,entry:`signalfragment-dorn`,shape:`wreck`,freq:62,hidden:!0,needs:`observatorium`,dir:{x:.57084794,y:.75818115,z:-.31510946}},{id:`dorn-schatten`,body:`dorn`,entry:`signalfragment-schatten`,shape:`wreck`,hidden:!0,needs:`schatten`,dir:{x:.57957003,y:.76394596,z:-.28369905}}],esse:[{id:`esse-saeule`,body:`esse`,entry:`aschesaeule`,shape:`marker`,dir:{x:-.2,y:.85,z:.48}},{id:`esse-glut`,body:`esse`,entry:`glutkristall`,shape:`marker`,dir:{x:-.23,y:.84,z:.49}},{id:`esse-kruste`,body:`esse`,entry:`schwefelkruste`,shape:`marker`,dir:{x:.1,y:.9,z:-.42}}],glas:[{id:`glas-saeule`,body:`glas`,entry:`frostsaeule`,shape:`marker`,dir:{x:.8,y:-.1,z:-.59}},{id:`glas-kristall`,body:`glas`,entry:`eiskristall`,shape:`marker`,dir:{x:.78,y:-.13,z:-.61}},{id:`glas-wrack`,body:`glas`,entry:`eiswrack`,shape:`wreck`,dir:{x:.8638,y:.2009,z:-.4618}},{id:`glas-stele`,body:`glas`,entry:`eisstele`,shape:`marker`,dir:{x:.55,y:-.35,z:-.76}},{id:`glas-signal`,body:`glas`,entry:`signalfragment-glas`,shape:`wreck`,freq:81,hidden:!0,needs:`resonanz`,dir:{x:.91300443,y:.06189693,z:-.40322658}}]},$d={id:`mira`,name:`Mira`,seed:4127,radius:5e3,refRadius:5e3,g:9,type:`Heimatplanet`,seaLevel:0,terrain:{seabed:{reef:7,trench:40,edge:6},landBias:.12,continent:240,chainBase:120,peaks:260,hills:14,detail:1,terraceStep:14,terraces:.85,ribs:16,gully:7},palette:{seaFloor:4030342,beach:0xe6d4a0,grass:9424739,meadow:5216844,rock:9208696,dirt:0x9b7b55,dryGrass:0xc4c26a,snow:0xf3f6fa,snowLine:340},sky:{horizon:0xb9dcf5,zenith:6069728,fogNear:600,fogFar:6500,haze:{near:18,far:1100,low:100,high:1500,tint:0xb4d8fa,amount:.3},sea:4165560,water:{shallow:5427648,deep:1923730,foam:0xf4fbff,clear:9},fadeStart:600,top:3500,air:{rayleigh:[.072,.168,.384],haze:.02,ozone:.03,height:500,sun:16,exposure:2,sunset:12,groundHaze:.4,multi:.5}}},ef={id:`pip`,name:`Pip`,seed:5303,radius:300,refRadius:300,g:1.6,type:`Mond`,footstep:`suit`,seaLevel:null,airless:!0,terrain:{landBias:1,continent:6,chainBase:0,peaks:0,hills:3,detail:.6,terraceStep:5,terraces:0,ribs:0,gully:0,craters:{sizes:[54,17,5],share:[1,1,.8],depth:.22}},palette:{seaFloor:7828074,beach:0xb5ada0,grass:0xbdb6a8,meadow:0xa69f92,rock:6972765,dirt:9800831,dryGrass:0xc9c1b2,snow:0xe8e4dc,snowLine:1e5},sky:{horizon:0,zenith:0,fogNear:1e7,fogFar:2e7,sea:0,fadeStart:0,top:1}},tf={mira:$d,pip:ef,dorn:{id:`dorn`,name:`Dorn`,seed:6211,radius:4e3,refRadius:4e3,g:7.5,type:`Wüste`,footstep:`sand`,scenery:`wueste`,seaLevel:null,terrain:{landBias:1,continent:70,chainBase:50,peaks:150,hills:22,detail:1.3,terraceStep:18,terraces:1,ribs:22,gully:14},palette:{seaFloor:0xb08a55,beach:0xe0bd80,grass:0xe3b672,meadow:0xcf9650,rock:0x9a4f35,dirt:0xb86a3f,dryGrass:0xedc98a,snow:0xf0e2c2,snowLine:1e5},sky:{horizon:0xf2c590,zenith:0xd8995c,fogNear:40,fogFar:2400,sea:0,haze:{near:20,far:1500,low:150,high:1800,tint:0xf0c48a,amount:.35},fadeStart:500,top:3e3},life:{trees:0,forest:0,bushes:.5,grass:0,rocks:2.6,glow:0,palms:0,scree:.55,rockColor:0xa8603f}},esse:{id:`esse`,name:`Esse`,seed:7349,radius:3e3,refRadius:3e3,g:6,type:`Vulkan`,footstep:`rock`,scenery:`vulkan`,seaLevel:0,terrain:{landBias:.14,continent:150,chainBase:90,peaks:280,hills:12,detail:1.1,terraceStep:10,terraces:.35,ribs:26,gully:18},palette:{seaFloor:8006162,beach:2761248,grass:4865336,meadow:3549992,rock:2104090,dirt:8010533,dryGrass:6178620,snow:0xe2c552,snowLine:330},sky:{horizon:0xa24a30,zenith:3414552,fogNear:30,fogFar:1500,sea:0xff5a1a,water:{shallow:0xff9a30,deep:0xc41e08,foam:0xffe08a,clear:6},haze:{near:15,far:900,low:120,high:1500,tint:0xb85a36,amount:.4},fadeStart:400,top:2200},life:{trees:0,forest:0,bushes:0,grass:0,rocks:1.8,glow:.7,palms:0,scree:.5,rockColor:2958884}},glas:{id:`glas`,name:`Glas`,seed:8473,radius:4e3,refRadius:4e3,g:6.5,type:`Eis`,footstep:`snow`,scenery:`eis`,seaLevel:0,terrain:{landBias:-.05,continent:110,chainBase:70,peaks:230,hills:14,detail:.9,terraceStep:8,terraces:.2,ribs:18,gully:6},palette:{seaFloor:6262195,beach:0xcfe6f2,grass:0xe4f0f8,meadow:0xc4dcec,rock:7112358,dirt:0x9db6cf,dryGrass:0xd2e5f0,snow:0xffffff,snowLine:70},sky:{horizon:0xd4e8f3,zenith:8828634,fogNear:60,fogFar:3200,sea:9423078,water:{shallow:0xc5f0f5,deep:5939920,foam:0xffffff,clear:12},haze:{near:30,far:1800,low:150,high:1800,tint:0xd8ecf7,amount:.35},fadeStart:500,top:3200},life:{trees:0,forest:0,bushes:0,grass:0,rocks:1.5,glow:.45,palms:0,scree:.5,rockColor:0x9fb9d6}}},nf={id:`expedition`,name:`Expeditionsschiff`,maxSpeed:150,boost:1.6,hoverMax:20,throttleRate:.45,hoverAccel:10,flightAccel:18,grip:2.5,turnRate:1.4,liftSpeed:12,strafeSpeed:12,bankPerTurn:.6,maxBank:.7,rollRate:1.6,landSpeed:4,landMaxHeight:40,landMaxSpeed:10,landMaxSlope:20,landMaxTwist:.5,crashSpeed:20,autoSpeed:70,autoSink:60,autoClearance:25,bounce:.3,spaceMax:2e3,spaceAccel:130,spaceGrip:1.2,spaceClear:250,pulseMax:3e4,pulseAccel:3e3},rf={mira:Ed,pip:[{id:`pip-tiefland`,name:`Tiefland`,body:`pip`,kind:`spawn`,dir:{x:-.7780618338099896,y:-.21082188026775672,z:-.5917549472278231},flatRadius:20,blend:30},{id:`pip-hochland`,name:`Hochland`,body:`pip`,kind:`spawn`,dir:{x:-.42758623140792285,y:-.5903220458060656,z:-.6846093024095654},flatRadius:20,blend:30}],dorn:[{id:`dorn-tiefland`,name:`Tiefland`,body:`dorn`,kind:`spawn`,dir:{x:.581480613160363,y:.754080059332125,z:-.30535808591931396},flatRadius:20,blend:30},{id:`dorn-hochland`,name:`Hochland`,body:`dorn`,kind:`spawn`,dir:{x:.585068946799639,y:-.568795217515983,z:-.5780712136248498},flatRadius:20,blend:30}],esse:[{id:`esse-tiefland`,name:`Tiefland`,body:`esse`,kind:`spawn`,dir:{x:.36624167542206515,y:.14371102870417538,z:.9193553042283631},flatRadius:20,blend:30},{id:`esse-hochland`,name:`Hochland`,body:`esse`,kind:`spawn`,dir:{x:.5083154003945438,y:-.3807075710926065,z:.7724488326319761},flatRadius:20,blend:30}],glas:[{id:`glas-tiefland`,name:`Tiefland`,body:`glas`,kind:`spawn`,dir:{x:.9119345430876548,y:.06289517444100028,z:-.4054868507800795},flatRadius:20,blend:30},{id:`glas-hochland`,name:`Hochland`,body:`glas`,kind:`spawn`,dir:{x:.5578521795741155,y:-.3627948552689947,z:-.7464454693644793},flatRadius:20,blend:30}]},af=Object.values(rf).flat().filter(e=>e.kind===`start`||e.kind===`spawn`),of={home:`mira`,sun:{radius:3e4,distance:12e5,color:0xfff1dc},day:{dayHour:150,nightHour:40,latitude:42},bodies:[{id:`pip`,name:`Pip`,radius:300,parent:`mira`,orbit:15e3,period:1500,phase:2.4,tilt:-.35,color:0xbdb6a8,atmosphere:null},{id:`esse`,name:`Esse`,radius:3e3,parent:`sun`,orbit:5e5,period:2400,phase:-1.2,tilt:.05,color:0xb4573a,atmosphere:0xff8a50},{id:`dorn`,name:`Dorn`,radius:4e3,parent:`sun`,orbit:85e4,period:4200,phase:.6,tilt:.03,color:0xd9a35f,atmosphere:0xf0c080},{id:`glas`,name:`Glas`,radius:4e3,parent:`sun`,orbit:18e5,period:9e3,phase:1.2,tilt:.06,color:0xd4eaf5,atmosphere:0xa8d8ff}]};function sf(e,t){let n=Math.hypot(e.x,e.y,e.z),r=Math.hypot(t.x,t.y,t.z),i=(e.x*t.x+e.y*t.y+e.z*t.z)/(n*r);return Math.acos(Math.min(1,Math.max(-1,i)))}function cf(e,t,n){if(e>=t+n)return 0;if(e<=Math.abs(t-n))return Math.min(t,n)**2/n**2;let r=t*t,i=n*n,a=Math.acos((e*e+r-i)/(2*e*t)),o=Math.acos((e*e+i-r)/(2*e*n));return(r*a+i*o-.5*Math.sqrt((-e+t+n)*(e+t-n)*(e-t+n)*(e+t+n)))/(Math.PI*i)}function lf(e,t,n,r){let i=n/Math.hypot(e.x,e.y,e.z),a=r/Math.hypot(t.x,t.y,t.z);return cf(sf(e,t),i,a)}function uf(e,t,n){return t*Math.sin(2*Math.PI*e/n)}var df={amplitude:1.2,period:750};function ff(e){let t=e>>>0||1;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var pf=[1,1,0,-1,1,0,1,-1,0,-1,-1,0,1,0,1,-1,0,1,1,0,-1,-1,0,-1,0,1,1,0,-1,1,0,1,-1,0,-1,-1],mf=1/3,hf=1/6,gf=75;function _f(e){let t=ff(e),n=new Uint8Array(256);for(let e=0;e<256;e++)n[e]=e;for(let e=255;e>0;e--){let r=t()*(e+1)|0,i=n[e];n[e]=n[r],n[r]=i}let r=new Uint8Array(512),i=new Uint8Array(512);for(let e=0;e<512;e++)r[e]=n[e&255],i[e]=r[e]%12;return(e,t,n)=>{let a=(e+t+n)*mf,o=Math.floor(e+a),s=Math.floor(t+a),c=Math.floor(n+a),l=(o+s+c)*hf,u=e-(o-l),d=t-(s-l),f=n-(c-l),p,m,h,g,_,v;u>=d?d>=f?(p=1,m=0,h=0,g=1,_=1,v=0):u>=f?(p=1,m=0,h=0,g=1,_=0,v=1):(p=0,m=0,h=1,g=1,_=0,v=1):d<f?(p=0,m=0,h=1,g=0,_=1,v=1):u<f?(p=0,m=1,h=0,g=0,_=1,v=1):(p=0,m=1,h=0,g=1,_=1,v=0);let y=u-p+hf,b=d-m+hf,x=f-h+hf,S=u-g+2*hf,C=d-_+2*hf,w=f-v+2*hf,T=u-1+3*hf,E=d-1+3*hf,D=f-1+3*hf,O=o&255,k=s&255,A=c&255,ee=0,j,M;return j=.5-u*u-d*d-f*f,j>0&&(M=i[O+r[k+r[A]]]*3,j*=j,ee+=j*j*(pf[M]*u+pf[M+1]*d+pf[M+2]*f)),j=.5-y*y-b*b-x*x,j>0&&(M=i[O+p+r[k+m+r[A+h]]]*3,j*=j,ee+=j*j*(pf[M]*y+pf[M+1]*b+pf[M+2]*x)),j=.5-S*S-C*C-w*w,j>0&&(M=i[O+g+r[k+_+r[A+v]]]*3,j*=j,ee+=j*j*(pf[M]*S+pf[M+1]*C+pf[M+2]*w)),j=.5-T*T-E*E-D*D,j>0&&(M=i[O+1+r[k+1+r[A+1]]]*3,j*=j,ee+=j*j*(pf[M]*T+pf[M+1]*E+pf[M+2]*D)),gf*ee}}function vf(e,t,n,r,i,a,o=.5){let s=0,c=1,l=0,u=a;for(let a=0;a<i;a++)s+=e(t*u,n*u,r*u)*c,l+=c,c*=o,u*=2.03;return s/l}function yf(e,t,n,r,i,a,o=.28,s=.15){let c=0,l=1,u=0,d=a,f=1;for(let a=0;a<i;a++){let i=e(t*d,n*d,r*d),a=(1-(Math.sqrt(i*i+s*s)-s))*f;f=Math.min(1,a*1.4),c+=a*l,u+=l,l*=o,d*=2.07}return c/u}function bf(e,t,n,r,i){let a=Math.imul(t,668265261)^Math.imul(n,374761393)^Math.imul(r,461845907)^Math.imul(e*31+i,0x85ebca6b);return a=Math.imul(a^a>>>15,739982445),a=Math.imul(a^a>>>12,695872825),a^=a>>>15,(a>>>0)/4294967296}var xf=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},Sf=(e,t,n)=>e+(t-e)*n;function Cf(e,t,n){let r=e.x-t.x,i=e.y-t.y,a=e.z-t.z;return Math.sqrt(r*r+i*i+a*a)*n}function wf(e,t){let n=e.seed,r=_f(n+1),i=_f(n+2),a=_f(n+3),o=_f(n+4),s=_f(n+5),c=_f(n+6),l=_f(n+7),u=_f(n+8),d=_f(n+9),f=_f(n+10),p=_f(n+11),m=_f(n+12),h=_f(n+14),g=_f(n+15),_=_f(n+16),v=e.terrain,y=e.radius/e.refRadius,b=e.radius/40,x=e.radius/9,S=v.terraceStep*y,C=v.craters?Of(n+13,v.craters,e.radius,e.refRadius):null,w=(e,t,n,r)=>{let i=n-e;if(i<=0)return e;let a=14+5*vf(_,t.x,t.y,t.z,2,2),o=xf(a,a+3,i)*(r.edge??0),s=xf(.1,.4,vf(h,t.x,t.y,t.z,2,2.5))*(xf(1.5,5,i)*(1-xf(10,22,i)))*r.reef,c=t.x+.05*vf(h,t.y+3,t.z,t.x,1,1),l=(1-xf(0,.05,Math.abs(vf(g,c,t.y,t.z,2,1.1,.4))))*xf(12,30,i)*r.trench;return e+Math.min(s,Math.max(0,n-1.5-e))-l-o},T=t=>{let n=vf(r,t.x,t.y,t.z,5,.9,.45)+v.landBias,h=xf(0,.2,n),g=t.x+.08*vf(l,t.x,t.y,t.z,1,1),_=t.y+.08*vf(l,t.y+5,t.z,t.x,1,1),T=t.z+.08*vf(l,t.z-5,t.x,t.y,1,1),E=(1-xf(0,.3,Math.abs(vf(s,g,_,T,2,.6,.35))))*xf(-.12,.18,vf(c,t.x,t.y,t.z,2,.8))*xf(-.15,.12,n),D=yf(i,g,_,T,4,6,.33,.25),O=E*(v.chainBase+D*v.peaks),k=vf(a,t.x,t.y,t.z,3,14,.4)*v.hills*h,A=y*(n*v.continent+k),ee=xf(0,.3,vf(f,t.x,t.y,t.z,2,2.2))*xf(12*y,35*y,A)*v.terraces;if(ee>0){let e=A/S,t=Math.floor(e);A=Sf(A,(t+xf(.55,.85,e-t))*S,ee)}let j=xf(.05,.35,vf(d,t.x,t.y,t.z,2,3))*h,M=j>0?yf(u,g,_,T,3,22.727272727272727,.35,.05):0,N=Math.max(0,M-.6)*2.5*j,te=(1-xf(0,.06,Math.abs(vf(p,g,_,T,3,8.333333333333334,.45))))*h*xf(4*y,20*y,A),P=(vf(o,t.x,t.y,t.z,2,b,.5)*v.detail+vf(m,t.x,t.y,t.z,2,x,.5)*v.detail*.3)*h,ne=A+y*(O+N*v.ribs-te*v.gully)+P;return C&&(ne+=C(t)),v.seabed&&e.seaLevel!==null&&(ne=w(ne,t,e.seaLevel,v.seabed)),{h:ne,land:h,mountain:y*O,rib:N,gully:te}},E=t.filter(t=>t.body===e.id).map(e=>({site:e,h:T(e.dir).h}));return{height:t=>{let n=T(t).h;for(let r of E){let i=Cf(t,r.site.dir,e.radius);i>=r.site.flatRadius+r.site.blend||(n=Sf(r.h,n,xf(r.site.flatRadius,r.site.flatRadius+r.site.blend,i)))}return n},natural:T}}var Tf=.45,Ef=.25,Df=1.6;function Of(e,t,n,r){let i=t.sizes.map((n,i)=>({f:Tf*r/n,share:t.share[i]??0,seed:e+i*101}));return e=>{let r=0;for(let a of i){let i=a.f,o=e.x*i,s=e.y*i,c=e.z*i,l=Math.floor(o),u=Math.floor(s),d=Math.floor(c);for(let e=l-1;e<=l+1;e++)for(let l=u-1;l<=u+1;l++)for(let u=d-1;u<=d+1;u++){if(bf(a.seed,e,l,u,0)>=a.share)continue;let d=e+bf(a.seed,e,l,u,1),f=l+bf(a.seed,e,l,u,2),p=u+bf(a.seed,e,l,u,3),m=Math.sqrt(d*d+f*f+p*p);if(Math.abs(m-i)>Ef)continue;d*=i/m,f*=i/m,p*=i/m;let h=Tf*(.35+.65*bf(a.seed,e,l,u,4)),g=o-d,_=s-f,v=c-p,y=Math.sqrt(g*g+_*_+v*v)/h;if(y>=Df)continue;let b=t.depth*(h*n)/i,x=b*.3;r+=y<1?Math.max(-.75,y*y-1)*b+x*y*y*y*y:x*(1-xf(1,Df,y))}}return r}}var kf={steps:3,soft:.04,floor:.36,sun:2.7,ambient:1.15,rim:.15,rimColor:0xfff4e0,saturation:1.18,contrast:1.06,gain:0xfffcf6},Af={uGrade:{value:new z(kf.saturation,kf.contrast,0)},uGain:{value:(e=>new V().setRGB((e>>16&255)/255,(e>>8&255)/255,(e&255)/255,ze))(kf.gain)}},jf={uRamp:{value:new z(kf.steps,kf.soft,kf.floor)},uRim:{value:kf.rim},uRimColor:{value:new V(kf.rimColor)},...Af},Mf={value:0},Nf=`
uniform vec3 uGrade;
uniform vec3 uGain;
vec3 lookTint( vec3 c ) {
  c *= uGain;
  return mix( vec3( dot( c, vec3( 0.2126, 0.7152, 0.0722 ) ) ), c, uGrade.x );
}
vec3 lookGrade( vec3 c ) { return ( lookTint( c ) - 0.5 ) * uGrade.y + 0.5; }
vec3 lookOver( vec3 c, float through ) { return lookTint( c ) * uGrade.y + ( 0.5 - 0.5 * uGrade.y ) * ( 1.0 - through ); }
`,Pf=`
uniform vec3 uRamp;
uniform float uRim;
uniform vec3 uRimColor;
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
  float d = dot( normal, lightDirection ) * 0.5 + 0.5;
  float t = d * uRamp.x - 0.5;
  float k = floor( t );
  float st = k + smoothstep( 0.5 - uRamp.y, 0.5 + uRamp.y + 1e-4, t - k );
  return vec3( mix( uRamp.z, 1.0, clamp( st / ( uRamp.x - 1.0 ), 0.0, 1.0 ) ) );
}
`,Ff=`
{
  float rimK = 1.0 - clamp( dot( normal, normalize( vViewPosition ) ), 0.0, 1.0 );
  outgoingLight += uRimColor * ( uRim * rimK * rimK * rimK );
}
`;function If(e,t){Object.assign(e.uniforms,jf),t||(e.uniforms.uRim=Mf),e.fragmentShader=e.fragmentShader.replace(`#include <gradientmap_pars_fragment>`,Pf+Nf).replace(`#include <opaque_fragment>`,Ff+`#include <opaque_fragment>`).replace(`#include <dithering_fragment>`,`gl_FragColor.rgb = lookGrade( gl_FragColor.rgb );
#include <dithering_fragment>`)}function K(e={},{rim:t=!0}={}){let n=new Mo(e);return n.onBeforeCompile=e=>If(e,t),n.customProgramCacheKey=()=>t?`look`:`look-ground`,n}var Lf=.44,Rf=.78,zf=.96,Bf=1.44,Vf=.36,Hf=class{root=new B;body=new B;head=new B;eyes=[];antenna=new B;legs=[];arms=[];phase=0;air=0;swing={x:0,z:0,vx:0,vz:0};lastVel=new z;nextBlink=2;blink=-1;sit=0;swimAmt=0;time=0;constructor(){let e=K({color:0xe6e0d2}),t=K({color:0xe07a3a}),n=K({color:3488324}),r=K({color:1581615}),i=new Jr({color:9433343}),a=new Jr({color:0xffb36b}),o=new Jr({color:0xff8fa8,transparent:!0,opacity:.55});this.root.add(this.body);let s=new H(new qi(.27,.18,6,14),e);s.position.y=Rf,s.scale.set(1.1,1,.95),this.body.add(s);let c=new H(new U(.3,.3,.07,18),n);c.position.y=.52,this.body.add(c);let l=new H(new U(.055,.055,.03,14),t);l.rotation.x=Math.PI/2,l.position.set(.09,.88,-.27),this.body.add(l);let u=new H(new qi(.15,.16,4,12),n);u.scale.set(1.45,1,.75),u.position.set(0,.8,.28),this.body.add(u);let d=new H(new qi(.02,.18,2,6),i);d.rotation.z=Math.PI/2,d.position.set(0,.88,.4),this.body.add(d),this.head.position.y=Bf,this.body.add(this.head);let f=new H(new xo(.19,.045,8,20),t);f.rotation.x=Math.PI/2,f.position.y=-.32,this.head.add(f);let p=new H(new W(Vf,24,18),e);this.head.add(p);let m=new H(new W(.3,24,16),r);m.scale.set(1,.82,.75),m.position.set(0,-.01,-.19),this.head.add(m);for(let e of[-.1,.1]){let t=new H(new W(.055,12,10),i);t.scale.set(.85,1.35,.4),t.position.set(e,.02,-.412),this.eyes.push(t),this.head.add(t);let n=new H(new W(.035,10,8),o);n.scale.set(1.3,.7,.3),n.position.set(e*1.75,-.08,-.352),this.head.add(n)}for(let e of[-1,1]){let n=new H(new U(.08,.08,.07,14),t);n.rotation.z=Math.PI/2,n.position.set(e*.355,0,.02),this.head.add(n)}this.antenna.position.set(.1,.32999999999999996,.04),this.antenna.rotation.z=-.25,this.head.add(this.antenna);let h=new H(new U(.012,.016,.2,6),n);h.position.y=.1;let g=new H(new W(.045,12,10),a);g.position.y=.22,this.antenna.add(h,g);for(let t of[-.13,.13]){let r=new B;r.position.set(t,Lf,0);let i=new H(new qi(.1,.14,4,10),e);i.position.y=-.17;let a=new H(new W(.13,14,10),n);a.scale.set(1,.65,1.35),a.position.set(0,-.36,-.04),r.add(i,a),this.legs.push(r),this.body.add(r)}for(let r of[-.33,.33]){let i=new B;i.position.set(r,zf,0);let a=new H(new W(.1,12,10),t),o=new H(new qi(.075,.22,4,8),e);o.position.y=-.2;let s=new H(new W(.095,12,10),n);s.position.y=-.4,i.add(a,o,s),this.arms.push(i),this.body.add(i)}this.root.traverse(e=>{e instanceof H&&(e.castShadow=e.material!==i&&e.material!==o&&e.material!==a)})}update(e,t,n){let r=e.pos.clone().normalize(),i=e.fwd.clone().negate(),a=new z().crossVectors(e.fwd,r),o=new ht().setFromRotationMatrix(new zt().makeBasis(a,r,i));this.pose({pos:e.pos,q:o,vel:e.vel,pitch:e.pitch,speed:t,airborne:!e.onGround,swim:e.wet?e.onGround?.6:1:0},n)}pose(e,t){if(this.root.position.copy(e.pos),this.root.quaternion.copy(e.q),t<=0)return;this.time+=t;let n=e.speed,r=e.crouch??0,i=e.wave??0,a=new z(0,0,-1).applyQuaternion(e.q),o=new z(1,0,0).applyQuaternion(e.q);this.phase+=n/(1+n*.1)*t*Math.PI;let s=Math.min(1,n/3.5);this.air+=(+!!e.airborne-this.air)*Math.min(1,t*10),this.sit+=(+!!e.sitting-this.sit)*Math.min(1,t*9),this.swimAmt+=((e.swim??0)-this.swimAmt)*Math.min(1,t*6);let c=this.swimAmt,l=this.sit,u=1-l,d=s*(1-this.air)*u,f=Math.sin(this.phase),p=this.time;this.legs[0].rotation.x=(f*.8*d+this.air*.6)*u+1.45*l,this.legs[1].rotation.x=(-f*.8*d+this.air*.25)*u+1.45*l,this.arms[0].rotation.x=(-f*.7*d-this.air*.4)*u+(.95+Math.sin(p*3.1)*.06)*l,this.arms[1].rotation.x=(f*.7*d-this.air*.4)*u+(.95+Math.sin(p*2.7+1)*.06)*l;let m=Math.sin(p*5);this.legs[0].rotation.x+=(.35*m-.15-this.legs[0].rotation.x)*c,this.legs[1].rotation.x+=(-.35*m-.15-this.legs[1].rotation.x)*c,this.arms[0].rotation.x+=(-1.7+.9*Math.sin(p*2.6)-this.arms[0].rotation.x)*c,this.arms[1].rotation.x+=(-1.7-.9*Math.sin(p*2.6)-this.arms[1].rotation.x)*c,this.arms[0].rotation.z=-.18-this.air*.9*u,this.arms[1].rotation.z=.18+this.air*.9*u,i>0&&(this.arms[1].rotation.z+=(2.5+Math.sin(p*13)*.35-this.arms[1].rotation.z)*i,this.arms[1].rotation.x*=1-i),this.body.position.y=Math.abs(Math.cos(this.phase))*.07*d+Math.sin(p*1.8)*.008-r*.12,this.body.rotation.z=f*.07*d,this.body.rotation.x=-.1*Math.min(1,n/7)*u-1.2*c;let h=this.air*u*.06;this.body.scale.set(1+r*.16-h*.5,1-r*.22+h,1+r*.16-h*.5);let g=1-s;this.head.rotation.x=Math.max(-.5,Math.min(.5,e.pitch*.6)),this.head.rotation.z=-f*.05*d+g*Math.sin(p*.7)*Math.max(0,Math.sin(p*.23))*.14+i*Math.sin(p*6.5)*.12;let _=e.vel.clone().sub(this.lastVel).divideScalar(t);this.lastVel.copy(e.vel);let v=Math.max(-40,Math.min(40,_.dot(a))),y=Math.max(-40,Math.min(40,_.dot(o))),b=this.swing;b.vx+=(-90*b.x-7*b.vx+v*.12+Math.cos(this.phase*2)*6*d)*t,b.vz+=(-90*b.z-7*b.vz-y*.12)*t,b.x=Math.max(-.7,Math.min(.7,b.x+b.vx*t)),b.z=Math.max(-.7,Math.min(.7,b.z+b.vz*t)),this.antenna.rotation.x=b.x,this.antenna.rotation.z=-.25+b.z,this.nextBlink-=t,this.nextBlink<=0&&this.blink<0&&(this.blink=0,this.nextBlink=Math.random()<.2?.3:2+Math.random()*3);let x=1;this.blink>=0&&(this.blink+=t,x=Math.abs(1-this.blink/.07),this.blink>.14&&(this.blink=-1,x=1));for(let e of this.eyes)e.scale.y=1.35*Math.max(.12,x)}},Uf={eye:1.65,walk:4,run:7,turn:2.4,jump:4.2,accel:30,airAccel:4,maxSlope:.79,radius:.35,swim:2.6,swimRun:3.6,swimAccel:10,swimRise:2,stick:.35,jetAccel:16,jetFuel:1.2,jetRefill:1.5,jetDelay:.25,slideMax:12},Wf=()=>({x:0,z:0,run:!1,jump:!1,dive:!1,yaw:0,pitch:0}),Gf=new z,Kf=new z,qf=new z,Jf=new z,Yf=new z,Xf=new z,Zf=new z,Qf=new z,$f=new z,ep=new z,tp=new z,np=new z,rp=new z,ip=new z,ap=new z;function op(e,t,n){let r=new z(t.x,t.y,t.z).normalize(),i=r.clone().multiplyScalar(e.radius+e.height(r)),a=(n?.clone()??new z(0,1,0)).addScaledVector(r,-(n??new z(0,1,0)).dot(r));return a.lengthSq()<1e-8&&a.set(1,0,0).addScaledVector(r,-r.x),a.normalize(),{pos:i,vel:new z,fwd:a,pitch:0,onGround:!0,wet:!1,airTime:0,fuel:Uf.jetFuel}}function sp(e,t,n){ip.set(0,1,0),Math.abs(t.y)>.9&&ip.set(1,0,0),ip.cross(t).normalize(),ap.crossVectors(t,ip);let r=.5/e.radius,i=t=>t.normalize().multiplyScalar(e.radius+e.height(t));ep.copy(t).addScaledVector(ip,r),tp.copy(t).addScaledVector(ip,-r);let a=i(ep).sub(i(tp)).clone();ep.copy(t).addScaledVector(ap,r),tp.copy(t).addScaledVector(ap,-r);let o=i(ep).sub(i(tp));return n.crossVectors(a,o).normalize(),n.dot(t)<0&&n.negate(),n}function cp(e,t,n,r,i=Uf){Gf.copy(e.pos).normalize(),t.yaw&&e.fwd.applyAxisAngle(Gf,-t.yaw),e.pitch=Math.min(1.5,Math.max(-1.5,e.pitch+t.pitch)),e.fwd.addScaledVector(Gf,-e.fwd.dot(Gf)).normalize(),Kf.crossVectors(e.fwd,Gf);let a=n.seaLevel===null?null:n.radius+n.seaLevel;e.wet=a!==null&&e.pos.length()<a,e.wet&&a!==null?up(e,t,r,i):lp(e,t,n,r,i),Qf.copy(e.pos),e.pos.addScaledVector(e.vel,r);for(let t of n.colliders){Gf.copy(e.pos).normalize(),np.copy(t.center).sub(e.pos);let n=Math.min(1.5,Math.max(.3,np.dot(Gf)));rp.copy(e.pos).addScaledVector(Gf,n).sub(t.center);let r=rp.length(),a=t.radius+i.radius;if(r>=a)continue;rp.addScaledVector(Gf,-rp.dot(Gf)),rp.lengthSq()<1e-10&&rp.copy(e.fwd).negate(),rp.normalize(),e.pos.addScaledVector(rp,a-r);let o=e.vel.dot(rp);o<0&&e.vel.addScaledVector(rp,-o)}$f.copy(e.pos).normalize();let o=n.radius+n.height($f),s=e.pos.length()-o,c=e.vel.dot($f);s<=0||e.onGround&&c<=.01&&s<i.stick?(e.pos.copy($f).multiplyScalar(o),c<0&&e.vel.addScaledVector($f,-c),e.onGround=!0):e.onGround=!1,e.onGround?(e.airTime=0,e.fuel=Math.min(i.jetFuel,e.fuel+i.jetRefill*r)):e.airTime+=r}function lp(e,t,n,r,i){qf.set(0,0,0).addScaledVector(e.fwd,t.z).addScaledVector(Kf,t.x),qf.lengthSq()>1&&qf.normalize(),qf.multiplyScalar(t.run?i.run:i.walk);let a=0;if(e.onGround){sp(n,$f.copy(Gf),Xf);let e=Math.min(1,Xf.dot(Gf)),t=Math.acos(e);if(t>i.maxSlope){Zf.copy(Xf).addScaledVector(Gf,-e).normalize();let n=qf.dot(Zf);n<0&&qf.addScaledVector(Zf,-n),a=Math.sin(t)}}let o=e.vel.dot(Gf);Jf.copy(e.vel).addScaledVector(Gf,-o),Yf.subVectors(qf,Jf);let s=(e.onGround?i.accel:i.airAccel)*r;Yf.lengthSq()>s*s&&Yf.setLength(s),a?(Yf.addScaledVector(Zf,-Yf.dot(Zf)),Jf.add(Yf),Jf.dot(Zf)<i.slideMax&&Jf.addScaledVector(Zf,n.g*a*r)):Jf.add(Yf),e.onGround&&t.jump&&(o=i.jump,e.onGround=!1);let c=0;!e.onGround&&t.jump&&e.airTime>i.jetDelay&&e.fuel>0&&(c=i.jetAccel,e.fuel=Math.max(0,e.fuel-r)),o+=(c-n.g)*r,e.vel.copy(Jf).addScaledVector(Gf,o)}function up(e,t,n,r){let i=e.onGround?0:e.pitch;qf.set(0,0,0).addScaledVector(e.fwd,t.z*Math.cos(i)).addScaledVector(Gf,t.z*Math.sin(i)).addScaledVector(Kf,t.x),qf.lengthSq()>1&&qf.normalize(),qf.multiplyScalar(t.run?r.swimRun:r.swim);let a=0;t.jump?a=r.swimRise:t.dive&&(a=-r.swimRise),Yf.copy(qf).addScaledVector(Gf,a).sub(e.vel);let o=r.swimAccel*n;Yf.lengthSq()>o*o&&Yf.setLength(o),e.vel.add(Yf)}function dp(e,t,n=Uf){return t.copy(e.pos).normalize().multiplyScalar(n.eye).add(e.pos)}var fp=new zt,pp=new ht,mp=new z(1,0,0),hp=new z,gp=new z,_p=new z;function vp(e,t){return gp.copy(e.pos).normalize(),hp.copy(e.fwd).negate(),_p.crossVectors(e.fwd,gp),fp.makeBasis(_p,gp,hp),t.setFromRotationMatrix(fp),t.multiply(pp.setFromAxisAngle(mp,e.pitch))}function yp(e){let t=e.length();return{lat:Math.asin(e.y/t)*180/Math.PI,lon:Math.atan2(e.x,e.z)*180/Math.PI}}var bp=.3,xp={first:`1. Person`,third:`3. Person`,second:`2. Person`},Sp=[`third`,`first`,`second`],Cp=new z,wp=new z,Tp=new z,Ep=new z,Dp=new zt,Op=new z,kp=new z,Ap=new z,jp=new z;function Mp(e,t,n){Op.copy(t).sub(e);let r=Op.length();if(!(r<1e-6))for(let i of n){kp.copy(e).sub(i.center);let n=Op.dot(Op),a=2*kp.dot(Op),o=kp.dot(kp)-i.radius*i.radius,s=a*a-4*n*o;if(s<0)continue;let c=Math.sqrt(s);for(let o of[(-a-c)/(2*n),(-a+c)/(2*n)]){if(o<0||o>1)continue;Ap.copy(e).addScaledVector(Op,o).sub(i.center);let n=Ap.dot(i.up);if(n<0)continue;jp.copy(Ap).addScaledVector(i.up,-n);let a=jp.length();if(!(a>1e-9&&jp.dot(i.open)>=a*i.openCos)){t.copy(e).addScaledVector(Op,Math.max(0,o-bp/r));return}}}}var Np=class{view=`third`;dist=4.5;next(){this.view=Sp[(Sp.indexOf(this.view)+1)%Sp.length]}zoom(e){this.dist=Math.min(14,Math.max(1.6,this.dist*(1+e*.0015)))}place(e,t,n,r){if(this.view===`first`){dp(e,n),vp(e,r);return}Cp.copy(e.pos).normalize(),wp.copy(e.pos).addScaledVector(Cp,1.55);let i=this.view===`third`,a=i?Math.min(1.35,Math.max(-.35,.3-e.pitch)):Math.min(1.2,Math.max(-.3,.12-e.pitch*.8)),o=i?-1:1;n.copy(wp).addScaledVector(e.fwd,o*Math.cos(a)*this.dist).addScaledVector(Cp,Math.sin(a)*this.dist),Ep.copy(n).normalize();let s=t.radius+Math.max(t.height(Ep),t.seaLevel??-1/0)+.4;n.length()<s&&n.copy(Ep).multiplyScalar(s),t.shells&&Mp(wp,n,t.shells),Tp.copy(wp).addScaledVector(Cp,i?.25:0),Dp.lookAt(n,Tp,Cp),r.setFromRotationMatrix(Dp)}},Pp={landed:`Gelandet`,hover:`Schweben`,flight:`Flug`,space:`Raumflug`,wrecked:`Zerstört`},Fp=()=>({yaw:0,pitch:0,throttle:0,strafe:0,lift:0,roll:0,boost:!1,brake:!1,land:!1,autoLand:!1}),Ip=[[2.2,3.4],[-2.2,3.4],[2.2,-3],[-2.2,-3]],Lp=[...Ip.map(([e,t])=>[e,0,t]),[0,1.6,6.4],[0,1.6,-5.4],[6.6,1.5,-1.2],[-6.6,1.5,-1.2]],Rp=[[0,1.9,3.4,1.7],[0,1.9,0,1.7],[0,1.9,-3.4,1.7],[4.2,1.5,-1.2,1.1],[-4.2,1.5,-1.2,1.1]],zp=new z(0,3.95,2.35),Bp=1.9,Vp=4,Hp=new z,Up=new z,Wp=new z,Gp=new z,Kp=new z,qp=new z,Jp=new z,Yp=new z,Xp=new z,Zp=new ht,Qp=new ht,$p=new ht,em=new zt,tm=new z,nm=new z;function rm(e,t){return e.radius+Math.max(e.height(t),e.seaLevel??-1/0)}function im(e,t,n,r,i){return i.set(t,n,r).applyQuaternion(e.q).add(e.pos)}function am(e,t,n){let r=Xp.copy(e).normalize(),i=Kp.copy(t).addScaledVector(r,-t.dot(r)).normalize();return tm.crossVectors(i,r),em.makeBasis(tm,i,r),n.setFromRotationMatrix(em)}function om(e,t){let n=1/0;for(let[r,i]of Ip)im(e,r,0,i,Kp),n=Math.min(n,Kp.length()-rm(t,Kp.normalize()));return n}function sm(e,t){let n=cm.set(1,0,0).addScaledVector(t,-t.x);n.lengthSq()<.1&&n.set(0,1,0).addScaledVector(t,-t.y),n.normalize();let r=lm.crossVectors(t,n),i=um.set(0,0,0);for(let t of e)i.add(t);i.divideScalar(e.length);let a=0,o=0,s=0,c=0,l=0,u=e.map(e=>{let u=dm.subVectors(e,i),d=u.dot(n),f=u.dot(r),p=u.dot(t);return a+=d*d,o+=f*f,s+=d*f,c+=d*p,l+=f*p,[d,f,p]}),d=a*o-s*s||1e-9,f=(c*o-l*s)/d,p=(l*a-c*s)/d,m=0;for(let[e,t,n]of u)m=Math.max(m,Math.abs(n-f*e-p*t));return{normal:new z().copy(t).addScaledVector(n,-f).addScaledVector(r,-p).normalize(),slope:Math.atan(Math.hypot(f,p))*180/Math.PI,twist:m}}var cm=new z,lm=new z,um=new z,dm=new z;function fm(e,t){let n=[],r=1/0,i=-1/0,a=!1;for(let[o,s]of Ip){let c=im(e,o,0,s,new z).normalize(),l=t.height(c);t.seaLevel!==null&&l<t.seaLevel&&(a=!0);let u=t.radius+l;r=Math.min(r,u),i=Math.max(i,u),n.push(c.multiplyScalar(u))}let{normal:o,slope:s,twist:c}=sm(n,e.pos.clone().normalize());return{pts:n,spread:i-r,wet:a,slope:s,twist:c,normal:o}}function pm(e,t,n){let r=fm(e,t),i=r.pts.reduce((e,t)=>e.add(t),new z).multiplyScalar(.25),a=`passt`;return r.wet?a=`Wasser`:r.slope>n.landMaxSlope?a=`zu steil (${r.slope.toFixed(0)}°)`:r.twist>n.landMaxTwist?a=`zu uneben`:mm(t,i,i.clone().normalize(),0)&&(a=`Bäume im Weg`),{ok:a===`passt`,why:a,slope:r.slope,centre:i,normal:r.normal}}function mm(e,t,n,r){for(let i of e.colliders){let e=vm.subVectors(i.center,t);if(e.addScaledVector(n,-e.dot(n)),e.length()<i.radius+Vp+r)return!0}return!1}function hm(e,t){let{pts:n}=fm(e,t),r=new z().subVectors(n[0],n[3]).cross(new z().subVectors(n[1],n[2])).normalize(),i=e.pos.clone().normalize();r.dot(i)<0&&r.negate();let a=n.reduce((e,t)=>e.add(t),new z).multiplyScalar(.25),o=new z(0,0,1).applyQuaternion(e.q);o.addScaledVector(r,-o.dot(r)),am(o.lengthSq()>1e-8?o:e.aim,r,e.q),e.pos.copy(a),e.vel.set(0,0,0),e.bank=e.roll=0,e.mode=`landed`,e.landing=!1,e.auto=null,e.throttle=0}function gm(e,t,n){let r=t.clone().normalize(),i=n.clone().addScaledVector(r,-n.dot(r)).normalize(),a={pos:r.clone().multiplyScalar(rm(e,r)),vel:new z,q:am(i,r,new ht),aim:i,aimPitch:0,throttle:0,mode:`landed`,landing:!1,bank:0,roll:0,auto:null,spin:{yaw:0,pitch:0},pulse:null,pulseAsked:!1};return hm(a,e),a}function _m(e,t,n){let r=vm.copy(t).normalize(),i=ym.set(1,0,0).addScaledVector(r,-r.x);i.lengthSq()<.1&&i.set(0,1,0).addScaledVector(r,-r.y),i.normalize();let a=bm.crossVectors(r,i),o=2/e.radius,s=rm(e,r),c=rm(e,xm.copy(r).addScaledVector(i,o).normalize()),l=rm(e,xm.copy(r).addScaledVector(a,o).normalize());return n.copy(r).addScaledVector(i,-(c-s)/2).addScaledVector(a,-(l-s)/2).normalize()}var vm=new z,ym=new z,bm=new z,xm=new z;function Sm(e,t,n){let r=t,i=e.height(r);if(e.seaLevel!==null&&i<e.seaLevel+.3)return 1/0;let a=ym.set(1,0,0).addScaledVector(r,-r.x);a.lengthSq()<.1&&a.set(0,1,0).addScaledVector(r,-r.y),a.normalize();let o=bm.crossVectors(r,a),s=[r.clone().multiplyScalar(e.radius+i)];for(let t=0;t<8;t++){let n=t/8*Math.PI*2,i=4.1/e.radius,c=xm.copy(r).addScaledVector(a,Math.cos(n)*i).addScaledVector(o,Math.sin(n)*i).normalize(),l=e.height(c);if(e.seaLevel!==null&&l<e.seaLevel+.3)return 1/0;s.push(c.clone().multiplyScalar(e.radius+l))}let{slope:c,twist:l}=sm(s,r);return c>n.landMaxSlope*.85||l>n.landMaxTwist*.8||mm(e,s[0],r,3)?1/0:c}function Cm(e,t,n,r=400){let i=t.clone().normalize();if(Sm(e,i,n)<1/0)return i;let a=new z(1,0,0).addScaledVector(i,-i.x);a.lengthSq()<.1&&a.set(0,1,0).addScaledVector(i,-i.y),a.normalize();let o=new z().crossVectors(i,a),s=new z;for(let t=15;t<=r;t+=Math.max(15,t*.06)){let r=Math.min(64,Math.max(8,Math.round(t/15*3))),c=null,l=1/0;for(let u=0;u<r;u++){let d=u/r*Math.PI*2+t*.37;s.copy(i).addScaledVector(a,Math.cos(d)*t/e.radius).addScaledVector(o,Math.sin(d)*t/e.radius).normalize();let f=Sm(e,s,n);f<l&&(l=f,c=s.clone())}if(c)return c}return null}function wm(e,t,n,r,i){let a=Cm(t,e.pos,n,120);if(!a){i.push(`Hier ${r}, kein Landeplatz in der Nähe`);return}e.auto={spot:a,checked:!0,near:!0},e.landing=!1,e.throttle=0;let o=a.distanceTo(e.pos.clone().normalize())*t.radius;i.push(`Hier ${r} · Landeplatz in ${o.toFixed(0)} m`)}function Tm(e,t,n,r){if(e.vel.length()>n.maxSpeed*n.boost){r.push(`Zu schnell für die Landeautomatik (X bremst)`);return}Hp.copy(e.pos).normalize();let i=Xp.copy(e.vel).addScaledVector(Hp,-e.vel.dot(Hp)),a=Wp.copy(e.pos).addScaledVector(i,i.length()/n.flightAccel),o=Math.max(400,Math.min(6e3,e.pos.length()-t.radius)),s=Cm(t,a,n,o)??Cm(t,e.pos,n,o);if(!s){r.push(`Landeautomatik: kein Landeplatz in der Nähe`);return}e.auto={spot:s,checked:!1},e.landing=!1,e.throttle=0;let c=s.distanceTo(Hp)*t.radius;r.push(`Landeautomatik: Landeplatz in ${c.toFixed(0)} m`)}function Em(e,t,n,r,i){let a=e.auto;Hp.copy(e.pos).normalize();let o=e.pos.length(),s=Gp.copy(a.spot).multiplyScalar(o).sub(e.pos);s.addScaledVector(Hp,-s.dot(Hp));let c=s.length();if(!a.checked&&c<90){a.checked=!0;let r=Cm(t,a.spot,n,150);if(!r){e.auto=null,i.push(`Landeautomatik: kein Landeplatz in der Nähe`);return}a.spot.copy(r),s.copy(a.spot).multiplyScalar(o).sub(e.pos),s.addScaledVector(Hp,-s.dot(Hp))}let l=s.length(),u=Math.min(n.autoSpeed,Math.sqrt(n.flightAccel*l),l*1.2);Wp.copy(s).multiplyScalar(l>1e-6?u/l:0);let d=rm(t,Hp);for(let n of[1.5,3,5])d=Math.max(d,rm(t,Kp.copy(e.pos).addScaledVector(Wp,n).normalize()));let f=o-d,p=a.near?l>4?Math.min(n.autoClearance,12+l*.2):6:l>4?Math.max(n.autoClearance,Math.min(50,l*.25)):8,m=Math.max(n.autoSink,Math.min(n.autoSink*4,(f-p)/12)),h=f<p?Math.min(25,(p-f)*1.5):-Math.min(m,Math.sqrt(n.flightAccel*(f-p)));Wp.addScaledVector(Hp,h);let g=Kp.subVectors(Wp,e.vel),_=n.flightAccel*r;g.lengthSq()>_*_&&g.setLength(_),e.vel.add(g);let v=Xp.copy(e.vel).addScaledVector(Hp,-e.vel.dot(Hp));v.length()>3&&e.aim.copy(v).normalize(),e.mode=v.length()>n.hoverMax?`flight`:`hover`,e.aimPitch=0,am(e.aim,Hp,Qp),e.q.slerp(Qp,1-Math.exp(-3*r)),e.bank=e.roll=0,l<2&&v.length()<1.5&&f<14&&(e.landing=!0,i.push(`Landeanflug`))}function Dm(e,t,n,r,i,a,o){e.spin.yaw+=t.yaw,e.spin.pitch+=t.pitch;let s=n.turnRate*1.8*r,c=Math.max(-s,Math.min(s,e.spin.yaw)),l=Math.max(-s,Math.min(s,e.spin.pitch));if(e.spin.yaw-=c,e.spin.pitch-=l,Yp.set(0,1,0).applyQuaternion(e.q),tm.set(1,0,0).applyQuaternion(e.q),qp.set(0,0,1).applyQuaternion(e.q),c&&e.q.premultiply(Zp.setFromAxisAngle(Yp,-c)),l&&e.q.premultiply(Zp.setFromAxisAngle(tm,-l)),t.roll&&e.q.premultiply(Zp.setFromAxisAngle(qp,t.roll*n.rollRate*r)),e.q.normalize(),qp.set(0,0,1).applyQuaternion(e.q),Yp.set(0,1,0).applyQuaternion(e.q),Up.set(-1,0,0).applyQuaternion(e.q),!t.boost)e.pulse&&o.push(`Pulsantrieb aus`),e.pulse=null,e.pulseAsked=!1;else if(!e.pulse&&!e.pulseAsked){let t=t=>t.pos.distanceTo(e.pos)>t.stop+50,n=a.targets.find(e=>e.id===a.selected)??null;if(n&&!t(n)&&(o.push(`Schon bei ${n.name}`),n=null,e.pulseAsked=!0),!n&&!e.pulseAsked){let r=12*Math.PI/180;for(let i of a.targets){let a=Math.acos(Math.min(1,Math.max(-1,Gp.subVectors(i.pos,e.pos).normalize().dot(qp))));a<r&&t(i)&&(r=a,n=i)}n||o.push(`Pulsantrieb: Ziel wählen (T, Karte M) oder vor die Nase nehmen`)}e.pulseAsked=!0,n&&(e.pulse={target:n.id,mix:0},o.push(`Pulsantrieb: Kurs auf ${n.name}`))}let u=e.pulse?a.targets.find(t=>t.id===e.pulse.target):void 0;e.pulse&&!u&&(e.pulse=null);let d=u?u.vel?nm.copy(u.vel).multiplyScalar(e.pulse.mix):void 0:a.drift;u&&(e.pulse.mix=Math.min(1,e.pulse.mix+r/3)),d&&e.vel.sub(d);let f=e.vel.length();if(u){Gp.subVectors(u.pos,e.pos);let t=Gp.length()-u.stop;Gp.normalize();let i=Math.min(n.pulseMax,Math.sqrt(2*n.pulseAccel*Math.max(0,t))),a=n.pulseAccel*r;f+=Math.max(-a,Math.min(a,i-f)),e.vel.copy(Gp).multiplyScalar(f),Qp.setFromUnitVectors(qp,Gp);let s=2*Math.acos(Math.min(1,Math.abs(Qp.w)));s>1e-6&&e.q.premultiply(Zp.slerpQuaternions($p.identity(),Qp,Math.min(1,n.turnRate*2*r/s))),(t<3||t<30&&f<5)&&(e.pulse=null,e.throttle=0,e.vel.set(0,0,0),o.push(`Angekommen bei ${u.name}`)),d&&e.vel.add(d);return}let p=e.throttle*n.spaceMax,m=f>n.spaceMax?n.pulseAccel:n.spaceAccel*(t.brake?2:1);f+=Math.max(-m*r,Math.min(m*r,p-f));let h=f>.5&&e.vel.lengthSq()>1e-6?Gp.copy(e.vel).normalize():Gp.copy(qp);h.lerp(qp,1-Math.exp(-n.spaceGrip*r)).normalize(),e.vel.copy(h).multiplyScalar(f),e.vel.addScaledVector(Yp,t.lift*n.liftSpeed*1.5*r).addScaledVector(Up,t.strafe*n.strafeSpeed*1.5*r);let g=-e.vel.dot(Hp),_=Math.max(0,i-a.ceiling*.9),v=n.maxSpeed+Math.sqrt(2*n.spaceAccel*_);g>v&&e.vel.addScaledVector(Hp,g-v),d&&e.vel.add(d)}function Om(e){qp.set(0,0,1).applyQuaternion(e.q);let t=Xp.copy(qp).addScaledVector(Hp,-qp.dot(Hp));t.lengthSq()>1e-6&&e.aim.copy(t.normalize()),e.aimPitch=Math.max(-1.2,Math.min(1.2,Math.asin(Math.max(-1,Math.min(1,qp.dot(Hp))))));let n=Yp.copy(Hp).addScaledVector(qp,-Hp.dot(qp));if(n.lengthSq()>1e-6){n.normalize();let t=Kp.set(0,1,0).applyQuaternion(e.q);e.roll=Math.atan2(tm.crossVectors(n,t).dot(qp),n.dot(t)),e.bank=e.roll}e.spin.yaw=e.spin.pitch=0,e.pulse=null,e.throttle=Math.min(e.throttle,1)}function km(e,t,n,r,i,a){let o=[];if(e.mode===`wrecked`)return o;if(Hp.copy(e.pos).normalize(),t.yaw&&e.aim.applyAxisAngle(Hp,-t.yaw),e.aim.addScaledVector(Hp,-e.aim.dot(Hp)),e.aim.lengthSq()<1e-10&&(e.aim.set(0,0,1).applyQuaternion(e.q),e.aim.addScaledVector(Hp,-e.aim.dot(Hp))),e.aim.normalize(),e.aimPitch=Math.min(1.2,Math.max(-1.2,e.aimPitch+t.pitch)),Up.crossVectors(e.aim,Hp),e.mode===`landed`)return e.vel.set(0,0,0),t.autoLand&&o.push(`Schon gelandet`),(t.land||t.lift>0)&&(e.mode=`hover`,e.vel.copy(Hp).multiplyScalar(r.liftSpeed*.5),o.push(`Abgehoben`)),o;e.auto&&(t.autoLand||t.land||t.throttle||t.lift||t.strafe||t.brake)?(e.auto=null,e.landing=!1,o.push(`Landeautomatik aus`),t={...t,land:!1}):t.autoLand&&Tm(e,n,r,o),e.throttle=e.auto||t.brake?0:Math.min(1,Math.max(0,e.throttle+t.throttle*r.throttleRate*i));let s=e.throttle*r.maxSpeed*(t.boost?r.boost:1),c=om(e,n);if(t.land){if(e.landing)e.landing=!1,o.push(`Landung abgebrochen`);else if(e.mode===`flight`||e.vel.length()>r.landMaxSpeed||c>r.landMaxHeight)o.push(`Zum Landen tiefer als ${r.landMaxHeight} m und langsamer als ${r.landMaxSpeed} m/s (X bremst)`);else{let t=pm(e,n,r);t.ok?(e.landing=!0,e.throttle=0,o.push(`Landeanflug`)):wm(e,n,r,t.why,o)}}e.landing&&(t.lift>0||t.throttle>0)&&(e.landing=!1,o.push(`Landung abgebrochen`));let l=e.mode;if(e.mode=a&&!e.auto&&!e.landing&&(c>a.ceiling*(l===`space`?.95:1)||l===`space`&&e.pulse)?`space`:!e.landing&&s>=r.hoverMax?`flight`:`hover`,l===`space`&&e.mode!==`space`&&(Om(e),e.vel.length()>r.hoverMax&&(e.mode=`flight`,e.throttle=Math.max(e.throttle,r.hoverMax/r.maxSpeed+.05))),l!==`space`&&e.mode===`space`&&(e.spin.yaw=e.spin.pitch=0,e.pulseAsked=!1),l===`hover`&&e.mode===`flight`&&(e.aimPitch=Math.min(.35,Math.max(-.15,e.aimPitch))),qp.set(0,0,1).applyQuaternion(e.q),e.auto&&!e.landing){if(Em(e,n,r,i,o),!e.auto)return o}else if(e.mode===`space`)Dm(e,t,r,i,c,a,o);else if(e.mode===`hover`){Wp.set(0,0,0),!e.landing&&!t.brake&&Wp.copy(e.aim).multiplyScalar(s).addScaledVector(Up,t.strafe*r.strafeSpeed);let n=e.landing?-r.landSpeed:t.lift*r.liftSpeed;!e.landing&&c<1.5&&(n=Math.max(n,3)),Wp.addScaledVector(Hp,n),Gp.subVectors(Wp,e.vel);let a=r.hoverAccel*(t.brake?2:1)*i;Gp.lengthSq()>a*a&&Gp.setLength(a),e.vel.add(Gp),Gp.subVectors(Wp,e.vel).addScaledVector(Hp,-Gp.dot(Hp)),Yp.copy(Hp).addScaledVector(Gp,.012),am(e.aim,Yp,Qp),e.q.slerp(Qp,1-Math.exp(-4*i)),e.bank=e.roll=0}else{Jp.copy(e.aim).multiplyScalar(Math.cos(e.aimPitch)).addScaledVector(Hp,Math.sin(e.aimPitch));let n=Math.acos(Math.min(1,Math.max(-1,qp.dot(Jp)))),a=Xp.copy(qp).addScaledVector(Hp,-qp.dot(Hp)).clone();n>1e-6&&(Qp.setFromUnitVectors(qp,Jp),Zp.slerpQuaternions($p.identity(),Qp,Math.min(1,r.turnRate*i/n)),qp.applyQuaternion(Zp).normalize());let o=Kp.copy(qp).addScaledVector(Hp,-qp.dot(Hp)),c=a.lengthSq()>1e-8&&o.lengthSq()>1e-8?-a.normalize().cross(o.normalize()).dot(Hp)/i:0,l=Math.min(r.maxBank,Math.max(-r.maxBank,c*r.bankPerTurn));t.roll?e.roll=Math.min(Math.PI,Math.max(-Math.PI,e.roll+t.roll*r.rollRate*i)):e.roll*=Math.exp(-2*i),e.bank+=(l+e.roll-e.bank)*(1-Math.exp(-4*i));let u=e.vel.length(),d=s-u,f=r.flightAccel*(t.boost?2:1)*i;u+=Math.max(-f,Math.min(f,d));let p=r.maxSpeed*r.boost;u>p&&(u=p+(u-p)*Math.exp(-1.5*i));let m=u>.5&&e.vel.lengthSq()>1e-6?Gp.copy(e.vel).normalize():Gp.copy(qp);m.lerp(qp,1-Math.exp(-r.grip*i)).normalize(),e.vel.copy(m).multiplyScalar(u),e.vel.addScaledVector(Hp,t.lift*r.liftSpeed*1.5*i).addScaledVector(Up,t.strafe*r.strafeSpeed*1.5*i);let h=Yp.copy(Hp).addScaledVector(qp,-Hp.dot(qp)).normalize(),g=Xp.crossVectors(qp,h);h.multiplyScalar(Math.cos(e.bank)).addScaledVector(g,Math.sin(e.bank)),am(qp,h,e.q)}e.pos.addScaledVector(e.vel,i);for(let t of n.colliders){im(e,0,Bp,0,Wp),Gp.subVectors(Wp,t.center);let n=Gp.length(),i=t.radius+Vp;if(n>=i||n<1e-6)continue;Gp.divideScalar(n),e.pos.addScaledVector(Gp,i-n);let a=e.vel.dot(Gp);if(-a>r.crashSpeed)return Am(e,o);a<0&&e.vel.addScaledVector(Gp,-a*(1+r.bounce))}let u=0,d=jm;for(let[t,r,i]of Lp){im(e,t,r,i,Kp);let a=Kp.length(),o=rm(n,Kp.divideScalar(a))-a;o>u&&(u=o,d.copy(Kp))}if(Hp.copy(e.pos).normalize(),u>0){let t=_m(n,d,Mm),i=-e.vel.dot(t);if(i>r.crashSpeed)return Am(e,o);e.pos.addScaledVector(Hp,u),i>0&&e.vel.addScaledVector(t,i*(1+r.bounce)),!e.landing&&e.mode===`flight`&&i>5&&o.push(`Bodenberührung`)}if(e.landing&&om(e,n)<=.05){let t=fm(e,n),i=t.wet?`Wasser`:t.slope>r.landMaxSlope?`zu steil (${t.slope.toFixed(0)}°)`:t.twist>r.landMaxTwist?`zu uneben`:null;if(i){let a=!e.auto;e.auto=null,e.landing=!1,e.vel.copy(Hp).multiplyScalar(3),a?wm(e,n,r,i,o):o.push(t.wet?`Kein Landeplatz: Wasser`:`Zu steil zum Landen`)}else hm(e,n),o.push(`Gelandet`)}return o}function Am(e,t){return e.mode=`wrecked`,e.auto=null,e.landing=!1,e.throttle=0,t.push(`Absturz`),t}var jm=new z,Mm=new z;function Nm(e){return Rp.map(([t,n,r,i])=>({center:im(e,t,n,r,new z),radius:i}))}var Pm={chase:`Verfolgerkamera`,cockpit:`Cockpit`},Fm=new z,Im=new z,Lm=new z,Rm=new z,zm=new z,Bm=new z,Vm=new z,Hm=new z,Um=new zt,Wm=class{view=`chase`;dist=24;off=new z;fresh=!0;toggle(){this.view=this.view===`chase`?`cockpit`:`chase`}reset(){this.fresh=!0}zoom(e){this.dist=Math.min(80,Math.max(10,this.dist*(1+e*.0015)))}place(e,t,n,r,i){Fm.copy(e.pos).normalize(),Vm.set(0,1,0).applyQuaternion(e.q);let a=e.mode===`space`,o=e.mode===`flight`||a;if(o?Lm.set(0,0,1).applyQuaternion(e.q):Lm.copy(e.aim).multiplyScalar(Math.cos(e.aimPitch)).addScaledVector(Fm,Math.sin(e.aimPitch)),this.view===`cockpit`){im(e,zp.x,zp.y,zp.z,r),zm.copy(r).add(Lm),Um.lookAt(r,zm,o?Vm:Fm),i.setFromRotationMatrix(Um),this.fresh=!0;return}if(im(e,0,Bp,0,Im),a){Rm.copy(Lm).multiplyScalar(-this.dist).addScaledVector(Vm,this.dist*.22),this.off.lerp(Rm,this.fresh?1:1-Math.exp(-4*n)),this.fresh=!1,r.copy(Im).add(this.off),zm.copy(Im).addScaledVector(Lm,12).addScaledVector(Vm,1.5),Um.lookAt(r,zm,Vm),i.setFromRotationMatrix(Um);return}if(o)Rm.copy(Lm).multiplyScalar(-this.dist).addScaledVector(Fm,this.dist*.22);else{let t=Math.min(1.3,Math.max(-.25,.3-e.aimPitch));Rm.copy(e.aim).multiplyScalar(-Math.cos(t)*this.dist).addScaledVector(Fm,Math.sin(t)*this.dist)}this.fresh?this.off.copy(Rm):this.off.lerp(Rm,1-Math.exp(-(o?3:5)*n)),this.fresh=!1,r.copy(Im).add(this.off),Hm.copy(r).normalize();let s=rm(t,Hm)+1.5;r.length()<s&&r.copy(Hm).multiplyScalar(s),zm.copy(Im).addScaledVector(Lm,o?12:4).addScaledVector(Fm,1.5),Bm.copy(Fm),o&&Bm.lerp(Vm,.35).normalize(),Um.lookAt(r,zm,Bm),i.setFromRotationMatrix(Um)}},Gm=new z(0,Bp+.3,2.3);function Km(){return{glass:new Jr({color:0xa8ecff,transparent:!0,opacity:.28,depthWrite:!1}),glow:new Jr({color:9433343}),flame:new Jr({color:9433343,transparent:!0,opacity:.8,blending:2,depthWrite:!1}),core:new Jr({color:0xffffff,transparent:!0,opacity:.9,blending:2,depthWrite:!1}),warm:new Jr({color:0xffb36b}),blush:new Jr({color:0xff8fa8,transparent:!0,opacity:.6}),lightL:new Jr({color:0xff5a5a}),lightR:new Jr({color:7208842})}}var q=Bp,qm=(e,t)=>(t.add(e),e),J=(e,t,n)=>qm(new H(e,t),n);function Jm(e,t,n,r){let i=new Ca(e.map(([e,t])=>new R(e,t))).getPoints(60),a=(e,t)=>{let r=J(new go(e,32),t,n);r.rotation.x=Math.PI/2,r.position.y=q};if(r){let e=i.findIndex(e=>e.y>=r[0]);a(i.slice(0,e+1),t),a(i.slice(e),r[1])}else a(i,t);return e=>{for(let t=1;t<i.length;t++)if(i[t].y>=e){let n=i[t-1],r=i[t];return n.x+(r.x-n.x)*(e-n.y)/(r.y-n.y||1)}return 0}}function Ym(e,t,n,r,i){let a=new Ji(n,r,14,1,!0);a.translate(0,r/2,0);let o=J(a,i.flame,e);o.rotation.x=-Math.PI/2,o.position.z=t;let s=new Ji(n*.5,r*.55,10,1,!0);return s.translate(0,r*.275,0),J(s,i.core,o),o}function Xm(e,t,n,r,i){let a=qm(new B,i);a.position.copy(n);let o=new z(e,r.foot===`ball`?.17:r.foot===`pad`?.2:.08,t).sub(n),s=o.length(),c=o.clone().normalize(),l=J(new U(r.r,r.r,s*(r.telescope?.6:1),10),r.strut,a);if(l.position.copy(o).multiplyScalar(r.telescope?.3:.5),l.quaternion.setFromUnitVectors(new z(0,1,0),c),r.telescope){let e=J(new U(r.r*.6,r.r*.6,s*.5,8),r.footMat,a);e.position.copy(o).multiplyScalar(.75),e.quaternion.copy(l.quaternion)}if(r.coil)for(let e=0;e<3;e++){let t=J(new xo(r.r+.07,.045,6,14),r.coil,a);t.position.copy(o).multiplyScalar(.3+e*.16),t.quaternion.setFromUnitVectors(new z(0,0,1),c)}let u=r.foot===`ball`?J(new W(.3,14,10),r.footMat,a):r.foot===`pad`?J(new W(.42,16,10,0,Math.PI*2,0,Math.PI/2),r.footMat,a):J(new U(.42,.5,.16,18),r.footMat,a);return r.foot===`ball`&&u.scale.set(1.2,.6,1.2),r.foot===`pad`&&u.scale.set(1,.55,1.15),u.position.copy(o),r.foot===`pad`&&(u.position.y-=.2),a}function Zm(e,t,n,r,i,a){let o=qm(new B,a);o.position.copy(e),o.rotation.x=t,o.scale.setScalar(n),J(new W(1,24,14),r,o).scale.set(.56,.4,.22);let s=[];for(let e of[-.19,.19]){let t=J(new W(1,12,10),i.glow,o);t.scale.set(.075,.12,.05),t.position.set(e,.05,.2),t.userData.y=.12,s.push(t);let n=J(new W(1,10,8),i.blush,o);n.scale.set(.075,.04,.04),n.position.set(e*1.75,-.14,.16)}return s}function Qm(e,t,n,r,i){let a=qm(new B,i);a.position.copy(e);let o=J(new U(.035,.05,t,6),n,a);o.position.y=t/2;let s=J(new W(.15,12,10),r.warm,a);return s.position.y=t+.05,{g:a,bulb:s}}var $m=(e,t,n,r,i=.15)=>{let a=J(new W(i,10,8),t?n.lightL:n.lightR,r);return a.position.copy(e),a};function eh(e,t){let n=K({color:0xf0e9da}),r=K({color:0xe2553c}),i=K({color:4633512}),a=K({color:3488324}),o=K({color:2372682}),s=Jm([[.95,-4.6],[1.3,-4.1],[1.58,-3.1],[1.74,-1.8],[1.8,0],[1.74,1.7],[1.52,3.1],[1.12,4.3],[.8,5.05],[.48,5.45],[.001,5.66]],n,e,[3.9,r]),c=J(new U(.95,.7,.5,24,1,!0),a,e);c.rotation.x=Math.PI/2,c.position.set(0,q,-4.75);let l=J(new W(.66,20,10),t.glow,e);l.scale.set(1,1,.25),l.position.set(0,q,-4.75);let u=(t,n,r)=>{let i=J(new U(s(n)+.025,s(t)+.025,n-t,32,1,!0),r,e);i.rotation.x=Math.PI/2,i.position.set(0,q,(t+n)/2)};u(-2.9,-2.25,i),u(-3.45,-3.25,r),u(3.6,3.7199999999999998,i);for(let t of[1,-1])for(let n of[-1.1,.5]){let r=s(n),a=J(new xo(.34,.08,8,20),i,e);a.rotation.y=Math.PI/2,a.position.set(t*(r-.02),q+.2,n);let c=J(new W(.33,16,10),o,e);c.scale.set(.2,1,1),c.position.set(t*(r-.03),q+.2,n)}let d=Gm.z+.1,f=1.2,p=1.25,m=qm(new B,e);m.position.set(0,q+1.3,d-f*p);let h=J(new W(f,28,14,0,Math.PI*2,0,Math.PI/2),t.glass,m);h.scale.set(1,.95,p),h.position.z=f*p,h.renderOrder=2;let g=J(new xo(f,.06,6,28,Math.PI),r,m);g.rotation.y=Math.PI/2,g.scale.set(p,.95,1),g.position.z=f*p;let _=J(new xo(f,.1,8,32),r,e);_.rotation.x=Math.PI/2,_.scale.set(1,p,1),_.position.set(0,q+1.3,d),th(a,t,e,q+1.25,q+1.45);let v=Zm(new z(0,q+.3,5.5),-.4,1,o,t,e),y=[];for(let a of[1,-1]){let o=J(new W(1,24,12),n,e);o.scale.set(2.6,.26,1.25),o.position.set(a*3.5,q-.35,-1.3),o.rotation.z=a*.12;let s=J(new W(1,20,10),i,e);s.scale.set(.45,.27,1.05),s.position.set(a*4.6,q-.22,-1.3),s.rotation.z=a*.12,J(new W(.36,14,10),r,e).position.set(a*6,q-.03,-1.3),y.push($m(new z(a*6.32,q-.03,-1.2),a>0,t,e))}let b=new Da;b.moveTo(0,0),b.lineTo(2,0),b.quadraticCurveTo(2.7,.3,2.55,1.7),b.quadraticCurveTo(2.45,2.15,1.95,1.95),b.quadraticCurveTo(.9,1,0,0);let x=new fo(b,{depth:.16,bevelEnabled:!0,bevelThickness:.07,bevelSize:.07,bevelSegments:2,curveSegments:12});x.translate(0,0,-.08);for(let[t,n]of[[90,1],[225,.6],[315,.6]]){let i=t*Math.PI/180,a=new z(Math.cos(i),Math.sin(i),0),o=J(x,r,e);o.quaternion.setFromRotationMatrix(new zt().makeBasis(new z(0,0,-1),a,new z(a.y,-a.x,0))),o.scale.setScalar(n),o.position.set(0,q,-2.5).addScaledVector(a,n===1?1.35:.95)}let S=J(new U(.28,.28,.36,16),n,e);S.rotation.z=Math.PI/2,S.position.set(0,q+2.55,-4.15);let C=Qm(new z(.35,q+1.72,-.6),.9,a,t,e),w=[],T=[];for(let o of[1,-1]){let s=qm(new B,e);s.position.set(o*2.5,q+.1,-3.4);let c=J(new qi(.72,1.3,6,16),n,s);c.rotation.x=Math.PI/2;let l=J(new W(.74,16,10,0,Math.PI*2,0,Math.PI/2),r,s);l.rotation.x=Math.PI/2,l.position.z=.65;let u=J(new xo(.74,.1,8,20),i,s);u.position.z=-.2;let d=J(new U(.5,.68,.5,16,1,!0),a,s);d.rotation.x=Math.PI/2,d.position.z=-1.3,T.push(Ym(s,-1.4,.55,2.4,t)),w.push(s)}return{canopy:m,canopyLift:1.05,pods:w,flames:T,gear:Ip.map(([t,n])=>Xm(t,n,new z(t*.55,q-1.3,n),{strut:a,r:.1,foot:`ball`,footMat:r,coil:i},e)),legHeight:q-1.3,antenna:C.g,bulb:C.bulb,navLights:y,eyes:v}}function th(e,t,n,r,i){let a=J(new qi(.32,.4,4,10),e,n);a.scale.set(1.2,1,.5),a.position.set(0,r,Gm.z-.55);let o=J(new qi(.12,.7,4,8),e,n);o.rotation.z=Math.PI/2,o.position.set(0,i,Gm.z+1.1);for(let e of[-.25,0,.25])J(new W(.05,8,6),e===0?t.warm:t.glow,n).position.set(e,i+.11,Gm.z+1.05)}function nh(e,t){let n=K({color:0xf3ead8}),r=K({color:0xe07a3a}),i=K({color:3488324}),a=K({color:2372682}),o=Jm([[.7,-4.5],[1.25,-4.15],[1.62,-3.3],[1.82,-1.9],[1.86,-.2],[1.8,1.4],[1.6,2.9],[1.25,4],[.8,4.65],[.001,4.95]],n,e);for(let[t,n]of[[-3.05,-2.55],[-1.85,-1.35],[-.65,-.15]]){let i=J(new U(o(n)+.03,o(t)+.03,n-t,32,1,!0),r,e);i.rotation.x=Math.PI/2,i.position.set(0,q,(t+n)/2)}let s=J(new W(.62,18,10),i,e);s.scale.set(1,1,.45),s.position.set(0,q,-4.5);let c=J(new W(.45,16,8),t.glow,e);c.scale.set(1,1,.3),c.position.set(0,q,-4.72);let l=J(new W(1,20,12),r,e);l.scale.set(.16,.95,.85),l.position.set(0,q+1.75,-3.2),l.rotation.x=-.35;let u=1.42,d=qm(new B,e);d.position.set(0,q+1.05,Gm.z+.15-u*1.12);let f=J(new W(u,30,16,0,Math.PI*2,0,Math.PI/2),t.glass,d);f.scale.set(1,1.08,1.12),f.position.z=u*1.12,f.renderOrder=2;let p=J(new xo(u,.07,6,28,Math.PI),i,d);p.rotation.y=Math.PI/2,p.scale.set(1.12,1.08,1),p.position.z=u*1.12;let m=J(new xo(u,.13,8,32),r,e);m.rotation.x=Math.PI/2,m.scale.set(1,1.12,1),m.position.set(0,q+1.05,Gm.z+.15),th(i,t,e,q+1.2,q+1.38);let h=Zm(new z(0,q+.05,4.72),-.2,1.25,a,t,e),g=qm(new B,e);g.position.set(0,q+1.55,-.9);let _=Qm(new z(.45,0,0),.85,i,t,g),v=Qm(new z(-.45,0,0),.85,i,t,g);_.g.rotation.z=-.3,v.g.rotation.z=.3;let y=[],b=[],x=[];for(let a of[1,-1]){let o=J(new qi(.32,1.5,4,12),n,e);o.rotation.z=Math.PI/2,o.scale.set(1,1,1.9),o.position.set(a*2.4,q-.1,-1.4);let s=qm(new B,e);s.position.set(a*3.75,q-.1,-1.4);let c=J(new U(1.05,1.05,.9,28,1,!0),n,s);c.rotation.x=Math.PI/2;for(let e of[.45,-.45]){let t=J(new xo(1.05,.14,8,28),e>0?r:i,s);t.position.z=e}let l=J(new U(.93,.93,.86,28,1,!0),i,s);l.rotation.x=Math.PI/2,J(new W(.26,14,10),r,s).scale.set(1,1,1.6);for(let e=0;e<4;e++){let t=J(new Ki(.08,.85,.22),i,s);t.rotation.z=e*Math.PI/2+.4,t.rotation.y=.35,t.position.set(Math.sin(-t.rotation.z)*.5,Math.cos(t.rotation.z)*.5,0)}b.push(Ym(s,-.45,.8,1.6,t)),x.push($m(new z(a*1.2,0,0),a>0,t,s,.13)),y.push(s)}return{canopy:d,canopyLift:1.1,pods:y,flames:b,gear:Ip.map(([t,n])=>Xm(t,n,new z(t*.5,q-1.2,n*.92),{strut:i,r:.16,foot:`pad`,footMat:r},e)),legHeight:q-1.2,antenna:g,bulb:_.bulb,navLights:x,eyes:h}}function rh(e,t,n,r,i,a){let o=new Da,s=e/2-r,c=t/2-r;o.moveTo(-s,-t/2),o.lineTo(s,-t/2),o.quadraticCurveTo(e/2,-t/2,e/2,-c),o.lineTo(e/2,c),o.quadraticCurveTo(e/2,t/2,s,t/2),o.lineTo(-s,t/2),o.quadraticCurveTo(-e/2,t/2,-e/2,c),o.lineTo(-e/2,-c),o.quadraticCurveTo(-e/2,-t/2,-s,-t/2);let l=.12,u=new fo(o,{depth:n-2*l,bevelEnabled:!0,bevelThickness:l,bevelSize:l,bevelSegments:3,curveSegments:6});return u.translate(0,0,-(n-2*l)/2),J(u,i,a)}function ih(e,t){let n=K({color:0xeeeae2}),r=K({color:0xe07a3a}),i=K({color:3488324}),a=K({color:9082531}),o=K({color:2372682}),s=K({color:6262634});rh(3.3,2.5,5.7,.7,n,e).position.set(0,q+.15,-2.05),rh(3,2,4.3,.6,n,e).position.set(0,q-.05,2.85);for(let t of[1,-1])J(new Ki(.06,.35,5),r,e).position.set(t*1.68,q-.2,-2.1),J(new Ki(.06,.35,3.6),r,e).position.set(t*1.53,q-.2,2.8);for(let t=0;t<4;t++){let n=J(new Ki(.42,.12,.06),t%2?i:r,e);n.position.set(-.9+t*.6,q-.6,-4.96),n.rotation.z=.6}rh(2,1.4,.16,.25,i,e).position.set(0,q+.35,-4.95),J(new Ki(.6,.08,.1),r,e).position.set(0,q+.15,-5.06);let c=qm(new B,e);c.position.set(0,q+.95,Gm.z-1.5);let l=J(new W(1,30,16,0,Math.PI*2,0,Math.PI/2),t.glass,c);l.scale.set(1.3,1.65,1.6),l.position.z=1.6,l.renderOrder=2;let u=J(new xo(1,.06,6,28,Math.PI),i,c);u.rotation.y=Math.PI/2,u.scale.set(1.6,1.65,1),u.position.z=1.6;let d=J(new xo(1,.1,8,32),i,e);d.rotation.x=Math.PI/2,d.scale.set(1.3,1.6,1),d.position.set(0,q+.95,Gm.z+.1),th(i,t,e,q+1.2,q+1.15),rh(2,.75,.2,.3,o,e).position.set(0,q-.15,5);let f=[];for(let n of[-.55,.55]){let r=J(new Ki(.5,.36,.06),t.glow,e);r.position.set(n,q-.12,5.13),r.userData.y=1,f.push(r);let i=J(new W(1,10,8),t.blush,e);i.scale.set(.12,.05,.03),i.position.set(n*1.75,q-.42,5.1)}let p=J(new qi(.14,2.6,4,10),r,e);p.rotation.z=Math.PI/2,p.position.set(0,q-.95,5.05);for(let t of[-1.3,1.3])J(new Ki(.1,.1,4.6),a,e).position.set(t,q+1.62,-2);for(let[t,n,r]of[[-.6,-1.4,1],[.5,-2.9,.85],[-.55,-3.7,.7]])J(new Ki(+r,.6*r,.9*r),s,e).position.set(t,q+1.4+.3*r,n);let m=qm(new B,e);m.position.set(.85,q+1.45,-.4);let h=J(new U(.05,.06,.8,6),i,m);h.position.y=.4;let g=J(new W(.4,16,8,0,Math.PI*2,0,Math.PI/2.6),a,m);g.position.y=.85,g.rotation.x=1.1;let _=J(new W(.12,10,8),t.warm,m);_.position.set(0,1,.2);let v=[],y=[],b=[];for(let a of[1,-1]){rh(3.6,.42,2.3,.2,n,e).position.set(a*3.2,q+.35,-2.2),rh(.5,.46,2.34,.2,r,e).position.set(a*4.45,q+.35,-2.2);let o=qm(new B,e);o.position.set(a*5.3,q+.35,-2.2);let s=J(new U(.6,.6,1.8,20),n,o);s.rotation.x=Math.PI/2;let c=J(new xo(.6,.12,8,20),r,o);c.position.z=.9;let l=J(new U(.5,.5,.1,18),i,o);l.rotation.x=Math.PI/2,l.position.z=.85;let u=J(new U(.42,.58,.45,18,1,!0),i,o);u.rotation.x=Math.PI/2,u.position.z=-1.1,y.push(Ym(o,-1.3,.45,2,t)),b.push($m(new z(a*.66,0,.2),a>0,t,o,.13)),v.push(o)}return{canopy:c,canopyLift:.95,pods:v,flames:y,gear:Ip.map(([t,n])=>Xm(t,n,new z(t*.6,q-1.1,n*.9),{strut:a,r:.13,foot:`disc`,footMat:i,telescope:!0},e)),legHeight:q-1.1,antenna:m,bulb:_,navLights:b,eyes:f}}function ah(e,t){let n=K({color:0xf0ebe0}),r=K({color:4169623}),i=K({color:2977651}),a=K({color:0xe2643c}),o=K({color:3488324}),s=K({color:2372682}),c=J(new W(1,36,18),n,e);c.scale.set(2,1.05,5.5),c.position.set(0,q,.3);let l=J(new W(1,40,14),n,e);l.scale.set(6,.36,2.7),l.position.set(0,q-.2,-1.5);let u=J(new W(1,40,14,0,Math.PI*2,0,Math.PI/2),r,e);u.scale.set(5.6,.34,2.35),u.position.set(0,q-.13,-1.6);for(let t of[-.75,.75]){let n=J(new W(1,20,10),i,e);n.scale.set(.22,.4,3.2),n.position.set(t,q+.72,-1.2)}let d=[];for(let n of[1,-1]){let r=J(new W(1,16,10),a,e);r.scale.set(.12,.75,.9),r.position.set(n*5.85,q+.25,-1.9),r.rotation.z=-n*.35,d.push($m(new z(n*6.05,q-.15,-1.1),n>0,t,e))}for(let t of[1,-1]){let n=J(new W(1,16,10),a,e);n.scale.set(.1,.8,.95),n.position.set(t*.9,q+1.1,-4),n.rotation.set(-.45,0,-t*.4)}let f=qm(new B,e);f.position.set(0,q+.85,Gm.z-1.55);let p=J(new W(1,30,16,0,Math.PI*2,0,Math.PI/2),t.glass,f);p.scale.set(1.15,1.45,2.3),p.position.z=1.7,p.renderOrder=2;let m=J(new xo(1,.1,8,32),a,e);m.rotation.x=Math.PI/2,m.scale.set(1.15,2.3,1),m.position.set(0,q+.85,Gm.z+.15),th(o,t,e,q+1.15,q+1.2);let h=Zm(new z(0,q-.15,5.55),-.15,1.15,s,t,e),g=Qm(new z(0,q+.95,-2.6),.75,o,t,e),_=[],v=[];for(let r of[1,-1]){let i=qm(new B,e);i.position.set(r*2.7,q-.05,-4.2);let s=J(new qi(.5,1.5,6,16),n,i);s.rotation.x=Math.PI/2;let c=J(new xo(.52,.08,8,20),a,i);c.position.z=.4;let l=J(new U(.36,.48,.4,16,1,!0),o,i);l.rotation.x=Math.PI/2,l.position.z=-1.2,v.push(Ym(i,-1.35,.4,2.4,t)),_.push(i)}return{canopy:f,canopyLift:.9,pods:_,flames:v,gear:Ip.map(([t,n])=>Xm(t,n,new z(t*.75,q-.45,n),{strut:o,r:.08,foot:`ball`,footMat:a},e)),legHeight:q-.45,antenna:g.g,bulb:g.bulb,navLights:d,eyes:h}}var oh=[{id:`heute`,name:`Retro-Rakete`,note:`der Platzhalter von 0.1.8 bis 0.1.20`,build:eh},{id:`A`,name:`Hummel`,note:`rund und kurz, große Kuppel, Mantelpropeller`,build:nh},{id:`B`,name:`Feldwagen`,note:`Geländewagen mit Glaskabine und Dachgepäck`,build:ih},{id:`C`,name:`Rochen`,note:`flach, breite Flügel, lange Kanzel`,build:ah}],sh=4,ch=class{design;root=new B;upper=new B;pods;flames;gear;canopy;canopyLift;legHeight;antenna;bulb;navLights;eyes;smoke=new B;puffs=[];droop=0;tilt=0;fold=0;time=0;press=0;pressVel=0;swing={x:0,z:0,vx:0,vz:0};lastVel=new z;lastMode=null;awake=0;nextBlink=2;blink=-1;constructor(e=`C`){this.design=e,this.root.add(this.upper);let t=(oh.find(t=>t.id===e)??oh[0]).build(this.upper,Km());this.pods=t.pods,this.flames=t.flames,this.gear=t.gear,this.canopy=t.canopy,this.canopyLift=t.canopyLift,this.legHeight=t.legHeight,this.antenna=t.antenna,this.bulb=t.bulb,this.navLights=t.navLights,this.eyes=t.eyes;let n=new W(.5,8,6),r=this.pods[0].position.clone().add(new z(0,1.1,0));this.smoke.position.copy(r);for(let e=0;e<sh;e++){let e=new H(n,new Jr({color:0x9aa0a8,transparent:!0,opacity:.4,depthWrite:!1}));e.castShadow=!1,this.puffs.push(e),this.smoke.add(e)}this.smoke.visible=!1,this.upper.add(this.smoke),this.root.traverse(e=>{e instanceof H&&(e.castShadow=!(e.material instanceof Jr),e.receiveShadow=!1)})}seat(e){return this.upper.updateMatrix(),e.copy(Gm).applyMatrix4(this.upper.matrix).applyQuaternion(this.root.quaternion).add(this.root.position)}bump(e){this.pressVel+=e}update(e,t,n={canopy:0,pilot:!1}){if(this.root.position.copy(e.pos),this.root.quaternion.copy(e.q),t<=0)return;this.time+=t;let r=this.time,i=1-Math.exp(-3*t);this.lastMode&&this.lastMode!==`landed`&&e.mode===`landed`&&this.bump(2.2),this.lastMode=e.mode,this.tilt+=(+(e.mode===`flight`||e.mode===`space`)-this.tilt)*i;let a=(1-this.tilt)*(Math.PI/2);for(let e of this.pods)e.rotation.x=-a;let o=e.mode===`landed`||e.mode===`wrecked`?0:e.mode===`hover`?.45+e.vel.length()*.01:.4+e.throttle*.6;this.flames.forEach((e,t)=>{e.visible=o>.01;let n=1+Math.sin(r*37+t*2.1)*.08+Math.sin(r*23+t)*.06;e.scale.set(.6+o*.5,(.4+o*1.2)*n,.6+o*.5)}),this.fold+=(+(e.mode===`flight`||e.mode===`space`)-this.fold)*i,this.pressVel+=(-140*this.press-9*this.pressVel)*t,this.press=Math.max(-.15,Math.min(.3,this.press+this.pressVel*t));let s=e.mode===`landed`,c=s&&n.pilot?Math.sin(r*2.2)*.025:0,l=s?this.press+c:0;this.upper.position.y=-l;for(let e of this.gear)e.scale.y=(1-this.fold*.85)*(1-l/this.legHeight),e.visible=this.fold<.97;let u=+(e.mode===`hover`);this.upper.rotation.z=Math.sin(r*2.1)*.035*u,this.upper.rotation.x=Math.sin(r*1.6+1)*.02*u,this.canopy.rotation.x=-n.canopy*this.canopyLift;let d=e.vel.clone().sub(this.lastVel).divideScalar(t);this.lastVel.copy(e.vel);let f=e.q.clone().invert();d.applyQuaternion(f);let p=Math.max(-60,Math.min(60,d.z)),m=Math.max(-60,Math.min(60,d.x)),h=this.swing;h.vx+=(-70*h.x-5*h.vx+p*.08+this.pressVel*3)*t,h.vz+=(-70*h.z-5*h.vz-m*.08)*t,h.x=Math.max(-.8,Math.min(.8,h.x+h.vx*t)),h.z=Math.max(-.8,Math.min(.8,h.z+h.vz*t)),this.antenna&&(this.antenna.rotation.x=h.x,this.antenna.rotation.z=-.15+h.z);let g=n.broken===!0;this.droop+=(+!!g-this.droop)*i,this.pods[0].rotation.z=this.droop*.35,this.smoke.visible=g||this.droop>.02;for(let e=0;e<sh;e++){let t=(r+e*.6)%2.4/2.4,n=this.puffs[e];n.position.set(Math.sin(e*2.3+t*3)*.25*t,t*2.4,0),n.scale.setScalar(.4+t*1.1),n.material.opacity=g?.45*(1-t):0}this.bulb&&(this.bulb.visible=r%1.6<.9),this.navLights[0].visible=(r+.5)%1.2<.6,this.navLights[1].visible=r%1.2<.6,this.awake+=(+!!n.pilot-this.awake)*Math.min(1,t*4),this.nextBlink-=t,this.nextBlink<=0&&this.blink<0&&(this.blink=0,this.nextBlink=Math.random()<.25?.3:2+Math.random()*3);let _=1;this.blink>=0&&(this.blink+=t,_=Math.abs(1-this.blink/.08),this.blink>.16&&(this.blink=-1,_=1));let v=(e.mode===`flight`||e.mode===`space`)&&e.vel.length()>120?.6:1,y=(.22+.78*this.awake)*v;for(let e of this.eyes)e.scale.y=e.userData.y*Math.max(.1,_*y)}dispose(){this.root.traverse(e=>{e instanceof H&&e.geometry.dispose()}),this.root.removeFromParent()}},lh={in:{hop:.45,land:1.2,close:1.35,shut:1.8,end:1.85,wave:0},out:{hop:.55,land:1.3,close:1.35,shut:1.8,end:2.1,wave:1.45}},uh=e=>Math.min(1,Math.max(0,e)),dh=(e,t,n)=>{let r=uh((n-e)/(t-e));return r*r*(3-2*r)},fh=new z(0,1,0);function ph(e,t){let n=e.pos.clone().normalize(),r=new z().crossVectors(e.fwd,n);return t.setFromRotationMatrix(new zt().makeBasis(r,n,e.fwd.clone().negate()))}function mh(e,t){return t.copy(e.q).multiply(new ht().setFromAxisAngle(fh,Math.PI))}var hh=class{kind;t=0;times;from=new z;to=new z;qFrom=new ht;qTo=new ht;lift;pos=new z;q=new ht;vel=new z;fired=new Set;constructor(e,t,n){this.kind=e,this.times=lh[e];let r=im(t,Gm.x,Gm.y,Gm.z,new z),i=mh(t,new ht),a=ph(n,new ht);e===`in`?(this.from.copy(n.pos),this.to.copy(r),this.qFrom.copy(a),this.qTo.copy(i)):(this.from.copy(r),this.to.copy(n.pos),this.qFrom.copy(i),this.qTo.copy(a)),this.lift=1.6+.5*Math.abs(this.to.length()-this.from.length()),this.place()}get done(){return this.t>=this.times.end}get canSkip(){return this.kind===`out`&&this.t>this.times.land+.25}finish(){this.t=this.times.end}get seated(){return this.kind===`in`?this.t>=this.times.land:this.t<this.times.hop}get canopy(){let{hop:e,close:t,shut:n}=this.times;return dh(0,e,this.t)*(1-dh(t,n,this.t))}get camBlend(){return dh(.15,this.times.land+.35,this.t)}update(e){let t=this.pos.clone();this.t=Math.min(this.times.end,this.t+e),this.place(),e>0&&this.vel.copy(this.pos).sub(t).divideScalar(e);let n=[],r=(e,t)=>{this.t>=t&&!this.fired.has(e)&&(this.fired.add(e),n.push(e))};return r(`open`,0),r(`hop`,this.times.hop),r(this.kind===`in`?`seat`:`touch`,this.times.land),r(`close`,this.times.close),n}place(){let{hop:e,land:t}=this.times,n=uh((this.t-e)/(t-e)),r=this.from.length()+(this.to.length()-this.from.length())*n+4*this.lift*n*(1-n);this.pos.copy(this.from).lerp(this.to,n).normalize().multiplyScalar(r);let i=dh(0,1,n);this.q.copy(this.qFrom).slerp(this.qTo,i).multiply(new ht().setFromAxisAngle(fh,i*Math.PI*2))}pose(){let{hop:e,land:t,wave:n,end:r}=this.times,i=this.t,a=i>e&&i<t,o=i<e?dh(e-.3,e-.05,i):0,s=i>=t?1-dh(t,t+.35,i):0;return{pos:this.pos,q:this.q,vel:this.vel,pitch:0,speed:0,airborne:a,sitting:this.kind===`in`?i>=t:i<e-.3,crouch:Math.max(o,s*.9),wave:n?dh(n,n+.15,i)*(1-dh(r-.15,r,i)):0}}},gh=[[1,.85,.4],[1,.5,.1],[.8,.16,.04],[.22,.1,.07]];function _h(e,t){let n=Math.min(2.999,e*3),r=Math.floor(n),i=n-r,a=gh[r],o=gh[r+1];t.setRGB(a[0]+(o[0]-a[0])*i,a[1]+(o[1]-a[1])*i,a[2]+(o[2]-a[2])*i)}var vh=6,yh=new z,bh=class{world;root=new B;t=0;pieces=[];puffs=[];flames=[];flash;flashMat;up;constructor(e,t,n){this.world=n,this.root.position.copy(e),this.up=e.clone().normalize();let r=new ho(1,3),i=()=>new z(Math.random()-.5,Math.random()-.5,Math.random()-.5);this.flashMat=new Jr({color:0xfff4d0,transparent:!0,blending:2,depthWrite:!1,fog:!1}),this.flash=new H(r,this.flashMat),this.root.add(this.flash);for(let e=0;e<22;e++){let e=new Jr({transparent:!0,opacity:0,depthWrite:!1,fog:!1}),t=new H(r,e),n=i().normalize().multiplyScalar(4+Math.random()*9).addScaledVector(this.up,3+Math.random()*4);this.flames.push({mesh:t,mat:e,vel:n,size:2.5+Math.random()*3.5,start:Math.random()*.25,life:.9+Math.random()*.9}),this.root.add(t)}for(let e=0;e<16;e++){let t=new Jr({color:e%3?3091241:5064258,transparent:!0,opacity:0,depthWrite:!1}),n=new H(r,t),a=i().multiplyScalar(5).addScaledVector(this.up,3+Math.random()*6);n.position.copy(i()).multiplyScalar(3),this.puffs.push({mesh:n,mat:t,vel:a,size:2.5+Math.random()*3,start:.3+Math.random()*.8,life:4.8}),this.root.add(n)}let a=[K({color:0xf0ebe0}),K({color:4169623}),K({color:0xe2643c}),K({color:3488324})],o=t.clone().multiplyScalar(.25);o.addScaledVector(this.up,-Math.min(0,o.dot(this.up)));for(let e=0;e<36;e++){let t=.3+Math.random()*1.1,n=new H(new Ki(t,t*(.2+Math.random()*.5),t*(.5+Math.random())),a[e%a.length]);n.castShadow=!0;let r=new z(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize().multiplyScalar(10+Math.random()*25).addScaledVector(this.up,8+Math.random()*14).add(o);this.pieces.push({mesh:n,vel:r,spin:new z(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(14),rest:!1}),this.root.add(n)}}get alive(){return this.t<vh}update(e){this.t+=e;let t=this.t;this.flash.scale.setScalar(3+t*40),this.flashMat.opacity=Math.max(0,.8-t/.2),this.flash.visible=this.flashMat.opacity>0;for(let n of this.flames){let r=(t-n.start)/n.life;n.mesh.visible=r>0&&r<1,n.mesh.visible&&(n.mesh.position.addScaledVector(n.vel,e),n.vel.multiplyScalar(Math.exp(-2.5*e)).addScaledVector(this.up,2*e),n.mesh.scale.setScalar(n.size*(.3+.7*Math.sqrt(Math.min(1,r*4)))),_h(r,n.mat.color),n.mat.opacity=r<.7?.95:.95*(1-r)/.3)}for(let n of this.puffs){let r=t-n.start;n.mesh.visible=r>0,r<0||(n.mesh.position.addScaledVector(n.vel,e),n.vel.multiplyScalar(Math.exp(-.5*e)).addScaledVector(this.up,.8*e),n.mesh.scale.setScalar(n.size*(.4+.6*(1-Math.exp(-r*.9)))),n.mat.opacity=Math.min(.75,r*2)*Math.max(0,1-r/n.life))}let n=this.world.g;for(let t of this.pieces){if(t.rest)continue;t.vel.addScaledVector(this.up,-n*e),t.mesh.position.addScaledVector(t.vel,e),t.mesh.rotation.x+=t.spin.x*e,t.mesh.rotation.y+=t.spin.y*e,t.mesh.rotation.z+=t.spin.z*e,yh.copy(t.mesh.position).add(this.root.position);let r=yh.length(),i=rm(this.world,yh.divideScalar(r))+.15;if(r<i){if(t.mesh.position.addScaledVector(this.up,i-r),t.vel.length()<4)t.rest=!0;else{let e=t.vel.dot(this.up);t.vel.addScaledVector(this.up,-e*1.35).multiplyScalar(.5),t.spin.multiplyScalar(.5)}}}}dispose(){this.root.traverse(e=>{e instanceof H&&e.geometry.dispose()}),this.root.removeFromParent()}},xh=8257434,Sh=0xff6b5a,Ch=new z(0,0,1),wh=class{mesh;mat=new Jr({color:xh,transparent:!0,opacity:.8,depthWrite:!1,side:2});constructor(){this.mesh=new H(new yo(4.3,4.9,48),this.mat),this.mesh.renderOrder=3,this.mesh.visible=!1}show(e,t){if(this.mesh.visible=!!e,!e)return;this.mesh.position.copy(e.centre).addScaledVector(e.normal,.3),this.mesh.quaternion.setFromUnitVectors(Ch,e.normal);let n=1+Math.sin(t*4)*.04;this.mesh.scale.set(n,n,1),this.mat.color.setHex(e.ok?xh:Sh),this.mat.opacity=e.ok?.85:.6}},Th=1024,Eh={uDetail:{value:new Pt(1,12,45,0)},uDetailOrigin:{value:new z}};function Dh(e){let t=e=>e-Math.floor(e/Th)*Th;Eh.uDetailOrigin.value.set(t(e.x),t(e.y),t(e.z))}var Oh=`varying vec3 vDetailPos;
`,kh=`
uniform vec3 uDetailOrigin;
varying vec3 vDetailPos;
// value noise on a lattice that repeats every 256 cells: at the frequencies below (1/4 .. 4 per metre) that
// divides 1024 m, the period of uDetailOrigin
float dHash( vec3 c ) {
  uvec3 q = uvec3( ivec3( mod( c, 256.0 ) ) );
  uint h = q.x * 1597334677u ^ q.y * 3812015801u ^ q.z * 2798796415u;
  h = ( h ^ ( h >> 16u ) ) * 2246822519u;
  h ^= h >> 13u;
  return float( h ) * ( 1.0 / 4294967295.0 );
}
float dNoise( vec3 p ) {
  vec3 i = floor( p ), f = fract( p );
  f = f * f * ( 3.0 - 2.0 * f );
  return mix(
    mix( mix( dHash( i ), dHash( i + vec3( 1, 0, 0 ) ), f.x ), mix( dHash( i + vec3( 0, 1, 0 ) ), dHash( i + vec3( 1, 1, 0 ) ), f.x ), f.y ),
    mix( mix( dHash( i + vec3( 0, 0, 1 ) ), dHash( i + vec3( 1, 0, 1 ) ), f.x ), mix( dHash( i + vec3( 0, 1, 1 ) ), dHash( i + vec3( 1, 1, 1 ) ), f.x ), f.y ),
    f.z );
}
// a firm edge at t that stays one pixel wide, so the dabs neither blur close up nor alias further away
float dEdge( float t, float x ) {
  float w = max( fwidth( x ), 0.015 );
  return smoothstep( t - w, t + w, x );
}
`,Ah=`
{
  float dDist = length( vViewPosition );
  float dNear = uDetail.x * ( 1.0 - smoothstep( uDetail.y, uDetail.z, dDist ) );
  if ( dNear > 0.0 ) {
    vec3 dp = vDetailPos + uDetailOrigin;
    float big = dNoise( dp * 0.25 );
    float mid = dNoise( dp * 1.0 );
    float fine = dNoise( dp * 4.0 );
    // the fine dabs only in the first metres
    float fineK = 1.0 - smoothstep( uDetail.y * 0.35, uDetail.y, dDist );
    float lit = dEdge( 0.64, mid * 0.65 + mix( 0.5, fine, fineK ) * 0.35 );
    float shade = 1.0 - dEdge( 0.36, mid * 0.6 + big * 0.4 );
    vec3 c = diffuseColor.rgb * ( 0.9 + 0.2 * big );
    // light dabs a little warmer, like sunlit tips; dark ones a little cooler
    c = mix( c, c * vec3( 1.16, 1.13, 0.95 ), lit * 0.55 );
    c = mix( c, c * vec3( 0.8, 0.84, 0.86 ), shade * 0.5 );
    diffuseColor.rgb = mix( diffuseColor.rgb, c, dNear );
  }
}
`;function jh(e){e.fragmentShader.includes(`float dNoise(`)||(e.uniforms.uDetailOrigin=Eh.uDetailOrigin,e.vertexShader=Oh+e.vertexShader.replace(`#include <project_vertex>`,`#include <project_vertex>
vDetailPos = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz;
`),e.fragmentShader=kh+e.fragmentShader)}function Mh(e){let t=e.onBeforeCompile.bind(e),n=e.customProgramCacheKey();e.onBeforeCompile=(e,n)=>{t(e,n),jh(e),e.uniforms.uDetail=Eh.uDetail,e.fragmentShader=`uniform vec4 uDetail;
`+e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
`+Ah)},e.customProgramCacheKey=()=>n+`|detail`,e.needsUpdate=!0}var Nh=4096,Ph=70,Fh=480,Ih=!1;function Lh(){if(Ih)return;Ih=!0;let e=Rs.shadowmap_pars_fragment,t=e.indexOf(`getPointShadow`);Rs.shadowmap_pars_fragment=e.slice(0,t).replaceAll(`return mix( 1.0, shadow, shadowIntensity );`,`vec2 shadowEdge = abs( shadowCoord.xy * 2.0 - 1.0 );
			return mix( 1.0, shadow, shadowIntensity * ( 1.0 - smoothstep( 0.76, 0.98, max( shadowEdge.x, shadowEdge.y ) ) ) );`)+e.slice(t)}function Rh(e,t=Nh){Lh(),e.castShadow=!0,e.shadow.mapSize.set(t,t)}function zh(e,t){e.shadow.mapSize.x!==t&&(e.shadow.map?.dispose(),e.shadow.map=null,e.shadow.mapSize.set(t,t))}var Bh=new z,Vh=new z,Hh=new z,Uh=new z,Wh=new z(0,1,0),Gh=new z(1,0,0);function Kh(e,t,n,r,i,a){let o=Ph+Math.max(0,n.distanceTo(r))*.8,s=Math.min(Fh,Ph*1.25**Math.round(Math.log(o/Ph)/Math.log(1.25)));Uh.copy(a).addScaledVector(i,-a.dot(i)),Uh.lengthSq()>1e-6&&Uh.normalize(),Hh.copy(r).addScaledVector(Uh,s*.45),Bh.crossVectors(Math.abs(t.y)<.999?Wh:Gh,t).normalize(),Vh.crossVectors(t,Bh);let c=2*s/Nh,l=Hh.dot(Bh),u=Hh.dot(Vh);Hh.addScaledVector(Bh,Math.round(l/c)*c-l).addScaledVector(Vh,Math.round(u/c)*c-u),Hh.sub(n);let d=600+s;e.target.position.copy(Hh),e.position.copy(Hh).addScaledVector(t,d);let f=e.shadow.camera;f.left=f.bottom=-s,f.right=f.top=s,f.near=1,f.far=d+s*1.5,f.updateProjectionMatrix(),e.shadow.bias=-.24/f.far,e.shadow.normalBias=c/.068*.12/Math.max(.2,i.dot(t))}var qh={value:0},Jh={value:0};function Yh(e){let t=e.sky.water;return e.seaLevel===null||!t?null:{uWaterR:{value:e.radius+e.seaLevel},uWaterCentre:{value:new z},uShallow:{value:new V(t.shallow)},uDeep:{value:new V(t.deep)},uFoam:{value:new V(t.foam)},uSkyTint:{value:new V(e.sky.horizon)},uClear:{value:t.clear},uWaterTime:qh,uUnder:Jh}}var Xh=`
uniform float uWaterR;
uniform vec3 uWaterCentre;
uniform vec3 uShallow;
uniform vec3 uDeep;
uniform vec3 uFoam;
uniform vec3 uSkyTint;
uniform float uClear;
uniform float uWaterTime;
uniform float uUnder;
`,Zh=`
{
  float hs = length( vDetailPos - uWaterCentre ) - uWaterR;
  vec3 wdp = vDetailPos + uDetailOrigin;
  // where one pixel spans more height than the foam is thick, the fine things go (no sparkle from afar)
  float wfar = 1.0 - smoothstep( 0.1, 0.3, fwidth( hs ) );
  float d = max( -hs, 0.0 );
  float under = 1.0 - dEdge( 0.0, hs );
  vec3 wc = mix( diffuseColor.rgb, uShallow, 0.3 + 0.45 * smoothstep( 0.0, 1.5, d ) );
  wc = mix( wc, uDeep, 0.55 * dEdge( uClear * 0.35, d ) + 0.4 * smoothstep( uClear * 0.35, uClear, d ) );
  diffuseColor.rgb = mix( diffuseColor.rgb, wc, under );
  // the swash runs up to 0.3 m over the sea and back, a little out of step along the shore
  float sw = 0.16 + 0.14 * sin( uWaterTime * 0.8 + dNoise( wdp * 0.04 ) * 9.0 );
  float foam = ( 1.0 - dEdge( sw, hs ) ) * dEdge( -0.15, hs );
  foam *= dEdge( 0.4, dNoise( wdp * vec3( 0.9 ) + vec3( 0.0, uWaterTime * 0.3, 0.0 ) ) * 0.7 + 0.3 * ( 1.0 - smoothstep( -0.15, sw, hs ) ) );
  float damp = dEdge( sw, hs ) * ( 1.0 - dEdge( sw + 0.6, hs ) );
  diffuseColor.rgb *= 1.0 - 0.2 * damp * wfar;
  diffuseColor.rgb = mix( diffuseColor.rgb, uFoam, foam * wfar );
}
`,Qh=`
// the sea is a double-sided shell: from above only its outer side is drawn, from under the water only the
// inner side (the surface seen from below)
if ( gl_FrontFacing == ( uUnder > 0.5 ) ) discard;
float wDist = length( vViewPosition );
vec3 wN = normalize( vNormal );
vec3 wV = normalize( vViewPosition );
vec3 wdp = vDetailPos + uDetailOrigin;
// clear when looked at from above, a mirror of the sky's colour at a slant
float wFres = pow( 1.0 - abs( dot( wN, wV ) ), 3.0 );
diffuseColor.a = mix( 0.45, 0.97, wFres );
diffuseColor.rgb = mix( diffuseColor.rgb, uSkyTint, wFres * 0.5 );
// slow wave lines near the eye
float wNear = 1.0 - smoothstep( 40.0, 240.0, wDist );
float wv = dNoise( wdp * 0.09 + vec3( uWaterTime * 0.11, uWaterTime * 0.04, -uWaterTime * 0.08 ) ) * 0.65
  + dNoise( wdp * 0.3 - vec3( uWaterTime * 0.17, -uWaterTime * 0.06, uWaterTime * 0.12 ) ) * 0.35;
float wCrest = dEdge( 0.6, wv ) * ( 1.0 - dEdge( 0.67, wv ) ) * wNear;
diffuseColor.rgb = mix( diffuseColor.rgb, uFoam, wCrest * 0.4 );
diffuseColor.a = max( diffuseColor.a, wCrest * 0.6 );
`,$h=`
#if NUM_DIR_LIGHTS > 0
{
  vec3 wL = directionalLights[ 0 ].direction;
  vec3 wJ = vec3( dNoise( wdp * 0.7 + vec3( 0.0, uWaterTime * 0.5, 0.0 ) ), dNoise( wdp * 0.7 + vec3( 31.0, -uWaterTime * 0.4, 7.0 ) ), 0.5 ) - 0.5;
  vec3 wN2 = normalize( wN + wJ * 0.35 );
  float wS = dot( reflect( -wV, wN2 ), wL );
  float wGlint = dEdge( 0.975, wS ) * ( 1.0 - smoothstep( 150.0, 700.0, wDist ) );
  float wPath = smoothstep( 0.85, 1.0, dot( reflect( -wV, wN ), wL ) ) * 0.2;
  outgoingLight += directionalLights[ 0 ].color * ( wGlint * 0.6 + wPath );
  diffuseColor.a = max( diffuseColor.a, wGlint );
}
#endif
`;function eg(e,t,n){let r=e.onBeforeCompile.bind(e),i=e.customProgramCacheKey();e.onBeforeCompile=(e,t)=>{r(e,t),n(e)},e.customProgramCacheKey=()=>i+`|`+t,e.needsUpdate=!0}function tg(e,t){eg(e,`water-ground`,e=>{jh(e),Object.assign(e.uniforms,t),e.fragmentShader=Xh+e.fragmentShader.replace(`#include <emissivemap_fragment>`,Zh+`#include <emissivemap_fragment>`)})}function ng(e,t){eg(e,`water-surface`,e=>{jh(e),Object.assign(e.uniforms,t),e.fragmentShader=Xh+e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
`+Qh).replace(`#include <opaque_fragment>`,$h+`#include <opaque_fragment>`)})}var rg={cell:6,reach:3,range:16,fade:5,size:3.4,pulse:.25,lift:.3},ig=2*rg.reach+1;function ag(){let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,0,32,32,32);return n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.45,`rgba(255,255,255,0.45)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,64,64),new Hi(e)}function og(e,t,n){let r=Math.imul(e,374761393)^Math.imul(t,668265263)^Math.imul(n,0x85ebca77);return r=Math.imul(r^r>>>13,0x4bf19f61),r^=r>>>16,(r>>>0)/4294967296}var sg=new z(0,1,0),cg=class{radius;seaLevel;height;mesh;material;cells=new Map;slots=[];m=new zt;s=new z;rel=new z;zAxis=new z(0,0,1);constructor(e,t,n){this.radius=e,this.seaLevel=t,this.height=n,this.material=new Jr({map:ag(),color:new V(0xbff3f2),transparent:!0,opacity:0,depthWrite:!1,blending:2}),this.mesh=new _i(new vo(1,1),this.material,ig*ig),this.mesh.frustumCulled=!1,this.mesh.castShadow=!1,this.mesh.receiveShadow=!1,this.mesh.visible=!1}dirAt(e,t){let n=Math.sqrt(e*e+t*t)/this.radius;if(n<1e-9)return{x:0,y:1,z:0};let r=Math.sin(n)/n,i=Math.cos(n);return{x:e/this.radius*r,y:i,z:t/this.radius*r}}mapOf(e){let t=Math.max(-1,Math.min(1,e.dot(sg))),n=Math.sqrt(1-t*t);if(n<1e-9)return{x:0,y:0};let r=Math.acos(t)*this.radius/n;return{x:e.x*r,y:e.z*r}}patch(e,t){let n=(e+1e5)*2e5+(t+1e5),r=this.cells.get(n);if(r)return r;let i=(e+og(e,t,1))*rg.cell,a=(t+og(e,t,2))*rg.cell,o=this.dirAt(i,a),s=this.height(o);return r={pos:new z(o.x,o.y,o.z).multiplyScalar(this.radius+s+rg.lift),quat:new ht().setFromUnitVectors(this.zAxis,new z(o.x,o.y,o.z)),depth:this.seaLevel-s,phase:og(e,t,3)*Math.PI*2},this.cells.set(n,r),r}update(e,t,n){if(this.mesh.visible=n>.01,!this.mesh.visible)return;this.material.opacity=.5*n;let r=this.mapOf(t.clone().normalize()),i=Math.floor(r.x/rg.cell),a=Math.floor(r.y/rg.cell);this.mesh.position.copy(t);let o=0;for(let n=-rg.reach;n<=rg.reach;n++)for(let r=-rg.reach;r<=rg.reach;r++){let s=this.patch(i+r,a+n);this.slots[o]=s;let c=s.pos.distanceTo(t),l=Math.min(1,Math.max(0,(rg.range-c)/rg.fade)),u=Math.min(1,Math.max(0,(s.depth-.3)/1.2)),d=1+rg.pulse*Math.sin(e*1.3+s.phase)+.1*Math.sin(e*.7+s.phase*2),f=rg.size*d*l*u;this.rel.copy(s.pos).sub(t),this.m.compose(this.rel,s.quat,this.s.set(f,f,f)),this.mesh.setMatrixAt(o,this.m),o++}this.cells.size>600&&this.cells.clear(),this.mesh.instanceMatrix.needsUpdate=!0}dispose(){this.mesh.geometry.dispose(),this.material.map?.dispose(),this.material.dispose(),this.mesh.removeFromParent()}};function lg(e,t,n){let r=t.clone().normalize(),i=n.clone().addScaledVector(r,-n.dot(r)).normalize();return{sun:r.clone().multiplyScalar(e.sun.distance),a:r.clone().negate(),b:i,n:new z().crossVectors(r.clone().negate(),i)}}function ug(e,t,n,r){let i=2*Math.PI/e.period,a=e.phase+i*n,o=Math.cos(a),s=Math.sin(a),c=Math.cos(e.tilt),l=Math.sin(e.tilt);return r.copy(t.a).multiplyScalar(-s).addScaledVector(t.b,o*c).addScaledVector(t.n,o*l).multiplyScalar(e.orbit*i)}function dg(e,t,n,r){let i=e.phase+2*Math.PI*n/e.period,a=Math.cos(i),o=Math.sin(i),s=Math.cos(e.tilt),c=Math.sin(e.tilt);return r.copy(t.a).multiplyScalar(a).addScaledVector(t.b,o*s).addScaledVector(t.n,o*c).multiplyScalar(e.orbit),e.parent===`sun`&&r.add(t.sun),r}function fg(e){let t=e.sky.air;if(!t||e.airless)return null;let n=e.radius/e.refRadius,r=t.height*n,i=e.radius+(e.seaLevel??0);return{ground:i,top:i+r*6,height:r,rayleigh:[t.rayleigh[0]/r,t.rayleigh[1]/r,t.rayleigh[2]/r],mie:t.haze/r,ozone:[t.ozone*.35/r,t.ozone/r,t.ozone*.045/r],g:.76,sun:t.sun,exposure:t.exposure,sunset:t.sunset,groundHaze:t.groundHaze,multi:t.multi}}var pg=8,mg=1.1;function hg(e,t,n){let r=e[0]*t[0]+e[1]*t[1]+e[2]*t[2],i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2]-n*n,a=r*r-i;if(a<0)return null;let o=Math.sqrt(a);return[-r-o,-r+o]}function gg(e,t){let n=Math.sqrt(1.5707963*e);if(t>=0)return n/((n-1)*t+1);let r=Math.sqrt(Math.max(0,1-t*t)),i=Math.sqrt(1.5707963*e*r);return 2*Math.exp(e-e*r)*i-n/((n-1)*-t+1)}var _g=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function vg(e,t,n,r){let i=[1,1,1],a=hg(t,n,e.top);if(!a||a[1]<0)return{light:[0,0,0],through:i};let o=Math.max(a[0],0),s=a[1],c=hg(t,n,e.ground);if(c&&c[0]>0&&(s=Math.min(s,c[0])),s<=o)return{light:[0,0,0],through:i};let l=(s-o)/pg,u=e.height,d=e.rayleigh,f=e.mie,p=e.ozone,m=[d[0]+f*mg+p[0],d[1]+f*mg+p[1],d[2]+f*mg+p[2]],h=0,g=[0,0,0],_=[0,0,0];for(let i=0;i<pg;i++){let a=o+l*(i+.5),s=t[0]+n[0]*a,c=t[1]+n[1]*a,d=t[2]+n[2]*a,f=Math.sqrt(s*s+c*c+d*d),p=Math.exp(-(f-e.ground)/u),v=p*l;h+=v*.5;let y=(s*r[0]+c*r[1]+d*r[2])/f,b=y>0?1:_g(-4*u,0,f*Math.sqrt(Math.max(0,1-y*y))-e.ground);if(b>0){let t=p*u*gg(f/u*e.sunset,y);for(let e=0;e<3;e++)g[e]+=b*Math.exp(-m[e]*(h+t))*v}let x=Math.min(1,Math.max(0,y*3+.35));if(x>0)for(let e=0;e<3;e++)_[e]+=x*Math.exp(-m[e]*h)*v;h+=v*.5}for(let e=0;e<3;e++)i[e]=Math.exp(-m[e]*h);let v=n[0]*r[0]+n[1]*r[1]+n[2]*r[2],y=.0596831*(1+v*v),b=e.g*e.g,x=.1193662*(1-b)*(1+v*v)/((2+b)*(1+b-2*e.g*v)**1.5),S=[0,0,0];for(let t=0;t<3;t++)S[t]=e.sun*(g[t]*(d[t]*y+f*x)+_[t]*e.multi*d[t]*.0795775);return{light:S,through:i}}function yg(e,t){let n=Math.max(t[0],t[1],t[2],1e-6),r=(1-Math.exp(-n*e.exposure))/n;return[t[0]*r,t[1]*r,t[2]*r]}var bg=`
uniform float uGround, uTop, uH, uMie, uG, uSunI, uExposure, uSunset, uGroundHaze, uMulti;
uniform vec3 uRay, uOzone;
vec2 airSphere(vec3 o, vec3 d, float r) {
  float b = dot(o, d), c = dot(o, o) - r * r, h = b * b - c;
  if (h < 0.0) return vec2(1e30, -1e30);
  h = sqrt(h);
  return vec2(-b - h, -b + h);
}
float chapman(float x, float mu) {
  float c = sqrt(1.5707963 * x);
  if (mu >= 0.0) return c / ((c - 1.0) * mu + 1.0);
  float q = sqrt(max(0.0, 1.0 - mu * mu));
  float cq = sqrt(1.5707963 * x * q);
  return 2.0 * exp(x - x * q) * cq - c / ((c - 1.0) * -mu + 1.0);
}
vec3 scatter(vec3 o, vec3 d, vec3 sun, out vec3 through) {
  through = vec3(1.0);
  vec2 a = airSphere(o, d, uTop);
  if (a.x > a.y || a.y < 0.0) return vec3(0.0);
  float t0 = max(a.x, 0.0), t1 = a.y;
  vec2 g = airSphere(o, d, uGround);
  if (g.x <= g.y && g.x > 0.0) t1 = min(t1, g.x);
  if (t1 <= t0) return vec3(0.0);
  float ds = (t1 - t0) / 8.0;
  vec3 ext = uRay + vec3(uMie * 1.1) + uOzone;
  float odV = 0.0;
  vec3 acc = vec3(0.0), amb = vec3(0.0);
  for (int i = 0; i < 8; i++) {
    vec3 p = o + d * (t0 + ds * (float(i) + 0.5));
    float r = length(p);
    float dens = exp(-(r - uGround) / uH);
    float st = dens * ds;
    odV += st * 0.5;
    float mu = dot(p, sun) / r;
    float lit = mu > 0.0 ? 1.0 : smoothstep(-4.0 * uH, 0.0, r * sqrt(max(0.0, 1.0 - mu * mu)) - uGround);
    if (lit > 0.0) {
      float odS = dens * uH * chapman(r / uH * uSunset, mu);
      acc += lit * exp(-ext * (odV + odS)) * st;
    }
    float sky = clamp(mu * 3.0 + 0.35, 0.0, 1.0);
    if (sky > 0.0) amb += sky * exp(-ext * odV) * st;
    odV += st * 0.5;
  }
  through = exp(-ext * odV);
  float cosT = dot(d, sun);
  float phR = 0.0596831 * (1.0 + cosT * cosT);
  float g2 = uG * uG;
  float phM = 0.1193662 * (1.0 - g2) * (1.0 + cosT * cosT) / ((2.0 + g2) * pow(1.0 + g2 - 2.0 * uG * cosT, 1.5));
  return uSunI * (acc * (uRay * phR + uMie * phM) + amb * uMulti * uRay * 0.0795775);
}
vec3 exposed(vec3 light) {
  float m = max(max(light.r, light.g), max(light.b, 1e-6));
  return light * ((1.0 - exp(-m * uExposure)) / m);
}
// less haze where the ray goes down onto the ground, fading out towards the planet's edge
float groundHaze(vec3 o, vec3 d) {
  float b = dot(o, d);
  float closest = b < 0.0 ? sqrt(max(0.0, dot(o, o) - b * b)) : length(o);
  return mix(uGroundHaze, 1.0, smoothstep(uGround - 2.0 * uH, uGround + uH, closest));
}
`;function xg(e){return{uGround:{value:e.ground},uTop:{value:e.top},uH:{value:e.height},uMie:{value:e.mie},uG:{value:e.g},uSunI:{value:e.sun},uExposure:{value:e.exposure},uSunset:{value:e.sunset},uGroundHaze:{value:e.groundHaze},uMulti:{value:e.multi},uRay:{value:new z(...e.rayleigh)},uOzone:{value:new z(...e.ozone)}}}var Sg=6e4,Cg=.0011,wg=`
varying vec3 vDir;
void main() {
  vDir = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,Tg=`
uniform vec3 uUp, uSun, uHorizon, uZenith, uSunGlow;
uniform float uAtm, uOldSky;
varying vec3 vDir;
${Nf}
void main() {
  vec3 d = normalize(vDir);
  float e = dot(d, uUp);
  vec3 sky = mix(uHorizon, uZenith, smoothstep(0.0, 0.6, e));
  sky = mix(sky, uHorizon * 0.8, smoothstep(0.0, -0.25, e));
  float s = max(dot(d, uSun), 0.0);
  sky += uSunGlow * (pow(s, 80.0) * 0.45 + pow(s, 10.0) * 0.12);
  // in space the glow round the sun stays a little: light scattered in the eye, not in the air
  vec3 space = uSunGlow * pow(s, 400.0) * 0.6;
  // with an air shell the dome is space only; the shell lays the sky over it
  gl_FragColor = vec4(mix(space, sky, uAtm * uOldSky), 1.0);
  #include <colorspace_fragment>
  gl_FragColor.rgb = lookGrade(gl_FragColor.rgb);
}`,Eg=`
varying vec3 vN, vW;
void main() {
  vN = normalize(position);
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,Dg=`
uniform vec3 uColor, uRim, uSun, uHaze;
uniform float uVis, uHasRim;
varying vec3 vN, vW;
${Nf}
void main() {
  vec3 n = normalize(vN);
  float lit = max(dot(n, uSun), 0.0);
  // soft terminator, a faint night side
  vec3 col = uColor * (0.02 + 0.98 * smoothstep(-0.05, 0.4, lit));
  vec3 v = normalize(-vW);
  float rim = pow(1.0 - max(dot(n, v), 0.0), 3.0) * uHasRim;
  col += uRim * rim * (0.15 + 0.85 * smoothstep(-0.2, 0.3, dot(n, uSun)));
  gl_FragColor = vec4(mix(uHaze, col, uVis), 1.0);
  #include <colorspace_fragment>
  gl_FragColor.rgb = lookGrade(gl_FragColor.rgb);
}`,Og=`
#include <common>
#include <logdepthbuf_pars_vertex>
varying vec3 vN, vW;
void main() {
  vN = normalize(position);
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
  #include <logdepthbuf_vertex>
}`,kg=`
#include <logdepthbuf_pars_fragment>
uniform vec3 uColor, uSun;
uniform float uShow;
varying vec3 vN, vW;
${Nf}
void main() {
  #include <logdepthbuf_fragment>
  vec3 n = normalize(vN);
  vec3 v = normalize(-vW);
  float f = pow(1.0 - abs(dot(n, v)), 2.2);
  float sd = dot(n, uSun);
  float lit = 0.1 + 0.9 * smoothstep(-0.3, 0.4, sd);
  // dusk: where day turns to night the air glows orange
  float dusk = 1.0 - smoothstep(0.0, 0.35, abs(sd + 0.05));
  vec3 col = mix(uColor, vec3(1.0, 0.45, 0.25), dusk * 0.8);
  gl_FragColor = vec4(col * f * max(lit, dusk * 0.7) * uShow, 1.0);
  #include <colorspace_fragment>
  gl_FragColor.rgb = lookTint(gl_FragColor.rgb);
}`,Ag=`
#include <common>
#include <logdepthbuf_pars_vertex>
varying vec3 vW;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
  #include <logdepthbuf_vertex>
}`,jg=`
#include <common>
#include <logdepthbuf_pars_fragment>
uniform vec3 uCam, uSun;
varying vec3 vW;
${bg}
${Nf}
void main() {
  #include <logdepthbuf_fragment>
  vec3 through;
  vec3 d = normalize(vW);
  vec3 light = scatter(uCam, d, uSun, through);
  gl_FragColor = vec4(exposed(light) * groundHaze(uCam, d), dot(through, vec3(0.3333)));
  #include <colorspace_fragment>
  // graded so that, added over the graded ground, the sum is graded as a whole (render/look.ts)
  gl_FragColor.rgb = lookOver(gl_FragColor.rgb, gl_FragColor.a);
}`,Mg=15e4,Ng=class{mesh;mat;constructor(e,t){this.mat=new Ao({vertexShader:Og,fragmentShader:kg,side:0,transparent:!0,blending:2,depthWrite:!1,uniforms:{uColor:{value:new V(t)},uSun:{value:new z(1,0,0)},uShow:{value:0},...Af}}),this.mesh=new H(new W(e*1.07,96,48),this.mat),this.mesh.visible=!1}update(e,t){this.mat.uniforms.uSun.value.copy(e),this.mat.uniforms.uShow.value=t,this.mesh.visible=t>.01}dispose(){this.mesh.geometry.dispose(),this.mat.dispose()}},Pg=new z,Fg=new z,Ig=new z;function Lg(){let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,0,64,64,64);return n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.12,`rgba(255,246,225,0.95)`),n.addColorStop(.3,`rgba(255,225,170,0.35)`),n.addColorStop(1,`rgba(255,200,140,0)`),t.fillStyle=n,t.fillRect(0,0,128,128),new Hi(e)}var Rg=class{sys;planet;frame;group=new B;rim=new B;shellIn=null;shellOut=null;dome;stars=[];sun;planets=[];rimMat;haze=new V;air;noon=1;noonSun=[1,1,1];sunDir;sunDir0;spin=new ht;starPoints=[];local=null;horizon0;zenith0;light={fog:new V,sun:new V(1,1,1),zenith:new V,day:1};constructor(e,t,n,r){this.sys=e,this.planet=t,this.frame=n;let i=t.sky;this.air=fg(t),this.sunDir=r.clone().normalize(),this.sunDir0=this.sunDir.clone();let a=new V(i.horizon),o=new V(i.zenith);this.horizon0=a.clone(),this.zenith0=o.clone(),this.dome=new Ao({vertexShader:wg,fragmentShader:Tg,side:1,depthTest:!1,depthWrite:!1,uniforms:{uUp:{value:new z(0,1,0)},uSun:{value:r.clone()},uAtm:{value:1},uOldSky:{value:+!this.air},uHorizon:{value:a},uZenith:{value:o},uSunGlow:{value:new V(e.sun.color)},...Af}});let s=new H(new W(Sg,48,24),this.dome);s.renderOrder=-100,s.frustumCulled=!1,this.group.add(s);let c=ff(t.seed+500);for(let[e,t]of[[2600,1.4],[420,2.6]]){let n=[],r=[];for(let t=0;t<e;t++){let e=c()*2-1,t=c()*Math.PI*2,i=Math.sqrt(1-e*e);n.push(Math.cos(t)*i*Sg*.97,Math.sin(t)*i*Sg*.97,e*Sg*.97);let a=.45+c()*.55,o=c(),s=o<.15?[.75,.85,1]:o<.3?[1,.92,.75]:[1,1,1];r.push(s[0]*a,s[1]*a,s[2]*a)}let i=new gr;i.setAttribute(`position`,new ir(n,3)),i.setAttribute(`color`,new ir(r,3));let a=new Pi({size:t,sizeAttenuation:!1,vertexColors:!0,blending:2,transparent:!1,depthTest:!1,depthWrite:!1,fog:!1}),o=new zi(i,a);o.renderOrder=-90,o.frustumCulled=!1,this.stars.push(a),this.starPoints.push(o),this.group.add(o)}let l=e.sun.radius/e.sun.distance;this.sun=new Vr(new Dr({map:Lg(),color:e.sun.color,blending:2,transparent:!1,depthTest:!1,depthWrite:!1,fog:!1})),this.sun.scale.setScalar(Sg*.95*Math.tan(l)*2*7),this.sun.position.copy(r).normalize().multiplyScalar(Sg*.95),this.sun.renderOrder=-70,this.group.add(this.sun);for(let t of e.bodies){if(t.parent!==`sun`)continue;let e=new Ao({vertexShader:Eg,fragmentShader:Dg,depthTest:!1,depthWrite:!1,uniforms:{uColor:{value:new V(t.color)},uRim:{value:new V(t.atmosphere??0)},uHasRim:{value:t.atmosphere===null?0:1},uSun:{value:new z},uHaze:{value:new V},uVis:{value:1},...Af}}),n=new H(new W(1,32,16),e);n.frustumCulled=!1,this.planets.push({id:t.id,radius:t.radius,mesh:n,mat:e,home:!1}),this.group.add(n)}{let e=new Ao({vertexShader:Eg,fragmentShader:Dg,depthTest:!1,depthWrite:!1,uniforms:{uColor:{value:new V(5216910)},uRim:{value:new V(8042751)},uHasRim:{value:1},uSun:{value:new z},uHaze:{value:new V},uVis:{value:1},...Af}}),n=new H(new W(1,32,16),e);n.frustumCulled=!1,this.planets.push({id:t.id,radius:t.radius,mesh:n,mat:e,home:!0}),this.group.add(n)}if(this.air){let e=this.air;this.rimMat=new Ao({vertexShader:Ag,fragmentShader:jg,side:1,transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:204,blendEquation:100,uniforms:{...xg(e),uCam:{value:new z},uSun:{value:this.sunDir.clone()},...Af}});let t=new Ao({vertexShader:Ag,fragmentShader:jg,side:0,transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:204,blendEquation:100,uniforms:this.rimMat.uniforms}),n=new W(e.top,128,64);this.shellIn=new H(n,this.rimMat),this.shellOut=new H(n,t),this.shellOut.visible=!1;for(let e of[this.shellIn,this.shellOut])e.frustumCulled=!1,this.rim.add(e);let r=vg(e,[0,e.ground+2,0],[0,1,0],[0,1,0]);this.noon=yg(e,r.light)[2],this.noonSun=r.through}else this.rimMat=new Ao({vertexShader:Og,fragmentShader:kg,side:0,transparent:!0,blending:2,depthWrite:!1,uniforms:{uColor:{value:new V(i.zenith).lerp(new V(i.horizon),.4)},uSun:{value:r.clone()},uShow:{value:0},...Af}}),this.rim.add(new H(new W(t.radius*1.07,96,48),this.rimMat))}setSpin(e){this.spin.copy(e),this.setSun(Pg.copy(this.sunDir0).applyQuaternion(e));for(let t of this.starPoints)t.quaternion.copy(e)}setStarSpin(e){for(let t of this.starPoints)t.quaternion.copy(e)}setSun(e){this.sunDir.copy(e).normalize(),this.dome.uniforms.uSun.value.copy(this.sunDir),this.rimMat.uniforms.uSun.value.copy(this.sunDir),this.sun.position.copy(this.sunDir).multiplyScalar(Sg*.95)}setLocal(e){this.local=e}farState(e,t,n,r){let i=this.sys.bodies.find(t=>t.id===e);return!i||i.parent!==`sun`?!1:(dg(i,this.frame,t,n).applyQuaternion(this.spin),ug(i,this.frame,t,r).applyQuaternion(this.spin),!0)}update(e,t,n,r){let i=this.planet.sky;this.dome.uniforms.uUp.value.copy(e).normalize(),this.dome.uniforms.uAtm.value=r;let a=Math.min(1,Math.max(0,(1-r)*1.25-.1));if(this.air){this.airLight(this.air,e,t),a=Math.min(1,Math.max(0,(1-this.light.day)*1.6-.6)),this.rimMat.uniforms.uCam.value.copy(e);let n=e.length()<this.air.top;this.shellIn.visible=n,this.shellOut.visible=!n}let o=this.dome.uniforms,s=this.local;o.uHorizon.value.copy(s?s.horizon:this.horizon0),o.uZenith.value.copy(s?s.zenith:this.zenith0),s?(o.uUp.value.copy(s.up),o.uAtm.value=s.atm,o.uOldSky.value=1,a=s.stars):o.uOldSky.value=+!this.air;for(let e of this.stars)e.color.setScalar(a),e.visible=a>.01;s?this.haze.copy(s.horizon).lerp(s.zenith,.6).multiplyScalar(s.atm):this.haze.set(i.horizon).lerp(new V(i.zenith),.6).multiplyScalar(r);let c=[];for(let t of this.planets){t.home?Pg.set(0,0,0):dg(this.sys.bodies.find(e=>e.id===t.id),this.frame,n,Pg).applyQuaternion(this.spin),Fg.copy(this.frame.sun).applyQuaternion(this.spin).sub(Pg).normalize(),Ig.copy(Pg).sub(e);let i=Ig.length();Ig.divideScalar(i),t.mesh.visible=i>Mg;let a=Math.max(Cg,Math.asin(Math.min(1,t.radius/i))),o=Sg*.9;t.mesh.position.copy(Ig).multiplyScalar(o),t.mesh.scale.setScalar(o*Math.tan(a)),t.mat.uniforms.uSun.value.copy(Fg),t.mat.uniforms.uHaze.value.copy(this.haze),t.mat.uniforms.uVis.value=.3+.7*(1-(s?s.atm:r)),c.push({p:t,d:i})}c.sort((e,t)=>t.d-e.d).forEach((e,t)=>e.p.mesh.renderOrder=-80+t*.01),this.air||(this.rimMat.uniforms.uShow.value=Math.min(1,(1-r)*1.5)*.9)}airLight(e,t,n){let r=[t.x,t.y,t.z],i=[this.sunDir.x,this.sunDir.y,this.sunDir.z],a=Pg.copy(t).normalize();Ig.copy(n).addScaledVector(a,-n.dot(a)),Ig.lengthSq()<1e-6&&Ig.set(1,0,0).addScaledVector(a,-a.x),Ig.normalize().addScaledVector(a,.03).normalize();let o=yg(e,vg(e,r,[Ig.x,Ig.y,Ig.z],i).light);this.light.fog.setRGB(o[0],o[1],o[2]);let s=yg(e,vg(e,r,[a.x,a.y,a.z],i).light);this.light.zenith.setRGB(s[0],s[1],s[2]);let c=s[2]/this.noon;this.light.day=c<=.02?0:c>=.3?1:((c-.02)/.28)**.7;let l=vg(e,r,i,i),u=t.dot(this.sunDir),d=t.lengthSq()-u*u,f=Math.sqrt(Math.max(0,d))-e.ground,p=u>=0?1:Math.min(1,Math.max(0,f/e.height+1)),m=a.dot(this.sunDir),h=Math.min(1,Math.max(0,(m+.01)/.07)),g=Math.min(1,Math.max(0,(t.length()-e.ground-200)/1800)),_=h*(1-g)+p*g,v=this.noonSun;this.light.sun.setRGB(Math.min(1,l.through[0]/v[0]*_),Math.min(1,l.through[1]/v[1]*_),Math.min(1,l.through[2]/v[2]*_))}dispose(){this.group.traverse(e=>{(e instanceof H||e instanceof zi)&&e.geometry.dispose()}),this.rim.traverse(e=>{e instanceof H&&e.geometry.dispose()}),this.group.removeFromParent(),this.rim.removeFromParent()}};function zg(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new gr;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=Bg(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=Bg(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function Bg(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new tr(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var Vg={count:40,circle:3,lap:.05,scare:4,flee:2.5},Hg=5,Ug=9,Wg=new V(0xb4dde4),Gg=new V(0xf08a3c);function Kg(e,t,n,r){let i=new z(r.x,r.y,r.z).normalize(),a=new z(0,1,0).cross(i).normalize(),o=new z().crossVectors(i,a),s=new z;for(let r=40;r<=600;r+=20)for(let c=0;c<16;c++){let l=c/16*Math.PI*2;s.copy(i).addScaledVector(a,Math.cos(l)*r/n).addScaledVector(o,Math.sin(l)*r/n).normalize();let u=t-e(s);if(u>=Hg&&u<=Ug)return s.clone()}return null}var qg=class{radius;mesh;up;alt;e1;e2;phase;rad;speed;lift;scared;m=new zt;p=new z;f=new z;x=new z;y=new z;z=new z;tmp=new z;centre=new z;constructor(e,t,n,r){this.radius=t,this.up=e.clone().normalize(),this.alt=(n+r)/2,this.e1=new z(0,1,0).cross(this.up).normalize(),this.e2=new z().crossVectors(this.up,this.e1);let i=Vg.count;this.phase=new Float32Array(i).map((e,t)=>t*2.399%1*Math.PI*2),this.rad=new Float32Array(i).map((e,t)=>1.5+2*(t*7%5/4)),this.speed=new Float32Array(i).map((e,t)=>.5+.12*(t*3%5)),this.lift=new Float32Array(i).map((e,t)=>.3+.1*(t*5%4)),this.scared=new Float32Array(i);let a=new W(1,10,8);a.scale(.25,.12,.1);let o=new Ji(.12,.25,6);o.rotateZ(Math.PI/2),o.translate(-.36,0,0);let s=zg([a,o])??a;this.mesh=new _i(s,K({}),i),this.mesh.frustumCulled=!1;for(let e=0;e<i;e++)this.mesh.setColorAt(e,e%3==0?Gg:Wg);this.mesh.instanceColor.needsUpdate=!0}update(e,t,n){let r=this.radius+this.alt,i=Math.cos(e*Vg.lap)*Vg.circle,a=Math.sin(e*Vg.lap)*Vg.circle;this.centre.copy(this.up).multiplyScalar(r).addScaledVector(this.e1,i).addScaledVector(this.e2,a);for(let r=0;r<Vg.count;r++){let i=this.phase[r]+this.speed[r]*e,a=this.rad[r],o=a*Math.cos(i),s=a*.6*Math.sin(i),c=this.lift[r]*Math.sin(2*i+r);if(this.p.copy(this.centre).addScaledVector(this.e1,o).addScaledVector(this.e2,s).addScaledVector(this.up,c),this.f.copy(this.e1).multiplyScalar(-a*this.speed[r]*Math.sin(i)).addScaledVector(this.e2,.6*a*this.speed[r]*Math.cos(i)),this.f.lengthSq()<1e-8&&this.f.copy(this.e1),this.f.normalize(),n){this.tmp.subVectors(this.p,n);let e=+(this.tmp.length()<Vg.scare);this.scared[r]+=(e-this.scared[r])*Math.min(1,t*4),this.scared[r]>.01&&(this.p.addScaledVector(this.tmp.normalize(),this.scared[r]*Vg.flee*t*2),this.f.addScaledVector(this.tmp,this.scared[r]*.5).normalize())}this.x.copy(this.f),this.y.copy(this.up).addScaledVector(this.x,-this.up.dot(this.x)).normalize(),this.z.crossVectors(this.x,this.y),this.m.makeBasis(this.x,this.y,this.z).setPosition(this.p),this.mesh.setMatrixAt(r,this.m)}this.mesh.instanceMatrix.needsUpdate=!0}},Jg=[{id:`linien-der-stele`,title:`Die Linien der Stele`,needs:[`stele`,`kristallader`],guess:!0,text:`Die drei Linien auf der Stele laufen in einem Punkt zusammen. Die Kristalladern neigen ihre Spitzen alle in eine Richtung und summen dorthin lauter. Vielleicht sind die Adern die Linien der Stele, und wo sie sich treffen, liegt etwas der Kartografen.`,question:{text:`Wo treffen sich die Kristalladern?`,place:`Südwestlich der Stele, dorthin, wohin die Spitzen der Ader neben ihr zeigen`}},{id:`tiefenmarke-striche`,title:`Drei Striche, drei Ziele`,needs:[`tiefenmarke`],text:`Die Tiefenmarke zeigt in drei Richtungen. Die eine führt zum Vermessungspunkt an Land, die beiden anderen ins flache Meer. Wer ihnen folgt, findet mehr Markierungen der Kartografen.`,question:{text:`Wohin führen die beiden Striche ins Meer?`,place:`Ein Bogen im Schelf und ein Riff in den Flachen, nicht weit von der Tiefenmarke`}},{id:`bogen-und-riff`,title:`Vermessen auch unter Wasser`,needs:[`tiefenmarke`,`felsbogen`,`riff`],answers:[`tiefenmarke-striche`],text:`Der Bogen und das Riff liegen auf den beiden Strichen. Die Kartografen haben das Meer vermessen wie das Land: Jede Markierung steht auf einer Linie, und jede Linie führt zur nächsten.`},{id:`vermessen`,title:`Vermessen, nicht besiedelt`,needs:[`stele`,`kristallader`,`vermessungspunkt`],answers:[`linien-der-stele`],after:[`linien-der-stele`],text:`Wo die Adern sich treffen, liegt ein Vermessungspunkt. Die Kartografen haben Mira nicht bewohnt, sie haben es vermessen: Die Adern sind ihre Messlinien, die Stele ist eine Karte davon. Wo eine Ader lauter summt, ist ihr Ziel nah.`},{id:`lage-von-glas`,title:`Das Gerät auf Glas`,needs:[`signalfragment`,`signalfragment-dorn`,`signalfragment-schatten`],text:`Die drei Bruchstücke gehören zu einem Gerät, und die Frequenzen laufen zusammen: Ihre Signale zeigen über Dorn hinaus auf einen Körper aus Kristall und Frost. Es ist Glas, der nächste Planet, den man erreichen kann.`,question:{text:`Wo auf Glas steht das Gerät, das die Fragmente gesendet hat?`,place:`Auf Glas, im Tiefland, dorthin, wo die Frequenzen zusammenlaufen`}},{id:`geraet-auf-glas`,title:`Das Gerät ist gefunden`,needs:[`resonanzfeld`,`signalfragment-glas`],answers:[`lage-von-glas`],text:`Der Kristallring im Tiefland ist das Gerät. Die Kristalle klingen nur in einer festen Reihe zusammen, und das Feld sendet auf Frequenz 81, dem Ton des Bruchstücks vom Eis. Das Gerät ist vollständig, wenn man die Reihe kennt.`}],Yg=180/Math.PI;function Xg(e,t){let n=Math.hypot(t.x,t.y,t.z)||1,r=Math.asin(Math.max(-1,Math.min(1,t.y/n)))*Yg,i=Math.atan2(t.x/n,t.z/n)*Yg;return`#/v6/${e}/${r.toFixed(3)}/${i.toFixed(3)}`}function Zg(e){let t=/^\/?#\/v(\d+)\/([a-z]+)\/(-?\d+(?:\.\d+)?)\/(-?\d+(?:\.\d+)?)$/.exec(e);if(!t)return null;let n=Number(t[3]),r=Number(t[4]);return!Number.isFinite(n)||!Number.isFinite(r)||Math.abs(n)>90?null:{version:Number(t[1]),body:t[2],lat:n,lon:r}}function Qg(e){let t=e.lat/Yg,n=e.lon/Yg;return{x:Math.cos(t)*Math.sin(n),y:Math.sin(t),z:Math.cos(t)*Math.cos(n)}}var $g=class{bus;entries;all;known=[];insights=[];records=new Map;guesses=[];unread=!1;onChange=()=>{};constructor(e,t=wd,n=Jg){this.bus=e,this.entries=t,this.all=n,e.on(`analysis:done`,({target:e})=>{let t=e.pos.clone().normalize();this.learn(e.entry,{place:Xg(e.body,t),date:new Date().toISOString().slice(0,10)})})}entry(e){return this.entries.find(t=>t.id===e)}knows(e){return this.known.includes(e)}title(e){return this.records.get(e)?.name??this.entry(e)?.name??e}learn(e,t){let n=this.entry(e);return!n||this.knows(e)?!1:(this.known.push(e),t&&this.records.set(e,{...t}),this.unread=!0,this.bus.emit(`codex:entry`,{entry:n}),this.draw(!0),this.onChange(),!0)}ready(e){return e.needs.every(e=>this.knows(e))&&(e.after??[]).every(e=>this.insights.some(t=>t.id===e))}draw(e){let t=!0;for(;t;){t=!1;for(let n of this.all)!this.insights.includes(n)&&this.ready(n)&&(!n.guess||this.guesses.includes(n.id))&&(this.insights.push(n),t=!0,e&&this.bus.emit(`codex:insight`,{insight:n}))}}guess(e,t){if(e===t||!this.knows(e)||!this.knows(t))return{ok:!1,text:`Wählen Sie zwei verschiedene Einträge.`};let n=this.all.find(n=>n.guess&&n.needs.length===2&&n.needs.includes(e)&&n.needs.includes(t));return n?this.guesses.includes(n.id)?{ok:!1,text:`Brummel: Diese Vermutung steht schon.`}:(this.guesses.push(n.id),this.draw(!1),this.onChange(),{ok:!0,text:`Vermutung notiert: ${n.title}. Gehen Sie dem Hinweis nach, ob die Welt sie bestätigt.`}):{ok:!1,text:`Brummel: Diese beiden haben nichts miteinander zu tun, soweit ich sehe.`}}rename(e,t){if(!this.knows(e))return;let n=this.records.get(e)??{},r=t.trim().slice(0,60);r?n.name=r:delete n.name,this.records.set(e,n),this.onChange()}photo(e,t,n){if(!this.knows(e))return!1;let r=this.records.get(e)??{};return r.photo&&(r.rating??0)>=n?!1:(r.photo=t,r.rating=n,this.records.set(e,r),this.onChange(),!0)}openQuestions(){let e=new Set(this.insights.flatMap(e=>e.answers??[]));return this.insights.filter(t=>t.question&&!e.has(t.id)).map(e=>({insight:e,...e.question})).reverse()}answered(e){return this.insights.some(t=>t.answers?.includes(e))}snapshot(){return{saveVersion:2,entries:this.known.map(e=>({id:e,...this.records.get(e)??{}})),guesses:[...this.guesses]}}reset(){this.known.length=0,this.insights.length=0,this.guesses.length=0,this.records.clear(),this.unread=!1}restore(e){let t=`entries`in e?e.entries:e.known.map(e=>({id:e}));for(let{id:e,...n}of t)this.entry(e)&&!this.knows(e)&&(this.known.push(e),Object.keys(n).length&&this.records.set(e,n));let n=(`guesses`in e&&Array.isArray(e.guesses)?e.guesses:null)??this.all.filter(e=>e.guess&&e.needs.every(e=>this.knows(e))).map(e=>e.id);this.guesses.push(...n.filter(e=>this.all.some(t=>t.id===e&&t.guess)&&!this.guesses.includes(e))),this.draw(!1),this.unread=!1}},e_=e=>document.getElementById(e);function t_(e){for(let t of document.querySelectorAll(`[data-keys]`))t.textContent=t.dataset.keys.split(`|`).map(t=>t.split(`,`).map(t=>{let n=gd.find(e=>e.id===t);return n?yd(e.key(n.id)):`?`}).join(` / `)).join(` · `)}function n_(){e_(`start-main`).hidden=!0,e_(`guide`).hidden=!1}function r_(){e_(`guide`).hidden=!0,e_(`start-main`).hidden=!1}function i_(e){for(let t of document.querySelectorAll(`#guide .tab`))t.setAttribute(`aria-selected`,String(t.dataset.tab===e));for(let t of document.querySelectorAll(`#guide .panel`))t.hidden=t.dataset.panel!==e}function a_(){e_(`open-guide`).addEventListener(`click`,e=>{e.stopPropagation(),n_()}),e_(`close-guide`).addEventListener(`click`,e=>{e.stopPropagation(),r_()});for(let e of document.querySelectorAll(`#guide .tab`))e.addEventListener(`click`,t=>{t.stopPropagation(),i_(e.dataset.tab)});e_(`guide`).addEventListener(`click`,e=>e.stopPropagation())}var o_=class{root;keys;onChange;waiting=null;clash=null;message=``;constructor(e,t,n){this.root=e,this.keys=t,this.onChange=n,window.addEventListener(`keydown`,e=>this.onKey(e),{capture:!0}),this.render()}render(){let e=this.root;e.replaceChildren();for(let t of dd){let n=gd.filter(e=>e.group===t.id);if(!n.length)continue;let r=document.createElement(`h4`);r.textContent=t.label,e.append(r);for(let t of n)e.append(this.row(t))}let t=document.createElement(`p`);if(t.className=`keymsg`,t.setAttribute(`role`,`status`),t.textContent=this.messageText(),e.append(t),this.clash){let t=document.createElement(`div`);t.className=`kbtns`;let n=this.button(`Tauschen`,()=>this.swap()),r=this.button(`Abbrechen`,()=>this.cancelClash());t.append(n,r),e.append(t)}let n=document.createElement(`div`);n.className=`kbtns`,n.append(this.button(`Standard wiederherstellen`,()=>this.resetAll())),e.append(n)}row(e){let t=document.createElement(`div`);t.className=`krow`;let n=document.createElement(`span`);n.textContent=e.label;let r=document.createElement(`button`);return r.type=`button`,r.className=`kbtn`,r.dataset.action=e.id,r.textContent=this.waiting===e.id?`Taste drücken …`:yd(this.keys.key(e.id)),this.waiting===e.id&&r.classList.add(`wait`),r.addEventListener(`click`,t=>{t.stopPropagation(),this.clash=null,this.message=``,this.waiting=e.id,this.render()}),t.append(n,r),t}button(e,t){let n=document.createElement(`button`);return n.type=`button`,n.className=`btn`,n.textContent=e,n.addEventListener(`click`,e=>{e.stopPropagation(),t()}),n}messageText(){return this.waiting?`Drücke die neue Taste für „${bd(this.waiting)?.label??``}“. Esc bricht ab.`:this.clash?`Diese Taste hat schon „${this.clash.with.label}“ in demselben Bereich. Tauschen die beiden?`:this.message}onKey(e){if(!this.waiting)return;e.preventDefault(),e.stopImmediatePropagation();let t=this.waiting;if(e.code===`Escape`){this.waiting=null,this.message=`Nichts geändert.`,this.render();return}this.waiting=null;let n=this.keys.check(t,e.code);n.ok?(this.keys.set(t,e.code),this.message=`„${bd(t)?.label}“ liegt jetzt auf ${yd(e.code)}.`,this.saved()):n.reason===`reserved`?this.message=`${yd(e.code)} lässt sich nicht belegen: das Spiel oder der Browser hat sie. Eine andere Taste wählen.`:n.with.length===1?this.clash={id:t,code:e.code,with:n.with[0]}:this.message=`${yd(e.code)} ist mehrfach belegt (${n.with.map(e=>e.label).join(`, `)}). Eine andere Taste wählen.`,this.render()}swap(){if(!this.clash)return;let{id:e,code:t}=this.clash,n=bd(e)?.label??``;this.keys.set(e,t,!0),this.message=`„${n}“ liegt jetzt auf ${yd(t)}; die Taste von „${this.clash.with.label}“ ist die alte.`,this.clash=null,this.saved()}cancelClash(){this.clash=null,this.message=`Nichts geändert.`,this.render()}resetAll(){this.keys.reset(),this.waiting=null,this.clash=null,this.message=`Alle Tasten sind wieder die Standardtasten.`,this.saved()}saved(){this.onChange(),this.render()}},s_=1,c_=2,l_=1,u_=1,d_=1,f_=`frontier`,p_=`spiel`;function m_(){return typeof indexedDB>`u`?Promise.resolve(null):new Promise(e=>{let t=indexedDB.open(f_,1);t.onupgradeneeded=()=>t.result.createObjectStore(p_),t.onsuccess=()=>e(t.result),t.onerror=()=>e(null)})}function h_(e,t){return m_().then(n=>new Promise(r=>{if(!n)return r(null);let i=n.transaction(p_,e),a=t(i.objectStore(p_));i.oncomplete=()=>{n.close(),r(a.result??null)},i.onerror=i.onabort=()=>{n.close(),r(null)}}))}async function g_(){let e=await h_(`readonly`,e=>e.get(`codex`));return!e||typeof e!=`object`||e.saveVersion>2?null:e}async function __(e){let t=e;await m_().then(e=>new Promise(n=>{if(!e)return n();let r=e.transaction(p_,`readwrite`);r.objectStore(p_).put(t,`codex`),r.oncomplete=r.onerror=r.onabort=()=>{e.close(),n()}}))}async function v_(e,t){let n=await h_(`readonly`,t=>t.get(e));return!n||typeof n!=`object`||n.saveVersion>t?null:n}async function y_(e,t){await m_().then(n=>new Promise(r=>{if(!n)return r();let i=n.transaction(p_,`readwrite`);i.objectStore(p_).put(t,e),i.oncomplete=i.onerror=i.onabort=()=>{n.close(),r()}}))}var b_=()=>v_(`inventar`,c_),x_=e=>y_(`inventar`,e);async function S_(){await m_().then(e=>new Promise(t=>{if(!e)return t();let n=e.transaction(p_,`readwrite`);n.objectStore(p_).clear(),n.oncomplete=n.onerror=n.onabort=()=>{e.close(),t()}}))}var C_=()=>v_(`vorkommen`,l_),w_=e=>y_(`vorkommen`,e),T_=()=>v_(`forschung`,s_),E_=e=>y_(`forschung`,e),D_=()=>v_(`module`,u_),O_=e=>y_(`module`,e),k_=()=>v_(`karte`,d_),A_=e=>y_(`karte`,e),j_={slots:16,stack:20},M_=class{slots=Array.from({length:j_.slots},()=>null);onChange=()=>{};tool=!0;hasTool(){return this.tool}count(e){return this.slots.reduce((t,n)=>t+(n&&n.id===e?n.n:0),0)}add(e,t=1){let n=t;for(let t of this.slots){if(n<=0)break;if(t&&t.id===e&&t.n<j_.stack){let e=Math.min(n,j_.stack-t.n);t.n+=e,n-=e}}for(let t=0;t<this.slots.length&&n>0;t++){if(this.slots[t])continue;let r=Math.min(n,j_.stack);this.slots[t]={id:e,n:r},n-=r}return n<t&&this.onChange(),n}remove(e,t=1){if(this.count(e)<t)return!1;let n=t;for(let t=this.slots.length-1;t>=0&&n>0;t--){let r=this.slots[t];if(!r||r.id!==e)continue;let i=Math.min(n,r.n);r.n-=i,n-=i,r.n===0&&(this.slots[t]=null)}return this.onChange(),!0}room(e){return this.slots.reduce((t,n)=>t+(n&&n.id===e?j_.stack-n.n:0),0)+this.free*j_.stack}setExtraSlots(e){let t=j_.slots+Math.max(0,e);for(;this.slots.length<t;)this.slots.push(null);for(;this.slots.length>t&&this.slots.length>j_.slots&&!this.slots[this.slots.length-1];)this.slots.pop();this.onChange()}stacks(){return this.slots.map(e=>e?{...e}:null)}get free(){return this.slots.filter(e=>!e).length}snapshot(){return{saveVersion:2,slots:this.slots.map(e=>e?{...e}:null),tool:this.tool}}restore(e){let t=Array.isArray(e?.slots)?e.slots:[];this.slots=Array.from({length:Math.max(j_.slots,t.length)},(e,n)=>{let r=t[n];return!r||typeof r.n!=`number`||r.n<=0?null:{id:r.id,n:Math.min(j_.stack,Math.floor(r.n))}}),this.tool=e?.tool!==!1}},N_=e=>e.replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]),P_=class{inventory;el;card;open=!1;constructor(e,t){this.inventory=t,this.el=document.createElement(`div`),this.el.id=`inventory`,this.el.className=`hidden`,this.card=document.createElement(`div`),this.card.className=`inventory-card`,this.el.append(this.card),e.append(this.el);let n=document.createElement(`style`);n.textContent=`
      #inventory { position: fixed; inset: 0; display: grid; place-items: center; background: rgba(5, 10, 18, 0.45); pointer-events: none; }
      #inventory .inventory-card { pointer-events: auto; width: min(34rem, calc(100vw - 2rem)); box-sizing: border-box; padding: 1.2rem 1.5rem; background: var(--panel); border: 1px solid var(--line); border-radius: 14px; font-size: 0.9rem; line-height: 1.45; }
      #inventory h2 { margin: 0 0 0.4rem; letter-spacing: 0.08em; }
      #inventory .dim { color: var(--dim); }
      #inventory .row { display: flex; justify-content: space-between; gap: 1rem; padding: 0.3rem 0.6rem; border-bottom: 1px solid var(--line); }
      #inventory .slots { display: grid; grid-template-columns: repeat(4, 1fr); gap: 0.4rem; margin-top: 0.7rem; }
      #inventory .slot { min-height: 3.4rem; padding: 0.35rem 0.45rem; border: 1px solid var(--line); border-radius: 8px; }
      #inventory .slot.full { border-color: var(--accent); }
    `,this.el.append(n)}toggle(e=!this.open){this.open=e,this.el.classList.toggle(`hidden`,!e),e&&this.render()}render(){let e=this.inventory,t=`<h2>Inventar</h2><p class="dim">${j_.slots-e.free} von ${j_.slots} Plätzen belegt, jeder Platz bis ${j_.stack} Stück.</p>`;t+=`<div class="row"><span>Werkzeug</span><span>${e.hasTool()?`in der Hand (B zum Abbauen)`:`nicht dabei`}</span></div>`,t+=`<div class="slots">`;for(let n of e.stacks()){if(!n){t+=`<div class="slot"><span class="dim">leer</span></div>`;continue}let e=Zd(n.id);t+=`<div class="slot${n.n>=j_.stack?` full`:``}"><div>${N_(e.plural)}</div><div>${n.n} / ${j_.stack}</div></div>`}t+=`</div>`,t+=`<p class="dim">K oder Esc schließt das Inventar.</p>`,this.card.innerHTML=t}},F_=[{id:`triebwerk`,name:`Triebwerk reparieren`,text:`Das Schiff ist beim Absturz beschädigt. Es startet erst, wenn das Triebwerk läuft.`,cost:{mineral:6,kristall:2}},{id:`scanner-reichweite`,name:`Scanner-Reichweite`,text:`Der Scan-Puls läuft die halbe Strecke weiter, bis 90 m.`,cost:{mineral:4,kristall:3}},{id:`tauchgeraet-1`,name:`Tauchgerät I`,text:`Ein Atemgerät mit Flasche. Unter Wasser reicht die Luft 60 s statt 15 s.`,cost:{mineral:3,bio:2}},{id:`hitzeschutz-1`,name:`Hitzeschutz I`,text:`Ein Kühlanzug mit Weste. Auf Dorn am Tag bleibt der Schutz voll, man läuft ohne Zeitlimit.`,cost:{mineral:4,bio:3}},{id:`heizsystem`,name:`Heizsystem`,text:`Eine Heizweste mit Akku. Auf Glas hält der Schutz gegen die Kälte voll, man läuft ohne Zeitlimit. Braucht den Wärmekristall von Dorn (Codex).`,cost:{mineral:4,kristall:2},needsEntry:`waermekristall`},{id:`scanner`,name:`Scannerstation`,text:`Eine Antenne, die Art und Himmelsrichtung der Vorkommen im Umkreis von 500 m nennt, ohne Ort. Braucht eine Energieanlage in der Nähe. Gebaut an der Station, aufgestellt mit P.`,cost:{mineral:6,kristall:3}},{id:`landeplattform`,name:`Landeplattform`,text:`Ein flacher Platz mit Lichtern, auf Glas. Die Systemkarte (M) bringt das Schiff und einen selbst dorthin, in einem Augenblick.`,cost:{mineral:5,kristall:2}},{id:`tauchgeraet-2`,name:`Tauchgerät II`,text:`Eine größere Flasche und ein dichterer Schlauch. Unter Wasser reicht die Luft 150 s.`,cost:{mineral:5,kristall:2,bio:2},requires:`tauchgeraet-1`},{id:`habitat`,name:`Habitat`,text:`Ein Unterschlupf mit Luftschleuse. Ein Notruf bringt einen hierher; in seiner Nähe schützt es vor allen Gefahren. Ein Stück flacher Boden genügt.`,cost:{mineral:8,bio:4},requires:`triebwerk`},{id:`lager`,name:`Lager`,text:`Regale und Kisten: 60 zusätzliche Inventarplätze, solange es steht.`,cost:{mineral:6,kristall:1},requires:`triebwerk`},{id:`energie`,name:`Energieanlage`,text:`Ein Kristallgenerator. Er versorgt Labor und Scannerstation im Umkreis von 50 m.`,cost:{mineral:6,kristall:4},requires:`hitzeschutz-1`},{id:`labor`,name:`Forschungslabor`,text:`Verknüpft Codex-Einträge schneller und zeigt Hinweise zur offenen Frage. Braucht eine Energieanlage in der Nähe.`,cost:{mineral:5,bio:4,kristall:2},requires:`energie`}],I_=e=>F_.find(t=>t.id===e),L_=[`maschine`,`observatorium`,`schatten`,`resonanz`],R_=class{built=[];onChange=()=>{};has(e){return this.built.includes(e)}affordable(e,t){return Object.entries(e.cost).every(([e,n])=>t.count(e)>=(n??0))}known=()=>!1;ready(e){return(e.requires===void 0||this.has(e.requires))&&(e.needsEntry===void 0||this.known(e.needsEntry))}build(e,t){let n=I_(e);if(!n||this.has(e)||!this.ready(n)||!this.affordable(n,t))return!1;for(let[e,r]of Object.entries(n.cost))t.remove(e,r??0);return this.built.push(e),this.onChange(),!0}get all(){return F_}unlock(e){!this.has(e)&&L_.includes(e)&&(this.built.push(e),this.onChange())}snapshot(){return{saveVersion:1,done:[...this.built]}}restore(e){let t=Array.isArray(e?.done)?e.done:[];this.built=t.filter((e,n)=>typeof e==`string`&&(I_(e)!==void 0||L_.includes(e))&&t.indexOf(e)===n)}},z_=e=>e.replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]),B_=class{research;inventory;onBuild;el;card;open=!1;note=``;constructor(e,t,n,r){this.research=t,this.inventory=n,this.onBuild=r,this.el=document.createElement(`div`),this.el.id=`station`,this.el.className=`hidden`,this.card=document.createElement(`div`),this.card.className=`station-card`,this.el.append(this.card),e.append(this.el),this.card.addEventListener(`click`,e=>{let t=e.target.closest(`[data-build]`)?.dataset.build;t&&this.onBuild(t)});let i=document.createElement(`style`);i.textContent=`
      #station { position: fixed; inset: 0; display: grid; place-items: center; background: rgba(5, 10, 18, 0.5); pointer-events: none; }
      #station .station-card { pointer-events: auto; width: min(40rem, calc(100vw - 2rem)); max-height: 82vh; box-sizing: border-box; overflow: auto; padding: 1.4rem 1.8rem; background: var(--panel); border: 1px solid var(--line); border-radius: 14px; font-size: 0.9rem; line-height: 1.45; }
      #station h2 { margin: 0 0 0.4rem; letter-spacing: 0.08em; }
      #station .dim { color: var(--dim); }
      #station .bp { padding: 0.6rem 0.8rem; margin-top: 0.6rem; border: 1px solid var(--line); border-radius: 8px; }
      #station .bp .title { font-weight: 600; }
      #station .bp p { margin: 0.2rem 0; }
      #station .bp button { margin-top: 0.3rem; padding: 0.3rem 0.8rem; font: inherit; color: var(--accent); background: transparent; border: 1px solid var(--accent); border-radius: 6px; cursor: pointer; }
      #station .bp button:disabled { color: var(--dim); border-color: var(--line); cursor: default; }
      #station .short { color: #ff8f80; }
    `,this.el.append(i)}toggle(e=!this.open){this.open=e,this.el.classList.toggle(`hidden`,!e),e&&this.render()}say(e){this.note=e,this.open&&this.render()}render(){let e=`<h2>Forschungsstation</h2><p class="dim">Baupläne bezahlen sich direkt aus dem Inventar. Die Station ist im Schiff, nur bei gelandetem Schiff nutzbar.</p>`;for(let t of this.research.all){let n=this.research.has(t.id),r=Object.entries(t.cost).map(([e,t])=>{let n=this.inventory.count(e);return`<span class="${n>=t?``:`short`}">${Zd(e).plural} ${n}/${t}</span>`}).join(` · `),i=!this.research.ready(t),a=n?`<span class="dim">gebaut</span>`:`<button data-build="${z_(t.id)}"${this.research.affordable(t,this.inventory)&&!i?``:` disabled`}>${i?t.needsEntry?`Erst den Fund machen`:`Erst das Vorherige bauen`:`Bauen`}</button>`;e+=`<div class="bp"><div class="title">${z_(t.name)}</div><p>${z_(t.text)}</p><p class="dim">Kosten: ${r}</p>${a}</div>`}e+=`<p class="dim">Im Inventar: ${Xd.map(e=>`${e.plural} ${this.inventory.count(e.id)}`).join(` · `)}</p>`,this.note&&(e+=`<p>${z_(this.note)}</p>`),e+=`<p class="dim">I oder Esc schließt die Station.</p>`,this.card.innerHTML=e}},V_=new z(0,1,0),H_={reach:30,cone:4*Math.PI/180,mineTime:2,regrow:30,emptyScale:.55},U_={mineral:2,bio:2,kristall:1};function W_(e){let t=new B,n=K({color:e}),r=new ho(.42,0);for(let[e,i,a,o]of[[0,.3,0,1],[.5,.18,.2,.7],[-.4,.14,-.3,.55]]){let s=new H(r,n);s.position.set(e,i,a),s.scale.setScalar(o),s.rotation.set(e*2,a*3,i),t.add(s)}return t}function G_(e){let t=new B,n=K({color:e}),r=K({color:0xb8f08a}),i=new H(new W(.4,16,10),n);i.scale.set(1,.8,1),i.position.y=.32,t.add(i);let a=new H(new W(.18,10,8),r);return a.position.set(.28,.2,.12),t.add(a),t}function K_(e){let t=new B,n=K({color:e}),r=new go([new R(0,0),new R(.2,.02),new R(.17,.6),new R(0,.95)],6);for(let[e,i,a,o]of[[0,0,0,1],[.22,-.1,.25,.75],[-.2,.12,-.3,.6]]){let s=new H(r,n);s.position.set(e,0,i),s.scale.set(1,o,1),s.rotation.set(a*.6,0,a),t.add(s)}return t}var q_={mineral:W_,bio:G_,kristall:K_},J_=.7,Y_=60,X_=new bo(.07,0),Z_=class{group=new B;list=[];fx=new B;chips=[];chipsFree=[];spawnTimer=0;t=0;burst=!1;beamLine=null;beamPos=new Float32Array(6);progress=0;working=null;onMined=null;constructor(e,t,n,r){this.group.add(this.fx);let i=Jd(e,r);if(i)for(let r of n){if(r.body!==e.id)continue;let{dir:n,pos:a}=Yd(e,t,i,r.east,r.north),o=new B;o.add(q_[r.resource](Zd(r.resource).color)),o.position.copy(a).addScaledVector(n,-.05),o.quaternion.setFromUnitVectors(V_,n),o.traverse(e=>{e instanceof H&&(e.castShadow=!0)}),this.group.add(o),this.list.push({data:r,pos:a,wait:0,group:o})}}aim(e,t){let n=null,r=H_.cone,i=new z;for(let a of this.list){if(a.pos.distanceTo(e)>H_.reach)continue;i.subVectors(a.pos,e);let o=i.length(),s=o<.01?0:Math.acos(Math.min(1,Math.max(-1,i.dot(t)/o)));s<r&&(r=s,n=a)}return n}beam(e,t){if(!e||!t){this.beamLine&&(this.beamLine.visible=!1);return}if(!this.beamLine){let e=new gr;e.setAttribute(`position`,new tr(this.beamPos,3)),this.beamLine=new Mi(e,new wi({color:8382975,transparent:!0,opacity:.85})),this.beamLine.renderOrder=2,this.beamLine.frustumCulled=!1,this.group.add(this.beamLine)}this.beamPos.set([e.x,e.y,e.z,t.x,t.y,t.z]),this.beamLine.geometry.attributes.position.needsUpdate=!0,this.beamLine.visible=!0;let n=this.beamLine.material;n.opacity=.55+.4*Math.abs(Math.sin(this.t*(8+14*this.progress)))}work(e,t,n){return!e||!t||e.wait>0?(this.working=null,this.progress=0,null):(this.working!==e&&(this.working=e,this.progress=0),this.progress=Math.min(1,this.progress+n/H_.mineTime),this.progress<1?null:(this.progress=0,this.working=null,e.wait=H_.regrow,this.burst=!0,this.onMined?.(e),e.data.resource))}readyTimes(e){let t={};for(let n of this.list)n.wait>0&&(t[n.data.id]=e+n.wait*1e3);return t}restoreReady(e,t){for(let n of this.list){let r=e[n.data.id];typeof r==`number`&&r>t&&(n.wait=(r-t)/1e3)}}update(e){this.t+=e;for(let t of this.list){t.wait>0&&(t.wait=Math.max(0,t.wait-e));let n=this.working===t?this.progress:0,r=t.wait>0?H_.emptyScale:1+.05*n*Math.sin(this.t*60);t.group.scale.x!==r&&t.group.scale.setScalar(r)}this.splinters(e)}splinters(e){let t=this.working;if(t&&this.progress>0&&(this.spawnTimer-=e,this.spawnTimer<=0&&(this.spawnTimer=.06,this.spawn(t,2))),this.burst){this.burst=!1;for(let e of this.list)e.wait===H_.regrow&&this.spawn(e,16)}let n=[];for(let t of this.chips){if(t.life-=e,t.life<=0){t.mesh.visible=!1,this.chipsFree.push(t.mesh);continue}let r=t.from.clone().normalize();t.vel.addScaledVector(r,-6*e),t.mesh.position.addScaledVector(t.vel,e),t.mesh.scale.setScalar(Math.max(.05,t.life/J_)),t.mesh.rotation.x+=9*e,n.push(t)}this.chips=n}spawn(e,t){let n=e.pos.clone().normalize();for(let r=0;r<t&&this.chips.length<Y_;r++){let t=this.chipsFree.pop()??this.newChip();t.visible=!0,t.material.color.setHex(Zd(e.data.resource).color),t.position.copy(e.pos).addScaledVector(n,.3);let r=new z(Math.random()-.5,Math.random()-.5,Math.random()-.5),i=n.clone().multiplyScalar(2.5+2*Math.random()).addScaledVector(r,2);this.chips.push({mesh:t,vel:i,life:J_*(.6+.4*Math.random()),from:e.pos.clone()})}}newChip(){let e=new H(X_,new Jr);return this.fx.add(e),e}dispose(){for(let e of this.chips)e.mesh.material.dispose();for(let e of this.chipsFree)e.material.dispose();this.beamLine?.geometry.dispose(),(this.beamLine?.material)?.dispose(),this.group.traverse(e=>{e instanceof H&&(e.geometry.dispose(),e.material.dispose())}),this.group.removeFromParent()}},Q_=[{id:`habitat`,name:`Habitat`,text:`Ein Unterschlupf mit Luftschleuse. Ein Notruf bringt einen hierher, und in seiner Nähe hält einen keine Gefahr auf.`,range:25,color:0xe8e0cf},{id:`lager`,name:`Lager`,text:`Regale und Kisten für Fundstücke: 60 zusätzliche Inventarplätze, solange es steht.`,range:6,extraSlots:60,color:0xc9a46a},{id:`energie`,name:`Energieanlage`,text:`Ein Kristallgenerator. Er versorgt Labor und Scannerstation im Umkreis von 50 m. Kein Stromnetz, nur Nähe.`,range:50,color:8377568},{id:`scanner`,name:`Scannerstation`,text:`Eine Antenne: Der Scan-Puls nennt im Umkreis von 500 m Art und Himmelsrichtung des nächsten Vorkommens, nicht seinen Ort. Braucht eine Energieanlage in der Nähe.`,range:500,needs:`energie`,color:0x9fb0c8},{id:`landeplattform`,name:`Landeplattform`,text:`Ein flacher Platz mit Lichtern. Von der Systemkarte (M) aus wählt man ihn als Ziel: das Schiff und man selbst sind dann in einem Augenblick dort. Nur auf Glas.`,range:6,color:0xdfe8f0},{id:`labor`,name:`Forschungslabor`,text:`Verknüpft Codex-Einträge schneller und zeigt Hinweise zur offenen Frage. Braucht eine Energieanlage in der Nähe.`,range:50,needs:`energie`,color:0xb58cd6}],$_=e=>Q_.find(t=>t.id===e),e1={min:0,max:100,start:50,rate:14,width:7,cone:.3,reach:400,lockAt:.7,dwell:1.5},t1=e=>Math.min(1,Math.max(0,e));function n1(e,t,n,r){return n>e1.reach?0:t1(1-Math.abs(e-t)/e1.width)*t1((r-e1.cone)/(1-e1.cone))}function r1(e,t){return e*(1-.5*t1(t/e1.reach))}var i1=class{dial=e1.start;held=0;lockedOn=null;tune(e,t){this.dial=Math.min(e1.max,Math.max(e1.min,this.dial+t*e1.rate*e))}update(e,t){let n=null;for(let e of t){let t=n1(this.dial,e.freq,e.dist,e.cosAim);t>0&&(!n||t>n.level)&&(n={id:e.id,level:t,loud:r1(t,e.dist)})}return!n||n.level<e1.lockAt?(this.held=0,this.lockedOn=null,{best:n,locked:null}):(n.id!==this.lockedOn&&(this.held=0),this.lockedOn=n.id,this.held+=e,this.held>=e1.dwell?(this.held=-1/0,{best:n,locked:n.id}):{best:n,locked:null})}reset(){this.held=0,this.lockedOn=null}},a1={id:`observatorium`,body:`pip`,dir:{x:-.80649955,y:-.19842033,z:-.5569451},target:`dorn`,cone:.9976,reach:9,freq:62,milestone:`observatorium`},o1={id:`schattenruine`,body:`dorn`,dir:{x:.58133348,y:.76233217,z:-.2844311},height:14,radius:1.2,signMetres:10,signBearing:120*Math.PI/180,sign:{x:.57957003,y:.76394596,z:-.28369905},reach:6,milestone:`schatten`},s1={id:`resonanzfeld`,body:`glas`,centre:{east:0,north:9},kristalle:[{east:6,north:9},{east:0,north:15},{east:-6,north:9},{east:0,north:3}],reihe:[2,0,3,1],reach:4,window:25,echoReach:20,echo:.7,milestone:`resonanz`,hinweis:`Brummel: Die Kristalle klingen nach, wenn man sie anregt, und der Ton läuft weiter. Die Reihe folgt keinem Kreis. Versuchen Sie es mit einem Sprung.`,geloest:`Das Feld antwortet: Alle vier Kristalle klingen zusammen, und im Eis am Fuß des Rings liegt ein Bruchstück.`};function c1(e){let t=Math.hypot(e.x,e.y,e.z),n={x:e.x/t,y:e.y/t,z:e.z/t},r=Math.abs(n.x)<.9?{x:1,y:0,z:0}:{x:0,y:1,z:0},i={x:n.y*r.z-n.z*r.y,y:n.z*r.x-n.x*r.z,z:n.x*r.y-n.y*r.x},a=Math.hypot(i.x,i.y,i.z),o={x:i.x/a,y:i.y/a,z:i.z/a};return{up:n,t1:o,t2:{x:n.y*o.z-n.z*o.y,y:n.z*o.x-n.x*o.z,z:n.x*o.y-n.y*o.x}}}function l1(e,t,n,r,i){let a=i*n/r,o=e.x+t.x*a,s=e.y+t.y*a,c=e.z+t.z*a,l=Math.hypot(o,s,c);return{x:o/l,y:s/l,z:c/l}}function u1(e,t,n,r,i=10,a=1){let{up:o,t1:s,t2:c}=c1(t),l=[l1(o,s,i,n,1),l1(o,s,i,n,-1),l1(o,c,i,n,1),l1(o,c,i,n,-1),o].map(t=>e(t));return r!==null&&l.some(e=>e<r+.5)?!1:Math.max(...l)-Math.min(...l)<=a}function d1(e,t,n=8){let{up:r,t1:i}=c1(e);return l1(r,i,n,t,1)}function f1(e,t,n,r){return!e.some(e=>e.body===t&&Cf(e.dir,n,r)<12)}function p1(e,t,n,r,i){let a=$_(t)?.range??0;return e.find(e=>e.id===t&&e.body===n&&Cf(e.dir,r,i)<=a)}function m1(e,t,n){let r=$_(t.id)?.needs;return!r||e.some(e=>e.id===r&&e.body===t.body&&Cf(e.dir,t.dir,n)<=($_(r)?.range??0))}function h1(e,t,n,r){return e.some(i=>i.id===`labor`&&m1(e,i,r)&&i.body===t&&Cf(i.dir,n,r)<=($_(`labor`)?.range??0))}function g1(e,t,n,r){return p1(e,`habitat`,t,n,r)}function _1(e,t,n,r){return e.some(i=>i.id===`scanner`&&i.body===t&&m1(e,i,r)&&Cf(i.dir,n,r)<=($_(`scanner`)?.range??0))}function v1(e){return e.reduce((e,t)=>e+($_(t.id)?.extraSlots??0),0)}var y1=class{placed=[];onChange=()=>{};get all(){return this.placed}has(e){return this.placed.some(t=>t.id===e)}on(e){return this.placed.filter(t=>t.body===e)}place(e,t,n,r){if(!Q_.some(t=>t.id===e)||!t||this.has(e))return!1;let i=Math.hypot(r.x,r.y,r.z);return this.placed.push({id:e,body:n,dir:{x:r.x/i,y:r.y/i,z:r.z/i}}),this.onChange(),!0}snapshot(){return{saveVersion:1,placed:this.placed.map(e=>({...e,dir:{...e.dir}}))}}restore(e){let t=Array.isArray(e?.placed)?e.placed:[];this.placed=[];for(let e of t)e&&typeof e.id==`string`&&typeof e.body==`string`&&$_(e.id)&&!this.has(e.id)&&typeof e.dir?.x==`number`&&typeof e.dir?.y==`number`&&typeof e.dir?.z==`number`&&this.placed.push({id:e.id,body:e.body,dir:{x:e.dir.x,y:e.dir.y,z:e.dir.z}})}},b1=(e,t)=>e.x*t.x+e.y*t.y+e.z*t.z,x1=(e,t)=>({x:e.x-t.x,y:e.y-t.y,z:e.z-t.z}),S1=e=>Math.hypot(e.x,e.y,e.z),C1=e=>{let t=S1(e)||1;return{x:e.x/t,y:e.y/t,z:e.z/t}};function w1(e,t,n,r,i){let a=C1(x1(r,e));return b1(n,a)<=0?!1:b1(C1(t),a)>=i}function T1(e,t,n,r,i,a,o=80,s=.25){let c=C1(t);if(b1(C1(e),c)<=0)return!1;for(let t=s;t<=o;t+=s){let o=x1({x:e.x+c.x*t,y:e.y+c.y*t,z:e.z+c.z*t},n),s=b1(o,r);if(!(s<0||s>i)&&S1({x:o.x-r.x*s,y:o.y-r.y*s,z:o.z-r.z*s})<a)return!0}return!1}var E1=class{order;window;done=0;left=0;solved=!1;constructor(e,t){this.order=e,this.window=t}get progress(){return this.done/this.order.length}get isSolved(){return this.solved}update(e){this.done===0||this.solved||(this.left-=e,this.left<=0&&(this.done=0))}ring(e){return this.solved?`ruhe`:e===this.order[this.done]?(this.done++,this.done===this.order.length?(this.solved=!0,`fertig`):(this.left=this.window,`ok`)):(this.done=0,this.left=0,e===this.order[0]&&(this.done=1,this.left=this.window),`falsch`)}static near(e,t){let n=null,r=t;return e.forEach((e,t)=>{e<r&&(n=t,r=e)}),n}},D1={body:`mira`,from:`hoehle-1`,to:`vermessungspunkt-1`,gate:`vermessen`,stones:7,window:[-.1,.25]},O1={body:`glas`,gate:`geraet-auf-glas`,reach:12,vents:[{east:-40,north:30},{east:45,north:-20},{east:10,north:75},{east:-70,north:-45}]},k1={observatorium:`Brummel: Eine Säule mit Schlitz und vier Pfeiler im Kreis. Sie wartet auf etwas am Himmel. Sehen Sie nach, wo Dorn steht.`,schatten:`Brummel: Im Sand liegt ein Zeichen, das nur im Schatten der Säule erscheint. Der Schatten wandert. Warten Sie, bis er den Sand trifft, und lesen Sie das Zeichen dann.`,signal:`Brummel: Ein Signal aus dem Sand. Stimmen Sie den Empfänger mit [ und ] ab und drehen Sie die Nase darauf, bis es klar kommt.`,begruessung:`Brummel: Guten Tag. Ich bin der Bordcomputer. Der Absturz war nicht Ihre Schuld, das Triebwerk schon.`,steuerung:`Brummel: Mit W, A, S, D gehen Sie, mit der Maus sehen Sie sich um. Alle Tasten stehen unter Steuerung, auf dem Startbildschirm.`,triebwerk:`Brummel: Das Triebwerk hat Mineralien und Kristalle gern. Die Forschungsstation (I) weiß, wie man es repariert.`,abbau:`Brummel: Auf ein Vorkommen zielen und B halten, bis der Strahl es abgebaut hat. Danach braucht es eine Minute.`,inventarVoll:`Brummel: Das Inventar ist voll. Ich rechne nicht mit Ihrer Geduld, aber mit meinem Platz.`,gebaut:`Brummel: Gebaut. Ich habe es mir notiert, damit es nicht wieder kaputtgeht.`,maschine:`Brummel: Die Maschine läuft. Ob das gut ist, sagt mir niemand.`,weg:`Brummel: Im flachen Licht liegen helle Steine im Gras, in einer Reihe. Sie kommen von der Höhle und zeigen auf die Stelle, auf die die Adern zeigen.`,waerme:`Brummel: Hier steigt warme Luft aus dem Boden. Solange man darin steht, friert man nicht.`,nichtGelandet:`Brummel: Die Station arbeitet nur, wenn das Schiff auf dem Boden steht.`};function A1(e,t,n,r){let i=n.join(` und `);return e<=1?`Brummel: Das Ziel liegt: ${t}.`:e===2?`Brummel: Sie haben schon ${i} gesehen. Sehen Sie noch einmal hin.`:r?`Brummel: Legen Sie ${i} im Codex unter Vermuten zusammen.`:`Brummel: Die Verbindung liegt zwischen ${i}.`}var j1=class{stages;after;every;since=0;last=0;stage=0;constructor(e=3,t=24e4,n=18e4){this.stages=e,this.after=t,this.every=n}reset(e){this.since=e,this.last=e,this.stage=0}tick(e,t){return!t||this.stage>=this.stages||e<(this.stage===0?this.since+this.after:this.last+this.every)?0:(this.stage++,this.last=e,this.stage)}},M1={base:15,gear1:60,gear2:150,refill:6};function N1(e){return e(`tauchgeraet-2`)?M1.gear2:e(`tauchgeraet-1`)?M1.gear1:M1.base}var P1=class{max=M1.base;air=M1.base;update(e,t){return t?(this.air=Math.max(0,this.air-e),{empty:this.air<=0}):(this.air=Math.min(this.max,this.air+e*M1.refill),{empty:!1})}},F1=class{el;sec;bar;warn;shown=!1;last=-1;constructor(e){this.el=document.createElement(`div`),this.el.id=`air`,this.el.className=`hidden`,this.el.innerHTML=`<div class="label">Luft unter Wasser</div><div class="sec">0</div><div class="bar"><i></i></div><div class="warn">Achtung: gleich keine Luft mehr. Bitte auftauchen!</div>`,e.appendChild(this.el),this.sec=this.el.querySelector(`.sec`),this.bar=this.el.querySelector(`.bar i`),this.warn=this.el.querySelector(`.warn`)}update(e,t,n){if(e!==this.shown&&(this.shown=e,this.el.classList.toggle(`hidden`,!e),e||(this.last=-1)),!e)return-1;let r=Math.max(0,Math.ceil(t)),i=Math.max(0,Math.min(1,t/n));return r!==this.last&&(this.last=r,this.sec.textContent=`${r} s`),this.bar.style.width=`${(i*100).toFixed(1)}%`,this.el.classList.toggle(`crit`,t<=5),this.el.classList.toggle(`low`,t>5&&t<=10),this.warn.style.display=t<=5?`block`:`none`,t<=5?r:-1}},I1=class{el;bar;label;shown=!1;constructor(e){this.el=document.createElement(`div`),this.el.id=`heat`,this.el.className=`hidden`,this.el.innerHTML=`<div class="label">Hitze</div><div class="bar"><i></i></div>`,e.appendChild(this.el),this.bar=this.el.querySelector(`.bar i`),this.label=this.el.querySelector(`.label`)}setLabel(e){this.label.textContent!==e&&(this.label.textContent=e)}update(e,t,n){e!==this.shown&&(this.shown=e,this.el.classList.toggle(`hidden`,!e)),e&&(this.bar.style.width=`${(Math.max(0,Math.min(1,t))*100).toFixed(1)}%`,this.el.classList.toggle(`crit`,n&&t<=.25))}},L1={heat:{planet:`dorn`,sunFrom:.1,seconds:60,refill:10,protection:`hitzeschutz-1`},cold:{planet:`glas`,seconds:90,refill:10,protection:`heizsystem`},storm:{planet:`dorn`,period:480,lasts:100,fogFar:90}},R1=class{max;refill;left;constructor(e,t){this.max=e,this.refill=t,this.left=e}update(e,t){return t?(this.left=Math.max(0,this.left-e),{empty:this.left<=0}):(this.left=Math.min(this.max,this.left+e*this.refill),{empty:!1})}reset(){this.left=this.max}};function z1(e,t,n,r){return!n&&!r&&e>t}function B1(e,t,n){return e%t<n}function V1(e,t,n,r,i=300,a=24){let o=Math.hypot(e.x,e.y,e.z),s=Math.hypot(t.x,t.y,t.z),c={x:t.x/s,y:t.y/s,z:t.z/s};for(let t=1;t<=a;t++){let s=i*t/a,l={x:e.x/o*n+c.x*s,y:e.y/o*n+c.y*s,z:e.z/o*n+c.z*s},u=Math.hypot(l.x,l.y,l.z);if(u<n+r({x:l.x/u,y:l.y/u,z:l.z/u}))return!0}return!1}var H1={near:4,far:25,reach:60,cone:20*Math.PI/180,centred:6*Math.PI/180};function U1(e,t){return+(e>=H1.near&&e<=H1.far)+ +(t<=H1.centred)}function W1(e,t,n,r){let i=null;for(let a of e){if(!t(a.entry))continue;let e=a.pos.clone().sub(n),o=e.length()-a.radius;if(o>H1.reach||o<0)continue;let s=Math.acos(Math.min(1,Math.max(-1,e.normalize().dot(r))));s>H1.cone||(!i||s<i.angle)&&(i={target:a,dist:o,angle:s})}return i}var G1={range:60,speed:50,reach:5,cone:25*Math.PI/180,analyseTime:2},K1=class{bus;targets;pulse=null;analysing=null;progress=0;range=G1.range;constructor(e,t){this.bus=e,this.targets=t}fire(e){return!this.pulse&&(this.pulse={origin:e.clone(),r:0},this.bus.emit(`scan:pulse`,{origin:this.pulse.origin}),!0)}update(e){let t=this.pulse;if(!t)return;let n=t.r;t.r=Math.min(this.range,t.r+G1.speed*e),t.r>n&&this.bus.emit(`scan:ring`,{origin:t.origin,from:n,to:t.r});for(let e of this.targets()){let r=e.pos.distanceTo(t.origin)-e.radius;r>=n&&r<t.r&&this.bus.emit(`scan:hit`,{target:e,dist:r})}n>=this.range&&(this.pulse=null)}reset(){this.pulse=null,this.analysing=null,this.progress=0}aim(e,t,n){let r=null,i=G1.cone,a=new z;for(let o of this.targets()){if(o.pos.distanceTo(e)-o.radius>G1.reach)continue;a.subVectors(o.pos,t);let s=a.length(),c=s<o.radius?0:Math.acos(Math.min(1,Math.max(-1,a.dot(n)/s))),l=Math.max(0,c-Math.atan(o.radius/Math.max(s,.01)));l<i&&(i=l,r=o)}return r}hold(e,t,n){return(!e||!t||this.analysing&&this.analysing.find!==e.find)&&(this.analysing=null,this.progress=0,!e||!t)?0:(this.analysing=e,this.progress=Math.min(1,this.progress+n/G1.analyseTime),this.progress>=1?(this.bus.emit(`analysis:done`,{target:e}),this.analysing=null,this.progress=0,1):this.progress)}},q1={hoch:{label:`Hoch`,pixels:1.5,shadow:4096},mittel:{label:`Mittel`,pixels:1,shadow:2048},niedrig:{label:`Niedrig`,pixels:.75,shadow:1024}},J1=[2500,5e3,1e4,2e4],Y1=`frontier.settings.v1`,X1={sound:!0,music:!0,soundVolume:1,musicVolume:1,horizon:!0,fps:!1,radius:$d.radius,graphics:`hoch`,keys:{}};function Z1(){let e={...X1,keys:{}};try{let t=JSON.parse(localStorage.getItem(Y1)??`{}`);for(let n of[`sound`,`music`,`horizon`,`fps`])typeof t[n]==`boolean`&&(e[n]=t[n]);for(let n of[`soundVolume`,`musicVolume`]){let r=t[n];typeof r==`number`&&r>=0&&r<=1&&(e[n]=r)}if(typeof t.radius==`number`&&J1.includes(t.radius)&&(e.radius=t.radius),typeof t.graphics==`string`&&t.graphics in q1&&(e.graphics=t.graphics),t.keys&&typeof t.keys==`object`)for(let n of gd){let r=t.keys[n.id];typeof r==`string`&&(e.keys[n.id]=r)}}catch{}return e}function Q1(e){try{localStorage.setItem(Y1,JSON.stringify(e))}catch{}}function $1(e,t,n,r){e.add(n.pos).sub(r.pos),t?.add(n.vel).sub(r.vel)}function e0(e,t,n){for(let r of n){let n=t.distanceTo(r.pos),i=r.radius*8;if(r.id===e?n<i*1.15:n<i)return r.id}return`home`}var t0=class{sys;sun0;axis;phase;h0;turn;spin=new ht;sunDir=new z;constructor(e,t,n,r){this.sys=e,this.sun0=r;let i=e.day.latitude*Math.PI/180;this.axis=t.clone().multiplyScalar(Math.sin(i)).addScaledVector(n,Math.cos(i)).normalize();let a=e=>e.clone().addScaledVector(this.axis,-e.dot(this.axis)).normalize(),o=a(t),s=a(r);this.h0=Math.atan2(new z().crossVectors(o,s).dot(this.axis),o.dot(s)),this.turn=this.h0>=0?1:-1,this.phase=.5+Math.abs(this.h0)/(2*Math.PI),this.update()}get declination(){return Math.asin(this.sun0.clone().normalize().dot(this.axis))*180/Math.PI}get hours(){return this.phase*24}setHour(e){this.phase=(e/24%1+1)%1,this.update()}advance(e,t){let n=t.dot(this.sunDir),r=Math.min(1,Math.max(0,(.05-n)/.1)),i=this.sys.day.dayHour+(this.sys.day.nightHour-this.sys.day.dayHour)*r;this.phase+=e/(i*24),this.phase-=Math.floor(this.phase),this.update()}update(){let e=this.turn*2*Math.PI*(this.phase-.5);this.spin.setFromAxisAngle(this.axis,e-this.h0),this.sunDir.copy(this.sun0).applyQuaternion(this.spin).normalize()}},n0=new z,r0=new z;function i0(e,t){return e.pos.distanceTo(t)-e.radius}function a0(e,t,n){n0.subVectors(e.pos,t);let r=n0.length();return r<1e-6?0:r0.subVectors(n,e.vel).dot(n0)/r}function o0(e,t,n){let r=a0(e,t,n),i=i0(e,t);return r<1||i<=0?null:i/r}function s0(e,t,n,r,i){let a=null,o=1/0;for(let s of e){if(i?.(s))continue;n0.subVectors(s.pos,t);let e=n0.length();if(e<1e-6)continue;let c=Math.max(0,Math.acos(Math.min(1,Math.max(-1,n0.dot(n)/e)))-Math.asin(Math.min(1,s.radius/e)));c<r&&c<o&&(o=c,a=s)}return a}function c0(e,t,n,r){let i=e.filter(e=>!r?.(e)).sort((e,n)=>i0(e,t)-i0(n,t));if(!i.length)return null;let a=i.findIndex(e=>e.id===n);return a<0?i[0]:i[a+1]??null}function l0(e,t,n,r=8,i=16){for(let a of e){if(a.landable||a.vel.lengthSq()<1e-6)continue;let e=a.pos.distanceTo(t)/a.radius;if(e>=i)continue;let o=e<=r?1:1-(e-r)/(i-r);return n.copy(a.vel).multiplyScalar(o)}return null}function u0(e){return e<1e3?`${Math.max(0,e).toFixed(0)} m`:e<1e4?`${(e/1e3).toFixed(2).replace(`.`,`,`)} km`:`${Math.round(e/1e3).toLocaleString(`de-DE`)} km`}function d0(e){return e<60?`${Math.ceil(e)} s`:e<3600?`${Math.floor(e/60)} min ${String(Math.floor(e%60)).padStart(2,`0`)} s`:`${Math.floor(e/3600)} h ${String(Math.floor(e%3600/60)).padStart(2,`0`)} min`}var f0=[{title:`Scannen`,text:`F sendet einen Scan-Puls. Was er trifft, wird markiert, und die Markierung nennt die Art des Fundes.`},{title:`Analysieren`,text:`Aus der Nähe auf das Ziel schauen und E halten, etwa drei Sekunden. Danach steht es im Codex.`},{title:`Foto`,text:`R macht ein Foto des bekannten Fundes im Bild. Am besten aus 4 bis 25 m und mit dem Fund in der Mitte. Unter 5 m analysiert R einen unbekannten Fund zugleich.`},{title:`Sammeln`,text:`Mit dem Werkzeug in der Hand auf ein Vorkommen zielen, bis zu 30 m weit, und B halten: Der Strahl baut es in etwa zwei Sekunden ab und gibt Mineralien und Bioproben zu zweit, einen Energiekristall einzeln. Danach wächst es nach einer halben Minute wieder nach.`},{title:`Inventar`,text:`K öffnet das Inventar: 16 Plätze zu je 20 Stück. Ein volles Inventar baut nichts mehr ab.`},{title:`Triebwerk`,text:`Das Schiff startet erst mit dem Triebwerk. Es kostet 6 Mineralien und 2 Energiekristalle. Die Forschungsstation (I) im gelandeten Schiff baut es.`},{title:`Tauchen`,text:`C taucht, Leertaste steigt. Ohne Gerät reicht die Luft 15 s. Tauchgerät I und II an der Forschungsstation verlängern sie auf 60 s und 150 s.`},{title:`Ziel und Karte`,text:`T wählt ein Ziel. M zeigt die Karte des Planeten mit Orten, Vorkommen und Funden, O die Systemkarte. Beim Pulsantrieb (Shift) fliegt das Schiff zum gewählten Ziel.`},{title:`Jetpack`,text:`In der Luft Leertaste halten gibt einen kurzen Schub. Der Tank lädt am Boden wieder auf.`},{title:`Notruf`,text:`N zweimal drücken bringt Schiff und Figur zurück zur Absturzstelle. Nichts geht dabei verloren.`}],p0=e=>e.replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]),m0=[`verwackelt`,`brauchbar`,`gelungen`],h0=class{codex;files;el;card;editing=null;note=``;open=!1;constructor(e,t,n){this.codex=t,this.files=n,this.el=document.createElement(`div`),this.el.id=`codex`,this.el.className=`hidden`,this.card=document.createElement(`div`),this.card.className=`codex-card`,this.el.append(this.card),e.append(this.el),this.card.addEventListener(`click`,e=>{let t=e.target;if(t.dataset.guess!==void 0){let e=this.card.querySelector(`select[data-pair="a"]`)?.value??``,t=this.card.querySelector(`select[data-pair="b"]`)?.value??``,n=this.codex.guess(e,t);this.note=n.text,this.render()}else t.dataset.rename?(this.editing=t.dataset.rename,this.render(),this.card.querySelector(`input[data-name]`)?.focus()):t.dataset.export!==void 0&&this.files.export()}),this.card.addEventListener(`keydown`,e=>{let t=e.target;t.dataset.name&&e.key===`Enter`&&t.blur(),t.dataset.name&&e.key===`Escape`&&(this.editing=null,this.render())}),this.card.addEventListener(`focusout`,e=>{let t=e.target;t.dataset.name&&this.editing===t.dataset.name&&(this.codex.rename(t.dataset.name,t.value),this.editing=null,this.render())}),this.card.addEventListener(`change`,async e=>{let t=e.target;if(t.dataset.import!==void 0&&t.files?.[0]){try{this.note=this.files.import(JSON.parse(await t.files[0].text()))}catch{this.note=`Diese Datei ist kein Codex.`}t.value=``,this.render()}})}toggle(e=!this.open){this.open=e,this.el.classList.toggle(`hidden`,!e),e&&(this.render(),this.codex.unread=!1)}scroll(e){this.card.scrollTop+=e}render(){let e=this.codex,t=e.openQuestions(),n=location.href.split(`#`)[0],r=`<h2>Logbuch und Codex</h2>`;if(e.known.length||(r+=`<p class="dim">Noch leer. F sendet einen Scan-Puls; was er trifft, wird markiert. Aus der Nähe anvisieren und E halten analysiert es.</p>`),r+=`<h3>Ziel</h3>`,t.length){let[e,...n]=t;if(r+=`<div class="codex-q"><div class="q">${p0(e.text)}</div><div class="place">Ort: ${p0(e.place)}</div></div>`,n.length){r+=`<h3>Weitere offene Fragen</h3>`;for(let e of n)r+=`<div class="codex-q"><div class="q">${p0(e.text)}</div><div class="place">Ort: ${p0(e.place)}</div></div>`}}else r+=`<p class="dim">Gerade kein offenes Ziel. Scannen, sammeln und die Umgebung ansehen; neue Fragen kommen mit den Funden.</p>`;r+=`<h3>Wie geht das?</h3>`;for(let e of f0)r+=`<div class="codex-i"><div class="title">${p0(e.title)}</div><p>${p0(e.text)}</p></div>`;if(e.known.length>=2){let t=[...e.known].map(t=>`<option value="${p0(t)}">${p0(e.title(t))}</option>`).join(``);r+=`<h3>Vermuten</h3><p class="dim">Zwei Einträge, die zusammengehören, als Vermutung zusammenlegen. Die Welt muss sie bestätigen.</p>`,r+=`<p><select data-pair="a" aria-label="Erster Eintrag">${t}</select> <select data-pair="b" aria-label="Zweiter Eintrag">${t}</select> <button data-guess="1">Vermuten</button></p>`}if(e.insights.length){r+=`<h3>Erkenntnisse</h3>`;for(let t of[...e.insights].reverse()){let n=t.guess&&!e.answered(t.id)?`Vermutung · `:``;r+=`<div class="codex-i${e.answered(t.id)?` done`:``}"><div class="title">${n}${p0(t.title)}</div><p>${p0(t.text)}</p></div>`}}if(e.known.length){r+=`<h3>Einträge <span class="dim">${e.known.length}</span></h3>`;for(let t of[...e.known].reverse()){let i=e.entry(t),a=e.records.get(t)??{},o=this.editing===t?`<input data-name="${p0(t)}" value="${p0(e.title(t))}" maxlength="60" aria-label="Name">`:`${p0(e.title(t))} <span class="dim">· ${Td[i.category]}</span> <button class="link" data-rename="${p0(t)}">umbenennen</button>`;r+=`<div class="codex-e"><div class="title">${o}</div>`,a.place&&(r+=`<div class="dim">Gefunden am <a href="${p0(n+a.place)}" target="_blank" rel="noopener">${p0(a.place)}</a>${a.date?` · ${p0(a.date)}`:``}</div>`),a.photo&&(r+=`<img class="photo" alt="Foto von ${p0(e.title(t))}" src="${a.photo}"><div class="dim">Foto: ${m0[a.rating??0]}</div>`),r+=`<p>${p0(i.text)}</p>`,(a.rating??0)===2&&i.photoText&&(r+=`<p class="extra">${p0(i.photoText)}</p>`),r+=`</div>`}}r+=`<h3>Datei</h3><p class="dim">Der Codex als Datei sichern oder einen Codex einlesen (ersetzt den jetzigen).</p>`,r+=`<p><button data-export="1">Exportieren</button> <label class="button">Importieren <input type="file" accept="application/json,.json" data-import="1" hidden></label></p>`,this.note&&(r+=`<p class="dim">${p0(this.note)}</p>`),r+=`<p class="dim foot">Mausrad blättern · R Foto · TAB schließen</p>`,this.card.innerHTML=r;let i=this.card.querySelector(`input[data-name]`);i&&this.editing&&(i.focus(),i.select())}},g0=class{el;info;times=[];constructor(e){this.el=document.createElement(`div`),this.el.className=`debug hidden`,this.el.innerHTML=`<div class="debug-title">Debug <span>F2</span></div>`,this.info=document.createElement(`pre`),this.el.append(this.info),e.append(this.el)}toggle(){this.el.classList.toggle(`hidden`)}get visible(){return!this.el.classList.contains(`hidden`)}slider(e){let t=document.createElement(`label`);t.className=`debug-row`;let n=document.createElement(`span`),r=document.createElement(`input`),i=document.createElement(`output`);r.type=`range`,r.min=String(e.min),r.max=String(e.max),r.step=String(e.step),r.value=String(e.get()),n.textContent=e.label,i.textContent=String(e.get()),r.addEventListener(`input`,()=>{e.set(Number(r.value)),i.textContent=r.value}),t.append(n,r,i),this.el.append(t)}choice(e){let t=document.createElement(`label`);t.className=`debug-row`;let n=document.createElement(`span`);n.textContent=e.label;let r=document.createElement(`select`);for(let t of e.options){let n=document.createElement(`option`);n.value=String(t.value),n.textContent=t.label,n.selected=t.value===e.get(),r.append(n)}r.addEventListener(`change`,()=>e.set(Number(r.value))),t.append(n,r),this.el.append(t)}button(e,t){let n=document.createElement(`button`);n.textContent=e,n.addEventListener(`click`,t),this.el.append(n)}frame(e){this.times.push(e),this.times.length>240&&this.times.shift()}frameStats(){if(!this.times.length)return{median:0,p95:0,fps:0};let e=[...this.times].sort((e,t)=>e-t);return{median:e[Math.floor(e.length/2)],p95:e[Math.floor(e.length*.95)],fps:1e3/(this.times.reduce((e,t)=>e+t,0)/this.times.length)}}show(e){this.visible&&(this.info.textContent=e.join(`
`))}},_0=112,v0=172,y0=180/Math.PI,b0=[44,118,199],x0=[133,85,44],S0=new z,C0=new z,w0=new z,T0=new z,E0=new z,D0=new z,O0=new z;function k0(e,t,n){let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)}var A0=class{el;ctx;ball=document.createElement(`canvas`);bctx;img;buf;text;scale;constructor(e){this.el=document.createElement(`div`),this.el.id=`horizon`;let t=document.createElement(`canvas`);this.scale=Math.min(2,devicePixelRatio||1),t.width=t.height=Math.round(v0*this.scale),t.style.width=t.style.height=`${v0}px`,this.el.append(t),this.text=document.createElement(`div`),this.text.className=`readout`,this.el.append(this.text),e.append(this.el),this.ctx=t.getContext(`2d`),this.ball.width=this.ball.height=_0,this.bctx=this.ball.getContext(`2d`),this.img=this.bctx.createImageData(_0,_0),this.buf=new Uint32Array(this.img.data.buffer)}set visible(e){this.el.classList.toggle(`hidden`,!e)}update(e,t,n){S0.copy(e.pos).normalize(),C0.set(0,1,0).addScaledVector(S0,-S0.y),C0.lengthSq()<1e-8&&C0.set(0,0,1).addScaledVector(S0,-S0.z),C0.normalize(),w0.crossVectors(C0,S0),T0.set(0,0,1).applyQuaternion(e.q),E0.set(0,1,0).applyQuaternion(e.q),D0.set(-1,0,0).applyQuaternion(e.q);let r=D0.dot(w0),i=E0.dot(w0),a=T0.dot(w0),o=D0.dot(S0),s=E0.dot(S0),c=T0.dot(S0),l=D0.dot(C0),u=E0.dot(C0),d=T0.dot(C0),f=this.buf,p=2/_0*y0;for(let e=0;e<_0;e++){let t=1-(e+.5)*2/_0;for(let n=0;n<_0;n++){let m=(n+.5)*2/_0-1,h=m*m+t*t;if(h>1){f[e*_0+n]=0;continue}let g=Math.sqrt(1-h),_=r*m+i*t+a*g,v=o*m+s*t+c*g,y=l*m+u*t+d*g,b=Math.asin(Math.max(-1,Math.min(1,v)))*y0,x=v>0?b0:x0,S=p/Math.max(.25,g),C=0,w=Math.abs(((b/10+.5)%1+1)%1-.5)*10;if(C=Math.max(C,(1-k0(0,S*1.3,w))*.32),Math.abs(b)<80){let e=Math.atan2(_,y)*y0,t=Math.abs(((e/30+.5)%1+1)%1-.5)*30*Math.cos(b/y0);C=Math.max(C,(1-k0(0,S*1.3,t))*.22)}C=Math.max(C,1-k0(S*.8,S*2.4,Math.abs(b)));let T=Math.sqrt(h),E=(.55+.45*g)*(k0(1,.94,T)*.6+.4),D=Math.min(1,(1-T)*_0*.5),O=(x[0]+(255-x[0])*C)*E,k=(x[1]+(255-x[1])*C)*E,A=(x[2]+(255-x[2])*C)*E;f[e*_0+n]=D*255<<24|(A&255)<<16|(k&255)<<8|O&255}}this.bctx.putImageData(this.img,0,0);let m=this.ctx,h=this.scale,g=v0*h,_=g/2,v=g*.4;m.clearRect(0,0,g,g),m.imageSmoothingEnabled=!0,m.drawImage(this.ball,_-v,_-v,v*2,v*2),m.lineWidth=1.2*h,m.strokeStyle=`rgba(255,255,255,0.35)`,m.beginPath(),m.arc(_,_,v+1*h,0,Math.PI*2),m.stroke();let y=e=>e.dot(T0)<0?null:[_+e.dot(D0)*v,_-e.dot(E0)*v];m.textAlign=`center`,m.textBaseline=`middle`,m.font=`600 ${11*h}px system-ui, sans-serif`;for(let[e,t]of[[`N`,0],[`O`,90],[`S`,180],[`W`,270]]){O0.copy(C0).multiplyScalar(Math.cos(t/y0)).addScaledVector(w0,Math.sin(t/y0));let n=y(O0);n&&(m.fillStyle=`rgba(0,0,0,0.45)`,m.fillText(e,n[0]+.8*h,n[1]-8*h+.8*h),m.fillStyle=`#fff`,m.fillText(e,n[0],n[1]-8*h))}let b=Math.atan2(-D0.dot(S0),E0.dot(S0));m.strokeStyle=`rgba(255,255,255,0.7)`;for(let e of[-60,-45,-30,-20,-10,0,10,20,30,45,60]){let t=e/y0-Math.PI/2,n=e%30==0?8:5;m.beginPath(),m.moveTo(_+Math.cos(t)*(v+4*h),_+Math.sin(t)*(v+4*h)),m.lineTo(_+Math.cos(t)*(v+(4+n)*h),_+Math.sin(t)*(v+(4+n)*h)),m.stroke()}{let e=-b-Math.PI/2,t=v+3*h;m.fillStyle=`#ffd34d`,m.beginPath(),m.moveTo(_+Math.cos(e)*t,_+Math.sin(e)*t),m.lineTo(_+Math.cos(e+.06)*(t+11*h),_+Math.sin(e+.06)*(t+11*h)),m.lineTo(_+Math.cos(e-.06)*(t+11*h),_+Math.sin(e-.06)*(t+11*h)),m.closePath(),m.fill()}let x=e.vel.length();if(m.font=`${16*h}px system-ui, sans-serif`,x>1){O0.copy(e.vel).divideScalar(x);let t=y(O0);t&&this.mark(t,`◉`,`#c6ff6b`);let n=y(O0.negate());n&&this.mark(n,`⊗`,`#c6ff6b`)}if(n){O0.copy(n).multiplyScalar(t).sub(e.pos).normalize();let r=y(O0);r&&this.mark(r,`⊕`,`#ff9df0`)}m.strokeStyle=`#ffb020`,m.lineWidth=2.4*h,m.lineCap=`round`,m.beginPath(),m.moveTo(_-30*h,_),m.lineTo(_-12*h,_),m.lineTo(_-6*h,_+7*h),m.lineTo(_,_),m.lineTo(_+6*h,_+7*h),m.lineTo(_+12*h,_),m.lineTo(_+30*h,_),m.stroke();let S=(Math.atan2(T0.dot(w0),T0.dot(C0))*y0+360)%360,C=Math.asin(Math.max(-1,Math.min(1,T0.dot(S0))))*y0,w=e.vel.dot(S0);this.text.textContent=`Kurs ${S.toFixed(0).padStart(3,`0`)}° · Neigung ${C>=0?`+`:``}${C.toFixed(0)}° · ${w>=0?`↑`:`↓`} ${Math.abs(w).toFixed(1)} m/s`}mark(e,t,n){let r=this.ctx,i=this.scale;r.fillStyle=`rgba(0,0,0,0.5)`,r.fillText(t,e[0]+1*i,e[1]+1*i),r.fillStyle=n,r.fillText(t,e[0],e[1])}},j0=9,M0=class{parent;marks=new Map;v=new z;qi=new ht;constructor(e){this.parent=e}mark(e,t,n){let r=this.marks.get(e);if(r)r.until<n&&r.pos.copy(t);else{let n=document.createElement(`div`);n.className=`scan-mark`,this.parent.append(n),r={el:n,pos:t.clone(),until:0},this.marks.set(e,r)}r.until=n+j0}update(e,t,n,r,i){this.qi.copy(n).invert();for(let[n,a]of this.marks){let o=a.until-r;if(o<=0){a.el.remove(),this.marks.delete(n);continue}let s=a.pos.distanceTo(t);if(this.v.copy(a.pos).sub(t).applyQuaternion(this.qi),this.v.z>-.5){a.el.style.display=`none`;continue}this.v.applyMatrix4(e.projectionMatrix);let c=i(n);a.el.style.display=``,a.el.style.left=`${(this.v.x+1)/2*innerWidth}px`,a.el.style.top=`${(1-this.v.y)/2*innerHeight}px`,a.el.style.opacity=String(Math.min(1,o)),a.el.textContent=`${c.text} · ${s.toFixed(0)} m`,a.el.classList.toggle(`known`,c.known)}}clear(){for(let e of this.marks.values())e.el.remove();this.marks.clear()}},N0=class{parent;marks=new Map;arrow;v=new z;qi=new ht;constructor(e){this.parent=e,this.arrow=document.createElement(`div`),this.arrow.className=`nav-arrow hidden`,e.append(this.arrow)}mark(e){let t=this.marks.get(e);if(!t){let n=document.createElement(`div`);n.className=`nav-mark`,this.parent.append(n),t={el:n},this.marks.set(e,t)}return t}update(e,t,n,r,i,a,o){this.qi.copy(n).invert();let s=null,c=new Set;for(let n of r){let r=n.id===i;if(!(r||a)||o(n))continue;c.add(n.id);let l=this.mark(n.id);this.v.copy(n.pos).sub(t).applyQuaternion(this.qi);let u=this.v.z>-1,d=this.v.clone().applyMatrix4(e.projectionMatrix);if(!(!u&&Math.abs(d.x)<.97&&Math.abs(d.y)<.95)){if(l.el.style.display=`none`,r){let e=this.v.x,t=this.v.y;u&&Math.abs(e)+Math.abs(t)<1e-6&&(t=-1),s={t:n,x:e,y:t}}continue}l.el.style.display=``,l.el.style.left=`${(d.x+1)/2*innerWidth}px`,l.el.style.top=`${(1-d.y)/2*innerHeight}px`,l.el.classList.toggle(`sel`,r);let f=u0(i0(n,t));l.el.innerHTML=r?`<span class="box"></span><span class="label">${n.name} · ${f}</span>`:`<span class="label">${n.name}</span>`}for(let[e,t]of this.marks)c.has(e)||(t.el.remove(),this.marks.delete(e));if(s){let{t:e,x:n,y:r}=s,i=Math.atan2(-r,n),a=innerWidth/2-60,o=innerHeight/2-60,c=Math.hypot(n/a,r/o);this.arrow.style.left=`${innerWidth/2+n/c}px`,this.arrow.style.top=`${innerHeight/2-r/c}px`,this.arrow.innerHTML=`<span class="tip" style="transform: rotate(${i}rad)">➤</span><span class="label">${e.name} · ${u0(i0(e,t))}</span>`,this.arrow.classList.remove(`hidden`)}else this.arrow.classList.add(`hidden`)}clear(){for(let e of this.marks.values())e.el.remove();this.marks.clear(),this.arrow.classList.add(`hidden`)}},P0=`platform`,F0=e=>`#${e.toString(16).padStart(6,`0`)}`,I0=e=>e.here?`hier`:u0(e.dist),L0=class{frame;el;canvas;list;open=!1;cx=0;cy=0;hover=null;spots=[];order=[];constructor(e,t){this.frame=t,this.el=document.createElement(`div`),this.el.id=`sysmap`,this.el.className=`hidden`;let n=document.createElement(`div`);n.className=`sysmap-card`,this.canvas=document.createElement(`canvas`),this.list=document.createElement(`div`),this.list.className=`sysmap-list`,n.append(this.canvas,this.list),this.el.append(n),e.append(this.el)}toggle(e=!this.open){if(this.open=e,this.el.classList.toggle(`hidden`,!e),e){let e=this.canvas.getBoundingClientRect();this.cx=e.width/2,this.cy=e.height/2,this.hover=null}}move(e,t){let n=this.canvas.getBoundingClientRect();this.cx=Math.max(0,Math.min(n.width,this.cx+e)),this.cy=Math.max(0,Math.min(n.height,this.cy+t));let r=null,i=28;for(let e of this.spots){let t=Math.hypot(e.x-this.cx,e.y-this.cy);t<i&&(i=t,r=e.id)}(e||t)&&(this.hover=r)}step(e){if(!this.order.length)return;let t=this.order.indexOf(this.hover??``);this.hover=this.order[(t+e+this.order.length)%this.order.length]}draw(e){let t=this.canvas,n=Math.min(devicePixelRatio,2),r=t.getBoundingClientRect();(t.width!==Math.round(r.width*n)||t.height!==Math.round(r.height*n))&&(t.width=Math.round(r.width*n),t.height=Math.round(r.height*n));let i=t.getContext(`2d`);i.setTransform(n,0,0,n,0,0),i.clearRect(0,0,r.width,r.height),this.spots=[];let a=this.frame,o=e=>({x:e.dot(a.b),y:e.dot(a.a)}),s=r.width,c=r.height,l=Math.min(s*.36,c*.62),u=s-l-16,d=u/2,f=c/2,p=Math.max(...e.bodies.map(e=>e.kind===`planet`?e.pos.clone().sub(a.sun).length():0))*1.08,m=(Math.min(u,c)/2-18)/p,h=e=>{let t=o(e.clone().sub(a.sun));return{x:d+t.x*m,y:f-t.y*m}};i.fillStyle=`rgba(255, 236, 190, 0.95)`,i.beginPath(),i.arc(d,f,7,0,Math.PI*2),i.fill(),i.fillStyle=`rgba(255, 220, 160, 0.15)`,i.beginPath(),i.arc(d,f,16,0,Math.PI*2),i.fill(),i.font=`12px ui-sans-serif, system-ui, sans-serif`,i.textAlign=`center`,i.fillStyle=`rgba(255, 236, 190, 0.7)`,i.fillText(`Sonne`,d,f+30);let g=(t,n,r,a,o,s,c)=>{let l=t===e.selected,u=t===this.hover;i.lineWidth=1,i.strokeStyle=`rgba(190, 225, 255, 0.0)`,i.fillStyle=F0(o),i.beginPath(),i.arc(n,r,a,0,Math.PI*2),i.fill(),(l||u)&&(i.strokeStyle=l?`#8ff0ff`:`rgba(234, 242, 250, 0.7)`,i.lineWidth=l?2:1,i.beginPath(),i.arc(n,r,a+6,0,Math.PI*2),i.stroke()),i.fillStyle=l?`#8ff0ff`:`#eaf2fa`,i.font=`${l?600:500} 13px ui-sans-serif, system-ui, sans-serif`,i.fillText(s,n,r-a-10),i.fillStyle=`#9fb3c6`,i.font=`11px ui-sans-serif, system-ui, sans-serif`,i.fillText(c,n,r+a+16),this.spots.push({id:t,x:n,y:r})},_=e.bodies.find(e=>e.orbit===0);for(let t of e.bodies)t.kind===`planet`&&(i.strokeStyle=`rgba(190, 225, 255, 0.16)`,i.lineWidth=1,i.beginPath(),i.arc(d,f,t.pos.clone().sub(a.sun).length()*m,0,Math.PI*2),i.stroke());for(let t of e.bodies){if(t.kind!==`planet`)continue;let e=h(t.pos);g(t.id,e.x,e.y,4+t.radius/1e3,t.color,t.name,I0(t))}let v=e.ship.distanceTo(_.pos);v>p*.01&&this.ship(i,h(e.ship),o(e.heading));let y=s-l,b=(c-l)/2,x={x:y+l/2,y:b+l/2};i.strokeStyle=`rgba(190, 225, 255, 0.25)`,i.fillStyle=`rgba(10, 20, 32, 0.55)`,i.lineWidth=1,i.beginPath(),i.roundRect(y,b,l,l,10),i.fill(),i.stroke(),i.fillStyle=`#9fb3c6`,i.textAlign=`left`,i.font=`11px ui-sans-serif, system-ui, sans-serif`,i.fillText(`Um ${_.name}`,y+10,b+18),i.textAlign=`center`;let S=e.bodies.filter(e=>e.kind===`moon`),C=Math.max(_.radius*2,...S.map(e=>e.orbit))*1.3,w=(l/2-14)/C,T=e=>{let t=o(e.clone().sub(_.pos));return{x:x.x+t.x*w,y:x.y-t.y*w}};for(let e of S)i.strokeStyle=`rgba(190, 225, 255, 0.16)`,i.beginPath(),i.arc(x.x,x.y,e.orbit*w,0,Math.PI*2),i.stroke();i.fillStyle=F0(_.color),i.globalAlpha=.35,i.beginPath(),i.arc(x.x,x.y,_.radius*w,0,Math.PI*2),i.fill(),i.globalAlpha=1,g(_.id,x.x,x.y,Math.max(4,_.radius*w*.25),_.color,_.name,I0(_));for(let e of S){let t=T(e.pos);g(e.id,t.x,t.y,Math.max(3.5,e.radius*w),e.color,e.name,I0(e))}v<C&&this.ship(i,T(e.ship),o(e.heading)),i.strokeStyle=`rgba(234, 242, 250, 0.85)`,i.lineWidth=1.2,i.beginPath(),i.moveTo(this.cx-8,this.cy),i.lineTo(this.cx+8,this.cy),i.moveTo(this.cx,this.cy-8),i.lineTo(this.cx,this.cy+8),i.stroke(),this.order=[...e.bodies].sort((e,t)=>e.dist-t.dist).map(e=>e.id),e.platform&&this.order.push(P0);let E=`<h2>Systemkarte</h2><table>`;for(let t of this.order){if(t===`platform`){let t=this.hover===`platform`?`hov`:``;E+=`<tr class="${t}"><td><i style="background:#ffd166"></i>${e.platform.name}</td><td>Schnellreise</td><td></td><td class="dim">jederzeit</td></tr>`;continue}let n=e.bodies.find(e=>e.id===t),r=[n.id===e.selected?`sel`:``,n.id===this.hover?`hov`:``].join(` `);E+=`<tr class="${r}"><td><i style="background:${F0(n.color)}"></i>${n.name}</td><td>${I0(n)}</td><td>${n.eta===null?``:d0(n.eta)}</td><td class="dim">${n.landable?`landbar`:`noch nicht landbar`}</td></tr>`}E+=`</table><p class="dim foot">Maus zeigen · Klick oder T: als Ziel wählen · ↑ ↓ durch die Liste · M schließen<br>Landeplattform: mit ↑ ↓ wählen, dann T: man fliegt sofort hin<br>Mit Ziel im All: Shift halten fliegt mit dem Pulsantrieb hin</p>`,this.list.innerHTML=E}ship(e,t,n){let r=Math.atan2(-n.y,n.x);e.save(),e.translate(t.x,t.y),e.rotate(r),e.fillStyle=`#8ff0ff`,e.beginPath(),e.moveTo(9,0),e.lineTo(-6,5),e.lineTo(-3,0),e.lineTo(-6,-5),e.closePath(),e.fill(),e.restore()}},R0=new z(0,1,0),z0=.6;function B0(e){return new z(0,0,1).applyQuaternion(new ht().setFromUnitVectors(R0,e).multiply(new ht().setFromAxisAngle(R0,z0)))}function V0(e,t,n){let r=n.clone().normalize(),i=r.clone().multiplyScalar(e.radius+t.height(r)),a=new z(0,1,0).cross(r);return a.lengthSq()<1e-8&&a.set(1,0,0),a.normalize(),{pos:i,up:r,east:a,north:r.clone().cross(a)}}function H0(e,t,n,r){let i=new z(t.dir.x,t.dir.y,t.dir.z).normalize(),a=new z(0,1,0).cross(i).normalize(),o=i.clone().cross(a);return i.addScaledVector(a,n/e.radius).addScaledVector(o,r/e.radius).normalize()}function U0(e,t,n,r=0,i=0){e.quaternion.setFromUnitVectors(R0,t),e.quaternion.multiply(new ht().setFromAxisAngle(R0,n)),r&&e.rotateX(r),i&&e.rotateZ(i)}function W0(){let e=K({color:0xd9d4c8}),t=K({color:3817288}),n=new B,r=ff(7);for(let i=0;i<9;i++){let i=new H(new Ki(.3+r()*.9,.1+r()*.3,.3+r()*.9),r()<.5?e:t);i.position.set((r()-.5)*14,.1,-9-r()*12),i.rotation.set(r()*3,r()*3,r()*3),n.add(i)}return n}function G0(e,t,n,r=()=>!1){let i=new B,a=[],o=e.radius/e.refRadius;for(let r of n.filter(t=>t.body===e.id)){let n=V0(e,t,new z(r.dir.x,r.dir.y,r.dir.z));if(r.kind===`start`){let e=W0();e.position.copy(n.pos),U0(e,n.up,z0),i.add(e)}}let s=n.find(t=>t.body===e.id&&t.kind===`start`);if(s){let n=V0(e,t,new z(s.dir.x,s.dir.y,s.dir.z)),c=ff(e.seed+11),l=new _i(new Xi(1,0),K({color:0x9a9184}),600),u=new zt,d=new ht,f=new z,p=new z,m=0,h=700*Math.min(1,o*2);for(let i=0;i<2e3&&m<l.count;i++){let i=c()*h,o=c()*Math.PI*2,g=H0(e,s,Math.cos(o)*i,Math.sin(o)*i);if(i<s.flatRadius+8)continue;let _=t.height(g);if(e.seaLevel!==null&&_<e.seaLevel+.5||r(g))continue;let v=c()<.08?2.5+c()*2.5:.35+c()*c()*1.8;p.copy(g).multiplyScalar(e.radius+_-v*.3),d.setFromUnitVectors(R0,g).multiply(new ht().setFromAxisAngle(R0,c()*6.28)),f.set(v*(.8+c()*.5),v*(.5+c()*.4),v*(.8+c()*.5)),u.compose(p.clone().sub(n.pos),d,f),l.setMatrixAt(m++,u),v>.7&&a.push({center:p.clone(),radius:v*.8})}l.count=m,l.position.copy(n.pos),l.castShadow=!0,l.receiveShadow=!0,l.computeBoundingSphere(),i.add(l)}return i.traverse(e=>{e instanceof H&&(e.castShadow=!0,e.receiveShadow=!e.userData.noReceive)}),{group:i,colliders:a}}function K0(e){e.group.traverse(e=>{e instanceof H&&e.geometry.dispose()})}function q0(e){let t=_f(e.seed+102),n=e.radius/e.refRadius,r=e.seaLevel!==null;return(e,i)=>{let a=.5+.75*vf(t,e.x,e.y,e.z,3,5);return r&&(a+=.25*(1-xf(0,50*n,i))),a-=.3*xf(140*n,320*n,i),Math.min(1,Math.max(0,a))}}function J0(e){let t=_f(e.seed+104);return e=>1.5+4*xf(-.3,.5,vf(t,e.x,e.y,e.z,2,14))}var Y0={lush:[.58,.8],dry:[.42,.2]},X0=e=>xf(Y0.lush[0],Y0.lush[1],e),Z0=e=>xf(Y0.dry[0],Y0.dry[1],e);function Q0(e){let t=q0(e),n=J0(e),r=e.radius/e.refRadius,i=e.seaLevel!==null,a=e.seaLevel??0;return(o,s,c)=>{let l=s-a;if(i&&l<0)return`meer`;if(l>e.palette.snowLine*r+20*r&&c<.5)return`schnee`;if(c>.26||l>300*r)return`fels`;if(i&&l<n(o))return`strand`;let u=t(o,l);return X0(u)>.5?`wald`:Z0(u)>.5?`savanne`:`wiese`}}function $0(e,t){let n=new V(t),r=e.getAttribute(`position`).count,i=new Float32Array(r*3);for(let e=0;e<r;e++)n.toArray(i,e*3);return e.setAttribute(`color`,new ir(i,3)),e.deleteAttribute(`uv`),e}var ev=e=>zg(e),tv=(e,t,n,r=9)=>$0(new W(e,r,Math.max(4,Math.round(r/2))).scale(1,t,1),n),nv=(e,t,n,r,i=6)=>$0(new U(t,e,n,i,1,!0).translate(0,n/2,0),r),rv=(e,t,n,r,i,a=[0,0,0])=>$0(new W(.5,8,4).scale(e,.06*e,t).translate(e/2,0,0).rotateZ(-r).rotateY(i).translate(...a),n),iv=(e,t,n,r,i)=>$0(new U(e*.92,e,t,6,1,!0).translate(0,t/2,0).rotateZ(r).translate(...i),n),av=8018492,ov=6178354,sv=4165466,cv=5679205,lv=3110224,uv=0x9ff4ff,dv=()=>({body:ev([nv(.22,.12,4.4,av,5),tv(2.3,.38,sv,8).translate(0,4.6,0),tv(1.4,.4,cv,7).translate(.5,5.3,-.3)])}),fv=()=>{let e=[iv(.2,4.6,av,.08,[0,0,0]),tv(2.7,.28,sv,10).translate(-.35,4.75,0)];for(let t=0;t<12;t++){let n=t/12*Math.PI*2;e.push($0(new Ji(.16,.7,4).rotateX(Math.PI).translate(-.35+Math.cos(n)*2.35,4.35,Math.sin(n)*2.35),t%2?cv:7058282))}return{body:ev(e)}},pv=()=>({body:ev([nv(.24,.18,2.2,av,6),iv(.15,2.6,av,.42,[0,2.1,0]),iv(.13,2.2,av,-.5,[0,2.1,0]),tv(1.8,.32,sv,9).translate(-1.05,4.5,.1),tv(1.4,.34,cv,8).translate(1,4,-.2),tv(.9,.4,sv,7).translate(-.2,4.9,.6)])}),mv=()=>({body:ev([nv(.28,.12,7.4,ov,6),tv(2.4,.22,lv,10).translate(0,3.6,0),tv(1.85,.25,sv,9).translate(0,5.1,0),tv(1.2,.3,cv,8).translate(0,6.4,0),$0(new W(.35,6,4),cv).translate(0,7.4,0)])}),hv=()=>{let e=[nv(.3,.2,5.4,ov,6),$0(new W(2.5,10,6,0,Math.PI*2,0,Math.PI/2).scale(1,.7,1),sv).translate(0,5.2,0)];for(let t=0;t<16;t++){let n=t/16*Math.PI*2,r=2.2+t%3*.15,i=2.2+t%4*.45;e.push($0(new qi(.11,i,2,5).translate(Math.cos(n)*r,5.3-i/2,Math.sin(n)*r),t%2?cv:5021022))}return{body:ev(e)}},gv=()=>{let e=[nv(.3,.24,4.8,7033400,7),$0(new W(.34,6,4),ov).translate(0,4.85,0)];for(let t=0;t<8;t++)e.push(rv(3.3,.85,t%2?sv:cv,.05+t%3*.18,t/8*Math.PI*2,[0,4.85,0]));return{body:ev(e)}},_v=()=>({body:ev([$0(new W(.75,7,5),5017936).translate(0,.45,0),$0(new W(.55,7,5),5939802).translate(.6,.35,.2),$0(new W(.5,7,5),4489031).translate(-.45,.3,-.35)])}),vv=()=>{let e=[];[[0,0,0,.9],[.8,0,.3,.65],[-.7,0,-.2,.7],[.2,0,-.75,.6],[-.3,0,.7,.55]].forEach(([t,,n,r],i)=>e.push($0(new W(r,8,5).scale(1,.5,1),i%2?5939802:5017936).translate(t,r*.3,n)));for(let t=0;t<9;t++){let n=t*2.4,r=.3+t%3*.3;e.push($0(new W(.09,5,3),t%3?0xf28cb8:0xfff2a8).translate(Math.cos(n)*r,.42+t%2*.05,Math.sin(n)*r))}return{body:ev(e)}},yv=()=>{let e=[$0(new W(.25,6,4),4160068).translate(0,.1,0)];for(let t=0;t<9;t++)e.push(rv(1.3+t%3*.2,.5,t%2?5939802:4624205,-.9+t%3*.2,t/9*Math.PI*2,[0,.1,0]));return{body:ev(e)}},bv=()=>{let e=[],t=0,n=0;for(let r=0;r<7;r++){let i=.06+r*.045,a=.85;e.push(iv(.2-r*.012,a*1.12,r%2?0x9b7b55:9071690,i,[t,n,0])),t-=Math.sin(i)*a,n+=Math.cos(i)*a}for(let r=0;r<7;r++)e.push(rv(2.6,.55,r%2?cv:5217626,.35+r%2*.25,r/7*Math.PI*2,[t,n,0]));return e.push($0(new W(.17,6,4),0xc98b3a).translate(t+.2,n-.25,.1),$0(new W(.16,6,4),0xb87a30).translate(t-.1,n-.28,-.2)),{body:ev(e)}},xv=()=>{let e=[];for(let t=0;t<9;t++){let n=t*2.2,r=.15+t%4*.12,i=1.2+t*7%5*.35,a=(t%3-1)*.12,o=[5220494,6274970,4165498][t%3];e.push($0(new U(.06,.07,i,5,1,!0).translate(0,i/2,0).rotateZ(a).translate(Math.cos(n)*r,0,Math.sin(n)*r),o)),e.push($0(new qi(.1,.25,2,5),9071690).translate(Math.cos(n)*r-Math.sin(a)*i,i,Math.sin(n)*r))}return{body:ev(e)}},Sv=()=>{let e=[];for(let t=0;t<8;t++){let n=t/8*Math.PI*2+t%2*.2,r=.5+t%3*.25;e.push($0(new W(.5,8,4).scale(1.1,.28,.42).rotateY(-n),t%2?8367694:0xb4584a).translate(Math.cos(n)*r,.1,Math.sin(n)*r))}for(let t=0;t<5;t++)e.push($0(new W(.1,6,3),0xffd24a).translate(Math.cos(t*1.3)*.7,.22,Math.sin(t*1.3)*.7));return{body:ev(e)}},Cv=()=>{let e=[],t=[];for(let[n,r,i]of[[0,0,1.6],[.35,.2,1.1],[-.3,-.25,.85]])e.push($0(new U(.035,.05,i,5,1,!0).translate(n,i/2,r),4160090)),t.push($0(new W(.15,8,6).scale(1,1.3,1),uv).translate(n,i+.12,r));for(let t=0;t<5;t++)e.push(rv(.6,.22,5021038,-.5,t/5*Math.PI*2,[0,.05,0]));return{body:ev(e),glow:ev(t)}},wv=()=>{let e=[iv(.05,1.5,4160090,.1,[0,0,0]),iv(.04,.7,4160090,-1.3,[-.15,1.48,0]),$0(new Ji(.17,.15,7),3107402).translate(.48,1.55,0)];for(let t=0;t<4;t++)e.push(rv(.5,.2,5021038,-.4,t/4*Math.PI*2+.4,[0,.05,0]));return{body:ev(e),glow:$0(new W(.16,8,6).scale(1,1.35,1),0xfff0a0).translate(.48,1.3,0)}},Tv=()=>{let e=[],t=[];for(let[n,r,i,a]of[[0,0,.75,.32],[.45,.25,.5,.24],[-.4,.3,.42,.2],[.1,-.45,.35,.17]])e.push($0(new U(a*.25,a*.3,i,6,1,!0).translate(n,i/2,r),0xe8e0d0)),e.push($0(new W(a,9,5,0,Math.PI*2,0,Math.PI/2).scale(1,.6,1),7101086).translate(n,i,r)),t.push($0(new xo(a*.7,a*.12,4,12).rotateX(Math.PI/2),0xb8a0ff).translate(n,i-.01,r));return{body:ev(e),glow:ev(t)}},Ev=()=>{let e=[];for(let t=0;t<6;t++){let n=t/6*Math.PI*2;e.push($0(new Ji(.05,.7+t%3*.2,3).translate(0,.35,0).rotateZ(.25*Math.cos(n)).rotateX(.25*Math.sin(n)).translate(Math.cos(n)*.12,0,Math.sin(n)*.12),t%2?0x9fd36a:8831578))}return{body:ev(e)}},Dv=[{id:`schirm`,name:`Schirmbaum`,where:`Savanne, Wiese`,ground:`dryGrass`,drafts:[{id:`A`,name:`Zwei Schirme (heute)`,build:dv},{id:`B`,name:`Schirm mit Fransen`,build:fv},{id:`C`,name:`Gabelschirm`,build:pv}]},{id:`wald`,name:`Waldbaum`,where:`Wald (feucht)`,ground:`meadow`,drafts:[{id:`A`,name:`Stufenbaum`,build:mv},{id:`B`,name:`Hängebaum`,build:hv},{id:`C`,name:`Wedelbaum`,build:gv}]},{id:`busch`,name:`Busch`,where:`Wiese, Wald`,ground:`grass`,drafts:[{id:`A`,name:`Kugelbusch (heute)`,build:_v},{id:`B`,name:`Polster mit Blüten`,build:vv},{id:`C`,name:`Fächerbusch`,build:yv}]},{id:`kueste`,name:`Küstenpflanze`,where:`Strand`,ground:`beach`,drafts:[{id:`A`,name:`Federpalme`,build:bv},{id:`B`,name:`Röhrenschilf`,build:xv},{id:`C`,name:`Strandkriecher`,build:Sv}]},{id:`leucht`,name:`Leuchtpflanze`,where:`Waldrand, nachts`,ground:`meadow`,drafts:[{id:`A`,name:`Leuchtkolben`,build:Cv},{id:`B`,name:`Laternenblume`,build:wv},{id:`C`,name:`Glimmpilze`,build:Tv}]},{id:`gras`,name:`Gras`,where:`überall`,ground:`grass`,drafts:[{id:`A`,name:`Grasbüschel (heute)`,build:Ev},{id:`B`,name:`Büschel mit Blüten`,build:()=>{let e=[Ev().body];for(let t=0;t<3;t++){let n=t*2.1,r=.8+t*.15;e.push($0(new U(.015,.02,r,4,1,!0).translate(Math.cos(n)*.15,r/2,Math.sin(n)*.15),7319114)),e.push($0(new W(.08,6,4).scale(1,.6,1),t===1?0xffffff:0xffd24a).translate(Math.cos(n)*.15,r,Math.sin(n)*.15))}return{body:ev(e)}}},{id:`C`,name:`Federgras`,build:()=>{let e=[];for(let t=0;t<7;t++){let n=t/7*Math.PI*2,r=.9+t%3*.25,i=.2+t%2*.1,a=Math.cos(n)*.1,o=Math.sin(n)*.1;e.push($0(new U(.012,.02,r,3,1,!0).translate(0,r/2,0).rotateZ(i*Math.cos(n)).rotateX(-i*Math.sin(n)).translate(a,0,o),0xb0a860)),e.push($0(new W(.07,5,4).scale(1,3.2,1).translate(0,r+.15,0).rotateZ(i*Math.cos(n)).rotateX(-i*Math.sin(n)).translate(a,0,o),0xe8dca8))}return{body:ev(e)}}}]}],Ov={schirm:`A`,wald:`A`,busch:`A`,kueste:`A`,leucht:`A`,gras:`A`};function kv(e){return Dv.find(t=>t.id===e).drafts.find(t=>t.id===Ov[e]).build()}var Av=e=>zg(e.map(e=>e.index?e.toNonIndexed():e));function jv(e){let t=[$0(new U(.45,.5,1.1,8).translate(0,.55,0),7311194),$0(new W(.45,8,4).scale(1,.25,1).translate(0,1.1,0),9414762)];for(let e=0;e<6;e++){let n=e/6*Math.PI*2;t.push($0(new U(.06,.07,1,4).translate(Math.cos(n)*.47,.55,Math.sin(n)*.47),5205572))}return t.push($0(new U(.13,.15,.55,6).translate(0,.28,0).rotateZ(-1).translate(.38,.4,0),7311194)),t.push($0(new U(.13,.14,.5,6).translate(.84,.95,0),7311194)),{rock:$0(new Xi(1,0).scale(1.25,.5,1),e),bush:Av(t)}}function Mv(e){return{rock:$0(new U(.5,.56,2.2,6).translate(0,.9,0).rotateZ(.1),e),glow:{body:$0(new Ji(.55,1.2,6).translate(0,.6,0),3812134),glow:$0(new W(.22,8,6).translate(0,1.25,0),0xff7a3c)}}}function Nv(e){return{rock:$0(new _o(1,0).scale(.9,1.25,.8).translate(0,.6,0),e),glow:{body:Av([$0(new Ji(.25,1.7,5).translate(0,.85,0),0xd8f0ff),$0(new Ji(.14,.9,5).translate(.2,.45,.1).rotateZ(-.4),0xb9e2f6)]),glow:$0(new W(.14,6,5).translate(0,1.75,0),9430783)}}}function Pv(e,t){return e===`wueste`?jv(t):e===`vulkan`?Mv(t):Nv(t)}var Fv=[[[1,0,0],[0,0,-1],[0,1,0]],[[-1,0,0],[0,0,1],[0,1,0]],[[0,1,0],[1,0,0],[0,0,-1]],[[0,-1,0],[1,0,0],[0,0,1]],[[0,0,1],[1,0,0],[0,1,0]],[[0,0,-1],[-1,0,0],[0,1,0]]],Iv=64,Lv=170,Rv=[0,1,2,3,4,5,6,7,8,9],zv=20,Bv=[7,8,9],Vv={value:0},Hv={value:0},Uv={0:{reach:650,capacity:5e3,collide:.3,collideY:1},4:{reach:650,capacity:5e3,collide:.3,collideY:1},5:{reach:500,capacity:1500,collide:.25,collideY:1},6:{reach:220,capacity:2e3,collide:0,collideY:0},1:{reach:350,capacity:5e3,collide:0,collideY:0},2:{reach:110,capacity:9e3,collide:0,collideY:0},3:{reach:450,capacity:3e3,collide:.8,collideY:.3},7:{reach:160,capacity:6e3,collide:0,collideY:0},8:{reach:160,capacity:3e3,collide:0,collideY:0},9:{reach:200,capacity:3e3,collide:0,collideY:0}};function Wv(e){let t=Math.abs(e.x),n=Math.abs(e.y),r=Math.abs(e.z),i=t>=n&&t>=r?e.x>0?0:1:n>=r?e.y>0?2:3:e.z>0?4:5,[a,o,s]=Fv[i],c=e.x*a[0]+e.y*a[1]+e.z*a[2],l=(e.x*o[0]+e.y*o[1]+e.z*o[2])/c,u=(e.x*s[0]+e.y*s[1]+e.z*s[2])/c,d=e=>Math.min(63,Math.max(0,Math.floor((e+1)/2*Iv)));return{face:i,i:d(l),j:d(u)}}function Gv(e,t){let n=kv(`leucht`),r=t?Pv(t,e):null,i=r?.glow??{body:n.body,glow:n.glow};return{body:{0:kv(`schirm`).body,4:kv(`wald`).body,1:r?.bush??kv(`busch`).body,2:kv(`gras`).body,5:kv(`kueste`).body,6:i.body,3:r?.rock??$0(new Xi(1,0),e),7:Kv(),8:qv(),9:Jv()},glow:i.glow}}function Kv(){let e=[],t=[4168299,5812351,3112799];for(let n=0;n<7;n++){let r=n*2.3,i=.05+n%3*.08,a=.9+n*5%4*.25,o=n%2?.15:-.12;e.push($0(new U(.02,.05,a,4,2,!0).translate(0,a/2,0).rotateZ(o).translate(Math.cos(r)*i,0,Math.sin(r)*i),t[n%3]))}return zg(e)}function qv(){let e=[],t=[0xb8457a,0xd0606f,0x9b3d8f];for(let n=0;n<6;n++){let r=-.9+n*.36,i=.8+n*3%4*.15;e.push($0(new W(.5,8,6).scale(.1,i,.55).translate(0,i*.5,0).rotateY(r).translate(0,.1,0),t[n%3]))}return e.push($0(new U(.06,.1,.3,5).translate(0,.15,0),7031358)),zg(e)}function Jv(){let e=[],t=[8022572,9206581,6641962];for(let n=0;n<3;n++){let r=n*2.1,i=.08+n*.05,a=2.4+n*.5,o=[Math.cos(r)*i,0,Math.sin(r)*i];e.push($0(new U(.03,.05,a,4,3,!0).translate(0,a/2,0).translate(...o),t[n]));for(let i=0;i<3;i++){let s=a*(.3+i*.22);e.push($0(new W(.5,8,4).scale(.7,.04,.2).translate(.35,0,0).rotateY(r+i*1.3).translate(o[0],s,o[2]),t[(n+i)%3]))}}return zg(e)}function Yv(e){let t=e.onBeforeCompile;return e.onBeforeCompile=(e,n)=>{t(e,n),e.uniforms.uSwayTime=Vv,e.vertexShader=`uniform float uSwayTime;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
      {
        float ph = instanceMatrix[3].x * 0.31 + instanceMatrix[3].z * 0.23;
        transformed.x += (sin(uSwayTime * 1.3 + ph) * 0.12 + sin(uSwayTime * 2.9 + ph * 1.7) * 0.04) * position.y;
        transformed.z += cos(uSwayTime * 1.1 + ph) * 0.08 * position.y;
      }`)},e.customProgramCacheKey=()=>`look-sway`,e}function Xv(e){let t=new Jr({vertexColors:!0}),n=e??{center:{value:new z},radius:{value:0},on:{value:0}};return t.onBeforeCompile=e=>{Object.assign(e.uniforms,{uGlowNight:Hv,uScanCenter:n.center,uScanRadius:n.radius,uScanOn:n.on}),e.vertexShader=`varying vec3 vGlowView;
`+e.vertexShader.replace(`#include <project_vertex>`,`#include <project_vertex>
vGlowView = mvPosition.xyz;`),e.fragmentShader=`uniform float uGlowNight, uScanRadius, uScanOn;
uniform vec3 uScanCenter;
varying vec3 vGlowView;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`float glowScan = step( length( vGlowView - uScanCenter ), uScanRadius ) * uScanOn;
outgoingLight *= mix( 0.8, 1.7, uGlowNight ) + 1.8 * glowScan;
#include <opaque_fragment>`)},t.customProgramCacheKey=()=>`glow-plant`,t}var Zv=class{p;ground;blocked;trail;group=new B;colliders=[];meshes=[];glowMesh;cells=new Map;wanted=[];lastCheck=new z(1e9,0,0);anchor=new z(1e9,0,0);dirty=!1;forest;moist;beach;avoid;life;constructor(e,t,n,r=()=>!1,i=null,a=null){this.p=e,this.ground=t,this.blocked=r,this.trail=a,this.forest=_f(e.seed+201),this.moist=q0(e),this.beach=J0(e),this.avoid=n.filter(t=>t.body===e.id).map(e=>({dir:e.dir,r:e.flatRadius+e.blend*.6})),this.life={trees:1,forest:1,bushes:1,grass:1,rocks:1,glow:1,palms:1,scree:.35,rockColor:0x9a9184,...e.life};let o=Gv(this.life.rockColor,e.scenery);for(let e of Rv){let t=Bv.includes(e),n=t?Yv(K({vertexColors:!0})):K({vertexColors:!0}),r=new _i(o.body[e],n,Uv[e].capacity);r.count=0,r.frustumCulled=!1,r.castShadow=e!==2&&e!==6&&!t,r.receiveShadow=!0,this.meshes[e]=r,this.group.add(r)}this.glowMesh=new _i(o.glow,Xv(i),Uv[6].capacity),this.glowMesh.count=0,this.glowMesh.frustumCulled=!1,this.group.add(this.glowMesh)}update(e,t=3){if(e.distanceToSquared(this.lastCheck)>400){this.lastCheck.copy(e),this.wanted=this.cellsAround(e);let t=new Set(this.wanted);for(let e of[...this.cells.keys()])t.has(e)||(this.cells.delete(e),this.dirty=!0)}let n=performance.now();for(let e of this.wanted)if(!this.cells.has(e)&&(this.cells.set(e,this.generate(e)),this.dirty=!0,performance.now()-n>t))break;return this.dirty||e.distanceToSquared(this.anchor)>1600?(this.rebuild(e),!0):!1}prebuild(e){this.lastCheck.set(1e9,0,0),this.update(e,1/0)}dispose(){for(let e of[...this.meshes,this.glowMesh])e.geometry.dispose(),e.dispose()}cellsAround(e){let t=e.clone().normalize(),n=new z(0,1,0).cross(t);n.lengthSq()<1e-8&&n.set(1,0,0),n.normalize();let r=t.clone().cross(n),i=Uv[0].reach,a=this.p.radius,o=new Map,s=new z;for(let e=-i;e<=i;e+=50)for(let c=-i;c<=i;c+=50){let l=Math.hypot(c,e);if(l>i+50)continue;s.copy(t).addScaledVector(n,c/a).addScaledVector(r,e/a).normalize();let u=Wv(s),d=`${u.face}/${u.i}/${u.j}`;(!o.has(d)||o.get(d)>l)&&o.set(d,l)}return[...o.entries()].sort((e,t)=>e[1]-t[1]).map(([e])=>e)}generate(e){let[t,n,r]=e.split(`/`).map(Number),[i,a,o]=Fv[t],s=this.p,c=s.radius,l=s.seaLevel??-1/0,u=c/s.refRadius,d=this.life,f=ff((Math.imul(t+1,0x9e3779b1)^Math.imul(n+7,0x85ebca6b)^Math.imul(r+13,0xc2b2ae35)^s.seed)>>>0),p=2/Iv,m=-1+n*p,h=-1+r*p,g=[],_=(e,t)=>{let n=i[0]+a[0]*e+o[0]*t,r=i[1]+a[1]*e+o[1]*t,s=i[2]+a[2]*e+o[2]*t,c=Math.sqrt(n*n+r*r+s*s);return{x:n/c,y:r/c,z:s/c}},v=1.5/c;for(let e=0;e<Lv;e++){let e=m+f()*p,t=h+f()*p,n=f(),r=f()*Math.PI*2,i=f(),a=f(),o=_(e,t),y=this.ground.height(o);if(y<l+.8){let e=l-y;if(e>.5&&e<zv&&!this.avoid.some(e=>Cf(o,e.dir,c)<e.r)&&!this.blocked(o)){let t=.55*(1-xf(zv*.5,zv,e))*d.grass,s=.1*xf(1,3,e)*(1-xf(9,14,e))*d.grass,c=.07*xf(3,6,e)*(1-xf(zv*.6,zv,e))*d.grass;n<t?g.push(this.thing(7,o,y,r,.7+i*.6,a,0)):n<t+s?g.push(this.thing(8,o,y,r,.7+i*.6,a,0)):n<t+s+c?g.push(this.thing(9,o,y,r,.8+i*.5,a,0)):n<t+s+c+.03*d.rocks&&g.push(this.thing(3,o,y,r,.3+i*i*1.2,a,0))}continue}if(this.avoid.some(e=>Cf(o,e.dir,c)<e.r)||this.blocked(o))continue;let b=s.seaLevel===null?-1/0:this.beach(o);if(y-l<b){y-l>b*.45&&n<.45*d.palms&&g.push(this.thing(5,o,y,r,.8+i*.45,a,0));continue}let x=_(e+v,t),S=_(e,t+v),C=(this.ground.height(x)-y)/(Cf(o,x,c)||1),w=(this.ground.height(S)-y)/(Cf(o,S,c)||1),T=Math.sqrt(C*C+w*w),E=vf(this.forest,o.x,o.y,o.z,3,4),D=y-l,O=this.moist(o,D),k=X0(O),A=Z0(O),ee=null,j=1;if(T>.75)n<d.scree&&(ee=3,j=.6+i*i*2.6);else{let e=((.03+.14*xf(-.05,.4,E))*(1-.75*A)+.3*k*xf(-.4,.2,E))*(1-xf(260*u,340*u,D))*(1-xf(.4,.6,T))*d.trees,t=(.05+.1*k+xf(-.2,.3,E)*.08)*(1-.5*A)*d.bushes,r=.45*(1-xf(.3,.55,T))*d.grass,a=(.03+.05*A)*d.rocks,o=s.seaLevel===null?0:.35*(1-xf(b,b+10*u,D))*(1-.7*A)*d.palms,c=(.03+.09*k*(1-xf(.1,.5,Math.abs(E-.05)*2)))*(1-.7*A)*(1-xf(.3,.5,T))*d.glow,l=e;n<l?(ee=n/e<k*.9*d.forest?4:0,j=ee===4?.75+i*.6:.7+i*.7):n<(l+=o)?(ee=5,j=.8+i*.45):n<(l+=c)?(ee=6,j=.8+i*.5):n<(l+=t)?(ee=1,j=.6+i*.9):n<(l+=r)?(ee=2,j=.7+i*.8):n<(l+=a)&&(ee=3,j=.3+i*i*1.4)}ee!==null&&g.push(this.thing(ee,o,y,r,j,a,A))}return g}thing(e,t,n,r,i,a,o){let s=this.p.radius+n-(e===3?i*.3:.05);return{kind:e,x:t.x*s,y:t.y*s,z:t.z*s,yaw:r,scale:i,tint:a,dry:o}}rebuild(e){this.dirty=!1;let t=e.clone().normalize();this.anchor.copy(t).multiplyScalar(this.p.radius+this.ground.height(t)),this.group.position.copy(this.anchor);let n=Rv.map(()=>0),r=new zt,i=new ht,a=new ht,o=new z,s=new z,c=new z,l=new V,u=new z(0,1,0);this.colliders=[];for(let t of this.cells.values())for(let d of t){s.set(d.x,d.y,d.z);let t=s.distanceTo(e),f=Uv[d.kind];if(t>f.reach||n[d.kind]>=f.capacity)continue;c.copy(s).normalize(),i.setFromUnitVectors(u,c).multiply(a.setFromAxisAngle(u,d.yaw)),d.kind===3?o.set(d.scale*(.8+d.tint*.5),d.scale*(.5+d.tint*.3),d.scale):o.setScalar(d.scale),r.compose(s.clone().sub(this.anchor),i,o);let p=this.meshes[d.kind],m=n[d.kind]++;p.setMatrixAt(m,r),d.kind===6&&this.glowMesh.setMatrixAt(m,r);let h=.82+d.tint*.3,g=d.dry*(d.kind===2?1:d.kind===3?0:.45),_=this.trail?1-xf(60,220,Cf(c,this.trail,this.p.radius)):0,v=d.kind===6?1+.9*_:1;p.setColorAt(m,l.setRGB(v*h*(1+.9*g+.25*_),v*h*(1+.05*g-.1*_),v*h*(1-.45*g+.5*_))),f.collide&&t<120&&this.colliders.push({center:s.clone().addScaledVector(c,f.collideY*d.scale),radius:f.collide*d.scale})}let d=[...this.meshes.map((e,t)=>[e,n[t]]),[this.glowMesh,n[6]]];for(let[e,t]of d){e.count=t;for(let n of[e.instanceMatrix,e.instanceColor])n&&(n.clearUpdateRanges(),t&&(n.addUpdateRange(0,t*n.itemSize),n.needsUpdate=!0))}}},Qv=[40,120],$v=8,ey=class{p;ground;coast=0;lush=0;dry=0;next=0;moist;biome;t1=new z;t2=new z;d=new z;pa=new z;pb=new z;p0=new z;constructor(e,t){this.p=e,this.ground=t,this.moist=q0(e),this.biome=Q0(e)}update(e,t,n){t>=this.next&&(this.next=t+.3,this.sample(e));let r=1-Math.exp(-n/1.5);this.coast+=(this.coastT-this.coast)*r,this.lush+=(this.lushT-this.lush)*r,this.dry+=(this.dryT-this.dry)*r}coastT=0;lushT=0;dryT=0;sample(e){let t=this.p,n=t.radius,r=t.seaLevel!==null,i=t.seaLevel??0;this.tangents(e);let a=0,o=0,s=0,c=this.ground.height(e);r&&c<i+1&&(a=1);for(let t of Qv){let c=0;for(let a=0;a<$v;a++){let l=a/$v*Math.PI*2;this.d.copy(e).addScaledVector(this.t1,Math.cos(l)*t/n).addScaledVector(this.t2,Math.sin(l)*t/n).normalize();let u=this.ground.height(this.d);r&&u<i?c++:(o+=this.moist(this.d,u-i),s++)}a+=c/$v*(t===Qv[0]?1.6:.8)}r&&(a+=.5*(1-xf(3,25,c-i))),this.coastT=Math.min(1,a),(!r||c>=i)&&(o+=2*this.moist(e,c-i),s+=2);let l=s?o/s:.5;this.lushT=X0(l),this.dryT=Z0(l)}surface(e){let t=this.p.radius;this.tangents(e);let n=this.ground.height(e);this.p0.copy(e).multiplyScalar(t+n),this.pa.copy(e).addScaledVector(this.t1,3/t).normalize(),this.pa.multiplyScalar(t+this.ground.height(this.pa)).sub(this.p0),this.pb.copy(e).addScaledVector(this.t2,3/t).normalize(),this.pb.multiplyScalar(t+this.ground.height(this.pb)).sub(this.p0);let r=1-Math.abs(this.d.crossVectors(this.pa,this.pb).normalize().dot(e));switch(this.biome(e,n,r)){case`strand`:case`meer`:return`sand`;case`fels`:return`rock`;case`schnee`:return`snow`;default:return`grass`}}tangents(e){this.t1.set(0,1,0),Math.abs(e.y)>.9&&this.t1.set(1,0,0),this.t1.cross(e).normalize(),this.t2.crossVectors(e,this.t1)}},ty=e=>[(e>>16&255)/255,(e>>8&255)/255,(e&255)/255],ny=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],ry=(e,t)=>[e[0]*t,e[1]*t,e[2]*t];function iy(e){let t=e.palette,n=e.radius/e.refRadius,r=e.seaLevel!==null,i=e.seaLevel??0,a=_f(e.seed+101),o=_f(e.seed+103),s=q0(e),c=J0(e),l=e.radius/6,u={floor:ty(t.seaFloor),beach:ty(t.beach),grass:ty(t.grass),meadow:ty(t.meadow),rock:ty(t.rock),dirt:ty(t.dirt),dry:ty(t.dryGrass),snow:ty(t.snow)};return(e,d,f)=>{let p=d-i;if(r&&p<-.5)return ny(u.floor,u.beach,xf(-40,-1,p));let m=vf(a,e.x,e.y,e.z,3,22),h=s(e,p),g=vf(o,e.x,e.y,e.z,2,l),_=ny(u.grass,u.meadow,xf(-.1,.35,m));if(_=ny(_,ry(u.meadow,.88),X0(h)*.8),_=ny(_,u.dry,Z0(h)*.9),_=ry(_,1+g*.09),r){let t=c(e);_=ny(u.beach,_,xf(t,t+2.5,p))}_=ny(_,u.dirt,xf(.1,.2,f)*.85);let v=ry(u.rock,.9+g*.15+m*.08);return _=ny(_,v,Math.max(xf(.2,.32,f),xf(220*n,380*n,p)*.85)),_=ny(_,u.snow,xf(t.snowLine*n,t.snowLine*n+40*n,p+m*30*n)*(1-xf(.45,.6,f))),_}}var ay=null,oy=[],sy=new Map,cy=new Map,ly=1,uy=()=>Math.max(2,Math.min(4,Math.floor((navigator.hardwareConcurrency||4)/2)));function dy(){if(ay)return ay;ay=[];for(let e=0;e<uy();e++){let e={w:new Worker(new URL(new URL(`terrain.worker-C7GCGeEK.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),keys:new Set,busy:!1};e.w.onmessage=t=>{sy.get(t.data.id)?.(t.data.a),sy.delete(t.data.id),e.busy=!1,fy()},ay.push(e)}return ay}function fy(){for(let e of dy()){if(e.busy)continue;let t=-1,n=1/0;for(let e=0;e<oy.length;e++){if(!oy[e].alive()){oy[e].done(null),oy.splice(e--,1);continue}let r=oy[e].prio();r<n&&(t=e,n=r)}if(t<0)return;let r=oy.splice(t,1)[0],i=ly++;if(!e.keys.has(r.key)){let t=cy.get(r.key);e.w.postMessage({op:`body`,key:r.key,planet:t.planet,sites:t.sites}),e.keys.add(r.key)}sy.set(i,r.done),e.busy=!0,e.w.postMessage({op:`chunk`,id:i,key:r.key,spec:r.spec})}}function py(e,t){let n=`${ly++}:${e.id}`;return cy.set(n,{planet:e,sites:t}),{request:(e,t,r)=>new Promise(i=>{oy.push({key:n,spec:e,prio:t,alive:r,done:i}),fy()}),dispose(){cy.delete(n);for(let e of ay??[])e.keys.delete(n)&&e.w.postMessage({op:`drop`,key:n})}}}var my=[[[1,0,0],[0,0,-1],[0,1,0]],[[-1,0,0],[0,0,1],[0,1,0]],[[0,1,0],[1,0,0],[0,0,-1]],[[0,-1,0],[1,0,0],[0,0,1]],[[0,0,1],[1,0,0],[0,1,0]],[[0,0,-1],[-1,0,0],[0,1,0]]],hy=33,gy=128,_y=1217;function vy(e,t,n,r){let[i,a,o]=my[e],s=Math.tan(t*Math.PI/4),c=Math.tan(n*Math.PI/4);return r.set(i[0]+a[0]*s+o[0]*c,i[1]+a[1]*s+o[1]*c,i[2]+a[2]*s+o[2]*c).normalize()}var yy=(()=>{let e=[];for(let t=0;t<32;t++)e.push(t);for(let t=0;t<32;t++)e.push(t*hy+32);for(let t=32;t>0;t--)e.push(1056+t);for(let t=32;t>0;t--)e.push(t*hy);return e})(),by=null;function xy(){if(by)return by;let e=[];for(let t=0;t<32;t++)for(let n=0;n<32;n++){let r=t*hy+n;e.push(r,r+1,r+hy,r+1,r+hy+1,r+hy)}for(let t=0;t<gy;t++){let n=yy[t],r=yy[(t+1)%gy],i=1089+t,a=1089+(t+1)%gy;e.push(n,r,a,n,a,i,n,a,r,n,i,a)}return by=new Uint16Array(e)}function Sy(e,t){let n=new Float64Array(3675),r=new Float64Array(3675),i=new Float64Array(1225),a=t.size/32,o=new z,s=new V;for(let s=0;s<35;s++)for(let c=0;c<35;c++){vy(t.face,t.u+(c-1)*a,t.v+(s-1)*a,o);let l=e.height(o),u=e.radius+l,d=s*35+c;i[d]=l,r[d*3]=o.x,r[d*3+1]=o.y,r[d*3+2]=o.z,n[d*3]=o.x*u,n[d*3+1]=o.y*u,n[d*3+2]=o.z*u}let c=new Float32Array(_y*3),l=new Float32Array(_y*3),u=new Float32Array(_y*3),[d,f,p]=t.center;for(let t=0;t<=32;t++)for(let a=0;a<=32;a++){let m=(t+1)*35+(a+1),h=(t*hy+a)*3,g=n[(m+1)*3]-n[(m-1)*3],_=n[(m+1)*3+1]-n[(m-1)*3+1],v=n[(m+1)*3+2]-n[(m-1)*3+2],y=n[(m+35)*3]-n[(m-35)*3],b=n[(m+35)*3+1]-n[(m-35)*3+1],x=n[(m+35)*3+2]-n[(m-35)*3+2],S=_*x-v*b,C=v*y-g*x,w=g*b-_*y,T=r[m*3],E=r[m*3+1],D=r[m*3+2],O=Math.hypot(S,C,w)*(S*T+C*E+w*D<0?-1:1);S/=O,C/=O,w/=O,c[h]=n[m*3]-d,c[h+1]=n[m*3+1]-f,c[h+2]=n[m*3+2]-p,l[h]=S,l[h+1]=C,l[h+2]=w,o.set(T,E,D);let k=e.color(o,i[m],1-Math.max(0,S*T+C*E+w*D));s.setRGB(k[0],k[1],k[2],Re).toArray(u,h)}let m=new Float32Array(_y*3),h=new Float32Array(_y*3),g=new Float32Array(_y*3),_=(e,t)=>(t*hy+e)*3,v=0;for(let e=0;e<=32;e++)for(let n=0;n<=32;n++){let r=_(n,e),i=r,a=r;t.parentCenter&&(n%2&&e%2?(i=_(n+1,e-1),a=_(n-1,e+1)):n%2?(i=_(n-1,e),a=_(n+1,e)):e%2&&(i=_(n,e-1),a=_(n,e+1)));let o=0;for(let e=0;e<3;e++)m[r+e]=(c[i+e]+c[a+e])/2-c[r+e],h[r+e]=l[i+e]+l[a+e],g[r+e]=(u[i+e]+u[a+e])/2,o+=h[r+e]*h[r+e];o=Math.sqrt(o);for(let e=0;e<3;e++)h[r+e]/=o;v=Math.max(v,Math.hypot(m[r],m[r+1],m[r+2]))}let y=t.edge/32*2+2;yy.forEach((e,t)=>{let n=(1089+t)*3,r=e*3,i=c[r]+d,a=c[r+1]+f,o=c[r+2]+p,s=Math.hypot(i,a,o);c[n]=c[r]-i/s*y,c[n+1]=c[r+1]-a/s*y,c[n+2]=c[r+2]-o/s*y;for(let e=0;e<3;e++)l[n+e]=l[r+e],u[n+e]=u[r+e],m[n+e]=m[r+e],h[n+e]=h[r+e],g[n+e]=g[r+e]});let b=new Float32Array(_y*4),x=t.parentCenter;for(let e=0;e<_y;e++)x&&(b[e*4]=x[0]-d,b[e*4+1]=x[1]-f,b[e*4+2]=x[2]-p),b[e*4+3]=t.morphAt;let S=0;for(let e=0;e<c.length;e+=3)S=Math.max(S,c[e]*c[e]+c[e+1]*c[e+1]+c[e+2]*c[e+2]);return{pos:c,nor:l,col:u,morph:m,cnor:h,ccol:g,mpar:b,radius:Math.sqrt(S),err:v}}var Cy=2,wy=2.3,Ty=`
attribute vec3 morph;
attribute vec3 cnor;
attribute vec3 ccol;
attribute vec4 mpar;
uniform float uMorphOn;
`,Ey=`
float mDist = length((modelViewMatrix * vec4(mpar.xyz, 1.0)).xyz);
float mk = mpar.w > 0.0 ? smoothstep(0.6 * mpar.w, mpar.w, mDist) * uMorphOn : 0.0;
objectNormal = normalize(mix(objectNormal, cnor, mk));
`,Dy=`
transformed += morph * mk;
#ifdef USE_COLOR
vColor.rgb = mix(vColor.rgb, ccol, mk);
#endif
`,Oy=`
uniform vec3 uScanCenter;
uniform float uScanRadius;
uniform float uScanOn;
`,ky=`
if (uScanOn > 0.0) {
  float sd = length(-vViewPosition - uScanCenter);
  float band = 1.0 - smoothstep(0.0, 1.4, abs(sd - uScanRadius));
  // inside the ring a faint glow that trails it
  float inner = step(sd, uScanRadius) * (0.03 + 0.12 * smoothstep(uScanRadius - 14.0, uScanRadius, sd));
  gl_FragColor.rgb += vec3(0.45, 0.95, 1.0) * (band * 0.85 + inner) * uScanOn;
}
`,Ay=class{src;mat;source;group=new B;maxLevel;roots;queue=new Set;arrived=[];pending=0;idle=[];cam=new z;morphOn={value:1};scan={center:{value:new z},radius:{value:0},on:{value:0}};get morphing(){return this.morphOn.value>0}set morphing(e){this.morphOn.value=+!!e}constructor(e,t,n=null,r){this.src=e,this.mat=t,this.source=n,this.maxLevel=r??Math.max(2,Math.round(Math.log2(e.radius*Math.PI/2/32))),this.roots=my.map((e,t)=>this.chunk(t,0,-1,-1,2,null));let i=t.onBeforeCompile.bind(t),a=t.customProgramCacheKey();t.onBeforeCompile=(e,t)=>{i(e,t),e.uniforms.uMorphOn=this.morphOn,e.uniforms.uScanCenter=this.scan.center,e.uniforms.uScanRadius=this.scan.radius,e.uniforms.uScanOn=this.scan.on,e.fragmentShader=Oy+e.fragmentShader.replace(`#include <tonemapping_fragment>`,ky+`#include <tonemapping_fragment>`),e.vertexShader=Ty+e.vertexShader.replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
`+Ey).replace(`#include <begin_vertex>`,`#include <begin_vertex>
`+Dy)},t.customProgramCacheKey=()=>a+`|terrain-morph`}get inWorkers(){return!!this.source}stats(){let e=0,t=0,n=0,r=i=>{i.mesh&&(e++,i.mesh.visible&&(n++,t=Math.max(t,i.level))),i.children?.forEach(r)};return this.roots.forEach(r),{meshes:e,visible:n,finest:t,queued:this.queue.size+this.pending+this.arrived.length}}update(e,t=4){this.cam.copy(e);for(let e of this.roots)this.resolve(e);this.build(t)}async prebuild(e){this.cam.copy(e);for(let e=0;e<40;e++){for(let e of this.roots)this.resolve(e);if(!this.queue.size&&!this.pending&&!this.arrived.length)break;this.build(1/0),this.pending&&await new Promise(e=>this.idle.push(e))}}dispose(){for(let e of this.roots)this.disposeChunk(e);this.queue.clear(),this.arrived.length=0,this.source?.dispose();for(let e of this.idle.splice(0))e()}chunk(e,t,n,r,i,a){let o=vy(e,n+i/2,r+i/2,new z),s=this.src.radius+this.src.height(o);return{face:e,level:t,u:n,v:r,size:i,center:o.multiplyScalar(s),edge:this.src.radius*Math.PI/2/2**t,parentCenter:a?a.center:null,morphAt:a?a.edge*Cy:0,mesh:null,children:null,pending:!1,dead:!1}}resolve(e){let t=e.center.distanceTo(this.cam);if(e.level<this.maxLevel&&t<e.edge*(e.children?wy:Cy)){if(!e.children){let t=e.size/2;e.children=[this.chunk(e.face,e.level+1,e.u,e.v,t,e),this.chunk(e.face,e.level+1,e.u+t,e.v,t,e),this.chunk(e.face,e.level+1,e.u,e.v+t,t,e),this.chunk(e.face,e.level+1,e.u+t,e.v+t,t,e)]}let t=!0;for(let n of e.children)this.resolve(n)||(t=!1);return t?(e.mesh&&(e.mesh.visible=!1),!0):(this.hideBelow(e),e.mesh?(e.mesh.visible=!0,!0):(this.queue.add(e),!1))}if(e.children){if(!e.mesh)return this.queue.add(e),this.covered(e);for(let t of e.children)this.disposeChunk(t);e.children=null}return e.mesh?(e.mesh.visible=!0,!0):(this.queue.add(e),!1)}covered(e){return e.mesh?.visible?!0:!!e.children&&e.children.every(e=>this.covered(e))}hideBelow(e){for(let t of e.children??[])t.mesh&&(t.mesh.visible=!1),this.hideBelow(t)}disposeChunk(e){for(let t of e.children??[])this.disposeChunk(t);e.dead=!0,e.children=null,this.queue.delete(e),e.mesh&&=(this.group.remove(e.mesh),e.mesh.geometry.dispose(),null)}build(e){let t=performance.now(),n=(e,t)=>e.center.distanceToSquared(this.cam)-t.center.distanceToSquared(this.cam);if(this.source){if(this.arrived.length)for(this.arrived.sort((e,t)=>n(e.c,t.c));this.arrived.length;){let{c:n,a:r}=this.arrived.shift();if(!n.dead&&!n.mesh&&this.make(n,r),performance.now()-t>e)break}for(let e of this.queue)this.queue.delete(e),!e.mesh&&!e.pending&&this.request(e);return}if(!this.queue.size)return;let r=[...this.queue].sort(n);for(let n of r)if(this.queue.delete(n),n.mesh||this.make(n,Sy(this.src,this.spec(n))),performance.now()-t>e)break}spec(e){let t=e.parentCenter;return{face:e.face,u:e.u,v:e.v,size:e.size,center:[e.center.x,e.center.y,e.center.z],edge:e.edge,parentCenter:t?[t.x,t.y,t.z]:null,morphAt:e.morphAt}}request(e){e.pending=!0,this.pending++,this.source.request(this.spec(e),()=>e.center.distanceToSquared(this.cam),()=>!e.dead&&!e.mesh).then(t=>{if(e.pending=!1,this.pending--,t&&!e.dead&&this.arrived.push({c:e,a:t}),!this.pending)for(let e of this.idle.splice(0))e()})}make(e,t){let n=new gr;n.setAttribute(`position`,new tr(t.pos,3)),n.setAttribute(`normal`,new tr(t.nor,3)),n.setAttribute(`color`,new tr(t.col,3)),n.setAttribute(`morph`,new tr(t.morph,3)),n.setAttribute(`cnor`,new tr(t.cnor,3)),n.setAttribute(`ccol`,new tr(t.ccol,3)),n.setAttribute(`mpar`,new tr(t.mpar,4)),n.setIndex(new tr(xy(),1)),n.boundingSphere=new cr(new z,t.radius+t.err);let r=new H(n,this.mat);r.position.copy(e.center),r.receiveShadow=!0,r.castShadow=!0,r.visible=!1,e.mesh=r,this.group.add(r)}};function jy(e,t,n){let r=[];for(let i=0;i<n;i++){let a=n===1?0:i/(n-1),o=e.x+(t.x-e.x)*a,s=e.y+(t.y-e.y)*a,c=e.z+(t.z-e.z)*a,l=Math.hypot(o,s,c);r.push({x:o/l,y:s/l,z:c/l})}return r}function My(e,t,n){let r=e.x*t.x+e.y*t.y+e.z*t.z;return r>=n[0]&&r<=n[1]}var Ny=class{group=new B;stones=[];constructor(e,t,n){let r=new U(1.4,1.6,.3,10),i=new Jr({color:0xe9e2cf}),a=new z(0,1,0),o=new z;for(let s of n){let n=new H(r,i);o.set(s.x,s.y,s.z),n.position.copy(o).multiplyScalar(t+e(s)),n.quaternion.setFromUnitVectors(a,o),n.visible=!1,this.group.add(n),this.stones.push({mesh:n,up:s})}}update(e,t,n){let r=!1;for(let i of this.stones)i.mesh.visible=t&&My(i.up,e,n),r||=i.mesh.visible;return r}},Py=class{reach;group=new B;pos=[];rings=[];constructor(e,t,n,r,i){this.reach=i;let a=Jd(e,n);if(!a)return;let o=new U(2.2,2.6,.2,14),s=new Jr({color:0xff9a5a,transparent:!0,opacity:.8});for(let n of r){let r=Yd(e,t,a,n.east,n.north),i=new H(o,s);i.position.copy(r.pos),i.quaternion.setFromUnitVectors(new z(0,1,0),r.dir),i.visible=!1,this.group.add(i),this.rings.push(i),this.pos.push(r.pos.clone())}}setShown(e){for(let t of this.rings)t.visible=e}near(e){return this.pos.some(t=>t.distanceTo(e)<=this.reach)}},Fy={body:`mira`,radius:1500,bearings:12,steps:8,plants:6,bubbles:7,deep:.5,rise:3};function Iy(e,t){let n={east:0,north:0,depth:0},r=Fy;for(let t=0;t<r.bearings;t++){let i=t/r.bearings*Math.PI*2;for(let t=1;t<=r.steps;t++){let a=r.radius*t/r.steps,o=Math.sin(i)*a,s=Math.cos(i)*a,c=e(o,s);c>n.depth&&(n={east:o,north:s,depth:c})}}if(n.depth<r.deep)return[];let i=[];for(let a=1;a<=t;a++){let o=a/t,s=n.east*o,c=n.north*o;e(s,c)>=r.deep&&i.push({east:s,north:c})}return i}var Ly=class{group=new B;bubbles=null;tops=[];dirs=[];t0=performance.now()/1e3;m=new zt;pos=new z;constructor(e,t,n){let r=Jd(e,n);if(!r||e.seaLevel===null)return;let i=e.seaLevel,a=Iy((n,a)=>i-t.height(Yd(e,t,r,n,a).dir),Fy.plants);if(!a.length)return;let o=new Jr({color:4165482}),s=new Ji(.6,2.2,6),c=new W(.22,6,4),l=new Jr({color:0xd8f4ff,transparent:!0,opacity:.7}),u=a.length*Fy.bubbles;this.bubbles=new _i(c,l,u);for(let n of a){let i=Yd(e,t,r,n.east,n.north),a=i.dir.clone(),c=new H(s,o);c.position.copy(i.pos).addScaledVector(a,1.1),c.quaternion.setFromUnitVectors(new z(0,1,0),a),this.group.add(c),this.tops.push(i.pos.clone().addScaledVector(a,2.4)),this.dirs.push(a)}this.group.add(this.bubbles),this.update()}update(){if(!this.bubbles)return;let e=performance.now()/1e3-this.t0,t=0;for(let n=0;n<this.tops.length;n++)for(let r=0;r<Fy.bubbles;r++){let i=(e/4+r/Fy.bubbles+n*.37)%1;this.pos.copy(this.tops[n]).addScaledVector(this.dirs[n],i*Fy.rise),this.m.makeTranslation(this.pos.x,this.pos.y,this.pos.z),this.bubbles.setMatrixAt(t++,this.m)}this.bubbles.instanceMatrix.needsUpdate=!0}},Ry=[{id:`sporen-1`,body:`mira`,kind:`sporenpilz`,east:12,north:-18},{id:`sporen-2`,body:`mira`,kind:`sporenpilz`,east:-18,north:-20},{id:`sprung-1`,body:`mira`,kind:`sprungpflanze`,east:20,north:22},{id:`signal-1`,body:`mira`,kind:`signalpflanze`,east:-26,north:8}],zy=[{id:`blume-1`,body:`dorn`,kind:`wuestenblume`,east:8,north:16},{id:`blume-2`,body:`dorn`,kind:`wuestenblume`,east:-16,north:-10}],By=[{id:`frost-1`,body:`glas`,kind:`frostblume`,east:6,north:-14},{id:`frost-2`,body:`glas`,kind:`frostblume`,east:-18,north:6},{id:`frost-3`,body:`glas`,kind:`frostblume`,east:14,north:22}],Vy=[{id:`besucher-1`,body:`mira`,kind:`besucher`,east:-30,north:-10},{id:`dieb-1`,body:`mira`,kind:`dieb`,east:18,north:30},{id:`krebs-1`,body:`mira`,kind:`krebs`,east:340,north:380},{id:`schnecke-1`,body:`mira`,kind:`schnecke`,east:352,north:364}],Hy=[{id:`echse-1`,body:`dorn`,kind:`echse`,east:-22,north:14},{id:`echse-2`,body:`dorn`,kind:`echse`,east:20,north:-12},{id:`skarabaeus-1`,body:`dorn`,kind:`skarabaeus`,east:12,north:-6},{id:`skarabaeus-2`,body:`dorn`,kind:`skarabaeus`,east:-14,north:-22}],Uy=[{id:`pinguin-1`,body:`glas`,kind:`pinguin`,east:18,north:10},{id:`pinguin-2`,body:`glas`,kind:`pinguin`,east:-20,north:-8},{id:`eiskaefer-1`,body:`glas`,kind:`eiskaefer`,east:10,north:-16},{id:`eiskaefer-2`,body:`glas`,kind:`eiskaefer`,east:-12,north:18},{id:`robbe-1`,body:`glas`,kind:`robbe`,east:-20,north:-16},{id:`eisrabe-1`,body:`glas`,kind:`eisrabe`,east:22,north:-4}],Wy=.22,Gy=class{group=new B;entrance;machine;colliders=[];shells;glow;lamp;halo;on=!1;constructor(e,t,n,r){let i=Jd(e,r),a=Yd(e,t,i,n.east,n.north),o=Yd(e,t,i,0,0).pos;this.entrance=a.pos.clone();let s=a.dir.clone(),c=o.clone().sub(a.pos);c.sub(s.clone().multiplyScalar(c.dot(s))).normalize();let l=new z().crossVectors(s,c).normalize(),u=new zt().makeBasis(l,s,c),d=new ht().setFromRotationMatrix(u);this.group.position.copy(a.pos).addScaledVector(s,-.2),this.group.quaternion.copy(d);let f=n.room,p=K({color:5199216}),m=K({color:2830400,side:2}),h=K({color:4015712,side:2}),g=new H(new W(f,32,16,Math.PI/2+Wy,Math.PI*2-2*Wy,0,Math.PI/2),m);g.position.y=.2,this.group.add(g);let _=new H(new W(f-.05,32,16,Math.PI/2+Wy,Math.PI*2-2*Wy,0,Math.PI/2),h);_.position.y=.2,this.group.add(_),this.lamp=new Jr({color:6983578}),this.halo=new Jr({color:9433343,transparent:!0,opacity:.16,depthWrite:!1,blending:2});let v=new H(new W(.22,12,8),this.lamp);v.position.set(0,f*.72,-f*.2),this.group.add(v);let y=new H(new W(1.1,16,10),this.halo);y.position.copy(v.position),y.castShadow=!1,this.group.add(y);for(let e of[-1,1]){let t=new H(new Ki(.7,3.2,.7),p);t.position.set(e*(f*Math.sin(Wy)+.1),1.7,f*Math.cos(Wy)),this.group.add(t)}let b=new H(new Ki(2.9,.6,.8),p);b.position.set(0,3.4,f*Math.cos(Wy)+.1),this.group.add(b),this.glow=new Jr({color:2774368});let x=new H(new Ki(1.4,1.1,.9),p);x.position.set(0,.55,-n.machine),this.group.add(x);let S=new H(new Ki(1,.08,.6),this.glow);S.position.set(0,1.12,-n.machine),this.group.add(S),this.group.traverse(e=>{e instanceof H&&(e.castShadow=!0)});for(let e=0;e<14;e++){let t=e/14*Math.PI*2+Math.PI/14;Math.abs(Math.atan2(Math.sin(t),Math.cos(t)))<.57||this.colliders.push({center:this.local(Math.sin(t)*(f+.2),1,Math.cos(t)*(f+.2)),radius:1})}this.colliders.push({center:this.local(0,.5,-n.machine),radius:1}),this.machine=this.local(0,.5,-n.machine),this.shells=[{center:this.local(0,.2,0),radius:f,up:s.clone().normalize(),open:c.clone().normalize(),openCos:Math.cos(Wy)}]}local(e,t,n){let r=new zt().compose(this.group.position,this.group.quaternion,new z(1,1,1));return new z(e,t,n).applyMatrix4(r)}setOn(e){this.on=e,this.glow.color.set(e?9433343:2774368),this.lamp.color.set(e?0xc8ffff:6983578),this.halo.opacity=e?.26:.16}dispose(){this.group.traverse(e=>{e instanceof H&&(e.geometry.dispose(),e.material.dispose())}),this.group.removeFromParent()}},Ky={snail:.3,visitReach:40,visitStop:5,visitTime:15,fleeReach:8,fleeTime:6,walk:1.6,run:4.5,restTime:4};function qy(e,t,n,r,i){let a=Math.max(0,n-r);return e===`besucher`?(t===`ruht`||t===`wandert`||t===`geht`)&&i.shipLanded&&i.shipDist<Ky.visitReach?{state:`besucht`,timer:Ky.visitTime}:t===`besucht`&&!i.shipLanded||t===`besucht`&&a<=0?{state:`geht`,timer:Ky.restTime}:t===`geht`&&a<=0||t===`ruht`&&a<=0?{state:`wandert`,timer:Ky.restTime}:t===`wandert`&&a<=0?{state:`ruht`,timer:Ky.restTime}:{state:t,timer:a}:e===`schnecke`||e===`skarabaeus`||e===`eiskaefer`||e===`robbe`||e===`eisrabe`?t===`ruht`&&a<=0?{state:`wandert`,timer:Ky.restTime*2}:t===`wandert`&&a<=0?{state:`ruht`,timer:Ky.restTime}:{state:t,timer:a}:t!==`flieht`&&i.walkerDist<Ky.fleeReach?{state:`flieht`,timer:Ky.fleeTime}:t===`flieht`&&a<=0?{state:`ruht`,timer:Ky.restTime}:t===`ruht`&&a<=0?{state:`wandert`,timer:Ky.restTime}:t===`wandert`&&a<=0?{state:`ruht`,timer:Ky.restTime}:{state:t,timer:a}}function Jy(e){let t=e>>>0;return()=>(t=Math.imul(t,1664525)+0x3c6ef35f>>>0,t/4294967296)}var Yy=class{group=new B;list=[];p;ground;constructor(e,t,n,r){this.p=e,this.ground=t;let i=Jd(e,r);if(i)for(let[r,a]of n.filter(t=>t.body===e.id).entries()){let n=Yd(e,t,i,a.east,a.north),o=new B,s=Xy(o,a.kind);this.group.add(o);let c=n.pos.clone();this.list.push({data:a,state:`ruht`,timer:Ky.restTime,pos:c,goal:c.clone(),home:n,group:o,rnd:Jy(1e3+r*77),phase:0,legs:s}),this.place(this.list[this.list.length-1])}}update(e,t,n,r,i=0){for(let a of this.list){if(i>.3){a.state=`ruht`,a.timer=Ky.restTime,this.place(a);continue}let o=a.pos.distanceTo(a.goal)<.5,s={shipDist:a.pos.distanceTo(n),shipLanded:r,walkerDist:a.pos.distanceTo(t),arrived:o},c=qy(a.data.kind,a.state,a.timer,e,s);c.state!==a.state&&this.choose(a,c.state,t,n),a.state=c.state,a.timer=c.timer,this.walk(a,e),this.place(a),this.animate(a,e)}}choose(e,t,n,r){if(t===`besucht`){let t=e.pos.clone().sub(r).normalize().multiplyScalar(Ky.visitStop*.8);e.goal=r.clone().add(t)}else if(t===`flieht`){let t=e.pos.clone().sub(n).normalize().multiplyScalar(18);e.goal=e.pos.clone().add(t)}else{let t=e.rnd()*Math.PI*2,n=4+e.rnd()*20,r=new z(Math.cos(t),0,Math.sin(t)).multiplyScalar(n);e.goal=e.home.pos.clone().add(r)}}walk(e,t){if(e.state===`ruht`||e.state===`besucht`)return;let n=e.state===`flieht`?Ky.run:e.data.kind===`schnecke`?Ky.walk*Ky.snail:Ky.walk,r=e.goal.clone().sub(e.pos),i=r.length();if(i<.001)return;e.pos.addScaledVector(r,Math.min(1,n*t/i));let a=e.pos.clone().normalize();e.pos.copy(a.multiplyScalar(this.p.radius+this.ground.height({x:a.x,y:a.y,z:a.z})))}animate(e,t){let n=e.state===`wandert`||e.state===`geht`||e.state===`flieht`;n&&(e.phase+=t*(e.state===`flieht`?16:9));let r=n?e.state===`flieht`?.6:.4:0,i=[0,Math.PI,Math.PI,0];e.legs.forEach((t,n)=>{t.rotation.x=Math.sin(e.phase+i[n%4])*r})}place(e){let t=e.pos.clone().normalize();e.group.position.copy(e.pos);let n=e.goal.clone().sub(e.pos);if(n.sub(t.clone().multiplyScalar(n.dot(t))),n.lengthSq()<1e-6){e.group.quaternion.setFromUnitVectors(new z(0,1,0),t);return}let r=n.normalize(),i=new z().crossVectors(t,r).normalize();e.group.quaternion.setFromRotationMatrix(new zt().makeBasis(i,t,r))}dispose(){this.group.traverse(e=>{e instanceof H&&(e.geometry.dispose(),e.material.dispose())}),this.group.removeFromParent()}};function Xy(e,t){if(t===`krebs`)return t2(e);if(t===`schnecke`)return n2(e);if(t===`echse`)return r2(e);if(t===`skarabaeus`)return i2(e);if(t===`eiskaefer`)return i2(e,0xa9d8ea,0xffffff);if(t===`pinguin`)return e2(e);if(t===`robbe`)return Qy(e);if(t===`eisrabe`)return $y(e);let n=K({color:t===`besucher`?0xe8d9b8:4013911}),r=K({color:t===`besucher`?8376147:9433343}),i=new H(new qi(.28,.5,4,8),n);i.rotation.x=Math.PI/2,i.position.y=.7,e.add(i);let a=new H(new W(.3,12,8),n);a.position.set(0,.9,.55),e.add(a);let o=[Zy(e,-.22,.2,.5,n),Zy(e,.22,.2,.5,n),Zy(e,-.22,-.2,.5,n),Zy(e,.22,-.2,.5,n)];if(t===`dieb`){let t=new H(new W(.16,8,6),r);t.position.set(0,1.05,-.1),e.add(t)}else{let t=new H(new Ki(.05,.35,.05),r);t.position.set(0,1.25,.55),e.add(t)}return e.traverse(e=>{e instanceof H&&(e.castShadow=!0)}),o}function Zy(e,t,n,r,i){let a=new B;a.position.set(t,r,n);let o=new H(new Ki(.1,.5,.1),i);return o.position.y=-.25,a.add(o),e.add(a),a}function Qy(e){let t=K({color:0xa7b7c6}),n=K({color:3885656}),r=new H(new qi(.26,.9,4,8),t);r.rotation.x=Math.PI/2,r.position.y=.3,e.add(r);let i=new H(new W(.2,10,8),n);i.position.set(0,.36,.7),e.add(i);let a=[Zy(e,-.22,.25,.3,t),Zy(e,.22,.25,.3,t)];return e.traverse(e=>{e instanceof H&&(e.castShadow=!0)}),a}function $y(e){let t=K({color:3028034}),n=K({color:0x9fe3f2}),r=K({color:0xd8e4ea}),i=new H(new W(.2,10,8),t);i.scale.set(.9,1,1.3),i.position.y=.42,e.add(i);let a=new H(new W(.13,8,6),t);a.position.set(0,.62,.2),e.add(a);let o=new H(new Ji(.04,.16,6),r);o.rotation.x=Math.PI/2,o.position.set(0,.6,.36),e.add(o);let s=new H(new Ji(.06,.18,6),n);s.position.set(0,.78,.12),e.add(s);let c=[Zy(e,-.08,0,.3,r),Zy(e,.08,0,.3,r)];return e.traverse(e=>{e instanceof H&&(e.castShadow=!0)}),c}function e2(e){let t=K({color:2830392}),n=K({color:0xf4f7fa}),r=K({color:0xf0a040}),i=new H(new qi(.22,.5,4,8),t);i.position.y=.55,e.add(i);let a=new H(new W(.2,10,8),n);a.scale.set(.8,1.3,.45),a.position.set(0,.55,.14),e.add(a);let o=new H(new Ji(.06,.16,6),r);o.rotation.x=Math.PI/2,o.position.set(0,.92,.24),e.add(o);let s=[Zy(e,-.1,0,.45,r),Zy(e,.1,0,.45,r)];return e.traverse(e=>{e instanceof H&&(e.castShadow=!0)}),s}function t2(e){let t=K({color:0xc0573d}),n=K({color:0xd9825f}),r=new H(new W(.4,12,8),t);r.scale.set(1.3,.45,1),r.position.y=.2,e.add(r);let i=[];for(let t of[-.5,.5]){let r=new B;r.position.set(t,.18,.3);let a=new H(new Ki(.22,.18,.45),n);a.position.z=.2,r.add(a),e.add(r),i.push(r)}return e.traverse(e=>{e instanceof H&&(e.castShadow=!0)}),[i[0],i[1],i[1],i[0]]}function n2(e){let t=K({color:0xc9b48a}),n=K({color:0x9c6b3e}),r=new H(new qi(.22,.9,4,8),t);r.rotation.x=Math.PI/2,r.scale.set(1,1,.8),r.position.y=.2,e.add(r);let i=new H(new W(.32,12,8),n);i.scale.set(1,.9,1.1),i.position.set(0,.62,-.1),e.add(i);for(let n of[-.12,.12]){let r=new H(new Ki(.05,.3,.05),t);r.position.set(n,.42,.5),e.add(r)}return e.traverse(e=>{e instanceof H&&(e.castShadow=!0)}),[]}function r2(e){let t=K({color:0xd49a55}),n=K({color:8014380}),r=new H(new qi(.2,.7,4,8),t);r.rotation.x=Math.PI/2,r.position.y=.45,e.add(r);let i=new H(new Ki(.1,.06,.9),n);i.position.set(0,.64,0),e.add(i);let a=new H(new Ji(.12,.8,6),t);a.rotation.x=-Math.PI/2,a.position.set(0,.42,-.75),e.add(a);let o=new H(new W(.2,10,8),t);o.position.set(0,.5,.6),e.add(o);for(let t of[-.12,.12]){let r=new H(new W(.05,6,4),n);r.position.set(t,.6,.78),e.add(r)}let s=[Zy(e,-.24,.3,.38,t),Zy(e,.24,.3,.38,t),Zy(e,-.24,-.3,.38,t),Zy(e,.24,-.3,.38,t)];return e.traverse(e=>{e instanceof H&&(e.castShadow=!0)}),s}function i2(e,t=4863526,n=0xc9a06a){let r=K({color:t}),i=K({color:n}),a=new H(new W(.38,12,8),r);a.scale.set(1,.6,1.2),a.position.y=.35,e.add(a);let o=new H(new Ki(.07,.03,.6),i);o.position.set(0,.6,0),e.add(o);let s=new H(new W(.16,8,6),r);s.position.set(0,.3,.5),e.add(s);let c=[Zy(e,-.3,.2,.3,r),Zy(e,.3,.2,.3,r),Zy(e,-.3,-.2,.3,r),Zy(e,.3,-.2,.3,r)];return e.traverse(e=>{e instanceof H&&(e.castShadow=!0)}),c}var a2=new z(0,1,0),o2=e=>new z(e.x,e.y,e.z).normalize();function s2(e,t,n,r=0,i=9,a=14){let o=o2(e),s=o2(t),c=Math.acos(Math.min(1,o.dot(s))),l=new z().crossVectors(o,s).normalize(),u=c*n-a,d=[];for(let e=r;e<=u+1e-6;e+=i)d.push(o.clone().applyAxisAngle(l,e/n));return d}function c2(e,t){let n=t.clone().sub(e.clone().multiplyScalar(t.dot(e)));return n.lengthSq()<1e-12?new z(1,0,0).cross(e).normalize():n.normalize()}function l2(e,t){let n=new z().crossVectors(e,t).normalize();return new ht().setFromRotationMatrix(new zt().makeBasis(n,e,t))}function u2(){return new go([new R(0,0),new R(.24,.02),new R(.2,.68),new R(0,1)],6)}var d2=new V(9433343),f2=new V(.25,.75,1),p2=(e,t)=>e.rest+(t>=e.at?e.gain*Math.exp(-(t-e.at)*1.8):0),m2=class{p;ground;group=new B;colliders=[];targets=[];signals=[];gates=[];hidden=new Set;parts=new Map;keepOut=[];time=0;lamps=new Map;clusters=[];shells=null;busyUntil=-1;constructor(e,t,n,r){this.p=e,this.ground=t;let i=n.filter(t=>t.body===e.id),a=r.find(t=>t.body===e.id&&t.kind===`start`),o=[];for(let e of i)e.hidden&&this.hidden.add(e.id);for(let e of i)e.hidden&&e.needs&&e.freq===void 0&&this.gates.push({id:e.id,needs:e.needs});for(let e of i)if(e.shape===`stele`)this.stele(e,a?o2(a.dir):null);else if(e.shape===`wreck`)this.wreck(e);else if(e.shape===`marker`)this.marker(e);else if(e.shape===`arch`)this.arch(e);else if(e.shape===`reef`)this.reef(e);else{let t=i.find(t=>t.id===e.toward);t&&o.push({f:e,goal:t})}o.length&&this.veins(o),this.group.traverse(e=>{e instanceof H&&!e.userData.noShadow&&(e.castShadow=!0,e.receiveShadow=!0)})}visibleTargets(){return this.targets.filter(e=>!this.hidden.has(e.find))}gatedBy(e){return this.gates.filter(t=>t.needs===e).map(e=>e.id)}isHidden(e){return this.hidden.has(e)}reveal(e){if(!this.hidden.delete(e))return;let t=this.parts.get(e);t&&(t.visible=!0)}wreck(e){let t=o2(e.dir),n=this.at(t),r=new B,i=K({color:0x9aa0a8}),a=this.lamp(e.id,.5),o=new Ki(3.4,.3,1.6),s=new H(o,i);s.position.set(0,.5,0),s.rotation.set(.2,.4,.35),r.add(s);let c=new H(o,i);c.position.set(2.4,.3,1.2),c.rotation.set(-.1,-.6,-.5),r.add(c);let l=new H(new ho(.5,0),a);l.position.set(-.8,.9,.6),r.add(l),r.position.copy(n),r.quaternion.setFromUnitVectors(a2,t),r.visible=!this.hidden.has(e.id),this.group.add(r),this.parts.set(e.id,r),this.colliders.push({center:n.clone().addScaledVector(t,.5),radius:1.6}),this.targets.push({find:e.id,entry:e.entry,body:this.p.id,shape:e.shape,pos:n.clone().addScaledVector(t,.8),radius:2,voice:1,index:0}),this.keepOut.push({centre:n,r:6,points:[],pr:0}),e.freq!==void 0&&this.signals.push({id:e.id,entry:e.entry,freq:e.freq,pos:n.clone().addScaledVector(t,.8),needs:e.needs})}at(e){return e.clone().multiplyScalar(this.p.radius+this.ground.height(e))}lamp(e,t){let n=new Jr({color:d2.clone().multiplyScalar(t)});return this.lamps.set(e,{mat:n,lit:{rest:t,at:-1e9,gain:0}}),n}stele(e,t){let n=o2(e.dir),r=this.at(n),i=new B,a=K({color:5199216}),o=this.lamp(e.id,.75),s=new H(new Ki(1.3,7.5,.7),a);s.position.y=3.4,i.add(s);let c=new H(new U(1.4,1.8,.6,7),a);c.position.y=.1,i.add(c);let l=new z(0,6.1,.36);for(let[e,t]of[[-.45,3.6],[.06,3],[.5,4.1]]){let n=new z(e,t,.36),r=l.clone().sub(n),a=new H(new Ki(.07,r.length(),.03),o);a.position.copy(n).addScaledVector(r,.5),a.rotation.z=Math.atan2(-r.x,r.y),i.add(a)}let u=new H(new xo(.17,.04,6,18),o);u.position.copy(l),i.add(u);let d=new H(new Ki(1.34,.1,.74),o);d.position.y=6.9,i.add(d),i.position.copy(r),i.quaternion.copy(l2(n,t?c2(n,t):c2(n,new z(0,1,0)))),i.rotateX(.04),i.rotateZ(.03),this.group.add(i),this.colliders.push({center:r.clone().addScaledVector(n,1.2),radius:1}),this.targets.push({find:e.id,entry:e.entry,body:this.p.id,shape:e.shape,pos:r.clone().addScaledVector(n,2.4),radius:1.1,voice:1,index:0}),this.keepOut.push({centre:r,r:5,points:[],pr:0})}marker(e){let t=o2(e.dir),n=this.at(t),r=new B,i=K({color:5199216}),a=this.lamp(e.id,.6),o=new H(new W(1.6,28,16),i);o.position.y=.35,r.add(o);for(let[e,t]of[[.95,0],[.35,0],[.6,.9],[.6,-.9]]){let n=new H(new xo(t?1.62:Math.sqrt(1.6*1.6-(e-.35)**2)+.02,.035,6,40),a);n.position.y=t?.35:e,n.rotation.x=Math.PI/2,t&&(n.rotation.y=t),r.add(n)}let s=new H(new W(.16,10,8),a);s.position.y=1.97,r.add(s);let c=new Ki(1.5,.22,.9);for(let e=0;e<7;e++){let t=e/7*Math.PI*2,n=new H(c,i);n.position.set(Math.cos(t)*4.4,.02,Math.sin(t)*4.4),n.rotation.y=-t+Math.PI/2,n.rotation.z=.05*(e%3-1),r.add(n)}r.position.copy(n),r.quaternion.setFromUnitVectors(a2,t),this.group.add(r),this.colliders.push({center:n.clone().addScaledVector(t,.35),radius:1.7}),this.targets.push({find:e.id,entry:e.entry,body:this.p.id,shape:e.shape,pos:n.clone().addScaledVector(t,.9),radius:1.6,voice:1,index:0}),this.keepOut.push({centre:n,r:8,points:[],pr:0})}arch(e){let t=o2(e.dir),n=this.at(t),r=new B,i=K({color:6054008}),a=this.lamp(e.id,.2),o=new H(new xo(2.2,.7,8,20,Math.PI),i);o.position.y=1.6,r.add(o);let s=[-2.2,2.2];for(let e of s){let t=new H(new Ki(1.2,2.4,1.4),i);t.position.set(e,.6,0),r.add(t)}let c=new H(new W(.2,10,8),a);c.position.set(0,4.6,0),r.add(c),r.position.copy(n),r.quaternion.copy(l2(t,c2(t,new z(0,1,0)))),this.group.add(r);for(let e of s){let t=new z(e,1,0).applyQuaternion(r.quaternion).add(n);this.colliders.push({center:t,radius:.9})}this.targets.push({find:e.id,entry:e.entry,body:this.p.id,shape:e.shape,pos:n.clone().addScaledVector(t,4.6),radius:1.4,voice:1,index:0}),this.keepOut.push({centre:n,r:8,points:[],pr:0})}reef(e){let t=o2(e.dir),n=this.at(t),r=new B,i=K({color:0xa8674f}),a=K({color:0xc98f6e}),o=this.lamp(e.id,.15),s=new ho(1,0),c=ff(e.id.length*7919+17);for(let e=0;e<9;e++){let t=e/9*Math.PI*2+c()*.4,n=1+c()*2.6,o=new H(s,e%3?i:a);o.scale.set(.5+c()*.7,.35+c()*.5,.5+c()*.6),o.position.set(Math.cos(t)*n,.3*o.scale.y,Math.sin(t)*n),o.rotation.set(c(),c()*3,c()*.5),r.add(o)}let l=new H(new W(.22,10,8),o);l.position.set(0,.7,0),r.add(l),r.position.copy(n),r.quaternion.copy(l2(t,c2(t,new z(0,1,0)))),this.group.add(r),this.targets.push({find:e.id,entry:e.entry,body:this.p.id,shape:e.shape,pos:n.clone().addScaledVector(t,.8),radius:2.2,voice:1,index:0}),this.keepOut.push({centre:n,r:6,points:[],pr:0})}veins(e){let t=this.p.seaLevel,n=[],r=this.at(o2(e[0].goal.dir)),i=new ht,a=new ht,o=new ht,s=new z,c=new z;for(let{f:l,goal:u}of e){let e=s2(l.dir,u.dir,this.p.radius,l.skip??0),d=o2(u.dir),f=ff(this.p.seed+l.id.length*131+Math.round(l.dir.x*1e5)),p=[];if(e.forEach((u,m)=>{let h=this.ground.height(u);if(t!==null&&h<t+.3)return;let g=u.clone().multiplyScalar(this.p.radius+h),_=e.length>1?m/(e.length-1):1,v=c2(u,d),y=new z().crossVectors(u,v).normalize(),b=n.length,x=3+Math.floor(f()*3);for(let e=0;e<x;e++){let e=(f()-.5)*1.6,t=(f()-.5)*1.4,l=new z().crossVectors(v,u);c.copy(g).addScaledVector(l,e).addScaledVector(v,t);let d=c.clone().normalize(),p=(.55+f()*.9)*(.8+.5*_);c.copy(d).multiplyScalar(this.p.radius+this.ground.height(d)-p*.15),o.setFromAxisAngle(a2,f()*Math.PI*2),i.setFromUnitVectors(a2,u).multiply(o),a.setFromAxisAngle(y,.45+(f()-.5)*.25),i.premultiply(a),s.set(p*(.8+f()*.4),p,p*(.8+f()*.4));let m=c.clone().sub(r),h=new zt().compose(m,i,s),b=new zt().compose(m.clone().addScaledVector(u,-.05*p),i,s.clone().multiply(new z(1.45,1.18,1.45)));n.push({m:h,shell:b})}this.clusters.push({lit:{rest:.12+.4*_,at:-1e9,gain:0},first:b,count:x,find:l.id}),this.targets.push({find:l.id,entry:l.entry,body:this.p.id,shape:l.shape,pos:g.clone().addScaledVector(u,.5),radius:1,voice:_,index:this.clusters.length-1}),p.push(g)}),p.length){let e=p[0].clone().add(p[p.length-1]).multiplyScalar(.5),t=p[0].distanceTo(p[p.length-1])/2+9;this.keepOut.push({centre:e,r:t,points:p,pr:5})}}if(!n.length)return;let l=u2(),u=new _i(l,K({color:6273256}),n.length),d=new _i(l,new Jr({transparent:!0,opacity:.85,blending:2,depthWrite:!1}),n.length);d.userData.noShadow=!0,n.forEach((e,t)=>{u.setMatrixAt(t,e.m),d.setMatrixAt(t,e.shell)});for(let e of[u,d])e.position.copy(r),e.computeBoundingSphere(),this.group.add(e);this.shells=d,this.recolour()}blocks(e){let t=new z(e.x,e.y,e.z).normalize().multiplyScalar(this.p.radius);for(let e of this.keepOut){let n=e.centre.clone().normalize().multiplyScalar(this.p.radius);if(!(t.distanceTo(n)>e.r)){if(!e.points.length)return!0;for(let n of e.points)if(t.distanceTo(n.clone().normalize().multiplyScalar(this.p.radius))<e.pr)return!0}}return!1}flash(e,t=0,n=1.3){let r=e.shape===`vein`?this.clusters[e.index]?.lit:this.lamps.get(e.find)?.lit;r&&(r.at=this.time+t,r.gain=n,this.busyUntil=Math.max(this.busyUntil,r.at+3))}celebrate(){for(let e of this.targets)e.shape===`vein`?this.flash(e,e.voice*1.8,1.6):this.flash(e,2,2)}update(e){this.time+=e;for(let{mat:e,lit:t}of this.lamps.values())e.color.copy(d2).multiplyScalar(p2(t,this.time));this.time<=this.busyUntil&&this.recolour()}recolour(){let e=this.shells;if(!e)return;let t=new V;for(let n of this.clusters){t.copy(f2).multiplyScalar(p2(n.lit,this.time));for(let r=n.first;r<n.first+n.count;r++)e.setColorAt(r,t)}e.instanceColor&&(e.instanceColor.needsUpdate=!0)}dispose(){this.group.traverse(e=>{e instanceof H&&e.geometry.dispose()});for(let{mat:e}of this.lamps.values())e.dispose()}},h2=e=>new z(e.x,e.y,e.z).normalize();function g2(e){let t=Math.abs(e.y)<.9?new z(0,1,0).cross(e).normalize():new z(1,0,0).cross(e).normalize(),n=new z().crossVectors(e,t).normalize();return new ht().setFromRotationMatrix(new zt().makeBasis(n,e,t))}var _2=class{group=new B;colliders=[];geometries=[];materials=[];constructor(e,t,n){for(let r of n){let n=h2(r.dir),i=t.height(n),a=n.clone().multiplyScalar(e.radius+i),o=this.build(r.id);o.position.copy(a),o.quaternion.copy(g2(n)),this.group.add(o),this.colliders.push({center:a.clone().addScaledVector(n,r.id===`habitat`?2:1),radius:r.id===`habitat`?3.2:1.6})}}build(e){let t=new B,n=K({color:$_(e)?.color??0xffffff}),r=K({color:3816004});this.materials.push(n,r);let i=(e,n,r)=>{this.geometries.push(e),n&&(r&&n.position.set(r[0],r[1],r[2]),t.add(n))};if(e===`habitat`){let e=new W(3,24,12,0,Math.PI*2,0,Math.PI/2);i(e,new H(e,n));let t=new Ki(1.1,1.8,.3);i(t,new H(t,r),[0,.9,3])}else if(e===`lager`){let e=new Ki(2.2,1.6,1.8);i(e,new H(e,n),[-1.4,.8,0]),i(e,new H(e,n),[1.2,.8,.3])}else if(e===`energie`){let e=new U(1.6,1.8,2.2,16);i(e,new H(e,n),[0,1.1,0]);let t=new _o(.9),r=K({color:9433343});this.materials.push(r),i(t,new H(t,r),[0,2.9,0])}else if(e===`scanner`){let e=new U(.5,.7,1,12);i(e,new H(e,r),[0,.5,0]);let t=new U(.12,.12,3.4,8);i(t,new H(t,n),[0,2.7,0]);let a=new W(1.1,16,8,0,Math.PI*2,0,Math.PI/2);i(a,new H(a,n),[0,4.4,0])}else if(e===`landeplattform`){let e=new U(3,3.2,.3,24);i(e,new H(e,n),[0,.15,0]);let t=K({color:0xffd166});this.materials.push(t);let r=new W(.2,8,6);for(let[e,n]of[[2.6,0],[-2.6,0],[0,2.6],[0,-2.6]])i(r,new H(r,t),[e,.4,n])}else if(e===`labor`){let e=new Ki(4,2.6,3);i(e,new H(e,n),[0,1.3,0]);let t=new Ji(.25,2.4,6);i(t,new H(t,r),[1.4,3.8,-.8])}return t}dispose(){for(let e of this.geometries)e.dispose();for(let e of this.materials)e.dispose();this.group.removeFromParent()}},v2=e=>new z(e.x,e.y,e.z).normalize();function y2(e){let t=Math.abs(e.y)<.9?new z(0,1,0).cross(e).normalize():new z(1,0,0).cross(e).normalize(),n=new z().crossVectors(e,t).normalize();return new ht().setFromRotationMatrix(new zt().makeBasis(n,e,t))}var b2=class{group=new B;colliders=[];sign=null;crystals=[];solved=!1;constructor(e,t,n=[]){e.id===`pip`&&this.observatory(e,t),e.id===`dorn`&&this.ruin(e,t),e.id===s1.body&&this.resonance(e,t,n)}nearCrystal(e){return E1.near(this.crystals.map(t=>t.spot.pos.distanceTo(e)),s1.reach)}ring(e){let t=this.crystals[e];t&&(t.left=4)}solve(){this.solved=!0;for(let e of this.crystals)e.left=0}update(e){for(let t of this.crystals){t.left=Math.max(0,t.left-e);let n=this.solved?1:t.left/4;t.core.color.setRGB(.45*n,.9*n,+n)}}setSignLit(e){this.sign&&(this.sign.visible=e)}place(e,t,n){return v2(n).multiplyScalar(e.radius+t.height(v2(n)))}observatory(e,t){let n=this.place(e,t,a1.dir),r=v2(a1.dir),i=K({color:0x9fa6b8}),a=K({color:2764346}),o=new B;for(let e=0;e<4;e++){let t=e/4*Math.PI*2,n=new H(new U(.45,.5,3.2,12),i);n.position.set(Math.cos(t)*4,1.6,Math.sin(t)*4),o.add(n)}let s=new H(new U(.9,1,3.6,16),i);s.position.set(0,1.8,0),o.add(s);let c=new H(new Ki(.25,1.6,1.2),a);c.position.set(0,2.1,.85),o.add(c),o.position.copy(n),o.quaternion.copy(y2(r)),this.group.add(o),this.colliders.push({center:n.clone().addScaledVector(r,1),radius:1.1})}resonance(e,t,n){let r=Jd(e,n);if(!r)return;let i=K({color:0xbfeeff}),a=K({color:8229803});for(let n of s1.kristalle){let o=Yd(e,t,r,n.east,n.north),s=o.dir.clone(),c=new B,l=new H(new U(.9,1,.5,12),a);l.position.y=.25,c.add(l);let u=new H(new _o(1,0),i);u.scale.set(.6,1.5,.6),u.position.y=1.6,c.add(u);let d=new Jr({color:0}),f=new H(new W(.22,8,6),d);f.position.y=1.6,c.add(f),c.position.copy(o.pos),c.quaternion.copy(y2(s)),this.group.add(c),this.colliders.push({center:o.pos.clone().addScaledVector(s,.8),radius:1}),this.crystals.push({spot:o,core:d,left:0})}}ruin(e,t){let n=this.place(e,t,o1.dir),r=v2(o1.dir),i=K({color:9202254}),a=new B,o=new H(new U(o1.radius*.85,o1.radius,o1.height,12),i);o.position.set(0,o1.height/2,0),a.add(o),a.position.copy(n),a.quaternion.copy(y2(r)),this.group.add(a),this.colliders.push({center:n.clone().addScaledVector(r,1.2),radius:o1.radius+.3});let s=this.place(e,t,o1.sign),c=v2(o1.sign),l=new B,u=K({color:0xffd98a,emissive:6965776});for(let e=0;e<5;e++){let t=new H(new Ki(.22,.04,1.3),u);t.position.set((e-2)*.55,.05,0),t.rotation.y=e%2==0?.3:-.3,l.add(t)}l.position.copy(s),l.quaternion.copy(y2(c)),l.visible=!1,this.sign=l,this.group.add(l)}dispose(){this.group.traverse(e=>{e instanceof H&&e.geometry.dispose()}),this.group.removeFromParent()}},x2={sporeReach:15,sporeTime:20,springReach:2.5,springBend:.6,springJump:1.2,signalReach:60,signalTime:40};function S2(e,t,n,r,i){let a=n-r;if(e===`sporenpilz`||e===`wuestenblume`||e===`frostblume`){if(t===`zu`&&i.pinged)return{state:`offen`,timer:x2.sporeTime};if(t===`offen`&&a<=0)return{state:`zu`,timer:0}}else if(e===`sprungpflanze`){if(t===`zu`&&i.walkerNear)return{state:`geduckt`,timer:x2.springBend};if(t===`geduckt`&&a<=0)return{state:`gesprungen`,timer:x2.springJump};if(t===`gesprungen`&&a<=0)return{state:`zu`,timer:0}}else{if(t===`zu`&&i.pinged)return{state:`weist`,timer:x2.signalTime};if(t===`weist`&&a<=0)return{state:`zu`,timer:0}}return{state:t,timer:Math.max(0,a)}}var C2=class{target;group=new B;list=[];onSignal=()=>{};constructor(e,t,n,r,i){this.target=i;let a=Jd(e,r);if(a)for(let r of n){if(r.body!==e.id)continue;let n=Yd(e,t,a,r.east,r.north),i=new B,o=new Jr({color:0}),s={data:r,spot:n,state:`zu`,timer:0,pinged:!1,group:i,moving:new B,glow:o};T2(s),i.position.copy(n.pos).addScaledVector(n.dir,-.05),i.quaternion.setFromUnitVectors(new z(0,1,0),n.dir),i.traverse(e=>{e instanceof H&&(e.castShadow=!0)}),this.group.add(i),this.list.push(s)}}ping(e,t){for(let n of this.list){let r=n.data.kind;if(r===`signalpflanze`&&!t)continue;let i=r===`signalpflanze`?x2.signalReach:r===`sporenpilz`||r===`wuestenblume`||r===`frostblume`?x2.sporeReach:0;i&&n.spot.pos.distanceTo(e)<=i&&(n.pinged=!0)}}update(e,t){for(let n of this.list){let r=n.spot.pos.distanceTo(t)<=x2.springReach,i=S2(n.data.kind,n.state,n.timer,e,{walkerNear:r,pinged:n.pinged});n.pinged=!1,i.state===`weist`&&n.state!==`weist`&&this.onSignal(n.data.id),n.state=i.state,n.timer=i.timer,this.pose(n)}}pose(e){let t=e.state;if(e.data.kind===`sporenpilz`||e.data.kind===`wuestenblume`||e.data.kind===`frostblume`){let n=+(t===`offen`);e.cap.rotation.x=-.7*n,e.glow.color.setRGB(.5*n,.85*n,.9*n)}else if(e.data.kind===`sprungpflanze`)e.moving.rotation.x=t===`geduckt`?.7:t===`gesprungen`?.15:0,e.moving.position.y=t===`gesprungen`?.5*Math.sin(e.timer/x2.springJump*Math.PI):0;else{let n=+(t===`weist`);if(e.glow.color.setRGB(.55*n,.94*n,n),this.target&&e.leaves){let t=this.target.pos.clone().sub(e.spot.pos).applyQuaternion(e.group.quaternion.clone().invert());e.leaves.rotation.y=n?Math.atan2(t.x,t.z):0}}}dispose(){this.group.traverse(e=>{e instanceof H&&(e.geometry.dispose(),e.material.dispose())}),this.group.removeFromParent()}},w2={wuestenblume:[{geo:()=>new U(.05,.07,.6,6),at:[0,.3,0],color:9083482,part:`base`},{geo:()=>new U(.36,.14,.2,8),at:[0,0,0],color:0xe0745a,part:`cap`},{geo:()=>new W(.12,8,6),at:[0,.1,0],color:`glow`,part:`cap`}],frostblume:[{geo:()=>new U(.05,.08,.6,6),at:[0,.3,0],color:9418953,part:`base`},{geo:()=>new U(.34,.12,.2,6),at:[0,0,0],color:0xcdeff7,part:`cap`},{geo:()=>new W(.12,8,6),at:[0,.1,0],color:`glow`,part:`cap`}],sporenpilz:[{geo:()=>new U(.07,.09,.6,8),at:[0,.3,0],color:0xe8dcc0,part:`base`},{geo:()=>new U(.42,.22,.14,12),at:[0,0,0],color:0xb0688a,part:`cap`},{geo:()=>new W(.1,8,6),at:[.2,.06,.1],color:`glow`,part:`cap`}],sprungpflanze:[{geo:()=>new U(.05,.06,1.2,6),at:[0,.6,0],color:6266442,part:`moving`},{geo:()=>new W(.26,12,8),at:[0,1.25,0],color:8376147,part:`moving`}],signalpflanze:[{geo:()=>new U(.06,.08,1.8,6),at:[0,.9,0],color:3894874,part:`base`},{geo:()=>new Ki(.12,.9,.02),at:[0,1.9,.4],color:`glow`,part:`leaves`},{geo:()=>new Ki(.12,.9,.02),at:[0,1.9,-.4],color:`glow`,part:`leaves`}]};function T2(e){e.group.add(e.moving);for(let t of w2[e.data.kind]){let n=t.color===`glow`?e.glow:K({color:t.color}),r=new H(t.geo(),n);r.position.set(...t.at),t.part===`base`?e.group.add(r):t.part===`moving`?e.moving.add(r):t.part===`cap`?(e.cap||(e.cap=new B,e.cap.position.set(0,.6,0),e.moving.add(e.cap)),e.cap.add(r)):(e.leaves||(e.leaves=new B,e.leaves.position.set(0,0,0),e.moving.add(e.leaves)),e.leaves.add(r))}}var E2=class{planet;group=new B;ground;terrain;props;finds;deposits;cave;creatures;reactive;puzzles;modules=null;scatter;weg=null;waerme=null;bubbles=null;walk;rim;built=!1;sea=null;setTide(e){if(this.seaBase===null)return;let t=this.walk.radius,n=this.seaBase+e;this.sea&&this.sea.scale.setScalar((t+n)/(t+this.seaBase)),this.water&&(this.water.uWaterR.value=t+n),this.walk.seaLevel=n}water;seaBase;moving=[];constructor(e,t,n,r=!0){this.planet=e;let i=e;this.ground=wf(i,t);let a=K({vertexColors:!0,fog:!i.airless},{rim:!1});if(Mh(a),this.water=Yh(i),this.seaBase=i.seaLevel,this.water&&tg(a,this.water),this.terrain=new Ay({radius:i.radius,height:this.ground.height,color:iy(i)},a,r?py(i,t):null),this.group.add(this.terrain.group),i.seaLevel!==null){let e=K({color:i.sky.sea,transparent:!0,opacity:.88,side:2});this.water&&ng(e,this.water),this.sea=new H(new W(i.radius+i.seaLevel,384,192),e),this.sea.receiveShadow=!0,this.group.add(this.sea)}this.finds=new m2(i,this.ground,n,t),this.group.add(this.finds.group),this.puzzles=new b2(i,this.ground,t),this.group.add(this.puzzles.group),this.deposits=new Z_(i,this.ground,[...kd,...Ad],t),this.group.add(this.deposits.group);let o=jd.find(e=>e.body===i.id);this.cave=o?new Gy(i,this.ground,o,t):null,this.cave&&this.group.add(this.cave.group);let s=this.cave?.entrance;this.reactive=new C2(i,this.ground,[...Ry,...zy,...By],t,s?{pos:s,dir:s.clone().normalize()}:null),this.group.add(this.reactive.group),this.creatures=new Yy(i,this.ground,[...Vy,...Hy,...Uy],t),this.group.add(this.creatures.group);let c=e=>this.finds.blocks(e);this.props=G0(i,this.ground,t,c),this.group.add(this.props.group),this.scatter=i.airless?null:new Zv(i,this.ground,t,c,this.terrain.scan,this.cave?this.cave.entrance.clone().normalize():null),this.scatter&&this.group.add(this.scatter.group),i.id===Fy.body&&i.seaLevel!==null&&(this.bubbles=new Ly(i,this.ground,t),this.group.add(this.bubbles.group)),i.id===O1.body&&(this.waerme=new Py(i,this.ground,t,O1.vents,O1.reach),this.group.add(this.waerme.group));let l=Od.find(e=>e.id===D1.to);if(this.cave&&l&&i.id===D1.body){let e=this.cave.entrance.clone().normalize();this.weg=new Ny(this.ground.height,i.radius,jy({x:e.x,y:e.y,z:e.z},l.dir,D1.stones)),this.group.add(this.weg.group)}this.rim=!i.airless&&!i.sky.air?new Ng(i.radius,new V(i.sky.zenith).lerp(new V(i.sky.horizon),.4).getHex()):null,this.rim&&this.group.add(this.rim.mesh),this.walk={radius:i.radius,g:i.g,seaLevel:i.seaLevel,height:this.ground.height,colliders:[...this.props.colliders,...this.finds.colliders,...this.cave?.colliders??[]],shells:this.cave?.shells??[]}}async prebuild(e){this.scatter?.prebuild(e),this.refreshColliders(),await this.terrain.prebuild(e),this.walk.colliders=[...this.fixedColliders],this.built=!0}update(e,t=1){this.terrain.update(e,(this.terrain.inWorkers?2:4)*t),this.scatter?.update(e,3*t)&&this.refreshColliders(),this.bubbles?.update()}placeWater(){this.water&&this.group.getWorldPosition(this.water.uWaterCentre.value)}setMoving(e){this.moving=e,this.refreshColliders()}setModules(e){this.modules?.dispose(),this.modules=e.length?new _2(this.planet,this.ground,e):null,this.modules&&this.group.add(this.modules.group),this.refreshColliders()}get fixedColliders(){return[...this.props.colliders,...this.finds.colliders,...this.scatter?.colliders??[],...this.cave?.colliders??[],...this.modules?.colliders??[],...this.puzzles.colliders]}refreshColliders(){this.walk.colliders=[...this.fixedColliders,...this.moving]}dispose(){this.terrain.dispose(),this.sea?.geometry.dispose(),K0(this.props),this.finds.dispose(),this.deposits.dispose(),this.cave?.dispose(),this.reactive.dispose(),this.creatures.dispose(),this.scatter?.dispose(),this.modules?.dispose(),this.puzzles.dispose(),this.rim?.dispose(),this.group.removeFromParent()}},D2=new URLSearchParams(location.search),O2=D2.has(`autostart`),k2=D2.has(`autowalk`),A2=D2.get(`terrain`)!==`main`,j2=D2.get(`morph`)!==`off`,M2=D2.has(`ship`),N2=9,P2=1/120,F2=`0.1.63 · 383d499+ · 2026-12-15`,I2=new Ku({antialias:!0,powerPreference:`high-performance`,logarithmicDepthBuffer:!0});I2.setPixelRatio(Math.min(devicePixelRatio,q1[Z1().graphics].pixels)),I2.setSize(innerWidth,innerHeight),I2.outputColorSpace=Re,I2.shadowMap.enabled=!0,I2.shadowMap.type=1,document.body.prepend(I2.domElement);var L2=new Sn,R2=new ms(70,innerWidth/innerHeight,.1,2e5);L2.add(R2);var z2=new B;L2.add(z2);var B2=$d.sky;L2.background=new V(0);var V2=new xn(B2.horizon,B2.fogNear,B2.fogFar);L2.fog=V2;var H2=new ns(B2.zenith,7035461,kf.ambient),U2=new V(0xfff1dc),W2=new V(B2.zenith),G2=new V(4873362),K2=new V,q2=new z,J2=new V,Y2=new V(4172205),X2=new V(667477),Z2=new V(0x9fe0e4),Q2=null,$2=null;L2.add(H2);var e4=new _s(0xfff1dc,kf.sun);Rh(e4,q1[Z1().graphics].shadow),L2.add(e4,e4.target),addEventListener(`resize`,()=>{R2.aspect=innerWidth/innerHeight,R2.updateProjectionMatrix(),I2.setSize(innerWidth,innerHeight)});var t4=Ed.find(e=>e.kind===`start`),n4=Ed.find(e=>e.id===`stele-1`),r4=new z(t4.dir.x,t4.dir.y,t4.dir.z).normalize(),i4=new z(n4.dir.x,n4.dir.y,n4.dir.z).sub(r4);i4.addScaledVector(r4,-i4.dot(r4)).normalize();var a4=new z().crossVectors(i4,r4),o4=t4,s4=r4.clone().multiplyScalar(.75).addScaledVector(i4,.45).addScaledVector(a4,-.5).normalize(),c4=lg(of,s4,a4),l4=new t0(of,r4,a4,s4);D2.has(`uhr`)&&l4.setHour(Number(D2.get(`uhr`)));var u4=l4.sunDir.clone(),d4=0,f4,p4=new y1,Y,m4,h4=of.bodies.find(e=>e.id===`pip`),g4=h4,_4=0,v4=60,y4=0,b4=new z,x4=.7,X,Z,Q,$=M2,S4=null,C4=!1,w4=new Map,T4=6e5,E4=15e5,D4=()=>[Y,m4,...w4.values()];function O4(e,t){return e===m4?(dg(g4,c4,d4,t.pos),ug(g4,c4,d4,t.vel)):e===Y?(t.pos.set(0,0,0),t.vel.set(0,0,0)):f4.farState(e.planet.id,d4,t.pos,t.vel),t}var k4={pos:new z,vel:new z},A4={pos:new z,vel:new z};function j4(e,t){return t.copy(O4(e,k4).pos).sub(O4(X,A4).pos)}function M4(e){if(e===X)return;let t=O4(X,{pos:new z,vel:new z}),n=O4(e,{pos:new z,vel:new z});$1(Q.pos,Q.vel,t,n),$1(Z.pos,Z.vel,t,n),$1(zb,null,t,n),Q.auto=null,Q.landing=!1,X.setMoving([]),p3.reset(),v6.clear(),X=e}function N4(){let e=Y.planet.seaLevel;if(e===null)return null;let t=Y.planet.radius,n=new z().crossVectors(r4,a4),r=new z,i=new z,a=new z;for(let o=0;o<16;o++){let s=o/16*Math.PI*2;for(let o=10;o<=600;o+=5)if(r.copy(r4).addScaledVector(a4,Math.cos(s)*o/t).addScaledVector(n,Math.sin(s)*o/t).normalize(),Y.walk.height(r)<e+.5)return i.copy(r4).addScaledVector(a4,Math.cos(s)*(o-25)/t).addScaledVector(n,Math.sin(s)*(o-25)/t).normalize(),a.copy(r).sub(i),op(Y.walk,i,a)}return null}function P4(e){let t=new z(e.dir.x,e.dir.y,e.dir.z).normalize(),n=B0(t);n.addScaledVector(t,-n.dot(t)).normalize();let r=e===t4?i4.clone():n.clone();return{up:t,aim:n,facing:r,sideward:new z().crossVectors(r,t)}}function F4(e){let{up:t,facing:n,sideward:r}=P4(e),i=X.planet.radius,a=t.clone().addScaledVector(r,7/i).addScaledVector(n,-14/i).normalize();Z=(D2.has(`ufer`)&&e===t4?N4():null)??op(X.walk,a,n)}function I4(e){let{up:t,aim:n}=P4(e);Q=gm(t3(),t,n),V4=0,c3.root.visible=!0}function L4(){return af.find(e=>e.body===X.planet.id)??t4}async function R4(e){if(e.body===`mira`)return Y;if(e.body===`pip`)return m4;if(!w4.has(e.body)&&X4.some(t=>t.id===e.body)){let t=new z;f4.farState(e.body,d4,t,new z),await a3(e.body,t.addScaledVector(new z(e.dir.x,e.dir.y,e.dir.z),tf[e.body].radius+2))}return w4.get(e.body)??null}async function z4(e,t=!0){let n=await R4(e);if(!n)return!1;t&&(o4=e),M4(n),I4(e),F4(e),u3.reset();let r=$?im(Q,0,Bp,0,new z):dp(Z,new z);return await n.prebuild(r),o4===e&&(C4=!0),!0}var B4=null,V4=0,H4=0;function U4(){B4?.dispose(),B4=new bh(im(Q,0,Bp,0,new z),Q.vel,X.walk),z2.add(B4.root),Q.vel.set(0,0,0),c3.root.visible=!1,d3.explode(y8),V4=4,H4=1}var W4=document.getElementById(`fade`),G4=document.getElementById(`drown`),K4=!1,q4=0;async function J4(){if(K4)return;K4=!0,C4=!1,h3=null,W4.classList.add(`on`),await new Promise(e=>setTimeout(e,350)),S4=null,p3.reset(),B4?.dispose(),B4=null,H4=0;let e=p4.all.find(e=>e.id===`habitat`&&e.body===X.planet.id),t=e?W3(e,X.planet.radius):o4;await z4(t,!e)||await z4(t4),W4.classList.remove(`on`),K4=!1,Mb(`Notruf: zurück bei ${t.name}`)}var Y4=null,X4=of.bodies.filter(e=>e.parent===`sun`),Z4=7323507;function Q4(){let e=Y.planet.radius/Y.planet.refRadius,t=Y.planet.sky.top*e,n=O4(X,{pos:new z,vel:new z}),r=e=>(e.pos.sub(n.pos),e.vel.sub(n.vel),e),i=r(O4(Y,{pos:new z,vel:new z})),a=r(O4(m4,{pos:new z,vel:new z})),o=[{id:`mira`,name:`Mira`,kind:`planet`,radius:Y.planet.radius,pos:i.pos,vel:i.vel,stop:Y.planet.radius+t+nf.spaceClear,landable:!0},{id:`pip`,name:`Pip`,kind:`moon`,radius:m4.planet.radius,pos:a.pos,vel:a.vel,stop:m4.planet.radius+nf.spaceClear*2,landable:!0}];for(let e of X4){let t={pos:new z,vel:new z};if(!f4.farState(e.id,d4,t.pos,t.vel))continue;r(t);let n=tf[e.id];o.push({id:e.id,name:e.name,kind:`planet`,radius:e.radius,pos:t.pos,vel:t.vel,stop:e.radius+(n.airless?0:n.sky.top)+nf.spaceClear,landable:!0})}return o}function $4(e=Q4()){let t=Y.planet.radius/Y.planet.refRadius,n=Y.planet.sky.top*t;return{ceiling:X===Y?n:X.planet.airless?nf.spaceClear:X.planet.sky.top*(X.planet.radius/X.planet.refRadius),targets:e.map(e=>({id:e.id,name:e.name,pos:e.pos,stop:e.stop,vel:e.vel})),selected:Y4,drift:l0(e,Q.pos,new z)??void 0}}function e3(e){for(let t of e){if(t.landable)continue;let e=Vb.subVectors(Q.pos,t.pos),n=e.length(),r=t.radius*1.6;if(n>=r||n<1e-6)continue;e.divideScalar(n),Q.pos.copy(t.pos).addScaledVector(e,r);let i=Q.vel.clone().sub(t.vel).dot(e);i<0&&Q.vel.addScaledVector(e,-i)}}function t3(){return{...X.walk,colliders:X.fixedColliders}}async function n3(e){let t=!Y||X===Y,n=Z&&t?Z.pos.clone().normalize():null,r=Z?.fwd.clone(),i=Q&&t?{dir:Q.pos.clone().normalize(),fwd:new z(0,0,1).applyQuaternion(Q.q)}:null;C4=!1,S4=null,p3.reset(),v6.clear(),Y?.dispose();let a=Y=new E2({...$d,radius:e},Ed,Od,A2);x3(Y),Y.setModules(p4.on(`mira`)),D3(),Y.terrain.morphing=j2,z2.add(Y.group),Q2?.mesh.removeFromParent(),Q2=d8(),$2?.dispose(),$2=Y.planet.seaLevel===null?null:new cg(Y.planet.radius,Y.planet.seaLevel,Y.ground.height),$2&&Y.group.add($2.mesh),t&&(X=Y),f4?.dispose(),f4=new Rg(of,Y.planet,c4,s4),f4.setSpin(l4.spin),L2.add(f4.group),z2.add(f4.rim),g4={...h4,orbit:h4.orbit*(e/$d.refRadius)},m4||(m4=new E2(ef,rf.pip??[],[],A2),m4.terrain.morphing=j2,z2.add(m4.group)),t&&(n?Z=op(Y.walk,n,r):F4(o4.body===`mira`?o4:t4),i?Q=gm(t3(),i.dir,i.fwd):I4(o4.body===`mira`?o4:t4),u3.reset());let o=$?im(Q,0,Bp,0,new z):dp(Z,new z),s=X===Y?m4:Y;await Promise.all([X.prebuild(o),s.prebuild(o.clone().sub(j4(s,new z)))]),a===Y&&(r3(),await s3(),a===Y&&(C4=!0))}function r3(){for(let e of D4())j4(e,e.group.position);f4.rim.position.copy(Y.group.position)}var i3=new Set;async function a3(e,t){i3.add(e);let n=new E2(tf[e],rf[e]??[],Qd[e]??[],A2);n.terrain.morphing=j2,n.setModules(p4.on(e)),n.group.visible=!1,z2.add(n.group),w4.set(e,n);let r=O4(n,{pos:new z,vel:new z});await n.prebuild(t.clone().sub(r.pos)),i3.delete(e)}function o3(){let e=O4(X,k4).pos.add(zb),t={pos:new z,vel:new z};for(let n of X4){if(!f4.farState(n.id,d4,t.pos,t.vel))continue;let r=t.pos.distanceTo(e),i=w4.get(n.id);!i&&r<T4&&!i3.has(n.id)?a3(n.id,e):i&&i.built&&r>E4&&i!==X&&(i.dispose(),w4.delete(n.id))}}async function s3(){await I2.compileAsync(L2,R2);let e=[],t=t=>e.push([t,t.visible,t.frustumCulled]),n=new Set,r=new Set;L2.traverse(e=>{let i=e.material;if(!i)return;t(e),e.visible=!1;let a=(Array.isArray(i)?i:[i]).map(e=>e.uuid).join()+(e.isInstancedMesh?`i`:``);n.has(a)||(n.add(a),r.add(e))});let i=[];for(let e of r){let n=e;n.isInstancedMesh&&n.count===0&&(n.count=1,i.push(n)),e.visible=!0,e.frustumCulled=!1;for(let n=e.parent;n;n=n.parent)n.visible||(t(n),n.visible=!0)}I2.render(L2,R2);for(let e of i)e.count=0;for(let t=e.length-1;t>=0;t--){let[n,r,i]=e[t];n.visible=r,n.frustumCulled=i}}var c3=new ch;z2.add(c3.root);var l3=new wh;z2.add(l3.mesh);var u3=new Wm,d3=new sd,f3=ld(),p3=new K1(f3,()=>X.finds.visibleTargets()),m3=new $g(f3),h3=null,g3=Zg(location.hash);g_().then(e=>{e&&m3.restore(e),D3()});var _3=new j1,v3=0;m3.onChange=()=>{m3.openQuestions().length!==v3&&(v3=m3.openQuestions().length,_3.reset(performance.now())),h3||__(m3.snapshot())};var y3=new M_;b_().then(e=>e&&y3.restore(e)),y3.onChange=()=>{h3||x_(y3.snapshot()),Y3.open&&Y3.render(),J3.open&&J3.render()};var b3={};C_().then(e=>{e&&(b3=e.ready??{},Y&&Y.deposits.restoreReady(b3,Date.now()))});function x3(e){e.deposits.restoreReady(b3,Date.now()),e.deposits.onMined=()=>{h3||(b3=e.deposits.readyTimes(Date.now()),w_({saveVersion:1,ready:b3}))}}var S3=new R_;S3.known=e=>m3.knows(e);function C3(){p3.range=S3.has(`scanner-reichweite`)?G1.range*1.5:G1.range}T_().then(e=>{e&&(S3.restore(e),C3())}),S3.onChange=()=>{C3(),h3||E_(S3.snapshot())};var w3=new i1,T3=null;function E3(){if(!$||!A3(X).length)return``;let e=Math.round((T3?.loud??0)*5);return`<div class="dim">Empfänger · Frequenz ${w3.dial.toFixed(0)} · Signal ${`▮`.repeat(e)}${`▯`.repeat(5-e)}</div>`}function D3(){for(let e of[Y,m4,...w4.values()])for(let t of e?.finds.signals??[])m3.knows(t.entry)&&e.finds.reveal(t.id);for(let e of L_)S3.has(e)&&k3(e)}function O3(){let e=X;s1.reihe.forEach((t,n)=>setTimeout(()=>{X===e&&!S3.has(s1.milestone)&&e.puzzles.ring(t)},n*s1.echo*1e3))}function k3(e){for(let t of[Y,m4,...w4.values()])for(let n of t?.finds.gatedBy(e)??[])t.finds.reveal(n)}var A3=e=>e.finds.signals.filter(t=>e.finds.isHidden(t.id)&&(!t.needs||S3.has(t.needs))),j3=!1,M3=!1,N3=!1,P3=!1,F3=new E1(s1.reihe,s1.window),I3=!1;function L3(e){X.puzzles.ring(e);let t=F3.ring(e);if(t===`fertig`){S3.unlock(s1.milestone),X.puzzles.solve();let e=new z;for(let t of X.puzzles.crystals)e.add(t.spot.dir);m3.learn(s1.id,{place:Xg(X.planet.id,e.normalize()),date:new Date().toISOString().slice(0,10)}),k3(s1.milestone),Mb(s1.geloest,`found`,6e3),d3.tone(`insight`)}else t===`falsch`?(d3.tone(`warn`),I3||(I3=!0,Mb(s1.hinweis,`info`,7e3))):d3.tone(`info`)}function R3(){y3.setExtraSlots(v1(p4.all));for(let e of[Y,m4,...w4.values()])e?.setModules(p4.on(e.planet.id))}p4.onChange=()=>{R3(),h3||O_(p4.snapshot())},D_().then(e=>{e&&p4.restore(e),R3()});var z3=new Wd,B3=0;z3.onChange=()=>{B3||=performance.now()+2e3},k_().then(e=>{z3.restore(e);for(let e of Object.keys(b3))z3.find(e)});function V3(e,t){return{id:`landeplattform`,name:$_(`landeplattform`).name,body:e.body,kind:`start`,dir:d1(e.dir,t),flatRadius:10,blend:20}}var H3=!1;async function U3(){let e=p4.all.find(e=>e.id===`landeplattform`);if(!e||H3||K4)return;b6.toggle(!1),H3=!0,C4=!1,h3=null,W4.classList.add(`on`),await new Promise(e=>setTimeout(e,350)),S4=null,p3.reset(),B4?.dispose(),B4=null,H4=0;let t=await z4(V3(e,tf[e.body].radius),!1);t||Mb(`Die Landeplattform ist nicht erreichbar`),C4=!0,W4.classList.remove(`on`),H3=!1,t&&Mb(`${$_(`landeplattform`).name}: angekommen`,`found`)}function W3(e,t){return{id:`habitat`,name:$_(`habitat`).name,body:e.body,kind:`start`,dir:d1(e.dir,t),flatRadius:10,blend:20}}var G3=e=>{let t=e.length();return{x:e.x/t,y:e.y/t,z:e.z/t}};function K3(){let e=Q_.find(e=>S3.has(e.id)&&!p4.has(e.id));if(!e)return Mb(`Kein Modul bereit: Baupläne gibt es an der Forschungsstation im Schiff`);if($)return Mb(`Module stellt man zu Fuß auf den Boden`);let t=G3(Z.pos.clone().addScaledVector(Z.fwd,6)),n=X.planet.radius;if(e.id===`landeplattform`&&X.planet.id!==`glas`)return Mb(`Die Landeplattform steht auf Glas`);if(!u1(e=>X.walk.height(e),t,n,X.planet.seaLevel))return Mb(`Hier ist der Boden zu steil oder nass für ein Modul`);if(!f1(p4.all,X.planet.id,t,n))return Mb(`Hier steht schon ein Modul: ein Stück weiter gehen`);if(e.needs&&!m1(p4.all,{id:e.id,body:X.planet.id,dir:t},n))return Mb(`Das ${e.name} braucht eine Energieanlage in der Nähe`);p4.place(e.id,S3.has(e.id),X.planet.id,t)&&Mb(`${e.name} steht`,`found`)}var q3=!1,J3=new P_(document.body,y3),Y3=new B_(document.body,S3,y3,e=>{let t=I_(e);t&&(S3.build(e,y3)?(Y3.say($_(e)?`${t.name} gebaut. Mit P auf flachem Boden aufstellen.`:`${t.name} gebaut.`),Mb(`${t.name} gebaut`,`found`),Pb(k1.gebaut,`info`,4e3)):Y3.say(`Dafür fehlen noch Mineralien oder Kristalle.`))}),X3=new P1,Z3=new R1(L1.heat.seconds,L1.heat.refill),Q3=new I1(document.body),$3=!1,e6=new R1(L1.cold.seconds,L1.cold.refill),t6=!1,n6=new F1(document.body),r6=-1,i6=e=>X.walk.seaLevel!==null&&X.walk.radius+X.walk.seaLevel-e.length()>1.2;function a6(e){let t=X.planet.seaLevel;if(t===null)return null;let n=X.planet.radius,r=e.clone().normalize(),i=new z().crossVectors(r,Math.abs(r.x)<.9?new z(1,0,0):new z(0,1,0)).normalize(),a=new z().crossVectors(r,i),o=new z,s=null;for(let e=0;e<24;e++){let c=e/24*Math.PI*2;for(let e=10;e<=900&&(!s||e<s.r);e+=10)if(o.copy(r).addScaledVector(i,Math.cos(c)*e/n).addScaledVector(a,Math.sin(c)*e/n).normalize(),X.walk.height(o)>=t+.5){s={r:e,a:c};break}}if(!s)return null;let c=s.r+3,l=r.clone().addScaledVector(i,Math.cos(s.a)*c/n).addScaledVector(a,Math.sin(s.a)*c/n).normalize();return{pos:l,facing:e.clone().sub(l)}}function o6(){let e=a6(Z.pos);return e?(Z=op(X.walk,e.pos,e.facing),!0):!1}async function s6(){if(K4)return;K4=!0,C4=!1,n6.update(!1,0,X3.max),G4.textContent=`Die Luft ist aus`,G4.classList.add(`on`),W4.classList.add(`on`),d3.tone(`warn`),await new Promise(e=>setTimeout(e,1800));let e=o6();X3.air=e?X3.max:X3.max/2,G4.textContent=e?`Am Ufer wieder aufgewacht`:`Kein Ufer in der Nähe: Sie schwimmen weiter`,await new Promise(e=>setTimeout(e,1400)),G4.classList.remove(`on`),W4.classList.remove(`on`),await new Promise(e=>setTimeout(e,350)),C4=!0,K4=!1,Mb(e?`Ohne Tauchgerät reicht die Luft nur ${M1.base} s. Tauchgerät I und II verlängern sie`:`Schwimmen Sie zurück zum Ufer`,`info`,4500)}var c6=()=>X.planet.id===L1.storm.planet&&B1(d4,L1.storm.period,L1.storm.lasts),l6=0,u6=!1;async function d6(e=`heat`){K4||(K4=!0,C4=!1,G4.textContent=e===`cold`?`Die Kälte ist zu viel`:`Die Hitze ist zu viel`,G4.classList.add(`on`),W4.classList.add(`on`),d3.tone(`warn`),await new Promise(e=>setTimeout(e,1800)),G4.classList.remove(`on`),e===`cold`?(e6.reset(),t6=!1):(Z3.reset(),$3=!1),K4=!1,await J4(),Mb(e===`cold`?`Die Kälte hat Sie zurück zu ${o4.name} gebracht. Das Heizsystem hält sie fern`:`Die Hitze hat Sie zurück zu ${o4.name} gebracht. Hitzeschutz I hält sie fern`,`info`,4500))}var f6=e=>{Mb(`Eine Pflanze dreht ihre Blätter, als zeige sie auf etwas im Gelände`,`found`,4e3)},p6=k1.triebwerk;function m6(e){let t=U_[e];y3.add(e,t),Mb(`+${t} ${Zd(e).name} · ${y3.count(e)} im Inventar`,`found`),y3.room(e)===0&&Pb(k1.inventarVoll,`info`,4e3)}var h6=()=>[y3.hasTool()?`Werkzeug`:null,...Xd.map(e=>`${e.plural} ${y3.count(e.id)}`)].filter(Boolean).join(` · `),g6=()=>{let e=Math.round(Z.fuel/Uf.jetFuel*5);return`${`▮`.repeat(e)}${`▯`.repeat(5-e)}`},_6=new h0(document.body,m3,{export:()=>{let e=URL.createObjectURL(new Blob([JSON.stringify(m3.snapshot(),null,2)],{type:`application/json`})),t=document.createElement(`a`);t.href=e,t.download=`frontier-codex.json`,t.click(),setTimeout(()=>URL.revokeObjectURL(e),1e3)},import:e=>{if(h3)return`Im Betrachter-Modus wird nichts eingelesen.`;let t=e;return typeof t?.saveVersion==`number`&&t.saveVersion<=2&&(Array.isArray(t.entries)||Array.isArray(t.known))?(m3.reset(),m3.restore(t),D3(),m3.onChange(),`Codex eingelesen: ${m3.known.length} Einträge.`):`Diese Datei ist kein Codex dieses Spiels.`}}),v6=new M0(document.body),y6=new N0(document.body),b6=new L0(document.body,c4),x6=new Bd(document.body),S6=()=>b6.open||x6.open;function C6(){let e=Jd(X.planet,rf[X.planet.id]??[]);return e?{up:e.up,east:e.east,north:e.north}:null}var w6=new z,T6=new z;function E6(e,t){let n=w6.copy(e).normalize();return T6.crossVectors(t,n).normalize(),new z().copy(e).addScaledVector(t,.7).addScaledVector(n,-.25).addScaledVector(T6,.3)}var D6={mineral:`#9bd3ff`,bio:`#7fff9a`,kristall:`#ff9af0`},O6=null;function k6(e){let t=`${X.planet.id}:${X.planet.radius}`;return O6&&O6.key===t||(O6={key:t,f:C6()}),O6.f?Md(O6.f,A6.copy(e).normalize(),X.planet.radius):null}var A6=new z;function j6(e){if(!$)return G1.range;let t=A6.copy(e).normalize(),n=e.length()-X.planet.radius-X.ground.height(t);return G1.range+Math.max(0,Math.min(240,n))}var M6=0;function N6(e){if(M6-=e,M6>0||h3)return;M6=.25;let t=$?Q.pos:Z.pos;if(t.length()-X.planet.radius>800)return;let n=k6(t);n&&z3.see(X.planet.id,n.x,n.y,j6(t))}var P6=[`Norden`,`Nordosten`,`Osten`,`Südosten`,`Süden`,`Südwesten`,`Westen`,`Nordwesten`];function F6(e){let t=X.planet.id,n=X.planet.radius,r=[];for(let i of rf[t]??[]){let a=Md(e,new z(i.dir.x,i.dir.y,i.dir.z).normalize(),n);(i.kind===`start`||z3.hasSeen(t,a.x,a.y))&&r.push({kind:i.kind===`start`?`start`:`site`,name:i.name,at:a,color:i.kind===`start`?`#ffd166`:`#e8f7ff`})}for(let e of[...kd,...Ad].filter(e=>e.body===t&&z3.knows(e.id)))r.push({kind:`deposit`,name:Zd(e.resource).name,at:{x:e.east,y:e.north},color:D6[e.resource]??`#9bd3ff`});for(let e of t===`mira`?jd:[])z3.hasSeen(t,e.east,e.north)&&r.push({kind:`cave`,name:`Höhle`,at:{x:e.east,y:e.north},color:`#c08a5a`});for(let i of[...Od,...Qd[t]??[]])i.body===t&&m3.knows(i.entry)&&r.push({kind:`find`,name:m3.title(i.entry),at:Md(e,new z(i.dir.x,i.dir.y,i.dir.z).normalize(),n),color:`#ff9ad5`});let i=Md(e,($?Q.pos:Z.pos).clone().normalize(),n),a=$?null:{x:Z.fwd.dot(e.east),y:Z.fwd.dot(e.north)};return{key:`${t}:${n}`,half:Vd.half,seaLevel:X.planet.seaLevel??-1e9,height:t=>X.ground.height(Nd(e,t,n)),marks:r,player:{at:i,look:a},fog:{side:Wd.side,seen:(e,n)=>z3.cellSeen(t,e,n)}}}var I6=new Map([...kd,...Ad].map(e=>[e.id,Zd(e.resource).name])),L6=new Map([...Od,...Object.values(Qd).flat()].map(e=>[e.id,e.entry]));function R6(e){let t=I6.get(e);if(t)return{text:`${t} · B abbauen`,known:!0};if(e.startsWith(`tier:`)){let t=X.creatures.list.find(t=>t.data.id===e.slice(5));return{text:t?`Tier · ${Gd[t.data.kind]}`:`Tier`,known:!0}}if(e.startsWith(`pflanze:`)){let t=X.reactive.list.find(t=>t.data.id===e.slice(8));return{text:t?`Pflanze · ${Kd[t.data.kind]}`:`Pflanze`,known:!0}}let n=m3.entry(L6.get(e)??``);return n?m3.knows(n.id)?{text:m3.title(n.id),known:!0}:{text:`Unbekannt · ${Td[n.category]} · E analysieren`,known:!1}:{text:`Unbekannt`,known:!1}}f3.on(`scan:pulse`,({origin:e})=>{if(d3.pulse(),X.reactive.ping(e,$),X.planet.id===s1.body&&!S3.has(s1.milestone)){let t=X.puzzles.nearCrystal(e);t===null?X.puzzles.crystals.some(t=>t.spot.pos.distanceTo(e)<s1.echoReach)&&O3():L3(t)}let t=h3?null:k6(e);t&&z3.see(X.planet.id,t.x,t.y,p3.range);let n=!$&&_1(p4.all,X.planet.id,G3(e),X.planet.radius);if((S3.has(`maschine`)||n)&&t){let r=n?500:400,i=null;for(let n of X.deposits.list){let a=n.pos.distanceTo(e);if(a<=p3.range||a>r||z3.knows(n.data.id)||i&&i.d<a)continue;let o=k6(n.pos);o&&(i={name:Zd(n.data.resource).name,d:a,x:o.x-t.x,y:o.y-t.y})}if(i){let e=Math.round(Math.atan2(i.x,i.y)/(Math.PI/4)+8)%8;Mb(`${n?`Die Scannerstation hört`:`Die Maschine hört`} ${i.name} im ${P6[e]}`,`info`,3500)}}}),f3.on(`scan:ring`,({origin:e,from:t,to:n})=>{let r=performance.now()/1e3,i=r=>{let i=r.distanceTo(e);return i>=t&&i<n};for(let e of X.deposits.list)i(e.pos)&&(v6.mark(e.data.id,e.pos,r),d3.chime([523.3],.35,.8),h3||z3.find(e.data.id));for(let e of X.creatures.list)i(e.pos)&&v6.mark(`tier:${e.data.id}`,e.pos,r);for(let e of X.reactive.list)i(e.spot.pos)&&v6.mark(`pflanze:${e.data.id}`,e.spot.pos,r)}),f3.on(`scan:hit`,({target:e,dist:t})=>{X.finds.flash(e),v6.mark(e.find,e.pos,performance.now()/1e3);let n=1-.6*t/p3.range;e.shape===`stele`?d3.chime([110,165,220],n,2.4):e.shape===`marker`?d3.chime([220,277.2,329.6,440],n*1.2,3.2):d3.chime([440*2**e.voice],n*(.25+.75*e.voice),1.1)}),f3.on(`codex:entry`,({entry:e})=>{_3.reset(performance.now()),Pb(`Neu im Codex: ${e.name} · TAB`,`found`),_6.open&&_6.render()}),f3.on(`codex:insight`,({insight:e})=>{_3.reset(performance.now()),Pb(`Erkenntnis: ${e.title} · TAB`,`insight`,4500),X.finds.celebrate(),_6.open&&_6.render()});var z6=Z1();n3(O2?$d.radius:z6.radius);var B6=new Hf;z2.add(B6.root);var V6=new Np,H6=D2.get(`view`);(H6===`first`||H6===`second`)&&(V6.view=H6);var U6=new Cd(z6.keys),W6=new ud(I2.domElement,U6),G6=document.getElementById(`start`),K6=document.getElementById(`hud`);document.getElementById(`version`).textContent=F2,document.getElementById(`start-version`).textContent=`Version ${F2} · Generator v6`;var q6={sensitivity:.0022},J6=O2,Y6=O2;G6.classList.toggle(`hidden`,J6),K6.classList.toggle(`hidden`,!J6);var X6=document.getElementById(`settings`),Z6=e=>document.getElementById(e),Q6=Z6(`opt-sound`),$6=Z6(`opt-music`),eb=Z6(`vol-sound`),tb=Z6(`vol-music`),nb=Z6(`vol-sound-out`),rb=Z6(`vol-music-out`),ib=Z6(`opt-fps`),ab=Z6(`opt-horizon`),ob=Z6(`opt-radius`),sb=Z6(`opt-graphics`),cb=document.getElementById(`fps`);for(let e of J1)ob.add(new Option(`${(e/1e3).toLocaleString(`de-DE`)} km${e===$d.radius?` (GDD)`:``}`,String(e)));function lb(){let e=q1[z6.graphics];I2.setPixelRatio(Math.min(devicePixelRatio,e.pixels)),I2.setSize(innerWidth,innerHeight),zh(e4,e.shadow)}function ub(){Q6.checked=z6.sound,$6.checked=z6.music,eb.value=String(Math.round(z6.soundVolume*100)),tb.value=String(Math.round(z6.musicVolume*100)),nb.textContent=`${eb.value} %`,rb.textContent=`${tb.value} %`,eb.disabled=!z6.sound,tb.disabled=!z6.music,ib.checked=z6.fps,ab.checked=z6.horizon,ob.value=String(Y?.planet.radius??z6.radius),sb.value=z6.graphics,cb.classList.toggle(`hidden`,!z6.fps),d3.configure(z6.sound,z6.music,z6.soundVolume,z6.musicVolume)}function db(){Q1(z6),ub()}sb.addEventListener(`change`,()=>{z6.graphics=sb.value,lb(),db()}),X6.addEventListener(`click`,e=>e.stopPropagation()),X6.addEventListener(`pointerdown`,()=>d3.init()),Q6.addEventListener(`change`,()=>{z6.sound=Q6.checked,db()}),$6.addEventListener(`change`,()=>{z6.music=$6.checked,db()}),eb.addEventListener(`input`,()=>{z6.soundVolume=Number(eb.value)/100,db()}),tb.addEventListener(`input`,()=>{z6.musicVolume=Number(tb.value)/100,db()}),ib.addEventListener(`change`,()=>{z6.fps=ib.checked,db()}),ab.addEventListener(`change`,()=>{z6.horizon=ab.checked,db()}),ob.addEventListener(`change`,()=>{z6.radius=Number(ob.value),n3(z6.radius),db()}),ub(),a_(),new o_(Z6(`keys`),U6,()=>{z6.keys=U6.changed(),Q1(z6),t_(U6)}),t_(U6);for(let e of G6.querySelectorAll(`a`))e.addEventListener(`click`,e=>e.stopPropagation());var fb=new Map(Object.values(tf).map(e=>[e.id,e.name])),pb=Z6(`spots`),mb=Z6(`start-where`),hb=new Map;for(let e of Object.keys(tf)){let t=af.filter(t=>t.body===e);if(!t.length)continue;let n=document.createElement(`h3`);n.textContent=fb.get(e)??e;let r=document.createElement(`div`);r.className=`row`;for(let e of t){let t=document.createElement(`button`);t.type=`button`,t.className=`btn spot`,t.textContent=e.name,t.addEventListener(`click`,()=>void _b(e)),r.append(t),hb.set(e,t)}pb.append(n,r)}pb.addEventListener(`click`,e=>e.stopPropagation());var gb=!1;async function _b(e){if(!gb){gb=!0;try{await z4(e)&&vb()}finally{gb=!1}}}function vb(){for(let[e,t]of hb)t.classList.toggle(`on`,e===o4),t.setAttribute(`aria-pressed`,String(e===o4));mb.textContent=`Startort: ${o4.name} · ${fb.get(o4.body)??o4.body}`}vb(),G6.addEventListener(`click`,()=>{d3.init(),I2.domElement.requestPointerLock()?.catch?.(()=>void 0)});var yb=`frontier.begonnen`;function bb(){try{if(localStorage.getItem(yb))return;localStorage.setItem(yb,`1`)}catch{return}Pb(k1.begruessung,`info`,6e3),Pb(k1.steuerung,`info`,7e3)}document.getElementById(`new-game`).addEventListener(`click`,async e=>{if(e.stopPropagation(),confirm(`Den Spielstand löschen und neu beginnen? Codex, Inventar und Forschung gehen verloren.`)){await S_();try{localStorage.removeItem(yb)}catch{}location.reload()}}),I2.domElement.addEventListener(`click`,()=>{d3.init(),document.pointerLockElement||I2.domElement.requestPointerLock()?.catch?.(()=>void 0)}),document.addEventListener(`pointerlockchange`,()=>{let e=document.pointerLockElement===I2.domElement;J6=e||O2,e&&(Y6||bb(),Y6=!0,document.activeElement?.blur?.()),d3.setPaused(!J6),J6||(_6.toggle(!1),b6.toggle(!1),x6.toggle(!1)),G6.classList.toggle(`hidden`,J6),J6&&r_(),K6.classList.toggle(`hidden`,!J6),document.getElementById(`start-go`).textContent=Y6?`Pausiert · klicken zum Weiterspielen`:`Klicken zum Starten`});var xb=new g0(document.body);xb.slider({label:`Gehen m/s`,get:()=>Uf.walk,set:e=>Uf.walk=e,min:1,max:10,step:.5}),xb.slider({label:`Rennen m/s`,get:()=>Uf.run,set:e=>Uf.run=e,min:2,max:20,step:.5}),xb.slider({label:`Sprung m/s`,get:()=>Uf.jump,set:e=>Uf.jump=e,min:1,max:12,step:.1}),xb.slider({label:`Jetpack m/s²`,get:()=>Uf.jetAccel,set:e=>Uf.jetAccel=e,min:0,max:30,step:.5}),xb.slider({label:`Jetpack s`,get:()=>Uf.jetFuel,set:e=>Uf.jetFuel=e,min:.2,max:5,step:.1}),xb.slider({label:`Schwerkraft`,get:()=>X.walk.g,set:e=>X.walk.g=e,min:.5,max:20,step:.5}),xb.slider({label:`Blickhöhe m`,get:()=>Uf.eye,set:e=>Uf.eye=e,min:.5,max:3,step:.05}),xb.slider({label:`Uhrzeit`,get:()=>l4.hours,set:e=>l4.setHour(e),min:0,max:24,step:.25}),xb.slider({label:`Maus`,get:()=>q6.sensitivity*1e3,set:e=>q6.sensitivity=e/1e3,min:.5,max:6,step:.1}),xb.choice({label:`Geomorphing`,options:[{label:`an`,value:1},{label:`aus`,value:0}],get:()=>+!!j2,set:e=>{j2=e>0;for(let e of D4())e.terrain.morphing=j2}}),xb.slider({label:`Schiff max m/s`,get:()=>nf.maxSpeed,set:e=>nf.maxSpeed=e,min:40,max:400,step:10}),xb.slider({label:`Schweben bis m/s`,get:()=>nf.hoverMax,set:e=>nf.hoverMax=e,min:5,max:60,step:1}),xb.slider({label:`Beschleunigung`,get:()=>nf.flightAccel,set:e=>nf.flightAccel=e,min:4,max:60,step:1}),xb.slider({label:`Schweben Beschl.`,get:()=>nf.hoverAccel,set:e=>nf.hoverAccel=e,min:2,max:40,step:1}),xb.slider({label:`Drehrate rad/s`,get:()=>nf.turnRate,set:e=>nf.turnRate=e,min:.3,max:4,step:.1}),xb.slider({label:`Griff 1/s`,get:()=>nf.grip,set:e=>nf.grip=e,min:.3,max:10,step:.1}),xb.slider({label:`Steigen m/s`,get:()=>nf.liftSpeed,set:e=>nf.liftSpeed=e,min:2,max:40,step:1}),xb.slider({label:`Landehang °`,get:()=>nf.landMaxSlope,set:e=>nf.landMaxSlope=e,min:5,max:40,step:1}),xb.slider({label:`Raum max m/s`,get:()=>nf.spaceMax,set:e=>nf.spaceMax=e,min:200,max:5e3,step:100}),xb.slider({label:`Boost ×`,get:()=>nf.boost,set:e=>nf.boost=e,min:1,max:3,step:.1}),xb.slider({label:`Kamera m`,get:()=>u3.dist,set:e=>u3.dist=e,min:10,max:80,step:1}),xb.button(`Zurück zum Startort`,()=>void J4());var Sb=[],Cb=-1;function wb(e){let t=I2.info.programs??[];if(!C4)Cb=t.length;else{for(let n=Math.max(0,Cb);n<t.length;n++){let r=t[n],i={t:+(performance.now()/1e3).toFixed(1),alt:Math.round(e),body:X.planet.id,name:r.name,key:r.cacheKey};Sb.push(i),console.warn(`Neues Programm nach dem Start: ${i.name} (${i.body}, ${i.alt} m)`,i.key)}Cb=t.length}}var Tb=null;Object.assign(window,{frontier:{get walker(){return Z},get ship(){return Q},get inShip(){return $},get around(){return v8()},get body(){return X},get under(){return Jh.value},get fish(){return Q2},get breath(){return X3},get mira(){return Y},sun:u4,get pip(){return m4},get eclipse(){return _4},bodies:()=>Object.fromEntries(D4().map(e=>[e.planet.id,e])),centre:e=>j4(D4().find(t=>t.planet.id===e)??Y,new z),get ready(){return C4},debug:xb,codex:m3,scanner:p3,bus:f3,research:S3,modules:p4,inventory:y3,receiver:w3,day:l4,get time(){return d4},goTo:e=>z4(af.find(t=>t.id===e)),get finds(){return X.finds},nav:()=>Q4(),get target(){return Y4},set target(e){Y4=e},sysMap:b6,planetMap:x6,set drive(e){Tb=e},newPrograms:Sb}});var Eb=document.getElementById(`toast`),Db=document.getElementById(`prompt`),Ob=0,kb=`Notruf? N noch einmal: Schiff und du zurück zur Absturzstelle`,Ab=e=>e<1e3?`${e.toFixed(0)} m/s`:`${(e/1e3).toFixed(e<1e4?2:1)} km/s`,jb={"Pulsantrieb: Ziel wählen (T, Karte M) oder vor die Nase nehmen":`warn`,"Zu schnell für die Landeautomatik (X bremst)":`warn`,Gelandet:`land`,"Zu steil zum Landen":`warn`,"Kein Landeplatz: Wasser":`warn`,"Erst landen (G)":`warn`,"Landeautomatik: kein Landeplatz in der Nähe":`warn`,"Schon gelandet":`warn`,[kb]:`warn`,"Notruf: zurück an der Absturzstelle":`land`};function Mb(e,t,n=2600){e===`Bodenberührung`?d3.thump(.7):e===`Absturz`?U4():d3.tone(t??jb[e]??(e.startsWith(`Zum Landen`)?`warn`:`info`)),Eb.textContent=e,Eb.classList.remove(`off`),Ob=performance.now()+n}var Nb=0;function Pb(e,t,n=3e3){let r=performance.now(),i=Math.max(r,Nb);Nb=i+n*.7,setTimeout(()=>Mb(e,t,n),i-r)}var Fb=new z,Ib=new zt;function Lb(e,t){let n=im(Q,0,Bp,0,new z),r=n.clone().normalize(),i=Q.aim.clone().addScaledVector(r,-Q.aim.dot(r)).normalize().negate();Fb.copy(n).addScaledVector(i,32).addScaledVector(r,12);let a=Fb.clone().normalize(),o=X.walk.radius+Math.max(X.walk.height(a),X.walk.seaLevel??-1/0)+4;Fb.length()<o&&Fb.copy(a).multiplyScalar(o),e.copy(Fb),Ib.lookAt(Fb,n,r),t.setFromRotationMatrix(Ib)}var Rb=new z,zb=new z,Bb=new ht,Vb=new z,Hb=new z,Ub=new ht,Wb=new z,Gb=new ht;function Kb(e){if(Hb.copy(zb),Ub.copy(Bb),e===`in`)Q.aim.copy(Z.fwd),Q.aimPitch=0,u3.reset();else{let e=im(Q,9,0,1,new z);Z=op(X.walk,e.clone().normalize(),im(Q,0,0,1.5,new z).sub(e)),$=!1}S4=new hh(e,Q,Z)}function qb(e){S4=null,e.kind===`in`&&($=!0,Mb(`Eingestiegen · G starten`))}function Jb(e){Y4=e;let t=e?Q4().find(t=>t.id===e):null;Mb(t?`Ziel: ${t.name}${t.landable?``:` (noch nicht landbar)`}`:`Kein Ziel`)}var Yb=new ht;function Xb(e){Yb.copy(l4.spin).invert();let t=O4(X,{pos:new z,vel:new z}).pos,n=$?Q.pos:Z.pos,r=$?Q.vel:Z.vel,i=e.map(e=>{let i=of.bodies.find(t=>t.id===e.id),a=e.id===`pip`?g4.orbit:i?.orbit??0;return{id:e.id,name:e.name,kind:e.kind,radius:e.radius,orbit:a,landable:e.landable,pos:e.pos.clone().add(t).applyQuaternion(Yb),color:i?.color??Z4,dist:Math.max(0,i0(e,n)),here:i0(e,n)<e.radius*.5,eta:i0(e,n)<e.radius*.5?null:o0(e,n,r)}}),a=$?new z(0,0,1).applyQuaternion(Q.q):Z.fwd.clone(),o=p4.all.find(e=>e.id===`landeplattform`),s=o?{name:`${$_(`landeplattform`).name} auf ${tf[o.body].name}`}:null;return{bodies:i,ship:n.clone().add(t).applyQuaternion(Yb),heading:a.applyQuaternion(Yb),selected:Y4,platform:s}}var Zb=!1,Qb=[`verwackelt: weit weg oder schief`,`brauchbar`,`gelungen`];function $b(){let e=I2.domElement,t=document.createElement(`canvas`);return t.width=320,t.height=Math.round(320*e.height/e.width),t.getContext(`2d`).drawImage(e,0,0,t.width,t.height),t.toDataURL(`image/jpeg`,.75)}function e8(e,t){let n=W1(X.finds.visibleTargets(),e=>!m3.knows(e),e,t);if(n&&n.dist<5){let e=n.target;m3.learn(e.entry,{place:Xg(e.body,e.pos.clone().normalize()),date:new Date().toISOString().slice(0,10)});let t=U1(n.dist,n.angle);m3.photo(e.entry,$b(),t)&&Mb(`${m3.title(e.entry)}: analysiert und fotografiert (${Qb[t]})`,t===2?`found`:`info`);return}let r=W1(X.finds.visibleTargets(),e=>m3.knows(e),e,t);if(!r){Mb(`Nichts Bekanntes im Bild: Ziel im Codex anvisieren`);return}let i=U1(r.dist,r.angle),a=m3.title(r.target.entry);m3.photo(r.target.entry,$b(),i)?Mb(`Foto von ${a}: ${Qb[i]}`,i===2?`found`:`info`):Mb(`Von ${a} gibt es schon ein besseres Foto`)}async function t8(e){if(e.version!==6){Mb(`Dieser Ort stammt aus einer älteren Welt (Generator v${e.version}), hier gibt es ihn nicht mehr`,`info`,6e3);return}let t=Qg(e),n=e.body,r=n===`mira`?Y:n===`pip`?m4:w4.get(n);if(!r&&X4.some(e=>e.id===n)){let e=new z;f4.farState(n,d4,e,new z),await a3(n,e.addScaledVector(new z(t.x,t.y,t.z),tf[n].radius+2)),r=w4.get(n)}if(!r){Mb(`Diesen Ort gibt es hier nicht`);return}M4(r),$=!1;let i=new z(t.x,t.y,t.z),a=new z(0,1,0).cross(i);a.lengthSq()<1e-6&&a.set(1,0,0).cross(i),a.normalize(),Z=op(r.walk,t,a),h3=e,Mb(`Betrachter-Modus: Dieser Ort wird nur gezeigt, nichts wird gespeichert`,`info`,4e3)}var n8=document.getElementById(`compass`),r8=document.getElementById(`cpN`),i8=document.getElementById(`cpS`),a8=document.getElementById(`cpD`),o8=new z,s8=new z,c8=new z,l8=new z;function u8(e,t,n){if(n8.classList.toggle(`hidden`,!n),!n)return;o8.copy(e).normalize(),s8.copy(t).addScaledVector(o8,-t.dot(o8)).normalize(),c8.crossVectors(s8,o8);let r=e=>(l8.copy(e).addScaledVector(o8,-e.dot(o8)),Math.atan2(l8.dot(c8),l8.dot(s8))*180/Math.PI);r8.style.transform=`rotate(${r(a4).toFixed(1)}deg)`,i8.style.transform=`rotate(${r(r4).toFixed(1)}deg)`;let i=Math.acos(Math.min(1,o8.dot(r4)))*Y.planet.radius;a8.textContent=i<1e3?`Absturzstelle ${Math.round(i)} m`:`Absturzstelle ${(i/1e3).toFixed(1)} km`}function d8(){let e=Y.planet;if(e.seaLevel===null)return null;let t=Kg(Y.ground.height,e.seaLevel,e.radius,t4.dir);if(!t)return null;let n=new qg(t,e.radius,Y.ground.height(t),e.seaLevel);return Y.group.add(n.mesh),n}var f8=document.getElementById(`crosshair`),p8=new A0(document.body),m8=performance.now(),h8=0,g8=0,_8=null,v8=()=>_8?.ground===Y.ground?_8:_8=new ey(Y.planet,Y.ground),y8=1,b8=!1,x8=new ht,S8=0,C8=null,w8=0,T8=1500,E8=new ht,D8=new ht,O8=new z,k8={up:new z,horizon:new V,zenith:new V,atm:1,stars:0},A8=new z,j8=new ht,M8=new z,N8=new z,P8=0,F8={land:!1,autoLand:!1,yaw:0,pitch:0};function I8(e){let t=e-m8;m8=e;let n=Math.min(.1,t/1e3),r=performance.now();W6.hitKey(`F2`)&&xb.toggle(),J6&&$&&W6.hit(`horizont`)&&(z6.horizon=!z6.horizon,db(),Mb(z6.horizon?`Künstlicher Horizont an`:`Künstlicher Horizont aus`)),J6&&$&&Q.mode===`landed`&&W6.hit(`vorspulen`)&&(d4+=v4,l4.advance(v4,Q.pos.clone().normalize()),Mb(`Eine Minute vergeht. Es ist ${Math.floor(l4.hours)} Uhr ${String(Math.floor(l4.hours%1*60)).padStart(2,`0`)}`,`info`,2500)),J6&&C4&&!S4&&W6.hit(`notruf`)&&(e<q4?(q4=0,J4()):(q4=e+4e3,Mb(kb))),J6&&Y6&&W6.hit(`kodex`)&&!J3.open&&(_6.toggle(),b6.toggle(!1),x6.toggle(!1)),J6&&Y6&&(Y3.open?W6.hit(`station`)||W6.hitKey(`Escape`):C4&&!S4&&!_6.open&&!S6()&&!J3.open&&W6.hit(`station`)&&$)&&(Y3.open?Y3.toggle(!1):Q.mode===`landed`&&!S4?Y3.toggle(!0):Mb(k1.nichtGelandet)),J6&&Y6&&(J3.open?W6.hit(`inventar`)||W6.hitKey(`Escape`):C4&&!S4&&!_6.open&&!S6()&&!Y3.open&&W6.hit(`inventar`))&&J3.toggle(!J3.open),J6&&Y6&&C4&&!J3.open&&W6.hit(`karte`)&&(x6.open?x6.toggle(!1):b6.open?b6.toggle(!1):C6()?(x6.toggle(!0),_6.toggle(!1)):(b6.toggle(!0),_6.toggle(!1))),J6&&Y6&&C4&&!J3.open&&W6.hit(`system`)&&(b6.open?b6.toggle(!1):(x6.toggle(!1),b6.toggle(!0),_6.toggle(!1)));let i=J6&&C4&&!S4&&!_6.open&&!S6()&&!Y3.open&&!J3.open,a=W6.mouse();if(b6.open&&(b6.move(a.dx,a.dy),W6.hit(`zurueck`)&&b6.step(1),W6.hit(`vor`)&&b6.step(-1),W6.hit(`ziel`)&&b6.hover&&(b6.hover===`platform`?U3():Jb(b6.hover))),(_6.open||S6()||Y3.open||J3.open)&&(a.dx=a.dy=0),i&&W6.hit(`ziel`)){let e=Q4(),t=A8.set(0,0,-1).applyQuaternion(Bb),n=e=>i0(e,zb)<e.radius*.5,r=s0(e,zb,t,.12,n);Jb(r&&r.id!==Y4?r.id:c0(e,zb,Y4,n)?.id??null)}if(i&&W6.hit(`scan`)&&Q.mode!==`wrecked`&&(c6()?Mb(`Der Sandsturm stört den Scanner. Gleich ist die Sicht wieder frei`,`info`,3e3):p3.fire($?Q.pos:Z.pos)),J6&&C4){p3.update(n),X.deposits.update(n);let e=m3.openQuestions(),t=_3.tick(performance.now(),e.length>0&&!h3);if(t){let n=e[0];Pb(A1(t,n.place,n.insight.needs.map(e=>m3.title(e)),!!n.insight.guess),`info`,6e3)}X.weg&&X.weg.update(u4,m3.insights.some(e=>e.id===D1.gate),D1.window)&&!N3&&(N3=!0,Mb(k1.weg,`info`,6e3)),N6(n),B3&&performance.now()>B3&&(B3=0,h3||A_(z3.snapshot())),X.reactive.onSignal=f6,X.reactive.update(n,Z.pos),X.puzzles.update(n),F3.update(n),dg(g4,c4,d4,b4),_4=X===Y?lf(b4,c4.sun,g4.radius,of.sun.radius):0,y4=uf(d4,df.amplitude,df.period),Y.setTide(y4),X.creatures.update(n,Z.pos,Q.pos,Q.mode===`landed`,_4),X3.max=N1(e=>S3.has(e));let r=!$&&i6(Z.pos);X3.update(n,r);let i=n6.update(r&&!K4,X3.air,X3.max);i>=0&&i!==r6&&d3.tone(`warn`),r6=i,r&&X3.air<=0&&!K4&&s6(),X.cave&&X.cave.on!==S3.has(`maschine`)&&X.cave.setOn(S3.has(`maschine`))}if(i&&J6&&Y6&&C4&&!h3&&!_6.open&&!S6()&&W6.hit(`foto`)&&(Zb=!0),g3&&J6&&Y6&&C4&&!K4){let e=g3;g3=null,t8(e)}C8=i&&!$?p3.aim(Z.pos,zb,A8.set(0,0,-1).applyQuaternion(Bb)):null;let o=C8&&!h3&&!m3.knows(C8.entry)?C8:null,s=p3.hold(o,W6.held(`analysieren`),J6?n:0),c=Math.floor(s*8);c!==w8&&s>0&&d3.tick(s),w8=c;let l=A8.set(0,0,-1).applyQuaternion(Bb),u=i&&!$&&!h3?X.deposits.aim(zb,l):null,d=u&&y3.hasTool()&&y3.room(u.data.resource)>0?u:null,f=W6.held(`abbauen`),p=X.deposits.work(d,f,J6?n:0);X.deposits.beam(d&&f?E6(zb,l):null,d?.pos??null),p&&(m6(p),d&&!h3&&z3.find(d.data.id));let m=!$&&im(Q,0,1.9,0,Vb).distanceTo(Z.pos)<N2;if(_6.open?_6.scroll(W6.wheel()):x6.open?(W6.wheel(),[`Equal`,`BracketRight`,`NumpadAdd`].some(e=>W6.hitKey(e))&&x6.zoomBy(1),[`Minus`,`Slash`,`NumpadSubtract`].some(e=>W6.hitKey(e))&&x6.zoomBy(-1)):$?u3.zoom(W6.wheel()):V6.zoom(W6.wheel()),i&&W6.hit(`modul`)&&K3(),i&&W6.hit(`ansicht`)&&($?u3.toggle():V6.next()),i&&!o&&W6.hit(`einsteigen`)){let e=X.cave;!$&&!m&&e&&e.machine.distanceTo(Z.pos)<3?S3.has(`maschine`)?Mb(`Die Maschine läuft`):y3.remove(`kristall`,1)?(S3.unlock(`maschine`),e.setOn(!0),Mb(`Die Maschine springt an: der Scan-Puls hört jetzt Vorkommen jenseits seiner Reichweite und sagt, wo sie summen`,`found`,4500),Pb(k1.maschine,`info`,4500)):Mb(`Die Maschine braucht einen Energiekristall`):!$&&m?Kb(`in`):$&&Q.mode===`landed`?Kb(`out`):$&&Q.mode===`hover`&&Mb(`Erst landen (G)`)}if(J6&&C4&&!S4||(F8.land=F8.autoLand=!1,F8.yaw=F8.pitch=0),S4&&J6&&C4){d4+=n;for(let e of S4.update(n))e===`open`||e===`close`?d3.hiss(e===`open`):e===`hop`?(d3.hop(),S4.kind===`out`&&c3.bump(-.8)):e===`seat`?(d3.thump(.3,900),c3.bump(1.4)):e===`touch`&&d3.thump(.45);S4.canSkip&&(W6.axis(`zurueck`,`vor`)||W6.axis(`links`,`rechts`)||W6.held(`hoch`))&&S4.finish(),S4.done&&qb(S4)}if(J6&&C4&&!S4){if(F8.yaw+=a.dx*q6.sensitivity,F8.pitch-=a.dy*q6.sensitivity,$&&i){let e=Q.mode===`landed`&&!S3.has(`triebwerk`);W6.hit(`landen`)&&(e?Mb(p6):F8.land=!0),W6.hit(`automatik`)&&(e?Mb(p6):F8.autoLand=!0)}let e=Fp(),t=Wf();i&&($?(e.throttle=W6.axis(`zurueck`,`vor`),e.strafe=W6.axis(`links`,`rechts`),e.lift=+!!W6.held(`hoch`)-!!W6.held(`runter`),e.roll=Q.mode===`flight`||Q.mode===`space`?+!!W6.held(`rollen-rechts`)-!!W6.held(`rollen-links`):0,e.boost=W6.held(`boost`),e.brake=W6.held(`bremsen`),e.land=F8.land,e.autoLand=F8.autoLand,e.yaw=F8.yaw,e.pitch=F8.pitch):(t.z=W6.axis(`zurueck`,`vor`)||+!!k2,t.x=0,P8=W6.axis(`links`,`rechts`),t.run=W6.held(`rennen`),t.jump=W6.held(`hoch`),t.dive=W6.held(`runter`),t.yaw=F8.yaw,t.pitch=F8.pitch));let r=Q4(),o=t3(),s=$4(r);for(h8+=n;h8>=P2;){d4+=P2;for(let e of s.targets)e.vel&&e.pos.addScaledVector(e.vel,P2);$&&Tb&&Tb(Q,e,P2);for(let t of km(Q,e,o,nf,P2,s))Mb(t);if(!$){let e=Z.onGround,n=Z.wet,r=-Z.vel.dot(Vb.copy(Z.pos).normalize());t.yaw+=P8*Uf.turn*P2,cp(Z,t,X.walk,P2),!e&&Z.onGround&&r>3&&d3.thump(Math.min(1,r/12)),!n&&Z.wet&&d3.thump(Math.min(.8,.3+Math.max(0,r)/15),700),Z.onGround&&(g8+=Z.vel.length()*P2,g8>(t.run?2.2:1.6)&&(g8=0,d3.step(X===Y?v8().surface(Vb.copy(Z.pos).normalize()):X.planet.footstep??`suit`,y8,t.run)))}e.yaw=e.pitch=0,e.land=e.autoLand=!1,t.yaw=t.pitch=0,F8.land=F8.autoLand=!1,F8.yaw=F8.pitch=0,h8-=P2}e3(r)}if(W6.endFrame(),B4&&J6&&(B4.update(n),B4.alive||(B4.dispose(),B4=null)),V4>0&&J6&&(V4-=n,V4<=0)){let e=L4();I4(e),u3.reset(),Mb(e.body===`mira`?`Neues Schiff an der Absturzstelle`:`Neues Schiff bei ${e.name}`),X.prebuild(im(Q,0,Bp,0,new z))}if($&&C4&&!S4&&!B4&&Q.mode!==`wrecked`){let e=O4(X,k4).pos.add(Q.pos),t=Q.pulse?.target,n=D4().filter(e=>e!==Y&&e.built&&(!t||e.planet.id===t)).map(e=>({id:e.planet.id,pos:O4(e,{pos:new z,vel:new z}).pos,radius:e.planet.radius})),r=e0(X===Y?`home`:X.planet.id,e,n);M4(D4().find(e=>e.planet.id===r)??Y)}X.setMoving($?[]:Nm(Q)),c3.update(Q,J6?n:0,{canopy:S4?.canopy??0,pilot:$||!!S4?.seated,broken:!S3.has(`triebwerk`)});let h=$&&!S4&&Q.mode===`hover`&&om(Q,X.walk)<nf.landMaxHeight?pm(Q,t3(),nf):null;l3.show(h,e/1e3);let g=($?Q.pos:Z.pos).clone().normalize(),_=$?Q.vel.length():Z.vel.clone().addScaledVector(g,-Z.vel.dot(g)).length();u8($?Q.pos:Z.pos,$?new z(0,0,1).applyQuaternion(Q.q):Z.fwd,X===Y&&!S4&&!$);let v=J6?n:0;if(S4?B6.pose(S4.pose(),v):$?B6.pose({pos:c3.seat(Vb),q:mh(Q,x8),vel:Q.vel,pitch:0,speed:0,airborne:!1,sitting:!0},v):B6.update(Z,_,v),f8.classList.toggle(`hidden`,$||V6.view!==`first`),S4){S4.kind===`in`?u3.place(Q,X.walk,n,Wb,Gb):V6.place(Z,X.walk,Wb,Gb);let e=S4.camBlend;zb.copy(Hb).lerp(Wb,e).addScaledVector(g,Math.sin(Math.PI*e)*3),Bb.copy(Ub).slerp(Gb,e),Rb.copy(zb)}else if($){if(u3.place(Q,X.walk,n,zb,Bb),Q.mode===`wrecked`&&Lb(zb,Bb),H4>0){let e=H4*H4*1.2;zb.add(Vb.set(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(e)),H4=Math.max(0,H4-n*1.2)}Rb.copy(zb)}else dp(Z,Rb),V6.place(Z,X.walk,zb,Bb);B6.root.visible=!($&&Q.mode===`wrecked`)&&zb.distanceTo(Vb.copy(B6.root.position).addScaledVector(g,1.2))>1.1,z2.position.copy(zb).negate(),R2.quaternion.copy(Bb),o3(),r3();for(let e of D4())e.placeWater();qh.value=e/1e3,Dh(Vb.copy(zb).sub(X.group.position));let y=p3.pulse,b=X.terrain.scan;y?(b.center.value.copy(y.origin).sub(zb).applyQuaternion(j8.copy(Bb).invert()),b.radius.value=y.r,b.on.value=1-(y.r/p3.range)**2):b.on.value=0,Y.finds.update(v),Vv.value=e/1e3,Q2&&X===Y&&Q2.update(e/1e3,v,$||S4?null:Rb),X.update($?zb:Rb),X.group.visible=!0;let x=$?zb:Rb;for(let e of D4()){if(e===X)continue;e.terrain.scan.on.value=0;let t=Vb.copy(x).sub(e.group.position),n=e.built&&t.length()<15e4+e.planet.radius;e.group.visible=n,n&&e.update(t,.5)}let S=O4(X,k4).pos.add(zb),C=X!==Y&&!X.planet.airless&&!X.planet.sky.air?X:null,w=C??Y,T=C?zb:S,E=w.planet,D=E.radius/E.refRadius,O=T.length()-E.radius-(E.seaLevel??0);y8=1-xf(E.sky.fadeStart*D,E.sky.top*D,O);let k=Math.max(y8,.001)**2,A=E.sky.haze,ee=0;if(A){let e=q2.copy(T).normalize(),t=T.length()-E.radius-Math.max(w.ground.height(e),E.seaLevel??-1/0);ee=1-xf(A.low,A.high,t)}V2.near=(A?E.sky.fogNear+(A.near-E.sky.fogNear)*ee:E.sky.fogNear)/k,V2.far=(A?E.sky.fogFar+(A.far-E.sky.fogFar)*ee:E.sky.fogFar)/k;let j=xf(g4.orbit*1.5,g4.orbit*4,S.length());j<1&&l4.advance(v,g),u4.copy(l4.sunDir),f4.setSpin(l4.spin);let M=1;if(C){u4.copy(c4.sun).applyQuaternion(l4.spin).sub(O4(X,A4).pos).normalize().applyQuaternion(E8.setFromAxisAngle(l4.axis,(d4+C.planet.seed*.37)/T8*Math.PI*2)),f4.setSun(u4),f4.setStarSpin(D8.copy(E8).multiply(l4.spin));let e=q2.copy(zb).normalize();M=xf(-.12,.12,e.dot(u4));let t=k8,n=C.planet.sky,r=.08+.92*M;t.up.copy(e),t.horizon.set(n.horizon).multiplyScalar(r),t.zenith.set(n.zenith).multiplyScalar(r*r),t.atm=y8,t.stars=1-M*y8,f4.setLocal(t)}else f4.setLocal(null);if(J6&&C4&&!$&&!h3){let e=X.planet.radius,t=new z().copy(Z.pos),n=t.clone().normalize();if(X.planet.id===a1.body&&!S3.has(a1.milestone)&&Cf(n,a1.dir,e)<=a1.reach){j3||(j3=!0,Mb(k1.observatorium,`info`,6e3));let e=Q4().find(e=>e.id===a1.target);e&&w1(t,l,n,e.pos,a1.cone)&&(S3.unlock(a1.milestone),m3.learn(`observatorium`,{place:Xg(X.planet.id,n),date:new Date().toISOString().slice(0,10)}),k3(a1.milestone),Mb(`Die Anlage leuchtet: Dorns Signal liegt auf Frequenz ${a1.freq}`,`found`,6e3))}if(X.planet.id===o1.body){let t=Cf(n,o1.dir,e)<60,r=!1;if(t){let t=X.walk.height,i=new z(o1.dir.x,o1.dir.y,o1.dir.z).normalize(),a=i.clone().multiplyScalar(e+t(i)),o=new z(o1.sign.x,o1.sign.y,o1.sign.z).normalize();r=T1(o.clone().multiplyScalar(e+t(o)),u4,a,i,o1.height,o1.radius),M3||(M3=!0,Mb(k1.schatten,`info`,6e3)),r&&!S3.has(o1.milestone)&&Cf(n,o,e)<=o1.reach&&(S3.unlock(o1.milestone),m3.learn(`schattenzeichen`,{place:Xg(X.planet.id,o),date:new Date().toISOString().slice(0,10)}),k3(o1.milestone),Mb(`Das Zeichen im Schatten ist gelesen. Ein Fragment liegt im Sand`,`found`,6e3))}X.puzzles.setSignLit(r)}}let N=J6&&C4&&$&&!S4&&!_6.open&&!S6()&&!Y3.open&&!J3.open,te=A3(X);if(N&&te.length){w3.tune(v,+!!W6.held(`abstimmen-rauf`)-!!W6.held(`abstimmen-runter`));let e=Vb.set(0,0,1).applyQuaternion(Q.q),t=te.map(t=>{let n=new z().copy(t.pos).sub(Q.pos),r=n.length();return{id:t.id,freq:t.freq,dist:r,cosAim:r>0?e.dot(n)/r:0}}),n=w3.update(v,t);if(T3=n.best,n.locked){let e=te.find(e=>e.id===n.locked);X.finds.reveal(e.id),m3.learn(e.entry,{place:Xg(X.planet.id,G3(e.pos)),date:new Date().toISOString().slice(0,10)}),Mb(`Ein Signal: das Fragment liegt im Sand. Es steht im Codex`,`found`,5e3),Pb(k1.signal,`info`,5e3)}}else w3.reset(),T3=null;if(J6&&C4){let e=g.dot(u4),t=!$&&X.planet.id===L1.heat.planet&&z1(e,L1.heat.sunFrom,S3.has(L1.heat.protection)||g1(p4.all,X.planet.id,G3(Z.pos),X.planet.radius)!==void 0,e>L1.heat.sunFrom&&V1(Z.pos,u4,X.planet.radius,X.walk.height));t&&!$3&&Mb(`Die Sonne brennt. Im Schatten oder mit Hitzeschutz I hält man es aus`,`info`,4500),$3=t;let{empty:n}=Z3.update(v,t);X.planet.id!==L1.cold.planet&&(Q3.setLabel(`Hitze`),Q3.update(t||Z3.left<Z3.max,Z3.left/Z3.max,t)),n&&!K4&&d6()}if(J6&&C4&&X.planet.id===L1.cold.planet){let e=m3.insights.some(e=>e.id===O1.gate);X.waerme?.setShown(e);let t=e&&!$&&!!X.waerme?.near(Z.pos);t&&!P3&&(P3=!0,Mb(k1.waerme,`info`,6e3));let n=!$&&!t&&!S3.has(L1.cold.protection)&&g1(p4.all,X.planet.id,G3(Z.pos),X.planet.radius)===void 0;n&&!t6&&Mb(`Es ist eisig kalt. Ein Unterschlupf oder das Heizsystem hält einen warm`,`info`,4500),t6=n;let{empty:r}=e6.update(v,n);Q3.setLabel(`Kälte`),Q3.update(n||e6.left<e6.max,e6.left/e6.max,n),r&&!K4&&d6(`cold`)}let P=!$&&h1(p4.all,X.planet.id,G3(Z.pos),X.planet.radius);if(P&&!q3){let e=m3.openQuestions()[0];Mb(e?`Im Labor: ${e.text}`:`Im Labor: noch keine offene Frage`,`info`,4500)}q3=P;let ne=+!!c6();(ne!==l6||l6>0)&&(l6+=(ne-l6)*Math.min(1,v*1.5+.02),l6>.01&&(V2.far+=(L1.storm.fogFar-V2.far)*l6),ne===1&&l6>.5&&!u6&&(u6=!0,d3.tone(`warn`),Mb(`Sandsturm auf Dorn: die Sicht ist schlecht, der Scanner gibt keine Antwort`,`info`,4500)),ne===0&&(u6=!1)),!C&&j>0&&(u4.copy(c4.sun).applyQuaternion(l4.spin).addScaledVector(S,-j).normalize(),f4.setSun(u4)),f4.update(S,A8.set(0,0,-1).applyQuaternion(Bb),d4,y8),f4.rim.visible=Y.group.visible;for(let e of D4())e.rim?.update(u4,e===C?Math.min(1,(1-y8)*1.5)*.9:0);if(C){let e=C.planet.sky.haze;V2.color.copy(k8.horizon),e&&V2.color.lerp(K2.set(e.tint).multiplyScalar(.12+.88*M),e.amount*ee),e4.color.copy(U2).multiplyScalar(M),H2.color.copy(k8.zenith).lerp(G2,1-M),H2.intensity=kf.ambient*(.5+.5*y8*M),jf.uRim.value=kf.rim*(.2+.8*M),Hv.value=1-M}else if(f4.air){let e=f4.light;V2.color.copy(e.fog),A&&V2.color.lerp(K2.set(A.tint).multiplyScalar(.12+.88*e.day),A.amount*ee),V2.color.multiplyScalar(.4+.6*e.day),e4.color.copy(U2).multiply(e.sun),H2.color.copy(W2).lerp(G2,1-e.day),H2.intensity=kf.ambient*(.55+.45*y8*e.day),jf.uRim.value=kf.rim*(.2+.8*e.day),Hv.value=1-e.day}else H2.intensity=kf.ambient*(.3+.7*y8),jf.uRim.value=kf.rim;e4.color.multiplyScalar(1-x4*_4),Hv.value=Math.max(Hv.value,_4);let re=X.walk.seaLevel,ie=!$&&!S4&&re!==null?X.walk.radius+re-Rb.length():0,ae=xf(0,.6,ie),oe=Math.max(0,ie);Jh.value=ae,$2&&X===Y&&$2.update(e/1e3,Rb,ae),f4.group.visible=ae<.5,J2.copy(Y2).lerp(X2,1-Math.exp(-oe/25)),L2.background.copy(J2).multiplyScalar(ae),ae>0&&(V2.color.lerp(J2,ae),V2.near-=V2.near*ae,V2.far+=(6+34*Math.exp(-oe/30)-V2.far)*ae,e4.color.lerp(Z2,.7*ae),H2.color.lerp(Z2,.7*ae));let se=1+(.1+.9*Math.exp(-oe/9)-1)*ae;e4.intensity=kf.sun*se,H2.intensity*=se;let ce=y8<.02;ce!==b8&&(Mb(ce?`Weltraum`:`Zurück in der Atmosphäre`),b8=ce);let F=Y.planet,le=q2.copy(S).normalize(),ue=S.length()-F.radius-Math.max(Y.ground.height(le),F.seaLevel??-1/0),de=v8();de.update(le,e/1e3,n);let fe=C?zb.length()-C.planet.radius-Math.max(C.ground.height(O8.copy(zb).normalize()),C.planet.seaLevel??-1/0):0;d3.update({day:C?M:f4.air?f4.light.day:1,near:1-xf(30,400,C?fe:ue),coast:C?0:de.coast,lush:C?0:de.lush,dry:C?0:de.dry,scenery:C?.planet.scenery,engine:Q.mode===`landed`||Q.mode===`wrecked`?0:Q.mode===`hover`?.35+Math.min(.3,Q.vel.length()/40):.35+Q.throttle*.65,hover:Q.mode!==`flight`&&Q.mode!==`space`,airSpeed:$?Q.vel.length():Z.vel.length(),air:y8*(1-.8*ae),inShip:$,submerged:ae}),M8.copy(zb).normalize(),M8.multiplyScalar(X.planet.radius+Math.max(X.ground.height(M8),X.planet.seaLevel??-1/0)),Kh(e4,u4,zb,M8,Vb.copy(zb).normalize(),N8.set(0,0,-1).applyQuaternion(Bb)),v6.update(R2,zb,Bb,e/1e3,R6);let pe=Q4();if(S6()?y6.clear():y6.update(R2,zb,Bb,pe,Y4,y8<.3&&Y6,e=>i0(e,zb)<e.radius*.5),b6.open&&b6.draw(Xb(pe)),x6.open){let e=C6();e?x6.draw(F6(e)):x6.toggle(!1)}if(d)Db.innerHTML=`${d.wait>0?`leer, wächst in ${Math.ceil(d.wait)} s nach`:`B halten: ${Zd(d.data.resource).name} abbauen`}<div class="bar"><i style="width:${(X.deposits.progress*100).toFixed(0)}%"></i></div>`,Db.classList.remove(`hidden`);else if(C8){let e=m3.entry(C8.entry);o?Db.innerHTML=`E halten: ${Td[e.category]} analysieren<div class="bar"><i style="width:${(s*100).toFixed(0)}%"></i></div>`:Db.textContent=`${m3.title(e.id)} · im Codex (TAB)`,Db.classList.remove(`hidden`)}else Db.textContent=`E einsteigen`,Db.classList.toggle(`hidden`,!(m&&i));Ob&&e>Ob&&(Eb.classList.add(`off`),Ob=0);let me=$&&z6.horizon&&Q.mode!==`wrecked`&&Y6&&!S6();if(p8.visible=me,me){let e=pe.reduce((e,t)=>i0(t,Q.pos)<i0(e,Q.pos)?t:e);p8.update(e.vel.lengthSq()?{...Q,vel:Q.vel.clone().sub(e.vel)}:Q,X.planet.radius,Q.auto?.spot??null)}I2.render(L2,R2),Zb&&(Zb=!1,e8(zb,A8.set(0,0,-1).applyQuaternion(Bb))),wb(O);let he=performance.now()-r;xb.frame(t);let ge=$?Q.pos:Z.pos,_e=ge.length()-X.planet.radius-(X.planet.seaLevel??0),ve=yp(ge),ye=g.distanceTo(r4)*X.planet.radius,be=$?Q.vel:Z.vel,xe=pe.reduce((e,t)=>i0(t,ge)<i0(e,ge)?t:e),Se=xe.id===X.planet.id&&i0(xe,ge)<2e4,Ce=X===Y&&Se&&ye<3e4?ye<60?`an der Absturzstelle`:`${u0(ye)} bis zur Absturzstelle`:Se?`auf ${X.planet.name}`:`${u0(i0(xe,ge))} über ${xe.name}`,we=Y4?pe.find(e=>e.id===Y4):void 0,Te=``;if(we){let e=a0(we,ge,be),t=o0(we,ge,be),n=e>=1?`nähert sich mit ${Ab(e)}${t===null?``:` · da in ${d0(t)}`}`:e<=-1?`entfernt sich mit ${Ab(-e)}`:`Abstand gleich`;Te=`<div class="target">Ziel ${we.name} · ${u0(Math.max(0,i0(we,ge)))} · ${n}${we.landable?``:` · noch nicht landbar`}</div>`}let Ee=m3.unread?` · <span style="color:var(--accent)">neu im Codex (TAB)</span>`:``;if($){let e=Math.max(0,om(Q,X.walk)),t=Q.mode===`wrecked`?`Ein neues Schiff steht gleich an der Absturzstelle bereit`:Q.mode===`landed`?S3.has(`triebwerk`)?`G starten · E aussteigen · I Forschungsstation · V Cockpit · F Scan-Puls`:`Das Triebwerk ist defekt · I Forschungsstation: Reparatur bauen · E aussteigen`:Q.auto?`Die Landeautomatik fliegt · L, Schub oder Steigen übernimmt wieder`:Q.landing?`sinkt zur Landung · G abbrechen`:Q.pulse?`Pulsantrieb · Shift loslassen bricht ab`:Q.mode===`space`?`Raumflug: Maus lenken · W/S Schub · Q/E rollen · X Stillstand · T Ziel · M Karte · O Systemkarte · Shift halten: Pulsantrieb ${we?`zu ${we.name}`:`zum Ziel`}`:Q.mode===`hover`?`W/S Schub · Leertaste/C steigen/sinken · G landen · L Landeautomatik · X bremsen`:`Maus lenken · W/S Schub · Shift Boost · Q/E rollen · X bremsen · L Landeautomatik`,n=Q.auto?`Landeautomatik`:Pp[Q.mode],r=h?` · <span style="color:${h.ok?`#7dff9a`:`#ff8f80`}">Landen: ${h.why}</span>`:``;K6.innerHTML=`<div class="place">${Se?X.planet.name:`Bei ${xe.name}`} · ${n}${Ee}${Q.landing?` · Landeanflug`:``}${y8<.02?` · Weltraum`:``}${r}</div><div class="dim">${Se?`${u0(e)} über Grund · `:``}${Ab(Vb.copy(Q.vel).sub(xe.vel).length())} · Schub ${(Q.throttle*100).toFixed(0)} % · ${Pm[u3.view]} · ${Ce}</div>`+Te+E3()+`<div class="keys-hint">${t}</div>`}else{let e=m3.openQuestions()[0];K6.innerHTML=`<div class="place">${h3?`Betrachter · `:``}${X.planet.name}${Ee}</div><div class="dim">${xp[V6.view]} · ${X.planet.seaLevel===null?``:`${_e.toFixed(0)} m über dem Meer · `}${Ce}</div>`+Te+`<div class="dim">Inventar: ${h6()}</div>`+($?``:`<div class="dim">Jetpack ${g6()}</div>`)+(e?`<div class="dim">Offene Frage: ${e.text}</div>`:``)+`<div class="keys-hint">F Scan-Puls · E halten: analysieren · B halten: abbauen · TAB Codex · T Ziel · M Karte · O Systemkarte · K Inventar</div>`}let De=xb.frameStats(),Oe=X.terrain.stats(),ke=I2.info.render;z6.fps&&e>S8&&(cb.textContent=`${De.fps.toFixed(0)} fps · ${De.median.toFixed(1)} ms`,S8=e+250),xb.show([`${De.fps.toFixed(0)} fps · Bild ${De.median.toFixed(1)} ms · 5 % ${De.p95.toFixed(1)} ms`,`Arbeit ${he.toFixed(1)} ms · Draw Calls ${ke.calls} · Dreiecke ${(ke.triangles/1e3).toFixed(0)} k`,`Chunks ${Oe.visible}/${Oe.meshes} · Stufe ${Oe.finest}/${X.terrain.maxLevel} · Warteschlange ${Oe.queued} · ${X.terrain.inWorkers?`Worker`:`Hauptfaden`}`,`Breite ${ve.lat.toFixed(4)}° · Länge ${ve.lon.toFixed(4)}°`,$?`Schiff ${Pp[Q.mode]} · ${_.toFixed(1)} m/s · Schub ${(Q.throttle*100).toFixed(0)} % · Querneigung ${(Q.bank*57.3).toFixed(0)}°`:`Höhe ${_e.toFixed(1)} m · ${Z.onGround?`am Boden`:`in der Luft`} · ${_.toFixed(1)} m/s`]),requestAnimationFrame(I8)}requestAnimationFrame(I8);